#!/usr/bin/env node
/* The promoted diagram builders in a teacher's own local bank, end
   to end (final stage of the diagram promotion, Dec 10, 2026;
   help-drafts/diagram-promotion-report.md).
   Run: NODE_PATH=$HOME/workspace/physics-2204-review/node_modules \
          node tests/check-fig-local.js

   The stage gates proved the builders in bare helper blocks and the
   hosted banks byte for byte. This is the other half of the promise:
   a bank file a teacher could have written, in a folder with a
   manifest, calling the kit and the math and science builders by
   their clean names and defining no drawing code of its own, loaded
   through local.html's real folder loader. It must load, deal every
   entry with its figure, come back clean from Check this bank,
   compose an assessment whose student paper and answer key carry
   the figures, and export a Brightspace package whose figure files
   are referenced, listed and present.

   Honest limits: jsdom has no canvas, so the SVG to PNG rasterizer
   is the same stub tests/check-local-advtools.js uses; what is real
   here is the package machinery around it, and the stub records
   every SVG it was handed, so the figures proved in the package
   are the figures the bank dealt. The fixture lives in this file,
   not in local-sample: the sample is a teacher's first look at a
   folder, and a builder showcase with invented indicators would
   confuse that look. The help recipe is where these calls belong. */
"use strict";
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) pass++; else { fail++; console.log("FAIL: " + name); } }
function makeStorage() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; }, clear: () => { Object.keys(m).forEach(k => delete m[k]); } };
}
function boot(qs, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", e => errors.push(String((e.detail && e.detail.message) || e.message || e)));
    const dom = new JSDOM(LOCAL, {
      url: "file://" + ROOT + "/local.html" + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        w.__sess = store;
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed in harness")); };
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      }
    });
    const t0 = Date.now();
    (function poll() {
      if ((dom.window.__LOCAL_LOADER && dom.window.document.readyState === "complete") || Date.now() - t0 > 8000)
        setTimeout(() => resolve({ dom, errors }), 200);
      else setTimeout(poll, 50);
    })();
  });
}
const ev = (dom, code) => dom.window.eval(code);
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* The fixture bank. No drawing code of its own: every figure is a
   shell builder called by its clean name, or a scene assembled from
   the kit. Labels carry givens and question marks only. */
const BANK_JS = `
/* Diagram fixture bank, written the way the help recipe teaches. */
// CRMARKS: fx-bohr=3
// CRMARKS: fx-datagraph=3
E("fx-transversal",1,["1.1"],1,"sr",function(){
  var a=pick([35,50,65,115,130,145]),k=180-a;
  var q=mcq("Two parallel lines are cut by a transversal. One angle is "+a+" degrees. What is the co-interior angle marked with a question mark?",
    k+" degrees",[a+" degrees",(k+15)+" degrees",(k-20)+" degrees"],
    "Co-interior angles between parallel lines add to 180 degrees, so the marked angle is 180 - "+a+" = "+(180-a)+" degrees.",{a:a});
  q.figure=transversalSVG("TR",a+"\\u00B0","BR","?",{angle:a,parallel:true});
  return q;
});
E("fx-function",1,["1.2"],2,"sr",function(){
  var h=pick([-3,-2,1,2,3]),k=pick([-4,-2,2,3,5]);
  var fn=function(x){return Math.pow(2,x-h)+k;};
  var q=mcq("The graph shows an exponential function shifted so its marked point sits at x = "+h+". What is the horizontal asymptote?",
    "y = "+k,["y = "+(-k),"y = 0","x = "+k],
    "The power part approaches zero and the constant "+k+" remains, so the asymptote is y = "+k+".",{h:h,k:k});
  q.figure=functionPlotSVG(fn,h-4,h+4,k-4,k+14,{gx:1,gy:2,labelX:true,asymY:k,points:[[h,1+k]]});
  return q;
});
E("fx-circuit",2,["2.1"],1,"sr",function(){
  var r1=pick([4,6,8,10,12]),r2=pick([3,5,9,15,20]),V=pick([6,9,12,24]);
  var q=mcq("A "+V+" V source drives two resistors in series, "+r1+" ohms and "+r2+" ohms. What is the total resistance?",
    (r1+r2)+" ohms",[Math.abs(r1-r2)+" ohms",(r1+r2+4)+" ohms",Math.max(r1,r2)+" ohms"],
    "Series resistances add: "+r1+" + "+r2+" = "+(r1+r2)+" ohms.",{r1:r1,r2:r2});
  q.figure=circuitSeriesSVG(V,[r1+" \\u03A9",r2+" \\u03A9"]);
  return q;
});
E("fx-condensed",2,["2.2"],2,"sr",function(){
  var c=pick([["CH\\u2083CH\\u2082OH",2],["CH\\u2083CH\\u2082CH\\u2083",3],
              ["CH\\u2083CH\\u2082CH\\u2082CH\\u2083",4],["CH\\u2083COOH",2],
              ["CH\\u2083CH\\u2082CH\\u2082OH",3]]);
  var n=c[1],q=mcq("How many carbon atoms are in the molecule shown?",
    String(n),[String(n+1),String(n+2),String(n+3)],
    "Count the carbon groups in the condensed structure: there are "+n+".",{n:n});
  q.figure=condensedStructureSVG(c[0]);
  return q;
});
E("fx-kit-scene",1,["1.1"],2,"sr",function(){
  var run=pick([6,8,10,12]),rise=pick([2,3,4]);
  var slope=rise+"/"+run;
  var q=mcq("A ramp rises "+rise+" m over a horizontal run of "+run+" m. What is the slope of the ramp, rise over run?",
    slope,[run+"/"+rise,(rise+1)+"/"+run,rise+"/"+(run+2)],
    "Slope is rise over run: "+rise+" over "+run+".",{run:run,rise:rise});
  var x0=40,y0=170,s=240/run,x1=x0+run*s,y1=y0-rise*s;
  q.figure=figSVG(340,210,
    figLine(20,y0,320,y0,{w:2})+figPoly([[x0,y0],[x1,y0],[x1,y1]],{fill:FIG_SHADE})
    +figRect(x1-34,y1-22,30,22,{fill:"#ffffff"})+figDot(x0,y0,3.5)
    +figDimX(x0,x1,y0+18,run+" m")+figDimY(x1+16,y1,y0,rise+" m")
    +figArrow(x0+30,y0-14,x0+90,y0-14-rise*s*0.25)
    +figText(x0+52,y0-30,figEsc("up the ramp"),11,false),
    "A ramp rising "+rise+" metres over a run of "+run+" metres, drawn to scale");
  return q;
});
E("fx-freebody",2,["2.1"],2,"sr",function(){
  var pull=pick([60,80,100,120]),fr=pick([20,30,40]);
  var q=mcq("A sled is pulled east with "+pull+" N while friction acts west with "+fr+" N. What is the net horizontal force?",
    (pull-fr)+" N east",[(pull+fr)+" N east",(pull-fr)+" N west",pull+" N east"],
    "The forces oppose, so the net force is "+pull+" - "+fr+" = "+(pull-fr)+" N toward the pull.",{pull:pull,fr:fr});
  q.figure=freeBodySVG([{dx:1,dy:0,len:pull,t:"pull "+pull+" N"},{dx:-1,dy:0,len:fr,t:"friction "+fr+" N"}],"sled");
  return q;
});
E("fx-figure-options",1,["1.2"],1,"sr",function(){
  var a=ri(-3,4);
  function line(m){return numberLineSVG(-6,8,[m],null,{aria:"Number line with a mark at "+m});}
  var q=mcq("Which number line has its mark at "+a+"?",
    line(a),[line(a+2),line(a-2),line(a+4>8?a-4:a+4)],
    "Count from zero: the mark at "+a+" is the one shown in the key.",{a:a});
  return q;
});
E("fx-cylinder",1,["1.1"],2,"nr",function(){
  var r=pick([3,4,5,6,8]),h=pick([5,8,10,12,15]);
  var v=Math.round(Math.PI*r*r*h);
  var q=numq("A cylinder has radius "+r+" cm and height "+h+" cm. What is its volume in cubic centimetres, to the nearest whole number?",
    v,2,"Volume is pi times radius squared times height: pi x "+(r*r)+" x "+h+" is about "+v+" cubic centimetres.",{r:r,h:h});
  q.figure=cylinderSVG(r,h,r+" cm",h+" cm");
  return q;
});
E("fx-vt-graph",2,["2.1"],2,"nr",function(){
  var t=pick([6,8,10,12]),v=pick([8,12,16,20]);
  var q=numq("The velocity-time graph shows a cart speeding up from rest to "+v+" m/s in "+t+" s. How far does it travel, in metres?",
    t*v/2,0.01,"Distance is the shaded area: one half of "+t+" times "+v+" is "+(t*v/2)+" metres.",{t:t,v:v});
  q.figure=physicsPlotSVG({series:[{pts:[[0,0],[t,v]],shade:true}],
    xt:[[0,"0"],[t,String(t)]],yt:[[v,String(v)]],xmax:t*1.12,ymax:v*1.2,
    xl:"time (s)",yl:"velocity (m/s)",aria:"Velocity-time graph, a straight line from rest, area shaded"});
  return q;
});
E("fx-bohr",2,["2.2"],2,"cr",function(){
  var ni=pick([3,4,5,6]);
  var q=textq("The diagram shows an electron in hydrogen moving from n = "+ni+" to n = 2. State whether a photon is emitted or absorbed, and explain how the diagram tells you.",
    ["emitted","a photon is emitted"],
    "The electron ends on a lower level, so the atom loses energy and a photon is emitted. The arrow runs from n = "+ni+" down to n = 2, and the level energies increase upward.",{ni:ni});
  q.figure=bohrLevelsSVG(6,ni,2,"down");
  return q;
});
E("fx-datagraph",1,["1.2"],2,"cr",function(){
  var m=pick([2,3,4,5]),b=pick([0,5,10]);
  var q=textq("The graph shows water filling a tank at a steady rate, starting with "+b+" litres. Describe how you would read the filling rate from the graph, and give the rate.",
    [m+" litres per minute",String(m)],
    "Take two points on the line, divide the rise in litres by the run in minutes. The line climbs "+(m*10)+" litres in 10 minutes, so the rate is "+m+" litres per minute."
    +"<br>"+dataGraphSVG({xMax:20,yMax:b+m*20+10,xStep:5,yStep:graphNiceStep(b+m*20+10),
        xLab:"time (min)",yLab:"volume (L)",lines:[{pts:[[0,b],[20,b+m*20]]}],
        dots:[[0,b],[10,b+m*10]],aria:"Solution graph with the two points used for the rate marked"}),
    {m:m,b:b});
  q.figure=dataGraphSVG({xMax:20,yMax:b+m*20+10,xStep:5,yStep:graphNiceStep(b+m*20+10),
    xLab:"time (min)",yLab:"volume (L)",
    lines:[{pts:[[0,b],[20,b+m*20]]}],dots:[[0,b]],
    aria:"Graph of tank volume against time, one straight line"});
  return q;
});
`;
const MANIFEST = JSON.stringify({ courses: [{
  id: "fig-fixture", name: "Diagram Fixture (Local)", shortName: "Diagram Fixture",
  files: ["bank.js"], summative: true, storagePrefix: "figfx",
  units: { "1": "Mathematics", "2": "Science" },
  indicators: { "1.1": "Angles and measurement", "1.2": "Relations and graphs",
                "2.1": "Forces and circuits", "2.2": "Matter and energy" }
}] });

(async () => {
  /* Load the folder through the real loader, then boot the course. */
  const P = await boot("", {});
  const res = await P.dom.window.__LOCAL_LOADER.loadFromFiles(
    { "manifest.json": MANIFEST, "bank.js": BANK_JS }, ["manifest.json", "bank.js"]);
  ok(res.courses.length === 1 && !res.errors.length,
     "folder: the fixture manifest and bank load clean, errors " + JSON.stringify(res.errors));
  P.dom.window.__LOCAL_LOADER.stageRecord(res.courses[0], "DiagramFolder");
  const stage = JSON.parse(P.dom.window.__sess.getItem("raLocalCourse"));
  P.dom.window.close();

  const C = await boot("course=fig-fixture&local=1&teacher=1&nostart=1", { stage });
  const w = C.dom.window, d = w.document;
  ok(ev(C.dom, "!!window.__LOCAL_COURSE && BANK.length") === 11,
     "course: eleven fixture questions booted from the folder");
  ok(ev(C.dom, "['figSVG','transversalSVG','functionPlotSVG','cylinderSVG','circuitSeriesSVG'," +
       "'condensedStructureSVG','freeBodySVG','physicsPlotSVG','bohrLevelsSVG','dataGraphSVG'," +
       "'numberLineSVG'].every(function(n){return typeof window[n]==='function'||typeof eval(n)==='function';})"),
     "course: every builder the bank calls is in the local page, none defined by the bank");

  /* Every entry deals, with a figure, many times. */
  const dealt = ev(C.dom, `(function(){
    return BANK.map(function(e){
      var figs=0,bad=0,seen={};
      for(var i=0;i<200;i++){
        var q=withSeed("figlocal|"+e.id+"|"+i,function(){return e.gen();});
        var f=q.figure||(q.options||[]).join("");
        if(/<svg/.test(f))figs++;
        if(/NaN|undefined|Infinity/.test(f))bad++;
        seen[f]=1;
      }
      return {id:e.id,figs:figs,bad:bad,distinct:Object.keys(seen).length};
    });})()`);
  console.log("dealt: " + dealt.map(r => r.id + " " + r.figs + "/200 figs, " + r.distinct + " distinct").join("; "));
  ok(dealt.every(r => r.figs === 200 && r.bad === 0 && r.distinct > 1),
     "deals: every entry carries a sound, varying figure on every deal");

  /* Check this bank, the teacher's own gate. */
  const chk = w.__LOCAL_LOADER._checkBankCore(null, 400);
  console.log("checker: " + JSON.stringify(chk.summary));
  if (chk.summary.faults || chk.summary.eyes || chk.summary.bankFaults || chk.summary.bankEyes)
    console.log(w.__LOCAL_LOADER._checkReportText(chk));
  ok(chk.summary.faults === 0 && chk.summary.bankFaults === 0,
     "checker: zero faults at 400 deals a question");
  ok(chk.summary.eyes === 0 && chk.summary.bankEyes === 0,
     "checker: nothing needs the teacher's eye either");

  /* One assessment holding the whole bank, then the documents. */
  ev(C.dom, "document.querySelectorAll('.unitChk').forEach(function(c){c.checked=true;});");
  d.getElementById("mcCountIn").value = 7;
  d.getElementById("ncNumIn").value = 2;
  d.getElementById("ncWrIn").value = 2;
  d.getElementById("goExam").click();
  await sleep(400);
  const shape = ev(C.dom, `(function(){var ex=examState.ex;
    return {sr:ex.srItems.map(function(it){return it.q._entry.id;}),
            cr:ex.crItems.map(function(it){return it.q._entry.id;}),
            note:examState.countsNote||""};})()`);
  console.log("assessment: Section A " + shape.sr.join(",") + " | Section B " + shape.cr.join(",") +
              (shape.note ? " | note: " + shape.note : ""));
  ok(shape.sr.length === 7 && shape.cr.length === 4 &&
     new Set(shape.sr.concat(shape.cr)).size === 11,
     "assessment: the whole fixture bank composes, nothing repeated, nothing short");

  const printed = {}; let cur = null;
  w.print = function () { printed[cur] = { title: d.title, html: d.getElementById("printArea").innerHTML }; };
  for (const [name, id] of [["student", "printPaperBtn"], ["both", "printBothBtn"], ["key", "printKeyBtn"]]) {
    cur = name; d.getElementById(id).click(); await sleep(80);
  }
  const svgs = h => (String(h).match(/<svg/g) || []).length;
  console.log("documents: student " + svgs(printed.student.html) + " figures, combined " +
              svgs(printed.both.html) + ", key " + svgs(printed.key.html));
  /* Ten stem figures plus four number-line options on the paper. */
  ok(svgs(printed.student.html) >= 14,
     "print: the student paper carries every stem figure and the figure options");
  ok(/velocity \(m\/s\)/.test(printed.student.html) && /n = 6/.test(printed.student.html) &&
     /friction/.test(printed.student.html) && /up the ramp/.test(printed.student.html),
     "print: the science and kit figures are the dealt ones, labels and all");
  ok(svgs(printed.both.html) > svgs(printed.student.html),
     "print: the combined document adds the key's figure to the paper's");
  /* Section A keys by letter, so the key's figure is the worked
     solution's own marked graph: a solution diagram a teacher bank
     can carry, rendered as a figure and never as source. */
  ok(svgs(printed.key.html) >= 1 && !/&lt;svg/.test(printed.key.html) &&
     /Solution graph/.test(printed.key.html),
     "print: the answer key carries the solution diagram as a figure, never as source");
  ok(!/NaN|undefined/.test(printed.student.html + printed.key.html),
     "print: no broken value in either document");

  /* Brightspace, two variants a pool, rasterizer stubbed and recording. */
  const pkg = await ev(C.dom, `(function(){
    BS_DL_STAMP=exportStampTitle(new Date());
    window.__rastered=[];
    var stub=function(svg){window.__rastered.push(String(svg));
      return Promise.resolve({bytes:new Uint8Array([137,80,78,71,13,10,26,10])});};
    var items=examState.ex.srItems.map(function(it){return it.q;})
      .concat(examState.ex.crItems.map(function(it){return it.q;}));
    return buildBrightspacePackage(items,2,stub);})()`);
  const rastered = ev(C.dom, "window.__rastered");
  console.log("brightspace: " + JSON.stringify(pkg.stats) + ", " + rastered.length + " figures handed to the rasterizer");
  ok(pkg.stats.pools === 11, "brightspace: one pool a question, saw " + pkg.stats.pools);
  ok(rastered.length >= 10 && rastered.every(s => /^<svg/.test(s) && !/NaN|undefined/.test(s)),
     "brightspace: every stem figure reached the rasterizer as sound SVG");
  ok(rastered.some(s => /velocity \(m\/s\)/.test(s)) && rastered.some(s => /n = 6/.test(s)) &&
     rastered.some(s => /up the ramp/.test(s)),
     "brightspace: physics, Bohr and kit figures are among them");
  const figNames = Array.from(new Set(pkg.quizXml.match(/[A-Za-z0-9]+Fig_[0-9]{8}-[0-9]{4}-[0-9a-f]{4}_[0-9]+_[0-9]+\.png/g) || []));
  ok(figNames.length >= 10, "brightspace: the quiz references " + figNames.length + " figure files");
  const zipText = Buffer.from(pkg.bytes).toString("latin1");
  ok(figNames.every(n => zipText.includes(n) && pkg.manifestXml.includes(n)),
     "brightspace: every referenced figure is in the zip and listed in the manifest");
  const parse = xml => !new w.DOMParser().parseFromString(xml, "text/xml").querySelector("parsererror");
  ok(parse(pkg.quizXml) && parse(pkg.manifestXml), "brightspace: quiz and manifest XML parse cleanly");
  console.log("brightspace alt sample: " + (pkg.quizXml.match(/alt=(?:"|&quot;)[^"<]{0,90}/g) || []).slice(0, 3).join(" || "));
  ok(/alt=(?:"|&quot;)[^"<]*(velocity|Velocity|Bohr|ramp|diagram|Diagram|Parallel|Graph)/.test(pkg.quizXml),
     "brightspace: figure alt text travels with the images");

  C.dom.window.close();
  console.log("check-fig-local: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
