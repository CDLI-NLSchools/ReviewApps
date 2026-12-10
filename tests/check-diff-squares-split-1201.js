#!/usr/bin/env node
/* Level split check (Dec 10, 2026, Jason's criterion: factoring a
   GCF and then a difference of squares is Level 2 work).
   u3-diff-squares (L1) must deal coprime square roots only;
   u3-diff-squares-gcf (L2) must deal its original monic family
   plus exactly the GCF-bearing space the Level 1 entry gave up,
   so the combined space is the pre-split space. Every printed
   key is expanded independently at grid points (never the
   generator's formulas); no distractor may equal the polynomial
   or another option.
     node tests/check-diff-squares-split-1201.js */
const fs = require("fs");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
let pass = 0, fail = 0;
function ok(c, n) { if (c) pass++; else { fail++; console.log("FAIL: " + n); } }
global.window = {};
const built = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...built.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-1201.js", "utf8"));

const evCache = {};
function ev(tex, x, y) {
  if (!evCache[tex]) {
    let s = tex.replace(/^\\\(|\\\)$/g, "").replace(/\s+/g, "");
    s = s.replace(/\^(\d+)/g, "**$1");
    s = s.replace(/(\d)([xy(])/g, "$1*$2").replace(/(\))([(\dxy])/g, "$1*$2")
         .replace(/([xy])(\()/g, "$1*$2").replace(/([xy])([xy])/g, "$1*$2");
    evCache[tex] = Function("x", "y", "return (" + s + ");");
  }
  return evCache[tex](x, y);
}
const GRID = [[0,0],[1,2],[2,-1],[-3,1],[3,3],[-1,-2]];
function sig(tex) { return GRID.map(p => ev(tex, p[0], p[1])).join(","); }
function polyOf(q) { return q.prompt.match(/\\\((.+?)\\\) completely/)[1]; }
function checkQ(q, label) {
  const poly = polyOf(q), ps = sig(poly);
  let good = q.options.length === 4 && sig(q.options[q.correct]) === ps;
  const seen = new Set();
  q.options.forEach((o, i) => {
    const s = sig(o);
    if (seen.has(s)) good = false;
    seen.add(s);
    if (i !== q.correct && s === ps) good = false;
  });
  if (!good) console.log("BAD DEAL", label, q.prompt, q.options, q.correct);
  return good;
}
function gcd(a, b) { while (b) { const t = a % b; a = b; b = t; } return a; }

/* Exhaustive helper enumeration over both entries' ranges. */
const l1Prompts = new Set(), gcfPrompts = new Set();
let l1Deals = 0, gcfDeals = 0, allGood = true;
for (const v of ["x", "y"]) for (let a = 1; a <= 5; a++) for (let b = 1; b <= 9; b++) {
  const q = u3DiffSquaresQ("pure", a, b, v);
  allGood = checkQ(q, "pure " + v + a + "," + b) && allGood;
  if (gcd(a, b) === 1) { l1Prompts.add(q.prompt); l1Deals++;
    if (/greatest common factor/.test(q.solution)) allGood = false;
  } else { gcfPrompts.add(q.prompt); gcfDeals++;
    if (!/First remove the greatest common factor/.test(q.solution)) allGood = false; }
}
for (let a = 1; a <= 4; a++) for (let b = 1; b <= 6; b++) {
  const q = u3DiffSquaresQ("twovar", a, b, "x");
  allGood = checkQ(q, "twovar " + a + "," + b) && allGood;
  if (gcd(a, b) === 1) { l1Prompts.add(q.prompt); l1Deals++;
    if (/greatest common factor/.test(q.solution)) allGood = false;
  } else { gcfPrompts.add(q.prompt); gcfDeals++;
    if (!/First remove the greatest common factor/.test(q.solution)) allGood = false; }
}
ok(allGood, "exhaustive helper deals: keys expand to the stem, no equal options, GCF step exactly when a GCF exists");
ok(l1Prompts.size === 82 && gcfPrompts.size === 32,
   "pre-split space splits 82 coprime / 32 GCF prompts, saw " + l1Prompts.size + "/" + gcfPrompts.size);
ok([...l1Prompts].every(p => !gcfPrompts.has(p)), "the two halves are disjoint");

/* The Level 2 sibling's original monic family, expected prompts. */
const monicPrompts = new Set();
for (const v of ["x", "y"]) for (let g = 2; g <= 7; g++) for (let a = 2; a <= 6; a++)
  monicPrompts.add("Factor the polynomial \\(" + u3PC([g, 0, -g * a * a], v) + "\\) completely.");
ok(monicPrompts.size === 60, "original monic family is 60 prompts, saw " + monicPrompts.size);
const overlap = [...gcfPrompts].filter(p => monicPrompts.has(p));
console.log("GCF prompts already reachable in the old sibling: " + overlap.length + " of 32");

/* Drive the actual entries. */
function sweep(id, n) {
  const e = BANK.find(e => e.id === id), prompts = new Set();
  let good = true, gcfSeen = 0;
  for (let i = 0; i < n; i++) {
    const q = e.gen();
    prompts.add(q.prompt);
    if (!checkQ(q, id)) good = false;
    if (/greatest common factor|share a common factor/.test(q.solution)) gcfSeen++;
  }
  return { prompts, good, gcfSeen, e };
}
const L1 = sweep("u3-diff-squares", 40000);
ok(L1.e.level === 1 && L1.good, "L1 entry: 40000 deals clean");
ok(L1.gcfSeen === 0, "L1 entry never needs a GCF step, saw " + L1.gcfSeen);
ok(L1.prompts.size === 82 && [...L1.prompts].every(p => l1Prompts.has(p)),
   "L1 entry deals exactly the 82 coprime prompts, saw " + L1.prompts.size);
const L2 = sweep("u3-diff-squares-gcf", 90000);
const wantL2 = new Set([...monicPrompts, ...gcfPrompts]);
ok(L2.e.level === 2 && L2.good, "L2 entry: 90000 deals clean");
ok(L2.gcfSeen === 90000, "every L2 deal carries a common-factor step, saw " + L2.gcfSeen);
ok(L2.prompts.size === wantL2.size && [...L2.prompts].every(p => wantL2.has(p)),
   "L2 entry deals exactly monic + given-up GCF space (" + wantL2.size + " prompts), saw " + L2.prompts.size);
ok([...gcfPrompts].every(p => L2.prompts.has(p)) && [...l1Prompts].every(p => L1.prompts.has(p)),
   "combined L1+L2 space contains the whole 114-prompt pre-split space, nothing lost");
console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
