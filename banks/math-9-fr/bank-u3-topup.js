// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-repeated-product-form=2
// CRMARKS: u3-power-from-product=2
// CRMARKS: u3-evaluate-power-neg=2
// CRMARKS: u3-power-model-var=2
// CRMARKS: u3-zero-pattern=2
// CRMARKS: u3-paren-powers-set=2
// CRMARKS: u3-error-two-laws=3
// Level 2 lane build, December 3, 2026 (Unit 3 deepening: one new
// Level 2 entry for each Unit 3 code that had no Level 2 carrier).
// CRMARKS: u3-cube-volume-face=2
// CRMARKS: u3-expansion-value=2
// CRMARKS: u3-repeated-to-value=2
// CRMARKS: u3-pattern-then-sum=2
// CRMARKS: u3-evaluate-two-bases=3
// CRMARKS: u3-test-the-claim=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-repeated-product-form=a
// BIMODAL: u3-power-from-product=a
// BIMODAL: u3-evaluate-power-neg=a
// BIMODAL: u3-power-model-var=b
// BIMODAL: u3-zero-pattern=a
// BIMODAL: u3-paren-powers-set=a
// BIMODAL: u3-error-two-laws=a
// Level 2 lane build, December 3, 2026: bimodal classes for the same
// six entries (u3-evaluate-two-bases is numeric response and carries
// CR marks only, like u3-two-laws-evaluate).
// BIMODAL: u3-cube-volume-face=b
// BIMODAL: u3-expansion-value=b
// BIMODAL: u3-repeated-to-value=b
// BIMODAL: u3-pattern-then-sum=a
// BIMODAL: u3-test-the-claim=b
// December 16, 2026 (Edit H): u3-evaluate-two-bases converted from
// numeric response to multiple choice and registered class a bimodal
// the same day, so its CR marks now ride on the twin.
// BIMODAL: u3-evaluate-two-bases=a
// Bimodal completion, December 16, 2026 (French mirror): the Unit 3
// bimodal identification is completed in this file by registering
// u3-laws-mixed-eval and u3-two-laws-context, both converted from
// numeric response December 16, 2026 in the flaw sweep's French
// mirror pass and not covered by the November 20 classification.
// CRMARKS: u3-laws-mixed-eval=3
// CRMARKS: u3-two-laws-context=2
// BIMODAL: u3-laws-mixed-eval=a
// BIMODAL: u3-two-laws-context=a
// Bimodal completion follow-up, December 16, 2026 (G4, under
// Jason's standing mirror rule): the split entries are now
// implemented in this bank (u3-repeated-product-form and
// u3-power-from-product deal only their strippable stems, and new
// -choice entries carry the two choice-referencing stems), the
// u3-repeated-product-form registration above moves from class b
// to class a to match the English end state, and the two entries
// authored December 16, 2026 in English (u3-zero-exponent-arises,
// u3-error-like-powers) are mirrored below and registered from
// birth.
// CRMARKS: u3-zero-exponent-arises=3
// CRMARKS: u3-error-like-powers=3
// BIMODAL: u3-zero-exponent-arises=a
// BIMODAL: u3-error-like-powers=b
// French port, December 16, 2026 (G3, Jason's commission):
// u3-combined-laws-evaluate, the one Unit 3 entry the English bank
// carried and this bank lacked, is ported below beside the other
// combined-laws entries and registered identically to the English.
// CRMARKS: u3-combined-laws-evaluate=3
// BIMODAL: u3-combined-laws-evaluate=a
// Math 9 (French) Unit 3 top-up question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 1991 to 2471).
/* Top-up tranche (November 7, 2026): Unit 3 additions from tranche1/unit3-topup.js */
// Unit 3 top-up: Powers and Exponent Laws (new shapes only)

function u3tMult(factor, count) {
  var parts = [];
  for (var i = 0; i < count; i++) parts.push(factor);
  return "\\(" + parts.join("\\times ") + "\\)";
}
function u3tGcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u3tRed(n, d) { var g = u3tGcd(n, d); return [n / g, d / g]; }
function u3tFracOpt(n, d) {
  var r = u3tRed(n, d); n = r[0]; d = r[1];
  if (d === 1) return fmtD(n);
  if (n < 0) return "\\(-\\frac{" + (-n) + "}{" + d + "}\\)";
  return "\\(\\frac{" + n + "}{" + d + "}\\)";
}
function u3tFracInner(n, d) { return "\\frac{" + n + "}{" + d + "}"; }
var u3tFracs = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7], [3, 7], [1, 8], [3, 8]];
var u3tFracsSmall = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5]];

// Division, 16 décembre 2026 (miroir français de la division
// anglaise, décision sur les résidus de la classification du
// 20 novembre 2026) : des trois énoncés de cette question, seul
// l'énoncé « Comment écrit-on... » peut être dépouillé de ses
// choix, donc cette question ne donne plus que cet énoncé et est
// enregistrée bimodale de classe a (voir le manifeste en en-tête).
// Les deux énoncés qui renvoient aux choix passent à
// u3-repeated-product-form-choice, juste en dessous, qui n'a aucun
// enregistrement bimodal.
E("u3-repeated-product-form", 3, ["3.6"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, powerInner, altFactor, altFb;
  var e = ri(2, 4);
  if (mode === "neg") {
    var b = ri(2, 9);
    factor = "(-" + b + ")";
    powerInner = "(-" + b + ")^{" + e + "}";
    altFactor = "(" + b + ")";
    altFb = "Cela enlève le signe négatif de chaque facteur. La base est négative.";
  } else if (mode === "frac") {
    var f = pick(u3tFracs);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    powerInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f[1], f[0]) + ")";
    altFb = "Cela échange le numérateur et le dénominateur de la base.";
  } else {
    var f2 = pick(u3tFracsSmall);
    e = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    powerInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f2[0], f2[1]) + ")";
    altFb = "Cela enlève le signe négatif de chaque facteur. La base est négative.";
  }
  var correct = u3tMult(factor, e);
  var pool = [
    { t: u3tMult(factor, e + 1), fb: "Cela utilise un facteur de trop. Compte l'exposant." },
    { t: u3tMult(factor, e - 1), fb: "Cela utilise un facteur de moins. Compte l'exposant." },
    { t: u3tMult(altFactor, e), fb: altFb },
    { t: "\\(" + factor + "\\times " + e + "\\)", fb: "Cela multiplie la base par l'exposant une seule fois. Une puissance répète la base comme facteur." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) { if (!seen[pool[i].t]) { seen[pool[i].t] = 1; ds.push(pool[i]); } }
  var stem = "Comment écrit-on \\(" + powerInner + "\\) comme multiplication répétée ?";
  return mcq(stem,
    { t: correct, fb: "Exact. Toute la base, signe compris, se répète autant de fois que l'exposant l'indique." }, ds,
    "La base est \\(" + factor + "\\) et l'exposant est \\(" + e + "\\), donc écris la base comme facteur \\(" + e + "\\) fois : \\[ \\begin{aligned} " + powerInner + " &= " + correct.replace("\\(", "").replace("\\)", "") + " \\end{aligned} \\] Donc la multiplication répétée est <b>" + correct + "</b>.",
    { mode: "topup-repeated-" + mode, e: e });
}, ["L'exposant te dit combien de fois toute la base apparaît comme facteur.", "Écris la base exactement comme elle apparaît, parenthèses et signe compris, puis répète-la."]);

// La moitié qui renvoie aux choix de la division du
// 16 décembre 2026 de u3-repeated-product-form (décision sur les
// résidus de la classification du 20 novembre 2026) : le même
// générateur, qui ne donne que les deux énoncés qui renvoient aux
// choix. Aucun enregistrement bimodal.
E("u3-repeated-product-form-choice", 3, ["3.6"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, powerInner, altFactor, altFb;
  var e = ri(2, 4);
  if (mode === "neg") {
    var b = ri(2, 9);
    factor = "(-" + b + ")";
    powerInner = "(-" + b + ")^{" + e + "}";
    altFactor = "(" + b + ")";
    altFb = "Cela enlève le signe négatif de chaque facteur. La base est négative.";
  } else if (mode === "frac") {
    var f = pick(u3tFracs);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    powerInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f[1], f[0]) + ")";
    altFb = "Cela échange le numérateur et le dénominateur de la base.";
  } else {
    var f2 = pick(u3tFracsSmall);
    e = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    powerInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f2[0], f2[1]) + ")";
    altFb = "Cela enlève le signe négatif de chaque facteur. La base est négative.";
  }
  var correct = u3tMult(factor, e);
  var pool = [
    { t: u3tMult(factor, e + 1), fb: "Cela utilise un facteur de trop. Compte l'exposant." },
    { t: u3tMult(factor, e - 1), fb: "Cela utilise un facteur de moins. Compte l'exposant." },
    { t: u3tMult(altFactor, e), fb: altFb },
    { t: "\\(" + factor + "\\times " + e + "\\)", fb: "Cela multiplie la base par l'exposant une seule fois. Une puissance répète la base comme facteur." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) { if (!seen[pool[i].t]) { seen[pool[i].t] = 1; ds.push(pool[i]); } }
  var stem = pick([
    "Quelle multiplication répétée est égale à \\(" + powerInner + "\\)?",
    "Exprime \\(" + powerInner + "\\) comme multiplication répétée. Quel choix le montre ?"
  ]);
  return mcq(stem,
    { t: correct, fb: "Exact. Toute la base, signe compris, se répète autant de fois que l'exposant l'indique." }, ds,
    "La base est \\(" + factor + "\\) et l'exposant est \\(" + e + "\\), donc écris la base comme facteur \\(" + e + "\\) fois : \\[ \\begin{aligned} " + powerInner + " &= " + correct.replace("\\(", "").replace("\\)", "") + " \\end{aligned} \\] Donc la multiplication répétée est <b>" + correct + "</b>.",
    { mode: "topup-repeated-choice-" + mode, e: e });
}, ["L'exposant te dit combien de fois toute la base apparaît comme facteur.", "Écris la base exactement comme elle apparaît, parenthèses et signe compris, puis répète-la."]);

// Division, 16 décembre 2026 (miroir français de la division
// anglaise, décision sur les résidus de la classification du
// 20 novembre 2026) : des trois énoncés de cette question, seul
// l'énoncé « Comment écrit-on... » peut être dépouillé de ses
// choix, donc cette question ne donne plus que cet énoncé et est
// enregistrée bimodale de classe a (voir le manifeste en en-tête).
// Les deux énoncés qui renvoient aux choix passent à
// u3-power-from-product-choice, juste en dessous de sa question,
// qui n'a aucun enregistrement bimodal.
E("u3-power-from-product", 3, ["3.7"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, correctInner, ds;
  if (mode === "neg") {
    var b = ri(2, 9), c = ri(2, 5);
    while (b === c) { b = ri(2, 9); }
    factor = "(-" + b + ")";
    correctInner = "(-" + b + ")^{" + c + "}";
    ds = [
      { t: "\\((-" + c + ")^{" + b + "}\\)", fb: "Cela échange la valeur de la base et le nombre de facteurs." },
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "Cela enlève le signe négatif de la base." },
      { t: "\\((-" + b + ")^{" + (c + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." }
    ];
  } else if (mode === "frac") {
    var f = pick(u3tFracs), c2 = ri(2, 4);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    correctInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + c2 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f[1], f[0]) + ")^{" + c2 + "}\\)", fb: "Cela échange le numérateur et le dénominateur de la base." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 - 1) + "}\\)", fb: "Cela soustrait un de l'exposant. Compte les facteurs montrés." }
    ];
    var cc = c2;
  } else {
    var f2 = pick(u3tFracsSmall), c3 = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    correctInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}\\)", fb: "Cela enlève le signe négatif de la base." },
      { t: "\\((-" + u3tFracInner(f2[0], f2[1]) + ")^{" + (c3 + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { t: "\\((-" + u3tFracInner(f2[1], f2[0]) + ")^{" + c3 + "}\\)", fb: "Cela échange le numérateur et le dénominateur de la base." }
    ];
    var cc2 = c3;
  }
  var count = (mode === "neg") ? c : (mode === "frac" ? cc : cc2);
  var shown = u3tMult(factor, count);
  var stem = "Comment écrit-on " + shown + " comme une seule puissance ?";
  return mcq(stem,
    { t: "\\(" + correctInner + "\\)", fb: "Exact. Le facteur répété est la base et le nombre de facteurs est l'exposant." }, ds,
    "Il y a \\(" + count + "\\) facteurs, et chaque facteur est \\(" + factor + "\\), donc la puissance est \\(" + correctInner + "\\). \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + correctInner + " \\end{aligned} \\] Donc la puissance unique est <b>\\(" + correctInner + "\\)</b>.",
    { mode: "topup-from-product-" + mode, count: count });
}, ["Compte d'abord les facteurs. Ce nombre devient l'exposant.", "Écris le facteur répété exactement comme base, signe compris, puis utilise ton nombre comme exposant."]);

// La moitié qui renvoie aux choix de la division du
// 16 décembre 2026 de u3-power-from-product (décision sur les
// résidus de la classification du 20 novembre 2026) : le même
// générateur, qui ne donne que les deux énoncés qui renvoient aux
// choix. Aucun enregistrement bimodal.
E("u3-power-from-product-choice", 3, ["3.7"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, correctInner, ds;
  if (mode === "neg") {
    var b = ri(2, 9), c = ri(2, 5);
    while (b === c) { b = ri(2, 9); }
    factor = "(-" + b + ")";
    correctInner = "(-" + b + ")^{" + c + "}";
    ds = [
      { t: "\\((-" + c + ")^{" + b + "}\\)", fb: "Cela échange la valeur de la base et le nombre de facteurs." },
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "Cela enlève le signe négatif de la base." },
      { t: "\\((-" + b + ")^{" + (c + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." }
    ];
  } else if (mode === "frac") {
    var f = pick(u3tFracs), c2 = ri(2, 4);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    correctInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + c2 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f[1], f[0]) + ")^{" + c2 + "}\\)", fb: "Cela échange le numérateur et le dénominateur de la base." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 - 1) + "}\\)", fb: "Cela soustrait un de l'exposant. Compte les facteurs montrés." }
    ];
    var cc = c2;
  } else {
    var f2 = pick(u3tFracsSmall), c3 = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    correctInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}\\)", fb: "Cela enlève le signe négatif de la base." },
      { t: "\\((-" + u3tFracInner(f2[0], f2[1]) + ")^{" + (c3 + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { t: "\\((-" + u3tFracInner(f2[1], f2[0]) + ")^{" + c3 + "}\\)", fb: "Cela échange le numérateur et le dénominateur de la base." }
    ];
    var cc2 = c3;
  }
  var count = (mode === "neg") ? c : (mode === "frac" ? cc : cc2);
  var shown = u3tMult(factor, count);
  var stem = pick([
    "Quelle puissance unique est égale à " + shown + " ?",
    "Exprime " + shown + " comme une seule puissance. Quel choix le montre ?"
  ]);
  return mcq(stem,
    { t: "\\(" + correctInner + "\\)", fb: "Exact. Le facteur répété est la base et le nombre de facteurs est l'exposant." }, ds,
    "Il y a \\(" + count + "\\) facteurs, et chaque facteur est \\(" + factor + "\\), donc la puissance est \\(" + correctInner + "\\). \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + correctInner + " \\end{aligned} \\] Donc la puissance unique est <b>\\(" + correctInner + "\\)</b>.",
    { mode: "topup-from-product-choice-" + mode, count: count });
}, ["Compte d'abord les facteurs. Ce nombre devient l'exposant.", "Écris le facteur répété exactement comme base, signe compris, puis utilise ton nombre comme exposant."]);

// Porteuse de niveau 2 pour 3.9, 16 décembre 2026 (miroir
// français de la question anglaise, esquisse et décision de
// Jason) : u3-pattern-then-sum est descendue au niveau 1 le même
// jour, laissant 3.9 sans porteuse de niveau 2. L'exposant zéro
// n'est pas donné ici : il apparaît seulement à la dernière étape
// du quotient, quand la somme des exposants du numérateur
// rencontre l'exposant correspondant du dénominateur, donc la
// question ne peut pas se terminer sans réaliser 3.9. Enregistrée
// bimodale de classe a dès la naissance (manifeste en en-tête).
// LEVELBASIS: u3-zero-exponent-arises=produire a^0 à l'étape finale du quotient et l'évaluer (3.9) ; les lois du produit et du quotient portent la démarche (3.11)
E("u3-zero-exponent-arises", 3, ["3.9", "3.11"], 2, "gen", function () {
  var tuples = [];
  for (var a = 2; a <= 6; a++) for (var m = 2; m <= 9; m++) for (var n = 2; n <= 9; n++) {
    var e2 = m * n - (m + n);
    if (e2 < 2) continue;
    if (Math.pow(a, m + n) >= 100000) continue;
    if (Math.pow(a, e2) >= 100000) continue;
    tuples.push([a, m, n, e2]);
  }
  var t = pick(tuples), a = t[0], m = t[1], n = t[2], e2 = t[3];
  return mcq("Que vaut \\(\\frac{" + a + "^{" + m + "}\\times " + a + "^{" + n + "}}{" + a + "^{" + (m + n) + "}}\\) ?",
    { t: fmtD(1), fb: "Exact. Les exposants se soustraient jusqu'à zéro, et une base non nulle élevée à la puissance zéro donne 1." },
    [
      { t: fmtD(0), fb: "Un exposant de zéro ne rend pas la valeur nulle. Une base non nulle élevée à la puissance zéro donne 1." },
      { t: fmtD(a), fb: "C'est la valeur de la base à la puissance un. Les exposants se soustraient jusqu'à zéro, pas jusqu'à un." },
      { t: fmtD(Math.pow(a, e2)), fb: "Cela multiplie les exposants à l'étape du produit. Multiplier des puissances de même base additionne les exposants." }
    ],
    "(a) Écris l'expression comme une seule puissance. La loi du produit additionne les exposants au numérateur, et la loi du quotient soustrait l'exposant du dénominateur : \\[ \\begin{aligned} \\frac{" + a + "^{" + m + "}\\times " + a + "^{" + n + "}}{" + a + "^{" + (m + n) + "}} &= \\frac{" + a + "^{" + (m + n) + "}}{" + a + "^{" + (m + n) + "}} \\\\ &= " + a + "^{(" + (m + n) + ")-(" + (m + n) + ")} \\\\ &= " + a + "^{0} \\end{aligned} \\] (b) Évalue la puissance zéro : \\(" + a + "^{0} = 1\\), parce que toute base non nulle élevée à la puissance zéro donne un. Donc la valeur est <b>1</b>.",
    { mode: "topup-zero-arises", a: a, m: m, n: n });
}, ["Additionne d'abord les exposants au numérateur, puis soustrais l'exposant du dénominateur.", "Surveille ce que la soustraction laisse derrière : l'exposant lui-même est le point de cette question."]);

// Analyse d'erreur, 16 décembre 2026 (miroir français de la
// question anglaise, commande et famille d'erreurs de Jason) :
// une deuxième porteuse authentique de 3.15, construite parce que
// l'élève doit identifier l'erreur, ce qui rend un cadre d'erreur
// légitime selon le principe de Jason du 26 novembre 2026. La
// famille d'erreurs est celle de Jason : réduire une somme ou une
// différence de puissances semblables avec une loi faite pour les
// produits ou les quotients. Aucune erreur de distribution n'est
// utilisée : distribuer un monôme sur un polynôme est le résultat
// MA9.8.8, qui n'est pas enseigné à l'unité 3. Enregistrée
// bimodale de classe b dès la naissance (manifeste en en-tête).
// LEVELBASIS: u3-error-like-powers=identifier pourquoi réduire une somme ou une différence de puissances semblables avec une loi du produit ou du quotient est faux, puis évaluer chaque puissance séparément (3.15)
E("u3-error-like-powers", 3, ["3.15"], 2, "gen", function () {
  var tuples = [];
  for (var a = 2; a <= 5; a++) {
    for (var m = 3; m <= 5; m++) for (var n = 1; n < m; n++) tuples.push({ mode: "diff", a: a, m: m, n: n });
    for (var m2 = 2; m2 <= 5; m2++) for (var n2 = 1; n2 < m2; n2++) tuples.push({ mode: "sum", a: a, m: m2, n: n2 });
  }
  var t = pick(tuples), a = t.a, m = t.m, n = t.n;
  var va = Math.pow(a, m), vb = Math.pow(a, n);
  var expr, collapsed, shownVal, correctVal, keyT, keyFb, oppT, oppFb, solErr, solSteps;
  if (t.mode === "diff") {
    expr = a + "^{" + m + "}-" + a + "^{" + n + "}";
    collapsed = a + "^{" + (m - n) + "}";
    shownVal = Math.pow(a, m - n);
    correctVal = va - vb;
    keyT = "L'élève a combiné les puissances en soustrayant les exposants.";
    keyFb = "Exact. Soustraire les exposants est la loi du quotient, et la loi du quotient s'applique à un quotient de puissances. Ici, c'est une différence de puissances, donc aucune loi des exposants ne la combine.";
    oppT = "L'élève aurait dû additionner les exposants à la place.";
    oppFb = "Additionner les exposants est la loi du produit, qui s'applique à un produit de puissances. Une différence de puissances ne peut pas se combiner en une seule puissance du tout ; chaque puissance s'évalue séparément.";
    solErr = "l'élève a soustrait les exposants pour combiner les puissances. Soustraire les exposants est la loi du quotient, et les lois des exposants s'appliquent aux produits et aux quotients de puissances, pas à une différence de puissances. Une différence de puissances ne peut pas s'écrire comme une seule puissance.";
    solSteps = expr + " &= " + fmtD(va) + "-" + fmtD(vb) + " \\\\ &= " + fmtD(correctVal);
  } else {
    expr = a + "^{" + m + "}+" + a + "^{" + n + "}";
    collapsed = a + "^{" + (m + n) + "}";
    shownVal = Math.pow(a, m + n);
    correctVal = va + vb;
    keyT = "L'élève a combiné les puissances en additionnant les exposants.";
    keyFb = "Exact. Additionner les exposants est la loi du produit, et la loi du produit s'applique à un produit de puissances. Ici, c'est une somme de puissances, donc aucune loi des exposants ne la combine.";
    oppT = "L'élève aurait dû soustraire les exposants à la place.";
    oppFb = "Soustraire les exposants est la loi du quotient, qui s'applique à un quotient de puissances. Une somme de puissances ne peut pas se combiner en une seule puissance du tout ; chaque puissance s'évalue séparément.";
    solErr = "l'élève a additionné les exposants pour combiner les puissances. Additionner les exposants est la loi du produit, et les lois des exposants s'appliquent aux produits et aux quotients de puissances, pas à une somme de puissances. Une somme de puissances ne peut pas s'écrire comme une seule puissance.";
    solSteps = expr + " &= " + fmtD(va) + "+" + fmtD(vb) + " \\\\ &= " + fmtD(correctVal);
  }
  var prompt = "Un élève simplifie \\(" + expr + "\\).<br>Travail de l'élève : \\(" + expr + " = " + collapsed + " = " + fmtD(shownVal) + "\\)<br>Quelle erreur l'élève a-t-il faite ? Indique l'erreur et donne la simplification correcte.";
  return mcq(prompt,
    { t: keyT, fb: keyFb },
    [
      { t: "L'élève a mal évalué l'une des puissances.", fb: "Chaque valeur dans le travail montré est exacte : \\(" + collapsed + "\\) vaut bien " + fmtD(shownVal) + ". L'erreur est l'étape qui a produit cette puissance, pas une évaluation." },
      { t: oppT, fb: oppFb },
      { t: "Il n'y a aucune erreur ; la simplification est correcte.", fb: "Il y a une erreur. Évaluer chaque puissance séparément donne \\(" + expr + " = " + fmtD(correctVal) + "\\), pas " + fmtD(shownVal) + "." }
    ],
    "(a) L'erreur : " + solErr + " (b) La simplification correcte : évalue chaque puissance séparément, puis " + (t.mode === "diff" ? "soustrais" : "additionne") + " : \\[ \\begin{aligned} " + solSteps + " \\end{aligned} \\] Donc la valeur correcte est <b>" + fmtD(correctVal) + "</b>.",
    { mode: "topup-error-like-" + t.mode, a: a, m: m, n: n });
}, ["Regarde l'opération entre les deux puissances. Les lois des exposants travaillent sur les produits et les quotients de puissances.", "Évalue d'abord chaque puissance séparément, puis combine les deux valeurs."]);

E("u3-evaluate-power-neg", 3, ["3.10"], 1, "gen", function () {
  var mode = pick(["neg", "neg", "one", "negone"]); /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var stemVerb = pick(["Calcule", "Que vaut", "Trouve la valeur de"]);
  if (mode === "frac") {
    var f = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [2, 5], [3, 5], [1, 5], [5, 6], [3, 8]]);
    var e = ri(2, 3);
    var vn = Math.pow(f[0], e), vd = Math.pow(f[1], e);
    var correct = u3tFracOpt(vn, vd);
    var poolF = [
      { n: -vn, d: vd, fb: "Cela a le mauvais signe. La base est positive, donc la valeur est positive." },
      { n: Math.pow(f[0], e), d: f[1], fb: "Cela élève seulement le numérateur de la fraction à la puissance. Le dénominateur est élevé aussi." },
      { n: f[0], d: Math.pow(f[1], e), fb: "Cela élève seulement le dénominateur de la fraction à la puissance. Le numérateur est élevé aussi." },
      { n: f[0] * e, d: f[1], fb: "Cela multiplie la base par l'exposant. Une puissance répète la base comme facteur." },
      { n: vd, d: vn, fb: "Cela retourne la fraction. Garde le numérateur et le dénominateur en place." }
    ];
    var dsF = [], seenF = {}; seenF[u3tRed(vn, vd).join("/")] = 1;
    for (var i = 0; i < poolF.length && dsF.length < 3; i++) {
      var key = u3tRed(poolF[i].n, poolF[i].d).join("/");
      if (!seenF[key]) { seenF[key] = 1; dsF.push({ t: u3tFracOpt(poolF[i].n, poolF[i].d), fb: poolF[i].fb }); }
    }
    var shownF = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    return mcq(stemVerb + " \\(" + shownF + "\\).",
      { t: correct, fb: "Exact. Le numérateur et le dénominateur de la fraction sont tous les deux élevés à la puissance." }, dsF,
      "Élève le numérateur et le dénominateur séparément : \\[ \\begin{aligned} " + shownF + " &= \\frac{" + f[0] + "^{" + e + "}}{" + f[1] + "^{" + e + "}} \\\\ &= \\frac{" + vn + "}{" + vd + "} \\end{aligned} \\] Donc la valeur est <b>" + correct + "</b>.",
      { mode: "topup-eval-frac", n: f[0], d: f[1], e: e });
  }
  var base, e2, val, shown;
  if (mode === "neg") { var b = ri(2, 9); e2 = ri(2, 5); base = -b; val = Math.pow(-b, e2); shown = "(-" + b + ")^{" + e2 + "}"; }
  else if (mode === "one") { base = 1; e2 = ri(2, 9); val = 1; shown = "1^{" + e2 + "}"; }
  else { base = -1; e2 = ri(2, 12); val = (e2 % 2 === 0) ? 1 : -1; shown = "(-1)^{" + e2 + "}"; }
  var pool = [
    { v: -val, fb: "Cela a le signe opposé. Compte combien de facteurs négatifs sont multipliés." },
    { v: base * e2, fb: "Cela multiplie la base par l'exposant. Une puissance répète la base comme facteur." },
    { v: 0, fb: "Cela donne zéro. Une puissance d'une base non nulle n'est jamais zéro ici." },
    { v: val + base, fb: "C'est proche, mais faux. Développe la puissance en multiplication répétée." },
    { v: -Math.abs(val), fb: "Cela force une réponse négative. Un nombre pair de facteurs négatifs donne un produit positif." },
    { v: Math.abs(val), fb: "Cela enlève le signe. Un nombre impair de facteurs négatifs donne un produit négatif." },
    { v: base + e2, fb: "Cela additionne la base et l'exposant. Utilise la multiplication répétée." }
  ];
  var ds = [], seen = {}; seen[String(val)] = 1;
  for (var j = 0; j < pool.length && ds.length < 3; j++) { if (!seen[String(pool[j].v)]) { seen[String(pool[j].v)] = 1; ds.push({ t: fmtD(pool[j].v), fb: pool[j].fb }); } }
  var factors = [];
  for (var k = 0; k < Math.min(e2, 5); k++) factors.push("(" + base + ")");
  var expand = (e2 > 5) ? "(" + base + ")\\times (" + base + ")\\times \\cdots \\times (" + base + ")" : factors.join("\\times ");
  var signNote = (mode === "one") ? "Chaque facteur est 1, donc le produit reste 1." : ((e2 % 2 === 0) ? "L'exposant est pair, donc les facteurs négatifs se regroupent en un produit positif." : "L'exposant est impair, donc il reste un facteur négatif et le produit est négatif.");
  return mcq(stemVerb + " \\(" + shown + "\\).",
    { t: fmtD(val), fb: "Exact. Tu as développé la puissance et bien géré le signe." }, ds,
    signNote + " \\[ \\begin{aligned} " + shown + " &= " + expand + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
    { mode: "topup-eval-" + mode, base: base, e: e2 });
}, ["Développe d'abord la puissance en multiplication répétée, et surveille le signe de chaque facteur.", "Multiplie la base par elle-même, en utilisant l'exposant comme nombre de fois, puis règle le signe."]);

/* Refonte du 30 novembre 2026 (décision de Jason) : les figures du modèle de
   points ont disparu. u3-power-model-var utilise maintenant les modèles du
   guide de Mathématiques 9 pour MA9.3.4 (guide, pp. 90-91) : une région
   carrée pour une puissance carrée, un cube pour une puissance cubique, et
   une longueur pour un exposant de 1. u3tGrid et u3tLayers n'étaient
   utilisés que par cette question et ont été retirés avec elle. */
function u3tSquare(a, u) {
  var s = 30 * a, x0 = 20, y0 = 16;
  var w = x0 + s + 20, h = y0 + s + 34;
  var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">';
  out += '<rect x="' + x0 + '" y="' + y0 + '" width="' + s + '" height="' + s + '" fill="#cfe4d6" stroke="#17352a" stroke-width="2"/>';
  out += '<text x="' + (x0 + s / 2) + '" y="' + (y0 + s + 24) + '" text-anchor="middle" font-size="14" fill="#17352a">' + a + ' ' + u + '</text>';
  return out + '</svg>';
}
function u3tCube(a, u) {
  var s = 30 * a, dx = 34, dy = 26, fx = 20, fy = 42;
  var bx = fx + dx, by = fy - dy;
  var w = fx + s + dx + 20, h = fy + s + 34;
  var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">';
  out += '<polygon points="' + fx + ',' + fy + ' ' + (fx + s) + ',' + fy + ' ' + (bx + s) + ',' + by + ' ' + bx + ',' + by + '" fill="#b3541e" stroke="#17352a" stroke-width="2" stroke-linejoin="round"/>';
  out += '<polygon points="' + (fx + s) + ',' + fy + ' ' + (fx + s) + ',' + (fy + s) + ' ' + (bx + s) + ',' + (by + s) + ' ' + (bx + s) + ',' + by + '" fill="#2e7d4f" stroke="#17352a" stroke-width="2" stroke-linejoin="round"/>';
  out += '<rect x="' + fx + '" y="' + fy + '" width="' + s + '" height="' + s + '" fill="#cfe4d6" stroke="#17352a" stroke-width="2"/>';
  out += '<text x="' + (fx + s / 2) + '" y="' + (fy + s + 24) + '" text-anchor="middle" font-size="14" fill="#17352a">' + a + ' ' + u + '</text>';
  return out + '</svg>';
}
function u3tSegment(a, u) {
  var s = 40 * a, x0 = 30, y = 26;
  var w = x0 + s + 30, h = 62;
  var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img">';
  out += '<line x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + s) + '" y2="' + y + '" stroke="#17352a" stroke-width="3"/>';
  out += '<line x1="' + x0 + '" y1="' + (y - 7) + '" x2="' + x0 + '" y2="' + (y + 7) + '" stroke="#17352a" stroke-width="3"/>';
  out += '<line x1="' + (x0 + s) + '" y1="' + (y - 7) + '" x2="' + (x0 + s) + '" y2="' + (y + 7) + '" stroke="#17352a" stroke-width="3"/>';
  out += '<text x="' + (x0 + s / 2) + '" y="' + (y + 26) + '" text-anchor="middle" font-size="14" fill="#17352a">' + a + ' ' + u + '</text>';
  return out + '</svg>';
}
function u3tFig(q, fig) { q.figure = fig; return q; }
function u3tPowOpt(a, e) { return "\\(" + a + "^{" + e + "}\\)"; }

E("u3-power-model-var", 3, ["3.4"], 1, "var", varset([
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est une région carrée de côté 3 unités. Quelle puissance ce modèle montre-t-il ?",
      { t: u3tPowOpt(3, 2), fb: "Exact. Le côté de la région carrée est 3, et une région carrée a 2 dimensions." },
      [
        { t: u3tPowOpt(2, 3), fb: "Cela échange la base et l'exposant. Le côté de la région est la base." },
        { t: u3tPowOpt(3, 3), fb: "Cela utilise aussi 3 comme exposant. Une région carrée est plate, avec 2 dimensions, pas 3." },
        { t: u3tPowOpt(3, 1), fb: "Cela utilise l'exposant 1. Une région carrée est faite de deux dimensions égales." }
      ],
      "Lis la base à partir du côté et l'exposant à partir des dimensions : \\[ \\begin{aligned} \\text{côté} &= 3 \\text{ unités} \\\\ \\text{dimensions} &= 2 \\end{aligned} \\] La base est le côté de la région carrée, 3, et l'exposant est le nombre de dimensions, 2. Donc le modèle montre <b>\\(3^{2}\\)</b>.",
      { mode: "model-square-3" });
    return u3tFig(q, u3tSquare(3, "unités"));
  },
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est une longueur de 2 unités, sans largeur ni hauteur. Quelle puissance ce modèle montre-t-il ?",
      { t: u3tPowOpt(2, 1), fb: "Exact. La longueur est 2, et le modèle a une seule dimension, la longueur." },
      [
        { t: u3tPowOpt(2, 2), fb: "Cela utilise l'exposant 2, ce qui donnerait une région carrée avec une aire. Ce modèle est seulement une longueur." },
        { t: u3tPowOpt(2, 3), fb: "Cela utilise l'exposant 3, ce qui donnerait un cube avec un volume. Ce modèle n'a ni largeur ni hauteur." },
        { t: u3tPowOpt(1, 2), fb: "Cela échange la base et l'exposant. La longueur, 2, est la base." }
      ],
      "Lis la base à partir de la longueur et l'exposant à partir des dimensions : \\[ \\begin{aligned} \\text{longueur} &= 2 \\text{ unités} \\\\ \\text{dimensions} &= 1 \\end{aligned} \\] La base est la longueur, 2, et l'exposant est le nombre de dimensions, 1. Une puissance d'exposant 1 a une valeur égale à sa base. Donc le modèle montre <b>\\(2^{1}\\)</b>.",
      { mode: "model-length-2" });
    return u3tFig(q, u3tSegment(2, "unités"));
  },
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est un cube d'arête 2 unités. Quelle puissance ce modèle montre-t-il ?",
      { t: u3tPowOpt(2, 3), fb: "Exact. L'arête du cube est 2, et un cube a 3 dimensions." },
      [
        { t: u3tPowOpt(3, 2), fb: "Cela échange la base et l'exposant. L'arête du cube est la base." },
        { t: u3tPowOpt(2, 2), fb: "Cela utilise l'exposant 2, ce qui donnerait une région carrée plate. Un cube a 3 dimensions." },
        { t: u3tPowOpt(3, 3), fb: "Cela utilise 3 comme base. Chaque arête de ce cube mesure 2 unités, pas 3." }
      ],
      "Lis la base à partir de l'arête et l'exposant à partir des dimensions : \\[ \\begin{aligned} \\text{arête} &= 2 \\text{ unités} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] La base est l'arête du cube, 2, et l'exposant est le nombre de dimensions, 3. Donc le modèle montre <b>\\(2^{3}\\)</b>.",
      { mode: "model-cube-2" });
    return u3tFig(q, u3tCube(2, "unités"));
  },
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est un cube d'arête 3 unités. Quelle puissance ce modèle montre-t-il ?",
      { t: u3tPowOpt(3, 3), fb: "Exact. L'arête du cube est 3, et un cube a 3 dimensions." },
      [
        { t: u3tPowOpt(3, 2), fb: "Cela utilise l'exposant 2, ce qui donnerait une région carrée plate. Un cube a 3 dimensions." },
        { t: u3tPowOpt(2, 3), fb: "Cela utilise 2 comme base. Chaque arête de ce cube mesure 3 unités, pas 2." },
        { t: u3tPowOpt(3, 1), fb: "Cela utilise l'exposant 1. Un cube est fait de trois dimensions." }
      ],
      "Lis la base à partir de l'arête et l'exposant à partir des dimensions : \\[ \\begin{aligned} \\text{arête} &= 3 \\text{ unités} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] La base est l'arête du cube, 3, et l'exposant est le nombre de dimensions, 3. Donc le modèle montre <b>\\(3^{3}\\)</b>.",
      { mode: "model-cube-3" });
    return u3tFig(q, u3tCube(3, "unités"));
  },
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est une région carrée de côté 4 unités. Quelle est l'aire de cette région carrée ?",
      { t: "16 unités carrées", fb: "Exact. L'aire est le côté multiplié par lui-même, 4 fois 4." },
      [
        { t: "8 unités carrées", fb: "Cela additionne le côté à lui-même, 4 plus 4. L'aire multiplie le côté par lui-même." },
        { t: "4 unités carrées", fb: "C'est la longueur du côté seule. Multiplie le côté par lui-même pour obtenir l'aire." },
        { t: "12 unités carrées", fb: "Cela multiplie le côté par 3. Une région carrée a deux dimensions égales, donc multiplie 4 par 4." }
      ],
      "L'aire d'une région carrée est son côté multiplié par lui-même : \\[ \\begin{aligned} \\text{aire} &= 4\\times 4 \\\\ &= 16 \\end{aligned} \\] C'est pourquoi la puissance carrée \\(4^{2}\\) se lit 4 au carré. Donc l'aire est <b>16 unités carrées</b>.",
      { mode: "model-area-square-4" });
    return u3tFig(q, u3tSquare(4, "unités"));
  },
  function () {
    var q = mcq("Un modèle d'une puissance est montré. Le modèle est un cube d'arête 2 unités. Quel est le volume de ce cube ?",
      { t: "8 unités cubes", fb: "Exact. Le volume est l'arête multipliée par elle-même trois fois, 2 fois 2 fois 2." },
      [
        { t: "6 unités cubes", fb: "Cela additionne les trois arêtes, 2 plus 2 plus 2. Le volume multiplie l'arête par elle-même trois fois." },
        { t: "4 unités cubes", fb: "Cela multiplie l'arête par elle-même seulement deux fois, l'aire d'une face. Un cube a trois dimensions à multiplier." },
        { t: "12 unités cubes", fb: "Cela multiplie l'arête par 6. Le volume utilise l'arête trois fois, une fois pour chaque dimension." }
      ],
      "Le volume d'un cube est son arête multipliée par elle-même trois fois, une fois pour chaque dimension : \\[ \\begin{aligned} \\text{volume} &= 2\\times 2\\times 2 \\\\ &= 8 \\end{aligned} \\] C'est pourquoi la puissance cubique \\(2^{3}\\) se lit 2 au cube. Donc le volume est <b>8 unités cubes</b>.",
      { mode: "model-volume-cube-2" });
    return u3tFig(q, u3tCube(2, "unités"));
  },
  function () {
    var q = mcq("Un élève essaie de représenter \\(3^{2}\\) en construisant un modèle d'une puissance. Le modèle construit par l'élève est montré. C'est un cube d'arête 2 unités. Quelle puissance le modèle montre-t-il en réalité ?",
      { t: u3tPowOpt(2, 3), fb: "Exact. Le modèle est un cube, donc c'est une puissance cubique, et son arête donne la base 2, pas une puissance carrée de base 3." },
      [
        { t: u3tPowOpt(2, 1), fb: "Cela lit une seule arête, une image à une dimension. Le modèle est un cube à trois dimensions, donc l'exposant est 3." },
        { t: u3tPowOpt(2, 2), fb: "Cela lit le modèle comme une région carrée plate. Un cube a 3 dimensions, donc l'exposant est 3." },
        { t: u3tPowOpt(3, 3), fb: "Cela utilise 3 comme base. Chaque arête de ce cube mesure 2 unités, pas 3." }
      ],
      "Lis le modèle selon ses propres termes : \\[ \\begin{aligned} \\text{arête} &= 2 \\text{ unités} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] La base est l'arête du cube, 2, et l'exposant est 3 parce que le modèle a trois dimensions. Donc le modèle montre en réalité <b>\\(2^{3}\\)</b>. La base et l'exposant ne sont pas interchangeables : \\(3^{2}\\) demande une région carrée de côté 3.",
      { mode: "model-interchanged-cube" });
    return u3tFig(q, u3tCube(2, "unités"));
  },
  function () {
    var q = mcq("Un élève essaie de représenter \\(2^{3}\\) en construisant un modèle d'une puissance. Le modèle construit par l'élève est montré. C'est une région carrée de côté 3 unités. Qu'est-ce que l'élève a confondu ?",
      { t: "La base et l'exposant ont été échangés : le modèle montre \\(3^{2}\\), une région carrée de côté 3", fb: "Exact. Une région carrée de côté 3 est la puissance carrée 3 au carré." },
      [
        { t: "Le côté a été mal mesuré : le modèle montre \\(2^{3}\\) avec un côté de 9 unités", fb: "Cela garde la puissance voulue. Le modèle est une région carrée, et son côté mesure 3 unités." },
        { t: "Il manque une dimension : mettre cette région carrée debout compléterait le modèle de \\(2^{3}\\)", fb: "Cela traite la région carrée comme une partie d'un cube. Son côté est 3, donc elle ne peut pas appartenir à une puissance de base 2, et une puissance cubique demande un cube." },
        { t: "Le modèle est correct tel quel : une région carrée de côté 3 est le modèle standard de \\(2^{3}\\)", fb: "Cela accepte l'échange. Une puissance cubique est représentée par un cube, et ce modèle est une région carrée plate de côté 3, pas de 2." }
      ],
      "Lis le modèle selon ses propres termes : \\[ \\begin{aligned} \\text{côté} &= 3 \\text{ unités} \\\\ \\text{dimensions} &= 2 \\end{aligned} \\] La base est le côté de la région carrée, 3, et une région carrée a l'exposant 2, donc le modèle montre \\(3^{2}\\). L'élève a échangé la base et l'exposant. Donc l'énoncé correct est <b>La base et l'exposant ont été échangés : le modèle montre \\(3^{2}\\), une région carrée de côté 3</b>.",
      { mode: "model-interchanged-square" });
    return u3tFig(q, u3tSquare(3, "unités"));
  }
]), ["Lis d'abord la base à partir du côté de la région carrée ou de l'arête du cube.", "Compte ensuite les dimensions : une longueur en a une, une région carrée en a deux, un cube en a trois."]);

E("u3-zero-pattern", 3, ["3.9"], 1, "gen", function () {
  var mode = pick(["int", "int", "neg"]); /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var lines = [], baseTxt, lastStep, baseOpt, recipOpt;
  if (mode === "int") {
    var a = ri(2, 9), s = pick([3, 4, 5]);
    for (var k = s; k >= 1; k--) lines.push("\\(" + a + "^{" + k + "}=" + fmtD(Math.pow(a, k)) + "\\)");
    baseTxt = a + "";
    lastStep = a + "^{1}\\div " + a + " &= " + a + "\\div " + a + " \\\\ &= 1";
    baseOpt = fmtD(a);
    recipOpt = "\\(\\frac{1}{" + a + "}\\)";
  } else if (mode === "neg") {
    var a2 = ri(2, 6), s2 = pick([3, 4, 5]);
    for (var k2 = s2; k2 >= 1; k2--) lines.push("\\((-" + a2 + ")^{" + k2 + "}=" + fmtD(Math.pow(-a2, k2)) + "\\)");
    baseTxt = "(-" + a2 + ")";
    lastStep = "(-" + a2 + ")^{1}\\div (-" + a2 + ") &= (-" + a2 + ")\\div (-" + a2 + ") \\\\ &= 1";
    baseOpt = fmtD(-a2);
    recipOpt = "\\(-\\frac{1}{" + a2 + "}\\)";
  } else {
    var f = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [3, 5], [1, 5], [1, 6], [5, 6]]);
    var s3 = pick([3, 4]);
    for (var k3 = s3; k3 >= 1; k3--) lines.push("\\((" + u3tFracInner(f[0], f[1]) + ")^{" + k3 + "}=" + u3tFracInner(Math.pow(f[0], k3), Math.pow(f[1], k3)) + "\\)");
    baseTxt = "(" + u3tFracInner(f[0], f[1]) + ")";
    lastStep = "(" + u3tFracInner(f[0], f[1]) + ")^{1}\\div (" + u3tFracInner(f[0], f[1]) + ") &= " + u3tFracInner(f[0], f[1]) + "\\div " + u3tFracInner(f[0], f[1]) + " \\\\ &= 1";
    baseOpt = u3tFracOpt(f[0], f[1]);
    recipOpt = u3tFracOpt(f[1], f[0]);
  }
  var prompt = pick([
    "Une régularité pour la base \\(" + baseTxt + "\\) est montrée. Chaque étape vers le bas divise par la base.<br>" + lines.join("<br>") + "<br>Quelle est la valeur de \\(" + baseTxt + "^{0}\\) qui continue la régularité ?",
    "Les puissances de \\(" + baseTxt + "\\) ci-dessous suivent une régularité, et chaque valeur est celle du dessus divisée par la base.<br>" + lines.join("<br>") + "<br>En suivant la régularité une étape de plus, que vaut \\(" + baseTxt + "^{0}\\)?",
    "Lis la régularité pour la base \\(" + baseTxt + "\\) de haut en bas. Chaque étape divise par la base.<br>" + lines.join("<br>") + "<br>Quelle valeur la régularité donne-t-elle pour \\(" + baseTxt + "^{0}\\)?"
  ]);
  return mcq(prompt,
    { t: "1", fb: "Exact. Diviser la valeur de la puissance d'exposant 1 par la base une fois de plus donne un." },
    [
      { t: "0", fb: "Cela traite l'exposant zéro comme s'il donnait zéro. Suis la régularité de division une étape plus bas." },
      { t: baseOpt, fb: "C'est la base elle-même, la valeur de la puissance d'exposant 1. Divise-la par la base une fois de plus." },
      { t: recipOpt, fb: "Cela divise une fois de trop, ou divise dans le mauvais sens. Une division à partir de la valeur de la puissance d'exposant 1 donne un." }
    ],
    "Chaque étape vers le bas divise par la base, donc continue à partir de la puissance d'exposant 1 : \\[ \\begin{aligned} " + lastStep + " \\end{aligned} \\] Donc la valeur qui continue la régularité est <b>1</b>.",
    { mode: "topup-zero-" + mode });
}, ["Observe ce qui arrive à la valeur chaque fois que l'exposant diminue de un.", "Prends la valeur de la puissance d'exposant 1 et divise-la par la base."]);

E("u3-paren-powers-set", 3, ["3.8"], 1, "gen", function () {
  var b = ri(2, 5), e = ri(2, 4);
  var forms = [
    { txt: "(-" + b + ")^{" + e + "}", val: Math.pow(-b, e) },
    { txt: "(-" + b + "^{" + e + "})", val: -Math.pow(b, e) },
    { txt: "-" + b + "^{" + e + "}", val: -Math.pow(b, e) }
  ];
  var order = shuffle([0, 1, 2]);
  var shownForms = order.map(function (i) { return forms[i]; });
  var listTxt = shownForms.map(function (f, i) { return "Forme " + (i + 1) + " : \\(" + f.txt + "\\)"; }).join("<br>");
  var mode = (e % 2 === 0 && Math.random() < 0.45) ? "pair" : "triple";
  if (mode === "pair") {
    function pairTxt(i, j) { return "\\(" + shownForms[i].txt + "\\) et \\(" + shownForms[j].txt + "\\)"; }
    var eqPair = null;
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) { if (shownForms[i].val === shownForms[j].val) eqPair = [i, j]; }
    var pairs = [[0, 1], [0, 2], [1, 2]];
    var dsP = pairs.filter(function (p) { return !(p[0] === eqPair[0] && p[1] === eqPair[1]); }).map(function (p) {
      return { t: pairTxt(p[0], p[1]), fb: "Ces deux formes ont des valeurs différentes. Vérifie quelles formes gardent le signe négatif à l'extérieur de la puissance." };
    });
    dsP.push({ t: "Les trois formes ont la même valeur", fb: "Ce n'est pas le cas ici. La forme entre parenthèses a une valeur différente des deux autres." });
    return mcq("Trois formes sont montrées.<br>" + listTxt + "<br>Quelles deux formes ont la même valeur ?",
      { t: pairTxt(eqPair[0], eqPair[1]), fb: "Exact. Dans les deux formes, la puissance est calculée d'abord et le signe négatif reste à l'extérieur." }, dsP,
      "Calcule chaque forme : \\[ \\begin{aligned} " + shownForms.map(function (f) { return f.txt + " &= " + fmtD(f.val); }).join(" \\\\ ") + " \\end{aligned} \\] Les deux formes qui ont la même valeur sont <b>" + pairTxt(eqPair[0], eqPair[1]) + "</b>.",
      { mode: "topup-paren-pair", b: b, e: e });
  }
  var vals = shownForms.map(function (f) { return f.val; });
  function trip(v) { return "\\(" + v.map(function (x) { return fmtD(x); }).join(", ") + "\\)"; }
  var poolT = [
    { v: [-vals[0], vals[1], vals[2]], fb: "Cela change le signe de la première forme. Vérifie ce que ses parenthèses couvrent." },
    { v: [vals[0], -vals[1], vals[2]], fb: "Cela change le signe de la deuxième forme. Vérifie où se trouve son signe négatif." },
    { v: [vals[0], vals[1], -vals[2]], fb: "Cela change le signe de la troisième forme. Vérifie où se trouve son signe négatif." },
    { v: [-vals[0], -vals[1], -vals[2]], fb: "Cela change tous les signes. Calcule d'abord la forme entre parenthèses toute seule." },
    { v: [Math.abs(vals[0]), Math.abs(vals[1]), Math.abs(vals[2])], fb: "Cela enlève tous les signes négatifs. Certaines formes gardent une valeur négative." },
    { v: [vals[1], vals[0], vals[2]], fb: "Cela échange les deux premières valeurs. Garde les valeurs dans l'ordre où les formes sont montrées." }
  ];
  var dsT = [], seenT = {}; seenT[trip(vals)] = 1;
  for (var t = 0; t < poolT.length && dsT.length < 3; t++) { var tt = trip(poolT[t].v); if (!seenT[tt]) { seenT[tt] = 1; dsT.push({ t: tt, fb: poolT[t].fb }); } }
  return mcq("Trois formes sont montrées.<br>" + listTxt + "<br>Quelles sont les valeurs des trois formes, dans l'ordre montré ?",
    { t: trip(vals), fb: "Exact. Tu as vérifié ce que les parenthèses couvrent dans chaque forme." }, dsT,
    "Calcule chaque forme à tour de rôle : \\[ \\begin{aligned} " + shownForms.map(function (f) { return f.txt + " &= " + fmtD(f.val); }).join(" \\\\ ") + " \\end{aligned} \\] Dans la forme entre parenthèses, la valeur négative est la base. Dans les deux autres formes, la puissance est calculée d'abord et le signe négatif reste à l'extérieur. Donc les valeurs, dans l'ordre, sont <b>" + trip(vals) + "</b>.",
    { mode: "topup-paren-triple", b: b, e: e });
}, ["Regarde chaque forme séparément et détermine quelle est sa base.", "Calcule la première forme en la développant, puis fais la même chose pour les deux autres."]);

// December 16, 2026 (French mirror of the English conversion, Jason's ruling from the garden plot
// deal): converted from numeric to selected response; both families now ask for the answer as a
// single power of the base, so the laws are what is graded, not the final evaluation.
E("u3-two-laws-context", 3, ["3.12"], 2, "gen", function () {
  function pickPow(base, keyExp, cands) {
    var ds = [], seen = {}; seen[String(keyExp)] = 1;
    for (var i = 0; i < cands.length && ds.length < 3; i++) {
      var v = cands[i].v;
      if (v > 0 && !seen[String(v)]) { seen[String(v)] = 1; ds.push({ t: "\\(" + base + "^{" + v + "}\\)", fb: cands[i].fb }); }
    }
    return ds;
  }
  var fam = pick(["prodquot", "powprod"]);
  if (fam === "prodquot") {
    var a = ri(2, 5), m = ri(2, 3), n = ri(2, 3), p = ri(1, 2);
    var tot = m + n - p, val = Math.pow(a, tot);
    var ctx = pick([
      "Un parterre de jardin rectangulaire mesure \\(" + a + "^{" + m + "}\\) mètres de long et \\(" + a + "^{" + n + "}\\) mètres de large. Son aire est le produit des deux longueurs. Le parterre est partagé également entre \\(" + a + "^{" + p + "}\\) jardiniers. Combien de mètres carrés chaque jardinier reçoit-il ?",
      "Une section de plancher utilise \\(" + a + "^{" + m + "}\\) carreaux dans chaque rangée et a \\(" + a + "^{" + n + "}\\) rangées en tout. Tous les carreaux sont rangés également dans \\(" + a + "^{" + p + "}\\) boîtes. Combien de carreaux y a-t-il dans chaque boîte ?",
      "Une imprimerie fait \\(" + a + "^{" + m + "}\\) cartes sur chaque feuille et imprime \\(" + a + "^{" + n + "}\\) feuilles. Les cartes sont groupées également en \\(" + a + "^{" + p + "}\\) paquets. Combien de cartes y a-t-il dans chaque paquet ?"
    ]);
    var dsQ = pickPow(a, tot, [
      { v: m + n, fb: "Cela arrête avant la division. Diviser par \\(" + a + "^{" + p + "}\\) doit encore être fait, et la loi du quotient soustrait son exposant." },
      { v: m + n + p, fb: "Cela additionne l'exposant du diviseur. Diviser des puissances de même base soustrait les exposants, cela ne les additionne pas." },
      { v: m * n - p, fb: "Cela multiplie les exposants à l'étape du produit. Multiplier des puissances de même base additionne les exposants." },
      { v: (m + n) * p, fb: "Cela multiplie par l'exposant du diviseur. Diviser soustrait l'exposant ; cela ne le multiplie jamais." },
      { v: tot + 1, fb: "C'est un de trop. Refais les deux étapes de lois avec soin." },
      { v: tot - 1, fb: "C'est un de moins. Refais les deux étapes de lois avec soin." }
    ]);
    return mcq(ctx + " Donne ta réponse comme une seule puissance de \\(" + a + "\\).",
      { t: "\\(" + a + "^{" + tot + "}\\)", fb: "Exact. La loi du produit additionne les deux premiers exposants, et la loi du quotient soustrait l'exposant du diviseur." }, dsQ,
      "Multiplie d'abord avec la loi du produit, puis divise avec la loi du quotient : \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ " + a + "^{" + (m + n) + "}\\div " + a + "^{" + p + "} &= " + a + "^{" + tot + "} \\end{aligned} \\] Donc la réponse est <b>\\(" + a + "^{" + tot + "}\\)</b>. Pour vérifier, \\(" + a + "^{" + tot + "} = " + fmtD(val) + "\\).",
      { mode: "topup-context-prodquot", shape: "topup-context-prodquot", a: a, m: m, n: n, p: p });
  }
  var a2 = ri(2, 4), m2 = ri(2, 3), p2 = ri(1, 3);
  var tot2 = 2 * m2 + p2, val2 = Math.pow(a2, tot2);
  if (val2 > 90000) { p2 = 1; tot2 = 2 * m2 + p2; val2 = Math.pow(a2, tot2); }
  var ctx2 = pick([
    "Chaque jardinière carrée a des côtés de \\(" + a2 + "^{" + m2 + "}\\) mètres, donc l'aire d'une jardinière est le carré de son côté. Un parc a \\(" + a2 + "^{" + p2 + "}\\) jardinières identiques. Quelle est l'aire de la surface de toutes les jardinières, en mètres carrés ?",
    "Chaque autocollant carré a des côtés de \\(" + a2 + "^{" + m2 + "}\\) centimètres, donc l'aire d'un autocollant est le carré de son côté. Une feuille contient \\(" + a2 + "^{" + p2 + "}\\) autocollants identiques. Quelle est l'aire de la surface de tous les autocollants, en centimètres carrés ?",
    "Chaque parcelle de jardin carrée a des côtés de \\(" + a2 + "^{" + m2 + "}\\) mètres, donc l'aire d'une parcelle est le carré de son côté. Une école a \\(" + a2 + "^{" + p2 + "}\\) parcelles identiques. Quelle est l'aire de la surface de toutes les parcelles, en mètres carrés ?"
  ]);
  var unit2 = ctx2.indexOf("centimètres") >= 0 ? "centimètres carrés" : "mètres carrés";
  var stem2 = ctx2.replace(/\s*\?\s*$/, "") + ", écrite comme une seule puissance de \\(" + a2 + "\\) ?";
  var dsP = pickPow(a2, tot2, [
    { v: 2 * m2, fb: "Cela arrête à l'aire d'un seul carré. Le nombre de carrés doit encore être multiplié, ce qui additionne son exposant." },
    { v: 2 * m2 * p2, fb: "Cela multiplie par l'exposant du nombre à l'étape du produit. Multiplier des puissances de même base additionne les exposants." },
    { v: 2 * (m2 + p2), fb: "Cela additionne d'abord les exposants du côté et du nombre, puis double. Le côté est mis au carré d'abord ; l'exposant du nombre est additionné ensuite." },
    { v: m2 + 2 + p2, fb: "Cela met au carré en additionnant 2 à l'exposant. Mettre une puissance au carré multiplie son exposant par 2." },
    { v: m2 + p2, fb: "Cela additionne les exposants du côté et du nombre sans d'abord mettre le côté au carré. Le côté est mis au carré avant que le nombre soit multiplié." },
    { v: tot2 + 1, fb: "C'est un de trop. Refais les deux étapes de lois avec soin." },
    { v: tot2 - 1, fb: "C'est un de moins. Refais les deux étapes de lois avec soin." }
  ]);
  return mcq(stem2,
    { t: "\\(" + a2 + "^{" + tot2 + "}\\)", fb: "Exact. Mettre le côté au carré double son exposant, et multiplier par le nombre de carrés additionne l'exposant du nombre." }, dsP,
    "Mets le côté au carré avec la loi de la puissance d'une puissance, puis multiplie avec la loi du produit : \\[ \\begin{aligned} (" + a2 + "^{" + m2 + "})^{2} &= " + a2 + "^{" + (2 * m2) + "} \\\\ " + a2 + "^{" + (2 * m2) + "}\\times " + a2 + "^{" + p2 + "} &= " + a2 + "^{" + tot2 + "} \\end{aligned} \\] Donc l'aire totale est <b>\\(" + a2 + "^{" + tot2 + "}\\)</b> " + unit2 + ". Pour vérifier, \\(" + a2 + "^{" + tot2 + "} = " + fmtD(val2) + "\\).",
    { mode: "topup-context-powprod", shape: "topup-context-powprod", a: a2, m: m2, p: p2 });
}, ["Transforme d'abord le contexte en puissances d'une même base, puis choisis les lois, et laisse la réponse comme une seule puissance.", "Écris le total comme un produit ou un quotient de puissances, et combine les exposants au lieu de calculer les puissances."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.12 names the performance; each deal chains the taught product, quotient and power of a power laws.
// LEVELBASIS: u3-laws-mixed-eval=simplify by chaining the product, quotient and power laws (3.12)
/* December 16, 2026 (Jason's ruling on a prodquot deal): converted from
   numq to mcq in all three kinds; the stem asks which expression is
   equivalent, since "Evaluate" let students bypass the exponent laws
   with direct calculation. Distractor exclusion is by symbolic
   signature (prime-exponent maps), recomputed per deal. One named
   error is unusable in the powpow kind: a power of a power applied by
   adding exponents gives (a x b)^(2+2-p), and 2+2 = 2 x 2, so it
   coincides with the key on every tuple. */
E("u3-laws-mixed-eval", 3, ["3.12"], 2, "gen", function () {
  var tuples = [];
  var A, B, N, P, Q, val;
  for (A = 2; A <= 4; A++) for (B = 2; B <= 4; B++) for (N = 2; N <= 3; N++) for (P = 1; P <= N; P++) for (Q = 1; Q <= N; Q++) {
    val = Math.pow(A, N - P) * Math.pow(B, N - Q);
    if (val > 1 && val < 100000) tuples.push({ kind: "prodquot", a: A, b: B, n: N, p: P, q: Q, val: val });
  }
  for (B = 2; B <= 4; B++) for (var C = 2; C <= 4; C++) for (N = 2; N <= 3; N++) for (P = 1; P < N; P++) {
    var big = B * C;
    val = Math.pow(big, N - P);
    if (val > 1 && val < 100000) tuples.push({ kind: "quotprod", big: big, b: B, c: C, n: N, p: P, val: val });
  }
  for (A = 2; A <= 4; A++) for (B = 2; B <= 3; B++) for (P = 2; P <= 3; P++) {
    val = Math.pow(A * B, 4 - P);
    if (val > 1 && val < 100000) tuples.push({ kind: "powpow", a: A, b: B, p: P, val: val });
  }
  var t = pick(tuples);
  function pfM(num, e) {
    var map = {}, x = num;
    for (var pr = 2; pr * pr <= x; pr++) {
      if (x % pr === 0) { var cnt = 0; while (x % pr === 0) { x /= pr; cnt++; } map[pr] = (map[pr] || 0) + cnt * e; }
    }
    if (x > 1) map[x] = (map[x] || 0) + e;
    return map;
  }
  function mergeM(m1, m2) { var o = {}; for (var k in m1) o[k] = m1[k]; for (var k2 in m2) o[k2] = (o[k2] || 0) + m2[k2]; return o; }
  function sigM(map) { return Object.keys(map).sort(function (u, v) { return u - v; }).map(function (k) { return k + "^" + map[k]; }).join("*"); }
  function pickExpr(cands, keyText, keySig) {
    var ds = [], usedS = {}, usedT = {};
    usedS[keySig] = 1; usedT[keyText] = 1;
    for (var i = 0; i < cands.length && ds.length < 3; i++) {
      var ct = "\\(" + cands[i].t + "\\)", cs = sigM(cands[i].map);
      if (usedS[cs] || usedT[ct]) continue;
      usedS[cs] = 1; usedT[ct] = 1;
      ds.push({ t: ct, fb: cands[i].fb });
    }
    return ds;
  }
  function renderProd(a, b, eA, eB) {
    var parts = [];
    if (eA > 0) parts.push(a + "^{" + eA + "}");
    if (eB > 0) parts.push(b + "^{" + eB + "}");
    return parts.length ? parts.join("\\times ") : "1";
  }
  function prodMap(a, b, eA, eB) { return mergeM(pfM(a, eA), pfM(b, eB)); }
  if (t.kind === "prodquot") {
    var expr = "\\frac{(" + t.a + "\\times " + t.b + ")^{" + t.n + "}}{" + t.a + "^{" + t.p + "}\\times " + t.b + "^{" + t.q + "}}";
    var keyT = renderProd(t.a, t.b, t.n - t.p, t.n - t.q);
    var cands = [
      { t: renderProd(t.a, t.b, t.n + t.p, t.n + t.q), map: prodMap(t.a, t.b, t.n + t.p, t.n + t.q), fb: "Cela additionne les exposants lors de la division. La loi du quotient soustrait l'exposant de chaque diviseur." },
      { t: renderProd(t.a, t.b, t.n - t.p, t.n), map: prodMap(t.a, t.b, t.n - t.p, t.n), fb: "Cela ne divise que la première base. La loi du quotient s'applique à chaque base au dénominateur." },
      { t: renderProd(t.a, t.b, t.n, t.n), map: prodMap(t.a, t.b, t.n, t.n), fb: "Cela arrête après la puissance d'un produit. La division doit encore être appliquée à chaque base." },
      { t: renderProd(t.a, t.b, t.n - t.p, t.n + t.q), map: prodMap(t.a, t.b, t.n - t.p, t.n + t.q), fb: "Cela additionne les exposants pour la deuxième base lors de la division. La loi du quotient soustrait pour chaque base." },
      { t: renderProd(t.a, t.b, t.n - t.q, t.n - t.p), map: prodMap(t.a, t.b, t.n - t.q, t.n - t.p), fb: "Cela soustrait l'exposant de chaque base en utilisant le diviseur de l'autre base. Associe chaque base à son propre diviseur." }
    ];
    if (t.n % t.p === 0 && t.n % t.q === 0) cands.splice(1, 0, { t: renderProd(t.a, t.b, t.n / t.p, t.n / t.q), map: prodMap(t.a, t.b, t.n / t.p, t.n / t.q), fb: "Cela divise les exposants lors de la division de puissances. La loi du quotient soustrait les exposants." });
    return mcq("Quelle expression est équivalente à \\(" + expr + "\\) ?",
      { t: "\\(" + keyT + "\\)", fb: "Exact. La puissance d'un produit donne à chaque base l'exposant extérieur, et la loi du quotient soustrait l'exposant de chaque diviseur." },
      pickExpr(cands, "\\(" + keyT + "\\)", sigM(prodMap(t.a, t.b, t.n - t.p, t.n - t.q))),
      "Commence par la puissance d'un produit, puis utilise la loi du quotient sur chaque base : \\[ \\begin{aligned} " + expr + " &= \\frac{" + t.a + "^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.a + "^{" + t.p + "}\\times " + t.b + "^{" + t.q + "}} \\\\ &= " + keyT + " \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyT + "\\)</b>. Pour vérifier, \\(" + keyT + " = " + fmtD(t.val) + "\\).",
      { mode: "topup-mixed-prodquot",shape:"topup-mixed-prodquot", a: t.a, b: t.b, n: t.n, p: t.p, q: t.q });
  }
  if (t.kind === "quotprod") {
    var expr2 = "\\frac{(" + t.big + "\\div " + t.b + ")^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}}";
    var keyT2 = t.big + "^{" + (t.n - t.p) + "}";
    var cands2 = [
      { t: t.big + "^{" + (t.n + t.p) + "}", map: pfM(t.big, t.n + t.p), fb: "Cela additionne les exposants lors de la division. La loi du quotient soustrait l'exposant du diviseur." },
      { t: t.big + "^{" + t.n + "}", map: pfM(t.big, t.n), fb: "Cela arrête avant la division finale. La loi du quotient doit encore être appliquée." },
      { t: t.big + "^{" + (t.n - t.p) + "}\\times " + t.b + "^{" + (t.n - 1) + "}", map: mergeM(pfM(t.big, t.n - t.p), pfM(t.b, t.n - 1)), fb: "Cela applique la puissance à l'intérieur des parenthèses au numérateur du quotient seulement. Une puissance d'un quotient s'applique au numérateur et au dénominateur." },
      { t: t.big + "^{" + (t.n - t.p) + "}\\times " + t.b + "^{" + t.n + "}", map: mergeM(pfM(t.big, t.n - t.p), pfM(t.b, t.n)), fb: "Cela ignore la division à l'intérieur des parenthèses. Le quotient fait partie de la base de la première puissance." }
    ];
    if (t.n % t.p === 0) cands2.splice(2, 0, { t: t.big + "^{" + (t.n / t.p) + "}", map: pfM(t.big, t.n / t.p), fb: "Cela divise les exposants lors de la division de puissances. La loi du quotient soustrait les exposants." });
    return mcq("Quelle expression est équivalente à \\(" + expr2 + "\\) ?",
      { t: "\\(" + keyT2 + "\\)", fb: "Exact. Le quotient et le produit à l'intérieur des parenthèses se combinent pour donner la base elle-même, et la loi du quotient soustrait l'exposant final." },
      pickExpr(cands2, "\\(" + keyT2 + "\\)", sigM(pfM(t.big, t.n - t.p))),
      "Commence par la puissance d'un quotient, puis simplifie avec les lois du produit et du quotient : \\[ \\begin{aligned} " + expr2 + " &= \\frac{" + t.big + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}} \\\\ &= " + t.big + "^{" + (t.n - t.p) + "} \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyT2 + "\\)</b>. Pour vérifier, \\(" + keyT2 + " = " + fmtD(t.val) + "\\).",
      { mode: "topup-mixed-quotprod",shape:"topup-mixed-quotprod", big: t.big, b: t.b, n: t.n, p: t.p });
  }
  var expr3 = "\\frac{((" + t.a + "\\times " + t.b + ")^{2})^{2}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}}";
  var keyT3 = "(" + t.a + "\\times " + t.b + ")^{" + (4 - t.p) + "}";
  var cands3 = [
    { t: "(" + t.a + "\\times " + t.b + ")^{" + (4 + t.p) + "}", map: pfM(t.a * t.b, 4 + t.p), fb: "Cela additionne les exposants lors de la division. La loi du quotient soustrait l'exposant du diviseur." },
    { t: "(" + t.a + "\\times " + t.b + ")^{4}", map: pfM(t.a * t.b, 4), fb: "Cela arrête après la puissance d'une puissance. La division doit encore être appliquée." },
    { t: t.a + "^{4}\\times " + t.b + "^{" + (4 - t.p) + "}", map: mergeM(pfM(t.a, 4), pfM(t.b, 4 - t.p)), fb: "Cela applique la division à un seul facteur de la base produit. La loi du quotient s'applique à toute la base produit." }
  ];
  if (t.p === 2) {
    cands3.splice(1, 0, { t: "(" + t.a + "\\times " + t.b + ")^{" + (4 / t.p) + "}", map: pfM(t.a * t.b, 4 / t.p), fb: "Cela divise les exposants lors de la division de puissances. La loi du quotient soustrait les exposants." });
    cands3.push({ t: t.a + "^{" + (4 - t.p) + "}", map: pfM(t.a, 4 - t.p), fb: "Cela applique la puissance d'une puissance extérieure au premier facteur à l'intérieur des parenthèses seulement. Une puissance d'une puissance s'applique à tout le produit entre parenthèses." });
  }
  return mcq("Quelle expression est équivalente à \\(" + expr3 + "\\) ?",
    { t: "\\(" + keyT3 + "\\)", fb: "Exact. La puissance d'une puissance multiplie les exposants, et la loi du quotient soustrait l'exposant du diviseur." },
    pickExpr(cands3, "\\(" + keyT3 + "\\)", sigM(pfM(t.a * t.b, 4 - t.p))),
    "Commence par la puissance d'une puissance sur la base produit, puis utilise la loi du quotient : \\[ \\begin{aligned} " + expr3 + " &= \\frac{(" + t.a + "\\times " + t.b + ")^{4}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}} \\\\ &= (" + t.a + "\\times " + t.b + ")^{" + (4 - t.p) + "} \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyT3 + "\\)</b>. Pour vérifier, \\(" + keyT3 + " = " + fmtD(t.val) + "\\).",
    { mode: "topup-mixed-powpow",shape:"topup-mixed-powpow", a: t.a, b: t.b, p: t.p });
}, ["Divise l'expression en étapes : une loi à la fois, en commençant à l'intérieur des parenthèses.", "Applique d'abord la loi de la puissance d'un produit ou de la puissance d'un quotient, puis combine ce qui reste."]);

// French port, December 16, 2026 (G3, Jason's commission): the
// u3-combined-laws-evaluate entry the English bank has carried since
// the combined-laws build of December 8, 2026 (two compound groups are
// each simplified with the exponent laws, then combined by addition
// or subtraction), ported here under the standing mirror rule. The
// generator block was extracted programmatically from the English
// bank and only the prose was translated (stems, option feedback,
// worked solutions, hints), so the tuple spaces, the three modes
// (prodQuot, zeroTerm, negOne), the distractor rules and the
// signature exclusion behave identically. The negOne mode keeps its
// evaluate form, per the standing policy exception: powers of -1
// collapse to a sign and cannot carry four honest expression
// options.
// LEVELBASIS: u3-combined-laws-evaluate=simplify two compound groups by chaining the exponent laws, then combine the simplified groups with the given sign (3.12, 3.13, 3.14); the base -1 mode still evaluates, since powers of -1 collapse to a sign
/* December 16, 2026 (Jason's ruling, same pass as the u3-laws-mixed-eval
   conversion): the prodQuot and zeroTerm modes now ask which expression
   is equivalent, with the key the two groups simplified by the laws and
   combined with the given sign, not a number; an "Evaluate" stem let
   students bypass the laws by evaluating each group directly. The
   negOne mode stays in evaluate form: powers of -1 collapse to a sign,
   so an expression there takes only the values -2, 0 and 2 and cannot
   carry four non-colliding expression options honestly. Distractor
   exclusion is by symbolic signature (prime-exponent maps per group),
   so an error form that coincides with the simplified form on a deal
   is dropped for that deal. */
E("u3-combined-laws-evaluate", 3, ["3.12", "3.13", "3.14"], 2, "gen", function () {
  var mode = pick(["prodQuot", "zeroTerm", "negOne"]);
  if (mode === "prodQuot") {
    var list1 = [];
    for (var a = 2; a <= 5; a++) for (var b = 2; b <= 5; b++) {
      if (a === b) continue;
      for (var m = 1; m <= 3; m++) for (var n = 1; n <= 3; n++) for (var p = 2; p <= 3; p++) {
        var g1 = Math.pow(Math.pow(a, m) * Math.pow(b, n), p);
        if (g1 <= 390000) list1.push({ kind: "prod", a: a, b: b, m: m, n: n, p: p, v: g1 });
      }
    }
    var list2 = [];
    for (var c = 2; c <= 7; c++) for (var r = 2; r <= 6; r++) for (var s = 1; s < r; s++) for (var q = 2; q <= 3; q++) {
      var g2 = Math.pow(c, (r - s) * q);
      if (g2 <= 390000) list2.push({ kind: "quot", c: c, r: r, s: s, q: q, v: g2 });
    }
    function pf(num, e) {
      var map = {}, x = num;
      for (var pr = 2; pr * pr <= x; pr++) {
        if (x % pr === 0) { var cnt = 0; while (x % pr === 0) { x /= pr; cnt++; } map[pr] = (map[pr] || 0) + cnt * e; }
      }
      if (x > 1) map[x] = (map[x] || 0) + e;
      return map;
    }
    function mergeMap(m1, m2) { var o = {}; for (var k in m1) o[k] = m1[k]; for (var k2 in m2) o[k2] = (o[k2] || 0) + m2[k2]; return o; }
    function sigOf(map) { return Object.keys(map).sort(function (u, v) { return u - v; }).map(function (k) { return k + "^" + map[k]; }).join("*"); }
    function origG(t) {
      return t.kind === "prod"
        ? "(" + t.a + "^{" + t.m + "}\\times " + t.b + "^{" + t.n + "})^{" + t.p + "}"
        : "(" + t.c + "^{" + t.r + "}\\div " + t.c + "^{" + t.s + "})^{" + t.q + "}";
    }
    function stageG(t) {
      return t.kind === "prod"
        ? "(" + t.a + "^{" + (t.m * t.p) + "}\\times " + t.b + "^{" + (t.n * t.p) + "})"
        : "(" + t.c + "^{" + (t.r - t.s) + "})^{" + t.q + "}";
    }
    function simpG(t) {
      return t.kind === "prod"
        ? "(" + t.a + "^{" + (t.m * t.p) + "}\\times " + t.b + "^{" + (t.n * t.p) + "})"
        : t.c + "^{" + ((t.r - t.s) * t.q) + "}";
    }
    function keyMapG(t) {
      return t.kind === "prod" ? mergeMap(pf(t.a, t.m * t.p), pf(t.b, t.n * t.p)) : pf(t.c, (t.r - t.s) * t.q);
    }
    function errG(t, rule) {
      if (t.kind === "prod") {
        if (rule === "powAdd") return { text: "(" + t.a + "^{" + (t.m + t.p) + "}\\times " + t.b + "^{" + (t.n + t.p) + "})", map: mergeMap(pf(t.a, t.m + t.p), pf(t.b, t.n + t.p)) };
        if (rule === "outerOne") return { text: "(" + t.a + "^{" + (t.m * t.p) + "}\\times " + t.b + "^{" + t.n + "})", map: mergeMap(pf(t.a, t.m * t.p), pf(t.b, t.n)) };
        if (rule === "outerDrop") return { text: "(" + t.a + "^{" + t.m + "}\\times " + t.b + "^{" + t.n + "})", map: mergeMap(pf(t.a, t.m), pf(t.b, t.n)) };
        return { text: "(" + t.a + "\\times " + t.b + ")^{" + (t.m * t.n * t.p) + "}", map: pf(t.a * t.b, t.m * t.n * t.p) };
      }
      if (rule === "powAdd") return { text: t.c + "^{" + ((t.r - t.s) + t.q) + "}", map: pf(t.c, (t.r - t.s) + t.q) };
      if (rule === "outerOne") { if (t.r % t.s !== 0) return null; return { text: t.c + "^{" + ((t.r / t.s) * t.q) + "}", map: pf(t.c, (t.r / t.s) * t.q) }; }
      if (rule === "outerDrop") return { text: t.c + "^{" + (t.r - t.s) + "}", map: pf(t.c, t.r - t.s) };
      return { text: t.c + "^{" + (t.r * t.s * t.q) + "}", map: pf(t.c, t.r * t.s * t.q) };
    }
    var t1, t2, isSum, valA, tries = 0;
    do {
      t1 = pick(list1); t2 = pick(list2); isSum = pick([true, false]);
      valA = isSum ? t1.v + t2.v : Math.abs(t1.v - t2.v);
      tries++;
    } while (valA > 400000 && tries < 30);
    if (valA > 400000) { isSum = false; valA = Math.abs(t1.v - t2.v); }
    var F = t1, S = t2;
    if (!isSum && t2.v > t1.v) { F = t2; S = t1; }
    var opA = isSum ? "+" : "-";
    var exprA = origG(F) + opA + origG(S);
    var keyExprA = simpG(F) + opA + simpG(S);
    var keySigA = sigOf(keyMapG(F)) + "|" + opA + "|" + sigOf(keyMapG(S));
    var stepsA = exprA + " &= " + stageG(F) + opA + stageG(S) + " \\\\ &= " + keyExprA;
    /* Expression distractors (December 16, 2026, replacing the December
       8, 2026 value distractors): each one applies a named error rule
       to one group (or to the combining step) and leaves the rest of
       the work correct. A candidate is dropped for the deal when its
       symbolic signature matches the key's or another taken option. */
    var candsA = [];
    function pushExprA(g1, g2, op, fb) {
      candsA.push({ t: g1.text + op + g2.text, sig: sigOf(g1.map) + "|" + op + "|" + sigOf(g2.map), fb: fb });
    }
    function grpForm(t, form) { return form === "key" ? { text: simpG(t), map: keyMapG(t) } : errG(t, form); }
    var kF = grpForm(F, "key"), kS = grpForm(S, "key");
    var eTmp;
    eTmp = grpForm(F, "powAdd"); if (eTmp) pushExprA(eTmp, kS, opA, "Cela additionne les exposants pour une puissance d'une puissance dans le premier groupe. Une puissance d'une puissance multiplie les exposants.");
    eTmp = grpForm(S, "powAdd"); if (eTmp) pushExprA(kF, eTmp, opA, "Cela additionne les exposants pour une puissance d'une puissance dans le deuxième groupe. Une puissance d'une puissance multiplie les exposants.");
    eTmp = grpForm(F, "outerOne"); if (eTmp) pushExprA(eTmp, kS, opA, F.kind === "prod" ? "Cela applique la puissance extérieure au premier facteur seulement du premier groupe. La puissance extérieure s'applique à chaque facteur à l'intérieur des parenthèses." : "Cela divise les exposants dans le premier groupe. Diviser des puissances soustrait les exposants.");
    eTmp = grpForm(S, "outerOne"); if (eTmp) pushExprA(kF, eTmp, opA, S.kind === "prod" ? "Cela applique la puissance extérieure au premier facteur seulement du deuxième groupe. La puissance extérieure s'applique à chaque facteur à l'intérieur des parenthèses." : "Cela divise les exposants dans le deuxième groupe. Diviser des puissances soustrait les exposants.");
    var prodT = F.kind === "prod" ? F : S, prodIsF = prodT === F;
    eTmp = grpForm(prodT, "innerMult"); if (eTmp) pushExprA(prodIsF ? eTmp : kF, prodIsF ? kS : eTmp, opA, "Cela fusionne les deux facteurs du groupe produit en une seule base et multiplie les exposants. Garde les deux bases séparées et applique la puissance extérieure à chaque exposant.");
    var quotT = F.kind === "quot" ? F : S, quotIsF = quotT === F;
    eTmp = grpForm(quotT, "innerMult"); if (eTmp) pushExprA(quotIsF ? eTmp : kF, quotIsF ? kS : eTmp, opA, "Cela multiplie les exposants dans le groupe quotient. Diviser des puissances soustrait les exposants.");
    eTmp = grpForm(F, "outerDrop"); if (eTmp) pushExprA(eTmp, kS, opA, "Cela laisse tomber la puissance extérieure du premier groupe, donc ce groupe n'est pas simplifié.");
    eTmp = grpForm(S, "outerDrop"); if (eTmp) pushExprA(kF, eTmp, opA, "Cela laisse tomber la puissance extérieure du deuxième groupe, donc ce groupe n'est pas simplifié.");
    pushExprA(kF, kS, isSum ? "-" : "+", isSum ? "Cela soustrait les deux groupes. L'expression les additionne." : "Cela additionne les deux groupes. L'expression soustrait le deuxième groupe du premier.");
    var paF2 = grpForm(F, "powAdd"), paS2 = grpForm(S, "powAdd");
    if (paF2 && paS2) pushExprA(paF2, paS2, opA, "Cela additionne les exposants pour une puissance d'une puissance dans les deux groupes. Une puissance d'une puissance multiplie les exposants.");
    var dsA = [], usedSigA = {}, usedTxtA = {};
    usedSigA[keySigA] = 1; usedTxtA["\\(" + keyExprA + "\\)"] = 1;
    for (var ci = 0; ci < candsA.length && dsA.length < 3; ci++) {
      var cd = candsA[ci], ct = "\\(" + cd.t + "\\)";
      if (usedSigA[cd.sig] || usedTxtA[ct]) continue;
      usedSigA[cd.sig] = 1; usedTxtA[ct] = 1;
      dsA.push({ t: ct, fb: cd.fb });
    }
    return mcq("Quelle expression est équivalente à \\(" + exprA + "\\) ?",
      { t: "\\(" + keyExprA + "\\)", fb: "Exact. Chaque groupe se simplifie avec les lois des exposants, et les groupes simplifiés se combinent avec le signe indiqué." }, dsA,
      "Simplifie chaque groupe entre parenthèses avec les lois des exposants : \\[ \\begin{aligned} " + stepsA + " \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyExprA + "\\)</b>.",
      { mode: "combined-prod-quot", first: F.kind, second: S.kind, sum: isSum });
  }
  if (mode === "zeroTerm") {
    var tuples = [];
    for (var a2 = 2; a2 <= 6; a2++) for (var p2 = 2; p2 <= 3; p2++) {
      for (var r2 = 2; r2 <= 6; r2++) for (var s2 = 1; s2 < r2; s2++) {
        var vq = Math.pow(a2, (r2 - s2) * p2);
        if (vq >= 4 && vq <= 20000) tuples.push({ kind: "quot", a: a2, x: r2, y: s2, e: r2 - s2, p: p2, v: vq });
      }
      for (var m2 = 1; m2 <= 3; m2++) for (var n2 = 1; n2 <= 3; n2++) {
        var vp = Math.pow(a2, (m2 + n2) * p2);
        if (vp >= 4 && vp <= 20000) tuples.push({ kind: "prod", a: a2, x: m2, y: n2, e: m2 + n2, p: p2, v: vp });
      }
    }
    var g = pick(tuples);
    var g1orig = g.kind === "quot"
      ? "(" + g.a + "^{" + g.x + "}\\div " + g.a + "^{" + g.y + "})^{" + g.p + "}"
      : "(" + g.a + "^{" + g.x + "}\\times " + g.a + "^{" + g.y + "})^{" + g.p + "}";
    var g1simp = "(" + g.a + "^{" + g.e + "})^{" + g.p + "}";
    var d = ri(2, 9), zkind = pick(["prod", "quot"]), zu, zv, g2orig;
    if (zkind === "prod") {
      zu = ri(1, 4); zv = ri(1, 4);
      g2orig = "(" + d + "^{" + zu + "}\\times " + d + "^{" + zv + "})^{0}";
    } else {
      zu = ri(2, 5); zv = ri(1, zu - 1);
      g2orig = "(" + d + "^{" + zu + "}\\div " + d + "^{" + zv + "})^{0}";
    }
    var isSumB = pick([true, false]);
    var opB = isSumB ? "+" : "-";
    var exprB = g1orig + opB + g2orig;
    var g1fin = g.a + "^{" + (g.e * g.p) + "}";
    /* December 17, 2026 (Jason's ruling on the set D695Z7 Question 5
       deal): the key is written in finished form, with the zero group
       evaluated to 1 (3^3 - 1, not 3^3 - 6^0). Distractors whose named
       error sits in the first group or the combining sign carry the
       same finished 1, so each differs from the key by its single
       named error only; the two distractors whose error IS the zero
       group keep their forms (read as 0, and the inside value with
       the zero power dropped). The signature token for the finished
       second term is ONE. The worked steps still pass through
       d^{0} on an intermediate line, since evaluating the zero
       power is assessed work, before the finished key. */
    var keyExprB = g1fin + opB + "1";
    var stepsB = exprB + " &= " + g1simp + opB + g2orig + " \\\\ &= " + g1fin + opB + d + "^{0}" + " \\\\ &= " + keyExprB;
    /* Expression distractors (December 16, 2026, replacing the December
       8, 2026 value distractors): the zero group read as 0, the zero
       group read as its inside value, and the main group's laws
       misapplied. Signatures are per group (the first group's exponent,
       the combining sign, the second group's form), and a candidate
       matching the key's signature is dropped for the deal. */
    var zIn = zkind === "prod" ? (zu + zv) : (zu - zv);
    var keySigB = (g.e * g.p) + "|" + opB + "|ONE";
    var keyValB = isSumB ? g.v + 1 : g.v - 1;
    function combB(firstVal, secondVal, sum) { return sum ? firstVal + secondVal : firstVal - secondVal; }
    var candsB = [
      { t: g1fin + opB + "0", v: g.v, sig: (g.e * g.p) + "|" + opB + "|ZERO", fb: "Cela traite le groupe avec la puissance 0 comme s'il donnait 0. Une base non nulle à la puissance 0 égale 1, donc ce groupe vaut 1." },
      { t: g1fin + opB + d + "^{" + zIn + "}", v: combB(g.v, Math.pow(d, zIn), isSumB), sig: (g.e * g.p) + "|" + opB + "|POW" + zIn, fb: "Cela laisse tomber la puissance 0 et garde la valeur à l'intérieur du deuxième groupe. Tout le deuxième groupe est élevé à la puissance 0, donc il vaut 1." },
      { t: g.a + "^{" + (g.e + g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, g.e + g.p), 1, isSumB), sig: (g.e + g.p) + "|" + opB + "|ONE", fb: "Cela additionne les exposants pour une puissance d'une puissance dans le premier groupe. Une puissance d'une puissance multiplie les exposants." },
      { t: g.a + "^{" + (g.e) + "}" + opB + "1", v: combB(Math.pow(g.a, g.e), 1, isSumB), sig: g.e + "|" + opB + "|ONE", fb: "Cela laisse tomber la puissance extérieure du premier groupe, donc ce groupe n'est pas simplifié." },
      { t: g1fin + (isSumB ? "-" : "+") + "1", v: combB(g.v, 1, !isSumB), sig: (g.e * g.p) + "|" + (isSumB ? "-" : "+") + "|ONE", fb: isSumB ? "Cela soustrait le deuxième groupe. L'expression additionne les deux groupes." : "Cela additionne le deuxième groupe. L'expression le soustrait." }
    ];
    if (g.kind === "quot") candsB.splice(3, 0, { t: g.a + "^{" + (g.x * g.y * g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, g.x * g.y * g.p), 1, isSumB), sig: (g.x * g.y * g.p) + "|" + opB + "|ONE", fb: "Cela multiplie les exposants en divisant des puissances dans le premier groupe. Diviser des puissances soustrait les exposants." });
    else if (g.x > g.y) candsB.splice(3, 0, { t: g.a + "^{" + ((g.x - g.y) * g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, (g.x - g.y) * g.p), 1, isSumB), sig: ((g.x - g.y) * g.p) + "|" + opB + "|ONE", fb: "Cela soustrait les exposants en multipliant des puissances dans le premier groupe. Multiplier des puissances additionne les exposants." });
    /* December 17, 2026, same pass: selection in this mode also
       excludes by value. Signatures alone let two distractors share
       a value on rare deals (for example 2^3 + 9^1 and 2^4 + 1 both
       give 17: the dropped-zero form against the power-of-a-power
       form), so a candidate whose value the key or an earlier taken
       option already carries is dropped for the deal. */
    var dsB = [], usedSigB = {}, usedTxtB = {}, usedValB = {};
    usedSigB[keySigB] = 1; usedTxtB["\\(" + keyExprB + "\\)"] = 1; usedValB[keyValB] = 1;
    for (var cj = 0; cj < candsB.length && dsB.length < 3; cj++) {
      var cdb = candsB[cj], ctb = "\\(" + cdb.t + "\\)";
      if (usedSigB[cdb.sig] || usedTxtB[ctb] || usedValB[cdb.v]) continue;
      usedSigB[cdb.sig] = 1; usedTxtB[ctb] = 1; usedValB[cdb.v] = 1;
      dsB.push({ t: ctb, fb: cdb.fb });
    }
    return mcq("Quelle expression est équivalente à \\(" + exprB + "\\) ?",
      { t: "\\(" + keyExprB + "\\)", fb: "Exact. Le premier groupe se simplifie avec les lois des exposants, et le deuxième groupe est une valeur non nulle à la puissance 0, ce qui donne 1." }, dsB,
      "Simplifie le premier groupe avec les lois des exposants. Le deuxième groupe est une valeur non nulle élevée à la puissance 0, donc il vaut 1: \\[ \\begin{aligned} " + stepsB + " \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyExprB + "\\)</b>.",
      { mode: "combined-zero-term", first: g.kind, zero: zkind, sum: isSumB, a: g.a, e: g.e, p: g.p });
  }
  var mC = ri(2, 5), nC = ri(2, 4);
  var e1 = mC * nC, v1 = (e1 % 2 === 0) ? 1 : -1;
  var kind2 = pick(["quot", "prod"]), rC, sC, pC = ri(2, 3), e2, g2mid;
  if (kind2 === "quot") {
    rC = ri(2, 5); sC = ri(1, rC - 1);
    e2 = (rC - sC) * pC;
    g2mid = "[(-1)^{" + (rC - sC) + "}]^{" + pC + "}";
  } else {
    rC = ri(1, 4); sC = ri(1, 4);
    e2 = (rC + sC) * pC;
    g2mid = "[(-1)^{" + (rC + sC) + "}]^{" + pC + "}";
  }
  var v2 = (Math.abs(e2) % 2 === 0) ? 1 : -1;
  var isSumC = pick([true, false]);
  var opC = isSumC ? "+" : "-";
  var valC = isSumC ? v1 + v2 : v1 - v2;
  var g1origC = "[(-1)^{" + mC + "}]^{" + nC + "}";
  var g2origC = kind2 === "quot"
    ? "[(-1)^{" + rC + "}\\div (-1)^{" + sC + "}]^{" + pC + "}"
    : "[(-1)^{" + rC + "}\\times (-1)^{" + sC + "}]^{" + pC + "}";
  var exprC = g1origC + opC + g2origC;
  var v2str = v2 < 0 ? "(" + v2 + ")" : String(v2);
  var stepsC = exprC + " &= (-1)^{" + e1 + "}" + opC + g2mid + " \\\\ &= (-1)^{" + e1 + "}" + opC + "(-1)^{" + e2 + "} \\\\ &= " + v1 + opC + v2str + " \\\\ &= " + fmt(valC);
  /* Bimodal twin distractors (December 8, 2026): sign slips on either
     group or both, and the inside exponents multiplied where the law
     combines them first. Any value of -2, -1, 0, 1 or 2 left over is
     itself a sign-error outcome in this mode, so the remaining values
     fill any gaps. */
  function combC(x, y) { return isSumC ? x + y : x - y; }
  var e2b = rC * sC * pC, v2b = (e2b % 2 === 0) ? 1 : -1;
  var e1b = mC + nC, v1b = (e1b % 2 === 0) ? 1 : -1;
  var candsC = [
    { v: combC(-v1, v2), fb: "Cela donne le mauvais signe pour le premier groupe. Vérifie si son exposant final est impair ou pair." },
    { v: combC(v1, -v2), fb: "Cela donne le mauvais signe pour le deuxième groupe. Vérifie si son exposant final est impair ou pair." },
    { v: combC(-v1, -v2), fb: "Cela donne le mauvais signe pour les deux groupes. Une puissance de -1 vaut -1 seulement quand l'exposant final est impair." },
    { v: combC(v1, v2b), fb: kind2 === "quot" ? "Cela multiplie les exposants intérieurs dans le deuxième groupe au lieu de les soustraire d'abord. Combine les exposants intérieurs avec la loi du quotient, puis applique la puissance extérieure." : "Cela multiplie les exposants intérieurs dans le deuxième groupe au lieu de les additionner d'abord. Combine les exposants intérieurs avec la loi du produit, puis applique la puissance extérieure." },
    { v: combC(v1b, v2), fb: "Cela additionne les exposants pour une puissance d'une puissance dans le premier groupe. Une puissance d'une puissance multiplie les exposants, et le signe suit la parité du résultat." }
  ];
  [2, 1, 0, -1, -2].forEach(function (fv) { candsC.push({ v: fv, fb: "C'est une erreur de signe avec une puissance de -1. Vérifie chaque exposant final : impair donne -1, pair donne 1." }); });
  var dsC = u3Pick3(valC, candsC);
  return mcq("Évalue \\(" + exprC + "\\). Simplifie d'abord chaque groupe entre parenthèses avec les lois des exposants, puis combine.",
    { t: fmt(valC), fb: "Exact. Une puissance de -1 vaut 1 quand l'exposant final est pair et -1 quand il est impair." }, dsC,
    "Une puissance de -1 vaut 1 quand l'exposant est pair et -1 quand l'exposant est impair. Ici, \\((-1)^{" + e1 + " a un exposant " + (e1 % 2 === 0 ? "pair" : "impair") + ", donc il égale " + v1 + ", and \\((-1)^{" + e2 + " a un exposant " + (Math.abs(e2) % 2 === 0 ? "pair" : "impair") + ", donc il égale " + v2 + ". Simplifie d'abord chaque groupe entre parenthèses avec les lois : \\[ \\begin{aligned} " + stepsC + " \\end{aligned} \\] Donc la valeur est <b>" + fmt(valC) + "</b>.",
    { mode: "combined-neg-one", second: kind2, sum: isSumC, m: mC, n: nC, r: rC, s: sC, p: pC });
}, ["Travaille sur un groupe entre parenthèses à la fois.", "Simplifie d'abord chaque groupe avec les lois des exposants, puis combine les deux groupes."]);

/* Level retagged 3 to 2, Nov 26, 2026 (Jason's ruling on a dealt
   instance): the question never asks the student to identify or
   explain the error, so the error framing can be ignored and the
   student simply applies the two exponent laws in sequence, a
   taught procedure; with a calculator allowed, just barely 2.
   December 16, 2026 (Jason's ruling on the (5^4)^2 / 5^4 deal): the
   error frame is stripped altogether. The stem is a direct
   simplification, the wrong-path result stays on as a distractor
   whose feedback names the misapplied law, and the level stays 2
   per the November ruling. Retagged 3.15 to 3.12 the same day:
   3.15 names identifying the error(s) in a given simplification,
   which this entry no longer presents (and the student was never
   asked to do); the work performed is 3.12, evaluating a given
   expression by applying the exponent laws. */
E("u3-error-two-laws", 3, ["3.12"], 2, "gen", function () {
  var fam = pick(["prod", "quot"]);
  var a = ri(2, 6), m = ri(2, 4), n = ri(2, 3), p = ri(2, 4);
  if (m === 2 && n === 2) n = 3;
  var err = ri(1, 2);
  var e1ok = m * n;
  var e1 = (err === 1) ? (m + n) : e1ok;
  var ec, e2, opSym, wrongPathFb, solLead;
  if (fam === "prod") {
    ec = e1ok + p;
    e2 = (err === 1) ? (e1 + p) : (e1ok * p);
    opSym = "\\times ";
    solLead = "Utilise d'abord la loi de la puissance d'une puissance, puis la loi du produit :";
    wrongPathFb = (err === 1)
      ? "Cela additionne les exposants dans la puissance d'une puissance. Une puissance d'une puissance multiplie ses exposants, ce qui donne \\(" + a + "^{" + e1ok + "}\\) à cette étape."
      : "Cela multiplie les exposants lors de la multiplication de puissances. La loi du produit les additionne, ce qui donne \\(" + a + "^{" + ec + "}\\).";
  } else {
    if (p >= e1ok) p = e1ok - 1;
    if (err === 1 && p >= e1) p = Math.max(1, e1 - 1);
    ec = e1ok - p;
    e2 = (err === 1) ? (e1 - p) : (e1ok + p);
    opSym = "\\div ";
    solLead = "Utilise d'abord la loi de la puissance d'une puissance, puis la loi du quotient :";
    wrongPathFb = (err === 1)
      ? "Cela additionne les exposants dans la puissance d'une puissance. Une puissance d'une puissance multiplie ses exposants, ce qui donne \\(" + a + "^{" + e1ok + "}\\) à cette étape."
      : "Cela additionne les exposants lors de la division ; la loi du quotient les soustrait, ce qui donne \\(" + a + "^{" + ec + "}\\).";
  }
  var expr = "((" + a + "^{" + m + "})^{" + n + "}" + opSym + a + "^{" + p + "})";
  var prompt = "Simplifie \\(" + expr + "\\). Écris le résultat comme une seule puissance.";
  var pool = [
    { v: e2, fb: wrongPathFb },
    { v: (fam === "prod") ? (e1ok - p) : (e1ok + p), fb: (fam === "prod")
      ? "Cela soustrait les exposants à l'étape du produit. Multiplier des puissances de même base additionne les exposants."
      : "Cela additionne les exposants lors de la division ; la loi du quotient les soustrait." },
    { v: m + n + p, fb: "Cela additionne tous les exposants. Une puissance d'une puissance multiplie ses exposants." },
    { v: ec + 1, fb: "C'est un de trop. Refais les deux étapes de lois avec soin." },
    { v: ec - 1, fb: "C'est un de moins. Refais les deux étapes de lois avec soin." },
    { v: e1ok, fb: "Cela arrête après la puissance d'une puissance. La deuxième loi doit encore être appliquée pour terminer." }
  ];
  var ds = [], seen = {}; seen[String(ec)] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) {
    if (pool[i].v > 0 && !seen[String(pool[i].v)]) { seen[String(pool[i].v)] = 1; ds.push({ t: "\\(" + a + "^{" + pool[i].v + "}\\)", fb: pool[i].fb }); }
  }
  var step2ok = a + "^{" + e1ok + "}" + opSym + a + "^{" + p + "} &= " + a + "^{" + ec + "}";
  return mcq(prompt,
    { t: "\\(" + a + "^{" + ec + "}\\)", fb: "Exact. La puissance d'une puissance multiplie ses exposants, et " + (fam === "prod" ? "la loi du produit additionne" : "la loi du quotient soustrait") + " le dernier exposant." }, ds,
    solLead + " \\[ \\begin{aligned} ((" + a + "^{" + m + "})^{" + n + "} &= " + a + "^{" + e1ok + "} \\\\ " + step2ok + " \\end{aligned} \\] Donc le résultat simplifié est <b>\\(" + a + "^{" + ec + "}\\)</b>.",
    { mode: "topup-error-" + fam + "-" + err,shape:({"topup-error-prod-1":"product law","topup-error-prod-2":"product law","topup-error-quot-1":"quotient law","topup-error-quot-2":"quotient law"})[("topup-error-" + fam + "-" + err)], a: a, m: m, n: n, p: p });
}, ["Applique une loi à la fois : la puissance d'une puissance d'abord, puis la loi du produit ou du quotient.", "Commence par la puissance d'une puissance, puis applique la deuxième loi à ton résultat."]);


/* Level 2 lane build, December 3, 2026 (Unit 3 deepening): one new
   Level 2 entry for each Unit 3 code that had no Level 2 carrier
   (3.4, 3.6, 3.7, 3.9, 3.10, 3.11). Each entry works the code's
   taught treatment in two steps, at Level 2. */
// LEVELBASIS: u3-cube-volume-face=read one power model two ways (the cube power for the volume, the square power for one face) and evaluate both readings (3.4)
// December 16, 2026 (French mirror of the English fix): the options now give the two answers as
// powers of the edge (cube for the volume, square for the face), and the values move into the
// solution as the check.
E("u3-cube-volume-face", 3, ["3.4"], 2, "gen", function () {
  var b = ri(2, 4);
  var vol = b * b * b, face = b * b;
  var volFirst = Math.random() < 0.5;
  var volPow = "\\(" + b + "^{3}\\)", facePow = "\\(" + b + "^{2}\\)";
  var swapVolPow = "\\(3^{" + b + "}\\)", swapFacePow = "\\(2^{" + b + "}\\)";
  function pair(v, f) { return volFirst ? v + " unités cubes et " + f + " unités carrées" : f + " unités carrées et " + v + " unités cubes"; }
  var prompt = "Le modèle montre un cube d'arête " + b + " unités. " + (volFirst ? "Quel est le volume du cube, et quelle est l'aire d'une face ?" : "Quelle est l'aire d'une face du cube, et quel est le volume du cube ?");
  var q = mcq(prompt,
    { t: pair(volPow, facePow), fb: "Exact. L'arête est la base : trois dimensions donnent le volume comme la puissance cube, et deux donnent l'aire d'une face comme la puissance carrée." },
    [
      { t: pair(facePow, volPow), fb: "Cela échange les deux puissances. Le volume utilise l'arête trois fois, donc son exposant est 3 ; l'aire d'une face l'utilise deux fois, donc son exposant est 2." },
      { t: pair(swapVolPow, swapFacePow), fb: "Cela intervertit la base et l'exposant. L'arête est la base ; le nombre de dimensions est l'exposant." },
      { t: pair(volPow, volPow), fb: "Cela utilise la puissance cube pour les deux. Une face est un carré plat, donc sa puissance a l'exposant 2, pas 3." }
    ],
    "Lis la base à partir de l'arête et l'exposant à partir des dimensions, et vérifie en développant : \\[ \\begin{aligned} \\text{volume} &= " + b + "\\times " + b + "\\times " + b + " = " + vol + " \\\\ \\text{aire d'une face} &= " + b + "\\times " + b + " = " + face + " \\end{aligned} \\] Le volume est la puissance cube \\(" + b + "^{3}\\) et l'aire d'une face est la puissance carrée \\(" + b + "^{2}\\). Donc les deux réponses sont <b>" + pair(volPow, facePow) + "</b>.",
    { mode: "cube-volume-face", b: b, volFirst: volFirst });
  return u3tFig(q, u3tCube(b, "unités"));
}, ["Lis d'abord l'arête du cube. Cette arête est la base des deux puissances.", "Compte les dimensions : trois pour le volume du cube, deux pour l'aire d'une face."]);

// LEVELBASIS: u3-expansion-value=express a power as repeated multiplication, then evaluate the expansion (3.6)
E("u3-expansion-value", 3, ["3.6"], 2, "gen", function () {
  var neg = Math.random() < 0.5;
  var b = neg ? ri(2, 5) : ri(2, 9), e = ri(2, 4);
  var base = neg ? -b : b, val = Math.pow(base, e);
  var factor = neg ? "(-" + b + ")" : "" + b;
  var powerInner = factor + "^{" + e + "}";
  function expOf(count) { var parts = []; for (var i = 0; i < count; i++) parts.push(factor); return parts.join("\\times "); }
  function opt(count, v) { return "\\(" + expOf(count) + " = " + fmtD(v) + "\\)"; }
  return mcq("Comment écrit-on \\(" + powerInner + "\\) comme multiplication répétée, et quelle est sa valeur ?",
    { t: opt(e, val), fb: "Exact. La base se répète autant de fois que l'exposant l'indique, et la multiplication donne la valeur montrée." },
    [
      { t: opt(e - 1, val), fb: "Cela utilise un facteur de moins. Compte l'exposant." },
      { t: opt(e + 1, val), fb: "Cela utilise un facteur de trop. Compte l'exposant." },
      { t: opt(e, -val), fb: "Cela donne le mauvais signe pour la valeur. Multiplie les facteurs de la multiplication pour vérifier." }
    ],
    "La base est \\(" + factor + "\\) et l'exposant est \\(" + e + "\\), donc écris la base comme facteur \\(" + e + "\\) fois et multiplie : \\[ \\begin{aligned} " + powerInner + " &= " + expOf(e) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc la multiplication répétée et sa valeur sont <b>" + opt(e, val) + "</b>.",
    { mode: "expansion-value-" + (neg ? "neg" : "pos"), b: b, e: e });
}, ["Écris la base comme facteur autant de fois que l'exposant l'indique.", "Multiplie les facteurs de ta multiplication deux à la fois pour obtenir la valeur."]);

// LEVELBASIS: u3-repeated-to-value=express repeated multiplication as a single power, then evaluate the power (3.7)
E("u3-repeated-to-value", 3, ["3.7"], 2, "gen", function () {
  var neg = Math.random() < 0.5;
  var b = neg ? ri(2, 6) : ri(2, 7), c = ri(2, 4);
  while (b === c) { b = neg ? ri(2, 6) : ri(2, 7); }
  var base = neg ? -b : b, val = Math.pow(base, c);
  var factor = neg ? "(-" + b + ")" : "" + b;
  var shown = u3tMult(factor, c);
  var powerInner = factor + "^{" + c + "}";
  var swapFactor = neg ? "(-" + c + ")" : "" + c;
  var swapInner = swapFactor + "^{" + b + "}";
  var swapVal = Math.pow(neg ? -c : c, b);
  var upInner = factor + "^{" + (c + 1) + "}";
  return mcq("Comment écrit-on " + shown + " comme une seule puissance, et quelle est sa valeur ?",
    { t: "\\(" + powerInner + " = " + fmtD(val) + "\\)", fb: "Exact. Le facteur répété est la base, le nombre de facteurs est l'exposant, et la puissance donne la valeur montrée." },
    [
      { t: "\\(" + swapInner + " = " + fmtD(swapVal) + "\\)", fb: "Cela échange la base et le nombre de facteurs." },
      { t: "\\(" + powerInner + " = " + fmtD(-val) + "\\)", fb: "Cela donne le mauvais signe pour la valeur. Multiplie les facteurs montrés pour vérifier." },
      { t: "\\(" + upInner + " = " + fmtD(Math.pow(base, c + 1)) + "\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." }
    ],
    "Il y a \\(" + c + "\\) facteurs, et chaque facteur est \\(" + factor + "\\), donc la puissance est \\(" + powerInner + "\\). Multiplie-la : \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + fmtD(val) + " \\end{aligned} \\] Donc la puissance unique et sa valeur sont <b>\\(" + powerInner + " = " + fmtD(val) + "\\)</b>.",
    { mode: "repeated-to-value-" + (neg ? "neg" : "pos"), b: b, c: c });
}, ["Compte d'abord les facteurs. Ce nombre devient l'exposant.", "Écris le facteur répété comme base, puis multiplie les facteurs pour obtenir la valeur."]);

// December 16, 2026 (French mirror of the English fix under Jason's pattern-preamble ruling): the
// pattern preamble is removed. The preamble walked the student through the values of descending
// powers, so the division pattern did the reasoning the question then asked for; the stem now asks
// directly, and the level drops 2 to 1.
// LEVELBASIS: u3-pattern-then-sum=recall that a nonzero base to the power 0 is 1, evaluate the square, and add the two values (3.9)
E("u3-pattern-then-sum", 3, ["3.9"], 1, "gen", function () {
  var a = pick([2, 3, 4, 5, 6, 7, 8, 9, 10, -2, -3, -4, -5]);
  var neg = a < 0;
  var baseTxt = neg ? "(" + a + ")" : "" + a;
  var v2 = a * a, key = 1 + v2;
  var ds = u3Pick3(key, [
    { v: v2, fb: "Cela omet la puissance zéro. \\(" + baseTxt + "^{0}\\) vaut 1, et elle compte quand même." },
    { v: v2 + a, fb: "Cela donne à la puissance zéro la mauvaise valeur. Pour toute base non nulle, la puissance 0 vaut 1." },
    { v: v2 - 1, fb: "Cela soustrait la valeur de la puissance zéro. La puissance zéro vaut 1, et la question additionne les deux valeurs." },
    { v: 2 * v2, fb: "Cela utilise la valeur du carré pour les deux puissances. La puissance zéro vaut 1, pas la valeur du carré." }
  ]);
  return mcq("Que vaut \\(" + baseTxt + "^{0}+" + baseTxt + "^{2}\\) ?",
    { t: fmtD(key), fb: "Exact. Une base non nulle à la puissance 0 vaut 1, et l'addition de la valeur du carré donne le total." }, ds,
    "Évalue chaque puissance directement. Toute base non nulle à la puissance 0 vaut 1 : \\[ \\begin{aligned} " + baseTxt + "^{0} &= 1 \\\\ " + baseTxt + "^{2} &= " + fmtD(v2) + " \\\\ " + baseTxt + "^{0}+" + baseTxt + "^{2} &= 1+" + fmtD(v2) + " \\\\ &= " + fmtD(key) + " \\end{aligned} \\] Donc la somme est <b>" + fmtD(key) + "</b>.",
    { mode: "pattern-then-sum-" + (neg ? "neg" : "pos"), a: a });
}, ["Toute base non nulle à la puissance 0 vaut 1.", "Trouve d'abord la valeur de chaque puissance, puis additionne les deux valeurs."]);

// LEVELBASIS: u3-evaluate-two-bases=expand two powers with different bases as repeated multiplication and multiply the two expansions (3.10)
/* December 16, 2026 (French mirror of the English conversion under Jason's ruling): converted
   from numq to mcq. The key is the repeated-multiplication expansion (the form chosen for this
   entry, used on every deal), never the evaluated value and never the combined single-power
   shortcut, which is equivalent on every deal and so is also barred from the distractors.
   Equivalence is judged symbolically, by factor structure and sign. The entry keeps its CR marks
   through a class a bimodal twin registered the same day (see the header lists): the stripped
   form asks for the expansion in writing. */
E("u3-evaluate-two-bases", 3, ["3.10"], 2, "gen", function () {
  function reps(base, n) {
    var out = [];
    for (var i = 0; i < n; i++) out.push(base < 0 ? "(" + base + ")" : "" + base);
    return out.join("\\times ");
  }
  function powVal(base, n) { var v = 1; for (var i = 0; i < n; i++) v *= base; return v; }
  var kind = pick(["pos", "negf"]);
  var b1, e1, b2, e2;
  if (kind === "pos") {
    var pr = pick([[2, 3], [3, 2], [2, 4], [4, 2], [3, 3], [5, 2], [2, 5]]);
    b1 = pr[0]; e1 = pr[1]; b2 = pr[0] + ri(1, 3); e2 = pr[1];
    if (b2 === b1) b2 = b1 + 1;
  } else {
    b1 = -ri(2, 4); e1 = pick([2, 3]); b2 = ri(2, 4); e2 = e1;
  }
  var expr = (b1 < 0 ? "(" + b1 + ")" : "" + b1) + "^{" + e1 + "}\\times " + b2 + "^{" + e2 + "}";
  var keyForm = reps(b1, e1) + "\\times " + reps(b2, e2);
  var swappedForm = reps(b2, e2) + "\\times " + reps(b1, e1);
  var combinedForm = reps(b1 * b2, e1);
  function shortRep(base, n, keep) {
    var out = [];
    for (var i = 0; i < keep; i++) out.push(base < 0 ? "(" + base + ")" : "" + base);
    if (n > keep) out.push(base < 0 ? "(" + base + ")^{" + (n - keep) + "}" : "" + base + "^{" + (n - keep) + "}");
    return out.join("\\times ");
  }
  var cands = [
    { f: swappedForm, fb: "Cela intervertit les deux bases. Chaque base garde son propre nombre de facteurs." },
    { f: reps(b1, e1) + "\\times " + reps(b2, e2 + 1), fb: "Cela compte un facteur " + b2 + " de trop. \\(" + b2 + "^{" + e2 + "}\\) a exactement " + e2 + " facteurs." },
    { f: reps(b1, e1 + 1) + "\\times " + reps(b2, e2), fb: "Cela compte un facteur " + (b1 < 0 ? "(" + b1 + ")" : b1) + " de trop. La première puissance a exactement " + e1 + " facteurs." },
    { f: shortRep(b1, e1, e1 - 1) + "\\times " + reps(b2, e2), fb: "Cela laisse le dernier facteur de la première puissance sous forme de puissance. Le développement complet écrit chaque facteur." },
    { f: reps(b1, e1) + "\\times " + shortRep(b2, e2, e2 - 1), fb: "Cela laisse le dernier facteur de la deuxième puissance sous forme de puissance. Le développement complet écrit chaque facteur." },
    { f: reps(Math.abs(b1), e1) + "\\times " + reps(b2, e2), fb: "Cela enlève le signe négatif de la première base. La base négative reste dans chaque facteur." },
    { f: combinedForm, fb: "Cela combine les deux puissances en une seule avant de développer. Les deux bases sont différentes, donc chaque puissance se développe séparément." }
  ];
  var ds = [], seenF = {};
  seenF[keyForm] = 1;
  for (var i = 0; i < cands.length && ds.length < 3; i++) {
    if (!seenF[cands[i].f]) { seenF[cands[i].f] = 1; ds.push({ t: "\\(" + cands[i].f + "\\)", fb: cands[i].fb }); }
  }
  var v1 = powVal(b1, e1), v2 = powVal(b2, e2), val = v1 * v2;
  var sol = "Développe chaque puissance comme une multiplication répétée, puis multiplie les deux développements : \\[ \\begin{aligned} " + expr + " &= (" + reps(b1, e1) + ")\\times (" + reps(b2, e2) + ") \\\\ &= " + fmtD(v1) + "\\times " + fmtD(v2) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc l'expression équivalente est <b>\\(" + keyForm + "\\)</b>.";
  return mcq("Quelle expression est équivalente à \\(" + expr + "\\) ?", { t: "\\(" + keyForm + "\\)", fb: "Exact. Chaque puissance se développe en ses propres facteurs répétés." }, ds, sol, { mode: "eval-two-bases-" + kind, shape: "eval-two-bases-" + kind });
}, ["Un exposant indique combien de fois la base apparaît comme facteur.", "Développe chaque puissance séparément, puis joins les deux développements par une multiplication."]);

// LEVELBASIS: u3-test-the-claim=explain an exponent law from the count of factors in its repeated multiplication expansion (3.11)
E("u3-test-the-claim", 3, ["3.11"], 2, "gen", function () {
  var law = pick(["product", "quotient", "power"]);
  var a = ri(2, 9), m, n, count, exprInner, prompt, solBody, ds;
  function expOf(c) { var parts = []; for (var i = 0; i < c; i++) parts.push("" + a); return parts.join("\\times "); }
  function opt(c, e) { return c + " facteurs, \\(" + a + "^{" + e + "}\\)"; }
  if (law === "product") {
    m = ri(2, 5); n = ri(2, 5); if (m === 2 && n === 2) n = 3; count = m + n;
    exprInner = a + "^{" + m + "}\\times " + a + "^{" + n + "}";
    prompt = "Pour expliquer la loi du produit, un élève développe \\(" + exprInner + "\\) comme multiplication répétée. Combien de facteurs de \\(" + a + "\\) la multiplication contient-elle, et quelle puissance unique est égale à \\(" + exprInner + "\\) ?";
    solBody = "Développe les deux puissances et compte chaque facteur : \\[ \\begin{aligned} " + exprInner + " &= " + expOf(m) + "\\times " + expOf(n) + " \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] La multiplication contient \\(" + count + "\\) facteurs de \\(" + a + "\\). C'est la loi du produit : multiplier des puissances de même base additionne les exposants.";
    ds = [
      { t: opt(m * n, m * n), fb: "Cela multiplie les exposants. Compte plutôt les facteurs de la multiplication." },
      { t: opt(count, m * n), fb: "Le nombre de facteurs est exact, mais la puissance unique ne multiplie pas les exposants. Le nombre de facteurs est lui-même le nouvel exposant." },
      { t: opt(m * n, count), fb: "La puissance unique est exacte, mais son exposant vient du nombre de facteurs, pas d'une multiplication." }
    ];
  } else if (law === "quotient") {
    m = ri(3, 6); n = ri(2, 4); if (n >= m - 1) n = m - 2;
    count = m - n;
    exprInner = a + "^{" + m + "}\\div " + a + "^{" + n + "}";
    prompt = "Pour expliquer la loi du quotient, un élève développe \\(" + exprInner + "\\) comme multiplication répétée et simplifie les facteurs qui apparaissent en haut et en bas. Combien de facteurs de \\(" + a + "\\) reste-t-il, et quelle puissance unique est égale à \\(" + exprInner + "\\) ?";
    solBody = "Développe le haut et le bas, puis simplifie les \\(" + n + "\\) facteurs qui apparaissent dans les deux : \\[ \\begin{aligned} " + exprInner + " &= \\frac{" + expOf(m) + "}{" + expOf(n) + "} \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] Il reste \\(" + count + "\\) facteurs de \\(" + a + "\\). C'est la loi du quotient : diviser des puissances de même base soustrait les exposants.";
    ds = [
      { t: opt(m + n, m + n), fb: "Cela additionne les exposants. Simplifie les facteurs communs, puis compte ceux qui restent." },
      { t: opt(count, m + n), fb: "Le nombre de facteurs restants est exact, mais la puissance unique soustrait les exposants au lieu de les additionner." },
      { t: opt(m * n, m * n), fb: "Cela multiplie les exposants. Développe le haut et le bas, puis simplifie." }
    ];
  } else {
    m = ri(2, 4); n = ri(2, 3); if (m === 2 && n === 2) n = 3; count = m * n;
    exprInner = "(" + a + "^{" + m + "})^{" + n + "}";
    var groups = [];
    for (var g = 0; g < n; g++) groups.push("(" + expOf(m) + ")");
    prompt = "Pour expliquer la loi de la puissance d'une puissance, un élève développe \\(" + exprInner + "\\) comme multiplication répétée. Combien de facteurs de \\(" + a + "\\) la multiplication contient-elle, et quelle puissance unique est égale à \\(" + exprInner + "\\) ?";
    solBody = "L'exposant extérieur donne \\(" + n + "\\) groupes de \\(" + m + "\\) facteurs : \\[ \\begin{aligned} " + exprInner + " &= " + groups.join("\\times ") + " \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] La multiplication contient \\(" + count + "\\) facteurs de \\(" + a + "\\). C'est la loi de la puissance d'une puissance : une puissance d'une puissance multiplie les exposants.";
    ds = [
      { t: opt(m + n, m + n), fb: "Cela additionne les exposants. La multiplication contient des groupes répétés : multiplie pour compter les facteurs." },
      { t: opt(count, m + n), fb: "Le nombre de facteurs est exact, mais la puissance unique multiplie les exposants au lieu de les additionner." },
      { t: opt(m + n, count), fb: "La puissance unique est exacte, mais son exposant vient du produit des groupes, pas d'une addition." }
    ];
  }
  return mcq(prompt,
    { t: opt(count, count), fb: "Exact. Compter les facteurs de la multiplication donne l'exposant de la puissance unique." }, ds,
    solBody + " Donc la réponse est <b>" + opt(count, count) + "</b>.",
    { mode: "claim-" + law,shape:("claim-" + law), a: a, m: m, n: n });
}, ["Développe chaque puissance comme multiplication répétée avant de compter quoi que ce soit.", "Compte les facteurs de la base dans la multiplication. Ce nombre est l'exposant de la puissance unique."]);
