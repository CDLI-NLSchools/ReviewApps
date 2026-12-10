#!/usr/bin/env node
/* u3-func-diff-completely const-family GCF check (Dec 10, 2026).
   Usage: node verify-u3-func-diff-completely.js [bank-u3.js] [--report-only]

   Drives the ACTUAL generator through every parameter combination of all
   three families (queued ri/pick), then a 30000-deal random sweep through
   the real ri/pick. Everything mathematical is read back off the PRINTED
   prompt, options and solution with an independent recursive-descent
   evaluator, never the generator's formulas.

   Degree: stems and options are quartic (degree at most 4 in x and at
   most 4 in y), so identity needs at least 5 distinct points per
   variable. The bank's u3PolySig grid (4 x-points) is NOT enough here.
   This check compares exact values on a 6 x 6 grid, and recovers exact
   integer coefficients by separable interpolation at 5 points per
   variable for the GCF / primitivity / irreducibility tests.

   Checked on every deal, all families: four options; key expands to the
   stem; front coefficient equals the stem's coefficient GCF; three
   brackets, each primitive, degrees 1, 1, 2; the quadratic bracket is a
   positive sum of an x^2 term and a y^2 or constant term only (so it has
   no factorisation over the integers, indeed none over the reals);
   every equation displayed in the solution (display chains and inline)
   is true; const solutions open with the GCF step or GCF check.

   Equal-value distractors are a FAILURE in the repaired const family.
   In the untouched std/scaled families they are tallied and printed,
   not failed: those families were left alone on instruction, and their
   stage-1 / partly-factored options are equal in value to the key by
   construction (incomplete factorisations). See the report. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
const BANKFILE = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : __dirname + "/../banks/math-2200/bank-u3.js";
const REPORT_ONLY = process.argv.includes("--report-only");
let fails = 0, checks = 0;
function bad(m){ fails++; if (fails <= 20) console.log("FAIL " + m); }
function ok(c, m){ checks++; if (!c) bad(m); }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-2200"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(BANKFILE, "utf8"));
const entry = BANK.find(e => e.id === "u3-func-diff-completely");
if (!entry) { console.log("FAIL entry missing"); process.exit(1); }
console.log("bank under test: " + BANKFILE);

/* --- independent evaluator for printed TeX algebra in x, y --- */
function evaluate(tex, env){
  let s = tex.replace(/\\left|\\right/g, "").replace(/\\times/g, "*").replace(/\\cdot/g, "*")
             .replace(/\s+/g, "")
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
      else if (peek() !== undefined && /[0-9a-z(]/.test(peek())) v *= factor();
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
    const c = s[i++];
    if (c in env) return env[c];
    throw new Error("bad token " + c + " in " + tex);
  }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
/* degree at most 4 in each variable: 5 points per variable would settle
   identity, 6 are used */
const XS = [-3, -2, 0, 1, 3, 4], YS = [-2, -1, 0, 2, 3, 5];
const GRID = [];
for (const x of XS) for (const y of YS) GRID.push({x, y});
const sigCache = new Map();
function sig(tex){
  if (!sigCache.has(tex)) sigCache.set(tex, GRID.map(e => evaluate(tex, e)).join(","));
  return sigCache.get(tex);
}
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a; };

/* exact coefficients, degree at most 4 per variable, by separable
   interpolation of printed-text values at 5 points per variable */
function solve5(pts, vals){
  const n = 5, M = pts.map((p, r) => [0,1,2,3,4].map(k => Math.pow(p, k)).concat(vals[r]));
  for (let c = 0; c < n; c++){
    let piv = c; for (let r = c; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
    [M[c], M[piv]] = [M[piv], M[c]];
    for (let r = 0; r < n; r++) if (r !== c){ const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
  }
  return M.map((row, r) => row[n] / row[r]);
}
const coeffCache = new Map();
function coeffs(tex){ /* Map "xdeg,ydeg" -> nonzero integer coefficient */
  if (coeffCache.has(tex)) return coeffCache.get(tex);
  const P = [-2, -1, 0, 1, 2];
  const byY = P.map(y => solve5(P, P.map(x => evaluate(tex, {x, y})))); /* byY[yi][xdeg] */
  const out = new Map();
  for (let xd = 0; xd < 5; xd++){
    const col = solve5(P, P.map((y, yi) => byY[yi][xd]));
    col.forEach((c, yd) => {
      if (Math.abs(c - Math.round(c)) > 1e-6) throw new Error("non-integer coeff " + c + " in " + tex);
      if (Math.round(c) !== 0) out.set(xd + "," + yd, Math.round(c));
    });
  }
  coeffCache.set(tex, out);
  return out;
}
const coeffGcf = tex => [...coeffs(tex).values()].reduce((g, c) => gcd(g, c), 0) || 1;
const totalDeg = tex => Math.max(...[...coeffs(tex).keys()].map(k => k.split(",").reduce((a, b) => +a + +b, 0)));

function splitFactors(tex){
  let s = tex.replace(/\\left|\\right/g, "").replace(/\s+/g, "").replace(/\\\(|\\\)/g, "");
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

const stats = {};
function stat(fam){
  return stats[fam] || (stats[fam] = { deals: 0, stems: new Set(), keys: new Set(), gcfDeals: 0,
    incompleteKeys: 0, equalDistractorDeals: 0, equalDistractorOptions: 0, duplicateValueDeals: 0 });
}

function checkDeal(q, label, tally){
  const fam = q._p.fam;
  const stemM = q.prompt.match(/\\\(([\s\S]*?)\\\)/);
  ok(!!stemM, label + " stem found: " + q.prompt);
  if (!stemM) return;
  const stem = stemM[1], stemSig = sig(stem), stemGcf = coeffGcf(stem);
  ok(q.options.length === 4, label + " four options, saw " + q.options.length + " " + q.prompt);
  ok(new Set(q.options).size === q.options.length, label + " option strings distinct");
  const key = q.options[q.correct];
  ok(sig(key) === stemSig, label + " key expands to stem: " + stem + " vs " + key);

  const optSigs = q.options.map(sig);
  const eqDistr = q.options.filter((o, idx) => idx !== q.correct && optSigs[idx] === stemSig);
  const dupValues = new Set(optSigs).size !== optSigs.length;
  if (fam === "const"){
    ok(eqDistr.length === 0, label + " const distractor equal in value to key: " + eqDistr.join(" | ") + " for " + stem);
    ok(!dupValues, label + " const option values pairwise distinct for " + stem);
  }

  /* completeness, off the printed key alone */
  const { front, brackets } = splitFactors(key);
  ok(/^\d*$/.test(front), label + " numeric front factor in " + key);
  const frontN = front === "" ? 1 : parseInt(front, 10);
  let complete = frontN === stemGcf && brackets.length === 3;
  ok(frontN === stemGcf, label + " front " + frontN + " = stem coefficient GCF " + stemGcf + " in " + key + " for " + stem);
  ok(brackets.length === 3, label + " three brackets in " + key);
  const degs = brackets.map(totalDeg).sort();
  ok(JSON.stringify(degs) === "[1,1,2]", label + " bracket degrees 1,1,2 in " + key + " saw " + degs);
  brackets.forEach(b => {
    const prim = coeffGcf(b) === 1;
    if (!prim) complete = false;
    ok(prim, label + " bracket primitive: (" + b + ") in " + key + " for " + stem);
    ok(/[xy]/.test(b), label + " bracket nonconstant: (" + b + ")");
  });
  const quad = brackets.find(b => totalDeg(b) === 2);
  if (quad){
    const c = coeffs(quad), ks = [...c.keys()].sort();
    const sumOfSquares = c.size === 2 && c.get("2,0") > 0 &&
      (c.get("0,0") > 0 || c.get("0,2") > 0) && ks.every(k => ["2,0","0,0","0,2"].includes(k));
    if (!sumOfSquares) complete = false;
    ok(sumOfSquares, label + " quadratic bracket is a positive sum of squares, irreducible over the integers: (" + quad + ")");
  } else complete = false;

  if (fam === "const"){
    ok(q.prompt.startsWith("Factor completely:"), label + " stem says Factor completely:");
    if (stemGcf > 1) ok(q.solution.startsWith("First factor out the greatest common factor."),
      label + " solution opens with the GCF step for " + stem);
    else ok(q.solution.startsWith("First check for a greatest common factor:"),
      label + " solution opens with the GCF check for " + stem);
    ok(q.solution.includes("<b>" + key + "</b>"), label + " key bold in solution");
  }

  /* every equation displayed in the solution is true: display chains
     (aligned rows joined) and inline equations */
  const chains = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m =>
      m[1].replace(/\\begin\{aligned\}|\\end\{aligned\}/g, "").replace(/&/g, "").split(/\\\\/).join(" "))
    .concat([...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m => m[1]).filter(t => t.includes("=")));
  ok(chains.length >= 2, label + " solution displays equations, saw " + chains.length);
  chains.forEach(eq => {
    const parts = eq.split("=").map(p => p.trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution equation true: " + eq);
  });

  if (tally){
    const st = stat(fam);
    st.deals++; st.stems.add(stem); st.keys.add(key);
    if (stemGcf > 1) st.gcfDeals++;
    if (!complete) st.incompleteKeys++;
    if (eqDistr.length) { st.equalDistractorDeals++; st.equalDistractorOptions += eqDistr.length; }
    if (dupValues) st.duplicateValueDeals++;
  }
  return { stem, key, stemGcf };
}

/* --- exhaustive: queued ri/pick through the actual generator --- */
const realRi = ri, realPick = pick, realRandom = Math.random;
let riQ = [], pickQ = [];
ri = function(a, b){ if (!riQ.length) throw new Error("ri queue empty"); const v = riQ.shift();
  if (v < a || v > b) throw new Error("queued ri " + v + " outside " + a + ".." + b); return v; };
pick = function(arr){ if (!pickQ.length) throw new Error("pick queue empty"); const v = pickQ.shift();
  const hit = arr.find(e => JSON.stringify(e) === JSON.stringify(v));
  if (hit === undefined) throw new Error("queued pick " + JSON.stringify(v) + " not in " + JSON.stringify(arr));
  return hit; };
Math.random = function(){ return 0.42; };

const constRows = [];
for (let s1 = 2; s1 <= 4; s1++) for (let s2 = 2; s2 <= 6; s2++){
  pickQ = ["const"]; riQ = [s1, s2];
  const q = entry.gen();
  const r = checkDeal(q, "const s1=" + s1 + " s2=" + s2, true);
  constRows.push("  const s1=" + s1 + " s2=" + s2 + "  stem GCF " + r.stemGcf + "  " +
    r.stem + "  ->  " + r.key.replace(/\\\(|\\\)/g, "") +
    "  | options: " + q.options.map(o => o.replace(/\\\(|\\\)/g, "")).join("  ;  "));
  if (pickQ.length || riQ.length) throw new Error("queues not drained, const " + s1 + " " + s2);
}
/* the PAIRS table as dealt: read it out of the bank source so the
   enumeration cannot drift from the generator, and report its gcds */
const pairsSrc = fs.readFileSync(BANKFILE, "utf8").match(/var PAIRS = (\[\[.*?\]\]);/)[1];
const PAIRS = JSON.parse(pairsSrc);
console.log("PAIRS (" + PAIRS.length + "): " + PAIRS.map(p => p.join(",")).join("  "));
console.log("PAIRS gcds: " + [...new Set(PAIRS.map(p => gcd(p[0], p[1])))].join(",") +
  "  (every pair coprime: " + PAIRS.every(p => gcd(p[0], p[1]) === 1) + ")");
for (const pr of PAIRS){
  pickQ = ["std", pr]; riQ = [];
  checkDeal(entry.gen(), "std " + pr, true);
  if (pickQ.length || riQ.length) throw new Error("queues not drained, std " + pr);
  for (const t of [2, 3, 4]){
    pickQ = ["scaled", pr, t]; riQ = [];
    checkDeal(entry.gen(), "scaled " + pr + " t=" + t, true);
    if (pickQ.length || riQ.length) throw new Error("queues not drained, scaled " + pr + " " + t);
  }
}
ri = realRi; pick = realPick; Math.random = realRandom;

console.log("\nconst family, exhaustive:");
console.log(constRows.join("\n"));
console.log("\nexhaustive coverage by family:");
for (const fam of ["const", "std", "scaled"]){
  const st = stats[fam];
  console.log("  " + fam + ": " + st.deals + " parameter deals, " + st.stems.size + " distinct stems, " +
    st.keys.size + " distinct keys, " + st.gcfDeals + " stems carrying a GCF > 1, " +
    st.incompleteKeys + " incomplete keys, equal-value distractors in " + st.equalDistractorDeals +
    " deals (" + st.equalDistractorOptions + " options), duplicate option values in " + st.duplicateValueDeals + " deals");
}
const exChecks = checks, exFails = fails;

/* --- random sweep through the real ri/pick --- */
const sweepFam = {};
for (let n = 0; n < 30000; n++){
  const q = entry.gen();
  sweepFam[q._p.fam] = (sweepFam[q._p.fam] || 0) + 1;
  checkDeal(q, "sweep " + n + " " + q._p.fam, false);
}
console.log("\nrandom sweep: 30000 deals " + JSON.stringify(sweepFam));
console.log("exhaustive: " + exChecks + " checks, " + exFails + " failures");
console.log("total: " + checks + " checks, " + fails + " failures" + (REPORT_ONLY ? " (report only)" : ""));
process.exit(fails && !REPORT_ONLY ? 1 : 0);
