#!/usr/bin/env node
/* Figure label leaks and the stage 2B builders (Dec 10, 2026;
   fig-honesty-B, fig-promotion-stage2b.md).

   Two halves. First the builders themselves, on every bank-loading
   page: clipCurveSVG's exact domain endpoints, arrowheads only where
   a graph continues, functionPlotSVG's unlabelled-by-default
   asymptotes, chainedTrianglesSVG's null-able angle slots. Then the
   live entries the audit named, dealt 800 times each under fixed
   seeds, asserting the asked value, equation or derived angle is
   absent from the figure's text on the branches that ask it, and
   still present where it is given data, so a future edit cannot
   quietly re-couple a dashed line to its equation.

   Scope, honestly: this checks the entries fig-honesty-B named in
   math, minus the transversal pair (stage 2C), plus, since stage 3,
   the physics collinear family and the spring arrow, and minus the
   NEEDS-JASON judgement groups. A figure can still be read off a numbered grid;
   no text check catches that.
   Run: node tests/check-fig-leaks.js */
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
function ctxFor(file) {
  const ctx = { console, window: {}, navigator: { language: "en", languages: ["en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.window.__COURSE = { language: "en" };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(helpers(file), ctx, { filename: file + "-helpers" });
  return ctx;
}
const pages = {};
for (const f of ["index.html", "local.html", "play.html"]) {
  pages[f] = ctxFor(f);
  ok(["clipCurveSVG", "functionPlotSVG", "chainedTrianglesSVG", "twoTriSVG"]
     .every(n => typeof pages[f][n] === "function"), f + " carries the stage 2B builders");
}
const c = pages["index.html"];
const sample = x => x.functionPlotSVG(v => Math.log(v - 4), 4, 13, -3, 3, { asymX: 4, labelX: true }) +
  x.chainedTrianglesSVG(20, 15, 64, 18, 14, 16, 54, null, { rot: 12 }) +
  x.twoTriSVG(20, 15, null, 18, 14, 16, 54, null);
ok(sample(pages["index.html"]) === sample(pages["local.html"]) &&
   sample(pages["index.html"]) === sample(pages["play.html"]), "stage 2B builders identical across pages");

/* ---- clipCurveSVG, in data coordinates through a known map ---- */
const X = x => 100 + x * 10, Y = y => 100 - y * 10;
const segs = s => [...s.matchAll(/<polyline points="([^"]+)"/g)].map(m =>
  m[1].split(" ").map(p => { const a = p.split(",").map(Number); return [(a[0] - 100) / 10, (100 - a[1]) / 10]; }));
const arrows = s => (s.match(/<polygon/g) || []).length;
const near = (a, b) => Math.abs(a - b) < 0.011;

let s = c.clipCurveSVG(x => Math.sqrt(x * x - 49), X, Y, -10, 10, -1, 8), g = segs(s);
ok(g.length === 2 && near(g[0][g[0].length - 1][0], -7) && near(g[0][g[0].length - 1][1], 0) &&
   near(g[1][0][0], 7) && near(g[1][0][1], 0),
   "radical branches end at the exact domain endpoints, not the nearest sample");
ok(arrows(s) === 2, "domain endpoints get no arrowhead; the window edges do");
s = c.clipCurveSVG(x => Math.sqrt(x - 3), X, Y, 0, 10, -1, 4); g = segs(s);
ok(g.length === 1 && near(g[0][0][0], 3) && near(g[0][0][1], 0) && arrows(s) === 1,
   "one domain endpoint, one continuing end");
s = c.clipCurveSVG(x => 1 / x, X, Y, -5, 5, -5, 5); g = segs(s);
ok(g.length === 2 && arrows(s) === 4 && near(Math.abs(g[1][0][1]), 5),
   "reciprocal: two branches, clipped at the window, nothing drawn across the asymptote");
s = c.clipCurveSVG(x => x * x, X, Y, -4, 4, -2, 9);
ok(segs(s).length === 1 && arrows(s) === 2,
   "a clip landing exactly on a sample still gets its arrowheads");
s = c.clipCurveSVG(x => 3 * Math.tan(x) * Math.cos(x), X, Y, 0, 2 * Math.PI, -3, 3);
ok(segs(s).length === 1, "a peak on the window edge (3.0000000000000004) is not an exit");
s = c.clipCurveSVG(x => Math.log(x) / Math.log(10), X, Y, 0, 101, -2.4, 2.4); g = segs(s);
ok(g.length === 1 && near(g[0][0][1], -2.4) && g[0][0][0] < 0.05 && arrows(s) === 2,
   "log whose domain edge is below the window enters through the bottom, not floating");
s = c.clipCurveSVG(x => x < 0 ? -4.5 : 4.5, X, Y, -5, 5, -5, 5);
ok(segs(s).length === 2 && arrows(s) === 2, "a finite jump breaks the curve with no arrowheads at the break");
s = c.clipCurveSVG(x => Math.tan(x * Math.PI / 180), v => v, v => -v, -360, 360, -4, 4);
ok(segs(s).length === 5, "tan draws five branches and no line across an asymptote");
ok(c.clipCurveSVG(x => x * x, X, Y, -4, 4, -2, 17, { arrows: false }).indexOf("<polygon") < 0,
   "arrows:false suppresses every arrowhead");
ok(c.clipCurveSVG(() => NaN, X, Y, -5, 5, -5, 5) === "", "an everywhere undefined function draws no curve");

/* ---- functionPlotSVG ---- */
const texts = v => [...String(v).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
let p = c.functionPlotSVG(x => Math.log(x - 4), 4, 13, -3, 3, { asymX: 4, labelX: true });
ok(p.includes('stroke-dasharray="6 4"') && !texts(p).includes("x = 4"),
   "asymptote line drawn, equation withheld by default");
ok(texts(c.functionPlotSVG(x => Math.log(x - 4), 4, 13, -3, 3,
  { asymX: 4, showAsymptoteEquations: true })).includes("x = 4"),
  "showAsymptoteEquations is the explicit opt-in");
ok(!texts(c.functionPlotSVG(x => Math.pow(2, x) - 5, -3, 3, undefined, undefined,
  { asymY: -5, labelX: true, labelY: true })).includes("y = -5"),
  "horizontal asymptote bound withheld by default");
ok(c.functionPlotSVG(null, -7, 7, -7, 7, { points: [[1, 2]] }).includes("Graph with plotted points") &&
   c.functionPlotSVG(x => x, -7, 7, -7, 7, {}).includes("Graph of a function") &&
   c.functionPlotSVG(x => x, -7, 7, -7, 7, { aria: 'A "quoted" graph' }).includes("&quot;quoted&quot;"),
   "aria defaults name no values, and a supplied aria is escaped");
/* Central fit: a cubic whose tails would crush the window keeps its
   interior extrema in view, at least 12 each way, points included. */
p = c.functionPlotSVG(x => (x + 4) * (x + 1) * (x - 2), -7, 5, undefined, undefined,
  { yFit: "central", gx: 1, labelX: true, labelY: true, points: [[-4, 0], [2, 0]] });
ok(segs(p).length === 1 && texts(p).includes("15") && texts(p).includes("-15"),
   "central fit keeps the cubic interior in view instead of fitting its tails");
ok((c.functionPlotSVG(x => x, -5, 5, -5, 5, { points: [[0, 0], [99, 99]] }).match(/<circle/g) || []).length === 2 &&
   (c.functionPlotSVG(x => x, -5, 5, -5, 5, { points: [[0, 0], [99, 99]], clipPoints: true }).match(/<circle/g) || []).length === 1,
   "points unclipped as the bank builders drew them, clipPoints on request");
ok(!texts(c.functionPlotSVG(x => Math.sin(x), 0, 24, 0, 12, { xLab: "t (h)", yLab: "" })).includes("y"),
   "an empty axis name draws none");

/* ---- chained triangles ---- */
let t = texts(c.chainedTrianglesSVG(20, 15, null, 18, 14, 16, 54, null, {}));
ok(t.filter(v => v.includes("°")).join() === "54°" && t.includes("20 m"),
   "null angle slots print nothing; given angles and sides stay");
t = texts(c.chainedTrianglesSVG(20, 15, 64, 18, 14, 16, 54, "?", { unit: "km", angBAC: 38, sideLabels: { CD: null, AC: "spine" } }));
ok(t.includes("38°") && t.includes("?") && t.includes("20 km") && t.includes("spine") && !t.includes("14 km"),
   "angBAC, string angles, unit and sideLabels");
t = texts(c.twoTriSVG(20, 15, 64, 18, 14, 16, 54, 66));
ok(t.includes("20 m") && t.includes("15 m") && t.includes("?") && !t.includes("16 m") && !t.includes("14 m"),
   "twoTriSVG wrapper keeps the old labelling");
ok(c.chainedTrianglesSVG(20, 15, 64, 18, 14, 16, 54, 66, { rot: 0 }) ===
   c.chainedTrianglesSVG(20, 15, 64, 18, 14, 16, 54, 66, {}), "rot 0 is the unrotated chain");

/* ---- the live entries fig-honesty-B named ---- */
function loadCourse(course) {
  const ctx = { console, window: {}, navigator: { language: "en", languages: ["en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "courses.js"), "utf8"), ctx, { filename: "courses.js" });
  const C = ctx.window.COURSES[course]; ctx.window.__COURSE = C;
  vm.runInContext(helpers("index.html"), ctx, { filename: "shell-helpers" });
  vm.runInContext("var BANK=[];\nfunction E(id,unit,indicators,level,kind,gen,hints){var e={id:id,unit:unit,indicators:indicators,level:level,kind:kind,gen:gen};if(hints){e.hint1=hints[0]||\"\";e.hint2=hints[1]||\"\";}BANK.push(e);}",
    ctx, { filename: "loader" });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "banks", C.bankFile), "utf8"), ctx, { filename: C.bankFile });
  return ctx;
}
const N = 800, cache = {};
function deals(course, id) {
  cache[course] = cache[course] || loadCourse(course);
  const ctx = cache[course], e = ctx.BANK.find(x => x.id === id);
  if (!e) throw new Error(course + " has no " + id);
  const out = [];
  for (let i = 0; i < N; i++) out.push(ctx.withSeed("figleak|" + course + "|" + id + "|" + i, () => e.gen()));
  return out;
}
const eqText = q => texts(q.figure || "").filter(v => /^[xy] = -?[\d.]+$/.test(v));
const degs = q => texts(q.figure || "").filter(v => v.includes("°")).sort();
function check(name, rows, pred, min) {
  const bad = rows.filter(r => !pred(r));
  ok(rows.length >= (min || 1) && bad.length === 0,
     name + " (" + rows.length + " deals" + (bad.length ? ", " + bad.length + " bad, first: " +
       JSON.stringify({ p: bad[0]._p, texts: texts(bad[0].figure || "") }) : "") + ")");
  console.log("  " + name + ": " + rows.length + " deals, " + bad.length + " bad");
}

/* Asymptotes. Exp entries: no equation on an asymptote or range ask. */
check("math-3200 u7-transformed-graph prints no asymptote equation",
  deals("math-3200", "u7-transformed-graph").filter(q => q.figure), q => eqText(q).length === 0, 200);
let rows = deals("math-3200", "u7-characteristics").filter(q => q.figure);
check("math-3200 u7-characteristics asymptote and range asks",
  rows.filter(q => /horizontal asymptote|<b>range<\/b>/.test(q.prompt)), q => eqText(q).length === 0, 100);
check("math-3200 u7-characteristics domain ask keeps the given equation",
  rows.filter(q => /<b>domain<\/b>/.test(q.prompt)), q => eqText(q).length === 1, 20);
/* Logs: no equation on an asymptote or domain ask; given elsewhere. */
for (const [course, id] of [["math-3200", "u8-sketch-log"], ["math-3208", "u7-pk-sketch-log"],
                            ["math-3200", "u8-transformed-log-features"]]) {
  rows = deals(course, id).filter(q => q.figure);
  check(course + " " + id + " asymptote and domain asks",
    rows.filter(q => q._p.ask === "asym" || q._p.ask === "domain"), q => eqText(q).length === 0, 100);
  check(course + " " + id + " other asks keep the given equation",
    rows.filter(q => q._p.ask !== "asym" && q._p.ask !== "domain"), q => eqText(q).length === 1, 100);
}
check("math-3200 u8-transformed-log intercept ask keeps the given equation",
  deals("math-3200", "u8-transformed-log").filter(q => q.figure), q => eqText(q).length === 1, 400);

/* Ladders: the asked leg is a question mark, never its length. */
for (const [course, id] of [["math-1201", "u7-pk-ladder-context"], ["math-8", "u1-ladder-context"],
                            ["math-8-fr", "u1-ladder-context"]]) {
  check(course + " " + id + " reach branch",
    deals(course, id).filter(q => q._p.mode === "reach"),
    q => texts(q.figure).includes("?") && !texts(q.figure).includes(q._p.height + " m"), 100);
}

/* Chained triangles: exactly the given angles are printed. */
check("math-2201 u1-regatta-chain prints only the given DAC",
  deals("math-2201", "u1-regatta-chain"), q => degs(q).join() === q._p.angDAC + "°", N);
check("math-2201 u1-survey-network prints only the given B",
  deals("math-2201", "u1-survey-network"), q => degs(q).join() === q._p.angB + "°", N);
for (const id of ["u1-kite-frame-chain", "u1-island-route", "u1-farm-lanes", "u1-harbour-chain"])
  check("math-2201 " + id + " prints the two given angles, not derived D",
    deals("math-2201", id),
    q => degs(q).join() === [q._p.angB + "°", q._p.angDAC + "°"].sort().join(), N);
/* The fine chain entries still print their three given angles. */
for (const id of ["u1-river-chain", "u1-headland-boats", "u1-race-course", "u1-quad-perimeter"])
  check("math-2201 " + id + " keeps three given angles", deals("math-2201", id),
    q => degs(q).length === 3, N);

/* Free-text derived labels. */
check("math-2201 u1-pipeline-angle prints no angle",
  deals("math-2201", "u1-pipeline-angle"), q => degs(q).length === 0, N);
check("math-2201 u1-sine-two-step prints the two given angles",
  deals("math-2201", "u1-sine-two-step"),
  q => degs(q).join() === [q._p.A + "°", q._p.B + "°"].sort().join(), N);
check("math-2201 u1-median-length withholds the derived opposite side",
  deals("math-2201", "u1-median-length"), q =>
    /* exactly the two given sides; the derived side can round to one
       of them, so absence of its number is the wrong test */
    texts(q.figure).filter(v => v.endsWith(" m")).sort().join() ===
      [q._p.p + " m", q._p.q + " m"].sort().join(), N);
/* The two window faults stage 2B verified and left, fixed in the
   final stage (Dec 10, 2026) and measured back off the emitted SVG
   here, because both looked fine in a render of a lucky deal.
   u7-transformed-graph used to draw no curve at all on 22 of 1,175
   figure deals and mark a point off the curve whenever the shift
   was nonzero; u2-sketch-mirror showed no mark on 1,375 of 2,000,
   because the fitted window ignored the given point. Now: a curve
   and the dashed asymptote on every figure deal, exactly one mark,
   and the mark on the drawn curve (distance to the nearest drawn
   segment, in figure units; the sampled chord is the only slack). */
const curvePts = f => [...String(f).matchAll(/<polyline points="([^"]+)"/g)]
    .map(m => m[1].trim().split(/\s+/).map(v => v.split(",").map(Number)))
  .concat([...String(f).matchAll(/<path d="([^"]+)"/g)]
    .map(m => [...m[1].matchAll(/([ML])(-?[\d.]+) (-?[\d.]+)/g)].map(x => [+x[2], +x[3]])))
  .filter(v => v.length > 2);
const marks = f => [...String(f).matchAll(/<circle cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)]
  .map(m => [+m[1], +m[2]]);
function markOnCurve(f, tol) {
  const cs = curvePts(f), ms = marks(f);
  if (!cs.length || ms.length !== 1) return false;
  let d = 1e9;
  for (const cv of cs) for (let j = 1; j < cv.length; j++) {
    const a = cv[j - 1], b = cv[j], dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy;
    let t = L ? ((ms[0][0] - a[0]) * dx + (ms[0][1] - a[1]) * dy) / L : 0;
    t = Math.max(0, Math.min(1, t));
    d = Math.min(d, Math.hypot(ms[0][0] - a[0] - t * dx, ms[0][1] - a[1] - t * dy));
  }
  return d <= tol && ms[0][0] > 0 && ms[0][1] > 0;
}
check("math-3200 u7-transformed-graph always draws its curve, asymptote and an on-curve point",
  deals("math-3200", "u7-transformed-graph").filter(q => q.figure),
  q => /stroke-dasharray="6 4"/.test(q.figure) && markOnCurve(q.figure, 1.5), 200);
check("math-2200 u2-sketch-mirror always shows exactly the given point, on the curve",
  deals("math-2200", "u2-sketch-mirror"), q => markOnCurve(q.figure, 1.5), N);

/* Physics collinear, stage 3 (fig-honesty-B leaks 10 to 13,
   trivializes 14 and 15). The builder used to print every cumulative
   position, so the displacement itself sat on the line on four
   entries and the finished vector addition on two more. The test is
   the whole numeric text of the figure, not absence of one number,
   because a displacement can coincide with a leg: exactly one bare
   number may print, the starting 0.00, and the leg labels (the
   givens, with units and directions) stay. The two entries whose
   positions are given keep both numbers, so the switch cannot be
   lost in the other direction either. */
const bareNums = q => texts(q.figure || "").filter(v => /^-?[\d.]+$/.test(v));
for (const id of ["u1-51-signed-add", "u1-51-vectors-cr", "u1-51-distance-vs-disp",
                  "u1-51-signed-sum-choice", "u1-51-collinear-combo", "u1-51-graphical-add"])
  check("physics-2204 " + id + " numbers the start only, never a cumulative position",
    deals("physics-2204", id), q => bareNums(q).join() === "0.00" &&
      texts(q.figure).some(v => / m (east|west|north|south)$/.test(v)), N);
for (const id of ["u1-51-avg-velocity", "u1-51-position-change"])
  check("physics-2204 " + id + " keeps the positions the stem gives",
    deals("physics-2204", id), q => bareNums(q).length === 2, N);

/* The spring force points back toward equilibrium (fig-honesty-A
   3.4). Measured off the emitted SVG: the accent arrow on the two
   spring-force entries runs right to left, and the applied-force
   entries carry no accent arrow at all, their rightward legacy arrow
   untouched. */
const accentArrows = q => [...String(q.figure || "").matchAll(
  /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#2e7d4f"/g)]
  .map(m => m.slice(1).map(Number));
for (const id of ["u3-79-hooke-force", "u3-79-spring-mcq"])
  check("physics-2204 " + id + " spring force toward equilibrium",
    deals("physics-2204", id), q => { const a = accentArrows(q);
      return a.length === 1 && a[0][2] < a[0][0] && a[0][1] === a[0][3]; }, N);
for (const id of ["u3-79-spring-constant", "u3-79-stretch"])
  check("physics-2204 " + id + " applied force keeps the legacy arrow",
    deals("physics-2204", id), q => accentArrows(q).length === 0, N);

console.log("check-fig-leaks: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
