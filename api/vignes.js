// VITIS — POST /api/vignes { parcelles: ["33063000AB0012", …] } — pour chaque parcelle (30/11/2026, premier envoi) :
//   1) sa géométrie cadastrale (API Carto, module cadastre) ;
//   2) les APPELLATIONS viticoles dont elle relève (jeu ouvert de l'INAO servi par la Géoplateforme, voir plus bas),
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
// 30/11/2026 (arbitrage de JFD : « ok ») — APPELLATIONS tirées du JEU OUVERT de l'INAO (« Délimitation parcellaire des AOC
// viticoles », Licence ouverte, à titre informatif, encore incomplet), que l'INAO diffuse aussi par la Géoplateforme en accès
// libre (service WFS public data.geopf.fr) : plus de clé IGN. Le nom de la couche est trouvé dans le catalogue du service (mis
// en cache), ou imposé par la variable facultative VITIS_COUCHE_AOC. Champs de l'INAO : app, denom, signe, type_denom, id_app.
const WFS = 'https://data.geopf.fr/wfs/ows';
let coucheAoc = process.env.VITIS_COUCHE_AOC || null, couchesVues = [], enCours = null;
function trouverCouche() {   // un seul appel au catalogue, même quand huit parcelles le demandent en même temps
  if (coucheAoc) return Promise.resolve(coucheAoc);
  if (!enCours) enCours = lireCatalogue().catch((e) => { enCours = null; throw e; });
  return enCours;
}
async function lireCatalogue() {
  const r = await fetch(WFS + '?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetCapabilities', { signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`catalogue de la Géoplateforme : HTTP ${r.status}`);
  const xml = await r.text();
  const noms = [...xml.matchAll(/<(?:wfs:)?Name>([^<]+)<\/(?:wfs:)?Name>/g)].map((m) => m[1]);
  couchesVues = noms.filter((n) => /inao|aoc|appellation/i.test(n));
  const choix = couchesVues.find((n) => /inao/i.test(n) && /viti/i.test(n) && /parcel/i.test(n))
    || couchesVues.find((n) => /aoc/i.test(n) && /viti/i.test(n)) || couchesVues.find((n) => /inao/i.test(n));
  if (!choix) throw new Error('couche des appellations introuvable dans le catalogue de la Géoplateforme');
  coucheAoc = choix; return choix;
}
function boite(geom) {
  let x0 = 180, y0 = 90, x1 = -180, y1 = -90;
  const voir = (c) => { if (typeof c[0] === 'number') { x0 = Math.min(x0, c[0]); x1 = Math.max(x1, c[0]); y0 = Math.min(y0, c[1]); y1 = Math.max(y1, c[1]); } else c.forEach(voir); };
  voir(geom.coordinates); return [x0, y0, x1, y1];
}
// certains serveurs rendent les coordonnées en latitude, longitude : en France la latitude dépasse 40, la longitude jamais
function remettreDansLOrdre(f) {
  const premier = (c) => (typeof c[0] === 'number' ? c : premier(c[0]));
  const p = f.geometry && premier(f.geometry.coordinates);
  if (!p || p[0] < 40) return f;
  const inv = (c) => (typeof c[0] === 'number' ? [c[1], c[0]] : c.map(inv));
  return { ...f, geometry: { ...f.geometry, coordinates: inv(f.geometry.coordinates) } };
}
async function appellations(parcelle) {
  const couche = await trouverCouche();
  const [x0, y0, x1, y1] = boite(parcelle.geometry);
  const u = new URL(WFS);
  for (const [k, v] of Object.entries({ SERVICE: 'WFS', VERSION: '2.0.0', REQUEST: 'GetFeature', TYPENAMES: couche, OUTPUTFORMAT: 'application/json',
    SRSNAME: 'EPSG:4326', COUNT: '200', BBOX: `${y0},${x0},${y1},${x1},urn:ogc:def:crs:EPSG::4326` })) u.searchParams.set(k, v);
  const r = await fetch(u, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`appellations (couche ${couche}) : HTTP ${r.status}`);
  const j = await r.json();
  const total = area(parcelle) || 1, vues = new Map();
  for (const brut of j.features || []) {
    const f = remettreDansLOrdre(brut);
    if (!f.geometry) continue;
    let sf = 0;
    try { const x = intersect(featureCollection([parcelle, f])); sf = x ? area(x) : 0; } catch { sf = 0; }
    if (sf < 1) continue;   // aire voisine qui touche seulement la boîte englobante
    // 30/11/2026 (essai réel, Lascombes) : la couche servie par la Géoplateforme regroupe les appellations d'une même aire
    // dans UN champ, séparées par des virgules (« Bordeaux,Bordeaux supérieur,…,Margaux,Médoc ») : on les sépare, chacune
    // reçoit la surface de l'aire. Le champ est cherché parmi les noms possibles, sans supposer lequel est rempli.
    const p = f.properties || {};
    const brutNoms = [p.app, p.appellation, p.appellations, p.denom, p.denomination, p.libelle, p.nom]
      .map((v) => (v == null ? '' : String(v).trim())).filter((v) => v && !/^appellation$/i.test(v));
    const noms = [...new Set(brutNoms.join(',').split(/\s*[,;|]\s*/).map((v) => v.trim()).filter(Boolean))];
    const signe = String(p.signe || '').toUpperCase();
    for (const nom of (noms.length ? noms : ['appellation non nommée'])) {
      const e = vues.get(nom) || { appellation: nom + (signe && signe !== 'AOC' ? ' (' + signe + ')' : ''), signe: signe || null, surface_m2: 0 };
      e.surface_m2 = Math.max(e.surface_m2, sf);   // une même appellation en plusieurs morceaux : on garde la plus grande emprise
      vues.set(nom, e);
    }
  }
  const liste = [...vues.values()].map((e) => ({ ...e, part: Math.min(1, e.surface_m2 / total) })).sort((a, b) => b.surface_m2 - a.surface_m2);
  const couverte = Math.min(total, Math.max(0, ...liste.map((e) => e.surface_m2)));
  return { liste, couche, surface_calculee_m2: total, hors_appellation_m2: Math.max(0, total - couverte) };
}
const arrondir = (c) => (typeof c[0] === 'number' ? [Math.round(c[0] * 1e6) / 1e6, Math.round(c[1] * 1e6) / 1e6] : c.map(arrondir));
const estVigneRpg = (p) => /^VR|^VI/i.test(String(p.code_cultu || p.code_culture || '')) || /vigne/i.test(String(p.lib_cultu || p.libelle || ''));
// 03/12/2026 (envoi 45) : les campagnes en ERREUR (délai dépassé, campagne non publiée) sont rendues dans « echecs » : la page
// fixe une seule campagne pour tout le dossier et ne doit pas prendre une erreur pour une absence de déclaration
async function rpg(parcelle) {
  const echecs = [];
  for (const annee of ANNEES_RPG) {
    try {
      const u = new URL(CARTO + '/rpg/v2'); u.searchParams.set('annee', String(annee)); u.searchParams.set('geom', JSON.stringify(parcelle.geometry));
      const j = await json(u);
      if (!j.features || !j.features.length) continue;   // campagne vide : pas encore chargée, ou rien de déclaré cette année-là
      let s = 0; const cultures = new Set(), autres = new Set(), ilots = [];
      for (const f of j.features) {
        if (!estVigneRpg(f.properties || {})) { autres.add(String((f.properties || {}).code_cultu || '?')); continue; }
        cultures.add(String(f.properties.code_cultu || ''));
        try { const x = intersect(featureCollection([parcelle, f])); if (x) s += area(x); } catch { }
        // 30/11/2026 (envoi 3) : chaque vigne déclarée est rendue avec son dessin, pour le croisement propriété / registre
        // (api/fermages.js) et pour le plan ; une vigne déclarée d'un seul tenant appartient à UN SEUL exploitant
        if (f.geometry) ilots.push({ id: String((f.properties || {}).id_parcel || (f.properties || {}).id || ''), code: String(f.properties.code_cultu || ''),
          campagne: annee, geometrie: { type: f.geometry.type, coordinates: arrondir(f.geometry.coordinates) } });
      }
      return { campagne: annee, vigne_m2: Math.round(s), cultures: [...cultures].filter(Boolean), autres_cultures: [...autres], vignes_declarees: ilots, echecs };   // autres codes : pour contrôler la reconnaissance de la vigne
    } catch { echecs.push(annee); /* campagne pas encore publiée ou délai dépassé : on remonte d'un an */ }
  }
  return { campagne: null, vigne_m2: null, cultures: [], indisponible: true, echecs, motif: 'aucune parcelle déclarée au registre sur les six dernières campagnes' };
}
async function traiter(ref) {
  const out = { ref };
  try {
    const p = await geometrie(ref);
    out.surface_calculee_m2 = Math.round(area(p));
    // 30/11/2026 : la géométrie (arrondie au millionième de degré) est rendue pour le contrôle des protections, qui la réutilise
    out.geometrie = { type: p.geometry.type, coordinates: arrondir(p.geometry.coordinates) };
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
    appellations: 'INAO — délimitation parcellaire des AOC viticoles (Licence ouverte), par la Géoplateforme ; à titre informatif, les plans opposables sont ceux de l\'INAO',
    rpg: 'API Carto (IGN), module RPG — registre parcellaire graphique (ASP), publié avec environ un an de retard',
    cadastre: 'API Carto (IGN), module cadastre' } });
}
