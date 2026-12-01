/* VITIS — lecture des pièces officielles déposées (envoi 18, 01/12/2026)
   Lit dans le navigateur, avec pdf.js, sans rien envoyer à un serveur :
   - le relevé du casier viticole informatisé (CVI, « fiche de compte de l'exploitation », douanes) ;
   - l'attestation de délimitation parcellaire de l'INAO ;
   - la déclaration de récolte et de production (douanes).
   Calé le 01/12/2026 sur les pièces de Château Lascombes (CVI du 27/06/2022, 86 pages ; attestation INAO
   n° 6998 du 04/04/2022, 43 pages ; déclaration de récolte 2018). Les colonnes sont repérées sur les en-têtes
   de chaque page ; les lignes sont reconstituées par position (lieux-dits et cépages sur deux lignes).
   Envoi 20 (01/12/2026) : l'attestation de l'INAO SCANNÉE (sans texte) est lue par lecture optique (tesseract.js, dans
   le navigateur) : la grille du tableau est repérée sur l'image (traits horizontaux et verticaux), chaque cellule est lue
   à part, les trois cases « hors / partiellement / entièrement en AOC » se lisent à l'encre. Calé sur l'attestation
   n° 6998 du 04/04/2022 (43 pages, 507 parcelles).
   Exporté : window.VITIS_PIECES = { lire(pdfjs, données, options) → { type, ... } } ; options.progression(texte). */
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


  /* ---------- lecture optique d'une attestation INAO scannée (envoi 20) ---------- */
  const TJS = "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/";
  const OCR_CHEMINS = { workerPath: TJS + "worker.min.js", corePath: "https://cdn.jsdelivr.net/npm/tesseract.js-core@5.1.1",
    langPath: "https://cdn.jsdelivr.net/npm/@tesseract.js-data/fra/4.0.0_best_int", cacheMethod: "write" };
  function chargerTesseract() {
    if (racine.Tesseract) return Promise.resolve();
    return new Promise((ok, ko) => { const s = document.createElement("script"); s.src = TJS + "tesseract.min.js"; s.onload = ok;
      s.onerror = () => ko(new Error("chargement impossible de la lecture optique (tesseract.js)")); document.head.appendChild(s); });
  }
  async function ouvriersOCR() {
    await chargerTesseract();
    const T = racine.Tesseract, cree = () => T.createWorker("fra", 1, OCR_CHEMINS);
    const [texte, code, bloc] = await Promise.all([cree(), cree(), cree()]);
    await texte.setParameters({ tessedit_pageseg_mode: "7" });
    await code.setParameters({ tessedit_pageseg_mode: "7", tessedit_char_whitelist: "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ " });
    await bloc.setParameters({ tessedit_pageseg_mode: "6" });
    return { texte, code, bloc, fin: () => Promise.all([texte, code, bloc].map((w) => w.terminate())) };
  }
  const ECHELLE = 200 / 72;   /* 200 points par pouce : la résolution qui a servi au calage */
  async function imagePage(page) {
    const vp = page.getViewport({ scale: ECHELLE }), cv = document.createElement("canvas");
    cv.width = Math.round(vp.width); cv.height = Math.round(vp.height);
    const cx = cv.getContext("2d", { willReadFrequently: true }); cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height);
    await page.render({ canvasContext: cx, viewport: vp }).promise;
    const px = cx.getImageData(0, 0, cv.width, cv.height).data, W = cv.width, H = cv.height, noir = new Uint8Array(W * H);
    for (let i = 0, j = 0; j < noir.length; i += 4, j++) noir[j] = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) < 128 ? 1 : 0;
    return { cv, W, H, noir };
  }
  const regrouper = (l) => { const g = []; l.forEach((x) => { const d = g[g.length - 1]; if (d && x - d[d.length - 1] <= 3) d.push(x); else g.push([x]); });
    return g.map((t) => Math.round(t.reduce((s, v) => s + v, 0) / t.length)); };
  /* traits horizontaux sur plus de la moitié de la largeur ; traits verticaux repérés dans la bande d'en-tête */
  function grille(im) {
    const { W, H, noir } = im, hs = [];
    for (let y = 0; y < H; y++) { let n = 0; for (let x = 0, o = y * W; x < W; x++) n += noir[o + x]; if (n > W * 0.5) hs.push(y); }
    const Hl = regrouper(hs); if (Hl.length < 3) return null;
    const y0 = Hl[0] + 5, y1 = Hl[1] - 5, vs = [];
    if (y1 - y0 < 40) return null;
    for (let x = 0; x < W; x++) { let n = 0; for (let y = y0; y < y1; y++) n += noir[y * W + x]; if (n > (y1 - y0) * 0.8) vs.push(x); }
    const V = regrouper(vs); if (V.length !== 10) return null;   /* 9 colonnes : commune, section, n°, lieu-dit, anciens n°, 3 cases, AOC */
    return { H: Hl, V };
  }
  const encre = (im, x0, y0, x1, y1) => { let n = 0, t = 0; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { n += im.noir[y * im.W + x]; t++; } return t ? n / t : 0; };
  function decoupe(im, x0, y0, x1, y1) {
    const c = document.createElement("canvas"), m = 12; c.width = x1 - x0 + 2 * m; c.height = y1 - y0 + 2 * m;
    /* image remise en noir et blanc (le fond gris de la colonne AOC gêne la lecture des mots courts, « NEANT ») */
    const cx = c.getContext("2d"), d = cx.createImageData(c.width, c.height), p = d.data; p.fill(255);
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (im.noir[y * im.W + x]) { const o = ((y - y0 + m) * c.width + (x - x0 + m)) * 4; p[o] = p[o + 1] = p[o + 2] = 0; }
    cx.putImageData(d, 0, 0); return c;
  }
  async function lireCase(w, im, x0, y0, x1, y1) {
    if (x1 - x0 < 6 || y1 - y0 < 6 || encre(im, x0, y0, x1, y1) * (x1 - x0) * (y1 - y0) < 15) return "";
    const r = await w.recognize(decoupe(im, x0, y0, x1, y1)); return norm(r.data.text);
  }
  /* appellations : correction des fautes de lecture sur une liste de référence (Gironde et appellations génériques) */
  const AOC_CONNUES = ["MARGAUX", "HAUT-MEDOC", "MEDOC", "BORDEAUX", "BORDEAUX SUPERIEUR", "CREMANT DE BORDEAUX", "LISTRAC-MEDOC", "MOULIS", "MOULIS-EN-MEDOC",
    "SAINT-JULIEN", "PAUILLAC", "SAINT-ESTEPHE", "PESSAC-LEOGNAN", "GRAVES", "GRAVES SUPERIEURES", "SAUTERNES", "BARSAC", "CERONS", "SAINT-EMILION",
    "SAINT-EMILION GRAND CRU", "POMEROL", "LALANDE-DE-POMEROL", "FRONSAC", "CANON-FRONSAC", "ENTRE-DEUX-MERS", "BLAYE", "COTES DE BLAYE",
    "BLAYE COTES DE BORDEAUX", "COTES DE BOURG", "CADILLAC", "LOUPIAC", "SAINTE-CROIX-DU-MONT", "PREMIERES COTES DE BORDEAUX", "CADILLAC COTES DE BORDEAUX",
    "CASTILLON COTES DE BORDEAUX", "FRANCS COTES DE BORDEAUX", "SAINTE-FOY COTES DE BORDEAUX", "COTES DE BORDEAUX", "GRAVES DE VAYRES",
    "BORDEAUX HAUT-BENAUGE", "ENTRE-DEUX-MERS HAUT-BENAUGE", "MONTAGNE-SAINT-EMILION", "LUSSAC-SAINT-EMILION", "PUISSEGUIN-SAINT-EMILION",
    "SAINT-GEORGES-SAINT-EMILION", "BORDEAUX COTES DE FRANCS", "SAINTE-FOY-BORDEAUX", "COTES DE BORDEAUX-SAINT-MACAIRE"];
  function distance(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length]; }
  const majSansAccent = (s) => norm(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
  function appellations(txt) {
    const t = majSansAccent(txt).replace(/[|_]/g, " ").replace(/\s*-\s*/g, "-");
    if (!t || /^N[EÉ]?ANT\b/.test(t) || distance(t.slice(0, 5), "NEANT") <= 1) return [];
    return t.split(/\s*[;:,]\s*/).map((x) => x.replace(/[^A-Z0-9 '-]/g, "").trim()).filter((x) => x.length > 2).map((x) => {
      let m = null, dm = 99; AOC_CONNUES.forEach((k) => { const d = distance(x, k); if (d < dm) { dm = d; m = k; } });
      return dm <= Math.max(1, Math.floor(x.length / 6)) ? m : x; });
  }
  /* « 91 AE » → préfixe 91, section AE ; « 91D » → 91, D ; « WE » → section WE ; « A2 » → section A2 */
  function section(txt) {
    const t = String(txt || "").toUpperCase().replace(/[^0-9A-Z ]/g, "").trim(), m = /^(\d*)\s*([A-Z][A-Z0-9]?)$/.exec(t) || /^(\d*)\s*([A-Z0-9]{1,2})$/.exec(t);
    return m ? { prefixe: m[1], section: m[2] } : { prefixe: "", section: t };
  }

  async function lireINAOScan(pdfjs, doc, opts) {
    const dire = (t) => { if (opts && opts.progression) opts.progression(t); };
    const premiere = await imagePage(await doc.getPage(1)), g1 = grille(premiere);
    if (!g1) return null;
    dire("Lecture optique : chargement…");
    const O = await ouvriersOCR();
    try {
      /* en-tête : vérifier que c'est bien une attestation de délimitation, et en lire le numéro */
      const haut = await O.bloc.recognize(decoupe(premiere, 0, 0, premiere.W, g1.H[0] - 4)), brut = String(haut.data.text || ""), th = norm(brut);
      if (!/DELIMITATION/i.test(majSansAccent(th))) return null;
      const res = { type: "inao", lecture: "optique", attestation: null, delivree_le: null, recue_le: null, demandeur: null, parcelles: [], pages: doc.numPages, pages_lues: 0, pages_sans_tableau: [] };
      const a = /Attestation\s*N\D{0,3}\s*(\d{3,6})/i.exec(th); if (a) res.attestation = a[1];
      const rc = /r[ée]ception\s*:?\s*(\d{2}\/\d{2}\/\d{4})/i.exec(th); if (rc) res.recue_le = rc[1];
      const de = /^.*(?:OFFICE NOTARIAL|NOTAIRE|SCP|SELARL|ETUDE).*$/im.exec(brut); if (de) res.demandeur = norm(de[0]).replace(/^DELIMITATION\s*/i, "");
      const bas = await O.bloc.recognize(decoupe(premiere, 0, g1.H[g1.H.length - 1] + 4, premiere.W, Math.min(premiere.H, g1.H[g1.H.length - 1] + 330)));
      const f = /le\s+(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)?\s*(\d{1,2}\s+\S+\s+\d{4})/i.exec(norm(bas.data.text)); if (f) res.delivree_le = f[1];
      for (let n = 1; n <= doc.numPages; n++) {
        dire("Lecture optique de l’attestation de l’INAO : page " + n + " sur " + doc.numPages + " (" + res.parcelles.length + " parcelles lues)…");
        const im = n === 1 ? premiere : await imagePage(await doc.getPage(n)), g = n === 1 ? g1 : grille(im);
        if (!g) { res.pages_sans_tableau.push(n); continue; }
        res.pages_lues++;
        const V = g.V, lignesT = [];
        for (let i = 1; i + 1 < g.H.length; i++) { const y0 = g.H[i], y1 = g.H[i + 1]; if (y1 - y0 >= 30 && y1 - y0 <= 150) lignesT.push([y0, y1]); }
        for (const [y0, y1] of lignesT) {
          const c = (k, w) => lireCase(w, im, V[k] + 4, y0 + 4, V[k + 1] - 3, y1 - 3);
          const [commune, sec, num, lieu, anciens, aoc1] = await Promise.all([c(0, O.texte), c(1, O.code), c(2, O.code), c(3, O.bloc), c(4, O.code), c(8, O.bloc)]);
          /* un mot seul (« NEANT », « MARGAUX ») se lit mieux comme une ligne */
          const aoc = aoc1.replace(/[^A-Za-zÀ-ÿ]/g, "").length < 8 ? (await c(8, O.texte)) || aoc1 : aoc1;
          const cases = [5, 6, 7].map((k) => encre(im, V[k] + 5, y0 + 5, V[k + 1] - 4, y1 - 4));
          const k = cases.indexOf(Math.max(...cases)), numero = (num.match(/\d+/g) || []).join("");
          if (!commune && !numero) continue;
          const s = section(sec);
          res.parcelles.push({ page: n, commune: majSansAccent(commune).replace(/\s*-\s*/g, "-"), section_lue: sec, prefixe: s.prefixe, section: s.section, numero,
            lieu_dit: majSansAccent(lieu).replace(/^[^A-Z0-9]+/, ""), anciens: (anciens.match(/\d+/g) || []).join(" ") || null,
            statut: cases[k] > 0.02 ? ["hors AOC", "partiellement en AOC", "entièrement en AOC"][k] : null, aoc: appellations(aoc), aoc_lue: aoc });
        }
      }
      /* préfixe d'ancienne commune mal lu (« 81 D » pour « 91 D ») : ramené au préfixe dominant de la commune s'il n'en diffère que d'un chiffre */
      const dom = new Map(); res.parcelles.forEach((x) => { if (!x.prefixe) return; const m = dom.get(x.commune) || new Map(); m.set(x.prefixe, (m.get(x.prefixe) || 0) + 1); dom.set(x.commune, m); });
      res.corrections = 0;
      res.parcelles.forEach((x) => { const m = dom.get(x.commune); if (!x.prefixe || !m) return; const [p, n] = [...m].sort((a, b) => b[1] - a[1])[0];
        if (x.prefixe !== p && x.prefixe.length === p.length && n >= 3 * (m.get(x.prefixe) || 0) && distance(x.prefixe, p) === 1) { x.prefixe = p; res.corrections++; } });
      return res;
    } finally { await O.fin(); }
  }

  async function lire(pdfjs, donnees, opts) {
    const doc = await pdfjs.getDocument({ data: donnees }).promise;
    const p1 = lignes(await motsDePage(pdfjs, await doc.getPage(1))).map((l) => l.texte).join("\n");
    if (/casier viticole informatis/i.test(p1)) return lireCVI(pdfjs, doc);
    if (/DELIMITATION/i.test(p1) && /INSTITUT NATIONAL|INAO|AOC/i.test(p1 + " ")) return lireINAO(pdfjs, doc);
    if (/D[ée]claration de R[ée]colte/i.test(p1)) return lireDR(pdfjs, doc);
    /* pièce sans texte (scan) : on tente la lecture optique de l'attestation de délimitation de l'INAO */
    if (norm(p1).length < 20 && typeof document !== "undefined") { const r = await lireINAOScan(pdfjs, doc, opts); if (r) return r;
      return { type: "inconnu", scan: true, premiere_page: "" }; }
    return { type: "inconnu", premiere_page: p1.slice(0, 300) };
  }
  racine.VITIS_PIECES = { lire, refCVI, appellations, section };
})(typeof window !== "undefined" ? window : globalThis);
