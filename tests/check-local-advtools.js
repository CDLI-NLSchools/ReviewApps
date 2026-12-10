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
      exam state, and a package built from that set carries it.

   Part 2 of the local overhaul (Jason, Dec 10, 2026): "The
   Download for Brightspace should have options for the number
   of variants in each question pool, right?"
   F. The control: 1, 2, 3, 5, 10, 20 in both local panels,
      default 10, the choice on the set state surviving panel
      re-renders, paused with the buttons under free text editing.
   G. The pools, planted and real: 1 is exactly the questions
      shown, deep pools fill at 3 and 20, a thin question
      contributes what it has and is named in the status, a
      throwing generator still fills, a choices-off dual-form
      pool carries no multiple choice, points equal the paper
      marks numeric included, the description is honest, the
      title stamp follows the view.
   H. Hosted control: the online selector honoured as before,
      the old description word for word, no local select. */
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
    ok(/title="Math 9 Local: Assessment \(/.test(res1.quizXml), "D: unstamped, the package title is the generated one (the Dec 10 naming pass: an Assessment, not a Review practice set)");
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

  /* ---------- part F: the variants control (Dec 10, 2026) ---------- */
  let examDom2;
  {
    const { dom } = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    examDom2 = dom;
    const w = dom.window, d = w.document;
    await compose(dom, "exam");
    const sel = d.getElementById("tBsVarSel");
    ok(!!sel, "F: the local exam panel carries the variants-per-pool select beside the Brightspace button");
    ok(sel && Array.prototype.map.call(sel.options, (o) => o.value).join(",") === "1,2,3,5,10,20",
      "F: the options are 1, 2, 3, 5, 10, 20");
    ok(sel && sel.value === "10", "F: default 10, what the local download always did");
    ok(/Variants in each Brightspace question pool/.test(d.getElementById("tExamPanel").textContent)
      && /1 exports exactly the questions shown/.test(d.getElementById("tExamPanel").textContent)
      && /only a few versions contributes as many as it has/.test(d.getElementById("tExamPanel").textContent),
      "F: the label and the plain hint stand with the control");
    ev(dom, "(function(){var s=document.getElementById('tBsVarSel');s.value='3';s.dispatchEvent(new Event('change'));})()");
    ok(ev(dom, "examState.bsVars") === 3, "F: the choice lives on the set state");
    ev(dom, "renderExam();");
    ok(d.getElementById("tBsVarSel") && d.getElementById("tBsVarSel").value === "3",
      "F: the choice survives the panel re-render an edit causes");
    ev(dom, "tPanelPause('tExamPanel');");
    ok(d.getElementById("tBsVarSel").disabled && d.getElementById("tBsBtn").disabled,
      "F: free text editing pauses the select with the button");
    ev(dom, "examState.bsVars=undefined;renderExam();");

    const sw = sheetDom.window, sd = sw.document;
    const ssel = sd.getElementById("tSheetBsVarSel");
    ok(!!ssel && ssel.value === "10", "F: the local sheet panel carries the same select, default 10");
    ev(sheetDom, "(function(){var s=document.getElementById('tSheetBsVarSel');s.value='1';s.dispatchEvent(new Event('change'));renderSheet();})()");
    ok(sd.getElementById("tSheetBsVarSel").value === "1" && ev(sheetDom, "sheetState.bsVars") === 1,
      "F: the sheet choice survives its re-render too");
    ev(sheetDom, "sheetState.bsVars=undefined;renderSheet();");
  }

  /* ---------- part G: pools, types, marks and honesty ---------- */
  {
    const dom = examDom2;
    /* Planted entries, deterministic: a deep multiple choice, a
       thin one with exactly two versions, a dual-form question
       dealt choices off, a numeric Section B question, a
       generator that throws now and then, and a figure. */
    ev(dom, `(function(){
      window.__stub=function(svg){return Promise.resolve({bytes:new Uint8Array([137,80,78,71,13,10,26,10])});};
      function entry(id,gen){return {id:id,unit:1,level:2,indicators:["1.1"],gen:gen};}
      function mc(tag,n){return {type:"mc",prompt:tag+" question "+n+"?",
        options:[String(n),String(n+1),String(n+2),String(n+3)],correct:0,
        solution:"The answer is "+n+"."};}
      var c1=1000;
      var deep=entry("plant-deep",function(){return mc("Deep",c1++);});
      var c2=0;
      var thin=entry("plant-thin",function(){return mc("Thin",7+(c2++%2));});
      var c3=500;
      var dual=entry("plant-dual",function(){var n=c3++;return {type:"mc",prompt:"Dual question "+n+"?",
        options:[String(n),String(n+1),String(n+2),String(n+3)],correct:0,solution:"It is "+n+"."};});
      BIMODAL["plant-dual"]="a";
      var c4=900;
      var num=entry("plant-num",function(){var n=c4++;return {type:"num",prompt:"Numeric question "+n+"?",
        answer:n,tol:0,solution:"It is "+n+"."};});
      var c5=2000,c6=0;
      var flaky=entry("plant-flaky",function(){if((c6++%3)===0)throw new Error("planted throw");return mc("Flaky",c5++);});
      var c7=3000;
      var fig=entry("plant-fig",function(){var q=mc("Figure",c7++);
        q.figure='<svg aria-label="Planted diagram" width="100" height="60"><rect width="100" height="60"/></svg>';return q;});
      function dealt(e){var q=null;while(!q){try{q=e.gen();}catch(err){q=null;}}q._entry=e;return q;}
      window.__P={deep:dealt(deep),thin:dealt(thin),num:dealt(num),flaky:dealt(flaky),fig:dealt(fig)};
      var dq=dealt(dual);window.__P.dualOff=tStripSlot(dq);window.__P.dualPrompt=dq.prompt;
      return window.__P.dualOff.type;
    })()`);
    ok(ev(dom, "window.__P.dualOff.type") === "num", "G: the planted dual-form question deals choices off as numeric");

    const poolsOf = (xml) => {
      const parts = xml.split(/<section title="Question \d+"/).slice(1);
      return parts.map((p) => ({
        items: (p.match(/<item ident=/g) || []).length,
        types: Array.from(new Set(Array.from(p.matchAll(/qmd_questiontype<\/fieldlabel><fieldentry>([^<]+)</g)).map((m) => m[1]))),
        weight: parseFloat((p.match(/qmd_weighting<\/fieldlabel><fieldentry>([0-9.]+)/) || [])[1]),
        xml: p
      }));
    };

    /* N=1: exactly the questions shown. */
    let res = await ev(dom, "buildBrightspacePackage([{q:window.__P.deep,marks:1},{q:window.__P.num,marks:4},window.__P.fig],1,window.__stub)");
    let pools = poolsOf(res.quizXml);
    ok(res.stats.pools === 3 && res.stats.variants === 3 && pools.every((p) => p.items === 1),
      "G: at 1, pools equal questions and variants equal pools");
    ok(res.quizXml.indexOf("Deep question 1000?") >= 0 && res.quizXml.indexOf("Numeric question 900?") >= 0,
      "G: at 1, the dealt prompts themselves are in the package");
    ok(/exactly as composed/.test(res.quizXml) && !/up to 1 variants/.test(res.quizXml),
      "G: the description at 1 says exactly as composed");
    ok(pools[1].weight === 4, "G: the numeric Section B pool weighs its paper marks, 4, not 1");
    const figNames = Array.from(new Set(res.quizXml.match(/[A-Za-z0-9]+Fig_[0-9]{8}-[0-9]{4}-[0-9a-f]{4}_[0-9]+_[0-9]+\.png/g) || []));
    const zipNames = Object.keys(unzipStored(res.bytes));
    ok(figNames.length === 1 && zipNames.indexOf(figNames[0]) >= 0 && res.manifestXml.indexOf(figNames[0]) >= 0,
      "G: the figure name agrees across quiz, zip and manifest: " + figNames[0]);

    /* N=3 and N=20 on deep questions. */
    res = await ev(dom, "buildBrightspacePackage([window.__P.deep,window.__P.num],3,window.__stub)");
    pools = poolsOf(res.quizXml);
    ok(pools.length === 2 && pools.every((p) => p.items === 3) && res.stats.shortPools === 0,
      "G: at 3, deep pools hold 3 each and none is short");
    res = await ev(dom, "buildBrightspacePackage([window.__P.deep],20,window.__stub)");
    ok(poolsOf(res.quizXml)[0].items === 20, "G: at 20, a deep pool really holds 20 (the try cap scales)");
    ok(/pool of up to 20 variants/.test(res.quizXml) && /only a few versions contributes as many as it has/.test(res.quizXml),
      "G: the description above 1 says up to N, honestly");

    /* Thin, flaky, dual-form. */
    const t0 = Date.now();
    res = await ev(dom, "buildBrightspacePackage([window.__P.thin,window.__P.flaky,{q:window.__P.dualOff,marks:2}],10,window.__stub)");
    pools = poolsOf(res.quizXml);
    ok(Date.now() - t0 < 5000, "G: a thin question ends promptly, no grind (" + (Date.now() - t0) + " ms)");
    ok(pools[0].items === 2 && res.stats.shortPools === 1 && JSON.stringify(res.stats.shortList) === "[1]",
      "G: the thin pool contributes its 2 versions and is counted short, question 1");
    ok(pools[1].items === 10, "G: a generator that throws now and then still fills its pool");
    ok(pools[2].items === 10 && pools[2].types.length === 1 && pools[2].types[0] !== "Multiple Choice",
      "G: the choices-off dual-form pool is single-typed with no multiple choice, saw " + JSON.stringify(pools[2].types));
    ok(pools[2].weight === 2, "G: and it weighs its Section B marks");

    /* Paper marks end to end, and the status line. */
    const paper = ev(dom, "(function(){var ex=examState.ex;var cr=0;ex.crItems.forEach(function(it){cr+=it.marks;});"
      + "return {sr:ex.srItems.length,cr:cr,total:ex.srItems.length+cr,"
      + "numCr:ex.crItems.filter(function(it){return it.q.type==='num';}).length};})()");
    res = await ev(dom, "(function(){var items=examState.ex.srItems.map(function(it){return {q:it.q,marks:1};})"
      + ".concat(examState.ex.crItems.map(function(it){return {q:it.q,marks:it.marks};}));"
      + "return buildBrightspacePackage(items,1,window.__stub);})()");
    pools = poolsOf(res.quizXml);
    const totalWeight = pools.reduce((a, p) => a + p.weight, 0);
    ok(pools.length === paper.sr + ev(dom, "examState.ex.crItems.length") && totalWeight === paper.total,
      "G: package points equal the paper marks exactly, " + totalWeight + " of " + paper.total
      + " (numeric Section B questions on this paper: " + paper.numCr + ")");
    ok(pools.every((p) => p.types.length === 1), "G: every pool on the real paper is single-typed at 1");
    res = await ev(dom, "(function(){var items=examState.ex.srItems.map(function(it){return {q:it.q,marks:1};})"
      + ".concat(examState.ex.crItems.map(function(it){return {q:it.q,marks:it.marks};}));"
      + "return buildBrightspacePackage(items,5,window.__stub);})()");
    pools = poolsOf(res.quizXml);
    ok(pools.every((p) => p.types.length === 1),
      "G: and at 5 variants every real pool stays single-typed, saw " + JSON.stringify(pools.map((p) => p.types)));
    ev(dom, "(function(){downloadBlob=function(){};var el=document.getElementById('tExamStatus');"
      + "exportBrightspace([window.__P.thin,window.__P.deep],el,10);})()");
    ok(await until(() => /fewer than 10 versions/.test(dom.window.document.getElementById("tExamStatus").textContent)),
      "G: the download status names the short pool: " + dom.window.document.getElementById("tExamStatus").textContent);
    /* View-aware title: a stamped sheet in state cannot title an exam. */
    ok(ev(dom, "(function(){sheetState={items:[],s:{},__lregTitle:'Stamped Sheet Title'};"
      + "delete examState.__lregTitle;var t=bsQuizTitle();sheetState=null;return t;})()").indexOf("Stamped Sheet") < 0,
      "G: bsQuizTitle follows the view on screen, not a stale stamped state");
  }

  /* ---------- part H: the hosted online selector, untouched ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    const w = dom.window, d = w.document;
    await until(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"));
    ev(dom, "(function(){var C=window.__COURSE;setPreset(C.allUnits?C.allUnits.slice():Object.keys(UNITS).map(Number));startOnline();})()");
    ok(!!d.getElementById("bsVarSel"), "H: the hosted online bar keeps its variants selector");
    ok(d.getElementById("tBsVarSel") === null && d.getElementById("tSheetBsVarSel") === null,
      "H: no local select anywhere on the hosted page");
    ev(dom, `(function(){
      downloadBlob=function(){};
      var c=7000;
      var e={id:"plant-hosted",unit:1,level:2,indicators:["1.1"],gen:function(){var n=c++;
        return {type:"mc",prompt:"Hosted question "+n+"?",options:[String(n),String(n+1),String(n+2),String(n+3)],
          correct:0,solution:"It is "+n+"."};}};
      var q=e.gen();q._entry=e;window.__HQ=q;
      document.getElementById("bsVarSel").value="5";
      exportBrightspace([window.__HQ],document.getElementById("gameStatus"));
    })()`);
    ok(await until(() => /1 question pools and 5 variants/.test(d.getElementById("gameStatus").textContent)),
      "H: with no explicit count the hosted selector is honoured exactly as before: "
      + d.getElementById("gameStatus").textContent);
    const hres = await ev(dom, "buildBrightspacePackage([window.__HQ],10,function(){return Promise.resolve(null);})");
    ok(/pool of 10 variants of the same question/.test(hres.quizXml) && !/up to 10/.test(hres.quizXml),
      "H: the hosted quiz description is word for word the old one");
    ok(hres.stats.shortPools === 0, "H: no short-pool bookkeeping leaks into the hosted status");
    dom.window.close();
  }

  console.log("check-local-advtools: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
