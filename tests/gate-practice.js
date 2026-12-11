#!/usr/bin/env node
/* Practice-start gate: for every course in courses.js, boot the shell,
   select all units, and start an online practice set. Practice must
   render at least one question and must not throw. This gate exists
   because Biology 3201 shipped with no `panels` config and the online
   practice renderer died on REF_HTML being undefined (Nov 12, 2026);
   the boot and compose gates never started a practice set, so the
   failure reached a user first. Biology also gets its two preset
   buttons exercised.
     node tests/gate-practice.js  (NODE_PATH set to the 2204 node_modules) */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const html = fs.readFileSync(ROOT + "/index.html", "utf8");
const coursesSrc = fs.readFileSync(ROOT + "/courses.js", "utf8");
const ids = [...new Set([...coursesSrc.matchAll(/id: "([a-z0-9-]+)"/g)].map(m => m[1]))];

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

function boot(qs) {
  return new Promise((resolve) => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", e => errors.push(String(e.detail && e.detail.message || e.message || e)));
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/index.html?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = function () {}; }
    });
    setTimeout(() => resolve({ dom, errors }), 2000);
  });
}

function startAndCount(dom) {
  const w = dom.window;
  try {
    w.eval("startOnline()");
  } catch (e) {
    return { threw: e.message, count: 0 };
  }
  return { threw: null, count: dom.window.document.querySelectorAll("#session .q").length };
}

(async () => {
  for (const id of ids) {
    const { dom, errors } = await boot("course=" + id);
    const d = dom.window.document;
    ok(d.title !== "Review Apps" && !/picker/i.test(d.title), id + ": course booted (title: " + d.title + ")");
    d.querySelectorAll(".unitChk").forEach(cb => { cb.checked = true; });
    const r = startAndCount(dom);
    ok(!r.threw, id + ": startOnline does not throw" + (r.threw ? " (" + r.threw + ")" : ""));
    ok(r.count >= 1, id + ": practice renders questions (saw " + r.count + ")");
    const typeErrs = errors.filter(e => /TypeError/.test(e));
    ok(typeErrs.length === 0, id + ": no TypeError on the page" + (typeErrs.length ? " (" + typeErrs[0] + ")" : ""));
    dom.window.close();
  }

  // Biology 3201 presets, clicked the way a user clicks them.
  const { dom } = await boot("course=bio-3201");
  const d = dom.window.document;
  const btns = Array.from(d.querySelectorAll("button"));
  const mid = btns.find(b => /mid/i.test(b.textContent) && /review/i.test(b.textContent));
  const fin = btns.find(b => /final/i.test(b.textContent) && /review/i.test(b.textContent));
  ok(!!mid && !!fin, "bio-3201: both preset buttons present");
  if (mid) { mid.click(); const r = startAndCount(dom); ok(!r.threw && r.count >= 1, "bio-3201: mid preset practice renders (saw " + r.count + (r.threw ? ", threw " + r.threw : "") + ")"); }
  if (fin) { fin.click(); const r = startAndCount(dom); ok(!r.threw && r.count >= 1, "bio-3201: final preset practice renders (saw " + r.count + (r.threw ? ", threw " + r.threw : "") + ")"); }
  dom.window.close();

  // Worked-example capability (Jason's catch, Nov 12, 2026): an entry
  // that can only deal the question already on screen must not offer a
  // "worked example" at all; the replica hands over the answer.
  const cap = await boot("course=bio-3201");
  const cw = cap.dom.window;
  const probe = cw.eval(`(function(){
    var out={};
    var ve=BANK.find(function(e){return e.kind==="var";});
    var qv=ve.gen();qv._entry=ve;current=[qv];
    out.varCapable=exampleCapable(ve);
    var vex=dealExample(0,0,null);
    out.varCycles=vex===null;
    var ge=BANK.find(function(e){return e.kind==="gen";});
    var qg=ge.gen();qg._entry=ge;current=[qg];
    var ex=dealExample(0,0,null);
    out.genCapable=exampleCapable(ge);
    out.genDiffers=!!ex&&canonQ(ex)!==canonQ(qg);
    return out;})()`);
  ok(probe.varCapable === false, "bio-3201: single-variant entry is not example-capable");
  ok(probe.varCycles === true, "bio-3201: no example is dealt where none is known close (Dec 11, 2026: the cycle-back backstop is gone)");
  ok(probe.genCapable === true && probe.genDiffers === true, "bio-3201: generator entry deals a different example");
  cw.document.querySelectorAll(".unitChk").forEach(cb => { cb.checked = true; });
  cw.eval("startOnline()");
  const mismatch = cw.eval(`(function(){var n=0;for(var i=0;i<current.length;i++){var b=document.querySelector('[data-ex="'+i+'"]');if(!!b!==exampleCapable(current[i]._entry,current[i]))n++;}return n;})()`);
  ok(mismatch === 0, "bio-3201: example buttons match entry capability across a drawn set");
  cap.dom.window.close();

  console.log("GATE-PRACTICE: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})();
