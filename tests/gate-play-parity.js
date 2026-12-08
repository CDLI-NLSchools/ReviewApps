/* Parity gate for play.html, the Review Apps set player
   (December 8, 2026).

   The player's promise is that a set rebuilds in play.html
   exactly as it rebuilds in index.html for the same set code:
   same bank entries, same variant instances, same option order,
   in order. This gate proves it against the app itself. For each
   sampled registry code it boots index.html through the app's
   own cold code-open route (?course=...&codeopen=CODE, with the
   registry snapshot served locally and the registry sheet made
   to miss, so the snapshot is the resolver on both sides), reads
   the dealt set out of the shell's `current`, then boots
   play.html with ?set=CODE under the same fetch stub and reads
   the player's dealt set. The two serializations must match
   item for item.

   The serializer uses the shell's own tRawQ (present in both
   pages), so it compares prompt, type, solution, options and
   their order, correct index, numeric answer and tolerance,
   accepted text answers, answer text, self-check flag and the
   figure string, plus the entry id, the per-option feedback and
   the bimodal stripped flag.

   Sample (13 real codes from code-registry.json):
     SMP47J  math-2201  token p   stream tokens, figure, PK entries
     ESQ4CQ  math-2201  token p   raw (frozen) tokens, no split counts
     3WD2RE  math-2201  token e   exam set as practice: mc, num,
                                  short text and prose text, figure
     2DUDRE  math-2201  token s   sheet set as practice, 18 questions,
                                  one entry twice in the set
     25BBYD  sci-1206   token e   prose text questions, figure
     27YHXX  bio-3201   token s   raw (frozen) tokens
     4E5B5W  sci-7-fr   token e   French token set
     QNZ9Z4  math-8     seed      legacy omc/ofi split, pkin=1, mode=exam
     P26JFK  math-9     seed      omc/onum/owr split, pkin=1, indicators
     4Q5P8G  math-2201  seed      plain count draw (no split), mode=exam
     BAFUDH  math-2201  seed      legacy split, mode=sheet
     APM7ME  sci-7-fr   seed      legacy split, French, mode=sheet
     CW6REY  sci-9      seed      plain count draw, chk=end, no mode

   Run: NODE_PATH=<workspace>/node_modules node tests/gate-play-parity.js
   (jsdom is the only dependency.) */
"use strict";
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = path.join(__dirname, "..");
const REGISTRY = JSON.parse(fs.readFileSync(path.join(ROOT, "code-registry.json"), "utf8"));
const SAMPLE = ["SMP47J", "ESQ4CQ", "3WD2RE", "2DUDRE", "25BBYD", "27YHXX", "4E5B5W",
  "QNZ9Z4", "P26JFK", "4Q5P8G", "BAFUDH", "APM7ME", "CW6REY"];

let passed = 0, failed = 0;
function ok(cond, label, extra) {
  if (cond) { passed++; console.log("  PASS", label); }
  else { failed++; console.log("  FAIL", label, extra ? ":: " + extra : ""); }
}
function fetchStub(w) {
  if (w.Element && !w.Element.prototype.scrollIntoView) w.Element.prototype.scrollIntoView = function () {};
  w.fetch = function (url) {
    const u = String(url);
    if (u.indexOf("code-registry.json") >= 0) {
      return Promise.resolve({ ok: true, json: () => Promise.resolve(REGISTRY), text: () => Promise.resolve(JSON.stringify(REGISTRY)) });
    }
    if (u.indexOf("gviz") >= 0) {
      return Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve("not a sheet") });
    }
    return Promise.resolve({ ok: true, json: () => Promise.resolve({}), text: () => Promise.resolve("") });
  };
}
function loadPage(file, query) {
  const html = fs.readFileSync(path.join(ROOT, file), "utf8");
  const dom = new JSDOM(html, {
    url: "file://" + path.join(ROOT, file) + query,
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    beforeParse(w) { fetchStub(w); }
  });
  return dom;
}
function waitFor(fn, ms, label) {
  return new Promise((resolve, reject) => {
    const t0 = Date.now();
    (function poll() {
      let v = false;
      try { v = fn(); } catch (e) { v = false; }
      if (v) return resolve(v);
      if (Date.now() - t0 > ms) return reject(new Error("timeout waiting for " + label));
      setTimeout(poll, 150);
    })();
  });
}
const SERIALIZE = `(function(){
  var items = (typeof current!=="undefined" && current) ? current : (window.__play && window.__play.items);
  if(!items) return null;
  return JSON.stringify(items.map(function(q){
    return {id:q._entry?q._entry.id:null, raw:tRawQ(q), fb:q.fb||null, stripped:!!q.stripped, selfCheck:!!q.selfCheck};
  }));
})()`;

async function appSetFor(code, course) {
  const dom = loadPage("index.html", "?course=" + encodeURIComponent(course) + "&codeopen=" + code);
  try {
    await waitFor(() => {
      const w = dom.window;
      return w.eval("typeof current!=='undefined' && current && current.length>0");
    }, 25000, "index.html current for " + code);
    return dom.window.eval(SERIALIZE);
  } finally { dom.window.close(); }
}
async function playerSetFor(code) {
  const dom = loadPage("play.html", "?set=" + code);
  try {
    await waitFor(() => {
      const w = dom.window;
      return w.eval("!!(window.__play && window.__play.items && window.__play.items.length>0)");
    }, 25000, "play.html set for " + code);
    return dom.window.eval(SERIALIZE);
  } finally { dom.window.close(); }
}

(async () => {
  console.log("gate-play-parity: play.html rebuilds match index.html, code by code");
  for (const code of SAMPLE) {
    const addr = REGISTRY.codes[code];
    if (!addr) { ok(false, code + " present in registry"); continue; }
    const course = new URLSearchParams(addr).get("course");
    const kind = new URLSearchParams(addr).get("set") ? "token" : "seed";
    let appJson, playJson;
    try { appJson = await appSetFor(code, course); }
    catch (e) { ok(false, code + " (" + course + ", " + kind + ") app rebuild", e.message); continue; }
    try { playJson = await playerSetFor(code); }
    catch (e) { ok(false, code + " (" + course + ", " + kind + ") player rebuild", e.message); continue; }
    const a = JSON.parse(appJson), b = JSON.parse(playJson);
    const label = code + " (" + course + ", " + kind + ", " + a.length + " questions: " +
      a.map(q => q.raw.t).join("/") + ")";
    if (appJson === playJson) { ok(true, label + " identical"); continue; }
    let detail = "lengths app=" + a.length + " play=" + b.length;
    const n = Math.min(a.length, b.length);
    for (let i = 0; i < n; i++) {
      if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) {
        detail += "; first difference at question " + (i + 1) + ": app id=" + a[i].id + " play id=" + b[i].id;
        if (a[i].id === b[i].id) {
          const ka = Object.keys(a[i].raw), kb = Object.keys(b[i].raw);
          for (const k of ka) if (JSON.stringify(a[i].raw[k]) !== JSON.stringify(b[i].raw[k])) detail += "; field " + k + " differs";
          if (JSON.stringify(a[i].fb) !== JSON.stringify(b[i].fb)) detail += "; fb differs";
          if (a[i].stripped !== b[i].stripped) detail += "; stripped differs";
        }
        break;
      }
    }
    ok(false, label, detail);
  }
  console.log("gate-play-parity:", passed, "passed,", failed, "failed");
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error("gate-play-parity crashed:", e); process.exit(2); });
