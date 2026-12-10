#!/usr/bin/env node
/* Local-folder pilot check (Dec 9, 2026):
   node tests/check-local-pilot.js   (NODE_PATH set to the 2204 node_modules)

   Six parts:
   1. Loader over a disk file map: the sample folder registers as a
      course, its bank trial-evals to the same entry count as the
      assembled Math 9 bank, the summative sample is noMint, a
      manifest with the summative flag omitted is still noMint
      (default deny), and only summative:false plus allowCodes:true
      lifts the guard. A truncated (half-synced) bank file marks
      its course unavailable without disturbing the good one.
   2. Local boot: local.html staged from sessionStorage boots the
      sample course. Online practice is off: the practice start
      controls are hidden with the explanation in their place,
      startOnline and a direct practice address refuse into the
      explanation, and in the teacher view an exam still composes
      while every mint/share surface refuses (tLinkCodeFor,
      tResolveLinkCode, shareCurrentSet, tCopyLink student and
      teacher, tCopyRecipeLink, tRallyLaunch, the printed set code
      path), with zero registry posts attempted.
   3. Hosted control: the same surfaces on index.html with the
      hosted Math 9 course behave as before (practice available,
      a code is minted and a registry post is attempted).
   4. The boot-out fix: the Advanced Tools address the shell
      builds for itself (settingsToURL plus teacher=1, which
      carries no local flag) restores the staged local course,
      as does the return address, and a bare course address in
      the same tab. The All courses link stays inside local.html.
   5. The local set registry: with a mock folder store, a
      composed exam is saved from the registry panel with a
      description, the entry lands in the registry structure
      with a unique code (the collision re-roll is exercised
      against a seeded code), reopening by that code rebuilds
      the same set in the same order, a student-context opening
      of the payload refuses, a malformed registry is backed up
      dated before a save replaces it, and on the no-handle
      route the panel says plainly that sets are kept in this
      browser (a failed save says so, never success).
   6. The unlisted-files notice and the manifest helper: a bank
      file missing from the manifest is reported by the loader
      and on the selector; the helper's compose preserves
      unknown fields, validates duplicate ids, returns an
      unparseable manifest as a backup, and a course assembled
      from the unlisted file then loads through the normal
      loader with the notice count down to zero. On the
      no-handle route the helper shows the JSON as text and
      says it has not been saved. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SAMPLE_BANK = fs.readFileSync(ROOT + "/local-sample/bank-math-9.js", "utf8");
const SAMPLE_MANIFEST = fs.readFileSync(ROOT + "/local-sample/manifest.json", "utf8");

let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

/* The expected entry count: register the assembled bank against a
   bare stub, the same count the gates pin for hosted Math 9. */
function expectedBankCount() {
  const sandbox = { window: {}, BANK: [], varset: function () { return function () { return {}; }; } };
  sandbox.E = function (id, unit, indicators, level, kind, gen) { sandbox.BANK.push({ id: id }); };
  sandbox.window = sandbox;
  const vm = require("vm");
  vm.createContext(sandbox);
  vm.runInContext(SAMPLE_BANK, sandbox);
  return sandbox.BANK.length;
}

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

/* The share address for the set on screen, with the set token
   adopted in, built by the same steps shareCurrentSet takes
   (a student session's plain settings address carries no token
   until the dealt questions are adopted). */
function shareURLWithSet(dom) {
  return ev(dom, "(function(){"
    + "var url=tShareURL(false);"
    + "if(url.indexOf('set=')<0&&typeof current!=='undefined'&&current&&current.length){"
    + "var av={};current.forEach(function(q){tAdoptDrawn(q,av);});"
    + "var keepT=T;T={view:'online',salt:'share',scope:null,edited:false,state:{},picker:null};"
    + "var sv=tSetValue();T=keepT;"
    + "if(sv){var p=new URLSearchParams(url.split('?')[1]||'');p.set('set',sv);url=url.split('?')[0]+'?'+p.toString();}"
    + "}return url;})()");
}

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
            + "if(p.get('preset')==='mid')setPreset(window.__COURSE.presets.mid.units.slice(),true);"
            + "else setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number));"
            + (mode === "exam" ? "startExam();" : "startOnline();")
            + "})()");
        } catch (e) { console.log("settle error: " + e.message); }
        setTimeout(() => res(), 150);
      }
    }, 50);
  });
}

function examSig(dom) {
  return ev(dom, "(function(){if(typeof examState==='undefined'||!examState||!examState.ex)return '';"
    + "var f=function(it){return it.q._entry.id+'|'+String(it.q.prompt||'').slice(0,60);};"
    + "return examState.ex.srItems.map(f).concat(examState.ex.crItems.map(f)).join(';;');})()");
}

(async () => {
  const EXPECTED = expectedBankCount();
  ok(EXPECTED > 300, "sample bank registers a full bank against the stub, saw " + EXPECTED);
  let localCfg = null;

  /* ---------- part 1: the loader over a disk file map ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "", {});
    const w = dom.window;
    ok(ev(dom, "!!window.__LOCAL_LOADER") === true, "loader: __LOCAL_LOADER exposed on the picker page");
    ok(!!w.document.getElementById("localCard"), "loader: the Local bank folder card is on the picker");
    ok(!!w.document.getElementById("lfPickFiles"), "loader: the webkitdirectory fallback control is present");
    const fileMap = { "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK };
    const res = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify(fileMap) + ")");
    ok(res.errors.length === 0, "loader: sample folder loads without errors, saw " + JSON.stringify(res.errors));
    ok(res.courses.length === 1, "loader: one course registered, saw " + res.courses.length);
    const rec = res.courses[0];
    ok(rec.course.id === "math-9-local", "loader: sample course id, saw " + rec.course.id);
    ok(rec.entryCount === EXPECTED, "loader: trial eval counted " + rec.entryCount + " entries, expected " + EXPECTED);
    ok(rec.course.noMint === true, "loader: the summative sample is noMint");
    ok(rec.bankText.indexOf("u3-combined-laws-evaluate") >= 0, "loader: staged bank text is the Math 9 bank");
    ok(Array.isArray(res.unlisted) && res.unlisted.length === 0, "loader: no unlisted files in the sample folder");
    ok(res.rawCourses.length === 1 && res.manifestRaw === SAMPLE_MANIFEST, "loader: the raw manifest rides along for the helper");
    localCfg = rec.course;

    /* Default deny: summative omitted stays noMint; the two-key
       opt-in lifts it; either key alone does not. */
    const man = JSON.parse(SAMPLE_MANIFEST);
    const variant = async (mut) => {
      const m2 = JSON.parse(JSON.stringify(man));
      mut(m2.courses[0]);
      const r = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({ "manifest.json": JSON.stringify(m2), "bank-math-9.js": SAMPLE_BANK }) + ")");
      return r.courses[0] ? r.courses[0].course.noMint : "no course";
    };
    ok(await variant((c) => { delete c.summative; }) === true, "semantics: summative omitted stays noMint");
    ok(await variant((c) => { c.summative = false; }) === true, "semantics: summative:false alone stays noMint");
    ok(await variant((c) => { c.allowCodes = true; }) === true, "semantics: allowCodes alone (summative true) stays noMint");
    ok(await variant((c) => { c.summative = false; c.allowCodes = true; }) === false, "semantics: summative:false plus allowCodes:true lifts noMint");

    /* Half-synced file defence: a truncated bank marks only its
       own course unavailable. */
    const man2 = JSON.parse(SAMPLE_MANIFEST);
    man2.courses.push(JSON.parse(JSON.stringify(man2.courses[0])));
    man2.courses[1].id = "math-9-local-broken";
    man2.courses[1].files = ["bank-broken.js"];
    const res2 = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({
      "manifest.json": JSON.stringify(man2),
      "bank-math-9.js": SAMPLE_BANK,
      "bank-broken.js": SAMPLE_BANK.slice(0, 40000)
    }) + ")");
    ok(res2.courses.length === 1 && res2.courses[0].course.id === "math-9-local", "loader: the good course survives a broken sibling");
    ok(res2.errors.length === 1 && /bank-broken\.js/.test(res2.errors[0]), "loader: the truncated file is named in the error, saw " + JSON.stringify(res2.errors));

    /* Staging writes the record the local boot reads. */
    ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify(fileMap) + ").then(function(r){window.__STAGED_REC=r.courses[0];})");
    await new Promise((r) => setTimeout(r, 300));
    const rec2 = ev(dom, "window.__STAGED_REC");
    ev(dom, "window.__LOCAL_LOADER.stageRecord(window.__STAGED_REC, 'SampleFolder')");
    const back = JSON.parse(ev(dom, "sessionStorage.getItem('raLocalCourse')"));
    ok(back.course.id === "math-9-local" && back.course.noMint === true, "loader: the staged record carries the course and its noMint flag");
    ok(back.bankText.length === SAMPLE_BANK.length, "loader: the staged bank text is complete");
    ok(back.folderName === "SampleFolder", "loader: the staged record carries the folder name for the registry");
    ok(rec2.course.id === "math-9-local", "loader: staged record prepared");
  }

  /* ---------- part 2: local boot, practice off, mint refusals ---------- */
  {
    const stage = { course: localCfg, bankText: SAMPLE_BANK };
    const { dom, errors } = await boot("local.html", LOCAL, "course=math-9-local&local=1", { stage });
    const w = dom.window;
    ok(ev(dom, "window.__NOCOURSE === true") === false, "boot: local course resolved, picker flag off");
    ok(ev(dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "boot: active course is the local sample");
    ok(ev(dom, "window.__LOCAL_COURSE === true"), "boot: local flag set");
    ok(ev(dom, "BANK.length") === EXPECTED, "boot: bank loaded from the staged texts, BANK.length = " + ev(dom, "BANK.length"));
    ok(ev(dom, "Object.keys(CR_MARKS).length") > 0, "boot: CR_MARKS wired from the local bank");
    ok(ev(dom, "tNoMint()") === true, "boot: tNoMint() reads the local course flag");
    const labels = Array.prototype.slice.call(w.document.querySelectorAll("#unitGrid label"));
    ok(labels.length === 9, "boot: nine unit checkboxes, saw " + labels.length);
    ok(errors.filter((e) => !/fetch|resource/i.test(e)).length === 0, "boot: no page errors, saw " + JSON.stringify(errors.slice(0, 3)));

    /* Online practice is off: controls hidden, explanation in
       their place, and startOnline itself refuses. */
    ok(ev(dom, "document.getElementById('goOnline').hidden") === true, "practice off: the online practice button is hidden");
    ok(ev(dom, "document.getElementById('rdyBtn').hidden") === true, "practice off: the readiness button is hidden");
    ok(ev(dom, "document.getElementById('pkCheckBtn').hidden") === true, "practice off: the prerequisite check button is hidden");
    const note = w.document.getElementById("localPracticeNote");
    ok(!!note && note.hidden === false && /Online practice is turned off/.test(note.textContent), "practice off: the explanation shows in place of the practice controls");
    ok(ev(dom, "!!document.getElementById('goExam') && !document.getElementById('goExam').hidden"), "practice off: the exam builder control stays available");
    ok(ev(dom, "!!document.getElementById('goSheet') && !document.getElementById('goSheet').hidden"), "practice off: the sheet builder control stays available (sheets are printables)");
    await settle(dom, "online");
    ok(ev(dom, "typeof current === 'undefined' || !current || !current.length"), "practice off: startOnline deals nothing in local mode");
    ok(/Online practice is turned off/.test(w.document.getElementById("session").textContent), "practice off: startOnline refuses into the explanation");

    /* A direct practice address refuses the same way. */
    const addr = await boot("local.html", LOCAL, "course=math-9-local&local=1&unit=1", { stage });
    ok(ev(addr.dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "practice address: the local course still resolves");
    ok(ev(addr.dom, "typeof current === 'undefined' || !current || !current.length"), "practice address: no set is dealt");
    ok(/Online practice is turned off/.test(addr.dom.window.document.getElementById("session").textContent)
      || /Online practice is turned off/.test(addr.dom.window.document.getElementById("localPracticeNote").textContent),
      "practice address: the explanation is presented instead of questions");

    /* Teacher view: the exam composer works, and every mint and
       share surface refuses against the composed set. */
    const t2 = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const tw = t2.dom.window;
    await settle(t2.dom, "exam");
    ok(ev(t2.dom, "!!examState") === true, "exam: an exam was composed from the local bank in the teacher view");
    const formPosts = () => tw.__fetchCalls.filter((c) => c.method === "POST" && /docs\.google\.com/.test(c.url)).length;
    const shareURL = ev(t2.dom, "tShareURL(false)");
    ok(/set=/.test(shareURL), "setup: the teacher share address for the composed exam carries a set token");
    ok(ev(t2.dom, "tLinkCodeFor(" + JSON.stringify(shareURL) + ")") === "", "refusal: tLinkCodeFor returns no code");
    const resolved = await ev(t2.dom, "new Promise(function(res){tResolveLinkCode(" + JSON.stringify(shareURL) + ",function(c){res(c);});})");
    ok(resolved === "", "refusal: tResolveLinkCode resolves to no code");
    ok(formPosts() === 0, "refusal: no registry post attempted by the code paths, saw " + formPosts());
    tw.__clipWrites.length = 0;
    ev(t2.dom, "shareCurrentSet()");
    const out = tw.document.getElementById("shareOut");
    if (out) {
      ok(/local use only/.test(out.textContent), "refusal: the share box shows the local use explanation, saw: " + out.textContent.slice(0, 110));
      ok(!/Set code/.test(out.textContent), "refusal: the share box shows no set code");
    } else ok(true, "refusal: share box not part of the exam render (clipboard and post checks below carry the refusal)");
    ok(tw.__clipWrites.length === 0, "refusal: shareCurrentSet wrote nothing to the clipboard, saw " + JSON.stringify(tw.__clipWrites));
    ok(formPosts() === 0, "refusal: shareCurrentSet attempted no registry post");
    const mkStatus = () => ({ textContent: "" });
    const st1 = mkStatus(); tw.__st1 = st1;
    ev(t2.dom, "tCopyLink(false, window.__st1)");
    ok(st1.textContent === ev(t2.dom, "tNoMintText()"), "refusal: student tCopyLink shows the explanation and nothing else");
    const st2 = mkStatus(); tw.__st2 = st2;
    ev(t2.dom, "tCopyLink(true, window.__st2)");
    ok(st2.textContent === ev(t2.dom, "tNoMintText()"), "refusal: teacher tCopyLink shows the explanation and nothing else");
    const st3 = mkStatus(); tw.__st3 = st3;
    ev(t2.dom, "tCopyRecipeLink(window.__st3)");
    ok(st3.textContent === ev(t2.dom, "tNoMintText()"), "refusal: the recipe link shows the explanation and nothing else");
    ok(tw.__clipWrites.length === 0, "refusal: the copy flows wrote nothing to the clipboard");
    const block = ev(t2.dom, "tPrintCodeBlock('exam')");
    ok(block === "", "refusal: the printed set code block is empty for the local course");
    ok(formPosts() === 0, "refusal: the print path attempted no registry post, saw " + formPosts());
    const paperHtml = tw.document.getElementById("printArea") ? tw.document.getElementById("printArea").innerHTML : "";
    ok(!/codebox/.test(paperHtml), "refusal: the composed paper carries no code box");
  }

  /* ---------- part 3: hosted control ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9", {});
    const w = dom.window;
    ok(ev(dom, "window.__COURSE && window.__COURSE.id") === "math-9", "control: hosted Math 9 active");
    ok(ev(dom, "typeof tNoMint === 'function' && tNoMint()") === false, "control: tNoMint() is false for a hosted course");
    ok(ev(dom, "BANK.length") === EXPECTED, "control: hosted bank count matches, saw " + ev(dom, "BANK.length"));
    ok(ev(dom, "document.getElementById('goOnline').hidden") === false, "control: the online practice button is visible on a hosted course");
    ok(ev(dom, "document.getElementById('localPracticeNote').hidden") === true, "control: the practice-off note stays hidden on a hosted course");
    await settle(dom, "online");
    ok(ev(dom, "typeof current !== 'undefined' && current.length > 0"), "control: online practice deals on a hosted course");
    const shareURL = shareURLWithSet(dom);
    ok(/set=/.test(shareURL), "control setup: the hosted share address carries a set token");
    const code = ev(dom, "tLinkCodeFor(" + JSON.stringify(shareURL) + ")");
    ok(/^[A-Z0-9]{6}$/.test(code), "control: tLinkCodeFor mints a six character code, saw " + code);
    const posts = w.__fetchCalls.filter((c) => c.method === "POST").length;
    ok(posts >= 1, "control: the mint posted to the registry, saw " + posts + " posts");
    await settle(dom, "exam");
    const block = ev(dom, "tPrintCodeBlock('exam')");
    ok(/Set code/.test(block) && /codebox/.test(block), "control: the printed set code block renders on a hosted course");
  }

  /* ---------- part 4: the boot-out fix ---------- */
  {
    ok(/<a href="local\.html">&larr; All courses<\/a>/.test(LOCAL), "persistence: local.html's All courses link stays inside local.html");
    ok(/<a href="\.\/">&larr; All courses<\/a>/.test(INDEX), "persistence: index.html's All courses link is unchanged");
    const stage = { course: localCfg, bankText: SAMPLE_BANK };
    const a = await boot("local.html", LOCAL, "course=math-9-local&local=1", { stage });
    ok(ev(a.dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "persistence: the staged course boots from its local address");
    /* The exact navigation that booted Jason out: the Advanced
       Tools switch reloads at settingsToURL() plus teacher=1,
       an address with the course id but no local flag. */
    const advQ = ev(a.dom, "settingsToURL().split('?')[1]") + "&teacher=1&nostart=1";
    ok(!/(^|&)local=1(&|$)/.test(advQ), "persistence setup: the Advanced Tools address carries no local flag, saw " + advQ);
    const b = await boot("local.html", LOCAL, advQ, { stage });
    ok(ev(b.dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "persistence: the Advanced Tools address restores the same local course");
    ok(ev(b.dom, "window.__NOCOURSE === true") === false, "persistence: no course picker after entering Advanced Tools");
    ok(ev(b.dom, "BANK.length") === EXPECTED, "persistence: the local bank is loaded in Advanced Tools");
    await settle(b.dom, "exam");
    ok(ev(b.dom, "!!examState") === true, "persistence: an exam composes in Advanced Tools without re-picking the folder");
    const offQ = ev(b.dom, "settingsToURL().split('?')[1]") + "&nostart=1";
    const c = await boot("local.html", LOCAL, offQ, { stage });
    ok(ev(c.dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "persistence: turning Advanced Tools off keeps the local course");
    ok(ev(c.dom, "document.getElementById('goOnline').hidden") === true, "persistence: practice is still off after the return navigation");
    const d = await boot("local.html", LOCAL, "course=math-9-local", { stage });
    ok(ev(d.dom, "window.__COURSE && window.__COURSE.id") === "math-9-local", "persistence: a bare course address in the same tab restores the staged course");
  }

  /* ---------- part 5: the local set registry ---------- */
  {
    const stage = { course: localCfg, bankText: SAMPLE_BANK, folderName: "SampleFolder" };
    const t5 = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w5 = t5.dom.window;
    await settle(t5.dom, "exam");
    const sig0 = examSig(t5.dom);
    ok(sig0.length > 0, "registry setup: an exam was composed to save");
    ok(await until(() => !!w5.document.getElementById("lregPanel")), "registry: the registry panel appears with a composed set in the teacher view");
    ev(t5.dom, "(function(){var files={};"
      + "files['local-registry.json']=JSON.stringify({entries:[{code:'AAAAAA',description:'Seeded set',courseId:'math-9-local',created:'2026-12-01T00:00:00.000Z',payload:'course=math-9-local&set=p:seed:AAAA'}]});"
      + "window.__mockStore={kind:'folder',files:files,"
      + "readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},"
      + "writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "window.__LOCAL_LOADER._setRegTestStore(window.__mockStore);})()");
    /* Deterministic rolls: tCodeRandom is stubbed so the first
       code rolled is AAAAAA, which the seeded registry already
       holds, so the save must re-roll to BBBBBB. (Stubbing the
       code roller itself, not Math.random: the question
       generators consume Math.random too.) */
    ev(t5.dom, "(function(){var rolls=['AAAAAA','BBBBBB'];window.__rollIdx=0;window.tCodeRandom=function(){return rolls[Math.min(window.__rollIdx++,rolls.length-1)];};})()");
    ev(t5.dom, "document.getElementById('lregDesc').value='Math 2200 Unit 3 Assignment, December 2026'");
    ev(t5.dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /BBBBBB/.test(w5.document.getElementById("lregStatus").textContent)), "registry: the save reports the re-rolled code after the collision");
    const regText = ev(t5.dom, "window.__mockStore.files['local-registry.json']");
    const reg = JSON.parse(regText);
    ok(reg.entries.length === 2, "registry: the saved entry joins the seeded one, saw " + reg.entries.length);
    const saved = reg.entries.filter((e) => e.code === "BBBBBB")[0];
    ok(!!saved, "registry: the new entry carries the re-rolled code BBBBBB");
    ok(saved && saved.description === "Math 2200 Unit 3 Assignment, December 2026", "registry: the description is stored verbatim");
    ok(saved && saved.courseId === "math-9-local", "registry: the entry names the active course");
    ok(saved && !isNaN(Date.parse(saved.created)), "registry: the entry carries an ISO creation date");
    ok(saved && /set=/.test(saved.payload) && /course=math-9-local/.test(saved.payload) && /mode=exam/.test(saved.payload), "registry: the payload is the set's share address");
    ok(w5.__fetchCalls.filter((c) => c.method === "POST" && /docs\.google\.com/.test(c.url)).length === 0, "registry: the save posted nothing to the global registry");
    ok(/Math 2200 Unit 3 Assignment, December 2026/.test(w5.document.getElementById("lregList").textContent), "registry: the saved set is listed in the panel with its description");

    /* Reopening by the code rebuilds the same set, same order.
       Harness note: jsdom executes the bank scripts the loader
       writes with document.write only after the main script has
       run, so the boot dispatch sees an empty bank in the
       harness and the set branch cannot build yet. In a browser
       the written scripts run in parse order, ahead of the
       dispatch, exactly as the hosted bank module does. The
       call below is the dispatch's own call, made once the bank
       has landed, and exercises the identical path. */
    const re = await boot("local.html", LOCAL, saved.payload + "&teacher=1&local=1&lreg=BBBBBB", { stage });
    if (!ev(re.dom, "typeof examState !== 'undefined' && !!examState")) {
      ev(re.dom, "tRebuildFromURL()");
      await new Promise((r) => setTimeout(r, 200));
    }
    ok(await until(() => ev(re.dom, "typeof examState !== 'undefined' && !!examState")), "registry: opening the code rebuilds a set");
    ok(examSig(re.dom) === sig0, "registry: the reopened set is the same questions in the same order");
    ok(await until(() => !!re.dom.window.document.getElementById("lregOpened")), "registry: the registry panel appears on the reopened set");
    const opened = re.dom.window.document.getElementById("lregOpened");
    ok(!!opened && /BBBBBB/.test(opened.textContent) && /opened from this folder's registry/.test(opened.textContent), "registry: the opened set is labelled as coming from this folder's registry");

    /* The same payload in a student context refuses: local
       codes open in the teacher view only. */
    const stu = await boot("local.html", LOCAL, saved.payload + "&local=1", { stage });
    ok(ev(stu.dom, "typeof examState === 'undefined' || !examState"), "registry: a student-context opening of the payload builds no set");
    ok(/Online practice is turned off/.test(stu.dom.window.document.getElementById("session").textContent), "registry: a student-context opening lands on the practice-off explanation");

    /* Registry core units: parse, merge, malformed backup. */
    const pu = ev(t5.dom, "(function(){var L=window.__LOCAL_LOADER;"
      + "var a=L.regParse('{\"entries\":[]}');"
      + "var b=L.regParse('[{\"code\":\"ABC234\",\"description\":\"x\",\"courseId\":\"c\",\"payload\":\"p\"}]');"
      + "var bad=L.regParse('{broken');"
      + "var m=L.regMerge([{code:'ABC234',description:'file',courseId:'c',payload:'p'}],[{code:'ABC234',description:'idb',courseId:'c',payload:'p'},{code:'DEF567',description:'idb2',courseId:'c',payload:'p'}]);"
      + "return {a:a.entries.length,b:b.entries.length,bad:bad.malformed,m:m.map(function(e){return e.code+':'+e.description;}).join(',')};})()");
    ok(pu.a === 0 && pu.b === 1, "registry core: object and array registry forms parse");
    ok(pu.bad === true, "registry core: a malformed registry is flagged, not fatal");
    ok(pu.m === "ABC234:file,DEF567:idb2", "registry core: merge keeps folder entries ahead of browser ones, saw " + pu.m);
    const mal = await ev(t5.dom, "(function(){var files={'local-registry.json':'{broken json'};"
      + "var store={kind:'folder',readFile:function(n){return Promise.resolve(Object.prototype.hasOwnProperty.call(files,n)?files[n]:null);},writeFile:function(n,t){files[n]=t;return Promise.resolve();}};"
      + "return window.__LOCAL_LOADER.regLoadWith(store).then(function(loaded){"
      + "window.__malLoaded=loaded;"
      + "return window.__LOCAL_LOADER.regSaveWith(store,loaded,{code:'XYZ234',description:'Test entry',courseId:'math-9-local',created:'2026-12-09T00:00:00.000Z',payload:'course=math-9-local&set=e:s:AAAA'});"
      + "}).then(function(entries){return {malformed:window.__malLoaded.malformed,before:window.__malLoaded.entries.length,after:entries.length,files:files};});})()");
    ok(mal.malformed === true && mal.before === 0, "registry core: a malformed registry loads as empty");
    const backupKey = Object.keys(mal.files).filter((k) => /^local-registry\.backup-/.test(k))[0];
    ok(!!backupKey && mal.files[backupKey] === "{broken json", "registry core: the malformed file is backed up dated before the save");
    ok(JSON.parse(mal.files["local-registry.json"]).entries[0].code === "XYZ234", "registry core: the fresh registry carries the new entry");

    /* No-handle route honesty: sets are kept in this browser,
       and a save that cannot land says so. */
    const t6 = await boot("local.html", LOCAL, "course=math-9-local&local=1&teacher=1&nostart=1", { stage });
    const w6 = t6.dom.window;
    await settle(t6.dom, "exam");
    ok(await until(() => !!w6.document.getElementById("lregPanel")), "registry fallback: the panel appears on the no-handle route too");
    ev(t6.dom, "document.getElementById('lregListBtn').click()");
    ok(await until(() => { const n = w6.document.getElementById("lregNote"); return n && !n.hidden; }), "registry fallback: the storage note appears");
    ok(/kept in this browser/.test(w6.document.getElementById("lregNote").textContent), "registry fallback: the note says sets are kept in this browser");
    ok(w6.document.getElementById("lregDownload").hidden === false, "registry fallback: the registry download is offered");
    ev(t6.dom, "document.getElementById('lregDesc').value='A set that cannot land'");
    ev(t6.dom, "document.getElementById('lregSaveBtn').click()");
    ok(await until(() => /could not be saved/.test(w6.document.getElementById("lregStatus").textContent)), "registry fallback: a save with nowhere to land reports failure, never success");
  }

  /* ---------- part 6: unlisted notice and manifest helper ---------- */
  {
    const { dom } = await boot("local.html", LOCAL, "", {});
    const w = dom.window;
    const EXTRA_BANK = "E('x-extra-1',1,['1.1'],1,'num',function(){return {prompt:'What is 1 + 1?',type:'num',answer:2,tol:0,solution:'1 + 1 = 2.'};});\n";
    const map6 = { "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK, "bank-extra.js": "/* not a bank */", "local-registry.json": "{}", "notes.txt": "hi" };
    const r6 = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify(map6) + ")");
    ok(JSON.stringify(r6.unlisted) === JSON.stringify(["bank-extra.js"]), "notice: the loader reports the bank file missing from the manifest, saw " + JSON.stringify(r6.unlisted));
    ok(r6.courses.length === 1 && r6.errors.length === 0, "notice: the listed course still loads beside the unlisted file");

    /* Helper compose: unknown fields survive, ids validate,
       an unparseable manifest comes back as a backup. */
    const rawMan = JSON.stringify({ version: 3, owner: "cdli", courses: [{ id: "math-9-local", name: "Mathematics 9 (Local)", shortName: "Math 9 Local", files: ["bank-math-9.js"], summative: true, customKey: "keep-me", units: { "1": "Unit 1" } }] });
    const working = [{ id: "math-9-local", name: "Mathematics 9 (Local)", shortName: "Math 9 Local Renamed", files: ["bank-math-9.js", "bank-extra.js"], summative: true, customKey: "keep-me", units: { "1": "Unit 1" } }];
    const comp = ev(dom, "window.__LOCAL_LOADER.mfCompose(" + JSON.stringify(rawMan) + "," + JSON.stringify(working) + ")");
    ok(comp.ok === true, "helper: compose succeeds, errors " + JSON.stringify(comp.errors));
    const parsed = JSON.parse(comp.json);
    ok(parsed.owner === "cdli" && parsed.version === 3, "helper: unknown top-level fields survive the save");
    ok(parsed.courses[0].customKey === "keep-me" && parsed.courses[0].units["1"] === "Unit 1", "helper: unknown course fields survive the save");
    ok(parsed.courses[0].files.length === 2 && parsed.courses[0].shortName === "Math 9 Local Renamed", "helper: the managed fields are updated");
    ok(parsed.courses[0].summative === true && !("allowCodes" in parsed.courses[0]), "helper: a summative course carries no allowCodes key");
    const compCodes = ev(dom, "window.__LOCAL_LOADER.mfCompose(" + JSON.stringify(rawMan) + ",[{id:'x-1',files:['bank-extra.js'],summative:false,allowCodes:true}])");
    ok(compCodes.ok && JSON.parse(compCodes.json).courses[0].allowCodes === true, "helper: the two-key opt-in writes allowCodes");
    const compDup = ev(dom, "window.__LOCAL_LOADER.mfCompose(" + JSON.stringify(rawMan) + "," + JSON.stringify([working[0], working[0]]) + ")");
    ok(compDup.ok === false && compDup.errors.length >= 1, "helper: duplicate course ids are refused");
    const compBad = ev(dom, "window.__LOCAL_LOADER.mfCompose('{oops'," + JSON.stringify(working) + ")");
    ok(compBad.ok === true && compBad.backup === "{oops", "helper: an unparseable manifest comes back as a backup");
    ok(ev(dom, "window.__LOCAL_LOADER.mfSuggestId('bank-math-2200.js')") === "math-2200", "helper: the suggested id comes from the file name");

    /* End to end: the assembled course loads through the normal
       loader and the unlisted count drops to zero. */
    const map6b = { "manifest.json": comp.json, "bank-math-9.js": SAMPLE_BANK, "bank-extra.js": EXTRA_BANK };
    const r6b = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify(map6b) + ")");
    ok(r6b.courses.length === 1 && r6b.errors.length === 0, "helper: the assembled manifest loads through the normal loader");
    ok(r6b.courses.length === 1 && r6b.courses[0].entryCount === EXPECTED + 1, "helper: the assembled course carries both bank files, entries " + (r6b.courses[0] && r6b.courses[0].entryCount));
    ok(r6b.unlisted.length === 0, "helper: the unlisted count drops to zero after the save");

    /* On the selector itself: the notice names the file, the
       helper lists it, and the no-handle save shows the JSON as
       text with an honest status. */
    ev(dom, "window.__LOCAL_LOADER._renderFromMap(" + JSON.stringify(map6) + ", null, {folderName:'TestFolder'})");
    ok(await until(() => { const u = w.document.getElementById("lfUnlisted"); return u && !u.hidden; }), "notice: the selector shows the unlisted-files notice");
    ok(/bank-extra\.js/.test(w.document.getElementById("lfUnlisted").textContent) && /not in the manifest/.test(w.document.getElementById("lfUnlisted").textContent), "notice: the notice names the file and says it will not load");
    const pk = w.document.getElementById("coursePicker");
    ok(pk.firstElementChild && pk.firstElementChild.classList.contains("pklogo")
      && pk.querySelector("h1").textContent === "CDLI Assessment Builder"
      && Array.from(pk.children).filter((e) => !e.hidden && e.classList.contains("card")).length === 1
      && Array.from(pk.children).filter((e) => !e.hidden && e.classList.contains("card"))[0].id === "localCard",
      "landing: logo and CDLI Assessment Builder header first, the bank folder the only card standing (Jason, Dec 10, 2026)");
    ok(/bank-extra\.js/.test(w.document.getElementById("mhFiles").textContent), "helper: the file list shows the unlisted file");
    ev(dom, "window.__LOCAL_LOADER._mhSetCourses(" + JSON.stringify(working) + ")");
    ev(dom, "window.__LOCAL_LOADER._mhSave()");
    ok(await until(() => w.document.getElementById("mhJson").value.length > 0), "helper fallback: the assembled manifest appears as JSON text");
    const mhParsed = JSON.parse(w.document.getElementById("mhJson").value);
    ok(mhParsed.courses[0].files.indexOf("bank-extra.js") >= 0, "helper fallback: the JSON carries the assembled course");
    ok(/has not been saved for you/.test(w.document.getElementById("mhStatus").textContent), "helper fallback: the status says plainly the file was not saved");
  }

  console.log("check-local-pilot: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
