#!/usr/bin/env node
/* u3-func-diff-simple repair check (Dec 10, 2026).
   Usage:
     node verify-u3-func-diff-simple.js [bank-u3-path] [--audit]
   Default (strict): drives the ACTUAL generator in the given bank copy
   through every parameter combination (xy: p, q in -6..6; xx: same with
   p != q, plus queued p = q redraws exercising the guard) by queueing
   ri/pick, then a random sweep. Every printed stem, option and solution
   equation is parsed by an independent recursive-descent evaluator on a
   5x5 grid (never the generator's formulas; u and v, where the solution
   assigns them, are read from the printed assignments). Confirms per
   deal: key equals stem, exactly 4 options, no distractor equal in value
   to the stem or another option, every displayed/inline equation true,
   "Factor fully:" stem, GCF check first, key bold, and the key fully
   factored as printed (front factor = coefficient GCF of the printed
   stem; every bracket primitive, linear, nonconstant).
   --audit: same enumeration, counts only (for the pre-repair file). */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
const BANKPATH = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : __dirname + "/../banks/math-2200/bank-u3.js";
const AUDIT = process.argv.includes("--audit");
let fails = 0, checks = 0;
const stats = { deals:0, wrongKey:0, badOptCount:0, distractorEqual:0, dupValue:0, equations:0, falseEq:0 };
function bad(m){ fails++; if (fails <= 15) console.log("FAIL " + m); }
function ok(c, m){ checks++; if (!c && !AUDIT) bad(m); return c; }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-2200"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-2200/bank-helpers.js", "utf8"));
eval(fs.readFileSync(BANKPATH, "utf8"));
const entry = BANK.find(e => e.id === "u3-func-diff-simple");
if (!entry) { console.log("FAIL entry missing"); process.exit(1); }

/* --- independent evaluator for printed TeX algebra in x, y, u, v --- */
function evaluate(tex, env){
  let s = tex.replace(/\\left|\\right/g, "").replace(/\\times/g, "*").replace(/\\cdot/g, "*")
             .replace(/\s+/g, "").replace(/\\\(|\\\)|\\\[|\\\]/g, "")
             .replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0;
  const peek = () => s[i];
  function expr(){ let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; const t = term(); v = op === "+" ? v + t : v - t; }
    return v; }
  function term(){ let v = factor();
    for (;;){
      if (peek() === "*"){ i++; v *= factor(); }
      else if (peek() !== undefined && /[0-9a-z(]/.test(peek())) v *= factor();
      else break; }
    return v; }
  function factor(){
    if (peek() === "-"){ i++; return -factor(); }
    if (peek() === "+"){ i++; return factor(); }
    let v = base();
    if (peek() === "^"){ i++; v = Math.pow(v, base()); }
    return v; }
  function base(){
    if (peek() === "-"){ i++; return -base(); }
    if (peek() === "+"){ i++; return base(); }
    if (peek() === "("){ i++; const v = expr(); if (s[i++] !== ")") throw new Error("paren in " + tex); return v; }
    let m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i));
    if (m){ i += m[0].length; return parseFloat(m[0]); }
    const c = s[i++];
    if (c in env) return env[c];
    throw new Error("bad token " + c + " in " + tex); }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
const gcd = (a,b) => { a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a; };
function coeffGcf(tex){ /* coefficient GCF of a printed degree-<=2 polynomial, by finite differences */
  const f = (x,y) => evaluate(tex, {x, y, u:0, v:0});
  const c00=f(0,0), cx2=(f(1,0)-2*c00+f(-1,0))/2, cx=(f(1,0)-f(-1,0))/2;
  const cy2=(f(0,1)-2*c00+f(0,-1))/2, cy=(f(0,1)-f(0,-1))/2;
  const cxy=f(1,1)-cx2-cx-cy2-cy-c00;
  return [cx2,cx,cy2,cy,cxy,c00].reduce((g,c)=>gcd(g,Math.round(c)),0) || 1;
}
function splitFactors(tex){
  let s = tex.replace(/\s+/g,"").replace(/\\\(|\\\)/g,"");
  const brackets=[]; let front="", i=0;
  while (i < s.length){
    if (s[i] === "("){ let depth=0, j=i;
      for (; j<s.length; j++){ if (s[j]==="(") depth++; else if (s[j]===")" && --depth===0) break; }
      brackets.push(s.slice(i+1,j)); i=j+1;
    } else { front += s[i]; i++; } }
  return {front, brackets};
}

function checkDeal(q, label){
  stats.deals++;
  const stemM = q.prompt.match(/\\\(([\s\S]*?)\\\)/);
  if (!ok(!!stemM, label+" stem found: "+q.prompt)) return null;
  const stem = stemM[1];
  /* u, v from the solution's own printed assignments, if any */
  const uM = q.solution.match(/\\\(u = ([\s\S]*?)\\\)/), vM = q.solution.match(/\\\(v = ([\s\S]*?)\\\)/);
  const GRID = [];
  for (const x of [-3,-1,0,2,5]) for (const y of [-2,0,1,3,6]){
    const e = {x, y, u:x+2, v:y-1};
    if (uM) e.u = evaluate(uM[1], e);
    if (vM) e.v = evaluate(vM[1], e);
    GRID.push(e);
  }
  const sigCache = new Map();
  const sig = tex => { if (!sigCache.has(tex)) sigCache.set(tex, GRID.map(e => evaluate(tex, e)).join(",")); return sigCache.get(tex); };
  const stemSig = sig(stem);
  if (q.options.length !== 4) stats.badOptCount++;
  ok(q.options.length === 4, label+" four options, saw "+q.options.length+" "+q.prompt+" | "+q.options.join("  "));
  const key = q.options[q.correct];
  if (sig(key) !== stemSig) stats.wrongKey++;
  ok(sig(key) === stemSig, label+" key equals stem: "+stem+" vs "+key);
  const seen = new Set();
  q.options.forEach((o, idx) => {
    const sg = sig(o);
    if (seen.has(sg)) stats.dupValue++;
    ok(!seen.has(sg), label+" duplicate option value "+o+" in "+q.prompt);
    seen.add(sg);
    if (idx !== q.correct){
      if (sg === stemSig) stats.distractorEqual++;
      ok(sg !== stemSig, label+" distractor equals original: "+o);
    }
  });
  const eqs = [...q.solution.matchAll(/\\\[([\s\S]*?)\\\]/g)].map(m=>m[1])
    .concat([...q.solution.matchAll(/\\\(([\s\S]*?)\\\)/g)].map(m=>m[1]).filter(t=>t.includes("=")));
  eqs.forEach(eq => {
    const parts = eq.split("=").map(p=>p.trim()).filter(Boolean);
    for (let k=1;k<parts.length;k++){
      stats.equations++;
      if (sig(parts[0]) !== sig(parts[k])) stats.falseEq++;
      ok(sig(parts[0]) === sig(parts[k]), label+" solution equation true: "+eq);
    }
  });
  if (!AUDIT){
    ok(q.prompt.startsWith("Factor fully:"), label+" stem says Factor fully: "+q.prompt);
    ok(q.solution.startsWith("First check for a greatest common factor:"), label+" solution opens with GCF check");
    ok(q.solution.includes("<b>\\("+key.replace(/\\\(|\\\)/g,"")+"\\)</b>"), label+" key bold in solution: "+key);
    /* fully factored as printed */
    const {front, brackets} = splitFactors(key);
    const fam = q._p.fam;
    if (fam === "xy"){
      ok(front === "" && brackets.length === 2, label+" xy key two brackets, no front: "+key);
      ok(coeffGcf(stem) === 1, label+" xy stem coefficient GCF 1");
    } else {
      ok(brackets.length <= 1, label+" xx key at most one bracket: "+key);
      const m = front.match(/^(-?\d*)(x?)$/);
      ok(!!m, label+" xx front numeric/monomial: "+key);
      if (m){
        const c = m[1]==="" ? 1 : m[1]==="-" ? -1 : parseInt(m[1],10);
        ok(Math.abs(c) === coeffGcf(stem), label+" xx |front| "+Math.abs(c)+" = stem coefficient GCF "+coeffGcf(stem)+" in "+key);
        ok(brackets.length===1 || m[2]==="x", label+" xx key nonconstant: "+key);
      }
    }
    brackets.forEach(b => {
      ok(coeffGcf(b) === 1, label+" bracket primitive: ("+b+") in "+key);
      ok(!/\^/.test(b), label+" bracket linear: ("+b+")");
      ok(/[xy]/.test(b), label+" bracket nonconstant: ("+b+")");
    });
  }
  return {stem, key, prompt:q.prompt};
}

/* --- exhaustive: queued ri/pick through the actual generator --- */
const realRi = ri, realPick = pick, realRandom = Math.random;
let riQ = [], pickQ = [];
ri = function(a,b){ if (!riQ.length) throw new Error("ri queue empty"); const v=riQ.shift();
  if (v<a||v>b) throw new Error("queued ri "+v+" outside "+a+".."+b); return v; };
pick = function(arr){ if (!pickQ.length) throw new Error("pick queue empty"); const v=pickQ.shift();
  if (!arr.includes(v)) throw new Error("queued pick "+v+" not in "+arr); return v; };
Math.random = function(){ return 0.42; };

const perFam = {};
for (const fam of ["xy","xx"]){
  const prompts = new Set(), keys = new Set(); let n=0, wrong0=stats.wrongKey;
  for (let p=-6;p<=6;p++) for (let q=-6;q<=6;q++){
    if (fam==="xx" && p===q) continue;
    pickQ=[fam]; riQ=[p,q];
    const r = checkDeal(entry.gen(), fam+" p="+p+" q="+q);
    if (r){ prompts.add(r.prompt); keys.add(r.key); }
    n++;
  }
  perFam[fam] = {n, prompts:prompts.size, keys:keys.size, wrong:stats.wrongKey-wrong0};
}
/* guard: xx dealt p = q must redraw q */
let guardDeals = 0;
for (let p=-6;p<=6;p++){
  const q2 = p===6 ? -6 : p+1;
  pickQ=["xx"]; riQ=[p,p,q2];
  const q = entry.gen();
  ok(q._p.p===p && q._p.q===q2, "guard p="+p+" redrew q to "+q2+", saw "+JSON.stringify(q._p));
  checkDeal(q, "guard p="+p); guardDeals++;
}
ri = realRi; pick = realPick; Math.random = realRandom;

let sweep = 0;
if (!AUDIT) for (let n=0;n<20000;n++){ checkDeal(entry.gen(), "sweep "+n); sweep++; }

console.log((AUDIT?"AUDIT ":"")+"u3-func-diff-simple ["+BANKPATH+"]");
console.log("  exhaustive xy: "+perFam.xy.n+" deals, "+perFam.xy.prompts+" distinct prompts, "+perFam.xy.keys+" distinct keys, "+perFam.xy.wrong+" wrong keys");
console.log("  exhaustive xx: "+perFam.xx.n+" deals, "+perFam.xx.prompts+" distinct prompts, "+perFam.xx.keys+" distinct keys, "+perFam.xx.wrong+" wrong keys");
console.log("  guard redraw deals: "+guardDeals+"; random sweep: "+sweep);
console.log("  totals: "+JSON.stringify(stats)+"; "+checks+" checks, "+fails+" failures");
process.exit(fails ? 1 : 0);
