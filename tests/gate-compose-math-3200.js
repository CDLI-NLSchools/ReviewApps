#!/usr/bin/env node
/* Gate 2 (composition) for Math 3200: the shell's composeExam must
   reproduce the standalone composer's pooled blueprint. Every
   multi-unit selection (the mid scope Units 1 to 5, the final scope
   Units 6 to 9, a custom pair, and all nine units) composes a 50-mark
   paper: 27 selected response, 23 constructed response, level totals
   10/31/9, not flagged short, in at least 190 of 200 trials; the
   Level 3 share of Section B lands in the standalone's 7 to 9 mark
   window in at least 95% of the exact papers. Each single-unit test
   composes 25 marks (SR 11 / CR 14) exactly in at least 190 of 200
   trials. */
/* Amendment, November 25, 2026: the level totals and the window share
   in the paragraph above are measurements now, not pass conditions.
   See the re-scope note at runPooled. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-3200"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-3200.js", "utf8"));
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
for (const n of ["isPK", "poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "subsetSumMarks", "bimodalClass", "isContextual", "stripQ", "composeExam", "extraKindOf", "splitSelectedExtras"]) eval(extractFn(html, n)); /* isPK extracted since the PK tranche (Nov 16, 2026) set pkPracticeOnly: poolFor now references it */

function stats(res) {
  const s = { total: res.total, sr: res.srMarks, cr: res.crMarks, short: res.short, levels: [0, 0, 0], crL3: 0 };
  res.srItems.forEach(it => { s.levels[it.q._entry.level - 1]++; });
  res.crItems.forEach(it => {
    s.levels[it.q._entry.level - 1] += it.marks;
    if (it.q._entry.level === 3) s.crL3 += it.marks;
  });
  return s;
}
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
let allOk = true;

/* Re-scoped November 25, 2026 (Composer-Level-Flex-and-Specs-Table-
   Spec-2026-11-25.md): the level mix is a target approached, not a
   quota. This gate fails on structure only: total, section marks, and
   the short flag, plus any paper dealing Level 3 above the 9-mark
   blueprint ceiling. The drift figures, the achieved level
   distribution and the Section B Level 3 window count are printed as
   measurements, not gated. The driftMax argument is retained so the
   call sites (and the Ruling 12 history below) stay readable. */
function runPooled(name, units, trials, driftMax) {
  let exact = 0, within = 0, inWindow = 0, overL3 = 0; const bad = []; const lvDist = {};
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    const drift = s.levels.reduce((a, v, i) => a + Math.abs(v - [10, 31, 9][i]), 0);
    if (s.levels[2] > 9) overL3++;
    const k = s.levels.join("/"); lvDist[k] = (lvDist[k] || 0) + 1;
    if (!s.short && s.total === 50 && s.sr === 27 && s.cr === 23) {
      within++;
      if (drift === 0) exact++;
      if (s.crL3 >= 7 && s.crL3 <= 9) inWindow++;
    } else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, crL3: s.crL3 }));
  }
  console.log(name + ": structurally exact " + within + "/" + trials + " (at the blueprint levels exactly: " + exact + ") | measurement: Section B Level 3 in the 7 to 9 window in " + inWindow + " of the exact papers; Level 3 over the 9-mark ceiling in " + overL3 + "; level distributions " + JSON.stringify(lvDist) + (bad.length ? " | sample misses: " + bad.join(" ;; ") : ""));
  if (within < 190) allOk = false;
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

runPooled("mid [1,2,3,4,5]", [1, 2, 3, 4, 5], 200);
runPooled("final [6,7,8,9]", [6, 7, 8, 9], 200);
/* Ruling 12 drift allowance (November 21, 2026): units 2 and 3
   carry 34 blueprinted outcomes, 16 of them reachable only at
   Level 1, against a Level 1 paper budget of 10 marks in total,
   so full coverage within the exact level shape is
   arithmetically impossible and the floor, as adopted, takes
   precedence (observed drift 2). The row bars on totals with
   drift allowance 4; the strict exact count is still printed. */
runPooled("custom [2,3]", [2, 3], 200, 4);
runPooled("all [1..9]", [1, 2, 3, 4, 5, 6, 7, 8, 9], 200);
for (const u of [1, 2, 3, 4, 5, 6, 7, 8, 9]) runUnit(u, 200);

console.log(allOk ? "GATE-COMPOSE-MATH-3200 PASS" : "GATE-COMPOSE-MATH-3200 FAIL");
process.exit(allOk ? 0 : 1);
