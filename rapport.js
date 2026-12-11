/* envoi 67 (04/12/2026) : surface en vigne de référence = relevé du casier, sinon nature de vigne au cadastre (vigneRef de la page) */
const VIGNE_REF = (r, x) => (typeof vigneRef === "function" ? vigneRef(r, x).m2 : (r.rpg && r.rpg.vigne_m2) || 0);
const LIB_VIGNE_REF = () => (typeof libVigneRef === "function" ? libVigneRef() : "registre parcellaire");
/* VITIS — rapport d'audit Word (envoi 4, 30/11/2026). Envoi 79 (07/12/2026) : nouveau logo réuni, sommaire après la garde, garde sans le nom de l'outil. Arbitrages : 13/11 « rapport d'audit Word sur la trame FIDAL, sur le
   modèle de MARTEAU, couleur d'accent BORDEAUX à la place du bleu » ; 16/11 « synthèse chiffrée d'une page en tête » ;
   30/11 rapport Word classé en premier rang, bordeaux n° 1 (#5E1224). Faits relevés seulement, sans conclusion (SAFER,
   marques, supposées louées). Envoi 13 : logo FIDAL Notaires (garde et en-tête). Envoi 7 : plans de cadastre par commune. Envoi 5 : section valorisation (barème des vignes 2025). Construit dans le navigateur avec la bibliothèque docx 8.5.0, à partir de l'état de la page.
   Exposé : window.VITIS_RAPPORT(ETAT, docx) → Document. */
(function (racine) {
  /* envoi 81 (07/12/2026, JFD « 2 ») : rapport d'audit et note interne au BLEU NUIT du nouveau logo (titres, filets, en-têtes de
     tableau), fonds et bordures de tableau en gris neutre ; le bordeaux ne reste que pour les vignes sur les plans (VIGNE) */
  const ACCENT = "0F2238", VIGNE = "5E1224", ACCENT_CLAIR = "ECEFF2", GRIS = "5C6670", ORANGE = "B8650F", POLICE = "Arial";
  /* envoi 143 : nombres et dates selon la langue du rapport (LANG, définie plus bas ; français par défaut) */
  const NF_FR = new Intl.NumberFormat("fr-FR"), NF_EN = new Intl.NumberFormat("en-GB");
  const nf = { format: (x) => (typeof LANG !== "undefined" && LANG === "en" ? NF_EN : NF_FR).format(x) };
  const ha = (m2) => (m2 / 10000).toLocaleString(typeof LANG !== "undefined" && LANG === "en" ? "en-GB" : "fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const auj = () => new Date().toLocaleDateString(typeof LANG !== "undefined" && LANG === "en" ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" });


  /* ---------- envoi 143 (07/12/2026, arbitrages de JFD du 07/12, vocal 19 h 47-19 h 48 et PC 22 h 36) : RAPPORT EN ANGLAIS ----------
     Même rapport, textes fixes traduits (table DICO, clé = texte français) ; termes de droit français gardés en français, avec une courte
     explication anglaise à la première occurrence (GLOSS) ; surfaces en ha, a, ca, note « 1 hectare = 2.471 acres » en tête et total en acres
     dans la ligne de périmètre. Les phrases produites par l'analyse (motifs, constats, phrases des familles) restent en français : envoi 144. */
  let LANG = "fr";
  const DICO = {
" an": " year",
"2. Valorisation indicative des vignes": "2. Indicative valuation of the vineyards",
"Page limitée à la valorisation des vignes.": "This page is limited to the valuation of the vines.",
"Elle n’évalue ni les bâtiments (chai, cuvier, logements), ni les stocks de vin, ni le matériel, ni les marques, ni les terres hors vigne : ce n’est pas une valeur du domaine ni des titres de la société.": "It does not value the buildings (winery, vat room, housing), the wine stocks, the equipment, the trade marks or the land other than vineyards: it is not a value of the estate or of the company's shares.",
"I. Composition et nature des vignes": "I. Composition and nature of the vines",
"Données du relevé du casier viticole": "Data from the casier viticole extract",
" édité le ": " issued on ",
", CVI n° ": ", CVI no. ",
" : ": ": ",
" ha plantés pour l’exploitation, dont ": " ha planted for the holding, of which ",
" ha sur les parcelles détenues par la société (base de la valorisation) et ": " ha on plots held by the company (basis of the valuation) and ",
" ha exploités sur des parcelles d’autrui (non évalués).": " ha farmed on plots owned by others (not valued).",
"Plantée (ha)": "Planted (ha)",
"Densité moyenne (pieds/ha)": "Average density (vines/ha)",
"moins de 4 ans (jeunes vignes)": "under 4 years (young vines)",
"4 à 14 ans": "4 to 14 years",
"15 à 29 ans": "15 to 29 years",
"30 ans et plus": "30 years and over",
"Âge des vignes": "Age of the vines",
"campagne de plantation non lue": "planting season not read",
"Âges calculés à partir de la campagne de plantation déclarée ; surfaces plantées du relevé, qui peuvent différer de la contenance cadastrale.": "Ages calculated from the declared planting season; planted areas from the extract, which may differ from the cadastral area.",
"Relevé du casier viticole non déposé : la composition exacte des vignes (cépages, âge, densités) n’est pas connue. La valorisation repose sur les parcelles en nature de vigne au cadastre, sans contrôle de ce qui est réellement planté ; elle reste à reprendre sur le relevé du casier.": "Casier viticole extract not filed: the exact composition of the vines (grape varieties, age, densities) is not known. The valuation relies on the plots shown as vineyard in the cadastre, without checking what is actually planted; it must be revisited on the casier extract.",
"II. Barème officiel : dernière et avant-dernière années": "II. Official scale: latest and previous years",
"Valeurs en euros par hectare, hors taxes et frais d’acte, pour des vignes libres à la vente. Dominante : prix le plus souvent pratiqué ; minimum : 95 % des prix sont supérieurs ; maximum : 5 % des prix sont supérieurs. Barème ": "Values in euros per hectare, exclusive of taxes and conveyancing costs, for vineyards sold with vacant possession. Dominant: price most often charged; minimum: 95% of prices are higher; maximum: 5% of prices are higher. Scale ",
"Barème ": "Scale ",
"Barème de l’année précédente non disponible : l’évolution ne peut pas être montrée.": "Previous year's scale not available: the change cannot be shown.",
"Ligne du barème": "Scale line",
"Année": "Year",
"Dominante": "Dominant",
"Minimum": "Minimum",
"Maximum": "Maximum",
"Évolution de la dominante": "Change in the dominant value",
"valeur imprimée incohérente": "inconsistent printed value",
"absente de l’année précédente": "not in the previous year",
"Barres : fourchette du minimum au maximum ; trait : dominante. Gris : ": "Bars: range from minimum to maximum; line: dominant value. Grey: ",
" ; bordeaux : ": "; burgundy: ",
" (huit lignes les plus étendues en surface)": " (the eight lines covering the largest areas)",
"Aucune ligne du barème appliquée : aucune parcelle évaluée.": "No scale line applied: no plot valued.",
"III. Synthèse : fourchettes par appellation": "III. Summary: ranges by appellation",
"Total des vignes évaluées": "Total of the vines valued",
"Total limité aux vignes évaluées : fourchette arithmétique, à titre indicatif, sans valeur moyenne.": "Total limited to the vines valued: arithmetical range, for information only, without an average value.",
"Audit du patrimoine viticole": "Wine estate audit",
"SIREN ": "SIREN ",
"Rapport établi le ": "Report prepared on ",
"Document de travail établi à partir de données publiques (fichier des propriétaires, délimitation parcellaire de l’INAO, registre parcellaire graphique, protections environnementales et patrimoniales). Les faits relevés le sont sans conclusion ; ils appellent les pièces réclamées au client.": "Working document prepared from public data (DGFiP fichier des propriétaires, INAO parcel delimitation, registre parcellaire graphique, environmental and heritage protections). The facts noted are reported without conclusion; they call for the documents requested from the client.",
"1. Synthèse": "1. Overview",
"Élément": "Item",
"Valeur": "Value",
"Parcelles détenues (fichier des propriétaires)": "Plots held (fichier des propriétaires)",
" parcelles — ": " plots — ",
" ha": " ha",
"Parcelles analysées": "Plots analysed",
" ha au cadastre": " ha in the cadastre",
"Surface en vigne (": "Vineyard area (",
"Vigne déclarée au registre parcellaire (aides PAC": "Vines declared in the registre parcellaire (CAP aid",
", campagne ": ", season ",
"Parcelles supposées louées": "Plots presumed leased",
" ha de vigne déclarée": " ha of declared vines",
"Appellations rencontrées": "Appellations found",
"Parcelles à regarder (écarts)": "Plots to review (discrepancies)",
"Protections relevées": "Protections found",
"Valeur indicative au barème des vignes 2025": "Indicative value, 2025 vineyard price scale",
" parcelles, ": " plots, ",
" ha de vigne évaluée)": " ha of vines valued)",
"non calculée": "not calculated",
"Valeur indicative au barème des terres 2025 (parcelles détenues non évaluées en vigne)": "Indicative value, 2025 farmland price scale (plots held not valued as vines)",
" parcelles)": " plots)",
"Âge des vignes, cépages, densités": "Age of vines, grape varieties, planting densities",
"à tirer du relevé du casier viticole réclamé au client": "to be taken from the casier viticole extract requested from the client",
"Voyants par famille": "Risk indicators by family",
"Canard : rien relevé ; jaune : risque faible ; orange : risque moyen ; carmin : risque élevé. Niveaux fixés par une liste préconfigurée, modifiable par l’administrateur général seulement.": "Teal: nothing found; yellow: low risk; orange: medium risk; crimson: high risk. Levels set by a preconfigured list, which only the general administrator may change.",
"Répartition par appellation": "Breakdown by appellation",
"Appellation": "Appellation",
"Parcelles": "Plots",
"Surface comprise (ha)": "Area included (ha)",
"Une parcelle relève souvent de plusieurs appellations emboîtées (régionale, sous-régionale, communale) : les surfaces ne s’additionnent pas d’une appellation à l’autre.": "A plot often falls within several nested appellations (regional, sub-regional, communal): areas do not add up from one appellation to another.",
"Éléments d’appréciation : droit de préemption de la SAFER et contrôle des structures": "Assessment factors: SAFER pre-emption right and contrôle des structures",
"VITIS ne conclut pas : l’acquéreur et la forme de l’opération ne sont pas forcément connus au moment de l’audit. Surface cadastrale détenue : ": "VITIS draws no conclusion: the purchaser and the form of the transaction are not necessarily known at the time of the audit. Cadastral area held: ",
" ha, dont ": " ha, of which ",
" ha de terres, prés, vignes et vergers et ": " ha of arable land, meadows, vineyards and orchards and ",
" ha de vigne au cadastre": " ha of vines in the cadastre",
" ; surface plantée au relevé du casier : ": "; area planted per the casier viticole extract: ",
" ha en fermage": " ha under fermage",
" parcelles supposées louées à la société": " plots presumed leased to the company",
" ; baux déposés au nom de la société, en place depuis ": "; leases filed in the company's name, in place for ",
" ans": " years",
"Département": "Département",
"Surface détenue (ha)": "Area held (ha)",
"Terres, prés, vignes (ha)": "Arable land, meadows, vines (ha)",
"Vigne au cadastre (ha)": "Vines in the cadastre (ha)",
"Surface agricole pondérée estimée de la société au sens du schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine (arrêté du préfet de région du 6 septembre 2023, annexe 2) : ": "Estimated weighted agricultural area of the company within the meaning of the schéma directeur régional des exploitations agricoles of Nouvelle-Aquitaine (regional prefect's order of 6 September 2023, annex 2): ",
" ha, ": " ha, ",
"au-delà du seuil d’agrandissement excessif de 140 ha": "above the excessive enlargement threshold of 140 ha",
"au-delà du seuil de contrôle de 70 ha et en deçà de 140 ha": "above the 70 ha control threshold and below 140 ha",
"en deçà du seuil de contrôle de 70 ha": "below the 70 ha control threshold",
". Base des vignes : ": ". Basis for vines: ",
"Catégorie (annexe 2)": "Category (annex 2)",
"Coefficient": "Coefficient",
"Surface réelle (ha)": "Actual area (ha)",
"Surface pondérée (ha)": "Weighted area (ha)",
" ha sans groupe au schéma (": " ha without a group in the schéma (",
"), comptés au groupe 1 : à confirmer auprès de la DDTM.": "), counted in group 1: to be confirmed with the DDTM.",
"Vergers détenus (": "Orchards held (",
" ha) non pondérés : coefficient selon l’espèce.": " ha) not weighted: coefficient depends on the species.",
"Terres et prés : contenance cadastrale des parcelles détenues, exploitées par la société ou louées. Surface de la société seule : l’opération s’apprécie au niveau du repreneur, toutes ses surfaces additionnées.": "Arable land and meadows: cadastral area of the plots held, farmed by the company or leased. Area of the company alone: the transaction is assessed at the level of the acquirer, with all its areas added together.",
"2. Valorisation indicative": "2. Indicative valuation",
"Fourchette tirée du barème indicatif de la valeur vénale des vignes en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026, tableau 4 ; sources Groupe Safer et Agreste), parcelle par parcelle : l’appellation du barème la mieux valorisée parmi celles qui couvrent la parcelle, appliquée à la surface en vigne (relevé du casier viticole s’il est déposé, sinon contenance des parcelles en nature de vigne au cadastre), dans la limite de la surface comprise dans cette appellation. Seuls le minimum et le maximum du barème sont retenus, sans valeur moyenne. Valeurs hors taxes et frais d’acte, pour des vignes libres à la vente. Élément d’appréciation et non estimation : l’âge des vignes, l’encépagement et l’état du vignoble pèsent sur la valeur réelle.": "Range taken from the indicative scale of the market value of vineyards in 2025 (decision of 10 August 2026, Journal officiel of 19 August 2026, table 4; sources Groupe Safer and Agreste), plot by plot: the best-valued appellation of the scale among those covering the plot, applied to the vineyard area (casier viticole extract if filed, otherwise the area of plots shown as vineyard in the cadastre), within the limit of the area included in that appellation. Only the minimum and maximum of the scale are used, without an average value. Values exclusive of taxes and conveyancing costs, for vineyards sold with vacant possession. An assessment factor, not a valuation: the age of the vines, the grape varieties and the condition of the vineyard affect the actual value.",
"Appellation retenue (ligne du barème)": "Appellation used (line of the scale)",
"Vigne évaluée (ha)": "Vines valued (ha)",
"Bas (€)": "Low (€)",
"Haut (€)": "High (€)",
"Attestation de délimitation de l’INAO": "INAO delimitation certificate",
" : elle prime sur la délimitation numérisée pour les parcelles qu’elle couvre ; ": ": it prevails over the digitised delimitation for the plots it covers; ",
" parcelle(s) évaluée(s) sur ses appellations": " plot(s) valued on its appellations",
", dont ": ", of which ",
" partiellement en AOC (surface comprise selon la Géoplateforme)": " partly within an AOC (area included per the Géoplateforme)",
" hors AOC, évaluée(s) au barème des terres": " outside the AOC, valued on the farmland scale",
". Source indiquée parcelle par parcelle en annexe.": ". Source given plot by plot in the appendix.",
" parcelle(s) en nature de vigne au cadastre et en aire d’appellation, absente(s) du relevé du casier : non évaluée(s).": " plot(s) shown as vineyard in the cadastre and within an appellation area, absent from the casier viticole extract: not valued.",
" parcelle(s) dont la ligne du barème n’est pas diffusée : non évaluée(s).": " plot(s) whose line of the scale is not published: not valued.",
"Appellations sans ligne au barème dans le département : ": "Appellations without a line in the scale for the département: ",
"Aucune parcelle évaluée.": "No plot valued.",
"Barème des terres (terres labourables et prairies naturelles)": "Farmland scale (arable land and natural meadows)",
"Même décision, tableaux 1 (terres libres) et 2 (terres louées), appliqués à la contenance cadastrale des parcelles détenues que le barème des vignes n’évalue pas (terres, prés, vignes non évaluées au barème des vignes, comptées comme terre nue) et, pour information, des parcelles supposées louées, qui ne sont pas détenues. Le barème étant découpé par région agricole, la région de chaque commune est choisie par l’étude ; à défaut, la fourchette est celle du département entier (plus bas minimum et plus haut maximum de ses régions agricoles). Le tableau 1 vise les terres d’au moins 70 ares.": "Same decision, tables 1 (vacant land) and 2 (leased land), applied to the cadastral area of the plots held that the vineyard scale does not value (arable land, meadows, vines not valued on the vineyard scale, counted as bare land) and, for information, to the plots presumed leased, which are not held. As the scale is divided by agricultural region, the region of each commune is chosen by the office; failing that, the range is that of the whole département (lowest minimum and highest maximum of its agricultural regions). Table 1 covers land of at least 70 ares.",
"Régions agricoles retenues : ": "Agricultural regions used: ",
"Catégorie": "Category",
"Contenance (ha)": "Area (ha)",
"Parcelles détenues": "Plots held",
"Supposées louées (pour information, non détenues)": "Presumed leased (for information, not held)",
"Parcelles détenues non couvertes par ce barème : ": "Plots held not covered by this scale: ",
"Ventes enregistrées (DVF)": "Recorded sales (DVF)",
"Demandes de valeurs foncières de la DGFiP (jeu « DVF géolocalisées », data.gouv.fr, Licence ouverte 2.0), période ": "DGFiP demandes de valeurs foncières (“DVF géolocalisées” dataset, data.gouv.fr, Licence ouverte 2.0), period ",
". Ventes de vignes nues : toutes les parcelles de la vente en nature de vigne, sans bâtiment, au moins 10 ares ; prix à l’hectare = valeur foncière rapportée à la surface. Une cession de parts ou d’actions n’y figure pas ; le prix peut comprendre des éléments non fonciers.": ". Sales of bare vineyards: all plots of the sale shown as vineyard, without buildings, at least 10 ares; price per hectare = land value divided by area. A transfer of shares is not included; the price may include non-land items.",
"Commune": "Commune",
"Ventes": "Sales",
"Surface vendue (ha)": "Area sold (ha)",
"€/ha bas": "€/ha low",
"€/ha médian": "€/ha median",
"€/ha haut": "€/ha high",
"Aucune vente de vignes nues dans les communes du portefeuille sur la période.": "No sale of bare vineyards in the communes of the portfolio over the period.",
"Mutations portant sur des parcelles de la société :": "Transfers of the company's plots:",
"Date": "Date",
"Nature": "Type",
"Valeur (€)": "Value (€)",
"Parcelles de la société": "Company's plots",
"Contenu": "Content",
"Aucune mutation publiée sur les parcelles de la société sur la période.": "No published transfer of the company's plots over the period.",
"Réponse incomplète : ": "Incomplete response: ",
"3. Comparaison des surfaces et écarts": "3. Comparison of areas and discrepancies",
"La surface du cadastre, celle de la parcelle dessinée et celle déclarée en vigne au registre parcellaire graphique doivent concorder. Un écart peut signaler une vigne arrachée ou non plantée, une déclaration erronée, ou une parcelle exploitée en partie seulement. Seuils retenus : 5 % et 100 m² entre cadastre et parcelle dessinée ; 10 % et 500 m² entre cadastre et vigne déclarée. Le relevé du casier viticole permettra de trancher.": "The cadastral area, the area of the plot as drawn and the vineyard area declared in the registre parcellaire graphique should match. A discrepancy may indicate grubbed-up or unplanted vines, an incorrect declaration, or a plot only partly farmed. Thresholds used: 5% and 100 m² between cadastre and drawn plot; 10% and 500 m² between cadastre and declared vines. The casier viticole extract will settle the point.",
"Motif": "Reason",
"Parcelles à regarder": "Plots to review",
"Parcelle": "Plot",
"Ce qui est à regarder": "What to review",
"Cadastre (m²)": "Cadastre (m²)",
"Registre (m²)": "Registre (m²)",
"Aucun écart relevé.": "No discrepancy found.",
"Contrôle des surfaces : cadastre, dessin, casier viticole": "Area check: cadastre, drawing, casier viticole",
"Pour chaque parcelle, la contenance du cadastre, la surface de la parcelle dessinée, la surface plantée au relevé du casier viticole et la vigne déclarée au registre parcellaire, qui départage quand le casier ne porte pas la parcelle. Une surface plantée inférieure à la contenance est normale ; quand deux sources concordent, celle qui s’écarte est désignée.": "For each plot, the cadastral area, the area of the drawn plot, the area planted per the casier viticole extract and the vines declared in the registre parcellaire, which decides where the casier does not show the plot. A planted area below the cadastral area is normal; where two sources match, the one that diverges is identified.",
" Relevé du casier non déposé.": " Casier viticole extract not filed.",
"Dessinée (m²)": "Drawn (m²)",
"Plantée CVI (m²)": "Planted CVI (m²)",
"S’écarte": "Diverges",
"Constat": "Finding",
"Les surfaces concordent.": "The areas match.",
"4. Parcelles supposées louées": "4. Plots presumed leased",
"Le registre parcellaire graphique est anonyme, mais une vigne déclarée d’un seul tenant l’est par un seul exploitant. Quand elle couvre à la fois des parcelles de la société et des parcelles qui ne sont pas à son nom, ces dernières sont exploitées par le même exploitant : si la société exploite elle-même ses vignes, elles sont probablement prises à bail ou mises à disposition. Fait relevé, sans conclusion. Une vigne louée séparée des parcelles de la société n’est pas repérée par ce moyen.": "The registre parcellaire graphique is anonymous, but a vineyard declared as a single block is declared by a single operator. Where it covers both plots of the company and plots not in its name, the latter are farmed by the same operator: if the company farms its own vines, they are probably leased or made available to it. A fact noted, without conclusion. A leased vineyard separate from the company's plots is not identified by this means.",
"Parcelle non détenue": "Plot not held",
"Contenance (m²)": "Area (m²)",
"Vigne déclarée (m²)": "Declared vines (m²)",
"D’un seul tenant avec": "Single block with",
"Aucune parcelle supposée louée.": "No plot presumed leased.",
"5. Protections patrimoniales et environnementales": "5. Heritage and environmental protections",
"Natura 2000, ZNIEFF, parcs, réserves naturelles, monuments historiques et leurs abords, sites inscrits ou classés. Faits relevés, sans conclusion. Les servitudes de monuments historiques et de sites ne ressortent que là où elles sont numérisées au Géoportail de l’urbanisme.": "Natura 2000, ZNIEFF, parks, nature reserves, historic monuments and their surroundings, listed or registered sites. Facts noted, without conclusion. Historic monument and site easements only appear where they are digitised in the Géoportail de l’urbanisme.",
"Protection": "Protection",
"Nom": "Name",
"Surface touchée (ha)": "Area affected (ha)",
"Aucune protection relevée sur les parcelles analysées.": "No protection found on the plots analysed.",
"État des risques (RISQUES)": "État des risques (RISQUES)",
"Rapport de synthèse et états des risques établis par RISQUES, un bien par commune": "Summary report and états des risques prepared by RISQUES, one property per commune",
" ; documents disponibles jusqu’au ": "; documents available until ",
"Bien": "Property",
"Rubriques qui concernent le bien": "Headings concerning the property",
" (documentation incomplète)": " (incomplete documentation)",
"aucune": "none",
"État des risques non commandé à RISQUES lors de cet audit.": "État des risques not ordered from RISQUES for this audit.",
"6. Groupe : remontée vers la société mère": "6. Group: tracing up to the parent company",
"Organigramme reconstitué à partir de l’annuaire officiel des entreprises, de dirigeant personne morale en dirigeant personne morale. Un dirigeant personne morale est un indice de contrôle, non une preuve de détention du capital ; le registre des bénéficiaires effectifs, d’accès restreint, les statuts et le registre des mouvements de titres sont réclamés.": "Organisation chart rebuilt from the official business directory, from corporate director to corporate director. A corporate director is an indication of control, not proof of shareholding; the register of beneficial owners (restricted access), the articles of association and the share transfer register are requested.",
"Niveau": "Level",
"Société": "Company",
"SIREN": "SIREN",
"Lien avec le niveau inférieur": "Link with the level below",
" (société auditée)": " (audited company)",
"Sociétés dirigées par les sociétés de la chaîne": "Companies managed by the companies of the chain",
"Dirigée par": "Managed by",
"Activité": "Activity",
"Groupe non recherché ou annuaire indisponible.": "Group not searched or directory unavailable.",
"Actes et comptes annuels déposés au Registre national des entreprises": "Deeds and annual accounts filed with the Registre national des entreprises",
"Derniers statuts déposés": "Latest articles filed",
"Actes": "Deeds",
"Derniers comptes (clôture)": "Latest accounts (year end)",
"non interrogé : ": "not queried: ",
"aucuns statuts déposés": "no articles filed",
"aucun compte déposé": "no accounts filed",
"Les pièces sont téléchargeables dans l’onglet Groupe de VITIS. Les actes et comptes déclarés confidentiels ne sont pas diffusés par le registre.": "The documents can be downloaded from the Group tab of VITIS. Deeds and accounts declared confidential are not released by the register.",
" société(s) au-delà de 20 non interrogée(s).": " company(ies) beyond 20 not queried.",
"Sociétés liées au BODACC et alerte de périmètre": "Companies linked in the BODACC and scope alert",
" société(s) citée(s) dans les ": " company(ies) cited in the ",
" annonces du BODACC de la société ; ": " BODACC notices of the company; ",
" avec des parcelles encore inscrites à leur nom au fichier des propriétaires (alerte de périmètre). Dénominations publiées : ": " with plots still registered in their name in the fichier des propriétaires (scope alert). Published names: ",
". Les rôles d’absorbante et d’absorbée sont lus dans le texte de l’avis, à confirmer sur l’acte ; aucune parcelle n’entre dans l’audit sans décision.": ". The roles of absorbing and absorbed company are read from the text of the notice and must be confirmed on the deed; no plot enters the audit without a decision.",
"Société liée": "Linked company",
"Rôle": "Role",
"Parcelles à son nom": "Plots in its name",
"Alerte de périmètre": "Scope alert",
"à qualifier": "to be qualified",
"non interrogé": "not queried",
" (dont ": " (of which ",
" en vigne, ": " vines, ",
" sur les communes du portefeuille)": " in the communes of the portfolio)",
"Procédure collective de la société : ": "Insolvency proceedings of the company: ",
", en cours.": ", ongoing.",
", close.": ", closed.",
"Marques déposées (base marques de l’INPI)": "Registered trade marks (INPI trade mark database)",
" marque": " trade mark",
" en vigueur, ": " in force, ",
" éteinte": " lapsed",
" ou à vérifier. Recherche par SIREN (marques françaises) et par dénomination : une marque d’une société homonyme peut apparaître, une marque déposée sous une ancienne dénomination peut manquer.": " or to be checked. Search by SIREN (French trade marks) and by name: a trade mark of a company with the same name may appear, a trade mark filed under a former name may be missing.",
" Réserves : ": " Reservations: ",
"Marque": "Trade mark",
"Office": "Office",
"Numéro": "Number",
"Statut": "Status",
"Classes": "Classes",
"Déposant ou titulaire": "Applicant or holder",
"Éteintes ou à vérifier : ": "Lapsed or to be checked: ",
"statut inconnu": "status unknown",
"Dessins et modèles déposés (base dessins et modèles de l’INPI)": "Registered designs (INPI designs database)",
"Objet": "Subject",
"Dépôt": "Filing",
"Modèle": "Design",
"Classe": "Class",
"Déposant": "Applicant",
"à vérifier": "to be checked",
"7. Urbanisme": "7. Town planning",
"Relevé par URBA sur le Géoportail de l’urbanisme : document opposable, zone, zones d’aménagement concerté, servitudes d’utilité publique et prescriptions. Pour un vignoble, la zone attendue est agricole ; une zone constructible ou naturelle, une servitude ou une prescription sur une parcelle en vigne est à regarder, sauf la prescription qui protège le vignoble ou l’appellation (terrains en vigne, AOC), donnée pour mémoire. Le certificat d’urbanisme fait foi.": "Survey by URBA on the Géoportail de l’urbanisme: applicable planning document, zone, ZAC (concerted development zones), public-interest easements and prescriptions. For a vineyard, the expected zone is agricultural; a building or natural zone, an easement or a prescription on a plot under vines is to be reviewed, except the prescription protecting the vineyard or the appellation (vineyard land, AOC), given for the record. The certificat d’urbanisme is authoritative.",
"Document(s) d’urbanisme : ": "Planning document(s): ",
" parcelle(s) sous règlement national d’urbanisme": " plot(s) under the règlement national d’urbanisme",
"Zone": "Zone",
"Libellé": "Description",
"Dont en vigne": "Of which vines",
"Servitudes et prescriptions": "Easements and prescriptions",
"À regarder": "To review",
"Rien à regarder : parcelles en vigne en zone agricole, sans servitude ni autre prescription que la protection du vignoble.": "Nothing to review: plots under vines in an agricultural zone, with no easement or prescription other than the protection of the vineyard.",
"Pour mémoire : ": "For the record: ",
" parcelle(s) sous prescription du document d’urbanisme protégeant le vignoble ou l’appellation (": " plot(s) under a prescription of the planning document protecting the vineyard or the appellation (",
"), situation normale d’un vignoble, non comptée à regarder.": "), the normal situation of a vineyard, not counted as to be reviewed.",
"Relevé non effectué.": "Survey not carried out.",
"Accès et enclavement": "Access and landlocking",
"Indice tiré du plan cadastral, sans conclusion : les voies publiques et la plupart des chemins ruraux n’étant pas cadastrés, un îlot de parcelles de la société qui ne borde nulle part l’espace non cadastré (moins de 6 m) n’a pas d’accès apparent à une voie. ": "Indication drawn from the cadastral plan, without conclusion: as public roads and most rural paths are not shown in the cadastre, a block of the company's plots that nowhere borders the non-cadastral space (less than 6 m) has no apparent access to a road. ",
" îlot(s) examiné(s) ; ": " block(s) examined; ",
" sans accès apparent ; ": " without apparent access; ",
" à vérifier. Un ruisseau ou un défaut de dessin peut faire croire à un accès, un chemin d’exploitation cadastré à un enclavement. Code civil, art. 682 à 685-1 : passage sur les fonds voisins moyennant indemnité ; passage sur les terrains issus de la division si l’enclave en résulte ; assiette fixée par trente ans d’usage continu.": " to be checked. A stream or a drawing error may suggest access, a cadastral farm track may suggest landlocking. Code civil, art. 682 to 685-1: right of way over neighbouring land against compensation; right of way over land resulting from a division if the landlocking results from it; route fixed by thirty years of continuous use.",
"Îlot (parcelles de la société)": "Block (company's plots)",
"Voisins (tiers)": "Neighbours (third parties)",
"8. Bâtiments et autorisations d’urbanisme": "8. Buildings and planning permissions",
"Relevé par TRAVAUX sur les parcelles détenues en nature de sol : autorisations de la base Sitadel depuis 2013 et emprise bâtie selon le plan cadastral et selon la BD TOPO de l’IGN. Un permis relevé appelle la déclaration d’achèvement et l’attestation de conformité ; un bâti sans autorisation relevée appelle les autorisations antérieures ; un bâti relevé par l’IGN dépassant de plus de 5 % l’emprise du plan cadastral est à regarder (construction ou extension que le cadastre ne porte pas) ; une emprise IGN inférieure au cadastre n’est pas signalée. La date d’apparition dans la base de l’IGN n’est pas une date de construction.": "Survey by TRAVAUX on the plots held: permissions in the Sitadel database since 2013 and built footprint per the cadastral plan and per the IGN BD TOPO. A permit found calls for the declaration of completion and the certificate of conformity; a building with no permission found calls for the earlier permissions; a building found by the IGN exceeding the cadastral footprint by more than 5% is to be reviewed (construction or extension not shown in the cadastre); an IGN footprint smaller than the cadastre is not reported. The date of appearance in the IGN database is not a construction date.",
"Bâti cadastre (m²)": "Built, cadastre (m²)",
"Bâti IGN (m²)": "Built, IGN (m²)",
"Autorisations depuis 2013": "Permissions since 2013",
"Aucun bâtiment ni autorisation relevé sur les ": "No building or permission found on the ",
" parcelle(s) examinée(s).": " plot(s) examined.",
"9. Pièces à réclamer au client": "9. Documents to request from the client",
"Aides et engagements attachés aux vignes": "Aid and commitments attached to the vines",
"Les aides publiques à la viticulture s’accompagnent d’engagements qui peuvent survivre au paiement et suivre la parcelle ou l’exploitation. VITIS ne les voit pas dans les données publiques ; règles relevées au 2 décembre 2026 dans les textes cités :": "Public aid to viticulture comes with commitments that may survive payment and follow the plot or the holding. VITIS cannot see them in public data; rules noted at 2 December 2026 in the texts cited:",
"10. Encépagement et pièces viticoles": "10. Grape varieties and wine documents",
"Relevé du casier viticole informatisé n° ": "Casier viticole informatisé (CVI) extract no. ",
", extrait du ": ", extracted on ",
" sous-parcelles plantées, ": " planted sub-plots, ",
" (total identique à celui du relevé)": " (total identical to the extract)",
" ha en propriété et ": " ha owned and ",
" ha en fermage. Âge moyen des vignes : ": " ha under fermage. Average age of vines: ",
" ans ; densité moyenne : ": " years; average density: ",
" pieds par hectare ; jeunes vignes de moins de quatre ans : ": " vines per hectare; young vines under four years: ",
" ha.": " ha.",
"Cépage": "Grape variety",
"Surface (ha)": "Area (ha)",
"Part": "Share",
"Âge moyen": "Average age",
"Densité moyenne": "Average density",
"Conformité au cahier des charges (cépages, densités)": "Compliance with the cahier des charges (grape varieties, densities)",
" ha contrôlés : ": " ha checked: ",
" ha conformes, ": " ha compliant, ",
" ha sous régime transitoire": " ha under transitional rules",
" (première échéance : récolte ": " (first deadline: harvest ",
" ha non conformes": " ha non-compliant",
" ha à vérifier": " ha to be checked",
" ha non contrôlés (appellation sans règles intégrées)": " ha not checked (appellation without integrated rules)",
". Appellation contrôlée : celle du produit porté au relevé, à défaut la plus précise couvrant la parcelle. Hors champ : taille, palissage, hauteur de feuillage, charge, rendements ; seuls l’ODG et l’INAO se prononcent sur le droit à l’appellation.": ". Appellation checked: that of the product shown in the extract, failing that the most precise one covering the plot. Out of scope: pruning, trellising, canopy height, load, yields; only the ODG and the INAO rule on the right to the appellation.",
"Règles de proportion": "Proportion rules",
"conforme": "compliant",
"non conforme": "non-compliant",
"régime transitoire": "transitional rules",
"Plantation": "Planting",
"Densité": "Density",
"Textes appliqués : ": "Texts applied: ",
"AOC « ": "AOC “",
" », cahier des charges homologué par ": "”, cahier des charges approved by ",
"Supposées louées (déduction de VITIS) confirmées en fermage par le relevé : ": "Presumed leased (VITIS inference) confirmed as fermage by the extract: ",
" sur ": " out of ",
"Rapprochement avec le fichier des propriétaires : parcelles à regarder": "Cross-check with the fichier des propriétaires: plots to review",
"Lieu-dit": "Lieu-dit",
"Plantée (m²)": "Planted (m²)",
"Faire-valoir": "Tenure",
"Relevé du casier viticole non déposé : à réclamer.": "Casier viticole extract not filed: to be requested.",
"Déclaration de récolte, campagne ": "Harvest declaration, season ",
"Produit": "Product",
"Volume commercialisable (hl)": "Marketable volume (hl)",
"Rendement (hl/ha)": "Yield (hl/ha)",
"Baux ruraux déposés": "Rural leases filed",
"Bail": "Lease",
"Preneur": "Tenant",
"Durée et terme": "Term and expiry",
"Fermage": "Rent (fermage)",
"bailleur non lu": "lessor not read",
", acte du ": ", deed of ",
" (SIREN ": " (SIREN ",
" ha)": " ha)",
"non lu": "not read",
"Fermages théoriques calculés sur l’arrêté préfectoral du ": "Theoretical rents calculated on the prefectoral order of ",
" fixant le prix annuel des vins, campagne ": " setting the annual price of wines, season ",
", modifié le ": ", amended on ",
" (frais de mise en bouteille : ": " (bottling costs: ",
" € HT)": " € excl. VAT)",
", selon l’arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde ; montants hors taxes, à comparer aux dernières quittances.": ", under the framework order of 8 December 2021 on the fermage regime in Gironde; amounts excluding VAT, to be compared with the latest rent receipts.",
"Relevé CVI": "CVI extract",
" parcelle(s) en fermage au relevé du casier sans bail déposé (": " plot(s) under fermage in the casier extract without a lease filed (",
" ha).": " ha).",
" du ": " of ",
" parcelles attestées": " certified plots",
" (pièce scannée, lue par lecture optique)": " (scanned document, read by OCR)",
" entièrement en AOC, ": " fully within the AOC, ",
" partiellement, ": " partly, ",
" hors AOC.": " outside the AOC.",
" retrouvées parmi les parcelles détenues ; ": " found among the plots held; ",
" parcelle": " plot",
" détenue": " held",
" en vigne absente": " under vines missing",
" de l’attestation.": " from the certificate.",
" L’attestation est la délimitation opposable ; la délimitation numérisée de la Géoplateforme, qui sert à la valorisation, n’est qu’informative.": " The certificate is the binding delimitation; the digitised delimitation of the Géoplateforme, used for the valuation, is for information only.",
"Attestation": "Certificate",
"Attestation de délimitation de l’INAO non déposée : à réclamer.": "INAO delimitation certificate not filed: to be requested.",
"11. Sources et réserves": "11. Sources and reservations",
"Parcelles détenues : fichier des propriétaires des personnes morales (DGFiP), par REDPAR. Il ne connaît que la propriété.": "Plots held: DGFiP fichier des propriétaires of legal entities, through REDPAR. It only records ownership.",
"Appellations : délimitation parcellaire des AOC viticoles de l’INAO (Licence ouverte), par la Géoplateforme, à titre informatif. Les délimitations opposables sont celles des plans de l’INAO ; toutes les appellations ne sont pas encore numérisées.": "Appellations: INAO parcel delimitation of wine AOCs (Licence ouverte), through the Géoplateforme, for information. The binding delimitations are those of the INAO plans; not all appellations are digitised yet.",
"Vigne déclarée : registre parcellaire graphique (ASP), publié une fois par an avec environ un an de retard": "Declared vines: registre parcellaire graphique (ASP), published once a year with about a one-year delay",
" ; campagne utilisée : ": "; season used: ",
"Protections : API Carto de l’IGN (Natura 2000, ZNIEFF, parcs, réserves) et Géoportail de l’urbanisme (servitudes AC1 et AC2).": "Protections: IGN API Carto (Natura 2000, ZNIEFF, parks, reserves) and Géoportail de l’urbanisme (AC1 and AC2 easements).",
"Barème des terres : même décision, tableaux 1 (terres libres) et 2 (terres louées) ; Groupe Safer, Agreste.": "Farmland scale: same decision, tables 1 (vacant land) and 2 (leased land); Groupe Safer, Agreste.",
"Valorisation : barème indicatif de la valeur vénale moyenne des terres agricoles en 2025, tableau 4 (vignes), décision du 10 août 2026 (Journal officiel du 19 août 2026), article L. 312-4 du code rural et de la pêche maritime ; sources Groupe Safer et Agreste.": "Valuation: indicative scale of the average market value of agricultural land in 2025, table 4 (vineyards), decision of 10 August 2026 (Journal officiel of 19 August 2026), article L. 312-4 of the code rural et de la pêche maritime; sources Groupe Safer and Agreste.",
"Urbanisme : URBA (Géoportail de l’urbanisme, interface cartographique de l’IGN).": "Town planning: URBA (Géoportail de l’urbanisme, IGN mapping interface).",
"Bâtiments : TRAVAUX (base Sitadel par le portail Koumoul ; plan cadastral et BD TOPO de l’IGN). Sitadel ne remonte pas avant 2013.": "Buildings: TRAVAUX (Sitadel database through the Koumoul portal; cadastral plan and IGN BD TOPO). Sitadel does not go back before 2013.",
"Groupe : API Recherche d’entreprises (annuaire des entreprises, gouv.fr), dirigeants personnes morales.": "Group: API Recherche d’entreprises (business directory, gouv.fr), corporate directors.",
"Sociétés liées et alerte de périmètre : BODACC (DILA, Licence ouverte 2.0), annonces commerciales de la société ; parcelles des sociétés liées par REDPAR (fichier des propriétaires des personnes morales).": "Linked companies and scope alert: BODACC (DILA, Licence ouverte 2.0), commercial notices of the company; plots of linked companies through REDPAR (fichier des propriétaires of legal entities).",
"Actes et comptes annuels : Registre national des entreprises (INPI), par son interface de programmation, sous licence de réutilisation.": "Deeds and annual accounts: Registre national des entreprises (INPI), through its programming interface, under a reuse licence.",
"Encépagement : relevé du casier viticole informatisé et déclaration de récolte (douanes), déposés par l’utilisateur et lus dans le navigateur ; seule la pièce fait foi.": "Grape varieties: casier viticole informatisé extract and harvest declaration (customs), filed by the user and read in the browser; only the document is authoritative.",
"Accès et enclavement : plan cadastral (API Carto, IGN) ; code civil, art. 682 à 685-1.": "Access and landlocking: cadastral plan (API Carto, IGN); code civil, art. 682 to 685-1.",
"Aides et engagements : décisions FranceAgriMer INTV-GPASV-2026-47 (arrachage), INTV-GPASV-2026-02 (restructuration), INTV-GPASV-2026-06 (investissements) ; notice de la préfecture de la Gironde du 15 décembre 2023 (arrachage sanitaire) ; notice Telepac 2025 (engagements agro-environnementaux et bio).": "Aid and commitments: FranceAgriMer decisions INTV-GPASV-2026-47 (grubbing-up), INTV-GPASV-2026-02 (restructuring), INTV-GPASV-2026-06 (investments); Gironde prefecture notice of 15 December 2023 (sanitary grubbing-up); Telepac 2025 notice (agri-environmental and organic commitments).",
"Ventes enregistrées : demandes de valeurs foncières de la DGFiP, jeu « DVF géolocalisées » d’Etalab (data.gouv.fr, Licence ouverte 2.0), fenêtre de cinq ans.": "Recorded sales: DGFiP demandes de valeurs foncières, Etalab “DVF géolocalisées” dataset (data.gouv.fr, Licence ouverte 2.0), five-year window.",
"SAFER et contrôle des structures : code rural (art. L. 143-1, L. 143-6 dans sa rédaction issue de la loi n° 2026-796 du 18 août 2026, L. 331-2, L. 333-1 et suivants), arrêté du préfet de la région Nouvelle-Aquitaine du 22 juillet 2024 (seuil d’agrandissement significatif), schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine du 6 septembre 2023 (R75-2023-09-06-00001 ; annexe 2, coefficients d’équivalence et groupes d’appellation).": "SAFER and contrôle des structures: code rural (art. L. 143-1, L. 143-6 as worded by law no. 2026-796 of 18 August 2026, L. 331-2, L. 333-1 et seq.), order of the prefect of the Nouvelle-Aquitaine region of 22 July 2024 (significant enlargement threshold), schéma directeur régional des exploitations agricoles of Nouvelle-Aquitaine of 6 September 2023 (R75-2023-09-06-00001; annex 2, equivalence coefficients and appellation groups).",
"Fermages théoriques : arrêté préfectoral annuel fixant le prix des vins et arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde (recueil des actes administratifs de la préfecture), arrêté déposé par l’utilisateur et lu par lecture optique.": "Theoretical rents: annual prefectoral order setting the price of wines and framework order of 8 December 2021 on the fermage regime in Gironde (collection of administrative acts of the prefecture), order filed by the user and read by OCR.",
"Conformité des cépages et densités : cahiers des charges des AOC homologués, publiés au Bulletin officiel du ministère de l’Agriculture (versions en vigueur au 1er décembre 2026, indiquées en section 10).": "Compliance of grape varieties and densities: approved AOC cahiers des charges, published in the Bulletin officiel of the Ministry of Agriculture (versions in force at 1 December 2026, shown in section 10).",
"Baux ruraux : actes déposés par l’utilisateur, lus dans le navigateur (lecture optique jusqu’à la fin de l’acte quand ils sont scannés) ; seule la pièce fait foi.": "Rural leases: deeds filed by the user, read in the browser (OCR to the end of the deed when scanned); only the document is authoritative.",
"Délimitation : attestation de l’INAO déposée par l’utilisateur ; lue par lecture optique quand elle est scannée (tesseract.js, dans le navigateur) ; seule la pièce fait foi.": "Delimitation: INAO certificate filed by the user; read by OCR when scanned (tesseract.js, in the browser); only the document is authoritative.",
"Marques, dessins et modèles : bases de l’INPI (marques françaises, de l’Union européenne et internationales ; dessins et modèles français et internationaux), interface API PI.": "Trade marks and designs: INPI databases (French, European Union and international trade marks; French and international designs), API PI interface.",
"Géométrie des parcelles : cadastre (API Carto de l’IGN). Ce rapport ne remplace pas l’extrait cadastral officiel.": "Plot geometry: cadastre (IGN API Carto). This report does not replace the official cadastral extract.",
"Annexe — valorisation parcelle par parcelle": "Appendix — valuation plot by plot",
"Appellation retenue": "Appellation used",
"Vigne (m²)": "Vines (m²)",
"Barème (k€/ha)": "Scale (k€/ha)",
" — attestation INAO": " — INAO certificate",
"Plan — ": "Map — ",
"Groupes de parcelles (unités foncières)": "Groups of plots (land units)",
"Groupe": "Group",
"Commune(s)": "Municipality(ies)",
"Cadastre (ha)": "Land register (ha)",
"Vigne (ha)": "Vines (ha)",
"Alertes": "Alerts",
"retouché à la main": "adjusted by hand",
"Annexe — parcelles analysées, par groupe": "Appendix — plots analysed, by group",
"Hors groupe": "Not in a group",
"Plan — groupe ": "Map — group ",
" parcelle(s) du groupe. Dessin établi à partir de la géométrie cadastrale (API Carto de l’IGN) ; les parcelles supposées louées d’un seul tenant avec le groupe sont dessinées en bleu.": " plot(s) in the group. Drawing based on the cadastral geometry (IGN Carto API); presumed leased plots adjoining the group are drawn in blue.",
"Un groupe réunit les parcelles d’un seul tenant (îlot) : limite commune d’au moins un mètre, une voie publique séparant deux groupes. Origine : ": "A group gathers plots forming a single block: a shared boundary of at least one metre, a public road separating two groups. Source: ",
"repris de FUSION": "taken from FUSION",
"calculés par VITIS": "computed by VITIS",
"parcelle détenue en vigne   ": "plot held under vines   ",
"autre parcelle détenue   ": "other plot held   ",
"parcelle à regarder   ": "plot to review   ",
"supposée louée   ": "presumed leased   ",
"vigne déclarée au registre": "vines declared in the registre",
" parcelle(s) analysée(s)": " plot(s) analysed",
" supposée(s) louée(s)": " presumed leased",
". Dessin établi à partir de la géométrie cadastrale (API Carto de l’IGN), sans valeur d’extrait officiel : le plan cadastral officiel se commande sur cadastre.gouv.fr.": ". Drawing made from the cadastral geometry (IGN API Carto), without the value of an official extract: the official cadastral plan can be ordered on cadastre.gouv.fr.",
"Annexe — filiation cadastrale (HISTO)": "Appendix — cadastral lineage (HISTO)",
"Filiation de chaque parcelle détenue, lue par HISTO dans les documents de filiation informatisés de la DGFiP": "Lineage of each plot held, read by HISTO in the DGFiP documents de filiation informatisés",
" (situation ": " (position at ",
". Le voyant est vert quand la filiation couvre trente ans, jaune dans les autres cas. La mention « information manquante » signale une parcelle dont HISTO n’a pas retrouvé la filiation : la recherche reste à mener. L’état hypothécaire fait seul foi.": ". The indicator is green when the lineage covers thirty years, yellow otherwise. The note “information missing” flags a plot whose lineage HISTO could not find: the search remains to be done. Only the état hypothécaire is authoritative.",
"Filiation": "Lineage",
"Remonte jusqu’à": "Goes back to",
"Mouvement dans les trente ans": "Change within thirty years",
"jaune — information manquante (": "yellow — information missing (",
"inform. ": "comput. ",
" de ": " from ",
"filiation à rechercher": "lineage to be researched",
"vérifier que le titre vise la parcelle sous sa référence actuelle": "check that the title deed refers to the plot under its current reference",
"état hypothécaire à obtenir": "état hypothécaire to be obtained",
"document d’arpentage n° ": "document d’arpentage no. ",
" à obtenir": " to be obtained",
"Annexe — parcelles analysées": "Appendix — plots analysed",
"Appellations (part)": "Appellations (share)",
"Plan A3 — ": "A3 map — ",
"Annexe — plans colorisés A3 — ": "Appendix — A3 coloured maps — ",
"Plan repris et validé dans PAINT. ": "Map revised and approved in PAINT. ",
"Réduction du plan A3 en couleur (PDF joint à l’archive du dossier, à imprimer en taille réelle pour l’échelle indiquée).": "Reduction of the A3 colour map (PDF attached to the case archive, to be printed at full size for the scale shown).",
"Plans colorisés A3 : non produits pour ce dossier. Ils se produisent depuis l’onglet Plans de VITIS, puis figurent en annexe de ce rapport.": "A3 coloured maps: not produced for this case. They are produced from the Maps tab of VITIS and then appear in the appendix of this report.",
"Sommaire": "Contents",
"Un clic sur un titre (Ctrl + clic dans Word) mène à la partie correspondante.": "A click on a heading (Ctrl + click in Word) leads to the corresponding section.",
"partie ": "section ",
"Détail : ": "Detail: ",
"Executive summary": "Executive summary",
"Périmètre : ": "Scope: ",
" ha, sur ": " ha, in ",
" commune": " commune",
" — données relevées le ": " — data as at ",
"Risque élevé": "High risk",
"Au moins un point est susceptible d’affecter la réalisation ou les conditions de l’opération : il appelle une vérification avant tout engagement.": "At least one point may affect the completion or the terms of the transaction: it calls for verification before any commitment.",
"Risque moyen": "Medium risk",
"Des points appellent des pièces ou une analyse ; à ce stade, ils ne mettent pas en cause la réalisation de l’opération.": "Some points call for documents or analysis; at this stage, they do not call into question the completion of the transaction.",
"Risque faible": "Low risk",
"Seules des vérifications de second rang sont relevées.": "Only second-tier checks are noted.",
"Aucun point relevé": "Nothing found",
"Rien n’est relevé au vu des sources interrogées.": "Nothing is noted on the basis of the sources consulted.",
"Verdict d’ensemble": "Overall verdict",
" type": " type",
" d’alerte relevé": " of alert found",
" élevé": " high",
" moyen": " medium",
" faible": " low",
"Aucune alerte.": "No alert.",
"Voyants non calculés : l’analyse du dossier est à lancer avant de produire ce rapport.": "Indicators not calculated: the analysis of the case must be run before producing this report.",
"Les ": "The ",
" alertes les plus lourdes": " most significant alerts",
"L’alerte relevée": "The alert found",
" cas": " case(s)",
" ; risque ": "; risk ",
"Pour l’opération : ": "For the transaction: ",
"point à vérifier sur pièces.": "point to be checked against documents.",
" autres alertes figurent dans les parties détaillées": " other alerts appear in the detailed sections",
"L’autre alerte figure dans la partie détaillée": "The other alert appears in the detailed section",
" du rapport.": " of the report.",
"Ce qui manque encore pour conclure": "What is still missing to conclude",
"demandée le ": "requested on ",
", non reçue": ", not received",
" relance": " reminder",
"jamais demandée": "never requested",
"Source : ": "Source: ",
"service sans réponse lors de l’analyse (": "service did not respond during the analysis (",
"erreur": "error",
"Registre parcellaire ou appellations": "Registre parcellaire or appellations",
"service sans réponse pour ": "service did not respond for ",
"non commandé lors de cet audit (commande à la demande)": "not ordered for this audit (ordered on request)",
"Raison de l’absence": "Reason for absence",
"Toutes les pièces attendues sont reçues et toutes les sources ont répondu.": "All expected documents have been received and all sources have responded.",
"Toutes les sources ont répondu. Liste des pièces non disponible : dossier non ouvert dans VITIS.": "All sources have responded. List of documents not available: case not opened in VITIS.",
"Liste des pièces non disponible : dossier non ouvert dans VITIS.": "List of documents not available: case not opened in VITIS.",
"vignes ": "vines ",
"terres ": "land ",
"Valeur indicative : ": "Indicative value: ",
" — estimation arithmétique, à titre indicatif (barèmes 2025).": " — arithmetical estimate, for information only (2025 scales).",
"Établi le ": "Prepared on ",
" par ": " by ",
" — version n° ": " — version no. ",
" du dossier": " of the case",
" — dossier non enregistré en base": " — case not saved in the database",
" — document de travail — page ": " — working document — page ",
" — page ": " — page ",
"Rapport établi à partir de données publiques (fichier des propriétaires, délimitation parcellaire de l’INAO, registre parcellaire graphique, protections environnementales et patrimoniales). Les faits relevés le sont sans conclusion ; ils appellent les pièces réclamées au client.": "Report prepared from public data (DGFiP fichier des propriétaires, INAO parcel delimitation, registre parcellaire graphique, environmental and heritage protections). The facts noted are reported without conclusion; they call for the documents requested from the client.",
"VITIS — ": "VITIS — ",
"faire établir la nature des droits sur titres ; à défaut, condition suspensive de justification de la pleine propriété.": "have the nature of the rights established from the title deeds; failing that, a condition precedent requiring proof of full ownership.",
"obtenir les titres ; condition suspensive de justification de la propriété, ou parcelles exclues du périmètre.": "obtain the title deeds; condition precedent requiring proof of ownership, or plots excluded from the scope.",
"faire publier le transfert de propriété au service de la publicité foncière avant la signature (condition suspensive).": "have the transfer of ownership registered with the land registry (service de la publicité foncière) before signing (condition precedent).",
"qualifier le lien avec la société ; inclure ou exclure expressément ces parcelles du périmètre de l’opération.": "qualify the link with the company; expressly include or exclude these plots from the scope of the transaction.",
"vérifier les pouvoirs des organes de la procédure et les autorisations requises avant toute signature.": "check the powers of the officers of the proceedings and the required authorisations before any signature.",
"vérification de second rang, sans incidence directe sur l’opération en principe.": "second-tier check, in principle with no direct effect on the transaction.",
"obtenir le relevé du casier ; ajuster la surface plantée retenue pour le prix.": "obtain the casier viticole extract; adjust the planted area used for the price.",
"explication à demander au vendeur ; sans incidence directe en principe.": "explanation to be requested from the seller; in principle no direct effect.",
"document d’arpentage ou rectification du cadastre à demander ; garantie de contenance à discuter.": "request a survey document (document d’arpentage) or a correction of the cadastre; area warranty to be discussed.",
"faire mettre à jour le casier viticole ; ajuster la surface plantée retenue pour le prix.": "have the casier viticole updated; adjust the planted area used for the price.",
"départager sur pièces (relevé du casier, document d’arpentage).": "settle on documents (casier viticole extract, survey document).",
"relancer l’analyse pour compléter le relevé.": "run the analysis again to complete the survey.",
"obtenir l’attestation de délimitation de l’INAO ; point de prix à négocier, voire condition suspensive.": "obtain the INAO delimitation certificate; price point to negotiate, or even a condition precedent.",
"obtenir l’attestation de délimitation de l’INAO ; incidence sur le prix à mesurer.": "obtain the INAO delimitation certificate; effect on the price to be measured.",
"point de prix à négocier sur les parcelles concernées.": "price point to negotiate on the plots concerned.",
"faire compléter l’attestation de l’INAO ; incidence sur le prix à mesurer.": "have the INAO certificate completed; effect on the price to be measured.",
"garantie du vendeur sur la conformité au cahier des charges ; point de prix à négocier (restructuration éventuelle).": "seller's warranty of compliance with the cahier des charges; price point to negotiate (possible replanting).",
"vérification à faire sur le relevé du casier et le cahier des charges.": "check to be made on the casier viticole extract and the cahier des charges.",
"vérifier l’échéance du régime transitoire et son incidence sur la revendication de l’appellation.": "check the end date of the transitional rules and its effect on claiming the appellation.",
"obtenir les baux ou conventions d’exploitation ; garantie du vendeur sur les conditions d’exploitation.": "obtain the leases or farming agreements; seller's warranty on the farming arrangements.",
"obtenir le bail rural ; sa poursuite conditionne l’exploitation après l’opération.": "obtain the rural lease; its continuation determines who may farm after the transaction.",
"clarifier le mode de faire-valoir ; un bail consenti à un tiers pèse sur la valeur libre.": "clarify the tenure; a lease granted to a third party weighs on the vacant-possession value.",
"confirmer sur le relevé du casier ; ajuster la surface plantée retenue pour le prix.": "confirm on the casier viticole extract; adjust the planted area used for the price.",
"vérifier terme, fermage et preneur ; garantie du vendeur sur l’état des baux.": "check term, rent and tenant; seller's warranty on the status of the leases.",
"obtenir l’agrément du bailleur avant la réalisation (condition suspensive).": "obtain the lessor's approval before completion (condition precedent).",
"vérifier les engagements attachés aux aides (reprise ou remboursement) ; garantie ou point de prix.": "check the commitments attached to the aid (assumption or repayment); warranty or price point.",
"mesurer l’incidence du classement sur l’usage viticole et sur la valeur.": "measure the effect of the zoning on wine-growing use and on value.",
"vérifier le règlement de zone ; sans incidence directe en principe.": "check the zone regulations; in principle no direct effect.",
"mesurer l’emprise de l’emplacement réservé ou de la ZAC ; condition suspensive ou point de prix.": "measure the extent of the reserved site or the ZAC; condition precedent or price point.",
"analyser les prescriptions ; incidence possible sur l’usage et la valeur.": "analyse the prescriptions; possible effect on use and value.",
"vérification de second rang.": "second-tier check.",
"établir un accès par titre (servitude de passage) ; condition suspensive à envisager.": "establish access by deed (right of way); a condition precedent may be considered.",
"vérifier l’accès sur place et sur titres.": "check access on site and on the title deeds.",
"obtenir la déclaration d’achèvement et l’attestation de non-contestation de la conformité ; garantie du vendeur.": "obtain the declaration of completion and the certificate of non-contestation of conformity; seller's warranty.",
"obtenir les autorisations d’urbanisme ; garantie du vendeur sur la régularité des constructions.": "obtain the planning permissions; seller's warranty on the lawfulness of the buildings.",
"vérification de second rang sur plan.": "second-tier check on the plan.",
"information de l’acquéreur ; sans incidence directe sur l’opération en principe.": "information for the purchaser; in principle no direct effect on the transaction.",
"analyser les prescriptions (travaux soumis à l’avis de l’architecte des Bâtiments de France).": "analyse the prescriptions (works subject to the opinion of the architecte des Bâtiments de France).",
"état des risques à annexer à l’acte ; information de l’acquéreur.": "état des risques to be appended to the deed; information for the purchaser.",
"obtenir les statuts et les comptes à jour.": "obtain up-to-date articles of association and accounts.",
"faire céder ou concéder la marque à la société ; condition de l’opération si la marque est essentielle.": "have the trade mark assigned or licensed to the company; a condition of the transaction if the trade mark is essential.",
"rapprocher le prix de la mutation récente de celui de l’opération.": "compare the price of the recent transfer with that of the transaction.",
"vérifier le droit de préemption de la SAFER et l’autorisation d’exploiter selon la forme retenue pour l’opération.": "check the SAFER pre-emption right and the farming authorisation according to the form chosen for the transaction.",
"faire renouveler la marque avant l’opération.": "have the trade mark renewed before the transaction.",
"vérifier que le titre de propriété vise la parcelle sous sa référence actuelle.": "check that the title deed refers to the plot under its current reference.",
"Annexe — filiation": "Appendix — cadastral lineage"
};
  Object.assign(DICO, { " € à ": " € to ", " à ": " to " });
  const L = (x) => (LANG === "en" && DICO[x] != null ? DICO[x] : x);
  /* envois 144 et 145 (07/12/2026, JFD « A ») : phrases produites par l'analyse (145 : contrôle des surfaces, accès, règles SAFER et aides, DVF) (noms des alertes, familles, motifs, constats, pièces à réclamer),
     traduites par une table fixe de remplacements, du plus long au plus court ; une phrase absente de la table reste en français */
  const DATA_EN = [["Cession des titres de la société : la préemption de la SAFER ne vise que la cession de la totalité des parts ou actions d’une société ayant pour objet principal l’exploitation ou la propriété agricole (art. L. 143-1). Toute cession de titres d’une société possédant ou exploitant du foncier agricole doit en outre être déclarée à la SAFER (loi n° 2021-1756 du 23 décembre 2021) ; une autorisation préfectorale est requise si le cessionnaire prend le contrôle de la société et dépasse, toutes surfaces détenues ou exploitées additionnées, le seuil d’agrandissement significatif : 140 ha en Nouvelle-Aquitaine (arrêté du préfet de région du 22 juillet 2024), après application des équivalences du schéma directeur régional.", "Transfer of the company's shares: the SAFER pre-emption only covers the transfer of all the shares of a company whose main purpose is farming or the ownership of agricultural land (art. L. 143-1). Any transfer of shares in a company owning or farming agricultural land must also be declared to the SAFER (law no. 2021-1756 of 23 December 2021); a prefectoral authorisation is required if the transferee takes control of the company and exceeds, with all the areas it holds or farms added together, the significant enlargement threshold: 140 ha in Nouvelle-Aquitaine (regional prefect's order of 22 July 2024), after applying the equivalences of the schéma directeur régional."], ["Contrôle des structures (autorisation d’exploiter, C. rur., art. L. 331-2) : en Nouvelle-Aquitaine, seuil de 70 ha de surface agricole utile pondérée (schéma directeur régional du 6 septembre 2023, zone 1) ; les vignes sont converties par les coefficients d’équivalence de l’annexe 2 du schéma (vignes d’AOP : groupe 1 × 3, groupe 2 × 6, groupe 3 × 10, groupe 4 × 16,9 ; autres vignes × 2,2 ; terres et prairies × 1) ; au-delà de 140 ha de surface pondérée par chef d’exploitation, l’agrandissement est réputé excessif (art. 5). L’opération s’apprécie au niveau de l’exploitant repreneur, toutes ses surfaces additionnées, inconnu à ce stade : la surface pondérée ci-dessus est celle de la société seule.", "Contrôle des structures (farming authorisation, code rural, art. L. 331-2): in Nouvelle-Aquitaine, threshold of 70 ha of weighted utilised agricultural area (schéma directeur régional of 6 September 2023, zone 1); vines are converted using the equivalence coefficients of annex 2 of the schéma (PDO vines: group 1 × 3, group 2 × 6, group 3 × 10, group 4 × 16.9; other vines × 2.2; arable land and meadows × 1); above 140 ha of weighted area per farm manager, the enlargement is deemed excessive (art. 5). The transaction is assessed at the level of the acquiring farmer, with all its areas added together, who is unknown at this stage: the weighted area above is that of the company alone."], ["Investissements vitivinicoles (appel à projets 2026) : l’aide n’est acquise que si l’investissement est conservé par le bénéficiaire, dans ses locaux, trois ans après le paiement final pour une PME, cinq ans sinon ; changement de propriété ou transfert d’activité à signaler, reversement au prorata de la durée non respectée ; la fusion-absorption au profit d’une entité éligible n’entraîne pas à elle seule de reversement ; pièces dix ans. Les appels à projets antérieurs fixent leurs propres règles.", "Wine investments (2026 call for projects): the aid is only acquired if the investment is kept by the beneficiary, on its premises, for three years after final payment for an SME, five years otherwise; a change of ownership or transfer of activity must be reported, with repayment pro rata to the period not complied with; a merger by absorption in favour of an eligible entity does not by itself trigger repayment; documents for ten years. Earlier calls for projects set their own rules."], ["Vente des biens : la SAFER dispose d’un droit de préemption sur l’aliénation à titre onéreux de biens à usage ou vocation agricole (C. rur., art. L. 143-1). Il ne peut s’exercer contre le preneur en place (ou son conjoint, partenaire ou descendant subrogé) qui exploite le bien depuis plus de trois ans, est titulaire du droit de préemption du preneur (art. L. 412-5) et exploite régulièrement au regard du contrôle des structures (art. L. 143-6, réécrit par la loi n° 2026-796 du 18 août 2026).", "Sale of the properties: the SAFER has a pre-emption right over any transfer for consideration of property used or intended for agriculture (code rural, art. L. 143-1). It cannot be exercised against the sitting tenant (or the tenant's spouse, partner or substituted descendant) who has farmed the property for more than three years, holds the tenant's pre-emption right (art. L. 412-5) and farms lawfully with regard to the contrôle des structures (art. L. 143-6, as rewritten by law no. 2026-796 of 18 August 2026)."], ["Les seuils cités sont ceux de la Nouvelle-Aquitaine (Gironde comprise) ; pour une autre région, voir l’arrêté du préfet de région et le schéma directeur régional. Seuils, équivalences et conditions de ces régimes évoluent : à vérifier sur les textes en vigueur à la date de l’opération ; la notification à la SAFER, la déclaration des cessions de titres et, le cas échéant, l’autorisation d’exploiter relèvent de la préparation de l’acte.", "The thresholds cited are those of Nouvelle-Aquitaine (including Gironde); for another region, see the regional prefect's order and the schéma directeur régional. Thresholds, equivalences and conditions of these regimes change: to be checked against the texts in force at the date of the transaction; notification to the SAFER, declaration of share transfers and, where applicable, the farming authorisation are part of the preparation of the deed."], ["Arrachage sanitaire en Gironde (2023-2025, 6 000 € par hectare, État, interprofession et Région) : pour le volet renaturation ou boisement, maintien en zone naturelle ou en bois pendant au moins vingt ans et renonciation aux autorisations de replantation ; tout acquéreur ultérieur d’une superficie aidée qui ne respecte pas ces engagements est sanctionné à hauteur de l’aide, majorée de 10 %.", "Sanitary grubbing-up in Gironde (2023-2025, €6,000 per hectare, State, interprofession and Region): for the renaturation or afforestation strand, the land must remain natural or wooded for at least twenty years and replanting authorisations are waived; any later acquirer of a subsidised area who does not comply with these commitments is penalised in the amount of the aid, increased by 10%."], ["Arrachage définitif aidé (FranceAgriMer, 4 000 € par hectare) : les surfaces arrachées ne donnent pas d’autorisation de replantation ; pour le dispositif 2026-2027, le bénéficiaire s’engage à ne pas demander d’autorisation de plantation nouvelle pendant les dix campagnes qui suivent l’arrachage et renonce à celles qu’il détient ; pièces et contrôles pendant dix ans.", "Subsidised permanent grubbing-up (FranceAgriMer, €4,000 per hectare): the areas grubbed up give no replanting authorisation; under the 2026-2027 scheme, the beneficiary undertakes not to apply for new planting authorisations for the ten seasons following the grubbing-up and waives those it holds; documents and checks for ten years."], ["Engagements agro-environnementaux et aides à l’agriculture biologique (PAC 2023-2027) : engagements de cinq ans ; quand l’exploitant perd la maîtrise d’une terre engagée, il déclare la cession sous Telepac, avec reprise de l’engagement par le repreneur, sinon résiliation, qui peut entraîner des remboursements et des pénalités.", "Agri-environmental commitments and organic farming aid (CAP 2023-2027): five-year commitments; when the farmer loses control of committed land, the transfer is declared on Telepac, with the commitment taken over by the acquirer, otherwise termination, which may lead to repayments and penalties."], ["Restructuration et reconversion du vignoble (campagne 2025-2026) : la décision ne fixe pas de durée de maintien des plantations aidées ; pièces à conserver jusqu’à la fin de la cinquième année civile suivant le paiement final ; contrôles possibles après paiement.", "Vineyard restructuring and conversion (2025-2026 season): the decision sets no minimum period for keeping the subsidised plantings; documents to be kept until the end of the fifth calendar year following final payment; checks possible after payment."], ["Engagements agro-environnementaux ou d’aide à l’agriculture biologique en cours (déclaration PAC) : mesures, parcelles, année de souscription ; leur transfert au repreneur se déclare sous Telepac, à défaut la résiliation peut entraîner des remboursements.", "Ongoing agri-environmental or organic farming aid commitments (CAP declaration): measures, plots, year of subscription; their transfer to the acquirer is declared on Telepac, otherwise termination may lead to repayments."], ["Les parcelles relevées figurent au nom de la société en pleine propriété au fichier des propriétaires ; aucune société liée au BODACC ne conserve de parcelles à son nom et aucune procédure collective n’est publiée.", "The plots found are recorded in the company's name in full ownership in the fichier des propriétaires; no company linked in the BODACC retains plots in its name and no insolvency proceedings are published."], ["Les dépôts au registre national des entreprises sont à jour, les marques relevées sont au nom de la société et aucune mutation récente des parcelles n’apparaît dans les données de valeurs foncières.", "Filings with the Registre national des entreprises are up to date, the trade marks found are in the company's name and no recent transfer of the plots appears in the land value data."], ["Les parcelles relevées sont classées en zone agricole ou viticole, sans servitude d’utilité publique relevée, et des autorisations d’urbanisme sont recensées pour les constructions relevées.", "The plots found are zoned agricultural or wine-growing, with no public-interest easement found, and planning permissions are recorded for the buildings found."], ["Attestation de délimitation parcellaire de l’INAO pour les parcelles en vigne (situation de chaque parcelle au regard des aires d’appellation, avec plan) : seule délimitation opposable.", "INAO parcel delimitation certificate for the plots under vines (position of each plot with regard to the appellation areas, with plan): the only binding delimitation."], ["Copies des documents d’arpentage, à demander par écrit au service du cadastre avec les extraits de matrice, pour reconstituer la filiation au-delà de l’arrêt relevé par HISTO", "Copies of the survey documents (documents d’arpentage), to be requested in writing from the cadastre office with the extracts of the land register, to rebuild the lineage beyond the break found by HISTO"], ["Les parcelles en vigne sont comprises dans une aire d’appellation et, au vu des pièces déposées, conformes au cahier des charges pour les cépages et les densités contrôlés.", "The plots under vines lie within an appellation area and, on the documents filed, comply with the cahier des charges for the grape varieties and densities checked."], ["Les bénéficiaires personnes morales des aides de la PAC sont publiés par l’Agence de services et de paiement, avec le montant par mesure : recherche par nom de la société.", "Corporate beneficiaries of CAP aid are published by the Agence de services et de paiement, with the amount per measure: search by company name."], ["cadastre et dessin divergent ; parcelle absente du relevé du casier et sans vigne déclarée au registre : extrait cadastral et documents d’arpentage à réclamer", "cadastre and drawing diverge; plot absent from the casier extract and with no vines declared in the registre: cadastral extract and survey documents (documents d’arpentage) to be requested"], ["Des écarts de surface mineurs sont relevés entre cadastre, dessin et registre ; ils appellent une explication sans mettre en cause la consistance du domaine", "Minor area discrepancies are found between cadastre, drawing and registre; they call for an explanation without calling into question the extent of the estate"], ["Des écarts significatifs sont relevés entre les surfaces : la consistance du vignoble est à confirmer sur le relevé du casier et les documents d’arpentage", "Significant area discrepancies are found: the extent of the vineyard must be confirmed on the casier viticole extract and the survey documents"], ["Périmètre : actes de fusion, d’apport ou de cession et justificatifs de publication au fichier immobilier pour les parcelles encore inscrites au nom de ", "Scope: merger, contribution or transfer deeds and evidence of registration in the land register for the plots still registered in the name of "], ["Aucune protection patrimoniale ou environnementale ni rubrique de l’état des risques ne concerne les parcelles analysées, au vu des bases interrogées.", "No heritage or environmental protection and no heading of the état des risques concerns the plots analysed, on the basis of the databases consulted."], ["Le mode de faire-valoir relevé est cohérent : parcelles en faire-valoir direct, ou baux déposés concordants avec le casier, sans engagement relevé.", "The tenure found is consistent: plots farmed directly, or leases filed consistent with the casier, with no commitment found."], ["Le mode de faire-valoir relevé est discordant avec les titres ou le casier : le droit d’exploiter les parcelles est à établir avant toute opération", "The tenure found is inconsistent with the title deeds or the casier: the right to farm the plots must be established before any transaction"], ["déclarée en propriété au CVI, absente du fichier des propriétaires de la société (autre propriétaire du groupe, apport, ou relevé à corriger)", "declared as owned in the CVI, absent from the company's fichier des propriétaires (other owner in the group, contribution, or extract to be corrected)"], ["Propriété industrielle : justificatifs de titularité et de renouvellement, contrats de licence, de coexistence ou de cession portant sur ", "Industrial property: evidence of ownership and renewal, licence, coexistence or assignment agreements covering "], ["cadastre et dessin divergent ; ni relevé du casier ni vigne déclarée au registre : extrait cadastral et documents d’arpentage à réclamer", "cadastre and drawing diverge; neither casier viticole extract nor vines declared in the registre: cadastral extract and survey documents (documents d’arpentage) to be requested"], ["Des protections patrimoniales ou des rubriques de l’état des risques concernent les parcelles ; leurs prescriptions restent à analyser", "Heritage protections or headings of the état des risques concern the plots; their prescriptions remain to be analysed"], ["Une partie du vignoble paraît hors appellation ou sa situation reste à confirmer par l’attestation de l’INAO ou le relevé du casier", "Part of the vineyard appears to lie outside the appellation or its situation remains to be confirmed by the INAO certificate or the casier viticole extract"], ["Des parcelles en vigne paraissent hors appellation ou non conformes au cahier des charges, avec une incidence directe sur la valeur", "Plots under vines appear to lie outside the appellation or not to comply with the cahier des charges, with a direct effect on value"], ["Relevé du casier viticole informatisé de l’exploitation (douanes) : ventilation par appellation, cépages, âge des vignes, densités", "Casier viticole informatisé extract of the holding (customs): breakdown by appellation, grape varieties, age of vines, densities"], ["Avenants, congés et renouvellements des baux déposés, et justificatif du paiement des derniers fermages (bouteilles comprises).", "Amendments, notices and renewals of the leases filed, and evidence of payment of the latest rents (bottles included)."], ["Le cadastre, la parcelle dessinée, le casier viticole et la déclaration de vigne concordent pour les parcelles analysées.", "The cadastre, the drawn plot, the casier viticole and the vineyard declaration match for the plots analysed."], ["Investissements aidés par FranceAgriMer (chai, cuverie, matériel) : liste, date du paiement final et décision d’octroi", "Investments aided by FranceAgriMer (winery, vats, equipment): list, date of final payment and award decision"], ["Un point relatif à la société, à ses marques ou au cadre de l’opération est susceptible d’en affecter la réalisation", "A point relating to the company, its trade marks or the framework of the transaction may affect its completion"], ["Des parcelles sont exploitées sans titre produit, ou les baux et engagements relevés appellent des vérifications", "Plots are farmed without a title produced, or the leases and commitments found call for checks"], ["Accès : titres ou conventions de servitude de passage, ou description de l’accès effectivement utilisé, pour ", "Access: deeds or right-of-way agreements, or description of the access actually used, for "], ["Titres constitutifs des droits autres que la pleine propriété relevés au fichier des propriétaires pour ", "Deeds creating the rights other than full ownership found in the fichier des propriétaires for "], ["Des protections environnementales d’inventaire sont relevées, sans prescription propre à l’exploitation", "Environmental inventory protections are found, with no prescription specific to farming"], ["Des points relatifs à la société, à ses marques ou au cadre de l’opération appellent une vérification", "Points relating to the company, its trade marks or the framework of the transaction call for verification"], ["Baux ruraux et conventions de mise à disposition portant sur des parcelles exploitées par la société.", "Rural leases and agreements making land available covering plots farmed by the company."], ["jugement d’ouverture, plan arrêté et accord du mandataire ou de l’administrateur pour l’opération.", "opening judgment, adopted plan and approval of the court-appointed representative or administrator for the transaction."], ["La propriété ou le périmètre présente une discordance à lever sur titres avant toute opération", "Ownership or scope shows a discrepancy to be resolved on the title deeds before any transaction"], ["Les surfaces relevées sont discordantes au point de mettre en cause la consistance du vignoble", "The areas found are inconsistent to the point of calling into question the extent of the vineyard"], ["Convention passée avec l’INAO et l’ODG pour les variétés d’intérêt à fin d’adaptation plantées", "Agreement with the INAO and the ODG for the adaptation varieties planted"], ["Une société liée conserve des parcelles à son nom ou un point de périmètre reste à qualifier", "A linked company retains plots in its name or a scope point remains to be qualified"], ["Une servitude d’urbanisme est susceptible d’affecter l’usage ou la consistance des parcelles", "A planning easement may affect the use or extent of the plots"], ["Des points de second rang sont relevés sur la société, ses marques ou les mutations publiées", "Second-tier points are noted on the company, its trade marks or the published transfers"], ["parcelle absente des parcelles détenues : local sur le sol d’un tiers ou lot de copropriété", "plot absent from the plots held: premises on third-party land or condominium lot"], ["Déclarations d’achèvement et attestations de non-contestation de la conformité pour les ", "Declarations of completion and certificates of non-contestation of conformity for the "], ["acte d’acquisition démembrée, bail emphytéotique ou à construction, mandat de gestion.", "deed of split acquisition, emphyteutic or building lease, management mandate."], [" dont la filiation cadastrale n’atteint pas trente ans selon HISTO (onglet Filiation)", " whose cadastral lineage does not reach thirty years per HISTO (Lineage tab)"], ["Des situations transitoires ou à confirmer sont relevées au regard des appellations", "Transitional situations or situations to be confirmed are found with regard to the appellations"], ["bâti sans autorisation relevée depuis 2013 : autorisations antérieures à réclamer", "building with no permission found since 2013: earlier permissions to be requested"], ["Des constats d’urbanisme, d’accès ou de bâti appellent des pièces ou une analyse", "Planning, access or building findings call for documents or analysis"], ["absente du relevé du casier (arrachée, non exploitée, ou relevé à mettre à jour)", "absent from the casier extract (grubbed up, not farmed, or extract to be updated)"], ["sans accès apparent à une voie : passage vraisemblable sur le fonds d’un voisin", "no apparent access to a road: passage probably over a neighbour's land"], ["Parcelle en propriété au casier viticole, absente du fichier des propriétaires", "Plot owned per the casier viticole, absent from the fichier des propriétaires"], ["parcelle en propriété au casier viticole, absente du fichier des propriétaires", "plot owned per the casier viticole, absent from the fichier des propriétaires"], ["La propriété et le périmètre n’appellent que des vérifications de second rang", "Ownership and scope call only for second-tier checks"], ["parcelle détenue par la société : un bail sur son propre bien est à expliquer", "plot held by the company: a lease on its own property needs explaining"], ["vigne déclarée sur une parcelle qui n’est pas en nature de vigne au cadastre", "vines declared on a plot not shown as vineyard in the cadastre"], [" des mouvements de titres et extrait du registre des bénéficiaires effectifs", " of share transfers and extract from the register of beneficial owners"], [" tient dans les deux : extrait cadastral et documents d’arpentage à réclamer", " fits within both: cadastral extract and survey documents (documents d’arpentage) to be requested"], ["Le mode de faire-valoir n’appelle que des vérifications de second rang", "The tenure calls only for second-tier checks"], ["partiellement en AOC : limite à lire sur le plan joint à l’attestation", "partly within the AOC: boundary to be read on the plan attached to the certificate"], [" à regarder dans l’onglet Urbanisme (zone, servitudes, prescriptions).", " to be reviewed in the Town planning tab (zone, easements, prescriptions)."], ["Statuts : déposés au RNE et téléchargeables dans l’onglet Groupe pour ", "Articles of association: filed with the RNE and downloadable from the Group tab for "], [" : contenance à vérifier (division non reportée, erreur de la matrice)", ": cadastral area to be checked (division not recorded, error in the land register)"], ["Société absorbante ou lien à qualifier, avec des parcelles à son nom", "Absorbing company or link to be qualified, with plots in its name"], ["société absorbante ou lien à qualifier, avec des parcelles à son nom", "absorbing company or link to be qualified, with plots in its name"], ["appellation que l’attestation ne retient pas : valorisation à revoir", "an appellation the certificate does not recognise: valuation to be revised"], ["Statuts ou comptes non déposés au registre national des entreprises", "Articles or accounts not filed with the Registre national des entreprises"], ["statuts ou comptes non déposés au registre national des entreprises", "articles or accounts not filed with the Registre national des entreprises"], ["Parcelle issue d’un mouvement cadastral dans les trente ans (HISTO)", "Plot resulting from a cadastral change within thirty years (HISTO)"], ["parcelle issue d’un mouvement cadastral dans les trente ans (HISTO)", "plot resulting from a cadastral change within thirty years (HISTO)"], ["déclarée en fermage au CVI alors que la société en est propriétaire", "declared under fermage in the CVI although the company is the owner"], [" (vigne déclarée d’un seul tenant avec des parcelles de la société)", " (vines declared as a single block with plots of the company)"], [" au-delà du dessin, dans la contenance : dessin du plan à suspecter", " beyond the drawing, within the cadastral area: the plan drawing is suspect"], ["Des servitudes ou constats d’urbanisme de second rang sont relevés", "Second-tier easements or planning findings are noted"], ["Parcelle en vigne non déclarée au registre, ou sans vigne déclarée", "Plot under vines not declared in the registre, or with no vines declared"], ["parcelle en vigne non déclarée au registre, ou sans vigne déclarée", "plot under vines not declared in the registre, or with no vines declared"], ["Vigne déclarée sur une parcelle qui n’est pas en vigne au cadastre", "Vines declared on a plot not shown as vineyard in the cadastre"], ["vigne déclarée sur une parcelle qui n’est pas en vigne au cadastre", "vines declared on a plot not shown as vineyard in the cadastre"], ["Contrôle des surfaces : le casier viticole ou le registre s’écarte", "Area check: the casier viticole or the registre diverges"], ["contrôle des surfaces : le casier viticole ou le registre s’écarte", "area check: the casier viticole or the registre diverges"], ["référence douteuse à la lecture optique : à vérifier sur la pièce", "doubtful reference after OCR: to be checked on the document"], ["Baux ruraux et conventions de mise à disposition, notamment pour ", "Rural leases and agreements making land available, in particular for "], [" de la société et des sociétés de la chaîne de contrôle apparente", " of the company and of the companies in the apparent chain of control"], ["Attestation de l’INAO : parcelle partiellement en AOC ou absente", "INAO certificate: plot partly within the AOC or missing"], ["attestation de l’INAO : parcelle partiellement en AOC ou absente", "INAO certificate: plot partly within the AOC or missing"], ["Fermage au casier viticole alors que la société est propriétaire", "Fermage per the casier viticole although the company is the owner"], ["fermage au casier viticole alors que la société est propriétaire", "fermage per the casier viticole although the company is the owner"], ["Vigne au cadastre absente du casier, ou arrachée selon le casier", "Vines in the cadastre absent from the casier, or grubbed up per the casier"], ["vigne au cadastre absente du casier, ou arrachée selon le casier", "vines in the cadastre absent from the casier, or grubbed up per the casier"], ["autre que la société auditée : justifier la transmission du bail", "other than the audited company: evidence of the transfer of the lease required"], ["Justificatif de la transmission à la société du bail consenti à ", "Evidence of the transfer to the company of the lease granted to "], ["section corrigée à la lecture optique : à vérifier sur la pièce", "section corrected by OCR: to be checked on the document"], [" ; en obtenir un extrait à jour, celui-ci date de plus d’un an", "; obtain an up-to-date extract, this one is more than a year old"], ["État des aides publiques perçues par la société depuis dix ans", "Statement of the public aid received by the company over the last ten years"], [" à corriger, ou plantation débordant sur une parcelle voisine", " to be corrected, or planting overlapping a neighbouring plot"], ["SAFER et contrôle des structures (éléments d’appréciation)", "SAFER and contrôle des structures (assessment factors)"], ["sAFER et contrôle des structures (éléments d’appréciation)", "SAFER and contrôle des structures (assessment factors)"], ["aucune parcelle lue : vérifier la désignation sur la pièce", "no plot read: check the description on the document"], ["Attestation de délimitation complémentaire de l’INAO pour ", "Supplementary INAO delimitation certificate for "], [" (onglet Bâtiments), à demander au client et à la mairie.", " (Buildings tab), to be requested from the client and the town hall."], ["; onglet Bâtiments), à demander au client et à la mairie.", "; Buildings tab), to be requested from the client and the town hall."], [" au-delà de la contenance et du dessin, qui concordent : ", " beyond the cadastral area and the drawing, which match: "], ["notice de la préfecture de la Gironde du 15 décembre 2023", "Gironde prefecture notice of 15 December 2023"], ["Une protection ou un risque majeur affecte les parcelles", "A major protection or risk affects the plots"], ["bâti IGN supérieur de plus de 5 % à l’emprise cadastrale", "IGN building more than 5% larger than the cadastral footprint"], [" (vigne arrachée, non plantée, déclaration à rectifier).", " (vines grubbed up, not planted, declaration to be corrected)."], ["Société absorbée au BODACC avec des parcelles à son nom", "Absorbed company in the BODACC with plots in its name"], ["société absorbée au BODACC avec des parcelles à son nom", "absorbed company in the BODACC with plots in its name"], ["Fusion ou apport envisagé : agrément du bailleur requis", "Merger or contribution envisaged: lessor's approval required"], ["fusion ou apport envisagé : agrément du bailleur requis", "merger or contribution envisaged: lessor's approval required"], ["parcelle en nature de vigne au cadastre : bâti à situer", "plot shown as vineyard in the cadastre: building to be located"], ["construction ou extension que le cadastre ne porte pas", "construction or extension not shown in the cadastre"], ["Autorisations d’urbanisme antérieures à 2013 pour les ", "Planning permissions prior to 2013 for the "], [" sans autorisation relevée (chais, cuvier, logements).", " with no permission found (wine stores, vat house, dwellings)."], [" tient dans la contenance : dessin du plan à suspecter", " fits within the cadastral area: the plan drawing is suspect"], ["Espace boisé classé ou plan de prévention des risques", "Classified woodland or risk prevention plan"], ["espace boisé classé ou plan de prévention des risques", "classified woodland or risk prevention plan"], ["Monument historique et abords, site inscrit ou classé", "Historic monument and surroundings, listed or registered site"], ["monument historique et abords, site inscrit ou classé", "historic monument and surroundings, listed or registered site"], ["droit de la société autre que la pleine propriété : ", "company right other than full ownership: "], [", alors que la Géoplateforme la place en appellation", ", although the Géoplateforme places it within the appellation"], ["État hypothécaire couvrant au moins trente ans pour ", "État hypothécaire covering at least thirty years for "], ["Mutation récente d’une parcelle de la société (DVF)", "Recent transfer of a plot of the company (DVF)"], ["mutation récente d’une parcelle de la société (DVF)", "recent transfer of a plot of the company (DVF)"], ["Bail déposé : terme, fermage ou preneur à vérifier", "Lease filed: term, rent or tenant to be checked"], ["bail déposé : terme, fermage ou preneur à vérifier", "lease filed: term, rent or tenant to be checked"], ["Emplacement réservé ou zone d’aménagement concerté", "Reserved site or concerted development zone (ZAC)"], ["emplacement réservé ou zone d’aménagement concerté", "reserved site or concerted development zone (ZAC)"], ["Droit de la société autre que la pleine propriété", "Company right other than full ownership"], ["droit de la société autre que la pleine propriété", "company right other than full ownership"], ["en nature de vigne au cadastre, absente du relevé", "shown as vineyard in the cadastre, absent from the extract"], ["fermage exprimé en francs (bail antérieur à 2002)", "rent expressed in francs (lease prior to 2002)"], ["Fermage au casier viticole, bail rural à obtenir", "Fermage per the casier viticole, rural lease to be obtained"], ["fermage au casier viticole, bail rural à obtenir", "fermage per the casier viticole, rural lease to be obtained"], ["contenance inférieure au dessin et à la surface ", "cadastral area smaller than the drawing and the area "], ["Cahier des charges : sous-parcelle non conforme", "Cahier des charges: non-compliant sub-plot"], ["cahier des charges : sous-parcelle non conforme", "cahier des charges: non-compliant sub-plot"], ["Certificats d’urbanisme d’information pour les ", "Information planning certificates (certificats d’urbanisme) for the "], ["Permis sans achèvement ni conformité justifiés", "Permit without proof of completion or conformity"], ["permis sans achèvement ni conformité justifiés", "permit without proof of completion or conformity"], ["État des risques : rubrique concernant le bien", "État des risques: heading concerning the property"], ["état des risques : rubrique concernant le bien", "État des risques: heading concerning the property"], ["Marque de la société expirant dans les 12 mois", "Company trade mark expiring within 12 months"], ["marque de la société expirant dans les 12 mois", "company trade mark expiring within 12 months"], ["Explication des écarts de surface relevés sur ", "Explanation of the area discrepancies found on "], ["Parcelles supposées louées, sans bail produit", "Plots presumed leased, no lease produced"], ["parcelles supposées louées, sans bail produit", "plots presumed leased, no lease produced"], ["plantée sur plus que la contenance cadastrale", "planted on more than the cadastral area"], [" parcelles relevant de plusieurs appellations", " plots falling within several appellations"], ["Contrôle des surfaces : le cadastre s’écarte", "Area check: the cadastre diverges"], ["contrôle des surfaces : le cadastre s’écarte", "area check: the cadastre diverges"], ["Source sans réponse (registre, appellations)", "Source without response (registre, appellations)"], ["source sans réponse (registre, appellations)", "source without response (registre, appellations)"], ["Marque dont le déposant n’est pas la société", "Trade mark whose applicant is not the company"], ["marque dont le déposant n’est pas la société", "trade mark whose applicant is not the company"], ["Titres de propriété ou explication pour les ", "Title deeds or explanation for the "], [" du fichier des propriétaires de la société.", " from the company's fichier des propriétaires."], ["exploitée en fermage : bail rural à obtenir", "farmed under fermage: rural lease to be obtained"], [", alors que la valorisation la compte en « ", ", although the valuation counts it as « "], [" partiellement en AOC (tracé de la limite).", " partly within the AOC (line of the boundary)."], ["décision INTV-GPASV-2026-47 du 10 juin 2026", "decision INTV-GPASV-2026-47 of 10 June 2026"], ["Contrôle des surfaces : le dessin s’écarte", "Area check: the drawing diverges"], ["contrôle des surfaces : le dessin s’écarte", "area check: the drawing diverges"], ["Bâti sans autorisation relevée depuis 2013", "Building with no permission found since 2013"], ["bâti sans autorisation relevée depuis 2013", "building with no permission found since 2013"], [" ; à faire confirmer à jour par le client.", "; to be confirmed as up to date by the client."], ["Plan joint à l’attestation de l’INAO pour ", "Plan attached to the INAO certificate for "], ["Attestation de l’INAO : parcelle hors AOC", "INAO certificate: plot outside the AOC"], ["attestation de l’INAO : parcelle hors AOC", "INAO certificate: plot outside the AOC"], ["achèvement et conformité à réclamer pour ", "completion and conformity to be requested for "], [" au-delà du dessin comme de la contenance", " beyond both the drawing and the cadastral area"], [" au-delà de la contenance comme du dessin", " beyond both the cadastral area and the drawing"], ["décision INTV-GPASV-2026-06, art. 7 et 12", "decision INTV-GPASV-2026-06, art. 7 and 12"], ["publication des bénéficiaires sur Telepac", "publication of beneficiaries on Telepac"], ["Aides et engagements attachés aux vignes", "Aid and commitments attached to the vines"], ["aides et engagements attachés aux vignes", "aid and commitments attached to the vines"], ["Bâti IGN au-delà de l’emprise cadastrale", "IGN building beyond the cadastral footprint"], ["bâti IGN au-delà de l’emprise cadastrale", "IGN building beyond the cadastral footprint"], ["la valorisation compte la parcelle en « ", "the valuation counts the plot as « "], ["Surface dessinée différente du cadastre", "Drawn area different from the cadastre"], ["surface dessinée différente du cadastre", "drawn area different from the cadastre"], ["Cahier des charges : régime transitoire", "Cahier des charges: transitional rules"], ["cahier des charges : régime transitoire", "cahier des charges: transitional rules"], ["Relevé du casier viticole : extrait du ", "Casier viticole extract: extract of "], [" et non couvertes par les baux déposés", " and not covered by the leases filed"], [" parcelle(s) de l’îlot non analysée(s)", " plot(s) of the block not analysed"], ["Vigne déclarée différente du cadastre", "Declared vines different from the cadastre"], ["vigne déclarée différente du cadastre", "declared vines different from the cadastre"], [" parcelles détenues en vigne absentes", " plots held under vines missing"], [" parcelle(s) sans réponse du cadastre", " plot(s) without response from the cadastre"], ["Contrôle des surfaces : à départager", "Area check: to be settled"], ["contrôle des surfaces : à départager", "area check: to be settled"], [" ; organigramme juridique du groupe.", "; legal organisation chart of the group."], ["la parcelle détenue en vigne absente", "the plot held under vines missing"], [" déposé et lu (onglet Encépagement)", " filed and read (Grape varieties tab)"], [" exploitées en fermage selon le CVI", " farmed under fermage per the CVI"], ["Explications et justificatifs pour ", "Explanations and supporting documents for "], ["terres et prés détenus (hors vigne)", "arable land and meadows held (excluding vines)"], ["Appellations et cahier des charges", "Appellations and cahier des charges"], ["Vigne en partie hors zone agricole", "Vines partly outside the agricultural zone"], ["vigne en partie hors zone agricole", "vines partly outside the agricultural zone"], ["Natura 2000, ZNIEFF, parc, réserve", "Natura 2000, ZNIEFF, park, reserve"], ["natura 2000, ZNIEFF, parc, réserve", "Natura 2000, ZNIEFF, park, reserve"], [" exploitée en fermage selon le CVI", " farmed under fermage per the CVI"], ["contenance supérieure au dessin ; ", "cadastral area larger than the drawing; "], ["Vente en l'état futur d'achèvement", "Off-plan sale"], ["Exploitation, baux et engagements", "Farming, leases and commitments"], ["exploitée en fermage, bail déposé", "farmed under fermage, lease filed"], [" en propriété au CVI mais absente", " as owned in the CVI but absent"], ["Surfaces et registre parcellaire", "Areas and registre parcellaire"], ["Vigne en partie hors appellation", "Vines partly outside the appellation"], ["vigne en partie hors appellation", "vines partly outside the appellation"], [", avec l’identité des bailleurs.", ", with the identity of the lessors."], ["Vigne hors de toute appellation", "Vines outside any appellation"], ["vigne hors de toute appellation", "vines outside any appellation"], ["Cahier des charges : à vérifier", "Cahier des charges: to be checked"], ["cahier des charges : à vérifier", "cahier des charges: to be checked"], ["Autre servitude ou prescription", "Other easement or prescription"], ["autre servitude ou prescription", "other easement or prescription"], [" sans accès apparent à une voie", " with no apparent access to a road"], ["aucune déclaration au registre", "no declaration in the registre"], ["Urbanisme, accès et bâtiments", "Town planning, access and buildings"], ["Procédure collective en cours", "Insolvency proceedings ongoing"], ["procédure collective en cours", "insolvency proceedings ongoing"], [" Aucuns statuts déposés pour ", " No articles filed for "], ["la vigne déclarée au registre", "the vines declared in the registre"], ["parcelle en vigne en partie ", "plot under vines partly "], ["hors AOC selon l’attestation", "outside the AOC per the certificate"], ["zone d’aménagement concerté", "concerted development zone (ZAC)"], [" parcelles supposées louées", " plots presumed leased"], ["Société, marques et marché", "Company, trade marks and market"], ["Vigne en zone non agricole", "Vines in a non-agricultural zone"], ["vigne en zone non agricole", "vines in a non-agricultural zone"], ["appellations indisponibles", "appellations unavailable"], [" — indispensable pour les ", " — essential for the "], ["la parcelle supposée louée", "the plot presumed leased"], ["Relevé du casier viticole", "Casier viticole extract"], ["Environnement et risques", "Environment and risks"], ["Îlot sans accès apparent", "Block with no apparent access"], ["îlot sans accès apparent", "block with no apparent access"], ["Statuts à jour, registre", "Up-to-date articles of association, register"], ["non relevée par TRAVAUX", "not surveyed by TRAVAUX"], [" (onglet Encépagement).", " (Grape varieties tab)."], ["déclaration au registre", "registre declaration"], ["Propriété et périmètre", "Ownership and scope"], ["déclarée au casier en ", "declared in the casier as "], ["filiation à rechercher", "lineage to be researched"], ["Procédure collective (", "Insolvency proceedings ("], ["aucune vigne déclarée", "no vines declared"], ["registre indisponible", "registre unavailable"], ["arrachée selon le CVI", "grubbed up per the CVI"], ["lecture incomplète à ", "incomplete reading at "], ["information manquante", "information missing"], [" de l’attestation n° ", " from certificate no. "], ["Vente terrain à bâtir", "Sale of building land"], ["relevé impossible : ", "survey impossible: "], [" d’urbanisme relevée", " found"], ["déclarée au registre", "declared in the registre"], ["zone d’urbanisation", "development zone"], ["hors zone agricole", "outside the agricultural zone"], ["parcelle en vigne ", "plot under vines "], ["Sitadel incomplet", "Sitadel incomplete"], ["Accès à vérifier", "Access to be checked"], ["accès à vérifier", "access to be checked"], [", non en fermage", ", not under fermage"], ["Baux ruraux des ", "Rural leases for the "], ["Attestation INAO", "INAO certificate"], ["relevé du casier", "casier viticole extract"], ["valorisée en « ", "valued as « "], ["relevé partiel", "partial survey"], [" autorisations", " permissions"], ["conforme pour ", "compliant for "], ["vigne déclarée", "declared vines"], ["prescriptions", "prescriptions"], [" autorisation", " permission"], [" m² lus pour ", " m² read for "], [" et contiguës", " and adjoining"], ["la plantation", "the planting"], ["à vérifier : ", "to be checked: "], ["sans réponse", "no response"], ["à départager", "to be settled"], ["Adjudication", "Auction sale"], ["fermage de ", "rent of "], [" (dépôt du ", " (filed on "], [" en vigueur", " in force"], ["Baux ruraux", "Rural leases"], ["preneur : ", "tenant: "], ["à vérifier", "to be checked"], [" parcelles", " plots"], ["absorbante", "absorbing"], [" parcelle", " plot"], ["dirigeant", "director"], ["parcelles", "plots"], ["droit : ", "right: "], ["absorbée", "absorbed"], ["parcelle", "plot"], ["plantée", "planted"], ["Échange", "Exchange"], ["dessin", "drawing"], ["jaune", "yellow"], ["Vente", "Sale"], ["vert", "green"], ["les ", "the "]];
  /* un remplacement ne joue que sur un mot entier (« vert » ne touche pas « convert ») */
  const echapRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const DATA_RE = DATA_EN.map(([fr, en]) => [new RegExp((/^[\p{L}]/u.test(fr) ? "(?<![\\p{L}])" : "") + echapRe(fr) + (/[\p{L}]$/u.test(fr) ? "(?![\\p{L}])" : ""), "gu"), en, fr]);
  const LD = (x) => { if (LANG !== "en" || !x) return x; let y = String(x); for (const [re, en, fr] of DATA_RE) if (y.indexOf(fr) >= 0) y = y.replace(re, () => en); return y; };
  const LOC = () => (LANG === "en" ? "en-GB" : "fr-FR");
  const GLOSS_EN = [
    [/fichier des propriétaires/, "land ownership file"], [/\bDGFiP\b/, "French tax administration"],
    [/\bINAO\b/, "French national institute for origin and quality"], [/\bAOC\b/, "protected designation of origin"],
    [/registre parcellaire graphique/, "annual map of farm plots declared for CAP aid"], [/casier viticole/, "official vineyard register kept by customs"],
    [/\bSAFER\b/, "regional land agency with a statutory pre-emption right over agricultural land"], [/contrôle des structures/, "prior authorisation regime for farming land"],
    [/schéma directeur régional des exploitations agricoles/, "regional plan for farm structures"], [/\bDDTM\b/, "local state agency for land and sea"],
    [/\bfermage\b/, "agricultural tenancy rent"], [/\bZNIEFF\b/, "inventory zone of ecological interest"], [/Géoportail de l’urbanisme/, "national portal of planning documents"],
    [/certificat d’urbanisme/, "planning certificate"], [/règlement national d’urbanisme/, "default national planning rules"], [/\bBODACC\b/, "official bulletin of civil and commercial notices"],
    [/\bINPI\b/, "French intellectual property office"], [/Registre national des entreprises/, "national companies register"], [/[ée]tats? des risques/i, "statutory statement of natural and technological risks"],
    [/état hypothécaire/, "land registry search"], [/document d’arpentage/, "survey document"], [/cahiers? des charges/, "appellation specification"], [/\bODG\b/, "appellation management body"],
    [/\bLieu-dit\b/i, "locality name"], [/Journal officiel/, "French official gazette"], [/\bDVF\b/, "public database of property sales"], [/\bSitadel\b/, "national database of planning permissions"],
    [/Géoplateforme/, "national geodata platform"], [/\bDépartement\b/i, "French administrative county"], [/code civil/i, "French civil code"],
    [/code rural/, "French rural code"], [/\bZAC\b/, "concerted development zone"], [/architecte des Bâtiments de France/, "state heritage architect"]];
  /* envoi 142 : executive summary — pour chaque type d'alerte (numéros de NIVEAUX_RISQUE, index.html), la piste pour l'opération
     (condition suspensive, garantie, point à négocier) et la partie du rapport qui la détaille. Pistes rédigées par Claude, à relire. */
  const CONSEIL = {
    1: "faire établir la nature des droits sur titres ; à défaut, condition suspensive de justification de la pleine propriété.",
    2: "obtenir les titres ; condition suspensive de justification de la propriété, ou parcelles exclues du périmètre.",
    3: "faire publier le transfert de propriété au service de la publicité foncière avant la signature (condition suspensive).",
    4: "qualifier le lien avec la société ; inclure ou exclure expressément ces parcelles du périmètre de l’opération.",
    5: "vérifier les pouvoirs des organes de la procédure et les autorisations requises avant toute signature.",
    6: "vérification de second rang, sans incidence directe sur l’opération en principe.",
    7: "obtenir le relevé du casier ; ajuster la surface plantée retenue pour le prix.",
    8: "explication à demander au vendeur ; sans incidence directe en principe.",
    9: "explication à demander au vendeur ; sans incidence directe en principe.",
    10: "document d’arpentage ou rectification du cadastre à demander ; garantie de contenance à discuter.",
    11: "vérification de second rang, sans incidence directe sur l’opération en principe.",
    12: "faire mettre à jour le casier viticole ; ajuster la surface plantée retenue pour le prix.",
    13: "départager sur pièces (relevé du casier, document d’arpentage).",
    14: "relancer l’analyse pour compléter le relevé.",
    15: "obtenir l’attestation de délimitation de l’INAO ; point de prix à négocier, voire condition suspensive.",
    16: "obtenir l’attestation de délimitation de l’INAO ; incidence sur le prix à mesurer.",
    17: "point de prix à négocier sur les parcelles concernées.",
    18: "faire compléter l’attestation de l’INAO ; incidence sur le prix à mesurer.",
    19: "garantie du vendeur sur la conformité au cahier des charges ; point de prix à négocier (restructuration éventuelle).",
    20: "vérification à faire sur le relevé du casier et le cahier des charges.",
    21: "vérifier l’échéance du régime transitoire et son incidence sur la revendication de l’appellation.",
    22: "obtenir les baux ou conventions d’exploitation ; garantie du vendeur sur les conditions d’exploitation.",
    23: "obtenir le bail rural ; sa poursuite conditionne l’exploitation après l’opération.",
    24: "clarifier le mode de faire-valoir ; un bail consenti à un tiers pèse sur la valeur libre.",
    25: "confirmer sur le relevé du casier ; ajuster la surface plantée retenue pour le prix.",
    26: "vérifier terme, fermage et preneur ; garantie du vendeur sur l’état des baux.",
    27: "obtenir l’agrément du bailleur avant la réalisation (condition suspensive).",
    28: "vérifier les engagements attachés aux aides (reprise ou remboursement) ; garantie ou point de prix.",
    29: "mesurer l’incidence du classement sur l’usage viticole et sur la valeur.",
    30: "vérifier le règlement de zone ; sans incidence directe en principe.",
    31: "mesurer l’emprise de l’emplacement réservé ou de la ZAC ; condition suspensive ou point de prix.",
    32: "analyser les prescriptions ; incidence possible sur l’usage et la valeur.",
    33: "vérification de second rang.",
    34: "établir un accès par titre (servitude de passage) ; condition suspensive à envisager.",
    35: "vérifier l’accès sur place et sur titres.",
    36: "obtenir la déclaration d’achèvement et l’attestation de non-contestation de la conformité ; garantie du vendeur.",
    37: "obtenir les autorisations d’urbanisme ; garantie du vendeur sur la régularité des constructions.",
    38: "vérification de second rang sur plan.",
    39: "information de l’acquéreur ; sans incidence directe sur l’opération en principe.",
    40: "analyser les prescriptions (travaux soumis à l’avis de l’architecte des Bâtiments de France).",
    41: "état des risques à annexer à l’acte ; information de l’acquéreur.",
    42: "obtenir les statuts et les comptes à jour.",
    43: "faire céder ou concéder la marque à la société ; condition de l’opération si la marque est essentielle.",
    44: "rapprocher le prix de la mutation récente de celui de l’opération.",
    45: "vérifier le droit de préemption de la SAFER et l’autorisation d’exploiter selon la forme retenue pour l’opération.",
    46: "faire renouveler la marque avant l’opération.",
    47: "vérifier que le titre de propriété vise la parcelle sous sa référence actuelle." };
  const RENVOI = { 1: "3.", 2: "10.", 3: "6.", 4: "6.", 5: "6.", 6: "3.", 7: "3.", 8: "3.", 9: "3.", 10: "3.", 11: "3.", 12: "3.", 13: "3.", 14: "3.",
    15: "3.", 16: "3.", 17: "10.", 18: "10.", 19: "10.", 20: "10.", 21: "10.", 22: "4.", 23: "10.", 24: "10.", 25: "10.", 26: "10.", 27: "10.", 28: "9.",
    29: "7.", 30: "7.", 31: "7.", 32: "7.", 33: "7.", 34: "7.", 35: "7.", 36: "8.", 37: "8.", 38: "8.", 39: "5.", 40: "5.", 41: "5.", 42: "6.", 43: "6.",
    44: "2.", 45: "1.", 46: "6.", 47: "Annexe — filiation" };

  /* ---------- envoi 7 (30/11/2026) : plans de cadastre dans le rapport, une page par commune ----------
     Dessin vectoriel des parcelles (sans fond de carte, donc sans dépendre d'un serveur de tuiles) :
     détenues en vigne (bordeaux), autres (gris), à regarder (contour orange), supposées louées (bleu),
     vignes déclarées au registre (pointillé vert), numéro de parcelle, échelle et nord. */
  const L_IMG = 1700, H_IMG = 1150;
  /* logo FIDAL Notaires, repris de CONNEXION (signature/logo-fidal-notaires.png, 145 × 72) — envoi 13 */
  const LOGO_FIDAL = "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";
  /* envoi 79 (07/12/2026, JFD : « le logo FIDAL, il faut mettre le nouveau ») : logo réuni FIDAL Notaires / Notaires de France
     (Drive, trame courrier, sous-dossier « nouveau logo », logo 2.png, réduit à 720 × 219) — rapport d'audit Word seulement */
  const LOGO_REUNI = "iVBORw0KGgoAAAANSUhEUgAAAtAAAADbCAMAAABz0VZEAAADAFBMVEUPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgPIjgQIzkRJDoSJTsTJjwUJz0WKD0XKT4YKj8ZK0AaLEEbLUIcLkMdL0QeMEUfMUYgMkYhM0cjNEgkNUklNkomN0snOEwoOU0pOk4qO08rPE8sPVAtPlEuP1IwQFMxQVQyQlUzQ1Y0RFc1RVg2Rlg3R1k4SFo5SVs6Slw8S109TF4+TV8/TmBAT2FBUGFCUWJDUmNEU2RFVGVGVWZHVmdJV2hKWGlLWWpMWmpNW2tOXGxPXW1QXm5RX29SYHBTYXFVYnJWY3NXZHNYZXRZZnVaZ3ZbaHdcaXhdanlea3pfbHtgbXxibnxjb31kcH5lcX9mcoBnc4FodIJpdYNqdoRrd4VseIVteYZveodwe4hxfIlyfYpzfot0f4x1gI12gY53go54g495hJB7hZF8hpJ9h5N+iJR/iZWAipaBi5eCjJeDjZiEjpmFj5qGkJuIkZyJkp2Kk56LlJ+MlaCNlqCOl6GPmKKQmaORmqSSm6WTnKaVnaeWnqiXn6mYoKmZoaqaoqubo6ycpK2dpa6epq+fp7ChqLGiqbKjqrKkq7OlrLSmrbWnrraor7epsLiqsbmrsrqss7uutLuvtbywtr2xt76yuL+zucC0usG1u8K2vMO3vcS4vsS5v8W7wMa8wce9wsi+w8m/xMrAxcvBxszCx83DyM3Eyc7Fys/Hy9DIzNHJzdLKztPLz9TM0NXN0dbO0tbP09fQ1NjR1dnS1trU19vV2NzW2d3X2t7Y29/Z3N/a3eDb3uHc3+Ld4OPe4eTg4uXh4+bi5Ofj5ejk5ujl5+nm6Orn6evo6uzp6+3q7O7r7e/t7vDu7/Hv8PHw8fLx8vPy8/Tz9PX09fb19vf29/j3+Pn4+fr6+vr7+/v8/Pz9/f3+/v7///+8+NEJAAAYFklEQVR42u2d4aGjIAzHuwIruIIrsAIrsAIrsAIrsAIrsAIrsIIPVBQBrVqtPpt8ubt3r9banzEJf5JXAwb2IHvBJQADoMHAAGgwMAAaDAyABgOgwcAAaDAwABoMDIAGAwOgwQBoMDAAGgwMgAYDA6DBwABoMAAaDAyABgMDoMHAAGgwMAAaDIAGAwOgwcAAaLDzzHoDoMGeYrSqKwZAgz3FQdeoQgKABnuIaVRVlQagwR5iwgFdQwwN9hRjLuLAUOUAe4phBzQDoMEekxNWFZIANNhDTP1WTghA/0BOiH4oJwSgn27UAU0aABrsQTkhB6DBHmLGRdBIAdBgT8oJDQAN9hDjv7WsAkA/3YgDmgLQYM2DllUEAA32ENM+J9QANNhDTF6fE1ppAWiw5jip3cXLKupVawAarHmK1E65MosFoMFuL7UTerWYRN4VaKv0BlMLwZtiqdld7+1/aE7Z1Kwx3v896ORklX3c9iv9IncUk7w2XqANVr0WNATslf66eXunz75RXWNMudD2WFXPfpWa25iamH7c9isXnuuVlfBv6ldfm6tA621JFMNR+ttmTcI+904d2BVm0hwpgthbwbU4PUH9OKkdXid68lHPN+VRr+2PsBsCHYFdYa4PckD7F41964A7AH2i1M6svDy2/fgEgN4FdAd1RYQ9wkHvT6huArSpzssJvepp1afqHlYWgN4LdMt0zczHop5qv4u+CdBnSu18eL6qIshQ9c3FnUcC7d+7+gjpNvLbLyW+CdBnSu3EfEhmJ4mMqREA/TnQHmnx2df1QfB3E6DPlNq1V6h8v2ufyIxfp+X1F5dWngu0dyD686RO/1+gT+1q134dM98w9okMjZCOCqoWgN4N9H4nPb7XPg93D6D1mduvWhRmHmDtl4vq7Bu1nGBMLAC9F+hqr5ABo/XndV+g/RWrzYmr6nOrNt3Hz669xej8VcOHA+2un/3EQe+8Je4B9Lld7dpvcGYZUhVLROIb9Y6nA71L6kXQlhO7LdDkVKldG6HTeYldoF1SynirZfHf4Ok6pccDveMZp9DaT3FroM/efrWoCzU0NGyiyMt2atndYRKqHPNAR/KkxdOgHznoPeqeWwCtq5NVQXpxQdaEarTlIXSz0ty+bLckt3udC3RNesN1dx57bqwVCqwdXu4WQN+n07mqvidQ+hDomot5W1IJfQ505HitNUrQtvpZJlpvlKhVH7roWwB9o6528nvL358BvT+JPhTocHYcl5HelBia/OXiXwL9ne1XiqqVUdx39oJ9CrS9EdD+8hL0adDB8rAK/0egz5TajdcboxedBM7KmLkv7yvxz5M8dBc5VkWkzX4HvYOLOwD9ha52lrW7KtI3xYTyJP0zQUZgtZJCANDrgW5MyUmvf9zx0qvxPwTaS+3q5uxCd/LNdftTvE3dcfdz6dNDn71bAHo90IWsboOLDrrR5L3U/wOant7Vrq/XTy4Of4WPXABa9ABJ8NCbgC4RvTaKFuiIxZk7AF2f3um8v1aTnNn21z75doadhX7rsYYYeiPQFqOdhY6MxH1A3gDoL3Q6F0V2Re0lSMkHNoF8y4WFpHAr0KXMbt2XO7e+vvHhfQOgv9DVrr9Y6ePLClKnLU267QASqhw7gS4cfl1aiGeXG80/A/oLnc717MKTLV9XDUDvBTrP7Vad6rwAatuqwA2APrfTueLxc9Csqu1/Z5LAQ4EuJXfmEwe9zUVfD/TJUjtMxw4Fb6M53SWK3+lw91SgzZ7VEYX2SQdvCLRGZ76p6e4VilZIAzTtlrq+pCt5KtBNtryyImggSzrULQu31wN9rtROvGRc5li4spKEldvaNKDl+ADoLOZ4H1Emn66ud7vo64E+t9M56R53+r1bI6/9Ilzw0ItK1/frwNP1GCTEbqH/9UCfKrVzH0/FOcfClbHhqfetvusfAl2rObMXA53XOd4BmYbd1uxWkV4OtD01CVOoP3ZQJpp3AiZv3PyHRjOz21X0xUAXKhZmi27UHz5x2evjq8uBVqc2ZeYB6JKaoyDp7XZeoJoK8387J/07oE2OYFL1WO/yLgf63JyQoD6hsOueXZrTuvN+xALQe4HOSxZ6wxl12QFG+zKGy4E+dfuVi+ZCRNxd5DUrOMb44SENeOjjgF5+MCYxd+d0krRwtdjncqDxmVI7M158savELGqmAeiTgealkobZqSK9GuhzpXZ+E3c9kXNsjG58h12qAegzQ44EwfBITZTVa7m8Guhzt1+J6Og427RizCpZE6o4AH1iUpiuw+jiB14r97kaaH56V7uQIHelofFpIPDyhhQtx3bpp2SIAHTpt8fYAqNNH+smQJ8rtWuBprH8JcTrbj/nUvBuOAlXlqLqnAmzjwV628KKnCvQpWkh+w9Anyy141HbmO4y99+FXZI921bWEXy5+Uw58YNAZyMVF5e+Ewc9sp/dF+YfAK3P3X7FUZpl9PFNl7YUHYfhfmdW5BC6PSzHE/1YoDOt/lKJIl1B4bN9Z9a56IuBbj+7PXsvoY6ucwcx9i0KSsG7Yb2ENAK49SHHB0aPBZptkY+mFREz7+lXVaguBvpcqV2Im3FU2ew+n5WcFN7ZTw3KJaTqHNX/Y4HOcsKFoFIvHZmg7SrSi4E+uatdH4YhaofrM3IpM6DVeDHUcpsaECdtmUq+cEaL1eb0fde46GuBbnNCeW5VsPPRagiGx/sHT3MVO17c5JwUqk4IOj5tp0vnzFwLdH78eRB1tmshNlNvV5FeC/S5268GkbNrAO6jDpMkKGQSvUfuObtwGFXHZ6+/s+ubrg+364nt2D5+LdACVejcTp+Wu/UTTOUYc4zvx+Jvki/FauyMvYa/05dDbOk3ujjiQt4c6K90Ord2WvQYPiB7qVIsVwjqw5ekAegdnZPmj8+3zlzGNwcao2/NfxgjtvEup8MkEksWeQ55+7FLQM8EOhcmzbuscr/RRaLVrYE2X+uBEYE5AktCuGPwMs/ilN2GjwSaoQ1xAkfHD4q7FOgvdDovaDtwtJ1FBI3oEs/8s+nTvwR0CdHZJGm7g16B56VAf6GrXSHACxe4vZ7SWrnMs8IIgF4JNENb+h6JHfM8334FlwJNTu90XhwJpGPVUR1fgOziGxFPd4KQY5Gq4kSKBQeNdw2o1fcF2tbfzQnDzGMx104tORkjyHT+3rHx/sOAdlNLS4DOJ9L7Bi6/cypXAq3P73Re8grh68ifj3KJ5sOHYz0KaM1qtLHQhndOEDcbgTZfdZe1ab4+KhaXZQS1WqT58AmzTwHaaslwhbZGCGonz29cdD7ZQqh5k/poqR1umq+3V+8vsoqRdY04TKzvRx8ORX000FXNBuEIcQvU88O+Fyr3+dbwGcsOarcBvTgTnRydE7Lm+/3VQyis6nC1EBomUyhWzwz5rQ00ayxBsq8mkYut8IzVmx6Uc7OHDhngcun2q/nS3XAXuRkr7cfCYWiyFTMjq903SC10H90aHSw809L5b85d2KLlctTFVOZCoPW3hplk5c+IhbZLkg27VeacM6qIgna6R/KsP9jUsugFLwT63K52zdICeOk2CpuvskdrdVLrxqcDvZhzZCUmvX5cxaJA80KgGfrW8IfsAhVu8Xa9cJqMOEEuYVwZCw3P9/C81MzEbNFo5JU4eUug8SU5YXs5bWF0hQMYE0IoZZwLIZUyBgZv7gd6+atlaIvQmW/47NcB/XWp3XL8I7T5cvjzZKBRLTe1olkOPc0GFel1QJ/b6fwf2HOBdiUhs+kU3i1ZpSWRhQjlOqC91K5uAOjHAY26Lcmbth2ajVMM5wUa1wFNr8oJAegzgXZLrmpl/58NWOHVr7gM6AukdgD02UC70hBVqxRiGzdWidUdpy8D2nxfagdAnwm0L3SSVQV7iXZsfV1L4mVAy+O2X5WcAqefFlCsYPpOQKffxX2A7qr2mMmVXyeutvePYWtP2uLqGqCP235lC0UfW73kx+s+6Nz9jls9dKIT251Qs1eqOTNv50vP69V8bxjChFp/qWR6tDWXWWc6OTrroTfYgWq747Zf6cKB9OeL6jcD2kolI1Nyd7hmpkdy/7IbXxGZ3l6+1+knWfUgVGs/v5o/2cwO1EMfKLXz7ZdE5gXI2y/pjXzuZiEH2L3twK52rRhLpY9V8W7nyvf3FgDQDzZ5mNTOVsTF44n6nrzvKXt5zRCAfpIdt/1Ku4ZebpFmolW0VdIpNxMakTRAbrXky3fO9LfT/zVbxUwA9JPsOKkd99Vst6+KTQIaFs/vxr4za01EAE4L6UJ4KcWw74q6XZ5uZL2K637hX6L9m8DhlnE7aH2rV8zjJv/t1rqaGAD6N80eJ7Vruzz7od4irjMNxzbOezOnaTYSv4IEjNe+xy7BmPR7CysqlKRVFIbYauiET17Itd5+vboHimVVxbS12j1jxNgqnWprxLYgCoB+kB0ntXMhdFh3iJvjBlcpq9fgNhkaoFfx7VT3UnQV5anu72RYqKWmwpywrq/jC5uQBoRjhDamUkDI8aN23PYr1XtVFS8e1XjIPaONE35V1AzLOnqs8EalZzmcYPDW7lYhRI6zv8f0E/d7gfS+pu0A9IPsOKkdf+nhHhmi3BBC6+ltM5Y2SDEjdf+vxhPUYz3GRLmkihNb3b0MgP51O05qh4e+I86/krCsoqYNc0e3S4OjZeWKthmceYA0ClR8pESaAtC7PgsA/Rw7TmpnIsKGUgftIXf8TXynCMgrlGekVvOxkmjG5XQc+V/q+xkMhnugvQ+nCoD+9ZzwEKGEfPF4Ob1zpiGEZmiq8hj+zaZVaD+G05U88PjUGBM+58zprIixj3FYqzbjFoD+VTtOasdiR6+7WqAZI+WpyGP4N47f3bWyc503tPFnFYXQJtx74zH8g0XHc/TseAjHNDYA9I/aYVI75zNt4vmVc69jCK2SQEcnAYXv0h3K02QMLkbiY2fuBSgzblizzeJaAPoxdpzUTie1klbVwZAt1CTa5I2GgEKMpbyhNjISqeMQenTmbrLpfD3D1Q1rAPo37bhO5/zFsnogrnBeV+4dtAleV40FcTkutogxe5QZ5d1eC73w2CEAdPOzUrvKHhO7yEKLflaS/rv/QTJTJo315vivJKpCx+/A0YIABW/cJANAN0+S2pGDyn+px3RhAZJppbifRSjz5REXo7A+lh6fGnYMLSLK+9tlVIl0f+NBw/SiUOVoQGr3YcSRx7QqLsk5otsNRk44hIgenxBu/oS1SnUzCqnSilXc/RSLVpE31Ku9RmnyDu62QNRJnZzWiXZou0RRuH9ruvkTAdCPygkPkdoxXPCKIs7NNK19a/i6nuynkl7riVvCDW034FP3d+5q0e1pMYLDpCxCEk59ha5yx8P9AVX7b1xTDQsrDUjtTrGkHNz2NM9+Z/yZ3bjR05rpC/y/tYWl7wakdr9tAHQDUjsAGuyeOSGHywBANw+S2km4DgA0SO0AaLDmllK7L3U6txaABmv+i9TurbFaA9Bgpy+roG8NkMXzghFBWTuv2v4S0GmDQ98cxxSCPzeOXjjLOop2v59YegVLB3TdHr1ND6X9jwpLAHb5Ddpzk/qJUru32efCg6B+ybYL5k95aJrk4rRyopUsnXEDdfuBjRWZ/r5rPJKNKa7Sa4xxSaLQHi56dvoj9dMgSdL9lE3epa4m5yBweBnTd5LafSUnVPPyN1Ph5vdCDpbs4GmHSyXdoV0jnXE+tFO36MXBEPmuBl3yVt0L6/JYK5TMgEtGXsU3oSXDuSF0wZz4k7vavX8nM78Vkf0k0NMFgA6dyUUyyfyTsT3USqApKiyatUMDUD0HLSqcVQno6XCWu5R+yfkDZI1gXA4PP7cF1o3VTNvtjipQZV2zu67lHWOh/53SLvCLhiy4Q7r/7CQb1kdx+n8CPQEwB9qECSVodIViC9C6OHPtDdDT/UvzQPfDNMK52ft0tTv1YWFpzaXkrn8X68R3TGlR0yRdjK6fZr49uqVUStb35XXht+v9RUJ7MUsr5iJu0rr8/oDE/kug4xncGdDBBTr9IMUD2zodTRGNVkmHOqT3zDLQvsNlfzSb/N84NUJON907ZSQjfu4EuU9OeOoAWTc1xvTT6GV7hWUXT4vpYiV3xlTLNpNeedfp9fu2CLIbHtlPttDhjFWb4PQH5P8T6GrYRJkDHeYJMdOOMKjRdEiVGRuSOOsqF0oXhhibdUArryvvDhb5uC6yF0P7EzMdv9mWYq0kL/4jUjsaPEqbvw8gxy2P3KWhvi7FddtK2kwSSRF3R2gLf85vmegXeNI/778BXQ39FlKgQ98RNQ1AsmC1nZlQfOL3twxbB7QZnwrRSzqg9Uw5YWydoh+2/ertPnBct9eet55kukGKvVTa7LGvv+LuSuK6/4ZxmkESxLoDfvwpLgPaoaWLQIuUX1OerE3QzFw1OzNzbQZoPb5rFKZ0QKs5oGnTPLTT+dwIMhEuLm39LxetcTUJoc14rfs73XDKuKjbp0fo9qhb2uNmNs6JlQ74v4Cu+j2VKdCdryT5TEOzEugQsqRiykWgZfKusx66mz16M6Hm6VK7wfmqtolSsd5soroh6eMf3gaOtlsnCK1qRPsnja6uqep/XbYbTOZAm7waZooFsjmgo1Zpdj3QvOihZb5Q2B/e7fy0PyS142PnUZMPW8mq0D3BITTu12JCq5qu62NU43MX9bAE4FqgfRaWAK0L7hijglOcA9oHDwj7lySvWAK6m2WcJoXFgp4IZbua30at6YcK4jNvMN0Hy7x7mwDjRHdHR0JD0tgNsTB9+tcnfGE6QHzGvH/B50K+y6ocQ1iQAK067Gy+mMhWAd2md0i1IcT0KAtA9yWT6GgJ0LwcM4kbSe3IyepUpo1irIPRLZa6qrHisQrJRsu9tO+X7p6tQnHGkO+LG26K0NpUVrXQrtWB6OapZAf8X0DzvsCMWAJ0F8ziQul6HdA9yTaf3z0DdE1IXWWB8QLQLjAckCb2V7ZfKSek49qGtTzHNucT/YuNNEnDXGCXE/p59+2wXCNMPy0r9D+X0UHyA/4voI2uwvJJVQB6v4duHTTrXjN9DM8APSzSTOhcArrRg5rjHgsr5mtSuwZ2rMwArccF7ioPOYox9CqgVfipRmki+U7LMfG2vffuLYstXJ9XVFWnrzc3d5PaAdDzQE9VPkdVOciw6t3+Da8GOvG1s3XoUd+arGA2T+h0DkB/ALRPLXKge3dMc8Homjp0VyPxbapwp7lQq7Qc7R8mB1q/W26+h2f8gtQOgF4BdOwjTVoFUUnlN3NBRaDpIIVDmd+d13KIfPVv3kOPgUl9E6CP63QOQH8I9LCqF2Ghq6nD7P34jJbD5KKzqe5Tr9Fy4AzfWQ9t6mFFpUb3AFq/fZgA0N8CelA3m6z4UHc1nL5EnK8blIDuMBxs6neX6tAofYtkpXBcKvRNY7mXpNvuZrxBOzkJXe3uA7Qrr6dAm+Bca8oZDnU93bwH2nTos97w9IVLK4XZWmSIr7M9hb6FHPJRei8CpM+X2gHQW4D2QzgSMFUs3q/mqmMFoNk0TlDTat8S0Gp5pXAMeIKUYwjS1fOldgD0JqAbXaMETFklOJVSnhxomySPdhrkLoqTSEmcVABaJT9n0NUOgE4jCL8nNknu8Ljp2+/6Vs0aoHkiMOp/wJd3fetYFSrfAd22ph/PjP1Ap/PPKjDGdS43X2wedtWeQj0VFL3SWkE3RbR9smM596BN9iJ6hzxZNDfe0w83S9uX41WVge6zwNq+3SRrOA6nhuVNutrdLid0FAvuZlBgv8zqUo6ayMcCbZTOhg1YZgq75p1My+12mPM9Oj2O9T+Y7i5sf0f1v6OF9DZzJu2rh9/t/28wNTlf3Z6a0PfpdH6rHTSKktDBJ3qYGehtB/Y/O50riuMWFN/VJQLQzRM6nd9NamfdQ4zgelwT+Fr/RgC6ecIA2XtK7axWrjUNJYQqaKcLBlI7ALqBTucANFjz7wfIgtQOgH6Kadh+BUA/LScEqR0A/RhjkBMC0M3DllVAagdAPyonBKkdAN08aYAsbL8CoJ9iAnJCAPpJRmH7FQANUjsAGqy5r9QOckIA+lE5IXS1A6CbB0ntargMAPSTckKQ2gHQTzHXNR+9ICcEoB8DNHUGyyoANBgADQYGQIOBAdBgYAA0GBgADQZAg4EB0GBgADQYGAANBkCDgQHQYGAANBgYAA0GBkCDAdBgYAA0GBgADQYGQIOBAdBgADQYGAANBgZAg4GdYH9x6qfIMgxsywAAAABJRU5ErkJggg==", LOGO_REUNI_L = 720, LOGO_REUNI_H = 219;
  /* envoi 153 : visuel de l'évolution du barème (navigateur seulement ; absent hors navigateur) */
  function dessinerEvolution(LB, an0, an1) {
    try {
      const l = 1200, hl = 74, h = 40 + LB.length * hl + 20, c = document.createElement("canvas"); c.width = l; c.height = h;
      const g = c.getContext("2d"); g.fillStyle = "#FFFFFF"; g.fillRect(0, 0, l, h); g.font = "22px Arial"; g.textBaseline = "middle";
      const x0 = 420, x1 = l - 120, fmt = (v) => v >= 1000 ? (Math.round(v / 100) / 10).toLocaleString("fr-FR") + " M€" : v + " k€";
      g.fillStyle = "#5C6670"; g.fillText("€ par hectare (milliers) — " + an0 + " en gris, " + an1 + " en bordeaux", 20, 22);
      LB.forEach((r, i) => { const y = 50 + i * hl, q = r.prec && !r.prec.incoherente ? r.prec : null;
        const vals = [r.mini, r.maxi, r.dom].concat(q ? [q.mini, q.maxi, q.dom] : []).filter((v) => v != null), m = Math.max(1, ...vals), X = (v) => x0 + (x1 - x0) * v / m;
        g.fillStyle = "#0F2238"; g.font = "bold 21px Arial"; const nom = (r.nom + " (" + r.dep + ")"); g.fillText(nom.length > 34 ? nom.slice(0, 33) + "…" : nom, 20, y + 22);
        const barre = (a, b, d, yy, coul) => { if (a == null || b == null) { g.fillStyle = "#5C6670"; g.font = "19px Arial"; g.fillText("ND", x0, yy + 9); return; }
          g.fillStyle = coul; g.fillRect(X(a), yy, Math.max(3, X(b) - X(a)), 18); if (d != null) { g.fillStyle = "#000000"; g.fillRect(X(d) - 2, yy - 4, 4, 26); }
          g.fillStyle = "#5C6670"; g.font = "18px Arial"; g.fillText(fmt(b), Math.min(X(b) + 8, l - 110), yy + 9); };
        if (q) barre(q.mini, q.maxi, q.dom, y + 4, "#B9C0C8"); else { g.fillStyle = "#5C6670"; g.font = "18px Arial"; g.fillText(an0 + " : —", x0, y + 13); }
        barre(r.mini, r.maxi, r.dom, y + 32, "#5E1224");
        g.strokeStyle = "#DADFE4"; g.beginPath(); g.moveTo(20, y + hl - 8); g.lineTo(l - 20, y + hl - 8); g.stroke(); });
      return { png: octets(c.toDataURL("image/png").split(",")[1]), l, h };
    } catch (e) { return null; }
  }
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
  /* envoi 164 : groupes de parcelles du dossier, restreints aux parcelles analysées, avec leurs chiffres (cadastre, vigne, alertes) */
  function groupesRapport(ETAT) {
    const Gd = (ETAT.dossier && ETAT.dossier.groupes) || {}, liste = Gd.liste || [];
    if (!liste.length) return [];
    const norme = (r) => String(r || "").replace(/\s+/g, "").toUpperCase();
    const parRef = new Map((ETAT.parcelles || []).map((x) => [norme(x.ref), x])), res = new Map([...(ETAT.resultats || new Map()).values()].map((r) => [norme(r.ref), r]));
    const alertes = ((ETAT.voyants || {}).alertes || []);
    return liste.slice().sort((a, b) => a.numero - b.numero).map((g) => {
      const refs = (g.refs || []).map(norme).filter((r) => res.has(r)); if (!refs.length) return null;
      const S = new Set(refs);
      return { num: String(g.numero).padStart(4, "0"), source: g.source, manuel: !!g.manuel, refs,
        communes: [...new Set(refs.map((r) => (parRef.get(r) || {}).commune || r.slice(0, 5)))].sort((a, b) => a.localeCompare(b, "fr")),
        cad: refs.reduce((t, r) => t + ((parRef.get(r) || {}).contenance_m2 || 0), 0),
        vigne: refs.reduce((t, r) => t + VIGNE_REF(res.get(r), parRef.get(r) || {}), 0),
        alertes: alertes.filter((a) => (a.refs || []).some((r) => S.has(norme(r)))).length };
    }).filter(Boolean);
  }
  function dessinerCommune(cle, ETAT, outils, refsGroupe) {
    const parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const aRegarder = new Set((ETAT.aRegarder || []).map((x) => x.r.ref));
    /* envoi 164 : refsGroupe (Set) = plan d'un groupe de parcelles au lieu d'une commune ; les supposées louées d'un seul tenant avec le groupe sont gardées */
    const dedans = (ref) => refsGroupe ? refsGroupe.has(String(ref).replace(/\s+/g, "").toUpperCase()) : String(ref).slice(0, 5) === cle;
    const parcelles = [...(ETAT.resultats || new Map()).values()].filter((r) => r.geometrie && dedans(r.ref));
    const louees = (ETAT.louees || []).filter((x) => x.geometrie && (refsGroupe ? (x.avec || []).some((r) => dedans(r)) : x.ref.slice(0, 5) === cle));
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

  function construire(ETAT, d, outils, annexes) {
    LANG = annexes && annexes.lang === "en" ? "en" : "fr"; const EN = LANG === "en";
    outils = outils || (typeof document !== "undefined" ? OUTILS_NAVIGATEUR : null);
    const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
            Header, Footer, PageNumber, PageBreak, HeadingLevel, ImageRun, PageOrientation, ExternalHyperlink } = d;
    /* envoi 143 : en anglais, chaque terme de droit français reçoit une courte explication à sa première occurrence (ordre de lecture) */
    const glossVu = new Set();
    const gloss = (x) => { if (!EN || !x) return x; GLOSS_EN.forEach(([re, ex], i) => { if (glossVu.has(i)) return; const m = x.match(re); if (!m) return;
      glossVu.add(i); x = x.slice(0, m.index + m[0].length) + " (" + ex + ")" + x.slice(m.index + m[0].length); }); return x; };
    const t = (texte, o = {}) => new TextRun({ text: o.brut ? LD(String(texte == null ? "" : texte)) : gloss(LD(String(texte == null ? "" : texte))), font: POLICE, size: o.size || 20, bold: o.bold, italics: o.italics, color: o.color });
    const p = (texte, o = {}) => new Paragraph({ children: Array.isArray(texte) ? texte : [t(texte, o)], spacing: { after: o.after == null ? 120 : o.after, before: o.before || 0 }, alignment: o.align });
    /* envoi 79 (JFD : « j'aimerais qu'on mette un sommaire ») : chaque titre porte un signet ; le sommaire, placé après la garde,
       renvoie à chaque titre par un lien */
    const { Bookmark, InternalHyperlink } = d;
    const plan = [];
    /* la bibliothèque docx 8.5.0 donne le même numéro interne (1) à tous les signets : Word peut alors n'en garder qu'un.
       Chaque signet reçoit donc ici son propre numéro. */
    const signet = (id, n, enfants) => { const b = new Bookmark({ id, children: enfants });
      try { b.start.root[0].root.id = 100 + n; b.end.root[0].root.id = 100 + n; } catch (e) {}
      return b; };
    /* envoi 143 : identifiant stable par partie numérotée (et pour la filiation), pour que l'executive summary, construit en premier, y renvoie */
    const idDe = (texte) => { const m = /^(\d+)\./.exec(texte); return m ? "vitis_s" + m[1] : /^(Annexe|Appendix) — (filiation|cadastral lineage)/.test(texte) ? "vitis_filiation" : "vitis_t" + (plan.length + 1); };
    const titre = (texte) => { const id = idDe(texte); plan.push({ id, texte });
      return new Paragraph({ children: Bookmark ? [signet(id, plan.length, [t(texte, { size: 28, bold: true, color: ACCENT, brut: true })])] : [t(texte, { size: 28, bold: true, color: ACCENT, brut: true })], spacing: { before: 320, after: 140 }, keepNext: true,
        border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } } }); };
    const sous = (texte) => new Paragraph({ children: [t(texte, { size: 22, bold: true, color: ACCENT, brut: true })], spacing: { before: 200, after: 100 } });
    const puce = (texte) => new Paragraph({ children: [t(texte)], bullet: { level: 0 }, spacing: { after: 80 } });
    const bord = { style: BorderStyle.SINGLE, size: 4, color: "DADFE4" };
    const cell = (texte, o = {}) => new TableCell({
      children: [new Paragraph({ children: [t(texte, { size: o.size || 18, bold: o.bold, color: o.color })], alignment: o.droite ? AlignmentType.RIGHT : AlignmentType.LEFT })],
      shading: o.fond ? { type: ShadingType.CLEAR, color: "auto", fill: o.fond } : undefined,
      borders: { top: bord, bottom: bord, left: bord, right: bord }, margins: { top: 50, bottom: 50, left: 80, right: 80 },
      width: o.largeur ? { size: o.largeur, type: WidthType.PERCENTAGE } : undefined });
    const tableau = (entetes, lignes, droites = [], largeurs = []) => new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ tableHeader: true, children: entetes.map((e, i) => cell(e, { bold: true, color: "FFFFFF", fond: ACCENT, droite: droites.includes(i), largeur: largeurs[i] })) })]
        .concat(lignes.map((l, j) => new TableRow({ children: l.map((v, i) => cell(v, { droite: droites.includes(i), fond: j % 2 ? "F4F5F7" : undefined, largeur: largeurs[i] })) }))) });

    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totCad = 0, totVigne = 0, totRpg = 0, campagne = null; const aoc = new Map();
    lignes.forEach((r) => {
      const x = parRef.get(r.ref) || {}; totCad += x.contenance_m2 || 0;
      totVigne += VIGNE_REF(r, x); if (r.rpg && r.rpg.vigne_m2) totRpg += r.rpg.vigne_m2;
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
    if (ImageRun) corps.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 900 }, children: [new ImageRun({ data: octets(LOGO_REUNI), transformation: { width: 300, height: Math.round(300 * LOGO_REUNI_H / LOGO_REUNI_L) } })] }));
    /* envoi 79 (JFD, « 2 ») : le nom de l'outil ne figure plus sur la garde ; il reste en petit dans le pied de page */
    corps.push(p([t(L("Audit du patrimoine viticole"), { size: 48, bold: true, color: ACCENT })], { align: AlignmentType.CENTER, after: 600 }));
    corps.push(p([t(soc.denomination || "", { size: 36, bold: true })], { align: AlignmentType.CENTER, after: 80 }));
    corps.push(p([t(L("SIREN ") + (soc.siren || ""), { size: 22, color: GRIS })], { align: AlignmentType.CENTER, after: 80 }));
    if (soc.siege) corps.push(p([t(soc.siege, { size: 22, color: GRIS })], { align: AlignmentType.CENTER, after: 600 }));
    corps.push(p([t(L("Rapport établi le ") + auj(), { size: 22 })], { align: AlignmentType.CENTER, after: 300 }));
    /* envoi 148 (07/12/2026, JFD « ok », 23 h 57) : version provisoire tant que le notaire associé du dossier n'a pas validé */
    { const VV = (annexes && annexes.version) || {}, jr = VV.le ? new Date(VV.le).toLocaleDateString(EN ? "en-GB" : "fr-FR", { day: "numeric", month: "long", year: "numeric" }) : "";
      corps.push(p([t(VV.definitive ? (EN ? "Final version, approved by " + (VV.par || "the partner in charge") + (jr ? " on " + jr : "") : "Version définitive, validée par " + (VV.par || "le notaire associé") + (jr ? " le " + jr : ""))
        : (EN ? "DRAFT — not yet approved by the partner in charge" : "VERSION PROVISOIRE — non encore validée par le notaire associé en charge du dossier"), { size: 22, bold: true, color: VV.definitive ? ACCENT : "9B1B30", brut: true })], { align: AlignmentType.CENTER, after: 900 })); }
    /* envoi 182 (11/12/2026, arbitrage vocal de JFD, 16 h 20) : plus de mention « document de travail » dans le rapport en PDF ;
       elle reste dans le Word, qui est le document de travail */
    const ENPDF = !!(annexes && annexes.format === "pdf");
    corps.push(p([t(L((ENPDF ? "Rapport établi" : "Document de travail établi") + " à partir de données publiques (fichier des propriétaires, délimitation parcellaire de l’INAO, registre parcellaire graphique, protections environnementales et patrimoniales). Les faits relevés le sont sans conclusion ; ils appellent les pièces réclamées au client."), { size: 18, italics: true, color: GRIS })], { align: AlignmentType.CENTER }));
    /* envoi 143 (JFD, 22 h 36) : surfaces gardées en ha, a, ca ; équivalence en acres indiquée en tête du rapport anglais */
    if (EN) corps.push(p([t("Areas are given in hectares (ha), ares (a) and centiares (ca), as in French land records: 1 hectare = 2.471 acres; 1 are = 100 m².", { size: 18, italics: true, color: GRIS, brut: true })], { align: AlignmentType.CENTER, before: 200 }));
    /* envoi 181 (11/12/2026, arbitrages de JFD des 10 et 11/12) : rapport DÉFINITIF en PDF — code QR et lien de vérification PISTIS */
    if (annexes && annexes.pistis && ImageRun) {
      const P = annexes.pistis, sans = { style: BorderStyle.NONE }, aucun = { top: sans, bottom: sans, left: sans, right: sans }, LG = 9638;
      corps.push(new Table({ width: { size: LG, type: WidthType.DXA }, columnWidths: [1900, LG - 1900], rows: [new TableRow({ cantSplit: true, children: [
        new TableCell({ width: { size: 1900, type: WidthType.DXA }, borders: aucun, margins: { top: 0, bottom: 0, left: 0, right: 120 },
          children: [new Paragraph({ children: [new ImageRun({ data: P.png, transformation: { width: 112, height: 112 } })] })] }),
        new TableCell({ width: { size: LG - 1900, type: WidthType.DXA }, borders: aucun, margins: { top: 120, bottom: 0, left: 120, right: 0 }, children: [
          p([t(EN ? "Check the authenticity of this report" : "Vérifier l’authenticité de ce rapport", { size: 20, bold: true, color: ACCENT, brut: true })], { after: 60 }),
          p([t(EN ? "Scan the code or open " : "Scannez le code ou ouvrez ", { size: 17, color: GRIS, brut: true }),
            ExternalHyperlink ? new ExternalHyperlink({ link: P.lien, children: [new TextRun({ text: EN ? "the FIDAL Notaires verification page" : "la page de vérification de FIDAL Notaires", font: POLICE, size: 17, color: "33838B", underline: {} })] })
              : t(P.lien, { size: 17, color: GRIS, brut: true }),
            t(EN ? ": it confirms the date of issue and, if you upload it, that this file has not been altered." : " : elle confirme la date d’émission et, si vous la déposez, que ce fichier n’a pas été modifié.", { size: 17, color: GRIS, brut: true })], { after: 60 }),
          p([t((EN ? "Number: " : "Numéro : ") + P.numero, { size: 13, color: GRIS, brut: true })], { after: 0 })] }),
      ] })] }));
    }
    corps.push(new Paragraph({ children: [new PageBreak()] }));
    /* ---------- envoi 142 (07/12/2026, arbitrage vocal de JFD, 19 h 35-19 h 46) : EXECUTIVE SUMMARY en tête du rapport ----------
       Une page, avant le sommaire : périmètre ; verdict d'ensemble ; les trois alertes les plus lourdes (pastille de couleur, nombre,
       piste pour l'opération, renvoi à la partie détaillée) ; pièces et sources manquantes avec la raison de leur absence ; valeur sur
       une ligne (« estimation arithmétique, à titre indicatif ») ; date, auteur et version du dossier. Titre gardé en anglais (JFD). */
    {
      const R = (annexes || {}).resume || {}, VY2 = ETAT.voyants, es = [];
      const FOND2 = { canard: "0E6E6B", jaune: "C99A00", orange: "C8651B", carmin: "9B1B30" }, COUL_NIV = { eleve: "carmin", moyen: "orange", faible: "jaune" };
      const RANG = { faible: 1, moyen: 2, eleve: 3 }, LIBN = EN ? { faible: "low", moyen: "medium", eleve: "high" } : { faible: "faible", moyen: "moyen", eleve: "élevé" };
      /* envoi 143 : l'executive summary est construit avant les parties ; il renvoie à leur identifiant stable (idDe) */
      const TITRES = { "1.": "1. Synthèse", "2.": "2. Valorisation indicative", "3.": "3. Comparaison des surfaces et écarts", "4.": "4. Parcelles supposées louées",
        "5.": "5. Protections patrimoniales et environnementales", "6.": "6. Groupe : remontée vers la société mère", "7.": "7. Urbanisme", "8.": "8. Bâtiments et autorisations d’urbanisme",
        "9.": "9. Pièces à réclamer au client", "10.": "10. Encépagement et pièces viticoles", "11.": "11. Sources et réserves", "Annexe — filiation": "Annexe — filiation cadastrale (HISTO)" };
      const lien = (cle) => { const titreP = L(TITRES[cle] || TITRES["11."]);
        const r = new TextRun({ text: "→ " + titreP, font: POLICE, size: 17, color: ACCENT, underline: {} });
        return [t(L("Détail : "), { size: 17, color: GRIS }), InternalHyperlink ? new InternalHyperlink({ anchor: idDe(titreP), children: [r] }) : r]; };
      const sansBord = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
      const ligneEs = (texte) => new Paragraph({ children: [t(texte, { size: 22, bold: true, color: ACCENT })], spacing: { before: 220, after: 90 }, keepNext: true });
      const communes = new Set((ETAT.parcelles || []).map((x) => x.commune || String(x.ref || "").slice(0, 5)).filter(Boolean));
      const dateDonnees = R.analyseLe ? new Date(R.analyseLe).toLocaleDateString(LOC(), { day: "numeric", month: "long", year: "numeric" }) : auj();
      es.push(new Paragraph({ children: [t(L("Executive summary"), { size: 34, bold: true, color: ACCENT })], spacing: { after: 120 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } } }));
      /* périmètre */
      es.push(p([t(L("Périmètre : "), { bold: true, size: 19 }), t((soc.denomination || "") + (soc.siren ? L(" (SIREN ") + soc.siren + ")" : "") + " — " + nf.format(nbDetenues) + L(" parcelle") + (nbDetenues > 1 ? "s" : "") + ", " + ha(contDetenue) + L(" ha, sur ").replace(" ha,", EN ? " ha (" + nf.format(Math.round(contDetenue / 10000 * 2.471 * 10) / 10) + " acres)," : " ha,") + nf.format(communes.size) + L(" commune") + (communes.size > 1 ? "s" : "") + L(" — données relevées le ") + dateDonnees + ".", { size: 19 })], { after: 160 }));
      /* verdict */
      const alertes = VY2 ? (VY2.alertes || []).slice() : [];
      const haut = alertes.reduce((r, x) => Math.max(r, RANG[x.niveau] || 0), 0), coulV = ["canard", "jaune", "orange", "carmin"][haut];
      const VERDICT = {
        carmin: [L("Risque élevé"), L("Au moins un point est susceptible d’affecter la réalisation ou les conditions de l’opération : il appelle une vérification avant tout engagement.")],
        orange: [L("Risque moyen"), L("Des points appellent des pièces ou une analyse ; à ce stade, ils ne mettent pas en cause la réalisation de l’opération.")],
        jaune: [L("Risque faible"), L("Seules des vérifications de second rang sont relevées.")],
        canard: [L("Aucun point relevé"), L("Rien n’est relevé au vu des sources interrogées.")] };
      es.push(ligneEs(L("Verdict d’ensemble")));
      if (VY2) {
        const cpt = (n) => alertes.filter((x) => x.niveau === n).length;
        es.push(new Table({ width: { size: 9638, type: WidthType.DXA }, columnWidths: [260, 9378], rows: [new TableRow({ children: [
          new TableCell({ width: { size: 260, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: FOND2[coulV] }, borders: { top: sansBord, bottom: sansBord, left: sansBord, right: sansBord }, children: [new Paragraph("")] }),
          new TableCell({ width: { size: 9378, type: WidthType.DXA }, borders: { top: sansBord, bottom: sansBord, left: sansBord, right: sansBord }, margins: { top: 60, bottom: 60, left: 140, right: 80 }, children: [
            new Paragraph({ children: [t(VERDICT[coulV][0] + ". ", { size: 21, bold: true, color: FOND2[coulV] }), t(VERDICT[coulV][1], { size: 20 })] }),
            new Paragraph({ spacing: { before: 60 }, children: [t(!alertes.length ? L("Aucune alerte.") : EN ? nf.format(alertes.length) + " alert type" + (alertes.length > 1 ? "s" : "") + " found: " + cpt("eleve") + " high, " + cpt("moyen") + " medium, " + cpt("faible") + " low."
              : nf.format(alertes.length) + " type" + (alertes.length > 1 ? "s" : "") + " d’alerte relevé" + (alertes.length > 1 ? "s" : "") + " : " + cpt("eleve") + " élevé" + (cpt("eleve") > 1 ? "s" : "") + ", " + cpt("moyen") + " moyen" + (cpt("moyen") > 1 ? "s" : "") + ", " + cpt("faible") + " faible" + (cpt("faible") > 1 ? "s" : "") + ".", { size: 18, color: GRIS })] })] })] })] }));
      } else es.push(p(L("Voyants non calculés : l’analyse du dossier est à lancer avant de produire ce rapport."), { italics: true, color: GRIS }));
      /* trois alertes les plus lourdes */
      const tri = alertes.sort((a, b) => (RANG[b.niveau] || 0) - (RANG[a.niveau] || 0) || b.nb - a.nb).slice(0, 3);
      if (tri.length) {
        es.push(ligneEs(tri.length > 1 ? L("Les ") + tri.length + L(" alertes les plus lourdes") : L("L’alerte relevée")));
        tri.forEach((x) => {
          const c = COUL_NIV[x.niveau] || "jaune", ren = RENVOI[x.n] || "11.";
          es.push(new Table({ width: { size: 9638, type: WidthType.DXA }, columnWidths: [260, 9378], rows: [new TableRow({ children: [
            new TableCell({ width: { size: 260, type: WidthType.DXA }, shading: { type: ShadingType.CLEAR, color: "auto", fill: FOND2[c] }, borders: { top: sansBord, bottom: sansBord, left: sansBord, right: sansBord }, children: [new Paragraph("")] }),
            new TableCell({ width: { size: 9378, type: WidthType.DXA }, borders: { top: sansBord, bottom: { style: BorderStyle.SINGLE, size: 4, color: "DADFE4" }, left: sansBord, right: sansBord }, margins: { top: 50, bottom: 70, left: 140, right: 80 }, children: [
              new Paragraph({ children: [t(x.lib, { size: 20, bold: true }), t("  —  " + nf.format(x.nb) + L(" cas") + (EN ? "; " + LIBN[x.niveau] + " risk" : " ; risque " + LIBN[x.niveau]), { size: 18, color: GRIS })] }),
              new Paragraph({ spacing: { before: 40 }, children: [t(L("Pour l’opération : "), { size: 18, bold: true, color: FOND2[c] }), t(L(CONSEIL[x.n] || "point à vérifier sur pièces."), { size: 18 })] }),
              new Paragraph({ spacing: { before: 40 }, children: lien(ren) })] })] })] }));
          es.push(p("", { after: 60 }));
        });
        if (alertes.length > 3) es.push(p((alertes.length > 4 ? L("Les ") + (alertes.length - 3) + L(" autres alertes figurent dans les parties détaillées") : L("L’autre alerte figure dans la partie détaillée")) + L(" du rapport."), { size: 17, italics: true, color: GRIS }));
      }
      /* pièces et sources manquantes, avec la raison de leur absence */
      es.push(ligneEs(L("Ce qui manque encore pour conclure")));
      const manque = [];
      if (Array.isArray(R.pieces)) R.pieces.filter((x) => x.statut !== "recue").forEach((x) => manque.push([x.libelle || x.cle,
        x.statut === "demandee" ? L("demandée le ") + (x.demandee_le ? new Date(x.demandee_le).toLocaleDateString(LOC()) : "?") + (x.dest_nom || x.dest ? L(" à ") + (x.dest_nom || x.dest) : "") + L(", non reçue") + (x.relances ? " (" + x.relances + L(" relance") + (x.relances > 1 ? "s" : "") + ")" : "") : L("jamais demandée")]));
      (R.erreurs || []).forEach((e) => manque.push([L("Source : ") + String(e).replace(/ \(.*$/, ""), L("service sans réponse lors de l’analyse (") + (String(e).match(/\((.*)\)$/) || [, L("erreur")])[1] + ")"]));
      const sansRep = alertes.find((x) => x.n === 14); if (sansRep) manque.push([L("Registre parcellaire ou appellations"), L("service sans réponse pour ") + nf.format(sansRep.nb) + L(" parcelle") + (sansRep.nb > 1 ? "s" : "")]);
      if (!R.risquesCommandes && !(ETAT.risques && ETAT.risques.fin)) manque.push([L("État des risques (RISQUES)"), L("non commandé lors de cet audit (commande à la demande)")]);
      if (manque.length) es.push(tableau([L("Élément"), L("Raison de l’absence")], manque, [], [52, 48]));
      else es.push(p(Array.isArray(R.pieces) ? L("Toutes les pièces attendues sont reçues et toutes les sources ont répondu.") : L("Toutes les sources ont répondu. Liste des pièces non disponible : dossier non ouvert dans VITIS."), { size: 19 }));
      if (!Array.isArray(R.pieces) && manque.length) es.push(p(L("Liste des pièces non disponible : dossier non ouvert dans VITIS."), { size: 17, italics: true, color: GRIS }));
      /* valeur, une ligne */
      const val = [];
      if (V && V.evaluees && V.evaluees.length) val.push(L("vignes ") + nf.format(V.bas) + L(" € à ") + nf.format(V.haut) + " €");
      if (ETAT.terres && ETAT.terres.detenues && ETAT.terres.detenues.n) val.push(L("terres ") + nf.format(ETAT.terres.detenues.bas) + L(" € à ") + nf.format(ETAT.terres.detenues.haut) + " €");
      es.push(p([t(L("Valeur indicative : "), { size: 18, bold: true }), t((val.join(" ; ") || L("non calculée")) + L(" — estimation arithmétique, à titre indicatif (barèmes 2025)."), { size: 18, color: GRIS })], { before: 220 }));
      /* date, auteur, version */
      es.push(p(L("Établi le ") + auj() + (R.auteur ? L(" par ") + R.auteur : "") + (R.version ? L(" — version n° ") + R.version + L(" du dossier") : L(" — dossier non enregistré en base")) + ".", { size: 16, italics: true, color: GRIS, before: 160 }));
      es.push(new Paragraph({ children: [new PageBreak()] }));
      corps.push(...es);
    }
    const rangSommaire = corps.length;

    /* 1. synthèse chiffrée d'une page */
    corps.push(titre(L("1. Synthèse")));
    corps.push(tableau([L("Élément"), L("Valeur")], [
      [L("Parcelles détenues (fichier des propriétaires)"), nf.format(nbDetenues) + L(" parcelles — ") + ha(contDetenue) + L(" ha")],
      [L("Parcelles analysées"), nf.format(lignes.length) + " — " + ha(totCad) + L(" ha au cadastre")],
      [L("Surface en vigne (") + LIB_VIGNE_REF() + ")", ha(totVigne) + L(" ha")],
      [L("Vigne déclarée au registre parcellaire (aides PAC") + (campagne ? L(", campagne ") + campagne : "") + ")", ha(totRpg) + L(" ha")],
      [L("Parcelles supposées louées"), nf.format(louees.length) + L(" parcelles — ") + ha(totLouees) + L(" ha de vigne déclarée")],
      [L("Appellations rencontrées"), nf.format(aoc.size)],
      [L("Parcelles à regarder (écarts)"), nf.format(aRegarder.length)],
      [L("Protections relevées"), nf.format(prot.size)],
      [L("Valeur indicative au barème des vignes 2025"), V ? nf.format(V.bas) + L(" € à ") + nf.format(V.haut) + " € (" + nf.format(V.evaluees.length) + L(" parcelles, ") + ha(V.surf) + L(" ha de vigne évaluée)") : L("non calculée")],
      [L("Valeur indicative au barème des terres 2025 (parcelles détenues non évaluées en vigne)"), ETAT.terres ? nf.format(ETAT.terres.detenues.bas) + L(" € à ") + nf.format(ETAT.terres.detenues.haut) + " € (" + nf.format(ETAT.terres.detenues.n) + L(" parcelles)") : L("non calculée")],
      [L("Âge des vignes, cépages, densités"), L("à tirer du relevé du casier viticole réclamé au client")],
    ], [], [55, 45]));
    /* envoi 54 : voyants par famille (niveaux de risque préconfigurés) */
    const VY = ETAT.voyants;
    if (VY) {
      corps.push(sous(L("Voyants par famille")));
      const FOND = { canard: "0E6E6B", jaune: "C99A00", orange: "C8651B", carmin: "9B1B30" };
      corps.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: VY.familles.map((f) => new TableRow({ children: [
        new TableCell({ width: { size: 4, type: WidthType.PERCENTAGE }, shading: { type: ShadingType.CLEAR, color: "auto", fill: FOND[f.couleur] }, children: [new Paragraph("")] }),
        new TableCell({ width: { size: 26, type: WidthType.PERCENTAGE }, margins: { top: 50, bottom: 50, left: 80, right: 80 }, children: [new Paragraph({ children: [t(f.nom, { size: 18, bold: true })] })] }),
        new TableCell({ width: { size: 70, type: WidthType.PERCENTAGE }, margins: { top: 50, bottom: 50, left: 80, right: 80 }, children: [new Paragraph({ children: [t(f.phrase, { size: 18 })] })] })] })) }));
      corps.push(p(L("Canard : rien relevé ; jaune : risque faible ; orange : risque moyen ; carmin : risque élevé. Niveaux fixés par une liste préconfigurée, modifiable par l’administrateur général seulement."), { size: 16, italics: true, color: GRIS, before: 60 }));
    }
    if (aoc.size) {
      corps.push(sous(L("Répartition par appellation")));
      corps.push(tableau([L("Appellation"), L("Parcelles"), L("Surface comprise (ha)")], [...aoc].sort((a, b) => b[1].s - a[1].s).map(([n, e]) => [n, nf.format(e.n), ha(e.s)]), [1, 2], [60, 15, 25]));
      corps.push(p(L("Une parcelle relève souvent de plusieurs appellations emboîtées (régionale, sous-régionale, communale) : les surfaces ne s’additionnent pas d’une appellation à l’autre."), { size: 17, italics: true, color: GRIS, before: 80 }));
    }

    /* 2. valorisation indicative (envoi 5) */
    /* envoi 28 : éléments d'appréciation SAFER et contrôle des structures (faits, aucune conclusion) */
    const A1 = ETAT.appreciation;
    if (A1) { corps.push(sous(L("Éléments d’appréciation : droit de préemption de la SAFER et contrôle des structures")));
      corps.push(p(L("VITIS ne conclut pas : l’acquéreur et la forme de l’opération ne sont pas forcément connus au moment de l’audit. Surface cadastrale détenue : ") + ha(A1.tot) + L(" ha, dont ") + ha(A1.agri) + L(" ha de terres, prés, vignes et vergers et ") + ha(A1.vigne) + L(" ha de vigne au cadastre") + (A1.cviTot != null ? L(" ; surface plantée au relevé du casier : ") + ha(A1.cviTot) + L(" ha, dont ") + ha(A1.cviFermage) + L(" ha en fermage") : "") + (A1.louees ? " ; " + A1.louees + L(" parcelles supposées louées à la société") : "") + (A1.baux.length ? L(" ; baux déposés au nom de la société, en place depuis ") + A1.baux.map((b) => b.ans != null ? b.ans + L(" ans") : "?").join(", ") : "") + "."));
      corps.push(tableau([L("Département"), L("Parcelles"), L("Surface détenue (ha)"), L("Terres, prés, vignes (ha)"), L("Vigne au cadastre (ha)")], A1.dep.map(([d, e]) => [d, nf.format(e.n), ha(e.m2), ha(e.agri), ha(e.vigne)]), [1, 2, 3, 4], [20, 15, 22, 22, 21]));
      const S1 = A1.sdrea;
      if (S1 && S1.lignes.length) {
        corps.push(p(L("Surface agricole pondérée estimée de la société au sens du schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine (arrêté du préfet de région du 6 septembre 2023, annexe 2) : ") + ha(S1.ponderee) + L(" ha, ") + (S1.ponderee >= S1.excessif * 1e4 ? L("au-delà du seuil d’agrandissement excessif de 140 ha") : S1.ponderee >= S1.seuil * 1e4 ? L("au-delà du seuil de contrôle de 70 ha et en deçà de 140 ha") : L("en deçà du seuil de contrôle de 70 ha")) + L(". Base des vignes : ") + S1.base + ".", { before: 120 }));
        corps.push(tableau([L("Catégorie (annexe 2)"), L("Coefficient"), L("Surface réelle (ha)"), L("Surface pondérée (ha)")],
          S1.lignes.map((l) => [l.libelle, l.coef.toLocaleString(LOC()), ha(l.m2), ha(l.pond)]).concat([["Total", "", ha(S1.vigneM2 + S1.terres), ha(S1.ponderee)]]), [1, 2, 3], [46, 14, 20, 20]));
        const n1 = [];
        if (S1.aConfirmer) n1.push(ha(S1.aConfirmer) + L(" ha sans groupe au schéma (") + S1.nonClassees.map(([k, m]) => k + " : " + ha(m) + L(" ha")).join(" ; ") + L("), comptés au groupe 1 : à confirmer auprès de la DDTM."));
        if (S1.vergers) n1.push(L("Vergers détenus (") + ha(S1.vergers) + L(" ha) non pondérés : coefficient selon l’espèce."));
        n1.push(L("Terres et prés : contenance cadastrale des parcelles détenues, exploitées par la société ou louées. Surface de la société seule : l’opération s’apprécie au niveau du repreneur, toutes ses surfaces additionnées."));
        n1.forEach((x) => corps.push(p(x, { size: 17, italics: true, color: GRIS, before: 60 })));
      }
      A1.regles.forEach((t) => corps.push(puce(t))); }
    /* envoi 153 (09/12/2026, arbitrages vocaux de JFD du 09/12) : PAGE DE VALEUR dédiée, LIMITÉE AUX VIGNES (le relevé du casier et le
       barème suffisent pour une fourchette du foncier viticole, pas pour le domaine entier). I. Composition et nature des vignes (données
       exactes du casier) ; II. barème officiel, dernier et avant-dernier, avec l'évolution sur un an ; III. synthèse : fourchettes par
       appellation, avec un total. Le barème des terres et les ventes DVF restent à la suite, hors de cette page. */
    /* envoi 164 (arbitrage vocal de JFD du 08/12) : rapport présenté PAR GROUPE de parcelles (îlot d'un seul tenant) — tableau des
       groupes en fin de synthèse ; un plan par groupe et l'annexe des parcelles rangée par groupe plus bas */
    const GR = groupesRapport(ETAT);
    if (GR.length) {
      const nfh = new Intl.NumberFormat(EN ? "en-GB" : "fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), Gd = ETAT.dossier.groupes || {};
      const nF = GR.filter((g) => g.source === "FUSION").length;
      corps.push(sous(L("Groupes de parcelles (unités foncières)")));
      corps.push(p(L("Un groupe réunit les parcelles d’un seul tenant (îlot) : limite commune d’au moins un mètre, une voie publique séparant deux groupes. Origine : ")
        + [nF ? nF + " " + L("repris de FUSION") : "", GR.length - nF ? (GR.length - nF) + " " + L("calculés par VITIS") : ""].filter(Boolean).join(", ") + ".", { size: 18, color: GRIS }));
      corps.push(tableau([L("Groupe"), L("Commune(s)"), L("Parcelles"), L("Cadastre (ha)"), L("Vigne (ha)"), L("Alertes")],
        GR.map((g) => [g.num + (g.manuel ? " ✎" : ""), g.communes.join(", "), String(g.refs.length), nfh.format(g.cad / 10000), nfh.format(g.vigne / 10000), g.alertes ? String(g.alertes) : "—"]),
        [2, 3, 4, 5], [12, 34, 12, 14, 14, 14]));
      if (GR.some((g) => g.manuel)) corps.push(p("✎ " + L("retouché à la main"), { size: 16, italics: true, color: GRIS }));
    }
    corps.push(new Paragraph({ children: [new PageBreak()] }));
    corps.push(titre(L("2. Valorisation indicative des vignes")));
    corps.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows: [new TableRow({ children: [new TableCell({
      children: [p([t(L("Page limitée à la valorisation des vignes."), { bold: true, color: VIGNE, size: 19 }), t(" " + L("Elle n’évalue ni les bâtiments (chai, cuvier, logements), ni les stocks de vin, ni le matériel, ni les marques, ni les terres hors vigne : ce n’est pas une valeur du domaine ni des titres de la société."), { size: 19 })], { after: 0 })],
      shading: { type: ShadingType.CLEAR, color: "auto", fill: "F6ECEE" }, margins: { top: 100, bottom: 100, left: 140, right: 140 },
      borders: { top: { style: BorderStyle.SINGLE, size: 6, color: VIGNE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: VIGNE }, left: { style: BorderStyle.SINGLE, size: 24, color: VIGNE }, right: { style: BorderStyle.SINGLE, size: 6, color: VIGNE } } })] })] }));
    { /* I. composition et nature des vignes */
      corps.push(sous(L("I. Composition et nature des vignes")));
      const C = ETAT.cvi, an = new Date().getFullYear();
      if (C && (C.plantees || []).length) {
        const det = C.plantees.filter((x) => x.detenue !== false), tous = C.plantees, som = (l) => l.reduce((n, x) => n + (x.surface_m2 || 0), 0);
        const totT = som(tous), totD = som(det), ageDe = (x) => { const m = /(\d{4})$/.exec(x.campagne || ""); return m ? Math.max(0, an - +m[1]) : null; };
        corps.push(p(L("Données du relevé du casier viticole") + (C.edite_le ? L(" édité le ") + C.edite_le : "") + (C.cvi ? L(", CVI n° ") + C.cvi : "") + L(" : ") + ha(totT) + L(" ha plantés pour l’exploitation, dont ") + ha(totD) + L(" ha sur les parcelles détenues par la société (base de la valorisation) et ") + ha(totT - totD) + L(" ha exploités sur des parcelles d’autrui (non évalués)."), { size: 19 }));
        /* par appellation : surface plantée du casier sur les parcelles évaluées, rangée sous l'appellation retenue pour la valorisation */
        if (V && V.evaluees.length) { const cviRef = ETAT.cviParParcelle || new Map(), parA = new Map();
          V.evaluees.forEach((x) => { const e = parA.get(x.libelle) || { n: 0, m2: 0 }; e.n++; e.m2 += cviRef.get(x.ref) || x.base; parA.set(x.libelle, e); });
          corps.push(tableau([L("Appellation retenue"), L("Parcelles"), L("Plantée (ha)"), L("Part")], [...parA].sort((a, b) => b[1].m2 - a[1].m2).map(([n, e]) => [n, nf.format(e.n), ha(e.m2), Math.round(e.m2 * 100 / ([...parA.values()].reduce((s2, y) => s2 + y.m2, 0) || 1)) + " %"]), [1, 2, 3], [52, 14, 18, 16])); }
        const cep = new Map(); det.forEach((x) => { const e = cep.get(x.cepage || "—") || { m2: 0, aP: 0, aM: 0, dP: 0, dM: 0 }; e.m2 += x.surface_m2 || 0; const a = ageDe(x);
          if (a != null) { e.aP += a * x.surface_m2; e.aM += x.surface_m2; } if (x.densite) { e.dP += x.densite * x.surface_m2; e.dM += x.surface_m2; } cep.set(x.cepage || "—", e); });
        if (cep.size) corps.push(tableau([L("Cépage"), L("Surface (ha)"), L("Part"), L("Âge moyen"), L("Densité moyenne (pieds/ha)")], [...cep].sort((a, b) => b[1].m2 - a[1].m2).map(([n, e]) => [n, ha(e.m2), Math.round(e.m2 * 100 / (totD || 1)) + " %", e.aM ? Math.round(e.aP / e.aM) + (Math.round(e.aP / e.aM) <= 1 ? L(" an") : L(" ans")) : "—", e.dM ? nf.format(Math.round(e.dP / e.dM)) : "—"]), [1, 2, 3, 4], [34, 16, 12, 16, 22]));
        const tr = [[L("moins de 4 ans (jeunes vignes)"), 0, 3], [L("4 à 14 ans"), 4, 14], [L("15 à 29 ans"), 15, 29], [L("30 ans et plus"), 30, 999]].map(([n, a, b]) => [n, som(det.filter((x) => { const g = ageDe(x); return g != null && g >= a && g <= b; }))]);
        const sansAge = som(det.filter((x) => ageDe(x) == null));
        corps.push(tableau([L("Âge des vignes"), L("Surface (ha)"), L("Part")], tr.concat(sansAge ? [[L("campagne de plantation non lue"), sansAge]] : []).map(([n, m2]) => [n, ha(m2), Math.round(m2 * 100 / (totD || 1)) + " %"]), [1, 2], [52, 24, 24]));
        corps.push(p(L("Âges calculés à partir de la campagne de plantation déclarée ; surfaces plantées du relevé, qui peuvent différer de la contenance cadastrale."), { size: 17, italics: true, color: GRIS, before: 60 }));
      } else {
        corps.push(p(L("Relevé du casier viticole non déposé : la composition exacte des vignes (cépages, âge, densités) n’est pas connue. La valorisation repose sur les parcelles en nature de vigne au cadastre, sans contrôle de ce qui est réellement planté ; elle reste à reprendre sur le relevé du casier."), { size: 19, color: ORANGE }));
        if (V && V.evaluees.length) corps.push(tableau([L("Appellation retenue"), L("Parcelles"), L("Vigne au cadastre (ha)")], [...V.parAoc].sort((a, b) => b[1].s - a[1].s).map(([n, e]) => [n, nf.format(e.n), ha(e.s)]), [1, 2], [60, 16, 24]));
      }
    }
    { /* II. barème officiel : dernier et avant-dernier */
      corps.push(sous(L("II. Barème officiel : dernière et avant-dernière années")));
      const LB = (V && V.lignesBareme) || [], an1 = (V && V.bareme && V.bareme.annee) || 2025, P0 = V && V.baremePrec, an0 = (P0 && P0.annee) || an1 - 1;
      const kE = (v) => v == null ? "ND" : nf.format(v * 1000);
      const evol = (a, b) => (a == null || b == null || !a) ? "—" : ((b - a) / a * 100 >= 0 ? "+" : "") + (Math.round((b - a) / a * 1000) / 10).toLocaleString(LOC()) + " %";
      corps.push(p(L("Valeurs en euros par hectare, hors taxes et frais d’acte, pour des vignes libres à la vente. Dominante : prix le plus souvent pratiqué ; minimum : 95 % des prix sont supérieurs ; maximum : 5 % des prix sont supérieurs. Barème ") + an1 + " : " + ((V && V.bareme && V.bareme.texte) || "") + "." + (P0 ? " " + L("Barème ") + an0 + " : " + P0.texte + "." : " " + L("Barème de l’année précédente non disponible : l’évolution ne peut pas être montrée.")), { size: 18 }));
      if (LB.length) {
        corps.push(tableau([L("Ligne du barème"), L("Année"), L("Dominante"), L("Minimum"), L("Maximum"), L("Évolution de la dominante")],
          LB.flatMap((l) => { const q = l.prec, lib = l.nom + " (" + l.dep + ")";
            return (q ? [[lib, String(an0), q.incoherente ? L("valeur imprimée incohérente") : kE(q.dom), q.incoherente ? "—" : kE(q.mini), q.incoherente ? "—" : kE(q.maxi), ""]] : [])
              .concat([[q ? "" : lib, String(an1), kE(l.dom), kE(l.mini), kE(l.maxi), q && !q.incoherente ? evol(q.dom, l.dom) : (P0 ? L("absente de l’année précédente") : "—")]]); }), [2, 3, 4, 5], [34, 9, 14, 13, 14, 16]));
        /* visuel : pour chaque ligne, la fourchette (minimum à maximum) des deux années et la dominante, à la même échelle */
        const img = (typeof document !== "undefined" && ImageRun) ? dessinerEvolution(LB.slice(0, 8), an0, an1) : null;
        if (img) { corps.push(new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 120 }, children: [new ImageRun({ data: img.png, transformation: { width: 600, height: Math.round(600 * img.h / img.l) } })] }));
          corps.push(p(L("Barres : fourchette du minimum au maximum ; trait : dominante. Gris : ") + an0 + L(" ; bordeaux : ") + an1 + (LB.length > 8 ? L(" (huit lignes les plus étendues en surface)") : "") + ".", { size: 16, italics: true, color: GRIS, align: AlignmentType.CENTER })); }
      } else corps.push(p(L("Aucune ligne du barème appliquée : aucune parcelle évaluée.")));
    }
    corps.push(sous(L("III. Synthèse : fourchettes par appellation")));

    corps.push(p(L("Fourchette tirée du barème indicatif de la valeur vénale des vignes en 2025 (décision du 10 août 2026, Journal officiel du 19 août 2026, tableau 4 ; sources Groupe Safer et Agreste), parcelle par parcelle : l’appellation du barème la mieux valorisée parmi celles qui couvrent la parcelle, appliquée à la surface en vigne (relevé du casier viticole s’il est déposé, sinon contenance des parcelles en nature de vigne au cadastre), dans la limite de la surface comprise dans cette appellation. Seuls le minimum et le maximum du barème sont retenus, sans valeur moyenne. Valeurs hors taxes et frais d’acte, pour des vignes libres à la vente. Élément d’appréciation et non estimation : l’âge des vignes, l’encépagement et l’état du vignoble pèsent sur la valeur réelle.")));
    if (V && V.evaluees.length) {
      corps.push(tableau([L("Appellation retenue (ligne du barème)"), L("Parcelles"), L("Vigne évaluée (ha)"), L("Bas (€)"), L("Haut (€)")],
        [...V.parAoc].sort((a, b) => b[1].haut - a[1].haut).map(([n, e]) => [n, nf.format(e.n), ha(e.s), nf.format(e.bas), nf.format(e.haut)])
          .concat([[L("Total des vignes évaluées"), nf.format(V.evaluees.length), ha(V.surf), nf.format(V.bas), nf.format(V.haut)]]), [1, 2, 3, 4], [40, 12, 16, 16, 16]));
      corps.push(p(L("Total limité aux vignes évaluées : fourchette arithmétique, à titre indicatif, sans valeur moyenne."), { size: 17, bold: true, color: VIGNE, before: 60 }));
      const notes = [];
      if (V.inao) notes.push(L("Attestation de délimitation de l’INAO") + (V.inao.numero ? " n° " + V.inao.numero : "") + L(" : elle prime sur la délimitation numérisée pour les parcelles qu’elle couvre ; ") + V.inao.recalees + L(" parcelle(s) évaluée(s) sur ses appellations") + (V.inao.partiels ? L(", dont ") + V.inao.partiels + L(" partiellement en AOC (surface comprise selon la Géoplateforme)") : "") + (V.inao.hors.length ? " ; " + V.inao.hors.length + L(" hors AOC, évaluée(s) au barème des terres") : "") + L(". Source indiquée parcelle par parcelle en annexe."));
      if (V.sansVigne.length) notes.push(V.sansVigne.length + L(" parcelle(s) en nature de vigne au cadastre et en aire d’appellation, absente(s) du relevé du casier : non évaluée(s)."));
      if (V.nonDiffuse.length) notes.push(V.nonDiffuse.length + L(" parcelle(s) dont la ligne du barème n’est pas diffusée : non évaluée(s)."));
      if (V.sansLigne.size) notes.push(L("Appellations sans ligne au barème dans le département : ") + [...V.sansLigne.keys()].join(", ") + ".");
      notes.forEach((x) => corps.push(p(x, { size: 17, italics: true, color: GRIS, before: 60 })));
    } else corps.push(p(L("Aucune parcelle évaluée.")));
    const TE = ETAT.terres;
    if (TE && TE.lignes.length) {
      corps.push(sous(L("Barème des terres (terres labourables et prairies naturelles)")));
      corps.push(p(L("Même décision, tableaux 1 (terres libres) et 2 (terres louées), appliqués à la contenance cadastrale des parcelles détenues que le barème des vignes n’évalue pas (terres, prés, vignes non évaluées au barème des vignes, comptées comme terre nue) et, pour information, des parcelles supposées louées, qui ne sont pas détenues. Le barème étant découpé par région agricole, la région de chaque commune est choisie par l’étude ; à défaut, la fourchette est celle du département entier (plus bas minimum et plus haut maximum de ses régions agricoles). Le tableau 1 vise les terres d’au moins 70 ares.")));
      if (TE.choix && TE.choix.length) corps.push(p(L("Régions agricoles retenues : ") + TE.choix.map((c) => c.commune + " : " + c.region).join(" ; ") + ".", { size: 18 }));
      corps.push(tableau([L("Catégorie"), L("Parcelles"), L("Contenance (ha)"), L("Bas (€)"), L("Haut (€)")], [
        [L("Parcelles détenues"), nf.format(TE.detenues.n), ha(TE.detenues.surf), nf.format(TE.detenues.bas), nf.format(TE.detenues.haut)],
        [L("Supposées louées (pour information, non détenues)"), nf.format(TE.louees.n), ha(TE.louees.surf), nf.format(TE.louees.bas), nf.format(TE.louees.haut)]], [1, 2, 3, 4], [40, 12, 16, 16, 16]));
      if (TE.nonCouvertes && TE.nonCouvertes.size) corps.push(p(L("Parcelles détenues non couvertes par ce barème : ") + [...TE.nonCouvertes].map(([k, n]) => k + " (" + n + ")").join(", ") + ".", { size: 17, italics: true, color: GRIS, before: 60 }));
    }

    /* envoi 30 : ventes enregistrées (DVF) */
    const DV = ETAT.dvf;
    if (DV) {
      const eur = (x) => nf.format(Math.round(x));
      corps.push(sous(L("Ventes enregistrées (DVF)")));
      corps.push(p(L("Demandes de valeurs foncières de la DGFiP (jeu « DVF géolocalisées », data.gouv.fr, Licence ouverte 2.0), période ") + (DV.periode.join(", ") || "—") + L(". Ventes de vignes nues : toutes les parcelles de la vente en nature de vigne, sans bâtiment, au moins 10 ares ; prix à l’hectare = valeur foncière rapportée à la surface. Une cession de parts ou d’actions n’y figure pas ; le prix peut comprendre des éléments non fonciers.")));
      if (DV.stats.length) corps.push(tableau([L("Commune"), L("Ventes"), L("Surface vendue (ha)"), L("€/ha bas"), L("€/ha médian"), L("€/ha haut")], DV.stats.map((x) => [x.nom, nf.format(x.n), ha(x.m2), eur(x.bas), eur(x.med), eur(x.haut)]), [1, 2, 3, 4, 5], [30, 10, 15, 15, 15, 15]));
      else corps.push(p(L("Aucune vente de vignes nues dans les communes du portefeuille sur la période.")));
      if (DV.historique.length) {
        corps.push(p(L("Mutations portant sur des parcelles de la société :"), { before: 120 }));
        corps.push(tableau([L("Date"), L("Nature"), L("Valeur (€)"), L("Parcelles de la société"), L("Contenu")], DV.historique.map((h) => [h.date.split("-").reverse().join("/"), h.nature, h.valeur != null ? eur(h.valeur) : "—", h.refs.join(", "), h.contenu]), [2], [12, 14, 14, 32, 28]));
      } else corps.push(p(L("Aucune mutation publiée sur les parcelles de la société sur la période."), { size: 18 }));
      if (DV.echecs.length) corps.push(p(L("Réponse incomplète : ") + DV.echecs.join(" ; ") + ".", { size: 17, italics: true, color: GRIS, before: 60 }));
    }

    /* 3. écarts */
    corps.push(titre(L("3. Comparaison des surfaces et écarts")));
    corps.push(p(L("La surface du cadastre, celle de la parcelle dessinée et celle déclarée en vigne au registre parcellaire graphique doivent concorder. Un écart peut signaler une vigne arrachée ou non plantée, une déclaration erronée, ou une parcelle exploitée en partie seulement. Seuils retenus : 5 % et 100 m² entre cadastre et parcelle dessinée ; 10 % et 500 m² entre cadastre et vigne déclarée. Le relevé du casier viticole permettra de trancher.")));
    if (parMotif.size) corps.push(tableau([L("Motif"), L("Parcelles")], [...parMotif].sort((a, b) => b[1] - a[1]).map(([m, n]) => [m, nf.format(n)]), [1], [80, 20]));
    if (aRegarder.length) {
      corps.push(sous(L("Parcelles à regarder")));
      corps.push(tableau([L("Parcelle"), L("Commune"), L("Ce qui est à regarder"), L("Cadastre (m²)"), L("Registre (m²)")],
        aRegarder.map(({ r, p: x, m }) => [r.ref, x.commune || "", m.join(" ; "), nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—"]), [3, 4], [18, 16, 40, 13, 13]));
    } else corps.push(p(L("Aucun écart relevé.")));
    /* envoi 51 : contrôle des surfaces (cadastre, dessin, casier viticole) */
    const SF = ETAT.surfaces;
    if (SF) {
      corps.push(sous(L("Contrôle des surfaces : cadastre, dessin, casier viticole")));
      corps.push(p(L("Pour chaque parcelle, la contenance du cadastre, la surface de la parcelle dessinée, la surface plantée au relevé du casier viticole et la vigne déclarée au registre parcellaire, qui départage quand le casier ne porte pas la parcelle. Une surface plantée inférieure à la contenance est normale ; quand deux sources concordent, celle qui s’écarte est désignée.") + (SF.cvi ? "" : L(" Relevé du casier non déposé.")), { size: 18 }));
      if (SF.lignes.length) corps.push(tableau([L("Parcelle"), L("Commune"), L("Cadastre (m²)"), L("Dessinée (m²)"), L("Plantée CVI (m²)"), L("Registre (m²)"), L("S’écarte"), L("Constat")],
        SF.lignes.map((x) => [x.ref, x.commune, nf.format(x.cad), nf.format(x.des), x.cvi == null ? "—" : nf.format(x.cvi), x.rpg == null ? "—" : nf.format(x.rpg), x.source, x.constat]), [2, 3, 4, 5], [13, 11, 9, 9, 9, 9, 11, 29]));
      else corps.push(p(L("Les surfaces concordent.")));
    }

    /* 3. supposées louées */
    corps.push(titre(L("4. Parcelles supposées louées")));
    corps.push(p(L("Le registre parcellaire graphique est anonyme, mais une vigne déclarée d’un seul tenant l’est par un seul exploitant. Quand elle couvre à la fois des parcelles de la société et des parcelles qui ne sont pas à son nom, ces dernières sont exploitées par le même exploitant : si la société exploite elle-même ses vignes, elles sont probablement prises à bail ou mises à disposition. Fait relevé, sans conclusion. Une vigne louée séparée des parcelles de la société n’est pas repérée par ce moyen.")));
    if (louees.length) corps.push(tableau([L("Parcelle non détenue"), L("Commune"), L("Contenance (m²)"), L("Vigne déclarée (m²)"), L("D’un seul tenant avec")],
      louees.map((x) => [x.ref, x.commune || "", nf.format(x.contenance_m2 || 0), nf.format(x.recouvre_m2 || 0), (x.avec || []).join(", ")]), [2, 3], [17, 15, 13, 13, 42]));
    else corps.push(p(L("Aucune parcelle supposée louée.")));

    /* 4. protections */
    corps.push(titre(L("5. Protections patrimoniales et environnementales")));
    corps.push(p(L("Natura 2000, ZNIEFF, parcs, réserves naturelles, monuments historiques et leurs abords, sites inscrits ou classés. Faits relevés, sans conclusion. Les servitudes de monuments historiques et de sites ne ressortent que là où elles sont numérisées au Géoportail de l’urbanisme.")));
    if (prot.size) corps.push(tableau([L("Protection"), L("Nom"), L("Parcelles"), L("Surface touchée (ha)")],
      [...prot.values()].sort((a, b) => a.famille.localeCompare(b.famille) || b.s - a.s).map((e) => [e.famille, e.nom, nf.format(e.refs.length), ha(e.s)]), [2, 3], [32, 40, 12, 16]));
    else corps.push(p(L("Aucune protection relevée sur les parcelles analysées.")));
    const RQ = ETAT.risques;
    corps.push(sous(L("État des risques (RISQUES)")));
    if (RQ && RQ.fin) {
      corps.push(p(L("Rapport de synthèse et états des risques établis par RISQUES, un bien par commune") + (RQ.fin.expire_le ? L(" ; documents disponibles jusqu’au ") + new Date(RQ.fin.expire_le).toLocaleDateString(LOC()) : "") + (RQ.fin.rapport ? " : " + RQ.fin.rapport : "") + "."));
      if (RQ.resume && RQ.resume.length) corps.push(tableau([L("Bien"), L("Rubriques qui concernent le bien")], RQ.resume.map((b) => [b.bien + (b.jaune ? L(" (documentation incomplète)") : ""), b.rubriques.join(" ; ") || L("aucune")]), [], [35, 65]));
    } else corps.push(p(L("État des risques non commandé à RISQUES lors de cet audit."), { italics: true, color: GRIS }));

    /* 6. groupe (envoi 6) */
    const G = ETAT.groupe;
    corps.push(titre(L("6. Groupe : remontée vers la société mère")));
    corps.push(p(L("Organigramme reconstitué à partir de l’annuaire officiel des entreprises, de dirigeant personne morale en dirigeant personne morale. Un dirigeant personne morale est un indice de contrôle, non une preuve de détention du capital ; le registre des bénéficiaires effectifs, d’accès restreint, les statuts et le registre des mouvements de titres sont réclamés.")));
    if (G) {
      corps.push(tableau([L("Niveau"), L("Société"), L("SIREN"), L("Lien avec le niveau inférieur")], G.chaine.map((m) => [String(m.niveau), m.denomination + (m.niveau ? "" : L(" (société auditée)")), m.siren, m.qualite_envers_le_niveau_inferieur || "—"]), [0], [10, 45, 15, 30]));
      if (G.filiales.length) {
        corps.push(sous(L("Sociétés dirigées par les sociétés de la chaîne")));
        corps.push(tableau([L("Société"), L("SIREN"), L("Dirigée par"), L("Activité")], G.filiales.map((f) => [f.denomination, f.siren, f.dirigee_par.map((x) => x.denomination + (x.qualite ? " (" + x.qualite + ")" : "")).join(", "), f.ape || ""]), [], [35, 15, 35, 15]));
      }
    } else corps.push(p(L("Groupe non recherché ou annuaire indisponible.")));
    /* envoi 14 : actes et comptes déposés au RNE */
    const R6 = ETAT.rne;
    if (R6 && R6.lignes.length) {
      const dfr = (d) => d ? d.slice(8, 10) + "/" + d.slice(5, 7) + "/" + d.slice(0, 4) : "—";
      corps.push(sous(L("Actes et comptes annuels déposés au Registre national des entreprises")));
      corps.push(tableau([L("Société"), L("SIREN"), L("Derniers statuts déposés"), L("Actes"), L("Derniers comptes (clôture)")],
        R6.lignes.map((x) => [(x.denomination || "") + " — " + x.role, x.siren,
          x.erreur ? L("non interrogé : ") + x.erreur : (x.statuts ? dfr(x.statuts.depose_le) : L("aucuns statuts déposés")),
          x.erreur ? "—" : String(x.actes.length),
          x.erreur ? "—" : (x.compte ? dfr(x.compte.cloture) + (x.compte.type ? " (" + x.compte.type + ")" : "") : L("aucun compte déposé"))]), [3], [34, 13, 20, 8, 25]));
      corps.push(p(L("Les pièces sont téléchargeables dans l’onglet Groupe de VITIS. Les actes et comptes déclarés confidentiels ne sont pas diffusés par le registre.") + (R6.nonTraitees ? " " + R6.nonTraitees + L(" société(s) au-delà de 20 non interrogée(s).") : ""), { italics: true, color: GRIS }));
    }

    /* envoi 53 : sociétés liées au BODACC et alerte de périmètre */
    const L6 = ETAT.liens;
    if (L6) {
      corps.push(sous(L("Sociétés liées au BODACC et alerte de périmètre")));
      const al = L6.societes_liees.filter((l) => l.parcelles);
      corps.push(p(nf.format(L6.societes_liees.length) + L(" société(s) citée(s) dans les ") + nf.format(L6.annonces_lues) + L(" annonces du BODACC de la société ; ") + nf.format(al.length) + L(" avec des parcelles encore inscrites à leur nom au fichier des propriétaires (alerte de périmètre). Dénominations publiées : ") + (L6.denominations.map((x) => x.denomination).join(" ; ") || "—") + L(". Les rôles d’absorbante et d’absorbée sont lus dans le texte de l’avis, à confirmer sur l’acte ; aucune parcelle n’entre dans l’audit sans décision.")));
      if (L6.societes_liees.length) corps.push(tableau([L("Société liée"), L("SIREN"), L("Rôle"), L("Parcelles à son nom"), L("Alerte de périmètre")],
        L6.societes_liees.map((l) => [l.denomination || "—", l.siren, l.roles.join(", ") || L("à qualifier"), l.parcelles == null ? L("non interrogé") : nf.format(l.parcelles) + (l.vignes != null ? L(" (dont ") + nf.format(l.vignes) + L(" en vigne, ") + nf.format(l.memes) + L(" sur les communes du portefeuille)") : ""), l.motif || "—"]), [], [22, 12, 14, 22, 30]));
      if (L6.procedure_collective) corps.push(p(L("Procédure collective de la société : ") + L6.procedure_collective.nature + " (" + new Date(L6.procedure_collective.date).toLocaleDateString(LOC()) + ")" + (L6.procedure_collective.en_cours ? L(", en cours.") : L(", close.")), { bold: L6.procedure_collective.en_cours }));
    }

    /* envoi 15 : marques déposées */
    const M6 = ETAT.marques;
    if (M6) {
      corps.push(sous(L("Marques déposées (base marques de l’INPI)")));
      corps.push(p(M6.vigueur.length + L(" marque") + (M6.vigueur.length > 1 ? "s" : "") + L(" en vigueur, ") + (M6.toutes.length - M6.vigueur.length) + L(" éteinte") + (M6.toutes.length - M6.vigueur.length > 1 ? (EN ? "" : "s") : "") + L(" ou à vérifier. Recherche par SIREN (marques françaises) et par dénomination : une marque d’une société homonyme peut apparaître, une marque déposée sous une ancienne dénomination peut manquer.") + (M6.erreurs.length ? L(" Réserves : ") + M6.erreurs.join(" ; ") + "." : "")));
      if (M6.vigueur.length) corps.push(tableau([L("Marque"), L("Office"), L("Numéro"), L("Statut"), L("Classes"), L("Déposant ou titulaire")], M6.vigueur.map((m) => [m.marque, m.office, m.numero, m.statut, m.classes || "", m.deposant]), [], [28, 8, 13, 17, 10, 24]));
      const eteintes = M6.toutes.filter((m) => m.en_vigueur !== true);
      if (eteintes.length) corps.push(p(L("Éteintes ou à vérifier : ") + eteintes.map((m) => m.marque + " (" + m.office + " " + m.numero + ", " + (m.statut || L("statut inconnu")) + ")").join(" ; ") + ".", { color: GRIS }));
      if ((M6.modeles || []).length) {
        corps.push(sous(L("Dessins et modèles déposés (base dessins et modèles de l’INPI)")));
        corps.push(tableau([L("Objet"), L("Office"), L("Dépôt"), L("Modèle"), L("Classe"), L("Statut"), L("Déposant")], M6.modeles.map((m) => [m.objet, m.office, m.numero, m.reference, m.classes || "", m.statut || L("à vérifier"), m.deposant]), [], [26, 7, 12, 8, 8, 17, 22]));
      }
    }

    /* 7. urbanisme (envoi 12) */
    const U = ETAT.urba;
    corps.push(titre(L("7. Urbanisme")));
    corps.push(p(L("Relevé par URBA sur le Géoportail de l’urbanisme : document opposable, zone, zones d’aménagement concerté, servitudes d’utilité publique et prescriptions. Pour un vignoble, la zone attendue est agricole ; une zone constructible ou naturelle, une servitude ou une prescription sur une parcelle en vigne est à regarder, sauf la prescription qui protège le vignoble ou l’appellation (terrains en vigne, AOC), donnée pour mémoire. Le certificat d’urbanisme fait foi.")));
    if (U) {
      if (U.docs.length) corps.push(p(L("Document(s) d’urbanisme : ") + U.docs.join(" ; ") + (U.rnu ? " ; " + U.rnu + L(" parcelle(s) sous règlement national d’urbanisme") : "") + "."));
      if (U.zones.size) corps.push(tableau([L("Zone"), L("Libellé"), L("Parcelles"), L("Dont en vigne")], [...U.zones].sort((a, b) => b[1].n - a[1].n).map(([k, e]) => [k, e.libelong, nf.format(e.n), nf.format(e.vigne)]), [2, 3], [15, 55, 15, 15]));
      if (U.lignes.length) { corps.push(sous(L("Parcelles à regarder")));
        corps.push(tableau([L("Parcelle"), L("Commune"), L("Zone"), L("Servitudes et prescriptions"), L("À regarder")], U.lignes.map((x) => [x.ref, x.commune, x.zone, x.sp, x.m.join(" ; ")]), [], [16, 14, 10, 30, 30])); }
      else corps.push(p(L("Rien à regarder : parcelles en vigne en zone agricole, sans servitude ni autre prescription que la protection du vignoble.")));
      if ((U.memoire || []).length) corps.push(p(L("Pour mémoire : ") + nf.format(U.memoire.length) + L(" parcelle(s) sous prescription du document d’urbanisme protégeant le vignoble ou l’appellation (") + U.libMemoire.slice(0, 6).join(" ; ") + (U.libMemoire.length > 6 ? "…" : "") + L("), situation normale d’un vignoble, non comptée à regarder.")));
    } else corps.push(p(L("Relevé non effectué."), { italics: true, color: GRIS }));
    /* envoi 32 : accès et enclavement */
    const AC = ETAT.acces;
    if (AC) {
      corps.push(sous(L("Accès et enclavement")));
      corps.push(p(L("Indice tiré du plan cadastral, sans conclusion : les voies publiques et la plupart des chemins ruraux n’étant pas cadastrés, un îlot de parcelles de la société qui ne borde nulle part l’espace non cadastré (moins de 6 m) n’a pas d’accès apparent à une voie. ") + nf.format(AC.ilots) + L(" îlot(s) examiné(s) ; ") + AC.lignes.filter((x) => x.sur).length + L(" sans accès apparent ; ") + AC.lignes.filter((x) => !x.sur).length + L(" à vérifier. Un ruisseau ou un défaut de dessin peut faire croire à un accès, un chemin d’exploitation cadastré à un enclavement. Code civil, art. 682 à 685-1 : passage sur les fonds voisins moyennant indemnité ; passage sur les terrains issus de la division si l’enclave en résulte ; assiette fixée par trente ans d’usage continu.")));
      if (AC.lignes.length) corps.push(tableau([L("Îlot (parcelles de la société)"), L("Commune"), L("Contenance (ha)"), L("Voisins (tiers)"), L("Constat")], AC.lignes.map((x) => [x.refs.join(", "), x.commune, ha(x.m2), x.tiers.slice(0, 8).join(", ") + (x.tiers.length > 8 ? "…" : ""), x.constat]), [2], [26, 14, 10, 22, 28]));
    }

    /* 8. bâtiments (envoi 8) */
    const B8 = ETAT.batiments;
    corps.push(titre(L("8. Bâtiments et autorisations d’urbanisme")));
    corps.push(p(L("Relevé par TRAVAUX sur les parcelles détenues en nature de sol : autorisations de la base Sitadel depuis 2013 et emprise bâtie selon le plan cadastral et selon la BD TOPO de l’IGN. Un permis relevé appelle la déclaration d’achèvement et l’attestation de conformité ; un bâti sans autorisation relevée appelle les autorisations antérieures ; un bâti relevé par l’IGN dépassant de plus de 5 % l’emprise du plan cadastral est à regarder (construction ou extension que le cadastre ne porte pas) ; une emprise IGN inférieure au cadastre n’est pas signalée. La date d’apparition dans la base de l’IGN n’est pas une date de construction.")));
    if (B8 && B8.lignes && B8.lignes.length) corps.push(tableau([L("Parcelle"), L("Commune"), L("Bâti cadastre (m²)"), L("Bâti IGN (m²)"), L("Autorisations depuis 2013"), L("À regarder")],
      B8.lignes.map((x) => [x.ref, x.commune, x.cadastre_m2 != null ? nf.format(x.cadastre_m2) : "—", x.ign_m2 != null ? nf.format(x.ign_m2) : "—", x.autorisations.join(" ; ") || "—", x.constats.join(" ; ") || "—"]), [2, 3], [15, 12, 10, 10, 25, 28]));
    else corps.push(p(B8 ? L("Aucun bâtiment ni autorisation relevé sur les ") + nf.format(B8.nbReleves || 0) + L(" parcelle(s) examinée(s).") : L("Relevé non effectué.")));

    /* 8. pièces */
    corps.push(titre(L("9. Pièces à réclamer au client")));
    pieces.forEach((x) => corps.push(puce(x)));
    /* envoi 31 : aides et engagements — règles relevées */
    const AI = ETAT.aides;
    if (AI && AI.regles.length) {
      corps.push(sous(L("Aides et engagements attachés aux vignes")));
      corps.push(p(L("Les aides publiques à la viticulture s’accompagnent d’engagements qui peuvent survivre au paiement et suivre la parcelle ou l’exploitation. VITIS ne les voit pas dans les données publiques ; règles relevées au 2 décembre 2026 dans les textes cités :")));
      AI.regles.forEach((r) => corps.push(puce(r.t + " (" + r.l + ")")));
    }

    /* 6. sources */
    /* 10. encépagement (envoi 18) : relevé du casier viticole et déclaration de récolte déposés */
    const C10 = ETAT.cvi, R10 = ETAT.cviRapprochement, D10 = ETAT.dr;
    corps.push(titre(L("10. Encépagement et pièces viticoles")));
    if (C10 && R10) {
      corps.push(p(L("Relevé du casier viticole informatisé n° ") + (C10.cvi || "?") + L(", extrait du ") + (C10.edite_le || "?") + " : " + nf.format(C10.plantees.length) + L(" sous-parcelles plantées, ") + ha(R10.tot) + L(" ha") + (C10.total_releve_m2 === R10.tot ? L(" (total identique à celui du relevé)") : "") + L(", dont ") + ha(R10.tot - R10.fermier) + L(" ha en propriété et ") + ha(R10.fermier) + L(" ha en fermage. Âge moyen des vignes : ") + Math.round(R10.ageMoy) + L(" ans ; densité moyenne : ") + nf.format(Math.round(R10.denMoy)) + L(" pieds par hectare ; jeunes vignes de moins de quatre ans : ") + ha(R10.jeunes) + L(" ha.")));
      corps.push(tableau([L("Cépage"), L("Surface (ha)"), L("Part"), L("Âge moyen"), L("Densité moyenne")], [...R10.cep].sort((a, b) => b[1].m2 - a[1].m2).map(([k, e]) => [k, ha(e.m2), Math.round(e.m2 / R10.tot * 100) + " %", e.ageM ? Math.round(e.ageP / e.ageM) + L(" ans") : "—", e.denM ? nf.format(Math.round(e.denP / e.denM)) : "—"]), [1, 2, 3, 4], [34, 16, 12, 16, 22]));
      /* envoi 24 : conformité des cépages et densités aux cahiers des charges de l'INAO */
      const K10 = ETAT.conformite;
      if (K10) { corps.push(sous(L("Conformité au cahier des charges (cépages, densités)")));
        corps.push(p(ha(K10.controle) + L(" ha contrôlés : ") + ha(K10.conforme) + L(" ha conformes, ") + ha(K10.transitoire) + L(" ha sous régime transitoire") + (K10.prochaine ? L(" (première échéance : récolte ") + K10.prochaine + ")" : "") + ", " + ha(K10.nonConf) + L(" ha non conformes") + (K10.verifier ? ", " + ha(K10.verifier) + L(" ha à vérifier") : "") + (K10.horsChamp ? " ; " + ha(K10.horsChamp) + L(" ha non contrôlés (appellation sans règles intégrées)") : "") + L(". Appellation contrôlée : celle du produit porté au relevé, à défaut la plus précise couvrant la parcelle. Hors champ : taille, palissage, hauteur de feuillage, charge, rendements ; seuls l’ODG et l’INAO se prononcent sur le droit à l’appellation.")));
        corps.push(tableau([L("Appellation"), L("Surface (ha)"), L("Règles de proportion"), L("Constat")], K10.proportions.map((x) => [x.aoc, ha(x.m2), x.regles.join(" ; "), x.m.join(" ; ") || L("conforme")]), [1], [20, 12, 46, 22]));
        const lib = { non: L("non conforme"), verifier: L("à vérifier"), transitoire: L("régime transitoire"), conforme: L("conforme") };
        if (K10.lignes.length) corps.push(tableau([L("Parcelle"), L("Cépage"), L("Plantation"), L("Densité"), L("Appellation"), L("Constat")], K10.lignes.map((x) => [x.ref, x.cepage, x.campagne || "—", x.densite ? nf.format(x.densite) : "—", x.aoc, lib[x.niveau] + " : " + x.m.join(" ; ")]), [3], [15, 14, 11, 9, 13, 38]));
        corps.push(p(L("Textes appliqués : ") + K10.textes.map((t) => L("AOC « ") + t.nom + L(" », cahier des charges homologué par ") + t.texte).join(" ; ") + ".", { italics: true, color: GRIS })); }
      if (R10.nbLouees) corps.push(p(L("Supposées louées (déduction de VITIS) confirmées en fermage par le relevé : ") + R10.confirmees + L(" sur ") + R10.nbLouees + "."));
      if (R10.lignes.length) { corps.push(sous(L("Rapprochement avec le fichier des propriétaires : parcelles à regarder")));
        corps.push(tableau([L("Parcelle"), L("Lieu-dit"), L("Plantée (m²)"), L("Faire-valoir"), L("À regarder")], R10.lignes.map((x) => [x.ref, x.lieu, x.m2 ? nf.format(x.m2) : "—", x.fv, x.m.join(" ; ")]), [2], [17, 17, 11, 15, 40])); }
    } else corps.push(p(L("Relevé du casier viticole non déposé : à réclamer."), { italics: true, color: GRIS }));
    if (D10 && D10.produits.length) { corps.push(sous(L("Déclaration de récolte, campagne ") + (D10.campagne || "?")));
      corps.push(tableau([L("Produit"), L("Surface (ha)"), L("Volume commercialisable (hl)"), L("Rendement (hl/ha)")], D10.produits.map((x) => [x.produit, ha(x.surface_m2), nf.format(x.commercialisable_hl), x.surface_m2 ? (x.commercialisable_hl / (x.surface_m2 / 10000)).toLocaleString(LOC(), { maximumFractionDigits: 1 }) : "—"]), [1, 2, 3], [34, 20, 26, 20])); }
    /* envoi 23 : baux ruraux déposés */
    const X10 = ETAT.bauxRapprochement;
    if (X10 && X10.baux.length) { corps.push(sous(L("Baux ruraux déposés")));
      corps.push(tableau([L("Bail"), L("Preneur"), L("Parcelles"), L("Durée et terme"), L("Fermage"), L("À regarder")], X10.baux.map((x) => [(x.bailleur || L("bailleur non lu")) + (x.date ? L(", acte du ") + x.date.split("-").reverse().join("/") : "") + (x.notaire ? ", " + x.notaire : ""), (x.preneur || "?") + (x.siren ? L(" (SIREN ") + x.siren + ")" : ""), x.n + " (" + ha(x.m2) + L(" ha)"), x.terme, (x.fermage || L("non lu")) + (x.theorique ? " — " + x.theorique : ""), x.m.join(" ; ") || "—"]), [], [18, 15, 10, 18, 15, 24]));
      if (X10.fusion) corps.push(p(X10.fusion.texte, { italics: true }));
      if (X10.prixVins) corps.push(p(L("Fermages théoriques calculés sur l’arrêté préfectoral du ") + (X10.prixVins.date ? X10.prixVins.date.split("-").reverse().join("/") : "?") + L(" fixant le prix annuel des vins, campagne ") + (X10.prixVins.campagne || "?") + (X10.prixVins.modif ? L(", modifié le ") + X10.prixVins.modif.split("-").reverse().join("/") : "") + (X10.prixVins.bouteille ? L(" (frais de mise en bouteille : ") + X10.prixVins.bouteille.toLocaleString(LOC()) + L(" € HT)") : "") + L(", selon l’arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde ; montants hors taxes, à comparer aux dernières quittances."), { italics: true, color: GRIS }));
      const pr = X10.parcelles.filter((x) => x.m.length);
      if (pr.length) corps.push(tableau([L("Parcelle"), L("Bail"), L("Relevé CVI"), L("À regarder")], pr.map((x) => [x.ref, x.bail, x.cvi, x.m.join(" ; ")]), [], [18, 22, 20, 40]));
      if (X10.sansBail) corps.push(p(X10.sansBail + L(" parcelle(s) en fermage au relevé du casier sans bail déposé (") + ha(X10.sansBailM2) + L(" ha)."))); }
    /* envoi 20 : attestation de délimitation de l'INAO (scannée, lue par lecture optique) */
    const I10 = ETAT.inao, Q10 = ETAT.inaoRapprochement;
    if (I10 && Q10) { corps.push(sous(L("Attestation de délimitation de l’INAO") + (I10.attestation ? " n° " + I10.attestation : "") + (I10.delivree_le ? L(" du ") + I10.delivree_le : "")));
      corps.push(p(nf.format(I10.parcelles.length) + L(" parcelles attestées") + (I10.lecture === "optique" ? L(" (pièce scannée, lue par lecture optique)") : "") + " : " + nf.format(Q10.entier) + L(" entièrement en AOC, ") + nf.format(Q10.partiel) + L(" partiellement, ") + nf.format(Q10.hors) + L(" hors AOC.")
        + (Q10.sansDetenues ? "" : " " + nf.format(Q10.retrouvees) + L(" retrouvées parmi les parcelles détenues ; ") + nf.format(Q10.manquantes) + L(" parcelle") + (Q10.manquantes > 1 ? "s" : "") + L(" détenue") + (Q10.manquantes > 1 ? (EN ? "" : "s") : "") + L(" en vigne absente") + (Q10.manquantes > 1 ? (EN ? "" : "s") : "") + L(" de l’attestation."))
        + L(" L’attestation est la délimitation opposable ; la délimitation numérisée de la Géoplateforme, qui sert à la valorisation, n’est qu’informative.")));
      if (Q10.lignes.length) corps.push(tableau([L("Parcelle"), L("Lieu-dit"), L("Attestation"), L("Appellation"), L("À regarder")], Q10.lignes.map((x) => [x.ref, x.lieu, x.statut, x.aoc, x.m.join(" ; ")]), [], [17, 15, 13, 13, 42]));
    } else corps.push(p(L("Attestation de délimitation de l’INAO non déposée : à réclamer."), { italics: true, color: GRIS }));

    corps.push(titre(L("11. Sources et réserves")));
    [
      L("Parcelles détenues : fichier des propriétaires des personnes morales (DGFiP), par REDPAR. Il ne connaît que la propriété."),
      L("Appellations : délimitation parcellaire des AOC viticoles de l’INAO (Licence ouverte), par la Géoplateforme, à titre informatif. Les délimitations opposables sont celles des plans de l’INAO ; toutes les appellations ne sont pas encore numérisées."),
      L("Vigne déclarée : registre parcellaire graphique (ASP), publié une fois par an avec environ un an de retard") + (campagne ? L(" ; campagne utilisée : ") + campagne : "") + ".",
      L("Protections : API Carto de l’IGN (Natura 2000, ZNIEFF, parcs, réserves) et Géoportail de l’urbanisme (servitudes AC1 et AC2)."),
      L("Barème des terres : même décision, tableaux 1 (terres libres) et 2 (terres louées) ; Groupe Safer, Agreste."),
      L("Valorisation : barème indicatif de la valeur vénale moyenne des terres agricoles en 2025, tableau 4 (vignes), décision du 10 août 2026 (Journal officiel du 19 août 2026), article L. 312-4 du code rural et de la pêche maritime ; sources Groupe Safer et Agreste."),
      L("Urbanisme : URBA (Géoportail de l’urbanisme, interface cartographique de l’IGN)."),
      L("Bâtiments : TRAVAUX (base Sitadel par le portail Koumoul ; plan cadastral et BD TOPO de l’IGN). Sitadel ne remonte pas avant 2013."),
      L("Groupe : API Recherche d’entreprises (annuaire des entreprises, gouv.fr), dirigeants personnes morales."),
      L("Sociétés liées et alerte de périmètre : BODACC (DILA, Licence ouverte 2.0), annonces commerciales de la société ; parcelles des sociétés liées par REDPAR (fichier des propriétaires des personnes morales)."),
      L("Actes et comptes annuels : Registre national des entreprises (INPI), par son interface de programmation, sous licence de réutilisation."),
      L("Encépagement : relevé du casier viticole informatisé et déclaration de récolte (douanes), déposés par l’utilisateur et lus dans le navigateur ; seule la pièce fait foi."),
      L("Accès et enclavement : plan cadastral (API Carto, IGN) ; code civil, art. 682 à 685-1."),
      L("Aides et engagements : décisions FranceAgriMer INTV-GPASV-2026-47 (arrachage), INTV-GPASV-2026-02 (restructuration), INTV-GPASV-2026-06 (investissements) ; notice de la préfecture de la Gironde du 15 décembre 2023 (arrachage sanitaire) ; notice Telepac 2025 (engagements agro-environnementaux et bio)."),
      L("Ventes enregistrées : demandes de valeurs foncières de la DGFiP, jeu « DVF géolocalisées » d’Etalab (data.gouv.fr, Licence ouverte 2.0), fenêtre de cinq ans."),
      L("SAFER et contrôle des structures : code rural (art. L. 143-1, L. 143-6 dans sa rédaction issue de la loi n° 2026-796 du 18 août 2026, L. 331-2, L. 333-1 et suivants), arrêté du préfet de la région Nouvelle-Aquitaine du 22 juillet 2024 (seuil d’agrandissement significatif), schéma directeur régional des exploitations agricoles de Nouvelle-Aquitaine du 6 septembre 2023 (R75-2023-09-06-00001 ; annexe 2, coefficients d’équivalence et groupes d’appellation)."),
      L("Fermages théoriques : arrêté préfectoral annuel fixant le prix des vins et arrêté-cadre du 8 décembre 2021 relatif au statut du fermage en Gironde (recueil des actes administratifs de la préfecture), arrêté déposé par l’utilisateur et lu par lecture optique."),
      L("Conformité des cépages et densités : cahiers des charges des AOC homologués, publiés au Bulletin officiel du ministère de l’Agriculture (versions en vigueur au 1er décembre 2026, indiquées en section 10)."),
      L("Baux ruraux : actes déposés par l’utilisateur, lus dans le navigateur (lecture optique jusqu’à la fin de l’acte quand ils sont scannés) ; seule la pièce fait foi."),
      L("Délimitation : attestation de l’INAO déposée par l’utilisateur ; lue par lecture optique quand elle est scannée (tesseract.js, dans le navigateur) ; seule la pièce fait foi."),
      L("Marques, dessins et modèles : bases de l’INPI (marques françaises, de l’Union européenne et internationales ; dessins et modèles français et internationaux), interface API PI."),
      L("Géométrie des parcelles : cadastre (API Carto de l’IGN). Ce rapport ne remplace pas l’extrait cadastral officiel."),
    ].forEach((x) => corps.push(puce(x)));

    /* annexe : valorisation parcelle par parcelle */
    if (V && V.evaluees.length) {
      corps.push(new Paragraph({ children: [new PageBreak()] }));
      corps.push(titre(L("Annexe — valorisation parcelle par parcelle")));
      corps.push(tableau([L("Parcelle"), L("Commune"), L("Appellation retenue"), L("Vigne (m²)"), L("Barème (k€/ha)"), L("Bas (€)"), L("Haut (€)")],
        V.evaluees.map((x) => [x.ref, x.commune, x.libelle + (x.source && x.source !== "Géoplateforme" ? L(" — attestation INAO") : ""), nf.format(x.base), nf.format(x.mini) + L(" à ") + nf.format(x.maxi), nf.format(x.bas), nf.format(x.haut)]), [3, 4, 5, 6], [15, 13, 24, 10, 12, 13, 13]));
    }

    /* annexe : plans de cadastre, une page par commune (envoi 7) */
    if (outils && ImageRun && GR.length) {
      GR.forEach((g) => {
        let img = null; try { img = dessinerCommune(null, ETAT, outils, new Set(g.refs)); } catch (e) { img = null; }
        if (!img) return;
        corps.push(new Paragraph({ children: [new PageBreak()] }));
        corps.push(titre(L("Plan — groupe ") + g.num + " — " + g.communes.join(", ")));
        corps.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: img.png, transformation: { width: 640, height: Math.round(640 * H_IMG / L_IMG) } })] }));
        corps.push(p([t("■ ", { color: VIGNE }), t(L("parcelle détenue en vigne   ")), t("■ ", { color: "A9A3A5" }), t(L("autre parcelle détenue   ")), t("□ ", { color: ORANGE, bold: true }), t(L("parcelle à regarder   ")),
          t("■ ", { color: "1F5F9E" }), t(L("supposée louée   ")), t("┅ ", { color: "1E9E4F", bold: true }), t(L("vigne déclarée au registre"))], { before: 120 }));
        corps.push(p(nf.format(img.nb) + L(" parcelle(s) du groupe. Dessin établi à partir de la géométrie cadastrale (API Carto de l’IGN) ; les parcelles supposées louées d’un seul tenant avec le groupe sont dessinées en bleu."), { size: 16, italics: true, color: GRIS }));
      });
    } else if (outils && ImageRun) {
      const communes = new Map();
      lignes.forEach((r) => { if (!r.geometrie) return; const k = r.ref.slice(0, 5); if (!communes.has(k)) communes.set(k, (parRef.get(r.ref) || {}).commune || k); });
      [...communes].sort((a, b) => String(a[1]).localeCompare(String(b[1]))).forEach(([k, nomCommune]) => {
        let img = null; try { img = dessinerCommune(k, ETAT, outils); } catch (e) { img = null; }
        if (!img) return;
        corps.push(new Paragraph({ children: [new PageBreak()] }));
        corps.push(titre(L("Plan — ") + nomCommune));
        corps.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: img.png, transformation: { width: 640, height: Math.round(640 * H_IMG / L_IMG) } })] }));
        corps.push(p([t("■ ", { color: VIGNE }), t(L("parcelle détenue en vigne   ")), t("■ ", { color: "A9A3A5" }), t(L("autre parcelle détenue   ")), t("□ ", { color: ORANGE, bold: true }), t(L("parcelle à regarder   ")),
          t("■ ", { color: "1F5F9E" }), t(L("supposée louée   ")), t("┅ ", { color: "1E9E4F", bold: true }), t(L("vigne déclarée au registre"))], { before: 120 }));
        corps.push(p(nf.format(img.nb) + L(" parcelle(s) analysée(s)") + (img.nbLouees ? ", " + nf.format(img.nbLouees) + L(" supposée(s) louée(s)") : "") + L(". Dessin établi à partir de la géométrie cadastrale (API Carto de l’IGN), sans valeur d’extrait officiel : le plan cadastral officiel se commande sur cadastre.gouv.fr."), { size: 17, italics: true, color: GRIS }));
      });
    }

    /* annexe : filiation cadastrale lue par HISTO (envoi 74, arbitrage JFD du 06/12 : dans le rapport de l'étude, jamais dans la note client) */
    const H9 = ETAT.histo;
    if (H9 && H9.lignes && H9.lignes.length) {
      corps.push(new Paragraph({ children: [new PageBreak()] }));
      corps.push(titre(L("Annexe — filiation cadastrale (HISTO)")));
      corps.push(p(L("Filiation de chaque parcelle détenue, lue par HISTO dans les documents de filiation informatisés de la DGFiP") + (H9.situation ? L(" (situation ") + H9.situation + ")" : "") + L(". Le voyant est vert quand la filiation couvre trente ans, jaune dans les autres cas. La mention « information manquante » signale une parcelle dont HISTO n’a pas retrouvé la filiation : la recherche reste à mener. L’état hypothécaire fait seul foi."), { size: 18, color: GRIS }));
      corps.push(tableau([L("Parcelle"), L("Commune"), L("Filiation"), L("Remonte jusqu’à"), L("Mouvement dans les trente ans"), L("À regarder")],
        H9.lignes.map((x) => [x.ref, x.commune, (x.sansInfo ? L("jaune — information manquante (") + x.motif + ")" : x.couleur + " — " + x.motif),
          String(x.remonte || (x.informatisation ? L("inform. ") + x.informatisation : "—")),
          x.mouvements.map((m) => m.nature + (m.origines.length ? L(" de ") + m.origines.join(", ") : "") + (m.annee ? " (" + m.annee + ")" : "")).join(" ; ") || "—",
          [x.sansInfo ? L("filiation à rechercher") : "", x.mouvements.length ? L("vérifier que le titre vise la parcelle sous sa référence actuelle") : ""]
            .concat((x.besoins || []).map((b) => b.type === "etat-hypothecaire" ? L("état hypothécaire à obtenir") : L("document d’arpentage n° ") + ((b.document || {}).id_dfi || "?") + L(" à obtenir"))).filter(Boolean).join(" ; ") || "—"]),
        [3], [15, 13, 22, 10, 20, 20]));
    }

    /* annexe : toutes les parcelles analysées */
    corps.push(new Paragraph({ children: [new PageBreak()] }));
    const ligneParcelle = (r) => { const x = parRef.get(r.ref) || {};
        return [r.ref, x.commune || "", nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—",
          r.erreur ? "sans réponse" : ((r.appellations || {}).liste || []).map((a) => a.appellation + " " + Math.round(a.part * 100) + " %").join(", ")]; };
    if (GR.length) {   /* envoi 164 */
      corps.push(titre(L("Annexe — parcelles analysées, par groupe")));
      const vus = new Set(), parNorme = new Map(lignes.map((r) => [String(r.ref).replace(/\s+/g, "").toUpperCase(), r]));
      GR.forEach((g) => { const L1 = g.refs.map((r) => parNorme.get(r)).filter(Boolean); if (!L1.length) return; L1.forEach((r) => vus.add(r.ref));
        corps.push(sous(L("Groupe") + " " + g.num + (g.manuel ? " ✎" : "") + " — " + g.communes.join(", ")));
        corps.push(tableau([L("Parcelle"), L("Commune"), L("Cadastre (m²)"), L("Registre (m²)"), L("Appellations (part)")], L1.map(ligneParcelle), [2, 3], [17, 15, 12, 12, 44])); });
      const reste = lignes.filter((r) => !vus.has(r.ref));
      if (reste.length) { corps.push(sous(L("Hors groupe"))); corps.push(tableau([L("Parcelle"), L("Commune"), L("Cadastre (m²)"), L("Registre (m²)"), L("Appellations (part)")], reste.map(ligneParcelle), [2, 3], [17, 15, 12, 12, 44])); }
    } else {
    corps.push(titre(L("Annexe — parcelles analysées")));
    corps.push(tableau([L("Parcelle"), L("Commune"), L("Cadastre (m²)"), L("Registre (m²)"), L("Appellations (part)")],
      lignes.map((r) => { const x = parRef.get(r.ref) || {};
        return [r.ref, x.commune || "", nf.format(x.contenance_m2 || 0), r.rpg && r.rpg.vigne_m2 != null ? nf.format(r.rpg.vigne_m2) : "—",
          r.erreur ? "sans réponse" : ((r.appellations || {}).liste || []).map((a) => a.appellation + " " + Math.round(a.part * 100) + " %").join(", ")]; }), [2, 3], [17, 15, 12, 12, 44]));
    }

    /* envoi 137 (07/12/2026, JFD : « ok pour 2 ») : les plans colorisés A3 produits par PAINT, en annexe, une page à l'italienne par plan
       (image tirée du PDF par VITIS avant la construction). Sans plan produit : une ligne qui le dit, pour qu'on sache où les trouver. */
    const corpsPlans = [], A = annexes || {}, plansImg = (A.plans || []).filter((x) => x && x.data && x.l && x.h);
    if (plansImg.length && ImageRun) {
      plansImg.forEach((x, i) => {
        if (i) corpsPlans.push(new Paragraph({ children: [new PageBreak()] }));
        corpsPlans.push(titre((i ? L("Plan A3 — ") : L("Annexe — plans colorisés A3 — ")) + x.titre));
        const k = Math.min(900 / x.l, 540 / x.h);
        corpsPlans.push(new Paragraph({ alignment: AlignmentType.CENTER, children: [new ImageRun({ data: x.data, transformation: { width: Math.round(x.l * k), height: Math.round(x.h * k) } })] }));
        corpsPlans.push(p((x.valide ? L("Plan repris et validé dans PAINT. ") : "") + L("Réduction du plan A3 en couleur (PDF joint à l’archive du dossier, à imprimer en taille réelle pour l’échelle indiquée)."), { size: 16, italics: true, color: GRIS, before: 80 }));
      });
    } else if (A.plansAFaire) {
      corps.push(p(L("Plans colorisés A3 : non produits pour ce dossier. Ils se produisent depuis l’onglet Plans de VITIS, puis figurent en annexe de ce rapport."), { size: 18, italics: true, color: GRIS, before: 200 }));
    }

    /* envoi 79 : sommaire, une ligne par titre, chacune étant un lien vers son titre (JFD, 07/12 5 h 01 : « ok lien cliquable dans le sommaire » ;
       pas de numéro de page : Word ne calcule pas ce champ à l'ouverture) */
    if (plan.length) {
      const lignesSommaire = plan.map((x) => { const annexe = /^(Annexe|Plan|Appendix|Map|A3 map) /.test(x.texte);
        const libelle = new TextRun({ text: x.texte, font: POLICE, size: annexe ? 19 : 21, color: annexe ? GRIS : ACCENT, underline: InternalHyperlink ? {} : undefined });
        return new Paragraph({ spacing: { after: annexe ? 60 : 110 }, children: [InternalHyperlink ? new InternalHyperlink({ anchor: x.id, children: [libelle] }) : libelle] }); });
      corps.splice(rangSommaire, 0, new Paragraph({ children: [t(L("Sommaire"), { size: 28, bold: true, color: ACCENT })], spacing: { before: 320, after: 240 },
        border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } } }), ...lignesSommaire,
        p(L("Un clic sur un titre (Ctrl + clic dans Word) mène à la partie correspondante."), { size: 16, italics: true, color: GRIS, before: 160 }), new Paragraph({ children: [new PageBreak()] }));
    }


    const pied = new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [
      t("FIDAL Notaires — VITIS — " + (soc.denomination || "") + L(ENPDF ? " — page " : " — document de travail — page "), { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.CURRENT], font: POLICE, size: 16, color: GRIS }), t(" / ", { size: 16, color: GRIS }),
      new TextRun({ children: [PageNumber.TOTAL_PAGES], font: POLICE, size: 16, color: GRIS })] })] });
    const tete = new Header({ children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: ImageRun
      ? [new ImageRun({ data: octets(LOGO_REUNI), transformation: { width: 118, height: Math.round(118 * LOGO_REUNI_H / LOGO_REUNI_L) } })]
      : [t("FIDAL Notaires", { size: 16, bold: true, color: ACCENT })] })] });
    return new Document({ creator: "FIDAL Notaires — VITIS", title: L("VITIS — ") + (soc.denomination || ""),
      styles: { default: { document: { run: { font: POLICE, size: 20 } } } },
      sections: [{ properties: { page: { margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } }, headers: { default: tete }, footers: { default: pied }, children: corps }]
        .concat(corpsPlans.length ? [{ properties: { page: { size: { orientation: PageOrientation ? PageOrientation.LANDSCAPE : "landscape" }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
          headers: { default: tete }, footers: { default: pied }, children: corpsPlans }] : []) });
  }
  /* ---------- envoi 50 (04/12/2026, arbitrages de JFD du 03/12) : NOTE EXPRESS — NOTE INTERNE (Word) ----------
     Usage interne de l'étude seulement : synthèse, FOURCHETTE DE VALEUR (jamais sur la note client), TOUTES les alertes
     en détail, pièces ventilées en « déjà demandées » (date, destinataire) et « à demander ». Conservée dans la base
     VITIS avec la version du dossier dont elle est tirée (pas dans le Drive). Faits relevés, sans conclusion.
     extra = {pieces: piecesDuDossier(), version: n, auteur, notaire: "Prénom Nom", mode} */
  function construireNote(ETAT, d, extra) {
    LANG = "fr";
    extra = extra || {};
    const { Document, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType,
            Header, Footer, PageNumber, ImageRun } = d;
    const t = (texte, o = {}) => new TextRun({ text: String(texte == null ? "" : texte), font: POLICE, size: o.size || 20, bold: o.bold, italics: o.italics, color: o.color });
    const p = (texte, o = {}) => new Paragraph({ children: Array.isArray(texte) ? texte : [t(texte, o)], spacing: { after: o.after == null ? 120 : o.after, before: o.before || 0 }, alignment: o.align });
    const titre = (texte) => new Paragraph({ children: [t(texte, { size: 26, bold: true, color: ACCENT })], spacing: { before: 300, after: 120 },
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: ACCENT, space: 4 } } });
    const sous = (texte) => new Paragraph({ children: [t(texte, { size: 21, bold: true, color: ACCENT })], spacing: { before: 180, after: 80 } });
    const puce = (texte) => new Paragraph({ children: [t(texte)], bullet: { level: 0 }, spacing: { after: 60 } });
    const note = (texte) => p(texte, { size: 17, italics: true, color: GRIS, before: 60 });
    const bord = { style: BorderStyle.SINGLE, size: 4, color: "DADFE4" };
    const cell = (texte, o = {}) => new TableCell({
      children: [new Paragraph({ children: [t(texte, { size: o.size || 17, bold: o.bold, color: o.color })], alignment: o.droite ? AlignmentType.RIGHT : AlignmentType.LEFT })],
      shading: o.fond ? { type: ShadingType.CLEAR, color: "auto", fill: o.fond } : undefined,
      borders: { top: bord, bottom: bord, left: bord, right: bord }, margins: { top: 40, bottom: 40, left: 70, right: 70 },
      width: o.largeur ? { size: o.largeur, type: WidthType.PERCENTAGE } : undefined });
    const tableau = (entetes, lignes, droites = [], largeurs = []) => new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ tableHeader: true, children: entetes.map((e, i) => cell(e, { bold: true, color: "FFFFFF", fond: ACCENT, droite: droites.includes(i), largeur: largeurs[i] })) })]
        .concat(lignes.map((l, j) => new TableRow({ children: l.map((v, i) => cell(v, { droite: droites.includes(i), fond: j % 2 ? "F4F5F7" : undefined, largeur: largeurs[i] })) }))) });
    const dfr = (x) => x ? new Date(x).toLocaleDateString("fr-FR") : "—";
    const eur = (x) => nf.format(Math.round(x || 0));

    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totCad = 0, totVigne = 0, totRpg = 0, campagne = null; const aoc = new Map();
    lignes.forEach((r) => {
      const x = parRef.get(r.ref) || {}; totCad += x.contenance_m2 || 0;
      totVigne += VIGNE_REF(r, x); if (r.rpg && r.rpg.vigne_m2) totRpg += r.rpg.vigne_m2;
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
    corps.push(p([t("NOTE EXPRESS — NOTE INTERNE", { size: 30, bold: true, color: ACCENT })], { after: 60 }));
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
      ["Surface en vigne (" + LIB_VIGNE_REF() + ")", ha(totVigne) + " ha"],
      ["Vigne déclarée au registre parcellaire (aides PAC" + (campagne ? ", campagne " + campagne : "") + ")", ha(totRpg) + " ha"],
      ["Parcelles supposées louées", nf.format(louees.length) + " parcelles — " + ha(totLouees) + " ha de vigne déclarée"],
      ["Appellations rencontrées", nf.format(aoc.size) + (aoc.size ? " (" + [...aoc].sort((a, b) => b[1].s - a[1].s).slice(0, 4).map(([n]) => n).join(", ") + (aoc.size > 4 ? "…" : "") + ")" : "")],
      ["Parcelles à regarder (écarts)", nf.format(aRegarder.length)],
      ["Protections relevées", nf.format(prot.size)],
      ["Encépagement", ETAT.cvi && ETAT.cviRapprochement ? "relevé du casier viticole déposé (" + ha(ETAT.cviRapprochement.tot) + " ha plantés)" : "relevé du casier viticole à réclamer"],
    ], [], [55, 45]));

    /* envoi 150 (09/12/2026) : bénéficiaires effectifs — note interne seulement (accès réservé à l'étude, jamais au client) */
    const RB = ETAT.rbe;
    corps.push(sous("Bénéficiaires effectifs (registre, accès réservé à l’étude)"));
    if (!RB) corps.push(p("Registre des bénéficiaires effectifs non interrogé ou sans réponse.", { italics: true, color: GRIS }));
    else {
      const actifsRB = RB.beneficiaires.filter((x) => x.actif);
      const pc = (v) => v == null ? "—" : nf.format(v) + " %";
      const dRB = (d) => !d ? "—" : d.length === 7 ? d.slice(5, 7) + "/" + d.slice(0, 4) : d.split("-").reverse().join("/");
      if (actifsRB.length) corps.push(tableau(["Bénéficiaire", "Mode de contrôle", "Capital", "Votes", "Nationalité", "Résidence", "Rep. légal", "Déclaré le"],
        actifsRB.map((x) => [[x.prenoms, x.nom].filter(Boolean).join(" ") + (x.naissance ? " (né(e) en " + x.naissance + ")" : ""), x.modes.join(" ; ") || "non précisé", pc(x.capital_pct), pc(x.votes_pct), x.nationalite || "—", x.pays_residence || "—", x.representant_legal ? "oui" : "non", dRB(x.declare_le)]),
        [2, 3], [22, 24, 8, 8, 10, 10, 8, 10]));
      else corps.push(p(RB.fiches_lues ? "Aucun bénéficiaire effectif actif dans la déclaration." : "Aucune déclaration de bénéficiaires effectifs au registre.", { italics: true, color: GRIS }));
      const anc = RB.beneficiaires.length - actifsRB.length;
      corps.push(note("Registre national des entreprises (INPI), données des bénéficiaires effectifs, interrogé le " + new Date(RB.interroge_le).toLocaleDateString("fr-FR") + (anc ? " ; " + anc + " bénéficiaire(s) de déclarations antérieures non repris" : "") + ". Données d’accès réservé (art. L. 561-46 du code monétaire et financier), déclarées par la société et non contrôlées sur le fond : à ne pas transmettre."));
    }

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
      if (V.sansVigne && V.sansVigne.length) n2.push(V.sansVigne.length + " parcelle(s) en vigne et en appellation, absente(s) du relevé du casier : non évaluée(s).");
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
      /* envoi 83 (07/12/2026, JFD « 1 ») : la note interne porte le nouveau logo réuni, comme le rapport d'audit */
      ? [new ImageRun({ data: octets(LOGO_REUNI), transformation: { width: 118, height: Math.round(118 * LOGO_REUNI_H / LOGO_REUNI_L) } })]
      : [t("FIDAL Notaires", { size: 16, bold: true, color: ACCENT })] })] });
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
  /* envoi 58 (JFD, 04/12) : en-tête et pied de la TRAME COURRIER de l'étude au NOUVEAU LOGO (FIDAL Notaires / Notaires de
     France, Drive « trame courrier - nouveau logo.docx » du 23/11/2026) : logo centré en tête, filet bleu nuit #0F2238 sous
     l'en-tête et au-dessus du pied, pied « 3 Place de la Madeleine • 75008 PARIS • Tel : 01 44 51 01 23 / www.fidal.notaires.fr ». */
  const LOGO_COURRIER = "iVBORw0KGgoAAAANSUhEUgAABv4AAAIhCAYAAACG1M3BAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAIXvSURBVHhe7f297ixXuS5u/8/gDfYZrJPYrMxHsJBJHGPJBA6xZCRnEBg5cgJy4sRoBjNCSETGkjMQGYjMljMgNKEJefXYu9dsP11VXaNGfYwadV3SrbWY/vVXdXV197h7jPr//gMAAAAAAACc3v+X/wEAAAAAAAA4H8UfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAAAAAB1Q/AEAAAAAAEAHFH8AAAAAAADQAcUfAAAAAAAAdEDxBwAAAECzfvu738/O11//K18cAOBSFH8AAAAANOnv//jnf/5///WD2fnmm3/nqwAAuBTFHwAAAABN+uOf/vxQ7o3l9TfezBcHALgcxR8AAAAATfrkxcuHgm8s73/wYb44AMDlKP4AAAAAaNK77/3ioeAbS5zjDwDg6hR/AAAAADQpl3tT+eLLr/LFAQAuR/EHAAAAQHOiyMvl3lQAAFD8AQAAANCgTz/7/KHcG8tbb7+TLw4AcEmKPwAAAACa86uPPn4o+MYSfwsAgOIPAAAAgAa9/sabDwXfWP74pz/niwMAXJLiDwAAAICmfPPNvx/Kvan8/R//zFcBAHBJij8AAAAAmvLFl189lHtTAQDgO4o/AAAAAJry29/9/qHcG8u77/0iXxwA4LIUfwAAAAA0Jcq8XPCN5ZMXL/PFAQAuS/EHAAAAQFN+8NoPHwq+sfzlr3/LFwcAuCzFHwAAAADN+Prrfz2Ue1OJvwcA4DuKPwAAAACaETP4crk3lpgZCADAK4o/AAAAAJoR5+zLBd9Y3v/gw3xxAIBLU/wBAAAA0Ix33/vFQ8E3lt/+7vf54gAAl6b4AwAAAKAZudybyhdffpUvDgBwaYo/AAAAAJrw93/886Hcm8o33/w7XwUAwKUp/gAAAABowqefff5Q7o3lrbffyRcHALg8xR8AAAAATfjVRx8/FHxjib8FAOD7FH8AAAAANCFm8eWCbywxOxAAgO9T/AEAAADQhFzuTeWLL7/KFwcAuDzFHwAAAACHiyIvl3tTAQDgkeIPAAAAgMP99ne/fyj3xvLue7/IFwcAQPEHAAAAQAve/+DDh4JvLJ+8eJkvDgCA4g8AAACAFrz+xpsPBd9Y/vinP+eLAwCg+AMAAADgaF9//a+Hcm8q8fcAADxS/AEAAABwqL/89W8P5d5YfvDaD/PFAQD4fxR/AAAAABzqt7/7/UPBN5Z33/tFvjgAAP+P4g8AAACAQ0WZlwu+sURJCADAMMUfAAAAAIfK5d5UYllQAACGKf4AAAAAOMzf//HPh3JvKt988+98FQAA/D+KPwAAAAAO88c//fmh3BvL62+8mS8OAMAdxR8AAAAAh/nkxcuHgm8s73/wYb44AAB3FH8AAAAAHOatt995KPjG8ulnn+eLAwBwR/EHAAAAwGFyuTeVL778Kl8cAIA7ij8AAAAADhFFXi73pgIAwDTFHwAAAACHiKU7c7k3llgSFACAaYo/AAAAAA7x/gcfPhR8Y/nkxct8cQAAEsUfAAAAAId4/Y03Hwq+sfzxT3/OFwcAIFH8AQAAALC7b77590O5N5W//+Of+SoAAEgUfwAAAADs7osvv3oo96YCcAW//ujjbxOznOMHEgClFH8AAAAA7O63v/v9Q7k3lnff+0W+OEB3vv76X//5P//1f/83//3a//znD599nv8MYJLiDwAAAIDdRZmXC76xREkI0Lsvv/zqe8XfLT977+dm/wGzKf4AAAAA2N0PXvvhQ8E3lr/89W/54gDdGSv+Ij95+6f5zwEGKf4AAAAA2FUsZ5fLvanE3wP0Ls7rlwu/+5j9DMyh+AMAAABgVzG4ncu9sbz+xpv54gBdimIvl333iXP+WfITeEbxBwAAAMCuPnnx8qHgG8v7H3yYLw7QpV9/9PFD2Zdj1h/wjOIPAAAAgF29+94vHgq+sRjkhu3FLLJffvDhf37z4qUZZQf62Xs/fyj6csz6A55R/AEAAACwq1zuTeWLL7/KFwdW9pO3f/q/xVIUgBwjSr1c9A0llksGGKP4AwCgazFYGLMKhuKXsgCwv3hvzuXeVIBtRYmUi6W//PVv+c/YWHw3yc/DWH70xo/zxQH+l+KvA/GmEB+apZ/wSv7C13qo8/XX/3p4PfSYv//jn/mhAxv61UcfPxyvb7F0GEvFsTwf31sNQGs+/ezzh/fksbz19jv54sDKhpaXjBmA7OvLL796eB6mEn8PMETx14H4Mp8/GMu5wyt527Qe6sQAfN6mV8vrb7z5vdlIn7x4+e12icQvLg3iQpn4QUF+nd3nB6/90Kw/Fik5N9XRAWjN1I9ycuJvge3E5+VcKCmWjvGHzz5/eA6m8mvHR2CE4q8Dir/+wit527Qe6ij+ynMrCGPbxS+n4z0hvrgB35kzsOj8GCyh+ANYLmbx5WPVWOIzLrCdqbJJsbSv+F6fn4Nn8SNGYIjirwOKv/7CK3nbtB7qKP7WTQxKR+kR2zXeK3wh4Gqezfa7JWbaQinFH8Ay8Zk0H6emYpl82FYs6ZnLpFv++7X/yX/OhoaWXH0WP2IEhij+OqD46y+8krdN66GO4m/7RMERZWD8ctogCr0rOab4wkwpxR/AMqVjGMB2oojPRVJOnHKCfSwp/n75wYf5agAUfz0o/dAs7YdX8rZpPdQpGaSXdRLnN3v/gw8VgXQnBjFi/877/FjM+qOU4g9gmZLP/HGsBbYTP37LRVKO5T73EzMs8/afE6v7AJnirwOKv/7CK3nbtB7qlAwCyDaJoiRmBMYXQF8eOLMlx5P4TAVzKf4AlokfneXj1Fg+efEyXxxYUZR6uUTKsdznfvK2nxuzMoFM8dcBxV9/4ZW8bVoPdZYM1Mu2iYEZJSBnVDLb7xazCiih+ANYpuQ92mA2bGvq/H6Kpf3l7T43v/EjCSBR/HVA8ddfeCVvm9ZDHcVf21ECchaxn+b9d27M+mMuxR9Aua+//tfDMWoq8ffAdnKBNBbnkdtH3u5zEwUuwD3FXwcUf/2FV/K2aT3UUfydI7flQBUktCrO15f327mJghvmUPwBlItZQ/kYNZb4zAls58svv3ookKbiB6DbmzsDcygA9xR/HVD89Rdeydum9VBH8Xe+RMHy6Wef+xJIM2pm+91idgFzKP4AysU5+/IxaiyW4IZtxefmXB5NJf6ebf3svZ8/bPe5iSIX4Ebx1wHFX3/hlbxtWg91FH/nTswC/Ps//pmfVtjVW2+/87Bvlib2ZXhG8QdQruTYGd8NgO3EayyXR1Ox3Of2Sp+T+yj+gHuKvw4o/voLr+Rt03qoo/jrIzGgYxlQjrDmZyKz/nimZPD66AC0Ih+fpuLzJGzrNy9ePpRHz2Kll23FD2nzNp8bP5YA7in+OrDmIJe0EV7J26b1UEfx11di5pXlYNjTmkVMLEUGU9bc37YOQAtiQDsfn6aiYIBtLVlW0ve77f3ojR8/bPc5UfwB9xR/HVD89Rdeydum9VBH8ddn4jyAfrHN1tb+PPSD135owJFJij+AMiXn4Y3Pj8C2lhR/lvvcXum5F29R/AH3FH8dWHugS44Pr+Rt03qoo/jrO5YAZUtxXr68z9XGl2emKP4AypS8VzvfLmxvSfEX6fXHcfHZP7bJrz/6+Nvy7cjHGfchb/dn8d0FuKf464Dir7/wSt42rYc6ir9r5P0PPnT+NFYV+1Pez9aIWX9MUfwBlIll4PPxaSyffvZ5vjiwsqXFX6/LfebHGYlt9IfPPj/k++tf/vq3//z3a//zcJ/G8qUf2QJ3FH8dUPz1F17J26b1UEfxd63E861UYQ0lMwhK0+vABvUUfwBl8rFpKlaJgO0tLf56Xe7zWcn2k7d/+m0JuOd32Lit+N787L7Ff9/zfgHtU/x1QPHXX3glb5vWQx3F3/Xi/H/U2mq23y3OMcQYxR/AfKXjFsD2lhZ/kR5Lpig08+McSyzFufcMu/hB4thz5seKQKb460DpB2hpP7ySt03roY7i77qJ5T97/PLI9vY4bvgizRDFH8B8Je/XcXwFtvebFy8fCqS5iWUoexOz+fLjfJaYBbj3d4X44WPc1ygqI3sXkMA5KP46oPjrL7ySt03roU7JgID0lzifWo9fINlOlMWx3+R9ae2Y9ccQxR/AfPEjr3xsGssnL17miwMbiO/fuciam5jx1pv4bpEf59xEAaiAA1qi+OuA4q+/8EreNq2HOoo/icRgj9l/zLHnMcOStGSKP4D54kc0+dg0lr1nz8BVxY8uc4E1Nz9648f56rpQstznUOL7ydn9/R///PY4HI8lEtvk9v/Hv8eMQ6B9ir8OKP76C6/kbdN6qLPnIL60nbfefufbLxwwZY/ZfrdYdoxM8QcwT/ygKx+XpuIzIOwjCpxcXJWkxwIoiq38OEtzxvIvZivGLM7/fu1/Hh7PUKzUA+1T/HVA8ddfeCVvm9ZDHcWf3MfSn0yJL+V5n9k6Zv1xT/EHME98nsvHpbHE5z9gPzFzL5c6c9Prd7WabRKJ8uwsK9jE/fzZez9/eAzPcsZyE65G8dcBxV9/4ZW8bVoPdRR/MhTneWFIyZJhayXOTwQ3ij+AeUo+45thD/uKWV651JmbXsufmiVQz7RtovSbO8Mvp8fZntAbxV8HFH/9hVfytmk91CkZFJBrJQqXs/xqku0dMdvvFl9yuVH8AcxTcrw8w2A59KSm5IqZYr2qPdffGc6B+JO3f/pwv+fkN36YC6eg+OuA4q+/8EreNq2HOoo/mUqc90/5R4h9Ie8fe+VXH32c7w4XVTKQfXQAjlRyTt5elw6Eli2d9dVz8VczG+6Wls9XuvRchlFo+k4O56D464Dir7/wSt42rYc6ij95lih8Wv4CxfZa+Nxj1h9B8QfwXHxuy8ekqRhQhv3F9/Bc8MxJz8VfiONXTfn3h88+z1fZjKXnMfTjDDgPxV8HWhgAk3XDK3nbtB7qKP5kTuJX48q/62qhbHHeSUIL++LcABylZHnuOH8vsL+ls9vi/IC9qyn/Wt4++b7OiSU+4VwUfx1Q/PUXXsnbpvVQR/Enc6P8u6ZWPvPE/mdGAoo/gOfixzL5mDSWOKczcIyYnZaLnme5yioYS8u/mhmRsW2//PKrb8dIcmLWXfy3mu8jpef3i7+vuT1gf4q/DrQyCCbrhVfytmk91FH8SUmUf9cT59fL+8FRieMV16b4A3iu5Ly83lvhWCVl0NVmfy0p/5YUf3E7cbl8XWOJJTtjZmHpEpwl5/iLx32Vkhd6ovjrgOKvv/BK3jathzqKPymN8u864stmfv6PjFl/KP4AnsvHo6nE2AZwnPi8PafcirLpip+D4zGXlHJLir85238scdkYU5nz3Mxd3jX+xvdtOCfFXwcUf/2FV/K2aT3UUfzJkihgrqGl2X63xC9luS7FH8C00rEK4HhR8uTyRxH0fbEs6pzS7JcLli+ec73PEtcR9/GZmCWYL5uv5+rPNZyZ4q8DpR+mpf3wSt42rYc6ij9ZmlhGSvnXr9Zm+93y+htv5rvKhSj+AKZ9+tnnD8ejscRnOaANY8tAKoJeie+eMX4xVdSVLr8Z4npj+8fynVPXPScx4/DZd+S4nXy5uZcF2qb464Dir7/wSt42rYc6ij+pSQzC06eWjw1m/V2X4g9gWsls/fhboB1ffvnV9875F7PXnOft0X1RF2XZLUtKv+x23bG0ai7m5mZOWRu3Ec91/G08z/HcA+en+OuA4q+/8EreNq2HOi0P7ss5YtCoP/GFN5Zzzc91KzHr77oUfwDT4j0yH4/G4oc0AOOezS6cypzyD+iP4q8Dir/+wit527Qe6ij+ZI0YOOrLGY4L8VmM61H8AYyLH+7kY9FUDEoDTIvj5P0szJJE+WfpTrgWxV8HFH/9hVfytmk91DnDAL+cIwaP+tHybL9bLDN7TYo/gHGl4xQAPBfl3dLyLy4HXIfirwOlH6il/fBK3jathzpnKv5iScm4v2vmkxcvvx1IvuWtt995uF2Zl1hayi8azy9mb+bnttWY9Xc9ij+AcfHZNh+LxuIHNADz1ZR/cWwGrkHx1wHFX3/hlbxtWg91SgYIjs7eg/wxgy1u89PPPv92O8UAScl5U66Y9z/4MG9GTuZM+7hBy+tR/AGMKzlGGogGKBPl34/e+PFDsfcsseTn11//K18d0CHFXwfOVPz5QE+pvA+1Huoo/paJ+xLbLoquMyyLuGec7++8zjTb7xZfoq+lZFD76ADsreQz6V/++rd8cQCe+PLLrx6KvTn59Ucf56sCOqT464Dij57lfaj1UEfxt46YHRgzA6MIzPf7aolBJ2XMOZ1xqdtYApjrUPwBDIvPXvk4NBWf1QCWiRIvF3tz4rgL/VP8dUDxR8/yPtR6qKP4W18sARIzp65cAlqC8XzO9Nkmx5fo61D8AQyLGXz5ODSW+JEW0If4HPybFy//9/xzsayk865vK7Z5LvXmxPgs9E/x14EzDY55Y6FU3odaD3UUf9uKL10xE/BM501bK5aQOpczFSo5Zv1dx5n2U4A9ffLi5cNxaCzOyQznF0tO/uy9nz+USxGnXtjekll/cX5AoG+Kvw4o/uhZ3odaD3UUf/uJIuxMg9a1iV+T+7XpOZzpc81Q7GvXcaZjKMCeSo6PxgjgvKLwiwIpl0r3+aVyf3NLz/UXpwgB+qX468CZBsh8qKdU3odaD3UUf/uLx1EyOHPmxK/PaV/MmMvP3dni8841nOnYCbCnfAyaSi+fqeFKojAam+GXE8t9HiFmGsZ9vCU+n0fiB7BRlPW2PH9s57ztn8V3Fuib4q8Dij96lveh1kMdxd9x4vFcYQnQ3r7g9Saen/ycnTFm/V2D4g/gURQC+Rg0Fe+XcC7xnT0XSM9yxMyykmIy/jZmJt7KwSgGj7jPNZYs9xmPG+iX4q8Dij96lveh1kMdxd/xzvQcLInzyLSth9l+t8T5NOmb4g/gUbz/5WPQWN56+518caBR8QO9n7z904fyaE6OOM/fb168fLgfSxJLmd5mDMbjaLUQ/MNnnz/c9zlZIorRW+J2b4VplKexrWJWJXA8xV8HFH/0LO9DrYc6Zyqdei3+Qnypi4GY/Jh7Sc/P3Zn1MtvvlphBS98UfwCPSn7EE38LtC/KriVLSd4SJdzelp73bk5iW0TJFbfRiqWPd6zIjO9mUXTGcxdlXknpG2UpcDzFXwcUf/Qs70OthzqKv7ac6fkoSQzW054e97cjft3MfhR/AI9Kfjxmdjy0L4qhXOyU5qglJaOAyvdl7bRyKolYNjnftzkZm51XU/QedV5H4PsUfx1Q/NGzvA+1HuqcaeD/CsVfiC8Ccb6y/PjPnqs8f2cRX1R73M/M+uub4g/g++L9PB9/pjI20wRoQ7ymawqg+xxh6fKXJWlpnDPftzkZuv9LZw/eEucbBI6n+OuA4o+e5X2o9VBH8demGJSJAiNvgzPHuf7acqbXfmnGfkXL+Sn+AL6vdGwCaNuaxdkRRf/SWXAlaWmcM9+3ORm7//nvSnLEcw08Uvx1oPTD9ZEZe0OBMXkfaj3UOdPg/5WKvxBfmkqWbjpDWlmWhf90OdvvFkvL9kvxB/B9JZ/lvT9C+2KJzlzqLM1RP4aLc/Hl+7JmWlraP9+3ORlbhrXknH63xOzQlrYHXJ3irwOKP3qW96HWQ52SwYKjc7XiL/RW/v3KEiRNiC+H+bnpLVc8XlyB4g/g+2JFhXz8GcsnL17miwONWWuZz8hR44FrnKNwKi39mDTftzkZK/7iO1r+26nEvmKmH7RF8dcBxR89y/tQ66GO4q99PZV/McssHg/H6m0Z2aGY1dAnxR/A95W8p5sVAu3L5U5NYubdUUpLrLmJWXEtyfdvTsaKv5LzO8Z2UPpBexR/HVD80bO8D7Ue6ij+zqGn8u/Tzz7PD48dXWG23y0t/RqYdSj+AF6J97l87JmK90VoXy54avKjN36cr35XX3751ewia25a+gFDPL58/+ZkrPgLsTxr/vucX3/0sR/TQqMUfx1Q/NGzvA+1Huoo/s4jftHXw3nZosDkOL0UyHNiadn+KP4AXokB4nzsGUt8hgTal0ue2hwtfnCw5Nx1Qzm6yMyWzmqcKv5CFHv5MpF4/FE2Au1S/HVA8UfP8j7Ueqij+DuXM73/TMWyJMfoZf8pidkNfVH8AbxS8jneEthwDrnsqU0rRdEfPvu8evZf/NihJb958fLhPs7JnCVY47HG30VJGEVga48dGKb468CZBs4Uf5TK+1DroU7JgMHRUfx950zP2Vg+efEyPyx2cKbSZK2Y9deXM+3DAFsrOSYaF4BzyCVRbVpaGjOWpxybzfYscbnWLJ3J6HgM/VL8dUDxR8/yPtR6qHOmEknx90rJQE+Lef2NN/NDYmNn+uyyZmJpM+fA6MeZjn0AW8vHnan4HA3nkEui2rQ4JhgrcsT9mjsDMAq21j7Px2PI93NuWnxOgHUo/jpwpsEzbyiUyvtQ66GO4u+c4ovG2c/3Z7mSfcXMt/wcXCU+C/VD8QfwnVg2PR93ptLaoDkwbOkssrE8O5/c0eI7YczmG3rccU67Vj/Hx9Kl+f7OTSvLrwLrU/x1QPFHz/I+1Hqoo/g7r08/+/xhG50plvvcTxTFeftfKWb99UPxB/CdWL4vH3fGYqUFOI8o6nJRVJMoz84kftQQxVjrn91ju+ZtPTfOQQ79Uvx1QPFHz/I+1Hqoo/g7t7fefudhO50lBqH2c+XZfrdEUc75Kf4AvhM/oMrHnbG8/8GH+eJAo5aeA28qrCt+eJG38dzE8qZAvxR/HVD80bO8D7Ue6ij+zu1M70dDiV90sq2rz/a7RdHcB8UfwHdKfvzlxy9wrCiK5s7yiu/nuSyqjaUl1xMzEWtm+/3SDzGga4q/DpxpoFXxR6m8D7Ue6ij+zu9MA+E5BqK2d6bX+NaJQRfO7UzHO4At5WPOVHyGhuPcZvDNLd/inHe5LKqNz8DrieIub9+SeC6gb4q/Dij+6Fneh1oPdc5UChi0GHam96ScGMRnO/GL1Di/Xd7uV41Zf+en+AMo/+wHHOO+xJtb/MWKKLksqo1xwXXULsMay3y2fu5CoI7irwOlH7SPjDd4SuV9qPVQR/HXhzMNhuewnTO9vvdKDMBwXmc61gFsJVZMyMecscSSoMD+ouCJoudW+swt/kIujGrzs/d+nm+CArFMa2zDvF1LY3wW+qf464Dij57lfaj1UOdMxYDib9yZ3pdyPK/bMdvvMWaZnpviD+A//3n/gw8fjjlj+eTFy3xxYAf5XH0lfvL2Tx9Ko5rEOekoF+VtPI/3Be7SmO0H16D468CZBlgVf5TK+1DroY7irx+xjGHeZmeI96ltxPkj8raW7+JYcl6KP4Cyz3zOJwXHiLLtvvgpUbuk5FCYb83C7xbfeeEaFH8dUPzRs7wPtR7qKP76UbLsU0sxA2sbJYOCV4t97rwUf8DVxYB0Pt5MJc4XBuxr6Dx9JaKwz5evjWPBc1sUfpGYwQlcg+KvA4o/epb3odZDHcVfP+LcA3mbnSGxHCXrMtvveeL1wvko/oCri3PV5uPNWHzGgmP85sXL7xU/pefYi8+puTyqjfNcj4tSdItZlpEoEX3vgOtQ/HVA8UfP8j7Ueqij+OvLW2+/87DdzhBfhtZ11v1gz/zqo4/zZuMEFH/A1ZV8djfDHY6Rl/ksLf5Cvo7aGBt8FD+WjOcmb6s1o3CFa1H8dUDxR8/yPtR6qFMyeHB0FH/PnXW5T1+I1nOmzyhHR+F8Poo/4OpKjoPGAmB/Q8t8Lin+1p6B9ssPPsw3cUnx+T9mZK69nOdQ4naAa1H8deBMg2o+7FMq70OthzqKv76cdblP71XrKRkQvHrM+jufM+3fAFuI5Tvz8WYsflgF+/vDZ58/FEBLir+1z/PnPHPf2aPwi8SMTeB6FH8dUPzRs7wPtR7qKP768/obbz5su9bzvl+gruJMn09aSAyefvPNv/NmpGGKP+DKSn/gZWY77G9o6cglxV98Rs3XUxvWn0k5lihugetR/HXgTANrij9K5X2o9VBH8defmMWUt13rcQ6adbT63MeMg/xvrcTnpHNR/AFXFgPJ+VgzlvghGLCvsbJu6TKbMUsvX1dNYhnSq4vnaO3zJw7FDy/gmhR/HVD80bO8D7Ue6ij++lMyKNRSqFM6C2CvvPX2O9/ev1YLG7P+zqXV/WgoAGv75MXLh2PNWKymAPuLH7vlAiiydFwuzhGXr6smlv/9ThSgWy/5+aWxC7gkxV8HFH/0LO9DrYc6ir/+xBeZvO3OEOVLnVZn+92WuWm5kP70s8/z5qRRij/gykqOgcYBYH9jy0gufT1GeZSvqyZL70ePti7/orQFrkfx1wHFHz3L+1DroY7ir095250hnt/lWp3tl2fTtXr+ScuhnUfJoPfRAVhbPs5Mxecq2N/YEpJRCC6Vr6smS5cc7dXW5Z9Zf3A9ir8OKP7oWd6HWg91FH99OtPg+C2e3+VafR3HkmRnuJ+R28xE2namYxvAmkrHIIB9xQ/xcvFzy8/e+3n+89mirMvXtzRxzkC+L36kuPa5FO/zByuLwKUo/jpQ+qH7yMSv2GOQ5IoxiLdM3odaD3VaHojPUQzN1+qyj1PxQ5Vl4stqzKzL27OF5JPatzozMWLW3znE57v83LUagDXFstT5ODOW2/l1gf3E+FMufW6pKf6iOMrXVxOGrX0+xfvETNDYP5zaAvqn+OvAmYq/K8cg8jJ5O7Ye6ij++nSm5/UWx+xlWn2uo6AZ8v4HHz78bSv5y1//lu8ujVH8AVdV8qOu+FtgX2Pn94vUFH9TMwmXJP8wj1diac4tZ//FsqKxn8R3DiUg9Enx1wHF3zliEHmZvB1bD3VaLQ2GovibL35RmLdf68nLQjJPq7P9xkq0+Pf8t61krKykHYo/4KpKzpMbswOBfU0VRjXFXxg7d+CSOO/cc/Fdes1tPpZYxjVmdCpjoR+Kvw4o/s4Rxd8yeTu2Huoo/vp0xvcppUu5VgveZ8tmlgxe7h3HmbYp/oAripkh+Rgzlb//45/5KoANxWs0lzr3qS3+1lyG0jjZfPGDxTXPsTiVuB2lLJyf4q8DZxxQvWJ8oFkmb8fWQx3FX59iwCdvv9aj+CvXaoH27P235DxFe8d+2DbFH3BFpeMPwL6isMlFTk6NKKDy9S1NLDVJmSh2Y2beHiWgH27AuSn+OlD6wVuOybOBR4bl7dh6qKP461fefq1H4VKm1dl+kWfnrCidubB3LLfTLsUfcEUln9d9noL9xWs0Fzg5tfL1LU3t7EO+K3rjOY9tudaSoHH+P2OYcH6Kvw4o/s4Rb5rL5O3YeqhTMpBwdBR/ZfL2az0Gqsq89fY7D9uwhfxq5q+I4+/yZVvJ3MfA/hR/wBW9/8GHD8eYsThnMuxvzkyw2h+WzbmNuWF9UQbGzMwYX4nEzMooBscSz2f8XcwktMQn9EPx1wHF3zmi+Fsmb8fWQx3FX7/y9ms9UWQxT8ufQ+a+Tlt+DJHawRm2ofgDrugHr/3w4Rgzlhh4BvY1Z9ZXbbkTBVG+zqXxORdgG4q/DrQ+WCXfRfG3TN6OrYc6ir9+5e13hjBPq+VHnHOwRKvnKIyY9demVvf9oQCsIQbo8/FlKgb0YX+5WBtKLNNfI17b+TqXxg8E+hL7RozrxD7mHIFwLMVfBxR/54jib5m8HVsPdRR//crb7wzhuZY/g5QOaLR8nsKYXfHsXIXsT/EHXE0M0Ofjy1jivQvYV8zky8XaUNYYn5ozs3BO1rgvtCOWDr1/fmM/+c2Ll0pAOIDirwMtD7rJq/gws0zejq2HOoq/fuXtd4bwXMl5fvbMkqIs/r5k+bK943NEexR/wNXEOfvy8WUs8RkB2Ff8kC0Xa0OJc7rVijInX++SrHFfaMfUMrBRCpb+OBNYTvHXAcXfOWLAbpm8HVsPdRR//crb7wxhWulyX3tm6dKYcbl8Xa1kSZnJthR/wNWUHPd8/4X9xesuly1DiVlYtebOLnyWn7z903zVnFh8X3k2GzT+uwIQtqf464Di7xzxxWeZvB1bD3UUf/3K2+8MYVrLJdnScwrFEjT5ulrKp599nu8yByoZAD86AGvIx5ap+KwM+4vZc7lkGcsaPyj779f+5+F6l4S+zC2Fo/SNvwW2ofjrgOLvHFH8LZO3Y+uhjuKvX3n7nSGMa3m2X5QxNd56+52H62wlr7/xZr67HEjxB1xJ6Y9j1igVgDL5/GpTWaNwKSkap+L8b/2Zu+xsJPYj7xmwPsVfBxR/54jib5m8HVsPdRR//crbr/XUlke9KznHz96pXTYmLp+vs6XUPj7Wo/gDrqTk/dEPVeAYuVCZyhpjVCXlzlT+8te/5aumA7/+6OOH53osMXvUfgDrUvx1QPF3jqzxoeqK8nZsPdRR/PUrb7/Wo/gbF7/GjPPN5W3WQtYaaGz18UXWeozUU/wBV1KyxPfSc+0CdXKZMpWYHVgrvhfk612SPcfLYnbhHz77/NvbjCibthXLeebneypRFpr9B+tQ/HVA8XeO7PlBpid5O7Ye6ij++pW3X+tR/I1r+XW61nttyzMaIwYo2qD4A66kZCls56SF/cVS/LlEeZY1lBY7Q4mlHrcUy5pGoTR2TsJ4DMqmbcR+ObbdxxLPx9JztgOvKP46oPg7R9YajLyavB1bD3VaLhRyFH/zlZ4TpoUo/oa1PNsvstYXxJbPYRixf7ZB8QdcST6uTMXnZNhflFu5QHmWNX5MFrPn8vWW5kdv/Dhf7Srie+jc8x5GMcij2IYxThPbcen+EpfL2/tZoix07keoo/jrgOLvHFH8LZO3Y+uhjuKvT2d8n1KsDCs5v8/eeX/lXwq3Xuo4Bh2v9X3kPgA1Sj/LAftbUvytUXZFOZOvd0nW9psXLx9uYyprLH3ai/gRZIzNRCF7v41qxjVLn49bnN8cllP8daD0Q7gck5o3yCvL27H1UEfx16czvk/FUo88ivPL5W3VStZ+TbZcckaU08dT/AFXUfIZ3fsTHGNJ8RezqtaQC6Ilifu/hlihZMnyo1svN9q6KPti9ubUtov/vlQ8L0v3E+UfLKP468AZB1SvGMXfMnk7th7qlAwqHJ21S4aenel5vcUx+1HLRVgUkltoueiMrLW0Kcso/oCriFn1+bgyFj+egmMsKf4iS5dvvLd0Ntd91ih3Yvbh0nKpptQ6qyjjYrvPXQ619rvH0n00ssb+AVej+OuA4u8cMYi8TN6OrYc6ZyqIFH/znel5vcUx+1HLJdinG31Rb33f/dUKyzOxnOIPuIqSzwAGZ+EYS0uVNWa6LTmHW06UhzWi9IsZjPl656a21DqT2FdimdeS7bXGfhJqSmLvL1BG8dcBxd85YhB5mbwdWw91Wh9kv4/ib74zDY7fssYvX3vS8meNH7z2w29/rbqFGADIt9darjRI0ZozHdsAlip9L/S+BMdYWvxF1njdlpRIQ6k5x97S5T1vicv2LrZRzGpcOiMyitU11Cz5GVH+wXyKvw60PBgnr6L4WyZvx9ZDHcVfn956+52H7dd6PL/f13LBsfWst5LlzY7I1o+fcS2/LnIAloofQ+VjyljixzjAMWqKv5j9VStmhOXrLUnN+QZrSr9Iz+N1t9l9+TGXZO3tU7OvRpR/MI/irwOKv3Nk7TfKq8jbsfVQR/HXp7ztzpA1fvXai9Y/Z6z169MxJQOeR2TLGY9MU/wBV1Dy+TyOi8AxasuU2u8/Ucbk6yzNks+0cYzK11OaHld7KTl331S2mg1ZWxRv/R0QeqD460DrA3LyXRR/y+Tt2HqoUzKwcHQUf/PEB/K87c4QXml5xtteA4wl5zY6Ij5jHEPxB1xBybHO+xEcp7b4q531F6Vdvs7SxGMoEWVlvo4l6aVEiucgCr+apTTvE7MwawvhMXG9NcvDbnnfoBeKvw4o/s4RX4KWydux9VBH8def+OKRt13riZKH75Se12fv7LXMy6efff5w2y3FrL9jlAyGHx2ApeI9Jh9TxtLjrBk4izVKsNoCrHaGWem4WW3ZecvZxfeA2HY1RdpQtj6m187WjNmIvgPBOMVfBxR/50jpBxi+k7dj66GO4q8/n7x4+bDtWs9es8jOIM4fl7dPK9nzPELxhTLffmuJcpJ9Kf6A3pWu3GAAFo6Vi5HS1C7r+IfPPn+4zpKUzjqMY84aZddZbVX4RX7z4mW+uU3Uzk4s3WfgShR/HVD8nSOKv2Xydmw91FH89eett9952HatJ8pK2p/tt/fz1HIJGjFTdX+KP6B3JSs3eB+C49WWKJGasavaWYdLisf4gUJN8RWXPaM1l/TMifPv7WWNWZtROAOPFH8dUPydIzUfnq4sb8fWQx3FX1/OMEtqKGZOfaf12Zp7n9PhDJ+39lr6lO8o/oDelXwWiHMCA8eKwiaXIktSeq69e7Vl1BK3c9vFeEIsNxqZWwbG355JPDe123gqRyyfWbtEbDzXtcvUQo8Ufx04w0CUKP6Wytux9VBH8deXOCdA3m5niOf2uy/PJef02TtHDS7GbIZ8X1qK2Rb7UvwBvStZucEPp+B4tUtt3lJTpMQSkfn6SlJTOmbxQ8HYJlNF2VmKv3gstQXZs9Q87zXWmPW3ZLYo9E7x1wHF3zmi+Fsmb8fWQx3FX19aXxpxLHv/wrFFrb8Wtz7R/JiSJc+OylHb5ooUf0Dv8rFkKj4bw/GitMmFyNIsnflVex+2WsEivt/k24q0XvzdzuOX7/cWOaL0u4lz9eX7UxrjrvB9ir8OKP7OEW9Ay+Tt2Hqo03rZcB+DG8+1PjtqKGZMtT/b78jnqPVtE4kyin0o/oCelY4zAG2Ymt1Wmij/lpRBNfchZgxuZahAa7n423pZz/tsVbjOVXt+yFuW7K/QK8VfB0o/kMsxUfwtk7dj66GO4q8f8YE7b7Mz5KglJFvS+qy2o5cSO8NMVsenfSj+gJ7F+20+lowllgQF2rDWcp+3xPKPpctv1sze2rqIGyrSWhM/NlzrfI1zEvtMC9Z4zJb8hFcUfx1Q/J0jir9l8nZsPdRR/PXjkxcvH7bZGeJY3f5MzSVLDq3pDKW2WX/7UPwBPSv5oUv8LdCG+KwcZV0uRGoT35Pmfg6Ppefz5UuypaFzELYktt0Wz99YoqRtxRrn+ou0UmTC0RR/HVD8nSMGk5fJ27H1UEfx14/Wy6OxXP15bX22XysDizGzId+31hLL5bAtxR/Qs5LPckcvEQd839qz/m6J2XJzX+815dWWn2OHyqUW7D3LL9JS6XcTM/by/SxN7HtzS2romeKvA4q/c0Txt0zejq2HOoq/Ppz5fenqSgb5jkgr52xovSCNtFKS9kzxB/QqBkzzcWQqrbw/A6/Ekpm5EFkrc8a3apb7jFlvWxk6l9zRx7A9z+V3SxRsLZZj8T0r39cl2fJckXAWir8OnGmANQYUY5Dkipn7qyi+L+9DrYc6ir8+lCwN1VLiWH1lrX+eaO38QT947YcP97G1bPlraRR/QL9KPxMA7YlSZ43ZUzlzC6OaAmdOsVgj317pOQzXFI8135+tM/c5PELcr3x/l8Z3Ia5O8deB0g/lR2brN2/6k/eh1kMdxd/5xYfrvK3Okqu/R7VeYrT246EzFH9m/W0r9oO8zVsNQImSz+RxLATatGb5F8snlnxfqilwYrbilvLtHXFOuNg+W87KHEvMLGy19LtZa7u0uJQp7Enx1wHFHz3L+1DroU7JIMPRUfwNO9NzmHPl5/RMnyVkfqKcbP2L/Zkp/oBelRzffMeH9sXrdOk596KEidl7Sz5TLj1nXdzXLeVtsfeykLG06N5Le0bicR+9rOkca86CNOuPK1P8deBMg3W+FFAq70OthzpnKo2uXBKNiS+DZ5gFNZS431f2/gcfPmwT6SM+e22nZGD86ACUKPk8t+W5uID1xHe1KPCijBsrneLfo+iLz4/x2l5S9t2rWe5zy8ImzyjbeobhvZptUpOzlH4h9r18/5fGdyGuTPHXAcUfPcv7UOuhjuLv3M70/OVE8XVVZ16eVZ7HrL/tKP6AHpV+LthycB44t5rlPrf8UUEu/iJ7iJmF+Xb3yJlKvxDnXMyPYWm2nj0KLVP8dUDxR8/yPtR6qHOm4kjx932lg0StJX55eVVxHri8PaSvfHrAeUuuQPEH9Cg+E+VjyFji/LsAU5Yu97nl+GG+rciWxVgUoEu3wxrZ8rFtYc2lPiNblsjQMsVfBxR/9CzvQ62HOoq/8zr7UpFXnRF19sJW5sXA7DYUf0CPPnnx8uEYMpYrr5gAzPOHzz5/KGLmZMvlN/NtReJ+biG+Z/7k7Z8+3N5eOeMPXNcuSfc+hyO0QvHXAcUfPcv7UOuhjuLvnM70PjSUKw9alQzuyblzxi/9rVP8AT0qObb5fg88Ez80zEXMnGy5RGO+rcgWRWPMtIvHkW9rr5zx838UpWtvsy2eWzgDxV8HzjTg6osBpfI+1Hqoo/g7n/hgHrOJ8vY5U874hWgN8dzF+d/y9pA+Y9bf+koGx48OwFz5+DEVn4eBOZbOeNvqHKL5dm5ZcxUYpd8yay/zeQtckeKvA4o/epb3odZDHcXf+fRwfrg1v+CdyZleb7JOnN9iXYo/oDcxUJ2PH1O56mcooMzS5T63+Ow6NQNxrbLsyy+/UvotsGVZulWJDC1T/HVA8UfP8j7UeqhzpiJC8fefb79Q5O1ytlx1mU+z/a6ZKKpYj+IP6M2nn33+cPwYy1tvv5MvDjBoqmybyhbnZotSLt/OLT9648f5z4vFd+R8vXvmrKXf1udCjOcdrkbx1wHFHz3L+1DroY7i7zzi13g9FEdb/Ir0DHoobWVZrn7sWpPiD+hNyUoO8bcAcy0pdbY4N9tU8RepKYiUfstsXfpFap5XOCvFXwcUf/Qs70OthzqKv3Po4bx+kSuf86yH50+Wxay/9Sj+gN7ELL58/BhLzA4EmGvpcp9re3Y/ls76U/otEz8ojm2eH8/aiecdrkbx1wHFHz3L+1DroY7ir31R+pUMCrWcq74nme0nznGxDsUf0JP4jJePHVOJwVqAuZYu97n2sSa+A+bbyCn9nqj0W2bOc7FWSp9T6IHirwOKP3qW96HWQx3FX9t6Kv0iVy0/zPYTy7OtQ/EH9KR0XAGgVCzdmQuZZ1m71PrlBx8+3MZQ5txufD/+9UcfP1x2z8y5n62J023sMcvvPmb8cUWKvw6UfkA/Moo/SuV9qPVQR/HXrt5Kv6sWH2f6zCDb5qrF95oUf0BPSj6HWzYaWGLJzLgo1tZUUj7GcTG+B2fxOTr+23+/9j8Pl9kzZyv94jx7Jdt/zTjHH1ek+OvAmQbxFH+UyvtQ66FOyYDD0blS8ddb6RdZe8mYszhTUSHb5qrl95rO9HoCeOb9Dz58OHaM5ZMXL/PFAZ6K75W5kHmWn7z903w1VfL1z0nchyisInvPVBvLmUq/uK9HbzfFH1ek+OuA4o+e5X2o9VBH8deeKMh6K/2u+iv1M31ekO3zg9d+OPgLZuZT/AE9ifeFfOwYy5kGnIG2zF1q8z5rfWZdep7BlhKzDM9QYsU4QszWPHpW5C1r7UNwJoq/DpxpIE/xR6m8D7Ue6ij+2hJr75cMAp0lV3juhpT8kl+uEZ/L6ij+gF7EYHg+bkzFctHAUvEdM5cyz7JW0bXktltKlGgtr1wT9+03L14ePrsvJ7YbXJHirwOKP3qW96HWQx3FXztiCaf8mHvIVWf7lQ7oyTVi1l8dxR/QixgMz8eNscR7B0CN0llga40lxvXk6z5LWi39Wi377hNLtMIVKf46oPijZ3kfaj3UUfwdr8elPe/T6/P2TJzPLW8Lkcinn32edxdmUvwBvSj5DH7VH1EB6ykt4NYqbuJ68nWfIXGOwZZKvzOUfff5g+87XJTirwOKP3qW96HWQ52SQYej01uBFLN+ep3ld0ssdXlFZvvJVF5/4828yzCT4g/oRcnxzHd6oFbpufbWWqoxX+8ZEqVfCyt0nK3su4/lqbkqxV8HFH/0LO9DrYc6ir9jxIyfHs/ll3PVD/y9F7pSnz/+6c95t2GGkoHyowMwJR8zptLTZ2DgOFEi5YJmKrUz3uI8gfk6W88vP/jw0NLvzGXfLVGcwlUp/jqg+KNneR9qPdRR/O0nvkDEYH/M9smPrcdc9f0nnucrlLpSF7P+llH8AT2Igd18zJjKkYPQQD/iWFJSKNUu1xiXz9fZcn790cf5Ieyih7LvPn7gyJUp/jqg+KNneR9qPdRR/G0vZr3Fdr5SGRSlxlUHqc70mpJj85e//i3vPjyh+AN6EIOi+ZgxFj8UAdZUMguvtggrPa/gkdm7rIoxgp7Kvlvi8cCVKf46oPijZ3kfaj3UOVNJcbbiLwb14xx3+XFcIVctNMz2k5JEiUUZxR/Qg1999PHDMWMs8bcAa5q75GdtiXOGGX9xLsMoQ/cQZV9sk1gKM9+PXnLVcQC4Ufx1QPFHz/I+1Hqoo/hbT5Q+8UE3BmiuXP5E2XlVJb/gF4m0flxrjeIP6MFbb7/zcMwYS5wXGmBtc8unmnO2xxKW+fpaSmyDmsc3x+10H3O395nzs/d+nh8+XI7irwOKP3qW96HWQx3F33K3oi+2YckATs+JwvOqS3yGq5y/UdaLWX9lFH9AD/LxYiqtff4F+hClXMx2y+VNTu0SmFEG5etsITHrcUux3X75wYcPt9trYl+68jgA3Cj+OqD4o2d5H2o91FH8PRcfYOO248N7bK8YeFbwDOfKS3uY7SdLEwMvzHOm4k+ex/cUrqh0LAFgK3OW4qw9z1/MqGvpPHZxX7Za2jM+08f2mlOo9hbfZ+A7ir8OlH5YPzK+UFMq70OthzpnKv5iCc24v1smBpVvufJynUty9XPQKINlaa7+2imh+Osr8b4LVxNLd+bXwlhiRQmALT2blRZLVNaKH9IePfMvyrgtPnfcztvXUrm5d2pnhUJPFH8dUPzRs7wPtR7qxDEib1OR0sTA1JWX9jjT5wJpM1ufX6QXir++4nsKVxTnQs6vhbF8svFSdADxHe7ZDLW1vudFQfbsttbOrfBb6zHcXG0pz7Eo/eD7FH8dONMAny/UlMr7UOuhjuJPahMzI6++tIcyQmpj1t88Xmt9xfcUrqhkhQADqsAeYunLXOjcZ83TOUQBF+//WxeAMQNv7cIvfqgX5wbc+r6fIbENtloyFc5M8dcBxR89y/tQ66GO4k9qs+YXwTM602cCaTtrDkz0SvHXV3xP4WriOJ9fB1O5+g+rgP3Ee3Iud26JsmtttwJw7SUy4xx7a38/jes7eqnSlhLbwmolMEzx14EzDfL5Qk2pvA+1Huoo/qQm3mPKluw6Mvfnr7xa8rZoNV5Pz53p+ZTnsc9zNTF4nF8HY4kVFQD2FOfzyyVPJMq5LcWPHKJcHLv9qcRl4rJrl31bFZNnTszyi+VagXGKvw4o/uhZ3odaD3UUf7I0lib8brmXvF1aTJSTV1ayrNqRiUFes/6mKf76iu8pXE3J5+443gHsaWrJzz1neMX9iCIvjplDif+21TKT8Thj1mB+/FdPbHffU+A5xV8HFH/0LO9DrYc6JQMQIre89fY7eVe6pCg/87ZpMfG55co+/ezzh23Sanxum6b46yv2d66m5Bjm9QEcYaz06v2co1Ek/vKDDx8e95UTM/wUflBG8dcBxR89y/tQ66GO4k9KE6WfD//nme0Xs92uLvbXmE2Xt02L8XxNKxk0l/bjewpXU/JetPaydQBzxHecKHxyCRSFYI+i8HP+vu8nClDvQbCM4q8Dij96lveh1kMdxZ+UROn3yicvXj5snxYTs904z+zMSO+/qK6h+OsrvqdwJXEOq/wamIrPW8BR4v05l0Fbn+dvb1FwKvy+Szy3Uewq+6Ce4q8Dij96lveh1kMdxZ/MjdLvlbPMIHPOuFdKB1yPjFl/4xR/fcX3FK4kftSRXwNj8T4AHCm+P0QZlAui+Dx9dvHYfvPi5cNju1J+8vZPvy364n1pz3M3whUo/jqg+KNneR9qPdRR/MmcKP2+7yyvm5jlxiuxH+dt1GrM+hum+OsrvqdwJSUrBbz/wYf54gC7itlfuTD6w8lXEollPYeWMe05MasxSr547uLx+04P21L8dUDxR8/yPtR6qHOWAkOOi9Lv+84y2y/Sw69y11Qy2+LoRMHFI8VfX/E9hSspOX55bQAtiMLovkSKc7+d1dDypb0kyr1IPMZbwWcmHxxD8dcBxR89y/tQ66GO4k+movR7dJbyKJ47Hp2ltI3E502+r2TgXNqP7ylcSd7/p+L4D7TgtixmLA0ZS3+edUWKXGCeIbHNb4Ve3P/4zBSJmZhR7PmBJ7RJ8dcBxR89y/tQ66GO4k/GEstEKv0exXl38rZqMWf9Yr61kqXWjo5Zf48Uf33F9xSuonT8AIB17DnT776su0+Up7fiLhd4t5ihB31Q/HWg9IP7kfGFmlJ5H2o91FH8yVCiHOHRWWb7xaw2hsWX6ry9Wo5f836f4q+v+J7CVXz62ecP+/9YzNgHWEcUarmcG8p9YZcLuvty7hY/jgXGKP46oPijZ3kfaj3UUfzJfaIwMlNs3Flm+ylup73/wYcP26zVxMxbXlH89RXfU7iKOJbn/X8sjvsA67if7fffr/3P/xZ78X03CjyAtSn+OqD4o2d5H2o91FH8yS1RapldNO5M7/2WipkWS+vkbdZyPJ+vKP76iu8pXEXJD4f8AAtgPb7fAntS/HXgTIN/vlBTKu9DrYc6ij+JxAwoS5ZMO0vhEM8lz5UMwh4dsz9eOcvrUObF9xSuID5f5X1/KgapAQDOSfHXAcUfPcv7UOuhjuLv2rG05zxnet+P2Ww8d7Zjn2L+O4q/vuJ7CldQ+hkCAIBzUvx1oPTD+5HxhZpSeR9qPdQ52+C3rJcYQLeE4DxnOSdczGJjntIZGEfH57nvKP76iv2aKyj5rB3HOAAAzknx1wHFHz3L+1DroU7JYIT0kZjl9+lnn+ddgRFRjuZt2Gq855eJJTTzNmw18bo160/x11scs7iCkh8PffLiZb44AAAnofjrgOKPnuV9qPVQR/F3rcTgk1l+Zc5UDimGypzp81zEZzrFX2+xT3MF8cONvO+PxXLdAADnpfjrwJkGinyhplTeh1oPdRR/10gsARnvXZQ502y/KCgp99bb7zxsy1ZjKVfFX2/xPYXelX6O8OMsAIDzUvx1QPFHz/I+1Hqoo/jrO5b1rBNLbuVt2moUu8v88U9/ftiWLSfu75Up/vqK7yn0Lmbw5f1+LPGZDQCA81L8dUDxR8/yPtR6qKP46zMxeBTPraUfl4ttV7I815GJWWssc6bnOXL1WX+Kv77iewq9K/kBUSzHDgDAeSn+OqD4o2d5H2o91FH89RWF33rO9Nq4+iywWmc6j2Pkys+34q+v+J5C70qOWV4PAADnpvjrgOKPnuV9qPVQ50zlhoxH4beuM80Ci/vpea9Teg6moxMDyVdVMogu7cf3FHqX9/mpWLIbAODcFH8dUPzRs7wPtR7qKP7OnVj2L2b/KH7WdabzvsVsNeqdrVC66gDx2Z4nmY7vKfTs7//458M+PxWf5QAAzk3x1wHFHz3L+1DroY7i75yJ88D85a9/y08nK4lCNW/zVhOz1ah3prI3ctVZf4q/vuJ7Cj379LPPH/b5sThXLwDA+Sn+OqD4o2d5H2o91FH8nSdRRsXzpejZ1pkKoKuWP1s5U+EbidkkV6P46yu+p9CzkvPHmr3PGcV3kjiOX/HzCAAMUfx1QPFHz/I+1Hqoo/hrO3H+thgMMrtvP2cqf6KkZD1nOx5ecaBY8ddXfE+hZzGLL+/zY4nZgXA2f/js8//8n//6v//50Rs/PvVStT977+ffvh/d5zcvXnqP4nBRrsc4QOyL8X/P/DqDq1D8dUDxR8/yPtR6qHO2ge6rJJbydO6+/Z3p/T0KStYVX67zdm49V5sBrPjrK76n0LO8v0/lqudt5dx+/dHH3xZ/kSjKzihmK94eQ44f2HGUGAP45QcfPuyTZ36twVUo/jpwpoFBX6gplfeh1kMdxV8biRLHzL7jnalU8P6+jSjd87ZuOVeb9Xem16g8j+MYvSodL4Azipl+94XEGb/HxH3OxcotfoDJUX7y9k8f9kflH5yD4q8DpR/kj4wv1JTK+1DroY7i75jEEp5RMMTSTs6L0YYzvbdHrjbTay9n2w8iVxqYUvz1Fd9T6FXJ52vn6+WM4nNoLiP++7X/Od3n03it5scRidlWcISYaZr3x6Gc7bUGV6H468CZBoV8oaZU3odaD3VKBiZkeWJGn6KvbWea6RX3le2c6TyPkSt91lP89ZUr7btcS8lnik/M3OCExsqJmKl0JmPLKcb5C+EIY2V0zpeWiIYmKf46oPijZ3kfaj3UUfytn7fefufbAZ/YtvF+caXZOGd1tnO7ORfQtqKgz9u85cQM4qscZxR/fcX3FHpV8gMS5xHjjGKpwVxE3HKmZQjHllQ0m4qjROmc98ehKP6gTYq/Dij+6Fneh1oPdRR/yxIDOjEAHefXim0Y54cwk++84nnMz3GriX2PbUWJFmVa3vYt5yqf9xR/feUq+y3XUvpjIgUDZzRWmN1ylvP95fsdOdusRfoS7wmxbG7eL+2jcA6Kvw4o/uhZ3odaD3UUf68SM/ViUPmW2Da3xHHf7L0+lQ7QHZ2Yjcb2zlQGR65SCCv++orvKfQoCo+8r48lfmQCZxPfh3IRkRPFRes/iowZU/l+R840Y7F1sa/ErGbv92XitTNW/v3ojR83/9qCK1P8AUCF+KB7K+KWBAAAtlDyo7r4MQOcTZTbuYwYSsxKavlHk2NLKlpCsU78qDK27f35E5Wp5eK1E9vxZ+/9/NvE9owSteXXFKD4AwAAAOhOycxks2A4o6nz++X8+qOP88WbEfct39+YZUW5+GFuHM/GloA1Qw24CsUfAAAAQGdyuTeVs5wHDe6NlTtjiVlLLRp6HDGrijLPln5VpgJXovgDAAAA6EjMasnl3lQs2cbZPCt5xtLi8pn5PkZiKUXKPFv6teVZnwBrU/wBAAAAdCRKg1zujeX1N97MF4fmDZU8c5b+jFlfce63VkQRme9jpKX7eBaxxGfejvdRpgJXovgDAAAA6MgnL14+FHxjed+SgpzQUMkXZVmUO/nfc2JpzVZmucbyo0P3j3I/e+/nD9vyPq085wB7UPwBAAAAdOStt995KPjG8mmj5z2DKfm8ePdl2bOZX5FWln2M+5HvW5SalIvZnHlb3qJMBa5G8QcAAADQkVzuTeWLBs95BlOGzu+Xy7KhQi0nZtsdLReYkRbPQ9i6mO2Zt+N98v4B0DvFHwAAAEAnosjL5d5U4GyGzu8X/5YNlWo5R5ZsQwVmpEWxnSKtnntwaJ+4z9D+0YLWtyt9+vs//vm/+95QLIvbB8UfAAAAQCdi6c5c7o0llgSFsxk6v9+QGLx+Vv7F8pBHlS4xwJ7vzy8POudmbKsox2KZ1DhX3rPtdkv8Xfx9XO7IwuDZ8q5HipIlZpfGc/vsPIS3bRozVuN8lXtvz7i9eB7jPmfxOlnrOY59LZdMt9ueU9LGfbntqz9648ffbrf4v1uJ+xXPYTwvcZvPlpW9vSbisRx1fLkX9yPu+9zXdSQeY+yzR+yHrEPxBwAAANCJ9z/48KHgG8snlr/jhG4D/bfEIPuYKDCmBukjMRh+xMD2UFm15/Kj8ZhjUH9OGVWSKAvmlDdLxDa7z608mio04r/dz2aKx5yvJ7Lmtr8VLc/2vTmJ69mrPIptk2//PvF41nitPHu+xsTzN7a/rl2ar/kcxmPau0CLfSZ+JLHG/Y/E/edcFH8AAAAAnXj9jTcfCr6xGMjjbIbO5RalzZShmXU5a5cGc8Rt5vsxNNNqbbEN55wDMRKlQRQt98nF61ji79Y8xgw992smtkmNKHViX5y7fUrzbD9fw9Bs2vvUbqObfL33GSpgY9sOvV7us8b2iduJ25/zHN5eD7eZnM9mAkbivw89vrUN/ahg6L6XvJ73Kp9Zj+IPAAAAoAMxaJnLvansUTLAmoZmJEWx98zQ5XLWKA5K5JIg/veW4vjwrPCL+xB/E7Odns1Oiu0eRdGz4iBmO61xrHl2Hr/aLH3+b4Vffj7vEwVLbNf7GYax7eaURfdZq3gbMzab7pY1itzYF/L13icXTHNm7UbmHAemxGObup3Yz+M5e7Yvx/1/Vh5uNcs47tvYbMrb63rIbfbv2H3eer9jG4o/AAAAgA588eVXD+XeVOBshoqruZ7NZoqMDYyvbWj22pazDqOImCo14r/VLEX4rDSJ1JZGt2VJ7xPP6dA+cUsUGVGy3c7NNpRb2bG0OBp73CVLnsZtTz2O+8Rj3kq+rZyl+8e9qRI+L/M59bc5uTCcKy43VXjWzFydmnkX+82zErHEWEFaWrzHsSJfx9Jty7EUfwAAAAAdiEHGXO6N5d33fpEvDs3LM1JiwL7Es+UC1x6MHzNUaCwtF6ZEUTNVakSiSFqj0JmzHOMWj3FoW96y9UyloWVkY3sv3YemZmzdZ2lJOWXosdxnrWJ6qoC/n3U59bwOZYlnhfUar42pxxHHs9rrD1HMDT2OpTML7+/zWs87+1P8AQAAAHQgyrxc8I1l6bJ2cJShWXKl+3EMgj8rVtYajJ8yNLtr7Vk1USLlovQ+URTMnZFWYuix3Wft8m/q9ta+rey+xIrtucb52+bso1sUmkMzve6zxmMLU4/tVpiOlWX3MzXz9ZR69njX3HembmuNYi1vi0jtjxhur6s1twP7UvwBAAAAdOAHr/3woeAbyxYD/rClocHzJTOfolgZmh1zn9KZhKXyQH0UdGsaW/bvltpS4Jn8+PJtr1lyTpWba97OkNttx+Nd87aenQcvtuHapgrUNbdlvt77hFz6xWtxrHyK13K8l5Xuy88e69jt1ZjaT5ccx27y9rqltqiN5zt+WLH1jyDYjuIPAAAA4ORikC6Xe1NZaxAX9jK0jORSz4qxyBazqkIMpG95W88e29alX3hWXK0xyykMzQK9Ze0yNbs9xnjutihHpsrTyNqmiql87r2lppYTvRV8t/8d92eLH6iMFWW3bFH6hanbrXk9jD1voPgDAAAAOLkYVMzl3lhef+PNfHFoXi6zamflTQ3E37JFCRBlRr6dtQqOsXN93bJH6XfzbFbVGj8+mHoO1yxTjxCzrfJjus+ahsro+8SSpmsYmrV7S5SLt303XttblKlTxeOaj3PIs228xNCxJFJ7bKQPij8AAACAk/vkxcuHgm8s71fMLoAjDM0gKz2/35Bn5UqkZhm+IffnhbtljZJjzrnhtigyx4yVEresUbJMlYt7PtYtPNs31/TsuVqrLB6atZtTM/ttyrMlfreeIRqmbn/JcWboWBI5e+nNOhR/AAAAACf37nu/eCj4xrJGYQJ7GipBlgyUD5kqjyJrz5LL5dxayyiOlQC3bFWoTMn3Ye3HPbbMYWSNGYVHGtrnb1m7pJq6rTXPJzj1fEVin1ijBB/y7HW+1vFkSszEy7d7y5Kieuz61t4/OCfFHwAAAMDJ5XJvKl/sMMAJaxoa4F7LnJlyaxYS+brXmPn2bAnDKG+OKMKGnrf71GzTI8/vt4epomrtEnfqeVpr9tjU83XLmgX7vWevj72Wxpzazkt+kDN1fUe83mmL4g8AAADgxKLIy+XeVGoG22FvQ+fGWnug/tkygGvd5lABscZMo2fF5ZJSYQ1TxUTtY+/5/H5h6jmNc+WtKV//fZbMRBvybDnRLZ+zZ0uMrvUYn5l6PSx5jU5d35o/VuCcFH8AAAAAJ/bpZ58/lHtjeevtd/LFoWlDhcGSQfJnYrbRs/KvtpwYWlKx1lQBFonHdFQBMFVMROK5XWpqRtxeRc5Wns2OW3Nm3FAZfZ+19p1nS9FuNUPt2bZccynTZ6aOL0uOac9eX8q/a1P8AQAAAJzYrz76+KHgG0v8LZzJUGFQM1NsyrMSLVIz2yoP1K8xi3BqZliktqyskR9vzpKy42bqfHFblUh7eLb07NpFVezP+TZuWeM8jDdT+8KW++jQ8WOv2773rIBc8lp49tgi8To5exHOMoo/AAAAgBOLWXy54BtLzA6EMxkqeLY0NCsvZ+lMtXw9Swb778XMr3ydOWvODis1VfbUPP6pEuWs5/eLxxQl3ND+fp+1i6qpZTDXOP/kTb7u+yx9Pc3xbHvGPhr7YfyYYKvE45uaobp0G8R15+sZS2yH2L/MALwOxR8AAADAScUgXi73pnJkCQClhgqeNWbJPfNskD5mXZW+loYG6ePfajyb8XN0CfasdFk6E2lqZubaxdjaYr+J5z3Kpnj+Yn9+tp3W2GZjppafrN0/b4b2/VvWnsF4b+j40WqWzlKdKm7HEpdZUjRyLoo/AAAAgJP64suvHsq9qcCZDC1DuOYspDHPlluMlJ47Lz+WNQqPZ4XRHttqSr4/OUuLpalidu1ibKnYN+LxxfMe9/fZ/jQ3JfvcM89mjK5lahbtlkXtVEHcUmoK+jnHqrHEMSiem6WlI21T/AEAAACcVAza5XJvLO++94t8cWja0GyWvWaqxGD41GyoSAy4zy1i8mOJ/11jzmymvbbVkKlZXrcsLRymnpel11nrtlRnPK/PCtn7xGOJWX9R0sblp2ZxrnnOvZDL6PusObN2asnXLYvaqW3ZUmqPBTXl3y2xreYeyzgHxR8AAADASb3/wYcPBd9YPjl49g+UGip49hycfjYjKjJ30D4/lihdaswp1vbcVtlUqRRZOuNx6jmpmTm1RNyXKEzmFn33BV88f0PPTy6I77P0nIhj9rqtfN33GdoGa5kqHCNbzjYcks/9d5sRunTmaxbPWT7OlGTJEsa0S/EHAAAAcFI/eO2HDwXfWI6c/QOlhoqttWc8zTFnucBnBcJQWVU7wD61fGJkabG2lqlSKTK3MM2mCsVnz8NaYp94VirdHmNJsRMlWL6O+9TuM9lUSTT3Pj8z9Dq+ZevX87PnqLZ8b1HsQ3FsmFtG55QuYUy7FH8AAAAAJxRLy+VybypHLYEHSwwt07dXsZNNnVPulqkSIZdVa5Ryz4q/NZdqLPWswIpMba8pU4XilstGhiixni2pGPdv6Y8s4nL5+m5ZY5+5N1RG32ctU/vp1uegnCo2I2uVm62K/WnOsSunZAlj2qX4AwAAADihGNTL5d5YYmYgnMlQwbJ1sTPl2eyhqfuXL7t0ttu9qUIlsnWpMmXOLMmlP0SYKnOWXuccQ0X0faJgqb39qdtYu/TOZfR91iyNh17Ht2xdvOXby9n69luxZBbgmku9cgzFHwAAAMAJxcBcLvjG8u57v8gXh2ZFgZIHoiO1xUqNGDx/NnA+do6s/HdLZ7vde1b8HTlwn4vOnKXF59QstbVnxN3E8z5VXsXtrlUgTd3OWKm81NRztNa+82zm59by7eWs9bydSexHz45jka2XYWV7ij8AAACAE4oyLxd8Y1lrIBf2MDRjbKtip0QUT1Mzzm738778GzrH2RqFQ6vF31Q5V/v4p2apLS0Tpzwr/dZcEvFZSbbW7dzk67/P0ucnm1q6dM1ZhWOmys01H+fZxL40ZwlQzk3xBwAAAHBCudybyhcXHeDknIbO47ZFsbPEVJlxy30hNLR84xqmSrDIUcXf0HN3n5rCZ+q6t3i8U+VIzJpas4yb2q/Wnn01VEbfZy1D+/4tWzxfmeJv2tTrKcK5Kf4AAAAATiZm1eRybyprDlDD1vIAdGSPomCuZ7PtIrfyL88Yqym+7j0rb47YXs/uU6SmbJmabVlzvUOezVxc+/b2LMmmbmut/TNMLSm59vYbMvU4I2svn3o2Y0sq38K5Kf4AAAAATiYGLHO5N5bX33gzXxyaNTbzaY+ioMSz2TKRXPpF1ixx8nXf54gZkkOP9z5RxCz1rIhb+8cNU7P91p6BF6Zmp6297089T2vtny2USkNLBt+nZn/sxViZvmYBzDEUfwAAAAAn86uPPn4o+MYSfwtnMVa4tGZoNt+crFniTJWPMdtqT89mQdaeD29qadMtzv849dxuURjl27jPmp4Vcmvtn1Ol216l0rPHuvdrpEVj+/kW+zj7UvwBAAAAnMxbb7/zUPCN5dPPPs8Xh2YNLQ+4xQyrNUSxMDZjZixrmipXInH/9jA2S/OW2EYxY6/GWCEc2aJIyrdxn7Vmxd1Mbb+19/1n+0xNOXtvqpRee/tNmZpJGVmr6DyjeK7z9rhlr2MH21H8AQAAAJxMLvem8sWFBzY5l7HlHKP0adWc89rdskVBNVSU3rLHrJ14zp6Vn2uUK1MFzhbbNd/GfdYsrp5tv7Uf21Qht2bJOPWY1tgf5nr2+lzzMZ/NWAnc8vGW+RR/AAAAACcSRV4u96YCZxFFVR6EjsQyjy0bG0DP2aKIm7rtKF/WmsE15FlpFYn7t4aWir+1zp8YM/2ebb+1busmX/991to/n5Vte5sqO9d83FuK19rax8Gh11Tsj2b79UHxBwAAAHAiMdskl3tjefe9X+SLQ7PGzje15wyhpaaWorwlip4tDA3g37J2cXQTz8lUaRX/bc3HO/UYI2sXnFMzKSO1S5c+OyfiLWueh25qSdHIWiXtWIEfOWKGXewbU/vqmo99TJRpcYxYeiy77f9LL5+NnTNzzdcsx1L8AQAAAJzI+x98+FDwjeWTE8xkgBAD43kQ+pazGCsub1m7nLqJ65267bVLjWelVZRVtcVY9qxYXXt5wqnyKhLbe8nzGdsll5jPSqm1tuWzbbjW7Uzti0fNrhtbRvg+ay7hehP7SFzv7Tless/cz6BcY0be2CzhtY8THEvxBwAAAHAir7/x5kPBNxYDeZzF2AyUI2YILTU1s2jrx/Gs/Fuj1BgqrXKi2FlSbjwzVlbcp6T8i/s4dT+jXBl7Lm+JgnPuDKzbjK98HfG8PFsac2jW5rP7P+TZ41nDVIEfOXJG2Zx9KF5Dc5/TKfFaief7fpsPPY9z5NdcXOfS+zhW2vus0B/FHwAAAMBJxEBvLvemstYMDtja2NKKJWVOC8ZmFu3xOOL4kEuC+0SpsaR4iZJhqLTK1720jJjr2X2IxOOfuh/x/EQ5Oac8mVMUReKx3wq8+8S2jtsaKmRzafislIu/j+uK24kCqXQp1WfLfK51nsSxAv+W2tlqteaclzISz1k8lrnvofG4bs/32LFsSbk29bzFcxbX+awAjv8efzd0v7aYnUsbFH8AAAAAJxGDgLncG8sPXvthvjg0aawsi6wxU21vQ4XRkkH/pcYG+W+J4iNKtKGy6pb7gilf/j5xO3s+tjnl3+1+RTFyK8vi/8+PZU4JNfRc1ibuTy5rnhVmQylZNjOey3z5pdc1ZajkvCW2fwti28/dj26J/Sdye93E/739W96vcm6vkfycPxN/P/U6zvfvdt9uif899nzEfR7aD+mH4g8AAADgJGKgLhd8Y3n3vV/ki0OTps6n9mxWVqtysbD3rJqpWT5rJB7fUc9N3raluZUec8XjXGM7xv2eKhvnln9R5pSUrbEv5OvIKbm+Mc+W+VxrVuFaxpZfXSO3cr1kVmY2Z2nd0ij8rkPxBwAAAHASUeblgm8sJQPbcKSYjRQD3Hm2Svzb3oXZmu5n2xwptuFt1lsuAuYmHksUtFFktFAaRBkX+8iz2Vb3iccf5drS+x/l2LOZczm3JSPn3maUUfH39zPKbjMX49+nisMx8ZwNzQiL67xd/xqvs9vt3N/GLfHva5SLW7iV5LF9lha8cbnYN+Kxrl2Ix3Me1zs2e+9Z7l+7XIfiDwAAAOAkYvnOXPCNxSAfHCsKhRiwb63wiCLhdg66XNDcEvc5/maNQmhrcR+HHsvtMSwpy6bE8xrXG0Vcvs1I/Hv897llH+25X/J2KLG/HfH6uO17sW/n+3Sf275vH7wuxR8AAADACcQAYy73pmLADwDgehR/AAAAACcQv+DP5d5YXn/jzXxxAAAuQPEHAAAAcAKfvHj5UPCN5f0PPswXBwDgAhR/AAAAACfw1tvvPBR8Y4lz/AAAcD2KPwAAAIATyOXeVL748qt8cQAALkDxBwAAANC4KPJyuTcVAACuSfEHAAAA0LhPP/v8odwbSywJCgDANSn+AAAAABr3q48+fij4xhJ/CwDANSn+AAAAABr3+htvPhR8Y/njn/6cLw4AwEUo/gAAAAAa9s03/34o96by93/8M18FAAAXofgDAAAAaNgXX371UO5NBQCA61L8AQAAADTst7/7/UO5N5Z33/tFvjgAABei+AMAAABoWJR5ueAbS5SEAABcl+IPAAAAoGE/eO2HDwXfWP7y17/liwMAcCGKPwAAAIBGff31vx7KvanE3wMAcF2KPwAAAIBGxQy+XO6NJWYGAgBwbYo/AAAAgEZ98uLlQ8E3lvc/+DBfHOjYz977+X9+/dHH357b85cffPjt//77P/6Z/wyAi1H8AQAAADTq3fd+8VDwjSUG/4Fr+Oabf//n//zX//1e/vu1/8l/BsAFKf4AAAAAGpXLval88eVX+eJAp2IZ4Fz8xaw/AFD8AQAAADQoluzL5d5UYgYQcA0xwzcXf3/805/zn11GbI+1cuXtCPRB8QcAAADQoE8/+/yh3BvLW2+/ky8OdCzO55eLv6+//lf+s0uIx523RU3+8Nnn+SYATkXxBwAAANCgX3308UPBN5b4W+A64nx+92XVT97+af6Tyxha9vS2TaIgjcT/n//7WL60bDJwcoo/YFPxq6tPXrz89oT0sUwN7YnzgMSH5Ly0RU782jj+9qq/IAToWRzb4xgfx/p8/M/LHjl/FMB+YhZfLvjGEsdw4BpifCWXVb958TL/2WXEY8/bI4rRElH2ReLzrnEP4OwUf8CmYnDw9kX0B6/9sLl10uP+5EHNuTmj+PAajzl+Dfz6G28+DBbMTTyXUebGdmi50K15fltNy277VOwfZz6/TN7fS7OnOMYOlffx+rxPPCf5fo4lnsfb5eK6bqX/GZ7T1l/zLRVm8Xze3g9K9o/7xGB0XD6u5wz7B8DZxLE1H3un0tL7DLCt+PyVi64rz1IbWvb0lx98mP8M4DIUf8Cm7ou/W1oq/2JgO9+/uTmL2+Buya+FSxNFQczsbO1XcTXPb6tpVX6tt/Q6L5W3eWn2kLf3XonjSLzWWy38W3/NR/l3tDhO15R9U4n9I4piJSDAOkrf74Hr+PVHH1fNbutNLv0iZ/5OClBL8QdsauzLaguDn6FmkLh1t2VWtxjcncr7H3zYzK+Na57fVtOqvK2jDD6rvM1Ls4exY+ueiec4juUtlTx5P2wtR7733Qq/fJ+2StxWK+8FAGcV7xv5+DqWeA8EruNHb/zY7Lb/J2Y65tIv0tL3FIC9Kf6ATU0NTrdw8vmaQeJWxYfbKPzy/d07sW2PngFY8/y2mhaNvc7P+gvL/DhKs4exbX5E4scFrRSArb/mjyr+Yhbe3j8CuSWek1ZniAK0Ln5Ql4+rY4nP/8A1xPfsXHKd9bvXGv7w2ecP2+Mnb/80/xnApSj+gE09G5yO8u/IweKaQeIWxYf9owZ3x3LUQHeoeX5bTYvGBqXOOusvP47S7OHZsfWIxLEnCqYjtf6aP+J4uOcsv6ko/wDKlZyT+8qD/nA1Q+f3O/pHt0eK2Y55exzxuRugJYo/YFNzBqfjnEBHlX81g8Qtie03Vr60kHiOj/giUvP8tprWxPOa7+N9zrjUX34MpdnDnGPrUYlj0RmP6XtkzwGIeA62PLdrSaIUBqDMs89YOUd81gaOkc/vF8t+Xlmc3zAXf7H8J8CVKf6ATc0dnD6q/KsZJG5FzKIo+TXwUYmB37/89W/57m+q5vltNa15NpvojOebyY+hNHuYe2w9Kmc8pu+RPYu/ln4MEvcFgDLxuTkfT8fiBxZwLbGM5X3JFUXgVQ0texpFYG+iyLzliO9ZrYrn/37bWGUEXlH8AZsqGZyO8mrvN+maQeIWxIBAa0t7PsueyxDVPL+tpiVzf4l+tll/+f6XZg8lx9ajckT51/prfq/iL24n3/aR2fO4D9CLkmP5GX9oBVcV36HinHSxPGXM1MulVSSKvd+8eDk4PhKfr/Pf13zWituI483P3vv54My52/2J+xu3s/fn+2eGlj2N+7qVuL3YXvfJM65jG8W/3wra0iLy/jnJj+0+8d9jX6p9TuL2Yn+7f0xDP9qOf4u/y/cr9uPbfcnbYk33tz+2r94ntn+U4vGc1dyv2L5xHXFduXS/Je5P3K+4f2ab0grFH7Cp0sHpKLGGPtxupWaQ+GjxwSPfp7Ok5otJiZrnt9W05JMXLx/u31DONtsn3//S7KH02HpU9i7/Wn/N71H8tbhv1HzRBriqkve0Pd5fgDpRBuTCZE6ixLr/LBXlR/6bJZ+14jv5UPEY9zFuMzJWsEQBsudn/Cl52dNIFFBbGXoO77dF3HbeZnGZOcaek2eJ2xsq6uaK+5yv83Z9txIzP6apRPm1lti34/qmbj/KuLF9Nf9dibjtof3rVnTGf4v/O1QGxt/UPCewBsUfsKklA5B7LglZ8oU650glS/+0mj3Kv5rnt9W0Ir4AlMw2XfJl9Cj5vpdmD0uOrUclCuK9tP6a32NgtrVtEOUvAOXy8XQqZ1tdAa4kvjeNlQdRuAz98Pk2A+u+sLiVS/F5Ml9PiSggc7kU/3tqNt9QIRUly9B931u+X5Etv3vm27rNLoxtF/9//u+RZ98B8nMS//9t5tjtOYn/G/97qgRbOo42tH/G7Y2VmLfky9yndvnZW+GYr/d2H8Zm8cXlYjsMPaa59ymu4/71d3/5sX1+rCSce5uwBcUfsKmawenWi6GjxAeNksKl5Yx9aFpLzfPbaloRH8LzfZtKnAvwLPJ9L80eao6tR2SvAcnWX/PPvvTXavFHIXsWvwC9iM/I+Xg6lbHBeuBY8VrOxVQUKXNnpMXlb8XLrfzLhUtJsTBUpMz9fBq3nWc2xX078vgzdH6/0iK0RDwf+fZuhWneNvd5to3vC8NnfxvGyuSlz0feR+P+3F9//P9jpWL8e94nb5k70zEbet3crq9kGc3YP+6fl6GiMIvbzs9l/O+5Y1dDS8/OeU5hC4o/YFO1g9OfzvxAvFTNIPER4kNcnAsx35ezJgrMJR9M56p5fltNC+I5W1I+z/mg3YJ8v0uzh9pj697Z69xDrb/mt/7SF8vq5ts8OnuVvgA9KVnSP74bAO25L+1uWTJL7r4EGZqFNPcH00NF0dzL3gw9ppLicW1DJcuS+xOPa06hNHR79+XSbRZnXFck/j7uz7Prjm0aly3dN4bKsbGCbkx8t8/XcUtJ4TW0f0XmXv4mtlnexyJzy/Iht+U4nxnav+9n2841tC3OMhZCXxR/wKbWGJzecqZQzSDxEbYe1I0yJ7bJffLfrJ0tz/+2x/3fOy0oGYy6z1lm/uT7XZo9rHFs3Tt7FECtv+a3LP7iC2m+vaWJ7Riv17i/t8SxOpbtzH/7LACUm3se5ciWn6WBZYYKhCWl381Q4VRSKAwVhkuLlKHrmnMftjBUsCzNbcnOKfmxx3N6K/2Wbs/YdvFZu7RcCkPn5iv9vjF0zsjIkgI1z5QrvT9j96W0oM5i2z7bR+O/59dsFKtLnpehMnXJ9oRaij9gU2sNTm9V/tUMEu9tqyXcYtvGdU99oIkPQfFha6visfRXaXPVPL+tpgVLZ51uPcNzLfl+l2YPNcfWeP7uS524rltilvWt5Fkyq3MqWx3H77X+mi/54ltqaSGf79+z12jJ+4HBaIBlSn5osfUKKUC5oQLk2ayvKfH5LJcSt2LimbjdfLk5JdeYoXKmtphZamjG29LM+Zw+9LzWFLq1hp6L0rGVXGZGlu4fQ9c1Z7uGoeItste+NbRcac1rNu8rc16rsDbFH7CpmsHpnBjQfTYgWapmkHhPS5dWnMqcAd4h8YEsBvDz9dUkiogl92VPNfvKHjOd9lJbLsz94H+kfJ9Ls4eaY2vJcxDP99KiNyeOYVu78uu0ZHbIUJZ8qb79Qnns/clgNMAy+Xg6lbO/f0Fv4rNRLhCiEKk1VEzMmUU0VI49m/00ZahILPl+sZZ4DPl+xGO9LbM5lSjHbj+CvGVOyZNvL7J0pt8ahva1OY/j3tB+tXT/GLo/c/eNofuxxutmjqEZtXNeW1OGHg/sTfEHbKpmcHoo8evXNQuimkHiPcWHpXz7SxPbcOkHuXvx3I4N9i7J3A+ER6nZV3oakKktgc4w6y/f59LsoebYuuS1ttYxaOtfw175dVrz2GtnY8ZrOr4w5/eENd5rAK6m9D0eaMdQGRWzmNb4/jNUqjz74dZQobF0NtdNK8Xf0GOrLWumDD3uKHeONFQule5r+fI1+8fQPjqniBzatmu9buYYKsdrv7cOPTewN8UfsKnSL65zEsVV7ZvwTc1A6V7WnO1XO7ibxX0rWYpoKq0XQjX7ytkLhZu1Xs/PvqAeLd/f0uyh5rlY+sU8Zm/l6yrN1jPArvw6beGxxzH8VhLHjwQAKFfyfhufw4F2DC11uNaspaFS5dmPrIYKjdKlILM1ziu3hqHz+235PXNo+9duyxpDj7+0iBwq3Gq2YZSG+frmGCrJ9tqnhgrkNZblHFq2FPam+AM2VTM4PZUoidYo/2oGSvey1kybtUu/mzXLv61LgRo1+8pag+pHq9kG92m9EMj3tzR7qDm21nyJqt0HYjnKLdXcv7O/Tmt+ILK223kAASg35xyqt2z9vgqUGRrsX2PcIuRS5Vk5Ebeb70skzj0WRUskvheUJO7DUJk4Z1bX2oa29bMitEYup+L29xTP522J0nz+uFtKv+fF3+frqPkxdt435hSRQ7NkI1s+l/fy6yoSz+3tNRIFa34dTCWK/ryvzN0WsDbFH7CpmsHpZ1mj/KsZJN5LzWDuLTGAsKX4cFi7BGSk5UKoZl85e6EQ1n4tt1wK5Ptamj3UPB+lXwjvxTE3X19J4nW0pSu/TmuOwWd/7AA9KTmet/x5Cq5maPbUs3KuRC4Tni3JODQzb6vsVdLcDJWaa27rIblo3GpZ0diWsS9NFa1jKR0fK92npsSYUL4/c753Ds24i2JzL/l53Spb7S8wRfEHbKpmcHpuar7w1gwS7yEeW77d0sTgQc2vtuaqLQRuaXUAumZfafUxlSj59fmctFzy5vtamj3UHFvnfAGbUjIgmaP4207NY6/dJwBYR3xmz8foqZQO8gLbic9TebC/pkjJ8nVHsTdlaNnRKFTyDKWliSIjiqM1H+NcQ6XmlsXKUNG45jKfcf3xfI2VfPHvtxmaMUYUxWCeqVY6A3GoqHu2T02J7ZGvb8571NB+Go9zD0PbIBL3Ke/vS3ObObjm/gJzKf6ATdUMTpdkaflXM1C6hzXKlj0Hs+ODTb790my1JGmtmn1lz+dgC/Grw/yY1kir2yXfz9LsoebYGq/TGjWvBcXfdmoe+xoz6AGoFwOD+Rg9ljh2A+3Is6fWLDCGiqdnn922vD9Hy6VXZOmY0Byx3fLtrfHj6rjPQ2VfFLRRPsV7wtjt5MuUFp9Li7oxucCbW0QO7ac1BWSJoVm6EeiF4g/YVM3gdGmWnOOiZqB0a6W/+B3K1oPsWdzn2qVJW50JVrOvnL1QiDI2P6Y1svf+OVe+n6XZQ82xtfYLf81rYevnvOa+nf11WvvDC+UfwPFKjuVbv6cCZYYKjLVm+eTiaU6pMnR/9ipUtpYfV2TL5Ubztqw9X1uMm+TrjER5N+fz+FBpV1p85qKudqnUfN7BuTNBh7bDXueMVPzRO8UfsKmaweklKZ0tVjNIvLWSX/yO5YiB7JIBi7HM+bC7t5p95YjnYS1bzfa7pcVtk+9jafZQc2xV/A2nxX2xxBrvGVH+fdrJgBDAGZW8j9W+nwPr2rLAyLPC5pQqW96fIw2VNbWl1TP59mqOvzHWkc8rF/+7pLjLpV1kbGbgmFzUlc4YvDe0ZObcknloPy3ZFjWG9qXaUhdaovgDNlUzOL00sTzm3A89JV+uc7YWMxjzbZbkrbffyVe5izVmKrY48Fyzr5y5UKjdD59l6yJoiXwfS7OHmmNrzRfVUPNa2Pr5rrlvZ36dhjWOvbfEzOu9vnAD8ErJyhlrzSQC1jFUYKxRtA3N7ppTqgwthznncq0bKr3mFKFLDZVDNc9rLnGj9Cv94XPe16LEKzFU1NV89o/L5uub+5iicMyXrf2+OtfQErpzZtPCWSj+gE3VDE7XJEqvOeVfzSDx1mruW+TI8qz23ISlMzf3UPN8nLVQWGPp1jnZclmWJfL9K80eao6ttV+k8vWVZMmSzCWu+Dq9V3vszYkCMPaXOe+nANQpXWWhtc9PcHVDRVtNmXKTZ2bNLVXy8qCRKM3Obmh7bFloDhWNSw0VZEv2kXwdpd/vhsrkmveUXN6VlGfx3OX7smWRm+XbjvjuQy8Uf8CmaganazOn/KsZJN5avr3SzPkysJUoHfP9KclRsxWn1OwrZy0U1li2dU5aK3rz/SvNHmqOraVfDO/FF9N8fSXZ+gcJNa/TOO7E5bfIXsfjmv1iKvEDgHid1gwIADCt5D221XNiw5UNFRi1RdvQdUbmGJrNtPWSmFuLz6L5MUVqZuA9k4vGmqUgc0EWeTZmla0xAzGXmSVF3ZC8dGlJcTf2nO71vWOrwh5aoPgDNrXVIOTcxGDl1IBrDMjmy8zNlkp/8ZsTj/tIsc3zfSpNa2r2lTMWf0tn+0V5kv9tTvb6YD9Hvm+l2UPNsbWm+IuBxnx9JZk6Hq+h5nW6ZfY8Bmy9DWJW4Z6PB+AqSpZXj2Mx0JahAqOmaBsq7iIlxVNeVjJy5mWCh2bMRbYy9JzWfJfKS3SW3vf4jp6LyEjpd6y8X5QUddnQflo6A3Nou9TcpxJD+1Tp0qnQKsUfsKmawem1MlX+1QyQbql2u8XjOlq+T6VpqQgKNfvKGQfJS351fku81paeZ6ylWX/5vpVmDzXHiKVfVmtngO4xO6Hmdbpl9jwGxLFzSWlfmtjWez4ugN6VvIctfS8HtjU0o6u0BAkxfpFnUd1S8vofmh225Jxy9+L7Xs3lawzNziopQksNlUKls+vu5Zl2kblF7FjpFymZNbh2mTn0mEr3j7hPQ/v7XjPvhorHeC3XiG1Q8rzAFhR/wKZqBqfXTAyCDn1oKPmCnbOlJaXLfWo+uK2lZttGWhtQrnk8rT2WOZbM7Lrtd1Hi5f/2LLfSsAX5vpVmDzXH1iXHh9rSL7L1+f1Czet0y+x9DKh9DymJAhBgHfn4OhXHXWjTUIFRWrRFEXS7jqGia25RdDN0rr/S+xTiu1qUmHHZobGVPeTHEVny3Wauoe1f85116Nx6UeY9u87Y3nm/uk/J8zG0fGxNmZlnD0aWGCpZI1EsPts+Wfx9XF8UenN+UB5/P7R9l5R/sS1jv6mZ7QtrUfwBm6oZnN4i+QNRzSDxlmoH2bf88DtXzbaNtDagUfN4WnsszywtDW4fqpe+7lvYb0O+X6XZw9JtHCnZznE7Nfv+feZ86aq11n1dO0ccA2rPtVqaKHZLv5QD8J3S93WgXWOz9eIz+NRnpfisfD9jMAqaoTJkyWfqoVlZt2JjqgCM+xtlVfzd/WOaehxbGSrNIqVFaIn8PK6xBOTQrL24ndg/7p+LKJBiH7gv1uJ5HNoOcfl4juIy+XqyodltSw0t81kzA/O+9M6P79njitdFvF7uX0Mlz1dc91CJGf8W1zu1z8dl47m6f25rz+8Ja1D8AZsq/RK7R+4HvWsGibdUW/xt+eF3rpLzlAzliIHyKTX7SmuP5Zkls/3yuWaWXEcrs/7y/SrNHmqOrc+Kv/jiEqVRzT6fs9dSrmve5zVz1DGg9r2kNPG6P+qxApxZyY814nzKQNvGSoQoMGI2UHxGuyWKivvCIC53KzjyjLO4/FJRCg3dp1uisLnPUEEV/3bUWMPQMqqRrb4/DhVsS2aAZXF/h7btVOLv72flDZV3t8Q+MvYcxW3nvy8px7Kh5+TZd81ncgE+lLyvDu3XU9thTGyfsZI8EreTbzsXlbcSdqv9Ekoo/oBN1QxOR3EUX2zzv6+R2yB0zSDxlmoHa1sYeO3hMdyr2VdaeyxTlr5m82MsGcC6T1zuaPk+lWYPS5+nnChqYt+u2b+fJQrdJb9MXmLLx1GT/PrYU/xCdY9z/t2nhdcxwJmULJO+149pgHrxOWxuyRN/l1coihLhvoirmU11E2VIFIq5sBjK7fZjNtNen+fHxH3OpUv821ZiPCPfXn5+lopSKM/mG0o8vrHbjH+/3yZxf5/NTIvnPj+mmqJu6DkpLdvGxP4W2yiuc86+Gom/vc2KrBG3Hdul5LUbZV/t7cLaFH/ApmoGp+ONNj60bFn+1QwSb6mH0qyHx3CvZl9p7bFMWfI4ozzK4rW7pGwYuq695ftUmj3UHFv3zp4l0JL9d48cfQyIX41v9V46FgPTAPOVHKP3fF8F1hFFwm0Zxpz496NKtfjOFrc/FPYRn9Nje0dpdyvvbP9HU/vq1q+f23OUs/XtQi3FH7CpmsHp2y+P4g2+5Fewe2VLPZRmPTyGezWFQmuPZczS1+vYANTS1+3Yrxr3ku9Pafaw9LnaO/G62VPN63TLtHIMiOPykkJ+aZR/AM/Fd518/JzK1DmOAAAgKP6ATdUMTuclB5aWCFtlS7WlWd52R6gdgG9loPym5vG09ljGxHn68n2fk7HlRGJgKv/tnBw96y/fn9LsoebYuldi9sLYvrGVmtfplmnpGBC/TN3z/fToIh+gdaXv6QAA8IziD9hU6RfZ+wyVV7WF2JrZUu3jHNp2e6sdgG9poDzUPJ7WHsuQKAPy/Z6TZzN6Spauus+R6+Pn+1KaPdQcW/dIzCo7YkZCzet0y7R4DNirANzzHI8AZ1TyuX/vmfQAAJyT4g/YVM3g9Fh5FbMH8t8ekS3VbLdIzNw6Wu1yckeUBlNqCoUWB/2zpQXAs+dp6ev1yIGtfF9Ks4faY8SWibL32X6xlZrX6ZZp+RgQszLj/TZm2ub7vVae/UAA4MpKVlz45MXLfHEAAHig+AM2VTM4PVb8hSgTaoul2mypZrtFjl4qcenssfu0pqZQaHnQPyx9vqLgeSZKhaWv1aO2W74fpdlD7TFiq8TrZO/lPe/VvE63zFH7cql4b91qG5r1BzCs5HPSkSsiAABwHoo/YFM1g9NTxV+IGSUlX5TXztby7ZXmyEHWpbO8bjm6uBxSMxje+qB//Ho83+c5mXvurqXXf9Ssv3w/SrOHmmPrVnl2zN5Dz6/TPcW2qNmWQzFLBeBR6Y+vjvx8DwDAeSj+gE3VDE7PGUQ+svzbWu2ya3NLmS0sXTbylhaWKs1qBsFbLhSWzsiLy8xVOqh1nyMGuPJ9KM0eao6tW+TI4829Xl+nR4ltsvQ8nTkt/qAD4Ggxgy8fL8dS8tkLAIBrU/wBm6oZnJ5T/IUoLtYamCzJ1krO9zGUo2ZLLS2S7vPpZ5/nqz1cr4VCvM7y/Z2T0tk7S7ffEecGy/ehNHuoObZukTnLvu5h6X4Wafl1erSlx4mcI5eBBWhRyaoILf4wDgCANin+gE3VDE7PLf7CEeXf1qL8yrdZmiNmS9Uu8xmJmZyt6bFQWKOk3SN778f59kuzh5pj61ZpobDv8XXaijXek2xjgO8red8q+W4EAMC1Kf6ATdUMTi/5clu7xGRJthblV77N0hwxW6p2idJWlzEqGZjJaXWwe42Sdo/svR/n2y/NHmqOrVslXrtHz+jq8XXaktqZ6C2UwwAtycfJqXifAgBgLsUfsKmaweklxV/Yq/zbQ22JFtlz9twaM0L2Lnnm6rFQWGP/2iN7F0r59kuzh5pja7zG4vJjqSl3jn799vg6bUm8DvN2K8nS93WAHpX+yG/Pz0IAAJyb4g/YVM3gdM0A4RoF1LPsoeS8H2PZ61x/ay0b2erge2+Fwllm+91SczwolW+7NHvY8tgaS6vmy5TkyP29t9dpqT0GhWuW1X627wFcSclnsfixFgAAzKX4Aza15eD0MyVfppdkD6W/BB5L7baco2bA/ZaWBzVqHl+LhcJZZvvdsuesv3zbpdnD1sfWmpnTUQwdpbfXaal43mLG5pavlZptPGffA7iKkvfao2fUAwBwLoo/YFNbD04/85e//m2VWWhD2UvNIOt9ogjdSsnAxVRaPv9TzfPQWqFQ87o8MnvtH/l2S7OHmudwzrG1dtbfnNvYQk+v0yVu73fxf7d6vdRs46P2C4AWlcyg3uqYDgBAnxR/wKa2HpyeI2bNbVH+7WXNmYtblH9rlX57zuhaomawu7VCoeaxHJm9ZoTm2y3NHvY4ttYsNRyv5ygP91azb7f2Oi01NEM8XjNrHvdrl3Q2cA3wSj5GTuXs71EAAOxL8Qdsao/B6TliQHTtpQ33tOZ9X2u7xgBwLCmXr39p1rpfW+mlUKh5TbaQNUuMMfk2S7OHmudx7muttuSJ48PeenmdLjFV1MZ7SJRutT+uiH0nX3dJzr6NAdZS+j4OAAAlFH/Apkq/1N5n7uD0XDHgWbKkzrPsqWY7DiW2Q80AbJQvNYVAzl4zuWr0UiisWdYekT32lXybpdlDzTGh5Nh6tqKnl9fpEnPf32KWdiyDXVoCRnGYr6s0pbcJ0KuS99d4bwMAgBKKP2BTew1Oz7Vm+be3mgHtscR1Rok3ZzA2lu2Lgd81Zx/ecoYB95rt38rjqz1vWyuJ0mJL+fZKs4e9jq21s/72KGrv1bxO470hLr9ltpqxuvS1HfcpZgrG/Yp9Ki/PGv8Wx/013jfjOgD4TskPseI4DQAAJRR/wKb2GpwutcZ56fYWA7I1A/DPEoOysV1iu98nBibWGPQdS9zmGcQAeb7vc9NK8bfGft9C4rnYUr690uxhz2NryayEoZTeXo2a1+ke2WpbrDEbb+ts9dgBzqjkh3Rb/WgEAIB+Kf6ATe05OF2qtgQ5Qnzxz/fjzIlCcc5swxbUFAotFH9LZwRF4rUSj2HttLpN822VZg/x+PPtzk3psbV21l8kzyTbSs0+tUdKt/1crT/uyF77AEDrSj+TxbnKAQCghOIP2NSeg9NL1MySOEptYdlKokg400BGzcD6liXVXLFMVL5fc7PVgH1Nkb3lrL98W6XZw97H1ppjZWTL5+tezet0jyzZ9s9EMZtvp7Xs9fwDnEEsWZ6Pk2OJz8sAAFBK8Qdsau/B6SWWlg9H2nLpzb3SQhlWoqZQOPqx1szY2nrAfun9imxVSObbKc0ejji2lixLNpStz80Yal6ne2Tptp+y9D1szxx9DARoSckS2lt/DgMAoE+KP2BTRwxOLxH3s7SAOFIUOWcu/854rpKaQuHoQe+SAaacrcuamvu21fkh8+2UZg9HHFtrC6YoDrde2rfmdbpHlm77KXEe1nw7LWWr1ynAWZW8V23xvgEAQP8Uf8CmjhicXiqWnSwp/452xvIvtu/WRdJWSgZpco4s/mpm+0VRs7XS89zkbDHrL99GafZw1LG1dtZfzW3PUfM63SNbPP6lr+89skfZC3A2Jcfts35uBgDgWIo/YFNHDU4vFeXf3DKtBTGgepZz/p3tnH5ZTaFwZPFXM0trr9dgzYylLWYT5dsozR6OOrbW7E+3bFHW3tS8TvdIzbYfUnKeqL1z9mM+wBbiuJiPl1Px4wkAAJZQ/AGbOmpwusbcmXQtqVkucY/EYPzZBy5qCoUji7+aGVpbFjT3asqLKBfW3rfybZRmD0ceW+ccH6ey5fmKal6ne6R222dLlqneK0ce9wBaVfIDmj1WXgAAoE+KP2BTRw5O14gi4dkAcmtKZivulRiQ/vSzz/NdPaVn+8NUjhoALxlcytliJt2UmoJy7WNFvv7S7OHIY2vNbd+y1Xk+a16ne6R22w+J96uWfvxhph/AuE9evHw4bo4lVkQAAIAlFH/ApmoGiLcYIC01tYxmq2K7tTADJLbdXjPG9lBTKBxV/NWUaXvf5yiI832Ym7Vn/eXrL80ejj621rweIms/Zze192vrrLHtx8TxNo67Rx7/48cnPR33AdZW8iO9Xn48B8B3vvzyq28TK97E94JbfvnBh//52Xs/f8h/v/Y///k///V/v5f8N7958fLb64gfVvrxHXBP8Qds6ujB6TWMlX8tu80AOWIAuLfC76amUNi7RAs1r70jlpaKfTbfj5KsOTiWr7s0e6h5ftc4ttbc/i0x62FtNa/TPbLGtn8mXkvxeqgp/ksT7zV7PDaAs8vHz6kc8fkRgHLx+TsXelPl3ZaJ2/v1Rx9/e3+Aa1P8AZuqGRxuaRBxaMnEM4gPoHHfS35dvCQxwByD+D0Wfjc1hcIRAzc193fNEq3EWMk+J2uWlfm6S7OHFo6tNfvYLWv/KnWN+7Rl1tr2c8X2jWPzViXgrfDbYvYmQG9K37sBaEuUaTG+cj9LLxdvLSVmAwLXpfgDNhWDjjEQuyRbnQNqqVz+nU2UclHorDUwHmViDCivPXDfqniseR+dm723UTzX+T6U5KhB/JrjRWStgjXv66XZQ822WuvYGts7X3dp1i7Cal6ne2Stbb9E7DO394Ca2eBx2Tjv1JGPBeCMSpY1j8/ZABwjPjffCr4jZu2tmb3HIoB2KP4ACsRAdwx69vBl/P7DbMy0ygPU94n/fls3fq1yBYDjxHvAbTmiqfeAKPlux38DBwDLlaxsEH8LwH7is27M4jtzyTeUtX9oCZyH4g8AAABgQyXLLptVDbCfWMIzF2a9xLn+4LoUfwAAAAAbiWXUc7k3FTOsAfYVK2HEjL9cnJ05sUwpcF2KPwAAAICNxFL5udybCgDHiVlyZz+/X9zvr7/+V35owIUo/gAAAAA2EgPIudwbS5xfFYB2RIF2Ozd2lIE/euPHD0VbS4n7Z+Y4oPgDAAAA2EiUebngG0sMLAPQvpgZGOdkbakQjOVKY3lpAMUfAAAAwEZ+8NoPHwq+scSsEgDOK2bb3WYI/vqjj3dZMjRKR+8fwD3FHwAAAMAGYom4XO5NxTmZAPoVpeDtHIKRmKFXUwxG4RezDgEyxR8AAADABmJANpd7Y3n9jTfzxQG4kFimM4rByG3W4FjibwDGKP4AAAAANvDJi5cPBd9Y3v/gw3xxAAAopvgDAAAA2MC77/3ioeAbS8zgAACAWoo/AAAAgA3kcm8qX1i2DQCAFSj+AAAAAFb293/886Hcm0qc2wkAAGop/gAAAABW9ulnnz+Ue2N56+138sUBAGARxR8AAADAyn710ccPBd9Y4m8BAGANij8AAACAlcUsvlzwjSVmBwIAwBoUfwAAAAArivP15XJvKnE+QAAAWIPiDwAAAGBFX3z51UO5NxUAAFiL4g8AAABgRb/93e8fyr2xvPveL/LFAQBgMcUfAAAAwIre/+DDh4JvLJ+8eJkvDgAAiyn+AAAAAFb0+htvPhR8Y/njn/6cLw4AAIsp/gAAAABW8vXX/3oo96YSfw8AAGtR/AEAAACs5C9//dtDuTeWH7z2w3xxAACoovgDAAAAWMlvf/f7h4JvLO++94t8cQAAqKL4AwAAAFhJlHm54BtLlIQAALAmxR8AAADASnK5N5UvvvwqXxwAAKoo/gAAAABW8Pd//POh3JvKN9/8O18FAABUUfwBAAAArOCPf/rzQ7k3ltffeDNfHAAAqin+AAAAAFbwq48+fij4xhJ/CwAAa1P8AQAAAKzgrbffeSj4xvLpZ5/niwMAQDXFHwAAAMAKcrk3lS++/CpfHAAAqin+AAAAACpFkZfLvakAAMAWFH8AAAAAlWLpzlzujSWWBAUAgC0o/gAAAAAqvf/Bhw8F31g+efEyXxwAAFah+AMAAACo9Pobbz4UfGP545/+nC8OAACrUPwBAAAAVPjmm38/lHtT+fs//pmvAgAAVqH4AwAAAKjwl7/+7aHcG8sPXvthvjgAAKxG8QcAAABQ4be/+/1DwTeWd9/7Rb44AACsRvEHAAAAUCHKvFzwjSVKQgAA2IriDwAAAKBCLN+ZC76xxLKgAACwFcUfAAAAwEJ//8c/H8q9qXz99b/yVQAAwGoUfwAAAAAL/fFPf34o98by+htv5osDAMCqFH8AAAAAC33y4uVDwTeW9z/4MF8cAABWpfgDAAAAWOjd937xUPCN5be/+32+OAAArErxBwAAALBQLvem8sWXX+WLAwDAqhR/AAAAAAtEkZfLvakAAMDWFH8AAAAAC3z62ecP5d5Y3nr7nXxxAABYneIPAAAAYIFfffTxQ8E3lvhbAADYmuIPAAAAYIHX33jzoeAbyx//9Od8cQAAWJ3iDwAAAKDQN9/8+6Hcm8rf//HPfBUAALA6xR8AAABAoS++/Oqh3JsKAADsQfEHAAAAUOi3v/v9Q7k3lnff+0W+OAAAbELxBwAAAFDo/Q8+fCj4xvLJi5f54gAAsAnFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAdUPwBAAAAAABABxR/AAAAAAAA0AHFHwAAAAAAAHRA8QcAAAAAAAAd+P8D24ih/tx7jAUAAAAASUVORK5CYII=";
  const VOYANT_RVB = { canard: [14, 110, 107], jaune: [201, 154, 0], orange: [200, 101, 27], carmin: [155, 27, 48] };
  function construireNoteClient(ETAT, jsPDF, extra) {
    LANG = "fr";
    extra = extra || {};
    const propre = (t) => String(t == null ? "" : t).replace(/[  ]/g, " ").replace(/[ ]/g, " ");
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const L = 210, G = 30, D = 18, larg = L - G - D, BAS = 252, NUIT = [15, 34, 56];
    const soc = ETAT.societe || {}, parRef = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    const lignes = [...(ETAT.resultats || new Map()).values()];
    let totVigne = 0, campagne = null; const aoc = new Map(), parRefV = new Map((ETAT.parcelles || []).map((x) => [x.ref, x]));
    lignes.forEach((r) => { totVigne += VIGNE_REF(r, parRefV.get(r.ref) || {}); if (r.rpg && r.rpg.campagne) campagne = r.rpg.campagne;
      ((r.appellations || {}).liste || []).forEach((a) => { const e = aoc.get(a.appellation) || { s: 0 }; e.s += a.surface_m2; aoc.set(a.appellation, e); }); });
    const P = ETAT.parcelles || [], cont = P.reduce((n, x) => n + (x.contenance_m2 || 0), 0), vig = P.filter((x) => x.vigne), contV = vig.reduce((n, x) => n + (x.contenance_m2 || 0), 0);
    const nomC = (c) => c ? [c.prenom, c.nom].filter(Boolean).join(" ") : "";
    let y = 0;
    const R = NUIT;
    /* en-tête de la trame courrier (nouveau logo), répété sur chaque page en fin de construction */
    const entete = () => {
      try { doc.addImage("data:image/png;base64," + LOGO_COURRIER, "PNG", (L - 66) / 2, 6, 66, 20.1); } catch (e) { doc.setFont("helvetica", "bold"); doc.setFontSize(16); doc.setTextColor(...NUIT); doc.text("FIDAL NOTAIRES", L / 2, 18, { align: "center" }); }
      doc.setDrawColor(...NUIT); doc.setLineWidth(0.35); doc.line(10, 30, L - 10, 30);
    };
    y = 44;
    /* destinataire */
    doc.setTextColor(0, 0, 0); doc.setFontSize(10.5);
    const dest = [nomC(extra.client) || "À l’attention de la direction", soc.denomination || "", soc.siege || ""].filter(Boolean);
    dest.flatMap((t) => doc.splitTextToSize(propre(t), L - D - 112)).forEach((t) => { doc.text(t, 112, y); y += 5; }); y += 8;
    doc.text(propre("Paris, le " + new Date().toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })), 112, y); y += 10;
    /* références */
    doc.setFontSize(9); doc.setTextColor(90, 90, 90);
    entete();
    const n = extra.notaire || {}, c = extra.collaborateur || {};
    const refs = ["Dossier suivi par", nomC(n) ? "Maître " + nomC(n) + ", " + (n.fonction || "notaire") : "l’étude"];
    if (n.courriel) refs.push(n.courriel); if (n.telephone) refs.push(n.telephone);
    if (nomC(c)) refs.push("avec " + nomC(c) + (c.courriel ? " — " + c.courriel : ""));
    refs.forEach((t) => { doc.splitTextToSize(propre(t), larg).forEach((l) => { doc.text(l, G, y); y += 4.2; }); }); y += 4;
    doc.setTextColor(0, 0, 0); doc.setFont("helvetica", "bold"); doc.setFontSize(10.5);
    doc.splitTextToSize(propre("Objet : note d’information sur le patrimoine viticole de la société " + (soc.denomination || "") + (soc.siren ? " (SIREN " + soc.siren + ")" : "")), larg).forEach((l) => { doc.text(l, G, y); y += 5; });
    y += 4;
    /* envoi 148 : version provisoire tant que le notaire associé du dossier n'a pas validé */
    { const VV = extra.version || {}; doc.setFontSize(10); doc.setFont("helvetica", "bold");
      if (VV.definitive) { doc.setTextColor(...NUIT); doc.text(propre("Version définitive, validée par " + (VV.par || "le notaire associé") + (VV.le ? " le " + new Date(VV.le).toLocaleDateString("fr-FR") : "")), G, y); }
      else { doc.setTextColor(155, 27, 48); doc.text(propre("VERSION PROVISOIRE — non encore validée par le notaire associé en charge du dossier"), G, y); }
      y += 7; doc.setTextColor(0, 0, 0); }
    const para = (t, o = {}) => {
      doc.setFont("helvetica", o.gras ? "bold" : "normal"); doc.setFontSize(o.taille || 10.5); doc.setTextColor(...(o.couleur || [0, 0, 0]));
      const ls = doc.splitTextToSize(propre(t), larg - (o.retrait || 0));
      ls.forEach((l, i) => { if (y > BAS) { doc.addPage(); y = 42; } if (i === 0 && o.puce) doc.text(o.puce, G, y); doc.text(l, G + (o.retrait || 0), y); y += (o.interligne || 5.2); });
      y += o.apres == null ? 2.5 : o.apres;
    };
    para("Madame, Monsieur,", { apres: 3 });
    para("Vous trouverez ci-après une première note d’information sur le patrimoine viticole de la société, établie à partir des données publiques consultées le " + new Date().toLocaleDateString("fr-FR") + ". Elle ne remplace pas l’examen des titres et des pièces, qui seul permettra de confirmer les éléments ci-dessous.");
    para("1. Le patrimoine relevé", { gras: true, couleur: R, apres: 1.5 });
    const ha = (m2) => (m2 / 10000).toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const aocs = [...aoc].sort((a, b) => b[1].s - a[1].s).slice(0, 5).map(([k]) => k);
    [P.length + " parcelle(s) au nom de la société au fichier des propriétaires, pour " + ha(cont) + " ha, dont " + vig.length + " en nature de vigne (" + ha(contV) + " ha).",
      "Surface en vigne (" + LIB_VIGNE_REF() + ") : " + ha(totVigne) + " ha sur les parcelles analysées.",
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
      doc.setPage(i); if (i > 1) entete();
      doc.setFont("helvetica", "italic"); doc.setFontSize(8.5); doc.setTextColor(90, 90, 90);
      doc.text(propre("Note d’information tirée des données publiques, non exhaustive, à confirmer sur pièces."), G, 262);
      doc.text(i + " / " + nb, L - D, 262, { align: "right" });
      doc.setDrawColor(...NUIT); doc.setLineWidth(0.35); doc.line(10, 268, L - 10, 268);
      doc.setFont("helvetica", "normal"); doc.setFontSize(9.5); doc.setTextColor(...NUIT);
      doc.text(propre("3 Place de la Madeleine • 75008 PARIS • Tel : 01 44 51 01 23"), L / 2, 275, { align: "center" });
      doc.text("www.fidal.notaires.fr", L / 2, 280.5, { align: "center" });
    }
    return doc;
  }
  racine.VITIS_NOTE_CLIENT = construireNoteClient;
  racine.VITIS_LOGO = LOGO_FIDAL;
  racine.VITIS_RAPPORT = construire;
  racine.VITIS_PLAN_COMMUNE = dessinerCommune;
})(typeof window !== "undefined" ? window : globalThis);
