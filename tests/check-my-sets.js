#!/usr/bin/env node
/* My Sets (Jason, Dec 11, 2026; scope in
   audits/My-Sets-Scope-2026-12-11.md):
     NODE_PATH=$HOME/workspace/physics-2204-review/node_modules node tests/check-my-sets.js

   The fences first, as bytes: the marked hosted block stands
   verbatim once in index.html and no entry point, storage key,
   share-file format, or panel word stands in local.html, so the
   Assessment Builder keeps its own folder registry.

   Then the drawer itself, in real boots. The home panel renders
   empty with its honest limits; storage round-trips, dedupes by
   code without touching the teacher's words, rescues a damaged
   value to a dated key and says so, and survives a store that
   throws on read or write with the failure named in the panel.
   Capture runs through the real machinery, never a stub of it:
   Share this set and both copy-link flavours go through the real
   resolver (the registry fetches are stubbed away, so the resolver
   settles and mints exactly as it does offline), a printed sheet
   and a printed exam record at their mint, a teacher landing
   under ocode records the opened code, the explicit Save button
   records, a plain code open records nothing until Save or Share
   is clicked, the recipe link records nothing ever, and a noMint
   course records nothing at any of those doors.

   The share file is codes and labels only: no questions, tokens,
   addresses, origins, or this browser's dates, private notes only
   when ticked, the how-to line inside. Import reproduces into an
   empty store, merges without ever overwriting (local words stay,
   sharedBy grows, only empty fields fill), skips and counts bad
   codes and unknown courses, caps oversized strings and oversized
   files, refuses a wrong format in plain words, and renders a
   joke script tag as a joke script tag, text in the panel, never
   an element. The panel searches by indicator code, filters by
   course and kind, sorts three ways, renames in place, bulk
   selects and removes, speaks French chrome around an English set
   and English chrome around a French course, and a course page
   links in already filtered. */
const fs = require("fs");
const { JSDOM, VirtualConsole } = require("jsdom");
const ROOT = process.env.HOME + "/workspace/review-app-unified";
const INDEX = fs.readFileSync(ROOT + "/index.html", "utf8");
const LOCAL = fs.readFileSync(ROOT + "/local.html", "utf8");
const SNIPPET = fs.readFileSync(ROOT + "/snippets/mysets.js.txt", "utf8").replace(/\n$/, "");
const KEY = "ra-my-sets-v1";
let pass = 0, fail = 0;
function ok(c, n) { if (c) { pass++; } else { fail++; console.log("FAIL: " + n); } }
const sleep = ms => new Promise(r => setTimeout(r, ms));
const J = x => JSON.parse(JSON.stringify(x));
async function waitFor(fn, label, ms) {
  const end = Date.now() + (ms || 8000);
  while (Date.now() < end) { try { if (fn()) return true; } catch (e) {} await sleep(60); }
  console.log("  (timed out waiting for " + label + ")");
  return false;
}
function makeStorage(seed, opts) {
  const m = Object.assign({}, seed || {});
  opts = opts || {};
  return {
    _m: m,
    getItem: k => { if (opts.throwGet && k === KEY) throw new Error("storage refused"); return k in m ? m[k] : null; },
    setItem: (k, v) => { if (opts.throwSet && k === KEY) throw new Error("QuotaExceededError"); m[k] = String(v); },
    removeItem: k => { delete m[k]; },
    clear: () => { Object.keys(m).forEach(k => delete m[k]); }
  };
}
async function boot(qs, opts) {
  opts = opts || {};
  const vc = new VirtualConsole();
  const dom = new JSDOM(INDEX, {
    url: "file://" + ROOT + "/index.html" + (qs ? (qs.charAt(0) === "#" ? qs : "?" + qs) : ""),
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.HTMLElement.prototype.scrollIntoView = function () {};
      const seed = Object.assign({}, opts.seed || {});
      if (opts.lang) seed["app-lang-v1"] = opts.lang;
      Object.defineProperty(w, "localStorage", { value: makeStorage(seed, opts), configurable: true });
      const sess = makeStorage();
      if (opts.payload) sess.setItem("raCodePayload", JSON.stringify(opts.payload));
      Object.defineProperty(w, "sessionStorage", { value: sess, configurable: true });
      w.__mints = []; w.__clips = []; w.__confirms = [];
      w.fetch = function (url, o) {
        if (String(url).indexOf("1FAIpQLScAk1PB72xGr") >= 0) w.__mints.push(String((o && o.body) || ""));
        return Promise.reject(new Error("fetch stubbed"));
      };
      try {
        Object.defineProperty(w.navigator, "clipboard", {
          value: { writeText: t => { w.__clips.push(String(t)); return Promise.resolve(); } }, configurable: true
        });
      } catch (e) {}
      w.confirm = function (t) { w.__confirms.push(String(t)); return true; };
      w.print = function () {};
      w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder;
    }
  });
  await waitFor(() => dom.window.__MYSETS, "My Sets block", 12000);
  return dom;
}
const ev = (dom, c) => dom.window.eval(c);
const MS = dom => dom.window.__MYSETS;
const sets = dom => J(MS(dom).load().sets);
const codes = dom => sets(dom).map(x => x.code);
const byCode = (dom, c) => sets(dom).filter(x => x.code === c)[0] || null;
const raw = dom => dom.window.localStorage._m[KEY];
const clearSets = dom => { delete dom.window.localStorage._m[KEY]; };
function seedStore(list, extra) {
  return JSON.stringify(Object.assign({ v: 1, sets: list, shareName: "", nudgeDismissed: false }, extra || {}));
}
function entry(over) {
  return Object.assign({
    code: "ABC234", course: "math-9", kind: "online", units: [3], indicators: ["7.2", "7.3"],
    preset: null, testSel: null, count: 12, marks: null, seeded: false, teacherCode: false, origin: "made",
    name: "", description: "", notes: "", sharedBy: [],
    firstSeen: "2026-09-01T12:00:00.000Z", lastUsed: "2026-12-10T12:00:00.000Z", failedOpen: null
  }, over || {});
}
async function bankReady(dom) {
  return waitFor(() => ev(dom, "typeof BANK !== 'undefined' && BANK.length > 0"), "bank", 12000);
}
/* The jsdom dispatch race check-editor-pass.js documents: a page
   that landed nothing re-runs the boot's own dispatch. */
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
function setControl(dom, id, value) {
  const el = dom.window.document.getElementById(id);
  el.value = value;
  el.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
  return el;
}
const rowCodes = dom => Array.from(dom.window.document.querySelectorAll("#mySets .msrow")).map(r => r.dataset.code);
function buttonIn(scope, text) {
  return Array.from(scope.querySelectorAll("button")).filter(b => b.textContent.trim() === text)[0] || null;
}

(async () => {
  /* ---- The byte fence: hosted only, whole ---- */
  ok(INDEX.split(SNIPPET).length - 1 === 1, "fence: the snippet stands verbatim exactly once in index.html");
  ok(INDEX.split("My Sets BEGIN").length - 1 === 1 && INDEX.split("My Sets END").length - 1 === 1,
    "fence: one marked block, both markers");
  ok(LOCAL.indexOf(SNIPPET) < 0, "fence: the snippet bytes are not in local.html");
  ["__MYSETS", "ra-my-sets-v1", "msRenderPanel", "msImportData", "msExportData", "msRecord",
   "msSaveBtn", "msCourseLink", "reviewAppsSets", "My Sets BEGIN", "My Sets", "Mes ensembles",
   "mySets", "msedit", "Save to My Sets"].forEach(t =>
    ok(LOCAL.indexOf(t) < 0, "fence: local.html carries no " + JSON.stringify(t)));

  /* ---- Home, empty, then storage and the file through the API ---- */
  let dom = await boot("", { lang: "en" });
  let d = dom.window.document;
  ok(await waitFor(() => d.getElementById("mySets"), "home panel"), "home: the My Sets panel renders");
  let panel = d.getElementById("mySets");
  ok(/My Sets/.test(panel.querySelector("h2").textContent), "home: the panel is named My Sets");
  ok(/Sets you share, print, or save will collect here, in this browser\. Share a set from any course to start, or import a file a colleague sent you\./.test(panel.textContent),
    "home: the empty state teaches the two ways in");
  ok(/lives in this browser on this computer\. It is not an account and nothing is uploaded\. Clearing site data erases it, and a different browser or computer starts empty\. Export a file to back it up/.test(panel.textContent),
    "home: the honest-limits contract ships with the panel");
  ok(/practice sets/i.test(panel.textContent)
    && /Assessment codes stay in their bank folder/.test(panel.textContent),
    "home: practice sets here, assessment codes named as belonging elsewhere");
  ok(!!d.getElementById("msSearch") && !!d.getElementById("msCourse") && !!d.getElementById("msKind")
    && !!d.getElementById("msSort") && !!buttonIn(panel, "Import a sets file") && !!buttonIn(panel, "Export all"),
    "home: search, course, kind, sort, import and export controls all stand");
  ok(MS(dom).key === KEY && sets(dom).length === 0, "storage: one versioned key, empty to start");

  /* Round trip, dedupe, a new code beside the old. */
  let rec = MS(dom).record("abc 234", { course: "math-9", kind: "online", units: [3], indicators: ["7.2", "7.3"], count: 12 }, "made");
  ok(rec && rec.code === "ABC234", "storage: a spaced lowercase code records normalized");
  ok(JSON.parse(raw(dom)).v === 1 && JSON.parse(raw(dom)).sets.length === 1,
    "storage: the raw value is version 1 with the one set");
  let store = MS(dom).load();
  store.sets[0].name = "Powers review"; store.sets[0].notes = "reteach 7.3";
  store.sets[0].firstSeen = "2026-09-01T12:00:00.000Z"; store.sets[0].lastUsed = "2026-09-01T12:00:00.000Z";
  store.shareName = "J. Counsel";
  ok(MS(dom).save(store) === true && byCode(dom, "ABC234").name === "Powers review"
    && MS(dom).load().shareName === "J. Counsel",
    "storage: words and the remembered share name round-trip");
  MS(dom).record("ABC234", { course: "math-9", kind: "online", units: [3], indicators: ["7.2", "7.3"], count: 14 }, "opened");
  let one = byCode(dom, "ABC234");
  ok(sets(dom).length === 1 && one.count === 14 && one.name === "Powers review" && one.notes === "reteach 7.3"
    && one.firstSeen === "2026-09-01T12:00:00.000Z" && one.lastUsed > one.firstSeen && one.origin === "made",
    "storage: re-recording dedupes, refreshes the set and the date, never the teacher's words, provenance, or first date");
  MS(dom).record("DEF567", { course: "math-9", kind: "online", units: [3], count: 13 }, "made");
  ok(codes(dom).join(",") === "ABC234,DEF567",
    "storage: an edited set's new code stands beside the old, both kept (" + codes(dom) + ")");
  ok(MS(dom).record("ABCI23", { course: "math-9" }, "made") === null
    && MS(dom).record("ABC23", { course: "math-9" }, "made") === null
    && MS(dom).record("GHJ789", { course: "math-9-local" }, "made") === null
    && sets(dom).length === 2,
    "storage: off-alphabet, short, and unknown-course records refuse");
  ok(MS(dom).normalize({ code: "ABC234", course: "math-9", kind: "recipe", count: 9999, units: [3, 3, 99, 1.5], preset: "sideways" }).kind === "online",
    "normalize: there is no recipe kind in version one, an unknown kind lands online");
  let norm = J(MS(dom).normalize({ code: "ABC234", course: "math-9", count: 9999, units: [3, 3, 99, 1.5], preset: "sideways", origin: "stolen" }));
  ok(norm.count === null && norm.units.join(",") === "3" && norm.preset === null && norm.origin === "saved",
    "normalize: insane numbers, units, presets and origins are dropped, not stored");
  ok(MS(dom).scope(entry()) === "Unit 3 · 7.2, 7.3", "scope: a unit and a handful of indicators by code");
  ok(MS(dom).scope(entry({ indicators: ["1.1", "1.2", "1.3", "1.4", "1.5", "1.6"] })) === "Unit 3 · 6 indicators in Unit 3",
    "scope: many indicators collapse to a count");
  ok(MS(dom).scope(entry({ units: [1, 2, 3, 4], indicators: [] })) === "Units 1-4"
    && /Test 2$/.test(MS(dom).scope(entry({ testSel: { unit: 3, test: 2 }, indicators: [] }))),
    "scope: a run of units and a single test read in plain words");

  /* Export: codes and labels, nothing else. */
  dom.window.localStorage._m[KEY] = seedStore([
    entry({ name: "Powers review", description: "Mixed levels.", notes: "SECRETNOTE bombed this", sharedBy: ["Earlier Person"], failedOpen: "2026-12-01T00:00:00.000Z" }),
    entry({ code: "GHJ789", course: "math-3208", kind: "exam", units: [4], indicators: ["3.1", "3.2"], count: 20, marks: 50, name: "Rates exam" })
  ]);
  let exp = J(MS(dom).exportData(null, { sharedBy: "J. Counsel, CDLI", note: "The second one is the hard one." }));
  let expText = JSON.stringify(exp);
  ok(exp.reviewAppsSets === 1 && exp.sharedBy === "J. Counsel, CDLI" && /^\d{4}-\d{2}-\d{2}$/.test(exp.sharedOn)
    && exp.note === "The second one is the hard one." && exp.sets.length === 2,
    "export: version, sharer, date, whole-file note, both sets");
  ok(/Open Review Apps, go to My Sets/.test(exp.howToUse) && /Mes ensembles/.test(exp.howToUse),
    "export: the how-to line travels inside, both languages");
  ok(Object.keys(exp.sets[0]).sort().join(",") === "code,count,course,description,indicators,kind,marks,name,preset,seeded,teacherCode,testSel,units",
    "export: a set carries exactly the label fields (" + Object.keys(exp.sets[0]).sort() + ")");
  ok(expText.indexOf("SECRETNOTE") < 0 && expText.indexOf("firstSeen") < 0 && expText.indexOf("lastUsed") < 0
    && expText.indexOf("2026-09-01") < 0 && expText.indexOf("origin") < 0 && expText.indexOf("failedOpen") < 0
    && expText.indexOf("Earlier Person") < 0 && expText.indexOf("set=") < 0 && expText.indexOf("http") < 0
    && expText.indexOf("prompt") < 0 && expText.indexOf("solution") < 0 && expText.indexOf("token") < 0,
    "export: no private notes, browser dates, provenance, tokens, addresses, or questions");
  ok(MS(dom).exportData(["GHJ789"], {}).sets.length === 1, "export: a chosen subset exports alone");
  let expNotes = J(MS(dom).exportData(null, { sharedBy: "J. Counsel", includeNotes: true }));
  ok(expNotes.sets[0].notes === "SECRETNOTE bombed this",
    "export: private notes travel only when the box is ticked, the backup job");

  /* Import into empty reproduces; into populated, merge never overwrites. */
  clearSets(dom);
  let res = J(MS(dom).importData(expNotes));
  ok(res.added.join(",") === "ABC234,GHJ789" && res.skipped === 0 && res.saved === true,
    "import: an empty store takes the whole file");
  let back = byCode(dom, "ABC234");
  ok(back.course === "math-9" && back.units.join(",") === "3" && back.indicators.join(",") === "7.2,7.3"
    && back.count === 12 && back.name === "Powers review" && back.description === "Mixed levels."
    && back.notes === "SECRETNOTE bombed this" && back.origin === "imported"
    && back.sharedBy.join(",") === "J. Counsel" && byCode(dom, "GHJ789").marks === 50,
    "import: the sets reproduce, as imported, with the sharer attached");

  dom.window.localStorage._m[KEY] = seedStore([
    entry({ name: "Mine", description: "", notes: "my private note", sharedBy: ["First Colleague"] })
  ]);
  res = J(MS(dom).importData({
    reviewAppsSets: 1, sharedBy: "Second Colleague", note: "from the department drive",
    sets: [
      { code: "ABC234", course: "math-9", kind: "online", units: [3], name: "Theirs", description: "Their description.", notes: "their note" },
      { code: "DEF567", course: "math-9", kind: "sheet", units: [1], name: "New to me" }
    ]
  }));
  let merged = byCode(dom, "ABC234");
  ok(res.added.join(",") === "DEF567" && res.already.join(",") === "ABC234" && res.filled === 1
    && res.note === "from the department drive",
    "import: the summary counts added, already here, and the one empty field filled");
  ok(merged.name === "Mine" && merged.notes === "my private note" && merged.description === "Their description."
    && merged.sharedBy.join(",") === "First Colleague,Second Colleague",
    "import: nothing a colleague sends renames your sets; provenance grows, only the empty description fills");
  MS(dom).importData({ reviewAppsSets: 1, sharedBy: "Second Colleague", sets: [{ code: "ABC234", course: "math-9" }] });
  ok(byCode(dom, "ABC234").sharedBy.length === 2 && sets(dom).length === 2,
    "import: importing the same file again gains nothing twice");

  /* Bad entries are skipped and counted, never fatal. */
  res = J(MS(dom).importData({
    reviewAppsSets: 1, sharedBy: "X",
    sets: [
      { code: "KMN234", course: "math-9", kind: "online" },
      { code: "ABCI23", course: "math-9" },
      { code: "SHORT", course: "math-9" },
      { code: "PQR567", course: "math-9-local" },
      { code: "STU789", course: "summative-vault" },
      null,
      { code: "VWX234" }
    ]
  }));
  ok(res.added.join(",") === "KMN234" && res.skipped === 6
    && res.unknownCourses.join(",") === "math-9-local,summative-vault",
    "import: bad codes and unknown courses skip with a count and the names shown, the summative fence doing its quiet work (" + JSON.stringify(res) + ")");
  ok(/not a Review Apps sets file/.test(MS(dom).importData(null).error)
    && /not a Review Apps sets file/.test(MS(dom).importData({ reviewAppsSets: 2, sets: [] }).error)
    && /not a Review Apps sets file/.test(MS(dom).importData({ reviewAppsSets: 1, sets: "nope" }).error)
    && /not a Review Apps sets file/.test(MS(dom).importData({ codes: ["ABC234"] }).error),
    "import: a wrong format gets a plain refusal naming what was expected");

  /* Oversized strings cap; an oversized file caps with the rest counted. */
  clearSets(dom);
  MS(dom).importData({
    reviewAppsSets: 1, sharedBy: "S".repeat(500), note: "N".repeat(5000),
    sets: [{
      code: "ABC234", course: "math-9", name: "A".repeat(900), description: "B".repeat(5000),
      notes: "C".repeat(5000), indicators: Array.from({ length: 300 }, (_, i) => "9." + i + "x".repeat(80)),
      units: Array.from({ length: 40 }, (_, i) => i), count: 99999, marks: -5
    }]
  });
  let big = byCode(dom, "ABC234");
  ok(big.name.length === 160 && big.description.length === 1000 && big.notes.length === 1000
    && big.sharedBy[0].length === 120 && big.indicators.length === 100 && big.indicators[0].length === 40
    && big.units.length === 20 && !big.count && !big.marks,
    "import: every string and list is length-capped, insane numbers dropped (" + JSON.stringify({n:big.name.length,d:big.description.length,notes:big.notes.length,by:big.sharedBy[0].length,inds:big.indicators.length,ind0:big.indicators[0].length,units:big.units.length,count:big.count,marks:big.marks}) + ")");
  clearSets(dom);
  const ALPH = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  const codeOf = n => { let s = ""; for (let i = 0; i < 6; i++) { s = ALPH[n % ALPH.length] + s; n = Math.floor(n / ALPH.length); } return s; };
  res = J(MS(dom).importData({
    reviewAppsSets: 1,
    sets: Array.from({ length: 2005 }, (_, i) => ({ code: codeOf(i + 1), course: "math-9" }))
  }));
  ok(res.added.length === 2000 && res.skipped === 5,
    "import: a file past the cap takes 2000 and counts the rest skipped (" + res.added.length + "/" + res.skipped + ")");

  /* The joke script tag displays as a joke script tag. */
  clearSets(dom);
  MS(dom).importData({
    reviewAppsSets: 1, sharedBy: "<b>Older Brother</b>",
    sets: [{
      code: "ABC234", course: "math-9", units: [3],
      name: "<script>window.__pwned=1<\/script>",
      description: "<img src=x onerror=window.__pwned=2>",
      notes: "<iframe src=//example.invalid></iframe>"
    }]
  });
  MS(dom).renderPanel();
  panel = d.getElementById("mySets");
  ok(!panel.querySelector("script") && !panel.querySelector("img") && !panel.querySelector("iframe")
    && !panel.querySelector("b") && dom.window.__pwned === undefined,
    "import: no script, image, frame, or markup element reaches the panel, nothing ran");
  ok(panel.textContent.indexOf("<script>window.__pwned=1<\/script>") >= 0
    && panel.textContent.indexOf("<img src=x onerror=window.__pwned=2>") >= 0
    && panel.textContent.indexOf("<b>Older Brother</b>") >= 0,
    "import: the strings stand in the panel as literal text");
  dom.window.close();

  /* ---- Corruption: rescued dated, started empty, panel told ---- */
  dom = await boot("", { lang: "en", seed: { [KEY]: "{broken teacher collection" } });
  d = dom.window.document;
  await waitFor(() => d.getElementById("mySets"), "corruption panel");
  const rescueKeys = Object.keys(dom.window.localStorage._m).filter(k => k.indexOf(KEY + "-rescue-") === 0);
  ok(rescueKeys.length === 1 && new RegExp("^" + KEY + "-rescue-\\d{4}-\\d{2}-\\d{2}-\\d{6}$").test(rescueKeys[0])
    && dom.window.localStorage._m[rescueKeys[0]] === "{broken teacher collection",
    "corruption: the damaged text is kept whole under a dated rescue key (" + rescueKeys + ")");
  ok(sets(dom).length === 0 && /could not be read, so My Sets started empty and kept a dated rescue copy/.test(d.getElementById("mySets").textContent),
    "corruption: the drawer starts empty and the panel tells the teacher, never a quiet drop");
  dom.window.close();

  /* ---- A full store, and a store that throws outright ---- */
  dom = await boot("", { lang: "en", throwSet: true, seed: { [KEY]: seedStore([entry({ name: "Kept" })]) } });
  d = dom.window.document;
  await waitFor(() => d.getElementById("mySets"), "full-store panel");
  ok(MS(dom).save(MS(dom).load()) === false, "full store: a refused write reports false, no throw escapes");
  let threw = false;
  try { MS(dom).record("DEF567", { course: "math-9", kind: "online" }, "made"); } catch (e) { threw = true; }
  MS(dom).renderPanel();
  ok(!threw && byCode(dom, "ABC234").name === "Kept" && sets(dom).length === 1,
    "full store: capture survives the refusal and evicts nothing to make room");
  ok(/would not save the list, perhaps because its storage is full or this is a private window\. Export your sets/.test(d.getElementById("msStatus").textContent),
    "full store: the panel says so and points at export, not swallowed");
  dom.window.close();

  dom = await boot("", { lang: "en", throwGet: true, throwSet: true });
  d = dom.window.document;
  ok(await waitFor(() => d.getElementById("mySets"), "private-window panel")
    && sets(dom).length === 0 && /will collect here/.test(d.getElementById("mySets").textContent),
    "private window: reads and writes throwing still renders an honest empty panel");
  dom.window.close();

  /* ---- The panel at work, landed filtered from a course page ---- */
  const seeded = [
    entry({ name: "Zebra review", description: "Powers, mixed." }),
    entry({ code: "DEF567", kind: "sheet", units: [1], indicators: ["3.1"], count: 10, name: "Alpha sheet",
      firstSeen: "2026-11-01T12:00:00.000Z", lastUsed: "2026-11-15T12:00:00.000Z" }),
    entry({ code: "GHJ789", course: "math-3208", kind: "exam", units: [4], indicators: ["3.1", "3.2"], count: 20, marks: 50,
      name: "Rates exam", teacherCode: true, firstSeen: "2026-10-01T12:00:00.000Z", lastUsed: "2026-12-01T12:00:00.000Z" }),
    entry({ code: "KMN234", course: "math-9-fr", units: [2], indicators: [], count: 8, origin: "imported",
      sharedBy: ["Mme Exemple"], firstSeen: "2026-12-05T12:00:00.000Z", lastUsed: "2026-12-05T12:00:00.000Z" })
  ];
  dom = await boot("mysets=math-9#mySets", { lang: "en", seed: { [KEY]: seedStore(seeded) } });
  d = dom.window.document;
  await waitFor(() => d.getElementById("mySets .msrow") || d.querySelector("#mySets .msrow"), "seeded panel");
  ok(d.getElementById("msCourse").value === "math-9" && rowCodes(dom).join(",") === "ABC234,DEF567",
    "panel: the course-page landing arrives filtered to that course, newest used first (" + rowCodes(dom) + ")");
  setControl(dom, "msCourse", "");
  ok(rowCodes(dom).join(",") === "ABC234,KMN234,GHJ789,DEF567",
    "panel: all courses, last used first by default (" + rowCodes(dom) + ")");
  ok(d.getElementById("mySets").textContent.indexOf("Mathématiques 9") >= 0
    && /Shared by Mme Exemple/.test(d.getElementById("mySets").textContent)
    && /ABC 234/.test(d.getElementById("mySets").textContent) && /50 marks/.test(d.getElementById("mySets").textContent),
    "panel: English chrome keeps the French course's own name; spaced codes, marks and provenance show");
  ok(/Teacher link, editing controls on/.test(d.querySelector('.msrow[data-code="GHJ789"]').textContent),
    "panel: a teacher-link code is labelled as one, never passed off as a student code");
  setControl(dom, "msSearch", "7.2");
  ok(rowCodes(dom).join(",") === "ABC234", "panel: search by indicator code finds the set");
  setControl(dom, "msSearch", "ABC 234");
  ok(rowCodes(dom).join(",") === "ABC234", "panel: search by the spaced code as read aloud");
  setControl(dom, "msSearch", "rates");
  ok(rowCodes(dom).join(",") === "GHJ789", "panel: search by the teacher's name for it");
  setControl(dom, "msSearch", "nothingmatches");
  ok(rowCodes(dom).length === 0 && /No saved sets match/.test(d.getElementById("mySets").textContent),
    "panel: a search with no match says so");
  setControl(dom, "msSearch", "");
  setControl(dom, "msKind", "exam");
  ok(rowCodes(dom).join(",") === "GHJ789", "panel: the kind filter finds the exam I made");
  setControl(dom, "msKind", "");
  setControl(dom, "msCourse", "math-3208");
  ok(rowCodes(dom).join(",") === "GHJ789", "panel: the course filter");
  setControl(dom, "msCourse", "");
  setControl(dom, "msSort", "added");
  ok(rowCodes(dom).join(",") === "KMN234,DEF567,GHJ789,ABC234", "panel: sort by date added (" + rowCodes(dom) + ")");
  setControl(dom, "msSort", "name");
  ok(rowCodes(dom).join(",") === "DEF567,GHJ789,KMN234,ABC234", "panel: sort by name, the unnamed under its scope (" + rowCodes(dom) + ")");
  setControl(dom, "msSort", "used");

  const ghjRow = d.querySelector('.msrow[data-code="GHJ789"]');
  const ghjLinks = Array.from(ghjRow.querySelectorAll("a")).map(a => a.getAttribute("href"));
  ok(ghjLinks.some(h => /course=math-3208&codeopen=GHJ789&view=online$/.test(h))
    && ghjLinks.some(h => /course=math-3208&codeopen=GHJ789&view=sheet&teacher=1&ocode=GHJ789$/.test(h))
    && ghjLinks.some(h => /course=math-3208&codeopen=GHJ789&msedit=1$/.test(h)),
    "panel: Online practice and Sheet are the two views of the code, Print or edit carries the edit flag (Dec 16, 2026) (" + ghjLinks + ")");
  buttonIn(d.querySelector('.msrow[data-code="ABC234"]'), "Copy code").click();
  await sleep(60);
  ok(dom.window.__clips[dom.window.__clips.length - 1] === "ABC 234", "panel: Copy code copies the spaced form");

  /* Rename and notes in place, through the real controls. */
  let abcRow = d.querySelector('.msrow[data-code="ABC234"]');
  buttonIn(abcRow, "Name and notes").click();
  const fields = abcRow.querySelectorAll(".msedit input, .msedit textarea");
  ok(fields.length === 3 && /travels in a share file/.test(abcRow.textContent)
    && /stay here unless you choose/.test(abcRow.textContent),
    "panel: name, travelling description, and private notes, each labelled with its fate");
  fields[0].value = "Powers before the test";
  fields[1].value = "Related powers, hard end.";
  fields[2].value = "Grade 9s bombed this, reteach 7.3";
  buttonIn(abcRow, "Save name and notes").click();
  const renamed = byCode(dom, "ABC234");
  ok(renamed.name === "Powers before the test" && renamed.description === "Related powers, hard end."
    && renamed.notes === "Grade 9s bombed this, reteach 7.3"
    && /Powers before the test/.test(d.querySelector('.msrow[data-code="ABC234"]').textContent),
    "panel: the rename lands in storage and on the row");

  buttonIn(d.getElementById("mySets"), "Select all").click();
  ok(Array.from(d.querySelectorAll("#mySets .msTick")).every(t => t.checked)
    && d.querySelectorAll("#mySets .msTick").length === 4, "panel: select all ticks every row");
  buttonIn(d.getElementById("mySets"), "Clear choices").click();
  ok(Array.from(d.querySelectorAll("#mySets .msTick")).every(t => !t.checked), "panel: clear choices unticks them");
  setControl(dom, "msKind", "sheet");
  buttonIn(d.getElementById("mySets"), "Select shown").click();
  buttonIn(d.getElementById("mySets"), "Export chosen sets").click();
  const dialog = d.querySelector("#mySets .msdialog");
  ok(!!dialog && /Export 1 set/.test(dialog.textContent)
    && /1 chosen set has no description yet/.test(dialog.textContent)
    && d.getElementById("msIncludeNotes") && !d.getElementById("msIncludeNotes").checked
    && Array.from(dialog.querySelectorAll("input")).some(i => /Math 9 - DEF567 - \d{4}-\d{2}-\d{2}\.json/.test(i.value)),
    "export dialog: the count, the gentle no-description word, private notes off by default, a plain dated .json name carrying the set code");
  buttonIn(dialog, "Cancel").click();
  buttonIn(d.getElementById("mySets"), "Remove chosen").click();
  ok(sets(dom).length === 3 && !byCode(dom, "DEF567")
    && /Their codes still work for anyone holding them/.test(dom.window.__confirms[dom.window.__confirms.length - 1]),
    "panel: bulk remove takes the chosen only, and says the codes themselves still work");
  dom.window.close();

  /* ---- French chrome around an English set ---- */
  dom = await boot("", { lang: "fr", seed: { [KEY]: seedStore([entry({ name: "Powers review" })]) } });
  d = dom.window.document;
  await waitFor(() => d.querySelector("#mySets .msrow"), "French panel");
  panel = d.getElementById("mySets");
  ok(panel.querySelector("h2").textContent === "Mes ensembles"
    && /Ce n'est pas un compte et rien n'est téléversé/.test(panel.textContent)
    && /Unité 3/.test(panel.textContent) && /Pratique en ligne/.test(panel.textContent),
    "French: chrome, honest limits, scope and kind all follow the teacher");
  ok(/Math 9/.test(panel.textContent) && /Powers review/.test(panel.textContent)
    && !!buttonIn(panel, "Importer un fichier d'ensembles"),
    "French: the English course and the teacher's own name are never translated");
  dom.window.close();

  /* ---- Capture through the real machinery, one course page ---- */
  dom = await boot("course=math-9&teacher=1&nostart=1", { lang: "en" });
  ok(await bankReady(dom), "capture: bank loaded");
  d = dom.window.document;
  const courseLink = d.getElementById("msCourseLink");
  ok(!!courseLink && /\?mysets=math-9#mySets$/.test(courseLink.getAttribute("href") || courseLink.href),
    "capture: the course page links to My Sets already filtered (" + (courseLink && courseLink.href) + ")");
  ev(dom, "setPreset([1]); startOnline();");
  await waitFor(() => d.getElementById("msSaveBtn"), "save button");
  const onlineCount = ev(dom, "current.length");
  const onlineQ = ev(dom, "tShareURL(false).split('?')[1]");
  ok(onlineCount > 0 && sets(dom).length === 0 && !!d.getElementById("msSaveBtn"),
    "capture: dealing a set records nothing; the quiet Save button stands");

  ev(dom, "tCopyRecipeLink(document.getElementById('tStatus')||document.body.appendChild(document.createElement('span')))");
  await sleep(150);
  ok(sets(dom).length === 0 && dom.window.__mints.length === 0,
    "recipes: different questions for everyone has no code and no entry in version one");

  ev(dom, "shareCurrentSet()");
  ok(await waitFor(() => sets(dom).length === 1, "share capture"),
    "capture: Share this set records through the real resolver");
  let shared = sets(dom)[0];
  const shownCode = (d.getElementById("shareOutTop").textContent.match(/([A-Z2-9]{3}) ([A-Z2-9]{3})/) || []).slice(1).join("");
  ok(shared.code === shownCode && shared.course === "math-9" && shared.kind === "online"
    && shared.count === onlineCount && shared.units.join(",") === "1" && shared.origin === "made",
    "capture: the entry is the code on screen, with course, kind, count and scope (" + JSON.stringify(shared) + ")");
  ok(dom.window.__mints.length === 1, "capture: exactly the one real mint behind it");
  ev(dom, "shareCurrentSet()");
  await sleep(200);
  ok(sets(dom).length === 1 && dom.window.__mints.length === 1,
    "capture: sharing the unchanged set again dedupes, no second entry or mint");

  clearSets(dom);
  ev(dom, "window.__st=document.createElement('span'); tCopyLink(false, window.__st)");
  ok(await waitFor(() => sets(dom).length === 1, "student copy capture")
    && sets(dom)[0].code === shared.code && sets(dom)[0].teacherCode === false,
    "capture: Copy link for students records the same code, not flagged teacher");
  clearSets(dom);
  ev(dom, "tCopyLink(true, window.__st)");
  ok(await waitFor(() => sets(dom).length === 1, "teacher copy capture")
    && sets(dom)[0].course === "math-9" && sets(dom)[0].kind === "online" && sets(dom)[0].teacherCode === true,
    "capture: the teacher copy link records too, flagged as a teacher code (" + codes(dom) + ")");
  clearSets(dom);
  d.getElementById("msSaveBtn").click();
  ok(await waitFor(() => sets(dom).length === 1, "explicit save capture"),
    "capture: Save to My Sets on an uncoded set gets its code through Share and records it");

  /* noMint: every door shut, capture behind the guards that exist. */
  clearSets(dom);
  const mintsBefore = dom.window.__mints.length;
  ev(dom, "window.__COURSE.noMint=true");
  ok(MS(dom).record("ABC234", { course: "math-9", kind: "online" }, "made") === null,
    "noMint: the record door itself refuses");
  ev(dom, "shareCurrentSet(); tCopyLink(false, window.__st); tCopyLink(true, window.__st); tCopyRecipeLink(window.__st);");
  d.getElementById("msSaveBtn").click();
  const printRefused = ev(dom, "tPrintCodeBlock('sheet')") === "";
  await sleep(300);
  ok(sets(dom).length === 0 && dom.window.__mints.length === mintsBefore && printRefused,
    "noMint: share, both copies, recipe, Save and the printed block record and mint nothing");
  ev(dom, "window.__COURSE.noMint=false");

  /* Printed sheet, then printed exam, recorded at the mint. */
  ev(dom, "setPreset([1]); startSheet();");
  ok(await waitFor(() => sets(dom).length === 1, "sheet print capture"), "capture: a printed sheet records at its mint");
  let sheetEntry = sets(dom)[0];
  const sheetShown = (d.querySelector("#sheetPrev .codebox .code") || {}).textContent;
  ok(sheetEntry.kind === "sheet" && sheetEntry.course === "math-9"
    && sheetEntry.count === ev(dom, "sheetState.items.length")
    && (!sheetShown || sheetShown.replace(/\s+/g, "") === sheetEntry.code),
    "capture: the sheet entry is the printed code with its question count (" + JSON.stringify(sheetEntry) + ")");
  const sheetQ = ev(dom, "tShareURL(false).split('?')[1]");
  ev(dom, "renderSheet()");
  await sleep(200);
  ok(sets(dom).length === 1, "capture: re-rendering the sheet dedupes");
  clearSets(dom);
  ev(dom, "setPreset(window.__COURSE.allUnits?window.__COURSE.allUnits.slice():Object.keys(UNITS).map(Number)); startExam();");
  ok(await waitFor(() => sets(dom).length === 1, "exam print capture", 12000), "capture: a printed exam records at its mint");
  const examEntry = sets(dom)[0];
  ok((examEntry.kind === "exam" || examEntry.kind === "test") && examEntry.count > 0 && examEntry.marks > 0,
    "capture: the exam entry carries its count and its marks (" + JSON.stringify(examEntry) + ")");
  dom.window.close();

  /* ---- A plain code open: nothing until the person asks ---- */
  const arrival = onlineQ + "&via=code";
  dom = await boot(arrival, { lang: "en", payload: { code: "ABCDEF", q: arrival } });
  await settle(dom);
  d = dom.window.document;
  await waitFor(() => d.getElementById("msSaveBtn"), "opened save button");
  await sleep(800);   /* past the landing poll: it must find no teacher signal */
  ok(ev(dom, "current && current.length") > 0 && sets(dom).length === 0,
    "plain open: the set is on screen and My Sets is still empty, shared devices stay clean");
  d.getElementById("msSaveBtn").click();
  await sleep(120);
  ok(codes(dom).join(",") === "ABCDEF" && sets(dom)[0].origin === "saved" && sets(dom)[0].course === "math-9",
    "plain open: one click on Save records exactly the opened code, as saved");
  clearSets(dom);
  (d.getElementById("shareSetBtnTop") || d.getElementById("shareSetBtn")).click();
  await sleep(200);
  ok(codes(dom).join(",") === "ABCDEF" && sets(dom)[0].origin === "opened" && dom.window.__mints.length === 0,
    "plain open: Share on the unchanged opened set records that very code, minting nothing");
  /* A fresh deal is a different set: Save must not re-record the
     code the page arrived under. */
  const fpBefore = ev(dom, "tSetFingerprint()");
  (d.getElementById("againBtnTop") || d.getElementById("againBtn")).click();
  await waitFor(() => d.getElementById("msSaveBtn") && ev(dom, "tSetFingerprint()") !== fpBefore, "fresh deal");
  d.getElementById("msSaveBtn").click();
  const freshSaved = await waitFor(() => sets(dom).length === 2, "fresh set saved beside the opened one", 6000);
  ok(freshSaved && codes(dom).indexOf("ABCDEF") >= 0,
    "plain open: after New set of questions, Save records the new set's own code beside the opened one (have " + codes(dom) + ")");
  dom.window.close();

  /* ---- The teacher landing under ocode ---- */
  dom = await boot(sheetQ + "&teacher=1&ocode=GHJKMN", { lang: "en" });
  await settle(dom);
  d = dom.window.document;
  ok(await waitFor(() => sets(dom).length === 1, "teacher landing capture"),
    "teacher link: landing with the editing controls records without being asked");
  const landed = sets(dom)[0];
  ok(landed.code === "GHJKMN" && landed.origin === "opened" && landed.course === "math-9"
    && dom.window.__mints.length === 0,
    "teacher link: the opened code itself, as opened, nothing minted (" + JSON.stringify(landed) + ")");
  await sleep(700);
  ok(sets(dom).length === 1, "teacher link: the landing poll records it once, not once a tick");
  dom.window.close();

  console.log("check-my-sets: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("HARNESS ERROR: " + (e && e.stack || e)); process.exit(2); });
