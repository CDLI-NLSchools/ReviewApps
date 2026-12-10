#!/usr/bin/env node
/* The typed-edits reminder at Done editing (Jason, Dec 10, 2026:
   "If there are any on-screen edits, another warning when they're
   done editing might be ok"):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-edit-done-warning.js

   Every surface that has the editor: the local assessment and the
   hosted exam (one shared editor), and the sheet, in English and
   in French. The truths under test: opening and closing the editor
   without touching anything says nothing (the standing textEdited
   flag cannot tell that apart, so detection is a snapshot);
   typing, and dragging an answer box to a new height, each earn
   one plain dismissible note at Done; a later session that changes
   nothing does not nag again; the words match the surface (bank
   files and saving locally, links and codes hosted). */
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
        w.HTMLElement.prototype.scrollIntoView = function () {};
        const store = makeStorage(), loc = makeStorage();
        if (opts.lang) loc.setItem("app-lang-v1", opts.lang);
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: loc, configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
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

/* One editor, the whole cycle. btnId is editExamBtn or editBtn. */
async function editorCycle(dom, label, btnId, want) {
  const d = dom.window.document;
  const btn = d.getElementById(btnId), prev = d.getElementById("sheetPrev");
  ok(!!btn && !!prev, label + ": the editor and the preview stand");
  if (!btn || !prev) return;
  btn.click(); btn.click();   /* open, touch nothing, Done */
  ok(!d.getElementById("editDoneWarn"), label + ": Done with no edits says nothing");
  btn.click();
  const h = prev.querySelector("h1,h2,p");
  h.textContent = h.textContent + " (typed by the teacher)";
  btn.click();
  let w = d.getElementById("editDoneWarn");
  ok(!!w, label + ": Done after typing shows the reminder");
  ok(w && want.test(w.textContent), label + ": the reminder says this copy only, in this surface's words (" + (w && w.textContent.slice(0, 90)) + ")");
  const dismiss = w && w.querySelector("button");
  ok(!!dismiss, label + ": the reminder is dismissible");
  if (dismiss) dismiss.click();
  ok(!d.getElementById("editDoneWarn"), label + ": dismissed");
  btn.click(); btn.click();   /* a later session, nothing new */
  ok(!d.getElementById("editDoneWarn"), label + ": a later session that changes nothing does not nag again");
  const box = prev.querySelector(".wsbox");
  if (box) {
    btn.click();
    box.style.height = ((parseInt(box.style.height, 10) || 80) + 40) + "px";   /* what the drag handle stamps */
    btn.click();
    ok(!!d.getElementById("editDoneWarn"), label + ": resizing an answer box counts as an on-screen edit");
  } else console.log("note: " + label + " dealt no answer box, resize checked on the other surfaces");
  ok(d.querySelectorAll("#editDoneWarn").length <= 1, label + ": never stacked");
}

(async () => {
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  const EXAM = `setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();`;
  const SHEET = `T={view:"sheet",salt:"w",scope:{units:[1],inds:[]},edited:false,textEdited:false,picker:null};
    sheetState={items:BANK.slice(0,3).map(function(e){var q=e.gen();q._entry=e;return q;}),
    s:{units:[1],inds:[],wantKey:true,wsMc:0,wsCr:1},thin:false}; renderSheet();`;

  let dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
  ok(await bankReady(dom), "local: bank loaded");
  ev(dom, EXAM); await sleep(200);
  await editorCycle(dom, "local assessment", "editExamBtn",
    /in this copy only: they do not change the bank files, and saving or reopening brings back the questions as the bank dealt them\. Print or download this copy before saving or leaving this page\./);
  ev(dom, SHEET); await sleep(150);
  await editorCycle(dom, "local sheet", "editBtn", /they do not change the bank files/);
  dom.window.close();

  dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "hosted: bank loaded");
  ev(dom, EXAM); await sleep(200);
  await editorCycle(dom, "hosted exam", "editExamBtn",
    /in this copy only: they do not change the question bank, and no set link, code, reopening or resume carries them\. Print, copy or download this copy before leaving this page\./);
  ev(dom, SHEET); await sleep(150);
  await editorCycle(dom, "hosted sheet", "editBtn", /no set link, code, reopening or resume carries them/);
  dom.window.close();

  /* French chrome: a French teacher on the local Builder, and a
     hosted French course. */
  dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage, lang: "fr" });
  ok(await bankReady(dom), "local French: bank loaded");
  ev(dom, EXAM); await sleep(200);
  await editorCycle(dom, "local assessment, French teacher", "editExamBtn",
    /dans cette copie seulement : ils ne changent pas les fichiers de banque.*Imprimez ou téléchargez cette copie avant d'enregistrer ou de quitter cette page\./);
  dom.window.close();

  dom = await boot("index.html", INDEX, "course=math-9-fr&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "hosted French: bank loaded");
  ev(dom, EXAM); await sleep(200);
  await editorCycle(dom, "hosted exam, French course", "editExamBtn",
    /dans cette copie seulement : ils ne changent pas la banque de questions.*Imprimez, copiez ou téléchargez cette copie avant de quitter cette page\./);
  dom.window.close();

  console.log("check-edit-done-warning: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
