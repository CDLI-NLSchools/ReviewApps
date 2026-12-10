#!/usr/bin/env node
/* Gate 2 (composition) for Physics 2204: the shell's own composeExam must
   compose the mid scope (50 marks, SR 30 / CR 20, per-unit 9/6 and 21/14,
   scope levels 6/29/15) and the final scope (25 marks, SR 11 / CR 14,
   per-unit 6/7 and 5/7, scope levels 2/13/10) exactly, each single-unit
   test at 25 marks, in at least 190 of 200 trials each. The pooled
   fallback scope (Units 1 and 3) must total 50 at the configured
   fallback split (SR 30 / CR 20). The bridging unit alone has no CR
   entries by design (the standalone behaves the same), so it is
   reported, not asserted. */
/* Amendment, November 29, 2026: the scope level totals in the
   paragraph above (mid 6/29/15, final 2/13/10) are measurements now,
   not pass conditions, following the Math 3200/3201 re-scope of
   November 25, 2026 (Composer-Level-Flex-and-Specs-Table-Spec-
   2026-11-25.md, Section 6), applied programme-wide at Jason's
   direction. See the re-scope note at runScope. The same day's
   Level 3 audit of this bank (Level-3-Review-Physics-2204-
   2026-11-29.md) retagged all 50 of its Level 3 entries, so the
   Level 3 measurements below now read zero against blueprints
   carrying 15 (mid) and 10 (final) Level 3 marks; no bank content
   was changed for this gate's sake. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["physics-2204"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/physics-2204.js", "utf8"));
var CR_MARKS = window.__BANK_CRMARKS;
var _probeCache = {};

function extractFn(src, name) {
  const start = src.indexOf("function " + name + "(");
  if (start < 0) throw new Error("missing function " + name);
  let i = src.indexOf("{", start), depth = 0;
  for (let j = i; j < src.length; j++) {
    if (src[j] === "{") depth++;
    else if (src[j] === "}") { depth--; if (depth === 0) return src.slice(start, j + 1); }
  }
  throw new Error("unbalanced " + name);
}
for (const n of ["poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "subsetSumMarks", "bimodalClass", "stripQ", "composeExam", "isPK", "extraKindOf", "splitSelectedExtras"]) eval(extractFn(html, n));

function stats(res) {
  const s = { total: res.total, sr: res.srMarks, cr: res.crMarks, short: res.short, units: {}, levels: [0, 0, 0], unitLevels: {}, crL3: 0 };
  res.srItems.forEach(it => {
    const u = it.q._entry.unit, L = it.q._entry.level;
    s.units[u] = s.units[u] || { sr: 0, cr: 0 };
    s.units[u].sr++; s.levels[L - 1]++;
    s.unitLevels[u] = s.unitLevels[u] || [0, 0, 0]; s.unitLevels[u][L - 1]++;
  });
  res.crItems.forEach(it => {
    const u = it.q._entry.unit, L = it.q._entry.level;
    s.units[u] = s.units[u] || { sr: 0, cr: 0 };
    s.units[u].cr += it.marks; s.levels[L - 1] += it.marks;
    if (L === 3) s.crL3 += it.marks;
    s.unitLevels[u] = s.unitLevels[u] || [0, 0, 0]; s.unitLevels[u][L - 1] += it.marks;
  });
  return s;
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let allOk = true;

/* Re-scoped November 29, 2026 (Composer-Level-Flex-and-Specs-Table-
   Spec-2026-11-25.md, Section 6; the Math 3200/3201 gate amendment of
   November 25, 2026, applied programme-wide at Jason's direction the
   same day as this course's Level 3 audit): the level mix is a target
   approached, not a quota. This gate fails on structure only: paper
   total, section marks, the per-unit section splits, and the short
   flag, plus any paper dealing Level 3 above the scope's blueprint
   ceiling (15 marks mid, 10 marks final). The achieved level
   distribution, the count of papers at the blueprint levels exactly,
   the per-unit level match count, and the Section B (constructed
   response) Level 3 marks are printed as measurements, not gated. */
function runScope(name, units, exp, trials) {
  let exact = 0, atLevels = 0, unitLevelExact = 0, overL3 = 0; const bad = []; const lvDist = {}; const crL3Dist = {};
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    let good = !s.short && s.total === exp.total && s.sr === exp.sr && s.cr === exp.cr;
    for (const u of Object.keys(exp.units)) {
      const eu = exp.units[u], au = s.units[u] || { sr: 0, cr: 0 };
      if (au.sr !== eu.sr || au.cr !== eu.cr) good = false;
    }
    if (s.levels[2] > exp.levels[2]) overL3++;
    const k = s.levels.join("/"); lvDist[k] = (lvDist[k] || 0) + 1;
    crL3Dist[s.crL3] = (crL3Dist[s.crL3] || 0) + 1;
    if (good) { exact++; if (eq(s.levels, exp.levels)) atLevels++; }
    else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, units: s.units }));
    let ulGood = true;
    for (const u of Object.keys(exp.units)) {
      const want = window.__COURSE.exam[name].perUnit[u].levels;
      if (!eq(s.unitLevels[u] || [0, 0, 0], want)) ulGood = false;
    }
    if (ulGood) unitLevelExact++;
  }
  console.log(name + ": structurally exact " + exact + "/" + trials + " (at the blueprint levels " + exp.levels.join("/") + " exactly: " + atLevels + "; per-unit levels also exact in " + unitLevelExact + ") | measurements: Level 3 over the " + exp.levels[2] + "-mark ceiling in " + overL3 + "; level distributions " + JSON.stringify(lvDist) + "; Section B Level 3 marks distribution " + JSON.stringify(crL3Dist) + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
  if (exact < 190) allOk = false;
  if (overL3 > 0) allOk = false;
  return exact;
}

function runUnit(u, trials) {
  let exact = 0; const bad = [];
  for (let t = 0; t < trials; t++) {
    const res = composeExam([u], []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (!s.short && s.total === 25 && s.sr === 11 && s.cr === 14) exact++;
    else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short }));
  }
  console.log("unit " + u + " test: exact " + exact + "/" + trials + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
  if (exact < 190) allOk = false;
}

runScope("mid", [1, 2], { total: 50, sr: 30, cr: 20, levels: [6, 29, 15], units: { 1: { sr: 9, cr: 6 }, 2: { sr: 21, cr: 14 } } }, 200);
runScope("final", [3, 4], { total: 25, sr: 11, cr: 14, levels: [2, 13, 10], units: { 3: { sr: 6, cr: 7 }, 4: { sr: 5, cr: 7 } } }, 200);
for (const u of [1, 2, 3, 4]) runUnit(u, 200);

// pooled fallback: Units 1 and 3 together match no configured scope
{
  let good = 0; const bad = [];
  for (let t = 0; t < 100; t++) {
    const res = composeExam([1, 3], []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (!s.short && s.total === 50 && s.sr === 30 && s.cr === 20) good++;
    else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short }));
  }
  console.log("fallback [1,3]: exact " + good + "/100" + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
  if (good < 90) allOk = false;
}

// bridging unit alone: no CR entries exist for it, so a unit test must
// come back flagged short rather than inventing CR (standalone parity)
{
  const res = composeExam([5], []);
  const s = res ? stats(res) : null;
  console.log("bridging [5] alone: " + (s ? "total " + s.total + ", SR " + s.sr + ", CR " + s.cr + ", short=" + s.short : "null"));
}

console.log(allOk ? "GATE-COMPOSE-2204 PASS" : "GATE-COMPOSE-2204 FAIL");
process.exit(allOk ? 0 : 1);
