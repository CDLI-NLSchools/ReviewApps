"use strict";
/* =====================================================================
   Review Rally shared core (landing split, December 1, 2026).
   Loaded by BOTH pages, game.html (players) and host.html (hosts):
   the realtime Relay, the class ID crypto, the small utilities,
   the racing theme pieces, the generated names and avatars, and
   the results-sharing form constants. This file is the single
   source for everything the two pages share; page-specific code
   lives in the pages themselves (Play in game.html, Host and the
   engine in rally-host.js). Never copy part of this file into a
   page: change it here and both pages change together.
   ===================================================================== */
/* =====================================================================
   Review Rally (the Review Apps game mode, pilot), November 2026.
   A standalone page: it loads the same courses.js registry and bank
   files as the Review Apps shell and never touches index.html.

   PORTABILITY SEAM: every call to the realtime service goes through
   the Relay object below. The rest of the page (host, student, dealing,
   scoring, CSV) uses only Relay's plain interface: init, test, create,
   read, write, update, listen, answer, heartbeat, remove, close.
   Moving to another service means rewriting Relay and nothing else.
   ===================================================================== */
var firebaseConfig = {
  apiKey: "AIzaSyCruOBvuhF5QbknXgpBb12rqlcZh68-KYg",
  authDomain: "cdli-review-apps-game.firebaseapp.com",
  databaseURL: "https://cdli-review-apps-game-default-rtdb.firebaseio.com",
  projectId: "cdli-review-apps-game",
  appId: "1:346444647207:web:ab5d57e944cba49cda3702"
};

var Relay = (function () {
  var db = null, offset = 0;
  function init() {
    if (db) return true;
    if (typeof firebase === "undefined" || !firebase.database) return false;
    var app = firebase.initializeApp(firebaseConfig, "game" + Math.random().toString(36).slice(2, 8));
    db = firebase.database(app);
    db.ref(".info/serverTimeOffset").on("value", function (s) { offset = s.val() || 0; });
    return true;
  }
  function now() { return Date.now() + offset; }
  function ref(path) { if (!db) init(); return db.ref(path); }
  /* The probe test: connect, write a record, hear it back live, delete it. */
  function test() {
    return new Promise(function (resolve, reject) {
      if (!init()) { reject(new Error("The game tools could not be loaded (gstatic.com may be blocked).")); return; }
      var id = "t" + Math.random().toString(36).slice(2, 12), token = Math.random().toString(36).slice(2, 12);
      var pref = db.ref("probes/" + id), done = false;
      var connTimer = setTimeout(function () { if (!done) { done = true; reject(new Error("Could not connect to the game service.")); } }, 15000);
      db.ref(".info/connected").on("value", function (snap) {
        if (snap.val() !== true || done) return;
        clearTimeout(connTimer);
        var rt = setTimeout(function () { if (!done) { done = true; reject(new Error("Connected, but the live channel did not deliver.")); } }, 15000);
        pref.on("value", function (s2) {
          var v = s2.val();
          if (!v || v.token !== token || done) return;
          done = true; clearTimeout(rt);
          pref.off(); pref.remove();
          resolve(true);
        });
        pref.set({ token: token, ts: Date.now() }).catch(function (e) { if (!done) { done = true; clearTimeout(rt); reject(e); } });
      });
    });
  }
  return {
    init: init, now: now, test: test,
    create: function (path, data) { return ref(path).set(data); },
    write: function (path, data) { return ref(path).set(data); },
    update: function (path, data) { return ref(path).update(data); },
    read: function (path) { return ref(path).once("value").then(function (s) { return s.val(); }); },
    listen: function (path, cb) { var r = ref(path); r.on("value", function (s) { cb(s.val()); }); return function () { r.off(); }; },
    answer: function (code, qn, pid, choice) {
      return ref("rooms/" + code + "/answers/" + qn + "/" + pid).set({ c: choice, ts: firebase.database.ServerValue.TIMESTAMP });
    },
    heartbeat: function (code, pid, first) {
      var r = ref("rooms/" + code + "/players/" + pid);
      /* Every heartbeat also clears the gone flag. A phone whose
         connection blips (screen dimming, network handover) gets marked
         gone by the disconnect write below; without this clear, the
         player stayed "gone" forever and the host stopped waiting for
         their answers, ending questions early for everyone. */
      r.update({ lastSeen: firebase.database.ServerValue.TIMESTAMP, gone: false });
      if (first) r.onDisconnect().update({ gone: true });
    },
    remove: function (path) { return ref(path).remove(); },
    TIMESTAMP: function () { return firebase.database.ServerValue.TIMESTAMP; }
  };
})();

/* ---------------- class ID encryption (November 26, 2026) --------------
   A student's class ID is the one piece of real identity the game
   handles, and it is never stored or shown in plain text. At room
   creation the host browser makes a fresh RSA-OAEP key pair: the
   public half rides in the room record, the private half stays in
   the host browser (and in session storage, so a reload in the same
   tab can restore it) and is never written to the room. A student
   who gives a class ID encrypts it with the public key; only the
   host can decrypt it, and only to label that student in the CSV.
   Every function here fails soft: when WebCrypto is unavailable or
   any step errors, the caller gets null and the game runs exactly
   as it did before this feature existed. */
var RallyCrypto = (function () {
  var ALG = { name: "RSA-OAEP", hash: "SHA-256" };
  function available() {
    try { return !!(window.crypto && window.crypto.subtle && window.TextEncoder && window.TextDecoder); }
    catch (e) { return false; }
  }
  function b64(buf) {
    var u = new Uint8Array(buf), s = "";
    for (var i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(s);
  }
  function unb64(str) {
    var s = atob(String(str || "")), u = new Uint8Array(s.length);
    for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u.buffer;
  }
  function generateHostKeys() {
    if (!available()) return Promise.resolve(null);
    return window.crypto.subtle.generateKey(
      { name: "RSA-OAEP", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
      true, ["encrypt", "decrypt"]
    ).then(function (kp) {
      return Promise.all([
        window.crypto.subtle.exportKey("jwk", kp.publicKey),
        window.crypto.subtle.exportKey("jwk", kp.privateKey)
      ]).then(function (jwks) { return { pubJwk: jwks[0], privJwk: jwks[1], privKey: kp.privateKey }; });
    }).catch(function () { return null; });
  }
  function importPriv(jwk) {
    if (!available() || !jwk) return Promise.resolve(null);
    return window.crypto.subtle.importKey("jwk", jwk, ALG, false, ["decrypt"])
      .then(function (k) { return k; }).catch(function () { return null; });
  }
  function importPub(jwk) {
    if (!available() || !jwk) return Promise.resolve(null);
    return window.crypto.subtle.importKey("jwk", jwk, ALG, false, ["encrypt"])
      .then(function (k) { return k; }).catch(function () { return null; });
  }
  function encrypt(pubKey, text) {
    return window.crypto.subtle.encrypt({ name: "RSA-OAEP" }, pubKey, new TextEncoder().encode(String(text)))
      .then(function (ct) { return b64(ct); });
  }
  function decrypt(privKey, b64str) {
    return window.crypto.subtle.decrypt({ name: "RSA-OAEP" }, privKey, unb64(b64str))
      .then(function (pt) { return new TextDecoder().decode(pt); })
      .catch(function () { return null; });
  }
  return { available: available, generateHostKeys: generateHostKeys, importPriv: importPriv, importPub: importPub, encrypt: encrypt, decrypt: decrypt };
})();

/* ---------------- small utilities ---------------- */
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function randStr(n, alphabet) {
  var a = alphabet || "ABCDEFGHJKMNPQRSTUVWXYZ23456789", s = "";
  for (var i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)];
  return s;
}
function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function mathIn(el) {
  if (!el || !window.renderMathInElement) return;
  try { renderMathInElement(el, { delimiters: [{ left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }], throwOnError: false }); } catch (e) {}
}
function stripHtml(html) {
  var d = document.createElement("div"); d.innerHTML = String(html || "");
  return (d.textContent || "").replace(/\s+/g, " ").trim();
}
function plainQ(html) {
  var s = String(html || "").replace(/\\\(([\s\S]*?)\\\)/g, "$1").replace(/\\\[([\s\S]*?)\\\]/g, "$1");
  var SYM = { circ: "°", angle: "angle ", triangle: "triangle ", to: "->", times: "x", div: "/", leq: "<=", geq: ">=", neq: "!=", pi: "pi" };
  s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)").replace(/\\sqrt\{([^{}]*)\}/g, "sqrt($1)")
       .replace(/\\(circ|angle|triangle|to|times|div|leq|geq|neq|pi)\b/g, function (m, w) { return SYM[w] || w; })
       .replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "");
  return stripHtml(s);
}
function stampFile(d) {
  function p(n) { return (n < 10 ? "0" : "") + n; }
  return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + p(d.getMinutes());
}
function download(name, text, type) {
  var blob = new Blob([text], { type: type || "text/plain" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
}

/* ---------------- racing theme (Review Rally, November 25, 2026) ----------------
   Every question opens with a start-lights phase: three red lamps
   light one by one (600 ms apart), a short hold, then green. The
   room record carries phase "lights" then "live", lightsAt (when
   the lamps started) and startedAt (the green moment). The question
   timer and the speed-bonus window both run from startedAt, so the
   lights cost nobody any answering time. */
var LIGHTS_MS = 2500;
var CHECKERS = '<div class="checkers" aria-hidden="true"></div>';
function lampsHtml(lit, green, small) {
  var s = '<div class="lights' + (small ? " small" : "") + '">';
  for (var i = 0; i < 3; i++) s += '<span class="lamp' + (green ? " green" : (i < lit ? " red" : "")) + '"></span>';
  return s + "</div>";
}
function litCount(msToGreen) {
  if (msToGreen <= 0) return 3;
  var el = LIGHTS_MS - msToGreen;
  return Math.max(0, Math.min(3, Math.floor(el / 600) + 1));
}
function lightsOutHtml() {
  return '<div class="lightsout">' + lampsHtml(3, true, true) + "<span>Lights out!</span></div>";
}
/* A vintage open-top racecar, drawn inline: long bonnet, open
   cockpit, big spoked wheels, a number roundel. The driver's face
   is the player's emoji, laid over the cockpit by CSS. */
function carSVG(color, rank) {
  function wheel(cx) {
    var s = '<circle cx="' + cx + '" cy="84" r="20" fill="#171b21" stroke="#0b0d10" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="84" r="11" fill="#cfd6de" stroke="#6b7684" stroke-width="1.5"/>';
    for (var a = 0; a < 360; a += 60) {
      var rad = a * Math.PI / 180;
      s += '<line x1="' + cx + '" y1="84" x2="' + (cx + 10 * Math.cos(rad)).toFixed(1) + '" y2="' + (84 + 10 * Math.sin(rad)).toFixed(1) + '" stroke="#6b7684" stroke-width="2"/>';
    }
    return s + '<circle cx="' + cx + '" cy="84" r="3.5" fill="#31435f"/>';
  }
  return '<svg viewBox="0 0 240 110" role="img" aria-label="Vintage racecar">' +
    '<path d="M16 84 C10 68 20 55 42 50 L88 46 C94 36 112 36 118 46 L176 44 C202 44 220 56 224 72 C225 80 220 86 210 86 L30 86 C22 86 17 85 16 84 Z" fill="' + color + '" stroke="rgba(0,0,0,.3)" stroke-width="1.5"/>' +
    '<ellipse cx="103" cy="45" rx="16" ry="6" fill="#141a22"/>' +
    '<path d="M119 44 L127 29 L133 29 L129 45 Z" fill="#bcd6ea" opacity=".9"/>' +
    '<path d="M148 66 L224 71" stroke="#9aa5b1" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="66" cy="64" r="11" fill="#ffffff" stroke="#31435f" stroke-width="1.5"/>' +
    '<text x="66" y="69" text-anchor="middle" font-size="13" font-weight="700" fill="#31435f">' + rank + "</text>" +
    '<circle cx="215" cy="57" r="4" fill="#f5d76e" stroke="#a86a00"/>' +
    wheel(56) + wheel(184) +
    "</svg>";
}
function podiumCar(r, i, full, delay) {
  var colors = ["#c99700", "#8a97a5", "#a9713f"];
  var d = delay != null ? delay : i * 0.35;
  return '<div class="podcar' + (i === 0 ? " first" : "") + '" style="animation-delay:' + d.toFixed(2) + 's">' +
    '<div class="carwrap"><span class="driver">' + esc(r.avatar || "🙂") + "</span>" + carSVG(colors[i] || "#5b7a99", i + 1) + "</div>" +
    '<div class="nm">' + esc(r.name || "Player") + "</div>" +
    "<div>" + r.score + (full ? " points" : "") + "</div>" +
    (full ? "<div>#" + (i + 1) + "</div>" : "") +
    "</div>";
}
/* Podium arrangement (December 1, 2026): the top three cars
   settle in podium order as the viewer sees it, 2nd on the
   left, 1st in the centre, 3rd on the right, and they roll in
   in reverse finishing order (3rd first, then 2nd, then 1st
   last) so the presentation builds to the winner. With two
   finishers an empty slot holds the right side so 1st still
   takes the centre; with one, it stands alone in the centre.
   top is in finishing order (top[0] is 1st). */
function podiumCars(top, full) {
  var delays = [0.9, 0.45, 0]; /* by rank: 1st rolls in last */
  var order = [1, 0, 2];       /* as seen: 2nd, 1st, 3rd */
  var html = "";
  order.forEach(function (rank) {
    var r = top[rank];
    if (r) html += podiumCar(r, rank, full, delays[rank]);
    else if (rank === 2 && top.length === 2) html += '<div class="podcar podempty" aria-hidden="true"></div>';
  });
  return html;
}

/* ---------------- names and avatars ---------------- */
var NAME_A = ["Swift", "Brave", "Quiet", "Merry", "Bold", "Clever", "Gentle", "Lucky", "Sunny", "Cosmic", "Amber", "Velvet", "Rapid", "Noble", "Jolly", "Keen", "Calm", "Bright", "Wild", "Happy", "Proud", "Silent", "Golden", "Silver", "Crimson", "Azure", "Emerald", "Patient", "Mighty", "Witty"];
var NAME_B = ["Fox", "Otter", "Puffin", "Moose", "Falcon", "Badger", "Lynx", "Heron", "Wolf", "Bear", "Orca", "Raven", "Hare", "Seal", "Goose", "Trout", "Eagle", "Vole", "Crane", "Finch", "Marten", "Beaver", "Caribou", "Narwhal", "Plovers", "Sparrow", "Walrus", "Mink", "Osprey", "Loon"];
var AVATARS = ["🦊", "🐼", "🦉", "🐙", "🦄", "🐳", "🦁", "🐸", "🐯", "🐰", "🦋", "🚀"];
function genName(taken) {
  for (var i = 0; i < 60; i++) {
    var n = NAME_A[Math.floor(Math.random() * NAME_A.length)] + " " + NAME_B[Math.floor(Math.random() * NAME_B.length)] + " " + (2 + Math.floor(Math.random() * 98));
    if (!taken || !taken[n]) return n;
  }
  return "Player " + randStr(4);
}


/* ---------------- results sharing (the Game Results form) ---------------- */
var RESULTS_FORM = {
  url: "https://docs.google.com/forms/d/e/1FAIpQLSf79dNyq1EZibZFz7wcXQZwllRuEuw6_ztS7XhWLrKVEaTkDQ/formResponse",
  session: "entry.141155685", classId: "entry.18897826", player: "entry.426649630",
  course: "entry.1652923396", score: "entry.1353424501", result: "entry.877301654",
  missed: "entry.142178108", detail: "entry.835101603"
};

/* ---------------- music and sound (December 1, 2026) ----------------
   All sound is generated in the page with WebAudio: no audio
   files, nothing streamed (school networks and licensing rule
   out hosted tracks). Two chiptune loops in an 8-bit idiom
   (square wave lead, triangle bass, noise hats): a light lobby
   loop while students join and wait, and a winners loop for
   the final podium screen. The start lights get a short beep
   as each red lamp lights and a higher, longer tone at green.
   The rules every caller follows:
   - The AudioContext is created or resumed only on a user
     gesture on this device: unlock is called from click paths,
     and a capture-phase pointerdown resumes it thereafter.
   - The room record carries a sound flag from the host's
     setup toggle; setEnabled applies it on this device. A
     room created with sound off is silent everywhere on this
     device, beeps included.
   - Each device also has its own mute (the mute buttons on
     the host and student screens). Muting never writes to
     the room; it only drops this device's master gain.
   - Every failure is silent: no sound code may throw into
     the game, and a device with no WebAudio simply stays
     quiet. Volumes are kept modest. */
var RallySound = (function () {
  var ctx = null, master = null, noiseBuf = null;
  var enabled = true, muted = false;
  var music = { kind: null, timer: null, step: 0, nextTime: 0 };
  var MASTER_VOL = 0.42;
  /* Note numbers are MIDI; 0 is a rest. Lobby: a bright
     4-bar loop in C. Winners: a fanfare figure that lands
     back on the tonic. Bass lines are per step, mostly
     quarter notes. */
  var LOOPS = {
    lobby: {
      stepDur: 60 / 116 / 2, hatEvery: 4, hatOff: 2,
      lead: [72, 0, 76, 0, 79, 0, 76, 0, 81, 0, 79, 0, 76, 0, 72, 0,
             74, 0, 77, 0, 81, 0, 77, 0, 79, 0, 76, 0, 72, 0, 0, 0],
      bass: [48, 0, 0, 0, 53, 0, 0, 0, 48, 0, 0, 0, 55, 0, 0, 0,
             48, 0, 0, 0, 53, 0, 0, 0, 55, 0, 0, 0, 48, 0, 0, 0]
    },
    winners: {
      stepDur: 60 / 132 / 2, hatEvery: 2, hatOff: 0,
      lead: [72, 0, 72, 0, 72, 0, 76, 0, 79, 0, 0, 0, 76, 0, 0, 0,
             81, 0, 81, 0, 79, 0, 76, 0, 84, 0, 79, 0, 76, 0, 72, 0],
      bass: [48, 0, 0, 0, 55, 0, 0, 0, 57, 0, 0, 0, 53, 0, 0, 0,
             48, 0, 0, 0, 55, 0, 0, 0, 48, 0, 0, 0, 55, 0, 0, 0]
    }
  };
  function context() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : MASTER_VOL;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; master = null; }
    return ctx;
  }
  function unlock() {
    var c = context();
    if (c && c.state === "suspended" && c.resume) { try { c.resume(); } catch (e) {} }
  }
  function tone(midi, at, dur, type, vol) {
    if (!ctx || !master) return;
    try {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type;
      o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g); g.connect(master);
      o.start(at); o.stop(at + dur + 0.05);
    } catch (e) {}
  }
  function hat(at, vol) {
    if (!ctx || !master) return;
    try {
      if (!noiseBuf) {
        noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
        var d = noiseBuf.getChannelData(0);
        for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      }
      var src = ctx.createBufferSource(); src.buffer = noiseBuf;
      var f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 6000;
      var g = ctx.createGain();
      g.gain.setValueAtTime(vol, at);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.045);
      src.connect(f); f.connect(g); g.connect(master);
      src.start(at); src.stop(at + 0.06);
    } catch (e) {}
  }
  function scheduleStep(kind, step, at) {
    var L = LOOPS[kind], i = step % L.lead.length;
    if (L.lead[i]) tone(L.lead[i], at, L.stepDur * 0.92, "square", 0.12);
    if (L.bass[i]) tone(L.bass[i], at, L.stepDur * 1.8, "triangle", 0.15);
    if (i % L.hatEvery === L.hatOff) hat(at, 0.045);
  }
  function startMusic(kind) {
    if (!LOOPS[kind]) return;
    if (music.kind === kind && music.timer) return;
    stopMusic();
    if (!enabled) return;
    unlock();
    if (!ctx) return;
    music.kind = kind; music.step = 0;
    music.nextTime = ctx.currentTime + 0.06;
    music.timer = setInterval(function () {
      if (!ctx || music.kind !== kind) return;
      try {
        while (music.nextTime < ctx.currentTime + 0.14) {
          scheduleStep(kind, music.step, music.nextTime);
          music.nextTime += LOOPS[kind].stepDur;
          music.step++;
        }
      } catch (e) {}
    }, 40);
  }
  function stopMusic() {
    if (music.timer) clearInterval(music.timer);
    music.timer = null; music.kind = null;
  }
  document.addEventListener("pointerdown", unlock, true);
  return {
    unlock: unlock,
    /* The room's sound flag, applied on this device. Off stops
       the music and silences the beeps; on lets the phase
       callers start music again. */
    setEnabled: function (on) {
      enabled = !!on;
      if (!enabled) stopMusic();
    },
    isMuted: function () { return muted; },
    toggleMute: function () {
      muted = !muted;
      unlock();
      if (master) { try { master.gain.value = muted ? 0 : MASTER_VOL; } catch (e) {} }
      return muted;
    },
    /* Start lights: one short beep per red lamp, and at green
       a higher, longer tone. */
    beep: function (kind) {
      if (!enabled || muted) return;
      unlock();
      if (!ctx) return;
      var t = ctx.currentTime + 0.01;
      if (kind === "green") tone(88, t, 0.34, "square", 0.18);
      else tone(76, t, 0.11, "square", 0.15);
    },
    startMusic: startMusic,
    stopMusic: stopMusic,
    musicKind: function () { return music.kind; }
  };
})();
