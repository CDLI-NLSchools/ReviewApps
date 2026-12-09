#!/usr/bin/env node
/* Local Advanced Tools round check (Dec 9, 2026):
   node tests/check-local-advtools.js   (NODE_PATH set to the 2204 node_modules)

   Two changes from Jason's live use of the local build:
   1. The Copy link for students and Copy teacher link buttons
      are gone from the teacher bars when a local course is
      active (the online set bar, the exam panel and the sheet
      panel), while the hosted build keeps them.
   2. The local working set has a Brightspace download: the exam
      panel already carried one; the sheet panel gains it in
      local mode, wired to the same exportBrightspace /
      buildBrightspacePackage machinery, and a set stamped with
      its local registry description exports under that
      description as the package title.

   Parts:
   A. Local sheet view: panel renders, no copy link buttons
      anywhere, the Brightspace button is present, and the
      local registry panel still appears.
   B. Local exam view: panel renders, no copy link buttons,
      the existing Brightspace button is present.
   C. Hosted control: both panels keep their copy link buttons,
      the sheet panel has no Brightspace button, and bsQuizTitle
      ignores a registry stamp on the hosted page.
   D. The package itself: built from a local sheet set holding
      a figure-bearing question, with a stub rasterizer standing
      in for the browser canvas. The zip carries imsmanifest.xml,
      the quiz file and the figure PNGs; figure names follow the
      dated-and-tagged rule; the manifest lists every file the
      zip carries and every figure the quiz references; both XML
      files parse. Unstamped, the quiz title is the generated
      one; stamped with a registry description, the description
      becomes the title.
   E. The stamp through the real save path: a registry save
      with a mock folder store stamps the description on the
      exam state, and a package built from that set carries it. */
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

/* Wait for the bank, set the full preset, then start the given
   composer, the same steps check-local-pilot's settle takes. */
function compose(dom, mode) {
  return new Promise((res) => {
    let waited = 0;
    const iv = setInterval(() => {
      waited += 50;
      let ready = false;
      try { ready = ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"); } catch (e) {}
      if (ready || waited >= 5000) {
        clearInterval(iv);
        try {
          ev(dom, "(function(){"
            + "var p=new URLSearchParams(location.search);"
            + "if(!window.__COURSE)return;"
            + "if(p.get('preset')==='mid')setPreset(window.__COURSE.presets.mid.units.slice(),true);"
            + "else setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));"
            + (mode === "exam" ? "startExam();" : "startSheet();")
            + "})()");
        } catch (e) { console.log("compose error: " + e.message); }
        setTimeout(() => res(), 200);
      }
    }, 50);
  });
}

/* Parse a stored (uncompressed) zip produced by zipStore into a
   name to bytes map, reading local file headers only. */
function unzipStored(bytes) {
  const out = {};
  let off = 0;
  const u16 = (o) => bytes[o] | (bytes[o + 1] << 8);
  const u32 = (o) => (bytes[o] | (bytes[o + 1] << 8) | (bytes[o + 2] << 16) | (bytes[o + 3] << 24)) >>> 0;
  while (off + 30 <= bytes.length && bytes[off] === 0x50 && bytes[off + 1] === 0x4b && bytes[off + 2] === 3 && bytes[off + 3] === 4) {
    const size = u32(off + 18), nl = u16(off + 26), xl = u16(off + 28);
    const name = new TextDecoder().decode(bytes.slice(off + 30, off + 30 + nl));
    const dataStart = off + 30 + nl + xl;
    out[name] = bytes.slice(dataStart, dataStart + size);
    off = dataStart + size;
  }
  return out;
}

(async () => {
  const man = JSON.parse(SAMPLE_MANIFEST);
  const localCfg = man.courses[0];
  const stage = { course: null, bankText: SAMPLE_BANK, folderName: "SampleFolder" };
  /* The loader-derived course config is what localboot stages;
     part 1 of check-local-pilot proves the derivation. Here the
     manifest course plus the loader defaults is enough: fetch
     the derived config through the loader itself. */
  {
    const { dom } = await boot("local.html", LOCAL, "", {});
    const res = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({ "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK }) + ")");
    stage.course = res.courses[0].course;
    ok(stage.course && stage.course.id === "math-9-local", "setup: the loader derived the sample course config");
  }

  /* ---------- part A: local sheet view ---------- */
  let sheetDom;
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    sheetDom = dom;
    const w = dom.window;
    await compose(dom, "sheet");
    ok(ev(dom, "!!sheetState") === true, "A: a sheet was composed from the local bank");
    ok(!!w.document.getElementById("tSheetPanel"), "A: the sheet teacher panel renders");
    ok(w.document.getElementById("tCopyStudentBtn") === null, "A: no Copy link for students button in local mode");
    ok(w.document.getElementById("tCopyTeacherBtn") === null, "A: no Copy teacher link button in local mode");
    ok(!/Copy link for students|Copy teacher link/.test(w.document.getElementById("session").textContent), "A: neither copy link label appears anywhere on the page");
    const sb = w.document.getElementById("tSheetBsBtn");
    ok(!!sb && sb.textContent === "Download for Brightspace", "A: the sheet panel carries the Brightspace download in local mode");
    ok(await until(() => !!w.document.getElementById("lregPanel")), "A: the local registry panel still appears beside the sheet");
  }

  /* ---------- part B: local exam view ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w = dom.window;
    await compose(dom, "exam");
    ok(ev(dom, "!!examState") === true, "B: an exam was composed from the local bank");
    ok(!!w.document.getElementById("tExamPanel"), "B: the exam teacher panel renders");
    ok(w.document.getElementById("tCopyStudentBtn") === null, "B: no Copy link for students button in local mode");
    ok(w.document.getElementById("tCopyTeacherBtn") === null, "B: no Copy teacher link button in local mode");
    ok(!!w.document.getElementById("tBsBtn"), "B: the exam panel keeps its Brightspace download");
  }

  /* ---------- part C: hosted control ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    const w = dom.window;
    await compose(dom, "exam");
    ok(!!w.document.getElementById("tCopyStudentBtn") && !!w.document.getElementById("tCopyTeacherBtn"), "C: the hosted exam panel keeps both copy link buttons");
    ok(!!w.document.getElementById("tBsBtn"), "C: the hosted exam panel keeps its Brightspace button");
    await compose(dom, "sheet");
    ok(!!w.document.getElementById("tSheetPanel"), "C: the hosted sheet panel renders");
    ok(!!w.document.getElementById("tCopyStudentBtn") && !!w.document.getElementById("tCopyTeacherBtn"), "C: the hosted sheet panel keeps both copy link buttons");
    ok(w.document.getElementById("tSheetBsBtn") === null, "C: the hosted sheet panel has no Brightspace button (the new one is local only)");
    ev(dom, "(function(){if(typeof sheetState!=='undefined'&&sheetState)sheetState.__lregTitle='Should Not Appear';})()");
    ok(!/Should Not Appear/.test(ev(dom, "bsQuizTitle()")), "C: bsQuizTitle ignores a registry stamp on the hosted page");
  }

  /* ---------- part D: the package from a local sheet set ---------- */
  {
    const dom = sheetDom;
    const w = dom.window;
    const picked = ev(dom, "(function(){"
      + "var fig=null,plain=null;"
      + "for(var i=0;i<BANK.length&&(!fig||!plain);i++){var e=BANK[i];"
      + "for(var k=0;k<4;k++){var q=null;try{q=e.gen();}catch(err){}"
      + "if(!q)continue;q._entry=e;"
      + "if(q.figure&&!fig)fig=q;"
      + "if(!q.figure&&q.type==='mc'&&!plain)plain=q;"
      + "if(fig&&plain)break;}}"
      + "window.__figQ=fig;window.__plainQ=plain;"
      + "return {fig:fig?fig._entry.id:null,plain:plain?plain._entry.id:null};})()");
    ok(!!picked.fig, "D: a figure-bearing question was dealt from the local bank, entry " + picked.fig);
    ok(!!picked.plain, "D: a plain multiple choice question was dealt, entry " + picked.plain);
    const build = (stampDesc) => ev(dom, "(function(){"
      + "if(" + (stampDesc ? "true" : "false") + ")sheetState.__lregTitle=" + JSON.stringify("Math 2200 Unit 3 Assignment, December 2026") + ";"
      + "else delete sheetState.__lregTitle;"
      + "BS_DL_STAMP=exportStampTitle(new Date());"
      + "var stub=function(svg){return Promise.resolve({bytes:new Uint8Array([137,80,78,71,13,10,26,10])});};"
      + "return buildBrightspacePackage([window.__figQ,window.__plainQ],3,stub);"
      + "})()");
    const res1 = await build(false);
    ok(res1.stats.pools === 2, "D: the package holds one pool per question, saw " + res1.stats.pools);
    ok(res1.stats.figures >= 1, "D: at least one figure was rasterized into a file, saw " + res1.stats.figures);
    const figNames = Array.from(new Set(res1.quizXml.match(/[A-Za-z0-9]+Fig_[0-9]{8}-[0-9]{4}-[0-9a-f]{4}_[0-9]+_[0-9]+\.png/g) || []));
    ok(figNames.length >= 1, "D: the quiz references figure files, saw " + JSON.stringify(figNames));
    ok(figNames.every((n) => /^M9LOCFig_[0-9]{8}-[0-9]{4}-[0-9a-f]{4}_[0-9]+_[0-9]+\.png$/.test(n)), "D: figure names carry the course prefix, the date and time, and the random tag");
    const files = unzipStored(res1.bytes);
    const names = Object.keys(files);
    ok(names.indexOf("imsmanifest.xml") >= 0, "D: the zip carries imsmanifest.xml");
    const quizFile = ev(dom, "BS_QUIZ_FILE");
    ok(names.indexOf(quizFile) >= 0, "D: the zip carries the quiz file " + quizFile);
    ok(figNames.every((n) => names.indexOf(n) >= 0), "D: every referenced figure is in the zip");
    ok(figNames.every((n) => files[n] && files[n].length === 8 && files[n][0] === 137), "D: the figure entries carry the rasterized PNG bytes");
    const manHrefs = Array.from(res1.manifestXml.matchAll(/<file href="([^"]+)"/g)).map((m) => m[1]);
    ok(manHrefs.every((n) => names.indexOf(n) >= 0), "D: every file the manifest lists is in the zip, saw " + JSON.stringify(manHrefs));
    ok(figNames.every((n) => manHrefs.indexOf(n) >= 0), "D: every figure is listed in the manifest");
    const parse = (xml) => {
      const d = new w.DOMParser().parseFromString(xml, "text/xml");
      return !d.querySelector("parsererror");
    };
    ok(parse(res1.quizXml), "D: the quiz XML parses cleanly");
    ok(parse(res1.manifestXml), "D: the manifest XML parses cleanly");
    ok(/title="Math 9 Local Review: Practice Set \(/.test(res1.quizXml), "D: unstamped, the package title is the generated one");
    const res2 = await build(true);
    ok(res2.quizXml.indexOf('title="Math 2200 Unit 3 Assignment, December 2026 (') >= 0, "D: stamped, the registry description becomes the quiz title");
    ok(res2.manifestXml.indexOf("Math 2200 Unit 3 Assignment, December 2026 (") >= 0, "D: stamped, the manifest title carries the description too");
    ev(dom, "delete sheetState.__lregTitle");
  }

  /* ---------- part E: the stamp through the real save path ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w = dom.window;
    await compose(dom, "exam");
    ok(await until(() => !!w.document.getElementById("lregPanel")), "E: the registry panel appears with the composed exam");
    ev(dom, "(function(){var files={};"
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);})()");
    ev(dom, "document.getElementById('lregDesc').value='Math 2200 Unit 3 Assignment, December 2026'");
    ev(dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /[A-Z0-9]{6}/.test(w.document.getElementById("lregStatus").textContent)), "E: the save reports a code");
    ok(ev(dom, "examState.__lregTitle") === "Math 2200 Unit 3 Assignment, December 2026", "E: the save stamps the description on the set state");
    const res = await ev(dom, "(function(){BS_DL_STAMP=exportStampTitle(new Date());"
      + "var items=examState.ex.srItems.map(function(it){return it.q;}).concat(examState.ex.crItems.map(function(it){return it.q;}));"
      + "var stub=function(svg){return Promise.resolve({bytes:new Uint8Array([137,80,78,71])});};"
      + "return buildBrightspacePackage(items,2,stub);})()");
    ok(res.quizXml.indexOf('title="Math 2200 Unit 3 Assignment, December 2026 (') >= 0, "E: a package built from the saved set carries the description as its title");
  }

  console.log("check-local-advtools: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
