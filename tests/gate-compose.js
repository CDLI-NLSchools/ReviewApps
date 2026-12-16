#!/usr/bin/env node
/* Gate 2 (composition): the shell's own composeExam, extracted from the
   built index.html, must compose the mid and final scopes exactly
   (totals, SR/CR split, per-unit split, scope level totals) and each
   single-unit test at 25 marks, in at least 190 of 200 trials each. */
/* Amendment, November 29, 2026: the scope level totals in the
   paragraph above ([10, 30, 10] in both scopes) are measurements now,
   not pass conditions, following the Math 3200/3201 re-scope of
   November 25, 2026 (Composer-Level-Flex-and-Specs-Table-Spec-
   2026-11-25.md, Section 6), applied programme-wide at Jason's
   direction. See the re-scope note at runScope. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["physics-3204"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/physics-3204.js", "utf8"));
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
for (const n of ["poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "subsetSumMarks", "bimodalClass", "isContextual", "stripQ", "composeExam", "isPK", "extraKindOf", "splitSelectedExtras"]) eval(extractFn(html, n));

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
   flag, plus any paper dealing Level 3 above the 10-mark blueprint
   ceiling. The achieved level distribution, the count of papers at
   the blueprint levels exactly, the per-unit level match count, and
   the Section B (constructed response) Level 3 marks are printed as
   measurements, not gated. */
function runScope(name, units, expUnits, expLevels, trials) {
  let exact = 0, atLevels = 0, unitLevelExact = 0, overL3 = 0; const bad = []; const lvDist = {}; const crL3Dist = {};
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    let good = !s.short && s.total === 50 && s.sr === 27 && s.cr === 23;
    for (const u of Object.keys(expUnits)) {
      const eu = expUnits[u], au = s.units[u] || { sr: 0, cr: 0 };
      if (au.sr !== eu.sr || au.cr !== eu.cr || au.sr + au.cr !== eu.sr + eu.cr) good = false;
    }
    if (s.levels[2] > expLevels[2]) overL3++;
    const k = s.levels.join("/"); lvDist[k] = (lvDist[k] || 0) + 1;
    crL3Dist[s.crL3] = (crL3Dist[s.crL3] || 0) + 1;
    if (good) { exact++; if (eq(s.levels, expLevels)) atLevels++; }
    else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, units: s.units }));
    let ulGood = true;
    for (const u of Object.keys(expUnits)) {
      const want = window.__COURSE.exam[name].perUnit[u].levels;
      if (!eq(s.unitLevels[u] || [0, 0, 0], want)) ulGood = false;
    }
    if (ulGood) unitLevelExact++;
  }
  console.log(name + ": structurally exact " + exact + "/" + trials + " (at the blueprint levels " + expLevels.join("/") + " exactly: " + atLevels + "; per-unit levels also exact in " + unitLevelExact + ") | measurements: Level 3 over the " + expLevels[2] + "-mark ceiling in " + overL3 + "; level distributions " + JSON.stringify(lvDist) + "; Section B Level 3 marks distribution " + JSON.stringify(crL3Dist) + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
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
  return exact;
}

const T = 200;
runScope("mid", [1, 2], { 1: { sr: 12, cr: 10 }, 2: { sr: 15, cr: 13 } }, [10, 30, 10], T);
runScope("final", [3, 4], { 3: { sr: 22, cr: 18 }, 4: { sr: 5, cr: 5 } }, [10, 30, 10], T);
for (const u of [1, 2, 3, 4]) runUnit(u, T);
console.log(allOk ? "GATE-COMPOSE PASS" : "GATE-COMPOSE FAIL");
process.exit(allOk ? 0 : 1);
