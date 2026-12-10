#!/usr/bin/env node
/* u5-pk-gcf / u5-pk-factor-product remainder check, Math 2200
   (Dec 10, 2026). u5-pk-gcf keyed the greatest common factor times
   whatever trinomial remained under a stem asking for the polynomial
   in factored form, and the trinomial factored further on 100 of its
   724 primitive quotients (13.81% of deals): the same fault, stem and
   parameters as u3-pk-gcf, fixed earlier the same day. Jason's
   rulings: a factoring stem carries the full-factorization
   expectation whether or not it says "fully", and a question that is
   only meant to check the greatest common factor guards its remaining
   polynomial unfactorable by construction rather than carrying the
   factorization into a step it does not assess. The Unit 3 hunk is
   ported nearly verbatim, deliberate partial-factor form trap
   included (the stem names the greatest common factor, and that
   option's front factor is not it). The census of the construction
   across all banks found one more unguarded copy in this bank, the
   monomial-times-trinomial mode of u5-pk-factor-product, whose
   math-1201 source was guarded the same day; it takes the same guard
   here, and its binomial-times-binomial mode is enumerated too so
   the whole entry is proved.
   Prior-knowledge levels are provenance, not calibration (Jason,
   Dec 10, 2026), so this is a correctness-of-form fix: registrations,
   levels, indicators, marks and params shapes are untouched, and the
   metadata is pinned below.

   This check drives the ACTUAL generators in the assembled bank
   (queued ri/pick) through every accepted parameter combination,
   feeds every removed quotient in ahead of a known accepted one to
   prove the guards fire, and judges only the PRINTED stem, options
   and solution with an independent recursive-descent evaluator
   (the check-gcf-remainders-2200.js parser) on eight x values,
   more than the highest degree printed, so equal values mean equal
   polynomials. Proved per deal: the key expands to the stem, the
   printed front is the whole common factor, the printed bracket is
   primitive and has no integer binomial factorization (brute force
   over divisors, not the generator's discriminant test), the
   solution's pair claim where it makes one, exactly four options,
   no equal-value candidate beyond the one deliberate form trap in
   u5-pk-gcf's whole pool (its front never the greatest common
   factor) and none at all in the factor-product modes, the key bold
   in the solution, and every equation displayed in the solution
   true, inline ones included. Random sweeps follow. */
const fs = require("fs"), path = require("path");
const ROOT = "/home/hatch/workspace/review-app-unified";
const BANKFILE = process.argv[2] || path.join(__dirname, "..", "banks", "math-2200.js");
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
eval(fs.readFileSync(BANKFILE, "utf8"));
const pk = BANK.find(e => e.id === "u5-pk-gcf");
const fp = BANK.find(e => e.id === "u5-pk-factor-product");
if (!pk || !fp){ console.log("FAIL entry missing"); process.exit(1); }
[pk, fp].forEach(e => {
  ok(e.unit === 5 && e.level === 2 && e.indicators.join(",") === "3.5" && e.kind === "gen",
     e.id + " metadata unit/level/indicators/kind: " + JSON.stringify([e.unit, e.level, e.indicators, e.kind]));
});
ok(window.__BANK_CRMARKS["u5-pk-gcf"] === 3 && window.__BANK_CRMARKS["u5-pk-factor-product"] === 3,
   "CR marks untouched at 3 and 3");
ok(window.__BANK_BIMODAL["u5-pk-gcf"] === "b" && window.__BANK_BIMODAL["u5-pk-factor-product"] === "b",
   "bimodal classes untouched at b and b");

/* --- independent evaluator: printed TeX algebra in x to an AST --- */
function parse(tex){
  let s = tex.replace(/\\begin\{aligned\}|\\end\{aligned\}|&/g, "")
             .replace(/\\times/g, "*").replace(/\\cdot/g, "*").replace(/\s+/g, "")
             .replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0;
  const peek = () => s[i];
  function expr(){ let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; v = [op, v, term()]; } return v; }
  function term(){
    let v = factor();
    for (;;){
      if (peek() === "*"){ i++; v = ["*", v, factor()]; }
      else if (peek() !== undefined && /[0-9a-z(]/.test(peek())) v = ["*", v, factor()];
      else break;
    } return v; }
  function factor(){
    if (peek() === "-"){ i++; return ["neg", factor()]; }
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
    if (c === "x") return ["var", c];
    throw new Error("bad token " + c + " in " + tex); }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
function ev(a, x){
  switch (a[0]){
    case "num": return a[1];
    case "var": return x;
    case "neg": return -ev(a[1], x);
    case "+": return ev(a[1], x) + ev(a[2], x);
    case "-": return ev(a[1], x) - ev(a[2], x);
    case "*": return ev(a[1], x) * ev(a[2], x);
    case "^": return Math.pow(ev(a[1], x), ev(a[2], x));
  }
}
const XS = [-3, -2, -1, 0, 1, 2, 3, 5];
const cache = new Map();
function ast(tex){ tex = tex.trim(); if (!cache.has(tex)) cache.set(tex, parse(tex)); return cache.get(tex); }
const sigCache = new Map();
function sig(tex){ tex = tex.trim();
  if (!sigCache.has(tex)) sigCache.set(tex, XS.map(x => ev(ast(tex), x)).join(","));
  return sigCache.get(tex); }
const at = (tex, x) => ev(ast(tex), x);
const gcd = (a,b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a || 1; };
const isSq = n => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
function divisors(n){ const out = []; for (let d = 1; d <= Math.abs(n); d++) if (n % d === 0) out.push(d, -d); return out; }
/* brute force: does A x^2 + B x + C (A, C nonzero) split into two
   integer binomials? Independent of the generator's discriminant. */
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
function quadCoeffs(tex){ /* by evaluation alone */
  const C = at(tex, 0), A = (at(tex,1) - 2*C + at(tex,-1)) / 2, B = (at(tex,1) - at(tex,-1)) / 2;
  return [A, B, C];
}

function checkCommon(q, label, allowFormTrap){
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
  /* every displayed equation true: each aligned block is one chain of
     equal values, and every inline equation holds as printed */
  const displays = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m => m[1]);
  ok(displays.length >= 1, label + " solution displays an equation");
  displays.forEach(d => {
    const parts = d.replace(/\\begin\{aligned\}|\\end\{aligned\}/g, "")
                   .split(/\\\\|=/).map(p => p.replace(/&/g, "").trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution chain true: " + parts[0] + " vs " + parts[k]);
  });
  [...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m => m[1]).filter(t => t.includes("="))
    .forEach(eq => {
      const parts = eq.split("=").map(p => p.trim()).filter(Boolean);
      for (let k = 1; k < parts.length; k++)
        ok(sig(parts[0]) === sig(parts[k]), label + " inline solution equation true: " + eq);
    });
  return { stem, key, stemSig };
}
/* a monomial front times an irreducible primitive quadratic bracket */
function checkFrontBracket(q, label, r, front){
  const k = splitKey(r.key);
  const fm = k && k.front.match(/^(\d*)(x(?:\^(\d+))?)?$/);
  ok(!!fm && k.front !== "", label + " monomial front: " + r.key);
  if (!fm) return null;
  if (front) ok(XS.every(x => at(k.front, x) === front[1] * Math.pow(x, front[0])),
     label + " printed front is the dealt monomial " + front + ": " + k.front);
  const [A, B, C] = quadCoeffs(k.bracket);
  ok(XS.every(x => at(k.bracket, x) === A*x*x + B*x + C), label + " bracket is a quadratic in x: " + k.bracket);
  ok(A >= 1 && B !== 0 && C !== 0, label + " bracket genuine quadratic, no x factor: " + k.bracket);
  ok(gcd(gcd(A,B),C) === 1, label + " bracket primitive, so the front holds the whole coefficient GCF: " + k.bracket);
  ok(!splits(A,B,C), label + " bracket irreducible over the integers: " + k.bracket);
  ok(!isSq(B*B - 4*A*C), label + " bracket discriminant not a perfect square: " + k.bracket);
  return { k, A, B, C };
}
function checkPK(q, label, pool, front){
  ok(q.prompt.startsWith("Determine the greatest common factor of the terms of "), label + " stem wording: " + q.prompt);
  ok(/, and express the polynomial in factored form\.$/.test(q.prompt), label + " stem tail: " + q.prompt);
  const r = checkCommon(q, label, true); if (!r) return;
  const b = checkFrontBracket(q, label, r, front); if (!b) return;
  /* no integer pair multiplies to AC and adds to B: the solution's claim */
  let pair = false;
  for (let m = -80; m <= 80; m++) if (m * (b.B - m) === b.A * b.C) pair = true;
  ok(!pair, label + " solution pair claim true for " + b.k.bracket);
  ok(q.solution.includes("does not factor further over the integers"), label + " solution justifies completeness");
  if (pool){ /* the generator's whole candidate pool, before its shuffle
                keeps three: exactly one equal-value form trap, the rest
                distinct in value from the original and each other */
    ok(pool.length >= 4, label + " candidate pool depth " + pool.length);
    const eq = pool.filter(o => sig(o) === r.stemSig);
    ok(eq.length === 1, label + " exactly one equal-value candidate: " + pool.join(" | "));
    if (eq.length === 1) ok(splitKey(eq[0]).front !== b.k.front,
      label + " form trap front is not the GCF: " + eq[0] + " vs " + r.key);
    const rest = pool.filter(o => sig(o) !== r.stemSig).map(sig);
    ok(new Set(rest).size === rest.length, label + " other candidates distinct in value: " + pool.join(" | "));
  }
}
let bbDupDeals = 0;
function checkFP(q, label, pool, front){
  ok(/^Express the polynomial \\\([\s\S]*\\\) as a product of its factors\.$/.test(q.prompt),
     label + " stem wording: " + q.prompt);
  const isMT = !!(q._p && q._p.g);
  if (isMT){
    const r = checkCommon(q, label, false); if (!r) return;
    const b = checkFrontBracket(q, label, r, front); if (!b) return;
    ok(q.solution.includes("does not factor further over the integers"), label + " solution justifies completeness");
    if (pool){
      ok(pool.length === 4, label + " candidate pool depth " + pool.length);
      ok(pool.every(o => sig(o) !== r.stemSig), label + " no equal-value candidate: " + pool.join(" | "));
      ok(new Set(pool.map(sig)).size === pool.length, label + " candidates distinct in value: " + pool.join(" | "));
    }
    return;
  }
  /* binomial times binomial: the stem itself must carry no common
     factor (the solution now says so) and each printed binomial must
     be primitive, so the key is the complete factorization. Option
     value duplicates among distractors are counted and reported, not
     failed here: u3FacDistr dedupes by text in this bank, a
     pre-existing helper trait outside this fix. */
  const stemM = q.prompt.match(/\\\(([\s\S]*?)\\\)/);
  const stem = stemM[1], key = q.options[q.correct];
  ok(q.options.length === 4, label + " four options, saw " + q.options.length);
  ok(sig(key) === sig(stem), label + " key expands to stem: " + stem + " vs " + key);
  q.options.forEach((o, i) => { if (i !== q.correct)
    ok(sig(o) !== sig(stem), label + " distractor equals the original: " + o); });
  if (new Set(q.options.map(sig)).size !== q.options.length) bbDupDeals++;
  const [A, B, C] = quadCoeffs(stem);
  ok(XS.every(x => at(stem, x) === A*x*x + B*x + C) && C !== 0 && gcd(gcd(A,B),C) === 1,
     label + " stem primitive quadratic, no common factor: " + stem);
  const facs = [...key.replace(/\\\(|\\\)/g, "").matchAll(/\(([^()]*)\)/g)].map(m => m[1]);
  ok(facs.length === 2, label + " key is two binomials: " + key);
  facs.forEach(f => {
    const c0 = at(f, 0), c1 = at(f, 1) - c0;
    ok(XS.every(x => at(f, x) === c1*x + c0) && c1 !== 0 && c0 !== 0 && gcd(c1, c0) === 1,
       label + " binomial linear and primitive: " + f);
  });
  ok(q.solution.startsWith("The terms have no common factor."), label + " solution GCF check first");
  ok(q.solution.includes("<b>" + key + "</b>"), label + " key bold in solution");
  [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m => m[1]).forEach(d => {
    const parts = d.replace(/\\begin\{aligned\}|\\end\{aligned\}/g, "")
                   .split(/\\\\|=/).map(p => p.replace(/&/g, "").trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++)
      ok(sig(parts[0]) === sig(parts[k]), label + " solution chain true: " + parts[0] + " vs " + parts[k]);
  });
}

/* --- queued ri/pick through the actual generators --- */
const realRi = ri, realPick = pick, realShuffle = shuffle;
let lastCands = null;
shuffle = function(a){ lastCands = a.slice(); return a.slice(); };
let riQ = [], pickQ = [];
ri = function(a, b){ if (!riQ.length) throw new Error("ri queue empty"); const v = riQ.shift();
  if (v < a || v > b) throw new Error("queued ri " + v + " outside " + a + ".." + b); return v; };
pick = function(arr){
  if (!pickQ.length) throw new Error("pick queue empty"); const v = pickQ.shift();
  if (!arr.includes(v)) throw new Error("queued pick " + v + " not in " + arr); return v; };

function census(aMax, bMax, cMax){
  const before = [], after = [], removed = [];
  for (let A = 1; A <= aMax; A++) for (let B = -bMax; B <= bMax; B++) for (let C = -cMax; C <= cMax; C++){
    if (!B || !C || gcd(gcd(A,B),C) !== 1) continue;
    before.push([A,B,C]);
    (isSq(B*B - 4*A*C) ? removed : after).push([A,B,C]);
  }
  before.forEach(([a,b,c]) =>
    ok(isSq(b*b - 4*a*c) === splits(a,b,c), "discriminant test = integer split for " + [a,b,c]));
  return { before, after, removed };
}
function coverage(name, after, ranges){
  ranges.forEach((want, i) => {
    const got = [...new Set(after.map(t => t[i]))].sort((x,y) => x-y);
    ok(got.join(",") === want.join(","), name + " coefficient " + "ABC"[i] + " values still dealt: " + got);
    console.log(name + ": " + "ABC"[i] + " still dealt at " + got.join(", "));
  });
}

/* exhaustive: u5-pk-gcf, every monomial front, every partial-factor
   choice the generator can pick, every accepted quotient; plus every
   removed quotient fed in ahead of a known accepted one, and every
   non-primitive quotient in range the same way. */
const pkC = census(6, 6, 6);
const pkFronts = [];
for (let gn = 2; gn <= 7; gn++) pkFronts.push([0, gn]);
for (let gp = 1; gp <= 2; gp++) for (let gn = 1; gn <= 6; gn++) pkFronts.push([gp, gn]);
let pkDeals = 0, pkReject = 0;
pkC.removed.forEach(t => {
  riQ = [0, 2, ...t, 1, 1, 1]; pickQ = [1];
  const q = pk.gen();
  ok(JSON.stringify(q._p.parts) === "[[1,1,1]]",
     "pk rejects factorable quotient " + t + ", dealt " + JSON.stringify(q._p));
  pkReject++;
});
for (let A = 1; A <= 6; A++) for (let B = -6; B <= 6; B++) for (let C = -6; C <= 6; C++){
  if (!B || !C || gcd(gcd(A,B),C) === 1) continue;
  riQ = [0, 2, A, B, C, 1, 1, 1]; pickQ = [1];
  ok(JSON.stringify(pk.gen()._p.parts) === "[[1,1,1]]", "pk rejects non-primitive quotient " + [A,B,C]);
  pkReject++;
}
pkFronts.forEach(([gp, gn]) => {
  const dvs = gn > 1 ? divisors(gn).filter(d => d > 0 && d < gn) : [null];
  dvs.forEach(dv => pkC.after.forEach(([A,B,C]) => {
    riQ = [gp, ...(gp === 0 ? [gn] : []), A, B, C];
    pickQ = [...(gp > 0 ? [gn] : []), ...(dv ? [dv] : [])];
    lastCands = null;
    const q = pk.gen();
    ok(riQ.length === 0 && pickQ.length === 0, "pk queue fully consumed");
    checkPK(q, "pk gp=" + gp + " gn=" + gn + " dv=" + dv + " q=" + [A,B,C], lastCands, [gp, gn]);
    pkDeals++;
  }));
});

/* exhaustive: factor-product monomial mode, every front times every
   accepted quotient, every removed quotient probed; binomial mode,
   every accepted (a, b, c). */
const mtC = census(3, 5, 6);
let mtDeals = 0, mtReject = 0;
mtC.removed.forEach(t => {
  riQ = [2, 1, ...t, 1, 1, 1]; pickQ = ["mt"];
  const q = fp.gen();
  ok(JSON.stringify(q._p.parts) === "[[1,1,1]]",
     "mt rejects factorable quotient " + t + ", dealt " + JSON.stringify(q._p));
  mtReject++;
});
for (let gn = 2; gn <= 5; gn++) for (let gp = 1; gp <= 2; gp++)
  mtC.after.forEach(([A,B,C]) => {
    riQ = [gn, gp, A, B, C]; pickQ = ["mt"]; lastCands = null;
    const q = fp.gen();
    ok(riQ.length === 0 && pickQ.length === 0, "mt queue fully consumed");
    checkFP(q, "mt gp=" + gp + " gn=" + gn + " q=" + [A,B,C], lastCands, [gp, gn]);
    mtDeals++;
  });
let bbDeals = 0, bbBefore = 0;
for (let a = 2; a <= 4; a++) for (let b = -6; b <= 6; b++) for (let c = -6; c <= 6; c++){
  if (!b || !c) continue;
  bbBefore++;
  const prod = [a, a*c + b, b*c];
  if (gcd(gcd(prod[0], prod[1]), prod[2]) !== 1) continue;
  /* the generator draws b, c once, then redraws both in its do loop */
  riQ = [a, b, c, b, c]; pickQ = ["bb"];
  const q = fp.gen();
  ok(riQ.length === 0 && pickQ.length === 0, "bb queue fully consumed");
  checkFP(q, "bb a=" + a + " b=" + b + " c=" + c);
  bbDeals++;
}
ri = realRi; pick = realPick; shuffle = realShuffle;

/* --- random sweeps through the real ri/pick/shuffle --- */
let sweepP = 0, sweepF = 0, sweepMT = 0, trapShown = 0;
for (let i = 0; i < 20000; i++){
  const q = pk.gen(); checkPK(q, "pk sweep " + i); sweepP++;
  const stem = q.prompt.match(/\\\(([\s\S]*?)\\\)/)[1];
  if (q.options.filter((o, j) => j !== q.correct && sig(o) === sig(stem)).length) trapShown++;
}
for (let i = 0; i < 20000; i++){
  const q = fp.gen(); checkFP(q, "fp sweep " + i); sweepF++;
  if (q._p && q._p.g) sweepMT++;
}
ok(sweepMT > 5000 && sweepMT < 15000, "both factor-product modes swept, mt=" + sweepMT);

const pct = (a,b) => (100*a/b).toFixed(2) + "%";
console.log("u5-pk-gcf: " + pkC.before.length + " primitive quotients before, " + pkC.after.length +
  " after (" + pkC.removed.length + " factorable removed, " + pct(pkC.removed.length, pkC.before.length) +
  " of deals keyed incomplete before; retained " + pct(pkC.after.length, pkC.before.length) + "); " +
  pkFronts.length + " monomial fronts, " + (pkFronts.length*pkC.before.length) +
  " front-quotient combinations before, " + (pkFronts.length*pkC.after.length) + " after, " +
  pkDeals + " exhaustive deals (partial-factor choices included), " + pkReject +
  " rejection probes, " + sweepP + " random deals, form trap displayed on " + trapShown + " of them");
coverage("u5-pk-gcf", pkC.after, [[1,2,3,4,5,6], [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6], [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]]);
console.log("u5-pk-factor-product mt: " + mtC.before.length + " primitive quotients before, " + mtC.after.length +
  " after (" + mtC.removed.length + " factorable removed, " + pct(mtC.removed.length, mtC.before.length) +
  " of mt deals keyed incomplete before; retained " + pct(mtC.after.length, mtC.before.length) + "); " +
  "8 monomial fronts, " + (8*mtC.before.length) + " combinations before, " + (8*mtC.after.length) +
  " after, " + mtDeals + " exhaustive deals, " + mtReject + " rejection probes");
coverage("u5-pk-factor-product mt", mtC.after, [[1,2,3], [-5,-4,-3,-2,-1,1,2,3,4,5], [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]]);
console.log("u5-pk-factor-product bb: " + bbDeals + " accepted (a,b,c) of " + bbBefore +
  " in range, all dealt exhaustively; distractor value-duplicate deals (u3FacDistr text dedupe, pre-existing): " + bbDupDeals);
console.log("u5-pk-factor-product random: " + sweepF + " deals, " + sweepMT + " monomial mode");
console.log(checks + " checks, " + fails + " failures");
process.exit(fails ? 1 : 0);
