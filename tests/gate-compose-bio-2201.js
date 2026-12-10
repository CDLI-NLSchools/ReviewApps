#!/usr/bin/env node
/* Gate 2 (composition) for Biology 2201: the shell's own composeExam
   must compose the multi-unit scopes and the single-unit tests as
   selected-response only, exactly on the config's numbers, in at
   least 190 of 200 trials each. Biology 2201 has no published
   Table of Specifications and the review books contain no
   constructed response, so (Jason's ruling, Nov 12, 2026) the
   course composes through the exam fallback: 40 SR and 0 CR marks
   for any multi-unit selection, drawn proportionally from the
   selected units with no imposed level blueprint. A single unit
   (including Unit 3 under the final preset) composes the shell's
   25 SR unit test. Every composed item must come from a selected
   unit and no paper may repeat a question. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";

global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["bio-2201"];

const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));

var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/bio-2201.js", "utf8"));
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

const fails = [];
const ok = (c, m) => { if (!c) fails.push(m); };

function trialSet(units, wantTotal, label) {
  let good = 0;
  for (let t = 0; t < 200; t++) {
    const res = composeExam(units, []);
    if (!res) { if (t === 0) ok(false, label + ": composeExam returned null"); continue; }
    const ids = new Set();
    let clean = res.total === wantTotal && res.srMarks === wantTotal && res.crMarks === 0 && res.crItems.length === 0 && !res.short;
    for (const it of res.srItems) {
      if (!units.includes(it.q._entry.unit)) clean = false;
      const c = it.q.prompt;
      if (ids.has(c)) clean = false;
      ids.add(c);
    }
    if (clean) good++;
    else if (t === 0) ok(false, label + ": first trial off-shape (total " + res.total + ", sr " + res.srMarks + ", cr " + res.crMarks + ", short " + res.short + ")");
  }
  ok(good >= 190, label + ": " + good + "/200 trials compose exactly (" + wantTotal + " SR, 0 CR, not short)");
  return good;
}

/* The final preset selects Unit 3 alone, and the shell routes any
   single-unit selection through unitTest (its title in the UI is
   "Practice Unit Test"), so [3] composes 25 SR, not the fallback's
   40. The fallback governs the multi-unit scopes: the mid preset
   [1,2] and the all-units selection. */
const g12 = trialSet([1, 2], 40, "mid scope [1,2]");
const g123 = trialSet([1, 2, 3], 40, "all units [1,2,3]");
const g1 = trialSet([1], 25, "unit test [1]");
const g2 = trialSet([2], 25, "unit test [2]");
const g3 = trialSet([3], 25, "unit test [3] (the final preset's exam route)");

console.log("trials exact: mid " + g12 + "/200, all " + g123 + "/200, u1 test " + g1 + "/200, u2 test " + g2 + "/200, u3 test " + g3 + "/200");
console.log(fails.length ? "GATE-COMPOSE-BIO-2201 FAIL: " + fails.slice(0, 8).join(" | ") : "GATE-COMPOSE-BIO-2201 PASS");
process.exit(fails.length ? 1 : 0);
