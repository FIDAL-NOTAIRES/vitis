/* ---------- baux ruraux (envoi 23) : analyse du texte d'un bail (texte du PDF ou lecture optique) ---------- */
(function (racine) {
  "use strict";
  const norm = (s) => String(s || "").replace(/\s+/g, " ").trim();
  const sa = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  /* nombres en lettres (« quatre vingt dix huit », « mil neuf cent », « deux mille seize », « premier ») */
  const UNITES = { zero: 0, un: 1, une: 1, premier: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
  const VOCAB = /^(zero|une?|premier|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|vingts?|trente|quarante|cinquante|soixante|cents?|mille|mil|millions?)$/;
  function lettres(txt) {
    let mots = sa(txt).replace(/[-‐]/g, " ").replace(/\bet\b/g, " ").split(/\s+/).filter(Boolean);
    let k = mots.length; while (k > 0 && VOCAB.test(mots[k - 1])) k--; mots = mots.slice(k);
    if (!mots.length) return null;
    let total = 0, courant = 0, vu = false;
    for (const m of mots) {
      if (m in UNITES) { const v = UNITES[m]; if (v === 20 && courant % 100 === 4) courant = courant - 4 + 80; else courant += v; vu = true; }
      else if (m === "vingts") { courant = courant - (courant % 100) + (courant % 100) * 20 / 4 * 1; vu = true; }
      else if (m === "cent" || m === "cents") { courant = (courant || 1) * 100; vu = true; }
      else if (m === "mille" || m === "mil") { total += (courant || 1) * 1000; courant = 0; vu = true; }
      else if (m === "million" || m === "millions") { total += (courant || 1) * 1e6; courant = 0; vu = true; }
      else return vu ? total + courant : null;
    }
    return vu ? total + courant : null;
  }
  const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
  /* « 15 décembre 2008 », « 1er mars 2009 », « premier octobre mil neuf cent quatre vingt dix huit », « 08/01/2009 » */
  function date(txt) {
    const t = sa(txt).replace(/1er\b/, "1").replace(/[’']/g, " ");
    let m = /(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(t); if (m) return m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
    m = new RegExp("([a-z0-9 \\-]+?)\\s+(" + MOIS.join("|") + ")\\s+([a-z0-9 \\-]+)").exec(t); if (!m) return null;
    const j = /^\d+$/.test(m[1].trim().split(" ").pop()) ? +m[1].trim().split(" ").pop() : lettres(m[1].trim().split(/\s+/).slice(-2).join(" ")) || lettres(m[1].trim().split(/\s+/).pop());
    const anTxt = m[3].trim(), an = /^\d{4}/.test(anTxt) ? +anTxt.slice(0, 4) : lettres(anTxt.split(/\s+/).slice(0, 7).join(" ").replace(/\s+(pour|et|,).*$/, ""));
    if (!j || !an || an < 1900 || an > 2100 || j > 31) return null;
    return an + "-" + String(MOIS.indexOf(m[2]) + 1).padStart(2, "0") + "-" + String(j).padStart(2, "0");
  }
  const m2 = (h, a, c) => (+h || 0) * 10000 + (+a || 0) * 100 + (+c || 0);
  function surfaceLettres(txt) {   /* « vingt huit ares quarante six centiares » */
    const t = sa(txt); let tot = 0, ok = false;
    const r = /([a-z \-]+?)\s+(hectares?|ares?|centiares?)\b/g; let x;
    while ((x = r.exec(t))) { const v = lettres(x[1].split(/\s+(?:et|,)\s+/).pop()); if (v == null) continue; ok = true; tot += v * (x[2][0] === "h" ? 10000 : x[2][0] === "a" ? 100 : 1); }
    return ok ? tot : null;
  }
  function parcelles(texte) {
    /* segment de désignation : de « DESIGNATION » jusqu'à l'effet relatif / origine de propriété / durée */
    const d = texte.search(/D[ÉE]SIGNATION/i); if (d < 0) return { liste: [], total: null };
    const fin = texte.slice(d + 11).search(/EFFET RELATIF|ORIGINE DE PROPRI|\bDUR[ÉE]E\b|ARTICLE\s*2\b|SERVITUDES|CHARGES ET CONDITIONS/i);
    const seg = texte.slice(d, fin < 0 ? d + 8000 : d + 11 + fin);
    const liste = [], totaux = {}; let commune = null;
    /* une ligne de tableau : « [bruit] SECTION [bruit] NUMÉRO [bruit] lieu-dit [bruit] 00 ha 08 a 07 ca » ; la contenance se lit à droite
       (deux chiffres d'hectares : « 100ha07 » est un « 00 ha » précédé d'un reste de bordure) */
    const brutes = [];
    seg.split(/\n/).forEach((l0) => {
      const l = l0.replace(/(\d)[Oo](?=\d|\s*(?:ha|a|ca)\b)/g, "$10").replace(/[|_\[\]#{}()—–”“’‘"!\;…]/g, " ").replace(/&(?=ca)/g, "").replace(/\s+/g, " ").trim();
      let c = /(?:[Cc]o[mn]{2}une de)\s+([A-ZÉÈ][A-ZÉÈ'\-]+(?:[ \-][A-ZÉÈ][A-ZÉÈ'\-]+)*)/.exec(l0) || /(?:^|\s)[àa]\s+([A-ZÉÈ][A-ZÉÈ'\-]{2,}(?:[ \-][A-ZÉÈ]{2,})*)\s*\((?:GIRONDE|Gironde|\d)/.exec(l0) || /^\W*([A-ZÉÈ][A-ZÉÈ'\-]{3,}(?:[ \-][A-ZÉÈ]{2,})*)\s*\((?:[A-Z][a-zéè\-]{3,}|[A-ZÉÈ\-]{4,}|\d{2,5})\)/.exec(l0);
      if (c) commune = c[1].trim();
      const t = /^Total surface\s*:?\s*(\d{1,3})\s*ha\s*(\d{1,2})\s*a\s*(\d{1,2})\s*ca/i.exec(l); if (t) { totaux[commune || "?"] = m2(t[1], t[2], t[3]); return; }
      const sm = [...l.matchAll(/(\d{1,3})\s*ha\s*(\d{1,2})\s*[aà]\s*(\d{1,2})\s*c?a\b/g)].pop(); if (!sm) return;
      const avant = l.slice(0, sm.index), ha = sm[1].slice(-2);
      const sn = /(?:^|[^A-Za-z])([A-Za-z]{1,4})[\s.,:'\-]*(\d{1,4})\b(.*)$/.exec(avant), sn2 = sn ? null : /^\s*(\d{1,4})\s+(.+)$/.exec(avant);
      if (!sn && !sn2) return;
      const lieu = norm((sn ? sn[3] : sn2[2]).replace(/\b\d+\b/g, " ").replace(/[^A-Za-zÀ-ÿ' \-]/g, " ")).replace(/^[\-' ]+|[\-' ]+$/g, "");
      if (sn && !/[a-zà-ÿ]{3,}/i.test(lieu) && !/^[A-Z]{1,2}$/.test(sn[1].toUpperCase())) return;
      brutes.push({ commune, g: sn ? sn[1].toUpperCase() : null, propre: sn ? /^[A-Z]{1,2}$/.test(sn[1]) : false, numero: String(+(sn ? sn[2] : sn2[1])), lieu_dit: lieu || null, surface_m2: m2(ha, sm[2], sm[3]) });
    });
    /* section : la plus longue fin du groupe de lettres lue proprement ailleurs dans la même commune ; sinon ses deux dernières lettres */
    brutes.forEach((b) => {
      const nb = new Map(); brutes.filter((x) => x.commune === b.commune && x.propre).forEach((x) => nb.set(x.g, (nb.get(x.g) || 0) + 1));
      const rare = (g) => g.length === 2 && (nb.get(g.slice(-1)) || 0) >= 2 * (nb.get(g) || 0) && (nb.get(g.slice(-1)) || 0) >= 3;
      const propres = new Set([...nb.keys()].filter((g) => !rare(g))), dominante = Math.max(0, ...nb.values());
      let sec = null, deduite = false;
      /* « LA 188 », « CA 156 » au milieu de « A » : deux lettres rares dont la dernière est la section courante → la section courante */
      if (b.g && b.propre && b.g.length === 2 && (nb.get(b.g.slice(-1)) || 0) >= 2 * (nb.get(b.g) || 0) && (nb.get(b.g.slice(-1)) || 0) >= 3) { sec = b.g.slice(-1); deduite = true; }
      else if (b.g) { if (b.propre) sec = b.g; else { for (const k of [2, 1]) { const f = b.g.slice(-k); if (b.g.length >= k && propres.has(f)) { sec = f; break; } } if (!sec) sec = b.g.slice(-2); deduite = !b.propre; } }
      /* section isolée dans un bloc dominé par une autre : lecture douteuse, à vérifier */
      const douteuse = sec && (nb.get(sec) || 0) <= 1 && dominante >= 5 && !(nb.get(sec) >= dominante) ? true : undefined;
      liste.push({ commune: b.commune, section: sec, numero: b.numero, lieu_dit: b.lieu_dit, surface_m2: b.surface_m2, section_deduite: (deduite || !b.g) || undefined, douteuse });
    });
    /* section manquante (ligne mal lue) : celle de la ligne suivante de la même commune */
    for (let i = liste.length - 1; i >= 0; i--) if (!liste[i].section) { const n = liste.slice(i + 1).find((p) => p.commune === liste[i].commune && p.section); if (n) liste[i].section = n.section; }
    /* « Section AI n° 213 pour vingt huit ares quarante six centiares, ci … 28 a 46 ca » (sur plusieurs lignes) */
    const segPlat = norm(seg); let w; const rw = /Section\s+([A-Z]{1,2})\s*n[°o]\s*(\d{1,4})\s+pour\s+(.{0,160})/gi;
    while ((w = rw.exec(segPlat))) { const ch = /(\d{1,3})\s*[aà]\s*(\d{1,2})\s*ca/.exec(w[3]); const sl = surfaceLettres(w[3].split(/,|\bci\b/)[0]);
      const avant = segPlat.slice(0, w.index), cm = [...avant.matchAll(/[Cc]o[mn]{2}une de\s+([A-ZÉÈ][A-ZÉÈ'\-]+(?:[ \-][A-ZÉÈ][A-ZÉÈ'\-]+)*)/g)].pop();
      if (!liste.some((p) => p.section === w[1].toUpperCase() && p.numero === w[2])) liste.push({ commune: cm ? cm[1] : commune, section: w[1].toUpperCase(), numero: w[2], lieu_dit: null, surface_m2: sl != null ? sl : ch ? m2(0, ch[1], ch[2]) : null }); }
    /* lieu-dit de l'en-tête « Commune de MARGAUX (Gironde), lieudit Les Doumens » */
    const ld = /lieu-?dit\s+([A-ZÉÈ][^\n,]{2,40})/i.exec(seg); liste.forEach((p) => { if (!p.lieu_dit && ld) p.lieu_dit = norm(ld[1]); });
    return { liste, totaux };
  }
  const CLAUSES_BAIL = [
    ["cession_sous_location", /cession\s+(?:du\s+(?:pr[ée]sent\s+)?bail|de\s+bail)|sous[- ]?lo(?:uer|cation)|L\.?\s*411-35/i],
    ["apport_mise_a_disposition", /L\.?\s*411-3[78]|mise\s+[àa]\s+(?:la\s+)?disposition|apport\s+(?:du\s+(?:droit\s+au\s+)?bail|en\s+soci[ée]t[ée])/i],
    ["preemption_preneur", /droit\s+de\s+pr[ée]emption|L\.?\s*412-\d/i],
    ["reprise", /droit\s+de\s+reprise|reprise\s+(?:pour|par|en\s+vue|sexennale|triennale)|L\.?\s*411-5[78]/i],
    ["duree_renouvellement", /dur[ée]e\s+du\s+bail|consenti\s+(?:et\s+accept[ée]\s+)?pour\s+une\s+dur[ée]e|renouvellement/i],
    ["fermage", /\bfermage\b|prix\s+du\s+bail/i],
    ["plantations", /droits?\s+de\s+(?:re)?plantation|autorisations?\s+de\s+plantation|arrachage/i]];
  function extraitsClauses(T, rayon) {
    const out = [], n = rayon || 800;
    CLAUSES_BAIL.forEach(([clause, motif]) => { const m = motif.exec(T); if (!m) return;
      out.push({ clause, texte: T.slice(Math.max(0, m.index - 150), Math.min(T.length, m.index + n)).replace(/\s+/g, " ").trim() }); });
    return out;
  }
  function analyserBail(texte, fichier) {
    const T = String(texte || "").replace(/[‘“”„«»]/g, " "), plat = norm(T), r = { type: "bail", fichier: fichier || null };
    const ty = /BAIL\s+RURAL\s+[AÀ]\s+LONG\s+TERME|BAIL\s+CESSIBLE|BAIL\s+[AÀ]\s+M[ÉE]TAYAGE|BAIL\s+[AÀ]\s+FERME|BAIL\s+RURAL/i.exec(T);
    r.nature = ty ? norm(ty[0]).toLowerCase().replace(/^bail/, "Bail").replace(/ a /, " à ") : "bail";
    const no = /Ma[iî]tre\s+([A-ZÉ][\wÉÈéèçë'\- ]{2,40}?),\s*Notaire[^\n]{0,120}?\bà\s+([A-ZÉÈ][A-ZÉÈ'\- ]{2,30}?)\b[\s,(]/.exec(plat); if (no) r.notaire = "Me " + norm(no[1]) + ", notaire à " + norm(no[2]);
    const an = /L'AN\s+([A-ZÉÈ \-]{6,60}?)[,.]?\s+(?:\S{1,2}\s+)?(?:LE|Le)\s+([a-zéèûA-ZÉ \-]{3,40}?)\s+(janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre)/i.exec(plat);
    if (an) { const a = lettres(an[1]); const dt = date(an[2] + " " + an[3] + " " + a); if (dt) r.date_acte = dt; }
    /* preneur : société et SIREN */
    const sir = /(?:SIREN|INSEE|R\.?\s*C\.?\s*S\.?|Registre du Commerce)[^.]{0,120}?(?:n[°o]|num[ée]ro)\s*:?\s*[A-Z]?\s*(\d{3})\s?(\d{3})\s?(\d{3})/i.exec(plat);
    if (sir) r.preneur_siren = sir[1] + sir[2] + sir[3];
    const soc = /(?:Soci[ée]t[ée]\s+d[ée]nomm[ée]e\s+|\bLa\s+)((?:SOCI[EÉ]T[EÉ]\s+)?[A-ZÉÈ][A-ZÉÈ'&\-]+(?:,?\s+[A-ZÉÈ][A-ZÉÈ'&\-]*){0,8})\s*,\s*[Ss]oci[ée]t[ée]\s+(?:[Aa]nonyme|[Cc]ivile|[àa] [Rr]esponsabilit|[Pp]ar [Aa]ctions|[Ee]n [Nn]om|SAS|SA\b)/.exec(plat);
    if (soc) r.preneur = norm(soc[1].replace(/,/g, " "));
    /* bailleur : personne nommée avant « LE BAILLEUR », sinon l'en-tête de l'état des lieux (« PAR MESDAMES X ET Y ») */
    const ib = plat.search(/d[ée]nomination\s*:?\s*["«“]?\s*LE BAILLEUR|BAILLEURS?\b/);
    const zone = plat.slice(Math.max(0, plat.search(/ONT COMPARU|BAILLEURS?\b/)), ib > 0 ? ib + 40 : 4000);
    const pb = /(Madame|Monsieur|Mademoiselle)\s+((?:[A-ZÉ][a-zéèëïç\-]+\s+){0,4}[A-ZÉÈ][A-ZÉÈ\-]{2,}(?:\s+[A-ZÉÈ][A-ZÉÈ\-]{2,})?)/.exec(zone);
    if (pb) r.bailleur = pb[1] + " " + norm(pb[2]);
    if (!r.bailleur) { const pm = /PAR\s+(MESDAMES|MESSIEURS|MADAME|MONSIEUR)\s+([A-ZÉÈ][A-ZÉÈ\- ]+?(?:\s+ET\s+[A-ZÉÈ][A-ZÉÈ\-]+)?)\s+[àa]\s+\S{1,3}\s+SOCI/i.exec(plat); if (pm) r.bailleur = pm[1][0] + pm[1].slice(1).toLowerCase() + " " + pm[2]; }
    /* parcelles */
    const P = parcelles(T); r.parcelles = P.liste; r.total_lu_m2 = P.liste.reduce((s, p) => s + (p.surface_m2 || 0), 0);
    /* contrôle par commune : total imprimé au bail / total des lignes lues */
    r.controles = Object.entries(P.totaux).map(([c, imp]) => ({ commune: c, imprime_m2: imp, lu_m2: P.liste.filter((p) => (p.commune || "?") === c).reduce((s, p) => s + (p.surface_m2 || 0), 0) }));
    /* durée et terme */
    const du = /dur[ée]e\s+de\s+([A-Za-zéèÉÈ\- ]+?|\d{1,2})\s+(?:\(\s*\d+\s*\)\s+)?(?:ann[ée]es|ans)\b/i.exec(plat);
    if (du) r.duree_ans = /^\d+$/.test(du[1]) ? +du[1] : lettres(du[1].replace(/\b(entieres?|consecutives?)\b/gi, ""));
    const ef = /(?:prenant effet|ont commenc[ée] [àa] courir|commencera [àa] courir|à compter du|a pris effet)\s+(?:le\s+)?(.{4,70}?)\s*,?\s+pour\s+(?:finir|se terminer|expirer)\s+le\s+(.{4,70}?)[,.;]/i.exec(plat);
    if (ef) { r.effet = date(ef[1]); r.fin = date(ef[2]); }
    if (r.effet && !r.fin && r.duree_ans) { const d0 = new Date(r.effet); d0.setFullYear(d0.getFullYear() + r.duree_ans); d0.setDate(d0.getDate() - 1); r.fin = d0.toISOString().slice(0, 10); }
    r.renouvellement = /tacite reconduction[^.]{0,200}?(?:ann[ée]e|chaque ann[ée]e)|d'ann[ée]e en ann[ée]e/i.test(plat) ? "tacite reconduction d'année en année (article L416-3)"
      : /p[ée]riodes?\s+de\s+neuf\s+ans|renouvel\w+\s+pour\s+neuf/i.test(plat) ? "par périodes de neuf ans, sauf congé" : /tacite reconduction/i.test(plat) ? "tacite reconduction" : null;
    r.reprise_exclue = /sans\s+(?:possibilit[ée]\s+de\s+)?reprise|aucune\s+des\s+reprises/i.test(plat);
    /* fermage */
    const fa = /fermage annuel\s+(?:de|actuel est [ée]valu[ée] [àa]\s*:?)\s*([A-ZÉÈ \-]{3,80}?)\s*(EUROS?|FRANCS?)\s*\(\s*([\d .]+(?:,\d{2})?)\s*(?:EUR|€|Frs?|F)\b/i.exec(plat)
      || /fermage[^.]{0,60}?[ée]valu[ée][^.]{0,10}?[àa]\s*:?\s*([A-ZÉÈ \-]{3,80}?)\s*(EUROS?|FRANCS?)\s*\(\s*([\d .]+(?:,\d{2})?)\s*(?:EUR|€|Frs?|F)\b/i.exec(plat);
    if (fa) { const v = lettres(fa[1]); const ch = parseFloat(fa[3].replace(/[ .]/g, "").replace(",", ".")); r.fermage_montant = v != null && v > 0 ? v : ch; r.fermage_devise = /^F/i.test(fa[2]) ? "francs" : "euros"; }
    const hlL = /([A-ZÉÈ][A-ZÉÈ \-]{2,40}?)\s+HECTOLITRES?(\s+ET\s+DEMI)?\s+(?:de vin[^,]{0,40}?\s+)?(?:[àa]\s+l'h\w+|par h\w+)/i.exec(plat);
    const hlC = /(\d{1,2}(?:[,.]\d{1,2})?)\s*(?:hl|h1|hectolitres?)\b[^.]{0,60}?(?:par hectare|[àa] l'hectare|\/\s*ha)/i.exec(plat);
    if (hlL && lettres(hlL[1]) != null) r.fermage_hl_ha = lettres(hlL[1]) + (hlL[2] ? 0.5 : 0); else if (hlC) r.fermage_hl_ha = parseFloat(hlC[1].replace(",", "."));
    const ap = /hectolitres? de vin\s+(?:AOC\s+|A\.O\.C\.\s+)?([A-ZÉÈ][A-ZÉÈ\-]+)/i.exec(plat); if (ap) r.fermage_appellation = ap[1];
    const bt = /(?:livraison[^.]{0,80}?)\(?\s*(\d{1,4})\s*\)?\s*bouteilles/i.exec(plat); if (bt) r.fermage_bouteilles = +bt[1];
    r.franchise = /aucun\s+ferm[ae]ge\s+ne\s+sera\s+vers[ée]/i.test(plat);
    r.prix_arrete = /arr[êe]t[ée]s?\s+pr[ée]fectora/i.test(plat) && /hectolitre/i.test(plat);
    /* clauses */
    const cl = [];
    if (/n'est pas assujetti au statut du fermage|non soumis au statut du fermage/i.test(plat)) cl.push({ cle: "hors_statut", texte: "statut du fermage écarté (surface sous le seuil préfectoral)", alerte: true });
    if (/incessible|ne pourra c[ée]der|cession[^.]{0,40}interdite/i.test(plat)) cl.push({ cle: "cession", texte: "cession du bail interdite" });
    if (/sous-location est interdite|ne pourra[^.]{0,30}sous-louer|sous-loca\w*[^.]{0,20}interdite/i.test(plat)) cl.push({ cle: "sous_location", texte: "sous-location interdite" });
    if (/pacte de pr[ée]f[ée]rence/i.test(plat)) cl.push({ cle: "preference", texte: "pacte de préférence au profit du preneur" });
    if (/L\.?\s*411-37|mettre [àa] la disposition de celle-ci/i.test(plat)) cl.push({ cle: "mise_dispo", texte: "mise à disposition d'une société possible (article L411-37), sur avis au bailleur" });
    if (/apport[^.]{0,60}(?:soci[ée]t[ée]|groupement)[^.]{0,80}agr[ée]ment/i.test(plat)) cl.push({ cle: "apport", texte: "apport du bail en société soumis à l'agrément du bailleur" });
    if (/droits de plantation[^.]{0,200}?(?:bailleur|propri[ée]taire)/i.test(plat)) cl.push({ cle: "plantation", texte: "droits de plantation dévolus au bailleur en fin de bail" });
    if (r.reprise_exclue) cl.push({ cle: "reprise", texte: "reprise exclue pendant la durée du bail" });
    r.clauses = cl;
    /* envoi 94 (07/12/2026) : passages des clauses à faire lire par Claude (chaîne de MARTEAU). Ils ne vivent que dans la
       mémoire de la page : propriété NON ÉNUMÉRABLE, donc jamais enregistrée avec la lecture ni envoyée sans geste. */
    try { Object.defineProperty(r, "_extraits", { value: extraitsClauses(T), enumerable: false, writable: true }); } catch (e) {}
    const pu = /Publi[ée]e?\s+(?:et enregistr[ée]e?\s+)?le\s+(\d{2}\/\d{2}\/\d{4})|publi[ée]e?\s+au\s+(?:premier\s+)?bureau des hypoth[èe]ques/i.exec(plat); if (pu) r.publie = pu[1] ? date(pu[1]) : true;
    return r;
  }
  racine.VITIS_BAIL = { analyserBail, lettres, date, extraitsClauses };
})(typeof window !== "undefined" ? window : globalThis);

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
   Envoi 23 (01/12/2026) : baux ruraux, texte du PDF ou lecture optique jusqu'à « DONT ACTE » (calé sur le bail
   Poupinel du 23/10/1998 et le bail Rousselier-Coumes du 15/12/2008, Château Lascombes).
   Exporté : window.VITIS_PIECES = { lire(pdfjs, données, options) → { type, ... } } ; options.progression(texte), options.nom. */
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

  /* ---------- baux ruraux (envoi 23) : texte du PDF, ou lecture optique page par page jusqu'à la fin de l'acte ---------- */
  const estBail = (t) => /\bBAIL\b/i.test(t) && /PRENEUR|BAILLEUR|FERMAGE|RURAL/i.test(t);
  async function lireBailTexte(pdfjs, doc, nom) {
    let texte = "";
    for (let n = 1; n <= Math.min(doc.numPages, 60); n++) { const L = lignes(await motsDePage(pdfjs, await doc.getPage(n))); texte += L.map((l) => l.texte).join("\n") + "\n";
      if (/DONT ACTE/i.test(texte)) break; }
    const r = racine.VITIS_BAIL.analyserBail(texte, nom); r.lecture = "texte"; r.pages = doc.numPages; return r;
  }
  /* image pour la lecture d'un acte : noir et blanc, longs traits (bordures de tableau) effacés */
  function imageSansTraits(im) {
    const { W, H } = im, n = noirSansTraits(im);
    const c = document.createElement("canvas"); c.width = W; c.height = H; const cx = c.getContext("2d"), dt = cx.createImageData(W, H), p = dt.data;
    for (let i = 0, j = 0; i < n.length; i++, j += 4) { const v = n[i] ? 0 : 255; p[j] = p[j + 1] = p[j + 2] = v; p[j + 3] = 255; }
    cx.putImageData(dt, 0, 0); return c;
  }
  function noirSansTraits(im) {
    const { W, H } = im, n = new Uint8Array(im.noir), V = Math.round(H * 0.02), Hz = Math.round(W * 0.06);
    for (let x = 0; x < W; x++) { let d = -1; for (let y = 0; y <= H; y++) { const k = y < H && n[y * W + x]; if (k && d < 0) d = y; if (!k && d >= 0) { if (y - d >= V) for (let z = d; z < y; z++) n[z * W + x] = 0; d = -1; } } }
    for (let y = 0; y < H; y++) { let d = -1; for (let x = 0; x <= W; x++) { const k = x < W && n[y * W + x]; if (k && d < 0) d = x; if (!k && d >= 0) { if (x - d >= Hz) for (let z = d; z < x; z++) n[y * W + z] = 0; d = -1; } } }
    return n;
  }
  async function lireBailScan(doc, w, texte1, opts, nom) {
    const dire = (t) => { if (opts && opts.progression) opts.progression(t); };
    let texte = texte1 + "\n", n = 1;
    const max = Math.min(doc.numPages, 40);
    while (!/DONT ACTE/i.test(texte) && n < max) { n++;
      dire("Lecture optique du bail : page " + n + " (jusqu’à la fin de l’acte, au plus " + max + " pages)…");
      const im = await imagePage(await doc.getPage(n)); const r = await w.recognize(imageSansTraits(im)); texte += r.data.text + "\n"; }
    let r = racine.VITIS_BAIL.analyserBail(texte, nom);
    /* bailleurs non nommés dans l'acte (copie anonymisée) : la page suivant la fin de l'acte (état des lieux, procuration) les nomme souvent */
    if (!r.bailleur && n < doc.numPages) { n++; dire("Lecture optique de la page " + n + " (annexe)…");
      const im = await imagePage(await doc.getPage(n)); texte += (await w.recognize(imageSansTraits(im))).data.text + "\n"; r = racine.VITIS_BAIL.analyserBail(texte, nom); } r.lecture = "optique"; r.pages = doc.numPages; r.pages_lues = n; r.fin_acte = /DONT ACTE/i.test(texte); r.texte_lu = texte; return r;
  }
  /* ---------- envoi 25 (01/12/2026) : arrêté préfectoral fixant le prix annuel des vins (fermages viticoles, Gironde) ----------
     PDF scanné (DDTM de la Gironde) : tableaux « APPELLATIONS | TONNEAU 900 L | HECTOLITRE » par section (vins blancs liquoreux,
     vins blancs secs, vins rouges et rosés). Contrôle de lecture : prix de l'hectolitre = tonneau ÷ 9, arrondi aux 50 centimes
     (arrêté-cadre du 8 décembre 2021, art. 7 A). L'arrêté modificatif ne porte que sur les rubriques qu'il cite (frais de mise en bouteille). */
  const nombreFr = (t) => { const v = parseFloat(String(t).replace(/[\s\u00a0.]/g, "").replace(",", ".")); return isFinite(v) ? v : null; };
  function analyserPrixVins(texte, entete) {
    const r = { type: "prix_vins", modificatif: /modificati/i.test(entete + " " + texte.slice(0, 1500)), date_arrete: null, campagne: null, recolte: null, prix: [], bouteille_ht: null, douteux: 0 };
    let m = /Arr[êe]t[ée] du (\d{1,2}(?:er)?) ([a-zéû]+) (\d{4})/i.exec(entete);
    const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
    if (m) { const i = MOIS.indexOf(m[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")); if (i >= 0) r.date_arrete = m[3] + "-" + String(i + 1).padStart(2, "0") + "-" + String(parseInt(m[1], 10)).padStart(2, "0"); }
    else if ((m = /du (\d{2})(\d{2})(\d{4})/.exec(entete))) r.date_arrete = m[3] + "-" + m[2] + "-" + m[1];
    if ((m = /campagne\s*(\d{4})\s*[-–]\s*(\d{4})/i.exec(entete + " " + texte))) r.campagne = m[1] + "-" + m[2];
    if ((m = /R[ée]colte\s*(\d{4})/i.exec(texte))) r.recolte = +m[1];
    if ((m = /mise en bouteille\s*:?\s*(\d+[,.]\d+)\s*€?\s*H\.?\s*T/i.exec(texte))) r.bouteille_ht = nombreFr(m[1]);
    let couleur = null, sorte = null;
    texte.split(/\n/).forEach((l) => {
      const t = norm(l.replace(/[|‘’“”„«»_]/g, " "));
      if (/VINS\s+BLANCS/i.test(t)) { couleur = "blanc"; sorte = null; return; }
      if (/VINS\s+ROUGES/i.test(t)) { couleur = "rouge"; sorte = null; return; }
      if (/^LIQUOREUX/i.test(t)) { sorte = "liquoreux"; return; }
      if (/^SECS?\b/i.test(t)) { sorte = "sec"; return; }
      const x = /^[^A-Za-zÀ-ÿ0-9]*([A-Za-zÀ-ÿ1][A-Za-zÀ-ÿ0-9 '’.\-]*?[A-Za-zÀ-ÿ])\s+(\d{1,2}[\s\u00a0.]?\d{3}[,.]\d{2}|\d{3}[,.]\d{2})\s+[^\d]{0,3}(\d{1,4}[,.]\d{2})\b/.exec(t);
      if (!x || !couleur) return;
      const nom = norm(x[1]).toUpperCase(); if (/APPELLATION|TONNEAU|HECTOLITRE|CAT[ÉE]GORIE/.test(nom)) return;
      const tonneau = nombreFr(x[2]), hl = nombreFr(x[3]), calc = tonneau != null ? Math.round(tonneau / 9 * 2) / 2 : null;
      const sur = calc != null && hl != null && Math.abs(calc - hl) <= 0.5;
      if (!sur) r.douteux++;
      r.prix.push({ couleur, sorte: couleur === "blanc" ? sorte : null, appellation: nom, tonneau, hl: sur ? hl : (calc != null ? calc : hl), hl_lu: hl, douteux: !sur });
    });
    return r;
  }
  /* lignes de tableau : bandes entre deux traits horizontaux (plus du tiers de la largeur), découpées par les traits verticaux ;
     les trois dernières cases d'une ligne = appellation, tonneau, hectolitre */
  /* scan légèrement de travers (0,2 à 0,4 degré sur l'arrêté de 2025) : les traits du tableau ne tiennent plus sur une rangée de pixels.
     On cherche l'inclinaison qui concentre le mieux l'encre par rangées, puis on redresse la page. */
  function projection(noir, W, H, t) {
    const rows = new Float64Array(Math.ceil(H / 2) + Math.ceil(W * Math.abs(t) / 2) + 4), dec = t < 0 ? Math.ceil(W * -t / 2) + 2 : 2;
    for (let y = 0; y < H; y += 2) for (let x = 0, o = y * W; x < W; x += 2) if (noir[o + x]) rows[Math.round((y - x * t) / 2) + dec]++;
    let sc = 0; for (let i = 0; i < rows.length; i++) sc += rows[i] * rows[i]; return sc;
  }
  function redresser(im) {
    let best = 0, sc0 = projection(im.noir, im.W, im.H, 0), sc = sc0;
    for (let a = -1.5; a <= 1.51; a += 0.1) { if (Math.abs(a) < 0.05) continue; const v = projection(im.noir, im.W, im.H, Math.tan(a * Math.PI / 180)); if (v > sc) { sc = v; best = a; } }
    if (!best) return im;
    let choix = im, scChoix = sc0;
    [best, -best].forEach((a) => {
      const c = document.createElement("canvas"); c.width = im.W; c.height = im.H; const cx = c.getContext("2d", { willReadFrequently: true });
      cx.fillStyle = "#fff"; cx.fillRect(0, 0, im.W, im.H); cx.translate(im.W / 2, im.H / 2); cx.rotate(a * Math.PI / 180); cx.drawImage(im.cv, -im.W / 2, -im.H / 2);
      const px = cx.getImageData(0, 0, im.W, im.H).data, noir = new Uint8Array(im.W * im.H);
      for (let i = 0, j = 0; j < noir.length; i += 4, j++) noir[j] = (px[i] * 0.299 + px[i + 1] * 0.587 + px[i + 2] * 0.114) < 128 ? 1 : 0;
      const v = projection(noir, im.W, im.H, 0); if (v > scChoix) { scChoix = v; choix = { cv: c, W: im.W, H: im.H, noir, angle: a }; } });
    return choix;
  }
  /* colonnes du tableau : traits verticaux de la page (tronçons verticaux d'au moins 20 pixels, cumulés sur toute la hauteur) ;
     on garde les quatre plus marqués : bord gauche, deux séparateurs, bord droit */
  function colonnesTableau(im) {
    const { W, H, noir } = im, col = new Float64Array(W);
    for (let x = 0; x < W; x++) { let d = -1; for (let y = 0; y <= H; y++) { const k = y < H && noir[y * W + x]; if (k && d < 0) d = y; if (!k && d >= 0) { if (y - d >= 20) col[x] += y - d; d = -1; } } }
    const lisse = new Float64Array(W); for (let x = 0; x < W; x++) for (let k = -2; k <= 2; k++) if (x + k >= 0 && x + k < W) lisse[x] += col[x + k];
    const pics = []; for (let x = 1; x < W - 1; x++) if (lisse[x] > 100 && lisse[x] >= lisse[x - 1] && lisse[x] > lisse[x + 1]) pics.push({ x, v: lisse[x] });
    const fus = []; pics.forEach((p) => { const d = fus[fus.length - 1]; if (d && p.x - d.x < 22) { if (p.v > d.v) { d.x = p.x; d.v = p.v; } } else fus.push({ ...p }); });
    /* quatre traits espacés d'au moins un dixième de page (le cadre « VINS BLANCS » double parfois le bord gauche), les plus marqués */
    const cand = fus.sort((a, b) => b.v - a.v).slice(0, 8).sort((a, b) => a.x - b.x); let mieux = null, vm = -1;
    for (let a = 0; a < cand.length; a++) for (let b = a + 1; b < cand.length; b++) for (let c = b + 1; c < cand.length; c++) for (let d = c + 1; d < cand.length; d++) {
      const q = [cand[a], cand[b], cand[c], cand[d]]; if (q.some((p, i) => i && p.x - q[i - 1].x < W * 0.1) || q[3].x - q[0].x < W * 0.4) continue;
      const v = q.reduce((t, p) => t + p.v, 0); if (v > vm) { vm = v; mieux = q.map((p) => p.x); } }
    return mieux;
  }
  /* case lue sur l'image en niveaux de gris (traits du tableau effacés), agrandie deux fois et demie : les chiffres fins du scan passent mieux */
  async function lireCaseGris(w, im, net, x0, y0, x1, y1) {
    x0 = Math.max(0, Math.round(x0)); y0 = Math.max(0, Math.round(y0)); x1 = Math.min(im.W, Math.round(x1)); y1 = Math.min(im.H, Math.round(y1));
    if (x1 - x0 < 6 || y1 - y0 < 6 || encre(net, x0, y0, x1, y1) * (x1 - x0) * (y1 - y0) < 15) return "";
    const g = im.cv.getContext("2d", { willReadFrequently: true }).getImageData(x0, y0, x1 - x0, y1 - y0), p = g.data;
    const hh = y1 - y0, ww = x1 - x0, blanc = (x, y) => { const o = (y * ww + x) * 4; p[o] = p[o + 1] = p[o + 2] = 255; };
    for (let y = 0; y < hh; y++) for (let x = 0; x < ww; x++) { const k = (y + y0) * im.W + x + x0; if (im.noir[k] && !net.noir[k]) blanc(x, y); }
    /* restes de traits : colonne noire sur plus des deux tiers de la hauteur, rangée noire sur plus de la moitié de la largeur */
    for (let x = 0; x < ww; x++) { let n = 0; for (let y = 0; y < hh; y++) n += im.noir[(y + y0) * im.W + x + x0]; if (n > hh * 0.66) for (let y = 0; y < hh; y++) blanc(x, y); }
    for (let y = 0; y < hh; y++) { let n = 0; for (let x = 0; x < ww; x++) n += im.noir[(y + y0) * im.W + x + x0]; if (n > ww * 0.5) for (let x = 0; x < ww; x++) blanc(x, y); }
    const t = document.createElement("canvas"); t.width = x1 - x0; t.height = y1 - y0; t.getContext("2d").putImageData(g, 0, 0);
    const Z = 2.5, m = 20, c = document.createElement("canvas"); c.width = Math.round(t.width * Z) + 2 * m; c.height = Math.round(t.height * Z) + 2 * m;
    const cx = c.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, c.width, c.height); cx.imageSmoothingEnabled = true; cx.drawImage(t, m, m, t.width * Z, t.height * Z);
    return norm((await w.recognize(c)).data.text);
  }
  const montantCase = (t) => { let c = String(t || "").replace(/[^\d,]/g, ""); if (!c) return null;
    if (!c.includes(",") && c.length >= 3) c = c.slice(0, -2) + "," + c.slice(-2); return nombreFr(c); };
  /* intitulés des tableaux de l'arrêté (Gironde, campagne 2024-2025) : sert à corriger les fautes de lecture des noms ; un nom inconnu
     n'est gardé que si son prix au tonneau et son prix à l'hectolitre concordent (appellation nouvelle d'une autre année) */
  const PRIX_NOMS = ["BORDEAUX SUPERIEURS", "COTES DE BORDEAUX SAINT MACAIRE", "1ERE COTES DE BORDEAUX", "GRAVES SUPERIEURS", "CADILLAC", "CERONS", "LOUPIAC",
    "SAINTE CROIX DU MONT", "BARSAC", "SAUTERNES", "BORDEAUX", "COTES DE BOURG", "COTES DE BORDEAUX", "ENTRE DEUX MERS", "ENTRE DEUX MERS HAUT BENAUGE",
    "GRAVES DE VAYRES", "GRAVES", "PESSAC LEOGNAN", "VINS SANS INDICATION GEOGRAPHIQUE", "IGP VIN DE PAYS ATLANTIQUE", "BORDEAUX ROSE", "CLAIRET",
    "BORDEAUX SUPERIEUR", "MEDOC", "HAUT MEDOC", "LISTRAC", "MOULIS", "SAINT ESTEPHE", "MARGAUX", "SAINT JULIEN", "PAUILLAC", "LUSSAC", "PUISSEGUIN",
    "MONTAGNE", "SAINT GEORGES", "SAINT EMILION", "LALANDE DE POMEROL", "POMEROL", "FRONSAC", "CANON FRONSAC"];
  function nettoyerPrix(prix) {
    const compact = (t) => majSansAccent(t).replace(/[^A-Z0-9]/g, "");
    const garde = [];
    prix.forEach((x) => {
      const c = compact(x.appellation); let nom = null, dm = 99, d2 = 99;
      PRIX_NOMS.forEach((k) => { const d = distance(c, k.replace(/ /g, "")); if (d < dm) { d2 = dm; dm = d; nom = k; } else if (d < d2) d2 = d; });
      /* nom suivi de bruit (« CANON FRONSAC LS EE ») : le plus long intitulé connu qui l'ouvre */
      const debut = PRIX_NOMS.filter((k) => k.length >= 5 && c.startsWith(k.replace(/ /g, ""))).sort((a, b) => b.length - a.length)[0];
      if (dm <= Math.max(1, Math.floor(c.length / 4)) || (dm <= 2 && c.length >= 5 && d2 - dm >= 2)) x.appellation = nom;
      else if (debut) x.appellation = debut;
      else if (x.douteux || c.length < 4) return;
      if (!(x.hl >= 10)) return;
      const i = garde.findIndex((y) => y.couleur === x.couleur && y.sorte === x.sorte && y.appellation === x.appellation);
      if (i < 0) garde.push(x); else if (garde[i].douteux && !x.douteux) garde[i] = x;
    });
    return garde;
  }
  async function lirePrixVins(doc, opts, entete) {
    const dire = (t) => { if (opts && opts.progression) opts.progression(t); };
    dire("Lecture optique de l’arrêté du prix des vins : chargement…");
    await chargerTesseract();
    const T = racine.Tesseract, cree = () => T.createWorker("fra", 1, OCR_CHEMINS);
    const [page, mot, nombre, nombre2] = await Promise.all([cree(), cree(), cree(), cree()]);
    try {
      await mot.setParameters({ tessedit_pageseg_mode: "7" });
      await nombre.setParameters({ tessedit_pageseg_mode: "7", tessedit_char_whitelist: "0123456789, " });
      await nombre2.setParameters({ tessedit_char_whitelist: "0123456789, " });
      let texte = ""; const prix = []; let couleur = null, sorte = null;
      for (let n = 1; n <= Math.min(doc.numPages, 8); n++) {
        dire("Lecture optique de l’arrêté du prix des vins : page " + n + " sur " + doc.numPages + "…");
        const im = redresser(await imagePage(await doc.getPage(n)));
        const net = { W: im.W, H: im.H, noir: noirSansTraits(im) };
        const r = await page.recognize(imageSansTraits(im), {}, { text: true, tsv: true }); texte += r.data.text + "\n";
        /* intitulés de section, avec leur hauteur sur la page */
        const reperes = [];
        String(r.data.tsv || "").split("\n").forEach((l) => { const c = l.split("\t"); if (c.length < 12) return; const mt = majSansAccent(c[11]), y = +c[7];
          if (/BLANCS/.test(mt)) reperes.push({ y, couleur: "blanc", sorte: null }); else if (/ROUGES/.test(mt)) reperes.push({ y, couleur: "rouge", sorte: null });
          else if (/LIQUOREUX/.test(mt)) reperes.push({ y, sorte: "liquoreux" }); else if (/^\W*S?ECS\W*$/.test(mt) && mt.length <= 6) reperes.push({ y, sorte: "sec" }); });
        reperes.sort((a, b) => a.y - b.y);
        const C = colonnesTableau(im); if (!C) continue;
        /* lignes : mots lus dans la colonne des appellations, regroupés par ligne de la lecture pleine page */
        const parLigne = new Map();
        String(r.data.tsv || "").split("\n").forEach((l) => { const c = l.split("\t"); if (c.length < 12 || c[0] !== "5" || !/[A-Za-zÀ-ÿ]/.test(c[11])) return;
          const x = +c[6], y = +c[7], w = +c[8], h = +c[9]; if (x + w / 2 < C[0] || x + w / 2 > C[1] || h > 80) return;
          const k = c[2] + "|" + c[3] + "|" + c[4], e = parLigne.get(k) || { y0: 1e9, y1: 0 }; e.y0 = Math.min(e.y0, y); e.y1 = Math.max(e.y1, y + h); parLigne.set(k, e); });
        /* rangées : traits horizontaux sur plus de la moitié de la largeur du tableau ; une bande deux fois trop haute (trait manquant) est coupée en deux */
        const hs = []; for (let y = 0; y < im.H; y++) { let c = 0; for (let x = C[0], o = y * im.W; x <= C[3]; x++) c += im.noir[o + x]; if (c > (C[3] - C[0]) * 0.5) hs.push(y); }
        const Hl = regrouper(hs), brutes = []; for (let i = 0; i + 1 < Hl.length; i++) { const h = Hl[i + 1] - Hl[i]; if (h >= 22 && h <= 160) brutes.push({ y0: Hl[i] + 2, y1: Hl[i + 1] - 2 }); }
        const hm = brutes.map((b) => b.y1 - b.y0).sort((a, b) => a - b)[Math.floor(brutes.length / 3)] || 40, bandes = [];
        brutes.forEach((b) => { const k = Math.max(1, Math.round((b.y1 - b.y0) / hm)); for (let j = 0; j < k; j++) bandes.push({ y0: b.y0 + (b.y1 - b.y0) * j / k, y1: b.y0 + (b.y1 - b.y0) * (j + 1) / k }); });
        /* rangées que la lecture pleine page voit mais qu'aucun trait ne délimite */
        [...parLigne.values()].forEach((t) => { if (!bandes.some((b) => t.y0 + 4 >= b.y0 && t.y1 - 4 <= b.y1)) bandes.push({ y0: t.y0 - 9, y1: t.y1 + 9 }); });
        bandes.sort((a, b) => a.y0 - b.y0);
        for (let k = 0; k < bandes.length; k++) {
          const b = bandes[k], y0 = Math.max(0, b.y0), y1 = Math.min(im.H, b.y1);
          dire("Lecture optique de l’arrêté du prix des vins : page " + n + ", ligne " + (k + 1) + " sur " + bandes.length + "…");
          reperes.filter((x) => x.y < b.y0).forEach((x) => { if (x.couleur) { couleur = x.couleur; sorte = null; } if (x.sorte) sorte = x.sorte; });
          reperes.splice(0, reperes.filter((x) => x.y < b.y0).length);
          const nom = (await lireCaseGris(mot, im, net, C[0] - 16, y0, C[1] - 4, y1)).replace(/^[^A-Za-zÀ-ÿ1]+|[^A-Za-zÀ-ÿ]+$/g, "");
          if (!nom || /APPELLATION|CAT[ÉE]GORIE|MAXIMA|MINIMA|DDTM|GIRONDE/i.test(nom) || !couleur) continue;
          /* le prix de l'hectolitre fait foi ; le prix du tonneau (900 litres, soit 9 hl) sert de contrôle : écart toléré 1,50 € (arrondis de l'arrêté) */
          const accord = (t, h) => t >= 100 && h >= 10 && Math.abs(t / 9 - h) <= 1.5;
          let tonneau = montantCase(await lireCaseGris(nombre, im, net, C[1] + 8, y0, C[2] - 8, y1)),
            hl = montantCase(await lireCaseGris(nombre, im, net, C[2] + 8, y0, C[3] - 8, y1));
          if (!accord(tonneau, hl) && (tonneau >= 100 || hl >= 10)) {   /* seconde lecture des deux cases, en mot isolé puis en ligne brute */
            for (const mode of ["8", "13"]) { await nombre2.setParameters({ tessedit_pageseg_mode: mode });
              const t2 = montantCase(await lireCaseGris(nombre2, im, net, C[1] + 8, y0, C[2] - 8, y1)), h2 = montantCase(await lireCaseGris(nombre2, im, net, C[2] + 8, y0, C[3] - 8, y1));
              const essais = [[tonneau, h2], [t2, hl], [t2, h2]].find(([a, b]) => accord(a, b)); if (essais) { [tonneau, hl] = essais; break; } } }
          if (!(tonneau >= 100) && !(hl >= 10)) continue;
          /* l'arrêté-cadre arrondit le prix de l'hectolitre aux 50 centimes : un « 807,80 » lu est un « 807,50 » ou un « 808,00 » */
          let arrondi = false;
          if (hl >= 10 && Math.abs(hl * 2 - Math.round(hl * 2)) > 0.01) { const a = Math.floor(hl * 2) / 2, b = a + 0.5, cible = tonneau >= 100 ? tonneau / 9 : hl;
            hl = Math.abs(a - cible) <= Math.abs(b - cible) ? a : b; arrondi = true; }
          const sur = !arrondi && accord(tonneau, hl), plausible = hl >= 10 && (!(tonneau >= 100) || (hl > tonneau / 15 && hl < tonneau / 5));
          prix.push({ couleur, sorte: couleur === "blanc" ? sorte : null, appellation: norm(nom).toUpperCase(), tonneau, hl: sur || plausible ? hl : Math.round(tonneau / 9 * 2) / 2, hl_lu: hl, douteux: !sur });
        }
      }
      const r = analyserPrixVins(texte, entete); r.prix = nettoyerPrix(prix); r.douteux = prix.filter((x) => x.douteux).length; r.lecture = "optique"; r.texte_lu = texte; return r;
    } finally { await Promise.all([page, mot, nombre, nombre2].map((w) => w.terminate())); }
  }
  async function lireScan(pdfjs, doc, opts, nom) {
    const dire = (t) => { if (opts && opts.progression) opts.progression(t); };
    const premiere = await imagePage(await doc.getPage(1));
    if (grille(premiere)) { const r = await lireINAOScan(pdfjs, doc, opts); if (r) return r; }
    dire("Lecture optique : chargement…");
    await chargerTesseract();
    const w = await racine.Tesseract.createWorker("fra", 1, OCR_CHEMINS);
    try {
      dire("Lecture optique de la première page…");
      const t1 = (await w.recognize(imageSansTraits(premiere))).data.text;
      if (EST_EHF_TEXTE(t1)) return await lireEHFScan(doc, opts);   /* envoi 176 */
      if (estBail(t1)) return await lireBailScan(doc, w, t1, opts, nom);
      return { type: "inconnu", scan: true, premiere_page: norm(t1).slice(0, 300) };
    } finally { await w.terminate(); }
  }


  /* ==================== envoi 176 (10/12/2026, JFD : « j'ai chargé des états hypothécaires qui ne sont pas lus ») ====================
     ÉTAT HYPOTHÉCAIRE (état-réponse du service de la publicité foncière, fiche d'immeuble) : règles de lecture REPRISES DE FUSION
     (passe 1, lireEtatHypothecaire), pour que les deux outils lisent la même pièce de la même façon. En-tête (service, délivrance,
     période du relevé), puis une ligne par formalité : nature, dates de l'acte et du dépôt, rédacteur, volume et numéro,
     disposants, bénéficiaires, immeubles. PDF sans texte (scan de salle de données) : lecture optique des pages, mêmes règles. */
  const EHF_NORM = (t) => String(t || "").replace(/\\([_*#])/g, "$1").replace(/ /g, " ").replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();
  const ehfDate = (x) => { const m = /(\d{1,2})[\/.\-](\d{1,2})[\/.\-]((?:19|20)\d\d)/.exec(String(x || "")); if (!m) return null;
    const d = new Date(+m[3], +m[2] - 1, +m[1]); return isNaN(d) ? null : String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear(); };
  const EHF_RE_FORMALITE = /^([A-ZÀ-Ÿ0-9 ,'’\-\/]{4,120}?)\s+PAGE\s+(\d+)\s+[ÀA]\s+PAGE\s+(\d+)\s*$/;
  function ehfEntete(pages) {
    const tete = pages.slice(0, 3).map((p) => EHF_NORM(p.texte)).join("\n");
    const service = /ÉTAT-RÉPONSE[^\n]*\n([A-ZÀ-Ÿ0-9 \-']{2,40})/.exec(tete) || /service de la publicit[ée] fonci[èe]re de ([A-ZÀ-Ÿa-zà-ÿ0-9 \-']{2,40})/i.exec(tete);
    const delivre = /d[ée]livr[ée] le ([^\n]{6,40})/i.exec(tete), depose = /D[ée]pos[ée]e le\s*:?\s*([0-9\/.\-]{8,10})/i.exec(tete);
    const releve = /Relev[ée] des formalit[ée]s[^\n]*\n?Du\s*([0-9\/.\-]{8,10})[\s\S]{0,40}?Au\s*([0-9\/.\-]{8,10})/i.exec(tete);
    const demande = /Demande de renseignements N°\s*:?\s*([A-Z0-9]+)/i.exec(tete);
    return { service: service ? service[1].trim() : null, delivre_le: delivre ? (ehfDate(delivre[1]) || delivre[1].trim()) : null,
      deposee_le: depose ? ehfDate(depose[1]) : null, periode: releve ? ehfDate(releve[1]) + " au " + ehfDate(releve[2]) : null, demande: demande ? demande[1] : null };
  }
  function ehfDecouper(pages) {
    const L = []; pages.forEach((p) => EHF_NORM(p.texte).split("\n").forEach((l) => L.push({ page: p.page, l })));
    const debuts = []; L.forEach((x, i) => { if (EHF_RE_FORMALITE.test(x.l)) debuts.push(i); });
    const blocs = [];
    debuts.forEach((a, k) => { const b = k + 1 < debuts.length ? debuts[k + 1] : L.length, m = EHF_RE_FORMALITE.exec(L[a].l);
      let rubrique = null; for (let j = a; j >= 0 && j > a - 40; j--) { const r = /Relev[ée] des formalit[ée]s\s*-\s*(.+)$/.exec(L[j].l); if (r) { rubrique = r[1].trim(); break; } }
      const prec = blocs[blocs.length - 1];
      if (prec && prec.natures === m[1].trim() && prec.pageDebut === +m[2] && prec.pageFin === +m[3]) prec.lignes = prec.lignes.concat(L.slice(a, b));   /* bandeau réimprimé en continuation */
      else blocs.push({ natures: m[1].trim(), pageDebut: +m[2], pageFin: +m[3], rubrique, lignes: L.slice(a, b) }); });
    return blocs;
  }
  function ehfParties(txt, etiquette) {
    const m = new RegExp(etiquette + "[^\\n]*\\n([\\s\\S]*?)(?=\\n(?:Disposant|B[ée]n[ée]ficiaire|Immeuble\\(s\\)|Prix\\/[ée]valuation|Compl[ée]ment|Disposition n°|$))", "i").exec(txt);
    if (!m) return [];
    return m[1].split("\n").map((l) => /^\s*\d+\s+(.+?)\s{0,3}((?:\d[\d\s]{8,13}\d)|-)?\s*$/.exec(l)).filter((p) => p && p[1] && p[1].length > 2).map((p) => p[1].trim());
  }
  function ehfImmeubles(txt) {
    const out = [], DROIT = /(Toute propri[ée]t[ée]|Nue propri[ée]t[ée]|Usufruit|Tr[ée]fonds|Bail emphyt[ée]otique|Bail [àa] construction)/i;
    const RE_REF = /\b([A-Z]{1,3})\s*(\d{1,4}[A-Z]?)(?:\s*(?:à|a)\s*(\d{1,4}[A-Z]?))?\b/g, RE_COMMUNE = /([A-ZÀ-Ÿ][A-ZÀ-Ÿ'\-]{1,}(?:[ '\-][A-ZÀ-Ÿ][A-ZÀ-Ÿ'\-]*)*)\s+[A-Z]{1,3}\s*\d{1,4}/;
    const HORS = /^(PAGE|DISPOSITION|COMPLEMENT|PRIX|IMMEUBLE|VOLUME|LOT|BENEFICIAIRE|DISPOSANT|DONATEUR|DONATAIRE|RENVOI|DATE|CODE|REFERENCE|NOT|EUR|UD)$/i;
    const PAS_COMMUNE = /\b(ACTE|DIVISION|CADASTRAL|CADASTRALE|PROPRIETAIRE|PROPRIÉTAIRE|TRANSFERT|RECTIFICATIF|PARCELLE|SECTION|VENTE|APPORT|DEPOT|DÉPÔT|ECHANGE|ÉCHANGE|BAIL|SERVITUDE|COPROPRIETE|COPROPRIÉTÉ|MODIFICATIF|ETAT|ÉTAT|DESCRIPTIF|SYNDICAT|SOCIETE|SOCIÉTÉ|SCI|SARL|SAS|SCEA|GFA|EARL)\b/;
    let commune = null;
    for (const ligne of txt.split("\n")) {
      if (!/[A-Z]{1,3}\s*\d/.test(ligne) || /^(Date de|R[ée]f[ée]rence d'enliassement|Code sages|Prix\/[ée]valuation|R[ée]dacteur)/i.test(ligne)) continue;
      const droit = DROIT.exec(ligne), c = RE_COMMUNE.exec(ligne);
      if (c) { const cand = c[1].trim().split(/\s+/).filter((w) => !HORS.test(w)).join(" "); if (cand.length > 2 && !PAS_COMMUNE.test(cand)) commune = cand; }
      RE_REF.lastIndex = 0; let m;
      while ((m = RE_REF.exec(ligne))) {
        if (HORS.test(m[1]) || (commune && commune.split(/\s+/).indexOf(m[1]) >= 0)) continue;
        const pousser = (n) => out.push({ droit: droit ? droit[1] : null, commune, section: m[1], numero: String(n) });
        if (m[3] && /^\d+$/.test(m[2]) && /^\d+$/.test(m[3]) && +m[3] > +m[2] && +m[3] - +m[2] < 200) { for (let n = +m[2]; n <= +m[3]; n++) pousser(n); } else pousser(m[2]);
      }
    }
    const vus = {}; return out.filter((x) => { const k = (x.commune || "?") + "|" + x.section + "|" + x.numero; if (vus[k]) return false; vus[k] = 1; return true; });
  }
  function analyserEHF(pages) {
    const mentions = ehfDecouper(pages).map((b) => {
      const t = b.lignes.map((x) => x.l).join("\n"), g = (re) => { const m = re.exec(t); return m ? m : null; };
      const red = g(/R[ée]dacteur\s*:\s*([^\n]*?)(?:\s+Commune\s*:|$)/im), com = g(/Commune\s*:\s*([A-ZÀ-Ÿ0-9 '\-]{2,40}?)(?:\s+Date de l'acte|\n|$)/i);
      const da = g(/Date de l'acte\s*:\s*([0-9\/.\-]{8,10})/i), dd = g(/Date de d[ée]p[ôo]t\s*:\s*([0-9\/.\-]{8,10})/i), enl = g(/R[ée]f[ée]rence d'enliassement\s*:\s*([0-9]{4})\s*([A-Z])\s*([0-9]+)/i);
      const sages = g(/Code sages\s*:\s*([0-9A-Z]+)\s*-\s*([A-ZÀ-Ÿ0-9 ]+)/i), prix = g(/Prix\/[ée]valuation\s*:\s*([0-9  .,]+)\s*EUR/i);
      return { natures: b.natures, rubrique: b.rubrique, pages: b.pageDebut + "-" + b.pageFin, redacteur: red ? red[1].trim() : null, commune: com ? com[1].trim() : null,
        date_acte: da ? ehfDate(da[1]) : null, date_depot: dd ? ehfDate(dd[1]) : null, volume: enl ? enl[1] + enl[2] : null, numero: enl ? enl[3] : null,
        service: sages ? sages[2].trim() : null, montant: prix ? Number(prix[1].replace(/[\s ]/g, "").replace(",", ".")) || null : null,
        disposants: ehfParties(t, "Disposant"), beneficiaires: ehfParties(t, "B[ée]n[ée]ficiaire"), immeubles: ehfImmeubles(t) };
    });
    return { type: "ehf", entete: ehfEntete(pages), mentions };
  }
  const EST_EHF_TEXTE = (t) => /[ÉE]TAT[- ]R[ÉE]PONSE|Relev[ée] des formalit[ée]s|Demande de renseignements N|publicit[ée] fonci[èe]re|fiche d.immeuble|conservation des hypoth[èe]ques/i.test(t);
  const EST_EHF_NOM = (n) => /(^|[^A-Za-z])EHF([^A-Za-z]|$)|[ée]tat[ _-]*hypoth|etat[ _-]*hypo|fiche[ _-]*d.?immeuble|hypoth[ée]caire/i.test(String(n || ""));
  async function lireEHFTexte(pdfjs, doc) {
    const pages = [], n = Math.min(doc.numPages, 400);
    for (let i = 1; i <= n; i++) pages.push({ page: i, texte: lignes(await motsDePage(pdfjs, await doc.getPage(i))).map((l) => l.texte).join("\n") });
    const r = analyserEHF(pages); r.pages = doc.numPages; r.lecture = "texte"; return r;
  }
  async function lireEHFScan(doc, opts) {
    const dire = (t) => { if (opts && opts.progression) opts.progression(t); };
    const n = Math.min(doc.numPages, 40), pages = [];
    dire("État hypothécaire scanné : chargement de la lecture optique…"); await chargerTesseract();
    const w = await racine.Tesseract.createWorker("fra", 1, OCR_CHEMINS);
    try { for (let i = 1; i <= n; i++) { dire("État hypothécaire : lecture optique, page " + i + " / " + n + "…");
        pages.push({ page: i, texte: (await w.recognize(imageSansTraits(await imagePage(await doc.getPage(i))))).data.text }); } }
    finally { await w.terminate(); }
    const r = analyserEHF(pages); r.pages = doc.numPages; r.pages_lues = n; r.lecture = "optique"; return r;
  }

  async function lire(pdfjs, donnees, opts) {
    const doc = await pdfjs.getDocument({ data: donnees }).promise;
    const p1 = lignes(await motsDePage(pdfjs, await doc.getPage(1))).map((l) => l.texte).join("\n");
    if (/casier viticole informatis/i.test(p1)) return lireCVI(pdfjs, doc);
    if (/DELIMITATION/i.test(p1) && /INSTITUT NATIONAL|INAO|AOC/i.test(p1 + " ")) return lireINAO(pdfjs, doc);
    if (/D[ée]claration de R[ée]colte/i.test(p1)) return lireDR(pdfjs, doc);
    /* envoi 176 : état hypothécaire, reconnu au texte de sa première page ou, pour un scan, au nom du fichier (EHF, état hypothécaire) */
    if (EST_EHF_TEXTE(p1) && norm(p1).length >= 300) return lireEHFTexte(pdfjs, doc);
    if (estBail(p1)) return lireBailTexte(pdfjs, doc, opts && opts.nom);
    if (EST_EHF_NOM(opts && opts.nom)) { if (norm(p1).length >= 300) return lireEHFTexte(pdfjs, doc); if (typeof document !== "undefined") return lireEHFScan(doc, opts); return { type: "ehf", entete: {}, mentions: [], lecture: "non faite", pages: doc.numPages }; }
    /* arrêté préfectoral du prix des vins (fermages) : scan, reconnu à son bandeau de recueil des actes */
    if (/prix annuel des vins/i.test(p1)) {
      if (norm(p1).length > 1500) return analyserPrixVins(p1, p1);
      if (typeof document !== "undefined") return lirePrixVins(doc, opts, norm(p1)); }
    /* pièce sans texte (scan) : attestation de l'INAO (tableau) ou bail rural (lecture optique pleine page) */
    /* page sans texte, ou presque (filigrane de salle de données : « confidential … ») */
    if (norm(p1).length < 300 && typeof document !== "undefined") return lireScan(pdfjs, doc, opts, opts && opts.nom);
    return { type: "inconnu", premiere_page: p1.slice(0, 300) };
  }
  racine.VITIS_PIECES = { lire, analyserEHF, analyserPrixVins, refCVI, appellations, section, analyserBail: (t, n) => racine.VITIS_BAIL.analyserBail(t, n) };
})(typeof window !== "undefined" ? window : globalThis);
