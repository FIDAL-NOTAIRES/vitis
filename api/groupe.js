// VITIS — GET /api/groupe?siren=… (envoi 6, 30/11/2026)
//
// Remontée vers la société mère et organigramme reconstitué (premier rang du
// classement du 30/11 : « remontée société mère / RBE », base de l'audit des
// marques « par société du groupe »).
//
// Source : API Recherche d'entreprises (gouv.fr, sans clé), comme l'étape ①.
// Méthode : un DIRIGEANT PERSONNE MORALE (président de SAS, gérant de SARL ou
// de société civile…) est un INDICE de contrôle, pas une preuve de détention
// du capital. On remonte de dirigeant en dirigeant (4 niveaux au plus), puis
// on cherche, pour chaque société de la chaîne, les sociétés dont elle est
// elle-même dirigeante (recherche plein texte sur sa dénomination, filtrée sur
// son SIREN). Le registre des bénéficiaires effectifs est d'accès restreint :
// il se réclame, avec les statuts et le registre des mouvements de titres.

const API = 'https://recherche-entreprises.api.gouv.fr/search';
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
let dernier = 0;
async function annuaire(params) {
  const attente = 160 - (Date.now() - dernier); if (attente > 0) await pause(attente); // ~6 appels / s au plus
  dernier = Date.now();
  const url = new URL(API);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const r = await fetch(url, { headers: { Accept: 'application/json' } });
  if (r.status === 429) { await pause(1200); return annuaire(params); }
  if (!r.ok) throw new Error(`annuaire des entreprises — HTTP ${r.status}`);
  return r.json();
}
const nom = (x) => x.nom_raison_sociale || x.nom_complet || '';
const siege = (x) => (x.siege ? (x.siege.adresse || [x.siege.code_postal, x.siege.libelle_commune].filter(Boolean).join(' ')) : '') || '';
// 01/12/2026 (essai réel sur Lascombes) : l'annuaire range les COMMISSAIRES AUX COMPTES parmi les dirigeants
// personnes morales ; la remontée partait vers Ernst & Young Audit puis ses confrères. Un commissaire aux comptes
// n'est pas un indice de contrôle : il est écarté de la remontée et de la descente.
const CONTROLE_EXCLU = /commissaire aux comptes|commissaire aux apports|commissaire a la fusion|commissaire à la fusion/i;
const morales = (x) => (x.dirigeants ?? []).filter((p) => p.siren && (p.type_dirigeant === 'personne morale' || !p.nom) && !CONTROLE_EXCLU.test(p.qualite || ''));
const fiche = (x) => ({ siren: x.siren, denomination: nom(x), siege: siege(x), active: x.etat_administratif === 'A',
  nature_juridique: x.nature_juridique || null, ape: x.activite_principale || null });

async function parSiren(siren) {
  const d = await annuaire({ q: siren, per_page: '5' });
  return (d.results ?? []).find((x) => x.siren === siren) || null;
}

// ---------- envoi 53 (04/12/2026, arbitrage JFD du 03/12) : CHAÎNE DES SOCIÉTÉS LIÉES et ALERTE DE PÉRIMÈTRE ----------
// GET /api/groupe?liens=SIREN — repris de MARTEAU (api/liens.js) : le BODACC (gratuit, sans clé) nomme, sur un avis de
// fusion, la société absorbante ET l'absorbée avec leurs numéros ; tout SIREN cité au registre d'une annonce de la société
// est un lien. Pour chaque société liée, REDPAR dit combien de parcelles restent inscrites à son nom : une alerte de
// périmètre n'est levée que si des biens existent. La machine détecte et propose ; aucune parcelle n'entre au périmètre
// sans validation humaine. Ici et pas dans un nouveau fichier : VITIS a déjà douze fonctions (plafond du plan gratuit).
const BODACC = 'https://bodacc-datadila.opendatasoft.com/api/explore/v2.1/catalog/datasets/annonces-commerciales/records';
const REDPAR = process.env.REDPAR_BASE || 'https://redpar-backend.vercel.app';
const CHAMPS = ['id', 'dateparution', 'familleavis', 'familleavis_lib', 'commercant', 'registre', 'listepersonnes', 'listeprecedentproprietaire',
  'listeprecedentexploitant', 'acte', 'modificationsgenerales', 'jugement', 'tribunal'].join(',');
const CLOTURE_PROCEDURE = /cl[oô]ture|extinction du passif|r[ée]tractation|infirm|fin de la proc[ée]dure/i;
const chiffres = (v) => String(v == null ? '' : v).replace(/\D/g, '');
const estSiren = (v) => /^\d{9}$/.test(v);
const json = (v) => { if (!v) return null; if (typeof v === 'object') return v; try { return JSON.parse(v); } catch { return null; } };
const personnesDe = (bloc) => { const o = json(bloc); if (!o || !o.personne) return []; return Array.isArray(o.personne) ? o.personne : [o.personne]; };
const identite = (p) => ({ siren: chiffres(p && p.numeroImmatriculation && p.numeroImmatriculation.numeroIdentification), denomination: ((p && p.denomination) || '').trim() || null });
function rolesFusion(descriptif) {
  const out = []; if (!descriptif) return out;
  const re = /soci[eé]t[eé]s?\s+absorb(ante|[eé]e)s?\s*:\s*([\s\S]*?)(?=soci[eé]t[eé]s?\s+absorb|$)/gi; let m;
  while ((m = re.exec(descriptif)) !== null) {
    const role = /ante/i.test(m[1]) ? 'absorbante' : 'absorbée', bloc = m[2] || '';
    const nom = (bloc.split(/\s*[:,]\s*forme/i)[0] || '').trim().replace(/[:,\s]+$/, '');
    const siren = chiffres((bloc.match(/identification\s*:?\s*([\d\s]{9,15})/i) || [])[1]);
    if (nom || estSiren(siren)) out.push({ role, denomination: nom || null, siren: estSiren(siren) ? siren : null });
  }
  return out;
}
function anciensNoms(descriptif) {
  const out = []; if (!descriptif) return out;
  for (const re of [/\(\s*ancienne\s*:\s*([^)]{2,120})\)/gi, /ancienne\s+d[eé]nomination\s*:\s*([^;.]{2,120}?)(?=\s*(?:;|ancienne\b|ancien\b|nouvelle\b|nouveau\b|date\b|à\s+compter|$))/gi]) {
    let m; while ((m = re.exec(descriptif)) !== null) { const n = m[1].trim().replace(/[,;.\s]+$/, ''); if (n.length > 1) out.push(n); }
  }
  return out;
}
function motifAlerte(roles) {
  if (roles.includes('absorbée')) return 'société absorbée d’après l’avis de fusion : des parcelles restent inscrites à son nom, la publicité foncière n’a peut-être pas suivi';
  if (roles.includes('absorbante')) return 'société absorbante d’après l’avis de fusion : vérifier que le transfert est publié parcelle par parcelle';
  return 'société citée dans une annonce de la société auditée, lien à qualifier : des parcelles sont inscrites à son nom';
}
async function pese(siren) {
  try {
    const r = await fetch(`${REDPAR}/api/parcelles?siren=${siren}&limite=1`, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(15000) });
    if (!r.ok) return null; const d = await r.json(); return typeof d.total === 'number' ? d.total : null;
  } catch { return null; }
}
async function liens(req, res) {
  const siren = chiffres(req.query.liens);
  if (!estSiren(siren)) return res.status(400).json({ erreur: 'siren requis (9 chiffres)' });
  let annonces = [], total = 0;
  try {
    const url = `${BODACC}?where=search(registre%2C%22${siren}%22)&select=${encodeURIComponent(CHAMPS)}&order_by=dateparution&limit=100`;
    const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error(`BODACC — HTTP ${r.status}`);
    const d = await r.json(); annonces = d.results || []; total = d.total_count == null ? annonces.length : d.total_count;
  } catch (e) {
    // sans le BODACC on ne sait rien de la chaîne : pas de liste vide, qui se lirait « aucun lien »
    return res.status(502).json({ erreur: 'BODACC indisponible — chaîne des sociétés liées à relancer', motif: String((e && e.message) || e) });
  }
  const noms = new Map(), lies = new Map();
  const nom = (n, source) => { if (!n) return; const k = String(n).toUpperCase().replace(/\s+/g, ' ').trim(); if (k.length < 2) return;
    const e = noms.get(k) || noms.set(k, { denomination: String(n).trim(), sources: [] }).get(k); if (!e.sources.includes(source)) e.sources.push(source); };
  const lien = (id, a) => { if (!estSiren(id.siren) || id.siren === siren) return null;
    const e = lies.get(id.siren) || lies.set(id.siren, { siren: id.siren, denominations: [], roles: [], annonces: [] }).get(id.siren);
    if (id.denomination && !e.denominations.includes(id.denomination)) e.denominations.push(id.denomination);
    if (!e.annonces.some((x) => x.id === a.id)) e.annonces.push({ id: a.id, date: a.dateparution, famille: a.familleavis_lib || a.familleavis || '' });
    return e; };
  for (const a of annonces) {
    if (a.familleavis !== 'vente') nom(a.commercant, a.id);
    for (const p of personnesDe(a.listepersonnes)) { const id = identite(p); if (id.siren === siren) nom(id.denomination, a.id); else lien(id, a); }
    for (const b of [a.listeprecedentproprietaire, a.listeprecedentexploitant]) for (const p of personnesDe(b)) { const id = identite(p); if (id.siren === siren) nom(id.denomination, a.id); else lien(id, a); }
    for (const rg of (Array.isArray(a.registre) ? a.registre : [a.registre])) { const s = chiffres(rg); if (estSiren(s) && s !== siren) lien({ siren: s, denomination: null }, a); }
    const acte = json(a.acte);
    for (const r of rolesFusion(acte && acte.descriptif)) {
      if (r.siren && r.siren !== siren) { const e = lien({ siren: r.siren, denomination: r.denomination }, a); if (e && !e.roles.includes(r.role)) e.roles.push(r.role); }
      else if (r.siren === siren && r.denomination) nom(r.denomination, a.id);
    }
    const modif = json(a.modificationsgenerales);
    for (const n of anciensNoms(modif && modif.descriptif)) nom(n, a.id);
  }
  const liste = [...lies.values()].slice(0, 40);
  for (let i = 0; i < liste.length; i += 4) await Promise.all(liste.slice(i, i + 4).map(async (l) => { l.parcelles = await pese(l.siren); }));
  // procédure collective de la société auditée : la dernière annonce de la famille fait foi
  const coll = annonces.filter((a) => a.familleavis === 'collective' && (Array.isArray(a.registre) ? a.registre : [a.registre]).some((r) => chiffres(r) === siren)).map((a) => {
    const j = json(a.jugement) || {}; return { date: j.date || a.dateparution, nature: String(j.nature || j.famille || '').trim(), tribunal: a.tribunal || null, id: a.id }; })
    .sort((x, y) => String(x.date || '').localeCompare(String(y.date || '')));
  const der = coll[coll.length - 1];
  const fiche = (id) => `https://www.bodacc.fr/pages/annonces-commerciales-detail/?q.id=id:${id}`;
  return res.status(200).json({
    siren, annonces_lues: annonces.length, annonces_total: total, tronque: total > annonces.length,
    denominations: [...noms.values()].map((n) => ({ denomination: n.denomination, annonces: n.sources.length })),
    procedure_collective: der ? { en_cours: !CLOTURE_PROCEDURE.test(der.nature), nature: der.nature || 'annonce de procédure collective', date: der.date, tribunal: der.tribunal, source: fiche(der.id) } : null,
    societes_liees: liste.map((l) => ({ siren: l.siren, denomination: l.denominations[0] || null, roles: l.roles, parcelles: l.parcelles,
      motif: l.parcelles ? motifAlerte(l.roles) : null, annonces: l.annonces.slice(0, 3).map((x) => ({ date: x.date, famille: x.famille, url: fiche(x.id) })) })),
    non_pesees: Math.max(0, lies.size - liste.length),
    source: 'BODACC (DILA, Licence ouverte 2.0) ; REDPAR (fichier des propriétaires des personnes morales, DGFiP)',
  });
}

export default async function handler(req, res) {
  if (req.query?.liens != null) return liens(req, res);
  const siren = String(req.query?.siren ?? '').replace(/\D/g, '');
  if (siren.length !== 9) return res.status(400).json({ erreur: 'siren requis (9 chiffres)' });
  try {
    const depart = await parSiren(siren);
    if (!depart) return res.status(404).json({ erreur: 'société introuvable dans l’annuaire' });

    // 1) remontée : de dirigeant personne morale en dirigeant personne morale
    const chaine = [{ ...fiche(depart), niveau: 0, dirigeants_morales: morales(depart).map((p) => ({ siren: p.siren, denomination: p.denomination || '', qualite: p.qualite || '' })) }];
    const vus = new Set([siren]);
    let courant = depart;
    for (let niveau = 1; niveau <= 4; niveau++) {
      const pm = morales(courant).filter((p) => !vus.has(p.siren));
      if (!pm.length) break;
      // plusieurs dirigeants personnes morales : on les signale tous, on remonte par le premier (président, gérant)
      const p = pm[0]; vus.add(p.siren);
      const x = await parSiren(p.siren);
      if (!x) { chaine.push({ siren: p.siren, denomination: p.denomination || '', siege: '', active: null, niveau, qualite_envers_le_niveau_inferieur: p.qualite || '', introuvable: true }); break; }
      chaine.push({ ...fiche(x), niveau, qualite_envers_le_niveau_inferieur: p.qualite || '', autres_dirigeants_morales: pm.slice(1).map((o) => ({ siren: o.siren, denomination: o.denomination || '', qualite: o.qualite || '' })),
        dirigeants_morales: morales(x).map((o) => ({ siren: o.siren, denomination: o.denomination || '', qualite: o.qualite || '' })) });
      courant = x;
    }

    // 2) descente : pour chaque société de la chaîne, les sociétés qu'elle dirige
    const filiales = new Map();
    for (const membre of chaine) {
      if (!membre.denomination || membre.introuvable) continue;
      for (let page = 1; page <= 2; page++) {
        const d = await annuaire({ q: membre.denomination, per_page: '25', page: String(page) });
        (d.results ?? []).forEach((x) => {
          if (x.siren === membre.siren) return;
          const lien = (x.dirigeants ?? []).find((p) => p.siren === membre.siren && !CONTROLE_EXCLU.test(p.qualite || ''));
          if (!lien) return;
          const e = filiales.get(x.siren) || { ...fiche(x), dirigee_par: [] };
          e.dirigee_par.push({ siren: membre.siren, denomination: membre.denomination, qualite: lien.qualite || '' });
          filiales.set(x.siren, e);
        });
        if ((d.total_pages ?? 1) <= page) break;
      }
    }
    chaine.forEach((m) => filiales.delete(m.siren));

    return res.status(200).json({
      siren, chaine, filiales: [...filiales.values()].sort((a, b) => a.denomination.localeCompare(b.denomination)),
      source: 'API Recherche d\'entreprises — gouv.fr (dirigeants personnes morales : indice de contrôle, non preuve de détention)',
    });
  } catch (e) {
    return res.status(502).json({ erreur: 'annuaire des entreprises indisponible', motif: e.message });
  }
}
