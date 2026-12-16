/* Readiness entries carry no CR marks line: they are excluded from every drawn pool (see below), so the paper composer never draws them and they stay out of the bank's constructed-response marks manifest. */
/* Mathematics 7 readiness check, Unit 3 (Fractions, Decimals and
   Percents), pilot build, December 8, 2026. Fresh items written to
   the five critical prerequisite clusters named in the NL
   Mathematics 7 Readiness Tasks teacher elaboration (Department of
   Education, 2025; tasks designed by Marian Small). Her tasks are
   not reproduced; her cluster list is the blueprint, per the
   design scope at ~/workspace/readiness-audit/.

   Every entry here carries readiness metadata (the READY7_U3
   table at the end of this file): the set id, the cluster id, the
   lane (auto or self) and, on auto clusters, the role (simpler or
   target) that feeds the four state verdict scale (Solid, Partly,
   Not yet, Not enough evidence). The shell's poolFor excludes
   readiness entries from every drawn pool (practice, sheets,
   exams and prerequisite checks): a readiness set is a fixed,
   token built set, reached only through its set code, the course
   page readiness entry, or a teacher route. The follow up pools
   are the existing prior knowledge entries tagged in
   READY7_FOLLOW below (metadata only; what those entries ask is
   unchanged). */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-rdy-c3-add
// CONTEXT: u3-rdy-c3-sub
// CONTEXT: u3-rdy-c4-mult
// CONTEXT: u3-rdy-c4-div
// CONTEXT: u3-rdy-c5-save
E("u3-rdy-c1-greatest", 3, ["3.3"], 1, "gen", function () {
  var quads = [
    [{ v: 0.45, l: "0.45" }, { v: 2 / 5, l: u5M(2, 5) }, { v: 1 / 2, l: u5M(1, 2) }, { v: 0.35, l: "0.35" }],
    [{ v: 0.75, l: "0.75" }, { v: 7 / 10, l: u5M(7, 10) }, { v: 4 / 5, l: u5M(4, 5) }, { v: 0.72, l: "0.72" }],
    [{ v: 1.35, l: "1.35" }, { v: 4 / 3, l: u5M(4, 3) }, { v: 7 / 5, l: "1 2/5" }, { v: 1.3, l: "1.3" }],
    [{ v: 0.08, l: "0.08" }, { v: 1 / 12, l: u5M(1, 12) }, { v: 0.8, l: "0.8" }, { v: 3 / 40, l: u5M(3, 40) }]
  ];
  var quad = pick(quads);
  var top = quad[0]; quad.forEach(function (o) { if (o.v > top.v) top = o; });
  var key = { t: top.l, fb: "Correct: " + top.l + " is " + fmt(top.v, 3) + " as a decimal, and that is more than each of the others." };
  var ds = quad.filter(function (o) { return o !== top; }).map(function (o) {
    return { t: o.l, fb: "That number is " + fmt(o.v, 3) + " as a decimal. The greatest number here is " + top.l + ", which is " + fmt(top.v, 3) + "." };
  });
  return mcq("Which of these numbers is the greatest?", key, ds,
    "Change each number to a decimal: " + quad.map(function (o) { return o.l + " = " + fmt(o.v, 3); }).join(", ") + ". The greatest is <b>" + top.l + "</b>.",
    { quad: quad.map(function (o) { return o.v; }), key: top.v });
}, ["Change each number to a decimal, then compare.", "A fraction is a division: divide the numerator by the denominator."]);

E("u3-rdy-c1-order", 3, ["3.3"], 2, "gen", function () {
  var quads = [
    [{ v: 1 / 2, l: u5M(1, 2) }, { v: 0.35, l: "0.35" }, { v: 5 / 4, l: "1 1/4" }, { v: 0.9, l: "0.9" }],
    [{ v: 2 / 3, l: u5M(2, 3) }, { v: 0.6, l: "0.6" }, { v: 3 / 4, l: u5M(3, 4) }, { v: 0.55, l: "0.55" }],
    [{ v: 3 / 2, l: "1 1/2" }, { v: 7 / 5, l: u5M(7, 5) }, { v: 1.35, l: "1.35" }, { v: 7 / 4, l: "1 3/4" }],
    [{ v: 0.24, l: "0.24" }, { v: 1 / 4, l: u5M(1, 4) }, { v: 0.2, l: "0.2" }, { v: 3 / 10, l: u5M(3, 10) }]
  ];
  var quad = pick(quads);
  var sortedQ = quad.slice().sort(function (a, b) { return a.v - b.v; });
  function lab(list) { return list.map(function (o) { return o.l; }).join(", "); }
  var keyStr = lab(sortedQ);
  var candLists = [
    sortedQ.slice().reverse(),
    [sortedQ[1], sortedQ[0], sortedQ[2], sortedQ[3]],
    [sortedQ[0], sortedQ[2], sortedQ[1], sortedQ[3]],
    [sortedQ[0], sortedQ[1], sortedQ[3], sortedQ[2]]
  ];
  var seen = {}; seen[keyStr] = 1; var ds = [];
  candLists.forEach(function (cl) {
    var s = lab(cl);
    if (!seen[s] && ds.length < 3) { seen[s] = 1; ds.push({ t: s, fb: "That order is not right. Change each number to a decimal, then put the decimals in order." }); }
  });
  return mcq("Which list shows these numbers in order from least to greatest? " + lab(quad),
    { t: keyStr, fb: "Correct: as decimals the numbers are " + sortedQ.map(function (o) { return fmt(o.v, 3); }).join(", ") + ", in that order." },
    ds,
    "As decimals: " + quad.map(function (o) { return o.l + " = " + fmt(o.v, 3); }).join(", ") + ". From least to greatest: <b>" + keyStr + "</b>.",
    { quad: quad.map(function (o) { return o.v; }), key: sortedQ.map(function (o) { return o.v; }) });
}, ["Change each number to a decimal first.", "Compare the decimals place by place, starting with the largest place."]);

E("u3-rdy-c2-todec", 3, ["3.11"], 1, "gen", function () {
  var pairs = [[3, 8], [5, 8], [1, 8], [7, 20], [9, 20], [3, 20], [11, 20], [17, 20], [1, 4], [3, 5]];
  var pr = pick(pairs), n = pr[0], d = pr[1], v = n / d;
  var key = fmt(v, 3);
  var third = (n + 1) / d < 1
    ? { t: fmt((n + 1) / d, 3), fb: "That is the next fraction up. Divide " + n + " by " + d + " exactly." }
    : { t: fmt(v + 0.1 < 1 ? v + 0.1 : v - 0.1, 3), fb: "That is a tenth away from the fraction's value. Divide " + n + " by " + d + " exactly." };
  var ds = [
    { t: fmt(v / 10, 3), fb: "That is ten times too small: the decimal point has moved one place too far." },
    { t: "0." + n + d, fb: "That just writes the numerator and the denominator after the point. Divide the numerator by the denominator instead." },
    third
  ];
  return mcq("Write " + u5M(n, d) + " as a decimal.",
    { t: key, fb: "Correct: " + n + " divided by " + d + " is " + key + "." },
    ds,
    "A fraction is a division: \\(" + n + " \\div " + d + " = " + key + "\\). The answer is <b>" + key + "</b>.",
    { n: n, d: d, key: v });
}, ["A fraction bar means divide: numerator divided by denominator.", "Think of the denominator as splitting 1 into equal parts."]);

E("u3-rdy-c2-tofrac", 3, ["3.12"], 2, "gen", function () {
  var ab = pick([15, 25, 35, 45, 55, 65, 75, 85, 95, 20, 40, 60, 80, 30, 70, 90, 12, 18, 24, 36, 48]);
  var key = u5M(ab, 100);
  return mcq("Write 0." + ab + " as a fraction in lowest terms.",
    { t: key, fb: "Correct: 0." + ab + " is " + ab + " hundredths, and " + pk7eqf(ab, 100) + " reduces to " + key + "." },
    [{ t: pk7eqf(ab, 10), fb: "That reads the decimal as tenths. Two decimal places means hundredths: write it over 100." },
     { t: pk7eqf(ab, 1000), fb: "That reads the decimal as thousandths. Two decimal places means hundredths: write it over 100." },
     { t: pk7eqf(u5red(ab, 100)[1], u5red(ab, 100)[0]), fb: "That turns the fraction upside down. The decimal is less than 1, so the fraction must be less than 1 too." }],
    "Two decimal places are hundredths: \\(0." + ab + " = " + FR(ab, 100) + "\\), which reduces to <b>" + key + "</b>.",
    { ab: ab, key: ab / 100 });
}, ["Count the decimal places: two places means hundredths.", "Write the digits over 100, then reduce."]);

E("u3-rdy-c3-add", 3, ["6.5"], 1, "gen", function () {
  var a = ri(225, 975) / 100, b = ri(14, 86) / 10;
  var ans = Math.round((a + b) * 100) / 100;
  return numq("A notebook costs $" + fmtF(a, 2) + " and a pen costs $" + fmtF(b, 2) + ". How much do the two cost together? Give your answer in dollars.",
    ans, 0.01,
    "Line up the decimal points and add: \\(" + fmtF(a, 2) + " + " + fmtF(b, 2) + " = " + fmtF(ans, 2) + "\\). The answer is <b>$" + fmtF(ans, 2) + "</b>.",
    { a: a, b: b, key: ans });
}, ["Line up the decimal points before you add.", "A cost like $4.6 is $4.60: give it two decimal places."]);

E("u3-rdy-c3-sub", 3, ["6.6"], 2, "gen", function () {
  var total = ri(620, 1180) / 100;
  var walked = ri(180, 540) / 100;
  if (walked >= total) walked = Math.round((total - 1.35) * 100) / 100;
  var ans = Math.round((total - walked) * 100) / 100;
  return numq("A trail is " + fmt(total, 2) + " km long. Priya has walked " + fmt(walked, 2) + " km of it. How many kilometres does she have left to walk?",
    ans, 0.01,
    "Subtract: \\(" + fmt(total, 2) + " - " + fmt(walked, 2) + " = " + fmt(ans, 2) + "\\). The answer is <b>" + fmt(ans, 2) + " km</b>.",
    { total: total, walked: walked, key: ans });
}, ["Line up the decimal points before you subtract.", "You may need to regroup across the decimal point."]);

E("u3-rdy-c4-mult", 3, ["6.7"], 1, "gen", function () {
  var base = ri(105, 295) / 100, cnt = ri(3, 9);
  var ans = Math.round(base * cnt * 100) / 100;
  return numq("One bag of apples has a mass of " + fmt(base, 2) + " kg. What is the mass of " + cnt + " bags? Give your answer in kilograms.",
    ans, 0.01,
    "Multiply: \\(" + fmt(base, 2) + " \\times " + cnt + " = " + fmt(ans, 2) + "\\). The answer is <b>" + fmt(ans, 2) + " kg</b>.",
    { base: base, cnt: cnt, key: ans });
}, ["Multiply as with whole numbers, then place the decimal point.", "Estimate first: round the mass of one bag to a whole number, then multiply by the number of bags."]);

E("u3-rdy-c4-div", 3, ["6.8"], 2, "gen", function () {
  var n = pick([3, 4, 5, 6, 8]), q = ri(115, 385) / 100;
  var total = Math.round(q * n * 100) / 100;
  return numq("A ribbon " + fmt(total, 2) + " m long is cut into " + n + " equal pieces. How long is each piece? Give your answer in metres.",
    q, 0.01,
    "Divide: \\(" + fmt(total, 2) + " \\div " + n + " = " + fmt(q, 2) + "\\). Each piece is <b>" + fmt(q, 2) + " m</b>.",
    { n: n, total: total, key: q });
}, ["Divide the total length by the number of pieces.", "Check by multiplying your answer by the number of pieces."]);

E("u3-rdy-c5-find", 3, ["6.11"], 1, "gen", function () {
  var kind = pick(["ten", "quarter", "half"]), pct, base;
  if (kind === "ten") { pct = 10; base = ri(4, 90) * 10; }
  else if (kind === "quarter") { pct = 25; base = ri(5, 100) * 4; }
  else { pct = 50; base = ri(3, 90) * 2; }
  var ans = base * pct / 100;
  return numq("What is " + pct + "% of " + base + "?",
    ans, 0.01,
    pct === 10 ? "10% is a tenth: \\(" + base + " \\div 10 = " + fmt(ans, 2) + "\\). The answer is <b>" + fmt(ans, 2) + "</b>."
      : pct === 25 ? "25% is a quarter: \\(" + base + " \\div 4 = " + fmt(ans, 2) + "\\). The answer is <b>" + fmt(ans, 2) + "</b>."
      : "50% is a half: \\(" + base + " \\div 2 = " + fmt(ans, 2) + "\\). The answer is <b>" + fmt(ans, 2) + "</b>.",
    { pct: pct, base: base, key: ans });
}, ["Turn the percent into a fraction of the number.", "10% is a tenth, 25% is a quarter, 50% is a half."]);

E("u3-rdy-c5-save", 3, ["6.11"], 2, "gen", function () {
  var price = pick([40, 48, 56, 64, 80, 96, 120, 200]);
  var pct = pick([10, 25, 50]);
  var ans = price * pct / 100;
  return numq("A jacket costs $" + price + ". It is on sale for " + pct + "% off. How much money do you save? Give your answer in dollars.",
    ans, 0.01,
    "The saving is " + pct + "% of $" + price + ": \\(" + price + " \\times " + fmt(pct / 100, 2) + " = " + fmt(ans, 2) + "\\). You save <b>$" + fmtF(ans, 2) + "</b>.",
    { price: price, pct: pct, key: ans });
}, ["The saving is the percent of the full price.", "Find the percent of the price first; you do not need the sale price."]);

E("u3-rdy-c5-explain", 3, ["6.11", "3.7"], 2, "gen", function () {
  return textq("Explain why 50% of 30 is more than 10% of 90. In your explanation, work out what each percent is worth.",
    ["50% of 30 is 15 and 10% of 90 is 9, and 15 is more than 9, so half of 30 is worth more than a tenth of 90 even though 90 is the bigger number."],
    "Work out each percent: 50% of 30 is half of 30, which is <b>15</b>. 10% of 90 is a tenth of 90, which is <b>9</b>. Since 15 is more than 9, 50% of 30 is more. Marking points: (1) 50% of 30 worked out as 15; (2) 10% of 90 worked out as 9; (3) the two values compared to answer the question. A percent is a share of its own number, so a big share of a smaller number can beat a small share of a bigger number.",
    { fixed: "50of30vs10of90", key: 15 });
}, ["Work out 50% of 30 first: that is half of 30.", "Then work out 10% of 90: that is a tenth of 90. Compare the two answers."]);

/* Readiness metadata (December 8, 2026): set, cluster, lane and
   role per entry, and the follow up tag per existing prior
   knowledge entry. Metadata only. */
var READY7_U3 = {
  "u3-rdy-c1-greatest": { cluster: "m7-u3-c1", lane: "auto", role: "simpler" },
  "u3-rdy-c1-order": { cluster: "m7-u3-c1", lane: "auto", role: "target" },
  "u3-rdy-c2-todec": { cluster: "m7-u3-c2", lane: "auto", role: "simpler" },
  "u3-rdy-c2-tofrac": { cluster: "m7-u3-c2", lane: "auto", role: "target" },
  "u3-rdy-c3-add": { cluster: "m7-u3-c3", lane: "auto", role: "simpler" },
  "u3-rdy-c3-sub": { cluster: "m7-u3-c3", lane: "auto", role: "target" },
  "u3-rdy-c4-mult": { cluster: "m7-u3-c4", lane: "auto", role: "simpler" },
  "u3-rdy-c4-div": { cluster: "m7-u3-c4", lane: "auto", role: "target" },
  "u3-rdy-c5-find": { cluster: "m7-u3-c5", lane: "auto", role: "simpler" },
  "u3-rdy-c5-save": { cluster: "m7-u3-c5", lane: "auto", role: "target" },
  "u3-rdy-c5-explain": { cluster: "m7-u3-c5", lane: "self", role: "" }
};
BANK.forEach(function (e) {
  var m = READY7_U3[e.id];
  if (m) e.ready = { set: "m7-u3", cluster: m.cluster, lane: m.lane, role: m.role };
});
var READY7_FOLLOW = {
  "u3-pk-fracrep-bar": "m7-u3-c1", "u3-pk-fracrep-circle": "m7-u3-c1",
  "u3-pk-fracrep-set": "m7-u3-c1", "u3-pk-fracrep-pick": "m7-u3-c1",
  "u3-pk-fracrep-line": "m7-u3-c1", "u3-pk-equiv-recognize": "m7-u3-c1",
  "u3-pk-equiv-target": "m7-u3-c1", "u3-pk-equiv-divide": "m7-u3-c1",
  "u3-pk-equiv-not": "m7-u3-c1", "u3-pk-equiv-missing": "m7-u3-c1",
  "u3-pk-dpv-digit-value": "m7-u3-c1", "u3-pk-dpv-expanded": "m7-u3-c1",
  "u3-pk-dpv-round-tenth": "m7-u3-c1", "u3-pk-dpv-round-hundredth": "m7-u3-c1",
  "u3-pk-dpv-place-name": "m7-u3-c1", "u2-pk-order-decimals": "m7-u3-c1",
  "u3-order-mixed": "m7-u3-c1",
  "u3-pk-fad-to-decimal": "m7-u3-c2", "u3-pk-fad-to-fraction": "m7-u3-c2",
  "u3-pk-fad-match": "m7-u3-c2", "u3-pk-fad-line": "m7-u3-c2",
  "u3-add-sub-decimals": "m7-u3-c3", "u3-cr-add-sub": "m7-u3-c3",
  "u3-mult-decimals": "m7-u3-c4", "u3-div-decimals": "m7-u3-c4",
  "u3-cr-mult": "m7-u3-c4", "u3-cr-div": "m7-u3-c4",
  "u4-pk-dec-mult-whole": "m7-u3-c4",
  "u3-pk-pct-grid": "m7-u3-c5", "u3-pk-pct-pick": "m7-u3-c5",
  "u3-pk-pct-fraction": "m7-u3-c5", "u3-pk-pct-decimal": "m7-u3-c5",
  "u3-percent-of": "m7-u3-c5"
};
BANK.forEach(function (e) {
  var f = READY7_FOLLOW[e.id];
  if (f) e.readyFollow = f;
});

/* The set definition the player reads: cluster names in student
   language, and the follow up practice address per cluster (a
   prerequisite check link over the cluster's prior knowledge
   groups, the fluency strand practice link pattern). */
var READY_SET_DEFS = (typeof READY_SET_DEFS !== "undefined" && READY_SET_DEFS) || {};
READY_SET_DEFS["m7-u3"] = {
  course: "math-7", unit: 3,
  title: "Fractions, Decimals and Percents",
  clusters: [
    { id: "m7-u3-c1", name: "Comparing fractions, mixed numbers and decimals", follow: "index.html?course=math-7&unit=3&pkonly=1&grp=fraction-representation,equivalent-fractions,decimal-place-value" },
    { id: "m7-u3-c2", name: "Changing between fractions and decimals", follow: "index.html?course=math-7&unit=3&pkonly=1&grp=fraction-as-decimal" },
    { id: "m7-u3-c3", name: "Adding and subtracting decimals", follow: "index.html?course=math-7&unit=3&pkonly=1&grp=decimal-operations" },
    { id: "m7-u3-c4", name: "Multiplying and dividing decimals", follow: "index.html?course=math-7&unit=3&pkonly=1&grp=decimal-operations" },
    { id: "m7-u3-c5", name: "Understanding percents and finding percents of numbers", follow: "index.html?course=math-7&unit=3&pkonly=1&grp=percent-base" }
  ]
};
