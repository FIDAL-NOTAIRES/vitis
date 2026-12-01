/* VITIS — lecture des pièces officielles déposées (envoi 18, 01/12/2026)
   Lit dans le navigateur, avec pdf.js, sans rien envoyer à un serveur :
   - le relevé du casier viticole informatisé (CVI, « fiche de compte de l'exploitation », douanes) ;
   - l'attestation de délimitation parcellaire de l'INAO ;
   - la déclaration de récolte et de production (douanes).
   Calé le 01/12/2026 sur les pièces de Château Lascombes (CVI du 27/06/2022, 86 pages ; attestation INAO
   n° 6998 du 04/04/2022, 43 pages ; déclaration de récolte 2018). Les colonnes sont repérées sur les en-têtes
   de chaque page ; les lignes sont reconstituées par position (lieux-dits et cépages sur deux lignes).
   Exporté : window.VITIS_PIECES = { lire(fichier) → { type, ... } }. */
(function (racine) {
  "use strict";
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();

  /* mots positionnés d'une page, en coordonnées d'écran (y vers le bas), indépendamment de la rotation */
  async function motsDePage(pdfjs, page) {
    const vp = page.getViewport({ scale: 1 });
    const c = await page.getTextContent();
    const mots = [];
    c.items.forEach((it) => {
      const s = norm(it.str); if (!s) return;
      const t = pdfjs.Util.transform(vp.transform, it.transform);
      /* « 330268091 D0189 » et « 330268091AE0154 » arrivent d'un seul tenant : on sépare commune et référence */
      const r = /^(33\d{4}(?:\d{3})?)\s*([A-Z][A-Z0-9]?\d{4})$/.exec(s);   /* avec ou sans espace : « 330268091AE0154 » */
      if (r) { mots.push({ s: r[1], x: t[4], y: t[5] }); mots.push({ s: r[2], x: t[4] + 42, y: t[5] }); }
      else mots.push({ s, x: t[4], y: t[5] });
    });
    return mots;
  }
  /* regroupe en lignes (tolérance verticale 2,5) */
  function lignes(mots) {
    const tri = mots.slice().sort((a, b) => a.y - b.y || a.x - b.x), L = [];
    tri.forEach((m) => { const l = L.length && Math.abs(L[L.length - 1].y - m.y) <= 2.5 ? L[L.length - 1] : null; if (l) l.mots.push(m); else L.push({ y: m.y, mots: [m] }); });
    L.forEach((l) => { l.mots.sort((a, b) => a.x - b.x); l.texte = l.mots.map((m) => m.s).join(" "); });
    return L;
  }
  const entre = (mots, x0, x1) => norm(mots.filter((m) => m.x >= x0 && m.x < x1).map((m) => m.s).join(" "));
  const m2 = (ha, ar, ca) => (parseInt(ha, 10) || 0) * 10000 + (parseInt(ar, 10) || 0) * 100 + (parseInt(ca, 10) || 0);

  /* référence CVI → clé de rapprochement. Formes relevées sur Lascombes : « 330268 A0051 » (département, 0, commune),
     « 330268091 D0189 » (commune nouvelle + préfixe de l'ancienne commune de Cantenac), « 330091 D0194 » (ancienne commune,
     dans les arrachages anciens). Section sur une lettre → complétée par un zéro (« A » → « 0A »), comme au cadastre. */
  function refCVI(code, ref) {
    const c = String(code).replace(/\D/g, ""), m = /^([A-Z0-9]{1,2}?)(\d{4})$/.exec(String(ref).toUpperCase());
    if ((c.length !== 6 && c.length !== 9) || !m) return null;
    return { dep: c.slice(0, 2), commune: c.slice(3, 6), prefixe: c.length === 9 ? c.slice(6) : "000", section: m[1].padStart(2, "0"), numero: m[2] };
  }

  /* ---------- relevé du casier viticole ---------- */
  async function lireCVI(pdfjs, doc) {
    const res = { type: "cvi", cvi: null, edite_le: null, exploitant: null, plantees: [], non_plantees: [], total_lu_m2: 0, total_releve_m2: null, pages: doc.numPages, rubriques: {} };
    let rubrique = "";
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const mots = await motsDePage(pdfjs, page), L = lignes(mots), tout = L.map((l) => l.texte).join("\n");
      if (!res.cvi) { const m = /Num[ée]ro CVI\s*(?:de l'exploitation\s*:)?\s*(\d{10})/.exec(tout); if (m) res.cvi = m[1]; }
      if (!res.edite_le) { const m = /Edit[ée] le (\d{2}\/\d{2}\/\d{4})/.exec(tout); if (m) res.edite_le = m[1]; }
      if (!res.exploitant) { const m = /\bNom\s+([A-Z0-9][^\n]*?\(\w+\))/.exec(tout); if (m) res.exploitant = norm(m[1]); }
      if (/SUPERFICIES PLANT[ÉE]ES de L'EVV/i.test(tout) && !/REPRISES DANS UN PROGRAMME/i.test(tout)) rubrique = "plantees";
      else if (/SUPERFICIES PLANT[ÉE]ES REPRISES/i.test(tout)) rubrique = "compensateur";
      else if (/SUPERFICIES ARRACH/i.test(tout)) rubrique = "arrachees";
      else if (/PARCELLES NON-PLANT/i.test(tout)) rubrique = "non_plantees";
      else if (/RELEVE PARCELLAIRE/.test(tout) === false && rubrique === "plantees") rubrique = "";
      res.rubriques[rubrique || "autre"] = (res.rubriques[rubrique || "autre"] || 0) + 1;

      if (rubrique === "plantees") {
        /* colonnes calées sur l'en-tête de la page (page 4 : CEPAGE x 414, HA x 476) */
        const h = (s) => mots.find((m) => m.s === s);
        const dx = h("HA") ? h("HA").x - 476 : 0;
        const X = (v) => v + dx;
        L.forEach((l, i) => {
          const iRef = l.mots.findIndex((m) => /^33\d{4}(\d{3})?$/.test(m.s) && m.x > X(95) && m.x < X(140));
          if (iRef < 0) { const t = /^TOTAL ENSEMBLE DES COMMUNES\s+(\d{3})\s+(\d{2})\s+(\d{2})/.exec(l.texte); if (t && res.total_releve_m2 == null) res.total_releve_m2 = m2(t[1], t[2], t[3]); return; }
          const refM = l.mots.find((m) => /^[A-Z0-9]{1,2}\d{4}$/.test(m.s) && m.x > X(140) && m.x < X(200));
          if (!refM) return;
          const voisins = mots.filter((m) => Math.abs(m.y - l.y) <= 10.5);   /* lieu-dit et cépage sur deux ou trois lignes (± 9) */
          const ici = l.mots;
          const ha = entre(ici, X(468), X(505)), ar = entre(ici, X(505), X(540)), ca = entre(ici, X(540), X(574));
          if (!/^\d{3}$/.test(ha) || !/^\d{2}$/.test(ar) || !/^\d{2}$/.test(ca)) return;
          const cle = refCVI(l.mots[iRef].s, refM.s);
          const pied = parseInt(entre(ici, X(680), X(725)), 10) || null, rang = parseInt(entre(ici, X(725), X(764)), 10) || null;
          res.plantees.push({
            code_commune: l.mots[iRef].s, ref: refM.s, cle,
            lieu_dit: entre(voisins, X(-480), X(110)),
            produit: entre(ici, X(215), X(400)),
            cepage: entre(voisins, X(400), X(468)),
            surface_m2: m2(ha, ar, ca),
            campagne: entre(ici, X(574), X(630)),
            porte_greffe: entre(ici, X(630), X(680)),
            pied_cm: pied, rang_cm: rang,
            densite: pied && rang ? Math.round(1e8 / (pied * rang)) : null,
            faire_valoir: entre(ici, X(764), X(900)) || null,
          });
        });
      }
      if (rubrique === "non_plantees") {
        L.forEach((l) => {
          const i = l.mots.findIndex((m) => /^33\d{4}(\d{3})?$/.test(m.s)); if (i < 0) return;
          const ref = l.mots[i + 1] && /^[A-Z0-9]{1,2}\d{4}$/.test(l.mots[i + 1].s) ? l.mots[i + 1].s : null; if (!ref) return;
          const n3 = l.mots.slice(i + 2).map((m) => m.s).filter((s) => /^\d+$/.test(s));
          res.non_plantees.push({ code_commune: l.mots[i].s, ref, cle: refCVI(l.mots[i].s, ref), contenance_m2: n3.length >= 3 ? m2(n3[0], n3[1], n3[2]) : null,
            etat: norm(l.mots.slice(i + 2).filter((m) => !/^\d+$/.test(m.s)).map((m) => m.s).join(" ")) || null });
        });
      }
    }
    /* les sous-parcelles suivantes d'une même parcelle n'ont pas de lieu-dit imprimé : on reprend celui de la première */
    const lieux = new Map(); res.plantees.forEach((x) => { const k = x.code_commune + x.ref; if (x.lieu_dit) lieux.set(k, x.lieu_dit); else if (lieux.has(k)) x.lieu_dit = lieux.get(k); });
    res.total_lu_m2 = res.plantees.reduce((s, x) => s + x.surface_m2, 0);
    return res;
  }

  /* ---------- attestation de délimitation de l'INAO ---------- */
  async function lireINAO(pdfjs, doc) {
    const res = { type: "inao", attestation: null, delivree_le: null, parcelles: [], pages: doc.numPages };
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const mots = await motsDePage(pdfjs, page), L = lignes(mots), tout = L.map((l) => l.texte).join("\n");
      if (!res.attestation) { const m = /Attestation N°\s*(\d+)/.exec(tout); if (m) res.attestation = m[1]; }
      if (!res.delivree_le) { const m = /Fait à .*?le\s+(\w+ \d{1,2} \w+ \d{4})/.exec(tout); if (m) res.delivree_le = m[1]; }
      const h = (re) => mots.find((m) => re.test(m.s));
      const xSec = h(/^Section$/) ? h(/^Section$/).x : null, xNum = h(/^N°$/) ? h(/^N°$/).x : null, xLieu = h(/^Lieu-dit$/) ? h(/^Lieu-dit$/).x : null;
      const xAoc = h(/^AOC$/) ? h(/^AOC$/).x : null;
      if (xSec == null || xNum == null || xAoc == null) continue;
      /* une parcelle = une ligne qui porte un numéro dans la colonne N° ; les cases cochées « X » donnent le statut */
      const xX = mots.filter((m) => m.s === "X").map((m) => m.x);
      const colonnes = [...new Set(xX.map((x) => Math.round(x / 4) * 4))].sort((a, b) => a - b);
      L.forEach((l) => {
        const num = l.mots.find((m) => /^\d{1,4}$/.test(m.s) && Math.abs(m.x - xNum) < 22); if (!num) return;
        const avant = l.mots.filter((m) => m.x < xSec - 12);
        const sec = l.mots.filter((m) => m.x >= xSec - 12 && m.x < num.x - 2).map((m) => m.s).join(" ");
        if (!sec) return;
        const voisins = mots.filter((m) => Math.abs(m.y - l.y) <= 7);
        const aoc = norm(voisins.filter((m) => m.x >= xAoc - 70).map((m) => m.s).join(" ").replace(/^(X\s+)+/, ""));
        const x = l.mots.find((m) => m.s === "X" && m.x < xAoc - 20);
        let statut = null;
        if (x) { const hors = h(/^Hors$/), part = h(/^Partiellement/), ent = h(/^Enti[èe]rement/);
          const d = [[hors, "hors AOC"], [part, "partiellement en AOC"], [ent, "entièrement en AOC"]].filter((c) => c[0]).map((c) => [Math.abs(c[0].x - x.x), c[1]]).sort((a, b) => a[0] - b[0]);
          statut = d.length ? d[0][1] : null; }
        const lieu = xLieu != null ? norm(voisins.filter((m) => m.x >= xLieu - 40 && m.x < xLieu + 90).map((m) => m.s).join(" ")) : "";
        const anciens = norm(l.mots.filter((m) => m.x > (xLieu || 0) + 90 && m.x < (x ? x.x - 8 : xAoc - 60) && /^\d+$/.test(m.s)).map((m) => m.s).join(" "));
        res.parcelles.push({ commune: norm(avant.map((m) => m.s).join(" ")), section: sec, numero: num.s, lieu_dit: lieu, anciens: anciens || null, statut,
          aoc: /NEANT/i.test(aoc) ? [] : aoc.split(/\s*;\s*/).map((a) => a.replace(/^X\s+/, "").trim()).filter(Boolean) });
      });
    }
    return res;
  }

  /* ---------- déclaration de récolte ---------- */
  async function lireDR(pdfjs, doc) {
    const res = { type: "dr", campagne: null, cvi: null, produits: [] };
    let texte = "";
    for (let n = 1; n <= doc.numPages; n++) { const L = lignes(await motsDePage(pdfjs, await doc.getPage(n))); texte += L.map((l) => l.texte).join("\n") + "\n"; }
    const c = /campagne (\d{4}-\s*\d{4})/i.exec(texte); if (c) res.campagne = c[1].replace(/\s/g, "");
    const v = /Num[ée]ro CVI\s*:\s*(\d{10})/.exec(texte); if (v) res.cvi = v[1];
    const codes = (/Code du Produit\s+([^\n]+)/.exec(texte) || [])[1], noms = (/Nom et couleur du Produit\s+([^\n]+)/.exec(texte) || [])[1];
    const recap = [...texte.matchAll(/^\s*(\d\w{4,6})\s+(\d{3})Ha\s*(\d{2})Ar\s*(\d{2})Ca\s+([\d ]+)HL\s*(\d{2})L\s+([\d ]+)HL\s*(\d{2})L/gm)];
    const listeNoms = noms ? noms.split(/\s{1,}(?=[A-Z][a-zé])|\s{2,}/).filter(Boolean) : [];
    const listeCodes = codes ? codes.split(/\s+/).filter(Boolean) : [];
    recap.forEach((m) => {
      const i = listeCodes.indexOf(m[1]);
      res.produits.push({ code: m[1], produit: i >= 0 && listeNoms[i] ? listeNoms[i] : m[1], surface_m2: m2(m[2], m[3], m[4]),
        vendu_hl: parseInt(m[5].replace(/\s/g, ""), 10), commercialisable_hl: parseInt(m[7].replace(/\s/g, ""), 10) + parseInt(m[8], 10) / 100 });
    });
    return res;
  }

  async function lire(pdfjs, donnees) {
    const doc = await pdfjs.getDocument({ data: donnees }).promise;
    const p1 = lignes(await motsDePage(pdfjs, await doc.getPage(1))).map((l) => l.texte).join("\n");
    if (/casier viticole informatis/i.test(p1)) return lireCVI(pdfjs, doc);
    if (/DELIMITATION/i.test(p1) && /INSTITUT NATIONAL|INAO|AOC/i.test(p1 + " ")) return lireINAO(pdfjs, doc);
    if (/D[ée]claration de R[ée]colte/i.test(p1)) return lireDR(pdfjs, doc);
    return { type: "inconnu", premiere_page: p1.slice(0, 300) };
  }
  racine.VITIS_PIECES = { lire, refCVI };
})(typeof window !== "undefined" ? window : globalThis);
