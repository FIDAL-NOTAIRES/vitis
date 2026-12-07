// VITIS — POST /api/protections { parcelles: [{ ref, geometrie }] } — protections patrimoniales et environnementales qui
// touchent chaque parcelle (arbitrage du 13/11/2026 : sites classés, abords de monuments historiques, Natura 2000 ;
// envoi du 30/11/2026). Faits seulement, sans conclusion.
//   • Natura 2000 (habitats, oiseaux), ZNIEFF de type 1 et 2, parcs nationaux et naturels régionaux, réserves naturelles :
//     API Carto (IGN), module nature (données de l'Office français de la biodiversité / Muséum, INPN) ;
//   • monuments historiques et leurs abords (servitude AC1), sites inscrits et classés (AC2) : API Carto, module du
//     Géoportail de l'urbanisme (servitudes d'utilité publique), seulement là où la servitude est numérisée.
// Pour ménager les services, une seule demande par couche et par COMMUNE (boîte englobant les parcelles de la commune),
// puis le croisement exact avec chaque parcelle se fait ici.
import area from '@turf/area';
import intersect from '@turf/intersect';
import { featureCollection } from '@turf/helpers';

const CARTO = 'https://apicarto.ign.fr/api';
const COUCHES = [
  { cle: 'natura-habitat', famille: 'Natura 2000 — habitats (ZSC / SIC)', url: '/nature/natura-habitat' },
  { cle: 'natura-oiseaux', famille: 'Natura 2000 — oiseaux (ZPS)', url: '/nature/natura-oiseaux' },
  { cle: 'znieff1', famille: 'ZNIEFF de type 1', url: '/nature/znieff1' },
  { cle: 'znieff2', famille: 'ZNIEFF de type 2', url: '/nature/znieff2' },
  { cle: 'pn', famille: 'Parc national', url: '/nature/pn' },
  { cle: 'pnr', famille: 'Parc naturel régional', url: '/nature/pnr' },
  { cle: 'rnn', famille: 'Réserve naturelle nationale', url: '/nature/rnn' },
  { cle: 'ac1', famille: 'Monument historique ou abords (servitude AC1)', url: '/gpu/assiette-sup-s', categorie: 'AC1' },
  { cle: 'ac2', famille: 'Site inscrit ou classé (servitude AC2)', url: '/gpu/assiette-sup-s', categorie: 'AC2' },
];
const nomDe = (p) => String(p.sitename || p.nom_site || p.nom || p.libelle || p.nomsuplitt || p.nomass || p.nom_sup || p.nomsup || p.sitecode || p.id_mnhn || p.idgen || 'sans nom').trim();

function boite(geoms) {
  let x0 = 180, y0 = 90, x1 = -180, y1 = -90;
  const voir = (c) => { if (typeof c[0] === 'number') { x0 = Math.min(x0, c[0]); x1 = Math.max(x1, c[0]); y0 = Math.min(y0, c[1]); y1 = Math.max(y1, c[1]); } else c.forEach(voir); };
  geoms.forEach((g) => voir(g.coordinates));
  const m = 0.0005;   // une cinquantaine de mètres de marge
  return { type: 'Polygon', coordinates: [[[x0 - m, y0 - m], [x1 + m, y0 - m], [x1 + m, y1 + m], [x0 - m, y1 + m], [x0 - m, y0 - m]]] };
}
// envoi 137 (07/12/2026, JFD : « ok pour 4 ») : avant le croisement exact (coûteux sur les grandes zones), on écarte les couples
// parcelle / zone dont les rectangles englobants ne se touchent pas.
function rect(g) {
  let x0 = 180, y0 = 90, x1 = -180, y1 = -90;
  const voir = (c) => { if (typeof c[0] === 'number') { if (c[0] < x0) x0 = c[0]; if (c[0] > x1) x1 = c[0]; if (c[1] < y0) y0 = c[1]; if (c[1] > y1) y1 = c[1]; } else c.forEach(voir); };
  voir(g.coordinates); return [x0, y0, x1, y1];
}
const seTouchent = (a, b) => a[0] <= b[2] && b[0] <= a[2] && a[1] <= b[3] && b[1] <= a[3];
async function couche(c, geom) {
  const u = new URL(CARTO + c.url);
  u.searchParams.set('geom', JSON.stringify(geom));
  if (c.categorie) u.searchParams.set('categorie', c.categorie);
  const r = await fetch(u, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const j = await r.json();
  return j.features || [];
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
  const parcelles = (Array.isArray(c && c.parcelles) ? c.parcelles : []).filter((p) => p && p.ref && p.geometrie && p.geometrie.coordinates).slice(0, 150);
  if (!parcelles.length) return res.status(400).json({ erreur: 'Aucune parcelle avec géométrie' });
  const parCommune = new Map();
  parcelles.forEach((p) => { const k = String(p.ref).slice(0, 5); (parCommune.get(k) || parCommune.set(k, []).get(k)).push(p); });
  const resultats = new Map(parcelles.map((p) => [p.ref, { ref: p.ref, protections: [] }]));
  const indisponibles = [];
  for (const [commune, liste] of parCommune) {
    const env = boite(liste.map((p) => p.geometrie)), rects = new Map(liste.map((p) => [p.ref, rect(p.geometrie)]));
    const reponses = await Promise.allSettled(COUCHES.map((k) => couche(k, env)));
    reponses.forEach((rep, i) => {
      const k = COUCHES[i];
      if (rep.status === 'rejected') { indisponibles.push({ commune, couche: k.famille, motif: String(rep.reason && rep.reason.message || rep.reason) }); return; }
      for (const f of rep.value) {
        if (!f.geometry) continue;
        let rf; try { rf = rect(f.geometry); } catch { rf = null; }
        for (const p of liste) {
          if (rf && !seTouchent(rf, rects.get(p.ref))) continue;
          const fp = { type: 'Feature', properties: {}, geometry: p.geometrie };
          let s = 0;
          try { const x = intersect(featureCollection([fp, f])); s = x ? area(x) : 0; } catch { s = 0; }
          if (s < 1) continue;
          const tot = area(fp) || 1, nom = nomDe(f.properties || {});
          const liste2 = resultats.get(p.ref).protections;
          if (!liste2.some((x) => x.cle === k.cle && x.nom === nom)) liste2.push({ cle: k.cle, famille: k.famille, nom, part: Math.min(1, s / tot) });
        }
      }
    });
  }
  return res.status(200).json({ resultats: [...resultats.values()], indisponibles, sources: {
    nature: 'API Carto (IGN), module nature — Natura 2000, ZNIEFF, parcs, réserves (INPN)',
    servitudes: 'API Carto (IGN), Géoportail de l\'urbanisme — servitudes AC1 et AC2, là où elles sont numérisées' } });
}
