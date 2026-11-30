// VITIS — POST /api/vignes { parcelles: ["33063000AB0012", …] } — pour chaque parcelle (30/11/2026, premier envoi) :
//   1) sa géométrie cadastrale (API Carto, module cadastre) ;
//   2) les APPELLATIONS viticoles dont elle relève (API Carto, module AOC — délimitation parcellaire de l'INAO),
//      TOUTES, avec la surface de la parcelle comprise dans chaque aire, et la part hors appellation (arbitrages du 13/11) ;
//   3) la surface déclarée en VIGNE au registre parcellaire graphique sur cette parcelle (API Carto, module RPG),
//      pour le tableau de comparaison des surfaces (arbitrage du 16/11). Le registre est publié une fois par an avec
//      environ un an de retard : la campagne utilisée est rendue avec le résultat.
// Huit parcelles en parallèle au plus, 60 par appel au plus ; la page appelle par lots.
import area from '@turf/area';
import intersect from '@turf/intersect';
import { featureCollection } from '@turf/helpers';

const CARTO = 'https://apicarto.ign.fr/api';
const PARALLELE = 8, MAX = 60;
// 30/11/2026 (essai réel de JFD sur Château Lascombes) : une campagne pas encore chargée répond VIDE, sans erreur ;
// on remonte donc jusqu'à la première campagne qui renvoie au moins une parcelle déclarée autour du bien
const ANNEES_RPG = [0, 1, 2, 3, 4, 5].map((k) => new Date().getFullYear() - 1 - k);
const CLE_IGN = process.env.IGN_APIKEY || '';

async function json(url) {
  const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r.json();
}
// référence de 14 caractères : commune (5) + préfixe (3) + section (2) + numéro (4)
function decouper(ref) {
  const m = /^(\d[0-9AB]\d{3})(\d{3})([0-9A-Z]{2})(\d{4})$/.exec(String(ref).toUpperCase());
  return m ? { code_insee: m[1], com_abs: m[2], section: m[3], numero: m[4] } : null;
}
async function geometrie(ref) {
  const d = decouper(ref); if (!d) throw new Error('référence illisible');
  const u = new URL(CARTO + '/cadastre/parcelle');
  u.searchParams.set('code_insee', d.code_insee); u.searchParams.set('section', d.section); u.searchParams.set('numero', d.numero);
  if (d.com_abs !== '000') u.searchParams.set('com_abs', d.com_abs);
  const j = await json(u); const f = (j.features || [])[0];
  if (!f) throw new Error('parcelle absente du cadastre');
  return f;
}
const libelleAoc = (p) => p.appellation || p.app || p.denomination || p.libelle || p.nom || p.lib_appellation || p.idapp || p.id_app || 'appellation';
// 30/11/2026 (essais réels) : le module des appellations s'interroge en POST et EXIGE trois paramètres (code source d'API Carto,
// controllers/aoc) : la géométrie, la source « prd » et une CLÉ IGN (la couche de l'INAO est servie par la Géoplateforme privée).
// Sans clé : réponse 400. La clé se pose dans la variable IGN_APIKEY du projet Vercel « vitis ».
async function appellations(parcelle) {
  if (!CLE_IGN) throw new Error('clé IGN manquante (variable IGN_APIKEY)');
  const r = await fetch(CARTO + '/aoc/appellation-viticole', {
    method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ geom: parcelle.geometry, source: 'prd', apikey: CLE_IGN }), signal: AbortSignal.timeout(20000) });
  if (r.status === 401 || r.status === 403) throw new Error('clé IGN refusée pour la couche des appellations');
  if (!r.ok) { let m = ''; try { m = (await r.json()).message || ''; } catch { } throw new Error(`service des appellations : HTTP ${r.status}${m ? ' — ' + String(m).slice(0, 120) : ''}`); }
  const j = await r.json();
  const total = area(parcelle) || 1, vues = new Map();
  for (const f of j.features || []) {
    let s = 0;
    try { const x = intersect(featureCollection([parcelle, f])); s = x ? area(x) : 0; } catch { s = 0; }
    if (s < 1) continue;
    const nom = String(libelleAoc(f.properties || {})).trim();
    const t = String((f.properties || {}).type || '').toUpperCase();
    const e = vues.get(nom) || { appellation: nom + (t && t !== 'AOC' ? ' (' + t + ')' : ''), type: t || null, surface_m2: 0, attributs: f.properties || {} };
    e.surface_m2 = Math.max(e.surface_m2, s);   // plusieurs aires d'une même appellation : on garde la plus grande emprise
    vues.set(nom, e);
  }
  const liste = [...vues.values()].map((e) => ({ ...e, part: Math.min(1, e.surface_m2 / total) })).sort((a, b) => b.surface_m2 - a.surface_m2);
  const couverte = Math.min(total, Math.max(0, ...liste.map((e) => e.surface_m2)));
  return { liste, surface_calculee_m2: total, hors_appellation_m2: Math.max(0, total - couverte) };
}
const estVigneRpg = (p) => /^VR|^VI/i.test(String(p.code_cultu || p.code_culture || '')) || /vigne/i.test(String(p.lib_cultu || p.libelle || ''));
async function rpg(parcelle) {
  for (const annee of ANNEES_RPG) {
    try {
      const u = new URL(CARTO + '/rpg/v2'); u.searchParams.set('annee', String(annee)); u.searchParams.set('geom', JSON.stringify(parcelle.geometry));
      const j = await json(u);
      if (!j.features || !j.features.length) continue;   // campagne vide : pas encore chargée, ou rien de déclaré cette année-là
      let s = 0; const cultures = new Set(), autres = new Set();
      for (const f of j.features) {
        if (!estVigneRpg(f.properties || {})) { autres.add(String((f.properties || {}).code_cultu || '?')); continue; }
        cultures.add(String(f.properties.code_cultu || ''));
        try { const x = intersect(featureCollection([parcelle, f])); if (x) s += area(x); } catch { }
      }
      return { campagne: annee, vigne_m2: Math.round(s), cultures: [...cultures].filter(Boolean), autres_cultures: [...autres] };   // autres codes : pour contrôler la reconnaissance de la vigne
    } catch { /* campagne pas encore publiée : on remonte d'un an */ }
  }
  return { campagne: null, vigne_m2: null, cultures: [], indisponible: true, motif: 'aucune parcelle déclarée au registre sur les six dernières campagnes' };
}
async function traiter(ref) {
  const out = { ref };
  try {
    const p = await geometrie(ref);
    out.surface_calculee_m2 = Math.round(area(p));
    const [a, r] = await Promise.allSettled([appellations(p), rpg(p)]);
    out.appellations = a.status === 'fulfilled' ? a.value : { erreur: String(a.reason && a.reason.message || a.reason) };
    out.rpg = r.status === 'fulfilled' ? r.value : { erreur: String(r.reason && r.reason.message || r.reason) };
  } catch (e) { out.erreur = String(e.message || e); }
  return out;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
  const refs = (Array.isArray(c && c.parcelles) ? c.parcelles : []).map(String).filter((x) => decouper(x)).slice(0, MAX);
  if (!refs.length) return res.status(400).json({ erreur: 'Aucune référence de parcelle lisible' });
  const res2 = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(PARALLELE, refs.length) }, async () => { while (i < refs.length) { const k = i++; res2[k] = await traiter(refs[k]); } }));
  return res.status(200).json({ resultats: res2, sources: {
    appellations: 'API Carto (IGN), module AOC — délimitation parcellaire des appellations viticoles (INAO)',
    rpg: 'API Carto (IGN), module RPG — registre parcellaire graphique (ASP), publié avec environ un an de retard',
    cadastre: 'API Carto (IGN), module cadastre' } });
}
