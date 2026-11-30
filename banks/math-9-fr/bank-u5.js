// Math 9 (French) Unit 5 Linear Equations and Inequalities question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 2701 to 3410).
// CRMARKS: u5-solve-two-step=3
// CRMARKS: u5-solve-brackets-both=3
// CRMARKS: u5-verify-error=2
// CRMARKS: u5-word-two-step=3
// CRMARKS: u5-word-brackets=2
// CRMARKS: u5-list-satisfies=2
// CRMARKS: u5-solve-ineq-addsub=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-balance-model=2
// CRMARKS: u5-inspection-basic=2
// CRMARKS: u5-trial-table=2
// CRMARKS: u5-which-is-solution=2
// CRMARKS: u5-meaning-of-solution=2
// CRMARKS: u5-translate-inequality=2
// CRMARKS: u5-possible-solution=2
// CRMARKS: u5-graph-to-ineq=2
// CRMARKS: u5-solve-ineq-pos-div=2
// CRMARKS: u5-solve-ineq-neg-flip=3
// CRMARKS: u5-solve-ineq-two-step-choose=2
// CRMARKS: u5-compare-eq-ineq-process=3
// CRMARKS: u5-compare-eq-ineq-solutions=2
// CRMARKS: u5-context-graph=2
// CRMARKS: u5-ineq-to-words=2
// CRMARKS: u5-ineq-substitution-check=3
// CRMARKS: u5-solve-ineq-addsub-choose=2
// BIMODAL: u5-verify-error=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-balance-model=b
// BIMODAL: u5-inspection-basic=a
// BIMODAL: u5-trial-table=a
// BIMODAL: u5-which-is-solution=a
// BIMODAL: u5-meaning-of-solution=a
// BIMODAL: u5-translate-inequality=a
// BIMODAL: u5-possible-solution=a
// BIMODAL: u5-graph-to-ineq=a
// BIMODAL: u5-solve-ineq-pos-div=a
// BIMODAL: u5-solve-ineq-neg-flip=a
// BIMODAL: u5-solve-ineq-two-step-choose=a
// BIMODAL: u5-compare-eq-ineq-process=b
// BIMODAL: u5-compare-eq-ineq-solutions=a
// BIMODAL: u5-context-graph=a
// BIMODAL: u5-ineq-to-words=a
// BIMODAL: u5-ineq-substitution-check=b
// BIMODAL: u5-solve-ineq-addsub-choose=a
/* Final-scope tranche (Units 5 to 9), November 7, 2026: appended from
   tranche2/unit5.js to unit9.js. CR_MARKS extended to 63 entries. */
// Unit 5: Linear Equations and Inequalities (Math 9, NL). Entries only; helpers prefixed u5.
function u5pick3(c, cands) { var out = [], seen = [c]; for (var i = 0; i < cands.length && out.length < 3; i++) { if (seen.indexOf(cands[i].t) < 0) { seen.push(cands[i].t); out.push(cands[i]); } } return out; }
function u5gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u5fracTex(p, q) { if (q < 0) { p = -p; q = -q; } var g = u5gcd(p, q); p /= g; q /= g; if (q === 1) return fmtD(p); if (p < 0) return "-" + FR(-p, q); return FR(p, q); }
function u5lin(a, b) { var s; if (a === 1) s = "x"; else if (a === -1) s = "-x"; else s = fmtD(a) + "x"; if (b > 0) s += "+" + fmtD(b); else if (b < 0) s += "-" + fmtD(-b); return s; }
function u5sym(r) { return r === "le" ? "\\le" : r === "ge" ? "\\ge" : r === "lt" ? "<" : ">"; }
function u5flip(r) { return r === "lt" ? "gt" : r === "gt" ? "lt" : r === "le" ? "ge" : "le"; }
function u5holds(v, r, k) { return r === "lt" ? v < k : r === "gt" ? v > k : r === "le" ? v <= k : v >= k; }
function u5ineqTex(v, r, rhs) { return "\\(" + v + " " + u5sym(r) + " " + rhs + "\\)"; }
function u5line(k, closed, dir) {
  var lo = k - 4, W = 320, H = 72, cy = 38;
  function X(v) { return 20 + (v - lo) * 35; }
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graphique sur une droite numérique">';
  s += '<line x1="8" y1="' + cy + '" x2="312" y2="' + cy + '" stroke="' + FIG_INK + '" stroke-width="1.5"/>';
  s += '<polygon points="312,' + cy + ' 302,' + (cy - 4) + ' 302,' + (cy + 4) + '" fill="' + FIG_INK + '"/>';
  s += '<polygon points="8,' + cy + ' 18,' + (cy - 4) + ' 18,' + (cy + 4) + '" fill="' + FIG_INK + '"/>';
  for (var v = lo; v <= k + 4; v++) { s += '<line x1="' + X(v) + '" y1="' + (cy - 5) + '" x2="' + X(v) + '" y2="' + (cy + 5) + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + X(v) + '" y="' + (cy + 22) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + fmtD(v) + '</text>'; }
  var ex = dir === "right" ? 306 : 14;
  s += '<line x1="' + X(k) + '" y1="' + cy + '" x2="' + ex + '" y2="' + cy + '" stroke="' + FIG_ACC + '" stroke-width="4"/>';
  if (dir === "right") s += '<polygon points="' + ex + ',' + cy + ' ' + (ex - 9) + ',' + (cy - 5) + ' ' + (ex - 9) + ',' + (cy + 5) + '" fill="' + FIG_ACC + '"/>';
  else s += '<polygon points="' + ex + ',' + cy + ' ' + (ex + 9) + ',' + (cy - 5) + ' ' + (ex + 9) + ',' + (cy + 5) + '" fill="' + FIG_ACC + '"/>';
  s += '<circle cx="' + X(k) + '" cy="' + cy + '" r="6" fill="' + (closed ? FIG_INK : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  return s + '</svg>';
}
function u5balance(a, b, c) {
  var W = 340, H = 178, panY = 118;
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Modèle de balance">';
  s += '<line x1="18" y1="34" x2="322" y2="34" stroke="' + FIG_INK + '" stroke-width="3"/>';
  s += '<polygon points="170,34 156,66 184,66" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="1.5"/>';
  s += '<rect x="160" y="66" width="20" height="8" fill="' + FIG_INK + '"/>';
  function pan(cx, nx, nu) {
    var w = nx * 27 + nu * 17, x = cx - w / 2, out = "";
    out += '<line x1="' + cx + '" y1="34" x2="' + (cx - 62) + '" y2="' + panY + '" stroke="' + FIG_INK + '" stroke-width="1.5"/>';
    out += '<line x1="' + cx + '" y1="34" x2="' + (cx + 62) + '" y2="' + panY + '" stroke="' + FIG_INK + '" stroke-width="1.5"/>';
    out += '<line x1="' + (cx - 72) + '" y1="' + panY + '" x2="' + (cx + 72) + '" y2="' + panY + '" stroke="' + FIG_INK + '" stroke-width="3"/>';
    var bx = x;
    for (var i = 0; i < nx; i++) { out += '<rect x="' + fmt(bx, 1) + '" y="' + (panY - 26) + '" width="24" height="26" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + fmt(bx + 12, 1) + '" y="' + (panY - 13) + '" font-size="13" fill="' + FIG_INK + '" text-anchor="middle" dominant-baseline="central">x</text>'; bx += 27; } /* FMT-GEOM */
    for (var j = 0; j < nu; j++) { out += '<rect x="' + fmt(bx, 1) + '" y="' + (panY - 16) + '" width="14" height="16" fill="#ffffff" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + fmt(bx + 7, 1) + '" y="' + (panY - 8) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle" dominant-baseline="central">1</text>'; bx += 17; } /* FMT-GEOM */
    return out;
  }
  s += pan(85, a, b);
  s += pan(255, 0, c);
  s += '<text x="85" y="140" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">plateau de gauche</text>';
  s += '<text x="255" y="140" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">plateau de droite</text>';
  s += '<text x="170" y="164" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">Les plateaux sont en équilibre, donc les deux côtés sont égaux.</text>';
  return s + '</svg>';
}

// 1. L1, 8.17: balance model shows an equation.
E("u5-balance-model", 5, ["8.17"], 1, "gen", function () {
  var a = ri(1, 3), b = ri(1, 4), c = ri(b + 2, 10);
  function eq(x, y, z) { return "\\(" + u5lin(x, y) + "=" + fmtD(z) + "\\)"; }
  var corr = eq(a, b, c);
  var cands = [
    { t: eq(a, c, b), fb: "Cela échange les blocs unités : le plateau de gauche a " + fmtD(b) + " blocs unités et le plateau de droite a " + fmtD(c) + " blocs unités." },
    { t: eq(b, a, c), fb: "Cela échange les nombres : il y a " + fmtD(a) + " blocs x et " + fmtD(b) + " blocs unités sur le plateau de gauche." },
    { t: eq(a + 1, b, c), fb: "Cela compte un bloc x de trop ; le plateau de gauche montre " + fmtD(a) + " blocs x." },
    { t: eq(a, b, c + 1), fb: "Cela compte un bloc unité de trop sur le plateau de droite ; il en montre " + fmtD(c) + "." },
    { t: eq(a, b + 1, c), fb: "Cela compte un bloc unité de trop sur le plateau de gauche ; il en montre " + fmtD(b) + "." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Compte les blocs sur chaque plateau : \\[ \\begin{aligned} \\text{plateau de gauche} &= " + fmtD(a) + " \\text{ blocs de x} + " + fmtD(b) + " \\text{ blocs d'unité} \\\\ \\text{plateau de droite} &= " + fmtD(c) + " \\text{ blocs d'unité} \\end{aligned} \\] Les plateaux sont en équilibre, donc le modèle montre <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre un modèle de balance. Chaque grand bloc porte la lettre x et chaque petit bloc porte le nombre 1. Les plateaux sont en équilibre. Quelle équation le modèle montre-t-il ?", { t: corr, fb: "Exact : le plateau de gauche donne les termes en x et les unités, et le plateau de droite donne le total." }, ds, sol, { mode: "balance", a: a, b: b, c: c });
  q.figure = u5balance(a, b, c);
  return q;
}, ["Compte d'abord les blocs sur le plateau de gauche : les blocs x donnent le terme en x, les petits blocs donnent la constante.", "Le plateau de gauche est un côté de l'équation et le plateau de droite est l'autre côté."]);

// 2. L2, 8.18, CR 3: solve two-step equations, three forms.
E("u5-solve-two-step", 5, ["8.18"], 2, "gen", function () {
  var form = ri(0, 2);
  if (form === 0) {
    var a = ri(2, 9), x0 = ri(-9, 9); if (x0 === 0) x0 = 4;
    var b = ri(-12, 12); if (b === 0) b = 5;
    var c = a * x0 + b;
    var sol = "Défais d'abord la constante, puis défais la multiplication : \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c - b) + " \\\\ x &= " + fmtD(x0) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x0) + "\\)</b>.";
    return numq("Résous l'équation \\(" + u5lin(a, b) + " = " + fmtD(c) + "\\). Quelle est la valeur de \\(x\\) ?", x0, 0.01, sol, { mode: "ax+b", a: a, b: b, c: c });
  }
  if (form === 1) {
    var a2 = ri(2, 6), k = ri(-6, 6); if (k === 0) k = 3;
    var x1 = a2 * k, b2 = ri(-9, 9); if (b2 === 0) b2 = -4;
    var c2 = k + b2;
    var sol2 = "Défais d'abord la constante, puis défais la division : \\[ \\begin{aligned} " + FR("x", a2) + (b2 >= 0 ? "+" + fmtD(b2) : "-" + fmtD(-b2)) + " &= " + fmtD(c2) + " \\\\ " + FR("x", a2) + " &= " + fmtD(k) + " \\\\ x &= " + fmtD(x1) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x1) + "\\)</b>.";
    return numq("Résous l'équation \\(" + FR("x", a2) + (b2 >= 0 ? " + " + fmtD(b2) : " - " + fmtD(-b2)) + " = " + fmtD(c2) + "\\). Quelle est la valeur de \\(x\\) ?", x1, 0.01, sol2, { mode: "x/a+b", a: a2, b: b2, c: c2 });
  }
  var x2 = ri(-8, 8); if (x2 === 0) x2 = 5;
  var a3 = ri(3, 9), c3 = ri(2, a3 - 1), b3 = (a3 - c3) * x2;
  var sol3 = "Regroupe d'abord les termes en x d'un même côté : \\[ \\begin{aligned} " + fmtD(a3) + "x &= " + u5lin(c3, b3) + " \\\\ " + fmtD(a3 - c3) + "x &= " + fmtD(b3) + " \\\\ x &= " + fmtD(x2) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x2) + "\\)</b>.";
  return numq("Résous l'équation \\(" + fmtD(a3) + "x = " + u5lin(c3, b3) + "\\). Quelle est la valeur de \\(x\\) ?", x2, 0.01, sol3, { mode: "ax=cx+b", a: a3, b: b3, c: c3 });
}, ["Défais les opérations dans l'ordre inverse : occupe-toi du terme constant avant le terme lié à x.", "Isole d'abord le terme en x d'un côté, avec la même opération des deux côtés."]);

// 3. L2, 8.18, CR 3: brackets and variables on both sides.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Both forms appear in 8.18's own list of forms; each deal is the taught expand, collect and solve routine.
// LEVELBASIS: u5-solve-brackets-both=solve a bracket equation with variables on both sides (8.18)
E("u5-solve-brackets-both", 5, ["8.18"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    if (Math.random() < 0.5) {
      var a = ri(2, 4), b = ri(2, 5), c = ri(-6, 6), d = ri(2, 4), e = ri(1, 4), f = ri(-6, 6);
      var den = a * b - d * e, num = d * f - a * c;
      if (den === 0 || num % den !== 0) continue;
      var x0 = num / den;
      if (x0 === 0 || Math.abs(x0) > 9) continue;
      var sol = "Développe les deux parenthèses, puis regroupe les termes : \\[ \\begin{aligned} " + a + "(" + u5lin(b, c) + ") &= " + d + "(" + u5lin(e, f) + ") \\\\ " + u5lin(a * b, a * c) + " &= " + u5lin(d * e, d * f) + " \\\\ " + fmtD(den) + "x &= " + fmtD(num) + " \\\\ x &= " + fmtD(x0) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x0) + "\\)</b>.";
      return numq("Résous l'équation \\(" + a + "(" + u5lin(b, c) + ") = " + d + "(" + u5lin(e, f) + ")\\). Quelle est la valeur de \\(x\\) ?", x0, 0.01, sol, { mode: "brackets", a: a, b: b, c: c, d: d, e: e, f: f });
    }
    var a1 = ri(2, 9), c1 = ri(2, 9), b1 = ri(-12, 12), d1 = ri(-12, 12);
    if (a1 === c1) continue;
    var den1 = a1 - c1, num1 = d1 - b1;
    if (num1 % den1 !== 0) continue;
    var x1 = num1 / den1;
    if (x1 === 0 || Math.abs(x1) > 9) continue;
    var sol1 = "Regroupe les termes en x d'un côté et les constantes de l'autre : \\[ \\begin{aligned} " + u5lin(a1, b1) + " &= " + u5lin(c1, d1) + " \\\\ " + fmtD(den1) + "x &= " + fmtD(num1) + " \\\\ x &= " + fmtD(x1) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x1) + "\\)</b>.";
    return numq("Résous l'équation \\(" + u5lin(a1, b1) + " = " + u5lin(c1, d1) + "\\). Quelle est la valeur de \\(x\\) ?", x1, 0.01, sol1, { mode: "both-sides", a: a1, b: b1, c: c1, d: d1 });
  }
  return numq("Résous l'équation \\(5x + 3 = 2x + 12\\). Quelle est la valeur de \\(x\\) ?", 3, 0.01, "Regroupe les termes : \\[ \\begin{aligned} 5x+3 &= 2x+12 \\\\ 3x &= 9 \\\\ x &= 3 \\end{aligned} \\] Donc la solution est <b>\\(x = 3\\)</b>.", { mode: "both-sides", a: 5, b: 3, c: 2, d: 12 });
}, ["Développe d'abord les parenthèses, puis rassemble tous les termes en x d'un même côté.", "Développe d'abord les parenthèses pour que chaque terme soit visible, puis regroupe séparément les termes en x et les constantes."]);

// 4. L1, 8.19: solve by inspection.
E("u5-inspection-basic", 5, ["8.19"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var a = ri(2, 9), x0 = ri(-9, 9); if (x0 === 0) x0 = 6;
    var b = a * x0;
    var cands = [
      { t: fmtD(x0 + a), fb: "C'est trop grand : " + fmtD(a) + " fois cette valeur donne plus que " + fmtD(b) + "." },
      { t: fmtD(x0 - a), fb: "C'est trop petit : " + fmtD(a) + " fois cette valeur donne moins que " + fmtD(b) + "." },
      { t: fmtD(x0 + 1), fb: "C'est proche, mais " + fmtD(a) + " fois cette valeur ne donne pas " + fmtD(b) + "." },
      { t: fmtD(-x0), fb: "Attention au signe : " + fmtD(a) + " fois cette valeur donne le signe opposé." },
      { t: fmtD(a), fb: "C'est le multiplicateur lui-même, pas la valeur qui fonctionne." }
    ];
    var ds = u5pick3(fmtD(x0), cands);
    var sol = "Demande-toi quel nombre multiplié par \\(" + fmtD(a) + "\\) donne \\(" + fmtD(b) + "\\) : \\[ \\begin{aligned} " + fmtD(a) + " \\times " + fmtD(x0) + " &= " + fmtD(b) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x0) + "\\)</b>.";
    return mcq("Résous \\(" + fmtD(a) + "x = " + fmtD(b) + "\\) par inspection. Par inspection veut dire repérer la valeur qui fonctionne, sans étapes écrites.", { t: fmtD(x0), fb: "Exact : " + fmtD(a) + " fois cette valeur donne " + fmtD(b) + "." }, ds, sol, { mode: "ax=b", a: a, b: b });
  }
  var a2 = ri(2, 6), b2 = ri(-8, 8); if (b2 === 0) b2 = 5;
  var x1 = a2 * b2;
  var cands2 = [
    { t: fmtD(x1 + a2), fb: "C'est trop grand : en le divisant par " + fmtD(a2) + ", on obtient plus que " + fmtD(b2) + "." },
    { t: fmtD(x1 - a2), fb: "C'est trop petit : en le divisant par " + fmtD(a2) + ", on obtient moins que " + fmtD(b2) + "." },
    { t: fmtD(b2), fb: "C'est le résultat de la division, pas la valeur de départ." },
    { t: fmtD(-x1), fb: "Attention au signe : en divisant cette valeur par " + fmtD(a2) + ", on obtient le signe opposé." }
  ];
  var ds2 = u5pick3(fmtD(x1), cands2);
  var sol2 = "Demande-toi quel nombre divisé par \\(" + fmtD(a2) + "\\) donne \\(" + fmtD(b2) + "\\) : \\[ \\begin{aligned} " + fmtD(x1) + " \\div " + fmtD(a2) + " &= " + fmtD(b2) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x1) + "\\)</b>.";
  return mcq("Résous \\(" + FR("x", a2) + " = " + fmtD(b2) + "\\) par inspection. Par inspection veut dire repérer la valeur qui fonctionne, sans étapes écrites.", { t: fmtD(x1), fb: "Exact : cette valeur divisée par " + fmtD(a2) + " donne " + fmtD(b2) + "." }, ds2, sol2, { mode: "x/a=b", a: a2, b: b2 });
}, ["Pense au fait de multiplication ou de division caché dans l'équation.", "Demande-toi d'abord : quel nombre, multiplié par le coefficient (ou divisé par lui), donne le côté droit ?"]);

// 5. L2, 8.19: systematic trial with tried values shown.
E("u5-trial-table", 5, ["8.19"], 1, "gen", function () {
  var a = ri(2, 6), x0 = ri(3, 9), b = ri(1, 9);
  var c = a * x0 + b, v1 = a * (x0 - 2) + b, v2 = a * (x0 - 1) + b, v3 = a * (x0 + 1) + b;
  var prompt = "Sam résout \\(" + u5lin(a, b) + " = " + fmtD(c) + "\\) par essai systématique, en essayant une valeur à la fois. Essayer \\(x = " + fmtD(x0 - 2) + "\\) donne un côté gauche de " + fmtD(v1) + ". Essayer \\(x = " + fmtD(x0 - 1) + "\\) donne un côté gauche de " + fmtD(v2) + ". Quelle valeur résout l'équation ?";
  var cands = [
    { t: fmtD(x0 - 1), fb: "Cette valeur a déjà été essayée : elle donne " + fmtD(v2) + ", pas " + fmtD(c) + "." },
    { t: fmtD(x0 - 2), fb: "Cette valeur a déjà été essayée : elle donne " + fmtD(v1) + ", pas " + fmtD(c) + "." },
    { t: fmtD(x0 + 1), fb: "Cela va un pas trop loin : cela donne un côté gauche de " + fmtD(v3) + ", au-delà de la cible." }
  ];
  var sol = "Le côté gauche augmente de \\(" + fmtD(a) + "\\) chaque fois que x augmente de 1, et il doit encore passer de \\(" + fmtD(v2) + "\\) à \\(" + fmtD(c) + "\\) : \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmtD(c) + " \\text{ when } x = " + fmtD(x0) + " \\end{aligned} \\] Donc la solution est <b>\\(x = " + fmtD(x0) + "\\)</b>.";
  return mcq(prompt, { t: fmtD(x0), fb: "Exact : en la substituant, le côté gauche devient égal à " + fmtD(c) + "." }, cands, sol, { mode: "trial", a: a, b: b, c: c });
}, ["Regarde comment le côté gauche change d'une valeur essayée à la suivante.", "Trouve d'abord à quelle distance du but se trouve la dernière valeur essayée, et combien chaque pas de 1 en x ajoute."]);

// 6. L1, 8.20: choose the value that is the solution.
E("u5-which-is-solution", 5, ["8.20"], 1, "gen", function () {
  var a = ri(2, 7), x0 = ri(-6, 9), b = ri(-9, 9);
  var c = a * x0 + b;
  function fbFor(v) { return "En substituant \\(x = " + fmtD(v) + "\\), le côté gauche donne " + fmtD(a * v + b) + ", ce qui n'est pas " + fmtD(c) + "."; }
  var cands = [
    { t: fmtD(x0 + 1), fb: fbFor(x0 + 1) },
    { t: fmtD(x0 - 1), fb: fbFor(x0 - 1) },
    { t: fmtD(x0 + 2), fb: fbFor(x0 + 2) }
  ];
  var sol = "Substitue la valeur et compare les deux côtés : \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmtD(a) + "(" + fmtD(x0) + ")" + (b >= 0 ? "+" + fmtD(b) : "-" + fmtD(-b)) + " \\\\ &= " + fmtD(c) + " \\end{aligned} \\] Les deux côtés correspondent, donc la solution est <b>\\(x = " + fmtD(x0) + "\\)</b>.";
  return mcq("Quelle valeur est la solution de \\(" + u5lin(a, b) + " = " + fmtD(c) + "\\) ?", { t: fmtD(x0), fb: "Exact : en la substituant, les deux côtés deviennent égaux." }, cands, sol, { mode: "which-sol", a: a, b: b, c: c });
}, ["Une solution est une valeur qui rend les deux côtés égaux quand on la substitue.", "Substitue d'abord une valeur et calcule le côté gauche, puis compare-le au côté droit."]);

// 7. L2, 8.20, CR 2: a shown check with a wrong verdict or a slip.
E("u5-verify-error", 5, ["8.20"], 2, "gen", function () {
  var a = ri(2, 6), x0 = ri(-5, 8), b = ri(-8, 8);
  var c = a * x0 + b, w = x0 + pick([-2, -1, 1, 2]);
  var trueL = a * w + b;
  if (Math.random() < 0.5) {
    var promptA = "Un élève vérifie si \\(x = " + fmtD(w) + "\\) résout \\(" + u5lin(a, b) + " = " + fmtD(c) + "\\). L'élève substitue et obtient correctement un côté gauche de " + fmtD(trueL) + ", puis écrit : cela correspond, donc \\(x = " + fmtD(w) + "\\) est la solution. Donne la conclusion correcte au sujet de cette vérification.";
    var corrA = "Le calcul est correct, mais " + fmtD(trueL) + " n'est pas égal à " + fmtD(c) + ", donc \\(x = " + fmtD(w) + "\\) n'est pas la solution.";
    var dsA = [
      { t: "La vérification est entièrement correcte, et \\(x = " + fmtD(w) + "\\) est la solution de l'équation.", fb: "Regarde encore les deux valeurs : le côté gauche et le côté droit sont des nombres différents." },
      { t: "La substitution contient une erreur de calcul, et la corriger montre que \\(x = " + fmtD(w) + "\\) est la solution.", fb: "La substitution elle-même a été calculée correctement ; l'erreur est dans la conclusion qu'on en tire." },
      { t: "Toute valeur substituée dans une équation est automatiquement une solution de cette équation.", fb: "La substitution n'est que le test ; la valeur est une solution seulement quand les deux côtés donnent le même résultat." }
    ];
    var solA = "Compare les deux côtés après la substitution : \\[ \\begin{aligned} \\text{côté gauche} &= " + fmtD(trueL) + " \\\\ \\text{côté droit} &= " + fmtD(c) + " \\end{aligned} \\] Les côtés ne sont pas égaux, donc la conclusion correcte est que <b>" + corrA + "</b>";
    return mcq(promptA, { t: corrA, fb: "Exact : une solution doit rendre les deux côtés égaux, et ici ils ne le sont pas." }, dsA, solA, { mode: "wrong-verdict", a: a, b: b, c: c, w: w });
  }
  var fakeL = c;
  var promptB = "Un élève vérifie si \\(x = " + fmtD(w) + "\\) résout \\(" + u5lin(a, b) + " = " + fmtD(c) + "\\). L'élève écrit que le côté gauche vaut " + fmtD(fakeL) + " et conclut que \\(x = " + fmtD(w) + "\\) est la solution. Donne la conclusion correcte au sujet de cette vérification.";
  var corrB = "Il y a une erreur de calcul : le côté gauche vaut en réalité " + fmtD(trueL) + ", pas " + fmtD(c) + ", donc \\(x = " + fmtD(w) + "\\) n'est pas la solution.";
  var dsB = [
    { t: "La vérification est entièrement correcte, et \\(x = " + fmtD(w) + "\\) est la solution de l'équation, avec les deux côtés égaux.", fb: "Refais la substitution toi-même : le côté gauche ne donne pas la valeur écrite par l'élève." },
    { t: "Le calcul est correct, mais les deux côtés ne sont toujours pas égaux, donc ce n'est pas la solution ici.", fb: "Le côté gauche indiqué est faux ; refaire la substitution donne une autre valeur." },
    { t: "Toute valeur substituée dans une équation est automatiquement une solution de cette équation dans tous les cas.", fb: "La substitution n'est que le test ; la valeur est une solution seulement quand les deux côtés donnent le même résultat." }
  ];
  var solB = "Refais la substitution avec soin : \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmtD(a) + "(" + fmtD(w) + ")" + (b >= 0 ? "+" + fmtD(b) : "-" + fmtD(-b)) + " \\\\ &= " + fmtD(trueL) + " \\end{aligned} \\] Le côté gauche ne vaut pas " + fmtD(c) + ", donc la conclusion correcte est que <b>" + corrB + "</b>";
  return mcq(promptB, { t: corrB, fb: "Exact : refaire la substitution révèle l'erreur et le vrai côté gauche." }, dsB, solB, { mode: "slip", a: a, b: b, c: c, w: w });
}, ["Refais la substitution toi-même avant de juger la conclusion de l'élève.", "Calcule d'abord le côté gauche avec la valeur donnée, puis compare-le au côté droit."]);

// 8. L2, 8.21, var: what a solution means in context.
E("u5-meaning-of-solution", 5, ["8.21"], 1, "var", varset([
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 8n+5 &= 53 \\\\ 8n &= 48 \\\\ n &= 6 \\end{aligned} \\] Ici, n compte les billets, donc la solution veut dire que <b>tu peux acheter 6 billets pour un total de 53 $</b>.";
    return mcq("Les billets de concert coûtent 8 $ chacun, plus des frais de réservation de 5 $ payés une fois. L'équation \\(8n + 5 = 53\\) modélise le coût total, et sa solution est \\(n = 6\\). Que veut dire la solution dans cette situation ?", { t: "Tu peux acheter 6 billets pour un total de 53 $.", fb: "Exact : n compte les billets, et 6 donne un total de 53 $." }, [
      { t: "Chaque billet coûte 6 $ en fin de compte pour chaque personne.", fb: "Le 6 compte les billets ; le prix d'un billet reste 8 $." },
      { t: "Les frais de réservation reviennent à 6 $.", fb: "Les frais de réservation sont les 5 $ fixes ; le 6 est la valeur de n, le nombre de billets." },
      { t: "Six amis paient chacun des frais de 53 $.", fb: "Les 53 $ sont le coût total unique, pas des frais payés par chaque personne." }
    ], sol, { mode: "meaning-tickets" });
  },
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 3+2h &= 15 \\\\ 2h &= 12 \\\\ h &= 6 \\end{aligned} \\] Ici, h compte les heures, donc la solution veut dire que <b>après 6 heures, la température atteint 15 degrés</b>.";
    return mcq("Un matin froid commence à 3 degrés et la température monte de 2 degrés chaque heure. L'équation \\(3 + 2h = 15\\) modélise la température, et sa solution est \\(h = 6\\). Que veut dire la solution dans cette situation ?", { t: "Après 6 heures, la température atteint 15 degrés.", fb: "Exact : h compte les heures, et 6 donne une température de 15 degrés." }, [
      { t: "La température monte de 6 degrés chaque heure.", fb: "La montée chaque heure est les 2 degrés fixes ; le 6 est la valeur de h, les heures." },
      { t: "La température commence à 6 degrés au début du matin.", fb: "La température de départ est les 3 degrés fixes ; le 6 compte les heures." },
      { t: "Il faut 15 heures pour atteindre 6 degrés.", fb: "Cela échange les deux nombres : 15 est la température cible et 6 est les heures." }
    ], sol, { mode: "meaning-temp" });
  },
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 20+7w &= 62 \\\\ 7w &= 42 \\\\ w &= 6 \\end{aligned} \\] Ici, w compte les semaines, donc la solution veut dire que <b>après 6 semaines d'épargne, Mia a 62 $</b>.";
    return mcq("Mia a 20 $ d'économisés et ajoute 7 $ chaque semaine. L'équation \\(20 + 7w = 62\\) modélise ses économies, et sa solution est \\(w = 6\\). Que veut dire la solution dans cette situation ?", { t: "Après 6 semaines d'épargne, Mia a 62 $.", fb: "Exact : w compte les semaines, et 6 donne des économies de 62 $." }, [
      { t: "Mia économise 6 $ chaque semaine.", fb: "Elle économise les 7 $ fixes chaque semaine ; le 6 est la valeur de w, les semaines." },
      { t: "Mia a commencé avec seulement 6 $ d'économisés au départ.", fb: "Elle a commencé avec les 20 $ fixes ; le 6 compte les semaines d'épargne." },
      { t: "Mia aura 6 $ après 62 semaines.", fb: "Cela échange les deux nombres : 62 dollars est le but et 6 est les semaines." }
    ], sol, { mode: "meaning-savings" });
  },
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 2w+18 &= 34 \\\\ 2w &= 16 \\\\ w &= 8 \\end{aligned} \\] Ici, w est la largeur en centimètres, donc la solution veut dire que <b>la largeur du rectangle est de 8 cm</b>.";
    return mcq("Un rectangle a une longueur de 9 cm et une largeur de w cm. Son périmètre est de 34 cm, modélisé par \\(2w + 18 = 34\\), et la solution est \\(w = 8\\). Que veut dire la solution dans cette situation ?", { t: "La largeur du rectangle est de 8 cm.", fb: "Exact : w mesure la largeur, et 8 cm donne un périmètre de 34 cm." }, [
      { t: "Le périmètre du rectangle est de 8 cm.", fb: "Le périmètre est les 34 cm donnés ; le 8 est la valeur de w, la largeur." },
      { t: "La longueur du rectangle est de 8 cm.", fb: "La longueur est les 9 cm donnés ; w représente seulement la largeur." },
      { t: "L'aire du rectangle est de 8 cm carrés.", fb: "L'équation modélise le périmètre, pas l'aire ; le 8 est une longueur, la largeur." }
    ], sol, { mode: "meaning-perimeter" });
  },
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 3s+4 &= 40 \\\\ 3s &= 36 \\\\ s &= 12 \\end{aligned} \\] Ici, s compte les élèves dans une fourgonnette, donc la solution veut dire que <b>chaque fourgonnette transporte 12 élèves</b>.";
    return mcq("Trois fourgonnettes transportent chacune s élèves, et 4 autres élèves voyagent en voiture. L'équation \\(3s + 4 = 40\\) modélise les 40 élèves d'une sortie scolaire, et sa solution est \\(s = 12\\). Que veut dire la solution dans cette situation ?", { t: "Chaque fourgonnette transporte 12 élèves.", fb: "Exact : s compte les élèves par fourgonnette, et 12 donne un total de 40." }, [
      { t: "Il y a 12 fourgonnettes dans la sortie.", fb: "Il n'y a que 3 fourgonnettes ; le 12 est la valeur de s, les élèves dans chaque fourgonnette." },
      { t: "Un total de 12 élèves a participé à la sortie.", fb: "Le total est les 40 élèves donnés ; le 12 compte les élèves dans une fourgonnette." },
      { t: "La voiture transporte 12 élèves.", fb: "La voiture transporte les 4 élèves fixes ; le 12 appartient à chaque fourgonnette." }
    ], sol, { mode: "meaning-vans" });
  },
  function () {
    var sol = "Résous d'abord, puis relis la réponse dans le contexte de l'histoire : \\[ \\begin{aligned} 25+0,5g &= 31 \\\\ 0,5g &= 6 \\\\ g &= 12 \\end{aligned} \\] Ici, g compte les gigaoctets de données, donc la solution veut dire que <b>le client a utilisé 12 Go de données ce mois-là</b>.";
    return mcq("Un forfait de téléphone coûte 25 $ par mois plus 0,50 $ pour chaque gigaoctet (Go) de données utilisé. L'équation \\(25 + 0,5g = 31\\) modélise une facture, et sa solution est \\(g = 12\\). Que veut dire la solution dans cette situation ?", { t: "Le client a utilisé 12 Go de données ce mois-là.", fb: "Exact : g compte les gigaoctets, et 12 donne une facture de 31 $." }, [
      { t: "Le coût de base mensuel du forfait est de 12 $ chaque mois.", fb: "Le coût de base est les 25 $ fixes ; le 12 est la valeur de g, les gigaoctets." },
      { t: "Les données coûtent 12 $ pour chaque gigaoctet.", fb: "Les données coûtent les 0,50 $ fixes par gigaoctet ; le 12 compte les gigaoctets utilisés." },
      { t: "La facture couvre 12 mois de service.", fb: "L'équation modélise un seul mois ; le 12 compte les gigaoctets, pas les mois." }
    ], sol, { mode: "meaning-phone" });
  }
]), ["Résous le problème ou utilise la solution donnée, puis demande-toi ce que la variable compte dans l'histoire.", "Nomme d'abord ce que la variable représente dans l'histoire ; la solution est ce nombre de ces choses."]);

// 9. L2, 8.22, CR 3: word problem, two-step equation.
E("u5-word-two-step", 5, ["8.22"], 2, "gen", function () {
  var form = ri(0, 2);
  if (form === 0) {
    var a = ri(3, 9), n = ri(3, 14), b = ri(2, 12), c = a * n + b;
    var sol = "Soit n le nombre de billets. Le coût donne l'équation et sa solution : \\[ \\begin{aligned} " + fmtD(a) + "n+" + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "n &= " + fmtD(c - b) + " \\\\ n &= " + fmtD(n) + " \\end{aligned} \\] Donc le groupe a acheté <b>" + fmtD(n) + " billets</b>.";
    return numq("Un groupe achète des billets qui coûtent " + fmtDF(a, 2) + " $ chacun, plus des frais de réservation de " + fmtDF(b, 2) + " $ payés une fois. Le coût total est de " + fmtDF(c, 2) + " $. Combien de billets le groupe a-t-il achetés ?", n, 0.01, sol, { mode: "word-tickets", a: a, b: b, c: c });
  }
  if (form === 1) {
    var L = ri(4, 15), w = ri(3, 14), P = 2 * w + 2 * L;
    var sol2 = "Soit w la largeur. Le périmètre donne l'équation et sa solution : \\[ \\begin{aligned} 2w+" + fmtD(2 * L) + " &= " + fmtD(P) + " \\\\ 2w &= " + fmtD(P - 2 * L) + " \\\\ w &= " + fmtD(w) + " \\end{aligned} \\] Donc la largeur est de <b>" + fmtD(w) + " cm</b>.";
    return numq("Un rectangle a une longueur de " + fmtD(L) + " cm et un périmètre de " + fmtD(P) + " cm. Quelle est sa largeur, en centimètres ?", w, 0.01, sol2, { mode: "word-perimeter", a: L, b: P });
  }
  var a3 = ri(2, 8), n3 = ri(4, 16), b3 = ri(3, 15), c3 = a3 * n3 + b3;
  var sol3 = "Soit n le nombre de cahiers. Le coût donne l'équation et sa solution : \\[ \\begin{aligned} " + fmtD(a3) + "n+" + fmtD(b3) + " &= " + fmtD(c3) + " \\\\ " + fmtD(a3) + "n &= " + fmtD(c3 - b3) + " \\\\ n &= " + fmtD(n3) + " \\end{aligned} \\] Donc Sara a acheté <b>" + fmtD(n3) + " cahiers</b>.";
  return numq("Sara achète des cahiers qui coûtent " + fmtDF(a3, 2) + " $ chacun, plus un stylo pour " + fmtDF(b3, 2) + " $. Elle dépense " + fmtDF(c3, 2) + " $ en tout. Combien de cahiers a-t-elle achetés ?", n3, 0.01, sol3, { mode: "word-notebooks", a: a3, b: b3, c: c3 });
}, ["Écris d'abord une équation pour l'histoire : un taux fois l'inconnue, plus un montant fixe, égale le total.", "Décide d'abord ce que la variable compte, puis construis l'équation à partir de l'histoire."]);

// 10. L2, 8.22, CR 2: word problem, brackets or both sides.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.22 names modelling a problem using a linear equation and solving it; both templates are canonical, and the rows stem states the row's seat count as s plus the dealt offset outright.
// LEVELBASIS: u5-word-brackets=model a two-plan or grouped-rows problem with a linear equation and solve (8.22)
E("u5-word-brackets", 5, ["8.22"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var x0 = ri(3, 12), a = ri(3, 8), c = ri(1, a - 1), b = ri(5, 30), d = b + (a - c) * x0;
    var sol = "Soit g les gigaoctets utilisés. Égaler les coûts des deux forfaits donne : \\[ \\begin{aligned} " + fmtD(a) + "g+" + fmtD(b) + " &= " + fmtD(c) + "g+" + fmtD(d) + " \\\\ " + fmtD(a - c) + "g &= " + fmtD(d - b) + " \\\\ g &= " + fmtD(x0) + " \\end{aligned} \\] Donc les forfaits coûtent le même prix à <b>" + fmtD(x0) + " Go</b>.";
    return numq("Le forfait A coûte " + fmtDF(b, 2) + " $ par mois plus " + fmtDF(a, 2) + " $ pour chaque gigaoctet (Go) de données. Le forfait B coûte " + fmtDF(d, 2) + " $ par mois plus " + fmtDF(c, 2) + " $ pour chaque Go. Pour combien de Go les deux forfaits coûtent-ils le même prix, en dollars ?", x0, 0.01, sol, { mode: "word-plans", a: a, b: b, c: c, d: d });
  }
  var a2 = ri(2, 6), c2 = ri(2, 9), x1 = ri(3, 15), T = a2 * (x1 + c2);
  var sol2 = "Soit s les sièges dans la partie courte de chaque rangée. Le total donne l'équation et sa solution : \\[ \\begin{aligned} " + fmtD(a2) + "(s+" + fmtD(c2) + ") &= " + fmtD(T) + " \\\\ s+" + fmtD(c2) + " &= " + fmtD(T / a2) + " \\\\ s &= " + fmtD(x1) + " \\end{aligned} \\] Donc la partie courte de chaque rangée a <b>" + fmtD(x1) + " sièges</b>.";
  return numq("Un théâtre a " + fmtD(a2) + " rangées identiques. Chaque rangée a une partie courte avec s sièges et une partie longue avec " + fmtD(c2) + " sièges de plus que la partie courte, donc chaque rangée a s + " + fmtD(c2) + " sièges en tout. Le théâtre a " + fmtD(T) + " sièges en tout. Combien de sièges y a-t-il dans la partie courte de chaque rangée ?", x1, 0.01, sol2, { mode: "word-rows", a: a2, b: c2, c: T });
}, ["Mets en place l'équation décrite par l'histoire, parenthèses ou deux côtés inclus, avant de résoudre.", "Écris d'abord le coût ou le total de chaque côté de l'histoire comme une expression en l'inconnue."]);

// 11. L1, 8.1: translate a word statement into an inequality.
E("u5-translate-inequality", 5, ["8.1"], 1, "gen", function () {
  var cases = [
    { phrase: "au moins", r: "ge", why: "« Au moins » veut dire ce montant ou plus, donc le signe est « supérieur ou égal »." },
    { phrase: "au maximum", r: "le", why: "« Au maximum » veut dire ce montant ou moins, donc le signe est « inférieur ou égal »." },
    { phrase: "plus de", r: "gt", why: "« Plus de » veut dire strictement plus grand, et le montant lui-même ne compte pas." },
    { phrase: "moins de", r: "lt", why: "« Moins de » veut dire strictement plus petit, et le montant lui-même ne compte pas." },
    { phrase: "pas plus de", r: "le", why: "« Pas plus de » veut dire ce montant ou moins, donc le signe est « inférieur ou égal »." }
  ];
  var ctxs = [
    { v: "n", what: "Un nombre n", tail: "" },
    { v: "a", what: "Ton âge a, en ans", tail: "" },
    { v: "s", what: "Le montant dépensé, s, en dollars", tail: "" },
    { v: "h", what: "La taille h, en centimètres", tail: "" }
  ];
  var cs = pick(cases), cx = pick(ctxs), k = pick([3, 5, 8, 10, 12, 16, 18, 21, 25, 30, 40, 50, 65, 100]);
  var corr = u5ineqTex(cx.v, cs.r, fmtD(k));
  var others = ["lt", "gt", "le", "ge"].filter(function (r) { return r !== cs.r; });
  var ds = others.map(function (r) { return { t: u5ineqTex(cx.v, r, fmtD(k)), fb: "Ce signe ne correspond pas à l'expression « " + cs.phrase + " » ; vérifie si le montant lui-même est permis." }; });
  var sol = cs.why + " Donc l'énoncé se traduit par <b>" + corr + "</b>.";
  return mcq(cx.what + " : " + cs.phrase + " " + fmtD(k) + ". Quelle inéquation montre cela ?", { t: corr, fb: "Exact. " + cs.why }, ds, sol, { mode: "translate", r: cs.r, k: k, v: cx.v });
}, ["Décide d'abord si le montant limite lui-même est permis ; cela choisit un signe strict ou un signe avec égalité.", "Associe d'abord l'expression : « au moins » et « au maximum » incluent le montant, « plus de » et « moins de » l'excluent."]);

// 12. L1, 8.2: which rational number can be a solution.
E("u5-possible-solution", 5, ["8.2"], 1, "gen", function () {
  function disp(v) { if (Math.abs(v * 2 - Math.round(v * 2)) < 1e-9 && Math.abs(v - Math.round(v)) > 1e-9) return "\\(" + FR(Math.round(2 * v), 2) + "\\)"; return fmtD(v); }
  for (var att = 0; att < 200; att++) {
    var k = ri(-4, 9), r = pick(["lt", "gt", "le", "ge"]);
    var pool = [k - 2, k - 1.5, k - 1, k - 0.5, k, k + 0.5, k + 1, k + 1.5, k + 2];
    var sat = pool.filter(function (v) { return u5holds(v, r, k); });
    var not = pool.filter(function (v) { return !u5holds(v, r, k); });
    if (sat.length < 1 || not.length < 3) continue;
    var cv = pick(sat), bad = shuffle(not).slice(0, 3);
    var corr = disp(cv);
    var ds = bad.map(function (v) { return { t: disp(v), fb: "Cette valeur ne satisfait pas l'inéquation ; la substituer rend l'énoncé faux." }; });
    if (u5pick3(corr, ds).length < 3) continue;
    var sol = "Teste la valeur dans l'inéquation : \\[ \\begin{aligned} " + fmtD(cv) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] L'énoncé est vrai pour cette valeur, donc une solution possible est <b>" + corr + "</b>.";
    return mcq("Quel nombre est une solution possible de \\(" + "x " + u5sym(r) + " " + fmtD(k) + "\\) ? Une solution possible est une valeur qui rend l'inéquation vraie.", { t: corr, fb: "Exact : la substituer rend l'inéquation vraie." }, ds, sol, { mode: "possible", r: r, k: k, v: cv });
  }
  return mcq("Quel nombre est une solution possible de \\(x \\le 3\\) ? Une solution possible est une valeur qui rend l'inéquation vraie.", { t: fmtD(2), fb: "Exact : la substituer rend l'inéquation vraie." }, [{ t: fmtD(4), fb: "Cette valeur ne satisfait pas l'inéquation." }, { t: fmtD(5), fb: "Cette valeur ne satisfait pas l'inéquation." }, { t: fmtD(7), fb: "Cette valeur ne satisfait pas l'inéquation." }], "Le test donne \\(2 \\le 3\\), ce qui est vrai, donc une solution possible est <b>2</b>.", { mode: "possible", r: "le", k: 3, v: 2 });
}, ["Substitue chaque choix dans l'inéquation et garde celui qui donne un énoncé vrai.", "Vérifie d'abord la valeur limite elle-même, puis vérifie les valeurs de chaque côté."]);

// 13. L2, 8.3, CR 2: which list all satisfy an inequality.
E("u5-list-satisfies", 5, ["8.3"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var k = ri(-3, 8), r = pick(["lt", "gt", "le", "ge"]);
    var sat = [], not = [];
    for (var v = k - 6; v <= k + 6; v++) { (u5holds(v, r, k) ? sat : not).push(v); }
    if (sat.length < 3 || not.length < 3) continue;
    var good = shuffle(sat).slice(0, 3).sort(function (x, y) { return x - y; });
    var bads = shuffle(not).slice(0, 3);
    var base = shuffle(sat).slice(0, 2);
    function listStr(arr) { return arr.slice().sort(function (x, y) { return x - y; }).map(fmtD).join(", "); }
    var corr = listStr(good);
    var mk = function (badV, pos) { var arr = base.slice(); arr.splice(pos, 0, badV); return listStr(arr); };
    var cands = [
      { t: mk(bads[0], 0), fb: "La valeur " + fmtD(bads[0]) + " dans cette liste ne satisfait pas l'inéquation." },
      { t: mk(bads[1], 1), fb: "La valeur " + fmtD(bads[1]) + " dans cette liste ne satisfait pas l'inéquation." },
      { t: mk(bads[2], 2), fb: "La valeur " + fmtD(bads[2]) + " dans cette liste ne satisfait pas l'inéquation." }
    ];
    var ds = u5pick3(corr, cands);
    if (ds.length < 3) continue;
    var sol = "Vérifie chaque valeur de la liste par substitution. Pour la bonne liste : \\[ \\begin{aligned} " + good.map(function (g) { return fmtD(g) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k); }).join(" \\\\ ") + " \\end{aligned} \\] Chaque énoncé est vrai, donc la liste où toutes les valeurs satisfont l'inéquation est <b>" + corr + "</b>.";
    return mcq("Quelle liste contient des valeurs qui satisfont TOUTES \\(" + "x " + u5sym(r) + " " + fmtD(k) + "\\) ?", { t: corr, fb: "Exact : chaque valeur de cette liste rend l'inéquation vraie." }, ds, sol, { mode: "list-all", r: r, k: k });
  }
  return mcq("Quelle liste contient des valeurs qui satisfont TOUTES \\(x < 2\\) ?", { t: "-1, 0, 1", fb: "Exact : chaque valeur de cette liste rend l'inéquation vraie." }, [{ t: "0, 1, 2", fb: "La valeur 2 dans cette liste ne satisfait pas l'inéquation." }, { t: "-2, -1, 3", fb: "La valeur 3 dans cette liste ne satisfait pas l'inéquation." }, { t: "1, 2, 3", fb: "Les valeurs 2 et 3 dans cette liste ne satisfont pas l'inéquation." }], "Chacun de -1, 0 et 1 est plus petit que 2, donc la liste est <b>-1, 0, 1</b>.", { mode: "list-all", r: "lt", k: 2 });
}, ["Teste chaque valeur d'une liste ; une seule valeur qui échoue élimine toute la liste.", "Teste d'abord la valeur limite dans chaque liste, car c'est celle qui risque le plus d'échouer."]);

// 14. L2, 8.24: number line graph to inequality.
E("u5-graph-to-ineq", 5, ["8.24"], 1, "gen", function () {
  var k = ri(-8, 8), r = pick(["lt", "gt", "le", "ge"]);
  var closed = (r === "le" || r === "ge"), dir = (r === "gt" || r === "ge") ? "right" : "left";
  var corr = u5ineqTex("x", r, fmtD(k));
  var others = ["lt", "gt", "le", "ge"].filter(function (s) { return s !== r; });
  var fbMap = { lt: "Cela utilise un signe strict dans le mauvais sens pour ce graphique ; vérifie le cercle et le sens de l'ombrage.", gt: "Cela pointe l'ombrage dans le mauvais sens ou utilise le mauvais cercle pour ce graphique.", le: "Cela ne correspond pas à la fois au type de cercle et au sens de l'ombrage dans le graphique.", ge: "Cela ne correspond pas à la fois au type de cercle et au sens de l'ombrage dans le graphique." };
  var ds = others.map(function (s) { return { t: u5ineqTex("x", s, fmtD(k)), fb: fbMap[s] }; });
  var sol = "Le cercle se trouve à \\(" + fmtD(k) + "\\), il est " + (closed ? "fermé, donc le point limite est inclus et le signe a une partie « égal »" : "ouvert, donc le point limite n'est pas inclus et le signe est strict") + ", et l'ombrage va vers la " + (dir === "right" ? "droite" : "gauche") + ". Donc le graphique représente <b>" + corr + "</b>.";
  var q = mcq("La droite numérique du diagramme représente graphiquement une inéquation. Quelle inéquation le graphique représente-t-il ?", { t: corr, fb: "Exact : le type de cercle, sa position et le sens de l'ombrage correspondent tous." }, ds, sol, { mode: "graph-to-ineq", r: r, k: k });
  q.figure = u5line(k, closed, dir);
  return q;
}, ["Lis le graphique en trois parties : où se trouve le cercle, s'il est ouvert ou fermé, et dans quel sens va l'ombrage.", "Trouve d'abord le nombre sous le cercle ; c'est la valeur limite dans chaque choix."]);

// 15. L2, 8.24: boundary value of a described graph.
E("u5-graph-boundary", 5, ["8.24"], 1, "gen", function () {
  var k = ri(-9, 9), r = pick(["lt", "gt", "le", "ge"]);
  var closed = (r === "le" || r === "ge"), dir = (r === "gt" || r === "ge") ? "right" : "left";
  var sol = "Le cercle se trouve toujours sur la valeur limite de l'inéquation, le nombre auquel la variable est comparée : \\[ \\begin{aligned} x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] Donc le cercle se trouve sur <b>" + fmtD(k) + "</b>.";
  return numq("L'inéquation \\(" + "x " + u5sym(r) + " " + fmtD(k) + "\\) est représentée sur une droite numérique. Le graphique a un cercle " + (closed ? "fermé" : "ouvert") + " et l'ombrage va vers la " + (dir === "right" ? "droite" : "gauche") + ". Sur quel nombre le cercle se trouve-t-il ?", k, 0.01, sol, { mode: "boundary", r: r, k: k });
}, ["Le cercle se trouve sur le nombre auquel la variable est comparée dans l'inéquation.", "Trouve d'abord la constante de l'autre côté du signe d'inéquation par rapport à x."]);

// 16. L2, 8.25, CR 3: solve an inequality with addition or subtraction.
E("u5-solve-ineq-addsub", 5, ["8.25"], 1, "gen", function () {
  var r = pick(["lt", "gt", "le", "ge"]), sym = u5sym(r);
  if (Math.random() < 0.5) {
    var b = ri(2, 12), k = ri(-8, 10), c = k + b;
    var sol = "Défais l'addition en soustrayant le même montant des deux côtés ; additionner ou soustraire ne change jamais le sens du signe : \\[ \\begin{aligned} x+" + fmtD(b) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c) + " \\\\ x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(k) + "</b>.";
    return numq("Résous l'inéquation \\(x + " + fmtD(b) + " " + sym + " " + fmtD(c) + "\\). La solution a la forme \\(x " + sym + " k\\). Que vaut \\(k\\) ?", k, 0.01, sol, { mode: "x+b", b: b, c: c, r: r });
  }
  var b2 = ri(2, 12), k2 = ri(-8, 10), c2 = k2 - b2;
  var sol2 = "Défais la soustraction en ajoutant le même montant aux deux côtés ; additionner ou soustraire ne change jamais le sens du signe : \\[ \\begin{aligned} x-" + fmtD(b2) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c2) + " \\\\ x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k2) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(k2) + "</b>.";
  return numq("Résous l'inéquation \\(x - " + fmtD(b2) + " " + sym + " " + fmtD(c2) + "\\). La solution a la forme \\(x " + sym + " k\\). Que vaut \\(k\\) ?", k2, 0.01, sol2, { mode: "x-b", b: b2, c: c2, r: r });
}, ["Utilise l'opération inverse des deux côtés, comme tu le ferais pour une équation.", "Décide d'abord ce qui a été fait à x, puis défais-le des deux côtés du signe."]);

// 17. L2, 8.26: solve an inequality, positive division.
E("u5-solve-ineq-pos-div", 5, ["8.26"], 2, "gen", function () {
  var a = ri(2, 8), k = ri(-6, 9), b = ri(-11, 11); if (b === 0) b = 4;
  var c = a * k + b, r = pick(["lt", "gt", "le", "ge"]), fr = u5flip(r);
  var alt = u5fracTex(c + b, a);
  var corr = u5ineqTex("x", r, fmtD(k));
  var ds = [
    { t: u5ineqTex("x", fr, fmtD(k)), fb: "La valeur limite est bonne, mais diviser par un nombre positif garde le sens du signe ; il ne s'inverse pas." },
    { t: u5ineqTex("x", r, alt), fb: "Cette valeur limite vient d'un déplacement de la constante dans le mauvais sens avant la division." },
    { t: u5ineqTex("x", fr, alt), fb: "Cela contient les deux erreurs : la constante a été déplacée dans le mauvais sens et le signe a été inversé sans raison." }
  ];
  var sol = "Isole x étape par étape ; le diviseur est positif, donc le signe reste tel quel : \\[ \\begin{aligned} " + u5lin(a, b) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c) + " \\\\ " + fmtD(a) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c - b) + " \\\\ x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] Donc la solution est <b>" + corr + "</b>.";
  return mcq("Résous l'inéquation \\(" + u5lin(a, b) + " " + u5sym(r) + " " + fmtD(c) + "\\). Quelle inéquation est la solution ?", { t: corr, fb: "Exact : la constante a été défaite, puis les deux côtés ont été divisés par le coefficient positif." }, ds, sol, { mode: "pos-div", a: a, b: b, c: c, r: r });
}, ["Résous-la comme l'équation correspondante, et rappelle-toi que diviser par un nombre positif n'inverse jamais le signe.", "Défais d'abord le terme constant, puis divise les deux côtés par le coefficient de x."]);

// 18. L2, 8.26: negative coefficient, sign must flip.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.26 names generalizing and applying the rule for multiplying or dividing by a negative number; each deal is the two-step solve with the flip at the division step.
// LEVELBASIS: u5-solve-ineq-neg-flip=solve a two-step inequality with a negative coefficient, flipping the sign (8.26)
E("u5-solve-ineq-neg-flip", 5, ["8.26"], 2, "gen", function () {
  var a = ri(2, 6), k = ri(-6, 6); if (k === 0) k = 3;
  var b = ri(-9, 9); if (b === 0) b = 5;
  var c = -a * k + b, r = pick(["lt", "gt", "le", "ge"]), fr = u5flip(r);
  var alt = u5fracTex(-c, a);
  var corr = u5ineqTex("x", fr, fmtD(k));
  var ds = [
    { t: u5ineqTex("x", r, fmtD(k)), fb: "Cela garde le sens d'origine, mais diviser les deux côtés par un nombre négatif inverse le signe." },
    { t: u5ineqTex("x", fr, alt), fb: "Cette valeur limite vient d'une division faite avant que le terme constant soit retiré du côté gauche." },
    { t: u5ineqTex("x", r, alt), fb: "Cela contient les deux erreurs : la constante a été mal traitée et le signe n'a pas été inversé pour le diviseur négatif." }
  ];
  var sol = "Isole x, et inverse le signe quand tu divises par le coefficient négatif : \\[ \\begin{aligned} " + u5lin(-a, b) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c) + " \\\\ " + fmtD(-a) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c - b) + " \\\\ x &" + (fr === "lt" || fr === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] Donc la solution est <b>" + corr + "</b>.";
  return mcq("Résous l'inéquation \\(" + u5lin(-a, b) + " " + u5sym(r) + " " + fmtD(c) + "\\). Quelle inéquation est la solution ?", { t: corr, fb: "Exact : la valeur limite est bonne et le signe a été inversé pour le diviseur négatif." }, ds, sol, { mode: "neg-flip", a: a, b: b, c: c, r: r });
}, ["Surveille l'étape où tu divises par le coefficient : un diviseur négatif inverse le signe d'inéquation.", "Déplace d'abord le terme constant, puis note le signe du coefficient avant de diviser."]);

// 19. L2, 8.27: multi-step inequality with a negative coefficient, boundary value.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.27 names solving a linear inequality algebraically; the stem hands over the solution's form and the work is the taught expand and flip routine.
// LEVELBASIS: u5-solve-ineq-multistep-neg=solve a multistep inequality with a negative coefficient and give the boundary value (8.27)
E("u5-solve-ineq-multistep-neg", 5, ["8.27"], 2, "gen", function () {
  var r = pick(["lt", "gt", "le", "ge"]), fr = u5flip(r);
  var fsym = (fr === "lt" || fr === "le") ? "<" : ">";
  if (Math.random() < 0.5) {
    var a = ri(2, 6), k = ri(-6, 7), b = ri(-10, 15), c = b - a * k;
    var sol = "Traite le terme comme un coefficient négatif et inverse le signe à l'étape de la division : \\[ \\begin{aligned} " + fmtD(b) + "-" + fmtD(a) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c) + " \\\\ " + fmtD(-a) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c - b) + " \\\\ x &" + fsym + " " + fmtD(k) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(k) + "</b>.";
    return numq("Résous l'inéquation \\(" + fmtD(b) + " - " + fmtD(a) + "x " + u5sym(r) + " " + fmtD(c) + "\\). La solution a la forme \\(x " + u5sym(fr) + " k\\). Que vaut \\(k\\) ?", k, 0.01, sol, { mode: "b-ax", a: a, b: b, c: c, r: r });
  }
  var a2 = ri(2, 5), c0 = ri(2, 8), k2 = ri(-5, 7), d = a2 * (c0 - k2);
  var sol2 = "Développe d'abord la parenthèse, puis inverse le signe quand tu divises par le coefficient négatif : \\[ \\begin{aligned} " + fmtD(a2) + "(" + fmtD(c0) + "-x) &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(d) + " \\\\ " + fmtD(a2 * c0) + "-" + fmtD(a2) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(d) + " \\\\ " + fmtD(-a2) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(d - a2 * c0) + " \\\\ x &" + fsym + " " + fmtD(k2) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(k2) + "</b>.";
  return numq("Résous l'inéquation \\(" + fmtD(a2) + "(" + fmtD(c0) + " - x) " + u5sym(r) + " " + fmtD(d) + "\\). La solution a la forme \\(x " + u5sym(fr) + " k\\). Que vaut \\(k\\) ?", k2, 0.01, sol2, { mode: "a(c-x)", a: a2, b: c0, c: d, r: r });
}, ["Développe les parenthèses et regroupe d'abord le terme en x ; l'inversion du signe se fait à la division finale par un nombre négatif.", "Développe ou simplifie d'abord le côté gauche jusqu'à ce que le terme en x ait un coefficient négatif."]);

// 20. L2, 8.27: choose the fully correct two-step solution.
E("u5-solve-ineq-two-step-choose", 5, ["8.27"], 2, "gen", function () {
  var a = ri(2, 8), k = ri(-6, 9), b = ri(2, 11), c = a * k - b, r = pick(["lt", "gt", "le", "ge"]), fr = u5flip(r);
  var alt = u5fracTex(c - b, a);
  var corr = u5ineqTex("x", r, fmtD(k));
  var ds = [
    { t: u5ineqTex("x", fr, fmtD(k)), fb: "La valeur limite est bonne, mais rien ici n'inverse le signe : le coefficient de x est positif." },
    { t: u5ineqTex("x", r, alt), fb: "Cette valeur limite vient d'une deuxième soustraction de la constante au lieu de la rajouter." },
    { t: u5ineqTex("x", fr, alt), fb: "Cela contient les deux erreurs : la constante a été traitée dans le mauvais sens et le signe a été inversé sans raison." }
  ];
  var sol = "Défais la soustraction en ajoutant aux deux côtés, puis divise par le coefficient positif : \\[ \\begin{aligned} " + fmtD(a) + "x-" + fmtD(b) + " &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c) + " \\\\ " + fmtD(a) + "x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(c + b) + " \\\\ x &" + (r === "lt" || r === "le" ? "<" : ">") + " " + fmtD(k) + " \\end{aligned} \\] Donc la solution entièrement correcte est <b>" + corr + "</b>.";
  return mcq("Quelle inéquation est la solution entièrement correcte de \\(" + fmtD(a) + "x - " + fmtD(b) + " " + u5sym(r) + " " + fmtD(c) + "\\) ?", { t: corr, fb: "Exact : les deux étapes sont bonnes et le sens du signe est inchangé." }, ds, sol, { mode: "two-step-choose", a: a, b: b, c: c, r: r });
}, ["Résous le problème toi-même, une étape à la fois, puis compare ton résultat aux choix.", "Défais d'abord le terme constant en l'ajoutant aux deux côtés, puis divise."]);

// 21. L2, 8.28, var: equation process vs inequality process.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.28 names comparing the process for an equation with the process for an inequality; the key is the taught comparison recognized among false variants.
// LEVELBASIS: u5-compare-eq-ineq-process=recognize the taught comparison of the equation and inequality processes (8.28)
E("u5-compare-eq-ineq-process", 5, ["8.28"], 2, "var", varset([
  function () {
    var sol = "Les deux problèmes divisent par \\(-2\\), mais seule l'inéquation change de sens : \\[ \\begin{aligned} -2x &= 6 \\\\ x &= -3 \\end{aligned} \\] \\[ \\begin{aligned} -2x &> 6 \\\\ x &< -3 \\end{aligned} \\] Donc l'énoncé vrai est que <b>les étapes sont les mêmes, mais le signe d'inéquation s'inverse quand on divise par un nombre négatif</b>.";
    return mcq("Compare la résolution de \\(-2x = 6\\) avec celle de \\(-2x > 6\\). Quel énoncé au sujet des deux démarches est vrai ?", { t: "Les étapes sont les mêmes, mais le signe d'inéquation s'inverse quand les deux côtés sont divisés par -2.", fb: "Exact : diviser par un nombre négatif inverse un signe d'inéquation, et une équation n'a pas de signe à inverser." }, [
      { t: "Les démarches sont identiques en tout, y compris le sens final du signe à la toute fin du travail.", fb: "Une équation n'a pas de signe d'inéquation ; seule l'inéquation peut s'inverser, et elle le fait ici." },
      { t: "L'équation inverse aussi quelque chose quand les deux côtés sont divisés par -2 pendant la résolution du problème.", fb: "Les signes d'égalité ne s'inversent jamais ; la règle d'inversion appartient aux inéquations seulement." },
      { t: "Aucun des deux problèmes n'a besoin de l'étape de division, car on peut simplement laisser tomber le -2 ici.", fb: "Le coefficient doit être défait dans les deux problèmes ; le laisser tomber change la valeur de x." }
    ], sol, { mode: "cmp-proc-neg" });
  },
  function () {
    var sol = "Les étapes de résolution sont identiques parce que le diviseur est positif : \\[ \\begin{aligned} 3x &= 12 \\\\ x &= 4 \\end{aligned} \\] \\[ \\begin{aligned} 3x &< 12 \\\\ x &< 4 \\end{aligned} \\] La différence est dans les réponses, donc l'énoncé vrai est que <b>les démarches sont les mêmes, mais l'équation a une seule solution et l'inéquation a un ensemble de valeurs</b>.";
    return mcq("Compare la résolution de \\(3x = 12\\) avec celle de \\(3x < 12\\). Quel énoncé au sujet des deux démarches est vrai ?", { t: "Les démarches sont les mêmes ; seules les réponses diffèrent, une seule valeur contre un ensemble de valeurs.", fb: "Exact : diviser par 3, un nombre positif, fonctionne de la même façon, et les réponses diffèrent en nature." }, [
      { t: "Le signe d'inéquation s'inverse, parce que chaque étape de division inverse une inéquation dans tous ces problèmes.", fb: "Le signe s'inverse seulement pour un diviseur négatif ; 3 est positif, donc aucune inversion ne se produit." },
      { t: "L'inéquation demande une étape de résolution de plus que l'équation n'a pas du tout dans ce cas.", fb: "Les deux prennent la même seule étape de division ; aucune étape n'est ajoutée pour l'inéquation." },
      { t: "L'équation a un ensemble de solutions et l'inéquation en a une seule dans le problème montré ici.", fb: "C'est l'inverse : l'équation fixe x à une seule valeur, l'inéquation permet un ensemble de valeurs." }
    ], sol, { mode: "cmp-proc-pos" });
  },
  function () {
    var sol = "Additionner et soustraire se comportent de la même façon dans les deux : \\[ \\begin{aligned} x+5 &= 9 \\\\ x &= 4 \\end{aligned} \\] \\[ \\begin{aligned} x+5 &> 9 \\\\ x &> 4 \\end{aligned} \\] Aucune inversion de signe ne se produit pour une addition, donc l'énoncé vrai est que <b>les étapes sont les mêmes et le sens du signe reste le même</b>.";
    return mcq("Compare la résolution de \\(x + 5 = 9\\) avec celle de \\(x + 5 > 9\\). Quel énoncé au sujet des deux démarches est vrai ?", { t: "Les étapes sont les mêmes, et soustraire 5 des deux côtés laisse le sens de l'inéquation inchangé.", fb: "Exact : additionner ou soustraire le même montant ne change jamais le sens d'une inéquation." }, [
      { t: "Le signe d'inéquation s'inverse quand on soustrait 5 des deux côtés dans ce problème.", fb: "L'inversion est liée à la multiplication ou à la division par un nombre négatif, pas à la soustraction d'une constante." },
      { t: "L'inéquation doit être résolue par essais, tandis que l'équation se résout par opérations inverses.", fb: "Les deux se résolvent ici par la même opération inverse : soustraire 5 des deux côtés." },
      { t: "Les deux problèmes ont exactement la même réponse, la seule et unique valeur 4.", fb: "La réponse de l'inéquation est un ensemble de valeurs plus grandes que 4, pas la seule valeur 4." }
    ], sol, { mode: "cmp-proc-add" });
  },
  function () {
    var sol = "Les deux problèmes demandent d'isoler le terme en x, et seule l'inéquation s'inverse : \\[ \\begin{aligned} -x &= 4 \\\\ x &= -4 \\end{aligned} \\] \\[ \\begin{aligned} -x &\\le 4 \\\\ x &\\ge -4 \\end{aligned} \\] Donc l'énoncé vrai est que <b>diviser par -1 inverse l'inéquation mais laisse la réponse de l'équation à une seule valeur</b>.";
    return mcq("Compare la résolution de \\(-x = 4\\) avec celle de \\(-x \\le 4\\). Quel énoncé au sujet des deux démarches est vrai ?", { t: "Les deux divisent par -1, mais seule l'inéquation s'inverse, ce qui change son sens pour « supérieur ou égal ».", fb: "Exact : le coefficient caché est -1, et diviser par lui inverse l'inéquation seulement." }, [
      { t: "Aucune réponse ne change de sens, parce que le coefficient de x ressemble à un simple signe moins placé devant le x.", fb: "Ce signe moins est un coefficient de -1, et diviser par un nombre négatif inverse une inéquation." },
      { t: "La réponse de l'équation devient un ensemble et celle de l'inéquation devient une seule valeur ici.", fb: "C'est l'inverse : les équations donnent une seule valeur ici, les inéquations donnent un ensemble." },
      { t: "L'inéquation garde son sens parce que les parties « égal » ne s'inversent jamais du tout dans ce cas.", fb: "Le signe entier, partie « égal » incluse, s'inverse quand on divise par un nombre négatif." }
    ], sol, { mode: "cmp-proc-negone" });
  },
  function () {
    var sol = "La valeur limite est partagée, et les étapes de résolution sont les mêmes : \\[ \\begin{aligned} 5x &= 20 \\\\ x &= 4 \\end{aligned} \\] \\[ \\begin{aligned} 5x &\\ge 20 \\\\ x &\\ge 4 \\end{aligned} \\] Donc l'énoncé vrai est que <b>la solution de l'équation est la valeur limite de la solution de l'inéquation, et elle y est incluse</b>.";
    return mcq("Compare la résolution de \\(5x = 20\\) avec celle de \\(5x \\ge 20\\). Quel énoncé au sujet des deux démarches est vrai ?", { t: "Les démarches sont les mêmes, et la solution de l'équation, 4, est la valeur limite de la solution de l'inéquation.", fb: "Exact : les deux divisent par 5, et 4 est là où commence l'ensemble de valeurs de l'inéquation." }, [
      { t: "Les démarches diffèrent parce que le signe d'inéquation s'inverse quand on divise par le nombre positif 5 dans ce problème.", fb: "Cinq est positif, donc aucune inversion ne se produit ; les démarches sont les mêmes, étape par étape." },
      { t: "La solution de l'équation, 4, ne fait pas partie de la réponse de l'inéquation du tout dans ce problème.", fb: "La partie « ou égal » inclut la valeur limite, donc 4 satisfait bien l'inéquation." },
      { t: "L'inéquation n'a pas de valeur limite, car sa réponse est un ensemble de valeurs qui continue sans fin.", fb: "Chaque ensemble de valeurs ici commence à une valeur limite ; ici, c'est 4." }
    ], sol, { mode: "cmp-proc-boundary" });
  }
]), ["Résous les deux problèmes côte à côte et surveille la seule étape où ils peuvent différer.", "Fais d'abord les étapes partagées ; demande-toi ensuite si un diviseur négatif apparaît, car c'est la seule différence de démarche."]);

// 22. L2, 8.29, var: numbers satisfying the inequality but not the equation.
E("u5-compare-eq-ineq-solutions", 5, ["8.29"], 1, "var", varset([
  function () {
    var sol = "L'équation est satisfaite seulement par 5, tandis que l'inéquation permet tout ce qui est plus grand : \\[ \\begin{aligned} 6 &> 5 \\\\ 5 &= 5 \\end{aligned} \\] Donc le nombre qui satisfait l'inéquation mais pas l'équation est <b>6</b>.";
    return mcq("L'équation \\(x = 5\\) et l'inéquation \\(x > 5\\) utilisent la même valeur limite. Quel nombre satisfait l'inéquation mais ne satisfait PAS l'équation ?", { t: "6", fb: "Exact : 6 est plus grand que 5, donc il convient à l'inéquation, et ce n'est pas la valeur de l'équation." }, [
      { t: "5", fb: "Cette valeur satisfait l'équation, et l'inéquation stricte l'exclut." },
      { t: "4", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." },
      { t: "3", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." }
    ], sol, { mode: "cmp-sol-gt" });
  },
  function () {
    var sol = "L'équation est satisfaite seulement par 3, tandis que l'inéquation permet aussi les valeurs plus petites : \\[ \\begin{aligned} 2 &\\le 3 \\\\ 3 &= 3 \\end{aligned} \\] Donc le nombre qui satisfait l'inéquation mais pas l'équation est <b>2</b>.";
    return mcq("L'équation \\(x = 3\\) et l'inéquation \\(x \\le 3\\) utilisent la même valeur limite. Quel nombre satisfait l'inéquation mais ne satisfait PAS l'équation ?", { t: "2", fb: "Exact : 2 est plus petit que 3, donc il convient à l'inéquation, et ce n'est pas la valeur de l'équation." }, [
      { t: "3", fb: "Cette valeur satisfait les deux énoncés, donc ce n'est pas celle demandée." },
      { t: "4", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." },
      { t: "5", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." }
    ], sol, { mode: "cmp-sol-le" });
  },
  function () {
    var sol = "L'équation est satisfaite seulement par -2, tandis que l'inéquation permet tout ce qui est plus petit : \\[ \\begin{aligned} -3 &< -2 \\\\ -2 &= -2 \\end{aligned} \\] Donc le nombre qui satisfait l'inéquation mais pas l'équation est <b>-3</b>.";
    return mcq("L'équation \\(x = -2\\) et l'inéquation \\(x < -2\\) utilisent la même valeur limite. Quel nombre satisfait l'inéquation mais ne satisfait PAS l'équation ?", { t: "-3", fb: "Exact : -3 est plus petit que -2, donc il convient à l'inéquation, et ce n'est pas la valeur de l'équation." }, [
      { t: "-2", fb: "Cette valeur satisfait l'équation, et l'inéquation stricte l'exclut." },
      { t: "-1", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." },
      { t: "0", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." }
    ], sol, { mode: "cmp-sol-ltneg" });
  },
  function () {
    var sol = "Résoudre les deux donne la même valeur limite, 4, et l'inéquation permet aussi les valeurs plus grandes : \\[ \\begin{aligned} 2(5) &= 10 > 8 \\\\ 2(4) &= 8 \\end{aligned} \\] Donc le nombre qui satisfait l'inéquation mais pas l'équation est <b>5</b>.";
    return mcq("L'équation \\(2x = 8\\) et l'inéquation \\(2x > 8\\) partagent une valeur limite. Quel nombre satisfait l'inéquation mais ne satisfait PAS l'équation ?", { t: "5", fb: "Exact : doubler 5 donne 10, ce qui convient à l'inéquation, et 5 n'est pas la solution de l'équation." }, [
      { t: "4", fb: "Cette valeur est la solution de l'équation, et l'inéquation stricte l'exclut." },
      { t: "3", fb: "Cette valeur ne satisfait aucun des deux énoncés ; la doubler ne donne que 6." },
      { t: "2", fb: "Cette valeur ne satisfait aucun des deux énoncés ; la doubler ne donne que 4." }
    ], sol, { mode: "cmp-sol-double" });
  },
  function () {
    var sol = "L'équation est satisfaite seulement par 7, tandis que l'inéquation permet aussi les valeurs plus grandes, valeur limite incluse : \\[ \\begin{aligned} 8 &\\ge 7 \\\\ 7 &= 7 \\end{aligned} \\] Donc le nombre qui satisfait l'inéquation mais pas l'équation est <b>8</b>.";
    return mcq("L'équation \\(x = 7\\) et l'inéquation \\(x \\ge 7\\) utilisent la même valeur limite. Quel nombre satisfait l'inéquation mais ne satisfait PAS l'équation ?", { t: "8", fb: "Exact : 8 est plus grand que 7, donc il convient à l'inéquation, et ce n'est pas la valeur de l'équation." }, [
      { t: "7", fb: "Cette valeur satisfait les deux énoncés, donc ce n'est pas celle demandée." },
      { t: "6", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." },
      { t: "5", fb: "Cette valeur ne satisfait aucun des deux énoncés ; elle est du mauvais côté de la valeur limite." }
    ], sol, { mode: "cmp-sol-ge" });
  }
]), ["Teste chaque choix dans les deux énoncés ; le nombre cherché passe l'inéquation et échoue l'équation.", "Trouve d'abord la solution de l'équation et élimine-la, puis teste le reste dans l'inéquation."]);

// 23. L2, 8.30: context inequality with its graph shown.
E("u5-context-graph", 5, ["8.30"], 1, "gen", function () {
  var ctxs = [
    { v: "s", r: "le", text: function (k) { return "Un club scolaire peut dépenser au maximum " + fmtDF(k, 2) + " $ en fournitures. Soit s le montant dépensé, en dollars."; } },
    { v: "a", r: "ge", text: function (k) { return "Les passagers doivent mesurer au moins " + fmtD(k) + " cm pour un certain manège. Soit a la taille d'un passager, en centimètres."; } },
    { v: "p", r: "lt", text: function (k) { return "Chaque morceau coupé d'une planche doit être plus court que " + fmtD(k) + " cm. Soit p la longueur d'un morceau, en centimètres."; } },
    { v: "g", r: "gt", text: function (k) { return "Une équipe doit marquer plus de " + fmtD(k) + " points pour avancer. Soit g les points marqués par l'équipe."; } }
  ];
  var cx = pick(ctxs), k = ri(6, 40) * pick([1, 1, 2, 5]);
  var closed = (cx.r === "le" || cx.r === "ge"), dir = (cx.r === "gt" || cx.r === "ge") ? "right" : "left";
  var corr = u5ineqTex(cx.v, cx.r, fmtD(k));
  var others = ["lt", "gt", "le", "ge"].filter(function (s) { return s !== cx.r; });
  var ds = others.map(function (s) { return { t: u5ineqTex(cx.v, s, fmtD(k)), fb: "Cette inéquation ne correspond pas au graphique : vérifie le type de cercle et le sens de l'ombrage par rapport à l'histoire." }; });
  var sol = "L'histoire donne la valeur limite \\(" + fmtD(k) + "\\), et le graphique montre un cercle " + (closed ? "fermé" : "ouvert") + " à cet endroit, avec l'ombrage vers la " + (dir === "right" ? "droite" : "gauche") + ". Donc l'inéquation pour la situation est <b>" + corr + "</b>.";
  var q = mcq(cx.text(k) + " La droite numérique du diagramme représente les montants qui conviennent à la situation. Quelle inéquation décrit la situation ?", { t: corr, fb: "Exact : la variable, la valeur limite, le type de cercle et le sens de l'ombrage correspondent tous à l'histoire." }, ds, sol, { mode: "context-graph", r: cx.r, k: k, v: cx.v });
  q.figure = u5line(k, closed, dir);
  return q;
}, ["Traduis l'histoire en inéquation, puis vérifie-la contre le cercle et l'ombrage du graphique.", "Trouve d'abord le nombre limite dans l'histoire ; le cercle du graphique se trouve sur ce même nombre."]);

// 24. L2, 8.30: context problem, boundary value.
E("u5-context-boundary", 5, ["8.30"], 2, "gen", function () {
  var form = ri(0, 2);
  if (form === 0) {
    var a = ri(2, 9), b = ri(3, 15), n = ri(3, 15), c = a * n + b;
    var sol = "La valeur limite est là où le total égale exactement le budget : \\[ \\begin{aligned} " + fmtD(a) + "n+" + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "n &= " + fmtD(c - b) + " \\\\ n &= " + fmtD(n) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(n) + "</b>.";
    return numq("Les billets de cinéma coûtent " + fmtDF(a, 2) + " $ chacun, plus des frais de réservation de " + fmtDF(b, 2) + " $ payés une fois. Jay a au maximum " + fmtDF(c, 2) + " $ à dépenser, modélisé par " + fmtD(a) + "n + " + fmtD(b) + " \\(\\le\\) " + fmtD(c) + ", où n est le nombre de billets. La valeur limite est la valeur de n quand le total égale exactement le budget. Quelle est la valeur limite ?", n, 0.01, sol, { mode: "ctx-tickets", a: a, b: b, c: c });
  }
  if (form === 1) {
    var a2 = ri(3, 8), b2 = ri(2, 10), n2 = ri(4, 14), c2 = a2 * n2 + b2;
    var sol2 = "La valeur limite est là où la masse totale égale exactement la limite : \\[ \\begin{aligned} " + fmtD(a2) + "m+" + fmtD(b2) + " &= " + fmtD(c2) + " \\\\ " + fmtD(a2) + "m &= " + fmtD(c2 - b2) + " \\\\ m &= " + fmtD(n2) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(n2) + "</b>.";
    return numq("Une caisse de levage pèse " + fmtD(b2) + " kg vide. Chaque boîte chargée dedans pèse " + fmtD(a2) + " kg. La masse totale doit être d'au maximum " + fmtD(c2) + " kg, modélisé par " + fmtD(a2) + "m + " + fmtD(b2) + " \\(\\le\\) " + fmtD(c2) + ", où m est le nombre de boîtes. La valeur limite est la valeur de m quand le total égale exactement la limite. Quelle est la valeur limite ?", n2, 0.01, sol2, { mode: "ctx-mass", a: a2, b: b2, c: c2 });
  }
  var a3 = ri(2, 7), b3 = ri(4, 12), n3 = ri(3, 12), c3 = a3 * n3 + b3;
  var sol3 = "La valeur limite est là où les points atteignent exactement la cible : \\[ \\begin{aligned} " + fmtD(a3) + "g+" + fmtD(b3) + " &= " + fmtD(c3) + " \\\\ " + fmtD(a3) + "g &= " + fmtD(c3 - b3) + " \\\\ g &= " + fmtD(n3) + " \\end{aligned} \\] Donc la valeur limite est <b>" + fmtD(n3) + "</b>.";
  return numq("Un jeu donne " + fmtD(a3) + " points pour chaque but et un bonus unique de " + fmtD(b3) + " points. Un joueur veut au moins " + fmtD(c3) + " points, modélisé par " + fmtD(a3) + "g + " + fmtD(b3) + " \\(\\ge\\) " + fmtD(c3) + ", où g est le nombre de buts. La valeur limite est la valeur de g quand les points égalent exactement la cible. Quelle est la valeur limite ?", n3, 0.01, sol3, { mode: "ctx-points", a: a3, b: b3, c: c3 });
}, ["La valeur limite vient de l'équation correspondante : transforme l'inéquation en équation et résous-la.", "Remplace d'abord le signe d'inéquation par un signe d'égalité ; la solution de cette équation est la valeur limite."]);


// Helpers for entries 25 to 28; prefixed u5b to avoid clashing with the u5 helpers above.
function u5bPhrase(r) { return r === "ge" ? "au moins" : r === "le" ? "au plus" : r === "gt" ? "plus de" : "moins de"; }
function u5bDirChar(r) { return (r === "lt" || r === "le") ? "<" : ">"; }
function u5bSolWord(isSol) { return isSol ? "est une solution" : "n'est pas une solution"; }

// 25. L1, 8.1: read an inequality in symbols and choose the matching word statement.
E("u5-ineq-to-words", 5, ["8.1"], 1, "gen", function () {
  var ctxs = [
    { v: "h", desc: "h est la taille d'un passager en centimètres", lead: "La taille d'un passager", unit: "centimètres", ks: [100, 110, 120, 130, 140, 150] },
    { v: "a", desc: "a est l'âge d'un élève en ans", lead: "L'âge d'un élève", unit: "ans", ks: [5, 6, 10, 12, 14, 16, 18] },
    { v: "s", desc: "s est le montant dépensé en dollars", lead: "Le montant dépensé", unit: "dollars", ks: [10, 20, 25, 40, 50, 75, 100] },
    { v: "m", desc: "m est la masse totale dans un monte-charge en kilogrammes", lead: "La masse totale dans le monte-charge", unit: "kilogrammes", ks: [200, 300, 400, 500, 600, 800, 1000] },
    { v: "t", desc: "t est le temps d'attente en minutes", lead: "Le temps d'attente", unit: "minutes", ks: [5, 10, 15, 20, 30, 45, 60] },
    { v: "w", desc: "w est l'eau dans un réservoir en litres", lead: "L'eau dans le réservoir", unit: "litres", ks: [50, 80, 100, 150, 200, 250, 300] },
    { v: "p", desc: "p représente les points marqués par une équipe", lead: "Les points marqués", unit: "points", ks: [10, 20, 30, 40, 50, 60] },
    { v: "d", desc: "d est la distance marchée en kilomètres", lead: "La distance marchée", unit: "kilomètres", ks: [2, 3, 5, 8, 10, 12, 15] }
  ];
  var cx = pick(ctxs), r = pick(["lt", "gt", "le", "ge"]), k = pick(cx.ks);
  function stmt(rr) { return cx.lead + " : " + u5bPhrase(rr) + " " + fmtD(k) + " " + cx.unit + "."; }
  var corr = stmt(r);
  var others = ["lt", "gt", "le", "ge"].filter(function (x) { return x !== r; });
  var ds = others.map(function (x) { return { t: stmt(x), fb: "Cet énoncé utilise l'expression « " + u5bPhrase(x) + " », qui correspond à un autre signe. Vérifie le sens du signe et si la valeur " + fmtD(k) + " elle-même est incluse." }; });
  var why = r === "ge" ? "Le signe veut dire la valeur elle-même ou plus, ce qui est l'expression « au moins »." : r === "le" ? "Le signe veut dire la valeur elle-même ou moins, ce qui est l'expression « au plus »." : r === "gt" ? "Le signe veut dire strictement plus, et la valeur elle-même ne compte pas, ce qui est l'expression « plus de »." : "Le signe veut dire strictement moins, et la valeur elle-même ne compte pas, ce qui est l'expression « moins de ».";
  var sol = why + " L'inéquation en symboles est : \\[ \\begin{aligned} " + cx.v + " &" + u5sym(r) + " " + fmtD(k) + " \\end{aligned} \\] Donc l'énoncé correspondant est <b>" + corr + "</b>";
  return mcq("Dans cette situation, " + cx.desc + ". La condition est écrite " + u5ineqTex(cx.v, r, fmtD(k)) + ". Quel énoncé correspond à cette inéquation ?", { t: corr, fb: "Exact. " + why }, ds, sol, { mode: "ineq-to-words", r: r, k: k, v: cx.v });
}, ["Regarde d'abord le signe : son sens te dit quel côté de la valeur compte.", "Décide si la valeur elle-même est incluse ; une partie « égal » dans le signe veut dire qu'elle l'est."]);

// 26. L2, 8.2: judge a shown substitution check for an inequality, where the work may slip or the verdict may be wrong.
E("u5-ineq-substitution-check", 5, ["8.2"], 2, "gen", function () {
  var a = ri(2, 5), b = ri(-6, 8); if (b === 0) b = 4;
  var w = ri(-4, 8), r = pick(["lt", "gt", "le", "ge"]);
  var trueL = a * w + b;
  var C = trueL + pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
  var isSol = u5holds(trueL, r, C);
  var roll = Math.random();
  var flaw = roll < 0.4 ? "none" : roll < 0.7 ? "arith" : "verdict";
  var shownL = trueL, shownClaim;
  if (flaw === "arith") { shownL = trueL + pick([-3, -2, -1, 1, 2, 3, a, -a]); shownClaim = u5holds(shownL, r, C); }
  else if (flaw === "verdict") { shownClaim = !isSol; }
  else { shownClaim = isSol; }
  var hasErr = flaw !== "none";
  var sub = fmtD(a) + "(" + fmtD(w) + ")" + (b >= 0 ? "+" + fmtD(b) : "-" + fmtD(-b));
  var ineq = u5lin(a, b) + " " + u5sym(r) + " " + fmtD(C);
  var prompt = "Un élève vérifie si \\(x = " + fmtD(w) + "\\) est une solution de \\(" + ineq + "\\). L'élève substitue et écrit \\(" + sub + " = " + fmtD(shownL) + "\\), puis écrit que \\(" + fmtD(shownL) + " " + u5sym(r) + " " + fmtD(C) + "\\) est " + (shownClaim ? "vrai" : "faux") + ", donc \\(x = " + fmtD(w) + "\\) " + u5bSolWord(shownClaim) + ". Quel énoncé au sujet de cette vérification est correct ?";
  function optText(err, solFlag) { return "Le travail montré " + (err ? "contient une erreur" : "est correct") + ", et \\(x = " + fmtD(w) + "\\) " + u5bSolWord(solFlag) + "."; }
  function optTextD(err, solFlag) { return "Le travail montré " + (err ? (hasErr ? "contient une erreur" : "a une erreur") : (hasErr ? "est tout à fait exact" : "est correct")) + ", et \\(x = " + fmtD(w) + "\\) " + (solFlag ? (isSol ? "est une solution" : "est une vraie solution") : (isSol ? "n'en est pas une" : "n'est pas une solution")) + "."; }
  var corr = optText(hasErr, isSol);
  var combos = [[true, true], [true, false], [false, true], [false, false]].filter(function (pr) { return !(pr[0] === hasErr && pr[1] === isSol); });
  var ds = combos.map(function (pr) {
    var parts = [];
    if (pr[0] !== hasErr) parts.push(hasErr ? "le travail montré contient bien une erreur" : "le travail montré ne contient pas d'erreur");
    if (pr[1] !== isSol) parts.push("en fait \\(x = " + fmtD(w) + "\\) " + u5bSolWord(isSol));
    return { t: optTextD(pr[0], pr[1]), fb: "Vérifie encore : " + parts.join(", et ") + "." };
  });
  var errNote = flaw === "arith" ? "La valeur " + fmtD(shownL) + " de l'élève est fausse ; le bon côté gauche est " + fmtD(trueL) + ". " : flaw === "verdict" ? "Le côté gauche de l'élève est bon, mais le verdict est faux. " : "Le travail de l'élève correspond à ceci. ";
  var sol = "Refais la substitution et compare les deux côtés : \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + sub + " \\\\ &= " + fmtD(trueL) + " \\end{aligned} \\] Puisque \\(" + fmtD(trueL) + " " + u5sym(r) + " " + fmtD(C) + "\\) est " + (isSol ? "vrai" : "faux") + ", \\(x = " + fmtD(w) + "\\) " + u5bSolWord(isSol) + ". " + errNote + "Donc l'énoncé correct est <b>" + corr + "</b>";
  return mcq(prompt, { t: corr, fb: "Exact : refaire la substitution donne un côté gauche de " + fmtD(trueL) + ", et la comparaison avec " + fmtD(C) + " règle le verdict." }, ds, sol, { mode: "ineq-check", a: a, b: b, w: w, r: r, c: C, flaw: flaw });
}, ["Refais la substitution toi-même et compare le côté gauche au côté droit avant de juger les mots de l'élève.", "Calcule d'abord le côté gauche avec la valeur donnée ; vérifie ensuite le nombre de l'élève et son verdict contre les tiens."]);

// 27. L2, 8.3: count how many listed values satisfy an inequality.
E("u5-count-satisfying", 5, ["8.3"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var form = ri(0, 1);
    var r = pick(["lt", "gt", "le", "ge"]);
    var k = ri(-4, 9);
    var b = ri(2, 6);
    var n = ri(4, 6);
    var pool = [];
    for (var v = k - 5; v <= k + 5; v++) pool.push(v);
    var vals = shuffle(pool).slice(0, n).sort(function (x, y) { return x - y; });
    var tests = vals.map(function (v) { return form === 0 ? v : v + b; });
    var cnt = 0;
    tests.forEach(function (tv) { if (u5holds(tv, r, k)) cnt++; });
    if (cnt < 1 || cnt > n - 1) continue;
    var lhs = form === 0 ? "x" : "x+" + fmtD(b);
    var listStr = vals.map(fmtD).join(", ");
    var lines = vals.map(function (v, i) { return fmtD(tests[i]) + " &" + u5sym(r) + " " + fmtD(k) + " \\quad \\text{" + (u5holds(tests[i], r, k) ? "vrai" : "faux") + "}"; }).join(" \\\\ ");
    var sol = "Substitue chaque valeur listée" + (form === 1 ? " dans \\(x + " + fmtD(b) + "\\), ce qui donne " + tests.map(fmtD).join(", ") + " dans l'ordre," : "") + " et vérifie chaque résultat contre " + fmtD(k) + " : \\[ \\begin{aligned} " + lines + " \\end{aligned} \\] Compter les énoncés vrais donne <b>" + fmtD(cnt) + "</b> des valeurs listées qui satisfont l'inéquation.";
    return numq("Combien des valeurs " + listStr + " satisfont l'inéquation \\(" + lhs + " " + u5sym(r) + " " + fmtD(k) + "\\) ?", cnt, 0.01, sol, { mode: form === 0 ? "count-x" : "count-x+b", r: r, k: k, b: b, n: n });
  }
  var solF = "Substitue chaque valeur listée et vérifie l'énoncé : \\[ \\begin{aligned} -1 &\\le 3 \\quad \\text{vrai} \\\\ 2 &\\le 3 \\quad \\text{vrai} \\\\ 3 &\\le 3 \\quad \\text{vrai} \\\\ 5 &\\le 3 \\quad \\text{faux} \\end{aligned} \\] Compter les énoncés vrais donne <b>3</b> des valeurs listées qui satisfont l'inéquation.";
  return numq("Combien des valeurs -1, 2, 3, 5 satisfont l'inéquation \\(x \\le 3\\) ?", 3, 0.01, solF, { mode: "count-x", r: "le", k: 3, b: 0, n: 4 });
}, ["Teste chaque valeur listée dans l'inéquation, une à la fois, et garde un compte courant.", "Teste d'abord la valeur limite elle-même, car la partie « égal » du signe décide si elle compte."]);

// 28. L2, 8.25: choose the correct solution of an inequality that needs only addition or subtraction.
E("u5-solve-ineq-addsub-choose", 5, ["8.25"], 1, "gen", function () {
  var r = pick(["lt", "gt", "le", "ge"]), fr = u5flip(r);
  var b = ri(2, 12), k = ri(-8, 10);
  var isAdd = Math.random() < 0.5;
  var c = isAdd ? k + b : k - b;
  var kW = isAdd ? c + b : c - b;
  var lhs = isAdd ? "x+" + fmtD(b) : "x-" + fmtD(b);
  var corr = u5ineqTex("x", r, fmtD(k));
  var ds = [
    { t: u5ineqTex("x", r, fmtD(kW)), fb: "Le sens est bon, mais cette valeur limite vient de " + (isAdd ? "l'addition" : "la soustraction") + " de " + fmtD(b) + " une deuxième fois au lieu de défaire l'opération sur x." },
    { t: u5ineqTex("x", fr, fmtD(k)), fb: "La valeur limite est bonne, mais additionner ou soustraire le même montant des deux côtés ne change jamais le sens du signe." },
    { t: u5ineqTex("x", fr, fmtD(kW)), fb: "Cela contient les deux erreurs : la valeur limite vient de la mauvaise opération, et le sens a été changé même si seule une addition ou une soustraction est en jeu." }
  ];
  var step = isAdd ? "Soustrais " + fmtD(b) + " des" : "Ajoute " + fmtD(b) + " aux";
  var sol = step + " deux côtés ; additionner ou soustraire ne change jamais le sens du signe : \\[ \\begin{aligned} " + lhs + " &" + u5bDirChar(r) + " " + fmtD(c) + " \\\\ x &" + u5bDirChar(r) + " " + fmtD(k) + " \\end{aligned} \\] Donc la solution est <b>" + corr + "</b>.";
  return mcq("Résous l'inéquation \\(" + lhs + " " + u5sym(r) + " " + fmtD(c) + "\\). Quelle inéquation est la solution ?", { t: corr, fb: "Exact : l'opération sur x a été défaite des deux côtés et le sens est resté le même." }, ds, sol, { mode: isAdd ? "choose-x+b" : "choose-x-b", b: b, c: c, r: r });
}, ["Défais ce qui a été fait à x, avec la même opération des deux côtés du signe.", "Décide d'abord si un montant a été ajouté à x ou soustrait de x, puis défais cette étape et garde le sens du signe."]);
/* TRANSLATOR NOTES
   - Terms where the glossary was silent: pattern = régularité (motif for a
     physical arrangement built from objects); stage = étape; step (the
     constant increase) = pas, and start value = valeur de départ, both
     following the French reference panel for this unit; figure = figure.
   - Item words in the entry 1 pick list translated: tiles = tuiles, dots =
     points, blocks = blocs, counters = jetons. Entry 13: matchsticks =
     allumettes (its item field is metadata only and was left as in the
     source, like the mode strings).
   - KaTeX \text{...} labels (step, start, total, value, Plan A, Plan B,
     difference) kept byte-identical to the source, following the precedent
     in panels-fr.htmlpart; only the prose around them was translated.
   - FMT-GEOM lines left as fmt( (SVG attribute or coordinate strings), each
     marked /* FMT-GEOM * / on its line: the u6graph X helper, the u6graph Y
     helper, the u6graph line-label positioning line, the u6graph
     point-label positioning line, the u6graph y-axis label line, and the
     u6stageFig mid line. Every other fmt( became fmtD(.
   - Money: the only generated "$" + fmt(...) expressions are the two entry
     12 solution totals; both were rewritten as fmtDF(...,2) + " $" per the
     money rule. Money in entries 2 and 3 is built from raw integer
     variables, so only the $ sign moved after the amount, as in the source.
   - Literal formatted numbers written into static prose: dollar amounts
     only, all in entry 4 variants: 1 $, 2 $, 3 $, 4 $, 5 $, 6 $, 7 $, 10 $
     (in combinations such as "frais de 10 $" and "3 $ chacun"). No literal
     decimals, percents or thousands occur in the source chunk, so no
     decimal-comma, percent or thousands literals were written.
   - Entry 14: the unit check ctx.indexOf("ride") was translated to
     ctx.indexOf("sortie") to match the translated context string; the
     logic is unchanged. Entry 12: the ctx.xu comparison literals were
     translated together with the ctx.xu values (Go de données, jours
     loués, heures louées) so the same branches are taken.
   - Axis unit labels in ctx objects are display text and were translated
     (heures, minutes, articles, semaines, photos, jours, Go); the yl "$"
     label is a currency symbol only and was kept.
   - Unsure: the pattern/step terminology above (régularité, pas, étape)
     should be confirmed by the guide reconciliation pass.
*/
