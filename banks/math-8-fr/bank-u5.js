// Math 8 (French) Unit 5 Percent, Ratio and Rate question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 1887 to 2782).
// CRMARKS: u5-discount-then-tax=3
// CRMARKS: u5-find-the-whole=3
// CRMARKS: u5-percent-change=3
// CRMARKS: u5-percent-of-number=3
// CRMARKS: u5-percent-of-percent-quantity=2
// CRMARKS: u5-rate-problem-solve=2
// CRMARKS: u5-ratio-problem-solve=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-context-extreme-percent=2
// CRMARKS: u5-percent-convert=2
// CRMARKS: u5-decimal-convert=2
// CRMARKS: u5-fraction-convert=2
// CRMARKS: u5-two-term-ratio=2
// CRMARKS: u5-express-rate=2
// CRMARKS: u5-grid-fractional-percent=2
// CRMARKS: u5-grid-over-100=2
// CRMARKS: u5-shaded-grid-read=2
// CRMARKS: u5-percent-of-percent=2
// CRMARKS: u5-three-term-ratio=2
// CRMARKS: u5-part-to-whole-fraction=2
// CRMARKS: u5-ratio-as-percent=2
// CRMARKS: u5-meaning-of-ratio-ab=2
// CRMARKS: u5-context-for-ratio-ab=2
// CRMARKS: u5-identify-ratio-simplest=2
// CRMARKS: u5-identify-rate-example=2
// CRMARKS: u5-context-for-rate-ab=2
// CRMARKS: u5-why-rate-not-percent=2
// CRMARKS: u5-successive-percents=3
// CRMARKS: u5-better-buy=3
// CRMARKS: u5-mixed-forms-order=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-context-extreme-percent=b
// BIMODAL: u5-percent-convert=a
// BIMODAL: u5-decimal-convert=a
// BIMODAL: u5-fraction-convert=a
// BIMODAL: u5-two-term-ratio=a
// BIMODAL: u5-express-rate=a
// BIMODAL: u5-grid-fractional-percent=b
// BIMODAL: u5-grid-over-100=b
// BIMODAL: u5-shaded-grid-read=a
// BIMODAL: u5-percent-of-percent=a
// BIMODAL: u5-three-term-ratio=a
// BIMODAL: u5-part-to-whole-fraction=a
// BIMODAL: u5-ratio-as-percent=a
// BIMODAL: u5-meaning-of-ratio-ab=a
// BIMODAL: u5-context-for-ratio-ab=b
// BIMODAL: u5-identify-ratio-simplest=a
// BIMODAL: u5-identify-rate-example=a
// BIMODAL: u5-context-for-rate-ab=b
// BIMODAL: u5-why-rate-not-percent=b
// BIMODAL: u5-successive-percents=a
// BIMODAL: u5-better-buy=a
// BIMODAL: u5-mixed-forms-order=a
// Level 2 depth build, December 4, 2026 (post-midterm queue): fifteen new Level 2 entries, one for each Unit 5 code that a single Level 1 entry carried (3.1, 3.2, 3.3, 3.4, 3.6, 3.8, 3.9, 3.10, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18). Full mirrors of the English bank's build of the same date.
// CRMARKS: u5-percent-check-context=2
// CRMARKS: u5-grid-partial-read=2
// CRMARKS: u5-grid-two-grids-read=2
// CRMARKS: u5-grid-forms-pair=2
// CRMARKS: u5-decimal-forms-pair=2
// CRMARKS: u5-two-term-forms-pair=2
// CRMARKS: u5-three-term-simplest=2
// CRMARKS: u5-part-whole-pair=2
// CRMARKS: u5-identify-describe-ratio=2
// CRMARKS: u5-meaning-scaled-batch=2
// CRMARKS: u5-rate-context-unit=2
// CRMARKS: u5-ratio-context-equivalent=2
// CRMARKS: u5-express-rate-pair=2
// CRMARKS: u5-identify-rate-record=2
// CRMARKS: u5-rate-percent-meaning=2
// BIMODAL: u5-percent-check-context=b
// BIMODAL: u5-grid-partial-read=a
// BIMODAL: u5-grid-two-grids-read=a
// BIMODAL: u5-grid-forms-pair=a
// BIMODAL: u5-decimal-forms-pair=a
// BIMODAL: u5-two-term-forms-pair=a
// BIMODAL: u5-three-term-simplest=a
// BIMODAL: u5-part-whole-pair=a
// BIMODAL: u5-identify-describe-ratio=b
// BIMODAL: u5-meaning-scaled-batch=b
// BIMODAL: u5-rate-context-unit=b
// BIMODAL: u5-ratio-context-equivalent=b
// BIMODAL: u5-express-rate-pair=b
// BIMODAL: u5-identify-rate-record=b
// BIMODAL: u5-rate-percent-meaning=b
/* TRANSLATOR NOTES
   Chunk: Math 8, Unit 5 first half (Percent, Ratio and Rate), entries
   u5-context-extreme-percent to u5-three-term-ratio (14 entries).
   Translated per RULES.md and GLOSSARY.md. Unit title in French:
   "Les pourcentages, les rapports et les taux".

   Judgement calls:
   - ratio = "rapport", rate = "taux", unit rate = "taux unitaire"
     (not needed in this chunk). Rate phrasing: "X unités par Y",
     symbols kept as "A u1/B u2" (20 L/100 km style unchanged).
   - Percent always spaced, including inside KaTeX: "145 \%",
     fmtD(...) + " %".
   - HST rendered "TVH" (taxe de vente harmonisée).
   - "in lowest terms" rendered "fraction irréductible" throughout.
   - "Shade" in grid options rendered with the infinitive "Ombrer"
     so the options read as representation labels.
   - Entry u5-fraction-convert: the distractor that writes the
     numerator after the decimal separator now uses a comma
     (fmtD(...) + "," + fmtD(n, 0)) so the modelled error matches
     French decimal notation.
   - Entry u5-percent-of-number, small-percent mode: the generated
     resident counts (2 000 to 30 000) are routed through fmtD(...)
     in prompt and solution so thousands take a no-break space.
   - Context nouns rebuilt for agreement and countability:
     two-term and three-term ratio contexts carry plural noun
     phrases (jetons rouges, pièces de 5 cents, pots de peinture
     rouge, sacs de sable, etc.); discount items stay bare nouns
     after "l'article suivant :".
   - The SVG aria-label in u5gridSVG is translated as student-facing
     text. \text{} labels translated: taux, pourcentage, décimal,
     total, prix de solde, prix final, de (for "of").
   - Decimal literals in the percent pool are comma decimals in the
     display string s only ("12,5", "37,5", "62,5", "87,5", "2,5",
     "0,5"); the numeric pn/pd values are unchanged.

   FMT-GEOM lines left as fmt(: none. The grid SVG builds coordinates
   by raw concatenation and has no fmt( calls; every display fmt(
   became fmtD( and every fmtF( became fmtDF(.

   Unsure about: nothing blocking. The source file ends with the
   comment for entry 15 (3.10) and no body; that entry starts chunk
   E2, so the comment is carried over unchanged at the end.
*/
/* Unit 5: Percent, Ratio and Rate */
// Unit 5: Percent, Ratio and Rate (Math 8, NL). Entries only; helpers prefixed u5.
function u5gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u5pick3(c, cands) { var out = [], seen = [c]; for (var i = 0; i < cands.length && out.length < 3; i++) { if (seen.indexOf(cands[i].t) < 0) { seen.push(cands[i].t); out.push(cands[i]); } } return out; }
function u5r2(x) { return Math.round(x * 100) / 100; }
function u5gridSVG(shaded) {
  var cell = 17, W = cell * 10 + 2, s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + W + '" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Grille de 100 avec ' + shaded + ' carrés ombragés">';
  for (var r = 0; r < 10; r++) { for (var c = 0; c < 10; c++) { var idx = r * 10 + c; s += '<rect x="' + (1 + c * cell) + '" y="' + (1 + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (idx < shaded ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; } }
  return s + '</svg>';
}

// 1. L1, 3.1, var: contexts where a percent is over 100% or between 0% and 1%.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u5-express-rate
// CONTEXT: u5-percent-of-number
// CONTEXT: u5-find-the-whole
// CONTEXT: u5-discount-then-tax
// CONTEXT: u5-percent-of-percent
// CONTEXT: u5-identify-ratio-simplest
// CONTEXT: u5-ratio-problem-solve
// CONTEXT: u5-identify-rate-example
// CONTEXT: u5-rate-problem-solve
// CONTEXT: u5-percent-change
// CONTEXT: u5-successive-percents
// CONTEXT: u5-percent-of-percent-quantity
// CONTEXT: u5-ratio-problem-advanced
// CONTEXT: u5-better-buy
// CONTEXT: u5-decimal-forms-pair
// CONTEXT: u5-identify-describe-ratio
// CONTEXT: u5-meaning-scaled-batch
// CONTEXT: u5-express-rate-pair
// CONTEXT: u5-identify-rate-record
// CONTEXT: u5-meaning-of-ratio-ab
// CONTEXT: u5-why-rate-not-percent
// CONTEXT: u5-rate-percent-meaning
// CONTEXT: u5-percent-check-context
E("u5-context-extreme-percent", 5, ["3.1"], 1, "var", varset([
  function () {
    var sol = "Un pourcentage de plus de 100 % compare un nouveau montant à un total antérieur, et le nouveau montant est plus grand : \\[ \\begin{aligned} 145 \\% &> 100 \\% \\end{aligned} \\] Un contexte qui convient est donc : <b>le traversier a transporté, en juillet cette année, 145 % du nombre de passagers transportés en juillet l'an passé</b>.";
    return mcq("Quelle situation peut être décrite par un pourcentage de 145 % ?", { t: "Le traversier a transporté, en juillet cette année, 145 % du nombre de passagers transportés en juillet l'an passé.", fb: "Exact : le nouveau total est comparé à celui de juillet l'an passé et il est plus grand que ce total." }, [
      { t: "Un élève a mangé 145 % d'un sandwich entier qu'il avait apporté pour son repas à l'heure du midi à l'école de son quartier.", fb: "Un sandwich est le tout qui peut être mangé, donc la part mangée ne peut pas dépasser 100 % de ce tout." },
      { t: "Une classe a 145 % de ses élèves inscrits de la classe sur la liste qui sont absents de l'école aujourd'hui.", fb: "Les élèves absents font partie de la classe, donc cette part ne peut pas dépasser 100 %." },
      { t: "Un réservoir d'eau de la ville est rempli d'eau fraîche à 145 % de sa capacité maximale aujourd'hui même.", fb: "La capacité est le réservoir entier, donc l'eau dedans ne peut pas dépasser 100 % de la capacité." }
    ], sol, { mode: "ctx-145" });
  },
  function () {
    var sol = "Un pourcentage entre 0 % et 1 % décrit une très petite part d'un grand tout : \\[ \\begin{aligned} 0 \\% < 0,4 \\% &< 1 \\% \\end{aligned} \\] Un contexte qui convient est donc : <b>environ 0,4 % des gens d'une ville sont nés un 29 février</b>.";
    return mcq("Quelle situation peut être décrite par un pourcentage de 0,4 % ?", { t: "Environ 0,4 % des gens d'une ville sont nés un 29 février.", fb: "Exact : c'est une très petite part d'un grand groupe, bien en dessous de 1 %." }, [
      { t: "Un joueur a marqué sur 0,4 % de 200 tirs cette saison.", fb: "Cela donnerait moins d'un but sur 200 tirs, et ici les buts sont des nombres entiers." },
      { t: "Un sondage de 10 élèves a trouvé que 0,4 % préfèrent l'hiver.", fb: "Avec seulement 10 élèves, la plus petite part pour un élève est 10 %, pas 0,4 %." },
      { t: "Une recette donne 0,4 % de farine dans une pincée de 10 g d'épices.", fb: "Cette part est bien trop petite pour un ingrédient principal mesuré dans une pincée de 10 g dans ce contexte." }
    ], sol, { mode: "ctx-04" });
  },
  function () {
    var sol = "Une croissance comparée à une valeur antérieure peut dépasser le tout antérieur : \\[ \\begin{aligned} 212 \\% &> 100 \\% \\end{aligned} \\] Un contexte qui convient est donc : <b>le nombre de membres du club de jardinage cette année égale 212 % du nombre d'il y a trois ans</b>.";
    return mcq("Quelle situation peut être décrite par un pourcentage de 212 % ?", { t: "Le nombre de membres du club de jardinage cette année égale 212 % du nombre d'il y a trois ans.", fb: "Exact : le nombre de membres est comparé à un total antérieur et il a plus que doublé." }, [
      { t: "Un gardien de but a arrêté 212 % des tirs dirigés vers son but dans un match de hockey.", fb: "Les arrêts font partie des tirs reçus, donc cette part ne peut pas dépasser 100 %." },
      { t: "Une tarte a 212 % de ses pointes qui ont été servies aux invités pendant le souper.", fb: "Les pointes servies font partie d'une seule tarte, donc la part ne peut pas dépasser 100 %." },
      { t: "La batterie d'un téléphone cellulaire est chargée à 212 % selon ce qui est montré sur son écran.", fb: "Une charge complète est 100 % sur l'écran, donc la charge montrée ne peut pas la dépasser." }
    ], sol, { mode: "ctx-212" });
  },
  function () {
    var sol = "Un pourcentage sous 1 % convient à un événement rare dans un très grand groupe : \\[ \\begin{aligned} 0 \\% < 0,75 \\% &< 1 \\% \\end{aligned} \\] Un contexte qui convient est donc : <b>environ 0,75 % des billets d'un grand tirage provincial ont été vendus dans une petite communauté</b>.";
    return mcq("Quelle situation peut être décrite par un pourcentage de 0,75 % ?", { t: "Environ 0,75 % des billets d'un grand tirage provincial ont été vendus dans une petite communauté.", fb: "Exact : une petite communauté compte pour une très petite part d'un très grand total." }, [
      { t: "Une classe de 8 élèves a 0,75 % de ses élèves inscrits qui sont absents de l'école aujourd'hui ce matin.", fb: "Avec 8 élèves, un élève absent donne déjà 12,5 %, bien au-dessus de 0,75 %." },
      { t: "Une pizza de 4 pointes a 0,75 % de ses pointes entières qui restent après le repas du midi.", fb: "Ici les pointes sont entières, et une pointe sur quatre donne 25 %, pas une part sous 1 %." },
      { t: "Une équipe a gagné 0,75 % des 12 matchs de hockey joués par l'équipe pendant ce mois-ci.", fb: "Les victoires sont des matchs entiers, et une victoire sur 12 matchs donne déjà plus de 8 %." }
    ], sol, { mode: "ctx-075" });
  },
  function () {
    var sol = "Un prix comparé à son prix antérieur peut dépasser le tout d'origine : \\[ \\begin{aligned} 108 \\% &> 100 \\% \\end{aligned} \\] Un contexte qui convient est donc : <b>ce mois-ci, le prix d'un laissez-passer de sentier égale 108 % de son prix du mois passé</b>.";
    return mcq("Quelle situation peut être décrite par un pourcentage de 108 % ?", { t: "Ce mois-ci, le prix d'un laissez-passer de sentier égale 108 % de son prix du mois passé.", fb: "Exact : le nouveau prix est comparé à l'ancien prix et il est un peu plus grand." }, [
      { t: "Un coureur a terminé 108 % d'un parcours de course de 10 km chronométré.", fb: "Le parcours est le trajet entier, donc la part terminée dans la course ne peut pas dépasser 100 % de ce trajet." },
      { t: "Un sondage dit que 108 % d'une classe entière a choisi l'art comme matière préférée à l'école.", fb: "Les élèves qui choisissent l'art font partie de la classe, donc la part ne peut pas dépasser 100 %." },
      { t: "Une cruche contient en ce moment 108 % de son volume entier en jus de fruits frais.", fb: "Le volume de la cruche est l'espace entier, donc le jus dedans ne peut pas dépasser 100 %." }
    ], sol, { mode: "ctx-108" });
  }
]), ["Demande-toi si le pourcentage compare avec un montant antérieur, qui peut être dépassé, ou prend une part d'un seul tout, qui ne peut pas l'être.", "Décide d'abord si le pourcentage est au-dessus de 100 % ou sous 1 %, puis associe-le à une comparaison ou à une très petite part."]);

// 2. L1, 3.5: express a percent in decimal or fractional form.
E("u5-percent-convert", 5, ["3.5"], 1, "gen", function () {
  var pool = [
    { s: "5", pn: 5, pd: 1 }, { s: "10", pn: 10, pd: 1 }, { s: "15", pn: 15, pd: 1 }, { s: "20", pn: 20, pd: 1 },
    { s: "25", pn: 25, pd: 1 }, { s: "30", pn: 30, pd: 1 }, { s: "35", pn: 35, pd: 1 }, { s: "40", pn: 40, pd: 1 },
    { s: "45", pn: 45, pd: 1 }, { s: "55", pn: 55, pd: 1 }, { s: "60", pn: 60, pd: 1 }, { s: "65", pn: 65, pd: 1 },
    { s: "70", pn: 70, pd: 1 }, { s: "75", pn: 75, pd: 1 }, { s: "80", pn: 80, pd: 1 }, { s: "85", pn: 85, pd: 1 },
    { s: "90", pn: 90, pd: 1 }, { s: "95", pn: 95, pd: 1 }, { s: "7", pn: 7, pd: 1 }, { s: "3", pn: 3, pd: 1 },
    { s: "12,5", pn: 25, pd: 2 }, { s: "37,5", pn: 75, pd: 2 }, { s: "62,5", pn: 125, pd: 2 }, { s: "87,5", pn: 175, pd: 2 },
    { s: "2,5", pn: 5, pd: 2 }, { s: "0,5", pn: 1, pd: 2 }, { s: "125", pn: 125, pd: 1 }, { s: "150", pn: 150, pd: 1 },
    { s: "175", pn: 175, pd: 1 }, { s: "200", pn: 200, pd: 1 }, { s: "250", pn: 250, pd: 1 }, { s: "110", pn: 110, pd: 1 },
    { s: "240", pn: 240, pd: 1 }, { s: "1", pn: 1, pd: 1 }, { s: "99", pn: 99, pd: 1 }, { s: "33", pn: 33, pd: 1 }
  ];
  var it = pick(pool), pval = it.pn / it.pd;
  if (Math.random() < 0.5) {
    var dec = pval / 100;
    var dpK = (fmtD(dec, 4).split(",")[1] || "").length;
    var cands = [
      { t: fmtDF(pval / 10, dpK), fb: "Cela divise par 10 seulement ; un pourcentage est sur 100, donc divise par 100." },
      { t: fmtDF(pval / 1000, dpK + 1), fb: "Cela divise par 1000, une position trop loin ; un pourcentage est sur 100." },
      { t: fmtDF(pval, dpK + 1), fb: "C'est le nombre du pourcentage lui-même ; il faut encore le diviser par 100." },
      { t: fmtD(pval * 100, 2), fb: "Cela multiplie par 100, ce qui sert à changer un nombre décimal en pourcentage." }
    ];
    var ds = u5pick3(fmtD(dec, 4), cands);
    var sol = "Un pourcentage veut dire sur 100, donc divise par 100 : \\[ \\begin{aligned} " + it.s + " \\% &= " + it.s + " \\div 100 \\\\ &= " + fmtD(dec, 4) + " \\end{aligned} \\] Donc \\(" + it.s + " \\%\\) sous forme décimale est <b>" + fmtD(dec, 4) + "</b>.";
    return mcq("Exprime \\(" + it.s + " \\%\\) sous forme décimale.", { t: fmtD(dec, 4), fb: "Exact : diviser le pourcentage par 100 donne le nombre décimal." }, ds, sol, { mode: "pct-dec",shape:"pct-dec", p: it.s });
  }
  var fn = it.pn, fd = it.pd * 100, g = u5gcd(fn, fd); fn /= g; fd /= g;
  var fracTex = fd === 1 ? fmtD(fn, 0) : FR(fn, fd);
  var corr = "\\(" + fracTex + "\\)";
  var cands2 = [
    { t: "\\(" + FR(it.pn, it.pd * 10) + "\\)", fb: "Cela utilise des dixièmes ; un pourcentage est sur 100, pas sur 10." },
    { t: "\\(" + FR(fd, fn) + "\\)", fb: "Cela renverse la fraction ; le montant du pourcentage va au numérateur." },
    { t: "\\(" + FR(it.pn * 2, it.pd * 100) + "\\)", fb: "Cela double le numérateur, ce qui change la valeur de la fraction." },
    { t: "\\(" + FR(it.pn, it.pd) + "\\)", fb: "Cela enlève la division par 100 que le signe de pourcentage représente." }
  ];
  // reduce candidate fractions for display where they are unreduced by design; keep as written except flip candidate
  var ds2 = u5pick3(corr, cands2);
  var sol2 = "Écris le pourcentage comme une fraction sur 100, puis réduis : \\[ \\begin{aligned} " + it.s + " \\% &= " + FR(it.pn, it.pd * 100) + " \\\\ &= " + fracTex + " \\end{aligned} \\] Donc \\(" + it.s + " \\%\\) sous forme de fraction irréductible est <b>" + corr + "</b>.";
  return mcq("Exprime \\(" + it.s + " \\%\\) sous forme de fraction irréductible.", { t: corr, fb: "Exact : le pourcentage devient une fraction sur 100, réduite à sa forme irréductible." }, ds2, sol2, { mode: "pct-frac",shape:"pct-frac", p: it.s });
}, ["Un pourcentage veut dire sur 100, donc chaque conversion part des centièmes.", "Écris d'abord le pourcentage sur 100, puis change-le en nombre décimal ou réduis la fraction."]);

// 3. L1, 3.6: express a decimal in percent or fractional form.
E("u5-decimal-convert", 5, ["3.6"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var k = ri(1, 2500), v = k / 1000, pct = v * 100;
    var dpP = (fmtD(pct, 2).split(",")[1] || "").length;
    var cands = [
      { t: fmtDF(pct / 10, 3) + " %", fb: "Cela déplace la virgule d'une position seulement ; un pourcentage demande deux positions." },
      { t: fmtDF(pct * 10, dpP) + " %", fb: "Cela déplace la virgule de trois positions, une de trop." },
      { t: fmtDF(v, 3) + " %", fb: "Cela garde la valeur décimale et ajoute seulement un signe de pourcentage ; la valeur doit être multipliée par 100." },
      { t: fmtD(pct / 100, 3) + " %", fb: "Cela divise par 100, ce qui sert à changer un pourcentage en nombre décimal." }
    ];
    var ds = u5pick3(fmtD(pct, 2) + " %", cands);
    var sol = "Multiplie par 100 pour changer un nombre décimal en pourcentage : \\[ \\begin{aligned} " + fmtD(v, 3) + " \\times 100 &= " + fmtD(pct, 2) + " \\end{aligned} \\] Donc \\(" + fmtD(v, 3) + "\\) en pourcentage est <b>" + fmtD(pct, 2) + " %</b>.";
    return mcq("Exprime \\(" + fmtD(v, 3) + "\\) en pourcentage.", { t: fmtD(pct, 2) + " %", fb: "Exact : multiplier le nombre décimal par 100 donne le pourcentage." }, ds, sol, { mode: "dec-pct",shape:"dec-pct", v: v });
  }
  var den0 = pick([10, 100, 1000]), num0 = ri(1, den0 * 2), attD = 0;
  while (num0 === den0 && attD < 60) { num0 = ri(1, den0 * 2); attD++; }
  if (num0 === den0) num0 = den0 + 1;
  var vv = num0 / den0, decPlaces = den0 === 10 ? 1 : den0 === 100 ? 2 : 3;
  var g2 = u5gcd(num0, den0), fn2 = num0 / g2, fd2 = den0 / g2;
  var fracTex2 = fd2 === 1 ? fmtD(fn2, 0) : FR(fn2, fd2);
  var corr2 = "\\(" + fracTex2 + "\\)";
  var cands2 = [
    { t: "\\(" + FR(fd2, fn2) + "\\)", fb: "Cela renverse la fraction ; la valeur décimale va au numérateur, sur sa valeur de position." },
    { t: "\\(" + FR(num0, den0 * 10) + "\\)", fb: "Cela utilise la valeur de position suivante, ce qui rend la fraction dix fois trop petite." },
    { t: "\\(" + FR(num0 * 10, den0) + "\\)", fb: "Cela rend le numérateur dix fois trop grand pour la valeur de position montrée." }
  ];
  var ds2b = u5pick3(corr2, cands2);
  var sol2 = "Écris le nombre décimal sur sa valeur de position, puis réduis : \\[ \\begin{aligned} " + fmtD(vv, decPlaces) + " &= " + FR(num0, den0) + " \\\\ &= " + fracTex2 + " \\end{aligned} \\] Donc \\(" + fmtD(vv, decPlaces) + "\\) sous forme de fraction irréductible est <b>" + corr2 + "</b>.";
  return mcq("Exprime \\(" + fmtD(vv, decPlaces) + "\\) sous forme de fraction irréductible.", { t: corr2, fb: "Exact : le nombre décimal est écrit sur sa valeur de position, puis réduit." }, ds2b, sol2, { mode: "dec-frac",shape:"dec-frac", v: vv });
}, ["Un nombre décimal et un pourcentage diffèrent par un facteur de 100, et une fraction décimale utilise sa valeur de position comme dénominateur.", "Nomme d'abord la valeur de position du dernier chiffre décimal ; elle donne le dénominateur."]);

// 4. L1, 3.7: express a fraction in decimal or percent form.
E("u5-fraction-convert", 5, ["3.7"], 1, "gen", function () {
  var n = 3, d = 8;
  for (var att = 0; att < 200; att++) {
    d = pick([2, 4, 5, 8, 10, 20, 25, 40, 50]); n = ri(1, d * 3);
    if (n % d === 0) continue;
    if ((n * 1000) % d !== 0) continue;
    break;
  }
  if ((n * 1000) % d !== 0 || n % d === 0) { n = 3; d = 8; }
  var val = n / d, pct = val * 100;
  if (Math.random() < 0.5) {
    var dpV = (fmtD(val, 3).split(",")[1] || "").length;
    var dpM = Math.max(3, dpV + 1);
    var cands = [
      { t: fmtDF(val * 10, dpV), fb: "C'est dix fois trop grand ; divise le numérateur par le dénominateur, comme ils sont écrits." },
      { t: fmtDF(val / 10, dpM), fb: "C'est dix fois trop petit ; divise le numérateur par le dénominateur, comme ils sont écrits." },
      { t: fmtDF(d / n, dpM), fb: "Cela divise le dénominateur par le numérateur, ce qui renverse la fraction." },
      { t: fmtD(Math.floor(val), 0) + "," + fmtD(n, 0), fb: "Cela écrit le numérateur après la virgule au lieu de diviser." }
    ];
    var ds = u5pick3(fmtD(val, 3), cands);
    var sol = "Une fraction veut dire le numérateur divisé par le dénominateur : \\[ \\begin{aligned} " + FR(n, d) + " &= " + n + " \\div " + d + " \\\\ &= " + fmtD(val, 3) + " \\end{aligned} \\] Donc la forme décimale est <b>" + fmtD(val, 3) + "</b>.";
    return mcq("Exprime \\(" + FR(n, d) + "\\) sous forme décimale.", { t: fmtD(val, 3), fb: "Exact : diviser le numérateur par le dénominateur donne le nombre décimal." }, ds, sol, { mode: "frac-dec",shape:"frac-dec", n: n, d: d });
  }
  var dpV2 = (fmtD(val, 3).split(",")[1] || "").length;
  var dpP2 = (fmtD(pct, 2).split(",")[1] || "").length;
  var dpM2 = Math.max(dpP2 + 1, dpV2);
  var cands2 = [
    { t: fmtDF(pct / 10, dpM2) + " %", fb: "Cela déplace la virgule d'une position seulement après la division ; un pourcentage demande deux positions." },
    { t: fmtDF(pct * 10, dpP2) + " %", fb: "Cela déplace la virgule d'une position de trop après la division." },
    { t: fmtDF(val, dpM2) + " %", fb: "C'est la forme décimale avec un signe de pourcentage ajouté ; la valeur doit encore être multipliée par 100." },
    { t: fmtD(d / n * 100, 1) + " %", fb: "Cela renverse la fraction avant la conversion, donc le pourcentage est beaucoup trop grand." }
  ];
  var ds2 = u5pick3(fmtD(pct, 2) + " %", cands2);
  var sol2 = "Divise d'abord, puis multiplie par 100 pour un pourcentage : \\[ \\begin{aligned} " + FR(n, d) + " &= " + fmtD(val, 3) + " \\\\ " + fmtD(val, 3) + " \\times 100 &= " + fmtD(pct, 2) + " \\end{aligned} \\] Donc la forme en pourcentage est <b>" + fmtD(pct, 2) + " %</b>.";
  return mcq("Exprime \\(" + FR(n, d) + "\\) en pourcentage.", { t: fmtD(pct, 2) + " %", fb: "Exact : la fraction est divisée, puis multipliée par 100." }, ds2, sol2, { mode: "frac-pct",shape:"frac-pct", n: n, d: d });
}, ["Une barre de fraction veut dire une division : numérateur divisé par dénominateur.", "Divise d'abord le numérateur par le dénominateur, puis décide si un pourcentage est aussi demandé."]);

// 5. L1, 3.8: express a two-term ratio from a context.
E("u5-two-term-ratio", 5, ["3.8"], 1, "gen", function () {
  var ctxs = [
    { a: "jetons rouges", b: "jetons bleus" }, { a: "filles", b: "garçons" }, { a: "victoires", b: "défaites" },
    { a: "pommes", b: "oranges" }, { a: "chiens", b: "chats" }, { a: "voitures", b: "camions" },
    { a: "attaquants", b: "défenseurs" }, { a: "romans", b: "magazines" }
  ];
  var cx = pick(ctxs), a = ri(2, 15), b = ri(2, 15), att = 0;
  while (u5gcd(a, b) !== 1 && att < 60) { a = ri(2, 15); b = ri(2, 15); att++; }
  if (u5gcd(a, b) !== 1) { a = 3; b = 5; }
  var corr = a + ":" + b;
  var cands = [
    { t: b + ":" + a, fb: "Cela renverse l'ordre ; le rapport est demandé comme " + cx.a + " à " + cx.b + "." },
    { t: a + ":" + (a + b), fb: "Cela compare le premier groupe avec le total ; la question demande le rapport du premier groupe au deuxième groupe." },
    { t: b + ":" + (a + b), fb: "Cela compare le deuxième groupe avec le total, pas les deux groupes l'un avec l'autre." },
    { t: (a + b) + ":" + b, fb: "Cela met le total en premier ; un rapport à deux termes ici compare seulement les deux groupes nommés." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Place les nombres dans l'ordre nommé : \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + a + " : " + b + " \\end{aligned} \\] Donc le rapport de " + cx.a + " à " + cx.b + " est <b>" + corr + "</b>.";
  return mcq("Un groupe a " + a + " " + cx.a + " et " + b + " " + cx.b + ". Quel est le rapport de " + cx.a + " à " + cx.b + " ?", { t: corr, fb: "Exact : les nombres sont écrits dans l'ordre où les groupes sont nommés." }, ds, sol, { mode: "two-term", a: a, b: b });
}, ["Un rapport garde l'ordre des groupes exactement comme ils sont nommés dans la question.", "Écris d'abord le nombre du groupe nommé en premier, puis le nombre du groupe nommé en deuxième."]);

// 6. L1, 3.16: express a rate using words or symbols.
E("u5-express-rate", 5, ["3.16"], 1, "gen", function () {
  var tmpls = [
    { desc: "Un autobus parcourt {A} km en {B} h", u1: "km", u2: "h", w1: "kilomètres", w2: "heure" },
    { desc: "Un robinet remplit {A} L en {B} min", u1: "L", u2: "min", w1: "litres", w2: "minute" },
    { desc: "Un travailleur gagne {A} $ en {B} h", u1: "$", u2: "h", w1: "dollars", w2: "heure" },
    { desc: "Une imprimante imprime {A} pages en {B} min", u1: "pages", u2: "min", w1: "pages", w2: "minute" },
    { desc: "Une voiture utilise {A} L d'essence pour {B} km parcourus", u1: "L", u2: "km", w1: "litres", w2: "kilomètre" },
    { desc: "Un traversier transporte {A} passagers en {B} voyages", u1: "passagers", u2: "voyages", w1: "passagers", w2: "voyage" },
    { desc: "Un cœur bat {A} fois en {B} min", u1: "battements", u2: "min", w1: "battements", w2: "minute" },
    { desc: "Il tombe {A} cm de neige en {B} h", u1: "cm", u2: "h", w1: "centimètres", w2: "heure" }
  ];
  var t = pick(tmpls), A = ri(4, 95), B = pick([2, 3, 4, 5, 6, 8, 10, 12]);
  var desc = t.desc.replace("{A}", A).replace("{B}", B);
  var corr = A + " " + t.u1 + "/" + B + " " + t.u2;
  var cands = [
    { t: B + " " + t.u2 + "/" + A + " " + t.u1, fb: "Cela renverse le taux ; le montant mesuré va en premier et l'unité à laquelle il est comparé va en deuxième." },
    { t: A + " " + t.u2 + "/" + B + " " + t.u1, fb: "Cela échange les deux unités ; chaque nombre doit garder l'unité dans laquelle il a été mesuré." },
    { t: A + " " + t.u1 + " au total", fb: "Cela donne seulement le montant ; un taux doit aussi dire à quoi le montant est comparé." },
    { t: A + ":" + B, fb: "C'est la notation de rapport pour deux montants de même sorte ; un taux garde ses deux unités écrites." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Un taux relie un montant à l'unité à laquelle il est comparé : \\[ \\begin{aligned} \\text{taux} &= " + A + " \\text{ " + t.w1 + " par } " + B + " \\text{ " + t.w2 + "} \\end{aligned} \\] Écrit avec des symboles, le taux est <b>" + corr + "</b>.";
  return mcq(desc + ". Quelle expression note ce taux avec des symboles ?", { t: corr, fb: "Exact : le montant mesuré et son unité viennent en premier, puis l'unité à laquelle il est comparé." }, ds, sol, { mode: "express-rate", a: A, b: B });
}, ["Un taux compare deux unités différentes, et les deux unités restent dans le taux écrit.", "Écris d'abord le montant mesuré avec son unité, puis une barre oblique, puis le deuxième montant avec son unité."]);

// 7. L2, 3.2: represent a fractional percent on a grid.
E("u5-grid-fractional-percent", 5, ["3.2"], 1, "gen", function () {
  var fracs = [{ v: 0.25, w: "un quart" }, { v: 0.5, w: "une moitié" }, { v: 0.75, w: "trois quarts" }];
  var f = pick(fracs), base = pick([0, 1, 2, 3, 5, 6, 8, 9, 12, 15, 17, 21, 24, 28, 31, 35, 38, 42, 45, 52, 57, 63, 68, 74, 81, 90]);
  var p = base + f.v, pStr = fmtD(p, 2);
  var comp = 1 - f.v, compW = comp === 0.25 ? "un quart" : comp === 0.5 ? "une moitié" : "trois quarts";
  var corr = base === 0 ? "Ombrer " + f.w + " d'un carré" : "Ombrer " + base + " carrés entiers et " + f.w + " d'un autre carré";
  var third = f.v === 0.5
    ? (base === 0 ? "Ombrer une moitié de chacun de deux carrés" : "Ombrer " + base + " carrés entiers et une moitié de chacun de deux autres carrés")
    : (base === 0 ? "Ombrer " + compW + " d'un carré" : "Ombrer " + base + " carrés entiers et " + compW + " d'un autre carré");
  var thirdFb = f.v === 0.5 ? "Cela partage la moitié entre deux carrés, ce qui ombre un carré entier au total au lieu de la moitié d'un carré." : "Cela ombre le reste du dernier carré au lieu de la partie fractionnaire nommée par le pourcentage.";
  var cands = [
    { t: base === 0 ? "Ombrer un carré entier, et aucun autre carré" : "Ombrer " + (base + 1) + " carrés entiers, sans partie d'un autre carré", fb: "Cela arrondit le pourcentage au prochain carré entier et perd la partie fractionnaire." },
    { t: base === 0 ? "Ombrer aucun carré de la grille" : "Ombrer " + base + " carrés entiers seulement, et aucun autre carré", fb: "Cela enlève la partie fractionnaire du pourcentage ; une partie d'un autre carré est encore nécessaire." },
    { t: third, fb: thirdFb }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Chaque carré entier sur une grille de 100 vaut 1 %, et la partie qui reste ombre une partie d'un carré : \\[ \\begin{aligned} " + pStr + " \\% &= " + base + " \\% + " + fmtD(f.v, 2) + " \\% \\end{aligned} \\] Donc la représentation est : <b>" + corr + "</b>.";
  return mcq("On utilise une grille de 100 carrés pour modéliser un pourcentage. Chaque carré entier vaut 1 %. Comment \\(" + pStr + " \\%\\) est-il représenté sur la grille ?", { t: corr, fb: "Exact : la partie entière donne des carrés entiers et la partie fractionnaire donne une partie d'un autre carré." }, ds, sol, { mode: "grid-frac-pct", p: pStr });
}, ["Partage le pourcentage en sa partie entière et sa partie fractionnaire avant de penser aux carrés.", "Compte d'abord les carrés entiers à partir de la partie entière du pourcentage."]);

// 8. L2, 3.3: represent a percent over 100 using grids.
E("u5-grid-over-100", 5, ["3.3"], 1, "gen", function () {
  var grids = ri(1, 2), extra = ri(3, 95), p = grids * 100 + extra;
  var gw = grids === 1 ? "une grille entière" : "deux grilles entières";
  var corr = "Ombrer " + gw + " et " + extra + " carrés d'une autre grille";
  var cands = [
    { t: "Ombrer " + extra + " carrés d'une grille, sans ombrer de grille entière", fb: "Cela montre seulement la partie après les grilles entières ; les grilles entières elles-mêmes doivent aussi être ombrées." },
    { t: grids === 1 ? "Ombrer deux grilles entières, sans partie d'une autre grille" : "Ombrer trois grilles entières, sans partie d'une autre grille", fb: "Cela arrondit aux grilles entières seulement et ajoute des carrés que le pourcentage ne demande pas." },
    { t: "Ombrer " + gw + " et " + (100 - extra) + " carrés d'une autre grille", fb: "Cela ombre le complément sur la dernière grille au lieu des carrés de plus nommés par le pourcentage." },
    { t: "Ombrer " + p + " carrés sur une seule et même grille", fb: "Une grille contient seulement 100 carrés, donc un pourcentage aussi grand demande plus d'une grille." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Chaque grille contient 100 carrés, donc compte d'abord les centaines entières : \\[ \\begin{aligned} " + p + " \\% &= " + (grids * 100) + " \\% + " + extra + " \\% \\end{aligned} \\] Donc la représentation est : <b>" + corr + "</b>.";
  return mcq("On utilise des grilles de 100 pour modéliser un pourcentage. Chaque grille a 100 carrés et chaque carré vaut 1 %. Comment \\(" + p + " \\%\\) est-il représenté ?", { t: corr, fb: "Exact : les centaines entières remplissent des grilles entières et le reste remplit une partie d'une autre grille." }, ds, sol, { mode: "grid-over-100", p: p });
}, ["Compte d'abord les centaines entières, car chaque grille contient exactement 100 carrés.", "Trouve d'abord combien de grilles entières les centaines du pourcentage remplissent."]);

// 9. L2, 3.4: read a shaded grid in percent, decimal and fraction form.
E("u5-shaded-grid-read", 5, ["3.4"], 1, "gen", function () {
  var k = ri(4, 96); if (k === 50) k = 54;
  var g = u5gcd(k, 100), fn = k / g, fd = 100 / g;
  var u = 100 - k, gu = u5gcd(u, 100);
  function forms(p, frn, frd) { return fmtD(p, 0) + " %, " + fmtDF(p / 100, 2) + ", \\(" + FR(frn, frd) + "\\)"; }
  var corr = forms(k, fn, fd);
  var cands = [
    { t: forms(u, u / gu, 100 / gu), fb: "Cela décrit les carrés non ombrés ; la question porte sur la partie ombrée." },
    { t: fmtD(k, 0) + " %, " + fmtD(k / 10, 2) + ", \\(" + FR(fn, fd) + "\\)", fb: "Le nombre décimal là est dix fois trop grand ; un pourcentage est divisé par 100 pour donner son nombre décimal." },
    { t: fmtD(k, 0) + " %, " + fmtDF(k / 100, 2) + ", \\(" + FR(k, u) + "\\)", fb: "Cette fraction compare les carrés ombrés avec les carrés non ombrés ; une fraction partie-tout utilise la grille entière comme dénominateur." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Compte les carrés ombrés sur les 100 de la grille, puis convertis : \\[ \\begin{aligned} \\text{pourcentage} &= " + k + " \\% \\\\ \\text{décimal} &= " + k + " \\div 100 = " + fmtDF(k / 100, 2) + " \\\\ \\text{fraction} &= " + FR(k, 100) + " = " + FR(fn, fd) + " \\end{aligned} \\] Donc la partie ombrée, en pourcentage, en nombre décimal et en fraction, est <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre une grille de 100 carrés avec des carrés ombrés. Quelle rangée donne la partie ombrée en pourcentage, en nombre décimal et en fraction irréductible, dans cet ordre ?", { t: corr, fb: "Exact : le nombre sur 100 donne le pourcentage, et les autres formes suivent." }, ds, sol, { mode: "grid-read", k: k });
  q.figure = u5gridSVG(k);
  return q;
}, ["Compte d'abord les carrés ombrés ; sur 100, ce nombre est le pourcentage lui-même.", "Compte d'abord les carrés ombrés, puis divise par 100 pour le nombre décimal et réduis pour la fraction."]);

// 10. L2, 6.1, CR 3: percent of a number in context.
E("u5-percent-of-number", 5, ["6.1"], 1, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var pairs = [[20, 150], [25, 240], [30, 120], [40, 250], [50, 180], [60, 350], [75, 160], [80, 450], [15, 200], [35, 300], [90, 600], [10, 480], [45, 220], [55, 400], [65, 500], [70, 320], [85, 700], [95, 900], [5, 640], [12, 350], [18, 450], [22, 550]];
    var pr = pick(pairs), p = pr[0], W = pr[1], ans = W * p / 100;
    var ctxs = [
      "Dans un sondage, " + p + " % de " + W + " élèves ont dit qu'ils marchent pour aller à l'école. Combien d'élèves ont dit qu'ils marchent pour aller à l'école ?",
      "Une équipe de hockey a marqué des buts sur " + p + " % de ses " + W + " tirs au but cette saison. Combien de buts l'équipe a-t-elle marqués ?",
      "Un magasin a vendu " + p + " % de " + W + " billets de concert dans la première heure. Combien de billets ont été vendus dans la première heure ?"
    ];
    var prompt = pick(ctxs);
    var sol = "Trouve le pourcentage du montant total : \\[ \\begin{aligned} " + p + " \\% \\text{ de } " + W + " &= " + fmtD(p / 100, 2) + " \\times " + W + " \\\\ &= " + fmtD(ans, 0) + " \\end{aligned} \\] Donc la réponse est <b>" + fmtD(ans, 0) + "</b>.";
    return numq(prompt, ans, 0.01, sol, { mode: "pct-of-std", p: p, w: W });
  }
  if (mode === 1) {
    var pairs2 = [[110, 200], [120, 250], [125, 160], [130, 300], [150, 240], [175, 120], [200, 90], [140, 350], [115, 400], [135, 500], [160, 450], [180, 600], [225, 320], [250, 280]];
    var pr2 = pick(pairs2), p2 = pr2[0], W2 = pr2[1], ans2 = W2 * p2 / 100;
    var prompt2 = "L'an passé, une équipe de sentier a débroussaillé " + W2 + " m de sentier. Cette année, l'équipe a débroussaillé " + p2 + " % autant de sentier que l'an passé. Combien de mètres de sentier l'équipe a-t-elle débroussaillés cette année ?";
    var sol2 = "Un pourcentage de plus de 100 % donne un montant plus grand que le tout auquel il est comparé : \\[ \\begin{aligned} " + p2 + " \\% \\text{ de } " + W2 + " &= " + fmtD(p2 / 100, 2) + " \\times " + W2 + " \\\\ &= " + fmtD(ans2, 0) + " \\end{aligned} \\] Donc l'équipe a débroussaillé <b>" + fmtD(ans2, 0) + " m</b>.";
    return numq(prompt2, ans2, 0.01, sol2, { mode: "pct-of-over", p: p2, w: W2 });
  }
  var pairs3 = [[5, 4000], [4, 5000], [8, 2000], [5, 8000], [2, 10000], [8, 6000], [4, 12000], [2, 15000], [5, 20000], [8, 9000], [4, 25000], [2, 30000]];
  var pr3 = pick(pairs3), p10 = pr3[0], W3 = pr3[1], ans3 = W3 * p10 / 1000;
  var pStr3 = fmtD(p10 / 10, 1);
  var prompt3 = "Une ville a " + fmtD(W3) + " habitants. Environ " + pStr3 + " % des habitants sont nés un jour férié. Environ combien d'habitants sont nés un jour férié ?";
  var sol3 = "Un pourcentage sous 1 % est une petite fraction du tout : \\[ \\begin{aligned} " + pStr3 + " \\% \\text{ de } " + fmtD(W3) + " &= " + fmtD(p10 / 1000, 4) + " \\times " + fmtD(W3) + " \\\\ &= " + fmtD(ans3, 0) + " \\end{aligned} \\] Donc environ <b>" + fmtD(ans3, 0) + " habitants</b> sont nés un jour férié.";
  return numq(prompt3, ans3, 0.01, sol3, { mode: "pct-of-small", p: pStr3, w: W3 });
}, ["Change d'abord le pourcentage en nombre décimal, puis multiplie par le montant total.", "Écris d'abord le pourcentage en nombre décimal en le divisant par 100."]);

// 11. L2, 6.1, CR 3: find the whole given a part and a percent.
E("u5-find-the-whole", 5, ["6.1"], 2, "gen", function () {
  var pool = [[25, 60], [20, 80], [30, 90], [40, 150], [50, 70], [75, 120], [80, 200], [10, 240], [60, 300], [90, 400], [15, 200], [35, 260], [12, 250], [16, 150], [18, 200], [22, 150], [28, 250], [32, 200], [38, 150], [42, 200], [48, 250], [52, 200], [56, 150], [64, 200], [72, 250], [84, 150], [88, 200], [45, 180], [65, 140], [85, 220], [55, 160], [95, 300]];
  var pr = pick(pool), p = pr[0], W = pr[1], part = W * p / 100;
  var ctxs = [
    { q: part + " élèves représentent " + p + " % des élèves d'une école. Combien d'élèves y a-t-il dans l'école ?", unit: "élèves" },
    { q: "Une équipe a marqué " + part + " points, ce qui est " + p + " % des points qu'il lui faut pour une bannière. Combien de points l'équipe doit-elle marquer en tout ?", unit: "points" },
    { q: "Après une vente du matin, il restait " + part + " billets non vendus, et c'est " + p + " % des billets imprimés. Combien de billets ont été imprimés ?", unit: "billets" }
  ];
  var cx = pick(ctxs);
  var sol = "La partie et son pourcentage donnent le tout quand la partie est divisée par le pourcentage en nombre décimal : \\[ \\begin{aligned} \\text{total} &= " + part + " \\div " + fmtD(p / 100, 2) + " \\\\ &= " + W + " \\end{aligned} \\] Donc le tout est <b>" + W + " " + cx.unit + "</b>.";
  return numq(cx.q, W, 0.01, sol, { mode: "find-whole", p: p, part: part });
}, ["Le montant donné est seulement le pourcentage nommé du tout, donc le tout est plus grand.", "Écris d'abord le pourcentage en nombre décimal, puis divise la partie par ce nombre décimal."]);

// 12. L2, 6.2, CR 3: combined percents, discount then HST.
E("u5-discount-then-tax", 5, ["6.2"], 2, "gen", function () {
  var items = ["veste d'hiver", "casque de vélo", "paire de raquettes", "sac à dos d'école", "paire de gants de curling", "manteau de pluie"];
  var item = pick(items), P = pick([60, 80, 100, 120, 160, 200, 240, 300, 400]), d = pick([10, 20, 25, 30, 40, 50]);
  var sale = P * (1 - d / 100), fin = u5r2(sale * 1.15), tax = u5r2(fin - sale);
  var sol = "Applique d'abord le rabais, puis ajoute la TVH de 15 % au prix de solde : \\[ \\begin{aligned} \\text{prix de solde} &= " + fmtDF(P, 2) + " \\times " + fmtD(1 - d / 100, 2) + " = " + fmtDF(sale, 2) + " \\\\ \\text{prix final} &= " + fmtDF(sale, 2) + " \\times 1,15 = " + fmtDF(fin, 2) + " \\end{aligned} \\] Donc le prix final est <b>" + fmtDF(fin, 2) + " $</b>.";
  return numq("Un magasin vend l'article suivant : " + item + ", au prix de " + fmtDF(P, 2) + " $. L'article est en solde avec " + d + " % de rabais. La TVH de 15 % est ensuite ajoutée au prix de solde. Quel est le prix final, en dollars ?", fin, 0.01, sol, { mode: "disc-tax", p: P, d: d });
}, ["Les pourcentages combinés agissent l'un après l'autre, et le deuxième pourcentage agit sur le nouveau montant.", "Enlève d'abord le rabais du plein prix pour obtenir le prix de solde."]);

// 13. L2, 6.3: percent of a percent.
E("u5-percent-of-percent", 5, ["6.3"], 1, "gen", function () {
  var A = pick([20, 30, 40, 50, 60, 70, 80, 90]), B = pick([20, 30, 40, 50, 60, 70, 80, 90]);
  var ans = A * B / 100;
  var ctxs = [
    { q: "Dans une école, " + A + " % des élèves prennent l'autobus. Parmi les élèves qui prennent l'autobus, " + B + " % prennent l'autobus 4. Quel pourcentage de tous les élèves prend l'autobus 4 ?", thing: "prennent l'autobus 4" },
    { q: "Dans une équipe, " + A + " % des joueurs sont en 8e année. Parmi ces joueurs de 8e année, " + B + " % jouent en défense. Quel pourcentage de toute l'équipe sont des joueurs de 8e année qui jouent en défense ?", thing: "sont des joueurs de 8e année qui jouent en défense" },
    { q: "Dans une bibliothèque, " + A + " % des livres sont des documentaires. Parmi les documentaires, " + B + " % sont sur les animaux. Quel pourcentage de tous les livres sont des documentaires sur les animaux ?", thing: "sont des documentaires sur les animaux" }
  ];
  var cx = pick(ctxs);
  var cands = [
    { t: fmtD(A + B, 0) + " %", fb: "Cela additionne les deux pourcentages ; le deuxième pourcentage agit seulement sur le premier groupe, donc les pourcentages sont multipliés, pas additionnés." },
    { t: fmtD(B, 0) + " %", fb: "C'est le deuxième pourcentage seul ; il décrit seulement le plus petit groupe, pas le groupe entier." },
    { t: fmtD(A, 0) + " %", fb: "C'est le premier pourcentage seul ; il ne réduit pas le groupe une deuxième fois." },
    { t: fmtD(Math.abs(A - B), 0) + " %", fb: "Cela soustrait les deux pourcentages ; trouver un pourcentage d'un pourcentage demande une multiplication." }
  ];
  var ds = u5pick3(fmtD(ans, 0) + " %", cands);
  var sol = "Un pourcentage d'un pourcentage multiplie les deux nombres décimaux : \\[ \\begin{aligned} " + fmtD(A / 100, 2) + " \\times " + fmtD(B / 100, 2) + " &= " + fmtD(ans / 100, 4) + " \\\\ &= " + fmtD(ans, 0) + " \\% \\end{aligned} \\] Donc <b>" + fmtD(ans, 0) + " %</b> du groupe entier " + cx.thing + ".";
  return mcq(cx.q, { t: fmtD(ans, 0) + " %", fb: "Exact : le deuxième pourcentage est pris du premier groupe, donc les nombres décimaux se multiplient." }, ds, sol, { mode: "pct-of-pct", a: A, b: B });
}, ["Le deuxième pourcentage agit seulement sur le groupe que le premier pourcentage a choisi.", "Change d'abord les deux pourcentages en nombres décimaux, puis multiplie-les."]);

// 14. L2, 3.9: express a three-term ratio from a context.
E("u5-three-term-ratio", 5, ["3.9"], 1, "gen", function () {
  var ctxs = [
    { n: ["pots de peinture rouge", "pots de peinture jaune", "pots de peinture blanche"] }, { n: ["pièces de 5 cents", "pièces de 10 cents", "pièces de 25 cents"] },
    { n: ["pommes", "poires", "prunes"] }, { n: ["tambours", "guitares", "violons"] },
    { n: ["élèves débutants", "élèves intermédiaires", "élèves avancés"] }, { n: ["sacs de sable", "sacs de gravier", "sacs de ciment"] }
  ];
  var cx = pick(ctxs), vals = [3, 4, 5], att = 0;
  do { vals = [ri(2, 11), ri(2, 11), ri(2, 11)]; att++; } while (u5gcd(u5gcd(vals[0], vals[1]), vals[2]) !== 1 && att < 80);
  if (u5gcd(u5gcd(vals[0], vals[1]), vals[2]) !== 1) vals = [2, 3, 5];
  var a = vals[0], b = vals[1], c = vals[2], tot = a + b + c;
  var corr = a + ":" + b + ":" + c;
  var cands = [
    { t: c + ":" + b + ":" + a, fb: "Cela renverse l'ordre ; les termes doivent suivre l'ordre où les groupes sont nommés." },
    { t: a + ":" + b + ":" + tot, fb: "Cela met le total à la place du troisième groupe ; le troisième terme est le nombre du troisième groupe." },
    { t: a + ":" + c + ":" + b, fb: "Cela échange le deuxième et le troisième groupe ; vérifie l'ordre où les groupes sont nommés." },
    { t: b + ":" + a + ":" + c, fb: "Cela échange le premier et le deuxième groupe ; vérifie l'ordre où les groupes sont nommés." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Écris les trois nombres dans l'ordre où les groupes sont nommés : \\[ \\begin{aligned} " + cx.n[0] + " : " + cx.n[1] + " : " + cx.n[2] + " &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] Donc le rapport à trois termes est <b>" + corr + "</b>.";
  return mcq("Une collection contient " + a + " " + cx.n[0] + ", " + b + " " + cx.n[1] + " et " + c + " " + cx.n[2] + ". Quel est le rapport de " + cx.n[0] + " à " + cx.n[1] + " à " + cx.n[2] + " ?", { t: corr, fb: "Exact : les trois nombres apparaissent une fois chacun, dans l'ordre nommé." }, ds, sol, { mode: "three-term", a: a, b: b, c: c });
}, ["Un rapport à trois termes contient les trois nombres, dans l'ordre exact où les groupes sont nommés.", "Écris d'abord les trois nombres en ordre, puis joins-les avec des deux-points."]);

// 15. L2, 3.10: part-to-part ratio as a part-to-whole fraction.
/* TRANSLATOR NOTES
   Chunk: Math 8, Unit 5 second half (Percent, Ratio and Rate), entries
   u5-part-to-whole-fraction to u5-mixed-forms-order (16 entries).
   Translated per RULES.md and GLOSSARY.md. Unit title in glossary:
   Les pourcentages, les rapports et les taux. Terms used: rapport,
   taux, taux unitaire, pourcentage.

   Judgement calls (glossary silent or wording rebuilt):
   - "whole" in part-to-whole rendered "entier" (partie a entier),
     including the TeX label \text{entier}.
   - "scale" (ratio scale factor) rendered "facteur", TeX label
     \text{facteur}; "one part" rendered "une partie".
   - Context nouns rebuilt with articles in the solution sentences
     (les jetons rouges, les garçons, les victoires, etc.) so agreement
     survives the random context sets; prompts use "des ... aux ...".
   - "hose" rendered "tuyau", "scoops" rendered "pelletées".
   - "Pack" rendered "paquet"; better-buy items carry French thing
     and unit names (barres granola/barre, boîtes de jus/boîte, etc.).

   FMT-GEOM lines left as fmt(: none. This chunk has no SVG or figure
   helpers, so every display fmt( became fmtD( and every fmtF( became
   fmtDF(. Money is amount then " $", percent is always spaced " %",
   including "\\ %" inside math delimiters.

   Literal formatted numbers in static prose: percent literals are
   all spaced (p. ex. 100 % in feedback is generated, not literal);
   dollar literals in static prose: 12 $ and 9 $ in
   u5-identify-rate-example, 36 $ in u5-context-for-rate-ab.
   No thousands literals in static prose; generated values go
   through fmtD/fmtDF.

   Unsure about: nothing blocking. "Entier" for whole and "facteur"
   for scale are working choices where the glossary is silent.
*/
E("u5-part-to-whole-fraction", 5, ["3.10"], 1, "gen", function () {
  var ctxs = [
    { a: "jetons rouges", b: "jetons bleus", first: "les jetons rouges" }, { a: "garçons", b: "filles", first: "les garçons" },
    { a: "victoires", b: "défaites", first: "les victoires" }, { a: "livres de fiction", b: "livres documentaires", first: "les livres de fiction" }
  ];
  var cx = pick(ctxs), a = ri(2, 14), b = ri(2, 14), att2 = 0;
  while (a === b && att2 < 60) { b = ri(2, 14); att2++; }
  if (a === b) b = a + 1;
  var tot = a + b;
  var g = u5gcd(a, tot), corr = "\\(" + FR(a / g, tot / g) + "\\)";
  var gb = u5gcd(b, tot);
  var cands = [
    { t: "\\(" + FR(a, b) + "\\)", fb: "C'est le rapport partie à partie écrit comme une fraction. Une fraction partie à entier demande le total au dénominateur." },
    { t: "\\(" + FR(b / gb, tot / gb) + "\\)", fb: "C'est la part du deuxième groupe. La question demande le premier groupe." },
    { t: "\\(" + FR(tot, a) + "\\)", fb: "Cela inverse la fraction. La partie va au numérateur et l'entier au dénominateur." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "L'entier est la somme des deux parties, et la fraction met la partie sur l'entier : \\[ \\begin{aligned} \\text{entier} &= " + a + " + " + b + " = " + tot + " \\\\ \\text{fraction} &= " + FR(a, tot) + " = " + FR(a / g, tot / g) + " \\end{aligned} \\] Donc la fraction que forment " + cx.first + " est <b>" + corr + "</b>.";
  return mcq("Le rapport des " + cx.a + " aux " + cx.b + " dans un ensemble est de " + a + ":" + b + ". Quelle fraction de l'ensemble entier forment les " + cx.a + " ? Donne la fraction sous sa forme la plus simple.", { t: corr, fb: "Exact : la première partie est sur le total des deux parties, puis on réduit." }, ds, sol, { mode: "part-whole", a: a, b: b });
}, ["Partie à entier veut dire que le dénominateur est la somme des deux parties, pas l'autre partie.", "Additionne d'abord les deux termes du rapport pour obtenir l'entier."]);

// 16. L2, 3.11: express a ratio as a percent.
E("u5-ratio-as-percent", 5, ["3.11"], 1, "gen", function () {
  var ctxs = [
    { a: "victoires", b: "défaites", first: "les victoires" }, { a: "billes rouges", b: "billes vertes", first: "les billes rouges" },
    { a: "jours ensoleillés", b: "jours nuageux", first: "les jours ensoleillés" }, { a: "choix de fiction", b: "choix documentaires", first: "les choix de fiction" }
  ];
  var cx = pick(ctxs), T = pick([5, 10, 20, 25, 50]), a = ri(1, T - 1);
  if (a * 2 === T) a += 1;
  var b = T - a;
  var pct = a * 100 / T, comp = 100 - pct;
  var c1t = fmtD(u5r2(a / b * 100), 1) + " %";
  var c2t = (c1t.indexOf(",") >= 0) ? fmtDF(comp, 1) + " %" : fmtD(comp, 1) + " %";
  var cands = [
    { t: c1t, fb: "Cela divise la première partie par la deuxième partie. Un pourcentage de l'entier divise la première partie par le total." },
    { t: c2t, fb: "C'est le pourcentage du deuxième groupe. La question demande le premier groupe." },
    { t: fmtD(a, 0) + " %", fb: "Cela utilise le nombre lui-même comme pourcentage. Il faut d'abord comparer le nombre au total." },
    { t: fmtD(pct / 10, 2) + " %", fb: "C'est dix fois trop petit. On multiplie la fraction de l'entier par 100 pour obtenir un pourcentage." }
  ];
  var ds = u5pick3(fmtD(pct, 1) + " %", cands);
  var sol = "Le pourcentage est la première partie sur l'entier, fois 100 : \\[ \\begin{aligned} \\text{entier} &= " + a + " + " + b + " = " + T + " \\\\ \\text{pourcentage} &= " + FR(a, T) + " \\times 100 = " + fmtD(pct, 1) + " \\% \\end{aligned} \\] Donc " + cx.first.trim() + " forment <b>" + fmtD(pct, 1) + " %</b> de l'entier.";
  return mcq("Le rapport des " + cx.a + " aux " + cx.b + " est de " + a + ":" + b + ". Quel pourcentage de l'entier forment les " + cx.a + " ?", { t: fmtD(pct, 1) + " %", fb: "Exact : on divise la première partie par le total, puis on multiplie par 100." }, ds, sol, { mode: "ratio-pct", a: a, b: b });
}, ["Un terme du rapport devient un pourcentage seulement après comparaison avec l'entier, pas avec l'autre terme.", "Additionne d'abord les termes pour obtenir l'entier, puis divise le premier terme par l'entier."]);

// 17. L2, 3.13, var: explain the meaning of a/b in a ratio context.
E("u5-meaning-of-ratio-ab", 5, ["3.13"], 1, "var", varset([
  function () {
    var sol = "Sous forme de rapport, les deux nombres comparent deux quantités distinctes : \\[ \\begin{aligned} " + FR(2, 3) + " &\\text{ veut dire } 2 \\text{ pour } 3 \\end{aligned} \\] Donc cela veut dire <b>pour chaque 2 tasses de sirop, il y a 3 tasses d'eau</b>.";
    return mcq("Dans un mélange de jus, le rapport du sirop à l'eau est écrit \\(" + FR(2, 3) + "\\). Que veut dire ce rapport ?", { t: "Pour chaque 2 tasses de sirop, il y a 3 tasses d'eau.", fb: "Exact : le numérateur et le dénominateur sont les deux quantités comparées, dans l'ordre." }, [
      { t: "Le sirop forme 2 des 3 tasses du mélange entier.", fb: "Cela lit la fraction comme partie à entier. Ici, les deux nombres comparent le sirop et l'eau directement." },
      { t: "Pour chaque 3 tasses de sirop, il y a 2 tasses d'eau.", fb: "Cela inverse les deux quantités. Le sirop est nommé en premier, donc sa quantité vient en premier." },
      { t: "Le mélange entier contient 3 tasses en tout.", fb: "Le 3 est la quantité d'eau dans la comparaison, pas la taille du mélange entier." }
    ], sol, { mode: "meaning-23" });
  },
  function () {
    var sol = "La fraction compare le premier groupe avec le deuxième groupe : \\[ \\begin{aligned} " + FR(4, 5) + " &\\text{ veut dire } 4 \\text{ pour } 5 \\end{aligned} \\] Donc cela veut dire <b>pour chaque 4 garçons à l'entraînement, il y a 5 filles à l'entraînement</b>.";
    return mcq("À un entraînement, le rapport des garçons aux filles est écrit \\(" + FR(4, 5) + "\\). Que veut dire ce rapport ?", { t: "Pour chaque 4 garçons à l'entraînement, il y a 5 filles à l'entraînement.", fb: "Exact : les deux nombres sont les tailles des deux groupes, dans l'ordre nommé." }, [
      { t: "Les garçons forment 4 des 5 élèves à l'entraînement.", fb: "Cela lit la fraction comme partie à entier. Ici, les nombres comparent les deux groupes entre eux." },
      { t: "Pour chaque 5 garçons à l'entraînement, il y a 4 filles à l'entraînement.", fb: "Cela inverse les groupes. Les garçons sont nommés en premier, donc leur nombre vient en premier." },
      { t: "Il y a 5 élèves en tout à l'entraînement.", fb: "Le 5 est le nombre de filles dans le groupe de comparaison, pas le total à l'entraînement." }
    ], sol, { mode: "meaning-45" });
  },
  function () {
    var sol = "Une fraction de rapport garde les deux quantités et l'ordre où elles sont nommées : \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ veut dire } 5 \\text{ pour } 2 \\end{aligned} \\] Donc cela veut dire <b>pour chaque 5 tasses de farine, il y a 2 tasses de sucre</b>.";
    return mcq("Dans une recette, le rapport de la farine au sucre est écrit \\(" + FR(5, 2) + "\\). Que veut dire ce rapport ?", { t: "Pour chaque 5 tasses de farine, il y a 2 tasses de sucre.", fb: "Exact : la farine est comparée au sucre, avec les deux quantités dans l'ordre." }, [
      { t: "La farine forme 5 des 2 tasses de la recette.", fb: "Une partie ne peut pas être plus grande que son entier de cette façon. Ici, les nombres comparent deux ingrédients entre eux." },
      { t: "Pour chaque 2 tasses de farine, il y a 5 tasses de sucre.", fb: "Cela inverse les ingrédients. La farine est nommée en premier dans le rapport." },
      { t: "La recette utilise 2 tasses en tout.", fb: "Le 2 est la quantité de sucre dans la comparaison, pas la quantité totale de la recette." }
    ], sol, { mode: "meaning-52" });
  },
  function () {
    var sol = "Chaque nombre du rapport appartient à une des deux couleurs comparées : \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ veut dire } 3 \\text{ pour } 4 \\end{aligned} \\] Donc cela veut dire <b>pour chaque 3 jetons rouges, il y a 4 jetons bleus</b>.";
    return mcq("Dans un bac, le rapport des jetons rouges aux jetons bleus est écrit \\(" + FR(3, 4) + "\\). Que veut dire ce rapport ?", { t: "Pour chaque 3 jetons rouges, il y a 4 jetons bleus.", fb: "Exact : le rapport compare le nombre rouge avec le nombre bleu, dans cet ordre." }, [
      { t: "Les jetons rouges forment 3 des 4 jetons du bac.", fb: "Cela lit la fraction comme partie à entier. Ici, le 4 est le nombre bleu, pas le total." },
      { t: "Pour chaque 4 jetons rouges, il y a 3 jetons bleus.", fb: "Cela inverse les couleurs. Le rouge est nommé en premier, donc son nombre vient en premier." },
      { t: "Il y a 4 jetons en tout dans le bac.", fb: "Le 4 est le nombre bleu dans la comparaison, pas le nombre total de jetons." }
    ], sol, { mode: "meaning-34" });
  },
  function () {
    var sol = "Le rapport relie les deux distances qui vont avec un tour complet : \\[ \\begin{aligned} " + FR(7, 5) + " &\\text{ veut dire } 7 \\text{ pour } 5 \\end{aligned} \\] Donc cela veut dire <b>pour chaque 7 m que la roue avant parcourt, la roue arrière parcourt 5 m dans la même comparaison</b>.";
    return mcq("Un tableau d'engrenages écrit le rapport de la distance de la roue avant à la distance de la roue arrière sous la forme \\(" + FR(7, 5) + "\\). Que veut dire ce rapport ?", { t: "Pour chaque 7 m de distance de la roue avant, il y a 5 m de distance de la roue arrière.", fb: "Exact : les deux nombres comparent les deux distances directement, dans l'ordre nommé." }, [
      { t: "La distance de la roue avant est 7 des 5 m parcourus en tout.", fb: "Cela lit la fraction comme partie à entier. Le 5 est la deuxième distance, pas un total." },
      { t: "Pour chaque 5 m de distance de la roue avant, il y a 7 m de distance de la roue arrière.", fb: "Cela inverse les deux roues. La roue avant est nommée en premier." },
      { t: "Les deux roues parcourent 5 m en tout.", fb: "Le 5 appartient à la distance de la roue arrière dans la comparaison, pas à un total." }
    ], sol, { mode: "meaning-75" });
  }
]), ["Dans un rapport, une fraction compare deux quantités entre elles, pas une partie avec un entier.", "Nomme d'abord à quelle quantité appartient le nombre du haut et à quelle quantité appartient le nombre du bas."]);

// 18. L2, 3.15, var: provide a context where a/b represents a ratio.
E("u5-context-for-ratio-ab", 5, ["3.15"], 1, "var", varset([
  function () {
    var sol = "Un rapport compare deux quantités distinctes de même nature : \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ comme rapport veut dire } 3 \\text{ pour } 4 \\end{aligned} \\] Donc le contexte de rapport est <b>un bac avec 3 stylos rouges pour chaque 4 stylos bleus</b>.";
    return mcq("Dans quel contexte \\(" + FR(3, 4) + "\\) représente-t-il un rapport ?", { t: "Un bac contient 3 stylos rouges pour chaque 4 stylos bleus.", fb: "Exact : deux groupes distincts, les stylos rouges et les stylos bleus, sont comparés entre eux." }, [
      { t: "Trois des 4 tranches d'une pizza ont du fromage.", fb: "C'est une partie d'une pizza entière, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Une classe partage 3 pizzas également entre 4 élèves de la classe.", fb: "C'est une situation de partage par division, pas une comparaison de deux groupes." },
      { t: "Une voiture parcourt 3 km en 4 minutes sur une route.", fb: "Cela compare deux unités différentes, la distance et le temps, donc c'est une situation de taux." }
    ], sol, { mode: "ctx-ratio-34" });
  },
  function () {
    var sol = "Les deux nombres doivent nommer deux groupes comparés : \\[ \\begin{aligned} " + FR(5, 3) + " &\\text{ comme rapport veut dire } 5 \\text{ pour } 3 \\end{aligned} \\] Donc le contexte de rapport est <b>une étagère avec 5 romans pour chaque 3 bandes dessinées</b>.";
    return mcq("Dans quel contexte \\(" + FR(5, 3) + "\\) représente-t-il un rapport ?", { t: "Une étagère contient 5 romans pour chaque 3 bandes dessinées.", fb: "Exact : les romans et les bandes dessinées sont deux groupes distincts comparés." }, [
      { t: "Cinq des 3 pages assignées pour les devoirs ont été lues hier soir.", fb: "Une partie ne peut pas être 5 de 3 pages de cette façon. Ici, les nombres ne comparent pas deux groupes." },
      { t: "Un groupe partage 5 barres granola entre 3 amis du groupe.", fb: "C'est une division de partage, pas une comparaison de deux groupes." },
      { t: "Un tuyau remplit 5 L en 3 minutes à la piscine.", fb: "Cela compare les litres et les minutes, deux unités différentes, donc c'est une situation de taux." }
    ], sol, { mode: "ctx-ratio-53" });
  },
  function () {
    var sol = "Les victoires et les défaites sont deux résultats distincts comparés : \\[ \\begin{aligned} " + FR(7, 2) + " &\\text{ comme rapport veut dire } 7 \\text{ pour } 2 \\end{aligned} \\] Donc le contexte de rapport est <b>une équipe avec 7 victoires pour chaque 2 défaites</b>.";
    return mcq("Dans quel contexte \\(" + FR(7, 2) + "\\) représente-t-il un rapport ?", { t: "Une équipe a 7 victoires pour chaque 2 défaites cette saison.", fb: "Exact : les victoires et les défaites sont deux nombres distincts comparés entre eux." }, [
      { t: "Sept des 2 périodes d'un match de hockey ont été sans point du tout.", fb: "Une partie ne peut pas être 7 de 2 périodes de cette façon. Ici, les nombres ne comparent pas deux groupes." },
      { t: "Sept joueurs partagent 2 bouteilles d'eau à l'entraînement.", fb: "C'est une situation de partage, pas une comparaison de deux groupes." },
      { t: "Une surfaceuse couvre 7 m en 2 secondes sur la glace.", fb: "Cela compare les mètres et les secondes, deux unités différentes, donc c'est une situation de taux." }
    ], sol, { mode: "ctx-ratio-72" });
  },
  function () {
    var sol = "Deux types de plantes dans le même jardin sont comparés directement : \\[ \\begin{aligned} " + FR(2, 5) + " &\\text{ comme rapport veut dire } 2 \\text{ pour } 5 \\end{aligned} \\] Donc le contexte de rapport est <b>un jardin avec 2 rosiers pour chaque 5 parcelles de tulipes</b>.";
    return mcq("Dans quel contexte \\(" + FR(2, 5) + "\\) représente-t-il un rapport ?", { t: "Un jardin a 2 rosiers pour chaque 5 parcelles de tulipes.", fb: "Exact : deux groupes distincts de plantes sont comparés entre eux." }, [
      { t: "Deux des 5 rangées du jardin sont plantées de roses.", fb: "C'est une partie d'un jardin entier, une fraction partie à entier." },
      { t: "Deux jardiniers partagent 5 arrosoirs.", fb: "C'est une situation de partage, pas une comparaison de deux groupes." },
      { t: "La pluie tombe de 2 cm en 5 heures pendant une tempête d'automne.", fb: "Cela compare les centimètres et les heures, deux unités différentes, donc c'est une situation de taux." }
    ], sol, { mode: "ctx-ratio-25" });
  },
  function () {
    var sol = "Deux types de chansons dans la même liste sont comparés entre eux : \\[ \\begin{aligned} " + FR(4, 9) + " &\\text{ comme rapport veut dire } 4 \\text{ pour } 9 \\end{aligned} \\] Donc le contexte de rapport est <b>une liste avec 4 chansons rock pour chaque 9 chansons pop</b>.";
    return mcq("Dans quel contexte \\(" + FR(4, 9) + "\\) représente-t-il un rapport ?", { t: "Une liste contient 4 chansons rock pour chaque 9 chansons pop.", fb: "Exact : les chansons rock et les chansons pop sont deux groupes distincts comparés." }, [
      { t: "Quatre des 9 chansons d'un album de musique sont des chansons rock.", fb: "C'est une partie d'un album entier, une fraction partie à entier." },
      { t: "Quatre chanteurs partagent 9 microphones sur scène.", fb: "C'est une situation de partage, pas une comparaison de deux groupes." },
      { t: "Un haut-parleur joue 4 chansons en 9 minutes.", fb: "Cela compare les chansons et les minutes, deux unités différentes, donc c'est une situation de taux." }
    ], sol, { mode: "ctx-ratio-49" });
  }
]), ["Un contexte de rapport compare deux quantités distinctes. Une partie d'un entier et une comparaison d'unités différentes sont des idées différentes.", "Vérifie d'abord ce que les deux nombres décrivent : deux groupes, un entier, ou deux unités différentes."]);

// 19. L2, 3.12: identify a ratio from a real-life example and record it in simplest form.
E("u5-identify-ratio-simplest", 5, ["3.12"], 1, "gen", function () {
  var ctxs = [
    { s: "Un comptage de plateaux de cafétéria trouve {A} boîtes de jus et {B} cartons de lait sur la ligne du dîner.", a: "boîtes de jus", b: "cartons de lait" },
    { s: "Un sondage sur les animaux compte {A} chiens et {B} chats dans un quartier.", a: "chiens", b: "chats" },
    { s: "Un comptage de stationnement trouve {A} voitures et {B} camionnettes avant un match.", a: "voitures", b: "camionnettes" },
    { s: "Un inventaire de bibliothèque de classe compte {A} albums et {B} livres à chapitres sur une étagère.", a: "albums", b: "livres à chapitres" },
    { s: "Une cantine d'aréna vend {A} chocolats chauds et {B} thés pendant l'entracte.", a: "chocolats chauds", b: "thés" },
    { s: "Un groupe de randonnée compte {A} adultes et {B} jeunes lors d'une randonnée du samedi.", a: "adultes", b: "jeunes" }
  ];
  var cx = pick(ctxs);
  var basePairs = [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 7], [2, 5], [4, 7], [5, 3], [7, 4], [3, 2], [5, 4]];
  var bp = pick(basePairs), m = ri(2, 6), A = bp[0] * m, B = bp[1] * m;
  var corr = bp[0] + ":" + bp[1];
  var cands = [
    { t: A + ":" + B, fb: "C'est le rapport avec les nombres bruts. La question demande la forme la plus simple, donc divise les deux termes par " + m + "." },
    { t: bp[1] + ":" + bp[0], fb: "Cela inverse les deux groupes. L'ordre doit rester comme dans l'exemple." },
    { t: bp[0] + ":" + (bp[0] + bp[1]), fb: "Cela compare le premier groupe au total. Ici, un rapport compare les deux groupes entre eux." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Écris les nombres comme un rapport, puis divise les deux termes par leur facteur commun : \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + A + " : " + B + " \\\\ &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] Donc le rapport sous sa forme la plus simple est <b>" + corr + "</b>.";
  return mcq(cx.s.replace("{A}", A).replace("{B}", B) + " Quel est le rapport des " + cx.a + " aux " + cx.b + ", sous sa forme la plus simple ?", { t: corr, fb: "Exact : les nombres gardent leur ordre et on divise les deux termes par le même facteur commun." }, ds, sol, { mode: "identify-ratio", a: A, b: B });
}, ["Les nombres réels deviennent d'abord un rapport, et la forme la plus simple divise les deux termes par le même nombre.", "Écris d'abord le rapport avec les quantités comptées, dans l'ordre nommé."]);

// 20. L2, 6.28, CR 2: solve a ratio problem.
E("u5-ratio-problem-solve", 5, ["6.28"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var pairs = [[2, 3], [3, 5], [2, 5], [3, 4], [4, 7], [5, 3]];
    var pr = pick(pairs), a = pr[0], b = pr[1], s = ri(2, 9), given = a * s, ans = b * s;
    var ctxs = [
      "La peinture est mélangée selon le rapport " + a + ":" + b + " de peinture bleue à peinture blanche. Un lot utilise " + given + " L de peinture bleue. Combien de litres de peinture blanche le lot utilise-t-il ?",
      "Une recette de smoothie utilise des petits fruits et du yogourt selon le rapport " + a + ":" + b + ". Un grand lot utilise " + given + " tasses de petits fruits. Combien de tasses de yogourt le grand lot utilise-t-il ?",
      "Un mélange montagnard contient des arachides et des raisins secs selon le rapport " + a + ":" + b + ". Un sac est fait avec " + given + " g d'arachides. Combien de grammes de raisins secs y a-t-il dans le sac ?"
    ];
    var prompt = pick(ctxs);
    var sol = "Chaque partie du rapport représente la même quantité d'échelle : \\[ \\begin{aligned} \\text{facteur} &= " + given + " \\div " + a + " = " + s + " \\\\ \\text{deuxième quantité} &= " + b + " \\times " + s + " = " + ans + " \\end{aligned} \\] Donc la deuxième quantité est <b>" + ans + "</b>.";
    return numq(prompt, ans, 0.01, sol, { mode: "ratio-scale",shape:"ratio-scale", a: a, b: b });
  }
  var pairs2 = [[3, 2], [5, 3], [4, 3], [7, 5], [3, 5], [5, 2]];
  var pr2 = pick(pairs2), a2 = pr2[0], b2 = pr2[1], s2 = ri(2, 8), tot = (a2 + b2) * s2, ans2 = a2 * s2;
  var ctxs2 = [
    "Deux cousins se partagent " + tot + " autocollants selon le rapport " + a2 + ":" + b2 + ", le cousin le plus âgé recevant la première part. Combien d'autocollants le cousin le plus âgé reçoit-il ?",
    "Un ruban de " + tot + " cm est coupé en deux morceaux selon le rapport " + a2 + ":" + b2 + ". Quelle est la longueur du premier morceau, en centimètres ?",
    "Un fonds de classe de " + tot + " $ est partagé entre une sortie scolaire et des fournitures selon le rapport " + a2 + ":" + b2 + ", la sortie scolaire recevant la première part. Combien de dollars vont à la sortie scolaire ?"
  ];
  var prompt2 = pick(ctxs2);
  var sol2 = "Additionne les parties du rapport pour trouver la valeur d'une partie, puis prends la première part : \\[ \\begin{aligned} \\text{une partie} &= " + tot + " \\div " + (a2 + b2) + " = " + s2 + " \\\\ \\text{première part} &= " + a2 + " \\times " + s2 + " = " + ans2 + " \\end{aligned} \\] Donc la première part est <b>" + ans2 + "</b>.";
  return numq(prompt2, ans2, 0.01, sol2, { mode: "ratio-share",shape:"ratio-share", a: a2, b: b2 });
}, ["Trouve d'abord la valeur d'une partie du rapport. Chaque partie du rapport a cette même valeur.", "Trouve d'abord le facteur ou la valeur d'une partie à partir de la quantité donnée."]);

// 21. L2, 3.17: identify and describe a rate from a real-life example.
E("u5-identify-rate-example", 5, ["3.17"], 1, "gen", function () {
  var tmpls = [
    { s: "Maya a parcouru {A} km en {B} h sur un sentier côtier et a payé des frais de sentier de 12 $.", A: [12, 60], B: [2, 6], corr: function (A, B) { return A + " km en " + B + " h"; }, rev: function (A, B) { return B + " h en " + A + " km"; }, wrong: "12 dollars pour les frais de sentier", wfb: "Les frais sont un seul montant, sans deuxième montant à comparer, donc ce n'est pas le taux dans cet exemple." },
    { s: "Une pompe a déplacé {A} L d'eau en {B} min pendant qu'une équipe de 6 travailleurs regardait.", A: [20, 90], B: [2, 9], corr: function (A, B) { return A + " L en " + B + " min"; }, rev: function (A, B) { return B + " min en " + A + " L"; }, wrong: "6 travailleurs dans l'équipe", wfb: "La taille de l'équipe est un seul nombre, sans comparaison, donc ce n'est pas le taux dans cet exemple." },
    { s: "Jonah a gagné {A} $ pour {B} h de travail dans la cour et a acheté ensuite une collation de 9 $.", A: [30, 120], B: [2, 8], corr: function (A, B) { return A + " $ en " + B + " h"; }, rev: function (A, B) { return B + " h pour " + A + " $"; }, wrong: "9 $ pour la collation", wfb: "Le prix de la collation est un seul montant, pas une comparaison de deux montants, donc ce n'est pas le taux ici." },
    { s: "Une imprimante a produit {A} pages en {B} min en utilisant 2 cartouches d'encre.", A: [30, 150], B: [2, 10], corr: function (A, B) { return A + " pages en " + B + " min"; }, rev: function (A, B) { return B + " min en " + A + " pages"; }, wrong: "2 cartouches d'encre", wfb: "Le nombre de cartouches est un seul nombre, pas une comparaison de deux montants, donc ce n'est pas le taux ici." }
  ];
  var t = pick(tmpls), A = ri(t.A[0], t.A[1]), B = ri(t.B[0], t.B[1]);
  var corr = t.corr(A, B);
  var cands = [
    { t: t.rev(A, B), fb: "Cela inverse la comparaison. La quantité gagnée, déplacée ou produite est décrite selon le temps pris." },
    { t: t.wrong, fb: t.wfb },
    { t: A + " pour " + B + " comme rapport de même nature", fb: "Les deux quantités ici ont des unités différentes, donc ensemble elles forment un taux, pas un rapport de même nature." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Un taux est la paire de quantités avec des unités différentes qui vont ensemble dans l'exemple : \\[ \\begin{aligned} \\text{taux} &= \\text{deux quantités mesurées en unités différentes} \\end{aligned} \\] Donc le taux décrit est <b>" + corr + "</b>.";
  return mcq(t.s.replace("{A}", A).replace("{B}", B) + " Quelle paire de quantités donne le taux dans cet exemple ?", { t: corr, fb: "Exact : ces deux quantités, avec des unités différentes, sont celles comparées dans l'exemple." }, ds, sol, { mode: "identify-rate", a: A, b: B });
}, ["Un taux dans un exemple est une paire de quantités avec des unités différentes qui vont ensemble.", "Cherche d'abord deux quantités mesurées en unités différentes qui décrivent la même activité."]);

// 22. L2, 3.14, var: provide a context where a/b represents a rate.
E("u5-context-for-rate-ab", 5, ["3.14"], 1, "var", varset([
  function () {
    var sol = "Un taux compare des quantités en deux unités différentes : \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ comme taux relie } 5 \\text{ cm à } 2 \\text{ semaines} \\end{aligned} \\] Donc le contexte de taux est <b>une plante qui pousse de 5 cm en 2 semaines</b>.";
    return mcq("Dans quel contexte \\(" + FR(5, 2) + "\\) représente-t-il un taux ?", { t: "Une plante pousse de 5 cm en 2 semaines.", fb: "Exact : les centimètres et les semaines sont des unités différentes, donc la comparaison est un taux." }, [
      { t: "Une étagère contient 5 jeux de société pour chaque 2 jeux de cartes.", fb: "Les deux quantités comptent des jeux, de même nature, donc cette comparaison est un rapport." },
      { t: "Cinq des 2 pains cuits ont été vendus à midi.", fb: "Une partie ne peut pas être 5 de 2 pains de cette façon. Ici, les nombres ne forment pas un taux." },
      { t: "Cinq amis partagent 2 pizzas à une fête.", fb: "C'est une situation de partage entre des personnes et des pizzas à un moment, pas un taux mesuré sur un intervalle." }
    ], sol, { mode: "ctx-rate-52" });
  },
  function () {
    var sol = "La distance comparée au temps est l'association de taux classique : \\[ \\begin{aligned} " + FR(90, 2) + " &\\text{ comme taux relie } 90 \\text{ km à } 2 \\text{ h} \\end{aligned} \\] Donc le contexte de taux est <b>un autobus qui parcourt 90 km en 2 h</b>.";
    return mcq("Dans quel contexte \\(" + FR(90, 2) + "\\) représente-t-il un taux ?", { t: "Un autobus parcourt 90 km en 2 h.", fb: "Exact : les kilomètres et les heures sont des unités différentes, donc la comparaison est un taux." }, [
      { t: "Un stationnement contient 90 voitures pour chaque 2 camions.", fb: "Les deux quantités comptent des véhicules, de même nature, donc cette comparaison est un rapport." },
      { t: "Quatre-vingt-dix des 2 traversiers étaient à l'heure aujourd'hui.", fb: "Une partie ne peut pas être 90 de 2 traversiers de cette façon. Ici, les nombres ne forment pas un taux." },
      { t: "Quatre-vingt-dix élèves partagent 2 gymnases pour une assemblée.", fb: "C'est une situation de partage à un moment, pas un taux mesuré sur un intervalle." }
    ], sol, { mode: "ctx-rate-902" });
  },
  function () {
    var sol = "L'argent gagné comparé au temps travaillé forme un taux : \\[ \\begin{aligned} " + FR(36, 3) + " &\\text{ comme taux relie } 36 \\text{ dollars à } 3 \\text{ h} \\end{aligned} \\] Donc le contexte de taux est <b>un travailleur qui gagne 36 $ en 3 h</b>.";
    return mcq("Dans quel contexte \\(" + FR(36, 3) + "\\) représente-t-il un taux ?", { t: "Un travailleur gagne 36 $ en 3 h de travail.", fb: "Exact : les dollars et les heures sont des unités différentes, donc la comparaison est un taux." }, [
      { t: "Une étagère contient 36 romans pour chaque 3 biographies.", fb: "Les deux quantités comptent des livres, de même nature, donc cette comparaison est un rapport." },
      { t: "Trente-six des 3 quarts de travail d'un magasin sont des quarts de jour.", fb: "Une partie ne peut pas être 36 de 3 quarts de cette façon. Ici, les nombres ne forment pas un taux." },
      { t: "Trente-six campeurs partagent 3 tentes lors d'un voyage.", fb: "C'est une situation de partage à un moment, pas un taux mesuré sur un intervalle." }
    ], sol, { mode: "ctx-rate-363" });
  },
  function () {
    var sol = "Le volume comparé au temps forme un taux pour l'eau qui coule : \\[ \\begin{aligned} " + FR(48, 4) + " &\\text{ comme taux relie } 48 \\text{ L à } 4 \\text{ min} \\end{aligned} \\] Donc le contexte de taux est <b>un tuyau qui fournit 48 L en 4 min</b>.";
    return mcq("Dans quel contexte \\(" + FR(48, 4) + "\\) représente-t-il un taux ?", { t: "Un tuyau fournit 48 L d'eau en 4 min.", fb: "Exact : les litres et les minutes sont des unités différentes, donc la comparaison est un taux." }, [
      { t: "Un parc de réservoirs contient 48 grands réservoirs pour chaque 4 petits réservoirs.", fb: "Les deux quantités comptent des réservoirs, de même nature, donc cette comparaison est un rapport." },
      { t: "Quarante-huit des 4 valves d'un tuyau sont ouvertes.", fb: "Une partie ne peut pas être 48 de 4 valves de cette façon. Ici, les nombres ne forment pas un taux." },
      { t: "Quarante-huit nageurs partagent 4 couloirs dans une piscine.", fb: "C'est une situation de partage à un moment, pas un taux mesuré sur un intervalle." }
    ], sol, { mode: "ctx-rate-484" });
  },
  function () {
    var sol = "Les pages comparées au temps forment un taux pour la vitesse de lecture : \\[ \\begin{aligned} " + FR(15, 5) + " &\\text{ comme taux relie } 15 \\text{ pages à } 5 \\text{ min} \\end{aligned} \\] Donc le contexte de taux est <b>un élève qui lit 15 pages en 5 min</b>.";
    return mcq("Dans quel contexte \\(" + FR(15, 5) + "\\) représente-t-il un taux ?", { t: "Un élève lit 15 pages en 5 min.", fb: "Exact : les pages et les minutes sont des unités différentes, donc la comparaison est un taux." }, [
      { t: "Un présentoir contient 15 livres reliés pour chaque 5 livres brochés.", fb: "Les deux quantités comptent des livres, de même nature, donc cette comparaison est un rapport." },
      { t: "Quinze des 5 chapitres assignés ont été terminés.", fb: "Une partie ne peut pas être 15 de 5 chapitres de cette façon. Ici, les nombres ne forment pas un taux." },
      { t: "Quinze lecteurs partagent 5 exemplaires d'un roman.", fb: "C'est une situation de partage à un moment, pas un taux mesuré sur un intervalle." }
    ], sol, { mode: "ctx-rate-155" });
  }
]), ["Un contexte de taux associe deux unités différentes. Un contexte de rapport associe des quantités de même nature.", "Vérifie d'abord les unités des deux nombres : des unités différentes indiquent un taux."]);

// 23. L2, 3.18, var: explain why a rate cannot be represented as a percent.
E("u5-why-rate-not-percent", 5, ["3.18"], 1, "var", varset([
  function () {
    var sol = "Un pourcentage compare une partie avec un entier mesuré de la même façon, alors qu'un taux garde deux unités différentes : \\[ \\begin{aligned} 60 \\text{ km/h} &\\text{ compare km et h} \\end{aligned} \\] Donc la raison est que <b>un taux compare deux unités différentes, et un pourcentage compare une partie avec un entier de même nature</b>.";
    return mcq("Une vitesse est notée 60 km/h. Pourquoi ce taux ne peut-il pas s'écrire comme un pourcentage ?", { t: "Il compare deux unités différentes, les kilomètres et les heures, alors qu'un pourcentage compare une partie avec un entier de même nature.", fb: "Exact : les deux quantités ont des unités différentes, donc il n'y a pas un seul entier dont on peut prendre un pourcentage." }, [
      { t: "Le nombre 60 est trop grand pour être un pourcentage, parce qu'un pourcentage ne peut jamais dépasser le nombre 100 dans une situation.", fb: "Les pourcentages peuvent avoir n'importe quelle taille, même plus de 100 %. La taille du nombre n'est pas le problème." },
      { t: "Un pourcentage doit toujours s'écrire d'abord comme une fraction avant de pouvoir être utilisé, et un taux ne s'écrit jamais de cette façon.", fb: "La forme d'écriture n'est pas le problème. Les pourcentages et les taux comparent des types de quantités différents." },
      { t: "Les vitesses sont mesurées avec des instruments comme des compteurs de vitesse, et les pourcentages ne sont mesurés avec aucun instrument.", fb: "La façon de mesurer une valeur ne décide pas de son type. Ce sont les unités comparées qui le décident." }
    ], sol, { mode: "why-speed" });
  },
  function () {
    var sol = "Les litres et les kilomètres sont des mesures différentes, même si 100 apparaît dans le taux : \\[ \\begin{aligned} 8 \\text{ L}/100 \\text{ km} &\\text{ compare L et km} \\end{aligned} \\] Donc ce n'est pas 8 %, parce que <b>le 100 du taux compte des kilomètres, pas un entier mesuré en litres</b>.";
    return mcq("Une voiture consomme du carburant à 8 L/100 km. Pourquoi ce taux n'est-il pas la même chose que 8 % ?", { t: "Le taux compare les litres avec les kilomètres, deux unités différentes, alors qu'un pourcentage compare une partie avec un entier de même nature.", fb: "Exact : le 100 appartient aux kilomètres, donc le taux n'est pas une partie sur 100 d'un seul entier." }, [
      { t: "La consommation de carburant est toujours plus grande que 8 % dans les vraies voitures qui roulent chaque jour sur les routes de la province.", fb: "La taille des vraies valeurs de consommation n'est pas le point. Ce sont les unités comparées qui décident du type." },
      { t: "Un pourcentage ne peut jamais contenir le nombre 100, et ce taux a le nombre 100 en plein milieu, donc il ne peut pas en être un dans ce cas.", fb: "Les pourcentages sont basés sur 100. Le problème est ce que le 100 mesure dans ce taux." },
      { t: "Les taux écrits avec une barre oblique peuvent toujours être renommés comme pourcentages, peu importe les deux quantités que le taux compare entre elles ici.", fb: "Une barre oblique seule ne fait pas un pourcentage. Les deux côtés doivent mesurer le même type d'entier." }
    ], sol, { mode: "why-fuel" });
  },
  function () {
    var sol = "Les dollars et les heures mesurent des choses différentes, donc aucun entier unique n'existe pour un pourcentage : \\[ \\begin{aligned} 15 \\text{ dollars/h} &\\text{ compare dollars et heures} \\end{aligned} \\] Donc la raison est que <b>un pourcentage demande une partie et un entier dans la même unité, et ce taux a deux unités différentes</b>.";
    return mcq("Un salaire est noté 15 $/h. Pourquoi ce taux ne peut-il pas s'écrire comme un pourcentage ?", { t: "Il compare les dollars avec les heures, deux unités différentes, alors qu'un pourcentage compare une partie avec un entier mesuré de la même façon.", fb: "Exact : le salaire et le temps sont des mesures différentes, donc le salaire est un taux, pas une part d'un seul entier." }, [
      { t: "Les salaires sont payés en argent, et les pourcentages ne peuvent jamais toucher à l'argent, donc un salaire ne peut jamais être un pourcentage du tout.", fb: "Les pourcentages touchent souvent à l'argent, comme une taxe sur un prix. Ici, le problème est l'association des unités." },
      { t: "La valeur 15 est un nombre entier, et les pourcentages doivent toujours être des nombres décimaux avec une virgule pour être des pourcentages.", fb: "Les pourcentages peuvent être des nombres entiers. La forme du nombre n'est pas le problème." },
      { t: "Un salaire horaire reste le même chaque semaine, et les pourcentages doivent changer chaque semaine pour rester des pourcentages dans ce cas.", fb: "Le fait qu'une valeur change n'a rien à voir avec le fait qu'elle soit un pourcentage." }
    ], sol, { mode: "why-wage" });
  },
  function () {
    var sol = "Les battements et les minutes sont des unités différentes, donc le nombre par minute est un taux : \\[ \\begin{aligned} 72 \\text{ battements/min} &\\text{ compare battements et minutes} \\end{aligned} \\] Donc la raison est que <b>un taux relie deux unités différentes, et un pourcentage est une part d'un entier en une seule unité</b>.";
    return mcq("Un rythme cardiaque au repos est de 72 battements/min. Pourquoi ce taux ne peut-il pas s'écrire comme un pourcentage ?", { t: "Il compare les battements avec les minutes, deux unités différentes, alors qu'un pourcentage est une partie sur 100 d'un seul entier.", fb: "Exact : il n'y a pas un seul entier mesuré en battements dont le taux serait une part." }, [
      { t: "Les rythmes cardiaques touchent à la santé, et les pourcentages sont seulement pour les matières scolaires de tous les jours à l'école.", fb: "Les pourcentages sont aussi utilisés en santé. Ce sont les unités comparées qui décident du type." },
      { t: "Le nombre 72 n'a pas de partie décimale, et les pourcentages demandent toujours une partie décimale après la virgule dans le nombre.", fb: "Les pourcentages peuvent être des nombres entiers. La forme du nombre n'est pas le problème." },
      { t: "Un pourcentage doit décrire quelque chose qui dure exactement une minute, parce que le taux est compté par minute dans le taux.", fb: "Les pourcentages n'ont pas d'exigence de temps. Le problème est les deux unités différentes du taux." }
    ], sol, { mode: "why-heart" });
  },
  function () {
    var sol = "Un prix par kilogramme relie l'argent à la masse, deux mesures différentes : \\[ \\begin{aligned} 4 \\text{ dollars/kg} &\\text{ compare dollars et kilogrammes} \\end{aligned} \\] Donc la raison est que <b>le taux compare deux unités différentes, et un pourcentage compare une partie avec un entier de même nature</b>.";
    return mcq("Le fromage coûte 4 $/kg. Pourquoi ce taux ne peut-il pas s'écrire comme un pourcentage ?", { t: "Il compare les dollars avec les kilogrammes, deux unités différentes, alors qu'un pourcentage compare une partie avec un entier de même nature.", fb: "Exact : l'argent et la masse sont des mesures différentes, donc le prix est un taux, pas une part d'un entier." }, [
      { t: "Les prix par kilogramme sont toujours moins que 100, et les pourcentages ne sont pas moins que 100, donc un prix ne peut pas être un pourcentage.", fb: "Les pourcentages peuvent être sous 100, égaux à 100, ou plus que 100. La taille n'est pas le problème." },
      { t: "Un pourcentage ne peut pas être utilisé dans une épicerie pour acheter des aliments comme du fromage au comptoir de l'épicerie du quartier.", fb: "Les pourcentages sont utilisés dans les magasins pour les réductions et la taxe. Ici, le problème est l'association des unités." },
      { t: "Le taux utilise une barre oblique, et les pourcentages n'utilisent jamais de symboles dans leur écriture habituelle des nombres.", fb: "Les pourcentages utilisent le symbole %. Le symbole utilisé ne décide pas du type." }
    ], sol, { mode: "why-cheese" });
  }
]), ["Compare ce que chaque idée relie : un pourcentage relie une partie à un entier de même nature, un taux relie deux unités différentes.", "Nomme d'abord les deux unités du taux, puis demande si un pourcentage pourrait comparer ces deux mêmes choses."]);

// 24. L2, 6.29, CR 2: solve a rate problem.
E("u5-rate-problem-solve", 5, ["6.29"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var u = ri(12, 28), h1 = ri(3, 9), h2 = ri(10, 20); if (h2 === h1) h2 += 3;
    var earned = u * h1, ans = u * h2;
    var sol = "Trouve d'abord le taux unitaire, puis utilise-le pour le nouveau temps : \\[ \\begin{aligned} \\text{taux unitaire} &= " + earned + " \\div " + h1 + " = " + u + " \\text{ dollars par heure} \\\\ \\text{nouveau gain} &= " + u + " \\times " + h2 + " = " + ans + " \\end{aligned} \\] Donc le gain est <b>" + ans + " $</b>.";
    return numq("Sam a gagné " + earned + " $ pour " + h1 + " h de travail à un taux constant. Au même taux, combien Sam gagnera-t-il pour " + h2 + " h de travail, en dollars ?", ans, 0.01, sol, { mode: "rate-earn",shape:"amount from rate", u: u });
  }
  if (mode === 1) {
    var sp = pick([40, 50, 60, 70, 80, 90, 100]), t1 = ri(2, 5), D = sp * ri(3, 7), ansT = D / sp;
    var dist1 = sp * t1;
    var sol2 = "La vitesse est le taux unitaire, et le temps est la distance divisée par ce taux : \\[ \\begin{aligned} \\text{temps} &= " + D + " \\div " + sp + " = " + ansT + " \\text{ h} \\end{aligned} \\] Donc le trajet prend <b>" + ansT + " h</b>.";
    return numq("Un autobus roule à une vitesse constante. Il parcourt " + dist1 + " km en " + t1 + " h. À la même vitesse, combien d'heures faudra-t-il pour parcourir " + D + " km ?", ansT, 0.01, sol2, { mode: "rate-speed",shape:"time from rate", sp: sp });
  }
  var u3 = ri(3, 12), m1 = ri(2, 8), m2 = ri(9, 20), vol = u3 * m1, ans3 = u3 * m2;
  var sol3 = "Trouve d'abord le débit par minute, puis multiplie par le nouveau temps : \\[ \\begin{aligned} \\text{taux unitaire} &= " + vol + " \\div " + m1 + " = " + u3 + " \\text{ L par min} \\\\ \\text{nouveau volume} &= " + u3 + " \\times " + m2 + " = " + ans3 + " \\end{aligned} \\] Donc le volume est <b>" + ans3 + " L</b>.";
  return numq("Un tuyau fournit " + vol + " L d'eau en " + m1 + " min à un taux constant. Au même taux, combien de litres fournira-t-il en " + m2 + " min ?", ans3, 0.01, sol3, { mode: "rate-flow",shape:"amount from rate", u: u3 });
}, ["Chaque problème de taux commence par le taux unitaire : la quantité pour une unité de la deuxième quantité.", "Divise d'abord pour obtenir la quantité par heure, par kilomètre ou par minute dans le problème."]);

// 25. L3, 6.1, CR 3: percent increase or decrease.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.1 names solving a given problem involving percents; percent change is the taught two-step form, the change compared with the starting amount. Indicator-wording ceiling.
// LEVELBASIS: u5-percent-change=find a percent increase or decrease as change over the original amount (6.1)
E("u5-percent-change", 5, ["6.1"], 2, "gen", function () {
  var inc = Math.random() < 0.5;
  var c = inc ? pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100]) : pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
  var O = pick([40, 60, 80, 100, 120, 160, 200, 240, 300, 400, 500]);
  var N = O * (inc ? 1 + c / 100 : 1 - c / 100);
  var ctxs = inc ? [
    "Les inscriptions à l'école sont passées de " + O + " élèves une année à " + fmtD(N, 0) + " élèves l'année suivante. Quel est le pourcentage d'augmentation des inscriptions ?",
    "Le total de points d'un joueur est passé de " + O + " points la saison passée à " + fmtD(N, 0) + " points cette saison. Quel est le pourcentage d'augmentation du total de points ?",
    "Un réseau de sentiers d'une ville est passé de " + O + " km de sentiers à " + fmtD(N, 0) + " km de sentiers. Quel est le pourcentage d'augmentation de la longueur des sentiers ?"
  ] : [
    "Le prix d'un manteau est passé de " + O + " $ à " + fmtD(N, 0) + " $. Quel est le pourcentage de diminution du prix ?",
    "Le niveau d'eau d'un étang est passé de " + O + " cm de profondeur au printemps à " + fmtD(N, 0) + " cm à la fin de l'été. Quel est le pourcentage de diminution de la profondeur ?",
    "La consommation de carburant d'un autobus d'équipe est passée de " + O + " L lors d'un trajet à " + fmtD(N, 0) + " L lors du même trajet un an plus tard. Quel est le pourcentage de diminution de la consommation ?"
  ];
  var prompt = pick(ctxs), diff = Math.abs(N - O);
  var sol = "Le pourcentage de variation compare la variation au montant de départ : \\[ \\begin{aligned} \\text{variation} &= " + fmtD(diff, 0) + " \\\\ \\text{pourcentage de variation} &= " + FR(fmtD(diff, 0), O) + " \\times 100 = " + c + " \\% \\end{aligned} \\] Donc le pourcentage " + (inc ? "d'augmentation" : "de diminution") + " est <b>" + c + " %</b>.";
  return numq(prompt + " Donne le pourcentage sous forme de nombre.", c, 0.01, sol, { mode: inc ? "pct-inc" : "pct-dec", c: c, o: O });
}, ["Le pourcentage de variation utilise toujours le montant de départ comme entier, pas le montant final.", "Trouve d'abord la taille de la variation, puis divise-la par le montant de départ."]);

// 26. L3, 6.2: successive percents, choose the final price.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.2 names combined percents outright; each deal applies two taught multipliers in sequence, each to the amount the step before left. Indicator-wording ceiling.
// LEVELBASIS: u5-successive-percents=apply two percents in sequence, each to the running amount (6.2)
E("u5-successive-percents", 5, ["6.2"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var P = pick([100, 150, 200, 300, 350, 400]), d1 = pick([10, 20, 25, 30]), d2 = pick([10, 20, 25].filter(function (x) { return x !== d1; }));
    var fin = u5r2(P * (1 - d1 / 100) * (1 - d2 / 100));
    var cands = [
      { t: fmtDF(u5r2(P * (1 - (d1 + d2) / 100)), 2), fb: "Cela additionne les deux réductions en une seule. La deuxième réduction agit sur le prix déjà réduit, pas sur le prix complet." },
      { t: fmtDF(u5r2(P * (1 - d1 / 100)), 2), fb: "Cela applique seulement la première réduction. La deuxième réduction doit encore être retirée de ce prix." },
      { t: fmtDF(u5r2(P * (1 - d2 / 100)), 2), fb: "Cela applique seulement la deuxième réduction. La première réduction vient avant elle." }
    ];
    var ds = u5pick3(fmtDF(fin, 2), cands);
    var mid = u5r2(P * (1 - d1 / 100));
    var sol = "Chaque réduction agit sur le prix laissé par l'étape précédente : \\[ \\begin{aligned} \\text{après la première réduction} &= " + fmtDF(P, 2) + " \\times " + fmtD(1 - d1 / 100, 2) + " = " + fmtDF(mid, 2) + " \\\\ \\text{prix final} &= " + fmtDF(mid, 2) + " \\times " + fmtD(1 - d2 / 100, 2) + " = " + fmtDF(fin, 2) + " \\end{aligned} \\] Donc le prix final est <b>" + fmtDF(fin, 2) + " $</b>.";
    return mcq("Un vélo coûte " + fmtDF(P, 2) + " $. Il est d'abord réduit de " + d1 + " %, puis le prix de solde est réduit d'un autre " + d2 + " % à la caisse. Quel est le prix final, en dollars ?", { t: fmtDF(fin, 2), fb: "Exact : la deuxième réduction est retirée du prix réduit, étape par étape." }, ds, sol, { mode: "two-discounts",shape:"two-discounts", p: P, d1: d1, d2: d2 });
  }
  var P2 = pick([100, 150, 200, 250, 300, 400]), r = pick([10, 15, 20, 25, 30]);
  var fin2 = u5r2(P2 * (1 - r / 100) * (1 + r / 100));
  var cands2 = [
    { t: fmtDF(P2, 2), fb: "Des pourcentages égaux ne s'annulent pas ici. La taxe est calculée sur le prix de solde plus petit, donc le résultat est sous le prix complet." },
    { t: fmtDF(u5r2(P2 * (1 - r / 100)), 2), fb: "C'est le prix de solde seulement. La taxe doit encore être ajoutée." },
    { t: fmtDF(u5r2(P2 * (1 + r / 100)), 2), fb: "Cela taxe le prix complet et saute la réduction. La réduction vient d'abord." }
  ];
  var ds2 = u5pick3(fmtDF(fin2, 2), cands2);
  var mid2 = u5r2(P2 * (1 - r / 100));
  var sol2 = "Le pourcentage de taxe agit sur le prix de solde, qui est plus petit que le prix complet : \\[ \\begin{aligned} \\text{prix de solde} &= " + fmtDF(P2, 2) + " \\times " + fmtD(1 - r / 100, 2) + " = " + fmtDF(mid2, 2) + " \\\\ \\text{prix final} &= " + fmtDF(mid2, 2) + " \\times " + fmtD(1 + r / 100, 2) + " = " + fmtDF(fin2, 2) + " \\end{aligned} \\] Donc le prix final est <b>" + fmtDF(fin2, 2) + " $</b>, pas le prix complet.";
  return mcq("Un manteau coûte " + fmtDF(P2, 2) + " $. Il est réduit de " + r + " %, puis une taxe de " + r + " % est ajoutée au prix de solde. Quel est le prix final, en dollars ?", { t: fmtDF(fin2, 2), fb: "Exact : la taxe est ajoutée au prix réduit, donc elle ajoute moins que ce que la réduction a retiré." }, ds2, sol2, { mode: "discount-tax-equal",shape:"discount-tax-equal", p: P2, r: r });
}, ["Les pourcentages successifs n'agissent jamais sur le même montant de départ. Chacun agit sur le montant laissé par l'étape précédente.", "Calcule d'abord le montant après le premier changement de pourcentage, et utilise-le comme nouveau montant de départ."]);

// 27. L3, 6.3, CR 2: percent of a percent applied to a quantity.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.3 names solving a problem that involves finding the percent of a percent; the deal narrows the group twice with two taught percent-of-amount steps. Indicator-wording ceiling.
// LEVELBASIS: u5-percent-of-percent-quantity=take a percent of a quantity, then a percent of the result (6.3)
E("u5-percent-of-percent-quantity", 5, ["6.3"], 2, "gen", function () {
  var T = 800, A = 50, B = 40, att = 0;
  do {
    T = pick([200, 400, 500, 600, 800, 1000, 1200, 2000]); A = pick([20, 25, 30, 40, 50, 60, 75, 80, 90]); B = pick([20, 25, 30, 40, 50, 60, 75, 80, 90]); att++;
  } while ((T * A) % 100 !== 0 || ((T * A / 100) * B) % 100 !== 0);
  var mid = T * A / 100, ans = mid * B / 100;
  var ctxs = [
    { q: "Une école compte " + T + " élèves. " + A + " % des élèves se sont inscrits à un club du dîner. Parmi ces membres du club, " + B + " % se sont inscrits à la séance de cuisine. Combien d'élèves se sont inscrits à la séance de cuisine ?", unit: "élèves" },
    { q: "Une bibliothèque communautaire contient " + T + " livres. " + A + " % des livres sont dans la section jeunesse. Parmi ces livres jeunesse, " + B + " % sont des romans graphiques. Combien de romans graphiques la bibliothèque contient-elle ?", unit: "romans graphiques" },
    { q: "Un tournoi a attiré " + T + " spectateurs. " + A + " % des spectateurs ont acheté un programme. Parmi ces acheteurs, " + B + " % ont aussi acheté un billet de tirage. Combien de spectateurs ont acheté un programme et un billet de tirage ?", unit: "spectateurs" }
  ];
  var cx = pick(ctxs);
  var sol = "Réduis le groupe deux fois, un pourcentage à la fois : \\[ \\begin{aligned} \\text{après le premier pourcentage} &= " + fmtD(A / 100, 2) + " \\times " + T + " = " + mid + " \\\\ \\text{nombre final} &= " + fmtD(B / 100, 2) + " \\times " + mid + " = " + ans + " \\end{aligned} \\] Donc la réponse est <b>" + ans + " " + cx.unit + "</b>.";
  return numq(cx.q, ans, 0.01, sol, { mode: "pct-pct-quantity", t: T, a: A, b: B });
}, ["Prends les pourcentages une étape à la fois. Le deuxième pourcentage agit seulement sur le groupe laissé par le premier.", "Trouve d'abord combien il y a dans le groupe après le premier pourcentage."]);

// 28. L3, 6.28: advanced ratio problem.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.28 names solving a given problem involving ratio; all three modes (difference of parts, equivalent ratio scale, three-way share) run the taught parts method in two steps. Indicator-wording ceiling.
// LEVELBASIS: u5-ratio-problem-advanced=solve a ratio problem by the value of one part or an equivalent ratio scale (6.28)
E("u5-ratio-problem-advanced", 5, ["6.28"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var trip = pick([[2, 3, 4], [3, 2, 5], [4, 3, 2], [5, 3, 2], [2, 5, 3], [3, 4, 5]]);
    var a = trip[0], b = trip[1], c = trip[2], s = ri(3, 12), tot = (a + b + c) * s, ans = b * s;
    var sol = "Additionne les trois parties pour obtenir la valeur d'une partie, puis prends la part du milieu : \\[ \\begin{aligned} \\text{une partie} &= " + tot + " \\div " + (a + b + c) + " = " + s + " \\\\ \\text{part du milieu} &= " + b + " \\times " + s + " = " + ans + " \\end{aligned} \\] Donc la part du milieu est <b>" + ans + "</b>.";
    return numq("Des jetons de prix sont partagés entre trois joueurs selon le rapport " + a + ":" + b + ":" + c + ". Il y a " + tot + " jetons en tout. Combien de jetons le deuxième joueur reçoit-il ?", ans, 0.01, sol, { mode: "ratio-three-total",shape:"ratio-three-total", a: a, b: b, c: c });
  }
  if (mode === 1) {
    var pr = pick([[5, 3], [7, 4], [9, 5], [8, 3], [7, 2], [5, 2]]);
    var a2 = pr[0], b2 = pr[1], s2 = ri(2, 9), diff = (a2 - b2) * s2, ans2 = (a2 + b2) * s2;
    var sol2 = "La différence des parties donne la valeur d'une partie : \\[ \\begin{aligned} \\text{une partie} &= " + diff + " \\div " + (a2 - b2) + " = " + s2 + " \\\\ \\text{total} &= " + (a2 + b2) + " \\times " + s2 + " = " + ans2 + " \\end{aligned} \\] Donc la longueur totale est <b>" + ans2 + " cm</b>.";
    return numq("Une planche est coupée en deux morceaux selon le rapport " + a2 + ":" + b2 + ". Le morceau le plus long mesure " + diff + " cm de plus que le morceau le plus court. Quelle est la longueur totale de la planche, en centimètres ?", ans2, 0.01, sol2, { mode: "ratio-difference",shape:"ratio-difference", a: a2, b: b2 });
  }
  var pr3 = pick([[2, 3], [3, 5], [4, 7], [5, 4], [3, 7], [2, 5]]);
  var a3 = pr3[0], b3 = pr3[1], s3 = ri(3, 11), given = a3 * s3, ans3 = b3 * s3;
  var sol3 = "Les rapports équivalents gardent le même facteur sur les deux termes : \\[ \\begin{aligned} \\text{facteur} &= " + given + " \\div " + a3 + " = " + s3 + " \\\\ \\text{terme manquant} &= " + b3 + " \\times " + s3 + " = " + ans3 + " \\end{aligned} \\] Donc le terme manquant est <b>" + ans3 + "</b>.";
  return numq("Deux mélanges suivent le même rapport " + a3 + ":" + b3 + " de sable à ciment. Le deuxième mélange utilise " + given + " pelletées de sable. Combien de pelletées de ciment le deuxième mélange utilise-t-il ?", ans3, 0.01, sol3, { mode: "ratio-equivalent",shape:"ratio-equivalent", a: a3, b: b3 });
}, ["Transforme l'information supplémentaire, un total, une différence ou un terme connu, en valeur d'une partie du rapport.", "Décide d'abord quelle combinaison des parties du rapport correspond à la quantité donnée dans le problème."]);

// 29. L3, 6.29: compare unit rates, better buy.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.29 names solving a given problem involving rates; the better buy is the canonical unit rate comparison, two divisions and a comparison, with each pack's unit price printed in the options to be verified by those divisions. Indicator-wording ceiling.
// LEVELBASIS: u5-better-buy=compare two packs by their unit rates (6.29)
E("u5-better-buy", 5, ["6.29"], 2, "gen", function () {
  var items = [
    { thing: "barres granola", unit: "barre" }, { thing: "boîtes de jus", unit: "boîte" }, { thing: "crayons", unit: "crayon" },
    { thing: "muffins", unit: "muffin" }, { thing: "autocollants", unit: "autocollant" }, { thing: "balles de tennis", unit: "balle" }
  ];
  var it = pick(items);
  var c1 = ri(4, 12), c2 = ri(4, 16); if (c2 === c1) c2 += 4;
  var u1 = ri(40, 120), u2 = u1 + pick([-25, -20, -15, -10, 10, 15, 20, 25]); if (u2 < 25) u2 = u1 + 20;
  var p1 = c1 * u1 / 100, p2 = c2 * u2 / 100;
  var aBetter = u1 < u2;
  var corr = aBetter ? "Paquet A, à " + fmtDF(u1 / 100, 2) + " $ pour chaque " + it.unit : "Paquet B, à " + fmtDF(u2 / 100, 2) + " $ pour chaque " + it.unit;
  var other = aBetter ? "Paquet B, à " + fmtDF(u2 / 100, 2) + " $ pour chaque " + it.unit : "Paquet A, à " + fmtDF(u1 / 100, 2) + " $ pour chaque " + it.unit;
  var cands = [
    { t: other, fb: "Ce paquet coûte plus pour chaque " + it.unit + ". Compare le prix d'un seul article, pas seulement le prix du paquet." },
    { t: "Les deux coûtent le même prix pour chaque " + it.unit + ".", fb: "Les prix unitaires sont différents. Divise chaque prix de paquet par son nombre pour voir l'écart." },
    { t: "Les paquets ne peuvent pas être comparés.", fb: "Les nombres différents sont justement la raison d'utiliser les taux unitaires. Le prix d'un seul article peut toujours être comparé." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Compare le prix d'un seul article dans chaque paquet : \\[ \\begin{aligned} \\text{Paquet A} &= " + fmtDF(p1, 2) + " \\div " + c1 + " = " + fmtDF(u1 / 100, 2) + " \\text{ par " + it.unit + "} \\\\ \\text{Paquet B} &= " + fmtDF(p2, 2) + " \\div " + c2 + " = " + fmtDF(u2 / 100, 2) + " \\text{ par " + it.unit + "} \\end{aligned} \\] Le prix unitaire le plus bas gagne, donc le meilleur achat est <b>" + corr + "</b>.";
  return mcq("Le paquet A contient " + c1 + " " + it.thing + " et coûte " + fmtDF(p1, 2) + " $. Le paquet B contient " + c2 + " " + it.thing + " et coûte " + fmtDF(p2, 2) + " $. Quel paquet est le meilleur achat ?", { t: corr, fb: "Exact : ce paquet a le prix le plus bas pour chaque article seul." }, ds, sol, { mode: "better-buy", c1: c1, c2: c2 });
}, ["Les prix des paquets ne peuvent pas être comparés directement quand les paquets contiennent des nombres différents. Compare un article à la fois.", "Divise d'abord chaque prix de paquet par le nombre d'articles dans ce paquet."]);

// 30. L3, 3.5 and 3.7: order values given in percent, fraction and decimal form.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.5 and 3.7 name the conversions themselves (express a percent in decimal or fractional form; express a fraction in decimal or percent form); the deal converts three values to decimals and orders them, the taught convert-then-order routine. Indicator-wording ceiling.
// LEVELBASIS: u5-mixed-forms-order=convert a percent, a fraction and a decimal to one form and order them (3.5, 3.7)
E("u5-mixed-forms-order", 5, ["3.5", "3.7"], 2, "gen", function () {
  var vals = [
    { v: 0.1, fr: [1, 10] }, { v: 0.2, fr: [1, 5] }, { v: 0.25, fr: [1, 4] }, { v: 0.4, fr: [2, 5] },
    { v: 0.5, fr: [1, 2] }, { v: 0.6, fr: [3, 5] }, { v: 0.75, fr: [3, 4] }, { v: 0.8, fr: [4, 5] },
    { v: 0.9, fr: [9, 10] }, { v: 1.2, fr: [6, 5] }, { v: 1.25, fr: [5, 4] }, { v: 1.5, fr: [3, 2] },
    { v: 1.75, fr: [7, 4] }, { v: 2.5, fr: [5, 2] }, { v: 0.35, fr: [7, 20] }, { v: 0.65, fr: [13, 20] }
  ];
  var trio = shuffle(vals).slice(0, 3);
  var forms = shuffle(["pct", "frac", "dec"]);
  function disp(item, form) {
    if (form === "pct") return fmtD(item.v * 100, 0) + " %";
    if (form === "frac") return "\\(" + FR(item.fr[0], item.fr[1]) + "\\)";
    return fmtD(item.v, 2);
  }
  var labelled = trio.map(function (item, i) { return { v: item.v, s: disp(item, forms[i]) }; });
  var sorted = labelled.slice().sort(function (x, y) { return x.v - y.v; });
  function listOf(arr) { return arr.map(function (x) { return x.s; }).join(", "); }
  var corr = listOf(sorted);
  var rev = sorted.slice().reverse();
  var swapA = sorted.slice(); var tmp = swapA[0]; swapA[0] = swapA[1]; swapA[1] = tmp;
  var swapB = sorted.slice(); var tmp2 = swapB[1]; swapB[1] = swapB[2]; swapB[2] = tmp2;
  var cands = [
    { t: listOf(rev), fb: "Cela liste les valeurs de la plus grande à la plus petite, au lieu de la plus petite à la plus grande." },
    { t: listOf(swapA), fb: "Les deux premières valeurs sont inversées. Convertis les trois valeurs en décimales et compare encore." },
    { t: listOf(swapB), fb: "Les deux dernières valeurs sont inversées. Convertis les trois valeurs en décimales et compare encore." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Convertis chaque valeur en décimale avant de classer : \\[ \\begin{aligned} " + sorted.map(function (x) { return fmtD(x.v, 2); }).join(" &< ") + " \\end{aligned} \\] Donc l'ordre de la plus petite à la plus grande est <b>" + corr + "</b>.";
  return mcq("Quelle liste classe les valeurs de la plus petite à la plus grande ? Les valeurs sont " + listOf(labelled) + ".", { t: corr, fb: "Exact : après conversion en décimales, les valeurs augmentent régulièrement dans cet ordre." }, ds, sol, { mode: "mixed-order", vals: sorted.map(function (x) { return x.v; }).join(",") });
}, ["Des valeurs sous des formes différentes ne peuvent pas être comparées avant d'avoir une même forme.", "Convertis d'abord le pourcentage et la fraction en décimales, puis classe les trois décimales."]);

// Level 2 depth build, December 4, 2026: one new Level 2 entry for each Unit 5 code that a single Level 1 entry carried (3.1, 3.2, 3.3, 3.4, 3.6, 3.8, 3.9, 3.10, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18), under Jason's parallel Level 2 lane (post-midterm queue). Full mirrors of the English bank's build of the same date.
function u5gridPartialSVG(full, sn, sd) {
  var cell = 17, s = '<svg xmlns="http://www.w3.org/2000/svg" width="262" height="196" viewBox="0 0 262 196" role="img" aria-label="Grille de 100 avec ' + full + ' carrés ombragés, et un autre carré divisé en ' + sd + ' bandes égales dont ' + sn + ' sont ombragées">';
  for (var r = 0; r < 10; r++) { for (var c = 0; c < 10; c++) { var idx = r * 10 + c; s += '<rect x="' + (1 + c * cell) + '" y="' + (1 + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (idx < full ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; } }
  var px = 186, py = 1, side = 68, sw = side / sd;
  s += '<g data-strips="' + sd + '" data-shaded="' + sn + '">';
  for (var i = 0; i < sd; i++) { s += '<rect x="' + (px + i * sw) + '" y="' + py + '" width="' + sw + '" height="' + side + '" fill="' + (i < sn ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; }
  s += '</g>';
  s += _txt(px + side / 2, py + side + 16, "un autre carré", 11, false);
  return s + '</svg>';
}

// 31. L2, 3.1, var: judge a stated extreme percent in context, with the reason.
// LEVELBASIS: u5-percent-check-context=judge whether a stated percent over 100 or under 1 fits its context, with the reason (3.1)
E("u5-percent-check-context", 5, ["3.1"], 2, "var", varset([
  function () {
    var sol = "Un pourcentage de plus de 100 % compare une nouvelle quantité à un entier antérieur, et la nouvelle quantité peut être plus grande : \\[ \\begin{aligned} 135\\ \\% &> 100\\ \\% \\end{aligned} \\] L'affirmation <b>peut donc être exacte, car la nouvelle population est comparée à un entier antérieur</b>.";
    return mcq("Un rapport municipal affirme : « La population de la ville cette année représente 135 % de sa population d'il y a dix ans. » Quel énoncé au sujet de cette affirmation est exact ?", { t: "L'affirmation peut être exacte, car la nouvelle population est comparée à un entier antérieur et un pourcentage peut dépasser cet entier.", fb: "Exact : la comparaison se fait avec une quantité antérieure, et la croissance au-delà de cette quantité dépasse 100 %." }, [
      { t: "L'affirmation ne peut pas être exacte, car un pourcentage ne peut jamais dépasser 100 % dans une situation où l'on compare des quantités.", fb: "Les pourcentages de plus de 100 % existent : ils comparent une nouvelle quantité à un entier antérieur qu'elle a dépassé." },
      { t: "L'affirmation peut être exacte, car la nouvelle population est une partie de la population entière de la ville et les parties peuvent dépasser 100 %.", fb: "Une partie d'un seul entier ne peut pas dépasser 100 % ; cette affirmation fonctionne parce que la comparaison se fait avec un entier antérieur." },
      { t: "L'affirmation ne peut pas être exacte, car la population de cette année fait partie d'un seul entier et une partie reste sous 100 %.", fb: "L'affirmation ne prend pas une partie de la ville actuelle ; elle compare la population de cette année à la population antérieure." }
    ], sol, { mode: "check-growth" });
  },
  function () {
    var sol = "Les arrêts font partie des tirs affrontés, un seul entier, donc leur part ne peut pas dépasser 100 % : \\[ \\begin{aligned} \\text{arrêts} &\\leq \\text{tirs affrontés} \\end{aligned} \\] L'affirmation <b>ne peut donc pas être exacte, car une partie ne peut pas dépasser 100 % de son entier</b>.";
    return mcq("Un résumé de partie affirme : « Le gardien a arrêté 104 % des tirs qu'il a affrontés pendant la partie. » Quel énoncé au sujet de cette affirmation est exact ?", { t: "L'affirmation ne peut pas être exacte, car les arrêts font partie des tirs affrontés, et une partie ne peut pas dépasser 100 % de son entier.", fb: "Exact : chaque arrêt est un des tirs affrontés, donc la part des tirs arrêtés est d'au plus 100 %." }, [
      { t: "L'affirmation peut être exacte, car un pourcentage de plus de 100 % est permis chaque fois que deux quantités d'une partie sont comparées.", fb: "Un pourcentage de plus de 100 % demande une comparaison avec un entier antérieur ou distinct ; ici, les arrêts font partie de l'entier même qui est nommé." },
      { t: "L'affirmation ne peut pas être exacte, car un pourcentage ne peut jamais dépasser 100 % dans aucune situation.", fb: "Les pourcentages peuvent dépasser 100 % quand une nouvelle quantité est comparée à un entier antérieur ; la raison ici est que les arrêts font partie des tirs." },
      { t: "L'affirmation peut être exacte, car les tirs affrontés sont comparés à une partie antérieure et peuvent la dépasser.", fb: "L'affirmation compare les arrêts aux tirs de la même partie, pas à une partie antérieure." }
    ], sol, { mode: "check-goalie" });
  },
  function () {
    var sol = "Un pourcentage de moins de 1 % décrit une très petite partie d'un grand entier : \\[ \\begin{aligned} 0\\ \\% < 0{,}6\\ \\% &< 1\\ \\% \\end{aligned} \\] L'affirmation <b>peut donc être exacte, car 0,6 % est une très petite part d'un très grand entier</b>.";
    return mcq("Un rapport de tirage affirme : « Environ 0,6 % des 50 000 billets vendus dans la province ont été vendus dans une petite ville. » Quel énoncé au sujet de cette affirmation est exact ?", { t: "L'affirmation peut être exacte, car 0,6 % est une très petite part d'un très grand entier, donc une part de moins de 1 % peut se produire.", fb: "Exact : une petite ville peut représenter bien moins de 1 % d'un total à l'échelle de la province." }, [
      { t: "L'affirmation ne peut pas être exacte, car un pourcentage ne peut jamais être plus petit que 1 % dans une situation où l'on compare des quantités.", fb: "Les pourcentages de moins de 1 % existent : ils décrivent de très petites parts de grands entiers, comme celle-ci." },
      { t: "L'affirmation peut être exacte, car les billets de la ville sont comparés à un entier antérieur et peuvent le dépasser.", fb: "Dépasser un entier antérieur explique les pourcentages de plus de 100 %, pas une toute petite part comme celle-ci." },
      { t: "L'affirmation ne peut pas être exacte, car une part d'un entier doit être d'au moins 1 % chaque fois que l'entier est compté en billets.", fb: "Une part peut être de n'importe quelle taille ; avec 50 000 billets, même quelques centaines de billets donnent moins de 1 %." }
    ], sol, { mode: "check-draw" });
  },
  function () {
    var sol = "Avec seulement 20 élèves, un élève représente déjà 5 % du groupe : \\[ \\begin{aligned} \\frac{1}{20} &= 5\\ \\% \\end{aligned} \\] L'affirmation <b>ne peut donc pas être exacte, car aucune part de moins de 1 % ne peut se produire dans un groupe de 20</b>.";
    return mcq("Un sondage auprès de 20 élèves rapporte : « 0,5 % des élèves ont choisi l'hiver comme saison préférée. » Quel énoncé au sujet de cette affirmation est exact ?", { t: "L'affirmation ne peut pas être exacte, car un élève sur 20 représente déjà 5 %, donc aucune part de moins de 1 % ne peut se produire.", fb: "Exact : la plus petite part possible dans un groupe de 20 est un élève, ce qui donne 5 %." }, [
      { t: "L'affirmation peut être exacte, car un pourcentage de moins de 1 % décrit une petite part et les petites parts peuvent se produire dans n'importe quel groupe.", fb: "Une petite part demande quand même assez de membres ; dans un groupe de 20, la plus petite part qu'un élève peut former est 5 %." },
      { t: "L'affirmation ne peut pas être exacte, car un pourcentage ne peut jamais être plus petit que 1 % dans aucune situation.", fb: "Les pourcentages de moins de 1 % existent pour de très petites parts de grands entiers ; la raison ici est la petite taille du groupe." },
      { t: "L'affirmation peut être exacte, car les élèves qui ont choisi l'hiver sont comparés à un entier antérieur et peuvent le dépasser.", fb: "L'affirmation prend une part des 20 élèves sondés, pas une comparaison avec un entier antérieur." }
    ], sol, { mode: "check-survey" });
  }
]), ["Demande-toi si le pourcentage compare à une quantité antérieure, qui peut être dépassée, ou s'il prend une partie d'un seul entier, et quelle est la taille de cet entier.", "Décide d'abord si le pourcentage dépasse 100 % ou est sous 1 %, puis vérifie l'affirmation par rapport à l'entier qu'elle utilise."]);

// 32. L2, 3.2: read a fractional percent from full squares and part of one more square.
// LEVELBASIS: u5-grid-partial-read=read a fractional percent from full squares and part of one more square (3.2)
E("u5-grid-partial-read", 5, ["3.2"], 2, "gen", function () {
  var fracs = [{ sn: 1, sd: 4, v: 0.25 }, { sn: 1, sd: 2, v: 0.5 }, { sn: 3, sd: 4, v: 0.75 }];
  var f = pick(fracs), base = pick([0, 2, 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 53, 58, 64, 69, 73, 78, 84, 89]);
  var p = base + f.v, pStr = fmtD(p, 2);
  var d3v = f.v === 0.5 ? base + 0.25 : base + (1 - f.v);
  var corr = pStr + " %";
  var cands = [
    { t: fmtD(base, 0) + " %", fb: "Cela compte seulement les carrés entiers ; une partie d'un autre carré est aussi ombragée." },
    { t: fmtD(base + 1, 0) + " %", fb: "Cela arrondit la partie d'un carré à un carré entier ; seulement une partie en est ombragée." },
    { t: fmtD(d3v, 2) + " %", fb: "Cela prend la mauvaise partie du carré supplémentaire ; compte les bandes ombragées par rapport à toutes les bandes de ce carré." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Chaque carré entier vaut 1 %, et l'autre carré est divisé en " + f.sd + " bandes égales dont " + f.sn + " sont ombragées : \\[ \\begin{aligned} \\text{pourcentage} &= " + base + "\\ \\% + " + FR(f.sn, f.sd) + " \\text{ de } 1\\ \\% \\\\ &= " + base + "\\ \\% + " + fmtD(f.v, 2) + "\\ \\% \\\\ &= " + pStr + "\\ \\% \\end{aligned} \\] Le pourcentage représenté est donc <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre une grille de 100 carrés dont des carrés entiers sont ombragés, et un autre carré, montré plus grand, divisé en bandes égales dont certaines sont ombragées. Chaque carré entier vaut 1 %. Quel pourcentage est représenté ?", { t: corr, fb: "Exact : les carrés entiers donnent la partie entière et les bandes ombragées donnent la partie fractionnaire." }, ds, sol, { mode: "grid-partial", base: base, sn: f.sn, sd: f.sd });
  q.figure = u5gridPartialSVG(base, f.sn, f.sd);
  return q;
}, ["Sépare le pourcentage en les carrés entiers et la partie d'un autre carré.", "Compte d'abord les carrés entiers ombragés ; chacun vaut 1 %."]);

// 33. L2, 3.3: read a percent over 100 from two hundred grids.
// LEVELBASIS: u5-grid-two-grids-read=read a percent over 100 from two hundred grids (3.3)
E("u5-grid-two-grids-read", 5, ["3.3"], 2, "gen", function () {
  var extra = ri(5, 95); if (extra === 50) extra = 54;
  var p = 100 + extra;
  var corr = fmtD(p, 0) + " %";
  var cands = [
    { t: fmtD(extra, 0) + " %", fb: "Cela compte seulement la deuxième grille ; la première grille est entièrement ombragée et compte pour 100 %." },
    { t: fmtD(200, 0) + " %", fb: "Cela traite les deux grilles comme entièrement ombragées ; la deuxième grille n'est ombragée qu'en partie." },
    { t: fmtD(100 + (100 - extra), 0) + " %", fb: "Cela ajoute la partie non ombragée de la deuxième grille ; compte plutôt les carrés ombragés de cette grille." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "La première grille apporte 100 carrés ombragés et la deuxième grille en apporte " + extra + " : \\[ \\begin{aligned} \\text{pourcentage} &= 100\\ \\% + " + extra + "\\ \\% \\\\ &= " + p + "\\ \\% \\end{aligned} \\] Le pourcentage représenté est donc <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre deux grilles de 100 carrés. La première grille est entièrement ombragée et la deuxième est ombragée en partie. Chaque grille vaut 100 %. Quel pourcentage les deux grilles représentent-elles ensemble ?", { t: corr, fb: "Exact : une grille pleine donne 100 % et les carrés ombragés de la deuxième grille ajoutent le reste." }, ds, sol, { mode: "grid-two", extra: extra });
  q.figure = u5gridSVG(100) + u5gridSVG(extra);
  return q;
}, ["Compte d'abord les centaines entières, car chaque grille contient exactement 100 carrés.", "Détermine d'abord ce qu'apporte la grille entièrement ombragée."]);

// 34. L2, 3.4: give a shaded grid part in decimal and fraction form as a pair.
// LEVELBASIS: u5-grid-forms-pair=record a shaded grid part in decimal and fraction form (3.4)
E("u5-grid-forms-pair", 5, ["3.4"], 2, "gen", function () {
  var k = ri(4, 96); if (k === 50) k = 54;
  var g = u5gcd(k, 100), fn = k / g, fd = 100 / g;
  var u = 100 - k, gu = u5gcd(u, 100);
  function pair(dec, frn, frd) { return fmtDF(dec, 2) + ", \\(" + FR(frn, frd) + "\\)"; }
  var corr = pair(k / 100, fn, fd);
  var cands = [
    { t: pair(u / 100, u / gu, 100 / gu), fb: "Cette paire décrit les carrés non ombragés ; la question porte sur la partie ombragée." },
    { t: pair(k / 100, 2 * k, 200), fb: "La fraction n'y est pas irréductible ; divise son numérateur et son dénominateur par leur facteur commun." },
    { t: pair(k / 10, fn, fd), fb: "Le nombre décimal y est dix fois trop grand ; un comptage sur 100 se divise par 100 pour donner son nombre décimal." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Compte les carrés ombragés sur les 100 de la grille, puis convertis ce comptage : \\[ \\begin{aligned} \\text{nombre décimal} &= " + k + " \\div 100 = " + fmtDF(k / 100, 2) + " \\\\ \\text{fraction} &= " + FR(k, 100) + " = " + FR(fn, fd) + " \\end{aligned} \\] La partie ombragée sous forme décimale et sous forme de fraction est donc <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre une grille de 100 carrés dont certains sont ombragés. Quelle paire donne la partie ombragée sous forme décimale et sous forme de fraction irréductible, dans cet ordre ?", { t: corr, fb: "Exact : le comptage sur 100 donne le nombre décimal, et la fraction se réduit à partir du même comptage." }, ds, sol, { mode: "grid-pair", k: k });
  q.figure = u5gridSVG(k);
  return q;
}, ["Compte d'abord les carrés ombragés ; sur 100, ce comptage mène aux deux formes.", "Compte d'abord les carrés ombragés, puis divise par 100 pour le nombre décimal et réduis pour la fraction."]);

// 35. L2, 3.6: express a decimal in percent and fraction form as a pair.
// LEVELBASIS: u5-decimal-forms-pair=express a decimal in percent and fraction form together (3.6)
E("u5-decimal-forms-pair", 5, ["3.6"], 2, "gen", function () {
  var d = pick([8, 20, 25, 40, 50]), n = ri(1, 2 * d), att = 0;
  while ((n % d === 0 || (n * 1000) % d !== 0) && att < 200) { n = ri(1, 2 * d); att++; }
  if (n % d === 0 || (n * 1000) % d !== 0) { n = 3; d = 8; }
  var v = n / d, pct = v * 100;
  var g = u5gcd(n, d), fn = n / g, fd = d / g;
  var vStr = fmtD(v, 3);
  function pair(p, frn, frd) { return fmtD(p, 2) + " %, \\(" + FR(frn, frd) + "\\)"; }
  var corr = pair(pct, fn, fd);
  var cands = [
    { t: pair(pct / 10, fn, fd), fb: "Le pourcentage y déplace la virgule d'une seule position ; un nombre décimal se multiplie par 100 pour donner son pourcentage." },
    { t: pair(pct, fd, fn), fb: "La fraction y est renversée ; la valeur du nombre décimal va au numérateur, sur sa valeur de position." },
    { t: pair(pct, 2 * n, 2 * d), fb: "La fraction n'y est pas irréductible ; divise son numérateur et son dénominateur par leur facteur commun." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Multiplie par 100 pour le pourcentage, et écris le nombre décimal comme fraction puis réduis-la : \\[ \\begin{aligned} " + vStr + " \\times 100 &= " + fmtD(pct, 2) + "\\ \\% \\\\ " + vStr + " &= " + FR(n, d) + " = " + FR(fn, fd) + " \\end{aligned} \\] La paire est donc <b>" + corr + "</b>.";
  return mcq("Un rapport affirme que \\(" + vStr + "\\) des élèves d'une école prennent l'autobus. Quelle paire exprime cette quantité en pourcentage et sous forme de fraction irréductible, dans cet ordre ?", { t: corr, fb: "Exact : le pourcentage multiplie le nombre décimal par 100, et la fraction est la même valeur réduite." }, ds, sol, { mode: "decimal-pair", v: vStr });
}, ["Un nombre décimal, un pourcentage et une fraction peuvent nommer la même quantité ; convertis dans chaque sens à partir du nombre décimal.", "Multiplie d'abord le nombre décimal par 100 pour le pourcentage, puis écris-le comme fraction et réduis."]);

// 36. L2, 3.8: record a two-term ratio in colon form and in word form as a pair.
// LEVELBASIS: u5-two-term-forms-pair=record a two-term ratio in colon form and in word form (3.8)
E("u5-two-term-forms-pair", 5, ["3.8"], 2, "gen", function () {
  var ctxs = [
    { a: "compteurs rouges", b: "compteurs bleus" }, { a: "filles", b: "garçons" }, { a: "victoires", b: "défaites" },
    { a: "pommes", b: "oranges" }, { a: "chiens", b: "chats" }, { a: "voitures", b: "camions" },
    { a: "avants", b: "défenseurs" }, { a: "romans", b: "magazines" }
  ];
  var cx = pick(ctxs), a = ri(2, 15), b = ri(2, 15), att = 0;
  while (u5gcd(a, b) !== 1 && att < 60) { a = ri(2, 15); b = ri(2, 15); att++; }
  if (u5gcd(a, b) !== 1) { a = 3; b = 5; }
  function pair(c1, c2, w1, w2) { return c1 + ":" + c2 + " et " + w1 + " à " + w2; }
  var corr = pair(a, b, a, b);
  var cands = [
    { t: pair(b, a, b, a), fb: "Les deux formes y inversent l'ordre ; le rapport est demandé des " + cx.a + " aux " + cx.b + "." },
    { t: pair(a, b, b, a), fb: "La forme avec deux-points est exacte, mais la forme avec des mots inverse l'ordre des deux groupes." },
    { t: pair(a, a + b, a, a + b), fb: "Les deux formes y comparent le premier groupe au total ; la question demande les deux groupes l'un par rapport à l'autre." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Fais correspondre les comptages dans l'ordre nommé, dans les deux notations : \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + a + " : " + b + " \\end{aligned} \\] La paire de formes est donc <b>" + corr + "</b>.";
  return mcq("Un groupe compte " + a + " " + cx.a + " et " + b + " " + cx.b + ". Quelle paire note le rapport des " + cx.a + " aux " + cx.b + " avec deux-points et avec des mots, dans cet ordre ?", { t: corr, fb: "Exact : les deux formes gardent les comptages dans l'ordre où les groupes sont nommés." }, ds, sol, { mode: "two-term-pair", a: a, b: b });
}, ["Un rapport garde l'ordre des groupes exactement comme ils sont nommés, dans chaque forme où il s'écrit.", "Écris d'abord le comptage du groupe nommé en premier, puis celui du groupe nommé en deuxième, dans les deux formes."]);

// 37. L2, 3.9: express a three-term ratio in simplest form from counted amounts.
// LEVELBASIS: u5-three-term-simplest=express a three-term ratio in simplest form from counted amounts (3.9)
E("u5-three-term-simplest", 5, ["3.9"], 2, "gen", function () {
  var ctxs = [
    { n: ["peinture rouge", "peinture jaune", "peinture blanche"] }, { n: ["pièces de 5 cents", "pièces de 10 cents", "pièces de 25 cents"] },
    { n: ["pommes", "poires", "prunes"] }, { n: ["tambours", "guitares", "violons"] },
    { n: ["élèves de 7e année", "élèves de 8e année", "élèves de 9e année"] }, { n: ["sable", "gravier", "ciment"] }
  ];
  var cx = pick(ctxs);
  var triples = [[2, 3, 5], [3, 4, 2], [4, 5, 3], [5, 3, 4], [2, 5, 3], [3, 5, 4], [5, 2, 3], [4, 3, 5]];
  var tp = pick(triples), m = ri(2, 5);
  var a = tp[0], b = tp[1], c = tp[2], A = a * m, B = b * m, C = c * m;
  var corr = a + ":" + b + ":" + c;
  var cands = [
    { t: A + ":" + B + ":" + C, fb: "C'est le rapport avec les quantités comptées ; la question demande la forme irréductible, donc divise chaque terme par " + m + "." },
    { t: c + ":" + b + ":" + a, fb: "Cela inverse l'ordre des groupes ; les termes doivent suivre l'ordre où les groupes sont nommés." },
    { t: a + ":" + b + ":" + (a + b + c), fb: "Cela met le total des parties à la place du troisième groupe ; le troisième terme est le comptage du troisième groupe, réduit." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Note les comptages comme un rapport, puis divise chaque terme par leur facteur commun : \\[ \\begin{aligned} " + cx.n[0] + " : " + cx.n[1] + " : " + cx.n[2] + " &= " + A + " : " + B + " : " + C + " \\\\ &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] Le rapport sous forme irréductible est donc <b>" + corr + "</b>.";
  return mcq("Une collection compte " + A + " " + cx.n[0] + ", " + B + " " + cx.n[1] + " et " + C + " " + cx.n[2] + ". Quel est le rapport des " + cx.n[0] + " aux " + cx.n[1] + " aux " + cx.n[2] + ", sous forme irréductible ?", { t: corr, fb: "Exact : les trois termes sont divisés par le même facteur commun et gardent leur ordre." }, ds, sol, { mode: "three-term-simplest", a: A, b: B, c: C });
}, ["Un rapport à trois termes sous forme irréductible divise les trois termes par le même facteur commun.", "Écris d'abord le rapport avec les quantités comptées, dans l'ordre nommé."]);

// 38. L2, 3.10: express both parts of a part-to-part ratio as part-to-whole fractions.
// LEVELBASIS: u5-part-whole-pair=express both parts of a part-to-part ratio as part-to-whole fractions (3.10)
E("u5-part-whole-pair", 5, ["3.10"], 2, "gen", function () {
  var ctxs = [
    { a: "compteurs rouges", b: "compteurs bleus" }, { a: "garçons", b: "filles" },
    { a: "victoires", b: "défaites" }, { a: "livres de fiction", b: "livres documentaires" }
  ];
  var cx = pick(ctxs), a = ri(2, 14), b = ri(2, 14), att2 = 0;
  while (a === b && att2 < 60) { b = ri(2, 14); att2++; }
  if (a === b) b = a + 1;
  var tot = a + b;
  var ga = u5gcd(a, tot), gb = u5gcd(b, tot), gab = u5gcd(a, b);
  var fa = "\\(" + FR(a / ga, tot / ga) + "\\)", fbk = "\\(" + FR(b / gb, tot / gb) + "\\)";
  var corr = fa + " et " + fbk;
  var cands = [
    { t: fbk + " et " + fa, fb: "Cette paire donne d'abord la fraction du deuxième groupe ; la question demande les " + cx.a + " d'abord, puis les " + cx.b + "." },
    { t: "\\(" + FR(a / gab, b / gab) + "\\) et " + fbk, fb: "La première fraction y est le rapport partie à partie écrit comme fraction ; une fraction partie à entier utilise le total comme dénominateur." },
    { t: "\\(" + FR(2 * a, 2 * tot) + "\\) et \\(" + FR(2 * b, 2 * tot) + "\\)", fb: "Ces fractions ont les bonnes valeurs mais ne sont pas irréductibles ; divise chaque numérateur et dénominateur par leur facteur commun." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "L'entier est la somme des deux parties, et chaque partie va sur cet entier : \\[ \\begin{aligned} \\text{entier} &= " + a + " + " + b + " = " + tot + " \\\\ " + cx.a + " &= " + FR(a, tot) + " = " + FR(a / ga, tot / ga) + " \\\\ " + cx.b + " &= " + FR(b, tot) + " = " + FR(b / gb, tot / gb) + " \\end{aligned} \\] Les fractions sont donc <b>" + corr + "</b>.";
  return mcq("Le rapport des " + cx.a + " aux " + cx.b + " dans un ensemble est de " + a + ":" + b + ". Quelle fraction de l'ensemble entier forment les " + cx.a + ", et quelle fraction forment les " + cx.b + " ? Donne les deux fractions sous forme irréductible, dans cet ordre.", { t: corr, fb: "Exact : chaque partie est placée sur le total des deux parties et réduite." }, ds, sol, { mode: "part-whole-pair", a: a, b: b });
}, ["Partie à entier veut dire que le dénominateur est la somme des deux parties, pour chaque partie séparément.", "Additionne d'abord les deux termes du rapport pour obtenir l'entier."]);

// 39. L2, 3.12: identify a ratio in a real-life example, record it in simplest form and describe it.
// LEVELBASIS: u5-identify-describe-ratio=identify a ratio in a real-life example, record it in simplest form and describe it (3.12)
E("u5-identify-describe-ratio", 5, ["3.12"], 2, "gen", function () {
  var ctxs = [
    { s: "Un comptage à la cafétéria trouve {A} boîtes de jus et {B} cartons de lait sur la ligne du dîner.", a: "boîtes de jus", b: "cartons de lait" },
    { s: "Un sondage sur les animaux compte {A} chiens et {B} chats dans un quartier.", a: "chiens", b: "chats" },
    { s: "Un comptage dans un stationnement trouve {A} voitures et {B} camionnettes avant une partie.", a: "voitures", b: "camionnettes" },
    { s: "Un inventaire de la bibliothèque de classe compte {A} albums et {B} romans sur une étagère.", a: "albums", b: "romans" },
    { s: "Une cantine d'aréna vend {A} chocolats chauds et {B} thés pendant l'entracte.", a: "chocolats chauds", b: "thés" },
    { s: "Un groupe de randonnée compte {A} adultes et {B} jeunes lors d'une sortie du samedi.", a: "adultes", b: "jeunes" }
  ];
  var cx = pick(ctxs);
  var basePairs = [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 7], [2, 5], [4, 7], [5, 3], [7, 4], [3, 2], [5, 4]];
  var bp = pick(basePairs), m = ri(2, 6), A = bp[0] * m, B = bp[1] * m;
  function stmt(r1, r2, e1, e2) { return "Le rapport des " + cx.a + " aux " + cx.b + " est de " + r1 + ":" + r2 + ", ce qui veut dire que pour chaque " + e1 + " " + cx.a + ", il y a " + e2 + " " + cx.b + "."; }
  var corr = stmt(bp[0], bp[1], bp[0], bp[1]);
  var cands = [
    { t: stmt(bp[0], bp[1], bp[1], bp[0]), fb: "Le rapport noté est exact, mais la description échange les deux groupes ; le premier nombre du rapport va avec le premier groupe." },
    { t: stmt(A, B, A, B), fb: "Cet énoncé utilise les quantités comptées ; la question demande le rapport noté sous forme irréductible." },
    { t: "Le rapport des " + cx.a + " aux " + cx.b + " est de " + bp[0] + ":" + (bp[0] + bp[1]) + ", ce qui veut dire que " + bp[0] + " articles sur chaque " + (bp[0] + bp[1]) + " comptés sont des " + cx.a + ".", fb: "Cela compare le premier groupe au total ; un rapport ici compare les deux groupes l'un à l'autre." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Note les comptages comme un rapport, divise les deux termes par leur facteur commun, et décris le résultat dans le même ordre : \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + A + " : " + B + " \\\\ &= " + bp[0] + " : " + bp[1] + " \\end{aligned} \\] L'énoncé exact est donc : <b>" + corr + "</b>";
  return mcq(cx.s.replace("{A}", A).replace("{B}", B) + " Quel énoncé note le rapport sous forme irréductible et le décrit exactement ?", { t: corr, fb: "Exact : le rapport est réduit, et la description garde les deux groupes dans le même ordre." }, ds, sol, { mode: "identify-describe", a: A, b: B });
}, ["Les comptages de la vie réelle deviennent d'abord un rapport ; la forme irréductible divise les deux termes par le même nombre, et la description suit le même ordre.", "Écris d'abord le rapport avec les quantités comptées, dans l'ordre nommé."]);

// 40. L2, 3.13, var: explain the meaning of a/b for a scaled batch in a context.
// LEVELBASIS: u5-meaning-scaled-batch=explain the meaning of a/b for a scaled batch in a context (3.13)
E("u5-meaning-scaled-batch", 5, ["3.13"], 2, "var", varset([
  function () {
    var sol = "Sous forme de rapport, les deux nombres comparent deux quantités distinctes, et un lot garde la comparaison quand les deux quantités sont multipliées par le même facteur : \\[ \\begin{aligned} " + FR(2, 3) + " &\\text{ veut dire } 2 \\text{ pour } 3, \\text{ et } 6 \\text{ pour } 9 \\text{ est cela multiplié par } 3 \\end{aligned} \\] L'explication est donc : <b>pour chaque 2 tasses de sirop, il y a 3 tasses d'eau, et 6 pour 9 garde cette comparaison</b>.";
    return mcq("Dans un mélange de jus, le rapport du sirop à l'eau s'écrit \\(" + FR(2, 3) + "\\). Un grand lot du mélange utilise 6 tasses de sirop et 9 tasses d'eau. Quel énoncé explique ce que le rapport veut dire pour ce lot ?", { t: "Le rapport veut dire que pour chaque 2 tasses de sirop, il y a 3 tasses d'eau, et le lot garde cette comparaison : 6 pour 9, c'est 2 pour 3 multiplié par 3.", fb: "Exact : les quantités du lot sont les quantités du rapport multipliées par le même facteur, 3." }, [
      { t: "Le rapport veut dire que le sirop forme 2 tasses sur chaque 5 tasses du lot entier, et le lot le montre parce que ses deux quantités donnent 15 tasses au total.", fb: "Cela lit la fraction comme partie à entier ; ici, les deux nombres comparent le sirop à l'eau directement." },
      { t: "Le rapport veut dire que pour chaque 3 tasses de sirop, il y a 2 tasses d'eau, et le lot garde cette comparaison : 6 pour 9, c'est 3 pour 2 multiplié par 3.", fb: "Cela inverse les deux quantités ; le sirop est nommé en premier, donc sa quantité vient en premier dans la comparaison." },
      { t: "Le rapport veut dire que pour chaque 2 tasses de sirop, il y a 3 tasses d'eau, donc un lot de 6 tasses de sirop demanderait 12 tasses d'eau pour le garder.", fb: "Multiplier par un facteur multiplie les deux quantités : 6 tasses de sirop vont avec 9 tasses d'eau, pas 12." }
    ], sol, { mode: "meaning-batch-23" });
  },
  function () {
    var sol = "La fraction compare le premier groupe au deuxième groupe, et le groupe d'entraînement multiplie les deux nombres par 3 : \\[ \\begin{aligned} " + FR(4, 5) + " &\\text{ veut dire } 4 \\text{ pour } 5, \\text{ et } 12 \\text{ pour } 15 \\text{ est cela multiplié par } 3 \\end{aligned} \\] L'explication est donc : <b>pour chaque 4 garçons, il y a 5 filles, et 12 pour 15 garde cette comparaison</b>.";
    return mcq("À un entraînement, le rapport des garçons aux filles s'écrit \\(" + FR(4, 5) + "\\). Un groupe d'entraînement compte 12 garçons et 15 filles. Quel énoncé explique ce que le rapport veut dire pour ce groupe ?", { t: "Le rapport veut dire que pour chaque 4 garçons à l'entraînement, il y a 5 filles à l'entraînement, et le groupe garde cette comparaison : 12 pour 15, c'est 4 pour 5 multiplié par 3.", fb: "Exact : les quantités du groupe sont les quantités du rapport multipliées par le même facteur, 3." }, [
      { t: "Le rapport veut dire que les garçons forment 4 élèves sur chaque 9 élèves du groupe entier, et le groupe le montre parce que ses deux quantités donnent 27 élèves au total.", fb: "Cela lit la fraction comme partie à entier ; ici, les nombres comparent les deux groupes l'un à l'autre." },
      { t: "Le rapport veut dire que pour chaque 5 garçons à l'entraînement, il y a 4 filles à l'entraînement, et le groupe garde cette comparaison : 12 pour 15, c'est 5 pour 4 multiplié par 3.", fb: "Cela inverse les groupes ; les garçons sont nommés en premier, donc leur nombre vient en premier dans la comparaison." },
      { t: "Le rapport veut dire que pour chaque 4 garçons à l'entraînement, il y a 5 filles à l'entraînement, donc un groupe de 12 garçons demanderait 20 filles pour le garder.", fb: "Multiplier par un facteur multiplie les deux quantités : 12 garçons vont avec 15 filles, pas 20." }
    ], sol, { mode: "meaning-batch-45" });
  },
  function () {
    var sol = "Une fraction de rapport garde les deux quantités et l'ordre où elles sont nommées, et le lot multiplie les deux par 3 : \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ veut dire } 5 \\text{ pour } 2, \\text{ et } 15 \\text{ pour } 6 \\text{ est cela multiplié par } 3 \\end{aligned} \\] L'explication est donc : <b>pour chaque 5 tasses de farine, il y a 2 tasses de sucre, et 15 pour 6 garde cette comparaison</b>.";
    return mcq("Dans une recette, le rapport de la farine au sucre s'écrit \\(" + FR(5, 2) + "\\). Un grand lot utilise 15 tasses de farine et 6 tasses de sucre. Quel énoncé explique ce que le rapport veut dire pour ce lot ?", { t: "Le rapport veut dire que pour chaque 5 tasses de farine, il y a 2 tasses de sucre, et le lot garde cette comparaison : 15 pour 6, c'est 5 pour 2 multiplié par 3.", fb: "Exact : les quantités du lot sont les quantités du rapport multipliées par le même facteur, 3." }, [
      { t: "Le rapport veut dire que la farine forme 5 tasses sur chaque 7 tasses du lot entier, et le lot le montre parce que ses deux quantités donnent 21 tasses au total.", fb: "Cela lit la fraction comme partie à entier ; ici, les nombres comparent les deux ingrédients l'un à l'autre." },
      { t: "Le rapport veut dire que pour chaque 2 tasses de farine, il y a 5 tasses de sucre, et le lot garde cette comparaison : 15 pour 6, c'est 2 pour 5 multiplié par 3.", fb: "Cela inverse les ingrédients ; la farine est nommée en premier dans le rapport, donc sa quantité vient en premier." },
      { t: "Le rapport veut dire que pour chaque 5 tasses de farine, il y a 2 tasses de sucre, donc un lot de 15 tasses de farine demanderait 8 tasses de sucre pour le garder.", fb: "Multiplier par un facteur multiplie les deux quantités : 15 tasses de farine vont avec 6 tasses de sucre, pas 8." }
    ], sol, { mode: "meaning-batch-52" });
  },
  function () {
    var sol = "Chaque nombre du rapport appartient à une des deux couleurs comparées, et le bac multiplie les deux nombres par 4 : \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ veut dire } 3 \\text{ pour } 4, \\text{ et } 12 \\text{ pour } 16 \\text{ est cela multiplié par } 4 \\end{aligned} \\] L'explication est donc : <b>pour chaque 3 compteurs rouges, il y a 4 compteurs bleus, et 12 pour 16 garde cette comparaison</b>.";
    return mcq("Dans un bac, le rapport des compteurs rouges aux compteurs bleus s'écrit \\(" + FR(3, 4) + "\\). Un plus grand bac compte 12 compteurs rouges et 16 compteurs bleus. Quel énoncé explique ce que le rapport veut dire pour ce bac ?", { t: "Le rapport veut dire que pour chaque 3 compteurs rouges, il y a 4 compteurs bleus, et le bac garde cette comparaison : 12 pour 16, c'est 3 pour 4 multiplié par 4.", fb: "Exact : les quantités du bac sont les quantités du rapport multipliées par le même facteur, 4." }, [
      { t: "Le rapport veut dire que les compteurs rouges forment 3 compteurs sur chaque 7 compteurs du bac entier, et le bac le montre parce que ses deux quantités donnent 28 compteurs au total.", fb: "Cela lit la fraction comme partie à entier ; le 4 ici est le comptage des bleus, pas une partie d'un total de 7." },
      { t: "Le rapport veut dire que pour chaque 4 compteurs rouges, il y a 3 compteurs bleus, et le bac garde cette comparaison : 12 pour 16, c'est 4 pour 3 multiplié par 4.", fb: "Cela inverse les couleurs ; le rouge est nommé en premier, donc son comptage vient en premier dans la comparaison." },
      { t: "Le rapport veut dire que pour chaque 3 compteurs rouges, il y a 4 compteurs bleus, donc un bac de 12 compteurs rouges demanderait 20 compteurs bleus pour le garder.", fb: "Multiplier par un facteur multiplie les deux quantités : 12 compteurs rouges vont avec 16 compteurs bleus, pas 20." }
    ], sol, { mode: "meaning-batch-34" });
  }
]), ["Dans un rapport, une fraction compare deux quantités l'une à l'autre, et un plus grand lot garde la comparaison quand les deux quantités sont multipliées par le même facteur.", "Nomme d'abord à quelle quantité chaque nombre du rapport appartient, puis vérifie le lot par rapport à cette comparaison."]);

// 41. L2, 3.14, var: provide a context where a/b represents a rate, with the amount for one unit.
// LEVELBASIS: u5-rate-context-unit=provide a context for a/b as a rate and state the amount for one unit (3.14)
E("u5-rate-context-unit", 5, ["3.14"], 2, "var", varset([
  function () {
    var sol = "Un taux compare des quantités dans deux unités différentes, et la quantité pour une unité vient d'une division : \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ comme taux lie } 5 \\text{ cm à } 2 \\text{ semaines, et } 5 \\div 2 = 2{,}5 \\text{ cm pour une semaine} \\end{aligned} \\] La réponse est donc : <b>une plante qui pousse de 5 cm en 2 semaines, à 2,5 cm pour une semaine</b>.";
    return mcq("Dans quel contexte \\(" + FR(5, 2) + "\\) représente-t-il un taux, et quelle est la quantité pour une unité dans ce contexte ?", { t: "Une plante pousse de 5 cm en 2 semaines. La quantité pour une semaine est de 2,5 cm.", fb: "Exact : les centimètres et les semaines sont des unités différentes, et 5 divisé par 2 donne la croissance pour une semaine." }, [
      { t: "Une plante pousse de 5 cm en 2 semaines. La quantité pour une semaine est de 7 cm.", fb: "Le contexte est un taux, mais la quantité pour une semaine vient de 5 divisé par 2, pas de leur addition." },
      { t: "Une étagère contient 5 jeux de société pour chaque 2 jeux de cartes. La quantité pour une semaine est de 2,5 cm.", fb: "Les deux quantités y comptent des jeux, le même genre, donc cette comparaison est un rapport, pas un taux." },
      { t: "Cinq des 2 pains cuits ont été vendus à midi. La quantité pour une semaine est de 2,5 cm.", fb: "Une partie ne peut pas être 5 de 2 pains de cette façon ; les nombres n'y forment pas un taux." }
    ], sol, { mode: "rate-unit-52" });
  },
  function () {
    var sol = "La distance comparée au temps est l'appariement de taux classique, et la quantité pour une unité vient d'une division : \\[ \\begin{aligned} " + FR(90, 2) + " &\\text{ comme taux lie } 90 \\text{ km à } 2 \\text{ h, et } 90 \\div 2 = 45 \\text{ km pour une heure} \\end{aligned} \\] La réponse est donc : <b>un autobus qui parcourt 90 km en 2 h, à 45 km pour une heure</b>.";
    return mcq("Dans quel contexte \\(" + FR(90, 2) + "\\) représente-t-il un taux, et quelle est la quantité pour une unité dans ce contexte ?", { t: "Un autobus parcourt 90 km en 2 h. La quantité pour une heure est de 45 km.", fb: "Exact : les kilomètres et les heures sont des unités différentes, et 90 divisé par 2 donne la distance pour une heure." }, [
      { t: "Un autobus parcourt 90 km en 2 h. La quantité pour une heure est de 92 km.", fb: "Le contexte est un taux, mais la quantité pour une heure vient de 90 divisé par 2, pas de leur addition." },
      { t: "Un stationnement contient 90 voitures pour chaque 2 camions. La quantité pour une heure est de 45 km.", fb: "Les deux quantités y comptent des véhicules, le même genre, donc cette comparaison est un rapport, pas un taux." },
      { t: "Quatre-vingt-dix des 2 traversiers étaient à l'heure aujourd'hui. La quantité pour une heure est de 45 km.", fb: "Une partie ne peut pas être 90 de 2 traversiers de cette façon ; les nombres n'y forment pas un taux." }
    ], sol, { mode: "rate-unit-902" });
  },
  function () {
    var sol = "L'argent gagné comparé au temps de travail forme un taux, et la quantité pour une unité vient d'une division : \\[ \\begin{aligned} " + FR(36, 3) + " &\\text{ comme taux lie } 36 \\text{ dollars à } 3 \\text{ h, et } 36 \\div 3 = 12 \\text{ dollars pour une heure} \\end{aligned} \\] La réponse est donc : <b>un travailleur qui gagne 36 $ en 3 h, à 12 dollars pour une heure</b>.";
    return mcq("Dans quel contexte \\(" + FR(36, 3) + "\\) représente-t-il un taux, et quelle est la quantité pour une unité dans ce contexte ?", { t: "Un travailleur gagne 36 $ en 3 h de travail. La quantité pour une heure est de 12 dollars.", fb: "Exact : les dollars et les heures sont des unités différentes, et 36 divisé par 3 donne les gains pour une heure." }, [
      { t: "Un travailleur gagne 36 $ en 3 h de travail. La quantité pour une heure est de 39 dollars.", fb: "Le contexte est un taux, mais la quantité pour une heure vient de 36 divisé par 3, pas de leur addition." },
      { t: "Une étagère contient 36 romans pour chaque 3 biographies. La quantité pour une heure est de 12 dollars.", fb: "Les deux quantités y comptent des livres, le même genre, donc cette comparaison est un rapport, pas un taux." },
      { t: "Trente-six des 3 quarts de travail d'un magasin sont des quarts de jour. La quantité pour une heure est de 12 dollars.", fb: "Une partie ne peut pas être 36 de 3 quarts de travail de cette façon ; les nombres n'y forment pas un taux." }
    ], sol, { mode: "rate-unit-363" });
  },
  function () {
    var sol = "Le volume comparé au temps forme un taux pour l'eau qui coule, et la quantité pour une unité vient d'une division : \\[ \\begin{aligned} " + FR(48, 4) + " &\\text{ comme taux lie } 48 \\text{ L à } 4 \\text{ min, et } 48 \\div 4 = 12 \\text{ L pour une minute} \\end{aligned} \\] La réponse est donc : <b>un boyau qui fournit 48 L en 4 min, à 12 L pour une minute</b>.";
    return mcq("Dans quel contexte \\(" + FR(48, 4) + "\\) représente-t-il un taux, et quelle est la quantité pour une unité dans ce contexte ?", { t: "Un boyau fournit 48 L d'eau en 4 min. La quantité pour une minute est de 12 L.", fb: "Exact : les litres et les minutes sont des unités différentes, et 48 divisé par 4 donne le volume pour une minute." }, [
      { t: "Un boyau fournit 48 L d'eau en 4 min. La quantité pour une minute est de 52 L.", fb: "Le contexte est un taux, mais la quantité pour une minute vient de 48 divisé par 4, pas de leur addition." },
      { t: "Un parc de réservoirs compte 48 grands réservoirs pour chaque 4 petits réservoirs. La quantité pour une minute est de 12 L.", fb: "Les deux quantités y comptent des réservoirs, le même genre, donc cette comparaison est un rapport, pas un taux." },
      { t: "Quarante-huit des 4 valves d'un tuyau sont ouvertes. La quantité pour une minute est de 12 L.", fb: "Une partie ne peut pas être 48 de 4 valves de cette façon ; les nombres n'y forment pas un taux." }
    ], sol, { mode: "rate-unit-484" });
  },
  function () {
    var sol = "Les pages comparées au temps forment un taux pour la vitesse de lecture, et la quantité pour une unité vient d'une division : \\[ \\begin{aligned} " + FR(15, 5) + " &\\text{ comme taux lie } 15 \\text{ pages à } 5 \\text{ min, et } 15 \\div 5 = 3 \\text{ pages pour une minute} \\end{aligned} \\] La réponse est donc : <b>un élève qui lit 15 pages en 5 min, à 3 pages pour une minute</b>.";
    return mcq("Dans quel contexte \\(" + FR(15, 5) + "\\) représente-t-il un taux, et quelle est la quantité pour une unité dans ce contexte ?", { t: "Un élève lit 15 pages en 5 min. La quantité pour une minute est de 3 pages.", fb: "Exact : les pages et les minutes sont des unités différentes, et 15 divisé par 5 donne les pages pour une minute." }, [
      { t: "Un élève lit 15 pages en 5 min. La quantité pour une minute est de 20 pages.", fb: "Le contexte est un taux, mais la quantité pour une minute vient de 15 divisé par 5, pas de leur addition." },
      { t: "Un présentoir contient 15 livres à couverture rigide pour chaque 5 livres de poche. La quantité pour une minute est de 3 pages.", fb: "Les deux quantités y comptent des livres, le même genre, donc cette comparaison est un rapport, pas un taux." },
      { t: "Quinze des 5 chapitres assignés étaient terminés. La quantité pour une minute est de 3 pages.", fb: "Une partie ne peut pas être 15 de 5 chapitres de cette façon ; les nombres n'y forment pas un taux." }
    ], sol, { mode: "rate-unit-155" });
  }
]), ["Un contexte de taux apparie deux unités différentes, et la quantité pour une unité est la première quantité divisée par la deuxième.", "Vérifie d'abord les unités des deux nombres : des unités différentes pointent vers un taux."]);

// 42. L2, 3.15, var: provide a context where a/b represents a ratio, with the same comparison in smaller numbers.
// LEVELBASIS: u5-ratio-context-equivalent=provide a context for a/b as a ratio and give the same comparison in smaller numbers (3.15)
E("u5-ratio-context-equivalent", 5, ["3.15"], 2, "var", varset([
  function () {
    var sol = "Un rapport compare deux quantités distinctes du même genre, et diviser les deux termes par leur facteur commun donne la même comparaison en plus petits nombres : \\[ \\begin{aligned} " + FR(6, 4) + " &\\text{ comme rapport veut dire } 6 \\text{ pour } 4, \\text{ la même chose que } 3 \\text{ pour } 2 \\end{aligned} \\] La réponse est donc : <b>un bac avec 6 stylos rouges pour chaque 4 stylos bleus, la même comparaison que 3 pour 2</b>.";
    return mcq("Dans quel contexte \\(" + FR(6, 4) + "\\) représente-t-il un rapport, et quelle comparaison en plus petits nombres est le même rapport ?", { t: "Un bac contient 6 stylos rouges pour chaque 4 stylos bleus. La même comparaison en plus petits nombres est 3 stylos rouges pour chaque 2 stylos bleus.", fb: "Exact : deux groupes sont comparés, et diviser les deux termes par 2 garde la même comparaison." }, [
      { t: "Un bac contient 6 stylos rouges pour chaque 4 stylos bleus. La même comparaison en plus petits nombres est 2 stylos rouges pour chaque 3 stylos bleus.", fb: "Le contexte est un rapport, mais la comparaison en plus petits nombres inverse les deux groupes ; divise les deux termes par 2 dans le même ordre." },
      { t: "Six des 10 stylos d'un tiroir sont des stylos rouges. La même comparaison en plus petits nombres est 3 stylos rouges pour chaque 2 stylos bleus.", fb: "C'est une partie d'un seul entier de stylos dans un tiroir, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Une voiture parcourt 6 km en 4 minutes sur une route vers la ville. La même comparaison en plus petits nombres est 3 stylos rouges pour chaque 2 stylos bleus.", fb: "Cela compare deux unités différentes, la distance et le temps, donc c'est une situation de taux, pas de rapport." }
    ], sol, { mode: "ratio-equiv-64" });
  },
  function () {
    var sol = "Les deux nombres doivent nommer deux groupes comparés, et diviser les deux termes par 2 donne la même comparaison : \\[ \\begin{aligned} " + FR(10, 6) + " &\\text{ comme rapport veut dire } 10 \\text{ pour } 6, \\text{ la même chose que } 5 \\text{ pour } 3 \\end{aligned} \\] La réponse est donc : <b>une étagère avec 10 romans pour chaque 6 bandes dessinées, la même comparaison que 5 pour 3</b>.";
    return mcq("Dans quel contexte \\(" + FR(10, 6) + "\\) représente-t-il un rapport, et quelle comparaison en plus petits nombres est le même rapport ?", { t: "Une étagère contient 10 romans pour chaque 6 bandes dessinées. La même comparaison en plus petits nombres est 5 romans pour chaque 3 bandes dessinées.", fb: "Exact : les romans et les bandes dessinées sont deux groupes comparés, et diviser les deux termes par 2 garde la comparaison." }, [
      { t: "Une étagère contient 10 romans pour chaque 6 bandes dessinées. La même comparaison en plus petits nombres est 3 romans pour chaque 5 bandes dessinées.", fb: "Le contexte est un rapport, mais la comparaison en plus petits nombres inverse les deux groupes ; divise les deux termes par 2 dans le même ordre." },
      { t: "Dix des 16 livres de l'étagère sont des romans. La même comparaison en plus petits nombres est 5 romans pour chaque 3 bandes dessinées.", fb: "C'est une partie d'une seule étagère entière de livres, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Un boyau remplit 10 L en 6 minutes dans le jardin. La même comparaison en plus petits nombres est 5 romans pour chaque 3 bandes dessinées.", fb: "Cela compare des litres à des minutes, deux unités différentes, donc c'est une situation de taux, pas de rapport." }
    ], sol, { mode: "ratio-equiv-106" });
  },
  function () {
    var sol = "Les victoires et les défaites sont deux résultats distincts comparés, et diviser les deux termes par 3 donne la même comparaison : \\[ \\begin{aligned} " + FR(9, 6) + " &\\text{ comme rapport veut dire } 9 \\text{ pour } 6, \\text{ la même chose que } 3 \\text{ pour } 2 \\end{aligned} \\] La réponse est donc : <b>une équipe avec 9 victoires pour chaque 6 défaites, la même comparaison que 3 pour 2</b>.";
    return mcq("Dans quel contexte \\(" + FR(9, 6) + "\\) représente-t-il un rapport, et quelle comparaison en plus petits nombres est le même rapport ?", { t: "Une équipe compte 9 victoires pour chaque 6 défaites cette saison. La même comparaison en plus petits nombres est 3 victoires pour chaque 2 défaites.", fb: "Exact : les victoires et les défaites sont deux comptages comparés, et diviser les deux termes par 3 garde la comparaison." }, [
      { t: "Une équipe compte 9 victoires pour chaque 6 défaites cette saison. La même comparaison en plus petits nombres est 2 victoires pour chaque 3 défaites.", fb: "Le contexte est un rapport, mais la comparaison en plus petits nombres inverse les deux résultats ; divise les deux termes par 3 dans le même ordre." },
      { t: "Neuf des 15 parties jouées par l'équipe étaient des victoires. La même comparaison en plus petits nombres est 3 victoires pour chaque 2 défaites.", fb: "C'est une partie d'une seule saison entière de parties, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Une surfaceuse couvre 9 m en 6 secondes sur la glace. La même comparaison en plus petits nombres est 3 victoires pour chaque 2 défaites.", fb: "Cela compare des mètres à des secondes, deux unités différentes, donc c'est une situation de taux, pas de rapport." }
    ], sol, { mode: "ratio-equiv-96" });
  },
  function () {
    var sol = "Deux types de plantes dans le même jardin sont comparés directement, et diviser les deux termes par 4 donne la même comparaison : \\[ \\begin{aligned} " + FR(8, 4) + " &\\text{ comme rapport veut dire } 8 \\text{ pour } 4, \\text{ la même chose que } 2 \\text{ pour } 1 \\end{aligned} \\] La réponse est donc : <b>un jardin avec 8 rosiers pour chaque 4 plaques de tulipes, la même comparaison que 2 pour 1</b>.";
    return mcq("Dans quel contexte \\(" + FR(8, 4) + "\\) représente-t-il un rapport, et quelle comparaison en plus petits nombres est le même rapport ?", { t: "Un jardin compte 8 rosiers pour chaque 4 plaques de tulipes. La même comparaison en plus petits nombres est 2 rosiers pour chaque 1 plaque de tulipes.", fb: "Exact : deux groupes de plantes sont comparés, et diviser les deux termes par 4 garde la comparaison." }, [
      { t: "Un jardin compte 8 rosiers pour chaque 4 plaques de tulipes. La même comparaison en plus petits nombres est 1 rosier pour chaque 2 plaques de tulipes.", fb: "Le contexte est un rapport, mais la comparaison en plus petits nombres inverse les deux groupes ; divise les deux termes par 4 dans le même ordre." },
      { t: "Huit des 12 plantations du jardin sont des rosiers. La même comparaison en plus petits nombres est 2 rosiers pour chaque 1 plaque de tulipes.", fb: "C'est une partie d'un seul jardin entier, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Il tombe 8 cm de pluie en 4 heures pendant une tempête. La même comparaison en plus petits nombres est 2 rosiers pour chaque 1 plaque de tulipes.", fb: "Cela compare des centimètres à des heures, deux unités différentes, donc c'est une situation de taux, pas de rapport." }
    ], sol, { mode: "ratio-equiv-84" });
  },
  function () {
    var sol = "Deux types de chansons dans la même liste sont comparés l'un à l'autre, et diviser les deux termes par 3 donne la même comparaison : \\[ \\begin{aligned} " + FR(12, 9) + " &\\text{ comme rapport veut dire } 12 \\text{ pour } 9, \\text{ la même chose que } 4 \\text{ pour } 3 \\end{aligned} \\] La réponse est donc : <b>une liste de lecture avec 12 chansons rock pour chaque 9 chansons pop, la même comparaison que 4 pour 3</b>.";
    return mcq("Dans quel contexte \\(" + FR(12, 9) + "\\) représente-t-il un rapport, et quelle comparaison en plus petits nombres est le même rapport ?", { t: "Une liste de lecture compte 12 chansons rock pour chaque 9 chansons pop. La même comparaison en plus petits nombres est 4 chansons rock pour chaque 3 chansons pop.", fb: "Exact : les chansons rock et pop sont deux groupes comparés, et diviser les deux termes par 3 garde la comparaison." }, [
      { t: "Une liste de lecture compte 12 chansons rock pour chaque 9 chansons pop. La même comparaison en plus petits nombres est 3 chansons rock pour chaque 4 chansons pop.", fb: "Le contexte est un rapport, mais la comparaison en plus petits nombres inverse les deux groupes ; divise les deux termes par 3 dans le même ordre." },
      { t: "Douze des 21 chansons d'un album sont des chansons rock. La même comparaison en plus petits nombres est 4 chansons rock pour chaque 3 chansons pop.", fb: "C'est une partie d'un seul album entier, une fraction partie à entier, pas une comparaison de deux groupes." },
      { t: "Un haut-parleur joue 12 chansons en 9 minutes lors d'une danse à l'école. La même comparaison en plus petits nombres est 4 chansons rock pour chaque 3 chansons pop.", fb: "Cela compare des chansons à des minutes, deux unités différentes, donc c'est une situation de taux, pas de rapport." }
    ], sol, { mode: "ratio-equiv-129" });
  }
]), ["Un contexte de rapport compare deux quantités distinctes, et le même rapport en plus petits nombres divise les deux termes par leur facteur commun.", "Vérifie d'abord ce que les deux nombres décrivent : deux groupes, un seul entier, ou deux unités différentes."]);

// 43. L2, 3.16: express a rate with symbols and state the amount for one unit.
// LEVELBASIS: u5-express-rate-pair=express a rate with symbols and state the amount for one unit (3.16)
E("u5-express-rate-pair", 5, ["3.16"], 2, "gen", function () {
  var tmpls = [
    { desc: "Un autobus parcourt {A} km en {B} h", u1: "km", u2: "h", w1: "kilomètres", w2: "heure", ur: [15, 40], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "Un robinet remplit {A} L en {B} min", u1: "L", u2: "min", w1: "litres", w2: "minute", ur: [5, 25], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "Un travailleur gagne {A} $ en {B} h", u1: "$", u2: "h", w1: "dollars", w2: "heure", ur: [8, 20], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "Une imprimante imprime {A} pages en {B} min", u1: "pages", u2: "min", w1: "pages", w2: "minute", ur: [10, 40], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "Un traversier transporte {A} passagers en {B} courses", u1: "passagers", u2: "courses", w1: "passagers", w2: "course", ur: [20, 45], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "Un cœur bat {A} fois en {B} min", u1: "battements", u2: "min", w1: "battements", w2: "minute", ur: [40, 80], br: [2, 3, 4, 5] },
    { desc: "La neige tombe de {A} cm en {B} h", u1: "cm", u2: "h", w1: "centimètres", w2: "heure", ur: [2, 6], br: [2, 3, 4, 5, 6] }
  ];
  var t = pick(tmpls), B = pick(t.br), u = ri(t.ur[0], t.ur[1]), A = u * B;
  var desc = t.desc.replace("{A}", A).replace("{B}", B);
  var sym = A + " " + t.u1 + "/" + B + " " + t.u2;
  var unitStmt = u + " " + t.w1 + " par " + t.w2;
  var corr = sym + "; " + unitStmt;
  var cands = [
    { t: sym + "; " + (u + B) + " " + t.w1 + " par " + t.w2, fb: "Les symboles sont exacts, mais la quantité pour une " + t.w2 + " vient de " + A + " divisé par " + B + ", ce qui donne " + u + "." },
    { t: B + " " + t.u2 + "/" + A + " " + t.u1 + "; " + unitStmt, fb: "Cela inverse le taux dans ses symboles ; la quantité mesurée va en premier et l'unité par rapport à laquelle elle est mesurée va en deuxième." },
    { t: A + ":" + B + "; " + unitStmt, fb: "C'est la notation de rapport pour deux quantités du même genre ; un taux garde ses deux unités écrites dans ses symboles." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Un taux joint une quantité à l'unité par rapport à laquelle elle est mesurée, et la division donne la quantité pour une unité : \\[ \\begin{aligned} \\text{taux} &= " + A + " \\text{ " + t.w1 + " par } " + B + " \\text{ " + t.w2 + "} \\\\ \\text{pour une " + t.w2 + "} &= " + A + " \\div " + B + " = " + u + " \\text{ " + t.w1 + "} \\end{aligned} \\] La paire est donc <b>" + corr + "</b>.";
  return mcq(desc + ". Quelle paire note ce taux avec des symboles et donne la quantité pour une " + t.w2 + " ?", { t: corr, fb: "Exact : les symboles gardent les deux unités dans l'ordre, et la quantité pour une unité vient de la division." }, ds, sol, { mode: "express-rate-pair", a: A, b: B });
}, ["Un taux compare deux unités différentes, et les deux unités restent dans le taux écrit ; la quantité pour une unité est la première quantité divisée par la deuxième.", "Écris d'abord la quantité mesurée avec son unité, puis une barre oblique, puis la deuxième quantité avec son unité."]);

// 44. L2, 3.17: identify a rate in a real-life example, record it with symbols and state the amount for one unit.
// LEVELBASIS: u5-identify-rate-record=identify a rate in a real-life example, record it with symbols and state the amount for one unit (3.17)
E("u5-identify-rate-record", 5, ["3.17"], 2, "gen", function () {
  var tmpls = [
    { s: "Maya a parcouru {A} km en {B} h sur un sentier côtier et a payé des droits de sentier de 12 $.", u1: "km", u2: "h", w1: "kilomètres", w2: "heure", ur: [6, 15], br: [2, 5] },
    { s: "Une pompe a déplacé {A} L d'eau en {B} min pendant qu'une équipe de 6 travailleurs observait.", u1: "L", u2: "min", w1: "litres", w2: "minute", ur: [8, 30], br: [2, 6] },
    { s: "Jonah a gagné {A} $ pour {B} h de travaux de jardinage et a acheté une collation de 9 $ par la suite.", u1: "$", u2: "h", w1: "dollars", w2: "heure", ur: [8, 20], br: [2, 6] },
    { s: "Une imprimante a produit {A} pages en {B} min en utilisant 2 cartouches d'encre.", u1: "pages", u2: "min", w1: "pages", w2: "minute", ur: [10, 40], br: [2, 6] }
  ];
  var t = pick(tmpls), B = ri(t.br[0], t.br[1]), u = ri(t.ur[0], t.ur[1]), A = u * B;
  var sym = A + " " + t.u1 + "/" + B + " " + t.u2;
  var unitStmt = u + " " + t.w1 + " par " + t.w2;
  var corr = sym + "; " + unitStmt;
  var cands = [
    { t: sym + "; " + (u + B) + " " + t.w1 + " par " + t.w2, fb: "Les symboles notent la bonne paire de quantités, mais la quantité pour une " + t.w2 + " est " + A + " divisé par " + B + ", ce qui donne " + u + "." },
    { t: B + " " + t.u2 + "/" + A + " " + t.u1 + "; " + u + " " + t.w2 + " par " + t.w1, fb: "Cela inverse la comparaison ; la quantité gagnée, déplacée ou produite se décrit par rapport au temps qu'elle a pris." },
    { t: A + " pour " + B + " comme rapport du même genre; " + unitStmt, fb: "Les deux quantités ici ont des unités différentes, donc ensemble elles forment un taux, pas un rapport du même genre." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Un taux est la paire de quantités aux unités différentes qui vont ensemble dans l'exemple ; note-le avec des symboles, puis divise pour la quantité pour une unité : \\[ \\begin{aligned} \\text{taux} &= " + sym + " \\\\ \\text{pour une " + t.w2 + "} &= " + A + " \\div " + B + " = " + u + " \\text{ " + t.w1 + "} \\end{aligned} \\] La ligne exacte est donc <b>" + corr + "</b>.";
  return mcq(t.s.replace("{A}", A).replace("{B}", B) + " Quelle ligne note le taux avec des symboles et donne la quantité pour une " + t.w2 + " ?", { t: corr, fb: "Exact : ces deux quantités, aux unités différentes, forment le taux, et la quantité unitaire vient de leur division." }, ds, sol, { mode: "identify-rate-record", a: A, b: B });
}, ["Un taux dans un exemple est une paire de quantités aux unités différentes qui vont ensemble ; une quantité seule n'est pas un taux.", "Cherche d'abord deux quantités mesurées dans des unités différentes qui décrivent la même activité."]);

// 45. L2, 3.18, var: explain why writing a rate as a percent changes its meaning.
// LEVELBASIS: u5-rate-percent-meaning=explain why writing a rate as a percent changes its meaning (3.18)
E("u5-rate-percent-meaning", 5, ["3.18"], 2, "var", varset([
  function () {
    var sol = "Un pourcentage compare une partie à un entier mesuré dans la même unité, tandis que le taux de consommation garde deux unités différentes : \\[ \\begin{aligned} 8 \\text{ L}/100 \\text{ km} &\\text{ compare des L à des km} \\end{aligned} \\] L'écrire comme 8 % change donc son sens, car <b>8 % serait une partie d'un seul entier mesuré en litres, pas une comparaison de litres à des kilomètres</b>.";
    return mcq("Une voiture consomme de l'essence à un taux de 8 L/100 km. Un élève note la consommation comme 8 %. Pourquoi l'écrire comme pourcentage change-t-il son sens ?", { t: "Comme pourcentage, 8 % voudrait dire 8 litres sur chaque 100 litres, une partie d'un seul entier ; le taux compare plutôt 8 litres à 100 kilomètres, deux unités différentes.", fb: "Exact : le pourcentage prendrait des litres comme partie de litres, tandis que le taux compare des litres à des kilomètres." }, [
      { t: "Comme pourcentage, 8 % voudrait dire 8 kilomètres sur chaque 100 kilomètres, une partie d'un seul entier ; le taux compare plutôt 8 litres à 100 kilomètres, deux unités différentes.", fb: "Cela garde la deuxième unité du taux comme entier ; un pourcentage écrit à partir de ce taux se lirait sur la première quantité, les litres, et le changement de sens est la perte de la comparaison à deux unités." },
      { t: "Cela ne change pas le sens, car le nombre 8 reste le même dans les deux formes et les unités peuvent être omises de la note.", fb: "Les unités font partie du sens : les enlever transforme une comparaison de deux unités en une part d'un seul entier." },
      { t: "Un pourcentage avec le nombre 8 est toujours une quantité plus petite que le taux avec le même nombre, donc la valeur diminuerait.", fb: "La taille de la valeur n'est pas le problème ; un pourcentage et un taux comparent des genres de quantités différents." }
    ], sol, { mode: "rate-pct-fuel" });
  },
  function () {
    var sol = "Un pourcentage compare une partie à un entier mesuré dans la même unité, tandis qu'une vitesse garde deux unités différentes : \\[ \\begin{aligned} 60 \\text{ km/h} &\\text{ compare des km à des h} \\end{aligned} \\] L'écrire comme 60 % change donc son sens, car <b>60 % serait une partie d'un seul entier mesuré en kilomètres, pas une comparaison de kilomètres à des heures</b>.";
    return mcq("Une vitesse est notée 60 km/h. Un élève note la vitesse comme 60 %. Pourquoi l'écrire comme pourcentage change-t-il son sens ?", { t: "Comme pourcentage, 60 % voudrait dire 60 kilomètres sur chaque 100 kilomètres, une partie d'un seul entier ; le taux compare plutôt 60 kilomètres à 1 heure, deux unités différentes.", fb: "Exact : le pourcentage prendrait des kilomètres comme partie de kilomètres, tandis que le taux compare des kilomètres à des heures." }, [
      { t: "Comme pourcentage, 60 % voudrait dire 60 heures sur chaque 100 heures, une partie d'un seul entier ; le taux compare plutôt 60 kilomètres à 1 heure, deux unités différentes.", fb: "Cela garde la deuxième unité du taux comme entier ; un pourcentage écrit à partir de ce taux se lirait sur la première quantité, les kilomètres, et le changement de sens est la perte de la comparaison à deux unités." },
      { t: "Cela ne change pas le sens, car le nombre 60 reste le même dans les deux formes et les unités peuvent être omises de la note.", fb: "Les unités font partie du sens : les enlever transforme une comparaison de deux unités en une part d'un seul entier." },
      { t: "Un pourcentage avec le nombre 60 est toujours une quantité plus petite que le taux avec le même nombre, donc la valeur diminuerait.", fb: "La taille de la valeur n'est pas le problème ; un pourcentage et un taux comparent des genres de quantités différents." }
    ], sol, { mode: "rate-pct-speed" });
  },
  function () {
    var sol = "Les dollars et les heures mesurent des choses différentes, donc aucun entier unique n'existe pour un pourcentage : \\[ \\begin{aligned} 15 \\text{ dollars/h} &\\text{ compare des dollars à des heures} \\end{aligned} \\] L'écrire comme 15 % change donc son sens, car <b>15 % serait une partie d'un seul entier mesuré en dollars, pas une comparaison de dollars à des heures</b>.";
    return mcq("Un salaire est noté 15 $/h. Un élève note le salaire comme 15 %. Pourquoi l'écrire comme pourcentage change-t-il son sens ?", { t: "Comme pourcentage, 15 % voudrait dire 15 dollars sur chaque 100 dollars, une partie d'un seul entier ; le salaire compare plutôt 15 dollars à 1 heure, deux unités différentes.", fb: "Exact : le pourcentage prendrait des dollars comme partie de dollars, tandis que le salaire compare des dollars à des heures." }, [
      { t: "Comme pourcentage, 15 % voudrait dire 15 heures sur chaque 100 heures, une partie d'un seul entier ; le salaire compare plutôt 15 dollars à 1 heure, deux unités différentes.", fb: "Cela garde la deuxième unité du taux comme entier ; un pourcentage écrit à partir de ce taux se lirait sur la première quantité, les dollars, et le changement de sens est la perte de la comparaison à deux unités." },
      { t: "Cela ne change pas le sens, car le nombre 15 reste le même dans les deux formes et les unités peuvent être omises de la note.", fb: "Les unités font partie du sens : les enlever transforme une comparaison de deux unités en une part d'un seul entier." },
      { t: "Un pourcentage avec le nombre 15 est toujours une quantité plus petite que le taux avec le même nombre, donc la valeur diminuerait.", fb: "La taille de la valeur n'est pas le problème ; un pourcentage et un taux comparent des genres de quantités différents." }
    ], sol, { mode: "rate-pct-wage" });
  },
  function () {
    var sol = "Un prix par kilogramme lie l'argent à la masse, deux mesures différentes : \\[ \\begin{aligned} 4 \\text{ dollars/kg} &\\text{ compare des dollars à des kilogrammes} \\end{aligned} \\] L'écrire comme 4 % change donc son sens, car <b>4 % serait une partie d'un seul entier mesuré en dollars, pas une comparaison de dollars à des kilogrammes</b>.";
    return mcq("Le fromage se vend 4 $/kg. Un élève note le prix comme 4 %. Pourquoi l'écrire comme pourcentage change-t-il son sens ?", { t: "Comme pourcentage, 4 % voudrait dire 4 dollars sur chaque 100 dollars, une partie d'un seul entier ; le prix compare plutôt 4 dollars à 1 kilogramme, deux unités différentes.", fb: "Exact : le pourcentage prendrait des dollars comme partie de dollars, tandis que le prix compare des dollars à des kilogrammes." }, [
      { t: "Comme pourcentage, 4 % voudrait dire 4 kilogrammes sur chaque 100 kilogrammes, une partie d'un seul entier ; le prix compare plutôt 4 dollars à 1 kilogramme, deux unités différentes.", fb: "Cela garde la deuxième unité du taux comme entier ; un pourcentage écrit à partir de ce taux se lirait sur la première quantité, les dollars, et le changement de sens est la perte de la comparaison à deux unités." },
      { t: "Cela ne change pas le sens, car le nombre 4 reste le même dans les deux formes et les unités peuvent être omises de la note.", fb: "Les unités font partie du sens : les enlever transforme une comparaison de deux unités en une part d'un seul entier." },
      { t: "Un pourcentage avec le nombre 4 est toujours une quantité plus petite que le taux avec le même nombre, donc la valeur diminuerait.", fb: "La taille de la valeur n'est pas le problème ; un pourcentage et un taux comparent des genres de quantités différents." }
    ], sol, { mode: "rate-pct-cheese" });
  }
]), ["Compare ce que chaque idée lie : un pourcentage lie une partie à un entier du même genre, un taux lie deux unités différentes.", "Énumère d'abord les deux unités du taux, puis demande-toi ce qu'un pourcentage avec le même nombre décrirait vraiment."]);
