#!/usr/bin/env node
/* Choices toggle in the question body, and the folder buttons
   (Jason, Dec 10, 2026):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-choices-body.js

   Jason's screenshot showed the unconditional toolbar flip slot
   wrapping Choices off onto its own row on bimodal questions and
   leaving a visible empty gap on the rest. His ruling: the button
   goes after the question stem, before the choices, so the menu
   items stay the same for all questions. This check plants a
   figure-bearing bimodal question beside a plain one, local and
   hosted, and proves: identical toolbars, the toggle after stem
   and figure and before the choices, the same spot with choices
   off, a working flip round trip, and no trace of the button in
   the printed paper, the Word source or a Brightspace package.
   Then the folder door in both browser states: Chrome or Edge
   (folder access present) gets one clear primary button and a
   quiet, honestly labelled file picker; a browser without folder
   access gets the file picker clearly, as the only door. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SAMPLE_BANK = fs.readFileSync(ROOT + "/local-sample/bank-math-9.js", "utf8");
const SAMPLE_MANIFEST = fs.readFileSync(ROOT + "/local-sample/manifest.json", "utf8");
let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; } else { fail++; console.log("FAIL: " + n); } }
function makeStorage() {
  const m = {};
  return { getItem: k => (k in m ? m[k] : null), setItem: (k, v) => { m[k] = String(v); },
    removeItem: k => { delete m[k]; }, clear: () => { Object.keys(m).forEach(k => delete m[k]); } };
}
function boot(file, html, qs, opts) {
  opts = opts || {};
  return new Promise(resolve => {
    const vc = new VirtualConsole();
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + file + (qs ? "?" + qs : ""),
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () { w.__scrolled = (w.__scrolled || 0) + 1; };
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        if (opts.fsa) w.showDirectoryPicker = function () { return Promise.reject(new Error("stub")); };
        w.fetch = function () { return Promise.reject(new Error("fetch stubbed")); };
        w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
      }
    });
    setTimeout(() => resolve(dom), 2200);
  });
}
const ev = (dom, c) => dom.window.eval(c);
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function bankReady(dom) {
  for (let i = 0; i < 100; i++) {
    try { if (ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0")) return true; } catch (e) {}
    await sleep(60);
  }
  return false;
}
/* Plant: Section A holds a figure-bearing bimodal MC and a plain
   MC, Section B one written question; render and hand back ids. */
const PLANT = `(function(){
  setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));
  startExam();
  function deal(pred){for(var i=0;i<BANK.length;i++){var e=BANK[i];if(!pred(e))continue;
    for(var k=0;k<30;k++){var q;try{q=e.gen();}catch(x){break;}if(q&&q.type==="mc"&&q.options){q._entry=e;return q;}}}return null;}
  var bm=deal(function(e){return !!bimodalClass(e);});
  var plain=deal(function(e){return !bimodalClass(e)&&e.id!==bm._entry.id;});
  bm.figure='<svg width="60" height="40" role="img" aria-label="planted figure"><rect x="2" y="2" width="56" height="36" fill="none" stroke="black"/></svg>';
  examState.ex.srItems=[{q:bm,marks:1},{q:plain,marks:1}];
  examState.ex.crItems=examState.ex.crItems.slice(0,1);
  renderExam();
  return {bm:bm._entry.id,plain:plain._entry.id,cr:examState.ex.crItems.length};
})()`;
function rowShape(li) {
  return Array.from(li.querySelectorAll(".tbtns")).map(b =>
    Array.from(b.querySelectorAll("button")).map(x => x.textContent.trim()).join(",")).join(" | ");
}
function order(li) {
  const q = li.querySelector(".tqprompt");
  return q ? Array.from(q.children).map(c => c.className) : [];
}
async function editorChecks(dom, label, isLocal) {
  const d = dom.window.document;
  const planted = ev(dom, PLANT);
  await sleep(150);
  ok(!!planted.bm && !!planted.plain, label + ": planted a bimodal and a plain question (" + planted.bm + ", " + planted.plain + ")");
  let lis = Array.from(d.querySelectorAll("#tExamPanel .tlist li"));
  ok(lis.length >= 2, label + ": panel renders the planted rows");
  const shapes = lis.map(rowShape);
  ok(new Set(shapes).size === 1, label + ": every toolbar is identical, saw " + JSON.stringify([...new Set(shapes)]));
  ok(shapes[0] === "New numbers,Another version,Replace (random),Pick from bank,Remove | Move up,Move down,Move to top,Move to bottom",
    label + ": the menu is the five items plus the Move row, nothing else");
  ok(!d.querySelector("#tExamPanel .tbtns [data-tflip]") && !d.querySelector(".tflipEmpty,.tflipSlot"),
    label + ": no flip, slot or placeholder in any toolbar");
  const bmLi = lis[0], plainLi = lis[1];
  ok(JSON.stringify(order(bmLi)) === JSON.stringify(["prompt", "fig", "tflipRow", "opts"]),
    label + ": Choices off sits after stem and figure, before the choices, saw " + JSON.stringify(order(bmLi)));
  ok(!plainLi.querySelector("[data-tflip]"), label + ": the plain question shows no toggle and no gap");
  const btn = bmLi.querySelector("[data-tflip]");
  ok(!!btn && btn.textContent === "Choices off" && btn.tagName === "BUTTON" && !btn.disabled,
    label + ": a real, live Choices off button in the body");
  /* Print, Word source: the paper never carries the control. */
  const paper = d.getElementById("printArea").innerHTML;
  const prev = d.getElementById("sheetPrev").innerHTML;
  ok(!/data-tflip|tflipRow|>Choices off<|>Choices on</.test(paper), label + ": printed paper carries no Choices button");
  ok(!/data-tflip|tflipRow|>Choices off<|>Choices on</.test(prev), label + ": the preview the Word download serializes carries none either");
  ok(/@media print\{\s*#app\{display:none !important;\}/.test(isLocal ? LOCAL : INDEX),
    label + ": print hides the whole app, teacher panel included");
  /* Flip off: same spot, written form. */
  const scrolledBefore = dom.window.__scrolled || 0;
  btn.click();
  await sleep(200);
  ok(ev(dom, "examState.ex.srItems.length") === 1 && ev(dom, "examState.ex.crItems[examState.ex.crItems.length-1].q._entry.id") === planted.bm,
    label + ": Choices off moves the question to Section B");
  lis = Array.from(d.querySelectorAll("#tExamPanel .tlist li"));
  const moved = lis[lis.length - 1];
  const onBtn = moved.querySelector("[data-tflip]");
  ok(!!onBtn && onBtn.textContent === "Choices on", label + ": the written form offers Choices on");
  const ord = order(moved);
  ok(ord[0] === "prompt" && ord.indexOf("tflipRow") > ord.indexOf("fig") - 1 && ord[ord.length - 1] === "tflipRow" && ord.indexOf("opts") < 0,
    label + ": Choices on sits in the same spot, after stem and figure, saw " + JSON.stringify(ord));
  ok(new Set(lis.map(rowShape)).size === 1, label + ": toolbars still identical after the flip");
  if (isLocal) ok((dom.window.__scrolled || 0) > scrolledBefore, label + ": the local flip still scrolls to the moved question");
  ok(!/data-tflip|tflipRow/.test(d.getElementById("printArea").innerHTML), label + ": paper still clean with choices off");
  /* Brightspace: a real one-variant package, no button inside. */
  const pkg = await ev(dom, `(async function(){
    var items=examState.ex.srItems.concat(examState.ex.crItems);
    var stub=function(){return Promise.resolve({bytes:new Uint8Array([137,80,78,71])});};
    var r=await buildBrightspacePackage(items,1,stub);
    var txt=(r.quizXml||"")+"\\n"+(r.manifestXml||"");
    return {pools:r.stats?r.stats.pools:(r.st?r.st.pools:null),clean:!/data-tflip|tflipRow|>Choices off<|>Choices on</.test(txt),len:txt.length};
  })()`);
  ok(pkg && pkg.clean && pkg.len > 200, label + ": Brightspace package carries no Choices button (" + JSON.stringify(pkg) + ")");
  /* Flip back. */
  onBtn.click();
  await sleep(200);
  ok(ev(dom, "examState.ex.srItems.some(function(it){return it.q._entry.id===" + JSON.stringify(planted.bm) + "&&it.q.type==='mc';})"),
    label + ": Choices on returns the multiple choice question to Section A");
  lis = Array.from(d.querySelectorAll("#tExamPanel .tlist li"));
  ok(lis.some(li => { const b = li.querySelector(".tqprompt .tflipRow [data-tflip]"); return b && b.textContent === "Choices off"; }),
    label + ": and the toggle is back in the body, before the choices");
  /* Theme and narrow: the toggle is an ordinary alt button in a
     plain block row, so dark rules and wrapping already cover it;
     assert the CSS facts rather than pretending jsdom lays out. */
  const html = isLocal ? LOCAL : INDEX;
  ok(/html\[data-a11y-theme="dark"\] button\.alt\{color:#5eead4/.test(html) && /\.tqprompt \.tflipRow\{margin:4px 0;\}/.test(html)
    && /\.tlist \.tbtns\{display:flex;flex-wrap:wrap;gap:4px/.test(html),
    label + ": dark alt-button colours, a plain body row, and wrapping toolbars cover dark and narrow widths");
  dom.window.document.documentElement.setAttribute("data-a11y-theme", "dark");
  ok(!!d.querySelector("#tExamPanel .tflipRow button.alt"), label + ": the toggle renders under the dark theme too");
}
(async () => {
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  let dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
  ok(await bankReady(dom), "local: bank loaded");
  await editorChecks(dom, "local", true);
  dom.window.close();

  dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "hosted: bank loaded");
  await editorChecks(dom, "hosted", false);
  dom.window.close();

  /* Folder door, folder access present (Chrome or Edge). */
  dom = await boot("local.html", LOCAL, "", { fsa: true });
  await sleep(300);
  let d = dom.window.document;
  ok(!!d.getElementById("localCard"), "folder/Chrome: the local card renders");
  let pick = d.getElementById("lfPick"), files = d.getElementById("lfPickFiles"), note = d.getElementById("lfBrowserNote");
  ok(!!pick && !pick.hidden && !pick.classList.contains("alt") && pick.textContent === "Choose bank folder",
    "folder/Chrome: one clear primary Choose bank folder button");
  ok(!!note && /Designed for Chrome, and Edge works the same way/.test(note.textContent)
    && /at your discretion/.test(note.textContent) && /every visit/.test(note.textContent)
    && /cannot write saves back/.test(note.textContent),
    "folder/Chrome: the note says designed for Chrome, Edge the same, discretion, and the fallback limits");
  ok(!!files && note.contains(files) && files.classList.contains("alt") && /font-size:\.85rem/.test(files.getAttribute("style") || ""),
    "folder/Chrome: the file picker is a quiet secondary button inside the note");
  ok(pick.closest("p") !== files.closest("p"), "folder/Chrome: the two doors no longer sit side by side as equals");
  dom.window.close();

  /* Folder door, no folder access (Firefox, Safari). */
  dom = await boot("local.html", LOCAL, "", {});
  await sleep(300);
  d = dom.window.document;
  pick = d.getElementById("lfPick"); files = d.getElementById("lfPickFiles"); note = d.getElementById("lfBrowserNote");
  ok(!!pick && pick.hidden, "folder/other: no dead primary button");
  ok(!!files && !files.hidden && !files.classList.contains("alt"),
    "folder/other: the file picker is presented clearly as the only door");
  ok(!!note && /designed for Chrome, and Edge works the same way, but this browser cannot open a folder directly/.test(note.textContent)
    && /at your discretion/.test(note.textContent) && /every visit/.test(note.textContent)
    && /cannot write saved sets or the manifest back/.test(note.textContent),
    "folder/other: the same honest note, naming what this browser cannot do");
  ok(!!d.getElementById("lfInput"), "folder/other: the fallback input stands behind the button");
  dom.window.close();

  console.log("check-choices-body: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
