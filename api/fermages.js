// VITIS — POST /api/fermages { vignes: [{ id, code, campagne, geometrie }], detenues: ["33268000AB0012", …] }
// Croisement PROPRIÉTÉ / REGISTRE PARCELLAIRE GRAPHIQUE (arbitrage du 16/11/2026, classé en premier rang le 30/11/2026).
//
// Le registre public est ANONYME : il ne dit pas qui exploite. Mais une vigne déclarée d'un seul tenant au registre
// l'est par UN SEUL exploitant. Quand une vigne déclarée couvre à la fois des parcelles détenues par la société et des
// parcelles qui ne le sont pas, ces dernières sont exploitées par le même exploitant que les premières : si la société
// exploite elle-même ses vignes, elles sont probablement prises à bail (ou mises à disposition). VITIS le relève comme
// un FAIT, sans conclure, pour réclamer les baux sur un périmètre précis (arbitrage du 16/11).
//
// Pour chaque vigne déclarée : les parcelles du cadastre qu'elle recouvre (API Carto, module cadastre, par géométrie),
// la surface recouverte sur chacune ; on écarte les recouvrements de bord (dessin du registre décalé du cadastre).
// Seuils retenus par Claude, NON ARBITRÉS : une vigne déclarée n'est prise en compte que si sa part sur les parcelles
// détenues atteint 300 m² et 10 % de sa surface ; une parcelle non détenue n'est retenue que si la vigne la recouvre
// sur 300 m² et 20 % de sa contenance, ou sur 1 000 m² quelle que soit sa taille.
import area from '@turf/area';
import intersect from '@turf/intersect';
import { featureCollection } from '@turf/helpers';

const CARTO = 'https://apicarto.ign.fr/api';
const PARALLELE = 6, MAX = 40;
const DETENUE_MIN_M2 = 300, DETENUE_MIN_PART = 0.10;
const VOISINE_MIN_M2 = 300, VOISINE_MIN_PART = 0.20, VOISINE_SEUL_M2 = 1000;

const arrondir = (c) => (typeof c[0] === 'number' ? [Math.round(c[0] * 1e6) / 1e6, Math.round(c[1] * 1e6) / 1e6] : c.map(arrondir));
// la référence à 14 caractères, lue dans l'ordre où API Carto la donne (idu), sinon reconstituée
function reference(p) {
  if (p.idu && String(p.idu).length === 14) return String(p.idu).toUpperCase();
  const insee = String(p.code_insee || (p.code_dep || '') + (p.code_com || ''));
  const abs = String(p.com_abs || '000').padStart(3, '0'), sec = String(p.section || '').padStart(2, '0'), num = String(p.numero || '').padStart(4, '0');
  return (insee + abs + sec + num).toUpperCase();
}
async function parcellesSous(geometrie) {
  const u = new URL(CARTO + '/cadastre/parcelle');
  u.searchParams.set('geom', JSON.stringify(geometrie));
  u.searchParams.set('_limit', '500');
  const r = await fetch(u, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`cadastre — HTTP ${r.status}`);
  const j = await r.json();
  return j.features || [];
}
async function traiter(v, detenues) {
  const vigne = { type: 'Feature', properties: {}, geometry: v.geometrie };
  const totale = area(vigne) || 1;
  const sous = await parcellesSous(v.geometrie);
  let surDetenues = 0; const touchees = [], voisines = [];
  for (const f of sous) {
    if (!f.geometry) continue;
    const ref = reference(f.properties || {});
    let s = 0;
    try { const x = intersect(featureCollection([vigne, f])); s = x ? area(x) : 0; } catch { s = 0; }
    if (s < 1) continue;
    if (detenues.has(ref)) { surDetenues += s; touchees.push(ref); continue; }
    const contenance = Number((f.properties || {}).contenance || 0) || Math.round(area(f));
    voisines.push({ ref, commune: (f.properties || {}).nom_com || '', contenance_m2: contenance, recouvre_m2: Math.round(s),
      part: Math.min(1, s / (contenance || 1)), geometrie: { type: f.geometry.type, coordinates: arrondir(f.geometry.coordinates) } });
  }
  const prise = surDetenues >= DETENUE_MIN_M2 && surDetenues / totale >= DETENUE_MIN_PART;
  const retenues = prise ? voisines.filter((x) => x.recouvre_m2 >= VOISINE_SEUL_M2 || (x.recouvre_m2 >= VOISINE_MIN_M2 && x.part >= VOISINE_MIN_PART)) : [];
  return { id: v.id, code: v.code, campagne: v.campagne, surface_m2: Math.round(totale), sur_detenues_m2: Math.round(surDetenues),
    detenues_touchees: touchees, prise_en_compte: prise, hors_detention: retenues };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
  const vignes = (Array.isArray(c && c.vignes) ? c.vignes : []).filter((v) => v && v.geometrie && v.geometrie.coordinates).slice(0, MAX);
  const detenues = new Set((Array.isArray(c && c.detenues) ? c.detenues : []).map((x) => String(x).toUpperCase()));
  if (!vignes.length) return res.status(400).json({ erreur: 'Aucune vigne déclarée à croiser' });
  if (!detenues.size) return res.status(400).json({ erreur: 'Liste des parcelles détenues manquante' });
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(PARALLELE, vignes.length) }, async () => {
    while (i < vignes.length) {
      const k = i++;
      try { out[k] = await traiter(vignes[k], detenues); }
      catch (e) { out[k] = { id: vignes[k].id, erreur: String(e.message || e).slice(0, 200) }; }
    }
  }));
  return res.status(200).json({ resultats: out, seuils: { DETENUE_MIN_M2, DETENUE_MIN_PART, VOISINE_MIN_M2, VOISINE_MIN_PART, VOISINE_SEUL_M2 },
    source: 'Registre parcellaire graphique (ASP, anonyme) croisé avec le cadastre (API Carto, IGN) : faits relevés, sans conclusion' });
}
