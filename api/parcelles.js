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

// ---------- envoi 94 (07/12/2026) : deux autres portes de REDPAR, relayées ici (douze fonctions au plus par déploiement) ----------
//   GET ?proprietaires=REF1,REF2…  recherche INVERSE (REDPAR /api/proprietaires) : les PERSONNES MORALES titulaires de droits
//        sur des parcelles données — pour les parcelles « supposées louées ». Une parcelle « manquante » n'est pas sans
//        propriétaire : aucune personne morale n'y est titulaire au fichier (personne physique, le plus souvent).
//   GET ?locaux=SIREN  les locaux bâtis au nom de la société (REDPAR /api/locaux) : ni surface ni nature dans ce fichier.
async function relais(res, chemin, params, mise) {
  try {
    const url = new URL(chemin, REDPAR);
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(55000) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.erreur || d.error || `REDPAR — HTTP ${r.status}`);
    return res.status(200).json(mise(d));
  } catch (e) {
    return res.status(502).json({ erreur: 'REDPAR indisponible : ' + String(e.name === 'TimeoutError' ? 'délai dépassé' : (e.message || e)).slice(0, 200) });
  }
}
const lettre = (c) => (String(c || '').match(/^\s*([A-Z])/) || [])[1] || '';

export default async function handler(req, res) {
  if (req.query?.proprietaires != null) {
    const ids = [...new Set(String(req.query.proprietaires).toUpperCase().split(/[,; ]+/).filter((x) => /^[0-9A-Z]{14}$/.test(x)))].slice(0, 400);
    if (!ids.length) return res.status(400).json({ erreur: 'références de parcelles requises (14 caractères)' });
    return relais(res, '/api/proprietaires', { ids: ids.join(',') }, (d) => ({
      millesime: d.millesime || null, avertissement: d.avertissement || null, manquants: d.manquants || [],
      parcelles: (d.results || []).map((p) => ({ ref: p.code_parcelle, titulaires: (p.titulaires || []).map((t) => ({
        siren: t.numero_siren || null, denomination: t.denomination || '', forme: t.forme_juridique || '', droit: lettre(t.code_droit), groupe: t.groupe_libelle || '', syndicat: Boolean(t.syndicat) })) })),
      source: 'REDPAR — fichier des propriétaires des personnes morales (DGFiP), recherche par parcelle' }));
  }
  if (req.query?.locaux != null) {
    const s9 = String(req.query.locaux).replace(/\D/g, '');
    if (s9.length !== 9) return res.status(400).json({ erreur: 'SIREN à neuf chiffres requis' });
    return relais(res, '/api/locaux', { siren: s9, limite: '5000' }, (d) => ({
      millesime: d.millesime || null, total: Number(d.total) || 0, retournes: Number(d.retournes) || (d.results || []).length, tronque: Boolean(d.tronque),
      locaux: (d.results || []).map((l) => ({ ref: l.code_parcelle, commune: l.nom_commune || '', adresse: l.adresse || '', batiment: l.batiment || '', entree: l.entree || '',
        niveau: l.niveau || '', porte: l.porte || '', droit: lettre(l.code_droit) })),
      source: 'REDPAR — fichier des locaux des personnes morales (DGFiP)' }));
  }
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
