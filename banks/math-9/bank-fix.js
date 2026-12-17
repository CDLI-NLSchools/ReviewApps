/* REMOVED Nov 26, 2026 (Jason's ruling 2 on the Math 9 guide audit): u2-gap-cylinder-sa-mc.
   Jason ruled the single-solid surface area entries prior knowledge, on the condition
   that no duplicates be created. This entry duplicated u2-pk-sa-cylinder (same solid,
   same answer form), so it was removed rather than flagged. */
// Math 9 pool-gap fill additions (November 9, 2026) question bank
// Cut verbatim from the standalone bank source
// (math-9-review/bank-src.js, lines 5767 to 6408).
// CRMARKS: u1-gap-order-ops-cr=2
// CRMARKS: u1-gap-two-expr-diff-cr=2
// CRMARKS: u1-gap-mean-target-cr=3
// CRMARKS: u1-gap-div-add-cr=3
// CRMARKS: u1-gap-total-change-cr=3
// CRMARKS: u1-gap-brackets-cr=3
// CRMARKS: u2-gap-estimate-gap-cr=2
// CRMARKS: u2-gap-pyramid-slant-cr=3
// CRMARKS: u3-gap-laws-eval-cr=2
// CRMARKS: u3-gap-simplify-sub-cr=2
// CRMARKS: u3-gap-solve-exponent-cr=3
// CRMARKS: u3-gap-sci-product-cr=3
// CRMARKS: u3-gap-growth-excess-cr=3
// CRMARKS: u3-gap-power-diff-cr=3
// CRMARKS: u4-gap-add-eval-cr=2
// CRMARKS: u4-gap-mono-coeff-cr=2
// CRMARKS: u4-gap-area-eval-cr=2
// CRMARKS: u4-gap-sub-eval-neg-cr=3
// CRMARKS: u4-gap-perimeter-eval-cr=2
// CRMARKS: u4-gap-div-eval-cr=2
// CRMARKS: u5-gap-ineq-boundary-cr=2
// CRMARKS: u5-gap-both-sides-cr=2
// CRMARKS: u5-gap-min-items-cr=3
// CRMARKS: u5-gap-solve-eval-cr=3
// CRMARKS: u6-gap-slope-table-cr=2
// CRMARKS: u6-gap-missing-coord-cr=2
// CRMARKS: u6-gap-break-even-cr=3
// CRMARKS: u6-gap-pattern-far-cr=3
// CRMARKS: u6-gap-inverse-cr=3
// CRMARKS: u7-gap-scale-apply-cr=2
// CRMARKS: u7-gap-map-time-cr=2
// CRMARKS: u7-gap-area-scale-cr=3
// CRMARKS: u7-gap-shadow-diff-cr=3
// CRMARKS: u7-gap-perimeter-scale-cr=3
// CRMARKS: u8-gap-reflex-arc-cr=2
// CRMARKS: u8-gap-cyclic-diag-cr=2
// CRMARKS: u8-gap-tangent-central-cr=3
// CRMARKS: u8-gap-chord-bisect-cr=3
// CRMARKS: u8-gap-semicircle-pyth-cr=3
// CRMARKS: u9-gap-freq-mean-cr=2
// CRMARKS: u9-gap-expected-freq-cr=2
// CRMARKS: u9-gap-complement-pct-cr=3
// CRMARKS: u9-gap-mean-diff-cr=3
// CRMARKS: u9-gap-sample-scale-cr=3
// CRMARKS: u9-gap-win-points-cr=3
// CRMARKS: u9-gap-fix-the-survey-cr=3
// CRMARKS: u9-gap-decision-evidence-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-gap-composite-sa-mc=2
// CRMARKS: u2-gap-estimate-best-mc=2
// CRMARKS: u2-gap-why-approx-mc=3
// CRMARKS: u2-gap-number-from-root-mc=2
// CRMARKS: u2-gap-hidden-area-mc=2
// CRMARKS: u2-gap-sa-cans-mc=2
// CRMARKS: u2-gap-pyramid-roof-mc=3
// CRMARKS: u3-gap-laws-mc=3
// CRMARKS: u8-gap-two-theorems-mc=2
// CRMARKS: u9-gap-freq-mean-mc=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-gap-composite-sa-mc=a
// BIMODAL: u2-gap-estimate-best-mc=a
// BIMODAL: u2-gap-why-approx-mc=b
// BIMODAL: u2-gap-number-from-root-mc=a
// BIMODAL: u2-gap-hidden-area-mc=a
// BIMODAL: u2-gap-sa-cans-mc=a
// BIMODAL: u2-gap-pyramid-roof-mc=a
// BIMODAL: u3-gap-laws-mc=b
// BIMODAL: u8-gap-two-theorems-mc=a
// BIMODAL: u9-gap-freq-mean-mc=a
/* Pool-gap fill, November 9, 2026: new Level 2 entries closing the unit-test
   and exam composition gaps found after the level calibration. CR entries
   always return numq; SR entries always return mcq and stay out of CR_MARKS. */

/* Unit 1: Rational Numbers */

// PG. L2, 6.2, CR 2: signed fraction times a negative decimal, then an addition.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-gap-total-change-cr
// CONTEXT: u2-gap-pyramid-slant-cr
// CONTEXT: u2-gap-composite-sa-mc
// CONTEXT: u2-gap-hidden-area-mc
// CONTEXT: u2-gap-sa-cans-mc
// CONTEXT: u2-gap-pyramid-roof-mc
// CONTEXT: u3-gap-growth-excess-cr
// CONTEXT: u4-gap-area-eval-cr
// CONTEXT: u5-gap-min-items-cr
// CONTEXT: u6-gap-break-even-cr
// CONTEXT: u6-gap-inverse-cr
// CONTEXT: u7-gap-scale-apply-cr
// CONTEXT: u7-gap-map-time-cr
// CONTEXT: u7-gap-shadow-diff-cr
// CONTEXT: u8-gap-chord-bisect-cr
// CONTEXT: u8-gap-semicircle-pyth-cr
// CONTEXT: u9-gap-sample-scale-cr
// CONTEXT: u9-gap-win-points-cr
// CONTEXT: u9-gap-complement-pct-cr
// CONTEXT: u9-gap-fix-the-survey-cr
// CONTEXT: u9-gap-decision-evidence-cr
E("u1-gap-order-ops-cr", 1, ["6.2"], 2, "gen", function () {
  var q = pick([2, 4, 5, 8, 10]);
  var p = ri(1, 9);
  var dec = -(ri(2, 12) / 2);
  var add = ri(-30, 30) / 4;
  if (add === 0) add = 1.5;
  var prod = Math.round((p / q) * dec * 10000) / 10000;
  var ans = Math.round((prod + add) * 10000) / 10000;
  var prompt = "Evaluate \\(" + FR(p, q) + " \\times (" + fmt(dec) + ") + " + fmt(add) + "\\). Give your answer as a decimal.";
  var sol = "Multiply first, then add: \\[ \\begin{aligned} " + FR(p, q) + " \\times (" + fmt(dec) + ") &= " + fmt(prod, 4) + " \\\\ " + fmt(prod, 4) + " + " + fmt(add) + " &= " + fmt(ans, 4) + " \\end{aligned} \\] The answer is <b>" + fmt(ans, 4) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-order-ops", p: p, q: q, dec: dec, add: add });
}, ["Follow the order of operations: the multiplication is finished before the addition.", "Change the fraction to a decimal first, then multiply it by the negative decimal."]);

// PG. L2, 6.1, CR 2: evaluate two rational expressions, then give the difference.
E("u1-gap-two-expr-diff-cr", 1, ["6.1"], 2, "gen", function () {
  var d1 = pick([2, 3, 4, 6]), d2 = pick([3, 4, 6, 8]);
  var n1 = ri(1, 7), n2 = ri(1, 7), n3 = ri(1, 7), n4 = ri(1, 7);
  var A = Math.round((n1 / d1 + n2 / d2) * 10000) / 10000;
  var B = Math.round((n3 / d1 - n4 / d2) * 10000) / 10000;
  var ans = Math.round((A - B) * 10000) / 10000;
  var prompt = "Expression A is \\(" + FR(n1, d1) + " + " + FR(n2, d2) + "\\) and expression B is \\(" + FR(n3, d1) + " - " + FR(n4, d2) + "\\). Find the value of A minus B, as a decimal.";
  var sol = "Evaluate each expression first: \\[ \\begin{aligned} A &= " + FR(n1, d1) + " + " + FR(n2, d2) + " = " + fmt(A, 4) + " \\\\ B &= " + FR(n3, d1) + " - " + FR(n4, d2) + " = " + fmt(B, 4) + " \\\\ A - B &= " + fmt(A, 4) + " - " + fmt(B, 4) + " = " + fmt(ans, 4) + " \\end{aligned} \\] The answer is <b>" + fmt(ans, 4) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-two-expr", A: A, B: B });
}, ["Work out the value of each expression on its own before you subtract.", "Start with expression A: add its two fractions using a common denominator."]);

// PG. L1, 6.1, CR 3: mean of four signed-decimal morning temperatures; the mean
// itself is the graded answer. Rewritten December 16, 2026 under Jason's no-bolt-on
// ruling: the earlier form graded the distance from the mean to a manufactured
// target temperature. Level 2 to 1 the same day: with the bolt-on step gone, the
// demand is one taught routine (add four signed decimals, divide by 4), this bank's
// Level 1 demand. Flagged for Jason in the rewrite report.
E("u1-gap-mean-target-cr", 1, ["6.1"], 1, "gen", function () {
  var t1 = ri(-80, 80), t2 = ri(-80, 80), t3 = ri(-80, 80);
  var rem = (4 - (((t1 + t2 + t3) % 4) + 4) % 4) % 4;
  var t4 = rem + 4 * ri(-18, 18);
  if (t4 < -80 || t4 > 80) t4 = rem;
  var vals = [t1 / 10, t2 / 10, t3 / 10, t4 / 10];
  var sum = (t1 + t2 + t3 + t4) / 10;
  var mean = (t1 + t2 + t3 + t4) / 40;
  var ans = Math.round(mean * 100) / 100;
  var prompt = "Four morning temperatures in degrees are " + vals.map(function (v) { return fmt(v); }).join(", ") + ". Find the mean of the four temperatures, in degrees.";
  var sol = "Add the four temperatures, then divide the total by 4: \\[ \\begin{aligned} \\text{sum} &= " + fmt(vals[0]) + " + " + fmt(vals[1]) + " + " + fmt(vals[2]) + " + " + fmt(vals[3]) + " = " + fmt(sum) + " \\\\ \\text{mean} &= \\frac{" + fmt(sum) + "}{4} = " + fmt(mean) + " \\end{aligned} \\] The answer is <b>" + fmt(mean) + "</b> degrees.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-mean", mean: mean });
}, ["The mean is the total of the values divided by how many values there are.", "Add the four temperatures together as the first step."]);

// PG. L2, 6.1/6.2, CR 3: fraction division (flip), then an unlike-denominator addition.
E("u1-gap-div-add-cr", 1, ["6.1", "6.2"], 2, "gen", function () {
  var q = pick([3, 4, 5, 6]);
  var r = pick([2, 3]);
  var p = r * ri(2, 5);
  var f = pick([4, 8]);
  var e = ri(1, f - 1);
  var quot = p / r;
  var ans = Math.round((quot + e / f) * 1000) / 1000;
  var prompt = "Evaluate \\(" + FR(p, q) + " \\div " + FR(r, q) + " + " + FR(e, f) + "\\). Give your answer as a decimal.";
  var sol = "Divide first by multiplying by the reciprocal, then add: \\[ \\begin{aligned} " + FR(p, q) + " \\div " + FR(r, q) + " &= " + FR(p, q) + " \\times " + FR(q, r) + " = " + fmt(quot) + " \\\\ " + fmt(quot) + " + " + FR(e, f) + " &= " + fmt(quot) + " + " + fmt(e / f, 3) + " = " + fmt(ans, 3) + " \\end{aligned} \\] The answer is <b>" + fmt(ans, 3) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-div-add", p: p, q: q, r: r, e: e, f: f });
}, ["Division is the first job: flip the divisor and multiply, then do the addition.", "Rewrite the division as a multiplication by the reciprocal of the second fraction."]);

// PG. L2, 6.1, CR 3: total of three signed amounts, then the change from a round bill.
E("u1-gap-total-change-cr", 1, ["6.1"], 2, "gen", function () {
  var a1 = ri(300, 2400) / 100, a2 = ri(200, 1800) / 100, disc = ri(100, 800) / 100;
  var total = Math.round((a1 + a2 - disc) * 100) / 100;
  var bill = total <= 30 ? 50 : 100;
  var ans = Math.round((bill - total) * 100) / 100;
  var prompt = "A shopper buys two items priced at $" + a1.toFixed(2) + " and $" + a2.toFixed(2) + ". A coupon takes $" + disc.toFixed(2) + " off the total. The shopper pays with a $" + bill + " bill. How much change does the shopper get, in dollars?";
  var sol = "Find the amount owed first, then subtract it from the bill: \\[ \\begin{aligned} \\text{total} &= " + a1.toFixed(2) + " + " + a2.toFixed(2) + " - " + disc.toFixed(2) + " = " + total.toFixed(2) + " \\\\ \\text{change} &= " + bill + " - " + total.toFixed(2) + " = " + ans.toFixed(2) + " \\end{aligned} \\] The answer is <b>$" + ans.toFixed(2) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-total-change", total: total, bill: bill });
}, ["The change depends on the final total, so work out what is owed before you subtract.", "Add the two prices and take the coupon off as the first step."]);

// PG. L2, 6.2, CR 3: brackets with signed decimals, then multiply, then add a fraction value.
E("u1-gap-brackets-cr", 1, ["6.2"], 2, "gen", function () {
  var d1 = ri(-40, 60) / 10, d2 = ri(-40, 60) / 10;
  var mult = ri(2, 6);
  var f = pick([2, 4, 8]);
  var e = ri(1, f - 1);
  var inner = Math.round((d1 - d2) * 10) / 10;
  var ans = Math.round((inner * mult + e / f) * 1000) / 1000;
  var prompt = "Evaluate \\(((" + fmt(d1) + ") - (" + fmt(d2) + ")) \\times " + mult + " + " + FR(e, f) + "\\). Give your answer as a decimal.";
  var sol = "Work out the brackets first, then multiply, then add: \\[ \\begin{aligned} (" + fmt(d1) + ") - (" + fmt(d2) + ") &= " + fmt(inner) + " \\\\ " + fmt(inner) + " \\times " + mult + " &= " + fmt(inner * mult) + " \\\\ " + fmt(inner * mult) + " + " + fmt(e / f, 3) + " &= " + fmt(ans, 3) + " \\end{aligned} \\] The answer is <b>" + fmt(ans, 3) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-brackets", inner: inner, mult: mult });
}, ["Brackets are evaluated before any multiplication or addition outside them.", "Subtract the two decimals inside the brackets as the first step."]);

/* Unit 2: Square Roots and Surface Area */

// PG. L2, 6.5, CR 2: estimate a square root to 1 decimal place from the closest perfect squares (revised Nov 12, 2026 at Jason's direction: the earlier version also asked for the gap to the perfect square, two asks in one question; now the estimate only, tolerance 0.1, worked solution gives the best estimate).
E("u2-gap-estimate-gap-cr", 2, ["6.5"], 2, "gen", function () {
  var n = u2nonSquare(30, 95);
  var lo = Math.floor(Math.sqrt(n));
  var gapLo = n - lo * lo, gapHi = (lo + 1) * (lo + 1) - n;
  var best = gapLo <= gapHi ? lo : lo + 1;
  var est = Math.round(Math.sqrt(n) * 10) / 10;
  var t1 = Math.round((est - 0.1) * 10) / 10, t2 = Math.round((est + 0.1) * 10) / 10;
  var sq = function (x) { return Math.round(x * x * 100) / 100; };
  var prompt = "Estimate \\(\\sqrt{" + n + "}\\). Give your answer to 1 decimal place.";
  var sol = "The perfect squares near " + n + " are \\(" + lo + "^{2} = " + (lo * lo) + "\\) and \\(" + (lo + 1) + "^{2} = " + ((lo + 1) * (lo + 1)) + "\\), so \\(\\sqrt{" + n + "}\\) lies between " + lo + " and " + (lo + 1) + ", nearer to " + best + ". Squaring the tenths around the estimate: \\[ \\begin{aligned} " + fmt(t1, 1) + "^{2} &= " + fmt(sq(t1), 2) + " \\\\ " + fmt(est, 1) + "^{2} &= " + fmt(sq(est), 2) + " \\\\ " + fmt(t2, 1) + "^{2} &= " + fmt(sq(t2), 2) + " \\end{aligned} \\] " + fmt(sq(est), 2) + " is the closest of these to " + n + ", so the best estimate is <b>" + fmt(est, 1) + "</b>.";
  return numq(prompt, est, 0.1, sol, { mode: "gap-estimate-gap", n: n, best: best });
}, ["An estimate uses the perfect square nearest to the number under the root.", "List the perfect squares just below and just above the number first."]);

// PG. L2, 9.3, CR 3: surface area of a square pyramid with the slant height derived by Pythagoras.
E("u2-gap-pyramid-slant-cr", 2, ["9.3"], 2, "gen", function () {
  var tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [20, 21, 29]]);
  var swap = Math.random() < 0.5;
  var kk = pick([1, 2, 3]);
  var half = (swap ? tr[1] : tr[0]) * kk, height = (swap ? tr[0] : tr[1]) * kk, slant = tr[2] * kk;
  var base = 2 * half;
  var sa = base * base + 2 * base * slant;
  var thing = pick(["pyramid", "tent", "monument"]);
  var prompt = thing === "tent"
    ? "A tent is shaped like a square pyramid. Its base has side length " + base + " cm and its vertical height is " + height + " cm. Find the total surface area of the tent, in square centimetres."
    : "A square " + thing + " has a base with side length " + base + " cm and a vertical height of " + height + " cm. Find the total surface area of the " + thing + ", in square centimetres.";
  var sol = "The slant height is not given, so find it with the Pythagorean theorem using half the base and the height: \\[ \\begin{aligned} \\text{slant}^{2} &= " + half + "^{2} + " + height + "^{2} = " + (half * half + height * height) + " \\\\ \\text{slant} &= " + slant + " \\end{aligned} \\] Now build the surface from its faces: the square base has area " + (base * base) + ", and each of the four triangular faces has area " + (base * slant / 2) + " (half of " + base + " times " + slant + "): \\[ \\begin{aligned} SA &= " + (base * base) + " + 4(" + (base * slant / 2) + ") \\\\ &= " + sa + " \\end{aligned} \\] The answer is <b>" + sa + " cm\\(^{2}\\)</b>.";
  var q = numq(prompt, sa, 0.01, sol, { mode: "gap-pyramid-slant", base: base, height: height, slant: slant });
  q.figure = solPyramid(base, height, fmt(base) + " cm", fmt(height) + " cm", "?", "Square pyramid with base side and height labelled and slant height unknown");
  return q;
}, ["The triangular faces need the slant height, which the pyramid does not state directly.", "Halve the base side, then use the Pythagorean theorem with the height to get the slant height."]);

// PG. L2, 9.2, SR: surface area of a two-solid composite (box joined to a triangular prism).
E("u2-gap-composite-sa-mc", 2, ["9.2"], 2, "gen", function () {
  var tr = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]);
  var a = tr[0], b = tr[1], c = tr[2];
  var L = ri(5, 12), W = ri(4, 9), H = ri(3, 8);
  if (a > W) W = ri(a, 9);
  var saBox = 2 * (L * W + L * H + W * H);
  var saPrism = a * b + (a + b + c) * L;
  var contact = a * L;
  var tot = saBox + saPrism - 2 * contact;
  var prompt = "A display stand is made from a box and a right triangular prism joined together. The box measures " + L + " cm long, " + W + " cm wide and " + H + " cm high. The prism is " + L + " cm long, and each triangular end is a right triangle with legs " + a + " cm and " + b + " cm and hypotenuse " + c + " cm. The prism sits on top of the box, and the two solids touch over a rectangle " + a + " cm by " + L + " cm. What is the total surface area of the stand, in square centimetres?";
  var sol = "Find each solid from its faces, then subtract the touching rectangle twice because it is hidden on both solids. The box has face areas " + (L * W) + ", " + (L * H) + " and " + (W * H) + ", each twice, giving " + saBox + ". The prism has two triangular ends of area " + (a * b / 2) + " each and three rectangles of areas " + (a * L) + ", " + (b * L) + " and " + (c * L) + ", giving " + saPrism + ": \\[ \\begin{aligned} SA &= " + saBox + " + " + saPrism + " - 2(" + contact + ") \\\\ &= " + tot + " \\end{aligned} \\] The answer is <b>" + tot + " cm\\(^{2}\\)</b>.";
  var q = mcq(prompt,
    { t: fmt(tot), fb: "Correct: both solids are counted, and the hidden touching rectangle is removed from each one." },
    [{ t: fmt(saBox + saPrism), fb: "That adds the two solids but leaves the hidden touching faces counted on both solids." },
     { t: fmt(saBox + saPrism - contact), fb: "That removes the touching rectangle only once, but it is hidden on both solids, so it must come off twice." },
     { t: fmt(saBox + saPrism - 3 * contact), fb: "That removes the touching rectangle three times; it is hidden on exactly two faces, one on each solid." }],
    sol, { mode: "gap-composite-sa", tot: tot });
  if (a <= W) q.figure = solBoxTri(a, b, c, L, W, H, fmt(a) + " cm", fmt(b) + " cm", fmt(c) + " cm", fmt(L) + " cm", fmt(W) + " cm", fmt(H) + " cm", "Triangular prism on a box with labelled dimensions");
  return q;
}, ["Treat the stand as two separate solids first, then adjust for the join.", "Add the two surface areas, then subtract the touching rectangle twice since it is hidden on both solids."]);


// Repeat-fix tranche (Nov 19, 2026): eight Level 2 multiple-choice
// entries for Unit 2, authored after set G6N4MM dealt the unit's two
// Level 2 MC generators (u2-spot-error, u2-gap-composite-sa-mc) seven
// times between them to fill the unit test's 7-item Level 2 band.
// Each entry below covers an indicator that had no Level 2 MC entry;
// together with the two existing entries the unit's Level 2 MC pool
// stands at 10 distinct entries against the 7-item band.

// PG. L2, 6.5, SR: best one-decimal estimate of a square root, judged
// by squaring the neighbouring tenths (the MC companion to the
// u2-gap-estimate-gap-cr written entry on the same indicator).
E("u2-gap-estimate-best-mc", 2, ["6.5"], 2, "gen", function () {
  var n = u2nonSquare(12, 399);
  var lo = Math.floor(Math.sqrt(n)), hi = lo + 1;
  var est = u2r1(Math.sqrt(n));
  var sq = function (x) { return Math.round(x * x * 100) / 100; };
  var cands = [u2r1(est - 0.2), u2r1(est + 0.2), lo, hi, u2r1(est - 0.5), u2r1(est + 0.5)];
  var ds = [];
  for (var i = 0; i < cands.length && ds.length < 3; i++) {
    var v = cands[i];
    if (v > 0 && v !== est && !ds.some(function (d) { return d.v === v; })) {
      ds.push({ v: v, fb: "Square it: " + fmt(v) + " squared is " + fmt(sq(v)) + ", which is farther from " + n + " than " + fmt(sq(est)) + " is." });
    }
  }
  var prompt = "What is the best estimate for \\(\\sqrt{" + n + "}\\), to one decimal place?";
  var sol = "The perfect squares near " + n + " are \\(" + lo + "^{2} = " + (lo * lo) + "\\) and \\(" + hi + "^{2} = " + (hi * hi) + "\\), so the root lies between " + lo + " and " + hi + ". Squaring the tenths around the root: \\[ \\begin{aligned} " + fmt(u2r1(est - 0.1), 1) + "^{2} &= " + fmt(sq(u2r1(est - 0.1)), 2) + " \\\\ " + fmt(est, 1) + "^{2} &= " + fmt(sq(est), 2) + " \\\\ " + fmt(u2r1(est + 0.1), 1) + "^{2} &= " + fmt(sq(u2r1(est + 0.1)), 2) + " \\end{aligned} \\] " + fmt(sq(est), 2) + " is the closest of these to " + n + ", so the best estimate is <b>" + fmt(est, 1) + "</b>.";
  return mcq(prompt, { t: fmt(est), fb: "Yes: " + fmt(est) + " squared is " + fmt(sq(est)) + ", the closest square to " + n + "." }, fmtPairDs(fmt(est), ds), sol, { mode: "gap-estimate-best", n: n });
}, ["Find the perfect squares just below and just above the number.", "Square the one-decimal values near the root and see which square lands closest to the number."]);

// PG. L2, 6.7, SR: why a calculator root is an approximation, with the
// value and its display drawn fresh each time (the generator form of
// the Level 1 u2-why-approx varset's fixed displays).
E("u2-gap-why-approx-mc", 2, ["6.7"], 2, "gen", function () {
  var n = u2nonSquare(5, 99);
  var disp = Math.sqrt(n).toFixed(7);
  var prompt = "A calculator shows \\(\\sqrt{" + n + "} \\approx " + disp + "\\). A student writes \\(\\sqrt{" + n + "} = " + disp + "\\) and says the value is exact. Which statement is correct?";
  var sol = "Squaring the screen value gives " + (parseFloat(disp) * parseFloat(disp)).toFixed(7) + ", close to " + n + " but not equal to it, because the true decimal continues past the digits the screen can hold. The screen value is <b>an approximation, not the exact value</b>.";
  return mcq(prompt,
    { t: "It is rounded: the root's decimal digits continue forever, so the screen shows only the first few of them", fb: "Right: the display is cut off and rounded, so its square misses " + n + " slightly." },
    [{ t: "It is exact: a value with seven decimal places has no more digits after the ones the screen is showing", fb: "Many places still means rounded: the digits continue beyond the ones shown." },
     { t: "The calculator made an arithmetic error: a correctly working calculator would show the root in full", fb: "The calculator works properly: the limit is how many digits the screen can hold." },
     { t: "The root of " + n + " is a whole number, so a screen value with decimals in it cannot be the right value", fb: n + " is not a perfect square, so its root is not a whole number." }],
    sol, { mode: "gap-why-approx", n: n });
}, ["Ask whether squaring the shown value gives back the starting number exactly.", "Think about whether the decimal digits of the root ever come to an end."]);

// PG. L2, 6.8, SR: a number whose root lies between two decimal
// endpoints (the Level 1 u2-root-between uses whole-number endpoints;
// decimal endpoints make the squaring, not the rooting, the work).
E("u2-gap-between-decimals-mc", 2, ["6.8"], 2, "gen", function () {
  var a = ri(21, 89) / 10;
  var b = u2r1(a + pick([0.8, 0.9, 1.0, 1.1, 1.2]));
  var a2 = u2r2(a * a), b2 = u2r2(b * b);
  var m = u2r2(a2 + (b2 - a2) * pick([0.3, 0.4, 0.5, 0.6, 0.7]));
  var above = u2r2(b2 + ri(2, 9));
  var prompt = "Which number has a square root between " + fmt(a) + " and " + fmt(b) + "?";
  var sol = "Square the endpoints: \\(" + fmt(a) + "^{2} = " + fmt(a2) + "\\) and \\(" + fmt(b) + "^{2} = " + fmt(b2) + "\\). Only " + fmt(m) + " lies between those squares, so the number is <b>" + fmt(m) + "</b>.";
  return mcq(prompt, { t: fmt(m), fb: "Yes: " + fmt(m) + " lies between " + fmt(a2) + " and " + fmt(b2) + "." },
    fmtPairDs(fmt(m), [
      { v: a2, fb: "Its square root is exactly " + fmt(a) + ", which is an endpoint, not between." },
      { v: b2, fb: "Its square root is exactly " + fmt(b) + ", which is an endpoint, not between." },
      { v: above, fb: "Its square root is more than " + fmt(b) + ": square the endpoints to check." }]),
    sol, { mode: "gap-between-decimals", a: a, b: b });
}, ["Square the two given numbers to turn the question into a range for the number itself.", "Check which candidate falls between the two squares you just found."]);

// PG. L2, 6.11, SR: recover the number from its root, with improper
// fraction roots and decimal roots beyond the Level 1 entry's ranges
// (u2-square-from-root is the Level 1 form of the same indicator).
E("u2-gap-number-from-root-mc", 2, ["6.11"], 2, "gen", function () {
  if (pick(["fraction", "decimal"]) === "fraction") {
    var p = ri(4, 12), q = ri(2, 11), g = 0;
    while ((p <= q || u2gcd(p, q) !== 1) && g < 80) { p = ri(4, 12); q = ri(2, 11); g++; }
    var ans = "\\(" + FR(p * p, q * q) + "\\)";
    var fopts = [{ t: "\\(" + FR(p * p, q) + "\\)", fb: "Only the top was squared: the bottom must be squared too." },
                 { t: "\\(" + FR(p, q * q) + "\\)", fb: "Only the bottom was squared: the top must be squared too." },
                 { t: "\\(" + FR(2 * p, q) + "\\)", fb: "That doubles the root: squaring means multiplying the root by itself." }];
    return mcq("A positive number has square root \\(" + FR(p, q) + "\\). What is the number?", { t: ans, fb: "Yes: square the top and the bottom separately." }, fopts,
      "Squaring undoes a square root, and a fraction is squared top and bottom: \\[ \\left(" + FR(p, q) + "\\right)^{2} = " + FR(p * p, q * q) + " \\] The number is <b>" + ans + "</b>.",
      { mode: "gap-from-root-fraction",shape:"gap-from-root-fraction", p: p, q: q });
  }
  var k = ri(11, 49); if (k % 10 === 0) k++;
  var rd = k / 10, nd = u2r2(rd * rd);
  var dcands = [{ v: u2r2(2 * rd), fb: "That is " + fmt(rd) + " doubled, not squared: squaring means " + fmt(rd) + " times " + fmt(rd) + "." }];
  u2d3(nd, [u2r2(nd + 1), u2r2(nd - 1), u2r2(nd + rd), u2r2(rd * rd + 2)]).forEach(function (d) {
    dcands.push({ v: d, fb: "That value does not come from squaring " + fmt(rd) + ": try " + fmt(rd) + " times " + fmt(rd) + "." });
  });
  return mcq("A positive number has square root " + fmt(rd) + ". What is the number?", { t: fmt(nd), fb: "Yes: " + fmt(rd) + " squared equals " + fmt(nd) + "." }, fmtPairDs(fmt(nd), dcands.slice(0, 3)),
    "Squaring undoes a square root: \\[ " + fmt(rd) + "^{2} = " + fmt(rd) + " \\times " + fmt(rd) + " = " + fmt(nd) + " \\] The number is <b>" + fmt(nd) + "</b>.",
    { mode: "gap-from-root-decimal",shape:"gap-from-root-decimal", r: rd });
}, ["Squaring and square roots undo each other, so square the given root.", "For a fraction, square the top and the bottom separately; for a decimal, multiply it by itself."]);

// PG. L2, 3.3, SR: judge perfect squares in decimal and fraction form
// with near-miss distractors (the Level 1 u2-identify-square uses
// neighbouring values; here each distractor fails the square test in
// a different part, so the test itself has to be carried out).
E("u2-gap-perfect-square-mc", 2, ["3.3"], 2, "gen", function () {
  function isSqInt(x) { var s = Math.round(Math.sqrt(x)); return s * s === x; }
  if (pick(["decimal", "fraction"]) === "decimal") {
    var k = ri(13, 39); if (k % 10 === 0) k++;
    var rd = k / 10, nd = u2r2(rd * rd);
    var offs = [0.11, -0.09, 0.21, -0.19, 0.31, 1.01, -0.29];
    var ds = [];
    for (var i = 0; i < offs.length && ds.length < 3; i++) {
      var v = u2r2(nd + offs[i]);
      if (v > 0 && v !== nd && !isSqInt(Math.round(v * 100) * 100) && !ds.some(function (d) { return d.v === v; })) {
        ds.push({ v: v, fb: "No number times itself gives " + fmt(v) + ": test the nearby tenths." });
      }
    }
    return mcq("Which number is a perfect square?", { t: fmt(nd), fb: "Yes: " + fmt(rd) + " times " + fmt(rd) + " equals " + fmt(nd) + "." }, fmtPairDs(fmt(nd), ds),
      "Only one value is a number times itself: \\(" + fmt(rd) + " \\times " + fmt(rd) + " = " + fmt(nd) + "\\). The perfect square is <b>" + fmt(nd) + "</b>.",
      { mode: "gap-perfect-decimal", n: nd });
  }
  var p = ri(2, 9), q = ri(3, 11), g = 0;
  while (u2gcd(p, q) !== 1 && g < 60) { p = ri(2, 9); q = ri(3, 11); g++; }
  var fopts = [{ t: "\\(" + FR(p * p + 1, q * q) + "\\)", fb: "The top part is not a square number, so the fraction is not one." },
               { t: "\\(" + FR(p * p, q * q + 1) + "\\)", fb: "The bottom part is not a square number, so the fraction is not one." },
               { t: "\\(" + FR(p * p + 2, q * q) + "\\)", fb: "The top part sits between two squares, so it is not a square." }];
  return mcq("Which number is a perfect square?", { t: "\\(" + FR(p * p, q * q) + "\\)", fb: "Yes: the top and bottom are both perfect squares." }, fopts,
    "A fraction is a perfect square when its top and bottom are both perfect squares: \\(\\left(" + FR(p, q) + "\\right)^{2} = " + FR(p * p, q * q) + "\\). The perfect square is <b>\\(" + FR(p * p, q * q) + "\\)</b>.",
    { mode: "gap-perfect-fraction", p: p, q: q });
}, ["A perfect square is a number multiplied by itself, in whole, decimal or fraction form.", "For a fraction, check the top and the bottom separately; for a decimal, test the nearby tenths."]);

// PG. L2, 9.1, SR: the hidden area at a join, as a choice among the
// named miscounts (u2-overlap-hidden asks the same thing as a written
// entry; this is its multiple-choice companion on the indicator).
E("u2-gap-hidden-area-mc", 2, ["9.1"], 2, "gen", function () {
  var p = ri(2, 11), q = ri(2, 10);
  var ctx = pick([
    "A small box sits on top of a larger box. The two boxes touch over a rectangle that measures ",
    "A right triangular prism sits on top of a box. The prism and the box touch over a rectangle that measures ",
    "Two boxes are joined face to face over a rectangle that measures "]);
  var prompt = ctx + p + " cm by " + q + " cm. How much surface area is hidden in total where the two solids touch, in square centimetres?";
  var sol = "The touching rectangle has area \\(" + p + " \\times " + q + " = " + (p * q) + "\\). It hides one face on each solid, so it is hidden twice: \\[ \\begin{aligned} \\text{hidden} &= 2 \\times " + (p * q) + " \\\\ &= " + (2 * p * q) + " \\end{aligned} \\] The total hidden surface area is <b>" + (2 * p * q) + " cm\\(^{2}\\)</b>.";
  return mcq(prompt, { t: String(2 * p * q), fb: "Correct: the touching rectangle hides one face on each solid, so it is hidden twice." },
    [{ t: String(p * q), fb: "That counts the touching rectangle once, but it hides a face on each of the two solids." },
     { t: String(3 * p * q), fb: "That counts the touching rectangle three times; it hides exactly two faces, one on each solid." },
     { t: String(4 * p * q), fb: "That counts the touching rectangle four times; only two faces are hidden at the join." }],
    sol, { mode: "gap-hidden-area", p: p, q: q });
}, ["The touching rectangle is hidden on both solids, not just on one of them.", "Find the area of the touching rectangle first, then double it."]);

// PG. L2, 9.2, SR: cylinder surface area as a choice among the named
// omissions (u2-sa-single's cylinder mode is a written entry; this is
// the multiple-choice form, distractors built by leaving parts out).

// PG. L2, 9.3, SR: a surface-area problem carried through to a count
// of cans (u2-sa-problem's cans mode is a written entry; here the
// rounding and face-count errors are the choices offered).
E("u2-gap-sa-cans-mc", 2, ["9.3"], 2, "gen", function () {
  var l = 0, w = 0, h = 0, sa = 0, cover = 0, cans = 0, ds = [], tries = 0;
  do {
    l = ri(4, 11) / 2; w = ri(3, 9) / 2; h = ri(3, 8) / 2;
    sa = 2 * (l * w + l * h + w * h);
    cover = pick([8, 10, 12, 15, 20]);
    cans = Math.ceil(sa / cover - 1e-9);
    ds = [];
    var fl = Math.floor(sa / cover + 1e-9);
    if (fl >= 1 && fl !== cans) ds.push({ t: String(fl), fb: "That rounds the division down: the last part of the tank would be left unpainted." });
    var c5 = Math.ceil((sa - l * w) / cover - 1e-9);
    if (c5 >= 1 && c5 !== cans && !ds.some(function (d) { return d.t === String(c5); })) ds.push({ t: String(c5), fb: "That leaves out one face of the tank before dividing: every face is painted." });
    if (!ds.some(function (d) { return d.t === String(cans + 1); })) ds.push({ t: String(cans + 1), fb: "That is one can more than the division requires: the quotient already rounds up to the answer." });
    tries++;
  } while (ds.length < 3 && tries < 60);
  var prompt = "A storage tank shaped like a right rectangular prism measures " + fmt(l) + " m long, " + fmt(w) + " m wide and " + fmt(h) + " m high. It will be painted on the outside, on all faces. One can of paint covers " + cover + " square metres. How many cans of paint are needed?";
  var sol = "Find the surface area first: the tank's three face areas are " + fmt(l * w) + ", " + fmt(l * h) + " and " + fmt(w * h) + ", and each face has a matching opposite face: \\[ \\begin{aligned} SA &= 2(" + fmt(l * w) + ") + 2(" + fmt(l * h) + ") + 2(" + fmt(w * h) + ") \\\\ &= " + fmt(sa) + " \\end{aligned} \\] Then \\(" + fmt(sa) + " \\div " + cover + " \\approx " + fmt(u2r2(sa / cover)) + "\\), so a part can is not enough and the count rounds up. The number of cans needed is <b>" + cans + "</b>.";
  var qq = mcq(prompt, { t: String(cans), fb: "Correct: the surface area divided by the coverage, rounded up." }, ds.slice(0, 3), sol, { mode: "gap-sa-cans", l: l, w: w, h: h, cover: cover });
  qq.figure = solRectPrism(l, w, h, fmt(l) + " m", fmt(w) + " m", fmt(h) + " m", "Rectangular prism tank with labelled dimensions");
  return qq;
}, ["Work out the total surface area before you think about cans.", "Divide the surface area by the coverage per can, and remember a part can is not enough."]);


// Follow-up tranche (Nov 19, 2026): one Level 3 multiple-choice entry
// for Unit 2, closing the structural repeat of u2-best-estimate-side
// left by the repeat-fix tranche above. The unit's Level 3 MC pool
// rises from 2 entries to 3 against the unit test's 2-item Level 3
// band, so the selected-response draw no longer has to re-deal the
// entry the constructed-response section claims. See the addendum in
// Math-9-Unit-2-Repeat-Fix-Report-2026-11-19.md.

// PG. L2, 9.2, SR: surface area of a box with a square pyramid roof,
// where the roof's slant height must be derived by the Pythagorean
// theorem before any face can be counted (the Level 2 composite entry
// u2-gap-composite-sa-mc is given every dimension it needs; here the
// slant height is found first, then the two solids' surface areas
// are added and the join is taken off twice).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.2 names the surface area of a composite 3-D object; the slant height is one taught Pythagoras step inside the taught composite routine (each solid in full, the overlap subtracted twice).
// LEVELBASIS: u2-gap-pyramid-roof-mc=composite surface area with a slant height found by Pythagoras (9.2)
E("u2-gap-pyramid-roof-mc", 2, ["9.2"], 2, "gen", function () {
  var s = 0, hb = 0, hp = 0, slant = 0, key = 0, d1 = 0, d2 = 0, d3 = 0, tries = 0;
  do {
    var tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]);
    var swap = Math.random() < 0.5;
    var kk = pick([1, 2]);
    var half = (swap ? tr[1] : tr[0]) * kk;
    hp = (swap ? tr[0] : tr[1]) * kk;
    slant = tr[2] * kk;
    s = 2 * half;
    hb = ri(3, 9);
    key = s * s + 4 * s * hb + 2 * s * slant;
    d1 = key + 2 * s * s;
    d2 = key + s * s;
    d3 = s * s + 4 * s * hb + 2 * s * hp;
    tries++;
  } while ((new Set([key, d1, d2, d3]).size < 4 || new Set([String(key).length, String(d1).length, String(d2).length, String(d3).length]).size > 1) && tries < 80);
  var thing = pick(["model building", "garden shed", "lookout tower"]);
  var prompt = "A " + thing + " is built from a square box with a square pyramid roof on top. The box measures " + s + " cm long, " + s + " cm wide and " + hb + " cm high. The base of the pyramid exactly covers the top of the box, and the pyramid's vertical height is " + hp + " cm. What is the total surface area of the " + thing + ", in square centimetres?";
  var sol = "The triangular faces of the roof need the slant height, which is not given. It is the hypotenuse of a right triangle whose legs are half the base side, " + half + ", and the pyramid's height, " + hp + ": \\[ \\begin{aligned} \\text{slant}^{2} &= " + half + "^{2} + " + hp + "^{2} = " + (half * half + hp * hp) + " \\\\ \\text{slant} &= " + slant + " \\end{aligned} \\] Now find each solid's surface area on its own. The box has two square faces of area " + (s * s) + " and four side faces, each " + s + " by " + hb + ", so its surface area is " + (2 * s * s + 4 * s * hb) + ". The roof has a square base of area " + (s * s) + " and four triangular faces, each with base " + s + " and height " + slant + ", so its surface area is " + (s * s + 2 * s * slant) + ". The square where the roof sits is hidden on both solids, so it comes off twice: \\[ \\begin{aligned} SA &= " + (2 * s * s + 4 * s * hb) + " + " + (s * s + 2 * s * slant) + " - 2(" + (s * s) + ") \\\\ &= " + key + " \\end{aligned} \\] The total surface area is <b>" + key + " cm\\(^{2}\\)</b>.";
  return mcq(prompt, { t: String(key), fb: "Correct: the slant height comes from the Pythagorean theorem, and the square hidden at the join comes off both solids." },
    [{ t: String(d1), fb: "That adds the two solids whole: the square where the roof meets the box is hidden on both solids, so it must come off both." },
     { t: String(d2), fb: "That takes the hidden square off only once: it is a face of each solid, so it comes off twice." },
     { t: String(d3), fb: "That uses the pyramid's vertical height as the slant height: the triangular faces need the slant height, found with the Pythagorean theorem." }],
    sol, { mode: "gap-pyramid-roof", s: s, hb: hb, hp: hp, slant: slant });
}, ["The roof's triangular faces need the slant height, which the problem does not state directly.", "Halve the base side and use the Pythagorean theorem with the pyramid's height to get the slant height, then add both surface areas and take the hidden square off twice."]);


/* Unit 3: Powers and Exponent Laws */

// PG. L2, 3.12, CR 2: product law and quotient law chained, then evaluate.
E("u3-gap-laws-eval-cr", 3, ["3.12"], 2, "gen", function () {
  var a = pick([2, 3]);
  var m = ri(2, 4), n = ri(2, 4), p = ri(1, 3); if (m + n - p < 2) p = 1;
  var tot = m + n - p;
  var val = Math.pow(a, tot);
  var prompt = "Evaluate \\(\\frac{" + a + "^{" + m + "} \\times " + a + "^{" + n + "}}{" + a + "^{" + p + "}}\\).";
  var sol = "Multiply with the product law first, then divide with the quotient law: \\[ \\begin{aligned} " + a + "^{" + m + "} \\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ " + a + "^{" + (m + n) + "} \\div " + a + "^{" + p + "} &= " + a + "^{" + tot + "} = " + fmt(val) + " \\end{aligned} \\] The answer is <b>" + fmt(val) + "</b>.";
  return numq(prompt, val, 0.01, sol, { mode: "gap-laws-eval", a: a, tot: tot });
}, ["Same-base powers are combined with the exponent laws before anything is evaluated.", "Add the exponents for the multiplication in the numerator as the first step."]);

// PG. L2, 3.12, CR 2: simplify in x with the laws; the simplified
// expression is the graded product. Rewritten December 16, 2026
// under Jason's G1 ruling (operate-then-evaluate items grade the
// simplified expression, not the final substituted value): the
// substitution step is removed because substituting first reaches
// the same number without applying the laws.
E("u3-gap-simplify-sub-cr", 3, ["3.12"], 2, "gen", function () {
  var a = ri(2, 4), b = ri(2, 4), c = ri(1, 2);
  var e = a + b - c;
  var prompt = "Simplify \\(\\frac{x^{" + a + "} \\times x^{" + b + "}}{x^{" + c + "}}\\). Give the simplified expression as a single power.";
  var sol = "Simplify with the product and quotient laws: \\[ \\begin{aligned} \\frac{x^{" + a + "} \\times x^{" + b + "}}{x^{" + c + "}} &= \\frac{x^{" + (a + b) + "}}{x^{" + c + "}} \\\\ &= x^{" + e + "} \\end{aligned} \\] The simplified expression is <b>\\(x^{" + e + "}\\)</b>.<br><br><b>Marking points (2 marks):</b> 1 mark for applying the product law in the numerator, giving \\(x^{" + (a + b) + "}\\). 1 mark for applying the quotient law to reach the single power \\(x^{" + e + "}\\).";
  return textq(prompt, ["x^{" + e + "}"], sol, { mode: "gap-simplify-sub", e: e });
}, ["The expression must be simplified to a single power; the exponent laws do the work.", "Add the exponents in the numerator as the first step."]);

// PG. L2, 3.11/3.12, CR 3: solve for the exponent by writing the target as a power of the base.
E("u3-gap-solve-exponent-cr", 3, ["3.11", "3.12"], 2, "gen", function () {
  var a = pick([2, 3, 5]);
  var m = ri(1, 3), k = ri(4, 7);
  if (k - m < 2) m = 1;
  var x = k - m;
  var T = Math.pow(a, k);
  var flip = Math.random() < 0.5;
  var lhs = flip ? (a + "^{x} \\times " + a + "^{" + m + "}") : (a + "^{" + m + "} \\times " + a + "^{x}");
  var prompt = "Find the value of \\(x\\) in the equation \\(" + lhs + " = " + fmt(T) + "\\).";
  var sol = "Write the right side as a power of " + a + " first, then use the product law and compare exponents: \\[ \\begin{aligned} " + fmt(T) + " &= " + a + "^{" + k + "} \\\\ " + m + " + x &= " + k + " \\\\ x &= " + x + " \\end{aligned} \\] The answer is <b>" + x + "</b>.";
  return numq(prompt, x, 0.01, sol, { mode: "gap-solve-exponent", a: a, m: m, k: k });
}, ["Both sides must be powers of the same base before the exponents can be compared.", "Rewrite the number on the right as a power of the base as the first step."]);

// PG. L2, 3.12, CR 3: product of two scientific-notation numbers, then normalize the coefficient.
E("u3-gap-sci-product-cr", 3, ["3.12"], 2, "gen", function () {
  var i = ri(15, 45), j = ri(15, 45), guard = 0;
  while (i * j < 1000 && guard < 200) { i = ri(15, 45); j = ri(15, 45); guard++; }
  var c1 = i / 10, c2 = j / 10;
  var p = ri(2, 5), q = ri(2, 5);
  var prod = i * j / 100;
  var coeff = Math.round(prod / 10 * 1000) / 1000;
  var prompt = "Multiply \\((" + fmt(c1) + " \\times 10^{" + p + "}) \\times (" + fmt(c2) + " \\times 10^{" + q + "})\\). The product is written in scientific notation as a coefficient times a power of 10, with the coefficient between 1 and 10. Give the coefficient.";
  var sol = "Multiply the coefficients and add the exponents, then normalize because the coefficient is too large: \\[ \\begin{aligned} " + fmt(c1) + " \\times " + fmt(c2) + " &= " + fmt(prod, 3) + " \\\\ " + fmt(prod, 3) + " \\times 10^{" + (p + q) + "} &= " + fmt(coeff, 3) + " \\times 10^{" + (p + q + 1) + "} \\end{aligned} \\] The answer is <b>" + fmt(coeff, 3) + "</b>.";
  return numq(prompt, coeff, 0.01, sol, { mode: "gap-sci-product", coeff: coeff });
}, ["Multiply the front numbers and the powers of 10 separately, then check the size of the front number.", "Multiply the two coefficients as the first step."]);

// PG. L2, 3.7/3.10, CR 3: doubling growth in three parts, built on Jason's sketch:
// (a) express the growth over h hours as a power, (b) the count after h hours,
// (c) a claim check at a later hour H. Three corrections landed the evening of
// December 16, 2026 on Jason's audit of set D695Z7. First, the rewrite shipped
// that morning under his no-bolt-on ruling had dropped his part (a): its parts
// graded two counts and their difference, all reachable by repeated doubling, so
// the item never forced work with exponents; part (a) is restored here and the
// solutions run through the power form. Second, the "how many more than at the
// start" part is removed on his ruling the same evening: an increase over the
// start is a bolt-on difference of the kind cleared from the bank that day, so
// part (b) grades the count itself. Third, part (c) is set against a claim (the
// count at H with the exponent misread as a multiplier) so it is not a repeat of
// part (b) at a bigger hour; its mark rides on the evaluated correct count, with
// the verdict stated after the calculation. Tagged 3.7 as well as 3.10: part (a)
// expresses a given repeated multiplication as a power (MA9.3.7), and parts (b)
// and (c) evaluate powers in context (MA9.3.10). A fourth beat the same
// evening, under Jason's error-containment rule: part (b)'s solution no
// longer leans on part (a) ("the power from part (a)"); it writes the
// power itself, so every part is solvable and markable from the stem's
// givens alone. Fifth beat, December 17, 2026, on Jason's ruling: the
// pairing h = 4, H = 8 never deals. There the claim's value (n0 times 2
// times H, which is n0 times 16) equals part (b)'s correct count (n0
// times 2^4), so a student could dismiss the claim by recognizing the
// part (b) answer instead of evaluating the power. The deal re-rolls H
// whenever 2 times H equals 2^h, which inside these ranges is only that
// pairing.
E("u3-gap-growth-excess-cr", 3, ["3.7", "3.10"], 2, "gen", function () {
  var n0 = ri(3, 9) * 10;
  var h = ri(3, 6);
  var H;
  do { H = h + ri(2, 4); } while (2 * H === Math.pow(2, h));
  var afterH = n0 * Math.pow(2, h);
  var afterBig = n0 * Math.pow(2, H);
  var claimed = n0 * 2 * H;
  var rep = [];
  for (var i = 0; i < h; i++) rep.push("2");
  var repeated = rep.join(" \\times ");
  var prompt = "A bacteria culture starts with " + n0 + " bacteria and doubles every hour. (a) Express the growth over " + h + " hours as a power. (b) How many bacteria are there after " + h + " hours? (c) A student claims that there will be " + fmt(claimed) + " bacteria after " + H + " hours. Is the claim correct?";
  var sol = "(a) Each hour multiplies the count by 2, so over " + h + " hours the count is multiplied by 2 a total of " + h + " times. Repeated multiplication by the same factor is written as a power: \\[ " + repeated + " = 2^{" + h + "} \\] The growth over " + h + " hours, as a power, is <b>\\(2^{" + h + "}\\)</b>.<br>(b) The count after " + h + " hours is the starting count times \\(2^{" + h + "}\\), evaluated: \\[ \\begin{aligned} \\text{after " + h + " hours} &= " + n0 + " \\times 2^{" + h + "} \\\\ &= " + n0 + " \\times " + Math.pow(2, h) + " \\\\ &= " + fmt(afterH) + " \\end{aligned} \\] There are <b>" + fmt(afterH) + "</b> bacteria after " + h + " hours.<br>(c) Evaluate the count after " + H + " hours the same way, as the starting count times the power: \\[ \\begin{aligned} \\text{after " + H + " hours} &= " + n0 + " \\times 2^{" + H + "} \\\\ &= " + n0 + " \\times " + Math.pow(2, H) + " \\\\ &= " + fmt(afterBig) + " \\end{aligned} \\] The count after " + H + " hours is " + fmt(afterBig) + ", not " + fmt(claimed) + ", so the claim is <b>incorrect</b>. The claim reads \\(2^{" + H + "}\\) as \\(2 \\times " + H + "\\), giving \\(" + n0 + " \\times 2 \\times " + H + " = " + fmt(claimed) + "\\); a power is repeated multiplication of the base, not the base times the exponent.<br><br><b>Marking points (3 marks):</b> 1 mark for (a), the growth over " + h + " hours written as the power \\(2^{" + h + "}\\). 1 mark for (b), the count after " + h + " hours, found by evaluating \\(" + n0 + " \\times 2^{" + h + "}\\). 1 mark for (c), the count after " + H + " hours evaluated as \\(" + n0 + " \\times 2^{" + H + "} = " + fmt(afterBig) + "\\) with the verdict that the claim is incorrect; the mark rides on the evaluated count, not on a bare verdict.";
  return textq(prompt,
    ["(a) 2^{" + h + "}. (b) " + fmt(afterH) + " bacteria. (c) " + fmt(afterBig) + " bacteria; the claim is incorrect."],
    sol, { mode: "gap-growth-parts", n0: n0, h: h, H: H, afterH: afterH, afterBig: afterBig, claimed: claimed });
}, ["Each hour multiplies the count by 2, so after a given number of hours the count is the starting count times 2 to that power.", "For part (a), count how many times the factor 2 is multiplied; that count is the exponent."]);

// PG. L2, 3.12/3.14, CR 3: power of a power, then the difference of two powers.
E("u3-gap-power-diff-cr", 3, ["3.12", "3.14"], 2, "gen", function () {
  var a, m, n, p, big, small, diff, guard = 0;
  do { a = pick([2, 3]); m = ri(2, 4); n = ri(2, 3); p = ri(1, 4); big = Math.pow(a, m * n); small = Math.pow(a, p); diff = big - small; guard++; } while ((diff <= 0 || diff > 5000) && guard < 300);
  var c = pick([2, 3]);
  var ans = c * diff;
  var prompt = "Evaluate \\(" + c + "[(" + a + "^{" + m + "})^{" + n + "} - " + a + "^{" + p + "}]\\).";
  var sol = "Use the power of a power law first, evaluate both powers, subtract, then multiply: \\[ \\begin{aligned} (" + a + "^{" + m + "})^{" + n + "} &= " + a + "^{" + (m * n) + "} = " + fmt(big) + " \\\\ " + a + "^{" + p + "} &= " + fmt(small) + " \\\\ " + c + " \\times (" + fmt(big) + " - " + fmt(small) + ") &= " + c + " \\times " + fmt(diff) + " = " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-power-diff", a: a, ans: ans });
}, ["The power of a power must be simplified before either power is evaluated.", "Multiply the two exponents in the first power as the first step."]);

// PG. L2, 3.12, SR: multi-law simplification with one-law-at-a-time error distractors.
// FIX Nov 26, 2026 (Report a Problem, student, Nov 25): the key combined the numerator only and
// never applied the quotient law, and the denominator duplicated the numerator's second factor,
// so the keyed answer was wrong on every deal. Denominator now has its own exponents (d1, d2)
// and the key applies both laws: e1 = m + n - d1, e2 = p + q - d2.
E("u3-gap-laws-mc", 3, ["3.12"], 2, "gen", function () {
  var m = ri(2, 4), n = ri(1, 3), p = ri(2, 4), q = ri(1, 2);
  var d1 = ri(1, n), d2 = ri(1, q);
  var e1 = m + n - d1, e2 = p + q - d2;
  function expr(u, v) { return "\\(x^{" + u + "} \\times y^{" + v + "}\\)"; }
  var prompt = "Simplify \\(\\frac{(x^{" + m + "} \\times y^{" + p + "})(x^{" + n + "} \\times y^{" + q + "})}{x^{" + d1 + "} \\times y^{" + d2 + "}}\\) by applying the exponent laws. Which expression is the simplified form?";
  var sol = "Apply the product law to each base, then the quotient law to each base: \\[ \\begin{aligned} x^{" + m + "} \\times x^{" + n + "} \\div x^{" + d1 + "} &= x^{" + e1 + "} \\\\ y^{" + p + "} \\times y^{" + q + "} \\div y^{" + d2 + "} &= y^{" + e2 + "} \\end{aligned} \\] The answer is <b>" + expr(e1, e2) + "</b>.";
  return mcq(prompt,
    { t: expr(e1, e2), fb: "Correct: each base is combined with the product law and then reduced with the quotient law." },
    [{ t: expr(m + n, p + q), fb: "That combines the numerator but never divides; the quotient law still has to be applied to each base." },
     { t: expr(e1, p + q), fb: "That divides the x powers but not the y powers; the quotient law applies to each base." },
     { t: expr(m + n, e2), fb: "That divides the y powers but not the x powers; the quotient law applies to each base." }],
    sol, { mode: "gap-laws-mc", e1: e1, e2: e2 });
}, ["Work one base at a time, and each base needs both the product law and the quotient law.", "Combine the two x powers in the numerator as the first step."]);

/* Unit 4: Polynomials */

// PG. L2, 8.6/8.11, CR 2: add two polynomials; the simplified sum
// is the graded product. Rewritten December 16, 2026 under Jason's
// G1 ruling: the evaluation step is removed, because substituting
// first reaches the same value without adding the polynomials.
E("u4-gap-add-eval-cr", 4, ["8.6", "8.11"], 2, "gen", function () {
  var a1 = u4nz(-5, 5), b1 = u4nz(-6, 6), c1 = ri(-6, 6);
  var a2 = u4nz(-5, 5), b2 = u4nz(-6, 6), c2 = ri(-6, 6);
  var sa = a1 + a2, sb = b1 + b2, sc = c1 + c2;
  var prompt = "Add the polynomials \\((" + u4p(a1, b1, c1) + ") + (" + u4p(a2, b2, c2) + ")\\). Give the sum in simplified form.";
  var sol = "Combine like terms, degree by degree: \\[ \\begin{aligned} (" + u4p(a1, b1, c1) + ") + (" + u4p(a2, b2, c2) + ") &= " + u4p(sa, sb, sc) + " \\end{aligned} \\] The simplified sum is <b>\\(" + u4p(sa, sb, sc) + "\\)</b>.<br><br><b>Marking points (2 marks):</b> 1 mark for combining the \\(x^{2}\\) terms and the \\(x\\) terms. 1 mark for the constant term and the final simplified sum.";
  return textq(prompt, [u4p(sa, sb, sc)], sol, { mode: "gap-add-simplify", sa: sa, sb: sb, sc: sc });
}, ["Like terms must be grouped before the sum is finished: x squared with x squared, x with x, constants with constants.", "Add the x squared coefficients together as the first step."]);

// PG. L2, 8.8/8.12, CR 2: multiply a monomial through a polynomial, give a named coefficient.
E("u4-gap-mono-coeff-cr", 4, ["8.8", "8.12"], 2, "gen", function () {
  var m = u4nz(-5, 5);
  if (m === 1 || m === -1) m = 3;
  var a = u4nz(-6, 6), b = u4nz(-6, 6), c = ri(-6, 6);
  var ans = m * b;
  var prodStr = u4expr([[m * a, "x^{3}"], [m * b, "x^{2}"], [m * c, "x"]]);
  var prompt = "Multiply \\(" + fmt(m) + "x(" + u4p(a, b, c) + ")\\). What is the coefficient of the \\(x^{2}\\) term in the product?";
  var sol = "Multiply the monomial through every term first: \\[ \\begin{aligned} " + fmt(m) + "x(" + u4p(a, b, c) + ") &= " + prodStr + " \\end{aligned} \\] The coefficient of the \\(x^{2}\\) term comes from \\(" + fmt(m) + "x \\times " + fmt(b) + "x\\). The answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-mono-coeff", m: m, b: b });
}, ["Every term inside the brackets is multiplied, and the named term is read off afterwards.", "Multiply the monomial by the x term inside the brackets as the first step."]);

// PG. L2, 8.12, CR 2: area of a rectangle, length a binomial and
// width a monomial; the simplified area expression is the graded
// product. Rewritten December 16, 2026 under Jason's G1 ruling:
// the evaluation step is removed, because substituting first
// reached a number without any polynomial multiplication. The
// width is a monomial because the guide's multiplication work
// (MA9.8.8, MA9.8.12) covers monomial multipliers only; expanding
// a product of two binomials is not a method students are given.
E("u4-gap-area-eval-cr", 4, ["8.12"], 2, "gen", function () {
  var a = ri(2, 9), c = ri(2, 5);
  var area = u4p(c, c * a, 0);
  var prompt = "A rectangular garden plot has length \\((x + " + a + ")\\) metres and width \\((" + u4expr([[c, "x"]]) + ")\\) metres. Write a simplified expression for the area of the plot, in square metres.";
  var sol = "The area is the length times the width. Multiply the monomial through both terms of the binomial: \\[ \\begin{aligned} \\text{area} &= " + u4expr([[c, "x"]]) + "(x + " + a + ") \\\\ &= " + area + " \\end{aligned} \\] The simplified area is <b>\\(" + area + "\\)</b> square metres.<br><br><b>Marking points (2 marks):</b> 1 mark for multiplying the monomial by the \\(x\\) term, giving \\(" + u4expr([[c, "x^{2}"]]) + "\\). 1 mark for multiplying the monomial by the constant term and writing the simplified area.";
  return textq(prompt, [area], sol, { mode: "gap-area-simplify", a: a, c: c });
}, ["The area is the length times the width, and the monomial multiplies every term of the binomial.", "Multiply the monomial by the x term of the binomial as the first step."]);

// PG. L2, 8.7/8.11, CR 3: subtract polynomials (distribute the
// negative); the simplified difference is the graded product.
// Rewritten December 16, 2026 under Jason's G1 ruling: the
// evaluation step is removed, because substituting first reaches
// the same value without subtracting the polynomials. The entry
// id keeps its historical name.
E("u4-gap-sub-eval-neg-cr", 4, ["8.7", "8.11"], 2, "gen", function () {
  var a1 = u4nz(-5, 5), b1 = u4nz(-6, 6), c1 = ri(-6, 6);
  var a2 = u4nz(-5, 5), b2 = u4nz(-6, 6), c2 = ri(-6, 6);
  var sa = a1 - a2, sb = b1 - b2, sc = c1 - c2;
  var prompt = "Subtract \\((" + u4p(a1, b1, c1) + ") - (" + u4p(a2, b2, c2) + ")\\). Give the difference in simplified form.";
  var sol = "Change every sign in the second polynomial first, then combine like terms: \\[ \\begin{aligned} (" + u4p(a1, b1, c1) + ") - (" + u4p(a2, b2, c2) + ") &= (" + u4p(a1, b1, c1) + ") + (" + u4p(-a2, -b2, -c2) + ") \\\\ &= " + u4p(sa, sb, sc) + " \\end{aligned} \\] The simplified difference is <b>\\(" + u4p(sa, sb, sc) + "\\)</b>.<br><br><b>Marking points (3 marks):</b> 1 mark for changing every sign in the second polynomial. 1 mark for combining the \\(x^{2}\\) terms and the \\(x\\) terms. 1 mark for the constant term and the final simplified difference.";
  return textq(prompt, [u4p(sa, sb, sc)], sol, { mode: "gap-sub-simplify", sa: sa, sb: sb, sc: sc });
}, ["Subtraction flips every sign in the second polynomial before like terms are combined.", "Rewrite the second polynomial with every sign changed as the first step."]);

// PG. L2, 8.6/8.11, CR 2: simplify a polynomial perimeter; the
// simplified expression is the graded product. Rewritten
// December 16, 2026 under Jason's G1 ruling: the evaluation step
// is removed, because substituting first reaches the same value
// without adding the side expressions. Retagged from 8.5/8.6 to
// 8.6/8.11 the same day: the solution performs addition of
// polynomials (modelled in 8.6, applied in 8.11), the same
// tagging as u4-gap-add-eval-cr; 8.5 names identifying equivalent
// expressions from a given set, which this item does not do.
// The draw is still rejection-sampled so every side length is
// positive at x = 3 (the November 26, 2026 sanity constraint,
// kept as a draw condition now that no value is given).
E("u4-gap-perimeter-eval-cr", 4, ["8.6", "8.11"], 2, "gen", function () {
  var a1, b1, a2, b2, a3, b3;
  for (var att = 0; att < 500; att++) {
    a1 = u4nz(-4, 4); b1 = ri(-5, 5); a2 = u4nz(-4, 4); b2 = ri(-5, 5); a3 = u4nz(-4, 4); b3 = ri(-5, 5);
    if (a1 * 3 + b1 > 0 && a2 * 3 + b2 > 0 && a3 * 3 + b3 > 0) break;
  }
  var sx = a1 + a2 + a3, sk = b1 + b2 + b3;
  function side(a, b) { return u4expr([[a, "x"], [b, ""]]); }
  var prompt = "A triangle has side lengths \\((" + side(a1, b1) + ")\\), \\((" + side(a2, b2) + ")\\) and \\((" + side(a3, b3) + ")\\), in centimetres. Find a simplified expression for the perimeter of the triangle, in centimetres.";
  var sol = "Add the three sides and combine like terms: \\[ \\begin{aligned} P &= (" + side(a1, b1) + ") + (" + side(a2, b2) + ") + (" + side(a3, b3) + ") \\\\ &= " + side(sx, sk) + " \\end{aligned} \\] The simplified perimeter is <b>\\(" + side(sx, sk) + "\\)</b> cm.<br><br><b>Marking points (2 marks):</b> 1 mark for adding the \\(x\\) coefficients from the three sides. 1 mark for the constant terms and the final simplified expression.";
  return textq(prompt, [side(sx, sk)], sol, { mode: "gap-perimeter-simplify", sx: sx, sk: sk });
}, ["A perimeter is a sum of all the sides, and the sum is not finished until like terms are combined.", "Add the x coefficients from the three sides as the first step."]);

// PG. L2, 8.9/8.12, CR 2: divide a polynomial by a monomial; the
// simplified quotient is the graded product. Rewritten
// December 16, 2026 under Jason's G1 ruling: the evaluation step
// is removed, because substituting first reaches the same value
// without dividing. The rewrite also repairs a key fault found by
// independent recomputation the same day: the earlier generator
// dealt a quadratic dividend and stated the quotient of the
// matching cubic, so its key disagreed with the true quotient of
// its own prompt on 39 of 40 sampled deals. The dividend is now
// built from the quotient (quotient times the monomial), with no
// constant term, so the quotient is a polynomial of degree 1 and
// the dividend stays within the guide's degree cap (MA9.8.9).
E("u4-gap-div-eval-cr", 4, ["8.9", "8.12"], 2, "gen", function () {
  var m = pick([2, 3, 4]);
  var qa = u4nz(-5, 5), qb = u4nz(-6, 6);
  var A = m * qa, B = m * qb;
  var quot = u4expr([[qa, "x"], [qb, ""]]);
  var prompt = "Divide \\((" + u4p(A, B, 0) + ") \\div " + m + "x\\). Give the quotient in simplified form.";
  var sol = "Divide every term by the monomial: " + fmt(A) + "x^{2} \\div " + m + "x = " + u4expr([[qa, "x"]]) + ", and " + fmt(B) + "x \\div " + m + "x = " + fmt(qb) + ". \\[ \\begin{aligned} (" + u4p(A, B, 0) + ") \\div " + m + "x &= " + quot + " \\end{aligned} \\] The simplified quotient is <b>\\(" + quot + "\\)</b>.<br><br><b>Marking points (2 marks):</b> 1 mark for dividing the \\(x^{2}\\) term by the monomial. 1 mark for dividing the \\(x\\) term and writing the simplified quotient.";
  return textq(prompt, [quot], sol, { mode: "gap-div-simplify", qa: qa, qb: qb });
}, ["Each term of the polynomial is divided by the monomial separately.", "Divide the x squared term by the monomial as the first step."]);


/* Unit 5: Linear Equations and Inequalities */

// PG. L2, 8.27/8.28, CR 2: two-step inequality, answer is its boundary value.
E("u5-gap-ineq-boundary-cr", 5, ["8.27", "8.28"], 2, "gen", function () {
  var a = ri(2, 9), x0 = ri(2, 12), b = ri(-12, 12);
  if (b === 0) b = 5;
  var c = a * x0 + b;
  var sym = pick(["<", ">", "\\le", "\\ge"]);
  var prompt = "The inequality \\(" + u5lin(a, b) + " " + sym + " " + fmt(c) + "\\) has a boundary value where the two sides are exactly equal. What is the boundary value of \\(x\\)?";
  var sol = "Set the two sides equal and solve in two steps: \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c - b) + " \\\\ x &= " + fmt(x0) + " \\end{aligned} \\] The answer is <b>" + fmt(x0) + "</b>.";
  return numq(prompt, x0, 0.01, sol, { mode: "gap-ineq-boundary", a: a, b: b, c: c });
}, ["The boundary is found by treating the inequality as an equation with equal sides.", "Move the constant term to the other side as the first step."]);

// PG. L2, 8.17, CR 2: equation with the variable on both sides.
E("u5-gap-both-sides-cr", 5, ["8.17"], 2, "gen", function () {
  var x0 = ri(-9, 9);
  if (x0 === 0) x0 = 4;
  var a = ri(4, 9), c = ri(2, a - 2), b = ri(-10, 10), d = b + (a - c) * x0;
  var prompt = "Solve the equation \\(" + u5lin(a, b) + " = " + u5lin(c, d) + "\\). What is the value of \\(x\\)?";
  var sol = "Collect the x terms on one side first, then collect the constants: \\[ \\begin{aligned} " + u5lin(a, b) + " &= " + u5lin(c, d) + " \\\\ " + fmt(a - c) + "x &= " + fmt(d - b) + " \\\\ x &= " + fmt(x0) + " \\end{aligned} \\] The answer is <b>" + fmt(x0) + "</b>.";
  return numq(prompt, x0, 0.01, sol, { mode: "gap-both-sides", a: a, c: c, b: b, d: d });
}, ["The x terms start on both sides, so they must be gathered before dividing.", "Subtract the smaller x term from both sides as the first step."]);

// PG. L2, 8.30/8.21, CR 3: minimum whole number of items to reach a target (solve, then round up).
E("u5-gap-min-items-cr", 5, ["8.30", "8.21"], 2, "gen", function () {
  var s = ri(10, 60), p = ri(4, 9), q = ri(3, 11);
  var target = s + p * q + ri(1, p - 1);
  var ans = q + 1;
  var prompt = "A fundraising booth starts with $" + s + " and earns $" + p + " for each item sold. The booth wants to reach at least $" + target + ". What is the smallest whole number of items the booth must sell?";
  var sol = "Solve the inequality first: \\[ \\begin{aligned} " + s + " + " + p + "n &\\ge " + target + " \\\\ " + p + "n &\\ge " + (target - s) + " \\\\ n &\\ge " + fmt((target - s) / p, 2) + " \\end{aligned} \\] A part of an item cannot be sold, so the count rounds up to the next whole number. The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-min-items", s: s, p: p, target: target });
}, ["Solve the inequality first; the whole-number meaning of the count is decided afterwards.", "Subtract the starting amount from the target as the first step."]);

// PG. L2, 8.17/8.29, CR 3: solve (x + a)/b = c, then evaluate a short expression at the solution.
E("u5-gap-solve-eval-cr", 5, ["8.17", "8.29"], 2, "gen", function () {
  var b = ri(2, 6), c = ri(3, 9), a = ri(2, 12);
  var x = b * c - a;
  var e = ri(2, 15);
  var ans = 2 * x + e;
  var prompt = "Solve the equation \\(\\frac{x + " + a + "}{" + b + "} = " + c + "\\), then evaluate \\(2x + " + e + "\\) at the solution. Give the value of the expression.";
  var sol = "Undo the division first, then undo the addition, then substitute into the expression: \\[ \\begin{aligned} x + " + a + " &= " + (b * c) + " \\\\ x &= " + x + " \\\\ 2(" + x + ") + " + e + " &= " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-solve-eval", x: x, e: e });
}, ["The equation must be solved completely before its solution can be used in the expression.", "Multiply both sides by the denominator as the first step."]);

/* Unit 6: Linear Relations */

// PG. L2, 7.4/7.2, CR 2: slope extracted from a table's differences, then the value at a new x.
E("u6-gap-slope-table-cr", 6, ["7.4", "7.2"], 2, "gen", function () {
  var m = ri(2, 6), b = ri(3, 15);
  var X = ri(9, 14);
  var ans = b + m * X;
  var rows = [0, 1, 2, 3].map(function (x) { return x + ": " + (b + m * x); }).join(", ");
  var prompt = "A linear relation has this table of values. x and y pairs: " + rows + ". The pattern continues in the same way. What is the value of y when x = " + X + "?";
  var sol = "The y values grow by " + m + " each step, and the start value at x = 0 is " + b + ": \\[ \\begin{aligned} y &= " + b + " + " + m + "x \\\\ y(" + X + ") &= " + b + " + " + m + "(" + X + ") = " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-slope-table", m: m, b: b, X: X });
}, ["The step size is hidden in the differences between neighbouring y values.", "Subtract two neighbouring y values to find the step as the first step."]);

// PG. L2, 7.7/7.8, CR 2: missing coordinate of a point on the line through two given points.
/* Solution reworked Nov 26, 2026 (Jason's ruling 3 on the Math 9 guide audit): the guide does not introduce the term "slope" or the slope formula until Grade 10, so the solution now works in the unit's own pattern language (the change in y split evenly across the steps in x). Prompt and key unchanged. */
E("u6-gap-missing-coord-cr", 6, ["7.7", "7.8"], 2, "gen", function () {
  var m = ri(2, 5), b = ri(1, 12);
  var x1 = ri(0, 3), x2 = x1 + ri(2, 4), x3 = x2 + ri(2, 5);
  var y1 = b + m * x1, y2 = b + m * x2, ans = b + m * x3;
  var prompt = "The points (" + x1 + ", " + y1 + ") and (" + x2 + ", " + y2 + ") lie on a straight line. The point (" + x3 + ", y) is also on the same line. What is the value of y?";
  var sol = "Between the two given points, x increases by " + (x2 - x1) + " while y increases by " + (y2 - y1) + ", so the change splits evenly: each step of 1 in x adds " + m + " to y. From x = " + x2 + " to x = " + x3 + " is " + (x3 - x2) + " more steps, adding " + m + " \\times " + (x3 - x2) + " = " + (m * (x3 - x2)) + ": \\[ \\begin{aligned} y &= " + y2 + " + " + (m * (x3 - x2)) + " \\\\ &= " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-missing-coord", m: m, x3: x3 });
}, ["Work out how much y grows between the two given points, and over how many steps in x that growth is split.", "Split the growth in y evenly across the steps in x to find what each single step adds, then keep stepping to the new x."]);

// PG. L2, 7.2/7.10, CR 3: break-even point of two cost plans (set equal, then solve).
E("u6-gap-break-even-cr", 6, ["7.2", "7.10"], 2, "gen", function () {
  var m1 = ri(2, 6), d = ri(2, 6), t = ri(3, 9);
  var m2 = m1 + d;
  var a2 = ri(5, 30), a1 = a2 + d * t;
  var prompt = "Plan A charges a fee of $" + a1 + " plus $" + m1 + " per hour. Plan B charges a fee of $" + a2 + " plus $" + m2 + " per hour. After how many hours do the two plans cost exactly the same?";
  var sol = "Set the two costs equal and solve: \\[ \\begin{aligned} " + a1 + " + " + m1 + "h &= " + a2 + " + " + m2 + "h \\\\ " + (a1 - a2) + " &= " + d + "h \\\\ h &= " + t + " \\end{aligned} \\] The answer is <b>" + t + "</b>.";
  return numq(prompt, t, 0.01, sol, { mode: "gap-break-even", t: t });
}, ["Break-even means the two total costs are equal, which gives an equation to solve.", "Write both plan costs with h hours and set them equal as the first step."]);

// PG. L2, 7.1/7.4, CR 3: build the relation from a pattern table, then evaluate far outside the table.
E("u6-gap-pattern-far-cr", 6, ["7.1", "7.4"], 2, "gen", function () {
  var m = ri(3, 7), s = ri(4, 12);
  var N = ri(18, 30);
  var ans = s + m * (N - 1);
  var c1 = s, c2 = s + m, c3 = s + 2 * m, c4 = s + 3 * m;
  var prompt = "A tile pattern grows in the same way at every step. Figure 1 uses " + c1 + " tiles, Figure 2 uses " + c2 + " tiles, Figure 3 uses " + c3 + " tiles and Figure 4 uses " + c4 + " tiles. How many tiles does Figure " + N + " use?";
  var sol = "Each figure adds " + m + " tiles, starting from " + s + " at Figure 1: \\[ \\begin{aligned} \\text{tiles} &= " + s + " + " + m + "(n - 1) \\\\ &= " + s + " + " + m + "(" + (N - 1) + ") = " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-pattern-far", m: m, s: s, N: N });
}, ["A general rule for the pattern must be built before a far figure can be evaluated.", "Find the difference between the counts of two neighbouring figures as the first step."]);

// PG. L2, 7.9/7.10, CR 3: use a stated linear relation in reverse (substitute the target, then solve).
E("u6-gap-inverse-cr", 6, ["7.9", "7.10"], 2, "gen", function () {
  var m = ri(2, 6), b = ri(20, 80), t0 = ri(6, 14);
  var T = b + m * t0;
  var prompt = "A water tank is filling at a steady rate. The amount of water in the tank, in litres, after t minutes is given by A = " + b + " + " + m + "t. After how many minutes does the amount reach " + T + " litres?";
  var sol = "Set the relation equal to the target amount and solve for t: \\[ \\begin{aligned} " + b + " + " + m + "t &= " + T + " \\\\ " + m + "t &= " + (T - b) + " \\\\ t &= " + t0 + " \\end{aligned} \\] The answer is <b>" + t0 + "</b>.";
  return numq(prompt, t0, 0.01, sol, { mode: "gap-inverse", m: m, b: b, T: T });
}, ["The relation is used in reverse here: the amount is known and the time is missing.", "Set the expression equal to the target amount as the first step."]);

/* Unit 7: Similarity and Transformations */

// PG. L2, 10.17/10.15, CR 2: find the scale factor from one pair, then apply it to a second length.
E("u7-gap-scale-apply-cr", 7, ["10.17", "10.15"], 2, "gen", function () {
  var k = pick([1.5, 2, 2.5, 3]);
  var o1 = pick([6, 8, 10, 12]);
  var i1 = o1 * k;
  var o2 = pick([5, 7, 9, 11, 14]);
  var ans = Math.round(o2 * k * 100) / 100;
  var ctx = pick([
    "A poster is an enlargement of a drawing. One side of the drawing is " + o1 + " cm and the matching side of the poster is " + fmt(i1) + " cm. Another side of the drawing is " + o2 + " cm. How long is the matching side of the poster, in centimetres?",
    "A banner is an enlargement of a logo. One side of the logo is " + o1 + " cm and the matching side of the banner is " + fmt(i1) + " cm. Another side of the logo is " + o2 + " cm. How long is the matching side of the banner, in centimetres?"
  ]);
  var sol = "Find the scale factor from the known pair first, then apply it to the second side: \\[ \\begin{aligned} \\text{scale factor} &= " + fmt(i1) + " \\div " + o1 + " = " + fmt(k) + " \\\\ \\text{new side} &= " + o2 + " \\times " + fmt(k) + " = " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + " cm</b>.";
  var q = numq(ctx, ans, 0.01, sol, { mode: "gap-scale-apply", k: k });
  q.figure = solBarsFig([{ name: "Original", len: o1, lab: fmt(o1) + " cm" }, { name: "Image", len: i1, lab: fmt(i1) + " cm" }, { name: "Original", len: o2, lab: fmt(o2) + " cm" }, { name: "Image", len: ans, lab: "?" }], "Matching sides of an original and its image as bars");
  return q;
}, ["The scale factor is not stated; it must be recovered from the pair of matching sides first.", "Divide the image side by its matching original side as the first step."]);

// PG. L2, 10.19/10.8, CR 2: map distance to real distance, then travel time at a stated speed.
E("u7-gap-map-time-cr", 7, ["10.19", "10.8"], 2, "gen", function () {
  var R, d, speed, real, hours, guard = 0;
  do { R = pick([4, 5, 6, 8, 9, 10, 12]); d = ri(4, 18); real = R * d; speed = pick([30, 40, 50, 60, 80, 90, 100, 120]); guard++; } while (((2 * real) % speed !== 0 || real / speed < 1 || real / speed > 4) && guard < 300);
  hours = real / speed;
  var prompt = "On a map, 1 cm represents " + R + " km. Two towns are " + d + " cm apart on the map. A bus drives between the towns at " + speed + " km/h. How many hours does the drive take?";
  var sol = "Use the scale to get the real distance first, then divide by the speed: \\[ \\begin{aligned} \\text{real distance} &= " + d + " \\times " + R + " = " + real + "\\text{ km} \\\\ \\text{time} &= " + real + " \\div " + speed + " = " + hours + "\\text{ h} \\end{aligned} \\] The answer is <b>" + hours + "</b>.";
  var q = numq(prompt, hours, 0.01, sol, { mode: "gap-map-time", R: R, real: real, speed: speed });
  var figB = figLine(60,105,280,105,{dash:false,w:2});
  figB += '<circle cx="60" cy="105" r="4" fill="' + FIG_INK + '"/><circle cx="280" cy="105" r="4" fill="' + FIG_INK + '"/>';
  figB += solT(170, 80, fmt(d) + " cm", 13, false);
  figB += solT(170, 134, "1 cm represents " + fmt(R) + " km", 12, false);
  q.figure = figSVG(340,160,figB,"Map distance between two towns",{fixed:true});
  return q;
}, ["The map measurement must be converted to a real distance before the speed can be used.", "Multiply the map distance by the scale value as the first step."]);

// PG. L2, 10.15/10.17, CR 3: area of the image using the square of the scale factor.
E("u7-gap-area-scale-cr", 7, ["10.15", "10.17"], 2, "gen", function () {
  var k = pick([1.5, 2, 2.5, 3]);
  var w = pick([4, 6, 8, 10]), h = pick([3, 5, 6, 9]);
  var iw = w * k;
  var area = Math.round(w * h * k * k * 100) / 100;
  var prompt = "A rectangle is " + w + " cm wide and " + h + " cm tall. It is enlarged so that the width becomes " + fmt(iw) + " cm. What is the area of the enlarged rectangle, in square centimetres?";
  var sol = "Find the scale factor from the widths first; areas grow by the square of the scale factor: \\[ \\begin{aligned} \\text{scale factor} &= " + fmt(iw) + " \\div " + w + " = " + fmt(k) + " \\\\ \\text{original area} &= " + w + " \\times " + h + " = " + (w * h) + " \\\\ \\text{image area} &= " + (w * h) + " \\times " + fmt(k) + "^{2} = " + fmt(area) + " \\end{aligned} \\] The answer is <b>" + fmt(area) + " cm\\(^{2}\\)</b>.";
  var q = numq(prompt, area, 0.01, sol, { mode: "gap-area-scale", k: k });
  q.figure = solRectPair({ w1: w, h1: h, wLab1: fmt(w) + " cm", hLab1: fmt(h) + " cm", cap1: "Original", w2: iw, h2: h * k, wLab2: fmt(iw) + " cm", hLab2: "?", cap2: "Enlarged", aria: "A rectangle and its enlargement with labelled sides" });
  return q;
}, ["Lengths and areas scale differently: the area factor is the square of the length factor.", "Divide the new width by the original width to get the scale factor as the first step."]);

// PG. L2, 10.19/10.15, CR 3: two shadow heights by proportion, then their difference.
E("u7-gap-shadow-diff-cr", 7, ["10.19", "10.15"], 2, "gen", function () {
  var hp = pick([1.5, 1.6, 1.8]);
  var sp = pick([1, 1.2, 1.5, 2]);
  var m1 = ri(2, 4), m2 = ri(4, 6);
  if (m2 === m1) m2 = m1 + 2;
  var s1 = Math.round(sp * m1 * 10) / 10, s2 = Math.round(sp * m2 * 10) / 10;
  var h1 = Math.round(hp * m1 * 100) / 100, h2 = Math.round(hp * m2 * 100) / 100;
  var ans = Math.round(Math.abs(h2 - h1) * 100) / 100;
  var prompt = "A person " + fmt(hp) + " m tall casts a shadow " + fmt(sp) + " m long. At the same time, a fence casts a shadow " + fmt(s1) + " m long and a tree casts a shadow " + fmt(s2) + " m long. The objects and their shadows form similar triangles. Find the difference between the height of the tree and the height of the fence, in metres.";
  var sol = "Use the person's shadow ratio on each object first, then compare the two heights: \\[ \\begin{aligned} \\text{fence} &= " + fmt(hp) + " \\times \\frac{" + fmt(s1) + "}{" + fmt(sp) + "} = " + fmt(h1) + " \\\\ \\text{tree} &= " + fmt(hp) + " \\times \\frac{" + fmt(s2) + "}{" + fmt(sp) + "} = " + fmt(h2) + " \\\\ \\text{difference} &= " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + " m</b>.";
  var q = numq(prompt, ans, 0.01, sol, { mode: "gap-shadow-diff", h1: h1, h2: h2 });
  q.figure = solShadowFig([{ name: "Person", h: hp, s: sp, hLab: fmt(hp) + " m", sLab: fmt(sp) + " m" }, { name: "Fence", h: h1, s: s1, hLab: "?", sLab: fmt(s1) + " m" }, { name: "Tree", h: h2, s: s2, hLab: "?", sLab: fmt(s2) + " m" }], "A person, a fence and a tree with their shadows");
  return q;
}, ["Each height comes from the same shadow proportion, and the difference is found only after both heights are known.", "Divide the fence shadow by the person's shadow to get the first scale as the first step."]);

// PG. L2, 10.17/10.15, CR 3: perimeter of the image after finding the factor from one pair of sides.
E("u7-gap-perimeter-scale-cr", 7, ["10.17", "10.15"], 2, "gen", function () {
  var a = ri(3, 9), b = ri(3, 9), c = ri(3, 9);
  var k = pick([1.5, 2, 2.5, 3, 4]);
  var ai = Math.round(a * k * 10) / 10;
  var P = a + b + c;
  var ans = Math.round(P * k * 100) / 100;
  var prompt = "A triangle has side lengths " + a + " cm, " + b + " cm and " + c + " cm. A similar triangle has the side matching the " + a + " cm side measuring " + fmt(ai) + " cm. What is the perimeter of the similar triangle, in centimetres?";
  var sol = "Find the scale factor from the matching sides first, then scale the whole perimeter: \\[ \\begin{aligned} \\text{scale factor} &= " + fmt(ai) + " \\div " + a + " = " + fmt(k) + " \\\\ \\text{perimeter} &= (" + a + " + " + b + " + " + c + ") \\times " + fmt(k) + " = " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + " cm</b>.";
  var q = numq(prompt, ans, 0.01, sol, { mode: "gap-perimeter-scale", k: k, P: P });
  if (a + b > c && a + c > b && b + c > a) {
    var P1 = u7FitTri([a, b, c], 16, 28, 128, 112), P2 = u7FitTri([a * k, b * k, c * k], 192, 28, 128, 112);
    q.figure = figSVG(345,165,figPoly(P1,{fill:FIG_SHADE}) + solSideLabels(P1, [fmt(c) + " cm", fmt(a) + " cm", fmt(b) + " cm"]) + figPoly(P2,{fill:"#ffffff"}) + solSideLabels(P2, ["?", fmt(ai) + " cm", "?"]),"An original triangle and a similar triangle with side labels",{fixed:true});
  }
  return q;
}, ["Perimeters scale by the same factor as the sides, and that factor comes from the one known pair.", "Divide the image side by its matching original side as the first step."]);


/* Unit 8: Circle Geometry */

// PG. L2, 9.7, CR 2: reflex arc measure from an inscribed angle (inscribed to central to reflex).
E("u8-gap-reflex-arc-cr", 8, ["9.7"], 2, "gen", function () {
  var ins = ri(28, 80);
  var central = 2 * ins, ans = 360 - central;
  var prompt = "Points A, B and C lie on a circle with centre O. The inscribed angle ACB measures \\(" + ins + "^{\\circ}\\) and it subtends the minor arc AB. Find the measure of the reflex arc AB, in degrees.";
  var sol = "The central angle on the minor arc is double the inscribed angle first; the reflex arc is what remains of the full circle: \\[ \\begin{aligned} \\text{minor arc AB} &= 2 \\times " + ins + "^{\\circ} = " + central + "^{\\circ} \\\\ \\text{reflex arc AB} &= 360^{\\circ} - " + central + "^{\\circ} = " + ans + "^{\\circ} \\end{aligned} \\] The answer is <b>\\(" + ans + "^{\\circ}\\)</b>.";
  var q = numq(prompt, ans, 0.01, sol, { mode: "gap-reflex-arc", ins: ins });
  var A = u8P(270 - ins), B = u8P(270 + ins), C = u8P(90);
  q.figure = circleGeomSVG({ pts: { A: A, B: B, C: C }, segs: [["O", "A"], ["O", "B"], ["C", "A"], ["C", "B"]], angles: [{ v: "C", a1: circleDir(C, A), a2: circleDir(C, B), r: 0.3, lr: 0.55, label: fmt(ins) + "°" }] });
  return q;
}, ["An inscribed angle and its central angle are linked, and a reflex arc completes the full turn.", "Double the inscribed angle to get the minor arc as the first step."]);

// PG. L2, 9.5, CR 2: angle in a cyclic quadrilateral after combining the parts split by a diagonal.
E("u8-gap-cyclic-diag-cr", 8, ["9.5"], 2, "gen", function () {
  var p = ri(20, 55), q = ri(20, 55);
  var ans = 180 - p - q;
  var prompt = "Points A, B, C and D lie on a circle in that order, so ABCD is a cyclic quadrilateral. The diagonal AC splits angle A into two parts: angle BAC measures \\(" + p + "^{\\circ}\\) and angle CAD measures \\(" + q + "^{\\circ}\\). Find the measure of angle BCD, in degrees.";
  var sol = "Combine the two parts of angle A first; opposite angles of a cyclic quadrilateral add to \\(180^{\\circ}\\): \\[ \\begin{aligned} \\angle A &= " + p + "^{\\circ} + " + q + "^{\\circ} = " + (p + q) + "^{\\circ} \\\\ \\angle BCD &= 180^{\\circ} - " + (p + q) + "^{\\circ} = " + ans + "^{\\circ} \\end{aligned} \\] The answer is <b>\\(" + ans + "^{\\circ}\\)</b>.";
  var qq = numq(prompt, ans, 0.01, sol, { mode: "gap-cyclic-diag", p: p, q: q });
  var A = u8P(200), B = u8P(300), C = u8P(300 + 2 * p), D = u8P(300 + 2 * p + 2 * q);
  qq.figure = circleGeomSVG({ pts: { A: A, B: B, C: C, D: D }, segs: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "C"]], angles: [{ v: "A", a1: circleDir(A, B), a2: circleDir(A, C), r: 0.26, lr: 0.46, label: fmt(p) + "°" }, { v: "A", a1: circleDir(A, C), a2: circleDir(A, D), r: 0.4, lr: 0.6, label: fmt(q) + "°" }] });
  return qq;
}, ["Angle A is given in two pieces, and the cyclic property applies to the whole angle.", "Add the two parts of angle A together as the first step."]);

// PG. L2, 9.7/9.5, CR 3: central angle found from a tangent-radius triangle, then halved for the inscribed angle.
E("u8-gap-tangent-central-cr", 8, ["9.7", "9.5"], 2, "gen", function () {
  var g = 14 + 2 * ri(0, 31);
  var central = 90 - g, ans = central / 2;
  var frame = pick(["line", "external"]);
  var prompt = frame === "line"
    ? "A line through T and P is a tangent to a circle with centre O, touching the circle at T. The line from O through P meets the circle again at D. In triangle OTP, the angle at P measures \\(" + g + "^{\\circ}\\). Point C is on the major arc TD. Find the measure of the inscribed angle TCD, in degrees."
    : "From a point P outside a circle with centre O, a tangent touches the circle at T, and the line from P through O meets the circle again at D. In triangle OTP, the angle at P measures \\(" + g + "^{\\circ}\\). Point C is on the major arc TD. Find the measure of the inscribed angle TCD, in degrees.";
  var sol = "The radius to a point of tangency is perpendicular to the tangent, so triangle OTP is right-angled at T. Find the central angle first, then halve it: \\[ \\begin{aligned} \\angle TOD &= 180^{\\circ} - 90^{\\circ} - " + g + "^{\\circ} = " + central + "^{\\circ} \\\\ \\angle TCD &= " + central + "^{\\circ} \\div 2 = " + fmt(ans) + "^{\\circ} \\end{aligned} \\] The answer is <b>\\(" + fmt(ans) + "^{\\circ}\\)</b>.";
  var q = numq(prompt, ans, 0.01, sol, { mode: "gap-tangent-central", g: g });
  var tAng = pick([200, 230, 260, 290, 320]);
  var sgn = Math.random() < 0.5 ? 1 : -1;
  var T = u8P(tAng), U = u8P(tAng + sgn * central);
  var sc = 1 / Math.cos(central * Math.PI / 180);
  var P = [U[0] * sc, U[1] * sc], D = U, C = u8P(tAng + sgn * central / 2 + 180);
  q.figure = circleGeomSVG({ pts: { T: T, P: P, D: D, C: C }, segs: [["O", "T"], ["O", "P"], ["C", "T"], ["C", "D"]], tangentSeg: { at: "T", to: "P", beyond: 1.05, back: 0.3 }, rightMarks: [{ v: "T", a1: circleDir(T, [0, 0]), a2: circleDir(T, P) }], angles: [{ v: "P", a1: circleDir(P, T), a2: circleDir(P, [0, 0]), r: 0.3, lr: 0.55, label: fmt(g) + "°" }, { v: "C", a1: circleDir(C, T), a2: circleDir(C, D), r: 0.3, lr: 0.55, label: "?" }] });
  return q;
}, ["Two circle facts chain together here: the tangent fact builds the triangle, and the inscribed angle is half the central angle.", "Use the right angle at T to find the central angle TOD as the first step."]);

// PG. L2, 9.6/9.5, CR 3: chord radius where the perpendicular-from-centre bisection comes before Pythagoras.
E("u8-gap-chord-bisect-cr", 8, ["9.6", "9.5"], 2, "gen", function () {
  var tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25]]);
  var swap = Math.random() < 0.5;
  var kk = pick([1, 2]);
  var half = (swap ? tr[1] : tr[0]) * kk, d = (swap ? tr[0] : tr[1]) * kk, r = tr[2] * kk;
  var chord = 2 * half;
  var frame = pick(["circle", "window"]);
  var prompt = frame === "circle"
    ? "AB is a chord of a circle with centre O. The chord AB is " + chord + " cm long, and the perpendicular distance from O to the chord is " + d + " cm. Find the radius of the circle, in centimetres."
    : "A circular window has centre O, and a straight bar AB across the window is a chord of the circle. The bar AB is " + chord + " cm long, and the perpendicular distance from O to the bar is " + d + " cm. Find the radius of the window, in centimetres.";
  var sol = "The perpendicular from the centre bisects the chord first; then the radius is the hypotenuse of the right triangle: \\[ \\begin{aligned} \\text{half the chord} &= " + chord + " \\div 2 = " + half + " \\\\ r^{2} &= " + d + "^{2} + " + half + "^{2} = " + (d * d + half * half) + " \\\\ r &= " + r + " \\end{aligned} \\] The answer is <b>" + r + " cm</b>.";
  var q = numq(prompt, r, 0.01, sol, { mode: "gap-chord-bisect", half: half, d: d, r: r });
  var A = [-half / r, d / r], B = [half / r, d / r];
  q.figure = circleGeomSVG({ pts: { A: A, B: B }, segs: [["A", "B"], ["O", "A"]], perp: ["A", "B"], sideLabs: [{ a: "A", b: "B", text: fmt(chord) + " cm", off: 15 }, { a: "O", b: "M", text: fmt(d) + " cm", off: 15 }, { a: "O", b: "A", text: "?", off: 15 }] });
  return q;
}, ["The radius is the hypotenuse of a right triangle whose one side is only half of the given chord.", "Halve the chord length as the first step."]);

// PG. L2, 9.8/9.5, CR 3: semicircle right angle first, then Pythagoras for the third side.
E("u8-gap-semicircle-pyth-cr", 8, ["9.8", "9.5"], 2, "gen", function () {
  var tr = pick([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29], [9, 40, 41]]);
  var swap = Math.random() < 0.5;
  var kk = pick([1, 2]);
  var given = (swap ? tr[1] : tr[0]) * kk, ans = (swap ? tr[0] : tr[1]) * kk, hyp = tr[2] * kk;
  var frame = pick(["circle", "arch"]);
  var prompt = frame === "circle"
    ? "AB is a diameter of a circle, and C is a point on the circle. The diameter AB is " + hyp + " cm long and the side AC is " + given + " cm long. Find the length of BC, in centimetres."
    : "A semicircular arch has diameter AB of " + hyp + " cm. The point C is on the arch, and the straight distance AC is " + given + " cm. Find the straight distance BC, in centimetres.";
  var sol = "An angle inscribed in a semicircle is a right angle, so triangle ABC is right-angled at C and Pythagoras applies: \\[ \\begin{aligned} BC^{2} &= " + hyp + "^{2} - " + given + "^{2} = " + (hyp * hyp - given * given) + " \\\\ BC &= " + ans + " \\end{aligned} \\] The answer is <b>" + ans + " cm</b>.";
  var q = numq(prompt, ans, 0.01, sol, { mode: "gap-semicircle-pyth", given: given, hyp: hyp });
  var gam = Math.acos(Math.max(-1, Math.min(1, 2 * (given / hyp) * (given / hyp) - 1))) * 180 / Math.PI;
  var A = [-1, 0], B = [1, 0], C = u8P(gam);
  q.figure = circleGeomSVG({ pts: { A: A, B: B, C: C }, segs: [["A", "B"], ["A", "C"], ["B", "C"]], rightMarks: [{ v: "C", a1: circleDir(C, A), a2: circleDir(C, B) }], sideLabs: [{ a: "A", b: "C", text: fmt(given) + " cm", off: 15 }, { a: "B", b: "C", text: "?", off: 15 }] });
  return q;
}, ["The diameter tells you the triangle is right-angled before any side can be found.", "Note that angle C is a right angle because it sits in a semicircle, as the first step."]);

// PG. L2, 9.7, SR: an angle requiring two circle theorems in sequence, with single-theorem distractors.
E("u8-gap-two-theorems-mc", 8, ["9.7"], 2, "gen", function () {
  var p = pick([18, 22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62, 66, 70]);
  var nm = pick([["Q", "R", "S", "T"], ["A", "B", "C", "D"], ["K", "L", "M", "N"], ["W", "X", "Y", "Z"]]);
  var P1 = nm[0], P2 = nm[1], P3 = nm[2], P4 = nm[3];
  var ans = 180 - p;
  function deg(v) { return "\\(" + v + "^{\\circ}\\)"; }
  var prompt = "Points " + P1 + ", " + P2 + ", " + P3 + " and " + P4 + " lie on a circle with centre O. Point " + P3 + " is on the major arc " + P1 + P2 + " and the inscribed angle " + P1 + P3 + P2 + " measures " + deg(p) + ". Point " + P4 + " is on the minor arc " + P1 + P2 + ". What is the measure of the inscribed angle " + P1 + P4 + P2 + "?";
  var sol = "The minor arc is fixed by the central angle first, and the angle on the minor arc uses the reflex central angle: \\[ \\begin{aligned} \\text{minor central angle} &= 2 \\times " + p + "^{\\circ} = " + (2 * p) + "^{\\circ} \\\\ \\text{reflex central angle} &= 360^{\\circ} - " + (2 * p) + "^{\\circ} = " + (360 - 2 * p) + "^{\\circ} \\\\ \\angle " + P1 + P4 + P2 + " &= " + (360 - 2 * p) + "^{\\circ} \\div 2 = " + ans + "^{\\circ} \\end{aligned} \\] The answer is <b>" + deg(ans) + "</b>.";
  var q = mcq(prompt,
    { t: deg(ans), fb: "Correct: the reflex central angle is halved, which takes both the doubling step and the reflex step." },
    [{ t: deg(2 * p), fb: "That is the minor central angle on its own; the inscribed angle still has to be taken from the reflex angle on the other arc." },
     { t: deg(p), fb: "That repeats the given angle, but the asked point sits on the opposite arc, so its angle is not the same." },
     { t: deg(360 - 2 * p), fb: "That is the reflex central angle itself; an inscribed angle is half of its central angle, so one more halving is needed." }],
    sol, { mode: "gap-two-theorems", p: p });
  var pts = {};
  var A = u8P(270 - p), B = u8P(270 + p), C3 = u8P(90), D4 = u8P(270);
  pts[P1] = A; pts[P2] = B; pts[P3] = C3; pts[P4] = D4;
  q.figure = circleGeomSVG({ pts: pts, segs: [[P3, P1], [P3, P2], [P4, P1], [P4, P2]], angles: [{ v: P3, a1: circleDir(C3, A), a2: circleDir(C3, B), r: 0.3, lr: 0.55, label: fmt(p) + "°" }, { v: P4, a1: circleDir(D4, A), a2: circleDir(D4, B), r: 0.3, lr: 0.55, label: "?" }] });
  return q;
}, ["The point sits on the opposite arc, so the reflex central angle is the one that belongs to it.", "Double the given inscribed angle to get the minor central angle as the first step."]);

/* Unit 9: Probability and Statistics */

// PG. L2, PK centre measures, CR 2: mean from a frequency table (sum of fx, then divide).
E("u9-gap-freq-mean-cr", 9, [], 2, "gen", function () {
  var f1 = ri(2, 9), f2 = ri(2, 9), f3 = ri(2, 9), f4 = ri(2, 9);
  var S = 1 * f1 + 2 * f2 + 3 * f3 + 4 * f4, N = f1 + f2 + f3 + f4;
  var ans = Math.round(S / N * 100) / 100;
  var prompt = "A class records how many books each student read in a month. The results are: 1 book for " + f1 + " students, 2 books for " + f2 + " students, 3 books for " + f3 + " students, and 4 books for " + f4 + " students. Find the mean number of books read, to two decimal places.";
  var sol = "Multiply each value by its frequency and add first, then divide by the total number of students: \\[ \\begin{aligned} \\text{total books} &= 1(" + f1 + ") + 2(" + f2 + ") + 3(" + f3 + ") + 4(" + f4 + ") = " + S + " \\\\ \\text{mean} &= \\frac{" + S + "}{" + N + "} = " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.02, sol, { mode: "gap-freq-mean", S: S, N: N });
}, ["A frequency table mean weights each value by how often it occurs.", "Multiply each book count by its number of students as the first step."]);

// PG. L2, 12.4, CR 2: expected frequency from a probability over N trials.
E("u9-gap-expected-freq-cr", 9, ["12.4"], 2, "gen", function () {
  var b = pick([4, 5, 6, 8, 10]);
  var a = ri(1, b - 1);
  var mult = ri(12, 30);
  var N = b * mult, ans = a * mult;
  var prompt = "A spinner is divided into " + b + " equal sectors, and " + a + " of the sectors are red. The spinner is spun " + N + " times. How many of the spins are expected to land on red?";
  var sol = "The probability of red gives the expected share of the spins: \\[ \\begin{aligned} P(\\text{red}) &= \\frac{" + a + "}{" + b + "} \\\\ \\text{expected red} &= \\frac{" + a + "}{" + b + "} \\times " + N + " = " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-expected-freq", a: a, b: b, N: N });
}, ["An expected count is the probability applied to the whole set of trials.", "Write the probability of red as a fraction as the first step."]);

// PG. L2, 12.2, CR 3: probability of at least one success via the complement, as a percent.
E("u9-gap-complement-pct-cr", 9, ["12.2"], 2, "gen", function () {
  var p = pick([10, 20, 30, 40, 50, 60, 70, 80, 90]);
  var trials = pick([2, 3]);
  var ctx = pick([
    { subj: "A free-throw shooter", verb: "scores" },
    { subj: "An archer", verb: "hits the target" },
    { subj: "A soccer player", verb: "scores" }
  ]);
  var fail = 100 - p;
  var bothFail = Math.round(Math.pow(fail, trials) / Math.pow(100, trials - 1) * 100) / 100;
  var ans = Math.round((100 - bothFail) * 100) / 100;
  var chain = [];
  for (var i = 0; i < trials; i++) chain.push(fail + "\\%");
  var prompt = ctx.subj + " " + ctx.verb + " on " + p + "% of attempts, and the attempts are independent. The attempts number " + trials + " in a row. Find the probability, as a percent, that the attempts include at least one success.";
  var named = ctx.subj === "An archer" ? "the archer" : (ctx.subj === "A soccer player" ? "the player" : "the shooter");
  prompt = ctx.subj + " " + ctx.verb + " on " + p + "% of attempts, and the attempts are independent. In a set of " + trials + " attempts, find the probability, as a percent, that " + named + " succeeds at least once.";
  var sol = "Work through the complement first: the only way to succeed zero times is to fail every attempt: \\[ \\begin{aligned} P(\\text{fail}) &= 100\\% - " + p + "\\% = " + fail + "\\% \\\\ P(\\text{fail all}) &= " + chain.join(" \\times ") + " = " + fmt(bothFail) + "\\% \\\\ P(\\text{at least once}) &= 100\\% - " + fmt(bothFail) + "\\% = " + fmt(ans) + "\\% \\end{aligned} \\] The answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-complement-pct", p: p, trials: trials });
}, ["At least once is everything except the single case where it never happens.", "Find the probability of one failure as the first step."]);

// PG. L2, PK centre measures, CR 3: difference of the means of two small data sets.
E("u9-gap-mean-diff-cr", 9, [], 2, "gen", function () {
  function makeSet() {
    var v = [ri(2, 20), ri(2, 20), ri(2, 20), ri(2, 20)];
    return { v: v, s: v[0] + v[1] + v[2] + v[3] };
  }
  var A = makeSet(), B = makeSet(), guard = 0;
  while (A.s === B.s && guard < 60) { B = makeSet(); guard++; }
  var mA = A.s / 4, mB = B.s / 4;
  var ans = Math.round(Math.abs(mA - mB) * 100) / 100;
  var prompt = "Team A scores " + A.v.join(", ") + " points in four games. Team B scores " + B.v.join(", ") + " points in four games. Find the difference between the mean score of Team A and the mean score of Team B.";
  var sol = "Find each team's mean first, then take the difference: \\[ \\begin{aligned} \\text{mean A} &= \\frac{" + A.s + "}{4} = " + fmt(mA) + " \\\\ \\text{mean B} &= \\frac{" + B.s + "}{4} = " + fmt(mB) + " \\\\ \\text{difference} &= " + fmt(ans) + " \\end{aligned} \\] The answer is <b>" + fmt(ans) + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-mean-diff", mA: mA, mB: mB });
}, ["Two means must be worked out separately before they can be compared.", "Add Team A's four scores as the first step."]);

// PG. L2, 11.6, CR 3: sample count scaled to a population; the prediction is the
// graded answer. Rewritten December 16, 2026 under Jason's no-bolt-on ruling: the
// earlier form graded the excess of the prediction over a manufactured threshold.
E("u9-gap-sample-scale-cr", 9, ["11.6"], 2, "gen", function () {
  var ns = pick([40, 50, 60, 80, 100]);
  var c = ri(6, Math.floor(ns * 0.7));
  var k = ri(6, 15);
  var pop = ns * k, pred = c * k;
  var ans = pred;
  var prompt = "A survey of " + ns + " students finds that " + c + " of them walk to school. The whole school has " + fmt(pop) + " students. Predict how many students in the whole school walk to school.";
  var sol = "Scale the sample count up to the population: \\[ \\begin{aligned} \\text{scale} &= " + fmt(pop) + " \\div " + ns + " = " + k + " \\\\ \\text{prediction} &= " + c + " \\times " + k + " = " + pred + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-sample-scale", pred: pred });
}, ["The sample result must be scaled up to the full population.", "Divide the population by the sample size to get the scale as the first step."]);

// PG. L2, 12.4, CR 3: expected wins from a probability over many plays, then the total points.
E("u9-gap-win-points-cr", 9, ["12.4"], 2, "gen", function () {
  var b = pick([4, 5, 6, 8]);
  var a = ri(1, b - 1);
  var N = b * ri(15, 40);
  var w = ri(2, 6);
  var wins = a * (N / b), ans = wins * w;
  var prompt = "A carnival game is won with probability \\(" + FR(a, b) + "\\). A player plays the game " + N + " times, and each win scores " + w + " points. How many points is the player expected to score in total?";
  var sol = "Find the expected number of wins first, then multiply by the points for each win: \\[ \\begin{aligned} \\text{expected wins} &= " + FR(a, b) + " \\times " + N + " = " + wins + " \\\\ \\text{expected points} &= " + wins + " \\times " + w + " = " + ans + " \\end{aligned} \\] The answer is <b>" + ans + "</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "gap-win-points", wins: wins, w: w });
}, ["Points come from wins, so the expected win count must be found before points can be totalled.", "Multiply the probability by the number of plays as the first step."]);

// PG. L2, PK centre measures, SR: frequency-table mean with forgot-to-divide and wrong-divisor distractors.
E("u9-gap-freq-mean-mc", 9, [], 2, "gen", function () {
  var k = ri(1, 12);
  var v1 = k, v2 = k + 2, v3 = k + 4;
  var f1 = ri(2, 5), f2 = ri(2, 6), f3 = ri(2, 5);
  var S = f1 * v1 + f2 * v2 + f3 * v3, N = f1 + f2 + f3;
  var mean = Math.round(S / N * 100) / 100;
  var dWrongDiv = Math.round(S / 3 * 100) / 100;
  var dDouble = Math.round((S + f3 * v3) / N * 100) / 100;
  var prompt = "A survey records the number of pets per household. The table shows: " + v1 + " pet for " + f1 + " households, " + v2 + " pets for " + f2 + " households, and " + v3 + " pets for " + f3 + " households. What is the mean number of pets per household?";
  var sol = "Multiply each value by its frequency, add, and divide by the total frequency: \\[ \\begin{aligned} \\text{mean} &= \\frac{" + f1 + "(" + v1 + ") + " + f2 + "(" + v2 + ") + " + f3 + "(" + v3 + ")}{" + N + "} = \\frac{" + S + "}{" + N + "} = " + fmt(mean) + " \\end{aligned} \\] The answer is <b>" + fmtF(mean, 2) + "</b>.";
  return mcq(prompt,
    { t: fmtF(mean, 2), fb: "Correct: the weighted total is divided by the total number of households." },
    [{ t: fmtF(S, 2), fb: "That is the weighted total on its own; it still has to be divided by the total number of households." },
     { t: fmtF(dWrongDiv, 2), fb: "That divides by the number of rows in the table; the divisor should be the total number of households." },
     { t: fmtF(dDouble, 2), fb: "That counts the last row of the table twice before dividing, which inflates the total." }],
    sol, { mode: "gap-freq-mean-mc", S: S, N: N });
}, ["A frequency table mean weights each value by how often it occurs, then divides by the total count.", "Multiply each pet count by its number of households as the first step."]);

/* Option 1 additions (November 15, 2026): two ordinary constructed
   response entries for Unit 9, authored under Jason's Option 1 ruling
   on the Math 8 prior knowledge tranche. Flagging the two expected
   count entries above (5 marks) took this unit's exam-eligible
   constructed response pool from 16 marks to 11 against the 14-mark
   unit test target; these two entries bring the pool to 17 marks.
   They are ordinary stock: no pk flags and no pk metadata, and they
   change no prior knowledge count. */

// PG. L2, 11.1, CR 3: name two influences in a flawed data collection and a fix for each.
E("u9-gap-fix-the-survey-cr", 9, ["11.1"], 2, "var", varset([
  function(){
    return textq("A student wants to learn whether students across her whole school support a longer lunch break. She asks only her friends at her own lunch table, and her question is: \"You think lunch should be longer so everyone can relax properly, don't you?\" (a) Identify TWO problems with this data collection. (b) For each problem, state one change that would fix it.",
      ["bias, because only her friends at one lunch table were asked, and use of language, because the question pushes students to agree"],
      "<b>Model answer:</b> The first problem is bias: only her friends at one lunch table are asked, and one group of friends cannot represent the whole school. The fix is to ask a random sample of students drawn from every grade. The second problem is use of language: the wording praises one answer and pushes students to agree before they think. The fix is a neutral question, such as: \"Should the lunch break be longer, shorter, or stay the same?\"<br><br><b>Marking points (3 marks):</b> 1 mark for bias, identified with its reason (the group asked does not represent the school). 1 mark for use of language, identified with its reason (the wording pushes one answer). 1 mark for fixes that address both problems (a representative sample, and neutral wording).",
      {mode:"fix-survey-lunch"});
  },
  function(){
    return textq("A town wants to learn whether its residents support building a new skate park. A survey is posted only on the skate park association's own page, and it asks: \"Don't you agree our town needs a modern skate park for its young people?\" (a) Identify TWO problems with this data collection. (b) For each problem, state one change that would fix it.",
      ["bias, because only people who follow the skate park page were asked, and use of language, because the question pushes residents to agree"],
      "<b>Model answer:</b> The first problem is bias: the survey reaches only people who follow the skate park association's page, and they already favour the park, so they cannot represent all residents. The fix is to survey a random sample of residents from across the town. The second problem is use of language: \"Don't you agree\" and the praise in the question push residents toward one answer. The fix is a neutral question, such as: \"Do you support, oppose, or have no opinion on building a new skate park?\"<br><br><b>Marking points (3 marks):</b> 1 mark for bias, identified with its reason (the group reached does not represent the town). 1 mark for use of language, identified with its reason (the wording pushes one answer). 1 mark for fixes that address both problems (a representative sample, and neutral wording).",
      {mode:"fix-survey-skatepark"});
  }
]), ["Two different influences are at work in each plan: look at who gets asked, and at how the question is worded.", "Name each influence and why it bends the results first; then match each fix to its own problem."]);

// PG. L2, 12.4, CR 3: classify theoretical, experimental and subjective evidence, then decide and justify.
E("u9-gap-decision-evidence-cr", 9, ["12.4"], 2, "var", varset([
  function(){
    return textq("An organizer must decide whether to move an outdoor concert indoors. She has three pieces of evidence: a weather model gives a 70% chance of rain by evening; at the last 10 outdoor concerts at this site, rain interrupted 3 of them; and she feels the clouds over the site are starting to clear. (a) Classify each piece of evidence as theoretical probability, experimental probability or subjective judgement. (b) State a decision, and justify it using at least two of the three pieces of evidence.",
      ["the weather model is theoretical probability, the past concerts are experimental probability, and her feeling about the clouds is subjective judgement"],
      "<b>Model answer:</b> The weather model's 70% chance is theoretical probability, because it comes from a model rather than from trials. The last 10 concerts are experimental probability, because they are results from trials that actually happened: rain interrupted 3 of 10, or 30%. Her feeling that the clouds are clearing is subjective judgement, because it rests on personal feel. A justified decision: move the concert indoors, because the model gives rain a 70% chance and the site's own record shows rain interrupting 3 of the last 10 concerts, even though the sky feels as if it is clearing. (Staying outdoors also earns the decision marks when it is justified from the evidence, for example by weighing the 30% interruption record and the clearing sky against the model.)<br><br><b>Marking points (3 marks):</b> 1 mark for all three classifications correct. 1 mark for a clear decision. 1 mark for a justification that uses at least two pieces of the evidence accurately.",
      {mode:"decision-concert"});
  },
  function(){
    return textq("A coach must decide whether her team should hold its practice outdoors. She has three pieces of evidence: a weather model gives a 20% chance of lightning during practice; in the team's last 20 practices, lightning stopped play once; and she judges that the sky to the west looks dark and threatening. (a) Classify each piece of evidence as theoretical probability, experimental probability or subjective judgement. (b) State a decision, and justify it using at least two of the three pieces of evidence.",
      ["the weather model is theoretical probability, the past practices are experimental probability, and her judgement of the sky is subjective judgement"],
      "<b>Model answer:</b> The weather model's 20% chance is theoretical probability, because it comes from a model rather than from trials. The last 20 practices are experimental probability, because they are results from trials that actually happened: lightning stopped play once in 20, or 5%. Her reading of the dark sky is subjective judgement, because it rests on personal feel. A justified decision: move practice indoors, because lightning is dangerous even at a 20% model chance, and the threatening sky backs the model up, even though the team's own record shows only one stoppage in 20 practices. (Staying outdoors also earns the decision marks when it is justified from the evidence, for example by weighing the low model chance and the 1 in 20 record, with a plan to stop if the sky worsens.)<br><br><b>Marking points (3 marks):</b> 1 mark for all three classifications correct. 1 mark for a clear decision. 1 mark for a justification that uses at least two pieces of the evidence accurately.",
      {mode:"decision-practice"});
  }
]), ["Sort the evidence into three kinds: a model estimate, results from trials that happened, and a personal feeling.", "Classify all three pieces first; then let the decision lean on at least two of them by name."]);


/* Prior knowledge flags (Nov 13, 2026): the entries named
   below assess Math 7 outcomes (the mean of a data set, Math 7 indicators 11.6 and 11.9), and nothing on this
   course's indicator list (Jason's assessed-target standard;
   see the prior knowledge audit and its re-test). The pkFlag
   property is set here in the bank module the way the enrich
   flags are set in Math 2201's bank-u7.js; assembly carries
   it into banks/math-9.js verbatim, and the shell's isPK
   reads it alongside PK-coded indicators. Flagged entries
   stay in practice pools by default and leave them only
   when a teacher turns prior knowledge off in Advanced
   tools. */
/* Follow-on (November 15, 2026, Math 8 tranche): the expected
   count pair below is flagged on the same standard. Both entries
   assess a single-event probability and an expected count,
   Mathematics 7 content (indicators 12.6 and 12.7); no indicator
   on this course's list names probability computation (12.1 to
   12.4 here are probability in society). The Math 8 spec
   (Math-8-PK-Tranche-Spec-2026-11-15.md, Section 3) records the
   item-by-item test for both courses' expected-count families. */
BANK.forEach(function(e){if(["u9-gap-freq-mean-cr","u9-gap-mean-diff-cr","u9-gap-freq-mean-mc","u9-gap-expected-freq-cr","u9-gap-win-points-cr"].indexOf(e.id)>=0)e.pkFlag=true;});
/* Ruling 2 follow-on (November 26, 2026, Math 9 guide audit): two more entries flagged on
   the same assessed-target standard. u1-gap-mean-target-cr assesses the mean of a data set
   (Math 7 indicators 11.6 and 11.9) under a Unit 1 rational operations tag; no Unit 1
   indicator names the mean, and its Unit 9 siblings above are flagged on this reasoning.
   u9-gap-complement-pct-cr computes probabilities for independent events (prior learning
   per the guide's 12.4 Focus) under the 12.2 assumptions tag, whose content it never
   addresses. Neither duplicates an existing PK entry (checked by dealing both against
   the PK mean and probability entries), so both are flagged rather than removed. */
BANK.forEach(function(e){if(["u1-gap-mean-target-cr","u9-gap-complement-pct-cr"].indexOf(e.id)>=0)e.pkFlag=true;});
