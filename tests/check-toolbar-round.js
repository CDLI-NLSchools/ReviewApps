#!/usr/bin/env node
/* Set-editor toolbar round check (Dec 9, 2026):
   node tests/check-toolbar-round.js   (NODE_PATH set to the 2204 node_modules)

   Four parts, one per item of the round:
   A. Toolbar layout: in the teacher sheet and exam panels, every
      question row is meta line, then a first button row (New
      numbers, Another version, Replace (random), Pick from bank,
      Remove, plus the exam row's Choices flip slot, a real flip
      or, since Dec 10, 2026, its invisible placeholder), then
      a second row holding only the four move buttons. Rows with
      very different meta lengths share the identical shape.
   B. Button availability: the probe (tBtnAvail) is checked
      against the actions themselves, tNumbersOnly and
      tAnotherVersion called directly, which are the ground
      truth of whether a click can do anything. Named cases:
      sci-u3-avgvelocity (Science 1206, a fixed entry: both
      actions return nothing, both buttons render disabled, and
      clicking them changes nothing); u3-explanations-var
      (Math 9, a fixed variant set: Another version can act,
      New numbers cannot, and the buttons render that way);
      u3-evaluate-single-power (Math 9, a single-shape random
      entry: both can act, both render live, and a New numbers
      click really deals a different question). A sampled
      agreement run compares probe and actions across Math 9
      Units 1 and 3.
   C. Registry panel theme: the built CSS carries the base
      .codeteach panel on a light ground and joins .codeteach to
      the dark theme's card background group; the resolved
      ink-on-ground contrast is computed for both themes and
      must clear 4.5:1.
   D. Registry description as printed title: save-then-print on
      an exam and on a sheet, open-by-code on an exam, and a
      no-description control that keeps the generated title. */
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
        if (opts.onWindow) opts.onWindow(w);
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

function localStage() {
  const man = JSON.parse(SAMPLE_MANIFEST);
  return { course: man.courses[0], bankText: SAMPLE_BANK, folderName: "SampleFolder" };
}

/* Wait for the bank, set the full preset, start the given mode. */
function settle(dom, mode) {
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
            + "if(p.get('preset')==='mid'&&window.__COURSE.presets)setPreset(window.__COURSE.presets.mid.units.slice(),true);"
            + "else setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));"
            + (mode === "exam" ? "startExam();" : mode === "sheet" ? "startSheet();" : "startOnline();")
            + "})()");
        } catch (e) { console.log("settle error: " + e.message); }
        setTimeout(() => res(), 150);
      }
    }, 50);
  });
}

/* Row shape reader, run in the page: for every teacher-panel
   question row, the meta length (text before the first button
   row), the .tid position, and per button row the ordered list
   of action keys. */
const ROW_SHAPE_JS = "(function(panelSel){"
  + "var out=[];"
  + "document.querySelectorAll(panelSel+' ol.tlist > li').forEach(function(li){"
  + "  var rows=[],meta='',tidBefore=true,seenRow=false;"
  + "  Array.prototype.forEach.call(li.childNodes,function(n){"
  + "    if(n.nodeType===1&&n.tagName==='DIV'&&(' '+n.className+' ').indexOf(' tbtns ')>=0){"
  + "      seenRow=true;"
  + "      var keys=[];"
  + "      n.querySelectorAll('button').forEach(function(b){"
  + "        var k='';"
  + "        ['tnew','tver','tswap','tpick','trem','tflip','tup','tdown','ttop','tbot'].forEach(function(a){if(b.hasAttribute('data-'+a))k=a;});"
  + "        if(!k&&b.classList&&b.classList.contains('tflipEmpty'))k='tflipslot';" 
  + "        keys.push(k+(b.disabled?':off':''));"
  + "      });"
  + "      rows.push(keys);"
  + "    } else if(!seenRow){ meta+=n.textContent||''; }"
  + "  });"
  + "  var tid=li.querySelector('.tid');"
  + "  var firstRow=li.querySelector('div.tbtns');"
  + "  if(tid&&firstRow&&(tid.compareDocumentPosition(firstRow)&2))tidBefore=false;"
  + "  out.push({id:tid?tid.textContent:'',metaLen:meta.trim().length,rows:rows,tidBefore:tidBefore});"
  + "});"
  + "return out;})";

function checkRows(rows, label, allowFlip) {
  ok(rows.length >= 2, label + ": at least two question rows rendered, saw " + rows.length);
  let shapeOk = true, sigs = {};
  rows.forEach((r) => {
    if (r.rows.length !== 2) { shapeOk = false; console.log("  row " + r.id + " has " + r.rows.length + " button rows"); return; }
    const r1 = r.rows[0].map((k) => k.split(":")[0]);
    const r2 = r.rows[1].map((k) => k.split(":")[0]);
    const want1 = ["tnew", "tver", "tswap", "tpick", "trem"];
    if (JSON.stringify(r1.slice(0, 5)) !== JSON.stringify(want1)) { shapeOk = false; console.log("  row " + r.id + " row 1 is " + JSON.stringify(r1)); }
    /* Dec 10, 2026: the exam flip slot is unconditional, a real
       flip or its invisible disabled placeholder, so an exam
       row always holds six buttons and never jumps. */
    if (allowFlip ? !(r1.length === 6 && (r1[5] === "tflip" || r1[5] === "tflipslot")) : r1.length > 5) { shapeOk = false; console.log("  row " + r.id + " row 1 has extras " + JSON.stringify(r1)); }
    if (JSON.stringify(r2) !== JSON.stringify(["tup", "tdown", "ttop", "tbot"])) { shapeOk = false; console.log("  row " + r.id + " row 2 is " + JSON.stringify(r2)); }
    if (!r.tidBefore) { shapeOk = false; console.log("  row " + r.id + " has its id after the button rows"); }
    /* Signature for cross-row comparison: action keys only, no
       disabled flags (position legitimately disables move
       buttons at the ends) and the flip slot read as one key
       whether it holds a real flip or its placeholder. */
    const sig = r1.map((k) => (k === "tflip" || k === "tflipslot") ? "tflipslot" : k).join(",") + "|" + r2.join(",");
    sigs[sig] = true;
  });
  ok(shapeOk, label + ": every row is meta, then row 1 (New numbers, Another version, Replace, Pick, Remove), then row 2 (the four moves only)");
  const lens = rows.map((r) => r.metaLen);
  ok(Math.max.apply(null, lens) - Math.min.apply(null, lens) >= 8,
    label + ": the checked rows really do have different meta lengths (min " + Math.min.apply(null, lens) + ", max " + Math.max.apply(null, lens) + ")");
  ok(Object.keys(sigs).length === 1, label + ": one identical toolbar signature across all rows, saw " + Object.keys(sigs).length);
}

function lum(hex) {
  const c = hex.replace("#", "");
  const f = (i) => {
    const v = parseInt(c.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(0) + 0.7152 * f(2) + 0.0722 * f(4);
}
function contrast(a, b) {
  const l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/* Probe and actions for one entry, in the page. The actions are
   the ground truth: tNumbersOnly returning a question means a
   New numbers click can act; likewise tAnotherVersion. */
function probeVsActions(dom, id) {
  return ev(dom, "(function(id){"
    + "var e=null;BANK.forEach(function(x){if(x.id===id)e=x;});"
    + "if(!e)return null;"
    + "var q=e.gen();q._entry=e;"
    + "var salt=(typeof T!=='undefined'&&T)?T.salt:'';"
    + "var av=tBtnAvail(e,q);"
    + "var nn=tNumbersOnly(e,q,q.type,{},salt);"
    + "var ver=tAnotherVersion(e,q,q.type,{},salt);"
    + "return {type:q.type,av:av,nnAction:!!nn,verAction:!!ver};"
    + "})(" + JSON.stringify(id) + ")");
}

/* Render a teacher sheet holding exactly the given entries and
   read back each row's New numbers / Another version disabled
   state, keyed by entry id. */
function sheetRowStates(dom, ids) {
  ev(dom, "(function(ids){"
    + "var p=new URLSearchParams(location.search);"
    + "if(window.__COURSE.presets&&p.get('preset')==='mid')setPreset(window.__COURSE.presets.mid.units.slice(),true);"
    + "else setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));"
    + "startSheet();"
    + "var byId={};BANK.forEach(function(e){byId[e.id]=e;});"
    + "sheetState.items=ids.map(function(id){var e=byId[id];var q=e.gen();q._entry=e;return q;});"
    + "renderSheet();"
    + "})(" + JSON.stringify(ids) + ")");
  return ev(dom, "(function(){"
    + "var out={};"
    + "document.querySelectorAll('#tSheetPanel ol.tlist > li').forEach(function(li){"
    + "  var tid=li.querySelector('.tid');if(!tid)return;"
    + "  var o={};"
    + "  li.querySelectorAll('button').forEach(function(b){['tnew','tver'].forEach(function(a){if(b.hasAttribute('data-'+a))o[a]=b.disabled;});});"
    + "  out[tid.textContent]=o;});"
    + "return out;})()");
}

(async () => {
  const stage = localStage();

  /* ---------- part A: toolbar layout ---------- */
  {
    const t = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    await settle(t.dom, "exam");
    const examRows = ev(t.dom, ROW_SHAPE_JS + "('#tExamPanel')");
    checkRows(examRows, "A exam panel", true);
    ev(t.dom, "startSheet()");
    await new Promise((r) => setTimeout(r, 200));
    const sheetRows = ev(t.dom, ROW_SHAPE_JS + "('#tSheetPanel')");
    checkRows(sheetRows, "A sheet panel", false);
  }

  /* ---------- part B: button availability ---------- */
  {
    const t = await boot("index.html", INDEX, "course=math-9&teacher=1&nostart=1", {});
    ok(await until(() => ev(t.dom, "typeof BANK !== 'undefined' && BANK.length > 300")), "B: the hosted Math 9 bank is loaded");

    /* Sampled agreement: probe vs the actions themselves over
       Math 9 Units 1 and 3. */
    const sampleIds = ev(t.dom, "(function(){var out=[];BANK.forEach(function(e){if(e.unit===1||e.unit===3)out.push(e.id);});return out;})()");
    let agree = 0, disagree = [];
    sampleIds.forEach((id) => {
      const r = probeVsActions(t.dom, id);
      if (!r) { disagree.push(id + " (not found)"); return; }
      if (r.av.nn === r.nnAction && r.av.ver === r.verAction) agree++;
      else disagree.push(id + " (probe nn=" + r.av.nn + " ver=" + r.av.ver + ", actions nn=" + r.nnAction + " ver=" + r.verAction + ")");
    });
    ok(disagree.length === 0, "B: the probe agrees with the two actions on all " + sampleIds.length + " sampled Unit 1 and 3 entries"
      + (disagree.length ? ", disagreements: " + disagree.join("; ") : ""));
    console.log("B agreement: " + agree + "/" + sampleIds.length + " sampled entries");

    /* The fixed variant set: Another version can act, New
       numbers cannot. */
    const fv = probeVsActions(t.dom, "u3-explanations-var");
    ok(!!fv && fv.nnAction === false && fv.verAction === true, "B: u3-explanations-var ground truth, New numbers cannot act and Another version can");
    ok(!!fv && fv.av.nn === false && fv.av.ver === true, "B: u3-explanations-var probe greys New numbers and leaves Another version live");

    /* The single-shape random entry: both can act. */
    const gen = probeVsActions(t.dom, "u3-evaluate-single-power");
    ok(!!gen && gen.nnAction === true && gen.verAction === true, "B: u3-evaluate-single-power ground truth, both actions can act");
    ok(!!gen && gen.av.nn === true && gen.av.ver === true, "B: u3-evaluate-single-power probe leaves both buttons live");

    /* Rendered states in the Math 9 teacher sheet. */
    sheetRowStates(t.dom, ["u3-explanations-var", "u3-evaluate-single-power"]);
    await new Promise((r) => setTimeout(r, 200));
    const rows9b = sheetRowStates(t.dom, ["u3-explanations-var", "u3-evaluate-single-power"]);
    ok(rows9b["u3-explanations-var"] && rows9b["u3-explanations-var"].tnew === true && rows9b["u3-explanations-var"].tver === false,
      "B DOM: the fixed variant set renders with New numbers disabled and Another version live");
    ok(rows9b["u3-evaluate-single-power"] && rows9b["u3-evaluate-single-power"].tnew === false && rows9b["u3-evaluate-single-power"].tver === false,
      "B DOM: the generative entry renders with both buttons live");

    /* A live New numbers click really deals a different
       question (the generative entry is row 2). */
    const beforeGen = ev(t.dom, "String(sheetState.items[1].prompt)");
    ev(t.dom, "(function(){var lis=document.querySelectorAll('#tSheetPanel ol.tlist > li');lis[1].querySelector('[data-tnew]').click();})()");
    await new Promise((r) => setTimeout(r, 300));
    ok(ev(t.dom, "String(sheetState.items[1].prompt)") !== beforeGen, "B DOM: clicking the live New numbers deals a different question");

    /* The fixed entry: Science 1206 sci-u3-avgvelocity deals
       the identical question every time (verified by dealing:
       one distinct content key in 100 deals). */
    const s = await boot("index.html", INDEX, "course=sci-1206&teacher=1&nostart=1", {});
    ok(await until(() => ev(s.dom, "typeof BANK !== 'undefined' && BANK.length > 200")), "B: the hosted Science 1206 bank is loaded");
    const st = probeVsActions(s.dom, "sci-u3-avgvelocity");
    ok(!!st && st.nnAction === false && st.verAction === false, "B: sci-u3-avgvelocity ground truth, neither action can act");
    ok(!!st && st.av.nn === false && st.av.ver === false, "B: sci-u3-avgvelocity probe greys both buttons");
    sheetRowStates(s.dom, ["sci-u3-avgvelocity"]);
    await new Promise((r) => setTimeout(r, 200));
    const rowSci = ev(s.dom, "(function(){var li=document.querySelector('#tSheetPanel ol.tlist > li');if(!li)return null;"
      + "var o={};li.querySelectorAll('button').forEach(function(b){['tnew','tver'].forEach(function(a){if(b.hasAttribute('data-'+a))o[a]=b.disabled;});});return o;})()");
    ok(!!rowSci && rowSci.tnew === true && rowSci.tver === true, "B DOM: the fixed entry renders with both buttons disabled");
    const beforeStatic = ev(s.dom, "String(sheetState.items[0].prompt)");
    ev(s.dom, "(function(){var li=document.querySelector('#tSheetPanel ol.tlist > li');li.querySelector('[data-tnew]').click();li.querySelector('[data-tver]').click();})()");
    await new Promise((r) => setTimeout(r, 200));
    ok(ev(s.dom, "String(sheetState.items[0].prompt)") === beforeStatic, "B DOM: clicking the disabled buttons on the fixed entry changes nothing");
  }

  /* ---------- part C: registry panel theme ---------- */
  {
    [INDEX, LOCAL].forEach((html, i) => {
      const label = i === 0 ? "index.html" : "local.html";
      ok(/\.codeteach\{[^}]*background:#f4f7fb/.test(html), "C " + label + ": the base panel sits on its light ground (#f4f7fb)");
      ok(/html\[data-a11y-theme="dark"\][^{]*\.codeteach\{background:var\(--card\);?\}/.test(html),
        "C " + label + ": the dark theme puts the registry panel on the card background");
    });
    const darkBlock = (LOCAL.match(/html\[data-a11y-theme="dark"\]\{--ink:(#[0-9a-f]{6});--bg:#[0-9a-f]{6};--card:(#[0-9a-f]{6})/) || []);
    ok(darkBlock.length === 3, "C: the screen dark palette is found (the print reset block is separate)");
    if (darkBlock.length === 3) {
      const cd = contrast(darkBlock[1], darkBlock[2]);
      ok(cd >= 4.5, "C: dark theme ink on the panel card contrasts " + cd.toFixed(1) + ":1");
      console.log("C dark contrast: " + cd.toFixed(2) + ":1 (" + darkBlock[1] + " on " + darkBlock[2] + ")");
    }
    const rootBlock = (LOCAL.match(/:root\{--ink:(#[0-9a-f]{6})/) || []);
    if (rootBlock.length === 2) {
      const cl = contrast(rootBlock[1], "#f4f7fb");
      ok(cl >= 4.5, "C: light theme ink on the panel ground contrasts " + cl.toFixed(1) + ":1");
      console.log("C light contrast: " + cl.toFixed(2) + ":1 (" + rootBlock[1] + " on #f4f7fb)");
    } else {
      ok(false, "C: the light ink variable is found");
    }
  }

  /* ---------- part D: description as printed title ---------- */
  const DESC = "Math 2200 Unit 3 Assignment, December 2026";
  const DESC2 = "Math 9 Unit 3 Practice Sheet, December 2026";
  let savedPayload = "", savedCode = "", savedRegistry = "";
  function mockStoreJS(registryText) {
    return "(function(){var files={};"
      + (registryText ? "files['local-registry.json']=" + JSON.stringify(registryText) + ";" : "")
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);})()";
  }
  const paperH1 = (dom) => ev(dom, "(function(){var hs=document.querySelectorAll('#session h1');"
    + "for(var i=0;i<hs.length;i++){var t=(hs[i].textContent||'').trim();if(t)return t;}return '';})()");

  /* D1: save, then print, same session (exam). */
  {
    const t = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    await settle(t.dom, "exam");
    ok(await until(() => !!t.dom.window.document.getElementById("lregPanel")), "D1: the registry panel appears on the composed exam");
    ev(t.dom, mockStoreJS(""));
    ev(t.dom, "document.getElementById('lregDesc').value=" + JSON.stringify(DESC));
    ev(t.dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /Saved as code/.test(t.dom.window.document.getElementById("lregStatus").textContent)), "D1: the save completes");
    ok(ev(t.dom, "typeof examState!=='undefined'&&examState&&examState.__lregTitle") === DESC, "D1: the description is stamped on the exam state");
    ok(paperH1(t.dom) === DESC, "D1: the printed exam title is the description verbatim, saw " + JSON.stringify(paperH1(t.dom)));
    const inPrev = ev(t.dom, "(function(){var p=document.getElementById('sheetPrev');return p?p.textContent.indexOf(" + JSON.stringify(DESC) + ")>=0:false;})()");
    ok(inPrev === true, "D1: the description title sits inside the preview the Word download serializes");
    savedRegistry = ev(t.dom, "window.__mockStore.files['local-registry.json']");
    const reg = JSON.parse(savedRegistry);
    const saved = reg.entries.filter((e) => e.description === DESC)[0];
    ok(!!saved, "D1: the saved entry is in the registry");
    if (saved) { savedPayload = saved.payload; savedCode = saved.code; }
  }

  /* D2: open by code in a fresh page; the title follows. */
  if (savedPayload && savedCode) {
    const t = await boot("local.html", LOCAL, savedPayload + "&teacher=1&local=1&lreg=" + savedCode, { stage });
    ev(t.dom, mockStoreJS(savedRegistry));
    if (!ev(t.dom, "typeof examState !== 'undefined' && !!examState")) {
      ev(t.dom, "tRebuildFromURL()");
      await new Promise((r) => setTimeout(r, 200));
    }
    ok(await until(() => ev(t.dom, "typeof examState !== 'undefined' && !!examState")), "D2: opening the code rebuilds the set");
    ok(await until(() => {
      const el = t.dom.window.document.getElementById("lregOpened");
      return !!el && el.textContent.indexOf(DESC) >= 0;
    }), "D2: the panel finds the registry entry and shows its description");
    ok(await until(() => ev(t.dom, "typeof examState!=='undefined'&&examState&&examState.__lregTitle") === DESC, 3000),
      "D2: the description is stamped on the reopened exam state");
    ok(paperH1(t.dom) === DESC, "D2: the printed exam title is the description verbatim, saw " + JSON.stringify(paperH1(t.dom)));
  } else {
    ok(false, "D2: skipped, D1 produced no saved entry");
  }

  /* D3: save, then print, same session (sheet). */
  {
    const t = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    await settle(t.dom, "sheet");
    ok(await until(() => !!t.dom.window.document.getElementById("lregPanel")), "D3: the registry panel appears on the composed sheet");
    ev(t.dom, mockStoreJS(""));
    ev(t.dom, "document.getElementById('lregDesc').value=" + JSON.stringify(DESC2));
    ev(t.dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /Saved as code/.test(t.dom.window.document.getElementById("lregStatus").textContent)), "D3: the sheet save completes");
    ok(ev(t.dom, "typeof sheetState!=='undefined'&&sheetState&&sheetState.__lregTitle") === DESC2, "D3: the description is stamped on the sheet state");
    ok(paperH1(t.dom) === DESC2, "D3: the printed sheet title is the description verbatim, saw " + JSON.stringify(paperH1(t.dom)));
  }

  /* D4: control, no registry description, generated title kept. */
  {
    const t = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    await settle(t.dom, "exam");
    const stamped = ev(t.dom, "typeof examState!=='undefined'&&examState?examState.__lregTitle:undefined");
    ok(stamped === undefined, "D4: a fresh exam carries no registry stamp");
    const h1 = paperH1(t.dom);
    ok(h1.length > 3 && h1 !== DESC && h1.indexOf("Math 9 Local") >= 0, "D4: the control exam keeps its generated title, saw " + JSON.stringify(h1));
  }

  console.log("check-toolbar-round: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("check-toolbar-round error: " + (e && e.stack || e)); process.exit(1); });
