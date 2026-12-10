"use strict";
/* =====================================================================
   Review Rally host code (landing split, December 1, 2026).
   Loaded ONLY by host.html, after rally-core.js: the hidden engine
   frame and bank loading, set-code hosting, and the Host object
   (setup, room, board, CSV). The player page never loads this
   file and never needs the engine frame.
   ===================================================================== */
/* ---------------- course and bank loading ---------------- */
var COURSE = null, BANK = null;
/* The bank files register through helper functions the shell itself
   defines (E, varset, the figure library), so the banks cannot load
   standalone. The game therefore runs the shell, unchanged, in a hidden
   frame purely as its question engine, and deals from that frame's
   BANK. Nothing in index.html is modified; if the game page is ever
   deleted, the shell is exactly as it was. */
function engineFrame() {
  var ifr = $("engineFrame");
  if (!ifr) {
    ifr = document.createElement("iframe");
    ifr.id = "engineFrame";
    ifr.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden;";
    document.body.appendChild(ifr);
  }
  return ifr;
}
function loadCourse(courseId) {
  return new Promise(function (resolve, reject) {
    COURSE = window.COURSES[courseId];
    if (!COURSE) { reject(new Error("Unknown course")); return; }
    if (BANK && window.__gameBankFor === courseId) { resolve(BANK); return; }
    var ifr = engineFrame();
    var tries = 0, done = false;
    function check() {
      if (done) return;
      var w = null;
      try { w = ifr.contentWindow; } catch (e) {}
      if (w && w.BANK && w.BANK.length && w.__COURSE && w.__COURSE.id === courseId) {
        done = true; BANK = w.BANK; window.__gameBankFor = courseId; resolve(BANK); return;
      }
      if (++tries > 200) { done = true; reject(new Error("The question bank did not load.")); return; }
      setTimeout(check, 200);
    }
    ifr.src = "index.html?course=" + encodeURIComponent(courseId);
    check();
  });
}
function isPK(e) {
  if (e.pkFlag) return true;
  return (e.indicators || []).some(function (c) { return c.indexOf("PK") === 0; });
}
function scopeEntries(units, levels, includePK) {
  return (BANK || []).filter(function (e) {
    if (units && units.indexOf(e.unit) < 0) return false;
    /* Jason, Dec 10, 2026: prior knowledge and enrichment are
       never drawn by default or to fill a count. Enrichment,
       readiness and placement-test entries stay out of automatic
       Rally rooms entirely (a teacher-built set code still plays
       exactly as built); prior knowledge enters only on the
       default-off toggle, and its provenance level does not
       answer the level filter. */
    if (e.enrich || e.ready || e.cpt) return false;
    if (!includePK && isPK(e)) return false;
    if (levels && levels.indexOf(e.level) < 0 && !isPK(e)) return false;
    return true;
  });
}
/* Deal one fresh multiple choice question from a pool of entries.
   Tries entries in random order; a question counts when it is multiple
   choice with at least three options and its text is not already used. */
function dealMC(pool, usedPrompts, wantIndicator) {
  var order = shuffle(pool.slice());
  for (var i = 0; i < order.length; i++) {
    var e = order[i];
    if (wantIndicator && (e.indicators || []).indexOf(wantIndicator) < 0) continue;
    for (var k = 0; k < 24; k++) {
      var q = null;
      try { q = e.gen(); } catch (err) { break; }
      if (!q || q.type !== "mc" || !q.options || q.options.length < 3) continue;
      var key = stripHtml(q.prompt).slice(0, 140);
      if (usedPrompts[key]) continue;
      usedPrompts[key] = 1;
      return { entry: e, q: q };
    }
  }
  return null;
}
function questionPayload(dealt) {
  var q = dealt.q;
  return {
    prompt: q.prompt || "", figure: q.figure || "",
    options: q.options.slice(),
    entryId: dealt.entry.id, unit: dealt.entry.unit,
    indicators: (dealt.entry.indicators || []).slice(), level: dealt.entry.level
  };
}

/* ---------------- set-code hosting (November 25, 2026) ----------------
   A teacher can build an exact set in the Review Apps, share it, and
   play that set here: on the host setup screen they paste the share
   link or type the set's six character code. Code resolution mirrors
   the shell's own lookup (CODE_REGISTRY and tCodeOpenFetch in
   index.html): the registry snapshot code-registry.json, served
   beside this page, and the registry sheet's gviz feed, queried in
   parallel, first hit wins. The resolved set address then loads into
   the same hidden engine frame the banks use, and the shell's own
   boot rebuilds the exact set there (seeded sets deal from their
   seed and scope; token sets rebuild from their tokens). The game
   reads the dealt questions out of the frame, in set order. */
var SET_REGISTRY = {
  sheetId: "1O1B-_vodjxbgZLKI4DnqiX9anYEcufDWbrSEC8coHDY",
  sheetTab: "Form Responses 1",
  snapshotUrl: "code-registry.json"
};
var SET_CODE_RE = /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/;
function fetchSetSnapshotCodes() {
  var attempt;
  try {
    if (typeof fetch !== "function") throw new Error("no fetch");
    attempt = fetch(SET_REGISTRY.snapshotUrl).then(function (r) {
      if (!r.ok) throw new Error("snapshot read failed");
      return r.json();
    }).then(function (data) {
      var src = (data && data.codes) || {}, codes = {}, n = 0;
      Object.keys(src).forEach(function (code) {
        var q = String(src[code]);
        if (SET_CODE_RE.test(code) && q.indexOf("course=") >= 0 && q.indexOf("set=") >= 0) { codes[code] = q; n++; }
      });
      return { ok: true, codes: codes, rows: n };
    });
  } catch (e) { attempt = Promise.reject(e); }
  return attempt.then(function (res) { return res; }, function () { return { ok: false, codes: {}, rows: 0 }; });
}
function fetchSetSheetCodes() {
  var url = "https://docs.google.com/spreadsheets/d/" + SET_REGISTRY.sheetId + "/gviz/tq?tqx=out:json&sheet=" + encodeURIComponent(SET_REGISTRY.sheetTab);
  var attempt;
  try {
    if (typeof fetch !== "function") throw new Error("no fetch");
    attempt = fetch(url).then(function (r) { return r.text(); }).then(function (txt) {
      var a = txt.indexOf("{"), b = txt.lastIndexOf("}");
      if (a < 0 || b <= a) throw new Error("registry response not understood");
      var data = JSON.parse(txt.slice(a, b + 1));
      var rows = (data.table && data.table.rows) || [], codes = {}, n = 0;
      rows.forEach(function (row) {
        var c = row.c || [];
        var code = c[1] && c[1].v ? String(c[1].v).toUpperCase().replace(/[^A-Z0-9]/g, "") : "";
        var q = c[2] && c[2].v ? String(c[2].v) : "";
        if (SET_CODE_RE.test(code) && q.indexOf("course=") >= 0 && q.indexOf("set=") >= 0) { codes[code] = q; n++; }
      });
      return { ok: true, codes: codes, rows: n };
    });
  } catch (e) { attempt = Promise.reject(e); }
  return attempt.then(function (res) { return res; }, function () { return { ok: false, codes: {}, rows: 0 }; });
}
function resolveSetCode(code) {
  return new Promise(function (resolve) {
    var settled = 0, done = false;
    function fin() { settled++; if (settled >= 2 && !done) { done = true; resolve(null); } }
    function tryHit(q) { if (q && !done) { done = true; resolve(q); } }
    fetchSetSnapshotCodes().then(function (s) { tryHit(s && s.codes ? s.codes[code] : null); fin(); }, function () { fin(); });
    fetchSetSheetCodes().then(function (s) { tryHit(s && s.codes ? s.codes[code] : null); fin(); }, function () { fin(); });
  });
}
/* What the teacher pasted: a bare six character code, a short
   codeopen link (take its code), or a full set link (take its whole
   set address, the query string, as it stands). */
function parseSetInput(raw) {
  var v = String(raw == null ? "" : raw).trim();
  if (!v) return { error: "Paste the share link from the Review Apps, or type the six character set code." };
  if (/^https?:\/\//i.test(v) || v.indexOf("?") >= 0) {
    var qi = v.indexOf("?");
    var qs = qi >= 0 ? v.slice(qi + 1) : "";
    var hash = qs.indexOf("#"); if (hash >= 0) qs = qs.slice(0, hash);
    var p = new URLSearchParams(qs);
    var co = (p.get("codeopen") || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (co) {
      if (SET_CODE_RE.test(co)) return { code: co };
      return { error: "The code in that link is not a set code the game can open. Check the link and try again." };
    }
    if (p.get("set") || p.get("seed")) return { address: qs };
    return { error: "That link does not carry a set. Copy the share link from the set in the Review Apps and paste it here." };
  }
  var code = v.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (SET_CODE_RE.test(code)) return { code: code };
  return { error: "That does not look like a set code or a set link. Paste the share link from the Review Apps, or type the six character set code." };
}
/* The questions a rebuilt set left in the frame, in set order:
   practice sets land in the shell's `current`, sheets in
   sheetState.items, exams as examState's selected response items
   followed by its constructed response items. Each question is the
   object the shell itself renders, bank entry riding along as
   _entry. */
function frameSetQuestions(w) {
  try {
    if (w.current && w.current.length) return w.current.slice();
    if (w.sheetState && w.sheetState.items && w.sheetState.items.length) return w.sheetState.items.slice();
    if (w.examState && w.examState.ex) {
      var out = [];
      (w.examState.ex.srItems || []).forEach(function (it) { out.push(it.q); });
      (w.examState.ex.crItems || []).forEach(function (it) { out.push(it.q); });
      if (out.length) return out;
    }
  } catch (e) {}
  return null;
}
/* A throwaway set code drawn from the registry alphabet, used only
   as the session storage key for a pasted long set link (which
   carries no code of its own). Mirrors the shell's own mint. */
function mintStashCode() {
  var alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "";
  for (var i = 0; i < 6; i++) s += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
  return s;
}
/* Loading a set navigates the hidden engine frame to the shell,
   whose set rebuild scrolls the rebuilt set into view inside the
   frame; in a real browser that scroll drags the whole top page
   down to where the hidden frame sits at the foot of the document,
   so the host page jumps away from the set box (Jason, Nov 26,
   2026). Hold the host page at the scroll position it had when
   Load was clicked for the whole load: re-apply the position on a
   short interval while the frame loads, and once more when the
   load settles, on success and on failure alike, so there is no
   visible jump at any point. Course bank loads (loadCourse) do
   not rebuild a set and do not scroll the page, so they are left
   alone. */
function holdScrollDuring(promise) {
  var y = 0;
  try { y = window.scrollY || window.pageYOffset || 0; } catch (e) {}
  function restore() { try { window.scrollTo(0, y); } catch (e) {} }
  var iv = setInterval(restore, 50);
  function release() { clearInterval(iv); restore(); }
  return promise.then(function (v) { release(); return v; },
                       function (e) { release(); throw e; });
}
function loadSetFrame(address, code) {
  return new Promise(function (resolve, reject) {
    var params = new URLSearchParams(address);
    var courseId = params.get("course");
    if (!courseId || !window.COURSES[courseId]) { reject(new Error("That set names a course this game does not carry. Check the link and try again.")); return; }
    var setParam = params.get("set");
    /* A long set address cannot be navigated to directly: the server
       refuses it (Nov 26, 2026: the 11,513 character frame address of
       a raw frozen sheet set came back "414 URI Too Long", so the
       set failed to load even though its code had resolved). The
       Review Apps shell never navigates to a long address either: it
       stashes the address in session storage under the set's code
       and opens the short codeopen address, and the shell page
       installs the stash as its payload. Do the same here: over the
       shell's own 7000 character threshold, stash the address under
       the teacher's code when there is one (so the frame could still
       resolve that code from the registry if the stash were lost),
       or under a drawn code for a pasted link, and open the short
       address. Short addresses keep the direct navigation. */
    var direct = ("index.html?" + address).length <= 7000;
    var stashCode = null;
    if (!direct) {
      stashCode = (code && SET_CODE_RE.test(code)) ? code : mintStashCode();
      try { sessionStorage.setItem("raCodePayload", JSON.stringify({ code: stashCode, q: address })); }
      catch (e) { direct = true; }
    }
    var ifr = engineFrame();
    var startDoc = null;
    try { startDoc = ifr.contentDocument; } catch (e) {}
    var tries = 0, done = false;
    function check() {
      if (done) return;
      var w = null;
      try { w = ifr.contentWindow; } catch (e) {}
      if (w) {
        var fresh = true;
        try { fresh = ifr.contentDocument !== startDoc; } catch (e) {}
        var lp = null;
        try { lp = new URLSearchParams(w.location.search || ""); } catch (e) {}
        var atSet = direct ? (!setParam || lp.get("set") === setParam) : (lp.get("codeopen") === stashCode);
        if (fresh && lp && lp.get("course") === courseId && atSet &&
            w.__COURSE && w.__COURSE.id === courseId && w.BANK && w.BANK.length) {
          var qs = frameSetQuestions(w);
          if (qs) {
            done = true;
            COURSE = window.COURSES[courseId]; BANK = w.BANK; window.__gameBankFor = courseId;
            resolve({ courseId: courseId, questions: qs });
            return;
          }
        }
      }
      if (++tries > 200) { done = true; reject(new Error("The set did not load. Check the link and try again.")); return; }
      setTimeout(check, 200);
    }
    ifr.src = direct ? ("index.html?" + address) : ("index.html?course=" + encodeURIComponent(courseId) + "&codeopen=" + stashCode);
    check();
  });
}
/* Convert rebuilt frame questions to the game's dealt shape, the
   same {entry, q} pairs the scope deal produces. Rally plays
   multiple choice only, so the rest are counted as skipped by the
   caller. Order is the set's own order; nothing is reshuffled. */
function setQuestionsToDealt(qs) {
  var dealt = [];
  (qs || []).forEach(function (q) {
    if (q && q.type === "mc" && q.options && q.options.length >= 2 && q._entry) dealt.push({ entry: q._entry, q: q });
  });
  return dealt;
}

/* Fireworks on the host final screen (December 1, 2026,
   Jason's ask): three bursts in the sky over the podium,
   timed to the winners tune's firework pops in rally-core
   (the pops sound at steps 1, 7 and 12 of a 250 ms eighth
   plus the audio clock's 60 ms head start, so the bursts
   land at about 0.31, 1.81 and 3.06 seconds). Square
   particles, in keeping with the 8-bit sound. The canvas
   sits over the page, takes no clicks, and removes itself
   when the show ends. Skipped when the user prefers
   reduced motion, and guarded throughout: a missing
   canvas context can never break the final screen. The
   show runs whether or not the sound is on; the timing
   is the pops' timing either way. */
var RallyFX = (function () {
  var timers = [], raf = 0, parts = [], canvas = null, g = null;
  var COLOURS = ["#f2c14e", "#ffffff", "#7ec8e3", "#ff8a66", "#9be15d"];
  function burst(fx, fy, big) {
    if (!canvas) return;
    var cx = canvas.width * fx, cy = canvas.height * fy;
    var n = big ? 130 : 85, colour = COLOURS[Math.floor(Math.random() * COLOURS.length)];
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2, sp = (0.25 + Math.random() * 0.75) * (big ? 7.2 : 5.8);
      parts.push({
        x: cx, y: cy,
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.2,
        life: 0, ttl: 46 + Math.random() * 42,
        size: 2 + Math.random() * 2.5,
        colour: Math.random() < 0.22 ? "#ffffff" : colour
      });
    }
  }
  function frame() {
    try {
      g.clearRect(0, 0, canvas.width, canvas.height);
      parts = parts.filter(function (p) { return p.life < p.ttl; });
      parts.forEach(function (p) {
        p.life++;
        p.vy += 0.045; p.vx *= 0.986; p.vy *= 0.986;
        p.x += p.vx; p.y += p.vy;
        g.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
        g.fillStyle = p.colour;
        g.fillRect(p.x, p.y, p.size, p.size);
      });
      g.globalAlpha = 1;
      if (parts.length) { raf = requestAnimationFrame(frame); return; }
      if (timers.length) { raf = requestAnimationFrame(frame); return; }
      stop();
    } catch (e) { stop(); }
  }
  function stop() {
    timers.forEach(clearTimeout); timers = [];
    if (raf) cancelAnimationFrame(raf); raf = 0;
    parts = [];
    if (canvas && canvas.parentNode) canvas.parentNode.removeChild(canvas);
    canvas = null; g = null;
  }
  function start() {
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      stop();
      canvas = document.createElement("canvas");
      canvas.width = window.innerWidth; canvas.height = window.innerHeight;
      canvas.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:60;";
      document.body.appendChild(canvas);
      g = canvas.getContext && canvas.getContext("2d");
      if (!g) { stop(); return; }
      timers.push(setTimeout(function () { burst(0.28, 0.30, false); }, 310));
      timers.push(setTimeout(function () { burst(0.70, 0.24, false); }, 1810));
      timers.push(setTimeout(function () { burst(0.50, 0.28, true); }, 3060));
      timers.push(setTimeout(function () { timers = []; }, 3400));
      timers.push(setTimeout(stop, 8000));
      raf = requestAnimationFrame(frame);
    } catch (e) { stop(); }
  }
  return { start: start, stop: stop };
})();

/* =====================================================================
   HOST (the teacher's screen is also the board)
   ===================================================================== */
var Host = {
  code: null, room: null, unlisten: null, unAnswers: null,
  settings: null, questions: [], dealt: [], usedPrompts: {},
  answers: {}, expected: {}, scores: {}, perQ: [], timerInt: null,
  cur: -1, phase: "setup", mastery: null, reviewList: [],
  lightsInt: null, currentStartedAt: 0, loadedSet: null,
  cidMap: {}, _cidSeen: {}, _privKey: null, _privTried: false,

  setup: function () {
    var sel = $("courseSel");
    var ids = Object.keys(window.COURSES).sort(function (a, b) { return window.COURSES[a].shortName < window.COURSES[b].shortName ? -1 : 1; });
    sel.innerHTML = ids.map(function (id) { return '<option value="' + id + '">' + esc(window.COURSES[id].shortName) + "</option>"; }).join("");
    sel.value = "math-2201";
    var self = this;
    sel.addEventListener("change", function () { self.courseChanged(); });
    document.querySelectorAll('input[name="mode"]').forEach(function (r) {
      r.addEventListener("change", function () { self.modeChanged(); });
    });
    $("loadSetBtn").addEventListener("click", function () { self.loadSet(); });
    $("clearSetBtn").addEventListener("click", function () { self.clearSet(); });
    $("setCodeInput").addEventListener("input", function () {
      if (self.loadedSet) {
        self.loadedSet = null;
        $("setConfirm").classList.add("hidden");
        $("setLoadMsg").textContent = "The set was cleared because the code changed. Load a set, or create the room from the picks below.";
        self.applySetLock(false);
        self.courseChanged();
      }
    });
    $("createRoomBtn").addEventListener("click", function () { self.createRoom(); });
    $("createRoomFromSetBtn").addEventListener("click", function () { self.createRoom(); });
    $("cancelRoomBtn").addEventListener("click", function () { self.cancelRoom(); });
    $("startGameBtn").addEventListener("click", function () { self.startGame(); });
    /* Per-device mute (December 1, 2026): silences this board
       only and never writes to the room. Shown once a room
       exists, through the lobby, the game and the final
       screen. Unmuting restarts the tune for the phase on
       screen if it never got going. */
    $("muteBtn").addEventListener("click", function () {
      var m = RallySound.toggleMute();
      $("muteBtn").textContent = m ? "Unmute sound" : "Mute sound";
      if (!m) {
        if (!$("hostFinal").classList.contains("hidden")) RallySound.startMusic("winners");
        else if (self.phase === "lobby") RallySound.startMusic("lobby");
      }
    });
    Relay.test().then(function () {
      $("preflight").className = "ok";
      $("preflight").textContent = "Connected to the game service. This network can host a game.";
      Host._pfOk = true; Host._maybeEnable();
    }).catch(function (e) {
      $("preflight").className = "err";
      $("preflight").textContent = "This network cannot reach the game service, so a game cannot be hosted from here. (" + (e.message || e) + ") The projected practice set with mini-whiteboards, or a waterfall chat in a virtual class, is the fallback for today.";
    });
    var bootLoad = this.courseChanged();
    /* Arriving from the Review Apps share box (December 1, 2026):
       the share box's Rally button opens this page as
       host.html?set=CODE, carrying the set's raw code. When the
       parameter is a valid set code (the same normalization and
       validation the set field applies to a typed code), put it
       in the field and run the very load the Load the Set button
       runs, once the boot bank load has settled. A missing
       parameter changes nothing; an invalid one is ignored
       completely, leaving the plain host page; a valid code
       whose set cannot load lands in the load flow's own error
       wording, with the code still in the field to fix or
       clear. */
    var rawSet = "";
    try { rawSet = new URLSearchParams(location.search).get("set") || ""; } catch (e) {}
    var autoCode = rawSet.toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (SET_CODE_RE.test(autoCode)) {
      $("setCodeInput").value = autoCode;
      bootLoad.then(function () { self.loadSet(); });
    }
  },
  modeChanged: function () {
    var m = document.querySelector('input[name="mode"]:checked').value;
    $("masterySetup").classList.toggle("hidden", m !== "mastery");
    $("countRow").classList.toggle("hidden", m === "mastery");
    if (m === "mastery") this.fillIndicators();
  },
  _maybeEnable: function () {
    if (this._pfOk && this._bankOk) {
      $("createRoomBtn").disabled = !!this.loadedSet;
      $("createRoomFromSetBtn").disabled = !this.loadedSet;
    }
  },
  courseChanged: function () {
    var self = this;
    var cid = $("courseSel").value;
    this._bankOk = false;
    $("createRoomBtn").disabled = true;
    $("setupMsg").textContent = "Loading the question bank…";
    return loadCourse(cid).then(function () {
      self._bankOk = true; self._maybeEnable();
      var units = COURSE.units || {};
      $("unitChecks").innerHTML = Object.keys(units).map(function (u) {
        return '<label><input type="checkbox" value="' + u + '" checked> Unit ' + u + ": " + esc(units[u]) + "</label>";
      }).join("");
      $("unitChecks").querySelectorAll("input").forEach(function (cb) { cb.addEventListener("change", function () { self.fillIndicators(); }); });
      $("setupMsg").textContent = "";
      self.fillIndicators();
      if (self.loadedSet) self.applySetLock(true);
    }).catch(function (e) { $("setupMsg").textContent = e.message; });
  },
  fillIndicators: function () {
    if (document.querySelector('input[name="mode"]:checked').value !== "mastery") return;
    var units = this.selectedUnits(), levels = this.selectedLevels();
    var pool = scopeEntries(units, levels, $("pkToggle").checked);
    var counts = {};
    pool.forEach(function (e) { (e.indicators || []).forEach(function (c) { if (!/^PK\./.test(c)) counts[c] = (counts[c] || 0) + 1; }); });
    var codes = Object.keys(counts).sort();
    $("indChecks").innerHTML = codes.map(function (c) {
      var text = (COURSE.indicators || {})[c] || "";
      return '<label title="' + esc(text) + '"><input type="checkbox" value="' + esc(c) + '"> ' + esc(c) + " (" + counts[c] + ")</label>";
    }).join("") || '<span class="sub">No indicators in the selected units.</span>';
  },
  selectedUnits: function () { return Array.prototype.map.call($("unitChecks").querySelectorAll("input:checked"), function (cb) { return +cb.value; }); },
  selectedLevels: function () { return Array.prototype.map.call($("levelChecks").querySelectorAll("input:checked"), function (cb) { return +cb.value; }); },
  selectedIndicators: function () { return Array.prototype.map.call($("indChecks").querySelectorAll("input:checked"), function (cb) { return cb.value; }); },

  loadSet: function () {
    var self = this;
    var msg = $("setLoadMsg");
    var parsed = parseSetInput($("setCodeInput").value);
    if (parsed.error) { msg.className = "err"; msg.textContent = parsed.error; return; }
    msg.className = ""; msg.textContent = "Loading the set…";
    $("loadSetBtn").disabled = true;
    $("setConfirm").classList.add("hidden");
    var addrP = parsed.address ? Promise.resolve(parsed.address) : resolveSetCode(parsed.code);
    holdScrollDuring(addrP.then(function (address) {
      if (!address) throw new Error("That set code could not be opened. Check the code and try again. If the set was shared just now, it may still be registering.");
      return loadSetFrame(address, parsed.code);
    }).then(function (res) {
      $("loadSetBtn").disabled = false;
      var dealt = setQuestionsToDealt(res.questions);
      var total = res.questions.length;
      if (!dealt.length) {
        self.loadedSet = null;
        msg.className = "err";
        msg.textContent = "That set has " + total + (total === 1 ? " question" : " questions") + ", and none of them are multiple choice, so there is nothing for Rally to play. Build a set with multiple choice questions and try its code.";
        return;
      }
      self.loadedSet = { courseId: res.courseId, dealt: dealt, totalInSet: total };
      self._bankOk = true; self._maybeEnable();
      msg.className = ""; msg.textContent = "";
      var c = window.COURSES[res.courseId];
      var skipped = total - dealt.length;
      var line = "Set loaded: " + (c.title || c.shortName) + ". " + total + " questions in your set";
      line += skipped ? ", " + dealt.length + " playable in Rally; " + skipped + " written or numeric " + (skipped === 1 ? "question" : "questions") + " will be skipped." : ", and all of them will play.";
      line += " The set plays in its own order as a fixed list with Showcase scoring, whatever the mode above says. Create the room when you are ready.";
      $("setConfirmText").textContent = line;
      $("setConfirm").classList.remove("hidden");
      self.applySetLock(true);
    })).catch(function (e) {
      $("loadSetBtn").disabled = false;
      msg.className = "err";
      msg.textContent = (e && e.message) || "The set did not load. Check the link and try again.";
    });
  },
  clearSet: function () {
    this.loadedSet = null;
    $("setConfirm").classList.add("hidden");
    var msg = $("setLoadMsg");
    msg.className = ""; msg.textContent = "";
    $("setCodeInput").value = "";
    this.applySetLock(false);
    this.courseChanged();
  },
  /* While a set is loaded, the scope picks below the set box do not
     apply (the room comes from the set alone), so disable and dim
     them; clearing the set restores them exactly as they were. The
     room is created from the button inside the confirmation box,
     which runs the same createRoom path as the scope button. */
  applySetLock: function (on) {
    ["courseSel", "modeChecks", "unitChecks", "masterySetup", "levelChecks"].forEach(function (id) {
      var el = $(id);
      el.classList.toggle("dimmed", on);
      var lab = el.previousElementSibling;
      if (lab && lab.classList && lab.classList.contains("f")) lab.classList.toggle("dimmed", on);
    });
    $("courseSel").disabled = on;
    document.querySelectorAll('input[name="mode"]').forEach(function (r) { r.disabled = on; });
    ["unitChecks", "indChecks", "levelChecks"].forEach(function (id) {
      $(id).querySelectorAll("input").forEach(function (cb) { cb.disabled = on; });
    });
    $("createRoomBtn").classList.toggle("dimmed", on);
    if (on) $("createRoomBtn").disabled = true;
    /* The question count and the prior knowledge toggle do not
       apply to a set room either (the set fixes the count, and its
       questions play as they are), so they lock with the rest of
       the scope picks and come back on clear. The timer stays live
       and moves into the box with the toggles: it applies to set
       rooms. */
    $("countSel").disabled = on;
    $("countRow").classList.toggle("dimmed", on);
    var pk = $("pkToggle");
    pk.disabled = on;
    var pkLab = pk.closest ? pk.closest("label") : pk.parentNode;
    if (pkLab && pkLab.classList) pkLab.classList.toggle("dimmed", on);
    this.setTogglesToBox(on);
  },
  /* Three of the lower toggles DO apply to a set room: showing the
     question text on student devices, requiring a class ID to
     join, and music and sound effects (the third joined the move
     on December 1, 2026). While a set is loaded they move into the confirmation
     box, beside the Create the room button, so the teacher sets
     them there without scrolling down (Jason, Nov 26, 2026). They
     are the same elements the scope path uses, moved, never
     copied, so there is a single value and createRoom reads it the
     same way on both paths. Clearing the set puts them back in
     their exact original places, either side of the prior knowledge
     toggle, which never moves. The time per question control moves
     with them (Jason, Nov 26, 2026, later the same day): its label
     and select sit in the box above the Create the room button,
     and clearing the set restores them to their exact original
     place, between the question count and the toggles row. */
  setTogglesToBox: function (toBox) {
    var stem = $("stemToggle"), pk = $("pkToggle"), req = $("requireIdToggle"), snd = $("soundToggle");
    if (!stem || !pk || !req) return;
    var stemLab = stem.closest ? stem.closest("label") : stem.parentNode;
    var reqLab = req.closest ? req.closest("label") : req.parentNode;
    var sndLab = snd ? (snd.closest ? snd.closest("label") : snd.parentNode) : null;
    var pkLab = pk.closest ? pk.closest("label") : pk.parentNode;
    var timer = $("timerSel");
    var timerLab = timer ? document.querySelector('label[for="timerSel"]') : null;
    if (toBox) {
      var box = $("setToggles");
      if (!box) return;
      if (stemLab.parentNode !== box) box.appendChild(stemLab);
      if (reqLab.parentNode !== box) box.appendChild(reqLab);
      if (sndLab && sndLab.parentNode !== box) box.appendChild(sndLab);
      if (timer && timerLab) {
        var btnRow = $("createRoomFromSetBtn") ? $("createRoomFromSetBtn").parentNode : null;
        if (btnRow) {
          if (timerLab.parentNode !== btnRow.parentNode) btnRow.parentNode.insertBefore(timerLab, btnRow);
          if (timer.parentNode !== btnRow.parentNode) btnRow.parentNode.insertBefore(timer, btnRow);
        }
      }
    } else {
      var home = pkLab.parentNode;
      if (!home) return;
      if (stemLab.parentNode !== home) home.insertBefore(stemLab, pkLab);
      if (reqLab.parentNode !== home) home.appendChild(reqLab);
      if (sndLab && sndLab.parentNode !== home) home.appendChild(sndLab);
      if (timer && timerLab && home.parentNode) {
        if (timerLab.parentNode !== home.parentNode) home.parentNode.insertBefore(timerLab, home);
        if (timer.parentNode !== home.parentNode) home.parentNode.insertBefore(timer, home);
      }
    }
  },
  createRoomFromSet: function () {
    var ls = this.loadedSet;
    var c = window.COURSES[ls.courseId];
    var seen = {}, units = [];
    ls.dealt.forEach(function (d) { var u = d.entry.unit; if (!seen[u]) { seen[u] = 1; units.push(u); } });
    /* showStem, requireId, sound and timerSec are read from the controls
       as they sit in the confirmation box (applySetLock moved the
       very elements there), so what the teacher set in the box is
       exactly what the room gets. The count and the prior knowledge
       toggle play no part on this path. */
    var settings = {
      mode: "showcase", source: "set", courseId: ls.courseId, courseName: c.shortName,
      units: units, levels: [1, 2, 3], includePK: true,
      requireId: $("requireIdToggle").checked,
      timerSec: +$("timerSel").value, showStem: $("stemToggle").checked,
      sound: $("soundToggle").checked,
      count: ls.dealt.length,
      threshold: +$("thresholdSel").value,
      indicators: []
    };
    this.usedPrompts = {};
    this.dealt = ls.dealt.slice();
    this.openRoom(settings);
  },
  createRoom: function () {
    var self = this;
    RallySound.unlock(); /* this click is the device's audio gesture */
    if (this.loadedSet) { this.createRoomFromSet(); return; }
    var units = this.selectedUnits(), levels = this.selectedLevels();
    if (!units.length) { $("setupMsg").textContent = "Pick at least one unit."; return; }
    var mode = document.querySelector('input[name="mode"]:checked').value;
    var settings = {
      mode: mode, source: "course", courseId: COURSE.id, courseName: COURSE.shortName,
      units: units, levels: levels, includePK: $("pkToggle").checked,
      requireId: $("requireIdToggle").checked,
      timerSec: +$("timerSel").value, showStem: $("stemToggle").checked,
      sound: $("soundToggle").checked,
      count: +$("countSel").value,
      threshold: +$("thresholdSel").value,
      indicators: this.selectedIndicators()
    };
    if (mode === "mastery" && !settings.indicators.length) { $("setupMsg").textContent = "Pick at least one indicator to master."; return; }
    var pool = scopeEntries(units, levels, settings.includePK);
    var mcPool = pool.filter(function (e) { return e.kind !== "text"; });
    if (mode === "showcase") {
      this.usedPrompts = {}; this.dealt = [];
      var guard = 0;
      while (this.dealt.length < settings.count && guard < settings.count * 3) {
        guard++;
        var d = dealMC(pool, this.usedPrompts, null);
        if (!d) break;
        this.dealt.push(d);
      }
      if (this.dealt.length < Math.min(3, settings.count)) { $("setupMsg").textContent = "That scope holds only " + this.dealt.length + " multiple choice questions. Widen the units or levels."; return; }
      settings.count = this.dealt.length;
    }
    this.openRoom(settings);
  },
  openRoom: function (settings) {
    var self = this;
    var mode = settings.mode;
    this.settings = settings;
    this._finishCounted = false;
    var code = randStr(6);
    this.code = code;
    var roomData = {
      created: Relay.TIMESTAMP(), state: "lobby", courseId: settings.courseId,
      courseName: settings.courseName, mode: mode, timerSec: settings.timerSec,
      showStem: settings.showStem, total: mode === "showcase" ? settings.count : 0,
      players: {}, answers: {}
    };
    if (mode === "mastery") {
      this.mastery = settings.indicators.map(function (c) { return { code: c, asked: 0, acc: [], status: "working" }; });
      roomData.mastery = this.mastery.map(function (m) { return { code: m.code, status: m.status, asked: 0 }; });
    }
    /* Class ID package (November 26, 2026): the room records whether
       a class ID is required to join, and, when this browser has
       WebCrypto, the public half of a fresh key pair for the room.
       Students encrypt their class ID with that key; the private
       half never leaves this browser. It is kept in session storage
       under the room code so a reload in this tab can restore it.
       Without WebCrypto there is simply no key in the room, and IDs
       stay out of the room entirely, as before. */
    roomData.requireId = !!settings.requireId;
    /* Sound (December 1, 2026): the room records the host's
       music and sound effects toggle beside requireId, and
       student devices honour it, so a room created with sound
       off is silent everywhere, beeps included. */
    roomData.sound = !!settings.sound;
    this.cidMap = {}; this._cidSeen = {}; this._privKey = null; this._privTried = false;
    var keyReady = RallyCrypto.generateHostKeys().then(function (keys) {
      if (!keys) return;
      roomData.pubKey = keys.pubJwk;
      self._privKey = keys.privKey;
      try { sessionStorage.setItem("rallyPriv:" + code, JSON.stringify(keys.privJwk)); } catch (e) {}
    });
    $("createRoomBtn").disabled = true;
    $("createRoomFromSetBtn").disabled = true;
    var created = function () {
      self.phase = "lobby";
      /* Anonymous usage counting (December 1, 2026): one count
         per room actually created, on both creation paths (they
         both funnel through openRoom). The dimensions are the
         mode, the source and the course id; the room code is
         never sent. */
      countEvent("room_created", [settings.mode, settings.source || "course", settings.courseId]);
      $("hostSetup").classList.add("hidden");
      $("hostLobby").classList.remove("hidden");
      $("roomCodeBig").textContent = code;
      $("muteBtn").classList.remove("hidden");
      RallySound.setEnabled(self.settings.sound !== false);
      RallySound.startMusic("lobby");
      self.unlisten = Relay.listen("rooms/" + code, function (room) { self.onRoom(room); });
    };
    var failed = function (e) {
      $("createRoomBtn").disabled = !!self.loadedSet;
      $("createRoomFromSetBtn").disabled = !self.loadedSet;
      $("setupMsg").textContent = "The room could not be created: " + (e.message || e);
    };
    if (RallyCrypto.available()) {
      /* Key generation is async, so the room is created once the
         public key is ready to ride in it. */
      keyReady.then(function () { return Relay.create("rooms/" + code, roomData); }).then(created).catch(failed);
    } else {
      Relay.create("rooms/" + code, roomData).then(created).catch(failed);
    }
  },
  onRoom: function (room) {
    this.room = room;
    this.syncCids(room);
    if (this.phase === "lobby") this.renderLobby();
    if (this.phase === "playing") this.renderBoardPlayers();
  },
  /* Restore the room's private key from session storage when this
     page did not generate it itself (a host reload in the same tab).
     Runs at most once per room on this page; a missing or unreadable
     key simply leaves the CSV to use generated names. */
  ensurePriv: function () {
    if (this._privKey || this._privTried || !this.code) return;
    this._privTried = true;
    var self = this, raw = null;
    try { raw = sessionStorage.getItem("rallyPriv:" + this.code); } catch (e) {}
    if (!raw) return;
    var jwk = null;
    try { jwk = JSON.parse(raw); } catch (e) {}
    RallyCrypto.importPriv(jwk).then(function (key) {
      if (!key) return;
      self._privKey = key;
      self._cidSeen = {};
      self.syncCids(self.room);
    });
  },
  /* Keep the decrypted class ID map current as room snapshots
     arrive. Each distinct ciphertext is decrypted once; the plain
     IDs live only in this map, on this screen, for the CSV. A
     corrected ID writes a fresh ciphertext, which is picked up the
     same way. */
  syncCids: function (room) {
    if (!room || !room.players) return;
    this.ensurePriv();
    if (!this._privKey) return;
    var self = this;
    Object.keys(room.players).forEach(function (pid) {
      var enc = (room.players[pid] || {}).cidEnc;
      if (!enc || self._cidSeen[pid] === enc) return;
      self._cidSeen[pid] = enc;
      RallyCrypto.decrypt(self._privKey, enc).then(function (plain) {
        if (plain != null && self._cidSeen[pid] === enc) self.cidMap[pid] = plain;
      });
    });
  },
  playersList: function () {
    var p = (this.room && this.room.players) || {};
    return Object.keys(p).map(function (pid) { var v = p[pid]; v._pid = pid; return v; })
      .filter(function (v) { return !v.removed; })
      .sort(function (a, b) { return (a.name || "") < (b.name || "") ? -1 : 1; });
  },
  renderLobby: function () {
    var list = this.playersList();
    var now = Relay.now();
    $("lobbyCount").textContent = list.length;
    $("lobbyPlayers").innerHTML = list.map(function (v) {
      var stale = v.gone || (v.lastSeen && now - v.lastSeen > 30000);
      return '<span class="player' + (stale ? " stale" : "") + '"><span class="av">' + esc(v.avatar || "🙂") + "</span>" + esc(v.name || "Player") +
        ' <button type="button" data-remove="' + v._pid + '">Remove</button></span>';
    }).join("") || '<span class="sub">No one has joined yet.</span>';
    $("lobbyPlayers").querySelectorAll("[data-remove]").forEach(function (b) {
      b.addEventListener("click", function () { Relay.update("rooms/" + Host.code + "/players/" + b.getAttribute("data-remove"), { removed: true }); });
    });
    $("startGameBtn").disabled = list.length < 1;
    $("lobbyMsg").textContent = list.length ? "" : "The Start button wakes up when the first student joins.";
  },
  cancelRoom: function () {
    RallySound.stopMusic();
    if (this.unlisten) this.unlisten();
    if (this.code) Relay.remove("rooms/" + this.code);
    location.reload();
  },
  startGame: function () {
    RallySound.unlock();
    RallySound.stopMusic(); /* the lobby tune ends as the game starts */
    this.phase = "playing";
    countEvent("game_started", [this.settings.mode]);
    this.scores = {}; this.perQ = []; this.cur = -1;
    this.playersList().forEach(function (v) { Host.scores[v._pid] = 0; });
    $("hostLobby").classList.add("hidden");
    $("hostBoard").classList.remove("hidden");
    this.nextQuestion();
  },
  masteryCurrent: function () {
    if (!this.mastery) return null;
    for (var i = 0; i < this.mastery.length; i++) if (this.mastery[i].status === "working") return this.mastery[i];
    return null;
  },
  nextQuestion: function () {
    var self = this;
    var s = this.settings;
    if (s.mode === "mastery") {
      var m = this.masteryCurrent();
      if (!m) { this.finishGame(); return; }
      var pool = scopeEntries(s.units, s.levels, s.includePK);
      var d = dealMC(pool, this.usedPrompts, m.code) || dealMC(pool, {}, m.code);
      if (!d) { m.status = "out"; this.publishMastery(); this.nextQuestion(); return; }
      this.currentDealt = d; m.asked++;
    } else {
      this.cur++;
      if (this.cur >= this.dealt.length) { this.finishGame(); return; }
      this.currentDealt = this.dealt[this.cur];
    }
    var payload = questionPayload(this.currentDealt);
    var qn = this.perQ.length;
    payload.n = qn + 1;
    payload.total = s.mode === "showcase" ? s.count : 0;
    if (s.mode === "mastery") payload.masteryCode = this.masteryCurrent() ? this.masteryCurrent().code : "";
    this.currentPayload = payload;
    this.expected = {};
    this.playersList().forEach(function (v) { self.expected[v._pid] = 1; });
    this.answers = {};
    /* The question opens in the start-lights phase. startedAt is
       the green moment, LIGHTS_MS after the lamps start, and the
       deadline hangs off it, so the timer and the speed window run
       from green, exactly as they ran from publish before. */
    var lightsAt = Relay.now();
    var startedAt = lightsAt + LIGHTS_MS;
    this.currentStartedAt = startedAt;
    Relay.update("rooms/" + this.code, {
      state: "q", phase: "lights", qn: qn, question: payload,
      lightsAt: lightsAt, startedAt: startedAt, deadline: startedAt + s.timerSec * 1000,
      correct: null, reveal: null
    });
    this.renderBoardLights();
    this.startLights();
    if (this.unAnswers) this.unAnswers();
    this.unAnswers = Relay.listen("rooms/" + this.code + "/answers/" + qn, function (a) {
      self.answers = a || {};
      self.checkAllAnswered();
      self.renderBoardPlayers();
    });
    var tick = function () {
      var left = self.currentDeadline() - Relay.now();
      self.renderTimer(left);
      if (left <= 0) { self.closeQuestion(); return; }
      self.timerInt = setTimeout(tick, 200);
    };
    tick();
  },
  currentDeadline: function () { return this.room && this.room.deadline ? this.room.deadline : 0; },
  renderBoardLights: function () {
    var p = this.currentPayload, s = this.settings;
    var head = s.mode === "mastery"
      ? "Mastering indicator " + esc(p.masteryCode || "") + " · Question " + p.n
      : "Question " + p.n + " of " + p.total;
    $("hostBoard").innerHTML = CHECKERS +
      "<h2>" + head + ' <span class="sub" id="answeredCount"></span></h2>' +
      '<div id="boardLights">' + lampsHtml(0, false) + "</div>" +
      '<p class="lightsmsg">Get ready…</p>' +
      '<div class="players" id="boardPlayers"></div>';
    this.renderBoardPlayers();
  },
  startLights: function () {
    if (this.lightsInt) clearInterval(this.lightsInt);
    var self = this;
    var beeped = 0; /* lamps already beeped for, this question */
    var step = function () {
      var left = self.currentStartedAt - Relay.now();
      var lit = litCount(left);
      var el = $("boardLights");
      if (el) el.innerHTML = lampsHtml(lit, false);
      while (beeped < lit) { beeped++; RallySound.beep("red"); }
      if (left <= 0) {
        RallySound.beep("green");
        clearInterval(self.lightsInt); self.lightsInt = null;
        Relay.update("rooms/" + self.code, { phase: "live" });
        self.renderBoardQuestion();
      }
    };
    step();
    this.lightsInt = setInterval(step, 120);
  },
  checkAllAnswered: function () {
    if (this.phase !== "playing" || !this.room || this.room.state !== "q") return;
    if (this.room.phase === "lights") return; /* nobody can have answered yet */
    var now = Relay.now();
    var players = (this.room.players) || {};
    var waiting = 0;
    for (var pid in this.expected) {
      var pv = players[pid];
      var stale = !pv || pv.removed || pv.gone || (pv.lastSeen && now - pv.lastSeen > 30000);
      if (stale) { delete this.expected[pid]; continue; }
      if (!this.answers[pid]) waiting++;
    }
    if (waiting === 0 && Object.keys(this.expected).length >= 0) this.closeQuestion();
  },
  closeQuestion: function () {
    if (!this.room || this.room.state !== "q") return;
    if (this.timerInt) { clearTimeout(this.timerInt); this.timerInt = null; }
    if (this.lightsInt) { clearInterval(this.lightsInt); this.lightsInt = null; }
    var s = this.settings, dealt = this.currentDealt, q = dealt.q;
    var startedAt = this.room.startedAt, deadline = this.room.deadline, windowMs = Math.max(1, deadline - startedAt);
    var split = q.options.map(function () { return 0; });
    var points = {}, rightCount = 0, answered = 0;
    var perPlayer = {};
    for (var pid in this.answers) {
      var a = this.answers[pid];
      if (!a || typeof a.c !== "number") continue;
      answered++;
      if (a.c >= 0 && a.c < split.length) split[a.c]++;
      var ok = a.c === q.correct;
      if (ok) rightCount++;
      var pts = 0;
      if (ok) {
        if (s.mode === "mastery") pts = 100;
        else { var frac = Math.max(0, Math.min(1, (deadline - (a.ts || deadline)) / windowMs)); pts = 600 + Math.round(400 * frac); }
      }
      points[pid] = pts;
      this.scores[pid] = (this.scores[pid] || 0) + pts;
      perPlayer[pid] = { c: a.c, ok: ok, pts: pts };
    }
    var rec = {
      n: this.perQ.length + 1, entryId: dealt.entry.id, unit: dealt.entry.unit,
      indicators: (dealt.entry.indicators || []).slice(), level: dealt.entry.level,
      prompt: q.prompt, options: q.options.slice(), correct: q.correct,
      split: split, answered: answered, right: rightCount, perPlayer: perPlayer
    };
    this.perQ.push(rec);
    if (s.mode === "mastery") {
      var m = this.masteryCurrent();
      if (m) {
        var acc = answered ? rightCount / answered : 0;
        m.acc.push(acc);
        var last3 = m.acc.slice(-3);
        var avg = last3.reduce(function (x, y) { return x + y; }, 0) / last3.length;
        if (m.asked >= 3 && avg >= s.threshold) m.status = "cleared";
        else if (m.asked >= 8) m.status = "notyet";
        this.publishMastery();
      }
    }
    var scoreUpdates = {};
    for (var pid2 in this.scores) scoreUpdates["players/" + pid2 + "/score"] = this.scores[pid2];
    scoreUpdates.state = "reveal";
    scoreUpdates.correct = q.correct;
    scoreUpdates.reveal = { split: split, points: points, solution: q.solution || "", right: rightCount, answered: answered };
    Relay.update("rooms/" + this.code, scoreUpdates);
    this.renderBoardReveal(rec);
  },
  publishMastery: function () {
    Relay.update("rooms/" + this.code, { mastery: this.mastery.map(function (m) { return { code: m.code, status: m.status, asked: m.asked }; }) });
  },
  leaderboard: function (n) {
    var players = (this.room && this.room.players) || {};
    var rows = Object.keys(this.scores).map(function (pid) {
      return { pid: pid, name: (players[pid] || {}).name || "Player", avatar: (players[pid] || {}).avatar || "🙂", score: this.scores[pid] || 0 };
    }, this).filter(function (r) { return !(players[r.pid] || {}).removed; });
    rows.sort(function (a, b) { return b.score - a.score; });
    rows.forEach(function (r, i) { r.rank = i + 1; });
    return n ? rows.slice(0, n) : rows;
  },
  renderTimer: function (left) {
    var bar = $("timerFill"), txt = $("timerText");
    if (!bar) return;
    var total = this.settings.timerSec * 1000;
    var pct = Math.max(0, Math.min(100, left / total * 100));
    bar.style.width = pct + "%";
    bar.className = left < 6000 ? "low" : "";
    if (txt) txt.textContent = Math.max(0, Math.ceil(left / 1000)) + "s";
  },
  renderBoardQuestion: function () {
    var p = this.currentPayload, s = this.settings;
    var head = s.mode === "mastery"
      ? "Mastering indicator " + esc(p.masteryCode || "") + " · Question " + p.n
      : "Question " + p.n + " of " + p.total;
    $("hostBoard").innerHTML = CHECKERS +
      "<h2>" + head + ' <span class="sub" id="answeredCount"></span></h2>' +
      lightsOutHtml() +
      '<div class="timerbar"><div id="timerFill"></div></div>' +
      '<div class="rowflex"><span class="bigstat" id="timerText"></span>' +
      '<button type="button" class="alt" id="addTimeBtn">+15 seconds</button>' +
      '<button type="button" id="endQBtn">End the question</button></div>' +
      '<div class="boardq"><div class="qprompt">' + p.prompt + "</div>" +
      (p.figure ? '<div class="fig">' + p.figure + "</div>" : "") +
      '<div class="opts">' + p.options.map(function (o, i) {
        return '<div class="opt"><span class="tag">' + "ABCD"[i] + "</span>" + o + "</div>";
      }).join("") + "</div></div>" +
      '<div class="players" id="boardPlayers"></div>';
    mathIn($("hostBoard"));
    var self = this;
    $("addTimeBtn").addEventListener("click", function () {
      Relay.update("rooms/" + self.code, { deadline: self.currentDeadline() + 15000 });
    });
    $("endQBtn").addEventListener("click", function () { self.closeQuestion(); });
    this.renderBoardPlayers();
  },
  renderBoardPlayers: function () {
    var el = $("boardPlayers");
    if (!el || !this.room) return;
    var now = Relay.now();
    var players = this.playersList();
    el.innerHTML = players.map(function (v) {
      var stale = v.gone || (v.lastSeen && now - v.lastSeen > 30000);
      var answered = Host.room.state === "q" && Host.answers && Host.answers[v._pid];
      return '<span class="player' + (stale ? " stale" : "") + '"><span class="av">' + esc(v.avatar || "🙂") + "</span>" + esc(v.name || "Player") + (answered ? " ✓" : "") + "</span>";
    }).join("");
    var ac = $("answeredCount");
    if (ac && this.room.state === "q") {
      var n = Object.keys(this.answers || {}).length;
      ac.textContent = "· " + n + " of " + players.length + " answered";
    }
  },
  renderBoardReveal: function (rec) {
    var s = this.settings;
    var top = this.leaderboard(5);
    var pct = rec.answered ? Math.round(rec.right / rec.answered * 100) : 0;
    var head = s.mode === "mastery"
      ? "Indicator " + esc((rec.indicators || []).join(", ")) + ": " + pct + "% correct"
      : "Question " + rec.n + ": " + pct + "% correct";
    $("hostBoard").innerHTML = CHECKERS +
      "<h2>" + head + "</h2>" +
      '<div class="boardq"><div class="qprompt">' + rec.prompt + "</div>" +
      '<div class="opts">' + rec.options.map(function (o, i) {
        var cls = i === rec.correct ? "opt correct" : "opt";
        return '<div class="' + cls + '"><span class="tag">' + "ABCD"[i] + '</span>' + o + '<span class="split">' + (rec.split[i] || 0) + "</span></div>";
      }).join("") + "</div></div>" +
      (rec.solution ? '<div class="card" style="background:#f7faf7;"><b>Solution.</b> <span id="solSpan">' + rec.solution + "</span></div>" : "") +
      "<h2>Top five</h2>" +
      "<table>" + top.map(function (r) { return "<tr><td>" + r.rank + '</td><td><span style="font-size:1.3rem;">' + esc(r.avatar) + "</span> " + esc(r.name) + "</td><td>" + r.score + "</td></tr>"; }).join("") + "</table>" +
      '<div class="rowflex"><button type="button" class="big good" id="nextQBtn">' + (this.isLast() ? "Finish the game" : "Next question") + "</button></div>";
    mathIn($("hostBoard"));
    var self = this;
    $("nextQBtn").addEventListener("click", function () { self.nextQuestion(); });
  },
  isLast: function () {
    if (this.settings.mode === "mastery") return !this.masteryCurrent();
    return this.cur >= this.dealt.length - 1;
  },
  finishGame: function () {
    var s = this.settings;
    /* One game_finished count per game, from the host only
       (December 1, 2026); the guard keeps a repeat call from
       recounting. */
    if (!this._finishCounted) { this._finishCounted = true; countEvent("game_finished", [s.mode]); }
    var board = this.leaderboard(0);
    var players = (this.room && this.room.players) || {};
    var updates = { state: "final" };
    var classMissed = {};
    this.perQ.forEach(function (rec) {
      var acc = rec.answered ? rec.right / rec.answered : 1;
      if (acc < 0.7) (rec.indicators || []).forEach(function (c) { classMissed[c] = 1; });
    });
    if (s.mode === "mastery" && this.mastery) this.mastery.forEach(function (m) { if (m.status !== "cleared") classMissed[m.code] = 1; });
    var classCodes = Object.keys(classMissed).slice(0, 6);
    /* The practice link needs the units of the questions that carried
       each missed code (app units, which do not always match the code
       numbers), or the Review Apps builder drops the codes. */
    var codeUnit = {};
    this.perQ.forEach(function (rec) {
      (rec.indicators || []).forEach(function (c) { if (codeUnit[c] == null) codeUnit[c] = rec.unit; });
    });
    var unitsFor = function (codes) {
      var seen = {}, out = [];
      codes.forEach(function (c) { var u = codeUnit[c]; if (u != null && !seen[u]) { seen[u] = 1; out.push(u); } });
      return out.length ? out : s.units;
    };
    updates.classPractice = practiceLink(s.courseId, classCodes, unitsFor(classCodes));
    var self = this;
    board.forEach(function (r) {
      var missed = {}, right = 0, total = 0;
      self.perQ.forEach(function (rec) {
        var pp = rec.perPlayer[r.pid];
        if (!pp) return;
        total++;
        if (pp.ok) right++; else (rec.indicators || []).forEach(function (c) { missed[c] = 1; });
      });
      var missedCodes = Object.keys(missed);
      updates["results/" + r.pid] = {
        score: r.score, rank: r.rank, right: right, total: total,
        missed: missedCodes,
        practice: practiceLink(s.courseId, missedCodes.slice(0, 6), unitsFor(missedCodes))
      };
    });
    Relay.update("rooms/" + this.code, updates);
    this.renderFinal(board, classCodes);
  },
  renderFinal: function (board, classCodes) {
    $("hostBoard").classList.add("hidden");
    var el = $("hostFinal");
    el.classList.remove("hidden");
    RallySound.startMusic("winners"); /* the podium screen's tune */
    RallyFX.start(); /* bursts synced to the tune's firework pops */
    var s = this.settings;
    var missedQs = this.perQ.filter(function (r) { return r.answered && r.right < r.answered; })
      .sort(function (a, b) { return (a.right / a.answered) - (b.right / b.answered); }).slice(0, 3);
    this.reviewList = missedQs;
    var html = CHECKERS + "<h2>Game over: " + esc(s.courseName) + "</h2>";
    if (s.mode === "mastery" && this.mastery) {
      html += "<h2>Indicators</h2><p>" + this.mastery.map(function (m) {
        return '<span class="chip ' + (m.status === "cleared" ? "done" : "open") + '">' + esc(m.code) + (m.status === "cleared" ? " cleared" : " not yet") + "</span>";
      }).join("") + "</p>";
    } else {
      html += '<div class="podium">' + podiumCars(board.slice(0, 3), true) + "</div>";
    }
    html += "<h2>All players</h2><table><tr><th>Rank</th><th>Player</th><th>Score</th><th>Correct</th></tr>" +
      board.map(function (r) {
        var right = 0, total = 0;
        Host.perQ.forEach(function (rec) { var pp = rec.perPlayer[r.pid]; if (pp) { total++; if (pp.ok) right++; } });
        return "<tr><td>" + r.rank + "</td><td>" + esc(r.avatar) + " " + esc(r.name) + "</td><td>" + r.score + "</td><td>" + right + " of " + total + "</td></tr>";
      }).join("") + "</table>";
    if (missedQs.length) {
      html += "<h2>Review the most-missed questions</h2><div class='rowflex'>" + missedQs.map(function (r, i) {
        return '<button type="button" class="alt" data-review="' + i + '">Question ' + r.n + " (" + Math.round(r.right / Math.max(1, r.answered) * 100) + "% correct)</button>";
      }).join("") + "</div><div id='reviewSlot'></div>";
    }
    html += "<h2>Results</h2><div class='rowflex'>" +
      '<button type="button" class="good" id="csvBtn">Download the results (CSV)</button>' +
      '<button type="button" class="danger" id="endRoomBtn">End the game and delete the room</button></div>' +
      "<p class='sub'>Students who want their results recorded can share them from their own screen now, with their class ID. The room code for the shared results sheet is <b>" + esc(this.code) + "</b>. Keep this page open until sharing is done, then end the game.</p>";
    el.innerHTML = html;
    var self = this;
    el.querySelectorAll("[data-review]").forEach(function (b) {
      b.addEventListener("click", function () { self.showReview(+b.getAttribute("data-review")); });
    });
    $("csvBtn").addEventListener("click", function () { self.downloadCsv(board); });
    $("endRoomBtn").addEventListener("click", function () {
      RallySound.stopMusic();
      $("muteBtn").classList.add("hidden");
      if (self.unlisten) self.unlisten();
      Relay.remove("rooms/" + self.code);
      el.innerHTML = "<h2>Room closed</h2><p>The room and its data are deleted. Thanks for playing.</p><button type='button' onclick='location.reload()'>Back to the start</button>";
    });
  },
  showReview: function (i) {
    var rec = this.reviewList[i];
    if (!rec) return;
    Relay.update("rooms/" + this.code, {
      state: "review",
      review: { prompt: rec.prompt, options: rec.options, correct: rec.correct, solution: rec.solution || "" }
    });
    var slot = $("reviewSlot");
    slot.innerHTML = '<div class="boardq"><div class="qprompt">' + rec.prompt + "</div>" +
      '<div class="opts">' + rec.options.map(function (o, j) {
        return '<div class="opt' + (j === rec.correct ? " correct" : "") + '"><span class="tag">' + "ABCD"[j] + "</span>" + o + "</div>";
      }).join("") + "</div>" +
      (rec.solution ? "<p><b>Solution.</b> " + rec.solution + "</p>" : "") +
      '<button type="button" class="alt" id="reviewBack">Back to the results</button></div>';
    mathIn(slot);
    $("reviewBack").addEventListener("click", function () {
      Relay.update("rooms/" + Host.code, { state: "final" });
      slot.innerHTML = "";
    });
  },
  downloadCsv: function (board) {
    var s = this.settings, L = [];
    L.push("Review Rally results");
    L.push("Course," + csvq(s.courseName));
    L.push("Mode," + (s.mode === "mastery" ? "Mastery" : "Showcase"));
    L.push("Session code," + this.code);
    L.push("Date," + new Date().toString());
    L.push("");
    L.push("STUDENTS");
    L.push("Rank,Player,Score,Correct,Answered");
    /* A student who gave their class ID is labelled by it in place
       of their generated name (Jason's ruling, November 26, 2026).
       The IDs reach this map only by decryption, here on the host
       screen; they appear in no other output of the game. */
    var labelFor = function (r) { return Host.cidMap[r.pid] || r.name; };
    board.forEach(function (r) {
      var right = 0, total = 0;
      Host.perQ.forEach(function (rec) { var pp = rec.perPlayer[r.pid]; if (pp) { total++; if (pp.ok) right++; } });
      L.push([r.rank, csvq(labelFor(r)), r.score, right, total].join(","));
    });
    L.push("");
    L.push("STUDENT RESPONSES");
    L.push(["Player"].concat(this.perQ.map(function (rec) { return "Q" + rec.n; })).join(","));
    L.push(["Correct answer"].concat(this.perQ.map(function (rec) { return "ABCDE"[rec.correct]; })).join(","));
    board.forEach(function (r) {
      var cells = [csvq(labelFor(r))];
      Host.perQ.forEach(function (rec) {
        var pp = rec.perPlayer[r.pid];
        cells.push(pp ? "ABCDE"[pp.c] + (pp.ok ? " ✓" : " ✗") : "");
      });
      L.push(cells.join(","));
    });
    L.push("");
    L.push("QUESTIONS");
    L.push("Number,Indicators,Level,Unit,Answered,Correct,Percent correct,Option split,Question");
    this.perQ.forEach(function (rec) {
      var pct = rec.answered ? Math.round(rec.right / rec.answered * 100) : "";
      L.push([rec.n, csvq((rec.indicators || []).join(" ")), rec.level, rec.unit, rec.answered, rec.right, pct, csvq(rec.split.join(" / ")), csvq(plainQ(rec.prompt))].join(","));
    });
    L.push("");
    L.push("INDICATORS");
    L.push("Indicator,Questions,Answers,Correct,Percent correct,Needs attention");
    var agg = {};
    this.perQ.forEach(function (rec) {
      (rec.indicators || []).forEach(function (c) {
        agg[c] = agg[c] || { q: 0, a: 0, r: 0 };
        agg[c].q++; agg[c].a += rec.answered; agg[c].r += rec.right;
      });
    });
    Object.keys(agg).sort().forEach(function (c) {
      var a = agg[c], pct = a.a ? Math.round(a.r / a.a * 100) : "";
      L.push([c, a.q, a.a, a.r, pct, (a.a && pct < 60) ? "YES" : ""].join(","));
    });
    if (s.mode === "mastery" && this.mastery) {
      L.push("");
      L.push("MASTERY");
      L.push("Indicator,Questions asked,Status");
      this.mastery.forEach(function (m) { L.push([m.code, m.asked, m.status === "cleared" ? "Cleared" : "Not yet"].join(",")); });
    }
    // The \uFEFF byte order mark makes Excel open the file as UTF-8, so the
    // check and cross marks in STUDENT RESPONSES render instead of mojibake
    // (Jason's test CSV, November 26, 2026).
    download(s.courseName + " game results - " + stampFile(new Date()) + ".csv", "\uFEFF" + L.join("\r\n"), "text/csv");
    countEvent("csv_downloaded", []);
  }
};
function csvq(v) {
  v = String(v == null ? "" : v);
  return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
}
function practiceLink(courseId, codes, units) {
  var base = "https://cdli-nlschools.github.io/ReviewApps/?course=" + encodeURIComponent(courseId);
  if (codes && codes.length) {
    /* The units must travel with the codes. The Review Apps builder
       only renders indicator checkboxes for units already selected,
       so an indicator-only link arrives with its codes unselected
       and an empty pool, and Start does nothing (field report,
       Nov 25, 2026). With the units present, the codes land selected
       and the practice set starts on its own when the link opens. */
    var u = (units && units.length) ? "&unit=" + encodeURIComponent(units.join(",")) : "";
    return base + u + "&indicator=" + encodeURIComponent(codes.join(",")) + "&count=10";
  }
  if (units && units.length) return base + "&unit=" + encodeURIComponent(units.join(",")) + "&count=10";
  return base + "&count=10";
}
