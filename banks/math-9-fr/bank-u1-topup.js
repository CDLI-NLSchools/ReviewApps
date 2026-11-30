// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-ooo-brackets-mc=2
// CRMARKS: u1-ooo-calc-display=2
// CRMARKS: u1-ooo-error-value=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-ooo-brackets-mc=a
// BIMODAL: u1-ooo-calc-display=a
// BIMODAL: u1-ooo-error-value=a
// Math 9 (French) Unit 1 top-up question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 1617 to 1808).
/* Top-up tranche (November 7, 2026): Unit 1 additions from tranche1/unit1-topup.js */
// Unit 1 top-up: Rational Numbers (Math 9, NL). Entries only; uses the u1
// helpers (u1gcd, u1red, u1frac, u1round) already defined in unit1.js.

// T1. L2, 6.2: nested brackets mixing a fraction and decimals, no calculator, MC.
E("u1-ooo-brackets-mc", 1, ["6.2"], 2, "gen", function () {
  var fracPool = [
    { n: 1, d: 2, v: 0.5 }, { n: 3, d: 4, v: 0.75 }, { n: 1, d: 4, v: 0.25 },
    { n: 2, d: 5, v: 0.4 }, { n: 3, d: 5, v: 0.6 }, { n: 4, d: 5, v: 0.8 },
    { n: 1, d: 5, v: 0.2 }, { n: 3, d: 10, v: 0.3 }, { n: 7, d: 10, v: 0.7 },
    { n: 9, d: 10, v: 0.9 }, { n: 5, d: 4, v: 1.25 }, { n: 3, d: 2, v: 1.5 }
  ];
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var fr = pick(fracPool);
    var c = ri(2, 40) / 4;
    var S = fr.v + c;
    var D = ri(3, 30) / 2;
    var a = D + S;
    var d = pick([2, 3, 4, 5, 6]);
    var e = pick([2, 3, 4, 5]);
    var f = ri(5, 95) / 10;
    var g = pick([2, 5, 10]);
    var q1 = D / d, q2 = f / g;
    if (Math.abs(q1 - u1round(q1, 2)) > 1e-9) continue;
    if (Math.abs(q2 - u1round(q2, 2)) > 1e-9) continue;
    var V = q1 * e + q2;
    var E1 = D / (d * e) + q2;
    var E2 = (a - fr.v + c) / d * e + q2;
    var E3 = (q1 * e + f) / g;
    var E4 = (a + S) / d * e + q2;
    var keys = [V, E1, E2, E3, E4].map(function (x) { return fmtD(u1round(x, 2)); });
    if (new Set(keys).size < 5) continue;
    P = { fn: fr.n, fd: fr.d, fv: fr.v, c: c, S: S, D: D, a: a, d: d, e: e, f: f, g: g, q1: q1, q2: q2, V: V, E1: E1, E2: E2, E3: E3, E4: E4 };
  }
  if (!P) {
    P = { fn: 3, fd: 4, fv: 0.75, c: 2.25, S: 3, D: 6, a: 9, d: 3, e: 2, f: 4.5, g: 5, q1: 2, q2: 0.9, V: 4.9, E1: 1.9, E2: 7.9, E3: 1.7, E4: 8.9 };
  }
  var expr = "\\((" + fmtD(P.a) + " - (" + FR(P.fn, P.fd) + " + " + fmtD(P.c) + ")) \\div " + P.d + " \\times " + P.e + " + " + fmtD(P.f) + " \\div " + P.g + "\\)";
  var prompt = "Calcule : " + expr;
  var steps = "\\[ \\begin{aligned} (" + fmtD(P.a) + " - (" + FR(P.fn, P.fd) + " + " + fmtD(P.c) + ")) \\div " + P.d + " \\times " + P.e + " + " + fmtD(P.f) + " \\div " + P.g + " &= (" + fmtD(P.a) + " - " + fmtD(P.S) + ") \\div " + P.d + " \\times " + P.e + " + " + fmtD(P.f) + " \\div " + P.g + " \\\\ &= " + fmtD(P.D) + " \\div " + P.d + " \\times " + P.e + " + " + fmtD(P.q2) + " \\\\ &= " + fmtD(P.q1) + " \\times " + P.e + " + " + fmtD(P.q2) + " \\\\ &= " + fmtD(P.q1 * P.e) + " + " + fmtD(P.q2) + " \\\\ &= " + fmtD(P.V) + " \\end{aligned} \\]";
  var solution = "Fais d'abord les parenthèses intérieures, puis les divisions et les multiplications de gauche à droite, puis l'addition : " + steps + " La valeur est donc <b>" + fmtD(P.V) + "</b>.";
  var errs = [
    { t: fmtD(u1round(P.E1, 2)), fb: "Cela multiplie " + P.d + " by " + P.e + " avant de diviser, mais les divisions et les multiplications se font de gauche à droite, et ici la division vient en premier." },
    { t: fmtD(u1round(P.E2, 2)), fb: "Cela commence la parenthèse extérieure avant de finir les parenthèses intérieures, donc la soustraction utilise un mauvais montant." },
    { t: fmtD(u1round(P.E3, 2)), fb: "Cela additionne " + fmtD(P.f) + " avant la division finale, mais la division se fait avant l'addition." },
    { t: fmtD(u1round(P.E4, 2)), fb: "Cela additionne le montant des parenthèses à " + fmtD(P.a) + " au lieu de le soustraire : c'est une erreur de signe." }
  ];
  var selDs = fmtPairDsD(fmtD(P.V), shuffle(errs).slice(0, 3).map(function (e) { return { v: parseFloat(String(e.t).replace(/[\s\u00A0]/g, "").replace(",", ".")), fb: e.fb }; }));
  return mcq(prompt,
    { t: fmtD(P.V), fb: "Exact. On fait d'abord les parenthèses intérieures, puis les divisions et les multiplications de gauche à droite." },
    selDs,
    solution, { mode: "ooo-brackets", a: P.a, c: P.c, d: P.d, e: P.e, f: P.f, g: P.g });
}, ["Fais d'abord les parenthèses les plus intérieures, puis fais les divisions et les multiplications de gauche à droite.", "Additionne d'abord la fraction et le nombre décimal dans les parenthèses intérieures."]);

// T2. L2, 6.3: one calculator entry, ask for the displayed rounded value, MC.
E("u1-ooo-calc-display", 1, ["6.3"], 1, "gen", function () {
  var names = ["Alex", "Jamie", "Robin", "Casey", "Taylor", "Jordan"];
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var nm = pick(names);
    var a = ri(15, 95) / 10;
    var b = ri(5, 60) / 10;
    var c = ri(5, 95) / 10;
    var d = pick([2, 4, 5, 8]);
    var e = ri(2, 9);
    var f = ri(5, 60) / 10;
    var places = pick([1, 2]);
    var S = b + c;
    var Q = S / d;
    var V = a + Q * e - f;
    if (V <= 0.5) continue;
    var EL = ((a + b + c) / d) * e - f;
    var ED = a + b + (c / d) * e - f;
    var EM = a + u1round(Q, places === 2 ? 1 : 0) * e - f;
    var keys = [V, EL, ED, EM].map(function (x) { return fmtDF(u1round(x, places), places); });
    if (new Set(keys).size < 4) continue;
    P = { nm: nm, a: a, b: b, c: c, d: d, e: e, f: f, places: places, S: S, Q: Q, V: V, EL: EL, ED: ED, EM: EM };
  }
  if (!P) {
    P = { nm: "Alex", a: 2.5, b: 1.5, c: 4.7, d: 4, e: 3, f: 1.2, places: 2, S: 6.2, Q: 1.55, V: 5.95, EL: 5.325, ED: 6.325, EM: 6.1 };
  }
  var ans = u1round(P.V, P.places);
  var expr = "\\(" + fmtD(P.a) + " + (" + fmtD(P.b) + " + " + fmtD(P.c) + ") \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + "\\)";
  var prompt = P.nm + " entre toute l'expression dans une calculatrice en une seule saisie : " + expr + " Quelle valeur la calculatrice affiche-t-elle, arrondie à " + P.places + " décimale" + (P.places > 1 ? "s" : "") + "?";
  var steps = "\\[ \\begin{aligned} " + fmtD(P.a) + " + (" + fmtD(P.b) + " + " + fmtD(P.c) + ") \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + " &= " + fmtD(P.a) + " + " + fmtD(P.S) + " \\div " + P.d + " \\times " + P.e + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.a) + " + " + fmtD(P.Q, 4) + " \\times " + P.e + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.a) + " + " + fmtD(P.Q * P.e, 4) + " - " + fmtD(P.f) + " \\\\ &= " + fmtD(P.V, 4) + " \\end{aligned} \\]";
  var solution = "La calculatrice suit la priorité des opérations, les parenthèses d'abord, et garde la pleine précision jusqu'à la fin : " + steps + " Arrondie à " + P.places + " décimale" + (P.places > 1 ? "s" : "") + ", la calculatrice affiche <b>" + fmtDF(ans, P.places) + "</b>.";
  return mcq(prompt,
    { t: fmtDF(ans, P.places), fb: "Exact. La calculatrice suit la priorité des opérations et arrondit seulement à la fin." },
    [
      { t: fmtDF(u1round(P.EL, P.places), P.places), fb: "C'est le résultat si on entre les nombres strictement de gauche à droite en ignorant les parenthèses." },
      { t: fmtDF(u1round(P.ED, P.places), P.places), fb: "Cela enlève les parenthèses autour de la somme, donc seul " + fmtD(P.c) + " est divisé par " + P.d + " au lieu de toute la somme." },
      { t: fmtDF(u1round(P.EM, P.places), P.places), fb: "Cela arrondit le quotient à " + (P.places === 2 ? "1 décimale" : "l'entier le plus proche") + " avant de multiplier, au lieu d'arrondir seulement la réponse finale." }
    ],
    solution, { mode: "ooo-calc-display", a: P.a, b: P.b, c: P.c, d: P.d, e: P.e, f: P.f, places: P.places });
}, ["Une calculatrice suit la priorité des opérations quand on entre toute l'expression en une seule saisie.", "Calcule d'abord la somme entre parenthèses, et garde la pleine précision jusqu'à l'arrondi final."]);

// T3. L2, 6.4: worked solution with one error, ask for the correct final value, MC.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Error framing without error identification: the shown work is flawed, but the student is asked only for the correct value, never to identify the error; as delivered the item is the taught order of operations routine (error-framing principle, November 26, 2026).
// LEVELBASIS: u1-ooo-error-value=evaluate the expression by the taught order of operations; the shown error is not the question (6.4)
E("u1-ooo-error-value", 1, ["6.4"], 2, "gen", function () {
  var scen = ri(0, 3);
  var R = null;
  for (var tries = 0; tries < 500 && !R; tries++) {
    var exprM, worked, solSteps, correctVal, wrongVal, e1Val, e2Val, e1fb, e2fb, errText, tag;
    if (scen === 0) {
      var a0 = ri(2, 15), b0 = ri(2, 12), c0 = ri(3, 9), d0 = ri(1, 12);
      var S0 = a0 + b0;
      correctVal = a0 + b0 * c0 - d0;
      wrongVal = S0 * c0 - d0;
      e1Val = a0 + b0 * (c0 - d0);
      e2Val = a0 + b0 * c0 + d0;
      exprM = a0 + " + " + b0 + " \\times " + c0 + " - " + d0;
      worked = exprM + " &= " + S0 + " \\times " + c0 + " - " + d0 + " \\\\ &= " + (S0 * c0) + " - " + d0 + " \\\\ &= " + wrongVal;
      solSteps = exprM + " &= " + a0 + " + " + (b0 * c0) + " - " + d0 + " \\\\ &= " + correctVal;
      errText = "L'élève a additionné avant de multiplier à la première étape, mais la multiplication se fait avant l'addition.";
      e1fb = "Cela regroupe la soustraction avec la multiplication, ce qui change la priorité des opérations.";
      e2fb = "Cela additionne le dernier nombre au lieu de le soustraire.";
      tag = "errval-add-first";
    } else if (scen === 1) {
      var a1 = ri(2, 9), b1 = ri(2, 12), c1 = ri(1, 12), d1 = pick([2, 3, 4, 5, 6]);
      var S1 = b1 + c1;
      if ((a1 * S1) % d1 !== 0) continue;
      correctVal = a1 * S1 / d1;
      wrongVal = (a1 * b1 + c1) / d1;
      e1Val = a1 * b1 + c1 / d1;
      e2Val = a1 * S1 * d1;
      exprM = a1 + " \\times (" + b1 + " + " + c1 + ") \\div " + d1;
      worked = exprM + " &= (" + (a1 * b1) + " + " + c1 + ") \\div " + d1 + " \\\\ &= " + fmtD(wrongVal);
      solSteps = exprM + " &= " + a1 + " \\times " + S1 + " \\div " + d1 + " \\\\ &= " + correctVal;
      errText = "L'élève a multiplié avant de calculer les parenthèses, mais les parenthèses se font en premier.";
      e1fb = "Cela enlève complètement les parenthèses, donc seul " + c1 + " est divisé par " + d1 + ".";
      e2fb = "Cela multiplie par " + d1 + " à la fin au lieu de diviser par ce nombre.";
      tag = "errval-mult-first";
    } else if (scen === 2) {
      var dv = pick([2, 3, 4, 5]);
      var b2 = dv * ri(1, 6);
      var a2 = b2 + dv * ri(1, 6);
      var d2 = ri(2, 9), e2 = ri(2, 9);
      correctVal = a2 - b2 / dv + d2 * e2;
      wrongVal = (a2 - b2) / dv + d2 * e2;
      e1Val = a2 - b2 / dv - d2 * e2;
      e2Val = ((a2 - b2) / dv + d2) * e2;
      exprM = a2 + " - " + b2 + " \\div " + dv + " + " + d2 + " \\times " + e2;
      worked = exprM + " &= (" + (a2 - b2) + ") \\div " + dv + " + " + d2 + " \\times " + e2 + " \\\\ &= " + ((a2 - b2) / dv) + " + " + (d2 * e2) + " \\\\ &= " + wrongVal;
      solSteps = exprM + " &= " + a2 + " - " + (b2 / dv) + " + " + (d2 * e2) + " \\\\ &= " + correctVal;
      errText = "L'élève a soustrait avant de diviser, mais la division se fait avant la soustraction.";
      e1fb = "Cela soustrait aussi le produit, mais l'expression l'additionne.";
      e2fb = "Cela calcule strictement de gauche à droite et multiplie à la fin, au lieu de multiplier avant d'additionner.";
      tag = "errval-sub-first";
    } else {
      var a3 = ri(15, 40) / 2, b3 = ri(1, 10), c3 = ri(1, 10), d3 = ri(2, 9);
      var S3 = b3 + c3;
      if (a3 <= S3) continue;
      correctVal = (a3 - S3) * d3;
      wrongVal = (a3 - b3 + c3) * d3;
      e1Val = a3 - S3 * d3;
      e2Val = (a3 - S3) + d3;
      exprM = "(" + fmtD(a3) + " - (" + b3 + " + " + c3 + ")) \\times " + d3;
      worked = exprM + " &= (" + fmtD(a3 - b3) + " + " + c3 + ") \\times " + d3 + " \\\\ &= " + fmtD(a3 - b3 + c3) + " \\times " + d3 + " \\\\ &= " + fmtD(wrongVal);
      solSteps = exprM + " &= (" + fmtD(a3) + " - " + S3 + ") \\times " + d3 + " \\\\ &= " + fmtD(a3 - S3) + " \\times " + d3 + " \\\\ &= " + fmtD(correctVal);
      errText = "L'élève a commencé la parenthèse extérieure avant de finir les parenthèses intérieures, mais les parenthèses les plus intérieures se font en premier.";
      e1fb = "Cela enlève les parenthèses extérieures et multiplie la somme intérieure avant de soustraire.";
      e2fb = "Cela additionne le dernier nombre au lieu de multiplier par ce nombre.";
      tag = "errval-outer-first";
    }
    var keys = [correctVal, wrongVal, e1Val, e2Val].map(function (x) { return fmtD(u1round(x, 2)); });
    if (new Set(keys).size < 4) continue;
    R = { exprM: exprM, worked: worked, solSteps: solSteps, correctVal: correctVal, wrongVal: wrongVal, e1Val: e1Val, e2Val: e2Val, e1fb: e1fb, e2fb: e2fb, errText: errText, tag: tag };
  }
  if (!R) {
    R = {
      exprM: "4 + 3 \\times 5 - 2",
      worked: "4 + 3 \\times 5 - 2 &= 7 \\times 5 - 2 \\\\ &= 35 - 2 \\\\ &= 33",
      solSteps: "4 + 3 \\times 5 - 2 &= 4 + 15 - 2 \\\\ &= 17",
      correctVal: 17, wrongVal: 33, e1Val: 13, e2Val: 21,
      e1fb: "Cela regroupe la soustraction avec la multiplication, ce qui change la priorité des opérations.",
      e2fb: "Cela additionne le dernier nombre au lieu de le soustraire.",
      errText: "L'élève a additionné avant de multiplier à la première étape, mais la multiplication se fait avant l'addition.",
      tag: "errval-add-first"
    };
  }
  var prompt = "Le travail d'un élève pour une expression est montré ci-dessous. \\[ \\begin{aligned} " + R.worked + " \\end{aligned} \\] Quelle est la bonne valeur de l'expression ?";
  var solution = R.errText + " Fait correctement : \\[ \\begin{aligned} " + R.solSteps + " \\end{aligned} \\] La bonne valeur est donc <b>" + fmtD(R.correctVal) + "</b>.";
  return mcq(prompt,
    { t: fmtD(R.correctVal), fb: "Exact. Refait dans le bon ordre, l'expression donne cette valeur." },
    [
      { t: fmtD(u1round(R.wrongVal, 2)), fb: "C'est la valeur dans le travail de l'élève, qui contient l'erreur de priorité des opérations." },
      { t: fmtD(u1round(R.e1Val, 2)), fb: R.e1fb },
      { t: fmtD(u1round(R.e2Val, 2)), fb: R.e2fb }
    ],
    solution, { mode: R.tag, scen: scen });
}, ["Compare les étapes de l'élève avec la priorité des opérations pour repérer où l'ordre est faux.", "Refais l'expression toi-même : les parenthèses d'abord, puis les multiplications et les divisions, puis les additions et les soustractions."]);

