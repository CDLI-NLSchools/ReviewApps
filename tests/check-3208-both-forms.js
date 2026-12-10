#!/usr/bin/env node
/* Both-forms check for Math 3208 (Dec 10, 2026).
   Jason's ruling for unsimplified calculus output, constructed-response
   half: show both forms (the rule output and the reduced form) as
   acceptable final answers. The eight entries here are bimodal class b
   (native multiple choice, stripped written self-check form sharing the
   worked solution), and the multiple-choice half was NOT ruled on, so
   the implementation is solution-only: a "can also be written as ...
   either form is acceptable" sentence on deals that are actually
   reducible, and nothing otherwise.

   Reducible means a fraction cancellation, a common factor inside a
   bracket, collected factor or root that can come out front, or
   uncollected like terms. It does not mean an expanded polynomial's
   coefficient common factor (the product modes of u4-product-quotient
   stay as they are; their share is measured and printed below), a
   numerator common factor that cancels with nothing (u7-deriv-log
   mode 2), or a sign-only rewrite.

   Method, stated plainly:
   1. The actual generators are driven exhaustively over every final
      parameter combination (Math.random is stubbed with a queue that
      selects each pick/ri outcome in turn; the tangent-normal
      polynomial modes, which resample, are covered by the sweeps and
      the hash pins instead). The both-forms sentence must appear
      exactly when an independently stated predicate says the deal is
      reducible, and never otherwise.
   2. Where it appears, the KEYED option and the alternate form are
      both parsed from the printed TeX by the small recursive-descent
      parser below (fractions, roots, powers, implicit multiplication,
      e^{...}, ln, sin, cos) and evaluated at several points. Nothing
      is taken from the generator's own formulas, so a printing error
      in either form fails here. The tangent line is an equation, so
      its two printed sides are checked for proportional coefficients
      with the reduced triple coprime.
   3. Seeded hash pins, captured from the bank BEFORE this change,
      prove the stems, option sets, correct indices and dealt
      parameters are byte-identical in behaviour: the added code
      consumes no randomness.
   4. Large seeded sweeps confirm the exact reducible shares and
      re-check every both-forms pair they deal.

   Exact shares (mode probabilities as dealt) are asserted in the
   census at the end. One fine print: the quotient mode redraws a zero
   numerator up to 40 times, so its exact share is the conditional
   share scaled by (1 - p0^41) per (a, c) pair, p0 <= 1/12; the test
   computes it that way, and the correction is below 1e-43.

   AMENDMENT, Dec 10, 2026, later the same day. Jason ruled on the
   multiple-choice half: derivative keys stay as rule output,
   u4-tangent-normal alone keys its line in lowest terms (the taught
   convention for line equations), and the two degenerate cases are
   guarded at generation. What that changes here, each item dated at
   its site below: the tangent circle mode no longer carries a
   both-forms sentence (the key IS the reduced form; the solution
   shows the division and says the unreduced equation names the same
   line), and is instead checked as lines, key and distractors
   coprime and pairwise non-proportional; u4-chain-rule redraws a
   perfect-square quadratic in root mode (10 of 324) and powerquad
   mode (12 of 714), and u4-implicit-expression redraws (2,4,2), the
   only 4ac = b^2 deal in its ranges, so those combinations leave
   the enumerations and their redraw paths are driven explicitly;
   the exact shares for those three entries and their three seeded
   hash pins move for exactly those reasons, and nothing else does. */
const fs = require("fs"), crypto = require("crypto");
const ROOT = "/home/hatch/workspace/review-app-unified";
let fails = 0, checks = 0;
function bad(m){ fails++; if(fails <= 20) console.log("FAIL " + m); }
function ok(c, m){ checks++; if(!c) bad(m); }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-3208"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-3208.js", "utf8"));
const byId = {}; BANK.forEach(e => byId[e.id] = e);
const realRandom = Math.random;

const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while(b){ const t = a % b; a = b; b = t; } return a; };
const gcd3 = (a, b, c) => gcd(gcd(a, b), c);

/* ---------------- independent TeX expression parser ----------------
   Covers the forms these entries print in a key or alternate form.
   Returns a function of {x, y}. Throws on anything it cannot read, so
   an unparseable display is a failure, not a skip. */
function parseTex(src){
  const toks = []; let i = 0;
  while(i < src.length){
    const ch = src[i];
    if(/\s/.test(ch)){ i++; continue; }
    if(ch === "\\"){ const m = src.slice(i).match(/^\\([a-zA-Z]+|.)/);
      toks.push({t: "cmd", v: m[1]}); i += m[0].length; continue; }
    if(/[0-9]/.test(ch)){ const m = src.slice(i).match(/^\d+(\.\d+)?/);
      toks.push({t: "num", v: parseFloat(m[0])}); i += m[0].length; continue; }
    if(/[a-zA-Z]/.test(ch)){ toks.push({t: "id", v: ch}); i++; continue; }
    if("{}()^+-*/=".includes(ch)){ toks.push({t: ch, v: ch}); i++; continue; }
    throw new Error("bad character '" + ch + "' in '" + src + "'");
  }
  let p = 0;
  const peek = () => toks[p], next = () => toks[p++];
  const is = (t, v) => peek() && peek().t === t && (v === undefined || peek().v === v);
  function expect(t, v){ if(!is(t, v)) throw new Error("expected " + t + " " + (v || "") + " in '" + src + "' at " + JSON.stringify(peek())); return next(); }
  const C = v => () => v;
  function expr(){
    let l = term();
    while(is("+") || is("-")){ const op = next().t, r = term(), a = l;
      l = op === "+" ? e => a(e) + r(e) : e => a(e) - r(e); }
    return l;
  }
  function startsPrimary(){
    const k = peek(); if(!k) return false;
    return k.t === "num" || k.t === "id" || k.t === "(" || k.t === "{" ||
      (k.t === "cmd" && ["frac","sqrt","ln","sin","cos","tan","left"].includes(k.v));
  }
  function term(){
    let l = factor();
    for(;;){
      if(is("*") || is("cmd", "cdot") || is("cmd", "times")){ next(); const r = factor(), a = l; l = e => a(e) * r(e); }
      else if(is("/")){ next(); const r = factor(), a = l; l = e => a(e) / r(e); }
      else if(startsPrimary()){ const r = factor(), a = l; l = e => a(e) * r(e); }
      else return l;
    }
  }
  function factor(){
    if(is("-")){ next(); const f = factor(); return e => -f(e); }
    if(is("+")){ next(); return factor(); }
    let b = primary();
    if(is("^")){ next();
      let ex;
      if(is("{")){ next(); ex = expr(); expect("}"); }
      else if(is("-")){ next(); const q = primary(); ex = e => -q(e); }
      else ex = primary();
      const a = b; b = e => Math.pow(a(e), ex(e)); }
    return b;
  }
  function group(){ expect("{"); const f = expr(); expect("}"); return f; }
  function funcArg(){
    if(is("(") || is("cmd", "left") || is("cmd", "frac") || is("cmd", "sqrt")) return factor();
    let l = null;                       /* e.g. x, 4x, 2 */
    while(peek() && (peek().t === "num" || peek().t === "id")){
      const r = factor(), a = l; l = a ? e => a(e) * r(e) : r; }
    if(!l) throw new Error("missing function argument in '" + src + "'");
    return l;
  }
  function primary(){
    const k = next();
    if(!k) throw new Error("unexpected end of '" + src + "'");
    if(k.t === "num") return C(k.v);
    if(k.t === "id"){
      if(k.v === "x") return e => e.x;
      if(k.v === "y") return e => e.y;
      if(k.v === "e") return C(Math.E);
      throw new Error("unknown letter " + k.v + " in '" + src + "'"); }
    if(k.t === "("){ const f = expr(); expect(")"); return f; }
    if(k.t === "{"){ const f = expr(); expect("}"); return f; }
    if(k.t === "cmd"){
      if(k.v === "left"){ expect("("); const f = expr(); expect("cmd", "right"); expect(")"); return f; }
      if(k.v === "frac"){ const n = group(), d = group(); return e => n(e) / d(e); }
      if(k.v === "sqrt"){ const f = is("{") ? group() : primary(); return e => Math.sqrt(f(e)); }
      const F = {ln: Math.log, sin: Math.sin, cos: Math.cos, tan: Math.tan}[k.v];
      if(F){ const f = funcArg(); return e => F(f(e)); }
    }
    throw new Error("unexpected " + JSON.stringify(k) + " in '" + src + "'");
  }
  const f = expr();
  if(p !== toks.length) throw new Error("trailing tokens in '" + src + "': " + JSON.stringify(toks.slice(p)));
  return f;
}

const POINTS = [[0.37,0.61],[1.3,-0.4],[2.7,1.1],[5.1,0.3],[8.2,-1.7],[11.3,2.2],[15.7,0.9],[-0.43,1.3]]
  .map(([x, y]) => ({x, y}));
function sameExpr(label, aTex, bTex){
  let A, B;
  try { A = parseTex(aTex); B = parseTex(bTex); }
  catch(err){ bad(label + ": " + err.message); return; }
  let used = 0;
  for(const pt of POINTS){
    const u = A(pt), v = B(pt);
    if(!Number.isFinite(u) || !Number.isFinite(v)) continue;
    used++;
    checks++;
    if(Math.abs(u - v) > 1e-9 * Math.max(1, Math.abs(u), Math.abs(v)))
      bad(label + ": '" + aTex + "' != '" + bTex + "' at x=" + pt.x + " y=" + pt.y + " (" + u + " vs " + v + ")");
  }
  ok(used >= 3, label + ": only " + used + " usable points for '" + aTex + "' vs '" + bTex + "'");
}
function lineCoeffs(tex){
  const [l, r] = tex.split("=").map(s => parseTex(s));
  const F = (x, y) => l({x, y}) - r({x, y});
  return [F(1,0) - F(0,0), F(0,1) - F(0,0), -F(0,0)];   /* ax + by = c */
}
const proportional = (A, B) =>
  [A[1]*B[2]-A[2]*B[1], A[2]*B[0]-A[0]*B[2], A[0]*B[1]-A[1]*B[0]].every(v => Math.abs(v) <= 1e-9);
function sameLine(label, aTex, bTex){
  let A, B;
  try { A = lineCoeffs(aTex); B = lineCoeffs(bTex); }
  catch(err){ bad(label + ": " + err.message); return; }
  checks++;
  const cross = [A[1]*B[2]-A[2]*B[1], A[2]*B[0]-A[0]*B[2], A[0]*B[1]-A[1]*B[0]];
  if(cross.some(v => Math.abs(v) > 1e-9) || A[0] * B[0] <= 0)
    bad(label + ": lines differ '" + aTex + "' vs '" + bTex + "' " + A + " " + B);
  ok(B.every(v => Number.isInteger(v)) && gcd3(...B) === 1,
     label + ": reduced line not coprime integers '" + bTex + "' " + B);
}

/* ---------------- driving the generators ---------------- */
const MARKER = "This can also be written as";
const TAIL = "either form is acceptable as a final answer.";
const examples = {};
function stripMath(s){ return s.replace(/\\[()]/g, "").trim(); }
function rhs(s){
  return s.replace(/^f'\(x\)\s*=\s*/, "").replace(/^\\frac\{dy\}\{dx\}\s*=\s*/, "").trim();
}
function inspect(label, id, q, reducible){
  const sol = q.solution || "";
  const n = sol.split(MARKER).length - 1;
  ok(n === (reducible ? 1 : 0),
     label + ": marker count " + n + ", reducible=" + reducible + " | " + q.prompt + " | key " + q.options[q.correct]);
  ok(sol.includes(TAIL) === !!reducible, label + ": tail wording mismatch | " + q.prompt);
  if(!reducible || n !== 1) return;
  const m = sol.match(/This can also be written as \\\( (.+?) \\\), and either form is acceptable as a final answer\.$/);
  if(!m){ bad(label + ": both-forms sentence not at the end in the expected shape: ..." + sol.slice(-200)); return; }
  const alt = m[1].trim(), key = stripMath(q.options[q.correct]);
  ok(!/undefined|NaN|\+\s*-|-\s*-|[^0-9]1[xy](?![0-9])|\^\{1\}/.test(" " + alt),
     label + ": clumsy alternate printing '" + alt + "'");
  ok(rhs(alt) !== rhs(key), label + ": alternate identical to key '" + alt + "'");
  if(id === "u4-tangent-normal") sameLine(label, key, alt);
  else sameExpr(label, rhs(key), rhs(alt));
  if(!examples[label]) examples[label] = key + "   =>   " + alt;
}
function deal(id, queue){
  const q0 = queue.slice();
  Math.random = () => { if(!q0.length) throw new Error(id + ": random queue exhausted"); return q0.shift(); };
  try {
    const q = byId[id].gen();
    if(q0.length) throw new Error(id + ": " + q0.length + " queued draws unused");
    return q;
  } finally { Math.random = realRandom; }
}
const P = (i, n) => (i + 0.5) / n;                    /* pick index i of n */
const PV = (arr, v) => P(arr.indexOf(v), arr.length);  /* pick value v */
const R = (v, a, b) => (v - a + 0.5) / (b - a + 1);    /* ri(a,b) = v */
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
const census = {};   /* label -> [reducible, total] */
function run(label, id, queue, reducible){
  census[label] = census[label] || [0, 0];
  census[label][1]++; if(reducible) census[label][0]++;
  const q = deal(id, queue); inspect(label, id, q, reducible); return q;
}

/* registrations: unchanged, all bimodal b */
const WANT = {
  "u4-chain-rule": [4, ["3.16"], 2, 2],
  "u4-chain-rule-power-fraction": [4, ["3.16"], 2, 2],
  "u4-product-quotient": [4, ["3.13","3.14"], 2, 3],
  "u4-implicit-expression": [4, ["3.18"], 2, 3],
  "u4-tangent-normal": [4, ["3.5","3.19"], 2, 2],
  "u6-trig-deriv": [6, ["3.36"], 2, 3],
  "u7-deriv-exponential": [7, ["3.42"], 2, 2],
  "u7-deriv-log": [7, ["3.44"], 2, 2]};
for(const [id, [unit, ind, level, cr]] of Object.entries(WANT)){
  const e = byId[id];
  ok(e && e.unit === unit && JSON.stringify(e.indicators) === JSON.stringify(ind) && e.level === level,
     id + ": registration moved");
  ok(window.__BANK_CRMARKS[id] === cr && window.__BANK_BIMODAL[id] === "b",
     id + ": CR marks / bimodal class moved (" + window.__BANK_CRMARKS[id] + ", " + window.__BANK_BIMODAL[id] + ")");
}

/* ---- 1. u4-chain-rule: ri(0,2), three modes at a third each ---- */
for(let a = 2; a <= 5; a++) for(let b = -8; b <= 8; b++) for(const n of [3,4,5,6])
  run("chain powerlin", "u4-chain-rule",
      [R(0,0,2), R(a,2,5), R(b,-8,8), PV([3,4,5,6], n)], gcd(a, b) > 1);
for(const a of [1,2,3]) for(const b of [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]) for(let c = 1; c <= 9; c++){
  /* b even cancels the 2; a common factor under the root comes out
     front as its square root. The second adds six deals the first
     misses (a=3, b=+-3, c in 3,6,9) and deepens the overlapping ones.
     AMENDMENT Dec 10, 2026 (later): a perfect-square quadratic under
     the root, b^2 = 4ac, is guarded at generation rather than left
     alone, ten combinations: a=1 with b=+-2,+-4,+-6, a=2,b=+-4,c=2
     and a=3,b=+-6,c=3. 324 combinations become 314. */
  if(b*b === 4*a*c) continue;
  run("chain root", "u4-chain-rule",
      [R(1,0,2), PV([1,2,3], a), PV([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6], b), R(c,1,9)],
      b % 2 === 0 || gcd3(a, b, c) > 1);
}
/* the root guard's redraw path: 2x^2 + 4x + 2 dealt first, then a live deal */
inspect("chain root guard redraw", "u4-chain-rule",
        deal("u4-chain-rule", [R(1,0,2), PV([1,2,3],2), PV([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],4), R(2,1,9),
                               PV([1,2,3],1), PV([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6],3), R(5,1,9)]),
        false);   /* sqrt(x^2 + 3x + 5), nothing cancels */
for(const b of [-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7]) for(let c = -8; c <= 8; c++) for(const n of [3,4,5]){
  /* AMENDMENT Dec 10, 2026 (later): a perfect-square inside
     (4c = b^2: b=+-2,c=1 and b=+-4,c=4, twelve combinations with n)
     is guarded at generation, the function being a plain power in
     disguise, so the both-forms collapse case never occurs and
     reducible is b even alone. 714 combinations become 702. */
  if(4*c === b*b) continue;
  run("chain powerquad", "u4-chain-rule",
      [R(2,0,2), PV([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7], b), R(c,-8,8), PV([3,4,5], n)],
      b % 2 === 0);
}
/* the powerquad guard's redraw path: (x^2 + 2x + 1) first, then live */
inspect("chain powerquad guard redraw", "u4-chain-rule",
        deal("u4-chain-rule", [R(2,0,2), PV([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7],2), R(1,-8,8),
                               PV([-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7],3), R(5,-8,8), PV([3,4,5],4)]),
        false);   /* (x^2 + 3x + 5)^4 */

/* ---- 2. u4-chain-rule-power-fraction: a, b, then ri(0,1) ---- */
for(const a of [2,3,4,5]) for(const b of [1,2,3,4,5,7]) for(const mode of [0,1])
  run("power-fraction mode " + mode, "u4-chain-rule-power-fraction",
      [PV([2,3,4,5], a), PV([1,2,3,4,5,7], b), R(mode,0,1)], gcd(a, b) > 1);

/* ---- 3. u4-product-quotient: pick([0,0,1,1,2,3]) ---- */
const expandedGCF = [0, 0];
for(const mode of [0,1])
  for(let a = 1; a <= 4; a++) for(let b = -6; b <= 6; b++)
  for(let c = 1; c <= 4; c++) for(let d = -6; d <= 6; d++){
    const cs = mode === 0 ? [3*a*c, 2*b*c, a*d] : [3*a*c, 2*a*d, b*c];
    if(gcd3(...cs) > 1) expandedGCF[mode]++;
    run("product mode " + mode, "u4-product-quotient",
        [P(mode === 0 ? 0 : 2, 6), R(a,1,4), R(b,-6,6), R(c,1,4), R(d,-6,6)], false);
  }
const NZ = [-6,-5,-4,-3,-2,-1,1,2,3,4,5,6];
let quotShare = 0, quotConditional = 0;
for(let a = 1; a <= 5; a++) for(let c = 1; c <= 5; c++){
  let red = 0, live = 0, zero = 0;
  for(const b of NZ) for(const d of NZ){
    const num = a*d - b*c;
    if(num === 0){ zero++; continue; }        /* redrawn by the guard */
    live++; if(gcd(c, d) > 1) red++;
    /* gcd(c,d) also divides the numerator, and the printed alternate
       cancels gcd(num, g^2), which is often more than g */
    run("quotient", "u4-product-quotient",
        [P(4,6), R(a,1,5), PV(NZ,b), R(c,1,5), PV(NZ,d)], gcd(c, d) > 1);
  }
  const p0 = zero / 144;
  quotConditional += red / live / 25;
  quotShare += red / live * (1 - Math.pow(p0, 41)) / 25;
}
run("product proof", "u4-product-quotient", [P(5,6)], false);
/* the guard's redraw path itself: a zero numerator, then a live deal */
inspect("quotient guard redraw", "u4-product-quotient",
        deal("u4-product-quotient", [P(4,6), R(1,1,5), PV(NZ,2), R(2,1,5), PV(NZ,4), PV(NZ,-6), PV(NZ,-6)]),
        true);   /* a=1,c=2, redrawn b=d=-6: 6/(2x-6)^2 */

/* ---- 4. u4-implicit-expression ---- */
for(const a of [2,3,4,5]) for(const b of [2,3,4,5]) for(const c of [2,3,4]) for(let k = 5; k <= 20; k++){
  /* AMENDMENT Dec 10, 2026 (later): 4ac = b^2 is guarded at
     generation. It is (2,4,2) alone in these ranges, 2(x + y)^2 = k
     with dy/dx = -1, and it is also the only constant-derivative
     case, numerator proportional to denominator being the same
     equation. 768 combinations become 752, 47 (a,b,c) triples. */
  if(4*a*c === b*b) continue;
  run("implicit", "u4-implicit-expression",
      [PV([2,3,4,5],a), PV([2,3,4,5],b), PV([2,3,4],c), R(k,5,20)],
      gcd3(2*a, b, 2*c) > 1);
}
/* the implicit guard's redraw path: (2,4,2) first, then a live deal */
inspect("implicit guard redraw", "u4-implicit-expression",
        deal("u4-implicit-expression", [PV([2,3,4,5],2), PV([2,3,4,5],4), PV([2,3,4],2),
                                        PV([2,3,4,5],3), PV([2,3,4,5],5), PV([2,3,4],3), R(11,5,20)]),
        false);   /* 3x^2 + 5xy + 3y^2 = 11, gcd(6,5,6) = 1 */

/* ---- 5. u4-tangent-normal, circle mode (35% of deals) ---- */
const TRIPLES = [[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],
                 [15,8,17],[7,24,25],[24,7,25],[9,12,15],[20,21,29],[21,20,29]];
/* AMENDMENT Dec 10, 2026 (later): the key is the reduced line on
   every deal, so there is no both-forms sentence to count (the census
   line reads 0/52 marked, 12 of the 52 having needed the division).
   Checked instead as lines from the printed TeX: the key proportional
   to x0 x + y0 y = r^2 with coprime integer coefficients, every
   distractor coprime too (reduced by its own factor, so the key does
   not stand out), no two options proportional, and the solution
   showing the division exactly when a common factor exists. */
let tangentDivided = 0;
TRIPLES.forEach((tr, i) => { for(const sx of [-1,1]) for(const sy of [-1,1]){
  const x0 = sx*tr[0], y0 = sy*tr[1], r = tr[2], g = gcd3(x0, y0, r*r);
  if(g > 1) tangentDivided++;
  const q = run("tangent circle", "u4-tangent-normal",
      [0.1, P(i, 13), PV([-1,1], sx), PV([-1,1], sy)], false);
  const cs = q.options.map(o => lineCoeffs(stripMath(o)));
  ok(q.options.length === 4, "tangent circle: option count " + q.options.length);
  ok(proportional(cs[q.correct], [x0, y0, r*r]) && cs[q.correct][0] * x0 > 0,
     "tangent circle: key is not the tangent line at (" + x0 + "," + y0 + "): " + q.options[q.correct]);
  cs.forEach((C, j) => ok(C.every(v => Number.isInteger(v)) && gcd3(...C) === 1,
     "tangent circle: option " + j + " not in lowest terms '" + q.options[j] + "' at (" + x0 + "," + y0 + ")"));
  for(let j = 0; j < 4; j++) for(let m = j + 1; m < 4; m++)
    ok(!proportional(cs[j], cs[m]),
       "tangent circle: options " + j + " and " + m + " are the same line at (" + x0 + "," + y0 + ")");
  ok(q.solution.includes("Dividing through by \\( " + g + " \\)") === (g > 1),
     "tangent circle: reduction step mismatch, g=" + g + " | " + q.prompt);
  ok(q.solution.includes("names the same line") === (g > 1),
     "tangent circle: unreduced-line note mismatch, g=" + g);
} });
ok(tangentDivided === 12, "tangent circle: " + tangentDivided + " of 52 needed the division, expected 12");

/* ---- 6. u6-trig-deriv: ri(0,6), mode 2 only ---- */
for(let a = 2; a <= 5; a++) for(let b = 2; b <= 6; b++)
  run("trig mode 0", "u6-trig-deriv", [R(0,0,6), R(a,2,5), R(b,2,6)], false);
for(let a = 2; a <= 5; a++) for(let b = 2; b <= 6; b++) for(let c = 2; c <= 5; c++) for(const n of [2,3])
  run("trig mode 1", "u6-trig-deriv", [R(1,0,6), R(a,2,5), R(b,2,6), R(c,2,5), PV([2,3],n)], false);
for(const n of [2,3,4])
  run("trig mode 2", "u6-trig-deriv", [R(2,0,6), PV([2,3,4],n)], true);
for(let b = 2; b <= 6; b++) for(let c = 2; c <= 6; c++) if(c !== b)
  run("trig mode 3", "u6-trig-deriv", [R(3,0,6), R(b,2,6), R(c,2,6)], false);
for(let b = 2; b <= 6; b++) run("trig mode 4", "u6-trig-deriv", [R(4,0,6), R(b,2,6)], false);
run("trig mode 5", "u6-trig-deriv", [R(5,0,6)], false);
for(const n of [2,3]) run("trig mode 6", "u6-trig-deriv", [R(6,0,6), PV([2,3],n)], false);

/* ---- 7. u7-deriv-exponential: ri(1,4) ----
   Mode 1 (a e^{ax+b}) and mode 2 (b ln A * A^{bx}) are clean: a common
   factor inside an exponent does not come out front, and b = -1 in
   mode 2 is a coefficient printing, not a reduction. */
for(const a of [-4,-3,-2,2,3,4,5]) for(let b = -5; b <= 5; b++)
  run("exp mode 1", "u7-deriv-exponential", [R(1,1,4), PV([-4,-3,-2,2,3,4,5],a), R(b,-5,5)], false);
for(const A of [2,3,4,5,10]) for(const b of [-3,-2,-1,2,3])
  run("exp mode 2", "u7-deriv-exponential", [R(2,1,4), PV([2,3,4,5,10],A), PV([-3,-2,-1,2,3],b)], false);
for(const n of [2,3]) for(const a of [-3,-2,-1,1,2,3])
  /* x^(n-1) always comes out, and gcd(a,n) with it on four of twelve */
  run("exp mode 3", "u7-deriv-exponential", [R(3,1,4), PV([2,3],n), PV([-3,-2,-1,1,2,3],a)], true);
for(const b of [-4,-3,-2,-1,1,2,3,4])
  run("exp mode 4", "u7-deriv-exponential", [R(4,1,4), PV([-4,-3,-2,-1,1,2,3,4],b)], b % 2 === 0);

/* ---- 8. u7-deriv-log: ri(1,4) ----
   Mode 2's numerator common factor cancels with nothing (the
   denominator is monic), and no linear factor is shared either:
   the quadratic at the numerator's root is c - b^2/4, never 0 here.
   Sign-only rewrites in mode 1 (a = -1, or any negative a with
   coprime b) are not counted; where a divisor does cancel, the
   printed form leads positive, so b = 0 reads 1/x. */
for(const a of [-4,-3,-2,-1,2,3,4]) for(let b = -6; b <= 6; b++)
  run("log mode 1", "u7-deriv-log", [R(1,1,4), PV([-4,-3,-2,-1,2,3,4],a), R(b,-6,6)], gcd(a, b) > 1);
for(const b of [-3,-2,-1,0,1,2,3]) for(const c of [3,5,6]){
  ok(4*c !== b*b, "log mode 2: shared linear factor at b=" + b + " c=" + c);
  run("log mode 2", "u7-deriv-log", [R(2,1,4), PV([-3,-2,-1,0,1,2,3],b), PV([3,5,6],c)], false);
}
for(const A of [2,3,5,10]) run("log mode 3", "u7-deriv-log", [R(3,1,4), PV([2,3,5,10],A)], false);
for(const s of ["xlnx","lnsq"]) run("log mode 4", "u7-deriv-log", [R(4,1,4), PV(["xlnx","lnsq"],s)], false);

/* ---------------- exact shares ---------------- */
const share = l => census[l][0] / census[l][1];
const EXACT = {
  "u4-chain-rule": (share("chain powerlin") + share("chain root") + share("chain powerquad")) / 3,
  "u4-chain-rule-power-fraction": (share("power-fraction mode 0") + share("power-fraction mode 1")) / 2,
  "u4-product-quotient": quotShare / 6,
  "u4-implicit-expression": share("implicit"),
  "u4-tangent-normal": 0,   /* Dec 10, 2026 (later): key reduced, no both-forms line */
  "u6-trig-deriv": 1 / 7,
  "u7-deriv-exponential": (share("exp mode 3") + share("exp mode 4")) / 4,
  "u7-deriv-log": share("log mode 1") / 4};
const PINNED = {   /* [share, how it reads] */
  /* Dec 10, 2026 (later): was 8543/19278 before the perfect-square guards */
  "u4-chain-rule": [814621/1873638, "814621/1873638 (modes 13/34, 79/157, 49/117)"],
  "u4-chain-rule-power-fraction": [1/4, "1/4"],
  "u4-product-quotient": [2509387/51439500, "quotient 2509387/8573250 of its mode, a sixth of deals"],
  "u4-implicit-expression": [24/47, "24/47 (was 25/48 before the (2,4,2) guard)"],
  "u4-tangent-normal": [0, "0 marked (was 21/260; the key is now the reduced line, 12/52 circle deals divided)"],
  "u6-trig-deriv": [1/7, "1/7"],
  "u7-deriv-exponential": [3/8, "3/8"],
  "u7-deriv-log": [19/182, "19/182 (mode 1 38/91)"]};
for(const [id, [want]] of Object.entries(PINNED))
  ok(Math.abs(EXACT[id] - want) < 1e-12, id + ": exact share " + EXACT[id] + " != pinned " + want);
ok(Math.abs(quotShare - quotConditional) < 1e-43, "quotient guard correction larger than stated");
ok(expandedGCF[0] === 2120 && expandedGCF[1] === 2120,
   "expanded-polynomial coefficient GCF census moved: " + expandedGCF);

/* -------- stems, options, parameters byte-identical to before -------- */
function rng(seed){ let a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0;
  let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* Captured Dec 10, 2026 from the bank before this change: sha256 over
   4,000 seeded deals each of [prompt, type, options, correct, _p],
   Math.random = rng(20261210 + index*1009).
   AMENDMENT Dec 10, 2026 (later): three pins recaptured, and only
   those three, because the later ruling legitimately changes their
   dealt behaviour: u4-chain-rule and u4-implicit-expression redraw
   guarded parameters (which also shifts the seeded stream after a
   guarded draw), and u4-tangent-normal keys and distracts in lowest
   terms. The other five still match the pre-change bank byte for
   byte, which is the evidence the derivative keys elsewhere stayed
   rule output. */
const HASHES = [
  ["u4-chain-rule", "0271d32dcba5596b90f224b9eedd3c5f2e515fbc8b6066179085c2343d9e3492"],
  ["u4-chain-rule-power-fraction", "085db0f45ec972eb9c1d838ca7604f915e84b3d2013b75c1c8cca981214534e0"],
  ["u4-product-quotient", "dd8cb1c8d56026297eda17da2ff0d5d1ce9139950948dcded2fd3dd8d777fb84"],
  ["u4-implicit-expression", "56757bbd7aef78a9ff783e5fb00b2f8b19ace9efa66beea4509ce26ac3c93a87"],
  ["u7-deriv-exponential", "8d1b2a8ecbc828edb632b6327483a4a52c310cb4b8d05283c5c12aabd4c3f6e5"],
  ["u7-deriv-log", "d560915fadeb2d5706ed5f0c0eb2adee4f8648735494d0c564d12140229cdb8c"],
  ["u4-tangent-normal", "e50360c4a25170567a4fdd4db691317d518d22da342ea9956967d425a90094af"],
  ["u6-trig-deriv", "f41690701647a46b2bf7459cedc09bc15c1adc221a2aaedd20a53e6a3178123b"]];
HASHES.forEach(([id, want], i) => {
  Math.random = rng(20261210 + i * 1009);
  const rows = [];
  for(let j = 0; j < 4000; j++){ const q = byId[id].gen();
    rows.push(JSON.stringify([q.prompt, q.type, q.options, q.correct, q._p])); }
  Math.random = realRandom;
  const got = crypto.createHash("sha256").update(rows.join("\n")).digest("hex");
  ok(got === want, id + ": stem/options/parameters hash moved\n  got  " + got + "\n  want " + want);
});

/* ---------------- large seeded sweeps ---------------- */
const SWEEP = 15000, sweepRows = [];
Object.keys(EXACT).forEach((id, i) => {
  Math.random = rng(977 + i * 131);
  let marked = 0;
  for(let j = 0; j < SWEEP; j++){
    const q = byId[id].gen(), has = (q.solution || "").includes(MARKER);
    if(has) marked++;
    /* tangent-normal's polynomial modes are only reachable here */
    if(id === "u4-tangent-normal" && q._p.mode !== "implicit")
      ok(!has, "tangent polynomial mode grew a both-forms line: " + q.prompt);
    if(has) inspect("sweep " + id, id, q, true);
    else ok(!(q.solution || "").includes(TAIL), id + ": tail without marker");
  }
  Math.random = realRandom;
  const p = EXACT[id], sd = Math.sqrt(p * (1 - p) / SWEEP);
  ok(Math.abs(marked / SWEEP - p) < 5 * sd + 1e-9,
     id + ": sweep share " + marked + "/" + SWEEP + " against exact " + p);
  sweepRows.push([id, marked]);
});

console.log("exhaustive census (reducible/total final parameter combinations):");
for(const [l, [r, t]] of Object.entries(census)) console.log("  " + l + ": " + r + "/" + t);
console.log("  expanded product polynomials with a coefficient common factor (not counted, no line): " +
            expandedGCF[0] + "/" + census["product mode 0"][1] + " and " +
            expandedGCF[1] + "/" + census["product mode 1"][1] + " (265/338 each)");
console.log("exact reducible share of deals, and the seeded sweep:");
for(const [id, marked] of sweepRows)
  console.log("  " + id + ": " + (100 * EXACT[id]).toFixed(4) + "%  [" + PINNED[id][1] + "]  sweep " +
              marked + "/" + SWEEP + " = " + (100 * marked / SWEEP).toFixed(2) + "%");
console.log("one printed pair per reducible mode (first dealt):");
for(const [l, s] of Object.entries(examples)) if(!l.startsWith("sweep")) console.log("  " + l + ": " + s);
console.log("checks=" + checks);
console.log(fails ? "check-3208-both-forms: " + fails + " FAILURES" : "check-3208-both-forms: ALL PASS");
process.exit(fails ? 1 : 0);
