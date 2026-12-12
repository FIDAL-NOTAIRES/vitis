// VITIS — GET /api/rne (envoi 14, 01/12/2026)
//
// Branchement du Registre national des entreprises (INPI), accès ouvert le
// 01/12/2026 sur le compte data.inpi.fr de l'étude (bases « Informations des
// entreprises », « Comptes annuels », « Actes », mode API).
//
//   GET /api/rne?siren=123456789  → actes et comptes annuels déposés (métadonnées)
//   GET /api/rne?acte=ID          → PDF de l'acte
//   GET /api/rne?bilan=ID         → PDF des comptes annuels
//   GET /api/rne?essai_be=SIREN   → ESSAI (envoi 62, 04/12/2026) : le compte de l'étude reçoit-il les bénéficiaires
//                                   effectifs ? Ne rend QUE des comptes et des noms de rubriques, aucune donnée personnelle.
//                                   Envoi 150 : rend aussi la structure (noms des rubriques, sans valeur) et ce que la lecture a trouvé.
//   GET /api/rne?be=SIREN         → envoi 150 (accès élargi par l'envoi 151 : connexion de FUSION ou MARTEAU, voir autoriser())
//                                   envoi 150 (09/12/2026) : BÉNÉFICIAIRES EFFECTIFS, relais unique de la suite (arbitrage JFD du
//                                   09/12) : VITIS est le seul outil qui se connecte à l'INPI ; MARTEAU, REDPAR et FUSION l'appellent.
//                                   Accès : la personne connectée à VITIS (CARNET, en-tête X-Carnet-Jeton), OU un autre outil de
//                                   l'étude, de serveur à serveur, avec le jeton machine (en-tête X-Fidal-Jeton = variable RBE_JETON,
//                                   même valeur sur vitis, marteau, redpar et fusion). Jamais sans l'un des deux : données personnelles
//                                   d'accès restreint (L. 561-46 du code monétaire et financier). Réponse jamais mise en cache.
//
// Source : documentation technique INPI « Accéder aux actes » v3.0 (mai 2024) et
// « Accéder aux comptes annuels » v4 (mai 2024) : connexion POST /api/sso/login
// (adresse et mot de passe du compte), jeton en « Authorization: Bearer » ;
// GET /api/companies/{siren}/attachments ; GET /api/actes/{id}/download ;
// GET /api/bilans/{id}/download. Quota INPI : 10 000 appels par jour.
// Identifiants : variables Vercel RNE_USERNAME et RNE_PASSWORD (jamais dans le code).
// Les documents marqués « deleted » sont écartés, comme l'exige la licence.

import { timingSafeEqual } from 'node:crypto';
import { verifierPersonne } from './_acces.js';

const RNE = 'https://registre-national-entreprises.inpi.fr';
const PLAFOND = 4.4 * 1024 * 1024; // une fonction Vercel ne rend pas plus de 4,5 Mo

let jeton = null, jetonLe = 0;
async function connexion(forcer) {
  if (!forcer && jeton && Date.now() - jetonLe < 30 * 60 * 1000) return jeton;
  const username = process.env.RNE_USERNAME, password = process.env.RNE_PASSWORD;
  if (!username || !password) { const e = new Error('identifiants RNE absents (variables RNE_USERNAME et RNE_PASSWORD)'); e.statut = 503; throw e; }
  const r = await fetch(RNE + '/api/sso/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.token) { const e = new Error(r.status === 401 || r.status === 403 ? 'connexion au RNE refusée (identifiants ou accès à vérifier)' : `connexion au RNE impossible — HTTP ${r.status}`); e.statut = 502; throw e; }
  jeton = d.token; jetonLe = Date.now();
  return jeton;
}

async function appel(chemin, brut) {
  for (let essai = 0; essai < 2; essai++) {
    const t = await connexion(essai > 0);
    const ctl = new AbortController(); const minuterie = setTimeout(() => ctl.abort(), 50000);
    const r = await fetch(RNE + chemin, { headers: { Authorization: 'Bearer ' + t, Accept: brut ? 'application/pdf' : 'application/json' }, signal: ctl.signal })
      .finally(() => clearTimeout(minuterie));
    if (r.status === 401 && essai === 0) { jeton = null; continue; }
    if (r.status === 404) { const e = new Error('inconnu du RNE'); e.statut = 404; throw e; }
    if (r.status === 429) { const e = new Error('quota journalier du RNE atteint'); e.statut = 429; throw e; }
    if (!r.ok) { const e = new Error(`RNE — HTTP ${r.status}`); e.statut = 502; throw e; }
    return r;
  }
}


/* ---------- envoi 150 : lecture des bénéficiaires effectifs dans la fiche RNE (formalité) ----------
   Lecture tolérante : les noms de rubriques de l'INPI sont cherchés par motif, pour ne pas casser si la formalité varie.
   Rien n'est inventé : une donnée absente reste null. */
const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
function trouverListe(x, prof) {
  if (!x || typeof x !== 'object' || prof > 8) return null;
  if (Array.isArray(x.beneficiairesEffectifs)) return x.beneficiairesEffectifs;
  for (const v of Object.values(x)) { const t = v && typeof v === 'object' ? trouverListe(v, prof + 1) : null; if (t) return t; }
  return null;
}
function feuilles(x, prefixe, sortie, prof) {   // { 'a.b.c': valeur } pour toutes les valeurs simples
  if (!x || typeof x !== 'object' || prof > 6) return sortie;
  for (const [k, v] of Object.entries(x)) {
    const c = prefixe ? prefixe + '.' + k : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) feuilles(v, c, sortie, prof + 1);
    else if (Array.isArray(v)) { if (v.every((e) => e == null || typeof e !== 'object')) sortie[c] = v; else v.forEach((e, i) => feuilles(e, c + '[' + i + ']', sortie, prof + 1)); }
    else sortie[c] = v;
  }
  return sortie;
}
const dernier = (c) => c.split('.').pop().replace(/\[\d+\]$/, '');
function chercher(f, motif, exclure) {
  for (const [c, v] of Object.entries(f)) { const k = dernier(c);
    if (motif.test(k) && !(exclure && exclure.test(c)) && v != null && v !== '' && !(Array.isArray(v) && !v.length)) return v; }
  return null;
}
const nombre = (v) => { if (v == null || v === '' || typeof v === 'boolean') return null; const n = Number(String(v).replace(',', '.').replace(/[^0-9.]/g, '')); return Number.isFinite(n) ? n : null; };
const dateIso = (v) => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(String(v || '')); return m ? m[1] + '-' + m[2] + (m[3] ? '-' + m[3] : '') : null; };
// envoi 151 : libellés calés sur les rubriques réelles de l'INPI (structure relevée sur Lascombes le 09/12/2026)
const LIB_MODES = {
  detention25pCapital: 'plus de 25 % du capital',
  detention25pDroitVote: 'plus de 25 % des droits de vote',
  detentionPartDirecte: 'capital détenu directement',
  detentionPartIndirecte: 'capital détenu indirectement',
  detentionCapitalIndirecteIndivision: 'capital détenu indirectement, en indivision',
  detentionCapitalIndirectesPersonnesMorales: 'capital détenu indirectement, par des personnes morales',
  detentionVoteDirecte: 'droits de vote détenus directement',
  detentionVoteIndirecte: 'droits de vote détenus indirectement',
  detentionVoteIndirecteIndivision: 'droits de vote détenus indirectement, en indivision',
  detentionVoteIndirectePersonnesMorales: 'droits de vote détenus indirectement, par des personnes morales',
  detentionPouvoirDecisionAG: 'pouvoir de décision en assemblée générale',
  detentionPouvoirNommageMembresConseilAdmin: 'pouvoir de nommer ou de révoquer les dirigeants',
  detentionAutresMoyensControle: 'autres moyens de contrôle',
  beneficiaireRepresentantLegal: 'représentant légal (à défaut de bénéficiaire par le capital ou le contrôle)',
  representantLegalPlacementSansGestionDelegue: 'représentant légal d’un placement collectif sans gestion déléguée',
  partsDirectesPleinePropriete: 'parts détenues directement en pleine propriété',
  partsDirectesNuePropriete: 'parts détenues directement en nue-propriété',
  partsIndirectesIndivision: 'parts détenues indirectement, en indivision',
  partsIndirectesIndivisionPleinePropriete: 'parts détenues indirectement en indivision, en pleine propriété',
  partsIndirectesIndivisionNuePropriete: 'parts détenues indirectement en indivision, en nue-propriété',
  partsIndirectesPersonnesMorales: 'parts détenues indirectement, par des personnes morales',
  partsIndirectesPmoralesPleinePropriete: 'parts détenues par des personnes morales, en pleine propriété',
  partsIndirectesPmoralesNuePropriete: 'parts détenues par des personnes morales, en nue-propriété',
  voteDirectePleinePropriete: 'droits de vote directs en pleine propriété',
  voteDirecteNuePropriete: 'droits de vote directs en nue-propriété',
  voteDirecteUsufruit: 'droits de vote directs en usufruit',
  voteIndirecteIndivision: 'droits de vote indirects, en indivision',
  voteIndirecteIndivisionPleinePropriete: 'droits de vote indirects en indivision, en pleine propriété',
  voteIndirecteIndivisionNuePropriete: 'droits de vote indirects en indivision, en nue-propriété',
  voteIndirecteIndivisionUsufruit: 'droits de vote indirects en indivision, en usufruit',
  voteIndirectePersonnesMorales: 'droits de vote indirects, par des personnes morales',
  voteIndirectePmoralesPleinePropriete: 'droits de vote par des personnes morales, en pleine propriété',
  voteIndirectePmoralesNuePropriete: 'droits de vote par des personnes morales, en nue-propriété',
  voteIndirectePmoralesUsufruit: 'droits de vote par des personnes morales, en usufruit',
  vocationTitulaireDirectePleinePropriete: 'vocation à devenir titulaire, directement, en pleine propriété',
  vocationTitulaireDirecteNuePropriete: 'vocation à devenir titulaire, directement, en nue-propriété',
  vocationTitulaireIndirecteIndivision: 'vocation à devenir titulaire, indirectement, en indivision',
  vocationTitulaireIndirectePleinePropriete: 'vocation à devenir titulaire, indirectement, en pleine propriété',
  vocationTitulaireIndirecteNuePropriete: 'vocation à devenir titulaire, indirectement, en nue-propriété',
  vocationTitulaireIndirectePersonnesMorales: 'vocation à devenir titulaire, par des personnes morales',
  vocationTitulaireIndirectePmoralesPleinePropriete: 'vocation à devenir titulaire, par des personnes morales, en pleine propriété',
  vocationTitulaireIndirectePmoralesNuePropriete: 'vocation à devenir titulaire, par des personnes morales, en nue-propriété',
};
// rubriques doublons (suffixe Rdd) et totaux chiffrés : jamais lus comme un mode
const MODE_ECARTE = /Rdd$|^detentionPartTotale$|^detentionVoteTotal$|Present$/;
function libelleMode(k) {
  if (LIB_MODES[k]) return LIB_MODES[k];
  return k.replace(/^detention/i, 'détention ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().trim();
}
function lireBeneficiaire(item) {
  const b = (item && item.beneficiaire) || {}, mod = (item && item.modalite) || {};
  const fb = feuilles(b, '', {}, 0), fm = feuilles(mod, '', {}, 0), fi = feuilles(item, '', {}, 0);
  const pren = chercher(fb, /^prenoms?$/i);
  const naissance = dateIso(chercher(fb, /^dateDeNaissance$|^dateNaissance$/i));
  const nationalite = chercher(fb, /^nationalite$/i) || chercher(fb, /nationalite/i);
  const pays = chercher(fb, /^pays$/i, /naissance/i) || chercher(fb, /^codePays$/i, /naissance/i);
  // envoi 173 (10/12/2026, JFD : « capital et droits de vote, je suis toujours à zéro ») : l'INPI garde DEUX jeux de rubriques.
  // Les rubriques simples (detentionPartTotale, partsDirectesPleinePropriete…) viennent des formalités faites au RNE ; les rubriques
  // suffixées « Rdd » (reprise de données) viennent des déclarations reprises des greffes, et les rubriques simples y restent alors
  // à 0 / false. Lire les simples seules donnait 0 % et « non précisé » pour toute déclaration reprise. Désormais : jeu simple s'il
  // porte quelque chose, sinon jeu « Rdd » ; total déclaré s'il est positif, sinon somme des parts (directes, indivision, personnes
  // morales, sans compter deux fois un sous-total) ; un 0 que rien ne vient étayer devient « non déclaré » (null), jamais 0 %.
  const lirePct = (suf) => {
    const vals = new Map();
    for (const [c, v] of Object.entries(fm)) { const k = dernier(c); if (typeof v === 'boolean') continue; const n = nombre(v); if (n == null) continue;
      if (suf ? k.endsWith(suf) : !/Rdd$/.test(k)) { const base = suf ? k.slice(0, -suf.length) : k; if (!vals.has(base)) vals.set(base, n); } }
    const v = (k) => vals.get(k) ?? null, somme = (...ks) => ks.reduce((t, k) => t + (v(k) || 0), 0), bloc = (agr, ...det) => Math.max(v(agr) || 0, somme(...det));
    const capT = v('detentionPartTotale'), voteT = v('detentionVoteTotal') ?? v('detentionVotesTotal');
    const capS = somme('partsDirectesPleinePropriete', 'partsDirectesNuePropriete') + bloc('partsIndirectesIndivision', 'partsIndirectesIndivisionPleinePropriete', 'partsIndirectesIndivisionNuePropriete')
      + bloc('partsIndirectesPersonnesMorales', 'partsIndirectesPmoralesPleinePropriete', 'partsIndirectesPmoralesNuePropriete');
    const voteS = somme('voteDirectePleinePropriete', 'voteDirecteNuePropriete', 'voteDirecteUsufruit')
      + bloc('voteIndirecteIndivision', 'voteIndirecteIndivisionPleinePropriete', 'voteIndirecteIndivisionNuePropriete', 'voteIndirecteIndivisionUsufruit')
      + bloc('voteIndirectePersonnesMorales', 'voteIndirectePmoralesPleinePropriete', 'voteIndirectePmoralesNuePropriete', 'voteIndirectePmoralesUsufruit');
    const capital = capT > 0 ? capT : capS > 0 ? Math.min(100, capS) : (capT ?? (vals.size ? 0 : null));
    const votes = voteT > 0 ? voteT : voteS > 0 ? Math.min(100, voteS) : (voteT ?? (vals.size ? 0 : null));
    return { capital, votes, rempli: capital > 0 || votes > 0 };
  };
  const modesDe = (suf) => { const l = [];
    for (const [c, v] of Object.entries(fm)) { let k = dernier(c); if (v !== true) continue;
      if (suf) { if (!k.endsWith(suf)) continue; k = k.slice(0, -suf.length); } else if (/Rdd$/.test(k)) continue;
      if (/^beneficiaireRepresentantLegal$/i.test(k) || MODE_ECARTE.test(k)) continue; const t = libelleMode(k); if (!l.includes(t)) l.push(t); }
    return l; };
  const pSimple = lirePct(''), pRdd = lirePct('Rdd'), mSimple = modesDe(''), mRdd = modesDe('Rdd');
  const P = pSimple.rempli ? pSimple : pRdd.rempli ? pRdd : pSimple;   // pourcentages et modes : chacun pris là où il est renseigné
  const modes = mSimple.length ? mSimple : mRdd;
  const reprise = (P === pRdd) || (!mSimple.length && mRdd.length > 0);
  let capital = P.capital, votes = P.votes;
  if (capital === 0 && !(votes > 0)) capital = null;   // 0 sans rien qui l'étaye : le registre ne porte pas de pourcentage
  if (votes === 0 && !(capital > 0)) votes = null;
  // modalitesDeControle : liste de libellés ou de codes, reprise telle quelle quand elle est lisible
  { const mc = mod.modalitesDeControle; (Array.isArray(mc) ? mc : mc ? [mc] : []).forEach((x) => { const t = typeof x === 'string' ? x : x && (x.libelle || x.modalite || x.code); if (t && !/^\d+$/.test(String(t)) && !modes.includes(String(t))) modes.push(String(t)); }); }
  const representant = fm.beneficiaireRepresentantLegal === true || chercher(fm, /RepresentantLegal/i) === true || fm.beneficiaireRepresentantLegalRdd === true;
  if (representant && !modes.length) modes.push(libelleMode('beneficiaireRepresentantLegal'));
  const declare = dateIso(item && item.dateDebut) || dateIso(chercher(fi, /^dateEffet|^dateDebut|^dateDeclaration|^dateGreffe|^dateEffetDetention|^dateDeEffet/i, /naissance|dateFin|Present$/i));
  const fin = dateIso(chercher(fi, /^dateFin|^dateSortie|^dateCessation|^dateDeFin/i));
  const actifDit = chercher(fi, /^actif$|^estActif$|^indicateurActif$/i);
  return {
    nom: chercher(fb, /^nom$/i) || null, nom_usage: chercher(fb, /^nomUsage$/i) || null,
    prenoms: Array.isArray(pren) ? pren.join(' ') : pren || null,
    naissance: naissance ? (naissance.length >= 7 ? MOIS[Number(naissance.slice(5, 7)) - 1] + ' ' + naissance.slice(0, 4) : naissance.slice(0, 4)) : null,   // mois et année seulement
    nationalite: nationalite || null, pays_residence: pays || null,
    capital_pct: capital, votes_pct: votes, modes, representant_legal: representant, reprise_greffe: reprise,
    declare_le: declare, fin_le: fin,
    actif: actifDit === false ? false : actifDit === true ? true : !fin,
  };
}
// 12/12/2026 (NOSCO v0.7, vignettes au survol voulues par JFD) : la même fiche RNE porte le CAPITAL de la société et ses
// DIRIGEANTS (« pouvoirs ») avec leurs dates. Lecture défensive (rubriques cherchées par leur nom, l'INPI ayant plusieurs
// versions de schéma) ; À VÉRIFIER sur données réelles (essai_be). Rien de plus que ce qu'expose le registre public.
function trouverPouvoirs(x, prof, acc) {
  if (!x || typeof x !== 'object' || prof > 9) return acc;
  if (Array.isArray(x.pouvoirs)) x.pouvoirs.forEach((p) => acc.push(p));
  for (const [k, v] of Object.entries(x)) if (k !== 'pouvoirs' && k !== 'beneficiairesEffectifs' && v && typeof v === 'object') trouverPouvoirs(v, prof + 1, acc);
  return acc;
}
function lireSociete(d) {
  const f = feuilles(d, '', {}, 0);
  // feuilles s'arrête à 6 niveaux : on cherche aussi plus bas, rubrique par rubrique
  const cherche = (x, re, p) => { if (!x || typeof x !== 'object' || p > 10) return null;
    for (const [k, v] of Object.entries(x)) { if (re.test(k) && v != null && v !== '' && typeof v !== 'object') return v; }
    for (const v of Object.values(x)) { const t = v && typeof v === 'object' ? cherche(v, re, p + 1) : null; if (t != null) return t; } return null; };
  const capital = nombre(chercher(f, /^montantCapital$/i) ?? cherche(d, /^montantCapital$/i, 0));
  const devise = chercher(f, /^deviseCapital$/i) ?? cherche(d, /^deviseCapital$/i, 0);
  const dirigeants = trouverPouvoirs(d, 0, []).map((p) => {
    const fp = feuilles(p, '', {}, 0);
    const indiv = Object.keys(fp).some((c) => /individu|descriptionPersonne/i.test(c));
    if (!indiv) return null;
    const pren = chercher(fp, /^prenoms?$/i), naiss = dateIso(chercher(fp, /^dateDeNaissance$|^dateNaissance$/i));
    return {
      nom: chercher(fp, /^nom$|^nomUsage$/i) || null, prenoms: Array.isArray(pren) ? pren.join(' ') : pren || null,
      role: chercher(fp, /^roleEntreprise$|^libelleRole$|^role$/i) || null,
      date_prise_fonction: dateIso(chercher(fp, /^dateEffetRoleDeclarant$|^dateDebut$|^dateEffet$|^dateNomination$/i, /naissance/i)) || null,
      naissance_mois: naiss ? naiss.slice(5, 7) + '/' + naiss.slice(0, 4) : null,
      nationalite: chercher(fp, /^nationalite$/i) || null,
      pays_residence: chercher(fp, /^pays$|^codePays$/i, /naissance/i) || null,
    };
  }).filter((x) => x && (x.nom || x.prenoms));
  return { capital: capital != null ? capital : null, devise: devise || null, dirigeants };
}
function lireBeneficiaires(d) {
  const liste = trouverListe(d, 0) || [];
  const lus = liste.map(lireBeneficiaire).filter((x) => x.nom || x.prenoms);
  // deux fiches identiques (même personne, même date) : une seule
  const vus = new Set(), uniques = [];
  lus.forEach((x) => { const k = [x.nom, x.prenoms, x.naissance, x.declare_le, x.fin_le].join('|'); if (!vus.has(k)) { vus.add(k); uniques.push(x); } });
  uniques.sort((a, b) => (b.actif - a.actif) || String(b.declare_le || '').localeCompare(String(a.declare_le || '')));
  const annonce = (function cherche(x, p) { if (!x || typeof x !== 'object' || p > 6) return null; if (typeof x.nombreBeneficiairesEffectifsActifs === 'number') return x.nombreBeneficiairesEffectifsActifs;
    for (const v of Object.values(x)) { const t = v && typeof v === 'object' ? cherche(v, p + 1) : null; if (t != null) return t; } return null; })(d, 0);
  return { beneficiaires: uniques, fiches_lues: liste.length, nombre_actifs_annonce: annonce };
}
function structure(liste) {   // noms des rubriques sans aucune valeur, pour le contrôle de lecture
  const cles = new Set();
  (liste || []).forEach((it) => Object.keys(feuilles(it, '', {}, 0)).forEach((c) => cles.add(c.replace(/\[\d+\]/g, '[]'))));
  return [...cles].sort();
}
// envoi 151 : les autres outils appellent ce relais DEPUIS LA PAGE de la personne, avec la preuve de connexion de leur outil :
//   FUSION  → connexion CARNET (X-Carnet-Jeton) + X-Fidal-Outil: fusion — CARNET dit si la personne a accès à FUSION ;
//   MARTEAU → jeton Google de la connexion du matin (Authorization: Bearer …) — le compte doit être de l'étude (RBE_DOMAINES,
//             à défaut « fidal.notaires.fr »), vérifié auprès de Google ;
//   serveur à serveur → X-Fidal-Jeton (RBE_JETON), gardé pour un appel sans personne.
// Origines admises (pages des outils) : RBE_ORIGINES, à défaut la liste ci-dessous.
const ORIGINES = (process.env.RBE_ORIGINES || 'https://vitis-pi.vercel.app,https://fusion-three-kappa.vercel.app,https://marteau-rho.vercel.app,https://redpar-frontend.vercel.app')
  .split(',').map((x) => x.trim()).filter(Boolean);
const OUTILS_CARNET = ['vitis', 'fusion', 'marteau', 'redpar'];
const comptes = new Map();   // jeton Google → { le, courriel }
async function compteGoogle(jeton) {
  const v = comptes.get(jeton);
  if (v && Date.now() - v.le < 5 * 60 * 1000) return v.courriel;
  let courriel = null;
  try {
    const r = await fetch('https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)', { headers: { Authorization: 'Bearer ' + jeton }, signal: AbortSignal.timeout(8000) });
    if (r.ok) courriel = ((await r.json()).user || {}).emailAddress || null;
    if (!courriel) { const t = await fetch('https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=' + encodeURIComponent(jeton), { signal: AbortSignal.timeout(8000) });
      if (t.ok) { const d = await t.json(); if (d.email && String(d.email_verified) !== 'false') courriel = d.email; } }
  } catch { return null; }
  if (comptes.size > 300) comptes.delete(comptes.keys().next().value);
  if (courriel) comptes.set(jeton, { le: Date.now(), courriel });
  return courriel;
}
async function autoriser(req) {   // → { ok, appelant } ou { ok:false, code, message, expire }
  if (jetonMachineValide(req)) return { ok: true, appelant: 'outil : ' + String(req.headers['x-fidal-outil'] || 'non précisé').replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 20) };
  const bearer = (String(req.headers.authorization || '').match(/^Bearer\s+(.+)$/i) || [])[1];
  if (bearer) {
    const courriel = await compteGoogle(bearer);
    const domaines = String(process.env.RBE_DOMAINES || 'fidal.notaires.fr').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
    if (courriel && domaines.includes(courriel.toLowerCase().split('@')[1])) return { ok: true, appelant: 'compte Google de l’étude (' + String(req.headers['x-fidal-outil'] || 'outil').replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 20) + ')' };
    return { ok: false, code: 403, message: courriel ? 'Ce compte Google n’est pas un compte de l’étude.' : 'Connexion Google expirée : rouvrez la connexion du matin.' };
  }
  const outil = String(req.headers['x-fidal-outil'] || 'vitis').toLowerCase();
  const qui = await verifierPersonne(req, OUTILS_CARNET.includes(outil) ? outil : 'vitis');
  return qui.ok ? { ok: true, appelant: outil.toUpperCase() } : qui;
}
function cors(req, res) {
  const o = req.headers && req.headers.origin;
  if (o && ORIGINES.includes(o)) {
    res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, X-Carnet-Jeton, X-Fidal-Outil');
    res.setHeader('Access-Control-Expose-Headers', 'X-Acces');
    res.setHeader('Access-Control-Max-Age', '86400');
  }
  return !o || ORIGINES.includes(o);
}
function jetonMachineValide(req) {
  const attendu = String(process.env.RBE_JETON || ''), recu = String((req.headers && req.headers['x-fidal-jeton']) || '');
  if (attendu.length < 32 || recu.length !== attendu.length) return false;
  return timingSafeEqual(Buffer.from(recu), Buffer.from(attendu));
}

const jour = (d) => (/^\d{4}-\d{2}-\d{2}/.test(String(d || '')) ? String(d).slice(0, 10) : null);
const TYPES_BILAN = { C: 'complets', S: 'simplifiés', K: 'consolidés', B: 'banque', A: 'assurance', AC: 'agricoles complets', AS: 'agricoles simplifiés' };

export default async function handler(req, res) {
  const q = req.query || {};
  if (q.be != null || req.method === 'OPTIONS') {   // envoi 151 : seule la lecture des bénéficiaires est ouverte aux autres pages
    const admise = cors(req, res);
    if (req.method === 'OPTIONS') return res.status(admise ? 204 : 403).end();
    if (!admise) return res.status(403).json({ erreur: 'origine non admise' });
  }
  if (req.method !== 'GET') return res.status(405).json({ erreur: 'GET attendu' });
  try {
    // 1) téléchargement d'un document
    const id = String(q.acte || q.bilan || '');
    if (id) {
      if (!/^[A-Za-z0-9_-]{1,80}$/.test(id)) return res.status(400).json({ erreur: 'identifiant de document illisible' });
      const sorte = q.acte ? 'actes' : 'bilans';
      const r = await appel(`/api/${sorte}/${id}/download`, true);
      const taille = Number(r.headers.get('content-length') || 0);
      if (taille > PLAFOND) return res.status(413).json({ erreur: 'document trop volumineux pour VITIS (plus de 4,4 Mo) : le télécharger sur data.inpi.fr' });
      const buf = Buffer.from(await r.arrayBuffer());
      if (buf.length > PLAFOND) return res.status(413).json({ erreur: 'document trop volumineux pour VITIS (plus de 4,4 Mo) : le télécharger sur data.inpi.fr' });
      const nom = (String(q.nom || '').replace(/[^A-Za-z0-9 ._-]/g, '').trim().slice(0, 90) || (sorte === 'actes' ? 'acte-' : 'comptes-') + id) + '.pdf';
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${nom}"`);
      res.setHeader('Cache-Control', 'private, no-store');
      return res.status(200).send(buf);
    }

    // 1 ter) envoi 150 : bénéficiaires effectifs (relais unique de la suite)
    if (q.be != null) {
      res.setHeader('Cache-Control', 'private, no-store');
      const s = String(q.be).replace(/\D/g, '');
      if (s.length !== 9) return res.status(400).json({ erreur: 'be : siren requis (9 chiffres)' });
      const qui = await autoriser(req);
      if (!qui.ok) { if (qui.expire) res.setHeader('X-Acces', 'carnet'); return res.status(qui.code).json({ erreur: qui.message }); }
      const appelant = qui.appelant;
      const d = await (await appel(`/api/companies/${s}`)).json();
      const lu = lireBeneficiaires(d);
      const den = (function cherche(x, p) { if (!x || typeof x !== 'object' || p > 6) return null; if (typeof x.denomination === 'string' && x.denomination.trim()) return x.denomination.trim();
        for (const v of Object.values(x)) { const t = v && typeof v === 'object' ? cherche(v, p + 1) : null; if (t) return t; } return null; })(d, 0);
      console.log('[rbe] consultation', s, 'par', appelant);   // trace de l'usage (conditions d'accès de l'INPI), sans aucune donnée personnelle
      return res.status(200).json({
        siren: s, denomination: den, ...lu, societe_rne: (function () { try { return lireSociete(d); } catch (e) { return null; } })(),
        actifs: lu.beneficiaires.filter((x) => x.actif).length,
        interroge_le: new Date().toISOString(),
        source: 'Registre national des entreprises — INPI, données des bénéficiaires effectifs (accès réservé, art. L. 561-46 du code monétaire et financier)',
        usage: 'Accès réservé à l’étude au titre de ses obligations de vigilance (LCB-FT) : à ne pas transmettre au client ni à un tiers.',
      });
    }

    // 1 bis) ESSAI bénéficiaires effectifs (envoi 62) : on lit la fiche de la société (GET /api/companies/{siren}) et on
    // cherche toute rubrique dont le nom évoque les bénéficiaires effectifs. Réponse réduite à des chemins et des comptes.
    if (q.essai_be != null) {
      const s = String(q.essai_be).replace(/\D/g, '');
      if (s.length !== 9) return res.status(400).json({ erreur: 'essai_be : siren requis (9 chiffres)' });
      const d = await (await appel(`/api/companies/${s}`)).json();
      const trouves = [];
      (function parcourir(x, chemin, prof) {
        if (!x || typeof x !== 'object' || prof > 12 || trouves.length > 40) return;
        for (const [k, v] of Object.entries(x)) {
          const c = chemin ? chemin + '.' + k : k;
          if (/benef/i.test(k)) trouves.push({ rubrique: c.replace(/\.\d+(?=\.|$)/g, '[]'), nature: Array.isArray(v) ? 'liste' : typeof v,
            nombre: Array.isArray(v) ? v.length : (v && typeof v === 'object' ? Object.keys(v).length : (v == null || v === '' ? 0 : 1)) });
          if (v && typeof v === 'object') parcourir(v, c, prof + 1);
        }
      })(d, '', 0);
      const remplis = trouves.filter((t) => t.nombre > 0);
      // envoi 150 : contrôle de la lecture, toujours sans aucune valeur personnelle (présence des champs seulement)
      const lu = lireBeneficiaires(d);
      const controle = lu.beneficiaires.map((x) => ({ actif: x.actif, nom: !!x.nom, prenoms: !!x.prenoms, naissance: !!x.naissance, nationalite: !!x.nationalite,
        pays_residence: !!x.pays_residence, capital: x.capital_pct != null, votes: x.votes_pct != null, modes: x.modes.length, representant_legal: x.representant_legal,
        declare_le: !!x.declare_le, fin_le: !!x.fin_le, libelles_modes: x.modes, reprise_greffe: x.reprise_greffe }));
      // envoi 173 : pour chaque fiche, les rubriques de modalité qui portent une valeur (true ou nombre non nul) — ni nom, ni date
      const modalites = (trouverListe(d, 0) || []).map((it) => Object.entries(feuilles((it && it.modalite) || {}, '', {}, 0))
        .filter(([, v]) => v === true || (typeof v === 'number' && v !== 0) || (typeof v === 'string' && v.trim() !== '' && v !== '0') || (Array.isArray(v) && v.length))
        .map(([c, v]) => c + '=' + (Array.isArray(v) ? JSON.stringify(v) : v)))
        .map((l, i) => ({ actif: (() => { const it = (trouverListe(d, 0) || [])[i] || {}; return it.actif === false ? false : it.actif === true ? true : !it.dateFin; })(), rubriques: l }));   // envoi 175 : listes et textes compris, avec l'état actif
      return res.status(200).json({
        siren: s, fiche_lue: true, rubriques_beneficiaires: trouves,
        structure: structure(trouverListe(d, 0)), modalites_porteuses: modalites, lecture: { fiches_lues: lu.fiches_lues, retenues: lu.beneficiaires.length, nombre_actifs_annonce: lu.nombre_actifs_annonce, controle },
        verdict: remplis.length ? 'le compte reçoit des données de bénéficiaires effectifs'
          : trouves.length ? 'rubriques présentes mais vides : accès aux bénéficiaires effectifs probablement non accordé'
          : 'aucune rubrique de bénéficiaires effectifs dans la fiche : accès non accordé à ce compte',
        interroge_le: new Date().toISOString(),
      });
    }

    // 2) liste des actes et comptes d'une société
    const siren = String(q.siren || '').replace(/\D/g, '');
    if (siren.length !== 9) return res.status(400).json({ erreur: 'siren requis (9 chiffres) ou identifiant de document' });
    const d = await (await appel(`/api/companies/${siren}/attachments`)).json();
    const actes = (d.actes || []).filter((a) => !a.deleted && a.id).map((a) => ({
      id: a.id, depose_le: jour(a.dateDepot),
      natures: [...new Set((a.typeRdd || []).map((t) => String(t.typeActe || '').trim()).filter(Boolean))],
      decisions: [...new Set((a.typeRdd || []).map((t) => String(t.decision || '').trim()).filter(Boolean))],
      libelle: String(a.libelle || '').trim() || null,
      confidentialite: a.confidentiality || null,
    })).sort((a, b) => String(b.depose_le).localeCompare(String(a.depose_le)));
    const bilans = (d.bilans || []).filter((b) => !b.deleted && b.id).map((b) => ({
      id: b.id, cloture: jour(b.dateCloture), depose_le: jour(b.dateDepot),
      type: TYPES_BILAN[b.typeBilan] || b.typeBilan || null,
      confidentialite: b.confidentiality || null,
    })).sort((a, b) => String(b.cloture).localeCompare(String(a.cloture)));
    return res.status(200).json({
      siren, denomination: ((d.actes || [])[0] || (d.bilans || [])[0] || {}).denomination?.trim() || null,
      actes, bilans, interroge_le: new Date().toISOString(),
      source: 'Registre national des entreprises — INPI (API, licence de réutilisation)',
    });
  } catch (e) {
    const statut = e.statut || (e.name === 'AbortError' ? 504 : 502);
    return res.status(statut).json({ erreur: e.name === 'AbortError' ? 'RNE : délai dépassé' : e.message });
  }
}
