// VITIS — POST ou GET /api/marques (envoi 15, 01/12/2026 ; envoi 16 : dessins et modèles par { base: "modeles" })
//
// Marques déposées par les sociétés du groupe (premier rang du classement du
// 30/11 : « marques par société du groupe »). Interface « API PI » de l'INPI,
// compte technique activé le 01/12/2026 (Marques, Brevets, Dessins et modèles).
//
// Source : « Documentation technique pour l'utilisation des API PI », INPI,
// v1.0 du 11/10/2021 :
//   §3.6 jeton XSRF : GET https://api-gateway.inpi.fr/services/uaa/api/authenticate (cookie XSRF-TOKEN)
//   §3.7 connexion : POST /auth/login { username, password, rememberMe } avec
//        en-tête X-XSRF-TOKEN et cookie XSRF-TOKEN ; cookies access_token / refresh_token en retour
//   §5.4 recherche : POST /services/apidiffusion/api/marques/search
//        { collections: ["FR","EU","WO"], query, size (200 au plus), position }
//        SIREN du déposant ou du dernier titulaire : [ApplicantIdentifier=…] (marques FR seulement)
//        nom : [DEPOSANT=…] et [DEPOTIT=…] (déposant, titulaire)
// Identifiants : variables Vercel INPI_USERNAME et INPI_PASSWORD (mot de passe de la
// passerelle, distinct de celui de data.inpi.fr qui sert au RNE).
//
// §6.4 dessins et modèles : POST /services/apidiffusion/api/modeles/search
//        { collections: ["FR","WO"], query, size (100 au plus) } ; mêmes critères ApplicantIdentifier, DEPOSANT, DEPOTIT
//
// §6.3 image d'un dessin ou modèle (envoi 90, 07/12/2026, demande de JFD : « mettre l'image de ce qui est protégé ») :
//        GET /services/apidiffusion/api/modeles/image/FR20140183/001/001/std (exemple de la documentation) =
//        dépôt / numéro du modèle dans le dépôt / numéro de la reproduction / « std » ; réponse : l'image.
//        Ici : GET /api/marques?image=FR20102606-001&vue=1 rend l'image telle que reçue ; &essai=1 rend à la place
//        un compte rendu (adresse appelée, code, type, taille), pour le contrôle du premier essai réel.
//
// Entrée : { siren, denomination, base } — une société par appel ; base = "marques" (défaut) ou "modeles".
// Le format exact de la réponse de recherche est à confirmer au premier essai réel :
// la lecture accepte une liste d'objets à plat ou une liste de { fields: [{ name, value }] }.
// ?brut=1 renvoie en plus le premier résultat tel que reçu, pour ce contrôle.

const GW = 'https://api-gateway.inpi.fr';
let session = null, sessionLe = 0;

function cookiesDe(r) {
  const liste = typeof r.headers.getSetCookie === 'function' ? r.headers.getSetCookie() : String(r.headers.get('set-cookie') || '').split(/,(?=\s*[A-Za-z_]+=)/);
  const o = {};
  liste.forEach((c) => { const m = /^\s*([^=;\s]+)=([^;]*)/.exec(c); if (m && m[2] !== '') o[m[1]] = m[2]; });
  return o;
}

async function connexion(forcer) {
  // envoi 178 (10/12/2026) : le jeton d'accès de la passerelle ne vit que 300 secondes ; la session gardée 20 minutes faisait
  // partir des recherches avec un jeton périmé, que la passerelle refuse par un « 405 Method Not Allowed » au lieu d'un 401.
  // Session gardée 4 minutes au plus, et reconnexion d'office sur 401, 403 ou 405.
  if (!forcer && session && Date.now() - sessionLe < 4 * 60 * 1000) return session;
  const username = process.env.INPI_USERNAME, password = process.env.INPI_PASSWORD;
  if (!username || !password) { const e = new Error('identifiants INPI absents (variables INPI_USERNAME et INPI_PASSWORD)'); e.statut = 503; throw e; }
  const r1 = await fetch(GW + '/services/uaa/api/authenticate', { headers: { Accept: 'application/json, text/plain, */*' } });
  const c1 = cookiesDe(r1);
  const xsrf = c1['XSRF-TOKEN'];
  if (!xsrf) { const e = new Error(`passerelle INPI : jeton XSRF absent (HTTP ${r1.status})`); e.statut = 502; throw e; }
  const r2 = await fetch(GW + '/auth/login', {
    method: 'POST',
    headers: { Accept: 'application/json, text/plain, */*', 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf,
      Cookie: Object.entries(c1).map(([k, v]) => k + '=' + v).join('; ') },
    body: JSON.stringify({ username, password, rememberMe: true }),
  });
  const c2 = { ...c1, ...cookiesDe(r2) };
  if (!r2.ok || !c2.access_token) { const e = new Error(r2.status === 401 || r2.status === 403 ? 'connexion à la passerelle INPI refusée (identifiants ou accès à vérifier)' : `connexion à la passerelle INPI impossible — HTTP ${r2.status}`); e.statut = 502; throw e; }
  if (c2.refresh_token && !c2.session_token) c2.session_token = c2.refresh_token; // §4.1 : « session_token=$refresh_token »
  session = { xsrf: c2['XSRF-TOKEN'] || xsrf, cookie: Object.entries(c2).map(([k, v]) => k + '=' + v).join('; ') };
  sessionLe = Date.now();
  return session;
}

// 01/12 (essai réel) : sans « fields », la réponse ne porte que numéro, marque, statut, déposant et ukey.
const CHAMPS = ['ApplicationNumber', 'Mark', 'MarkCurrentStatusCode', 'DEPOSANT', 'ukey', 'ClassNumber', 'ApplicationDate', 'ExpiryDate', 'ApplicantIdentifier'];
const CHAMPS_DM = ['DesignApplicationNumber', 'DesignApplicationDate', 'DesignTitle', 'DesignReference', 'PublicationDate', 'DEPOSANT', 'ClassNumber', 'ViewNumber', 'ukey', 'ExpiryDate'];
const BASES = {
  marques: { chemin: 'marques', collections: ['FR', 'EU', 'WO'], size: 200, champs: CHAMPS },
  modeles: { chemin: 'modeles', collections: ['FR', 'WO'], size: 100, champs: CHAMPS_DM },
};
async function rechercher(query, avecChamps = true, B = BASES.marques) {
  for (let essai = 0; essai < 2; essai++) {
    const s = await connexion(essai > 0);
    const ctl = new AbortController(); const minuterie = setTimeout(() => ctl.abort(), 40000);
    const r = await fetch(GW + '/services/apidiffusion/api/' + B.chemin + '/search', {
      method: 'POST', signal: ctl.signal,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-XSRF-TOKEN': s.xsrf, Cookie: s.cookie },
      body: JSON.stringify({ collections: B.collections, query, size: B.size, position: 0, ...(avecChamps ? { fields: B.champs } : {}) }),
    }).finally(() => clearTimeout(minuterie));
    if ((r.status === 401 || r.status === 403 || r.status === 405) && essai === 0) { session = null; continue; }   // envoi 178 : 405 = jeton périmé
    if (r.status === 429) { const e = new Error('quota de la passerelle INPI atteint : réessayer dans quelques minutes'); e.statut = 429; throw e; }
    if (r.status === 400 && avecChamps) return rechercher(query, false, B);
    if (!r.ok) { const t = await r.text().catch(() => ''); const e = new Error(`recherche (${B.chemin}) — HTTP ${r.status}${r.redirected ? ' (redirigée vers ' + r.url + ')' : ''}${t ? ' : ' + t.slice(0, 160) : ''}`); e.statut = 502; throw e; }
    return r.json();
  }
}

// mise à plat d'un résultat : objet simple ou { fields: [{ name, value | values }] }
function aPlat(x) {
  if (!x || typeof x !== 'object') return {};
  const o = { ...x };
  if (Array.isArray(x.fields)) x.fields.forEach((f) => { if (f && f.name) o[f.name] = f.value ?? f.values; });
  return o;
}
const v = (o, ...noms) => { for (const n of noms) { const k = Object.keys(o).find((c) => c.toLowerCase() === n.toLowerCase()); if (k && o[k] != null && o[k] !== '') return o[k]; } return null; };
const texte = (x) => (Array.isArray(x) ? x.join(', ') : x == null ? '' : String(x)).replace(/&apos;|&#39;/g, '’').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
// 01/12 (essai réel) : ukey FMARK = marque française, CTMARK = marque de l'Union européenne, TMINT = marque internationale
const OFFICES = { FMARK: 'FR', CTMARK: 'EU', TMINT: 'WO' };
const STATUTS_EN = { 'Registered': 'enregistrée', 'Application withdrawn': 'demande retirée', 'Application refused': 'demande refusée', 'Expired': 'expirée', 'Surrendered': 'renoncée', 'Cancelled': 'annulée', 'Application filed': 'demande déposée', 'Application published': 'demande publiée', 'Registration cancelled': 'enregistrement annulé' };
const EN_VIGUEUR = /enregistr|renouvel|registered|demande publi|demande d[ée]pos/i, ETEINTE = /expir|retir|retrait|renonc|annul|d[ée]ch|rejet|refus|irrecevable|withdrawn|surrender|cancel|refused/i;
const jour = (d) => { const s = String(d || '').replace(/\D/g, ''); return s.length >= 8 ? s.slice(6, 8) + '/' + s.slice(4, 6) + '/' + s.slice(0, 4) : (d ? String(d) : null); };

// envoi 90 : reproduction d'un dessin ou modèle, relayée telle que la passerelle la rend (la page ne peut pas la demander
// elle-même : la passerelle exige la connexion du compte technique de l'étude)
async function image(req, res) {
  const m = /^\s*(FR|WO)?\s*([0-9A-Z]{4,14})\s*[-_\/ ]\s*(\d{1,3})\s*$/i.exec(String(req.query.image || ''));
  const vue = Math.max(1, Math.min(999, parseInt(req.query.vue, 10) || 1));
  if (!m) return res.status(400).json({ erreur: 'identifiant de modèle illisible (attendu : FR20102606-001)' });
  const chemin = (m[1] || 'FR').toUpperCase() + m[2].toUpperCase() + '/' + m[3].padStart(3, '0') + '/' + String(vue).padStart(3, '0') + '/std';
  const url = GW + '/services/apidiffusion/api/modeles/image/' + chemin;
  try {
    let r = null;
    for (let essai = 0; essai < 2; essai++) {
      const s = await connexion(essai > 0);
      const ctl = new AbortController(); const minuterie = setTimeout(() => ctl.abort(), 25000);
      r = await fetch(url, { signal: ctl.signal, headers: { Accept: 'image/png, image/jpeg, image/gif, image/*', 'X-XSRF-TOKEN': s.xsrf, Cookie: s.cookie } }).finally(() => clearTimeout(minuterie));
      if ((r.status === 401 || r.status === 403) && essai === 0) { session = null; continue; }
      break;
    }
    const type = String(r.headers.get('content-type') || ''), octets = r.ok ? Buffer.from(await r.arrayBuffer()) : null;
    if (req.query.essai) return res.status(200).json({ appel: url, code: r.status, type, taille: octets ? octets.length : 0, debut: octets ? octets.subarray(0, 8).toString('hex') : (await r.text().catch(() => '')).slice(0, 200) });
    if (!r.ok || !octets || !octets.length || !/^image\//i.test(type)) return res.status(404).json({ erreur: 'reproduction introuvable à l’INPI', code: r.status });
    res.setHeader('Content-Type', type); res.setHeader('Cache-Control', 'private, max-age=86400');
    return res.status(200).send(octets);
  } catch (e) { return res.status(e.statut || 502).json({ erreur: e.message || 'passerelle INPI injoignable' }); }
}

// envoi 179 (10/12/2026) : SONDE de la passerelle INPI — la recherche répond « 405 POST non pris en charge » même avec une
// connexion neuve : l'INPI a changé quelque chose. On essaie plusieurs formes d'appel et on rend, pour chacune, le code, l'en-tête
// Allow et le début de la réponse (données publiques des marques, aucun identifiant de connexion).
async function sonde(res) {
  res.setHeader('Cache-Control', 'no-store');
  const out = { le: new Date().toISOString(), essais: [] };
  let s;
  try { s = await connexion(true); out.connexion = 'ok'; } catch (e) { out.connexion = e.message; return res.status(200).json(out); }
  const q = '[Mark=LASCOMBES]', corps = JSON.stringify({ collections: ['FR'], query: q, size: 3, position: 0 });
  const H = (json) => ({ Accept: 'application/json', ...(json ? { 'Content-Type': 'application/json' } : {}), 'X-XSRF-TOKEN': s.xsrf, Cookie: s.cookie });
  const essais = [
    ['POST', '/services/apidiffusion/api/marques/search', corps],
    ['GET', '/services/apidiffusion/api/marques/search?collections=FR&query=' + encodeURIComponent(q) + '&size=3&position=0'],
    ['POST', '/services/apidiffusion/api/marques/search/', corps],
    ['POST', '/services/apidiffusion/api/v2/marques/search', corps],
    ['POST', '/services/apidiffusion/api/marques/_search', corps],
    ['OPTIONS', '/services/apidiffusion/api/marques/search'],
    ['GET', '/services/apidiffusion/api/marques/notice/FR4216963'],
    ['GET', '/services/apidiffusion/v3/api-docs'],
    ['GET', '/services/apidiffusion/v2/api-docs'],
  ];
  for (const [m, chemin, b] of essais) {
    try {
      const r = await fetch(GW + chemin, { method: m, headers: H(!!b), body: b, redirect: 'manual', signal: AbortSignal.timeout(20000) });
      const t = await r.text().catch(() => '');
      const x = { methode: m, chemin, code: r.status, allow: r.headers.get('allow'), location: r.headers.get('location'), type: r.headers.get('content-type'), debut: t.slice(0, 400) };
      if (chemin.includes('api-docs') && r.status === 200) { try { const j = JSON.parse(t); x.chemins = Object.entries(j.paths || {}).filter(([k]) => /search|marque|modele/i.test(k)).map(([k, v]) => Object.keys(v).join(',').toUpperCase() + ' ' + k); } catch {} }
      out.essais.push(x);
    } catch (e) { out.essais.push({ methode: m, chemin, erreur: String(e.message || e) }); }
  }
  return res.status(200).json(out);
}

export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') return res.status(405).json({ erreur: 'GET ou POST attendu' });
  if (req.method === 'GET' && req.query && req.query.image) return image(req, res);
  if (req.method === 'GET' && req.query && req.query.sonde) return sonde(res);   // envoi 179
  let corps = req.method === 'GET' ? (req.query || {}) : req.body;   // GET : essai direct (?siren=…&denomination=…&brut=1)
  if (typeof corps === 'string') { try { corps = JSON.parse(corps); } catch { corps = {}; } }
  const siren = String(corps?.siren ?? '').replace(/\D/g, '');
  const nom = String(corps?.denomination ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase()
    .replace(/\b(SAS|SASU|SARL|EURL|SA|SCA|SCEA|SCI|SC|GFA|GFV|EARL|GAEC|SNC|SOCIETE|STE)\b/g, ' ').replace(/[^A-Z0-9]+/g, ' ').trim();
  if (siren.length !== 9 && !nom) return res.status(400).json({ erreur: 'siren ou dénomination requis' });
  const parNom = nom ? '[(DEPOSANT OU DEPOTIT)=(' + nom.split(' ').filter((m) => m.length > 1).join(' ET ') + ')]' : '';
  const query = [siren.length === 9 ? '[ApplicantIdentifier=' + siren + ']' : '', parNom].filter(Boolean).join(' OU ');
  const base = String(corps?.base || 'marques') === 'modeles' ? 'modeles' : 'marques';
  try {
    const d = await rechercher(query, true, BASES[base]);
    const liste = Array.isArray(d) ? d : (d.results || d.result || d.marques || d.content || d.hits || []);
    const total = (d.metadata && (d.metadata.count ?? d.metadata.total)) ?? d.total ?? d.count ?? liste.length;
    if (base === 'modeles') {
      const modeles = liste.map(aPlat).map((o) => {
        // 01/12 (essai réel) : pas de ukey ; l'identifiant est documentId, du type « FR20102606-001 »
        const numero = texte(v(o, 'DesignApplicationNumber')), ukey = texte(v(o, 'ukey')) || texte(o.documentId);
        const office = /^WO/i.test(ukey) || /^WO/i.test(numero) ? 'WO' : 'FR';
        const expire = jour(v(o, 'ExpiryDate'));
        let en_vigueur = null;
        if (expire) { const [j, mo, an] = expire.split('/'); const fin = new Date(+an, +mo - 1, +j); if (!isNaN(fin)) en_vigueur = fin >= new Date(); }
        return { numero, office, ukey, reference: texte(v(o, 'DesignReference')), objet: texte(v(o, 'DesignTitle')) || '—',
          classes: texte(v(o, 'ClassNumber')), deposant: texte(v(o, 'DEPOSANT', 'Deposant')),
          depose_le: jour(v(o, 'DesignApplicationDate')), publie_le: jour(v(o, 'PublicationDate')), expire_le: expire,
          reproductions: texte(v(o, 'ViewNumber')), en_vigueur,
          statut: en_vigueur === true ? 'en vigueur jusqu’au ' + expire : en_vigueur === false ? 'expiré le ' + expire : '' };
      });
      return res.status(200).json({ siren: siren || null, base, recherche: query, total, modeles, tronque: Number(total) > modeles.length,
        brut: req.query?.brut ? (liste[0] ?? d) : undefined, source: 'INPI — base dessins et modèles (FR, WO), interface API PI' });
    }
    const marques = liste.map(aPlat).map((o) => {
      const numero = texte(v(o, 'ApplicationNumber', 'applicationNumber'));
      const ukey = texte(v(o, 'ukey'));
      const office = OFFICES[ukey.split('|')[0]] || texte(v(o, 'office', 'collection')) || '';
      const deposant = texte(v(o, 'DEPOSANT', 'Applicant', 'applicant'));
      const identifiant = texte(v(o, 'ApplicantIdentifier'));
      return {
        numero, office, ukey,
        marque: texte(v(o, 'Mark', 'mark')) || '(marque figurative)',
        classes: texte(v(o, 'ClassNumber', 'classNumber')),
        statut: STATUTS_EN[texte(v(o, 'MarkCurrentStatusCode', 'markCurrentStatusCode', 'status'))] || texte(v(o, 'MarkCurrentStatusCode', 'markCurrentStatusCode', 'status')),
        deposant,
        depose_le: jour(v(o, 'ApplicationDate', 'applicationDate')),
        expire_le: jour(v(o, 'ExpiryDate', 'expiryDate')),
        trouvee_par: siren && identifiant.includes(siren) ? 'SIREN' : 'nom',
        notice: numero && office ? 'https://data.inpi.fr/marques/' + office + numero.replace(/^(FR|EU|WO)/, '') : null,
      };
    }).map((m) => {
      // 01/12 (essai réel) : les marques internationales viennent sans statut ; on se règle alors sur la date d'expiration
      let en_vigueur = ETEINTE.test(m.statut) ? false : EN_VIGUEUR.test(m.statut) ? true : null;
      if (en_vigueur === null && m.expire_le) { const [j, mo, an] = m.expire_le.split('/'); const fin = new Date(+an, +mo - 1, +j);
        if (!isNaN(fin)) { en_vigueur = fin >= new Date(); if (!m.statut) m.statut = en_vigueur ? 'en vigueur jusqu’au ' + m.expire_le : 'expirée le ' + m.expire_le; } }
      return { ...m, en_vigueur };
    });
    return res.status(200).json({
      siren: siren || null, recherche: query, total, marques,
      tronque: Number(total) > marques.length,
      brut: req.query?.brut ? (liste[0] ?? d) : undefined,
      source: 'INPI — base marques (FR, EU, WO), interface API PI',
    });
  } catch (e) {
    const statut = e.statut || (e.name === 'AbortError' ? 504 : 502);
    return res.status(statut).json({ erreur: e.name === 'AbortError' ? 'passerelle INPI : délai dépassé' : e.message });
  }
}
