#!/usr/bin/env node
/* Similar-example suppression (Jason, Dec 11, 2026): "if we can't
   feed it something we know is close to the actual, we just suppress
   it." The button renders only when a qualifying example is in hand:
   same variant for a varset, same shape whenever shaped, never the
   question itself, never a fallback across forms. Synthetic entries
   pin every branch; real entries pin the cases that commissioned it.
     node tests/check-similar-example-suppression.js
     (NODE_PATH set to the 2204 node_modules) */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) pass++; else { fail++; console.log("FAIL: " + n); } }
function boot(qs) {
  return new Promise((resolve) => {
    const vc = new VirtualConsole();
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/index.html?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = function () {}; }
    });
    setTimeout(() => resolve(dom), 2000);
  });
}

(async () => {
  let dom = await boot("course=math-2201");
  let w = dom.window;
  const syn = w.eval(`(function(){
    var out={};
    function ent(id,kind,gen,extra){var e={id:id,unit:1,indicators:[],level:1,kind:kind,gen:gen};if(extra)Object.assign(e,extra);return e;}
    function ask(e,q){q._entry=e;current=[q];return {cap:exampleCapable(e,q),ex:dealExample(0,0,null)};}
    // fixed conceptual varset: three unique facts, no close example
    var fixed=ent("t-fixed","var",varset([
      function(){return mcq("Fact one?","A",["B","C","D"],"s",{});},
      function(){return mcq("Fact two?","A",["B","C","D"],"s",{});},
      function(){return mcq("Fact three?","A",["B","C","D"],"s",{});}]));
    var q=fixed.gen.variants[0]();q._variant=0;
    var r=ask(fixed,q);out.fixedSuppressed=!r.cap&&!r.ex;
    // dynamic variant: example comes from the same variant only
    var dyn=ent("t-dyn","var",varset([
      function(){var n=ri(2,90);return numq("Double "+n,n*2,0,"s",{});},
      function(){return mcq("An unrelated fact?","A",["B","C","D"],"s",{});}]));
    q=dyn.gen.variants[0]();q._variant=0;r=ask(dyn,q);
    out.dynKept=r.cap&&!!r.ex&&r.ex._variant===0&&/^Double /.test(r.ex.prompt)&&canonQ(r.ex)!==canonQ(q);
    q=dyn.gen.variants[1]();q._variant=1;r=ask(dyn,q);
    out.mixedFixedArmSuppressed=!r.cap&&!r.ex;
    // shaped varset, fixed own variant, same shape next door: tag serves
    var shv=ent("t-shv","var",varset([
      function(){return numq("Area of a 3 by 4 rectangle",12,0,"s",{shape:"rect"});},
      function(){return numq("Area of a 5 by 6 rectangle",30,0,"s",{shape:"rect"});},
      function(){return numq("Area of a circle r 2",13,1,"s",{shape:"circ"});}]));
    q=shv.gen.variants[0]();q._variant=0;r=ask(shv,q);
    out.shapedVarsetTagServes=r.cap&&r.ex&&r.ex._p.shape==="rect";
    q=shv.gen.variants[2]();q._variant=2;r=ask(shv,q);
    out.shapedVarsetStarvedArm=!r.cap&&!r.ex;
    // generator: shaped arms, one starved; no crossing, no self
    var gen=ent("t-gen","gen",function(){
      if(Math.random()<0.5){var n=ri(2,90);return numq("Triple "+n,n*3,0,"s",{shape:"calc"});}
      return mcq("The one graph question?","A",["B","C","D"],"s",{shape:"graph"});});
    q=mcq("The one graph question?","A",["B","C","D"],"s",{shape:"graph"});r=ask(gen,q);
    out.starvedArmSuppressed=!r.cap&&!r.ex;
    q=numq("Triple 7",21,0,"s",{shape:"calc"});r=ask(gen,q);
    out.shapedGenKept=r.cap&&r.ex&&r.ex._p.shape==="calc"&&canonQ(r.ex)!==canonQ(q);
    // single-instance generator and the bank flag
    var one=ent("t-one","gen",function(){return numq("Only this",4,0,"s",{});});
    r=ask(one,one.gen());out.singleSuppressed=!r.cap&&!r.ex;
    var flagged=ent("t-flag","gen",function(){var n=ri(2,90);return numq("Case "+n,n,0,"s",{});},{noExample:true});
    r=ask(flagged,flagged.gen());out.flagSuppressed=!r.cap&&!r.ex;
    // dual form stripped of choices: itself with choices back is not an example
    var dual=ent("t-dual","gen",function(){return mcq("What is 6 times 7?","42",["36","48","49"],"s",{});});
    q=numq("What is 6 times 7?",42,0,"s",{});r=ask(dual,q);
    out.strippedSelfSuppressed=!r.cap&&!r.ex;
    // legacy restored varset question, no _variant: located, or suppressed
    q=dyn.gen.variants[0]();delete q._variant;r=ask(dyn,q);
    out.legacyDynamicLocated=r.cap&&r.ex&&r.ex._variant===0;
    q=fixed.gen.variants[1]();delete q._variant;r=ask(fixed,q);
    out.legacyFixedSuppressed=!r.cap&&!r.ex;
    // teacher view: same claim, same suppression
    TEACHER=true;
    q=fixed.gen.variants[0]();q._variant=0;q._entry=fixed;current=[q];
    out.teacherSame=!exAllowedQ(q);
    TEACHER=false;
    // rendered buttons: present only where qualifying, and "another"
    // only when another qualifying example exists (two instances total)
    var two=ent("t-two","gen",function(){var n=pick([3,5]);return numq("Double "+n,n*2,0,"s",{});});
    var q1=numq("Double 3",6,0,"s",{});q1._entry=two;
    var q2=fixed.gen.variants[0]();q2._variant=0;q2._entry=fixed;
    current=[q1,q2];checkMode="each";endGraded=false;lastSettings={units:[1],inds:[]};onlineEffUnits=[1];renderOnline(false);
    out.buttonKept=!!document.querySelector('[data-ex="0"]');
    out.buttonSuppressed=!document.querySelector('[data-ex="1"]');
    document.querySelector('[data-ex="0"]').click();
    out.exampleShows=!document.getElementById("ex0").hidden&&/Double 5/.test(document.getElementById("ex0").textContent);
    out.noDeadAnother=!document.querySelector('[data-exanother="0"]');
    out.faceHonest=/truly similar one exists/.test(document.getElementById("faceDesc").textContent);
    return out;})()`);
  Object.keys(syn).forEach(k => ok(syn[k] === true, "synthetic: " + k));

  // Real entries, the commissioning cases.
  const real1 = w.eval(`(function(){
    function probe(id,shape){
      var e=BANK.filter(function(x){return x.id===id;})[0];if(!e)return "missing";
      for(var k=0;k<300;k++){var q=e.gen();q._entry=e;
        if(shape&&!(q._p&&q._p.shape===shape))continue;
        current=[q];var ex=dealExample(0,0,null);
        return {cap:exampleCapable(e,q),shape:q._p&&q._p.shape||null,
                exShape:ex&&ex._p&&ex._p.shape||null,variant:q._variant,
                exVariant:ex?ex._variant:null,same:!!ex&&canonQ(ex)===canonQ(q)};}
      return "no deal";}
    return {vertexEq:probe("u2-vertex-x","equation"),vertexGraph:probe("u2-vertex-x","graph"),
            normal:probe("u5-normal-props"),law:probe("u1-law-choice")};})()`);
  ok(real1.vertexEq.cap && real1.vertexEq.exShape === "equation" && !real1.vertexEq.same, "math-2201 u2-vertex-x equation keeps a same-shape example");
  ok(real1.vertexGraph.cap && real1.vertexGraph.exShape === "graph" && !real1.vertexGraph.same, "math-2201 u2-vertex-x graph keeps a same-shape example");
  ok(real1.normal.cap === false, "math-2201 u5-normal-props fixed varset suppressed");
  ok(real1.law.cap === false, "math-2201 u1-law-choice fixed varset suppressed");
  dom.window.close();

  dom = await boot("course=sci-1206"); w = dom.window;
  const real2 = w.eval(`(function(){
    function probe(id){var e=BANK.filter(function(x){return x.id===id;})[0];if(!e)return null;
      var q=e.gen();q._entry=e;current=[q];return exampleCapable(e,q);}
    var calc=BANK.filter(function(e){return e.kind==="gen"&&!e.noExample;})[0];
    return {dt:probe("sci-u3-dt-read"),vtArea:probe("sci-u3-vt-area"),
            flagged:BANK.filter(function(e){return e.noExample;}).length};})()`);
  ok(real2.dt === false, "sci-1206 one-graph dt-read suppressed by bank flag");
  ok(real2.vtArea === false, "sci-1206 single-instance vt-area suppressed by machinery");
  ok(real2.flagged === 10, "sci-1206 carries 10 noExample flags (saw " + real2.flagged + ")");
  dom.window.close();

  dom = await boot("course=bio-2201"); w = dom.window;
  const real3 = w.eval(`(function(){
    function probe(id){var e=BANK.filter(function(x){return x.id===id;})[0];if(!e)return null;
      var q=e.gen();q._entry=e;current=[q];var ex=dealExample(0,0,null);
      return {cap:exampleCapable(e,q),diff:!!ex&&canonQ(ex)!==canonQ(q)};}
    var g=BANK.filter(function(e){return e.kind==="gen";})[0];
    return {heart:probe("bio-lb-heart"),gen:probe(g.id),genId:g.id};})()`);
  ok(real3.heart.cap === false, "bio-2201 diagram labelling suppressed (a different structure is a different fact)");
  ok(real3.gen.cap === true && real3.gen.diff, "bio-2201 generator " + real3.genId + " keeps a different example");
  dom.window.close();

  console.log("CHECK-SIMILAR-EXAMPLE-SUPPRESSION: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
