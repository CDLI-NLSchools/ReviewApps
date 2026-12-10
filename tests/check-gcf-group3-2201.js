#!/usr/bin/env node
/* u3-pk-gcf group 3 retest (Dec 10, 2026).
   The stem never says "fully", but Jason's Dec 10 ruling is that a
   bare factoring stem carries the full-factorization expectation,
   and a question only meant to check the greatest common factor
   guards the remaining polynomial unfactorable by construction.
   Before the guard, 100 of the 724 primitive remainder triples in
   the entry's ranges factored further over the integers (for
   example x^2 + 5x + 6 left in the brackets), and the old
   partial-factor distractor expanded to the key itself. This check
   drives the actual generator through every surviving parameter
   combination (queued ri/pick), parses the PRINTED stem, options
   and solution equations with an independent evaluator (never the
   generator's formulas), and confirms: the key expands to the
   stem, the front factor is the stem's full greatest common factor
   (coefficient and x power), the bracket is primitive and does not
   factor over the integers (discriminant not a perfect square),
   exactly four options with no two algebraically equal, the key
   in bold in the solution, and every equation displayed in the
   solution is true. A random deal sweep follows, which also
   exercises every distractor shuffle. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
let fails = 0, checks = 0;
function bad(m){ fails++; if (fails <= 15) console.log("FAIL " + m); }
function ok(c, m){ checks++; if (!c) bad(m); }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-2201"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-2201.js", "utf8"));
const entry = BANK.find(e => e.id === "u3-pk-gcf");
if (!entry) { console.log("FAIL entry missing"); process.exit(1); }
ok(entry.level === 2 && entry.unit === 3, "level and unit unchanged");

/* --- independent evaluator for printed TeX algebra in x --- */
function evaluate(tex, x){
  let s = tex.replace(/\\times/g, "*").replace(/\\cdot/g, "*").replace(/\s+/g, "")
             .replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0;
  const peek = () => s[i];
  function expr(){
    let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; const t = term(); v = op === "+" ? v + t : v - t; }
    return v;
  }
  function term(){
    let v = factor();
    for (;;){
      if (peek() === "*"){ i++; v *= factor(); }
      else if (peek() !== undefined && /[0-9x(]/.test(peek())) v *= factor();
      else break;
    }
    return v;
  }
  function factor(){
    if (peek() === "-"){ i++; return -factor(); }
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
    if (s[i++] === "x") return x;
    throw new Error("bad token in " + tex);
  }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
const GRID = [-3, -2, -1, 0, 1, 2, 3, 5];
const sig = tex => GRID.map(x => evaluate(tex, x)).join(",");
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a; };
/* coefficients (constant first, degree at most 5) of a printed
   polynomial, recovered from its values alone by elimination */
function coeffs(tex){
  const n = 6, M = [];
  for (let r = 0; r < n; r++){
    const x = r - 2, row = [];
    for (let c = 0; c < n; c++) row.push(Math.pow(x, c));
    row.push(evaluate(tex, x)); M.push(row);
  }
  for (let c = 0; c < n; c++){
    let p = c; while (Math.abs(M[p][c]) < 1e-9) p++;
    const t = M[c]; M[c] = M[p]; M[p] = t;
    for (let r = 0; r < n; r++){
      if (r === c) continue;
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  return M.map((row, i) => Math.round(row[n] / row[i]));
}
function checkDeal(q, label){
  const stemM = q.prompt.match(/terms of \\\((.*?)\\\), and express/);
  ok(!!stemM, label + " stem shape: " + q.prompt);
  if (!stemM) return;
  const stem = stemM[1];
  ok(q.options.length === 4, label + " four options, saw " + q.options.length);
  const key = q.options[q.correct];
  ok(sig(key) === sig(stem), label + " key expands to stem: " + stem + " vs " + key);
  const seen = new Set();
  q.options.forEach(o => {
    ok(!seen.has(sig(o)), label + " no equal-value options, duplicate " + o + " in " + q.prompt);
    seen.add(sig(o));
  });
  /* front factor and bracket, read off the printed key */
  const km = key.replace(/\s+/g, "").match(/^\\\((\d*(?:x(?:\^\d+)?)?)\((.*)\)\\\)$/);
  ok(!!km, label + " key is front times one bracket: " + key);
  if (!km) return;
  const fm = km[1].match(/^(\d*)(x(?:\^(\d+))?)?$/);
  const frontN = fm[1] === "" ? 1 : parseInt(fm[1], 10);
  const frontP = fm[2] ? (fm[3] ? parseInt(fm[3], 10) : 1) : 0;
  const sc = coeffs(stem), nz = sc.map((c, i) => [c, i]).filter(t => t[0] !== 0);
  ok(frontN === nz.reduce((g, t) => gcd(g, t[0]), 0),
     label + " front coefficient " + frontN + " is the stem coefficient GCF of " + stem);
  ok(frontP === Math.min(...nz.map(t => t[1])),
     label + " front x power " + frontP + " is the stem's lowest x power in " + stem);
  const bc = coeffs(km[2]); /* [C, B, A, 0, 0, 0] */
  ok(bc[2] > 0 && bc.slice(3).every(c => c === 0) && bc[0] !== 0 && bc[1] !== 0,
     label + " bracket is a quadratic with all terms present: " + km[2]);
  ok(gcd(gcd(bc[2], bc[1]), bc[0]) === 1, label + " bracket primitive: " + km[2]);
  const D = bc[1] * bc[1] - 4 * bc[2] * bc[0], s = Math.round(Math.sqrt(D));
  ok(!(D >= 0 && s * s === D), label + " bracket does not factor over the integers: " + km[2] + " (D = " + D + ")");
  ok(q.solution.includes("<b>" + key + "</b>"), label + " key in bold in the solution");
  ok(q.solution.includes("does not factor further over the integers"),
     label + " solution states the bracket goes no further");
  /* every equation displayed in the solution is true */
  const eqs = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m => m[1]
      .replace(/\\begin\{aligned\}|\\end\{aligned\}/g, "").replace(/&/g, ""))
    .concat([...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m => m[1]).filter(t => t.includes("=")));
  ok(eqs.length >= 1, label + " solution displays its factorization equation");
  eqs.forEach(eq => {
    const parts = eq.split("=").map(p => p.trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution equation true: " + eq);
  });
  return { stem, bc };
}

/* --- exhaustive: queued ri/pick through the actual generator --- */
const realRi = ri, realPick = pick, realRandom = Math.random;
let riQ = [], pickQ = [];
ri = function(a, b){ if (!riQ.length) throw new Error("ri queue empty"); const v = riQ.shift();
  if (v < a || v > b) throw new Error("queued ri " + v + " outside " + a + ".." + b); return v; };
pick = function(arr){ if (!pickQ.length) throw new Error("pick queue empty"); const v = pickQ.shift();
  if (!arr.includes(v)) throw new Error("queued pick " + v + " not in " + arr); return v; };
Math.random = function(){ return 0.42; };

/* the parameter space, stated from the entry's ranges alone */
const triples = [], factorable = [];
for (let A = 1; A <= 6; A++) for (let B = -6; B <= 6; B++) for (let C = -6; C <= 6; C++){
  if (!B || !C || gcd(gcd(A, B), C) !== 1) continue;
  const D = B * B - 4 * A * C, s = Math.round(Math.sqrt(D));
  (D >= 0 && s * s === D ? factorable : triples).push([A, B, C]);
}
ok(triples.length + factorable.length === 724 && factorable.length === 100 && triples.length === 624,
   "724 primitive triples, 100 factorable and now redrawn, 624 kept; saw " +
   (triples.length + factorable.length) + "/" + factorable.length + "/" + triples.length);
for (let i = 0; i < 3; i++)
  ok(new Set(triples.map(t => t[i])).size === (i === 0 ? 6 : 12),
     "every value of " + "ABC"[i] + " still dealt after the guard");
const gcfCombos = [];
for (let gp = 0; gp <= 2; gp++) for (const gn of (gp === 0 ? [2,3,4,5,6,7] : [1,2,3,4,5,6])) gcfCombos.push([gp, gn]);
let deals = 0; const prompts = new Set();
for (const [gp, gn] of gcfCombos) for (const [A, B, C] of triples){
  riQ = gp === 0 ? [gp, gn, A, B, C] : [gp, A, B, C];
  pickQ = gp === 0 ? [] : [gn];
  const q = entry.gen();
  ok(riQ.length === 0 && pickQ.length === 0, "queues consumed exactly, no redraw on a kept triple");
  prompts.add(q.prompt);
  checkDeal(q, "gp=" + gp + " gn=" + gn + " A=" + A + " B=" + B + " C=" + C);
  deals++;
}
ok(deals === 18 * 624, "exhaustive deals 18 GCF combinations x 624 triples, saw " + deals);
console.log("exhaustive: " + deals + " deals, " + prompts.size + " distinct prompts");
ri = realRi; pick = realPick; Math.random = realRandom;

/* --- random sweep through the real ri/pick and shuffles --- */
let sweep = 0; const sweepPrompts = new Set(), brackets = new Set();
for (let n = 0; n < 30000; n++){
  const q = entry.gen(); const got = checkDeal(q, "sweep " + n); sweep++;
  sweepPrompts.add(q.prompt);
  if (got) brackets.add(got.bc.slice(0, 3).join(","));
}
ok(brackets.size === 624, "sweep reaches all 624 kept brackets, saw " + brackets.size);
console.log("random sweep: " + sweep + " deals, " + sweepPrompts.size + " distinct prompts, " +
            brackets.size + " distinct brackets");
console.log(checks + " checks, " + fails + " failures");
process.exit(fails ? 1 : 0);
