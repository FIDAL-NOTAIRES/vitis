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
//
// Source : documentation technique INPI « Accéder aux actes » v3.0 (mai 2024) et
// « Accéder aux comptes annuels » v4 (mai 2024) : connexion POST /api/sso/login
// (adresse et mot de passe du compte), jeton en « Authorization: Bearer » ;
// GET /api/companies/{siren}/attachments ; GET /api/actes/{id}/download ;
// GET /api/bilans/{id}/download. Quota INPI : 10 000 appels par jour.
// Identifiants : variables Vercel RNE_USERNAME et RNE_PASSWORD (jamais dans le code).
// Les documents marqués « deleted » sont écartés, comme l'exige la licence.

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

const jour = (d) => (/^\d{4}-\d{2}-\d{2}/.test(String(d || '')) ? String(d).slice(0, 10) : null);
const TYPES_BILAN = { C: 'complets', S: 'simplifiés', K: 'consolidés', B: 'banque', A: 'assurance', AC: 'agricoles complets', AS: 'agricoles simplifiés' };

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ erreur: 'GET attendu' });
  const q = req.query || {};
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
      return res.status(200).json({
        siren: s, fiche_lue: true, rubriques_beneficiaires: trouves,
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
