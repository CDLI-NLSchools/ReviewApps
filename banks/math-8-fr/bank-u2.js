// Math 8 (French) Unit 2 Integers question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 418 to 882).
// CRMARKS: u2-div-2by1=3
// CRMARKS: u2-div-2by2=3
// CRMARKS: u2-mixed-problem=2
// CRMARKS: u2-mult-problem=3
// CRMARKS: u2-ooo-brackets-num=3
// CRMARKS: u2-ooo-num=2
// CRMARKS: u2-sign-product-problem=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-mult-model-chips=2
// CRMARKS: u2-product-sign-apply=2
// CRMARKS: u2-quotient-sign-apply=2
// CRMARKS: u2-div-model-groups=2
// CRMARKS: u2-mult-context-match=2
// CRMARKS: u2-div-context-match=2
// CRMARKS: u2-identify-operation=2
// CRMARKS: u2-ooo-evaluate-mc=2
// CRMARKS: u2-context-reasoning-var=3
// CRMARKS: u2-div-partage-changement=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-mult-model-chips=a
// BIMODAL: u2-product-sign-apply=a
// BIMODAL: u2-quotient-sign-apply=a
// BIMODAL: u2-div-model-groups=a
// BIMODAL: u2-mult-context-match=b
// BIMODAL: u2-div-context-match=b
// BIMODAL: u2-identify-operation=b
// BIMODAL: u2-ooo-evaluate-mc=a
// BIMODAL: u2-context-reasoning-var=b
// BIMODAL: u2-div-partage-changement=a
/* TRANSLATOR NOTES
 * Judgement calls (glossary silent): integer chips = "jetons" (red chips =
 * "jetons rouges", per the guide's matériel de manipulation and the Math 9
 * FR use of "jetons" for counters); "zero pairs" = "paires nulles";
 * "sizes" (absolute values in the sign-rule solutions) rendered as
 * "les nombres sans leurs signes"; order of operations = "priorité des
 * opérations" (guide 8N7.11, glossary); "signed change" in
 * u2-sign-product-problem = "changement signé"; tide gauge = "jauge de
 * marée"; ferry = "traversier" (NL usage); goal difference = "différence
 * de buts". The unused helper u2word is translated ("negative" =
 * "négatif") so its output matches the rest of the bank if it is ever
 * called; it has no call sites in this chunk, as in the source.
 * FMT-GEOM lines left: none. This chunk has no SVG or figure helpers, so
 * every display fmt( became fmtD(, including the .map(fmt) callback in
 * u2-ooo-evaluate-mc, which became .map(fmtD) (same pattern as the
 * Math 9 FR chunkE precedent noted in its translator notes).
 * Money: every "$" + amount became amount + " $", including the
 * "-$" + r balance in u2-mult-context-match, which became "-" + r + " $".
 * Percent literals: none occur in this chunk. No fmtF(, fmtDF( or
 * .toFixed( occurs in the source, so none appears here.
 * Literal formatted numbers written into static prose: NONE. All
 * generated values are integers routed through fmtD( or concatenated
 * raw, as in the source; the only literal numerals in static text are
 * the mathematics values in u2-context-reasoning-var (-5, 4, -20, -36,
 * 6, -6, 3, -1, -3, -4, 12), reproduced unchanged.
 */
/* Unit 2: Integers */
// Unit 2: Integers (Math 8, NL). Entries only; helpers prefixed u2.
function u2sg(n) { return n < 0 ? "(" + n + ")" : "" + n; }
function u2word(n) { return n < 0 ? "négatif " + Math.abs(n) : "" + n; }
// Build 3 distinct numeric distractors from candidate {v, fb} pairs, with offset fallbacks.
function u2dist(ans, cands) {
  var out = [], used = {};
  used[fmtD(ans)] = 1;
  cands.forEach(function (c) {
    if (out.length >= 3) return;
    var k = fmtD(c.v);
    if (!used[k]) { used[k] = 1; out.push({ t: k, fb: c.fb }); }
  });
  var offs = [1, -1, 2, -2, 10, -10, 5, -5];
  var i = 0;
  while (out.length < 3 && i < offs.length) {
    var v = ans + offs[i]; i++;
    var k2 = fmtD(v);
    if (!used[k2]) { used[k2] = 1; out.push({ t: k2, fb: "Cela vient d'une erreur de calcul." }); }
  }
  return out;
}

// 1. L1, 6.17: model multiplication with integer chips, described in words.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u2-mult-problem
// CONTEXT: u2-div-2by1
// CONTEXT: u2-identify-operation
// CONTEXT: u2-sign-product-problem
// CONTEXT: u2-mixed-problem
// CONTEXT: u2-div-partage-changement
E("u2-mult-model-chips", 2, ["6.17"], 1, "gen", function () {
  var g = ri(2, 6), m = ri(2, 7);
  if (Math.random() < 0.5) {
    var val = g * (-m);
    var prompt = "Un modèle avec des jetons montre " + g + " groupes égaux. Chaque groupe contient " + m + " jetons rouges, et chaque jeton rouge représente \\(-1\\). Quel produit et quelle valeur le modèle montre-t-il ?";
    var solution = "Il y a " + g + " groupes de \\(-" + m + "\\) : \\[ \\begin{aligned} " + g + " \\times (-" + m + ") &= " + val + " \\end{aligned} \\] Donc le modèle montre le produit <b>\\(" + g + " \\times (-" + m + ") = " + val + "\\)</b>.";
    return mcq(prompt,
      { t: fmtD(val), fb: "Exact. Le modèle montre " + g + " groupes de -" + m + "." },
      u2dist(val, [
        { v: -val, fb: "Le signe est faux. Des groupes de jetons rouges (négatifs) donnent un total négatif." },
        { v: g - m, fb: "Cela soustrait la taille du groupe du nombre de groupes au lieu de multiplier." },
        { v: -(g + m), fb: "Cela additionne les deux nombres au lieu de les multiplier." }
      ]),
      solution, { mode: "chips-groups",shape:"chips-groups", g: g, m: m });
  }
  var val2 = g * m;
  var prompt2 = "À partir de paires nulles, un élève retire " + g + " groupes de " + m + " jetons rouges, où chaque jeton rouge représente \\(-1\\). Retirer des jetons rouges est noté comme une multiplication par \\(-" + g + "\\). Quelle est la valeur du modèle ?";
  var solution2 = "Retirer " + g + " groupes de \\(-" + m + "\\) est le produit \\((-" + g + ") \\times (-" + m + ")\\). Deux signes négatifs donnent un positif : \\[ \\begin{aligned} (-" + g + ") \\times (-" + m + ") &= " + val2 + " \\end{aligned} \\] Donc la valeur du modèle est <b>" + val2 + "</b>.";
  return mcq(prompt2,
    { t: fmtD(val2), fb: "Exact. Retirer des groupes de jetons négatifs augmente la valeur." },
    u2dist(val2, [
      { v: -val2, fb: "Le signe est faux. Un négatif fois un négatif donne un positif." },
      { v: m - g, fb: "Cela soustrait le nombre de groupes au lieu de multiplier." },
      { v: g + m, fb: "Cela additionne les deux nombres au lieu de les multiplier." }
    ]),
    solution2, { mode: "chips-removal",shape:"chips-removal", g: g, m: m });
}, ["Compte d'abord les groupes, puis la valeur dans chaque groupe.", "Les jetons rouges représentent des négatifs, et retirer des groupes est aussi une action négative."]);

// 2. L1, 6.18: apply the sign rule through a direct product.
E("u2-product-sign-apply", 2, ["6.18"], 1, "gen", function () {
  var a = 0, b = 0;
  while (a === 0) a = ri(-9, 9);
  while (b === 0) b = ri(-9, 9);
  var val = a * b;
  var prompt = "Calcule : \\(" + u2sg(a) + " \\times " + u2sg(b) + "\\)";
  var signNote = (a < 0 && b < 0) ? "Les signes sont les mêmes, donc le produit est positif."
    : (a < 0 || b < 0) ? "Les signes sont différents, donc le produit est négatif."
    : "Les deux facteurs sont positifs, donc le produit est positif.";
  var solution = signNote + " Multiplie les nombres sans leurs signes : \\[ \\begin{aligned} " + u2sg(a) + " \\times " + u2sg(b) + " &= " + val + " \\end{aligned} \\] Donc le produit est <b>" + val + "</b>.";
  return mcq(prompt,
    { t: fmtD(val), fb: "Exact. " + signNote },
    u2dist(val, [
      { v: -val, fb: "La valeur est bonne, mais le signe est faux. Vérifie si les signes sont les mêmes ou différents." },
      { v: a + b, fb: "Cela additionne les deux nombres au lieu de les multiplier." },
      { v: a - b, fb: "Cela soustrait les deux nombres au lieu de les multiplier." }
    ]),
    solution, { mode: "product-sign", a: a, b: b });
}, ["Décide d'abord du signe : les mêmes signes donnent un positif, les signes différents donnent un négatif.", "Multiplie les nombres sans leurs signes, puis ajoute le signe."]);

// 3. L1, 6.22: apply the sign rule through a direct quotient.
E("u2-quotient-sign-apply", 2, ["6.22"], 1, "gen", function () {
  var d = 0;
  while (d === 0 || Math.abs(d) < 2) d = ri(-9, 9);
  var q = 0;
  while (q === 0 || Math.abs(q) < 2) q = ri(-9, 9);
  var dvd = d * q;
  var prompt = "Calcule : \\(" + dvd + " \\div " + u2sg(d) + "\\)";
  var signNote = (dvd < 0 && d < 0) || (dvd > 0 && d > 0) ? "Les signes sont les mêmes, donc le quotient est positif." : "Les signes sont différents, donc le quotient est négatif.";
  var solution = signNote + " Divise les nombres sans leurs signes : \\[ \\begin{aligned} " + dvd + " \\div " + u2sg(d) + " &= " + q + " \\end{aligned} \\] Donc le quotient est <b>" + q + "</b>.";
  return mcq(prompt,
    { t: fmtD(q), fb: "Exact. " + signNote },
    u2dist(q, [
      { v: -q, fb: "La valeur est bonne, mais le signe est faux. Vérifie si les signes sont les mêmes ou différents." },
      { v: dvd - d, fb: "Cela soustrait le diviseur au lieu de diviser." },
      { v: d, fb: "Cela répète seulement le diviseur. Le quotient indique combien de fois le diviseur entre dans le nombre." }
    ]),
    solution, { mode: "quotient-sign", d: d, q: q });
}, ["Décide d'abord du signe : les mêmes signes donnent un positif, les signes différents donnent un négatif.", "Divise le premier nombre, sans son signe, par le deuxième, sans son signe, puis ajoute le signe."]);

// 4. L2, 6.21: model division with chips or sharing, described in words.
E("u2-div-model-groups", 2, ["6.21"], 1, "gen", function () {
  var g = ri(2, 8), per = ri(2, 9);
  var total = -g * per;
  if (Math.random() < 0.5) {
    var prompt = "Un modèle avec des jetons montre " + Math.abs(total) + " jetons rouges (valeur totale \\(" + total + "\\)) partagés également en " + g + " groupes. Quelle est la valeur de chaque groupe ?";
    var solution = "Partager \\(" + total + "\\) également en " + g + " groupes est une division : \\[ \\begin{aligned} " + total + " \\div " + g + " &= " + (-per) + " \\end{aligned} \\] Donc chaque groupe a la valeur <b>" + (-per) + "</b>.";
    return mcq(prompt,
      { t: fmtD(-per), fb: "Exact. Chaque groupe contient " + per + " jetons rouges." },
      u2dist(-per, [
        { v: per, fb: "Le signe est faux. Les jetons sont rouges, donc chaque groupe est négatif." },
        { v: total + g, fb: "Cela additionne au lieu de diviser le total en groupes égaux." },
        { v: -g, fb: "Cela donne le nombre de groupes, pas la valeur dans chaque groupe." }
      ]),
      solution, { mode: "div-sharing",shape:"div-sharing", g: g, per: per });
  }
  var prompt2 = "Sur une droite numérique, un élève fait des sauts égaux de \\(-" + per + "\\) à partir de 0 et arrive exactement sur \\(" + total + "\\). Combien de sauts a-t-il faits ?";
  var solution2 = "Compter les sauts de \\(-" + per + "\\) qui arrivent à \\(" + total + "\\) est une division : \\[ \\begin{aligned} " + total + " \\div (-" + per + ") &= " + g + " \\end{aligned} \\] Donc l'élève a fait <b>" + g + "</b> sauts.";
  return mcq(prompt2,
    { t: fmtD(g), fb: "Exact. Le total divisé par la taille du saut donne le nombre de sauts." },
    u2dist(g, [
      { v: -g, fb: "Le nombre de sauts est positif. Un négatif divisé par un négatif donne un positif." },
      { v: per, fb: "C'est la taille de chaque saut, pas le nombre de sauts faits." },
      { v: Math.abs(total), fb: "C'est la taille du point d'arrivée, pas le nombre de sauts." }
    ]),
    solution2, { mode: "div-grouping",shape:"div-grouping", g: g, per: per });
}, ["Partager également et compter des groupes égaux sont deux formes de division.", "Écris la division que le modèle montre, puis utilise la règle des signes."]);

// 5. L2, 6.19: which context matches a given product.
E("u2-mult-context-match", 2, ["6.19"], 1, "gen", function () {
  var r = ri(2, 9), n = ri(3, 8);
  var scens = [
    {
      ok: "La température baisse de " + r + " degrés chaque heure pendant " + n + " heures. Le changement total de température.",
      opp: "La température monte de " + r + " degrés chaque heure pendant " + n + " heures. Le changement total de température.",
      add: "La température commence à " + (-r) + " degrés, puis elle monte de " + n + " degrés. La température finale.",
      div: "Une baisse totale de température de " + (r * n) + " degrés est répartie également sur " + n + " heures. La baisse à chaque heure."
    },
    {
      ok: "Un plongeur descend de " + r + " mètres de plus chaque minute pendant " + n + " minutes. Le changement total de profondeur du plongeur.",
      opp: "Un plongeur monte de " + r + " mètres de plus chaque minute pendant " + n + " minutes. Le changement total de profondeur du plongeur.",
      add: "Un plongeur est à " + r + " mètres sous la surface, puis il descend de " + n + " mètres de plus. La profondeur finale du plongeur sous l'eau.",
      div: "Un plongeur descend de " + (r * n) + " mètres par étapes égales sur " + n + " minutes. La descente du plongeur à chaque minute, en mètres."
    },
    {
      ok: "Maya retire " + r + " $ de son compte chaque semaine pendant " + n + " semaines. Le changement total de son solde.",
      opp: "Maya dépose " + r + " $ dans son compte chaque semaine pendant " + n + " semaines. Le changement total de son solde.",
      add: "Le solde de Maya est de -" + r + " $, puis elle dépose " + n + " $. Son nouveau solde.",
      div: "Maya rembourse une dette de " + (r * n) + " $ en " + n + " paiements égaux. Le montant de chaque paiement."
    },
    {
      ok: "Un joueur perd " + r + " points à chacune des " + n + " rondes d'un jeu. Le changement total du pointage du joueur.",
      opp: "Un joueur gagne " + r + " points à chacune des " + n + " rondes d'un jeu. Le changement total du pointage du joueur.",
      add: "Le pointage d'un joueur est de " + (-r) + " points, puis le joueur gagne " + n + " points. Le pointage final.",
      div: "Un joueur perd " + (r * n) + " points en tout sur " + n + " rondes égales. Les points perdus à chaque ronde."
    }
  ];
  var s = pick(scens);
  var prompt = "Quelle situation peut être représentée par le produit \\((-" + r + ") \\times " + n + "\\) ?";
  var solution = "Le produit multiplie un changement négatif répété de \\(-" + r + "\\) par " + n + " répétitions : \\[ \\begin{aligned} (-" + r + ") \\times " + n + " &= " + (-r * n) + " \\end{aligned} \\] Donc il correspond à la situation où le même changement négatif se répète <b>" + n + " fois</b>.";
  return mcq(prompt,
    { t: s.ok, fb: "Exact. Un changement négatif répété " + n + " fois est une multiplication." },
    [
      { t: s.opp, fb: "Ce changement est positif, donc il serait représenté par un premier facteur positif." },
      { t: s.add, fb: "Cette situation combine deux montants séparés, ce qui est une addition, pas un changement répété." },
      { t: s.div, fb: "Cette situation partage un total en parts égales, ce qui est une division, pas une multiplication." }
    ],
    solution, { mode: "mult-context", r: r, n: n });
}, ["Un produit avec un facteur négatif veut dire un changement négatif répété plusieurs fois.", "Vérifie chaque situation : le changement est-il négatif, et est-il répété ou partagé ?"]);

// 6. L2, 6.20, CR 3: solve a multiplication problem in context (start plus repeated change).
E("u2-mult-problem", 2, ["6.20"], 1, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var start = ri(-6, 8), r = ri(2, 6), h = ri(3, 7);
    var ans = start - r * h;
    var prompt = "À l'heure du souper, la température à Corner Brook est de " + start + " degrés. Elle baisse ensuite de " + r + " degrés chaque heure pendant " + h + " heures. Quelle est la température après " + h + " heures, en degrés ?";
    var solution = "La baisse totale est un produit, puis on la soustrait du départ : \\[ \\begin{aligned} " + start + " + (-" + r + ") \\times " + h + " &= " + start + " - " + (r * h) + " \\\\ &= " + ans + " \\end{aligned} \\] Donc la température est de <b>" + ans + " degrés</b>.";
    return numq(prompt, ans, 0.01, solution, { mode: "temp-fall", start: start, r: r, h: h });
  }
  if (mode === 1) {
    var bal = ri(60, 240), w = ri(6, 20), k = ri(3, 8);
    var ansB = bal - w * k;
    var promptB = "Un compte bancaire contient " + bal + " $. Le propriétaire retire " + w + " $ chaque semaine pendant " + k + " semaines, sans autre activité. Quel est le solde après " + k + " semaines, en dollars ?";
    var solutionB = "Le total retiré est un produit, puis on le soustrait du solde de départ : \\[ \\begin{aligned} " + bal + " + (-" + w + ") \\times " + k + " &= " + bal + " - " + (w * k) + " \\\\ &= " + ansB + " \\end{aligned} \\] Donc le solde est de <b>" + ansB + " $</b>.";
    return numq(promptB, ansB, 0.01, solutionB, { mode: "bank-withdraw", bal: bal, w: w, k: k });
  }
  var depth = ri(10, 60), rate = ri(3, 9), mins = ri(3, 8);
  var ansD = -(depth + rate * mins);
  var promptD = "Un petit sous-marin est à " + depth + " m sous la surface. Il descend encore de " + rate + " m chaque minute pendant " + mins + " minutes. En utilisant des nombres négatifs pour les positions sous la surface, quelle est sa position après " + mins + " minutes, en mètres ?";
  var solutionD = "La descente de plus est un produit, ajouté à la profondeur de départ : \\[ \\begin{aligned} -" + depth + " + (-" + rate + ") \\times " + mins + " &= -" + depth + " - " + (rate * mins) + " \\\\ &= " + ansD + " \\end{aligned} \\] Donc sa position est de <b>" + ansD + " m</b>.";
  return numq(promptD, ansD, 0.01, solutionD, { mode: "sub-descend", depth: depth, rate: rate, mins: mins });
}, ["Trouve d'abord le changement total répété : cette partie est une multiplication.", "Multiplie le changement à chaque étape par le nombre d'étapes, puis combine-le avec la valeur de départ."]);

// 7. L2, 6.23: which context matches a given quotient.
E("u2-div-context-match", 2, ["6.23"], 1, "gen", function () {
  var per = ri(2, 9), n = ri(3, 8), total = per * n;
  var scens = [
    {
      ok: "Une baisse de température de " + total + " degrés se fait également sur " + n + " heures. La baisse à chaque heure.",
      mult: "La température baisse de " + per + " degrés chaque heure pendant " + n + " heures. La baisse totale de température.",
      add: "La température est de " + (-total) + " degrés et elle monte de " + n + " degrés. La nouvelle température finale.",
      opp: "Une hausse de température de " + total + " degrés se fait également sur " + n + " heures. La hausse à chaque heure."
    },
    {
      ok: "Une dette de " + total + " $ est remboursée en " + n + " paiements hebdomadaires égaux. Le changement de la dette à chaque paiement.",
      mult: "Un paiement de " + per + " $ est fait chaque semaine pendant " + n + " semaines pour rembourser la dette. Le total payé.",
      add: "Une dette de " + total + " $ augmente de " + n + " $ en frais supplémentaires. La nouvelle dette totale.",
      opp: "Un compte d'épargne augmente de " + total + " $ répartis également sur " + n + " semaines complètes. L'augmentation du compte à chaque semaine."
    },
    {
      ok: "L'altitude d'un randonneur baisse de " + total + " m par montants égaux sur " + n + " sections du sentier. Le changement d'altitude sur chaque section.",
      mult: "Un randonneur baisse de " + per + " m d'altitude sur chacune des " + n + " sections du sentier. La baisse totale d'altitude sur tout le sentier.",
      add: "Un randonneur à " + (-total) + " m par rapport au début du sentier monte de " + n + " m. La nouvelle position du randonneur sur le sentier, à la fin.",
      opp: "L'altitude d'un randonneur monte de " + total + " m par montants égaux sur " + n + " sections du sentier. Le changement d'altitude sur chaque section du sentier."
    }
  ];
  var s = pick(scens);
  var prompt = "Quelle situation peut être représentée par le quotient \\((-" + total + ") \\div " + n + "\\) ?";
  var solution = "Le quotient partage un changement négatif total de \\(-" + total + "\\) en " + n + " parts égales : \\[ \\begin{aligned} (-" + total + ") \\div " + n + " &= " + (-per) + " \\end{aligned} \\] Donc il correspond à la situation où un total est <b>partagé également</b> en " + n + " parts.";
  return mcq(prompt,
    { t: s.ok, fb: "Exact. Un total partagé en parts égales est une division." },
    [
      { t: s.mult, fb: "Cette situation répète un changement, ce qui est une multiplication, pas un partage d'un total." },
      { t: s.add, fb: "Cette situation combine deux montants séparés, ce qui est une addition." },
      { t: s.opp, fb: "Ce changement total est positif, donc son quotient serait positif, pas négatif." }
    ],
    solution, { mode: "div-context", per: per, n: n });
}, ["Un quotient partage un total en parts égales.", "Vérifie chaque situation : un total est-il partagé également, et le changement est-il négatif ?"]);

// 8. L2, 6.24, CR 3: division of a 2-digit integer by a 1-digit integer in a problem.
E("u2-div-2by1", 2, ["6.24"], 1, "gen", function () {
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var d = ri(2, 9);
    var q = ri(3, 12) * (Math.random() < 0.5 ? -1 : 1);
    var dvd = d * q;
    if (Math.abs(dvd) < 10 || Math.abs(dvd) > 99) continue;
    P = { d: d, q: q, dvd: dvd };
  }
  if (!P) P = { d: 6, q: -7, dvd: -42 };
  var prompt = "Une jauge de marée montre que le niveau de l'eau a changé en tout de " + P.dvd + " cm, en " + P.d + " changements horaires égaux. Quel a été le changement à chaque heure, en centimètres ?";
  var solution = "Partage le changement total en " + P.d + " parts égales, puis utilise la règle des signes : \\[ \\begin{aligned} " + P.dvd + " \\div " + P.d + " &= " + P.q + " \\end{aligned} \\] Donc le changement à chaque heure a été de <b>" + P.q + " cm</b>.";
  return numq(prompt, P.q, 0.01, solution, { mode: "div-2by1", d: P.d, q: P.q });
}, ["Le dividende a deux chiffres et le diviseur a un chiffre.", "Divise d'abord les nombres sans leurs signes, puis utilise la règle des signes pour le quotient."]);

// 9. L2, 6.25, CR 3: division of a 2-digit integer by a 2-digit integer.
E("u2-div-2by2", 2, ["6.25"], 1, "gen", function () {
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var d = ri(11, 25) * (Math.random() < 0.5 ? -1 : 1);
    var q = ri(2, 9) * (Math.random() < 0.5 ? -1 : 1);
    var dvd = d * q;
    if (Math.abs(dvd) < 10 || Math.abs(dvd) > 99) continue;
    P = { d: d, q: q, dvd: dvd };
  }
  if (!P) P = { d: 12, q: -7, dvd: -84 };
  var prompt = "Calcule : \\(" + P.dvd + " \\div " + u2sg(P.d) + "\\)";
  var solution = "Divise les nombres sans leurs signes, puis décide du signe à partir des deux signes : \\[ \\begin{aligned} " + P.dvd + " \\div " + u2sg(P.d) + " &= " + P.q + " \\end{aligned} \\] Donc le quotient est <b>" + P.q + "</b>.";
  return numq(prompt, P.q, 0.01, solution, { mode: "div-2by2", d: P.d, q: P.q });
}, ["Les deux nombres ont deux chiffres ici ; le quotient a un seul chiffre.", "Divise d'abord les nombres sans leurs signes, puis utilise la règle des signes pour le quotient."]);

// 10. L2, 6.26: identify the operation (expression) that solves a problem.
E("u2-identify-operation", 2, ["6.26"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var r = ri(2, 8), h = ri(3, 9);
    var prompt = "Chaque heure, le niveau de l'eau dans un réservoir du port baisse de " + r + " cm. Quelle expression donne le changement total du niveau de l'eau après " + h + " heures ?";
    var solution = "Le même changement se répète " + h + " fois, donc l'opération est une multiplication par un changement négatif : \\[ \\begin{aligned} (-" + r + ") \\times " + h + " &= " + (-r * h) + " \\end{aligned} \\] Donc l'expression est <b>\\((-" + r + ") \\times " + h + "\\)</b>.";
    return mcq(prompt,
      { t: "\\((-" + r + ") \\times " + h + "\\)", fb: "Exact. Un changement négatif répété est une multiplication." },
      [
        { t: "\\((-" + r + ") + " + h + "\\)", fb: "Cela additionne les deux nombres une fois au lieu de répéter le changement." },
        { t: "\\((-" + r + ") \\div " + h + "\\)", fb: "La division partage un total en parts ; ici, un changement se répète." },
        { t: "\\(" + h + " - " + r + "\\)", fb: "Cela soustrait un montant de l'autre au lieu de répéter le changement." }
      ],
      solution, { mode: "identify-mult", r: r, h: h });
  }
  var per = ri(2, 9), n = ri(3, 8), total = per * n;
  var prompt2 = "Un groupe d'amis partage également une dette de frais de traversier de " + total + " $, notée comme \\(-" + total + "\\) dollars répartis entre " + n + " amis. Quelle expression donne le montant que chaque ami doit ?";
  var solution2 = "Un total partagé également entre " + n + " amis est une division : \\[ \\begin{aligned} (-" + total + ") \\div " + n + " &= " + (-per) + " \\end{aligned} \\] Donc l'expression est <b>\\((-" + total + ") \\div " + n + "\\)</b>.";
  return mcq(prompt2,
    { t: "\\((-" + total + ") \\div " + n + "\\)", fb: "Exact. Partager un total également est une division." },
    [
      { t: "\\((-" + total + ") \\times " + n + "\\)", fb: "Cela répète la dette entière " + n + " fois au lieu de la partager." },
      { t: "\\((-" + total + ") + " + n + "\\)", fb: "Cela ajoute à la dette au lieu de la partager en parts égales." },
      { t: "\\(" + n + " - " + total + "\\)", fb: "Cela soustrait la dette du nombre d'amis, ce qui mélange des quantités différentes." }
    ],
    solution2, { mode: "identify-div", per: per, n: n });
}, ["Demande-toi si le changement se répète, ou si un total est partagé en parts égales.", "Un changement répété veut dire multiplier ; un partage égal veut dire diviser."]);

// 11. L2, 6.27: order of operations with integers, MC.
E("u2-ooo-evaluate-mc", 2, ["6.27"], 2, "gen", function () {
  var R = null;
  for (var tries = 0; tries < 300 && !R; tries++) {
    var tmpl = ri(0, 2), expr, val, steps, errs;
    if (tmpl === 0) {
      var a = ri(-9, 9), b = 0, c = 0;
      while (b === 0) b = ri(-8, 8);
      while (c === 0) c = ri(-6, 6);
      if (a === 0) continue;
      val = a + b * c;
      expr = "\\(" + a + " + " + u2sg(b) + " \\times " + u2sg(c) + "\\)";
      steps = "\\[ \\begin{aligned} " + a + " + " + u2sg(b) + " \\times " + u2sg(c) + " &= " + a + " + " + (b * c) + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: (a + b) * c, fb: "Cela additionne d'abord, mais la multiplication se fait avant l'addition." },
        { v: a - b * c, fb: "Cela change l'addition en soustraction." },
        { v: a + b + c, fb: "Cela change la multiplication en addition." }
      ];
    } else if (tmpl === 1) {
      var a1 = ri(-9, 12), b1 = ri(-9, 9), c1 = 0;
      while (c1 === 0 || Math.abs(c1) < 2) c1 = ri(-6, 6);
      val = (a1 - b1) * c1;
      expr = "\\((" + a1 + " - " + u2sg(b1) + ") \\times " + u2sg(c1) + "\\)";
      steps = "\\[ \\begin{aligned} (" + a1 + " - " + u2sg(b1) + ") \\times " + u2sg(c1) + " &= " + (a1 - b1) + " \\times " + u2sg(c1) + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: a1 - b1 * c1, fb: "Cela multiplie avant de faire les parenthèses, mais les parenthèses passent d'abord." },
        { v: (a1 + b1) * c1, fb: "Cela additionne dans les parenthèses alors que l'expression demande de soustraire." },
        { v: a1 - b1 - c1, fb: "Cela change la multiplication en soustraction." }
      ];
    } else {
      var d2 = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
      var q2 = ri(2, 8) * (Math.random() < 0.5 ? -1 : 1);
      var c2 = d2 * q2;
      var a2 = 0, b2 = 0;
      while (a2 === 0) a2 = ri(-8, 8);
      while (b2 === 0) b2 = ri(-8, 8);
      val = a2 * b2 - q2;
      expr = "\\(" + u2sg(a2) + " \\times " + u2sg(b2) + " - " + c2 + " \\div " + u2sg(d2) + "\\)";
      steps = "\\[ \\begin{aligned} " + u2sg(a2) + " \\times " + u2sg(b2) + " - " + c2 + " \\div " + u2sg(d2) + " &= " + (a2 * b2) + " - " + q2 + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: a2 * (b2 - q2), fb: "Cela regroupe la soustraction avec le produit, ce qui change l'ordre." },
        { v: a2 * b2 + q2, fb: "Cela additionne le quotient au lieu de le soustraire." },
        { v: (a2 * b2 - c2) * d2, fb: "Cela multiplie par le diviseur à la fin au lieu de diviser plus tôt." }
      ];
    }
    var keys = [val].concat(errs.map(function (e) { return e.v; })).map(fmtD);
    if (new Set(keys).size < 4) continue;
    R = { expr: expr, val: val, steps: steps, errs: errs, tmpl: tmpl };
  }
  if (!R) {
    R = { expr: "\\(3 + (-4) \\times 5\\)", val: -17, steps: "\\[ \\begin{aligned} 3 + (-4) \\times 5 &= 3 - 20 \\\\ &= -17 \\end{aligned} \\]", errs: [{ v: -5, fb: "Cela additionne d'abord, mais la multiplication se fait avant l'addition." }, { v: 23, fb: "Cela change l'addition en soustraction." }, { v: 4, fb: "Cela change la multiplication en addition." }], tmpl: 0 };
  }
  var prompt = "Calcule : " + R.expr;
  var solution = "Suis la priorité des opérations, les parenthèses d'abord, puis la multiplication et la division, puis l'addition et la soustraction : " + R.steps + " Donc la valeur est <b>" + R.val + "</b>.";
  return mcq(prompt,
    { t: fmtD(R.val), fb: "Exact. Les opérations ont été faites dans le bon ordre." },
    R.errs.map(function (e) { return { t: fmtD(e.v), fb: e.fb }; }),
    solution, { mode: "ooo-mc-" + R.tmpl, val: R.val });
}, ["Fais d'abord les parenthèses, puis la multiplication et la division, puis l'addition et la soustraction.", "Réécris l'expression après chaque étape pour garder l'ordre clair."]);

// 12. L2, 6.27, CR 2: order of operations, typed answer.
E("u2-ooo-num", 2, ["6.27"], 2, "gen", function () {
  var s = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
  var qq = ri(2, 9) * (Math.random() < 0.5 ? -1 : 1);
  var r = s * qq;
  var p = 0, q = 0;
  while (p === 0) p = ri(-8, 8);
  while (q === 0) q = ri(-8, 8);
  var val = p * q - qq;
  var prompt = "Calcule : \\(" + u2sg(p) + " \\times " + u2sg(q) + " - " + r + " \\div " + u2sg(s) + "\\)";
  var solution = "Fais la multiplication et la division avant la soustraction : \\[ \\begin{aligned} " + u2sg(p) + " \\times " + u2sg(q) + " - " + r + " \\div " + u2sg(s) + " &= " + (p * q) + " - " + qq + " \\\\ &= " + val + " \\end{aligned} \\] Donc la valeur est <b>" + val + "</b>.";
  return numq(prompt, val, 0.01, solution, { mode: "ooo-num", p: p, q: q, s: s });
}, ["La multiplication et la division se font avant l'addition et la soustraction.", "Calcule le produit et le quotient séparément, puis combine-les."]);

// 13. L2, 6.18 and 6.20, CR 2: signed per-round change applied in a game problem.
E("u2-sign-product-problem", 2, ["6.18", "6.20"], 1, "gen", function () {
  var start = ri(20, 90);
  var per = 0;
  while (per === 0 || Math.abs(per) < 2) per = ri(-9, 9);
  var rounds = ri(3, 8);
  var ans = start + per * rounds;
  var dirWord = per < 0 ? "perd " + Math.abs(per) : "gagne " + per;
  var prompt = "Dans un tournoi de jeu de société, Liam commence une partie avec " + start + " points. À chacune des " + rounds + " rondes, il " + dirWord + " points. Quel est son pointage après " + rounds + " rondes ?";
  var solution = "Les rondes donnent un seul produit, et son signe suit la règle des signes : \\[ \\begin{aligned} " + start + " + " + u2sg(per) + " \\times " + rounds + " &= " + start + " + " + (per * rounds) + " \\\\ &= " + ans + " \\end{aligned} \\] Donc son pointage est de <b>" + ans + " points</b>.";
  return numq(prompt, ans, 0.01, solution, { mode: "game-score", start: start, per: per, rounds: rounds });
}, ["Les rondes changent toutes le pointage de la même valeur signée, donc cette partie est un produit.", "Multiplie le changement signé par le nombre de rondes, puis ajoute-le au pointage de départ."]);

// 14. L3, 6.27, CR 3: order of operations with brackets and three operations.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.27 names solving a problem involving integers taking into consideration order of operations; every deal is that named evaluation carried out in the taught order (brackets, multiplication and division, then subtraction). Indicator-wording ceiling.
// LEVELBASIS: u2-ooo-brackets-num=evaluate an integer expression with brackets using order of operations (6.27)
E("u2-ooo-brackets-num", 2, ["6.27"], 2, "gen", function () {
  var e = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
  var dq = ri(2, 8) * (Math.random() < 0.5 ? -1 : 1);
  var d = e * dq;
  var a = ri(-10, 14), b = ri(-10, 10), c = 0;
  while (c === 0 || Math.abs(c) < 2) c = ri(-6, 6);
  var inner = a - b;
  var val = inner * c - dq;
  var prompt = "Calcule : \\((" + a + " - " + u2sg(b) + ") \\times " + u2sg(c) + " - " + d + " \\div " + u2sg(e) + "\\)";
  var solution = "Fais d'abord les parenthèses, puis la multiplication et la division, puis la soustraction : \\[ \\begin{aligned} (" + a + " - " + u2sg(b) + ") \\times " + u2sg(c) + " - " + d + " \\div " + u2sg(e) + " &= " + inner + " \\times " + u2sg(c) + " - " + dq + " \\\\ &= " + (inner * c) + " - " + dq + " \\\\ &= " + val + " \\end{aligned} \\] Donc la valeur est <b>" + val + "</b>.";
  return numq(prompt, val, 0.01, solution, { mode: "ooo-brackets", a: a, b: b, c: c, e: e });
}, ["Commence par les parenthèses, même quand d'autres opérations semblent tentantes d'abord.", "Termine les parenthèses, puis fais la multiplication et la division avant la soustraction finale."]);

// 15. L3, 6.26 and 6.27, CR 2: multi-step mixed problem, choose and order the operations.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.26 names identifying the operation required and 6.27 the order of operations evaluation; each deal is one of two canonical templates (an account with a repeated fee and a donation, a temperature with a repeated fall and a rise) solved by one product set inside additions. Indicator-wording ceiling.
// LEVELBASIS: u2-mixed-problem=model a short integer problem as one product inside additions and evaluate (6.26, 6.27)
E("u2-mixed-problem", 2, ["6.26", "6.27"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var start = ri(-4, 10), r = ri(2, 5), h = ri(3, 6), rise = ri(2, 9);
    var ans = start - r * h + rise;
    var prompt = "Pendant la nuit à Gander, la température commence à " + start + " degrés. Elle baisse de " + r + " degrés chaque heure pendant " + h + " heures, puis elle monte de " + rise + " degrés le lendemain matin. Quelle est la température finale, en degrés ?";
    var solution = "La baisse répétée est une multiplication, faite avant d'ajouter la hausse du matin : \\[ \\begin{aligned} " + start + " + (-" + r + ") \\times " + h + " + " + rise + " &= " + start + " - " + (r * h) + " + " + rise + " \\\\ &= " + ans + " \\end{aligned} \\] Donc la température finale est de <b>" + ans + " degrés</b>.";
    return numq(prompt, ans, 0.01, solution, { mode: "mixed-temp", start: start, r: r, h: h });
  }
  var bal = ri(80, 200), w = ri(5, 15), k = ri(3, 6), dep = ri(20, 90);
  var ansB = bal - w * k + dep;
  var promptB = "Un compte pour un voyage scolaire contient " + bal + " $. Le groupe paie " + w + " $ en frais de traversier pour chacun des " + k + " élèves, puis reçoit un don de " + dep + " $. Quel est le solde du compte, en dollars ?";
  var solutionB = "Les frais de traversier forment un seul produit, fait avant d'ajouter le don : \\[ \\begin{aligned} " + bal + " - " + w + " \\times " + k + " + " + dep + " &= " + bal + " - " + (w * k) + " + " + dep + " \\\\ &= " + ansB + " \\end{aligned} \\] Donc le solde est de <b>" + ansB + " $</b>.";
  return numq(promptB, ansB, 0.01, solutionB, { mode: "mixed-bank", bal: bal, w: w, k: k });
}, ["Une partie du problème se répète, donc c'est une multiplication ; le changement seul est ajouté ou soustrait après.", "Calcule d'abord la partie répétée, puis combine-la avec la valeur de départ et le changement seul."]);

// 16. L3, 6.19 and 6.23: variant set of context and model reasoning statics.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.19 and 6.23 name providing a context that requires multiplying or dividing two integers; as delivered the student recognizes which given context matches the operation, and each distractor fails on its sign or its structure. Recognition test.
// LEVELBASIS: u2-context-reasoning-var=match an integer product or quotient to the context it represents (6.19, 6.23)
E("u2-context-reasoning-var", 2, ["6.19", "6.23"], 2, "var", varset([
  function () {
    var prompt = "Quelle situation peut être représentée par le produit \\((-5) \\times 4\\) ?";
    var solution = "Le produit répète un changement négatif de \\(-5\\) quatre fois : \\[ \\begin{aligned} (-5) \\times 4 &= -20 \\end{aligned} \\] Donc il correspond à la situation où la même perte se répète <b>4 fois</b>.";
    return mcq(prompt,
      { t: "Un gardien laisse entrer 5 buts à chacun de 4 matchs. Le changement total de la différence de buts de l'équipe.", fb: "Exact. Un changement négatif de 5 se répète 4 fois." },
      [
        { t: "Un gardien laisse entrer 5 buts dans un match et 4 buts dans le suivant. Le total des buts laissés entrer dans les deux matchs.", fb: "Cela combine deux montants différents et séparés, ce qui est une addition." },
        { t: "Une équipe perd 20 points en tout, partagés également sur 4 matchs. Les points perdus par l'équipe à chaque match.", fb: "Cela partage un total en parts égales, ce qui est une division." },
        { t: "Un joueur marque 5 buts à chacun de 4 matchs. Le total des buts marqués par le joueur.", fb: "Ce changement est positif, donc il utiliserait un premier facteur positif." }
      ],
      solution, { mode: "var-mult-context" });
  },
  function () {
    var prompt = "Quelle situation peut être représentée par le quotient \\((-36) \\div 6\\) ?";
    var solution = "Le quotient partage un changement négatif total de \\(-36\\) en 6 parts égales : \\[ \\begin{aligned} (-36) \\div 6 &= -6 \\end{aligned} \\] Donc il correspond à la situation où un total est <b>partagé également</b> en 6 parts.";
    return mcq(prompt,
      { t: "Un randonneur baisse de 36 m d'altitude par montants égaux sur 6 sections du sentier. Le changement sur chaque section.", fb: "Exact. Un total est partagé en 6 parts égales." },
      [
        { t: "Un randonneur baisse de 6 m d'altitude sur chacune de 36 sections du sentier. La baisse totale d'altitude.", fb: "Cela répète un changement plusieurs fois, ce qui est une multiplication." },
        { t: "Un randonneur à -36 m par rapport au début monte de 6 m sur le sentier. La nouvelle position du randonneur sur le sentier.", fb: "Cela combine deux montants séparés, ce qui est une addition." },
        { t: "Un randonneur monte de 36 m d'altitude par montants égaux sur 6 sections du sentier. Le changement d'altitude sur chaque section.", fb: "Ce changement total est positif, donc son quotient serait positif." }
      ],
      solution, { mode: "var-div-context" });
  },
  function () {
    var prompt = "Un modèle avec des jetons commence à partir de paires nulles. Un élève retire 3 groupes de 4 jetons rouges, où chaque jeton rouge représente \\(-1\\). Quel produit le modèle note-t-il ?";
    var solution = "Retirer des groupes est une action négative sur des jetons négatifs : \\[ \\begin{aligned} (-3) \\times (-4) &= 12 \\end{aligned} \\] Donc le modèle note le produit <b>\\((-3) \\times (-4)\\)</b>.";
    return mcq(prompt,
      { t: "\\((-3) \\times (-4)\\)", fb: "Exact. Retirer (action négative) des groupes de jetons rouges (négatifs) donne deux facteurs négatifs." },
      [
        { t: "\\(3 \\times (-4)\\)", fb: "Cela voudrait dire ajouter 3 groupes de jetons rouges, pas les retirer." },
        { t: "\\((-3) \\times 4\\)", fb: "Cela traite les jetons comme des jetons jaunes positifs au lieu de jetons rouges." },
        { t: "\\(3 \\times 4\\)", fb: "Cela ignore le retrait et les jetons rouges, donc rien n'est négatif." }
      ],
      solution, { mode: "var-model-product" });
  }
]), ["Pour chaque situation, décide si un changement se répète, si un total est partagé, ou si des montants séparés sont combinés.", "Associe aussi les signes à l'opération : le retrait et les jetons rouges sont tous deux négatifs."]);

/* Bimodal build additions (Nov 19, 2026): one selected-response generator for Unit 2, on the thinnest indicator 6.21. SME-flagged for the specialist pass. */
E("u2-div-partage-changement", 2, ["6.21"], 2, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var g = ri(3, 6), v = ri(3, 8), T = g * v;
    var third = -g;
    if (third === -v || third === -(v - 1) || third === -(v + 1)) {
      if (v + 2 <= 9) third = -(v + 2); else continue;
    }
    var ctx = pick(["ascenseur", "temperature", "compte", "reservoir"]);
    var prompt, part;
    if (ctx === "ascenseur") { prompt = "Un ascenseur descend de " + fmtD(T) + " mètres en tout, en " + g + " étapes égales. Le changement de hauteur est le même à chaque étape. Quel est le changement de hauteur à chaque étape, en mètres ?"; part = "étape"; }
    else if (ctx === "temperature") { prompt = "Sur " + g + " périodes de temps égales, la température change de -" + fmtD(T) + " degrés en tout, avec le même changement à chaque période. Quel est le changement à chaque période, en degrés ?"; part = "période"; }
    else if (ctx === "compte") { prompt = "Le solde d'un compte d'épargne change de -" + fmtD(T) + " $ sur " + g + " semaines, avec le même changement de solde chaque semaine. Quel est le changement de solde chaque semaine, en dollars ?"; part = "semaine"; }
    else { prompt = "Le niveau d'un réservoir d'eau change de -" + fmtD(T) + " centimètres sur " + g + " jours, avec le même changement de niveau chaque jour. Quel est le changement de niveau chaque jour, en centimètres ?"; part = "jour"; }
    var sol = "Partager un changement total en parts égales est une division. Le changement total est négatif et le nombre de parts est positif, donc chaque part est négative.\\[ \\begin{aligned} (" + (-T) + ") \\div " + g + " &= " + (-v) + " \\end{aligned} \\] Le changement à chaque " + part + " est <b>" + fmtD(-v) + "</b>.";
    return mcq(prompt,
      { t: fmtD(-v), fb: "Exact. Le changement total de -" + fmtD(T) + " partagé en " + g + " parts égales donne -" + v + " dans chaque part." },
      [{ t: fmtD(-(v - 1)), fb: "Cette part est trop petite : " + g + " parts de cette grandeur donneraient -" + fmtD(g * (v - 1)) + " en tout, et non -" + fmtD(T) + "." },
       { t: fmtD(-(v + 1)), fb: "Cette part est trop grande : " + g + " parts de cette grandeur donneraient -" + fmtD(g * (v + 1)) + " en tout, et non -" + fmtD(T) + "." },
       { t: fmtD(third), fb: "Cette valeur ne partage pas le total de -" + fmtD(T) + " en " + g + " parts égales." }],
      sol, { mode: "div-partage-changement", g: g, v: v });
  }
  return mcq("Un ascenseur descend de 24 mètres en tout, en 4 étapes égales. Le changement de hauteur est le même à chaque étape. Quel est le changement de hauteur à chaque étape, en mètres ?",
    { t: "-6", fb: "Exact. -24 partagé en 4 parts égales donne -6 dans chaque part." },
    [{ t: "-5", fb: "Cette part est trop petite." }, { t: "-7", fb: "Cette part est trop grande." }, { t: "-4", fb: "C'est le nombre d'étapes, pas le changement à chaque étape." }],
    "Partager un changement total en parts égales est une division.\\[ \\begin{aligned} (-24) \\div 4 &= -6 \\end{aligned} \\] Le changement à chaque étape est <b>-6</b>.",
    { mode: "div-partage-changement-fallback" });
}, ["Partager un total en parts égales est une division.", "Écris le changement total divisé par le nombre de parts, puis utilise la règle des signes."]);
