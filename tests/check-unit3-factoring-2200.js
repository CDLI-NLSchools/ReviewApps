#!/usr/bin/env node
/* Math 2200 Unit 3 factoring, unit-wide final verification (Dec 10, 2026).
   Census: all 68 Unit 3 entries of the ASSEMBLED bank (banks/math-2200.js)
   were dealt and their printed stems inspected. 16 entries ask the student
   to factor / give the factored form (list below, with the exact stem
   patterns asserted at run time). No other Unit 3 entry has a factored
   form as its key: the 3.16 entries key a factor-theorem verdict, a
   coefficient, or a single binomial; u3-func-diff-expand keys the
   difference of squares (the factored form is the stem) and
   u3-pk-factor-monic keys a number, so those two are checked separately
   as adjacent entries, not as factoring keys. Everything else keys
   roots, statements, discriminants, expanded forms, or context numbers.

   Method: only PRINTED text is judged, never generator formulas. A
   recursive-descent parser turns printed TeX into an exact integer
   polynomial (so equality is polynomial identity, stronger than any
   grid; quartics included). f(x)/g(y) are replaced by the definitions
   printed in the stem. The printed key is split into its front monomial
   and its top-level brackets (exponents kept), each bracket expanded,
   and completeness decided exactly: bracket primitive (content 1), no
   monomial factor common to its terms, and, for a quadratic bracket,
   no factorization over the rationals (as a quadratic in x over Q[y] it
   factors iff its discriminant is the square of a polynomial in y, and
   symmetrically in y; the xy-only case is B*f = d*e. By Gauss's lemma
   rational and integer factorization coincide for primitive brackets).
   This covers sum of squares, homogeneous two-variable trinomials, and
   un-simplified function-expression brackets such as 2(x+3)-3(y^2-5).
   A key bracket of degree 3+ would be reported unresolved, not passed.

   Distractors equal in value to the stem are assessed by the same
   completeness test: incomplete = deliberate form trap (the stem says
   factor / fully / completely, or names the greatest common factor, so
   an incomplete equal-value option is wrong as asked); complete = a
   second correct answer, a defect. Pairs of distractors equal to each
   other, duplicate option strings, and option counts are tallied too.
   Every equation printed in the solution is checked as a polynomial
   identity, except u = ... / v = ... definitions (counted as skipped:
   they define the letters the generic identity u^2-v^2 = (u-v)(u+v)
   is then applied to, and that identity itself is checked). */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
const DEALS = parseInt(process.argv[2] || "8000", 10);
global.window = {};
eval(fs.readFileSync(ROOT + "/courses.js", "utf8"));
window.__COURSE = window.COURSES["math-2200"];
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
eval(blocks.find(b => b.includes("function mcq")).replace(/"use strict";/g, ""));
var BANK = [];
function E(id, unit, indicators, level, kind, gen, hints){ BANK.push({id, unit, indicators, level, kind, gen, hints}); }
eval(fs.readFileSync(ROOT + "/banks/math-2200.js", "utf8"));
BANK = BANK.filter(e => e.unit === 3);

/* id, level, indicators, allowed stem patterns (TeX shown as \(T\)) */
const FACTORING = [
 ["u3-factor-common",1,"3.14",["Factor completely: \\(T\\)"]],
 ["u3-factor-completely",2,"3.14",["Factor completely: \\(T\\)"]],
 ["u3-factor-negative",2,"3.14",["Factor completely: \\(T\\)"]],
 ["u3-factor-two-var",2,"3.14",["Factor completely: \\(T\\)"]],
 ["u3-pk-gcf",2,"3.14",["Determine the greatest common factor of the terms of \\(T\\), and express the polynomial in factored form."]],
 ["u3-factor-trinomial",1,"3.15",["Factor: \\(T\\)","Factor fully: \\(T\\)"]],
 ["u3-factor-diff-squares-gcf",2,"3.15",["Factor fully: \\(T\\)"]],
 ["u3-factor-trinomial-nonmonic",2,"3.15",["Factor fully: \\(T\\)"]],
 ["u3-factor-trinomial-two-var",2,"3.15",["Factor fully: \\(T\\)"]],
 ["u3-factor-pst",2,"3.15",["Factor fully: \\(T\\)"]],
 ["u3-pk-diff-squares",1,"3.15",["Factor fully: \\(T\\)"]],
 ["u3-factor-func-diff",2,"3.17",["Factor fully: \\(T\\)"]],
 ["u3-func-diff-simple",1,"3.17",["Factor fully: \\(T\\)"]],
 ["u3-func-diff-quad-inner",2,"3.17",["Factor fully: \\(T\\)"]],
 ["u3-func-diff-functions",2,"3.17",["Let \\(T\\) and \\(T\\). Factor fully: \\(T\\)"]],
 ["u3-func-diff-completely",2,"3.17",["Factor completely: \\(T\\)"]],
];

/* ---- printed TeX -> AST (paren nodes kept, for bracket analysis) ---- */
function parse(tex, defs){
  let s = tex;
  if (defs && defs.f) s = s.split("f(x)").join("(" + defs.f + ")");
  if (defs && defs.g) s = s.split("g(y)").join("(" + defs.g + ")");
  s = s.replace(/\\begin\{aligned\}|\\end\{aligned\}|&|\\left|\\right/g, "")
       .replace(/\\times|\\cdot/g, "*").replace(/\s+/g, "")
       .replace(/\\\(|\\\)|\\\[|\\\]/g, "").replace(/\{/g, "(").replace(/\}/g, ")");
  let i = 0; const peek = () => s[i];
  function expr(){ let v = term();
    while (peek() === "+" || peek() === "-"){ const op = s[i++]; v = [op, v, term()]; } return v; }
  function term(){ let v = factor();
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
    if (peek() === "("){ i++; const v = expr(); if (s[i++] !== ")") throw new Error("paren in " + tex); return ["paren", v]; }
    let m = /^[0-9]+/.exec(s.slice(i));
    if (m){ i += m[0].length; return ["num", parseInt(m[0], 10)]; }
    const c = s[i++];
    if (/[a-z]/.test(c || "")) return ["var", c];
    throw new Error("bad token " + c + " in " + tex); }
  const v = expr();
  if (i !== s.length) throw new Error("trailing " + s.slice(i) + " in " + tex);
  return v;
}
/* ---- exact integer polynomials: Map "x:2,y:1" -> coefficient ---- */
const monoKey = o => Object.keys(o).filter(k => o[k]).sort().map(k => k + ":" + o[k]).join(",");
const monoObj = k => { const o = {}; if (k) k.split(",").forEach(p => { const [a,b] = p.split(":"); o[a] = +b; }); return o; };
function pAdd(a, b, sgn){ const r = new Map(a);
  b.forEach((c,k) => { const v = (r.get(k) || 0) + (sgn || 1) * c; v ? r.set(k, v) : r.delete(k); }); return r; }
function pMul(a, b){ const r = new Map();
  a.forEach((ca,ka) => b.forEach((cb,kb) => { const o = monoObj(ka);
    Object.entries(monoObj(kb)).forEach(([v,e]) => o[v] = (o[v] || 0) + e);
    const k = monoKey(o), v = (r.get(k) || 0) + ca * cb; v ? r.set(k, v) : r.delete(k); })); return r; }
function polyOf(a){
  switch (a[0]){
    case "num": return a[1] ? new Map([["", a[1]]]) : new Map();
    case "var": return new Map([[a[1] + ":1", 1]]);
    case "paren": return polyOf(a[1]);
    case "neg": return pAdd(new Map(), polyOf(a[1]), -1);
    case "+": return pAdd(polyOf(a[1]), polyOf(a[2]), 1);
    case "-": return pAdd(polyOf(a[1]), polyOf(a[2]), -1);
    case "*": return pMul(polyOf(a[1]), polyOf(a[2]));
    case "^": { const e = polyOf(a[2]).get("") || 0; let r = new Map([["",1]]), b = polyOf(a[1]);
      for (let k = 0; k < e; k++) r = pMul(r, b); return r; }
  } throw new Error("ast " + a[0]);
}
const pSig = p => [...p].sort().map(([k,c]) => k + "=" + c).join(";");
const cache = new Map();
function astOf(tex, defs){ const k = tex + "|" + (defs ? defs.f + "|" + defs.g : "");
  if (!cache.has(k)) cache.set(k, parse(tex, defs)); return cache.get(k); }
const polyCache = new Map();
function polyTex(tex, defs){ const k = tex + "|" + (defs ? defs.f + "|" + defs.g : "");
  if (!polyCache.has(k)) polyCache.set(k, polyOf(astOf(tex, defs))); return polyCache.get(k); }

const gcd2 = (a,b) => { a = Math.abs(a); b = Math.abs(b); while (b){ const t = a % b; a = b; b = t; } return a; };
const isSq = n => n >= 0 && Math.round(Math.sqrt(n)) ** 2 === n;
const coeff = (p, k) => p.get(k) || 0;
function degree(p){ let d = 0; p.forEach((c,k) => { d = Math.max(d, Object.values(monoObj(k)).reduce((a,b)=>a+b,0)); }); return d; }
/* is a t^2 + b t + c (integers) the square of a rational polynomial? */
function squarePoly(a, b, c){
  if (!a && !b) return isSq(c);
  if (!a) return false;                    /* degree 1 is never a square */
  return a > 0 && isSq(a) && isSq(c) && b * b === 4 * a * c;
}
/* does a degree-2 polynomial in x,y split into two linear factors over Q? */
function quadSplits(p){
  const A = coeff(p,"x:2"), E = coeff(p,"y:2"), B = coeff(p,"x:1,y:1"),
        d = coeff(p,"x:1"), e = coeff(p,"y:1"), f = coeff(p,"");
  if (A){ /* A x^2 + (B y + d) x + (E y^2 + e y + f); discriminant in y */
    return squarePoly(B*B - 4*A*E, 2*B*d - 4*A*e, d*d - 4*A*f); }
  if (E){ return squarePoly(B*B - 4*E*A, 2*B*e - 4*E*d, e*e - 4*E*f); }
  return B !== 0 && B * f === d * e;       /* Bxy + dx + ey + f */
}
/* completeness of one expanded bracket; returns list of faults */
function bracketFaults(p){
  const faults = [];
  if (!p.size) return ["zero bracket"];
  const vars = new Set(); p.forEach((c,k) => Object.keys(monoObj(k)).forEach(v => vars.add(v)));
  if ([...vars].some(v => v !== "x" && v !== "y")) return ["unresolved variables " + [...vars]];
  const content = [...p.values()].reduce((a,c) => gcd2(a,c), 0);
  if (content > 1) faults.push("content > 1 left in bracket");
  if (p.size === 1){ const [[k,c]] = [...p];
    if (Math.abs(c) !== 1 || degree(p) !== 1) faults.push("monomial/constant bracket");
    return faults; }
  for (const v of ["x","y"]){
    const m = Math.min(...[...p.keys()].map(k => monoObj(k)[v] || 0));
    if (m > 0) faults.push(v + (m > 1 ? "^" + m : "") + " still common to bracket terms");
  }
  const dg = degree(p);
  if (dg === 2 && quadSplits(p)) faults.push("quadratic bracket factors further");
  else if (dg >= 3 && !faults.length) faults.push("unresolved degree-" + dg + " bracket");
  else if (dg === 0) faults.push("constant bracket");
  return faults;
}
/* split a printed product into front monomial + top-level brackets */
function assess(tex, defs){
  let ast = astOf(tex, defs);
  const factors = [];
  (function flat(a){ if (a[0] === "*"){ flat(a[1]); flat(a[2]); }
    else if (a[0] === "neg" && (a[1][0] === "paren" || a[1][0] === "*")){ factors.push(["num", -1]); flat(a[1]); }
    else factors.push(a); })(ast);
  let front = new Map([["",1]]); const brackets = [], faults = [];
  for (const f of factors){
    if (f[0] === "paren") brackets.push({ p: polyOf(f[1]), exp: 1 });
    else if (f[0] === "^" && f[1][0] === "paren")
      brackets.push({ p: polyOf(f[1][1]), exp: polyOf(f[2]).get("") || 0 });
    else if (f[0] === "+" || f[0] === "-") faults.push("not written as a product");
    else front = pMul(front, polyOf(f));   /* number, variable, power, sign */
  }
  if (front.size > 1) faults.push("front is not a monomial");
  if (!brackets.length && !faults.length && front.size !== 1) faults.push("not written as a product");
  brackets.forEach(b => { b.faults = bracketFaults(b.p); faults.push(...b.faults); });
  const [[fk, fc]] = front.size ? [...front] : [["", 0]];
  return { complete: !faults.length, faults, brackets, frontCoeff: fc, frontMono: fk };
}
function leadingNegative(p){ /* highest total degree, then highest x power */
  let best = null;
  p.forEach((c,k) => { const o = monoObj(k), rank = [Object.values(o).reduce((a,b)=>a+b,0), o.x || 0];
    if (!best || rank[0] > best[0][0] || (rank[0] === best[0][0] && rank[1] > best[0][1])) best = [rank, c]; });
  return best && best[1] < 0;
}

/* ---- solution equations ---- */
function solutionEquations(sol){
  const eqs = [];
  for (const m of sol.matchAll(/\\\[([\s\S]*?)\\\]/g)){
    let lhs = null;
    for (let row of m[1].replace(/\\begin\{aligned\}|\\end\{aligned\}/g, "").split(/\\\\/)){
      row = row.replace(/&/g, "").trim(); if (!row) continue;
      const parts = row.split("=").map(x => x.trim());
      if (parts[0]) lhs = parts[0];
      parts.slice(1).filter(Boolean).forEach(r => eqs.push([lhs, r]));
      if (parts.length > 2) for (let k = 2; k < parts.length; k++) if (parts[k]) lhs = parts[k];
    }
  }
  for (const m of sol.matchAll(/\\\(([\s\S]*?)\\\)/g)){
    if (!m[1].includes("=")) continue;
    const parts = m[1].split("=").map(x => x.trim()).filter(Boolean);
    for (let k = 1; k < parts.length; k++) eqs.push([parts[0], parts[k]]);
  }
  return eqs;
}
function checkSolution(q, defs, st, label){
  for (const [l, r] of solutionEquations(q.solution || "")){
    if (/^[uv]$/.test(l.replace(/\s+/g, ""))){ st.solSkippedDefs++; continue; }
    try {
      st.solEqs++;
      if (pSig(polyTex(l, defs)) !== pSig(polyTex(r, defs)))
        note(st, "false solution equation", label + " :: " + l + " = " + r);
    } catch (err){ note(st, "unparseable solution equation", label + " :: " + l + " = " + r + " :: " + err.message); }
  }
}
function note(st, kind, example){
  st.issues[kind] = st.issues[kind] || { n: 0, ex: [] };
  st.issues[kind].n++;
  if (st.issues[kind].ex.length < 3 && !st.issues[kind].ex.includes(example)) st.issues[kind].ex.push(example);
}
function tally(obj, k){ obj[k] = (obj[k] || 0) + 1; }
function defsOf(prompt){
  const f = prompt.match(/f\(x\) = ([^\\]+?)\\\)/), g = prompt.match(/g\(y\) = ([^\\]+?)\\\)/);
  return (f || g) ? { f: f && f[1].trim(), g: g && g[1].trim() } : null;
}
function stemOf(prompt){
  const m = prompt.match(/Factor(?: fully| completely)?: \\\(([\s\S]*?)\\\)/);
  if (m) return m[1];
  return prompt.match(/\\\(([\s\S]*?)\\\)/)[1];
}

/* self-tests of the completeness judge on known printed forms */
[["(3x - 2y)(3x + 2y)",true],["(9x^2 - 4y^2)",false],["(5x^2 - 8y^2 + 3)",true],
 ["(x - y^2 + 4)",true],["(4x^2 + 25y^2)",true],["(x^2 - 3xy - 4y^2)",false],
 ["(xy + x + y + 1)",false],["(xy + x + y + 2)",true],["-(2x - 9)",true],
 ["2x^2(-3x^2 - 5)",true],["(2x + 4)",false],["4(x^2 - 25)",false],
 ["((x + 3) - (y - 4))((x + 3) + (y - 4))",true],["(6(x^2 - 3) - 7(x))",true],
 ["9(3x^4 + 5x^3 + 5x^2)",false],["(2x - 3y^2 + 21)",true],["(x^2 + xy + y^2)",true]
].forEach(([t, want]) => { if (assess(t).complete !== want){
  console.log("FAIL self-test " + t + " " + JSON.stringify(assess(t).faults)); process.exit(1); } });

let hardFails = 0;
console.log("Unit 3 entries in assembled bank: " + BANK.length + "; deals per entry: " + DEALS);
for (const [id, level, ind, patterns] of FACTORING){
  const e = BANK.find(x => x.id === id);
  if (!e || e.level !== level || e.indicators.join(",") !== ind){
    console.log("FAIL metadata " + id + " " + JSON.stringify(e && [e.level, e.indicators])); hardFails++; continue; }
  const st = { issues: {}, solEqs: 0, solSkippedDefs: 0, pats: {}, traps: {}, trapDeals: {},
               equalPairs: 0, sign: {}, quirks: {}, stems: new Set(), keys: new Set() };
  for (let i = 0; i < DEALS; i++){
    const q = e.gen(), defs = defsOf(q.prompt);
    const pat = q.prompt.replace(/\\\([\s\S]*?\\\)/g, "\\(T\\)");
    tally(st.pats, pat);
    if (!patterns.includes(pat)) note(st, "unexpected stem pattern", q.prompt);
    const stem = stemOf(q.prompt), stemP = polyTex(stem, defs), stemSig = pSig(stemP);
    st.stems.add(stemSig);
    if (!q.options || q.options.length !== 4) note(st, "not 4 options", q.prompt + " :: " + JSON.stringify(q.options));
    if (new Set(q.options).size !== q.options.length) note(st, "duplicate option strings", q.prompt + " :: " + q.options.join(" | "));
    const key = q.options[q.correct];
    st.keys.add(key);
    if (pSig(polyTex(key, defs)) !== stemSig) note(st, "KEY DOES NOT EXPAND TO STEM", q.prompt + " :: key " + key);
    const ka = assess(key, defs);
    if (!ka.complete) note(st, "KEY INCOMPLETE: " + [...new Set(ka.faults)].join("; "), q.prompt + " :: key " + key);
    if (ka.frontCoeff < 0) tally(st.sign, "negative front");
    if (ka.brackets.some(b => leadingNegative(b.p))) tally(st.sign, "a bracket leads negative");
    if (ka.frontMono) tally(st.sign, "monomial in front (" + ka.frontMono + ")");
    if (!(q.solution || "").includes(key)) note(st, "key not printed in solution", q.prompt + " :: key " + key);
    /* family, from printed text only */
    let fam = pat.startsWith("Factor:") ? "bare Factor:" :
      id === "u3-func-diff-completely" ? (!/y/.test(stem) ? "constant family" :
        Math.abs(ka.frontCoeff) > 1 ? "two-variable, scaled (front > 1)" : "two-variable, unscaled") :
      /y/.test(stem) ? "stem has y" : "stem in x only";
    let trapsThisDeal = 0;
    const sigs = q.options.map(o => pSig(polyTex(o, defs)));
    q.options.forEach((o, idx) => {
      if (idx === q.correct || sigs[idx] !== stemSig) return;
      trapsThisDeal++;
      const a = assess(o, defs);
      if (a.complete) note(st, "DISTRACTOR IS ALSO COMPLETELY FACTORED", q.prompt + " :: key " + key + " :: other " + o);
      else { tally(st.traps, fam + " :: " + [...new Set(a.faults)].join("; "));
             if (!st.trapEx) st.trapEx = {}; const tk = fam + " :: " + [...new Set(a.faults)].join("; ");
             if (!st.trapEx[tk]) st.trapEx[tk] = stem + "  key " + key + "  trap " + o; }
    });
    tally(st.trapDeals, fam + " :: " + trapsThisDeal + " equal-value distractor(s)");
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++){
      if (sigs[a] !== sigs[b] || sigs[a] === stemSig) continue;
      st.equalPairs++;
      note(st, "two wrong options equal in value (not the stem)",
           q.prompt + " :: " + q.options[a] + "  ==  " + q.options[b] + "  (key " + key + ")");
    }
    /* printed-form quirks, tallied, never hard failures */
    if (/\^1(?![0-9])/.test(q.options.join(" "))) tally(st.quirks, "an option prints a ^1 exponent");
    if (/\\\(1\(/.test(q.options.join(" "))) tally(st.quirks, "an option prints a leading 1( ... )");
    if (/(^|[-+ ])1\(/.test(stem)) tally(st.quirks, "stem prints a coefficient 1 before a bracket");
    if (id === "u3-factor-completely" && stemP.size === 2 && /trinomial/.test(q.solution || ""))
      tally(st.quirks, "solution calls the two-term remainder a trinomial");
    checkSolution(q, defs, st, q.prompt);
  }
  console.log("\n" + id + "  L" + level + "  " + ind + "  distinct stems " + st.stems.size +
              ", distinct keys " + st.keys.size + ", solution equations checked " + st.solEqs +
              " (u/v definitions skipped " + st.solSkippedDefs + ")");
  Object.entries(st.pats).forEach(([p,n]) => console.log("  stem x" + n + ": " + p));
  Object.entries(st.trapDeals).sort().forEach(([p,n]) => console.log("  deals x" + n + ": " + p));
  Object.entries(st.traps).sort().forEach(([p,n]) => console.log("  form trap x" + n + ": " + p + "\n      e.g. " + st.trapEx[p]));
  if (Object.keys(st.sign).length) console.log("  sign/front: " + JSON.stringify(st.sign));
  if (Object.keys(st.quirks).length) console.log("  printed quirks: " + JSON.stringify(st.quirks));
  const iss = Object.entries(st.issues);
  if (!iss.length) console.log("  CLEAN: key expands and is complete on every deal; no equal wrong pair; solutions true");
  iss.forEach(([k,v]) => { hardFails += /KEY|DISTRACTOR IS ALSO|false solution/.test(k) ? v.n : 0;
    console.log("  ISSUE x" + v.n + ": " + k); v.ex.forEach(x => console.log("      e.g. " + x)); });
}

/* ---- adjacent, not factoring keys ---- */
console.log("\nAdjacent entries (not factoring keys):");
{
  const e = BANK.find(x => x.id === "u3-func-diff-expand");
  const st = { issues: {}, solEqs: 0, solSkippedDefs: 0 };
  for (let i = 0; i < DEALS; i++){
    const q = e.gen(), stem = stemOf(q.prompt), s = pSig(polyTex(stem));
    const sigs = q.options.map(o => pSig(polyTex(o)));
    if (q.options.length !== 4) note(st, "not 4 options", q.prompt);
    if (sigs[q.correct] !== s) note(st, "key not equivalent to stem", q.prompt + " :: " + q.options[q.correct]);
    sigs.forEach((x, idx) => { if (idx !== q.correct && x === s) note(st, "distractor also equivalent", q.prompt + " :: " + q.options[idx]); });
    for (let a = 0; a < 4; a++) for (let b = a+1; b < 4; b++)
      if (sigs[a] === sigs[b] && sigs[a] !== s) note(st, "two wrong options equal", q.prompt + " :: " + q.options[a] + " == " + q.options[b]);
    checkSolution(q, null, st, q.prompt);
  }
  console.log("u3-func-diff-expand L" + e.level + " " + e.indicators + ": " + DEALS + " deals, solution equations " +
              st.solEqs + " (defs skipped " + st.solSkippedDefs + "), issues " + JSON.stringify(st.issues));
}
{
  const e = BANK.find(x => x.id === "u3-pk-factor-monic");
  const st = { issues: {}, solEqs: 0, solSkippedDefs: 0 };
  for (let i = 0; i < DEALS; i++){
    const q = e.gen(), p = polyTex(stemOf(q.prompt));
    const v = p.has("x:2") ? "x" : "y", b = coeff(p, v + ":1"), c = coeff(p, "");
    if (coeff(p, v + ":2") !== 1) note(st, "not monic", q.prompt);
    const roots = [];
    for (let r = -50; r <= 50; r++) if (r * (b - r) === c) roots.push(r);
    if (!roots.length) note(st, "no integer constants", q.prompt);
    else if (q.answer !== Math.max(...roots, b - Math.max(...roots)) && q.answer !== Math.max(roots[0], b - roots[0]))
      note(st, "answer is not the larger constant", q.prompt + " :: answer " + q.answer + " constants " + roots[0] + "," + (b - roots[0]));
    checkSolution(q, null, st, q.prompt);
  }
  console.log("u3-pk-factor-monic L" + e.level + " " + e.indicators + ": " + DEALS + " deals, solution equations " +
              st.solEqs + ", issues " + JSON.stringify(st.issues));
}
console.log("\nHard failures (wrong/incomplete key, second complete answer, false solution equation): " + hardFails);
process.exit(hardFails ? 1 : 0);
