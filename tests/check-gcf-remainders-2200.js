#!/usr/bin/env node
/* u3-factor-negative / u3-factor-two-var / u3-pk-gcf remainder check (Dec 10, 2026).
   Both entries keyed the common factor times whatever trinomial remained
   under a "Factor completely:" stem, and the trinomial factored further
   on about 14% of deals. Jason's ruling: a fully factored key extracts
   the GCF first and must actually be complete. Both entries assess 3.14
   (identifying common factors), not 3.15, so the bracket is now dealt
   irreducible over the integers, as in u3-factor-common. u3-pk-gcf joined
   them under Jason's second ruling the same day: a bare "Factor:" (or
   "express the polynomial in factored form") carries the
   full-factorization expectation, so its quotient is guarded the same
   way; its partial-factor option is kept as a deliberate equal-value
   form trap, since its stem names the greatest common factor and that
   option's front factor is not it, and this check proves it is the only
   equal-value candidate in the pool.

   This check drives the ACTUAL generators (queued ri/pick) through every
   accepted parameter combination of both entries, proves the guards
   reject exactly the factorable cases, and judges only the PRINTED stem,
   options and solution with an independent recursive-descent evaluator
   on a 5x5 grid (degree at most 4 in each variable, so equal grid values
   mean equal polynomials; never the generator's formulas): the key
   expands to the stem, the printed front is the whole common factor, the
   printed bracket is primitive and has no integer binomial factorization
   (searched by brute force over divisors), exactly four options, no two
   options equal in value, the key bold in the solution, and every
   equation displayed in the solution true. Random sweeps follow.
   Loads the patched copy beside this script, not the real bank. */
const fs = require("fs"), path = require("path");
const ROOT = "/home/hatch/workspace/review-app-unified";
const BANKFILE = process.argv[2] || path.join(__dirname, "..", "banks", "math-2200", "bank-u3.js");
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
eval(fs.readFileSync(ROOT + "/banks/math-2200/bank-helpers.js", "utf8"));
eval(fs.readFileSync(BANKFILE, "utf8"));
const neg = BANK.find(e => e.id === "u3-factor-negative");
const tv  = BANK.find(e => e.id === "u3-factor-two-var");
const pk  = BANK.find(e => e.id === "u3-pk-gcf");
if (!neg || !tv || !pk){ console.log("FAIL entry missing"); process.exit(1); }
[neg, tv, pk].forEach(e => {
  ok(e.unit === 3 && e.level === 2 && e.indicators.join(",") === "3.14",
     e.id + " metadata unit/level/indicators: " + JSON.stringify([e.unit, e.level, e.indicators]));
});

/* --- independent evaluator: printed TeX algebra in x, y to an AST --- */
function parse(tex){
  let s = tex.replace(/\\begin\{aligned\}|\\end\{aligned\}|&/g, "")
             .replace(/\\times/g, "*").replace(/\\cdot/g, "*").replace(/\s+/g, "")
             .replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0;
  const peek = () => s[i];
  function expr(){ let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; v = [op, v, term()]; } return v; }
  function term(){ let v = factor();
    for (;;){
      if (peek() === "*"){ i++; v = ["*", v, factor()]; }
      else if (peek() !== undefined && /[0-9a-z(]/.test(peek())) v = ["*", v, factor()];
      else break;
    } return v; }
  function factor(){
    if (peek() === "-"){ i++; return ["neg", factor()]; } /* -x^2 is -(x^2) */
    if (peek() === "+"){ i++; return factor(); }
    let v = base();
    if (peek() === "^"){ i++; v = ["^", v, base()]; }
    return v; }
  function base(){
    if (peek() === "-"){ i++; return ["neg", base()]; }
    if (peek() === "+"){ i++; return base(); }
    if (peek() === "("){ i++; const v = expr(); if (s[i++] !== ")") throw new Error("paren in " + tex); return v; }
    let m = /^[0-9]+/.exec(s.slice(i));
    if (m){ i += m[0].length; return ["num", parseInt(m[0], 10)]; }
    const c = s[i++];
    if (c === "x" || c === "y") return ["var", c];
    throw new Error("bad token " + c + " in " + tex); }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
function ev(a, x, y){
  switch (a[0]){
    case "num": return a[1];
    case "var": return a[1] === "x" ? x : y;
    case "neg": return -ev(a[1], x, y);
    case "+": return ev(a[1], x, y) + ev(a[2], x, y);
    case "-": return ev(a[1], x, y) - ev(a[2], x, y);
    case "*": return ev(a[1], x, y) * ev(a[2], x, y);
    case "^": return Math.pow(ev(a[1], x, y), ev(a[2], x, y));
  }
}
const GRID = [];
for (const x of [-2,-1,0,1,3]) for (const y of [-1,0,1,2,4]) GRID.push([x,y]);
const cache = new Map();
function ast(tex){ tex = tex.trim(); if (!cache.has(tex)) cache.set(tex, parse(tex)); return cache.get(tex); }
const sigCache = new Map();
function sig(tex){ tex = tex.trim();
  if (!sigCache.has(tex)) sigCache.set(tex, GRID.map(([x,y]) => ev(ast(tex), x, y)).join(","));
  return sigCache.get(tex); }
const at = (tex, x, y) => ev(ast(tex), x, y);
const gcd = (a,b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a || 1; };
const isSq = n => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
function divisors(n){ const out = []; for (let d = 1; d <= Math.abs(n); d++) if (n % d === 0) out.push(d, -d); return out; }
/* brute force: does A t^2 + B t + C (A, C nonzero) split into two integer
   binomials? Covers the homogeneous bracket too, with t = x/y. */
function splits(A, B, C){
  for (const p of divisors(A)) for (const q of divisors(C)){
    const r = A / p, s = C / q;
    if (p * s + q * r === B) return true;
  }
  return false;
}
function splitKey(key){ /* "front(bracket)" from the printed key */
  const s = key.replace(/\\\(|\\\)/g, "").trim();
  const i = s.indexOf("(");
  if (i < 0 || !s.endsWith(")")) return null;
  return { front: s.slice(0, i).replace(/\s+/g, ""), bracket: s.slice(i + 1, -1) };
}

function checkCommon(q, label, stemStart, allowFormTrap){
  ok(q.prompt.startsWith(stemStart || "Factor completely:"), label + " stem wording: " + q.prompt);
  const stemM = q.prompt.match(/\\\(([\s\S]*?)\\\)/);
  ok(!!stemM, label + " stem expression: " + q.prompt);
  if (!stemM) return null;
  const stem = stemM[1], stemSig = sig(stem), key = q.options[q.correct];
  ok(q.options.length === 4, label + " four options, saw " + q.options.length + " " + q.prompt);
  ok(new Set(q.options).size === q.options.length, label + " option strings distinct: " + q.options.join(" | "));
  ok(sig(key) === stemSig, label + " key expands to stem: " + stem + " vs " + key);
  const counts = new Map();
  q.options.forEach(o => counts.set(sig(o), (counts.get(sig(o)) || 0) + 1));
  counts.forEach((c, sg) => ok(c === 1 || (allowFormTrap && sg === stemSig && c === 2),
    label + " two options equal in value beyond the one form trap: " + q.options.join(" | ")));
  q.options.forEach((o, idx) => {
    if (idx === q.correct || sig(o) !== stemSig) return;
    ok(!!allowFormTrap, label + " distractor equals the original: " + o);
    const kf = splitKey(key), of = splitKey(o);
    ok(!!of && of.front !== kf.front,
       label + " equal-value trap fronts a factor that is not the GCF: " + o + " vs " + key);
  });
  ok(q.solution.includes("<b>" + key + "</b>"), label + " key bold in solution");
  const eqs = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m => m[1])
    .concat([...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m => m[1]).filter(t => t.includes("=")));
  ok(eqs.length >= 1, label + " solution displays an equation");
  eqs.forEach(eq => {
    const parts = eq.split("=").map(p => p.trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution equation true: " + eq);
  });
  return { stem, key, stemSig };
}
function checkNeg(q, label){
  const r = checkCommon(q, label); if (!r) return;
  const k = splitKey(r.key);
  ok(!!k && /^-\d+$/.test(k.front), label + " negative numeric front: " + r.key);
  if (!k) return;
  const d = -parseInt(k.front, 10);
  /* printed bracket coefficients, by evaluation alone */
  const C = at(k.bracket, 0, 0), A = (at(k.bracket,1,0) - 2*C + at(k.bracket,-1,0)) / 2,
        B = (at(k.bracket,1,0) - at(k.bracket,-1,0)) / 2;
  ok(GRID.every(([x,y]) => at(k.bracket,x,y) === A*x*x + B*x + C), label + " bracket is a quadratic in x: " + k.bracket);
  ok(A === 1 && C !== 0, label + " bracket monic, no x factor: " + k.bracket);
  ok(gcd(gcd(A,B),C) === 1, label + " bracket primitive: " + k.bracket);
  ok(!splits(A,B,C), label + " bracket irreducible over the integers: " + k.bracket);
  ok(!isSq(B*B - 4*A*C), label + " bracket discriminant not a perfect square: " + k.bracket);
  /* the front is the stem's whole coefficient GCF, sign included */
  const sC = at(r.stem,0,0), sA = (at(r.stem,1,0) - 2*sC + at(r.stem,-1,0)) / 2,
        sB = (at(r.stem,1,0) - at(r.stem,-1,0)) / 2;
  ok(sA < 0, label + " stem leads negative: " + r.stem);
  ok(d === gcd(gcd(sA,sB),sC), label + " front magnitude is the stem coefficient GCF: " + r.key);
}
function checkTV(q, label){
  const r = checkCommon(q, label); if (!r) return;
  const k = splitKey(r.key);
  const fm = k && k.front.match(/^(\d+)(?:x(?:\^(\d+))?)?(?:y(?:\^(\d+))?)?$/);
  ok(!!fm, label + " monomial front: " + r.key);
  if (!fm) return;
  const n = parseInt(fm[1], 10);
  const gx = /x/.test(k.front) ? (fm[2] ? parseInt(fm[2],10) : 1) : 0;
  const gy = /y/.test(k.front) ? (fm[3] ? parseInt(fm[3],10) : 1) : 0;
  ok(n >= 2 && gx <= 2 && gy <= 2, label + " front in range: " + k.front);
  /* printed bracket coefficients, by evaluation alone */
  const A = at(k.bracket,1,0), C = at(k.bracket,0,1), B = at(k.bracket,1,1) - A - C;
  ok(GRID.every(([x,y]) => at(k.bracket,x,y) === A*x*x + B*x*y + C*y*y),
     label + " bracket homogeneous quadratic: " + k.bracket);
  ok(A !== 0 && B !== 0 && C !== 0, label + " bracket three terms, neither x nor y a factor: " + k.bracket);
  ok(gcd(gcd(A,B),C) === 1, label + " bracket primitive, so the front holds the whole coefficient GCF: " + k.bracket);
  ok(!splits(A,B,C), label + " bracket irreducible over the integers: " + k.bracket);
  ok(!isSq(B*B - 4*A*C), label + " bracket discriminant not a perfect square: " + k.bracket);
  /* no integer pair multiplies to AC and adds to B: the solution's claim */
  let pair = false;
  for (let m = -60; m <= 60; m++) if (m * (B - m) === A * C) pair = true;
  ok(!pair, label + " solution pair claim true for " + k.bracket);
}

function checkPK(q, label, pool){
  const r = checkCommon(q, label, "Determine the greatest common factor of the terms of ", true);
  if (!r) return;
  ok(/, and express the polynomial in factored form\.$/.test(q.prompt), label + " stem tail: " + q.prompt);
  const k = splitKey(r.key);
  const fm = k && k.front.match(/^(\d*)(x(?:\^(\d+))?)?$/);
  ok(!!fm && k.front !== "", label + " monomial front: " + r.key);
  if (!fm) return;
  const C = at(k.bracket, 0, 0), A = (at(k.bracket,1,0) - 2*C + at(k.bracket,-1,0)) / 2,
        B = (at(k.bracket,1,0) - at(k.bracket,-1,0)) / 2;
  ok(GRID.every(([x,y]) => at(k.bracket,x,y) === A*x*x + B*x + C), label + " bracket is a quadratic in x: " + k.bracket);
  ok(A >= 1 && B !== 0 && C !== 0, label + " bracket genuine quadratic, no x factor: " + k.bracket);
  ok(gcd(gcd(A,B),C) === 1, label + " bracket primitive, so the front holds the whole coefficient GCF: " + k.bracket);
  ok(!splits(A,B,C), label + " bracket irreducible over the integers: " + k.bracket);
  ok(!isSq(B*B - 4*A*C), label + " bracket discriminant not a perfect square: " + k.bracket);
  let pair = false;
  for (let m = -60; m <= 60; m++) if (m * (B - m) === A * C) pair = true;
  ok(!pair, label + " solution pair claim true for " + k.bracket);
  if (pool){ /* the generator's whole candidate pool, before its shuffle
                keeps three: exactly one equal-value form trap, the rest
                distinct in value from the original and each other */
    ok(pool.length >= 4, label + " candidate pool depth " + pool.length);
    const eq = pool.filter(o => sig(o) === r.stemSig);
    ok(eq.length === 1, label + " exactly one equal-value candidate: " + pool.join(" | "));
    if (eq.length === 1) ok(splitKey(eq[0]).front !== k.front,
      label + " form trap front is not the GCF: " + eq[0] + " vs " + r.key);
    const rest = pool.filter(o => sig(o) !== r.stemSig).map(sig);
    ok(new Set(rest).size === rest.length, label + " other candidates distinct in value: " + pool.join(" | "));
  }
}

/* --- queued ri/pick through the actual generators --- */
const realRi = ri, realPick = pick, realShuffle = shuffle;
let lastCands = null;
shuffle = function(a){ lastCands = a.slice(); return a.slice(); };
let riQ = [], pickQ = [], lastPickArr = null;
ri = function(a, b){ if (!riQ.length) throw new Error("ri queue empty"); const v = riQ.shift();
  if (v < a || v > b) throw new Error("queued ri " + v + " outside " + a + ".." + b); return v; };
pick = function(arr){ lastPickArr = arr.slice();
  if (!pickQ.length) throw new Error("pick queue empty"); const v = pickQ.shift();
  if (!arr.includes(v)) throw new Error("queued pick " + v + " not in " + arr); return v; };

/* coverage, enumerated independently of the generators */
const negBefore = [], negAfter = [];
for (let d = 2; d <= 6; d++) for (let p = -9; p <= 9; p++) for (let q = -9; q <= 9; q++){
  if (!q) continue;
  negBefore.push([d,p,q]);
  if (!isSq(p*p - 4*q)) negAfter.push([d,p,q]);
}
const trBefore = [], trAfter = [], trRemoved = [];
for (let a1 = -6; a1 <= 6; a1++) for (let a2 = -6; a2 <= 6; a2++) for (let a3 = -6; a3 <= 6; a3++){
  if (!a1 || !a2 || !a3 || gcd(gcd(a1,a2),a3) !== 1) continue;
  trBefore.push([a1,a2,a3]);
  (isSq(a2*a2 - 4*a1*a3) ? trRemoved : trAfter).push([a1,a2,a3]);
}
/* the guard criterion is the factorization criterion, on every triple */
trBefore.forEach(([a,b,c]) =>
  ok(isSq(b*b - 4*a*c) === splits(a,b,c), "discriminant test = integer split for " + [a,b,c]));
for (let p = -9; p <= 9; p++) for (let q = -9; q <= 9; q++) if (q)
  ok(isSq(p*p - 4*q) === splits(1,p,q), "monic discriminant test = integer split for p=" + p + " q=" + q);

/* exhaustive: negative. The generator's own allowed-q list is captured
   and compared with the independent one, so the guard is proved exact. */
let negDeals = 0;
for (let p = -9; p <= 9; p++){
  riQ = [2, p]; pickQ = [negAfter.find(t => t[1] === p)[2]];
  neg.gen();
  const want = [];
  for (let q = -9; q <= 9; q++) if (q && !isSq(p*p - 4*q)) want.push(q);
  ok(lastPickArr.join(",") === want.join(","),
     "negative allowed q list exact for p=" + p + ": " + lastPickArr + " vs " + want);
}
negAfter.forEach(([d,p,q]) => {
  riQ = [d, p]; pickQ = [q];
  checkNeg(neg.gen(), "neg d=" + d + " p=" + p + " q=" + q);
  negDeals++;
});

/* exhaustive: two-var, every front times every accepted triple; plus
   every removed triple fed in ahead of a known accepted one, to prove
   the rejection actually fires. */
let tvDeals = 0, rejectDeals = 0;
trRemoved.forEach(t => {
  riQ = [2, 0, 0, ...t, 1, 1, 1]; pickQ = [];
  const q = tv.gen();
  ok(q._p.a1 === 1 && q._p.a2 === 1 && q._p.a3 === 1,
     "two-var rejects factorable triple " + t + ", dealt " + JSON.stringify(q._p));
  rejectDeals++;
});
for (let n = 2; n <= 9; n++) for (let gx = 0; gx <= 2; gx++) for (let gy = 0; gy <= 2; gy++)
  trAfter.forEach(([a1,a2,a3]) => {
    riQ = [n, gx, gy, a1, a2, a3]; pickQ = [];
    checkTV(tv.gen(), "tv n=" + n + " gx=" + gx + " gy=" + gy + " a=" + [a1,a2,a3]);
    tvDeals++;
  });
/* exhaustive: pk-gcf, every monomial front, every partial-factor choice
   the generator can pick, every accepted quotient; plus every removed
   quotient fed in ahead of a known accepted one. */
const pkBefore = [], pkAfter = [], pkRemoved = [];
for (let A = 1; A <= 6; A++) for (let B = -6; B <= 6; B++) for (let C = -6; C <= 6; C++){
  if (!B || !C || gcd(gcd(A,B),C) !== 1) continue;
  pkBefore.push([A,B,C]);
  (isSq(B*B - 4*A*C) ? pkRemoved : pkAfter).push([A,B,C]);
}
pkBefore.forEach(([a,b,c]) =>
  ok(isSq(b*b - 4*a*c) === splits(a,b,c), "pk discriminant test = integer split for " + [a,b,c]));
const pkFronts = [];
for (let gn = 2; gn <= 7; gn++) pkFronts.push([0, gn]);
for (let gp = 1; gp <= 2; gp++) for (let gn = 1; gn <= 6; gn++) pkFronts.push([gp, gn]);
let pkDeals = 0, pkReject = 0;
pkRemoved.forEach(t => {
  riQ = [0, 2, ...t, 1, 1, 1]; pickQ = [1];
  const q = pk.gen();
  ok(JSON.stringify(q._p.parts) === "[[1,1,1]]",
     "pk rejects factorable quotient " + t + ", dealt " + JSON.stringify(q._p));
  pkReject++;
});
pkFronts.forEach(([gp, gn]) => {
  const dvs = gn > 1 ? divisors(gn).filter(d => d > 0 && d < gn) : [null];
  dvs.forEach(dv => pkAfter.forEach(([A,B,C]) => {
    riQ = [gp, ...(gp === 0 ? [gn] : []), A, B, C];
    pickQ = [...(gp > 0 ? [gn] : []), ...(dv ? [dv] : [])];
    lastCands = null;
    const q = pk.gen();
    checkPK(q, "pk gp=" + gp + " gn=" + gn + " dv=" + dv + " q=" + [A,B,C], lastCands);
    pkDeals++;
  }));
});
ri = realRi; pick = realPick; shuffle = realShuffle;

/* --- random sweeps through the real ri/pick --- */
let sweepN = 0, sweepT = 0;
for (let i = 0; i < 20000; i++){ checkNeg(neg.gen(), "neg sweep " + i); sweepN++; }
for (let i = 0; i < 20000; i++){ checkTV(tv.gen(), "tv sweep " + i); sweepT++; }
let sweepP = 0;
for (let i = 0; i < 20000; i++){ checkPK(pk.gen(), "pk sweep " + i); sweepP++; }

const pct = (a,b) => (100*a/b).toFixed(2) + "%";
console.log("u3-factor-negative: " + negBefore.length + " parameter combinations before, " +
  negAfter.length + " after (" + (negBefore.length-negAfter.length) + " factorable removed, " +
  pct(negBefore.length-negAfter.length, negBefore.length) + "; retained " + pct(negAfter.length, negBefore.length) + "), " +
  negDeals + " exhaustive deals, " + sweepN + " random deals");
console.log("u3-factor-two-var: " + trBefore.length + " bracket triples before, " + trAfter.length +
  " after (" + trRemoved.length + " factorable removed, " + pct(trRemoved.length, trBefore.length) +
  "; retained " + pct(trAfter.length, trBefore.length) + "); " + (72*trBefore.length) +
  " combinations before, " + (72*trAfter.length) + " after, " + tvDeals + " exhaustive deals, " +
  rejectDeals + " rejection probes, " + sweepT + " random deals");
console.log("u3-pk-gcf: " + pkBefore.length + " quotients before, " + pkAfter.length +
  " after (" + pkRemoved.length + " factorable removed, " + pct(pkRemoved.length, pkBefore.length) +
  "; retained " + pct(pkAfter.length, pkBefore.length) + "); " + (pkFronts.length*pkBefore.length) +
  " front-quotient combinations before, " + (pkFronts.length*pkAfter.length) + " after, " +
  pkDeals + " exhaustive deals (partial-factor choices included), " + pkReject +
  " rejection probes, " + sweepP + " random deals");
console.log(checks + " checks, " + fails + " failures");
process.exit(fails ? 1 : 0);
