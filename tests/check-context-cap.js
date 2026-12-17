#!/usr/bin/env node
/* Context cap check (Dec 16, 2026, Jason's set-composition ruling):
   a registered story entry (CONTEXT manifest, banks' __BANK_CONTEXT)
   deals at most once per set in the sheet draw, the raw drawSet and
   the exam composer, while bare entries keep cycling with fresh
   numbers. When only story entries remain, the draw deals short and
   the existing thin flag says so.
     node tests/check-context-cap.js   (no jsdom needed)
   Cases:
   A. The 3JBNPX request shape (Math 9 Unit 3, mc 20 / num 20 /
      written 10) through drawSheetSet3, 200 deals: no registered
      story entry ever deals twice in one set (the trigger entry
      u3-gap-growth-excess-cr included); a short set always carries
      thin=true.
   B. drawSet with the story pool as the binding constraint:
      B1 a pool of only story entries deals exactly the pool size
      and reports thin; B2 a mixed pool still reaches the count by
      cycling bare entries, story entries once each.
   C. Math 9 Unit 3 exam papers through composeExam, 200 trials:
      no story entry appears twice on a paper, and the exact
      25-mark composition rate stays at the gate's standard.
   D. Math 2201 Unit 6 (a heavily contextual unit) through
      drawSet, 200 deals of 30: story entries at most once each. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
var _probeCache = {};
var _probeSetCache = {};
function E(id, unit, indicators, level, kind, gen, hints) {
  const e = { id, unit, indicators, level, kind, gen };
  if (hints) { e.hint1 = hints[0] || ""; e.hint2 = hints[1] || ""; }
  BANK.push(e);
}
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
for (const n of ["isPK", "poolFor", "scopeCap", "levelTargets", "canonQ", "probeType", "probeTypeSet", "subsetSumMarks", "bimodalClass", "isContextual", "stripQ", "drawSet", "splitSelectedExtras", "extraKindOf", "rampSortItems", "grainIndexFor", "spreadOrder", "topicMapOf", "floorCodesFor", "floorListFor", "drawSheetSet3", "composeExam", "pick", "shuffle"]) eval(extractFn(html, n));

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }
function countsById(items) {
  const c = {};
  items.forEach(q => { c[q._entry.id] = (c[q._entry.id] || 0) + 1; });
  return c;
}
function storyRepeats(items, ctx) {
  const c = countsById(items);
  return Object.keys(c).filter(id => ctx[id] && c[id] > 1);
}

/* ---------- Math 9 ---------- */
window.__COURSE = window.COURSES["math-9"];
eval(fs.readFileSync(ROOT + "/banks/math-9.js", "utf8"));
var CR_MARKS = window.__BANK_CRMARKS;
var BIMODAL = window.__BANK_BIMODAL;
var CONTEXT = window.__BANK_CONTEXT;
var LEVELBASIS = window.__BANK_LEVELBASIS;
ok(Object.keys(CONTEXT).length === 97, "math-9 CONTEXT manifest carries 97 entries (got " + Object.keys(CONTEXT).length + ")");
ok(isContextual({ id: "u3-gap-growth-excess-cr" }) === true, "trigger entry u3-gap-growth-excess-cr is registered");
ok(isContextual({ id: "u3-product-law" }) === false, "bare entry u3-product-law is not registered");

/* Case A: the 3JBNPX request shape through the sheet draw. */
const sheetSettings = { units: [3], inds: [], mcCount: 20, ncNum: 20, ncWr: 10, mix: [20, 60, 20], order: "mixed", bimodal: true, midCap: null, finalCap: false };
let aViol = 0, aBareRepeatSets = 0, aShort = 0, aThinMismatch = 0, aTriggerTwice = 0;
for (let t = 0; t < 200; t++) {
  const res = drawSheetSet3(sheetSettings);
  const bad = storyRepeats(res.items, CONTEXT);
  if (bad.length) { aViol++; if (aViol <= 3) console.log("  A violation: " + bad.join(",")); }
  const c = countsById(res.items);
  if ((c["u3-gap-growth-excess-cr"] || 0) > 1) aTriggerTwice++;
  if (Object.keys(c).some(id => !CONTEXT[id] && c[id] > 1)) aBareRepeatSets++;
  if (res.items.length < 50) { aShort++; if (!res.thin) aThinMismatch++; }
}
ok(aViol === 0, "A: no story entry dealt twice in 200 sheet deals of the 3JBNPX shape");
ok(aTriggerTwice === 0, "A: u3-gap-growth-excess-cr never dealt twice");
ok(aThinMismatch === 0, "A: every short sheet reported thin (" + aShort + " short of 200)");
console.log("  A: sets containing a repeated bare entry: " + aBareRepeatSets + "/200 (cycling still live)");

/* Case B: the story pool as the binding constraint, raw drawSet. */
const ctxOnly = ["u3-two-laws-context", "u3-growth-power-mc", "u3-gap-growth-excess-cr"];
const b1 = drawSet([3], [], 8, [20, 60, 20], "mixed", null, function (e) { return ctxOnly.indexOf(e.id) >= 0; });
ok(b1.items.length === ctxOnly.length, "B1: story-only pool of 3 asked for 8 deals exactly 3 (got " + b1.items.length + ")");
ok(b1.thin === true, "B1: the shortfall is reported (thin=true)");
ok(storyRepeats(b1.items, CONTEXT).length === 0, "B1: no story entry repeated to fill the count");
const mixedIds = ctxOnly.concat(["u3-product-law", "u3-quotient-law", "u3-zero-exponent"]);
const b2 = drawSet([3], [], 10, [20, 60, 20], "mixed", null, function (e) { return mixedIds.indexOf(e.id) >= 0; });
const b2c = countsById(b2.items);
ok(b2.items.length === 10, "B2: mixed pool reaches the asked count of 10 (got " + b2.items.length + ")");
ok(ctxOnly.every(id => (b2c[id] || 0) <= 1), "B2: each story entry dealt at most once");
ok(["u3-product-law", "u3-quotient-law", "u3-zero-exponent"].some(id => (b2c[id] || 0) > 1), "B2: a bare entry cycled to fill the count");

/* Case C: exam papers, Math 9 Unit 3. */
let cViol = 0, cExact = 0;
for (let t = 0; t < 200; t++) {
  const res = composeExam([3], []);
  if (!res) continue;
  const items = res.srItems.concat(res.crItems).map(it => it.q);
  if (storyRepeats(items, CONTEXT).length) cViol++;
  if (!res.short && res.total === 25 && res.srMarks === 11 && res.crMarks === 14) cExact++;
}
ok(cViol === 0, "C: no story entry twice on a Unit 3 exam paper in 200 trials");
ok(cExact >= 190, "C: exact 25-mark papers at the gate standard (" + cExact + "/200)");

/* ---------- Math 2201 ---------- */
BANK = [];
window.__COURSE = window.COURSES["math-2201"];
eval(fs.readFileSync(ROOT + "/banks/math-2201.js", "utf8"));
CR_MARKS = window.__BANK_CRMARKS;
BIMODAL = window.__BANK_BIMODAL;
CONTEXT = window.__BANK_CONTEXT;
LEVELBASIS = window.__BANK_LEVELBASIS;
ok(Object.keys(CONTEXT).length === 217, "math-2201 CONTEXT manifest carries 217 entries (217 since the December 16, 2026 decoupling rework split added u6-sheet-case-totals and u6-sheet-painter-cost; 215 before it) (got " + Object.keys(CONTEXT).length + ")");
let dViol = 0, dBareRepeatSets = 0;
for (let t = 0; t < 200; t++) {
  const res = drawSet([6], [], 30, [20, 60, 20], "mixed", null, null);
  if (storyRepeats(res.items, CONTEXT).length) dViol++;
  const c = countsById(res.items);
  if (Object.keys(c).some(id => !CONTEXT[id] && c[id] > 1)) dBareRepeatSets++;
}
ok(dViol === 0, "D: no story entry dealt twice in 200 Math 2201 Unit 6 draws of 30");
console.log("  D: sets containing a repeated bare entry: " + dBareRepeatSets + "/200");

console.log(fail === 0 ? "CHECK-CONTEXT-CAP PASS (" + pass + " passed, 0 failed)" : "CHECK-CONTEXT-CAP FAIL (" + pass + " passed, " + fail + " failed)");
process.exit(fail === 0 ? 0 : 1);
