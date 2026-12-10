#!/usr/bin/env node
/* Stage 3 promoted science builders (Dec 10, 2026;
   fig-promotion-stage3.md): the options the snapshot sweep cannot
   prove because no live call uses them yet, the geometry of the two
   things that are new drawings (the free-body diagonal, measured
   back off the emitted SVG against the angle asked for, and the
   spring restoring arrow), the giveaway switches, the chemistry
   refusals, and the French wording. Byte preservation of the live
   figures is tests/fig-snapshot.js against
   fig-snapshots/baseline-stage3, and the live collinear and spring
   entries are dealt in tests/check-fig-leaks.js, not here.

   Every context below is a bare helper block with no bank loaded, so
   a builder that reached for a bank global (gF, a colour constant,
   bohrE in a unit slice) would throw here, which is the teacher-bank
   test that matters. Run: node tests/check-figscience.js */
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
  const ctx = { console, window: {}, navigator: { language: "en", languages: ["en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.window.__COURSE = { language: lang || "en" };
  ctx.globalThis = ctx; vm.createContext(ctx);
  vm.runInContext(helpers(file), ctx, { filename: file + "-helpers" });
  return ctx;
}
const NAMES = ["sciGivenText", "sciValueText", "dataGraphSVG", "graphNiceStep",
  "physicsPlotSVG", "condensedStructureSVG", "condensedMultiSVG", "condensedPairSVG",
  "condensedStructureInfo", "lewisStructureSVG", "potentialEnergySVG",
  "collinearVectorsSVG", "vectorLanesSVG", "freeBodySVG", "foodChainSVG", "foodWebSVG",
  "circuitResistorH", "circuitResistorV", "circuitBatteryV", "circuitSeriesSVG",
  "circuitParallelSVG", "circuitComboSVG", "circuitJunctionSVG", "circuitLoopDropsSVG",
  "valuesBarSVG", "valuesLineSVG", "heatingCurveSVG", "galvanicCellSVG", "springSVG",
  "bohrLevelEnergy", "bohrLevelsSVG"];
const pages = {};
for (const f of ["index.html", "local.html", "play.html"]) {
  pages[f] = ctxFor(f);
  ok(NAMES.every(n => typeof pages[f][n] === "function"), f + " carries every figscience builder");
}
const c = pages["index.html"], fr = ctxFor("index.html", "fr");
const texts = v => [...String(v).matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map(m => m[1]);
const sample = x => x.collinearVectorsSVG([{ v: 69, t: "69.0 m east" }, { v: -57, t: "57.0 m west" }], "east", "west") +
  x.freeBodySVG([{ angle: 30, len: 90, t: "rope 90.0 N" }], "crate") +
  x.bohrLevelsSVG(6, 4, 2, "down") + x.condensedStructureSVG("CH\u2083CH\u2082OH");
ok(sample(pages["index.html"]) === sample(pages["local.html"]) &&
   sample(pages["index.html"]) === sample(pages["play.html"]), "figscience identical across pages");

/* The given formats the physics banks carried, exact. */
ok(c.sciGivenText(69) === "69.0" && c.sciGivenText(0) === "0.00" &&
   c.sciGivenText(-13.6) === "-13.6" && c.sciGivenText(0.378) === "0.378",
   "sciGivenText is the banks' gF");
ok(c.sciValueText(12) === "12" && c.sciValueText(4.5) === "4.50",
   "sciValueText prints integers raw, stem-exact");

/* Two graphs, two jobs. */
let s = c.dataGraphSVG({ xMax: 40, yMax: 70, xStep: 10, yStep: 10, xLab: "time (s)",
  yLab: "gas (mL)", lines: [{ pts: [[0, 0], [40, 60]] }] });
ok(s.includes('aria-label="Generated graph"') && texts(s).includes("40") && texts(s).includes("70"),
   "data graph keeps its legacy aria and its numbered ticks");
ok(c.dataGraphSVG({ xMax: 10, yMax: 10, xStep: 5, yStep: 5, xLab: "x", yLab: "y",
     lines: [], aria: 'Gas "warm" run' }).includes("&quot;warm&quot;"),
   "a supplied data-graph aria is used and escaped");
ok(c.graphNiceStep(40) === 10 && c.graphNiceStep(7) === 2 && c.graphNiceStep(9000) === 1000,
   "graphNiceStep picks a readable step");
s = c.physicsPlotSVG({ series: [{ pts: [[0, 4], [12, 16]], shade: true }],
  xt: [[0, "0"], [12, "12.0"]], yt: [[4, "4.00"], [16, "16.0"]],
  xmax: 13, ymax: 19, xl: "time (s)", yl: "v (m/s)" });
ok(texts(s).filter(v => /^[\d.]+$/.test(v)).sort().join() === "0,12.0,16.0,4.00" &&
   s.includes("#dcebe2"), "physics plot prints only the named ticks, and shades the area");
ok(!c.physicsPlotSVG({ pts: [[0, 0], [1, 1]], xmax: 1, ymax: 1 }).includes("#dcebe2"),
   "no shading unless asked");

/* Chemistry: the refusal is the feature. */
ok(c.condensedStructureSVG("CH\u2083CH\u2082CH\u2083").includes("CH\u2082") &&
   c.condensedStructureSVG("CH3CH2CH3") === null &&
   c.condensedStructureSVG("CH\u2083CH\u2085") === null &&
   c.condensedStructureSVG("C\u2086H\u2084Cl\u2082") === null &&
   c.condensedStructureSVG(42) === null,
   "condensed parser draws what it can account for and refuses the rest, null");
ok(JSON.stringify(c.condensedStructureInfo("CH\u2083CH\u2082OH").atoms) ===
     JSON.stringify({ C: 2, H: 6, O: 1 }) &&
   c.condensedStructureInfo("(CH\u2082)\u2086 ring").atoms.C === 6 &&
   c.condensedStructureInfo("nonsense") === null,
   "condensedStructureInfo reports the atoms, or the refusal");
ok(c.condensedPairSVG("CH\u2082=CH\u2082", "HC\u2261CH").includes(">A<") &&
   c.condensedMultiSVG(["CH\u2084", "bogus"], null) === null,
   "pair labels A and B; one bad formula refuses the whole multi figure");
const LEWIS = ["H\u2082O", "NH\u2083", "CH\u2084", "CO\u2082", "BF\u2083", "PCl\u2083", "H\u2082S",
  "BeCl\u2082", "CH\u2082O", "CCl\u2084", "NF\u2083", "NH\u2084\u207A", "H\u2083O\u207A", "HCl",
  "F\u2082", "O\u2082", "N\u2082"];
ok(LEWIS.length === 17 && LEWIS.every(f => c.lewisStructureSVG(f)) &&
   c.lewisStructureSVG("SO\u2082") === null && c.lewisStructureSVG("NH3") === null,
   "all 17 Lewis specs draw; resonance and plain digits refuse");

/* Potential energy: values only in the caller's strings. */
s = c.potentialEnergySVG(80, 195, 20, { r: "Reactants", p: "Products" });
ok(!texts(s).some(v => /\d/.test(v.replace("(kJ)", ""))),
   "potential energy with word labels prints no value at all");
ok(fr.potentialEnergySVG(0, 100, 20, {}).includes("Énergie potentielle (kJ)") &&
   c.potentialEnergySVG(0, 100, 20, { yTitle: "Enthalpy", xTitle: "Progress" }).includes("Enthalpy"),
   "potential energy titles follow the language, or the caller");

/* Collinear: the default, the opt-ins, and a revisited position. */
const legs = [{ v: 69, t: "69.0 m east" }, { v: -57, t: "57.0 m west" }];
const bare = v => texts(v).filter(x => /^-?[\d.]+$/.test(x));
ok(bare(c.collinearVectorsSVG(legs, "east", "west")).join() === "0.00",
   "collinear default numbers the start only");
ok(bare(c.collinearVectorsSVG(legs, "east", "west", 0, null, { showPositions: true })).join() === "0.00,69.0,12.0",
   "showPositions restores every cumulative number");
s = c.collinearVectorsSVG(legs, "east", "west", 0, null, { positionLabels: [true, null, "?"] });
ok(bare(s).join() === "0.00" && texts(s).includes("?"),
   "positionLabels takes strings, true and nulls per point");
s = c.collinearVectorsSVG([{ v: 50, t: "a" }, { v: -50, t: "b" }], "east", "west", 0, null,
  { positionLabels: [null, null, "home"] });
ok(texts(s).filter(v => v === "home").length === 1,
   "a position revisited later can still be labelled, once");
ok(bare(c.collinearVectorsSVG([{ v: 30, t: "a" }], "east", "west", -12)).join() === "-12.0",
   "a nonzero start is the number printed");

/* Free body: the diagonal measured back, the axis arrows untouched. */
const arrows = v => [...String(v).matchAll(
  /<line x1="([\d.-]+)" y1="([\d.-]+)" x2="([\d.-]+)" y2="([\d.-]+)" stroke="#2e7d4f" stroke-width="2.4"\/>/g)]
  .map(m => m.slice(1).map(Number));
for (const ang of [30, 70, 160, -40, -120, 12]) {
  const a = arrows(c.freeBodySVG([{ angle: ang, len: 90, t: "rope" }], "crate"))[0];
  const got = Math.atan2(-(a[3] - a[1]), a[2] - a[0]) * 180 / Math.PI;
  ok(Math.abs(got - ang) < 0.2, "angle " + ang + " draws at " + got.toFixed(1) + " degrees");
}
let a = arrows(c.freeBodySVG([{ dx: 2, dy: -1, len: 50, t: "rope" }], "box"))[0];
ok(Math.abs(Math.atan2(-(a[3] - a[1]), a[2] - a[0]) * 180 / Math.PI - 26.57) < 0.2,
   "dx and dy both nonzero draws the diagonal they state, screen units");
a = arrows(c.freeBodySVG([{ angle: 30, len: 90, t: "r" }], "crate"))[0];
ok(Math.abs(a[0] - 170) <= 32.1 && Math.abs(a[1] - 102) <= 21.1 &&
   (Math.abs(Math.abs(a[0] - 170) - 32) < 0.2 || Math.abs(Math.abs(a[1] - 102) - 21) < 0.2),
   "a diagonal arrow starts where the ray leaves the box");
const lens = v => arrows(v).map(q => Math.hypot(q[2] - q[0], q[3] - q[1]));
const L = lens(c.freeBodySVG([{ angle: 30, len: 100, t: "a" }, { angle: 150, len: 50, t: "b" },
  { angle: -90 + 20, len: 10, t: "d" }], "x"));
ok(L[0] > L[1] && L[1] > L[2] && Math.abs(L[0] - 82) < 0.2 && Math.abs(L[1] - 56) < 0.2,
   "diagonal lengths are the axis rule, ordered and not proportional");
s = c.freeBodySVG([{ dx: 1, dy: 0, len: 80, t: "pull 80.0 N", oy: -14 },
  { dx: -1, dy: 0, len: 40, t: "friction 40.0 N" }, { dx: 0, dy: 1, t: "gravity" }], "sled");
a = arrows(s);
ok(a[0][1] === a[0][3] && a[1][1] === a[1][3] && a[2][0] === a[2][2] && a[2][3] > a[2][1],
   "axis forces stay axis aligned, gravity down");
ok(s.includes("ordered by size, not drawn to scale") &&
   !c.freeBodySVG([{ dx: 1, dy: 0, t: "push" }], "crate").includes("ordered by size") &&
   fr.freeBodySVG([{ angle: 30, len: 9, t: "corde" }], "caisse").includes("sans être à l'échelle"),
   "the scale aria speaks only when there are lengths, in the bank's language");

/* Food web and chain: ids, determinism, aria. */
const webA = [{ n: "Algae", x: 90, y: 340 }, { n: "Minnow", x: 300, y: 200 }, { n: "Heron", x: 300, y: 60 }];
const webB = [{ n: "Grass", x: 90, y: 340 }, { n: "Mouse", x: 300, y: 200 }, { n: "Hawk", x: 300, y: 60 }];
const idOf = v => (v.match(/<marker id="([^"]+)"/) || [])[1];
const w1 = c.foodWebSVG(webA, [[0, 1], [1, 2]]), w2 = c.foodWebSVG(webB, [[0, 1], [1, 2]]);
ok(idOf(w1) !== idOf(w2) && w1.includes("url(#" + idOf(w1) + ")") &&
   c.foodWebSVG(webA, [[0, 1], [1, 2]]) === w1,
   "two webs on one page get different marker ids, and a deal still reproduces");
ok(idOf(c.foodWebSVG(webA, [[0, 1]], { id: "pond" })) === "pond" &&
   w1.includes('role="img"') && fr.foodWebSVG(webA, [[0, 1]]).includes("réseau alimentaire") &&
   c.foodChainSVG(["Algae", "Heron"], false).includes("Food chain diagram"),
   "caller id, role and aria in both languages");

/* Circuits: the unit disagreement, preserved on purpose. */
ok(texts(c.circuitSeriesSVG(12, ["4 \u03A9", "6 \u03A9"])).includes("4 \u03A9") &&
   texts(c.circuitParallelSVG(12, 6, 3)).includes("6 \u03A9") &&
   texts(c.circuitSeriesSVG(null, ["4"])).includes("4"),
   "series labels arrive complete, parallel appends the ohm, null source unlabelled");
ok(texts(c.circuitJunctionSVG(2.4, 1.6, 1.5)).includes("? A out") &&
   texts(c.circuitLoopDropsSVG(12, 4.5, 3)).includes("drop ? V") &&
   texts(fr.circuitJunctionSVG(2.4, 1.6, 1.5)).includes("jonction"),
   "junction and loop scenes mark their unknown, French included");
ok(c.circuitResistorH(100, 50, 52, "4 \u03A9").includes("<polyline") &&
   c.circuitBatteryV(64, 102, null).includes("<line"),
   "the parts kit draws fragments on its own");

/* Junior bars and line: both envelopes, the value switch. */
s = c.valuesBarSVG(["Mouse", "Whale"], [450, 8], "Rate");
ok(s.includes("border:1px") && s.includes('aria-label="Bar chart"') && texts(s).includes("450"),
   "framed bar chart is the Science 8 envelope");
s = c.valuesBarSVG(["Warm, fed"], [54], "Yeast", { frame: false });
ok(!s.includes("border:1px") && !s.includes("aria-label") && texts(s).includes("54"),
   "frame:false is the Science 9 clone exact");
ok(!texts(c.valuesBarSVG(["A", "B"], [54, 13], "Y", { showValues: false })).includes("54") &&
   c.valuesBarSVG(["A & B"], [1], "Y").includes("A &amp; B") &&
   fr.valuesBarSVG(["Souris"], [450], "Fréquence").includes("Diagramme à bandes"),
   "showValues off, labels escaped, French mirror aria");
ok(!c.valuesLineSVG([0, 1], [2, 3], "x", "y").includes("aria-label") &&
   c.valuesLineSVG([0, 1], [2, 3], "x", "y", { aria: "Recovery" }).includes('aria-label="Recovery"'),
   "junior line keeps its legacy envelope and takes an aria");

/* Heating, cell, spring, Bohr, and the NEEDS-JASON switches. */
ok(texts(c.heatingCurveSVG(40, 140, 30, 160)).includes("140") &&
   !texts(c.heatingCurveSVG(40, 140, 30, 160, { showPlateauValues: false })).includes("140"),
   "plateau values printed by default, off on request");
ok(fr.heatingCurveSVG(0, 100, 25, 120).includes("Temps (min)") &&
   fr.heatingCurveSVG(0, 100, 25, 120).includes("Température (°C)") &&
   fr.heatingCurveSVG(0, 100, 25, 120).includes("courbe de chauffage"),
   "heating curve French is the mirror's own wording, aria now included");
ok(texts(c.galvanicCellSVG("Electrode", "Ion solution", "Electrode", "Ion solution", "Salt bridge"))
     .every(v => !/anode|cathode/i.test(v)),
   "the cell builder never labels an electrode's role");
const accent = v => [...String(v).matchAll(
  /<line x1="([\d.]+)" y1="([\d.]+)" x2="([\d.]+)" y2="([\d.]+)" stroke="#2e7d4f"/g)]
  .map(m => m.slice(1).map(Number));
a = accent(c.springSVG("10.0 cm", "force = ?", { force: "restoring" }))[0];
ok(a && a[2] < a[0] && a[2] > 122 && accent(c.springSVG("0.250 m", "40.0 N")).length === 0 &&
   c.springSVG("0.250 m", "40.0 N").includes('x1="208"'),
   "restoring arrow points back toward the equilibrium line; applied stays legacy");
ok(fr.springSVG("10 cm", null).includes("équilibre"), "equilibrium follows the language");
ok(c.bohrLevelEnergy(1) === -13.6 && c.bohrLevelEnergy(2) === -3.4 &&
   Math.abs(c.bohrLevelEnergy(6) + 0.378) < 1e-9, "bohrLevelEnergy is -13.6/n^2 at 3 figures");
s = c.bohrLevelsSVG(6, 4, 2, "down");
ok(texts(s).includes("-13.6 eV") && s.includes("photon energy not labelled") &&
   !texts(c.bohrLevelsSVG(6, 4, 2, "down", { showLevelEnergies: false })).some(v => v.includes("eV")) &&
   c.bohrLevelsSVG(6, 4, 2, "down", { showLevelEnergies: false }).includes("energies not labelled"),
   "Bohr energies printed by default, off on request, photon never labelled");

/* The three clipping faults the stage 3 render found, fixed in the
   final stage (Dec 10, 2026), measured off the emitted SVG with the
   same generous character width the builders clamp by, so a label
   that passes here has room in a real font too. */
const textEls = v => [...String(v).matchAll(/<text x="(-?[\d.]+)" y="(-?[\d.]+)"([^>]*)>([^<]*)<\/text>/g)]
  .map(m => ({ x: +m[1], y: +m[2], at: m[3], t: m[4] }));
s = c.physicsPlotSVG({ series: [{ pts: [[0, 4], [12, 16]], shade: true }],
  xt: [[0, "0"], [12, "12.0"]], yt: [[4, "4.00"], [16, "16.0"]],
  xmax: 13, ymax: 18.9, xl: "time (s)", yl: "velocity (m/s)" });
ok(textEls(s).some(e => e.t === "velocity (m/s)" && /rotate\(-90/.test(e.at) && e.x >= 8),
   "physicsPlotSVG y title rotated along the axis, whole word on the canvas");
for (const [name, fig] of [
  ["net force at the widest deal", c.freeBodySVG([
    { dx: 1, dy: 0, len: 120, t: "pull 120 N", oy: -14 },
    { dx: 1, dy: 0, len: 110, t: "push 110 N", oy: 14 },
    { dx: -1, dy: 0, len: 120, t: "friction 120 N" }], "sled")],
  ["friction as drawn", c.freeBodySVG([{ dx: -1, dy: 0, t: "friction (as drawn)" }], "book")],
  ["a teacher's long label", c.freeBodySVG([
    { dx: 1, dy: 0, len: 90, t: "applied force 90.0 N" },
    { dx: -1, dy: 0, len: 90, t: "kinetic friction 90.0 N" }], "crate")]])
  ok(textEls(fig).every(e => {
       const w = e.t.length * 6.4;
       return /text-anchor="start"/.test(e.at) ? e.x + w <= 341
            : /text-anchor="end"/.test(e.at) ? e.x - w >= -1 : true;
     }), "freeBodySVG horizontal labels stay on the canvas: " + name);
s = c.bohrLevelsSVG(6, 4, 2, "down");
{
  const els = textEls(s);
  const nY = els.filter(e => /^n = /.test(e.t)).map(e => e.y);
  const eY = els.filter(e => / eV$/.test(e.t)).map(e => e.y);
  const levels = [...s.matchAll(/<line x1="92" y1="([\d.]+)" x2="198" y2="\1"/g)].map(m => +m[1]);
  const clear = v => v.length === 6 && v.every((y, i) => i === 0 || v[i - 1] - y >= 12.9);
  ok(clear(nY) && clear(eY) && nY.every(y => y >= 10),
     "Bohr n = 3 to 6 labels fanned clear of each other, none off the top");
  ok(levels.length === 6 && Math.abs((levels[0] - levels[1]) / (levels[0] - levels[5]) -
       (1 - 1 / 4) / (1 - 1 / 36)) < 0.005 && levels[4] - levels[5] < 3,
     "Bohr levels themselves stay at true 1/n squared heights, labels or no labels");
  ok((s.match(/stroke="#8a9a90"/g) || []).length >= 4,
     "a moved Bohr label carries a leader line back to its level");
  const arrow = [...s.matchAll(/<line x1="182" y1="([\d.]+)" x2="182" y2="([\d.]+)"/g)][0];
  ok(arrow && Math.abs(+arrow[1] - levels[3]) < 0.2 && Math.abs(+arrow[2] - levels[1]) < 0.2,
     "the photon arrow stands on the levels, from n = 4 to n = 2 exactly");
  ok(textEls(c.bohrLevelsSVG(8, 8, 1, "down")).every(e => e.y >= 8),
     "nmax past 6 shifts the diagram down instead of clipping the top label");
}

console.log("check-figscience: " + pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
