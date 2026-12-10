#!/usr/bin/env node
/* u3-factor-trinomial GCF check (Dec 10, 2026), extended the same
   day for the level split.
   The difference-of-squares family dealt A, B in 2..9 independently and
   keyed (Ax - By)(Ax + By), so 26 of 64 pairs left g^2 inside the
   factors. Jason's ruling: fully factored includes the GCF factored
   out as the first step. His criterion the same day: factoring a GCF
   and then a difference of squares moves an item from Level 1 to
   Level 2, so the GCF-bearing pairs now deal from
   u3-factor-diff-squares-gcf (Level 2) and u3-factor-trinomial
   (Level 1) keeps the monic family and the coprime pairs.
   This check drives the actual generators through
   every parameter combination of all three spaces (queued ri/pick/random),
   parses the PRINTED stem, options and solution equations with an
   independent recursive-descent evaluator (never the generator's
   formulas), and confirms: the key expands to the stem, the GCF is
   fully extracted and the remaining factors are primitive, linear and
   nonconstant, exactly four options, no distractor algebraically
   equal to the original or another option, the difference-of-squares
   solution opens with the GCF step or check, and every equation
   displayed in the solution is true. It also pins the split itself:
   no Level 1 difference of squares carries a coefficient GCF, every
   Level 2 deal does, the two prompt spaces are disjoint and together
   are exactly the 128 prompts the family dealt before the split, the
   monic space is untouched, and the new entry's registration matches
   the unit's Level 2 factoring entries. A random deal sweep of both
   entries follows.
     node tests/check-factor-trinomial-2200.js */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
let fails = 0, checks = 0;
function bad(m){ fails++; if (fails <= 15) console.log("FAIL " + m); }
function ok(c, m){ checks++; if (!c) bad(m); }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-2200"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-2200.js", "utf8"));
const entry = BANK.find(e => e.id === "u3-factor-trinomial");
const entry2 = BANK.find(e => e.id === "u3-factor-diff-squares-gcf");
if (!entry || !entry2) { console.log("FAIL entry missing"); process.exit(1); }
/* registration of the split (December 10, 2026) */
ok(entry.level === 1 && entry.unit === 3 && entry.indicators.join() === "3.15", "u3-factor-trinomial stays Unit 3, 3.15, Level 1");
ok(entry2.level === 2 && entry2.unit === 3 && entry2.indicators.join() === "3.15" && !entry2.pkFlag,
   "u3-factor-diff-squares-gcf is Unit 3, 3.15, Level 2, regular");
ok((window.__BANK_CRMARKS || {})["u3-factor-diff-squares-gcf"] === 2, "split entry carries 2 CR marks, like its Level 2 factoring siblings");
ok((window.__BANK_BIMODAL || {})["u3-factor-diff-squares-gcf"] === "b", "split entry is bimodal class b, like its Level 2 factoring siblings");
ok(/December 10, 2026 criterion/.test((window.__BANK_LEVELBASIS || {})["u3-factor-diff-squares-gcf"] || ""),
   "split entry LEVELBASIS cites Jason's December 10, 2026 criterion");

/* --- independent evaluator for printed TeX algebra in x, y, u, v --- */
function evaluate(tex, env){
  let s = tex.replace(/\\times/g, "*").replace(/\\cdot/g, "*").replace(/\s+/g, "")
             .replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0;
  function peek(){ return s[i]; }
  function expr(){
    let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; const t = term(); v = op === "+" ? v + t : v - t; }
    return v;
  }
  function term(){
    let v = factor();
    for (;;){
      if (peek() === "*"){ i++; v *= factor(); }
      else if (peek() !== undefined && /[0-9a-z(]/.test(peek())) v *= factor(); /* implicit */
      else break;
    }
    return v;
  }
  function factor(){
    if (peek() === "-"){ i++; return -factor(); } /* sign outside the power: -x^2 is -(x^2) */
    if (peek() === "+"){ i++; return factor(); }
    let v = base();
    if (peek() === "^"){ i++; v = Math.pow(v, base()); }
    return v;
  }
  function base(){
    if (peek() === "-"){ i++; return -base(); }
    if (peek() === "+"){ i++; return base(); }
    if (peek() === "("){ i++; const v = expr(); if (s[i++] !== ")") throw new Error("paren in " + tex); return v; }
    let m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i));
    if (m){ i += m[0].length; return parseFloat(m[0]); }
    const c = s[i++];
    if (c in env) return env[c];
    throw new Error("bad token " + c + " in " + tex);
  }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
const GRID = [];
for (const x of [-2, 0, 1, 3]) for (const y of [-1, 0, 2, 4]) GRID.push({x, y, u: x + 2, v: y - 1});
const sig = tex => GRID.map(e => evaluate(tex, e)).join(",");
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a || 1; };
/* coefficient GCF of a printed degree-2 polynomial, by finite differences */
function coeffGcf(tex){
  const f = (x, y) => evaluate(tex, {x, y, u: 0, v: 0});
  const c00 = f(0,0);
  const cx2 = (f(1,0) - 2*c00 + f(-1,0)) / 2, cx = (f(1,0) - f(-1,0)) / 2;
  const cy2 = (f(0,1) - 2*c00 + f(0,-1)) / 2, cy = (f(0,1) - f(0,-1)) / 2;
  const cxy = f(1,1) - cx2 - cx - cy2 - cy - c00;
  return [cx2, cx, cy2, cy, cxy, c00].reduce((g, c) => gcd(g, Math.round(c)), 0) || 1;
}
/* split "16(x - 1)(x + 1)" / "(x-1)(x+1)" / "x(x+1)" into front text + bracket texts */
function splitFactors(tex){
  let s = tex.replace(/\s+/g, "").replace(/\\\(|\\\)/g, "");
  const brackets = []; let front = "", i = 0;
  while (i < s.length){
    if (s[i] === "("){
      let depth = 0, j = i;
      for (; j < s.length; j++){ if (s[j] === "(") depth++; else if (s[j] === ")" && --depth === 0) break; }
      brackets.push(s.slice(i + 1, j)); i = j + 1;
    } else { front += s[i]; i++; }
  }
  return { front, brackets };
}

function checkDeal(q, label){
  const stemM = q.prompt.match(/\\\(([\s\S]*?)\\\)/);
  ok(!!stemM, label + " stem expression found: " + q.prompt);
  if (!stemM) return;
  const stem = stemM[1], stemSig = sig(stem);
  ok(q.options.length === 4, label + " four options, saw " + q.options.length + " " + q.prompt);
  const key = q.options[q.correct];
  ok(sig(key) === stemSig, label + " key expands to stem: " + stem + " vs " + key);
  const seen = new Set();
  q.options.forEach((o, idx) => {
    const sg = sig(o);
    ok(!seen.has(sg), label + " duplicate option value " + o + " in " + q.prompt);
    seen.add(sg);
    if (idx !== q.correct) ok(sg !== stemSig, label + " distractor equals original: " + o);
  });
  /* key fully factored: front coefficient is the stem's coefficient GCF
     (a bare x front, from a zero root, cannot occur here: roots and
     B are nonzero), brackets primitive, linear, nonconstant */
  const { front, brackets } = splitFactors(key);
  ok(/^\d*$/.test(front), label + " numeric front factor in " + key);
  const frontN = front === "" ? 1 : parseInt(front, 10);
  ok(frontN === coeffGcf(stem), label + " front " + frontN + " = coefficient GCF " + coeffGcf(stem) + " of " + stem);
  ok(brackets.length === 2, label + " two brackets in " + key);
  brackets.forEach(b => {
    ok(coeffGcf(b) === 1, label + " bracket primitive: (" + b + ") in " + key);
    ok(!/\^/.test(b), label + " bracket linear: (" + b + ")");
    ok(/[xy]/.test(b), label + " bracket nonconstant: (" + b + ")");
  });
  /* every equation displayed in the solution is true */
  const eqs = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m => m[1])
    .concat([...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m => m[1]).filter(t => t.includes("=")));
  eqs.forEach(eq => {
    const parts = eq.split("=").map(p => p.trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution equation true: " + eq);
  });
  return { stem, key };
}

/* --- exhaustive: queued ri/pick/random through the actual generator --- */
const realRi = ri, realPick = pick, realRandom = Math.random;
let riQ = [], pickQ = [], randQ = [];
ri = function(a, b){ if (!riQ.length) throw new Error("ri queue empty"); const v = riQ.shift();
  if (v < a || v > b) throw new Error("queued ri " + v + " outside " + a + ".." + b); return v; };
pick = function(arr){ if (!pickQ.length) throw new Error("pick queue empty"); const v = pickQ.shift();
  if (!arr.includes(v)) throw new Error("queued pick " + v + " not in " + arr); return v; };
Math.random = function(){ return randQ.length ? randQ.shift() : 0.42; };

let monicDeals = 0, diffDeals = 0, gcfDeals = 0;
const monicPrompts = new Set(), l1Prompts = new Set(), l2Prompts = new Set();
for (let r1 = -9; r1 <= 9; r1++) for (let r2 = -9; r2 <= 9; r2++){
  if (r1 === 0 || r2 === 0) continue;
  pickQ = ["monic"]; riQ = [r1, r2]; randQ = [];
  const q = entry.gen(); monicPrompts.add(q.prompt);
  checkDeal(q, "monic r1=" + r1 + " r2=" + r2);
  monicDeals++;
}
ok(monicDeals === 324 && monicPrompts.size === 171,
   "monic space untouched: 324 ordered root pairs, 171 distinct prompts, saw " + monicDeals + "/" + monicPrompts.size);
/* the pre-split difference-of-squares space, stated from its
   parameter ranges alone: square roots 2..9, one variable or two */
const preSplit = new Set();
for (let A = 2; A <= 9; A++) for (let B = 2; B <= 9; B++) for (const twoVar of [true, false])
  preSplit.add("Factor fully: \\(" + (A*A) + "x^2 - " + (B*B) + (twoVar ? "y^2" : "") + "\\)");
ok(preSplit.size === 128, "pre-split space is 128 prompts, saw " + preSplit.size);
for (let A = 2; A <= 9; A++) for (let B = 2; B <= 9; B++) for (const twoVar of [true, false]){
  const d = gcd(A, B) ** 2;
  const label = (d > 1 ? "L2 gcf" : "L1 diffsq") + " A=" + A + " B=" + B + " twoVar=" + twoVar;
  let q;
  if (d > 1){ pickQ = []; riQ = [A, B]; randQ = [twoVar ? 0.25 : 0.75]; q = entry2.gen(); l2Prompts.add(q.prompt); gcfDeals++; }
  else { pickQ = ["diffsq"]; riQ = [A, B]; randQ = [twoVar ? 0.25 : 0.75]; q = entry.gen(); l1Prompts.add(q.prompt); diffDeals++; }
  const got = checkDeal(q, label);
  ok(q.prompt.startsWith("Factor fully:"), label + " stem says Factor fully: " + q.prompt);
  if (got) ok(coeffGcf(got.stem) === d, label + " printed stem coefficient GCF is " + d + ", saw " + coeffGcf(got.stem));
  if (d > 1) ok(q.solution.startsWith("First factor out the greatest common factor."), label + " solution opens with GCF step");
  else ok(q.solution.startsWith("First check for a greatest common factor:"), label + " solution opens with GCF check");
}
ok(diffDeals === 76 && gcfDeals === 52, "split sizes 76 coprime / 52 GCF, saw " + diffDeals + "/" + gcfDeals);
ok(l1Prompts.size === 76 && l2Prompts.size === 52, "distinct prompts 76 / 52, saw " + l1Prompts.size + "/" + l2Prompts.size);
ok([...l1Prompts].every(p => !l2Prompts.has(p)), "the two halves are disjoint");
ok([...preSplit].every(p => l1Prompts.has(p) || l2Prompts.has(p)) &&
   [...l1Prompts, ...l2Prompts].every(p => preSplit.has(p)),
   "combined space is exactly the pre-split 128 prompts, nothing lost and nothing added");
ri = realRi; pick = realPick; Math.random = realRandom;

/* --- random sweeps through the real ri/pick --- */
let sweep = 0, sweepMonic = 0, sweepL1Diff = 0, sweep2 = 0, sweep2TwoVar = 0;
const seenL1 = new Set(), seenL2 = new Set();
for (let n = 0; n < 20000; n++){
  const q = entry.gen(); const got = checkDeal(q, "L1 sweep " + n); sweep++;
  if (q.prompt.startsWith("Factor fully:")){
    sweepL1Diff++; seenL1.add(q.prompt);
    if (got) ok(coeffGcf(got.stem) === 1, "L1 sweep difference of squares carries no GCF: " + q.prompt);
  } else sweepMonic++;
}
for (let n = 0; n < 20000; n++){
  const q = entry2.gen(); const got = checkDeal(q, "L2 sweep " + n); sweep2++; seenL2.add(q.prompt);
  if (/y\^2/.test(q.prompt)) sweep2TwoVar++;
  if (got) ok(coeffGcf(got.stem) > 1, "L2 sweep deal carries a GCF: " + q.prompt);
  ok(q.solution.startsWith("First factor out the greatest common factor."), "L2 sweep solution opens with the GCF step");
}
ok(seenL1.size === 76 && seenL2.size === 52,
   "sweeps reach every prompt of both halves, saw " + seenL1.size + "/76 and " + seenL2.size + "/52");
ok(Math.abs(sweepMonic / sweep - 0.5) < 0.03,
   "Level 1 family coin unchanged, monic share " + (sweepMonic / sweep).toFixed(3));
ok(Math.abs(sweep2TwoVar / sweep2 - 0.5) < 0.03,
   "Level 2 two-variable coin half and half, share " + (sweep2TwoVar / sweep2).toFixed(3));

console.log("u3-factor-trinomial + u3-factor-diff-squares-gcf: " + monicDeals + " monic + " + diffDeals +
  " coprime + " + gcfDeals + " GCF exhaustive deals, " +
  sweep + " + " + sweep2 + " random deals (monic share " + (sweepMonic / sweep).toFixed(3) +
  ", Level 2 two-variable share " + (sweep2TwoVar / sweep2).toFixed(3) + "), " +
  checks + " checks, " + fails + " failures");
process.exit(fails ? 1 : 0);
