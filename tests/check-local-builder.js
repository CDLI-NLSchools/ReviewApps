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
   the local registry into its panel and prints. */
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
      sa.click();
      ok(ev(dom, "examState.sepAnsSheet") === true, "A: the answer block option switches on");
      ok(/Section A: Answer Sheet/.test(d.getElementById("session").textContent + d.getElementById("printArea").innerHTML),
        "A: the printed assessment carries the Section A answer block");
      sa.click();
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

  console.log("check-local-builder: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
