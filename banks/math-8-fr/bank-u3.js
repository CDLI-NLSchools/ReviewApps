// Math 8 (French) Unit 3 Operations with Fractions question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 883 to 1391).
// CRMARKS: u3-divide-mixed-cr=3
// CRMARKS: u3-divide-word-cr=2
// CRMARKS: u3-mixed-multistep-cr=3
// CRMARKS: u3-model-division-bar=3
// CRMARKS: u3-mult-div-chain-cr=2
// CRMARKS: u3-multiply-mixed-cr=3
// CRMARKS: u3-order-of-ops-fractions=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-model-frac-times-whole=2
// CRMARKS: u3-estimate-product-benchmark=2
// CRMARKS: u3-model-whole-div-frac=2
// CRMARKS: u3-multiply-two-fractions=2
// CRMARKS: u3-area-model-product=2
// CRMARKS: u3-context-multiply-expression=2
// CRMARKS: u3-estimate-quotient-benchmark=2
// CRMARKS: u3-divide-frac-by-frac=2
// CRMARKS: u3-context-divide-expression=2
// CRMARKS: u3-identify-operation=2
// CRMARKS: u3-successive-fractions=3
// CRMARKS: u3-estimate-reasoning-var=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-model-frac-times-whole=a
// BIMODAL: u3-estimate-product-benchmark=a
// BIMODAL: u3-model-whole-div-frac=a
// BIMODAL: u3-multiply-two-fractions=a
// BIMODAL: u3-area-model-product=a
// BIMODAL: u3-context-multiply-expression=b
// BIMODAL: u3-estimate-quotient-benchmark=a
// BIMODAL: u3-divide-frac-by-frac=a
// BIMODAL: u3-context-divide-expression=b
// BIMODAL: u3-identify-operation=a
// BIMODAL: u3-successive-fractions=a
// BIMODAL: u3-estimate-reasoning-var=a
/* TRANSLATOR NOTES
   Chunk: Math 8, Unit 3 (Les opérations sur les fractions), entries u3-*.
   Translated per RULES.md and GLOSSARY.md; guide terminology wins.

   Judgement calls (glossary silent or wording rebuilt):
   - Mixed number rendered "nombre fractionnaire" throughout, per the
     8e guide ("réécrire chaque nombre fractionnaire en fraction
     impropre"); improper fraction is "fraction impropre", proper
     fraction is "fraction propre", reciprocal is "réciproque" (the
     guide's "réciproque du diviseur").
   - "Lowest terms" rendered "sous sa forme la plus simple", after the
     guides' "plus simple expression".
   - Benchmark rendered "repère". Overlap rendered "chevauchement"
     per the glossary. Unit fraction rendered "fraction unitaire".
   - Entry u3-model-whole-div-frac: the thing list is rebuilt as full
     French noun phrases (entiers, pizzas entières, rubans entiers,
     litres de jus entiers) so agreement holds without the English
     "whole X" branch; the prompt then uses "chaque entier".
   - Entry u3-model-division-bar: the item list uses only feminine
     nouns (bande, corde, planche, ficelle) so "d'une X" and "la X est
     divisée" agree for every draw; servings rendered "portions".
   - Entry u3-identify-operation: operation names translated in the
     scenario table, the options array and the why map together
     (Addition, Soustraction, Multiplication, Division), so the
     displayed options and the lowercased solution text stay French.
   - Entry u3-estimate-quotient-benchmark: category labels translated
     (Moins de 1, Environ 1, Environ 2, Plus de 2); the solution
     lowercases the chosen label, which works the same in French.
   - Money in u3-successive-fractions: "$" + amount rewritten as
     amount + " $" in the prompt, the options, the feedback and the
     solution, per RULES.md.
   - Names kept unchanged (Maya). Context nouns rebuilt with neutral
     "on" where English used a gendered worker (baker, climber).

   FMT-GEOM lines left as fmt(: none. The two SVG helpers build only
   coordinates and carry no text labels and no fmt( calls. Every
   display fmt( became fmtD( (estimate-product solution, estimate-
   quotient solution, order-of-operations solutions, chain solution).

   Literal formatted numbers in static prose: none. No percent, no
   dollar literals, no thousands literals in static text; generated
   decimals go through fmtD. The decimal string built inside
   u3accepted is an accepted-answer form in code, not display text,
   and is left unchanged (the app accepts comma and point).

   Unsure about: nothing blocking.
*/
/* Unit 3: Operations with Fractions */
// Unit 3: Operations with Fractions (Math 8, NL). Entries only; helpers prefixed u3.
function u3gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u3red(n, d) { var g = u3gcd(n, d); return [n / g, d / g]; }
function u3disp(n, d) { var r = u3red(n, d); n = r[0]; d = r[1]; if (d === 1) return "\\(" + n + "\\)"; if (n < d) return "\\(" + FR(n, d) + "\\)"; var w = Math.floor(n / d), rem = n % d; if (rem === 0) return "\\(" + w + "\\)"; return "\\(" + w + FR(rem, d) + "\\)"; }
function u3plain(n, d) { var r = u3red(n, d); n = r[0]; d = r[1]; if (d === 1) return "" + n; if (n < d) return n + "/" + d; var w = Math.floor(n / d), rem = n % d; if (rem === 0) return "" + w; return w + " " + rem + "/" + d; }
function u3accepted(n, d) { var r = u3red(n, d); var rn = r[0], rd = r[1]; var out = []; if (rd === 1) { out.push("" + rn); return out; } out.push(rn + "/" + rd); out.push(rn + " / " + rd); var mix = u3plain(n, d); if (mix.indexOf(" ") >= 0) out.push(mix); var dd = rd; while (dd % 2 === 0) dd /= 2; while (dd % 5 === 0) dd /= 5; if (dd === 1) { var v = rn / rd; out.push(("" + v).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")); } return out; }
function u3areaSVG(n1, d1, n2, d2) {
  var W = 252, H = 144, cw = W / d2, ch = H / d1, cells = "";
  for (var r = 0; r < d1; r++) for (var c = 0; c < d2; c++) {
    var inRow = r < n1, inCol = c < n2, fill = "none", op = "1";
    if (inRow && inCol) { fill = FIG_ACC; op = "0.55"; }
    else if (inCol) fill = FIG_SHADE;
    else if (inRow) { fill = FIG_ALT; op = "0.4"; }
    cells += "<rect x='" + (c * cw) + "' y='" + (r * ch) + "' width='" + cw + "' height='" + ch + "' fill='" + fill + "' fill-opacity='" + op + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
  }
  return "<svg viewBox='0 0 252 144' width='252' height='144' xmlns='http://www.w3.org/2000/svg'>" + cells + "<rect x='0' y='0' width='252' height='144' fill='none' stroke='" + FIG_INK + "' stroke-width='2.5'/></svg>";
}
function u3barSVG(total, shaded, group) {
  var W = 280, H = 46, cw = W / total, cells = "";
  for (var i = 0; i < total; i++) {
    var fill = i < shaded ? FIG_SHADE : "none";
    var sw = (i % group === 0 || i === total - 1) ? 2.5 : 1;
    cells += "<rect x='" + (i * cw) + "' y='4' width='" + cw + "' height='38' fill='" + fill + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    if (i % group === 0) cells += "<line x1='" + (i * cw) + "' y1='2' x2='" + (i * cw) + "' y2='44' stroke='" + FIG_INK + "' stroke-width='" + sw + "'/>";
  }
  cells += "<line x1='280' y1='2' x2='280' y2='44' stroke='" + FIG_INK + "' stroke-width='2.5'/>";
  return "<svg viewBox='0 0 280 50' width='280' height='50' xmlns='http://www.w3.org/2000/svg'>" + cells + "</svg>";
}
/* Diagramme ajouté le 30 novembre 2026 (décision de Jason, audit des modèles) :
   l'énoncé de u3-model-frac-times-whole dit qu'un modèle montre les groupes,
   mais aucune figure n'était distribuée. w barres, une par groupe, chacune
   divisée en d parties égales dont les n premières sont ombrées, dessinées à
   partir des nombres mêmes de la distribution. */
function u3groupsSVG(w, d, n) {
  var bw = 252, bh = 28, gap = 10, pad = 2, cw = bw / d, bars = "";
  var H = pad * 2 + w * bh + (w - 1) * gap;
  for (var g = 0; g < w; g++) {
    var y0 = pad + g * (bh + gap);
    for (var j = 0; j < d; j++) {
      var fill = j < n ? FIG_SHADE : "none";
      bars += "<rect x='" + (pad + j * cw) + "' y='" + y0 + "' width='" + cw + "' height='" + bh + "' fill='" + fill + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    }
    bars += "<rect x='" + pad + "' y='" + y0 + "' width='" + bw + "' height='" + bh + "' fill='none' stroke='" + FIG_INK + "' stroke-width='2.5'/>";
  }
  return "<svg viewBox='0 0 " + (bw + pad * 2) + " " + H + "' width='" + (bw + pad * 2) + "' height='" + H + "' xmlns='http://www.w3.org/2000/svg'>" + bars + "</svg>";
}
/* Diagramme ajouté le 30 novembre 2026 (décision de Jason, audit des modèles) :
   l'énoncé de u3-model-whole-div-frac dit qu'un diagramme montre les entiers
   divisés en parties, mais aucune figure n'était distribuée. w cercles en
   rangée, chacun coupé en d secteurs égaux par des lignes partant du centre.
   Le générateur distribue d de 3 à 10, donc le secteur le plus étroit fait 36
   degrés et reste lisible à chaque valeur distribuée. */
function u3pizzaSVG(w, d) {
  var r = 32, gap = 12, pad = 3, out = "";
  var W = pad * 2 + w * 2 * r + (w - 1) * gap, H = 2 * r + pad * 2;
  for (var i = 0; i < w; i++) {
    var cx = pad + r + i * (2 * r + gap), cy = pad + r;
    for (var j = 0; j < d; j++) {
      var a = -Math.PI / 2 + j * 2 * Math.PI / d;
      var x = Math.round((cx + r * Math.cos(a)) * 100) / 100, y = Math.round((cy + r * Math.sin(a)) * 100) / 100;
      out += "<line x1='" + cx + "' y1='" + cy + "' x2='" + x + "' y2='" + y + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    }
    out += "<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "' fill='none' stroke='" + FIG_INK + "' stroke-width='2'/>";
  }
  return "<svg viewBox='0 0 " + W + " " + H + "' width='" + W + "' height='" + H + "' xmlns='http://www.w3.org/2000/svg'>" + out + "</svg>";
}

// 1. L1, 6.4: model fraction times whole (equal groups).
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-context-multiply-expression
// CONTEXT: u3-multiply-mixed-cr
// CONTEXT: u3-divide-mixed-cr
// CONTEXT: u3-context-divide-expression
// CONTEXT: u3-identify-operation
// CONTEXT: u3-divide-word-cr
// CONTEXT: u3-successive-fractions
// CONTEXT: u3-mixed-multistep-cr
// CONTEXT: u3-model-whole-div-frac
// CONTEXT: u3-model-division-bar
E("u3-model-frac-times-whole", 3, ["6.4"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d = ri(3, 8), n = ri(1, d - 1), w = ri(2, 6);
    var vals = [u3disp(w * n, d), u3disp(n + w, d), u3disp(n, d), u3disp(w, d)];
    if (new Set(vals).size < 4) continue;
    P = { d: d, n: n, w: w, vals: vals };
  }
  if (!P) P = { d: 4, n: 3, w: 3, vals: [u3disp(9, 4), u3disp(6, 4), u3disp(3, 4), u3disp(3, 4)] };
  var prompt = "Un modèle montre \\(" + P.w + "\\) groupes égaux. Dans chaque groupe, " + u3disp(P.n, P.d) + " est ombré. Quelle est la quantité totale ombrée ?";
  var adds = []; for (var i = 0; i < P.w; i++) adds.push(FR(P.n, P.d));
  var red = u3red(P.n, P.d);
  var solution = "Lis d'abord le modèle : chacune des \\(" + P.w + "\\) barres est divisée en \\(" + red[1] + "\\) parties égales dont \\(" + red[0] + "\\) sont ombrées, ce qui donne " + u3disp(P.n, P.d) + " d'une barre. Compter les parties ombrées dans tous les groupes donne \\(" + P.w + " \\times " + red[0] + " = " + (P.w * red[0]) + "\\) parties ombrées, et chaque partie vaut \\(" + FR(1, red[1]) + "\\) d'un tout, pour un total de " + u3disp(P.w * red[0], red[1]) + ". L'algèbre confirme : additionne la même fraction une fois pour chaque groupe, ce qui est une multiplication : \\[ \\begin{aligned} " + adds.join(" + ") + " &= " + P.w + " \\times " + FR(P.n, P.d) + " \\\\ &= " + FR(P.w * P.n, P.d) + " \\\\ &= " + u3plain(P.w * P.n, P.d) + " \\end{aligned} \\] Donc la quantité totale ombrée est <b>" + u3disp(P.w * P.n, P.d) + "</b>.";
  var q = mcq(prompt,
    { t: P.vals[0], fb: "Exact. Chacun des " + P.w + " groupes donne la même fraction." },
    [
      { t: P.vals[1], fb: "Cela additionne le nombre entier au numérateur, mais le modèle répète la fraction." },
      { t: P.vals[2], fb: "C'est la quantité ombrée dans un seul groupe." },
      { t: P.vals[3], fb: "Cela utilise le nombre entier comme numérateur sur le même dénominateur, ce qui n'est pas une addition répétée." }
    ],
    solution, { mode: "model-times-whole", n: P.n, d: P.d, w: P.w });
  /* L'énoncé affiche la fraction sous sa forme la plus simple (u3disp
     simplifie), donc les barres sont divisées selon le dénominateur et le
     numérateur simplifiés : le modèle montre exactement la fraction nommée
     dans l'énoncé. */
  q.figure = u3groupsSVG(P.w, u3red(P.n, P.d)[1], u3red(P.n, P.d)[0]);
  return q;
}, ["Multiplier par un nombre entier veut dire additionner la fraction le même nombre de fois.", "Utilise le modèle : écris d'abord le total comme une addition répétée de la fraction."]);

// 2. L1, 6.7: estimate a product against benchmarks 0, 1/2, 1.
E("u3-estimate-product-benchmark", 3, ["6.7"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = ri(3, 10), n1 = ri(1, d1 - 1), d2 = ri(3, 10), n2 = ri(1, d2 - 1);
    var p = (n1 / d1) * (n2 / d2);
    var bench = [0, 0.5, 1], bi = 0, best = 9;
    bench.forEach(function (b, i) { var dd = Math.abs(p - b); if (dd < best) { best = dd; bi = i; } });
    if (best > 0.18) continue;
    var second = 9; bench.forEach(function (b, i) { if (i !== bi) second = Math.min(second, Math.abs(p - b)); });
    if (second - best < 0.12) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, p: p, bi: bi };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 2, d2: 3, p: 0.5, bi: 1 };
  var labels = ["0", "\\(" + FR(1, 2) + "\\)", "\\(" + FR(2, 2) + "\\)", "2"];
  var correct = labels[P.bi];
  var distractors = labels.filter(function (l, i) { return i !== P.bi; }).map(function (l) {
    var fb = l === "2" ? "Un produit de deux fractions plus petites que 1 est plus petit que 1, donc il ne peut pas être près de 2." : "Compare d'abord chaque facteur avec \\(" + FR(1, 2) + "\\) : le produit est plus près d'un autre repère.";
    return { t: l, fb: fb };
  });
  var prompt = "Le produit " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + " est le plus proche de quel repère ?";
  var solution = "Estime chaque facteur : \\(" + FR(P.n1, P.d1) + "\\) vaut environ \\(" + fmtD(Math.round(P.n1 / P.d1 * 2) / 2) + "\\) et \\(" + FR(P.n2, P.d2) + "\\) vaut environ \\(" + fmtD(Math.round(P.n2 / P.d2 * 2) / 2) + "\\), et le produit exact est \\(" + fmtD(Math.round(P.p * 1000) / 1000) + "\\). Donc le produit est le plus proche de <b>" + correct + "</b>.";
  return mcq(prompt, { t: correct, fb: "Exact. En estimant d'abord chaque facteur, on place le produit près de ce repère." }, distractors, solution, { mode: "est-product", bi: P.bi });
}, ["Compare chaque fraction avec la moitié avant de multiplier.", "Demande-toi si chaque facteur est petit, près de la moitié ou près de 1."]);

// 3. L1, 6.9: model whole divided by a unit fraction.
E("u3-model-whole-div-frac", 3, ["6.9"], 1, "gen", function () {
  var w = ri(2, 6), d = ri(3, 10);
  var ans = w * d;
  var thing = pick(["entiers", "pizzas entières", "rubans entiers", "litres de jus entiers"]);
  var prompt = "Un diagramme montre \\(" + w + "\\) " + thing + ". Chaque entier est divisé en \\(" + d + "\\) parties égales, ce qui modélise \\(" + w + " \\div " + FR(1, d) + "\\). Combien y a-t-il de parties en tout ?";
  var solution = "Lis d'abord le diagramme : chacun des \\(" + w + "\\) entiers est divisé en \\(" + d + "\\) parties égales, et compter les parties dans tous les entiers donne \\(" + w + " \\times " + d + " = " + ans + "\\) parties. L'algèbre confirme : diviser par \\(" + FR(1, d) + "\\), c'est multiplier par \\(" + d + "\\) : \\[ \\begin{aligned} " + w + " \\div " + FR(1, d) + " &= " + w + " \\times " + d + " \\\\ &= " + ans + " \\end{aligned} \\] Donc il y a <b>" + ans + " parties</b> en tout.";
  var q = mcq(prompt,
    { t: "" + ans, fb: "Exact. Multiplie le nombre d'entiers par le nombre de parties dans chaque entier." },
    [
      { t: "" + (w + d), fb: "Cela additionne les deux nombres, mais chaque entier contient plusieurs parties." },
      { t: "" + d, fb: "Cela compte les parties d'un seul entier." },
      { t: "" + (w * (d + 1)), fb: "Cela compte une partie de plus dans chaque entier." }
    ],
    solution, { mode: "model-whole-div", w: w, d: d });
  q.figure = u3pizzaSVG(w, d);
  return q;
}, ["Sur le diagramme, compte d'abord les parties dans un entier, puis passe à tous les entiers.", "Diviser par une fraction unitaire, c'est demander combien de ces parties entrent."]);

// 4. L1, 6.8: multiply two proper fractions, small denominators.
E("u3-multiply-two-fractions", 3, ["6.8"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d1 = ri(2, 6), n1 = ri(1, d1 - 1), d2 = ri(2, 6), n2 = ri(1, d2 - 1);
    if (d1 === d2 && n1 === n2) continue;
    var vals = [u3disp(n1 * n2, d1 * d2), u3disp(n1 + n2, d1 + d2), u3disp(n1 * n2, d1 + d2), u3disp(n1 + n2, d1 * d2)];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 2, d1: 3, n2: 3, d2: 5, vals: [u3disp(6, 15), u3disp(5, 8), u3disp(6, 8), u3disp(5, 15)] };
  var g1 = u3gcd(P.n1, P.d2), g2 = u3gcd(P.n2, P.d1);
  var prompt = "Multiplie : " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + ". Donne ta réponse sous sa forme la plus simple.";
  var solution = "Multiplie les numérateurs et multiplie les dénominateurs, en simplifiant d'abord quand c'est possible : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.n1 * P.n2, P.d1 * P.d2) + " \\\\ &= " + FR(u3red(P.n1 * P.n2, P.d1 * P.d2)[0], u3red(P.n1 * P.n2, P.d1 * P.d2)[1]) + " \\end{aligned} \\] Donc le produit est <b>" + P.vals[0] + "</b>.";
  return mcq(prompt,
    { t: P.vals[0], fb: "Exact. Les numérateurs se multiplient, les dénominateurs se multiplient, puis on simplifie." },
    [
      { t: P.vals[1], fb: "Cela additionne les numérateurs et les dénominateurs, ce qui n'est pas la façon de multiplier des fractions." },
      { t: P.vals[2], fb: "Les numérateurs sont multipliés, mais les dénominateurs sont additionnés au lieu d'être multipliés." },
      { t: P.vals[3], fb: "Les dénominateurs sont multipliés, mais les numérateurs sont additionnés au lieu d'être multipliés." }
    ],
    solution, { mode: "mult-basic", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Pour multiplier, aucun dénominateur commun n'est nécessaire.", "Simplifie un numérateur avec un dénominateur avant de multiplier."]);

// 5. L2, 6.5: area model product with a partitioned rectangle figure.
E("u3-area-model-product", 3, ["6.5"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d1 = ri(3, 5), n1 = ri(1, d1 - 1), d2 = ri(3, 6), n2 = ri(1, d2 - 1);
    var vals = [u3disp(n1 * n2, d1 * d2), u3disp(n1, d1), u3disp(n2, d2), u3disp(n1 + n2, d1 + d2)];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 2, d1: 3, n2: 3, d2: 4, vals: [u3disp(6, 12), u3disp(2, 3), u3disp(3, 4), u3disp(5, 7)] };
  var prompt = "Un rectangle est divisé en \\(" + P.d1 + "\\) rangées égales et \\(" + P.d2 + "\\) colonnes égales. " + P.n1 + " des rangées et " + P.n2 + " des colonnes sont ombrées, ce qui modélise " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + ". Quelle fraction du rectangle entier est ombrée dans les deux sens, dans le chevauchement ?";
  var solution = "Le chevauchement couvre \\(" + (P.n1 * P.n2) + "\\) des \\(" + (P.d1 * P.d2) + "\\) petites cellules : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.n1 * P.n2, P.d1 * P.d2) + " \\\\ &= " + FR(u3red(P.n1 * P.n2, P.d1 * P.d2)[0], u3red(P.n1 * P.n2, P.d1 * P.d2)[1]) + " \\end{aligned} \\] Donc le chevauchement est <b>" + P.vals[0] + "</b> du rectangle.";
  var q = mcq(prompt,
    { t: P.vals[0], fb: "Exact. Le chevauchement est le produit des deux fractions ombrées." },
    [
      { t: P.vals[1], fb: "C'est seulement la fraction des rangées ombrées, sans les colonnes." },
      { t: P.vals[2], fb: "C'est seulement la fraction des colonnes ombrées, sans les rangées." },
      { t: P.vals[3], fb: "Cela additionne les parties ombrées au lieu de trouver leur chevauchement." }
    ],
    solution, { mode: "area-model", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
  q.figure = u3areaSVG(P.n1, P.d1, P.n2, P.d2);
  return q;
}, ["Le chevauchement est là où l'ombrage des rangées et celui des colonnes se croisent.", "Compte les cellules du chevauchement, puis compte toutes les cellules du rectangle."]);

// 6. L2, 6.6: provide a context, choose the multiplication expression.
E("u3-context-multiply-expression", 3, ["6.6"], 1, "gen", function () {
  var tmpls = [
    function (a, b) { return "Une recette utilise " + a + " d'un sac de farine, et on prépare " + b + " de la recette. Quelle expression donne la fraction du sac entier utilisée ?"; },
    function (a, b) { return "Dans un jardin, " + a + " du terrain est planté. Dans la partie plantée, " + b + " est en tomates. Quelle expression donne la fraction du terrain entier en tomates ?"; },
    function (a, b) { return "Le réservoir d'un traversier est plein à " + a + ". Pendant une traversée, " + b + " du carburant dans le réservoir est utilisé. Quelle expression donne la fraction d'un réservoir plein utilisée ?"; },
    function (a, b) { return "Une classe passe " + a + " d'une journée d'école en excursion. De ce temps, " + b + " est passé dans l'autobus. Quelle expression donne la fraction de la journée entière passée dans l'autobus ?"; }
  ];
  var d1 = ri(3, 8), n1 = ri(1, d1 - 1), d2 = ri(3, 8), n2 = ri(1, d2 - 1);
  if (u3plain(n1, d1) === u3plain(n2, d2)) { n2 = n2 % (d2 - 1) + 1; if (u3plain(n1, d1) === u3plain(n2, d2)) n1 = n1 % (d1 - 1) + 1; }
  var A = u3disp(n1, d1), B = u3disp(n2, d2);
  var prompt = pick(tmpls)(A, B);
  var mult = "\\(" + FR(n1, d1) + " \\times " + FR(n2, d2) + "\\)";
  var solution = "Prendre une fraction d'une fraction, c'est multiplier : \\[ \\begin{aligned} " + FR(n1, d1) + " \\times " + FR(n2, d2) + " \\end{aligned} \\] Donc l'expression est <b>" + mult + "</b>.";
  return mcq(prompt,
    { t: mult, fb: "Exact. Une fraction d'une fraction se trouve en multipliant." },
    [
      { t: "\\(" + FR(n1, d1) + " \\div " + FR(n2, d2) + "\\)", fb: "La division répond à combien entrent, mais ce contexte prend une partie d'une partie." },
      { t: "\\(" + FR(n1, d1) + " + " + FR(n2, d2) + "\\)", fb: "L'addition joint deux quantités séparées, mais la deuxième fraction agit sur la première quantité." },
      { t: "\\(" + FR(n2, d2) + " \\div " + FR(n1, d1) + "\\)", fb: "Cela inverse les deux quantités et divise, ce qui ne correspond pas à une partie d'une partie." }
    ],
    solution, { mode: "ctx-mult-expr", n1: n1, d1: d1, n2: n2, d2: d2 });
}, ["Cherche les mots de ou partie d'une partie dans le contexte.", "Une fraction d'une autre fraction est une multiplication."]);

// 7. L2, 6.8, CR 3: multiply a mixed number by a fraction in context (typed answer).
E("u3-multiply-mixed-cr", 3, ["6.8"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var w = ri(1, 3), d1 = pick([2, 3, 4, 5, 6]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 3, 4, 5, 6, 8]), n2 = ri(1, d2 - 1);
    var imp = w * d1 + n1;
    var rn = imp * n2, rd = d1 * d2;
    if (u3red(rn, rd)[1] > 8) continue;
    P = { w: w, n1: n1, d1: d1, n2: n2, d2: d2, imp: imp, rn: rn, rd: rd };
  }
  if (!P) P = { w: 2, n1: 1, d1: 2, n2: 3, d2: 4, imp: 5, rn: 15, rd: 8 };
  var prompt = "Un sentier de randonnée mesure " + u3disp(P.imp, P.d1) + " km. Un groupe parcourt " + u3disp(P.n2, P.d2) + " du sentier. Combien de kilomètres parcourt-il ? Donne ta réponse comme fraction ou nombre fractionnaire, sous sa forme la plus simple.";
  var rr = u3red(P.rn, P.rd);
  var solution = "Transforme le nombre fractionnaire en fraction impropre, puis multiplie : \\[ \\begin{aligned} " + P.w + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.imp, P.d1) + " \\times " + FR(P.n2, P.d2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr[0], rr[1]) + " \\end{aligned} \\] Donc le groupe parcourt <b>" + u3disp(P.rn, P.rd) + " km</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "mult-mixed-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Transforme le nombre fractionnaire en fraction impropre avant de multiplier.", "Commence par réécrire la longueur du sentier comme une seule fraction."]);

// 8. L2, 6.11: estimate a quotient against whole number benchmarks.
E("u3-estimate-quotient-benchmark", 3, ["6.11"], 2, "gen", function () {
  var cats = ["Moins de 1", "Environ 1", "Environ 2", "Plus de 2"];
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
    var q = (n1 / d1) / (n2 / d2);
    var ci = -1;
    if (q < 0.8) ci = 0; else if (q <= 1.3) ci = 1; else if (q >= 1.6 && q <= 2.4) ci = 2; else if (q > 2.6) ci = 3;
    if (ci < 0) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, q: q, ci: ci };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 1, d2: 4, q: 3, ci: 3 };
  var prompt = "Estime le quotient " + u3disp(P.n1, P.d1) + " \\(\\div\\) " + u3disp(P.n2, P.d2) + ". Quelle description lui convient le mieux ?";
  var solution = "Diviser par une fraction, c'est demander combien de fois le diviseur entre dans le dividende. Ici, le quotient exact est \\(" + fmtD(Math.round(P.q * 100) / 100) + "\\) : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " = " + fmtD(Math.round(P.q * 100) / 100) + " \\end{aligned} \\] Donc le quotient est <b>" + cats[P.ci].toLowerCase() + "</b>.";
  return mcq(prompt,
    { t: cats[P.ci], fb: "Exact. Le diviseur entre dans le dividende environ ce nombre de fois." },
    cats.filter(function (c, i) { return i !== P.ci; }).map(function (c) { return { t: c, fb: "Compare les tailles : un diviseur plus petit entre plus de fois, donc vérifie combien de diviseurs entrent avant de choisir." }; }),
    solution, { mode: "est-quotient", ci: P.ci });
}, ["Demande-toi combien de fois le diviseur entre dans le dividende.", "Si le diviseur est plus petit que le dividende, le quotient est plus grand que 1."]);

// 9. L2, 6.12: divide a proper fraction by a proper fraction.
E("u3-divide-frac-by-frac", 3, ["6.12"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = ri(2, 9), n1 = ri(1, d1 - 1), d2 = ri(2, 9), n2 = ri(1, d2 - 1);
    var vals = [u3disp(n1 * d2, d1 * n2), u3disp(d1 * n2, n1 * d2), u3disp(n1 * n2, d1 * d2), u3disp(d1 * n2, n1 * d2) === u3disp(n1 * d2, d1 * n2) ? "x" : u3disp(d1 * d2, n1 * n2)];
    var inv = u3disp(d1 * n2, n1 * d2);
    vals = [u3disp(n1 * d2, d1 * n2), u3disp(d1 * d2, n1 * n2), u3disp(n1 * n2, d1 * d2), inv];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 2, d2: 5, vals: [u3disp(15, 8), u3disp(20, 6), u3disp(6, 20), u3disp(8, 15)] };
  var prompt = "Divise : " + u3disp(P.n1, P.d1) + " \\(\\div\\) " + u3disp(P.n2, P.d2) + ". Donne ta réponse sous sa forme la plus simple.";
  var rr = u3red(P.n1 * P.d2, P.d1 * P.n2);
  var solution = "Multiplie par la réciproque du diviseur : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.n1 * P.d2, P.d1 * P.n2) + " \\\\ &= " + FR(rr[0], rr[1]) + " \\end{aligned} \\] Donc le quotient est <b>" + P.vals[0] + "</b>.";
  return mcq(prompt,
    { t: P.vals[0], fb: "Exact. Seul le diviseur est inversé, puis on multiplie." },
    [
      { t: P.vals[1], fb: "Cela inverse les deux fractions, mais seul le diviseur est inversé." },
      { t: P.vals[2], fb: "Cela multiplie directement sans inverser le diviseur." },
      { t: P.vals[3], fb: "Cela inverse la première fraction au lieu du diviseur." }
    ],
    solution, { mode: "div-frac-frac", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Diviser par une fraction veut dire multiplier par sa réciproque.", "Inverse seulement la deuxième fraction, le diviseur."]);

// 10. L2, 6.10, CR 3: model fraction divided by fraction with a bar figure (typed answer).
E("u3-model-division-bar", 3, ["6.10"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = pick([2, 3, 4, 5, 6, 8]), n1 = ri(1, d1 - 1), d2 = pick([2, 3, 4, 5, 6, 8]);
    var L = (d1 * d2) / u3gcd(d1, d2);
    if (L > 20) continue;
    var shaded = n1 * (L / d1), grp = L / d2;
    if (shaded % grp !== 0) continue;
    var cnt = shaded / grp;
    if (cnt < 2) continue;
    P = { n1: n1, d1: d1, d2: d2, L: L, shaded: shaded, grp: grp, cnt: cnt };
  }
  if (!P) P = { n1: 2, d1: 3, d2: 6, L: 6, shaded: 4, grp: 1, cnt: 4 };
  var item = pick(["bande", "corde", "planche", "ficelle"]);
  var prompt = "Un modèle en bande montre " + u3disp(P.n1, P.d1) + " d'une " + item + " ombrée. La " + item + " est divisée en \\(" + P.L + "\\) petites parties égales, et les marques en gras regroupent les parties en portions de " + u3disp(1, P.d2) + " d'une " + item + " chacune. Combien de portions y a-t-il dans la partie ombrée ?";
  var solution = "Utilise la division commune en \\(" + P.L + "\\) parties : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " &= " + FR(P.shaded, P.L) + " \\\\ " + FR(1, P.d2) + " &= " + FR(P.grp, P.L) + " \\\\ " + P.shaded + " \\div " + P.grp + " &= " + P.cnt + " \\end{aligned} \\] Donc il y a <b>" + P.cnt + " portions</b> dans la partie ombrée.";
  var q = numq(prompt, P.cnt, 0, solution, { mode: "model-div-bar", n1: P.n1, d1: P.d1, d2: P.d2 });
  q.figure = u3barSVG(P.L, P.shaded, P.grp);
  return q;
}, ["Réécris les deux fractions avec les petites parties montrées sur la bande.", "Compte les petites parties ombrées, puis divise par les parties dans une portion."]);

// 11. L2, 6.13, CR 3: divide with a mixed number in context (typed answer).
E("u3-divide-mixed-cr", 3, ["6.13"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var w = ri(2, 5), d1 = pick([2, 3, 4]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 3, 4, 6]), n2 = ri(1, d2 - 1);
    var imp = w * d1 + n1;
    var rn = imp * d2, rd = d1 * n2;
    var rr = u3red(rn, rd);
    if (rr[1] > 4 || rr[0] / rr[1] < 2) continue;
    P = { w: w, n1: n1, d1: d1, n2: n2, d2: d2, imp: imp, rn: rn, rd: rd };
  }
  if (!P) P = { w: 3, n1: 1, d1: 2, n2: 1, d2: 2, imp: 7, rn: 14, rd: 2 };
  var prompt = "Une corde mesure " + u3disp(P.imp, P.d1) + " m. On la coupe en morceaux qui mesurent chacun " + u3disp(P.n2, P.d2) + " m. Combien de morceaux obtient-on ? Donne ta réponse comme nombre, fraction ou nombre fractionnaire, sous sa forme la plus simple.";
  var rr2 = u3red(P.rn, P.rd);
  var solution = "Transforme le nombre fractionnaire, puis multiplie par la réciproque de la longueur d'un morceau : \\[ \\begin{aligned} " + P.w + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.imp, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr2[0], rr2[1]) + " \\end{aligned} \\] Donc le nombre de morceaux est <b>" + u3disp(P.rn, P.rd) + "</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "div-mixed-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Transforme d'abord le nombre fractionnaire en fraction impropre.", "Diviser par la longueur d'un morceau, c'est demander combien de morceaux entrent, donc inverse le diviseur et multiplie."]);

// 12. L2, 6.14: provide a context, choose the division expression.
E("u3-context-divide-expression", 3, ["6.14"], 1, "gen", function () {
  var tmpls = [
    function (a, b) { return "Un ruban de " + a + " m est coupé en morceaux de " + b + " m chacun. Quelle expression donne le nombre de morceaux ?"; },
    function (a, b) { return "Une cruche contient " + a + " L de jus. On le verse également dans des bouteilles qui contiennent chacune " + b + " L. Quelle expression donne le nombre de bouteilles remplies ?"; },
    function (a, b) { return "Une équipe de sentier a " + a + " kg de gravier à étendre en charges de " + b + " kg chacune. Quelle expression donne le nombre de charges ?"; },
    function (a, b) { return "Un réservoir contient " + a + " L d'eau. Chaque arrosoir prend " + b + " L. Quelle expression donne le nombre d'arrosoirs qu'on peut remplir ?"; }
  ];
  var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
  if (u3plain(n1, d1) === u3plain(n2, d2)) { n2 = n2 % (d2 - 1) + 1; if (u3plain(n1, d1) === u3plain(n2, d2)) n1 = n1 % (d1 - 1) + 1; }
  var A = u3disp(n1, d1), B = u3disp(n2, d2);
  var prompt = pick(tmpls)(A, B);
  var div = "\\(" + FR(n1, d1) + " \\div " + FR(n2, d2) + "\\)";
  var solution = "Le contexte demande combien de groupes d'une taille entrent dans un total, ce qui est une division avec le total en premier : \\[ \\begin{aligned} " + FR(n1, d1) + " \\div " + FR(n2, d2) + " \\end{aligned} \\] Donc l'expression est <b>" + div + "</b>.";
  return mcq(prompt,
    { t: div, fb: "Exact. Le total est divisé par la taille de chaque groupe." },
    [
      { t: "\\(" + FR(n2, d2) + " \\div " + FR(n1, d1) + "\\)", fb: "Cela met la taille du groupe en premier, mais la division part du total." },
      { t: "\\(" + FR(n1, d1) + " \\times " + FR(n2, d2) + "\\)", fb: "La multiplication prend une partie d'une partie, mais ce contexte compte combien de groupes entrent." },
      { t: "\\(" + FR(n1, d1) + " - " + FR(n2, d2) + "\\)", fb: "La soustraction trouve ce qui reste après un retrait, pas le nombre de groupes." }
    ],
    solution, { mode: "ctx-div-expr", n1: n1, d1: d1, n2: n2, d2: d2 });
}, ["Demande-toi si le contexte compte des groupes qui entrent dans un total.", "Dans une expression de division, le total vient en premier."]);

// 13. L2, 6.16, CR 2: order of operations with fractions (numeric answer as a decimal).
E("u3-order-of-ops-fractions", 3, ["6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = pick([2, 4, 5, 8, 10]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 4, 5, 8, 10]), n2 = ri(1, d2 - 1);
    var w = ri(2, 6);
    var val = n1 / d1 + (n2 / d2) * w;
    if (Math.abs(val * 1000 - Math.round(val * 1000)) > 1e-9) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, w: w, val: Math.round(val * 1000) / 1000 };
  }
  if (!P) P = { n1: 1, d1: 2, n2: 3, d2: 4, w: 2, val: 2 };
  var prompt = "Calcule : \\(" + FR(P.n1, P.d1) + " + " + FR(P.n2, P.d2) + " \\times " + P.w + "\\). Donne ta réponse sous forme décimale.";
  var prod = u3red(P.n2 * P.w, P.d2);
  var solution = "La multiplication se fait avant l'addition : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " + " + FR(P.n2, P.d2) + " \\times " + P.w + " &= " + FR(P.n1, P.d1) + " + " + FR(prod[0], prod[1]) + " \\\\ &= " + fmtD(P.val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(P.val) + "</b>.";
  return numq(prompt, P.val, 0.01, solution, { mode: "ooo-frac", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2, w: P.w });
}, ["La multiplication vient avant l'addition dans la priorité des opérations.", "Calcule d'abord la fraction fois le nombre entier."]);

// 14. L2, 6.15: identify the operation a context requires.
E("u3-identify-operation", 3, ["6.15"], 1, "gen", function () {
  var dens = [3, 4, 5, 6, 8];
  function F() { var d = pick(dens); return u3disp(ri(1, d - 1), d); }
  function G() { var d = pick(dens); var n = ri(1, d - 1); return u3disp(d + n, d); }
  var scens = [
    { op: "Multiplication", txt: function () { return "Une recette de muffins demande " + F() + " tasse de baies. On fait " + F() + " de la recette. Quelle opération trouve le nombre de tasses de baies utilisées ?"; } },
    { op: "Multiplication", txt: function () { return "Une corde mesure " + G() + " m. On en utilise " + F() + ". Quelle opération trouve la longueur utilisée ?"; } },
    { op: "Division", txt: function () { return "On coupe une planche de " + G() + " m en étagères de " + F() + " m chacune. Quelle opération trouve le nombre d'étagères ?"; } },
    { op: "Division", txt: function () { return F() + " L de soupe est partagée également en portions de " + F() + " L chacune. Quelle opération trouve le nombre de portions ?"; } },
    { op: "Addition", txt: function () { return "Une personne marche " + F() + " km le matin et " + F() + " km l'après-midi. Quelle opération trouve la distance totale ?"; } },
    { op: "Addition", txt: function () { return "Une cruche contient " + F() + " L d'eau et on y verse " + F() + " L de plus. Quelle opération trouve la quantité d'eau dans la cruche maintenant ?"; } },
    { op: "Soustraction", txt: function () { return "Un réservoir contient " + G() + " L de carburant et " + F() + " L est utilisé pendant un trajet. Quelle opération trouve le carburant qui reste ?"; } },
    { op: "Soustraction", txt: function () { return "Un ruban mesure " + G() + " m et on en coupe un morceau de " + F() + " m. Quelle opération trouve la longueur qui reste ?"; } }
  ];
  var s = pick(scens);
  var ops = ["Addition", "Soustraction", "Multiplication", "Division"];
  var why = { "Multiplication": "Elle prend une fraction d'une quantité.", "Division": "Elle compte combien de groupes d'une taille entrent dans un total.", "Addition": "Elle joint deux quantités en un total.", "Soustraction": "Elle trouve ce qui reste après qu'une partie est enlevée." };
  var prompt = s.txt();
  var solution = "Lis le contexte pour savoir ce qu'on cherche. " + why[s.op] + " Donc l'opération est <b>" + s.op.toLowerCase() + "</b>.";
  return mcq(prompt,
    { t: s.op, fb: "Exact. " + why[s.op] },
    ops.filter(function (o) { return o !== s.op; }).map(function (o) { return { t: o, fb: "Cette opération ne correspond pas à ce que le contexte demande. " + why[o] }; }),
    solution, { mode: "identify-op", op: s.op });
}, ["Décide ce que la réponse mesure : un total, un reste, une partie d'une partie ou un nombre de groupes.", "Associe l'histoire à l'opération avant de regarder les nombres."]);

// 15. L2, 6.12, CR 2: solve a division problem in context (typed answer).
E("u3-divide-word-cr", 3, ["6.12"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
    var rn = n1 * d2, rd = d1 * n2, rr = u3red(rn, rd);
    if (rr[1] > 6) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, rn: rn, rd: rd };
  }
  if (!P) P = { n1: 5, d1: 6, n2: 1, d2: 3, rn: 15, rd: 6 };
  var prompt = "Un réservoir d'eau contient " + u3disp(P.n1, P.d1) + " L. Chaque bouteille est remplie avec " + u3disp(P.n2, P.d2) + " L. Combien de bouteilles peut-on remplir ? Donne ta réponse comme nombre, fraction ou nombre fractionnaire, sous sa forme la plus simple.";
  var rr2 = u3red(P.rn, P.rd);
  var solution = "Divise le total par la quantité par bouteille : \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr2[0], rr2[1]) + " \\end{aligned} \\] Donc le nombre de bouteilles est <b>" + u3disp(P.rn, P.rd) + "</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "div-word-cr", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Le total est divisé par la taille d'une bouteille.", "Inverse le diviseur et multiplie."]);

// 16. L3, 6.15 and 6.16: successive fractions of an amount.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.16 names solving a given problem involving positive fractions; the deal runs the unit's canonical remainder template, fraction of the amount, subtract, fraction of what is left, subtract. Indicator-wording ceiling and negative test.
// LEVELBASIS: u3-successive-fractions=take a fraction of an amount, then a fraction of the remainder (6.15, 6.16)
E("u3-successive-fractions", 3, ["6.15", "6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var a = pick([2, 3, 4, 5]), b = pick([2, 3, 4, 5]);
    var M = a * b * ri(2, 6);
    var spent1 = M / a, left1 = M - spent1, spent2 = left1 / b, left2 = left1 - spent2;
    var wrong1 = M - M / a - M / b;
    var wrong2 = left1;
    var wrong3 = M - spent2;
    var vals = [left2, wrong1, wrong2, wrong3];
    if (new Set(vals).size < 4 || wrong1 <= 0) continue;
    P = { a: a, b: b, M: M, spent1: spent1, left1: left1, spent2: spent2, left2: left2, wrong1: wrong1, wrong3: wrong3 };
  }
  if (!P) P = { a: 2, b: 3, M: 36, spent1: 18, left1: 18, spent2: 6, left2: 12, wrong1: 6, wrong3: 30 };
  var prompt = "Maya a " + P.M + " $. Elle dépense " + u3disp(1, P.a) + " de son argent pour un livre. Ensuite, elle dépense " + u3disp(1, P.b) + " de ce qui reste pour un jeu. Combien d'argent, en dollars, lui reste-t-il ?";
  var solution = "Fais une étape à la fois, car la deuxième fraction agit sur ce qui reste : \\[ \\begin{aligned} " + P.M + " \\times " + FR(1, P.a) + " &= " + P.spent1 + " \\\\ " + P.M + " - " + P.spent1 + " &= " + P.left1 + " \\\\ " + P.left1 + " \\times " + FR(1, P.b) + " &= " + P.spent2 + " \\\\ " + P.left1 + " - " + P.spent2 + " &= " + P.left2 + " \\end{aligned} \\] Donc il lui reste <b>" + P.left2 + " $</b>.";
  return mcq(prompt,
    { t: "" + P.left2, fb: "Exact. La deuxième fraction est prise sur le montant qui reste après le premier achat." },
    [
      { t: "" + P.wrong1, fb: "Cela prend les deux fractions sur le total de " + P.M + " $, mais la deuxième fraction agit sur ce qui reste." },
      { t: "" + P.left1, fb: "C'est le montant qui reste après le livre seulement; l'achat du jeu doit encore être enlevé." },
      { t: "" + P.wrong3, fb: "Cela soustrait seulement la deuxième dépense du montant total et oublie le livre." }
    ],
    solution, { mode: "successive-frac", a: P.a, b: P.b, M: P.M });
}, ["La deuxième fraction porte sur le montant qui reste, pas sur le montant de départ.", "Trouve ce qui reste après la première dépense avant d'appliquer la deuxième fraction."]);

// 17. L3, 6.15 and 6.16, CR 3: two step problem, use part then add more (typed answer).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written form of the same taught chain: fraction of the flour used, subtract it, then add the amount bought (6.15, 6.16). Three cued steps in the order the stem gives them; no path to find. Indicator-wording ceiling.
// LEVELBASIS: u3-mixed-multistep-cr=work a three-step fraction problem: part used, subtract, add (6.15, 6.16)
E("u3-mixed-multistep-cr", 3, ["6.15", "6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = pick([2, 3, 4]), w = ri(2, 5), n1 = ri(1, d1 - 1);
    var imp = w * d1 + n1;
    var d2 = pick([2, 3, 4, 5, 6]), n2 = ri(1, d2 - 1);
    if ((imp * n2) % (d1 * d2) !== 0) continue;
    var used = (imp * n2) / (d1 * d2);
    var d3 = pick([2, 3, 4, 5, 6, 8]), n3 = ri(1, d3 - 1);
    var rn = (imp - used * d1) * d3 + n3 * d1, rd = d1 * d3;
    var rr = u3red(rn, rd);
    if (rr[1] > 8) continue;
    P = { w: w, n1: n1, d1: d1, imp: imp, n2: n2, d2: d2, used: used, n3: n3, d3: d3, rn: rn, rd: rd };
  }
  if (!P) P = { w: 3, n1: 1, d1: 2, imp: 7, n2: 1, d2: 2, used: 3, n3: 1, d3: 4, rn: 9, rd: 4 };
  var leftN = P.imp - P.used * P.d1;
  var prompt = "On a " + u3disp(P.imp, P.d1) + " kg de farine. On en utilise " + u3disp(P.n2, P.d2) + " le matin. Ensuite, on achète " + u3disp(P.n3, P.d3) + " kg de plus. Combien de kilogrammes de farine a-t-on maintenant ? Donne ta réponse comme fraction ou nombre fractionnaire, sous sa forme la plus simple.";
  var solution = "Trouve d'abord la partie utilisée, puis soustrais-la et ajoute la nouvelle farine : \\[ \\begin{aligned} " + FR(P.imp, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + P.used + " \\\\ " + FR(P.imp, P.d1) + " - " + P.used + " &= " + FR(leftN, P.d1) + " \\\\ " + FR(leftN, P.d1) + " + " + FR(P.n3, P.d3) + " &= " + u3plain(P.rn, P.rd) + " \\end{aligned} \\] Donc on a <b>" + u3disp(P.rn, P.rd) + " kg</b> de farine maintenant.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "multistep-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2, n3: P.n3, d3: P.d3 });
}, ["Divise le problème en étapes : trouve la partie utilisée, soustrais, puis ajoute.", "Multiplie d'abord pour trouver la farine utilisée le matin."]);

// 18. L3, 6.16, CR 2: bracketed multiply then divide chain (numeric answer as a decimal).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.16 names solving a problem involving positive fractions taking order of operations into consideration; each deal is that named chain (brackets, division, then addition) answered as a decimal. Indicator-wording ceiling.
// LEVELBASIS: u3-mult-div-chain-cr=evaluate a bracketed fraction chain using order of operations (6.16)
E("u3-mult-div-chain-cr", 3, ["6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var pool = [2, 4, 5, 8, 10];
    var d1 = pick(pool), n1 = ri(1, d1 - 1), d2 = pick(pool), n2 = ri(1, d2 - 1), d3 = pick(pool), n3 = ri(1, d3 - 1);
    var d4 = pick(pool), n4 = ri(1, d4 - 1);
    var val = (n1 / d1) * (n2 / d2) / (n3 / d3) + n4 / d4;
    if (Math.abs(val * 1000 - Math.round(val * 1000)) > 1e-9) continue;
    if (val <= 0) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, n3: n3, d3: d3, n4: n4, d4: d4, val: Math.round(val * 1000) / 1000 };
  }
  if (!P) P = { n1: 1, d1: 2, n2: 3, d2: 4, n3: 1, d3: 2, n4: 1, d4: 4, val: 1 };
  var prompt = "Calcule : \\(\\left(" + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + "\\right) \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + "\\). Donne ta réponse sous forme décimale.";
  var step1 = fmtD(Math.round((P.n1 / P.d1) * (P.n2 / P.d2) * 1000) / 1000);
  var step2 = fmtD(Math.round((P.n1 / P.d1) * (P.n2 / P.d2) / (P.n3 / P.d3) * 1000) / 1000);
  var solution = "Fais d'abord les parenthèses, puis la division, puis l'addition : \\[ \\begin{aligned} \\left(" + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + "\\right) \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + " &= " + step1 + " \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + " \\\\ &= " + step2 + " + " + FR(P.n4, P.d4) + " \\\\ &= " + fmtD(P.val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(P.val) + "</b>.";
  return numq(prompt, P.val, 0.01, solution, { mode: "chain-cr", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2, n3: P.n3, d3: P.d3 });
}, ["Les parenthèses d'abord, puis la division, puis l'addition.", "Commence par le produit entre parenthèses."]);

// 19. L3, 6.7 and 6.11: reasoning about products and quotients (variant set).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.7 names estimating the product of two proper fractions against benchmarks and 6.11 estimating a quotient and comparing it to benchmarks; each deal is settled by the one taught benchmark fact for its case (a product of two proper fractions sits below each factor; dividing by a small fraction gives more than the dividend). Indicator-wording ceiling.
// LEVELBASIS: u3-estimate-reasoning-var=estimate a fraction product or quotient against whole number benchmarks (6.7, 6.11)
E("u3-estimate-reasoning-var", 3, ["6.7", "6.11"], 2, "var", varset([
  function () {
    var prompt = "Quel énoncé au sujet du produit \\(" + FR(7, 8) + " \\times " + FR(8, 9) + "\\) est vrai ?";
    var solution = "Les deux facteurs sont plus petits que 1, donc le produit est plus petit que chaque facteur : \\[ \\begin{aligned} " + FR(7, 8) + " \\times " + FR(8, 9) + " &= " + FR(56, 72) + " = " + FR(7, 9) + " \\end{aligned} \\] Comme \\(" + FR(7, 9) + "\\) est plus petit que \\(" + FR(7, 8) + "\\), le produit est <b>plus petit que \\(" + FR(7, 8) + "\\)</b>.";
    return mcq(prompt,
      { t: "Le produit est plus petit que \\(" + FR(7, 8) + "\\)", fb: "Exact. Multiplier par une fraction plus petite que 1 réduit la quantité." },
      [
        { t: "Le produit est plus grand que 1", fb: "Un produit de deux nombres plus petits que 1 reste plus petit que 1." },
        { t: "Le produit est plus grand que \\(" + FR(8, 9) + "\\)", fb: "Le produit est plus petit que les deux facteurs, pas plus grand." },
        { t: "Le produit est égal à \\(" + FR(7, 8) + "\\)", fb: "Cela arriverait seulement si l'autre facteur était exactement 1." }
      ],
      solution, { mode: "reason-product-shrink" });
  },
  function () {
    var prompt = "Quel énoncé au sujet du quotient \\(" + FR(3, 4) + " \\div " + FR(1, 8) + "\\) est vrai ?";
    var solution = "Le diviseur est petit, donc il entre plusieurs fois : \\[ \\begin{aligned} " + FR(3, 4) + " \\div " + FR(1, 8) + " &= " + FR(3, 4) + " \\times 8 \\\\ &= 6 \\end{aligned} \\] Donc le quotient est <b>plus grand que \\(" + FR(3, 4) + "\\)</b>.";
    return mcq(prompt,
      { t: "Le quotient est plus grand que \\(" + FR(3, 4) + "\\)", fb: "Exact. Diviser par une fraction plus petite que 1 donne un résultat plus grand." },
      [
        { t: "Le quotient est plus petit que \\(" + FR(1, 8) + "\\)", fb: "Le quotient compte combien de huitièmes entrent, et plusieurs entrent." },
        { t: "Le quotient est égal à \\(" + FR(3, 4) + "\\)", fb: "Cela arriverait seulement si le diviseur était exactement 1." },
        { t: "Le quotient est entre 0 et 1", fb: "Un diviseur plus petit que le dividende donne un quotient plus grand que 1." }
      ],
      solution, { mode: "reason-quotient-grow" });
  },
  function () {
    var prompt = "Quel énoncé au sujet du produit \\(" + FR(5, 6) + " \\times " + FR(2, 3) + "\\) est vrai ?";
    var solution = "Les deux facteurs sont plus petits que 1, et le produit est sous le plus petit facteur : \\[ \\begin{aligned} " + FR(5, 6) + " \\times " + FR(2, 3) + " &= " + FR(10, 18) + " = " + FR(5, 9) + " \\end{aligned} \\] Comme \\(" + FR(5, 9) + "\\) est plus petit que \\(" + FR(2, 3) + "\\), le produit est <b>plus petit que \\(" + FR(2, 3) + "\\)</b>.";
    return mcq(prompt,
      { t: "Le produit est plus petit que \\(" + FR(2, 3) + "\\)", fb: "Exact. Le produit de deux fractions plus petites que 1 est plus petit que chacune d'elles." },
      [
        { t: "Le produit est entre \\(" + FR(2, 3) + "\\) et \\(" + FR(5, 6) + "\\)", fb: "Multiplier par une fraction plus petite que 1 fait passer sous le plus petit facteur, pas entre les deux." },
        { t: "Le produit est plus grand que \\(" + FR(5, 6) + "\\)", fb: "Le produit ne peut pas dépasser le plus grand facteur quand l'autre facteur est plus petit que 1." },
        { t: "Le produit est égal à 1", fb: "Seuls des facteurs réciproques l'un de l'autre se multiplient pour donner 1." }
      ],
      solution, { mode: "reason-product-below-both" });
  }
]), ["Multiplier par une fraction plus petite que 1 rend une quantité plus petite; diviser par une telle fraction la rend plus grande.", "Compare chaque facteur ou diviseur avec 1 avant de décider."]);
