#!/usr/bin/env node
/* Gate 2 (composition) for Math 9 (French): the shell's
   composeExam must reproduce the junior pooled blueprint with
   the French bank, exactly as it does for the English course
   (the two banks are signature-identical, so the shapes must
   match). Every multi-unit selection (the mid scope Units 1
   to 4, the final scope Units 5 to 9, a custom pair, and all
   nine units) composes a 35-mark paper: 18 selected response,
   17 constructed response, level totals 7/21/7, not flagged
   short, in at least 190 of 200 trials; the Level 3 share of
   Section B lands in the tried set {6, 5, 7} in at least 95%
   of the exact papers. Each single-unit test composes 25
   marks (SR 11 / CR 14) exactly in at least 190 of 200
   trials.
   Re-scoped Nov 30, 2026 (Jason's programme-wide direction of
   Nov 29, 2026; Composer-Level-Flex-and-Specs-Table-Spec
   Section 6), on the same pattern as the English course's
   gate: the level totals and the Section B Level 3 window
   share are printed measurements on every run, not pass/fail
   assertions. Hard failures are structural only: paper
   totals, section counts and marks, not flagged short, and
   any Level 3 over-delivery beyond the 7-mark ceiling. The
   Ruling 12 drift allowance for the custom pair [2,3]
   (November 21, 2026) is preserved as a printed measurement:
   the count of papers within total absolute level drift 10
   of the 7/21/7 blueprint is reported, not asserted. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-9-fr"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints) {
  const e = { id, unit, indicators, level, kind, gen };
  if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; }
  BANK.push(e);
}
eval(fs.readFileSync(ROOT + "/banks/math-9-fr.js", "utf8"));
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

function runPooled(name, units, trials, driftMax) {
  /* Re-scoped Nov 30, 2026: structural exactness (35 marks,
     SR 18 / CR 17, not short) stays a hard assertion, as does
     Level 3 over-delivery beyond the 7-mark ceiling. The
     level totals, the Section B Level 3 window share, and
     (for the custom pair) the Ruling 12 drift count are
     printed measurements. */
  let struct = 0, atBlueprint = 0, inWindow = 0, over = 0, withinDrift = 0; const dist = {}; const bad = [];
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (s.levels[2] > 7) over++;
    const drift = s.levels.reduce((a, v, i) => a + Math.abs(v - [7, 21, 7][i]), 0);
    if (driftMax && drift <= driftMax) withinDrift++;
    if (!s.short && s.total === 35 && s.sr === 18 && s.cr === 17) {
      struct++;
      const k = s.levels.join("/");
      dist[k] = (dist[k] || 0) + 1;
      if (eq(s.levels, [7, 21, 7])) atBlueprint++;
      if (s.crL3 === 6 || s.crL3 === 5 || s.crL3 === 7) inWindow++;
    } else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, crL3: s.crL3 }));
  }
  console.log(name + ": structural " + struct + "/" + trials + "; level totals distribution " + JSON.stringify(dist) + "; papers at blueprint levels 7/21/7: " + atBlueprint + "/" + trials + " (measurement); Section B Level 3 in the {6, 5, 7} tried set in " + inWindow + " of the structural papers (measurement)" + (driftMax ? "; papers within Ruling 12 drift " + driftMax + ": " + withinDrift + "/" + trials + " (measurement)" : "") + "; Level 3 over-delivery beyond the 7-mark ceiling in " + over + " papers" + (bad.length ? " | sample structural misses: " + bad.join(" ;; ") : ""));
  if (struct < 190) allOk = false;
  if (over !== 0) allOk = false;
  return struct;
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

runPooled("mid [1,2,3,4]", [1, 2, 3, 4], 200);
runPooled("final [5,6,7,8,9]", [5, 6, 7, 8, 9], 200);
/* Ruling 12 drift allowance (November 21, 2026): units 2 and 3
   carry 10 outcomes whose selected-response entries sit only
   at Level 1, against a Level 1 selected-response plan room of
   at most 7, so a paper that covers every floored outcome, as
   the adopted floor requires, must displace several marks
   (observed drift 6 to 10). Preserved Nov 30, 2026 as a
   printed measurement on the custom pair's run above. */
runPooled("custom [2,3]", [2, 3], 200, 10);
runPooled("all [1..9]", [1, 2, 3, 4, 5, 6, 7, 8, 9], 200);
for (const u of [1, 2, 3, 4, 5, 6, 7, 8, 9]) runUnit(u, 200);

console.log(allOk ? "GATE-COMPOSE-MATH-9-FR PASS" : "GATE-COMPOSE-MATH-9-FR FAIL");
process.exit(allOk ? 0 : 1);
