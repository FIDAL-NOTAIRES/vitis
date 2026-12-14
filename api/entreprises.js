// VITIS — /api/entreprises : annuaire des entreprises ET dossiers conservés (03/12/2026, envoi 46)
//   GET  ?q=…            recherche dans l'annuaire (repris de MARTEAU le 30/11/2026)
//   GET  ?dossier=SIREN  lit le dossier conservé de la société (demande de pièces, destinataires)
//   GET  ?dossier=liste  historique de l'écran d'accueil (04/12/2026, envoi 47)
//   GET  ?versions=SIREN / ?version=ID ; POST {action:"version"}  versions du dossier (envoi 49)
//   GET  ?notes=SIREN / ?note=ID ; POST {action:"note"}  notes tirées (Word interne, PDF client) et leur journal (envoi 50)
//   POST {action:"matrice", societe, siren, dossier, communes, auteur}  routage MATRICE en SIMULATION (envoi 56)
//   POST {action:"dossier", siren, denomination, donnees}  enregistre le dossier
//   GET  ?lectures=SIREN ; POST {action:"lectures", siren, donnees}  ce que VITIS a tiré des pièces déposées (envoi 88,
//                        07/12/2026) : le résultat de la lecture et le journal des dépôts, JAMAIS le PDF (table vitis_lectures)
//   envoi 94 (07/12/2026) : GET ?journal=SIREN (journal chaîné par empreinte et son contrôle) ; GET ?reunion=1 (matière de la
//                        note de réunion) ; POST {action:"clauses", siren, fichier, extraits, anonymisation} (sens des clauses d'un
//                        bail par Claude, après anonymisation dans le navigateur) ; chaque geste est inscrit au journal
//   Depuis l'envoi 87 (07/12/2026), chaque appel exige la connexion CARNET de la personne (voir _acces.js).
//   envoi 149 (08/12/2026) : POST {action:"groupes", siren, etape:"lire"|"enregistrer", refs, groupes, version} — GROUPES DE
//                        PARCELLES (unités foncières), repris de FUSION quand il existe, sinon calculés dans le navigateur par
//                        la bibliothèque commune FidalGroupes ; conservés dans le dossier (donnees.groupes), gestes au journal
//   GET  ?notaires=1     listes lues dans CARNET (envoi 60, 04/12/2026 ; collaborateurs ajoutés par l'envoi 65) :
//                        notaires = associés et personnes dont la fonction contient « notaire » ; collaborateurs = les
//                        autres personnes actives ; variables CARNET_URL et CARNET_CLE (clé de lecture « vitis »)
// Pourquoi ici et pas dans un nouveau fichier : le plan Vercel gratuit plafonne à DOUZE fonctions par déploiement,
// et VITIS en compte déjà douze ; une treizième ferait échouer la mise en ligne sans message.
// Base : Neon partagée de la suite (variable DATABASE_URL), table vitis_dossiers, créée au premier appel.
//
// L'étape « Vérification SIREN », reprise de REDPAR : avant toute
// photographie, on identifie la société dans l'annuaire officiel des
// entreprises (API Recherche d'entreprises, gouv.fr — gratuite, sans clé)
// et on fait CHOISIR. Une société s'identifie à son siège et à ses
// dirigeants, pas à son nombre de parcelles.
//
// La machine propose, l'humain décide : rien n'est photographié tant
// qu'une carte n'a pas été choisie. Même écran que REDPAR, même geste —
// un seul réflexe pour les collaborateurs.
//
// Côté serveur plutôt que dans le navigateur : pour ne dépendre ni de la
// politique CORS de l'API, ni de son format s'il change — un seul endroit
// à corriger.

import { neon } from '@neondatabase/serverless';
import { verifierPersonne } from './_acces.js';
import { emettre, suite } from './_pistis.js';
import { driveSansConnexion, driveConnecte } from './_drive.js';   // envoi 188 (13/12/2026) : pièces rangées au Drive par le serveur   // envoi 181 (11/12/2026) : rapport définitif enregistré sur PISTIS

const API = 'https://recherche-entreprises.api.gouv.fr/search';

let _sql = null, _table = false;
function base() {
  if (!process.env.DATABASE_URL) { const e = new Error('base non branchée : variable DATABASE_URL absente du projet vitis'); e.code = 'SANS_BASE'; throw e; }
  _sql ??= neon(process.env.DATABASE_URL);
  return _sql;
}
async function table(sql) {
  if (_table) return;
  await sql`CREATE TABLE IF NOT EXISTS vitis_dossiers (
    siren text PRIMARY KEY, denomination text, ouvert_le timestamptz NOT NULL DEFAULT now(),
    maj_le timestamptz NOT NULL DEFAULT now(), donnees jsonb NOT NULL DEFAULT '{}'::jsonb)`;
  // 04/12/2026 (envoi 49) : chaque analyse terminée est conservée comme VERSION du dossier (arbitrage du 03/12) ;
  // contenu = écran figé (synthèse, écarts, valorisation, pièces), consultable à l'écran seulement
  await sql`CREATE TABLE IF NOT EXISTS vitis_versions (
    id bigserial PRIMARY KEY, siren text NOT NULL, n integer NOT NULL, cree_le timestamptz NOT NULL DEFAULT now(),
    auteur text, mode text, resume jsonb NOT NULL DEFAULT '{}'::jsonb, contenu text NOT NULL DEFAULT '')`;
  await sql`CREATE INDEX IF NOT EXISTS vitis_versions_siren ON vitis_versions (siren, n)`;
  // 04/12/2026 (envoi 50) : notes de la note express conservées dans la base VITIS seulement (pas le Drive) —
  // nature « interne » (Word) ou « client » (PDF) ; chaque ligne vaut journal : qui l'a tirée, quel jour, sur quelle version
  await sql`CREATE TABLE IF NOT EXISTS vitis_notes (
    id bigserial PRIMARY KEY, siren text NOT NULL, version_n integer, cree_le timestamptz NOT NULL DEFAULT now(),
    auteur text, nature text NOT NULL, nom text NOT NULL, taille integer NOT NULL DEFAULT 0, contenu text NOT NULL DEFAULT '')`;
  await sql`CREATE INDEX IF NOT EXISTS vitis_notes_siren ON vitis_notes (siren, cree_le)`;
  // 07/12/2026 (envoi 88, arbitrage de JFD) : on garde le RÉSULTAT de la lecture des pièces déposées, pas le PDF —
  // à la réouverture du dossier, le casier, l'attestation, les baux sont déjà là ; à part du dossier pour ne pas l'alourdir
  await sql`CREATE TABLE IF NOT EXISTS vitis_lectures (
    siren text PRIMARY KEY, maj_le timestamptz NOT NULL DEFAULT now(), donnees jsonb NOT NULL DEFAULT '{}'::jsonb)`;
  // 07/12/2026 (envoi 94) : JOURNAL CHAÎNÉ, sur le modèle de MARTEAU (sql/005) — chaque ligne porte l'empreinte SHA-256 de
  // la précédente et de son propre contenu ; une ligne modifiée ou retirée rompt la chaîne, ce que ?journal=… contrôle.
  // `detail` et `le_texte` sont gardés en TEXTE : l'empreinte doit pouvoir être recalculée à l'identique.
  await sql`CREATE TABLE IF NOT EXISTS vitis_journal (
    id bigserial PRIMARY KEY, siren text NOT NULL, le timestamptz NOT NULL DEFAULT now(), le_texte text NOT NULL, qui text NOT NULL DEFAULT '',
    geste text NOT NULL, detail text NOT NULL DEFAULT '{}', precedent text NOT NULL DEFAULT '', empreinte text NOT NULL)`;
  await sql`CREATE INDEX IF NOT EXISTS vitis_journal_siren ON vitis_journal (siren, id)`;
  // 10/12/2026 (envoi 161, demande de JFD : « reprendre là où on avait laissé le dossier ») : ENREGISTREMENT DE LA DERNIÈRE
  // ANALYSE — réponses des sources, compressées par la page, en morceaux (les fonctions Vercel plafonnent à 4,5 Mo par échange).
  // À la réouverture, la page rejoue l'analyse sur cet enregistrement, sans réinterroger les sources. Une ligne par morceau ;
  // un nouvel enregistrement remplace l'ancien. Le morceau -1 garde l'état des risques commandé après coup.
  await sql`CREATE TABLE IF NOT EXISTS vitis_reprises (
    siren text NOT NULL, part integer NOT NULL, parts integer NOT NULL, version_n integer, cree_le timestamptz NOT NULL DEFAULT now(),
    contenu text NOT NULL DEFAULT '', PRIMARY KEY (siren, part))`;
  _table = true;
}
const nomDe = (qui) => { const p = (qui && qui.personne) || {}; return [p.prenom, p.nom].filter(Boolean).join(' ').slice(0, 120); };
// Une ligne de journal. Le verrou, la lecture de la dernière empreinte et l'écriture tiennent dans UNE requête (donc une
// transaction) : deux écritures simultanées ne peuvent pas porter le même « précédent ». Ne lève jamais : le journal ne
// doit pas faire échouer le geste qu'il consigne ; l'échec est rendu à l'appelant, qui le signale.
async function journaliser(sql, siren, qui, geste, detail) {
  const d = JSON.stringify(detail && typeof detail === 'object' ? detail : {}).slice(0, 4000);
  try {
    const r = await sql`WITH v AS (SELECT pg_advisory_xact_lock(74810094)),
        t AS (SELECT now() AS le, to_char(now() AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.US"Z"') AS le_texte FROM v),
        d AS (SELECT COALESCE((SELECT empreinte FROM vitis_journal ORDER BY id DESC LIMIT 1), '') AS p FROM v)
      INSERT INTO vitis_journal (siren, le, le_texte, qui, geste, detail, precedent, empreinte)
      SELECT ${siren}, t.le, t.le_texte, ${qui}, ${geste}, ${d}, d.p,
        encode(sha256(convert_to(d.p || '|' || ${siren} || '|' || t.le_texte || '|' || ${qui} || '|' || ${geste} || '|' || ${d}, 'UTF8')), 'hex')
      FROM t, d RETURNING id, empreinte`;
    return r[0] || null;
  } catch (e) { return { erreur: String((e && e.message) || e) }; }
}
// envoi 180 : ce qui a changé entre deux analyses du dossier, en phrases courtes (couleurs des familles, alertes, pièces à réclamer,
// pièces déposées). `etat` est joint par la page à chaque version : { familles: [[k, couleur, nom]], alertes: [[n, nb, niveau, lib]],
// manquantes: [texte court], depots: [fichier] }. Le détail est borné pour tenir dans une ligne de journal (4 000 caractères).
const RANG_COULEUR = { canard: 0, jaune: 1, orange: 2, carmin: 3 }, RANG_NIV = { faible: 1, moyen: 2, eleve: 3 };
function ecartsAnalyses(A, B) {
  const L = [], k = { aggravees: 0, ameliorees: 0, nouvelles: 0, levees: 0, pieces_obtenues: 0, pieces_nouvelles: 0, depots: 0 };
  const fa = new Map((A.familles || []).map((f) => [f[0], f]));
  for (const f of B.familles || []) { const g = fa.get(f[0]); if (!g || g[1] === f[1]) continue;
    const pire = (RANG_COULEUR[f[1]] ?? 0) > (RANG_COULEUR[g[1]] ?? 0); k[pire ? 'aggravees' : 'ameliorees']++;
    L.push((pire ? '▲ ' : '▼ ') + 'famille « ' + String(f[2] || f[0]).slice(0, 50) + ' » : ' + g[1] + ' → ' + f[1]); }
  const aa = new Map((A.alertes || []).map((x) => [x[0], x])), ab = new Map((B.alertes || []).map((x) => [x[0], x]));
  const lib = (x) => String(x[3] || 'alerte n° ' + x[0]).slice(0, 70);
  for (const [n, x] of ab) { const y = aa.get(n);
    if (!y) { k.nouvelles++; L.push('+ nouvelle alerte (' + ({ faible: 'faible', moyen: 'moyen', eleve: 'élevé' }[x[2]] || x[2]) + ') : ' + lib(x) + ' (' + x[1] + ')'); }
    else if (y[1] !== x[1]) L.push((x[1] > y[1] ? '▲ ' : '▼ ') + lib(x) + ' : ' + y[1] + ' → ' + x[1]); }
  for (const [n, y] of aa) if (!ab.has(n)) { k.levees++; L.push('− alerte disparue : ' + lib(y) + ' (était ' + y[1] + ')'); }
  const ma = new Set(A.manquantes || []), mb = new Set(B.manquantes || []);
  for (const t of ma) if (!mb.has(t)) { k.pieces_obtenues++; L.push('✓ pièce plus à réclamer : ' + String(t).slice(0, 80)); }
  for (const t of mb) if (!ma.has(t)) { k.pieces_nouvelles++; L.push('+ nouvelle pièce à réclamer : ' + String(t).slice(0, 80)); }
  const da = new Set(A.depots || []);
  for (const f of B.depots || []) if (!da.has(f)) { k.depots++; L.push('✓ pièce déposée depuis : ' + String(f).slice(0, 80)); }
  // l'ordre de gravité d'abord (familles, puis alertes), puis les pièces ; borné pour le journal
  const lignes = []; let t = 0;
  for (const l of L) { if (t + l.length > 2600) { lignes.push('… et ' + (L.length - lignes.length) + ' autre(s) écart(s)'); break; } lignes.push(l); t += l.length + 4; }
  const morceaux = [[k.aggravees, 'famille aggravée', 'familles aggravées'], [k.ameliorees, 'famille améliorée', 'familles améliorées'], [k.nouvelles, 'nouvelle alerte', 'nouvelles alertes'],
    [k.levees, 'alerte disparue', 'alertes disparues'], [k.pieces_obtenues, 'pièce obtenue', 'pièces obtenues'], [k.pieces_nouvelles, 'pièce de plus à réclamer', 'pièces de plus à réclamer'],
    [k.depots, 'pièce déposée', 'pièces déposées']].filter((m) => m[0]).map((m) => m[0] + ' ' + (m[0] > 1 ? m[2] : m[1]));
  const autres = L.length && !morceaux.length ? [L.length + ' changement(s) de nombre de cas'] : [];
  return { lignes, compte: k, resume: morceaux.concat(autres).join(', ') || 'aucun changement' };
}
const LIB_OPERATION = { vente_biens: 'vente des biens', cession_titres: 'cession des parts ou actions', fusion_apport: 'fusion, apport ou scission', transmission: 'transmission à titre gratuit', autre: 'autre ou non arrêtée' };
// Ce qui a changé entre deux états du dossier, en gestes lisibles : c'est le SERVEUR qui compare, la page n'a rien à déclarer.
function gestesDossier(avant, apres) {
  const g = [], A = avant || {}, B = apres || {};
  const oa = A.ouverture || {}, ob = B.ouverture || {};
  if (!avant) g.push(['dossier ouvert', { kivia: ob.kivia || null, operation: ob.operation || null, delai_jours: ob.delai || null, signature: ob.signature || null, mode: B.mode || null,
    notaire: [((B.contacts || {}).notaire || {}).prenom, ((B.contacts || {}).notaire || {}).nom].filter(Boolean).join(' ') || null }]);
  else {
    const ch = {};
    for (const k of ['kivia', 'operation', 'delai', 'signature']) if ((oa[k] ?? null) !== (ob[k] ?? null)) ch[k] = { avant: oa[k] ?? null, apres: ob[k] ?? null };
    if (Object.keys(ch).length) g.push(['fiche d’ouverture modifiée', ch]);
  }
  const pa = A.pieces || {}, pb = B.pieces || {};
  for (const [k, e] of Object.entries(pb)) {
    const a = pa[k] || {}, lib = String(e.libelle || k).slice(0, 160);
    if (e.statut === 'recue' && a.statut !== 'recue') g.push(['pièce reçue', { piece: lib, par_depot: e.par_depot || null }]);
    else if (e.statut === 'demandee' && a.statut !== 'demandee' && a.statut !== 'recue') g.push(['pièce demandée', { piece: lib, a: e.dest_nom || e.dest || null }]);
    else if (e.statut === 'demandee' && a.statut === 'recue') g.push(['réception annulée', { piece: lib }]);
    else if (e.statut === 'demandee' && (e.relances || 0) > (a.relances || 0)) g.push(['pièce relancée', { piece: lib, relance: e.relances }]);
  }
  const ca = A.compteur || {}, cb = B.compteur || {};
  for (const [k, e] of Object.entries(cb.main || {})) if (!(ca.main || {})[k]) g.push(['information validée à la main', { information: String(e.libelle || k).slice(0, 160), motif: String(e.motif || '').slice(0, 300) }]);
  for (const [k, e] of Object.entries(cb.levees || {})) if (!(ca.levees || {})[k]) g.push(['divergence levée', { divergence: String(e.libelle || k).slice(0, 160), motif: String(e.motif || '').slice(0, 300) }]);
  // envoi 147 : « J'alerte le notaire / Je n'alerte pas » sur une alerte de risque élevé (nouveau choix ou choix changé)
  for (const [k, e] of Object.entries(cb.avis || {})) { const av = (ca.avis || {})[k];
    if (!av || av.choix !== e.choix || av.le !== e.le) g.push([e.choix === 'alerte' ? 'notaire alerté' : 'notaire non alerté', { alerte: String(e.libelle || k).slice(0, 160), motif: String(e.motif || '').slice(0, 300) || null }]); }
  // envoi 148 : validation de la version définitive par le notaire associé du dossier, et son retrait
  { const va = ca.validation || null, vb = cb.validation || null;
    if (vb && !vb.retiree && (!va || va.retiree || va.le !== vb.le)) g.push(['version définitive validée par le notaire', { taux: vb.taux ?? null }]);
    else if (vb && vb.retiree && va && !va.retiree) g.push(['validation de la version définitive retirée', { motif: String(vb.motif_retrait || '').slice(0, 300) }]); }
  // envoi 152 : bénéficiaires effectifs lus au registre — inscrits à la première lecture, ou si le nombre d'actifs change
  { const ra = A.rbe || {}, rb = B.rbe || {};
    if (rb.lu_le && (!ra.lu_le || ra.actifs !== rb.actifs)) g.push(['bénéficiaires effectifs lus au registre', { actifs: rb.actifs ?? null, le: String(rb.lu_le).slice(0, 40), avant: ra.lu_le ? (ra.actifs ?? null) : null }]); }
  if (cb.accord && (!ca.accord || ca.accord.le !== cb.accord.le)) g.push([cb.accord.refus ? 'sortie client refusée par le notaire' : 'sortie client autorisée par le notaire', { taux: cb.accord.taux ?? null, motif: String(cb.accord.motif || '').slice(0, 300) }]);
  return g.slice(0, 40);
}

// ---------- envoi 149 (08/12/2026) : GROUPES DE PARCELLES (unités foncières) ----------
// Arbitrages vocaux de JFD du 08/12/2026, les mêmes que pour MARTEAU :
//   • MARTEAU et VITIS ont chacun la génération des groupes, avec LA MÊME bibliothèque que FUSION (FidalGroupes, chargée par la
//     page) : mêmes règles partout, une correction profite aux trois outils ;
//   • quand la société a un dossier FUSION, SES GROUPES L'EMPORTENT TOUJOURS. À chaque ouverture et à chaque analyse, VITIS
//     compare ; une discordance se règle tout de suite par ALIGNEMENT D'OFFICE sur FUSION, sans voyant ni validation. Avant
//     d'aligner, VITIS lit FUSION plus en détail (groupes faits à la main, numérotation définitive, derniers mouvements) ;
//   • chaque changement est inscrit au journal chaîné avec la date et le détail ; aucun changement, rien au journal.
// Même base Neon que FUSION : lecture directe de ses tables (fusion_dossier, fusion_parcelle), par référence à 14 caractères.
// Les groupes ne s'écrivent QUE par cette action : l'enregistrement ordinaire du dossier les conserve tels quels.
const normeRef = (r) => String(r ?? '').replace(/\s+/g, '').toUpperCase();
async function lireFusionGroupes(sql, siren, refs) {
  const [f] = await sql`SELECT id, denomination, etat->>'numerotation_definitive' AS definitive, modifie_le
                          FROM fusion_dossier WHERE siren = ${siren}`;
  if (!f) return { affectation: {}, dossier: null };
  const rangs = await sql`SELECT idu, groupe FROM fusion_parcelle
                           WHERE dossier_id = ${f.id} AND groupe IS NOT NULL AND idu = ANY(${refs}::text[])`;
  const affectation = {};
  for (const x of rangs) affectation[normeRef(x.idu)] = Number(x.groupe);
  return { affectation, dossier: rangs.length ? { fusion_id: f.id, denomination: f.denomination, definitive: f.definitive || null,
    modifie_le: f.modifie_le, groupes: new Set(rangs.map((x) => x.groupe)).size, parcelles: rangs.length } : null };
}
async function groupes(sql, siren, c, auteur, res) {
  const refs = [...new Set((Array.isArray(c.refs) ? c.refs : []).map(normeRef).filter((r) => r.length === 14))];
  if (refs.length > 20000) return res.status(413).json({ erreur: 'trop de parcelles' });
  const [ligne] = await sql`SELECT donnees FROM vitis_dossiers WHERE siren = ${siren}`;
  const ancien = (ligne && ligne.donnees && ligne.donnees.groupes) || null;
  let fusion = { affectation: {}, dossier: null };
  try { fusion = await lireFusionGroupes(sql, siren, refs); }
  catch (e) { fusion.cause = 'tables FUSION illisibles : ' + e.message; }
  if ((c.etape || 'lire') === 'lire') return res.status(200).json({ groupes: ancien, fusion });
  if (c.etape !== 'enregistrer') return res.status(400).json({ erreur: 'etape attendue : lire | enregistrer' });
  if (c.motif === 'correction' && fusion.dossier) return res.status(409).json({ erreur: 'cette société a un dossier FUSION : ses groupes font foi, la correction se fait dans FUSION' });   // envoi 163

  // Découpage proposé par la page ; FUSION l'emporte, revérifié ICI.
  const perimetre = new Set(refs);
  const avant = new Map(), sansContourAvant = new Set();
  for (const g of (ancien && ancien.liste) || []) for (const r of g.refs || []) { avant.set(normeRef(r), Number(g.numero)); if (g.sans_contour) sansContourAvant.add(Number(g.numero)); }
  const nouveau = new Map(), source = new Map(), sansContour = new Set(), manuels = new Set();
  for (const g of Array.isArray(c.groupes) ? c.groupes : []) {
    const n = Number(g.numero);
    if (!Number.isInteger(n) || n < 1 || n > 9999) continue;
    if (g.sans_contour) sansContour.add(n);
    if (g.manuel) manuels.add(n);   // envoi 163 : groupe retouché à la main (fusion, détachement) — gardé tel quel aux calculs suivants
    for (const r of g.refs || []) { const k = normeRef(r); if (perimetre.has(k)) nouveau.set(k, n); }
  }
  for (const [k, n] of Object.entries(fusion.affectation)) if (perimetre.has(k)) { nouveau.set(k, n); source.set(n, 'FUSION'); sansContour.delete(n); }
  for (const n of new Set(nouveau.values())) if (!source.has(n)) source.set(n, 'VITIS');
  // une parcelle du périmètre oubliée par la page garde son groupe, sinon un groupe à elle seule
  let suivant = Math.max(0, ...nouveau.values(), ...avant.values()) + 1;
  for (const k of perimetre) if (!nouveau.has(k)) { const n = avant.get(k) || suivant++; nouveau.set(k, n); if (!source.has(n)) source.set(n, 'VITIS'); if (!avant.get(k)) sansContour.add(n); }

  const deplacees = [], discordancesFusion = [];
  for (const k of perimetre) {
    const a = avant.has(k) ? avant.get(k) : null, b = nouveau.get(k);
    if (a === b) continue;
    deplacees.push({ parcelle: k, avant: a, apres: b });
    if (a != null && fusion.affectation[k] != null) discordancesFusion.push({ parcelle: k, vitis: a, fusion: b });
  }
  const sorties = [...avant.keys()].filter((k) => !perimetre.has(k));   // parcelles qui ne sont plus au périmètre
  const avantNums = new Set(avant.values()), apresNums = new Set(nouveau.values());
  const crees = [...apresNums].filter((n) => !avantNums.has(n)).sort((a, b) => a - b);
  const vides = [...avantNums].filter((n) => !apresNums.has(n)).sort((a, b) => a - b);
  const premiere = !ancien || !avantNums.size;

  const parNum = new Map();
  for (const [k, n] of nouveau) (parNum.get(n) || parNum.set(n, []).get(n)).push(k);
  const liste = [...parNum].sort((a, b) => a[0] - b[0]).map(([n, l]) => ({ numero: n, refs: l.sort(), source: source.get(n),
    ...(sansContour.has(n) && source.get(n) !== 'FUSION' ? { sans_contour: true } : {}),
    ...(manuels.has(n) && source.get(n) !== 'FUSION' ? { manuel: true } : {}) }));
  const memeContour = [...apresNums].every((n) => sansContour.has(n) === sansContourAvant.has(n));
  // un groupe qui change d'origine (sorti de FUSION, ou repris par FUSION sans déplacement) est un changement à consigner
  const sourceAvant = new Map(((ancien && ancien.liste) || []).map((g) => [Number(g.numero), g.source]));
  const origines = liste.filter((g) => sourceAvant.has(g.numero) && sourceAvant.get(g.numero) !== g.source)
    .map((g) => ({ groupe: g.numero, avant: sourceAvant.get(g.numero), apres: g.source }));
  const etat = { le: new Date().toISOString(), bibliotheque: String(c.version || '').slice(0, 80) || (ancien && ancien.bibliotheque) || null,
    fusion: fusion.dossier ? { siren, denomination: fusion.dossier.denomination, definitive: fusion.dossier.definitive,
      modifie_le: fusion.dossier.modifie_le, groupes: fusion.dossier.groupes, parcelles: fusion.dossier.parcelles } : null,
    fusion_cause: fusion.cause || null, liste };

  if (!deplacees.length && !sorties.length && !origines.length && memeContour && ancien) {
    // rien n'a bougé : on ne réécrit pas, on ne journalise pas (sinon chaque ouverture encombrerait le journal)
    return res.status(200).json({ ok: true, changements: 0, groupes: ancien, fusion: fusion.dossier, fusion_cause: fusion.cause || null });
  }

  // Lecture approfondie de FUSION sur les discordances, avant d'aligner
  let lectureFusion = null;
  if (discordancesFusion.length && fusion.dossier) {
    const nums = [...new Set(discordancesFusion.map((x) => x.fusion))];
    try {
      const grs = await sql`SELECT numero, manuel FROM fusion_groupe WHERE dossier_id = ${fusion.dossier.fusion_id} AND numero = ANY(${nums}::int[])`;
      const mouvements = await sql`SELECT quoi, quand FROM fusion_journal WHERE dossier_id = ${fusion.dossier.fusion_id} ORDER BY quand DESC LIMIT 5`;
      lectureFusion = { denomination: fusion.dossier.denomination, numerotation_definitive: fusion.dossier.definitive, modifie_le: fusion.dossier.modifie_le,
        groupes_faits_a_la_main: grs.filter((g) => g.manuel).map((g) => g.numero), derniers_mouvements: mouvements.map((m) => ({ quoi: m.quoi, quand: m.quand })) };
    } catch (e) { lectureFusion = { cause: 'journal FUSION illisible : ' + e.message }; }
  }

  await sql`INSERT INTO vitis_dossiers (siren, denomination, donnees) VALUES (${siren}, ${String(c.denomination || '')}, ${JSON.stringify({ groupes: etat })}::jsonb)
    ON CONFLICT (siren) DO UPDATE SET donnees = jsonb_set(vitis_dossiers.donnees, '{groupes}', ${JSON.stringify(etat)}::jsonb, true), maj_le = now()`;

  const detail = { groupes: apresNums.size, depuis_fusion: liste.filter((g) => g.source === 'FUSION').length,
    calcules: liste.filter((g) => g.source === 'VITIS').length, bibliotheque: etat.bibliotheque, crees, vides,
    parcelles_deplacees: deplacees.length, sorties_du_perimetre: sorties.length, origines_changees: origines, deplacements: deplacees.slice(0, 120) };
  let journal;
  if (premiere) journal = await journaliser(sql, siren, auteur, 'groupes constitués', detail);
  else if (discordancesFusion.length) journal = await journaliser(sql, siren, auteur, 'groupes alignés d’office sur FUSION (discordance levée)',
    { ...detail, discordances: discordancesFusion.slice(0, 120), lecture_fusion: lectureFusion });
  else if (c.motif === 'correction') journal = await journaliser(sql, siren, auteur, 'groupes corrigés à la main', { ...detail, geste: String(c.geste || '').slice(0, 40) || null });   // envoi 163
  else if (c.motif === 'recalcul') journal = await journaliser(sql, siren, auteur, 'groupes recalculés (retouches manuelles effacées)', detail);
  else journal = await journaliser(sql, siren, auteur, 'groupes mis à jour', detail);
  return res.status(200).json({ ok: true, changements: deplacees.length + sorties.length + origines.length, premiere, discordances: discordancesFusion.length,
    crees, vides, groupes: etat, fusion: fusion.dossier, fusion_cause: fusion.cause || null,
    journal: journal && journal.erreur ? { erreur: journal.erreur } : undefined });
}

// ---------- envoi 94 : SENS DES CLAUSES D'UN BAIL RURAL PAR CLAUDE ----------
// Même chaîne que MARTEAU (api/documents.js, modèle validé par JFD le 10/11/2026) : le code a lu ce qu'il pouvait ; seuls
// les passages des clauses repérées partent, APRÈS anonymisation dans le navigateur (bibliothèque commune, type « non
// défini » = traitement maximal, faute de fiche de règles pour le bail rural), et sur validation de la SEULE personne
// habilitée (variable VITIS_CLAUDE_QUI, à défaut « Jean-François Dumetz »). Claude rend des données, jamais une couleur.
const MODELE = 'claude-sonnet-5-5';
const CONSIGNE = `Tu lis des extraits anonymisés d'un bail rural français (vigne) pour un office notarial.
Réponds UNIQUEMENT par un objet JSON, sans texte autour, de la forme :
{"cession_sous_location":{"present":true|false,"regime":"interdite"|"soumise_agrement"|"libre"|"autre"|null,"resume":"…"},
 "apport_mise_a_disposition":{"present":true|false,"regime":"interdit"|"soumis_agrement"|"sur_information"|"autre"|null,"resume":"…"},
 "preemption_preneur":{"present":true|false,"exclu_ou_renonce":true|false,"resume":"…"},
 "reprise":{"present":true|false,"exclue":true|false,"resume":"…"},
 "duree_renouvellement":{"present":true|false,"duree_annees":nombre|null,"resume":"…"},
 "fermage":{"present":true|false,"mode":"numeraire"|"denrees"|"mixte"|null,"resume":"…"},
 "plantations":{"present":true|false,"resume":"…"}}
Règles : n'invente rien ; si une clause n'est pas dans les extraits, "present":false et "resume":"" ; chaque résumé tient en une phrase française, sans nom de personne.`;
const sansAccent = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z]+/g, ' ').trim();
function habiliteClaude(qui) {
  const moi = sansAccent(nomDe(qui));
  return String(process.env.VITIS_CLAUDE_QUI || 'Jean-François Dumetz').split(',').map(sansAccent).filter(Boolean).includes(moi);
}
async function clauses(sql, c, qui, res) {
  const siren = String(c.siren || '').replace(/\s/g, '');
  if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
  if (!habiliteClaude(qui)) return res.status(403).json({ erreur: "l'envoi à Claude est réservé à la personne habilitée de l'étude" });
  if (!process.env.ANTHROPIC_API_KEY) return res.status(503).json({ erreur: 'ANTHROPIC_API_KEY absente des variables du projet vitis' });
  const extraits = Array.isArray(c.extraits) ? c.extraits.slice(0, 8) : [];
  const anonym = c.anonymisation || {};
  if (!extraits.length) return res.status(400).json({ erreur: 'aucun extrait' });
  if (!anonym.version) return res.status(400).json({ erreur: 'extraits non anonymisés : envoi refusé' });
  const texte = extraits.map((e) => `--- ${String(e.clause || '').slice(0, 40)} ---\n${String(e.texte || '').slice(0, 4000)}`).join('\n\n');
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', signal: AbortSignal.timeout(25000),
    headers: { 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model: MODELE, max_tokens: 1500, system: CONSIGNE, messages: [{ role: 'user', content: texte }] }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) return res.status(502).json({ erreur: 'Claude : ' + ((d.error && d.error.message) || r.status) });
  const brut = (d.content || []).filter((b) => b.type === 'text').map((b) => b.text).join('').replace(/```json|```/g, '').trim();
  let analyse;
  try { analyse = JSON.parse(brut); } catch { return res.status(502).json({ erreur: 'réponse de Claude illisible', brut: brut.slice(0, 500) }); }
  const usage = d.usage || {};
  const cout = Math.round(((usage.input_tokens || 0) * 2 + (usage.output_tokens || 0) * 10) / 1e6 * 10000) / 10000;
  const rendu = { ...analyse, modele: MODELE, le: new Date().toISOString(), par: nomDe(qui),
    anonymisation: { version: String(anonym.version).slice(0, 20), type: String(anonym.type || '').slice(0, 40), retires: Number(anonym.retires) || 0 },
    jetons: { entree: usage.input_tokens || 0, sortie: usage.output_tokens || 0 }, cout_dollars: cout };
  await journaliser(sql, siren, nomDe(qui), 'clauses d’un bail lues par Claude', { fichier: String(c.fichier || '').slice(0, 200), modele: MODELE, extraits: extraits.length,
    jetons: rendu.jetons, cout_dollars: cout, anonymisation: rendu.anonymisation });
  return res.status(200).json({ analyse: rendu });
}
async function dossiers(req, res, qui) {
  try {
    const sql = base(); await table(sql); const auteur = nomDe(qui);
    if (req.method === 'GET' && req.query.journal != null) {
      const siren = String(req.query.journal).replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const lignes = await sql`SELECT id, le, qui, geste, detail, empreinte FROM vitis_journal WHERE siren = ${siren} ORDER BY id DESC LIMIT 400`;
      // contrôle de TOUTE la chaîne (tous dossiers) : empreinte recalculée, et « précédent » égal à l'empreinte de la ligne d'avant
      const c = await sql`SELECT count(*)::int AS lignes, count(*) FILTER (WHERE NOT juste)::int AS fausses, count(*) FILTER (WHERE NOT suivi)::int AS rompues,
          (array_agg(empreinte ORDER BY id DESC))[1] AS tete FROM (
          SELECT id, empreinte,
            empreinte = encode(sha256(convert_to(precedent || '|' || siren || '|' || le_texte || '|' || qui || '|' || geste || '|' || detail, 'UTF8')), 'hex') AS juste,
            precedent = COALESCE(lag(empreinte) OVER (ORDER BY id), '') AS suivi FROM vitis_journal) x`;
      return res.status(200).json({ journal: lignes, chaine: c[0] });
    }
    if (req.method === 'GET' && req.query.reunion != null) {
      const r = await sql`SELECT siren, denomination, ouvert_le, maj_le, donnees->'contacts' AS contacts, donnees->'ouverture' AS ouverture,
          donnees->'pieces' AS pieces, donnees->'compte' AS compte, donnees->'compteur' AS compteur, donnees->>'mode' AS mode
        FROM vitis_dossiers WHERE donnees->'retire' IS NULL ORDER BY denomination LIMIT 500`;   // envoi 160 : sans les dossiers retirés
      const depuis = new Date(Date.now() - 8 * 864e5).toISOString();
      const j = await sql`SELECT siren, le, qui, geste, detail FROM vitis_journal WHERE le >= ${depuis}::timestamptz
        AND geste IN ('divergence levée', 'information validée à la main', 'notaire alerté', 'notaire non alerté', 'version définitive validée par le notaire', 'validation de la version définitive retirée', 'sortie client autorisée par le notaire', 'sortie client refusée par le notaire') ORDER BY id`;
      return res.status(200).json({ dossiers: r, gestes: j, le: new Date().toISOString() });
    }
    if (req.method === 'GET' && req.query.lectures != null) {
      const siren = String(req.query.lectures).replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const r = await sql`SELECT maj_le, donnees FROM vitis_lectures WHERE siren = ${siren}`;
      return res.status(200).json({ lectures: r.length ? r[0].donnees : null, maj_le: r.length ? r[0].maj_le : null });
    }
    if (req.method === 'GET' && req.query.reprise != null) {   // envoi 161
      const siren = String(req.query.reprise).replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const part = Number.parseInt(req.query.part ?? '0', 10) || 0;
      const r = await sql`SELECT part, parts, version_n, cree_le, contenu FROM vitis_reprises WHERE siren = ${siren} AND part = ${part}`;
      if (!r.length) return res.status(200).json({ reprise: null });
      if (part === 0) { const n = await sql`SELECT count(*)::int AS n FROM vitis_reprises WHERE siren = ${siren} AND part >= 0`;
        if (n[0].n !== r[0].parts) return res.status(200).json({ reprise: null, motif: 'enregistrement incomplet' }); }
      return res.status(200).json({ reprise: r[0] });
    }
    if (req.method === 'GET' && req.query.versions != null) {
      const siren = String(req.query.versions).replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const r = await sql`SELECT id, n, cree_le, auteur, mode, resume FROM vitis_versions WHERE siren = ${siren} ORDER BY n DESC`;
      return res.status(200).json({ versions: r });
    }
    if (req.method === 'GET' && req.query.notes != null) {
      const siren = String(req.query.notes).replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const r = await sql`SELECT id, version_n, cree_le, auteur, nature, nom, taille FROM vitis_notes WHERE siren = ${siren} ORDER BY cree_le DESC`;
      return res.status(200).json({ notes: r });
    }
    if (req.method === 'GET' && req.query.note != null) {
      const id = String(req.query.note);
      if (!/^\d+$/.test(id)) return res.status(400).json({ erreur: 'note illisible' });
      const r = await sql`SELECT id, siren, version_n, cree_le, auteur, nature, nom, contenu FROM vitis_notes WHERE id = ${id}::bigint`;
      return r[0] ? res.status(200).json({ note: r[0] }) : res.status(404).json({ erreur: 'note introuvable' });
    }
    if (req.method === 'GET' && req.query.version != null) {
      const id = String(req.query.version);
      if (!/^\d+$/.test(id)) return res.status(400).json({ erreur: 'version illisible' });
      const r = await sql`SELECT id, siren, n, cree_le, auteur, mode, resume, contenu FROM vitis_versions WHERE id = ${id}::bigint`;
      return r[0] ? res.status(200).json({ version: r[0] }) : res.status(404).json({ erreur: 'version introuvable' });
    }
    if (req.method === 'GET' && req.query.dossier === 'liste') {
      // 04/12/2026 (envoi 47) : historique de l'écran d'accueil — tous les dossiers de l'équipe, les plus récemment ouverts en tête
      const r = await sql`SELECT siren, denomination, ouvert_le, maj_le, donnees->'contacts' AS contacts, donnees->'compte' AS compte,
          donnees->>'dernier_acces' AS dernier_acces, donnees->>'siege' AS siege, donnees->'ouverture' AS ouverture,
          donnees->'retire' AS retire
        FROM vitis_dossiers ORDER BY COALESCE((donnees->>'dernier_acces')::timestamptz, maj_le) DESC LIMIT 500`;
      // envoi 160 : les dossiers retirés restent rendus (filtre « Dossiers retirés » de l'administrateur) ; la page les écarte
      return res.status(200).json({ dossiers: r, admin: !!qui.admin });
    }
    if (req.method === 'GET') {
      const siren = String(req.query.dossier || '').replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const r = await sql`SELECT siren, denomination, ouvert_le, maj_le, donnees FROM vitis_dossiers WHERE siren = ${siren}`;
      return res.status(200).json({ dossier: r[0] || null });
    }
    let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
    if (c && c.action === 'clauses') return clauses(sql, c, qui, res);
    if (c && c.action === 'note') {
      const siren = String(c.siren || '').replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const nature = c.nature === 'client' ? 'client' : 'interne';
      const contenu = String(c.contenu || '');   // fichier en base64
      if (contenu.length > 4000000) return res.status(413).json({ erreur: 'note trop volumineuse' });
      const n = Number.isInteger(c.version_n) ? c.version_n : null;
      const r = await sql`INSERT INTO vitis_notes (siren, version_n, auteur, nature, nom, taille, contenu)
        VALUES (${siren}, ${n}, ${String(c.auteur || '')}, ${nature}, ${String(c.nom || 'note').slice(0, 200)}, ${Math.round(contenu.length * 3 / 4)}, ${contenu})
        RETURNING id, cree_le`;
      await journaliser(sql, siren, auteur, nature === 'client' ? 'note client tirée' : 'note interne tirée', { nom: String(c.nom || 'note').slice(0, 200), version: n });
      return res.status(200).json({ note: r[0] });
    }
    // envoi 181 (11/12/2026, arbitrages de JFD des 10 et 11/12) : le rapport DÉFINITIF, produit en PDF par la page, est enregistré
    // sur PISTIS. Seuls le numéro (imprimé dans le QR), l'empreinte SHA-256 du PDF terminé et le type arrivent ici ; le serveur
    // signe avec la clé de VITIS (PISTIS_CLE_PRIVEE) et transmet. Un rapport plus récent du même dossier et du même type fait
    // passer les précédents à l'orange (« une version plus récente existe »). Chaque enregistrement est inscrit au journal.
    if (c && c.action === 'pistis') {
      const siren = String(c.siren || '').replace(/\s/g, ''), type = String(c.type || '');
      if (!/^\d{9}$/.test(siren) || !['rapport', 'rapport-en'].includes(type)) return res.status(400).json({ erreur: 'SIREN et type requis' });
      try {
        const r = await emettre({ emetteur: 'vitis', numero: c.numero, empreinte: c.empreinte, genere_le: c.genere_le, site: suite('vitis', siren, type), type });
        if (!r.deja) await journaliser(sql, siren, auteur, 'rapport définitif enregistré sur PISTIS',
          { type, numero: String(c.numero).slice(0, 12) + '…', empreinte: String(c.empreinte), genere_le: c.genere_le, fichier: String(c.libelle || '').slice(0, 160) });
        return res.status(200).json({ ok: true, deja: r.deja });
      } catch (e) { return res.status(e.code === 'SANS_CLE' ? 503 : 502).json({ erreur: e.message, reessayer: Boolean(e.reessayer) }); }
    }
    if (c && c.action === 'version') {
      const siren = String(c.siren || '').replace(/\s/g, '');
      if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
      const contenu = String(c.contenu || '');
      if (contenu.length > 3000000) return res.status(413).json({ erreur: 'version trop volumineuse' });
      // envoi 180 (arbitrage de JFD du 08/12, comme MARTEAU) : ÉCARTS ENTRE DEUX AUDITS, dans le JOURNAL seulement (jamais dans le
      // rapport) ; référence = l'analyse immédiatement précédente, même faite le même jour
      const avant = await sql`SELECT n, cree_le, resume FROM vitis_versions WHERE siren = ${siren} ORDER BY n DESC LIMIT 1`;
      const r = await sql`INSERT INTO vitis_versions (siren, n, auteur, mode, resume, contenu)
        VALUES (${siren}, (SELECT COALESCE(MAX(n), 0) + 1 FROM vitis_versions WHERE siren = ${siren}), ${String(c.auteur || '')}, ${String(c.mode || '')},
          ${JSON.stringify(c.resume && typeof c.resume === 'object' ? c.resume : {})}::jsonb, ${contenu})
        RETURNING id, n, cree_le`;
      await journaliser(sql, siren, auteur, 'analyse terminée', { version: r[0] && r[0].n, mode: String(c.mode || '') });
      let ecarts = null;
      const ea = avant[0] && avant[0].resume && avant[0].resume.etat, eb = c.resume && c.resume.etat;
      if (ea && eb && r[0]) try {   // une comparaison impossible ne doit jamais faire échouer l'enregistrement de la version
        ecarts = ecartsAnalyses(ea, eb);
        await journaliser(sql, siren, auteur, ecarts.lignes.length ? 'écarts depuis l’analyse précédente' : 'aucun écart depuis l’analyse précédente',
          { version: r[0].n, reference: avant[0].n, reference_le: avant[0].cree_le, resume: ecarts.resume, ...ecarts.compte, lignes: ecarts.lignes });
      } catch (e) { ecarts = { erreur: String((e && e.message) || e) }; }
      return res.status(200).json({ version: r[0], ecarts });
    }
    const siren = String((c && c.siren) || '').replace(/\s/g, '');
    if (!/^\d{9}$/.test(siren)) return res.status(400).json({ erreur: 'SIREN illisible' });
    if (c && c.action === 'groupes') return groupes(sql, siren, c, auteur, res);   // envoi 149
    if (c && c.action === 'reprise') {   // envoi 161 : un morceau de l'enregistrement de la dernière analyse
      const part = Number.isInteger(c.part) ? c.part : NaN, parts = Number.isInteger(c.parts) ? c.parts : NaN, contenu = String(c.contenu || '');
      if (!(part >= -1 && part < 40) || !(parts >= 1 && parts <= 40) || part >= parts) return res.status(400).json({ erreur: 'morceau illisible' });
      if (contenu.length > 3500000) return res.status(413).json({ erreur: 'morceau trop volumineux' });
      const n = Number.isInteger(c.version_n) ? c.version_n : null;
      if (part === 0) await sql`DELETE FROM vitis_reprises WHERE siren = ${siren} AND part >= 0`;
      await sql`INSERT INTO vitis_reprises (siren, part, parts, version_n, contenu) VALUES (${siren}, ${part}, ${parts}, ${n}, ${contenu})
        ON CONFLICT (siren, part) DO UPDATE SET parts = EXCLUDED.parts, version_n = EXCLUDED.version_n, contenu = EXCLUDED.contenu, cree_le = now()`;
      return res.status(200).json({ ok: true, part });
    }
    if (c && c.action === 'retrait') {
      // envoi 160 (10/12/2026, arbitrage de JFD) : RETRAIT DE L'HISTORIQUE, réservé à l'administrateur général (reconnu par
      // CARNET, jamais par la page). Rien n'est effacé : le dossier, ses versions, notes et lectures restent en base ;
      // « rétablir » le fait réapparaître. Le geste est inscrit au journal chaîné.
      if (!qui.admin) return res.status(403).json({ erreur: 'Retrait réservé à l’administrateur général.' });
      const retirer = c.retirer !== false;
      const r = retirer
        ? await sql`UPDATE vitis_dossiers SET donnees = jsonb_set(donnees, '{retire}', ${JSON.stringify({ le: new Date().toISOString(), par: auteur })}::jsonb) WHERE siren = ${siren} RETURNING siren, denomination`
        : await sql`UPDATE vitis_dossiers SET donnees = donnees - 'retire' WHERE siren = ${siren} RETURNING siren, denomination`;
      if (!r.length) return res.status(404).json({ erreur: 'dossier introuvable' });
      const j = await journaliser(sql, siren, auteur, retirer ? 'dossier retiré de l’historique par l’administrateur' : 'dossier rétabli dans l’historique par l’administrateur', { denomination: r[0].denomination || '' });
      return res.status(200).json({ siren, retire: retirer, journal: j && j.erreur ? { erreur: j.erreur } : undefined });
    }
    if (c && c.action === 'lectures') {
      const l = c.donnees && typeof c.donnees === 'object' ? c.donnees : {}, t = JSON.stringify(l);
      if (t.length > 3500000) return res.status(413).json({ erreur: 'lectures trop volumineuses' });
      const r = await sql`INSERT INTO vitis_lectures (siren, donnees) VALUES (${siren}, ${t}::jsonb)
        ON CONFLICT (siren) DO UPDATE SET donnees = EXCLUDED.donnees, maj_le = now() RETURNING siren, maj_le`;
      { const av = new Set(((c.avant || []).map(String))), ap = (Array.isArray(l.depots) ? l.depots : []).map((x) => String(x.fichier || ''));
        // la page joint la liste des fichiers déjà connus (« avant ») : on ne consigne que les dépôts et retraits de ce geste
        if (Array.isArray(c.avant)) { for (const f of ap) if (!av.has(f)) await journaliser(sql, siren, auteur, 'pièce déposée', { fichier: f.slice(0, 200) });
          for (const f of av) if (!ap.includes(f)) await journaliser(sql, siren, auteur, 'pièce retirée', { fichier: f.slice(0, 200) }); } }
      return res.status(200).json({ lectures: r[0] });
    }
    const donnees = c.donnees && typeof c.donnees === 'object' ? c.donnees : {};
    if (JSON.stringify(donnees).length > 500000) return res.status(413).json({ erreur: 'dossier trop volumineux' });
    const ancien = await sql`SELECT donnees FROM vitis_dossiers WHERE siren = ${siren}`;
    // envoi 149 : les groupes ne s'écrivent que par l'action « groupes » ; une page restée ouverte ne peut pas les écraser
    if (ancien.length && ancien[0].donnees && ancien[0].donnees.groupes) donnees.groupes = ancien[0].donnees.groupes; else delete donnees.groupes;
    // envoi 160 : le retrait ne s'écrit que par l'action « retrait » ; l'enregistrement ordinaire le garde tel quel
    if (ancien.length && ancien[0].donnees && ancien[0].donnees.retire) donnees.retire = ancien[0].donnees.retire; else delete donnees.retire;
    const r = await sql`INSERT INTO vitis_dossiers (siren, denomination, donnees) VALUES (${siren}, ${String(c.denomination || '')}, ${JSON.stringify(donnees)}::jsonb)
      ON CONFLICT (siren) DO UPDATE SET denomination = EXCLUDED.denomination, donnees = EXCLUDED.donnees, maj_le = now()
      RETURNING siren, ouvert_le, maj_le`;
    let journal = null;
    for (const [geste, detail] of gestesDossier(ancien.length ? (ancien[0].donnees || {}) : null, donnees)) journal = await journaliser(sql, siren, auteur, geste, detail);
    return res.status(200).json({ dossier: r[0], journal: journal && journal.erreur ? { erreur: journal.erreur } : undefined });
  } catch (e) {
    return res.status(e.code === 'SANS_BASE' ? 503 : 500).json({ erreur: e.code === 'SANS_BASE' ? e.message : 'base indisponible', motif: e.message });
  }
}
// 03/12/2026 (envoi 46, accord de JFD) : l'annuaire public a connu une panne passagère ; une seconde tentative est faite
// automatiquement après une seconde et demie avant d'annoncer l'échec
async function interroger(url) {
  let derniere;
  for (const attente of [0, 1500]) {
    if (attente) await new Promise((ok) => setTimeout(ok, attente));
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(12000) });
      if (r.ok) return r.json();
      derniere = new Error(`annuaire des entreprises — HTTP ${r.status}`);
    } catch (e) { derniere = e; }
  }
  throw derniere;
}

// ---------- envoi 56 (04/12/2026) : PANIER AUTOMATIQUE — routage des extraits de matrice par MATRICE ----------
// Même raccord que MARTEAU (api/matrice.js) : on APPELLE MATRICE par sa porte machine /api/import-marteau, avec le
// jeton qui n'ouvre qu'elle (variable MATRICE_JETON, même valeur que MATRICE_JETON_MARTEAU sur le projet matrice).
// SIMULATION FORCÉE par MATRICE (arbitrage du 09/09/2026) : VITIS obtient le service compétent commune par commune,
// rien n'est écrit dans MATRICE ni envoyé ; engager la demande reste un geste humain dans MATRICE, sous Entra.
const MATRICE = process.env.MATRICE_BASE || 'https://matrice-black.vercel.app';
async function matrice(c, res) {
  const initiales = String(c.auteur || '').trim().toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4);
  const communes = Array.isArray(c.communes) ? c.communes : [];
  if (!c.societe || !communes.length) return res.status(400).json({ erreur: 'société et communes requises' });
  if (initiales.length < 2) return res.status(400).json({ erreur: 'initiales du demandeur requises : renseignez « Vous » sur l’écran d’accueil' });
  const charge = {
    dossier: c.dossier || `VITIS-${String(c.siren || '').replace(/\D/g, '')}-${new Date().toISOString().slice(0, 10)}`,
    societe: String(c.societe), siren: c.siren || null, simulation: true,
    communes: communes.map((x) => ({ code_insee: String(x.code_insee), nom_commune: x.nom_commune || null, nb_lots: Number(x.nb_lots) || 0 })),
  };
  const jeton = process.env.MATRICE_JETON;
  if (!jeton) return res.status(503).json({ erreur: 'jeton machine MATRICE non posé sur le projet vitis (variable MATRICE_JETON, même valeur que MATRICE_JETON_MARTEAU du projet matrice)', charge_prete: charge });
  try {
    const r = await fetch(new URL('/api/import-marteau', MATRICE), {
      method: 'POST', signal: AbortSignal.timeout(25000),
      headers: { 'Content-Type': 'application/json', 'x-matrice-jeton': jeton, 'x-matrice-auteur': initiales },
      body: JSON.stringify(charge),
    });
    const corps = await r.json().catch(() => ({ erreur: `réponse illisible (HTTP ${r.status})` }));
    if (!r.ok) return res.status(r.status).json({ ...corps, erreur: corps.erreur || `MATRICE a refusé (HTTP ${r.status})`, charge_prete: charge });
    return res.status(200).json({ ...corps, charge_prete: charge });
  } catch (e) {
    return res.status(502).json({ erreur: 'MATRICE indisponible', motif: String((e && e.message) || e), charge_prete: charge });
  }
}

// ---------- envoi 60 (04/12/2026, arbitrage de JFD, 19 h 23) : LISTE DES NOTAIRES LUE DANS CARNET ----------
// « On branche CARNET, on ne met que les notaires, pas les collaborateurs. » Lecture de serveur à serveur, comme MARTEAU
// (api/carnet.js de MARTEAU) : la clé de lecture ne quitte jamais le serveur. Ne sont rendus que les champs utiles à la
// liste déroulante et à la signature. CARNET muet : 503, et l'écran revient à la saisie libre.
const estNotaire = (p) => p && p.actif !== false && (p.categorie === 'associe' || /notaire/i.test(String(p.fonction || '')));
async function notaires(res) {
  res.setHeader('Cache-Control', 'no-store');
  const url = String(process.env.CARNET_URL || '').replace(/\/+$/, '');
  const cle = process.env.CARNET_CLE || '';
  if (!url || !cle) return res.status(503).json({ erreur: 'CARNET n’est pas branché sur VITIS (variables CARNET_URL et CARNET_CLE).' });
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(url + '/api/carnet?action=lecture', { headers: { 'X-Carnet-Cle': cle }, signal: ctl.signal });
    clearTimeout(t);
    const d = await r.json().catch(() => ({}));
    if (!r.ok) return res.status(502).json({ erreur: 'CARNET a refusé la lecture — ' + (d.erreur || 'HTTP ' + r.status) });
    const fiche = (p, defaut) => ({
      prenom: p.prenom || '', nom: p.nom || '', initiales: p.initiales || '', courriel: p.courriel || '',
      fonction: p.fonction || defaut, telephone: p.telephone || (p.site && p.site.telephone) || '',
    });
    const tri = (a, b) => (a.nom + ' ' + a.prenom).localeCompare(b.nom + ' ' + b.prenom, 'fr');
    const actifs = (d.personnes || []).filter((p) => p && p.actif !== false);
    const liste = actifs.filter(estNotaire).map((p) => fiche(p, 'Notaire')).sort(tri);
    // envoi 69 (04/12/2026, JFD) : hors liste, les adresses partagées (comptabilité, formalités) et la négociation
    const partagee = (p) => /^(comptabilite|comptabilite\.client|formalites)@/i.test(String(p.courriel || p.email || '').trim());
    const nego = (p) => /n[ée]go/i.test(String(p.fonction || ''));
    // envoi 70 (04/12/2026, vocal, JFD « aussi ») : la fonction « Autre » sort aussi de la liste
    const autre = (p) => /^\s*autres?\s*$/i.test(String(p.fonction || ''));
    const collaborateurs = actifs.filter((p) => !estNotaire(p) && !partagee(p) && !nego(p) && !autre(p)).map((p) => fiche(p, '')).sort(tri);
    return res.status(200).json({ notaires: liste, collaborateurs });
  } catch (e) {
    return res.status(502).json({ erreur: 'CARNET ne répond pas', motif: String((e && e.message) || e) });
  }
}

// ---------- envoi 153 (09/12/2026) : SYNTHÈSE D'ÉQUIPE DU JEUDI — même modèle que MARTEAU (arbitrages de JFD du 08/12) ----------
// Une tâche planifiée (hors appli) appelle GET /api/entreprises?synthese=1&associe=<initiales ou nom>&cle=<VITIS_CLE_SYNTHESE> puis
// réunit VITIS et MARTEAU dans UN SEUL brouillon de courriel par réunion, que l'associé envoie lui-même. Règles tranchées :
//   • dossiers dont l'associé est le notaire, classés PAR COLLABORATEUR ; pour chaque dossier UNE LIGNE puis les POINTS À TRAITER ;
//   • pièces résumées en UNE LIGNE (« N pièces à obtenir ») ; RIEN DE SENSIBLE (ni nom de personne, ni montant) ; AUCUN NOM D'OUTIL ;
//   • fabriqué PAR LE CODE, sans IA ; le détail reste derrière le lien (#dossier-SIREN, sous connexion).
// Dossiers retenus : ceux dont la version définitive n'est pas validée par le notaire (CHOIX DE CLAUDE : VITIS n'a pas de clôture).
// La clé (variable VITIS_CLE_SYNTHESE, 24 caractères au moins) est exigée : sans elle, rien ne sort. Pas de connexion CARNET ici
// (appel de machine), d'où le passage avant la garde de la fonction.
const sansAccentS = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
const plurS = (n, un, plusieurs) => n + ' ' + (n > 1 ? plusieurs : un);
function trouverPersonneS(personnes, nom) {
  const n = sansAccentS(nom); if (!n) return null;
  return personnes.find((p) => sansAccentS(p.initiales) === n)
    || personnes.find((p) => sansAccentS(p.prenom + ' ' + p.nom) === n || sansAccentS(p.nom + ' ' + p.prenom) === n)
    || personnes.find((p) => sansAccentS(p.nom) === n) || null;
}
async function annuaireS() {
  const url = String(process.env.CARNET_URL || '').replace(/\/+$/, ''), cle = process.env.CARNET_CLE || '';
  if (!url || !cle) return [];
  try { const r = await fetch(url + '/api/carnet?action=lecture', { headers: { 'X-Carnet-Cle': cle } }); const d = await r.json().catch(() => ({}));
    return r.ok ? (d.personnes || []).filter((p) => p && p.actif !== false) : []; } catch { return []; }
}
const parisJour = (d) => new Date(d).toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' });
function echeanceS(ouvert_le, delai) {
  if (!ouvert_le || !delai) return null;
  const j = new Date(new Date(ouvert_le).toLocaleDateString('en-CA', { timeZone: 'Europe/Paris' }) + 'T12:00:00Z'); j.setUTCDate(j.getUTCDate() + Number(delai)); return j;
}
async function syntheseEquipe(res, q) {
  res.setHeader('Cache-Control', 'no-store');
  const attendu = String(process.env.VITIS_CLE_SYNTHESE || '');
  if (attendu.length < 24) return res.status(503).json({ erreur: 'synthèse fermée : VITIS_CLE_SYNTHESE absente sur le projet (24 caractères au moins)' });
  if (String(q.cle ?? '') !== attendu) { await new Promise((ok) => setTimeout(ok, 600)); return res.status(403).json({ erreur: 'clé refusée' }); }
  const associe = String(q.associe ?? '').trim();
  if (!associe) return res.status(400).json({ erreur: 'associe requis (initiales ou nom)' });
  const sql = base(); await table(sql);
  const personnes = await annuaireS(), pA = trouverPersonneS(personnes, associe);
  const noms = new Set([sansAccentS(associe)]);
  if (pA) { noms.add(sansAccentS(pA.initiales)); noms.add(sansAccentS(pA.prenom + ' ' + pA.nom)); noms.add(sansAccentS(pA.nom)); }
  const estAssocie = (n) => n && [n.initiales, [n.prenom, n.nom].filter(Boolean).join(' '), n.nom].some((x) => x && noms.has(sansAccentS(x)));
  const lignes = await sql`SELECT siren, denomination, ouvert_le, donnees FROM vitis_dossiers WHERE donnees->'retire' IS NULL ORDER BY denomination LIMIT 500`;   // envoi 160 : sans les dossiers retirés
  const urlBase = String(process.env.VITIS_URL || 'https://vitis-pi.vercel.app').replace(/\/+$/, '');
  const parCollab = new Map(); let nb = 0;
  for (const d of lignes) {
    const D = d.donnees || {}, C = D.contacts || {}, cpt = D.compteur || {};
    if (!estAssocie(C.notaire)) continue;
    if (cpt.validation && !cpt.validation.retiree) continue;   // version définitive validée : dossier terminé
    nb++;
    const E = D.etat_compteur || null, k = D.compte || {}, pieces = (k.orange || 0) + (k.jaune || 0), o = D.ouverture || {};
    const ech = echeanceS(D.ouvert_le || d.ouvert_le, o.delai), morceaux = [];
    if (E && E.graves) morceaux.push(plurS(E.graves, 'discordance', 'discordances'));
    if (E && E.divergences) morceaux.push(plurS(E.divergences, 'point en cours', 'points en cours'));
    if (pieces) morceaux.push(plurS(pieces, 'pièce à obtenir', 'pièces à obtenir'));
    const ligne = (morceaux.length ? morceaux.join(', ') : 'rien en attente') + (E && E.taux != null ? ' — justificatifs à ' + E.taux + ' %' : ' — analyse à relancer pour le compteur')
      + (ech ? " — échéance de l'audit le " + parisJour(ech) : '') + (o.signature ? ' — signature prévue le ' + parisJour(o.signature) : '');
    const points = (E ? (E.points || []) : []).map((x) => x.lib + ' : ' + (x.grave ? 'discordance' : 'point en cours'));
    if (pieces) points.push(plurS(pieces, 'pièce à obtenir', 'pièces à obtenir') + (k.jaune ? ' (dont ' + k.jaune + ' demandée' + (k.jaune > 1 ? 's' : '') + ', non reçue' + (k.jaune > 1 ? 's' : '') + ')' : ''));
    if (cpt.accord && cpt.accord.refus) points.push('Sortie client refusée par le notaire');
    // envoi 172 (10/12/2026, JFD : « oui », le deuxième collaborateur retrouve aussi ses dossiers) : le dossier est rangé chez le
    // collaborateur ET chez le deuxième collaborateur (contacts.collaborateur2, facultatif), marqué « deuxième collaborateur » chez ce dernier.
    const ranger = (col, deuxieme) => {
      const nomCol = col.sans ? '' : [col.prenom, col.nom].filter(Boolean).join(' '), cle = sansAccentS(nomCol) || '—';
      if (deuxieme && cle === '—') return null;
      if (!parCollab.has(cle)) { const p = nomCol ? trouverPersonneS(personnes, nomCol) : null;
        parCollab.set(cle, { nom: p ? (p.prenom + ' ' + p.nom).trim() : (nomCol || 'Sans collaborateur désigné'), courriel: (p && p.courriel) || col.courriel || null, dossiers: [] }); }
      parCollab.get(cle).dossiers.push({ reference: d.siren, denomination: d.denomination || '', ligne: ligne + (deuxieme ? ' — en deuxième collaborateur' : ''), points, lien: urlBase + '/#dossier-' + d.siren, ...(deuxieme ? { role: 'deuxième collaborateur' } : {}) });
      return cle;
    };
    const cle1 = ranger(C.collaborateur || {}, false), col2 = C.collaborateur2 || {};
    if ((col2.nom || col2.prenom) && sansAccentS([col2.prenom, col2.nom].filter(Boolean).join(' ')) !== cle1) ranger(col2, true);
  }
  const collaborateurs = [...parCollab.values()].sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
  return res.status(200).json({ outil: 'VITIS', genere_le: new Date().toISOString(),
    associe: { cle: associe, nom: pA ? (pA.prenom + ' ' + pA.nom).trim() : associe, courriel: pA && pA.courriel ? pA.courriel : null },
    destinataires: [...new Set(collaborateurs.map((c) => c.courriel).filter(Boolean))], sans_courriel: collaborateurs.filter((c) => !c.courriel).map((c) => c.nom),
    dossiers: nb, collaborateurs });
}

export default async function handler(req, res) {
  if (req.method === 'GET' && req.query?.synthese != null) return syntheseEquipe(res, req.query);   // envoi 153 : clé, pas de connexion
  // envoi 188 : accord de JFD et retour de Google, sans connexion CARNET (seul son compte Google est admis, contrôlé au retour)
  if (req.method === 'GET' && (req.query?.drive === 'accord' || req.query?.drive === 'retour')) {
    try { return await driveSansConnexion(req, res, base()); } catch (e) { return res.status(503).send('Drive : ' + String(e.message || e).replace(/[<>&]/g, '')); }
  }
  // envoi 87 (07/12/2026) : toute la fonction est gardée par CARNET — la page joint la connexion de la personne
  // (en-tête X-Carnet-Jeton) ; sans droit sur VITIS, rien n'est lu ni écrit (dossiers, versions, notes, listes, annuaire).
  const qui = await verifierPersonne(req, 'vitis');
  if (!qui.ok) { if (qui.expire) res.setHeader('X-Acces', 'carnet'); return res.status(qui.code).json({ erreur: qui.message }); }
  if (req.method === 'GET' && req.query?.notaires != null) return notaires(res);
  if (req.query?.drive != null) { let sql; try { sql = base(); } catch (e) { return res.status(503).json({ erreur: e.message, branche: false }); } return driveConnecte(req, res, sql); }   // envoi 188
  if (req.method === 'POST') { let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } }
    if (c && c.action === 'matrice') return matrice(c, res); }
  if (req.method === 'POST' || req.query?.dossier != null || req.query?.versions != null || req.query?.version != null
    || req.query?.notes != null || req.query?.note != null || req.query?.lectures != null || req.query?.reprise != null || req.query?.journal != null || req.query?.reunion != null) return dossiers(req, res, qui);
  const q = String(req.query?.q ?? '').trim();
  if (q.length < 2) return res.status(400).json({ erreur: 'q requis (2 caractères minimum)' });

  try {
    const url = new URL(API);
    url.searchParams.set('q', q);
    url.searchParams.set('per_page', '10');
    // Personnes morales seulement : le cadastre (MAJIC) ne connaît pas
    // les personnes physiques, inutile de les proposer.
    url.searchParams.set('est_entrepreneur_individuel', 'false');
    const d = await interroger(url);

    const entreprises = (d.results ?? []).map((x) => ({
      siren: x.siren,
      denomination: x.nom_raison_sociale || x.nom_complet || '',
      sigle: x.sigle || null,
      active: x.etat_administratif === 'A',
      categorie: x.categorie_entreprise || null,
      creee_le: x.date_creation || null,
      nature_juridique: x.nature_juridique || null,
      ape: x.activite_principale || null,
      // `adresse` contient déjà code postal et commune : ne pas les rajouter,
      // sinon « 75016 PARIS 75016 PARIS ». On ne complète que si elle manque.
      siege: x.siege
        ? (x.siege.adresse || [x.siege.code_postal, x.siege.libelle_commune].filter(Boolean).join(' ') || null)
        : null,
      dirigeants: (x.dirigeants ?? []).slice(0, 4).map((p) => ({
        nom: [p.prenoms, p.nom].filter(Boolean).join(' ') || p.denomination || '',
        qualite: p.qualite || null,
      })),
    }));

    return res.status(200).json({
      recherche: q, total: d.total_results ?? entreprises.length, entreprises,
      source: 'API Recherche d\'entreprises — gouv.fr',
    });
  } catch (e) {
    // Échec explicite : sans l'annuaire on ne sait pas identifier, on ne
    // devine pas à la place du collaborateur.
    return res.status(502).json({ erreur: 'annuaire des entreprises indisponible — saisir le SIREN directement', motif: e.message });
  }
}
