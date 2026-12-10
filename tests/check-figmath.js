#!/usr/bin/env node
/* Stage 2A promoted math builders (Dec 10, 2026): the new options
   the snapshot sweep cannot prove, because no live call uses them
   yet, plus a local fixture bank dealing through local.html's own
   helper block. Byte preservation of the live figures is
   tests/fig-snapshot.js against fig-snapshots/baseline-stage1, not
   this file. Run: node tests/check-figmath.js */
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
const NAMES = ["parabolaSVG","parabolaVertexSVG","circleSVG","rightTriangleSceneSVG",
  "circleGeomSVG","circleDir","circlePt","relationGraphSVG","gridSVG","cylinderSVG",
  "squarePyramidSVG","coneSVG","rectangularPrismSVG","triangularPrismSVG","sphereSVG",
  "numberLineSVG","categoryLineSVG","barChartSVG","chartFrame","chartX","chartY",
  "chartNiceMax","pieChartSVG","dotPlotSVG","venn2SVG","protractorSVG","polygonSVG",
  "triPts","regPts","balanceSVG","treeSVG","_rotPts","_parNum",
  "clipCurveSVG","functionPlotSVG","chainedTrianglesSVG","twoTriSVG"]; /* stage 2B, tested in check-fig-leaks.js */
const pages = {};
for (const f of ["index.html", "local.html", "play.html"]) {
  pages[f] = ctxFor(f);
  ok(NAMES.every(n => typeof pages[f][n] === "function"), f + " carries every figmath builder");
}
const c = pages["index.html"];
/* The same builder, the same bytes, on every bank-loading page. */
const sample = x => x.pieChartSVG([{name:"Bus",pct:37},{name:"Walk",pct:63}]) +
  x.gridSVG({xMin:-3,xMax:3,yMin:-2,yMax:2,marks:[{p:[1,1],label:"A"}]}) +
  x.cylinderSVG(3, 8, "3 cm", "8 cm");
ok(sample(pages["index.html"]) === sample(pages["local.html"]) &&
   sample(pages["index.html"]) === sample(pages["play.html"]), "figmath identical across pages");

/* triSVG o.rot, and ext after rotation (triRotSVG could not). */
ok(c.triSVG(5,4,3,{}) === c.triSVG(5,4,3,{rot:0}), "rot 0 is the unrotated figure");
ok(c.triSVG(5,4,3,{rot:30}) !== c.triSVG(5,4,3,{}), "rot turns the triangle");
ok(c.triSVG(5,4,3,{rot:30,ext:1,extLabel:"?"}).includes('stroke-dasharray="5 4"'),
   "exterior extension draws after rotation");
ok((c.triSVG(5,4,3,{rot:30}).match(/class="ra"/g) || []).length === 1,
   "right mark survives rotation");

/* Parabola: safe default, both spellings, grid separate, vertex form. */
const par = c.parabolaSVG(1,-4,3,{});
ok(!/>-?\d+<\/text>/.test(par), "parabola prints no tick numbers by default");
ok(c.parabolaSVG(1,-4,3,{showTickValues:true}) === c.parabolaSVG(1,-4,3,{labels:"values"}),
   "showTickValues is labels:values");
const noGrid = c.parabolaSVG(1,-4,3,{grid:false,showTickValues:true});
ok(!noGrid.includes("#d8e2dc") && />-?\d+<\/text>/.test(noGrid),
   "grid:false hides gridlines only, tick numbers stay");
ok(c.parabolaVertexSVG(2,3,-5,{showTickValues:true}) ===
   c.parabolaSVG(2,-12,13,{showTickValues:true}), "vertex form expands correctly");
ok(c.parabolaSVG(-1,6,0,{hline:5,hlineLabel:"roof line"}).includes("roof line"),
   "hlineLabel string prints itself");

/* Circle mode guard. */
ok(c.circleSVG("r = 4 cm","r") !== c.circleSVG("d = 8 cm","d"), "radius and diameter differ");
ok(c.circleSVG("x","radius") === c.circleSVG("x","r"), "radius spelling");
let threw = false; try { c.circleSVG("x","radisu"); } catch (e) { threw = /circleSVG mode/.test(e.message); }
ok(threw, "a typo mode throws instead of drawing a diameter");

/* Scene mark and its suppression; slant still ignored. */
const scene = c.rightTriangleSceneSVG({vert:6,ground:8,slant:10,angle:"?"});
ok((scene.match(/class="ra"/g) || []).length === 1, "scene carries one right mark");
ok(!c.rightTriangleSceneSVG({vert:6,ground:8,nora:true}).includes('class="ra"'),
   "nora suppresses the scene mark");
ok(c.rightTriangleSceneSVG({vert:6,ground:8,slant:999}) ===
   c.rightTriangleSceneSVG({vert:6,ground:8}), "slant accepted and ignored, documented");

/* Circle geometry helpers and aria. */
ok(Math.abs(c.circlePt(90)[1] - 1) < 1e-12 && Math.abs(c.circleDir([0,0],[0,1]) - 90) < 1e-12,
   "circlePt and circleDir");
ok(c.circleGeomSVG({pts:{A:c.circlePt(30),B:c.circlePt(150)},segs:[["A","B"]],
  aria:"Chord AB"}).includes('aria-label="Chord AB"'), "circleGeomSVG aria option");

/* Relation graph tick switch. */
const rel = {xmax:10,ymax:10,xlab:"x",ylab:"y",lines:[{pts:[[0,2],[10,10]]}]};
ok(c.relationGraphSVG(rel).includes(">10</text>"), "relation ticks numbered by default");
ok(!/>10<\/text>/.test(c.relationGraphSVG(Object.assign({showTickValues:false}, rel))),
   "relation showTickValues:false drops the numbers");

/* Grid: unnumbered default, opt-in numbers, auto bounds. */
const g = {xMin:-4,xMax:4,yMin:-3,yMax:3,shapes:[{pts:[[0,0],[2,0],[2,2]]}]};
ok(!c.gridSVG(g).includes(">-4</text>"), "grid unnumbered by default");
ok(c.gridSVG(Object.assign({showTickValues:true}, g)).includes(">-4</text>"),
   "grid showTickValues numbers the axes");
const auto = c.gridSVG({shapes:[{pts:[[2,1],[6,1],[6,4]]}],marks:[{p:[-2,0],label:"P"}]});
ok(auto.startsWith("<svg") && auto.includes(">P</text>"), "grid auto bounds deal a figure");
ok(c.gridSVG({shapes:[{pts:[[2,1],[6,1],[6,4]]}],marks:[{p:[-2,0],label:"P"}]}) ===
   c.gridSVG({xMin:-3,xMax:7,yMin:-1,yMax:5,shapes:[{pts:[[2,1],[6,1],[6,4]]}],
     marks:[{p:[-2,0],label:"P"}]}), "auto bounds cover contents and origin, one cell pad");

/* Cylinder diameter; solids print no dimension of their own. */
const cylD = c.cylinderSVG(5, 9, null, "9 cm", {dLab:"10 cm"});
ok(cylD.includes(">10 cm</text>") && cylD !== c.cylinderSVG(5,9,"5 cm","9 cm"),
   "cylinder diameter option");
ok(!/\d+ cm/.test(c.rectangularPrismSVG(3,4,5) + c.coneSVG(3,4,{}) + c.sphereSVG()),
   "unlabelled solids print nothing");

/* Number line step and hiding. */
ok(c.numberLineSVG(0,2,[1.5],null,{step:0.5}).includes(">1.5</text>"), "rational step");
ok(c.numberLineSVG(-6,8,[3],3).includes(">?<") && !c.numberLineSVG(-6,8,[3],3).includes(">3</text>"),
   "missing hides the marked value");
const ref = c.numberLineSVG(0,10,[7],null,{labelledValues:[0,5,10]});
ok(ref.includes(">5</text>") && !ref.includes(">7</text>"), "labelledValues reference points only");

/* Charts: aria and tick count, no value labels. */
const bar = c.barChartSVG(["A","B"],[30,45],60,"cm","",0,{aria:"Two bars",tickCount:6});
ok(bar.includes('aria-label="Two bars"') && bar.includes(">10</text>"), "bar aria and ticks");
ok(!c.barChartSVG(["A","B"],[30,45],60,"cm","").includes("aria-label"),
   "legacy bar call keeps its tag");
ok(c.categoryLineSVG(["A","B","C"],[1,4,2],10,"v","t",{aria:"Trend"}).includes('aria-label="Trend"'),
   "category line aria");
ok(c.chartNiceMax(37) === 50, "chartNiceMax headroom");

/* Pie: derived angle, more categories, hidden percentage. */
ok(c.pieChartSVG([{name:"A",pct:25},{name:"B",pct:75}], true).includes(">90°</text>"),
   "central angle derived from pct");
const six = c.pieChartSVG([10,15,20,15,20,20].map((p,i)=>({name:"N"+i,pct:p})));
ok(six.includes(">F</text>") || six.includes("F = N5"), "six categories letter through F");
const hid = c.pieChartSVG([{name:"Bus",pct:37},{name:"Walk",pct:63}], false, {hidePercentage:"Bus"});
ok(hid.includes("Bus ?%") && !hid.includes("37%"), "hidePercentage by name");
ok(!c.pieChartSVG([{name:"Bus",pct:37},{name:"Walk",pct:63}], false,
  {showPercentages:false}).includes("%"), "showPercentages:false");

/* Dot plot mean line without the value. */
const dp = c.dotPlotSVG([4,6,6,8],{mean:6});
ok(dp.includes("mean = 6"), "legacy mean prints its value");
const dp2 = c.dotPlotSVG([4,6,6,8],{mean:6,meanLabel:false});
ok(!dp2.includes("mean =") && dp2.includes('stroke-dasharray="6 4"'),
   "meanLabel:false keeps the line, drops the value");

/* Venn region names, undefined blank, legacy pair. */
ok(c.venn2SVG(null,null,null,null,"A","B","both") ===
   c.venn2SVG(null,null,null,null,"A","B",[110,80]), "venn mark by region name");
ok(!c.venn2SVG(undefined,3,undefined,2,"A","B",null).includes("undefined"),
   "venn undefined region is blank");
ok(c.venn2SVG(1,2,3,4,"A","B",null,{aria:"Sets"}).includes("aria-label='Sets'"), "venn aria");

/* Protractor, polygon, balance, tree. */
ok(!c.protractorSVG(65,false).match(/aria-label="[^"]*65/), "protractor aria withholds the angle");
ok(c.polygonSVG(c.triPts(50,60,70),{L:["A","B","C"],ang:{0:"?"},tickSegs:[[0,1]]}).includes(">?<"),
   "polygon from triPts with a tick");
ok(c.regPts(6).length === 6, "regPts");
ok(c.balanceSVG(2,3,7).includes("left pan"), "balance English");
const fr = ctxFor("index.html", "fr");
ok(fr.balanceSVG(2,3,7).includes("plateau de gauche") &&
   fr.balanceSVG(2,3,7).includes("Les plateaux sont en équilibre"), "balance French mirror wording");
ok(fr.circleSVG("r = 4 cm","r").includes("Diagramme de cercle") &&
   fr.pieChartSVG([{name:"Bus",pct:37},{name:"Pied",pct:63}]).includes("37 %"),
   "French aria and percent spacing");
ok(c.treeSVG([{title:"Coin",options:["H","T"]},{title:"Coin",options:["H","T"]}],
  {aria:"Two coins"}).includes('aria-label="Two coins"'), "tree aria");
ok(c.treeSVG([{options:["a","b","c","d","e","f","g","h","i","j","k"]},
  {options:["a","b","c","d","e","f","g","h","i","j","k"]}]) === null,
   "tree past maxLeaves returns null");

/* Local fixture bank: a teacher bank calling the promoted builders
   through local.html's helper block, dealt like any entry. */
const L = pages["local.html"];
vm.runInContext(
  "var BANK=[];\n" +
  "function E(id,unit,indicators,level,kind,gen){BANK.push({id:id,unit:unit,indicators:indicators,level:level,kind:kind,gen:gen});}\n" +
  'E("fx-parabola",1,["1.1"],2,"gen",function(){var h=ri(-4,4),q=mcq("Vertex?","("+h+", 2)",["(0, 2)","("+h+", 0)","(2, "+h+")"],"Vertex form.");q.figure=parabolaVertexSVG(1,h,2,{marks:[{x:h,y:2}]});return q;});\n' +
  'E("fx-scene",1,["1.2"],2,"gen",function(){var q=mcq("Ladder?","10 m",["8 m","12 m","14 m"],"Pythagoras.");q.figure=rightTriangleSceneSVG({vert:6,ground:8,vertLabel:"6 m",groundLabel:"8 m",slantLabel:"?"});return q;});\n' +
  'E("fx-grid-pie",1,["1.3"],1,"gen",function(){var q=mcq("Point?","(2, 3)",["(3, 2)","(2, 2)","(0, 3)"],"Count from the origin.");q.figure=gridSVG({marks:[{p:[2,3],label:"P"}]})+pieChartSVG([{name:"A",pct:40},{name:"B",pct:60}],false,{hidePercentage:0});return q;});\n' +
  'E("fx-solids",1,["1.4"],1,"gen",function(){var q=mcq("Solid?","cylinder",["cone","sphere","prism"],"Round bases.");q.figure=cylinderSVG(4,9,null,"9 cm",{dLab:"8 cm"})+numberLineSVG(0,10,[7],7)+venn2SVG(3,"?",4,2,"A","B","both");return q;});\n',
  L, { filename: "fixture-bank" });
let dealt = 0;
for (const e of L.BANK) for (let i = 0; i < 20; i++) {
  const q = L.withSeed("fx|" + e.id + "|" + i, () => e.gen());
  if (q && typeof q.figure === "string" && q.figure.includes("<svg")) dealt++;
}
ok(L.BANK.length === 4 && dealt === 80, "local fixture bank loads and deals 4 entries x 20");

console.log(pass + " passed, " + fail + " failed");
process.exit(fail ? 1 : 0);
