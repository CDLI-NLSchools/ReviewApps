#!/usr/bin/env node
/* Local builder face overhaul check (Dec 9, 2026):
   node tests/check-local-builder.js   (NODE_PATH set to the 2204 node_modules)

   Jason's overhaul of the local builder face (local is for
   summative assessments; it is a teacher tool, not a student
   tool), all gated on window.__LOCAL_COURSE:
   1. The dual-form flip never stands down in local mode: a
      bimodal question in a single-unit (single-section)
      composition shows its Choices flip, the flip moves it,
      and the paper-wide Dual-form questions control works in
      the same scope. Hosted, the same composition stands down.
   2-5. The builder face: the Same problems for everyone card,
      the Practice online card and the Build a Practice Sheet
      card (with its Include set code and QR checkbox) are out
      of the local face; Build a Practice Test is retitled
      Build an Assessment with a Make an assessment button,
      and that one section composes a working assessment
      (sections and marks, the answer block option, the
      registry panel, the Brightspace button). Hosted, all
      four cards stand with their original headings.
   6. Advanced Tools is the default view on a plain local
      landing (no teacher parameter needed), the Advanced
      tools button hides, and teacher=0 is the way back: it
      lands with TEACHER off and the button showing again.
   Plus: a set saved earlier in sheet shape still opens from
   the local registry into its panel and prints.

   Part 1 of the Dec 10, 2026 teacher UI overhaul (parts F to
   I): the landing (nothing selected, face card out, builder
   open once, assessment naming), the preset and single-test
   removals on plain, math and mapped manifests, the counts
   builder (exact distinct counts in their sections, bank marks
   or 2, choices-off dual-form eligibility, an over-ask that
   repeats and substitutes nothing and notes it on screen
   only), the student-link, Docs and printed-code removals, the
   unconditional toolbar flip slot with scroll and flash after
   a local flip, the counts paper round-tripping the registry
   question for question, and the hosted controls all standing
   (the toolbar layout being the one shared change). */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SAMPLE_BANK = fs.readFileSync(ROOT + "/local-sample/bank-math-9.js", "utf8");
const SAMPLE_MANIFEST = fs.readFileSync(ROOT + "/local-sample/manifest.json", "utf8");

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

function makeStorage() {
  const m = {};
  return {
    getItem: (k) => (Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null),
    setItem: (k, v) => { m[k] = String(v); },
    removeItem: (k) => { delete m[k]; },
    clear: () => { Object.keys(m).forEach((k) => delete m[k]); }
  };
}

function boot(htmlFile, html, qs, opts) {
  opts = opts || {};
  return new Promise((resolve) => {
    const errors = [];
    const vc = new VirtualConsole();
    vc.on("jsdomError", (e) => errors.push(String((e.detail && e.detail.message) || e.message || e)));
    const dom = new JSDOM(html, {
      url: "file://" + ROOT + "/" + htmlFile + "?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) {
        w.HTMLElement.prototype.scrollIntoView = function () {};
        w.TextEncoder = TextEncoder;
        w.TextDecoder = TextDecoder;
        const store = makeStorage();
        Object.defineProperty(w, "sessionStorage", { value: store, configurable: true });
        Object.defineProperty(w, "localStorage", { value: makeStorage(), configurable: true });
        if (opts.stage) store.setItem("raLocalCourse", JSON.stringify(opts.stage));
        w.__fetchCalls = [];
        w.fetch = function (url, init) {
          w.__fetchCalls.push({ url: String(url), method: (init && init.method) || "GET" });
          return Promise.reject(new Error("fetch stubbed in harness"));
        };
        w.__clipWrites = [];
        try {
          Object.defineProperty(w.navigator, "clipboard", {
            value: { writeText: (t) => { w.__clipWrites.push(String(t)); return Promise.resolve(); } },
            configurable: true
          });
        } catch (e) {}
      }
    });
    setTimeout(() => resolve({ dom, errors }), 2500);
  });
}
const ev = (dom, code) => dom.window.eval(code);

function until(fn, ms) {
  return new Promise((res) => {
    const t0 = Date.now();
    const iv = setInterval(() => {
      let v = false;
      try { v = fn(); } catch (e) {}
      if (v || Date.now() - t0 > (ms || 5000)) { clearInterval(iv); res(!!v); }
    }, 60);
  });
}

function bankReady(dom) {
  return until(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"), 6000);
}

/* A builder card is on the face when it exists and is neither
   hidden nor display:none (the local face pass sets both). */
function faceShown(dom, id) {
  const el = dom.window.document.getElementById(id);
  return !!el && !el.hidden && el.style.display !== "none";
}

/* Compose a single-unit exam (Unit 3, which carries dual-form
   entries) until a dual-form multiple choice question lands in
   Section A; returns its Section A index or -1. */
function composeUnit3WithBimodal(dom) {
  return (async () => {
    await bankReady(dom);
    ev(dom, "setPreset([3])");
    for (let k = 0; k < 10; k++) {
      ev(dom, "startExam()");
      const i = ev(dom, "(function(){if(typeof examState==='undefined'||!examState)return -1;for(var i=0;i<examState.ex.srItems.length;i++){var it=examState.ex.srItems[i];if(it.q.type==='mc'&&bimodalClass(it.q._entry))return i;}return -1;})()");
      if (i >= 0) return i;
    }
    return -1;
  })();
}

(async () => {
  const stage = { course: null, bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  {
    const { dom } = await boot("local.html", LOCAL, "", {});
    const res = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({ "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK }) + ")");
    stage.course = res.courses[0].course;
    ok(stage.course && stage.course.id === "math-9-local", "setup: the loader derived the sample course config");
  }

  /* ---------- part A: the local landing and the one build section ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&nostart=1", { stage });
    const w = dom.window, d = w.document;
    await bankReady(dom);
    ok(ev(dom, "window.__LOCAL_COURSE === true"), "A: local course active");
    ok(ev(dom, "TEACHER") === true, "A: Advanced Tools is the default view on a plain local landing (TEACHER on, no teacher parameter)");
    ok(d.getElementById("teacherNote").hidden === false, "A: the teacher note shows, as it does for teacher=1");
    ok(d.getElementById("advToolsBtn").hidden === true, "A: the Advanced tools button hides, as it does for teacher=1");
    ok(!faceShown(dom, "seedGroup"), "A: the Same problems for everyone card is out of the local face");
    ok(!faceShown(dom, "onlineGroup"), "A: the Practice online card is out of the local face");
    ok(d.getElementById("localPracticeNote").closest(".group") === d.getElementById("onlineGroup"),
      "A: the turned-off note lives inside the Practice online card, so it leaves the face with the card");
    ok(!faceShown(dom, "sheetGroup"), "A: the Build a Practice Sheet card is out of the local face");
    const codeChk = d.getElementById("codeChk");
    ok(!!codeChk && d.getElementById("sheetGroup").contains(codeChk) && !faceShown(dom, "sheetGroup"),
      "A: the Include set code and QR checkbox survives only inside the removed sheet card, so no local builder surface offers it");
    ok(faceShown(dom, "examGroup"), "A: exactly one build section remains on the face");
    ok(["seedGroup", "onlineGroup", "sheetGroup"].filter((id) => faceShown(dom, id)).length === 0 &&
       faceShown(dom, "examGroup"), "A: of the four builder cards, only the assessment card is on the face");
    ok(d.querySelector("#examGroup h3").textContent === "Build an Assessment", "A: the section is titled Build an Assessment, saw: " + d.querySelector("#examGroup h3").textContent);
    ok(d.getElementById("goExam").textContent === "Make an assessment", "A: the button reads Make an assessment, saw: " + d.getElementById("goExam").textContent);
    ok(!!ev(dom, "(function(){var s=settings();return s&&s.units.length>=0;})()"), "A: settings() still reads cleanly with the cards out of the face");

    /* The one section composes a working assessment. */
    ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));})()");
    d.getElementById("goExam").click();
    ok(ev(dom, "!!examState"), "A: Make an assessment composes an exam from the local bank");
    const shape = ev(dom, "(function(){var ex=examState.ex;var cr=0;ex.crItems.forEach(function(it){cr+=it.marks;});return {sr:ex.srItems.length,crN:ex.crItems.length,total:ex.total,marks:ex.srItems.length+cr};})()");
    ok(shape.sr > 0 && shape.crN > 0, "A: the assessment has Section A and Section B items, saw " + JSON.stringify(shape));
    ok(shape.total === shape.marks, "A: the paper total is the Section A count plus the Section B marks, saw total " + shape.total + " vs " + shape.marks);
    ok(!!d.getElementById("tExamPanel"), "A: the exam teacher panel renders");
    ok(!!d.getElementById("tSepAnsChk"), "A: the answer block option is on the panel");
    ok(!!d.getElementById("tBsBtn"), "A: the Brightspace download is on the panel");
    ok(await until(() => !!d.getElementById("lregPanel")), "A: the local registry panel appears (the registry save surface)");
    const sa = d.getElementById("tSepAnsChk");
    if (sa && shape.sr > 0) {
      ok(sa.checked === true && ev(dom, "mcAnswerSheetOn(examState)") === true,
        "A: the letter-blank answer sheet is on by default (Dec 10, 2026)");
      ok(/Section A: Answer Sheet/.test(d.getElementById("session").textContent + d.getElementById("printArea").innerHTML),
        "A: the printed assessment carries the Section A answer block");
      sa.click();
      ok(ev(dom, "examState.sepAnsSheet") === false, "A: unticking turns the answer sheet off explicitly");
      d.getElementById("tSepAnsChk").click();
      ok(ev(dom, "examState.sepAnsSheet") === true, "A: and back on");
    }
  }

  /* ---------- part B: the flip in a single-section local composition ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&nostart=1", { stage });
    const w = dom.window, d = w.document;
    const i = await composeUnit3WithBimodal(dom);
    ok(i >= 0, "B: a single-unit local composition carries a dual-form question in Section A");
    ok(ev(dom, "examState.single") === true, "B: the composition is single-section (examState.single)");
    ok(ev(dom, "tFlipStandsDown()") === false, "B: the flip does not stand down in local mode");
    const btn = d.querySelector('[data-tflip="sr:' + i + '"]');
    ok(!!btn && /Choices off/.test(btn.textContent), "B: the dual-form question shows its Choices off button");
    const entryId = ev(dom, "examState.ex.srItems[" + i + "].q._entry.id");
    const srBefore = ev(dom, "examState.ex.srItems.length");
    if (btn) btn.click();
    const moved = ev(dom, "(function(){var ex=examState.ex;for(var k=0;k<ex.crItems.length;k++){if(ex.crItems[k].q._entry.id===" + JSON.stringify(entryId) + ")return {at:k,type:ex.crItems[k].q.type,stripped:!!ex.crItems[k].q.stripped};}return null;})()");
    ok(!!moved && moved.type !== "mc", "B: clicking Choices off moves the question to Section B in written form");
    ok(ev(dom, "examState.ex.srItems.length") === srBefore - 1, "B: Section A loses the flipped question");

    /* The paper-wide dual-form control in the same scope. */
    ok(!!d.getElementById("bmIn"), "B: the Dual-form questions control is present in local mode (not gated away)");
    const j = await composeUnit3WithBimodal(dom);
    ok(j >= 0, "B: a fresh single-unit composition again carries a dual-form question in Section A");
    const bm = d.getElementById("bmIn");
    bm.value = "off";
    bm.dispatchEvent(new w.Event("change"));
    ok(ev(dom, "(function(){var ex=examState.ex;for(var k=0;k<ex.srItems.length;k++){if(bimodalClass(ex.srItems[k].q._entry)&&ex.srItems[k].q.type==='mc')return false;}return true;})()") === true,
      "B: the Dual-form control set to off strips every dual-form question out of Section A, in single scope");
    bm.value = "on";
    bm.dispatchEvent(new w.Event("change"));
    ok(ev(dom, "(function(){var ex=examState.ex;for(var k=0;k<ex.srItems.length;k++){if(bimodalClass(ex.srItems[k].q._entry)&&ex.srItems[k].q.type==='mc')return true;}return false;})()") === true,
      "B: the Dual-form control set to on brings dual-form questions back to Section A");
  }

  /* ---------- part C: hosted controls ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9&nostart=1", {});
    const d = dom.window.document;
    await bankReady(dom);
    ok(ev(dom, "TEACHER") === false, "C: a plain hosted landing is not in Advanced Tools");
    ok(d.getElementById("advToolsBtn").hidden === false, "C: the Advanced tools button shows on a hosted landing");
    ok(faceShown(dom, "seedGroup") && d.querySelector("#seedGroup h3").textContent === "Same problems for everyone", "C: the hosted seed card stands with its heading");
    ok(faceShown(dom, "onlineGroup") && d.querySelector("#onlineGroup h3").textContent === "Practice online", "C: the hosted Practice online card stands with its heading");
    ok(faceShown(dom, "examGroup") && d.querySelector("#examGroup h3").textContent === "Build a Practice Test", "C: the hosted test card stands with its heading");
    ok(faceShown(dom, "sheetGroup") && d.querySelector("#sheetGroup h3").textContent === "Build a Practice Sheet", "C: the hosted sheet card stands with its heading");
    ok(d.getElementById("goExam").textContent === "Make a practice exam", "C: the hosted exam button keeps its label");
    ok(!!d.getElementById("codeChk") && faceShown(dom, "sheetGroup"), "C: the hosted sheet card keeps the Include set code and QR checkbox");
  }
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    const d = dom.window.document;
    const i = await composeUnit3WithBimodal(dom);
    ok(i >= 0, "C: a single-unit hosted composition carries a dual-form question in Section A");
    ok(ev(dom, "examState.single") === true, "C: the hosted composition is single-section");
    ok(ev(dom, "tFlipStandsDown()") === true, "C: hosted, the flip still stands down in single scope");
    ok(d.querySelector('[data-tflip="sr:' + i + '"]') === null, "C: hosted, the dual-form question shows no Choices button in single scope");
  }

  /* ---------- part D: a sheet-shaped registry set still opens and prints ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w = dom.window, d = w.document;
    await bankReady(dom);
    ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));startSheet();})()");
    ok(ev(dom, "!!sheetState"), "D: a sheet was composed from the local bank");
    ok(await until(() => !!d.getElementById("lregPanel")), "D: the registry panel appears with the sheet");
    ev(dom, "(function(){var files={};"
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);})()");
    ev(dom, "document.getElementById('lregDesc').value='Math 9 Unit 3 Sheet, December 2026'");
    ev(dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /[A-Z0-9]{6}/.test(d.getElementById("lregStatus").textContent)), "D: the sheet set saved to the local registry");
    const saved = JSON.parse(ev(dom, "window.__mockStore.files['local-registry.json']")).entries[0];
    ok(!!saved && /mode=sheet/.test(saved.payload), "D: the saved entry is a sheet payload, saw: " + (saved && saved.payload.slice(0, 80)));
    const regText = ev(dom, "window.__mockStore.files['local-registry.json']");
    const re = await boot("local.html", LOCAL, saved.payload + "&teacher=1&local=1&lreg=" + saved.code, { stage });
    /* Seed the reopened window with the same folder store the save
       wrote to, then drop the registry panel so it rebuilds and its
       open-by-code lookup runs against the seeded store. */
    ev(re.dom, "(function(){var files={};files['local-registry.json']=" + JSON.stringify(regText) + ";"
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);"
      + "var p=document.getElementById('lregPanel');if(p)p.remove();})()");
    if (!ev(re.dom, "typeof sheetState !== 'undefined' && !!sheetState")) {
      ev(re.dom, "tRebuildFromURL()");
      await new Promise((r) => setTimeout(r, 250));
    }
    ok(await until(() => ev(re.dom, "typeof sheetState !== 'undefined' && !!sheetState")), "D: opening the saved sheet by its registry code rebuilds it");
    /* The registry panel stamps the description onto the set state
       asynchronously once its store load resolves (applyRegTitle). */
    await until(() => ev(re.dom, "typeof sheetState !== 'undefined' && sheetState && sheetState.__lregTitle === 'Math 9 Unit 3 Sheet, December 2026'"));
    const rd = re.dom.window.document;
    ok(!!rd.getElementById("tSheetPanel"), "D: the sheet teacher panel renders for the reopened set");
    ok(!!rd.getElementById("tSheetSepAnsChk"), "D: the answer block option is on the reopened sheet panel");
    ok(/Math 9 Unit 3 Sheet, December 2026/.test(rd.getElementById("printArea").innerHTML + rd.getElementById("session").textContent),
      "D: the reopened sheet prints under its registry description title");
  }

  /* ---------- part E: teacher=0 is the way back ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=0&nostart=1", { stage });
    const d = dom.window.document;
    await bankReady(dom);
    ok(ev(dom, "TEACHER") === false, "E: teacher=0 lands with Advanced Tools off (the default does not reapply)");
    ok(d.getElementById("advToolsBtn").hidden === false, "E: the Advanced tools button shows again, so the way back in is there");
    ok(d.getElementById("teacherNote").hidden === true, "E: the teacher note is hidden again");
    ok(!faceShown(dom, "seedGroup") && !faceShown(dom, "onlineGroup") && !faceShown(dom, "sheetGroup") && faceShown(dom, "examGroup"),
      "E: the local face stays in its overhauled shape with Advanced Tools off");
    ok(d.querySelector("#examGroup h3").textContent === "Build an Assessment", "E: the assessment section keeps its title with Advanced Tools off");
  }

  /* ---------- part F: Dec 10 landing, counts builder, removals, toolbar ---------- */
  let countsSaved = null, countsShape = null, countsRegText = null;
  function setCounts(d, mc, num, wr) {
    d.getElementById("mcCountIn").value = mc;
    d.getElementById("ncNumIn").value = num;
    d.getElementById("ncWrIn").value = wr;
  }
  const shapeCode = "(function(){var ex=examState.ex;return {"
    + "sr:ex.srItems.map(function(it){return {id:it.q._entry.id,type:it.q.type,marks:it.marks};}),"
    + "cr:ex.crItems.map(function(it){return {id:it.q._entry.id,type:it.q.type,marks:it.marks};})};})()";
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&nostart=1", { stage });
    const w = dom.window, d = w.document;
    await bankReady(dom);
    ok(ev(dom, "state.units.length") === 0 && ev(dom, "state.inds.length") === 0
      && d.querySelectorAll(".unitChk:checked").length === 0,
      "F: nothing is selected by default on a plain local landing");
    ok(!faceShown(dom, "faceCard"), "F: the student face card is out of the local page");
    ok(d.getElementById("builderBox").open === true, "F: the builder is open on landing");
    ok(d.querySelector("#builderBox > summary").textContent === "Build an assessment",
      "F: the builder summary reads Build an assessment, saw: " + d.querySelector("#builderBox > summary").textContent);
    ok(d.querySelector("#builderBox h2").textContent === "1. What should this assessment cover?",
      "F: the scope heading asks what the assessment should cover");
    ok(/Local bank/.test(d.querySelector("#app > p.sub").textContent)
      && /folder on this computer/.test(d.querySelector("#app > p.sub").textContent),
      "F: the subtitle is the local one, saw: " + d.querySelector("#app > p.sub").textContent);
    ok(d.getElementById("poolInfo").textContent === "Choose at least one unit to see what this bank holds.",
      "F: the pool line with nothing selected, saw: " + d.getElementById("poolInfo").textContent);
    const note = d.getElementById("teacherNote").textContent;
    ok(/registry in your local folder/.test(note) && /not shared by link/.test(note) && !/link you copy/.test(note),
      "F: the teacher note is truthful in local mode, saw: " + note);
    ok(!!d.getElementById("advToolsOff"), "F: the Turn off advanced tools link is kept");
    const presetRow = d.getElementById("presetMid").closest(".presetrow");
    ok(presetRow.hidden && presetRow.style.display === "none", "F: the review preset row is out of the local face");
    ok(d.getElementById("mathTestRow").hidden && d.getElementById("testScopeRow").hidden,
      "F: both single-test rows are hidden on a math local course");
    ev(dom, "tTestSelSync();tMathTestSync();setPreset([3]);tTestSelSync();tMathTestSync();");
    ok(d.getElementById("mathTestRow").hidden && d.getElementById("testScopeRow").hidden,
      "F: the single-test rows do not sync back after a unit is chosen");
    ev(dom, "setPreset([])");
    const eg = d.getElementById("examGroup");
    ok(["mcCountIn", "ncNumIn", "ncWrIn", "wsMcIn", "wsCrIn"].every((id) => eg.contains(d.getElementById(id))),
      "F: the three counts and both working space selects live in the assessment section, ids intact");
    ok(!d.getElementById("sheetGroup").contains(d.getElementById("mcCountIn")),
      "F: the counts were moved, not copied, out of the sheet card");
    ok(d.getElementById("mcCountIn").value === "10" && d.getElementById("ncNumIn").value === "2"
      && d.getElementById("ncWrIn").value === "3", "F: the count defaults stay 10, 2 and 3");
    ok(/counts are numbers of questions, not marks/.test(d.getElementById("localCountsHint").textContent)
      && /2 marks when the bank gives none/.test(d.getElementById("localCountsHint").textContent),
      "F: the counts hint says questions not marks, and the 2-mark default");
    /* The builder opens once, not on every refresh. */
    d.getElementById("builderBox").open = false;
    ev(dom, "updatePoolInfo()");
    ok(d.getElementById("builderBox").open === false, "F: collapsing the builder is not fought by a pool refresh");
    d.getElementById("builderBox").open = true;
    /* Plain refusals. */
    d.getElementById("goExam").click();
    ok(/Choose at least one unit above/.test(d.getElementById("session").textContent) && ev(dom, "!examState"),
      "F: making an assessment with nothing selected refuses plainly");
    ev(dom, "setPreset([3])");
    setCounts(d, 0, 0, 0);
    d.getElementById("goExam").click();
    ok(/at least one question in total/.test(d.getElementById("session").textContent),
      "F: zero counts refuse plainly");

    /* Exact counts from a pool that can fill them. */
    ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));})()");
    const pools = ev(dom, "(function(){var s=settings();var p=poolFor(s.units,s.inds,false).filter(function(e){return !e.enrich&&!e.noCompose&&!isPK(e);});"
      + "return {mc:p.filter(function(e){return tLocalEligible(e,'mc',false);}).length,"
      + "num:p.filter(function(e){return tLocalEligible(e,'num',false);}).length,"
      + "text:p.filter(function(e){return tLocalEligible(e,'text',false);}).length};})()");
    ok(pools.mc >= 20 && pools.num >= 8 && pools.text >= 2, "F: the sample pools can fill 6/2/2 (written is the thin one with choices on, most written forms being dual-form), saw " + JSON.stringify(pools));
    setCounts(d, 6, 2, 2);
    d.getElementById("goExam").click();
    const sh = ev(dom, shapeCode);
    ok(sh.sr.length === 6 && sh.sr.every((it) => it.type === "mc" && it.marks === 1),
      "F: Section A holds exactly the 6 multiple choice asked for, 1 mark each, saw " + JSON.stringify(sh.sr));
    ok(sh.cr.length === 4 && sh.cr.filter((it) => it.type === "num").length === 2
      && sh.cr.filter((it) => it.type === "text").length === 2,
      "F: Section B holds exactly 2 numeric and 2 written, saw " + JSON.stringify(sh.cr));
    const ids = sh.sr.concat(sh.cr).map((it) => it.id);
    ok(new Set(ids).size === ids.length, "F: every dealt entry is distinct across the whole assessment");
    ok(ev(dom, "(function(){var ex=examState.ex;return ex.srItems.concat(ex.crItems).every(function(it){return !it.q._entry.enrich&&!isPK(it.q._entry)&&!it.q._entry.noCompose;});})()"),
      "F: enrichment, noCompose and unswitched prior knowledge stay out");
    ok(ev(dom, "(function(){var ex=examState.ex;return ex.crItems.every(function(it){var m=CR_MARKS[it.q._entry.id];return it.marks===(m===undefined?2:m);});})()"),
      "F: Section B marks are the bank's, or 2 where the bank gives none");
    ok(ev(dom, "tCrMarksFor('no-such-entry')") === 2, "F: the local marks guard defaults an unmarked entry to 2");
    ok(!!d.getElementById("tExamPanel") && d.getElementById("session").contains(d.getElementById("tExamPanel")),
      "F: the questions appear below the builder, in the session, with their editing panel");
    ok(/Your assessment is ready: 6 multiple choice questions and 4 Section B questions/.test(d.getElementById("session").textContent),
      "F: the session prose is assessment wording");
    const paper = d.getElementById("printArea").innerHTML;
    ok(/: Assessment/.test(paper) && !/Practice Test|Practice Exam/.test(paper), "F: the paper is titled an Assessment");
    ok(/Section A: 6 marks\. Section B: \d+ marks\. Total: \d+ marks\./.test(paper)
      && !/blueprint|tables of specifications as closely/.test(paper),
      "F: the paper footer is plain totals with no blueprint claim");
    ok(!/Table of Specifications/.test(paper) && /Table of Specifications/.test(d.getElementById("sheetPrev").innerHTML),
      "F: the table of specifications is off the student paper and with the key (Jason, Dec 10, 2026)");
    ok(!/runs short of the full blueprint/.test(d.getElementById("session").textContent),
      "F: no short-of-blueprint warning in local mode");
    ok(ev(dom, "tPrintCodeBlock('exam')") === "" && d.getElementById("codeChk").checked,
      "F: the printed set code block is empty on a local course even with the old checkbox checked");
    ok(["tShufSel", "tHintSel", "tExSel", "tRetrySel", "copyDocsBtn", "tCopyStudentBtn", "tCopyTeacherBtn"]
      .every((id) => !d.getElementById(id)),
      "F: no student-link selects, no Copy for Google Docs and no copy links on the local exam panel");
    ok(!/student links|set links/.test(d.getElementById("tExamPanel").textContent),
      "F: the local panel prose carries no student-link or set-link hint");
    ok(d.getElementById("editExamBtn").textContent === "Edit the assessment"
      && /Student assessment \(PDF\)/.test(d.getElementById("printPaperBtn").textContent) && !!d.getElementById("printBothBtn"),
      "F: the paper row labels say assessment");
    /* Toolbar DOM (Jason, Dec 10, 2026): the Choices toggle is
       in the question body, so every menu is identical. */
    const rows = Array.from(d.querySelectorAll("#tExamPanel .tlist li"));
    ok(rows.length === 10, "F: the panel lists all 10 questions, saw " + rows.length);
    ok(rows.every((li) => {
      const bars = Array.from(li.querySelectorAll(".tbtns"));
      return bars.length === 2 && bars[0].querySelectorAll("button").length === 5
        && bars[1].querySelectorAll("button").length === 4 && !li.querySelector(".tbtns [data-tflip]");
    }), "F: every question toolbar holds the same five menu items plus the Move row, flip or no flip");
    ok(d.querySelectorAll("#tExamPanel .tflipEmpty, #tExamPanel .tflipSlot").length === 0,
      "F: no flip placeholder or slot remains anywhere in the panel");
    ok(Array.from(d.querySelectorAll("#tExamPanel [data-tflip]")).every((b) => !!b.closest(".tqprompt .tflipRow")),
      "F: every Choices toggle sits in the question body");
    ok(/\.tlist \.tbtns\{display:flex;flex-wrap:wrap;gap:4px/.test(LOCAL) && /\.tqprompt \.tflipRow\{margin:4px 0;\}/.test(LOCAL),
      "F: the toolbar rows are flex with a gap and the body toggle has its own quiet row");
    ok(ev(dom, "(function(){var p=tCrPool();return p.length>0&&p.every(function(e){return tLocalNonMcCapable(e);})"
      + "&&p.some(function(e){return e.level<2||CR_MARKS[e.id]===undefined;});})()"),
      "F: the local Section B edit pool is widened past the blueprint CR pool, non-multiple-choice capable only");

    /* Save this counts paper to the registry for part G. */
    countsShape = sh;
    ok(await until(() => !!d.getElementById("lregPanel")), "F: the registry panel appears with the counts assessment");
    ev(dom, "(function(){var files={};"
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);})()");
    ev(dom, "document.getElementById('lregDesc').value='Math 9 Counts Assessment, December 2026'");
    ev(dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /[A-Z0-9]{6}/.test(d.getElementById("lregStatus").textContent)), "F: the counts assessment saved to the local registry");
    countsRegText = ev(dom, "window.__mockStore.files['local-registry.json']");
    countsSaved = JSON.parse(countsRegText).entries[0];
    ok(!!countsSaved && /mode=exam/.test(countsSaved.payload), "F: the saved entry is an exam-shape payload");

    /* Choices off: dual-form entries leave Section A and serve
       the numeric or written counts in their stripped form. */
    ok(ev(dom, "(function(){for(var i=0;i<BANK.length;i++){var e=BANK[i];if(!bimodalClass(e))continue;"
      + "var t=tLocalStrippedTypes(e);var k=Object.keys(t)[0];if(!k)continue;"
      + "return tLocalEligible(e,'mc',true)===false&&tLocalEligible(e,k,true)===true&&tLocalEligible(e,k,false)===true&&tLocalEligible(e,'mc',false)===true;}return false;})()"),
      "F: a dual-form entry can serve either section with choices on (never both), and its stripped type only with choices off (Jason, Dec 10, 2026)");
    d.getElementById("bmIn").value = "off";
    setCounts(d, 4, 3, 3);
    d.getElementById("goExam").click();
    const off = ev(dom, shapeCode);
    ok(off.sr.length === 4 && off.cr.filter((it) => it.type === "num").length === 3
      && off.cr.filter((it) => it.type === "text").length === 3,
      "F: choices off still deals the exact counts, saw " + JSON.stringify(off));
    ok(ev(dom, "examState.ex.srItems.every(function(it){return !bimodalClass(it.q._entry);})"),
      "F: choices off, no dual-form question deals into Section A");
    d.getElementById("bmIn").value = "on";

    /* Over-ask a thin pool: no repeats, no substitution, the
       note on screen and never on the paper. */
    const thin = ev(dom, "(function(){var best=null;Object.keys(UNITS).map(Number).forEach(function(u){(UNIT_IND[u]||[]).forEach(function(c){"
      + "var p=poolFor([u],[c],false).filter(function(e){return !e.enrich&&!e.noCompose&&!isPK(e);});"
      + "var n=p.filter(function(e){return tLocalEligible(e,'num',false);}).length;"
      + "if(n>=1&&n<=5&&(!best||n<best.n))best={u:u,c:c,n:n};});});return best;})()");
    ok(!!thin, "F: a thin indicator pool exists in the sample, saw " + JSON.stringify(thin));
    if (thin) {
      ev(dom, "setPreset([" + thin.u + "])");
      const cb = Array.from(d.querySelectorAll(".indChk")).find((x) => x.value === thin.c);
      ok(!!cb, "F: the thin indicator has its checkbox");
      if (cb) cb.checked = true;
      setCounts(d, 0, 60, 0);
      d.getElementById("goExam").click();
      const got = ev(dom, shapeCode);
      const rep2 = ev(dom, "examState.countsBuilt.num");
      ok(got.sr.length === 0 && got.cr.length === rep2.got && got.cr.length <= thin.n && got.cr.length >= 1
        && got.cr.every((it) => it.type === "num"),
        "F: an over-ask deals only the distinct numeric questions the pool holds, saw " + JSON.stringify({ thin, rep2, got }));
      ok(new Set(got.cr.map((it) => it.id)).size === got.cr.length, "F: the over-ask repeats nothing");
      const noteEl = d.getElementById("localAssessmentNote");
      ok(!!noteEl && /You asked for 60 numeric questions/.test(noteEl.textContent)
        && /Nothing was repeated and no other type was substituted/.test(noteEl.textContent),
        "F: the shortfall note names the ask, the deal and the no-repeat rule, saw: " + (noteEl && noteEl.textContent));
      ok(!/You asked for 60|Nothing was repeated/.test(d.getElementById("printArea").innerHTML),
        "F: the shortfall note is not on the student paper");
      ok(!/Section A: Selected Response/.test(d.getElementById("printArea").innerHTML),
        "F: a Section-B-only assessment carries no empty Section A");
    }

    /* A reopened-shape sheet panel carries none of the removals
       either. */
    ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));})()");
    setCounts(d, 4, 1, 1);
    ev(dom, "startSheet()");
    ok(!!d.getElementById("tSheetPanel"), "F: a local sheet still renders its panel");
    ok(["tShufSel", "tHintSel", "tExSel", "tRetrySel", "copyDocsBtn"].every((id) => !d.getElementById(id)),
      "F: no student-link selects and no Copy for Google Docs on the local sheet panel");
    ok(ev(dom, "tPrintCodeBlock('sheet')") === "", "F: no printed set code on a local sheet either");

    /* Flip: the moved question is scrolled to and flashed. */
    const fi = await composeUnit3WithBimodal(dom);
    ok(fi >= 0, "F: a local composition carries a dual-form question to flip");
    if (fi >= 0) {
      w.__flipScrolls = [];
      w.HTMLElement.prototype.scrollIntoView = function () { w.__flipScrolls.push(this.textContent.slice(0, 80)); };
      const fid = ev(dom, "examState.ex.srItems[" + fi + "].q._entry.id");
      const fbtn = d.querySelector('[data-tflip="sr:' + fi + '"]');
      ok(!!fbtn, "F: the dual-form question shows its real flip button in the slot");
      if (fbtn) fbtn.click();
      const flashed = d.querySelector("#session .tflash");
      ok(!!flashed && flashed.textContent.indexOf(fid) >= 0,
        "F: after the flip the moved question is flashed in its new section");
      ok(w.__flipScrolls.length > 0, "F: after the flip the page scrolls to the moved question");
    }
  }

  /* ---------- part G: the counts paper round-trips the registry ---------- */
  {
    ok(!!countsSaved, "G: a counts paper was saved in part F");
    if (countsSaved) {
      const re = await boot("local.html", LOCAL, countsSaved.payload + "&teacher=1&local=1&lreg=" + countsSaved.code, { stage });
      ev(re.dom, "(function(){var files={};files['local-registry.json']=" + JSON.stringify(countsRegText) + ";"
        + "window.__mockStore={kind:'folder',files:files,"
        + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
        + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
        + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);"
        + "var p=document.getElementById('lregPanel');if(p)p.remove();})()");
      if (!ev(re.dom, "typeof examState !== 'undefined' && !!examState")) {
        ev(re.dom, "tRebuildFromURL()");
        await new Promise((r) => setTimeout(r, 250));
      }
      ok(await until(() => ev(re.dom, "typeof examState !== 'undefined' && !!examState")), "G: the counts assessment reopens from its registry code");
      const again = ev(re.dom, shapeCode);
      ok(JSON.stringify(again) === JSON.stringify(countsShape),
        "G: the reopened assessment holds the same questions, order, types and marks, saw " + JSON.stringify(again) + " vs " + JSON.stringify(countsShape));
      const rd = re.dom.window.document;
      ok(!!rd.getElementById("tExamPanel"), "G: the reopened assessment carries its editing panel");
      ok(["tShufSel", "copyDocsBtn"].every((id) => !rd.getElementById(id)),
        "G: the reopened local panel still carries no student selects or Docs button");
      ok(!faceShown(re.dom, "faceCard"), "G: the face card stays out when a set arrives by code");
    }
  }

  /* ---------- part H: a mapped local manifest shows no single test ---------- */
  {
    const mapped = JSON.parse(JSON.stringify(stage));
    mapped.course = JSON.parse(JSON.stringify(stage.course));
    mapped.course.testMap = { "3": [{ test: 1, inds: ["3.4", "3.5"], label: "Powers" }] };
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&nostart=1", { stage: mapped });
    const d = dom.window.document;
    await bankReady(dom);
    ok(ev(dom, "!!(window.__COURSE&&window.__COURSE.testMap&&window.__COURSE.presets&&window.__COURSE.presets.mid)"),
      "H: the staged manifest really carries a test map and review presets");
    ev(dom, "setPreset([3]);tTestSelSync();tMathTestSync();updatePoolInfo();");
    ok(d.getElementById("testScopeRow").hidden && d.getElementById("mathTestRow").hidden,
      "H: a mapped local course still shows no A single test row");
    ok(d.getElementById("presetMid").closest(".presetrow").hidden,
      "H: and no review preset row, presets in the manifest or not");
    ok(ev(dom, "state.testSel") === null, "H: no single-test selection survives the local face");
  }

  /* ---------- part I: hosted controls all stand ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    const d = dom.window.document;
    await bankReady(dom);
    ok(faceShown(dom, "faceCard"), "I: the hosted face card stands");
    ok(d.querySelector("#builderBox > summary").textContent === "Build your own practice",
      "I: the hosted builder keeps its summary");
    ok(!d.getElementById("presetMid").closest(".presetrow").hidden, "I: the hosted preset row stands");
    ev(dom, "setPreset([3]);tMathTestSync();");
    ok(d.getElementById("mathTestRow").hidden === false, "I: the hosted math single-test row still shows");
    ok(d.getElementById("sheetGroup").contains(d.getElementById("mcCountIn")),
      "I: the hosted counts stay in the sheet card");
    ok(ev(dom, "tCrMarksFor('no-such-entry')") === undefined, "I: the marks guard is inert hosted");
    ev(dom, "startExam()");
    ok(!!d.getElementById("tExamPanel"), "I: the hosted exam panel renders");
    ok(["tShufSel", "tHintSel", "tExSel", "tRetrySel", "copyDocsBtn", "tCopyStudentBtn"]
      .every((id) => !!d.getElementById(id)),
      "I: the hosted student-link selects, Copy for Google Docs and copy links all stand");
    ok(d.getElementById("editExamBtn").textContent === "Edit the exam", "I: the hosted edit label is unchanged");
    const rows = Array.from(d.querySelectorAll("#tExamPanel .tlist li"));
    ok(rows.length > 0 && rows.every((li) => {
      const btns = Array.from(li.querySelector(".tbtns").querySelectorAll("button"));
      return btns.length === 5 && !li.querySelector(".tbtns [data-tflip]");
    }), "I: the body toggle lands hosted too: the same five menu items, in single scope where every flip stands down");
    ok(d.querySelectorAll("#tExamPanel [data-tflip]").length === 0,
      "I: hosted single scope still offers no flip control at all, no placeholder either");
  }

  console.log("check-local-builder: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
