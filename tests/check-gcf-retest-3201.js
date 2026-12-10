#!/usr/bin/env node
/* GCF retest, Math 3201, December 10, 2026 (Jason's rulings the same
   day: a bare "Factor:" means factor fully; a GCF-only check guards
   its remainder unfactorable; a simplified final answer leaves no
   extractable common factor inside an expanded numerator).
   Independent check: printed TeX is parsed and evaluated by a small
   evaluator written here, never by the bank's own helpers, and the
   two changed entries are also enumerated over their whole parameter
   grids at coefficient level (exact integer cross-multiplication for
   option distinctness). */
const fs = require("fs");
const ROOT = "/home/hatch/workspace/review-app-unified";
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-3201"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen) { BANK.push({ id, unit, indicators, level, kind, gen }); }
eval(fs.readFileSync(ROOT + "/banks/math-3201.js", "utf8"));

let fails = 0, checks = 0;
function ok(c, m) { checks++; if (!c) { fails++; if (fails < 15) console.log("FAIL", m); } }
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { [a, b] = [b, a % b]; } return a; }

/* --- independent TeX evaluator: numbers, x, y, + - implicit product,
       parentheses, braces, ^, \frac, \cdot, \times, \div --- */
function ev(s, env) {
  s = String(s).replace(/\\\(|\\\)|<[^>]+>/g, "").trim();
  let i = 0;
  const peek = () => s[i];
  function ws() { while (s[i] === " ") i++; }
  function expr() {
    let v = term();
    for (;;) { ws(); if (peek() === "+") { i++; v += term(); } else if (peek() === "-") { i++; v -= term(); } else return v; }
  }
  function term() {
    let v = factor();
    for (;;) {
      ws();
      if (s.startsWith("\\cdot", i)) { i += 5; v *= factor(); }
      else if (s.startsWith("\\times", i)) { i += 6; v *= factor(); }
      else if (s.startsWith("\\div", i)) { i += 4; v /= factor(); }
      else if (peek() === "/") { i++; v /= factor(); }
      else if (i < s.length && /[0-9xy({\\]/.test(peek())) v *= factor();
      else return v;
    }
  }
  function factor() {
    ws();
    let sign = 1;
    while (peek() === "-" || peek() === "+") { if (peek() === "-") sign = -sign; i++; ws(); }
    let v = atom();
    ws();
    if (peek() === "^") { i++; v = Math.pow(v, factor()); }
    return sign * v;
  }
  function group(open, close) { i++; const v = expr(); ws(); if (peek() !== close) throw new Error("expected " + close + " in " + s + " at " + i); i++; return v; }
  function atom() {
    ws();
    if (s.startsWith("\\frac", i)) { i += 5; const n = group("{", "}"); const d = group("{", "}"); return n / d; }
    if (peek() === "(") return group("(", ")");
    if (peek() === "{") return group("{", "}");
    if (peek() === "x" || peek() === "y") { return env[s[i++]]; }
    const m = /^[0-9]+(\.[0-9]+)?/.exec(s.slice(i));
    if (!m) throw new Error("cannot parse " + s + " at " + i);
    i += m[0].length; return parseFloat(m[0]);
  }
  const v = expr(); ws();
  if (i < s.length) throw new Error("trailing text in " + s + " at " + i);
  return v;
}
const PTS = [11, 13, 17, -12];
function sameFn(a, b) { return PTS.every(x => Math.abs(ev(a, { x, y: 3 }) - ev(b, { x, y: 3 })) < 1e-8); }
function diffFn(a, b) { return PTS.some(x => Math.abs(ev(a, { x, y: 3 }) - ev(b, { x, y: 3 })) > 1e-8); }
function promptExpr(q) { const m = /: \\\(([\s\S]*)\\\)\s*$/.exec(q.prompt) || /: \\\(([\s\S]*)\\\)$/.exec(q.prompt); return m && m[1]; }
/* a printed linear numerator carries no extractable common factor:
   either a monomial, a coprime binomial, or g(coprime binomial) */
function linCoeffs(s) { const c = ev(s, { x: 0, y: 0 }); return [ev(s, { x: 1, y: 0 }) - c, c]; }
function numeratorClean(key) {
  const m = /\\frac\{([^{}]+)\}\{/.exec(key); if (!m) return false;
  const num = m[1];
  const f = /^(-?[0-9]+)\((.+)\)$/.exec(num.trim());
  if (f) { const [A, B] = linCoeffs(f[2]); return Math.abs(+f[1]) > 1 && B !== 0 && gcd(A, B) === 1 && A > 0; }
  const [A, B] = linCoeffs(num);
  return B === 0 || gcd(A, B) === 1;
}

/* --- 1. changed entries, printed text, random sweep --- */
for (const id of ["u1-add-diff-den", "u1-sub-monomial-den"]) {
  const e = BANK.find(e => e.id === id); let factored = 0;
  for (let n = 0; n < 30000; n++) {
    const q = e.gen(), key = q.options[q.correct];
    ok(sameFn(promptExpr(q), key), id + " key value: " + q.prompt + " -> " + key);
    ok(numeratorClean(key), id + " numerator still carries a factor: " + key);
    if (/\\frac\{-?[0-9]+\(/.test(key)) factored++;
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++)
      ok(diffFn(q.options[a], q.options[b]), id + " equal options " + q.options[a] + " / " + q.options[b] + " in " + q.prompt);
    ok(q.solution.includes("<b>" + key + "</b>"), id + " bold key missing from solution");
    ok(!/share the common factor 1\b/.test(q.solution), id + " solution claims a common factor of 1");
  }
  console.log(id, "30000 printed deals ok, key in factored dress on", factored);
  ok(factored > 3000, id + " factored dress never appears");
}

/* --- 2. changed entries, exhaustive grids, exact coefficients --- */
/* polynomials as coefficient arrays, lowest degree first */
function mul(a, b) { const r = Array(a.length + b.length - 1).fill(0); a.forEach((c, i) => b.forEach((d, j) => r[i + j] += c * d)); return r; }
function ratEq(r1, r2) { const a = mul(r1[0], r2[1]), b = mul(r2[0], r1[1]); const n = Math.max(a.length, b.length); for (let i = 0; i < n; i++) if ((a[i] || 0) !== (b[i] || 0)) return false; return true; }
function allDistinct(rs, label) { for (let a = 0; a < rs.length; a++) for (let b = a + 1; b < rs.length; b++) ok(!ratEq(rs[a], rs[b]), label + " options " + a + "," + b + " equal by exact cross-multiplication"); }
{
  let grid = 0, aff = 0;
  for (let p = -8; p <= 8; p++) for (let q = -8; q <= 8; q++) {
    if (!p || !q || p === q) continue;
    for (let a = 2; a <= 6; a++) for (let b = 2; b <= 6; b++) {
      if (a === b) continue;
      for (const op of [1, -1]) {
        grid++;
        /* a/(x-p) + op*b/(x-q), derived here from scratch */
        const N = [ -a * q - op * b * p, a + op * b ], D = [p * q, -(p + q), 1];
        const Nw = [ -a * q + op * b * p, a - op * b ];
        const Dw = (p + q !== 0) ? [p * q, p + q, 1] : [-p * q, 0, 1];
        if (N[0] !== 0 && gcd(N[0], N[1]) > 1) aff++;
        ok(N[1] !== 0, "add-diff numerator degree");
        ok(N[0] + N[1] * p !== 0 && N[0] + N[1] * q !== 0, "add-diff a factor cancels, p=" + p + " q=" + q);
        allDistinct([[N, D], [[a + op * b], D], [Nw, D], [N, Dw]], "add-diff p=" + p + " q=" + q + " a=" + a + " b=" + b + " op=" + op);
      }
    }
  }
  console.log("u1-add-diff-den exhaustive grid", grid, "parameter sets,", aff, "had an extractable numerator factor");
}
{
  let grid = 0, aff = 0;
  for (let a = 2; a <= 7; a++) for (let b = 2; b <= 9; b++) for (const op of [1, -1]) {
    grid++; if (gcd(a, b) > 1) aff++;
    const N = [op * b, a];
    ok(N[0] !== 0, "sub-monomial x cancels");
    allDistinct([[N, [0, 0, 1]], [[a + op * b], [0, 0, 1]], [[-op * b, a], [0, 0, 1]], [N, [0, 1]]], "sub-monomial a=" + a + " b=" + b);
  }
  console.log("u1-sub-monomial-den exhaustive grid", grid, "parameter sets,", aff, "had an extractable numerator factor");
}

/* --- 3. factoring asks (a)/(b), printed text --- */
{
  const e = BANK.find(e => e.id === "u1-pk-gcf");
  for (let n = 0; n < 20000; n++) {
    const q = e.gen(), key = q.options[q.correct];
    const poly = /terms of \\\((.+?)\\\)/.exec(q.prompt)[1];
    ok(sameFn(poly, key), "pk-gcf key expands to prompt: " + q.prompt + " -> " + key);
    const quo = /\(([^()]+)\)\\\)$/.exec(key)[1];
    const c = ev(quo, { x: 0, y: 0 }), s1 = ev(quo, { x: 1, y: 0 }), s2 = ev(quo, { x: -1, y: 0 });
    const A = (s1 + s2) / 2 - c, B = (s1 - s2) / 2;
    ok(c !== 0 && gcd(gcd(A, B), c) === 1, "pk-gcf quotient not primitive: " + key);
    const disc = B * B - 4 * A * c, r = Math.round(Math.sqrt(disc));
    ok(!(disc >= 0 && r * r === disc), "pk-gcf quotient factorable over integers: " + key);
  }
  console.log("u1-pk-gcf 20000 printed deals: quotient primitive and unfactorable every deal");
}
{
  const e = BANK.find(e => e.id === "u1-pk-diff-squares"); let withGcf = 0;
  for (let n = 0; n < 20000; n++) {
    const q = e.gen(), key = q.options[q.correct];
    const poly = /polynomial \\\((.+?)\\\) fully/.exec(q.prompt)[1];
    ok(PTS.every(x => Math.abs(ev(poly, { x, y: 3 }) - ev(key, { x, y: 3 })) < 1e-8) &&
       PTS.every(y => Math.abs(ev(poly, { x: 5, y }) - ev(key, { x: 5, y })) < 1e-8),
       "diff-squares key: " + q.prompt + " -> " + key);
    if (/^\\\([0-9]+\(/.test(key)) withGcf++;
    for (const br of [...key.matchAll(/\(([^()]+)\)/g)].map(m => m[1])) {
      const c = ev(br, { x: 0, y: 0 }), cx = ev(br, { x: 1, y: 0 }) - c, cy = ev(br, { x: 0, y: 1 }) - c;
      ok(gcd(gcd(cx, cy), c) === 1, "diff-squares bracket carries a factor: " + key);
    }
    for (let a = 0; a < 4; a++) if (a !== q.correct)
      ok(diffFn(q.options[a], key) || PTS.some(y => Math.abs(ev(q.options[a], { x: 5, y }) - ev(key, { x: 5, y })) > 1e-8),
         "diff-squares distractor equals key: " + q.options[a] + " vs " + key);
  }
  console.log("u1-pk-diff-squares 20000 printed deals complete,", withGcf, "needed the GCF step first (split candidate, Level 1)");
}
{
  const e = BANK.find(e => e.id === "u1-pk-factor-monic");
  for (let n = 0; n < 5000; n++) {
    const q = e.gen();
    const poly = /trinomial \\\((.+?)\\\) is factored/.exec(q.prompt)[1];
    const v = poly.includes("y") ? "y" : "x";
    const at = t => ev(poly, { x: t, y: t });
    const C = at(0), B = (at(1) - at(-1)) / 2;
    ok((at(1) + at(-1)) / 2 - C === 1, "factor-monic not monic: " + poly);
    const r = q.answer, s = B - r;
    ok(r * s === C && r >= s, "factor-monic answer: " + q.prompt + " -> " + r);
  }
  console.log("u1-pk-factor-monic 5000 printed deals: monic, no common factor possible, answer exact");
}

/* --- 4. other rational simplification keys (d), printed value --- */
for (const id of ["u1-simplify-monomial", "u1-simplify-quad", "u1-add-same-den", "u1-mult", "u1-div", "u1-sub-cancel"]) {
  const e = BANK.find(e => e.id === id);
  for (let n = 0; n < 8000; n++) {
    const q = e.gen(), key = q.options[q.correct];
    ok(sameFn(promptExpr(q), key), id + " key value: " + q.prompt + " -> " + key);
  }
  console.log(id, "8000 printed deals: key equals the dealt expression");
}
for (const id of ["u1-simplify-gcf", "u1-two-step-simplify"]) {
  const e = BANK.find(e => e.id === id);
  for (let n = 0; n < 8000; n++) {
    const q = e.gen();
    ok(PTS.every(x => Math.abs(ev(promptExpr(q), { x, y: 3 }) - q.answer) < 1e-8), id + " answer: " + q.prompt + " -> " + q.answer);
  }
  console.log(id, "8000 printed deals: numeric key exact");
}
console.log(checks + " checks,", fails + " failures");
process.exit(fails ? 1 : 0);
