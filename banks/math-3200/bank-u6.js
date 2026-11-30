// Math 3200 Unit 6 Trigonometric Identities question bank
// CRMARKS: u6-approx-solutions=2
// CRMARKS: u6-coincidence-check-cr=2
// CRMARKS: u6-exact-values=2
// CRMARKS: u6-lost-solutions-cr=3
// CRMARKS: u6-nonpermissible-basic=2
// CRMARKS: u6-nonpermissible-identity=2
// CRMARKS: u6-numeric-verify=1
// CRMARKS: u6-proof-direct=3
// CRMARKS: u6-proof-invalid-step-cr=4
// CRMARKS: u6-proof-strategy=3
// CRMARKS: u6-simplify-expression=2
// CRMARKS: u6-solve-double-angle=2
// CRMARKS: u6-solve-identity-sub=3
// CRMARKS: u6-solve-quadratic=2
// CRMARKS: u6-verify-solution=1
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-identity-or-equation=2
// CRMARKS: u6-graphical-validity=2
// CRMARKS: u6-proof-next-step=2
// CRMARKS: u6-error-analysis=3
// BIMODAL: u6-solve-quadratic=a
// BIMODAL: u6-solve-identity-sub=a
// BIMODAL: u6-solve-double-angle=a
// BIMODAL: u6-simplify-expression=b
// BIMODAL: u6-nonpermissible-identity=a
// BIMODAL: u6-lost-solutions-cr=a
// BIMODAL: u6-exact-values=a
// BIMODAL: u6-coincidence-check-cr=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-identity-or-equation=a
// BIMODAL: u6-graphical-validity=b
// BIMODAL: u6-proof-next-step=b
// BIMODAL: u6-error-analysis=b
// Route 1 written-eligibility registration, November 25, 2026 (Strengthening Plan, Math 3200 Units 6 to 9):
// u6-why-insufficient registers as class b prose (its stem, reworded to an imperative the same
// day, is answerable without the options). u6-proof-invalid-step was checked and NOT registered:
// the November 19, 2026 bimodal classification judged it a spot-the-error form (answer is a bare
// step label) and it sits on the gate's REMOVED list; revisiting that is Jason's call.
// CRMARKS: u6-why-insufficient=3
// BIMODAL: u6-why-insufficient=b
/* ================= Unit 6: Trigonometric Identities ================= */
/* ================= Unit 6: Trigonometric Identities =================
   Helpers are prefixed u6; the only other top-level statements are E(...) calls.
   22 entries: L1 6, L2 10, L3 6. Codes: MA3200.7.34 to 7.37, 7.39 to 7.46. */

function u6gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }

function u6fr(n, d) { /* signed reduced fraction as a KaTeX body (no delimiters) */
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  var g = u6gcd(n, d); n /= g; d /= g;
  var s = n < 0 ? "-" : ""; n = Math.abs(n);
  if (d === 1) return s + n;
  return s + "\\frac{" + n + "}{" + d + "}";
}

function u6val(kind, deg) { /* numeric value of a ratio at a degree measure */
  var th = deg * Math.PI / 180, sv = Math.sin(th), cv = Math.cos(th);
  if (kind === "sin") return sv;
  if (kind === "cos") return cv;
  if (kind === "tan") return sv / cv;
  if (kind === "csc") return 1 / sv;
  if (kind === "sec") return 1 / cv;
  return cv / sv;
}

var u6DEGS = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
var u6KINDS = ["sin", "cos", "tan", "csc", "sec", "cot"];

function u6radS(deg) { /* radian string body for a special degree, principal value in [0, 360) */
  deg = ((deg % 360) + 360) % 360;
  if (deg === 0) return "0";
  var g = u6gcd(deg, 180), n = deg / g, d = 180 / g;
  if (d === 1) return n === 1 ? "\\pi" : n + "\\pi";
  if (n === 1) return "\\frac{\\pi}{" + d + "}";
  return "\\frac{" + n + "\\pi}{" + d + "}";
}

function u6angM(d, rad) { return rad ? u6radS(d) : d + "^\\circ"; } /* angle body for inside math */
function u6ang(d, rad) { return rad ? "\\(" + u6radS(d) + "\\)" : d + "°"; } /* standalone angle */

function u6setStr(set, rad) { /* solution-set option string, ascending */
  var s = set.slice().sort(function (a, b) { return a - b; });
  if (rad) return "\\(" + s.map(function (d) { return u6radS(d); }).join(", ") + "\\)";
  return s.map(function (d) { return d + "°"; }).join(", ");
}

function u6dom(v, rad) { return rad ? "\\(0 \\le " + v + " < 2\\pi\\)" : "\\(0^\\circ \\le " + v + " < 360^\\circ\\)"; }

function u6sols(kind, val) { /* all special degrees in [0, 360) where the ratio equals val */
  return u6DEGS.filter(function (d) {
    var x = u6val(kind, d);
    return isFinite(x) && Math.abs(x - val) < 1e-6;
  });
}

function u6scan(fn) { /* all multiples of 15 degrees in [0, 360) where fn(deg) is (near) zero */
  var out = [];
  for (var d = 0; d < 360; d += 15) { if (Math.abs(fn(d)) < 1e-6) out.push(d); }
  return out;
}

function u6dist3(correct, cands) { /* first three candidate strings that differ from the key and each other */
  var out = [];
  for (var i = 0; i < cands.length; i++) {
    var c = cands[i];
    if (c !== null && c !== undefined && c !== correct && out.indexOf(c) < 0) out.push(c);
    if (out.length === 3) break;
  }
  return out;
}

function u6setDist(set) { /* candidate wrong solution sets (arrays of degrees) built by perturbing the key set */
  var sorted = function (s) { return s.slice().sort(function (a, b) { return a - b; }); };
  var key = function (s) { return sorted(s).join(","); };
  var ck = key(set), seen = {}, out = [];
  function push(s) {
    var ss = sorted(s), u = {};
    for (var i = 0; i < ss.length; i++) { if (u[ss[i]]) return; u[ss[i]] = 1; }
    var k = key(ss);
    if (ss.length === 0 || k === ck || seen[k]) return;
    seen[k] = 1; out.push(ss);
  }
  var S = sorted(set);
  if (S.length >= 3) { push(S.slice(0, S.length - 1)); push(S.slice(1)); push([S[0], S[S.length - 1]]); }
  push(S.map(function (x) { return (x + 180) % 360; }));
  S.forEach(function (x, i) {
    var t;
    t = S.slice(); t[i] = (180 - x + 360) % 360; push(t);
    t = S.slice(); t[i] = (360 - x) % 360; push(t);
    t = S.slice(); t[i] = (x + 180) % 360; push(t);
    t = S.slice(); t[i] = (x + 90) % 360; push(t);
    t = S.slice(); t[i] = (x + 270) % 360; push(t);
  });
  if (S.length <= 2) S.forEach(function (x) { push(S.concat([(x + 180) % 360])); push(S.concat([(x + 90) % 360])); });
  return out;
}

function u6poly(terms) { /* polynomial body from terms [{c:[n,d], s:suffix}] */
  var parts = [];
  terms.forEach(function (t) {
    var n = t.c[0], d = t.c[1];
    if (n === 0) return;
    var neg = n < 0, an = Math.abs(n), body;
    if (t.s === "") body = u6fr(an, d);
    else if (an === d) body = t.s;
    else body = u6fr(an, d) + t.s;
    parts.push({ neg: neg, body: body });
  });
  if (!parts.length) return "0";
  var out = parts[0].neg ? "-" + parts[0].body : parts[0].body;
  for (var i = 1; i < parts.length; i++) out += parts[i].neg ? " - " + parts[i].body : " + " + parts[i].body;
  return out;
}

function u6facStr(a, b, f) { /* display of the factor (a f - b), integers a > 0, b any sign */
  if (a === 1 && b === 0) return f;
  var core = (a === 1 ? "" : a) + f;
  if (b === 0) return "(" + core + ")";
  return "(" + core + (b > 0 ? " - " + b : " + " + (-b)) + ")";
}

function u6mag(kind, av) { /* exact magnitude string for a special-angle ratio value */
  var table;
  if (kind === "sin" || kind === "cos") table = [[0, "0"], [0.5, "\\frac{1}{2}"], [0.7071, "\\frac{\\sqrt{2}}{2}"], [0.866, "\\frac{\\sqrt{3}}{2}"], [1, "1"]];
  else if (kind === "tan" || kind === "cot") table = [[0, "0"], [0.5774, "\\frac{\\sqrt{3}}{3}"], [1, "1"], [1.7321, "\\sqrt{3}"]];
  else table = [[1, "1"], [1.1547, "\\frac{2\\sqrt{3}}{3}"], [1.4142, "\\sqrt{2}"], [2, "2"]];
  for (var i = 0; i < table.length; i++) if (Math.abs(av - table[i][0]) < 0.01) return table[i][1];
  return null;
}

function u6exact(kind, deg) { /* exact string for a ratio at a special degree, or null if undefined */
  var v = u6val(kind, deg);
  if (!isFinite(v)) return null;
  var fam = (kind === "csc" || kind === "sec") ? "sec" : kind;
  var mag = u6mag(fam, Math.abs(v));
  if (mag === null) return null;
  return (v < 0 && mag !== "0" ? "-" : "") + mag;
}

/* ---- 7.39: identity versus equation ---- */
// LEVELBASIS: u6-identity-or-equation=recognition test
E("u6-identity-or-equation", 6, ["7.39"], 1, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var cat = pick(["id", "id", "id", "eq", "eq", "eq", "eq", "never", "never"]);
  var rel;
  if (cat === "id") {
    var a = pick([2, 3, 4, 5]);
    rel = pick([
      a + "\\sin^2 " + v + " + " + a + "\\cos^2 " + v + " = " + a,
      "\\tan " + v + " \\cos " + v + " = \\sin " + v,
      "\\sec " + v + " \\cos " + v + " = 1",
      "1 + \\tan^2 " + v + " = \\sec^2 " + v,
      "\\sin 2" + v + " = 2\\sin " + v + " \\cos " + v,
      "\\cos^2 " + v + " - \\sin^2 " + v + " = \\cos 2" + v,
      "\\frac{\\sin " + v + "}{\\cos " + v + "} = \\tan " + v,
      "(\\sin " + v + " + \\cos " + v + ")^2 = 1 + \\sin 2" + v,
      "\\cot " + v + " \\sin " + v + " = \\cos " + v,
      "\\frac{1 - \\sin^2 " + v + "}{\\cos " + v + "} = \\cos " + v,
      "\\csc " + v + " \\sin " + v + " = 1",
      "\\frac{\\cos " + v + "}{\\cot " + v + "} = \\sin " + v
    ]);
  } else if (cat === "eq") {
    rel = pick([
      "\\sin " + v + " = " + pick(["\\frac{1}{2}", "\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{3}}{2}", "-\\frac{1}{2}"]),
      "2\\cos " + v + " = 1",
      "\\sin " + v + " + \\cos " + v + " = 1",
      "\\sin " + v + " - \\cos " + v + " = 1",
      "\\sin 2" + v + " = \\sin " + v,
      "\\tan " + v + " = \\sin " + v,
      "\\cos^2 " + v + " = \\frac{1}{2}",
      "\\sec " + v + " = 2",
      "\\sin " + v + " = \\cos " + v
    ]);
  } else {
    rel = pick([
      "\\sin " + v + " = 2",
      "\\cos " + v + " = -\\frac{3}{2}",
      "2\\sin " + v + " = 5",
      "\\cos " + v + " = -2"
    ]);
  }
  var stId = "It is an identity: it holds for every permissible value of \\(" + v + "\\) at all";
  var stEq = "It is an equation: it holds only for particular values of \\(" + v + "\\) alone";
  var stNever = "It is an equation with no solution: no value of \\(" + v + "\\) can make it true.";
  var stQuad = "Its truth depends only on which quadrant \\(" + v + "\\) happens to be in";
  var key = cat === "id" ? stId : cat === "eq" ? stEq : stNever;
  var dis = [stId, stEq, stNever, stQuad].filter(function (s) { return s !== key; });
  var expl = cat === "id"
    ? "Both sides are equivalent expressions: the relation is true for every permissible value of \\(" + v + "\\), so it is an identity."
    : cat === "eq"
      ? "The two sides agree only for specific values of \\(" + v + "\\) in any interval, so the relation is an equation, not an identity."
      : "The left side stays within its ratio's range while the right side lies outside it, so no value of \\(" + v + "\\) satisfies the relation.";
  return mcq("Consider the relation \\(" + rel + "\\). Which statement about it is correct?",
    key, dis, expl + " The statement that fits is: <b>" + key + "</b>.",
    { cat: cat, rel: rel });
});

/* ---- 7.41: non-permissible values of a single expression ---- */
// LEVELBASIS: u6-nonpermissible-basic=direct recall
E("u6-nonpermissible-basic", 6, ["7.41"], 1, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var scaled = Math.random() < 0.45;
  var A = scaled ? "2" + v : v;
  var base = pick([
    ["\\tan A", [90, 270]],
    ["\\cot A", [0, 180]],
    ["\\sec A", [90, 270]],
    ["\\csc A", [0, 180]],
    ["\\frac{1}{\\sin A}", [0, 180]],
    ["\\frac{\\cos A}{\\sin A}", [0, 180]],
    ["\\frac{\\sin A}{\\cos A}", [90, 270]],
    ["\\frac{1}{1 - \\cos A}", [0]],
    ["\\frac{1}{1 + \\sin A}", [270]],
    ["\\frac{1}{1 - \\sin A}", [90]],
    ["\\frac{1}{1 + \\cos A}", [180]],
    ["\\frac{\\sec A}{\\tan A}", [90, 270]],
    ["\\frac{1}{\\tan A}", [0, 90, 180, 270]]
  ]);
  var expr = base[0].replace(/A/g, A);
  var npv = base[1].slice();
  if (scaled) {
    var ext = {};
    npv.forEach(function (s) { ext[s / 2] = 1; ext[(s + 360) / 2] = 1; });
    npv = Object.keys(ext).map(Number).sort(function (a, b) { return a - b; });
  }
  var rad = Math.random() < 0.5;
  var corr = u6setStr(npv, rad);
  var dis = u6dist3(corr, u6setDist(npv).map(function (s) { return u6setStr(s, rad); }));
  var why = base[1].length === 4
    ? "The expression is undefined wherever \\(\\tan " + A + "\\) is undefined or equal to zero, since it appears in a denominator."
    : "The expression is undefined exactly where a denominator is zero or a ratio in it is undefined; on the stated domain those values of \\(" + v + "\\) are the ones listed.";
  return mcq("What are the non-permissible values of \\(" + expr + "\\) for " + u6dom(v, rad) + "?",
    corr, dis,
    why + " The non-permissible values are <b>" + corr + "</b>.",
    { npv: npv, scaled: scaled, rad: rad });
});

/* ---- 7.36: verify a value is a solution (reciprocal and squared forms) ---- */
// LEVELBASIS: u6-verify-solution=shortcut test
E("u6-verify-solution", 6, ["7.36"], 1, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var fam = pick(["sec2", "cscm2", "cot1", "tan2e3", "sin2e34", "cos2e12", "2sin", "sin2", "cos2"]);
  var eqn, fn, solTxt;
  if (fam === "sec2") {
    eqn = "\\sec " + v + " = 2";
    fn = function (d) { return u6val("sec", d) - 2; };
    solTxt = function (d, rad) { return "\\sec " + u6angM(d, rad) + " = " + u6exact("sec", d) + " = 2"; };
  } else if (fam === "cscm2") {
    eqn = "\\csc " + v + " = -2";
    fn = function (d) { return u6val("csc", d) + 2; };
    solTxt = function (d, rad) { return "\\csc " + u6angM(d, rad) + " = " + u6exact("csc", d) + " = -2"; };
  } else if (fam === "cot1") {
    eqn = "\\cot " + v + " = 1";
    fn = function (d) { return u6val("cot", d) - 1; };
    solTxt = function (d, rad) { return "\\cot " + u6angM(d, rad) + " = " + u6exact("cot", d) + " = 1"; };
  } else if (fam === "tan2e3") {
    eqn = "\\tan^2 " + v + " = 3";
    fn = function (d) { var t = u6val("tan", d); return t * t - 3; };
    solTxt = function (d, rad) { return "\\tan^2 " + u6angM(d, rad) + " = (" + u6exact("tan", d) + ")^2 = 3"; };
  } else if (fam === "sin2e34") {
    eqn = "\\sin^2 " + v + " = \\frac{3}{4}";
    fn = function (d) { var s = u6val("sin", d); return s * s - 0.75; };
    solTxt = function (d, rad) { return "\\sin^2 " + u6angM(d, rad) + " = \\left(" + u6exact("sin", d) + "\\right)^2 = \\frac{3}{4}"; };
  } else if (fam === "cos2e12") {
    eqn = "\\cos^2 " + v + " = \\frac{1}{2}";
    fn = function (d) { var c = u6val("cos", d); return c * c - 0.5; };
    solTxt = function (d, rad) { return "\\cos^2 " + u6angM(d, rad) + " = \\left(" + u6exact("cos", d) + "\\right)^2 = \\frac{1}{2}"; };
  } else if (fam === "2sin") {
    eqn = "2\\sin " + v + " = \\sqrt{3}";
    fn = function (d) { return 2 * u6val("sin", d) - Math.sqrt(3); };
    solTxt = function (d, rad) { return "2\\sin " + u6angM(d, rad) + " = 2 \\cdot " + u6exact("sin", d) + " = \\sqrt{3}"; };
  } else if (fam === "sin2") {
    eqn = "\\sin 2" + v + " = \\frac{\\sqrt{3}}{2}";
    fn = function (d) { return u6val("sin", 2 * d) - Math.sqrt(3) / 2; };
    solTxt = function (d, rad) { return "\\sin " + u6angM(2 * d, rad) + " = " + u6exact("sin", 2 * d) + " = \\frac{\\sqrt{3}}{2}"; };
  } else {
    eqn = "\\cos 2" + v + " = \\frac{1}{2}";
    fn = function (d) { return u6val("cos", 2 * d) - 0.5; };
    solTxt = function (d, rad) { return "\\cos " + u6angM(2 * d, rad) + " = " + u6exact("cos", 2 * d) + " = \\frac{1}{2}"; };
  }
  var sols = u6scan(fn);
  var good = pick(sols);
  var bads = shuffle(u6DEGS.filter(function (d) { return sols.indexOf(d) < 0; })).slice(0, 3);
  var rad = Math.random() < 0.5;
  var corr = "\\(" + u6angM(good, rad) + "\\)";
  var dis = bads.map(function (d) { return "\\(" + u6angM(d, rad) + "\\)"; });
  return mcq("Which value of \\(" + v + "\\) is a solution of the equation \\(" + eqn + "\\) for " + u6dom(v, rad) + "?",
    corr, dis,
    "Substitute \\(" + v + " = " + u6angM(good, rad) + "\\): \\(" + solTxt(good, rad) + "\\), so the equation is satisfied. The other three values do not satisfy it. The solution shown is <b>" + corr + "</b>.",
    { fam: fam, good: good, rad: rad });
});

function u6radBig(deg) { /* radian string body for any integer degree total, no reduction mod 360 */
  if (deg === 0) return "0";
  var s = deg < 0 ? "-" : "", a = Math.abs(deg), g = u6gcd(a, 180), n = a / g, d = 180 / g;
  if (d === 1) return s + (n === 1 ? "\\pi" : n + "\\pi");
  if (n === 1) return s + "\\frac{\\pi}{" + d + "}";
  return s + "\\frac{" + n + "\\pi}{" + d + "}";
}

var u6FACTORS = [[1, 0], [1, 1], [1, -1], [2, 1], [2, -1], [1, 2], [1, -2]]; /* (a f - b), root b/a */

/* ---- 7.34: solve a quadratic trigonometric equation ---- */
// LEVELBASIS: u6-solve-quadratic=taught procedure, multi-step
E("u6-solve-quadratic", 6, ["7.34"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  if (Math.random() < 0.6) {
    var kind = pick(["sin", "cos"]);
    var f = "\\" + kind, f1 = f + " " + v, f2 = f + "^2 " + v;
    var facs = null, sols = null, tries = 0;
    while (tries++ < 80) {
      var ij = shuffle([0, 1, 2, 3, 4, 5, 6]).slice(0, 2);
      facs = [u6FACTORS[ij[0]], u6FACTORS[ij[1]]];
      var set = {};
      facs.forEach(function (fc) {
        var r = fc[1] / fc[0];
        if (Math.abs(r) <= 1) u6sols(kind, r).forEach(function (d) { set[d] = 1; });
      });
      sols = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
      if (sols.length >= 2) break;
    }
    var A = facs[0][0] * facs[1][0], B = -(facs[0][0] * facs[1][1] + facs[1][0] * facs[0][1]), C = facs[0][1] * facs[1][1];
    var poly = u6poly([{ c: [A, 1], s: f2 }, { c: [B, 1], s: f1 }, { c: [C, 1], s: "" }]);
    var facProd = u6facStr(facs[0][0], facs[0][1], f1) + u6facStr(facs[1][0], facs[1][1], f1);
    var corr = u6setStr(sols, rad);
    var dis = u6dist3(corr, u6setDist(sols).map(function (s) { return u6setStr(s, rad); }));
    var rej = facs.filter(function (fc) { return Math.abs(fc[1] / fc[0]) > 1; });
    var rejTxt = rej.length ? " The root \\(" + f1 + " = " + u6fr(rej[0][1], rej[0][0]) + "\\) has no solution, since \\(|" + f1 + "| \\le 1\\)." : "";
    return mcq("Solve the equation \\(" + poly + " = 0\\) for " + u6dom(v, rad) + ".",
      corr, dis,
      "Factor and set each factor to zero: \\[ \\begin{aligned} " + poly + " &= 0 \\\\ " + facProd + " &= 0 \\\\ " + f1 + " = " + u6fr(facs[0][1], facs[0][0]) + " \\text{ or } " + f1 + " &= " + u6fr(facs[1][1], facs[1][0]) + " \\end{aligned} \\] Solving each part on the domain" + rejTxt + " The solutions are <b>" + corr + "</b>.",
      { mode: "factor", kind: kind, sols: sols, rad: rad });
  }
  var kind2 = pick(["sin", "cos", "tan"]);
  var AB = kind2 === "tan" ? pick([[1, 1], [2, 2], [1, 3], [3, 1]]) : pick([[4, 1], [2, 1], [4, 2], [4, 3], [1, 1], [2, 2]]);
  var g = u6gcd(AB[0], AB[1]), val = Math.sqrt(AB[1] / AB[0]);
  var set2 = {};
  u6sols(kind2, val).forEach(function (d) { set2[d] = 1; });
  u6sols(kind2, -val).forEach(function (d) { set2[d] = 1; });
  var sols2 = Object.keys(set2).map(Number).sort(function (a, b) { return a - b; });
  var fB = "\\" + kind2, eqL = u6poly([{ c: [AB[0], 1], s: fB + "^2 " + v }]);
  var corr2 = u6setStr(sols2, rad);
  var dis2 = u6dist3(corr2, u6setDist(sols2).map(function (s) { return u6setStr(s, rad); }));
  return mcq("Solve the equation \\(" + eqL + " = " + AB[1] + "\\) for " + u6dom(v, rad) + ".",
    corr2, dis2,
    "Isolate the squared ratio and take square roots: \\[ \\begin{aligned} " + eqL + " &= " + AB[1] + " \\\\ " + fB + "^2 " + v + " &= " + u6fr(AB[1], AB[0]) + " \\\\ " + fB + " " + v + " &= \\pm " + u6mag(kind2 === "tan" ? "tan" : "sin", val) + " \\end{aligned} \\] Both signs give solutions on the domain. The solutions are <b>" + corr2 + "</b>.",
    { mode: "square", kind: kind2, sols: sols2, rad: rad });
});

/* ---- 7.34: solve an equation with a double angle ---- */
// LEVELBASIS: u6-solve-double-angle=taught procedure, multi-step
E("u6-solve-double-angle", 6, ["7.34"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  var fam = pick(["A", "B", "C", "D", "E", "F", "G", "H", "H"]);
  var eqn, fn, sol;
  if (fam === "H") {
    var kind = pick(["sin", "cos"]);
    var cvals = [[0.5, "\\frac{1}{2}"], [-0.5, "-\\frac{1}{2}"], [Math.sqrt(3) / 2, "\\frac{\\sqrt{3}}{2}"], [-Math.sqrt(3) / 2, "-\\frac{\\sqrt{3}}{2}"], [1, "1"], [-1, "-1"], [0, "0"]];
    var cv = pick(cvals);
    eqn = "\\" + kind + " 2" + v + " = " + cv[1];
    fn = function (d) { return u6val(kind, 2 * d) - cv[0]; };
    var solsH = u6scan(fn);
    var phis = [];
    for (var ph = 0; ph < 720; ph += 15) { if (Math.abs(u6val(kind, ph) - cv[0]) < 1e-6) phis.push(ph); }
    var phiStr = rad ? phis.map(function (p) { return u6radBig(p); }).join(", ") : phis.map(function (p) { return p + "^\\circ"; }).join(", ");
    var corrH = u6setStr(solsH, rad);
    var candH = u6setDist(solsH);
    var first = solsH.filter(function (d) { return d < 180; });
    if (first.length >= 2 && first.length < solsH.length) candH.unshift(first);
    var disH = u6dist3(corrH, candH.map(function (s) { return u6setStr(s, rad); }));
    return mcq("Solve the equation \\(" + eqn + "\\) for " + u6dom(v, rad) + ".",
      corrH, disH,
      "Since \\(2" + v + "\\) runs over twice the domain, solve on \\(" + (rad ? "0 \\le 2" + v + " < 4\\pi" : "0^\\circ \\le 2" + v + " < 720^\\circ") + "\\): \\(" + "2" + v + " = " + phiStr + "\\). Halving each value gives the solutions <b>" + corrH + "</b>. Stopping at \\(2" + v + " < " + (rad ? "2\\pi" : "360^\\circ") + "\\) would miss half of them.",
      { mode: "halved", kind: kind, sols: solsH, rad: rad });
  }
  var F = {
    A: { e: "\\sin 2V = \\sin V", fn: function (d) { return u6val("sin", 2 * d) - u6val("sin", d); },
         pre: "Replace \\(\\sin 2V\\) with \\(2\\sin V \\cos V\\), then factor:",
         steps: "2\\sin V\\cos V - \\sin V &= 0 \\\\ \\sin V(2\\cos V - 1) &= 0",
         branch: "\\sin V = 0\\) or \\(\\cos V = \\frac{1}{2}" },
    B: { e: "\\sin 2V = -\\sin V", fn: function (d) { return u6val("sin", 2 * d) + u6val("sin", d); },
         pre: "Replace \\(\\sin 2V\\) with \\(2\\sin V \\cos V\\), then factor:",
         steps: "2\\sin V\\cos V + \\sin V &= 0 \\\\ \\sin V(2\\cos V + 1) &= 0",
         branch: "\\sin V = 0\\) or \\(\\cos V = -\\frac{1}{2}" },
    C: { e: "\\sin 2V = \\cos V", fn: function (d) { return u6val("sin", 2 * d) - u6val("cos", d); },
         pre: "Replace \\(\\sin 2V\\) with \\(2\\sin V \\cos V\\), then factor:",
         steps: "2\\sin V\\cos V - \\cos V &= 0 \\\\ \\cos V(2\\sin V - 1) &= 0",
         branch: "\\cos V = 0\\) or \\(\\sin V = \\frac{1}{2}" },
    D: { e: "\\sin 2V = -\\cos V", fn: function (d) { return u6val("sin", 2 * d) + u6val("cos", d); },
         pre: "Replace \\(\\sin 2V\\) with \\(2\\sin V \\cos V\\), then factor:",
         steps: "2\\sin V\\cos V + \\cos V &= 0 \\\\ \\cos V(2\\sin V + 1) &= 0",
         branch: "\\cos V = 0\\) or \\(\\sin V = -\\frac{1}{2}" },
    E: { e: "\\cos 2V = \\cos V", fn: function (d) { return u6val("cos", 2 * d) - u6val("cos", d); },
         pre: "Replace \\(\\cos 2V\\) with \\(2\\cos^2 V - 1\\), then factor:",
         steps: "2\\cos^2 V - \\cos V - 1 &= 0 \\\\ (2\\cos V + 1)(\\cos V - 1) &= 0",
         branch: "\\cos V = 1\\) or \\(\\cos V = -\\frac{1}{2}" },
    F: { e: "\\cos 2V = -\\sin V", fn: function (d) { return u6val("cos", 2 * d) + u6val("sin", d); },
         pre: "Replace \\(\\cos 2V\\) with \\(1 - 2\\sin^2 V\\), then factor:",
         steps: "2\\sin^2 V - \\sin V - 1 &= 0 \\\\ (2\\sin V + 1)(\\sin V - 1) &= 0",
         branch: "\\sin V = 1\\) or \\(\\sin V = -\\frac{1}{2}" },
    G: { e: "\\cos 2V = \\sin V", fn: function (d) { return u6val("cos", 2 * d) - u6val("sin", d); },
         pre: "Replace \\(\\cos 2V\\) with \\(1 - 2\\sin^2 V\\), then factor:",
         steps: "2\\sin^2 V + \\sin V - 1 &= 0 \\\\ (2\\sin V - 1)(\\sin V + 1) &= 0",
         branch: "\\sin V = \\frac{1}{2}\\) or \\(\\sin V = -1" }
  }[fam];
  eqn = F.e.replace(/V/g, v);
  var sols = u6scan(F.fn);
  var corr = u6setStr(sols, rad);
  var cand = u6setDist(sols);
  var firstC = sols.filter(function (d) { return d < 180; });
  if (firstC.length >= 2 && firstC.length < sols.length) cand.unshift(firstC);
  var dis = u6dist3(corr, cand.map(function (s) { return u6setStr(s, rad); }));
  var steps = F.steps.replace(/V/g, v);
  var branch = F.branch.replace(/V/g, v);
  return mcq("Solve the equation \\(" + eqn + "\\) for " + u6dom(v, rad) + ".",
    corr, dis,
    F.pre.replace(/V/g, v) + " \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] So \\(" + branch + "\\). Solving each part on the domain gives the solutions <b>" + corr + "</b>.",
    { mode: "factor", fam: fam, sols: sols, rad: rad });
});

/* ---- 7.34: solve using a reciprocal ratio or a Pythagorean substitution ---- */
// LEVELBASIS: u6-solve-identity-sub=taught procedure, multi-step
E("u6-solve-identity-sub", 6, ["7.34"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  if (Math.random() < 0.5) {
    var kind = pick(["sec", "csc", "cot"]);
    var prim = { sec: "cos", csc: "sin", cot: "tan" }[kind];
    var f = "\\" + kind, f1 = f + " " + v, f2 = f + "^2 " + v;
    var valid = [[1, 1], [1, -1], [1, 2], [1, -2]];
    var facs = null, sols = null, tries = 0;
    while (tries++ < 80) {
      var f1c = pick(valid);
      var f2c = pick(u6FACTORS);
      if (f2c[0] === f1c[0] && f2c[1] === f1c[1]) continue;
      facs = [f1c, f2c];
      var set = {};
      facs.forEach(function (fc) {
        var r = fc[1] / fc[0];
        if (Math.abs(r) >= 1) u6sols(prim, 1 / r).forEach(function (d) { set[d] = 1; });
      });
      sols = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
      if (sols.length >= 2) break;
    }
    var A = facs[0][0] * facs[1][0], B = -(facs[0][0] * facs[1][1] + facs[1][0] * facs[0][1]), C = facs[0][1] * facs[1][1];
    var poly = u6poly([{ c: [A, 1], s: f2 }, { c: [B, 1], s: f1 }, { c: [C, 1], s: "" }]);
    var facProd = u6facStr(facs[0][0], facs[0][1], f1) + u6facStr(facs[1][0], facs[1][1], f1);
    var corr = u6setStr(sols, rad);
    var dis = u6dist3(corr, u6setDist(sols).map(function (s) { return u6setStr(s, rad); }));
    var rej = facs.filter(function (fc) { return Math.abs(fc[1] / fc[0]) < 1; });
    var rejTxt = rej.length ? " The root \\(" + f1 + " = " + u6fr(rej[0][1], rej[0][0]) + "\\) is impossible, since \\(|" + f1 + "| \\ge 1\\) for every angle." : "";
    var br = facs.filter(function (fc) { return Math.abs(fc[1] / fc[0]) >= 1; }).map(function (fc) {
      var r = fc[1] / fc[0];
      return "\\(" + f1 + " = " + u6fr(fc[1], fc[0]) + "\\) gives \\(\\" + prim + " " + v + " = " + u6fr(fc[0], fc[1]) + "\\)";
    }).join("; ");
    return mcq("Solve the equation \\(" + poly + " = 0\\) for " + u6dom(v, rad) + ".",
      corr, dis,
      "Factor: \\[ \\begin{aligned} " + poly + " &= 0 \\\\ " + facProd + " &= 0 \\end{aligned} \\] " + br + "." + rejTxt + " The solutions are <b>" + corr + "</b>.",
      { mode: "recip", kind: kind, sols: sols, rad: rad });
  }
  var base = pick(["sin", "cos"]);
  var other = base === "sin" ? "cos" : "sin";
  var ns = shuffle([-2, -1, 0, 1, 2]).slice(0, 2);
  var n1 = ns[0], n2 = ns[1];
  var setB = {};
  u6sols(base, n1 / 2).forEach(function (d) { setB[d] = 1; });
  u6sols(base, n2 / 2).forEach(function (d) { setB[d] = 1; });
  var solsB = Object.keys(setB).map(Number).sort(function (a, b) { return a - b; });
  var oF = "\\" + other, bF = "\\" + base;
  var orig = u6poly([{ c: [1, 1], s: oF + "^2 " + v }, { c: [n1 + n2, 2], s: bF + " " + v }, { c: [-(4 + n1 * n2), 4], s: "" }]);
  var sub = u6poly([{ c: [-1, 1], s: bF + "^2 " + v }, { c: [n1 + n2, 2], s: bF + " " + v }, { c: [-n1 * n2, 4], s: "" }]);
  var facProdB = u6facStr(2, n1, bF + " " + v) + u6facStr(2, n2, bF + " " + v);
  var corrB = u6setStr(solsB, rad);
  var disB = u6dist3(corrB, u6setDist(solsB).map(function (s) { return u6setStr(s, rad); }));
  return mcq("Solve the equation \\(" + orig + " = 0\\) for " + u6dom(v, rad) + ".",
    corrB, disB,
    "Replace \\(" + oF + "^2 " + v + "\\) with \\(1 - " + bF + "^2 " + v + "\\) and simplify: \\[ \\begin{aligned} " + sub + " &= 0 \\\\ " + facProdB + " &= 0 \\end{aligned} \\] So \\(" + bF + " " + v + " = " + u6fr(n1, 2) + "\\) or \\(" + bF + " " + v + " = " + u6fr(n2, 2) + "\\). Solving each part on the domain gives the solutions <b>" + corrB + "</b>.",
    { mode: "pyth", base: base, sols: solsB, rad: rad });
});

/* ---- 7.35: approximate solutions from a graphed intersection ---- */
// LEVELBASIS: u6-approx-solutions=one cued step
E("u6-approx-solutions", 6, ["7.35"], 1, "gen", function () {
  var rad = Math.random() < 0.45;
  var fam = pick(["sinP", "sinN", "cos", "tanP", "tanN", "sin2"]);
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  var fnName, c, x1, partner, solWhy, askTail;
  if (!rad) {
    if (fam === "sinP") { x1 = r1(rf(8, 82)); fnName = "\\sin\\theta"; c = Math.sin(x1 * Math.PI / 180); partner = 180 - x1;
      solWhy = "The sine graph reaches the same height again in the second quadrant, at the supplement of the first angle: \\(180^\\circ - " + fmt(x1, 1) + "^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    else if (fam === "sinN") { x1 = r1(rf(190, 262)); fnName = "\\sin\\theta"; c = Math.sin(x1 * Math.PI / 180); partner = 540 - x1;
      solWhy = "For a negative height, the two crossings of the sine graph are symmetric about \\(270^\\circ\\), so they add to \\(540^\\circ\\): \\(540^\\circ - " + fmt(x1, 1) + "^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    else if (fam === "cos") { x1 = Math.random() < 0.5 ? r1(rf(8, 80)) : r1(rf(100, 172)); fnName = "\\cos\\theta"; c = Math.cos(x1 * Math.PI / 180); partner = 360 - x1;
      solWhy = "The cosine graph is symmetric about \\(180^\\circ\\), so its two crossings of a horizontal line add to \\(360^\\circ\\): \\(360^\\circ - " + fmt(x1, 1) + "^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    else if (fam === "tanP") { x1 = r1(rf(8, 80)); fnName = "\\tan\\theta"; c = Math.tan(x1 * Math.PI / 180); partner = x1 + 180;
      solWhy = "Tangent repeats every \\(180^\\circ\\), so the other crossing is \\(180^\\circ\\) later: \\(" + fmt(x1, 1) + "^\\circ + 180^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    else if (fam === "tanN") { x1 = r1(rf(100, 172)); fnName = "\\tan\\theta"; c = Math.tan(x1 * Math.PI / 180); partner = x1 + 180;
      solWhy = "Tangent repeats every \\(180^\\circ\\), so the other crossing is \\(180^\\circ\\) later: \\(" + fmt(x1, 1) + "^\\circ + 180^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    else { x1 = r1(rf(4, 44)); fnName = "\\sin 2\\theta"; c = Math.sin(2 * x1 * Math.PI / 180); partner = 90 - x1;
      solWhy = "For \\(\\sin 2\\theta\\), the first two crossings come from \\(2\\theta\\) values that are supplementary, so the \\(\\theta\\) values add to \\(90^\\circ\\): \\(90^\\circ - " + fmt(x1, 1) + "^\\circ = " + fmt(partner, 1) + "^\\circ\\)."; }
    askTail = fam === "sin2" ? "the next larger intersection point" : "the other intersection point";
    return numq("A graphing utility shows that the graphs of \\(y = " + fnName + "\\) and \\(y = " + fmt(c, 2) + "\\) intersect at \\(\\theta \\approx " + fmt(x1, 1) + "^\\circ\\). What is " + askTail + " in \\([0^\\circ, 360^\\circ)\\), in degrees?",
      Math.round(partner * 10) / 10, 0.15,
      solWhy + " The value is <b>" + fmt(partner, 1) + "°</b>.",
      { fam: fam, x1: x1, rad: false });
  }
  if (fam === "sin2") { x1 = r2(rf(0.08, 0.7)); fnName = "\\sin 2\\theta"; c = Math.sin(2 * x1); partner = Math.PI / 2 - x1;
    solWhy = "For \\(\\sin 2\\theta\\), the first two crossings come from \\(2\\theta\\) values that are supplementary, so the \\(\\theta\\) values add to \\(\\frac{\\pi}{2}\\): \\(\\frac{\\pi}{2} - " + fmt(x1, 2) + " \\approx " + fmt(partner, 2) + "\\)."; }
  else if (fam === "sinP") { x1 = r2(rf(0.15, 1.35)); fnName = "\\sin\\theta"; c = Math.sin(x1); partner = Math.PI - x1;
    solWhy = "The sine graph reaches the same height again in the second quadrant, at the supplement of the first angle: \\(\\pi - " + fmt(x1, 2) + " \\approx " + fmt(partner, 2) + "\\)."; }
  else if (fam === "sinN") { x1 = r2(rf(3.35, 4.55)); fnName = "\\sin\\theta"; c = Math.sin(x1); partner = 3 * Math.PI - x1;
    solWhy = "For a negative height, the two crossings of the sine graph are symmetric about \\(\\frac{3\\pi}{2}\\), so they add to \\(3\\pi\\): \\(3\\pi - " + fmt(x1, 2) + " \\approx " + fmt(partner, 2) + "\\)."; }
  else if (fam === "cos") { x1 = Math.random() < 0.5 ? r2(rf(0.15, 1.35)) : r2(rf(1.8, 2.95)); fnName = "\\cos\\theta"; c = Math.cos(x1); partner = 2 * Math.PI - x1;
    solWhy = "The cosine graph is symmetric about \\(\\pi\\), so its two crossings of a horizontal line add to \\(2\\pi\\): \\(2\\pi - " + fmt(x1, 2) + " \\approx " + fmt(partner, 2) + "\\)."; }
  else { x1 = Math.random() < 0.5 ? r2(rf(0.15, 1.35)) : r2(rf(1.8, 2.95)); fnName = "\\tan\\theta"; c = Math.tan(x1); partner = x1 + Math.PI;
    solWhy = "Tangent repeats every \\(\\pi\\), so the other crossing is \\(\\pi\\) later: \\(" + fmt(x1, 2) + " + \\pi \\approx " + fmt(partner, 2) + "\\)."; }
  return numq("A graphing utility shows that the graphs of \\(y = " + fnName + "\\) and \\(y = " + fmt(c, 2) + "\\) intersect at \\(\\theta \\approx " + fmt(x1, 2) + "\\). What is " + (fam === "sin2" ? "the next larger intersection point" : "the other intersection point") + " in \\([0, 2\\pi)\\), in radians?",
    Math.round(partner * 100) / 100, 0.02,
    solWhy + " The value is <b>" + fmt(partner, 2) + "</b>.",
    { fam: fam, x1: x1, rad: true });
});

/* ---- 7.42: verify an identity numerically for a given value ---- */
// LEVELBASIS: u6-numeric-verify=one cued step
E("u6-numeric-verify", 6, ["7.42"], 1, "gen", function () {
  var rad = Math.random() < 0.45;
  var degs = [25, 40, 55, 70, 115, 140, 160, 200, 215, 290, 325];
  var rads = [0.5, 0.9, 1.2, 2.0, 2.6, 3.6, 4.4, 5.5];
  var th = rad ? pick(rads) : pick(degs) * Math.PI / 180;
  var A = rad ? fmt(th, 2) : Math.round(th * 180 / Math.PI) + "^\\circ";
  var A2 = rad ? fmt(2 * th, 2) : Math.round(2 * th * 180 / Math.PI) + "^\\circ";
  var S = Math.sin(th), C = Math.cos(th);
  var FAMS = [
    { lhs: C * C - S * S, ld: "\\cos^2 " + A + " - \\sin^2 " + A, rd: "\\cos " + A2, ok: true },
    { lhs: 1 + (S / C) * (S / C), ld: "1 + \\tan^2 " + A, rd: "\\sec^2 " + A, ok: Math.abs(C) > 0.3 },
    { lhs: S / (1 + C), ld: "\\frac{\\sin " + A + "}{1 + \\cos " + A + "}", rd: "\\frac{1 - \\cos " + A + "}{\\sin " + A + "}", ok: Math.abs(S) > 0.3 && Math.abs(1 + C) > 0.35 },
    { lhs: S + C * (S / C), ld: "\\sin " + A + " + \\cos " + A + " \\tan " + A, rd: "2\\sin " + A, ok: Math.abs(C) > 0.3 },
    { lhs: (1 - Math.cos(2 * th)) / 2, ld: "\\frac{1 - \\cos " + A2 + "}{2}", rd: "\\sin^2 " + A, ok: true },
    { lhs: (C / S) * S, ld: "\\cot " + A + " \\sin " + A, rd: "\\cos " + A, ok: Math.abs(S) > 0.3 }
  ];
  var fam = pick(FAMS.filter(function (f) { return f.ok && Math.abs(f.lhs) <= 25; }));
  var val = Math.round(fam.lhs * 100) / 100;
  var lhsId = ["\\cos^2 \\theta - \\sin^2 \\theta", "1 + \\tan^2 \\theta", "\\frac{\\sin \\theta}{1 + \\cos \\theta}", "\\sin \\theta + \\cos \\theta \\tan \\theta", "\\frac{1 - \\cos 2\\theta}{2}", "\\cot \\theta \\sin \\theta"][FAMS.indexOf(fam)];
  var rhsId = ["\\cos 2\\theta", "\\sec^2 \\theta", "\\frac{1 - \\cos \\theta}{\\sin \\theta}", "2\\sin \\theta", "\\sin^2 \\theta", "\\cos \\theta"][FAMS.indexOf(fam)];
  return numq("Verify the identity \\(" + lhsId + " = " + rhsId + "\\) numerically for \\(\\theta = " + A + "\\). What is the value of the left side, to two decimal places?",
    val, 0.02,
    "Substituting \\(\\theta = " + A + "\\): \\[ \\begin{aligned} \\text{LHS} &= " + fam.ld + " \\\\ &\\approx " + fmt(val, 2) + " \\end{aligned} \\] The right side gives the same value, \\(\\text{RHS} \\approx " + fmt(val, 2) + "\\), so the two sides agree for this value. The common value is <b>" + fmt(val, 2) + "</b>.",
    { famIdx: FAMS.indexOf(fam), th: th, rad: rad });
});

/* ---- 7.40: judge an identity from a graph comparison ---- */
function u6PairFns(trel,coef){ /* the two sides of a graphical-validity relation as JS functions of the angle in radians (Tranche 4) */
  var S=Math.sin,C=Math.cos;
  function T(x){return Math.tan(x);}
  if(trel.indexOf("C\\tan")>=0)return [function(x){return coef*S(x);},function(x){return coef*T(x)*C(x);}];
  if(trel.indexOf("\\tan V \\cos V")>=0)return [function(x){return T(x)*C(x);},S];
  if(trel.indexOf("\\sin V = \\tan V")>=0)return [S,function(x){return T(x)*C(x);}];
  if(trel.indexOf("\\cos V = \\cot V")>=0)return [C,function(x){return C(x)/S(x)*S(x);}];
  if(trel.indexOf("\\sin^2 V + \\cos^2 V")>=0)return [function(x){return S(x)*S(x)+C(x)*C(x);},function(x){return 1;}];
  if(trel.indexOf("1 - 2\\sin^2 V")>=0)return [function(x){return 1-2*S(x)*S(x);},function(x){return C(2*x);}];
  if(trel.indexOf("\\cos 2V")>=0)return [function(x){return C(2*x);},function(x){return C(x)*C(x)-S(x)*S(x);}];
  if(trel.indexOf("\\sin V = \\cos V")>=0)return [S,C];
  if(trel.indexOf("\\sin V + \\cos V")>=0)return [function(x){return S(x)+C(x);},function(x){return 1;}];
  if(trel.indexOf("\\sin 2V = 2\\sin V")>=0)return [function(x){return S(2*x);},function(x){return 2*S(x);}];
  if(trel.indexOf("\\sec^2 V")>=0)return [function(x){return 1/(C(x)*C(x));},function(x){return 1+T(x)*T(x);}];
  if(trel.indexOf("\\tan V = \\frac")>=0)return [T,function(x){return S(x)/C(x);}];
  if(trel.indexOf("2 - \\cos V")>=0)return [S,function(x){return 2-C(x);}];
  if(trel.indexOf("\\cos V = \\sin V")>=0)return [C,S];
  if(trel.indexOf("\\csc V")>=0)return [function(x){return S(x)/S(x);},function(x){return 1;}];
  return [S,C];
}
// LEVELBASIS: u6-graphical-validity=recognition test
E("u6-graphical-validity", 6, ["7.40"], 1, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  var T = pick([
    { rel: "\\sin V = \\tan V \\cos V", cat: "holes", pts: [90, 270] },
    { rel: (pick([2, 3])) + "\\sin V = " + "C\\tan V \\cos V", cat: "holes", pts: [90, 270], coef: true },
    { rel: "\\cos V = \\cot V \\sin V", cat: "holes", pts: [0, 180] },
    { rel: "\\sin^2 V + \\cos^2 V = 1", cat: "full", pts: [] },
    { rel: "\\cos 2V = \\cos^2 V - \\sin^2 V", cat: "full", pts: [] },
    { rel: "\\sin V = \\cos V", cat: "cross", pts: [45, 225] },
    { rel: "\\sin V + \\cos V = 1", cat: "cross", pts: [0, 90] },
    { rel: "\\sin 2V = 2\\sin V", cat: "cross", pts: [0, 180] },
    { rel: "\\sec^2 V = 1 + \\tan^2 V", cat: "holes", pts: [90, 270] },
    { rel: "\\tan V = \\frac{\\sin V}{\\cos V}", cat: "holes", pts: [90, 270] },
    { rel: "\\sin V = 2 - \\cos V", cat: "never", pts: [] },
    { rel: "\\cos V = \\sin V", cat: "cross", pts: [45, 225] },
    { rel: "1 - 2\\sin^2 V = \\cos 2V", cat: "full", pts: [] },
    { rel: "\\csc V \\sin V = 1", cat: "holes", pts: [0, 180] },
    { rel: "\\tan V \\cos V = \\sin V", cat: "holes", pts: [90, 270] }
  ]);
  var rel = T.rel.replace(/V/g, v);
  if (T.coef) rel = rel.replace(/C/, rel.charAt(0));
  var ptsStr = T.pts.map(function (d) { return rad ? "\\(" + u6radS(d) + "\\)" : d + "°"; }).join(" and ");
  var desc;
  if (T.cat === "holes") desc = "The two graphs coincide on the whole interval except at \\(" + v + "\\) = " + ptsStr + ", where one side is undefined.";
  else if (T.cat === "full") desc = "The two graphs coincide at every point of the interval.";
  else if (T.cat === "cross") desc = "The two graphs cross at \\(" + v + "\\) = " + ptsStr + " and are different between crossings.";
  else desc = "The graph of the right side stays strictly above the graph of the left side on the whole interval; the graphs never meet.";
  var kId = "The relation is an identity: the graphs agree at every permissible value";
  var kNot = "The relation is not an identity: the sides agree only at isolated points";
  var kNever = "The relation is not an identity: the sides never agree";
  var key, dis;
  if (T.cat === "holes") { key = kId; dis = ["The relation is not an identity, because the gaps mean the two sides are not equivalent", "The relation is an equation: it holds only at the points where the graphs have gaps", "Graphs can never give evidence about whether a relation is an identity"]; }
  else if (T.cat === "full") { key = kId; dis = ["The relation is not an identity: the graphs agree only at isolated points", "The relation is an equation with exactly two solutions on the interval", "Graphs can never give evidence about whether a relation is an identity"]; }
  else if (T.cat === "cross") { key = kNot; dis = ["The relation is an identity: the graphs cross, so the two sides are equal", kId, "Graphs can never give evidence about whether a relation is an identity"]; }
  else { key = kNever; dis = [kId, "The relation is an equation with one solution on the interval", "Graphs can never give evidence about an identity"]; }
  var q=mcq("A student graphs \\(y = " + rel.split(" = ")[0] + "\\) and \\(y = " + rel.split(" = ")[1] + "\\) on " + (rad ? "\\([0, 2\\pi)\\)" : "\\([0^\\circ, 360^\\circ)\\)") + ". " + desc + " What is the correct conclusion?",
    key, dis,
    (T.cat === "holes" || T.cat === "full")
      ? "Matching graphs at every permissible value is exactly what an identity requires; points where a side is undefined are excluded from consideration, not counterexamples. The conclusion is: <b>" + key + "</b>."
      : "An identity needs agreement at every permissible value. Agreement at isolated points (or nowhere) makes the relation an equation at best. The conclusion is: <b>" + key + "</b>.",
    { cat: T.cat, rel: rel, rad: rad });
  var pr=u6PairFns(T.rel, T.coef?Number(rel.charAt(0)):1);
  if(rad){ q.figure=fnPlotSVG(function(x){return pr[0](x);},0,2*Math.PI,-3,3,{gx:Math.PI/2,gy:1,labelX:true,labelY:true,xLabels:[[0,"0"],[Math.PI/2,"\u03c0/2"],[Math.PI,"\u03c0"],[3*Math.PI/2,"3\u03c0/2"],[2*Math.PI,"2\u03c0"]],extraFns:[{fn:function(x){return pr[1](x);}}]}); }
  else { q.figure=fnPlotSVG(function(x){return pr[0](x*Math.PI/180);},0,360,-3,3,{gx:90,gy:1,labelX:true,labelY:true,extraFns:[{fn:function(x){return pr[1](x*Math.PI/180);}}]}); }
  return q;
});

/* ---- 7.41: non-permissible values of a full identity ---- */
// LEVELBASIS: u6-nonpermissible-identity=taught procedure, multi-step
E("u6-nonpermissible-identity", 6, ["7.41"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var T = pick([
    { d: "\\frac{\\sec A}{\\csc A} = \\tan A", base: [0, 90, 180, 270], traps: [[90, 270], [0, 180]],
      why: "secant and tangent are undefined where the cosine is zero, and cosecant is undefined where the sine is zero; both kinds of values occur" },
    { d: "\\cot A \\sec A = \\csc A", base: [0, 90, 180, 270], traps: [[0, 180], [90, 270]],
      why: "cotangent and cosecant are undefined where the sine is zero, and secant is undefined where the cosine is zero; both kinds of values occur" },
    { d: "\\frac{\\sin A}{1 - \\cos A} = \\csc A + \\cot A", base: [0, 180], traps: [[0], [180]],
      why: "the left denominator vanishes where the cosine is 1, and cosecant and cotangent on the right are undefined where the sine is zero" },
    { d: "\\frac{\\cos A}{1 + \\sin A} = \\sec A - \\tan A", base: [90, 270], traps: [[270], [90]],
      why: "the left denominator vanishes where the sine is -1, and secant and tangent on the right are undefined where the cosine is zero" },
    { d: "\\tan A + \\cot A = \\sec A \\csc A", base: [0, 90, 180, 270], traps: [[0, 180], [90, 270]],
      why: "tangent and secant are undefined where the cosine is zero, and cotangent and cosecant are undefined where the sine is zero" },
    { d: "\\frac{1 - \\cos A}{\\sin A} = \\frac{\\sin A}{1 + \\cos A}", base: [0, 180], traps: [[180], [0]],
      why: "the left denominator vanishes where the sine is zero, and the right denominator vanishes where the cosine is -1" }
  ]);
  var mode = pick(["plain", "plain", "scaled", "big"]);
  var scaled = mode === "scaled", big = mode === "big";
  var A = scaled ? "2" + v : v;
  var id = T.d.replace(/A/g, A);
  function tf(set) {
    var out = {};
    if (scaled) set.forEach(function (s) { out[s / 2] = 1; out[(s + 360) / 2] = 1; });
    else if (big) set.forEach(function (s) { out[s] = 1; out[s + 360] = 1; });
    else set.forEach(function (s) { out[s] = 1; });
    return Object.keys(out).map(Number).sort(function (a, b) { return a - b; });
  }
  var npv = tf(T.base);
  var rad = Math.random() < 0.5;
  function setOut(set) {
    if (rad && big) return "\\(" + set.map(function (d) { return u6radBig(d); }).join(", ") + "\\)";
    return u6setStr(set, rad);
  }
  var corr = setOut(npv);
  var candStrs = T.traps.map(function (t) { return setOut(tf(t)); }).concat(u6setDist(npv).map(setOut));
  var dis = u6dist3(corr, candStrs);
  var dom = big
    ? (rad ? "\\(0 \\le " + v + " < 4\\pi\\)" : "\\(0^\\circ \\le " + v + " < 720^\\circ\\)")
    : u6dom(v, rad);
  return mcq("Determine the non-permissible values of the identity \\(" + id + "\\) for " + dom + ".",
    corr, dis,
    "Every part of both sides must be defined: " + T.why + ". Collecting all of these restrictions gives the non-permissible values <b>" + corr + "</b>.",
    { npv: npv, mode: mode, rad: rad });
});

/* ---- 7.43: choose a valid first step in a proof ---- */
// LEVELBASIS: u6-proof-next-step=recognition test
E("u6-proof-next-step", 6, ["7.43"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var fam = pick(["conj", "conj", "combine", "dblfrac", "expand", "factor", "tanconv", "pythnum"]);
  var id, key, dis, sol;
  if (fam === "conj") {
    var fn1 = pick(["sin", "cos"]), fn2 = fn1 === "sin" ? "cos" : "sin";
    var s = pick([1, -1]), flip = Math.random() < 0.5;
    var f1 = "\\" + fn1 + " " + v, f2 = "\\" + fn2 + " " + v;
    var denA = "1 " + (s > 0 ? "+" : "-") + " " + f2, numB = "1 " + (s > 0 ? "-" : "+") + " " + f2;
    var lhs = "\\frac{" + f1 + "}{" + denA + "}", rhs = "\\frac{" + numB + "}{" + f1 + "}";
    id = flip ? rhs + " = " + lhs : lhs + " = " + rhs;
    var conj = flip ? denA : numB;
    key = "Multiply the numerator and denominator of the left side by \\(" + conj + "\\)";
    dis = ["Square both sides of the identity as the first step",
      "Replace \\(" + f2 + "^2\\) with \\(1 + " + f1 + "^2\\) on the left side of the identity",
      "Cancel the \\(" + f1 + "\\) terms from the two sides of the identity at the start"];
    sol = "Multiplying by the conjugate produces the factor \\(1 - " + f2 + "^2 = " + f1 + "^2\\), and a factor of \\(" + f1 + "\\) cancels, leaving the other side. The valid first step is: <b>" + key + "</b>.";
  } else if (fam === "combine") {
    var cscMode = Math.random() < 0.5, A = Math.random() < 0.5 ? v : "2" + v;
    var big = cscMode ? "\\csc " + A : "\\sec " + A, small = cscMode ? "\\sin " + A : "\\cos " + A;
    var third = cscMode ? "\\cos " + A + " \\cot " + A : "\\sin " + A + " \\tan " + A;
    id = big + " - " + small + " = " + third;
    key = "Rewrite the left side over a common denominator as \\(\\frac{1 - " + small + "^2}{" + small + "}\\)";
    dis = ["Replace \\(" + small + "^2\\) with \\(1 + " + (cscMode ? "\\cos " + A : "\\sin " + A) + "^2\\) in the first term",
      "Square both sides of the identity as the first step",
      "Cancel the \\(" + small + "\\) inside \\(" + big + "\\) with the \\(" + small + "\\) term beside it at the start"];
    sol = "Writing the reciprocal ratio in terms of \\(" + small + "\\) and combining over a common denominator gives \\(\\frac{1 - " + small + "^2}{" + small + "}\\), where the Pythagorean identity can now be applied. The valid first step is: <b>" + key + "</b>.";
  } else if (fam === "dblfrac") {
    var form = pick(["a", "b", "c", "d"]);
    var s2 = "\\sin 2" + v, c2 = "\\cos 2" + v;
    if (form === "a") { id = "\\frac{" + s2 + "}{1 + " + c2 + "} = \\tan " + v; key = "Replace \\(" + s2 + "\\) with \\(2\\sin " + v + " \\cos " + v + "\\) and \\(" + c2 + "\\) with \\(2\\cos^2 " + v + " - 1\\)"; }
    else if (form === "b") { id = "\\frac{1 - " + c2 + "}{" + s2 + "} = \\tan " + v; key = "Replace \\(1 - " + c2 + "\\) with \\(2\\sin^2 " + v + "\\) and \\(" + s2 + "\\) with \\(2\\sin " + v + " \\cos " + v + "\\)"; }
    else if (form === "c") { id = "\\frac{" + s2 + "}{1 - " + c2 + "} = \\cot " + v; key = "Replace \\(" + s2 + "\\) with \\(2\\sin " + v + " \\cos " + v + "\\) and \\(" + c2 + "\\) with \\(1 - 2\\sin^2 " + v + "\\)"; }
    else { id = "\\frac{1 + " + c2 + "}{" + s2 + "} = \\cot " + v; key = "Replace \\(1 + " + c2 + "\\) with \\(2\\cos^2 " + v + "\\) and \\(" + s2 + "\\) with \\(2\\sin " + v + " \\cos " + v + "\\)"; }
    dis = ["Replace \\(\\sin 2" + v + "\\) with \\(2\\sin " + v + "\\) in the numerator",
      "Replace \\(\\cos 2" + v + "\\) with \\(\\cos^2 " + v + " + \\sin^2 " + v + "\\) in the denominator of the left side",
      "Square both sides of the identity as the first step"];
    sol = "The double-angle identities rewrite the numerator and denominator with matching factors of \\(\\sin " + v + "\\) and \\(\\cos " + v + "\\), which then cancel toward the right side. The valid first step is: <b>" + key + "</b>.";
  } else if (fam === "expand") {
    var minus = Math.random() < 0.5;
    id = "(\\sin " + v + (minus ? " - " : " + ") + "\\cos " + v + ")^2 = 1 " + (minus ? "-" : "+") + " \\sin 2" + v;
    key = "Expand the left side to \\(\\sin^2 " + v + (minus ? " - " : " + ") + "2\\sin " + v + " \\cos " + v + " + \\cos^2 " + v + "\\)";
    dis = ["Expand the left side to \\(\\sin^2 " + v + " + \\cos^2 " + v + "\\) as the first step",
      "Replace \\(\\sin 2" + v + "\\) with \\(2\\sin " + v + "\\)",
      "Replace \\(\\sin^2 " + v + "\\) with \\(1 + \\cos^2 " + v + "\\)"];
    sol = "Expanding the square produces the cross term \\(2\\sin " + v + " \\cos " + v + "\\), which pairs with \\(\\sin^2 " + v + " + \\cos^2 " + v + " = 1\\) to give the right side. The valid first step is: <b>" + key + "</b>.";
  } else if (fam === "factor") {
    var swap = Math.random() < 0.5;
    var hi = swap ? "\\cos^4 " + v + " - \\sin^4 " + v : "\\sin^4 " + v + " - \\cos^4 " + v;
    var lo = swap ? "\\cos^2 " + v + " - \\sin^2 " + v : "\\sin^2 " + v + " - \\cos^2 " + v;
    var sumF = swap ? "\\cos^2 " + v + " + \\sin^2 " + v : "\\sin^2 " + v + " + \\cos^2 " + v;
    id = "\\frac{" + hi + "}{" + lo + "} = 1";
    key = "Factor the numerator as a difference of squares: \\((" + lo + ")(" + sumF + ")\\)";
    dis = ["Replace the numerator with \\((" + lo + ")^2\\) and leave the denominator of the fraction",
      "Square both sides of the identity as the first step",
      "Replace \\(" + sumF + "\\) with \\(\\sin " + v + " + \\cos " + v + "\\) in the numerator of the given fraction"];
    sol = "The numerator is a difference of squares, \\((" + lo + ")(" + sumF + ")\\); cancelling the first factor and using \\(" + sumF + " = 1\\) completes the proof. The valid first step is: <b>" + key + "</b>.";
  } else if (fam === "tanconv") {
    var sinMode = Math.random() < 0.5;
    id = sinMode ? "\\frac{2\\tan " + v + "}{1 + \\tan^2 " + v + "} = \\sin 2" + v : "\\frac{1 - \\tan^2 " + v + "}{1 + \\tan^2 " + v + "} = \\cos 2" + v;
    key = "Multiply the numerator and denominator by \\(\\cos^2 " + v + "\\)";
    dis = ["Replace \\(\\tan^2 " + v + "\\) with \\(\\frac{\\cos^2 " + v + "}{\\sin^2 " + v + "}\\) in both places",
      "Replace \\(1 + \\tan^2 " + v + "\\) with \\(\\sec " + v + "\\) in the denominator",
      "Square both sides of the identity as the first step"];
    sol = "Multiplying through by \\(\\cos^2 " + v + "\\) clears the fractions inside the numerator and denominator, producing a double-angle form. The valid first step is: <b>" + key + "</b>.";
  } else {
    var fnA = pick(["sin", "cos"]), fnB = fnA === "sin" ? "cos" : "sin";
    var sg = pick([1, -1]);
    var fa = "\\" + fnA + " " + v, fb = "\\" + fnB + " " + v;
    id = "\\frac{" + fa + "^2}{1 " + (sg > 0 ? "+" : "-") + " " + fb + "} = 1 " + (sg > 0 ? "-" : "+") + " " + fb;
    key = "Replace \\(" + fa + "^2\\) with \\(1 - " + fb + "^2\\) and factor the numerator";
    dis = ["Replace \\(" + fa + "^2\\) with \\(1 + " + fb + "^2\\) and factor the numerator",
      "Replace \\(1 - " + fb + "^2\\) with \\(" + fa + "\\) after substituting for the numerator",
      "Square both sides of the identity as the first step"];
    sol = "The Pythagorean identity turns the numerator into \\((1 - " + fb + ")(1 + " + fb + ")\\), and the matching factor cancels with the denominator. The valid first step is: <b>" + key + "</b>.";
  }
  return mcq("Which is a valid first step in proving the identity \\(" + id + "\\)?",
    key, dis, sol, { fam: fam });
});

/* ---- 7.44: simplify a trigonometric expression ---- */
function u6powStr(fn, p, v) { return "\\" + fn + (p > 1 ? "^" + p : "") + " " + v; }
function u6simpStr(a, b, v) { /* nicest single-form rendering of sin^a cos^b */
  var names = { "1,0": "\\sin " + v, "0,1": "\\cos " + v, "1,-1": "\\tan " + v, "-1,1": "\\cot " + v, "0,-1": "\\sec " + v, "-1,0": "\\csc " + v,
    "2,0": "\\sin^2 " + v, "0,2": "\\cos^2 " + v, "-2,0": "\\csc^2 " + v, "0,-2": "\\sec^2 " + v, "2,-2": "\\tan^2 " + v, "-2,2": "\\cot^2 " + v, "0,0": "1" };
  var k = a + "," + b;
  if (names[k]) return names[k];
  var num = "", den = "";
  if (a > 0) num += u6powStr("sin", a, v);
  if (b > 0) num += (num ? " " : "") + u6powStr("cos", b, v);
  if (a < 0) den += u6powStr("sin", -a, v);
  if (b < 0) den += (den ? " " : "") + u6powStr("cos", -b, v);
  if (!den) return num || "1";
  if (!num) return "\\frac{1}{" + den + "}";
  return "\\frac{" + num + "}{" + den + "}";
}
// LEVELBASIS: u6-simplify-expression=taught procedure, multi-step
E("u6-simplify-expression", 6, ["7.44"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  function neigh(a, b) {
    return u6dist3(u6simpStr(a, b, v), [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1], [-a, -b], [b, a]].map(function (p) { return u6simpStr(p[0], p[1], v); }));
  }
  if (Math.random() < 0.35) {
    var B = pick([
      { e: "\\frac{1 - \\sin^2 V}{\\cos V}", ab: [0, 1], why: "Since \\(1 - \\sin^2 V = \\cos^2 V\\), the fraction becomes \\(\\frac{\\cos^2 V}{\\cos V}\\)" },
      { e: "\\frac{1 - \\cos^2 V}{\\sin V}", ab: [1, 0], why: "Since \\(1 - \\cos^2 V = \\sin^2 V\\), the fraction becomes \\(\\frac{\\sin^2 V}{\\sin V}\\)" },
      { e: "\\frac{\\sec^2 V - 1}{\\tan V}", ab: [1, -1], why: "Since \\(\\sec^2 V - 1 = \\tan^2 V\\), the fraction becomes \\(\\frac{\\tan^2 V}{\\tan V}\\)" },
      { e: "\\frac{\\csc^2 V - 1}{\\cot V}", ab: [-1, 1], why: "Since \\(\\csc^2 V - 1 = \\cot^2 V\\), the fraction becomes \\(\\frac{\\cot^2 V}{\\cot V}\\)" },
      { e: "\\frac{\\cot^2 V}{1 + \\cot^2 V}", ab: [0, 2], why: "Since \\(1 + \\cot^2 V = \\csc^2 V\\), the fraction is \\(\\frac{\\cos^2 V / \\sin^2 V}{1 / \\sin^2 V}\\)" },
      { e: "\\frac{\\tan^2 V}{1 + \\tan^2 V}", ab: [2, 0], why: "Since \\(1 + \\tan^2 V = \\sec^2 V\\), the fraction is \\(\\frac{\\sin^2 V / \\cos^2 V}{1 / \\cos^2 V}\\)" },
      { e: "\\frac{1 - \\cos^2 V}{1 - \\sin^2 V}", ab: [2, -2], why: "The numerator is \\(\\sin^2 V\\) and the denominator is \\(\\cos^2 V\\)" },
      { e: "\\frac{\\sin^4 V - \\cos^4 V}{\\sin^2 V - \\cos^2 V}", ab: [0, 0], why: "Factoring the numerator as a difference of squares gives \\((\\sin^2 V - \\cos^2 V)(\\sin^2 V + \\cos^2 V)\\), and \\(\\sin^2 V + \\cos^2 V = 1\\)" },
      { e: "\\frac{\\sec V - \\cos V}{\\sin V}", ab: [1, -1], why: "The numerator combines to \\(\\frac{\\sin^2 V}{\\cos V}\\), so the whole expression is \\(\\frac{\\sin^2 V}{\\sin V \\cos V}\\)" },
      { e: "(1 - \\sin V)(1 + \\sin V)", ab: [0, 2], why: "Expanding gives \\(1 - \\sin^2 V\\)" }
    ]);
    var expr = B.e.replace(/V/g, v);
    var key = "\\(" + u6simpStr(B.ab[0], B.ab[1], v) + "\\)";
    var dis = neigh(B.ab[0], B.ab[1]).map(function (s) { return "\\(" + s + "\\)"; });
    return mcq("Simplify \\(" + expr + "\\) to a single trigonometric form.",
      key, dis,
      B.why.replace(/V/g, v) + ", which simplifies to <b>" + key + "</b>.",
      { mode: "pyth", ab: B.ab });
  }
  var K = [["sin", 1, 0], ["cos", 0, 1], ["tan", 1, -1], ["cot", -1, 1], ["sec", 0, -1], ["csc", -1, 0], ["sin2", 2, 0], ["cos2", 0, 2]];
  var a = 0, b = 0, expr = null, keyS = null, guard = 0;
  while (guard++ < 60) {
    var nF = pick([2, 2, 3]);
    var numParts = [], denParts = [];
    a = 0; b = 0;
    for (var i = 0; i < nF; i++) {
      var fk = pick(K);
      var base = fk[0] === "sin2" ? "\\sin^2 " + v : fk[0] === "cos2" ? "\\cos^2 " + v : "\\" + fk[0] + " " + v;
      if (i === 0 || Math.random() < 0.5) { numParts.push(base); a += fk[1]; b += fk[2]; }
      else { denParts.push(base); a -= fk[1]; b -= fk[2]; }
    }
    if (Math.abs(a) > 3 || Math.abs(b) > 3) continue;
    expr = denParts.length ? "\\frac{" + numParts.join(" \\cdot ") + "}{" + denParts.join(" \\cdot ") + "}" : numParts.join(" \\cdot ");
    keyS = u6simpStr(a, b, v);
    if (expr === keyS) continue;
    break;
  }
  var key = "\\(" + keyS + "\\)";
  var dis = neigh(a, b).map(function (s) { return "\\(" + s + "\\)"; });
  return mcq("Simplify \\(" + expr + "\\) to a single trigonometric form.",
    key, dis,
    "Write every ratio in terms of sine and cosine and combine the powers: the sine power is \\(" + a + "\\) and the cosine power is \\(" + b + "\\) after cancellation, giving <b>" + key + "</b>.",
    { mode: "walk", ab: [a, b] });
});

/* ---- 7.45: exact values from sum, difference and double-angle identities ---- */
function u6radMul(r1, r2) { var p = r1 * r2; for (var g = 6; g >= 2; g--) { if (p % (g * g) === 0) return [g, p / (g * g)]; } return [1, p]; }
function u6sp(n, r, d) { var t = {}; if (n !== 0) t[r] = n; return { t: t, d: n === 0 ? 1 : d }; }
function u6spNorm(sp) {
  var keys = Object.keys(sp.t).map(Number).filter(function (r) { return sp.t[r] !== 0; });
  if (!keys.length) return { t: {}, d: 1 };
  var g = sp.d;
  keys.forEach(function (r) { g = u6gcd(g, sp.t[r]); });
  var t = {};
  keys.forEach(function (r) { t[r] = sp.t[r] / g; });
  return { t: t, d: sp.d / g };
}
function u6spMul(s1, s2) {
  var t = {};
  Object.keys(s1.t).forEach(function (r1) {
    Object.keys(s2.t).forEach(function (r2) {
      var gm = u6radMul(Number(r1), Number(r2));
      var rr = gm[1], cc = s1.t[r1] * s2.t[r2] * gm[0];
      t[rr] = (t[rr] || 0) + cc;
    });
  });
  return u6spNorm({ t: t, d: s1.d * s2.d });
}
function u6spAdd(s1, s2, sgn) {
  var d = s1.d * s2.d / u6gcd(s1.d, s2.d), t = {};
  Object.keys(s1.t).forEach(function (r) { t[r] = (t[r] || 0) + s1.t[r] * (d / s1.d); });
  Object.keys(s2.t).forEach(function (r) { t[r] = (t[r] || 0) + sgn * s2.t[r] * (d / s2.d); });
  return u6spNorm({ t: t, d: d });
}
function u6spNeg(s) { var t = {}; Object.keys(s.t).forEach(function (r) { t[r] = -s.t[r]; }); return { t: t, d: s.d }; }
function u6spVal(s) { var x = 0; Object.keys(s.t).forEach(function (r) { x += s.t[r] * Math.sqrt(Number(r)); }); return x / s.d; }
function u6spRender(s) {
  var rs = Object.keys(s.t).map(Number).filter(function (r) { return s.t[r] !== 0; }).sort(function (a, b) { return b - a; });
  if (!rs.length) return "0";
  var parts = rs.map(function (r, i) {
    var c = s.t[r], mag = Math.abs(c);
    var body = r === 1 ? "" + mag : (mag === 1 ? "\\sqrt{" + r + "}" : mag + "\\sqrt{" + r + "}");
    return { neg: c < 0, body: body };
  });
  var joined = (parts[0].neg ? "-" : "") + parts[0].body;
  for (var i = 1; i < parts.length; i++) joined += parts[i].neg ? " - " + parts[i].body : " + " + parts[i].body;
  if (s.d === 1) return joined;
  if (parts.length === 1) return (parts[0].neg ? "-" : "") + "\\frac{" + parts[0].body + "}{" + s.d + "}";
  return "\\frac{" + joined + "}{" + s.d + "}";
}
var u6SC = { /* exact [n, r, d] for sin and cos at decomposition angles */
  30: { s: [1, 1, 2], c: [1, 3, 2] }, 45: { s: [1, 2, 2], c: [1, 2, 2] }, 60: { s: [1, 3, 2], c: [1, 1, 2] },
  120: { s: [1, 3, 2], c: [-1, 1, 2] }, 135: { s: [1, 2, 2], c: [-1, 2, 2] }, 150: { s: [1, 1, 2], c: [-1, 3, 2] }
};
var u6TANSC = { 30: "\\frac{\\sqrt{3}}{3}", 45: "1", 60: "\\sqrt{3}", 120: "-\\sqrt{3}", 135: "-1", 150: "-\\frac{\\sqrt{3}}{3}" };
// LEVELBASIS: u6-exact-values=taught procedure, multi-step
E("u6-exact-values", 6, ["7.45"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  if (Math.random() < 0.55) {
    var DECOMP = { 15: [[45, -1, 30], [60, -1, 45]], 75: [[45, 1, 30], [120, -1, 45], [135, -1, 60]], 105: [[60, 1, 45], [135, -1, 30], [150, -1, 45]], 165: [[135, 1, 30], [120, 1, 45]] };
    var T = pick([15, 75, 105, 165]);
    var dc = pick(DECOMP[T]), A = dc[0], sgn = dc[1], B = dc[2];
    var kind = pick(["sin", "cos", "tan"]);
    var rad = Math.random() < 0.5;
    var aD = rad ? u6radS(A) : A + "^\\circ", bD = rad ? u6radS(B) : B + "^\\circ";
    var op = sgn > 0 ? " + " : " - ";
    var expr = "\\" + kind + "\\left(" + aD + op + bD + "\\right)";
    if (kind === "tan") {
      var KEYT = { 15: "2 - \\sqrt{3}", 75: "2 + \\sqrt{3}", 105: "-2 - \\sqrt{3}", 165: "-2 + \\sqrt{3}" };
      var key = "\\(" + KEYT[T] + "\\)";
      var dis = [15, 75, 105, 165].filter(function (t) { return t !== T; }).map(function (t) { return "\\(" + KEYT[t] + "\\)"; });
      var tanF = "\\tan\\left(" + aD + op + bD + "\\right) = \\frac{\\tan " + aD + (sgn > 0 ? " + " : " - ") + "\\tan " + bD + "}{1 " + (sgn > 0 ? "-" : "+") + " \\tan " + aD + " \\tan " + bD + "}";
      return mcq("Determine the exact value of \\(" + expr + "\\).",
        key, dis,
        "Use the " + (sgn > 0 ? "sum" : "difference") + " identity for tangent: \\[ \\begin{aligned} " + tanF + " \\\\ &= \\frac{" + u6TANSC[A] + (sgn > 0 ? " + " : " - ") + "(" + u6TANSC[B] + ")}{1 " + (sgn > 0 ? "-" : "+") + " \\left(" + u6TANSC[A] + "\\right)\\left(" + u6TANSC[B] + "\\right)} \\end{aligned} \\] Rationalizing the denominator gives <b>" + key + "</b>.",
        { mode: "sum", T: T, kind: kind, keyVal: Math.tan(T * Math.PI / 180) });
    }
    var SA = u6sp.apply(null, u6SC[A].s), CA = u6sp.apply(null, u6SC[A].c);
    var SB = u6sp.apply(null, u6SC[B].s), CB = u6sp.apply(null, u6SC[B].c);
    var p1, p2, p1o, p2o, formF;
    if (kind === "sin") {
      p1 = u6spMul(SA, CB); p2 = u6spMul(CA, SB);
      p1o = u6spMul(CA, SB); p2o = u6spMul(SA, CB);
      formF = "\\sin\\left(" + aD + op + bD + "\\right) &= \\sin " + aD + " \\cos " + bD + (sgn > 0 ? " + " : " - ") + "\\cos " + aD + " \\sin " + bD;
    } else {
      p1 = u6spMul(CA, CB); p2 = u6spMul(SA, SB);
      p1o = u6spMul(SA, CB); p2o = u6spMul(CA, SB);
      formF = "\\cos\\left(" + aD + op + bD + "\\right) &= \\cos " + aD + " \\cos " + bD + (sgn > 0 ? " - " : " + ") + "\\sin " + aD + " \\sin " + bD;
    }
    var res = kind === "sin" ? u6spAdd(p1, p2, sgn) : u6spAdd(p1, p2, -sgn);
    var resO = kind === "sin" ? u6spAdd(p1o, p2o, -sgn) : u6spAdd(p1o, p2o, sgn);
    var keyS = u6spRender(res);
    var key = "\\(" + keyS + "\\)";
    var p2eff = kind === "sin" ? u6spAdd(u6sp(0, 1, 1), p2, sgn) : u6spAdd(u6sp(0, 1, 1), p2, -sgn);
    var p2abs = u6spVal(p2eff) < 0 ? u6spNeg(p2eff) : p2eff;
    var midStr = u6spRender(p1) + (u6spVal(p2eff) < 0 ? " - " : " + ") + u6spRender(p2abs);
    var resW = kind === "sin" ? u6spAdd(p1, p2, -sgn) : u6spAdd(p1, p2, sgn);
    var dis = u6dist3(key, [u6spRender(u6spNeg(res)), u6spRender(resO), u6spRender(u6spNeg(resO)), u6spRender(resW)].map(function (s) { return "\\(" + s + "\\)"; }));
    var keyVal = kind === "sin" ? Math.sin(T * Math.PI / 180) : Math.cos(T * Math.PI / 180);
    return mcq("Determine the exact value of \\(" + expr + "\\).",
      key, dis,
      "Use the " + (sgn > 0 ? "sum" : "difference") + " identity: \\[ \\begin{aligned} " + formF + " \\\\ &= " + midStr + " \\\\ &= " + keyS + " \\end{aligned} \\] The exact value is <b>" + key + "</b>.",
      { mode: "sum", T: T, kind: kind, keyVal: keyVal });
  }
  var TR = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]);
  var p = TR[0], q = TR[1], r = TR[2];
  var givenKind = pick(["sin", "cos"]);
  var Q = pick(["II", "III", "IV", "II", "III", "IV", "I"]);
  var signS = (Q === "I" || Q === "II") ? 1 : -1, signC = (Q === "I" || Q === "IV") ? 1 : -1;
  var givenLeg = givenKind === "sin" ? p : q, otherLeg = givenKind === "sin" ? q : p;
  var sN = givenKind === "sin" ? signS * givenLeg : signS * otherLeg;
  var cN = givenKind === "cos" ? signC * givenLeg : signC * otherLeg;
  var ask = pick(["sin2", "cos2", "tan2"]);
  var sin2 = [2 * sN * cN, r * r], cos2 = [cN * cN - sN * sN, r * r];
  var valPair = ask === "sin2" ? sin2 : ask === "cos2" ? cos2 : [sin2[0], cos2[0]];
  var keyBody = u6fr(valPair[0], valPair[1]);
  var key = "\\(" + keyBody + "\\)";
  var third = ask === "sin2" ? [sN * cN, r * r] : ask === "cos2" ? [cN * cN, r * r] : sin2;
  var otherD = ask === "sin2" ? cos2 : ask === "cos2" ? sin2 : [cos2[0], sin2[0]];
  var dis = u6dist3(key, [u6fr(-valPair[0], valPair[1]), u6fr(otherD[0], otherD[1]), u6fr(third[0], third[1])].map(function (s) { return "\\(" + s + "\\)"; }));
  var sFr = u6fr(sN, r), cFr = u6fr(cN, r);
  var givenStr = "\\" + givenKind + " " + v + " = " + u6fr(givenKind === "sin" ? sN : cN, r);
  var otherStr = "\\" + (givenKind === "sin" ? "cos" : "sin") + " " + v + " = " + u6fr(givenKind === "sin" ? cN : sN, r);
  var askStr = ask === "sin2" ? "\\sin 2" + v : ask === "cos2" ? "\\cos 2" + v : "\\tan 2" + v;
  var step;
  if (ask === "sin2") step = "\\sin 2" + v + " &= 2\\sin " + v + " \\cos " + v + " \\\\ &= 2\\left(" + sFr + "\\right)\\left(" + cFr + "\\right) \\\\ &= " + keyBody;
  else if (ask === "cos2") step = "\\cos 2" + v + " &= \\cos^2 " + v + " - \\sin^2 " + v + " \\\\ &= \\left(" + cFr + "\\right)^2 - \\left(" + sFr + "\\right)^2 \\\\ &= " + keyBody;
  else step = "\\tan 2" + v + " &= \\frac{\\sin 2" + v + "}{\\cos 2" + v + "} \\\\ &= \\frac{" + u6fr(sin2[0], sin2[1]) + "}{" + u6fr(cos2[0], cos2[1]) + "} \\\\ &= " + keyBody;
  var keyVal = ask === "sin2" ? sin2[0] / sin2[1] : ask === "cos2" ? cos2[0] / cos2[1] : sin2[0] / cos2[0];
  return mcq("Given \\(" + givenStr + "\\), where \\(" + v + "\\) is in Quadrant " + Q + ", determine the exact value of \\(" + askStr + "\\).",
    key, dis,
    "Quadrant " + Q + " fixes the sign of the other ratio: \\(" + otherStr + "\\) (a " + p + "-" + q + "-" + r + " triangle). Then \\[ \\begin{aligned} " + step + " \\end{aligned} \\] The exact value is <b>" + key + "</b>.",
    { mode: "dbl", sN: sN, cN: cN, r: r, ask: ask, keyVal: keyVal });
});

/* ---- 7.37: identify the error in a worked solution ---- */
// LEVEL AUDIT 2026-11-30: retagged 3 to 2 (7.37 names this performance, identify errors in a solution for a trigonometric equation; as delivered the dominant deals repeat the one canonical flaw, dividing by a factor that can be zero, and the diagnosis is selected from a menu). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-error-analysis=indicator-named taught performance (7.37), recognition form
E("u6-error-analysis", 6, ["7.37"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  var fam = pick(["divide", "divide", "cancelTan", "recip", "dblCancel", "tanPeriod"]);
  var dom = u6dom(v, rad);
  if (fam === "divide") {
    var base = pick(["sin", "cos"]), other = base === "sin" ? "cos" : "sin";
    var ab = pick([[2, 1], [2, -1], [4, 2], [4, -2]]);
    var a = ab[0], b = ab[1];
    var eqn = "\\" + base + " " + v + "(" + a + "\\" + other + " " + v + (b > 0 ? " - " + b : " + " + (-b)) + ") = 0";
    var fn = function (d) { return u6val(base, d) * (a * u6val(other, d) - b); };
    var full = u6scan(fn);
    var student = u6sols(other, b / a);
    var missing = full.filter(function (d) { return student.indexOf(d) < 0; });
    var key = "Dividing by \\(\\" + base + " " + v + "\\) discards the solutions of \\(\\" + base + " " + v + " = 0\\): " + u6setStr(missing, rad) + " are also solutions";
    /* Presentation changed November 25, 2026 on Jason's direction: the student's work is
       shown step by step as a displayed chain instead of being narrated in prose, and the
       division itself is written in as its own step line, so the faulty operation is
       explicit and the question is why it is wrong. Same in cancelTan. */
    var inner = a + "\\" + other + " " + v + (b > 0 ? " - " + b : " + " + (-b));
    var steps = "\\[ \\begin{aligned} \\" + base + " " + v + "(" + inner + ") &= 0 \\\\ \\frac{\\" + base + " " + v + "(" + inner + ")}{\\" + base + " " + v + "} &= \\frac{0}{\\" + base + " " + v + "} \\\\ " + inner + " &= 0 \\\\ " + a + "\\" + other + " " + v + " &= " + b + " \\\\ \\" + other + " " + v + " &= " + u6fr(b, a) + " \\\\ " + v + " &= " + u6setStr(student, rad).replace(/\\\(|\\\)/g, "") + " \\end{aligned} \\]";
    return mcq("A student solves \\(" + eqn + "\\) for " + dom + " and writes:" + steps + "What is the error in this solution?",
      key,
      ["The reported values do not satisfy the equation when they are substituted back into it",
        "The student should have divided both sides by \\(\\" + other + " " + v + "\\) instead of by \\(\\" + base + " " + v + "\\)",
        "There is no error in the solution, and the reported values are the complete solution set"],
      "A product equals zero when either factor is zero, so \\(\\" + base + " " + v + " = 0\\) contributes its own solutions. Dividing by that factor throws them away. The complete solution set is " + u6setStr(full, rad) + ". The error is: <b>" + key + "</b>.",
      { fam: fam, full: full });
  }
  if (fam === "cancelTan") {
    var kv = pick([[1, "1"], [-1, "-1"], [1.7320508, "\\sqrt{3}"], [-1.7320508, "-\\sqrt{3}"], [0.5773503, "\\frac{\\sqrt{3}}{3}"], [-0.5773503, "-\\frac{\\sqrt{3}}{3}"]]);
    var coef = kv[0] === 1 ? "" : kv[0] === -1 ? "-" : kv[1] + " ";
    var eqn2 = "\\tan^2 " + v + " = " + coef + "\\tan " + v;
    var fn2 = function (d) { var t = u6val("tan", d); return t * t - kv[0] * t; };
    var full2 = u6scan(fn2);
    var student2 = u6sols("tan", kv[0]);
    var missing2 = full2.filter(function (d) { return student2.indexOf(d) < 0; });
    var key2 = "Cancelling \\(\\tan " + v + "\\) discards the solutions of \\(\\tan " + v + " = 0\\): " + u6setStr(missing2, rad) + " are also solutions";
    var steps2 = "\\[ \\begin{aligned} \\tan^2 " + v + " &= " + coef + "\\tan " + v + " \\\\ \\frac{\\tan^2 " + v + "}{\\tan " + v + "} &= \\frac{" + coef + "\\tan " + v + "}{\\tan " + v + "} \\\\ \\tan " + v + " &= " + kv[1] + " \\\\ " + v + " &= " + u6setStr(student2, rad).replace(/\\\(|\\\)/g, "") + " \\end{aligned} \\]";
    return mcq("A student solves \\(" + eqn2 + "\\) for " + dom + " and writes:" + steps2 + "What is the error in this solution?",
      key2,
      ["The reported values do not satisfy the equation when substituted back into it",
        "The student should have squared both sides first and then solved for the angle",
        "There is no error in the solution, and the reported values are complete"],
      "The equation factors as \\(\\tan " + v + "(\\tan " + v + (kv[0] < 0 ? " + " + kv[1].slice(1) : " - " + kv[1]) + ") = 0\\), so \\(\\tan " + v + " = 0\\) contributes solutions as well. The complete solution set is " + u6setStr(full2, rad) + ". The error is: <b>" + key2 + "</b>.",
      { fam: fam, full: full2 });
  }
  if (fam === "recip") {
    var kind = pick(["csc", "sec"]), prim = kind === "csc" ? "sin" : "cos";
    var val = pick([2, -2]);
    var eqn3 = "\\" + kind + " " + v + " = " + val;
    var full3 = u6scan(function (d) { return u6val(kind, d) - val; });
    var key3 = "The reciprocal step is wrong: \\(" + eqn3 + "\\) gives \\(\\" + prim + " " + v + " = " + u6fr(1, val) + "\\), which does have solutions: " + u6setStr(full3, rad);
    return mcq("A student solves \\(" + eqn3 + "\\) for " + dom + " by rewriting it as \\(\\" + prim + " " + v + " = " + val + "\\) and concluding that there is no solution. What is the error?",
      key3,
      ["The student is right: the equation has no solution anywhere in the domain",
        "The error is that \\(\\" + kind + " " + v + "\\) should have been replaced with its co-function before anything else was done",
        "The student should have squared both sides before taking the reciprocal of the ratio"],
      "A reciprocal ratio flips the value as well as the ratio: \\(\\" + kind + " " + v + " = " + val + "\\) means \\(\\" + prim + " " + v + " = " + u6fr(1, val) + "\\). The error is: <b>" + key3 + "</b>.",
      { fam: fam, full: full3 });
  }
  if (fam === "dblCancel") {
    var kind2 = pick(["cos", "sin"]);
    var eqn4 = "\\" + kind2 + " 2" + v + " = \\" + kind2 + " " + v;
    var full4 = u6scan(function (d) { return u6val(kind2, 2 * d) - u6val(kind2, d); });
    var missing4 = full4.filter(function (d) { return d !== 0; });
    var key4 = "The ratio name cannot be cancelled like a common factor: \\(\\" + kind2 + " 2" + v + "\\) must be expanded with a double-angle identity, and doing so gives the additional solutions " + u6setStr(missing4, rad);
    return mcq("A student solves \\(" + eqn4 + "\\) for " + dom + " by cancelling the ratio name from both sides, leaving \\(2" + v + " = " + v + "\\), and reports only " + u6setStr([0], rad) + ". What is the error in this solution?",
      key4,
      ["The reported value does not satisfy the equation when it is substituted back into it, and neither do the values found from it",
        "The student should have cancelled the 2 instead of the ratio name, since the 2 is a factor and the name is not, and then solved \\(2" + v + " = " + v + "\\) directly for the angle in the domain",
        "There is no error in the solution, and the reported values are the complete solution set, exactly as reported"],
      "The symbol \\(\\" + kind2 + "\\) is a function name, not a factor: \\(\\" + kind2 + " 2" + v + "\\) is a single quantity. Expanding it with the double-angle identity and factoring gives the complete solution set " + u6setStr(full4, rad) + ". The error is: <b>" + key4 + "</b>.",
      { fam: fam, full: full4 });
  }
  var tv = pick([[1, "1"], [-1, "-1"], [1.7320508, "\\sqrt{3}"], [-1.7320508, "-\\sqrt{3}"], [0.5773503, "\\frac{\\sqrt{3}}{3}"], [-0.5773503, "-\\frac{\\sqrt{3}}{3}"]]);
  var eqn5 = "\\tan " + v + " = " + tv[1];
  var full5 = u6sols("tan", tv[0]);
  var student5 = [full5[0]], missing5 = [full5[1]];
  var key5 = "Tangent repeats every " + (rad ? "\\(\\pi\\)" : "180°") + ", so there is a second solution in the domain: " + u6setStr(missing5, rad) + " was missed";
  return mcq("A student solves \\(" + eqn5 + "\\) for " + dom + " and reports only " + u6setStr(student5, rad) + ". What is the error in this solution?",
    key5,
    ["The reported value does not satisfy the equation when it is substituted back into it",
      "The reference angle was computed incorrectly, so every solution built from it is wrong",
      "There is no error in the solution, and the reported values are the complete solution set"],
    "Within " + (rad ? "\\([0, 2\\pi)\\)" : "\\([0^\\circ, 360^\\circ)\\)") + " the tangent function takes each value twice, once per half-turn. The complete solution set is " + u6setStr(full5, rad) + ". The error is: <b>" + key5 + "</b>.",
    { fam: fam, full: full5 });
});

/* ---- 7.43: find the first invalid step in a proof attempt ---- */
function u6proofChain(idStr, forms, bad, expl) {
  var chain = "\\[ \\begin{aligned} " + forms[0] + " &= " + forms[1] + " \\\\ &= " + forms[2] + " \\\\ &= " + forms[3] + " \\\\ &= " + forms[4] + " \\end{aligned} \\]";
  return mcq("A student attempts to prove the identity \\(" + idStr + "\\) and writes:" + chain + "One of the steps is the first step that is not valid. Which step is it?",
    "Step " + bad, ["Step 1", "Step 2", "Step 3", "Step 4"].filter(function (s) { return s !== "Step " + bad; }),
    expl + " The first invalid step is <b>Step " + bad + "</b>.",
    { bad: bad });
}
/* Written companion to u6-proof-invalid-step, built November 25, 2026 on Jason's ruling:
   at Level 3 the written form asks for all three parts, the step, the explanation,
   and a valid proof. The MC entry stays as it is (the November 19, 2026 classification
   keeps its bare step-label answer out of the written pool). */
function u6proofChainCR(idStr, forms, bad, expl, proofLead, proofForms) {
  var chain = "\\[ \\begin{aligned} " + forms[0] + " &= " + forms[1] + " \\\\ &= " + forms[2] + " \\\\ &= " + forms[3] + " \\\\ &= " + forms[4] + " \\end{aligned} \\]";
  var proof = "\\[ \\begin{aligned} " + proofForms[0] + proofForms.slice(1).map(function (f) { return " &= " + f; }).join(" \\\\ ") + " \\end{aligned} \\]";
  return textq("A student attempts to prove the identity \\(" + idStr + "\\) and writes:" + chain + "One of the steps is the first step that is not valid. (a) State the first step that is not valid. (1 mark) (b) Explain why that step is not valid. (1 mark) (c) Provide a valid proof of the identity. (2 marks)",
    ["step " + bad, "" + bad],
    "(a) The first invalid step is <b>Step " + bad + "</b>. (b) " + expl + " (c) A valid proof: " + proofLead + proof + "<b>Marking points (4 marks):</b> 1 mark for stating Step " + bad + ". 1 mark for the explanation in (b). 2 marks for a valid proof in (c): any correct sequence of steps that starts from one side of the identity and reaches the other side using only valid identities and algebra.",
    { bad: bad });
}
// LEVEL AUDIT 2026-11-30: re-judged as delivered; holds at Level 3 (judgement test under the delivered-item clause: the options are bare step numbers with no content to recognize, so each step of the unfamiliar proof must be verified to locate the first invalid one). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-proof-invalid-step=judgement test
E("u6-proof-invalid-step", 6, ["7.43"], 3, "var", varset([
  function () { return u6proofChain("\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta} = \\tan\\theta",
    ["\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{2\\sin^2\\theta}{\\sin\\theta\\cos\\theta}", "\\frac{2\\sin\\theta}{\\cos\\theta}", "\\tan\\theta"], 2,
    "Step 2 removes the factor 2 from the denominator only; a factor must be cancelled from the numerator and the denominator at the same time."); },
  function () { return u6proofChain("\\sec\\theta - \\cos\\theta = \\sin\\theta\\tan\\theta",
    ["\\sec\\theta - \\cos\\theta", "\\frac{1}{\\cos\\theta} - \\cos\\theta", "\\frac{1 - \\cos^2\\theta}{\\cos\\theta}", "\\frac{1 - \\cos\\theta}{\\cos\\theta}", "\\sin\\theta\\tan\\theta"], 3,
    "Step 3 replaces \\(1 - \\cos^2\\theta\\) with \\(1 - \\cos\\theta\\); the Pythagorean identity gives \\(\\sin^2\\theta\\), with the square kept."); },
  function () { return u6proofChain("(\\sin\\theta - \\cos\\theta)^2 = 1 - \\sin 2\\theta",
    ["(\\sin\\theta - \\cos\\theta)^2", "\\sin^2\\theta + \\cos^2\\theta - 2\\sin\\theta\\cos\\theta", "1 - 2\\sin\\theta\\cos\\theta", "1 - \\sin\\theta\\cos\\theta", "1 - \\sin 2\\theta"], 3,
    "Step 3 drops the factor 2 from \\(2\\sin\\theta\\cos\\theta\\) without changing anything else; that factor is exactly what turns the term into \\(\\sin 2\\theta\\)."); },
  function () { return u6proofChain("\\frac{\\sin\\theta}{1 + \\cos\\theta} = \\frac{1 - \\cos\\theta}{\\sin\\theta}",
    ["\\frac{\\sin\\theta}{1 + \\cos\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos^2\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos\\theta}", "\\sin\\theta", "\\frac{1 - \\cos\\theta}{\\sin\\theta}"], 2,
    "Step 2 replaces \\(1 - \\cos^2\\theta\\) with \\(1 - \\cos\\theta\\); the denominator should become \\(\\sin^2\\theta\\)."); },
  function () { return u6proofChain("\\tan\\theta + \\cot\\theta = \\sec\\theta\\csc\\theta",
    ["\\tan\\theta + \\cot\\theta", "\\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}", "\\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}", "\\frac{\\sin\\theta + \\cos\\theta}{\\sin\\theta\\cos\\theta}", "\\sec\\theta\\csc\\theta"], 3,
    "Step 3 changes \\(\\sin^2\\theta + \\cos^2\\theta\\) into \\(\\sin\\theta + \\cos\\theta\\); the terms of a sum cannot be square-rooted individually, and the sum equals 1."); },
  function () { return u6proofChain("\\sec^2\\theta - \\tan^2\\theta = 1",
    ["\\sec^2\\theta - \\tan^2\\theta", "\\frac{1}{\\cos^2\\theta} - \\tan^2\\theta", "\\frac{1}{\\cos^2\\theta} - \\frac{\\sin^2\\theta}{\\cos\\theta}", "\\frac{1 - \\sin^2\\theta}{\\cos\\theta}", "1"], 2,
    "Step 2 writes \\(\\tan^2\\theta\\) as \\(\\frac{\\sin^2\\theta}{\\cos\\theta}\\); the denominator must be \\(\\cos^2\\theta\\)."); },
  function () { return u6proofChain("\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}",
    ["\\frac{2\\tan\\theta}{1 + \\tan^2\\theta}", "\\frac{2\\frac{\\sin\\theta}{\\cos\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{2\\sin\\theta\\cos\\theta}{1 + \\sin^2\\theta}", "\\frac{2\\sin\\theta\\cos\\theta}{1}", "\\sin 2\\theta"], 2,
    "Step 2 multiplies the numerator and denominator by \\(\\cos^2\\theta\\); the denominator becomes \\(\\cos^2\\theta + \\sin^2\\theta\\), not \\(1 + \\sin^2\\theta\\)."); },
  function () { return u6proofChain("\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta} = \\cot\\theta",
    ["\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\cos^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\cos^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\cos\\theta}{2\\sin\\theta}", "\\cot\\theta"], 2,
    "Step 2 cancels the factor 2 in the numerator only; the factor must be cancelled from the numerator and the denominator at the same time."); },
  function () { return u6proofChain("\\csc\\theta - \\sin\\theta = \\cos\\theta\\cot\\theta",
    ["\\csc\\theta - \\sin\\theta", "\\frac{1}{\\sin\\theta} - \\sin\\theta", "\\frac{1 - \\sin^2\\theta}{\\sin\\theta}", "\\frac{1 - \\sin\\theta}{\\sin\\theta}", "\\cos\\theta\\cot\\theta"], 3,
    "Step 3 replaces \\(1 - \\sin^2\\theta\\) with \\(1 - \\sin\\theta\\); the Pythagorean identity gives \\(\\cos^2\\theta\\), keeping the square."); },
  function () { return u6proofChain("\\frac{\\cos\\theta}{1 + \\sin\\theta} = \\frac{1 - \\sin\\theta}{\\cos\\theta}",
    ["\\frac{\\cos\\theta}{1 + \\sin\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{1 - \\sin^2\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{\\cos\\theta}", "1 - \\sin\\theta", "\\frac{1 - \\sin\\theta}{\\cos\\theta}"], 2,
    "Step 2 replaces \\(1 - \\sin^2\\theta\\) with \\(\\cos\\theta\\); the correct replacement is \\(\\cos^2\\theta\\)."); },
  function () { return u6proofChain("\\cos 2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}",
    ["\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}", "\\frac{1 - \\frac{\\sin^2\\theta}{\\cos^2\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{\\cos^2\\theta + \\sin^2\\theta}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{2\\cos^2\\theta}", "\\cos 2\\theta"], 3,
    "Step 3 replaces \\(\\cos^2\\theta + \\sin^2\\theta\\) with \\(2\\cos^2\\theta\\); the Pythagorean sum equals 1, which is what makes the proof work."); },
  function () { return u6proofChain("(\\sin\\theta + \\cos\\theta)^2 = 1 + \\sin 2\\theta",
    ["(\\sin\\theta + \\cos\\theta)^2", "\\sin^2\\theta + \\cos^2\\theta", "1", "1 + 2\\sin\\theta\\cos\\theta", "1 + \\sin 2\\theta"], 1,
    "Step 1 expands the square incorrectly: the expansion of \\((\\sin\\theta + \\cos\\theta)^2\\) includes the cross term \\(2\\sin\\theta\\cos\\theta\\), which was omitted."); }
]));

// LEVEL AUDIT 2026-11-30: re-judged as delivered; holds at Level 3 (judgement test, production form: state the first invalid step, explain why it fails, and supply a valid proof). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-proof-invalid-step-cr=judgement test
E("u6-proof-invalid-step-cr", 6, ["7.43"], 3, "var", varset([
  function () { return u6proofChainCR("\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta} = \\tan\\theta",
    ["\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{2\\sin^2\\theta}{\\sin\\theta\\cos\\theta}", "\\frac{2\\sin\\theta}{\\cos\\theta}", "\\tan\\theta"], 2,
    "Step 2 removes the factor 2 from the denominator only; a factor must be cancelled from the numerator and the denominator at the same time.",
    "Use the double-angle identities \\(1 - \\cos 2\\theta = 2\\sin^2\\theta\\) and \\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\), then cancel the common factor \\(2\\sin\\theta\\):",
    ["\\frac{1 - \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\sin^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\sin\\theta}{\\cos\\theta}", "\\tan\\theta"]); },
  function () { return u6proofChainCR("\\sec\\theta - \\cos\\theta = \\sin\\theta\\tan\\theta",
    ["\\sec\\theta - \\cos\\theta", "\\frac{1}{\\cos\\theta} - \\cos\\theta", "\\frac{1 - \\cos^2\\theta}{\\cos\\theta}", "\\frac{1 - \\cos\\theta}{\\cos\\theta}", "\\sin\\theta\\tan\\theta"], 3,
    "Step 3 replaces \\(1 - \\cos^2\\theta\\) with \\(1 - \\cos\\theta\\); the Pythagorean identity gives \\(\\sin^2\\theta\\), with the square kept.",
    "Write the secant in terms of cosine, combine over a common denominator, and apply the Pythagorean identity:",
    ["\\sec\\theta - \\cos\\theta", "\\frac{1}{\\cos\\theta} - \\cos\\theta", "\\frac{1 - \\cos^2\\theta}{\\cos\\theta}", "\\frac{\\sin^2\\theta}{\\cos\\theta}", "\\sin\\theta\\tan\\theta"]); },
  function () { return u6proofChainCR("(\\sin\\theta - \\cos\\theta)^2 = 1 - \\sin 2\\theta",
    ["(\\sin\\theta - \\cos\\theta)^2", "\\sin^2\\theta + \\cos^2\\theta - 2\\sin\\theta\\cos\\theta", "1 - 2\\sin\\theta\\cos\\theta", "1 - \\sin\\theta\\cos\\theta", "1 - \\sin 2\\theta"], 3,
    "Step 3 drops the factor 2 from \\(2\\sin\\theta\\cos\\theta\\) without changing anything else; that factor is exactly what turns the term into \\(\\sin 2\\theta\\).",
    "Expand the square in full, then use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) and \\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\):",
    ["(\\sin\\theta - \\cos\\theta)^2", "\\sin^2\\theta - 2\\sin\\theta\\cos\\theta + \\cos^2\\theta", "1 - 2\\sin\\theta\\cos\\theta", "1 - \\sin 2\\theta"]); },
  function () { return u6proofChainCR("\\frac{\\sin\\theta}{1 + \\cos\\theta} = \\frac{1 - \\cos\\theta}{\\sin\\theta}",
    ["\\frac{\\sin\\theta}{1 + \\cos\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos^2\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos\\theta}", "\\sin\\theta", "\\frac{1 - \\cos\\theta}{\\sin\\theta}"], 2,
    "Step 2 replaces \\(1 - \\cos^2\\theta\\) with \\(1 - \\cos\\theta\\); the denominator should become \\(\\sin^2\\theta\\).",
    "Multiply the numerator and the denominator by \\(1 - \\cos\\theta\\), then use \\(1 - \\cos^2\\theta = \\sin^2\\theta\\):",
    ["\\frac{\\sin\\theta}{1 + \\cos\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{1 - \\cos^2\\theta}", "\\frac{\\sin\\theta(1 - \\cos\\theta)}{\\sin^2\\theta}", "\\frac{1 - \\cos\\theta}{\\sin\\theta}"]); },
  function () { return u6proofChainCR("\\tan\\theta + \\cot\\theta = \\sec\\theta\\csc\\theta",
    ["\\tan\\theta + \\cot\\theta", "\\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}", "\\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}", "\\frac{\\sin\\theta + \\cos\\theta}{\\sin\\theta\\cos\\theta}", "\\sec\\theta\\csc\\theta"], 3,
    "Step 3 changes \\(\\sin^2\\theta + \\cos^2\\theta\\) into \\(\\sin\\theta + \\cos\\theta\\); the terms of a sum cannot be square-rooted individually, and the sum equals 1.",
    "Write both ratios in terms of sine and cosine, combine over a common denominator, and apply the Pythagorean identity:",
    ["\\tan\\theta + \\cot\\theta", "\\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}", "\\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta}", "\\frac{1}{\\sin\\theta\\cos\\theta}", "\\sec\\theta\\csc\\theta"]); },
  function () { return u6proofChainCR("\\sec^2\\theta - \\tan^2\\theta = 1",
    ["\\sec^2\\theta - \\tan^2\\theta", "\\frac{1}{\\cos^2\\theta} - \\tan^2\\theta", "\\frac{1}{\\cos^2\\theta} - \\frac{\\sin^2\\theta}{\\cos\\theta}", "\\frac{1 - \\sin^2\\theta}{\\cos\\theta}", "1"], 2,
    "Step 2 writes \\(\\tan^2\\theta\\) as \\(\\frac{\\sin^2\\theta}{\\cos\\theta}\\); the denominator must be \\(\\cos^2\\theta\\).",
    "Write both terms over the common denominator \\(\\cos^2\\theta\\) and apply the Pythagorean identity:",
    ["\\sec^2\\theta - \\tan^2\\theta", "\\frac{1}{\\cos^2\\theta} - \\frac{\\sin^2\\theta}{\\cos^2\\theta}", "\\frac{1 - \\sin^2\\theta}{\\cos^2\\theta}", "\\frac{\\cos^2\\theta}{\\cos^2\\theta}", "1"]); },
  function () { return u6proofChainCR("\\sin 2\\theta = \\frac{2\\tan\\theta}{1 + \\tan^2\\theta}",
    ["\\frac{2\\tan\\theta}{1 + \\tan^2\\theta}", "\\frac{2\\frac{\\sin\\theta}{\\cos\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{2\\sin\\theta\\cos\\theta}{1 + \\sin^2\\theta}", "\\frac{2\\sin\\theta\\cos\\theta}{1}", "\\sin 2\\theta"], 2,
    "Step 2 multiplies the numerator and denominator by \\(\\cos^2\\theta\\); the denominator becomes \\(\\cos^2\\theta + \\sin^2\\theta\\), not \\(1 + \\sin^2\\theta\\).",
    "Work with the right side. Write the tangent in terms of sine and cosine; the denominator simplifies with the Pythagorean identity:",
    ["\\frac{2\\tan\\theta}{1 + \\tan^2\\theta}", "\\frac{2\\frac{\\sin\\theta}{\\cos\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{2\\frac{\\sin\\theta}{\\cos\\theta}}{\\frac{1}{\\cos^2\\theta}}", "2\\sin\\theta\\cos\\theta", "\\sin 2\\theta"]); },
  function () { return u6proofChainCR("\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta} = \\cot\\theta",
    ["\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\cos^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\cos^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\cos\\theta}{2\\sin\\theta}", "\\cot\\theta"], 2,
    "Step 2 cancels the factor 2 in the numerator only; the factor must be cancelled from the numerator and the denominator at the same time.",
    "Use the double-angle identities \\(1 + \\cos 2\\theta = 2\\cos^2\\theta\\) and \\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\), then cancel the common factor \\(2\\cos\\theta\\):",
    ["\\frac{1 + \\cos 2\\theta}{\\sin 2\\theta}", "\\frac{2\\cos^2\\theta}{2\\sin\\theta\\cos\\theta}", "\\frac{\\cos\\theta}{\\sin\\theta}", "\\cot\\theta"]); },
  function () { return u6proofChainCR("\\csc\\theta - \\sin\\theta = \\cos\\theta\\cot\\theta",
    ["\\csc\\theta - \\sin\\theta", "\\frac{1}{\\sin\\theta} - \\sin\\theta", "\\frac{1 - \\sin^2\\theta}{\\sin\\theta}", "\\frac{1 - \\sin\\theta}{\\sin\\theta}", "\\cos\\theta\\cot\\theta"], 3,
    "Step 3 replaces \\(1 - \\sin^2\\theta\\) with \\(1 - \\sin\\theta\\); the Pythagorean identity gives \\(\\cos^2\\theta\\), keeping the square.",
    "Write the cosecant in terms of sine, combine over a common denominator, and apply the Pythagorean identity:",
    ["\\csc\\theta - \\sin\\theta", "\\frac{1}{\\sin\\theta} - \\sin\\theta", "\\frac{1 - \\sin^2\\theta}{\\sin\\theta}", "\\frac{\\cos^2\\theta}{\\sin\\theta}", "\\cos\\theta\\cot\\theta"]); },
  function () { return u6proofChainCR("\\frac{\\cos\\theta}{1 + \\sin\\theta} = \\frac{1 - \\sin\\theta}{\\cos\\theta}",
    ["\\frac{\\cos\\theta}{1 + \\sin\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{1 - \\sin^2\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{\\cos\\theta}", "1 - \\sin\\theta", "\\frac{1 - \\sin\\theta}{\\cos\\theta}"], 2,
    "Step 2 replaces \\(1 - \\sin^2\\theta\\) with \\(\\cos\\theta\\); the correct replacement is \\(\\cos^2\\theta\\).",
    "Multiply the numerator and the denominator by \\(1 - \\sin\\theta\\), then use \\(1 - \\sin^2\\theta = \\cos^2\\theta\\):",
    ["\\frac{\\cos\\theta}{1 + \\sin\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{1 - \\sin^2\\theta}", "\\frac{\\cos\\theta(1 - \\sin\\theta)}{\\cos^2\\theta}", "\\frac{1 - \\sin\\theta}{\\cos\\theta}"]); },
  function () { return u6proofChainCR("\\cos 2\\theta = \\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}",
    ["\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}", "\\frac{1 - \\frac{\\sin^2\\theta}{\\cos^2\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{\\cos^2\\theta + \\sin^2\\theta}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{2\\cos^2\\theta}", "\\cos 2\\theta"], 3,
    "Step 3 replaces \\(\\cos^2\\theta + \\sin^2\\theta\\) with \\(2\\cos^2\\theta\\); the Pythagorean sum equals 1, which is what makes the proof work.",
    "Work with the right side. Write the tangent in terms of sine and cosine and multiply the numerator and the denominator by \\(\\cos^2\\theta\\); the Pythagorean sum in the denominator equals 1:",
    ["\\frac{1 - \\tan^2\\theta}{1 + \\tan^2\\theta}", "\\frac{1 - \\frac{\\sin^2\\theta}{\\cos^2\\theta}}{1 + \\frac{\\sin^2\\theta}{\\cos^2\\theta}}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{\\cos^2\\theta + \\sin^2\\theta}", "\\frac{\\cos^2\\theta - \\sin^2\\theta}{1}", "\\cos 2\\theta"]); },
  function () { return u6proofChainCR("(\\sin\\theta + \\cos\\theta)^2 = 1 + \\sin 2\\theta",
    ["(\\sin\\theta + \\cos\\theta)^2", "\\sin^2\\theta + \\cos^2\\theta", "1", "1 + 2\\sin\\theta\\cos\\theta", "1 + \\sin 2\\theta"], 1,
    "Step 1 expands the square incorrectly: the expansion of \\((\\sin\\theta + \\cos\\theta)^2\\) includes the cross term \\(2\\sin\\theta\\cos\\theta\\), which was omitted.",
    "Expand the square in full, cross term included, then use \\(\\sin^2\\theta + \\cos^2\\theta = 1\\) and \\(\\sin 2\\theta = 2\\sin\\theta\\cos\\theta\\):",
    ["(\\sin\\theta + \\cos\\theta)^2", "\\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta", "1 + 2\\sin\\theta\\cos\\theta", "1 + \\sin 2\\theta"]); }
]));

/* ---- 7.46: why a numerical check cannot prove an identity ---- */
// LEVEL AUDIT 2026-11-30: retagged 3 to 2 (7.46 names this explanation itself; as delivered in MC form the key is the taught explanation stated verbatim in every deal, selectable by eliminating three defective alternatives). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-why-insufficient=indicator-named explanation (7.46)
E("u6-why-insufficient", 6, ["7.46"], 2, "gen", function () {
  var v = pick(["\\theta", "\\theta", "x"]);
  var rad = Math.random() < 0.5;
  var REL = pick([
    { d: "\\sin V + \\cos V = 1", lhs: function (d) { return u6val("sin", d) + u6val("cos", d); }, rhs: function () { return 1; } },
    { d: "\\sin 2V = 2\\sin V", lhs: function (d) { return u6val("sin", 2 * d); }, rhs: function (d) { return 2 * u6val("sin", d); } },
    { d: "\\tan V = \\sin V", lhs: function (d) { return u6val("tan", d); }, rhs: function (d) { return u6val("sin", d); } },
    { d: "\\cos^2 V = \\cos V", lhs: function (d) { var c = u6val("cos", d); return c * c; }, rhs: function (d) { return u6val("cos", d); } },
    { d: "\\sin V = \\cos V", lhs: function (d) { return u6val("sin", d); }, rhs: function (d) { return u6val("cos", d); } },
    { d: "\\sin^2 V + \\cos V = 1", lhs: function (d) { var s = u6val("sin", d); return s * s + u6val("cos", d); }, rhs: function () { return 1; } },
    { d: "\\tan^2 V + 1 = \\sec V", lhs: function (d) { var t = u6val("tan", d); return t * t + 1; }, rhs: function (d) { return u6val("sec", d); } }
  ]);
  var rel = REL.d.replace(/V/g, v);
  function eqAt(d) { var l = REL.lhs(d), r = REL.rhs(d); return isFinite(l) && isFinite(r) && Math.abs(l - r) < 1e-6; }
  function diffAt(d) { var l = REL.lhs(d), r = REL.rhs(d); return isFinite(l) && isFinite(r) && Math.abs(l - r) > 0.05; }
  var tested = pick(u6DEGS.filter(eqAt));
  var counter = u6DEGS.filter(diffAt)[0];
  var atT = "\\(" + v + " = " + u6angM(tested, rad) + "\\)";
  var atC = "\\(" + v + " = " + u6angM(counter, rad) + "\\)";
  var key = "Agreement at one value shows only that the value satisfies the relation; an identity must hold for every permissible value, and the two sides differ at " + atC;
  return mcq("A student substitutes " + atT + " into both sides of the relation \\(" + rel + "\\) and finds the two sides equal. The student concludes that the relation is an identity. Explain why the conclusion is not justified.",
    key,
    ["The argument fails because " + atT + " is a non-permissible value for the relation, so the check says nothing about the relation or any of its values at all",
      "Numerical checks can never provide any useful evidence about whether a relation is an identity, no matter how many values are tested, or how the values are chosen",
      "The substitution must be wrong: at " + atT + " the two sides are not actually equal, so the student's arithmetic should be checked again from the start"],
    "A numerical check can support a claim or refute it, but equality at one value, or even at several values, never proves equality at every permissible value; that requires a proof. Here the sides differ at " + atC + ", so the relation is not an identity at all. The explanation is: <b>" + key + "</b>.",
    { tested: tested, counter: counter });
});

/* ---------- Unit-test pool fix, Nov 9, 2026: two Level 3 CR entries (3 and 2 marks). The unit had a single Level 3 CR entry, so only one Level 3 pick path existed. ---------- */
// LEVELBASIS: u6-lost-solutions-cr=recognition test
E("u6-lost-solutions-cr",6,["7.37"],2,"var",varset([
  function(){
    return mcq("A student solves \\(\\sin x \\cos x = \\cos x\\) for \\(0 \\leq x < 2\\pi\\) by dividing both sides by \\(\\cos x\\), obtaining \\(\\sin x = 1\\) and the single solution \\(x = \\frac{\\pi}{2}\\). Dividing by an expression that can equal zero loses solutions. What is the <b>complete</b> solution?",
      "\\(\\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\}\\)",
      ["\\(\\{\\frac{\\pi}{2}\\}\\)",
       "\\(\\{\\frac{3\\pi}{2}\\}\\)",
       "\\(\\{\\frac{\\pi}{2}, \\pi, \\frac{3\\pi}{2}\\}\\)"],
      "Move every term to one side and factor instead of dividing: \\(\\cos x (\\sin x - 1) = 0\\). Then \\(\\cos x = 0\\) gives \\(x = \\frac{\\pi}{2}\\) or \\(\\frac{3\\pi}{2}\\), and \\(\\sin x = 1\\) gives \\(x = \\frac{\\pi}{2}\\). The complete solution is \\(\\{\\frac{\\pi}{2}, \\frac{3\\pi}{2}\\}\\). The solution \\(\\frac{3\\pi}{2}\\), where \\(\\cos x = 0\\), is the one the division discarded.",
      {sc:"sincos"});
  },
  function(){
    return mcq("A student solves \\(\\sin^2 x = \\sin x\\) for \\(0 \\leq x < 2\\pi\\) by dividing both sides by \\(\\sin x\\), obtaining \\(\\sin x = 1\\) and the single solution \\(x = \\frac{\\pi}{2}\\). Dividing by an expression that can equal zero loses solutions. What is the <b>complete</b> solution?",
      "\\(\\{0, \\frac{\\pi}{2}, \\pi\\}\\)",
      ["\\(\\{\\frac{\\pi}{2}\\}\\)",
       "\\(\\{\\frac{\\pi}{2}, \\pi\\}\\)",
       "\\(\\{0, \\frac{\\pi}{2}\\}\\)"],
      "Move every term to one side and factor instead of dividing: \\(\\sin x (\\sin x - 1) = 0\\). Then \\(\\sin x = 0\\) gives \\(x = 0\\) or \\(\\pi\\), and \\(\\sin x = 1\\) gives \\(x = \\frac{\\pi}{2}\\). The complete solution is \\(\\{0, \\frac{\\pi}{2}, \\pi\\}\\). The solutions where \\(\\sin x = 0\\) are the ones the division discarded.",
      {sc:"sinsq"});
  },
  function(){
    return mcq("A student solves \\(\\tan^2 x = \\tan x\\) for \\(0 \\leq x < 2\\pi\\) by dividing both sides by \\(\\tan x\\), obtaining \\(\\tan x = 1\\) and the solutions \\(x = \\frac{\\pi}{4}\\) and \\(x = \\frac{5\\pi}{4}\\). Dividing by an expression that can equal zero loses solutions. What is the <b>complete</b> solution?",
      "\\(\\{0, \\frac{\\pi}{4}, \\pi, \\frac{5\\pi}{4}\\}\\)",
      ["\\(\\{\\frac{\\pi}{4}, \\frac{5\\pi}{4}\\}\\)",
       "\\(\\{0, \\frac{\\pi}{4}, \\pi\\}\\)",
       "\\(\\{\\frac{\\pi}{4}, \\pi, \\frac{5\\pi}{4}\\}\\)"],
      "Move every term to one side and factor instead of dividing: \\(\\tan x (\\tan x - 1) = 0\\). Then \\(\\tan x = 0\\) gives \\(x = 0\\) or \\(\\pi\\), and \\(\\tan x = 1\\) gives \\(x = \\frac{\\pi}{4}\\) or \\(\\frac{5\\pi}{4}\\). The complete solution is \\(\\{0, \\frac{\\pi}{4}, \\pi, \\frac{5\\pi}{4}\\}\\). The solutions where \\(\\tan x = 0\\) are the ones the division discarded.",
      {sc:"tansq"});
  }
]));
// LEVEL AUDIT 2026-11-30: retagged 3 to 2, Mixed (the written form, producing a counterexample, holds; the MC form recognizes the principle named by 7.46, the key being the only non-fallacious option). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-coincidence-check-cr=recognition test in MC form; counterexample production in written form
E("u6-coincidence-check-cr",6,["7.42","7.46"],2,"var",varset([
  function(){
    return mcq("To check the claim \\(\\sin 2x = 2\\sin x\\), a student substitutes \\(x = 0\\) and finds that both sides equal 0. What is the correct conclusion?",
      "The claim is false: at \\(x = \\frac{\\pi}{2}\\) the left side is 0 and the right side is 2",
      ["The claim is proven, because the two sides are equal at \\(x = 0\\)",
       "The claim is true for every \\(x\\), because it holds at \\(x = 0\\)",
       "The claim fails at \\(x = 0\\), where the two sides are different"],
      "One value where the sides agree never proves an identity; the claim must hold for every value. A single value where the sides differ disproves it: at \\(x = \\frac{\\pi}{2}\\), \\(\\sin 2x = \\sin \\pi = 0\\) while \\(2\\sin x = 2\\). So the claim is false, and the matching value at \\(x = 0\\) was a coincidence.",
      {sc:"sin2x"});
  },
  function(){
    return mcq("To check the claim \\(\\tan 2x = 2\\tan x\\), a student substitutes \\(x = 0\\) and finds that both sides equal 0. What is the correct conclusion?",
      "The claim is false: at \\(x = \\frac{\\pi}{6}\\) the left side is \\(\\sqrt{3}\\) and the right side is \\(\\frac{2\\sqrt{3}}{3}\\)",
      ["The claim is proven, because the two sides are equal at \\(x = 0\\)",
       "The claim is true for every \\(x\\), because it holds at \\(x = 0\\)",
       "The claim fails at \\(x = 0\\), where the two sides are different"],
      "One value where the sides agree never proves an identity; the claim must hold for every value. A single value where the sides differ disproves it: at \\(x = \\frac{\\pi}{6}\\), \\(\\tan 2x = \\tan \\frac{\\pi}{3} = \\sqrt{3}\\) while \\(2\\tan x = 2\\tan \\frac{\\pi}{6} = \\frac{2\\sqrt{3}}{3}\\). So the claim is false, and the matching value at \\(x = 0\\) was a coincidence.",
      {sc:"tan2x"});
  },
  function(){
    return mcq("To check the claim \\(\\sqrt{\\sin^2 x} = \\sin x\\), a student substitutes \\(x = \\frac{\\pi}{4}\\) and finds that both sides equal \\(\\frac{\\sqrt{2}}{2}\\). What is the correct conclusion?",
      "The claim is false: at \\(x = \\frac{5\\pi}{4}\\) the left side is \\(\\frac{\\sqrt{2}}{2}\\) and the right side is \\(-\\frac{\\sqrt{2}}{2}\\)",
      ["The claim is proven, because the two sides are equal at \\(x = \\frac{\\pi}{4}\\)",
       "The claim is true for every \\(x\\), because it holds at \\(x = \\frac{\\pi}{4}\\)",
       "The claim fails at \\(x = \\frac{\\pi}{4}\\), where the two sides are different"],
      "One value where the sides agree never proves an identity; the claim must hold for every value. A single value where the sides differ disproves it: at \\(x = \\frac{5\\pi}{4}\\), \\(\\sqrt{\\sin^2 x} = \\frac{\\sqrt{2}}{2}\\) (a square root is never negative) while \\(\\sin x = -\\frac{\\sqrt{2}}{2}\\). So the claim is false, and the matching value at \\(x = \\frac{\\pi}{4}\\) was a coincidence.",
      {sc:"sqrt-sin"});
  }
]));

/* ================= Full proofs (7.43), added Nov 13, 2026 =================
   Build step 1 of the Pure Math scan build order: complete identity
   proofs as constructed response. Every identity is TRUE BY
   CONSTRUCTION. Each family starts from its target (the right side)
   and grows the left side by reversible moves: a Pythagorean
   substitution run backwards, a fraction split into a difference, a
   conjugate pair multiplied out, a difference of squares waiting to
   be factored. The model proof walks the recorded growth path in
   reverse, so the solution's steps are generated from the same parts
   that built the two sides and cannot drift from the draw.
   u6-proof-direct takes the routine route (write everything in sine
   and cosine, combine, apply the Pythagorean identity), so it sits at
   Level 2 beside u6-solve-identity-sub; u6-proof-strategy needs one
   chosen strategic move (multiply by a conjugate, factor a difference
   of squares, split one term into two), so it sits at Level 3 beside
   the unit's other non-routine proof work, u6-proof-invalid-step.
   Both carry 3 marks, the unit's proof weight. The typed check is the
   proof's final line in plain text; the proof itself is the response,
   marked against the model proof in the solution. */

function u6pfArgs() {
  var v = pick(["\\theta", "\\theta", "x"]);
  var dbl = Math.random() < 0.35;
  return { v: v, dbl: dbl, A: dbl ? "2" + v : v, aw: v === "x" ? (dbl ? "2x" : "x") : (dbl ? "2theta" : "theta") };
}

function u6pfAnswers(forms, aw) { /* plain-text spellings of a form: spaced, compact, angle in brackets, fraction bracketed */
  var seen = {}, out = [];
  function add(s) { if (s && !seen[s]) { seen[s] = 1; out.push(s); } }
  forms.forEach(function (f) {
    add(f);
    add(f.replace(/ /g, ""));
    add(f.split(aw).join("(" + aw + ")"));
    add(f.split(aw).join("(" + aw + ")").replace(/ /g, ""));
    if (f.charAt(0) !== "(" && f.indexOf(" / ") >= 0) {
      var p = f.split(" / ");
      if (p.length === 2) { add("(" + p[0] + ") / (" + p[1] + ")"); add("(" + p[0] + ")/(" + p[1] + ")"); }
    }
    if (aw.length > 1 && aw.charAt(0) === "2" && aw.charAt(1) !== " ") {
      add(f.split(aw).join("2 " + aw.slice(1)));
      add(f.split(aw).join("(2 " + aw.slice(1) + ")"));
    }
  });
  return out;
}

function u6pfQ(fam, sig, forms, lead, restr, v, plainForms, aw) {
  var lhs = forms[0], rhs = forms[forms.length - 1];
  var chain = lhs + forms.slice(1).map(function (f) { return " &= " + f; }).join(" \\\\ ");
  var sol = lead + " \\[ \\begin{aligned} " + chain + " \\end{aligned} \\] ";
  sol += restr
    ? "The identity holds for every permissible value of \\(" + v + "\\), that is, wherever \\(" + restr + "\\); values where either side is undefined are excluded. "
    : "Both sides are defined for every value of \\(" + v + "\\), so the identity holds for all \\(" + v + "\\). ";
  sol += "The last line is the right side, so the proof is complete. The final line of the proof is <b>\\(" + rhs + "\\)</b>.";
  sig.fam = fam; sig.lhs = lhs; sig.rhs = rhs;
  return textq("Prove the identity \\(" + lhs + " = " + rhs + "\\), working with the left side only. Give the final line of your proof as plain text (for example, 3 sin x tan x).",
    u6pfAnswers(plainForms, aw), sol, sig);
}

/* Direct family 1: k sec A - k cos A = k sin A tan A (and the sin/cos swap).
   Grown from the target k G^2 / F by splitting the fraction and then
   replacing G^2 with 1 - F^2 run backwards. */
function u6pfD1() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var F = swap ? "\\sin" : "\\cos", G = swap ? "\\cos" : "\\sin";
  var rec = swap ? "\\csc" : "\\sec", quo = swap ? "\\cot" : "\\tan";
  var Ft = F + " " + A, Gt = G + " " + A, F2 = F + "^2 " + A, G2 = G + "^2 " + A;
  var lhs = kp + rec + " " + A + " - " + kp + Ft;
  var rhs = kp + Gt + " " + quo + " " + A;
  var forms = [lhs,
    "\\frac{" + k + "}{" + Ft + "} - " + kp + Ft,
    "\\frac{" + k + " - " + kp + F2 + "}{" + Ft + "}",
    "\\frac{" + kp + G2 + "}{" + Ft + "}",
    rhs];
  var lead = "Work with the left side only. Write the " + (swap ? "cosecant" : "secant") + " in terms of " + (swap ? "sine" : "cosine") + ", combine over a common denominator, and apply the Pythagorean identity:";
  var plain = [kps + (swap ? "cos " : "sin ") + g.aw + " " + (swap ? "cot " : "tan ") + g.aw,
    kps + (swap ? "cot " : "tan ") + g.aw + " " + (swap ? "cos " : "sin ") + g.aw,
    kps + (swap ? "cos^2 " : "sin^2 ") + g.aw + " / " + (swap ? "sin " : "cos ") + g.aw];
  return u6pfQ("D1", { swap: swap, k: k, dbl: g.dbl }, forms, lead, F + " " + A + " \\ne 0", v, plain, g.aw);
}

/* Direct family 2: k csc A - k cos A cot A = k sin A (and the swap).
   Grown from the target by writing it as k F^2 / F and splitting. */
function u6pfD2() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var F = swap ? "\\cos" : "\\sin", G = swap ? "\\sin" : "\\cos";
  var rec = swap ? "\\sec" : "\\csc", quo = swap ? "\\tan" : "\\cot";
  var Ft = F + " " + A, Gt = G + " " + A, F2 = F + "^2 " + A, G2 = G + "^2 " + A;
  var lhs = kp + rec + " " + A + " - " + kp + Gt + " " + quo + " " + A;
  var rhs = kp + Ft;
  var forms = [lhs,
    "\\frac{" + k + "}{" + Ft + "} - \\frac{" + kp + G2 + "}{" + Ft + "}",
    "\\frac{" + k + " - " + kp + G2 + "}{" + Ft + "}",
    "\\frac{" + kp + F2 + "}{" + Ft + "}",
    rhs];
  var lead = "Work with the left side only. Write every ratio in terms of sine and cosine, combine the terms over a common denominator, and apply the Pythagorean identity:";
  var plain = [kps + (swap ? "cos " : "sin ") + g.aw,
    kps + (swap ? "cos^2 " : "sin^2 ") + g.aw + " / " + (swap ? "cos " : "sin ") + g.aw];
  return u6pfQ("D2", { swap: swap, k: k, dbl: g.dbl }, forms, lead, F + " " + A + " \\ne 0", v, plain, g.aw);
}

/* Direct family 3: k(1 - cos^2 A) / (sin A cos A) = k tan A (and the swap).
   Grown from k sin A / cos A by un-cancelling a sine factor and then
   replacing sin^2 A with 1 - cos^2 A run backwards. */
function u6pfD3() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var P = swap ? "\\sin" : "\\cos", Q = swap ? "\\cos" : "\\sin";
  var P2 = P + "^2 " + A, Q2 = Q + "^2 " + A;
  var lhs = "\\frac{" + (k > 1 ? k + "(1 - " + P2 + ")" : "1 - " + P2) + "}{\\sin " + A + " \\cos " + A + "}";
  var rhs = kp + (swap ? "\\cot " : "\\tan ") + A;
  var forms = [lhs,
    "\\frac{" + kp + Q2 + "}{\\sin " + A + " \\cos " + A + "}",
    "\\frac{" + kp + Q + " " + A + "}{" + P + " " + A + "}",
    rhs];
  var lead = "Work with the left side only. Apply the Pythagorean identity to the numerator, \\(1 - " + P2 + " = " + Q2 + "\\), then cancel the common factor:";
  var plain = [kps + (swap ? "cot " : "tan ") + g.aw,
    kps + (swap ? "cos " : "sin ") + g.aw + " / " + (swap ? "sin " : "cos ") + g.aw];
  return u6pfQ("D3", { swap: swap, k: k, dbl: g.dbl }, forms, lead, "\\sin " + A + " \\ne 0 \\text{ and } \\cos " + A + " \\ne 0", v, plain, g.aw);
}

/* Direct family 4: k sin A (1 + tan^2 A) = k tan A sec A (and the swap).
   Grown from the target by merging the two ratios into one fraction
   and replacing sec^2 A with 1 + tan^2 A run backwards. */
function u6pfD4() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var M = swap ? "\\cos" : "\\sin", D = swap ? "\\sin" : "\\cos";
  var quo = swap ? "\\cot" : "\\tan", rec = swap ? "\\csc" : "\\sec";
  var lhs = kp + M + " " + A + "(1 + " + quo + "^2 " + A + ")";
  var rhs = kp + quo + " " + A + " " + rec + " " + A;
  var forms = [lhs,
    kp + M + " " + A + " " + rec + "^2 " + A,
    "\\frac{" + kp + M + " " + A + "}{" + D + "^2 " + A + "}",
    rhs];
  var lead = "Work with the left side only. Use the Pythagorean identity in the form \\(1 + " + quo + "^2 " + A + " = " + rec + "^2 " + A + "\\), then write the result in terms of sine and cosine and split it into two ratios:";
  var plain = [kps + (swap ? "cot " : "tan ") + g.aw + " " + (swap ? "csc " : "sec ") + g.aw,
    kps + (swap ? "csc " : "sec ") + g.aw + " " + (swap ? "cot " : "tan ") + g.aw,
    kps + (swap ? "cos " : "sin ") + g.aw + " / " + (swap ? "sin^2 " : "cos^2 ") + g.aw];
  return u6pfQ("D4", { swap: swap, k: k, dbl: g.dbl }, forms, lead, D + " " + A + " \\ne 0", v, plain, g.aw);
}

/* ---- 7.43: prove an identity by the direct route (CR) ---- */
// LEVELBASIS: u6-proof-direct=taught procedure, multi-step
E("u6-proof-direct", 6, ["7.43"], 2, "var", varset([
  function () { return u6pfD1(); },
  function () { return u6pfD2(); },
  function () { return u6pfD3(); },
  function () { return u6pfD4(); }
]));

/* Strategic family 1: k sin A / (1 + cos A) = k(1 - cos A) / sin A, both
   signs and the sin/cos swap. Grown from the right side by multiplying
   numerator and denominator by the conjugate and cancelling; the proof
   runs the same multiplication on the left side. */
function u6pfSA() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, sgn = Math.random() < 0.5 ? 1 : -1, k = pick([1, 1, 2]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var N = swap ? "\\cos" : "\\sin", D = swap ? "\\sin" : "\\cos";
  var Nt = N + " " + A, Dt = D + " " + A;
  var sg = sgn > 0 ? "+" : "-", op = sgn > 0 ? "-" : "+";
  var lhs = "\\frac{" + kp + Nt + "}{1 " + sg + " " + Dt + "}";
  var rhs = "\\frac{" + (k > 1 ? k + "(1 " + op + " " + Dt + ")" : "1 " + op + " " + Dt) + "}{" + Nt + "}";
  var forms = [lhs,
    "\\frac{" + kp + Nt + "(1 " + op + " " + Dt + ")}{(1 " + sg + " " + Dt + ")(1 " + op + " " + Dt + ")}",
    "\\frac{" + kp + Nt + "(1 " + op + " " + Dt + ")}{" + N + "^2 " + A + "}",
    rhs];
  var lead = "Work with the left side only. Multiply the numerator and denominator by the conjugate of the denominator, \\(1 " + op + " " + Dt + "\\), which turns the denominator into a Pythagorean form:";
  var nName = swap ? "cos " : "sin ", dName = swap ? "sin " : "cos ";
  var numP = k > 1 ? k + "(1 " + op + " " + dName + g.aw + ")" : "1 " + op + " " + dName + g.aw;
  var plain = ["(" + numP + ") / " + nName + g.aw,
    "(" + kps + nName + g.aw + "(1 " + op + " " + dName + g.aw + ")) / " + nName + "^2 " + g.aw];
  return u6pfQ("SA", { swap: swap, sgn: sgn, k: k, dbl: g.dbl }, forms, lead,
    N + " " + A + " \\ne 0 \\text{ and } " + D + " " + A + " \\ne " + (sgn > 0 ? "-1" : "1"), v, plain, g.aw);
}

/* Strategic family 2: (sin^4 A - cos^4 A) / (sin^2 A - cos^2 A) = 1 and
   (sin^4 A - cos^4 A) / (sin^2 A + cos^2 A) = sin^2 A - cos^2 A, with the
   sin/cos swap and a coefficient. Grown by multiplying the target by
   (sin^2 A - cos^2 A) / (sin^2 A - cos^2 A) and expanding the numerator
   as a difference of squares run backwards. */
function u6pfSB() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var swap = Math.random() < 0.5, form = Math.random() < 0.5 ? "one" : "diff", k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var P = swap ? "\\cos" : "\\sin", Q = swap ? "\\sin" : "\\cos";
  var P2 = P + "^2 " + A, Q2 = Q + "^2 " + A, P4 = P + "^4 " + A, Q4 = Q + "^4 " + A;
  var den = form === "one" ? P2 + " - " + Q2 : P2 + " + " + Q2;
  var lhs = kp + "\\frac{" + P4 + " - " + Q4 + "}{" + den + "}";
  var fact = kp + "\\frac{(" + P2 + " - " + Q2 + ")(" + P2 + " + " + Q2 + ")}{" + den + "}";
  var pName = swap ? "cos^2 " : "sin^2 ", qName = swap ? "sin^2 " : "cos^2 ";
  var forms, rhs, restr, plain;
  if (form === "one") {
    rhs = "" + k;
    forms = [lhs, fact, kp + "(" + P2 + " + " + Q2 + ")", rhs];
    restr = P2 + " \\ne " + Q2;
    plain = ["" + k, kps + "(" + pName + g.aw + " + " + qName + g.aw + ")", kps + pName + g.aw + " + " + qName + g.aw];
  } else {
    rhs = kp + "(" + P2 + " - " + Q2 + ")";
    forms = [lhs, fact, rhs];
    restr = null;
    plain = [kps + "(" + pName + g.aw + " - " + qName + g.aw + ")", kps + pName + g.aw + " - " + qName + g.aw];
  }
  var lead = "Work with the left side only. The numerator is a difference of squares in \\(" + P2 + "\\) and \\(" + Q2 + "\\); factor it, then cancel the common factor:";
  return u6pfQ("SB", { swap: swap, form: form, k: k, dbl: g.dbl }, forms, lead, restr, v, plain, g.aw);
}

/* Strategic family 3: k / (sin A cos A) = k tan A + k cot A. Grown from
   the right side by combining over a common denominator; the proof
   splits the numerator k into k sin^2 A + k cos^2 A and splits the
   single fraction into two. */
function u6pfSC() {
  var g = u6pfArgs(), A = g.A, v = g.v;
  var k = pick([1, 1, 2, 3]);
  var kp = k > 1 ? "" + k : "", kps = k > 1 ? k + " " : "";
  var S = "\\sin " + A, C = "\\cos " + A, S2 = "\\sin^2 " + A, C2 = "\\cos^2 " + A;
  var lhs = "\\frac{" + k + "}{" + S + " " + C + "}";
  var rhs = kp + "\\tan " + A + " + " + kp + "\\cot " + A;
  var splitNum = k > 1 ? k + S2 + " + " + k + C2 : S2 + " + " + C2;
  var forms = [lhs,
    "\\frac{" + splitNum + "}{" + S + " " + C + "}",
    "\\frac{" + kp + S2 + "}{" + S + " " + C + "} + \\frac{" + kp + C2 + "}{" + S + " " + C + "}",
    "\\frac{" + kp + S + "}{" + C + "} + \\frac{" + kp + C + "}{" + S + "}",
    rhs];
  var lead = "Work with the left side only. Split the numerator: since \\(" + S2 + " + " + C2 + " = 1\\), the numerator " + k + " can be written as \\(" + splitNum + "\\). Then split the fraction into two parts and cancel in each part:";
  var plain = [kps + "tan " + g.aw + " + " + kps + "cot " + g.aw,
    kps + "cot " + g.aw + " + " + kps + "tan " + g.aw,
    kps + "sin " + g.aw + " / cos " + g.aw + " + " + kps + "cos " + g.aw + " / sin " + g.aw];
  return u6pfQ("SC", { k: k, dbl: g.dbl }, forms, lead, "\\sin " + A + " \\ne 0 \\text{ and } \\cos " + A + " \\ne 0", v, plain, g.aw);
}

/* ---- 7.43: prove an identity with one strategic step (CR) ---- */
// LEVEL AUDIT 2026-11-30: re-judged as delivered; holds at Level 3 (path test: the opening move, rewriting the constant through the Pythagorean identity or multiplying by the conjugate, is not cued and must be found; contrast u6-proof-direct at Level 2, whose routes are forced). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u6-proof-strategy=path test
E("u6-proof-strategy", 6, ["7.43"], 3, "var", varset([
  function () { return u6pfSA(); },
  function () { return u6pfSB(); },
  function () { return u6pfSC(); }
]));

/* ================= Numerical Response form, added Nov 13, 2026 =================
   Build step 6 of the Pure Math scan build order: the diploma
   Numerical Response code-assembly form on this unit's exact-value
   family (7.45), the material of u6-exact-values. u6-nr-matching
   records a four-expression match as a code; u6-nr-exact-code
   records the parts of an exact value in a stated surd form. Both
   are checked with the app's ordinary numeric answer checking
   (tol 0.4, so only the exact code is accepted). Level 2
   throughout, the level of u6-exact-values: the moves are the
   family's own moves, and recording a code adds ordering only, not
   demand (repetition of the same move does not raise a level).
   Selected-response entries: no CR marks. */

var u6NRDEC = { /* decompositions of the sum and difference targets, the same table u6-exact-values uses */
  15: [[45, -1, 30], [60, -1, 45]], 75: [[45, 1, 30], [120, -1, 45], [135, -1, 60]],
  105: [[60, 1, 45], [135, -1, 30], [150, -1, 45]], 165: [[135, 1, 30], [120, 1, 45]]
};
var u6NRTAN = { /* tan of each target as [a, s]: value = a + s * sqrt(3) */
  15: [2, -1], 75: [2, 1], 105: [-2, -1], 165: [-2, 1]
};

/* ---- 7.45: Numerical Response statement matching ----
   Four expressions, labelled A to D, and four exact values,
   labelled 1 to 4; the code records, in the order A, B, C, D, the
   number of the value matching each expression. The hazard set is
   handled by construction: the four values on a draw are always
   distinct, so the matching is unique; the code is therefore a
   permutation of 1, 2, 3, 4, four distinct digits with no leading
   zero possible. Statement values are computed with the unit's
   exact surd arithmetic (the u6sp helpers above). Matching sits in
   Unit 6 rather than Unit 4 because every statement is worked with
   a sum, difference or double-angle identity: the Unit 4 families
   hold single recalled values, which would make a four-way match a
   recall exercise instead of identity work. */
// LEVELBASIS: u6-nr-matching=taught procedure, multi-step
E("u6-nr-matching", 6, ["7.45"], 2, "gen", function () {
  function stmtSC() {
    var T = pick([15, 75, 105, 165]), kind = pick(["sin", "cos"]);
    var dc = pick(u6NRDEC[T]), A = dc[0], sg = dc[1], B = dc[2];
    var rad = Math.random() < 0.4;
    var aD = rad ? u6radS(A) : A + "^\\circ", bD = rad ? u6radS(B) : B + "^\\circ";
    var SA = u6sp.apply(null, u6SC[A].s), CA = u6sp.apply(null, u6SC[A].c);
    var SB = u6sp.apply(null, u6SC[B].s), CB = u6sp.apply(null, u6SC[B].c);
    var sp = kind === "sin" ? u6spAdd(u6spMul(SA, CB), u6spMul(CA, SB), sg)
                            : u6spAdd(u6spMul(CA, CB), u6spMul(SA, SB), -sg);
    return { disp: "\\" + kind + "\\left(" + aD + (sg > 0 ? " + " : " - ") + bD + "\\right)",
      sp: sp, sem: { t: "sc", kind: kind, A: A, sgn: sg, B: B } };
  }
  function stmtTAN() {
    var T = pick([15, 75, 105, 165]);
    var dc = pick(u6NRDEC[T]), A = dc[0], sg = dc[1], B = dc[2];
    var rad = Math.random() < 0.4;
    var aD = rad ? u6radS(A) : A + "^\\circ", bD = rad ? u6radS(B) : B + "^\\circ";
    var tp = u6NRTAN[T];
    return { disp: "\\tan\\left(" + aD + (sg > 0 ? " + " : " - ") + bD + "\\right)",
      sp: { t: { 1: tp[0], 3: tp[1] }, d: 1 }, sem: { t: "tan", A: A, sgn: sg, B: B } };
  }
  function stmtDBL() {
    var T = pick([15, 75, 105, 165]);
    var form = pick(["2sc", "ccss", "1m2s", "2c1", "ss", "cc"]);
    var rad = Math.random() < 0.4;
    var ang = rad ? "\\left(" + u6radS(T) + "\\right)" : T + "^\\circ";
    var sS = (T === 15 || T === 75) ? 1 : -1;  /* sign of sin(2T) */
    var sC = (T === 15 || T === 165) ? 1 : -1; /* sign of cos(2T) */
    var disp, sp;
    if (form === "2sc") { disp = "2\\sin " + ang + " \\cos " + ang; sp = { t: { 1: sS }, d: 2 }; }
    else if (form === "ss") { disp = "\\sin^2 " + ang; sp = { t: { 1: 2, 3: -sC }, d: 4 }; }
    else if (form === "cc") { disp = "\\cos^2 " + ang; sp = { t: { 1: 2, 3: sC }, d: 4 }; }
    else {
      sp = { t: { 3: sC }, d: 2 };
      disp = form === "ccss" ? "\\cos^2 " + ang + " - \\sin^2 " + ang
        : form === "1m2s" ? "1 - 2\\sin^2 " + ang : "2\\cos^2 " + ang + " - 1";
    }
    return { disp: disp, sp: sp, sem: { t: "dbl", form: form, T: T } };
  }
  var makers = [stmtSC, stmtSC, stmtTAN, stmtDBL, stmtDBL];
  var chosen = [], rounds = 0;
  while (chosen.length < 4 && rounds++ < 5) {
    var poolC = [];
    for (var i = 0; i < 60; i++) poolC.push(pick(makers)());
    for (var j = 0; j < poolC.length && chosen.length < 4; j++) {
      var v = u6spVal(poolC[j].sp);
      if (!chosen.some(function (s) { return Math.abs(u6spVal(s.sp) - v) < 1e-9; })) chosen.push(poolC[j]);
    }
  }
  var labelStmt = shuffle([0, 1, 2, 3]); /* labelStmt[L] is the statement index shown at label L + 1 */
  var code = 0, matchTxt = [];
  chosen.forEach(function (s, i) {
    var lab = labelStmt.indexOf(i) + 1;
    code = code * 10 + lab;
    matchTxt.push("ABCD".charAt(i) + " matches value " + lab);
  });
  var prompt = "Each of the expressions A to D is equal to exactly one of the values 1 to 4.<br><br>Expressions:<br>" +
    chosen.map(function (s, i) { return "ABCD".charAt(i) + ". \\(" + s.disp + "\\)"; }).join("<br>") +
    "<br><br>Values:<br>" +
    labelStmt.map(function (si, L) { return (L + 1) + ". \\(" + u6spRender(chosen[si].sp) + "\\)"; }).join("<br>") +
    "<br><br>As a numerical response, record the number of the value that matches expression A, then B, then C, then D, as a single four-digit number.";
  var sol = "Evaluate each expression exactly:<br>" +
    chosen.map(function (s, i) { return "ABCD".charAt(i) + ". \\(" + s.disp + " = " + u6spRender(s.sp) + "\\)"; }).join("<br>") +
    "<br>So " + matchTxt.join(", ") + ". Recorded in the order A, B, C, D, the code is <b>" + code + "</b>.";
  return numq(prompt, code, 0.4, sol,
    { form: "match", stmts: chosen.map(function (s) { return s.sem; }), disps: chosen.map(function (s) { return s.disp; }), labels: labelStmt.slice(), code: code });
});

/* ---- 7.45: Numerical Response code from the parts of an exact value ----
   Two modes, both on the family's exact values. Mode T builds on
   the tangent and cotangent values: a scaled ratio, its square, or
   one plus its square all land in the form a + b sqrt(c) or
   a - b sqrt(c). The stated form carries the sign, as diploma
   items state it, and the code records a, b, c in that order; the
   radicand c is the family's 3 throughout, while a and b carry the
   draw. Mode P adds or subtracts two sine or cosine values of the
   family and scales the result: the pair collapses to a single
   surd a sqrt(b) / c, the stated form of the Unit 4 entry. Hazards
   in both modes: a is a positive single digit (never a leading
   zero), b and c are single digits, and in mode P the fraction is
   in lowest terms with b squarefree, so the stated form is unique. */
// LEVELBASIS: u6-nr-exact-code=taught procedure, multi-step
E("u6-nr-exact-code", 6, ["7.45"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    /* Mode T: tangent and cotangent forms, value = a +/- b sqrt(3) */
    var kind = pick(["tan", "cot"]);
    var T = pick([15, 75]);
    var dc = pick(u6NRDEC[T]), A = dc[0], sg = dc[1], B = dc[2];
    var rad = Math.random() < 0.4;
    var aD = rad ? u6radS(A) : A + "^\\circ", bD = rad ? u6radS(B) : B + "^\\circ";
    var arg = aD + (sg > 0 ? " + " : " - ") + bD;
    var sBase = (kind === "tan") === (T === 75) ? 1 : -1; /* sign of sqrt(3) in the base value 2 + s sqrt(3) */
    var sgnS = sBase > 0 ? " + " : " - ";
    var baseStr = "2" + sgnS + "\\sqrt{3}";
    var tmpl = pick(["k", "k", "sq", "id"]);
    var a, bb, expr, stepTxt;
    if (tmpl === "k") {
      var k = pick([1, 2, 3]);
      a = 2 * k; bb = k;
      expr = (k > 1 ? k : "") + "\\" + kind + "\\left(" + arg + "\\right)";
      stepTxt = k > 1 ? "Multiply by " + k + ": \\(" + k + "\\left(" + baseStr + "\\right) = " + a + sgnS + (bb === 1 ? "" : bb) + "\\sqrt{3}\\). "
                      : "The value is already in the stated form. ";
    } else if (tmpl === "sq") {
      a = 7; bb = 4;
      expr = "\\" + kind + "^2\\left(" + arg + "\\right)";
      stepTxt = "Square the value: \\(\\left(" + baseStr + "\\right)^2 = 4" + sgnS + "4\\sqrt{3} + 3 = " + a + sgnS + bb + "\\sqrt{3}\\). ";
    } else {
      a = 8; bb = 4;
      expr = "1 + \\" + kind + "^2\\left(" + arg + "\\right)";
      stepTxt = "Add 1: \\(1 + \\left(" + baseStr + "\\right)^2 = 1 + 7" + sgnS + "4\\sqrt{3} = " + a + sgnS + bb + "\\sqrt{3}\\). ";
    }
    var idLine;
    if (kind === "tan") {
      var opS = sg > 0 ? " + " : " - ", opF = sg > 0 ? "-" : "+";
      idLine = "\\tan\\left(" + arg + "\\right) &= \\frac{\\tan " + aD + opS + "\\tan " + bD + "}{1 " + opF + " \\tan " + aD + " \\tan " + bD + "} \\\\ &= \\frac{" + u6TANSC[A] + opS + "\\left(" + u6TANSC[B] + "\\right)}{1 " + opF + " \\left(" + u6TANSC[A] + "\\right)\\left(" + u6TANSC[B] + "\\right)} \\\\ &= " + baseStr;
    } else {
      var tanOfT = T === 15 ? "2 - \\sqrt{3}" : "2 + \\sqrt{3}";
      idLine = "\\cot\\left(" + arg + "\\right) &= \\frac{1}{\\tan\\left(" + arg + "\\right)} \\\\ &= \\frac{1}{" + tanOfT + "} \\\\ &= " + baseStr;
    }
    var codeT = 100 * a + 10 * bb + 3;
    return numq("The exact value of \\(" + expr + "\\) can be written in the form \\(a" + sgnS + "b\\sqrt{c}\\), where \\(a\\), \\(b\\) and \\(c\\) are positive integers and \\(c\\) is not divisible by any perfect square greater than 1. As a numerical response, record the values of \\(a\\), \\(b\\) and \\(c\\), in that order, as a single three-digit number.",
      codeT, 0.4,
      "Use the " + (sg > 0 ? "sum" : "difference") + " identity" + (kind === "cot" ? " and the reciprocal relation" : "") + ": \\[ \\begin{aligned} " + idLine + " \\end{aligned} \\] " + stepTxt + "So in the form \\(a" + sgnS + "b\\sqrt{c}\\), \\(a = " + a + "\\), \\(b = " + bb + "\\) and \\(c = 3\\). Recorded in that order, the code is <b>" + codeT + "</b>.",
      { form: "pm", tmpl: tmpl, kind: kind, A: A, sgn: sg, B: B, k: tmpl === "k" ? k : 1, a: a, b: bb, c: 3, sign: sBase });
  }
  /* Mode P: a pair of sine or cosine values collapses to a single surd a sqrt(b) / c */
  var TERMS = [
    { kind: "sin", T: 15, p: 1, q: -1 }, { kind: "cos", T: 15, p: 1, q: 1 },
    { kind: "sin", T: 75, p: 1, q: 1 }, { kind: "cos", T: 75, p: 1, q: -1 },
    { kind: "sin", T: 105, p: 1, q: 1 }, { kind: "sin", T: 165, p: 1, q: -1 }
  ]; /* each value is (p sqrt(6) + q sqrt(2)) / 4 */
  var X = null, Y = null, op = 1, rp = 0, rq = 0, guard2 = 0;
  while (guard2++ < 200 && !X) {
    var xi = ri(0, 5), yi = ri(0, 5);
    if (xi === yi) continue;
    var o = Math.random() < 0.5 ? 1 : -1;
    var tp = TERMS[xi].p + o * TERMS[yi].p, tq = TERMS[xi].q + o * TERMS[yi].q;
    if (!((tp === 2 && tq === 0) || (tp === 0 && tq === 2))) continue;
    X = TERMS[xi]; Y = TERMS[yi]; op = o; rp = tp; rq = tq;
  }
  if (!X) { X = TERMS[1]; Y = TERMS[0]; op = 1; rp = 2; rq = 0; } /* cos 15 + sin 15 = sqrt(6) / 2 */
  var bP = rp === 2 ? 6 : 2;
  var kP = pick([1, 2, 3]);
  var gP = u6gcd(kP, 2), AP = kP / gP, CP = 2 / gP;
  var radP = Math.random() < 0.4;
  function termDisp(tm) {
    var dcp = pick(u6NRDEC[tm.T]);
    var a1 = radP ? u6radS(dcp[0]) : dcp[0] + "^\\circ", b1 = radP ? u6radS(dcp[2]) : dcp[2] + "^\\circ";
    return "\\" + tm.kind + "\\left(" + a1 + (dcp[1] > 0 ? " + " : " - ") + b1 + "\\right)";
  }
  var dispX = termDisp(X), dispY = termDisp(Y);
  var exprP = (kP > 1 ? kP + "\\left(" : "") + dispX + (op > 0 ? " + " : " - ") + dispY + (kP > 1 ? "\\right)" : "");
  var spX = { t: { 6: X.p, 2: X.q }, d: 4 }, spY = { t: { 6: Y.p, 2: Y.q }, d: 4 };
  var sumStr = u6spRender(u6spAdd(spX, spY, op));
  var finStr = CP === 1 ? (AP === 1 ? "\\sqrt{" + bP + "}" : AP + "\\sqrt{" + bP + "}")
    : "\\frac{" + (AP === 1 ? "\\sqrt{" + bP + "}" : AP + "\\sqrt{" + bP + "}") + "}{" + CP + "}";
  var codeP = 100 * AP + 10 * bP + CP;
  return numq("The exact value of \\(" + exprP + "\\) can be written in the form \\(\\frac{a\\sqrt{b}}{c}\\), where \\(a\\), \\(b\\) and \\(c\\) are positive integers, the fraction is in lowest terms, and \\(b\\) is not divisible by any perfect square greater than 1. As a numerical response, record the values of \\(a\\), \\(b\\) and \\(c\\), in that order, as a single three-digit number.",
    codeP, 0.4,
    "Evaluate each term with a sum or difference identity: \\(" + dispX + " = " + u6spRender(spX) + "\\) and \\(" + dispY + " = " + u6spRender(spY) + "\\). Combine them: \\[ " + dispX + (op > 0 ? " + " : " - ") + dispY + " = " + sumStr + " \\] " + (kP > 1 ? "Multiply by " + kP + ": \\(" + kP + " \\cdot " + sumStr + " = " + finStr + "\\). " : "") + "So in the form \\(\\frac{a\\sqrt{b}}{c}\\), \\(a = " + AP + "\\), \\(b = " + bP + "\\) and \\(c = " + CP + "\\). Recorded in that order, the code is <b>" + codeP + "</b>.",
    { form: "abc", terms: [{ kind: X.kind, T: X.T }, { kind: Y.kind, T: Y.T }], op: op, k: kP, a: AP, b: bP, c: CP });
});
