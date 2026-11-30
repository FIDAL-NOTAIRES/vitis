// VITIS — GET /api/parcelles?siren=… — les parcelles détenues par la société (REDPAR, fichier des propriétaires
// des personnes morales de la DGFiP), avec le repérage des parcelles en nature de vigne (30/11/2026, premier envoi).
//
// Comme MARTEAU : VITIS ne réécrit pas la collecte, il appelle REDPAR. Le fichier des propriétaires ne connaît que la
// PROPRIÉTÉ ; les vignes exploitées sans être détenues (baux ruraux) viendront du croisement avec le registre
// parcellaire graphique (arbitrage du 16/11), dans un envoi suivant.

const REDPAR = process.env.REDPAR_BASE || 'https://redpar-backend.vercel.app';
const LIMITE = 20000;
// natures de culture du cadastre qui désignent la vigne (« VI » vignes ; quelques fichiers portent le libellé en clair)
const estVigne = (p) => /^VI\b|^VI$|vigne/i.test(String(p.nature_culture || p.groupe_nature_culture || p.nature || '').trim());

export default async function handler(req, res) {
  const siren = String(req.query?.siren || '').replace(/\D/g, '');
  if (siren.length !== 9) return res.status(400).json({ erreur: 'SIREN à neuf chiffres requis' });
  try {
    const url = new URL('/api/parcelles', REDPAR);
    url.searchParams.set('siren', siren); url.searchParams.set('limite', String(LIMITE));
    const r = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error(`REDPAR — HTTP ${r.status}`);
    const d = await r.json();
    const brutes = d.results || [];
    const vues = new Map();   // une parcelle peut revenir une fois par droit : on garde une ligne par référence
    for (const p of brutes) {
      const ref = p.code_parcelle; if (!ref) continue;
      const e = vues.get(ref) || { ref, commune: p.nom_commune || '', code_insee: p.code_insee || String(ref).slice(0, 5),
        departement: p.code_departement || String(ref).slice(0, 2), adresse: p.adresse || '',
        contenance_m2: Number(p.contenance_parcelle || p.contenance || 0), droits: [], natures: [], vigne: false };
      if (p.code_droit && !e.droits.includes(p.code_droit)) e.droits.push(p.code_droit);
      const n = String(p.nature_culture || '').trim(); if (n && !e.natures.includes(n)) e.natures.push(n);
      e.vigne = e.vigne || estVigne(p);
      vues.set(ref, e);
    }
    const parcelles = [...vues.values()].sort((a, b) => a.ref.localeCompare(b.ref));
    const ech = brutes[0] || {};
    return res.status(200).json({
      societe: { siren, denomination: ech.denomination || null, forme_juridique: ech.forme_juridique || null },
      millesime: d.millesime || null, tronque: Boolean(d.tronque), avertissement: d.avertissement || null,
      total: parcelles.length, vignes: parcelles.filter((p) => p.vigne).length,
      contenance_m2: parcelles.reduce((n, p) => n + p.contenance_m2, 0),
      contenance_vigne_m2: parcelles.filter((p) => p.vigne).reduce((n, p) => n + p.contenance_m2, 0),
      parcelles, source: 'REDPAR — fichier des propriétaires des personnes morales (DGFiP)',
    });
  } catch (e) {
    return res.status(502).json({ erreur: 'Parcelles indisponibles : ' + String(e.message || e).slice(0, 200) });
  }
}
