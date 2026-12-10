#!/usr/bin/env node
/* Bare-"Factor:" retest (Dec 10, 2026, Jason's rulings: a bare
   factor stem carries the full-factorization expectation; a
   GCF-check construct guards its remainder unfactorable; only a
   stem scoped to the GCF alone may key an incomplete form, and
   Math 1201 has none). Every polynomial factoring ask in the bank
   is dealt many times and checked from the PRINTED text only: an
   independent evaluator expands the stem polynomial, every option
   and every displayed solution equation at grid points (never the
   generators' formulas), and the keyed form is parsed structurally
   to prove it complete (primitive factors, no quadratic factor
   that factors further, no variable left inside). A distractor
   equal in value to the stem is allowed only as a genuinely
   incomplete form, the trap the entry assesses; wrong-value
   distractors must be pairwise distinct by exact value. Solutions
   must take the greatest common factor first when the printed
   polynomial has one, and state that there is no common factor
   when it has not.
     node tests/check-factor-bare-stems-1201.js */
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
const GRID = [[0,0],[1,2],[2,-1],[-3,1],[3,3],[-1,-2],[4,-3]];
function sig(tex) { return GRID.map(p => ev(tex, p[0], p[1])).join(","); }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }

/* Parse a printed expanded polynomial into terms [coeff, xPow, yPow]. */
function parseTerms(tex) {
  const s = tex.replace(/\s+/g, "");
  const parts = s.match(/[+-]?[^+-]+/g) || [];
  return parts.map(t => {
    const m = t.match(/^([+-]?\d*)([xy])?(?:\^(\d+))?$/);
    if (!m) throw new Error("unparsable term " + t + " in " + tex);
    let c = m[1];
    c = (c === "" || c === "+") ? 1 : c === "-" ? -1 : parseInt(c, 10);
    const p = m[2] ? (m[3] ? parseInt(m[3], 10) : 1) : 0;
    return [c, m[2] === "x" ? p : 0, m[2] === "y" ? p : 0];
  });
}
function hasGCF(tex) {
  const t = parseTerms(tex);
  const g = t.reduce((a, u) => gcd(a, u[0]), 0);
  return g > 1 || Math.min(...t.map(u => u[1])) > 0 || Math.min(...t.map(u => u[2])) > 0;
}
/* Structural completeness of a printed factored form. */
function completeForm(tex) {
  const s = tex.replace(/^\\\(|\\\)$/g, "").replace(/\s+/g, "");
  const facs = [...s.matchAll(/\(([^()]*)\)(\^2)?/g)];
  if (!facs.length) return false;
  for (const f of facs) {
    const t = parseTerms(f[1]);
    if (t.reduce((a, u) => gcd(a, u[0]), 0) !== 1) return false;      /* common factor left inside */
    if (Math.min(...t.map(u => u[1])) > 0 || Math.min(...t.map(u => u[2])) > 0) return false;
    const deg = Math.max(...t.map(u => u[1] + u[2]));
    if (deg > 2) return false;
    if (deg === 2) {
      if (t.some(u => u[1] && u[2])) return false;
      const v = t.some(u => u[1]) ? 1 : 2;
      const c = d => (t.find(u => u[v] === d) || [0])[0];
      const A = c(2), B = c(1), C = c(0);
      if (!C) return false;
      const d = B * B - 4 * A * C, r = Math.round(Math.sqrt(d));
      if (d >= 0 && r * r === d) return false;                          /* quadratic factors further */
    }
  }
  return true;
}
/* Every displayed (aligned) solution equation, checked as printed. */
function solutionEquationsTrue(sol) {
  for (const blk of sol.matchAll(/\\begin\{aligned\}([\s\S]*?)\\end\{aligned\}/g)) {
    for (let line of blk[1].split("\\\\")) {
      line = line.trim(); if (!line) continue;
      const sides = line.split(/&=/);
      if (sides.length !== 2) continue;
      const lhs = sides[0].trim(), rhs = sides[1].trim();
      if (lhs && !/\\text/.test(lhs) && sig(lhs) !== sig(rhs)) return false;
      if (!lhs) ev(rhs, 1, 2); /* must at least parse; chain value checked via key */
    }
  }
  return true;
}
function gcfStatementOk(poly, sol) {
  return hasGCF(poly)
    ? /greatest common factor/.test(sol)
    : /no common factor/.test(sol);
}

const MC = ["u3-gcf", "u3-factor-hard", "u3-factor-product", "u3-factor-gcf-first",
            "u3-diff-squares", "u3-diff-squares-gcf", "u3-factor-error"];
const N = 30000;
for (const id of MC) {
  const e = BANK.find(e => e.id === id);
  const prompts = new Set(); let bad = 0, first = "";
  for (let i = 0; i < N; i++) {
    const q = e.gen(); prompts.add(q.prompt);
    const poly = q.prompt.match(/\\\((.+?)\\\)/)[1];
    const ps = sig(poly), key = q.options[q.correct];
    let good = q.options.length === 4 && sig(key) === ps && completeForm(key)
      && gcfStatementOk(poly, q.solution) && solutionEquationsTrue(q.solution)
      && /<b>/.test(q.solution);
    const wrong = [];
    q.options.forEach((o, j) => {
      if (j === q.correct) return;
      if (sig(o) === ps) { if (completeForm(o)) good = false; }  /* equal only if incomplete */
      else wrong.push(sig(o));
    });
    if (new Set(wrong).size !== wrong.length) good = false;
    if (!good) { bad++; if (!first) first = JSON.stringify(q).slice(0, 500); }
  }
  console.log(id + ": " + N + " deals, " + prompts.size + " distinct prompts, " + bad + " bad" + (first ? "\n  first bad: " + first : ""));
  ok(bad === 0, id + " clean");
}

/* Numeric factoring asks: the printed solution factorization must
   expand to the printed stem, be complete, and the keyed number
   must be read off that printed form. */
for (const id of ["u3-factor-monic", "u3-perfect-square"]) {
  const e = BANK.find(e => e.id === id);
  const prompts = new Set(); let bad = 0, first = "";
  for (let i = 0; i < N; i++) {
    const q = e.gen(); prompts.add(q.prompt);
    const poly = q.prompt.match(/\\\((.+?)\\\)/)[1];
    const m = q.solution.match(/&=[ ]*([^\\]+?) \\end\{aligned\}/);
    let good = !!m && sig(m[1].trim()) === sig(poly) && completeForm(m[1].trim())
      && gcfStatementOk(poly, q.solution) && solutionEquationsTrue(q.solution);
    if (id === "u3-factor-monic") {
      if (parseTerms(poly).length !== 3) good = false;   /* the stem says trinomial */
      const consts = [...m[1].matchAll(/\([xy] ([+-]) (\d+)\)/g)]
        .map(c => (c[1] === "-" ? -1 : 1) * parseInt(c[2], 10));
      if (Math.max(...consts) !== q.answer) good = false;
    } else {
      const c = m[1].match(/\((?:\d*)[xy] ([+-]) (\d+)\)\^2/);
      if (!c || (c[1] === "-" ? -1 : 1) * parseInt(c[2], 10) !== q.answer) good = false;
    }
    if (!good) { bad++; if (!first) first = JSON.stringify(q).slice(0, 500); }
  }
  console.log(id + ": " + N + " deals, " + prompts.size + " distinct prompts, " + bad + " bad" + (first ? "\n  first bad: " + first : ""));
  ok(bad === 0, id + " clean");
}
console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
