// Math 9 Unit 3 Powers and Exponent Laws question bank
// Cut verbatim from the standalone bank source
// (math-9-review/bank-src.js, lines 674 to 1127).
// CRMARKS: u3-two-laws-evaluate=3
// CRMARKS: u3-power-of-product-quotient=3
// CRMARKS: u3-sum-of-powers=3
// CRMARKS: u3-difference-of-powers=2
// CRMARKS: u3-three-laws-evaluate=3
// CRMARKS: u3-law-then-sum-difference=2
// CRMARKS: u3-combined-laws-evaluate=3
// Bimodal twin, December 8, 2026 (Jason's direction: the common errors
// become the distractors): the generator deals the selected-response
// form, and the shell strips it to the numeric form for
// constructed-response papers, keeping the 3 CR marks above.
// BIMODAL: u3-combined-laws-evaluate=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-repeated-multiplication=2
// CRMARKS: u3-power-from-repeated=2
// CRMARKS: u3-interchanged-base-exponent=2
// CRMARKS: u3-parentheses-sign=2
// CRMARKS: u3-zero-exponent=2
// CRMARKS: u3-product-law=2
// CRMARKS: u3-quotient-law=2
// CRMARKS: u3-power-of-power-law=2
// CRMARKS: u3-explanations-var=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-repeated-multiplication=a
// BIMODAL: u3-power-from-repeated=a
// BIMODAL: u3-interchanged-base-exponent=a
// BIMODAL: u3-parentheses-sign=a
// BIMODAL: u3-zero-exponent=a
// BIMODAL: u3-product-law=a
// BIMODAL: u3-quotient-law=a
// BIMODAL: u3-power-of-power-law=a
// BIMODAL: u3-explanations-var=b
// Bimodal completion, December 16, 2026 (Jason's approval): the
// Unit 3 bimodal identification is completed by registering the two
// entries the November 20 classification had not covered.
// u3-growth-power-mc was authored December 16, 2026 and strips to
// writing the growth factor as a power. u3-find-the-error strips to
// finding the first incorrect step in a shown simplification and
// correcting it; its stem now asks for the correction in words, so
// the stripped form stands alone as that written task.
// CRMARKS: u3-growth-power-mc=2
// CRMARKS: u3-find-the-error=3
// BIMODAL: u3-growth-power-mc=a
// BIMODAL: u3-find-the-error=b
/* Unit 3: Powers and Exponent Laws */
// Unit 3: Powers and Exponent Laws

function u3Pick3(correct, pairs) {
  var out = [], seen = {};
  seen[String(correct)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var v = pairs[i].v;
    if (!seen[String(v)]) { seen[String(v)] = 1; out.push({ t: fmt(v), fb: pairs[i].fb }); }
  }
  return out;
}
function u3PowDist(a, correctExp, pairs) {
  var out = [], seen = {};
  seen[String(correctExp)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var e = pairs[i].v;
    if (!seen[String(e)]) { seen[String(e)] = 1; out.push({ t: "\\(" + a + "^{" + e + "}\\)", fb: pairs[i].fb }); }
  }
  return out;
}
function u3MultStr(factor, count) {
  var parts = [];
  for (var i = 0; i < count; i++) parts.push(String(factor));
  return "\\(" + parts.join("\\times ") + "\\)";
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-growth-power-mc
E("u3-repeated-multiplication", 3, ["3.6"], 1, "gen", function () {
  var b = ri(2, 12), e = ri(2, 6);
  var correct = u3MultStr(b, e);
  var cands = [
    { t: u3MultStr(b, e + 1), fb: "That uses one factor too many. Count the exponent." },
    { t: u3MultStr(b, e - 1), fb: "That uses one factor too few. Count the exponent." },
    { t: u3MultStr(e, e), fb: "That repeats the exponent. The base is the repeated factor." },
    { t: u3MultStr(b, b), fb: "That repeats the base as many times as its own value." },
    { t: u3MultStr(b + 1, e), fb: "That changes the base. Keep the base from the power." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < cands.length && ds.length < 3; i++) { if (!seen[cands[i].t]) { seen[cands[i].t] = 1; ds.push(cands[i]); } }
  return mcq("What is \\(" + b + "^{" + e + "}\\) written as repeated multiplication?",
    { t: correct, fb: "Correct. The base repeats as many times as the exponent says." }, ds,
    "The base is \\(" + b + "\\) and the exponent is \\(" + e + "\\), so write \\(" + b + "\\) as a factor \\(" + e + "\\) times: \\[ " + correct.replace("\\(", "").replace("\\)", "") + " \\] So the repeated multiplication is <b>" + correct + "</b>.",
    { mode: "power-to-repeated", b: b, e: e });
}, ["The exponent tells you how many times the base appears as a factor.", "Write the base down, then keep multiplying by it until you have used the exponent count."]);

E("u3-power-from-repeated", 3, ["3.7"], 1, "gen", function () {
  var mode = pick(["pos", "neg"]);
  if (mode === "pos") {
    var b = ri(2, 9), c = ri(2, 6);
    while (b === c) { b = ri(2, 9); }
    var shown = u3MultStr(b, c);
    var ds = u3PowDist(b, c, [
      { v: b, fb: "That swaps the base and the count of factors." },
      { v: c + 1, fb: "That adds one to the exponent. Count the factors shown." },
      { v: c - 1, fb: "That subtracts one from the exponent. Count the factors shown." },
      { v: b + c, fb: "That adds the base and count. The exponent is just the count." }
    ]);
    // u3PowDist builds options with base b, but the swapped option needs base c; fix by rebuilding manually when needed
    return mcq("What is " + shown + " written as a single power?",
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "Correct. The repeated factor is the base and the count is the exponent." },
      [
        { t: "\\(" + c + "^{" + b + "}\\)", fb: "That swaps the base and the count of factors." },
        { t: "\\(" + b + "^{" + (c + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
        { t: "\\(" + b + "^{" + Math.max(1, c - 1) + "}\\)", fb: "That subtracts one from the exponent. Count the factors shown." }
      ],
      "There are \\(" + c + "\\) factors, and each factor is \\(" + b + "\\), so the power is \\(" + b + "^{" + c + "}\\). So the single power is <b>\\(" + b + "^{" + c + "}\\)</b>.",
      { mode: "repeated-to-power-pos", b: b, c: c });
  }
  var nb = ri(2, 6), nc = ri(2, 5);
  while (nb === nc) { nb = ri(2, 6); }
  var nshown = u3MultStr("(-" + nb + ")", nc);
  return mcq("What is " + nshown + " written as a single power?",
    { t: "\\((-" + nb + ")^{" + nc + "}\\)", fb: "Correct. The whole bracketed value is the repeated base." },
    [
      { t: "\\(" + nb + "^{" + nc + "}\\)", fb: "That drops the negative sign from the base." },
      { t: "\\((-" + nb + ")^{" + (nc + 1) + "}\\)", fb: "That adds one to the exponent. Count the factors shown." },
      { t: "\\((-" + nc + ")^{" + nb + "}\\)", fb: "That swaps the base value and the count of factors." }
    ],
    "There are \\(" + nc + "\\) factors, and each factor is \\((-" + nb + ")\\), so the power is \\((-" + nb + ")^{" + nc + "}\\). So the single power is <b>\\((-" + nb + ")^{" + nc + "}\\)</b>.",
    { mode: "repeated-to-power-neg", b: nb, c: nc });
}, ["Count the factors first. That count becomes the exponent.", "Write the repeated factor as the base, then use your count as the exponent."]);

// Added December 16, 2026, split off u3-gap-growth-excess-cr under Jason's
// no-bolt-on ruling: the power form of a repeated growth factor, carried here
// as selected response while the growth entry itself became a three-part CR.
E("u3-growth-power-mc", 3, ["3.7"], 1, "gen", function () {
  var ctx = pick([
    { b: 2, open: "A bacteria culture doubles every hour.", ask: function (h) { return "After " + h + " hours, the starting number of bacteria has been multiplied by 2 a total of " + h + " times. Which power gives the factor the starting number is multiplied by?"; } },
    { b: 3, open: "A bacteria culture triples every hour.", ask: function (h) { return "After " + h + " hours, the starting number of bacteria has been multiplied by 3 a total of " + h + " times. Which power gives the factor the starting number is multiplied by?"; } },
    { b: 2, open: "Each fold of a sheet of paper doubles the number of layers.", ask: function (h) { return "After " + h + " folds, the number of layers has been multiplied by 2 a total of " + h + " times. Which power gives the factor the number of layers is multiplied by?"; } }
  ]);
  var b = ctx.b, h = ri(3, 6);
  while (h === b) { h = ri(3, 6); }
  var parts = [];
  for (var i = 0; i < h; i++) parts.push(b);
  var repeated = parts.join(" \\times ");
  return mcq(ctx.open + " " + ctx.ask(h),
    { t: "\\(" + b + "^{" + h + "}\\)", fb: "Correct. The factor " + b + " is multiplied " + h + " times, so it is the base and the count " + h + " is the exponent." },
    [{ t: "\\(" + b + " \\times " + h + "\\)", fb: "That reads the power as a single multiplication of the factor by the count. A power repeats the factor; the count is not multiplied by it." },
     { t: "\\(" + h + " \\times " + b + "\\)", fb: "That is the same error with the numbers swapped: the count times the factor. The power writes the factor repeated, not the product of the two numbers." },
     { t: "\\(" + h + "^{" + b + "}\\)", fb: "That interchanges the base and the exponent. The repeated factor is the base, and the count of factors is the exponent." }],
    "Each step multiplies by \\(" + b + "\\), so after \\(" + h + "\\) steps the factor is \\[ " + repeated + " = " + b + "^{" + h + "} \\] So the factor is <b>\\(" + b + "^{" + h + "}\\)</b>.",
    { mode: "growth-as-power", b: b, h: h });
}, ["Count how many times the factor is multiplied. That count becomes the exponent.", "Write the repeated multiplication out in full as the first step."]);

E("u3-evaluate-single-power", 3, ["3.10"], 1, "gen", function () {
  var tuples = [];
  for (var pb = 2; pb <= 12; pb++) for (var pe = 2; pe <= 4; pe++) tuples.push([pb, pe, 1]);
  for (var qb = 2; qb <= 6; qb++) tuples.push([qb, 5, 1]);
  for (var nb2 = 2; nb2 <= 9; nb2++) for (var ne = 2; ne <= 3; ne++) tuples.push([nb2, ne, -1]);
  var tt = pick(tuples), b = tt[0], e = tt[1], mode = tt[2] < 0 ? "neg" : "pos";
  var val, shown;
  if (mode === "neg") { val = Math.pow(-b, e); shown = "(-" + b + ")^{" + e + "}"; }
  else { val = Math.pow(b, e); shown = b + "^{" + e + "}"; }
  var base = (mode === "neg") ? -b : b;
  var sol = "Expand as repeated multiplication and multiply step by step: \\[ \\begin{aligned} " + shown + " &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.";
  return numq("Evaluate \\(" + shown + "\\).", val, 0, sol, { mode: "evaluate-single", base: base, e: e });
}, ["Expand the power as repeated multiplication first.", "Multiply the base by itself, using the exponent as the count."]);

E("u3-interchanged-base-exponent", 3, ["3.4", "3.5"], 1, "gen", function () {
  var tuples = [];
  for (var x = 2; x <= 8; x++) for (var y = 2; y <= 5; y++) {
    if (x === y) continue;
    var vx = Math.pow(x, y), vy = Math.pow(y, x);
    if (vx === vy || vx > 20000 || vy > 20000) continue;
    tuples.push([x, y, vx, vy]);
  }
  var t = pick(tuples), a = t[0], b = t[1], va = t[2], vb = t[3];
  var mode = pick(["evalA", "evalB", "greater", "difference"]);
  if (mode === "greater") {
    var greater = va > vb ? "\\(" + a + "^{" + b + "}\\)" : "\\(" + b + "^{" + a + "}\\)";
    var other = va > vb ? "\\(" + b + "^{" + a + "}\\)" : "\\(" + a + "^{" + b + "}\\)";
    return mcq("Which is greater, \\(" + a + "^{" + b + "}\\) or \\(" + b + "^{" + a + "}\\)?",
      { t: greater, fb: "Correct. Its repeated multiplication gives the larger value." },
      [
        { t: other, fb: "That power has the smaller value. Expand both and compare." },
        { t: "\\(" + a + "^{" + a + "}\\)", fb: "That changes the exponent to match the base." },
        { t: "\\(" + b + "^{" + b + "}\\)", fb: "That changes the exponent to match the base." }
      ],
      "Expand each power: \\[ \\begin{aligned} " + a + "^{" + b + "} &= " + fmt(va) + " \\\\ " + b + "^{" + a + "} &= " + fmt(vb) + " \\end{aligned} \\] Comparing the values, the greater power is <b>" + greater + "</b>.",
      { mode: "which-greater",shape:"which-greater", a: a, b: b });
  }
  if (mode === "difference") {
    var diff = Math.abs(va - vb);
    var ds = u3Pick3(diff, [
      { v: diff + a, fb: "That is a little too large. Subtract the two values carefully." },
      { v: Math.abs(diff - b), fb: "That is a little too small. Subtract the two values carefully." },
      { v: va + vb, fb: "That adds the values. The question asks for the difference." },
      { v: diff + 10, fb: "That is too large. Find each value, then subtract." },
      { v: Math.abs(a - b), fb: "That subtracts the small numbers, not the two power values." }
    ]);
    return mcq("What is the difference between \\(" + a + "^{" + b + "}\\) and \\(" + b + "^{" + a + "}\\)?",
      { t: fmt(diff), fb: "Correct. You found both values and subtracted." }, ds,
      "Find each value first: \\[ \\begin{aligned} " + a + "^{" + b + "} &= " + fmt(va) + " \\\\ " + b + "^{" + a + "} &= " + fmt(vb) + " \\end{aligned} \\] The difference is \\(" + fmt(Math.max(va, vb)) + "-" + fmt(Math.min(va, vb)) + "=" + fmt(diff) + "\\). So the difference is <b>" + fmt(diff) + "</b>.",
      { mode: "difference-interchanged",shape:"difference-interchanged", a: a, b: b });
  }
  var isA = (mode === "evalA");
  var base = isA ? a : b, exp = isA ? b : a, val = isA ? va : vb;
  var ds2 = u3Pick3(val, [
    { v: base * exp, fb: "That multiplies the base and exponent. Use repeated multiplication." },
    { v: isA ? vb : va, fb: "That is the value with the base and exponent swapped." },
    { v: val + base, fb: "That is a little too large. Expand the power fully." },
    { v: Math.abs(val - base), fb: "That is a little too small. Expand the power fully." },
    { v: base + exp, fb: "That adds the base and exponent. Use repeated multiplication." }
  ]);
  return mcq("What is the value of \\(" + base + "^{" + exp + "}\\)?",
    { t: fmt(val), fb: "Correct. The base repeats as many times as the exponent says." }, ds2,
    "The base \\(" + base + "\\) repeats \\(" + exp + "\\) times: \\[ \\begin{aligned} " + base + "^{" + exp + "} &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
    { mode: "evaluate-interchanged",shape:"evaluate-interchanged", base: base, exp: exp });
}, ["Expand both powers as repeated multiplication before you compare or subtract.", "Write out the first power in full, multiplying the base by itself."]);

E("u3-parentheses-sign", 3, ["3.8"], 1, "gen", function () {
  var b = ri(2, 9), e = ri(2, 4);
  if (b >= 8 && e === 4) e = 3;
  var form = pick(["bracket", "outside", "inside"]);
  var val, shown;
  if (form === "bracket") { val = Math.pow(-b, e); shown = "(-" + b + ")^{" + e + "}"; }
  else if (form === "outside") { val = -Math.pow(b, e); shown = "-" + b + "^{" + e + "}"; }
  else { val = -Math.pow(b, e); shown = "(-" + b + "^{" + e + "})"; }
  var ds = u3Pick3(val, [
    { v: -val, fb: "That has the opposite sign. Check what the brackets cover." },
    { v: Math.pow(b, e), fb: "That ignores the negative sign in the expression." },
    { v: -Math.pow(b, e), fb: "That puts the negative sign outside the power." },
    { v: b * e, fb: "That multiplies the base and exponent. Use repeated multiplication." },
    { v: val + b, fb: "That is close, but the sign or value is off. Expand carefully." },
    { v: val - b, fb: "That is close, but the sign or value is off. Expand carefully." }
  ]);
  var explain = form === "bracket" ? "The brackets make \\((-" + b + ")\\) the base, so the negative value is multiplied each time." : "The power applies to \\(" + b + "\\) first, and the negative sign stays outside.";
  return mcq("Evaluate \\(" + shown + "\\).",
    { t: fmt(val), fb: "Correct. You handled the brackets and the sign correctly." }, ds,
    explain + " \\[ \\begin{aligned} " + shown + " &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
    { mode: "parentheses-" + form,shape:("parentheses-" + form), b: b, e: e });
}, ["Look at what the brackets cover. That tells you what the base is.", "Work out the power part first, then apply the sign the brackets give you."]);

E("u3-zero-exponent", 3, ["3.9"], 1, "gen", function () {
  var mode = pick(["direct", "direct", "pattern"]);
  if (mode === "pattern") {
    var a = ri(2, 9);
    var ds = u3Pick3(1, [
      { v: 0, fb: "That treats the zero exponent as giving zero. Follow the pattern down." },
      { v: a, fb: "That is the value of the first power, not the zero power." },
      { v: a * a, fb: "That is the value of the squared power, not the zero power." }
    ]);
    return mcq("A pattern shows \\(" + a + "^{3}=" + fmt(Math.pow(a, 3)) + "\\), \\(" + a + "^{2}=" + fmt(Math.pow(a, 2)) + "\\) and \\(" + a + "^{1}=" + fmt(a) + "\\). Each step divides by \\(" + a + "\\). What is \\(" + a + "^{0}\\)?",
      { t: "1", fb: "Correct. Dividing once more by the base gives one." }, ds,
      "Each step down divides by \\(" + a + "\\): \\[ \\begin{aligned} " + a + "^{1}\\div " + a + " &= " + fmt(a) + "\\div " + a + " \\\\ &= 1 \\end{aligned} \\] So the value is <b>1</b>.",
      { mode: "zero-pattern",shape:"zero-pattern", a: a });
  }
  var aList = [];
  for (var ai = -20; ai <= 20; ai++) { if (ai !== 0 && ai !== 1 && ai !== -1) aList.push(ai); }
  aList = aList.concat([2.5, 3.5, 4.5, 5.5, -2.5, -3.5, -4.5, -5.5, 0.5, -0.5, 1.5, -1.5]);
  var a2 = pick(aList);
  var shownA = a2 < 0 ? "(" + a2 + ")^{0}" : a2 + "^{0}";
  var ds2 = u3Pick3(1, [
    { v: 0, fb: "That treats the zero exponent as giving zero." },
    { v: a2, fb: "That keeps the base as the answer. A zero exponent gives one." },
    { v: -1, fb: "That has the wrong sign. A zero exponent gives positive one." }
  ]);
  if (Math.abs(a2 - Math.round(a2)) > 1e-9) { for (var zi = 0; zi < ds2.length; zi++) { if (ds2[zi].t === "0") { ds2[zi].t = "0.0"; break; } } }
  return mcq("Evaluate \\(" + shownA + "\\).",
    { t: "1", fb: "Correct. Any nonzero base to the power zero equals one." }, ds2,
    "A power with exponent \\(0\\) and a nonzero base equals \\(1\\): \\[ \\begin{aligned} " + shownA + " &= 1 \\end{aligned} \\] So the value is <b>1</b>.",
    { mode: "zero-direct",shape:"zero-direct", a: a2 });
}, ["Think about the pattern as the exponent drops by one each time.", "Divide the value of the first power by the base to reach the zero power."]);

E("u3-product-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 6), n = ri(1, 6);
  if (m === 2 && n === 2) n = 3;
  var ds = u3PowDist(a, m + n, [
    { v: m * n, fb: "That multiplies the exponents. The product law adds them." },
    { v: m + n + 1, fb: "That adds one extra. Add the two exponents only." },
    { v: m + n - 1, fb: "That is one too small. Add the two exponents." },
    { v: Math.abs(m - n), fb: "That subtracts the exponents. The product law adds them." },
    { v: m * n + 1, fb: "That multiplies and adds one. Add the exponents instead." }
  ]);
  return mcq("Write \\(" + a + "^{" + m + "}\\times " + a + "^{" + n + "}\\) as a single power.",
    { t: "\\(" + a + "^{" + (m + n) + "}\\)", fb: "Correct. Same base, so the exponents add." }, ds,
    "The bases match, so add the exponents: \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + m + "+" + n + "} \\\\ &= " + a + "^{" + (m + n) + "} \\end{aligned} \\] So the single power is <b>\\(" + a + "^{" + (m + n) + "}\\)</b>.",
    { mode: "product-law", a: a, m: m, n: n });
}, ["Check whether the bases match. Matching bases use the product law.", "Add the two exponents and keep the same base."]);

E("u3-quotient-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), n = ri(1, 4), m = n + ri(2, 5);
  var ds = u3PowDist(a, m - n, [
    { v: m + n, fb: "That adds the exponents. The quotient law subtracts them." },
    { v: m * n, fb: "That multiplies the exponents. The quotient law subtracts them." },
    { v: m - n + 1, fb: "That is one too large. Subtract the exponents only." },
    { v: m - n - 1, fb: "That is one too small, or uses the wrong order." },
    { v: m, fb: "That keeps the top exponent. Subtract the bottom exponent." }
  ]);
  return mcq("Write \\(" + a + "^{" + m + "}\\div " + a + "^{" + n + "}\\) as a single power.",
    { t: "\\(" + a + "^{" + (m - n) + "}\\)", fb: "Correct. Same base, so the exponents subtract." }, ds,
    "The bases match, so subtract the exponents: \\[ \\begin{aligned} " + a + "^{" + m + "}\\div " + a + "^{" + n + "} &= " + a + "^{" + m + "-" + n + "} \\\\ &= " + a + "^{" + (m - n) + "} \\end{aligned} \\] So the single power is <b>\\(" + a + "^{" + (m - n) + "}\\)</b>.",
    { mode: "quotient-law", a: a, m: m, n: n });
}, ["Check whether the bases match. Matching bases use the quotient law.", "Subtract the bottom exponent from the top exponent."]);

E("u3-power-of-power-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 5), n = ri(2, 4);
  var ds = u3PowDist(a, m * n, [
    { v: m + n, fb: "That adds the exponents. A power of a power multiplies them." },
    { v: m * n + 1, fb: "That is one too large. Multiply the two exponents only." },
    { v: m * n - 1, fb: "That is one too small. Multiply the two exponents." },
    { v: Math.abs(m - n), fb: "That subtracts the exponents. Multiply them instead." },
    { v: m, fb: "That keeps only the inner exponent. Use both exponents." }
  ]);
  return mcq("Write \\((" + a + "^{" + m + "})^{" + n + "}\\) as a single power.",
    { t: "\\(" + a + "^{" + (m * n) + "}\\)", fb: "Correct. A power of a power multiplies the exponents." }, ds,
    "For a power of a power, multiply the exponents: \\[ \\begin{aligned} (" + a + "^{" + m + "})^{" + n + "} &= " + a + "^{" + m + "\\times " + n + "} \\\\ &= " + a + "^{" + (m * n) + "} \\end{aligned} \\] So the single power is <b>\\(" + a + "^{" + (m * n) + "}\\)</b>.",
    { mode: "power-of-power-law", a: a, m: m, n: n });
}, ["A power raised to another power is the power of a power law.", "Multiply the inner exponent by the outer exponent."]);

E("u3-two-laws-evaluate", 3, ["3.12"], 1, "gen", function () {
  var mode = pick(["prod", "quot", "powpow"]);
  var a, expr, val, steps;
  if (mode === "prod") {
    a = ri(2, 6); var m = ri(2, 3), n = ri(2, 3);
    val = Math.pow(a, m + n);
    expr = a + "^{" + m + "}\\times " + a + "^{" + n + "}";
    steps = a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ &= " + fmt(val);
  } else if (mode === "quot") {
    a = ri(2, 7); var n2 = ri(1, 2), m2 = n2 + ri(3, 4);
    val = Math.pow(a, m2 - n2);
    expr = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "}";
    steps = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "} &= " + a + "^{" + (m2 - n2) + "} \\\\ &= " + fmt(val);
  } else {
    a = ri(2, 5); var m3 = ri(2, 3), n3 = 2;
    val = Math.pow(a, m3 * n3);
    expr = "(" + a + "^{" + m3 + "})^{" + n3 + "}";
    steps = "(" + a + "^{" + m3 + "})^{" + n3 + "} &= " + a + "^{" + (m3 * n3) + "} \\\\ &= " + fmt(val);
  }
  return numq("Evaluate \\(" + expr + "\\) by first writing it as a single power.", val, 0,
    "Apply the exponent law first, then evaluate: \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
    { mode: "two-laws-" + mode,shape:("two-laws-" + mode), a: a });
}, ["Use an exponent law to write the expression as one power first.", "Combine the exponents with the matching law, then evaluate that power."]);

// Solution display fix Nov 29, 2026 (quotDec mode only): the squared value printed with fmt's default 2 decimals, so exact values showed rounded (1.75^2 = 3.0625 shown as 3.06 against the key 3.0625). dval now prints at 4 decimals; every dealt dv has at most 2 decimals, so its square has at most 4 and the display is exact on every deal. Key unchanged.
E("u3-power-of-product-quotient", 3, ["3.12"], 1, "gen", function () {
  var mode = pick(["prod", "prod", "quotInt", "quotDec"]);
  if (mode === "prod") {
    var a = ri(2, 6), b = ri(2, 6), n = ri(2, 3);
    var val = Math.pow(a * b, n);
    return numq("Evaluate \\((" + a + "\\times " + b + ")^{" + n + "}\\).", val, 0,
      "Work out the value inside the brackets first, then apply the power: \\[ \\begin{aligned} (" + a + "\\times " + b + ")^{" + n + "} &= " + fmt(a * b) + "^{" + n + "} \\\\ &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
      { mode: "power-of-product",shape:"power of product", a: a, b: b, n: n });
  }
  if (mode === "quotInt") {
    var pairs = [[6, 2], [6, 3], [8, 2], [8, 4], [9, 3], [10, 2], [10, 5], [12, 3], [12, 4], [15, 3], [15, 5], [20, 4]];
    var pr = pick(pairs), q = pr[0] / pr[1], n2 = ri(2, 3);
    var val2 = Math.pow(q, n2);
    return numq("Evaluate \\((" + pr[0] + "\\div " + pr[1] + ")^{" + n2 + "}\\).", val2, 0,
      "Work out the value inside the brackets first, then apply the power: \\[ \\begin{aligned} (" + pr[0] + "\\div " + pr[1] + ")^{" + n2 + "} &= " + fmt(q) + "^{" + n2 + "} \\\\ &= " + fmt(val2) + " \\end{aligned} \\] So the value is <b>" + fmt(val2) + "</b>.",
      { mode: "power-of-quotient-int",shape:"power of quotient", a: pr[0], b: pr[1], n: n2 });
  }
  var dpairs = [[3, 2], [5, 2], [7, 2], [9, 2], [5, 4], [3, 4], [7, 4], [9, 4], [6, 4], [10, 4]];
  var dp = pick(dpairs), dv = dp[0] / dp[1], dval = dv * dv;
  return numq("Evaluate \\((" + dp[0] + "\\div " + dp[1] + ")^{2}\\). Give your answer as a decimal.", dval, 0.01,
    "Work out the value inside the brackets first, then square it: \\[ \\begin{aligned} (" + dp[0] + "\\div " + dp[1] + ")^{2} &= " + fmt(dv) + "^{2} \\\\ &= " + fmt(dval, 4) + " \\end{aligned} \\] So the value is <b>" + fmt(dval, 4) + "</b>.",
    { mode: "power-of-quotient-dec",shape:"power of quotient", a: dp[0], b: dp[1], n: 2 });
}, ["Start with the value inside the brackets.", "Calculate inside the brackets, then apply the outside power to that value."]);

E("u3-sum-of-powers", 3, ["3.13"], 1, "gen", function () {
  var mode = pick(["same", "diff"]);
  var expr, val, steps;
  if (mode === "same") {
    var a = ri(2, 7), m = ri(3, 4), n = ri(2, 3);
    var v1 = Math.pow(a, m), v2 = Math.pow(a, n);
    val = v1 + v2; expr = a + "^{" + m + "}+" + a + "^{" + n + "}";
    steps = a + "^{" + m + "}+" + a + "^{" + n + "} &= " + fmt(v1) + "+" + fmt(v2) + " \\\\ &= " + fmt(val);
  } else {
    var a2 = ri(2, 7), b2 = ri(2, 7), m2 = ri(2, 3), n2 = ri(2, 3);
    var w1 = Math.pow(a2, m2), w2 = Math.pow(b2, n2);
    val = w1 + w2; expr = a2 + "^{" + m2 + "}+" + b2 + "^{" + n2 + "}";
    steps = a2 + "^{" + m2 + "}+" + b2 + "^{" + n2 + "} &= " + fmt(w1) + "+" + fmt(w2) + " \\\\ &= " + fmt(val);
  }
  return numq("Determine the sum \\(" + expr + "\\). Show the value of each power in your work.", val, 0,
    "Evaluate each power on its own first, then add: \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] So the sum is <b>" + fmt(val) + "</b>.",
    { mode: "sum-" + mode });
}, ["Evaluate each power separately before you add anything.", "Find the value of the first power, then the second power, then add them."]);

E("u3-difference-of-powers", 3, ["3.14"], 1, "gen", function () {
  var mode = pick(["same", "diff"]);
  var expr, val, steps;
  if (mode === "same") {
    var a = ri(2, 7), m = ri(3, 4), n = ri(2, 3);
    if (m === n) m = n + 1;
    var v1 = Math.pow(a, m), v2 = Math.pow(a, n);
    val = v1 - v2; expr = a + "^{" + m + "}-" + a + "^{" + n + "}";
    steps = a + "^{" + m + "}-" + a + "^{" + n + "} &= " + fmt(v1) + "-" + fmt(v2) + " \\\\ &= " + fmt(val);
  } else {
    var a2 = ri(3, 8), b2 = ri(2, 6), m2 = ri(2, 3), n2 = ri(2, 3);
    var w1 = Math.pow(a2, m2), w2 = Math.pow(b2, n2);
    if (w1 <= w2) { var tmp = w1; w1 = w2; w2 = tmp; expr = b2 + "^{" + n2 + "}-" + a2 + "^{" + m2 + "}"; steps = b2 + "^{" + n2 + "}-" + a2 + "^{" + m2 + "} &= " + fmt(w1) + "-" + fmt(w2) + " \\\\ &= " + fmt(w1 - w2); val = w1 - w2; }
    else { expr = a2 + "^{" + m2 + "}-" + b2 + "^{" + n2 + "}"; steps = a2 + "^{" + m2 + "}-" + b2 + "^{" + n2 + "} &= " + fmt(w1) + "-" + fmt(w2) + " \\\\ &= " + fmt(w1 - w2); val = w1 - w2; }
  }
  return numq("Determine the difference \\(" + expr + "\\). Show the value of each power in your work.", val, 0,
    "Evaluate each power on its own first, then subtract: \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] So the difference is <b>" + fmt(val) + "</b>.",
    { mode: "difference-" + mode });
}, ["Evaluate each power separately before you subtract anything.", "Find the value of the first power, then the second power, then subtract."]);

// December 16, 2026: registered bimodal class b (see the header
// manifest). The stem's closing sentence now also asks for the
// corrected step and the correct final value, so the stripped form
// stands alone as a written find-and-correct task; the multiple
// choice form, its options and its key are unchanged.
E("u3-find-the-error", 3, ["3.15"], 2, "gen", function () {
  var tuples = [];
  for (var a = 2; a <= 3; a++) for (var m = 2; m <= 4; m++) for (var n = 2; n <= 4; n++) for (var p = 2; p <= 4; p++) {
    if (m * n === m + n) continue;
    var worst = (a === 2) ? 16 : 10;
    if (m * n + p + 1 > worst) continue;
    tuples.push([a, m, n, p]);
  }
  var t = pick(tuples), a = t[0], m = t[1], n = t[2], p = t[3], q = 1;
  var err = ri(1, 4);
  var e1 = (err === 1) ? (m + n) : (m * n);
  var e2 = (err === 2) ? (e1 - p) : (e1 + p);
  var e3 = (err === 3) ? (e2 + q) : (e2 - q);
  var finalVal = Math.pow(a, e3);
  var shownFinal = (err === 4) ? finalVal * a : finalVal;
  var s1 = "(" + a + "^{" + m + "})^{" + n + "} = " + a + "^{" + e1 + "}";
  var s2 = a + "^{" + e1 + "}\\times " + a + "^{" + p + "} = " + a + "^{" + e2 + "}";
  var s3 = a + "^{" + e2 + "}\\div " + a + "^{" + q + "} = " + a + "^{" + e3 + "}";
  var s4 = a + "^{" + e3 + "} = " + fmt(shownFinal);
  var prompt = "A student simplifies \\(((" + a + "^{" + m + "})^{" + n + "}\\times " + a + "^{" + p + "})\\div " + a + "^{" + q + "}\\) in four steps.<br>Step 1: \\(" + s1 + "\\)<br>Step 2: \\(" + s2 + "\\)<br>Step 3: \\(" + s3 + "\\)<br>Step 4: \\(" + s4 + "\\)<br>In which step does the first error occur? Correct that step and give the correct final value.";
  var fb = {
    1: "Step 1 uses the power of a power law, which multiplies the exponents.",
    2: "Step 2 uses the product law, which adds the exponents.",
    3: "Step 3 uses the quotient law, which subtracts the exponents.",
    4: "Step 4 evaluates the final power."
  };
  function mkOpt(k) { return { t: "Step " + k, fb: (k === err) ? "Correct. " + fb[k] : "That step follows correctly from the step before it. " + fb[k] }; }
  var correctExp = (function () {
    var ce1 = m * n, ce2 = ce1 + p, ce3 = ce2 - q;
    return { e1: ce1, e2: ce2, e3: ce3, v: Math.pow(a, ce3) };
  })();
  return mcq(prompt, mkOpt(err), [1, 2, 3, 4].filter(function (k) { return k !== err; }).map(mkOpt),
    "Check each law in order. The correct chain is \\[ \\begin{aligned} ((" + a + "^{" + m + "})^{" + n + "}\\times " + a + "^{" + p + "})\\div " + a + "^{" + q + "} &= " + a + "^{" + correctExp.e1 + "}\\times " + a + "^{" + p + "}\\div " + a + "^{" + q + "} \\\\ &= " + a + "^{" + correctExp.e3 + "} \\\\ &= " + fmt(correctExp.v) + " \\end{aligned} \\] The first error is in <b>Step " + err + "</b>.",
    { mode: "find-error", a: a, m: m, n: n, p: p, err: err });
}, ["Check the steps in order, one law at a time.", "Start with Step 1 and ask whether the power of a power law was used correctly."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.12 names evaluating a given expression by applying the exponent laws; each deal applies the taught laws in sequence.
// LEVELBASIS: u3-three-laws-evaluate=evaluate an expression by applying the exponent laws in sequence (3.12)
E("u3-three-laws-evaluate", 3, ["3.12"], 2, "gen", function () {
  var mode = pick(["chain", "negbase"]);
  if (mode === "negbase") {
    var b = ri(2, 6), e = pick([2, 3, 4]), f = ri(1, 2);
    var v1 = Math.pow(-b, e), v2 = Math.pow(b, f), val = v1 * v2;
    if (Math.abs(val) > 90000) { f = 1; v2 = b; val = v1 * v2; }
    return numq("Evaluate \\((-" + b + ")^{" + e + "}\\times " + b + "^{" + f + "}\\).", val, 0,
      "Evaluate each power first, watching the brackets for the sign: \\[ \\begin{aligned} (-" + b + ")^{" + e + "}\\times " + b + "^{" + f + "} &= " + fmt(v1) + "\\times " + fmt(v2) + " \\\\ &= " + fmt(val) + " \\end{aligned} \\] So the value is <b>" + fmt(val) + "</b>.",
      { mode: "three-laws-negbase",shape:"three-laws-negbase", b: b, e: e, f: f });
  }
  var tuples = [];
  for (var a = 2; a <= 5; a++) for (var m = 2; m <= 3; m++) for (var n = 2; n <= 3; n++) for (var p = 1; p <= 3; p++) {
    var tot = m * n + p - 1;
    if (Math.pow(a, tot) > 90000) continue;
    tuples.push([a, m, n, p, tot]);
  }
  var t = pick(tuples), a2 = t[0], m2 = t[1], n2 = t[2], p2 = t[3], tot2 = t[4];
  var val2 = Math.pow(a2, tot2);
  return numq("Evaluate \\(((" + a2 + "^{" + m2 + "})^{" + n2 + "}\\times " + a2 + "^{" + p2 + "})\\div " + a2 + "\\).", val2, 0,
    "Apply the laws one at a time: \\[ \\begin{aligned} ((" + a2 + "^{" + m2 + "})^{" + n2 + "}\\times " + a2 + "^{" + p2 + "})\\div " + a2 + " &= " + a2 + "^{" + tot2 + "} \\\\ &= " + fmt(val2) + " \\end{aligned} \\] So the value is <b>" + fmt(val2) + "</b>.",
    { mode: "three-laws-chain",shape:"three-laws-chain", a: a2, m: m2, n: n2, p: p2 });
}, ["Work through the laws in a sensible order, one law at a time.", "Start with the power of a power inside the brackets."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.13 and 3.14 name determining the sum and the difference of two powers; the stem names the first step (simplify the power of a power first) and the rest is evaluation.
// LEVELBASIS: u3-law-then-sum-difference=simplify a power of a power, evaluate, then add or subtract the powers (3.13, 3.14)
E("u3-law-then-sum-difference", 3, ["3.13", "3.14"], 2, "gen", function () {
  var a = ri(2, 6), mn = pick([[2, 2], [2, 3], [3, 2]]), m = mn[0], n = mn[1], p = ri(2, 5);
  var first = Math.pow(a, m * n), second = Math.pow(a, p);
  var isSum = pick([true, false]);
  var word = isSum ? "sum" : "difference";
  var expr, val, stepLine;
  if (isSum) {
    val = first + second;
    expr = "(" + a + "^{" + m + "})^{" + n + "}+" + a + "^{" + p + "}";
    stepLine = expr + " &= " + fmt(first) + "+" + fmt(second) + " \\\\ &= " + fmt(val);
  } else if (first >= second) {
    val = first - second;
    expr = "(" + a + "^{" + m + "})^{" + n + "}-" + a + "^{" + p + "}";
    stepLine = expr + " &= " + fmt(first) + "-" + fmt(second) + " \\\\ &= " + fmt(val);
  } else {
    val = second - first;
    expr = a + "^{" + p + "}-(" + a + "^{" + m + "})^{" + n + "}";
    stepLine = expr + " &= " + fmt(second) + "-" + fmt(first) + " \\\\ &= " + fmt(val);
  }
  return numq("Determine the " + word + " \\(" + expr + "\\). Simplify the power of a power first.", val, 0,
    "Simplify the power of a power, evaluate each part, then combine: \\[ \\begin{aligned} " + stepLine + " \\end{aligned} \\] So the " + word + " is <b>" + fmt(val) + "</b>.",
    { mode: "law-then-" + word, a: a, m: m, n: n, p: p });
}, ["Simplify any power that needs a law before you combine values.", "Start with the power of a power, then evaluate each part."]);

// Combined-laws build, December 8, 2026 (Jason's commission, modelled on
// Example 5 of the Math Makes Sense 9 workbook): two compound groups are
// each simplified with the exponent laws, then combined by addition or
// subtraction. The bank's other evaluate entries simplify a single group
// or combine plain powers; none combined two law-groups, carried a
// zero-exponent group as one term of a combined expression, or nested
// brackets on base -1. Bimodal twin added the same evening (Jason's
// direction): the generator deals the selected-response form with
// distractors built from named common errors, and the shell strips
// it to the numeric form for constructed-response papers.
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
    eTmp = grpForm(F, "powAdd"); if (eTmp) pushExprA(eTmp, kS, opA, "That adds the exponents for a power of a power in the first group. A power of a power multiplies the exponents.");
    eTmp = grpForm(S, "powAdd"); if (eTmp) pushExprA(kF, eTmp, opA, "That adds the exponents for a power of a power in the second group. A power of a power multiplies the exponents.");
    eTmp = grpForm(F, "outerOne"); if (eTmp) pushExprA(eTmp, kS, opA, F.kind === "prod" ? "That applies the outer power to only the first factor of the first group. The outer power applies to every factor inside the brackets." : "That divides the exponents in the first group. Dividing powers subtracts the exponents.");
    eTmp = grpForm(S, "outerOne"); if (eTmp) pushExprA(kF, eTmp, opA, S.kind === "prod" ? "That applies the outer power to only the first factor of the second group. The outer power applies to every factor inside the brackets." : "That divides the exponents in the second group. Dividing powers subtracts the exponents.");
    var prodT = F.kind === "prod" ? F : S, prodIsF = prodT === F;
    eTmp = grpForm(prodT, "innerMult"); if (eTmp) pushExprA(prodIsF ? eTmp : kF, prodIsF ? kS : eTmp, opA, "That merges the two factors of the product group into one base and multiplies the exponents. Keep the two bases separate and apply the outer power to each exponent.");
    var quotT = F.kind === "quot" ? F : S, quotIsF = quotT === F;
    eTmp = grpForm(quotT, "innerMult"); if (eTmp) pushExprA(quotIsF ? eTmp : kF, quotIsF ? kS : eTmp, opA, "That multiplies the exponents in the quotient group. Dividing powers subtracts the exponents.");
    eTmp = grpForm(F, "outerDrop"); if (eTmp) pushExprA(eTmp, kS, opA, "That leaves the outer power off the first group, so that group is not simplified.");
    eTmp = grpForm(S, "outerDrop"); if (eTmp) pushExprA(kF, eTmp, opA, "That leaves the outer power off the second group, so that group is not simplified.");
    pushExprA(kF, kS, isSum ? "-" : "+", isSum ? "That subtracts the two groups. The expression adds them." : "That adds the two groups. The expression subtracts the second group from the first.");
    var paF2 = grpForm(F, "powAdd"), paS2 = grpForm(S, "powAdd");
    if (paF2 && paS2) pushExprA(paF2, paS2, opA, "That adds the exponents for a power of a power in both groups. A power of a power multiplies the exponents.");
    var dsA = [], usedSigA = {}, usedTxtA = {};
    usedSigA[keySigA] = 1; usedTxtA["\\(" + keyExprA + "\\)"] = 1;
    for (var ci = 0; ci < candsA.length && dsA.length < 3; ci++) {
      var cd = candsA[ci], ct = "\\(" + cd.t + "\\)";
      if (usedSigA[cd.sig] || usedTxtA[ct]) continue;
      usedSigA[cd.sig] = 1; usedTxtA[ct] = 1;
      dsA.push({ t: ct, fb: cd.fb });
    }
    return mcq("Which expression is equivalent to \\(" + exprA + "\\)?",
      { t: "\\(" + keyExprA + "\\)", fb: "Correct. Each group simplifies with the exponent laws, and the simplified groups combine with the sign shown." }, dsA,
      "Simplify each bracketed group with the exponent laws: \\[ \\begin{aligned} " + stepsA + " \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyExprA + "\\)</b>.",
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
      { t: g1fin + opB + "0", v: g.v, sig: (g.e * g.p) + "|" + opB + "|ZERO", fb: "That treats the group with the power of 0 as giving 0. A nonzero base to the power 0 equals 1, so that group simplifies to 1." },
      { t: g1fin + opB + d + "^{" + zIn + "}", v: combB(g.v, Math.pow(d, zIn), isSumB), sig: (g.e * g.p) + "|" + opB + "|POW" + zIn, fb: "That drops the power of 0 and keeps the value inside the second group. The whole second group is raised to the power 0, so it simplifies to 1." },
      { t: g.a + "^{" + (g.e + g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, g.e + g.p), 1, isSumB), sig: (g.e + g.p) + "|" + opB + "|ONE", fb: "That adds the exponents for the power of a power in the first group. A power of a power multiplies the exponents." },
      { t: g.a + "^{" + (g.e) + "}" + opB + "1", v: combB(Math.pow(g.a, g.e), 1, isSumB), sig: g.e + "|" + opB + "|ONE", fb: "That leaves the outer power off the first group, so that group is not simplified." },
      { t: g1fin + (isSumB ? "-" : "+") + "1", v: combB(g.v, 1, !isSumB), sig: (g.e * g.p) + "|" + (isSumB ? "-" : "+") + "|ONE", fb: isSumB ? "That subtracts the second group. The expression adds the two groups." : "That adds the second group. The expression subtracts it." }
    ];
    if (g.kind === "quot") candsB.splice(3, 0, { t: g.a + "^{" + (g.x * g.y * g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, g.x * g.y * g.p), 1, isSumB), sig: (g.x * g.y * g.p) + "|" + opB + "|ONE", fb: "That multiplies the exponents when dividing powers in the first group. Dividing powers subtracts the exponents." });
    else if (g.x > g.y) candsB.splice(3, 0, { t: g.a + "^{" + ((g.x - g.y) * g.p) + "}" + opB + "1", v: combB(Math.pow(g.a, (g.x - g.y) * g.p), 1, isSumB), sig: ((g.x - g.y) * g.p) + "|" + opB + "|ONE", fb: "That subtracts the exponents when multiplying powers in the first group. Multiplying powers adds the exponents." });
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
    return mcq("Which expression is equivalent to \\(" + exprB + "\\)?",
      { t: "\\(" + keyExprB + "\\)", fb: "Correct. The first group simplifies with the exponent laws, and the second group is a nonzero value to the power 0, which equals 1." }, dsB,
      "Simplify the first group with the exponent laws. The second group is a nonzero value raised to the power 0, so it equals 1: \\[ \\begin{aligned} " + stepsB + " \\end{aligned} \\] So the equivalent expression is <b>\\(" + keyExprB + "\\)</b>.",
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
    { v: combC(-v1, v2), fb: "That gets the sign of the first group wrong. Check whether its final exponent is odd or even." },
    { v: combC(v1, -v2), fb: "That gets the sign of the second group wrong. Check whether its final exponent is odd or even." },
    { v: combC(-v1, -v2), fb: "That gets the sign of both groups wrong. A power of -1 is -1 only when the final exponent is odd." },
    { v: combC(v1, v2b), fb: kind2 === "quot" ? "That multiplies the inside exponents in the second group instead of subtracting them first. Combine the inside exponents with the quotient law, then apply the outer power." : "That multiplies the inside exponents in the second group instead of adding them first. Combine the inside exponents with the product law, then apply the outer power." },
    { v: combC(v1b, v2), fb: "That adds the exponents for the power of a power in the first group. A power of a power multiplies the exponents, and the sign follows the parity of the result." }
  ];
  [2, 1, 0, -1, -2].forEach(function (fv) { candsC.push({ v: fv, fb: "That is a sign slip with a power of -1. Check each final exponent: odd gives -1, even gives 1." }); });
  var dsC = u3Pick3(valC, candsC);
  return mcq("Evaluate \\(" + exprC + "\\). Simplify each bracketed group with the exponent laws first, then combine.",
    { t: fmt(valC), fb: "Correct. A power of -1 is 1 when the final exponent is even and -1 when it is odd." }, dsC,
    "A power of -1 is 1 when the exponent is even and -1 when the exponent is odd. Here \\((-1)^{" + e1 + "}\\) has an " + (e1 % 2 === 0 ? "even" : "odd") + " exponent, so it equals " + v1 + ", and \\((-1)^{" + e2 + "}\\) has an " + (Math.abs(e2) % 2 === 0 ? "even" : "odd") + " exponent, so it equals " + v2 + ". Simplify each bracketed group with the laws first: \\[ \\begin{aligned} " + stepsC + " \\end{aligned} \\] So the value is <b>" + fmt(valC) + "</b>.",
    { mode: "combined-neg-one", second: kind2, sum: isSumC, m: mC, n: nC, r: rC, s: sC, p: pC });
}, ["Work on one bracketed group at a time.", "Simplify each group with the exponent laws first, then combine the two groups."]);

/* Level retagged 3 to 2, Nov 26, 2026 (Jason's ruling on a dealt
   instance: "this is level 2, at best"): each variant asks the
   student to recognize the taught meaning of a power or of the
   base, a set method applied, not a path the student must find. */
E("u3-explanations-var", 3, ["3.5", "3.8"], 2, "var", varset([
  function () {
    return mcq("Which statement explains the relationship between \\(2^{3}\\) and \\(3^{2}\\)?",
      { t: "\\(2^{3}=2\\times 2\\times 2=8\\) while \\(3^{2}=3\\times 3=9\\)", fb: "Correct. The repeated multiplication is different in each power." },
      [
        { t: "\\(2^{3}=2\\times 3=6\\) while \\(3^{2}=3\\times 2=6\\)", fb: "That multiplies the base by the exponent in each power." },
        { t: "\\(2^{3}=3\\times 3=9\\) while \\(3^{2}=2\\times 2=4\\)", fb: "That repeats the exponent instead of the base." },
        { t: "Both powers equal 8 because the digits are the same", fb: "That keeps one value and ignores the second power." }
      ],
      "Write each power as repeated multiplication: \\[ \\begin{aligned} 2^{3} &= 2\\times 2\\times 2 = 8 \\\\ 3^{2} &= 3\\times 3 = 9 \\end{aligned} \\] So the correct explanation is <b>\\(2^{3}=2\\times 2\\times 2=8\\) while \\(3^{2}=3\\times 3=9\\)</b>.",
      { mode: "explain-interchanged" });
  },
  function () {
    return mcq("Which statement explains the relationship between \\((-3)^{2}\\) and \\(-3^{2}\\)?",
      { t: "In \\((-3)^{2}\\) the base is \\(-3\\), giving 9; in \\(-3^{2}\\) only 3 is squared, giving -9", fb: "Correct. The brackets change what the base is." },
      [
        { t: "Both equal 9 because squaring always makes a value positive in every single case", fb: "That overlooks the negative sign sitting outside the second power." },
        { t: "Both equal -9 because the negative sign always stays with the answer in both powers", fb: "That overlooks the brackets making negative three the base in the first." },
        { t: "In \\((-3)^{2}\\) the answer is -9 and in \\(-3^{2}\\) the answer is 9, swapped around", fb: "That reverses the two results. Check each base carefully." }
      ],
      "In the first power the brackets make \\(-3\\) the base: \\[ \\begin{aligned} (-3)^{2} &= (-3)\\times (-3) = 9 \\\\ -3^{2} &= -(3\\times 3) = -9 \\end{aligned} \\] So the correct statement is <b>In \\((-3)^{2}\\) the base is \\(-3\\), giving 9; in \\(-3^{2}\\) only 3 is squared, giving -9</b>.",
      { mode: "explain-parentheses" });
  },
  function () {
    return mcq("The values \\(5^{3}=125\\), \\(5^{2}=25\\) and \\(5^{1}=5\\) follow a pattern. Which argument correctly gives \\(5^{0}\\)?",
      { t: "Each step divides by 5, so the next value is \\(5\\div 5=1\\)", fb: "Correct. Continuing the division pattern gives one." },
      [
        { t: "Each step subtracts 5, so the next value is \\(5-5=0\\)", fb: "That uses subtraction. The pattern divides by the base each time." },
        { t: "A zero exponent means zero factors, so the value must be 0", fb: "That gives zero, but the division pattern leads to one." },
        { t: "The exponent is zero, so the value stays at the base, which is 5", fb: "That keeps the base. Continue the pattern one more step." }
      ],
      "Follow the pattern downward: \\[ \\begin{aligned} 5^{3} &= 125 \\\\ 5^{2} &= 125\\div 5 = 25 \\\\ 5^{1} &= 25\\div 5 = 5 \\\\ 5^{0} &= 5\\div 5 = 1 \\end{aligned} \\] So the correct argument is <b>Each step divides by 5, so the next value is \\(5\\div 5=1\\)</b>.",
      { mode: "explain-zero-pattern" });
  }
]), ["Read each explanation fully and check its repeated multiplication or pattern.", "Test the first explanation against the actual values of the powers."]);

