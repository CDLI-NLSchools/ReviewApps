// Physics 2204 Level 3 build group, December 12, 2026: STAGING BANK.
// Approval pipeline (audits/Approval-Pipeline-Design-2026-12-12.md), stage 7.
// These seven entries are candidates for the approval queue. This file is
// NOT listed in courses.js, is NOT assembled into any hosted course, and is
// unreachable from practice, exam composition, Review Rally and the set
// player. Items leave staging only through the pipeline merge step, after
// gate 2 (Duet second opinion on the items as authored) and reviewer
// approval in approval.html (not yet built; staging is the queue for now).
//
// Provenance per item is carried in
// banks/staging/physics-2204-l3-2026-12-12.provenance.json, including the
// Check This Bank style fingerprint of each entry as staged.
//
// Conventions (package-wide, agreed at gate 1, rounds 1 and 2):
// g = 9.81 m/s^2 throughout. Givens and key values at 3 significant figures,
// intermediates at 4 (one guard digit). Keys computed from the printed
// (rounded) givens. No bare-verdict marks: every verdict mark requires its
// deciding evidence. Keys are marking guidance: each solution opens with
// its marking points (the rubric) and then the model working.
// Worked solutions are split into the prompt's parts, (a), (b) and (c)
// as dealt, showing the steps expected of the student part by part
// (reviewer's set-wide ruling, Dec 14, 2026).
// Written (constructed) response throughout, prose textq form, CRMARKS
// registered below for paper use at merge.
//
// CRMARKS: u1-52-l3-rep-verdict=2
// CRMARKS: u1-53-l3-medium-verdict=2
// CRMARKS: u1-53-l2-medium-claim=2
// CRMARKS: u1-52-l3-avg-feasibility=2
// CRMARKS: u2-62-l3-friction-verdict=3
// CRMARKS: u2-61-l3-solution-check=2
// CRMARKS: u2-63-l3-impulse-verdict=3
// CRMARKS: u2-65-l3-momentum-verdict=2

var L3G = 9.81;
function l3keys(main, alts) {
  var ks = [main], v = main.replace(/(\.\d*?)0+( |$)/, "$1$2").replace(/\. /, " ");
  if (v !== main) ks.push(v);
  (alts || []).forEach(function (a) { if (ks.indexOf(a) < 0) ks.push(a); });
  return ks;
}
function l3dir(v) { return v > 0 ? "[E]" : (v < 0 ? "[W]" : ""); }
function l3spd(v) { return F3(Math.abs(v)) + " m/s " + l3dir(v); }

/* ================= K1: u1-52-l3-rep-verdict =================
   Which representation cannot belong? One motion, three complete
   renderings (velocity-time graph, position table, segment-by-segment
   description); exactly one rendering is altered in exactly one feature.
   Gate 1: agreed as sketched in v2 (Duet round 1 changes applied:
   description complete, offsets never altered, PH11.5.1 and PH11.5.2
   co-primary, marks restructured under the no-bare-verdict rule).
   Gate 2 counts owed: altered rendering and feature kind per deal.
   Reviewer round 1 (Dec 12, 2026): NOT approved on presentation. The
   three accounts now sit together in ONE figure, in the order the
   stem names them, each under its own label (Account 1 the graph,
   Account 2 the position table drawn as a table, Account 3 the
   written description); before this, the table ran as prose inside
   the stem and the graph sat alone after the description. */
// LEVELBASIS: u1-52-l3-rep-verdict=judgement on regenerated representations; the deciding feature moves between renderings and feature kinds by deal, so no single-representation routine or named quantity settles it (criteria card judgement and path tests)
E("u1-52-l3-rep-verdict", 1, ["PH11.5.1", "PH11.5.2"], 3, "gen", function () {
  var va, vb, t1, t2, t3, three, tries = 0;
  do {
    va = pick([2.00, 2.50, 3.00, 3.50, 4.00, 4.50, 5.00]);
    var dv = pick([1.00, 1.50, 2.00, 2.50]) * (Math.random() < 0.5 ? 1 : -1);
    vb = sfR(va + dv, 3);
    t1 = pick([2, 3, 4, 5]); t2 = pick([2, 3, 4]);
    three = Math.random() < 0.5; t3 = three ? pick([2, 3, 4]) : 0;
    tries++;
  } while ((vb < 0.500 || (dv < 0 && va - dv > 9)) && tries < 60);
  if (vb < 0.500) { vb = sfR(va + Math.abs(dv), 3); }
  var x0 = pick([0, 5.00, 10.0, 20.0]);
  var x1 = sfR(x0 + va * t1, 4), x2 = sfR(x1 + (va + vb) / 2 * t2, 4), x3 = sfR(x2 + vb * t3, 4);
  var acc = sfR((vb - va) / t2, 4);
  var T = t1 + t2 + t3;
  var alt = pick(["graph-value", "graph-slope", "table-position", "desc-value", "desc-duration"]);
  var descWhich = null;
  if (alt === "graph-slope" && va - (vb - va) <= 0) alt = "graph-value";
  var gvb = vb, altPos = null, dVa = va, dVb = vb, dT2 = t2;
  var falseRendering, featureName, correctVal, correctUnit, falseVal;
  if (alt === "graph-value") {
    var dvv = pick([0.500, 1.00, 1.50, 2.00]) * (Math.random() < 0.5 ? 1 : -1);
    gvb = sfR(vb + dvv, 3); if (gvb <= 0 || gvb === vb) gvb = sfR(vb + Math.abs(dvv), 3);
    falseRendering = "Account 1, the velocity-time graph"; featureName = "the velocity the graph reaches at the end of the second segment";
    correctVal = vb; correctUnit = "m/s"; falseVal = gvb;
  } else if (alt === "graph-slope") {
    gvb = sfR(va - (vb - va), 3);
    falseRendering = "Account 1, the velocity-time graph"; featureName = "the direction of the slope of the graph's second segment (the velocity it reaches)";
    correctVal = vb; correctUnit = "m/s"; falseVal = gvb;
  } else if (alt === "table-position") {
    var which = Math.random() < 0.5 ? 1 : 2;
    var truePos = which === 1 ? x1 : x2;
    var dp = Math.max(2, sfR(0.25 * truePos, 3)) * (Math.random() < 0.5 ? 1 : -1);
    altPos = { idx: which, val: sfR(truePos + dp, 3) };
    if (altPos.val < 0) altPos.val = sfR(truePos + Math.abs(dp), 3);
    falseRendering = "Account 2, the position table"; featureName = "the position recorded at t = " + gF(which === 1 ? t1 : t1 + t2) + " s";
    correctVal = truePos; correctUnit = "m"; falseVal = altPos.val;
  } else if (alt === "desc-value") {
    var dvv2 = pick([0.500, 1.00, 1.50]) * (Math.random() < 0.5 ? 1 : -1);
    if (Math.random() < 0.5) { dVb = sfR(vb + dvv2, 3); if (dVb <= 0) dVb = sfR(vb + Math.abs(dvv2), 3); featureName = "the final velocity stated in the description"; correctVal = vb; falseVal = dVb; descWhich = "vb"; }
    else { dVa = sfR(va + dvv2, 3); if (dVa <= 0) dVa = sfR(va + Math.abs(dvv2), 3); featureName = "the steady velocity stated for the first segment in the description"; correctVal = va; falseVal = dVa; descWhich = "va"; }
    falseRendering = "Account 3, the written description"; correctUnit = "m/s";
  } else {
    dT2 = t2 + pick([1, 2]) * (Math.random() < 0.5 ? 1 : -1); if (dT2 <= 0) dT2 = t2 + 1;
    falseRendering = "Account 3, the written description"; featureName = "the duration stated for the second segment in the description";
    correctVal = t2; correctUnit = "s"; falseVal = dT2;
  }
  var pts = [[0, va], [t1, va], [t1 + t2, gvb]]; if (three) pts.push([T, gvb]);
  var yt = {}; yt[va] = 1; yt[gvb] = 1; yt[vb] = 1;
  var ytv = Object.keys(yt).map(Number).sort(function (a, b) { return a - b; }).map(function (v) { return [v, gF(v)]; });
  function posAt(i) {
    if (altPos && altPos.idx === i) return altPos.val;
    return [x0, x1, x2, x3][i];
  }
  var dirWord = function (v) { return v >= 0 ? "east [E]" : "west [W]"; };
  var desc = "For the first " + gF(t1) + " s the cart travels " + dirWord(va) + " at a steady " + F3(dVa) + " m/s. Over the next " + gF(dT2) + " s it " + (vb > va ? "speeds up" : "slows down") + " steadily from " + F3(dVa) + " m/s to " + F3(dVb) + " m/s, still travelling " + dirWord(vb) + "." + (three ? " It then holds " + F3(dVb) + " m/s for the last " + gF(t3) + " s." : "");
  /* The combined figure: all three accounts in one figure, in the
     order the stem names them, each under its own label. The graph is
     drawn with the same geometry physicsPlotSVG uses; the table is
     drawn as a table; the description is wrapped text. Every renderer
     places the figure immediately after the short stem, so the three
     accounts sit together wherever the item is read. */
  var fig = (function () {
    var W = 560, MX = 14;
    var gx0 = 58, gy0 = 46, gw = 472, gh = 166, gyBase = gy0 + gh;
    var xmaxF = T * 1.08, ymaxF = Math.max(va, vb, gvb) * 1.25;
    function X(x) { return gx0 + gw * x / xmaxF; }
    function Y(y) { return gyBase - gh * y / ymaxF; }
    var o = "";
    o += figText(MX, 20, "Account 1: velocity-time graph", 13, true, "start");
    var xticks = [[0, "0"], [t1, gF(t1)], [t1 + t2, gF(t1 + t2)]].concat(three ? [[T, gF(T)]] : []);
    xticks.forEach(function (tk) { o += '<line x1="' + fmt(X(tk[0]), 1) + '" y1="' + gy0 + '" x2="' + fmt(X(tk[0]), 1) + '" y2="' + gyBase + '" stroke="#b9cdc2" stroke-width="1" stroke-dasharray="3 4"/>'; o += figText(X(tk[0]), gyBase + 13, tk[1], 11, false); });
    ytv.forEach(function (tk) { o += '<line x1="' + gx0 + '" y1="' + fmt(Y(tk[0]), 1) + '" x2="' + (gx0 + gw) + '" y2="' + fmt(Y(tk[0]), 1) + '" stroke="#b9cdc2" stroke-width="1" stroke-dasharray="3 4"/>'; o += figText(gx0 - 6, Y(tk[0]), tk[1], 11, false, "end"); });
    o += _sciArrow(gx0, gyBase, gx0 + gw, gyBase, 1.8) + _sciArrow(gx0, gyBase, gx0, gy0, 1.8);
    o += figText(gx0 + gw / 2, gyBase + 28, "time (s)", 12, true);
    o += '<text x="14" y="' + fmt(gy0 + gh / 2, 1) + '" font-size="12" font-weight="bold" fill="' + FIG_INK + '" stroke="#ffffff" stroke-width="3.5" style="paint-order:stroke" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 14 ' + fmt(gy0 + gh / 2, 1) + ')">velocity (m/s)</text>';
    var path = pts.map(function (p, i) { return (i ? "L" : "M") + fmt(X(p[0]), 1) + " " + fmt(Y(p[1]), 1); }).join(" ");
    o += '<path d="' + path + '" fill="none" stroke="' + FIG_ACC + '" stroke-width="2.4"/>';
    pts.forEach(function (p) { o += '<circle cx="' + fmt(X(p[0]), 1) + '" cy="' + fmt(Y(p[1]), 1) + '" r="3.4" fill="' + FIG_INK + '"/>'; });
    var ty = gyBase + 54;
    o += figText(MX, ty, "Account 2: position table (position measured east from a marker)", 13, true, "start");
    var rows = [[0, posAt(0)], [t1, posAt(1)], [t1 + t2, posAt(2)]]; if (three) rows.push([T, posAt(3)]);
    var cw1 = 130, cw2 = 190, rh = 24, ty0 = ty + 12;
    function cell(cx, cy, cw, txt, bold) { return '<rect x="' + cx + '" y="' + cy + '" width="' + cw + '" height="' + rh + '" fill="none" stroke="#999" stroke-width="1"/>' + figText(cx + 10, cy + rh / 2, txt, 12, !!bold, "start"); }
    o += cell(MX, ty0, cw1, "t (s)", true) + cell(MX + cw1, ty0, cw2, "position (m)", true);
    rows.forEach(function (r, i) { o += cell(MX, ty0 + rh * (i + 1), cw1, gF(r[0]), false) + cell(MX + cw1, ty0 + rh * (i + 1), cw2, F3(r[1]), false); });
    var dy = ty0 + rh * (rows.length + 1) + 20;
    o += figText(MX, dy, "Account 3: written description", 13, true, "start");
    var words = desc.split(" "), dlines = [], cur = "";
    words.forEach(function (w) { var cand = cur ? cur + " " + w : w; if (cand.length > 74 && cur) { dlines.push(cur); cur = w; } else cur = cand; });
    if (cur) dlines.push(cur);
    dlines.forEach(function (ln, i) { o += figText(MX, dy + 20 + i * 17, ln, 12, false, "start"); });
    var H = dy + 20 + dlines.length * 17 + 8;
    return figSVG(W, H, o, "Three accounts of one motion: Account 1, a velocity-time graph; Account 2, a position table; Account 3, a written description", { maxW: 560 });
  })();
  var prompt = "A test cart moves along a straight track, east being the positive direction. Three accounts of one motion are given in the figure, in this order: Account 1, a velocity-time graph; Account 2, a position table; Account 3, a written description. Exactly one of the three accounts cannot describe the same motion as the other two.\n(a) State which account cannot belong, and name the feature that decides it. (1)\n(b) State the value that feature should have, and record it in the answer box with its unit. (1)\nYour reasoning is marked from your written work.";
  var convict;
  if (alt === "table-position") convict = "the graph's areas and the description agree segment by segment, and the table's other differences match them: the displacement in the first segment is " + F3(sfR(va * t1, 4)) + " m and in the second is " + F3(sfR((va + vb) / 2 * t2, 4)) + " m, which fix the position at that time as " + F3(correctVal) + " m, not " + F3(falseVal) + " m";
  else if (alt === "desc-value" && descWhich === "va") convict = "the graph's first segment and the table's first difference both give the first segment's steady velocity: the graph holds " + F3(va) + " m/s level through the first segment, and the table moves from " + F3(x0) + " m to " + F3(x1) + " m in the first " + gF(t1) + " s, a difference of " + F3(sfR(x1 - x0, 4)) + " m over " + gF(t1) + " s, which is " + F3(va) + " m/s, not " + F3(falseVal) + " m/s";
  else if (alt === "desc-duration") convict = "the graph's time axis and the table's times agree: the second segment runs from t = " + gF(t1) + " s to t = " + gF(t1 + t2) + " s, a duration of " + gF(t2) + " s, and the velocity change over it, " + F3(Math.abs(vb - va)) + " m/s at an acceleration of " + F3(Math.abs(acc)) + " m/s^2, takes exactly that long";
  else convict = "the table's differences and the description agree: the second segment's displacement is " + F3(sfR((va + vb) / 2 * t2, 4)) + " m over " + gF(t2) + " s, an average velocity of " + F3(sfR((va + vb) / 2, 4)) + " m/s, which with a steady change from " + F3(va) + " m/s fixes the final velocity at " + F3(vb) + " m/s, not " + F3(falseVal) + " m/s";
  var sol = "Marking points (2). (a) 1 mark for naming the account that cannot belong AND the deciding feature (a bare verdict, or a verdict with a vague reason, earns nothing). (b) 1 mark for the corrected value of that feature, recorded in the answer box, consistent with the two agreeing accounts.\n(a) The account that cannot belong is " + falseRendering + ". The deciding feature is " + featureName + ".\n(b) The value should be " + F3(correctVal) + " " + correctUnit + ": " + convict + ".";
  var keyMain = correctUnit === "s" ? gF(correctVal) + " s" : F3(correctVal) + " " + correctUnit;
  var q = textq(prompt, l3keys(keyMain, [String(correctVal)]), sol, { va: va, vb: vb, t1: t1, t2: t2, t3: t3, three: three, x0: x0, x1: x1, x2: x2, x3: x3, alt: alt, descWhich: descWhich, altPosIdx: altPos ? altPos.idx : 0, altPosVal: altPos ? altPos.val : null, gvb: gvb, dVa: dVa, dVb: dVb, dT2: dT2, correctVal: correctVal, correctUnit: correctUnit, falseVal: falseVal });
  q.figure = fig;
  return q;
});

/* ================= K2: u1-53-l3-medium-verdict =================
   Moving-medium feasibility. The v1 frame-claim sketch was withdrawn at
   gate 1; this is the round 1 lift as amended in round 2: a second dealt
   condition is dealt so the convicting check varies by deal (round trips,
   where the claim is a dealt stated time, the true round-trip time or
   the still-medium time, per the gate 2 fix,
   and a dealt endurance, where a trip possible by ground velocity can
   still fail on time). If the second condition had failed in build, this
   entry would have been tagged Level 2 under Jason's Dec 12 ruling; the
   build carries both conditions (see the verification sweep), so it
   stood at Level 3 until the Dec 14, 2026 reviewer ruling recorded
   below, which split it. Rubric line adopted from Duet round 2: a negative
   or infinite value reported as a trip time earns nothing; "impossible"
   earns the evidence mark only with the ground velocity stated with its
   bracket direction.
   Reviewer round 1 (Dec 12, 2026): NOT approved on stem design. The
   stem lacked a clear question, and its part (a)/(b) scaffolding
   ("Give the deciding evidence:", "State your verdict on the claim,
   drawn from that evidence.") was verbal fluff built for online
   checking rather than a good question stem. The stem now asks
   directly: part (a) asks for the calculation, part (b) asks "Is the
   claim correct?" and the claim itself carries the comparison (a
   stated time, or the endurance limit). Calibration, applied across
   this round: stems ask questions directly, with no verdict
   scaffolding.
   Reviewer round 2 (Dec 14, 2026): the item is SPLIT, on the
   reviewer's ruling as clarified the same day. His ground: on the
   plain one-way deals the work is one subtraction and one division,
   and judging the claim true or false is a binary compare against
   a given value, which does not carry Level 3. So the plain family
   is split out as its own entry at Level 2 (u1-53-l2-medium-claim),
   and this entry keeps the three feasibility families (impossible,
   roundtrip, endurance) at Level 3, where the second dealt
   condition is the work. (An earlier same-day wholesale retag of
   the combined item to Level 2 was superseded by the reviewer's
   clarification that he had intended the split.) The same review
   split the worked solution into (a) and (b) parts showing the
   steps expected of the student, in both entries. The round 2
   review began against a stale served copy of this bank (the
   round 1 file); the full record is in the provenance file. */
// LEVELBASIS: u1-53-l3-medium-verdict=constraint test on PH11.5.3 moving-medium work, feasibility families only (split, reviewer ruling Dec 14, 2026): the sign of the ground velocity decides whether the trip exists at all, and a second dealt condition (round-trip still-water claim, or an endurance limit) varies the convicting check by deal
// LEVELBASIS: u1-53-l2-medium-claim=Level 2 (split from u1-53-l3-medium-verdict, reviewer ruling Dec 14, 2026): the plain one-way claim check as a taught two-step routine, ground velocity then trip time, with the verdict a compare against the stated time
function mediumVerdictGen(fams) {
  var fam = pick(fams);
  var drone = Math.random() < 0.4;
  var vc = drone ? pick([6.00, 8.00, 10.0, 12.0]) : pick([2.50, 3.00, 3.50, 4.00, 5.00]);
  var d = drone ? pick([1000, 1500, 2000, 3000]) : pick([600, 800, 1000, 1200, 1500, 2000]);
  var craft = drone ? "delivery drone" : "ferry", medium = drone ? "wind" : "current", mediumDir = drone ? "a headwind blowing from the west [W] toward the east [E]" : "a river current flowing east [E]";
  var dest = drone ? "a depot due west [W]" : "a dock due west [W], upstream";
  var vm, vg, claimTxt, verdict, recordVal, recordUnit, evA, evB, endurance = null;
  if (fam === "impossible") {
    vm = sfR(vc * pick([1.00, 1.10, 1.25]), 3);
    vg = sfR(vc - vm, 4);
    var claimT = sfR(d / vc, 3);
    claimTxt = "A trip plan states that the " + craft + " will reach its destination in " + F3(claimT) + " s.";
    verdict = "impossible";
    recordVal = null; recordUnit = "";
    evA = "The " + craft + "'s speed relative to the " + (drone ? "air" : "water") + " is " + F3(vc) + " m/s [W], and the " + medium + " carries it at " + F3(vm) + " m/s [E], so its ground velocity is " + F3(vg) + " m/s, that is " + F3(Math.abs(vg)) + " m/s " + (vg < 0 ? "[E], away from the destination" : "(zero: it makes no progress westward)") + ".";
    evB = "With no westward ground velocity there is no trip to time: dividing the distance by a zero or negative ground speed returns a meaningless or negative time, not a trip time. The claim is false: the trip cannot happen, so record impossible.";
  } else if (fam === "roundtrip") {
    vm = sfR(vc * pick([0.300, 0.400, 0.500, 0.600]), 3);
    var tOut = sfR(d / (vc - vm), 4), tBack = sfR(d / (vc + vm), 4), tRT = sfR(tOut + tBack, 3), tStill = sfR(2 * d / vc, 3);
    /* Gate 2 fix (Duet): the claim is a stated time, dealt about half
       each as the still-medium time (false) and the true round-trip
       time (true), so no slogan about currents settles the verdict;
       the computation decides it. */
    var claimStill = Math.random() < 0.5;
    var claimTimeRT = claimStill ? tStill : tRT;
    claimTxt = "A trip plan states that the round trip to " + dest + " and back takes " + F3(claimTimeRT) + " s.";
    verdict = claimStill ? "false" : "true"; recordVal = tRT; recordUnit = "s";
    evA = "Outbound ground speed is " + F3(vc) + " - " + F3(vm) + " = " + F3(sfR(vc - vm, 4)) + " m/s, so the outbound leg takes " + F3(tOut) + " s. The return ground speed is " + F3(vc) + " + " + F3(vm) + " = " + F3(sfR(vc + vm, 4)) + " m/s, so the return takes " + F3(tBack) + " s. The round trip takes " + F3(tRT) + " s.";
    evB = "The plan states " + F3(claimTimeRT) + " s, which is " + (claimStill ? "the still-" + (drone ? "air" : "water") + " time: the slow leg costs more time than the fast leg returns, so the stated time is too short and the claim is false" : "that true round-trip time, so the claim is true") + ".";
  } else if (fam === "endurance") {
    vm = sfR(vc * pick([0.300, 0.400, 0.500, 0.600, 0.700]), 3);
    vg = sfR(vc - vm, 4);
    var tt = d / vg;
    var within = Math.random() < 0.5;
    endurance = sfR(tt * (within ? pick([1.20, 1.35, 1.50]) : pick([0.700, 0.800, 0.900])), 3);
    var tTrue = sfR(tt, 3);
    claimTxt = "The " + craft + "'s " + (drone ? "battery" : "fuel") + " lasts " + F3(endurance) + " s. A trip plan claims the " + craft + " reaches " + dest + " before the " + (drone ? "battery" : "fuel") + " runs out.";
    verdict = within ? "true" : "false"; recordVal = tTrue; recordUnit = "s";
    evA = "The ground velocity is " + F3(vc) + " - " + F3(vm) + " = " + F3(vg) + " m/s [W], so the trip is possible and takes " + F3(sfR(d, 4)) + " / " + F3(vg) + " = " + F3(tTrue) + " s.";
    evB = "That time is " + (within ? "within" : "longer than") + " the endurance of " + F3(endurance) + " s, so the claim is " + verdict + ": the ground-velocity check passes, and the endurance check is the one that decides it.";
  } else {
    vm = sfR(vc * pick([0.300, 0.400, 0.500, 0.600, 0.700, 0.800]), 3);
    vg = sfR(vc - vm, 4);
    var tT = sfR(d / vg, 3);
    var wrongRoute = Math.random() < 0.6;
    var claimTime = wrongRoute ? sfR(d / vc, 3) : tT;
    claimTxt = "A trip plan states that the " + craft + " will take " + F3(claimTime) + " s to reach its destination.";
    verdict = wrongRoute ? "false" : "true"; recordVal = tT; recordUnit = "s";
    evA = "The ground velocity is " + F3(vc) + " - " + F3(vm) + " = " + F3(vg) + " m/s [W], so the trip takes " + F3(sfR(d, 4)) + " / " + F3(vg) + " = " + F3(tT) + " s.";
    evB = "The claim " + (wrongRoute ? "used the still-" + (drone ? "air" : "water") + " speed and is false" : "matches that time and is true") + ".";
  }
  var askA, askB;
  if (fam === "impossible") { askA = "Find the ground velocity, with its bracket direction, or state that it is zero."; askB = "Is the claim correct? If the trip cannot happen, record the word impossible in the answer box; otherwise record the true trip time in seconds."; }
  else if (fam === "roundtrip") { askA = "Find the time for each leg of the round trip, and the total time."; askB = "Is the claim correct? Record the true round-trip time in the answer box, in seconds."; }
  else if (fam === "endurance") { askA = "Find the ground velocity, with its bracket direction, and the time the trip takes."; askB = "Is the claim correct? Record the true trip time in the answer box, in seconds."; }
  else { askA = "Find the ground velocity, with its bracket direction, and the time the trip actually takes."; askB = "Is the claim correct? Record the true trip time in the answer box, in seconds."; }
  var prompt = "A " + craft + " travels toward " + dest + ". Its speed relative to the " + (drone ? "air" : "water") + " is " + F3(vc) + " m/s. There is " + mediumDir + " at " + F3(vm) + " m/s. The distance to travel west is " + gR(d) + " m. " + claimTxt + "\n(a) " + askA + " (1)\n(b) " + askB + " (1)\nYour reasoning is marked from your written work.";
  var sol = "Marking points (2). (a) 1 mark for the working the part asks for: the ground velocity with its bracket direction (or stated plainly as zero where it is zero) and the time, leg times, or comparison it leads to; a negative or infinite value reported as a trip time earns nothing, and an answer of impossible earns the mark only with the ground velocity stated with its direction or stated as zero. (b) 1 mark for the correct answer to whether the claim is correct, following from that working; a verdict with no working earns nothing.\n(a) " + evA + "\n(b) " + evB;
  var keys = fam === "impossible" ? ["impossible", "the trip is impossible", "it cannot get there"] : l3keys(F3(recordVal) + " s", [String(recordVal), F3(recordVal)]);
  var q = textq(prompt, keys, sol, { fam: fam, vc: vc, vm: vm, d: d, vg: (fam === "oneway" || fam === "endurance") ? vg : null, verdict: verdict, recordVal: recordVal, endurance: endurance, claimStill: fam === "roundtrip" ? claimStill : null });
  return q;
}
E("u1-53-l3-medium-verdict", 1, ["PH11.5.3"], 3, "gen", function () { return mediumVerdictGen(["impossible", "roundtrip", "endurance"]); });
E("u1-53-l2-medium-claim", 1, ["PH11.5.3"], 2, "gen", function () { return mediumVerdictGen(["oneway"]); });

/* ================= K3: u1-52-l3-avg-feasibility =================
   Average-speed feasibility with mixed stage structures (gate 1 round 2
   change, Duet's, accepted): equal distance, equal time, and unequal
   distance structures are dealt in one entry, so which constraint
   applies (the 2v1 boundary, the time budget, or only the cap) is itself
   the judgement. The cap is a printed given on every deal, and decisive
   cap deals are dealt close to the cap.
   Reviewer round 1 (Dec 12, 2026): NOT approved; the reviewer asked
   how a mover could ever achieve an average above its stated top
   speed. Investigation (60,000 deals) found the fault class and its
   root: the gate 2 fitV2 re-derivation changed V AFTER the stem
   string was built, so on about a fifth of deals the key and solution
   judged a different target average than the stem stated, and cap
   was never guarded against V, so cap and impossible deals could
   print a target average above the printed top speed (up to two
   thirds of unequal impossible deals). No achievable deal ever keyed
   a target above the top speed. Fix: the stem is now built LAST,
   from the final V, v2 and cap; the target average is guarded below
   the printed top speed on every deal; an impossible target at or
   above the context's realistic top speed is rebuilt as a cap case.
   The sweep asserts both the printed-target match and V < cap. */
// LEVELBASIS: u1-52-l3-avg-feasibility=constraint test under PH11.5.2: solving for the required second-stage speed is a taught routine that returns a number in every case including the impossible one; the item is judging that number's existence and achievability across mixed stage structures
E("u1-52-l3-avg-feasibility", 1, ["PH11.5.2"], 3, "gen", function () {
  var structure = pick(["eqdist", "eqtime", "unequal"]);
  var ctx = pick(["A delivery rider", "A cyclist on a training ride", "A kayaker on a lake course"]);
  var kayak = ctx.indexOf("kayaker") >= 0, cyclist = ctx.indexOf("cyclist") >= 0;
  var veh = kayak ? "kayaker" : "rider";
  var verb = kayak ? "paddles" : "rides";
  /* Gate 2 realism fix (Duet): v1 is dealt per context (a kayaker's
     first stage is 1.5 to 3 m/s, not 12), and each context has a
     realistic top speed, capMax, which bounds every printed top speed
     and every achievable required speed below. */
  var v1 = kayak ? pick([1.50, 2.00, 2.50, 3.00]) : (cyclist ? pick([5.00, 6.00, 7.00, 8.00, 9.00]) : pick([5.00, 6.00, 7.00, 8.00]));
  var capMax = kayak ? 5.00 : (cyclist ? 15.0 : 14.0);
  var kase = pick(["achievable", "achievable", "cap", "cap", "impossible"]);
  if (structure === "eqtime" && kase === "impossible") kase = "cap";
  var V, cap, v2 = null, extra = {};
  var stem;
  if (structure === "eqdist") {
    var L = pick([1000, 1500, 2000, 2500, 3000]);
    if (kase === "impossible") { V = sfR(v1 * pick([2.00, 2.10, 2.25]), 3); }
    /* Gate 2: equal-distance targets held to at most 1.5 v1, so the
       required second stage is at most 3 v1. */
    else { V = sfR(v1 * pick([1.20, 1.35, 1.50]), 3); v2 = sfR(V * v1 / (2 * v1 - V), 3); }
    extra = { L: L };
  } else if (structure === "eqtime") {
    var T = pick([200, 300, 400, 500, 600]);
    V = sfR(v1 * pick([1.20, 1.40, 1.60, 1.80]), 3); v2 = sfR(2 * V - v1, 3);
    extra = { T: T };
  } else {
    var D = pick([4000, 5000, 6000, 8000]), d1 = pick([2000, 2500, 3000]);
    if (d1 >= D) d1 = D / 2;
    var t1 = d1 / v1, budget;
    if (kase === "impossible") { V = sfR(D / (t1 * pick([0.850, 0.920])), 3); budget = D / V; }
    else {
      /* Feasibility guard: the whole trip's time budget D/V must exceed
         the first stage's time with room to spare, or no finite second
         stage exists and the deal would silently be the impossible case.
         Intermediates stay unrounded (guard digits); only printed
         values and the stored key are rounded. */
      var vtry = 0;
      do { V = sfR(v1 * pick([1.15, 1.25, 1.35, 1.45]), 3); budget = D / V; vtry++; } while (budget < t1 * 1.18 && vtry < 60);
      if (budget < t1 * 1.18) { V = sfR(D / (t1 * 1.30), 3); budget = D / V; }
      v2 = sfR((D - d1) / (budget - t1), 3);
    }
    extra = { D: D, d1: d1, t1: sfR(t1, 4), budget: sfR(budget, 4) };
  }
  if (kase !== "impossible") {
    /* Gate 2 realism: an achievable required speed must sit below the
       context's realistic top speed with room for the printed cap
       above it, and a cap case's required speed is kept within 1.6
       times that top speed. Where the dealt v2 breaks either bound,
       the target average V is re-derived from a fitted v2 for the
       dealt structure. */
    var fitV2 = function (v2t) {
      if (structure === "eqdist") { V = sfR(2 * v1 * v2t / (v1 + v2t), 3); v2 = sfR(V * v1 / (2 * v1 - V), 3); }
      else if (structure === "eqtime") { V = sfR((v1 + v2t) / 2, 3); v2 = sfR(2 * V - v1, 3); }
      else { var tt1 = extra.d1 / v1, bb = tt1 + (extra.D - extra.d1) / v2t; V = sfR(extra.D / bb, 3); var bb2 = extra.D / V; v2 = sfR((extra.D - extra.d1) / (bb2 - tt1), 3); extra.budget = sfR(bb2, 4); }
    };
    if (kase === "achievable" && v2 > capMax * 0.85) fitV2(sfR(capMax * rf(0.55, 0.85), 3));
    if (kase === "cap" && v2 > capMax * 1.60) fitV2(sfR(capMax * rf(1.15, 1.50), 3));
    if (kase === "cap") cap = sfR(Math.min(v2 * pick([0.780, 0.820, 0.860, 0.900]), capMax), 3);
    else cap = sfR(Math.min(v2 * pick([1.12, 1.28, 1.48, 1.72]), capMax), 3);
    if (Math.abs(v2 - cap) / cap < 0.06) cap = sfR(Math.min(v2 * (kase === "cap" ? 0.850 : 1.20), capMax), 3);
  } else cap = sfR(Math.min(v1 * pick([2.50, 3.00, 3.50]), capMax), 3);
  /* Round 1 guards, then the stem is built LAST, from the final
     values (see the header note): every adjustment to V, v2 and cap
     happens above this line, so the printed target is the judged
     target by construction, and the target average sits below the
     printed top speed on every deal. refitV2 is the gate 2 fit
     derivation, available here for deals converted below. */
  function refitV2(v2t) {
    if (structure === "eqdist") { V = sfR(2 * v1 * v2t / (v1 + v2t), 3); v2 = sfR(V * v1 / (2 * v1 - V), 3); }
    else if (structure === "eqtime") { V = sfR((v1 + v2t) / 2, 3); v2 = sfR(2 * V - v1, 3); }
    else { var tt1 = extra.d1 / v1, bb = tt1 + (extra.D - extra.d1) / v2t; V = sfR(extra.D / bb, 3); var bb2 = extra.D / V; v2 = sfR((extra.D - extra.d1) / (bb2 - tt1), 3); extra.budget = sfR(bb2, 4); }
  }
  if (kase === "impossible" && V >= capMax * 0.92) {
    /* An impossible target at or above the context's realistic top
       speed can never carry a printed top speed above the target, so
       the deal is rebuilt as a cap case with a lower target: the
       required stage speed above the top speed becomes the deciding
       boundary instead of the 2v1 or time-budget boundary. */
    if (structure === "eqdist") { V = sfR(v1 * pick([1.20, 1.35, 1.50]), 3); v2 = sfR(V * v1 / (2 * v1 - V), 3); }
    else { var bt2, vv = 0; do { V = sfR(v1 * pick([1.15, 1.25, 1.35, 1.45]), 3); bt2 = extra.D / V; vv++; } while (bt2 < extra.t1 * 1.18 && vv < 60); if (bt2 < extra.t1 * 1.18) { V = sfR(extra.D / (extra.t1 * 1.30), 3); bt2 = extra.D / V; } v2 = sfR((extra.D - extra.d1) / (bt2 - extra.t1), 3); extra.budget = sfR(bt2, 4); }
    kase = "cap";
    if (v2 > capMax * 1.60) refitV2(sfR(capMax * rf(1.15, 1.50), 3));
    cap = sfR(Math.min(v2 * pick([0.780, 0.820, 0.860, 0.900]), capMax), 3);
  }
  if (cap <= V) {
    if (kase === "cap") {
      if (V >= capMax) {
        /* Refit with a required stage speed ABOVE the realistic top
           speed (the cap case's own shape), bounded so the
           re-derived target still lands below capMax; a sub-capMax
           refit would leave v2 barely above V, a knife-edge deal. */
        var v2t = structure === "eqtime" ? sfR(Math.min(capMax * rf(1.15, 1.45), 1.90 * capMax - v1 - 0.20), 3) : sfR(capMax * rf(1.15, 1.50), 3);
        if (v2t <= capMax * 1.05) v2t = sfR(capMax * 0.80, 3);
        refitV2(v2t);
        if (V >= capMax * 0.95) refitV2(sfR(capMax * 0.80, 3));
      }
      /* Where the required speed sits barely above the target, no
         printed top speed can be both above the target and clearly
         below the required speed; widen the gap by refitting first. */
      if (v2 < V * 1.07) refitV2(sfR(V * rf(1.30, 1.50), 3));
      cap = sfR(Math.min(V + (v2 - V) * rf(0.25, 0.45), v2 / 1.06, capMax), 3);
      if (cap <= V) cap = sfR((V + Math.min(v2, capMax)) / 2, 3);
    } else if (kase === "impossible") {
      cap = sfR(Math.min(V * rf(1.10, 1.30), capMax), 3);
    } else {
      cap = sfR(Math.min(Math.max(v2 * 1.05, V * rf(1.05, 1.20)), capMax), 3);
    }
  }
  if (structure === "eqdist") stem = ctx + " covers the first half of a " + gR(2 * extra.L) + " m course at " + F3(v1) + " m/s and wants to average " + F3(V) + " m/s over the whole course. The two halves are equal in distance.";
  else if (structure === "eqtime") stem = ctx + " " + verb + " for " + gR(extra.T) + " s at " + F3(v1) + " m/s and then " + verb + " for another " + gR(extra.T) + " s, wanting to average " + F3(V) + " m/s over the whole " + (kayak ? "course" : "ride") + ". The two stages are equal in time.";
  else stem = ctx + " covers the first " + gR(extra.d1) + " m of a " + gR(extra.D) + " m course at " + F3(v1) + " m/s and wants to average " + F3(V) + " m/s over the whole course.";
  stem += " The " + veh + "'s top speed is " + F3(cap) + " m/s.";
  var prompt = stem + "\n(a) Find the speed the second stage requires, or show that no second-stage speed can achieve the target average. (1)\n(b) State whether that speed is achievable for this " + veh + ", using the printed top speed." + (kase === "impossible" ? " If no speed can achieve the target, record the word impossible in the answer box; otherwise record the required speed in m/s." : " Record the required second-stage speed in the answer box, in m/s.") + " (1)\nYour reasoning is marked from your written work.";
  var evA, evB;
  if (structure === "eqdist") evA = "With equal stage distances, the average speed is set by the total distance over the total time. Averaging " + F3(V) + " m/s with the first stage already at " + F3(v1) + " m/s requires the second stage to run at V x v1 / (2v1 - V). ";
  else if (structure === "eqtime") evA = "With equal stage times, the average speed is the plain mean of the two stage speeds, so the second stage must run at 2V - v1 = 2 x " + F3(V) + " - " + F3(v1) + " = " + F3(v2) + " m/s. There is no impossibility boundary in this structure; only the top speed can decide it. ";
  else evA = "The first stage takes " + gR(extra.d1) + " / " + F3(v1) + " = " + F3(extra.t1) + " s. Averaging " + F3(V) + " m/s over " + gR(extra.D) + " m allows a total time of " + F3(extra.budget) + " s, so the time left for the second stage is " + F3(sfR(extra.budget - extra.t1, 4)) + " s. ";
  if (kase === "impossible") {
    evA += structure === "eqdist"
      ? "But twice the first-stage speed is only " + F3(sfR(2 * v1, 3)) + " m/s, and the target " + F3(V) + " m/s is at or above that boundary: as the second-stage speed grows without limit the average approaches " + F3(sfR(2 * v1, 3)) + " m/s but never reaches the target. No second-stage speed achieves it."
      : "The first stage alone has already used " + F3(extra.t1) + " s, more than the whole trip's time budget of " + F3(extra.budget) + " s. No second-stage speed can recover time already spent, so the target average cannot be achieved.";
    evB = "The printed top speed is " + F3(cap) + " m/s, but no second-stage speed achieves the target in the first place, so the target average is not achievable for this " + veh + ".";
  } else {
    if (structure !== "eqtime") evA += "The required second-stage speed is " + F3(v2) + " m/s. ";
    evB = "That is " + (kase === "cap" ? "above" : "within") + " the printed top speed of " + F3(cap) + " m/s, so the target average is " + (kase === "cap" ? "not achievable for this " + veh : "achievable") + ".";
  }
  var sol = "Marking points (2). (a) 1 mark for the required second-stage speed, or for the demonstration that none exists (the 2v1 boundary for equal distances, or the time-budget comparison for unequal distances, shown with numbers). (b) 1 mark for the achievability verdict drawn from the comparison with the printed top speed. A bare required speed with no achievability judgement earns the first mark only.\n(a) " + evA + "\n(b) " + evB;
  var keys = kase === "impossible" ? ["impossible", "no speed can achieve it", "it cannot be achieved"] : l3keys(F3(v2) + " m/s", [String(v2), F3(v2)]);
  var q = textq(prompt, keys, sol, Object.assign({ structure: structure, kase: kase, v1: v1, V: V, cap: cap, v2: v2, capMax: capMax, ctx: ctx }, extra));
  return q;
});

/* ================= D1: u2-62-l3-friction-verdict =================
   The flagship: a dealt claim about a crate's motion across the static
   and kinetic friction regimes. Gate 1 agreed with changes (v2); round 2
   build notes adopted: the sliding-against-the-push family prints both
   coefficients, states the push is constant and keeps acting after the
   crate stops, and asks about the moment after the stop, with the
   deciding value being the push against the maximum static friction at
   the stop. Angled deals: at least half are dealt inside the band where
   the correct threshold and the N = mg threshold give opposite regimes
   (gate 2 reports the share). Keys computed from the printed givens;
   threshold deals are kept clear of the margin where rounding could
   flip the regime.
   Reviewer round 2 (Dec 14, 2026): the parts are reordered so the
   calculation comes first, then the motion, and the verdict last, and
   the rubric no longer awards a bare verdict: a verdict with no
   deciding value earns nothing. Before this, part (a) asked for the
   verdict and the marking points let a verdict with no deciding value
   keep the verdict mark, against this set's own no-bare-verdict rule. */
// LEVELBASIS: u2-62-l3-friction-verdict=constraint and judgement tests on PH11.6.2: the static friction maximum is a feasibility condition deciding whether a motion exists to analyse, the regime flips by deal, and the claim's wrong route is dealt, so a memorised pattern yields the claim's own wrong answer on false deals
E("u2-62-l3-friction-verdict", 2, ["PH11.6.2", "PH11.6.1"], 3, "gen", function () {
  var fam = pick(["rest-horiz", "rest-horiz", "angled-pull", "angled-pull", "angled-push", "sliding-same", "sliding-against"]);
  var m = pick([8.00, 10.0, 12.0, 15.0, 20.0, 25.0, 30.0]);
  var mus = pick([0.400, 0.450, 0.500, 0.550, 0.600]);
  var muk = sfR(mus * pick([0.750, 0.800, 0.850]), 3);
  /* The weight is carried unrounded through the deal (guard digits);
     rounding it to 4 figures first would shift the normal force by a
     visible amount at larger masses. Only printed values are rounded. */
  var mg = m * L3G;
  var theta = pick([20, 25, 30, 35, 40]);
  var rad = theta * Math.PI / 180, cth = Math.cos(rad), sth = Math.sin(rad);
  var F, N, Fx, fsmax, fk, regime, claimTxt, claimTrue, route = "", correctA, evidence, motionTxt, fig = null;
  function dealNear(target, spread) { return sfR(target * rf(1 - spread, 1 + spread), 3); }
  if (fam === "rest-horiz") {
    N = mg; fsmax = sfR(mus * N, 4); fk = sfR(muk * N, 4);
    var moves = Math.random() < 0.5;
    F = moves ? dealNear(fsmax * 1.35, 0.15) : dealNear(fsmax * 0.720, 0.15);
    Fx = F;
    if (Math.abs(Fx - fsmax) / fsmax < 0.06) { F = sfR(fsmax * (moves ? 1.30 : 0.750), 3); Fx = F; }
    regime = Fx > fsmax ? "moves" : "stays";
    correctA = regime === "moves" ? sfR((Fx - fk) / m, 3) : 0;
    var mkClaim = Math.random();
    if (regime === "stays" && mkClaim < 0.45) { claimTxt = "the crate does not move"; claimTrue = true; }
    else if (regime === "stays") { var cw = sfR(Fx / m, 3); claimTxt = "the crate accelerates at " + F3(cw) + " m/s^2 in the direction of the push"; claimTrue = false; route = "the claim divided the push by the mass, ignoring friction entirely"; }
    else if (mkClaim < 0.45) { claimTxt = "the crate accelerates at " + F3(correctA) + " m/s^2 in the direction of the push"; claimTrue = true; }
    else { var cw2 = pick([sfR(Fx / m, 3), sfR((Fx - fsmax) / m, 3)]); claimTxt = "the crate accelerates at " + F3(cw2) + " m/s^2 in the direction of the push"; claimTrue = false; route = cw2 === sfR(Fx / m, 3) ? "the claim ignored friction" : "the claim used the static coefficient for a crate that is sliding, where the kinetic coefficient governs"; }
    evidence = "The normal force is the full weight, " + F3(mg) + " N, so the maximum static friction is " + F3(mus) + " x " + F3(mg) + " = " + F3(fsmax) + " N. The push is " + F3(Fx) + " N, which is " + (regime === "moves" ? "greater" : "less") + " than that maximum.";
    motionTxt = regime === "moves" ? "Once sliding, kinetic friction is " + F3(fk) + " N, the net force is " + F3(sfR(Fx - fk, 4)) + " N, and the crate accelerates at " + F3(correctA) + " m/s^2 in the direction of the push." : "Static friction matches the push and the crate stays at rest; its acceleration is 0 m/s^2.";
  } else if (fam === "angled-pull" || fam === "angled-push") {
    var pull = fam === "angled-pull";
    var inBand = Math.random() < 0.6;
    var Nmg = mg;
    var trial = 0, okBand = false;
    do {
      F = pick([40, 50, 60, 70, 80, 90, 100, 110, 120, 140, 160]);
      Fx = sfR(F * cth, 4);
      N = pull ? sfR(mg - F * sth, 4) : sfR(mg + F * sth, 4);
      fsmax = sfR(mus * N, 4);
      var fsMg = sfR(mus * Nmg, 4);
      okBand = pull ? (Fx > fsmax && Fx < fsMg) : (Fx < fsmax && Fx > fsMg);
      trial++;
    } while (((inBand && !okBand) || (!inBand && okBand && Math.random() < 0.5)) && trial < 80);
    if (pull && F * sth > 0.6 * mg) { F = sfR(0.5 * mg / sth, 3); Fx = sfR(F * cth, 4); N = sfR(mg - F * sth, 4); fsmax = sfR(mus * N, 4); }
    fk = sfR(muk * N, 4);
    /* Margin guard, looped: scaling F once can land back inside the
       margin because N moves with F, so scale toward a target ratio
       (Fx at 1.30x or 0.75x the threshold) until the dealt deal sits
       at least 8 percent clear of the threshold. */
    var guard = 0;
    while (Math.abs(Fx - fsmax) / fsmax < 0.08 && guard < 6) {
      var target = (Fx > fsmax ? 1.30 : 0.750) * fsmax;
      F = sfR(F * target / Fx, 3); Fx = sfR(F * cth, 4);
      N = pull ? sfR(mg - F * sth, 4) : sfR(mg + F * sth, 4);
      fsmax = sfR(mus * N, 4); fk = sfR(muk * N, 4); guard++;
    }
    if (pull && F * sth > 0.6 * mg) { F = sfR(0.5 * mg / sth, 3); Fx = sfR(F * cth, 4); N = sfR(mg - F * sth, 4); fsmax = sfR(mus * N, 4); fk = sfR(muk * N, 4); }
    regime = Fx > fsmax ? "moves" : "stays";
    correctA = regime === "moves" ? sfR((Fx - fk) / m, 3) : 0;
    var mk2 = Math.random();
    if (mk2 < 0.40) { claimTxt = regime === "moves" ? "the crate accelerates at " + F3(correctA) + " m/s^2 along the surface in the direction of the pull's horizontal component" : "the crate does not move"; claimTrue = true; }
    else {
      /* Gate 2 fixes (Duet), faults 2 and 3: a false claim is now
         GENERATED by a named wrong route, and a candidate is used
         only when that route's own outcome differs from the truth.
         The old branch could key a true claim ("the crate does not
         move" on a stays deal) as not correct, and its route text
         blamed the N = mg route on deals that route cannot produce
         (angled pushes that move, pushes that stay). The route text
         below states both normal forces and both thresholds, so it
         is right for pull and push in either regime. */
      var fsMg = sfR(mus * Nmg, 4), fkMg = sfR(muk * Nmg, 4);
      var cands = [];
      var mgMoves = Fx > fsMg, aMg = mgMoves ? sfR((Fx - fkMg) / m, 3) : 0;
      if (mgMoves !== (regime === "moves") || (mgMoves && Math.abs(aMg - correctA) > 0.02)) {
        cands.push({ txt: mgMoves ? "the crate accelerates at " + F3(aMg) + " m/s^2 along the surface" : "the crate does not move",
          route: "the claim took the normal force as the full weight " + F3(Nmg) + " N, giving a static maximum of " + F3(fsMg) + " N; the " + (pull ? "pull's upward component reduces" : "push's downward component increases") + " the normal force to " + F3(N) + " N, so the true static maximum is " + F3(fsmax) + " N" });
      }
      if (regime === "stays") {
        var aKin = sfR((Fx - fk) / m, 3);
        if (aKin > 0.02) cands.push({ txt: "the crate accelerates at " + F3(aKin) + " m/s^2 along the surface",
          route: "the claim skipped the static check and went straight to kinetic friction; a crate at rest must first be judged against the maximum static friction, " + F3(fsmax) + " N, which the horizontal component, " + F3(Fx) + " N, does not reach" });
      }
      cands.push({ txt: "the crate accelerates at " + F3(sfR(Fx / m, 3)) + " m/s^2 along the surface",
        route: "the claim divided the horizontal component by the mass, ignoring friction entirely" });
      var cc = pick(cands); claimTxt = cc.txt; claimTrue = false; route = cc.route;
    }
    evidence = "The " + (pull ? "pull" : "push") + " at " + theta + " degrees has horizontal component " + F3(F) + " x cos " + theta + " = " + F3(Fx) + " N and vertical component " + F3(F) + " x sin " + theta + " = " + F3(sfR(F * sth, 4)) + " N. The normal force is therefore " + F3(mg) + " " + (pull ? "-" : "+") + " " + F3(sfR(F * sth, 4)) + " = " + F3(N) + " N, not the full weight, and the maximum static friction is " + F3(mus) + " x " + F3(N) + " = " + F3(fsmax) + " N. The horizontal component, " + F3(Fx) + " N, is " + (regime === "moves" ? "greater" : "less") + " than that maximum.";
    motionTxt = regime === "moves" ? "Once sliding, kinetic friction is " + F3(muk) + " x " + F3(N) + " = " + F3(fk) + " N, the net horizontal force is " + F3(sfR(Fx - fk, 4)) + " N, and the crate accelerates at " + F3(correctA) + " m/s^2 along the surface." : "Static friction matches the horizontal component and the crate stays at rest; its acceleration is 0 m/s^2.";
    fig = p22AngScene(pull ? "pull" : "push", theta, pull ? "pull" : "push", null);
  } else if (fam === "sliding-same") {
    N = mg; fk = sfR(muk * N, 4); fsmax = sfR(mus * N, 4);
    /* Gate 2 fix (Duet): the "equal" case is dropped. The push was
       dealt as kinetic friction rounded to 3 figures, so the stored
       acceleration was a small nonzero value while the solution said
       "keeps a steady speed": the item contradicted itself at printed
       precision on nearly every such deal. */
    var rel = pick(["less", "greater"]);
    F = sfR(fk * (rel === "less" ? pick([0.500, 0.650, 0.800]) : pick([1.25, 1.50, 1.80])), 3);
    Fx = F;
    correctA = sfR((Fx - fk) / m, 3);
    regime = rel;
    var outc = rel === "less" ? "slows down" : "speeds up";
    var mk3 = Math.random();
    if (mk3 < 0.45) { claimTxt = "the crate " + outc; claimTrue = true; }
    else { var other = rel === "less" ? "greater" : "less"; claimTxt = "the crate " + (other === "less" ? "slows down" : "speeds up"); claimTrue = false; route = "the claim compared the push with the wrong friction value or ignored friction; what decides the outcome is the push against the kinetic friction, since the crate is already sliding"; }
    evidence = "The crate is already sliding, so kinetic friction applies: " + F3(muk) + " x " + F3(N) + " = " + F3(fk) + " N, opposing the motion. The push is " + F3(Fx) + " N in the direction of motion, so the net force is " + F3(sfR(Fx - fk, 4)) + " N.";
    motionTxt = "The crate " + outc + ", with acceleration " + F3(correctA) + " m/s^2 (negative meaning opposite to the motion).";
  } else {
    /* sliding-against: crate sliding east, constant push west */
    N = mg; fk = sfR(muk * N, 4); fsmax = sfR(mus * N, 4);
    var back = Math.random() < 0.5;
    F = back ? sfR(fsmax * pick([1.20, 1.35, 1.50]), 3) : sfR(fsmax * pick([0.550, 0.700, 0.850]), 3);
    Fx = F;
    regime = back ? "moves-back" : "stays-stopped";
    correctA = back ? sfR((F - fk) / m, 3) : 0;
    var mk4 = Math.random();
    if (mk4 < 0.45) { claimTxt = back ? "once it stops, the crate starts moving back toward the west" : "once it stops, the crate stays stopped"; claimTrue = true; }
    else { claimTxt = back ? "once it stops, the crate stays stopped" : "once it stops, the crate starts moving back toward the west"; claimTrue = false; route = "the claim judged the restart by the kinetic friction or by the slowing phase; what decides the restart is the push against the maximum static friction at the stop"; }
    evidence = "While the crate slides east, kinetic friction (" + F3(muk) + " x " + F3(N) + " = " + F3(fk) + " N) and the push (" + F3(F) + " N west) both act west, so it slows and stops. At the stop, the deciding comparison is the push against the maximum static friction: " + F3(mus) + " x " + F3(N) + " = " + F3(fsmax) + " N. The push, " + F3(F) + " N, is " + (back ? "greater" : "less") + " than that maximum.";
    motionTxt = back ? "The crate starts moving back toward the west, accelerating at " + F3(correctA) + " m/s^2 once moving (net force " + F3(sfR(F - fk, 4)) + " N west over " + F3(m) + " kg)." : "Static friction holds it and the crate stays stopped; its acceleration after the stop is 0 m/s^2.";
  }
  var stem;
  if (fam === "rest-horiz") stem = "A crate of mass " + F3(m) + " kg rests on a horizontal surface. The coefficients of friction between the crate and the surface are " + F3(mus) + " (static) and " + F3(muk) + " (kinetic). A horizontal push of " + F3(F) + " N is applied. A student claims that " + claimTxt + ".";
  else if (fam === "angled-pull") stem = "A crate of mass " + F3(m) + " kg rests on a horizontal surface. The coefficients of friction are " + F3(mus) + " (static) and " + F3(muk) + " (kinetic). A pull of " + F3(F) + " N is applied at " + theta + " degrees above the horizontal, as in the figure (force names only; no values are shown on the arrows). A student claims that " + claimTxt + ".";
  else if (fam === "angled-push") stem = "A crate of mass " + F3(m) + " kg rests on a horizontal surface. The coefficients of friction are " + F3(mus) + " (static) and " + F3(muk) + " (kinetic). A push of " + F3(F) + " N is applied at " + theta + " degrees below the horizontal, as in the figure (force names only; no values are shown on the arrows). A student claims that " + claimTxt + ".";
  else if (fam === "sliding-same") stem = "A crate of mass " + F3(m) + " kg is already sliding east across a horizontal surface. The coefficients of friction are " + F3(mus) + " (static) and " + F3(muk) + " (kinetic). A push of " + F3(F) + " N acts east, in the direction of the motion. A student claims that " + claimTxt + ".";
  else stem = "A crate of mass " + F3(m) + " kg is sliding east across a horizontal surface. The coefficients of friction are " + F3(mus) + " (static) and " + F3(muk) + " (kinetic). A constant push of " + F3(F) + " N acts west, against the motion, and keeps acting after the crate stops. A student claims that " + claimTxt + ".";
  var ask;
  if (fam === "sliding-against") ask = "\n(a) At the moment the crate stops, calculate the maximum static friction and compare it with the push. (1)\n(b) State the crate's acceleration after it stops, and record it in the answer box in m/s^2 (0 if it stays stopped). Take the direction of the push (west) as positive. (1)\n(c) State whether the claim is correct. (1)\nYour reasoning is marked from your written work.";
  else ask = "\n(a) Calculate the friction values for this crate, working out the normal force for this geometry: the maximum static friction, and the net force if the crate slides. (1)\n(b) State the crate's correct motion, and record its acceleration in the answer box in m/s^2 (0 if it does not move). (1)\n(c) State whether the claim is correct. (1)\nYour reasoning is marked from your written work.";
  var sol = "Marking points (3). (a) 1 mark for the deciding evidence (the maximum static friction, or the net force, correctly computed for the dealt geometry, including the normal force where the angle changes it). (b) 1 mark for the correct motion statement (at rest, or the acceleration's value and direction, or for the sliding-against deals the stay or move-back outcome with its reason). (c) 1 mark for the verdict on the claim, drawn from that evidence; a verdict with no deciding value earns nothing.\n(a) " + evidence + "\n(b) " + motionTxt + "\n(c) The claim is " + (claimTrue ? "correct" : "not correct") + "." + (claimTrue ? "" : " Where the claim went wrong: " + route + ".");
  var keyMain = correctA === 0 ? "0 m/s^2" : F3(correctA) + " m/s^2";
  var q = textq(stem + ask, l3keys(keyMain, correctA === 0 ? ["0"] : [String(correctA), F3(correctA)]), sol, { fam: fam, m: m, mus: mus, muk: muk, F: F, theta: (fam === "angled-pull" || fam === "angled-push") ? theta : 0, N: N, fsmax: fsmax, fk: fk, Fx: Fx, regime: regime, claimTrue: claimTrue, correctA: correctA, inBand: (fam === "angled-pull" || fam === "angled-push") ? ((fam === "angled-pull") ? (Fx > fsmax && Fx < sfR(mus * mg, 4)) : (Fx < fsmax && Fx > sfR(mus * mg, 4))) : null });
  if (fig) q.figure = fig;
  return q;
});

/* ================= D2: u2-61-l3-solution-check =================
   Find the step that breaks it. A short worked solution to a dealt
   problem; exactly one step is flawed on every deal. (As first built,
   about one deal in four was fully correct and the task was the
   confirming check, gate 1 change 1 with Duet's round 2 rubric line.
   Reviewer round 1, Dec 12, 2026, overturned that feature: with no
   error to find, the student never gets to demonstrate the skill.
   The confirming-check rubric line stays in the code as a fallback
   only; no correct deal is dealt.)
   Flaw families (at least eight across the scenarios): normal force as
   the full weight under an angled pull or push (the guide's named
   misconception, one family among several, and the angled-pull scenario
   is held to about one family in five per the gate 1 small-share
   agreement Duet accepted in round 2), sine-cosine exchange, apparent
   weight sign reversed, both masses treated as hanging, tension taken
   as the hanging weight, static coefficient used for a sliding crate.
   All steps after the flaw are arithmetically consistent with it. */
// LEVELBASIS: u2-61-l3-solution-check=judgement and path tests on PH11.6.2: correction of reasoning where the flaw's scenario, type and position are all dealt, so no routine locates it; every deal carries exactly one flaw (reviewer round 1 removed the correct-solution deals, because a deal with no error gives the student no skill to demonstrate)
E("u2-61-l3-solution-check", 2, ["PH11.6.2", "PH11.6.1"], 3, "gen", function () {
  var scenario = pick(["S1", "S1", "S2", "S2", "S2", "S3", "S3", "S3", "S4", "S4"]);
  var correctDeal = false; /* reviewer round 1: every deal plants a flaw */
  var lines = [], flaw = "none", flawLine = 0, correctAns, flawedAns, unit, problem, params = {}, flawWhy = "", flawStepTxt = "", correctStepTxt = "";
  if (scenario === "S1" || scenario === "S4") {
    var pull = scenario === "S1";
    var m = pick([10.0, 12.0, 15.0, 20.0]), F = pick([50, 60, 70, 80, 90, 100, 120]);
    var th = pick(pull ? [25, 30, 35] : [20, 30, 40]), rad = th * Math.PI / 180;
    var muk2 = pick([0.250, 0.300, 0.350, 0.400]), mus2 = sfR(muk2 * 1.4, 3);
    var Fx = sfR(F * Math.cos(rad), 4), Fy = sfR(F * Math.sin(rad), 4), mg2 = m * L3G;
    var N = pull ? sfR(mg2 - Fy, 4) : sfR(mg2 + Fy, 4);
    var fk2 = sfR(muk2 * N, 4), a = sfR((Fx - fk2) / m, 3);
    var tries2 = 0;
    while (a <= 0.200 && tries2 < 40) { F = sfR(F * 1.2, 3); Fx = sfR(F * Math.cos(rad), 4); Fy = sfR(F * Math.sin(rad), 4); N = pull ? sfR(mg2 - Fy, 4) : sfR(mg2 + Fy, 4); fk2 = sfR(muk2 * N, 4); a = sfR((Fx - fk2) / m, 3); tries2++; }
    problem = "A crate of mass " + F3(m) + " kg is sliding east on a horizontal surface. A " + (pull ? "pull" : "push") + " of " + F3(F) + " N acts at " + th + " degrees " + (pull ? "above" : "below") + " the horizontal, toward the east. The coefficient of kinetic friction is " + F3(muk2) + (pull ? "" : " and the coefficient of static friction is " + F3(mus2)) + ". Find the crate's acceleration.";
    var flawKind = correctDeal ? "none" : (pull ? pick(["normal-mg", "sincos"]) : pick(["normal-mg", "regime-static"]));
    var uFx = Fx, uN = N, uFk = fk2, uA = a;
    if (flawKind === "normal-mg") { uN = mg2; uFk = sfR(muk2 * uN, 4); uA = sfR((Fx - uFk) / m, 3); flaw = "normal-mg"; flawLine = 2; }
    if (flawKind === "sincos") { uFx = sfR(F * Math.sin(rad), 4); var uFy = sfR(F * Math.cos(rad), 4); uN = pull ? sfR(mg2 - uFy, 4) : sfR(mg2 + uFy, 4); uFk = sfR(muk2 * uN, 4); uA = sfR((uFx - uFk) / m, 3); flaw = "sincos"; flawLine = 1; }
    if (flawKind === "regime-static") { uFk = sfR(mus2 * N, 4); uA = sfR((Fx - uFk) / m, 3); flaw = "regime-static"; flawLine = 3; }
    var l1Fx = flawKind === "sincos" ? sfR(F * Math.sin(rad), 4) : Fx, l1Fy = flawKind === "sincos" ? sfR(F * Math.cos(rad), 4) : Fy;
    lines = [
      "The horizontal component of the " + (pull ? "pull" : "push") + " is " + F3(F) + " x " + (flawKind === "sincos" ? "sin" : "cos") + " " + th + " = " + iF(l1Fx) + " N, and the vertical component is " + F3(F) + " x " + (flawKind === "sincos" ? "cos" : "sin") + " " + th + " = " + iF(l1Fy) + " N.",
      /* Gate 2 fix (Duet): on the normal-mg flaw, step 2 must SHOW the
         misconception (the normal force set equal to the weight), not
         an arithmetic slip that keeps the vertical component and then
         writes the weight as the result. */
      flawKind === "normal-mg" ? "The normal force equals the weight, N = mg = " + iF(mg2) + " N." : "The normal force is N = " + F3(mg2) + " " + (pull ? "-" : "+") + " " + iF(flawKind === "sincos" ? l1Fy : Fy) + " = " + iF(uN) + " N.",
      "Kinetic friction is f = " + (flawKind === "regime-static" ? F3(mus2) : F3(muk2)) + " x " + iF(uN) + " = " + iF(uFk) + " N.",
      "The net force is " + iF(flawKind === "sincos" ? l1Fx : Fx) + " - " + iF(uFk) + " = " + iF(sfR((flawKind === "sincos" ? l1Fx : Fx) - uFk, 4)) + " N, so the acceleration is " + iF(sfR((flawKind === "sincos" ? l1Fx : Fx) - uFk, 4)) + " / " + F3(m) + " = " + F3(uA) + " m/s^2."
    ];
    correctAns = a; flawedAns = uA; unit = "m/s^2";
    params = { m: m, F: F, th: th, muk: muk2, mus: mus2, Fx: Fx, Fy: Fy, N: N, fk: fk2 };
    if (flaw === "normal-mg") { flawStepTxt = "step 2, where the normal force is taken as the full weight"; correctStepTxt = "the " + (pull ? "pull's upward" : "push's downward") + " vertical component " + (pull ? "reduces" : "increases") + " the normal force, so N = " + iF(N) + " N, not " + iF(mg2) + " N"; flawWhy = "the normal force is not the full weight when the applied force has a vertical component"; }
    if (flaw === "sincos") { flawStepTxt = "step 1, where the components are resolved"; correctStepTxt = "the horizontal component takes the cosine and the vertical component the sine: " + iF(Fx) + " N horizontal and " + iF(Fy) + " N vertical"; flawWhy = "sine and cosine are exchanged, so every later step is built on the wrong components"; }
    if (flaw === "regime-static") { flawStepTxt = "step 3, where friction is calculated with the static coefficient"; correctStepTxt = "the crate is already sliding, so the kinetic coefficient governs: f = " + iF(fk2) + " N"; flawWhy = "the static coefficient applies only up to the point of slipping, not to an object already sliding"; }
  } else if (scenario === "S2") {
    var m2v = pick([50.0, 60.0, 70.0, 80.0]), ae = pick([1.20, 1.80, 2.40, 3.00]), up = Math.random() < 0.5;
    var W = m2v * L3G, Fn = sfR(m2v * ae, 4);
    var R = up ? sfR(W + Fn, 3) : sfR(W - Fn, 3);
    problem = "A person of mass " + F3(m2v) + " kg stands on a scale in an elevator that is accelerating " + (up ? "upward" : "downward") + " at " + F3(ae) + " m/s^2. Find the scale reading (the normal force on the person).";
    var flawKind2 = correctDeal ? "none" : "sign-reversed";
    var uR = flawKind2 === "sign-reversed" ? (up ? sfR(W - Fn, 3) : sfR(W + Fn, 3)) : R;
    lines = [
      "The person's weight is mg = " + F3(m2v) + " x " + F3(L3G) + " = " + iF(W) + " N.",
      "The net force on the person is ma = " + F3(m2v) + " x " + F3(ae) + " = " + iF(Fn) + " N, directed " + (up ? "upward" : "downward") + ".",
      "The scale's push R must satisfy R - mg = " + (flawKind2 === "sign-reversed" ? (up ? "-" : "+") : (up ? "+" : "-")) + iF(Fn) + ", so R = " + iF(W) + " " + (flawKind2 === "sign-reversed" ? (up ? "-" : "+") : (up ? "+" : "-")) + " " + iF(Fn) + " = " + iF(uR) + " N.",
      "The scale reads " + F3(uR) + " N."
    ];
    correctAns = R; flawedAns = uR; unit = "N";
    params = { m: m2v, ae: ae, up: up, W: W, Fn: Fn };
    if (flawKind2 === "sign-reversed") { flaw = "sign-reversed"; flawLine = 3; flawStepTxt = "step 3, where the net force is given the wrong sign"; correctStepTxt = "accelerating " + (up ? "upward" : "downward") + " needs a net force " + (up ? "upward, so the scale must push harder than the weight: R = mg + ma = " : "downward, so the scale pushes less than the weight: R = mg - ma = ") + iF(R) + " N"; flawWhy = "the sign of the acceleration in the normal-force equation is reversed"; }
  } else {
    var m1 = pick([2.00, 3.00, 4.00, 5.00, 6.00]), m2 = pick([1.00, 2.00, 3.00, 4.00]);
    /* Gate 2 fix (Duet): the acceleration is carried at 4 figures
       (guard digit) into the tension; rounding it to 3 figures first
       put the key one unit out in the last figure on about a quarter
       of these deals. Step 3 still prints it at 3 figures. */
    var W2 = sfR(m2 * L3G, 4), a3 = sfR(W2 / (m1 + m2), 4), T = sfR(m1 * a3, 3);
    problem = "A block of mass " + F3(m1) + " kg on a frictionless horizontal surface is connected by a light string over a pulley at the table's edge to a hanging mass of " + F3(m2) + " kg. Find the tension in the string.";
    var flawKind3 = correctDeal ? "none" : pick(["both-hang", "tension-weight"]);
    if (flawKind3 === "both-hang" && Math.abs(m1 - m2) < 0.001) flawKind3 = "tension-weight";
    var uA3 = a3, uT = T;
    if (flawKind3 === "both-hang") { uA3 = sfR(W2 / Math.abs(m1 - m2), 3); uT = sfR(m1 * uA3, 3); flaw = "both-hang"; flawLine = 2; }
    if (flawKind3 === "tension-weight") { uT = sfR(W2, 3); flaw = "tension-weight"; flawLine = 4; }
    lines = [
      "The driving force is the hanging mass's weight, " + F3(m2) + " x " + F3(L3G) + " = " + iF(W2) + " N.",
      flawKind3 === "both-hang" ? "The total mass being accelerated is the difference of the masses, " + F3(Math.max(m1, m2)) + " - " + F3(Math.min(m1, m2)) + " = " + iF(Math.abs(m1 - m2)) + " kg." : "Both masses move together, so the total mass being accelerated is " + F3(m1) + " + " + F3(m2) + " = " + iF(sfR(m1 + m2, 4)) + " kg.",
      "The acceleration is a = " + iF(W2) + " / " + iF(flawKind3 === "both-hang" ? Math.abs(m1 - m2) : sfR(m1 + m2, 4)) + " = " + F3(uA3) + " m/s^2.",
      "The tension is T = " + F3(m1) + " x " + F3(uA3) + " = " + F3(uT) + " N."
    ];
    if (flawKind3 === "tension-weight") lines[3] = "The tension is the hanging mass's weight, T = " + F3(uT) + " N.";
    correctAns = T; flawedAns = uT; unit = "N";
    params = { m1: m1, m2: m2, W2: W2, a: a3 };
    if (flaw === "both-hang") { flawStepTxt = "step 2, where the total mass is taken as the difference of the masses"; correctStepTxt = "only the hanging mass hangs; the table mass is accelerated horizontally, but both masses speed up together, so the total mass is " + iF(sfR(m1 + m2, 4)) + " kg"; flawWhy = "the difference of masses belongs to a both-masses-hanging (Atwood) arrangement, not this one"; }
    if (flaw === "tension-weight") { flawStepTxt = "step 4, where the tension is set equal to the hanging mass's weight"; correctStepTxt = "the hanging mass is accelerating, so the tension is less than its weight: T = m1 a = " + iF(T) + " N"; flawWhy = "tension equals the hanging weight only if the hanging mass is not accelerating"; }
  }
  var prompt = problem + "\nA student writes:\n" + lines.map(function (L, i) { return (i + 1) + ". " + L; }).join("\n") + "\n(a) State whether the student's solution is correct. If one step is wrong, identify the step and explain why it is wrong in this situation. If the solution is correct, name the check that confirms it. (1)\n(b) Give the correct final result, and record it in the answer box with its unit. (1)\nYour reasoning is marked from your written work.";
  var tolLine = (scenario === "S1" || scenario === "S4") ? " A result within one unit of the last printed figure of the exact value earns the result mark." : "";
  var sol;
  if (flaw === "none") sol = "Marking points (2). (a) 1 mark for the confirming check (an independent solution reaching the same result, or a named check aimed at the step most at risk, such as a free-body sum, units, or a limiting case; a bare 'no error' earns nothing). (b) 1 mark for the correct final result." + tolLine + "\n(a) The solution is correct: every step follows, and an independent solution reaches the same result.\n(b) The correct final result is " + F3(correctAns) + " " + unit + ".";
  else sol = "Marking points (2). (a) 1 mark for the diagnosis (the flawed step named AND the situation-specific reason; naming a step without the reason, or a generic reason, earns nothing; an independent solution that names the step where the given working departs from it, with the physics reason, also earns this mark). (b) 1 mark for the corrected final result." + tolLine + "\n(a) The flaw is in " + flawStepTxt + ": " + flawWhy + ". Correctly, " + correctStepTxt + ".\n(b) The given working reaches " + F3(flawedAns) + " " + unit + "; the correct final result is " + F3(correctAns) + " " + unit + ".";
  var q = textq(prompt, l3keys(F3(correctAns) + " " + unit, [String(correctAns), F3(correctAns)]), sol, Object.assign({ scenario: scenario, flaw: flaw, flawLine: flawLine, correctAns: correctAns, flawedAns: flawedAns, unit: unit }, params));
  return q;
});

/* ================= D3: u2-63-l3-impulse-verdict =================
   Stopping-distance lift as amended in gate 1 round 2 (all three Duet
   changes applied): the stem states uniform deceleration; partial stops
   use a horizontal braking zone or arrester bed with an exit speed, not
   a cushion; and a second family deals F_max and asks whether the
   available length is enough, so which quantity is dealt and which
   limit decides varies by deal. The key never uses energy language; the
   rubric accepts the collapsed route F = m(vi^2 - vf^2)/(2d) where a
   student derives it from Unit 1 kinematics. Margins are kept larger
   than the rounding of the 3-figure givens.
   Reviewer round 1 (Dec 12, 2026): NOT approved; the item did not ask
   enough, and 1 mark each for the calculation and the claim felt
   stingy. A third part now inverts the limit: on full-stop and
   partial-stop deals the student finds the greatest entry speed at
   which the average net force would just reach the limit; on
   minimum-length deals, the greatest mass the available length could
   handle at the limit force. Marks are 3, one per genuine step:
   assembled evidence, verdict, inverted limit. The answer box now
   records the inverted limit value. */
// LEVELBASIS: u2-63-l3-impulse-verdict=path test on PH11.6.3: no single taught routine is the item; the stopping time must be assembled from the distance and the speeds (Unit 1) before the impulse gives the average net force (Unit 2), the verdict is a judgement against a dealt limit, and the limit must then be inverted (the threshold entry speed, or the greatest mass the available length can handle at the same limit)
E("u2-63-l3-impulse-verdict", 2, ["PH11.6.3"], 3, "gen", function () {
  var fam = pick(["full-stop", "full-stop", "partial-stop", "min-length"]);
  var truck = Math.random() < 0.35;
  var m = truck ? pick([8000, 10000, 12000, 15000]) : pick([800, 1000, 1200, 1400, 1600]);
  var vi = truck ? pick([20.0, 25.0, 30.0]) : pick([10.0, 12.0, 15.0, 18.0, 20.0, 25.0]);
  var vf = 0, F, t, d, Fmax, verdict, evidence, stem, recordVal, recordUnit, L = null, dmin = null, limitVal = null, limitEv = "";
  function pickD(Ftarget) { var dd = m * (vi * vi - vf * vf) / (2 * Ftarget); return sfR(dd, 3); }
  if (fam === "full-stop") {
    /* Gate 2 realism fix (Duet): the compression is dealt first, at
       0.8 to 3.0 m (real crash cushions compress a metre or two), and
       the force follows from it. Dealing the force first produced
       compressions up to 56 m. Long stops belong to the braking-zone
       family below, which already exists. */
    d = pick([0.800, 1.20, 1.60, 2.00, 2.50, 3.00]); t = sfR(2 * d / vi, 4); F = sfR(m * vi / t, 3);
    var safe = Math.random() < 0.5;
    Fmax = sfR(F * (safe ? pick([1.15, 1.30, 1.50]) : pick([0.700, 0.800, 0.880])), 3);
    if (Math.abs(F - Fmax) / Fmax < 0.08) Fmax = sfR(F * (safe ? 1.25 : 0.800), 3);
    verdict = F <= Fmax ? "true (the cushion is safe for this event)" : "false (the cushion is not safe for this event)";
    stem = "A " + (truck ? "truck" : "car") + " of mass " + gR(m) + " kg travelling at " + F3(vi) + " m/s is stopped by a crash cushion that compresses by " + F3(d) + " m while bringing it to rest. Assume the " + (truck ? "truck" : "car") + " slows uniformly while in contact with the cushion. A safety claim states that the cushion is safe for this event because the average net force on the " + (truck ? "truck" : "car") + " stays below " + F3(Fmax) + " N.";
    evidence = "The stopping time is not given; under uniform slowing it comes from the distance and the speeds: t = 2d / (vi + vf) = 2 x " + F3(d) + " / " + F3(vi) + " = " + F3(t) + " s. The impulse is the change in momentum, " + gR(m) + " x " + F3(vi) + " = " + F3(sfR(m * vi, 4)) + " kg m/s, so the average net force is " + F3(sfR(m * vi, 4)) + " / " + F3(t) + " = " + F3(F) + " N. That is " + (F <= Fmax ? "below" : "above") + " the limit of " + F3(Fmax) + " N.";
    limitVal = sfR(Math.sqrt(2 * d * Fmax / m), 3);
    limitEv = " At the limit force over the same compression, the greatest entry speed is sqrt(2 x " + F3(d) + " x " + F3(Fmax) + " / " + gR(m) + ") = " + F3(limitVal) + " m/s.";
    recordVal = F; recordUnit = "N";
  } else if (fam === "partial-stop") {
    vf = sfR(vi * pick([0.300, 0.400, 0.500]), 3);
    var Ft2 = pick([3.00e4, 5.00e4, 7.00e4, 9.00e4]) * (truck ? 6 : 1);
    d = pickD(Ft2); t = sfR(2 * d / (vi + vf), 4); F = sfR(m * (vi - vf) / t, 3);
    var safe2 = Math.random() < 0.5;
    Fmax = sfR(F * (safe2 ? pick([1.15, 1.30, 1.50]) : pick([0.700, 0.800, 0.880])), 3);
    if (Math.abs(F - Fmax) / Fmax < 0.08) Fmax = sfR(F * (safe2 ? 1.25 : 0.800), 3);
    verdict = F <= Fmax ? "true (the zone keeps the average net force within the limit)" : "false (the zone does not keep the average net force within the limit)";
    stem = "A " + (truck ? "truck" : "car") + " of mass " + gR(m) + " kg enters a horizontal braking zone (an arrester bed) of length " + F3(d) + " m at " + F3(vi) + " m/s and leaves it still moving at " + F3(vf) + " m/s. Assume the " + (truck ? "truck" : "car") + " slows uniformly through the zone. A safety claim states that the zone is adequate because the average net force on the " + (truck ? "truck" : "car") + " stays below " + F3(Fmax) + " N.";
    evidence = "The time in the zone is not given; under uniform slowing it comes from the length and the speeds: t = 2d / (vi + vf) = 2 x " + F3(d) + " / (" + F3(vi) + " + " + F3(vf) + ") = " + F3(t) + " s. The change in momentum is " + gR(m) + " x (" + F3(vi) + " - " + F3(vf) + ") = " + F3(sfR(m * (vi - vf), 4)) + " kg m/s, so the average net force is " + F3(sfR(m * (vi - vf), 4)) + " / " + F3(t) + " = " + F3(F) + " N. That is " + (F <= Fmax ? "below" : "above") + " the limit of " + F3(Fmax) + " N.";
    limitVal = sfR(Math.sqrt(vf * vf + 2 * d * Fmax / m), 3);
    limitEv = " At the limit force over the same zone, the greatest entry speed is sqrt(" + F3(vf * vf) + " + 2 x " + F3(d) + " x " + F3(Fmax) + " / " + gR(m) + ") = " + F3(limitVal) + " m/s, still leaving at " + F3(vf) + " m/s.";
    recordVal = F; recordUnit = "N";
  } else {
    vf = Math.random() < 0.4 ? sfR(vi * pick([0.300, 0.400]), 3) : 0;
    Fmax = pick([3.00e4, 5.00e4, 7.00e4, 1.00e5]) * (truck ? 6 : 1);
    dmin = sfR(m * (vi * vi - vf * vf) / (2 * Fmax), 3);
    var enough = Math.random() < 0.5;
    L = sfR(dmin * (enough ? pick([1.15, 1.30, 1.50]) : pick([0.700, 0.820, 0.900])), 3);
    if (Math.abs(L - dmin) / dmin < 0.08) L = sfR(dmin * (enough ? 1.25 : 0.800), 3);
    verdict = dmin <= L ? "true (the available length is enough)" : "false (the available length is not enough)";
    stem = "A " + (truck ? "truck" : "car") + " of mass " + gR(m) + " kg enters a horizontal braking zone at " + F3(vi) + " m/s" + (vf > 0 ? " and must leave it at no more than " + F3(vf) + " m/s" : " and must be brought to rest") + ". The zone is " + F3(L) + " m long. Assume the " + (truck ? "truck" : "car") + " slows uniformly through the zone. The average net force on the " + (truck ? "truck" : "car") + " must not exceed " + F3(Fmax) + " N. A safety claim states that the available length is enough.";
    evidence = "Work from the limit: with the average net force at its limit, the impulse relation with the stopping time assembled from the distance and the speeds gives the shortest length that can do the job: d = m(vi^2 - vf^2) / (2 F) using the speeds and the limit force = " + gR(m) + " x (" + F3(vi * vi) + " - " + F3(vf * vf) + ") / (2 x " + F3(Fmax) + ") = " + F3(dmin) + " m. The available length is " + F3(L) + " m, which is " + (dmin <= L ? "at least" : "less than") + " the minimum required.";
    limitVal = sfR(2 * Fmax * L / (vi * vi - vf * vf), 3);
    limitEv = " The greatest mass the available " + F3(L) + " m could slow as required at the limit force is 2 x " + F3(Fmax) + " x " + F3(L) + " / (" + F3(vi * vi) + " - " + F3(vf * vf) + ") = " + F3(limitVal) + " kg.";
    recordVal = dmin; recordUnit = "m";
  }
  recordVal = limitVal; recordUnit = fam === "min-length" ? "kg" : "m/s";
  var prompt = stem + (fam === "min-length"
    ? "\n(a) Calculate the minimum length the limit force requires. (1)\n(b) Is the claim correct, that the available length is enough? (1)\n(c) Calculate the greatest mass that the available length could slow as required without the average net force exceeding the limit. Record that mass in the answer box, in kg. (1)\nYour reasoning is marked from your written work."
    : "\n(a) Calculate the stopping time from the distance and the speeds, and use it to find the average net force on the " + (truck ? "truck" : "car") + ". (1)\n(b) Is the safety claim correct? (1)\n(c) Calculate the greatest entry speed at which the average net force would just reach the limit of " + F3(Fmax) + " N, for the same mass and the same stopping distance" + (fam === "partial-stop" ? ", still leaving at the same exit speed" : "") + ". Record that speed in the answer box, in m/s. (1)\nYour reasoning is marked from your written work.");
  var sol = "Marking points (3). (a) 1 mark for the assembled evidence (the stopping time found from the distance and the speeds under the stated uniform slowing, and the average net force from it; or, on minimum-length deals, the minimum length found from the mass, the speeds and the limit force; the same force reached by any correct route through those quantities earns the mark, but the key uses no energy language and none is needed). (b) 1 mark for the verdict drawn from the comparison with the dealt limit. (c) 1 mark for the inverted limit (the greatest entry speed at which the average net force just reaches the limit, from the same relations solved for the entry speed; or, on minimum-length deals, the greatest mass the available length can handle at the limit force).\n(a) " + evidence + "\n(b) The claim is " + verdict + ".\n(c)" + limitEv;
  var q = textq(prompt, l3keys(F3(recordVal) + " " + recordUnit, [String(recordVal), F3(recordVal)]), sol, { fam: fam, m: m, vi: vi, vf: vf, d: d, t: (fam === "min-length" ? null : t), F: (fam === "min-length" ? null : F), Fmax: Fmax, L: L, dmin: dmin, verdict: verdict, limitVal: limitVal, recordVal: recordVal, recordUnit: recordUnit });
  return q;
});

/* ================= D4: u2-65-l3-momentum-verdict =================
   Momentum verdict with the pass-through lift, as amended in gate 1
   round 2 (both Duet changes applied):
   (1) ENERGY-BOUND GUARD (silent): every claim keyed "possible" also
   satisfies the kinetic energy bound, checked by the generator on every
   deal and never mentioned to the student; every claim keyed
   "impossible" is convicted by momentum or by ordering, never by
   energy alone. True outcomes are dealt between the stick-together and
   elastic results, with a share dealt near the elastic end.
   (2) On pass-through deals, mark 2's target is the in-scope bound:
   the rear object can end no faster than the stick-together velocity.
   On momentum-violation deals, the generator deals only claims whose
   corrected outcome (the claim's value for one object kept, the other
   corrected by conservation) itself passes ordering and the silent
   energy check.
   Reviewer round 1 (Dec 12, 2026): NOT approved; the worked answer
   must show all the calculations, not just state that the after total
   equals the before. Every deal type's evidence now writes out both
   totals in full (mass x velocity for each cart, before and after).
   Prompt part (a) also rewritten under the round 1 stem calibration:
   it asks for the two totals and the judgement directly. */
// LEVELBASIS: u2-65-l3-momentum-verdict=constraint test on PH11.6.5: conservation is one feasibility condition and the ordering of the final velocities is a second, and which condition convicts a claim varies by deal; the momentum routine alone clears the pass-through claims, so running the taught routine reaches the wrong verdict on exactly those deals
E("u2-65-l3-momentum-verdict", 2, ["PH11.6.5"], 3, "gen", function () {
  var famC = pick(["rest", "chase", "chase", "toward"]);
  var kind = pick(["true", "true", "violation", "passthrough"]);
  if (famC === "toward" && kind === "passthrough") kind = "violation";
  var mA, mB, uA, uB, p, vs, vAe, claimVA, claimVB, correctVB, boundUsed, tries = 0, okDeal = false;
  function KE(a, va, b, vb) { return 0.5 * a * va * va + 0.5 * b * vb * vb; }
  while (!okDeal && tries < 200) {
    tries++;
    mA = pick([0.500, 1.00, 1.50, 2.00, 2.50, 3.00]); mB = pick([0.500, 1.00, 1.50, 2.00, 2.50, 3.00]);
    if (famC === "rest") { uA = pick([3.00, 4.00, 5.00, 6.00, 8.00]); uB = 0; }
    else if (famC === "chase") { uB = pick([0, 1.00, 2.00, 3.00]); uA = sfR(uB + pick([2.00, 3.00, 4.00, 5.00]), 3); }
    else { uA = pick([3.00, 4.00, 5.00, 6.00]); uB = -pick([1.00, 2.00, 3.00, 4.00]); }
    p = sfR(mA * uA + mB * uB, 4);
    vs = sfR(p / (mA + mB), 4);
    vAe = sfR(((mA - mB) * uA + 2 * mB * uB) / (mA + mB), 4);
    var lo = Math.min(vs, vAe), hi = Math.max(vs, vAe);
    if (hi - lo < 0.400) continue;
    if (kind === "true") {
      /* Dealt between the stick-together and elastic results; the
         near-elastic share is dealt relative to the ELASTIC end
         (fracE measured from vs toward vAe), so it lands near the
         elastic bound whichever side of vs the bound sits on. */
      var fracE = Math.random() < 0.30 ? rf(0.880, 0.960) : rf(0.150, 0.850);
      claimVA = sfR(vs + fracE * (vAe - vs), 3);
      claimVB = sfR((p - mA * claimVA) / mB, 3);
      /* Gate 2 fix (Duet): a true claim's totals must agree AT THE
         PRINTED FIGURES, not merely within an absolute tolerance: a
         claim printing 5.99 against a before-total of 6.00 reads as
         a momentum violation to a careful student. */
      if (F3(sfR(mA * claimVA + mB * claimVB, 4)) !== F3(p)) continue;
      if (famC !== "toward" && claimVB < claimVA - 0.001) continue;
      if (KE(mA, claimVA, mB, claimVB) > KE(mA, uA, mB, uB) * 1.001) continue;
      correctVB = claimVB; okDeal = true;
    } else if (kind === "violation") {
      claimVA = sfR(lo + rf(0.200, 0.800) * (hi - lo), 3);
      correctVB = sfR((p - mA * claimVA) / mB, 3);
      if (Math.abs(sfR(mA * claimVA + mB * correctVB, 4) - p) > 0.010) continue;
      if (famC !== "toward" && correctVB < claimVA - 0.001) continue;
      if (KE(mA, claimVA, mB, correctVB) > KE(mA, uA, mB, uB) * 1.001) continue;
      var route = pick(["swap", "same", "scalar"]);
      if (route === "swap") claimVB = sfR((p - mB * claimVA) / mA, 3);
      else if (route === "same") claimVB = claimVA;
      else claimVB = sfR((Math.abs(mA * uA) + Math.abs(mB * uB) - mA * claimVA) / mB, 3);
      if (Math.abs(claimVB - correctVB) < 0.050) continue;
      if (Math.abs(sfR(mA * claimVA + mB * claimVB, 4) - p) < 0.010) continue;
      /* Gate 2 fix (Duet): the momentum gap of a violation claim must
         be at least 5 percent of the momentum in play (the sum of the
         two carts' momentum magnitudes), so a violation is never
         inside the printed-precision agreement band used for true
         claims above. */
      var momScale = mA * Math.abs(uA) + mB * Math.abs(uB);
      if (Math.abs(sfR(mA * claimVA + mB * claimVB, 4) - p) < 0.05 * momScale) continue;
      okDeal = true;
    } else {
      /* passthrough: same-direction families only; momentum exact, ordering violated */
      if (famC === "toward") continue;
      claimVA = sfR(vs + rf(0.300, 0.900) * Math.max(0.300, (uA - vs) * 0.8), 3);
      claimVB = sfR((p - mA * claimVA) / mB, 3);
      /* Same printed-precision agreement as true claims (gate 2):
         the evidence says the momentum check clears this claim, so
         the printed totals must agree at the printed figures. */
      if (F3(sfR(mA * claimVA + mB * claimVB, 4)) !== F3(p)) continue;
      if (!(claimVB < claimVA - 0.050)) continue;
      okDeal = true;
    }
  }
  if (!okDeal) { /* fallback: a stick-together true claim on a clean deal */
    mA = 2.00; mB = 1.00; uA = 5.00; uB = 0; famC = "rest"; kind = "true";
    p = sfR(mA * uA + mB * uB, 4); vs = sfR(p / (mA + mB), 4); vAe = sfR(((mA - mB) * uA + 2 * mB * uB) / (mA + mB), 4);
    claimVA = vs; claimVB = vs; correctVB = vs;
  }
  var KEi = KE(mA, uA, mB, uB), KEc = KE(mA, claimVA, mB, claimVB);
  var pClaim = sfR(mA * claimVA + mB * claimVB, 4);
  var verdict, evidence, recordVal, recordWhat;
  if (kind === "true") {
    verdict = "possible";
    evidence = "Total momentum before is " + F3(mA) + " x " + F3(uA) + " + " + F3(mB) + " x " + F3(uB) + " = " + F3(p) + " kg m/s. The claim's total after is " + F3(mA) + " x " + F3(claimVA) + " + " + F3(mB) + " x " + F3(claimVB) + " = " + F3(pClaim) + " kg m/s, the same" + (famC === "toward" ? "" : ", and the front cart B ends at " + l3spd(claimVB) + ", no slower than cart A at " + l3spd(claimVA) + ", so the ordering a collision can produce also holds") + ". Both in-scope checks clear the claim.";
    /* Gate 2 optional change (Duet), accepted: on true deals the
       answer box records the total momentum after, not cart B's
       velocity, which the claim itself prints and a student could
       copy without computing anything. The box now carries evidence. */
    recordVal = p; recordWhat = "the total momentum after the collision, in kg m/s (east is positive, so a westward total is recorded as a negative value)";
  } else if (kind === "violation") {
    verdict = "impossible (momentum)";
    evidence = "Total momentum before is " + F3(mA) + " x " + F3(uA) + " + " + F3(mB) + " x " + F3(uB) + " = " + F3(p) + " kg m/s. The claim's total after is " + F3(mA) + " x " + F3(claimVA) + " + " + F3(mB) + " x " + F3(claimVB) + " = " + F3(pClaim) + " kg m/s, which does not match. Keeping the claim's value for cart A, conservation requires cart B to end at " + l3spd(correctVB) + ", not " + l3spd(claimVB) + ".";
    recordVal = correctVB; recordWhat = "the final velocity conservation requires for cart B, keeping the claim's value for cart A";
  } else {
    verdict = "impossible (pass-through)";
    evidence = "Total momentum before is " + F3(mA) + " x " + F3(uA) + " + " + F3(mB) + " x " + F3(uB) + " = " + F3(p) + " kg m/s, and the claim's total after is " + F3(mA) + " x " + F3(claimVA) + " + " + F3(mB) + " x " + F3(claimVB) + " = " + F3(pClaim) + " kg m/s, the same, so the momentum check alone clears it. But cart A, the rear cart, would end at " + l3spd(claimVA) + " while cart B ahead of it ends at " + l3spd(claimVB) + ": A would have to pass through B, which no collision between the two carts can produce. The greatest final velocity A could have is the shared (stick-together) velocity, " + l3spd(vs) + ", reached when the carts move as one.";
    recordVal = vs; recordWhat = "the greatest final velocity cart A could have";
  }
  var nameA = "cart A", nameB = "cart B";
  var stem = "Two carts collide on a straight track; take east as positive. Cart A has mass " + F3(mA) + " kg and is moving at " + l3spd(uA) + ". Cart B has mass " + F3(mB) + " kg and is " + (uB === 0 ? "at rest" : "moving at " + l3spd(uB)) + "." + (famC === "toward" ? " The carts are moving toward each other." : famC === "chase" && uB !== 0 ? " Cart A is behind cart B and catching up." : " Cart A is behind cart B.") + " A claimed outcome states that after the collision " + nameA + " moves at " + l3spd(claimVA) + " and " + nameB + " moves at " + l3spd(claimVB) + ".";
  var prompt = stem + "\n(a) Calculate the total momentum before the collision and the total momentum the claimed outcome would give. Judge from them whether the claimed outcome is possible; where the two totals agree, compare the ordering of the final velocities as well. (1)\n(b) Record in the answer box " + recordWhat + (kind === "true" ? "." : ", as a velocity with its bracket direction (for example, 2.50 m/s [E]).") + " (1)\nYour reasoning is marked from your written work.";
  var keyMain = kind === "true" ? F3(recordVal) + " kg m/s" : F3(recordVal) + " m/s " + l3dir(recordVal);
  var sol = "Marking points (2). (a) 1 mark for the deciding evidence and the judgement drawn from it (the total momentum before and the claim's implied total after, compared to the precision of the givens: totals that agree at the printed figures count as equal; and, on pass-through deals, the ordering comparison; a verdict supported by only one total earns nothing). (b) 1 mark for the recorded value drawn from that judgement (on true deals this mark requires the confirming computation, not agreement alone).\n(a) " + evidence + " The claimed outcome is " + (kind === "true" ? "possible" : "impossible") + ".\n(b) Record " + keyMain + " in the answer box (" + recordWhat + ").";
  var q = textq(prompt, l3keys(keyMain, [F3(recordVal), String(recordVal)]), sol, { famC: famC, kind: kind, mA: mA, mB: mB, uA: uA, uB: uB, p: p, vs: vs, vAe: vAe, claimVA: claimVA, claimVB: claimVB, correctVB: correctVB, KEi: sfR(KEi, 4), KEc: sfR(KEc, 4), recordVal: recordVal });
  return q;
});
