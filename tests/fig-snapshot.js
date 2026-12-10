#!/usr/bin/env node
/* Seeded figure deal-sweep snapshot tool (diagram builder promotion,
   Dec 10, 2026). Loads each bank exactly as the load gates do: the
   shell helper block (the <script> in index.html carrying
   "function mcq") plus the assembled banks/<course>.js, in a fresh
   vm context per course, with window.__COURSE set from courses.js.
   Every entry is dealt N times, each deal seeded deterministically
   through the shell's own withSeed("figsnap|<course>|<id>|<i>"), so
   a rerun on unchanged code is byte-identical and a refactor that
   changes any figure, prompt, option or key shows up as a diff.

   Usage:
     node tests/fig-snapshot.js --out fig-snapshots/baseline
         [--n 60] [--courses math-9,physics-2204] [--shell index.html]
     node tests/fig-snapshot.js --diff fig-snapshots/baseline fig-snapshots/after
         [--show 3]   (print up to 3 example changed figures per entry)

   Snapshot layout: one <course>.jsonl.gz per course, one JSON row
   per deal: {id, i, fig (sha1 or null), q (sha1 of the whole
   question object with figure removed), figure (full SVG/img string
   or null), err?}. Plus _meta.json (courses, n, entry and deal
   counts, errors). Snapshots are local proof, never pushed.

   Limits, honestly: 60 deals can miss a rare variant branch (the
   inventory measured 87 of 1,684 English figure entries showing a
   figure on some deals only), so this proves the deals it dealt,
   not every reachable figure. Raise --n for a touched bank when a
   branch is rare. Generators must draw randomness only from
   Math.random (withSeed swaps it); a grep on Dec 10, 2026 found no
   Date.now / new Date in any assembled bank, and PED64 (bio-3201)
   takes Math.random as its RNG argument, so it seeds too. Anything
   reading the clock, localStorage or the network at deal time would
   not reproduce and would show up as a rerun diff. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"),
      crypto = require("crypto"), zlib = require("zlib");
const ROOT = path.join(__dirname, "..");
const sha1 = s => crypto.createHash("sha1").update(s).digest("hex").slice(0, 16);

function stable(v) {
  if (v === null || typeof v !== "object") return JSON.stringify(v === undefined ? null : v);
  if (Array.isArray(v)) return "[" + v.map(stable).join(",") + "]";
  return "{" + Object.keys(v).sort().map(k =>
    JSON.stringify(k) + ":" + (typeof v[k] === "function" ? '"<fn>"' : stable(v[k]))).join(",") + "}";
}

function helperBlock(shellFile) {
  const html = fs.readFileSync(shellFile, "utf8");
  const blocks = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const b = blocks.find(x => x.includes("function mcq"));
  if (!b) throw new Error("helper block not found in " + shellFile);
  return b.replace(/"use strict";/g, "");
}

function loadCourse(course, helpers) {
  const ctx = { console, window: {}, navigator: { language: "en", languages: ["en"] } };
  ctx.window.localStorage = { getItem: () => null, setItem: () => {} };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, "courses.js"), "utf8"), ctx, { filename: "courses.js" });
  const C = ctx.window.COURSES[course];
  if (!C) throw new Error("course not in courses.js: " + course);
  ctx.window.__COURSE = C;
  vm.runInContext(helpers, ctx, { filename: "shell-helpers" });
  /* The shell's own bank loader E, verbatim shape (index.html bank block). */
  vm.runInContext(
    "var BANK=[];\n" +
    "function E(id,unit,indicators,level,kind,gen,hints){var e={id:id,unit:unit,indicators:indicators,level:level,kind:kind,gen:gen};if(hints){e.hint1=hints[0]||\"\";e.hint2=hints[1]||\"\";}BANK.push(e);}",
    ctx, { filename: "loader" });
  vm.runInContext(fs.readFileSync(path.join(ROOT, "banks", C.bankFile), "utf8"), ctx, { filename: C.bankFile });
  return ctx;
}

function snapshot(outDir, n, courses, shellFile) {
  const helpers = helperBlock(shellFile);
  fs.mkdirSync(outDir, { recursive: true });
  const meta = { n, shell: path.basename(shellFile), courses: {}, errors: [] };
  for (const course of courses) {
    const ctx = loadCourse(course, helpers);
    const rows = [];
    let figs = 0, errs = 0;
    for (const e of ctx.BANK) {
      for (let i = 0; i < n; i++) {
        let row;
        try {
          const q = ctx.withSeed("figsnap|" + course + "|" + e.id + "|" + i, () => e.gen());
          const figure = q && q.figure != null ? String(q.figure) : null;
          const rest = Object.assign({}, q); delete rest.figure;
          row = { id: e.id, i, fig: figure === null ? null : sha1(figure), q: sha1(stable(rest)), figure };
          if (figure !== null) figs++;
        } catch (err) {
          errs++;
          row = { id: e.id, i, fig: null, q: null, figure: null, err: String(err && err.message || err) };
          if (meta.errors.length < 50) meta.errors.push(course + " " + e.id + " deal " + i + ": " + row.err);
        }
        rows.push(JSON.stringify(row));
      }
    }
    fs.writeFileSync(path.join(outDir, course + ".jsonl.gz"),
      zlib.gzipSync(rows.join("\n") + "\n", { level: 6 }));
    meta.courses[course] = { entries: ctx.BANK.length, deals: rows.length, figureDeals: figs, errors: errs };
    console.log(course + ": " + ctx.BANK.length + " entries, " + rows.length + " deals, " +
      figs + " figure deals, " + errs + " errors");
  }
  fs.writeFileSync(path.join(outDir, "_meta.json"), JSON.stringify(meta, null, 1) + "\n");
  console.log("wrote " + outDir);
}

function readSnap(dir, course) {
  const f = path.join(dir, course + ".jsonl.gz");
  if (!fs.existsSync(f)) return null;
  return zlib.gunzipSync(fs.readFileSync(f)).toString("utf8").trim().split("\n").filter(Boolean).map(l => JSON.parse(l));
}

function diff(aDir, bDir, show) {
  const courses = fs.readdirSync(aDir).filter(f => f.endsWith(".jsonl.gz")).map(f => f.replace(".jsonl.gz", "")).sort();
  let totalFig = 0, totalQ = 0, changedEntries = [];
  for (const course of courses) {
    const A = readSnap(aDir, course), B = readSnap(bDir, course);
    if (!B) { console.log(course + ": MISSING in " + bDir); totalFig++; continue; }
    const bMap = new Map(B.map(r => [r.id + "|" + r.i, r]));
    const per = {};
    for (const a of A) {
      const b = bMap.get(a.id + "|" + a.i);
      if (!b) { (per[a.id] = per[a.id] || { fig: 0, q: 0, missing: 0, ex: [] }).missing++; continue; }
      if (a.fig !== b.fig || a.q !== b.q || (a.err || null) !== (b.err || null)) {
        const p = per[a.id] = per[a.id] || { fig: 0, q: 0, missing: 0, ex: [] };
        if (a.fig !== b.fig) p.fig++;
        if (a.q !== b.q) p.q++;
        if ((a.err || null) !== (b.err || null)) p.err = (a.err || "-") + " -> " + (b.err || "-");
        if (p.ex.length < show && a.fig !== b.fig) p.ex.push({ i: a.i, before: a.figure, after: b.figure });
      }
    }
    const aKeys = new Set(A.map(r => r.id + "|" + r.i));
    const extra = B.filter(r => !aKeys.has(r.id + "|" + r.i)).length;
    const ids = Object.keys(per);
    const figDeals = ids.reduce((s, id) => s + per[id].fig, 0);
    const qDeals = ids.reduce((s, id) => s + per[id].q, 0);
    totalFig += figDeals; totalQ += qDeals;
    console.log(course + ": " + A.length + " deals, " + ids.length + " changed entries, " +
      figDeals + " figure-changed deals, " + qDeals + " question-changed deals" +
      (extra ? ", " + extra + " extra deals in B" : ""));
    for (const id of ids) {
      const p = per[id];
      changedEntries.push(course + "/" + id);
      console.log("  " + id + ": fig " + p.fig + ", q " + p.q + (p.missing ? ", missing " + p.missing : "") + (p.err ? ", err " + p.err : ""));
      for (const ex of p.ex) {
        console.log("    deal " + ex.i + " before: " + String(ex.before).slice(0, 300));
        console.log("    deal " + ex.i + " after:  " + String(ex.after).slice(0, 300));
      }
    }
  }
  console.log("TOTAL: " + changedEntries.length + " changed entries, " + totalFig +
    " figure-changed deals, " + totalQ + " question-changed deals");
  return changedEntries.length;
}

const args = process.argv.slice(2);
const opt = (name, dflt) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : dflt; };
if (args[0] === "--diff") {
  process.exit(diff(path.resolve(ROOT, args[1]), path.resolve(ROOT, args[2]), +(opt("--show", 0))) ? 1 : 0);
} else {
  const out = opt("--out", null);
  if (!out) { console.error("need --out <dir> or --diff <a> <b>"); process.exit(2); }
  const all = fs.readdirSync(path.join(ROOT, "banks")).filter(f => f.endsWith(".js")).map(f => f.slice(0, -3)).sort();
  const courses = opt("--courses", null) ? opt("--courses").split(",") : all;
  snapshot(path.resolve(ROOT, out), +(opt("--n", 60)), courses,
    path.resolve(ROOT, opt("--shell", "index.html")));
}
