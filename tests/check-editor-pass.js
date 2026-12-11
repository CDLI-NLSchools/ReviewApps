#!/usr/bin/env node
/* The editor pass, Parts 1 and 2 (Jason, Dec 11, 2026):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-editor-pass.js

   Part 1, the set code survives the teacher link. A sheet opened
   by code is taken through the real "Teacher: print or edit this
   set" link: the link carries the opened code, the unchanged set
   prints under that code with its QR code and its file name, and
   the mint form is never posted (the fetch stub counts). Removing
   a question mints exactly one new code across re-renders, and
   one on-screen line names both codes while the paper itself
   carries only the new one. The exam landing and a seeded set
   run the same cycle, a registry copy that says the code names a
   different set refuses it, and the local Assessment Builder
   still mints nothing and shows no code.

   Part 2, the free text lock. Opening the editor and closing it
   unchanged costs nothing (every control back to the state it
   was rendered with), typing pauses the panel while it is in
   progress, a real typed change locks the controls, the links
   and the Brightspace download, the typed words are in the print
   copy, and "Discard what I typed" re-renders from the set state
   with the curation intact. Typing a change and taking it back
   out reads as unchanged. The wording is checked per surface:
   Google Docs named hosted only, set codes never named locally,
   and the French chrome carries the same truths. */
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
        if (opts.payload) store.setItem("raCodePayload", JSON.stringify(opts.payload));
        w.__mints = [];
        w.fetch = function (url, o) {
          if (String(url).indexOf("1FAIpQLScAk1PB72xGr") >= 0) w.__mints.push(String((o && o.body) || ""));
          return Promise.reject(new Error("fetch stubbed"));
        };
        w.confirm = function () { return true; };
        w.print = function () {};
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
/* The jsdom dispatch race gate-pack-codes documents: the bank can
   land after the boot dispatch ran, so a page that landed nothing
   re-runs the boot's own dispatch, opened-code note included. A
   page that landed is left exactly as it booted. */
async function settle(dom) {
  await bankReady(dom);
  try {
    ev(dom, `(function(){
      var p = new URLSearchParams(window.__QPAYLOAD || location.search);
      if (!window.__COURSE) return;
      var landed = false;
      try { landed = ((typeof current !== 'undefined' && current && current.length > 0)
        || (typeof examState !== 'undefined' && examState && examState.ex && (examState.ex.srItems.length + examState.ex.crItems.length) > 0)
        || (typeof sheetState !== 'undefined' && sheetState && sheetState.items && sheetState.items.length > 0)); } catch (e) {}
      if (landed) return;
      applyURL();
      try { if (typeof unitCheckboxes === "function") unitCheckboxes(); if (typeof renderIndicators === "function") renderIndicators(); } catch (e) {}
      if (p.get('set')) { if (tRebuildFromURL()) { tNoteOpenedSet(tOpenedCodeHere()); tCodeTeacherBar(); } return; }
      if (!(p.get('unit') || p.get('preset') || p.get('indicator'))) return;
      var m = p.get('mode');
      if (m === 'sheet' || m === 'worksheet') startSheet();
      else if (m === 'exam') startExam();
      else { startOnline(); tCodeTeacherBar(); }
    })()`);
  } catch (e) { console.log("settle: " + e.message); }
  await sleep(200);
}
const mints = dom => dom.window.__mints.length;
const codeShown = dom => {
  const c = dom.window.document.querySelector("#sheetPrev .codebox .code");
  return c ? c.textContent.replace(/\s+/g, "") : "";
};

/* A teacher set's student address, as the registry would hold it. */
async function makeSet(kind) {
  const dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
  await bankReady(dom);
  if (kind === "sheet") ev(dom, "setPreset([1]); startSheet();");
  else ev(dom, "setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();");
  await sleep(200);
  const q = ev(dom, "tShareURL(false).split('?')[1]");
  dom.window.close();
  return q;
}

/* The landing half of Part 1, shared by sheet, exam and seeded. */
async function landingCycle(label, qs, code, changeJs, rerenderJs) {
  const dom = await boot("index.html", INDEX, qs, {});
  ok(await bankReady(dom), label + ": bank loaded");
  await settle(dom);
  const d = dom.window.document;
  ok(codeShown(dom) === code, label + ": the unchanged set prints under the opened code " + code + " (shown " + codeShown(dom) + ")");
  ok(mints(dom) === 0, label + ": no mint posted for the unchanged set (" + mints(dom) + ")");
  ok(!!d.querySelector("#sheetPrev .codebox .qr svg"), label + ": the QR code stands");
  ok(d.title.indexOf(code) >= 0, label + ": the file name carries the opened code (" + d.title + ")");
  ok(!d.getElementById("tCodeChangeNote"), label + ": no change note while nothing changed");
  ev(dom, rerenderJs); await sleep(120);
  ok(codeShown(dom) === code && mints(dom) === 0, label + ": a re-render keeps the code and still mints nothing");
  ev(dom, changeJs); await sleep(150);
  const now = codeShown(dom);
  ok(now && now !== code, label + ": a real change gets a new code (" + now + ")");
  ok(mints(dom) === 1, label + ": exactly one mint for the changed set (" + mints(dom) + ")");
  const note = d.getElementById("tCodeChangeNote");
  ok(!!note && note.textContent.indexOf(code.slice(0, 3) + " " + code.slice(3)) >= 0
    && note.textContent.indexOf(now.slice(0, 3) + " " + now.slice(3)) >= 0
    && /no longer exactly the set/.test(note.textContent),
    label + ": one plain line names both codes (" + (note && note.textContent) + ")");
  ok(note && !d.getElementById("sheetPrev").contains(note)
    && d.getElementById("sheetPrev").innerHTML.indexOf(code.slice(0, 3) + " " + code.slice(3)) < 0,
    label + ": the old code is not on the student paper");
  ok(d.title.indexOf(now) >= 0, label + ": the file name follows the new code");
  ev(dom, rerenderJs); await sleep(120);
  ok(codeShown(dom) === now && mints(dom) === 1, label + ": re-renders of the changed set mint nothing more");
  return dom;
}

(async () => {
  /* ---- Part 1: the sheet, through the real teacher link ---- */
  const sheetQ = await makeSet("sheet");
  const arrival = sheetQ + "&via=code";
  let dom = await boot("index.html", INDEX, arrival, { payload: { code: "ABCDEF", q: arrival } });
  ok(await bankReady(dom), "code arrival: bank loaded");
  await settle(dom);
  const link = dom.window.document.querySelector(".codeteach a");
  ok(!!link, "code arrival: the teacher bar stands on the practice view");
  const href = link ? link.getAttribute("href") : "";
  ok(/[?&]ocode=ABCDEF(&|$)/.test(href), "code arrival: the teacher link carries the opened code");
  ok(/[?&]teacher=1(&|$)/.test(href) && /[?&]mode=sheet(&|$)/.test(href) && href.indexOf("set=") >= 0,
    "code arrival: the link is the teacher sheet address it always was, plus the code");
  /* The same bar over an over-long address: the click keys the
     session payload with the opened code and mints no teacher
     code of its own. */
  ev(dom, `(function(){
      var real = tCodeTeacherURL;
      tCodeTeacherURL = function () { return real() + "&pad=" + new Array(8000).join("x"); };
      document.querySelector(".codeteach").remove();
      tCodeTeacherBar();
      tCodeTeacherURL = real;
    })()`);
  dom.window.document.querySelector(".codeteach a").click();
  ok(mints(dom) === 0, "code arrival: an over-long teacher link mints nothing on click");
  ok(ev(dom, "JSON.parse(sessionStorage.getItem('raCodePayload')).code") === "ABCDEF",
    "code arrival: the opened code keys the over-long payload");
  dom.window.close();

  dom = await landingCycle("sheet landing", href.split("?")[1], "ABCDEF",
    "tOpSheet('remove',0);", "renderSheet();");
  /* A fresh set made later on the same page is not the opened set
     changed: new salt, no note, its own mint. */
  ev(dom, "startSheet();"); await sleep(200);
  ok(!dom.window.document.getElementById("tCodeChangeNote"),
    "sheet landing: a fresh set on the same page carries no change note");
  /* A registry copy in hand outranks a crafted address. */
  ok(ev(dom, `(function(){ _openedPrint=null;
      _snapshotCodesCache={ABCDEF:"course=math-9&set="+encodeURIComponent("s:zzz:u1-x.1.1M")};
      var p=new URLSearchParams(location.search);
      return tOpenedPrintHere("sheet", p.get("set").split(":")[1])===null; })()`),
    "trust: a code the registry says names a different set is refused");
  dom.window.close();

  /* The over-long route: the teacher address rides session storage
     as the code payload, not the location bar, and the opened
     code inside it is still honoured with no mint. */
  dom = await boot("index.html", INDEX, "course=math-9&codeopen=QWERTY",
    { payload: { code: "QWERTY", q: sheetQ + "&teacher=1&ocode=ABCDEF" } });
  ok(await bankReady(dom), "payload landing: bank loaded");
  await settle(dom);
  ok(codeShown(dom) === "ABCDEF" && mints(dom) === 0,
    "payload landing: the opened code survives the short-address route, nothing minted");
  dom.window.close();

  /* ---- Part 1: the exam landing ---- */
  const examQ = await makeSet("exam");
  dom = await landingCycle("exam landing",
    examQ + "&teacher=1&ocode=GHJKMN", "GHJKMN",
    "tOpExam('sr','remove',0);", "renderExam();");
  dom.window.close();

  /* ---- Part 1: a seeded set, through its teacher link ---- */
  const seedArrival = "course=math-9&unit=1&count=8&seed=otter-7&tmode=sheet&via=code";
  dom = await boot("index.html", INDEX, seedArrival, { payload: { code: "SEEDAB", q: seedArrival } });
  ok(await bankReady(dom), "seeded arrival: bank loaded");
  await settle(dom);
  const slink = dom.window.document.querySelector(".codeteach a");
  ok(!!slink && /[?&]ocode=SEEDAB(&|$)/.test(slink.getAttribute("href")),
    "seeded arrival: the teacher link carries the seed code (" + (slink && slink.getAttribute("href")) + ")");
  const shref = slink ? slink.getAttribute("href") : "";
  dom.window.close();
  if (shref) {
    dom = await landingCycle("seeded landing", shref.split("?")[1], "SEEDAB",
      "tOpSheet('remove',0);", "renderSheet();");
    dom.window.close();
  }

  /* ---- Part 2: the hosted sheet, the whole cycle ---- */
  dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "hosted sheet: bank loaded");
  ev(dom, "setPreset([1]); startSheet();"); await sleep(200);
  ev(dom, "tOpSheet('remove',0);"); await sleep(120);   /* curation to protect */
  let d = dom.window.document;
  const curated = ev(dom, "sheetState.items.map(function(q){return q._entry.id;}).join(',')");
  const hint = d.getElementById("editHint").textContent;
  ok(/Type your edits only after you have made every other change/.test(hint)
    && /print or PDF, the Word file, and Copy for Google Docs/.test(hint)
    && /never go into set codes, links/.test(hint),
    "hosted sheet: the hint says type last, documents only, codes and links never");
  ok(/opening Edit the sheet pauses nothing/.test(d.getElementById("tSheetPanel").textContent),
    "hosted sheet: the panel intro says the same");
  const states = () => Array.from(d.querySelectorAll("#tSheetPanel button")).map(b => b.disabled ? "1" : "0").join("");
  const before = states();
  ok(before.indexOf("0") >= 0, "hosted sheet: controls live before the editor");
  d.getElementById("editBtn").click();
  ok(Array.from(d.querySelectorAll("#tSheetPanel button")).every(b => b.disabled),
    "hosted sheet: the panel pauses while typing is in progress");
  ok(/paused while you type/.test(d.getElementById("tPanelNote").textContent),
    "hosted sheet: the typing note says why");
  ok(ev(dom, "T.textEdited") === false, "hosted sheet: entering the editor flags nothing");
  d.getElementById("editBtn").click();   /* Done, nothing touched */
  ok(states() === before, "hosted sheet: Done unchanged restores every control exactly");
  ok(d.getElementById("tPanelNote").hidden && !d.getElementById("editDoneWarn"),
    "hosted sheet: no note, no warning, nothing cost");
  d.getElementById("editBtn").click();
  const prev = d.getElementById("sheetPrev");
  prev.querySelector("h1").textContent += " TYPEDWORD";
  prev.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  ok(ev(dom, "T.textEdited") === true, "hosted sheet: the flag follows the typing live");
  d.getElementById("editBtn").click();
  ok(Array.from(d.querySelectorAll("#tSheetPanel button")).filter(b => b.id !== "tDiscardTypedBtn").every(b => b.disabled),
    "hosted sheet: a typed change locks the controls and the links");
  const disc = d.getElementById("tDiscardTypedBtn");
  ok(!!disc && !disc.disabled && /Discard what I typed and unlock the question controls/.test(disc.textContent),
    "hosted sheet: the paused note carries the exit, live");
  ok(/the question controls and the set links are paused/.test(d.getElementById("tPanelNote").textContent)
    && /Copy for Google Docs use this copy exactly as shown/.test(d.getElementById("tPanelNote").textContent),
    "hosted sheet: the paused note is accurate for this panel");
  d.getElementById("printBtn").click();
  ok(d.getElementById("printArea").innerHTML.indexOf("TYPEDWORD") >= 0,
    "hosted sheet: the typed words are in the print copy");
  disc.click(); await sleep(150);
  d = dom.window.document;
  ok(ev(dom, "T.textEdited") === false && d.getElementById("sheetPrev").innerHTML.indexOf("TYPEDWORD") < 0,
    "hosted sheet: discard takes the typing away");
  ok(ev(dom, "sheetState.items.map(function(q){return q._entry.id;}).join(',')") === curated,
    "hosted sheet: the curation survives the discard");
  ok(Array.from(d.querySelectorAll("#tSheetPanel button")).some(b => !b.disabled)
    && d.getElementById("tPanelNote").hidden,
    "hosted sheet: the controls are unlocked again");
  /* Typed, then taken back out: unchanged. */
  d.getElementById("editBtn").click();
  const p2 = d.getElementById("sheetPrev");
  p2.querySelector("h1").textContent += " AGAIN";
  p2.innerHTML = p2._cleanHtml;
  d.getElementById("editBtn").click();
  ok(ev(dom, "T.textEdited") === false && d.getElementById("tPanelNote").hidden,
    "hosted sheet: a change typed back out reads as unchanged");
  dom.window.close();

  /* ---- Part 2: the hosted exam locks Brightspace too ---- */
  dom = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "hosted exam: bank loaded");
  ev(dom, "setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();");
  await sleep(250);
  d = dom.window.document;
  d.getElementById("editExamBtn").click(); d.getElementById("editExamBtn").click();
  ok(!d.getElementById("tBsBtn").disabled, "hosted exam: opening and closing unchanged leaves Brightspace live");
  d.getElementById("editExamBtn").click();
  d.getElementById("sheetPrev").querySelector("h1,h2").textContent += " TYPEDWORD";
  d.getElementById("editExamBtn").click();
  ok(d.getElementById("tBsBtn").disabled && d.getElementById("tCopyStudentBtn").disabled,
    "hosted exam: a typed change pauses Brightspace and the links with the controls");
  ok(/the question controls, the set links and the Brightspace download are paused/.test(d.getElementById("tPanelNote").textContent),
    "hosted exam: the note names all three");
  ok(d.getElementById("sheetPrev").innerHTML.indexOf("TYPEDWORD") >= 0
    && !!d.getElementById("editDoneWarn"),
    "hosted exam: the typing stands in the preview and the Dec 10 reminder still speaks");
  d.getElementById("tDiscardTypedBtn").click(); await sleep(150);
  ok(!dom.window.document.getElementById("tBsBtn").disabled,
    "hosted exam: the discard unlocks Brightspace again");
  dom.window.close();

  /* ---- Local: no codes at all, accurate words, stricter pause ---- */
  const man = JSON.parse(SAMPLE_MANIFEST);
  const stage = { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  dom = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
  ok(await bankReady(dom), "local: bank loaded");
  ev(dom, "setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();");
  await sleep(250);
  d = dom.window.document;
  ok(!d.querySelector(".codebox") && mints(dom) === 0,
    "local: no set code on the paper and no mint, exactly as before");
  const lhint = d.getElementById("editHint").textContent;
  ok(/print or PDF, and the Word file/.test(lhint) && lhint.indexOf("Google Docs") < 0
    && lhint.indexOf("set codes") < 0 && /saved, reopened or resumed assessment/.test(lhint),
    "local: the hint names only the documents and doors that exist here");
  d.getElementById("editExamBtn").click();
  d.getElementById("sheetPrev").querySelector("h1,h2").textContent += " TYPEDWORD";
  d.getElementById("editExamBtn").click();
  ok(Array.from(d.querySelectorAll("#tExamPanel select, #tExamPanel input")).every(b => b.disabled),
    "local: the selects and the answer sheet checkbox pause with the buttons");
  ok(/the question controls and the Brightspace download are paused/.test(d.getElementById("tPanelNote").textContent),
    "local: the paused note names no links");
  d.getElementById("tDiscardTypedBtn").click(); await sleep(150);
  ok(ev(dom, "T.textEdited") === false
    && Array.from(dom.window.document.querySelectorAll("#tExamPanel button")).some(b => !b.disabled),
    "local: the discard unlocks the assessment");
  dom.window.close();

  /* ---- French chrome ---- */
  dom = await boot("index.html", INDEX, "course=math-9-fr&teacher=1&nostart=1", {});
  ok(await bankReady(dom), "French: bank loaded");
  ev(dom, "setPreset([1]); startSheet();"); await sleep(200);
  d = dom.window.document;
  ok(/Tapez vos modifications seulement après avoir fait tous les autres changements/.test(d.getElementById("editHint").textContent)
    && /Copier pour Google Docs/.test(d.getElementById("editHint").textContent),
    "French: the hint carries the same truths");
  d.getElementById("editBtn").click();
  ok(/en pause pendant que vous tapez/.test(d.getElementById("tPanelNote").textContent),
    "French: the typing note");
  d.getElementById("sheetPrev").querySelector("h1").textContent += " MOT";
  d.getElementById("editBtn").click();
  ok(/Abandonner ce que j'ai tapé et déverrouiller les contrôles des questions/.test(d.getElementById("tDiscardTypedBtn").textContent),
    "French: the exit is named in French");
  ok(ev(dom, `(function(){ _printCode.changedFrom="ABCDEF";
      var h=tCodeChangeNoteHtml(); _printCode.changedFrom="";
      return /nouveau code/.test(h) && /ABC DEF/.test(h) && /ensemble d'origine/.test(h); })()`),
    "French: the code change line names both codes");
  dom.window.close();

  console.log("check-editor-pass: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
