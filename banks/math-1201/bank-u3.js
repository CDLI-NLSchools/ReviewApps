// Math 1201 Unit 3 Factors and Products question bank
// Cut verbatim from the standalone bank source
// (math-1201-review/bank-src.js, lines 1442 to 2188).
// CRMARKS: u3-binomial-expand=2
// CRMARKS: u3-binom-tri-expand=3
// CRMARKS: u3-special-products=2
// CRMARKS: u3-verify-sub=1
// CRMARKS: u3-gcf=2
// CRMARKS: u3-factor-monic=2
// CRMARKS: u3-factor-hard=3
// CRMARKS: u3-factor-product=2
// CRMARKS: u3-factor-gcf-first=2
// CRMARKS: u3-diff-squares=2
// CRMARKS: u3-mult-error=2
// CRMARKS: u3-factor-error=3
// CRMARKS: u3-factorable-k=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-monomial-expand=2
// CRMARKS: u3-mult-factor-rel=2
// CRMARKS: u3-two-digit=2
// CRMARKS: u3-area-model=2
// CRMARKS: u3-strategy=3
// CRMARKS: u3-pk-degree=2
// CRMARKS: u3-pk-parts=2
// CRMARKS: u3-pk-add=2
// CRMARKS: u3-pk-subtract=3
// CRMARKS: u3-pk-addsub-xy=3
// CRMARKS: u3-pk-multiply-monomial=2
// CRMARKS: u3-pk-divide-monomial=2
// Route 2 build, December 2, 2026 (Sketch 4 from the extension
// plan, approved by Jason December 2, 2026).
// CRMARKS: u3-factorable-k-cr=3
// BIMODAL: u3-mult-error=b
// BIMODAL: u3-gcf=b
// BIMODAL: u3-factorable-k=a
// BIMODAL: u3-factor-product=b
// BIMODAL: u3-factor-hard=b
// BIMODAL: u3-factor-gcf-first=b
// BIMODAL: u3-factor-error=b
// BIMODAL: u3-binomial-expand=b
// BIMODAL: u3-binom-tri-expand=b
// Conversion registration, December 16, 2026: u3-special-products and
// u3-factor-monic were converted from typed-number forms under Jason's
// equivalent-expression standing rule; both keep their CR marks in
// stripped written form (class b, like their expansion and factoring
// siblings above).
// BIMODAL: u3-special-products=b
// BIMODAL: u3-factor-monic=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-monomial-expand=b
// BIMODAL: u3-mult-factor-rel=b
// BIMODAL: u3-two-digit=b
// BIMODAL: u3-area-model=b
// BIMODAL: u3-strategy=b
// BIMODAL: u3-pk-degree=a
// BIMODAL: u3-pk-parts=a
// BIMODAL: u3-pk-add=b
// BIMODAL: u3-pk-subtract=b
// BIMODAL: u3-pk-addsub-xy=b
// BIMODAL: u3-pk-multiply-monomial=b
// BIMODAL: u3-pk-divide-monomial=b
// Level 2 depth build, December 3, 2026 (pre-midterm priority
// round): nine new Level 2 entries lifting the fragile Unit 3
// codes 3.1, 3.2, 3.3, 3.5, 3.6, 3.7, 3.8, 3.13 and 3.14 to
// depth 2, each with a Level 2 carrier.
// CRMARKS: u3-two-digit-missing=2
// CRMARKS: u3-area-model-record=2
// CRMARKS: u3-area-model-factors=2
// CRMARKS: u3-verify-verdict=2
// CRMARKS: u3-strategy-coefficient=2
// CRMARKS: u3-mult-error-identify=2
// CRMARKS: u3-factor-expand-check=2
// CRMARKS: u3-factor-error-identify=3
// CRMARKS: u3-diff-squares-gcf=2
// BIMODAL: u3-two-digit-missing=b
// BIMODAL: u3-area-model-record=b
// BIMODAL: u3-area-model-factors=b
// BIMODAL: u3-verify-verdict=b
// BIMODAL: u3-strategy-coefficient=b
// BIMODAL: u3-mult-error-identify=b
// BIMODAL: u3-factor-expand-check=b
// BIMODAL: u3-factor-error-identify=b
// BIMODAL: u3-diff-squares-gcf=b
/* Math 1201 Review, Unit 3 (Factors and Products) bank entries.
   Authored November 2026 from the tranche 1 briefs. All scenarios and
   values are original. Polynomials are rendered by the u3 helpers below:
   terms in descending powers, signs folded in, coefficients small.
   Helper prefix: u3. */

/* ============ u3 algebra and rendering helpers ============ */
function u3GCD(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function u3GCD3(a, b, c) { return u3GCD(u3GCD(a, b), c); }
function u3VarPart(ex, ey) {
  var s = "";
  if (ex > 0) s += "x" + (ex > 1 ? "^" + ex : "");
  if (ey > 0) s += "y" + (ey > 1 ? "^" + ey : "");
  return s;
}
function u3Body(c, ex, ey) {
  var vp = u3VarPart(ex, ey);
  return (vp && Math.abs(c) === 1) ? vp : Math.abs(c) + vp;
}
/* Render a list of terms [coeff, xPow, yPow], combining like terms and
   sorting by descending total degree. */
function u3Str(list) {
  var map = {}, keys = [];
  list.forEach(function (t) {
    if (t[0] === 0) return;
    var k = t[1] * 100 + t[2];
    if (map[k] === undefined) { map[k] = [0, t[1], t[2]]; keys.push(k); }
    map[k][0] += t[0];
  });
  var terms = keys.map(function (k) { return map[k]; }).filter(function (t) { return t[0] !== 0; });
  terms.sort(function (p, q) { var dp = p[1] + p[2], dq = q[1] + q[2]; if (dp !== dq) return dq - dp; return q[1] - p[1]; });
  if (!terms.length) return "0";
  return terms.map(function (t, i) {
    var b = u3Body(t[0], t[1], t[2]);
    if (i === 0) return (t[0] < 0 ? "-" : "") + b;
    return (t[0] < 0 ? " - " : " + ") + b;
  }).join("");
}
/* Render terms in the given order without combining (partial products). */
function u3StrSeq(list) {
  var parts = list.filter(function (t) { return t[0] !== 0; });
  if (!parts.length) return "0";
  return parts.map(function (t, i) {
    var b = u3Body(t[0], t[1], t[2]);
    if (i === 0) return (t[0] < 0 ? "-" : "") + b;
    return (t[0] < 0 ? " - " : " + ") + b;
  }).join("");
}
function u3TermsOf(coeffs, v) {
  return coeffs.map(function (c, i) { var p = coeffs.length - 1 - i; return v === "y" ? [c, 0, p] : [c, p, 0]; });
}
function u3PC(coeffs, v) { return u3Str(u3TermsOf(coeffs, v)); }
function u3Par(coeffs, v) { return "(" + u3PC(coeffs, v) + ")"; }
function u3Mul(P, Q) {
  var out = [];
  P.forEach(function (p) { Q.forEach(function (q) { out.push([p[0] * q[0], p[1] + q[1], p[2] + q[2]]); }); });
  return out;
}
function u3Conv(A, B) {
  var out = [], i;
  for (i = 0; i < A.length + B.length - 1; i++) out.push(0);
  A.forEach(function (a, j) { B.forEach(function (b, k) { out[j + k] += a * b; }); });
  return out;
}
function u3Alg(lines) { return "\\[ \\begin{aligned} " + lines.join(" \\\\ ") + " \\end{aligned} \\]"; }
function u3M(raw) { return "\\(" + raw + "\\)"; }
function u3PerturbCoeffs(coeffs) {
  var out = [], i, c2;
  for (i = 1; i < coeffs.length; i++) {
    if (coeffs[i] !== 0) { c2 = coeffs.slice(); c2[i] = -c2[i]; out.push(c2); }
    c2 = coeffs.slice(); c2[i] += 1; out.push(c2);
    c2 = coeffs.slice(); c2[i] -= 1; out.push(c2);
    c2 = coeffs.slice(); c2[i] += 2; out.push(c2);
    c2 = coeffs.slice(); c2[i] -= 2; out.push(c2);
  }
  c2 = coeffs.slice(); c2[0] += 1; out.push(c2);
  if (coeffs[0] > 1) { c2 = coeffs.slice(); c2[0] -= 1; out.push(c2); }
  if (coeffs.length > 2) { c2 = coeffs.slice(); var t = c2[1]; c2[1] = c2[2]; c2[2] = t; out.push(c2); }
  return out;
}
function u3DistrCoeffs(keyCoeffs, v, count) {
  var key = u3PC(keyCoeffs, v), seen = {}, out = [];
  shuffle(u3PerturbCoeffs(keyCoeffs)).forEach(function (c) {
    var s = u3PC(c, v);
    if (s !== key && !seen[s]) { seen[s] = 1; out.push(u3M(s)); }
  });
  var guard = 0;
  while (out.length < count && guard < 60) {
    guard++;
    var c2 = keyCoeffs.slice(), i = ri(1, keyCoeffs.length - 1);
    c2[i] += pick([-3, -2, -1, 1, 2, 3]);
    var s2 = u3PC(c2, v);
    if (s2 !== key && !seen[s2]) { seen[s2] = 1; out.push(u3M(s2)); }
  }
  return out.slice(0, count);
}
function u3FacRaw(gRaw, facs, v) {
  return (gRaw || "") + facs.map(function (f) { return u3Par(f, v); }).join("");
}
function u3FacExpand(facs) {
  var acc = [1];
  facs.forEach(function (f) { acc = u3Conv(acc, f); });
  return acc;
}
function u3SameArr(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
/* Distractors for a factored form: perturb constants or swap them, and
   reject any candidate that expands to the same polynomial. */
function u3FacDistr(gRaw, facs, v, targetCoeffs, count) {
  var key = u3FacRaw(gRaw, facs, v), seen = {}, out = [];
  var cands = [];
  facs.forEach(function (f, fi) {
    [1, -1, 2, -2].forEach(function (d) {
      var nf = facs.map(function (g) { return g.slice(); });
      nf[fi][nf[fi].length - 1] += d;
      cands.push(nf);
    });
    var sf = facs.map(function (g) { return g.slice(); });
    sf[fi][sf[fi].length - 1] = -sf[fi][sf[fi].length - 1];
    cands.push(sf);
  });
  if (facs.length > 1) {
    var sw = facs.map(function (g) { return g.slice(); });
    var t = sw[0][sw[0].length - 1]; sw[0][sw[0].length - 1] = sw[1][sw[1].length - 1]; sw[1][sw[1].length - 1] = t;
    cands.push(sw);
  }
  shuffle(cands).forEach(function (nf) {
    var exp = u3FacExpand(nf);
    if (u3SameArr(exp, targetCoeffs)) return;
    var s = u3FacRaw(gRaw, nf, v);
    /* Dedupe by expanded value as well as by text (Dec 10, 2026):
       two differently written perturbations can expand to the same
       polynomial, which would put two equal options on the page. */
    var vk = exp.join(",");
    if (s !== key && !seen[s] && !seen[vk]) { seen[s] = 1; seen[vk] = 1; out.push(u3M(s)); }
  });
  return out.slice(0, count);
}
/* True when the quadratic A v^2 + B v + C factors over the integers
   (its discriminant is a perfect square). Used to keep a quotient
   left after a common factor from factoring further, so the keyed
   form is the completely factored form (Dec 10, 2026). */
function u3QuadFactorable(A, B, C) {
  var d = B * B - 4 * A * C;
  if (d < 0) return false;
  var r = Math.round(Math.sqrt(d));
  return r * r === d;
}
function u3Nz(a, b) { var n = 0; while (n === 0) n = ri(a, b); return n; }
/* Factor pairs [p, q] with p <= q and p * q = m, in increasing p. */
function u3PairsOf(m) {
  var out = [];
  for (var p = 1; p * p <= m; p++) if (m % p === 0) out.push([p, m / p]);
  return out;
}
/* A value set as a sorted, deduplicated array, and its KaTeX raw
   rendering as a brace set, for the find-all-k entry. */
function u3SetArr(a) {
  var seen = {}, out = [];
  a.forEach(function (v) { if (!seen[v]) { seen[v] = 1; out.push(v); } });
  return out.sort(function (x, y) { return x - y; });
}
function u3SetRaw(a) { return "\\{" + u3SetArr(a).join(", ") + "\\}"; }
/* Area model figure for the 3.2 and 3.3 entries (December 2026):
   a rectangle split into four cells by the side pieces x and a
   along the top and x and b down the side, drawn from the same a
   and b the stem and solution use. Cell areas are labelled x^2,
   ax, bx and the number ab. When sides is false the side labels
   are omitted, for the entry that asks which product the model
   represents. */
function u3figArea(a, b, sides) {
  var x0 = 62, y0 = 36, x1 = 232, x2 = 302, y1 = 126, y2 = 186;
  var body = "";
  body += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x2 - x0) + '" height="' + (y2 - y0) + '" fill="' + FIG_SHADE + '" fill-opacity="0.45" stroke="none"/>';
  body += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x2 - x0) + '" height="' + (y2 - y0) + '" fill="none" stroke="' + FIG_INK + '" stroke-width="2"/>';
  body += figLine(x1,y0,x1,y2,{w:1.6}) + figLine(x0,y1,x2,y1,{w:1.6});
  body += _txt((x0 + x1) / 2, (y0 + y1) / 2 + 5, "x\u00B2", 14, false);
  body += _txt((x1 + x2) / 2, (y0 + y1) / 2 + 5, a + "x", 13, false);
  body += _txt((x0 + x1) / 2, (y1 + y2) / 2 + 5, b + "x", 13, false);
  body += _txt((x1 + x2) / 2, (y1 + y2) / 2 + 5, String(a * b), 13, false);
  if (sides) {
    body += _txt((x0 + x1) / 2, y0 - 10, "x", 13, false);
    body += _txt((x1 + x2) / 2, y0 - 10, String(a), 13, false);
    body += _txt(x0 - 10, (y0 + y1) / 2 + 5, "x", 13, false, "end");
    body += _txt(x0 - 10, (y1 + y2) / 2 + 5, String(b), 13, false, "end");
  }
  return figSVG(330,215,body,"Area model for a product of two binomials",{fixed:true});
}

/* ============ 1. monomial times a binomial or trinomial (3.4, L1) ============ */
E("u3-monomial-expand", 3, ["3.4"], 1, "gen", function () {
  var mode = ri(0, 2), P, Q, pdesc;
  if (mode === 0) {
    var a = u3Nz(-6, 6); if (Math.abs(a) < 2) a = a < 0 ? -3 : 3;
    var k = ri(1, 2), p = ri(1, 4), q = u3Nz(-7, 7);
    P = [[a, k, 0]]; Q = [[p, 1, 0], [q, 0, 0]];
    pdesc = u3Str(P) + u3Par([p, q], "x");
  } else if (mode === 1) {
    var a2 = u3Nz(-5, 5); if (Math.abs(a2) < 2) a2 = a2 < 0 ? -2 : 2;
    var p2 = ri(1, 3), q2 = u3Nz(-6, 6), r2 = u3Nz(-8, 8);
    P = [[a2, 1, 0]]; Q = [[p2, 2, 0], [q2, 1, 0], [r2, 0, 0]];
    pdesc = u3Str(P) + u3Par([p2, q2, r2], "x");
  } else {
    var a3 = u3Nz(-5, 5); if (Math.abs(a3) < 2) a3 = a3 < 0 ? -4 : 4;
    var p3 = ri(1, 3), q3 = u3Nz(-4, 4);
    P = [[a3, 1, 1]]; Q = [[p3, 1, 0], [q3, 0, 1]];
    pdesc = u3Str(P) + "(" + u3Str(Q) + ")";
  }
  var partials = u3Mul(P, Q), keyRaw = u3Str(partials);
  var seen = {}, distr = [];
  shuffle(u3PerturbTerms(partials)).forEach(function (s) {
    if (s !== keyRaw && !seen[s]) { seen[s] = 1; distr.push(u3M(s)); }
  });
  var prompt = "Expand and simplify \\(" + pdesc + "\\).";
  var sol = "Multiply the monomial by every term inside the brackets." +
    u3Alg([pdesc + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), distr.slice(0, 3), sol, { t: "expand", P: P, Q: Q });
});
function u3PerturbTerms(terms) {
  var base = [];
  var map = {}, keys = [];
  terms.forEach(function (t) { var k = t[1] * 100 + t[2]; if (map[k] === undefined) { map[k] = [0, t[1], t[2]]; keys.push(k); } map[k][0] += t[0]; });
  keys.forEach(function (k) { if (map[k][0] !== 0) base.push(map[k]); });
  var out = [];
  base.forEach(function (t, i) {
    [function (c) { return -c; }, function (c) { return c + 1; }, function (c) { return c - 1; }, function (c) { return c + 2; }].forEach(function (f) {
      var nt = base.map(function (g) { return g.slice(); });
      nt[i][0] = f(nt[i][0]);
      out.push(u3Str(nt));
    });
    var dropped = base.filter(function (g, j) { return j !== i; });
    if (dropped.length) out.push(u3Str(dropped));
  });
  return out;
}

/* ============ 2. multiplication and factoring relationship (3.8, L1, var) ============ */
E("u3-mult-factor-rel", 3, ["3.8"], 1, "var", varset([
  function () {
    var key = "Factoring is the reverse of multiplying: the factors of a polynomial multiply together to give the polynomial.";
    return mcq("Which statement best describes the relationship between multiplying polynomials and factoring polynomials?",
      key,
      ["Factoring is the reverse of multiplying: the factors of a polynomial add together to give the polynomial.",
       "Multiplying is the reverse of factoring: the terms of a product multiply together to give each separate factor.",
       "Multiplying and factoring are the same process: both rewrite a polynomial as a sum of its individual terms."],
      "Multiplying builds a product from factors, and factoring undoes that step by splitting a polynomial back into the expressions that multiply to give it. The statement that says this is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "Multiply \\((x + 2)\\) by \\((x + 3)\\) and confirm that the product is \\(x^2 + 5x + 6\\).";
    return mcq("A student factors \\(x^2 + 5x + 6\\) as \\((x + 2)(x + 3)\\). Which action checks the factoring by using its relationship with multiplication?",
      key,
      ["Add \\((x + 2)\\) and \\((x + 3)\\) and confirm that the sum is \\(x^2 + 5x + 6\\).",
       "Multiply \\((x + 2)\\) by \\((x + 3)\\) and confirm that the product is \\(x^2 + 6x + 5\\).",
       "Substitute \\(x = 0\\) into \\(x^2 + 5x + 6\\) and confirm that the value is \\(6\\)."],
      "Factoring and multiplying are inverse processes, so a factorization is checked by multiplying the factors back together and comparing with the original polynomial. The checking action is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "\\((x + 1)(x + 4) = x^2 + 5x + 4\\) and \\(x^2 + 5x + 4 = (x + 1)(x + 4)\\)";
    return mcq("Which pair of equations shows multiplication and factoring as inverse processes?",
      key,
      ["\\((x + 1)(x + 4) = x^2 + 4x + 4\\) and \\(x^2 + 4x + 4 = (x + 1)(x + 4)\\)",
       "\\((x + 2)(x + 3) = x^2 + 6x + 6\\) and \\(x^2 + 6x + 6 = (x + 2)(x + 3)\\)",
       "\\((x + 1)(x + 4) = x^2 + 5x + 4\\) and \\(x^2 + 5x + 4 = (x + 2)(x + 3)\\)"],
      "The two equations must use the same polynomial and the same factors, with one equation expanding the product and the other splitting the polynomial into those factors. Since \\((x + 1)(x + 4) = x^2 + 5x + 4\\), the inverse pair is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "Because factoring rewrites the polynomial as a product, and expanding a product reverses that rewriting exactly.";
    return mcq("A polynomial is factored correctly. Why does expanding the factored form always return the original polynomial?",
      key,
      ["Because factoring rewrites the polynomial as a sum, and expanding a sum reverses that rewriting exactly.",
       "Because each factor has the same degree as the polynomial, so expanding restores every original term in its place.",
       "Because expanding removes the common factor from each term of the polynomial, which returns the terms to their places."],
      "A factored form is a product of expressions that together equal the polynomial, so multiplying them back out must reproduce the polynomial exactly. The reason is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  }
]));

/* ============ 3. binomials and two-digit numbers (3.1, L1, var) ============ */
E("u3-two-digit", 3, ["3.1"], 1, "var", varset([
  function () {
    var key = "\\((30 + 4)(20 + 6)\\)";
    return mcq("A student multiplies \\(34\\) by \\(26\\) by splitting each number into tens and ones, the same split used for binomials. Which expression matches this method?",
      key,
      ["\\((30 + 4)(20 + 4)\\)", "\\((30 + 4) + (20 + 6)\\)", "\\((30 \\times 20) + (4 \\times 6)\\)"],
      "Split each number into tens and ones: \\(34 = 30 + 4\\) and \\(26 = 20 + 6\\). The product keeps both splits as factors, exactly like a product of binomials." +
      u3Alg(["(30 + 4)(20 + 6) &= 600 + 180 + 80 + 24", "&= 884"]) +
      "This matches \\(34 \\times 26 = 884\\). The matching expression is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    return mcq("The product \\(47 \\times 35\\) is computed by splitting each factor into tens and ones: \\((40 + 7)(30 + 5)\\). What is the value of the product?",
      "1645",
      ["1235", "1435", "1640"],
      "Each part of one split multiplies each part of the other, as with binomials." +
      u3Alg(["(40 + 7)(30 + 5) &= 1200 + 200 + 210 + 35", "&= 1645"]) +
      "The value of the product is <b>1645</b>.",
      { t: "stmt", ans: "1645" });
  },
  function () {
    var key = "\\(13 \\times 15\\)";
    return mcq("Setting \\(x = 10\\) in the binomial product \\((x + 3)(x + 5)\\) produces a product of two two-digit numbers. Which product is it?",
      key,
      ["\\(10 \\times 15\\)", "\\(13 \\times 8\\)", "\\(30 \\times 50\\)"],
      "Replace \\(x\\) by \\(10\\) in each binomial: \\(x + 3 = 13\\) and \\(x + 5 = 15\\). A binomial in \\(x\\) with \\(x = 10\\) is a two-digit number split into tens and ones. The product is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "1000, 150, 40, 6";
    return mcq("The product \\(52 \\times 23\\) is split as \\((50 + 2)(20 + 3)\\). Which list gives all four partial products?",
      key,
      ["1000, 150, 40", "1000, 100, 60, 6", "100, 150, 40, 6"],
      "Multiply each part of the first split by each part of the second: \\(50 \\times 20 = 1000\\), \\(50 \\times 3 = 150\\), \\(2 \\times 20 = 40\\) and \\(2 \\times 3 = 6\\). Their sum is \\(1196 = 52 \\times 23\\). The four partial products are <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  }
]));

/* ============ 4. area model (3.2, 3.3, L1, var) ============ */
E("u3-area-model", 3, ["3.2", "3.3"], 1, "var", varset([
  function () {
    var key = "\\(x^2 + 6x + 8\\)";
    return mcq("A rectangle with length \\(x + 4\\) and width \\(x + 2\\) is divided into four regions with areas \\(x^2\\), \\(2x\\), \\(4x\\) and \\(8\\). What is the area of the whole rectangle, in simplified form?",
      key,
      ["\\(x^2 + 8x + 8\\)", "\\(x^2 + 6x + 6\\)", "\\(x^2 + 4x + 8\\)"],
      "The area of the whole rectangle is the sum of the four partial areas." +
      u3Alg(["x^2 + 2x + 4x + 8 &= x^2 + 6x + 8"]) +
      "The total area is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "\\((x + 3)(x + 4)\\)";
    return mcq("Four regions of an area model have areas \\(x^2\\), \\(3x\\), \\(4x\\) and \\(12\\). The total area, \\(x^2 + 7x + 12\\), is the product of the rectangle's length and width. Which expressions give the length and width?",
      key,
      ["\\((x + 2)(x + 6)\\)", "\\((x + 1)(x + 12)\\)", "\\((x + 3)(x + 7)\\)"],
      "The side pieces must produce the partial areas: \\(3x\\) comes from a side piece of \\(3\\) meeting the \\(x\\) side, and \\(4x\\) from a side piece of \\(4\\), with \\(3 \\times 4 = 12\\) for the corner region. The sides are \\(x + 3\\) and \\(x + 4\\), so the length and width are given by <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "\\((x + 2)(x + 3)\\)";
    return mcq("An algebra-tile rectangle uses one \\(x^2\\) tile, five \\(x\\) tiles and six unit tiles, with no gaps. Which product does the rectangle model?",
      key,
      ["\\((x + 1)(x + 6)\\)", "\\((x + 2)(x + 2)\\)", "\\((x + 5)(x + 6)\\)"],
      "The tiles total \\(x^2 + 5x + 6\\). The side pieces must add to \\(5\\) (the number of \\(x\\) tiles along the sides) and multiply to \\(6\\) (the unit tiles in the corner), giving pieces of \\(2\\) and \\(3\\). The product modelled is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "\\(x + 5\\)";
    return mcq("In an area model for \\((x + 2)(x + 5)\\), one side of the rectangle is \\(x + 2\\). The four regions have areas \\(x^2\\), \\(5x\\), \\(2x\\) and \\(10\\). What is the other side of the rectangle?",
      key,
      ["\\(x + 2\\)", "\\(x + 7\\)", "\\(x + 10\\)"],
      "The region \\(5x\\) is formed where the \\(x\\) part of the known side meets a piece of length \\(5\\) on the other side, and the corner \\(10 = 2 \\times 5\\) confirms that piece. The other side is <b>" + key + "</b>.",
      { t: "stmt", ans: key });
  }
]));

/* ============ 5. binomial times binomial (3.4, L2) ============ */
E("u3-binomial-expand", 3, ["3.4"], 2, "gen", function () {
  var v = pick(["x", "x", "y"]);
  var A = [ri(1, 3), u3Nz(-6, 6)], B = [ri(1, 3), u3Nz(-6, 6)];
  var prod = u3Conv(A, B), keyRaw = u3PC(prod, v);
  var partials = u3Mul(u3TermsOf(A, v), u3TermsOf(B, v));
  var prompt = "Expand and simplify \\(" + u3Par(A, v) + u3Par(B, v) + "\\).";
  var sol = "Multiply each term of the first binomial by each term of the second binomial, then combine like terms." +
    u3Alg([u3Par(A, v) + u3Par(B, v) + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3DistrCoeffs(prod, v, 3), sol,
    { t: "expand", P: u3TermsOf(A, v), Q: u3TermsOf(B, v) });
});

/* ============ 6. binomial times trinomial (3.4, L2) ============ */
E("u3-binom-tri-expand", 3, ["3.4"], 2, "gen", function () {
  var A = [ri(1, 3), u3Nz(-5, 5)];
  var B = [ri(1, 3), u3Nz(-5, 5), u3Nz(-6, 6)];
  var prod = u3Conv(A, B), keyRaw = u3PC(prod, "x");
  var partials = u3Mul(u3TermsOf(A, "x"), u3TermsOf(B, "x"));
  var prompt = "Expand and simplify \\(" + u3Par(A, "x") + u3Par(B, "x") + "\\).";
  var sol = "Multiply each term of the binomial by each of the three terms of the trinomial, giving six partial products, then combine like terms." +
    u3Alg([u3Par(A, "x") + u3Par(B, "x") + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3DistrCoeffs(prod, "x", 3), sol,
    { t: "expand", P: u3TermsOf(A, "x"), Q: u3TermsOf(B, "x") });
});

/* ============ 7. special products, expansion (3.4, L2) ============ */
/* Converted December 16, 2026 under Jason's equivalent-expression standing
   rule: the earlier form graded only the coefficient of the linear term,
   a by-product of the expansion. The item now asks for the expansion
   itself, with distractors from the named special-product errors, and is
   registered bimodal (class b) so its CR marks still serve written
   papers in stripped form, like its expansion siblings. */
E("u3-special-products", 3, ["3.4"], 2, "gen", function () {
  var v = pick(["x", "y"]);
  var a = ri(1, 6), b = ri(1, 9);
  var mode = pick(["sq", "sq", "conj"]);
  var A, B, expr, steps;
  if (mode === "sq") {
    var s = pick([1, -1]);
    A = [a, s * b]; B = [a, s * b];
    expr = u3Par(A, v) + "^2";
    var parts = u3Mul(u3TermsOf(A, v), u3TermsOf(B, v));
    steps = [expr + " &= " + u3StrSeq(parts), "&= " + u3PC(u3Conv(A, B), v)];
  } else {
    A = [a, b]; B = [a, -b];
    expr = u3Par(A, v) + u3Par(B, v);
    var parts2 = u3Mul(u3TermsOf(A, v), u3TermsOf(B, v));
    steps = [expr + " &= " + u3StrSeq(parts2), "&= " + u3PC(u3Conv(A, B), v)];
  }
  var prod = u3Conv(A, B);
  var keyRaw = u3PC(prod, v);
  var ds;
  if (mode === "sq") {
    ds = [
      { t: u3M(u3PC([prod[0], 0, prod[2]], v)), fb: "That squares each term but drops the cross products. Squaring a binomial produces a middle term." },
      { t: u3M(u3PC([prod[0], prod[1] / 2, prod[2]], v)), fb: "That keeps only one of the two cross products. The middle term counts both of them." },
      { t: u3M(u3PC([prod[0], -prod[1], prod[2]], v)), fb: "That has the sign of the middle term reversed." }
    ];
  } else {
    ds = [
      { t: u3M(u3PC([prod[0], 0, -prod[2]], v)), fb: "That adds the squares. For conjugates the constant term is the difference of the squares, so it is subtracted." },
      { t: u3M(u3PC([a * a, 2 * a * b, b * b], v)), fb: "That is the square of the sum. The factors here are conjugates, so the cross products cancel." },
      { t: u3M(u3PC([a * a, -2 * a * b, b * b], v)), fb: "That is the square of the difference. The factors here are conjugates, so the cross products cancel." }
    ];
  }
  var prompt = "Which expression is the expansion of \\(" + expr + "\\)?";
  var sol = (mode === "sq"
    ? "Squaring a binomial produces three terms; the middle term comes from both cross products together."
    : "The two factors are conjugates, so the two cross products are opposites and cancel.") +
    u3Alg(steps) +
    "So the expansion is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt,
    { t: u3M(keyRaw), fb: "Correct. The expansion follows the special product pattern." },
    ds, sol, { t: "expand", P: A, Q: B, v: v });
});

/* ============ 8. verify by substitution (3.5, L2, num) ============ */
E("u3-verify-sub", 3, ["3.5"], 1, "gen", function () {
  var b = u3Nz(-8, 8), c = u3Nz(-8, 8);
  var B = b + c, C = b * c;
  var bad = Math.random() < 0.5, Bp = B, Cp = C;
  if (bad) {
    if (Math.random() < 0.5) Bp = B + pick([-2, -1, 1, 2]); else Cp = C + pick([-3, -1, 1, 3]);
  }
  var v = ri(-3, 5);
  var lhs = (v + b) * (v + c), rhs = v * v + Bp * v + Cp;
  var fac1 = u3Par([1, b], "x"), fac2 = u3Par([1, c], "x");
  var claim = u3PC([1, Bp, Cp], "x");
  var prompt = "A student claims that \\(" + fac1 + fac2 + " = " + claim + "\\). To test the claim, substitute \\(x = " + v + "\\). What value does the left side, \\(" + fac1 + fac2 + "\\), take when \\(x = " + v + "\\)?";
  var sub1 = "(" + v + (b < 0 ? " - " + (-b) : " + " + b) + ")(" + v + (c < 0 ? " - " + (-c) : " + " + c) + ")";
  var sol = "Substitute \\(x = " + v + "\\) into both sides of the claim." +
    u3Alg(["\\text{left side} &= " + sub1 + " = " + lhs,
           "\\text{right side} &= " + v + "^2 + " + Bp + "(" + v + ") + " + Cp + " = " + rhs]) +
    (bad
      ? "The two values differ, so the claim does not hold. "
      : "The two values agree, which supports the claim (one value is a check, not a proof). ") +
    "The value of the left side is <b>" + lhs + "</b>.";
  return numq(prompt, lhs, 0.01, sol, { t: "verify", b: b, c: c, v: v, rhs: rhs });
});

/* ============ 9. greatest common factor (3.10, L2) ============ */
E("u3-gcf", 3, ["3.10"], 2, "gen", function () {
  var gp = ri(0, 2), gn, tries = 0;
  if (gp === 0) gn = ri(2, 7); else gn = pick([1, 2, 3, 4, 5, 6]);
  var A = ri(1, 6), B = u3Nz(-6, 6), C = u3Nz(-6, 6);
  /* The quotient must also not factor further (Dec 10, 2026): with
     a factorable quotient, a student who factors completely, for
     example 6(2x - 3)(x - 1) for 12x^2 - 30x + 18, found no matching
     option, and the key was not the completely factored form. */
  while ((u3GCD3(A, Math.abs(B), Math.abs(C)) !== 1 || u3QuadFactorable(A, B, C)) && tries < 400) { tries++; A = ri(1, 6); B = u3Nz(-6, 6); C = u3Nz(-6, 6); }
  var quo = [A, B, C];
  var polyTerms = [[gn * A, gp + 2, 0], [gn * B, gp + 1, 0], [gn * C, gp, 0]];
  var polyRaw = u3Str(polyTerms);
  var gRaw = u3Str([[gn, gp, 0]]);
  var keyRaw = gRaw + u3Par(quo, "x");
  var cands = [], seen = {};
  function addCand(s) { if (s !== keyRaw && !seen[s]) { seen[s] = 1; cands.push(u3M(s)); } }
  /* partial factor: only part of the common factor is removed */
  if (gn > 1) {
    var divs = [];
    for (var d = 1; d < gn; d++) if (gn % d === 0) divs.push(d);
    var dv = pick(divs), sc = gn / dv;
    addCand(u3Str([[dv, gp, 0]]) + u3Par([A * sc, B * sc, C * sc], "x"));
  } else {
    addCand(u3Str([[1, gp - 1, 0]]) + "(" + u3Str([[A, 3, 0], [B, 2, 0], [C, 1, 0]]) + ")");
  }
  /* quotient slips: one term not divided correctly */
  addCand(gRaw + u3Par([A, B + (B > 0 ? 1 : -1), C], "x"));
  addCand(gRaw + u3Par([A, B, gn * C], "x"));
  addCand(gRaw + u3Par([A, B, -C], "x"));
  addCand(gRaw + u3Par([A + 1, B, C], "x"));
  var prompt = "Determine the greatest common factor of the terms of \\(" + polyRaw + "\\), and express the polynomial in factored form.";
  var sol = "First remove the greatest common factor, \\(" + gRaw + "\\). Dividing each term by \\(" + gRaw + "\\) leaves \\(" + u3PC(quo, "x") + "\\), whose terms share no further common factor and which does not factor further over the integers, so this is the completely factored form." +
    u3Alg([polyRaw + " &= " + keyRaw]) +
    "In factored form, the polynomial is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), shuffle(cands).slice(0, 3), sol,
    { t: "fac", g: gRaw, parts: [quo], v: "x" });
});

/* ============ 10. factor a monic trinomial (3.12, L2) ============ */
/* Converted December 16, 2026 under Jason's equivalent-expression standing
   rule: the earlier form factored the trinomial but graded only the larger
   constant term, a by-product number. The item now asks for the factored
   form itself, with the bank's factoring distractor machinery, and is
   registered bimodal (class b) so its CR marks still serve written
   papers in stripped form, like its factoring siblings. */
E("u3-factor-monic", 3, ["3.12"], 2, "gen", function () {
  var v = pick(["x", "y"]);
  var r = u3Nz(-9, 9), s = u3Nz(-9, 9), guard = 0;
  /* r + s must also be nonzero (Dec 10, 2026, bare-stem retest):
     opposite constants dealt a difference of squares, for example
     x^2 - 25, under a stem that calls the polynomial a trinomial.
     Those 9 opposite pairs per variable belong to the 3.14
     entries; every constant from -9 to 9 still occurs here. */
  while ((r === s || r + s === 0) && guard < 400) { guard++; s = u3Nz(-9, 9); }
  var B = r + s, C = r * s;
  var poly = u3PC([1, B, C], v);
  var facs = [[1, Math.min(r, s)], [1, Math.max(r, s)]];
  var keyRaw = u3FacRaw("", facs, v);
  var prompt = "Factor the trinomial \\(" + poly + "\\) completely.";
  var sol = "The terms have no common factor. Find two numbers that multiply to \\(" + C + "\\) and add to \\(" + B + "\\): the numbers are \\(" + Math.min(r, s) + "\\) and \\(" + Math.max(r, s) + "\\)." +
    u3Alg([poly + " &= " + keyRaw]) +
    "The factored form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3FacDistr("", facs, v, [1, B, C], 3), sol,
    { t: "fac", parts: facs, v: v });
});

/* ============ 11. factor a non-monic trinomial (3.12, L2) ============ */
E("u3-factor-hard", 3, ["3.12"], 2, "gen", function () {
  var pairs = [[1, 2], [2, 1], [1, 3], [3, 1], [2, 2], [1, 4], [4, 1], [2, 3], [3, 2], [1, 5], [5, 1], [1, 6], [6, 1]];
  var pr, b, d, prod, tries = 0;
  do {
    tries++;
    pr = pick(pairs); b = u3Nz(-6, 6); d = u3Nz(-6, 6);
    prod = u3Conv([pr[0], b], [pr[1], d]);
  } while ((u3GCD3(prod[0], Math.abs(prod[1]), Math.abs(prod[2])) !== 1 || prod[1] === 0) && tries < 80);
  var facs = [[pr[0], b], [pr[1], d]];
  facs.sort(function (f, g) { if (f[0] !== g[0]) return g[0] - f[0]; return f[1] - g[1]; });
  var keyRaw = u3FacRaw("", facs, "x");
  var poly = u3PC(prod, "x");
  var prompt = "Factor the trinomial \\(" + poly + "\\) completely.";
  var sol = "The terms have no common factor. Look for two binomials \\((px + q)(rx + s)\\) with \\(pr = " + prod[0] + "\\), \\(qs = " + prod[2] + "\\) and cross sum \\(ps + qr = " + prod[1] + "\\). The pair that works is shown, and multiplying it back out returns the trinomial." +
    u3Alg([poly + " &= " + keyRaw,
           keyRaw + " &= " + u3StrSeq(u3Mul(u3TermsOf(facs[0], "x"), u3TermsOf(facs[1], "x"))),
           "&= " + poly]) +
    "The factored form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3FacDistr("", facs, "x", prod, 3), sol,
    { t: "fac", g: "", parts: facs, v: "x" });
});

/* ============ 12. express as a product of factors, verified (3.9, 3.11, L2) ============ */
E("u3-factor-product", 3, ["3.9", "3.11"], 2, "gen", function () {
  var mode = pick(["bb", "mt"]);
  if (mode === "bb") {
    var a = ri(2, 4), b = u3Nz(-6, 6), c = u3Nz(-6, 6), prod, tries = 0;
    do { tries++; b = u3Nz(-6, 6); c = u3Nz(-6, 6); prod = u3Conv([a, b], [1, c]); }
    while (u3GCD3(prod[0], Math.abs(prod[1]), Math.abs(prod[2])) !== 1 && tries < 80);
    var facs = [[a, b], [1, c]];
    var keyRaw = u3FacRaw("", facs, "x");
    var poly = u3PC(prod, "x");
    var sol = "The terms have no common factor. Find the two binomials whose product gives the polynomial, then verify by multiplying the factors back out." +
      u3Alg([poly + " &= " + keyRaw,
             keyRaw + " &= " + u3StrSeq(u3Mul(u3TermsOf(facs[0], "x"), u3TermsOf(facs[1], "x"))),
             "&= " + poly]) +
      "As a product of its factors, the polynomial is <b>" + u3M(keyRaw) + "</b>.";
    return mcq("Express the polynomial \\(" + poly + "\\) as a product of its factors.",
      u3M(keyRaw), u3FacDistr("", facs, "x", prod, 3), sol,
      { t: "fac", g: "", parts: facs, v: "x" });
  }
  var gn = ri(2, 5), gp = ri(1, 2);
  var A = ri(1, 3), B = u3Nz(-5, 5), C = u3Nz(-6, 6), t2 = 0;
  /* As in u3-gcf (Dec 10, 2026): the quotient must not factor
     further, so the monomial times quotient key is the completely
     factored form. */
  while ((u3GCD3(A, Math.abs(B), Math.abs(C)) !== 1 || u3QuadFactorable(A, B, C)) && t2 < 400) { t2++; A = ri(1, 3); B = u3Nz(-5, 5); C = u3Nz(-6, 6); }
  var quo = [A, B, C];
  var polyTerms = [[gn * A, gp + 2, 0], [gn * B, gp + 1, 0], [gn * C, gp, 0]];
  var polyRaw = u3Str(polyTerms);
  var gRaw = u3Str([[gn, gp, 0]]);
  var keyRaw2 = gRaw + u3Par(quo, "x");
  var prodTerms = u3Mul([[gn, gp, 0]], u3TermsOf(quo, "x"));
  var cands = [], seen = {};
  function addC(s) { if (s !== keyRaw2 && !seen[s]) { seen[s] = 1; cands.push(u3M(s)); } }
  addC(gRaw + u3Par([A, B + (B > 0 ? 1 : -1), C], "x"));
  addC(gRaw + u3Par([A, B, -C], "x"));
  addC(u3Str([[gn, gp + 1, 0]]) + u3Par(quo, "x"));
  addC(gRaw + u3Par([A + 1, B, C], "x"));
  var sol2 = "First remove the greatest common factor, \\(" + gRaw + "\\). Removing it leaves \\(" + u3PC(quo, "x") + "\\), whose terms share no further common factor and which does not factor further over the integers, so this is the completely factored form. Verify by multiplying the factors back out." +
    u3Alg([keyRaw2 + " &= " + u3StrSeq(prodTerms), "&= " + polyRaw]) +
    "As a product of its factors, the polynomial is <b>" + u3M(keyRaw2) + "</b>.";
  return mcq("Express the polynomial \\(" + polyRaw + "\\) as a product of its factors.",
    u3M(keyRaw2), shuffle(cands).slice(0, 3), sol2,
    { t: "fac", g: gRaw, parts: [quo], v: "x" });
});

/* ============ 13. factor completely, common factor first (3.9, 3.10, L2) ============ */
E("u3-factor-gcf-first", 3, ["3.9", "3.10"], 2, "gen", function () {
  var g0 = ri(2, 6);
  var mode = pick(["tri", "tri", "ds"]);
  var keyRaw, poly, quoRaw, quoCoeffs, facs, note, gF;
  if (mode === "tri") {
    var r = u3Nz(-7, 7), s = u3Nz(-7, 7);
    var B = r + s, C = r * s;
    var prod = [g0, g0 * B, g0 * C];
    poly = u3PC(prod, "x");
    quoCoeffs = [1, B, C];
    quoRaw = u3PC(quoCoeffs, "x");
    facs = [[1, Math.min(r, s)], [1, Math.max(r, s)]];
    gF = g0;
    keyRaw = g0 + u3FacRaw("", facs, "x");
    note = "Inside the brackets, the two numbers multiply to \\(" + C + "\\) and add to \\(" + B + "\\)";
  } else {
    var a = ri(1, 3), b = ri(1, 7);
    poly = u3PC([g0 * a * a, 0, -g0 * b * b], "x");
    /* Fix (Nov 26, 2026, Jason's QA flag on a 12x^2 - 12 deal): when
       gcd(a, b) > 1 the two binomials still share that factor, so the
       true greatest common factor is g0 * gcd(a, b)^2, not g0. The old
       key (e.g. 3(2x + 2)(2x - 2)) expanded correctly but was not
       factored completely. Extract the full factor and reduce the
       binomials; the under-factored form stays on as a distractor. */
    var dab = u3GCD(a, b), a1 = a / dab, b1 = b / dab;
    gF = g0 * dab * dab;
    quoCoeffs = [a1 * a1, 0, -b1 * b1];
    quoRaw = u3PC(quoCoeffs, "x");
    facs = [[a1, b1], [a1, -b1]];
    keyRaw = gF + u3FacRaw("", facs, "x");
    note = "Inside the brackets is a difference of squares, \\((" + a1 + "x)^2 - " + b1 + "^2\\)";
  }
  var cands = [], seen = {};
  function addC(s) { if (s !== keyRaw && !seen[s]) { seen[s] = 1; cands.push(u3M(s)); } }
  addC(gF + "(" + quoRaw + ")");
  if (mode === "ds") addC(g0 + u3FacRaw("", [[a, b], [a, -b]], "x"));
  u3FacDistr(String(gF), facs, "x", mode === "tri" ? [1, facs[0][1] + facs[1][1], facs[0][1] * facs[1][1]] : u3FacExpand(facs), 3)
    .forEach(function (s) { addC(s.replace(/^\\\(|\\\)$/g, "")); });
  var divs = [];
  for (var d = 1; d < gF; d++) if (gF % d === 0) divs.push(d);
  if (divs.length) {
    var dv2 = pick(divs), sc2 = gF / dv2;
    addC(dv2 + "(" + u3PC(quoCoeffs.map(function (x) { return x * sc2; }), "x") + ")");
  }
  var prompt = "Factor the polynomial \\(" + poly + "\\) completely.";
  var sol = "First remove the greatest common factor, \\(" + gF + "\\), then factor what remains. " + note + "." +
    u3Alg([poly + " &= " + gF + "(" + quoRaw + ")", "&= " + keyRaw]) +
    "Factored completely, the polynomial is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), shuffle(cands).slice(0, 3), sol,
    { t: "fac", g: String(gF), parts: facs, v: "x" });
});

/* ============ 14. difference of squares (3.14, L1) ============ */
/* Shared difference-of-squares question for the Level 1 entry below
   and the Level 2 u3-diff-squares-gcf entry. Given the family and
   the two square roots a0 and b0, it builds the polynomial, extracts
   gcd(a0, b0)^2 out front first when there is one (Dec 10, 2026,
   Jason's ruling: a fully factored key has the greatest common
   factor factored out as the first step, so (4y + 2)(4y - 2) for
   16y^2 - 4 is not acceptable; the key is 4(2y + 1)(2y - 1)), and
   reduces the binomials. Which deals each entry may draw is the
   level split, ruled the same day: factoring a GCF and then a
   difference of squares is Level 2 work, so the Level 1 entry
   draws coprime pairs only and every GCF-bearing pair from its old
   ranges is dealt by the Level 2 sibling instead. */
function u3DiffSquaresQ(mode, a0, b0, v) {
  if (mode === "twovar") {
    var poly = u3Str([[a0 * a0, 2, 0], [-b0 * b0, 0, 2]]);
    var d = u3GCD(a0, b0), g = d * d, a = a0 / d, b = b0 / d;
    var gRaw = g > 1 ? String(g) : "";
    var quo = u3Str([[a * a, 2, 0], [-b * b, 0, 2]]);
    var f1 = u3Str([[a, 1, 0], [b, 0, 1]]), f2 = u3Str([[a, 1, 0], [-b, 0, 1]]);
    var keyRaw = gRaw + "(" + f1 + ")(" + f2 + ")";
    var P = [[a, 1, 0], [b, 0, 1]], Q = [[a, 1, 0], [-b, 0, 1]];
    var cands = [], seen = {};
    function addT(s) { s = gRaw + s; if (s !== keyRaw && !seen[s]) { seen[s] = 1; cands.push(u3M(s)); } }
    addT("(" + f2 + ")(" + f2 + ")");
    addT("(" + f1 + ")(" + f1 + ")");
    addT("(" + u3Str([[a, 1, 0], [b * b, 0, 1]]) + ")(" + u3Str([[a, 1, 0], [-b * b, 0, 1]]) + ")");
    addT("(" + u3Str([[1, 1, 0], [b, 0, 1]]) + ")(" + u3Str([[1, 1, 0], [-b, 0, 1]]) + ")");
    addT("(" + u3Str([[a, 1, 0], [b + 1, 0, 1]]) + ")(" + f2 + ")");
    addT("(" + u3Str([[a + 1, 1, 0], [b, 0, 1]]) + ")(" + u3Str([[a + 1, 1, 0], [-b, 0, 1]]) + ")");
    var ax = u3Str([[a, 1, 0]]), by = u3Str([[b, 0, 1]]);
    var solT = (g > 1
      ? "First remove the greatest common factor, \\(" + g + "\\). Inside the brackets, each term is a perfect square: \\(" + quo + " = (" + ax + ")^2 - (" + by + ")^2\\). "
      : "The terms have no common factor. Each term is a perfect square: \\(" + poly + " = (" + ax + ")^2 - (" + by + ")^2\\). ") +
      "A difference of squares factors into a sum and a difference of the two square roots. Written with a middle term, that middle term is \\(0\\), so the cross terms must cancel, which is why the two factors differ only in sign." +
      u3Alg(g > 1 ? [poly + " &= " + g + "(" + quo + ")", "&= " + keyRaw] : [poly + " &= " + keyRaw]) +
      "Factored completely, the polynomial is <b>" + u3M(keyRaw) + "</b>.";
    return mcq("Factor the polynomial \\(" + poly + "\\) completely.",
      u3M(keyRaw), shuffle(cands).slice(0, 3), solT, { t: "facT", g: g, P: P, Q: Q, poly: poly });
  }
  var poly2 = u3PC([a0 * a0, 0, -b0 * b0], v);
  var d2 = u3GCD(a0, b0), g2 = d2 * d2, a1 = a0 / d2, b1 = b0 / d2;
  var gRaw2 = g2 > 1 ? String(g2) : "";
  var quoCoeffs = [a1 * a1, 0, -b1 * b1];
  var quo2 = u3PC(quoCoeffs, v);
  var facs = [[a1, b1], [a1, -b1]];
  var keyRaw2 = gRaw2 + u3FacRaw("", facs, v);
  var sqTerm = a1 === 1 ? v + "^2" : (a1 * a1) + v + "^2";
  var av = a1 === 1 ? v : a1 + v;
  var sol = (g2 > 1
    ? "First remove the greatest common factor, \\(" + g2 + "\\). Inside the brackets, each term is a perfect square: \\(" + quo2 + " = (" + av + ")^2 - " + b1 + "^2\\). "
    : "The terms have no common factor. Each term is a perfect square: \\(" + poly2 + " = (" + av + ")^2 - " + b1 + "^2\\). ") +
    "Written as a trinomial, " + (g2 > 1 ? "what remains" : "this") + " is \\(" + sqTerm + " + 0" + v + " - " + (b1 * b1) + "\\), the case where the middle coefficient is \\(0\\). A factor pair of \\(-" + (b1 * b1) + "\\) that adds to \\(0\\) must consist of opposites, \\(" + b1 + "\\) and \\(-" + b1 + "\\), so the factors differ only in sign." +
    u3Alg(g2 > 1 ? [poly2 + " &= " + g2 + "(" + quo2 + ")", "&= " + keyRaw2] : [poly2 + " &= " + keyRaw2]) +
    "Factored completely, the polynomial is <b>" + u3M(keyRaw2) + "</b>.";
  return mcq("Factor the polynomial \\(" + poly2 + "\\) completely.",
    u3M(keyRaw2), u3FacDistr(gRaw2, facs, v, quoCoeffs, 3), sol,
    { t: "fac", g: gRaw2, parts: facs, v: v });
}
E("u3-diff-squares", 3, ["3.14"], 1, "gen", function () {
  /* Level split (Dec 10, 2026, Jason's ruling): factoring a GCF and
     then a difference of squares moves an item from Level 1 to
     Level 2. This entry therefore draws coprime square roots only,
     so no deal needs a GCF step; the GCF-bearing pairs from these
     same ranges (12 of 45 pure pairs, 8 of 24 two-variable pairs)
     are dealt by u3-diff-squares-gcf at Level 2, and no prompt
     from the pre-split space is lost. Ranges are unchanged and
     every value in them still occurs. */
  var mode = pick(["pure", "pure", "twovar"]);
  if (mode === "twovar") {
    var a0 = ri(1, 4), b0 = ri(1, 6), triesT = 0;
    while (u3GCD(a0, b0) !== 1 && triesT++ < 400) { a0 = ri(1, 4); b0 = ri(1, 6); }
    return u3DiffSquaresQ("twovar", a0, b0, "x");
  }
  var v = pick(["x", "y"]);
  var a2 = ri(1, 5), b2 = ri(1, 9), triesP = 0;
  while (u3GCD(a2, b2) !== 1 && triesP++ < 400) { a2 = ri(1, 5); b2 = ri(1, 9); }
  return u3DiffSquaresQ("pure", a2, b2, v);
});

/* ============ 15. perfect-square trinomial, factored form (3.12, L1) ============ */
E("u3-perfect-square", 3, ["3.12"], 1, "gen", function () {
  var v = pick(["x", "y"]);
  /* a and b must be coprime (Dec 10, 2026, Jason's ruling): with a
     common factor the trinomial has a greatest common factor, for
     example 16y^2 - 32y + 16 = 16(y - 1)^2, and the form the stem
     states, (py + k)^2 with no factor out front, keyed the
     under-factored (4y - 4)^2. Restricting to coprime pairs keeps
     the stated form the completely factored form and leaves what
     the entry assesses unchanged; every a in 1 to 6 and every b in
     1 to 10 still occurs. */
  var a = ri(1, 6), b = ri(1, 10), s = pick([1, -1]), pstTries = 0;
  while (u3GCD(a, b) !== 1 && pstTries < 400) { pstTries++; a = ri(1, 6); b = ri(1, 10); }
  var coeffs = [a * a, 2 * a * b * s, b * b];
  var poly = u3PC(coeffs, v);
  var facRaw = u3Par([a, s * b], v) + "^2";
  var keyTxt = u3M(facRaw);
  /* Converted December 16, 2026 under Jason's equivalent-expression
     standing rule: the earlier form graded only the value of k, a
     by-product of the factoring. The item now asks for the factored
     form itself; distractor exclusion is recomputed on every deal. */
  var cands = [
    { t: u3M(u3Par([a, -s * b], v) + "^2"), fb: "That reverses the sign of the constant term. The sign comes from the middle term of the trinomial." },
    { t: u3M(u3Par([b, s * a], v) + "^2"), fb: "That swaps the two numbers. The coefficient of " + v + " comes from the first term, and the constant from the last term." },
    { t: u3M(u3Par([a * a, s * b * b], v) + "^2"), fb: "That uses the squares themselves as the binomial terms. The binomial terms are the square roots of the first and last terms." },
    { t: u3M(u3Par([a, s * b], v)), fb: "That is the binomial itself, without the square. The trinomial is its square." },
    { t: u3M(u3Par([a + 1, s * b], v) + "^2"), fb: "That adds one to the coefficient of " + v + ". Take the square root of the first term." }
  ];
  var ds = [], seenP = {}; seenP[keyTxt] = 1;
  for (var ci = 0; ci < cands.length && ds.length < 3; ci++) {
    if (!seenP[cands[ci].t]) { seenP[cands[ci].t] = 1; ds.push(cands[ci]); }
  }
  var prompt = "The trinomial \\(" + poly + "\\) is a perfect-square trinomial. Which expression is its factored form?";
  var sol = "The terms have no common factor. The first term is \\((" + a + v + ")^2\\), so the binomial starts with \\(" + a + v + "\\). The last term is \\(" + b + "^2\\), and the middle term checks: \\(2 \\times " + a + " \\times " + b + " = " + (2 * a * b) + "\\), with the sign of the middle term giving the sign of the constant term." +
    u3Alg([poly + " &= " + facRaw]) +
    "The factored form is <b>" + keyTxt + "</b>.";
  return mcq(prompt, { t: keyTxt, fb: "Correct. The binomial is built from the square roots of the first and last terms, with the sign of the middle term." }, ds, sol, { t: "pst", a: a, b: b, s: s });
});

/* ============ 16. generalize a multiplication strategy (3.6, L1, var) ============ */
// Level 3 audit Nov 30, 2026: retagged 3 to 1. No problem is solved and no claim is evaluated; each variant asks for recognition of the verbatim taught generalization of the multiplication strategy, and one recalled rule decides every deal.
// LEVELBASIS: u3-strategy=recognize the taught generalization for multiplying polynomials (3.6)
E("u3-strategy", 3, ["3.6"], 1, "var", varset([
  function () {
    var key = "Multiply each term of the first binomial by each term of the second binomial, then combine like terms.";
    return mcq("Which statement correctly generalizes how to multiply two binomials?",
      key,
      ["Multiply each term of the first binomial by the matching term of the second binomial, then combine like terms.",
       "Multiply the first terms together and the last terms together, then add the two products together.",
       "Add each term of the first binomial to each term of the second binomial, then combine like terms."],
      "Every term of one binomial must meet every term of the other, giving four partial products before like terms are combined; matching terms only, or using only the first and last products, misses the cross products. The correct generalization is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "Six, because each of the 2 terms of the binomial multiplies each of the 3 terms of the trinomial.";
    return mcq("A student multiplies a binomial by a trinomial. How many partial products are there before like terms are combined?",
      key,
      ["Five, because the number of partial products is the sum of the numbers of terms in the factors, 2 + 3.",
       "Six, because the binomial contributes 3 partial products and the trinomial contributes 3 more.",
       "Nine, because each of the 3 terms of the trinomial multiplies each of the 3 terms of the trinomial."],
      "Count the pairings: each of the 2 terms of the binomial pairs with each of the 3 terms of the trinomial, giving \\(2 \\times 3 = 6\\) partial products. The correct count is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "FOIL names pairings for two binomials only; the trinomial's third term also has to be multiplied by both terms of the binomial.";
    return mcq("Why does the FOIL method, on its own, not multiply \\((x + 2)(x^2 + 3x + 4)\\) completely?",
      key,
      ["FOIL names pairings for two binomials only; the trinomial must be factored into binomials before any multiplication can begin.",
       "FOIL works only when both factors have positive terms; the trinomial's terms must be rearranged into the right order first.",
       "FOIL gives the outer and inner products twice, so two of the six partial products have to be discarded at the end of the work."],
      "FOIL is a checklist for the four pairings of two binomials. With a trinomial factor there are six pairings, and the two extra ones involve the third term. The reason is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  },
  function () {
    var key = "Multiply the monomial by every term of the polynomial, then combine any like terms in the result.";
    return mcq("Which strategy multiplies a monomial by a polynomial of any number of terms?",
      key,
      ["Multiply the monomial by the first and last terms of the polynomial, then combine any like terms.",
       "Multiply the monomial by the term with the highest degree, then add the remaining terms unchanged.",
       "Add the monomial to every term of the polynomial, then combine any like terms in the result."],
      "Distribution has no term limit: the monomial multiplies every term of the polynomial, however many there are, and like terms are combined afterwards. The strategy is <b>" + key + "</b>",
      { t: "stmt", ans: key });
  }
]));

/* ============ 17. error in a polynomial multiplication (3.7, L2, var) ============ */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The student is never asked to identify or explain the error, only for the correct product; as delivered the item is the taught expansion routine (error-framing principle, Nov 26, 2026).
// LEVELBASIS: u3-mult-error=expand the product a flawed attempt was attempting (3.7)
E("u3-mult-error", 3, ["3.7"], 2, "var", varset([
  function () {
    var key = "\\(x^2 + 8x + 15\\)";
    return mcq("A student expands \\((x + 3)(x + 5)\\) as shown. The work contains one error. \\[ (x + 3)(x + 5) = x^2 + 15 \\] What is the correct product?",
      key,
      ["\\(x^2 + 15\\)", "\\(x^2 + 5x + 15\\)", "\\(x^2 + 8x + 8\\)"],
      "The error: only the first and last terms were multiplied, so the two cross products are missing. Correct work:" +
      u3Alg(["(x + 3)(x + 5) &= x^2 + 5x + 3x + 15", "&= x^2 + 8x + 15"]) +
      "The correct product is <b>" + key + "</b>.",
      { t: "expand", P: [[1, 1, 0], [3, 0, 0]], Q: [[1, 1, 0], [5, 0, 0]] });
  },
  function () {
    var key = "\\(2x^2 + 9x + 4\\)";
    return mcq("A student expands \\((2x + 1)(x + 4)\\) as shown. The work contains one error. \\[ (2x + 1)(x + 4) = 2x^2 + 4x + x + 4 = 2x^2 + 5x + 4 \\] What is the correct product?",
      key,
      ["\\(2x^2 + 5x + 4\\)", "\\(2x^2 + 9x + 5\\)", "\\(2x^2 + 6x + 4\\)"],
      "The error is in the outer product: \\(2x \\times 4 = 8x\\), not \\(4x\\). Correct work:" +
      u3Alg(["(2x + 1)(x + 4) &= 2x^2 + 8x + x + 4", "&= 2x^2 + 9x + 4"]) +
      "The correct product is <b>" + key + "</b>.",
      { t: "expand", P: [[2, 1, 0], [1, 0, 0]], Q: [[1, 1, 0], [4, 0, 0]] });
  },
  function () {
    var key = "\\(x^2 + 4x - 12\\)";
    return mcq("A student expands \\((x - 2)(x + 6)\\) as shown. The work contains one error. \\[ (x - 2)(x + 6) = x^2 + 6x - 2x - 12 = x^2 + 4x + 12 \\] What is the correct product?",
      key,
      ["\\(x^2 + 4x + 12\\)", "\\(x^2 - 4x - 12\\)", "\\(x^2 + 8x - 12\\)"],
      "The error is in the last step: the constant term \\(-12\\) changed sign while the \\(x\\) terms were combined. Correct work:" +
      u3Alg(["(x - 2)(x + 6) &= x^2 + 6x - 2x - 12", "&= x^2 + 4x - 12"]) +
      "The correct product is <b>" + key + "</b>.",
      { t: "expand", P: [[1, 1, 0], [-2, 0, 0]], Q: [[1, 1, 0], [6, 0, 0]] });
  },
  function () {
    var key = "\\(3x^3 + 6x^2 + 12x\\)";
    return mcq("A student expands \\(3x(x^2 + 2x + 4)\\) as shown. The work contains one error. \\[ 3x(x^2 + 2x + 4) = 3x^3 + 6x^2 + 4 \\] What is the correct product?",
      key,
      ["\\(3x^3 + 6x^2 + 4\\)", "\\(3x^3 + 6x^2 + 12\\)", "\\(3x^3 + 2x^2 + 12x\\)"],
      "The error: the last term was never multiplied by \\(3x\\); it should become \\(3x \\times 4 = 12x\\). Correct work:" +
      u3Alg(["3x(x^2 + 2x + 4) &= 3x^3 + 6x^2 + 12x"]) +
      "The correct product is <b>" + key + "</b>.",
      { t: "expand", P: [[3, 1, 0]], Q: [[1, 2, 0], [2, 1, 0], [4, 0, 0]] });
  },
  function () {
    var key = "\\(x^2 + 8x + 16\\)";
    return mcq("A student expands \\((x + 4)^2\\) as shown. The work contains one error. \\[ (x + 4)^2 = x^2 + 16 \\] What is the correct product?",
      key,
      ["\\(x^2 + 16\\)", "\\(x^2 + 4x + 16\\)", "\\(x^2 + 8x + 8\\)"],
      "The error: squaring a binomial is not squaring each term separately; the cross term \\(2 \\times x \\times 4 = 8x\\) is missing. Correct work:" +
      u3Alg(["(x + 4)^2 &= x^2 + 4x + 4x + 16", "&= x^2 + 8x + 16"]) +
      "The correct product is <b>" + key + "</b>.",
      { t: "expand", P: [[1, 1, 0], [4, 0, 0]], Q: [[1, 1, 0], [4, 0, 0]] });
  }
]));

/* ============ 18. error in a polynomial factorization (3.13, L2, var) ============ */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The student is never asked to identify or explain the error, only for the correct factorization; as delivered the item is the taught factoring routine (error-framing principle, Nov 26, 2026).
// LEVELBASIS: u3-factor-error=factor the polynomial a flawed attempt was attempting (3.13)
E("u3-factor-error", 3, ["3.13"], 2, "var", varset([
  function () {
    var key = "\\((x + 3)(x + 4)\\)";
    return mcq("A student factors \\(x^2 + 7x + 12\\) as shown. The work contains one error. \\[ x^2 + 7x + 12 = (x + 6)(x + 2) \\] What is the correct factorization?",
      key,
      ["\\((x + 6)(x + 2)\\)", "\\((x + 1)(x + 12)\\)", "\\((x + 2)(x + 5)\\)"],
      "The terms have no common factor. The error: \\(6\\) and \\(2\\) multiply to \\(12\\) but add to \\(8\\), not \\(7\\). The pair that multiplies to \\(12\\) and adds to \\(7\\) is \\(3\\) and \\(4\\)." +
      u3Alg(["x^2 + 7x + 12 &= (x + 3)(x + 4)"]) +
      "The correct factorization is <b>" + key + "</b>.",
      { t: "fac", g: "", parts: [[1, 3], [1, 4]], v: "x" });
  },
  function () {
    var key = "\\((x - 2)(x - 3)\\)";
    return mcq("A student factors \\(x^2 - 5x + 6\\) as shown. The work contains one error. \\[ x^2 - 5x + 6 = (x - 1)(x - 6) \\] What is the correct factorization?",
      key,
      ["\\((x - 1)(x - 6)\\)", "\\((x + 2)(x + 3)\\)", "\\((x - 1)(x - 5)\\)"],
      "The terms have no common factor. The error: \\(-1\\) and \\(-6\\) multiply to \\(6\\) but add to \\(-7\\), not \\(-5\\). The pair that multiplies to \\(6\\) and adds to \\(-5\\) is \\(-2\\) and \\(-3\\)." +
      u3Alg(["x^2 - 5x + 6 &= (x - 2)(x - 3)"]) +
      "The correct factorization is <b>" + key + "</b>.",
      { t: "fac", g: "", parts: [[1, -2], [1, -3]], v: "x" });
  },
  function () {
    var key = "\\((2x + 1)(x + 3)\\)";
    return mcq("A student factors \\(2x^2 + 7x + 3\\) as shown. The work contains one error. \\[ 2x^2 + 7x + 3 = (2x + 3)(x + 1) \\] What is the correct factorization?",
      key,
      ["\\((2x + 3)(x + 1)\\)", "\\((2x + 3)(x + 3)\\)", "\\((2x + 1)(x + 1)\\)"],
      "The terms have no common factor. The error: the student's factors expand to \\(2x^2 + 5x + 3\\); the cross sum is \\(2 \\times 1 + 3 \\times 1 = 5\\), not \\(7\\). Swapping the constants gives a cross sum of \\(2 \\times 3 + 1 \\times 1 = 7\\)." +
      u3Alg(["2x^2 + 7x + 3 &= (2x + 1)(x + 3)"]) +
      "The correct factorization is <b>" + key + "</b>.",
      { t: "fac", g: "", parts: [[2, 1], [1, 3]], v: "x" });
  },
  function () {
    var key = "\\((x + 4)(x - 4)\\)";
    return mcq("A student factors \\(x^2 - 16\\) as shown. The work contains one error. \\[ x^2 - 16 = (x - 4)(x - 4) \\] What is the correct factorization?",
      key,
      ["\\((x - 4)(x - 4)\\)", "\\((x + 4)(x + 4)\\)", "\\((x - 2)(x - 8)\\)"],
      "The terms have no common factor. The error: \\((x - 4)(x - 4)\\) expands to \\(x^2 - 8x + 16\\), which has an \\(x\\) term. A difference of squares needs one factor with \\(+4\\) and one with \\(-4\\), so the \\(x\\) terms cancel." +
      u3Alg(["x^2 - 16 &= (x + 4)(x - 4)"]) +
      "The correct factorization is <b>" + key + "</b>.",
      { t: "fac", g: "", parts: [[1, 4], [1, -4]], v: "x" });
  },
  function () {
    var key = "\\(4x(x + 2)\\)";
    return mcq("A student factors \\(4x^2 + 8x\\) as shown. The work contains one error. \\[ 4x^2 + 8x = 4x(x + 8) \\] What is the correct factorization?",
      key,
      /* Dec 10, 2026: the old middle distractor, 4(x^2 + 8x),
         expanded to 4x^2 + 32x, the same value as the student's
         4x(x + 8), so two options were equal in value. x(4x + 2)
         is the slip of dividing the second term by the full common
         factor but taking only x out front. */
      ["\\(4x(x + 8)\\)", "\\(x(4x + 2)\\)", "\\(2x(2x + 8)\\)"],
      "First remove the greatest common factor, \\(4x\\). The error: the second term inside the brackets was not divided by the common factor; \\(8x \\div 4x = 2\\), not \\(8\\)." +
      u3Alg(["4x^2 + 8x &= 4x(x + 2)"]) +
      "The correct factorization is <b>" + key + "</b>.",
      { t: "fac", g: "4x", parts: [[1, 2]], v: "x" });
  }
]));

/* ============ 19. find all k that make a trinomial factorable (3.12, L2) ============ */
/* The reverse factoring question: instead of factoring a given
   trinomial, find every integer k that would let one factor. The
   constant (or the middle coefficient's partner) is built from
   factor pairs, so the key is a set of k values. Four arms: k in
   the middle with a positive constant, k in the middle with a
   negative constant, k as the constant with only positive values
   possible to list (unrestricted, that set is infinite), and a
   positive-values-only variant of the middle arms. Parameters
   are bounded so the key set stays between two and six values:
   constants have two or three factor pairs. Distractors are
   wrong in one identifiable way each: one factor pair missed,
   a sign or restriction error, or a set built from a bogus
   split of the constant. */
E("u3-factorable-k", 3, ["3.12"], 2, "gen", function () {
  function pairList(P) { return P.map(function (f) { return "(" + f[0] + ", " + f[1] + ")"; }).join(", "); }
  function draw(arm) {
    var prompt, sol, sig, key, dMiss, dSign, dExtra;
    if (arm === "mid") {
      var c = ri(6, 48), P = u3PairsOf(c);
      if (P.length < 2 || P.length > 3) return null;
      var sums = P.map(function (f) { return f[0] + f[1]; });
      key = []; sums.forEach(function (s) { key.push(s, -s); });
      var last = P[P.length - 1], sl = last[0] + last[1];
      dMiss = key.filter(function (v) { return v !== sl && v !== -sl; });
      dSign = sums.slice();
      dExtra = key.concat([c + 2, -(c + 2)]);
      prompt = "Find all integer values of \\(k\\) for which the trinomial \\(x^2 + kx + " + c + "\\) is factorable over the integers.";
      sol = "The trinomial factors over the integers exactly when it splits as \\((x + p)(x + q)\\) with \\(pq = " + c + "\\) and \\(p + q = k\\). The factor pairs of \\(" + c + "\\) are " + pairList(P) + ". Their sums are " + sums.join(", ") + ", and taking both members of a pair negative gives the further sums " + sums.map(function (s) { return -s; }).join(", ") + ". No other pair of integers has product \\(" + c + "\\), so these are all the possible values of \\(k\\). The values of \\(k\\) are <b>" + u3M(u3SetRaw(key)) + "</b>.";
      sig = { t: "kfac", arm: "mid",shape:"middle coefficient", c: c };
    } else if (arm === "midneg") {
      var m = ri(6, 48), P2 = u3PairsOf(m);
      if (P2.length < 2 || P2.length > 3) return null;
      var diffs = P2.map(function (f) { return f[1] - f[0]; });
      var hasZero = diffs.indexOf(0) >= 0;
      key = [];
      P2.forEach(function (f) { var d = f[1] - f[0]; if (d > 0) { key.push(d, -d); } else { key.push(0); } });
      var nz = P2.filter(function (f) { return f[1] > f[0]; });
      var dl = nz[nz.length - 1][1] - nz[nz.length - 1][0];
      dMiss = key.filter(function (v) { return v !== dl && v !== -dl; });
      dSign = []; P2.forEach(function (f) { var s = f[0] + f[1]; dSign.push(s, -s); });
      dExtra = hasZero ? key.filter(function (v) { return v !== 0; }) : key.concat([0]);
      prompt = "Find all integer values of \\(k\\) for which the trinomial \\(x^2 + kx - " + m + "\\) is factorable over the integers.";
      sol = "The trinomial factors over the integers exactly when it splits as \\((x + p)(x - q)\\) with \\(pq = " + m + "\\), and then \\(k = p - q\\). The factor pairs of \\(" + m + "\\) are " + pairList(P2) + ", and their differences \\(q - p\\) are " + diffs.join(", ") + ". Interchanging the two members of a pair changes the sign of the difference, which gives the negative values of \\(k\\) as well." +
        (hasZero ? " The pair with equal members has difference \\(0\\), so \\(k = 0\\) is included." : "") +
        " The values of \\(k\\) are <b>" + u3M(u3SetRaw(key)) + "</b>.";
      sig = { t: "kfac", arm: "midneg",shape:"middle coefficient", c: -m };
    } else if (arm === "const") {
      var b = ri(4, 10), prods = [], prs = [];
      for (var p = 1; p < b; p++) { prods.push(p * (b - p)); if (p <= b - p) prs.push([p, b - p]); }
      key = u3SetArr(prods);
      var p0 = Math.floor(b / 2), prod0 = p0 * (b - p0);
      dMiss = key.filter(function (v) { return v !== prod0; });
      dSign = key.concat([0]);
      dExtra = key.concat([-(b + 1)]);
      prompt = "Find all positive integer values of \\(k\\) for which the trinomial \\(x^2 + " + b + "x + k\\) is factorable over the integers.";
      sol = "The trinomial factors over the integers exactly when it splits as \\((x + p)(x + q)\\) with \\(p + q = " + b + "\\) and \\(pq = k\\). Because \\(k\\) must be positive, \\(p\\) and \\(q\\) have the same sign, and because their sum is the positive number \\(" + b + "\\), both are positive. The pairs of positive integers with sum \\(" + b + "\\) are " + pairList(prs) + ", and their products are " + key.join(", ") + ". The positive integer values of \\(k\\) are <b>" + u3M(u3SetRaw(key)) + "</b>.";
      sig = { t: "kfac", arm: "const",shape:"constant term", b: b };
    } else {
      var sgn = pick([1, -1]), m2 = ri(6, 36), c2 = sgn * m2, P3 = u3PairsOf(m2);
      if (P3.length < 2 || P3.length > 3) return null;
      var contribs = P3.map(function (f) {
        return c2 > 0 ? { f: f, into: f[0] + f[1], out: f[1] - f[0] } : { f: f, into: f[1] - f[0], out: f[0] + f[1] };
      }).filter(function (x) { return x.into > 0; });
      key = u3SetArr(contribs.map(function (x) { return x.into; }));
      if (key.length < 2 || key.length > 3) return null;
      var lastC = contribs[contribs.length - 1];
      dMiss = key.filter(function (v) { return v !== lastC.into; });
      var byInto = contribs.slice().sort(function (x, y) { return x.into - y.into; }), swapped = null;
      for (var i = 0; i < byInto.length && !swapped; i++) {
        if (key.indexOf(byInto[i].out) < 0 && (c2 < 0 || byInto[i].out > 0)) swapped = byInto[i];
      }
      if (!swapped) return null;
      dSign = key.filter(function (v) { return v !== swapped.into; }).concat([swapped.out]);
      dExtra = key.concat([c2 > 0 ? m2 + 2 : m2]);
      prompt = "Find all positive integer values of \\(k\\) for which the trinomial \\(x^2 + kx " + (c2 > 0 ? "+ " + m2 : "- " + m2) + "\\) is factorable over the integers.";
      sol = (c2 > 0
        ? "The trinomial factors over the integers exactly when \\(k\\) is the sum of a factor pair of \\(" + m2 + "\\) or the negative of such a sum, since the two numbers in a pair are either both positive or both negative. The factor pairs of \\(" + m2 + "\\) are " + pairList(P3) + ", with sums " + P3.map(function (f) { return f[0] + f[1]; }).join(", ") + ". Only the positive sums answer the question."
        : "The trinomial factors over the integers exactly when it splits as \\((x + p)(x - q)\\) with \\(pq = " + m2 + "\\) and \\(k = p - q\\), or with the factors interchanged, which negates \\(k\\). The factor pairs of \\(" + m2 + "\\) are " + pairList(P3) + ", with differences " + P3.map(function (f) { return f[1] - f[0]; }).join(", ") + ". Only the positive differences answer the question.") +
        " The positive integer values of \\(k\\) are <b>" + u3M(u3SetRaw(key)) + "</b>.";
      sig = { t: "kfac", arm: "posonly",shape:"middle coefficient", c: c2 };
    }
    var raws = [u3SetRaw(key), u3SetRaw(dMiss), u3SetRaw(dSign), u3SetRaw(dExtra)];
    if (new Set(raws).size !== 4) return null;
    return { prompt: prompt, sol: sol, sig: sig, key: u3M(raws[0]), distr: [u3M(raws[1]), u3M(raws[2]), u3M(raws[3])] };
  }
  var arm = pick(["mid", "mid", "midneg", "midneg", "const", "posonly"]);
  var drawn = null, guard = 0;
  while (!drawn && guard < 80) { guard++; drawn = draw(arm); }
  return mcq(drawn.prompt, drawn.key, drawn.distr, drawn.sol, drawn.sig);
});

/* ---- Prior knowledge tranche entries (Nov 15, 2026) ----
   Borrowed verbatim from the feeder banks named in each entry's
   pkSrc (see the metadata pass at the end of this file), under the
   Math 1201 PK tranche spec. */
E("u3-pk-degree", 3, ["3.1"], 1, "gen", function(){
  var form=ri(0,2),a=0,b=0,c=0,deg=0;
  if(form===0){a=u4nz(-6,6);b=ri(-6,6);c=ri(-6,6);deg=2;}
  else if(form===1){b=u4nz(-8,8);c=ri(-8,8);deg=1;}
  else{c=u4nz(-9,9);deg=0;}
  var terms=(a!==0?1:0)+(b!==0?1:0)+(c!==0?1:0);
  var lead=a!==0?a:(b!==0?b:c);
  var cands=[{t:fmt(deg+1),fb:"That is one more than the highest power of x."},{t:fmt(terms),fb:"That counts the terms, not the highest power."},{t:fmt(Math.abs(lead)),fb:"That is a coefficient, not the highest power."},{t:fmt(deg+2),fb:"That is higher than any power in the expression."},{t:fmt(deg+3),fb:"That is higher than any power in the expression."}];
  var ds=u4pick3(fmt(deg),cands);
  var sol="The degree is the highest power of \\(x\\) in "+u4m(a,b,c)+". The highest power here gives degree <b>"+fmt(deg)+"</b>.";
  return mcq("What is the degree of "+u4m(a,b,c)+"?",{t:fmt(deg),fb:"Correct: the degree is the highest power of x."},ds,sol,{mode:"degree",form:form,a:a,b:b,c:c});
}, ["Look for the highest power of x in the expression.", "Find the term with the largest exponent; that exponent is the degree."]);
E("u3-pk-parts", 3, ["3.1"], 1, "gen", function(){
  var a=u4nz(-8,8),b=u4nz(-9,9),c=u4nz(-9,9);
  var mode=pick(["terms","coeffx","coeffx2","const"]);
  var qtext="",ans=0;
  if(mode==="terms"){qtext="How many terms does "+u4m(a,b,c)+" have?";ans=3;}
  else if(mode==="coeffx"){qtext="What is the coefficient of the \\(x\\) term in "+u4m(a,b,c)+"?";ans=b;}
  else if(mode==="coeffx2"){qtext="What is the coefficient of the \\(x^{2}\\) term in "+u4m(a,b,c)+"?";ans=a;}
  else{qtext="What is the constant term in "+u4m(a,b,c)+"?";ans=c;}
  var cands=[{t:fmt(a),fb:"That is the coefficient of the x squared term."},{t:fmt(b),fb:"That is the coefficient of the x term."},{t:fmt(c),fb:"That is the constant term."},{t:fmt(3),fb:"That is the number of terms."},{t:fmt(ans+1),fb:"That is one more than the value asked for."},{t:fmt(ans-1),fb:"That is one less than the value asked for."},{t:fmt(-ans),fb:"Watch the sign: that value has the wrong sign."},{t:fmt(ans+2),fb:"That is two more than the value asked for."}];
  var ds=u4pick3(fmt(ans),cands);
  var label=mode==="terms"?"number of terms":(mode==="coeffx"?"coefficient of the x term":(mode==="coeffx2"?"coefficient of the x squared term":"constant term"));
  var sol="In "+u4m(a,b,c)+", the "+label+" is <b>"+fmt(ans)+"</b>.";
  return mcq(qtext,{t:fmt(ans),fb:"Correct: you read that value straight from the expression."},ds,sol,{mode:mode,a:a,b:b,c:c});
}, ["Read the value straight from the written expression; no simplifying is needed.", "Point to the part named in the question, then read off its value."]);
E("u3-pk-add", 3, ["3.4"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var tri=ri(0,1)===1;
    var a1=tri?u4nz(-5,5):0,b1=u4nz(-8,8),c1=u4nz(-8,8);
    var a2=tri?ri(-5,5):0,b2=u4nz(-8,8),c2=u4nz(-8,8);
    var sa=a1+a2,sb=b1+b2,sc=c1+c2;
    var corr=u4m(sa,sb,sc);
    var ds=[{t:u4m(sa,sb,c1-c2),fb:"The constants were subtracted; addition keeps both signs as they are."},{t:u4m(sa,b1-b2,sc),fb:"The x coefficients were subtracted; addition keeps both signs as they are."},{t:u4m(sa,sb+sc,0),fb:"That folds the constant into the x term, but they are unlike terms."},{t:u4m(sa+a2,sb,sc),fb:"The x squared terms were handled twice; add each pair once."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Group the like terms: \\[ \\begin{aligned} ("+u4p(a1,b1,c1)+")+("+u4p(a2,b2,c2)+") &= ("+u4expr([[a1,"x^{2}"],[a2,"x^{2}"],[b1,"x"],[b2,"x"]])+")+("+u4expr([[c1,""],[c2,""]])+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] So the sum is <b>"+corr+"</b>.";
    return mcq("Add: \\(("+u4p(a1,b1,c1)+")+("+u4p(a2,b2,c2)+")\\)",{t:corr,fb:"Correct: like terms are added pair by pair."},ds,sol,{mode:tri?"add-tri":"add-bi",a1:a1,b1:b1,c1:c1,a2:a2,b2:b2,c2:c2,cr:3});
  }
  return mcq("Add: \\((3x+5)+(2x-4)\\)",{t:u4m(0,5,1),fb:"Correct: like terms are added pair by pair."},[{t:u4m(0,5,9),fb:"The constants were handled with the wrong sign."},{t:u4m(0,1,1),fb:"The x coefficients were subtracted instead of added."},{t:u4m(0,6,0),fb:"That folds the constant into the x term."}],"Grouping like terms gives <b>"+u4m(0,5,1)+"</b>.",{mode:"add-bi",cr:3});
}, ["Add matching parts: x squared with x squared, x with x, constants with constants.", "First add the two x coefficients, keeping both signs."]);
E("u3-pk-subtract", 3, ["3.4"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var tri=ri(0,1)===1;
    var a1=tri?u4nz(-5,5):0,b1=u4nz(-8,8),c1=u4nz(-8,8);
    var a2=tri?u4nz(-5,5):0,b2=u4nz(-8,8),c2=u4nz(-8,8);
    var sa=a1-a2,sb=b1-b2,sc=c1-c2;
    var corr=u4m(sa,sb,sc);
    var ds=[{t:u4m(a1+a2,b1+b2,c1+c2),fb:"That adds the second polynomial; subtraction must change every sign in it first."},{t:u4m(sa,sb,c1+c2),fb:"The constant sign was left unchanged; subtraction changes every sign in the second polynomial."},{t:u4m(sa,b1+b2,sc),fb:"The x term sign was left unchanged; subtraction changes every sign in the second polynomial."},{t:u4m(sa,sb+sc,0),fb:"That folds the constant into the x term, but they are unlike terms."}];
    if(!u4ok(corr,ds))continue;
    ds=ds.slice(0,3);
    var sol="Change every sign in the second polynomial, then add: \\[ \\begin{aligned} ("+u4p(a1,b1,c1)+")-("+u4p(a2,b2,c2)+") &= ("+u4p(a1,b1,c1)+")+("+u4p(-a2,-b2,-c2)+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] So the difference is <b>"+corr+"</b>.";
    return mcq("Subtract: \\(("+u4p(a1,b1,c1)+")-("+u4p(a2,b2,c2)+")\\)",{t:corr,fb:"Correct: every sign in the second polynomial changes, then like terms combine."},ds,sol,{mode:tri?"sub-tri":"sub-bi",a1:a1,b1:b1,c1:c1,a2:a2,b2:b2,c2:c2,cr:3});
  }
  return mcq("Subtract: \\((5x+3)-(2x-4)\\)",{t:u4m(0,3,7),fb:"Correct: every sign in the second polynomial changes, then like terms combine."},[{t:u4m(0,3,-1),fb:"The constant sign was left unchanged; subtraction changes every sign in the second polynomial."},{t:u4m(0,7,7),fb:"That adds the second polynomial instead of subtracting it."},{t:u4m(0,3,1),fb:"The constant sign change was applied the wrong way."}],"Changing signs then adding gives <b>"+u4m(0,3,7)+"</b>.",{mode:"sub-bi",cr:3});
}, ["Subtraction changes the sign of every term in the second polynomial before you combine.", "First rewrite the second polynomial with every sign flipped, then add like terms."]);
E("u3-pk-addsub-xy", 3, ["3.4"], 2, "gen", function(){
  for(var att=0;att<200;att++){
    var mode=ri(0,1);
    if(mode===0){
      var x1=u4nz(-7,7),y1=u4nz(-7,7),k1=ri(-7,7);
      var x2=u4nz(-7,7),y2=u4nz(-7,7),k2=ri(-7,7);
      var sub=ri(0,1)===1;
      var sx=sub?x1-x2:x1+x2,sy=sub?y1-y2:y1+y2,sk=sub?k1-k2:k1+k2;
      var corr=u4mxy(sx,sy,sk);
      var ds=[{t:u4mxy(sx,sub?y1+y2:y1-y2,sk),fb:sub?"The y sign was left unchanged; subtraction flips every sign in the second polynomial.":"The y coefficients were subtracted in an addition question."},{t:u4mxy(sx,sy,sub?k1+k2:k1-k2),fb:sub?"The constant sign was left unchanged; subtraction flips every sign in the second polynomial.":"The constants were subtracted in an addition question."},{t:u4mxy(sx+sy,0,sk),fb:"That combines the x and y terms, but they are unlike terms."}];
      if(!u4ok(corr,ds))continue;
      var op=sub?"-":"+",act=sub?"difference":"sum";
      var sol="Combine each kind of term on its own: the result is <b>"+corr+"</b>.";
      if(sub){sol="Change every sign in the second polynomial, then combine each kind of term on its own: \\[ \\begin{aligned} ("+u4pxy(x1,y1,k1)+")-("+u4pxy(x2,y2,k2)+") &= ("+u4pxy(x1,y1,k1)+")+("+u4pxy(-x2,-y2,-k2)+") \\\\ &= "+u4pxy(sx,sy,sk)+" \\end{aligned} \\] So the difference is <b>"+corr+"</b>.";}
      else{sol="Group the like terms: \\[ \\begin{aligned} ("+u4pxy(x1,y1,k1)+")+("+u4pxy(x2,y2,k2)+") &= ("+u4expr([[x1,"x"],[x2,"x"]])+")+("+u4expr([[y1,"y"],[y2,"y"]])+")+("+u4expr([[k1,""],[k2,""]])+") \\\\ &= "+u4pxy(sx,sy,sk)+" \\end{aligned} \\] So the sum is <b>"+corr+"</b>.";}
      return mcq((sub?"Subtract: \\((":"Add: \\((")+u4pxy(x1,y1,k1)+")"+op+"("+u4pxy(x2,y2,k2)+")\\)",{t:corr,fb:"Correct: x terms, y terms and constants are handled separately."},ds,sol,{mode:sub?"xy-sub":"xy-add",x1:x1,y1:y1,k1:k1,x2:x2,y2:y2,k2:k2});
    }else{
      var a=u4nz(-5,5),b=u4nz(-8,8),c=u4nz(-8,8);
      var d=ri(-5,5),e=-u4nz(2,8),f=-u4nz(2,8);
      var sa=a-d,sb=b-e,sc=c-f;
      var corr2=u4m(sa,sb,sc);
      var ds2=[{t:u4m(sa,b+e,sc),fb:"Subtracting a negative x term adds its value; the sign change step was missed."},{t:u4m(sa,sb,c+f),fb:"Subtracting a negative constant adds its value; the sign change step was missed."},{t:u4m(a+d,sb,sc),fb:"The x squared terms were added; this is a subtraction."}];
      if(!u4ok(corr2,ds2))continue;
      var sol2="Change every sign in the second polynomial, then add: \\[ \\begin{aligned} ("+u4p(a,b,c)+")-("+u4p(d,e,f)+") &= ("+u4p(a,b,c)+")+("+u4p(-d,-e,-f)+") \\\\ &= "+u4p(sa,sb,sc)+" \\end{aligned} \\] So the difference is <b>"+corr2+"</b>.";
      return mcq("Subtract: \\(("+u4p(a,b,c)+")-("+u4p(d,e,f)+")\\)",{t:corr2,fb:"Correct: subtracting a negative term adds its value."},ds2,sol2,{mode:"sub-neg",a:a,b:b,c:c,d:d,e:e,f:f});
    }
  }
  return mcq("Add: \\((2x+3y)+(x-2y)\\)",{t:u4mxy(3,1,0),fb:"Correct: x terms, y terms and constants are handled separately."},[{t:u4mxy(3,5,0),fb:"The y coefficients were handled with the wrong sign."},{t:u4mxy(4,1,0),fb:"That combines x and y terms, which are unlike."},{t:u4mxy(2,1,0),fb:"The x coefficients were not added."}],"Combining like terms gives <b>"+u4mxy(3,1,0)+"</b>.",{mode:"xy-add"});
}, ["Keep x terms, y terms and constants in separate groups; unlike terms stay separate.", "First combine the x coefficients, then do the same for the y coefficients."]);
E("u3-pk-multiply-monomial", 3, ["3.4"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    var mode=ri(0,2);
    if(mode===2){
      var b=u4nz(-7,7),c=u4nz(-8,8);
      var corr=u4m(b,c,0);
      var ds=[{t:u4m(0,b+c,0),fb:"Multiplying by x raises each power; the terms do not merge into one x term."},{t:u4m(b,0,0),fb:"That multiplies only the first term; x multiplies every term."},{t:u4m(-b,c,0),fb:"The first product has the wrong sign."},{t:u4m(b,-c,0),fb:"The second product has the wrong sign."}];
      if(!u4ok(corr,ds))continue;
      ds=ds.slice(0,3);
      var sol="Multiply every term by \\(x\\): \\[ \\begin{aligned} x("+u4p(0,b,c)+") &= x \\cdot "+u4expr([[b,"x"]])+" + x \\cdot ("+fmt(c)+") \\\\ &= "+u4p(b,c,0)+" \\end{aligned} \\] So the product is <b>"+corr+"</b>.";
      return mcq("Multiply: \\(x("+u4p(0,b,c)+")\\)",{t:corr,fb:"Correct: x multiplies every term and each power rises by one."},ds,sol,{mode:"x-times-bi",b:b,c:c,cr:3});
    }
    var k=pick([-5,-4,-3,-2,2,3,4,5]);
    var tri=mode===1;
    var a=tri?u4nz(-5,5):0,b2=u4nz(-7,7),c2=u4nz(-8,8);
    var corr2=u4m(k*a,k*b2,k*c2);
    var ds2=[{t:u4m(k*a,b2,c2),fb:"That multiplies only the first term; the monomial multiplies every term."},{t:u4m(k*a,k*b2,c2),fb:"The constant term was left unmultiplied; the monomial multiplies every term."},{t:u4m(k*a,k*b2,-k*c2),fb:"The constant product has the wrong sign."},{t:u4m(a+k,b2+k,c2+k),fb:"That adds the monomial to each coefficient; this question multiplies."}];
    if(!u4ok(corr2,ds2))continue;
    ds2=ds2.slice(0,3);
    var prts=[];if(a!==0)prts.push("("+u4expr([[k*a,"x^{2}"]])+")");prts.push("("+u4expr([[k*b2,"x"]])+")");prts.push("("+fmt(k*c2)+")");
    var sol2="Multiply every term by \\("+fmt(k)+"\\): \\[ \\begin{aligned} "+fmt(k)+"("+u4p(a,b2,c2)+") &= "+prts.join("+")+" \\\\ &= "+u4p(k*a,k*b2,k*c2)+" \\end{aligned} \\] So the product is <b>"+corr2+"</b>.";
    return mcq("Multiply: \\("+fmt(k)+"("+u4p(a,b2,c2)+")\\)",{t:corr2,fb:"Correct: the monomial multiplies every term."},ds2,sol2,{mode:tri?"const-times-tri":"const-times-bi",k:k,a:a,b:b2,c:c2,cr:3});
  }
  return mcq("Multiply: \\(3(2x+5)\\)",{t:u4m(0,6,15),fb:"Correct: the monomial multiplies every term."},[{t:u4m(0,6,5),fb:"The constant was left unmultiplied."},{t:u4m(0,5,15),fb:"The x term was left unmultiplied."},{t:u4m(0,6,-15),fb:"The constant product has the wrong sign."}],"Multiplying every term gives <b>"+u4m(0,6,15)+"</b>.",{mode:"const-times-bi",cr:3});
}, ["The monomial multiplies every term inside the brackets, not just the first one.", "First multiply the monomial by the first term, then by each remaining term."]);
E("u3-pk-divide-monomial", 3, ["3.4"], 1, "gen", function(){
  for(var att=0;att<200;att++){
    if(ri(0,1)===0){
      var a=u4nz(-7,7),b=u4nz(-8,8);
      var corr=u4m(0,a,b);
      var ds=[{t:u4m(a,b,0),fb:"Dividing by x lowers each power by one; the result has an x term and a constant."},{t:u4m(0,a,0),fb:"That divides only the first term; every term is divided by x."},{t:u4m(0,-a,b),fb:"The first quotient term has the wrong sign."},{t:u4m(0,a,-b),fb:"The second quotient term has the wrong sign."}];
      if(!u4ok(corr,ds))continue;
      ds=ds.slice(0,3);
      var sol="Divide every term by \\(x\\): \\[ \\begin{aligned} ("+u4p(a,b,0)+") \\div x &= "+u4expr([[a,"x^{2}"]])+" \\div x + "+u4expr([[b,"x"]])+" \\div x \\\\ &= "+u4p(0,a,b)+" \\end{aligned} \\] So the quotient is <b>"+corr+"</b>.";
      return mcq("Divide: \\(("+u4p(a,b,0)+") \\div x\\)",{t:corr,fb:"Correct: every term is divided and each power drops by one."},ds,sol,{mode:"div-x",a:a,b:b,cr:2});
    }
    var d=pick([-4,-3,-2,2,3,4,5]);
    var q1=ri(0,1)===1?u4nz(-5,5):0,q2=u4nz(-6,6),q3=u4nz(-6,6);
    var corr2=u4m(q1,q2,q3);
    var A=d*q1,B=d*q2,C=d*q3;
    var ds2=[{t:u4m(q1,q2,C),fb:"The constant term was left undivided; every term is divided."},{t:u4m(A-d,B-d,C-d),fb:"That subtracts the divisor from each coefficient; this question divides."},{t:u4m(q1,-q2,q3),fb:"The middle quotient term has the wrong sign."},{t:u4m(q1,q2,-q3),fb:"The constant quotient term has the wrong sign."}];
    if(!u4ok(corr2,ds2))continue;
    ds2=ds2.slice(0,3);
    var dparts=[];if(A!==0)dparts.push("("+u4expr([[A,"x^{2}"]])+") \\div ("+fmt(d)+")");dparts.push("("+u4expr([[B,"x"]])+") \\div ("+fmt(d)+")");dparts.push("("+fmt(C)+") \\div ("+fmt(d)+")");
    var sol2="Divide every term by \\("+fmt(d)+"\\): \\[ \\begin{aligned} ("+u4p(A,B,C)+") \\div ("+fmt(d)+") &= "+dparts.join(" + ")+" \\\\ &= "+u4p(q1,q2,q3)+" \\end{aligned} \\] So the quotient is <b>"+corr2+"</b>.";
    return mcq("Divide: \\(("+u4p(A,B,C)+") \\div ("+fmt(d)+")\\)",{t:corr2,fb:"Correct: every term is divided by the monomial."},ds2,sol2,{mode:"div-const",d:d,q1:q1,q2:q2,q3:q3,cr:2});
  }
  return mcq("Divide: \\((6x+9) \\div 3\\)",{t:u4m(0,2,3),fb:"Correct: every term is divided by the monomial."},[{t:u4m(0,2,9),fb:"The constant was left undivided."},{t:u4m(0,3,6),fb:"That subtracts the divisor from each coefficient."},{t:u4m(0,2,-3),fb:"The constant quotient has the wrong sign."}],"Dividing every term gives <b>"+u4m(0,2,3)+"</b>.",{mode:"div-const",cr:2});
}, ["Every term of the polynomial is divided by the monomial, one term at a time.", "First divide the first term, then divide each remaining term by the same monomial."]);

/* ---------- 3.9 + 3.11: which k makes it factorable? (L3, Route 2 Sketch 4) ---------- */
// Route 2 build, December 2, 2026. Sketch 4 from the extension plan,
// approved by Jason December 2, 2026 on the all-integers form: find
// every integer k for x^2 + kx + c, with the completeness of the
// list as part of the answer. The bank's u3-factorable-k is the
// Level 2 selected-response form of the enumeration, at 3.12; this
// entry is the written form, at 3.9/3.11, and its marking supports
// partial credit pair by pair plus the completeness argument
// (Jason's note on approval). Deals rotate the constant across
// values with differing factor-pair counts: square constants such
// as 9 and 25 give two pairs (the repeated pair included) and four
// values of k; 36 gives five pairs and ten values.
// LEVELBASIS: u3-factorable-k-cr=factoring a given trinomial is taught; determining every coefficient value for which factoring over the integers is possible, and proving the list complete, inverts the task
E("u3-factorable-k-cr",3,["3.9","3.11"],3,"gen",function(){
  var cs=[4,6,8,9,10,12,14,15,16,18,20,21,22,24,25,26,27,28,30,32,33,35,36];
  var c=pick(cs),P=u3PairsOf(c);
  var sums=P.map(function(f){return f[0]+f[1];});
  var ks=[];sums.forEach(function(s){ks.push(s,-s);});
  ks=u3SetArr(ks);
  var pairStr=P.map(function(f){return "("+f[0]+", "+f[1]+")";}).join(", ");
  var prompt="Find all integers \\(k\\) for which \\(x^2 + kx + "+c+"\\) can be factored over the integers. Show how you know you have found all of them. (3 marks)";
  var sol="The trinomial factors over the integers exactly when it splits as \\((x + p)(x + q)\\) with \\(pq = "+c+"\\) and \\(p + q = k\\). The factor pairs of \\("+c+"\\) are "+pairStr+". Their sums are "+sums.join(", ")+", and taking both members of a pair negative gives the further sums "+sums.map(function(s){return -s;}).join(", ")+". Every factorization comes from one of these pairs, and every pair gives a factorization: for example, \\(x^2 + "+sums[0]+"x + "+c+" = (x + "+P[0][0]+")(x + "+P[0][1]+")\\). No other pair of integers has product "+c+", so no other value of \\(k\\) is possible. The values of \\(k\\) are <b>"+u3M(u3SetRaw(ks))+"</b>. (Marking: credit is given pair by pair, one share for the two values of \\(k\\) from each factor pair, with the final share for the completeness argument that the factor pairs of "+c+" are exhausted.)";
  var asc=ks.join(", "),desc=ks.slice().reverse().join(", ");
  var answers=[asc,desc,"k = "+asc,"k="+asc,ks.join(","),ks.join(" ")];
  return textq(prompt,answers,sol,{c:c,ks:ks,pairs:P.length});
});

/* ============ 21. two-digit product, the missing partial product (3.1, L2) ============ */
// LEVELBASIS: u3-two-digit-missing=complete the four partial products of the tens-and-ones split, the numeric form of the binomial multiplication strategy (3.1)
E("u3-two-digit-missing", 3, ["3.1"], 2, "gen", function () {
  var p = 0, q = 0, a = 0, b = 0, parts = null, tries = 0;
  while (tries++ < 300) {
    p = ri(2, 6); q = ri(2, 6); a = ri(2, 9); b = ri(2, 9);
    parts = [100 * p * q, 10 * p * b, 10 * a * q, a * b];
    var seen = {}, ok = true;
    parts.forEach(function (v) { if (seen[v]) ok = false; seen[v] = 1; });
    if (ok) break;
  }
  var miss = ri(1, 2); /* one of the two cross partial products */
  var keyVal = parts[miss];
  var shown = parts.map(function (v, i) { return i === miss ? "?" : String(v); });
  var A = 10 * p + a, B = 10 * q + b, total = A * B;
  var candNums = [parts[3 - miss], miss === 1 ? p * b : a * q, a * b * 10, keyVal + 10, keyVal - 10, keyVal + 100, keyVal + 20, keyVal - 20, keyVal + 200, keyVal - 200, keyVal + 300, keyVal + 40];
  var seenD = {}, distr = [];
  /* Distractors keep the key's digit count, so no option stands
     out by length. */
  shuffle(candNums).forEach(function (n) { if (n !== keyVal && n > 0 && String(n).length === String(keyVal).length && !seenD[n]) { seenD[n] = 1; distr.push(n); } });
  for (var f2 = 30; distr.length < 3 && f2 < 900; f2 += 10) {
    [keyVal + f2, keyVal - f2].forEach(function (n) { if (distr.length < 3 && n !== keyVal && n > 0 && String(n).length === String(keyVal).length && !seenD[n]) { seenD[n] = 1; distr.push(n); } });
  }
  var opts = distr.slice(0, 3).concat([keyVal]).sort(function (x, y) { return x - y; });
  var prompt = "A student multiplies \\(" + A + "\\) by \\(" + B + "\\) by splitting each number into tens and ones: \\((" + (10 * p) + " + " + a + ")(" + (10 * q) + " + " + b + ")\\). The four partial products are " + shown.join(", ") + ", with one missing. What is the missing partial product?";
  var sol = "Splitting gives \\(" + A + " = " + (10 * p) + " + " + a + "\\) and \\(" + B + " = " + (10 * q) + " + " + b + "\\). Each part of one split multiplies each part of the other, the same four products that appear when two binomials are multiplied." +
    u3Alg(["(" + (10 * p) + " + " + a + ")(" + (10 * q) + " + " + b + ") &= " + parts.join(" + "), "&= " + total]) +
    "This matches \\(" + A + " \\times " + B + " = " + total + "\\). The missing partial product is <b>" + keyVal + "</b>.";
  return mcq(prompt, String(keyVal), opts.filter(function (n) { return n !== keyVal; }).map(String), sol,
    { t: "missing", p: p, q: q, a: a, b: b, miss: miss, ans: keyVal });
});

/* ============ 22. area model, record the multiplication symbolically (3.2, L2) ============ */
// LEVELBASIS: u3-area-model-record=read the pictured area model and record the multiplication of the two binomials symbolically (3.2)
E("u3-area-model-record", 3, ["3.2"], 2, "gen", function () {
  var a = ri(2, 6), b = ri(2, 7);
  while (b === a) b = ri(2, 7);
  var coeffs = [1, a + b, a * b];
  var keyRaw = u3PC(coeffs, "x");
  var prompt = "The pictured area model shows the multiplication of \\((x + " + a + ")(x + " + b + ")\\). Which expression records the total area of the model symbolically?";
  var sol = "Each cell of the model is one partial product: \\(x \\times x = x^2\\), \\(x \\times " + a + " = " + a + "x\\), \\(" + b + " \\times x = " + b + "x\\) and \\(" + b + " \\times " + a + " = " + (a * b) + "\\). Adding the four cell areas and combining the like terms records the multiplication symbolically." +
    u3Alg(["(x + " + a + ")(x + " + b + ") &= x^2 + " + a + "x + " + b + "x + " + (a * b), "&= " + keyRaw]) +
    "The symbolic record is <b>" + u3M(keyRaw) + "</b>.";
  var qq = mcq(prompt, u3M(keyRaw), u3DistrCoeffs(coeffs, "x", 3), sol, { t: "arearec", a: a, b: b });
  qq.figure = u3figArea(a, b, true);
  return qq;
});

/* ============ 23. area model, the product it represents (3.3, L2) ============ */
// LEVELBASIS: u3-area-model-factors=relate the four regions of an area model back to the two binomials being multiplied (3.3)
E("u3-area-model-factors", 3, ["3.3"], 2, "gen", function () {
  var a = ri(2, 6), b = ri(2, 7);
  while (b === a) b = ri(2, 7);
  var facs = [[1, a], [1, b]];
  var keyRaw = u3FacRaw("", facs, "x");
  var prompt = "The four regions of the pictured area model have areas \\(x^2\\), \\(" + a + "x\\), \\(" + b + "x\\) and \\(" + (a * b) + "\\). Which multiplication of two binomials does the model represent?";
  var sol = "The \\(x^2\\) region sits where an \\(x\\) piece of one side meets an \\(x\\) piece of the other side, so each side begins with \\(x\\). The \\(" + a + "x\\) region pairs the \\(x\\) piece of one side with a piece of length \\(" + a + "\\) on the other side, and the \\(" + b + "x\\) region pairs it with a piece of length \\(" + b + "\\); the corner region checks, since \\(" + a + " \\times " + b + " = " + (a * b) + "\\). One side is \\(x + " + a + "\\) and the other is \\(x + " + b + "\\), so the model represents the multiplication <b>" + u3M(keyRaw) + "</b>.";
  var qq = mcq(prompt, u3M(keyRaw), u3FacDistr("", facs, "x", [1, a + b, a * b], 3), sol, { t: "areafac", a: a, b: b });
  qq.figure = u3figArea(a, b, false);
  return qq;
});

/* ============ 24. verify by substitution, the verdict (3.5, L2) ============ */
// LEVELBASIS: u3-verify-verdict=carry out the substitution on both sides of a claimed identity and judge the claim from the two values (3.5)
E("u3-verify-verdict", 3, ["3.5"], 2, "gen", function () {
  var b = u3Nz(-8, 8), c = u3Nz(-8, 8);
  var B = b + c, C = b * c;
  var bad = Math.random() < 0.5, Bp = B, Cp = C;
  if (bad) { if (Math.random() < 0.5) Bp = B + pick([-2, -1, 1, 2]); else Cp = C + pick([-3, -1, 1, 3]); }
  var v = ri(-3, 5);
  var L = (v + b) * (v + c), R = v * v + Bp * v + Cp;
  var fac1 = u3Par([1, b], "x"), fac2 = u3Par([1, c], "x");
  var claim = u3PC([1, Bp, Cp], "x");
  function stmt(lv, rv, concl) {
    return "When \\(x = " + v + "\\), the left side is \\(" + lv + "\\) and the right side is \\(" + rv + "\\), so " + concl + ".";
  }
  var key, distr;
  if (L === R) {
    key = stmt(L, R, "the substitution supports the claim");
    distr = [stmt(L, R, "the claim is proven true for every value of \\(x\\)"),
             stmt(L + pick([-2, 2]), R, "the substitution supports the claim"),
             stmt(L, R + pick([-3, 3]), "the claim is false")];
  } else {
    key = stmt(L, R, "the claim is false");
    distr = [stmt(R, L, "the claim is false"),
             stmt(L, R, "the substitution supports the claim"),
             stmt(L + pick([-2, 2]), R, "the claim is false")];
  }
  function sgnT(n, s) { return (n < 0 ? " - " + (-n) : " + " + n) + s; }
  var prompt = "A student claims that \\(" + fac1 + fac2 + " = " + claim + "\\). The claim is tested by substituting \\(x = " + v + "\\). Which statement gives the correct result of the test?";
  var sub1 = "(" + v + (b < 0 ? " - " + (-b) : " + " + b) + ")(" + v + (c < 0 ? " - " + (-c) : " + " + c) + ")";
  var sol = "Substitute \\(x = " + v + "\\) into each side of the claim separately." +
    u3Alg(["\\text{left side} &= " + sub1 + " = " + L,
           "\\text{right side} &= (" + v + ")^2" + sgnT(Bp, "(" + v + ")") + sgnT(Cp, "") + " = " + R]) +
    (L === R
      ? "The two sides give the same value, so this substitution supports the claim; a single value checks a claim but does not prove it for every \\(x\\). "
      : "The two sides give different values, so the claim is false. ") +
    "The correct statement is <b>" + key + "</b>";
  return mcq(prompt, key, distr, sol, { t: "verifyv", b: b, c: c, v: v, L: L, R: R });
});

/* ============ 25. the multiplication strategy, one coefficient (3.6, L2) ============ */
// LEVELBASIS: u3-strategy-coefficient=apply the each-term-by-each-term strategy to a binomial by a trinomial and collect the pairings that build one chosen term (3.6)
E("u3-strategy-coefficient", 3, ["3.6"], 2, "gen", function () {
  var a1 = ri(1, 3), a0 = u3Nz(-6, 6);
  var b2 = ri(1, 3), b1 = u3Nz(-6, 6), b0 = u3Nz(-7, 7);
  var A = [a1, a0], B = [b2, b1, b0];
  /* The x^2 coefficient collects the x-by-x pairing and the
     constant-by-x^2 pairing: a1*b1 + a0*b2. */
  var keyVal = a1 * b1 + a0 * b2;
  var candNums = [a1 * b0 + a0 * b1, a1 * b1, a0 * b2, a1 * b0, a0 * b1, a1 * b0 + a0 * b1 + a1 * b1, a0 * b0, keyVal + 1, keyVal - 1, keyVal + 2, keyVal - 2, keyVal + 11, keyVal - 11];
  var seenD = {}, distr = [];
  /* Distractors keep the key's character count, so no option
     stands out by length. */
  shuffle(candNums).forEach(function (n) { if (n !== keyVal && String(n).length === String(keyVal).length && !seenD[n]) { seenD[n] = 1; distr.push(n); } });
  for (var f3 = 3; distr.length < 3 && f3 < 90; f3++) {
    [keyVal + f3, keyVal - f3].forEach(function (n) { if (distr.length < 3 && n !== keyVal && String(n).length === String(keyVal).length && !seenD[n]) { seenD[n] = 1; distr.push(n); } });
  }
  var opts = distr.slice(0, 3).concat([keyVal]).sort(function (x, y) { return x - y; });
  function sgnN(n) { return n < 0 ? "(" + n + ")" : String(n); }
  var prompt = "The product \\(" + u3Par(A, "x") + u3Par(B, "x") + "\\) is multiplied out using the strategy of multiplying each term of one factor by each term of the other. What is the coefficient of \\(x^2\\) in the product?";
  var partials = u3Mul(u3TermsOf(A, "x"), u3TermsOf(B, "x"));
  var sol = "The strategy gives six partial products, one for each pairing of a term of the first factor with a term of the second." +
    u3Alg([u3Par(A, "x") + u3Par(B, "x") + " &= " + u3StrSeq(partials), "&= " + u3PC(u3Conv(A, B), "x")]) +
    "The \\(x^2\\) term is built from exactly two of the pairings: \\(" + a1 + "x \\times " + sgnN(b1) + "x = " + (a1 * b1) + "x^2\\) and \\(" + sgnN(a0) + " \\times " + b2 + "x^2 = " + (a0 * b2) + "x^2\\). Adding the two, the coefficient of \\(x^2\\) is <b>" + keyVal + "</b>.";
  return mcq(prompt, String(keyVal), opts.filter(function (n) { return n !== keyVal; }).map(String), sol,
    { t: "coef2", A: A, B: B, ans: keyVal });
});

/* ============ 26. identify the error in a multiplication (3.7, L2) ============ */
// LEVELBASIS: u3-mult-error-identify=name the specific flaw in a shown expansion, judged against the correct product (3.7)
E("u3-mult-error-identify", 3, ["3.7"], 2, "gen", function () {
  var etype = pick(["omit", "coeff", "sign", "square"]);
  var a = 0, b = 0, S = 0, P = 0, shown = null, tries = 0;
  while (tries++ < 300) {
    a = u3Nz(-7, 7); if (Math.abs(a) < 2) continue;
    if (etype === "square") b = a;
    else { b = u3Nz(-7, 7); if (Math.abs(b) < 2 || b === a) continue; }
    S = a + b; P = a * b;
    if (S === 0) continue;
    var sh;
    if (etype === "omit") sh = [1, 0, P];
    else if (etype === "coeff") sh = [1, S + a, P];
    else if (etype === "sign") sh = [1, S, -P];
    else sh = [1, 0, a * a];
    if (sh[1] === S && sh[2] === P) continue;        /* the shown work would be correct */
    if (etype === "coeff" && sh[1] === 0) continue; /* would read as the omit case */
    if (etype === "omit" && S + a === 0) continue;  /* would read as the coeff case */
    shown = sh; break;
  }
  var facStr = etype === "square" ? u3Par([1, a], "x") + "^2" : u3Par([1, a], "x") + u3Par([1, b], "x");
  var shownStr = u3PC(shown, "x");
  var omitStmt = "Only the first and last terms were multiplied: the cross products \\(" + a + "x\\) and \\(" + b + "x\\) are missing from the work.";
  var coeffStmt = "The cross product \\(" + a + "x\\) was counted twice, so the middle term came out as \\(" + (S + a) + "x\\) instead of \\(" + S + "x\\).";
  var signStmt = "The constant term has the wrong sign: \\((" + a + ")(" + b + ") = " + P + "\\), not \\(" + (-P) + "\\), and every other term in the work is correct.";
  var squareStmt = "The binomial was squared term by term, giving the sum of the squares of its terms, as if \\(" + u3Par([1, a], "x") + "^2\\) meant \\(" + u3PC([1, 0, a * a], "x") + "\\).";
  var addedStmt = "The student added the terms of the binomial instead of multiplying the binomial by itself.";
  var stmts = { omit: omitStmt, coeff: coeffStmt, sign: signStmt, square: squareStmt };
  var key = stmts[etype];
  var distr = etype === "square"
    ? [signStmt, coeffStmt, addedStmt]
    : ["omit", "coeff", "sign", "square"].filter(function (t) { return t !== etype; }).map(function (t) { return stmts[t]; });
  var prose = {
    omit: "only the first and last terms were multiplied, so the cross products \\(" + a + "x\\) and \\(" + b + "x\\) never appear",
    coeff: "the cross product \\(" + a + "x\\) was counted twice, giving a middle term of \\(" + (S + a) + "x\\) instead of \\(" + S + "x\\)",
    sign: "the constant term took the wrong sign: \\((" + a + ")(" + b + ") = " + P + "\\), not \\(" + (-P) + "\\)",
    square: "the binomial was squared term by term; squaring a binomial means multiplying it by itself, which produces a cross term"
  }[etype];
  var partials = u3Mul(u3TermsOf([1, a], "x"), u3TermsOf([1, b], "x"));
  var prompt = "A student expands \\(" + facStr + "\\) as shown. The work contains one error. \\[ " + facStr + " = " + shownStr + " \\] Which statement identifies the error?";
  var sol = "The error: " + prose + ". Correct work:" +
    u3Alg([facStr + " &= " + u3StrSeq(partials), "&= " + u3PC([1, S, P], "x")]) +
    "The statement that identifies the error is <b>" + key + "</b>";
  return mcq(prompt, key, distr, sol, { t: "multerr", etype: etype, a: a, b: b });
});

/* ============ 27. check a factoring by expanding it (3.8, L2) ============ */
// LEVELBASIS: u3-factor-expand-check=expand given factors and compare with the polynomial, using multiplication as the inverse of factoring (3.8)
E("u3-factor-expand-check", 3, ["3.8"], 2, "gen", function () {
  var p = u3Nz(-8, 8), q = u3Nz(-8, 8), tries = 0;
  while ((q === p || p + q === 0) && tries++ < 60) { q = u3Nz(-8, 8); }
  var B = p + q, C = p * q;
  var flaw = pick(["none", "sum", "prod", "sign"]);
  var Bp = B, Cp = C;
  if (flaw === "sum") Bp = B + pick([-3, -2, -1, 1, 2, 3]);
  if (flaw === "prod") Cp = C + pick([-4, -2, -1, 1, 2, 4]);
  if (flaw === "sign") Bp = -B;
  var poly = u3PC([1, Bp, Cp], "x");
  var facs = [[1, p], [1, q]];
  var facRaw = u3FacRaw("", facs, "x");
  var keyRaw = u3PC([1, B, C], "x");
  var seenD = {}, distr = [];
  function addD(s) { if (s !== u3M(keyRaw) && !seenD[s]) { seenD[s] = 1; distr.push(s); } }
  if (flaw !== "none") addD(u3M(poly));
  u3DistrCoeffs([1, B, C], "x", 4).forEach(addD);
  var partials = u3Mul(u3TermsOf([1, p], "x"), u3TermsOf([1, q], "x"));
  var prompt = "A student claims that \\(" + poly + " = " + facRaw + "\\). Factoring and multiplying are inverse processes, so expanding the factors checks the claim. Which expression is the expansion of \\(" + facRaw + "\\)?";
  var verdict = flaw === "none"
    ? "The expansion is identical to the given polynomial, so the claim is correct. "
    : "The expansion differs from the given polynomial in the " + { sum: "middle term", prod: "constant term", sign: "sign of the middle term" }[flaw] + ", so the claim is not correct. ";
  var sol = "Multiply each term of the first factor by each term of the second." +
    u3Alg([facRaw + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    verdict +
    "The expansion is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), distr.slice(0, 3), sol, { t: "expcheck", p: p, q: q, flaw: flaw });
});

/* ============ 28. identify the error in a factorization (3.13, L2) ============ */
// LEVELBASIS: u3-factor-error-identify=name the specific flaw in a shown factorization, judged against the pair that satisfies both the sum and the product (3.13)
E("u3-factor-error-identify", 3, ["3.13"], 2, "gen", function () {
  var etype = pick(["sum", "prod", "sign", "square"]);
  if (etype === "square") {
    var r = ri(3, 9);
    var polyS = u3PC([1, 0, -r * r], "x");
    var shownS = u3FacRaw("", [[1, -r], [1, -r]], "x");
    var keyS = "The factors are identical, but a difference of squares needs two factors that differ only in sign.";
    var distrS = [
      "The factors use a pair that multiplies to \\(" + (-r * r) + "\\) but adds to \\(" + (-2 * r) + "\\), not \\(0\\), so the middle term does not cancel.",
      "The factors use a pair that adds to \\(0\\) but multiplies to \\(" + (r * r) + "\\), not \\(" + (-r * r) + "\\), so the constant term comes out positive.",
      "The polynomial is a perfect-square trinomial, so its two factors should be identical, as in a squared binomial."];
    var promptSq = "A student factors \\(" + polyS + "\\) as shown. The work contains one error. \\[ " + polyS + " = " + shownS + " \\] Which statement identifies the error?";
    var solSq = "The error: \\(" + shownS + "\\) expands to \\(" + u3PC([1, -2 * r, r * r], "x") + "\\), which has a middle term and a positive constant. A difference of squares is the case where the middle coefficient is \\(0\\), so the factors must be opposites and their middle terms must cancel." +
      u3Alg([polyS + " &= " + u3FacRaw("", [[1, r], [1, -r]], "x")]) +
      "The statement that identifies the error is <b>" + keyS + "</b>";
    return mcq(promptSq, keyS, distrS, solSq, { t: "facerr", etype: "square", r: r });
  }
  var p = 0, q = 0, B = 0, C = 0, wrongSum = null, dUse = 0, tries = 0;
  while (tries++ < 400) {
    p = u3Nz(-11, 11); q = u3Nz(-11, 11);
    if (Math.abs(p) < 2 || Math.abs(q) < 2 || p === q) continue;
    B = p + q; C = p * q;
    if (B === 0) continue;
    var sumsSeen = {}, alt = null;
    for (var dv = 1; dv <= Math.abs(C); dv++) {
      if (C % dv !== 0) continue;
      [[dv, C / dv], [-dv, -C / dv]].forEach(function (pr) {
        sumsSeen[pr[0] + pr[1]] = pr;
        /* The wrong-sum pair must not be the correct pair, nor the
           sign-reversed pair (that deal belongs to the sign type,
           and its statement would also be true here). */
        if (pr[0] + pr[1] !== B && !(pr[0] === p && pr[1] === q) && !(pr[0] === q && pr[1] === p)
          && !(pr[0] === -p && pr[1] === -q) && !(pr[0] === -q && pr[1] === -p)) alt = pr;
      });
    }
    if (!alt) continue;
    var dOk = 0;
    [1, -1, 2, -2].forEach(function (d) {
      if (d !== q - p && p + d !== 0 && q - d !== 0 && !dOk) dOk = d;
    });
    if (!dOk) continue;
    wrongSum = alt; dUse = dOk; break;
  }
  var poly = u3PC([1, B, C], "x");
  var facRaw = u3FacRaw("", [[1, p], [1, q]], "x");
  var sumStmt = "The factors use a pair that multiplies to \\(" + C + "\\) but adds to \\(" + (wrongSum[0] + wrongSum[1]) + "\\), not \\(" + B + "\\), so the middle term is wrong.";
  var prodStmt = "The factors use a pair that adds to \\(" + B + "\\) but multiplies to \\(" + ((p + dUse) * (q - dUse)) + "\\), not \\(" + C + "\\), so the constant term is wrong.";
  var signStmt = "Both signs in the factors are reversed, which flips the sign of the middle term.";
  var squareStmt = "The polynomial is a perfect-square trinomial, so the factors should be identical.";
  var shownFac, key, prose;
  if (etype === "sum") {
    shownFac = u3FacRaw("", [[1, wrongSum[0]], [1, wrongSum[1]]], "x");
    key = sumStmt;
    prose = "the pair \\(" + wrongSum[0] + "\\) and \\(" + wrongSum[1] + "\\) multiplies to \\(" + C + "\\) but adds to \\(" + (wrongSum[0] + wrongSum[1]) + "\\), not \\(" + B + "\\); the pair that does both is \\(" + p + "\\) and \\(" + q + "\\)";
  } else if (etype === "prod") {
    shownFac = u3FacRaw("", [[1, p + dUse], [1, q - dUse]], "x");
    key = prodStmt;
    prose = "the pair \\(" + (p + dUse) + "\\) and \\(" + (q - dUse) + "\\) adds to \\(" + B + "\\) but multiplies to \\(" + ((p + dUse) * (q - dUse)) + "\\), not \\(" + C + "\\); the pair that does both is \\(" + p + "\\) and \\(" + q + "\\)";
  } else {
    shownFac = u3FacRaw("", [[1, -p], [1, -q]], "x");
    key = signStmt;
    prose = "the numbers \\(" + p + "\\) and \\(" + q + "\\) are right but both signs are reversed: \\(" + shownFac + "\\) expands to a middle term of \\(" + (-B) + "x\\), not \\(" + B + "x\\)";
  }
  var stmts = { sum: sumStmt, prod: prodStmt, sign: signStmt };
  var distr = ["sum", "prod", "sign"].filter(function (t) { return t !== etype; }).map(function (t) { return stmts[t]; });
  distr.push(squareStmt);
  var prompt = "A student factors \\(" + poly + "\\) as shown. The work contains one error. \\[ " + poly + " = " + shownFac + " \\] Which statement identifies the error?";
  var sol = "The error: " + prose + ". Correct work:" +
    u3Alg([poly + " &= " + facRaw]) +
    "The statement that identifies the error is <b>" + key + "</b>";
  return mcq(prompt, key, distr, sol, { t: "facerr", etype: etype, p: p, q: q });
});

/* ============ 29. difference of squares after a common factor (3.14, L2) ============ */
// LEVELBASIS: u3-diff-squares-gcf=extract a common factor, then factor the difference of squares as the b = 0 case of trinomial factoring (3.14)
E("u3-diff-squares-gcf", 3, ["3.14"], 2, "gen", function () {
  /* Widened Dec 10, 2026 under Jason's level criterion (factoring a
     GCF and then a difference of squares is Level 2 work). The
     original family below deals a common factor of 2 to 7 leaving
     a monic difference of squares in one variable; it did not cover
     the GCF-bearing deals the Level 1 u3-diff-squares entry gave
     up the same day, whose greatest common factors are perfect
     squares (4, 9, 16, 25), whose reduced difference of squares
     can be nonmonic, and which include two-variable forms. Only 6
     of those 32 prompts were already reachable here. The pure and
     two-variable families now deal exactly that given-up space,
     the GCF-bearing pairs of the Level 1 entry's old ranges, so
     the combined Level 1 and Level 2 space is the pre-split space
     with nothing lost and no new entry, pool or census change. */
  var family = pick(["monic", "monic", "pure", "pure", "twovar"]);
  if (family === "twovar") {
    var a0 = ri(1, 4), b0 = ri(1, 6), triesT = 0;
    while (u3GCD(a0, b0) === 1 && triesT++ < 400) { a0 = ri(1, 4); b0 = ri(1, 6); }
    return u3DiffSquaresQ("twovar", a0, b0, "x");
  }
  if (family === "pure") {
    var vp = pick(["x", "y"]);
    var a2 = ri(1, 5), b2 = ri(1, 9), triesP = 0;
    while (u3GCD(a2, b2) === 1 && triesP++ < 400) { a2 = ri(1, 5); b2 = ri(1, 9); }
    return u3DiffSquaresQ("pure", a2, b2, vp);
  }
  var v = pick(["x", "y"]);
  var g = ri(2, 7), a = ri(2, 6);
  var coeffs = [g, 0, -g * a * a];
  var poly = u3PC(coeffs, v);
  var facs = [[1, a], [1, -a]];
  var keyRaw = g + u3FacRaw("", facs, v);
  var noG = u3M(u3FacRaw("", facs, v));
  var seenD = {}, distr = [noG];
  seenD[noG] = 1;
  u3FacDistr(String(g), facs, v, [1, 0, -a * a], 4).forEach(function (s) {
    if (s !== u3M(keyRaw) && !seenD[s] && distr.length < 3) { seenD[s] = 1; distr.push(s); }
  });
  var prompt = "Factor the polynomial \\(" + poly + "\\) completely.";
  var sol = "First remove the greatest common factor, \\(" + g + "\\). Taking it out leaves a difference of squares." +
    u3Alg([poly + " &= " + g + "(" + v + "^2 - " + (a * a) + ")", "&= " + keyRaw]) +
    "Inside the brackets, the trinomial \\(" + v + "^2 + 0" + v + " - " + (a * a) + "\\) has middle coefficient \\(0\\): a pair of numbers multiplying to \\(-" + (a * a) + "\\) and adding to \\(0\\) must be opposites, \\(" + a + "\\) and \\(-" + a + "\\), which is why a difference of squares is the \\(b = 0\\) case of trinomial factoring. The factored form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), distr, sol, { t: "facg", g: g, a: a, v: v });
});

/* PK tranche metadata pass for Unit 3. The tranche's own entries are flagged here.  */
var PKT_U3_FOR=["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","3.11","3.12","3.13","3.14"];
var PKT_U3={
 "u3-pk-degree":{src:"math-9:8.14",group:"polynomial-language"},
 "u3-pk-parts":{src:"math-9:8.14",group:"polynomial-language"},
 "u3-pk-add":{src:"math-9:8.6",group:"polynomial-operations"},
 "u3-pk-subtract":{src:"math-9:8.7",group:"polynomial-operations"},
 "u3-pk-addsub-xy":{src:"math-9:8.11",group:"polynomial-operations"},
 "u3-pk-multiply-monomial":{src:"math-9:8.8",group:"polynomial-operations"},
 "u3-pk-divide-monomial":{src:"math-9:8.9",group:"polynomial-operations"}
};
BANK.forEach(function(e){var t=PKT_U3[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=PKT_U3_FOR.slice();e.pkGroup=t.group;}});
