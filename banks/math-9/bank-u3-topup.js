// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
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
// BIMODAL: u3-evaluate-power-neg=a
// BIMODAL: u3-power-model-var=b
// BIMODAL: u3-zero-pattern=a
// BIMODAL: u3-paren-powers-set=a
// BIMODAL: u3-error-two-laws=a
// Level 2 lane build, December 3, 2026: bimodal classes for the same
// six entries (u3-evaluate-two-bases was numeric response then and
// carried CR marks only, like u3-two-laws-evaluate).
// BIMODAL: u3-cube-volume-face=b
// BIMODAL: u3-expansion-value=b
// BIMODAL: u3-repeated-to-value=b
// BIMODAL: u3-pattern-then-sum=a
// BIMODAL: u3-test-the-claim=b
// December 16, 2026 (Edit H): u3-evaluate-two-bases converted from
// numeric response to multiple choice and registered class a bimodal
// the same day, so its CR marks now ride on the twin.
// BIMODAL: u3-evaluate-two-bases=a
// Bimodal completion, December 16, 2026 (Jason's approval): the
// Unit 3 bimodal identification is completed in this file by
// registering u3-laws-mixed-eval and u3-two-laws-context (both
// converted from numeric response December 16, 2026 and not covered
// by the November 20 classification), by the split entries
// u3-repeated-product-form and u3-power-from-product below, and by
// two entries authored December 16, 2026 and registered from birth,
// u3-zero-exponent-arises and u3-error-like-powers.
// CRMARKS: u3-laws-mixed-eval=3
// CRMARKS: u3-two-laws-context=2
// CRMARKS: u3-repeated-product-form=2
// CRMARKS: u3-power-from-product=2
// CRMARKS: u3-zero-exponent-arises=3
// CRMARKS: u3-error-like-powers=3
// BIMODAL: u3-laws-mixed-eval=a
// BIMODAL: u3-two-laws-context=a
// BIMODAL: u3-repeated-product-form=a
// BIMODAL: u3-power-from-product=a
// BIMODAL: u3-zero-exponent-arises=a
// BIMODAL: u3-error-like-powers=b
// Math 9 Unit 3 top-up tranche (November 7, 2026) question bank
// Cut verbatim from the standalone bank source
// (math-9-review/bank-src.js, lines 1847 to 2327).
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
  if (d === 1) return fmt(n);
  if (n < 0) return "\\(-\\frac{" + (-n) + "}{" + d + "}\\)";
  return "\\(\\frac{" + n + "}{" + d + "}\\)";
}
function u3tFracInner(n, d) { return "\\frac{" + n + "}{" + d + "}"; }
var u3tFracs = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [2, 7], [3, 7], [1, 8], [3, 8]];
var u3tFracsSmall = [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5]];

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-two-laws-context
// Split, December 16, 2026 (November 20, 2026 classification
// residue ruling): of this entry's three stems, only the "What is
// ... written as" stem is strippable, so this entry now deals that
// stem only and is registered bimodal class a (see the header
// manifest). The two choice-referencing stems move to
// u3-repeated-product-form-choice directly below, which carries no
// bimodal registration.
E("u3-repeated-product-form", 3, ["3.6"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, powerInner, altFactor, altFb;
  var e = ri(2, 4);
  if (mode === "neg") {
    var b = ri(2, 9);
    factor = "(-" + b + ")";
    powerInner = "(-" + b + ")^{" + e + "}";
    altFactor = "(" + b + ")";
    altFb = "That drops the negative sign from each factor. The base is negative.";
  } else if (mode === "frac") {
    var f = pick(u3tFracs);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    powerInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f[1], f[0]) + ")";
    altFb = "That swaps the top and bottom of the fraction base.";
  } else {
    var f2 = pick(u3tFracsSmall);
    e = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    powerInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f2[0], f2[1]) + ")";
    altFb = "That drops the negative sign from each factor. The base is negative.";
  }
  var correct = u3tMult(factor, e);
  var pool = [
    { t: u3tMult(factor, e + 1), fb: "That uses one factor too many. Count the exponent." },
    { t: u3tMult(factor, e - 1), fb: "That uses one factor too few. Count the exponent." },
    { t: u3tMult(altFactor, e), fb: altFb },
    { t: "\\(" + factor + "\\times " + e + "\\)", fb: "That multiplies the base by the exponent once. A power repeats the base as a factor." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) { if (!seen[pool[i].t]) { seen[pool[i].t] = 1; ds.push(pool[i]); } }
  var stem = "What is \\(" + powerInner + "\\) written as repeated multiplication?";
  return mcq(stem,
    { t: correct, fb: "Correct. The whole base, sign and all, repeats as many times as the exponent says." }, ds,
    "The base is \\(" + factor + "\\) and the exponent is \\(" + e + "\\), so write the base as a factor \\(" + e + "\\) times: \\[ \\begin{aligned} " + powerInner + " &= " + correct.replace("\\(", "").replace("\\)", "") + " \\end{aligned} \\] So the repeated multiplication is <b>" + correct + "</b>.",
    { mode: "topup-repeated-" + mode, e: e });
}, ["The exponent tells you how many times the whole base appears as a factor.", "Write the base down exactly as it appears, brackets and sign included, then repeat it."]);

// The choice-referencing half of the December 16, 2026 split of
// u3-repeated-product-form (November 20, 2026 classification residue
// ruling): the same generator, dealing only the two stems that point
// at the choices. No bimodal registration.
E("u3-repeated-product-form-choice", 3, ["3.6"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, powerInner, altFactor, altFb;
  var e = ri(2, 4);
  if (mode === "neg") {
    var b = ri(2, 9);
    factor = "(-" + b + ")";
    powerInner = "(-" + b + ")^{" + e + "}";
    altFactor = "(" + b + ")";
    altFb = "That drops the negative sign from each factor. The base is negative.";
  } else if (mode === "frac") {
    var f = pick(u3tFracs);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    powerInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f[1], f[0]) + ")";
    altFb = "That swaps the top and bottom of the fraction base.";
  } else {
    var f2 = pick(u3tFracsSmall);
    e = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    powerInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + e + "}";
    altFactor = "(" + u3tFracInner(f2[0], f2[1]) + ")";
    altFb = "That drops the negative sign from each factor. The base is negative.";
  }
  var correct = u3tMult(factor, e);
  var pool = [
    { t: u3tMult(factor, e + 1), fb: "That uses one factor too many. Count the exponent." },
    { t: u3tMult(factor, e - 1), fb: "That uses one factor too few. Count the exponent." },
    { t: u3tMult(altFactor, e), fb: altFb },
    { t: "\\(" + factor + "\\times " + e + "\\)", fb: "That multiplies the base by the exponent once. A power repeats the base as a factor." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) { if (!seen[pool[i].t]) { seen[pool[i].t] = 1; ds.push(pool[i]); } }
  var stem = pick([
    "Which repeated multiplication is equal to \\(" + powerInner + "\\)?",
    "Express \\(" + powerInner + "\\) as a repeated multiplication. Which choice shows it?"
  ]);
  return mcq(stem,
    { t: correct, fb: "Correct. The whole base, sign and all, repeats as many times as the exponent says." }, ds,
    "The base is \\(" + factor + "\\) and the exponent is \\(" + e + "\\), so write the base as a factor \\(" + e + "\\) times: \\[ \\begin{aligned} " + powerInner + " &= " + correct.replace("\\(", "").replace("\\)", "") + " \\end{aligned} \\] So the repeated multiplication is <b>" + correct + "</b>.",
    { mode: "topup-repeated-choice-" + mode, e: e });
}, ["The exponent tells you how many times the whole base appears as a factor.", "Write the base down exactly as it appears, brackets and sign included, then repeat it."]);

// Split, December 16, 2026 (November 20, 2026 classification
// residue ruling): of this entry's three stems, only the "What is
// ... written as" stem is strippable, so this entry now deals that
// stem only and is registered bimodal class a (see the header
// manifest). The two choice-referencing stems move to
// u3-power-from-product-choice directly below its entry, which
// carries no bimodal registration.
E("u3-power-from-product", 3, ["3.7"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, correctInner, ds;
  if (mode === "neg") {
    var b = ri(2, 9), c = ri(2, 5);
    while (b === c) { b = ri(2, 9); }
    factor = "(-" + b + ")";
    correctInner = "(-" + b + ")^{" + c + "}";
    ds = [
      { t: "\\((-" + c + ")^{" + b + "}\\)", fb: "That swaps the base value and the count of factors." },
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "That drops the negative sign from the base." },
      { t: "\\((-" + b + ")^{" + (c + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." }
    ];
  } else if (mode === "frac") {
    var f = pick(u3tFracs), c2 = ri(2, 4);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    correctInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + c2 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f[1], f[0]) + ")^{" + c2 + "}\\)", fb: "That swaps the top and bottom of the fraction base." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 - 1) + "}\\)", fb: "That subtracts one from the exponent. Count the factors shown." }
    ];
    var cc = c2;
  } else {
    var f2 = pick(u3tFracsSmall), c3 = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    correctInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}\\)", fb: "That drops the negative sign from the base." },
      { t: "\\((-" + u3tFracInner(f2[0], f2[1]) + ")^{" + (c3 + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
      { t: "\\((-" + u3tFracInner(f2[1], f2[0]) + ")^{" + c3 + "}\\)", fb: "That swaps the top and bottom of the fraction base." }
    ];
    var cc2 = c3;
  }
  var count = (mode === "neg") ? c : (mode === "frac" ? cc : cc2);
  var shown = u3tMult(factor, count);
  var stem = "What is " + shown + " written as a single power?";
  return mcq(stem,
    { t: "\\(" + correctInner + "\\)", fb: "Correct. The repeated factor is the base and the count of factors is the exponent." }, ds,
    "There are \\(" + count + "\\) factors, and each factor is \\(" + factor + "\\), so the power is \\(" + correctInner + "\\). \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + correctInner + " \\end{aligned} \\] So the single power is <b>\\(" + correctInner + "\\)</b>.",
    { mode: "topup-from-product-" + mode, count: count });
}, ["Count the factors first. That count becomes the exponent.", "Write the repeated factor exactly as the base, sign included, then use your count as the exponent."]);

// The choice-referencing half of the December 16, 2026 split of
// u3-power-from-product (November 20, 2026 classification residue
// ruling): the same generator, dealing only the two stems that point
// at the choices. No bimodal registration.
E("u3-power-from-product-choice", 3, ["3.7"], 1, "gen", function () {
  var mode = "neg"; /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var factor, correctInner, ds;
  if (mode === "neg") {
    var b = ri(2, 9), c = ri(2, 5);
    while (b === c) { b = ri(2, 9); }
    factor = "(-" + b + ")";
    correctInner = "(-" + b + ")^{" + c + "}";
    ds = [
      { t: "\\((-" + c + ")^{" + b + "}\\)", fb: "That swaps the base value and the count of factors." },
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "That drops the negative sign from the base." },
      { t: "\\((-" + b + ")^{" + (c + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." }
    ];
  } else if (mode === "frac") {
    var f = pick(u3tFracs), c2 = ri(2, 4);
    factor = "(" + u3tFracInner(f[0], f[1]) + ")";
    correctInner = "(" + u3tFracInner(f[0], f[1]) + ")^{" + c2 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f[1], f[0]) + ")^{" + c2 + "}\\)", fb: "That swaps the top and bottom of the fraction base." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
      { t: "\\((" + u3tFracInner(f[0], f[1]) + ")^{" + (c2 - 1) + "}\\)", fb: "That subtracts one from the exponent. Count the factors shown." }
    ];
    var cc = c2;
  } else {
    var f2 = pick(u3tFracsSmall), c3 = ri(2, 3);
    factor = "(-" + u3tFracInner(f2[0], f2[1]) + ")";
    correctInner = "(-" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}";
    ds = [
      { t: "\\((" + u3tFracInner(f2[0], f2[1]) + ")^{" + c3 + "}\\)", fb: "That drops the negative sign from the base." },
      { t: "\\((-" + u3tFracInner(f2[0], f2[1]) + ")^{" + (c3 + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
      { t: "\\((-" + u3tFracInner(f2[1], f2[0]) + ")^{" + c3 + "}\\)", fb: "That swaps the top and bottom of the fraction base." }
    ];
    var cc2 = c3;
  }
  var count = (mode === "neg") ? c : (mode === "frac" ? cc : cc2);
  var shown = u3tMult(factor, count);
  var stem = pick([
    "Which single power is equal to " + shown + "?",
    "Express " + shown + " as a single power. Which choice shows it?"
  ]);
  return mcq(stem,
    { t: "\\(" + correctInner + "\\)", fb: "Correct. The repeated factor is the base and the count of factors is the exponent." }, ds,
    "There are \\(" + count + "\\) factors, and each factor is \\(" + factor + "\\), so the power is \\(" + correctInner + "\\). \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + correctInner + " \\end{aligned} \\] So the single power is <b>\\(" + correctInner + "\\)</b>.",
    { mode: "topup-from-product-choice-" + mode, count: count });
}, ["Count the factors first. That count becomes the exponent.", "Write the repeated factor exactly as the base, sign included, then use your count as the exponent."]);

// Level 2 carrier for 3.9, December 16, 2026 (Jason's sketch and
// ruling): u3-pattern-then-sum dropped to Level 1 the same day,
// leaving 3.9 with no Level 2 carrier. The zero exponent here is
// not given: it arises only at the final quotient step, when the
// numerator's exponent sum meets the matching denominator
// exponent, so the question cannot be finished without performing
// 3.9. Registered bimodal class a from birth (header manifest).
// LEVELBASIS: u3-zero-exponent-arises=produce a^0 at the final quotient step and evaluate it (3.9); the product and quotient laws carry the working (3.11)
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
  return mcq("What is \\(\\frac{" + a + "^{" + m + "}\\times " + a + "^{" + n + "}}{" + a + "^{" + (m + n) + "}}\\) equal to?",
    { t: fmt(1), fb: "Correct. The exponents subtract to zero, and a nonzero base to the power zero equals 1." },
    [
      { t: fmt(0), fb: "An exponent of zero does not make the value zero. A nonzero base to the power zero equals 1." },
      { t: fmt(a), fb: "That is the value of the base to the first power. The exponents subtract to zero, not to one." },
      { t: fmt(Math.pow(a, e2)), fb: "That multiplies the exponents at the product step. Multiplying powers with the same base adds the exponents." }
    ],
    "(a) Write the expression as a single power. The product law adds the exponents in the numerator, and the quotient law subtracts the denominator exponent: \\[ \\begin{aligned} \\frac{" + a + "^{" + m + "}\\times " + a + "^{" + n + "}}{" + a + "^{" + (m + n) + "}} &= \\frac{" + a + "^{" + (m + n) + "}}{" + a + "^{" + (m + n) + "}} \\\\ &= " + a + "^{(" + (m + n) + ")-(" + (m + n) + ")} \\\\ &= " + a + "^{0} \\end{aligned} \\] (b) Evaluate the zero power: \\(" + a + "^{0} = 1\\), because any nonzero base to the power zero equals one. So the value is <b>1</b>.",
    { mode: "topup-zero-arises", a: a, m: m, n: n });
}, ["Add the exponents in the numerator first, then subtract the denominator exponent.", "Watch what the subtraction leaves behind: the exponent itself is the point of this question."]);

// Error analysis, December 16, 2026 (Jason's commission and error
// family): a second genuine 3.15 carrier, built because the
// student is asked to identify the error, which is what makes an
// error frame legitimate under Jason's November 26, 2026
// principle. The error family is Jason's: collapsing a sum or
// difference of like powers with a law meant for products or
// quotients. No distribution error is used: distributing a
// monomial over a polynomial is outcome MA9.8.8, not taught by
// Unit 3. Registered bimodal class b from birth (header manifest).
// LEVELBASIS: u3-error-like-powers=identify why collapsing a sum or difference of like powers with a product or quotient law is wrong, then evaluate each power on its own (3.15)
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
    keyT = "The student combined the powers by subtracting the exponents.";
    keyFb = "Correct. Subtracting exponents is the quotient law, and the quotient law applies to a quotient of powers. This is a difference of powers, so no exponent law combines it.";
    oppT = "The student should have added the exponents instead.";
    oppFb = "Adding exponents is the product law, which applies to a product of powers. A difference of powers cannot be combined into a single power at all; each power is evaluated on its own.";
    solErr = "the student subtracted the exponents to combine the powers. Subtracting exponents is the quotient law, and the exponent laws apply to products and quotients of powers, not to a difference of powers. A difference of powers cannot be written as a single power.";
    solSteps = expr + " &= " + fmt(va) + "-" + fmt(vb) + " \\\\ &= " + fmt(correctVal);
  } else {
    expr = a + "^{" + m + "}+" + a + "^{" + n + "}";
    collapsed = a + "^{" + (m + n) + "}";
    shownVal = Math.pow(a, m + n);
    correctVal = va + vb;
    keyT = "The student combined the powers by adding the exponents.";
    keyFb = "Correct. Adding exponents is the product law, and the product law applies to a product of powers. This is a sum of powers, so no exponent law combines it.";
    oppT = "The student should have subtracted the exponents instead.";
    oppFb = "Subtracting exponents is the quotient law, which applies to a quotient of powers. A sum of powers cannot be combined into a single power at all; each power is evaluated on its own.";
    solErr = "the student added the exponents to combine the powers. Adding exponents is the product law, and the exponent laws apply to products and quotients of powers, not to a sum of powers. A sum of powers cannot be written as a single power.";
    solSteps = expr + " &= " + fmt(va) + "+" + fmt(vb) + " \\\\ &= " + fmt(correctVal);
  }
  var prompt = "A student simplifies \\(" + expr + "\\).<br>Student's work: \\(" + expr + " = " + collapsed + " = " + fmt(shownVal) + "\\)<br>What error did the student make? State the error and give the correct simplification.";
  return mcq(prompt,
    { t: keyT, fb: keyFb },
    [
      { t: "The student evaluated one of the powers incorrectly.", fb: "Every value in the work shown is correct: \\(" + collapsed + "\\) really is " + fmt(shownVal) + ". The error is the step that produced that power, not an evaluation." },
      { t: oppT, fb: oppFb },
      { t: "There is no error; the simplification is correct.", fb: "There is an error. Evaluating each power on its own gives \\(" + expr + " = " + fmt(correctVal) + "\\), not " + fmt(shownVal) + "." }
    ],
    "(a) The error: " + solErr + " (b) The correct simplification: evaluate each power on its own, then " + (t.mode === "diff" ? "subtract" : "add") + ": \\[ \\begin{aligned} " + solSteps + " \\end{aligned} \\] So the correct value is <b>" + fmt(correctVal) + "</b>.",
    { mode: "topup-error-like-" + t.mode, a: a, m: m, n: n });
}, ["Look at the operation between the two powers. Exponent laws work on products and quotients of powers.", "Evaluate each power on its own first, then combine the two values."]);

E("u3-evaluate-power-neg", 3, ["3.10"], 1, "gen", function () {
  var mode = pick(["neg", "neg", "one", "negone"]); /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var stemVerb = pick(["Evaluate", "What is the value of", "Find the value of"]);
  if (mode === "frac") {
    var f = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [2, 5], [3, 5], [1, 5], [5, 6], [3, 8]]);
    var e = ri(2, 3);
    var vn = Math.pow(f[0], e), vd = Math.pow(f[1], e);
    var correct = u3tFracOpt(vn, vd);
    var poolF = [
      { n: -vn, d: vd, fb: "That has the wrong sign. The base is positive, so the value is positive." },
      { n: Math.pow(f[0], e), d: f[1], fb: "That raises only the top of the fraction to the power. The bottom is raised too." },
      { n: f[0], d: Math.pow(f[1], e), fb: "That raises only the bottom of the fraction to the power. The top is raised too." },
      { n: f[0] * e, d: f[1], fb: "That multiplies the base by the exponent. A power repeats the base as a factor." },
      { n: vd, d: vn, fb: "That flips the fraction over. Keep the top and bottom in place." }
    ];
    var dsF = [], seenF = {}; seenF[u3tRed(vn, vd).join("/")] = 1;
    for (var i = 0; i < poolF.length && dsF.length < 3; i++) {
      var key = u3tRed(poolF[i].n, poolF[i].d).join("/");
      if (!seenF[key]) { seenF[key] = 1; dsF.push({ t: u3tFracOpt(poolF[i].n, poolF[i].d), fb: poolF[i].fb }); }
    }
    var shownF = "(" + u3tFracInner(f[0], f[1]) + ")^{" + e + "}";
    return mcq(stemVerb + " \\(" + shownF + "\\).",
      { t: correct, fb: "Correct. Both the top and the bottom of the fraction are raised to the power." }, dsF,
      "Raise the top and the bottom separately: \\[ \\begin{aligned} " + shownF + " &= \\frac{" + f[0] + "^{" + e + "}}{" + f[1] + "^{" + e + "}} \\\\ &= \\frac{" + vn + "}{" + vd + "} \\end{aligned} \\] So the value is <b>" + correct + "</b>.",
      { mode: "topup-eval-frac", n: f[0], d: f[1], e: e });
  }
  var base, e2, val, shown;
  if (mode === "neg") { var b = ri(2, 9); e2 = ri(2, 5); base = -b; val = Math.pow(-b, e2); shown = "(-" + b + ")^{" + e2 + "}"; }
  else if (mode === "one") { base = 1; e2 = ri(2, 9); val = 1; shown = "1^{" + e2 + "}"; }
  else { base = -1; e2 = ri(2, 12); val = (e2 % 2 === 0) ? 1 : -1; shown = "(-1)^{" + e2 + "}"; }
  var pool = [
    { v: -val, fb: "That has the opposite sign. Count how many negative factors are multiplied." },
    { v: base * e2, fb: "That multiplies the base by the exponent. A power repeats the base as a factor." },
    { v: 0, fb: "That gives zero. A power of a nonzero base is never zero here." },
    { v: val + base, fb: "That is close, but off. Expand the power as repeated multiplication." },
    { v: -Math.abs(val), fb: "That forces a negative answer. An even number of negative factors gives a positive product." },
    { v: Math.abs(val), fb: "That drops the sign. An odd number of negative factors gives a negative product." },
    { v: base + e2, fb: "That adds the base and exponent. Use repeated multiplication." }
  ];
  var ds = [], seen = {}; seen[String(val)] = 1;
  for (var j = 0; j < pool.length && ds.length < 3; j++) { if (!seen[String(pool[j].v)]) { seen[String(pool[j].v)] = 1; ds.push({ t: fmt(pool[j].v), fb: pool[j].fb }); } }
  var factors = [];
  for (var k = 0; k < Math.min(e2, 5); k++) factors.push("(" + base + ")");
  var expand = (e2 > 5) ? "(" + base + ")\\times (" + base + ")\\times \\cdots \\times (" + base + ")" : factors.join("\\times ");
  var signNote = (mode === "one") ? "Every factor is 1, so the product stays 1." : ((e2 % 2 === 0) ? "The exponent is even, so the negative factors pair up to a positive product." : "The exponent is odd, so one negative factor is left over and the product is negative.");
  return mcq(stemVerb + " \\(" + shown + "\\).",
    { t: fmt(val), fb: "Correct. You expanded the power and handled the sign correctly." }, ds,
    signNote + " \\[ \\begin{aligned} " + shown + " &= " + expand + " \\\\ &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
    { mode: "topup-eval-" + mode, base: base, e: e2 });
}, ["Expand the power as repeated multiplication first, and watch the sign of each factor.", "Multiply the base by itself, using the exponent as the count, then settle the sign."]);

/* Reworked Nov 30, 2026 (Jason's ruling): the dot model figures are gone.
   u3-power-model-var now uses the Mathematics 9 guide's models for MA9.3.4
   (guide pp. 90-91): a square region for a square power, a cube for a cube
   power, and a length for an exponent of 1. u3tGrid and u3tLayers were used
   only by that entry and were removed with it. */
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
    var q = mcq("A model of a power is shown. The model is a square region with side 3 units. Which power does this model show?",
      { t: u3tPowOpt(3, 2), fb: "Correct. The side of the square region is 3, and a square region has 2 dimensions." },
      [
        { t: u3tPowOpt(2, 3), fb: "That swaps the base and the exponent. The side of the region is the base." },
        { t: u3tPowOpt(3, 3), fb: "That uses 3 as the exponent too. A square region is flat, with 2 dimensions, not 3." },
        { t: u3tPowOpt(3, 1), fb: "That uses exponent 1. A square region is built from two equal dimensions." }
      ],
      "Read the base from the side and the exponent from the dimensions: \\[ \\begin{aligned} \\text{side} &= 3 \\text{ units} \\\\ \\text{dimensions} &= 2 \\end{aligned} \\] The base is the side of the square region, 3, and the exponent is the dimension count, 2. So the model shows <b>\\(3^{2}\\)</b>.",
      { mode: "model-square-3" });
    return u3tFig(q, u3tSquare(3, "units"));
  },
  function () {
    var q = mcq("A model of a power is shown. The model is a length of 2 units, with no width or height. Which power does this model show?",
      { t: u3tPowOpt(2, 1), fb: "Correct. The length is 2, and the model has only 1 dimension, length." },
      [
        { t: u3tPowOpt(2, 2), fb: "That uses exponent 2, which would be a square region with area. This model is a length only." },
        { t: u3tPowOpt(2, 3), fb: "That uses exponent 3, which would be a cube with volume. This model has no width or height." },
        { t: u3tPowOpt(1, 2), fb: "That swaps the base and the exponent. The length, 2, is the base." }
      ],
      "Read the base from the length and the exponent from the dimensions: \\[ \\begin{aligned} \\text{length} &= 2 \\text{ units} \\\\ \\text{dimensions} &= 1 \\end{aligned} \\] The base is the length, 2, and the exponent is the dimension count, 1. A power with exponent 1 has a value equal to its base. So the model shows <b>\\(2^{1}\\)</b>.",
      { mode: "model-length-2" });
    return u3tFig(q, u3tSegment(2, "units"));
  },
  function () {
    var q = mcq("A model of a power is shown. The model is a cube with edge 2 units. Which power does this model show?",
      { t: u3tPowOpt(2, 3), fb: "Correct. The edge of the cube is 2, and a cube has 3 dimensions." },
      [
        { t: u3tPowOpt(3, 2), fb: "That swaps the base and the exponent. The edge of the cube is the base." },
        { t: u3tPowOpt(2, 2), fb: "That uses exponent 2, which would be a flat square region. A cube has 3 dimensions." },
        { t: u3tPowOpt(3, 3), fb: "That uses 3 as the base. Each edge of this cube is 2 units, not 3." }
      ],
      "Read the base from the edge and the exponent from the dimensions: \\[ \\begin{aligned} \\text{edge} &= 2 \\text{ units} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] The base is the edge of the cube, 2, and the exponent is the dimension count, 3. So the model shows <b>\\(2^{3}\\)</b>.",
      { mode: "model-cube-2" });
    return u3tFig(q, u3tCube(2, "units"));
  },
  function () {
    var q = mcq("A model of a power is shown. The model is a cube with edge 3 units. Which power does this model show?",
      { t: u3tPowOpt(3, 3), fb: "Correct. The edge of the cube is 3, and a cube has 3 dimensions." },
      [
        { t: u3tPowOpt(3, 2), fb: "That uses exponent 2, which would be a flat square region. A cube has 3 dimensions." },
        { t: u3tPowOpt(2, 3), fb: "That uses 2 as the base. Each edge of this cube is 3 units, not 2." },
        { t: u3tPowOpt(3, 1), fb: "That uses exponent 1. A cube is built from three dimensions." }
      ],
      "Read the base from the edge and the exponent from the dimensions: \\[ \\begin{aligned} \\text{edge} &= 3 \\text{ units} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] The base is the edge of the cube, 3, and the exponent is the dimension count, 3. So the model shows <b>\\(3^{3}\\)</b>.",
      { mode: "model-cube-3" });
    return u3tFig(q, u3tCube(3, "units"));
  },
  function () {
    var q = mcq("A model of a power is shown. The model is a square region with side 4 units. What is the area of this square region?",
      { t: "16 square units", fb: "Correct. The area is the side multiplied by itself, 4 times 4." },
      [
        { t: "8 square units", fb: "That adds the side to itself, 4 plus 4. Area multiplies the side by itself." },
        { t: "4 square units", fb: "That is the side length on its own. Multiply the side by itself to get the area." },
        { t: "12 square units", fb: "That multiplies the side by 3. A square region has two equal dimensions, so multiply 4 by 4." }
      ],
      "The area of a square region is its side multiplied by itself: \\[ \\begin{aligned} \\text{area} &= 4\\times 4 \\\\ &= 16 \\end{aligned} \\] This is why the square power \\(4^{2}\\) is read as 4 squared. So the area is <b>16 square units</b>.",
      { mode: "model-area-square-4" });
    return u3tFig(q, u3tSquare(4, "units"));
  },
  function () {
    var q = mcq("A model of a power is shown. The model is a cube with edge 2 units. What is the volume of this cube?",
      { t: "8 cubic units", fb: "Correct. The volume is the edge multiplied by itself three times, 2 times 2 times 2." },
      [
        { t: "6 cubic units", fb: "That adds the three edges, 2 plus 2 plus 2. Volume multiplies the edge by itself three times." },
        { t: "4 cubic units", fb: "That multiplies the edge by itself only twice, the area of one face. A cube has three dimensions to multiply." },
        { t: "12 cubic units", fb: "That multiplies the edge by 6. The volume uses the edge three times, once for each dimension." }
      ],
      "The volume of a cube is its edge multiplied by itself three times, once for each dimension: \\[ \\begin{aligned} \\text{volume} &= 2\\times 2\\times 2 \\\\ &= 8 \\end{aligned} \\] This is why the cube power \\(2^{3}\\) is read as 2 cubed. So the volume is <b>8 cubic units</b>.",
      { mode: "model-volume-cube-2" });
    return u3tFig(q, u3tCube(2, "units"));
  },
  function () {
    var q = mcq("A student tries to model \\(3^{2}\\) by building a model of a power. The model the student built is shown. It is a cube with edge 2 units. Which power does the model actually show?",
      { t: u3tPowOpt(2, 3), fb: "Correct. The model is a cube, so it is a cube power, and its edge gives base 2, not a square power with base 3." },
      [
        { t: u3tPowOpt(2, 1), fb: "That reads one edge only, a one-dimensional image. The model is a cube with three dimensions, so the exponent is 3." },
        { t: u3tPowOpt(2, 2), fb: "That reads the model as a flat square region. A cube has 3 dimensions, so the exponent is 3." },
        { t: u3tPowOpt(3, 3), fb: "That uses 3 as the base. Each edge of this cube is 2 units, not 3." }
      ],
      "Read the model on its own terms: \\[ \\begin{aligned} \\text{edge} &= 2 \\text{ units} \\\\ \\text{dimensions} &= 3 \\end{aligned} \\] The base is the edge of the cube, 2, and the exponent is 3 because the model has three dimensions. So the model actually shows <b>\\(2^{3}\\)</b>. The base and the exponent are not interchangeable: \\(3^{2}\\) needs a square region with side 3.",
      { mode: "model-interchanged-cube" });
    return u3tFig(q, u3tCube(2, "units"));
  },
  function () {
    var q = mcq("A student tries to model \\(2^{3}\\) by building a model of a power. The model the student built is shown. It is a square region with side 3 units. What did the student mix up?",
      { t: "The base and exponent were swapped: the model shows \\(3^{2}\\), a square region with side 3", fb: "Correct. A square region with side 3 is the square power 3 squared." },
      [
        { t: "The side was measured wrongly: the model shows \\(2^{3}\\) with a side of 9 units", fb: "That keeps the wanted power. The model is a square region, and its side is 3 units." },
        { t: "One dimension is missing: standing this square region up would complete the model of \\(2^{3}\\)", fb: "That treats the square region as part of a cube. Its side is 3, so it cannot belong to a power with base 2, and a cube power needs a cube." },
        { t: "The model is correct as built: a square region with side 3 is the standard model of \\(2^{3}\\)", fb: "That accepts the swap. A cube power is modelled by a cube, and this model is a flat square region with side 3, not 2." }
      ],
      "Read the model on its own terms: \\[ \\begin{aligned} \\text{side} &= 3 \\text{ units} \\\\ \\text{dimensions} &= 2 \\end{aligned} \\] The base is the side of the square region, 3, and a square region has exponent 2, so the model shows \\(3^{2}\\). The student swapped the base and the exponent. So the correct statement is <b>The base and exponent were swapped: the model shows \\(3^{2}\\), a square region with side 3</b>.",
      { mode: "model-interchanged-square" });
    return u3tFig(q, u3tSquare(3, "units"));
  }
]), ["Read the base from the side of the square region or the edge of the cube first.", "Count the dimensions next: a length has one, a square region has two, a cube has three."]);

E("u3-zero-pattern", 3, ["3.9"], 1, "gen", function () {
  var mode = pick(["int", "int", "neg"]); /* Nov 26, 2026 (Jason's ruling, Math 9 guide audit 1b): fraction base modes removed. The guide's Unit 3 work uses integral bases; rational bases are a Mathematics 1201 extension. */
  var lines = [], baseTxt, lastStep, baseOpt, recipOpt;
  if (mode === "int") {
    var a = ri(2, 9), s = pick([3, 4, 5]);
    for (var k = s; k >= 1; k--) lines.push("\\(" + a + "^{" + k + "}=" + fmt(Math.pow(a, k)) + "\\)");
    baseTxt = a + "";
    lastStep = a + "^{1}\\div " + a + " &= " + a + "\\div " + a + " \\\\ &= 1";
    baseOpt = fmt(a);
    recipOpt = "\\(\\frac{1}{" + a + "}\\)";
  } else if (mode === "neg") {
    var a2 = ri(2, 6), s2 = pick([3, 4, 5]);
    for (var k2 = s2; k2 >= 1; k2--) lines.push("\\((-" + a2 + ")^{" + k2 + "}=" + fmt(Math.pow(-a2, k2)) + "\\)");
    baseTxt = "(-" + a2 + ")";
    lastStep = "(-" + a2 + ")^{1}\\div (-" + a2 + ") &= (-" + a2 + ")\\div (-" + a2 + ") \\\\ &= 1";
    baseOpt = fmt(-a2);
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
    "A pattern for the base \\(" + baseTxt + "\\) is shown. Each step down divides by the base.<br>" + lines.join("<br>") + "<br>What is the value of \\(" + baseTxt + "^{0}\\) that continues the pattern?",
    "The powers of \\(" + baseTxt + "\\) below follow a pattern, and each value is the one above it divided by the base.<br>" + lines.join("<br>") + "<br>Following the pattern one more step, what is \\(" + baseTxt + "^{0}\\)?",
    "Read the pattern for the base \\(" + baseTxt + "\\) from the top down. Every step divides by the base.<br>" + lines.join("<br>") + "<br>What value does the pattern give for \\(" + baseTxt + "^{0}\\)?"
  ]);
  return mcq(prompt,
    { t: "1", fb: "Correct. Dividing the first power value by the base one more time gives one." },
    [
      { t: "0", fb: "That treats the zero exponent as giving zero. Follow the division pattern down one more step." },
      { t: baseOpt, fb: "That is the base itself, the value of the first power. Divide it by the base once more." },
      { t: recipOpt, fb: "That divides once too often, or divides the wrong way. One division from the first power value gives one." }
    ],
    "Each step down divides by the base, so continue from the first power: \\[ \\begin{aligned} " + lastStep + " \\end{aligned} \\] So the value that continues the pattern is <b>1</b>.",
    { mode: "topup-zero-" + mode });
}, ["Watch what happens to the value each time the exponent drops by one.", "Take the value of the first power and divide it by the base."]);

E("u3-paren-powers-set", 3, ["3.8"], 1, "gen", function () {
  var b = ri(2, 5), e = ri(2, 4);
  var forms = [
    { txt: "(-" + b + ")^{" + e + "}", val: Math.pow(-b, e) },
    { txt: "(-" + b + "^{" + e + "})", val: -Math.pow(b, e) },
    { txt: "-" + b + "^{" + e + "}", val: -Math.pow(b, e) }
  ];
  var order = shuffle([0, 1, 2]);
  var shownForms = order.map(function (i) { return forms[i]; });
  var listTxt = shownForms.map(function (f, i) { return "Form " + (i + 1) + ": \\(" + f.txt + "\\)"; }).join("<br>");
  var mode = (e % 2 === 0 && Math.random() < 0.45) ? "pair" : "triple";
  if (mode === "pair") {
    function pairTxt(i, j) { return "\\(" + shownForms[i].txt + "\\) and \\(" + shownForms[j].txt + "\\)"; }
    var eqPair = null;
    for (var i = 0; i < 3; i++) for (var j = i + 1; j < 3; j++) { if (shownForms[i].val === shownForms[j].val) eqPair = [i, j]; }
    var pairs = [[0, 1], [0, 2], [1, 2]];
    var dsP = pairs.filter(function (p) { return !(p[0] === eqPair[0] && p[1] === eqPair[1]); }).map(function (p) {
      return { t: pairTxt(p[0], p[1]), fb: "Those two forms have different values. Check which forms keep the negative sign outside the power." };
    });
    dsP.push({ t: "All three forms have the same value", fb: "That is not so here. The bracketed form has a different value from the other two." });
    return mcq("Three forms are shown.<br>" + listTxt + "<br>Which two forms have the same value?",
      { t: pairTxt(eqPair[0], eqPair[1]), fb: "Correct. In both forms the power is worked out first and the negative sign stays outside." }, dsP,
      "Work out each form: \\[ \\begin{aligned} " + shownForms.map(function (f) { return f.txt + " &= " + fmt(f.val); }).join(" \\\\ ") + " \\end{aligned} \\] The two forms with the same value are <b>" + pairTxt(eqPair[0], eqPair[1]) + "</b>.",
      { mode: "topup-paren-pair", b: b, e: e });
  }
  var vals = shownForms.map(function (f) { return f.val; });
  function trip(v) { return "\\(" + v.map(function (x) { return fmt(x); }).join(", ") + "\\)"; }
  var poolT = [
    { v: [-vals[0], vals[1], vals[2]], fb: "That changes the sign of the first form. Check what its brackets cover." },
    { v: [vals[0], -vals[1], vals[2]], fb: "That changes the sign of the second form. Check where its negative sign sits." },
    { v: [vals[0], vals[1], -vals[2]], fb: "That changes the sign of the third form. Check where its negative sign sits." },
    { v: [-vals[0], -vals[1], -vals[2]], fb: "That changes every sign. Work out the bracketed form on its own first." },
    { v: [Math.abs(vals[0]), Math.abs(vals[1]), Math.abs(vals[2])], fb: "That drops every negative sign. Some forms keep a negative value." },
    { v: [vals[1], vals[0], vals[2]], fb: "That swaps the first two values. Keep the values in the order the forms are shown." }
  ];
  var dsT = [], seenT = {}; seenT[trip(vals)] = 1;
  for (var t = 0; t < poolT.length && dsT.length < 3; t++) { var tt = trip(poolT[t].v); if (!seenT[tt]) { seenT[tt] = 1; dsT.push({ t: tt, fb: poolT[t].fb }); } }
  return mcq("Three forms are shown.<br>" + listTxt + "<br>What are the values of the three forms, in the order shown?",
    { t: trip(vals), fb: "Correct. You checked what the brackets cover in each form." }, dsT,
    "Work out each form in turn: \\[ \\begin{aligned} " + shownForms.map(function (f) { return f.txt + " &= " + fmt(f.val); }).join(" \\\\ ") + " \\end{aligned} \\] In the bracketed form the negative value is the base. In the other two forms the power is worked out first and the negative sign stays outside. So the values, in order, are <b>" + trip(vals) + "</b>.",
    { mode: "topup-paren-triple", b: b, e: e });
}, ["Look at each form on its own and settle what its base is.", "Work out the first form by expanding it, then do the same for the other two."]);

// December 16, 2026 (Jason's ruling, from the garden plot deal): converted from
// numeric to selected response; both families now ask for the answer as a single
// power of the base, so the laws are what is graded, not the final evaluation.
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
      "A rectangular garden bed is \\(" + a + "^{" + m + "}\\) metres long and \\(" + a + "^{" + n + "}\\) metres wide. Its area is the product of the two lengths. The bed is shared equally among \\(" + a + "^{" + p + "}\\) gardeners. How many square metres does each gardener get?",
      "A floor section uses \\(" + a + "^{" + m + "}\\) tiles in each row and has \\(" + a + "^{" + n + "}\\) rows in total. All of the tiles are packed equally into \\(" + a + "^{" + p + "}\\) boxes. How many tiles are in each box?",
      "A print shop makes \\(" + a + "^{" + m + "}\\) cards on each sheet and prints \\(" + a + "^{" + n + "}\\) sheets. The cards are bundled equally into \\(" + a + "^{" + p + "}\\) packs. How many cards are in each pack?"
    ]);
    var dsQ = pickPow(a, tot, [
      { v: m + n, fb: "That stops before the division. Dividing by \\(" + a + "^{" + p + "}\\) still has to be done, and the quotient law subtracts its exponent." },
      { v: m + n + p, fb: "That adds the divisor's exponent. Dividing powers with the same base subtracts the exponents, it does not add them." },
      { v: m * n - p, fb: "That multiplies the exponents at the product step. Multiplying powers with the same base adds the exponents." },
      { v: (m + n) * p, fb: "That multiplies by the divisor's exponent. Dividing subtracts the exponent; it never multiplies by it." },
      { v: tot + 1, fb: "That is one too large. Redo the two law steps carefully." },
      { v: tot - 1, fb: "That is one too small. Redo the two law steps carefully." }
    ]);
    return mcq(ctx + " Give your answer as a single power of \\(" + a + "\\).",
      { t: "\\(" + a + "^{" + tot + "}\\)", fb: "Correct. The product law adds the first two exponents, and the quotient law subtracts the divisor's exponent." }, dsQ,
      "Multiply first with the product law, then divide with the quotient law: \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ " + a + "^{" + (m + n) + "}\\div " + a + "^{" + p + "} &= " + a + "^{" + tot + "} \\end{aligned} \\] So the answer is <b>\\(" + a + "^{" + tot + "}\\)</b>. As a check, \\(" + a + "^{" + tot + "} = " + fmt(val) + "\\).",
      { mode: "topup-context-prodquot", shape: "topup-context-prodquot", a: a, m: m, n: n, p: p });
  }
  var a2 = ri(2, 4), m2 = ri(2, 3), p2 = ri(1, 3);
  var tot2 = 2 * m2 + p2, val2 = Math.pow(a2, tot2);
  if (val2 > 90000) { p2 = 1; tot2 = 2 * m2 + p2; val2 = Math.pow(a2, tot2); }
  var ctx2 = pick([
    "Each square planter has sides of \\(" + a2 + "^{" + m2 + "}\\) metres, so the area of one planter is the square of its side. A park has \\(" + a2 + "^{" + p2 + "}\\) identical planters. What is the total area of all the planters, in square metres?",
    "Each square sticker has sides of \\(" + a2 + "^{" + m2 + "}\\) centimetres, so the area of one sticker is the square of its side. A sheet holds \\(" + a2 + "^{" + p2 + "}\\) identical stickers. What is the total area of all the stickers, in square centimetres?",
    "Each square garden plot has sides of \\(" + a2 + "^{" + m2 + "}\\) metres, so the area of one plot is the square of its side. A school has \\(" + a2 + "^{" + p2 + "}\\) identical plots. What is the total area of all the plots, in square metres?"
  ]);
  var unit2 = ctx2.indexOf("centimetres") >= 0 ? "square centimetres" : "square metres";
  var stem2 = ctx2.replace(/\?$/, "") + ", written as a single power of \\(" + a2 + "\\)?";
  var dsP = pickPow(a2, tot2, [
    { v: 2 * m2, fb: "That stops at the area of one plot. The count of plots still has to be multiplied in, which adds its exponent." },
    { v: 2 * m2 * p2, fb: "That multiplies by the count's exponent at the product step. Multiplying powers with the same base adds the exponents." },
    { v: 2 * (m2 + p2), fb: "That adds the side and count exponents first, then doubles. The side is squared first; the count's exponent is added afterwards." },
    { v: m2 + 2 + p2, fb: "That squares by adding 2 to the exponent. Squaring a power multiplies its exponent by 2." },
    { v: m2 + p2, fb: "That adds the side and count exponents without squaring the side first. The side is squared before the count is multiplied in." },
    { v: tot2 + 1, fb: "That is one too large. Redo the two law steps carefully." },
    { v: tot2 - 1, fb: "That is one too small. Redo the two law steps carefully." }
  ]);
  return mcq(stem2,
    { t: "\\(" + a2 + "^{" + tot2 + "}\\)", fb: "Correct. Squaring the side doubles its exponent, and multiplying by the count of plots adds the count's exponent." }, dsP,
    "Square the side with the power of a power law, then multiply with the product law: \\[ \\begin{aligned} (" + a2 + "^{" + m2 + "})^{2} &= " + a2 + "^{" + (2 * m2) + "} \\\\ " + a2 + "^{" + (2 * m2) + "}\\times " + a2 + "^{" + p2 + "} &= " + a2 + "^{" + tot2 + "} \\end{aligned} \\] So the total area is <b>\\(" + a2 + "^{" + tot2 + "}\\)</b> " + unit2 + ". As a check, \\(" + a2 + "^{" + tot2 + "} = " + fmt(val2) + "\\).",
    { mode: "topup-context-powprod", shape: "topup-context-powprod", a: a2, m: m2, p: p2 });
}, ["Turn the context into powers of one base first, then choose the laws, and leave the answer as a single power.", "Write the total as a product or quotient of powers, and combine the exponents instead of evaluating the powers."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.12 names evaluating by applying the exponent laws; each deal chains the taught product, quotient and power of a power laws.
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
      { t: renderProd(t.a, t.b, t.n + t.p, t.n + t.q), map: prodMap(t.a, t.b, t.n + t.p, t.n + t.q), fb: "That adds the exponents when dividing. The quotient law subtracts each divisor exponent." },
      { t: renderProd(t.a, t.b, t.n - t.p, t.n), map: prodMap(t.a, t.b, t.n - t.p, t.n), fb: "That divides only the first base. The quotient law applies to each base in the denominator." },
      { t: renderProd(t.a, t.b, t.n, t.n), map: prodMap(t.a, t.b, t.n, t.n), fb: "That stops after the power of a product. The division still has to be applied to each base." },
      { t: renderProd(t.a, t.b, t.n - t.p, t.n + t.q), map: prodMap(t.a, t.b, t.n - t.p, t.n + t.q), fb: "That adds the exponents for the second base when dividing. The quotient law subtracts for each base." },
      { t: renderProd(t.a, t.b, t.n - t.q, t.n - t.p), map: prodMap(t.a, t.b, t.n - t.q, t.n - t.p), fb: "That subtracts each base's exponent using the other base's divisor. Match each base with its own divisor." }
    ];
    if (t.n % t.p === 0 && t.n % t.q === 0) cands.splice(1, 0, { t: renderProd(t.a, t.b, t.n / t.p, t.n / t.q), map: prodMap(t.a, t.b, t.n / t.p, t.n / t.q), fb: "That divides the exponents when dividing powers. The quotient law subtracts the exponents." });
    return mcq("Which expression is equivalent to \\(" + expr + "\\)?",
      { t: "\\(" + keyT + "\\)", fb: "Correct. The power of a product gives each base the outer exponent, and the quotient law subtracts each divisor exponent." },
      pickExpr(cands, "\\(" + keyT + "\\)", sigM(prodMap(t.a, t.b, t.n - t.p, t.n - t.q))),
      "Start with the power of a product, then use the quotient law on each base: \\[ \\begin{aligned} " + expr + " &= \\frac{" + t.a + "^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.a + "^{" + t.p + "}\\times " + t.b + "^{" + t.q + "}} \\\\ &= " + keyT + " \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyT + "\\)</b>. As a check, \\(" + keyT + " = " + fmt(t.val) + "\\).",
      { mode: "topup-mixed-prodquot",shape:"topup-mixed-prodquot", a: t.a, b: t.b, n: t.n, p: t.p, q: t.q });
  }
  if (t.kind === "quotprod") {
    var expr2 = "\\frac{(" + t.big + "\\div " + t.b + ")^{" + t.n + "}\\times " + t.b + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}}";
    var keyT2 = t.big + "^{" + (t.n - t.p) + "}";
    var cands2 = [
      { t: t.big + "^{" + (t.n + t.p) + "}", map: pfM(t.big, t.n + t.p), fb: "That adds the exponents when dividing. The quotient law subtracts the divisor exponent." },
      { t: t.big + "^{" + t.n + "}", map: pfM(t.big, t.n), fb: "That stops before the final division. The quotient law still has to be applied." },
      { t: t.big + "^{" + (t.n - t.p) + "}\\times " + t.b + "^{" + (t.n - 1) + "}", map: mergeM(pfM(t.big, t.n - t.p), pfM(t.b, t.n - 1)), fb: "That applies the power inside the brackets to only the top of the quotient. A power of a quotient applies to both the numerator and the denominator." },
      { t: t.big + "^{" + (t.n - t.p) + "}\\times " + t.b + "^{" + t.n + "}", map: mergeM(pfM(t.big, t.n - t.p), pfM(t.b, t.n)), fb: "That ignores the division inside the brackets. The quotient is part of the base of the first power." }
    ];
    if (t.n % t.p === 0) cands2.splice(2, 0, { t: t.big + "^{" + (t.n / t.p) + "}", map: pfM(t.big, t.n / t.p), fb: "That divides the exponents when dividing powers. The quotient law subtracts the exponents." });
    return mcq("Which expression is equivalent to \\(" + expr2 + "\\)?",
      { t: "\\(" + keyT2 + "\\)", fb: "Correct. The quotient and product inside the brackets combine to the base itself, and the quotient law subtracts the final exponent." },
      pickExpr(cands2, "\\(" + keyT2 + "\\)", sigM(pfM(t.big, t.n - t.p))),
      "Start with the power of a quotient, then tidy up with the product and quotient laws: \\[ \\begin{aligned} " + expr2 + " &= \\frac{" + t.big + "^{" + t.n + "}}{" + t.big + "^{" + t.p + "}} \\\\ &= " + t.big + "^{" + (t.n - t.p) + "} \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyT2 + "\\)</b>. As a check, \\(" + keyT2 + " = " + fmt(t.val) + "\\).",
      { mode: "topup-mixed-quotprod",shape:"topup-mixed-quotprod", big: t.big, b: t.b, n: t.n, p: t.p });
  }
  var expr3 = "\\frac{((" + t.a + "\\times " + t.b + ")^{2})^{2}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}}";
  var keyT3 = "(" + t.a + "\\times " + t.b + ")^{" + (4 - t.p) + "}";
  var cands3 = [
    { t: "(" + t.a + "\\times " + t.b + ")^{" + (4 + t.p) + "}", map: pfM(t.a * t.b, 4 + t.p), fb: "That adds the exponents when dividing. The quotient law subtracts the divisor exponent." },
    { t: "(" + t.a + "\\times " + t.b + ")^{4}", map: pfM(t.a * t.b, 4), fb: "That stops after the power of a power. The division still has to be applied." },
    { t: t.a + "^{4}\\times " + t.b + "^{" + (4 - t.p) + "}", map: mergeM(pfM(t.a, 4), pfM(t.b, 4 - t.p)), fb: "That applies the division to only one factor of the product base. The quotient law applies to the whole product base." }
  ];
  if (t.p === 2) {
    cands3.splice(1, 0, { t: "(" + t.a + "\\times " + t.b + ")^{" + (4 / t.p) + "}", map: pfM(t.a * t.b, 4 / t.p), fb: "That divides the exponents when dividing powers. The quotient law subtracts the exponents." });
    cands3.push({ t: t.a + "^{" + (4 - t.p) + "}", map: pfM(t.a, 4 - t.p), fb: "That applies the outer power of a power to only the first factor inside the brackets. A power of a power applies to the whole bracketed product." });
  }
  return mcq("Which expression is equivalent to \\(" + expr3 + "\\)?",
    { t: "\\(" + keyT3 + "\\)", fb: "Correct. The power of a power multiplies the exponents, and the quotient law subtracts the divisor exponent." },
    pickExpr(cands3, "\\(" + keyT3 + "\\)", sigM(pfM(t.a * t.b, 4 - t.p))),
    "Start with the power of a power on the product base, then use the quotient law: \\[ \\begin{aligned} " + expr3 + " &= \\frac{(" + t.a + "\\times " + t.b + ")^{4}}{(" + t.a + "\\times " + t.b + ")^{" + t.p + "}} \\\\ &= (" + t.a + "\\times " + t.b + ")^{" + (4 - t.p) + "} \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyT3 + "\\)</b>. As a check, \\(" + keyT3 + " = " + fmt(t.val) + "\\).",
    { mode: "topup-mixed-powpow",shape:"topup-mixed-powpow", a: t.a, b: t.b, p: t.p });
}, ["Sort the expression into steps: one law at a time, starting inside the brackets.", "Apply the power of a product or power of a quotient law first, then combine the exponents and leave the answer as a simplified expression."]);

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
    solLead = "Use the power of a power law first, then the product law:";
    wrongPathFb = (err === 1)
      ? "That adds the exponents in the power of a power. A power of a power multiplies its exponents, giving \\(" + a + "^{" + e1ok + "}\\) at that step."
      : "That multiplies the exponents when multiplying powers. The product law adds them, giving \\(" + a + "^{" + ec + "}\\).";
  } else {
    if (p >= e1ok) p = e1ok - 1;
    if (err === 1 && p >= e1) p = Math.max(1, e1 - 1);
    ec = e1ok - p;
    e2 = (err === 1) ? (e1 - p) : (e1ok + p);
    opSym = "\\div ";
    solLead = "Use the power of a power law first, then the quotient law:";
    wrongPathFb = (err === 1)
      ? "That adds the exponents in the power of a power. A power of a power multiplies its exponents, giving \\(" + a + "^{" + e1ok + "}\\) at that step."
      : "That adds the exponents when dividing; the quotient law subtracts them, giving \\(" + a + "^{" + ec + "}\\).";
  }
  var expr = "((" + a + "^{" + m + "})^{" + n + "}" + opSym + a + "^{" + p + "})";
  var prompt = "Simplify \\(" + expr + "\\). Write the result as a single power.";
  var pool = [
    { v: e2, fb: wrongPathFb },
    { v: (fam === "prod") ? (e1ok - p) : (e1ok + p), fb: (fam === "prod")
      ? "That subtracts the exponents at the product step. Multiplying powers with the same base adds the exponents."
      : "That adds the exponents when dividing; the quotient law subtracts them." },
    { v: m + n + p, fb: "That adds every exponent. A power of a power multiplies its exponents." },
    { v: ec + 1, fb: "That is one too large. Redo both law steps carefully." },
    { v: ec - 1, fb: "That is one too small. Redo both law steps carefully." },
    { v: e1ok, fb: "That stops after the power of a power. The second law still has to be applied to finish." }
  ];
  var ds = [], seen = {}; seen[String(ec)] = 1;
  for (var i = 0; i < pool.length && ds.length < 3; i++) {
    if (pool[i].v > 0 && !seen[String(pool[i].v)]) { seen[String(pool[i].v)] = 1; ds.push({ t: "\\(" + a + "^{" + pool[i].v + "}\\)", fb: pool[i].fb }); }
  }
  var step2ok = a + "^{" + e1ok + "}" + opSym + a + "^{" + p + "} &= " + a + "^{" + ec + "}";
  return mcq(prompt,
    { t: "\\(" + a + "^{" + ec + "}\\)", fb: "Correct. The power of a power multiplies its exponents, and the " + (fam === "prod" ? "product law adds" : "quotient law subtracts") + " the last exponent." }, ds,
    solLead + " \\[ \\begin{aligned} ((" + a + "^{" + m + "})^{" + n + "} &= " + a + "^{" + e1ok + "} \\\\ " + step2ok + " \\end{aligned} \\] So the simplified result is <b>\\(" + a + "^{" + ec + "}\\)</b>.",
    { mode: "topup-error-" + fam + "-" + err,shape:({"topup-error-prod-1":"product law","topup-error-prod-2":"product law","topup-error-quot-1":"quotient law","topup-error-quot-2":"quotient law"})[("topup-error-" + fam + "-" + err)], a: a, m: m, n: n, p: p });
}, ["Apply one law at a time: the power of a power first, then the product or quotient law.", "Start with the power of a power, then apply the second law to your result."]);


/* Level 2 lane build, December 3, 2026 (Unit 3 deepening): one new
   Level 2 entry for each Unit 3 code that had no Level 2 carrier
   (3.4, 3.6, 3.7, 3.9, 3.10, 3.11). Each entry works the code's
   taught treatment in two steps, at Level 2. */
// LEVELBASIS: u3-cube-volume-face=read one power model two ways (the cube power for the volume, the square power for one face) and evaluate both readings (3.4)
// December 16, 2026 (Jason's ruling): the options now give the two answers in
// exponential form, as the sibling u3-power-model-var already does; the evaluated
// values appear in the solution as the check.
E("u3-cube-volume-face", 3, ["3.4"], 2, "gen", function () {
  var b = ri(2, 4);
  var vol = b * b * b, face = b * b;
  var volFirst = Math.random() < 0.5;
  var volPow = "\\(" + b + "^{3}\\)", facePow = "\\(" + b + "^{2}\\)";
  var swapVolPow = "\\(3^{" + b + "}\\)", swapFacePow = "\\(2^{" + b + "}\\)";
  function pair(v, f) { return volFirst ? v + " cubic units and " + f + " square units" : f + " square units and " + v + " cubic units"; }
  var prompt = "The model shows a cube with edge " + b + " units. " + (volFirst ? "What is the volume of the cube, and what is the area of one face?" : "What is the area of one face of the cube, and what is the volume of the cube?");
  var q = mcq(prompt,
    { t: pair(volPow, facePow), fb: "Correct. The edge is the base: three dimensions give the volume as the cube power, and two give the area of one face as the square power." },
    [
      { t: pair(facePow, volPow), fb: "That swaps the two powers. The volume uses the edge three times, so its exponent is 3; the area of one face uses it twice, so its exponent is 2." },
      { t: pair(swapVolPow, swapFacePow), fb: "That interchanges the base and the exponent in both powers. The edge is the base, and the count of dimensions is the exponent." },
      { t: pair(volPow, volPow), fb: "That uses the cube power for both. One face is a flat square, so its power has exponent 2, not 3." }
    ],
    "Read the base from the edge and the exponent from the dimensions, and check by expanding: \\[ \\begin{aligned} \\text{volume} &= " + b + "\\times " + b + "\\times " + b + " = " + vol + " \\\\ \\text{area of one face} &= " + b + "\\times " + b + " = " + face + " \\end{aligned} \\] The volume is the cube power \\(" + b + "^{3}\\) and the area of one face is the square power \\(" + b + "^{2}\\). So the two answers are <b>" + pair(volPow, facePow) + "</b>.",
    { mode: "cube-volume-face", b: b, volFirst: volFirst });
  return u3tFig(q, u3tCube(b, "units"));
}, ["Read the edge of the cube first. That edge is the base for both powers.", "Count the dimensions: three for the volume of the cube, two for the area of one face."]);

// LEVELBASIS: u3-expansion-value=express a power as repeated multiplication, then evaluate the expansion (3.6)
E("u3-expansion-value", 3, ["3.6"], 2, "gen", function () {
  var neg = Math.random() < 0.5;
  var b = neg ? ri(2, 5) : ri(2, 9), e = ri(2, 4);
  var base = neg ? -b : b, val = Math.pow(base, e);
  var factor = neg ? "(-" + b + ")" : "" + b;
  var powerInner = factor + "^{" + e + "}";
  function expOf(count) { var parts = []; for (var i = 0; i < count; i++) parts.push(factor); return parts.join("\\times "); }
  function opt(count, v) { return "\\(" + expOf(count) + " = " + fmt(v) + "\\)"; }
  return mcq("What is \\(" + powerInner + "\\) written as repeated multiplication, and what is its value?",
    { t: opt(e, val), fb: "Correct. The base repeats as many times as the exponent says, and the expansion multiplies to the value shown." },
    [
      { t: opt(e - 1, val), fb: "That uses one factor too few. Count the exponent." },
      { t: opt(e + 1, val), fb: "That uses one factor too many. Count the exponent." },
      { t: opt(e, -val), fb: "That has the wrong sign for the value. Multiply the factors in the expansion to check." }
    ],
    "The base is \\(" + factor + "\\) and the exponent is \\(" + e + "\\), so write the base as a factor \\(" + e + "\\) times and multiply: \\[ \\begin{aligned} " + powerInner + " &= " + expOf(e) + " \\\\ &= " + fmt(val) + " \\end{aligned} \\] So the repeated multiplication and its value are <b>" + opt(e, val) + "</b>.",
    { mode: "expansion-value-" + (neg ? "neg" : "pos"), b: b, e: e });
}, ["Write the base as a factor the number of times the exponent says.", "Multiply the factors in your expansion one pair at a time to get the value."]);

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
  return mcq("What is " + shown + " written as a single power, and what is its value?",
    { t: "\\(" + powerInner + " = " + fmt(val) + "\\)", fb: "Correct. The repeated factor is the base, the count is the exponent, and the power multiplies to the value shown." },
    [
      { t: "\\(" + swapInner + " = " + fmt(swapVal) + "\\)", fb: "That swaps the base and the count of factors." },
      { t: "\\(" + powerInner + " = " + fmt(-val) + "\\)", fb: "That has the wrong sign for the value. Multiply the factors shown to check." },
      { t: "\\(" + upInner + " = " + fmt(Math.pow(base, c + 1)) + "\\)", fb: "That adds one to the exponent. Count the factors shown." }
    ],
    "There are \\(" + c + "\\) factors, and each factor is \\(" + factor + "\\), so the power is \\(" + powerInner + "\\). Multiply it out: \\[ \\begin{aligned} " + shown.replace("\\(", "").replace("\\)", "") + " &= " + fmt(val) + " \\end{aligned} \\] So the single power and its value are <b>\\(" + powerInner + " = " + fmt(val) + "\\)</b>.",
    { mode: "repeated-to-value-" + (neg ? "neg" : "pos"), b: b, c: c });
}, ["Count the factors first. That count becomes the exponent.", "Write the repeated factor as the base, then multiply the factors to get the value."]);

// December 16, 2026 (Jason's ruling): the pattern preamble is removed; it did the
// zero-exponent reasoning for the student. Level 2 to 1 the same day: the recorded
// Level 2 basis was the pattern continuation step, and without it the demand is
// recall the zero exponent, evaluate the square, and add.
// LEVELBASIS: u3-pattern-then-sum=recall that a nonzero base to the power 0 is 1, evaluate the square, and add the two values (3.9)
E("u3-pattern-then-sum", 3, ["3.9"], 1, "gen", function () {
  var neg = Math.random() < 0.5;
  var a = neg ? ri(2, 6) : ri(2, 9);
  var base = neg ? -a : a;
  var baseTxt = neg ? "(-" + a + ")" : "" + a;
  var v2 = Math.pow(base, 2);
  var key = 1 + v2;
  var ds = u3Pick3(key, [
    { v: v2, fb: "That leaves out the zero power. \\(" + baseTxt + "^{0}\\) is 1, and it still counts." },
    { v: v2 + a, fb: "That gives the zero power the wrong value. For any nonzero base, the power 0 has value 1." },
    { v: v2 - 1, fb: "That subtracts the value of the zero power. The zero power is 1, and the question adds the two values." },
    { v: 2 * v2, fb: "That uses the square value for both powers. The zero power is 1, not the square value." }
  ]);
  return mcq("What is \\(" + baseTxt + "^{0}+" + baseTxt + "^{2}\\)?",
    { t: fmt(key), fb: "Correct. A nonzero base to the power 0 is 1, and adding the square value gives the total." }, ds,
    "Evaluate each power directly. Any nonzero base to the power 0 is 1: \\[ \\begin{aligned} " + baseTxt + "^{0} &= 1 \\\\ " + baseTxt + "^{2} &= " + fmt(v2) + " \\\\ " + baseTxt + "^{0}+" + baseTxt + "^{2} &= 1+" + fmt(v2) + " \\\\ &= " + fmt(key) + " \\end{aligned} \\] So the sum is <b>" + fmt(key) + "</b>.",
    { mode: "pattern-then-sum-" + (neg ? "neg" : "pos"), a: a });
}, ["Any nonzero base to the power 0 has value 1.", "Find the value of each power first, then add the two values."]);

// LEVELBASIS: u3-evaluate-two-bases=expand two powers with different bases as repeated multiplication and multiply the two expansions (3.10)
/* December 16, 2026 (Jason's ruling): converted from numq to mcq. The
   key is the repeated-multiplication expansion (the form chosen for
   this entry, used on every deal), never the evaluated value and never
   the combined single-power shortcut, which is equivalent on every
   deal and so is also barred from the distractors. Equivalence is
   judged symbolically, by factor structure and sign. The entry keeps
   its CR marks through a class a bimodal twin registered the same day
   (see the header lists): the stripped form asks for the expansion in
   writing. */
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
  var keyT = expOf(aTxt, mm) + "\\times " + expOf("" + b2, nn);
  var keySig = "E|" + aTxt + "|" + mm + "|" + b2 + "|" + nn;
  var cands = [];
  if (sgn < 0) cands.push({ t: "-(" + expOf("" + a2, mm) + ")\\times " + expOf("" + b2, nn), sig: "NEG|" + a2 + "|" + mm + "|" + b2 + "|" + nn, fb: "That drops the brackets from the negative base in the first power. The brackets make \\(" + aTxt + "\\) the base, so every factor of the first power is \\(" + aTxt + "\\)." });
  cands.push({ t: "(" + aTxt + "\\times " + mm + ")\\times " + expOf("" + b2, nn), sig: "MR1|" + aTxt + "|" + mm + "|" + b2 + "|" + nn, fb: "That reads the first power as base times exponent. A power repeats the base as a factor; it does not multiply the base by the exponent." });
  cands.push({ t: expOf(aTxt, mm) + "\\times (" + b2 + "\\times " + nn + ")", sig: "MR2|" + aTxt + "|" + mm + "|" + b2 + "|" + nn, fb: "That reads the second power as base times exponent. A power repeats the base as a factor; it does not multiply the base by the exponent." });
  cands.push({ t: expOf(aTxt, nn) + "\\times " + expOf("" + b2, mm), sig: "E|" + aTxt + "|" + nn + "|" + b2 + "|" + mm, fb: "That crosses the two exponents. Each base keeps its own exponent as its count of factors." });
  cands.push({ t: expOf(aTxt, mm + 1) + "\\times " + expOf("" + b2, nn), sig: "E|" + aTxt + "|" + (mm + 1) + "|" + b2 + "|" + nn, fb: "That uses one factor too many in the first power. The exponent is the count of factors." });
  cands.push({ t: expOf(aTxt, mm - 1) + "\\times " + expOf("" + b2, nn), sig: "E|" + aTxt + "|" + (mm - 1) + "|" + b2 + "|" + nn, fb: "That uses one factor too few in the first power. The exponent is the count of factors." });
  cands.push({ t: expOf(aTxt, mm) + "\\times " + expOf("" + b2, nn + 1), sig: "E|" + aTxt + "|" + mm + "|" + b2 + "|" + (nn + 1), fb: "That uses one factor too many in the second power. The exponent is the count of factors." });
  cands.push({ t: expOf(aTxt, mm) + "\\times " + expOf("" + b2, nn - 1), sig: "E|" + aTxt + "|" + mm + "|" + b2 + "|" + (nn - 1), fb: "That uses one factor too few in the second power. The exponent is the count of factors." });
  var ds = [], usedS = {}, usedT = {};
  usedS[keySig] = 1; usedT["\\(" + keyT + "\\)"] = 1;
  for (var i = 0; i < cands.length && ds.length < 3; i++) {
    var ct = "\\(" + cands[i].t + "\\)";
    if (usedS[cands[i].sig] || usedT[ct]) continue;
    usedS[cands[i].sig] = 1; usedT[ct] = 1;
    ds.push({ t: ct, fb: cands[i].fb });
  }
  return mcq("Which expression is equivalent to \\(" + aTxt + "^{" + mm + "}\\times " + b2 + "^{" + nn + "}\\)?",
    { t: "\\(" + keyT + "\\)", fb: "Correct. Each power expands into its base repeated as a factor, and the two expansions multiply." }, ds,
    "The bases are different, so no exponent law combines them. Expand each power on its own: \\[ \\begin{aligned} " + aTxt + "^{" + mm + "} &= " + expOf(aTxt, mm) + " \\\\ " + b2 + "^{" + nn + "} &= " + expOf("" + b2, nn) + " \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyT + "\\)</b>. As a check, the two powers evaluate to \\(" + fmt(v1) + "\\) and \\(" + fmt(v2) + "\\), and \\(" + fmt(v1) + "\\times " + fmt(v2) + " = " + fmt(val) + "\\).",
    { mode: "evaluate-two-bases", a: A, m: mm, b: b2, n: nn });
}, ["The bases are different, so expand each power on its own.", "Write each power as repeated multiplication: the exponent is the count of factors of its base."]);

// LEVELBASIS: u3-test-the-claim=explain an exponent law from the count of factors in its repeated multiplication expansion (3.11)
E("u3-test-the-claim", 3, ["3.11"], 2, "gen", function () {
  var law = pick(["product", "quotient", "power"]);
  var a = ri(2, 9), m, n, count, exprInner, prompt, solBody, ds;
  function expOf(c) { var parts = []; for (var i = 0; i < c; i++) parts.push("" + a); return parts.join("\\times "); }
  function opt(c, e) { return c + " factors, \\(" + a + "^{" + e + "}\\)"; }
  if (law === "product") {
    m = ri(2, 5); n = ri(2, 5); if (m === 2 && n === 2) n = 3; count = m + n;
    exprInner = a + "^{" + m + "}\\times " + a + "^{" + n + "}";
    prompt = "To explain the product law, a student expands \\(" + exprInner + "\\) as repeated multiplication. How many factors of \\(" + a + "\\) does the expansion have, and what single power is equal to \\(" + exprInner + "\\)?";
    solBody = "Expand both powers and count every factor: \\[ \\begin{aligned} " + exprInner + " &= " + expOf(m) + "\\times " + expOf(n) + " \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] There are \\(" + count + "\\) factors of \\(" + a + "\\) in the expansion. This is the product law: multiplying powers with the same base adds the exponents.";
    ds = [
      { t: opt(m * n, m * n), fb: "That multiplies the exponents. Count the factors in the expansion instead." },
      { t: opt(count, m * n), fb: "The count is right, but the single power does not multiply the exponents. The count itself is the new exponent." },
      { t: opt(m * n, count), fb: "The single power is right, but its exponent comes from counting the factors, not from multiplying." }
    ];
  } else if (law === "quotient") {
    m = ri(3, 6); n = ri(2, 4); if (n >= m - 1) n = m - 2;
    count = m - n;
    exprInner = a + "^{" + m + "}\\div " + a + "^{" + n + "}";
    prompt = "To explain the quotient law, a student expands \\(" + exprInner + "\\) as repeated multiplication and cancels the factors that appear in both the top and the bottom. How many factors of \\(" + a + "\\) are left, and what single power is equal to \\(" + exprInner + "\\)?";
    solBody = "Expand the top and the bottom, then cancel the \\(" + n + "\\) factors that appear in both: \\[ \\begin{aligned} " + exprInner + " &= \\frac{" + expOf(m) + "}{" + expOf(n) + "} \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] There are \\(" + count + "\\) factors of \\(" + a + "\\) left. This is the quotient law: dividing powers with the same base subtracts the exponents.";
    ds = [
      { t: opt(m + n, m + n), fb: "That adds the exponents. Cancel the matching factors, then count what is left." },
      { t: opt(count, m + n), fb: "The count left over is right, but the single power subtracts the exponents instead of adding them." },
      { t: opt(m * n, m * n), fb: "That multiplies the exponents. Expand the top and the bottom, then cancel." }
    ];
  } else {
    m = ri(2, 4); n = ri(2, 3); if (m === 2 && n === 2) n = 3; count = m * n;
    exprInner = "(" + a + "^{" + m + "})^{" + n + "}";
    var groups = [];
    for (var g = 0; g < n; g++) groups.push("(" + expOf(m) + ")");
    prompt = "To explain the power of a power law, a student expands \\(" + exprInner + "\\) as repeated multiplication. How many factors of \\(" + a + "\\) does the expansion have, and what single power is equal to \\(" + exprInner + "\\)?";
    solBody = "The outer exponent gives \\(" + n + "\\) groups of \\(" + m + "\\) factors: \\[ \\begin{aligned} " + exprInner + " &= " + groups.join("\\times ") + " \\\\ &= " + a + "^{" + count + "} \\end{aligned} \\] There are \\(" + count + "\\) factors of \\(" + a + "\\) in the expansion. This is the power of a power law: a power of a power multiplies the exponents.";
    ds = [
      { t: opt(m + n, m + n), fb: "That adds the exponents. The expansion has repeated groups of factors, so multiply to count them." },
      { t: opt(count, m + n), fb: "The count is right, but the single power multiplies the exponents instead of adding them." },
      { t: opt(m + n, count), fb: "The single power is right, but its exponent comes from the groups of factors, not from adding." }
    ];
  }
  return mcq(prompt,
    { t: opt(count, count), fb: "Correct. Counting the factors in the expansion gives the exponent of the single power." }, ds,
    solBody + " So the answer is <b>" + opt(count, count) + "</b>.",
    { mode: "claim-" + law,shape:("claim-" + law), a: a, m: m, n: n });
}, ["Expand each power fully as repeated multiplication before you count anything.", "Count the factors of the base in the expansion. That count is the exponent of the single power."]);
