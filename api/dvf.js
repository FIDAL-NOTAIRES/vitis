// VITIS — POST /api/dvf { commune: "33268", parcelles: ["33268000AB0133", …] } (envoi 30, 01/12/2026)
//
// Second rang du classement du 30/11 : « DVF ». Ventes enregistrées par la DGFiP (demandes de valeurs foncières),
// jeu « DVF géolocalisées » d'Etalab (data.gouv.fr, Licence ouverte 2.0), fenêtre glissante de cinq ans :
// juillet 2021 à juin 2026 au 01/12/2026 (fichiers par année, requêtables par l'API tabulaire de data.gouv.fr
// depuis le 18/11/2026). Une commune par appel.
//
// Rend, regroupées par mutation, seulement :
//   - les mutations qui portent sur une parcelle de la société (historique) ;
//   - les mutations qui comprennent au moins une parcelle en nature de vigne (comparables).
// Les données ne comportent aucun nom ; les conditions d'utilisation de la DGFiP interdisent la réidentification
// des personnes et l'indexation par les moteurs de recherche (VITIS est un outil interne, non indexé).
//
// Source 1 : API tabulaire (https://tabular-api.data.gouv.fr/api/resources/<rid>/data/?code_commune__exact=…).
// Source 2, si la première échoue pour une année : fichier par commune de l'arborescence geo-dvf
// (https://files.data.gouv.fr/geo-dvf/latest/csv/<année>/communes/<dép>/<commune>.csv).

const TABULAIRE = 'https://tabular-api.data.gouv.fr/api/resources/';
const FICHIERS = 'https://files.data.gouv.fr/geo-dvf/latest/csv/';
// identifiants de ressources relevés sur la page du jeu de données le 01/12/2026
const ANNEES = [
  { annee: '2021', rid: '57ec266f-be5f-4daf-a9ce-b3af60391708', libelle: '2021 (2nd semestre)' },
  { annee: '2022', rid: '8e32f824-9382-40b3-b0f5-3997aa4c4351', libelle: '2022' },
  { annee: '2023', rid: 'c7cc1608-2e27-4754-8f59-54391ef363c6', libelle: '2023' },
  { annee: '2024', rid: 'e7421d40-c719-459c-a942-38d3a0a23fdf', libelle: '2024' },
  { annee: '2025', rid: 'b3a0c6d2-2a5a-45a3-81a8-9e860caf5e14', libelle: '2025' },
  { annee: '2026', rid: '4fa87df4-ac08-447f-8460-2daed16c2cfb', libelle: '2026 (1er semestre)' },
];
const PAGE = 200, PAGES_MAX = 40;

const attendre = (ms) => new Promise((r) => setTimeout(r, ms));
async function lireJson(url, essais = 3) {
  for (let i = 0; ; i++) {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(url, { headers: { Accept: 'application/json' }, signal: ctl.signal });
      if (r.status === 429 || r.status >= 500) throw new Error('HTTP ' + r.status);
      if (!r.ok) { const e = new Error('HTTP ' + r.status); e.definitif = true; throw e; }
      return await r.json();
    } catch (e) {
      if (e.definitif || i + 1 >= essais) throw e;
      await attendre(600 * (i + 1));
    } finally { clearTimeout(t); }
  }
}

async function parTabulaire(rid, commune) {
  const lignes = [];
  let url = `${TABULAIRE}${rid}/data/?code_commune__exact=${encodeURIComponent(commune)}&page_size=${PAGE}`;
  for (let n = 0; url && n < PAGES_MAX; n++) {
    const d = await lireJson(url);
    (d.data || []).forEach((x) => lignes.push(x));
    url = d.links && d.links.next ? d.links.next : null;
  }
  return lignes;
}

// lecteur CSV minimal (virgule, guillemets doubles)
function csv(texte) {
  const lignes = []; let champ = '', ligne = [], q = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (q) { if (c === '"') { if (texte[i + 1] === '"') { champ += '"'; i++; } else q = false; } else champ += c; }
    else if (c === '"') q = true;
    else if (c === ',') { ligne.push(champ); champ = ''; }
    else if (c === '\n') { ligne.push(champ); lignes.push(ligne); ligne = []; champ = ''; }
    else if (c !== '\r') champ += c;
  }
  if (champ || ligne.length) { ligne.push(champ); lignes.push(ligne); }
  const [tete, ...corps] = lignes;
  return corps.filter((l) => l.length > 1).map((l) => Object.fromEntries(tete.map((k, i) => [k, l[i]])));
}
async function parFichier(annee, commune) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 25000);
  try {
    const r = await fetch(`${FICHIERS}${annee}/communes/${commune.slice(0, commune.startsWith('97') ? 3 : 2)}/${commune}.csv`, { signal: ctl.signal });
    if (r.status === 404) return [];
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return csv(await r.text());
  } finally { clearTimeout(t); }
}

const nombre = (v) => { if (v == null || v === '') return null; const n = Number(String(v).replace(',', '.')); return Number.isFinite(n) ? n : null; };
const texte = (v) => (v == null ? '' : String(v).trim());
const estVigne = (x) => /^VI$/i.test(texte(x.code_nature_culture)) || /vigne/i.test(texte(x.nature_culture));

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let corps = req.body;
  if (typeof corps === 'string') { try { corps = JSON.parse(corps); } catch { corps = {}; } }
  const commune = texte(corps?.commune).toUpperCase();
  if (!/^(\d{5}|2[AB]\d{3})$/.test(commune)) return res.status(400).json({ erreur: 'commune (code INSEE) requise' });
  const detenues = new Set((corps?.parcelles ?? []).map((x) => texte(x).toUpperCase()).filter(Boolean));

  const annees = [], erreurs = [], lignes = [];
  await Promise.all(ANNEES.map(async (a) => {
    let l = null, source = 'API tabulaire', motif = null;
    try {
      l = await parTabulaire(a.rid, commune);
      if (!l.length && commune.startsWith('0')) l = await parTabulaire(a.rid, commune.replace(/^0/, ''));
    } catch (e) { motif = e.message; }
    if (l == null) {
      try { l = await parFichier(a.annee, commune); source = 'fichier par commune'; }
      catch (e) { erreurs.push(`${a.libelle} : ${motif || '?'} ; fichier : ${e.name === 'AbortError' ? 'délai dépassé' : e.message}`); }
    }
    if (l) { annees.push({ annee: a.annee, libelle: a.libelle, source, lignes: l.length }); l.forEach((x) => lignes.push(x)); }
  }));

  // regroupement par mutation ; une parcelle peut apparaître sur plusieurs lignes (une par local) : dédoublonnée
  const muts = new Map();
  lignes.forEach((x) => {
    const id = texte(x.id_mutation) || [texte(x.date_mutation), texte(x.numero_disposition), texte(x.valeur_fonciere)].join('|');
    const m = muts.get(id) || { id, date: texte(x.date_mutation).slice(0, 10), nature: texte(x.nature_mutation), valeur: null, dispositions: new Set(), parcelles: new Map(), locaux: [] };
    const v = nombre(x.valeur_fonciere), disp = texte(x.numero_disposition) || '1';
    if (v != null && !m.dispositions.has(disp)) { m.valeur = (m.valeur || 0) + v; m.dispositions.add(disp); }
    const ref = texte(x.id_parcelle).toUpperCase(), ancien = texte(x.ancien_id_parcelle).toUpperCase();
    if (ref) {
      const cle = ref + '|' + texte(x.code_nature_culture) + '|' + texte(x.code_nature_culture_speciale) + '|' + texte(x.surface_terrain);
      if (!m.parcelles.has(cle)) m.parcelles.set(cle, { ref, ancien: ancien || null, culture: texte(x.code_nature_culture), libelle: texte(x.nature_culture),
        speciale: texte(x.nature_culture_speciale) || null, m2: nombre(x.surface_terrain) || 0, vigne: estVigne(x) });
    }
    if (texte(x.type_local)) m.locaux.push({ type: texte(x.type_local), m2: nombre(x.surface_reelle_bati) || 0, ref });
    muts.set(id, m);
  });
  const mutations = [];
  muts.forEach((m) => {
    const p = [...m.parcelles.values()];
    const concerne = [...new Set(p.filter((x) => detenues.has(x.ref) || (x.ancien && detenues.has(x.ancien))).map((x) => detenues.has(x.ref) ? x.ref : x.ancien))];
    if (!concerne.length && !p.some((x) => x.vigne)) return;
    const locaux = []; const vus = new Set();
    m.locaux.forEach((l) => { const k = l.ref + l.type + l.m2; if (!vus.has(k)) { vus.add(k); locaux.push({ type: l.type, m2: l.m2 }); } });
    mutations.push({ id: m.id, date: m.date, nature: m.nature, valeur: m.valeur, dispositions: m.dispositions.size, parcelles: p, locaux, concerne });
  });
  mutations.sort((a, b) => b.date.localeCompare(a.date));
  annees.sort((a, b) => a.annee.localeCompare(b.annee));
  return res.status(annees.length ? 200 : 502).json({ commune, annees, erreurs, mutations, ...(annees.length ? {} : { erreur: 'DVF indisponible' }) });
}
