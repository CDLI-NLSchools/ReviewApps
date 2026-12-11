// Math 9 (French) Unit 1 Rational Numbers question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 74 to 376).
// CRMARKS: u1-frac-context=3
// CRMARKS: u1-money-decimals=3
// CRMARKS: u1-ooo-evaluate-mc=3
// CRMARKS: u1-ooo-calculator=2
// CRMARKS: u1-ordering-reasoning-var=2
// CRMARKS: u1-multistep-rational=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-between-two=2
// CRMARKS: u1-add-solde-argent=2
// CRMARKS: u1-add-calculatrice-arrondi=2
// BIMODAL: u1-ordering-reasoning-var=a
// BIMODAL: u1-ooo-evaluate-mc=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-between-two=a
// BIMODAL: u1-add-solde-argent=a
// BIMODAL: u1-add-calculatrice-arrondi=a
/* Unit 1: Rational Numbers */
// Unit 1: Rational Numbers (Math 9, NL). Entries only; helpers prefixed u1.
function u1gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u1red(n, d) { var g = u1gcd(n, d); return [n / g, d / g]; }
function u1frac(n, d) { var r = u1red(n, d); n = r[0]; d = r[1]; if (d === 1) return "\\(" + n + "\\)"; if (n < 0) return "\\(-" + FR(-n, d) + "\\)"; return "\\(" + FR(n, d) + "\\)"; }
function u1round(x, p) { var m = Math.pow(10, p); return Math.round(x * m) / m; }

// 1. L1, 3.1: order four rational numbers, least to greatest.
E("u1-order-four", 1, ["3.1"], 1, "gen", function () {
  var negPool = [
    { v: -2.5, f: "-" + FR(5, 2) }, { v: -1.75, f: "-" + FR(7, 4) }, { v: -1.5, f: "-" + FR(3, 2) },
    { v: -1.25, f: "-" + FR(5, 4) }, { v: -1.2, f: "-" + FR(6, 5) }, { v: -0.8, f: "-" + FR(4, 5) },
    { v: -0.75, f: "-" + FR(3, 4) }, { v: -0.5, f: "-" + FR(1, 2) }, { v: -0.4, f: "-" + FR(2, 5) },
    { v: -0.25, f: "-" + FR(1, 4) }
  ];
  var posPool = [
    { v: 0.2, f: FR(1, 5) }, { v: 0.25, f: FR(1, 4) }, { v: 0.4, f: FR(2, 5) }, { v: 0.5, f: FR(1, 2) },
    { v: 0.6, f: FR(3, 5) }, { v: 0.75, f: FR(3, 4) }, { v: 0.8, f: FR(4, 5) }, { v: 1.25, f: FR(5, 4) },
    { v: 1.5, f: FR(3, 2) }, { v: 1.75, f: FR(7, 4) }, { v: 2.25, f: FR(9, 4) }, { v: 2.5, f: FR(5, 2) },
    { v: 3.5, f: FR(7, 2) }
  ];
  var nNeg = ri(1, 2);
  var items = shuffle(negPool).slice(0, nNeg).concat(shuffle(posPool).slice(0, 4 - nNeg));
  items.forEach(function (it) { it.s = "\\(" + (Math.random() < 0.5 ? it.f : fmtD(it.v)) + "\\)"; });
  var sorted = items.slice().sort(function (a, b) { return a.v - b.v; });
  function listOf(arr) { return arr.map(function (it) { return it.s; }).join(", "); }
  var correct = listOf(sorted);
  var rev = listOf(sorted.slice().reverse());
  var swapArr = sorted.slice(); var tmp = swapArr[0]; swapArr[0] = swapArr[1]; swapArr[1] = tmp;
  var swapped = listOf(swapArr);
  var shuf = listOf(shuffle(sorted));
  var guard = 0;
  while ((shuf === correct || shuf === rev || shuf === swapped) && guard < 60) { shuf = listOf(shuffle(sorted)); guard++; }
  if (shuf === correct || shuf === rev || shuf === swapped) { var s2 = sorted.slice(); var t2 = s2[2]; s2[2] = s2[3]; s2[3] = t2; shuf = listOf(s2); }
  var prompt = "Quel ensemble est ordonné du plus petit au plus grand ?";
  var solution = "Compare les valeurs sous forme décimale : \\[ \\begin{aligned} " + sorted.map(function (it) { return fmtD(it.v); }).join(" &< ") + " \\end{aligned} \\] Donc l'ordre du plus petit au plus grand est <b>" + correct + "</b>.";
  return mcq(prompt,
    { t: correct, fb: "Exact. Les valeurs augmentent de gauche à droite." },
    [
      { t: rev, fb: "Ici, les nombres vont du plus grand au plus petit." },
      { t: swapped, fb: "Les deux premières valeurs sont inversées, donc l'ordre est faux dès le début." },
      { t: shuf, fb: "Au moins deux nombres de cette liste ne sont pas dans le bon ordre." }
    ],
    solution, { mode: "order-four", vals: sorted.map(function (it) { return it.v; }).join(",") });
}, ["Imagine les nombres sur une droite numérique, avec les négatifs à gauche.", "Écris chaque fraction sous forme décimale, puis compare les nombres décimaux."]);

// 2. L1, 3.2: a rational number between two given numbers.
E("u1-between-two", 1, ["3.2"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var a = ri(-20, 24) / 4;
    var gap = ri(3, 10) / 4;
    var b = a + gap;
    var c = a + gap / 2;
    var low = a - ri(1, 4) / 4;
    var high = b + ri(1, 4) / 4;
    var promptD = "Quel nombre se trouve entre \\(" + fmtD(a) + "\\) et \\(" + fmtD(b) + "\\) ?";
    var solD = "Le nombre doit être plus grand que \\(" + fmtD(a) + "\\) et plus petit que \\(" + fmtD(b) + "\\) : \\[ \\begin{aligned} " + fmtD(a) + " &< " + fmtD(c) + " < " + fmtD(b) + " \\end{aligned} \\] Donc le nombre entre les deux est <b>\\(" + fmtD(c) + "\\)</b>.";
    return mcq(promptD,
      { t: fmtD(c), fb: "Exact. Il est plus grand que la borne de gauche et plus petit que celle de droite." },
      fmtPairDsD(fmtD(c), [
        { v: low, fb: "Ce nombre est plus petit que la borne de gauche." },
        { v: high, fb: "Ce nombre est plus grand que la borne de droite." },
        { v: a, fb: "C'est la borne de gauche elle-même, pas un nombre entre les deux." }
      ]),
      solD, { mode: "between-dec",shape:"between-dec", a: a, b: b });
  }
  var den = pick([6, 8, 10, 12]);
  var an = ri(-12, 12);
  var diff = ri(4, 10);
  var bn = an + diff;
  var cn = an + ri(1, diff - 1);
  var lowN = an - ri(1, 4);
  var highN = bn + ri(1, 4);
  var promptF = "Quel nombre se trouve entre " + u1frac(an, den) + " et " + u1frac(bn, den) + " ?";
  var solF = "Avec un dénominateur commun, compare les numérateurs : \\[ \\begin{aligned} " + FR(an, den) + " &< " + FR(cn, den) + " < " + FR(bn, den) + " \\end{aligned} \\] Donc le nombre entre les deux est <b>" + u1frac(cn, den) + "</b>.";
  return mcq(promptF,
    { t: u1frac(cn, den), fb: "Exact. Son numérateur se trouve entre les deux numérateurs donnés." },
    [
      { t: u1frac(lowN, den), fb: "Ce nombre est plus petit que la borne de gauche." },
      { t: u1frac(highN, den), fb: "Ce nombre est plus grand que la borne de droite." },
      { t: u1frac(an, den), fb: "C'est la borne de gauche elle-même, pas un nombre entre les deux." }
    ],
    solF, { mode: "between-frac",shape:"between-frac", a: an, b: bn, d: den });
}, ["Un nombre entre deux autres est plus grand que le plus petit et plus petit que le plus grand.", "Compare chaque choix avec les deux bornes, une à la fois."]);

// 3. L2, 6.1, CR 3: add or subtract fractions in context, answer as a decimal.
// Solution display fix Nov 29, 2026: the solution's decimal conversion and final restatement used fmtD's default 2 decimals, so exact answers printed rounded (63/40 = 1,575 shown as 1,58 against the key 1,575). The answer now prints at 3 decimals; every result denominator dealt (an lcm of pairs from 2, 4, 5, 8, 10, 20, so at most 40) terminates within 3 decimals, so the display is exact on every deal. Key unchanged. (Mirror of the math-9 fix.)
E("u1-frac-context", 1, ["6.1"], 1, "gen", function () {
  var dens = [2, 4, 5, 8, 10, 20];
  var d1 = pick(dens), d2 = pick(dens);
  var n1 = ri(1, 15), n2 = ri(1, 15);
  var v1 = n1 / d1, v2 = n2 / d2;
  var sub = Math.random() < 0.5;
  if (sub && v2 > v1) { var tn = n1; n1 = n2; n2 = tn; var td = d1; d1 = d2; d2 = td; v1 = n1 / d1; v2 = n2 / d2; }
  if (sub && Math.abs(v1 - v2) < 0.01) { n1 += d1; v1 = n1 / d1; }
  var ctxs = ["tasses de farine", "mètres de ruban", "litres de jus"];
  var thing = pick(ctxs);
  var ans = u1round(sub ? v1 - v2 : v1 + v2, 4);
  var lcm = (d1 * d2) / u1gcd(d1, d2);
  var e1 = n1 * (lcm / d1), e2 = n2 * (lcm / d2);
  var resN = sub ? e1 - e2 : e1 + e2;
  var prompt = sub
    ? "Un projet commence avec " + u1frac(n1, d1) + " " + thing + ". Ensuite, on utilise " + u1frac(n2, d2) + " " + thing + ". Combien en reste-t-il ? Donne ta réponse sous forme décimale."
    : "Un projet utilise " + u1frac(n1, d1) + " " + thing + " le matin et " + u1frac(n2, d2) + " " + thing + " l'après-midi. Combien utilise-t-on en tout ? Donne ta réponse sous forme décimale.";
  var solution = "Utilise le dénominateur commun \\(" + lcm + "\\) : \\[ \\begin{aligned} " + FR(n1, d1) + (sub ? " - " : " + ") + FR(n2, d2) + " &= " + FR(e1, lcm) + (sub ? " - " : " + ") + FR(e2, lcm) + " \\\\ &= " + FR(resN, lcm) + " = " + fmtD(ans, 3) + " \\end{aligned} \\] Donc la réponse est <b>" + fmtD(ans, 3) + "</b>.";
  return numq(prompt, ans, 0.01, solution, { mode: sub ? "sub-frac-ctx" : "add-frac-ctx",shape:(sub ? "sub-frac-ctx" : "add-frac-ctx"), a: n1, b: d1, c: n2, d: d2 });
}, ["Des fractions avec des dénominateurs différents ont d'abord besoin d'un dénominateur commun.", "Écris les deux fractions avec le plus petit dénominateur commun, puis combine les numérateurs."]);

// 4. L2, 6.1, CR 3: money with decimals, total cost or change.
E("u1-money-decimals", 1, ["6.1"], 1, "gen", function () {
  var items = [["un cahier", "un stylo", "une barre-collation"], ["une boîte de jus", "un muffin", "une pomme"], ["une affiche", "un ensemble de marqueurs", "un paquet d'autocollants"], ["une recharge de carte d'autobus", "un café", "un sandwich"]];
  var set = pick(items);
  if (Math.random() < 0.5) {
    var p1 = ri(125, 2499), p2 = ri(125, 2499), p3 = ri(99, 1999);
    var tot = (p1 + p2 + p3) / 100;
    var promptT = "Sam achète " + set[0] + " pour " + fmtDF(p1 / 100, 2) + " $, " + set[1] + " pour " + fmtDF(p2 / 100, 2) + " $ et " + set[2] + " pour " + fmtDF(p3 / 100, 2) + " $. Quel est le coût total, en dollars ?";
    var solT = "Additionne les trois prix : \\[ \\begin{aligned} " + fmtDF(p1 / 100, 2) + " + " + fmtDF(p2 / 100, 2) + " + " + fmtDF(p3 / 100, 2) + " &= " + fmtDF(tot, 2) + " \\end{aligned} \\] Donc le coût total est <b>" + fmtDF(tot, 2) + " $</b>.";
    return numq(promptT, u1round(tot, 2), 0.005, solT, { mode: "money-total",shape:"money-total", p1: p1, p2: p2, p3: p3 });
  }
  var bill = pick([20, 50, 100]);
  var cost = ri(350, bill * 100 - 250);
  var change = (bill * 100 - cost) / 100;
  var promptC = "Un chandail à capuchon scolaire coûte " + fmtDF(cost / 100, 2) + " $. Priya paie avec un billet de " + bill + " $. Combien de monnaie reçoit-elle, en dollars ?";
  var solC = "Soustrais le coût du montant payé : \\[ \\begin{aligned} " + fmtDF(bill, 2) + " - " + fmtDF(cost / 100, 2) + " &= " + fmtDF(change, 2) + " \\end{aligned} \\] Donc la monnaie est <b>" + fmtDF(change, 2) + " $</b>.";
  return numq(promptC, u1round(change, 2), 0.005, solC, { mode: "money-change",shape:"money-change", bill: bill, cost: cost });
}, ["Aligne les virgules décimales avant d'additionner ou de soustraire des montants d'argent.", "Travaille en dollars et en cents, avec deux décimales pour les cents."]);

// 5. L2, 6.2, CR 3: order of operations without technology, MC with complete-instruction prompt.
E("u1-ooo-evaluate-mc", 1, ["6.2"], 2, "gen", function () {
  var mode = ri(0, 2);
  var expr, val, errs, steps;
  if (mode === 0) {
    var x = ri(4, 24) / 2, y = ri(2, 16) / 2, c = ri(2, 6), d = ri(2, 20) / 2;
    val = (x + y) * c - d;
    expr = "\\((" + fmtD(x) + " + " + fmtD(y) + ") \\times " + c + " - " + fmtD(d) + "\\)";
    errs = [
      { v: x + y * c - d, fb: "Ceci ignore les parenthèses et multiplie avant d'additionner à l'intérieur." },
      { v: (x + y) * (c - d), fb: "Ceci regroupe la soustraction avec la multiplication, ce qui change l'ordre." },
      { v: (x + y) * c + d, fb: "Ceci additionne le dernier nombre au lieu de le soustraire." }
    ];
    steps = "\\[ \\begin{aligned} (" + fmtD(x) + " + " + fmtD(y) + ") \\times " + c + " - " + fmtD(d) + " &= " + fmtD(x + y) + " \\times " + c + " - " + fmtD(d) + " \\\\ &= " + fmtD((x + y) * c) + " - " + fmtD(d) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\]";
  } else if (mode === 1) {
    var a = ri(5, 40) / 2, b = ri(2, 12) / 2, k = ri(3, 9);
    val = a + b * k;
    expr = "\\(" + fmtD(a) + " + " + fmtD(b) + " \\times " + k + "\\)";
    errs = [
      { v: (a + b) * k, fb: "Ceci additionne d'abord, mais la multiplication se fait avant l'addition." },
      { v: a + b + k, fb: "Ceci transforme la multiplication en addition." },
      { v: a * b + k, fb: "Ceci multiplie les deux premiers nombres, qui ne sont pas regroupés ensemble." }
    ];
    steps = "\\[ \\begin{aligned} " + fmtD(a) + " + " + fmtD(b) + " \\times " + k + " &= " + fmtD(a) + " + " + fmtD(b * k) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\]";
  } else {
    var fn = pick([1, 3]), fd = pick([2, 4]);
    var fv = fn / fd, bb = ri(5, 14), cc = ri(1, 4), dd = ri(2, 20) / 2;
    val = u1round(fv * (bb - cc) + dd, 4);
    expr = "\\(" + FR(fn, fd) + " \\times (" + bb + " - " + cc + ") + " + fmtD(dd) + "\\)";
    errs = [
      { v: u1round(fv * bb - cc + dd, 4), fb: "Ceci ignore les parenthèses et multiplie avant de soustraire à l'intérieur." },
      { v: u1round(fv * (bb - cc) - dd, 4), fb: "Ceci soustrait le dernier nombre au lieu de l'additionner." },
      { v: u1round((fv + bb - cc) + dd, 4), fb: "Ceci additionne les premiers nombres au lieu de multiplier par la fraction." }
    ];
    steps = "\\[ \\begin{aligned} " + FR(fn, fd) + " \\times (" + bb + " - " + cc + ") + " + fmtD(dd) + " &= " + FR(fn, fd) + " \\times " + (bb - cc) + " + " + fmtD(dd) + " \\\\ &= " + fmtD(u1round(fv * (bb - cc), 4)) + " + " + fmtD(dd) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\]";
  }
  var ds = [];
  var used = {};
  used[fmtD(val)] = 1;
  errs.forEach(function (e) { var key = fmtD(u1round(e.v, 4)); if (!used[key] && ds.length < 3) { used[key] = 1; ds.push({ t: key, v: u1round(e.v, 4), fb: e.fb }); } });
  var offs = [2, -2, 1, -1, 3, -3, 0.5, -0.5];
  var oi = 0;
  while (ds.length < 3 && oi < offs.length) { var cand = u1round(val + offs[oi], 4); oi++; var k2 = fmtD(cand); if (!used[k2]) { used[k2] = 1; ds.push({ t: k2, v: cand, fb: "Ceci vient d'une erreur de calcul à une des étapes." }); } }
  ds = fmtPairDsD(fmtD(val), ds.map(function (d) { return { v: d.v, fb: d.fb }; }));
  var prompt = "Calcule : " + expr;
  var solution = "Suis la priorité des opérations, les parenthèses d'abord, puis la multiplication, puis l'addition et la soustraction : " + steps + " Donc la valeur est <b>" + fmtD(val) + "</b>.";
  return mcq(prompt,
    { t: fmtD(val), fb: "Exact. Les parenthèses d'abord, puis la multiplication, puis l'addition et la soustraction." },
    ds, solution, { mode: "ooo-mc-" + mode, val: val });
}, ["Fais d'abord les parenthèses, puis la multiplication et la division, puis l'addition et la soustraction.", "Réécris l'expression après chaque étape pour garder l'ordre clair."]);

// 6. L2, 6.3, CR 2: order of operations with technology, longer decimal expression.
E("u1-ooo-calculator", 1, ["6.3"], 1, "gen", function () {
  var a = ri(20, 200) / 10, b = ri(10, 90) / 10, c = ri(2, 9), d = ri(5, 50) / 10;
  var e = pick([2, 4, 5]);
  var f = ri(5, 60) / 10;
  var s1 = a + b, s2 = s1 * c, s3 = s2 - d, s4 = s3 / e, val = s4 + f;
  var ans = u1round(val, 2);
  var expr = "\\(((" + fmtD(a) + " + " + fmtD(b) + ") \\times " + c + " - " + fmtD(d) + ") \\div " + e + " + " + fmtD(f) + "\\)";
  var prompt = "Utilise une calculatrice pour calculer l'expression en une seule saisie : " + expr + " Donne ta réponse avec 2 décimales.";
  var solution = "Commence par les parenthèses et garde toute la précision jusqu'à la fin : \\[ \\begin{aligned} ((" + fmtD(a) + " + " + fmtD(b) + ") \\times " + c + " - " + fmtD(d) + ") \\div " + e + " + " + fmtD(f) + " &= (" + fmtD(s2) + " - " + fmtD(d) + ") \\div " + e + " + " + fmtD(f) + " \\\\ &= " + fmtD(u1round(s4, 4)) + " + " + fmtD(f) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(ans) + "</b>.";
  return numq(prompt, ans, 0.01, solution, { mode: "ooo-calc", a: a, b: b, c: c, d: d, e: e, f: f });
}, ["Entre l'expression complète d'un coup, avec les touches de parenthèses autour des parties regroupées.", "Commence par les parenthèses les plus intérieures si tu vérifies la valeur par étapes."]);

// 7. L2, 6.4, CR 2: find the first error in a worked solution, MC.
E("u1-ooo-first-error", 1, ["6.4"], 2, "gen", function () {
  var scen = ri(0, 3);
  var expr, stepTexts, errIdx, correctVal, errExplain;
  if (scen === 0) {
    var a0 = ri(2, 9), b0 = ri(2, 9), c0 = ri(2, 6), d0 = ri(1, 8);
    var M0 = b0 * c0, S0 = a0 + M0, F0 = S0 - d0;
    expr = "\\((" + a0 + " + " + b0 + ") \\times " + c0 + " - " + d0 + "\\)";
    stepTexts = ["\\(" + b0 + " \\times " + c0 + " = " + M0 + "\\)", "\\(" + a0 + " + " + M0 + " = " + S0 + "\\)", "\\(" + S0 + " - " + d0 + " = " + F0 + "\\)", "la valeur est \\(" + F0 + "\\)"];
    errIdx = 0; correctVal = (a0 + b0) * c0 - d0;
    errExplain = "L'étape 1 multiplie avant de faire les parenthèses, mais les parenthèses passent d'abord";
  } else if (scen === 1) {
    var m1 = ri(2, 8), p1 = ri(2, 9), q1 = ri(1, 9), r1 = ri(1, 9);
    var S1 = p1 + q1, W1 = m1 + S1, F1 = W1 - r1;
    expr = "\\(" + m1 + " \\times (" + p1 + " + " + q1 + ") - " + r1 + "\\)";
    stepTexts = ["\\(" + p1 + " + " + q1 + " = " + S1 + "\\)", "\\(" + m1 + " + " + S1 + " = " + W1 + "\\)", "\\(" + W1 + " - " + r1 + " = " + F1 + "\\)", "la valeur est \\(" + F1 + "\\)"];
    errIdx = 1; correctVal = m1 * S1 - r1;
    errExplain = "L'étape 2 additionne alors que l'expression demande de multiplier";
  } else if (scen === 2) {
    var a2 = ri(3, 12), b2 = ri(2, 9), c2 = ri(2, 6), d2 = ri(1, 9);
    var M2 = b2 * c2, S2 = a2 + M2, W2 = S2 + d2;
    expr = "\\(" + a2 + " + " + b2 + " \\times " + c2 + " - " + d2 + "\\)";
    stepTexts = ["\\(" + b2 + " \\times " + c2 + " = " + M2 + "\\)", "\\(" + a2 + " + " + M2 + " = " + S2 + "\\)", "\\(" + S2 + " + " + d2 + " = " + W2 + "\\)", "la valeur est \\(" + W2 + "\\)"];
    errIdx = 2; correctVal = S2 - d2;
    errExplain = "L'étape 3 additionne alors que l'expression demande de soustraire";
  } else {
    var a3 = ri(2, 9), b3 = ri(2, 8), c3 = ri(1, 10), d3 = ri(1, 10);
    var P3 = a3 * b3, S3 = P3 - c3, F3 = S3 + d3, W3 = F3 + pick([2, 3, 4]);
    expr = "\\(" + a3 + " \\times " + b3 + " - " + c3 + " + " + d3 + "\\)";
    stepTexts = ["\\(" + a3 + " \\times " + b3 + " = " + P3 + "\\)", "\\(" + P3 + " - " + c3 + " = " + S3 + "\\)", "\\(" + S3 + " + " + d3 + " = " + F3 + "\\)", "la valeur est \\(" + W3 + "\\)"];
    errIdx = 3; correctVal = F3;
    errExplain = "L'étape 4 donne une valeur qui ne correspond pas au résultat de l'étape 3";
  }
  var prompt = "Un élève calcule " + expr + ". Son travail est montré. Étape 1 : " + stepTexts[0] + ". Étape 2 : " + stepTexts[1] + ". Étape 3 : " + stepTexts[2] + ". Étape 4 : " + stepTexts[3] + ". À quelle étape la première erreur se produit-elle ?";
  var opts = [0, 1, 2, 3].map(function (i) {
    var fb;
    if (i === errIdx) fb = "Exact. " + errExplain + ".";
    else if (i < errIdx) fb = "Cette étape est exacte, donc la première erreur vient plus tard.";
    else fb = "Cette étape découle de la valeur fausse précédente, donc ce n'est pas la première erreur.";
    return { t: "Étape " + (i + 1), fb: fb };
  });
  var correctOpt = opts[errIdx];
  var distractors = opts.filter(function (o, i) { return i !== errIdx; });
  var solution = errExplain + ". Fait correctement, l'expression a pour valeur \\(" + fmtD(correctVal) + "\\). Donc la première erreur est à <b>l'étape " + (errIdx + 1) + "</b>.";
  return mcq(prompt, correctOpt, distractors, solution, { mode: "first-error-" + scen, err: errIdx + 1 });
}, ["Vérifie chaque étape avec la priorité des opérations, en commençant par l'étape 1.", "Une étape plus tard peut sembler fausse seulement parce qu'elle utilise une valeur fausse précédente."]);

// 8. L2, 3.1 and 3.2, CR 2: varset of three MC statics.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant runs two taught Unit 1 moves in sequence (order or compare the rationals, then add them, average them or step the equal spacing); 3.1 and 3.2 name the ordering and between-number performances.
// LEVELBASIS: u1-ordering-reasoning-var=order or compare rationals, then add, average or step the equal spacing (3.1, 3.2)
E("u1-ordering-reasoning-var", 1, ["3.1", "3.2"], 2, "var", varset([
  function () {
    var prompt = "Quel nombre se trouve exactement à mi-chemin entre " + u1frac(-3, 4) + " et " + u1frac(1, 2) + " ?";
    var solution = "Additionne les deux nombres, puis divise par 2 : \\[ \\begin{aligned} -" + FR(3, 4) + " + " + FR(1, 2) + " &= -" + FR(1, 4) + " \\\\ -" + FR(1, 4) + " \\div 2 &= -" + FR(1, 8) + " \\end{aligned} \\] Donc le nombre à mi-chemin est <b>\\(-" + FR(1, 8) + "\\)</b>.";
    return mcq(prompt,
      { t: "\\(-" + FR(1, 8) + "\\)", fb: "Exact. C'est la moyenne des deux bornes." },
      [
        { t: "\\(-" + FR(1, 4) + "\\)", fb: "C'est la somme des bornes, avant de diviser par 2." },
        { t: "\\(" + FR(1, 8) + "\\)", fb: "Le signe est faux, car le point à mi-chemin est encore négatif." },
        { t: "\\(-" + FR(5, 8) + "\\)", fb: "Ce point est beaucoup plus proche de la borne inférieure." }
      ],
      solution, { mode: "halfway-neg-frac" });
  },
  function () {
    var prompt = "Des nombres sont également espacés sur une droite numérique et sont montrés dans l'ordre : \\(-0,9 ; -0,3 ; ? ; 0,9\\). Quel est le nombre manquant ?";
    var solution = "Chaque pas ajoute \\(0,6\\) : \\[ \\begin{aligned} -0,9 + 0,6 &= -0,3 \\\\ -0,3 + 0,6 &= 0,3 \\\\ 0,3 + 0,6 &= 0,9 \\end{aligned} \\] Donc le nombre manquant est <b>0,3</b>.";
    return mcq(prompt,
      { t: "0,3", fb: "Exact. Chaque pas sur la droite numérique ajoute 0,6." },
      [
        { t: "0,0", fb: "Zéro rendrait les pas inégaux, car les écarts seraient différents." },
        { t: "0,6", fb: "Cela saute un pas et donne un écart de 0,9 avant lui." },
        { t: "-0,6", fb: "Les nombres augmentent, donc le nombre manquant est positif." }
      ],
      solution, { mode: "missing-spaced" });
  },
  function () {
    var prompt = "Un ensemble de nombres est \\(-" + FR(2, 3) + " ; 0,\\overline{3} ; -0,5 ; " + FR(3, 4) + "\\). Quelle est la somme du plus grand et du plus petit nombre de l'ensemble ?";
    var solution = "Le plus grand nombre est \\(" + FR(3, 4) + "\\) et le plus petit est \\(-" + FR(2, 3) + "\\), car \\(-" + FR(2, 3) + "\\) est plus petit que \\(-0,5\\) : \\[ \\begin{aligned} " + FR(3, 4) + " + \\left(-" + FR(2, 3) + "\\right) &= " + FR(9, 12) + " - " + FR(8, 12) + " \\\\ &= " + FR(1, 12) + " \\end{aligned} \\] Donc la somme est <b>\\(" + FR(1, 12) + "\\)</b>.";
    return mcq(prompt,
      { t: "\\(" + FR(1, 12) + "\\)", fb: "Exact. Le plus grand et le plus petit sont les deux valeurs extrêmes de l'ensemble." },
      [
        { t: "\\(-" + FR(1, 12) + "\\)", fb: "Le signe est faux, car la valeur positive a la plus grande taille." },
        { t: "\\(" + FR(17, 12) + "\\)", fb: "C'est la différence entre le plus grand et le plus petit, pas leur somme." },
        { t: "\\(" + FR(1, 4) + "\\)", fb: "Cela additionne le plus grand nombre à moins un demi au lieu du plus petit." }
      ],
      solution, { mode: "sum-greatest-least" });
  }
]), ["Pour une valeur à mi-chemin, fais la moyenne des deux bornes.", "Compare chaque valeur d'un ensemble, en surveillant les signes et les décimales périodiques, avant de choisir."]);

// 9. L3, 6.1, CR 3: multi-step problem, numq.
// Solution display fix Nov 29, 2026: the distance mode's worked solution formatted each term and the total with fmtD's default 2 decimals, so exact values printed rounded (27/8 as 3,38, total 13,38 against the key 13,375). Terms and total now print at 3 decimals; every denominator dealt (2, 4, 5, 8, 10) terminates within 3 decimals, so the displayed arithmetic is exact on every deal. Key unchanged. (Mirror of the math-9 fix.)
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.1 names solving a problem involving operations on rational numbers; each deal applies a short sequence of signed additions and subtractions in the order the stem gives them.
// LEVELBASIS: u1-multistep-rational=apply a sequence of signed rational additions and subtractions in order (6.1)
E("u1-multistep-rational", 1, ["6.1"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var start = ri(-160, 80) / 4, r1 = ri(2, 20) / 4, f1 = ri(2, 16) / 4, r2 = ri(2, 12) / 4;
    var ans = u1round(start + r1 - f1 + r2, 4);
    var promptT = "À 6 h, la température à St. John's est de " + fmtD(start) + " degrés. À midi, elle monte de " + fmtD(r1) + " degrés, à 18 h elle baisse de " + fmtD(f1) + " degrés et à minuit elle monte de " + fmtD(r2) + " degrés. Détermine la température à minuit, en degrés.";
    var solT = "Applique chaque changement dans l'ordre : \\[ \\begin{aligned} " + fmtD(start) + " + " + fmtD(r1) + " - " + fmtD(f1) + " + " + fmtD(r2) + " &= " + fmtD(u1round(start + r1, 4)) + " - " + fmtD(f1) + " + " + fmtD(r2) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la température à minuit est <b>" + fmtD(ans) + " degrés</b>.";
    return numq(promptT, ans, 0.01, solT, { mode: "temp-change",shape:"temp-change", start: start });
  }
  if (mode === 1) {
    var startC = ri(2000, 20000), depC = ri(500, 8000), w1C = ri(400, 6000), w2C = ri(300, 5000);
    var ansB = u1round((startC + depC - w1C - w2C) / 100, 2);
    var promptB = "Un compte bancaire commence avec " + fmtDF(startC / 100, 2) + " $. On fait un dépôt de " + fmtDF(depC / 100, 2) + " $, puis des retraits de " + fmtDF(w1C / 100, 2) + " $ et de " + fmtDF(w2C / 100, 2) + " $. Détermine le solde final, en dollars.";
    var solB = "Additionne le dépôt et soustrais les deux retraits : \\[ \\begin{aligned} " + fmtDF(startC / 100, 2) + " + " + fmtDF(depC / 100, 2) + " - " + fmtDF(w1C / 100, 2) + " - " + fmtDF(w2C / 100, 2) + " &= " + fmtDF((startC + depC) / 100, 2) + " - " + fmtDF(w1C / 100, 2) + " - " + fmtDF(w2C / 100, 2) + " \\\\ &= " + fmtDF(ansB, 2) + " \\end{aligned} \\] Donc le solde final est <b>" + fmtDF(ansB, 2) + " $</b>.";
    return numq(promptB, ansB, 0.01, solB, { mode: "bank-balance",shape:"bank-balance", start: startC });
  }
  var dens = [2, 4, 5, 8, 10];
  var dA = pick(dens), dB = pick(dens), dC = pick(dens);
  var nA = ri(3, 30), nB = ri(3, 30), nC = ri(3, 30);
  var ansD = u1round(nA / dA + nB / dB + nC / dC, 4);
  var promptD = "Lors d'une randonnée de trois jours, un groupe marche " + u1frac(nA, dA) + " km le jour 1, " + u1frac(nB, dB) + " km le jour 2 et " + u1frac(nC, dC) + " km le jour 3. Détermine la distance totale marchée, en kilomètres, sous forme décimale.";
  var solD = "Additionne les trois distances sous forme décimale : \\[ \\begin{aligned} " + FR(nA, dA) + " + " + FR(nB, dB) + " + " + FR(nC, dC) + " &= " + fmtD(u1round(nA / dA, 4), 3) + " + " + fmtD(u1round(nB / dB, 4), 3) + " + " + fmtD(u1round(nC / dC, 4), 3) + " \\\\ &= " + fmtD(ansD, 3) + " \\end{aligned} \\] Donc la distance totale est <b>" + fmtD(ansD, 3) + " km</b>.";
  return numq(promptD, ansD, 0.01, solD, { mode: "distance-3day",shape:"distance-3day", a: nA, b: nB, c: nC });
}, ["Divise le problème en un changement ou une partie à la fois, dans l'ordre.", "Pars de la valeur de départ et applique chaque étape avant de passer à la suivante."]);

/* Bimodal build additions (Nov 19, 2026): selected-response entries for the thinnest Unit 1 indicators in the SR pool (6.1 has no SR entry and 6.3 has one). SME-flagged for the specialist pass. */

// 10. L2, 6.1: account balance after a deposit and a withdrawal, MC.
E("u1-add-solde-argent", 1, ["6.1"], 2, "gen", function () {
  var aC = ri(3000, 4499), bC = ri(1200, 1999), cC = ri(400, 999);
  var a = aC / 100, b = bC / 100, c = cC / 100;
  var ans = a + b - c, e1 = a + b + c, e2 = a + b, e3 = a + c - b;
  var prompt = "Un compte contient " + fmtDF(a, 2) + " $. On y dépose " + fmtDF(b, 2) + " $, puis on en retire " + fmtDF(c, 2) + " $. Quel est le solde final du compte, en dollars ?";
  var solution = "Dépose d'abord le montant, puis retire le montant dépensé : \\[ \\begin{aligned} " + fmtDF(a, 2) + " + " + fmtDF(b, 2) + " - " + fmtDF(c, 2) + " &= " + fmtDF(a + b, 2) + " - " + fmtDF(c, 2) + " \\\\ &= " + fmtDF(ans, 2) + " \\end{aligned} \\] Donc le solde final est <b>" + fmtDF(ans, 2) + " $</b>.";
  return mcq(prompt,
    { t: fmtDF(ans, 2) + " $", fb: "Exact. On additionne le dépôt, puis on soustrait le retrait." },
    [
      { t: fmtDF(e1, 2) + " $", fb: "Cela additionne le retrait au lieu de le soustraire du solde." },
      { t: fmtDF(e2, 2) + " $", fb: "Cela oublie le retrait, donc le solde reste trop élevé." },
      { t: fmtDF(e3, 2) + " $", fb: "Cela échange les deux montants : le dépôt et le retrait sont inversés." }
    ],
    solution, { mode: "solde-argent", aC: aC, bC: bC, cC: cC });
}, ["Un dépôt augmente le solde et un retrait le diminue.", "Pars du montant de départ et applique le dépôt avant le retrait."]);

// 11. L2, 6.3: calculator display value rounded to 2 decimals, MC.
E("u1-add-calculatrice-arrondi", 1, ["6.3"], 2, "gen", function () {
  var P = null;
  for (var tries = 0; tries < 500 && !P; tries++) {
    var a = ri(150, 400) / 10, b = ri(40, 200) / 10, c = ri(40, 200) / 10;
    var d = pick([2, 4, 5, 8]), e = ri(2, 4), f = ri(20, 90) / 10;
    var S = b + c, Q = S / d, V = a + Q * e - f;
    var EL = ((a + b + c) / d) * e - f;
    var ED = a + b + (c / d) * e - f;
    var EM = a + u1round(Q, 1) * e - f;
    var cand = [V, EL, ED, EM];
    var ok = true;
    cand.forEach(function (x) { if (x < 10 || x > 99) ok = false; });
    if (!ok) continue;
    var keys = cand.map(function (x) { return fmtDF(u1round(x, 2), 2); });
    if (new Set(keys).size < 4) continue;
    P = { a: a, b: b, c: c, d: d, e: e, f: f, S: S, Q: Q, V: V, EL: EL, ED: ED, EM: EM };
  }
  if (!P) {
    P = { a: 20.5, b: 4, c: 6.5, d: 4, e: 3, f: 4.5, S: 10.5, Q: 2.625, V: 23.875, EL: 18.75, ED: 24.875, EM: 23.8 };
  }
  var ans = u1round(P.V, 2);
  var expr = "\\(" + fmtD(P.a) + " + (" + fmtD(P.b) + " + " + fmtD(P.c) + ") \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + "\\)";
  var prompt = "On entre toute l'expression dans une calculatrice en une seule saisie : " + expr + " Quelle valeur la calculatrice affiche-t-elle, arrondie à 2 décimales ?";
  var steps = "\\[ \\begin{aligned} " + fmtD(P.a) + " + (" + fmtD(P.b) + " + " + fmtD(P.c) + ") \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + " &= " + fmtD(P.a) + " + " + fmtD(P.S) + " \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.a) + " + " + fmtD(P.Q, 4) + " \\times " + P.e + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.a) + " + " + fmtD(P.Q * P.e, 4) + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.V, 4) + " \\end{aligned} \\]";
  var solution = "La calculatrice suit la priorité des opérations, les parenthèses d'abord, et garde la pleine précision jusqu'à la fin : " + steps + " Arrondie à 2 décimales, la valeur affichée est <b>" + fmtDF(ans, 2) + "</b>.";
  return mcq(prompt,
    { t: fmtDF(ans, 2), fb: "Exact. La calculatrice suit la priorité des opérations et arrondit seulement à la fin." },
    [
      { t: fmtDF(u1round(P.EL, 2), 2), fb: "C'est le résultat si on entre les nombres strictement de gauche à droite en ignorant les parenthèses." },
      { t: fmtDF(u1round(P.ED, 2), 2), fb: "Cela enlève les parenthèses autour de la somme, donc seul le dernier nombre de la somme est divisé." },
      { t: fmtDF(u1round(P.EM, 2), 2), fb: "Cela arrondit le quotient à 1 décimale avant de multiplier, au lieu d'arrondir seulement la réponse finale." }
    ],
    solution, { mode: "calculatrice-arrondi", a: P.a, b: P.b, c: P.c, d: P.d, e: P.e, f: P.f });
}, ["Une calculatrice suit la priorité des opérations quand on entre toute l'expression en une seule saisie.", "Calcule d'abord la somme entre parenthèses, et garde la pleine précision jusqu'à l'arrondi final."]);

