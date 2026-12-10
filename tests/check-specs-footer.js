#!/usr/bin/env node
/* Specifications footer with the key (Jason, Dec 10, 2026, decision
   sheet items 26 and 33): a student paper carries only its own
   Section A, Section B and total marks. The blueprint sentence,
   including the Level 3 total, and the table of specifications
   ride with the answer key. Word and Google Docs are built from
   the same paper and key preview; Brightspace exports questions
   only. Run:
   NODE_PATH=/home/hatch/workspace/physics-2204-review/node_modules node tests/check-specs-footer.js */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) pass++; else { fail++; console.log("FAIL: " + n); } }
const ev = (d, c) => d.window.eval(c);
const sleep = ms => new Promise(r => setTimeout(r, ms));

function boot(qs) {
  return new Promise(resolve => {
    const dom = new JSDOM(INDEX, {
      url: "file://" + ROOT + "/index.html?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: new VirtualConsole(),
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        w.fetch = () => Promise.reject(new Error("fetch stubbed"));
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      }
    });
    setTimeout(async () => {
      for (let i = 0; i < 80; i++) {
        try { if (ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0")) break; } catch (e) {}
        await sleep(50);
      }
      try {
        ev(dom, "(function(){var p=new URLSearchParams(location.search);if(!window.__COURSE)return;"
          + "if(!(p.get('unit')||p.get('preset')||p.get('indicator')))return;var m=p.get('mode');"
          + "if(m==='sheet'){if(!sheetState)startSheet();}else if(m==='exam'){if(!examState)startExam();}})()");
      } catch (e) { console.log("boot dispatch: " + e.message); }
      await sleep(100); resolve(dom);
    }, 1800);
  });
}
function parts(dom) {
  const d = dom.window.document, prev = d.querySelector("#sheetPrev");
  const key = prev && prev.querySelector(".keybreak");
  let paper = "";
  if (prev) for (const n of prev.childNodes) { if (n === key) break; paper += n.textContent || ""; }
  return { paper, key: key ? key.textContent : "", prev: prev ? prev.textContent : "" };
}
const BAD_EN = /tables of specifications|Table of Specifications|edited from the blueprint|Level 3 carries|Target mix|Section B Level 3:/;
const BAD_FR = /tableaux de spécifications|Tableau des spécifications|modifiée à partir du plan|niveau 3 vaut|Répartition visée/;
function checkExam(dom, label, fr) {
  const p = parts(dom), lv = JSON.parse(ev(dom, "JSON.stringify(examLive(examState.ex))"));
  ok(p.paper.length > 200 && p.key.length > 200, label + ": paper and key rendered");
  ok(!(fr ? BAD_FR : BAD_EN).test(p.paper), label + ": student paper has no specifications or blueprint wording");
  ok(p.paper.includes(fr
      ? `Section A : ${lv.sr} points. Section B : ${lv.cr} points. Total : ${lv.total} points.`
      : `Section A: ${lv.sr} marks. Section B: ${lv.cr} marks. Total: ${lv.total} marks.`),
    label + ": student paper keeps its own section and total marks");
  ok(p.key.includes(fr ? "Tableau des spécifications" : "Table of Specifications"),
    label + ": key carries the table");
  return { p, lv };
}

(async () => {
  /* Hosted preset, unedited then edited, plus Brightspace. */
  let dom = await boot("course=physics-3204&preset=mid&mode=exam&teacher=1&seed=midterm");
  let r = checkExam(dom, "preset EN", false);
  ok(r.p.key.includes(`Built to the 2026-2027 tables of specifications as closely as the question bank allows: selected response ${r.lv.sr} marks, constructed response ${r.lv.cr} marks, of which Level 3 carries ${r.lv.l3} marks.`),
    "preset EN: exact blueprint sentence is on the key");
  ok(r.p.key.indexOf("Built to the 2026-2027") < r.p.key.indexOf("Table of Specifications"),
    "preset EN: sentence sits with, directly before, the table");
  const bs = await ev(dom, "(async function(){var items=examState.ex.srItems.filter(function(it){return !it.q.figure;}).slice(0,3);"
    + "var res=await buildBrightspacePackage(items,1,function(){return Promise.resolve(null);});"
    + "return res.quizXml+' '+res.manifestXml;})()");
  ok(!BAD_EN.test(bs), "Brightspace: package questions carry no specifications or blueprint wording");
  ev(dom, "T.edited=true;renderExam();");
  r = checkExam(dom, "edited EN", false);
  ok(r.p.key.includes(`This paper was edited from the blueprint: selected response ${r.lv.sr} marks, constructed response ${r.lv.cr} marks, of which Level 3 carries ${r.lv.l3} marks.`),
    "edited EN: exact edited sentence is on the key");
  dom.window.close();

  /* Custom single-unit scope. */
  dom = await boot("course=math-2201&unit=1&mode=exam&teacher=1&seed=custom26");
  r = checkExam(dom, "custom EN", false);
  ok(/Built to the 2026-2027 tables of specifications/.test(r.p.key), "custom EN: key complete");
  dom.window.close();

  /* Mapped test through the builder controls. */
  dom = await boot("course=chem-2202&teacher=1");
  let d = dom.window.document;
  const tm = JSON.parse(ev(dom, "(function(){var C=window.__COURSE;var u=+Object.keys(C.testMap).sort(function(a,b){return a-b;})[0];return JSON.stringify({unit:u,test:C.testMap[u][0].test});})()"));
  d.getElementById("testUnitSel").value = String(tm.unit);
  d.getElementById("testUnitSel").dispatchEvent(new dom.window.Event("change"));
  d.getElementById("testNumSel").value = String(tm.test);
  d.getElementById("testNumSel").dispatchEvent(new dom.window.Event("change"));
  d.getElementById("goExam").click();
  ok(ev(dom, "!!(examState&&examState.testScope)"), "mapped test: test scope composed");
  r = checkExam(dom, "mapped test EN", false);
  ok(/Built to the 2026-2027 tables of specifications/.test(r.p.key), "mapped test EN: key complete");
  dom.window.close();

  /* French preset/custom paper, unedited then edited. */
  dom = await boot("course=math-9-fr&unit=1&mode=exam&teacher=1&seed=fr26");
  r = checkExam(dom, "French", true);
  ok(r.p.key.includes(`Construit selon les tableaux de spécifications 2026-2027, aussi fidèlement que la banque de questions le permet : réponses choisies ${r.lv.sr} points, réponses construites ${r.lv.cr} points, dont le niveau 3 vaut ${r.lv.l3} points.`),
    "French: exact blueprint sentence is on the key");
  ev(dom, "T.edited=true;renderExam();");
  r = checkExam(dom, "edited French", true);
  ok(r.p.key.includes(`Cette copie a été modifiée à partir du plan : réponses choisies ${r.lv.sr} points, réponses construites ${r.lv.cr} points, dont le niveau 3 vaut ${r.lv.l3} points.`),
    "edited French: edited sentence is French and on the key");
  dom.window.close();

  /* Sheets never carried the table; prove the student side again. */
  dom = await boot("course=math-2201&unit=1&mode=sheet&teacher=1&mc=4&nc=2&key=0");
  d = dom.window.document;
  const sheet = d.querySelector("#printArea").textContent;
  ok(sheet.length > 200 && !BAD_EN.test(sheet), "sheet: student sheet clean, no table or blueprint totals");
  dom.window.close();

  /* Export source truths: Word/Docs consume the checked preview. */
  ok(/function downloadWordFile\(statusEl\)\{\s*var prev=\$\("sheetPrev"\);/.test(INDEX),
    "Word: built from the same checked paper and key preview");
  ok(INDEX.includes('copyFrom($("sheetPrev"),"docs"'), "Google Docs: copies the same checked preview");
  ok(!/paper\+=.*(?:tables of specifications|edited from the blueprint)/.test(INDEX),
    "source: no paper string can regain the blueprint sentence");

  console.log(`\ncheck-specs-footer: ${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
