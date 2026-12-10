#!/usr/bin/env node
/* Figure honesty gate (Dec 10, 2026; fig-honesty-A, stage 2C).

   The audit's lesson, made permanent: every fault in that audit was
   invisible to a render check and to a deal sweep that only looked
   for errors, because the figures looked good. What catches them is
   measuring the emitted SVG back against the dealt values. So this
   gate parses rectangles, polygons, wedges, lines and ellipses out
   of the SVG strings and compares them with the arguments:

   - transversalSVG: all eight positions at ordinary and extreme
     angles, wedge measured off the emitted path and checked
     collinear with the emitted lines; no parallel marks and a
     neutral aria by default, in both languages; marks and a
     parallel aria only when parallel is stated; a second dealt
     angle tilts the second line to exactly what the numbers imply;
     unknown positions and impossible angles throw.
   - rectanglePairSVG and rightTriPairSVG: one common scale, kept
     aspect, aligned bottoms, including the dealt extremes.
   - rightTriSVG and rightTriAngSVG: the drawn angle and leg ratio
     are the dealt ones, right-angle square present.
   - quadPts through polygonSVG: every vertex measured off the
     emitted polygon over the live dealt range, convex throughout.
   - cylinderSVG and rectangularPrismSVG: drawn proportions are the
     dealt proportions, diameter mode included.

   Then the live entries fig-honesty-A named, dealt under fixed seeds
   with the builders instrumented, every call measured the same way,
   plus the entry-level facts a builder test cannot see: the
   parallel-decision figures carry no marks and no parallel aria and
   are parallel exactly when their numbers say so, the corresponding
   entries draw a corresponding pair with both expressions, numeric
   transversal labels sit on wedges of their own measure, and the
   triangular-prism faces entry never names an impossible triangle.

   Tolerances are the 0.1 unit rounding in fmt, not the layout: about
   0.7 degrees on a measured angle (a skinny triangle's short leg is
   a few units), a few percent on a ratio of small drawn lengths.
   An independently fitted pair or a fixed wedge misses by whole
   multiples, so the gate has room to spare.
   Run: node tests/check-fig-honesty.js */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) pass++; else { fail++; console.log("FAIL: " + name); } }
function helpers(file) {
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const b = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1])
    .find(x => x.includes("function mcq"));
  if (!b) throw new Error("helper block not found in " + file);
  return b.replace(/"use strict";/g, "");
}
function ctxFor(file, lang) {
  const ctx = { console, window: {}, navigator: { language: lang || "en", languages: [lang || "en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.window.__COURSE = { language: lang || "en" };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(helpers(file), ctx, { filename: file + "-helpers" });
  return ctx;
}
function loadCourse(course) {
  const ctx = { console, window: {}, navigator: { language: "en", languages: ["en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "courses.js"), "utf8"), ctx, { filename: "courses.js" });
  const C = ctx.window.COURSES[course];
  ctx.window.__COURSE = C;
  vm.runInContext(helpers("index.html"), ctx, { filename: "shell-helpers" });
  vm.runInContext(
    "var BANK=[];\n" +
    "function E(id,unit,indicators,level,kind,gen,hints){var e={id:id,unit:unit,indicators:indicators,level:level,kind:kind,gen:gen};if(hints){e.hint1=hints[0]||\"\";e.hint2=hints[1]||\"\";}BANK.push(e);}",
    ctx, { filename: "loader" });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "banks", C.bankFile), "utf8"), ctx, { filename: C.bankFile });
  return ctx;
}

/* ---------- measuring emitted SVG ---------- */
const sub = (p, q) => [p[0] - q[0], p[1] - q[1]];
const len = v => Math.hypot(v[0], v[1]);
const unit = v => { const l = len(v) || 1; return [v[0] / l, v[1] / l]; };
const angV = (u, v) => Math.acos(Math.max(-1, Math.min(1,
  (u[0] * v[0] + u[1] * v[1]) / (len(u) * len(v))))) * 180 / Math.PI;
const near = (a, b, t) => Math.abs(a - b) <= (t === undefined ? 0.7 : t);
const relNear = (a, b, t) => Math.abs(a / b - 1) <= (t === undefined ? 0.05 : t);
const texts = s => [...s.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
const aria = s => (s.match(/aria-label="([^"]*)"/) || [])[1] || "";
function wedges(s) {
  return [...s.matchAll(/class="wedge" data-pos="(\w+)" d="M ([\d.-]+) ([\d.-]+) L ([\d.-]+) ([\d.-]+) A [\d.]+ [\d.]+ 0 0 [01] ([\d.-]+) ([\d.-]+) Z"/g)]
    .map(m => ({ pos: m[1], v: [+m[2], +m[3]], p1: [+m[4], +m[5]], p2: [+m[6], +m[7]] }));
}
const wedgeAng = w => angV(sub(w.p1, w.v), sub(w.p2, w.v));
function lineOf(s, cls) {
  const m = s.match(new RegExp('class="' + cls + '" x1="([\\d.-]+)" y1="([\\d.-]+)" x2="([\\d.-]+)" y2="([\\d.-]+)"'));
  return m ? [[+m[1], +m[2]], [+m[3], +m[4]]] : null;
}
const lineDir = (s, cls) => { const l = lineOf(s, cls); return unit(sub(l[1], l[0])); };
function polys(s, cls) {
  const re = cls ? new RegExp('<polygon class="' + cls + '" points="([^"]+)"', "g")
                 : /<polygon(?: class="\w+")? points="([^"]+)"/g;
  return [...s.matchAll(re)].map(m => m[1].split(" ").map(p => p.split(",").map(Number)));
}
const rects = s => [...s.matchAll(/<rect x="([\d.-]+)" y="([\d.-]+)" width="([\d.-]+)" height="([\d.-]+)"/g)]
  .map(m => ({ x: +m[1], y: +m[2], w: +m[3], h: +m[4] }));

/* One transversal call, measured: the first wedge is the stated
   angle, the second is angle2 where one was dealt, wedge rays lie on
   the emitted lines, numeric labels match their wedge, and marks
   and aria follow the parallel flag and nothing else. */
function checkTransversal(s, a, label) {
  const o = a[4] || {}, ws = wedges(s);
  if (ws.length < 2) return label + ": " + ws.length + " wedges";
  if (o.angle !== undefined && !near(wedgeAng(ws[0]), o.angle))
    return label + ": first wedge " + wedgeAng(ws[0]).toFixed(1) + " for stated " + o.angle;
  if (o.angle2 !== undefined && !o.parallel && !near(wedgeAng(ws[1]), o.angle2))
    return label + ": second wedge " + wedgeAng(ws[1]).toFixed(1) + " for stated " + o.angle2;
  const dirs = [lineDir(s, "tline-top"), lineDir(s, "tline-bottom"), lineDir(s, "transv")];
  for (const w of ws) for (const p of [w.p1, w.p2]) {
    const r = unit(sub(p, w.v));
    if (!dirs.some(d => Math.abs(Math.abs(r[0] * d[0] + r[1] * d[1]) - 1) < 0.004))
      return label + ": a wedge ray at " + w.pos + " lies on no emitted line";
  }
  const ts = texts(s);
  [a[1], a[3]].forEach((t, i) => {
    const m = /^(\d+(?:\.\d+)?)°$/.exec(String(t || ""));
    if (m && !near(wedgeAng(ws[i]), +m[1]))
      throw new Error(label + ": label " + t + " on a " + wedgeAng(ws[i]).toFixed(1) + " degree wedge");
  });
  const marks = (s.match(/class="pmark"/g) || []).length;
  const wantMarks = (o.showParallelMarks || (o.parallel && o.showParallelMarks !== false)) ? 2 : 0;
  if (marks !== wantMarks) return label + ": " + marks + " parallel marks, wanted " + wantMarks;
  if (!o.parallel && /parallel|parallèle/i.test(aria(s)))
    return label + ": aria says parallel unasked: " + aria(s);
  if (o.parallel) {
    const d1 = dirs[0], d2 = dirs[1];
    if (Math.abs(d1[0] * d2[1] - d1[1] * d2[0]) > 0.004)
      return label + ": parallel stated but the lines are not";
  }
  if (!ts.length && (a[1] || a[3])) return label + ": labels lost";
  return null;
}
function checkRectPair(s, a, label) {
  const [w1, h1, , w2, h2] = a, r = rects(s);
  if (r.length !== 2) return label + ": " + r.length + " rectangles";
  if (!relNear(r[0].w / w1, r[1].w / w2, 0.06) || !relNear(r[0].h / h1, r[1].h / h2, 0.06))
    return label + ": no common scale (" + (r[0].w / w1).toFixed(2) + " vs " + (r[1].w / w2).toFixed(2) + ")";
  if (!relNear(r[0].w / r[0].h, w1 / h1, 0.06) || !relNear(r[1].w / r[1].h, w2 / h2, 0.06))
    return label + ": aspect not kept";
  if (Math.abs((r[0].y + r[0].h) - (r[1].y + r[1].h)) > 0.2) return label + ": bottoms not aligned";
  return null;
}
function checkTriPair(s, a, label) {
  const p = polys(s, "tri");
  if (p.length !== 2) return label + ": " + p.length + " triangles";
  const legs = p.map(q => [Math.abs(q[2][0] - q[1][0]), Math.abs(q[1][1] - q[0][1])]); // base, height
  if (!relNear(legs[0][0] / a[0].a, legs[1][0] / a[1].a, 0.06) ||
      !relNear(legs[0][1] / a[0].o, legs[1][1] / a[1].o, 0.06))
    return label + ": no common scale";
  if (!relNear(legs[0][1] / legs[0][0], a[0].o / a[0].a, 0.06) ||
      !relNear(legs[1][1] / legs[1][0], a[1].o / a[1].a, 0.06))
    return label + ": shape not kept";
  if (Math.abs(p[0][1][1] - p[1][1][1]) > 0.2) return label + ": bottoms not aligned";
  return null;
}
function checkRightTri(s, opp, adj, label) {
  const p = polys(s, "tri")[0];
  if (!p) return label + ": no triangle";
  const base = len(sub(p[1], p[0])), vert = len(sub(p[2], p[0]));
  if (!relNear(vert / base, opp / adj, 0.05))
    return label + ": leg ratio " + (vert / base).toFixed(3) + " for " + (opp / adj).toFixed(3);
  if (!/class="ra"/.test(s)) return label + ": right-angle square missing";
  return null;
}
function checkCylinder(s, a, label) {
  const [r, h] = a, o = a[4] || {};
  const e = s.match(/<ellipse cx="([\d.-]+)" cy="([\d.-]+)" rx="([\d.-]+)" ry="([\d.-]+)"/);
  if (!e) return label + ": no ellipse";
  const cx = +e[1], rx = +e[3];
  const side = [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)]
    .map(m => m.slice(1).map(Number))
    .find(l => Math.abs(l[0] - (cx - rx)) < 0.2 && Math.abs(l[0] - l[2]) < 0.2 && Math.abs(l[3] - l[1]) > 2);
  if (!side) return label + ": no cylinder side";
  if (!relNear(Math.abs(side[3] - side[1]) / (2 * rx), h / (2 * r), 0.05))
    return label + ": proportions " + (Math.abs(side[3] - side[1]) / (2 * rx)).toFixed(2) +
           " for " + (h / (2 * r)).toFixed(2);
  for (const t of [a[2], a[3], o.dLab]) if (t && !texts(s).includes(String(t)))
    return label + ": label " + t + " lost";
  return null;
}
function checkBox(s, a, label) {
  const [x, y, z] = a;
  const ls = [...s.matchAll(/<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)"/g)]
    .map(m => m.slice(1).map(Number));
  const horiz = ls.filter(l => Math.abs(l[1] - l[3]) < 0.2).map(l => Math.abs(l[2] - l[0]));
  const vert = ls.filter(l => Math.abs(l[0] - l[2]) < 0.2).map(l => Math.abs(l[3] - l[1]));
  const fw = Math.max(...horiz), fh = Math.max(...vert);
  const xs = ls.flatMap(l => [l[0], l[2]]), total = Math.max(...xs) - Math.min(...xs);
  if (!relNear(fh / fw, z / x, 0.05)) return label + ": front face " + (fh / fw).toFixed(2) + " for " + (z / x).toFixed(2);
  if (!relNear((total - fw) / fw, 0.55 * y / x, 0.07))
    return label + ": depth offset " + ((total - fw) / fw).toFixed(2) + " for " + (0.55 * y / x).toFixed(2);
  for (const t of a.slice(3)) if (t && !texts(s).includes(String(t))) return label + ": label " + t + " lost";
  return null;
}

/* ---------- the builders, on every bank-loading page ---------- */
const NAMES = ["transversalSVG", "rectanglePairSVG", "rightTriPairSVG", "rightTriSVG",
               "rightTriAngSVG", "quadPts"];
const pages = {};
for (const f of ["index.html", "local.html", "play.html"]) {
  pages[f] = ctxFor(f);
  ok(NAMES.every(n => typeof pages[f][n] === "function"), f + " carries the stage 2C builders");
}
const c = pages["index.html"];
const sample = x => x.transversalSVG("TR", "128°", "BR", "36°", { angle: 128, angle2: 36 }) +
  x.transversalSVG("TR", "(7x − 25)°", "bottomBelowRight", "(3x + 35)°", { angle: 65, parallel: true }) +
  x.rectanglePairSVG(2, 15, "small", 6, 45, "large") +
  x.rightTriPairSVG({ o: 5, a: 12, oL: "5", hL: "13", angL: "A" }, { o: 15, a: 36, oL: "15", hL: "39", angL: "A" }) +
  x.rightTriAngSVG(8, "0.9 m", "", "?", "8°") +
  x.polygonSVG(x.quadPts(130, 130, 60, 40), { L: ["A", "B", "C", "D"] });
ok(sample(pages["index.html"]) === sample(pages["local.html"]) &&
   sample(pages["index.html"]) === sample(pages["play.html"]), "stage 2C builders identical across pages");

const POS8 = ["topAboveLeft", "topAboveRight", "topBelowLeft", "topBelowRight",
              "bottomAboveLeft", "bottomAboveRight", "bottomBelowLeft", "bottomBelowRight"];
let bad = [];
for (const p of POS8) for (const a of [20, 25, 38, 62, 90, 118, 145, 154, 160]) {
  const other = p.startsWith("top") ? "bottomAboveLeft" : "topBelowRight";
  const s = c.transversalSVG(p, a + "°", other, "?", { angle: a, parallel: true });
  const e = checkTransversal(s, [p, a + "°", other, "?", { angle: a, parallel: true }], p + " " + a);
  if (e) bad.push(e);
  if (wedges(s)[0].pos !== p) bad.push(p + ": wedge named " + wedges(s)[0].pos);
}
ok(!bad.length, "all eight positions drawn at the stated angle, 20 to 160" + (bad.length ? ": " + bad.slice(0, 3).join("; ") : ""));
bad = [];
for (const [p, q] of [["TR", "topBelowRight"], ["TL", "topBelowLeft"], ["BR", "bottomAboveRight"], ["BL", "bottomAboveLeft"]]) {
  if (c.transversalSVG(p, "70°", "TR", "?", { angle: 70 }) !==
      c.transversalSVG(q, "70°", "TR", "?", { angle: 70 })) bad.push(p);
}
ok(!bad.length, "legacy TR/TL/BR/BL keep their exact interior meanings");
/* Corresponding and vertically opposite, the pairs the old builder
   could not draw: equal wedges, on the right vertices. */
let s = c.transversalSVG("TR", "65°", "bottomBelowRight", "?", { angle: 65, parallel: true });
ok(near(wedgeAng(wedges(s)[0]), wedgeAng(wedges(s)[1])) &&
   wedges(s)[1].v[1] > wedges(s)[0].v[1], "corresponding pair: equal, second below the second line");
s = c.transversalSVG("TR", "70°", "topAboveLeft", "?", { angle: 70, parallel: true });
ok(near(wedgeAng(wedges(s)[0]), wedgeAng(wedges(s)[1])) &&
   len(sub(wedges(s)[0].v, wedges(s)[1].v)) < 0.2, "vertically opposite pair at one vertex");
/* Marks and aria: off by default, on only when stated, both languages. */
s = c.transversalSVG("TR", "44°", "BR", "136°", { angle: 44, angle2: 136 });
ok(!/pmark/.test(s) && aria(s) === "Two lines cut by a transversal",
   "no marks and a neutral aria even where the numbers are parallel");
const fr = ctxFor("index.html", "fr");
ok(aria(fr.transversalSVG("TR", "44°", "BR", "154°", { angle: 44, angle2: 154 })) ===
   "Deux droites coupées par une sécante", "neutral aria in French too");
ok(/parallèles/.test(aria(fr.transversalSVG("TR", "44°", "BR", "?", { angle: 44, parallel: true }))),
   "parallel aria in French when parallel is stated");
ok((c.transversalSVG("TR", "44°", "BR", "?", { angle: 44, parallel: true }).match(/pmark/g) || []).length === 2 &&
   !/pmark/.test(c.transversalSVG("TR", "44°", "BR", "?", { angle: 44, parallel: true, showParallelMarks: false })) &&
   (c.transversalSVG("TR", "44°", "BR", "?", { angle: 44, showParallelMarks: true }).match(/pmark/g) || []).length === 2,
   "marks follow parallel / showParallelMarks exactly");
/* Non-parallel geometry from the dealt numbers, both directions. */
bad = [];
for (const [a, b, p2] of [[44, 154, "BR"], [44, 118, "BR"], [107, 119, "BL"], [107, 89, "BL"],
                          [128, 36, "BR"], [140, 160, "BL"], [40, 25, "BR"], [96, 68, "BR"]]) {
  const t = c.transversalSVG("TR", a + "°", p2, b + "°", { angle: a, angle2: b });
  const e = checkTransversal(t, ["TR", a + "°", p2, b + "°", { angle: a, angle2: b }], a + "/" + b);
  if (e) bad.push(e);
  const d1 = lineDir(t, "tline-top"), d2 = lineDir(t, "tline-bottom");
  if (Math.abs(d1[0] * d2[1] - d1[1] * d2[0]) < 0.02) bad.push(a + "/" + b + ": lines drawn parallel");
}
ok(!bad.length, "the second line tilts to the dealt numbers" + (bad.length ? ": " + bad.join("; ") : ""));
ok(/wedge/.test(c.transversalSVG("TR", "", "BL", "", { parallel: true })),
   "no-numbers naming scene still draws");
for (const [fn, name] of [
  [() => c.transversalSVG("TX", "70°", "BL", "?", { angle: 70 }), "an unknown position throws"],
  [() => c.transversalSVG("TR", "190°", "BL", "?", { angle: 190 }), "an impossible angle throws"],
  [() => c.quadPts(90, 90, 90, 80), "quadPts throws where no convex closure exists"],
]) { let threw = false; try { fn(); } catch (e) { threw = true; } ok(threw, name); }

bad = [];
for (const a of [[4, 3, "A", 12, 9, "B"], [3, 3, "A", 12, 12, "B"], [14, 12, "o", 7, 6, "d"],
                 [5, 4, "A", 15, 15, "B"], [2, 15, "small: 2 and 15", 6, 45, "large: 6 and ?"],
                 [2, 2, "A", 6, 9, "B"], [10, 7, "A", 30, 21, "B"], [6, 6, "A", 6, 6, "B"]]) {
  const e = checkRectPair(c.rectanglePairSVG(...a), a, a.join("/"));
  if (e) bad.push(e);
}
ok(!bad.length, "rectangle pairs on one scale, k 0.5 to 4 and the skinny extreme" + (bad.length ? ": " + bad.join("; ") : ""));
bad = [];
for (const a of [[{ o: 5, a: 12, oL: "5 cm", hL: "13 cm", angL: "A" }, { o: 15, a: 36, oL: "15 cm", hL: "39 cm", angL: "A" }],
                 [{ o: 12, a: 5, oL: "12", aL: "5", hL: "13", angL: "A" }, { o: 36, a: 15, oL: "36", aL: "15", hL: "39", angL: "A" }],
                 [{ o: 50 * Math.tan(63 * Math.PI / 180), a: 50, angL: "63°", tL: "?" },
                  { o: 60 * Math.tan(63 * Math.PI / 180), a: 60, angL: "63°", tL: "?" }]]) {
  const e = checkTriPair(c.rightTriPairSVG(...a), a, "tri pair");
  if (e) bad.push(e);
}
ok(!bad.length, "triangle pairs grow by the dealt factor" + (bad.length ? ": " + bad.join("; ") : ""));
bad = [];
for (const d of [8, 26, 31.2, 33, 45, 62, 65, 81.5]) {
  const t = c.rightTriAngSVG(d, "o", "a", "h", d + "°"), p = polys(t, "tri")[0];
  const drawn = angV(sub(p[0], p[1]), sub(p[2], p[1]));
  if (!near(drawn, d, 0.8)) bad.push(d + " drawn " + drawn.toFixed(2));
}
for (const [o, a] of [[2, 14], [14, 2], [1, 12], [6, 4], [18, 4], [1.8, 6]]) {
  const e = checkRightTri(c.rightTriSVG(o, a, "o", "a", "h", "?"), o, a, o + "/" + a);
  if (e) bad.push(e);
}
ok(!bad.length, "right triangles at the dealt angle and legs, extremes included" + (bad.length ? ": " + bad.join("; ") : ""));

/* The quadrilateral over its whole live range: A 60 to 130, B and C
   50 to 130, D 40 to 150, every vertex measured off the polygon
   polygonSVG emits, convex throughout. */
bad = []; let quads = 0, worstQuad = 0;
for (let A = 60; A <= 130; A += 5) for (let B = 50; B <= 130; B += 5) for (let C = 50; C <= 130; C += 5) {
  const D = 360 - A - B - C;
  if (D < 40 || D > 150) continue;
  quads++;
  const p = polys(c.polygonSVG(c.quadPts(A, B, C, D), { L: ["A", "B", "C", "D"] }))[0];
  const want = [A, B, C, D];
  const crosses = p.map((q, i) => {
    const u = sub(q, p[(i + 3) % 4]), v = sub(p[(i + 1) % 4], q);
    return u[0] * v[1] - u[1] * v[0];
  });
  if (!(crosses.every(x => x > 0) || crosses.every(x => x < 0))) { bad.push(want + " not convex"); continue; }
  p.forEach((q, i) => {
    const drawn = angV(sub(p[(i + 3) % 4], q), sub(p[(i + 1) % 4], q));
    worstQuad = Math.max(worstQuad, Math.abs(drawn - want[i]));
    if (!near(drawn, want[i], 0.8)) bad.push(want + " vertex " + i + " drawn " + drawn.toFixed(1));
  });
}
ok(!bad.length && quads > 3000,
   "quadPts: " + quads + " dealt-range quadrilaterals, every angle measured true (worst " +
   worstQuad.toFixed(2) + " degrees), all convex" + (bad.length ? ": " + bad.slice(0, 3).join("; ") : ""));

bad = [];
for (const a of [[2, 15, "2 cm", "15 cm"], [10, 3, "10 cm", "3 cm"], [9, 14, "9 cm", "14 cm"],
                 [10, 14, null, "14 cm", { dLab: "20 cm" }], [3, 16, null, "16 cm", { dLab: "6 cm" }]]) {
  const t = c.cylinderSVG(...a), e = checkCylinder(t, a, "cyl " + a[0] + "/" + a[1]);
  if (e) bad.push(e);
  for (const m of t.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"/g))
    if (+m[2] < 8 || +m[2] > 210) bad.push("cyl " + a[0] + "/" + a[1] + " label off canvas at y " + m[2]);
}
for (const a of [[3, 2, 10, "3 cm", "2 cm", "10 cm"], [14, 12, 2, "14 cm", "12 cm", "2 cm"],
                 [13, 11, 10, "13 cm", "11 cm", "10 cm"], [12, 12, 15, "12 cm", "12 cm", "15 cm"]]) {
  const e = checkBox(c.rectangularPrismSVG(...a), a, "box " + a.slice(0, 3));
  if (e) bad.push(e);
}
ok(!bad.length, "solids in true proportion, pencil to hockey puck, labels on canvas" + (bad.length ? ": " + bad.join("; ") : ""));

/* ---------- the live entries fig-honesty-A named ---------- */
const LIVE = {
  "math-1202": ["u5-trans-relationships", "u5-trans-find", "u5-context-transversal",
    "u5-trans-algebra", "u5-cr-trans-find", "u5-cr-angle-chase", "u5-cr-trans-algebra",
    "u7-similar-check", "u7-why-not-similar", "u7-corresponding-sides", "u7-similar-missing-side-mc",
    "u7-draw-similar-image", "u7-similar-perimeter", "u7-cr-similar-side", "u7-cr-similar-perimeter-draw",
    "u7-shared-angle-similar", "u7-sine-ratio-constant", "u7-cosine-ratio-constant", "u7-sine-cosine-derive",
    "u7-tangent-ratio-constant", "u7-choose-ratio", "u7-trig-error-spot", "u7-equivalent-forms",
    "u7-trig-in-trades", "u7-tangent-context", "u7-unknown-angle-mc", "u7-reasonable-advanced",
    "u7-cr-tangent-height", "u7-cr-find-angle", "u7-cr-hypotenuse-rearrange", "u7-cr-building-eye-level",
    "u3-pk-sa-cylinder", "u3-pk-sa-rect-prism"],
  "math-2201": ["u8-co-interior", "u8-alternate-algebra", "u8-corresponding-algebra",
    "u8-cointerior-algebra", "u8-pk-transversal-measure", "u8-pk-parallel-decision",
    "u8-pk-transversal-pairs", "u8-add-parallel-decision"],
  "math-2202": ["u7-pk-similar-check", "u7-pk-corresponding-sides", "u7-pk-similar-missing-side",
    "u8-pk-sine-ratio-constant", "u8-pk-choose-ratio", "u8-pk-unknown-angle",
    "u8-pk-find-angle-num", "u8-pk-hypotenuse-rearrange", "u3-pk-vol-cylinder", "u3-pk-tank-litres"],
  "math-3202": ["u7-pk-trans-relationships", "u7-pk-trans-find", "u7-pk-context-transversal",
    "u7-pk-trans-algebra", "u7-quad-fourth-angle", "u8-pk-similar-check",
    "u8-pk-corresponding-sides", "u8-pk-similar-missing-side", "u9-pk-choose-ratio", "u9-pk-unknown-angle"],
  "math-1201": ["u1-pk-sa-cylinder", "u1-pk-vol-cylinder", "u1-pk-sa-rect-prism", "u1-pk-vol-rect-prism"],
  "math-3208": ["u5-pk-vol-cylinder", "u5-pk-sa-rect-prism", "u8-pk-sa-rect-prism"],
  "math-9": ["u2-pk-sa-cylinder", "u2-pk-sa-rect-prism"],
};
const SOLIDS8 = ["u4-faces-identify", "u4-net-build-parts", "u4-net-draw-dims", "u4-position-claim",
  "u4-sa-cylinder", "u4-tank-litres-gap", "u4-vol-cylinder", "u4-vol-cylinder-diam",
  "u4-position-volume", "u4-sa-rect-prism", "u4-vol-rect-prism"];
LIVE["math-8"] = SOLIDS8; LIVE["math-8-fr"] = SOLIDS8;

const CHECKS = {
  transversalSVG: (s, a, l) => checkTransversal(s, a, l),
  rectanglePairSVG: (s, a, l) => checkRectPair(s, a, l),
  rightTriPairSVG: (s, a, l) => checkTriPair(s, a, l),
  rightTriSVG: (s, a, l) => checkRightTri(s, a[0], a[1], l),
  cylinderSVG: (s, a, l) => checkCylinder(s, a, l),
  rectangularPrismSVG: (s, a, l) => checkBox(s, a, l),
};
let liveCalls = 0, decision = { n: 0, par: 0, non: 0 }, corr = 0, faces = 0;
for (const [course, ids] of Object.entries(LIVE)) {
  const ctx = loadCourse(course);
  let calls = [];
  for (const n of Object.keys(CHECKS)) {
    const orig = ctx[n];
    ctx[n] = function (...a) { const out = orig(...a); calls.push({ n, a, out }); return out; };
  }
  const byId = {};
  ctx.BANK.forEach(e => { byId[e.id] = e; });
  for (const id of ids) {
    const e = byId[id];
    if (!e) { ok(false, course + " " + id + " exists"); continue; }
    bad = []; let seen = 0;
    for (let i = 0; i < 400; i++) {
      calls = [];
      const q = ctx.withSeed("fighonesty|" + course + "|" + id + "|" + i, () => e.gen());
      for (const call of calls) {
        seen++; liveCalls++;
        try {
          const err = CHECKS[call.n](call.out, call.a, course + " " + id + " " + call.n);
          if (err) bad.push(err);
        } catch (err) { bad.push(String(err.message || err)); }
        if (call.n === "transversalSVG") {
          const o = call.a[4] || {};
          if (/parallel-decision/.test(id)) {
            decision.n++;
            if (/pmark/.test(call.out)) bad.push(id + ": parallel marks on a decision figure");
            if (/parallel/i.test(aria(call.out))) bad.push(id + ": aria answers the question");
            if (o.parallel) bad.push(id + ": parallel flag passed");
            const d1 = lineDir(call.out, "tline-top"), d2 = lineDir(call.out, "tline-bottom");
            const drawnPar = Math.abs(d1[0] * d2[1] - d1[1] * d2[0]) < 0.004;
            const sameSide = call.a[2] === "BR";
            const numPar = sameSide ? Math.abs(o.angle + o.angle2 - 180) < 0.01
                                    : Math.abs(o.angle - o.angle2) < 0.01;
            if (drawnPar !== numPar)
              bad.push(id + ": drawn parallel=" + drawnPar + " for " + o.angle + "/" + o.angle2);
            if (numPar) decision.par++; else decision.non++;
          }
          if (id === "u8-corresponding-algebra") {
            corr++;
            const ws = wedges(call.out);
            if (ws[0].pos !== "topBelowRight" || ws[1].pos !== "bottomBelowRight")
              bad.push(id + ": pair is " + ws.map(w => w.pos));
            if (!texts(call.out).every(t => /x/.test(t)) || texts(call.out).length !== 2)
              bad.push(id + ": both expressions not shown: " + texts(call.out));
          }
          if (/context-transversal/.test(id) && /corresponding/.test(q.prompt)) {
            corr++;
            if (wedges(call.out)[1].pos !== "bottomBelowRight")
              bad.push(id + ": corresponding scene draws " + wedges(call.out)[1].pos);
          }
        }
      }
      if (id === "u7-quad-fourth-angle" && q.figure) {
        const p = polys(q.figure)[0], want = [q._p.A, q._p.B, q._p.C, q._p.D];
        p.forEach((v, j) => {
          const drawn = angV(sub(p[(j + 3) % 4], v), sub(p[(j + 1) % 4], v));
          if (!near(drawn, want[j], 0.8)) bad.push("quad deal " + want + " vertex " + j + " drawn " + drawn.toFixed(1));
        });
        seen++;
      }
      if (id === "u4-faces-identify") {
        const m = /(?:sides of|côtés de) (\d+) cm, (\d+) cm (?:and|et) (\d+) cm/.exec(q.prompt);
        if (m) {
          faces++;
          const t = [+m[1], +m[2], +m[3]].sort((x, y) => x - y);
          if (!(t[0] + t[1] > t[2])) bad.push(course + " faces: impossible triangle " + t);
        }
      }
    }
    ok(seen > 0, course + " " + id + " dealt figures to measure (" + seen + ")");
    ok(!bad.length, course + " " + id + " honest on every deal" +
       (bad.length ? ": " + [...new Set(bad)].slice(0, 3).join("; ") : ""));
  }
}
ok(decision.par > 100 && decision.non > 100,
   "decision entries measured both ways (" + decision.par + " parallel deals, " + decision.non + " not, no marks, neutral aria)");
ok(corr > 400, "corresponding pairs drawn as corresponding (" + corr + " deals)");
ok(faces > 100, "triangular ends all exist (" + faces + " deals, French mirror included)");
console.log("\ncheck-fig-honesty: " + pass + " passed, " + fail + " failed; " +
            liveCalls + " live builder calls measured");
process.exit(fail ? 1 : 0);
