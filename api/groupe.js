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

export default async function handler(req, res) {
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
