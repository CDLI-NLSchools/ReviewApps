#!/usr/bin/env node
/* Right-angle mark check (Dec 8, 2026, Jason's ruling): triDraw draws
   the standard small square at any vertex whose two drawn sides are
   perpendicular (cosine at the vertex under 0.01 on the drawn points),
   with o.ra as a caller override. Before this change no triangle figure
   anywhere carried the mark: the Math 2201 entry u1-pk-hypotenuse-pick
   ("Which side is the hypotenuse?", triangle TVR) showed a bare corner
   at the right angle in both the app and play.html.
   This check asserts, in the shipped shell:
     1. Unit geometry through triSVG / triAngSVG: exact triples and a
        90-degree angle build carry exactly one mark, at the vertex
        opposite the hypotenuse; non-right triangles (including one a
        single degree off, 89 degrees) carry none; o.ra forces marks;
        the square's leg is 11 units, capped at a fifth of the shorter
        adjacent side on a skinny triangle.
     2. The TVR family end to end: a deterministic rotated triSVG render in
        the SMP47J question's own shape, plus every generated instance
        of u1-pk-hypotenuse-pick and u1-pk-role-from-diagram (all of
        them right triangles by construction), carries exactly one mark
        at the vertex opposite the longest drawn side.
     3. A sweep of generated figures across math-2201, math-1201,
        math-8, math-3200 and math-9: for every figure drawn by triDraw (a
        class="tri" polygon with no cevian or second-triangle lines;
        splitTriSVG / chainTriSVG / twoTriSVG draw their own polygons
        and are counted separately, out of scope), the mark is present
        exactly when the drawn triangle is right, judged independently
        from the rounded polygon points in the SVG (right: min |cos|
        under 0.004; not right: over 0.02; between: grey, skipped).
     4. Before/after, only when BEFORE_HTML names a same-directory copy
        of the pre-change shell: non-right triSVG output is byte
        identical, right output differs only by the inserted polyline,
        and the pre-change shell marks nothing.
     5. Suppression (Dec 8, 2026, Jason's follow-up ruling): o.nora
        keeps the mark off figures whose question asks the student to
        decide the very fact the mark states: the converse-of-Pythagoras
        "Is it a right triangle?" entries (the mark, or its absence, is
        the answer), entries asking for the measure of the angle at the
        vertex that would be marked, and the rightness-claim entry.
        A second follow-up ruling the same day extends suppression to
        the sine-law family (u1-sine-angle, u1-sail-angle,
        u1-meadow-angle, u1-raft-crossing and u1-regatta-choice in
        math-2201, u3-pk-sine-law-angle in math-3201, u1-sine-law in
        math-2200, and mode 1 of u9-mixed-wide in math-3202): there the
        mark can land on the unasked third angle, and with one given
        angle in the stem the asked angle falls out of the angle sum
        instead of the sine law. The end-to-end section generates 400
        instances of each of those entries too (mode 1 only for
        u9-mixed-wide; its other modes keep their standing behaviour)
        and asserts mark-free figures.
        Unit assertions cover nora true / index / array and its
        interaction with o.ra; the end-to-end section generates 400
        instances of every suppressed entry and asserts no figure
        carries a mark (both answer branches for the is-right entries,
        the plate variant for u9-applications, the angle mode for
        u1-cosine-law). The sweep in section 3 skips suppressed entries:
        their right figures are unmarked on purpose.
   Run: NODE_PATH=/home/hatch/workspace/physics-2204-review/node_modules node tests/check-fig-right-angle.js
   (SHELL_HTML may point at another shell copy; BEFORE_HTML as above.) */
const fs = require("fs");
const path = require("path");
const FILE = process.env.SHELL_HTML || path.join(__dirname, "..", "index.html");
const BEFORE = process.env.BEFORE_HTML || null;
const html = fs.readFileSync(FILE, "utf8");
let pass = 0, fail = 0;
function ok(cond, name) { if (cond) { pass++; } else { fail++; console.log("FAIL: " + name); } }

const { JSDOM, VirtualConsole } = require("jsdom");
function boot(file, qs) {
  return new Promise((resolve) => {
    const vc = new VirtualConsole();
    vc.on("jsdomError", () => {});
    const dom = new JSDOM(fs.readFileSync(file, "utf8"), {
      url: "file://" + file + "?" + qs,
      runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
      virtualConsole: vc,
      beforeParse(w) { w.HTMLElement.prototype.scrollIntoView = function () {}; }
    });
    setTimeout(() => resolve(dom), 2000);
  });
}
const ev = (dom, code) => dom.window.eval(code);

/* ---- SVG parsing helpers (independent of the shell's own code) ---- */
function triPts(svg) {
  const m = svg.match(/<polygon class="tri" points="([^"]+)"/);
  if (!m) return null;
  return m[1].trim().split(/\s+/).map(s => s.split(",").map(Number));
}
function raList(svg) {
  const out = []; const re = /<polyline class="ra" points="([^"]+)"[^>]*>/g; let m;
  while ((m = re.exec(svg))) out.push({ pts: m[1].trim().split(/\s+/).map(s => s.split(",").map(Number)), tag: m[0] });
  return out;
}
function cosAt(pts, i) {
  const V = pts[i], A = pts[(i + 1) % 3], B = pts[(i + 2) % 3];
  const u = [A[0] - V[0], A[1] - V[1]], v = [B[0] - V[0], B[1] - V[1]];
  return (u[0] * v[0] + u[1] * v[1]) / (Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]));
}
function minAbsCos(pts) { return Math.min(Math.abs(cosAt(pts, 0)), Math.abs(cosAt(pts, 1)), Math.abs(cosAt(pts, 2))); }
function impliedVertex(pl) { return [pl[0][0] + pl[2][0] - pl[1][0], pl[0][1] + pl[2][1] - pl[1][1]]; }
function dist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function segLen(pl) { return dist(pl[0], pl[1]); }
function oppLongest(pts) {
  const L = [dist(pts[1], pts[2]), dist(pts[2], pts[0]), dist(pts[0], pts[1])];
  return L.indexOf(Math.max(L[0], L[1], L[2]));
}
function isTriDrawFamily(svg) {
  if (!/<polygon class="tri"/.test(svg) || /class="tri2"/.test(svg)) return false;
  const lines = svg.match(/<line [^>]*>/g) || [];
  return lines.every(l => /stroke-dasharray="5 4"/.test(l));
}

(async () => {
  const dom = await boot(FILE, "course=math-2201");
  ok(typeof ev(dom, "triDraw") === "function" || typeof ev(dom, "window.triDraw") === "function", "shell: triDraw is defined");

  /* ---------- 1. unit geometry ---------- */
  const T = (expr) => ev(dom, expr);
  let svg = T('triSVG(3,4,5,{L:["A","B","C"]})');
  let pts = triPts(svg), ras = raList(svg);
  ok(ras.length === 1, "unit: triSVG(3,4,5) carries exactly one right-angle mark, saw " + ras.length);
  ok(ras.length && dist(impliedVertex(ras[0].pts), pts[2]) < 0.25, "unit: the 3-4-5 mark sits at vertex 2, opposite the hypotenuse");
  ok(ras.length && /stroke="#17352a"/.test(ras[0].tag) && /stroke-width="1.5"/.test(ras[0].tag), "unit: the mark is FIG_INK at stroke-width 1.5");
  ok(ras.length && Math.abs(segLen(ras[0].pts) - 11) < 0.2, "unit: the 3-4-5 square leg is 11 units, saw " + (ras.length && segLen(ras[0].pts)));

  svg = T('triSVG(5,12,13,{L:["A","B","C"]})'); pts = triPts(svg); ras = raList(svg);
  ok(ras.length === 1 && dist(impliedVertex(ras[0].pts), pts[2]) < 0.25, "unit: triSVG(5,12,13) marked at vertex 2");
  svg = T('triSVG(6,8,10,{L:["A","B","C"]})'); ras = raList(svg);
  ok(ras.length === 1, "unit: triSVG(6,8,10) marked");
  svg = T('triSVG(5,5,7.0710678118654755,{L:["A","B","C"]})'); pts = triPts(svg); ras = raList(svg);
  ok(ras.length === 1 && dist(impliedVertex(ras[0].pts), pts[2]) < 0.25, "unit: isosceles right (5,5,5 root 2) marked at vertex 2");

  [["4,5,6", "scalene"], ["5,5,5", "equilateral"], ["2,3,4", "obtuse"], ["7,10,12", "acute"]].forEach(([sides, label]) => {
    const s2 = T('triSVG(' + sides + ',{L:["A","B","C"]})');
    ok(raList(s2).length === 0, "unit: non-right " + label + " (" + sides + ") carries no mark");
  });

  svg = T('triAngSVG(90,60,30,{L:["A","B","C"]})'); pts = triPts(svg); ras = raList(svg);
  ok(ras.length === 1 && dist(impliedVertex(ras[0].pts), pts[0]) < 0.25, "unit: triAngSVG(90,60,30) marked at the 90-degree vertex 0");
  ok(raList(T('triAngSVG(89,46,45,{L:["A","B","C"]})')).length === 0, "unit: triAngSVG(89,46,45), one degree off, carries no mark");
  ok(raList(T('triAngSVG(80,60,40,{L:["A","B","C"]})')).length === 0, "unit: triAngSVG(80,60,40) carries no mark");

  svg = T('triSVG(4,5,6,{L:["A","B","C"],ra:0})'); pts = triPts(svg); ras = raList(svg);
  ok(ras.length === 1 && dist(impliedVertex(ras[0].pts), pts[0]) < 0.25, "unit: o.ra:0 forces a mark at vertex 0 of a non-right triangle");
  ok(raList(T('triSVG(4,5,6,{L:["A","B","C"],ra:[1,2]})')).length === 2, "unit: o.ra:[1,2] forces two marks");

  ok(raList(T('triSVG(3,4,5,{L:["A","B","C"],nora:true})')).length === 0, "unit: o.nora:true suppresses the geometric mark on triSVG(3,4,5)");
  ok(raList(T('triSVG(3,4,5,{L:["A","B","C"],nora:2})')).length === 0, "unit: o.nora:2 suppresses the mark at the right-angle vertex 2");
  ok(raList(T('triSVG(3,4,5,{L:["A","B","C"],nora:0})')).length === 1, "unit: o.nora:0 leaves the mark at vertex 2 standing");
  ok(raList(T('triSVG(3,4,5,{L:["A","B","C"],nora:[0,1]})')).length === 1, "unit: o.nora:[0,1] leaves the mark at vertex 2 standing");
  ok(raList(T('triSVG(4,5,6,{L:["A","B","C"],ra:0,nora:0})')).length === 0, "unit: o.nora:0 overrides a forced o.ra:0 at the same vertex");
  ok(raList(T('triSVG(4,5,6,{L:["A","B","C"],ra:0,nora:1})')).length === 1, "unit: a forced o.ra:0 still draws when o.nora names a different vertex");
  ok(raList(T('triSVG(3,4,5,{L:["A","B","C"],ra:0,nora:true})')).length === 0, "unit: o.nora:true overrides a forced o.ra as well");

  svg = T('triSVG(1,10,Math.sqrt(101),{L:["A","B","C"]})'); pts = triPts(svg); ras = raList(svg);
  const adj = [dist(pts[2], pts[0]), dist(pts[2], pts[1])];
  const wantS = Math.min(11, 0.2 * Math.min(adj[0], adj[1]));
  ok(ras.length === 1 && Math.abs(segLen(ras[0].pts) - wantS) < 0.25 && wantS < 11,
    "unit: skinny right triangle caps the square leg at a fifth of the shorter side (want " + wantS.toFixed(2) + ", saw " + (ras.length && segLen(ras[0].pts).toFixed(2)) + ")");

  /* ---------- 2. the TVR family ---------- */
  svg = T('triSVG(3,4,5,{L:["T","V","R"],ang:["T",null,null],side:["VR","TR","TV"],rot:12})');
  pts = triPts(svg); ras = raList(svg);
  ok(ras.length === 1 && dist(impliedVertex(ras[0].pts), pts[2]) < 0.25,
    "TVR render: the SMP47J-shaped triSVG(3,4,5,{rot:12}) figure carries its mark at R (vertex slot 2)");

  for (const id of ["u1-pk-hypotenuse-pick", "u1-pk-role-from-diagram"]) {
    const rows = JSON.parse(ev(dom, `(function(){var e=BANK.find(function(x){return x.id==="${id}";});var out=[];for(var i=0;i<600;i++){try{var q=e.gen();out.push({p:q.prompt,f:q.figure||""});}catch(err){}}return JSON.stringify(out);})()`));
    let bad = 0, tvr = 0;
    for (const r of rows) {
      const p2 = triPts(r.f), r2 = raList(r.f);
      if (!p2 || r2.length !== 1 || dist(impliedVertex(r2[0].pts), p2[oppLongest(p2)]) >= 0.25) bad++;
      if (/right triangle TVR with the right angle at R/.test(r.p)) tvr++;
    }
    ok(rows.length > 100 && bad === 0, "TVR family: all " + rows.length + " generated instances of " + id + " carry exactly one mark opposite the longest side (" + bad + " bad)");
    console.log("  note: " + id + " produced " + tvr + " literal TVR instances in 600 generations");
  }

  /* ---------- 4 (run order 3). before/after ---------- */
  if (BEFORE) {
    const bdom = await boot(BEFORE, "course=math-2201");
    const B = (expr) => ev(bdom, expr);
    ok(raList(B('triSVG(3,4,5,{L:["A","B","C"]})')).length === 0, "before: the pre-change shell marks nothing on triSVG(3,4,5)");
    ok(B('triSVG(4,5,6,{L:["A","B","C"],side:["x","y","z"]})') === T('triSVG(4,5,6,{L:["A","B","C"],side:["x","y","z"]})'),
      "before/after: non-right triSVG output is byte identical");
    const stripped = T('triSVG(3,4,5,{L:["A","B","C"]})').replace(/<polyline class="ra"[^>]*\/>/, "");
    ok(stripped === B('triSVG(3,4,5,{L:["A","B","C"]})'), "before/after: right triSVG output differs only by the inserted polyline");
    const brows = JSON.parse(ev(bdom, `(function(){var e=BANK.find(function(x){return x.id==="u1-pk-hypotenuse-pick";});var n=0;for(var i=0;i<60;i++){try{var q=e.gen();if((q.figure||"").indexOf('class="ra"')>=0)n++;}catch(err){}}return JSON.stringify(n);})()`));
    ok(brows === 0, "before: no pre-change hypotenuse-pick figure carries a mark (" + brows + " did)");
    bdom.window.close();
  } else {
    console.log("  note: BEFORE_HTML not set, before/after section skipped");
  }

  /* ---------- 3. sweep across banks ---------- */
  /* Entries whose figures are suppressed on purpose (section 5): their
     right figures carry no mark by design, so the sweep skips them. */
  const SUPPRESSED = new Set([
    "math-1201:u7-pk-is-right",
    "math-8:u1-is-right", "math-8:u1-right-test-decide", "math-8:u8-pk-angle-chain",
    "math-9:u8-pk-angle-chain", /* nora:true like its math-8 twin; missed here until a random right deal tripped the sweep, Dec 10 2026 */
    "math-2201:u8-triangle-sum", "math-2201:u8-exterior", "math-2201:u8-isosceles-angles",
    "math-2201:u1-cosine-largest-angle",
    "math-2201:u1-sine-angle", "math-2201:u1-sail-angle", "math-2201:u1-meadow-angle",
    "math-2201:u1-raft-crossing", "math-2201:u1-regatta-choice"
  ]);
  const courses = ["math-2201", "math-1201", "math-8", "math-3200", "math-9"];
  let totRight = 0, totNot = 0, totGrey = 0, totExcluded = 0, totSupp = 0, mismatches = 0;
  for (const c of courses) {
    const cdom = (c === "math-2201") ? dom : await boot(FILE, "course=" + c);
    const figs = JSON.parse(ev(cdom, `(function(){var res=[];for(var ei=0;ei<BANK.length;ei++){var e=BANK[ei];var seen={},n=0;for(var i=0;i<24&&n<6;i++){var q;try{q=e.gen();}catch(err){continue;}var f=q&&q.figure;if(!f||f.indexOf('<polygon class="tri"')<0)continue;if(seen[f])continue;seen[f]=1;res.push({id:e.id,f:f});n++;}}return JSON.stringify(res);})()`));
    let right = 0, not = 0, grey = 0, excl = 0, supp = 0;
    for (const fig of figs) {
      const f = fig.f;
      if (!isTriDrawFamily(f)) { excl++; continue; }
      if (SUPPRESSED.has(c + ":" + fig.id)) { supp++; continue; }
      const p3 = triPts(f), mc = minAbsCos(p3), marks = raList(f).length;
      if (mc < 0.004) { right++; if (marks !== 1) { mismatches++; console.log("  mismatch (right, unmarked) in " + c + ": " + f.slice(0, 160)); } }
      else if (mc > 0.02) { not++; if (marks !== 0) { mismatches++; console.log("  mismatch (not right, marked) in " + c + ": " + f.slice(0, 160)); } }
      else grey++;
    }
    console.log("  sweep " + c + ": " + figs.length + " triangle figures, " + right + " right, " + not + " not right, " + grey + " grey, " + excl + " non-triDraw excluded, " + supp + " suppressed-entry figures skipped");
    totRight += right; totNot += not; totGrey += grey; totExcluded += excl; totSupp += supp;
    if (cdom !== dom) cdom.window.close();
  }
  ok(mismatches === 0, "sweep: mark presence matches drawn geometry on every classified figure (" + mismatches + " mismatches)");
  ok(totRight >= 25, "sweep: at least 25 right-triangle figures sampled, saw " + totRight);
  ok(totNot >= 25, "sweep: at least 25 non-right figures sampled, saw " + totNot);
  console.log("  sweep totals: " + totRight + " right, " + totNot + " not right, " + totGrey + " grey, " + totExcluded + " excluded (split/chain/two-triangle builders), " + totSupp + " suppressed-entry figures skipped");

  /* ---------- 5. suppression end to end ---------- */
  const genRows = (d, id, n) => JSON.parse(ev(d, `(function(){var e=BANK.find(function(x){return x.id===${JSON.stringify(id)};});var out=[];for(var i=0;i<${n};i++){try{var q=e.gen();out.push({p:String(q.prompt||""),f:q.figure||""});}catch(err){}}return JSON.stringify(out);})()`));
  const hasMark = (f) => f.indexOf('class="ra"') >= 0;
  async function checkZero(course, id, reuseDom) {
    const d = reuseDom || await boot(FILE, "course=" + course);
    const rows = genRows(d, id, 400);
    const withFig = rows.filter(r => r.f.indexOf('<polygon class="tri"') >= 0);
    const marked = rows.filter(r => hasMark(r.f));
    ok(withFig.length > 40, "suppression: " + course + " " + id + " still draws triangle figures (" + withFig.length + "/400 instances)");
    ok(marked.length === 0, "suppression: " + course + " " + id + " generates mark-free figures across 400 instances (" + marked.length + " marked)");
    if (!reuseDom) d.window.close();
  }
  async function checkBranches(course, id, re) {
    const d = await boot(FILE, "course=" + course);
    const rows = genRows(d, id, 400);
    let right = 0, notRight = 0, marked = 0, unparsed = 0;
    for (const r of rows) {
      if (hasMark(r.f)) marked++;
      const m = r.p.match(re);
      if (!m) { unparsed++; continue; }
      const s = [+m[1], +m[2], +m[3]].sort((x, y) => x - y);
      if (s[0] * s[0] + s[1] * s[1] === s[2] * s[2]) right++; else notRight++;
    }
    ok(marked === 0, "suppression: " + course + " " + id + " generates mark-free figures across 400 instances (" + marked + " marked)");
    ok(right >= 50 && notRight >= 50, "suppression: " + course + " " + id + " covers both answer branches (right " + right + ", not right " + notRight + ", unparsed " + unparsed + ")");
    d.window.close();
  }
  const RE_EN = /sides of (\d+) cm, (\d+) cm and (\d+) cm/;
  const RE_FR = /côtés de (\d+) cm, (\d+) cm et (\d+) cm/;
  await checkBranches("math-1201", "u7-pk-is-right", RE_EN);
  await checkBranches("math-1202", "u6-pk-is-right", RE_EN);
  await checkBranches("math-8", "u1-is-right", RE_EN);
  await checkBranches("math-8-fr", "u1-is-right", RE_FR);
  await checkZero("math-8", "u1-right-test-decide");
  await checkZero("math-8-fr", "u1-right-test-decide");
  await checkZero("math-8", "u8-pk-angle-chain");
  await checkZero("math-1202", "u5-pk-angle-chain");
  await checkZero("math-9", "u8-pk-angle-chain");
  await checkZero("math-2201", "u8-triangle-sum", dom);
  await checkZero("math-2201", "u8-exterior", dom);
  await checkZero("math-2201", "u8-isosceles-angles", dom);
  await checkZero("math-2201", "u1-cosine-largest-angle", dom);
  await checkZero("math-3201", "u3-pk-cosine-law-angle");
  await checkZero("math-3202", "u9-cosine-angle");
  await checkZero("math-3202", "u9-cosine-angle-cr");
  await checkZero("math-2200", "u1-cosine-law-chain");
  {
    const d = await boot(FILE, "course=math-3202");
    const rows = genRows(d, "u9-mixed-wide", 400);
    const angMode = rows.filter(r => /What is angle A, to the nearest degree\?/.test(r.p));
    ok(angMode.length >= 30, "suppression: math-3202 u9-mixed-wide cosine-angle mode sampled (" + angMode.length + "/400 instances)");
    ok(angMode.filter(r => hasMark(r.f)).length === 0, "suppression: math-3202 u9-mixed-wide cosine-angle mode is mark-free (" + angMode.filter(r => hasMark(r.f)).length + " marked)");
    d.window.close();
  }
  {
    const d = await boot(FILE, "course=math-3202");
    const rows = genRows(d, "u9-applications", 400);
    const plate = rows.filter(r => /mounting plate/.test(r.p));
    ok(plate.length >= 30, "suppression: math-3202 u9-applications plate variant sampled (" + plate.length + "/400 instances)");
    ok(plate.filter(r => hasMark(r.f)).length === 0, "suppression: math-3202 u9-applications plate variant is mark-free (" + plate.filter(r => hasMark(r.f)).length + " marked)");
    d.window.close();
  }
  {
    const d = await boot(FILE, "course=math-2200");
    const rows = genRows(d, "u1-cosine-law", 400);
    const angleMode = rows.filter(r => /Determine the measure of angle A/.test(r.p));
    ok(angleMode.length >= 50, "suppression: math-2200 u1-cosine-law angle mode sampled (" + angleMode.length + "/400 instances)");
    ok(angleMode.filter(r => hasMark(r.f)).length === 0, "suppression: math-2200 u1-cosine-law angle mode is mark-free (" + angleMode.filter(r => hasMark(r.f)).length + " marked)");
    d.window.close();
  }
  /* Sine-law family (second follow-up ruling, Dec 8, 2026): the mark
     can land on the unasked third angle, letting the asked angle fall
     out of the angle sum instead of the sine law. Whole figures are
     suppressed, so no vertex carries a mark. */
  await checkZero("math-2201", "u1-sine-angle", dom);
  await checkZero("math-2201", "u1-sail-angle", dom);
  await checkZero("math-2201", "u1-meadow-angle", dom);
  await checkZero("math-2201", "u1-raft-crossing", dom);
  await checkZero("math-2201", "u1-regatta-choice", dom);
  await checkZero("math-3201", "u3-pk-sine-law-angle");
  await checkZero("math-2200", "u1-sine-law");
  {
    const d = await boot(FILE, "course=math-3202");
    const rows = genRows(d, "u9-mixed-wide", 400);
    const sineMode = rows.filter(r => /What is angle B, to the nearest degree\?/.test(r.p));
    ok(sineMode.length >= 30, "suppression: math-3202 u9-mixed-wide sine-angle mode (mode 1) sampled (" + sineMode.length + "/400 instances)");
    ok(sineMode.every(r => r.f.indexOf('<polygon class="tri"') >= 0), "suppression: math-3202 u9-mixed-wide mode 1 still draws triangle figures (" + sineMode.filter(r => r.f.indexOf('<polygon class="tri"') >= 0).length + "/" + sineMode.length + " instances)");
    ok(sineMode.filter(r => hasMark(r.f)).length === 0, "suppression: math-3202 u9-mixed-wide mode 1 is mark-free (" + sineMode.filter(r => hasMark(r.f)).length + " marked)");
    d.window.close();
  }

  dom.window.close();
  console.log("CHECK-FIG-RIGHT-ANGLE: " + pass + " passed, " + fail + " failed");
  process.exit(fail ? 1 : 0);
})().catch(e => { console.log("ERROR: " + (e && e.stack || e)); process.exit(1); });
