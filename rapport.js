/* VITIS — rapport d'audit Word (envoi 4, 30/11/2026). Arbitrages : 13/11 « rapport d'audit Word sur la trame FIDAL, sur le
   modèle de MARTEAU, couleur d'accent BORDEAUX à la place du bleu » ; 16/11 « synthèse chiffrée d'une page en tête » ;
   30/11 rapport Word classé en premier rang, bordeaux n° 1 (#5E1224). Faits relevés seulement, sans conclusion (SAFER,
   marques, supposées louées). Envoi 5 : section valorisation (barème des vignes 2025). Construit dans le navigateur avec la bibliothèque docx 8.5.0, à partir de l'état de la page.
   Exposé : window.VITIS_RAPPORT(ETAT, docx) → Document. */
(function (racine) {
  const BORDEAUX = "5E1224", BORDEAUX_CLAIR = "F4E8EB", GRIS = "6B6266", ORANGE = "B8650F", POLICE = "Arial";
  const nf = new Intl.NumberFormat("fr-FR");
  const ha = (m2) => (m2 / 10000).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const auj = () => new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

  function construire(ETAT, d) {
    const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
            Header, Footer, PageNumber, PageBreak, HeadingLevel } = d;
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
    corps.push(p("", { after: 1600 }));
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
      ["Âge des vignes, cépages, densités", "à tirer du relevé du casier viticole réclamé au client"],
    ], [], [55, 45]));
    if (aoc.size) {
      corps.push(sous("Répartition par appellation"));
      corps.push(tableau(["Appellation", "Parcelles", "Surface comprise (ha)"], [...aoc].sort((a, b) => b[1].s - a[1].s).map(([n, e]) => [n, nf.format(e.n), ha(e.s)]), [1, 2], [60, 15, 25]));
      corps.push(p("Une parcelle relève souvent de plusieurs appellations emboîtées (régionale, sous-régionale, communale) : les surfaces ne s’additionnent pas d’une appellation à l’autre.", { size: 17, italics: true, color: GRIS, before: 80 }));
    }

    /* 2. valorisation indicative (envoi 5) */
    corps.push(titre("2. Valorisation indicative"));
    corps.push(p("Fourchette tirée du barème indicatif de la valeur vénale des vignes en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026, tableau 4 ; sources Groupe Safer et Agreste), parcelle par parcelle : l’appellation du barème la mieux valorisée parmi celles qui couvrent la parcelle, appliquée à la vigne déclarée au registre parcellaire, dans la limite de la surface comprise dans cette appellation. Seuls le minimum et le maximum du barème sont retenus, sans valeur moyenne. Valeurs hors taxes et frais d’acte, pour des vignes libres à la vente. Élément d’appréciation et non estimation : l’âge des vignes, l’encépagement et l’état du vignoble pèsent sur la valeur réelle."));
    if (V && V.evaluees.length) {
      corps.push(tableau(["Appellation retenue (ligne du barème)", "Parcelles", "Vigne évaluée (ha)", "Bas (€)", "Haut (€)"],
        [...V.parAoc].sort((a, b) => b[1].haut - a[1].haut).map(([n, e]) => [n, nf.format(e.n), ha(e.s), nf.format(e.bas), nf.format(e.haut)])
          .concat([["Total", nf.format(V.evaluees.length), ha(V.surf), nf.format(V.bas), nf.format(V.haut)]]), [1, 2, 3, 4], [40, 12, 16, 16, 16]));
      const notes = [];
      if (V.sansVigne.length) notes.push(V.sansVigne.length + " parcelle(s) en nature de vigne et en aire d’appellation sans vigne déclarée au registre : non évaluée(s).");
      if (V.nonDiffuse.length) notes.push(V.nonDiffuse.length + " parcelle(s) dont la ligne du barème n’est pas diffusée : non évaluée(s).");
      if (V.sansLigne.size) notes.push("Appellations sans ligne au barème dans le département : " + [...V.sansLigne.keys()].join(", ") + ".");
      notes.forEach((x) => corps.push(p(x, { size: 17, italics: true, color: GRIS, before: 60 })));
    } else corps.push(p("Aucune parcelle évaluée."));

    /* 3. écarts */
    corps.push(titre("3. Comparaison des surfaces et écarts"));
    corps.push(p("La surface du cadastre, celle de la parcelle dessinée et celle déclarée en vigne au registre parcellaire graphique doivent concorder. Un écart peut signaler une vigne arrachée ou non plantée, une déclaration erronée, ou une parcelle exploitée en partie seulement. Seuils retenus : 5 % et 100 m² entre cadastre et parcelle dessinée ; 10 % et 500 m² entre cadastre et vigne déclarée. Le relevé du casier viticole permettra de trancher."));
    if (parMotif.size) corps.push(tableau(["Motif", "Parcelles"], [...parMotif].sort((a, b) => b[1] - a[1]).map(([m, n]) => [m, nf.format(n)]), [1], [80, 20]));
    if (aRegarder.length) {
      corps.push(sous("Parcelles à regarder"));
      corps.push(tableau(["Parcelle", "Commune", "Ce qui est à regarder", "Cadastre (m²)", "Registre (m²)"],
        aRegarder.map(({ r, p: x, m }) => [r.ref, x.commune || "", m.join(" ; "), nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—"]), [3, 4], [18, 16, 40, 13, 13]));
    } else corps.push(p("Aucun écart relevé."));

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

    /* 7. pièces */
    corps.push(titre("7. Pièces à réclamer au client"));
    pieces.forEach((x) => corps.push(puce(x)));

    /* 6. sources */
    corps.push(titre("8. Sources et réserves"));
    [
      "Parcelles détenues : fichier des propriétaires des personnes morales (DGFiP), par REDPAR. Il ne connaît que la propriété.",
      "Appellations : délimitation parcellaire des AOC viticoles de l’INAO (Licence ouverte), par la Géoplateforme, à titre informatif. Les délimitations opposables sont celles des plans de l’INAO ; toutes les appellations ne sont pas encore numérisées.",
      "Vigne déclarée : registre parcellaire graphique (ASP), publié une fois par an avec environ un an de retard" + (campagne ? " ; campagne utilisée : " + campagne : "") + ".",
      "Protections : API Carto de l’IGN (Natura 2000, ZNIEFF, parcs, réserves) et Géoportail de l’urbanisme (servitudes AC1 et AC2).",
      "Valorisation : barème indicatif de la valeur vénale moyenne des terres agricoles en 2025, tableau 4 (vignes), décision du 10 août 2026 (Journal officiel du 19 août 2026), article L. 312-4 du code rural et de la pêche maritime ; sources Groupe Safer et Agreste.",
      "Groupe : API Recherche d’entreprises (annuaire des entreprises, gouv.fr), dirigeants personnes morales.",
      "Géométrie des parcelles : cadastre (API Carto de l’IGN). Ce rapport ne remplace pas l’extrait cadastral officiel.",
    ].forEach((x) => corps.push(puce(x)));

    /* annexe : valorisation parcelle par parcelle */
    if (V && V.evaluees.length) {
      corps.push(new Paragraph({ children: [new PageBreak()] }));
      corps.push(titre("Annexe — valorisation parcelle par parcelle"));
      corps.push(tableau(["Parcelle", "Commune", "Appellation retenue", "Vigne (m²)", "Barème (k€/ha)", "Bas (€)", "Haut (€)"],
        V.evaluees.map((x) => [x.ref, x.commune, x.libelle, nf.format(x.base), nf.format(x.mini) + " à " + nf.format(x.maxi), nf.format(x.bas), nf.format(x.haut)]), [3, 4, 5, 6], [15, 13, 24, 10, 12, 13, 13]));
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
    const tete = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [t("FIDAL Notaires", { size: 16, bold: true, color: BORDEAUX })] })] });
    return new Document({ creator: "FIDAL Notaires — VITIS", title: "VITIS — " + (soc.denomination || ""),
      styles: { default: { document: { run: { font: POLICE, size: 20 } } } },
      sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, headers: { default: tete }, footers: { default: pied }, children: corps }] });
  }
  racine.VITIS_RAPPORT = construire;
})(typeof window !== "undefined" ? window : globalThis);
