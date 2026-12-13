// VITIS — api/_acces.js — vérification de la personne côté serveur (envoi 87, 07/12/2026 ; repris de FUSION, lot 5 de CARNET du 26/11/2026)
//
// Jusqu'ici le voile de CARNET ne protégeait que l'ÉCRAN : quiconque connaissait l'adresse d'une fonction du serveur
// pouvait l'appeler sans être connecté. Désormais la page joint à chaque appel la connexion de la personne
// (en-tête X-Carnet-Jeton, celle que le voile garde sur le poste) et la fonction demande à CARNET, de serveur à serveur,
// qui est cette personne et quels outils lui sont ouverts (action « p_moi », la même que celle du voile).
//
// Aucun secret partagé, aucune variable nouvelle : seul CARNET sait lire une connexion.
//   CARNET_URL (facultatif) — adresse de CARNET ; à défaut https://carnet-ivory.vercel.app
//
// Réponse de CARNET gardée cinq minutes en mémoire : un droit retiré dans CARNET cesse donc de jouer au plus tard
// cinq minutes après. Si CARNET ne répond pas, la dernière réponse connue de cette connexion est reprise
// (la connexion elle-même expire au bout de dix heures) ; s'il n'y en a pas, l'appel est refusé : dans le doute, on n'ouvre pas.
//
// Le fichier commence par un tiret bas : Vercel n'en fait pas une adresse publique.

const CARNET = String(process.env.CARNET_URL || "https://carnet-ivory.vercel.app").replace(/\/+$/, "").replace(/\/api\/carnet$/, "") + "/api/carnet";
const FRAIS_MS = 5 * 60 * 1000;     // durée pendant laquelle une réponse de CARNET est reprise sans le réinterroger
const DELAI_MS = 8000;              // attente maximale de CARNET
const MEMOIRE_MAX = 300;
const memoire = new Map();          // connexion → { le, acces, provisoire, personne }

/* 13/12/2026 — CLÉ D'ESSAI DU ROBOT DE MORNING (JFD « ok », à la place d'un compte CARNET qui aurait figuré dans l'annuaire).
   Chaque jour ouvré, MORNING rejoue l'exemple de la tuile Découvrir pour vérifier qu'un vrai résultat sort. Il ne se connecte
   pas à CARNET : il présente l'en-tête X-Essai-Cle, comparé à temps constant à la variable ESSAI_CLE du projet (32 signes au
   moins ; absente ou trop courte = clé refusée). La clé n'ouvre QU'UNE lecture, décrite dans ESSAI_PERMIS ci-dessous ; toute
   autre fonction, toute autre méthode ou tout autre paramètre exige la connexion CARNET habituelle. */
import { timingSafeEqual, createHash } from "node:crypto";
const empreinteEssai = (t) => createHash("sha256").update(String(t)).digest();
export function cleEssaiValide(req) {
  const attendu = String(process.env.ESSAI_CLE || ""), donne = String((req.headers && req.headers["x-essai-cle"]) || "");
  if (attendu.length < 32 || !donne) return false;
  if (!timingSafeEqual(empreinteEssai(attendu), empreinteEssai(donne))) return false;
  let u; try { u = new URL(String(req.url || "/"), "http://x"); } catch { return false; }
  const cles = [...u.searchParams.keys()];
  return ESSAI_PERMIS.some((p) => p.methode === req.method && u.pathname === p.chemin && cles.every((k) => p.params.includes(k)));
}
const PERSONNE_ESSAI = { prenom: "Robot", nom: "d'essai (MORNING)" };
const ESSAI_PERMIS = [{ methode: "GET", chemin: "/api/entreprises", params: ["q"] }];   // recherche de société seule (« LASCOMBES »)


const refus = (code, message, expire) => ({ ok: false, code, message, expire: !!expire });

async function interrogerCarnet(jeton) {
  let r;
  try {
    r = await fetch(CARNET, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "p_moi", jeton }), signal: AbortSignal.timeout(DELAI_MS) });
  } catch { return { muet: true }; }
  if (r.status >= 500) return { muet: true };
  const d = await r.json().catch(() => null);
  // lot 10 de CARNET (08/12/2026) : hors plage, CARNET répond 423 avec l'écran de fermeture ; ce n'est pas une connexion expirée
  if (r.status === 423) return { ferme: (d && d.ferme) || {}, message: (d && d.erreur) || "L'étude est fermée." };
  if (!r.ok) return { refuse: true };
  if (!d || typeof d !== "object") return { muet: true };
  return { le: Date.now(), fin: d.plage && d.plage.fin ? Number(d.plage.fin) : 0, acces: d.acces && typeof d.acces === "object" ? d.acces : {}, provisoire: !!d.provisoire, personne: d.personne || null, admin: !!d.admin_general };   // envoi 160 : administrateur général reconnu par CARNET
}

// Rend { ok: true, niveau, personne } ou { ok: false, code, message, expire }.
// niveauMin : 1 = l'outil est ouvert à la personne ; 2 = elle a en plus la « version payante ».
export async function verifierPersonne(req, outil, niveauMin = 1) {
  if (outil === "vitis" && niveauMin <= 1 && cleEssaiValide(req)) return { ok: true, niveau: 1, personne: PERSONNE_ESSAI, admin: false, essai: true };
  const jeton = String((req.headers && req.headers["x-carnet-jeton"]) || "");
  const m = /^p\.(\d+)\.(\d+)\.[A-Za-z0-9_-]+$/.exec(jeton);
  if (!m) return refus(401, "Connexion absente : connectez-vous avec vos initiales.", true);
  if (Number(m[2]) < Date.now()) return refus(401, "Connexion expirée, reconnectez-vous.", true);

  let v = memoire.get(jeton);
  if (!v || Date.now() - v.le > FRAIS_MS || (v.fin && Date.now() >= v.fin)) {   // lot 10 : à la fin de l'accès, CARNET est réinterrogé aussitôt
    const n = await interrogerCarnet(jeton);
    if (n.refuse) { memoire.delete(jeton); return refus(401, "Connexion expirée, reconnectez-vous.", true); }
    if (n.ferme) { memoire.delete(jeton); return Object.assign(refus(423, n.message), { ferme: n.ferme }); }   // lot 10 : l'étude est fermée
    if (n.muet) {
      if (!v) return refus(503, "CARNET ne répond pas : votre accès ne peut pas être vérifié pour l'instant. Réessayez dans un moment.");
    } else {
      v = n;
      if (memoire.size >= MEMOIRE_MAX) memoire.delete(memoire.keys().next().value);
      memoire.set(jeton, v);
    }
  }
  if (v.provisoire) return refus(403, "Votre mot de passe est encore provisoire : choisissez d'abord votre mot de passe personnel dans PLATEFORME.");
  const niveau = Number(v.acces[outil]) || 0;
  if (niveau < 1) return refus(403, "Votre compte n'a pas accès à cet outil : demandez l'ouverture à l'administrateur.");
  if (niveau < niveauMin) return refus(403, "Cette fonction demande la version payante : elle n'est pas ouverte pour votre compte.");
  return { ok: true, niveau, personne: v.personne, admin: !!v.admin };
}

// pour les essais hors ligne
export function _viderMemoire() { memoire.clear(); }
