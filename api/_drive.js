// VITIS — api/_drive.js — rangement des pièces dans le Drive PAR LE SERVEUR (envoi 188, 13/12/2026)
//
// Arbitrages de JFD du 13/12/2026 (vocal, ~18 h, puis PC, 21 h 30-22 h 04) : les testeurs de FIDAL Test ne doivent plus
// cliquer sur « Connecter le Drive ». Le serveur Vercel de VITIS sert de TAMPON : la pièce déposée dans VITIS lui est
// envoyée, et c'est lui qui la verse dans le Drive de JFD (dossier « FIDAL VITIS »).
//   - Compte de service écarté : un compte de service n'a pas d'espace de stockage et ne peut pas déposer de fichier dans un
//     Drive personnel ; les Drive partagés ne sont pas ouverts au compte de JFD (création impossible, constaté le 13/12).
//   - Client « FIDAL - Apps » écarté : il est en mode « Test », l'autorisation durable y expire au bout de 7 jours.
//   - RETENU : un projet Google à part, « FIDAL VITIS », publié, qui ne demande QUE le droit « fichiers créés par
//     l'application » (drive.file, droit non sensible : pas de validation Google). JFD donne son accord UNE fois ;
//     le serveur garde l'autorisation durable, chiffrée, dans la base Neon (table vitis_drive).
//
// Variable du projet Vercel vitis :
//   VITIS_DRIVE_CLIENT — contenu du fichier JSON du client OAuth (type « Application Web ») du projet « FIDAL VITIS »,
//                        tel que Google le télécharge ({"web":{"client_id":…,"client_secret":…}}). Sensible.
//   VITIS_DRIVE_TITULAIRE (facultatif) — compte Google admis à donner l'accord ; à défaut jean-francois.dumetz@fidal.notaires.fr
//
// Adresses (toutes sur /api/entreprises, pour ne pas dépasser les 12 fonctions de l'offre Vercel gratuite) :
//   GET  ?drive=accord              → écran d'accord Google (ouvert par JFD une fois ; sans connexion CARNET)
//   GET  ?drive=retour&code&state   → retour de Google : autorisation gardée, dossier « FIDAL VITIS » créé (sans CARNET)
//   GET  ?drive=etat                → { branche, racine, titulaire, le } (connexion CARNET)
//   POST ?drive=ouvrir   {siren, dossier, famille, nom, mime, taille, empreinte?} → { session, dossier, famille_id } ou { deja, id, nom } (CARNET)
//   POST ?drive=morceau&session=…&debut=…&total=…   corps binaire (≤ 3 Mio) → { fini, id?, nom?, recu } (CARNET)
//   GET  ?drive=piece&id=…&debut=…  → morceau de 3 Mio au plus d'une pièce, en-têtes X-Total et X-Suite (CARNET)
//
// Le serveur ne voit QUE les fichiers qu'il a lui-même créés (droit drive.file) : rien d'autre du Drive de JFD.

import { createCipheriv, createDecipheriv, createHmac, createHash, randomBytes, timingSafeEqual } from 'node:crypto';

const ADRESSE = 'https://vitis-pi.vercel.app/api/entreprises';
const RETOUR = ADRESSE + '?drive=retour';
const PORTEE = 'openid email https://www.googleapis.com/auth/drive.file';
const RACINE_NOM = 'FIDAL VITIS';
const MORCEAU = 3 * 1024 * 1024;                     // multiple de 256 Kio, sous la limite de 4,5 Mo des fonctions Vercel
const TITULAIRE = () => String(process.env.VITIS_DRIVE_TITULAIRE || 'jean-francois.dumetz@fidal.notaires.fr').toLowerCase().trim();

function client() {
  let j = null; try { j = JSON.parse(String(process.env.VITIS_DRIVE_CLIENT || '')); } catch { j = null; }
  const c = j && (j.web || j.installed || j);
  if (!c || !c.client_id || !c.client_secret) { const e = new Error('Drive non branché : variable VITIS_DRIVE_CLIENT absente ou illisible sur le projet vitis'); e.code = 'SANS_CLIENT'; throw e; }
  return { id: c.client_id, secret: c.client_secret };
}
const cleChiffre = (secret) => createHash('sha256').update('vitis-drive|' + secret).digest();
function chiffrer(texte, secret) {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', cleChiffre(secret), iv);
  const x = Buffer.concat([c.update(String(texte), 'utf8'), c.final()]);
  return [iv.toString('base64'), c.getAuthTag().toString('base64'), x.toString('base64')].join('.');
}
function dechiffrer(t, secret) {
  const [iv, tag, x] = String(t).split('.').map((s) => Buffer.from(s, 'base64'));
  const d = createDecipheriv('aes-256-gcm', cleChiffre(secret), iv); d.setAuthTag(tag);
  return Buffer.concat([d.update(x), d.final()]).toString('utf8');
}
function etatSigne(secret) {
  const t = String(Date.now()), n = randomBytes(9).toString('base64url');
  return t + '.' + n + '.' + createHmac('sha256', secret).update(t + '.' + n).digest('base64url');
}
function etatValide(s, secret) {
  const [t, n, sig] = String(s || '').split('.');
  if (!t || !n || !sig || Date.now() - Number(t) > 15 * 60 * 1000) return false;
  const a = Buffer.from(createHmac('sha256', secret).update(t + '.' + n).digest('base64url')), b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

let _table = false;
async function table(sql) {
  if (_table) return;
  await sql`CREATE TABLE IF NOT EXISTS vitis_drive (cle text PRIMARY KEY, valeur text NOT NULL, le timestamptz NOT NULL DEFAULT now())`;
  _table = true;
}
async function lire(sql, cle) { await table(sql); const r = await sql`SELECT valeur, le FROM vitis_drive WHERE cle = ${cle}`; return r[0] || null; }
async function ecrire(sql, cle, valeur) {
  await table(sql);
  await sql`INSERT INTO vitis_drive (cle, valeur, le) VALUES (${cle}, ${valeur}, now()) ON CONFLICT (cle) DO UPDATE SET valeur = EXCLUDED.valeur, le = now()`;
}

let _jeton = null;   // { valeur, fin } — jeton d'accès gardé en mémoire de l'instance (une heure)
async function jetonAcces(sql) {
  if (_jeton && Date.now() < _jeton.fin) return _jeton.valeur;
  const c = client(), r0 = await lire(sql, 'autorisation');
  if (!r0) { const e = new Error("Drive non branché : l'accord de JFD n'a pas encore été donné (ouvrir " + ADRESSE + '?drive=accord)'); e.code = 'SANS_ACCORD'; throw e; }
  const rafraichir = dechiffrer(r0.valeur, c.secret);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ client_id: c.id, client_secret: c.secret, refresh_token: rafraichir, grant_type: 'refresh_token' }), signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) {
    const e = new Error('Drive : autorisation refusée par Google (' + (j.error || r.status) + ") — l'accord est à redonner (" + ADRESSE + '?drive=accord)');
    e.code = j.error === 'invalid_grant' ? 'SANS_ACCORD' : 'GOOGLE'; throw e;
  }
  _jeton = { valeur: j.access_token, fin: Date.now() + (Number(j.expires_in || 3600) - 120) * 1000 };
  return _jeton.valeur;
}
async function g(sql, url, o = {}) {
  const r = await fetch(url, Object.assign({}, o, { headers: Object.assign({ Authorization: 'Bearer ' + await jetonAcces(sql) }, o.headers || {}), signal: AbortSignal.timeout(25000) }));
  if (r.status === 401) _jeton = null;
  return r;
}
async function gJson(sql, url, o) {
  const r = await g(sql, url, o), j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error('Drive : ' + ((j.error && j.error.message) || 'HTTP ' + r.status)); e.code = 'GOOGLE'; throw e; }
  return j;
}
const echapQ = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
async function dossierSous(sql, nom, parent) {
  const q = "name = '" + echapQ(nom) + "' and '" + echapQ(parent) + "' in parents and mimeType = 'application/vnd.google-apps.folder' and trashed = false";
  const j = await gJson(sql, 'https://www.googleapis.com/drive/v3/files?pageSize=2&fields=files(id)&q=' + encodeURIComponent(q));
  if (j.files && j.files[0]) return j.files[0].id;
  const c = await gJson(sql, 'https://www.googleapis.com/drive/v3/files?fields=id', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: nom, parents: [parent], mimeType: 'application/vnd.google-apps.folder' }) });
  return c.id;
}
async function racine(sql) {
  const r = await lire(sql, 'racine');
  if (r) {   // dossier encore là ? (s'il a été mis à la corbeille, on en recrée un)
    const x = await g(sql, 'https://www.googleapis.com/drive/v3/files/' + encodeURIComponent(r.valeur) + '?fields=id,trashed');
    const j = await x.json().catch(() => ({}));
    if (x.ok && !j.trashed) return r.valeur;
  }
  const c = await gJson(sql, 'https://www.googleapis.com/drive/v3/files?fields=id', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: RACINE_NOM, mimeType: 'application/vnd.google-apps.folder' }) });
  await ecrire(sql, 'racine', c.id);
  return c.id;
}

const page = (titre, texte, ok) => '<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>VITIS — ' + titre + '</title>'
  + '<style>body{font-family:"Segoe UI",system-ui,sans-serif;background:#0B1F3A;color:#fff;display:grid;place-items:center;min-height:100vh;margin:0}'
  + 'main{max-width:520px;padding:32px;border-radius:14px;background:#13294B;border-top:4px solid ' + (ok ? '#E3CC7A' : '#C0392B') + '}h1{font-family:Georgia,serif;font-weight:normal;margin:0 0 12px}p{line-height:1.5;color:#dfe6f0}</style></head>'
  + '<body><main><h1>' + titre + '</h1><p>' + texte + '</p></main></body></html>';

// ————— sans connexion CARNET : l'accord de JFD et le retour de Google —————
export async function driveSansConnexion(req, res, sql) {
  const quoi = String(req.query.drive || '');
  let c; try { c = client(); } catch (e) { return res.status(503).send(page('Drive non branché', e.message, false)); }
  if (quoi === 'accord') {
    const u = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    u.search = new URLSearchParams({ client_id: c.id, redirect_uri: RETOUR, response_type: 'code', scope: PORTEE, access_type: 'offline',
      prompt: 'consent', include_granted_scopes: 'false', login_hint: TITULAIRE(), state: etatSigne(c.secret) }).toString();
    res.setHeader('Cache-Control', 'no-store');
    return res.redirect(302, u.toString());
  }
  // quoi === 'retour'
  res.setHeader('Cache-Control', 'no-store');
  if (req.query.error) return res.status(400).send(page('Accord non donné', 'Google a répondu « ' + String(req.query.error).replace(/[<>&"]/g, '') + ' ». Rien n’a été enregistré.', false));
  if (!etatValide(req.query.state, c.secret)) return res.status(400).send(page('Lien périmé', 'Ce retour de Google n’est plus valable. Rouvrez l’adresse de l’accord.', false));
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ code: String(req.query.code || ''), client_id: c.id, client_secret: c.secret, redirect_uri: RETOUR, grant_type: 'authorization_code' }), signal: AbortSignal.timeout(10000) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.refresh_token) return res.status(400).send(page('Accord incomplet', 'Google n’a pas rendu d’autorisation durable (' + String(j.error || r.status).replace(/[<>&"]/g, '') + '). Rouvrez l’adresse de l’accord.', false));
  let courriel = '';
  try { courriel = String(JSON.parse(Buffer.from(String(j.id_token || '').split('.')[1] || '', 'base64url').toString('utf8')).email || '').toLowerCase(); } catch { courriel = ''; }
  if (courriel !== TITULAIRE()) return res.status(403).send(page('Compte non admis', 'Seul le compte ' + TITULAIRE() + ' peut brancher le Drive de VITIS (compte présenté : ' + (courriel || 'inconnu').replace(/[<>&"]/g, '') + '). Rien n’a été enregistré.', false));
  await ecrire(sql, 'autorisation', chiffrer(j.refresh_token, c.secret));
  await ecrire(sql, 'titulaire', courriel);
  _jeton = { valeur: j.access_token, fin: Date.now() + (Number(j.expires_in || 3600) - 120) * 1000 };
  let lien = '';
  try { const id = await racine(sql); lien = ' Les pièces seront rangées dans le dossier <a style="color:#E3CC7A" href="https://drive.google.com/drive/folders/' + id + '">« ' + RACINE_NOM + ' »</a> de votre Drive.'; }
  catch (e) { lien = ' Attention : le dossier « ' + RACINE_NOM + ' » n’a pas pu être créé (' + String(e.message).replace(/[<>&"]/g, '') + ') ; il le sera au premier dépôt.'; }
  return res.status(200).send(page('Drive de VITIS branché', 'Accord enregistré pour ' + courriel + '.' + lien + ' Vous pouvez fermer cette page.', true));
}

// ————— avec connexion CARNET —————
function corpsBinaire(req) {
  if (Buffer.isBuffer(req.body)) return Promise.resolve(req.body);
  if (req.body instanceof Uint8Array) return Promise.resolve(Buffer.from(req.body));
  return new Promise((ok, ko) => { const m = []; let n = 0;
    req.on('data', (d) => { n += d.length; if (n > MORCEAU + 1024) { ko(new Error('morceau trop grand')); req.destroy(); } else m.push(d); });
    req.on('end', () => ok(Buffer.concat(m))); req.on('error', ko); });
}
const sessionValide = (s) => /^https:\/\/(www\.)?googleapis\.com\/upload\/drive\/v3\/files\?/.test(String(s || ''));

export async function driveConnecte(req, res, sql) {
  const quoi = String(req.query.drive || '');
  try {
    if (quoi === 'etat') {
      let branche = false, titulaire = null, le = null, idRacine = null;
      try { client(); const a = await lire(sql, 'autorisation'); if (a) { branche = true; le = a.le; const t = await lire(sql, 'titulaire'); titulaire = t && t.valeur; const r = await lire(sql, 'racine'); idRacine = r && r.valeur; } } catch { branche = false; }
      return res.status(200).json({ branche, titulaire, le, racine: idRacine });
    }
    if (quoi === 'ouvrir' && req.method === 'POST') {
      let c = req.body; if (typeof c === 'string') { try { c = JSON.parse(c); } catch { c = {}; } } c = c || {};
      const nomDossier = String(c.dossier || '').slice(0, 160), famille = String(c.famille || '').slice(0, 120), nom = String(c.nom || '').slice(0, 200);
      const taille = Number(c.taille), mime = String(c.mime || 'application/octet-stream').slice(0, 100);
      if (!nomDossier || !famille || !nom || !(taille > 0)) return res.status(400).json({ erreur: 'dossier, famille, nom et taille requis' });
      const idRacine = await racine(sql), idDossier = await dossierSous(sql, nomDossier, idRacine), idFamille = await dossierSous(sql, famille, idDossier);
      /* 14/12/2026 (JFD « ok ») — PAS DE DOUBLON : une pièce IDENTIQUE déjà rangée dans la famille (même empreinte SHA-256,
         gardée dans les propriétés du fichier ; à défaut, pour les pièces versées avant, même nom et même taille) n'est pas
         versée de nouveau : réponse { deja: true }. Une pièce DIFFÉRENTE qui prendrait un nom déjà pris reçoit « _2 », « _3 »…
         avant l'extension : rien n'est écrasé. */
      const empreinte = /^[0-9a-f]{64}$/.test(String(c.empreinte || '')) ? String(c.empreinte) : '';
      const q = "'" + echapQ(idFamille) + "' in parents and trashed = false";
      const lst = await gJson(sql, 'https://www.googleapis.com/drive/v3/files?pageSize=1000&fields=files(id,name,size,appProperties)&q=' + encodeURIComponent(q));
      const deja = (lst.files || []).find((x) => {
        const e = x.appProperties && x.appProperties.sha256;
        return e ? (empreinte && e === empreinte) : (x.name === nom && Number(x.size) === taille);
      });
      if (deja) return res.status(200).json({ deja: true, id: deja.id, nom: deja.name, dossier: idDossier, famille_id: idFamille });
      const pris = new Set((lst.files || []).map((x) => x.name));
      let nomFinal = nom;
      if (pris.has(nomFinal)) {
        const m = /^(.*?)(\.[^.]{1,6})?$/.exec(nom), base = m[1], ext = m[2] || '';
        for (let i = 2; i < 1000 && pris.has(nomFinal); i++) nomFinal = base + '_' + i + ext;
      }
      const meta = { name: nomFinal, parents: [idFamille], mimeType: mime };
      if (empreinte) meta.appProperties = { sha256: empreinte };
      const r = await g(sql, 'https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name', { method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Type': mime, 'X-Upload-Content-Length': String(taille) },
        body: JSON.stringify(meta) });
      const session = r.headers.get('location');
      if (!r.ok || !session) { const j = await r.json().catch(() => ({})); throw Object.assign(new Error('Drive : ' + ((j.error && j.error.message) || 'HTTP ' + r.status)), { code: 'GOOGLE' }); }
      return res.status(200).json({ session, dossier: idDossier, famille_id: idFamille, morceau: MORCEAU });
    }
    if (quoi === 'morceau' && req.method === 'POST') {
      const session = String(req.query.session || ''), debut = Number(req.query.debut), total = Number(req.query.total);
      if (!sessionValide(session) || !(debut >= 0) || !(total > 0)) return res.status(400).json({ erreur: 'session, debut et total requis' });
      const corps = await corpsBinaire(req);
      if (!corps.length || debut + corps.length > total) return res.status(400).json({ erreur: 'morceau vide ou trop long' });
      const fin = debut + corps.length - 1;
      const r = await fetch(session, { method: 'PUT', headers: { 'Content-Length': String(corps.length), 'Content-Range': 'bytes ' + debut + '-' + fin + '/' + total }, body: corps, signal: AbortSignal.timeout(25000) });
      if (r.status === 308) { const rg = /bytes=0-(\d+)/.exec(r.headers.get('range') || ''); return res.status(200).json({ fini: false, recu: rg ? Number(rg[1]) + 1 : 0 }); }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.id) return res.status(502).json({ erreur: 'Drive : ' + ((j.error && j.error.message) || 'HTTP ' + r.status) });
      return res.status(200).json({ fini: true, id: j.id, nom: j.name, recu: total });
    }
    if (quoi === 'piece') {
      const id = String(req.query.id || ''), debut = Math.max(0, Number(req.query.debut) || 0);
      if (!/^[\w-]{10,120}$/.test(id)) return res.status(400).json({ erreur: 'id requis' });
      const r = await g(sql, 'https://www.googleapis.com/drive/v3/files/' + id + '?alt=media', { headers: { Range: 'bytes=' + debut + '-' + (debut + MORCEAU - 1) } });
      if (!r.ok) { const j = await r.json().catch(() => ({})); return res.status(r.status === 404 ? 404 : 502).json({ erreur: 'Drive : ' + ((j.error && j.error.message) || 'HTTP ' + r.status) }); }
      const b = Buffer.from(await r.arrayBuffer());
      const cr = /\/(\d+)$/.exec(r.headers.get('content-range') || ''), total = cr ? Number(cr[1]) : debut + b.length;
      res.setHeader('Content-Type', 'application/octet-stream'); res.setHeader('X-Total', String(total)); res.setHeader('X-Suite', debut + b.length < total ? String(debut + b.length) : '');
      res.setHeader('Cache-Control', 'no-store');
      return res.status(200).send(b);
    }
    return res.status(400).json({ erreur: 'drive : action inconnue' });
  } catch (e) {
    const code = e.code === 'SANS_CLIENT' || e.code === 'SANS_ACCORD' ? 503 : 502;
    return res.status(code).json({ erreur: e.message || String(e), branche: !(e.code === 'SANS_CLIENT' || e.code === 'SANS_ACCORD') });
  }
}
