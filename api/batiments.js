// VITIS — POST /api/batiments (envoi 8, 30/11/2026)
//
// Branchement de TRAVAUX (premier rang du classement du 30/11 : « bâtiments via
// TRAVAUX »). VITIS ne refait pas le travail : il transmet les parcelles à la
// porte serveur de TRAVAUX (POST /api/autorisations, ouverte le 09/11 pour
// MARTEAU), par lots de 20, et rend sa réponse telle quelle. Côté serveur pour
// ne pas dépendre de la politique d'origine croisée de TRAVAUX.
//
// Entrée : { parcelles: ["33268000AB0005", …] } — 20 au plus par appel.
// Sortie : celle de TRAVAUX : { interroge_le, source, parcelles: { "<code>": { statut, autorisations, emprises, … } } }

const TRAVAUX = process.env.VITIS_TRAVAUX_URL || 'https://travaux-two.vercel.app';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ erreur: 'POST attendu' });
  let corps = req.body;
  if (typeof corps === 'string') { try { corps = JSON.parse(corps); } catch { corps = {}; } }
  const parcelles = [...new Set((corps?.parcelles ?? []).map((x) => String(x).trim().toUpperCase()).filter(Boolean))].slice(0, 20);
  if (!parcelles.length) return res.status(400).json({ erreur: 'parcelles requises' });
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 55000);
    const r = await fetch(new URL('/api/autorisations', TRAVAUX), {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ parcelles }), signal: ctl.signal,
    }).finally(() => clearTimeout(t));
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.erreur || `TRAVAUX — HTTP ${r.status}`);
    return res.status(200).json(d);
  } catch (e) {
    return res.status(502).json({ erreur: 'TRAVAUX indisponible', motif: e.name === 'AbortError' ? 'délai dépassé' : e.message });
  }
}
