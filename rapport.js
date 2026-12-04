/* VITIS — rapport d'audit Word (envoi 4, 30/11/2026). Arbitrages : 13/11 « rapport d'audit Word sur la trame FIDAL, sur le
   modèle de MARTEAU, couleur d'accent BORDEAUX à la place du bleu » ; 16/11 « synthèse chiffrée d'une page en tête » ;
   30/11 rapport Word classé en premier rang, bordeaux n° 1 (#5E1224). Faits relevés seulement, sans conclusion (SAFER,
   marques, supposées louées). Envoi 13 : logo FIDAL Notaires (garde et en-tête). Envoi 7 : plans de cadastre par commune. Envoi 5 : section valorisation (barème des vignes 2025). Construit dans le navigateur avec la bibliothèque docx 8.5.0, à partir de l'état de la page.
   Exposé : window.VITIS_RAPPORT(ETAT, docx) → Document. */
(function (racine) {
  const BORDEAUX = "5E1224", BORDEAUX_CLAIR = "F4E8EB", GRIS = "6B6266", ORANGE = "B8650F", POLICE = "Arial";
  const nf = new Intl.NumberFormat("fr-FR");
  const ha = (m2) => (m2 / 10000).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const auj = () => new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  /* ---------- envoi 7 (30/11/2026) : plans de cadastre dans le rapport, une page par commune ----------
     Dessin vectoriel des parcelles (sans fond de carte, donc sans dépendre d'un serveur de tuiles) :
     détenues en vigne (bordeaux), autres (gris), à regarder (contour orange), supposées louées (bleu),
     vignes déclarées au registre (pointillé vert), numéro de parcelle, échelle et nord. */
  const L_IMG = 1700, H_IMG = 1150;
  /* logo FIDAL Notaires, repris de CONNEXION (signature/logo-fidal-notaires.png, 145 × 72) — envoi 13 */
  const LOGO_FIDAL = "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";
  function octets(b64) {
    if (typeof atob === "function") { const b = atob(b64), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; }
    return new Uint8Array(Buffer.from(b64, "base64"));
  }
  function anneaux(g) {
    if (!g) return [];
    if (g.type === "Polygon") return g.coordinates;
    if (g.type === "MultiPolygon") return g.coordinates.flat();
    return [];
  }
  function etiquette(ref) {
    const sect = ref.slice(8, ref.length - 4).replace(/^0+/, ""), num = parseInt(ref.slice(-4), 10);
    return (sect || "") + (isNaN(num) ? "" : num);
  }
  function dessinerCommune(cle, ETAT, outils) {
    const parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const aRegarder = new Set((ETAT.aRegarder || []).map((x) => x.r.ref));
    const parcelles = [...(ETAT.resultats || new Map()).values()].filter((r) => r.geometrie && r.ref.slice(0, 5) === cle);
    const louees = (ETAT.louees || []).filter((x) => x.geometrie && x.ref.slice(0, 5) === cle);
    if (!parcelles.length) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    parcelles.concat(louees).forEach((r) => anneaux(r.geometrie).forEach((a) => a.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); })));
    const lat = (y0 + y1) / 2, kx = Math.cos(lat * Math.PI / 180);
    const marge = 60, bas = 70, larg = (x1 - x0) * kx || 1e-6, haut = (y1 - y0) || 1e-6;
    const ech = Math.min((L_IMG - 2 * marge) / larg, (H_IMG - marge - bas) / haut);
    const ox = (L_IMG - larg * ech) / 2, oy = marge + ((H_IMG - marge - bas) - haut * ech) / 2;
    const P = ([x, y]) => [ox + (x - x0) * kx * ech, oy + (y1 - y) * ech];
    const cv = outils.canevas(L_IMG, H_IMG), c = cv.getContext("2d");
    c.fillStyle = "#FFFFFF"; c.fillRect(0, 0, L_IMG, H_IMG);
    const trace = (g) => { c.beginPath(); anneaux(g).forEach((a) => a.forEach((pt, i) => { const [u, v] = P(pt); if (i) c.lineTo(u, v); else c.moveTo(u, v); }) || c.closePath()); };
    const peindre = (g, fond, trait, ep, tirets) => { trace(g); if (fond) { c.fillStyle = fond; c.fill("evenodd"); } c.setLineDash(tirets || []); c.strokeStyle = trait; c.lineWidth = ep; c.stroke(); c.setLineDash([]); };
    louees.forEach((x) => peindre(x.geometrie, "rgba(31,95,158,0.30)", "#1F5F9E", 1.5));
    parcelles.forEach((r) => { const v = (parRef.get(r.ref) || {}).vigne;
      peindre(r.geometrie, v ? "rgba(94,18,36,0.38)" : "rgba(107,98,102,0.18)", v ? "#5E1224" : "#6B6266", 1.2); });
    (ETAT.vignesDeclarees || []).forEach((v) => { const a = anneaux(v.geometrie); if (!a.length) return;
      const [u, w] = P(a[0][0]); if (u < -500 || u > L_IMG + 500 || w < -500 || w > H_IMG + 500) return;
      peindre(v.geometrie, null, "#1E9E4F", 2.2, [9, 6]); });
    parcelles.filter((r) => aRegarder.has(r.ref)).forEach((r) => peindre(r.geometrie, null, "#B8650F", 3.2));
    /* numéros : au centre de la boîte du plus grand anneau, si la parcelle est assez grande à l'échelle */
    c.font = "bold 22px Arial, Helvetica, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    parcelles.concat(louees).forEach((r) => {
      const a = anneaux(r.geometrie)[0]; if (!a) return;
      let ux0 = Infinity, uy0 = Infinity, ux1 = -Infinity, uy1 = -Infinity;
      a.forEach((pt) => { const [u, v] = P(pt); ux0 = Math.min(ux0, u); ux1 = Math.max(ux1, u); uy0 = Math.min(uy0, v); uy1 = Math.max(uy1, v); });
      if (ux1 - ux0 < 46 || uy1 - uy0 < 22) return;
      const t = etiquette(r.ref), u = (ux0 + ux1) / 2, v = (uy0 + uy1) / 2;
      c.lineWidth = 5; c.strokeStyle = "rgba(255,255,255,0.9)"; c.strokeText(t, u, v); c.fillStyle = "#1E1418"; c.fillText(t, u, v);
    });
    /* échelle : une longueur ronde d'environ un cinquième de la largeur */
    const mParPx = 111320 / ech, cible = (L_IMG / 5) * mParPx, pas = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
    const m = pas.reduce((b, x) => (Math.abs(x - cible) < Math.abs(b - cible) ? x : b), pas[0]), px = m / mParPx;
    c.fillStyle = "#1E1418"; c.fillRect(marge, H_IMG - 42, px, 9); c.font = "22px Arial, Helvetica, sans-serif"; c.textAlign = "left";
    c.fillText(m >= 1000 ? m / 1000 + " km" : m + " m", marge + px + 12, H_IMG - 36);
    c.textAlign = "center"; c.font = "bold 28px Arial, Helvetica, sans-serif"; c.fillText("N", L_IMG - marge, H_IMG - 62);
    c.beginPath(); c.moveTo(L_IMG - marge, H_IMG - 52); c.lineTo(L_IMG - marge - 10, H_IMG - 22); c.lineTo(L_IMG - marge + 10, H_IMG - 22); c.closePath(); c.fill();
    return { png: outils.versPng(cv), nb: parcelles.length, nbLouees: louees.length };
  }
  const OUTILS_NAVIGATEUR = {
    canevas: (l, h) => { const cv = document.createElement("canvas"); cv.width = l; cv.height = h; return cv; },
    versPng: (cv) => { const b = atob(cv.toDataURL("image/png").split(",")[1]), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return o; },
  };

  function construire(ETAT, d, outils) {
    outils = outils || (typeof document !== "undefined" ? OUTILS_NAVIGATEUR : null);
    const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
            Header, Footer, PageNumber, PageBreak, HeadingLevel, ImageRun } = d;
    const t = (texte, o = {}) => new TextRun({ text: String(texte == null ? "" : texte), font: POLICE, size: o.size || 20, bold: o.bold, italics: o.italics, color: o.color });
    const p = (texte, o = {}) => new Paragraph({ children: Array.isArray(texte) ? texte : [t(texte, o)], spacing: { after: o.after == null ? 120 : o.after, before: o.before || 0 }, alignment: o.align });
    const titre = (texte) => new Paragraph({ children: [t(texte, { size: 28, bold: true, color: BORDEAUX })], spacing: { before: 320, after: 140 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: BORDEAUX, space: 4 } } });
    const sous = (texte) => new Paragraph({ children: [t(texte, { size: 22, bold: true, color: BORDEAUX })], spacing: { before: 200, after: 100 } });
    const puce = (texte) => new Paragraph({ children: [t(texte)], bullet: { level: 0 }, spacing: { after: 80 } });
    const bord = { style: BorderStyle.SINGLE, size: 4, color: "D9CDD0" };
    const cell = (texte, o = {}) => new TableCell({
      children: [new Paragraph({ children: [t(texte, { size: o.size || 18, bold: o.bold, color: o.color })], alignment: o.droite ? AlignmentType.RIGHT : AlignmentType.LEFT })],
      shading: o.fond ? { type: ShadingType.CLEAR, color: "auto", fill: o.fond } : undefined,
      borders: { top: bord, bottom: bord, left: bord, right: bord }, margins: { top: 50, bottom: 50, left: 80, right: 80 },
      width: o.largeur ? { size: o.largeur, type: WidthType.PERCENTAGE } : undefined });
    const tableau = (entetes, lignes, droites = [], largeurs = []) => new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ tableHeader: true, children: entetes.map((e, i) => cell(e, { bold: true, color: "FFFFFF", fond: BORDEAUX, droite: droites.includes(i), largeur: largeurs[i] })) })]
        .concat(lignes.map((l, j) => new TableRow({ children: l.map((v, i) => cell(v, { droite: droites.includes(i), fond: j % 2 ? "FAF6F7" : undefined, largeur: largeurs[i] })) }))) });

    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totCad = 0, totVigne = 0, campagne = null; const aoc = new Map();
    lignes.forEach((r) => {
      const x = parRef.get(r.ref) || {}; totCad += x.contenance_m2 || 0;
      if (r.rpg && r.rpg.vigne_m2) totVigne += r.rpg.vigne_m2;
      if (r.rpg && r.rpg.campagne) campagne = r.rpg.campagne;
      ((r.appellations || {}).liste || []).forEach((a) => { const e = aoc.get(a.appellation) || { n: 0, s: 0 }; e.n++; e.s += a.surface_m2; aoc.set(a.appellation, e); });
    });
    const louees = ETAT.louees || [], totLouees = louees.reduce((n, x) => n + (x.recouvre_m2 || 0), 0);
    const aRegarder = ETAT.aRegarder || [];
    const parMotif = new Map(); aRegarder.forEach((x) => x.m.forEach((m) => { const k = m.startsWith("sans réponse") ? "sans réponse" : m; parMotif.set(k, (parMotif.get(k) || 0) + 1); }));
    const prot = new Map(); (ETAT.protections || new Map()).forEach((l, ref) => l.forEach((x) => { const k = x.famille + "|" + x.nom, e = prot.get(k) || { famille: x.famille, nom: x.nom, refs: [], s: 0 };
      const r = (ETAT.resultats || new Map()).get(ref); e.refs.push(ref); e.s += (r && r.surface_calculee_m2 || 0) * x.part; prot.set(k, e); }));
    const pieces = ETAT.piecesTexte || [];
    const nbDetenues = (ETAT.parcelles || []).length, contDetenue = (ETAT.parcelles || []).reduce((n, x) => n + (x.contenance_m2 || 0), 0);

    const V = ETAT.valorisation;
    const corps = [];
    /* page de garde */
    corps.push(p("", { after: 600 }));
    if (ImageRun) corps.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 700 }, children: [new ImageRun({ data: octets(LOGO_FIDAL), transformation: { width: 218, height: 108 } })] }));
    corps.push(p([t("VITIS", { size: 64, bold: true, color: BORDEAUX })], { align: AlignmentType.CENTER, after: 120 }));
    corps.push(p([t("Audit du patrimoine viticole", { size: 32, color: BORDEAUX })], { align: AlignmentType.CENTER, after: 600 }));
    corps.push(p([t(soc.denomination || "", { size: 36, bold: true })], { align: AlignmentType.CENTER, after: 80 }));
    corps.push(p([t("SIREN " + (soc.siren || ""), { size: 22, color: GRIS })], { align: AlignmentType.CENTER, after: 80 }));
    if (soc.siege) corps.push(p([t(soc.siege, { size: 22, color: GRIS })], { align: AlignmentType.CENTER, after: 600 }));
    corps.push(p([t("Rapport établi le " + auj(), { size: 22 })], { align: AlignmentType.CENTER, after: 1200 }));
    corps.push(p([t("Document de travail établi à partir de données publiques (fichier des propriétaires, délimitation parcellaire de l’INAO, registre parcellaire graphique, protections environnementales et patrimoniales). Les faits relevés le sont sans conclusion ; ils appellent les pièces réclamées au client.", { size: 18, italics: true, color: GRIS })], { align: AlignmentType.CENTER }));
    corps.push(new Paragraph({ children: [new PageBreak()] }));

    /* 1. synthèse chiffrée d'une page */
    corps.push(titre("1. Synthèse"));
    corps.push(tableau(["Élément", "Valeur"], [
      ["Parcelles détenues (fichier des propriétaires)", nf.format(nbDetenues) + " parcelles — " + ha(contDetenue) + " ha"],
      ["Parcelles analysées", nf.format(lignes.length) + " — " + ha(totCad) + " ha au cadastre"],
      ["Vigne déclarée au registre parcellaire" + (campagne ? " (campagne " + campagne + ")" : ""), ha(totVigne) + " ha"],
      ["Parcelles supposées louées", nf.format(louees.length) + " parcelles — " + ha(totLouees) + " ha de vigne déclarée"],
      ["Appellations rencontrées", nf.format(aoc.size)],
      ["Parcelles à regarder (écarts)", nf.format(aRegarder.length)],
      ["Protections relevées", nf.format(prot.size)],
      ["Valeur indicative au barème des vignes 2025", V ? nf.format(V.bas) + " € à " + nf.format(V.haut) + " € (" + nf.format(V.evaluees.length) + " parcelles, " + ha(V.surf) + " ha de vigne évaluée)" : "non calculée"],
      ["Valeur indicative au barème des terres 2025 (parcelles détenues non évaluées en vigne)", ETAT.terres ? nf.format(ETAT.terres.detenues.bas) + " € à " + nf.format(ETAT.terres.detenues.haut) + " € (" + nf.format(ETAT.terres.detenues.n) + " parcelles)" : "non calculée"],
      ["Âge des vignes, cépages, densités", "à tirer du relevé du casier viticole réclamé au client"],
    ], [], [55, 45]));
    /* envoi 54 : voyants par famille (niveaux de risque préconfigurés) */
    const VY = ETAT.voyants;
    if (VY) {
      corps.push(sous("Voyants par famille"));
      const FOND = { canard: "0E6E6B", jaune: "C99A00", orange: "C8651B", carmin: "9B1B30" };
      corps.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: VY.familles.map((f) => new TableRow({ children: [
        new TableCell({ width: { size: 4, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, color: "auto", fill: FOND[f.couleur] }, children: [new Paragraph("")] }),
        new TableCell({ width: { size: 26, type: WidthType.PERCENTAGE }, margins: { top: 50, bottom: 50, left: 80, right: 80 }, children: [new Paragraph({ children: [t(f.nom, { size: 18, bold: true })] })] }),
        new TableCell({ width: { size: 70, type: WidthType.PERCENTAGE }, margins: { top: 50, bottom: 50, left: 80, right: 80 }, children: [new Paragraph({ children: [t(f.phrase, { size: 18 })] })] })] })) }));
      corps.push(p("Canard : rien relevé ; jaune : risque faible ; orange : risque moyen ; carmin : risque élevé. Niveaux fixés par une liste préconfigurée, modifiable par l’administrateur général seulement.", { size: 16, italics: true, color: GRIS, before: 60 }));
    }
    if (aoc.size) {
      corps.push(sous("Répartition par appellation"));
      corps.push(tableau(["Appellation", "Parcelles", "Surface comprise (ha)"], [...aoc].sort((a, b) => b[1].s - a[1].s).map(([n, e]) => [n, nf.format(e.n), ha(e.s)]), [1, 2], [60, 15, 25]));
      corps.push(p("Une parcelle relève souvent de plusieurs appellations emboîtées (régionale, sous-régionale, communale) : les surfaces ne s’additionnent pas d’une appellation à l’autre.", { size: 17, italics: true, color: GRIS, before: 80 }));
    }

    /* 2. valorisation indicative (envoi 5) */
    /* envoi 28 : éléments d'appréciation SAFER et contrôle des structures (faits, aucune conclusion) */
    const A1 = ETAT.appreciation;
    if (A1) { corps.push(sous("Éléments d’appréciation : droit de préemption de la SAFER et contrôle des structures"));
      corps.push(p("VITIS ne conclut pas : l’acquéreur et la forme de l’opération ne sont pas forcément connus au moment de l’audit. Surface cadastrale détenue : " + ha(A1.tot) + " ha, dont " + ha(A1.agri) + " ha de terres, prés, vignes et vergers et " + ha(A1.vigne) + " ha de vigne au cadastre" + (A1.cviTot != null ? " ; surface plantée au relevé du casier : " + ha(A1.cviTot) + " ha, dont " + ha(A1.cviFermage) + " ha en fermage" : "") + (A1.louees ? " ; " + A1.louees + " parcelles supposées louées à la société" : "") + (A1.baux.length ? " ; baux déposés au nom de la société, en place depuis " + A1.baux.map((b) => b.ans != null ? b.ans + " ans" : "?").join(", ") : "") + "."));
      corps.push(tableau(["Département", "Parcelles", "Surface détenue (ha)", "Terres, prés, vignes (ha)", "Vigne au cadastre (ha)"], A1.dep.map(([d, e]) => [d, nf.format(e.n), ha(e.m2), ha(e.agri), ha(e.vigne)]), [1, 2, 3, 4], [20, 15, 22, 22, 21]));
      const S1 = A1.sdrea;
      if (S1 && S1.lignes.length) {
        corps.push(p("Surface agricole pondérée estimée de la société au sens du schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine (arrêté du préfet de région du 6 septembre 2023, annexe 2) : " + ha(S1.ponderee) + " ha, " + (S1.ponderee >= S1.excessif * 1e4 ? "au-delà du seuil d’agrandissement excessif de 140 ha" : S1.ponderee >= S1.seuil * 1e4 ? "au-delà du seuil de contrôle de 70 ha et en deçà de 140 ha" : "en deçà du seuil de contrôle de 70 ha") + ". Base des vignes : " + S1.base + ".", { before: 120 }));
        corps.push(tableau(["Catégorie (annexe 2)", "Coefficient", "Surface réelle (ha)", "Surface pondérée (ha)"],
          S1.lignes.map((l) => [l.libelle, l.coef.toLocaleString("fr-FR"), ha(l.m2), ha(l.pond)]).concat([["Total", "", ha(S1.vigneM2 + S1.terres), ha(S1.ponderee)]]), [1, 2, 3], [46, 14, 20, 20]));
        const n1 = [];
        if (S1.aConfirmer) n1.push(ha(S1.aConfirmer) + " ha sans groupe au schéma (" + S1.nonClassees.map(([k, m]) => k + " : " + ha(m) + " ha").join(" ; ") + "), comptés au groupe 1 : à confirmer auprès de la DDTM.");
        if (S1.vergers) n1.push("Vergers détenus (" + ha(S1.vergers) + " ha) non pondérés : coefficient selon l’espèce.");
        n1.push("Terres et prés : contenance cadastrale des parcelles détenues, exploitées par la société ou louées. Surface de la société seule : l’opération s’apprécie au niveau du repreneur, toutes ses surfaces additionnées.");
        n1.forEach((x) => corps.push(p(x, { size: 17, italics: true, color: GRIS, before: 60 })));
      }
      A1.regles.forEach((t) => corps.push(puce(t))); }
    corps.push(titre("2. Valorisation indicative"));
    corps.push(p("Fourchette tirée du barème indicatif de la valeur vénale des vignes en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026, tableau 4 ; sources Groupe Safer et Agreste), parcelle par parcelle : l’appellation du barème la mieux valorisée parmi celles qui couvrent la parcelle, appliquée à la vigne déclarée au registre parcellaire, dans la limite de la surface comprise dans cette appellation. Seuls le minimum et le maximum du barème sont retenus, sans valeur moyenne. Valeurs hors taxes et frais d’acte, pour des vignes libres à la vente. Élément d’appréciation et non estimation : l’âge des vignes, l’encépagement et l’état du vignoble pèsent sur la valeur réelle."));
    if (V && V.evaluees.length) {
      corps.push(tableau(["Appellation retenue (ligne du barème)", "Parcelles", "Vigne évaluée (ha)", "Bas (€)", "Haut (€)"],
        [...V.parAoc].sort((a, b) => b[1].haut - a[1].haut).map(([n, e]) => [n, nf.format(e.n), ha(e.s), nf.format(e.bas), nf.format(e.haut)])
          .concat([["Total", nf.format(V.evaluees.length), ha(V.surf), nf.format(V.bas), nf.format(V.haut)]]), [1, 2, 3, 4], [40, 12, 16, 16, 16]));
      const notes = [];
      if (V.inao) notes.push("Attestation de délimitation de l’INAO" + (V.inao.numero ? " n° " + V.inao.numero : "") + " : elle prime sur la délimitation numérisée pour les parcelles qu’elle couvre ; " + V.inao.recalees + " parcelle(s) évaluée(s) sur ses appellations" + (V.inao.partiels ? ", dont " + V.inao.partiels + " partiellement en AOC (surface comprise selon la Géoplateforme)" : "") + (V.inao.hors.length ? " ; " + V.inao.hors.length + " hors AOC, évaluée(s) au barème des terres" : "") + ". Source indiquée parcelle par parcelle en annexe.");
      if (V.sansVigne.length) notes.push(V.sansVigne.length + " parcelle(s) en nature de vigne et en aire d’appellation sans vigne déclarée au registre : non évaluée(s).");
      if (V.nonDiffuse.length) notes.push(V.nonDiffuse.length + " parcelle(s) dont la ligne du barème n’est pas diffusée : non évaluée(s).");
      if (V.sansLigne.size) notes.push("Appellations sans ligne au barème dans le département : " + [...V.sansLigne.keys()].join(", ") + ".");
      notes.forEach((x) => corps.push(p(x, { size: 17, italics: true, color: GRIS, before: 60 })));
    } else corps.push(p("Aucune parcelle évaluée."));
    const TE = ETAT.terres;
    if (TE && TE.lignes.length) {
      corps.push(sous("Barème des terres (terres labourables et prairies naturelles)"));
      corps.push(p("Même décision, tableaux 1 (terres libres) et 2 (terres louées), appliqués à la contenance cadastrale des parcelles détenues que le barème des vignes n’évalue pas (terres, prés, vignes non évaluées au barème des vignes, comptées comme terre nue) et, pour information, des parcelles supposées louées, qui ne sont pas détenues. Le barème étant découpé par région agricole, la région de chaque commune est choisie par l’étude ; à défaut, la fourchette est celle du département entier (plus bas minimum et plus haut maximum de ses régions agricoles). Le tableau 1 vise les terres d’au moins 70 ares."));
      if (TE.choix && TE.choix.length) corps.push(p("Régions agricoles retenues : " + TE.choix.map((c) => c.commune + " : " + c.region).join(" ; ") + ".", { size: 18 }));
      corps.push(tableau(["Catégorie", "Parcelles", "Contenance (ha)", "Bas (€)", "Haut (€)"], [
        ["Parcelles détenues", nf.format(TE.detenues.n), ha(TE.detenues.surf), nf.format(TE.detenues.bas), nf.format(TE.detenues.haut)],
        ["Supposées louées (pour information, non détenues)", nf.format(TE.louees.n), ha(TE.louees.surf), nf.format(TE.louees.bas), nf.format(TE.louees.haut)]], [1, 2, 3, 4], [40, 12, 16, 16, 16]));
      if (TE.nonCouvertes && TE.nonCouvertes.size) corps.push(p("Parcelles détenues non couvertes par ce barème : " + [...TE.nonCouvertes].map(([k, n]) => k + " (" + n + ")").join(", ") + ".", { size: 17, italics: true, color: GRIS, before: 60 }));
    }

    /* envoi 30 : ventes enregistrées (DVF) */
    const DV = ETAT.dvf;
    if (DV) {
      const eur = (x) => nf.format(Math.round(x));
      corps.push(sous("Ventes enregistrées (DVF)"));
      corps.push(p("Demandes de valeurs foncières de la DGFiP (jeu « DVF géolocalisées », data.gouv.fr, Licence ouverte 2.0), période " + (DV.periode.join(", ") || "—") + ". Ventes de vignes nues : toutes les parcelles de la vente en nature de vigne, sans bâtiment, au moins 10 ares ; prix à l’hectare = valeur foncière rapportée à la surface. Une cession de parts ou d’actions n’y figure pas ; le prix peut comprendre des éléments non fonciers."));
      if (DV.stats.length) corps.push(tableau(["Commune", "Ventes", "Surface vendue (ha)", "€/ha bas", "€/ha médian", "€/ha haut"], DV.stats.map((x) => [x.nom, nf.format(x.n), ha(x.m2), eur(x.bas), eur(x.med), eur(x.haut)]), [1, 2, 3, 4, 5], [30, 10, 15, 15, 15, 15]));
      else corps.push(p("Aucune vente de vignes nues dans les communes du portefeuille sur la période."));
      if (DV.historique.length) {
        corps.push(p("Mutations portant sur des parcelles de la société :", { before: 120 }));
        corps.push(tableau(["Date", "Nature", "Valeur (€)", "Parcelles de la société", "Contenu"], DV.historique.map((h) => [h.date.split("-").reverse().join("/"), h.nature, h.valeur != null ? eur(h.valeur) : "—", h.refs.join(", "), h.contenu]), [2], [12, 14, 14, 32, 28]));
      } else corps.push(p("Aucune mutation publiée sur les parcelles de la société sur la période.", { size: 18 }));
      if (DV.echecs.length) corps.push(p("Réponse incomplète : " + DV.echecs.join(" ; ") + ".", { size: 17, italics: true, color: GRIS, before: 60 }));
    }

    /* 3. écarts */
    corps.push(titre("3. Comparaison des surfaces et écarts"));
    corps.push(p("La surface du cadastre, celle de la parcelle dessinée et celle déclarée en vigne au registre parcellaire graphique doivent concorder. Un écart peut signaler une vigne arrachée ou non plantée, une déclaration erronée, ou une parcelle exploitée en partie seulement. Seuils retenus : 5 % et 100 m² entre cadastre et parcelle dessinée ; 10 % et 500 m² entre cadastre et vigne déclarée. Le relevé du casier viticole permettra de trancher."));
    if (parMotif.size) corps.push(tableau(["Motif", "Parcelles"], [...parMotif].sort((a, b) => b[1] - a[1]).map(([m, n]) => [m, nf.format(n)]), [1], [80, 20]));
    if (aRegarder.length) {
      corps.push(sous("Parcelles à regarder"));
      corps.push(tableau(["Parcelle", "Commune", "Ce qui est à regarder", "Cadastre (m²)", "Registre (m²)"],
        aRegarder.map(({ r, p: x, m }) => [r.ref, x.commune || "", m.join(" ; "), nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—"]), [3, 4], [18, 16, 40, 13, 13]));
    } else corps.push(p("Aucun écart relevé."));
    /* envoi 51 : contrôle des surfaces (cadastre, dessin, casier viticole) */
    const SF = ETAT.surfaces;
    if (SF) {
      corps.push(sous("Contrôle des surfaces : cadastre, dessin, casier viticole"));
      corps.push(p("Pour chaque parcelle, la contenance du cadastre, la surface de la parcelle dessinée, la surface plantée au relevé du casier viticole et la vigne déclarée au registre parcellaire, qui départage quand le casier ne porte pas la parcelle. Une surface plantée inférieure à la contenance est normale ; quand deux sources concordent, celle qui s’écarte est désignée." + (SF.cvi ? "" : " Relevé du casier non déposé."), { size: 18 }));
      if (SF.lignes.length) corps.push(tableau(["Parcelle", "Commune", "Cadastre (m²)", "Dessinée (m²)", "Plantée CVI (m²)", "Registre (m²)", "S’écarte", "Constat"],
        SF.lignes.map((x) => [x.ref, x.commune, nf.format(x.cad), nf.format(x.des), x.cvi == null ? "—" : nf.format(x.cvi), x.rpg == null ? "—" : nf.format(x.rpg), x.source, x.constat]), [2, 3, 4, 5], [13, 11, 9, 9, 9, 9, 11, 29]));
      else corps.push(p("Les surfaces concordent."));
    }

    /* 3. supposées louées */
    corps.push(titre("4. Parcelles supposées louées"));
    corps.push(p("Le registre parcellaire graphique est anonyme, mais une vigne déclarée d’un seul tenant l’est par un seul exploitant. Quand elle couvre à la fois des parcelles de la société et des parcelles qui ne sont pas à son nom, ces dernières sont exploitées par le même exploitant : si la société exploite elle-même ses vignes, elles sont probablement prises à bail ou mises à disposition. Fait relevé, sans conclusion. Une vigne louée séparée des parcelles de la société n’est pas repérée par ce moyen."));
    if (louees.length) corps.push(tableau(["Parcelle non détenue", "Commune", "Contenance (m²)", "Vigne déclarée (m²)", "D’un seul tenant avec"],
      louees.map((x) => [x.ref, x.commune || "", nf.format(x.contenance_m2 || 0), nf.format(x.recouvre_m2 || 0), (x.avec || []).join(", ")]), [2, 3], [17, 15, 13, 13, 42]));
    else corps.push(p("Aucune parcelle supposée louée."));

    /* 4. protections */
    corps.push(titre("5. Protections patrimoniales et environnementales"));
    corps.push(p("Natura 2000, ZNIEFF, parcs, réserves naturelles, monuments historiques et leurs abords, sites inscrits ou classés. Faits relevés, sans conclusion. Les servitudes de monuments historiques et de sites ne ressortent que là où elles sont numérisées au Géoportail de l’urbanisme."));
    if (prot.size) corps.push(tableau(["Protection", "Nom", "Parcelles", "Surface touchée (ha)"],
      [...prot.values()].sort((a, b) => a.famille.localeCompare(b.famille) || b.s - a.s).map((e) => [e.famille, e.nom, nf.format(e.refs.length), ha(e.s)]), [2, 3], [32, 40, 12, 16]));
    else corps.push(p("Aucune protection relevée sur les parcelles analysées."));
    const RQ = ETAT.risques;
    corps.push(sous("État des risques (RISQUES)"));
    if (RQ && RQ.fin) {
      corps.push(p("Rapport de synthèse et états des risques établis par RISQUES, un bien par commune" + (RQ.fin.expire_le ? " ; documents disponibles jusqu’au " + new Date(RQ.fin.expire_le).toLocaleDateString("fr-FR") : "") + (RQ.fin.rapport ? " : " + RQ.fin.rapport : "") + "."));
      if (RQ.resume && RQ.resume.length) corps.push(tableau(["Bien", "Rubriques qui concernent le bien"], RQ.resume.map((b) => [b.bien + (b.jaune ? " (documentation incomplète)" : ""), b.rubriques.join(" ; ") || "aucune"]), [], [35, 65]));
    } else corps.push(p("État des risques non commandé à RISQUES lors de cet audit.", { italics: true, color: GRIS }));

    /* 6. groupe (envoi 6) */
    const G = ETAT.groupe;
    corps.push(titre("6. Groupe : remontée vers la société mère"));
    corps.push(p("Organigramme reconstitué à partir de l’annuaire officiel des entreprises, de dirigeant personne morale en dirigeant personne morale. Un dirigeant personne morale est un indice de contrôle, non une preuve de détention du capital ; le registre des bénéficiaires effectifs, d’accès restreint, les statuts et le registre des mouvements de titres sont réclamés."));
    if (G) {
      corps.push(tableau(["Niveau", "Société", "SIREN", "Lien avec le niveau inférieur"], G.chaine.map((m) => [String(m.niveau), m.denomination + (m.niveau ? "" : " (société auditée)"), m.siren, m.qualite_envers_le_niveau_inferieur || "—"]), [0], [10, 45, 15, 30]));
      if (G.filiales.length) {
        corps.push(sous("Sociétés dirigées par les sociétés de la chaîne"));
        corps.push(tableau(["Société", "SIREN", "Dirigée par", "Activité"], G.filiales.map((f) => [f.denomination, f.siren, f.dirigee_par.map((x) => x.denomination + (x.qualite ? " (" + x.qualite + ")" : "")).join(", "), f.ape || ""]), [], [35, 15, 35, 15]));
      }
    } else corps.push(p("Groupe non recherché ou annuaire indisponible."));
    /* envoi 14 : actes et comptes déposés au RNE */
    const R6 = ETAT.rne;
    if (R6 && R6.lignes.length) {
      const dfr = (d) => d ? d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4) : "—";
      corps.push(sous("Actes et comptes annuels déposés au Registre national des entreprises"));
      corps.push(tableau(["Société", "SIREN", "Derniers statuts déposés", "Actes", "Derniers comptes (clôture)"],
        R6.lignes.map((x) => [(x.denomination || "") + " — " + x.role, x.siren,
          x.erreur ? "non interrogé : " + x.erreur : (x.statuts ? dfr(x.statuts.depose_le) : "aucuns statuts déposés"),
          x.erreur ? "—" : String(x.actes.length),
          x.erreur ? "—" : (x.compte ? dfr(x.compte.cloture) + (x.compte.type ? " (" + x.compte.type + ")" : "") : "aucun compte déposé")]), [3], [34, 13, 20, 8, 25]));
      corps.push(p("Les pièces sont téléchargeables dans l’onglet Groupe de VITIS. Les actes et comptes déclarés confidentiels ne sont pas diffusés par le registre." + (R6.nonTraitees ? " " + R6.nonTraitees + " société(s) au-delà de 20 non interrogée(s)." : ""), { italics: true, color: GRIS }));
    }

    /* envoi 53 : sociétés liées au BODACC et alerte de périmètre */
    const L6 = ETAT.liens;
    if (L6) {
      corps.push(sous("Sociétés liées au BODACC et alerte de périmètre"));
      const al = L6.societes_liees.filter((l) => l.parcelles);
      corps.push(p(nf.format(L6.societes_liees.length) + " société(s) citée(s) dans les " + nf.format(L6.annonces_lues) + " annonces du BODACC de la société ; " + nf.format(al.length) + " avec des parcelles encore inscrites à leur nom au fichier des propriétaires (alerte de périmètre). Dénominations publiées : " + (L6.denominations.map((x) => x.denomination).join(" ; ") || "—") + ". Les rôles d’absorbante et d’absorbée sont lus dans le texte de l’avis, à confirmer sur l’acte ; aucune parcelle n’entre dans l’audit sans décision."));
      if (L6.societes_liees.length) corps.push(tableau(["Société liée", "SIREN", "Rôle", "Parcelles à son nom", "Alerte de périmètre"],
        L6.societes_liees.map((l) => [l.denomination || "—", l.siren, l.roles.join(", ") || "à qualifier", l.parcelles == null ? "non interrogé" : nf.format(l.parcelles) + (l.vignes != null ? " (dont " + nf.format(l.vignes) + " en vigne, " + nf.format(l.memes) + " sur les communes du portefeuille)" : ""), l.motif || "—"]), [], [22, 12, 14, 22, 30]));
      if (L6.procedure_collective) corps.push(p("Procédure collective de la société : " + L6.procedure_collective.nature + " (" + new Date(L6.procedure_collective.date).toLocaleDateString("fr-FR") + ")" + (L6.procedure_collective.en_cours ? ", en cours." : ", close."), { bold: L6.procedure_collective.en_cours }));
    }

    /* envoi 15 : marques déposées */
    const M6 = ETAT.marques;
    if (M6) {
      corps.push(sous("Marques déposées (base marques de l’INPI)"));
      corps.push(p(M6.vigueur.length + " marque" + (M6.vigueur.length > 1 ? "s" : "") + " en vigueur, " + (M6.toutes.length - M6.vigueur.length) + " éteinte" + (M6.toutes.length - M6.vigueur.length > 1 ? "s" : "") + " ou à vérifier. Recherche par SIREN (marques françaises) et par dénomination : une marque d’une société homonyme peut apparaître, une marque déposée sous une ancienne dénomination peut manquer." + (M6.erreurs.length ? " Réserves : " + M6.erreurs.join(" ; ") + "." : "")));
      if (M6.vigueur.length) corps.push(tableau(["Marque", "Office", "Numéro", "Statut", "Classes", "Déposant ou titulaire"], M6.vigueur.map((m) => [m.marque, m.office, m.numero, m.statut, m.classes || "", m.deposant]), [], [28, 8, 13, 17, 10, 24]));
      const eteintes = M6.toutes.filter((m) => m.en_vigueur !== true);
      if (eteintes.length) corps.push(p("Éteintes ou à vérifier : " + eteintes.map((m) => m.marque + " (" + m.office + " " + m.numero + ", " + (m.statut || "statut inconnu") + ")").join(" ; ") + ".", { color: GRIS }));
      if ((M6.modeles || []).length) {
        corps.push(sous("Dessins et modèles déposés (base dessins et modèles de l’INPI)"));
        corps.push(tableau(["Objet", "Office", "Dépôt", "Modèle", "Classe", "Statut", "Déposant"], M6.modeles.map((m) => [m.objet, m.office, m.numero, m.reference, m.classes || "", m.statut || "à vérifier", m.deposant]), [], [26, 7, 12, 8, 8, 17, 22]));
      }
    }

    /* 7. urbanisme (envoi 12) */
    const U = ETAT.urba;
    corps.push(titre("7. Urbanisme"));
    corps.push(p("Relevé par URBA sur le Géoportail de l’urbanisme : document opposable, zone, zones d’aménagement concerté, servitudes d’utilité publique et prescriptions. Pour un vignoble, la zone attendue est agricole ; une zone constructible ou naturelle, une servitude ou une prescription sur une parcelle en vigne est à regarder, sauf la prescription qui protège le vignoble ou l’appellation (terrains en vigne, AOC), donnée pour mémoire. Le certificat d’urbanisme fait foi."));
    if (U) {
      if (U.docs.length) corps.push(p("Document(s) d’urbanisme : " + U.docs.join(" ; ") + (U.rnu ? " ; " + U.rnu + " parcelle(s) sous règlement national d’urbanisme" : "") + "."));
      if (U.zones.size) corps.push(tableau(["Zone", "Libellé", "Parcelles", "Dont en vigne"], [...U.zones].sort((a, b) => b[1].n - a[1].n).map(([k, e]) => [k, e.libelong, nf.format(e.n), nf.format(e.vigne)]), [2, 3], [15, 55, 15, 15]));
      if (U.lignes.length) { corps.push(sous("Parcelles à regarder"));
        corps.push(tableau(["Parcelle", "Commune", "Zone", "Servitudes et prescriptions", "À regarder"], U.lignes.map((x) => [x.ref, x.commune, x.zone, x.sp, x.m.join(" ; ")]), [], [16, 14, 10, 30, 30])); }
      else corps.push(p("Rien à regarder : parcelles en vigne en zone agricole, sans servitude ni autre prescription que la protection du vignoble."));
      if ((U.memoire || []).length) corps.push(p("Pour mémoire : " + nf.format(U.memoire.length) + " parcelle(s) sous prescription du document d’urbanisme protégeant le vignoble ou l’appellation (" + U.libMemoire.slice(0, 6).join(" ; ") + (U.libMemoire.length > 6 ? "…" : "") + "), situation normale d’un vignoble, non comptée à regarder."));
    } else corps.push(p("Relevé non effectué.", { italics: true, color: GRIS }));
    /* envoi 32 : accès et enclavement */
    const AC = ETAT.acces;
    if (AC) {
      corps.push(sous("Accès et enclavement"));
      corps.push(p("Indice tiré du plan cadastral, sans conclusion : les voies publiques et la plupart des chemins ruraux n’étant pas cadastrés, un îlot de parcelles de la société qui ne borde nulle part l’espace non cadastré (moins de 6 m) n’a pas d’accès apparent à une voie. " + nf.format(AC.ilots) + " îlot(s) examiné(s) ; " + AC.lignes.filter((x) => x.sur).length + " sans accès apparent ; " + AC.lignes.filter((x) => !x.sur).length + " à vérifier. Un ruisseau ou un défaut de dessin peut faire croire à un accès, un chemin d’exploitation cadastré à un enclavement. Code civil, art. 682 à 685-1 : passage sur les fonds voisins moyennant indemnité ; passage sur les terrains issus de la division si l’enclave en résulte ; assiette fixée par trente ans d’usage continu."));
      if (AC.lignes.length) corps.push(tableau(["Îlot (parcelles de la société)", "Commune", "Contenance (ha)", "Voisins (tiers)", "Constat"], AC.lignes.map((x) => [x.refs.join(", "), x.commune, ha(x.m2), x.tiers.slice(0, 8).join(", ") + (x.tiers.length > 8 ? "…" : ""), x.constat]), [2], [26, 14, 10, 22, 28]));
    }

    /* 8. bâtiments (envoi 8) */
    const B8 = ETAT.batiments;
    corps.push(titre("8. Bâtiments et autorisations d’urbanisme"));
    corps.push(p("Relevé par TRAVAUX sur les parcelles détenues en nature de sol : autorisations de la base Sitadel depuis 2013 et emprise bâtie selon le plan cadastral et selon la BD TOPO de l’IGN. Un permis relevé appelle la déclaration d’achèvement et l’attestation de conformité ; un bâti sans autorisation relevée appelle les autorisations antérieures ; un bâti relevé par l’IGN dépassant de plus de 5 % l’emprise du plan cadastral est à regarder (construction ou extension que le cadastre ne porte pas) ; une emprise IGN inférieure au cadastre n’est pas signalée. La date d’apparition dans la base de l’IGN n’est pas une date de construction."));
    if (B8 && B8.lignes && B8.lignes.length) corps.push(tableau(["Parcelle", "Commune", "Bâti cadastre (m²)", "Bâti IGN (m²)", "Autorisations depuis 2013", "À regarder"],
      B8.lignes.map((x) => [x.ref, x.commune, x.cadastre_m2 != null ? nf.format(x.cadastre_m2) : "—", x.ign_m2 != null ? nf.format(x.ign_m2) : "—", x.autorisations.join(" ; ") || "—", x.constats.join(" ; ") || "—"]), [2, 3], [15, 12, 10, 10, 25, 28]));
    else corps.push(p(B8 ? "Aucun bâtiment ni autorisation relevé sur les " + nf.format(B8.nbReleves || 0) + " parcelle(s) examinée(s)." : "Relevé non effectué."));

    /* 8. pièces */
    corps.push(titre("9. Pièces à réclamer au client"));
    pieces.forEach((x) => corps.push(puce(x)));
    /* envoi 31 : aides et engagements — règles relevées */
    const AI = ETAT.aides;
    if (AI && AI.regles.length) {
      corps.push(sous("Aides et engagements attachés aux vignes"));
      corps.push(p("Les aides publiques à la viticulture s’accompagnent d’engagements qui peuvent survivre au paiement et suivre la parcelle ou l’exploitation. VITIS ne les voit pas dans les données publiques ; règles relevées au 2 décembre 2026 dans les textes cités :"));
      AI.regles.forEach((r) => corps.push(puce(r.t + " (" + r.l + ")")));
    }

    /* 6. sources */
    /* 10. encépagement (envoi 18) : relevé du casier viticole et déclaration de récolte déposés */
    const C10 = ETAT.cvi, R10 = ETAT.cviRapprochement, D10 = ETAT.dr;
    corps.push(titre("10. Encépagement et pièces viticoles"));
    if (C10 && R10) {
      corps.push(p("Relevé du casier viticole informatisé n° " + (C10.cvi || "?") + ", extrait du " + (C10.edite_le || "?") + " : " + nf.format(C10.plantees.length) + " sous-parcelles plantées, " + ha(R10.tot) + " ha" + (C10.total_releve_m2 === R10.tot ? " (total identique à celui du relevé)" : "") + ", dont " + ha(R10.tot - R10.fermier) + " ha en propriété et " + ha(R10.fermier) + " ha en fermage. Âge moyen des vignes : " + Math.round(R10.ageMoy) + " ans ; densité moyenne : " + nf.format(Math.round(R10.denMoy)) + " pieds par hectare ; jeunes vignes de moins de quatre ans : " + ha(R10.jeunes) + " ha."));
      corps.push(tableau(["Cépage", "Surface (ha)", "Part", "Âge moyen", "Densité moyenne"], [...R10.cep].sort((a, b) => b[1].m2 - a[1].m2).map(([k, e]) => [k, ha(e.m2), Math.round(e.m2 / R10.tot * 100) + " %", e.ageM ? Math.round(e.ageP / e.ageM) + " ans" : "—", e.denM ? nf.format(Math.round(e.denP / e.denM)) : "—"]), [1, 2, 3, 4], [34, 16, 12, 16, 22]));
      /* envoi 24 : conformité des cépages et densités aux cahiers des charges de l'INAO */
      const K10 = ETAT.conformite;
      if (K10) { corps.push(sous("Conformité au cahier des charges (cépages, densités)"));
        corps.push(p(ha(K10.controle) + " ha contrôlés : " + ha(K10.conforme) + " ha conformes, " + ha(K10.transitoire) + " ha sous régime transitoire" + (K10.prochaine ? " (première échéance : récolte " + K10.prochaine + ")" : "") + ", " + ha(K10.nonConf) + " ha non conformes" + (K10.verifier ? ", " + ha(K10.verifier) + " ha à vérifier" : "") + (K10.horsChamp ? " ; " + ha(K10.horsChamp) + " ha non contrôlés (appellation sans règles intégrées)" : "") + ". Appellation contrôlée : celle du produit porté au relevé, à défaut la plus précise couvrant la parcelle. Hors champ : taille, palissage, hauteur de feuillage, charge, rendements ; seuls l’ODG et l’INAO se prononcent sur le droit à l’appellation."));
        corps.push(tableau(["Appellation", "Surface (ha)", "Règles de proportion", "Constat"], K10.proportions.map((x) => [x.aoc, ha(x.m2), x.regles.join(" ; "), x.m.join(" ; ") || "conforme"]), [1], [20, 12, 46, 22]));
        const lib = { non: "non conforme", verifier: "à vérifier", transitoire: "régime transitoire", conforme: "conforme" };
        if (K10.lignes.length) corps.push(tableau(["Parcelle", "Cépage", "Plantation", "Densité", "Appellation", "Constat"], K10.lignes.map((x) => [x.ref, x.cepage, x.campagne || "—", x.densite ? nf.format(x.densite) : "—", x.aoc, lib[x.niveau] + " : " + x.m.join(" ; ")]), [3], [15, 14, 11, 9, 13, 38]));
        corps.push(p("Textes appliqués : " + K10.textes.map((t) => "AOC « " + t.nom + " », cahier des charges homologué par " + t.texte).join(" ; ") + ".", { italics: true, color: GRIS })); }
      if (R10.nbLouees) corps.push(p("Supposées louées (déduction de VITIS) confirmées en fermage par le relevé : " + R10.confirmees + " sur " + R10.nbLouees + "."));
      if (R10.lignes.length) { corps.push(sous("Rapprochement avec le fichier des propriétaires : parcelles à regarder"));
        corps.push(tableau(["Parcelle", "Lieu-dit", "Plantée (m²)", "Faire-valoir", "À regarder"], R10.lignes.map((x) => [x.ref, x.lieu, x.m2 ? nf.format(x.m2) : "—", x.fv, x.m.join(" ; ")]), [2], [17, 17, 11, 15, 40])); }
    } else corps.push(p("Relevé du casier viticole non déposé : à réclamer.", { italics: true, color: GRIS }));
    if (D10 && D10.produits.length) { corps.push(sous("Déclaration de récolte, campagne " + (D10.campagne || "?")));
      corps.push(tableau(["Produit", "Surface (ha)", "Volume commercialisable (hl)", "Rendement (hl/ha)"], D10.produits.map((x) => [x.produit, ha(x.surface_m2), nf.format(x.commercialisable_hl), x.surface_m2 ? (x.commercialisable_hl / (x.surface_m2 / 10000)).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) : "—"]), [1, 2, 3], [34, 20, 26, 20])); }
    /* envoi 23 : baux ruraux déposés */
    const X10 = ETAT.bauxRapprochement;
    if (X10 && X10.baux.length) { corps.push(sous("Baux ruraux déposés"));
      corps.push(tableau(["Bail", "Preneur", "Parcelles", "Durée et terme", "Fermage", "À regarder"], X10.baux.map((x) => [(x.bailleur || "bailleur non lu") + (x.date ? ", acte du " + x.date.split("-").reverse().join("/") : "") + (x.notaire ? ", " + x.notaire : ""), (x.preneur || "?") + (x.siren ? " (SIREN " + x.siren + ")" : ""), x.n + " (" + ha(x.m2) + " ha)", x.terme, (x.fermage || "non lu") + (x.theorique ? " — " + x.theorique : ""), x.m.join(" ; ") || "—"]), [], [18, 15, 10, 18, 15, 24]));
      if (X10.fusion) corps.push(p(X10.fusion.texte, { italics: true }));
      if (X10.prixVins) corps.push(p("Fermages théoriques calculés sur l’arrêté préfectoral du " + (X10.prixVins.date ? X10.prixVins.date.split("-").reverse().join("/") : "?") + " fixant le prix annuel des vins, campagne " + (X10.prixVins.campagne || "?") + (X10.prixVins.modif ? ", modifié le " + X10.prixVins.modif.split("-").reverse().join("/") : "") + (X10.prixVins.bouteille ? " (frais de mise en bouteille : " + X10.prixVins.bouteille.toLocaleString("fr-FR") + " € HT)" : "") + ", selon l’arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde ; montants hors taxes, à comparer aux dernières quittances.", { italics: true, color: GRIS }));
      const pr = X10.parcelles.filter((x) => x.m.length);
      if (pr.length) corps.push(tableau(["Parcelle", "Bail", "Relevé CVI", "À regarder"], pr.map((x) => [x.ref, x.bail, x.cvi, x.m.join(" ; ")]), [], [18, 22, 20, 40]));
      if (X10.sansBail) corps.push(p(X10.sansBail + " parcelle(s) en fermage au relevé du casier sans bail déposé (" + ha(X10.sansBailM2) + " ha).")); }
    /* envoi 20 : attestation de délimitation de l'INAO (scannée, lue par lecture optique) */
    const I10 = ETAT.inao, Q10 = ETAT.inaoRapprochement;
    if (I10 && Q10) { corps.push(sous("Attestation de délimitation de l’INAO" + (I10.attestation ? " n° " + I10.attestation : "") + (I10.delivree_le ? " du " + I10.delivree_le : "")));
      corps.push(p(nf.format(I10.parcelles.length) + " parcelles attestées" + (I10.lecture === "optique" ? " (pièce scannée, lue par lecture optique)" : "") + " : " + nf.format(Q10.entier) + " entièrement en AOC, " + nf.format(Q10.partiel) + " partiellement, " + nf.format(Q10.hors) + " hors AOC."
        + (Q10.sansDetenues ? "" : " " + nf.format(Q10.retrouvees) + " retrouvées parmi les parcelles détenues ; " + nf.format(Q10.manquantes) + " parcelle" + (Q10.manquantes > 1 ? "s" : "") + " détenue" + (Q10.manquantes > 1 ? "s" : "") + " en vigne absente" + (Q10.manquantes > 1 ? "s" : "") + " de l’attestation.")
        + " L’attestation est la délimitation opposable ; la délimitation numérisée de la Géoplateforme, qui sert à la valorisation, n’est qu’informative."));
      if (Q10.lignes.length) corps.push(tableau(["Parcelle", "Lieu-dit", "Attestation", "Appellation", "À regarder"], Q10.lignes.map((x) => [x.ref, x.lieu, x.statut, x.aoc, x.m.join(" ; ")]), [], [17, 15, 13, 13, 42]));
    } else corps.push(p("Attestation de délimitation de l’INAO non déposée : à réclamer.", { italics: true, color: GRIS }));

    corps.push(titre("11. Sources et réserves"));
    [
      "Parcelles détenues : fichier des propriétaires des personnes morales (DGFiP), par REDPAR. Il ne connaît que la propriété.",
      "Appellations : délimitation parcellaire des AOC viticoles de l’INAO (Licence ouverte), par la Géoplateforme, à titre informatif. Les délimitations opposables sont celles des plans de l’INAO ; toutes les appellations ne sont pas encore numérisées.",
      "Vigne déclarée : registre parcellaire graphique (ASP), publié une fois par an avec environ un an de retard" + (campagne ? " ; campagne utilisée : " + campagne : "") + ".",
      "Protections : API Carto de l’IGN (Natura 2000, ZNIEFF, parcs, réserves) et Géoportail de l’urbanisme (servitudes AC1 et AC2).",
      "Barème des terres : même décision, tableaux 1 (terres libres) et 2 (terres louées) ; Groupe Safer, Agreste.",
      "Valorisation : barème indicatif de la valeur vénale moyenne des terres agricoles en 2025, tableau 4 (vignes), décision du 10 août 2026 (Journal officiel du 19 août 2026), article L. 312-4 du code rural et de la pêche maritime ; sources Groupe Safer et Agreste.",
      "Urbanisme : URBA (Géoportail de l’urbanisme, interface cartographique de l’IGN).",
      "Bâtiments : TRAVAUX (base Sitadel par le portail Koumoul ; plan cadastral et BD TOPO de l’IGN). Sitadel ne remonte pas avant 2013.",
      "Groupe : API Recherche d’entreprises (annuaire des entreprises, gouv.fr), dirigeants personnes morales.",
      "Sociétés liées et alerte de périmètre : BODACC (DILA, Licence ouverte 2.0), annonces commerciales de la société ; parcelles des sociétés liées par REDPAR (fichier des propriétaires des personnes morales).",
      "Actes et comptes annuels : Registre national des entreprises (INPI), par son interface de programmation, sous licence de réutilisation.",
      "Encépagement : relevé du casier viticole informatisé et déclaration de récolte (douanes), déposés par l’utilisateur et lus dans le navigateur ; seule la pièce fait foi.",
      "Accès et enclavement : plan cadastral (API Carto, IGN) ; code civil, art. 682 à 685-1.",
      "Aides et engagements : décisions FranceAgriMer INTV-GPASV-2026-47 (arrachage), INTV-GPASV-2026-02 (restructuration), INTV-GPASV-2026-06 (investissements) ; notice de la préfecture de la Gironde du 15 décembre 2023 (arrachage sanitaire) ; notice Telepac 2025 (engagements agro-environnementaux et bio).",
      "Ventes enregistrées : demandes de valeurs foncières de la DGFiP, jeu « DVF géolocalisées » d’Etalab (data.gouv.fr, Licence ouverte 2.0), fenêtre de cinq ans.",
      "SAFER et contrôle des structures : code rural (art. L. 143-1, L. 143-6 dans sa rédaction issue de la loi n° 2026-796 du 18 août 2026, L. 331-2, L. 333-1 et suivants), arrêté du préfet de la région Nouvelle-Aquitaine du 22 juillet 2024 (seuil d’agrandissement significatif), schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine du 6 septembre 2023 (R75-2023-09-06-00001 ; annexe 2, coefficients d’équivalence et groupes d’appellation).",
      "Fermages théoriques : arrêté préfectoral annuel fixant le prix des vins et arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde (recueil des actes administratifs de la préfecture), arrêté déposé par l’utilisateur et lu par lecture optique.",
      "Conformité des cépages et densités : cahiers des charges des AOC homologués, publiés au Bulletin officiel du ministère de l’Agriculture (versions en vigueur au 1er décembre 2026, indiquées en section 10).",
      "Baux ruraux : actes déposés par l’utilisateur, lus dans le navigateur (lecture optique jusqu’à la fin de l’acte quand ils sont scannés) ; seule la pièce fait foi.",
      "Délimitation : attestation de l’INAO déposée par l’utilisateur ; lue par lecture optique quand elle est scannée (tesseract.js, dans le navigateur) ; seule la pièce fait foi.",
      "Marques, dessins et modèles : bases de l’INPI (marques françaises, de l’Union européenne et internationales ; dessins et modèles français et internationaux), interface API PI.",
      "Géométrie des parcelles : cadastre (API Carto de l’IGN). Ce rapport ne remplace pas l’extrait cadastral officiel.",
    ].forEach((x) => corps.push(puce(x)));

    /* annexe : valorisation parcelle par parcelle */
    if (V && V.evaluees.length) {
      corps.push(new Paragraph({ children: [new PageBreak()] }));
      corps.push(titre("Annexe — valorisation parcelle par parcelle"));
      corps.push(tableau(["Parcelle", "Commune", "Appellation retenue", "Vigne (m²)", "Barème (k€/ha)", "Bas (€)", "Haut (€)"],
        V.evaluees.map((x) => [x.ref, x.commune, x.libelle + (x.source && x.source !== "Géoplateforme" ? " — attestation INAO" : ""), nf.format(x.base), nf.format(x.mini) + " à " + nf.format(x.maxi), nf.format(x.bas), nf.format(x.haut)]), [3, 4, 5, 6], [15, 13, 24, 10, 12, 13, 13]));
    }

    /* annexe : plans de cadastre, une page par commune (envoi 7) */
    if (outils && ImageRun) {
      const communes = new Map();
      lignes.forEach((r) => { if (!r.geometrie) return; const k = r.ref.slice(0, 5); if (!communes.has(k)) communes.set(k, (parRef.get(r.ref) || {}).commune || k); });
      [...communes].sort((a, b) => String(a[1]).localeCompare(String(b[1]))).forEach(([k, nomCommune]) => {
        let img = null; try { img = dessinerCommune(k, ETAT, outils); } catch (e) { img = null; }
        if (!img) return;
        corps.push(new Paragraph({ children: [new PageBreak()] }));
        corps.push(titre("Plan — " + nomCommune));
        corps.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: img.png, transformation: { width: 640, height: Math.round(640 * H_IMG / L_IMG) } })] }));
        corps.push(p([t("■ ", { color: BORDEAUX }), t("parcelle détenue en vigne   "), t("■ ", { color: "A9A3A5" }), t("autre parcelle détenue   "), t("□ ", { color: ORANGE, bold: true }), t("parcelle à regarder   "),
          t("■ ", { color: "1F5F9E" }), t("supposée louée   "), t("┅ ", { color: "1E9E4F", bold: true }), t("vigne déclarée au registre")], { before: 120 }));
        corps.push(p(nf.format(img.nb) + " parcelle(s) analysée(s)" + (img.nbLouees ? ", " + nf.format(img.nbLouees) + " supposée(s) louée(s)" : "") + ". Dessin établi à partir de la géométrie cadastrale (API Carto de l’IGN), sans valeur d’extrait officiel : le plan cadastral officiel se commande sur cadastre.gouv.fr.", { size: 17, italics: true, color: GRIS }));
      });
    }

    /* annexe : toutes les parcelles analysées */
    corps.push(new Paragraph({ children: [new PageBreak()] }));
    corps.push(titre("Annexe — parcelles analysées"));
    corps.push(tableau(["Parcelle", "Commune", "Cadastre (m²)", "Registre (m²)", "Appellations (part)"],
      lignes.map((r) => { const x = parRef.get(r.ref) || {};
        return [r.ref, x.commune || "", nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—",
          r.erreur ? "sans réponse" : ((r.appellations || {}).liste || []).map((a) => a.appellation + " " + Math.round(a.part * 100) + " %").join(", ")]; }), [2, 3], [17, 15, 12, 12, 44]));

    const pied = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      t("FIDAL Notaires — VITIS — " + (soc.denomination || "") + " — document de travail — page ", { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.CURRENT], font: POLICE, size: 16, color: GRIS }), t(" / ", { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], font: POLICE, size: 16, color: GRIS })] })] });
    const tete = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: ImageRun
      ? [new ImageRun({ data: octets(LOGO_FIDAL), transformation: { width: 73, height: 36 } })]
      : [t("FIDAL Notaires", { size: 16, bold: true, color: BORDEAUX })] })] });
    return new Document({ creator: "FIDAL Notaires — VITIS", title: "VITIS — " + (soc.denomination || ""),
      styles: { default: { document: { run: { font: POLICE, size: 20 } } } },
      sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, headers: { default: tete }, footers: { default: pied }, children: corps }] });
  }
  /* ---------- envoi 50 (04/12/2026, arbitrages de JFD du 03/12) : NOTE EXPRESS — NOTE INTERNE (Word) ----------
     Usage interne de l'étude seulement : synthèse, FOURCHETTE DE VALEUR (jamais sur la note client), TOUTES les alertes
     en détail, pièces ventilées en « déjà demandées » (date, destinataire) et « à demander ». Conservée dans la base
     VITIS avec la version du dossier dont elle est tirée (pas dans le Drive). Faits relevés, sans conclusion.
     extra = {pieces: piecesDuDossier(), version: n, auteur, notaire: "Prénom Nom", mode} */
  function construireNote(ETAT, d, extra) {
    extra = extra || {};
    const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
            Header, Footer, PageNumber, ImageRun } = d;
    const t = (texte, o = {}) => new TextRun({ text: String(texte == null ? "" : texte), font: POLICE, size: o.size || 20, bold: o.bold, italics: o.italics, color: o.color });
    const p = (texte, o = {}) => new Paragraph({ children: Array.isArray(texte) ? texte : [t(texte, o)], spacing: { after: o.after == null ? 120 : o.after, before: o.before || 0 }, alignment: o.align });
    const titre = (texte) => new Paragraph({ children: [t(texte, { size: 26, bold: true, color: BORDEAUX })], spacing: { before: 300, after: 120 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: BORDEAUX, space: 4 } } });
    const sous = (texte) => new Paragraph({ children: [t(texte, { size: 21, bold: true, color: BORDEAUX })], spacing: { before: 180, after: 80 } });
    const puce = (texte) => new Paragraph({ children: [t(texte)], bullet: { level: 0 }, spacing: { after: 60 } });
    const note = (texte) => p(texte, { size: 17, italics: true, color: GRIS, before: 60 });
    const bord = { style: BorderStyle.SINGLE, size: 4, color: "D9CDD0" };
    const cell = (texte, o = {}) => new TableCell({
      children: [new Paragraph({ children: [t(texte, { size: o.size || 17, bold: o.bold, color: o.color })], alignment: o.droite ? AlignmentType.RIGHT : AlignmentType.LEFT })],
      shading: o.fond ? { type: ShadingType.CLEAR, color: "auto", fill: o.fond } : undefined,
      borders: { top: bord, bottom: bord, left: bord, right: bord }, margins: { top: 40, bottom: 40, left: 70, right: 70 },
      width: o.largeur ? { size: o.largeur, type: WidthType.PERCENTAGE } : undefined });
    const tableau = (entetes, lignes, droites = [], largeurs = []) => new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ tableHeader: true, children: entetes.map((e, i) => cell(e, { bold: true, color: "FFFFFF", fond: BORDEAUX, droite: droites.includes(i), largeur: largeurs[i] })) })]
        .concat(lignes.map((l, j) => new TableRow({ children: l.map((v, i) => cell(v, { droite: droites.includes(i), fond: j % 2 ? "FAF6F7" : undefined, largeur: largeurs[i] })) }))) });
    const dfr = (x) => x ? new Date(x).toLocaleDateString("fr-FR") : "—";
    const eur = (x) => nf.format(Math.round(x || 0));

    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totCad = 0, totVigne = 0, campagne = null; const aoc = new Map();
    lignes.forEach((r) => {
      const x = parRef.get(r.ref) || {}; totCad += x.contenance_m2 || 0;
      if (r.rpg && r.rpg.vigne_m2) totVigne += r.rpg.vigne_m2;
      if (r.rpg && r.rpg.campagne) campagne = r.rpg.campagne;
      ((r.appellations || {}).liste || []).forEach((a) => { const e = aoc.get(a.appellation) || { n: 0, s: 0 }; e.n++; e.s += a.surface_m2; aoc.set(a.appellation, e); });
    });
    const louees = ETAT.louees || [], totLouees = louees.reduce((n, x) => n + (x.recouvre_m2 || 0), 0);
    const aRegarder = ETAT.aRegarder || [];
    const parMotif = new Map(); aRegarder.forEach((x) => x.m.forEach((m) => { const k = m.startsWith("sans réponse") ? "sans réponse" : m; parMotif.set(k, (parMotif.get(k) || 0) + 1); }));
    const prot = new Map(); (ETAT.protections || new Map()).forEach((l, ref) => l.forEach((x) => { const k = x.famille + "|" + x.nom, e = prot.get(k) || { famille: x.famille, nom: x.nom, refs: [], s: 0 };
      const r = (ETAT.resultats || new Map()).get(ref); e.refs.push(ref); e.s += (r && r.surface_calculee_m2 || 0) * x.part; prot.set(k, e); }));
    const nbDetenues = (ETAT.parcelles || []).length, contDetenue = (ETAT.parcelles || []).reduce((n, x) => n + (x.contenance_m2 || 0), 0);
    const V = ETAT.valorisation, TE = ETAT.terres, DV = ETAT.dvf;

    const corps = [];
    /* en-tête de la note */
    corps.push(p([t("NOTE EXPRESS — NOTE INTERNE", { size: 30, bold: true, color: BORDEAUX })], { after: 60 }));
    corps.push(p([t("Document interne à l’étude : ne pas transmettre au client (il comporte une fourchette de valeur et le détail des alertes).", { size: 18, bold: true, color: ORANGE })], { after: 200 }));
    corps.push(tableau(["Dossier", ""], [
      ["Société", (soc.denomination || "") + (soc.siren ? " — SIREN " + soc.siren : "")],
      ["Siège", soc.siege || "—"],
      ["Notaire responsable du dossier", extra.notaire || "non renseigné"],
      ["Version du dossier", extra.version ? "n° " + extra.version + " (analyse du " + auj() + ")" : "non enregistrée dans la base (analyse du " + auj() + ")"],
      ["Note tirée par", (extra.auteur || "non renseigné") + ", le " + auj()],
    ], [], [32, 68]));

    /* 1. synthèse */
    corps.push(titre("1. Synthèse"));
    corps.push(tableau(["Élément", "Valeur"], [
      ["Parcelles détenues (fichier des propriétaires)", nf.format(nbDetenues) + " parcelles — " + ha(contDetenue) + " ha"],
      ["Parcelles analysées", nf.format(lignes.length) + " — " + ha(totCad) + " ha au cadastre"],
      ["Vigne déclarée au registre parcellaire" + (campagne ? " (campagne " + campagne + ")" : ""), ha(totVigne) + " ha"],
      ["Parcelles supposées louées", nf.format(louees.length) + " parcelles — " + ha(totLouees) + " ha de vigne déclarée"],
      ["Appellations rencontrées", nf.format(aoc.size) + (aoc.size ? " (" + [...aoc].sort((a, b) => b[1].s - a[1].s).slice(0, 4).map(([n]) => n).join(", ") + (aoc.size > 4 ? "…" : "") + ")" : "")],
      ["Parcelles à regarder (écarts)", nf.format(aRegarder.length)],
      ["Protections relevées", nf.format(prot.size)],
      ["Encépagement", ETAT.cvi && ETAT.cviRapprochement ? "relevé du casier viticole déposé (" + ha(ETAT.cviRapprochement.tot) + " ha plantés)" : "relevé du casier viticole à réclamer"],
    ], [], [55, 45]));

    /* 2. fourchette de valeur (note interne seulement) */
    corps.push(titre("2. Fourchette de valeur indicative"));
    corps.push(p("Usage interne seulement : la fourchette, trop large pour être communiquée, ne figure jamais sur la note client. Barème indicatif de la valeur vénale des terres agricoles en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026), appliqué parcelle par parcelle.", { size: 18 }));
    const val = [];
    if (V) val.push(["Vignes (tableau 4)", V.evaluees.length ? nf.format(V.evaluees.length) + " parcelles, " + ha(V.surf) + " ha" : "aucune parcelle évaluée", V.evaluees.length ? eur(V.bas) + " €" : "—", V.evaluees.length ? eur(V.haut) + " €" : "—"]);
    if (TE) val.push(["Terres et prés détenus (tableaux 1 et 2)", nf.format(TE.detenues.n) + " parcelles, " + ha(TE.detenues.surf) + " ha", eur(TE.detenues.bas) + " €", eur(TE.detenues.haut) + " €"]);
    if (V && TE) val.push(["Total des parcelles détenues", "", eur((V.bas || 0) + TE.detenues.bas) + " €", eur((V.haut || 0) + TE.detenues.haut) + " €"]);
    if (val.length) corps.push(tableau(["Barème", "Base", "Bas", "Haut"], val, [2, 3], [36, 28, 18, 18]));
    if (val.length) corps.push(p("", { after: 40 }));
    else corps.push(p("Valorisation non calculée.", { italics: true, color: GRIS }));
    if (V && V.evaluees.length && V.parAoc) corps.push(tableau(["Appellation retenue (ligne du barème)", "Parcelles", "Vigne évaluée (ha)", "Bas (€)", "Haut (€)"],
      [...V.parAoc].sort((a, b) => b[1].haut - a[1].haut).map(([n, e]) => [n, nf.format(e.n), ha(e.s), eur(e.bas), eur(e.haut)]), [1, 2, 3, 4], [40, 12, 16, 16, 16]));
    if (V) { const n2 = [];
      if (V.sansVigne && V.sansVigne.length) n2.push(V.sansVigne.length + " parcelle(s) en vigne et en appellation sans vigne déclarée au registre : non évaluée(s).");
      if (V.nonDiffuse && V.nonDiffuse.length) n2.push(V.nonDiffuse.length + " parcelle(s) dont la ligne du barème n’est pas diffusée : non évaluée(s).");
      if (V.sansLigne && V.sansLigne.size) n2.push("Appellations sans ligne au barème dans le département : " + [...V.sansLigne.keys()].join(", ") + ".");
      n2.forEach((x) => corps.push(note(x))); }
    if (DV && DV.stats && DV.stats.length) {
      corps.push(sous("Ventes de vignes nues enregistrées (DVF, " + (DV.periode || []).join(", ") + ")"));
      corps.push(tableau(["Commune", "Ventes", "€/ha bas", "€/ha médian", "€/ha haut"], DV.stats.map((x) => [x.nom, nf.format(x.n), eur(x.bas), eur(x.med), eur(x.haut)]), [1, 2, 3, 4], [36, 10, 18, 18, 18]));
    }

    /* 3. alertes : toutes, en détail */
    const fam = [];   /* [famille, nombre, rendu()] */
    const RQ = ETAT.risques, G = ETAT.groupe, R6 = ETAT.rne, U = ETAT.urba, AC = ETAT.acces, B8 = ETAT.batiments,
      K10 = ETAT.conformite, R10 = ETAT.cviRapprochement, Q10 = ETAT.inaoRapprochement, X10 = ETAT.bauxRapprochement, A1 = ETAT.appreciation, AI = ETAT.aides;
    if (aRegarder.length) fam.push(["Écarts de surface et d’appellation", aRegarder.length, () => {
      corps.push(tableau(["Motif", "Parcelles"], [...parMotif].sort((a, b) => b[1] - a[1]).map(([m, n]) => [m, nf.format(n)]), [1], [82, 18]));
      corps.push(p("", { after: 60 }));
      corps.push(tableau(["Parcelle", "Commune", "Ce qui est à regarder", "Cadastre (m²)", "Registre (m²)"],
        aRegarder.map(({ r, p: x, m }) => [r.ref, x.commune || "", m.join(" ; "), nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—"]), [3, 4], [18, 15, 41, 13, 13])); }]);
    const L6 = ETAT.liens, al6 = L6 ? L6.societes_liees.filter((l) => l.parcelles) : [];
    if (al6.length || (L6 && L6.procedure_collective && L6.procedure_collective.en_cours)) fam.push(["Alerte de périmètre (sociétés liées au BODACC)", al6.length + (L6.procedure_collective && L6.procedure_collective.en_cours ? 1 : 0), () => {
      if (al6.length) corps.push(tableau(["Société liée", "SIREN", "Rôle", "Parcelles à son nom", "Alerte"], al6.map((l) => [l.denomination || "—", l.siren, l.roles.join(", ") || "à qualifier", nf.format(l.parcelles) + (l.vignes != null ? " (dont " + nf.format(l.vignes) + " en vigne)" : ""), l.motif]), [3], [22, 12, 14, 16, 36]));
      if (L6.procedure_collective && L6.procedure_collective.en_cours) corps.push(p("Procédure collective en cours : " + L6.procedure_collective.nature + " (" + new Date(L6.procedure_collective.date).toLocaleDateString("fr-FR") + ").", { bold: true })); }]);
    const SF = ETAT.surfaces;
    if (SF && SF.lignes.length) fam.push(["Contrôle des surfaces (cadastre, dessin, casier viticole)", SF.lignes.length, () => {
      corps.push(tableau(["Parcelle", "Cadastre (m²)", "Dessinée (m²)", "Plantée CVI (m²)", "Registre (m²)", "S’écarte", "Constat"],
        SF.lignes.map((x) => [x.ref, nf.format(x.cad), nf.format(x.des), x.cvi == null ? "—" : nf.format(x.cvi), x.rpg == null ? "—" : nf.format(x.rpg), x.source, x.constat]), [1, 2, 3, 4], [14, 9, 9, 9, 9, 12, 38])); }]);
    if (louees.length) fam.push(["Parcelles supposées louées (baux à réclamer)", louees.length, () => {
      corps.push(tableau(["Parcelle non détenue", "Commune", "Vigne déclarée (m²)", "D’un seul tenant avec"],
        louees.map((x) => [x.ref, x.commune || "", nf.format(x.recouvre_m2 || 0), (x.avec || []).join(", ")]), [2], [20, 18, 15, 47])); }]);
    if (prot.size) fam.push(["Protections patrimoniales et environnementales", prot.size, () => {
      corps.push(tableau(["Protection", "Nom", "Parcelles", "Surface touchée (ha)"],
        [...prot.values()].sort((a, b) => a.famille.localeCompare(b.famille) || b.s - a.s).map((e) => [e.famille, e.nom, nf.format(e.refs.length), ha(e.s)]), [2, 3], [30, 42, 12, 16])); }]);
    if (RQ && RQ.resume && RQ.resume.some((b) => b.rubriques.length)) fam.push(["État des risques", RQ.resume.filter((b) => b.rubriques.length).length, () => {
      corps.push(tableau(["Bien", "Rubriques qui concernent le bien"], RQ.resume.filter((b) => b.rubriques.length).map((b) => [b.bien + (b.jaune ? " (documentation incomplète)" : ""), b.rubriques.join(" ; ")]), [], [35, 65])); }]);
    if (U && U.lignes && U.lignes.length) fam.push(["Urbanisme", U.lignes.length, () => {
      corps.push(tableau(["Parcelle", "Commune", "Zone", "Servitudes et prescriptions", "À regarder"], U.lignes.map((x) => [x.ref, x.commune, x.zone, x.sp, x.m.join(" ; ")]), [], [16, 14, 10, 30, 30])); }]);
    const acc = AC && AC.lignes ? AC.lignes : [];
    if (acc.length) fam.push(["Accès et enclavement", acc.length, () => {
      corps.push(tableau(["Îlot (parcelles de la société)", "Commune", "Contenance (ha)", "Constat"], acc.map((x) => [x.refs.join(", "), x.commune, ha(x.m2), x.constat || (x.m || []).join(" ; ") || "sans accès apparent"]), [2], [36, 18, 14, 32])); }]);
    const bat = B8 && B8.lignes ? B8.lignes.filter((x) => (x.constats || []).length) : [];
    if (bat.length) fam.push(["Bâtiments et autorisations d’urbanisme", bat.length, () => {
      corps.push(tableau(["Parcelle", "Commune", "Autorisations depuis 2013", "À regarder"], bat.map((x) => [x.ref, x.commune, (x.autorisations || []).join(" ; ") || "—", x.constats.join(" ; ")]), [], [16, 14, 32, 38])); }]);
    if (G && G.chaine && G.chaine.length > 1) fam.push(["Groupe : sociétés de la chaîne", G.chaine.length - 1, () => {
      corps.push(tableau(["Niveau", "Société", "SIREN", "Lien avec le niveau inférieur"], G.chaine.map((m) => [String(m.niveau), m.denomination + (m.niveau ? "" : " (société auditée)"), m.siren, m.qualite_envers_le_niveau_inferieur || "—"]), [0], [10, 40, 15, 35])); }]);
    const rne = R6 && R6.lignes ? R6.lignes.filter((x) => x.erreur || !x.statuts || !x.compte) : [];
    if (rne.length) fam.push(["Registre national des entreprises", rne.length, () => {
      corps.push(tableau(["Société", "SIREN", "Constat"], rne.map((x) => [(x.denomination || "") + " — " + x.role, x.siren, x.erreur ? "non interrogé : " + x.erreur : [!x.statuts ? "aucuns statuts déposés" : "", !x.compte ? "aucun compte déposé" : ""].filter(Boolean).join(" ; ")]), [], [45, 15, 40])); }]);
    const conf = K10 && K10.lignes ? K10.lignes.filter((x) => x.niveau === "non" || x.niveau === "verifier") : [];
    if (conf.length) fam.push(["Conformité au cahier des charges (cépages, densités)", conf.length, () => {
      corps.push(tableau(["Parcelle", "Cépage", "Densité", "Appellation", "Constat"], conf.map((x) => [x.ref, x.cepage, x.densite ? nf.format(x.densite) : "—", x.aoc, (x.niveau === "non" ? "non conforme" : "à vérifier") + " : " + (x.m || []).join(" ; ")]), [2], [16, 16, 10, 18, 40])); }]);
    if (R10 && R10.lignes && R10.lignes.length) fam.push(["Casier viticole rapproché du fichier des propriétaires", R10.lignes.length, () => {
      corps.push(tableau(["Parcelle", "Lieu-dit", "Faire-valoir", "À regarder"], R10.lignes.map((x) => [x.ref, x.lieu, x.fv, x.m.join(" ; ")]), [], [18, 18, 16, 48])); }]);
    if (Q10 && Q10.lignes && Q10.lignes.length) fam.push(["Attestation de délimitation de l’INAO", Q10.lignes.length, () => {
      corps.push(tableau(["Parcelle", "Lieu-dit", "Attestation", "À regarder"], Q10.lignes.map((x) => [x.ref, x.lieu, x.statut, x.m.join(" ; ")]), [], [18, 16, 16, 50])); }]);
    const baux = X10 && X10.parcelles ? X10.parcelles.filter((x) => x.m.length) : [];
    if (baux.length || (X10 && X10.sansBail)) fam.push(["Baux ruraux déposés", baux.length + (X10.sansBail || 0), () => {
      if (baux.length) corps.push(tableau(["Parcelle", "Bail", "Relevé CVI", "À regarder"], baux.map((x) => [x.ref, x.bail, x.cvi, x.m.join(" ; ")]), [], [18, 22, 20, 40]));
      if (X10.sansBail) corps.push(p(X10.sansBail + " parcelle(s) en fermage au relevé du casier sans bail déposé (" + ha(X10.sansBailM2) + " ha).")); }]);
    if (DV && DV.historique && DV.historique.length) fam.push(["Mutations récentes des parcelles de la société (DVF)", DV.historique.length, () => {
      corps.push(tableau(["Date", "Nature", "Valeur (€)", "Parcelles de la société"], DV.historique.map((h) => [h.date.split("-").reverse().join("/"), h.nature, h.valeur != null ? eur(h.valeur) : "—", h.refs.join(", ")]), [2], [14, 20, 16, 50])); }]);
    if (A1 && A1.regles && A1.regles.length) fam.push(["SAFER et contrôle des structures (éléments d’appréciation)", A1.regles.length, () => {
      if (A1.sdrea && A1.sdrea.lignes && A1.sdrea.lignes.length) corps.push(p("Surface agricole pondérée estimée de la société : " + ha(A1.sdrea.ponderee) + " ha" + (A1.sdrea.excessif ? " (seuil d’agrandissement excessif : " + nf.format(A1.sdrea.excessif) + " ha)" : "") + "."));
      A1.regles.forEach((x) => corps.push(puce(x))); }]);
    if (AI && AI.regles && AI.regles.length) fam.push(["Aides et engagements attachés aux vignes", AI.regles.length, () => { AI.regles.forEach((r) => corps.push(puce(r.t + " (" + r.l + ")"))); }]);
    const M6 = ETAT.marques;
    if (M6 && M6.vigueur && M6.vigueur.length) fam.push(["Marques en vigueur (titularité à vérifier)", M6.vigueur.length, () => {
      corps.push(tableau(["Marque", "Office", "Numéro", "Statut", "Déposant ou titulaire"], M6.vigueur.map((m) => [m.marque, m.office, m.numero, m.statut, m.deposant]), [], [28, 10, 16, 20, 26])); }]);

    corps.push(titre("3. Alertes"));
    corps.push(p("Toutes les alertes relevées, sans conclusion, graduées par la liste préconfigurée des niveaux de risque (faible, moyen, élevé).", { size: 18 }));
    const VY = ETAT.voyants;
    if (VY) {
      corps.push(sous("Voyants par famille"));
      corps.push(tableau(["Famille", "Voyant", "Constat"], VY.familles.map((f) => [f.nom, f.couleur, f.phrase]), [], [24, 10, 66]));
      if (VY.alertes.length) { corps.push(sous("Alertes graduées (" + nf.format(VY.alertes.length) + " types)"));
        corps.push(tableau(["N°", "Alerte", "Niveau", "Nombre"], VY.alertes.slice().sort((a, b) => ({ eleve: 0, moyen: 1, faible: 2 })[a.niveau] - ({ eleve: 0, moyen: 1, faible: 2 })[b.niveau] || a.n - b.n)
          .map((x) => [String(x.n), x.lib, { eleve: "élevé", moyen: "moyen", faible: "faible" }[x.niveau], nf.format(x.nb)]), [0, 3], [7, 65, 14, 14]));
        corps.push(p("Seules les alertes de niveau élevé passent sur la note client, en points à vérifier.", { size: 17, italics: true, color: GRIS, before: 60 })); }
      corps.push(sous("Détail des alertes"));
    }
    if (fam.length) {
      corps.push(tableau(["Famille", "Nombre"], fam.map(([f, n]) => [f, nf.format(n)]), [1], [82, 18]));
      fam.forEach(([f, n, rendu], i) => { corps.push(sous("3." + (i + 1) + " " + f + " (" + nf.format(n) + ")")); rendu(); });
    } else corps.push(p("Aucune alerte relevée."));

    /* 4. pièces, ventilées */
    const pieces = extra.pieces || (ETAT.piecesTexte || []).map((x) => ({ libelle: x }));
    const demandees = pieces.filter((x) => x.statut === "demandee"), recues = pieces.filter((x) => x.statut === "recue"),
      aDemander = pieces.filter((x) => x.statut !== "demandee" && x.statut !== "recue");
    corps.push(titre("4. Pièces"));
    corps.push(p(nf.format(demandees.length) + " pièce" + (demandees.length > 1 ? "s" : "") + " déjà demandée" + (demandees.length > 1 ? "s" : "") + ", " + nf.format(aDemander.length) + " à demander" + (recues.length ? ", " + nf.format(recues.length) + " reçue" + (recues.length > 1 ? "s" : "") : "") + "."));
    corps.push(sous("4.1 Pièces déjà demandées"));
    if (demandees.length) corps.push(tableau(["Pièce", "Demandée le", "Destinataire", "Relances"],
      demandees.map((x) => [x.libelle, dfr(x.demandee_le), x.dest_nom || x.dest || "—", x.relances ? x.relances + " (dernière le " + dfr(x.derniere_relance) + ")" : "aucune"]), [], [52, 13, 18, 17]));
    else corps.push(p("Aucune pièce demandée à ce jour.", { italics: true, color: GRIS }));
    corps.push(sous("4.2 Pièces à demander"));
    if (aDemander.length) aDemander.forEach((x) => corps.push(puce(x.libelle)));
    else corps.push(p("Aucune pièce restant à demander.", { italics: true, color: GRIS }));
    if (recues.length) { corps.push(sous("4.3 Pièces reçues"));
      recues.forEach((x) => corps.push(puce(x.libelle + (x.recue_le ? " (reçue le " + dfr(x.recue_le) + ")" : "")))); }

    corps.push(titre("5. Sources et réserves"));
    corps.push(p("Note tirée des données publiques interrogées par VITIS (fichier des propriétaires des personnes morales, délimitation des appellations de l’INAO, registre parcellaire graphique, protections, urbanisme, bâtiments, annuaire des entreprises, registre national des entreprises, INPI, DVF) et des pièces déposées au dossier. Non exhaustive, à confirmer sur pièces. Le détail des sources figure au rapport d’audit.", { size: 18 }));

    const pied = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      t("FIDAL Notaires — VITIS — note interne — " + (soc.denomination || "") + " — ne pas transmettre — page ", { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.CURRENT], font: POLICE, size: 16, color: GRIS }), t(" / ", { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], font: POLICE, size: 16, color: GRIS })] })] });
    const tete = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: ImageRun
      ? [new ImageRun({ data: octets(LOGO_FIDAL), transformation: { width: 73, height: 36 } })]
      : [t("FIDAL Notaires", { size: 16, bold: true, color: BORDEAUX })] })] });
    return new Document({ creator: "FIDAL Notaires — VITIS", title: "VITIS — note interne — " + (soc.denomination || ""),
      styles: { default: { document: { run: { font: POLICE, size: 20 } } } },
      sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, headers: { default: tete }, footers: { default: pied }, children: corps }] });
  }
  racine.VITIS_NOTE_INTERNE = construireNote;
  /* ---------- envoi 54 (04/12/2026, arbitrages JFD du 03/12) : NOTE EXPRESS — NOTE CLIENT (PDF) ----------
     En-tête de l'étude, présentée comme un courrier ; références du notaire, SANS SIGNATURE (document « flash », qui ne doit
     pas se lire comme une garantie d'exhaustivité) ; SEULS les risques ÉLEVÉS, en « points à vérifier » formulés
     prudemment ; JAMAIS de fourchette de valeur ; pied de page validé par JFD. Construite avec jsPDF dans le navigateur.
     extra = {points: [phrases], notaire: {prenom, nom, courriel, telephone, fonction}, collaborateur: {...}, client: {...}} */
  const VOYANT_RVB = { canard: [14, 110, 107], jaune: [201, 154, 0], orange: [200, 101, 27], carmin: [155, 27, 48] };
  function construireNoteClient(ETAT, jsPDF, extra) {
    extra = extra || {};
    const propre = (t) => String(t == null ? "" : t).replace(/[  ]/g, " ").replace(/[ ]/g, " ");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const L = 210, G = 22, D = 22, larg = L - G - D, BAS = 270;
    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totVigne = 0, campagne = null; const aoc = new Map();
    lignes.forEach((r) => { if (r.rpg && r.rpg.vigne_m2) totVigne += r.rpg.vigne_m2; if (r.rpg && r.rpg.campagne) campagne = r.rpg.campagne;
      ((r.appellations || {}).liste || []).forEach((a) => { const e = aoc.get(a.appellation) || { s: 0 }; e.s += a.surface_m2; aoc.set(a.appellation, e); }); });
    const P = ETAT.parcelles || [], cont = P.reduce((n, x) => n + (x.contenance_m2 || 0), 0), vig = P.filter((x) => x.vigne), contV = vig.reduce((n, x) => n + (x.contenance_m2 || 0), 0);
    const nomC = (c) => c ? [c.prenom, c.nom].filter(Boolean).join(" ") : "";
    let y = 18;
    const R = BORDEAUX.match(/../g).map((h) => parseInt(h, 16));
    /* en-tête de l'étude */
    try { doc.addImage("data:image/png;base64," + LOGO_FIDAL, "PNG", G, y, 40, 20); } catch (e) { doc.setFont("helvetica", "bold"); doc.setFontSize(14); doc.text("FIDAL Notaires", G, y + 8); }
    doc.setFont("helvetica", "normal"); doc.setFontSize(9); doc.setTextColor(90, 90, 90);
    ["FIDAL Notaires", "3, place de la Madeleine", "75008 Paris"].forEach((t, i) => doc.text(t, L - D, y + 4 + i * 4.2, { align: "right" }));
    y += 32;
    /* destinataire */
    doc.setTextColor(0, 0, 0); doc.setFontSize(10.5);
    const dest = [nomC(extra.client) || "À l’attention de la direction", soc.denomination || "", soc.siege || ""].filter(Boolean);
    dest.forEach((t, i) => doc.text(propre(t), 112, y + i * 5)); y += dest.length * 5 + 8;
    doc.text(propre("Paris, le " + new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })), 112, y); y += 10;
    /* références */
    doc.setFontSize(9); doc.setTextColor(90, 90, 90);
    const n = extra.notaire || {}, c = extra.collaborateur || {};
    const refs = ["Affaire suivie par " + (nomC(n) ? "Maître " + nomC(n) + ", " + (n.fonction || "notaire") : "l’étude") + (n.courriel ? " — " + n.courriel : "") + (n.telephone ? " — " + n.telephone : "")];
    if (nomC(c)) refs.push("Collaborateur : " + nomC(c) + (c.courriel ? " — " + c.courriel : "") + (c.telephone ? " — " + c.telephone : ""));
    refs.forEach((t) => { doc.splitTextToSize(propre(t), larg).forEach((l) => { doc.text(l, G, y); y += 4.2; }); }); y += 4;
    doc.setTextColor(0, 0, 0); doc.setFont("helvetica", "bold"); doc.setFontSize(10.5);
    doc.splitTextToSize(propre("Objet : note d’information sur le patrimoine viticole de la société " + (soc.denomination || "") + (soc.siren ? " (SIREN " + soc.siren + ")" : "")), larg).forEach((l) => { doc.text(l, G, y); y += 5; });
    y += 4;
    const para = (t, o = {}) => {
      doc.setFont("helvetica", o.gras ? "bold" : "normal"); doc.setFontSize(o.taille || 10.5); doc.setTextColor(...(o.couleur || [0, 0, 0]));
      const ls = doc.splitTextToSize(propre(t), larg - (o.retrait || 0));
      ls.forEach((l, i) => { if (y > BAS) { doc.addPage(); y = 22; } if (i === 0 && o.puce) doc.text(o.puce, G, y); doc.text(l, G + (o.retrait || 0), y); y += (o.interligne || 5.2); });
      y += o.apres == null ? 2.5 : o.apres;
    };
    para("Madame, Monsieur,", { apres: 3 });
    para("Vous trouverez ci-après une première note d’information sur le patrimoine viticole de la société, établie à partir des données publiques consultées le " + new Date().toLocaleDateString("fr-FR") + ". Elle ne remplace pas l’examen des titres et des pièces, qui seul permettra de confirmer les éléments ci-dessous.");
    para("1. Le patrimoine relevé", { gras: true, couleur: R, apres: 1.5 });
    const ha = (m2) => (m2 / 10000).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const aocs = [...aoc].sort((a, b) => b[1].s - a[1].s).slice(0, 5).map(([k]) => k);
    [P.length + " parcelle(s) au nom de la société au fichier des propriétaires, pour " + ha(cont) + " ha, dont " + vig.length + " en nature de vigne (" + ha(contV) + " ha).",
      "Vigne déclarée au registre parcellaire graphique" + (campagne ? " (campagne " + campagne + ")" : "") + " : " + ha(totVigne) + " ha sur les parcelles analysées.",
      aocs.length ? "Appellations rencontrées : " + aocs.join(", ") + (aoc.size > 5 ? ", entre autres" : "") + "." : "Aucune appellation relevée sur les parcelles analysées."]
      .forEach((t) => para(t, { puce: "•", retrait: 5, apres: 1 }));
    y += 2;
    para("2. Points à vérifier", { gras: true, couleur: R, apres: 1.5 });
    const pts = extra.points || [];
    if (pts.length) pts.forEach((t, i) => para(t, { puce: (i + 1) + ".", retrait: 6, apres: 1.5 }));
    else para("Les données publiques consultées ne font pas apparaître de point de vigilance majeur, sous réserve de leur confirmation sur pièces.");
    y += 2;
    para("Ces points ne préjugent pas de la situation juridique des biens : ils signalent les vérifications à conduire en priorité. Nous restons à votre disposition pour tout complément et pour la suite de l’étude du dossier.");
    para("Nous vous prions d’agréer, Madame, Monsieur, l’expression de nos salutations distinguées.");
    /* pied de page validé par JFD, sur chaque page */
    const nb = doc.getNumberOfPages();
    for (let i = 1; i <= nb; i++) {
      doc.setPage(i); doc.setDrawColor(...R); doc.setLineWidth(0.3); doc.line(G, 282, L - D, 282);
      doc.setFont("helvetica", "italic"); doc.setFontSize(8.5); doc.setTextColor(90, 90, 90);
      doc.text(propre("Note d’information tirée des données publiques, non exhaustive, à confirmer sur pièces."), G, 287);
      doc.text(i + " / " + nb, L - D, 287, { align: "right" });
    }
    return doc;
  }
  racine.VITIS_NOTE_CLIENT = construireNoteClient;
  racine.VITIS_LOGO = LOGO_FIDAL;
  racine.VITIS_RAPPORT = construire;
  racine.VITIS_PLAN_COMMUNE = dessinerCommune;
})(typeof window !== "undefined" ? window : globalThis);
