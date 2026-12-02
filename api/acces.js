// VITIS — POST /api/acces { parcelles: [{ ref, geometrie }], detenues: ["33268000AB0012", …] } (envoi 32, 02/12/2026)
//
// Second rang du classement du 30/11 : « servitudes et accès ». Indice d'enclavement, sans conclusion.
// Au cadastre, les voies publiques et la plupart des chemins ruraux ne sont pas des parcelles : ils apparaissent comme un
// espace non cadastré entre les parcelles. Pour chaque parcelle de la société, VITIS demande au cadastre (API Carto, IGN)
// les parcelles qui la touchent, puis parcourt son contour tous les 2 m en se plaçant à 1,5 m à l'extérieur :
//   - point situé dans une autre parcelle de la société → la parcelle est contiguë à celle-ci (même îlot) ;
//   - point situé dans une parcelle d'un tiers → bordure avec un voisin ;
//   - point situé dans aucune parcelle → bordure avec l'espace non cadastré (voie, chemin, mais aussi ruisseau ou défaut de dessin).
// Le client regroupe les parcelles en îlots et signale ceux dont aucune parcelle ne borde l'espace non cadastré sur au moins 6 m.

const CARTO = 'https://apicarto.ign.fr/api';
const PARALLELE = 6, MAX = 40, PAS_M = 2, ECART_M = 1.5;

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
const anneaux = (g) => (!g ? [] : g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : []);
function dansAnneau(x, y, a) {
  let d = false;
  for (let i = 0, j = a.length - 1; i < a.length; j = i++) {
    const [xi, yi] = a[i], [xj, yj] = a[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d;
  }
  return d;
}
function dansPolygones(x, y, polys) {
  for (const p of polys) { if (!dansAnneau(x, y, p[0])) continue; let trou = false; for (let k = 1; k < p.length; k++) if (dansAnneau(x, y, p[k])) { trou = true; break; } if (!trou) return true; }
  return false;
}
function boite(polys) {
  let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
  polys.forEach((p) => p[0].forEach(([x, y]) => { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); }));
  return [a, b, c, d];
}
export function analyser(parcelle, voisins, detenues) {
  const polys = anneaux(parcelle.geometrie);
  if (!polys.length) return { ref: parcelle.ref, erreur: 'géométrie absente' };
  const lat = polys[0][0][0][1], mx = 111320 * Math.cos((lat * Math.PI) / 180), my = 110540;
  const autres = voisins.filter((v) => v.ref !== parcelle.ref).map((v) => ({ ref: v.ref, detenue: detenues.has(v.ref), polys: anneaux(v.geometrie) }))
    .map((v) => Object.assign(v, { b: boite(v.polys) }));
  let libre = 0, tiers = 0, contigu = 0;
  const contigues = new Set(), voisinsTiers = new Set();
  for (const p of polys) {
    const a = p[0];
    for (let i = 0; i + 1 < a.length; i++) {
      const [x1, y1] = a[i], [x2, y2] = a[i + 1];
      const dx = (x2 - x1) * mx, dy = (y2 - y1) * my, L = Math.hypot(dx, dy);
      if (L < 0.5) continue;
      const n = Math.max(1, Math.round(L / PAS_M)), nx = -dy / L, ny = dx / L;
      for (let k = 0; k < n; k++) {
        const t = (k + 0.5) / n, px = x1 + (x2 - x1) * t, py = y1 + (y2 - y1) * t;
        /* côté extérieur : celui des deux points décalés qui n'est pas dans la parcelle */
        let ox = px + (nx * ECART_M) / mx, oy = py + (ny * ECART_M) / my;
        if (dansPolygones(ox, oy, polys)) { ox = px - (nx * ECART_M) / mx; oy = py - (ny * ECART_M) / my; if (dansPolygones(ox, oy, polys)) continue; }
        const pas = L / n;
        const v = autres.find((w) => ox >= w.b[0] && ox <= w.b[2] && oy >= w.b[1] && oy <= w.b[3] && dansPolygones(ox, oy, w.polys));
        if (!v) libre += pas;
        else if (v.detenue) { contigu += pas; contigues.add(v.ref); }
        else { tiers += pas; voisinsTiers.add(v.ref); }
      }
    }
  }
  return { ref: parcelle.ref, perimetre_m: Math.round(libre + tiers + contigu), non_cadastre_m: Math.round(libre), tiers_m: Math.round(tiers), contigu_m: Math.round(contigu),
    contigues: [...contigues], voisins_tiers: [...voisinsTiers] };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
  const parcelles = (Array.isArray(c && c.parcelles) ? c.parcelles : []).filter((p) => p && p.ref && p.geometrie && p.geometrie.coordinates).slice(0, MAX);
  const detenues = new Set((Array.isArray(c && c.detenues) ? c.detenues : []).map((x) => String(x).toUpperCase()));
  if (!parcelles.length) return res.status(400).json({ erreur: 'parcelles (avec géométrie) requises' });
  parcelles.forEach((p) => detenues.add(String(p.ref).toUpperCase()));
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(PARALLELE, parcelles.length) }, async () => {
    while (i < parcelles.length) {
      const k = i++, p = parcelles[k];
      try {
        const f = await parcellesSous(p.geometrie);
        const voisins = f.filter((x) => x.geometry).map((x) => ({ ref: reference(x.properties || {}), geometrie: x.geometry }));
        out[k] = analyser({ ref: String(p.ref).toUpperCase(), geometrie: p.geometrie }, voisins, detenues);
      } catch (e) { out[k] = { ref: p.ref, erreur: String(e.message || e).slice(0, 200) }; }
    }
  }));
  return res.status(200).json({ resultats: out, pas_m: PAS_M, ecart_m: ECART_M,
    source: 'Cadastre (API Carto, IGN) : contour des parcelles comparé aux parcelles voisines ; indice, sans conclusion' });
}
