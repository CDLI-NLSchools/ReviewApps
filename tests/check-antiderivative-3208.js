#!/usr/bin/env node
/* Antiderivative display check for Math 3208 (Dec 10, 2026).
   The bracket displays in u8-definite-eval and u8-area-under omitted the
   trailing zero constant from the coefficient list, and u8PFr reads the
   degree from the list length, so every exponent printed one too low
   (integral of 2x + 2 shown as [x + 2]) while the numeric keys were right.
   This check parses the PRINTED TeX independently, differentiates every
   displayed polynomial antiderivative, and confirms it returns the
   integrand and that bracket evaluations match the keyed values. */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
let fails = 0, checks = 0;
function bad(m){ fails++; if(fails <= 15) console.log("FAIL " + m); }
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-3208"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-3208.js", "utf8"));

/* --- independent TeX polynomial parser: returns {exp: coeff} or null --- */
function parsePoly(tex, v){
  let s = tex.replace(/\s+/g, "");
  if(!s || /\\(sin|cos|tan|ln|sec|sqrt)|e\^/.test(s)) return null;
  s = s.replace(/\\frac\{(-?\d+(?:\.\d+)?)\}\{(-?\d+(?:\.\d+)?)\}/g,
                (m,n,d) => "(" + String(parseFloat(n)/parseFloat(d)).replace("-", "m") + ")");
  if(s.includes("\\")) return null;
  const terms = s.match(/[+-]?[^+-]+/g); if(!terms) return null;
  const out = {};
  for(let t of terms){
    let sign = 1;
    if(t[0] === "+") t = t.slice(1); else if(t[0] === "-"){ sign = -1; t = t.slice(1); }
    let m = t.match(new RegExp("^(?:\\((m?[\\d.]+)\\)|([\\d.]+))?" + v + "(?:\\^\\{(\\d+)\\})?$"));
    if(m){ const c = m[1] !== undefined ? +String(m[1]).replace("m","-") : (m[2] !== undefined ? +m[2] : 1);
           const e = m[3] !== undefined ? +m[3] : 1; out[e] = (out[e]||0) + sign*c; continue; }
    m = t.match(/^(?:\((m?[\d.]+)\)|([\d.]+))$/);
    if(m){ out[0] = (out[0]||0) + sign*(m[1] !== undefined ? +String(m[1]).replace("m","-") : +m[2]); continue; }
    return null;
  }
  return out;
}
function deriv(p){ const o = {}; for(const e in p) if(+e > 0) o[e-1] = p[e]*e; return o; }
function evalP(p,x){ let s = 0; for(const e in p) s += p[e]*Math.pow(x,+e); return s; }
function sameP(a,b){
  const ks = new Set([...Object.keys(a), ...Object.keys(b)]);
  for(const k of ks) if(Math.abs((a[k]||0) - (b[k]||0)) > 1e-9) return false;
  return true;
}
function csPoly(cs){ const o = {}; cs.forEach((c,i) => { if(c) o[cs.length-1-i] = c; }); return o; }
function checkAnti(label, antiTex, v, integrand){
  const A = parsePoly(antiTex, v);
  if(!A){ bad(label + ": unparseable antiderivative '" + antiTex + "'"); return null; }
  checks++;
  if(!sameP(deriv(A), integrand)) bad(label + ": d/d" + v + " [" + antiTex + "] != integrand " + JSON.stringify(integrand));
  return A;
}

const bracketRe = /\\int_\{(-?\d+)\}\^\{(-?\d+)\} \\left\( (.+?) \\right\) \\, d([xt])[\s\S]*?\\left\[ (.+?) \\right\]_\{(-?\d+)\}\^\{(-?\d+)\}/g;
let bracketCount = {};
function sweepQuestion(e, q){
  const sol = q.solution || "";
  for(const m of sol.matchAll(bracketRe)){
    const integrand = parsePoly(m[3], m[4]);
    if(!integrand) continue;
    bracketCount[e.id] = (bracketCount[e.id]||0) + 1;
    const A = checkAnti(e.id + " bracket", m[5], m[4], integrand);
    if(A && typeof q.answer === "number"){
      checks++;
      const val = evalP(A, +m[7]) - evalP(A, +m[6]);
      if(Math.abs(val - q.answer) > 1e-9) bad(e.id + ": bracket value " + val + " != key " + q.answer + " [" + m[5] + "]");
    }
  }
  // indefinite polynomial integrals printed in solutions: \int (P) dx &= Q + C
  for(const m of sol.matchAll(/\\int \\left\( (.+?) \\right\) \\, dx &= (.+?) \+ C/g)){
    const integrand = parsePoly(m[1], "x");
    if(integrand) checkAnti(e.id + " indefinite", m[2], "x", integrand);
  }
}

/* 1. Whole-bank deal sweep: every entry, so no unit can hide the family. */
let deals = 0;
for(const e of BANK) for(let i = 0; i < 400; i++){ deals++; sweepQuestion(e, e.gen()); }

/* 2. Deep sweep of every Unit 8 entry, plus targeted display checks. */
const byId = {}; BANK.forEach(e => byId[e.id] = e);
function grab(sol, re){ const m = sol.match(re); return m ? m[1] : null; }
for(const e of BANK.filter(e => e.unit === 8)){
  for(let i = 0; i < 20000; i++){
    const q = e.gen(); deals++; sweepQuestion(e, q);
    const p = q._p || {}, sol = q.solution || "";
    if(e.id === "u8-particular-solution"){
      checkAnti(e.id + " F", grab(sol, /F\(x\) &= (.+?) \+ C/), "x", csPoly(p.coeffs));
    } else if(e.id === "u8-motion-velocity" && p.askPos){
      checkAnti(e.id + " s", grab(sol, /s\(t\) &= (.+?) \\\\/), "t", csPoly(p.coeffs));
    } else if(e.id === "u8-motion-acceleration"){
      const v = checkAnti(e.id + " v", grab(sol, /v\(t\) &= (.+?) \\\\/), "t", csPoly(p.pq));
      if(v) checkAnti(e.id + " s", grab(sol, /s\(t\) &= (.+?) \\\\/), "t", v);
    } else if(e.id === "u8-add-particular-constant"){
      checkAnti(e.id + " F", grab(sol, /F\(x\) &= (.+?) \+ C/), "x", csPoly([p.A, p.B]));
    } else if(e.id === "u8-add-notation-correct-equation"){
      const key = q.options[q.correct];
      const m = key.match(/\\int \\left\( (.+?) \\right\) \\, dx = (.+?) \+ C/);
      if(m) checkAnti(e.id + " key", m[2], "x", parsePoly(m[1], "x")); else bad(e.id + ": key shape " + key);
    } else if(e.id === "u8-general-antiderivative"){
      // differentiate the keyed term list independently, term by term
      const d = t => t.k === 'p' ? (t.n === 0 ? null : {k:'p', c:t.c*t.n, n:t.n-1})
                   : t.k === 'q' ? {k:'p', c:-t.c, n:-2}
                   : t.k === 'l' ? {k:'r', c:t.c}
                   : t.k === 'e' ? {k:'e', c:t.c*t.b, b:t.b}
                   : t.k === 's' ? {k:'c', c:t.c*t.b, b:t.b}
                   : {k:'s', c:-t.c*t.b, b:t.b};
      const back = p.keyT.map(d).filter(Boolean);
      checks++;
      const norm = ts => ts.map(t => [t.k, +t.c.toFixed(9), t.n||0, t.b||0].join(":")).sort().join("|");
      if(norm(back) !== norm(p.terms)) bad(e.id + ": keyT derivative != terms " + norm(back) + " vs " + norm(p.terms));
    } else if(e.id === "u8-definite-eval" && p.kind === "cur"){
      const anti = {sin:x=>-Math.cos(x), cos:x=>Math.sin(x), sec2:x=>Math.tan(x),
                    exp:x=>Math.exp(x), rec:x=>Math.log(Math.abs(x))}[p.fid];
      const shown = {sin:"-\\cos x", cos:"\\sin x", sec2:"\\tan x", exp:"e^{x}", rec:"\\ln|x|"}[p.fid];
      checks++;
      if(!sol.includes("\\left[ " + shown + " \\right]")) bad(e.id + " curated display missing " + shown);
      if(Math.abs(anti(p.b) - anti(p.a) - q.answer) > 1e-9) bad(e.id + " curated value wrong");
    }
  }
}

/* 3. Exhaustive coefficient enumeration of the two fixed displays'
      construction (u8PFr over the antiderivative coefficients plus the
      trailing zero), parsed back and differentiated. */
let combos = 0;
function exhaust(csList, label){
  for(const cs of csList){
    combos++;
    const FCs = cs.map((c,i) => c/(cs.length-i)).concat([0]);
    checkAnti(label + " " + cs, u8PFr(FCs), "x", csPoly(cs));
  }
}
const definite = [];
for(let a=-5;a<=5;a++) if(a) for(let b=-5;b<=5;b++) for(let c=-5;c<=5;c++){
  definite.push([a,b,c]);
  for(let d=-5;d<=5;d++) definite.push([a,b,c,d]);
}
exhaust(definite, "u8-definite-eval exhaustive");
const area = [];
[1,2,3,4,5,8].forEach(c => area.push([1,0,c]));
[-1,0,1].forEach(h => [1,2,3].forEach(k => area.push([1,-2*h,h*h+k])));
[1,2].forEach(m => [1,2,3].forEach(c => area.push([m,c])));
exhaust(area, "u8-area-under exhaustive");

console.log("deals=" + deals + " exhaustiveCombos=" + combos + " checks=" + checks +
            " bracketDisplays=" + JSON.stringify(bracketCount));
console.log(fails ? ("check-antiderivative-3208: " + fails + " FAILURES") : "check-antiderivative-3208: ALL PASS");
process.exit(fails ? 1 : 0);
