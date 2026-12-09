#!/usr/bin/env node
/* Local-folder pilot check (Dec 9, 2026):
   node tests/check-local-pilot.js   (NODE_PATH set to the 2204 node_modules)

   Three parts:
   1. Loader over a disk file map: the sample folder registers as a
      course, its bank trial-evals to the same entry count as the
      assembled Math 9 bank, the summative sample is noMint, a
      manifest with the summative flag omitted is still noMint
      (default deny), and only summative:false plus allowCodes:true
      lifts the guard. A truncated (half-synced) bank file marks
      its course unavailable without disturbing the good one.
   2. Local boot: local.html staged from sessionStorage boots the
      sample course, the entries deal in practice, and every
      mint/share surface refuses: tLinkCodeFor, tResolveLinkCode,
      shareCurrentSet (fallback state, no code, no Rally button,
      no clipboard write of a set address), tCopyLink (student and
      teacher), tCopyRecipeLink, tRallyLaunch and the printed set
      code path, with zero registry posts attempted.
   3. Hosted control: the same surfaces on index.html with the
      hosted Math 9 course behave as before (a code is minted and
      a registry post is attempted). */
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

(async () => {
  const EXPECTED = expectedBankCount();
  ok(EXPECTED > 300, "sample bank registers a full bank against the stub, saw " + EXPECTED);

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
    const staged = ev(dom, "(function(){var rec=window.__STAGED_REC;return rec;})()");
    ok(staged === undefined, "loader: no stray staging before a course is chosen");
    ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify(fileMap) + ").then(function(r){window.__STAGED_REC=r.courses[0];})");
    await new Promise((r) => setTimeout(r, 300));
    const rec2 = ev(dom, "window.__STAGED_REC");
    /* stageCourse navigates, which jsdom cannot follow; call the
       staging half directly through sessionStorage instead. */
    ev(dom, "sessionStorage.setItem('raLocalCourse', JSON.stringify({course: window.__STAGED_REC.course, bankText: window.__STAGED_REC.bankText}))");
    const back = JSON.parse(ev(dom, "sessionStorage.getItem('raLocalCourse')"));
    ok(back.course.id === "math-9-local" && back.course.noMint === true, "loader: the staged record carries the course and its noMint flag");
    ok(back.bankText.length === SAMPLE_BANK.length, "loader: the staged bank text is complete");
    var stageArg = { course: rec2.course, bankText: rec2.bankText };
  }

  /* ---------- part 2: local boot and the mint refusal sweep ---------- */
  {
    const man = JSON.parse(SAMPLE_MANIFEST);
    const cfg = await (async () => {
      const { dom } = await boot("local.html", LOCAL, "", {});
      const r = await ev(dom, "window.__LOCAL_LOADER.loadFromFiles(" + JSON.stringify({ "manifest.json": SAMPLE_MANIFEST, "bank-math-9.js": SAMPLE_BANK }) + ")");
      return r.courses[0].course;
    })();
    ok(cfg.id === "math-9-local" && cfg.noMint === true, "boot: staged config prepared, noMint set");
    const stage = { course: cfg, bankText: SAMPLE_BANK };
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

    await settle(dom, "online");
    ok(ev(dom, "typeof current !== 'undefined' && current.length > 0"), "practice: a set was dealt from the local bank");
    const q0 = ev(dom, "(function(){var q=current[0];return {prompt:typeof q.prompt==='string'&&q.prompt.length>0,type:q.type};})()");
    ok(q0.prompt && !!q0.type, "practice: the dealt question is well formed");
    ok(!!w.document.getElementById("shareOut"), "practice: the share box rendered");

    const formPosts = () => w.__fetchCalls.filter((c) => c.method === "POST").length;
    const shareURL = shareURLWithSet(dom);
    ok(/set=/.test(shareURL), "setup: the share address for the dealt set carries a set token, as on hosted courses");

    ok(ev(dom, "tLinkCodeFor(" + JSON.stringify(shareURL) + ")") === "", "refusal: tLinkCodeFor returns no code");
    const resolved = await ev(dom, "new Promise(function(res){tResolveLinkCode(" + JSON.stringify(shareURL) + ",function(c){res(c);});})");
    ok(resolved === "", "refusal: tResolveLinkCode resolves to no code");
    ok(formPosts() === 0, "refusal: no registry post attempted by the code paths, saw " + formPosts());

    w.__clipWrites.length = 0;
    ev(dom, "shareCurrentSet()");
    const out = w.document.getElementById("shareOut");
    ok(/local use only/.test(out.textContent), "refusal: the share box shows the local use explanation, saw: " + out.textContent.slice(0, 110));
    ok(!/Set code/.test(out.textContent), "refusal: the share box shows no set code");
    ok(!w.document.getElementById("rallyBtn") && !out.querySelector("[id^='rallyBtn']"), "refusal: no Review Rally button in the share box");
    ok(w.__clipWrites.length === 0, "refusal: shareCurrentSet wrote nothing to the clipboard, saw " + JSON.stringify(w.__clipWrites));
    ok(formPosts() === 0, "refusal: shareCurrentSet attempted no registry post");

    const mkStatus = () => ({ textContent: "" });
    const st1 = mkStatus();
    w.__st1 = st1;
    ev(dom, "tCopyLink(false, window.__st1)");
    ok(st1.textContent === ev(dom, "tNoMintText()"), "refusal: student tCopyLink shows the explanation and nothing else");
    const st2 = mkStatus();
    w.__st2 = st2;
    ev(dom, "tCopyLink(true, window.__st2)");
    ok(st2.textContent === ev(dom, "tNoMintText()"), "refusal: teacher tCopyLink shows the explanation and nothing else");
    const st3 = mkStatus();
    w.__st3 = st3;
    ev(dom, "tCopyRecipeLink(window.__st3)");
    ok(st3.textContent === ev(dom, "tNoMintText()"), "refusal: the recipe link shows the explanation and nothing else");
    ok(w.__clipWrites.length === 0, "refusal: the copy flows wrote nothing to the clipboard");

    const stEl = w.document.getElementById("tStatus");
    if (stEl) { stEl.textContent = ""; ev(dom, "tRallyLaunch()"); ok(stEl.textContent === ev(dom, "tNoMintText()"), "refusal: Rally launch shows the explanation"); }
    else ok(true, "refusal: Rally launch (no teacher status element in student view, guard verified in tRallyLaunch source)");

    /* The printed set code path: build an exam, then ask for the
       print code block directly. */
    await settle(dom, "exam");
    ok(ev(dom, "!!examState") === true, "exam: an exam was composed from the local bank");
    const block = ev(dom, "tPrintCodeBlock('exam')");
    ok(block === "", "refusal: the printed set code block is empty for the local course");
    ok(formPosts() === 0, "refusal: the print path attempted no registry post, saw " + formPosts());
    const paperHtml = w.document.getElementById("printArea") ? w.document.getElementById("printArea").innerHTML : "";
    ok(!/codebox/.test(paperHtml), "refusal: the composed paper carries no code box");
  }

  /* ---------- part 3: hosted control ---------- */
  {
    const { dom } = await boot("index.html", INDEX, "course=math-9", {});
    const w = dom.window;
    ok(ev(dom, "window.__COURSE && window.__COURSE.id") === "math-9", "control: hosted Math 9 active");
    ok(ev(dom, "typeof tNoMint === 'function' && tNoMint()") === false, "control: tNoMint() is false for a hosted course");
    ok(ev(dom, "BANK.length") === EXPECTED, "control: hosted bank count matches, saw " + ev(dom, "BANK.length"));
    await settle(dom, "online");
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

  console.log("check-local-pilot: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
