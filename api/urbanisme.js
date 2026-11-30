// VITIS — POST /api/urbanisme (envoi 12, 30/11/2026)
//
// Branchement d'URBA (premier rang du classement du 30/11 : « branchement URBA,
// RISQUES, REDPAR »). VITIS transmet les parcelles à la porte serveur d'URBA
// (POST /api/urbanisme, ouverte le 09/11 pour MARTEAU), par lots de 40, et rend
// sa réponse telle quelle : document d'urbanisme opposable, zonage, zones
// d'aménagement concerté, informations, servitudes d'utilité publique,
// prescriptions — source Géoportail de l'urbanisme. Côté serveur : URBA ne
// déclare pas d'origine croisée.
//
// Entrée : { parcelles: ["33268000AB0005", …] } — 40 au plus par appel.

const URBA = process.env.VITIS_URBA_URL || 'https://urba-lemon.vercel.app';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let corps = req.body;
  if (typeof corps === 'string') { try { corps = JSON.parse(corps); } catch { corps = {}; } }
  const parcelles = [...new Set((corps?.parcelles ?? []).map((x) => String(x).trim().toUpperCase()).filter(Boolean))].slice(0, 40);
  if (!parcelles.length) return res.status(400).json({ erreur: 'parcelles requises' });
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 55000);
    const r = await fetch(new URL('/api/urbanisme', URBA), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ parcelles }), signal: ctl.signal,
    }).finally(() => clearTimeout(t));
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.erreur || `URBA — HTTP ${r.status}`);
    return res.status(200).json(d);
  } catch (e) {
    return res.status(502).json({ erreur: 'URBA indisponible', motif: e.name === 'AbortError' ? 'délai dépassé' : e.message });
  }
}
