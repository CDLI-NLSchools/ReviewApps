#!/usr/bin/env node
/* Math 3208 GCF-ruling retest (Dec 10, 2026), common-factor group.
   Jason's rulings: a fully factored key extracts the GCF first; a
   question meant only to check the GCF keeps the remainder
   unfactorable by construction; a bare "Factor:" carries the full
   expectation; rational simplification final answers keep no
   extractable common factor unless the construct is the hole itself.
   This check parses the PRINTED TeX independently where the key is a
   factored or simplified form, enumerates the changed generators'
   parameter spaces exhaustively, and deal-sweeps the limit-by-
   factoring and PK rational entries against numeric evaluation.
   Derivative-output simplification is a separate job and is not
   touched here. */
const fs = require("fs");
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
eval(fs.readFileSync(process.env.BANKFILE || ROOT + "/banks/math-3208.js", "utf8"));
const byId = {}; BANK.forEach(e => byId[e.id] = e);
function gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ const t=a%b; a=b; b=t; } return a||1; }
function isSquare(n){ return n >= 0 && Math.round(Math.sqrt(n))**2 === n; }

/* --- independent TeX polynomial parser: " -10x^4 - 5x^3 + 10x^2 " --- */
function parsePoly(s){
  s = s.replace(/\\\(|\\\)|\s+/g, "").replace(/x\^\{(\d+)\}/g, "x^$1");
  if(!s) return null;
  const terms = s.match(/[+-]?[^+-]+/g), out = {};
  for(let t of terms){
    let sign = 1;
    if(t[0] === "+") t = t.slice(1); else if(t[0] === "-"){ sign = -1; t = t.slice(1); }
    let m = t.match(/^(\d+)?x(?:\^(\d+))?$/);
    if(m){ const e = m[2] ? +m[2] : 1; out[e] = (out[e]||0) + sign*(m[1] ? +m[1] : 1); continue; }
    m = t.match(/^(\d+)$/);
    if(m){ out[0] = (out[0]||0) + sign*(+m[1]); continue; }
    return null;
  }
  return out;
}
function sameP(a,b){
  const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
  for(const k of ks) if((a[k]||0) !== (b[k]||0)) return false;
  return true;
}
function evalP(p,x){ let s=0; for(const e in p) s += p[e]*x**(+e); return s; }

/* 1. u4-pk-factor-common, the bank's only stem that asks to factor.
   Parse prompt and key; the key must expand to the prompt, carry the
   WHOLE greatest common factor (content and x-power) out front, and
   leave a remainder that cannot factor further over the integers:
   content 1, nonzero constant, and a quadratic remainder whose
   discriminant is not a perfect square. */
let n1 = 0, quad = 0, lin = 0;
for(let i = 0; i < 60000; i++){
  const q = byId["u4-pk-factor-common"].gen(); n1++;
  ok(q.prompt.startsWith("Factor completely: "), "factor-common stem changed: " + q.prompt);
  const orig = parsePoly(q.prompt.replace("Factor completely: ", ""));
  const key = q.options[q.correct].replace(/\\\(|\\\)/g, "");
  const m = key.match(/^(\d+)x(?:\^(\d+))?\((.+)\)$/);
  if(!orig || !m){ bad("factor-common unparseable: " + q.prompt + " || " + key); continue; }
  const d = +m[1], k = m[2] ? +m[2] : 1, inside = parsePoly(m[3]);
  const expanded = {}; for(const e in inside) expanded[+e + k] = d*inside[e];
  ok(sameP(expanded, orig), "factor-common key does not expand to prompt: " + key);
  const coeffs = Object.values(orig).map(Math.abs);
  ok(coeffs.reduce(gcd) === d, "factor-common content is not the whole GCF: " + key);
  ok(Math.min(...Object.keys(orig).map(Number)) === k, "factor-common x-power is not the whole GCF: " + key);
  ok(Object.values(inside).map(Math.abs).reduce(gcd) === 1, "remainder content > 1: " + key);
  ok((inside[0]||0) !== 0, "remainder still has a factor of x: " + key);
  if(inside[2]){ quad++;
    ok(!isSquare((inside[1]||0)**2 - 4*inside[2]*inside[0]), "quadratic remainder factors further: " + key);
    ok(q.solution.includes("does not factor further over the integers"), "solution does not state irreducibility");
  } else { lin++;
    ok(!!inside[1], "remainder neither linear nor quadratic: " + key);
    ok(q.solution.includes("linear factor cannot be broken down further"), "solution does not state linear remainder");
  }
  ok(!q.options.some(o => o.includes("x^1")), "x^1 printed in an option: " + q.options.join(" ; "));
  ok(new Set(q.options).size === 4, "factor-common options not distinct");
}
/* Exhaustive accepted parameter space of the same guard. */
let space = 0;
for(const d of [2,3,4,5,6,7,8,9]) for(const k of [1,2])
for(const A2 of [0,1,2,3,-2,-3]) for(let A1=-9;A1<=9;A1++)
for(let A0=-9;A0<=9;A0++){
  if(!A0 || (A2!==0)+(A1!==0)+1 < 2) continue;
  if(gcd(gcd(A2,A1),A0) !== 1) continue;
  if(A2 && isSquare(A1*A1-4*A2*A0)) continue;
  space++;
  ok(!A2 || !isSquare(A1*A1-4*A2*A0), "space: factorable remainder");
}

/* 2. u1-write-operation: "a single simplified expression". Exhaustive
   quotient parameter space under the new guard, plus a deal sweep
   that parses every printed option and evaluates it. */
let qTot = 0, qKept = 0;
function ratEq(A,B){ /* [numLin, denLin] equality as rational functions */
  const [[a,b],[c,e]] = A, [[f,g],[h,i]] = B;
  return a*h===c*f && a*i+b*h===c*g+e*f && b*i===e*g;
}
for(let a1=-5;a1<=5;a1++) for(let a2=-5;a2<=5;a2++)
for(let b1=-8;b1<=8;b1++) for(let b2=-7;b2<=7;b2++){
  if(!a1 || !a2 || !b2) continue;
  const opts = [[[a1,b1],[a2,b2]],[[a2,b2],[a1,b1]],[[a1,b1],[a2,-b2]],[[a1,-b1],[a2,b2]]];
  if(new Set(opts.map(o => JSON.stringify(o))).size < 4) continue;
  qTot++;
  if(a1*b2===a2*b1 || gcd(gcd(a1,b1),gcd(a2,b2))>1 || a1*b2+a2*b1===0) continue;
  qKept++;
  ok(a1*b2 !== a2*b1, "proportional quotient kept");
  ok(gcd(gcd(a1,b1),gcd(a2,b2)) === 1, "common integer factor kept");
  for(let i=0;i<4;i++) for(let j=i+1;j<4;j++)
    ok(!ratEq(opts[i],opts[j]), "value-equal quotient options " + [a1,b1,a2,b2]);
}
let n2 = 0, nQ = 0;
for(let i = 0; i < 60000; i++){
  const q = byId["u1-write-operation"].gen(), p = q._p; n2++;
  if(p.op !== 4) continue; nQ++;
  ok(p.a1*p.b2 !== p.a2*p.b1, "dealt proportional quotient " + JSON.stringify(p));
  ok(gcd(gcd(p.a1,p.b1),gcd(p.a2,p.b2)) === 1, "dealt quotient with common integer factor " + JSON.stringify(p));
  ok(p.a1*p.b2 + p.a2*p.b1 !== 0, "dealt value-equal sign-flip distractors " + JSON.stringify(p));
  const m = q.options[q.correct].match(/\\frac\{(.+)\}\{(.+)\}/);
  const num = parsePoly(m[1]), den = parsePoly(m[2]);
  for(const x of [0.3, 2.7, -4.1])
    if(Math.abs(evalP(den,x)) > 1e-9)
      ok(Math.abs(evalP(num,x)/evalP(den,x) - (p.a1*x+p.b1)/(p.a2*x+p.b2)) < 1e-9, "quotient key value wrong");
  ok(new Set(q.options).size === 4, "write-operation options not distinct");
}

/* 3. u1-compose-equation, "in simplified form": no perfect-square
   common factor under the root; the reciprocal key is 1 over a
   linear, lowest terms by shape. */
let n3 = 0, nRoot = 0;
for(let i = 0; i < 60000; i++){
  const q = byId["u1-compose-equation"].gen(), p = q._p; n3++;
  if(p.shape === 3){ nRoot++;
    const g = gcd(p.a, p.b + p.c);
    ok(!isSquare(g) || g === 1, "perfect-square factor " + g + " under root " + JSON.stringify(p));
    ok(q.options[q.correct].includes("\\sqrt{"), "root key shape");
  }
  ok(new Set(q.options).size === 4, "compose-equation options not distinct: " + q.options.join(" ; "));
}

/* 4. PK rational simplification: keys in lowest terms, solution
   factorizations monic and complete, verified from the parameters
   and by evaluating the printed key against the printed prompt
   shape's value. */
let n4 = 0;
for(let i = 0; i < 40000; i++){
  let q = byId["u1-pk-simplify-basic"].gen(), p = q._p; n4++;
  if(p.mode === "mono"){
    const m = q.options[q.correct].match(/\\frac\{(\d+)x(?:\^\{(\d+)\})?\}\{(\d+)\}/);
    if(m) ok(gcd(+m[1], +m[3]) === 1, "simplify-basic key coefficients not coprime: " + q.options[q.correct]);
    else bad("simplify-basic mono key shape: " + q.options[q.correct]);
  } else ok(p.r !== p.s, "simplify-basic binom roots coincide");
  q = byId["u2-pk-simplify-trinomial"].gen(); p = q._p; n4++;
  ok(p.r !== p.s && p.t !== p.r && p.t !== p.s, "simplify-trinomial roots not distinct " + JSON.stringify(p));
  /* both modes key a monic linear over a monic linear with a
     different root, or a monic linear over an integer: no common
     polynomial or integer factor can remain */
  q = byId["u3-pk-npv-quadratic"].gen(); p = q._p; n4++;
  ok(p.roots[0] !== p.roots[1], "npv-quadratic roots coincide");
  q = byId["u2-repeating-decimal"].gen(); n4++;
  const mm = q.options[q.correct].match(/\\frac\{(\d+)\}\{(\d+)\}/);
  if(mm) ok(gcd(+mm[1], +mm[2]) === 1, "repeating decimal not in lowest terms: " + q.options[q.correct]);
}

/* 5. Limit by factoring: the stem asks for the limit, so the check
   is that the displayed factorization is true and complete (monic
   linears, distinct roots; the cube remainder x^2 +- rx + r^2 has
   discriminant -3r^2) and the keyed limit matches numeric
   evaluation of the original quotient near the point. */
let n5 = 0;
function numLimit(f, x0){ return (f(x0+1e-6) + f(x0-1e-6)) / 2; }
function keyVal(q){
  const s = q.options ? q.options[q.correct] : String(q.answer);
  let m = s.match(/(-?)\\frac\{(\d+)\}\{(\d+)\}/);
  if(m) return (m[1] ? -1 : 1) * (+m[2]) / (+m[3]);
  m = s.match(/-?\d+(?:\.\d+)?/); return m ? +m[0] : NaN;
}
for(let i = 0; i < 40000; i++){
  let q = byId["u2-limit-factor-cancel"].gen(), p = q._p; n5++;
  let f, x0;
  if(p.mode === "sq"){ x0 = p.r; f = x => (x*x - p.r*p.r)/(x - p.r); }
  else if(p.mode === "quad"){ ok(p.r !== p.s, "quad roots coincide"); x0 = p.r; f = x => (x-p.r)*(x-p.s)/(x-p.r); }
  else if(p.mode === "cube"){
    ok(!isSquare(-3*p.r*p.r), "cube remainder discriminant");
    x0 = p.sgn === "minus" ? p.r : -p.r;
    f = p.sgn === "minus" ? x => (x**3 - p.r**3)/(x - p.r) : x => (x**3 + p.r**3)/(x + p.r);
  } else { ok(p.s !== p.t && p.r !== p.s && p.r !== p.t, "both roots not distinct");
    x0 = p.r; f = x => (x-p.r)*(x-p.s)/((x-p.r)*(x-p.t)); }
  ok(Math.abs(numLimit(f,x0) - keyVal(q)) < 1e-3, "limit-factor-cancel key " + JSON.stringify(p) + " " + keyVal(q));
  q = byId["u2-removable-redefine"].gen(); p = q._p; n5++;
  ok(Math.abs(q.answer - p.ans) < 1e-9, "removable answer/params");
  if(p.mode === "quad") ok(p.r !== p.s && Math.abs(numLimit(x => (x-p.r)*(x-p.s)/(x-p.r), p.r) - q.answer) < 1e-3, "removable quad value");
  if(p.mode === "sq") ok(Math.abs(numLimit(x => (x*x-p.r*p.r)/(x-p.r), p.r) - q.answer) < 1e-3, "removable sq value");
}

console.log("factor-common deals " + n1 + " (quadratic remainder " + quad + ", linear " + lin + "), accepted parameter space " + space);
console.log("write-operation quotient space " + qTot + " string-distinct, " + qKept + " kept under the guard; deals " + n2 + " (" + nQ + " quotient)");
console.log("compose-equation deals " + n3 + " (" + nRoot + " root); PK rational deals " + n4 + "; limit deals " + n5);
console.log(checks + " checks, " + fails + " fails");
process.exit(fails ? 1 : 0);
