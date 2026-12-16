#!/usr/bin/env node
/* Gate 2 (composition) for Math 7 (French): the shell's
   composeExam must reproduce the junior pooled blueprint on the
   French bank, whose entries are signature-identical to the
   English bank's. Every multi-unit selection (the mid scope
   Units 1 to 4, the final scope Units 5 to 8, a custom pair, and
   all eight units) composes a 35-mark paper: 18 selected
   response, 17 constructed response, level totals 7/21/7, not
   flagged short, in at least 190 of 200 trials; the Level 3
   share of Section B lands in the tried set {6, 5, 7} in at
   least 95% of the exact papers. Each single-unit test composes
   25 marks (SR 11 / CR 14) exactly in at least 190 of 200 trials.
   Re-scoped Nov 30, 2026 (Jason's programme-wide direction of
   Nov 29, 2026; Composer-Level-Flex-and-Specs-Table-Spec
   Section 6): the level totals and the Section B Level 3
   window share are printed measurements on every run, not
   pass/fail assertions. Hard failures are structural only:
   paper totals, section counts and marks, not flagged short,
   and any Level 3 over-delivery beyond the 7-mark ceiling.
   This gate never carried a Ruling 12 drift allowance for the
   custom pair, so none is preserved. Amended in the same pass
   as the Math 7 (French) Level 3 audit retagged the bank's
   35 Level 3 entries (30 to Level 2, 5 to Level 1; bank
   105/59/35 to 110/89/0). Baseline under the original
   assertions, on the pre-retag bank, PASSED (every pooled
   scope exact 200/200, the custom pair included); on the
   retagged bank the original assertions would fail on the
   level totals alone. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-7-fr"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints) {
  const e = { id, unit, indicators, level, kind, gen };
  if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; }
  BANK.push(e);
}
eval(fs.readFileSync(ROOT + "/banks/math-7-fr.js", "utf8"));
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

function runPooled(name, units, trials) {
  /* Re-scoped Nov 30, 2026: structural exactness (35 marks,
     SR 18 / CR 17, not short) stays a hard assertion, as does
     Level 3 over-delivery beyond the 7-mark ceiling. The
     level totals and the Section B Level 3 window share are
     printed measurements. */
  let struct = 0, atBlueprint = 0, inWindow = 0, over = 0; const dist = {}; const bad = [];
  for (let t = 0; t < trials; t++) {
    const res = composeExam(units, []);
    if (!res) { bad.push("null"); continue; }
    const s = stats(res);
    if (s.levels[2] > 7) over++;
    if (!s.short && s.total === 35 && s.sr === 18 && s.cr === 17) {
      struct++;
      const k = s.levels.join("/");
      dist[k] = (dist[k] || 0) + 1;
      if (eq(s.levels, [7, 21, 7])) atBlueprint++;
      if (s.crL3 === 6 || s.crL3 === 5 || s.crL3 === 7) inWindow++;
    } else if (bad.length < 3) bad.push(JSON.stringify({ total: s.total, sr: s.sr, cr: s.cr, short: s.short, levels: s.levels, crL3: s.crL3 }));
  }
  console.log(name + ": structural " + struct + "/" + trials + "; level totals distribution " + JSON.stringify(dist) + "; papers at blueprint levels 7/21/7: " + atBlueprint + "/" + trials + " (measurement); Section B Level 3 in the {6, 5, 7} tried set in " + inWindow + " of the structural papers (measurement); Level 3 over-delivery beyond the 7-mark ceiling in " + over + " papers" + (bad.length ? " | sample structural misses: " + bad.join(" ;; ") : ""));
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
runPooled("final [5,6,7,8]", [5, 6, 7, 8], 200);
runPooled("custom [2,3]", [2, 3], 200);
runPooled("all [1..8]", [1, 2, 3, 4, 5, 6, 7, 8], 200);
for (const u of [1, 2, 3, 4, 5, 6, 7, 8]) runUnit(u, 200);

console.log(allOk ? "GATE-COMPOSE-MATH-7-FR PASS" : "GATE-COMPOSE-MATH-7-FR FAIL");
process.exit(allOk ? 0 : 1);
