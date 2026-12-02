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

/* ---------------- anonymous usage counting (December 1, 2026) ----------------
   The same counting the Review Apps shell runs (November 15,
   2026, Jason's analytics spec), mirrored here for the game:
   aggregate counts only, through GoatCounter (site code cdli).
   countEvent(name, dims) builds a path from the event name and
   the dimension values the caller passes; every value comes
   from a closed vocabulary (a mode, a room source, a follow-up
   kind, a registry course id), and nothing else is ever sent:
   no room code, no class ID, no name, no score, no answer, no
   page URL. Rally sends events only, never a pageview, so game
   traffic never lands in the apps' pageview count. The send is
   fire-and-forget inside a guard: a blocked, failed or slow
   endpoint changes nothing in the game, and an empty endpoint
   disables counting entirely. Counting is independent of the
   room's sound flag and of the per-device mute. */
var ANALYTICS_ENDPOINT = "https://cdli.goatcounter.com/count";
function analyticsSend(path, isEvent) {
  try {
    if (!ANALYTICS_ENDPOINT) return;
    var url = ANALYTICS_ENDPOINT + "?p=" + encodeURIComponent(path) + (isEvent ? "&e=1" : "");
    if (navigator.sendBeacon && navigator.sendBeacon(url)) return;
    var img = new Image(); img.src = url;
  } catch (e) {}
}
function countEvent(name, dims) {
  var parts = (dims || []).filter(function (d) { return d !== null && d !== undefined && d !== ""; });
  analyticsSend("/event/" + name + (parts.length ? "/" + parts.join("/") : ""), true);
}

/* ---------------- music and sound (December 1, 2026) ----------------
   All sound is generated in the page with WebAudio: no audio
   files, nothing streamed (school networks and licensing rule
   out hosted tracks). Both tunes are one melody in an 8-bit
   idiom (triangle wave lead, triangle bass, and a low
   bodhrán-style stroke for percussion): "Up
   the Pond", the Royal St. John's Regatta tune, played fast
   as a loop while students join and wait, and at a moderate
   tempo, once through, for the final podium screen. The
   start lights get a short beep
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
  var music = { kind: null, timer: null, step: 0, nextTime: 0, playedOut: null };
  var MASTER_VOL = 0.42;
  /* The tune is "Up the Pond" (Francis Forbes, 1820), also
     titled "The Banks of Newfoundland", the official tune of
     the Royal St. John's Regatta: a jig in D major (F#, C#)
     and 6/8, in parts AABBCCDD. The melodies below are
     [note, length in eighths] events, transcribed note for
     note from two sources that agree exactly: the
     Traditional Tune Archive's "Banks of Newfoundland (1)",
     from Don Messer's Anthology of Favorite Fiddle Tunes
     No. 144, and Memorial University's UpThePond.abc. Each
     part is a 48-eighth block: a one-eighth pickup, seven
     full bars and a five-eighth final bar. A repeated note
     is a fresh attack; a longer length is one held note.
     Bass roots are one per bar, played in the low register
     as two triangle pulses a dotted quarter apart (eighths
     0 and 3 of the bar; the bars themselves start one
     eighth into each part, after the pickup, so the bass
     grid sits one eighth after the part start). Note names become MIDI numbers in
     code (A4 is 69, and tone() tunes from 440 Hz); there is
     no hardcoded frequency table. */
  var SEMIS = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function midi(name) {
    var m = /^([A-G])(#?)(\d)$/.exec(name);
    return (parseInt(m[3], 10) + 1) * 12 + SEMIS[m[1]] + (m[2] ? 1 : 0);
  }
  var PARTS = {
    A: {
      lead: [["F#5", 1], ["A5", 2], ["G5", 1], ["F#5", 1], ["E5", 1], ["D5", 1],
             ["E5", 2], ["D5", 1], ["C#5", 1], ["B4", 1], ["A4", 1],
             ["B4", 1], ["C#5", 1], ["D5", 1], ["E5", 1], ["F#5", 1], ["G5", 1],
             ["E5", 1], ["F#5", 1], ["D5", 1], ["C#5", 1], ["B4", 1], ["A4", 1],
             ["A5", 2], ["G5", 1], ["F#5", 1], ["E5", 1], ["D5", 1],
             ["E5", 2], ["D5", 1], ["C#5", 1], ["B4", 1], ["A4", 1],
             ["B4", 1], ["C#5", 1], ["D5", 1], ["E5", 1], ["F#5", 1], ["G5", 1],
             ["F#5", 1], ["G5", 1], ["E5", 1], ["D5", 2]],
      bass: ["D", "A", "G", "A", "D", "A", "G", "D"]
    },
    B: {
      lead: [["A4", 1],
             ["A4", 1], ["B4", 1], ["C#5", 1], ["D5", 1], ["E5", 1], ["F#5", 1],
             ["G5", 3], ["F#5", 3],
             ["B4", 2], ["E5", 1], ["E5", 1], ["F#5", 1], ["D5", 1],
             ["C#5", 1], ["D5", 1], ["B4", 1], ["A4", 2], ["A4", 1],
             ["A4", 1], ["B4", 1], ["C#5", 1], ["D5", 1], ["E5", 1], ["F#5", 1],
             ["G5", 3], ["F#5", 3],
             ["B4", 1], ["E5", 1], ["D5", 1], ["C#5", 1], ["B4", 1], ["C#5", 1],
             ["D5", 2], ["F#5", 1], ["D5", 2]],
      bass: ["D", "G", "E", "A", "D", "G", "A", "D"]
    },
    C: {
      lead: [["A4", 1],
             ["A4", 1], ["B4", 1], ["A4", 1], ["F#4", 2], ["G4", 1],
             ["A4", 2], ["D5", 1], ["D5", 2], ["C#5", 1],
             ["B4", 1], ["C#5", 1], ["B4", 1], ["G5", 2], ["F#5", 1],
             ["F#5", 3], ["E5", 2], ["A4", 1],
             ["A4", 1], ["B4", 1], ["A4", 1], ["F#4", 2], ["G4", 1],
             ["A4", 2], ["D5", 1], ["D5", 2], ["C#5", 1],
             ["B4", 1], ["E5", 1], ["D5", 1], ["C#5", 1], ["B4", 1], ["C#5", 1],
             ["D5", 2], ["F#5", 1], ["D5", 2]],
      bass: ["D", "D", "G", "D", "D", "D", "A", "D"]
    },
    D: {
      lead: [["F#5", 1],
             ["E5", 1], ["F#5", 1], ["D5", 1], ["C#5", 1], ["B4", 1], ["A4", 1],
             ["D5", 1], ["C#5", 1], ["D5", 1], ["F#5", 1], ["E5", 1], ["D5", 1],
             ["D5", 1], ["F#5", 1], ["A5", 1], ["D5", 1], ["F#5", 1], ["A5", 1],
             ["G5", 1], ["F#5", 1], ["E5", 1], ["D5", 1], ["C#5", 1], ["B4", 1],
             ["A4", 1], ["B4", 1], ["A4", 1], ["F#4", 2], ["G4", 1],
             ["A4", 2], ["D5", 1], ["D5", 2], ["C#5", 1],
             ["B4", 1], ["E5", 1], ["D5", 1], ["C#5", 1], ["B4", 1], ["C#5", 1],
             ["D5", 2], ["F#5", 1], ["D5", 2]],
      bass: ["A", "D", "D", "G", "D", "D", "A", "D"]
    }
  };
  /* Expand a play order into per-eighth attack tables:
     lead[i] and bass[i] hold the MIDI note attacking on
     eighth i (empty where none), and the Len tables hold
     its length in eighths. */
  function buildSeq(order, eighth, loop) {
    var lead = [], leadLen = [], bass = [], bassLen = [], total = 0;
    order.forEach(function (p) {
      var P = PARTS[p], at = total;
      P.lead.forEach(function (ev) {
        lead[at] = midi(ev[0]); leadLen[at] = ev[1]; at += ev[1];
      });
      P.bass.forEach(function (root, bar) {
        /* +1: the part's bars start after its one-eighth
           pickup. Anchoring the bass to the part start put
           every pulse one eighth early, on the off-beat
           (the backbeat feel Jason reported, Dec 1, 2026). */
        var b = total + 1 + bar * 6, n = midi(root + "3");
        bass[b] = n; bassLen[b] = 2;
        bass[b + 3] = n; bassLen[b + 3] = 2;
      });
      total = at;
    });
    return { stepDur: eighth, total: total, lead: lead, leadLen: leadLen,
             bass: bass, bassLen: bassLen, loop: loop };
  }
  /* Lobby: the whole tune, AABBCCDD, looping at a fast jig
     tempo (one eighth is 160 ms, a full turn about 61 s).
     Winners: AABB once through at a moderate tempo (one
     eighth is 250 ms, about 48 s), then silence. */
  var SEQS = {
    lobby: buildSeq(["A", "A", "B", "B", "C", "C", "D", "D"], 0.160, true),
    winners: buildSeq(["A", "A", "B", "B"], 0.250, false)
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
  function getNoiseBuf() {
    if (!noiseBuf) {
      noiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    return noiseBuf;
  }
  /* The percussion is a bodhrán stroke, not a drum kit
     (December 1, 2026: Jason asked for a low bodhrán beat,
     "ticketa-ticketa", in place of the high noise hats,
     whose ticks sat on the off-eighths and read as noise
     against the jig). One stroke lands on every eighth:
     a skin thump (a sine whose pitch drops as it decays)
     with a tipper click (a short band of noise) on the
     attack. The strokes on the two beats of each bar
     (i % 3 === 1, where the bass also lands) are accented:
     lower, louder, longer. The four off-eighth strokes
     are lighter, so each bar breathes accent-light-light,
     accent-light-light. */
  function bodhran(at, accent) {
    if (!ctx || !master) return;
    try {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(accent ? 165 : 145, at);
      o.frequency.exponentialRampToValueAtTime(accent ? 78 : 88, at + 0.07);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(accent ? 0.20 : 0.09, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + (accent ? 0.13 : 0.085));
      o.connect(g); g.connect(master);
      o.start(at); o.stop(at + 0.16);
      var src = ctx.createBufferSource(); src.buffer = getNoiseBuf();
      var f = ctx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 2100; f.Q.value = 0.9;
      var ng = ctx.createGain();
      ng.gain.setValueAtTime(accent ? 0.055 : 0.028, at);
      ng.gain.exponentialRampToValueAtTime(0.0001, at + 0.03);
      src.connect(f); f.connect(ng); ng.connect(master);
      src.start(at); src.stop(at + 0.04);
    } catch (e) {}
  }
  /* Celebration layer for the winners tune only
     (December 1, 2026, Jason's ask): three firework pops
     across the first two bars, on the downbeats of bars
     one and two and a slightly bigger one closing bar
     two, each a low burst with a decaying crackle after
     it; then the tune carries on clean. A synthesized
     applause bed was tried first and dropped the same
     evening: Jason's ear said it did not sound right,
     and the pops alone read as celebration without
     pretending to be a crowd. Synthesized like
     everything else here; no audio files. */
  function celebrate(at0, stepDur) {
    if (!ctx || !master) return;
    try {
      [1, 7, 12].forEach(function (step) {
        var big = step === 12;
        var at = at0 + step * stepDur;
        var o = ctx.createOscillator(), og = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(130, at);
        o.frequency.exponentialRampToValueAtTime(48, at + 0.16);
        og.gain.setValueAtTime(0.0001, at);
        og.gain.exponentialRampToValueAtTime(big ? 0.36 : 0.30, at + 0.01);
        og.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
        o.connect(og); og.connect(master);
        o.start(at); o.stop(at + 0.25);
        var bs = ctx.createBufferSource(); bs.buffer = getNoiseBuf();
        var bf = ctx.createBiquadFilter(); bf.type = "lowpass"; bf.frequency.value = 900;
        var bg = ctx.createGain();
        bg.gain.setValueAtTime(0.22, at);
        bg.gain.exponentialRampToValueAtTime(0.0001, at + 0.12);
        bs.connect(bf); bf.connect(bg); bg.connect(master);
        bs.start(at); bs.stop(at + 0.14);
        for (var k = 0; k < (big ? 24 : 16); k++) {
          var ct = at + 0.15 + Math.random() * 0.85;
          var cv = (0.018 + Math.random() * 0.03) * (1 - (ct - at) / 1.05);
          if (cv <= 0.001) continue;
          var cs = ctx.createBufferSource(); cs.buffer = getNoiseBuf();
          var cf = ctx.createBiquadFilter(); cf.type = "highpass"; cf.frequency.value = 4500;
          var cg = ctx.createGain();
          cg.gain.setValueAtTime(cv, ct);
          cg.gain.exponentialRampToValueAtTime(0.0001, ct + 0.015);
          cs.connect(cf); cf.connect(cg); cg.connect(master);
          cs.start(ct); cs.stop(ct + 0.02);
        }
      });
    } catch (e) {}
  }
  function scheduleStep(S, step, at) {
    var i = S.loop ? step % S.total : step;
    /* Lead voice: triangle since December 1, 2026 (Jason
       chose the fife-like lead over the original square wave;
       the gain rose from 0.12 to 0.16 because a triangle reads
       quieter than a square at the same gain). The start
       lights beeps are NOT this voice: beep() below passes its
       own square wave and is unchanged. */
    if (S.lead[i]) tone(S.lead[i], at, S.leadLen[i] * S.stepDur * 0.92, "triangle", 0.16);
    if (S.bass[i]) tone(S.bass[i], at, S.bassLen[i] * S.stepDur * 0.9, "triangle", 0.15);
    /* The bodhrán plays every eighth, accented where the
       bass lands: bass attacks sit at i % 3 === 1 (each
       part opens with a one-eighth pickup, so the bars
       start one eighth in). */
    bodhran(at, i % 3 === 1);
  }
  function startMusic(kind) {
    var S = SEQS[kind];
    if (!S) return;
    if (music.kind === kind && music.timer) return;
    /* A once-through tune that has played out stays played
       out: the phase callers keep asking while the final
       screen is up, and the winners tune must not restart.
       An explicit stopMusic (a state change) re-arms it. */
    if (music.playedOut === kind) return;
    stopMusic();
    if (!enabled) return;
    unlock();
    if (!ctx) return;
    music.kind = kind; music.step = 0;
    music.nextTime = ctx.currentTime + 0.06;
    /* The winners screen opens with a short celebration
       (firework pops over the first two bars); the lobby
       tune gets none. */
    if (kind === "winners") celebrate(music.nextTime, S.stepDur);
    music.timer = setInterval(function () {
      if (!ctx || music.kind !== kind) return;
      try {
        while (music.nextTime < ctx.currentTime + 0.14) {
          if (!S.loop && music.step >= S.total) {
            /* Every note is scheduled; let the last ones
               ring out, then close the tune for good. */
            if (ctx.currentTime >= music.nextTime) finishMusic(kind);
            break;
          }
          scheduleStep(S, music.step, music.nextTime);
          music.nextTime += S.stepDur;
          music.step++;
        }
      } catch (e) {}
    }, 40);
  }
  function finishMusic(kind) {
    if (music.timer) clearInterval(music.timer);
    music.timer = null; music.kind = null;
    music.playedOut = kind;
  }
  function stopMusic() {
    if (music.timer) clearInterval(music.timer);
    music.timer = null; music.kind = null;
    music.playedOut = null;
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
