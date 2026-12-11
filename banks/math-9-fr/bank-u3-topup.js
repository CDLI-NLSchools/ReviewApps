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
// BIMODAL: u3-repeated-product-form=b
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
  var stem = pick([
    "Comment écrit-on \\(" + powerInner + "\\) comme multiplication répétée ?",
    "Quelle multiplication répétée est égale à \\(" + powerInner + "\\)?",
    "Exprime \\(" + powerInner + "\\) comme multiplication répétée. Quel choix le montre ?"
  ]);
  return mcq(stem,
    { t: correct, fb: "Exact. Toute la base, signe compris, se répète autant de fois que l'exposant l'indique." }, ds,
    "La base est \\(" + factor + "\\) et l'exposant est \\(" + e + "\\), donc écris la base comme facteur \\(" + e + "\\) fois : \\[ \\begin{aligned} " + powerInner + " &= " + correct.replace("\\(", "").replace("\\)", "") + " \\end{aligned} \\] Donc la multiplication répétée est <b>" + correct + "</b>.",
    { mode: "topup-repeated-" + mode, e: e });
}, ["L'exposant te dit combien de fois toute la base apparaît comme facteur.", "Écris la base exactement comme elle apparaît, parenthèses et signe compris, puis répète-la."]);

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
  var stem = pick([
    "Comment écrit-on " + shown + " comme une seule puissance ?",
    "Quelle puissance unique est égale à " + shown + " ?",
    "Exprime " + shown + " comme une seule puissance. Quel choix le montre ?"
  ]);
  return mcq(stem,
    { t: "\\(" + correctInner + "\\)", fb: "Exact. Le facteur répété est la base et le nombre de facteurs est l'exposant." }, ds,
    "Il y a \\(" + count + "\\) facteurs, et chaque facteur est \\(" + factor + "\\), donc la puissance est \\(" + correctInner + "\\). \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + correctInner + " \\end{aligned} \\] Donc la puissance unique est <b>\\(" + correctInner + "\\)</b>.",
    { mode: "topup-from-product-" + mode, count: count });
}, ["Compte d'abord les facteurs. Ce nombre devient l'exposant.", "Écris le facteur répété exactement comme base, signe compris, puis utilise ton nombre comme exposant."]);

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

E("u3-two-laws-context", 3, ["3.12"], 2, "gen", function () {
  var fam = pick(["prodquot", "powprod"]);
  if (fam === "prodquot") {
    var a = ri(2, 5), m = ri(2, 3), n = ri(2, 3), p = ri(1, 2);
    var tot = m + n - p, val = Math.pow(a, tot);
    var ctx = pick([
      "Un parterre de jardin rectangulaire mesure \\(" + a + "^{" + m + "}\\) mètres de long et \\(" + a + "^{" + n + "}\\) mètres de large. Son aire est le produit des deux longueurs. Le parterre est partagé également entre \\(" + a + "^{" + p + "}\\) jardiniers. Combien de mètres carrés chaque jardinier reçoit-il ?",
      "Une section de plancher utilise \\(" + a + "^{" + m + "}\\) carreaux dans chaque rangée et a \\(" + a + "^{" + n + "}\\) rangées en tout. Tous les carreaux sont rangés également dans \\(" + a + "^{" + p + "}\\) boîtes. Combien de carreaux y a-t-il dans chaque boîte ?",
      "Une imprimerie fait \\(" + a + "^{" + m + "}\\) cartes sur chaque feuille et imprime \\(" + a + "^{" + n + "}\\) feuilles. Les cartes sont groupées également en \\(" + a + "^{" + p + "}\\) paquets. Combien de cartes y a-t-il dans chaque paquet ?"
    ]);
    return numq(ctx, val, 0,
      "Multiplie d'abord avec la loi du produit, puis divise avec la loi du quotient : \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ " + a + "^{" + (m + n) + "}\\div " + a + "^{" + p + "} &= " + a + "^{" + tot + "} \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc la réponse est <b>" + fmtD(val) + "</b>.",
      { mode: "topup-context-prodquot",shape:"topup-context-prodquot", a: a, m: m, n: n, p: p });
  }
  var a2 = ri(2, 4), m2 = ri(2, 3), p2 = ri(1, 3);
  var tot2 = 2 * m2 + p2, val2 = Math.pow(a2, tot2);
  if (val2 > 90000) { p2 = 1; tot2 = 2 * m2 + p2; val2 = Math.pow(a2, tot2); }
  var ctx2 = pick([
    "Chaque jardinière carrée a des côtés de \\(" + a2 + "^{" + m2 + "}\\) mètres, donc l'aire d'une jardinière est le carré de son côté. Un parc a \\(" + a2 + "^{" + p2 + "}\\) jardinières identiques. Quelle est l'aire de la surface de toutes les jardinières, en mètres carrés ?",
    "Chaque autocollant carré a des côtés de \\(" + a2 + "^{" + m2 + "}\\) centimètres, donc l'aire d'un autocollant est le carré de son côté. Une feuille contient \\(" + a2 + "^{" + p2 + "}\\) autocollants identiques. Quelle est l'aire de la surface de tous les autocollants, en centimètres carrés ?",
    "Chaque parcelle de jardin carrée a des côtés de \\(" + a2 + "^{" + m2 + "}\\) mètres, donc l'aire d'une parcelle est le carré de son côté. Une école a \\(" + a2 + "^{" + p2 + "}\\) parcelles identiques. Quelle est l'aire de la surface de toutes les parcelles, en mètres carrés ?"
  ]);
  return numq(ctx2, val2, 0,
    "Mets le côté au carré avec la loi de la puissance d'une puissance, puis multiplie avec la loi du produit : \\[ \\begin{aligned} (" + a2 + "^{" + m2 + "})^{2} &= " + a2 + "^{" + (2 * m2) + "} \\\\ " + a2 + "^{" + (2 * m2) + "}\\times " + a2 + "^{" + p2 + "} &= " + a2 + "^{" + tot2 + "} \\\\ &= " + fmtD(val2) + " \\end{aligned} \\] Donc la réponse est <b>" + fmtD(val2) + "</b>.",
    { mode: "topup-context-powprod",shape:"topup-context-powprod", a: a2, m: m2, p: p2 });
}, ["Transforme d'abord le contexte en puissances d'une même base, puis choisis les lois.", "Écris le total comme un produit ou un quotient de puissances avant de calculer quoi que ce soit."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.12 names the performance; each deal chains the taught product, quotient and power of a power laws.
// LEVELBASIS: u3-laws-mixed-eval=evaluate by chaining the product, quotient and power laws (3.12)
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
  if (t.kind === "prodquot") {
    var expr = "\\frac{(" + t.a + "\\times " + t.b + ")^{" + t.n + "}}{" + t.a + "^{" + t.p + "}\\times " + t.b + "^{" + t.q + "}}";
    return numq("Calcule \\(" + expr + "\\).", t.val, 0,
      "Commence par la puissance d'un produit, puis utilise la loi du quotient sur chaque base : \\[ \\begin{aligned} " + expr + " &= \\frac{" + t.a + "^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.a + "^{" + t.p + "}\\times " + t.b + "^{" + t.q + "}} \\\\ &= " + t.a + "^{" + (t.n - t.p) + "}\\times " + t.b + "^{" + (t.n - t.q) + "} \\\\ &= " + fmtD(t.val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(t.val) + "</b>.",
      { mode: "topup-mixed-prodquot",shape:"topup-mixed-prodquot", a: t.a, b: t.b, n: t.n, p: t.p, q: t.q });
  }
  if (t.kind === "quotprod") {
    var expr2 = "\\frac{(" + t.big + "\\div " + t.b + ")^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}}";
    return numq("Calcule \\(" + expr2 + "\\).", t.val, 0,
      "Commence par la puissance d'un quotient, puis termine avec les lois du produit et du quotient : \\[ \\begin{aligned} " + expr2 + " &= \\frac{" + t.big + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}} \\\\ &= " + t.big + "^{" + (t.n - t.p) + "} \\\\ &= " + fmtD(t.val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(t.val) + "</b>.",
      { mode: "topup-mixed-quotprod",shape:"topup-mixed-quotprod", big: t.big, b: t.b, n: t.n, p: t.p });
  }
  var expr3 = "\\frac{((" + t.a + "\\times " + t.b + ")^{2})^{2}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}}";
  return numq("Calcule \\(" + expr3 + "\\).", t.val, 0,
    "Commence par la puissance d'une puissance sur la base produit, puis utilise la loi du quotient : \\[ \\begin{aligned} " + expr3 + " &= \\frac{(" + t.a + "\\times " + t.b + ")^{4}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}} \\\\ &= (" + t.a + "\\times " + t.b + ")^{" + (4 - t.p) + "} \\\\ &= " + fmtD(t.val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(t.val) + "</b>.",
    { mode: "topup-mixed-powpow",shape:"topup-mixed-powpow", a: t.a, b: t.b, p: t.p });
}, ["Divise l'expression en étapes : une loi à la fois, en commençant à l'intérieur des parenthèses.", "Applique d'abord la loi de la puissance d'un produit ou de la puissance d'un quotient, puis combine ce qui reste."]);

/* Level retagged 3 to 2, Nov 26, 2026 (Jason's ruling on a dealt
   instance): the question never asks the student to identify or
   explain the error, so the error framing can be ignored and the
   student simply applies the two exponent laws in sequence, a
   taught procedure; with a calculator allowed, just barely 2. */
E("u3-error-two-laws", 3, ["3.15"], 2, "gen", function () {
  var fam = pick(["prod", "quot"]);
  var a = ri(2, 6), m = ri(2, 4), n = ri(2, 3), p = ri(2, 4);
  if (m === 2 && n === 2) n = 3;
  var err = ri(1, 2);
  var e1ok = m * n;
  var e1 = (err === 1) ? (m + n) : e1ok;
  var ec, e2, opSym, errNote;
  if (fam === "prod") {
    ec = e1ok + p;
    e2 = (err === 1) ? (e1 + p) : (e1ok * p);
    opSym = "\\times ";
    errNote = (err === 1)
      ? "À l'étape 1, les exposants ont été additionnés, mais une puissance d'une puissance multiplie les exposants."
      : "À l'étape 2, les exposants ont été multipliés, mais la loi du produit additionne les exposants.";
  } else {
    if (p >= e1ok) p = e1ok - 1;
    if (err === 1 && p >= e1) p = Math.max(1, e1 - 1);
    ec = e1ok - p;
    e2 = (err === 1) ? (e1 - p) : (e1ok + p);
    opSym = "\\div ";
    errNote = (err === 1)
      ? "À l'étape 1, les exposants ont été additionnés, mais une puissance d'une puissance multiplie les exposants."
      : "À l'étape 2, les exposants ont été additionnés, mais la loi du quotient soustrait les exposants.";
  }
  var expr = "((" + a + "^{" + m + "})^{" + n + "}" + opSym + a + "^{" + p + "})";
  var prompt = "Un élève simplifie \\(" + expr + "\\) en deux étapes. Le calcul contient une erreur.<br>Étape 1 : \\((" + a + "^{" + m + "})^{" + n + "} = " + a + "^{" + e1 + "}\\)<br>Étape 2 : \\(" + a + "^{" + e1 + "}" + opSym + a + "^{" + p + "} = " + a + "^{" + e2 + "}\\)<br>Quel est le résultat simplifié correct, comme une seule puissance ?";
  var pool = [
    { v: e2, fb: "C'est le résultat du calcul montré, qui contient l'erreur." },
    { v: (fam === "prod") ? (e1ok - p) : (e1ok + p), fb: "Cela utilise la mauvaise loi à la deuxième étape. Vérifie si l'expression multiplie ou divise." },
    { v: m + n + p, fb: "Cela additionne tous les exposants. Une puissance d'une puissance multiplie ses exposants." },
    { v: ec + 1, fb: "C'est un de trop. Refais les deux étapes de lois avec soin." },
    { v: ec - 1, fb: "C'est un de moins. Refais les deux étapes de lois avec soin." },
    { v: e1ok, fb: "Cela arrête après la première étape. La deuxième loi doit encore être appliquée." }
  ];
  var ds = [], seen = {}; seen[String(ec)] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) {
    if (pool[i].v > 0 && !seen[String(pool[i].v)]) { seen[String(pool[i].v)] = 1; ds.push({ t: "\\(" + a + "^{" + pool[i].v + "}\\)", fb: pool[i].fb }); }
  }
  var step2ok = a + "^{" + e1ok + "}" + opSym + a + "^{" + p + "} &= " + a + "^{" + ec + "}";
  return mcq(prompt,
    { t: "\\(" + a + "^{" + ec + "}\\)", fb: "Exact. Tu as refait les deux étapes de lois et corrigé la loi mal appliquée." }, ds,
    errNote + " Le calcul correct est \\[ \\begin{aligned} ((" + a + "^{" + m + "})^{" + n + "}) &= " + a + "^{" + e1ok + "} \\\\ " + step2ok + " \\end{aligned} \\] Donc le résultat simplifié correct est <b>\\(" + a + "^{" + ec + "}\\)</b>.",
    { mode: "topup-error-" + fam + "-" + err,shape:({"topup-error-prod-1":"product law","topup-error-prod-2":"product law","topup-error-quot-1":"quotient law","topup-error-quot-2":"quotient law"})[("topup-error-" + fam + "-" + err)], a: a, m: m, n: n, p: p });
}, ["Refais la simplification toi-même, une loi à la fois, avant de regarder les choix.", "Commence par la puissance d'une puissance, puis applique la deuxième loi à ton propre résultat."]);


/* Level 2 lane build, December 3, 2026 (Unit 3 deepening): one new
   Level 2 entry for each Unit 3 code that had no Level 2 carrier
   (3.4, 3.6, 3.7, 3.9, 3.10, 3.11). Each entry works the code's
   taught treatment in two steps, at Level 2. */
// LEVELBASIS: u3-cube-volume-face=read one power model two ways (the cube power for the volume, the square power for one face) and evaluate both readings (3.4)
E("u3-cube-volume-face", 3, ["3.4"], 2, "gen", function () {
  var b = ri(2, 4);
  var vol = b * b * b, face = b * b;
  var volFirst = Math.random() < 0.5;
  function pair(v, f) { return volFirst ? v + " unités cubes et " + f + " unités carrées" : f + " unités carrées et " + v + " unités cubes"; }
  var prompt = "Le modèle montre un cube d'arête " + b + " unités. " + (volFirst ? "Quel est le volume du cube, et quelle est l'aire d'une face ?" : "Quelle est l'aire d'une face du cube, et quel est le volume du cube ?");
  var q = mcq(prompt,
    { t: pair(vol, face), fb: "Exact. L'arête est la base : trois dimensions donnent le volume et deux donnent l'aire d'une face." },
    [
      { t: pair(face, vol), fb: "Cela échange les deux valeurs. Le volume utilise l'arête trois fois, et l'aire d'une face l'utilise deux fois." },
      { t: pair(3 * b, face), fb: "Cela additionne l'arête trois fois pour le volume. Le volume multiplie l'arête par elle-même trois fois." },
      { t: pair(vol, b * (b - 1)), fb: "Cela calcule mal l'aire d'une face. Une face est une région carrée, donc multiplie l'arête par elle-même." }
    ],
    "Lis la base à partir de l'arête et l'exposant à partir des dimensions : \\[ \\begin{aligned} \\text{volume} &= " + b + "\\times " + b + "\\times " + b + " = " + vol + " \\\\ \\text{aire d'une face} &= " + b + "\\times " + b + " = " + face + " \\end{aligned} \\] Le volume est la puissance cube \\(" + b + "^{3}\\) et l'aire d'une face est la puissance carrée \\(" + b + "^{2}\\). Donc les deux valeurs sont <b>" + pair(vol, face) + "</b>.",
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

// LEVELBASIS: u3-pattern-then-sum=continue the division pattern to show a0 = 1, then combine with the square value from the pattern (3.9)
E("u3-pattern-then-sum", 3, ["3.9"], 2, "gen", function () {
  var neg = Math.random() < 0.5;
  var a = neg ? ri(2, 6) : ri(2, 9);
  var base = neg ? -a : a;
  var baseTxt = neg ? "(-" + a + ")" : "" + a;
  var v3 = Math.pow(base, 3), v2 = Math.pow(base, 2), v1 = base;
  var key = 1 + v2;
  var ds = u3Pick3(key, [
    { v: v2, fb: "Cela oublie la puissance d'exposant zéro. La régularité donne \\(" + baseTxt + "^{0}=1\\), et elle compte quand même." },
    { v: v2 + a, fb: "Cela utilise la base pour la puissance d'exposant zéro. Continue la régularité : la puissance d'exposant 1 divisée par la base donne 1." },
    { v: v2 - 1, fb: "Cela soustrait la valeur de la puissance d'exposant zéro. La régularité donne 1, et la question additionne les deux valeurs." },
    { v: 2 * v2, fb: "Cela utilise la valeur au carré pour les deux puissances. La puissance d'exposant zéro vaut 1, pas la valeur au carré." }
  ]);
  return mcq("Une régularité montre \\(" + baseTxt + "^{3}=" + fmtD(v3) + "\\), \\(" + baseTxt + "^{2}=" + fmtD(v2) + "\\) et \\(" + baseTxt + "^{1}=" + fmtD(v1) + "\\). Chaque étape vers le bas divise par \\(" + baseTxt + "\\). Quelle est la valeur de \\(" + baseTxt + "^{0}+" + baseTxt + "^{2}\\) ?",
    { t: fmtD(key), fb: "Exact. La régularité donne la puissance d'exposant zéro comme 1, et l'addition de la valeur au carré donne le total." }, ds,
    "Continue la régularité une étape de plus : \\[ \\begin{aligned} " + baseTxt + "^{1}\\div " + baseTxt + " &= " + fmtD(v1) + "\\div " + baseTxt + " \\\\ &= 1 \\end{aligned} \\] Donc \\(" + baseTxt + "^{0}=1\\). Additionne la valeur au carré de la régularité : \\[ \\begin{aligned} " + baseTxt + "^{0}+" + baseTxt + "^{2} &= 1+" + fmtD(v2) + " \\\\ &= " + fmtD(key) + " \\end{aligned} \\] Donc la somme est <b>" + fmtD(key) + "</b>.",
    { mode: "pattern-then-sum-" + (neg ? "neg" : "pos"), a: a });
}, ["Continue la régularité une étape après la puissance d'exposant 1 pour trouver la puissance d'exposant zéro.", "Trouve d'abord la puissance d'exposant zéro, puis additionne la valeur au carré montrée dans la régularité."]);

// LEVELBASIS: u3-evaluate-two-bases=evaluate two powers with different bases, then multiply their values (3.10)
E("u3-evaluate-two-bases", 3, ["3.10"], 2, "gen", function () {
  var tuples = [];
  for (var a = 2; a <= 6; a++) for (var m = 2; m <= 3; m++) for (var b = 2; b <= 6; b++) for (var n = 2; n <= 3; n++) {
    if (a === b) continue;
    if (Math.pow(a, m) * Math.pow(b, n) <= 20000) { tuples.push([a, m, b, n, 1]); tuples.push([a, m, b, n, -1]); }
  }
  var t = pick(tuples), a2 = t[0], mm = t[1], b2 = t[2], nn = t[3], sgn = t[4];
  var A = sgn * a2, v1 = Math.pow(A, mm), v2 = Math.pow(b2, nn), val = v1 * v2;
  var aTxt = sgn < 0 ? "(-" + a2 + ")" : "" + a2;
  function expOf(f, c) { var parts = []; for (var i = 0; i < c; i++) parts.push(f); return parts.join("\\times "); }
  return numq("Calcule \\(" + aTxt + "^{" + mm + "}\\times " + b2 + "^{" + nn + "}\\).", val, 0,
    "Les bases sont différentes, donc aucune loi des exposants ne les combine. Calcule chaque puissance séparément d'abord : \\[ \\begin{aligned} " + aTxt + "^{" + mm + "} &= " + expOf(aTxt, mm) + " = " + fmtD(v1) + " \\\\ " + b2 + "^{" + nn + "} &= " + expOf("" + b2, nn) + " = " + fmtD(v2) + " \\\\ " + fmtD(v1) + "\\times " + fmtD(v2) + " &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
    { mode: "evaluate-two-bases", a: A, m: mm, b: b2, n: nn });
}, ["Les bases sont différentes, donc calcule chaque puissance séparément.", "Développe la première puissance, puis la deuxième, puis multiplie les deux valeurs."]);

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
