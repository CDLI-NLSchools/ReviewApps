/* Science 1206 bank module for the unified review app shell.
   Assembled by assemble-bank.py from banks/sci-1206/; edit the
   per-unit sources there, not this file. Entries register through
   the shell's E(id, unit, indicators, level, kind, gen). */

/* ----- bank-helpers.js ----- */
// Science 1206 bank helpers: shared RNG and formatting, significant
// figure machinery implementing Appendix A of the curriculum guide,
// generated figure builders (graphs, wind belts, front symbols, the
// carbon cycle, food webs) and the chemistry data tables the naming,
// formula and balancing generators draw on. All figures are original
// generated SVG drawn from each question's own values, per the
// rewrite rule for this course. Front colours follow weather-map
// convention; graph ink follows the chassis palette.

function s6ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function s6pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function s6shuf(arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function s6fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function s6f1(x) { return Math.round(x * 10) / 10; }

/* Format x to n significant figures (Appendix A: the calculated
   answer carries the sig figs of the least precise measurement). */
function s6sf(x, n) {
  if (x === 0) return "0";
  var neg = x < 0; x = Math.abs(x);
  var p = Math.floor(Math.log10(x));
  var scale = Math.pow(10, p - n + 1);
  var v = Math.round(x / scale) * scale;
  p = Math.floor(Math.log10(v) + 1e-9);
  var dec = Math.max(0, n - 1 - p);
  var s = v.toFixed(dec);
  return (neg ? "-" : "") + s;
}
/* Count the significant figures in a displayed measurement, Appendix A
   rules: non-zero digits count; captive zeros count; leading zeros
   never count; trailing zeros count only when a decimal point is
   shown (25.0 has three, 250 has two). */
function s6countSF(s) {
  s = String(s).replace(/[\s,]/g, "");
  var hasDot = s.indexOf(".") >= 0;
  var digs = s.replace(".", "").replace(/^-/, "").replace(/^0+/, "");
  if (digs === "") return 0;
  if (!hasDot) digs = digs.replace(/0+$/, "");
  return digs.length;
}
/* Round a displayed decimal string to n significant figures, as text. */
function s6roundSF(s, n) {
  var v = parseFloat(s);
  return s6sf(v, n);
}
/* Three distinct wrong numbers near a key value. */
function s6numDist(key, cands, suffix) {
  var seen = {}; seen[key] = 1; var out = [];
  var pool = s6shuf(cands);
  for (var i = 0; i < pool.length && out.length < 3; i++) {
    var v = Math.round(pool[i] * 100) / 100;
    if (!seen[v]) { seen[v] = 1; out.push(v); }
  }
  var bump = 2;
  while (out.length < 3) { var w = key + bump; if (!seen[w]) { seen[w] = 1; out.push(w); } bump += 3; }
  return out.map(function (v) { return String(v) + (suffix || ""); });
}

var S6_INK = "#17352a", S6_ACC = "#2e7d4f", S6_ALT = "#b3541e", S6_GRID = "#c8d8ce", S6_BLUE = "#2456a6", S6_RED = "#c0392b", S6_PURP = "#7d3c98";

/* Stage 3 (Dec 10, 2026): the data graph is dataGraphSVG moved to the shell, snippets/figscience.js.txt. */

/* A single front segment with its standard symbols. kind: "cold"
   (triangles), "warm" (semicircles), "stationary" (both, opposite
   sides), "occluded" (both, same side, purple). The symbols sit on
   the side the front moves toward for cold and warm fronts. */
function s6FrontSVG(kind) {
  var out = '<svg viewBox="0 0 360 110" width="360" height="110" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Front symbol segment">';
  var y = 55, col = kind === "cold" ? S6_BLUE : (kind === "warm" ? S6_RED : (kind === "occluded" ? S6_PURP : S6_INK));
  out += '<line x1="25" y1="' + y + '" x2="335" y2="' + y + '" stroke="' + col + '" stroke-width="3"/>';
  var i = 0;
  for (var x = 60; x <= 320; x += 52, i++) {
    if (kind === "cold" || kind === "stationary")
      out += '<polygon points="' + (x - 9) + ',' + y + ' ' + x + ',' + (y - 15) + ' ' + (x + 9) + ',' + y + '" fill="' + S6_BLUE + '"/>';
    if (kind === "warm")
      out += '<path d="M' + (x - 9) + ',' + y + ' A 9 9 0 0 1 ' + (x + 9) + ',' + y + ' Z" fill="' + S6_RED + '"/>';
    if (kind === "stationary")
      out += '<path d="M' + (x - 9 + 26) + ',' + y + ' A 9 9 0 0 0 ' + (x + 9 + 26) + ',' + y + ' Z" fill="' + S6_RED + '"/>';
    if (kind === "occluded") {
      if (i % 2 === 0)
        out += '<polygon points="' + (x - 9) + ',' + y + ' ' + x + ',' + (y - 15) + ' ' + (x + 9) + ',' + y + '" fill="' + S6_PURP + '"/>';
      else
        out += '<path d="M' + (x - 9) + ',' + y + ' A 9 9 0 0 1 ' + (x + 9) + ',' + y + ' Z" fill="' + S6_PURP + '"/>';
    }
  }
  return out + "</svg>";
}

/* Global wind belts on an Earth schematic. mode "zones": the six
   bands carry letters A to F (north to south) for identification
   questions; mode "calm": the equator and the two 30 degree lines are
   lettered instead. Belt directions follow the standard model the
   FrenchWinds app teaches: trades blow toward the equator and west,
   westerlies toward the poles and east, polar winds toward the
   equator and west. */
function s6WindBeltSVG(mode) {
  var cx = 215, cy = 165, r = 128;
  function latY(lat) { return cy - r * Math.sin(lat * Math.PI / 180); }
  var out = '<svg viewBox="0 0 430 330" width="430" height="330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Earth wind belt diagram">';
  out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#f4f8fb" stroke="' + S6_INK + '" stroke-width="1.8"/>';
  [60, 30, 0, -30, -60].forEach(function (lat) {
    out += '<line x1="' + (cx - Math.sqrt(r * r - Math.pow(r * Math.sin(lat * Math.PI / 180), 2))) + '" y1="' + s6f1(latY(lat)) + '" x2="' + (cx + Math.sqrt(r * r - Math.pow(r * Math.sin(lat * Math.PI / 180), 2))) + '" y2="' + s6f1(latY(lat)) + '" stroke="#9db8a8" stroke-width="1.1"' + (lat === 0 ? ' stroke-dasharray="5 3"' : "") + "/>";
    out += figText(cx + r + 16,latY(lat),Math.abs(lat) + "°" + (lat > 0 ? "N" : (lat < 0 ? "S" : "")),11,false,"start");
  });
  function arrow(x, y, dx, dy, col) {
    var len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len;
    var ex = x + dx, ey = y + dy;
    var a1 = Math.atan2(uy, ux) + 2.65, a2 = Math.atan2(uy, ux) - 2.65;
    return '<line x1="' + x + '" y1="' + y + '" x2="' + ex + '" y2="' + ey + '" stroke="' + col + '" stroke-width="2.6"/>' +
      '<polygon points="' + ex + ',' + ey + ' ' + (ex + 11 * Math.cos(a1)) + ',' + (ey + 11 * Math.sin(a1)) + ' ' + (ex + 11 * Math.cos(a2)) + ',' + (ey + 11 * Math.sin(a2)) + '" fill="' + col + '"/>';
  }
  var bands = [
    { mid: 75, dx: -34, dy: 16, col: S6_BLUE },   /* polar easterlies N: toward equator-west (down-left on the page) */
    { mid: 45, dx: 36, dy: -16, col: S6_ACC },    /* westerlies N: toward pole-east (up-right) */
    { mid: 15, dx: -36, dy: 15, col: S6_ALT },    /* NE trades: toward equator-west */
    { mid: -15, dx: -36, dy: -15, col: S6_ALT },  /* SE trades: toward equator-west (up-left on the page) */
    { mid: -45, dx: 36, dy: 15, col: S6_ACC },    /* westerlies S: toward pole-east */
    { mid: -75, dx: -34, dy: -16, col: S6_BLUE }  /* polar easterlies S: toward equator-west */
  ];
  bands.forEach(function (b, i) {
    var y = latY(b.mid);
    out += arrow(cx + 18, y, b.dx, b.dy, b.col);
    out += arrow(cx - 62, y, b.dx, b.dy, b.col);
    if (mode === "zones") out += figText(38,y,"ABCDEF"[i],16,true);
  });
  if (mode === "calm") {
    out += figText(38,latY(0),"X",16,true);
    out += figText(38,latY(30),"Y",16,true);
    out += figText(38,latY(-30),"Z",16,true);
  }
  return out + "</svg>";
}

/* Carbon cycle schematic with numbered processes:
   1 air to plants (photosynthesis), 2 plants to animals (feeding),
   3 animals to air (respiration), 4 plants to air (respiration),
   5 animals to decomposers (death and waste),
   6 decomposers to air (decay releases carbon dioxide),
   7 fossil fuels to air (combustion). */
function s6CycleSVG() {
  var out = '<svg viewBox="0 0 470 300" width="470" height="300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Carbon cycle diagram with numbered processes">';
  function box(x, y, w, label) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="7" fill="#eef6f0" stroke="' + S6_INK + '" stroke-width="1.6"/>' + figText(x + w / 2,y + 17,label,12.5,true);
  }
  function arr(x1, y1, x2, y2, n, lx, ly) {
    var a = Math.atan2(y2 - y1, x2 - x1), s = "";
    s += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + S6_ACC + '" stroke-width="2.2"/>';
    s += '<polygon points="' + x2 + ',' + y2 + ' ' + (x2 + 10 * Math.cos(a + 2.7)) + ',' + (y2 + 10 * Math.sin(a + 2.7)) + ' ' + (x2 + 10 * Math.cos(a - 2.7)) + ',' + (y2 + 10 * Math.sin(a - 2.7)) + '" fill="' + S6_ACC + '"/>';
    s += '<circle cx="' + lx + '" cy="' + ly + '" r="10" fill="#fff" stroke="' + S6_INK + '" stroke-width="1.4"/>' + figText(lx,ly,String(n),12,true);
    return s;
  }
  out += box(165, 12, 140, "Atmosphere (CO2)");
  out += box(28, 128, 120, "Plants");
  out += box(322, 128, 120, "Animals");
  out += box(322, 238, 120, "Decomposers");
  out += box(28, 238, 140, "Fossil fuels");
  out += arr(190, 46, 105, 124, 1, 128, 78);
  out += arr(148, 145, 318, 145, 2, 233, 132);
  out += arr(345, 124, 285, 50, 3, 330, 78);
  out += arr(120, 124, 195, 50, 4, 138, 78);
  out += arr(382, 162, 382, 234, 5, 398, 198);
  out += arr(345, 238, 282, 54, 6, 322, 150);
  out += arr(98, 234, 190, 52, 7, 118, 150);
  return out + "</svg>";
}

/* ---------- Chemistry data (Science 1206 Data Tables scope) ---------- */
var S6_SUBD = { "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉" };
function s6sub(n) { return n === 1 ? "" : String(n).split("").map(function (d) { return S6_SUBD[d]; }).join(""); }
function s6gcd(a, b) { return b ? s6gcd(b, a % b) : a; }
/* Build a neutral formula string from a cation {sym, chg, poly} and an
   anion {sym, chg, poly}. */
function s6formula(cat, an) {
  var g = s6gcd(cat.chg, an.chg);
  var nc = an.chg / g, na = cat.chg / g;
  var cs = cat.poly && nc > 1 ? "(" + cat.sym + ")" : cat.sym;
  var as = an.poly && na > 1 ? "(" + an.sym + ")" : an.sym;
  return cs + s6sub(nc) + as + s6sub(na);
}
var S6_CATIONS = [
  { sym: "Na", chg: 1, name: "sodium" }, { sym: "K", chg: 1, name: "potassium" },
  { sym: "Li", chg: 1, name: "lithium" }, { sym: "Ag", chg: 1, name: "silver" },
  { sym: "Mg", chg: 2, name: "magnesium" }, { sym: "Ca", chg: 2, name: "calcium" },
  { sym: "Ba", chg: 2, name: "barium" }, { sym: "Zn", chg: 2, name: "zinc" },
  { sym: "Al", chg: 3, name: "aluminum" }
];
var S6_CATIONS_MULTI = [
  { sym: "Fe", chg: 2, name: "iron(II)" }, { sym: "Fe", chg: 3, name: "iron(III)" },
  { sym: "Cu", chg: 1, name: "copper(I)" }, { sym: "Cu", chg: 2, name: "copper(II)" },
  { sym: "Pb", chg: 2, name: "lead(II)" }, { sym: "Pb", chg: 4, name: "lead(IV)" },
  { sym: "Sn", chg: 2, name: "tin(II)" }, { sym: "Sn", chg: 4, name: "tin(IV)" }
];
var S6_ANIONS = [
  { sym: "Cl", chg: 1, name: "chloride" }, { sym: "F", chg: 1, name: "fluoride" },
  { sym: "Br", chg: 1, name: "bromide" }, { sym: "I", chg: 1, name: "iodide" },
  { sym: "O", chg: 2, name: "oxide" }, { sym: "S", chg: 2, name: "sulfide" },
  { sym: "N", chg: 3, name: "nitride" }
];
var S6_ANIONS_POLY = [
  { sym: "OH", chg: 1, name: "hydroxide", poly: 1 }, { sym: "NO3", chg: 1, name: "nitrate", poly: 1 },
  { sym: "HCO3", chg: 1, name: "hydrogen carbonate", poly: 1 },
  { sym: "CO3", chg: 2, name: "carbonate", poly: 1 }, { sym: "SO4", chg: 2, name: "sulfate", poly: 1 },
  { sym: "PO4", chg: 3, name: "phosphate", poly: 1 }
];
var S6_NH4 = { sym: "NH4", chg: 1, name: "ammonium", poly: 1 };
/* Formula text with unicode subscripts from a plain formula (NO3 -> NO₃). */
function s6fsub(plain) {
  return plain.replace(/(\d+)/g, function (m) { return m.split("").map(function (d) { return S6_SUBD[d]; }).join(""); });
}

/* ---------- Weather data generator (SC10.6.5) ----------
   A five-day station record in the Weather Station & Grapher format
   (temperature in °C, pressure in hPa, wind in km/h with a compass
   direction, precipitation in mm). One of three story arcs is rolled
   (a cold front passes, a high settles in, or steady unsettled low),
   and every day's values are generated from the arc, so the pressure
   tendency and the correct prediction are consistent by construction. */
function s6WxSeries() {
  var arc = s6pick(["front", "high", "low"]);
  var dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  var days = [], i, T, P, W, D, R;
  if (arc === "front") {
    T = s6ri(11, 16); P = s6f1(1012 + Math.random() * 4);
    var pre = [pick2dir(["S", "SE", "SW"]), pick2dir(["S", "SW"])];
    for (i = 0; i < 2; i++) {
      days.push({ T: T, P: P, W: s6ri(12, 26), D: pre[i], R: 0 });
      T += s6ri(0, 2); P = s6f1(P - (2 + Math.random() * 3));
    }
    days.push({ T: T, P: P, W: s6ri(28, 44), D: "SW", R: s6f1(4 + Math.random() * 9) });
    T -= s6ri(7, 11); P = s6f1(P + 3 + Math.random() * 3);
    days.push({ T: T, P: P, W: s6ri(24, 38), D: "NW", R: s6f1(Math.random() * 2) });
    T -= s6ri(1, 3); P = s6f1(P + 2 + Math.random() * 3);
    days.push({ T: T, P: P, W: s6ri(10, 20), D: "NW", R: 0 });
  } else if (arc === "high") {
    T = s6ri(6, 12); P = s6f1(1018 + Math.random() * 4);
    for (i = 0; i < 5; i++) {
      days.push({ T: T, P: P, W: s6ri(4, 12), D: s6pick(["N", "NE", "E", "NW"]), R: 0 });
      T += s6ri(0, 2); P = s6f1(Math.min(1036, P + 1 + Math.random() * 2.5));
    }
  } else {
    T = s6ri(4, 9); P = s6f1(996 + Math.random() * 6);
    for (i = 0; i < 5; i++) {
      days.push({ T: T, P: P, W: s6ri(20, 38), D: s6pick(["E", "SE", "S"]), R: s6f1(2 + Math.random() * 10) });
      T += s6ri(-1, 1); P = s6f1(P + (Math.random() * 3 - 1.5));
    }
  }
  function pick2dir(a) { return a[Math.floor(Math.random() * a.length)]; }
  var lines = days.map(function (d, ix) {
    return "Day " + (ix + 1) + ": Temp: " + d.T + "°C | Precip: " + d.R.toFixed(1) + " mm | Pressure: " + d.P.toFixed(1) + " hPa | Wind: " + d.W + " km/h " + d.D;
  });
  return { arc: arc, days: days, lines: lines };
}

/* Pick the first n distinct strings from a candidate list, excluding the key. */
function s6dis(key, cands, n) {
  var out = [];
  for (var i = 0; i < cands.length && out.length < n; i++) {
    var c = String(cands[i]);
    if (c === "NaN") continue; /* sodium nitride's no-subscript string; reads as an error */
    if (c !== String(key) && out.indexOf(c) < 0) out.push(c);
  }
  return out;
}

/* ---------- Tranche 5 (Nov 2026): Unit 3 motion diagrams ----------
   A dart target for the accuracy and precision entry, arrow path
   diagrams for the out-and-back trip entries, and a four-panel
   story-to-graph figure. All drawn from each entry's own values. */
function s6Arr(x1, y1, x2, y2, col) {
  var a = Math.atan2(y2 - y1, x2 - x1);
  return '<line x1="' + s6f1(x1) + '" y1="' + s6f1(y1) + '" x2="' + s6f1(x2) + '" y2="' + s6f1(y2) + '" stroke="' + col + '" stroke-width="2.6"/>' +
    '<polygon points="' + s6f1(x2) + ',' + s6f1(y2) + ' ' + s6f1(x2 + 11 * Math.cos(a + 2.65)) + ',' + s6f1(y2 + 11 * Math.sin(a + 2.65)) + ' ' + s6f1(x2 + 11 * Math.cos(a - 2.65)) + ',' + s6f1(y2 + 11 * Math.sin(a - 2.65)) + '" fill="' + col + '"/>';
}
/* Concentric target with a cluster of hits. cxU and cyU give the
   cluster centre in ring units from the bullseye (x right, y up);
   spreadU gives the cluster spread in the same units. The key of the
   arm that uses this figure is decided by those same parameters:
   a small spread is precision, a centre far from the bullseye is
   inaccuracy. */
function s6TargetSVG(cxU, cyU, spreadU) {
  var C = 110, RU = 18;
  var jit = [[-0.30, -0.12], [0.24, 0.28], [-0.06, 0.40], [0.36, -0.24], [-0.42, 0.16], [0.08, -0.36]];
  var out = '<svg viewBox="0 0 220 220" width="220" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Target with a cluster of dart hits">';
  [4, 3, 2, 1].forEach(function (k) {
    out += '<circle cx="' + C + '" cy="' + C + '" r="' + (k * RU) + '" fill="' + (k % 2 ? "#ffffff" : "#eef6f0") + '" stroke="#9db8a8" stroke-width="1.4"/>';
  });
  out += '<circle cx="' + C + '" cy="' + C + '" r="3.6" fill="' + S6_INK + '"/>';
  jit.forEach(function (j) {
    var hx = C + (cxU + j[0] * spreadU) * RU, hy = C - (cyU + j[1] * spreadU) * RU;
    out += '<circle cx="' + s6f1(hx) + '" cy="' + s6f1(hy) + '" r="4" fill="' + S6_RED + '" stroke="#ffffff" stroke-width="1.2"/>';
  });
  return out + "</svg>";
}
/* Out-and-back path along one line. legs: [{len, dir (+1 forward,
   -1 back), label}]. One row per leg, positions to a common scale,
   with Start and Finish markers on a shared baseline. */
function s6PathLineSVG(legs) {
  var pos = [0];
  legs.forEach(function (l) { pos.push(pos[pos.length - 1] + l.dir * l.len); });
  var minP = Math.min.apply(null, pos), maxP = Math.max.apply(null, pos);
  var base = 36 + legs.length * 34, H = base + 34;
  function X(p) { return 36 + (p - minP) * 288 / ((maxP - minP) || 1); }
  var cols = [S6_INK, S6_ACC, S6_ALT];
  var out = '<svg viewBox="0 0 360 ' + H + '" width="360" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Path diagram of the trip legs">';
  pos.forEach(function (p, i) {
    if (i === 0) return;
    out += '<line x1="' + s6f1(X(p)) + '" y1="' + (30 + (i - 1) * 34) + '" x2="' + s6f1(X(p)) + '" y2="' + base + '" stroke="#9db8a8" stroke-width="1.1" stroke-dasharray="4 3"/>';
  });
  legs.forEach(function (l, i) {
    var y = 30 + i * 34, col = cols[i % 3];
    out += s6Arr(X(pos[i]), y, X(pos[i + 1]), y, col);
    out += figText((X(pos[i]) + X(pos[i + 1])) / 2,y - 12,l.label,12,true,"middle",{fill:col});
  });
  out += '<line x1="24" y1="' + base + '" x2="336" y2="' + base + '" stroke="' + S6_INK + '" stroke-width="1.6"/>';
  var sx = X(0), fx = X(pos[pos.length - 1]);
  if (Math.abs(fx - sx) < 10) {
    out += '<circle cx="' + s6f1(sx - 3.5) + '" cy="' + base + '" r="4.2" fill="' + S6_INK + '"/>';
    out += '<circle cx="' + s6f1(fx + 3.5) + '" cy="' + base + '" r="4.2" fill="' + S6_ALT + '"/>';
    out += figText(sx - 6,base + 17,"Start",12,true,"end");
    out += figText(fx + 6,base + 17,"Finish",12,true,"start");
  } else {
    out += '<circle cx="' + s6f1(sx) + '" cy="' + base + '" r="4.2" fill="' + S6_INK + '"/>';
    out += '<circle cx="' + s6f1(fx) + '" cy="' + base + '" r="4.2" fill="' + S6_ALT + '"/>';
    out += figText(sx,base + 17,"Start",12,true);
    out += figText(fx,base + 17,"Finish",12,true);
  }
  return out + "</svg>";
}
/* Two perpendicular legs (north then east) with a dashed displacement
   line from start to finish. The dashed line carries no value: its
   length is what the question asks for. */
function s6PathPerpSVG(aLen, bLen, aLab, bLab) {
  var sx = 66, sy = 168, sc = Math.min(116 / aLen, 210 / bLen);
  var ty = sy - aLen * sc, fx = sx + bLen * sc;
  var out = '<svg viewBox="0 0 330 202" width="330" height="202" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Path diagram with two perpendicular legs">';
  out += '<line x1="' + sx + '" y1="' + sy + '" x2="' + s6f1(fx) + '" y2="' + s6f1(ty) + '" stroke="' + S6_ALT + '" stroke-width="2" stroke-dasharray="6 4"/>';
  out += s6Arr(sx, sy, sx, ty, S6_INK);
  out += s6Arr(sx, ty, fx, ty, S6_ACC);
  out += figText(sx - 9,(sy + ty) / 2,aLab,12,true,"end");
  out += figText((sx + fx) / 2,ty - 12,bLab,12,true,"middle",{fill:S6_ACC});
  out += '<circle cx="' + sx + '" cy="' + sy + '" r="4.2" fill="' + S6_INK + '"/>';
  out += '<circle cx="' + s6f1(fx) + '" cy="' + s6f1(ty) + '" r="4.2" fill="' + S6_ALT + '"/>';
  out += figText(sx,sy + 17,"Start",12,true);
  out += figText(fx,ty - 14,"Finish",12,true);
  return out + "</svg>";
}
/* Four small position-time panels in a 2 by 2 grid, lettered A to D.
   panels: [{pts: [[x, y], ...]}] in data units, x from 0 to 12 and
   y from 0 to 10. One shared pair of axis labels. */
function s6StoryPanelsSVG(panels) {
  var org = [[48, 20], [216, 20], [48, 168], [216, 168]];
  var out = '<svg viewBox="0 0 368 302" width="368" height="302" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four position-time graphs labelled A to D">';
  out += '<text x="14" y="144" font-size="12.5" font-weight="bold" fill="' + S6_INK + '" text-anchor="middle" dominant-baseline="central" transform="rotate(-90 14 144)">position (m)</text>';
  panels.forEach(function (p, i) {
    var ox = org[i][0], oy = org[i][1];
    function X(x) { return ox + x * 11; }
    function Y(y) { return oy + 100 - y * 10; }
    out += '<rect x="' + ox + '" y="' + oy + '" width="132" height="100" fill="#fbfdfb" stroke="' + S6_GRID + '" stroke-width="1"/>';
    out += '<line x1="' + ox + '" y1="' + (oy + 100) + '" x2="' + (ox + 132) + '" y2="' + (oy + 100) + '" stroke="' + S6_INK + '" stroke-width="1.5"/>';
    out += '<line x1="' + ox + '" y1="' + oy + '" x2="' + ox + '" y2="' + (oy + 100) + '" stroke="' + S6_INK + '" stroke-width="1.5"/>';
    var d = p.pts.map(function (pt, j) { return (j ? "L" : "M") + s6f1(X(pt[0])) + "," + s6f1(Y(pt[1])); }).join(" ");
    out += '<path d="' + d + '" fill="none" stroke="' + S6_INK + '" stroke-width="2.4"/>';
    out += figText(ox - 16,oy + 10,"ABCD"[i],15,true);
  });
  out += figText(184,292,"time (s)",12.5,true);
  return out + "</svg>";
}

/* ---------- Relative humidity chart (SC10.6.5), December 15, 2026 ----------
   The standard published psychrometric chart: relative humidity in
   percent for a dry bulb reading (rows, 10 to 25 °C) against the wet
   bulb depression (columns, 1 to 10 °C). Values verified against the
   chart printed in the assessed library (Test Q24 reference table).
   The chart leaves the depression 10 column blank for dry bulb
   readings of 10 to 12 °C; those cells are null here and render
   blank, and samplers must not draw them. Factual table data; the
   figure is drawn fresh from this grid, so the rendered chart and
   every key read from it cannot disagree. */
var S6_RH_GRID = {
  10: [88, 77, 66, 55, 44, 34, 24, 15, 6, null],
  11: [89, 78, 67, 56, 46, 36, 27, 18, 9, null],
  12: [89, 78, 68, 58, 48, 39, 29, 21, 12, null],
  13: [89, 79, 69, 59, 50, 41, 32, 22, 15, 7],
  14: [90, 79, 70, 60, 51, 42, 34, 25, 18, 10],
  15: [90, 81, 71, 61, 53, 44, 36, 27, 20, 13],
  16: [90, 81, 71, 63, 54, 46, 38, 30, 23, 15],
  17: [90, 81, 72, 64, 55, 47, 40, 32, 25, 18],
  18: [91, 82, 73, 65, 57, 49, 41, 34, 27, 20],
  19: [91, 82, 74, 65, 58, 50, 43, 36, 29, 22],
  20: [91, 83, 74, 67, 59, 53, 46, 39, 32, 26],
  21: [91, 83, 75, 67, 60, 53, 46, 39, 32, 26],
  22: [91, 83, 76, 68, 61, 54, 47, 40, 34, 28],
  23: [92, 84, 76, 69, 62, 55, 48, 42, 36, 30],
  24: [92, 84, 77, 69, 62, 56, 49, 43, 37, 31],
  25: [92, 84, 77, 70, 63, 57, 50, 44, 39, 33]
};
function s6RH(Td, dep) {
  var row = S6_RH_GRID[Td];
  if (!row || dep < 1 || dep > 10) return null;
  return row[dep - 1];
}
/* The full chart as a table figure, drawn from S6_RH_GRID. */
function s6RHChartSVG() {
  var x0 = 60, colW = 37, yHead = 44, headH = 22, rowH = 19.5, y0 = yHead + headH;
  var W = 452, H = y0 + 16 * rowH + 8;
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relative humidity chart: dry bulb rows against wet bulb depression columns">';
  out += figText(W / 2, 16, "Relative humidity (percent)", 13, true);
  out += figText(x0 + 5 * colW, 36, "Wet-bulb depression (°C)", 11.5, true);
  out += figRect(6, yHead, x0 + 10 * colW - 6, headH, { fill: "#dfe9e2", stroke: S6_GRID, sw: 0.7 });
  out += figText(32, yHead + 6, "Dry bulb", 10, true);
  out += figText(32, yHead + 17, "(°C)", 10, true);
  for (var d = 1; d <= 10; d++) out += figText(x0 + (d - 0.5) * colW, yHead + headH / 2, String(d), 11.5, true);
  for (var r = 0; r < 16; r++) {
    var Td = 10 + r, cy = y0 + (r + 0.5) * rowH;
    out += figRect(6, y0 + r * rowH, x0 + 10 * colW - 6, rowH, { fill: r % 2 ? "#eef6f0" : "#ffffff", stroke: S6_GRID, sw: 0.6 });
    out += figText(32, cy, String(Td), 11.5, true);
    for (var c = 0; c < 10; c++) {
      var v = S6_RH_GRID[Td][c], cx = x0 + (c + 0.5) * colW;
      if (v === null) out += figRect(x0 + c * colW + 2, y0 + r * rowH + 2, colW - 4, rowH - 4, { fill: "#d8dfda", stroke: "none", sw: 0 });
      else out += figText(cx, cy, String(v), 11.5, false);
    }
  }
  return out + "</svg>";
}

/* ---------- Completion table figure (Unit 1 figure parity build,
   December 15, 2026) ----------
   A table figure with some cells blanked for the student to
   complete. headers: column titles; colW: column widths; rows:
   arrays of cell strings, with null for a blanked cell (drawn
   shaded, with a short line where the entry belongs). One shared
   renderer for the instruments and air mass completion tables. */
function s6TableSVG(headers, colW, rows) {
  var pad = 6, headH = 32, rowH = 30;
  var W = pad * 2 + colW.reduce(function (a, b) { return a + b; }, 0);
  var H = pad * 2 + headH + rows.length * rowH;
  var xs = [pad];
  colW.forEach(function (w) { xs.push(xs[xs.length - 1] + w); });
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Table with entries to complete">';
  out += figRect(pad, pad, W - 2 * pad, headH, { fill: "#dfe9e2", stroke: S6_GRID, sw: 0.7 });
  headers.forEach(function (h, i) { out += figText((xs[i] + xs[i + 1]) / 2, pad + headH / 2, h, 11.5, true); });
  rows.forEach(function (row, r) {
    var y = pad + headH + r * rowH;
    out += figRect(pad, y, W - 2 * pad, rowH, { fill: r % 2 ? "#f4f8fb" : "#ffffff", stroke: S6_GRID, sw: 0.6 });
    row.forEach(function (cell, i) {
      var cx = (xs[i] + xs[i + 1]) / 2;
      if (cell === null) {
        out += figRect(xs[i] + 5, y + 5, colW[i] - 10, rowH - 10, { fill: "#eef1ee", stroke: "none", sw: 0 });
        out += '<line x1="' + (cx - 22) + '" y1="' + (y + rowH / 2) + '" x2="' + (cx + 22) + '" y2="' + (y + rowH / 2) + '" stroke="#9db8a8" stroke-width="1.6"/>';
      } else {
        out += figText(cx, y + rowH / 2, cell, 12.5, false);
      }
    });
  });
  return out + "</svg>";
}

/* ----- bank-u1.js ----- */
// CRMARKS: sci-u1-cr-climate=4
// CRMARKS: sci-u1-cr-frontpass=3
// CRMARKS: sci-u1-cr-forecast=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: sci-u1-heatsink-def=2
// CRMARKS: sci-u1-heatsink-app=3
// CRMARKS: sci-u1-albedo=2
// CRMARKS: sci-u1-albedo-effect=3
// CRMARKS: sci-u1-transfer-id=2
// CRMARKS: sci-u1-transfer-explain=3
// CRMARKS: sci-u1-watercycle=3
// CRMARKS: sci-u1-transfer-homes=2
// CRMARKS: sci-u1-conduction-materials=3
// CRMARKS: sci-u1-sea-breeze=4
// CRMARKS: sci-u1-currents-cause=2
// CRMARKS: sci-u1-coriolis=3
// CRMARKS: sci-u1-labrador-current=3
// CRMARKS: sci-u1-windbelts-id=2
// CRMARKS: sci-u1-windbelts-calm=3
// CRMARKS: sci-u1-current-effects=4
// CRMARKS: sci-u1-airmass-id=2
// CRMARKS: sci-u1-airmass-source=3
// CRMARKS: sci-u1-front-symbols=2
// CRMARKS: sci-u1-front-passage=4
// CRMARKS: sci-u1-pressure-systems=2
// CRMARKS: sci-u1-isobars=3
// CRMARKS: sci-u1-low-formation=3
// CRMARKS: sci-u1-extreme=2
// CRMARKS: sci-u1-climate-factors=3
// CRMARKS: sci-u1-greenhouse=3
// CRMARKS: sci-u1-wxdata-read=2
// CRMARKS: sci-u1-wxdata-predict=3
// CRMARKS: sci-u1-wxdata-front=4
// CRMARKS: sci-u1-pressure-tendency=3
// CRMARKS: sci-u1-station-model=3
// CRMARKS: sci-u1-forecast-reason=4
// CRMARKS: sci-u1-spheres=2
// CRMARKS: sci-u1-jetstream=2
// CRMARKS: sci-u1-clouds=2
// CRMARKS: sci-u1-precipitation=3
// CRMARKS: sci-u1-mountain-winds=3
// CRMARKS: sci-u1-weather-lore=2
// CRMARKS: sci-u1-stse-explanation=2
// CRMARKS: sci-u1-stse-models=2
// CRMARKS: sci-u1-stse-hurricane=3
// CRMARKS: sci-u1-stse-evidence-test=3
// CRMARKS: sci-u1-stse-explain-judge=4
// CRMARKS: sci-u1-stse-instruments=2
// CRMARKS: sci-u1-stse-radar=2
// CRMARKS: sci-u1-stse-satellites=3
// CRMARKS: sci-u1-stse-computers=3
// CRMARKS: sci-u1-stse-tech-revises=3
// CRMARKS: sci-u1-stse-tech-judge=4
// CRMARKS: sci-u1-stse-canada-anemometer=2
// CRMARKS: sci-u1-stse-canada-humidex=2
// CRMARKS: sci-u1-stse-canada-uv=2
// CRMARKS: sci-u1-stse-canada-mars=3
// CRMARKS: sci-u1-stse-canada-models=3
// CRMARKS: sci-u1-stse-tentative=2
// CRMARKS: sci-u1-stse-past-climate=3
// CRMARKS: sci-u1-stse-co2-evidence=3
// CRMARKS: sci-u1-stse-revision-examples=3
// CRMARKS: sci-u1-stse-greenhouse-evidence=3
// CRMARKS: sci-u1-stse-new-evidence=4
// CRMARKS: sci-u1-stse-disciplines=2
// CRMARKS: sci-u1-stse-disciplines-more=2
// CRMARKS: sci-u1-stse-personal-activities=3
// CRMARKS: sci-u1-stse-interdisciplinary=3
// CRMARKS: sci-u1-stse-discipline-apply=3
// CRMARKS: sci-u1-stse-interdisciplinary-why=4
// Unit 1 figure parity build, December 15, 2026: the psychrometric
// chart completion (CR, 3), its multiple choice sibling registered
// bimodal class a (2), and the two completion table entries (CR, 3
// each). Indicator tags settled from the Science 1206 - 2023
// Development shell's Unit 1 lesson goals the same day, confirmed
// against the guide: SC10.6.5 is the methodologies and technologies
// outcome (analyze meteorological data and predict weather
// conditions, using appropriate methodologies and technologies), and
// the Section 6 and Section 7 lesson goals paraphrase it. So
// instruments and psychrometry (Section 6, Lesson 1, Observing,
// Measuring and Recording Weather) tag SC10.6.5, and the extended
// sci-u1-front-symbols entry was retagged from SC10.6.4 to SC10.6.5
// the same day, its four front types being taught as map reading in
// Section 7, Lesson 1 (Weather Forecasting and Limitations). Air
// masses sit in Section 4, Lesson 1, whose goal line quotes the
// heat transfer outcome, SC10.6.4, matching the existing air mass
// entries. Note: the lessons verify humidity and psychrometer
// teaching, but the psychrometric chart itself was not verified in
// readable lesson text.
// CRMARKS: sci-u1-psychro-chart=3
// CRMARKS: sci-u1-psychro-read=2
// CRMARKS: sci-u1-table-instruments=3
// CRMARKS: sci-u1-table-airmass=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: sci-u1-heatsink-def=b
// BIMODAL: sci-u1-heatsink-app=b
// BIMODAL: sci-u1-albedo=a
// BIMODAL: sci-u1-albedo-effect=b
// BIMODAL: sci-u1-transfer-id=a
// BIMODAL: sci-u1-transfer-explain=b
// BIMODAL: sci-u1-watercycle=b
// BIMODAL: sci-u1-transfer-homes=b
// BIMODAL: sci-u1-conduction-materials=b
// BIMODAL: sci-u1-sea-breeze=b
// BIMODAL: sci-u1-currents-cause=b
// BIMODAL: sci-u1-coriolis=b
// BIMODAL: sci-u1-labrador-current=b
// BIMODAL: sci-u1-windbelts-id=a
// BIMODAL: sci-u1-windbelts-calm=a
// BIMODAL: sci-u1-current-effects=b
// BIMODAL: sci-u1-airmass-id=a
// BIMODAL: sci-u1-airmass-source=b
// BIMODAL: sci-u1-front-symbols=a
// BIMODAL: sci-u1-psychro-read=a
// BIMODAL: sci-u1-front-passage=b
// BIMODAL: sci-u1-pressure-systems=b
// BIMODAL: sci-u1-isobars=b
// BIMODAL: sci-u1-low-formation=b
// BIMODAL: sci-u1-extreme=b
// BIMODAL: sci-u1-climate-factors=b
// BIMODAL: sci-u1-greenhouse=b
// BIMODAL: sci-u1-wxdata-read=a
// BIMODAL: sci-u1-wxdata-predict=b
// BIMODAL: sci-u1-wxdata-front=a
// BIMODAL: sci-u1-pressure-tendency=b
// BIMODAL: sci-u1-station-model=b
// BIMODAL: sci-u1-forecast-reason=b
// BIMODAL: sci-u1-spheres=b
// BIMODAL: sci-u1-jetstream=b
// BIMODAL: sci-u1-clouds=b
// BIMODAL: sci-u1-precipitation=b
// BIMODAL: sci-u1-mountain-winds=b
// BIMODAL: sci-u1-weather-lore=b
// BIMODAL: sci-u1-stse-explanation=b
// BIMODAL: sci-u1-stse-models=b
// BIMODAL: sci-u1-stse-hurricane=b
// BIMODAL: sci-u1-stse-evidence-test=b
// BIMODAL: sci-u1-stse-explain-judge=b
// BIMODAL: sci-u1-stse-instruments=b
// BIMODAL: sci-u1-stse-radar=b
// BIMODAL: sci-u1-stse-satellites=b
// BIMODAL: sci-u1-stse-computers=b
// BIMODAL: sci-u1-stse-tech-revises=b
// BIMODAL: sci-u1-stse-tech-judge=b
// BIMODAL: sci-u1-stse-canada-anemometer=b
// BIMODAL: sci-u1-stse-canada-humidex=b
// BIMODAL: sci-u1-stse-canada-uv=b
// BIMODAL: sci-u1-stse-canada-mars=b
// BIMODAL: sci-u1-stse-canada-models=b
// BIMODAL: sci-u1-stse-tentative=b
// BIMODAL: sci-u1-stse-past-climate=b
// BIMODAL: sci-u1-stse-co2-evidence=b
// BIMODAL: sci-u1-stse-revision-examples=b
// BIMODAL: sci-u1-stse-greenhouse-evidence=b
// BIMODAL: sci-u1-stse-new-evidence=b
// BIMODAL: sci-u1-stse-disciplines=a
// BIMODAL: sci-u1-stse-disciplines-more=a
// BIMODAL: sci-u1-stse-personal-activities=a
// BIMODAL: sci-u1-stse-interdisciplinary=b
// BIMODAL: sci-u1-stse-discipline-apply=a
// BIMODAL: sci-u1-stse-interdisciplinary-why=b
// Science 1206 Unit 1 bank: Weather Dynamics (SC10.6.1 to 6.5, plus
// the SC10.5 STSE tranche added Nov 19, 2026 at the end of this file).
// Original entries written for this app from the question types in
// the source analysis (heat sinks, heat transfer, currents, weather
// systems, meteorological data). Synoptic map reading items live in
// bank-u1-maps.js (approved prototype v3, Nov 12, 2026); the unit's
// other diagram types are front symbols, the wind belt diagram and
// generated data records (s6WxSeries in bank-helpers.js).

/* ---------- SC10.6.1 Heat sinks ---------- */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u1-specific-heat
// CONTEXT: sci-u1-heatsink-app
// CONTEXT: sci-u1-albedo-effect
// CONTEXT: sci-u1-transfer-id
// CONTEXT: sci-u1-transfer-homes
// CONTEXT: sci-u1-sea-breeze
// CONTEXT: sci-u1-current-effects
// CONTEXT: sci-u1-airmass-source
// CONTEXT: sci-u1-front-passage
// CONTEXT: sci-u1-isobars
// CONTEXT: sci-u1-forecast-reason
// CONTEXT: sci-u1-heatsink-data
// CONTEXT: sci-u1-cr-climate
// CONTEXT: sci-u1-cr-frontpass
// CONTEXT: sci-u1-cr-forecast
E("sci-u1-heatsink-def", 1, ["SC10.6.1"], 1, "var", varset([
  function () {
    return mcq("Why is the ocean described as a heat sink for coastal regions?",
      "It absorbs and stores large amounts of heat and releases it slowly",
      ["It reflects almost all of the Sun's energy back into space", "It produces its own heat through currents", "It blocks heat from reaching the land"],
      "A heat sink absorbs and stores heat. Water has a high heat capacity, so the ocean soaks up a great deal of solar energy in summer and gives it back slowly, moderating the climate of nearby land. The ocean does not make its own heat, and reflection is the albedo idea, not storage.", {});
  },
  function () {
    return mcq("Which property of water makes the oceans effective heat sinks?",
      "Water heats up and cools down slowly compared with land",
      ["Water is always warmer than the land beside it", "Water reflects more sunlight than any land surface", "Water stops moving once it has absorbed heat"],
      "Water's high specific heat capacity means it takes a lot of energy to change its temperature, so oceans warm and cool slowly and store heat in between. Water is not always warmer than land: in summer the land is usually warmer.", {});
  },
  function () {
    return mcq("The hydrosphere and atmosphere act as heat sinks mainly because they",
      "absorb, store and transport solar energy around the planet",
      ["prevent solar energy from reaching Earth's surface", "convert solar energy directly into wind", "keep every region at the same temperature"],
      "Oceans and air absorb solar energy, store it, and move it through currents and winds, evening out temperatures between regions. They do not block the energy or erase temperature differences completely.", {});
  }
]), ["Think about what a sink does: it takes something in and holds it. Which option has the ocean taking in and holding heat?"]);

E("sci-u1-specific-heat", 1, ["SC10.6.1"], 2, "var", varset([
  function () {
    return mcq("Two towns sit at the same latitude. Town A is on the coast and Town B is 300 km inland. In January, Town A's average temperature is -2 °C and Town B's is -14 °C. The best explanation is that",
      "the ocean stores summer heat and releases it through the fall and winter, keeping the coast milder",
      ["the coast receives more direct sunlight in winter than the interior because its skies stay clearer", "ocean water freezes along the shore and gives off heat to the air above it steadily all winter long", "winds blow only from the ocean toward Town A and never carry cold continental air across the coastal town at all"],
      "At the same latitude both towns receive the same sunlight. The difference is storage: the ocean absorbed heat all summer and releases it slowly, so the coastal town stays milder. The inland town, surrounded by land that cools quickly, gets much colder.", {});
  },
  function () {
    return mcq("On a summer afternoon, the sand at a beach is too hot to walk on while the ocean water beside it is still cool. This happens because",
      "land has a lower specific heat capacity than water, so the sand's temperature rises faster",
      ["the Sun shines more strongly on the sand than on the water beside it through the whole afternoon", "the water reflects all of the Sun's energy back to the sky, so none of it warms the surface", "the sand absorbs heat from sunlight while the water absorbs none of the energy reaching it"],
      "Both surfaces receive the same sunlight. Sand (land) heats quickly because it takes little energy to raise its temperature; water needs much more energy for the same rise, so it stays cool. Both absorb energy: the difference is how much their temperatures change.", {});
  },
  function () {
    return mcq("A coastal city and an inland city have the same summer daytime high of 24 °C. At midnight the coastal city is at 19 °C and the inland city is at 11 °C. The coastal city cools less overnight because",
      "the nearby ocean releases stored heat, slowing the cooling of the air above the coast",
      ["the ocean produces its own heat during the night through currents under the surface", "clouds never form over coastal cities at night, so warm air stays over the coast", "the land near the coast cannot lose any heat at night because its soil traps it"],
      "The ocean stored heat during the day (and the season) and gives it back slowly at night, so coastal air cools less. Land stores little heat, so the inland city radiates its heat away and cools quickly.", {});
  },
  function () {
    return mcq("Which statement correctly compares how land and water respond to the same amount of added heat?",
      "The land's temperature rises more than the water's temperature",
      ["The water's temperature rises more than the land's temperature", "Both rise by exactly the same amount", "Neither changes temperature; the heat only drives currents"],
      "Water's specific heat capacity is much higher than land's, so the same energy input produces a smaller temperature change in water. This single fact drives coastal moderation, sea breezes and much of the weather in this unit.", {});
  }
]), ["Compare the two places: what is different about the surface beside each one, and how does that surface handle stored heat?"]);

E("sci-u1-heatsink-app", 1, ["SC10.6.1"], 2, "var", varset([
  function () {
    return mcq("St. John's often has its warmest weather in late August and September, weeks after the longest day. The main reason is that",
      "the Atlantic Ocean takes all summer to warm up and keeps releasing heat into the fall",
      ["Earth is closest to the Sun in September, so sunlight reaching the island is strongest then", "the Labrador Current stops flowing in the fall, so cold water no longer reaches the coast", "daylight lasts longer in September than in June, so the ground gets more heating each day"],
      "The ocean is a slow heat store. It lags the seasons: still cold in spring, still warm in early fall. Day length peaks in June, so sunlight alone cannot explain a September warm peak.", {});
  },
  function () {
    return mcq("Gardeners near a large lake can often grow plants that would be killed by early frost a short distance inland. The lake helps because it",
      "releases stored heat at night and in the fall, keeping nearby air a few degrees warmer",
      ["reflects extra sunlight onto the plants in the evening, warming the beds after sunset", "stops frost from forming anywhere in the whole region, including fields far inland", "raises the altitude of the shoreline so gardens sit above the cold air settling inland"],
      "The lake's stored heat leaks back into the air during cool nights, delaying the first frost near shore. The effect is a few degrees and local; it does not prevent frost across the whole region.", {});
  },
  function () {
    return mcq("Why do weather forecasters treat the ocean surface temperature as important for predicting a coastal storm's strength?",
      "The ocean is the stored-energy source the storm draws its heat and moisture from",
      ["The ocean surface blocks storms from forming", "Storms are pushed only by the temperature of the land", "Ocean temperature determines the direction of the jet stream"],
      "Storms over water feed on the heat stored in the surface ocean and the moisture evaporating from it. Warm stored water means more available energy, which is why forecasters track it.", {});
  }
]), ["Look for the heat storage idea: slow warming, slow cooling, heat given back later."]);

E("sci-u1-albedo", 1, ["SC10.6.1"], 1, "var", varset([
  function () {
    return mcq("Albedo is a measure of",
      "the fraction of incoming sunlight a surface reflects",
      ["the heat a surface stores overnight", "the temperature a surface reaches at noon", "the amount of water vapour above a surface"],
      "Albedo is reflectivity: fresh snow reflects most incoming sunlight (high albedo), while dark ocean water absorbs most of it (low albedo). It is about reflection, not storage or temperature directly.", {});
  },
  function () {
    return mcq("Which surface has the highest albedo?",
      "Fresh snow",
      ["Open ocean water", "A dark asphalt parking lot", "A green forest"],
      "Fresh snow reflects up to about 80 to 90 percent of incoming sunlight. Ocean water, asphalt and forest are all dark surfaces that absorb most sunlight, so their albedos are low.", {});
  },
  function () {
    return mcq("A dark roof and a white roof receive the same sunlight on a summer day. The dark roof becomes much hotter because it has",
      "a lower albedo, so it absorbs more of the sunlight",
      ["a higher albedo, so it absorbs more of the sunlight", "a lower albedo, so it reflects more of the sunlight", "a higher albedo, so it reflects more of the sunlight"],
      "Low albedo means little reflection and much absorption, so the dark roof heats up. The two options that pair low albedo with reflection, or high albedo with absorption, contradict the meaning of the term.", {});
  }
]), ["Albedo is about reflection. Which surface sends the most sunlight back?"]);

E("sci-u1-albedo-effect", 1, ["SC10.6.1"], 2, "var", varset([
  function () {
    return mcq("As Arctic sea ice melts, more dark ocean water is exposed. This speeds up further warming because the exposed water",
      "has a lower albedo than the ice, so it absorbs more sunlight and warms, melting still more ice",
      ["has a higher albedo than the ice, so it reflects more sunlight back to space and cools the surface below", "blocks sunlight from reaching the remaining ice, so the ice underneath stays shaded and melts more slowly", "cools the air above it, which then freezes more water elsewhere and slows the overall loss of sea ice"],
      "This is the ice-albedo feedback: ice reflects, water absorbs. Losing ice replaces a reflector with an absorber, adding heat, which melts more ice. The loop reinforces itself.", {});
  },
  function () {
    return mcq("Two fields side by side receive equal sunlight. One is bare dark soil and the other is covered with light-coloured straw mulch. After several hours, the air just above the soil field is warmer mainly because the soil",
      "absorbed more sunlight due to its lower albedo and heated the air in contact with it",
      ["reflected more sunlight into the air above it, warming that air as the light passed up", "stored heat from the previous night deep below its surface and released it all day", "blocked the wind from cooling it, so warm air stayed trapped above the soil all afternoon"],
      "Dark soil absorbs more sunlight (lower albedo), becomes hotter, and heats the air touching it by conduction and then convection. Reflected sunlight mostly passes back through the air without warming it directly.", {});
  },
  function () {
    return mcq("A town paints its flat rooftops white. The most likely local effect on a sunny summer day is",
      "slightly cooler air temperatures in the town, because less solar energy is absorbed by the roofs",
      ["warmer air temperatures in the town, because white surfaces store more heat during the day than dark ones do", "no change in the town, because albedo does not affect the temperature of a surface or the air above it at all", "more rainfall over the town, because the reflected sunlight seeds clouds in the moist air passing overhead"],
      "Raising the albedo of the roofs means more sunlight is reflected and less is absorbed as heat, so the surfaces and the air above them stay a little cooler. Albedo does affect temperature: that is the point of the change.", {});
  }
]), ["Follow the energy: does the surface reflect it away or absorb it as heat? Then ask what that does next."]);

/* ---------- SC10.6.2 Heat transfer ---------- */

var S6_TRANSFER_SCEN = [
  { s: "A metal spoon left in a pot of hot soup becomes hot at the handle end", k: "Conduction", w: "Heat travels through the metal itself, from particle to particle, from the hot end to the cooler end. That direct transfer through a material is conduction." },
  { s: "Warm air above a radiator rises and cooler air moves in to take its place, setting up a circulating current", k: "Convection", w: "The air itself moves and carries the heat with it. Bulk movement of a heated fluid is convection." },
  { s: "You can feel the heat of a campfire on your face from two metres away, with no contact and no air current toward you", k: "Radiation", w: "The energy crosses the gap as electromagnetic waves, needing no material between the fire and your face. That is radiation." },
  { s: "A cast-iron frying pan heats evenly after a few minutes on a burner", k: "Conduction", w: "Heat spreads through the solid iron by conduction, from the part touching the burner to the rest of the pan." },
  { s: "Water at the bottom of a pot is heated, becomes less dense and rises, while cooler water sinks to replace it", k: "Convection", w: "The water circulates: heated water rises and cooler water sinks. Moving fluid carrying heat is convection." },
  { s: "The Sun warms the sand on a beach even though space between the Sun and Earth is nearly empty", k: "Radiation", w: "No particles bridge the gap, so conduction and convection are impossible. The energy arrives as radiation." },
  { s: "Holding a mug of hot chocolate warms your hands", k: "Conduction", w: "Your hands touch the mug, and heat passes through the mug wall into your skin by direct contact: conduction." },
  { s: "Hot air balloons rise because the air inside the envelope is heated and expands", k: "Convection", w: "Heated air becomes less dense and rises, the core idea of convection, here lifting the balloon." },
  { s: "A black car roof becomes hot in the summer sun", k: "Radiation", w: "The energy arrives from the Sun as radiation and is absorbed by the dark surface. No contact or air movement is required." },
  { s: "Heat moves from a hot baking tray into the metal rack it rests on", k: "Conduction", w: "The tray and rack are solids in contact; heat flows through them particle to particle: conduction." },
  { s: "Ocean water at the equator is warmed and a surface current carries that warm water toward the poles", k: "Convection", w: "The moving water carries the heat with it over a long distance. Heat transported by a moving fluid is convection (on a planetary scale, in the currents)." },
  { s: "A greenhouse lets sunlight in and the inside air and soil become warm", k: "Radiation", w: "The incoming energy crosses the glass as radiation from the Sun. (The warming inside then involves the glass trapping heat, but the transfer from the Sun is radiation.)" }
];
E("sci-u1-transfer-id", 1, ["SC10.6.2"], 1, "gen", function () {
  var item = s6pick(S6_TRANSFER_SCEN);
  var others = ["Conduction", "Convection", "Radiation"].filter(function (m) { return m !== item.k; });
  return mcq("Which method of heat transfer is mainly at work here? " + item.s + ".",
    item.k, others.concat(["Evaporation"]),
    item.w, { k: item.k });
}, ["Ask two questions: does anything material move to carry the heat, and is there contact? Moving fluid means convection; contact through a solid means conduction; neither means radiation."]);

E("sci-u1-transfer-explain", 1, ["SC10.6.2"], 2, "var", varset([
  function () {
    return mcq("Convection can happen in liquids and gases but not in solids, because convection requires",
      "the material itself to be able to flow and carry heat with it",
      ["the material to be transparent", "the particles to be held in a fixed crystal pattern", "a vacuum between the hot and cold regions"],
      "Convection is heat carried by the bulk movement of a fluid. Liquids and gases flow; the particles in a solid only vibrate in place, so a solid can conduct but cannot convect.", {});
  },
  function () {
    return mcq("Radiation is the only one of the three heat transfer methods that can cross a vacuum, because it travels as",
      "electromagnetic waves that need no material to carry them",
      ["tiny particles ejected from the hot object", "vibrations passed between neighbouring atoms", "currents in a very thin gas"],
      "Conduction needs particles passing vibrations along, and convection needs a flowing fluid. Radiation is electromagnetic waves, which travel through empty space, as sunlight does.", {});
  },
  function () {
    return mcq("A thermos keeps coffee hot for hours. Its silvered, vacuum-sealed double wall works by",
      "removing the material conduction and convection need, and reflecting radiation back",
      ["generating a small amount of heat inside the wall", "cooling the outside of the bottle", "letting conduction happen but blocking convection only"],
      "The vacuum has almost no particles, so conduction and convection have nothing to work through, and the silvering reflects radiation. All three transfer methods are attacked at once.", {});
  },
  function () {
    return mcq("Why does a down-filled winter jacket keep you warm?",
      "The trapped air in the down is a poor conductor and cannot circulate, so body heat escapes slowly",
      ["The down generates heat when it is compressed", "The jacket reflects all of the body's radiation back with a mirror effect", "The down conducts heat away from the skin quickly"],
      "Still, trapped air insulates: it conducts poorly and the small pockets stop convection currents from forming. The jacket slows heat loss; it does not create heat.", {});
  }
]), ["Each method needs something: conduction needs contact, convection needs flow, radiation needs nothing. Which need is present or missing?"]);

E("sci-u1-watercycle", 1, ["SC10.6.2"], 2, "var", varset([
  function () {
    return mcq("When water evaporates from the ocean surface, the energy for the change of state comes from the water itself. As a result, evaporation",
      "cools the ocean surface slightly, storing the energy in the water vapour",
      ["warms the ocean surface, releasing energy to the air", "has no energy effect because the temperature does not change", "only happens when the water is heated by conduction from below"],
      "Evaporation takes energy: the fastest molecules escape, carrying energy into the vapour. The ocean surface loses that energy and cools slightly; the energy is released again later when the vapour condenses.", {});
  },
  function () {
    return mcq("Inside a rising cloud, water vapour condenses into droplets. Condensation affects the air in the cloud by",
      "releasing the energy that was stored during evaporation, warming the air and helping it keep rising",
      ["absorbing energy from the air around it, which cools the cloud and makes the whole cloud sink toward the ground", "having no effect on the air at all, because changes of state involve no energy moving in either direction", "cooling the air inside it steadily, which is why clouds are always colder at the top than at their base level"],
      "Condensation is evaporation in reverse: the stored latent energy is released as heat into the cloud air. That extra warmth is a real engine inside storms, making the air more buoyant.", {});
  },
  function () {
    return mcq("Which step of the water cycle moves the largest amount of energy from the ocean into the atmosphere?",
      "Evaporation from the ocean surface, with the energy released later when the vapour condenses",
      ["Rain falling back into the ocean, returning water and its energy directly to the surface it fell from", "Rivers flowing from land to the sea, carrying water downhill from the continents into the ocean", "Ocean currents flowing poleward, carrying warm surface water from the tropics toward the higher latitudes"],
      "Evaporation loads water vapour with latent energy drawn from the ocean; condensation in clouds releases it into the atmosphere. Rain and rivers move water, and currents move heat within the ocean, but the evaporation-condensation pair is the big ocean-to-air transfer.", {});
  },
  function () {
    return mcq("Sweating cools your skin through the same process that cools the ocean surface. That process is",
      "evaporation: the liquid takes energy from the surface as it changes to vapour",
      ["conduction: heat flows into the sweat and is trapped there", "radiation: the sweat reflects sunlight away from the skin", "condensation: vapour gives up its energy to the skin"],
      "In both cases liquid water evaporates and carries energy away from the surface it leaves, cooling what is left behind.", {});
  }
]), ["Evaporation and condensation are a pair: one stores energy, the other releases it. Which direction is this step going?"]);

E("sci-u1-transfer-homes", 1, ["SC10.6.2"], 1, "var", varset([
  function () {
    return mcq("Fibreglass insulation in a wall is mostly trapped air in a fibre mat. It slows heat loss mainly by",
      "stopping the air from circulating and conducting poorly itself",
      ["reflecting heat back like a mirror", "producing a thin layer of heat in the wall", "conducting heat around the house to spread it evenly"],
      "Insulation works by keeping air still: still air is a poor conductor and cannot form convection currents. The fibres' job is to hold the air in place.", {});
  },
  function () {
    return mcq("A wooden spoon is preferred over a metal spoon for stirring a hot pot because wood",
      "is a poor conductor, so the handle stays comfortable to hold",
      ["absorbs heat faster than metal", "reflects the heat of the soup back into the pot", "cools the soup as it stirs"],
      "Metal conducts heat quickly to your hand; wood conducts it slowly. The spoon material is chosen for its conduction behaviour.", {});
  },
  function () {
    return mcq("On a cold day, a tile floor feels much colder than a carpet at the same room temperature because the tile",
      "conducts heat away from your feet faster than the carpet does",
      ["is actually several degrees colder than the carpet", "radiates cold into your feet", "absorbs your body heat only by convection"],
      "Both are at room temperature. Tile is the better conductor, so it pulls heat from your feet faster, and the rate of heat loss is what your skin senses.", {});
  }
]), ["Same ideas as the textbook diagrams, in household clothes: contact, flow, or waves?"]);

E("sci-u1-conduction-materials", 1, ["SC10.6.2"], 2, "var", varset([
  function () {
    return mcq("A metal rod and a wooden rod of the same size have one end each placed in hot water. After a minute the far end of the metal rod is warm but the wooden rod's far end is not. The difference is that",
      "metal's particles pass on vibrations (and its free electrons carry energy) far more effectively than wood's",
      ["metal absorbs more heat from the water because it is heavier, and heavier materials take in heat faster", "wood reflects the heat from the hot water back into the pot before any of it can travel along the length of the rod", "the water heats the metal rod by convection currents in the pot but heats the wooden rod by conduction alone at its end"],
      "Both rods are heated by conduction at the hot end. Metals conduct well because their structure passes energy along efficiently; wood's structure does not. The method is the same; the rate differs.", {});
  },
  function () {
    return mcq("Which list puts the materials in order from best conductor to poorest conductor?",
      "Copper, then glass, then still air",
      ["Still air, then glass, then copper", "Glass, then copper, then still air", "Copper, then still air, then glass"],
      "Metals are the best common conductors, glass is a middling solid conductor, and still air is one of the poorest conductors, which is exactly why it is used in insulation.", {});
  },
  function () {
    return mcq("Double-glazed windows have a narrow gap of air or argon gas between the panes. The gap reduces heat loss because the gas",
      "conducts poorly and the narrow gap is too small for convection currents to form",
      ["absorbs the heat passing through it and stores that heat in the gap until night", "reflects all infrared radiation back into the room before any heat escapes", "creates a complete vacuum between the panes, and that vacuum blocks radiation"],
      "The gas layer attacks conduction (gas conducts poorly) and convection (the gap is too narrow for currents). Radiation losses are handled by coatings, not by the gas itself, and the gap is not a vacuum.", {});
  }
]), ["Do not just name the method: think about how fast each material moves heat, and why."]);

E("sci-u1-radiation", 1, ["SC10.6.2"], 1, "var", varset([
  function () {
    return mcq("Which statement about radiation is correct?",
      "Every object emits radiation, and hotter objects emit more of it",
      ["Only the Sun emits radiation", "Radiation can only travel through air", "Radiation transfers heat only when objects touch"],
      "All objects radiate energy; the hotter the object, the more it emits. Radiation needs no medium and no contact, which is how the Sun's energy crosses space.", {});
  },
  function () {
    return mcq("A shiny silver surface and a dull black surface sit in the same sunlight. The black surface warms faster because dark, dull surfaces are better at",
      "absorbing radiation (and are also better emitters of it)",
      ["reflecting radiation into themselves", "conducting sunlight into the material", "stopping radiation from leaving the surface"],
      "Dark dull surfaces absorb a larger share of incoming radiation, so they warm faster; shiny surfaces reflect more. Good absorbers are also good emitters, which is why radiators are often painted in light colours only for looks, not physics.", {});
  },
  function () {
    return mcq("Earth receives the Sun's energy and loses energy back to space. Both transfers happen by",
      "radiation",
      ["conduction", "convection", "evaporation"],
      "Space is a near vacuum, so conduction and convection cannot operate across it. Energy arrives and leaves as electromagnetic radiation; the balance between the two sets Earth's overall temperature.", {});
  }
]), ["Radiation is the traveller: it needs no contact and no material."]);

/* ---------- SC10.6.3 Heat transfer and currents ---------- */

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant runs the unit's canonical sea and land breeze account once (convection driven by specific heat capacity; the chain in order; the night reversal), and the distractors fail on their face (the Moon's gravity, the ocean stops storing heat).
// LEVELBASIS: sci-u1-sea-breeze=run the taught sea and land breeze mechanism once (SC10.6.3, SC10.6.2)
E("sci-u1-sea-breeze", 1, ["SC10.6.3", "SC10.6.2"], 2, "var", varset([
  function () {
    return mcq("On a sunny afternoon, a breeze blows from the ocean toward a beach. Put the chain of causes in the correct order: (1) air over the land rises; (2) the land heats faster than the water; (3) cooler ocean air moves in to replace the rising air; (4) the Sun heats land and water equally.",
      "4, then 2, then 1, then 3",
      ["2, then 4, then 3, then 1", "4, then 1, then 2, then 3", "1, then 2, then 4, then 3"],
      "Equal sunlight (4) falls on both surfaces, but the land's temperature climbs faster (2) because of its lower specific heat capacity. The air above the land warms and rises (1), and cooler air from over the ocean slides in underneath (3): an onshore sea breeze. At night the pattern reverses into a land breeze.", {});
  },
  function () {
    return mcq("Late at night, the breeze at the same beach blows from the land toward the ocean. The reversal happens because",
      "the land cools faster than the water, so the air over the water is now relatively warm and rises",
      ["the ocean stops storing heat at night", "the Moon's gravity pulls the air seaward", "the Sun heats the water more strongly at night"],
      "After sunset both surfaces cool, but the land cools faster (low specific heat capacity again). The ocean, still holding the day's heat, keeps the air above it warmer; that air rises and surface air flows from land to sea to replace it.", {});
  },
  function () {
    return mcq("A sea breeze is best classified as which process, driven by which property?",
      "Convection, driven by the different specific heat capacities of land and water",
      ["Conduction, driven by the different colours of land and water", "Radiation, driven by the albedo of the beach sand", "Conduction, driven by the depth of the ocean"],
      "The moving air carrying heat is convection. The reason the air moves at all is the unequal heating of land and water under the same sunlight, which comes from their specific heat capacities.", {});
  }
]), ["Build the chain: equal sunlight, unequal heating, rising air, replacement air. Land versus water response is the key difference."]);

E("sci-u1-currents-cause", 1, ["SC10.6.3"], 1, "var", varset([
  function () {
    return mcq("Surface ocean currents are driven mainly by",
      "the prevailing winds dragging on the water surface, deflected by the Coriolis effect and blocked by continents",
      ["the Moon's gravity alone, pulling the surface water around the ocean basins in the same way it pulls the daily tides around", "differences in the salt content of the water only, with saltier water sinking and pulling the surface flow along", "heat conducted up from Earth's core through the ocean floor, warming the bottom water so it rises and drags the surface along"],
      "Wind friction starts surface water moving; Coriolis bends the flow and continents redirect it into the great gyres. The Moon drives tides, and deep circulation involves density, but surface currents are wind-driven.", {});
  },
  function () {
    return mcq("Warm surface currents generally flow",
      "from the equator toward the poles along the eastern sides of ocean basins (western sides of oceans carry them poleward), carrying heat with them",
      ["from the poles toward the equator on both sides of every ocean basin, carrying cold water into the tropics and cooling the coasts they pass along the way", "in straight lines from east to west everywhere on Earth, following the rotation of the planet without bending or splitting around any of the continents", "only in the Southern Hemisphere, where the large open oceans let warm water circle the globe without meeting land, while northern oceans stay cold all year"],
      "Currents redistribute the heat the tropics absorb: warm water moves poleward and cold water returns equatorward. The Gulf Stream carrying warm water past the Atlantic provinces is the local example.", {});
  },
  function () {
    return mcq("The water in a current keeps moving in a curve even after the wind pattern changes, partly because of inertia, but the large-scale curving of ocean gyres is set by",
      "the Coriolis effect and the shape of the continents",
      ["the saltiness of the water in parts of the ocean basin", "the depth of the ocean floor below the surface water", "the pull of the Sun's gravity on the surface water"],
      "Gyres are the product of wind drive plus Coriolis deflection plus continents blocking the flow. Salinity matters for deep density currents, not for the surface gyre pattern.", {});
  }
]), ["Surface currents start with wind. Then ask what bends them and what blocks them."]);

E("sci-u1-coriolis", 1, ["SC10.6.3"], 2, "var", varset([
  function () {
    return mcq("In the Northern Hemisphere, the Coriolis effect deflects moving air and water",
      "to the right of their direction of motion",
      ["to the left of their direction of motion", "directly toward the equator", "straight downward"],
      "North of the equator, moving objects appear to curve right because Earth rotates beneath them. In the Southern Hemisphere the deflection is to the left. This is the rule the FrenchWinds activities drill, and it shapes both wind belts and currents.", {});
  },
  function () {
    return mcq("A wind blowing from the equator toward the North Pole is deflected by the Coriolis effect so that it ends up blowing mainly from the",
      "southwest",
      ["northeast", "northwest", "southeast"],
      "Start with air moving north. Deflect it to its right (eastward) and the flow becomes a wind coming FROM the southwest: these are the westerlies of the middle latitudes. Winds are named for where they come from.", {});
  },
  function () {
    return mcq("The Coriolis effect is strongest",
      "near the poles, and zero at the equator",
      ["at the equator, and zero at the poles", "at 30 degrees latitude in both hemispheres", "over the oceans only"],
      "The deflection grows with latitude: nothing at the equator, maximum near the poles. That is why tropical systems need to form a few degrees off the equator to start spinning.", {});
  },
  function () {
    return mcq("Two identical rockets are fired due north, one from the equator and one from 50 degrees north latitude. The one fired from 50 degrees north will appear to curve",
      "more strongly to the right, because the Coriolis effect increases with latitude",
      ["less, because the Coriolis effect fades with latitude", "to the left, because it is over land", "not at all, because rockets are powered"],
      "Latitude controls the strength of the effect: stronger toward the poles. Being powered does not remove the rotating-frame deflection.", {});
  }
]), ["Right in the north, left in the south, nothing at the equator, strongest at the poles."]);

E("sci-u1-labrador-current", 1, ["SC10.6.3"], 2, "var", varset([
  function () {
    return mcq("The Labrador Current flows southward along the Labrador coast and past the island of Newfoundland. Its effect on coastal weather is to bring",
      "cold water and cold air, giving cool summers, sea ice and icebergs, and frequent fog where it meets warm moist air",
      ["warm water and warm air, making the coast warmer than inland areas in winter across the island", "dry, desert-like conditions to the coast, because cold water stops rain clouds forming along the shore", "hurricanes toward the province every summer, because cold water steers tropical storms north to the coast"],
      "The Labrador Current is a cold current: it chills the air above it, keeps summers cool, carries icebergs south, and where its cold air undercuts warm moist air from the Gulf Stream region, fog forms. It is a major reason the province's east coast is cooler than places at the same latitude in Europe.", {});
  },
  function () {
    return mcq("Western Europe at the same latitude as Labrador has much milder winters. A major reason is that Europe is warmed by",
      "the warm North Atlantic Drift (an extension of the Gulf Stream) flowing past its coasts",
      ["the Labrador Current flowing across the Atlantic toward Europe and warming its coasts", "hot winds blowing off the Sahara Desert in winter, warming all of western Europe", "heat conducted through the Atlantic Ocean floor from warm rocks below the seabed"],
      "Warm currents carry tropical heat to Europe's coasts while cold currents carry Arctic water past Labrador. Same latitude, opposite currents, opposite climates: currents move heat, and coasts feel it.", {});
  },
  function () {
    return mcq("Grand Banks fog forms most often when",
      "warm, moist air from over the Gulf Stream moves over the cold water of the Labrador Current and is chilled to its dewpoint",
      ["cold, dry air moves over warm water in winter and picks up vapour that condenses at once into a thick bank of fog over the harbour", "the Labrador Current stops flowing for several weeks, leaving still cold water that chills any air crossing the Grand Banks area", "high pressure builds over the island and pushes a layer of fog out to sea, where it stays parked over the Banks for days at a time"],
      "Air chilled from below reaches its dewpoint and the moisture condenses into fog. The meeting of the warm Gulf Stream air and the cold Labrador Current water is one of the foggiest combinations on Earth.", {});
  }
]), ["The local example matters here: one cold current, and everything it explains about this province's weather."]);

var S6_BELTS = [
  { letter: "A", name: "Polar easterlies (Northern Hemisphere)", dir: "toward the southwest" },
  { letter: "B", name: "Westerlies (Northern Hemisphere)", dir: "toward the northeast" },
  { letter: "C", name: "Northeast trade winds", dir: "toward the southwest" },
  { letter: "D", name: "Southeast trade winds", dir: "toward the northwest" },
  { letter: "E", name: "Westerlies (Southern Hemisphere)", dir: "toward the southeast" },
  { letter: "F", name: "Polar easterlies (Southern Hemisphere)", dir: "toward the northwest" }
];
E("sci-u1-windbelts-id", 1, ["SC10.6.3"], 1, "gen", function () {
  var mode = Math.random() < 0.5 ? "name" : "dir";
  var b = s6pick(S6_BELTS);
  var others = s6shuf(S6_BELTS.filter(function (x) { return x !== b; })).slice(0, 3);
  var q;
  if (mode === "name") {
    q = mcq("On the wind belt diagram, which belt is labelled " + b.letter + "?",
      b.name, others.map(function (x) { return x.name; }),
      "Belt " + b.letter + " sits between the latitude lines shown on the diagram. From the poles to the equator the pattern in each hemisphere is polar easterlies, westerlies, then trade winds, and the arrows show the surface flow: " + b.name.toLowerCase() + " blow " + b.dir + ".",
      { belt: b.letter, mode: mode, shape: mode });
  } else {
    q = mcq("In belt " + b.letter + " on the wind belt diagram, surface winds blow mainly",
      b.dir, ["toward the northeast", "toward the northwest", "toward the southeast", "toward the southwest"].filter(function (d) { return d !== b.dir; }),
      "Belt " + b.letter + " is the " + b.name.toLowerCase() + ". Air moving toward the equator is deflected westward, and air moving toward the poles is deflected eastward, which sets the arrow directions drawn on the diagram.",
      { belt: b.letter, mode: mode, shape: mode });
  }
  q.figure = s6WindBeltSVG("zones");
  return q;
}, ["Read the latitude lines first: 60 to 90, 30 to 60, 0 to 30, in each hemisphere. Then match the band to its belt."]);

E("sci-u1-windbelts-calm", 1, ["SC10.6.3"], 2, "gen", function () {
  var zones = [
    { letter: "X", name: "the doldrums", why: "At the equator (X), air rises rather than blowing horizontally, so surface winds are light and variable: the doldrums, dreaded by sailing ships for the lack of wind (though squalls are common)." },
    { letter: "Y", name: "the horse latitudes", why: "At about 30 degrees north (Y), air sinks back toward the surface under high pressure, producing the calm horse latitudes and many of the world's deserts at the same latitudes." },
    { letter: "Z", name: "the horse latitudes", why: "At about 30 degrees south (Z), air sinks back toward the surface under high pressure, producing the calm horse latitudes, the mirror image of the northern belt." }
  ];
  var z = s6pick(zones);
  var q = mcq("On the wind belt diagram, the calm zone labelled " + z.letter + " is called",
    z.name, ["the doldrums", "the horse latitudes", "the polar front", "the jet stream"].filter(function (n) { return n !== z.name; }),
    z.why, { zone: z.letter });
  q.figure = s6WindBeltSVG("calm");
  return q;
}, ["Calm zones sit where air rises (equator) or sinks (about 30 degrees). Match the letter to its latitude first."]);

/* Air mass source regions on a schematic map (scope item 7, December 15,
   2026). The companion wind band entry (sci-u1-windbelts-id, Level 1)
   already draws on the shared globe schematic s6WindBeltSVG in the
   helpers; this generator is the map-view member of the family. The four
   taught source regions are fixed geographically; the letters A to D are
   dealt onto them at random each deal, and every key is read from the
   region under the letter, so figure, question and key always agree. */
function s6AirmassGlobeSVG(letters) {
  var out = '<svg viewBox="0 0 560 400" width="560" height="400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schematic map of North America showing air mass source regions">';
  out += '<rect x="1" y="1" width="558" height="398" fill="#eef4f9" stroke="' + S6_GRID + '" stroke-width="1.5"/>';
  out += '<path d="M120,70 L200,55 L300,60 L360,80 L338,118 L368,108 L420,140 L450,190 L430,250 L402,298 L332,284 L300,320 L240,330 L190,290 L160,220 L140,150 Z" fill="#e9f2e4" stroke="' + S6_INK + '" stroke-width="1.6"/>';
  [60, 30].forEach(function (lat) {
    var y = lat === 60 ? 118 : 268;
    out += '<line x1="8" y1="' + y + '" x2="552" y2="' + y + '" stroke="#9db8a8" stroke-width="1.1" stroke-dasharray="5 3"/>';
    out += figText(548, y - 6, lat + "°N", 11, false, "end");
  });
  out += figText(66, 210, "PACIFIC OCEAN", 11, false, "middle", { fill: "#7d94a6" });
  out += figText(505, 215, "ATLANTIC OCEAN", 11, false, "middle", { fill: "#7d94a6" });
  letters.forEach(function (L) {
    out += '<circle cx="' + L.x + '" cy="' + L.y + '" r="12" fill="#ffffff" stroke="' + S6_INK + '" stroke-width="1.4"/>';
    out += figText(L.x, L.y + 5, L.letter, 15, true, "middle");
  });
  return out + "</svg>";
}
var S6_AM_REGIONS = [
  { key: "cP", name: "Continental polar (cP)", x: 262, y: 108, desc: "cool and dry", why: "It forms over the cold land interior of northern Canada: continental (land) gives dry, and polar (high latitude) gives cool." },
  { key: "mP", name: "Maritime polar (mP)", x: 492, y: 108, desc: "cool and humid", why: "It forms over the North Atlantic at high latitude: maritime (ocean) gives humid, and polar gives cool." },
  { key: "mT", name: "Maritime tropical (mT)", x: 424, y: 322, desc: "warm and humid", why: "It forms over warm ocean water in the low latitudes (the Gulf of Mexico and the subtropical Atlantic): maritime gives humid, and tropical gives warm." },
  { key: "cT", name: "Continental tropical (cT)", x: 248, y: 300, desc: "warm and dry", why: "It forms over hot land in the low latitudes (the southwestern deserts and Mexico): continental gives dry, and tropical gives warm." }
];
// LEVELBASIS: sci-u1-airmass-regions=two-step source read in selected response: the surface (land or ocean) sets the first letter of the code, the latitude band sets the second (SC10.6.4)
E("sci-u1-airmass-regions", 1, ["SC10.6.4"], 2, "gen", function () {
  var letters = s6shuf(["A", "B", "C", "D"]);
  var placed = S6_AM_REGIONS.map(function (r, i) { return { region: r, letter: letters[i], x: r.x, y: r.y }; });
  var target = s6pick(placed);
  var mode = s6pick(["name", "letter", "desc"]);
  var q;
  if (mode === "name") {
    q = mcq("Which air mass forms in the region marked " + target.letter + " on the schematic map of air mass source regions?",
      target.region.name, placed.filter(function (p) { return p !== target; }).map(function (p) { return p.region.name; }),
      "The region marked " + target.letter + " is the source region for " + target.region.name + " air. " + target.region.why, {});
  } else if (mode === "letter") {
    q = mcq("In which lettered region on the schematic map does " + target.region.name + " air form?",
      target.letter, placed.filter(function (p) { return p !== target; }).map(function (p) { return p.letter; }),
      target.region.name + " air forms at " + target.letter + ". " + target.region.why, {});
  } else {
    q = mcq("The air mass that forms in the region marked " + target.letter + " on the schematic map is best described as",
      target.region.desc, ["cool and dry", "cool and humid", "warm and dry", "warm and humid"].filter(function (d) { return d !== target.region.desc; }),
      "The region marked " + target.letter + " gives " + target.region.name + " air, which is " + target.region.desc + ". " + target.region.why, {});
  }
  q.figure = s6AirmassGlobeSVG(placed);
  return q;
}, ["Use the two letters of the code: c or m tells the surface the air mass formed over (land or ocean), and P or T tells the latitude band (polar or tropical)."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant applies the section's one taught mechanism (air takes on the character of the water it crosses) once, and the distractors carry absolutes (under any conditions, always, at any latitude) that eliminate themselves.
// LEVELBASIS: sci-u1-current-effects=apply the taught current-to-air mechanism to a stated case (SC10.6.3)
E("sci-u1-current-effects", 1, ["SC10.6.3"], 2, "var", varset([
  function () {
    return mcq("Suppose the warm Gulf Stream shifted so that it flowed closer to the Nova Scotia and Newfoundland coasts. The most likely change to coastal winters would be",
      "milder temperatures and more moisture available for snow and rain, because the warm current heats and moistens the air above it",
      ["colder temperatures along the coast, because a warm current pushes a band of cold air ahead of it as it moves northward past the shore", "no change to coastal winters at all, because ocean currents do not affect the air above them in any season or at any latitude on Earth", "much drier winters along the coast, because warm ocean water absorbs moisture out of the air above it instead of adding vapour to it"],
      "Currents move heat, and the air takes on the character of the water it crosses. Warm water near the coast would warm and moisten the air, softening winter cold and feeding precipitation. The province's present climate is shaped the same way by the cold Labrador Current.", {});
  },
  function () {
    return mcq("A fishing town's records show the nearby ocean current has run about 2 °C warmer than usual for a whole summer. Which prediction is best supported?",
      "More fog and humidity near the coast, and warmer nights, as the warm water heats and moistens the air above it",
      ["Colder nights, because warm water reflects heat back to space", "Less fog, because warm water cannot chill air to its dewpoint under any conditions", "Stronger winds in every month, because warm currents always speed up the air"],
      "Warmer water transfers more heat and moisture to the air: nights stay warmer and humid air brings more low cloud and fog. Fog specifically needs the air to reach its dewpoint, which warm water makes more likely by loading the air with vapour, not less.", {});
  },
  function () {
    return mcq("Peru's coast is unusually cold and dry for its latitude because a cold current flows along it. The cold current produces this climate mainly by",
      "chilling the air above it so the air holds little moisture and sinks rather than rising to form rain",
      ["blocking warm winds from ever reaching the coast, because cold water turns onshore breezes back to sea", "reflecting sunlight back into space from the water surface, so the coast gets far less solar heating", "pulling all of the region's rain clouds out to sea, where storms release their rain over the ocean"],
      "Cold water cools the air in contact with it; cool air holds less moisture and tends to sink, suppressing rain. It is the same mechanism, with the sign reversed, as warm currents moistening and warming the coasts they pass.", {});
  }
]), ["A current is a heat delivery system. Ask what the water does to the air above it, then what that air does to the coast."]);

/* ---------- SC10.6.4 Weather systems ---------- */

E("sci-u1-airmass-id", 1, ["SC10.6.4"], 1, "var", varset([
  function () {
    return mcq("An air mass that forms over the cold, dry Canadian Arctic in winter is classified as",
      "continental Arctic (cA): very cold and very dry",
      ["maritime Tropical (mT): warm and moist", "continental Tropical (cT): hot and dry", "maritime Polar (mP): cool and moist"],
      "The first letter tells the source surface (continental = land = dry; maritime = water = moist) and the second the source temperature (Arctic, Polar, Tropical). Over Arctic land in winter: continental Arctic, the coldest and driest air mass affecting the province.", {});
  },
  function () {
    return mcq("In the code mT, the two letters mean the air mass is",
      "maritime (moist) and Tropical (warm)",
      ["mountain (dry) and Temperate (mild)", "maritime (dry) and Tundra (cold)", "continental (moist) and Tropical (warm)"],
      "Lowercase m is maritime: formed over water, so moist. Capital T is Tropical: formed in warm regions. Continental (c) air is dry because it forms over land. mT air is the warm, humid air that brings muggy summer weather and feeds storms.", {});
  },
  function () {
    return mcq("Which air mass is most likely to bring a July heat wave with high humidity to the island of Newfoundland?",
      "Maritime Tropical (mT) air moving up from the warm Atlantic and the Gulf Stream region",
      ["Continental Arctic (cA) air from the far north, bringing cold, dry winter conditions south", "Continental Polar (cP) air from the Prairies, bringing cool, dry conditions to the island", "Maritime Arctic air from the Labrador Sea, bringing chilled ocean air south along the coast"],
      "July heat with humidity needs a warm, moist source: the tropical Atlantic. The polar and arctic air masses are cold, and continental polar air is dry as well as cool.", {});
  },
  function () {
    return mcq("An air mass takes on the temperature and moisture characteristics of",
      "the surface it sits over for several days (its source region)",
      ["the last front it crossed on its way into the region days earlier", "the altitude at which it formed high above the surface of the Earth", "the season in which it is named, no matter which surface it came from"],
      "Air masses are made by contact: days spent over cold ocean make air cold and moist; days over hot desert make it hot and dry. That is why the classification names the source: surface first, temperature second.", {});
  }
]), ["Decode the two letters: surface (c or m) sets moisture, temperature (A, P or T) sets warmth."]);

E("sci-u1-airmass-source", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("A weather station reports three days of bitterly cold, very dry air with clear skies in January. The air mass overhead most likely formed over",
      "the snow-covered Canadian Arctic (continental Arctic)",
      ["the warm Gulf of Mexico (maritime Tropical)", "the Pacific Ocean off British Columbia (maritime Polar)", "the deserts of the southwestern United States (continental Tropical)"],
      "Bitter cold plus very dry means a cold, land source: the Arctic interior in winter. Each wrong option is warm or moist or both, which contradicts one of the two reported properties.", {});
  },
  function () {
    return mcq("After several days of warm, humid weather, a town's air becomes noticeably drier and cooler without any rain. The most likely cause is",
      "a continental Polar air mass replacing the maritime Tropical air mass over the town",
      ["the maritime Tropical air mass losing its moisture to the Sun, drying and cooling in place", "a front forming inside the air mass, splitting it into warm and cool, dry parts", "the town's altitude increasing slowly, lifting it into cooler and drier air above the valley"],
      "Air mass weather changes when one air mass replaces another. Cool and dry replacing warm and moist is the signature of continental Polar air (from the northern land interior) displacing maritime Tropical air.", {});
  },
  function () {
    return mcq("Why does maritime Polar air bring cool, cloudy, showery weather to the province in spring?",
      "It forms over cold North Pacific and North Atlantic water, so it arrives cool and loaded with moisture picked up from the ocean",
      ["It forms over the Arctic ice cap, then picks up moisture while crossing the Prairies on its long route to the Atlantic coast", "It is heated from below by the warm ocean floor, so it arrives warm and unstable, ready to produce heavy downpours each day", "It only travels at night, when temperatures fall, so it reaches the province cooled and filled with fog gathered over the water"],
      "Maritime means the moisture comes with it from its ocean source, and polar means cold water, so cool air. Cool moist air lifted over the coast gives cloud and showers: classic spring weather on the island.", {});
  }
]), ["Use the two properties separately: temperature points to the latitude of the source, moisture points to land or water."]);

/* Completion table: air masses (figure parity build, December 15,
   2026). The air mass properties are covered in text form by
   sci-u1-airmass-id and sci-u1-airmass-source above; the assessed
   library asks for them as a table to complete. Exactly three cells
   are blanked on every deal, one mark per completed cell. */
// LEVELBASIS: sci-u1-table-airmass=completion of taught air mass properties in the assessed table format (SC10.6.4)
E("sci-u1-table-airmass", 1, ["SC10.6.4"], 1, "gen", function () {
  var ams = [
    { n: "Continental polar (cP)", s: "Land", t: "Cool", h: "Dry" },
    { n: "Maritime polar (mP)", s: "Ocean", t: "Cool", h: "Humid" },
    { n: "Continental tropical (cT)", s: "Land", t: "Warm", h: "Dry" },
    { n: "Maritime tropical (mT)", s: "Ocean", t: "Warm", h: "Humid" }
  ];
  var two = s6shuf(ams).slice(0, 2);
  var props = ["s", "t", "h"];
  var labels = { s: "where it forms", t: "temperature", h: "humidity" };
  var blanks = {};
  if (s6pick(["full", "split"]) === "full") {
    var fr = s6ri(0, 1);
    props.forEach(function (p) { blanks[fr + p] = 1; });
  } else {
    var heavy = s6ri(0, 1);
    s6shuf(props).slice(0, 2).forEach(function (p) { blanks[heavy + p] = 1; });
    blanks[(1 - heavy) + s6pick(props)] = 1;
  }
  var cells = two.map(function (am, r) {
    return [am.n].concat(props.map(function (p) { return blanks[r + p] ? null : am[p]; }));
  });
  var asked = [];
  two.forEach(function (am, r) {
    props.forEach(function (p) { if (blanks[r + p]) asked.push(am.n + ", " + labels[p] + ": " + am[p].toLowerCase()); });
  });
  var full = two.map(function (am) {
    return am.n + " forms over " + (am.s === "Land" ? "land" : "the ocean") + ", and is " + am.t.toLowerCase() + " and " + am.h.toLowerCase() + ".";
  }).join(" ");
  var q = textq("A class is summarising the air masses that affect the province in a table, and some entries are missing. Complete the table: state every missing entry.",
    [full],
    "<b>Model answer:</b> " + full + "<br><br><b>Marking points:</b> 1 mark for each missing entry completed correctly (3 marks): " + asked.join("; ") + ". The classic near miss is the maritime and continental swap inside one latitude band: the two polar air masses are both cool and the two tropical ones are both warm, so the surface the air mass formed over decides its humidity, ocean for humid and land for dry.",
    {});
  q.figure = s6TableSVG(["Air mass", "Where it forms", "Temperature", "Humidity"], [172, 106, 106, 96], cells);
  return q;
}, ["Use the two letters: c or m tells the surface the air mass formed over, and P or T tells whether it is cool or warm."]);

E("sci-u1-front-symbols", 1, ["SC10.6.5"], 1, "gen", function () {
  var kinds = [
    { kind: "cold", name: "A cold front", why: "Triangles on the line mark a cold front. The triangles point in the direction the front is moving, into the warmer air. (Semicircles would mark a warm front; alternating symbols on opposite sides mark a stationary front.)" },
    { kind: "warm", name: "A warm front", why: "Semicircles on the line mark a warm front. The semicircles sit on the side toward which the front is advancing, as the warm air slides up over the cooler air ahead of it." },
    { kind: "stationary", name: "A stationary front", why: "Triangles on one side and semicircles on the other mark a stationary front: the boundary between two air masses where neither is advancing, so the front stalls and its weather can linger for days." },
    { kind: "occluded", name: "An occluded front", why: "Triangles and semicircles together on the same side of the line, drawn in purple, mark an occluded front: a faster cold front has caught up with a warm front and lifted the warm air off the ground. (On a stationary front the two symbol types sit on opposite sides of the line.)" }
  ];
  var k = s6pick(kinds);
  var q = mcq("The diagram shows a segment of a front as it would be drawn on a weather map. Which front is it?",
    k.name, kinds.filter(function (x) { return x !== k; }).map(function (x) { return x.name; }),
    k.why, { kind: k.kind });
  q.figure = s6FrontSVG(k.kind);
  return q;
}, ["Triangles mean cold, semicircles mean warm; the two together on opposite sides mean stationary, and on the same side mean occluded."]);

E("sci-u1-front-weather", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("A cold front is usually associated with",
      "a narrow band of heavy showers or thunderstorms, followed by clearing and cooler air",
      ["days of gentle, steady rain over a wide area, with mild temperatures behind it for a week", "fog and drizzle that last for a week, with calm winds and little temperature change", "no change in weather at all, because a cold front affects only pressure readings"],
      "A cold front lifts warm air abruptly along a steep boundary, producing a narrow, intense band of precipitation. Once it passes, cooler, drier air and clearing skies follow. Long, gentle, wide-area rain belongs to warm fronts.", {});
  },
  function () {
    return mcq("As a warm front approaches a town, the usual sequence is",
      "high thin clouds thickening into a wide shield of steady rain, then warmer air arriving as the front passes",
      ["a sudden thunderstorm along a narrow line, followed at once by a drop in temperature and clearing skies", "clear skies until the front arrives, then heavy snow beginning suddenly with no cloud ahead of it", "fog that forms ahead of the front and lifts the moment it passes, leaving colder, drier air behind"],
      "Warm air slides gradually up over the cool air ahead of a warm front, so clouds build and thicken over a wide area well before the surface front arrives, giving steady precipitation, and temperatures rise after passage.", {});
  },
  function () {
    return mcq("Which pairing of front and precipitation pattern is correct?",
      "Warm front: steady rain over a large area for many hours. Cold front: brief, heavy showers in a narrow band.",
      ["Warm front: brief, heavy showers in a narrow band. Cold front: steady rain over a large area for many hours at a time.", "Both fronts: identical precipitation patterns, with the same width, intensity and duration of rain.", "Warm front: no precipitation at all in any season. Cold front: steady rain for days over the whole region behind the line."],
      "The slope of the boundary sets the pattern: the warm front's gentle slope spreads lifting (and rain) over hundreds of kilometres, while the cold front's steep slope concentrates it in a narrow, intense band.", {});
  },
  function () {
    return mcq("A stationary front has stalled over a region for two days. The most likely weather there is",
      "prolonged cloud and repeated periods of rain along the boundary, with little temperature change",
      ["rapid clearing and warming, as the stalled boundary breaks up and dry air floods in", "a single short thunderstorm as the front stalls, then sunshine and warming air", "steadily falling temperatures, as cold air slowly wins and pushes the boundary south"],
      "Neither air mass is winning, so the boundary and its lifting zone sit in place. The result is persistent cloud and on-and-off rain with temperatures stuck on each side of the line.", {});
  }
]), ["Picture the boundary's slope: steep (cold front) means narrow and intense; gentle (warm front) means wide and steady."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The instrument sequence is the textbook cold-front passage signature, as the solution itself names it; the student recognizes the canonical pattern rather than diagnosing a fresh one.
// LEVELBASIS: sci-u1-front-passage=recognize the textbook frontal-passage signature in an instrument sequence (SC10.6.4)
E("sci-u1-front-passage", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("A station records this sequence over six hours: temperature 16 °C and falling pressure; a brief period of heavy showers; then temperature 8 °C, pressure rising, and winds from the northwest. The best interpretation is that",
      "a cold front passed the station during the showers",
      ["a warm front passed the station during the showers", "a high-pressure centre passed directly overhead", "the station moved into a maritime Tropical air mass"],
      "Each clue points the same way: falling pressure ahead of the front, an intense narrow rain band at the front, then cold air, rising pressure and the northwest wind shift behind it. That is the textbook cold-front passage, told by the instruments in order.", {});
  },
  function () {
    return mcq("Ahead of an approaching cold front, a town's pressure is falling and its temperature is warm. A forecaster wants to warn residents about the wind change at frontal passage. The warning should say the winds will shift to blow from the",
      "northwest, and strengthen briefly in gusts with the showers",
      ["southeast, and die out completely once the front has passed by", "south, and stay warm and gentle for the rest of the day ahead", "northeast, bringing warmer and moister air in off the ocean"],
      "Winds ahead of the front blow from the south or southwest (warm sector). At passage they veer sharply to the northwest, the direction of the cold air behind the front, often with gusts in the shower band.", {});
  },
  function () {
    return mcq("Two neighbouring towns are on opposite sides of a cold front that is nearly stationary this morning. Town A reports 19 °C and humid; Town B, 60 km away, reports 7 °C and dry. Later the front surges southeast. By evening Town A should expect",
      "a sharp temperature drop into the range Town B reported, with a band of showers as the front crosses",
      ["no change at all, because a cold front does not affect towns ahead of it before it crosses", "a gradual warming as the front approaches, with humid air deepening and no rain that day", "the same weather as Town B had, with the same cold, dry air, but without any precipitation"],
      "A front is a boundary between two air masses; crossing it swaps one air mass for the other. Town B's current weather is the preview of Town A's post-frontal weather, delivered with the front's rain band.", {});
  }
]), ["Read the instruments as a story in time order: before, during and after the boundary crosses the station."]);

E("sci-u1-pressure-systems", 1, ["SC10.6.4"], 1, "var", varset([
  function () {
    return mcq("In the Northern Hemisphere, surface winds around a low-pressure centre blow",
      "counterclockwise and inward toward the centre",
      ["clockwise and outward from the centre", "straight into the centre from all directions", "counterclockwise and outward from the centre"],
      "Coriolis deflection bends the inward-flowing air to the right, producing a counterclockwise spiral into a low. A high is the mirror image: clockwise and outward.", {});
  },
  function () {
    return mcq("High-pressure systems are usually associated with fair weather because the air in a high is",
      "sinking, which warms it slightly and prevents clouds from forming",
      ["rising, which cools it and squeezes out moisture as cloud", "moving so fast across the region that clouds cannot form in it", "always colder than the air around it, which keeps the skies clear"],
      "Sinking air is compressed and warmed as it descends, so its relative humidity drops and clouds evaporate. Rising air (in a low) does the opposite: it cools, condenses and makes weather.", {});
  },
  function () {
    return mcq("On a weather map, the letter L marks the centre of a low. The closed curves drawn around it are isobars, which connect places with the same",
      "air pressure",
      ["temperature", "wind speed", "humidity"],
      "Isobars are lines of equal pressure (iso means equal, bar refers to pressure). Isotherms join equal temperatures. Closely spaced isobars, whatever the system, mean strong winds.", {});
  },
  function () {
    return mcq("A barometer at a coastal station reads 1041 hPa and has been steady for two days. The station is most likely under",
      "a high-pressure system, with settled, fair weather",
      ["an intense low-pressure system bringing stormy weather", "a cold front passing at that moment, with shifting winds", "a hurricane centred just offshore, at its lowest pressure"],
      "1041 hPa is well above the average sea-level pressure of about 1013 hPa, and steady high pressure means sinking air and fair weather. Lows and fronts come with lower and changing pressure.", {});
  }
]), ["Lows: air rises, winds spiral in counterclockwise. Highs: air sinks, winds spiral out clockwise. Isobars are equal pressure."]);

E("sci-u1-isobars", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("Two weather maps show lows of the same central pressure. On Map 1 the isobars are drawn close together; on Map 2 they are far apart. The winds will be stronger on",
      "Map 1, because closely spaced isobars mean the pressure changes quickly over distance, which drives strong winds",
      ["Map 2, because widely spaced isobars give the wind room to accelerate over long distances between lines", "both maps equally, because the central pressures are the same and the centre value alone decides the winds", "Map 2, because weak pressure gradients always produce the strongest storms, while steep gradients keep winds light"],
      "Wind strength is set by the pressure gradient, the change in pressure over distance, not by the central value alone. Tight spacing equals a steep gradient equals strong wind. This is why forecasters look at spacing first.", {});
  },
  function () {
    return mcq("A town sits between the 1008 hPa and 1004 hPa isobars of a low, where the isobars are crowded together. Another town the same distance from the centre sits where the isobars are spread out. Compared with the second town, the first town's winds are",
      "stronger, because its local pressure gradient is steeper",
      ["weaker, because crowded isobars trap the air", "identical, because both towns are the same distance from the centre", "calm, because isobars cancel the wind where they are close"],
      "Distance from the centre does not set the wind; the local spacing does. Crowded isobars mean pressure is changing fast over a short distance, and that steep gradient drives fast air movement.", {});
  },
  function () {
    return mcq("Sailors in the centre of a large high-pressure system often report frustrating conditions for sailing. The reason is that near a high's centre",
      "the isobars are widely spaced, the pressure gradient is weak, and winds are light and variable",
      ["the pressure is so high it pushes the sails flat and stops the boat gathering speed", "the air near the centre is too dense for a boat to move through, so sails hang limp", "the winds circle so fast around the centre that the boat cannot hold a course in them"],
      "At the centre of a high the pressure barely changes from place to place, so there is almost no gradient to drive wind. The same weak-gradient logic explains calms in the doldrums and horse latitudes.", {});
  }
]), ["Forget the centre's number: spacing is the wind. Tight isobars, steep gradient, strong wind."]);

E("sci-u1-low-formation", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("Mid-latitude low-pressure systems (the storms that cross this province) typically develop",
      "along a front where cold polar air meets warm tropical air, with the boundary beginning to wave and wrap around a centre",
      ["in the middle of a uniform air mass, far from any boundary, with the pressure falling for no reason tied to contrast", "only over warm tropical oceans in summer, where hurricanes form, never along air mass boundaries at mid-latitudes", "where two high-pressure systems collide and squeeze the air between them down until a low forms at the surface"],
      "The energy for these storms comes from the contrast between air masses along a front. A wave forms on the boundary, pressure falls at the wave's crest, and the cold and warm fronts of the mature low develop from there. Hurricanes are the tropical exception, not the local rule.", {});
  },
  function () {
    return mcq("Why do so many of the province's storms arrive from the southwest and travel toward the northeast?",
      "The prevailing westerlies steer weather systems from west to east across the mid-latitudes, and the storm track follows the temperature contrast along the coast",
      ["Storms are pulled northeast by the Labrador Current, which drags the low-pressure centres along the coast in the same direction as the cold water flows past the island each season", "The Coriolis effect pushes every storm toward the northeast regardless of the winds around it, so each low follows the same curving path no matter where it first formed", "Storms form directly over the province and then drift backward toward the southwest, which is why forecasters watch the waters off Nova Scotia for the systems that arrive here"],
      "Systems are embedded in the westerly flow of the mid-latitudes, so they are carried west to east (here, southwest to northeast). The strong land-ocean temperature contrast along the east coast helps intensify them on the way.", {});
  },
  function () {
    return mcq("A low deepens (its central pressure falls) as it approaches the province. Deepening means the storm is",
      "intensifying: its pressure gradient steepens and its winds strengthen",
      ["weakening steadily and about to clear, with lighter winds and breaking cloud", "slowing down and becoming stationary, with its winds dying out as it stalls", "changing into a high-pressure system, with sinking air and clearing skies"],
      "Falling central pressure against the surrounding pressure steepens the gradient, and a steeper gradient means faster winds and usually more precipitation. A filling low (rising central pressure) is the one that is weakening.", {});
  }
]), ["Storms here are born on boundaries between air masses and ride the westerlies. Contrast is the fuel."]);

E("sci-u1-extreme", 1, ["SC10.6.4"], 1, "var", varset([
  function () {
    return mcq("A hurricane gets its energy from",
      "the heat stored in warm tropical ocean water, released as water vapour condenses in the storm",
      ["the cold Labrador Current flowing south past the island, whose cold water feeds the storm", "friction with the land as it approaches the coast, which spins the storm up as it nears shore", "the collision of two cold fronts over the ocean, releasing energy stored along their boundaries"],
      "Hurricanes are heat engines run on warm water (generally above about 26.5 °C): evaporation loads the air with latent energy and condensation aloft releases it. Over land or cold water the fuel supply is cut and the storm weakens.", {});
  },
  function () {
    return mcq("Which conditions are required for a blizzard?",
      "Strong winds (at least 40 km/h), falling or blowing snow reducing visibility below about 400 m, lasting at least four hours (with dangerous cold in the Canadian definition)",
      ["A temperature below -30 °C lasting a full day, with any amount of snow on the ground, even when the air is calm and visibility stays clear for kilometres in every direction", "Snowfall of exactly 25 cm within a single hour, measured at the station, no matter what the wind is doing or whether visibility in the falling snow stays good throughout", "A low-pressure centre passing directly overhead at the height of the storm, regardless of the wind speed, the visibility in blowing snow, or how long the conditions last"],
      "A blizzard is defined by wind and visibility in snow, not by a snowfall total: even old snow blown by strong wind can produce one (a ground blizzard). The temperature criterion applies in the Canadian Prairie definition; the wind and visibility criteria are the core everywhere.", {});
  },
  function () {
    return mcq("During a winter storm warning for the island, the safest interpretation of a forecast calling for a nor'easter is",
      "a strong low tracking northeastward along the coast, bringing heavy snow and powerful northeast winds to the island",
      ["a gentle rain event with light southwest winds, bringing mild air and small amounts of rain", "a high-pressure system arriving from the northeast, bringing sinking air and clearing skies to the island", "a thunderstorm moving in from the Labrador Sea, bringing brief heavy rain and gusty winds for an hour or two"],
      "A nor'easter is named for its winds: a coastal low travelling up the seaboard drives strong northeasterlies into the province, usually with heavy snow. It is the classic major winter storm pattern here.", {});
  }
]), ["Extreme weather still runs on this unit's engines: stored ocean heat for hurricanes, wind plus snow for blizzards."]);

E("sci-u1-climate-factors", 1, ["SC10.6.4", "SC10.6.1"], 2, "var", varset([
  function () {
    return mcq("St. John's, Newfoundland (47.6 °N) has much colder winters than Lisbon, Portugal (38.7 °N) mainly because of latitude, but Vancouver (49.3 °N) is far milder than St. John's at nearly the same latitude. The Vancouver difference is mostly due to",
      "ocean currents and prevailing winds: Vancouver receives air that has crossed the warm Pacific, St. John's receives air from the cold Arctic and sits beside the cold Labrador Current",
      ["Vancouver being much closer to the equator in practice, because the curve of the continent places it far to the south of St. John's in sunlight terms even though the two latitudes look similar on a map", "altitude alone: St. John's sits high enough above sea level for its winter air to stay far colder than Vancouver's, while Vancouver rests in a deep, sheltered valley close to the water on the Pacific coast", "the tilt of Earth's axis changing over Canada through the winter, so the eastern half of the country tips away from the Sun while the western half keeps facing it for more hours each short winter day"],
      "Latitude sets the sunlight budget, but currents and wind direction deliver the heat. Pacific air and a warm current moderate Vancouver; Arctic air masses and a cold current chill St. John's. Altitude is a red herring here: St. John's is near sea level.", {});
  },
  function () {
    return mcq("A mountain town at 1500 m elevation is consistently about 9 °C colder than a town in the valley below it. This is the effect of",
      "altitude: temperature falls as elevation increases because the air is thinner and less able to hold heat",
      ["latitude: the mountain town lies much farther from the equator than the valley town below it", "albedo of the valley floor: the bright valley surface reflects sunlight up and keeps slopes cold", "distance from the ocean: the mountain town is cut off from the sea, while the valley town is coastal"],
      "Temperature drops roughly 6 to 10 °C per kilometre of elevation. The two towns share latitude and region, so elevation is the factor that differs.", {});
  },
  function () {
    return mcq("Which list contains only factors that affect a region's climate (not its day-to-day weather)?",
      "Latitude, altitude, nearness to water, ocean currents, prevailing winds",
      ["Today's pressure, tomorrow's front, wind gusts at noon", "Latitude, the passage of a single low, altitude", "Ocean currents, this week's rainfall, nearness to water"],
      "Climate is the long-term pattern: latitude, altitude, water, currents and prevailing winds. Individual fronts, gusts and this week's rain are weather events, not climate factors.", {});
  },
  function () {
    return mcq("A desert sits at 30 degrees south latitude on a continent's west coast, where a cold current flows and the horse-latitude high dominates. Its dryness is best explained by",
      "sinking air under the high (which suppresses cloud and rain) plus cold coastal water chilling and stabilizing the air",
      ["its distance from the equator alone, because places at 30 degrees south receive too little sunlight to evaporate water and form clouds", "the rain shadow of the ocean, because the sea blocks moist air from the coast as a mountain range blocks it inland", "the absence of any air masses over the region, because no air moves into the horse latitudes from nearby oceans"],
      "The great deserts cluster near 30 degrees in both hemispheres where air sinks, and a cold current adds stability on the west coasts. Two of this unit's mechanisms stack to produce the desert.", {});
  }
]), ["Separate the controls: latitude, altitude, water, currents, winds. Then ask which one actually differs between the two places."]);

E("sci-u1-greenhouse", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("The natural greenhouse effect works because greenhouse gases in the atmosphere",
      "let sunlight pass through but absorb much of the infrared radiation Earth emits, sending some of it back toward the surface",
      ["reflect incoming sunlight back to space before it reaches the ground, so the surface warms only from heat generated inside the Earth itself", "produce heat through chemical reactions in the air, releasing energy as the gases combine and break apart high above the surface of the Earth", "trap a layer of air against the surface so it cannot circulate to space, holding the day's warmth in place"],
      "Sunlight (mostly visible) passes through; Earth's outgoing infrared is absorbed by gases such as water vapour, carbon dioxide and methane, warming the lower atmosphere. Without the natural effect Earth would average about -18 °C instead of about +15 °C.", {});
  },
  function () {
    return mcq("The enhanced greenhouse effect refers to",
      "human activities increasing greenhouse gas concentrations, strengthening the natural effect and warming the planet",
      ["the Sun becoming steadily hotter over the last century, sending more energy to Earth and warming every planet in the same way", "greenhouses being used to grow food in winter, whose glass roofs trap enough heat across the world to warm the whole planet", "a hole in the ozone layer letting extra heat into the atmosphere from space, warming the surface below it year after year"],
      "The enhanced effect is the natural mechanism plus extra gases (mainly carbon dioxide from burning fossil fuels, and methane). The ozone hole is a separate issue about ultraviolet radiation, and the Sun's output has not risen enough to explain the warming.", {});
  },
  function () {
    return mcq("Venus is far hotter than Earth mainly because its atmosphere",
      "is very thick and almost all carbon dioxide, producing an extreme greenhouse effect",
      ["is closer to the Sun than Earth is, which alone explains its whole temperature difference", "contains no clouds at all, so nothing reflects any sunlight away from its surface", "reflects no sunlight at all back to space, absorbing every ray that reaches its surface"],
      "Venus is closer to the Sun, but the runaway greenhouse effect of its massive carbon dioxide atmosphere is what pushes its surface to about 460 °C. It is the solar system's demonstration of the greenhouse mechanism at full strength.", {});
  }
]), ["Short wavelengths in, long wavelengths partly trapped. Natural effect keeps us livable; enhancement is the human addition."]);

/* ---------- SC10.6.5 Meteorological data ---------- */

E("sci-u1-instruments", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which instrument measures air pressure, the reading forecasters watch most closely for coming weather changes?",
      "A barometer",
      ["An anemometer", "A hygrometer", "A rain gauge"],
      "Barometers measure pressure, and pressure tendency (rising, falling, steady) is a primary forecasting signal. Anemometers measure wind speed, hygrometers humidity, and rain gauges precipitation amounts.", {});
  },
  function () {
    return mcq("A school weather station needs to record wind speed and humidity. The two instruments to install are",
      "an anemometer for wind speed and a hygrometer for humidity",
      ["a barometer for wind speed and a thermometer for humidity", "a wind vane for wind speed and a barometer for humidity", "a rain gauge for wind speed and an anemometer for humidity"],
      "Anemometer: wind speed (the spinning cups type is standard). Hygrometer: humidity. A wind vane gives direction, not speed, and a barometer gives pressure, not humidity.", {});
  },
  function () {
    return mcq("Which pairing of instrument and unit is correct?",
      "Rain gauge and millimetres of precipitation",
      ["Anemometer and millibars of pressure", "Hygrometer and degrees Celsius", "Barometer and kilometres per hour"],
      "Precipitation is measured as a depth in millimetres. Anemometers report km/h (wind speed), hygrometers report percent relative humidity, and barometers report hPa (pressure).", {});
  },
  function () {
    return mcq("A thermometer reads the same at two stations, but only one reports fog in the morning. The extra instrument reading that best explains the difference is the",
      "hygrometer: the foggy station's air was at or near saturation (relative humidity near 100 percent)",
      ["anemometer: the foggy station had stronger winds", "barometer: the foggy station had higher pressure", "rain gauge: the foggy station had more rain the day before"],
      "Fog is condensed water vapour: it needs saturated air. Strong wind actually mixes air and tends to clear fog, and pressure alone does not make fog. Humidity is the deciding measurement.", {});
  },
  function () {
    return mcq("Weather satellites contribute to forecasting mainly by",
      "imaging cloud systems and tracking their movement, revealing fronts and storms over oceans where there are no stations",
      ["measuring pressure at the surface directly", "replacing the need for any ground stations", "changing the direction of approaching storms"],
      "Satellites see the cloud patterns of systems across data-empty oceans, exactly the region this province's weather comes from. Surface pressure still comes from barometers on the ground and on buoys and ships.", {});
  }
]), ["Name the quantity first, then the instrument: pressure, wind speed, humidity, precipitation, temperature."]);

/* Completion table: instruments (figure parity build, December 15,
   2026). sci-u1-instruments above covers the pairings as naming
   questions; the assessed library asks for them as a table with one
   entry missing in each row, sometimes giving the instrument and
   sometimes the component. One mark per completed row. */
// LEVELBASIS: sci-u1-table-instruments=completion of taught instrument pairings in the assessed table format (SC10.6.5)
E("sci-u1-table-instruments", 1, ["SC10.6.5"], 1, "gen", function () {
  var pairs = [
    { c: "Temperature", d: "thermometer", a: "a" },
    { c: "Atmospheric pressure", d: "barometer", a: "a" },
    { c: "Wind speed", d: "anemometer", a: "an" },
    { c: "Wind direction", d: "wind vane", a: "a" },
    { c: "Amount of rain", d: "rain gauge", a: "a" },
    { c: "Relative humidity", d: "psychrometer", a: "a" }
  ];
  var rows3 = s6shuf(pairs).slice(0, 3);
  var mode = s6pick(["component", "device", "mixed"]);
  var cells = rows3.map(function (p, i) {
    var giveDevice = mode === "device" || (mode === "mixed" && i === 1);
    return giveDevice ? [null, p.d] : [p.c, null];
  });
  var done = rows3.map(function (p, i) {
    return "Row " + (i + 1) + ": " + p.c + " is measured with " + p.a + " " + p.d + ".";
  }).join(" ");
  var q = textq("A school weather station keeps a record sheet pairing each weather component with the instrument that measures it. In the table shown, one entry is missing in each row. Complete the table: for each row, state the missing entry.",
    [done],
    "<b>Model answer:</b> " + done + "<br><br><b>Marking points:</b> 1 mark for each row completed correctly (3 marks). The classic near miss is the anemometer offered for wind direction: the anemometer measures wind speed, and wind direction is the wind vane's job. Relative humidity is measured with a psychrometer, the paired wet-bulb and dry-bulb thermometers.",
    { mode: mode });
  q.figure = s6TableSVG(["Weather component measured", "Measuring instrument"], [196, 156], cells);
  return q;
}, ["Each component on the sheet has exactly one instrument. Work through the rows one at a time."]);

E("sci-u1-wxdata-read", 1, ["SC10.6.5"], 1, "gen", function () {
  var S = s6WxSeries();
  var kind = s6pick(["warmest", "windiest", "totalrain", "pchange"]);
  var head = "A school weather station records five days of data:<br>" + S.lines.join("<br>");
  var q;
  if (kind === "warmest") {
    var bi = 0; S.days.forEach(function (d, i) { if (d.T > S.days[bi].T) bi = i; });
    var others = s6shuf([0, 1, 2, 3, 4].filter(function (i) { return i !== bi; })).slice(0, 3);
    q = mcq(head + "<br>On which day was the temperature highest?",
      "Day " + (bi + 1), others.map(function (i) { return "Day " + (i + 1); }),
      "Read the Temp value on each line: the readings are " + S.days.map(function (d) { return d.T + " °C"; }).join(", ") + ". The largest is Day " + (bi + 1) + " at " + S.days[bi].T + " °C.",
      { kind: kind, shape: kind, bi: bi });
  } else if (kind === "windiest") {
    var wi = 0; S.days.forEach(function (d, i) { if (d.W > S.days[wi].W) wi = i; });
    var others2 = s6shuf([0, 1, 2, 3, 4].filter(function (i) { return i !== wi; })).slice(0, 3);
    q = mcq(head + "<br>On which day was the wind strongest?",
      "Day " + (wi + 1), others2.map(function (i) { return "Day " + (i + 1); }),
      "The wind speeds recorded are " + S.days.map(function (d) { return d.W + " km/h"; }).join(", ") + ". The strongest is Day " + (wi + 1) + " at " + S.days[wi].W + " km/h.",
      { kind: kind, shape: kind, bi: wi });
  } else if (kind === "totalrain") {
    var tot = Math.round(S.days.reduce(function (a, d) { return a + d.R; }, 0) * 10) / 10;
    var cands = [tot + 2.5, tot + 5.1, tot * 1.5 + 1, tot + 0.7];
    if (tot >= 3.2) cands.push(tot - 3.2);
    var seenT = {}; seenT[tot.toFixed(1)] = 1; var disT = [];
    s6shuf(cands).forEach(function (v) { var s = v.toFixed(1); if (!seenT[s] && disT.length < 3) { seenT[s] = 1; disT.push(s + " mm"); } });
    q = mcq(head + "<br>What was the total precipitation over the five days?",
      tot.toFixed(1) + " mm", disT,
      "Add the Precip values: " + S.days.map(function (d) { return d.R.toFixed(1); }).join(" + ") + " = " + tot.toFixed(1) + " mm.",
      { kind: kind, shape: kind, tot: tot });
  } else {
    var chg = Math.round((S.days[4].P - S.days[0].P) * 10) / 10;
    var ans = Math.abs(chg) <= 0.5 ? "It stayed about the same" : ("It has " + (chg > 0 ? "risen" : "fallen") + " by about " + Math.abs(chg).toFixed(1) + " hPa");
    var fixed = ["It has risen by about " + Math.abs(chg).toFixed(1) + " hPa", "It has fallen by about " + Math.abs(chg).toFixed(1) + " hPa", "It stayed about the same"];
    q = mcq(head + "<br>How did the pressure change from Day 1 to Day 5?",
      ans, fixed.filter(function (o) { return o !== ans; }).concat(["It cannot be determined from the data"]).slice(0, 3),
      "Day 1 pressure is " + S.days[0].P.toFixed(1) + " hPa and Day 5 is " + S.days[4].P.toFixed(1) + " hPa, a change of " + (chg >= 0 ? "+" : "") + chg.toFixed(1) + " hPa over the period.",
      { kind: kind, shape: kind, chg: chg });
  }
  return q;
}, ["Use the recorded lines one at a time and keep the units attached to each column."]);

E("sci-u1-wxdata-predict", 1, ["SC10.6.5"], 2, "gen", function () {
  var S = s6WxSeries();
  var head = "A school weather station records five days of data:<br>" + S.lines.join("<br>");
  var correct, why;
  var pool = {
    front: "Colder air arriving with northwest winds and clearing skies, as the cold front has passed and high pressure builds in",
    high: "Continued fair, dry and settled weather, with light winds and slowly warming temperatures",
    low: "Continued unsettled weather with more rain and strong winds, as the low remains in control"
  };
  if (S.arc === "front") { correct = pool.front; why = "Read the story in the data: pressure falls through Day 2, Day 3 brings the strongest winds, a shift into southwest flow, and the period's rain, then temperatures drop sharply, winds swing northwest and pressure climbs. That is a cold front passing on Day 3, so Day 6 continues the post-frontal pattern: colder, clearing, northwest winds."; }
  else if (S.arc === "high") { correct = pool.high; why = "Pressure is high and rising through the whole record, winds are light, and no precipitation falls: a high-pressure system is in control and settling in further. The fair pattern continues."; }
  else { correct = pool.low; why = "Pressure stays low all five days, winds are strong throughout, and rain falls every day: an unsettled low-pressure pattern with no sign of a front passing or a high arriving, so more of the same is the supported forecast."; }
  var distractors = Object.keys(pool).filter(function (k) { return pool[k] !== correct; }).map(function (k) { return pool[k]; });
  distractors.push("A rapid warm-up with humidex conditions and thunderstorms, as tropical air floods in");
  return mcq(head + "<br>Which forecast for Day 6 is best supported by the data?",
    correct, distractors,
    why, { arc: S.arc });
}, ["Forecast from tendency: what has the pressure been doing, and what story do the wind shifts tell?"]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The five-day table is read for the one taught signature (rain day, wind shift, temperature drop, pressure rise); integrating the columns is the unit's data routine for SC10.6.5, run in its canonical form.
// LEVELBASIS: sci-u1-wxdata-front=read a data table for the taught frontal-passage signature (SC10.6.5)
E("sci-u1-wxdata-front", 1, ["SC10.6.5"], 2, "gen", function () {
  var S = null;
  for (var t = 0; t < 30 && !S; t++) { var cand = s6WxSeries(); if (cand.arc === "front") S = cand; }
  if (!S) S = s6WxSeries();
  var head = "A school weather station records five days of data:<br>" + S.lines.join("<br>");
  return mcq(head + "<br>On which day did a cold front most likely pass the station?",
    "Day 3", ["Day 1", "Day 2", "Day 5"],
    "Day 3 is the hinge of the record: it has the strongest winds of the five days, southwest flow, and the period's heavy rain, and it is followed by a sharp temperature drop (from " + S.days[2].T + " °C to " + S.days[3].T + " °C), a wind shift to the northwest, and rising pressure. Days 1 and 2 are the warm, falling-pressure approach; Day 5 is settled post-frontal weather.",
    { arc: S.arc });
}, ["The front's day is the hinge: strongest winds and rain, then temperature, wind direction and pressure all flip their behaviour."]);

E("sci-u1-pressure-tendency", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("A barometer has fallen steadily by 8 hPa over the last 12 hours. The most likely weather development is",
      "an approaching low or front: expect increasing cloud, strengthening winds and precipitation to follow",
      ["improving weather with clearing skies, as high pressure is building in and pushing the clouds away from the region", "no change in the weather at all, because pressure changes do not affect cloud, wind or precipitation in any way", "an earthquake warning for the region, because a falling barometer is the signal used for ground movement"],
      "Falling pressure means a low or front is approaching or deepening. The faster and further it falls, the worse the coming weather tends to be. Rising pressure is the improving signal.", {});
  },
  function () {
    return mcq("After two days of rain, a station's pressure has risen 10 hPa in 24 hours and the wind has shifted northwest. The best short forecast is",
      "clearing skies and cooler air, with the fair weather likely to last a day or more",
      ["heavier rain within the hour, as the departing low deepens again just off the coast nearby", "a warm front arriving by evening, with thickening cloud and steady rain following it", "fog thickening overnight because of the pressure rise, with calm, saturated air all night"],
      "Rising pressure plus a northwest shift is the post-frontal signature: the low has moved off and a high is building in behind it. Expect clearing and cooler, drier air.", {});
  },
  function () {
    return mcq("A pressure reading of 1013 hPa that has not changed in three days tells a forecaster",
      "less than the tendency does: the same value with a falling trend would mean approaching poor weather",
      ["that fair weather is guaranteed for the whole week ahead, no matter what systems are approaching the region", "that a storm is exactly 24 hours away from the station, arriving on a fixed schedule set by that pressure value", "that the barometer must be broken, because a working instrument would never hold one reading for three days"],
      "The value alone is just near-average pressure. Forecasters read the tendency, the direction and rate of change: falling means trouble approaching, rising means improvement, steady means the current pattern persists.", {});
  }
]), ["The trend is the forecast: falling, trouble coming; rising, improvement; steady, more of the same."]);

E("sci-u1-station-model", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("A station model plots a temperature of 17 °C and a dewpoint of 16 °C, with a completely filled (black) station circle. The best interpretation is",
      "the air is nearly saturated and overcast, so fog or precipitation is likely",
      ["the air is very dry, with a wide gap between temperature and dewpoint, under a clear sky", "a cold front has just passed through, leaving cooler and drier air moving in behind it", "the station is at the centre of a high pressure system, where sinking air keeps skies clear"],
      "When the dewpoint nearly equals the temperature, the air is at saturation: cloud and precipitation processes are active, matching the filled circle (overcast). A large gap between temperature and dewpoint would mean dry air.", {});
  },
  function () {
    return mcq("On a station model, where are temperature and dewpoint plotted relative to the station circle?",
      "Temperature at the upper left, dewpoint at the lower left",
      ["Temperature at the upper right, dewpoint at the lower right", "Temperature above the circle, dewpoint inside it", "Temperature at the lower left, dewpoint at the upper left"],
      "The layout is fixed: temperature upper left, dewpoint lower left, and the coded pressure at the upper right. Reading any station model starts from knowing which number sits where.", {});
  },
  function () {
    return mcq("A station's wind shaft points toward the southeast with barbs totalling 25 knots. This means",
      "the wind is blowing FROM the northwest at 25 knots",
      ["the wind is blowing TOWARD the northwest at 25 knots", "the wind is blowing from the southeast at 25 knots", "the pressure is 25 hPa above normal"],
      "The shaft is drawn on the side the wind comes from, and the station sits at its base: the wind travels down the shaft toward the circle. A shaft on the northwest side means a northwest wind, and the barbs give its speed in knots.", {});
  }
]), ["Temperature upper left, dewpoint lower left, pressure coded upper right, and the wind shaft points back to where the wind comes from."]);

E("sci-u1-humidity", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("On a clear, calm night, grass becomes wet with dew even though no rain fell. This happens because",
      "the grass cools to the dewpoint of the air touching it, so water vapour condenses on it",
      ["the grass produces water overnight and pushes it out through its leaves by morning", "water rises from the soil through the grass blades at night and collects on them", "the air's pressure falls below the dewpoint at night, forcing vapour onto the grass"],
      "Radiational cooling drops the grass to the dewpoint temperature; vapour in contact with it condenses into liquid droplets. Dew is condensation at the surface, not rain and not water from inside the plant.", {});
  },
  function () {
    return mcq("Two towns have the same temperature, 12 °C. Town A's dewpoint is 11 °C and Town B's is 3 °C. Which statement is correct?",
      "Town A's air is much closer to saturation, so fog or cloud forms far more easily there",
      ["Town B's air holds more water vapour than Town A's, because a lower dewpoint means more vapour", "Both towns have identical relative humidity, because humidity depends only on temperature", "Town A must be raining at the moment, because air that close to saturation always rains"],
      "The temperature-dewpoint spread measures closeness to saturation: 1 degree at Town A versus 9 degrees at Town B. Town A's air needs only slight cooling to condense; Town B's air is dry. Near saturation does not guarantee rain, but it makes condensation easy.", {});
  },
  function () {
    return mcq("Relative humidity rises through a clear evening even though no moisture is added to the air. This is because",
      "the air cools toward its (unchanging) dewpoint, and cooler air reaches saturation with less vapour",
      ["evaporation speeds up as the temperature falls in the evening, adding extra vapour to the air near the ground", "the dewpoint rises all evening to meet the temperature, though the moisture stays the same", "pressure changes alter the amount of vapour present, raising the total held in the air"],
      "Relative humidity compares the vapour present to the amount needed for saturation at that temperature. Cooling shrinks the denominator, so the percentage rises until it hits 100 percent at the dewpoint and dew or fog forms.", {});
  }
]), ["Watch the gap between temperature and dewpoint: small gap, saturated air; shrinking gap, condensation coming."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key restates the taught forecasting principle (read the approach signals, not persistence); the distractors fail on absolutes (always, automatically, in every case).
// LEVELBASIS: sci-u1-forecast-reason=recognize the taught approach-signals principle of forecasting (SC10.6.5, SC10.6.4)
E("sci-u1-forecast-reason", 1, ["SC10.6.5", "SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("A forecaster in St. John's sees: a low southwest of Nova Scotia tracking northeast, pressure at St. John's falling steadily, and winds backing to the southeast and strengthening. The best forecast for the Avalon over the next 24 hours is",
      "increasing cloud and wind with rain arriving, heaviest as the low passes, because the region is entering the low's warm sector and frontal zones",
      ["clearing and colder conditions over the Avalon, because an approaching low brings fair weather and falling temperatures to the region ahead of its centre as a rule", "fair weather throughout the next day, because steadily falling pressure means a high-pressure system is arriving and will bring sinking, clearing air with it", "snow flurries with light winds over the Avalon, because southeast winds are always cold in this region and can only bring brief, scattered flurries with them"],
      "All three clues agree: an approaching low on the usual southwest-to-northeast track, falling pressure, and strengthening southeast flow ahead of the system. That combination delivers the low's cloud shield and frontal rain to the Avalon.", {});
  },
  function () {
    return mcq("Two forecasts are issued for a town. Forecast 1 uses only the current sunny conditions and predicts sun tomorrow. Forecast 2 uses falling pressure, thickening high cloud and a low approaching from the southwest, and predicts rain tomorrow. Forecast 2 is stronger because it",
      "is based on the system's approach signals (pressure tendency, cloud sequence and the storm track), not just persistence of current weather",
      ["uses more instruments than Forecast 1, and a greater number of instruments always produces a stronger forecast overall", "was made later in the day than Forecast 1, and a forecast issued closer to the event it predicts is automatically the more reliable of the two in every case", "assumes the weather always changes every 24 hours, so a sunny day must be followed by rain because the day has turned"],
      "Good forecasts read the dynamics: pressure tendency and the warm-front cloud sequence are the atmosphere announcing an approaching system. Assuming today repeats itself fails exactly when a system is arriving, which is when the forecast matters most.", {});
  },
  function () {
    return mcq("A cold front passed a town at noon. At 3 p.m. the sky is clearing and the temperature has dropped 6 °C, but a second band of showers is showing on radar behind the front. The best interpretation is",
      "showers can continue for a time in the unstable cold air behind the front even as the overall trend is toward clearing and colder conditions",
      ["the front has reversed direction and is coming back, bringing its main band of showers across again before evening", "a warm front is now passing, bringing a wide shield of steady rain and a slow rise in temperature through the day", "the temperature drop was an instrument error, and the air behind the front is still the warm air mass from before noon"],
      "Post-frontal cold air moving over relatively warmer ground or water is unstable and often produces scattered showers behind the main band. The trend (falling temperature, rising pressure) still says clearing overall; the radar showers are the cold air mass's own weather, not the front returning.", {});
  }
]), ["Combine independent clues: pressure tendency, cloud sequence, system track, and what the air behind a front does."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Compute the two January-to-July ranges and apply the taught ocean-moderation fingerprint; the mirror option is settled by that one computation.
// LEVELBASIS: sci-u1-heatsink-data=compute two temperature ranges and apply the taught heat-sink signature (SC10.6.1)
E("sci-u1-heatsink-data", 1, ["SC10.6.1"], 2, "var", varset([
  function () {
    return mcq("Monthly average temperatures: Town X: January -9 °C, July 21 °C. Town Y: January -1 °C, July 16 °C. Both are at the same latitude. Which conclusion is best supported?",
      "Town Y is coastal and Town X is inland: the ocean narrows Town Y's yearly temperature range (milder winter, cooler summer)",
      ["Town X is coastal and Town Y is inland: the ocean narrows Town X's yearly range while the land lets Town Y swing widely", "Town Y must be much farther south than Town X, close enough to the equator to explain its mild winter and cool summer", "The data must be wrong, because towns at one latitude have identical climates and any difference is a measuring error"],
      "Compute the ranges: Town X swings 30 degrees between January and July; Town Y swings only 17. A narrow range with milder winters and cooler summers is the fingerprint of ocean moderation, the heat sink effect in data form.", {});
  },
  function () {
    return mcq("A lake town and an inland town 80 km apart record these July overnight lows on the same clear night: lake town 17 °C, inland town 10 °C. Three nights later, under cloudy and windy conditions, the lows are 15 °C and 14 °C. The best explanation for the difference between the two nights is that",
      "on the clear calm night the inland town radiated its heat away quickly while the lake kept the shore town warm; clouds and wind on the later night reduced the contrast for both",
      ["the lake stopped storing any heat on the later night, because a lake can only hold heat for one night at a time and must release all of it before it can moderate the next night", "the inland town's altitude changed between the two nights, lifting it into colder air on the later night and removing the elevation advantage it had held over the lake town earlier", "clouds always make coastal towns colder than inland towns on summer nights, because the cloud layer reflects the lake's stored heat back down and chills the shoreline air before morning"],
      "The lake's moderation is strongest when the land can cool freely (clear and calm). Cloud cover acts like a blanket over both towns and wind mixes the air, so the land water contrast shrinks. Same heat sink, different conditions for expressing it.", {});
  }
]), ["Compute the temperature range and ask which place the ocean is smoothing out."]);

/* ---------- Constructed response (marks in the CRMARKS manifest) ---------- */

E("sci-u1-cr-climate", 1, ["SC10.6.1", "SC10.6.3"], 2, "var", varset([
  function () {
    return textq("Two towns are at almost the same latitude. Portside, on the coast, has a January average of -3 °C and a July average of 17 °C. Inland Flats, 250 km from the ocean, has a January average of -16 °C and a July average of 24 °C. Explain why Portside has the milder winter AND the cooler summer. In your answer, refer to the heat stored and released by the ocean and to the different specific heat capacities of land and water.",
      ["The ocean stores heat in summer and releases it slowly, warming Portside in winter; land heats and cools quickly so Inland Flats is colder in winter and hotter in summer"],
      "<b>Model answer:</b> Water has a much higher specific heat capacity than land, so the ocean absorbs a great deal of heat through the summer with only a slow temperature rise, and it gives that heat back slowly through the fall and winter. Portside's air is in contact with this heat store: in January the ocean is still releasing stored heat, keeping Portside at -3 °C, while Inland Flats, surrounded by land that has long since lost its summer heat, falls to -16 °C. In July the pattern reverses: the land around Inland Flats heats quickly to give 24 °C, while the ocean beside Portside is still cool from winter and absorbs heat, holding Portside to 17 °C. One mechanism, the ocean acting as a heat sink, explains both halves of the pattern.<br><br><b>Marking points:</b> 1 mark for the ocean storing summer heat and releasing it slowly. 1 mark for applying the release to Portside's milder winter. 1 mark for land's low specific heat capacity making Inland Flats heat and cool quickly (both its cold winter and hot summer). 1 mark for applying the ocean's slow warming to Portside's cooler summer.", {});
  },
  function () {
    return textq("A coastal town and an inland town sit at the same latitude, and both are under the same high-pressure system on a clear January night. By morning the inland town is 11 °C colder than the coastal town. Explain the difference, referring to how land and water gain and lose heat.",
      ["Land loses heat quickly overnight while the ocean releases stored heat slowly, keeping the coastal town warmer"],
      "<b>Model answer:</b> On a clear night both surfaces radiate heat to space. Land has a low specific heat capacity and stores little heat, so its surface and the air above it cool rapidly through the night. The ocean has stored a large amount of heat because of water's high specific heat capacity, and it conducts and mixes that heat up to the surface as the top layer cools, releasing heat to the coastal air all night. The coastal town is therefore moderated by the ocean's heat store and ends the night much warmer than the inland town, whose air has no such supply.<br><br><b>Marking points:</b> 1 mark for both surfaces losing heat by radiation overnight. 1 mark for land cooling faster because of its lower specific heat capacity and small heat store. 1 mark for the ocean releasing stored heat through the night (mixing/conduction within the water acceptable). 1 mark for tying that release to the coastal town's smaller temperature drop.", {});
  },
  function () {
    return textq("(a) Define evaporation. (1)\n(b) Define condensation. (1)\n(c) A puddle on the schoolyard shrinks on a sunny, windy afternoon even though no one touches it, and dew appears on the grass that night. Explain BOTH observations using your definitions, and state the role each process plays in the water cycle. (2)",
      ["Evaporation is liquid water changing to vapour at the surface; condensation is vapour changing back to liquid. The puddle evaporates (faster with sun and wind); overnight the grass cools the air to its dew point and vapour condenses as dew"],
      "<b>Model answer:</b> (a) Evaporation: the change of liquid water into water vapour at the surface of the liquid, as the fastest-moving molecules escape; it is the atmosphere's intake step for water. (b) Condensation: the change of water vapour back into liquid water when air cools to its dew point, forming droplets on surfaces or on particles in the air (clouds). It is the return step that makes precipitation possible. (c) The puddle shrinks because evaporation carries its water into the air; sunshine warms the water (more fast molecules) and wind sweeps the vapour away so more can follow, speeding the loss. At night the grass radiates heat and cools the air touching it to the dew point, so vapour condenses onto the cold blades as dew. In the water cycle, evaporation moves water from surfaces into the atmosphere, and condensation gathers it back into liquid form, in clouds and as dew.<br><br><b>Marking points:</b> 1 mark for the evaporation definition (liquid to vapour at the surface). 1 mark for the condensation definition (vapour to liquid at the dew point). 1 mark for explaining the puddle with evaporation, including the sun or wind effect. 1 mark for explaining the dew with cooling to the dew point, with the water-cycle roles of both processes stated.", {});
  }
]));

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written form of the textbook passage signatures: the record given is the canonical cold-front (or warm-front) day, and the explanation restates the taught frontal model; no unfamiliar surface has to be diagnosed.
// LEVELBASIS: sci-u1-cr-frontpass=identify a front from its canonical passage record and restate the taught model (SC10.6.4, SC10.6.5)
E("sci-u1-cr-frontpass", 1, ["SC10.6.4", "SC10.6.5"], 2, "var", varset([
  function () {
    return textq("A weather station in Gander records the following over one day. Morning: temperature 15 °C, dewpoint 14 °C, pressure falling steadily, wind from the south at 20 km/h, overcast. Midday: a band of heavy showers with gusts to 60 km/h lasting about an hour. Afternoon: temperature 7 °C, dewpoint 4 °C, pressure rising, wind from the northwest at 30 km/h, skies clearing. (a) What weather feature passed Gander at midday? (b) Give three pieces of recorded evidence that support your answer, and state what each one shows.",
      ["A cold front passed; evidence: the narrow heavy shower band, the sharp temperature drop with dewpoint drop, and the wind shift to the northwest with pressure changing from falling to rising"],
      "<b>Model answer:</b> (a) A cold front passed at midday. (b) Evidence: (1) The precipitation came as a brief, intense band of showers with strong gusts, the signature of a steep cold-frontal boundary lifting warm air abruptly (a warm front gives long, steady rain over hours). (2) Temperature fell sharply (15 °C to 7 °C) and the dewpoint fell further (14 °C to 4 °C), showing colder, drier air replacing warm, moist air. (3) The wind shifted from southerly (the warm sector) to northwesterly (the cold air behind the front), and the pressure tendency reversed from falling to rising as the low moved away and high pressure built in. Any three of these, each tied to what it shows, earn the marks.<br><br><b>Marking points:</b> 1 mark for identifying the cold front. 1 mark for the precipitation pattern evidence (brief intense band versus warm-front steady rain). 1 mark for one of: the temperature/dewpoint drop, the wind shift to the northwest, or the pressure tendency reversal, with its meaning stated.", {});
  },
  function () {
    return textq("A station in Labrador City records high, thin cloud thickening through a morning, followed by light snow beginning at noon and continuing steadily for nine hours. The temperature rises slowly from -9 °C to -4 °C during the snow, winds are from the east, and pressure falls slowly throughout. (a) What weather feature is passing? (b) Explain the order of the cloud and precipitation changes, and why the temperature rises during the event.",
      ["A warm front; the warm air slides up over the cold air producing a thickening cloud shield and steady precipitation ahead of the surface front, and the station enters the warmer air as the front passes"],
      "<b>Model answer:</b> (a) A warm front is passing. (b) A warm front's boundary slopes very gently, so the advancing warm air slides up over the cold air mass for hundreds of kilometres ahead of the surface position. High in that slope the first sign is thin cirrus cloud, which thickens and lowers as the slope's thicker part arrives, until steady precipitation begins well ahead of the surface front and continues for many hours. The temperature rises slowly during the event because the cold air at the surface is gradually being displaced by the warm air mass behind (above) the front; once the surface front passes, the station sits in the warm sector with the higher temperature established.<br><br><b>Marking points:</b> 1 mark for identifying the warm front. 1 mark for the gentle slope producing the thickening cloud sequence and wide, steady precipitation ahead of the surface front. 1 mark for the temperature rise explained by the warm air mass replacing the cold air at the station.", {});
  }
]));

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The varset splits between a psychrometer chart routine (depression, chart read, humidity on cooling) and a forecast written from the taught trend reading (rising pressure, fair); both are the unit's routines in canonical form.
// LEVELBASIS: sci-u1-cr-forecast=chart routine and taught trend forecast from station data (SC10.6.5)
E("sci-u1-cr-forecast", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return textq("A station in Corner Brook records four days of data. Day 1: Temp 13 °C, Pressure 1018.2 hPa, Wind 12 km/h SE, Precip 0.0 mm. Day 2: Temp 15 °C, Pressure 1012.6 hPa, Wind 20 km/h S, Precip 0.0 mm. Day 3: Temp 16 °C, Pressure 1005.9 hPa, Wind 30 km/h S, Precip 3.4 mm. Day 4: Temp 14 °C, Pressure 1001.8 hPa, Wind 38 km/h SW, Precip 9.6 mm. Write a forecast for Day 5 and Day 6, and support it with at least three observations from the data.",
      ["A cold front is approaching and should pass on Day 5 with heavy showers and a wind shift to the northwest, followed by colder, clearing weather on Day 6"],
      "<b>Model answer:</b> Forecast: Day 5 brings the cold front through: a band of heavy showers or thunderstorms, gusty winds shifting to the northwest, and temperatures falling during the day. Day 6 is colder and drier with clearing skies and rising pressure as high pressure builds in behind the front. Supporting observations (any three, developed): (1) Pressure has fallen every day and the fall is accelerating (1018.2 to 1001.8 hPa, down 16.4 hPa), showing a low approaching and deepening. (2) Winds have strengthened steadily and backed into the south and southwest, the warm-sector flow ahead of a cold front. (3) Temperatures rose into Day 3 (warm sector air established) and precipitation has begun and intensified, the front's outer bands arriving. (4) The pattern matches an approaching mid-latitude low on the usual southwest-to-northeast track, whose cold front is the next feature due.<br><br><b>Marking points:</b> 1 mark for a Day 5 forecast of frontal passage (heavy showers, wind shift to the northwest, temperatures falling). 1 mark for a Day 6 forecast of colder, clearing weather with rising pressure. 1 mark for at least three data observations correctly tied to the forecast (pressure tendency, wind strengthening and direction, temperature pattern, precipitation trend).", {});
  },
  function () {
    return textq("A station in St. Anthony records four days of data. Day 1: Temp 4 °C, Pressure 1008.4 hPa, Wind 34 km/h E, Precip 6.2 mm. Day 2: Temp 5 °C, Pressure 1014.9 hPa, Wind 26 km/h NE, Precip 1.8 mm. Day 3: Temp 6 °C, Pressure 1021.3 hPa, Wind 14 km/h N, Precip 0.0 mm. Day 4: Temp 8 °C, Pressure 1027.5 hPa, Wind 8 km/h NE, Precip 0.0 mm. Write a forecast for Day 5 and Day 6, and support it with at least three observations from the data.",
      ["Fair, settled weather continuing: a high-pressure system is building in, so expect dry conditions, light winds and slowly warming temperatures"],
      "<b>Model answer:</b> Forecast: Day 5 and Day 6 stay fair and dry, with light winds and temperatures continuing to edge upward, as the high-pressure system settles over the region. Supporting observations (any three, developed): (1) Pressure has risen strongly and steadily, from 1008.4 to 1027.5 hPa (up 19.1 hPa), the signature of a high building in behind a departing low. (2) Precipitation has ended: 6.2 mm, then 1.8 mm, then none for two days, as sinking air suppresses cloud. (3) Winds have eased from 34 km/h to 8 km/h and settled into the northeast, matching the weak pressure gradient of a high. (4) Temperatures are rising slowly in the settled air. No front is approaching: nothing in the record shows falling pressure or strengthening southerly flow.<br><br><b>Marking points:</b> 1 mark for forecasting continued fair, dry, settled weather for both days. 1 mark for naming the building high-pressure system as the cause. 1 mark for at least three data observations correctly tied to the forecast (pressure rise, precipitation ending, winds easing).", {});
  },
  function () {
    /* The excerpt and the key are read from S6_RH_GRID in the
       helpers, the same grid the psychro entries draw and key from,
       so the bank carries one source of truth for this chart.
       Reconciled onto the assessed chart's values on December 15,
       2026 (Jason's ruling): an earlier hard-coded excerpt printed a
       different published variant (66 at 20 °C, depression 4, and a
       24 °C row of 91, 84, 76, 68, 61). */
    var ex20 = [1, 2, 3, 4, 5].map(function (d) { return s6RH(20, d); }).join(", ");
    var ex24 = [1, 2, 3, 4, 5].map(function (d) { return s6RH(24, d); }).join(", ");
    var keyRH = s6RH(24, 4);
    return textq("Using a relative humidity chart (3 marks)\nPart of a standard relative humidity chart: at an air temperature of 20 °C, wet-bulb depressions of 1, 2, 3, 4, 5 °C give relative humidities of " + ex20 + " percent. At 24 °C, the same depressions give " + ex24 + " percent.\nA psychrometer at a station reads a dry-bulb temperature of 24 °C and a wet-bulb temperature of 20 °C.\n(a) Calculate the wet-bulb depression. (1)\n(b) Use the chart to find the relative humidity. (1)\n(c) Overnight the air cools toward 15 °C without gaining or losing moisture. State what happens to the relative humidity, and what forms if the air reaches its dew point. (1)",
      ["(a) 4 °C. (b) " + keyRH + " percent. (c) The relative humidity rises as the air cools, and dew (or fog) forms at the dew point"],
      "<b>Model answer:</b> (a) Depression = dry bulb - wet bulb = 24 - 20 = 4 °C. (b) At 24 °C with a depression of 4 °C, the chart gives a relative humidity of " + keyRH + " percent: the air holds about two thirds of the vapour it could hold at that temperature. (c) Cooling the air lowers its capacity to hold vapour while the actual vapour stays the same, so the relative humidity climbs toward 100 percent. At the dew point the air is saturated and the excess vapour condenses: dew on surfaces, or fog if the whole air layer cools.<br><br><b>Marking points:</b> 1 mark for the depression of 4 °C. 1 mark for reading " + keyRH + " percent from the correct row and column. 1 mark for the humidity rising on cooling (capacity falls, vapour unchanged) with dew or fog forming at the dew point.", {});
  }
]));

/* ---------- Psychrometric chart completion (figure parity build,
   December 15, 2026) ----------
   The assessed library hands students the full printed relative
   humidity chart beside readings to work through; the third arm of
   sci-u1-cr-forecast above prints only a five-value text excerpt of
   that chart. These two entries deal the full chart as a figure,
   drawn from S6_RH_GRID in the helpers, so the figure and every key
   are read from the same grid and cannot disagree. */
function s6PsychroStation() {
  var Td, dep;
  do { Td = s6ri(10, 25); dep = s6ri(1, 10); } while (s6RH(Td, dep) === null);
  return { Td: Td, Tw: Td - dep, dep: dep, rh: s6RH(Td, dep) };
}

// LEVELBASIS: sci-u1-psychro-chart=two-step chart routine: compute the depression, then read the chart (SC10.6.5)
E("sci-u1-psychro-chart", 1, ["SC10.6.5"], 2, "gen", function () {
  var A = s6PsychroStation(), B = s6PsychroStation();
  while (B.Td === A.Td && B.dep === A.dep) B = s6PsychroStation();
  var q = textq("Two weather stations take psychrometer readings on the same afternoon.\nStation A: dry-bulb temperature " + A.Td + " °C, wet-bulb temperature " + A.Tw + " °C.\nStation B: dry-bulb temperature " + B.Td + " °C, wet-bulb temperature " + B.Tw + " °C.\n(a) Calculate the wet-bulb depression at each station. (1)\n(b) Use the relative humidity chart shown to find the relative humidity at each station. (2)",
    ["Station A: depression " + A.dep + " °C, relative humidity " + A.rh + " percent. Station B: depression " + B.dep + " °C, relative humidity " + B.rh + " percent."],
    "<b>Model answer:</b> (a) Wet-bulb depression = dry bulb - wet bulb. Station A: " + A.Td + " - " + A.Tw + " = " + A.dep + " °C. Station B: " + B.Td + " - " + B.Tw + " = " + B.dep + " °C. (b) Find the dry-bulb row on the chart and move across to the depression column. Station A: row " + A.Td + " °C, column " + A.dep + " °C gives a relative humidity of " + A.rh + " percent. Station B: row " + B.Td + " °C, column " + B.dep + " °C gives " + B.rh + " percent.<br><br><b>Marking points:</b> 1 mark for both depressions calculated correctly (dry bulb minus wet bulb at each station). 1 mark for each relative humidity read from the correct row and column (2 marks). Using the wet-bulb temperature itself as the depression, or reading the row above or below the dry-bulb row, earns no mark for that station.",
    { TdA: A.Td, depA: A.dep, rhA: A.rh, TdB: B.Td, depB: B.dep, rhB: B.rh });
  q.figure = s6RHChartSVG();
  return q;
}, ["First subtract: depression = dry bulb - wet bulb. Then find the dry-bulb row and read across to that depression column."]);

// LEVELBASIS: sci-u1-psychro-read=two-step chart routine in selected response: compute the depression, then read the chart (SC10.6.5)
E("sci-u1-psychro-read", 1, ["SC10.6.5"], 2, "gen", function () {
  var S = s6PsychroStation();
  var key = S.rh + " percent";
  var cands = [];
  /* Distractor rules, in order: row slip (the dry-bulb row one up or
     one down at the same depression), column slip (the depression
     off by one in the same row), wet bulb as depression (the
     wet-bulb reading itself used as the column). */
  if (s6RH(S.Td - 1, S.dep) !== null) cands.push(s6RH(S.Td - 1, S.dep));
  if (s6RH(S.Td + 1, S.dep) !== null) cands.push(s6RH(S.Td + 1, S.dep));
  if (s6RH(S.Td, S.dep - 1) !== null) cands.push(s6RH(S.Td, S.dep - 1));
  if (s6RH(S.Td, S.dep + 1) !== null) cands.push(s6RH(S.Td, S.dep + 1));
  if (S.Tw >= 1 && S.Tw <= 10 && s6RH(S.Td, S.Tw) !== null) cands.push(s6RH(S.Td, S.Tw));
  var ds = s6dis(key, cands.map(function (v) { return v + " percent"; }), 3);
  var fill = [s6RH(S.Td, S.dep + 2), s6RH(S.Td, S.dep - 2), s6RH(S.Td + 2, S.dep), s6RH(S.Td - 2, S.dep), s6RH(S.Td + 1, S.dep + 1), s6RH(S.Td - 1, S.dep - 1)];
  for (var i = 0; i < fill.length && ds.length < 3; i++) {
    if (fill[i] === null || fill[i] === undefined) continue;
    var t = fill[i] + " percent";
    if (t !== key && ds.indexOf(t) < 0) ds.push(t);
  }
  var bump = 4;
  while (ds.length < 3) { var w = (S.rh + bump) + " percent"; if (w !== key && ds.indexOf(w) < 0) ds.push(w); bump += 3; }
  var q = mcq("A psychrometer at a weather station reads a dry-bulb temperature of " + S.Td + " °C and a wet-bulb temperature of " + S.Tw + " °C. Using the relative humidity chart shown, the relative humidity at the station is",
    key, ds,
    "Depression = dry bulb - wet bulb = " + S.Td + " - " + S.Tw + " = " + S.dep + " °C. On the chart, the row for a dry-bulb temperature of " + S.Td + " °C and the column for a depression of " + S.dep + " °C meet at " + S.rh + " percent.",
    { Td: S.Td, Tw: S.Tw, dep: S.dep, rh: S.rh });
  q.figure = s6RHChartSVG();
  return q;
}, ["First subtract: depression = dry bulb - wet bulb. Then find the dry-bulb row and read across to that depression column."]);

/* ---------- Inventory top-ups (library slot coverage: spheres, jet stream, clouds, precipitation, mountain winds, weather lore) ---------- */

E("sci-u1-spheres", 1, ["SC10.6.1"], 1, "var", varset([
  function () {
    return mcq("Weather happens in the troposphere, the lowest layer of the atmosphere. The four Earth systems that interact to produce weather are",
      "the atmosphere, hydrosphere, lithosphere (geosphere) and biosphere",
      ["the crust, mantle, outer core and inner core", "the troposphere, stratosphere, mesosphere and thermosphere (the layers of the air alone)", "the oceans, rivers, lakes and glaciers"],
      "The systems (spheres) are the air, the water, the land and the living things. Weather is what happens where they meet: the ocean stores heat, the land reflects sunlight, and the air carries both.", {});
  },
  function () {
    return mcq("Almost all weather occurs in the troposphere because that layer",
      "holds nearly all the atmosphere's water vapour and is heated from below by the Earth's surface, so air there rises, sinks and churns",
      ["is the hottest layer of the atmosphere, so its air is always expanding and rising through the cooler layers above", "is where the ozone layer absorbs ultraviolet light, and that energy drives the rising and sinking that makes storms", "contains no gravity to hold clouds down, so droplets drift freely and gather into cloud wherever air moves upward"],
      "The troposphere is heated from the ground up, which makes it unstable and mixing, and it contains the water vapour that becomes clouds and precipitation. Weather needs both ingredients, and only this layer has them.", {});
  }
]), ["Weather is the four spheres interacting, and it lives in the lowest layer of the air."]);

E("sci-u1-jetstream", 1, ["SC10.6.3"], 1, "var", varset([
  function () {
    return mcq("The jet stream is best described as",
      "a narrow band of very strong winds high in the troposphere that flows generally from west to east",
      ["a fast ocean current along the Labrador coast that carries cold water southward past the island all year", "a river of warm air at ground level that flows across the province in winter and melts the snow it passes over", "the boundary line drawn between two air masses on a weather map, marking where cold and warm air meet below"],
      "Jet streams are high-altitude wind rivers (around 10 km up) marking the boundary between cold polar air and warmer air to the south. Airliners ride them eastbound and avoid them westbound.", {});
  },
  function () {
    return mcq("Newfoundland and Labrador's weather is strongly affected by the jet stream because it",
      "steers surface low pressure systems (storms) across the province and separates the cold air to its north from warmer air to its south",
      ["blocks all storms from reaching the Atlantic provinces, turning them southward over the ocean long before any system can make landfall in this region", "warms the ocean surface directly beneath it as it flows, heating the water under its track and changing Atlantic currents", "creates the tides in the Bay of Fundy, because its winds push the ocean water in and out of the bay on a twice-daily cycle"],
      "Storms travel along the jet stream like cars on a highway, and the province sits near its usual track: that is why systems so often sweep up the Atlantic coast toward the island and Labrador.", {});
  },
  function () {
    return mcq("In winter the jet stream over eastern Canada usually shifts",
      "southward, letting Arctic air spill down over the province more often and strengthening the storms along the boundary",
      ["northward over the pole, ending winter storms and leaving mild, settled air in place all season", "down to ground level, where it becomes a surface wind blowing across the province through the long winter", "into a north-to-south flow that stops all weather systems crossing the province until the flow returns in spring"],
      "The polar jet follows the temperature contrast. In winter the cold air mass expands south, the jet moves with it, and the island and Labrador sit more often on the cold, stormy side of the boundary.", {});
  }
]), ["The jet stream is the storm highway: high, fast, west to east, and it moves with the seasons."]);

E("sci-u1-clouds", 1, ["SC10.6.4"], 1, "var", varset([
  function () {
    return mcq("Clouds form when moist air rises and cools because",
      "cooling lowers the air's capacity to hold water vapour, so the vapour condenses onto tiny particles as droplets or ice crystals",
      ["rising air gets heavier as it climbs and squeezes the water out of itself until droplets appear in the column", "the Sun's rays freeze the vapour at high altitude, turning it into ice crystals that gather into clouds", "wind blows the water vapour together into visible clumps, pushing vapour from a wide area into narrow puffs"],
      "Condensation is the trigger: a parcel of air cooled to its dew point cannot hold all its vapour, and the excess condenses on dust and salt particles. Clouds are the visible result, droplet by droplet.", {});
  },
  function () {
    return mcq("Towering cumulonimbus clouds are the type associated with",
      "thunderstorms: heavy showers, lightning and gusty winds",
      ["days of gentle, steady drizzle falling over a wide area", "fog at ground level that forms on clear, calm nights", "clear, calm winter nights with frost forming on the ground"],
      "Cumulus family clouds grow upward where air rises strongly; the biggest, cumulonimbus, reach the top of the troposphere and carry the updrafts that build lightning and downpours. Flat layered stratus brings the steady drizzle instead.", {});
  },
  function () {
    return mcq("Thin, wispy cirrus clouds high in the sky are made of",
      "ice crystals: at that altitude the air is far below freezing",
      ["liquid water droplets only, the same as a low rain cloud", "smoke from surface fires carried up to that height by winds", "frozen carbon dioxide crystals formed high in the cold air"],
      "Cirrus live at the top of the troposphere where temperatures are well below 0 C, so their moisture exists as ice crystals. Lower, warmer clouds are mostly liquid droplets.", {});
  }
]), ["Clouds are condensation made visible; their shape tells you how the air is moving."]);

E("sci-u1-precipitation", 1, ["SC10.6.4"], 2, "var", varset([
  function () {
    return mcq("Freezing rain forms when",
      "rain falls through a shallow layer of below-freezing air near the ground and freezes on contact with cold surfaces",
      ["snowflakes partially melt and refreeze into pellets in mid-air, then bounce off cold surfaces at the ground", "the whole air column is below freezing from cloud to ground, so precipitation falls as ice the entire way down", "rain evaporates in the cloud and re-condenses as ice before it leaves the cloud, falling as a glaze on surfaces"],
      "The layer cake decides the precipitation type: freezing rain melts fully in a warm layer aloft, then lands on sub-freezing surfaces and glazes them. Pellets that refreeze in mid-air are ice pellets (sleet), a different structure.", {});
  },
  function () {
    return mcq("A winter storm drops snow on the island's west coast but rain on the Avalon Peninsula at the same time. The most likely reason is",
      "the Avalon is surrounded by ocean water that moderates its air temperature to just above freezing, while the west coast air is colder",
      ["the west coast is much closer to the North Pole, so its air stays colder while the Avalon stays farther south", "rain cannot fall west of the Long Range Mountains in winter, because high ground blocks rain from the west coast", "the Avalon receives far more sunlight in January, warming its air by several degrees during winter storms in the region"],
      "The two coasts sit in the same storm but different air: the ocean keeps coastal Avalon air marginal (near 0 C), tipping the precipitation to rain, while colder air inland and west keeps it snow. Small temperature differences near zero flip the type.", {});
  },
  function () {
    return mcq("Hail forms inside strong thunderstorm clouds because",
      "powerful updrafts carry water droplets up into freezing air repeatedly, adding layers of ice until the stones are too heavy to hold up",
      ["rain falls so fast that it freezes from the speed of its fall, turning to ice before reaching the ground below the cloud", "lightning freezes the raindrops it strikes, turning each drop it touches into a stone of ice that falls within minutes", "hailstones fall ready-made from the stratosphere, dropping through the cloud without growing on the way down"],
      "Hail is a cycling product: updraft, freeze, fall partly, rise again, grow another layer. Only the violent updrafts of cumulonimbus can keep stones aloft long enough to grow, which is why hail is a warm-season thunderstorm hazard.", {});
  }
]), ["Precipitation type is a temperature-profile question: read the column from cloud to ground."]);

E("sci-u1-mountain-winds", 1, ["SC10.6.3"], 2, "var", varset([
  function () {
    return mcq("Moist air from the Gulf of St. Lawrence is forced up over the Long Range Mountains. As the air rises on the windward side it",
      "cools, its vapour condenses, and clouds and precipitation form on the slopes facing the wind",
      ["warms up and dries out, so any clouds already in the air break apart and the slopes stay clear", "stops moving entirely, pooling against the mountainside so that no clouds can form there at all", "gains water vapour from the rocks it passes over, growing warmer and heavier as it climbs"],
      "Lifting is cooling: forced ascent chills the air to its dew point, wringing out moisture as orographic precipitation. The same mechanism gives the west coast of the island its heavy rain and snow while sheltered valleys stay drier.", {});
  },
  function () {
    return mcq("After crossing a mountain range, the descending air on the leeward side typically arrives",
      "warmer and drier than it started (a foehn or chinook type wind), because it lost moisture on the way up and compresses as it sinks",
      ["colder and wetter than it started, because it picks up fresh moisture from the snowfields along the ridge as it crosses over", "at exactly the same temperature and humidity it had when it reached the shore, because moving air keeps its properties unchanged", "carrying the clouds it made on the windward side along with it, so the valleys just beyond the range receive the same heavy rain"],
      "The mountain takes its toll in moisture on the way up; the dried air then warms by compression on the way down, arriving as a warm, dry wind. Alberta's chinooks are the famous Canadian example of the same physics.", {});
  }
]), ["Mountains are weather machines: lift, cool, condense on the way up; sink, warm, dry on the way down."]);

E("sci-u1-weather-lore", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("The old saying 'red sky at night, sailor's delight; red sky in the morning, sailor's warning' has a scientific basis in mid-latitudes because",
      "weather systems here travel west to east: a red sunset means dry air and clear skies to the west (coming our way), while a red sunrise means the clear air has passed and wet weather approaches",
      ["the colour red in the sky repels rain clouds as they approach, pushing wet systems away from any place where a red sunset is seen and drawing them toward places that see a red sunrise instead", "sailors only ever sailed in the evening, so a morning sky was never part of the saying and the warning half of it was added much later by farmers who worked the fields at dawn in all weathers", "the Sun sets in the east in mid-latitudes, so a red sunset is a view of the eastern sky where tomorrow's weather is coming from, while a red sunrise shows weather that has already gone by in the west"],
      "The lore encodes the prevailing flow: we mostly receive tomorrow's weather from the west. Dusty, dry western air at sunset promises a fine tomorrow; the same sky at dawn means the dry air is already east of us and the next system follows.", {});
  },
  function () {
    return mcq("Weather lore such as 'when the wind is from the east, it is neither good for man nor beast' (an east wind in Newfoundland often brings cold, damp weather off the Atlantic) is best judged scientifically as",
      "a local observation pattern with a real mechanism behind it, useful as a clue but no substitute for measured data and a forecast",
      ["always true in every season and more reliable than instruments, so forecasters trust it ahead of barometers", "pure superstition with no connection to real weather at all in this region, invented after storms happened", "a rule that works the same way everywhere on Earth, because an east wind brings the same weather to every coast"],
      "Good lore is compressed local experience: an easterly flow here really does cross cold ocean water first. It fails as a universal rule and cannot beat barometers and models, which is exactly how forecasters treat it: a hint, not a verdict.", {});
  }
]), ["Lore is local experience in rhyme: respect the mechanism, verify with the instruments."]);

/* ---------- STSE tranche (Nov 19, 2026): SC10.5.1, 5.3, 5.4, 5.5, 5.6 ----------
   Registered so the unit's blueprint tests (Weather Dynamics Tests 1
   and 2 of the test-shaped practice map) carry their full indicator
   coverage. Content follows the guide's Focus for Learning for each
   outcome: extreme weather for 5.1, instruments, radar, satellites
   and models for 5.3, the named Canadian contributions for 5.4,
   climate change evidence for 5.5, and the discipline pairings for
   5.6. The remaining STSE codes stay a later tranche. */

/* ---------- SC10.5.1 How science explains natural phenomena ---------- */

E("sci-u1-stse-explanation", 1, ["SC10.5.1"], 1, "var", varset([
  function () {
    return mcq("A scientific explanation of a natural phenomenon, such as a hurricane, is best described as",
      "an account of how and why it happens, built from observations and evidence and open to testing",
      ["a description of what it looks like, written down the first time anyone observes it happen", "a rule that forecasters follow when they name storms and issue warnings to the public", "a story passed down in a community that tells people how to act when the phenomenon comes"],
      "An explanation does more than describe: it gives the mechanism, the how and the why, and it rests on observations that others can check. A description, a warning rule, or a traditional story may all be useful, but none of them explains. <b>an account of how and why it happens, built from observations and evidence and open to testing</b>.", {});
  },
  function () {
    return mcq("When meteorologists explain a thunderstorm, the explanation is expected to",
      "account for the observations, such as rising moist air cooling and condensing into cloud",
      ["describe the storm using the oldest weather lore available for the region where it forms", "predict the exact minute the storm will begin, the streets it will flood, and when it ends", "list the damage the storm is likely to cause to farms, roads, and buildings in its path"],
      "A scientific explanation accounts for what is observed: the rising air, the cooling, the condensation. It does not promise impossible precision about minutes and streets, and damage lists and lore are records, not explanations. <b>account for the observations, such as rising moist air cooling and condensing into cloud</b>.", {});
  },
  function () {
    return mcq("Science attempts to explain natural phenomena by",
      "gathering evidence about them and building explanations that the evidence supports",
      ["assigning each phenomenon a name and a category so that it can be filed and reported", "recording them carefully and leaving the reasons behind them to individual opinion", "waiting until every scientist agrees before saying anything about how they happen"],
      "Naming and recording are part of science, but the explaining is done by evidence-based accounts of the process behind the phenomenon, offered as soon as the evidence supports them and revised when it does not. <b>gathering evidence about them and building explanations that the evidence supports</b>.", {});
  }
]), ["An explanation has to say how and why, and it has to rest on evidence."]);

E("sci-u1-stse-models", 1, ["SC10.5.1"], 1, "var", varset([
  function () {
    return mcq("A computer model that simulates a hurricane's track is a scientific tool because it",
      "puts an explanation of how hurricanes move into a form whose predictions can be checked",
      ["guarantees the storm will follow the exact path shown on the screen at every moment", "replaces the need to observe real storms with instruments, aircraft, and satellites", "shows the public colourful pictures of the storm so that warnings are taken seriously"],
      "A model is an explanation made runnable: it takes the current understanding of how storms move and produces a track that real observations can then confirm or correct. It guarantees nothing, and it feeds on observations rather than replacing them. <b>puts an explanation of how hurricanes move into a form whose predictions can be checked</b>.", {});
  },
  function () {
    return mcq("In science, a model of a natural phenomenon is",
      "a simplified representation built to explain observations and make testable predictions",
      ["an exact copy of the phenomenon, matching it in every detail at full size and speed", "a drawing made for textbooks, meant to be looked at rather than used to test ideas", "the final accepted account of the phenomenon, which later evidence cannot change"],
      "Models simplify on purpose: they keep the parts of a process that matter for the explanation and leave the rest out, so their predictions can be tested against the real phenomenon. <b>a simplified representation built to explain observations and make testable predictions</b>.", {});
  },
  function () {
    return mcq("A class builds a model in which warm, moist air rises, cools, and forms cloud to explain thunderstorms. The model is useful scientifically because it",
      "connects the steps of the process so the class can predict what happens when one step changes",
      ["proves that every real thunderstorm forms in exactly the same way and at the same rate as the model", "lets the class make rain indoors, which is the same thing as explaining rain outdoors in the sky", "removes the need to compare the model with real storms, since a working model is always correct"],
      "The value of the model is the chain it lays out: change the moisture or the cooling and the outcome changes in a way the class can state in advance and then check. A model that is never compared with real storms explains nothing. <b>connects the steps of the process so the class can predict what happens when one step changes</b>.", {});
  }
]), ["A model is an explanation you can run: it should predict, and its predictions can be checked."]);

E("sci-u1-stse-hurricane", 1, ["SC10.5.1"], 2, "var", varset([
  function () {
    return mcq("Meteorologists explain hurricane formation by pointing to warm ocean water (above about 26.5 °C), moist air, and weak upper winds. This explanation is scientific because it",
      "identifies the conditions that supply the storm's energy and predicts where and when storms can form",
      ["names the ocean regions where hurricanes are given personal names by the World Meteorological Organization", "describes the damage a hurricane causes once it reaches land and the flooding that follows in its wake", "records how many hurricanes have formed each season since records began in the nineteenth century"],
      "The explanation names the energy source (warm ocean water) and the conditions that let a storm organize, so it predicts the seasons and regions where hurricanes are possible. Names, damage, and counts are records about storms, not explanations of them. <b>identifies the conditions that supply the storm's energy and predicts where and when storms can form</b>.", {});
  },
  function () {
    return mcq("A nor'easter deepens rapidly as it moves up the Atlantic coast. The scientific explanation focuses on",
      "the contrast between cold continental air and warm, moist air over the ocean feeding the storm's growth",
      ["the storm's name, which comes from the direction of its strongest winds along the New England coastline", "the time of year, because nor'easters are defined as storms that occur only between November and March", "the damage reports from coastal towns, which are used to decide how strong the storm officially was"],
      "A nor'easter grows because two very different air masses meet over the coast: cold, dry continental air and warm, moist ocean air. The temperature contrast is the fuel. The name, the season, and the damage describe the storm; the contrast explains it. <b>the contrast between cold continental air and warm, moist air over the ocean feeding the storm's growth</b>.", {});
  },
  function () {
    return mcq("El Niño is an explanation built around a warming of surface water in the eastern Pacific. Scientists treat it as an explanation rather than just a description because it",
      "links the warm water to shifted rainfall and weather patterns observed on several continents",
      ["gives the warm water a memorable Spanish name that fishing crews have used for many generations", "states the average temperature of the Pacific Ocean in a normal year to two decimal places", "lists the years in which the warm water appeared, in order, from the earliest records onward"],
      "El Niño earns its place as an explanation by connecting a cause (unusually warm surface water) to effects far away (shifted rainfall and storm tracks), in a way that can be checked each time the warm water appears. <b>links the warm water to shifted rainfall and weather patterns observed on several continents</b>.", {});
  }
]), ["Look for the option that gives the mechanism: the energy source and the conditions, not the name or the damage."]);

E("sci-u1-stse-evidence-test", 1, ["SC10.5.1"], 2, "var", varset([
  function () {
    return mcq("An explanation of lake-effect snow says that cold air crossing a warm lake picks up moisture and drops it as snow on the far shore. The strongest test of this explanation is to check whether",
      "snowfall is heavy on the far shore when the air is much colder than the lake, and light when it is not",
      ["the explanation is printed in a textbook, because textbooks only publish explanations that are fully proven", "residents near the lake agree that the explanation sounds right, based on the winters they remember most", "the lake is large, because a large lake always produces heavy snow no matter what the air temperature is"],
      "The explanation makes a prediction: snow should depend on the temperature contrast between air and lake. Checking that prediction against many events, including the quiet ones, is the test. Print, memory, and lake size alone settle nothing. <b>snowfall is heavy on the far shore when the air is much colder than the lake, and light when it is not</b>.", {});
  },
  function () {
    return mcq("A student explains a tornado outbreak by pointing to warm, moist air at the surface under cold, dry air aloft, with winds changing direction with height. To test the explanation, the student should",
      "compare outbreak days with similar-looking days that produced no tornadoes, and look for what differed",
      ["ask classmates whether the explanation sounds convincing, and accept it if most of the class agrees with it", "find one outbreak that matches the explanation perfectly, and treat that single match as complete proof", "wait for the next outbreak and check whether it is stronger than the last one, since stronger means truer"],
      "A real test looks for the cases the explanation might fail: days with similar conditions but no outbreak. If the named conditions appear on both kinds of days, something is missing from the explanation. One matching case, or a class vote, proves nothing. <b>compare outbreak days with similar-looking days that produced no tornadoes, and look for what differed</b>.", {});
  },
  function () {
    return mcq("Scientific explanations of extreme weather are strengthened most when they",
      "successfully predict features of new events that were not used in building the explanation",
      ["are repeated by many media outlets in the days after a major storm has caused damage somewhere", "have been in use for a long time, since an explanation's age is the best measure of its accuracy", "are written in technical language that only specialists in the field are able to understand fully"],
      "An explanation grows stronger by surviving tests it was not designed for: predicting features of new storms correctly. Repetition, age, and technical wording are not tests. <b>successfully predict features of new events that were not used in building the explanation</b>.", {});
  }
]), ["A test compares the explanation's predictions with what actually happens, including the cases where nothing happens."]);

E("sci-u1-stse-explain-build", 1, ["SC10.5.1"], 2, "var", varset([
  function () {
    return mcq("A class investigates why one side of a mountain range is much wetter than the other. The explanation they build should be based mainly on",
      "measurements and observations of the air as it rises, cools, and sinks on either side of the range",
      ["the opinions of people who live on each side, collected in a survey about which side feels wetter", "the age of the mountains, because older ranges have had more time to sort wet air from dry air", "a single storm's rainfall totals, since one good storm shows everything about a place's climate"],
      "The wet side and the dry side are produced by what the air does at the range: rising and cooling on one side, sinking and warming on the other. Measuring that process builds the explanation; opinions and single storms cannot. <b>measurements and observations of the air as it rises, cools, and sinks on either side of the range</b>.", {});
  },
  function () {
    return mcq("Which of these is an explanation, rather than a description, of a thunderstorm?",
      "Rising moist air cools, its vapour condenses and releases heat, and the released heat drives the air higher",
      ["The storm produced 40 mm of rain in one hour, with frequent lightning and a brief period of pea-sized hail", "The storm began at 3:40 in the afternoon, moved northeast at 30 km/h, and weakened after sunset that day", "The storm was the third severe thunderstorm recorded in the region during the month of July this year"],
      "Only the key gives a mechanism: rising, cooling, condensation, and the released heat driving further rising. The others report amounts, times, and counts, which describe the storm without explaining it. <b>Rising moist air cools, its vapour condenses and releases heat, and the released heat drives the air higher</b>.", {});
  },
  function () {
    return mcq("Scientists explaining the jet stream point to the temperature contrast between polar and tropical air. This is an explanation because it",
      "gives a cause that also accounts for why the jet stream is stronger in winter than in summer",
      ["tells pilots the altitude at which the jet stream is usually found on transatlantic flights", "describes the jet stream's wavy path across a weather map in the greatest possible detail", "names the scientist who first identified the jet stream during the Second World War"],
      "The temperature contrast does explanatory work: the contrast is greatest in winter, which is exactly when the jet stream runs strongest. Altitude, path descriptions, and history are facts about the jet stream, not causes of it. <b>gives a cause that also accounts for why the jet stream is stronger in winter than in summer</b>.", {});
  }
]), ["Descriptions say what happened; explanations say why, in terms of a mechanism."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is the taught criterion for a scientific explanation (a checkable mechanism, consistency with measurements) recognized in an option list; the distractors are the standard fallacies (authority, popularity, length) and eliminate themselves.
// LEVELBASIS: sci-u1-stse-explain-judge=recognize the taught testability criterion for explanations (SC10.5.1)
E("sci-u1-stse-explain-judge", 1, ["SC10.5.1"], 2, "var", varset([
  function () {
    return mcq("Two explanations are offered for a town's increasing number of floods. Explanation A blames the town's growth: pavement and roofs now cover fields that used to absorb rain. Explanation B says the river has 'always flooded and always will.' A scientist would judge A the better explanation mainly because A",
      "names a mechanism that can be checked, for example by comparing runoff before and after the town grew",
      ["is the newer of the two explanations, and in science the most recent explanation is usually the best one", "matches what most residents believe about the floods, and majority opinion is a strong form of evidence", "is stated in fewer words than B, and the simplest wording is what makes an explanation scientific"],
      "Explanation A points to a process, runoff from paved surfaces, that can be measured and compared across time. Explanation B explains nothing; it just restates that floods happen. Newness, popularity, and brevity are not scientific merits. <b>names a mechanism that can be checked, for example by comparing runoff before and after the town grew</b>.", {});
  },
  function () {
    return mcq("A fishing crew says the fog off the Grand Banks forms 'because the sea is cold.' A meteorologist's fuller explanation is that warm, moist air from the south moves over the cold Labrador Current and is chilled to its dew point. The meteorologist's version is the stronger scientific explanation because it",
      "identifies the air, the current, and the process (cooling to the dew point) in a way that predicts where fog forms",
      ["uses more technical terms than the crew's version, and technical language is what makes an explanation scientific", "comes from a person with a university degree, and explanations from credentialed people outrank all others", "is longer than the crew's version, and a longer explanation always contains more science than a shorter one"],
      "The crew's statement is true but thin. The fuller version names the moving air, the cold current, and the process, cooling to the dew point, so it predicts where and when fog will form. Length, credentials, and vocabulary do not make an explanation stronger. <b>identifies the air, the current, and the process (cooling to the dew point) in a way that predicts where fog forms</b>.", {});
  },
  function () {
    return mcq("A proposed explanation for a record-hot summer says only that 'the Sun was stronger that year.' Solar measurements for the year were normal. The explanation should be set aside mainly because it",
      "is contradicted by the evidence and offers no other mechanism that could account for the heat",
      ["was proposed by a single researcher rather than a large team working at a national laboratory", "is too short to be a real explanation, since genuine explanations fill at least a full page", "disagrees with what most people felt that summer, and public experience outranks measurements"],
      "An explanation that the measurements directly contradict cannot stand, whatever its source or length. Public impressions do not outrank instrument records. <b>is contradicted by the evidence and offers no other mechanism that could account for the heat</b>.", {});
  }
]), ["Judge an explanation by its mechanism and its evidence, not by who said it or how it is worded."]);

/* ---------- SC10.5.3 Technology enhancing or revising understanding ---------- */

E("sci-u1-stse-instruments", 1, ["SC10.5.3"], 1, "var", varset([
  function () {
    return mcq("Before weather instruments were invented, weather knowledge came from watching the sky and passing on lore. The invention of instruments such as the thermometer and barometer changed weather science mainly by",
      "making weather measurable, so records could be kept, compared, and searched for patterns",
      ["making weather predictable with complete accuracy for the first time in human history", "allowing sailors to control the weather they met on long voyages across the open ocean", "proving that weather lore and sky watching had been wrong about everything all along"],
      "Instruments turned impressions into numbers. Numbers can be recorded, compared between places, and searched for patterns, and that record-keeping is what let weather knowledge grow into a science. Instruments never gave complete accuracy or control. <b>making weather measurable, so records could be kept, compared, and searched for patterns</b>.", {});
  },
  function () {
    return mcq("Quantitative weather records, kept over many years with standard instruments, improved scientific understanding because they",
      "let scientists find patterns, such as seasonal cycles and storm tracks, that memory alone cannot hold",
      ["meant that every town's weather could be known in advance for the whole of the following year", "showed that weather follows a fixed calendar, with the same conditions returning on the same dates", "allowed governments to fine forecasters whose predictions turned out to be wrong the next day"],
      "A single observer's memory holds a few striking storms. Decades of standard records hold the patterns: when storms usually come, where they travel, and how conditions vary with the seasons. The records did not make weather follow a fixed calendar. <b>let scientists find patterns, such as seasonal cycles and storm tracks, that memory alone cannot hold</b>.", {});
  },
  function () {
    return mcq("A barometer in a school hallway is read and recorded every day for a school year. The scientific value of doing this is that it",
      "builds a measured record in which patterns, like pressure falls ahead of storms, can be identified",
      ["trains students to predict the weather a full month ahead from a single instrument's readings alone", "proves that pressure is the only weather variable worth measuring, ahead of wind and temperature", "lets the school announce the next day's weather with the same accuracy as a national weather service"],
      "The value is the record itself: a year of daily readings shows the pressure falls that precede storms and the rises that follow them, the same pattern-finding that instruments first made possible. One instrument alone does not make a forecast service. <b>builds a measured record in which patterns, like pressure falls ahead of storms, can be identified</b>.", {});
  }
]), ["Instruments turn impressions into numbers, and numbers kept over time reveal patterns."]);

E("sci-u1-stse-radar", 1, ["SC10.5.3"], 1, "var", varset([
  function () {
    return mcq("Weather radar improved the understanding of storms mainly because it",
      "shows where precipitation is falling and how it is moving, over a whole region at once",
      ["stops storms from strengthening by bouncing radio waves off the rain inside the clouds", "measures the temperature of the ground under a storm more accurately than thermometers", "lets forecasters name storms earlier in the season than was possible before it existed"],
      "Radar's gift is the regional picture: precipitation mapped continuously, so a storm's structure and movement can be watched as they happen. Radar does not weaken storms or measure ground temperature. <b>shows where precipitation is falling and how it is moving, over a whole region at once</b>.", {});
  },
  function () {
    return mcq("Before radar, a line of thunderstorms approaching a town at night could only be tracked by scattered reports. Radar changed this by",
      "revealing the line's position, direction, and speed continuously as it approached",
      ["warning each household individually by telephone as the line of storms drew closer", "weakening the line of storms by heating the rain inside it with pulses of radio energy", "showing which houses the storms would strike, street by street, hours before arrival"],
      "With radar, the line of storms is on the screen the whole time: where it is, which way it moves, and how fast. That continuous tracking replaced guesswork between scattered reports. <b>revealing the line's position, direction, and speed continuously as it approached</b>.", {});
  },
  function () {
    return mcq("Doppler radar added something plain radar could not give: it",
      "measures motion toward or away from the radar, revealing rotation inside a storm",
      ["measures the exact size of every raindrop inside a storm cloud as the rain falls", "photographs the tops of storm clouds from above, in colour, every few minutes", "predicts the weather for the same date next year by replaying this year's storms"],
      "The Doppler effect shifts the returning signal when precipitation moves toward or away from the radar. That motion data exposes rotation inside a storm, an early sign of tornado development that plain radar cannot show. <b>measures motion toward or away from the radar, revealing rotation inside a storm</b>.", {});
  }
]), ["Ask what the tool lets scientists see that they could not see before."]);

E("sci-u1-stse-satellites", 1, ["SC10.5.3"], 2, "var", varset([
  function () {
    return mcq("Weather satellites changed the understanding of hurricanes mainly because they",
      "watch storms form and move over the whole ocean, including regions with no ships or stations",
      ["photograph storms only after they reach land, where their damage can be assessed by officials", "steer storms away from populated coasts by reflecting sunlight onto the ocean surface below", "replace surface measurements entirely, since a picture from space shows everything needed"],
      "Most of a hurricane's life is spent over open ocean where nobody is watching. Satellites watch the whole ocean continuously, so storms are now seen forming, not just arriving. Surface measurements are still needed; satellites complement them. <b>watch storms form and move over the whole ocean, including regions with no ships or stations</b>.", {});
  },
  function () {
    return mcq("A forecaster in 1950 and a forecaster today both track a hurricane in the mid-Atlantic. The modern forecaster's understanding is deeper mainly because satellites provide",
      "continuous views of the storm's structure and motion, instead of occasional reports from ships",
      ["the storm's official name several weeks earlier than forecasters used to receive storm names", "a guarantee that the forecast track will not change as the storm approaches the coastline", "pictures in higher resolution than any photograph taken from an aircraft inside the storm"],
      "In 1950 a mid-ocean storm was known only when a ship happened to meet it. Satellites show its structure and motion hour by hour, which is a different depth of understanding, not just a sharper picture. <b>continuous views of the storm's structure and motion, instead of occasional reports from ships</b>.", {});
  },
  function () {
    return mcq("Satellite instruments that sense water vapour and temperature through the depth of the atmosphere improved forecasts because they",
      "supply data from the whole atmosphere over oceans and remote regions, where few other measurements exist",
      ["measure the depth of the ocean and the height of its waves, which are the main controls on the weather above it", "photograph cloud tops in colour, which is the only information forecast models are able to use as input", "count the ships and aircraft in each region, which tells forecasters where reports will come from that day"],
      "Forecast models need the atmosphere's state everywhere, including high above oceans with no weather stations. Satellite soundings supply temperature and moisture through the atmosphere's depth in exactly those gaps. <b>supply data from the whole atmosphere over oceans and remote regions, where few other measurements exist</b>.", {});
  }
]), ["Satellites filled in the map: continuous coverage where there were no observers."]);

E("sci-u1-stse-computers", 1, ["SC10.5.3"], 2, "var", varset([
  function () {
    return mcq("Computer models improved weather understanding and forecasting mainly because they",
      "apply the physics of the atmosphere to huge amounts of data faster than any human calculation",
      ["store old weather maps so that forecasters can look up what happened on the same date last year", "print weather maps in colour, which makes high and low pressure systems easier for the public to see", "remove the need for observations, since the equations alone describe the atmosphere completely"],
      "The equations of atmospheric physics were known long before they could be used: working them forward for a whole country by hand would take longer than the weather itself. Computers made the calculation faster than the weather. Models still begin from observations. <b>apply the physics of the atmosphere to huge amounts of data faster than any human calculation</b>.", {});
  },
  function () {
    return mcq("As computers grew faster and data from satellites and radar were fed into models, forecast accuracy improved. The main reason is that",
      "the models start closer to the atmosphere's real state and can follow its changes in finer detail",
      ["the models now run on the same computers that control the satellites, so the data arrive pre-sorted", "faster computers repeat the same calculation many times, and repetition by itself removes all error", "the public checks model output online, and errors are corrected by the readers who spot them first"],
      "A forecast can only be as good as its starting picture and its detail. More observations give a truer start; faster machines allow finer detail. Repetition alone fixes nothing, and the public does not correct models. <b>the models start closer to the atmosphere's real state and can follow its changes in finer detail</b>.", {});
  },
  function () {
    return mcq("A forecast model is rerun every six hours with fresh observations. Understanding of a developing storm grows between runs mainly because",
      "each run tests the previous forecast against new measurements and corrects the picture of the storm",
      ["each run adds the storm's name and category to a growing list that the public can follow in real time", "the storm weakens a little every six hours, so later runs have a simpler storm to describe accurately", "the computers rest between runs, and rested computers make fewer mistakes than ones that run steadily"],
      "Each new run is a check on the last: where the forecast and the fresh observations disagree, the starting picture is corrected. That cycle of predict, measure, and correct is how understanding of the storm sharpens. <b>each run tests the previous forecast against new measurements and corrects the picture of the storm</b>.", {});
  }
]), ["Models combine physics with fresh data; speed matters because the atmosphere will not wait."]);

E("sci-u1-stse-tech-revises", 1, ["SC10.5.3"], 2, "var", varset([
  function () {
    return mcq("Instruments carried on spacecraft have measured winds and temperatures in the atmospheres of other planets. This has revised scientific understanding mainly by",
      "showing which parts of our weather explanations are general physics and which are special to Earth",
      ["proving that the weather on other planets is identical to Earth's weather in every important detail", "allowing forecasters to issue weather forecasts for other planets that settlers will use next year", "demonstrating that Earth's atmosphere is the only one in the solar system that has moving air"],
      "Measuring another planet's atmosphere tests our explanations: the parts that also work there are general physics, and the parts that fail mark what is special about Earth. Other planets plainly have moving air of their own. <b>showing which parts of our weather explanations are general physics and which are special to Earth</b>.", {});
  },
  function () {
    return mcq("When weather balloons began carrying instruments high into the atmosphere, scientists revised their picture of the atmosphere because the balloons",
      "revealed a layer above the troposphere where temperature stops falling and begins to rise",
      ["proved that the troposphere is the only layer of the atmosphere that contains any weather", "showed that temperature falls steadily all the way to the top of the atmosphere without pause", "carried the first passengers, whose reports described the upper air better than instruments"],
      "Ground-based reasoning assumed temperature kept falling with height. Balloon instruments found the stratosphere, where temperature levels off and rises. A new instrument reached a new region and the picture had to be redrawn. <b>revealed a layer above the troposphere where temperature stops falling and begins to rise</b>.", {});
  },
  function () {
    return mcq("Automated weather buoys now report conditions from the middle of the Atlantic every hour. Understanding of ocean storms improved because the buoys",
      "provide steady measurements from a region that ships cross only occasionally and report at all hours",
      ["provide photographs of waves that artists use when painting seascapes of storms for weather offices", "frighten storms into changing course, since a storm weakens when it passes over a line of steel buoys", "measure the depth of the ocean floor, which is the main factor deciding where hurricanes will travel"],
      "A storm's strength depends on the ocean surface it crosses, and that surface was mostly unmeasured between shipping lanes. Hourly buoy reports turned a blank region into data. <b>provide steady measurements from a region that ships cross only occasionally and report at all hours</b>.", {});
  }
]), ["New instruments often do not just add detail; they show that the old picture was incomplete."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant is the indicator's own taught point (new measurement technology revises earlier estimates) recognized in a fresh wrapper; the distractors are absolutist or false.
// LEVELBASIS: sci-u1-stse-tech-judge=recognize that new instruments revise earlier estimates (SC10.5.3)
E("sci-u1-stse-tech-judge", 1, ["SC10.5.3"], 2, "var", varset([
  function () {
    return mcq("A town's flood records go back 80 years, but a new river gauge with radar rainfall estimates suggests the worst historical flood was probably larger than the records say. The best scientific response is to",
      "revise the estimate of the old flood using the new evidence, and note that older records carry more uncertainty",
      ["keep the old record exactly as written, because changing historical records is not permitted in science", "discard all 80 years of records, because one doubtful entry means none of the old measurements can be trusted", "average the old and new estimates and report that figure, because the truth usually lies between two sources"],
      "New measurement technology can reach back: radar rainfall estimates let scientists re-estimate an old flood more accurately. The record is revised openly, with the older figure's uncertainty stated, not frozen, discarded whole, or averaged away. <b>revise the estimate of the old flood using the new evidence, and note that older records carry more uncertainty</b>.", {});
  },
  function () {
    return mcq("Forecasters once judged a hurricane's strength mainly by the pressure at its centre measured by ships. Satellite estimates and aircraft data later showed some storms were stronger than the old method suggested. This episode best illustrates that",
      "a new measuring technology can revise what earlier measurements seemed to establish about a phenomenon",
      ["earlier scientists were careless, and their measurements should never have been trusted in the first place", "the strongest hurricane is always the most recent one, because storms have grown stronger every single year", "pressure is a useless measurement for hurricanes, and it should be dropped from forecasting altogether"],
      "The ship-based measurements were careful work with limited tools. Better tools reached the storm's centre more often and revised the estimates. That is technology revising understanding, not carelessness being exposed. <b>a new measuring technology can revise what earlier measurements seemed to establish about a phenomenon</b>.", {});
  },
  function () {
    return mcq("A school weather station's rain gauge is replaced by an electronic gauge that catches wind-blown rain better. The new gauge reports about 10 percent more rain in storms. The class should conclude that",
      "the old gauge likely under-measured storm rainfall, so long-term comparisons must account for the change of instrument",
      ["storms have suddenly become 10 percent wetter in the schoolyard, starting exactly when the new gauge was installed", "the new gauge must be faulty, because a replacement instrument should always agree exactly with the one before it", "rainfall records are pointless, since changing an instrument changes the numbers and no comparison is possible"],
      "Instruments are part of every record. A better gauge catching more wind-blown rain means the old figures ran low, and any long-term comparison has to note the change. The weather did not jump the day the gauge did. <b>the old gauge likely under-measured storm rainfall, so long-term comparisons must account for the change of instrument</b>.", {});
  }
]), ["When the tool changes, ask what that does to the comparison between old and new measurements."]);

/* ---------- SC10.5.4 Canadian contributions to science and technology ---------- */

E("sci-u1-stse-canada-anemometer", 1, ["SC10.5.4"], 1, "var", varset([
  function () {
    return mcq("The three-cup anemometer, the standard instrument for measuring wind speed at weather stations worldwide, took its modern form through the work of",
      "John Patterson, a Canadian meteorologist who redesigned it for the Meteorological Service of Canada",
      ["André Robert, a Canadian meteorologist who first simulated weather patterns on a computer in Canada", "the Canadian Space Agency, whose engineers built it for the meteorological station carried to Mars", "Environment Canada forecasters, who adopted it from ships' logs during the Second World War at sea"],
      "John Patterson of the Meteorological Service of Canada redesigned the cup anemometer into the three-cup form that became the world standard for wind measurement. The other names belong to other Canadian contributions in this unit. <b>John Patterson, a Canadian meteorologist who redesigned it for the Meteorological Service of Canada</b>.", {});
  },
  function () {
    return mcq("An anemometer at a weather station measures",
      "wind speed, from the rate at which the wind spins its cups",
      ["wind direction, from the vane that points into the wind", "air pressure, from the height of a column of mercury", "humidity, from the difference between two thermometers"],
      "The cups catch the wind and spin; the faster they turn, the faster the wind. Direction is the vane's job, pressure the barometer's, and humidity the psychrometer's. <b>wind speed, from the rate at which the wind spins its cups</b>.", {});
  },
  function () {
    return mcq("The three-cup anemometer is given as a Canadian contribution to weather science because",
      "its standard design was developed in Canada and adopted by weather services around the world",
      ["the first weather station ever built was in Canada and every later station copied its instruments", "Canada is the windiest country in the world, so its scientists had the most reason to measure wind", "cups for measuring wind were unknown anywhere else until Canadian stations exported them abroad"],
      "A contribution counts when the work was done in Canada and taken up elsewhere: Patterson's redesign became the standard instrument worldwide. <b>its standard design was developed in Canada and adopted by weather services around the world</b>.", {});
  }
]), ["Think of the instrument that spins in the wind at the top of a station mast."]);

E("sci-u1-stse-canada-humidex", 1, ["SC10.5.4"], 1, "var", varset([
  function () {
    return mcq("The humidex, used in Canadian weather reports all summer, is",
      "a scale developed in Canada that combines air temperature and humidity to describe how hot it feels",
      ["a scale developed in Canada that combines air pressure and wind speed to describe how cold it feels", "an instrument carried on weather balloons that measures humidity high in the atmosphere over Canada", "a unit for measuring rainfall, used in Canada in place of millimetres during the summer season"],
      "The humidex joins temperature and humidity into one 'feels like' number, so a humid 30 °C day can be reported as feeling like 38. It was developed by Canadian meteorologists for exactly this public warning job. <b>a scale developed in Canada that combines air temperature and humidity to describe how hot it feels</b>.", {});
  },
  function () {
    return mcq("On a day when the temperature is 30 °C and the humidex is 38, the humidex is telling the public that",
      "the humidity makes the air feel as hot as 38 °C would feel in drier air",
      ["the temperature will rise to 38 °C later in the day as the sun gets higher", "the temperature is really 30 °C but the thermometer is reading 8 degrees low", "the wind will make the air feel 8 degrees cooler than the thermometer shows"],
      "Sweat cools the body by evaporating; humid air slows that evaporation, so the body feels hotter than the thermometer reads. The humidex reports that felt temperature, not a forecast or an instrument error. <b>the humidity makes the air feel as hot as 38 °C would feel in drier air</b>.", {});
  },
  function () {
    return mcq("The humidex is a Canadian contribution to science and technology because it was",
      "created by Canadian meteorologists to communicate the health risk of hot, humid weather",
      ["created by Canadian engineers to measure the humidity inside greenhouses and cold storage", "imported into Canada from a warmer country and renamed for use in Canadian weather reports", "required by law in Canada before any other country was allowed to report how heat feels"],
      "Canadian meteorologists created the humidex so that heat warnings could speak plainly about risk: high humidex values mean the body cannot cool itself well. <b>created by Canadian meteorologists to communicate the health risk of hot, humid weather</b>.", {});
  }
]), ["Humidex joins two measurements, temperature and humidity, into one 'feels like' number."]);

E("sci-u1-stse-canada-uv", 1, ["SC10.5.4"], 1, "var", varset([
  function () {
    return mcq("The UV index, now reported worldwide with sun safety advice, began as",
      "a Canadian invention, introduced by Environment Canada to report the strength of ultraviolet radiation",
      ["a Canadian invention, introduced by Environment Canada to report the depth of the ozone layer overhead", "an American invention, introduced by the Weather Service to report the strength of ultraviolet radiation", "a European invention, introduced by the World Health Organization to rate sunscreens sold in pharmacies"],
      "Environment Canada introduced the UV index in 1992, the first scale of its kind, and it was later adopted internationally. It reports the strength of ultraviolet radiation at the surface, not the ozone layer's depth. <b>a Canadian invention, introduced by Environment Canada to report the strength of ultraviolet radiation</b>.", {});
  },
  function () {
    return mcq("A UV index of 8 means that",
      "ultraviolet radiation is very strong and unprotected skin can burn quickly",
      ["ultraviolet radiation is very weak and unprotected skin is safe all day", "the temperature will reach 8 degrees above the seasonal average that day", "eight hours of sunshine are expected before the first clouds arrive"],
      "The index runs from low to extreme; 8 sits in the 'very high' band, where sunburn can occur in well under an hour. It says nothing about temperature or hours of sunshine. <b>ultraviolet radiation is very strong and unprotected skin can burn quickly</b>.", {});
  },
  function () {
    return mcq("The UV index is an example of a Canadian contribution to science and technology because Canadian scientists",
      "developed the scale and the public reporting system that other countries later adopted",
      ["developed the sunscreen lotions that the scale recommends to the public on high-index days", "receive the most ultraviolet radiation in the world at their latitude in the summer months", "banned outdoor work on days when the index is high, a law other countries later copied"],
      "The contribution is the scale itself: a simple number that turns ultraviolet measurements into public health guidance, first reported in Canada and now used around the world. <b>developed the scale and the public reporting system that other countries later adopted</b>.", {});
  }
]), ["The index rates the Sun's burning rays, and it started in Canadian forecasts."]);

E("sci-u1-stse-canada-mars", 1, ["SC10.5.4"], 2, "var", varset([
  function () {
    return mcq("Canada's contribution to the Mars Phoenix lander was a meteorological station whose lidar instrument",
      "fired laser pulses into the Martian sky and detected snow falling from clouds above the lander",
      ["fired laser pulses into the Martian soil and measured the depth of ice buried beneath the surface", "photographed the Martian landscape in colour so that maps of the landing region could be drawn", "drilled into the Martian soil and baked samples in an oven to search for the chemicals of life"],
      "The Canadian Space Agency's meteorological station (MET) carried a lidar that aimed laser pulses upward; the reflections revealed snow falling from Martian clouds, a first. The digging and baking were other instruments' work. <b>fired laser pulses into the Martian sky and detected snow falling from clouds above the lander</b>.", {});
  },
  function () {
    return mcq("The Phoenix lander's Canadian weather station matters to weather science on Earth because it",
      "showed that instruments built for Earth's atmosphere could measure another planet's atmosphere and test our understanding",
      ["showed that Mars has the same weather systems as Earth, including hurricanes, fronts, and nor'easters in its seasons", "allowed Canadian forecasters to add Mars to the list of regions covered by the daily weather forecast for the public", "proved that the Canadian GEM model can forecast weather on any planet once it is given enough satellite pictures"],
      "A weather station working on Mars is a test of atmospheric science itself: the same physics of pressure, temperature, and airborne particles applies there, and the measurements checked that understanding. Mars does not have Earth's weather systems. <b>showed that instruments built for Earth's atmosphere could measure another planet's atmosphere and test our understanding</b>.", {});
  },
  function () {
    return mcq("Lidar, used in the Phoenix meteorological package and in atmospheric research on Earth, works by",
      "timing pulses of laser light reflected from particles in the air to locate clouds and measure winds",
      ["timing pulses of radio waves reflected from raindrops to measure how fast a storm is moving inland", "measuring the temperature of the air directly with a thermometer carried aloft by a small balloon", "collecting samples of air in bottles at different heights and analysing them later in a laboratory"],
      "Lidar is radar's optical cousin: it times laser pulses bouncing off particles in the air. The return times locate cloud layers and falling snow, on Mars and on Earth. Radio pulses describe radar instead. <b>timing pulses of laser light reflected from particles in the air to locate clouds and measure winds</b>.", {});
  }
]), ["Phoenix carried Canadian weather instruments to Mars: remember the laser that watched snow fall."]);

E("sci-u1-stse-canada-models", 1, ["SC10.5.4"], 2, "var", varset([
  function () {
    return mcq("André Robert's contribution to Canadian weather science was to",
      "produce the first computer-based simulations of weather patterns and forecasts in Canada",
      ["produce the first printed weather maps used by Canadian newspapers in the nineteenth century", "design the three-cup anemometer in the form that weather stations around the world still use", "lead the Canadian Space Agency's meteorological package aboard the Mars Phoenix lander"],
      "André Robert pioneered numerical weather prediction in Canada, running the atmosphere's equations on the early computers. The anemometer was Patterson's work and the Phoenix package came decades later. <b>produce the first computer-based simulations of weather patterns and forecasts in Canada</b>.", {});
  },
  function () {
    return mcq("The GEM model named in Canadian forecasts is",
      "Canada's operational computer model, the Global Environmental Multiscale model, used to produce forecasts",
      ["Canada's operational weather satellite, the Global Environmental Multiscale satellite, used to photograph storms", "a global exchange program in which Canadian forecasters trade places with forecasters in other countries yearly", "a gemstone-based instrument once used in Canada to judge humidity from the colour change of a cobalt salt"],
      "GEM, the Global Environmental Multiscale model, is the Canadian computer model whose runs produce the country's forecasts. It is software, not a satellite, a program, or an instrument. <b>Canada's operational computer model, the Global Environmental Multiscale model, used to produce forecasts</b>.", {});
  },
  function () {
    return mcq("Computer weather modelling is listed among Canada's contributions because",
      "Canadian researchers were pioneers in simulating the atmosphere by computer, work that continues in the GEM model",
      ["Canadian researchers own the company that builds most of the world's weather computers for national services", "computers were invented in Canada, and every forecast model since has been written by Canadian programmers", "Canada's cold climate forced its scientists to abandon observations and rely on computers earlier than others"],
      "The contribution is the pioneering work itself, from André Robert's first simulations to today's GEM model. Computers were not invented in Canada, and Canadian forecasting never abandoned observations. <b>Canadian researchers were pioneers in simulating the atmosphere by computer, work that continues in the GEM model</b>.", {});
  }
]), ["One name to remember is André Robert; the model to remember is GEM."]);

E("sci-u1-stse-canada-purpose", 1, ["SC10.5.4"], 2, "var", varset([
  function () {
    return mcq("Which pairing of a Canadian contribution with its purpose is correct?",
      "Humidex: reporting how hot humid air feels, so people can judge the health risk of heat",
      ["Humidex: reporting how cold windy air feels, so people can judge the risk of frostbite", "UV index: reporting the depth of snow that ultraviolet light has melted on a ski slope", "UV index: reporting the air pressure at the top of the atmosphere for balloon launches"],
      "The humidex is about heat stress in humid air. The cold-and-wind pairing describes the wind chill idea instead, and the UV index reports radiation strength, not snow or pressure. <b>Humidex: reporting how hot humid air feels, so people can judge the health risk of heat</b>.", {});
  },
  function () {
    return mcq("A student writing about Canadian contributions to weather science should include the Mars Phoenix meteorological station because it",
      "carried Canadian-built weather instruments, including a lidar, that measured the atmosphere of another planet",
      ["carried Canadian-built drilling equipment, including a robotic arm, that dug for signs of life in Martian soil", "was the first spacecraft to land in Canada, where its instruments were tested in Arctic conditions before launch", "proved that Canadian weather instruments are the only ones that can survive the cold of a Martian winter night"],
      "The Phoenix station was Canada's weather contribution to the mission: pressure, temperature, wind, and the lidar that detected Martian snowfall. The lander touched down on Mars, not in Canada. <b>carried Canadian-built weather instruments, including a lidar, that measured the atmosphere of another planet</b>.", {});
  },
  function () {
    return mcq("The three-cup anemometer, the humidex, and the UV index are grouped together in this unit because they are all",
      "Canadian contributions to weather science and technology that are now used around the world",
      ["Canadian contributions to weather science and technology that are used only within Canada's borders", "instruments that must be present at every Canadian weather station before a forecast can be issued", "scales that combine two weather measurements into a single number reported to the general public"],
      "One is an instrument and two are public scales; what joins them is their Canadian origin and their worldwide adoption. The anemometer is not a scale, and the scales are not station instruments. <b>Canadian contributions to weather science and technology that are now used around the world</b>.", {});
  }
]), ["Each of these began in Canada: an instrument, and two scales the public uses."]);

/* ---------- SC10.5.5 How scientific knowledge evolves ---------- */

E("sci-u1-stse-tentative", 1, ["SC10.5.5"], 1, "var", varset([
  function () {
    return mcq("To say that scientific knowledge is 'tentative' means that it",
      "is reliable and well supported, yet can change when new evidence or a better interpretation appears",
      ["is only a guess, no more trustworthy than any opinion a person might hold about the same question", "changes completely every few years, so nothing learned in science class stays true for very long", "is kept secret by scientists until they are completely certain, which usually takes many decades"],
      "Tentative is not a weakness. Scientific knowledge is the most reliable knowledge we have precisely because it is tested, and it stays open to revision when stronger evidence arrives. <b>is reliable and well supported, yet can change when new evidence or a better interpretation appears</b>.", {});
  },
  function () {
    return mcq("Scientific knowledge is best described as",
      "durable but open to revision: it lasts because it is tested, and it changes when evidence demands",
      ["final and unchangeable: once a result is published, later evidence is not allowed to overturn it", "temporary and unreliable: it lasts only until the next study is published, which replaces it fully", "a matter of opinion: it lasts as long as most scientists vote to keep believing that it is correct"],
      "The two halves belong together: durability, because tested knowledge holds up, and openness, because new evidence can still revise it. Neither finality nor voting describes science. <b>durable but open to revision: it lasts because it is tested, and it changes when evidence demands</b>.", {});
  },
  function () {
    return mcq("When new evidence conflicts with an accepted scientific explanation, scientists usually",
      "check the evidence carefully and revise the explanation if the evidence holds up",
      ["ignore the evidence, because an accepted explanation cannot be changed once printed", "abandon the whole subject area and move on to a different field of science instead", "vote on which to keep, with the explanation preferred by senior scientists winning"],
      "The first move is scrutiny: is the new evidence sound? If it is, the explanation changes to fit it. That is the normal working of science, not a crisis in it. <b>check the evidence carefully and revise the explanation if the evidence holds up</b>.", {});
  }
]), ["Tentative does not mean weak; it means evidence is allowed to change the conclusion."]);

E("sci-u1-stse-past-climate", 1, ["SC10.5.5"], 2, "var", varset([
  function () {
    return mcq("Ice cores, tree rings, and fossils are used as evidence that Earth's climate has changed naturally in the past because they",
      "preserve records of past conditions, such as temperatures and air composition, from before instruments existed",
      ["preserve the written weather diaries of people who lived thousands of years ago in many parts of the world", "show that the climate has never actually changed, since the records in all three agree with today's climate", "allow scientists to control the climate of the past in a laboratory and rerun it under different conditions"],
      "These are proxy records: nature stored the data. Ice holds ancient air, rings record growing conditions year by year, and fossils mark where warmth-loving species once lived. Together they show climates very different from today's. <b>preserve records of past conditions, such as temperatures and air composition, from before instruments existed</b>.", {});
  },
  function () {
    return mcq("Air bubbles trapped in old ice are especially valuable evidence because they",
      "are samples of the ancient atmosphere itself, so its gases can be measured directly",
      ["are samples of ancient seawater, so the salt content of old oceans can be measured", "contain pollen from ancient plants, so the species living then can be identified", "contain tiny thermometers left by the climate, so past temperatures read directly"],
      "The bubbles are the past atmosphere, sealed in the ice as it formed. Melting a dated layer releases air from that year, and its carbon dioxide can be measured directly rather than inferred. <b>are samples of the ancient atmosphere itself, so its gases can be measured directly</b>.", {});
  },
  function () {
    return mcq("Tree rings provide evidence about past climate because",
      "wide and narrow rings record years of good and poor growing conditions, building a dated climate record",
      ["wide and narrow rings record the age of the forest, which is the same thing as a record of the climate", "each ring contains a sample of the air from its year, which can be analysed like the air in ice cores", "rings grow only in warm years, so counting them counts the warm years in a region's climate history"],
      "Trees add one ring a year, and the ring's width tracks the growing conditions of that year. Matching patterns across many trees builds a dated record centuries long. The air samples belong to ice cores, not rings. <b>wide and narrow rings record years of good and poor growing conditions, building a dated climate record</b>.", {});
  }
]), ["These are proxy records: nature kept the data before anyone was measuring."]);

E("sci-u1-stse-co2-evidence", 1, ["SC10.5.5"], 2, "var", varset([
  function () {
    return mcq("Graphs of atmospheric carbon dioxide and of Earth's surface temperature over the past century show the two rising together. The scientific importance of this pattern is that it",
      "matches what the greenhouse explanation predicts, adding evidence that the added gases are warming the planet",
      ["matches the predictions of every explanation equally well, so it adds no evidence for one over the others", "proves by itself, with no other evidence needed, exactly how much of the warming each gas is responsible for", "shows that temperature causes carbon dioxide to rise, which settles the direction of the relationship fully"],
      "Evidence supports an explanation when the explanation predicted the pattern in advance. The greenhouse account predicted that adding these gases would warm the surface, and the paired rise is one of several lines of evidence, not a stand-alone proof of each gas's share. <b>matches what the greenhouse explanation predicts, adding evidence that the added gases are warming the planet</b>.", {});
  },
  function () {
    return mcq("Weather and climate are different, and the difference matters when judging climate evidence because",
      "climate is the long-term pattern, so one cold winter does not overturn decades of temperature records",
      ["climate is the long-term pattern, so one cold winter proves that the warming trend has ended for good", "weather is the long-term pattern, so one hot summer is enough to establish a new climate for a region", "weather and climate are two names for the same thing, so daily records and century records are equal"],
      "Weather is the day-to-day state; climate is the pattern over decades. A single cold winter is weather, fully compatible with a warming climate trend, just as one hot summer cannot establish a climate by itself. <b>climate is the long-term pattern, so one cold winter does not overturn decades of temperature records</b>.", {});
  },
  function () {
    return mcq("Measurements since 1880 show Earth's surface warming, with the recent rate faster than in earlier warming periods. Scientists connect the faster rate to human activity mainly because",
      "the timing matches the rise in human-produced greenhouse gases, and the gases' warming effect is well understood",
      ["the timing matches the growth of cities, and pavement alone is known to raise the temperature of the whole planet", "earlier warming periods were not measured by satellites, so their rates are assumed to have been slower than now", "human activity is the only possible cause of any warming, since natural causes of warming stopped long ago"],
      "Two things line up: the warming accelerated as human-produced greenhouse gases accumulated, and the physics of how those gases trap heat is established. Natural causes still operate; they do not explain the recent rate. <b>the timing matches the rise in human-produced greenhouse gases, and the gases' warming effect is well understood</b>.", {});
  }
]), ["Match the evidence to the prediction: what would the greenhouse explanation lead you to expect?"]);

E("sci-u1-stse-revision-examples", 1, ["SC10.5.5"], 2, "var", varset([
  function () {
    return mcq("Louis Pasteur's swan-neck flask experiments changed scientific knowledge because they",
      "provided evidence against the accepted idea that microbes generate spontaneously from broth",
      ["provided the first microscope powerful enough to see the microbes living in the broth itself", "proved that microbes can never grow in broth under any conditions, sterile or not, ever again", "showed that broth is the natural home of microbes, which is where all microbes originate"],
      "Broth stayed sterile in the swan-neck flasks until the neck was broken and microbes could enter. The accepted idea, spontaneous generation, could not survive that evidence, and it was replaced. <b>provided evidence against the accepted idea that microbes generate spontaneously from broth</b>.", {});
  },
  function () {
    return mcq("Alfred Wegener proposed that continents drift, but his idea was not accepted for decades. It became accepted knowledge mainly when",
      "new evidence, from the ocean floor and from magnetism recorded in rocks, corroborated the drifting",
      ["new generations of scientists simply became more willing to believe unusual ideas than earlier ones", "Wegener's supporters won a famous debate against his critics at a large scientific meeting in Europe", "satellites photographed the continents in motion, moving several centimetres during a single year"],
      "Wegener lacked a mechanism, and his evidence was thin. Seafloor spreading and magnetic stripes in ocean rocks supplied the corroboration in the 1960s, and drifting continents became plate tectonics. The change was driven by evidence, not by debate or fashion. <b>new evidence, from the ocean floor and from magnetism recorded in rocks, corroborated the drifting</b>.", {});
  },
  function () {
    return mcq("The Mars Phoenix lander dug into Martian soil and found ice that scientists had hypothesized was there. The finding illustrates knowledge evolving because",
      "a prediction drawn from earlier evidence was tested by new evidence gathered on the spot",
      ["a prediction drawn from earlier evidence was replaced by a guess that happened to be lucky", "scientists finally agreed to stop testing the idea and accept it on the word of the mission", "the ice proved that every earlier statement about Mars had been completely wrong all along"],
      "Orbital evidence had suggested ice below the surface; Phoenix dug and confirmed it. Knowledge evolved in the ordinary scientific way: a supported prediction met a direct test. <b>a prediction drawn from earlier evidence was tested by new evidence gathered on the spot</b>.", {});
  }
]), ["In each story, the turning point is new evidence, not a vote or a debate."]);

E("sci-u1-stse-greenhouse-evidence", 1, ["SC10.5.5"], 2, "var", varset([
  function () {
    return mcq("Human-produced greenhouse gases contribute to the enhanced greenhouse effect because they",
      "absorb heat radiated from Earth's surface and slow its escape to space, warming the lower atmosphere",
      ["absorb sunlight before it reaches Earth's surface and reflect most of it back into space unused", "form a solid layer high in the atmosphere that works like the glass roof of a garden greenhouse", "increase the amount of energy the Sun produces, so more sunlight arrives at the top of the atmosphere"],
      "The gases act on the outgoing side: the surface radiates heat upward, greenhouse gases absorb much of it and return part of it, so the lower atmosphere warms. There is no solid layer, and the Sun's output is not changed by our gases. <b>absorb heat radiated from Earth's surface and slow its escape to space, warming the lower atmosphere</b>.", {});
  },
  function () {
    return mcq("As evidence of an enhanced greenhouse effect accumulated, scientific statements about climate change were revised to",
      "state more firmly, and in more detail, that human activity is warming the climate",
      ["state more firmly, and in more detail, that human activity is cooling the climate", "remove the role of evidence entirely and rest only on computer model projections", "assign the whole change to the Sun, whose output was found to be rising quickly"],
      "Revision here meant strengthening: more evidence, from surface records, oceans, ice, and the upper atmosphere, made the human role clearer and the statements more confident and specific. <b>state more firmly, and in more detail, that human activity is warming the climate</b>.", {});
  },
  function () {
    return mcq("A graph shows carbon dioxide rising steadily while temperature rises in a jagged line with the same upward trend. The jaggedness of the temperature line is best explained by",
      "year-to-year weather variability layered on top of the long-term climate trend",
      ["year-to-year errors in the thermometers layered on top of the long-term climate trend", "carbon dioxide falling in the years when temperature dips, then rising again after", "the graph being drawn from too few years, since temperature records began only recently"],
      "Individual years bounce with weather: volcanic eruptions, ocean cycles, and ordinary variation. The trend underneath is the climate signal. The dips are not thermometer failures, and carbon dioxide does not fall in the dip years. <b>year-to-year weather variability layered on top of the long-term climate trend</b>.", {});
  }
]), ["The gases trap outgoing heat; the evidence trend is long-term, with weather noise on top."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant is the taught account of how knowledge evolves (revise on new evidence) recognized; the distractors forbid revision, forbid judgement, or average measurements away.
// LEVELBASIS: sci-u1-stse-new-evidence=recognize revision on new evidence as the taught norm (SC10.5.5)
E("sci-u1-stse-new-evidence", 1, ["SC10.5.5"], 2, "var", varset([
  function () {
    return mcq("A coastal community's tide gauge, installed in 1960, showed sea level rising 2 mm per year. Satellite measurements since 1993 show the local rate is now 4 mm per year. The most scientific conclusion is that",
      "the rate of sea level rise has increased, and the earlier figure should be updated using the fuller record",
      ["the rate of sea level rise has decreased, and the satellite figure should be discarded as an instrument error", "one of the instruments must be entirely wrong, since two measurements of the same thing can never differ", "sea level science should report the average of the two rates, because averaging is what scientists always do"],
      "The two instruments measured different periods. Read together, they show the rate itself grew: the honest move is to update the figure with the fuller record, not to discard a measurement or split the difference. <b>the rate of sea level rise has increased, and the earlier figure should be updated using the fuller record</b>.", {});
  },
  function () {
    return mcq("New fossil evidence shows that a region believed to have been ice-covered 15,000 years ago was actually ice-free then. The best response for a textbook author is to",
      "revise the account of the region's past climate, since the new evidence changes what the record supports",
      ["revise nothing, since a textbook's account of the past should stay fixed once it has been published", "discard the fossil evidence, since a single fossil find is never allowed to change an accepted account", "mention both versions without judging, since scientific accounts are not supposed to prefer evidence"],
      "A textbook's duty is to the evidence. One well-established fossil find can outweigh an older inference, and the account should change to say what the record now supports. <b>revise the account of the region's past climate, since the new evidence changes what the record supports</b>.", {});
  },
  function () {
    return mcq("A student says, 'Scientists changed their minds about this, so science cannot be trusted.' The strongest reply is that",
      "changing conclusions in response to new evidence is exactly how science corrects itself and earns trust",
      ["changing conclusions in response to new evidence is exactly how science admits that its methods failed", "scientists never actually change their minds; the student has misunderstood how textbooks are written", "trust in science rests on scientists being right the first time, so changes of mind should be hidden"],
      "A system that never changed its conclusions would be the untrustworthy one. Science earns trust by tying its conclusions to evidence, including when that means revising them. <b>changing conclusions in response to new evidence is exactly how science corrects itself and earns trust</b>.", {});
  }
]), ["Ask what the new evidence does to the old conclusion: update, not average and not ignore."]);

/* ---------- SC10.5.6 Relating activities to science disciplines ---------- */

E("sci-u1-stse-disciplines", 1, ["SC10.5.6"], 1, "var", varset([
  function () {
    return mcq("The study of weather and its forecasting is the discipline called",
      "meteorology",
      ["hydrology", "oceanography", "climatology"],
      "Meteorology is the study of the atmosphere and weather. The neighbouring fields study water, oceans, and long-term climate instead. <b>meteorology</b>.", {});
  },
  function () {
    return mcq("The study of ocean currents and the oceans' movement is",
      "oceanography",
      ["meteorology", "hydrology", "climatology"],
      "Oceanography covers the oceans: their currents, their coasts, and their water. Weather, fresh water, and climate patterns belong to the other fields named. <b>oceanography</b>.", {});
  },
  function () {
    return mcq("The study of long-term climate patterns and how they change is",
      "climatology",
      ["meteorology", "oceanography", "hydrology"],
      "Climatology works at the scale of decades and longer: the patterns we call climate and how they shift. Day-to-day weather is meteorology's scale. <b>climatology</b>.", {});
  }
]), ["Match the thing studied to the field that studies it: air, ocean, or climate."]);

E("sci-u1-stse-disciplines-more", 1, ["SC10.5.6"], 1, "var", varset([
  function () {
    return mcq("Analyzing atmospheric pressure, a property of forces and fluids, draws most directly on",
      "physics, the study of forces, fluids, and energy transfers",
      ["chemistry, the study of substances and how they react", "biology, the study of living organisms and their processes", "geology, the study of rocks and the solid Earth's structure"],
      "Pressure is force spread over an area, a core physics idea, and the guide pairs atmospheric pressure analysis with physics for exactly that reason. <b>physics, the study of forces, fluids, and energy transfers</b>.", {});
  },
  function () {
    return mcq("Investigating how the material a surface is made of affects its albedo draws most directly on",
      "chemistry, the study of substances and their properties",
      ["physics, the study of forces and energy in the world", "biology, the study of living things and their habitats", "geology, the study of rocks and the Earth's deep structure"],
      "The guide pairs albedo investigations with chemistry: how a material's composition and surface properties decide whether it absorbs or reflects energy. <b>chemistry, the study of substances and their properties</b>.", {});
  },
  function () {
    return mcq("Studying the water cycle, the movement of water through land, lakes, and air, is the work of",
      "hydrology, the study of water moving through the environment",
      ["meteorology, the study of weather and the atmosphere's behaviour", "oceanography, the study of the oceans and their currents and coasts", "climatology, the study of long-term climate patterns and their change"],
      "Hydrology follows water through the environment: evaporation, rivers, groundwater, and lakes. The water cycle is its home ground. <b>hydrology, the study of water moving through the environment</b>.", {});
  }
]), ["The guide pairs pressure with physics, surface materials with chemistry, and the water cycle with hydrology."]);

E("sci-u1-stse-personal-activities", 1, ["SC10.5.6"], 2, "var", varset([
  function () {
    return mcq("A student checks a weather app, chooses a jacket, and notes the wind for an afternoon sail. Relating these activities to science disciplines, the wind check for sailing draws most on",
      "meteorology, the study of weather and the atmosphere's behaviour",
      ["climatology, the study of long-term climate patterns and change", "hydrology, the study of water's movement through land and lakes", "geology, the study of rocks and the structure of the solid Earth"],
      "This afternoon's wind is weather, and weather is meteorology's subject. Climate patterns, fresh water, and rocks are other fields' subjects. <b>meteorology, the study of weather and the atmosphere's behaviour</b>.", {});
  },
  function () {
    return mcq("A farmer studies soil moisture and stream flow before irrigating a field. These activities relate most directly to",
      "hydrology, the study of water in the environment and its movement",
      ["meteorology, the study of weather and the atmosphere's behaviour", "oceanography, the study of the oceans and their currents and life", "climatology, the study of long-term climate patterns and change"],
      "Soil moisture and stream flow are water moving through the land, which is hydrology's territory, even though the farmer's purpose is practical. <b>hydrology, the study of water in the environment and its movement</b>.", {});
  },
  function () {
    return mcq("A harbour master predicts how a storm surge will move through a bay. The prediction draws most directly on",
      "oceanography, the study of the oceans, their currents, and their coasts",
      ["meteorology, the study of weather and the atmosphere's behaviour alone", "hydrology, the study of water's movement through rivers and groundwater", "geology, the study of rocks and the structure of the solid Earth itself"],
      "A surge is ocean water piling against a coast: oceanography's ground, even though the storm driving it is weather. The question asks for the most direct field. <b>oceanography, the study of the oceans, their currents, and their coasts</b>.", {});
  }
]), ["Name what is being studied: air, fresh water, or ocean, then pick the matching field."]);

E("sci-u1-stse-interdisciplinary", 1, ["SC10.5.6"], 2, "var", varset([
  function () {
    return mcq("Modern weather prediction is an interdisciplinary study because it combines",
      "meteorology with mathematics, statistics, and computer modelling",
      ["meteorology with the folklore and weather lore of coastal communities", "meteorology with astrology and the reading of signs in animal behaviour", "meteorology with geography alone, since maps are its only other tool"],
      "A forecast is meteorology computed: the atmosphere's physics, handled with mathematics and statistics, run on computers. Lore and signs are not part of the method, and maps are only its display. <b>meteorology with mathematics, statistics, and computer modelling</b>.", {});
  },
  function () {
    return mcq("Analyzing an ice core to reconstruct past climate is interdisciplinary because it draws on",
      "chemistry for the trapped gases, paleontology for fossil evidence, and climatology for the climate record",
      ["chemistry for the trapped gases, and no other field, since the ice itself holds all the needed evidence", "geography for the drilling location, and no other field, since the location decides what the ice can show", "history for the age of the ice, and no other field, since dating the layers is the whole of the analysis"],
      "The guide's own example: gases need chemistry, the living remains need paleontology, and the pattern they build is climatology. No single field carries the whole analysis. <b>chemistry for the trapped gases, paleontology for fossil evidence, and climatology for the climate record</b>.", {});
  },
  function () {
    return mcq("Studying the effect of ocean acidification on cold-water corals is interdisciplinary because it involves",
      "biology, chemistry, ecology, and oceanography working on one problem together",
      ["biology alone, since corals are living things and the rest is background detail", "chemistry alone, since acidity is a chemical property and the rest is description", "oceanography alone, since the corals live in the ocean and the rest is commentary"],
      "The corals are biology, the acidification is chemistry, the community effects are ecology, and the setting is oceanography. The problem sits across all four, which is what makes the study interdisciplinary. <b>biology, chemistry, ecology, and oceanography working on one problem together</b>.", {});
  }
]), ["Interdisciplinary means two or more fields genuinely needed, not one field with decorations."]);

E("sci-u1-stse-discipline-apply", 1, ["SC10.5.6"], 2, "var", varset([
  function () {
    return mcq("A research team measures how fast a glacier's meltwater stream carries sediment downhill. The team's work relates most directly to",
      "hydrology, through the movement of water across the land",
      ["climatology, through the movement of water across the land", "meteorology, through the movement of water across the land", "oceanography, through the movement of water across the land"],
      "A meltwater stream is water moving across the land, and following water through the environment is hydrology's work, whatever the stream's source. <b>hydrology, through the movement of water across the land</b>.", {});
  },
  function () {
    return mcq("A scientist studies how the Labrador Current affects spring temperatures in coastal Labrador. The work relates most directly to",
      "oceanography, through the movement of ocean water and its stored heat",
      ["hydrology, through the movement of ocean water and its stored heat", "meteorology, through the movement of ocean water and its stored heat", "climatology, through the movement of ocean water and its stored heat"],
      "A current is the ocean in motion, carrying stored heat with it. Studying that movement and its effects is oceanography. <b>oceanography, through the movement of ocean water and its stored heat</b>.", {});
  },
  function () {
    return mcq("A student investigates whether darker pavement makes city blocks hotter than grassy ones. The investigation relates most directly to",
      "chemistry and physics, through how materials absorb and reflect energy",
      ["biology and ecology, through how materials absorb and reflect energy", "geology and hydrology, through how materials absorb and reflect energy", "astronomy and geology, through how materials absorb and reflect energy"],
      "The question is about materials and energy: what a surface is made of (chemistry's side of albedo) and how it takes in or reflects energy (physics). The living and rock fields are not the direct route here. <b>chemistry and physics, through how materials absorb and reflect energy</b>.", {});
  }
]), ["Follow the water, the air, or the material: the thing studied names the field."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant is the taught reason combined fields exist (different methods put to work on a boundary-crossing problem) recognized; the distractors are absurd or false on their face.
// LEVELBASIS: sci-u1-stse-interdisciplinary-why=recognize the taught rationale for interdisciplinary work (SC10.5.6)
E("sci-u1-stse-interdisciplinary-why", 1, ["SC10.5.6"], 2, "var", varset([
  function () {
    return mcq("Emerging problems such as ocean acidification increasingly require interdisciplinary teams mainly because",
      "the problems cross the boundaries of single disciplines, so no one field holds all the needed methods and knowledge",
      ["the problems are too large for one scientist's lifetime, so teams are needed simply to finish the work in time", "governments require every funded project to list several disciplines, whether or not the problem needs them", "scientists in single disciplines have stopped making discoveries, so combining fields is the only way forward"],
      "Acidification is at once chemistry, biology, ecology, and oceanography. The team exists because the problem does not respect the boundaries, not because of funding rules or a failure of single fields. <b>the problems cross the boundaries of single disciplines, so no one field holds all the needed methods and knowledge</b>.", {});
  },
  function () {
    return mcq("A university advertises a program in hydrometeorology, joining the study of water and weather. The strongest reason such combined fields exist is that",
      "water and weather continually affect each other, so studying them together answers questions neither field settles alone",
      ["water and weather are the same subject, so the two older fields were merged to save universities the cost of both", "students prefer shorter program names, and combining fields produces the shortest names for university calendars", "the older fields ran out of questions to study, so their scientists combined them to keep their departments open"],
      "Rain is weather becoming water; evaporation is water becoming weather. Where two systems drive each other, a combined field answers questions that fall between the two parents. <b>water and weather continually affect each other, so studying them together answers questions neither field settles alone</b>.", {});
  },
  function () {
    return mcq("A climatologist, a chemist, and a marine biologist study the same melting sea ice. Their collaboration is interdisciplinary in the useful sense because",
      "each contributes methods and knowledge the others do not have, and the combined picture explains more than any one view",
      ["each contributes the same methods and knowledge as the others, and agreement among three fields settles the question", "three scientists always produce a better answer than one, whatever their fields, since more people means more truth", "their three fields are traditionally rivals, and collaboration is valued chiefly because it ends the rivalry"],
      "The test of a real interdisciplinary team is difference put to work: the chemist's gas analysis, the biologist's organisms, the climatologist's long record. Three identical viewpoints would add nothing. <b>each contributes methods and knowledge the others do not have, and the combined picture explains more than any one view</b>.", {});
  }
]), ["The test of a real interdisciplinary team: does each field supply something the others lack?"]);

/* ----- bank-u1-maps.js ----- */
// CRMARKS: sci-u1-cr-mapdescribe=4
// CRMARKS: sci-u1-cr-airmass=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: sci-u1-map-read=2
// CRMARKS: sci-u1-map-conditions=3
// CRMARKS: sci-u1-map-predict=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: sci-u1-map-read=a
// BIMODAL: sci-u1-map-conditions=a
// BIMODAL: sci-u1-map-predict=b
// Science 1206 Unit 1 synoptic weather map items (SC10.6.4, SC10.6.5).
// Held out of the launch bank until Jason approved the weather map
// prototype; v3 approved Nov 12, 2026 with regional framings: every
// question is framed on the region it asks about (island view = the
// island plus southern Labrador; Labrador view = Labrador plus the
// Northern Peninsula tip; full view = the whole province, complete to
// about 60.6 N). The coastline is the real provincial outline from
// Natural Earth Admin 1 data (v5.1.1, public domain), projected at
// true aspect ratio; the 13 communities sit at their published
// lat/lon. The engine below is the approved prototype's generator:
// scenarios are placed per region, each community's weather role is
// derived from the drawn geometry, and keys are recomputed from the
// scenario, so the map, the question and the key always agree.

var S6M_INK="#17352a", S6M_BLUE="#2456a6", S6M_RED="#c0392b", S6M_ISO="#7d94a6", S6M_LAND="#e9f2e4";
var S6M_COMPASS=["N","NE","E","SE","S","SW","W","NW"];
var S6M_PATHS = ["M126.4,16.1 L131.4,19.3 L122.8,16.7 L118.8,19.7 L125.5,18.0 L128.7,19.7 L125.2,23.1 L127.3,22.9 L130.2,20.5 L130.9,20.8 L129.8,22.0 L131.4,23.4 L127.5,26.4 L128.7,27.9 L123.0,28.8 L116.9,32.2 L116.6,33.5 L124.5,29.4 L129.1,29.1 L131.5,25.6 L131.6,28.2 L130.7,27.9 L130.3,28.8 L131.7,30.5 L131.0,31.9 L126.1,32.1 L130.2,33.5 L130.7,35.8 L126.8,38.0 L131.8,36.6 L133.9,32.8 L136.7,32.8 L134.0,32.1 L133.3,29.4 L138.1,30.9 L139.2,33.5 L135.0,34.6 L134.2,35.7 L136.5,35.8 L138.1,37.3 L135.5,39.5 L140.0,37.7 L137.7,44.7 L135.5,44.2 L135.3,45.5 L139.2,49.9 L145.5,49.3 L146.1,49.6 L145.2,51.0 L146.8,51.4 L143.1,52.0 L140.1,58.9 L142.9,56.5 L143.9,53.1 L148.7,53.8 L148.3,55.3 L146.1,56.2 L144.8,59.5 L148.4,55.9 L152.0,57.3 L153.3,58.8 L151.1,64.1 L144.2,64.3 L142.2,66.0 L150.7,66.7 L152.6,65.9 L152.1,67.1 L153.9,67.1 L151.7,72.8 L150.0,73.8 L153.2,72.7 L155.9,67.1 L159.9,68.2 L160.2,69.5 L159.4,73.0 L156.6,75.3 L159.5,75.1 L163.7,71.3 L165.0,71.9 L162.7,73.8 L162.2,76.6 L164.8,75.1 L165.6,76.3 L162.9,80.5 L158.2,83.0 L152.7,84.2 L145.1,82.8 L142.9,86.1 L146.0,83.8 L147.7,83.8 L147.0,85.6 L148.1,89.2 L148.9,89.1 L148.5,85.3 L150.5,84.6 L152.8,86.1 L155.5,85.0 L159.8,85.1 L162.3,83.2 L163.6,83.6 L164.8,81.5 L165.9,81.4 L168.2,82.0 L168.0,83.1 L173.3,83.7 L172.3,85.5 L166.3,85.3 L170.3,86.8 L167.5,90.2 L171.6,87.9 L172.1,89.1 L170.0,90.2 L172.3,91.3 L166.8,94.7 L171.2,94.8 L172.1,93.5 L171.7,96.4 L172.5,96.6 L174.6,92.8 L177.2,92.7 L178.1,93.5 L176.0,94.7 L180.2,96.7 L180.6,100.6 L176.2,102.9 L182.0,102.6 L182.9,104.2 L179.9,109.1 L175.1,111.1 L172.1,114.1 L165.4,114.4 L162.9,113.0 L161.9,114.8 L160.2,115.5 L165.2,114.8 L166.3,116.3 L157.8,124.9 L163.6,121.5 L168.9,115.9 L172.9,115.5 L174.8,116.7 L172.3,121.5 L175.6,117.0 L177.4,118.2 L179.8,116.0 L183.6,115.9 L184.5,114.4 L184.9,116.6 L186.3,114.5 L191.9,114.1 L192.5,115.5 L189.3,119.0 L190.5,121.3 L190.4,124.7 L187.1,126.7 L182.6,126.9 L180.8,129.9 L181.5,130.5 L183.7,127.5 L187.9,127.7 L188.9,126.8 L191.7,128.7 L190.0,131.4 L175.1,133.1 L177.4,133.9 L171.0,137.8 L173.2,137.9 L172.1,140.0 L166.3,142.4 L173.7,141.3 L174.6,138.4 L178.7,136.3 L180.2,134.3 L183.3,133.5 L183.1,134.8 L186.1,134.7 L187.3,133.7 L189.4,134.8 L191.8,132.5 L192.7,134.5 L194.1,132.0 L195.8,131.6 L196.1,132.4 L193.5,135.9 L193.9,138.3 L195.6,135.7 L198.6,135.4 L198.8,136.3 L196.9,136.8 L198.3,137.6 L198.1,138.7 L200.3,138.0 L201.0,139.8 L198.3,141.7 L193.3,141.2 L188.6,145.0 L192.4,143.2 L197.1,143.5 L197.1,148.6 L199.9,142.4 L199.7,146.2 L200.4,146.5 L201.9,143.9 L204.3,146.5 L206.5,142.7 L208.5,144.4 L209.1,147.0 L206.5,150.6 L207.3,152.6 L211.0,153.4 L212.9,157.4 L212.3,158.5 L214.8,159.4 L215.1,161.3 L208.7,164.3 L208.3,166.5 L202.2,166.7 L199.6,171.1 L194.0,168.3 L193.0,168.2 L193.4,169.0 L198.6,172.6 L205.9,170.4 L210.2,171.1 L214.6,173.4 L217.8,176.0 L213.7,176.0 L215.6,177.3 L215.3,180.9 L210.5,182.0 L210.9,182.7 L215.2,184.5 L215.8,186.7 L218.5,185.3 L218.5,187.5 L223.0,183.3 L224.0,183.5 L221.4,187.4 L229.0,187.5 L232.5,190.2 L232.1,193.0 L233.2,198.4 L231.6,196.5 L228.0,197.1 L223.2,202.3 L222.5,206.4 L214.5,207.2 L215.1,212.2 L215.8,210.1 L217.3,209.2 L221.5,210.7 L220.2,212.1 L217.3,211.8 L218.3,213.3 L222.3,214.7 L222.6,216.2 L221.7,216.6 L214.5,215.4 L213.7,214.8 L214.4,213.5 L211.8,214.2 L194.4,207.7 L202.1,205.3 L209.8,205.5 L208.3,204.6 L199.9,204.3 L197.8,205.1 L194.7,203.9 L191.6,207.0 L207.9,215.0 L214.1,216.3 L203.1,216.6 L211.2,218.4 L215.6,218.1 L219.0,219.7 L220.9,219.1 L222.9,221.5 L222.4,223.0 L219.4,224.0 L210.0,222.8 L208.4,224.1 L212.3,223.9 L212.8,225.2 L206.3,225.6 L208.5,227.0 L212.1,227.4 L212.8,226.3 L214.5,227.9 L217.5,228.4 L218.3,229.0 L216.4,229.3 L217.0,229.9 L219.4,231.9 L220.8,231.6 L219.9,232.3 L220.6,232.8 L223.3,232.7 L224.5,235.0 L219.0,233.4 L217.4,233.8 L218.0,234.2 L222.6,235.3 L219.7,236.5 L216.9,235.7 L219.4,235.0 L217.0,234.2 L212.4,234.8 L210.0,233.6 L208.6,234.2 L209.0,234.9 L213.4,238.6 L215.2,237.7 L219.2,237.9 L218.7,239.0 L224.7,238.2 L226.4,239.5 L233.2,238.3 L233.6,240.7 L231.7,241.2 L231.1,243.2 L233.1,242.4 L233.4,244.4 L229.5,247.2 L234.1,246.7 L236.9,248.0 L233.9,248.4 L235.7,249.1 L229.1,248.8 L227.9,249.9 L231.9,250.6 L231.6,251.7 L229.3,250.3 L231.3,252.6 L236.0,252.1 L238.0,253.2 L238.9,251.7 L240.1,251.9 L242.4,254.3 L242.2,256.2 L239.0,255.9 L238.3,257.0 L241.5,258.7 L246.6,257.5 L253.3,258.6 L253.9,259.9 L252.8,262.3 L250.9,263.7 L246.5,263.7 L245.8,264.0 L246.7,265.1 L253.2,264.8 L256.4,259.9 L258.1,260.2 L257.3,262.2 L258.5,266.3 L256.3,268.0 L257.2,270.0 L255.5,274.1 L258.1,270.7 L261.3,261.1 L264.1,262.6 L264.9,261.8 L265.8,262.9 L267.1,262.3 L267.2,263.5 L265.4,265.5 L265.7,267.5 L261.8,268.9 L260.7,271.3 L260.5,272.6 L262.5,270.5 L263.8,270.3 L264.9,271.5 L263.1,277.5 L266.9,273.1 L267.6,273.5 L267.1,275.5 L268.1,276.0 L267.9,277.1 L266.8,276.8 L263.1,280.5 L263.4,283.0 L262.2,285.7 L267.3,277.9 L268.1,278.2 L266.1,281.2 L267.2,280.1 L268.8,280.9 L268.6,278.8 L269.8,277.4 L271.6,278.2 L271.8,281.6 L266.2,283.6 L264.8,288.9 L262.6,288.7 L261.5,290.1 L260.3,293.7 L257.8,295.7 L261.8,292.5 L263.0,292.0 L263.8,292.8 L265.0,290.8 L266.3,291.3 L262.6,294.6 L261.0,298.3 L255.7,302.1 L255.3,305.1 L259.6,300.2 L262.4,298.7 L263.0,296.4 L265.8,295.7 L268.7,292.1 L271.2,291.4 L273.2,289.0 L271.8,294.2 L276.7,290.0 L277.6,289.8 L277.3,290.6 L272.0,299.5 L269.9,300.1 L268.4,303.6 L275.0,297.2 L277.6,292.0 L281.2,291.6 L281.1,290.5 L283.5,288.0 L285.8,286.8 L286.3,289.4 L287.2,288.9 L287.7,289.9 L286.5,292.8 L287.2,293.9 L282.0,296.6 L279.2,296.4 L279.5,298.5 L281.0,296.9 L282.8,296.8 L282.8,298.3 L285.0,298.7 L287.2,296.6 L290.3,297.6 L293.8,295.2 L294.1,293.2 L295.2,294.2 L295.2,297.2 L297.4,297.1 L294.3,301.7 L287.2,306.6 L287.3,308.3 L283.4,311.7 L283.3,313.3 L284.4,313.5 L283.1,316.3 L280.1,318.1 L280.9,318.8 L285.3,316.5 L285.2,311.6 L290.9,307.7 L296.8,301.5 L298.0,301.7 L298.0,303.2 L302.8,293.5 L304.6,293.0 L304.4,295.7 L306.5,291.9 L307.7,294.2 L307.1,296.4 L298.9,304.6 L299.0,306.0 L303.0,303.2 L304.3,300.3 L305.8,299.5 L306.7,300.8 L307.6,297.9 L308.5,298.6 L308.3,300.6 L309.7,296.8 L310.9,296.0 L312.0,298.3 L313.4,297.7 L310.4,304.9 L312.3,303.8 L315.5,307.3 L311.3,310.7 L313.2,310.7 L315.0,309.1 L315.7,310.4 L314.7,313.1 L318.6,312.6 L320.2,315.6 L321.5,313.0 L323.5,315.2 L328.1,315.5 L326.5,317.4 L330.7,317.0 L331.2,318.8 L332.4,318.6 L332.4,316.0 L338.6,315.9 L340.0,318.9 L344.6,318.8 L345.7,320.3 L347.3,318.9 L349.9,318.7 L352.7,322.3 L354.5,321.7 L355.9,324.6 L362.6,323.4 L365.1,325.6 L364.9,326.7 L367.2,327.2 L367.1,328.4 L364.4,328.9 L366.3,330.6 L365.1,332.5 L355.2,333.4 L364.9,334.2 L361.1,334.6 L361.1,336.2 L357.7,338.4 L350.5,338.6 L349.4,337.9 L339.1,339.8 L336.6,342.4 L342.1,341.2 L337.1,343.5 L337.5,345.3 L329.7,346.6 L321.0,351.4 L315.9,351.3 L298.5,356.6 L294.6,355.8 L292.4,356.5 L294.7,359.2 L301.7,358.3 L319.6,352.5 L322.0,352.5 L327.2,348.7 L330.1,348.4 L332.1,346.4 L332.9,346.9 L324.4,356.9 L321.7,357.5 L316.6,356.6 L310.4,357.6 L314.5,358.4 L312.7,360.8 L304.6,363.1 L295.9,368.6 L283.6,367.7 L282.4,368.9 L284.6,369.4 L284.3,370.5 L276.2,372.2 L273.9,371.1 L277.8,375.2 L275.2,375.6 L274.6,380.1 L275.9,382.9 L273.8,384.9 L273.3,383.5 L267.0,379.7 L265.3,377.4 L251.4,371.7 L249.5,368.3 L248.8,368.5 L249.4,370.4 L247.0,374.1 L247.5,374.8 L250.3,374.1 L257.0,375.4 L263.5,378.5 L269.1,383.1 L276.7,386.6 L277.1,389.8 L273.9,388.6 L266.7,392.9 L266.1,394.6 L264.7,393.8 L265.5,395.4 L271.5,394.4 L272.2,395.4 L264.2,399.1 L268.2,398.9 L272.6,397.1 L274.0,398.7 L274.9,398.3 L275.3,397.0 L273.6,396.5 L273.5,395.6 L277.3,394.2 L281.7,388.6 L282.5,389.4 L282.6,387.2 L285.6,387.5 L283.0,386.5 L282.4,384.4 L286.5,385.2 L291.5,384.7 L294.7,383.5 L299.5,378.2 L300.8,377.9 L301.2,376.3 L302.8,377.5 L304.5,376.0 L305.9,377.1 L309.3,376.3 L309.6,374.5 L311.1,374.8 L311.6,372.9 L310.2,372.6 L309.5,370.4 L315.9,364.9 L317.2,362.2 L323.3,360.8 L335.7,355.7 L338.0,355.8 L341.1,354.0 L352.2,355.4 L350.4,353.7 L347.0,353.8 L340.3,351.6 L334.6,354.2 L331.5,351.6 L331.7,350.4 L333.4,347.9 L336.9,347.9 L338.7,346.2 L345.0,346.2 L350.0,348.2 L353.2,347.6 L353.1,348.5 L358.7,349.1 L358.2,350.2 L363.3,348.4 L365.8,350.9 L365.6,352.1 L367.0,351.7 L367.4,355.6 L370.1,360.5 L373.6,361.9 L374.1,362.9 L371.6,363.1 L371.5,364.9 L376.4,368.9 L374.3,368.9 L375.3,369.9 L373.7,371.7 L374.8,373.3 L363.6,378.4 L360.5,381.6 L364.0,379.7 L363.7,381.2 L366.3,380.7 L368.3,381.9 L367.4,384.1 L368.7,384.6 L368.6,386.8 L366.3,390.1 L369.5,389.8 L369.1,388.2 L374.4,383.8 L374.0,382.6 L373.4,383.1 L374.6,381.7 L374.5,379.9 L376.4,379.0 L376.6,377.4 L379.5,374.1 L385.8,374.5 L388.5,372.8 L392.5,374.8 L391.3,373.3 L391.7,371.8 L392.5,372.5 L396.4,370.7 L398.7,374.1 L394.2,375.0 L392.5,376.7 L388.7,376.9 L398.0,380.1 L400.8,379.1 L403.7,380.8 L401.5,380.8 L400.7,381.2 L401.4,381.6 L407.1,381.2 L411.2,382.1 L413.1,383.8 L411.9,386.3 L410.1,384.0 L403.6,383.6 L410.7,387.7 L411.3,390.1 L413.6,391.3 L411.1,393.5 L415.0,391.9 L417.3,393.5 L416.1,394.6 L418.6,395.2 L415.4,396.9 L418.5,397.4 L418.9,398.5 L417.0,400.2 L418.8,401.0 L421.0,399.8 L419.3,402.5 L417.7,402.0 L420.9,405.8 L418.2,408.4 L414.3,407.3 L416.6,409.5 L414.8,412.3 L410.5,411.4 L406.9,412.2 L409.7,412.5 L407.9,414.4 L408.3,415.2 L410.7,413.5 L415.7,414.6 L416.3,415.9 L415.4,416.2 L418.0,417.9 L419.1,422.4 L413.2,423.9 L412.5,424.8 L415.0,424.8 L413.3,425.8 L407.0,423.6 L407.9,425.3 L411.2,427.1 L411.5,428.9 L413.6,430.8 L419.9,431.1 L421.2,432.6 L419.8,433.8 L420.7,434.1 L419.1,435.6 L409.2,432.1 L408.3,433.0 L411.9,433.2 L413.2,434.5 L410.8,436.7 L412.9,437.8 L408.5,437.1 L405.1,438.7 L402.4,437.0 L395.7,435.6 L403.5,438.8 L411.1,438.5 L412.4,440.1 L418.2,439.7 L417.7,441.2 L421.2,441.3 L420.5,443.7 L424.3,444.0 L424.4,447.5 L423.5,448.7 L421.0,447.1 L418.9,447.2 L420.1,449.7 L405.8,443.8 L408.5,446.4 L411.6,446.8 L414.3,449.3 L418.4,450.2 L417.3,451.6 L418.5,451.4 L420.3,452.8 L422.2,452.0 L419.3,455.0 L422.3,454.3 L425.3,456.2 L420.1,456.5 L422.8,458.0 L423.0,462.1 L422.1,463.2 L419.1,463.6 L420.5,465.1 L418.8,466.9 L416.2,467.8 L413.6,467.0 L415.9,469.8 L415.3,471.7 L408.5,475.6 L404.6,479.7 L400.7,480.2 L398.7,482.7 L397.3,482.2 L396.5,484.2 L393.0,486.8 L389.6,487.3 L388.7,491.1 L386.9,492.0 L383.6,496.7 L381.4,495.3 L380.0,499.4 L375.5,499.8 L375.5,468.2 L153.0,468.2 L150.2,464.4 L155.2,466.2 L156.3,465.4 L153.8,455.7 L151.5,452.3 L152.6,450.6 L145.1,448.9 L141.5,442.4 L144.3,437.8 L148.4,435.0 L165.0,432.7 L163.0,429.2 L157.7,426.2 L157.2,421.3 L153.6,425.8 L140.6,429.0 L138.6,431.4 L138.7,435.7 L137.8,437.0 L139.4,441.5 L139.9,447.1 L136.8,453.7 L139.0,461.0 L138.4,461.9 L137.1,461.2 L135.7,461.9 L135.1,466.0 L136.3,469.2 L134.9,470.0 L132.9,467.5 L132.1,470.0 L133.0,478.0 L134.8,482.3 L132.6,486.2 L126.4,490.4 L118.3,481.0 L115.5,480.4 L113.4,481.2 L113.3,482.9 L112.1,483.2 L109.6,481.2 L108.0,481.7 L104.5,480.4 L104.5,477.8 L101.4,475.4 L99.3,478.0 L97.5,473.7 L98.6,470.9 L98.0,469.0 L96.8,469.0 L93.9,462.8 L92.2,466.4 L90.1,466.4 L88.5,468.8 L87.8,466.8 L88.7,462.3 L86.2,463.4 L83.0,462.3 L80.4,463.8 L79.1,463.0 L77.4,464.9 L74.2,463.2 L74.5,458.9 L70.6,456.1 L67.6,451.4 L67.0,452.5 L68.3,459.7 L67.0,461.0 L64.6,460.4 L61.0,449.9 L62.5,447.7 L65.4,448.6 L63.6,432.9 L64.6,431.8 L67.5,434.9 L63.7,422.2 L64.0,420.7 L67.5,422.0 L66.6,417.2 L64.9,413.6 L62.9,411.7 L61.8,412.1 L60.1,416.0 L56.2,417.2 L55.1,424.8 L51.3,426.5 L51.3,431.2 L48.6,428.4 L48.1,432.1 L45.3,428.0 L42.2,426.0 L41.5,420.5 L39.1,421.5 L38.1,423.5 L33.4,420.9 L32.0,418.3 L30.7,408.0 L33.6,405.2 L35.5,404.6 L39.6,407.0 L41.9,407.0 L42.0,409.7 L43.7,409.3 L44.9,397.7 L43.3,394.5 L44.1,392.8 L47.3,391.1 L42.6,385.7 L32.8,382.9 L30.2,379.1 L29.8,376.0 L23.6,371.1 L26.4,369.4 L26.1,368.1 L23.6,367.0 L23.0,363.4 L16.5,357.4 L17.6,352.4 L22.1,349.0 L20.4,342.6 L18.6,340.6 L18.5,336.1 L22.4,332.9 L23.3,333.7 L26.5,332.7 L26.9,326.9 L34.6,332.9 L35.8,331.2 L34.8,328.2 L38.4,325.8 L40.7,322.2 L40.7,319.4 L34.7,313.8 L29.4,305.0 L28.7,302.1 L29.9,300.5 L31.6,300.0 L34.4,301.3 L33.2,304.0 L42.7,310.5 L45.7,315.8 L50.8,318.7 L53.6,319.0 L52.9,317.1 L55.6,316.8 L56.8,315.5 L52.7,308.2 L52.7,307.0 L55.0,305.7 L51.6,299.2 L52.2,295.5 L54.0,293.9 L49.1,287.6 L49.2,286.6 L51.3,286.4 L53.7,288.1 L54.4,290.8 L58.4,291.8 L68.6,304.9 L72.6,306.7 L75.8,309.7 L78.1,308.8 L82.0,309.9 L83.2,314.8 L87.8,320.4 L89.7,318.5 L92.4,319.8 L94.6,319.5 L95.7,318.7 L94.8,313.4 L100.7,314.3 L103.2,312.9 L105.2,308.7 L107.2,307.2 L112.6,308.7 L115.8,313.0 L118.0,313.8 L118.8,314.8 L118.5,319.1 L124.9,319.7 L128.8,316.0 L131.0,316.3 L138.1,320.6 L140.4,324.9 L142.5,326.2 L147.6,326.5 L150.8,324.4 L152.9,325.3 L153.3,324.1 L147.4,316.7 L150.1,314.1 L149.4,311.4 L150.4,308.1 L157.4,310.2 L158.4,306.0 L158.0,298.3 L159.8,294.3 L163.7,292.6 L164.0,291.1 L159.3,292.5 L156.1,291.5 L155.6,290.1 L159.6,288.1 L158.3,286.4 L166.2,285.2 L166.7,283.7 L166.4,282.4 L156.2,281.7 L153.0,280.9 L152.0,279.7 L151.9,278.5 L154.7,276.6 L155.3,270.9 L154.9,269.4 L152.6,269.2 L154.4,262.6 L152.2,261.7 L149.5,255.1 L154.6,253.6 L162.8,249.2 L157.4,249.4 L154.1,247.8 L150.8,248.1 L148.3,246.1 L149.5,244.3 L148.8,243.7 L143.8,246.6 L143.8,241.9 L148.0,239.8 L148.3,238.6 L146.1,236.6 L141.1,236.1 L139.6,233.9 L140.6,230.0 L138.5,227.2 L145.5,227.6 L148.3,226.5 L146.0,224.1 L145.8,220.0 L143.7,218.3 L140.0,211.8 L141.4,208.7 L144.4,207.5 L144.3,203.9 L148.5,202.6 L147.0,199.4 L148.7,196.4 L148.3,192.7 L151.1,190.5 L151.2,186.8 L152.8,183.6 L151.8,181.7 L150.2,181.0 L149.2,185.5 L148.6,182.4 L149.6,178.3 L154.0,175.0 L152.1,170.8 L152.1,165.2 L153.2,163.1 L156.3,161.2 L158.1,157.4 L157.2,155.7 L156.0,156.2 L154.4,160.1 L151.9,156.2 L150.3,158.5 L149.3,156.6 L147.8,156.2 L146.2,152.4 L143.8,151.7 L143.6,153.6 L142.4,154.2 L137.0,142.8 L136.8,139.1 L129.9,137.5 L131.1,131.3 L137.2,128.6 L138.9,122.6 L142.5,121.3 L144.9,117.9 L148.7,117.7 L150.2,115.7 L147.9,110.7 L144.0,112.8 L141.6,111.5 L141.0,108.1 L142.2,105.1 L148.2,103.2 L158.5,102.6 L161.5,100.2 L158.5,96.1 L152.2,93.7 L149.5,96.4 L144.8,96.7 L138.9,100.7 L135.4,99.0 L135.5,95.3 L133.8,93.4 L125.1,93.2 L120.7,90.2 L116.6,91.9 L114.6,90.6 L116.0,89.5 L115.2,87.4 L116.6,85.1 L118.9,83.6 L129.5,88.0 L134.4,86.7 L132.5,83.5 L128.5,82.3 L126.3,76.5 L127.2,73.5 L126.2,70.9 L127.2,68.5 L126.2,66.8 L127.9,65.3 L127.3,63.7 L132.3,60.7 L132.5,59.6 L131.6,58.6 L129.0,58.5 L120.7,62.8 L118.8,61.3 L118.3,59.1 L114.2,56.4 L113.9,54.2 L114.5,51.0 L118.2,49.0 L116.9,42.5 L119.1,41.2 L118.4,39.2 L121.7,39.0 L122.2,37.2 L121.1,35.4 L115.8,34.4 L113.9,30.1 L114.8,29.4 L118.0,30.3 L120.5,29.2 L119.3,27.1 L124.1,26.2 L122.9,23.2 L119.1,23.2 L117.0,21.9 L115.4,19.8 L115.9,18.3 L118.6,16.9 L126.4,16.1 Z", "M475.4,705.4 L474.3,711.3 L471.3,718.1 L467.7,718.4 L472.2,711.0 L471.5,709.6 L473.8,706.5 L473.8,708.3 L475.3,703.9 L475.4,705.4 Z", "M415.0,703.5 L415.0,705.6 L416.6,706.8 L415.7,707.3 L408.8,705.7 L409.7,704.1 L415.0,703.5 Z", "M494.0,675.5 L494.8,674.6 L495.8,675.7 L494.5,680.0 L495.2,680.0 L494.1,681.4 L492.3,681.4 L483.7,680.1 L481.8,674.6 L484.8,676.6 L487.2,676.3 L490.3,677.7 L494.0,675.5 Z", "M449.9,601.2 L449.8,599.1 L451.5,598.6 L453.3,599.0 L452.9,600.8 L455.0,601.2 L457.0,600.0 L458.3,597.0 L458.9,597.9 L461.4,595.5 L461.2,599.6 L455.4,602.4 L454.6,604.6 L450.1,604.6 L452.5,603.4 L449.9,601.2 Z", "M470.2,600.1 L469.2,594.9 L471.0,594.6 L469.9,592.7 L471.3,591.9 L472.9,593.1 L473.1,594.6 L473.3,591.9 L474.9,591.6 L474.5,590.4 L476.4,590.6 L480.0,596.0 L478.5,595.7 L470.2,600.1 Z", "M428.9,533.2 L430.8,533.7 L428.4,537.8 L426.5,539.0 L424.4,537.7 L425.2,533.9 L426.0,534.9 L428.9,533.2 Z", "M525.5,711.7 L525.5,713.9 L523.4,715.0 L524.6,716.5 L521.8,722.9 L519.7,723.6 L521.1,724.0 L519.3,725.5 L517.5,734.8 L515.1,735.6 L518.1,736.5 L517.2,737.1 L517.9,738.9 L516.6,740.6 L517.0,743.0 L515.0,751.7 L512.0,754.7 L510.8,758.5 L508.3,760.5 L506.6,760.6 L504.5,757.6 L504.1,754.5 L502.2,757.0 L501.4,755.7 L500.0,757.6 L501.1,754.5 L498.0,758.6 L494.5,761.1 L492.2,759.1 L491.7,756.1 L492.9,750.5 L494.8,747.0 L496.8,745.6 L494.8,746.6 L491.4,751.2 L493.0,745.5 L495.6,743.4 L495.6,742.3 L494.0,743.4 L494.0,741.5 L492.6,742.9 L492.9,741.1 L491.5,741.1 L493.5,735.9 L496.3,733.0 L495.5,732.5 L495.6,731.1 L493.9,731.8 L494.3,729.2 L492.4,733.8 L491.3,734.4 L492.0,731.8 L491.3,732.3 L489.4,737.0 L487.3,738.2 L485.6,742.4 L483.9,743.4 L481.3,748.1 L476.2,751.2 L473.2,749.7 L473.3,744.3 L479.2,727.6 L481.8,727.6 L479.9,726.0 L479.6,723.1 L482.1,723.3 L483.7,720.7 L482.4,720.6 L483.1,719.0 L486.0,717.3 L484.6,716.1 L482.8,716.8 L482.1,715.6 L483.3,712.2 L483.1,707.7 L481.5,705.8 L479.3,695.7 L477.5,696.8 L476.8,692.7 L475.3,695.3 L473.8,692.7 L470.6,691.2 L472.9,693.0 L472.9,695.0 L470.1,702.3 L468.5,701.7 L468.6,705.1 L464.2,713.2 L466.0,715.8 L464.4,717.3 L464.6,715.9 L463.9,715.8 L462.6,718.4 L463.7,718.4 L462.5,719.5 L459.2,721.1 L458.9,720.3 L464.9,710.1 L465.5,707.2 L459.3,718.0 L457.2,719.9 L456.8,718.4 L455.7,721.0 L455.0,719.9 L453.7,720.4 L453.6,719.5 L452.0,720.3 L453.1,717.3 L451.7,719.9 L451.4,717.5 L445.1,727.3 L445.1,730.9 L443.5,731.8 L443.0,729.1 L441.4,731.1 L443.2,731.7 L442.8,737.1 L440.8,739.7 L440.2,736.7 L439.4,736.5 L439.5,740.3 L438.3,743.8 L436.5,745.4 L433.6,745.3 L433.9,747.2 L433.1,747.5 L430.8,747.1 L430.4,744.1 L428.4,744.6 L428.3,743.4 L427.5,745.7 L426.5,745.5 L423.6,747.8 L417.4,747.4 L413.5,744.8 L413.1,742.0 L416.8,736.2 L420.5,734.4 L423.0,735.2 L429.7,732.7 L430.5,730.5 L435.9,725.8 L437.4,717.9 L439.8,715.3 L447.5,712.8 L447.6,711.5 L450.9,709.8 L451.3,708.3 L450.1,708.7 L451.3,706.8 L456.1,703.8 L453.6,703.8 L453.8,703.1 L449.6,706.6 L443.0,707.6 L448.1,697.5 L441.6,708.6 L440.9,707.6 L441.6,704.2 L439.5,705.7 L435.2,703.8 L433.8,704.7 L433.7,700.5 L432.9,702.4 L431.7,701.2 L430.2,706.2 L432.0,705.8 L432.7,706.8 L431.5,708.3 L432.9,707.9 L432.3,713.0 L431.3,714.7 L428.5,715.0 L426.5,718.4 L426.2,715.4 L423.7,716.5 L426.2,712.4 L424.6,710.7 L424.1,711.7 L425.1,711.7 L423.7,713.6 L422.1,712.8 L422.6,713.9 L420.0,715.4 L420.7,710.9 L419.0,715.2 L417.3,714.3 L415.2,716.5 L420.9,708.3 L408.4,714.9 L406.8,712.9 L407.4,712.0 L415.4,709.4 L424.9,703.5 L423.2,703.4 L417.7,706.5 L415.3,704.5 L415.7,702.3 L418.2,700.1 L418.6,694.6 L421.2,690.0 L419.8,688.2 L417.1,697.3 L412.8,699.4 L410.5,702.3 L408.7,702.0 L410.6,697.9 L409.1,699.0 L407.4,694.5 L408.0,699.2 L406.7,701.2 L407.9,702.4 L406.0,703.5 L407.1,705.4 L406.4,706.0 L405.3,704.6 L404.6,705.9 L402.3,706.1 L402.1,699.4 L401.2,706.8 L389.9,706.2 L389.0,706.5 L391.1,708.3 L389.8,708.9 L387.2,705.7 L386.7,706.5 L388.8,709.4 L385.9,711.5 L383.9,711.4 L383.9,710.2 L382.5,710.5 L379.5,708.4 L374.0,709.2 L373.2,705.7 L372.0,708.0 L368.4,708.6 L367.8,705.4 L362.0,705.9 L361.2,704.9 L357.9,707.6 L354.3,704.6 L353.2,706.8 L349.9,704.6 L348.1,704.9 L349.3,702.4 L346.9,703.7 L344.0,702.3 L342.9,703.6 L343.1,702.4 L342.1,702.5 L337.8,704.6 L335.6,703.6 L334.0,705.4 L333.5,704.2 L334.9,700.7 L336.6,699.4 L333.7,700.1 L331.1,705.7 L329.6,704.8 L328.3,705.4 L327.6,704.1 L327.7,704.9 L325.2,706.6 L323.7,706.2 L321.8,707.6 L314.5,707.6 L313.1,708.7 L306.9,709.8 L304.2,709.1 L301.5,706.5 L302.4,699.0 L301.0,698.2 L298.4,690.8 L301.1,689.5 L306.2,682.7 L312.9,678.2 L314.9,675.0 L321.1,669.3 L323.0,665.0 L326.3,661.9 L328.8,661.3 L325.7,663.9 L329.5,662.1 L331.8,658.8 L336.3,657.5 L335.0,656.8 L330.9,658.7 L330.4,658.0 L327.3,658.0 L325.3,656.1 L321.8,655.7 L317.3,657.3 L309.2,657.9 L303.1,660.2 L304.3,656.5 L319.6,643.4 L314.6,649.0 L313.2,652.4 L315.2,654.0 L315.5,655.7 L317.0,653.4 L316.9,651.3 L318.1,654.8 L321.5,655.0 L323.0,646.4 L327.1,638.4 L328.6,631.1 L333.0,623.3 L333.8,624.3 L332.9,625.5 L333.8,625.5 L333.4,628.1 L338.2,627.4 L340.5,628.9 L343.1,632.6 L349.3,633.0 L343.8,631.7 L341.8,629.4 L340.8,624.6 L348.3,624.4 L350.4,621.4 L347.4,623.2 L346.4,622.4 L347.9,621.0 L342.7,623.5 L342.0,621.5 L344.9,621.8 L347.9,618.0 L344.2,619.6 L338.9,618.2 L337.5,616.0 L337.7,611.3 L340.8,605.1 L345.3,600.9 L348.1,602.5 L348.8,607.6 L349.7,608.0 L348.9,605.7 L349.7,603.9 L355.4,606.3 L352.2,603.7 L351.3,600.9 L350.3,602.7 L349.5,602.5 L347.3,598.0 L347.1,594.5 L358.5,568.0 L361.2,557.0 L367.0,544.0 L368.2,543.4 L372.3,544.5 L373.7,543.0 L369.7,543.1 L370.9,542.3 L370.4,541.6 L368.9,541.7 L368.1,539.6 L365.6,538.5 L373.4,536.0 L376.6,533.4 L379.9,527.4 L381.4,527.0 L379.1,525.4 L380.3,524.4 L377.8,523.7 L375.9,521.4 L378.6,521.4 L379.6,523.3 L382.3,521.6 L381.6,520.2 L379.6,519.6 L382.2,519.3 L383.5,516.4 L385.8,515.1 L385.3,512.1 L387.4,511.7 L385.8,509.5 L388.3,505.2 L395.9,500.2 L399.2,499.4 L401.9,497.1 L409.5,493.4 L416.0,488.4 L416.9,489.2 L418.4,488.6 L416.6,491.5 L416.4,492.5 L417.7,492.3 L416.7,495.6 L420.7,495.3 L425.5,496.4 L423.7,495.8 L422.9,493.3 L421.2,492.4 L421.6,491.2 L421.7,492.3 L424.8,489.4 L424.2,490.3 L425.5,491.7 L428.7,489.7 L430.0,491.1 L431.7,490.6 L432.4,491.9 L432.0,492.6 L430.1,491.9 L431.5,493.3 L430.7,495.3 L428.1,494.9 L429.8,496.7 L430.8,496.5 L430.6,497.4 L429.2,502.0 L427.0,501.4 L427.3,503.5 L425.5,503.5 L426.0,505.8 L419.0,503.4 L416.2,503.9 L414.1,502.4 L414.5,503.5 L413.6,503.7 L411.3,501.7 L411.1,503.1 L409.5,502.4 L409.2,505.0 L411.7,505.8 L412.0,507.6 L410.8,508.0 L412.0,509.1 L409.9,509.9 L411.8,510.7 L413.6,513.9 L414.3,514.0 L413.8,511.7 L417.5,510.0 L420.4,510.8 L421.9,512.6 L421.4,518.1 L419.8,519.6 L419.0,518.8 L420.0,520.7 L418.0,524.1 L418.6,526.3 L417.5,525.1 L416.9,526.2 L416.8,527.8 L417.7,527.8 L416.6,530.0 L416.1,528.2 L415.0,528.9 L409.8,537.8 L409.0,537.5 L409.5,535.6 L408.5,536.0 L407.9,534.9 L409.0,527.8 L407.0,529.2 L407.0,537.8 L409.1,540.6 L405.1,545.3 L404.1,548.3 L401.6,548.3 L403.5,549.5 L398.7,556.5 L397.3,555.4 L395.7,555.7 L398.1,557.3 L397.6,560.5 L394.9,566.3 L391.7,569.9 L389.9,569.9 L390.8,571.6 L388.1,574.8 L386.4,579.7 L386.2,581.5 L388.3,579.8 L386.7,586.3 L382.1,590.4 L386.2,591.8 L383.7,601.6 L393.8,585.3 L396.8,582.6 L398.2,585.4 L398.1,582.3 L398.9,581.5 L400.3,582.6 L399.6,579.9 L401.8,574.9 L403.4,573.8 L404.4,571.2 L408.5,568.4 L408.3,569.6 L409.3,569.8 L410.4,572.5 L406.0,581.1 L412.1,575.3 L412.7,576.2 L411.3,578.1 L412.3,578.6 L413.8,574.8 L417.0,576.1 L421.0,580.7 L422.1,580.6 L423.6,578.3 L426.5,578.5 L429.5,576.2 L430.4,579.1 L429.4,581.4 L426.7,582.4 L422.0,586.7 L413.7,591.1 L412.4,590.5 L412.3,591.9 L407.1,597.5 L406.9,600.2 L409.2,596.8 L413.5,593.2 L416.1,592.8 L413.8,594.6 L415.9,593.4 L418.0,593.8 L414.5,598.3 L416.6,599.0 L415.8,600.8 L409.9,604.7 L408.1,608.1 L414.1,604.3 L418.4,603.0 L421.9,605.6 L419.6,606.9 L423.2,605.7 L422.6,608.3 L423.5,608.3 L423.9,610.6 L426.5,605.8 L428.5,604.6 L426.9,611.7 L429.7,605.3 L430.1,606.4 L431.1,604.6 L433.6,603.9 L433.3,604.6 L434.3,604.6 L431.5,608.3 L435.4,606.9 L431.1,612.1 L432.9,611.3 L433.1,613.2 L434.8,609.5 L435.5,610.3 L436.3,609.6 L436.1,611.2 L434.5,612.1 L435.4,614.3 L435.7,612.6 L438.1,610.2 L435.4,602.4 L437.3,601.6 L439.3,603.9 L438.9,602.4 L441.4,602.0 L441.7,606.1 L438.4,611.4 L438.5,617.1 L433.7,622.1 L435.2,622.9 L434.5,624.8 L435.5,625.9 L433.1,628.9 L437.3,627.1 L439.8,624.8 L436.7,625.7 L437.5,621.0 L436.3,620.9 L444.2,615.4 L443.2,611.7 L445.1,613.5 L445.5,612.5 L446.2,616.0 L444.8,618.9 L447.8,615.1 L450.0,615.7 L449.9,611.0 L451.6,609.2 L452.1,616.5 L453.6,612.6 L454.2,612.1 L454.6,614.1 L461.3,602.7 L463.8,601.7 L464.6,601.9 L461.6,607.2 L465.1,605.7 L463.2,610.8 L464.2,613.0 L463.3,616.9 L466.2,613.2 L465.6,612.3 L467.0,608.5 L469.4,608.0 L469.3,608.9 L470.8,608.3 L471.2,609.4 L472.2,608.7 L471.7,611.7 L472.9,609.1 L473.6,610.6 L474.9,606.8 L476.9,606.7 L478.0,605.2 L480.0,606.5 L478.2,607.6 L482.1,606.9 L490.3,611.5 L491.1,613.4 L493.1,613.8 L494.7,615.8 L496.5,615.8 L497.8,618.3 L496.5,620.7 L494.9,621.2 L494.1,624.6 L492.8,624.0 L492.2,625.1 L493.5,626.7 L493.3,628.6 L484.9,629.6 L485.9,630.7 L488.7,630.7 L485.9,632.5 L483.4,631.9 L483.0,632.5 L485.9,635.2 L480.2,637.1 L483.4,637.1 L480.2,639.3 L480.7,640.1 L474.9,641.2 L472.9,643.8 L478.8,641.5 L479.8,642.0 L479.1,643.8 L479.8,644.1 L481.4,641.0 L484.7,640.2 L486.2,641.6 L482.3,642.3 L483.2,644.5 L484.8,643.8 L483.6,645.2 L478.8,645.3 L481.4,646.2 L481.2,649.4 L483.0,650.5 L481.8,651.6 L486.4,649.0 L482.3,649.3 L485.0,645.1 L484.4,647.5 L487.9,647.1 L489.4,648.3 L488.7,650.0 L491.9,647.9 L492.8,649.1 L485.3,653.5 L482.8,653.9 L480.9,656.1 L482.8,655.0 L489.2,655.4 L486.4,656.5 L487.9,657.6 L483.0,659.5 L479.2,662.6 L476.4,662.5 L474.0,664.6 L474.9,666.6 L477.2,663.6 L480.2,663.6 L484.4,660.0 L485.8,660.6 L483.7,663.6 L484.3,665.8 L487.2,660.0 L491.0,656.1 L492.2,656.5 L490.8,657.9 L492.4,658.7 L488.7,662.4 L491.8,661.3 L493.5,657.2 L493.3,659.8 L494.7,659.1 L492.4,663.6 L495.6,660.7 L496.3,657.9 L497.1,658.1 L498.4,652.4 L501.6,652.5 L502.9,654.4 L502.4,655.8 L503.7,655.4 L504.9,657.2 L507.9,651.5 L509.8,650.7 L510.5,647.6 L513.6,653.0 L512.9,654.6 L513.6,655.7 L512.1,656.7 L511.1,662.2 L506.8,666.6 L501.2,664.9 L500.7,669.9 L498.1,670.3 L491.6,676.7 L487.0,675.2 L484.7,675.5 L483.7,673.6 L482.0,673.0 L481.5,676.3 L482.7,681.3 L490.1,681.5 L490.8,682.6 L486.7,684.5 L482.6,683.8 L482.6,684.8 L487.0,685.9 L492.6,682.9 L489.7,691.5 L486.7,691.2 L488.7,691.9 L488.2,695.8 L486.5,698.2 L484.0,694.4 L481.9,693.9 L483.6,695.3 L485.3,700.3 L484.4,701.2 L487.5,706.3 L488.3,706.6 L489.4,703.5 L490.7,703.1 L489.2,707.1 L489.5,708.3 L490.2,707.7 L491.2,708.9 L490.6,711.7 L492.2,709.8 L492.8,711.0 L494.5,711.0 L495.2,707.9 L494.3,706.4 L495.9,706.8 L495.6,703.8 L496.9,702.6 L496.3,699.7 L499.0,693.5 L501.1,693.0 L500.9,691.4 L503.8,685.0 L507.3,682.6 L509.8,683.7 L511.0,683.1 L515.6,676.6 L518.5,680.2 L515.9,681.0 L513.7,686.6 L511.3,689.6 L510.7,693.9 L506.1,700.3 L507.6,701.2 L506.9,702.7 L507.8,703.1 L504.3,706.9 L504.6,707.6 L506.2,706.8 L504.6,708.7 L507.3,707.2 L504.3,709.9 L505.4,710.6 L506.9,709.8 L506.2,714.7 L507.6,713.1 L508.0,714.3 L506.5,716.5 L509.0,716.5 L508.7,717.6 L510.4,714.8 L517.2,708.3 L520.7,696.7 L523.0,699.2 L522.5,703.8 L524.5,704.4 L523.4,710.2 L525.5,711.7 Z", "M349.7,314.8 L349.7,313.9 L350.6,314.4 L350.2,315.5 L346.9,316.2 L344.6,318.1 L340.1,317.7 L337.8,311.8 L339.5,312.5 L347.2,308.8 L345.8,315.5 L347.4,314.2 L348.7,315.2 L349.7,314.8 Z", "M253.2,254.0 L253.1,254.8 L255.3,254.3 L254.5,255.6 L248.5,257.7 L248.5,256.6 L250.9,256.6 L248.8,254.7 L249.4,252.8 L253.4,253.2 L253.2,254.0 Z", "M244.5,248.0 L246.8,249.4 L245.9,249.9 L239.0,248.6 L237.0,245.0 L237.8,244.6 L238.1,245.9 L239.9,245.4 L238.5,244.5 L240.3,243.9 L241.5,240.9 L243.3,241.6 L243.0,243.6 L246.8,245.4 L244.5,248.0 Z", "M230.9,230.1 L229.3,231.6 L230.9,232.7 L224.8,232.3 L221.0,230.6 L218.1,227.5 L225.4,229.0 L229.3,228.2 L230.9,230.1 Z", "M237.1,225.6 L228.4,224.8 L228.0,226.3 L226.6,224.9 L223.5,224.8 L223.3,223.4 L230.4,224.1 L223.5,222.6 L225.6,221.9 L224.5,220.0 L229.3,220.5 L233.7,222.4 L234.3,223.4 L232.5,224.5 L239.2,224.5 L237.1,225.6 Z", "M223.7,204.3 L224.5,202.1 L227.1,200.6 L227.4,198.8 L233.4,199.5 L231.1,202.5 L233.0,203.6 L232.4,204.3 L230.3,205.6 L228.6,204.5 L227.7,206.7 L225.2,208.4 L225.9,209.4 L228.5,207.3 L231.9,208.4 L232.3,212.7 L231.1,214.1 L231.8,216.5 L229.6,216.3 L223.1,210.3 L223.7,204.3 Z", "M224.2,173.4 L221.9,174.2 L216.3,173.4 L214.6,171.5 L218.0,169.6 L219.9,166.9 L222.0,166.7 L223.5,168.2 L221.5,168.9 L223.1,169.7 L222.0,170.8 L218.3,171.0 L217.1,172.3 L219.6,171.7 L224.2,173.4 Z", "M216.2,164.1 L218.2,165.7 L218.2,168.4 L213.6,171.1 L210.7,167.8 L210.6,166.2 L212.4,163.9 L213.4,163.7 L213.2,165.9 L214.8,163.7 L216.2,164.1 Z", "M214.6,154.4 L218.0,150.0 L220.4,151.1 L221.5,150.6 L220.6,153.2 L222.9,153.0 L222.1,156.3 L219.8,157.2 L216.9,153.3 L215.4,154.8 L214.6,154.4 Z", "M213.6,152.7 L212.6,153.0 L209.4,150.6 L208.2,151.6 L207.7,150.3 L210.9,146.5 L213.6,146.2 L213.2,148.4 L215.1,148.4 L215.6,150.2 L213.6,152.7 Z", "M141.5,43.6 L145.4,46.2 L144.2,47.7 L139.5,48.9 L137.6,45.7 L138.5,45.0 L139.9,45.8 L139.0,44.3 L140.8,40.1 L142.7,40.6 L143.1,43.2 L141.5,43.6 Z", "M414.9,386.9 L420.3,387.8 L421.0,389.7 L419.1,388.9 L418.7,390.1 L420.2,391.8 L418.8,391.1 L419.2,392.3 L413.0,389.7 L413.3,387.3 L414.9,386.9 Z"];

var S6M_TOWNS = [
  { name:"St. John's", x:522.7, y:709.8 },
  { name:"Gander", x:459.0, y:634.9 },
  { name:"Corner Brook", x:347.1, y:634.2 },
  { name:"Deer Lake", x:364.2, y:621.8 },
  { name:"Stephenville", x:326.2, y:656.1 },
  { name:"Port aux Basques", x:307.3, y:709.2 },
  { name:"Burgeo", x:358.3, y:707.0 },
  { name:"St. Anthony", x:426.6, y:502.8 },
  { name:"Happy Valley-Goose Bay", x:267.4, y:397.3 },
  { name:"Labrador City", x:46.4, y:417.0 },
  { name:"Cartwright", x:378.3, y:375.2 },
  { name:"Hopedale", x:270.8, y:280.5 },
  { name:"Nain", x:221.6, y:220.9 }
];
var S6M_VIEW_TOWNS = {
  full: ["St. John's","Gander","Corner Brook","Deer Lake","Stephenville","Port aux Basques","Burgeo","St. Anthony","Happy Valley-Goose Bay","Labrador City","Cartwright","Hopedale","Nain"],
  island: ["St. John's","Gander","Corner Brook","Deer Lake","Stephenville","Port aux Basques","Burgeo","St. Anthony","Happy Valley-Goose Bay","Labrador City","Cartwright"],
  labrador: ["St. Anthony","Happy Valley-Goose Bay","Labrador City","Cartwright","Hopedale","Nain"]
};
var S6M_VIEWS = {
  full: { vb:"0 0 560 773", w:460, h:635, label:"Full province view" },
  island: { vb:"0 310 560 463", w:540, h:447, label:"Island view (island + southern Labrador)" },
  labrador: { vb:"0 0 470 544", w:470, h:545, label:"Labrador view (Labrador + Northern Peninsula tip)" }
};
var S6M_LOW = {
  full: [
    { x:228, y:691, cd:[-0.55,0.83], wd:[0.92,-0.28], where:"in the Gulf of St. Lawrence, southwest of the island" },
    { x:396, y:751, cd:[-0.83,0.45], wd:[0.95,-0.15], where:"over the Atlantic south of the island" },
    { x:416, y:634, cd:[-0.72,0.62], wd:[0.93,-0.25], where:"over central Newfoundland" },
    { x:245, y:332, cd:[-0.60,0.75], wd:[0.90,-0.30], where:"over Labrador" },
    { x:540, y:670, cd:[-0.94,0.28], wd:[0.25,-0.95], where:"over the Atlantic east of the Avalon Peninsula" }
  ],
  island: [
    { x:228, y:691, cd:[-0.55,0.83], wd:[0.92,-0.28], where:"in the Gulf of St. Lawrence, southwest of the island" },
    { x:396, y:751, cd:[-0.83,0.45], wd:[0.95,-0.15], where:"over the Atlantic south of the island" },
    { x:416, y:634, cd:[-0.72,0.62], wd:[0.93,-0.25], where:"over central Newfoundland" },
    { x:245, y:332, cd:[-0.60,0.75], wd:[0.90,-0.30], where:"over Labrador" },
    { x:540, y:670, cd:[-0.94,0.28], wd:[0.25,-0.95], where:"over the Atlantic east of the Avalon Peninsula" }
  ],
  labrador: [
    { x:245, y:332, cd:[-0.60,0.75], wd:[0.90,-0.30], where:"over Labrador" },
    { x:362, y:251, cd:[-0.75,0.65], wd:[0.85,-0.40], where:"over the Labrador Sea, east of the Labrador coast" },
    { x:60, y:360, cd:[0.55,0.80], wd:[0.95,-0.20], where:"over Quebec, west of Labrador" },
    { x:128, y:60, cd:[0.30,0.95], wd:[0.95,0.30], where:"over Hudson Strait, north of Labrador" },
    { x:352, y:506, cd:[-0.70,0.70], wd:[0.90,-0.35], where:"in the Strait of Belle Isle area, at Labrador's south coast" }
  ]
};
var S6M_HIGH = {
  full: [
    { x:211, y:305, where:"over Labrador" },
    { x:520, y:495, where:"over the Atlantic east of the province" },
    { x:396, y:615, where:"over the island" }
  ],
  island: [
    { x:211, y:330, where:"over southern Labrador" },
    { x:520, y:495, where:"over the Atlantic east of the province" },
    { x:396, y:615, where:"over the island" }
  ],
  labrador: [
    { x:211, y:305, where:"over Labrador" },
    { x:77, y:169, where:"over northern Quebec" },
    { x:430, y:180, where:"over the Labrador Sea" }
  ]
};
function s6mf1(x){return Math.round(x*10)/10;}
function s6mpcode(p){var t=Math.round(p*10)%1000;return ("00"+t).slice(-3);}
function s6mpdecode(c){var n=parseInt(c,10);return (n<500?1000+n/10:900+n/10);}
function s6mcompass(deg){return S6M_COMPASS[Math.round(((deg%360)+360)%360/45)%8];}
function s6mdegFor(dir){return S6M_COMPASS.indexOf(dir)*45;}
function s6mwindBarb(x,y,fromDeg,kt){
  var a=(fromDeg-90)*Math.PI/180, dx=Math.cos(a), dy=Math.sin(a), L=30;
  var ex=x+dx*L, ey=y+dy*L, out="";
  out+='<line x1="'+s6mf1(x)+'" y1="'+s6mf1(y)+'" x2="'+s6mf1(ex)+'" y2="'+s6mf1(ey)+'" stroke="'+S6M_INK+'" stroke-width="1.8"/>';
  var rem=kt, px=ex, py=ey, bx=-dy, by=dx;
  function barb(len,frac){var s='<line x1="'+s6mf1(px)+'" y1="'+s6mf1(py)+'" x2="'+s6mf1(px+(dx*0.45+bx*0.89)*len)+'" y2="'+s6mf1(py+(dy*0.45+by*0.89)*len)+'" stroke="'+S6M_INK+'" stroke-width="1.8"/>';px-=dx*5*frac;py-=dy*5*frac;return s;}
  while(rem>=50){out+='<polygon points="'+s6mf1(px)+','+s6mf1(py)+' '+s6mf1(px-dx*12+bx*9)+','+s6mf1(py-dy*12+by*9)+' '+s6mf1(px-dx*12)+','+s6mf1(py-dy*12)+'" fill="'+S6M_INK+'"/>';px-=dx*13;py-=dy*13;rem-=50;}
  while(rem>=10){out+=barb(11,1);rem-=10;}
  if(rem>=5){out+=barb(6,0.7);}
  return out;
}
function s6mcross(ax,ay,bx,by){return ax*by-ay*bx;}
function s6mdistToSeg(px,py,x1,y1,x2,y2){
  var dx=x2-x1, dy=y2-y1, L2=dx*dx+dy*dy;
  var t=L2?Math.max(0,Math.min(1,((px-x1)*dx+(py-y1)*dy)/L2)):0;
  return Math.hypot(px-(x1+t*dx), py-(y1+t*dy));
}
function s6mfrontSVG(pts, kind){
  var col = kind==="cold"?S6M_BLUE:S6M_RED;
  var d="M"+pts.map(function(p){return s6mf1(p[0])+","+s6mf1(p[1]);}).join(" L");
  var out='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2.6"/>';
  for(var i=0;i<pts.length-1;i++){
    var p=pts[i], q=pts[i+1], dx=q[0]-p[0], dy=q[1]-p[1], len=Math.hypot(dx,dy), ux=dx/len, uy=dy/len;
    var nx=uy, ny=-ux; /* movement side for the rolled front directions */
    var steps=Math.max(1,Math.floor(len/54));
    for(var s2=1;s2<=steps;s2++){
      var cx=p[0]+dx*s2/(steps+0.5), cy=p[1]+dy*s2/(steps+0.5);
      if(kind==="cold"){
        out+='<polygon points="'+s6mf1(cx-ux*8)+','+s6mf1(cy-uy*8)+' '+s6mf1(cx+nx*13)+','+s6mf1(cy+ny*13)+' '+s6mf1(cx+ux*8)+','+s6mf1(cy+uy*8)+'" fill="'+S6M_BLUE+'"/>';
      } else {
        var mx=cx+nx*4.5, my=cy+ny*4.5;
        out+='<path d="M'+s6mf1(mx-ux*8)+','+s6mf1(my-uy*8)+' A 8.5 8.5 0 0 1 '+s6mf1(mx+ux*8)+','+s6mf1(my+uy*8)+' Z" fill="'+S6M_RED+'"/>';
      }
    }
  }
  return out;
}
function s6misobars(cx,cy,spacing,p0,letter,col){
  var out="";
  for(var k=1;k<=4;k++){
    out+='<ellipse cx="'+s6mf1(cx)+'" cy="'+s6mf1(cy)+'" rx="'+s6mf1(spacing*k*1.55)+'" ry="'+s6mf1(spacing*k*1.12)+'" fill="none" stroke="'+S6M_ISO+'" stroke-width="1.3"/>';
  }
  out+='<circle cx="'+s6mf1(cx)+'" cy="'+s6mf1(cy)+'" r="3.2" fill="'+col+'"/>';
  out+=figText(cx,cy-16,letter,21,true,"middle",{fill:col});
  out+=figText(cx,cy+30,String(Math.round(p0)),12,false,"middle",{fill:col});
  return out;
}
function s6mstationSVG(t){
  var d=t.d, out="";
  out+=s6mwindBarb(t.x, t.y, s6mdegFor(d.windFrom), d.kt);
  out+='<circle cx="'+s6mf1(t.x)+'" cy="'+s6mf1(t.y)+'" r="7" fill="#fff" stroke="'+S6M_INK+'" stroke-width="1.8"/>';
  if(d.fill>=4) out+='<circle cx="'+s6mf1(t.x)+'" cy="'+s6mf1(t.y)+'" r="6.2" fill="'+S6M_INK+'"/>';
  else if(d.fill===3) out+='<path d="M'+s6mf1(t.x)+','+s6mf1(t.y-6.2)+' A 6.2 6.2 0 0 1 '+s6mf1(t.x)+','+s6mf1(t.y+6.2)+' Z" fill="'+S6M_INK+'"/>';
  else if(d.fill===1) out+='<path d="M'+s6mf1(t.x)+','+s6mf1(t.y-6.2)+' A 6.2 6.2 0 0 1 '+s6mf1(t.x)+','+s6mf1(t.y+6.2)+' L'+s6mf1(t.x)+','+s6mf1(t.y)+' Z" fill="'+S6M_INK+'" opacity="0.55"/>';
  out+=figText(t.x-16,t.y-13,String(d.T),13,true,"middle");
  out+=figText(t.x-16,t.y+15,String(d.Td),13,false,"middle");
  out+=figText(t.x+19,t.y-13,s6mpcode(d.P),12,false,"middle");
  out+=figText(t.x+(t.name==="Deer Lake"?-4:0),t.y+(t.name==="Deer Lake"?-30:29),t.name,(t.name.length>14?10:11.5)||13,true,"middle");
  return out;
}
function s6mfrontPts(cx,cy,dir,len,bend){
  var mx=cx+dir[0]*len*0.52, my=cy+dir[1]*len*0.52;
  var nx=dir[1], ny=-dir[0];
  return [[cx,cy],[mx+nx*bend, my+ny*bend],[cx+dir[0]*len, cy+dir[1]*len]];
}
function s6mScenario(family, view){
  var sc={family:family, view:view, W:560, H:773};
  var spot, i;
  if(family==="high"){
    spot=s6mpick(S6M_HIGH[view]);
    sc.high={x:spot.x+s6mri(-15,15), y:spot.y+s6mri(-12,12), p:s6mri(1026,1038), where:spot.where};
    sc.spacingHigh=s6mpick([30,36]);
  } else {
    spot=s6mpick(S6M_LOW[view]);
    sc.low={x:spot.x+s6mri(-14,14), y:spot.y+s6mri(-12,12), p:s6mri(984,1000), where:spot.where};
    sc.spacingLow=s6mpick([15,17,26]);
    sc.coldPts=s6mfrontPts(sc.low.x, sc.low.y, spot.cd, s6mri(240,290), s6mri(-14,14));
    if(family==="cyclone") sc.warmPts=s6mfrontPts(sc.low.x, sc.low.y, spot.wd, s6mri(210,260), s6mri(-12,12));
    sc.cd=spot.cd; sc.wd=spot.wd;
  }
  /* Derive each community's role from the geometry. */
  sc.towns=S6M_TOWNS.filter(function(t){ return S6M_VIEW_TOWNS[view].indexOf(t.name)>=0; }).map(function(t){
    var o={name:t.name, x:t.x, y:t.y};
    var ctr=sc.low||sc.high, rel=[t.x-ctr.x, t.y-ctr.y], dist=Math.hypot(rel[0],rel[1]);
    o.dist=dist;
    if(sc.high){
      o.role = dist<190 ? "highNear" : "highEdge";
    } else {
      var sCold=s6mcross(sc.cd[0],sc.cd[1],rel[0],rel[1]);
      var sWarm=sc.warmPts?s6mcross(sc.wd[0],sc.wd[1],rel[0],rel[1]):1;
      var dColdLine=Math.min(s6mdistToSeg(t.x,t.y,sc.coldPts[0][0],sc.coldPts[0][1],sc.coldPts[1][0],sc.coldPts[1][1]), s6mdistToSeg(t.x,t.y,sc.coldPts[1][0],sc.coldPts[1][1],sc.coldPts[2][0],sc.coldPts[2][1]));
      var dWarmLine=sc.warmPts?Math.min(s6mdistToSeg(t.x,t.y,sc.warmPts[0][0],sc.warmPts[0][1],sc.warmPts[1][0],sc.warmPts[1][1]), s6mdistToSeg(t.x,t.y,sc.warmPts[1][0],sc.warmPts[1][1],sc.warmPts[2][0],sc.warmPts[2][1])):9999;
      o.dColdLine=dColdLine; o.dWarmLine=dWarmLine;
      if(dist>380) o.role = rel[1]<0 ? "coldFar" : "fairFar";
      else if(sCold>0) o.role = dist>230 ? "behindColdFar" : "behindCold";
      else if(sc.warmPts && sWarm<0) o.role = dWarmLine<95 ? "aheadWarm" : "coldSide";
      else o.role = dColdLine<70 ? "warmSectorWet" : "warmSector";
    }
    return o;
  });
  /* Weather per role: the consistency rules live here. */
  sc.towns.forEach(function(t){
    var d={};
    switch(t.role){
      case "behindCold": d={T:s6mri(0,6), windFrom:s6mpick(["NW","NW","W"]), kt:s6mpick([20,25,30]), fill:1, precip:false, trend:"rising"}; d.Td=d.T-s6mri(3,7); break;
      case "behindColdFar": d={T:s6mri(-2,5), windFrom:s6mpick(["NW","W"]), kt:s6mpick([10,15,20]), fill:1, precip:false, trend:"rising"}; d.Td=d.T-s6mri(4,8); break;
      case "warmSector": d={T:s6mri(13,20), windFrom:s6mpick(["S","SW"]), kt:s6mpick([10,15,20]), fill:3, precip:false, trend:"falling"}; d.Td=d.T-s6mri(1,3); break;
      case "warmSectorWet": d={T:s6mri(13,19), windFrom:s6mpick(["S","SW"]), kt:s6mpick([15,20,25]), fill:4, precip:true, trend:"falling"}; d.Td=d.T-s6mri(0,1); break;
      case "aheadWarm": d={T:s6mri(5,10), windFrom:s6mpick(["E","SE"]), kt:s6mpick([10,15,20]), fill:4, precip:true, trend:"falling"}; d.Td=d.T-s6mri(0,1); break;
      case "coldSide": d={T:s6mri(2,8), windFrom:s6mpick(["NE","E"]), kt:s6mpick([10,15]), fill:2, precip:false, trend:"falling slowly"}; d.Td=d.T-s6mri(2,4); break;
      case "coldFar": d={T:s6mri(-4,3), windFrom:s6mpick(["N","NW"]), kt:s6mpick([5,10,15]), fill:1, precip:false, trend:"steady"}; d.Td=d.T-s6mri(3,7); break;
      case "fairFar": d={T:s6mri(10,17), windFrom:s6mpick(["S","SW","W"]), kt:s6mpick([5,10]), fill:1, precip:false, trend:"steady"}; d.Td=d.T-s6mri(3,6); break;
      case "highNear": d={T:s6mri(7,16), windFrom:s6mpick(["N","NE","E","W"]), kt:s6mpick([0,5,5,10]), fill:0, precip:false, trend:"steady"}; d.Td=d.T-s6mri(4,9); break;
      case "highEdge": d={T:s6mri(5,14), windFrom:s6mpick(["NE","E","SE"]), kt:s6mpick([5,10]), fill:1, precip:false, trend:"steady"}; d.Td=d.T-s6mri(3,8); break;
    }
    var ctr=sc.low||sc.high;
    var base=sc.low? sc.low.p + t.dist/9 : sc.high.p - t.dist/11;
    if(sc.spacingLow===15 && sc.low && t.dist<140) d.kt=Math.min(45, d.kt+5);
    d.P=Math.round(base*10)/10;
    t.d=d;
  });
  return sc;
}
function s6mMapBody(sc, showNames){
  var out="";
  out+='<rect x="1" y="1" width="'+(sc.W-2)+'" height="'+(sc.H-2)+'" fill="#eef4f9" stroke="'+S6M_ISO+'" stroke-width="1.5"/>';
  S6M_PATHS.forEach(function(d){ out+='<path d="'+d+'" fill="'+S6M_LAND+'" stroke="'+S6M_INK+'" stroke-width="1.6"/>'; });
  if(sc.view==="labrador"){
    out+=figText(396,169,"LABRADOR SEA",12,false,"middle",{fill:S6M_ISO});
    out+=figText(446,24,"N",13,true,"middle",{fill:S6M_INK});
    out+='<polygon points="446,32 441,46 451,46" fill="'+S6M_INK+'"/>';
  } else if(sc.view==="island"){
    out+=figText(512,459,"ATLANTIC OCEAN",12,false,"middle",{fill:S6M_ISO});
    out+=figText(118,729,"Gulf of St. Lawrence",10.5,false,"middle",{fill:S6M_ISO});
    out+=figText(540,334,"N",13,true,"middle",{fill:S6M_INK});
    out+='<polygon points="540,342 535,356 545,356" fill="'+S6M_INK+'"/>';
  } else {
    out+=figText(512,459,"ATLANTIC OCEAN",12,false,"middle",{fill:S6M_ISO});
    out+=figText(396,169,"LABRADOR SEA",12,false,"middle",{fill:S6M_ISO});
    out+=figText(118,729,"Gulf of St. Lawrence",10.5,false,"middle",{fill:S6M_ISO});
    out+=figText(540,24,"N",13,true,"middle",{fill:S6M_INK});
    out+='<polygon points="540,32 535,46 545,46" fill="'+S6M_INK+'"/>';
  }
  if(sc.low){
    out+=s6misobars(sc.low.x, sc.low.y, sc.spacingLow, sc.low.p, "L", S6M_RED);
    out+=s6mfrontSVG(sc.coldPts, "cold");
    if(sc.warmPts) out+=s6mfrontSVG(sc.warmPts, "warm");
  }
  if(sc.high) out+=s6misobars(sc.high.x, sc.high.y, sc.spacingHigh, sc.high.p, "H", S6M_BLUE);
  sc.towns.forEach(function(t){ if(showNames.indexOf(t.name)>=0) out+=s6mstationSVG(t); });
  return out;
}
/* Figure assembly with a symbol key on the figure itself (December 15,
   2026, on the guide's performance activity: "Interpret a weather map,
   using a provided symbol key"). The map body is nested in an inner svg
   carrying the view crop; a legend band is drawn below it in the same
   figure, so every dealt map carries its key. */
var S6M_PURP="#7d3c98";
function s6mFigure(V, body, legend){
  var p=V.vb.split(" "), vw=+p[2], vh=+p[3], LEG=62;
  var inner='<svg x="0" y="0" width="'+vw+'" height="'+vh+'" viewBox="'+V.vb+'" xmlns="http://www.w3.org/2000/svg">'+body+'</svg>';
  var H=Math.round(V.h*(vh+LEG)/vh);
  return '<svg viewBox="0 0 '+vw+' '+(vh+LEG)+'" width="'+V.w+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generated weather map of Newfoundland and Labrador">'+inner+legend+'</svg>';
}
function s6mLegendBand(vw, y0){
  return '<rect x="1" y="'+(y0+1)+'" width="'+(vw-2)+'" height="59" fill="#ffffff" stroke="'+S6M_ISO+'" stroke-width="1.2"/>'
    + figText(8, y0+13, "KEY", 9, true, "start", {fill:S6M_ISO});
}
function s6mLegendSynoptic(V){
  var p=V.vb.split(" "), vw=+p[2], vh=+p[3], y0=vh;
  var out=s6mLegendBand(vw, y0);
  var colW=(vw-12)/4;
  function colX(i){ return 6+i*colW; }
  var r1=y0+24, r2=y0+49, sx, ox, ix, mx;
  out+=s6mfrontSVG([[colX(0)+2,r1],[colX(0)+32,r1]],"cold");
  out+=figText(colX(0)+38, r1+3, "Cold front", 9.5, false, "start");
  out+=s6mfrontSVG([[colX(1)+2,r1],[colX(1)+32,r1]],"warm");
  out+=figText(colX(1)+38, r1+3, "Warm front", 9.5, false, "start");
  sx=colX(2)+2;
  out+='<line x1="'+sx+'" y1="'+r1+'" x2="'+(sx+30)+'" y2="'+r1+'" stroke="'+S6M_INK+'" stroke-width="2.2"/>';
  out+='<polygon points="'+(sx+2)+','+r1+' '+(sx+8)+','+(r1-8)+' '+(sx+14)+','+r1+'" fill="'+S6M_BLUE+'"/>';
  out+='<path d="M'+(sx+17)+','+r1+' A 6 6 0 0 0 '+(sx+29)+','+r1+' Z" fill="'+S6M_RED+'"/>';
  out+=figText(colX(2)+38, r1+3, "Stationary front", 9.5, false, "start");
  ox=colX(3)+2;
  out+='<line x1="'+ox+'" y1="'+r1+'" x2="'+(ox+30)+'" y2="'+r1+'" stroke="'+S6M_PURP+'" stroke-width="2.2"/>';
  out+='<polygon points="'+(ox+2)+','+r1+' '+(ox+8)+','+(r1-8)+' '+(ox+14)+','+r1+'" fill="'+S6M_PURP+'"/>';
  out+='<path d="M'+(ox+17)+','+r1+' A 6 6 0 0 1 '+(ox+29)+','+r1+' Z" fill="'+S6M_PURP+'"/>';
  out+=figText(colX(3)+38, r1+3, "Occluded front", 9.5, false, "start");
  ix=colX(0)+17;
  out+='<ellipse cx="'+ix+'" cy="'+r2+'" rx="15" ry="9" fill="none" stroke="'+S6M_ISO+'" stroke-width="1.3"/>';
  out+='<ellipse cx="'+ix+'" cy="'+r2+'" rx="8" ry="4.8" fill="none" stroke="'+S6M_ISO+'" stroke-width="1.3"/>';
  out+=figText(colX(0)+38, r2+3, "Isobars", 9.5, false, "start");
  out+=figText(colX(1)+17, r2+5, "H", 16, true, "middle", {fill:S6M_BLUE});
  out+=figText(colX(1)+38, r2+3, "High pressure", 9.5, false, "start");
  out+=figText(colX(2)+17, r2+5, "L", 16, true, "middle", {fill:S6M_RED});
  out+=figText(colX(2)+38, r2+3, "Low pressure", 9.5, false, "start");
  mx=colX(3)+17;
  out+='<line x1="'+mx+'" y1="'+r2+'" x2="'+(mx-12)+'" y2="'+(r2-12)+'" stroke="'+S6M_INK+'" stroke-width="1.6"/>';
  out+='<line x1="'+(mx-12)+'" y1="'+(r2-12)+'" x2="'+(mx-12)+'" y2="'+(r2-21)+'" stroke="'+S6M_INK+'" stroke-width="1.6"/>';
  out+='<circle cx="'+mx+'" cy="'+r2+'" r="6" fill="#fff" stroke="'+S6M_INK+'" stroke-width="1.6"/>';
  out+='<path d="M'+mx+','+(r2-6)+' A 6 6 0 0 1 '+mx+','+(r2+6)+' Z" fill="'+S6M_INK+'"/>';
  out+=figText(colX(3)+38, r2+3, "Station model", 9.5, false, "start");
  return out;
}
function s6mMapSVG(sc, showNames){
  var V=S6M_VIEWS[sc.view];
  return s6mFigure(V, s6mMapBody(sc, showNames), s6mLegendSynoptic(V));
}
function s6mnumDist(key, cands, suffix){
  var seen={}; seen[key]=1; var out=[];
  var pool=s6mshuf(cands);
  for(var i=0;i<pool.length && out.length<3;i++){ if(!seen[pool[i]]){ seen[pool[i]]=1; out.push(String(pool[i])+suffix); } }
  var bump=3;
  while(out.length<3){ var v=key+bump; if(!seen[v]){ seen[v]=1; out.push(String(v)+suffix); } bump+=2; }
  return out;
}
function s6mbyRole(sc, roles){ return sc.towns.filter(function(t){ return roles.indexOf(t.role)>=0; }); }
function s6mothers(list, not, n){ return s6mshuf(list.filter(function(t){ return t!==not; })).slice(0, n||3); }
function s6mMakeQ(sc, type){
  if(type==="read"){
    var st=s6mpick(sc.towns);
    var field=s6mpick(["dewpoint","temperature","wind direction","pressure"]);
    if(field==="dewpoint") return s6mQ("What is the dewpoint at "+st.name+"?", String(st.d.Td)+" °C",
      s6mnumDist(st.d.Td, [st.d.T, st.d.Td+4, st.d.Td-5, st.d.Td+2, st.d.Td-3], " °C"),
      "The dewpoint is plotted at the lower left of the station circle. "+st.name+" shows "+st.d.Td+" °C there; its temperature, "+st.d.T+" °C, sits at the upper left.", [st.name], field);
    if(field==="temperature") return s6mQ("What is the temperature at "+st.name+"?", String(st.d.T)+" °C",
      s6mnumDist(st.d.T, [st.d.Td, st.d.T+5, st.d.T-6, st.d.T+3, st.d.T-4], " °C"),
      "The temperature is plotted at the upper left of the station circle: "+st.d.T+" °C at "+st.name+".", [st.name], field);
    if(field==="wind direction") return s6mQ("From which direction is the wind blowing at "+st.name+"?", st.d.windFrom,
      S6M_COMPASS.filter(function(c){return c!==st.d.windFrom;}).slice(0,3),
      "The wind shaft at "+st.name+" points out along the direction the wind comes FROM, and its barbs total "+st.d.kt+" knots from the "+st.d.windFrom+".", [st.name], field);
    return s6mQ("The coded pressure plotted at "+st.name+" reads "+s6mpcode(st.d.P)+". What is the actual pressure there?", String(st.d.P.toFixed(1))+" hPa",
      [String((st.d.P+10).toFixed(1))+" hPa", String((st.d.P-10).toFixed(1))+" hPa", String((st.d.P+100).toFixed(1))+" hPa"],
      "Codes of 500 and above take a leading 9 and codes below 500 take a leading 10, with the decimal before the last digit: "+s6mpcode(st.d.P)+" decodes to "+st.d.P.toFixed(1)+" hPa.", [st.name], field);
  }
  if(type==="front"){
    if(!sc.low) return s6mMakeQ(sc, "sector");
    if(sc.warmPts) return s6mQ("Two fronts are drawn from the low "+sc.low.where+". The front whose line carries semicircle symbols is what type of front, and toward which side is it moving?",
      "A warm front, moving toward the side the semicircles are on",
      ["A cold front, moving toward the side the semicircles are on","A warm front, moving away from the side the semicircles are on","A cold front, moving toward the side the triangles are on"],
      "Semicircles mark a warm front, triangles a cold front. Front symbols always sit on the side toward which the front is advancing, so the warm front is moving toward its semicircle side, overrunning the cooler air there.", []);
    return s6mQ("The front trailing from the low "+sc.low.where+" carries triangle symbols on its line. What type of front is it?",
      "A cold front",
      ["A warm front","An occluded front","A stationary front"],
      "Triangles are the cold-front symbol (semicircles mark warm fronts). The triangles point toward the warmer air the front is advancing into.", []);
  }
  if(type==="predict"){
    if(sc.family==="high"){
      var h=s6mpick(s6mbyRole(sc,["highNear","highEdge"]));
      return s6mQ(h.name+" is under the high-pressure system "+sc.high.where+". What weather should it expect over the next day?",
        "Continued fair, settled weather with light winds",
        ["Heavy rain as a cold front moves in","Rapidly falling pressure and strengthening winds","Showers as warm, moist air is lifted over the town"],
        h.name+" plots light winds ("+h.d.kt+" knots), a large temperature-dewpoint spread and a clear station circle. High pressure means sinking air, which suppresses cloud and rain, and the wide isobar spacing keeps winds light.", [h.name]);
    }
    var ahead=s6mbyRole(sc,["aheadWarm"]);
    if(sc.family==="cyclone" && ahead.length){
      var aw=s6mpick(ahead);
      return s6mQ(aw.name+" is in the cool air north of the warm front, and the front is advancing toward it. What change should "+aw.name+" expect as the warm front passes?",
        "Temperatures rise and winds shift to come from the south or southwest, with the steady rain ending",
        ["Temperatures fall sharply and winds shift to the northwest, with the steady rain ending","Pressure rises quickly and skies clear within the hour, with winds shifting to the northwest","The rain changes to a long period of heavy snow as colder air deepens over the town"],
        aw.name+" currently plots "+aw.d.T+" °C with winds from the "+aw.d.windFrom+" and steady rain ahead of the front. Behind a warm front a town sits in the warm sector: warmer air, southerly winds, and the steady frontal rain gives way to the warm sector's milder, damper pattern.", [aw.name]);
    }
    var warm=s6mbyRole(sc,["warmSector","warmSectorWet"]);
    var target=warm.length?s6mpick(warm):s6mpick(sc.towns);
    return s6mQ("The cold front is advancing toward "+target.name+", which is still in the warm air ahead of it (plotted "+target.d.T+" °C, wind from the "+target.d.windFrom+"). What change should "+target.name+" expect when the front passes?",
      "A drop in temperature, a band of showers, and winds shifting to the northwest",
      ["A rise in temperature, a band of showers, and winds shifting to the southeast","Fog forming as the pressure rises steadily and the winds fall light for days","Several days of gentle, steady rain with winds staying in the southeast"],
      "Cold-front passage replaces warm-sector air with the post-frontal pattern: colder and drier air, a wind shift to the northwest, rising pressure and clearing skies, the pattern the communities behind the front are already plotting.", [target.name]);
  }
  if(type==="precip"){
    var wet=s6mbyRole(sc,["warmSectorWet","aheadWarm"]);
    var dry=sc.towns.filter(function(t){return !t.d.precip;});
    if(wet.length && dry.length>=3){
      var w=s6mpick(wet);
      return s6mQ("Which community is most likely receiving precipitation right now?",
        w.name, s6mothers(dry, w).map(function(t){return t.name;}),
        w.name+" sits in a frontal precipitation zone on this map (ahead of the warm front or in the cold-frontal band), plotting a temperature of "+w.d.T+" °C with a dewpoint of "+w.d.Td+" °C, nearly saturated, and an overcast station circle. The other communities sit in dry sectors.", [w.name].concat(s6mothers(dry, w).map(function(t){return t.name;})));
    }
    var near=sc.towns.reduce(function(a,b){return (a.d.T-a.d.Td)<(b.d.T-b.d.Td)?a:b;});
    return s6mQ("At which community is the air closest to saturation?",
      near.name, s6mothers(sc.towns, near).map(function(t){return t.name;}),
      "Saturation is nearest where the temperature-dewpoint spread is smallest. At "+near.name+" the spread is only "+(near.d.T-near.d.Td)+" °C ("+near.d.T+" °C and "+near.d.Td+" °C), the smallest on the map.", [near.name].concat(s6mothers(sc.towns, near).map(function(t){return t.name;})));
  }
  if(type==="first"){
    if(!sc.low || sc.family==="high") return s6mMakeQ(sc, "sector");
    var cand=s6mbyRole(sc,["warmSector","warmSectorWet"]).filter(function(t){return !t.d.precip;});
    if(cand.length<1) cand=s6mbyRole(sc,["warmSector"]);
    if(cand.length<1) return s6mMakeQ(sc, "precip");
    var first=cand.reduce(function(a,b){return a.dColdLine<b.dColdLine?a:b;});
    var ds=sc.towns.filter(function(t){return t!==first;});
    return s6mQ("The whole system is moving toward the northeast, carrying the cold front with it. Which community will the cold front reach first?",
      first.name, s6mothers(ds, first).map(function(t){return t.name;}),
      first.name+" is the warm-side community closest to the cold front line (about "+Math.round(first.dColdLine*2)+" km at this map's scale), still ahead of the front with a temperature of "+first.d.T+" °C. The front sweeps over it before reaching the communities farther east and north.", [first.name].concat(s6mothers(ds, first).map(function(t){return t.name;})));
  }
  if(type==="wind"){
    if(sc.family==="high"){
      return s6mQ("Why are the winds so light at every community on this map?",
        "The isobars around the high are widely spaced, so pressure changes only gradually from place to place",
        ["High-pressure systems never produce any wind","Every community is exactly at the centre of the high","A cold front has cancelled out the wind"],
        "Wind strength follows the pressure gradient: closely spaced s6misobars mean strong winds, and the wide spacing drawn around this high means a gentle gradient and light winds everywhere.", []);
    }
    var strongest=sc.towns.reduce(function(a,b){return a.d.kt>b.d.kt?a:(b.d.kt>a.d.kt?b:(a.dist<b.dist?a:b));});
    return s6mQ("Which community should be experiencing the strongest winds?",
      strongest.name, s6mothers(sc.towns, strongest).map(function(t){return t.name;}),
      "The isobars are packed most tightly near the low centre, and "+strongest.name+" plots the strongest barbs on the map at "+strongest.d.kt+" knots. Wind strength falls off with distance from the centre and with wider isobar spacing.", [strongest.name].concat(s6mothers(sc.towns, strongest).map(function(t){return t.name;})));
  }
  /* sector */
  if(sc.family==="cyclone"){
    var ws=s6mbyRole(sc,["warmSector","warmSectorWet"]);
    if(ws.length){
      var w2=s6mpick(ws);
      return s6mQ(w2.name+" lies between the cold front to its west and the warm front to its north, plotting "+w2.d.T+" °C with a dewpoint of "+w2.d.Td+" °C and winds from the "+w2.d.windFrom+". What region is "+w2.name+" in?",
        "The warm sector of the low",
        ["The cold air mass behind the cold front","The centre of a high-pressure system","The region of sinking air north of the warm front"],
        "The warm sector is the wedge of warm air between the cold front and the warm front. "+w2.name+"'s warm temperature, near-saturated dewpoint and southerly winds are the warm sector's signature on a station model.", [w2.name]);
    }
  }
  if(sc.family==="high"){
    return s6mQ("At the surface, air moves around this high-pressure centre in which pattern (Northern Hemisphere)?",
      "Clockwise and slightly outward from the centre",
      ["Counterclockwise and slightly inward toward the centre","Straight out from the centre in all directions at once","Clockwise and slightly inward toward the centre"],
      "Surface air spirals clockwise and outward around a Northern Hemisphere high; a low does the opposite (counterclockwise and inward). The station wind shafts plotted around this high follow the clockwise, outward pattern.", []);
  }
  var behind=s6mbyRole(sc,["behindCold","behindColdFar"]);
  var bt=behind.length?s6mpick(behind):s6mpick(sc.towns);
  return s6mQ(bt.name+" plots "+bt.d.T+" °C, a dewpoint of "+bt.d.Td+" °C, winds from the "+bt.d.windFrom+" and rising pressure. Which statement best explains its weather?",
    "The cold front has already passed "+bt.name+", leaving colder, drier air behind it",
    ["A warm front is about to pass "+bt.name, bt.name+" is in the warm sector of the low", bt.name+" is under the centre of the high"],
    bt.name+" sits behind the cold front on the map. Cold temperature, low dewpoint, northwest winds and rising pressure are the classic post-frontal pattern.", [bt.name]);
}
/* ---------- bank-side RNG and question plumbing ---------- */
function s6mri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function s6mrf(a, b) { return a + Math.random() * (b - a); }
function s6mpick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function s6mshuf(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function s6mQ(prompt, correct, distractors, why, towns, shape) { return { prompt: prompt, correct: correct, distractors: distractors, why: why, towns: towns || [], shape: shape || null }; }
function s6mShowNames(sc, named) {
  var show = named.slice();
  var fill = s6mshuf(sc.towns.map(function (t) { return t.name; }).filter(function (n) { return show.indexOf(n) < 0; }));
  while (show.length < 6 && fill.length) show.push(fill.pop());
  return show;
}
function s6mBuildQ(sc, spec) {
  var q = mcq(spec.prompt, spec.correct, spec.distractors, spec.why, spec.shape ? { shape: spec.shape } : {});
  q.figure = s6mMapSVG(sc, s6mShowNames(sc, spec.towns));
  return q;
}
var S6M_VIEWPOOL = ["island", "island", "labrador", "labrador", "full"];
function s6mDraw(families, types) {
  var sc = s6mScenario(s6mpick(families), s6mpick(S6M_VIEWPOOL));
  return s6mBuildQ(sc, s6mMakeQ(sc, s6mpick(types)));
}
function s6mFindScenario(fam, view, groups) {
  var sc = null;
  for (var i = 0; i < 80; i++) {
    sc = s6mScenario(fam, view);
    var okAll = true;
    for (var j = 0; j < groups.length; j++) if (!s6mbyRole(sc, groups[j]).length) { okAll = false; break; }
    if (okAll) return sc;
  }
  return sc;
}
function s6mSkyText(d) {
  if (d.fill >= 4) return " Its station circle is completely filled in: overcast.";
  if (d.fill === 0) return " Its station circle is open: a clear sky.";
  return "";
}
function s6mDescribe(t) {
  return t.name + " plots a temperature of " + t.d.T + " °C and a dewpoint of " + t.d.Td + " °C (a spread of " + (t.d.T - t.d.Td) + " °C), with wind from the " + t.d.windFrom + " at " + t.d.kt + " knots." + s6mSkyText(t.d);
}
function s6mInterp(t) {
  var s = "";
  if (t.d.precip) s += "Its temperature and dewpoint are nearly equal under a filled-in circle, the signature of precipitation falling now. ";
  switch (t.role) {
    case "warmSector": case "warmSectorWet": s += "It sits in the warm sector, in the warm, moist air between the fronts."; break;
    case "behindCold": case "behindColdFar": s += "The cold front has already passed it: colder, drier air behind the front, with northwest winds and rising pressure."; break;
    case "aheadWarm": s += "It is in the cool air ahead of the warm front, where warm air sliding up over it brings steady precipitation."; break;
    case "coldSide": s += "It sits on the cold side of the system, in cooler air away from the fronts."; break;
    case "highNear": case "highEdge": s += "Under the high, the wide temperature-dewpoint spread, light wind and open circle are the fair-weather pattern: sinking air and no precipitation."; break;
    default: s += "Its plot matches its position relative to the system drawn on the map.";
  }
  return s;
}


/* ---------- Selected response: synoptic map items ---------- */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u1-map-read
// CONTEXT: sci-u1-map-fronts
// CONTEXT: sci-u1-map-conditions
// CONTEXT: sci-u1-map-predict
// CONTEXT: sci-u1-cr-mapdescribe
// CONTEXT: sci-u1-cr-airmass
E("sci-u1-map-read", 1, ["SC10.6.5"], 1, "gen", function () {
  return s6mDraw(["cyclone", "coldonly", "high"], ["read"]);
}, ["Temperature is plotted at the upper left of the station circle, dewpoint at the lower left and the coded pressure at the upper right. The wind shaft points out along the direction the wind comes FROM, and the barbs add up to its speed."]);

E("sci-u1-map-fronts", 1, ["SC10.6.4"], 2, "gen", function () {
  return s6mDraw(["cyclone", "coldonly"], ["front", "sector"]);
}, ["Triangles on a front line mark a cold front and semicircles mark a warm front; the symbols always sit on the side toward which the front is moving."]);

E("sci-u1-map-conditions", 1, ["SC10.6.5"], 2, "gen", function () {
  return s6mDraw(["cyclone", "coldonly", "high"], ["precip", "wind", "first"]);
}, ["Compare the station plots. Precipitation goes with a filled-in circle and a temperature almost equal to the dewpoint; wind strength is read from the barbs, and the tightest isobars sit near the low centre."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem states the community's position relative to the front and its plotted temperature and wind, so the map's deciding facts are handed over in words; the answer is the taught frontal-passage (or high-pressure) pattern recognized for that position.
// LEVELBASIS: sci-u1-map-predict=read the taught frontal-passage pattern for a stated map position (SC10.6.4, SC10.6.5)
E("sci-u1-map-predict", 1, ["SC10.6.4", "SC10.6.5"], 2, "gen", function () {
  return s6mDraw(["cyclone", "coldonly", "high"], ["predict"]);
}, ["First work out which side of the front the community is on now. Then picture the air mass that replaces its air as the front passes, and what that does to its temperature, wind and sky."]);

/* ---------- Constructed response: the two held library map types ---------- */

function s6mDescribeDraw(view) {
  var sc = s6mFindScenario("cyclone", view, [["warmSector", "warmSectorWet"], ["behindCold", "behindColdFar"]]);
  var a = s6mpick(s6mbyRole(sc, ["warmSector", "warmSectorWet"]));
  var b = s6mpick(s6mbyRole(sc, ["behindCold", "behindColdFar"]));
  var region = view === "labrador" ? "Labrador" : "the island of Newfoundland and southern Labrador";
  var q = textq("The weather map shows a low-pressure system " + sc.low.where + ", with its fronts drawn across " + region + ". (a) Describe the weather being experienced now at " + a.name + ". Give its plotted temperature and dewpoint, its wind direction and speed, and what the map shows about its sky and precipitation. (2)\n(b) Do the same for " + b.name + ". (2)",
    [a.name + " is in the warm sector and " + b.name + " is behind the cold front; the two station plots differ in temperature, dewpoint spread, wind direction and sky cover"],
    "<b>Model answer:</b> (a) " + s6mDescribe(a) + " " + s6mInterp(a) + " (b) " + s6mDescribe(b) + " " + s6mInterp(b) + "<br><br><b>Marking points:</b> For each community: 1 mark for the plotted values read correctly (temperature, dewpoint, wind direction and speed). 1 mark for the interpretation tied to its position on the map (warm sector or behind the cold front, with the sky and precipitation state that follows).", {});
  q.figure = s6mMapSVG(sc, s6mShowNames(sc, [a.name, b.name]));
  return q;
}
function s6mDescribeHighDraw() {
  var sc = s6mScenario("high", "full");
  var near = s6mbyRole(sc, ["highNear"]);
  var a = near.length ? s6mpick(near) : sc.towns[0];
  var rest = sc.towns.filter(function (t) { return t !== a; });
  var b = s6mpick(rest);
  var q = textq("The weather map shows a high-pressure system " + sc.high.where + ", covering the whole province. (a) Describe the weather being experienced now at " + a.name + ". Give its plotted temperature and dewpoint, its wind direction and speed, and what the map shows about its sky and precipitation. (2)\n(b) Do the same for " + b.name + ". (2)",
    ["Both communities are under the high: light winds, wide temperature-dewpoint spreads, open station circles and no precipitation"],
    "<b>Model answer:</b> (a) " + s6mDescribe(a) + " " + s6mInterp(a) + " (b) " + s6mDescribe(b) + " " + s6mInterp(b) + "<br><br><b>Marking points:</b> For each community: 1 mark for the plotted values read correctly (temperature, dewpoint, wind direction and speed). 1 mark for the fair-weather interpretation tied to the high (sinking air, wide spread, light wind, no precipitation).", {});
  q.figure = s6mMapSVG(sc, s6mShowNames(sc, [a.name, b.name]));
  return q;
}

E("sci-u1-cr-mapdescribe", 1, ["SC10.6.5", "SC10.6.4"], 2, "var", varset([
  function () { return s6mDescribeDraw("island"); },
  function () { return s6mDescribeDraw("labrador"); },
  function () { return s6mDescribeHighDraw(); }
]));

function s6mAirmassDraw(view) {
  var sc = s6mFindScenario("cyclone", view, [["warmSector", "warmSectorWet"], ["behindCold", "behindColdFar"]]);
  var w = s6mpick(s6mbyRole(sc, ["warmSector", "warmSectorWet"]));
  var c = s6mpick(s6mbyRole(sc, ["behindCold", "behindColdFar"]));
  var q = textq("The weather map shows a low-pressure system " + sc.low.where + ", with its fronts drawn across the province. (a) Which air mass is affecting " + w.name + " now? Give two pieces of evidence from its station plot. (2)\n(b) Which air mass is affecting " + c.name + " now? (1)",
    ["Maritime Tropical (mT) air over " + w.name + "; Continental Polar (cP) air over " + c.name],
    "<b>Model answer:</b> (a) Maritime Tropical (mT). " + w.name + " plots a warm temperature of " + w.d.T + " °C with a dewpoint of " + w.d.Td + " °C close behind it, so the air is warm and moist, and its wind from the " + w.d.windFrom + " is bringing that air up from the warm Atlantic to the south: a maritime, tropical source. (b) Continental Polar (cP). " + c.name + " plots a cold temperature of " + c.d.T + " °C with a dewpoint of only " + c.d.Td + " °C, so the air is cold and dry, and its northwest wind is bringing it off the land interior: a continental, polar source.<br><br><b>Marking points:</b> 1 mark for Maritime Tropical (mT) over " + w.name + ". 1 mark for two evidence points from its plot (warm temperature, high dewpoint or small spread, southerly wind off the ocean). 1 mark for Continental Polar (cP) over " + c.name + " (cold, dry air on a northwest flow is the evidence expected).", {});
  q.figure = s6mMapSVG(sc, s6mShowNames(sc, [w.name, c.name]));
  return q;
}

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The student applies the taught air-mass criteria (temperature, dewpoint spread, wind origin) to two station plots and cites them; the evidence required is the criteria themselves, run in their standard direction.
// LEVELBASIS: sci-u1-cr-airmass=classify air masses from station-plot evidence against the taught criteria (SC10.6.4)
E("sci-u1-cr-airmass", 1, ["SC10.6.4"], 2, "var", varset([
  function () { return s6mAirmassDraw("island"); },
  function () { return s6mAirmassDraw("labrador"); },
  function () { return s6mAirmassDraw("full"); }
]));

/* ---------- Radar composite reader (scope item 4, December 15, 2026) ----------
   Echo blobs are drawn on the same provincial map, island view. Every
   community's echo level is computed from the blob geometry (a community
   inside a blob's core reads one level higher), and the keys are taken
   from those computed levels, so the figure, the question and the key
   always agree. The figure carries its echo intensity scale as a legend
   strip on the figure itself. Rocky Harbour, one of the communities the
   course's own radar questions ask about, is added at its coastline
   position north of Deer Lake; it is not one of the synoptic engine's
   station towns. */
var S6R_LEVELS = [
  { c: "#5da85f", name: "Light" },
  { c: "#e8cf4a", name: "Moderate" },
  { c: "#ef8f2c", name: "Heavy" },
  { c: "#d63a2f", name: "Very heavy" }
];
var S6R_TOWNS = S6M_TOWNS.filter(function (t) { return S6M_VIEW_TOWNS.island.indexOf(t.name) >= 0; })
  .concat([{ name: "Rocky Harbour", x: 346, y: 600 }]);
function s6rLevelAt(blobs, x, y) {
  var lv = -1;
  blobs.forEach(function (b) {
    var d = Math.hypot(x - b.cx, y - b.cy);
    if (d <= b.r * 0.52) lv = Math.max(lv, Math.min(3, b.lv + 1));
    else if (d <= b.r) lv = Math.max(lv, b.lv);
  });
  return lv;
}
function s6rScenario() {
  var i, blobs, towns;
  for (i = 0; i < 160; i++) {
    var anchors = s6mshuf(S6R_TOWNS.slice()).slice(0, s6mri(2, 3));
    blobs = anchors.map(function (t, k) {
      return { cx: t.x + s6mri(-38, 38), cy: t.y + s6mri(-30, 30), r: s6mri(36, 60), lv: k === 0 ? s6mri(2, 3) : s6mri(0, 2) };
    });
    towns = S6R_TOWNS.map(function (t) { return { name: t.name, x: t.x, y: t.y, lv: s6rLevelAt(blobs, t.x, t.y) }; });
    var maxLv = Math.max.apply(null, towns.map(function (t) { return t.lv; }));
    var atMax = towns.filter(function (t) { return t.lv === maxLv; });
    var wet = towns.filter(function (t) { return t.lv >= 0; });
    var dry = towns.filter(function (t) { return t.lv < 0; });
    if (maxLv >= 2 && atMax.length === 1 && wet.length >= 4 && dry.length >= 3)
      return { blobs: blobs, towns: towns, maxLv: maxLv };
  }
  blobs = [{ cx: 346, cy: 600, r: 40, lv: 2 }, { cx: 459, cy: 635, r: 42, lv: 1 }, { cx: 326, cy: 656, r: 38, lv: 0 }];
  towns = S6R_TOWNS.map(function (t) { return { name: t.name, x: t.x, y: t.y, lv: s6rLevelAt(blobs, t.x, t.y) }; });
  return { blobs: blobs, towns: towns, maxLv: Math.max.apply(null, towns.map(function (t) { return t.lv; })) };
}
function s6rLegend(V) {
  var p = V.vb.split(" "), vw = +p[2], vh = +p[3], y0 = vh;
  var out = s6mLegendBand(vw, y0);
  var colW = (vw - 12) / 4;
  for (var i = 0; i < 4; i++) {
    var x = 6 + i * colW;
    out += '<rect x="' + (x + 2) + '" y="' + (y0 + 19) + '" width="24" height="12" fill="' + S6R_LEVELS[i].c + '" stroke="' + S6M_INK + '" stroke-width="0.8"/>';
    out += figText(x + 31, y0 + 29, S6R_LEVELS[i].name, 9.5, false, "start");
  }
  out += figText(8, y0 + 50, "Radar echo intensity. No colour over a community means no precipitation was detected there.", 9.5, false, "start", { fill: S6M_INK });
  return out;
}
function s6rMapSVG(sc) {
  var V = S6M_VIEWS.island;
  var body = s6mMapBody({ view: "island", W: 560, H: 773, towns: [] }, []);
  var sorted = sc.blobs.slice().sort(function (a, b) { return a.lv - b.lv; });
  sorted.forEach(function (b) {
    body += '<circle cx="' + b.cx + '" cy="' + b.cy + '" r="' + b.r + '" fill="' + S6R_LEVELS[b.lv].c + '" opacity="0.65"/>';
    body += '<circle cx="' + b.cx + '" cy="' + b.cy + '" r="' + Math.round(b.r * 0.52) + '" fill="' + S6R_LEVELS[Math.min(3, b.lv + 1)].c + '" opacity="0.85"/>';
  });
  sc.towns.forEach(function (t) {
    body += '<circle cx="' + t.x + '" cy="' + t.y + '" r="3.4" fill="' + S6M_INK + '" stroke="#fff" stroke-width="1.1"/>';
    if (t.name === "Rocky Harbour") body += figText(t.x - 8, t.y + 3, t.name, 10.5, true, "end");
    else if (t.name === "Burgeo") body += figText(t.x + 8, t.y + 3, t.name, 10.5, true, "start");
    else body += figText(t.x, t.y + 15, t.name, 10.5, true, "middle");
  });
  return s6mFigure(V, body, s6rLegend(V));
}
function s6rDraw() {
  var sc = s6rScenario();
  var wet = sc.towns.filter(function (t) { return t.lv >= 0; });
  var dry = sc.towns.filter(function (t) { return t.lv < 0; });
  var top = sc.towns.filter(function (t) { return t.lv === sc.maxLv; })[0];
  var type = s6mpick(["heaviest", "wet", "dry", "intensity"]);
  var tail = " Coloured areas are precipitation echoes, and the key at the bottom of the map gives the intensity scale.";
  var q;
  if (type === "heaviest") {
    var others = s6mshuf(sc.towns.filter(function (t) { return t !== top; })).slice(0, 3);
    q = mcq("On this radar map, which community is receiving the heaviest precipitation right now?" + tail,
      top.name, others.map(function (t) { return t.name; }),
      top.name + " sits under the strongest echoes on the map, in the " + S6R_LEVELS[sc.maxLv].name.toLowerCase() + " band of the key. Every other community is under weaker echoes or none at all.", {});
  } else if (type === "wet") {
    var w = s6mpick(wet);
    var ds = s6mshuf(dry).slice(0, 3);
    q = mcq("On this radar map, which community is receiving precipitation right now?" + tail,
      w.name, ds.map(function (t) { return t.name; }),
      w.name + " is covered by echoes (" + S6R_LEVELS[w.lv].name.toLowerCase() + " on the key), so precipitation is reaching the ground there. The other three communities have no echo colour over them, which on a radar map means no precipitation was detected there.", {});
  } else if (type === "dry") {
    var d0 = s6mpick(dry);
    var ws = s6mshuf(wet).slice(0, 3);
    q = mcq("On this radar map, which community is NOT receiving precipitation right now?" + tail,
      d0.name, ws.map(function (t) { return t.name; }),
      d0.name + " has no echo colour over it, and on a radar composite no echo means no precipitation was detected there. The other three communities are all under echoes.", {});
  } else {
    q = mcq("On this radar map, what is the heaviest precipitation shown anywhere?" + tail,
      S6R_LEVELS[sc.maxLv].name, S6R_LEVELS.filter(function (l) { return l.name !== S6R_LEVELS[sc.maxLv].name; }).map(function (l) { return l.name; }),
      "The strongest echoes on the map, over " + top.name + ", reach the " + S6R_LEVELS[sc.maxLv].name.toLowerCase() + " band of the key at the bottom of the map. No echo anywhere reaches a stronger band than that.", {});
  }
  q.figure = s6rMapSVG(sc);
  return q;
}

E("sci-u1-radar-read", 1, ["SC10.6.5"], 1, "gen", function () {
  return s6rDraw();
}, ["The key at the bottom of the map is the intensity scale: green is light precipitation, and the colours step up through yellow and orange to red for the heaviest. No colour over a community means the radar detected no precipitation there."]);

/* ----- bank-u1-national.js ----- */
/* Science 1206, Unit 1 (Weather): national analysis chart and satellite
   varsets, built December 15, 2026 for items 5 and 6 of the Weather
   Figure Parity Scope. The figures are real Environment and Climate
   Change Canada products (the "Canadian Weather at a Glance" jet stream
   analysis chart and the MSC/SMC GOES East infrared composite), each
   carrying its own printed legend and scale, with lettered areas A to D
   added. No figure is a chart the course assesses on: every chart was
   checked by printed valid date and by eye against the harvested
   assessed charts (March and April 2024) and none matches; the full
   acquisition, licensing and exclusion record is
   sci1206-national-varset-record-2026-12-15.md in the science goal's
   hidden_files. Licensing: ECCC Data Services End-use Licence v2.1.1;
   attribution line carried in every explanation below:
   Data Source: Environment and Climate Change Canada.
   Overlay rule (settled December 15, 2026): the guide-named families
   (fronts, jet stream, isobars, isotherms, pressure systems) are the
   core; this product draws pressure centres and jet stream arrows.
   Thunderstorm and freezing rain symbols are read only through the
   chart's own printed legend, which is all the questions ask.        */

// LEVELBASIS: sci-u1-jetchart-01-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-03-l2=identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-04-l2=two-part chart read in selected response: temperature band from the scale plus absence of precipitation symbols near a high (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-05-l2=identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-06-l2=identify the marked centre and apply the weather a high pressure centre brings (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-07-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)
// LEVELBASIS: sci-u1-jetchart-10-l2=two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u1-jetchart-01
// CONTEXT: sci-u1-jetchart-01-l2
// CONTEXT: sci-u1-jetchart-02
// CONTEXT: sci-u1-jetchart-03
// CONTEXT: sci-u1-jetchart-03-l2
// CONTEXT: sci-u1-jetchart-04
// CONTEXT: sci-u1-jetchart-04-l2
// CONTEXT: sci-u1-jetchart-05
// CONTEXT: sci-u1-jetchart-05-l2
// CONTEXT: sci-u1-jetchart-06
// CONTEXT: sci-u1-jetchart-06-l2
// CONTEXT: sci-u1-jetchart-07
// CONTEXT: sci-u1-jetchart-07-l2
// CONTEXT: sci-u1-jetchart-08
// CONTEXT: sci-u1-jetchart-09
// CONTEXT: sci-u1-jetchart-10
// CONTEXT: sci-u1-jetchart-10-l2
// CONTEXT: sci-u1-goes-01
// CONTEXT: sci-u1-goes-02
// CONTEXT: sci-u1-goes-03
// CONTEXT: sci-u1-goes-04
// CONTEXT: sci-u1-goes-05
E("sci-u1-jetchart-01", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for February 3, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B sits on the darkest blue shading along the mainland Arctic coast. On the temperature scale printed at the left of the chart, that colour is about -30 C or colder, colder than any other lettered area. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for February 3, 2025?",
      "D",
      ["A", "B", "C"],
      "Area D, over the southern United States, sits on the pale tan shading, about 10 to 20 C on the chart scale. Every other lettered area is shaded blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the February 3, 2025 jet stream map?",
      "Snow",
      ["Rain", "Freezing rain", "Thunderstorms"],
      "Area C, over Quebec, is covered with cross symbols. The legend across the top of the chart shows that crosses mean snow. The diagonal lines that mean rain cover other areas, and no triangle or zigzag symbols appear at C. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-01-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area C on the February 3, 2025 jet stream map?",
      "Cold, about -10 to -20 C, with snow",
      ["Cold, about -10 to -20 C, with rain", "Mild, about 0 to 10 C, with snow", "Very cold, below -30 C, with clear skies"],
      "Area C is shaded light blue, the -10 to -20 C band on the chart scale, and it is covered with cross symbols, which the legend shows mean snow. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area A sits beside a centre marked H 1056 on the February 3, 2025 jet stream map. What weather is the area near A most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1056 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-02-03.jpg" alt="Environment and Climate Change Canada jet stream map valid for February 3, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-02", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for March 7, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest shading under any letter. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for March 7, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are all shaded blue or cyan, at or below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the March 7, 2025 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, on the British Columbia coast, is covered with diagonal lines. The legend across the top of the chart shows that diagonal lines mean rain. Snow crosses cover much of the country further east, but not C. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-03-07.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 7, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-03", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for May 17, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale. This is a mild spring chart, and A is the only lettered area at or below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for May 17, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, sits on orange and pink shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the May 17, 2025 jet stream map?",
      "Thunderstorms",
      ["Snow", "Rain", "Freezing rain"],
      "Area C, over the eastern United States, sits in a field of zigzag symbols. The legend across the top of the chart shows that the zigzag symbol means thunderstorms. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-03-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area D sits beside a centre marked L 991 on the May 17, 2025 jet stream map. What weather is the area near D most likely having?",
      "Cloudy and unsettled, under low pressure",
      ["Fair and dry, under low pressure", "Cloudy and unsettled, under high pressure", "Fair and dry, under high pressure"],
      "The centre is marked L, a low pressure centre, and low pressure brings cloudy, unsettled weather as air rises and cools. The value 991 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-05-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for May 17, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "Low pressure usually means cloudy and unsettled; high pressure usually means fair and dry.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-04", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for July 16, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale. Everywhere else under a letter is warm July weather, well above freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for July 16, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the western United States, sits on red shading, about 30 to 40 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the July 16, 2025 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, near Atlantic Canada, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. The zigzag thunderstorm symbols stay south of C, over the eastern United States. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("The red jet stream arrows cross Quebec and Labrador on the July 16, 2025 map. They point mainly toward the",
      "northeast",
      ["southeast", "northwest", "southwest"],
      "The red arrows sweep from Manitoba across Quebec and Labrador and out over the Atlantic, each one pointing northeast. The jet stream on this chart flows from the southwest toward the northeast. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, follow two or three of them in the same region and judge the direction they share."]);

E("sci-u1-jetchart-04-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Which description best matches the weather at area D on the July 16, 2025 jet stream map?",
      "Warm, about 10 to 20 C, and fair, with no precipitation shown",
      ["Warm, about 10 to 20 C, with rain", "Hot, about 30 to 40 C, and fair", "Cool, about 0 to 10 C, with snow"],
      "Area D, over Labrador, is shaded tan, the 10 to 20 C band on the chart scale, and no precipitation symbols are drawn at D. It sits near a high pressure centre (H 1014), which fits fair weather. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-07-16.jpg" alt="Environment and Climate Change Canada jet stream map valid for July 16, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["A description has two parts: read the temperature from the scale, then check which precipitation symbols, if any, are drawn at the letter.", "No symbol at a letter means no precipitation is shown there.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-05", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for October 12, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on cyan shading, about 0 to -10 C on the chart scale, the only lettered area below freezing on this chart. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for October 12, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the south central United States, sits on pink shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the October 12, 2025 jet stream map?",
      "Snow",
      ["Rain", "Freezing rain", "Thunderstorms"],
      "Area C, over Manitoba, sits in a field of cross symbols, which the legend across the top of the chart shows mean snow. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Across the southern part of the October 12, 2025 map, the red jet stream arrows point mainly toward the",
      "east",
      ["west", "north", "south"],
      "The red arrows across the southern United States each point east, so the jet stream there flows from west to east. Other arrows on this chart curve in other directions, which is why the question fixes one region. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-05-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area D sits beside a centre marked L 983 on the October 12, 2025 jet stream map. What weather is the area near D most likely having?",
      "Cloudy and unsettled, under low pressure",
      ["Fair and dry, under low pressure", "Cloudy and unsettled, under high pressure", "Fair and dry, under high pressure"],
      "The centre is marked L, a low pressure centre, and low pressure brings cloudy, unsettled weather as air rises and cools. At 983 hPa this is a deep low. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-10-12.jpg" alt="Environment and Climate Change Canada jet stream map valid for October 12, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "Low pressure usually means cloudy and unsettled; high pressure usually means fair and dry.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-06", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for November 18, 2025?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for November 18, 2025?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are shaded cyan or blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the November 18, 2025 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over California, sits in a cluster of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Along the Pacific coast on the November 18, 2025 map, the red jet stream arrows point mainly toward the",
      "south",
      ["north", "east", "west"],
      "The red arrows along the Pacific coast each point down the coast, toward the south, so the jet stream there flows from north to south. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-06-l2", 1, ["SC10.6.5"], 2, "gen", function () {
    return mcq("Area A sits beside a centre marked H 1062 on the November 18, 2025 jet stream map. What weather is the area near A most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and at 1062 hPa it is a very strong one. High pressure brings fair, dry weather as air sinks. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2025-11-18.jpg" alt="Environment and Climate Change Canada jet stream map valid for November 18, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled.", "The number beside the letter is the pressure at the centre, in hectopascals."]);

E("sci-u1-jetchart-07", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for January 14, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on the darkest blue shading on the chart, about -30 to -40 C on the temperature scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for January 14, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the eastern United States, sits on pale tan shading, about 10 to 20 C on the chart scale. The other lettered areas are all shaded blue, well below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the January 14, 2026 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over the Prairies, sits in a band of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Snow crosses surround the band, but the symbols at C itself are triangles. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-07-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area A on the January 14, 2026 jet stream map?",
      "Very cold, about -30 to -40 C, with snow",
      ["Very cold, about -30 to -40 C, with rain", "Cold, about -10 to -20 C, with snow", "Mild, about 0 to 10 C, with clear skies"],
      "Area A is shaded the darkest blue on the chart, the -30 to -40 C band on the temperature scale, and cross symbols around it mean snow, as the legend shows. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area D sits beside a centre marked H 1010 on the January 14, 2026 jet stream map. What weather is the area near D most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1010 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-01-14.jpg" alt="Environment and Climate Change Canada jet stream map valid for January 14, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-jetchart-08", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for March 17, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on dark blue shading, about -20 to -30 C on the chart scale, the coldest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for March 17, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southwestern United States, sits on orange-tan shading, about 10 to 20 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the March 17, 2026 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, on the British Columbia coast, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Along the coast of Labrador on the March 17, 2026 map, the red jet stream arrows point mainly toward the",
      "north",
      ["south", "east", "west"],
      "The red arrows run up the coast of Quebec and Labrador, each one pointing north, so the jet stream there flows from south to north. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-03-17.jpg" alt="Environment and Climate Change Canada jet stream map valid for March 17, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-09", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for September 25, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A, over Greenland, sits on blue shading, about -10 to -20 C on the chart scale. This is a warm September chart, and A is the only lettered area below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for September 25, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern Prairies, sits on pink and tan shading, about 20 to 30 C on the chart scale, the warmest of the lettered areas. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the September 25, 2026 jet stream map?",
      "Rain",
      ["Snow", "Freezing rain", "Thunderstorms"],
      "Area C, near Atlantic Canada, is covered with diagonal lines, which the legend across the top of the chart shows mean rain. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Across Hudson Bay on the September 25, 2026 map, the red jet stream arrows point mainly toward the",
      "east",
      ["west", "north", "south"],
      "The red arrows cross Hudson Bay from its western shore to its eastern shore, each one pointing east, so the jet stream there flows from west to east. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-09-25.jpg" alt="Environment and Climate Change Canada jet stream map valid for September 25, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "For the arrows, judge only the region the question names."]);

E("sci-u1-jetchart-10", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the lowest temperatures on the jet stream map valid for December 6, 2026?",
      "A",
      ["B", "C", "D"],
      "Area A sits on the dark blue pool over the Keewatin region, about -30 C or colder on the chart scale, the coldest shading under any letter on this chart. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the highest temperatures on the jet stream map valid for December 6, 2026?",
      "B",
      ["A", "C", "D"],
      "Area B, over the southern United States, sits on pale yellow shading, about 0 to 10 C on the chart scale. The other lettered areas are shaded cyan or blue, below freezing. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("What precipitation is shown at area C on the December 6, 2026 jet stream map?",
      "Freezing rain",
      ["Snow", "Rain", "Thunderstorms"],
      "Area C, over Alberta, sits in a cluster of triangle symbols. The legend across the top of the chart shows that triangles mean freezing rain. Snow crosses surround the cluster, but the symbols at C itself are triangles. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Start with the temperature scale printed at the left of the chart.", "Use the legend across the top of the chart for the precipitation symbols.", "Compare all four lettered areas before you choose."]);

E("sci-u1-jetchart-10-l2", 1, ["SC10.6.5"], 2, "var", varset([
  function () {
    return mcq("Which description best matches the weather at area A on the December 6, 2026 jet stream map?",
      "Very cold, about -20 to -40 C, with snow",
      ["Very cold, about -20 to -40 C, with rain", "Cool, about 0 to -10 C, with snow", "Cold, about -10 to -20 C, and dry with clear skies"],
      "Area A sits on the dark blue pool over the Keewatin region, the coldest shading on the chart (the -20 to -40 C end of the scale), and cross symbols around it mean snow, as the legend shows. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Area D sits beside a centre marked H 1029 on the December 6, 2026 jet stream map. What weather is the area near D most likely having?",
      "Fair and dry, under high pressure",
      ["Cloudy and wet, under high pressure", "Fair and dry, under low pressure", "Stormy and wet, under low pressure"],
      "The centre is marked H, a high pressure centre, and high pressure brings fair, dry weather as air sinks. The value 1029 is the centre's pressure in hectopascals. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/jet-2026-12-06.jpg" alt="Environment and Climate Change Canada jet stream map valid for December 6, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["A description has two parts: read the temperature from the scale, then the precipitation from the legend.", "H means high pressure and L means low pressure on this chart.", "High pressure usually means fair and dry; low pressure usually means cloudy and unsettled."]);

E("sci-u1-goes-01", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (June 10, 2025)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the central United States, is plain green, which means the warm ground shows through with little cloud. Areas A and D are covered with white and grey cloud, and area C sits at a storm cluster coloured orange and red. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-06-10.jpg" alt="GOES East infrared satellite image for June 10, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (June 10, 2025)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits at the storm cluster over Texas and the Gulf coast, coloured orange and red, the coldest cloud tops on the scale. Tall storm clouds have very cold tops because their tops reach high into the atmosphere. Area B is clear green and areas A and D have only white and grey cloud, whose tops are warmer and lower. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-06-10.jpg" alt="GOES East infrared satellite image for June 10, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Orange, red and yellow mean very cold cloud tops, which means tall storm cloud."]);

E("sci-u1-goes-02", 1, ["SC10.6.5"], 1, "gen", function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (July 19, 2025)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the southeastern United States, is plain green, which means the warm ground shows through with little cloud. Area A is under grey cloud with a storm patch, area C sits in the large storm system over the central states, and area D has cloud swirls over the Atlantic. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2025-07-19.jpg" alt="GOES East infrared satellite image for July 19, 2025, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
}, ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Compare all four lettered areas before you choose."]);

E("sci-u1-goes-03", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (January 9, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm surface with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "D",
      ["A", "B", "C"],
      "Area D, over the Atlantic Ocean, is plain green, which means little cloud and the warmer surface showing through. Area A sits in a large Pacific storm coloured yellow and orange, area B is under grey cloud, and area C sits in a storm band over Quebec coloured orange. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-01-09.jpg" alt="GOES East infrared satellite image for January 9, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (January 9, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "A",
      ["B", "C", "D"],
      "Area A sits in the large storm off the British Columbia coast, coloured yellow, the coldest cloud tops on this image. Area C's storm band is orange, a step warmer on the scale, area B has only grey cloud, and area D is clear. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-01-09.jpg" alt="GOES East infrared satellite image for January 9, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm surface is showing, so there is little cloud.", "Yellow is colder than orange on the scale, so yellow cloud tops are taller."]);

E("sci-u1-goes-04", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (July 18, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "B",
      ["A", "C", "D"],
      "Area B, over the central United States, is plain green, which means the warm ground shows through with little cloud. Area A sits at a storm patch over the northern Prairies, area C sits in the storm system over Quebec and Labrador, and area D is under grey cloud near Hudson Bay. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-07-18.jpg" alt="GOES East infrared satellite image for July 18, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (July 18, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits in the storm system over Quebec and Labrador, where the cloud tops are coloured yellow and orange, the coldest on this image. Area A's storm patch is only orange, area B is clear green, and area D has grey cloud with warmer tops. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-07-18.jpg" alt="GOES East infrared satellite image for July 18, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "Orange, red and yellow mean very cold cloud tops, which means tall storm cloud."]);

E("sci-u1-goes-05", 1, ["SC10.6.5"], 1, "var", varset([
  function () {
    return mcq("Which lettered area has the clearest skies on this infrared satellite image (December 15, 2026)? The scale at the bottom of the image gives cloud top temperatures: green areas are warm ground with little cloud, white and grey are cloud, and orange, red and yellow mark the coldest, tallest storm cloud tops.",
      "D",
      ["A", "B", "C"],
      "Area D, over the southwestern United States, is plain green, which means the warm ground shows through with little cloud. Area A sits in a Pacific storm, area B is under grey cloud beside a storm band, and area C sits in the large Atlantic storm. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-12-15.jpg" alt="GOES East infrared satellite image for December 15, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  },
  function () {
    return mcq("Which lettered area has the tallest, thickest cloud on this infrared satellite image (December 15, 2026)? The scale at the bottom of the image gives cloud top temperatures: the colder the colour (orange, red, yellow), the taller and thicker the cloud.",
      "C",
      ["A", "B", "D"],
      "Area C sits in the large Atlantic storm, where the cloud tops reach the darkest red and black on the scale, the coldest tops on this image. Area A's Pacific storm reaches yellow and red, area B has an orange band beside grey cloud, and area D is clear. Data Source: Environment and Climate Change Canada.",
      { figure: '<img src="banks/sci-1206/assets/goes-2026-12-15.jpg" alt="GOES East infrared satellite image for December 15, 2026, with lettered areas A, B, C and D" style="max-width:100%;height:auto">' });
  }
]), ["Read the scale at the bottom of the image first: it is the key to every colour.", "Green means the warm ground is showing, so there is little cloud.", "The darkest red and black on the scale are the coldest tops of all."]);

/* ----- bank-u2.js ----- */
// CRMARKS: sci-u2-cr-naming=4
// CRMARKS: sci-u2-cr-balance=3
// CRMARKS: sci-u2-cr-rates=3
// CRMARKS: sci-u2-cr-nomenclature=2
// CRMARKS: sci-u2-cr-neutral=4
// CRMARKS: sci-u2-cr-identify-solutions=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: sci-u2-name-simple=2
// CRMARKS: sci-u2-name-advanced=3
// CRMARKS: sci-u2-formula-simple=2
// CRMARKS: sci-u2-formula-poly=3
// CRMARKS: sci-u2-name-molecular=3
// CRMARKS: sci-u2-naming-rules=2
// CRMARKS: sci-u2-formula-atoms=3
// CRMARKS: sci-u2-balance-sd=3
// CRMARKS: sci-u2-balance-cr=3
// CRMARKS: sci-u2-eq-atoms=4
// CRMARKS: sci-u2-mass-basic=3
// CRMARKS: sci-u2-conservation-why=3
// CRMARKS: sci-u2-classify-basic=3
// CRMARKS: sci-u2-classify-replacement=3
// CRMARKS: sci-u2-types-def=2
// CRMARKS: sci-u2-base-properties=2
// CRMARKS: sci-u2-ph-scale=2
// CRMARKS: sci-u2-ph-compare=3
// CRMARKS: sci-u2-indicators=3
// CRMARKS: sci-u2-acid-formulas=3
// CRMARKS: sci-u2-salts=3
// CRMARKS: sci-u2-neut-equation=3
// CRMARKS: sci-u2-neut-apps=3
// CRMARKS: sci-u2-neut-reason=4
// CRMARKS: sci-u2-rates-factors=2
// CRMARKS: sci-u2-collision=3
// CRMARKS: sci-u2-rate-scenarios=3
// CRMARKS: sci-u2-rates-curve=4
// CRMARKS: sci-u2-catalyst-curve=4
// CRMARKS: sci-u2-rates-experiment=4
// CRMARKS: sci-u2-whmis-symbols=2
// CRMARKS: sci-u2-whmis-safety=2
// CRMARKS: sci-u2-whmis-images=2
// CRMARKS: sci-u2-products=3
// CRMARKS: sci-u2-identify=3
// CRMARKS: sci-u2-symbolic-read=3
// CRMARKS: sci-u2-acid-rain=4
// CRMARKS: sci-u2-ion-count=3
// CRMARKS: sci-u2-stse-product-categories=3
// CRMARKS: sci-u2-stse-without-reaction=3
// CRMARKS: sci-u2-stse-hazard-symbols=3
// CRMARKS: sci-u2-stse-nomenclature=2
// CRMARKS: sci-u2-stse-trivial-names=2
// CRMARKS: sci-u2-stse-name-formula=3
// CRMARKS: sci-u2-stse-predict-properties=3
// CRMARKS: sci-u2-stse-one-name=3
// CRMARKS: sci-u2-stse-nomenclature-case=4
// CRMARKS: sci-u2-stse-antacid=2
// CRMARKS: sci-u2-stse-everyday-neutralization=3
// CRMARKS: sci-u2-stse-liming=3
// CRMARKS: sci-u2-stse-ph-control=3
// CRMARKS: sci-u2-stse-oven-cleaner=4
// CRMARKS: sci-u2-stse-antacid-equation=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: sci-u2-name-simple=a
// BIMODAL: sci-u2-name-advanced=a
// BIMODAL: sci-u2-formula-simple=a
// BIMODAL: sci-u2-formula-poly=a
// BIMODAL: sci-u2-name-molecular=a
// BIMODAL: sci-u2-naming-rules=b
// BIMODAL: sci-u2-formula-atoms=a
// BIMODAL: sci-u2-balance-sd=a
// BIMODAL: sci-u2-balance-cr=a
// BIMODAL: sci-u2-eq-atoms=a
// BIMODAL: sci-u2-mass-basic=b
// BIMODAL: sci-u2-conservation-why=b
// BIMODAL: sci-u2-classify-basic=a
// BIMODAL: sci-u2-classify-replacement=a
// BIMODAL: sci-u2-types-def=b
// BIMODAL: sci-u2-base-properties=a
// BIMODAL: sci-u2-ph-scale=b
// BIMODAL: sci-u2-ph-compare=b
// BIMODAL: sci-u2-indicators=b
// BIMODAL: sci-u2-acid-formulas=a
// BIMODAL: sci-u2-salts=b
// BIMODAL: sci-u2-neut-equation=a
// BIMODAL: sci-u2-neut-apps=b
// BIMODAL: sci-u2-neut-reason=b
// BIMODAL: sci-u2-rates-factors=b
// BIMODAL: sci-u2-collision=b
// BIMODAL: sci-u2-rate-scenarios=b
// BIMODAL: sci-u2-rates-curve=b
// BIMODAL: sci-u2-catalyst-curve=b
// BIMODAL: sci-u2-rates-experiment=b
// BIMODAL: sci-u2-whmis-symbols=b
// BIMODAL: sci-u2-whmis-safety=b
// BIMODAL: sci-u2-whmis-images=b
// BIMODAL: sci-u2-products=a
// BIMODAL: sci-u2-identify=b
// BIMODAL: sci-u2-symbolic-read=b
// BIMODAL: sci-u2-acid-rain=b
// BIMODAL: sci-u2-ion-count=a
// BIMODAL: sci-u2-stse-product-categories=b
// BIMODAL: sci-u2-stse-without-reaction=b
// BIMODAL: sci-u2-stse-hazard-symbols=b
// BIMODAL: sci-u2-stse-nomenclature=b
// BIMODAL: sci-u2-stse-trivial-names=b
// BIMODAL: sci-u2-stse-name-formula=b
// BIMODAL: sci-u2-stse-predict-properties=b
// BIMODAL: sci-u2-stse-one-name=b
// BIMODAL: sci-u2-stse-nomenclature-case=b
// BIMODAL: sci-u2-stse-antacid=b
// BIMODAL: sci-u2-stse-everyday-neutralization=b
// BIMODAL: sci-u2-stse-liming=b
// BIMODAL: sci-u2-stse-ph-control=b
// BIMODAL: sci-u2-stse-oven-cleaner=b
// BIMODAL: sci-u2-stse-antacid-equation=b
// Science 1206 Unit 2 bank: Chemical Reactions (SC10.8.1 to 8.6, plus
// the SC10.7.1 to 7.3 STSE tranche added Nov 19, 2026 at the end of
// this file).
// Original entries written for this app from the question types in
// the source analysis. Chemistry is the course's generator showcase:
// naming, formulas, balancing and classification are generated from
// the ion and species tables in bank-helpers.js and validated by
// brute-force draws; the balancer solves coefficients by search and
// every generated equation is verified atom by atom before use.

function s6ionName(cat, an) { return cat.name + " " + an.name; }
function s6ionFormula(cat, an) { return s6fsub(s6formula(cat, an)); }

/* ---------- SC10.8.1 Naming and formulas ---------- */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u2-neut-apps
// CONTEXT: sci-u2-neut-reason
// CONTEXT: sci-u2-rate-scenarios
// CONTEXT: sci-u2-cr-rates
// CONTEXT: sci-u2-cr-neutral
// CONTEXT: sci-u2-cr-identify-solutions
E("sci-u2-name-simple", 2, ["SC10.8.1"], 1, "gen", function () {
  var cat = s6pick(S6_CATIONS), an = s6pick(S6_ANIONS);
  var f = s6ionFormula(cat, an), nm = s6ionName(cat, an);
  var d1 = s6ionName(s6pick(S6_CATIONS.filter(function (c) { return c !== cat; })), an);
  var d2 = s6ionName(cat, s6pick(S6_ANIONS.filter(function (a) { return a !== an; })));
  var d3 = s6ionName(s6pick(S6_CATIONS.filter(function (c) { return c !== cat; })), s6pick(S6_ANIONS.filter(function (a) { return a !== an; })));
  var dis = [d1, d2, d3].filter(function (x, i, a) { return x !== nm && a.indexOf(x) === i; });
  while (dis.length < 3) dis.push("sodium chloride");
  return mcq("What is the name of the compound " + f + "?",
    nm, dis.slice(0, 3),
    "The cation (positive ion) is named first: " + cat.sym + " is " + cat.name + ". The anion is " + an.sym + ", named " + an.name + " (a nonmetal's name ends in -ide in a binary compound). Together: " + nm + ".",
    { f: f, nm: nm });
}, ["Name the positive ion first, then the negative ion with its -ide ending."]);

E("sci-u2-name-advanced", 2, ["SC10.8.1"], 2, "gen", function () {
  var useMulti = Math.random() < 0.5;
  var cat, an;
  if (useMulti) { cat = s6pick(S6_CATIONS_MULTI); an = s6pick(S6_ANIONS.concat(S6_ANIONS_POLY)); }
  else { cat = Math.random() < 0.4 ? S6_NH4 : s6pick(S6_CATIONS); an = s6pick(S6_ANIONS_POLY); }
  var f = s6ionFormula(cat, an), nm = s6ionName(cat, an);
  var dis = [];
  if (useMulti) {
    var sib = S6_CATIONS_MULTI.filter(function (c) { return c.sym === cat.sym && c !== cat; })[0];
    if (sib) dis.push(s6ionName(sib, an));
  }
  dis.push(s6ionName(cat, s6pick(S6_ANIONS.concat(S6_ANIONS_POLY).filter(function (a) { return a !== an; }))));
  dis.push(s6ionName(s6pick(S6_CATIONS.filter(function (c) { return c.name !== cat.name; })), an));
  dis = dis.filter(function (x, i, a) { return x !== nm && a.indexOf(x) === i; });
  while (dis.length < 3) dis.push("iron(II) oxide");
  return mcq("What is the name of the compound " + f + "?",
    nm, dis.slice(0, 3),
    "Read the ions from the formula: the cation is " + cat.name + " (" + cat.sym + ", charge " + cat.chg + "+)" + (useMulti ? "; the Roman numeral is required because this metal forms more than one ion" : "") + ", and the anion is " + an.name + ". Cation first, then anion: " + nm + ".",
    { f: f, nm: nm });
}, ["Check whether the metal is multivalent: if it is, the name must carry the Roman numeral for its charge."]);

E("sci-u2-formula-simple", 2, ["SC10.8.1"], 1, "gen", function () {
  var cat = s6pick(S6_CATIONS), an = s6pick(S6_ANIONS);
  var right = s6ionFormula(cat, an), nm = s6ionName(cat, an);
  var swapped = s6fsub(an.sym + s6sub(cat.chg === 1 && an.chg === 1 ? 1 : an.chg) + cat.sym + s6sub(cat.chg === 1 && an.chg === 1 ? 1 : cat.chg));
  var oneOne = s6fsub(cat.sym + an.sym);
  var unreduced = s6fsub(cat.sym + s6sub(an.chg * 2 === 2 ? 1 : an.chg) + an.sym + s6sub(cat.chg));
  var dis = s6dis(right, [swapped, oneOne, unreduced, s6fsub(cat.sym + s6sub(an.chg + 1) + an.sym + s6sub(cat.chg)), s6fsub(cat.sym + "2" + an.sym + "2"), s6fsub(cat.sym + "3" + an.sym), s6fsub(cat.sym + an.sym + "2")], 3);
  return mcq("What is the chemical formula for " + nm + "?",
    right, dis.slice(0, 3),
    nm + " contains " + cat.name + " ions (" + cat.sym + ", " + cat.chg + "+) and " + an.name + " ions (" + an.sym + ", " + an.chg + "-). The charges must balance to zero: cross the charges down as subscripts and reduce, giving " + right + ". The cation is always written first.",
    { nm: nm, f: right });
}, ["Cross the charges: the cation's charge becomes the anion's subscript and the reverse, then reduce to the smallest whole numbers."]);

E("sci-u2-formula-poly", 2, ["SC10.8.1"], 2, "gen", function () {
  var cat = Math.random() < 0.35 ? S6_NH4 : s6pick(S6_CATIONS.concat(S6_CATIONS_MULTI));
  var an = s6pick(S6_ANIONS_POLY);
  var right = s6ionFormula(cat, an), nm = s6ionName(cat, an);
  var g = s6gcd(cat.chg, an.chg), nc = an.chg / g, na = cat.chg / g;
  var noBracket = s6fsub(cat.sym + s6sub(nc) + an.sym.replace(/\d/g, function (d) { return d; }) + s6sub(na));
  var flatAn = an.sym.replace(/(\d)/g, function (d) { return String(Number(d) * (na > 1 ? na : 1)); });
  var pairCands = [[2, 1], [1, 2], [2, 2], [3, 1], [1, 3], [3, 2], [2, 3]].map(function (pr) {
    var i = pr[0], j = pr[1];
    var anPart = (j > 1 && an.poly) ? "(" + an.sym + ")" + s6sub(j) : an.sym + s6sub(j);
    return s6fsub(cat.sym + s6sub(i) + anPart);
  });
  var dis = s6dis(right, pairCands.concat([
    noBracket,
    s6fsub(cat.sym + s6sub(nc) + flatAn),
    s6fsub(cat.sym + an.sym)
  ]), 3);
  return mcq("What is the chemical formula for " + nm + "?",
    right, dis.slice(0, 3),
    "The ions are " + cat.name + " (" + cat.sym + ", " + cat.chg + "+) and " + an.name + " (" + an.sym + ", " + an.chg + "-). Balancing charges gives " + nc + " cation(s) for every " + na + " anion(s)" + (na > 1 && an.poly ? ", and because more than one " + an.name + " ion is needed, the polyatomic ion goes in brackets with the subscript outside" : "") + ": " + right + ".",
    { nm: nm, f: right });
}, ["Brackets appear only when a polyatomic ion is needed more than once, and the subscript goes outside the bracket."]);

var S6_MOLECULAR = [
  { f: "CO", n: "carbon monoxide" }, { f: "CO2", n: "carbon dioxide" },
  { f: "N2O", n: "dinitrogen monoxide" }, { f: "NO", n: "nitrogen monoxide" },
  { f: "NO2", n: "nitrogen dioxide" }, { f: "SO2", n: "sulfur dioxide" },
  { f: "SO3", n: "sulfur trioxide" }, { f: "PCl3", n: "phosphorus trichloride" },
  { f: "CCl4", n: "carbon tetrachloride" }, { f: "SF6", n: "sulfur hexafluoride" },
  { f: "N2O4", n: "dinitrogen tetroxide" }, { f: "P2O5", n: "diphosphorus pentoxide" },
  { f: "CS2", n: "carbon disulfide" }, { f: "SiO2", n: "silicon dioxide" }
];
E("sci-u2-name-molecular", 2, ["SC10.8.1"], 2, "gen", function () {
  var item = s6pick(S6_MOLECULAR);
  var others = s6shuf(S6_MOLECULAR.filter(function (x) { return x !== item; })).slice(0, 3);
  if (Math.random() < 0.5) {
    return mcq("What is the name of the molecular compound " + s6fsub(item.f) + "?",
      item.n, others.map(function (x) { return x.n; }),
      "Molecular compounds are named with prefixes that state the atom counts (mono, di, tri, tetra, penta, hexa), the first element keeps its name (mono is dropped for it), and the second element's name ends in -ide: " + item.n + ".",
      { f: item.f, n: item.n, shape: "formula-to-name" });
  }
  return mcq("What is the formula for " + item.n + "?",
    s6fsub(item.f), others.map(function (x) { return s6fsub(x.f); }),
    "The prefixes give the atom counts directly: " + item.n + " is " + s6fsub(item.f) + ". No charge balancing is used for molecular compounds; the prefixes are the subscripts.",
    { f: item.f, n: item.n, shape: "name-to-formula" });
}, ["Two nonmetals means prefixes, not charges. The second element always ends in -ide."]);

E("sci-u2-naming-rules", 2, ["SC10.8.1"], 1, "var", varset([
  function () {
    return mcq("In the name of a binary ionic compound, the negative ion's name is changed to end in",
      "-ide (chlorine becomes chloride, oxygen becomes oxide)",
      ["-ite (chlorine becomes chlorite, oxygen becomes oxite)", "-ate (oxygen becomes oxate, chlorine becomes chlorate)", "-ium (oxygen becomes oxium, chlorine becomes chlorium)"],
      "Binary compounds (two elements) use -ide for the anion: chloride, oxide, sulfide, nitride. The -ite and -ate endings belong to polyatomic ions containing oxygen (sulfite, sulfate), not to single elements.", {});
  },
  function () {
    return mcq("A Roman numeral appears in the name iron(III) chloride because",
      "iron forms ions with more than one possible charge, and the numeral states which one this compound contains",
      ["there are three iron atoms in the formula, and the numeral counts the iron atoms present", "iron is in group 3 of the periodic table, and the numeral copies the group number into the name", "the compound contains three chlorine atoms, and the numeral counts the chlorine atoms present"],
      "Multivalent metals need the numeral to give the ion's charge: iron(III) is Fe with a 3+ charge. The numeral says nothing about atom counts, which the formula's subscripts handle.", {});
  },
  function () {
    return mcq("Why does the name sodium chloride need no Roman numeral and no prefixes?",
      "Sodium forms only one ion (Na with a 1+ charge), and ionic compounds are named without prefixes because the charges fix the ratio",
      ["Sodium is not a metal, so its compounds are named with the molecular prefix system rather than with ion charges", "The compound is molecular, so prefixes are optional in its name and the charges play no part in naming it", "Roman numerals are only used for compounds containing oxygen, and sodium chloride contains no oxygen at all"],
      "One possible charge means no ambiguity to resolve. Prefixes belong to the molecular naming system; in ionic compounds the neutral-charge requirement determines the subscripts on its own.", {});
  },
  function () {
    return mcq("The polyatomic ion SO4 with a 2- charge is named sulfate. In the compound CaSO4, the correct name is",
      "calcium sulfate (the polyatomic ion keeps its own name as a unit)",
      ["calcium sulfite (the polyatomic ion is renamed with an -ite ending here)", "calcium sulfur oxide (the elements in the group are named one by one)", "calcium sulfide (the whole sulfate group is treated as a sulfide ion)"],
      "Polyatomic ions are named as units and keep their names inside compounds: sulfate stays sulfate. Sulfide is the single sulfur ion (S, 2-), and sulfite is SO3 with a 2- charge, a different ion.", {});
  }
]), ["Three systems, three signal features: -ide for binary anions, Roman numerals for multivalent metals, prefixes for molecules."]);

E("sci-u2-ionic-molecular", 2, ["SC10.8.1"], 1, "var", varset([
  function () {
    return mcq("A compound is made of a metal and a nonmetal. It conducts electricity when melted but not as a solid. The compound is",
      "ionic: its ions are locked in place in the solid but move freely when melted",
      ["molecular: its neutral molecules carry the current once the solid has melted", "a metal alloy: its free electrons carry the current in both the solid and the liquid", "an acid: it releases hydrogen ions in the solid that move freely once it melts"],
      "Conductivity that switches on when a solid melts is the ionic signature: the charged particles exist in the solid but cannot move until the lattice breaks down. Molecular compounds do not conduct in either state.", {});
  },
  function () {
    return mcq("Which compound is molecular (covalent) rather than ionic?",
      "Carbon dioxide, CO2: two nonmetals sharing electrons",
      ["Sodium chloride, NaCl: metal plus nonmetal ions", "Magnesium oxide, MgO: metal plus nonmetal ions", "Calcium fluoride, CaF2: metal plus nonmetal ions"],
      "Metal plus nonmetal means ionic in this course's compounds. Carbon and oxygen are both nonmetals, so CO2 is molecular, named with prefixes and existing as separate molecules.", {});
  },
  function () {
    return mcq("Which property set belongs to ionic compounds?",
      "High melting points, brittle crystals, conduct when molten or dissolved",
      ["Low melting points, soft crystals, never conduct electricity in any state", "Gases at room temperature, soft, and able to conduct electricity as solids", "High melting points, malleable like metals, conduct electricity as solids"],
      "The strong attraction throughout an ionic lattice gives high melting points and brittleness, and the ions conduct once they can move (molten or in solution). Malleability is a metal property, not an ionic one.", {});
  }
]), ["Metal plus nonmetal, think ionic. Then let the conductivity behaviour confirm it."]);

E("sci-u2-formula-atoms", 2, ["SC10.8.1"], 2, "gen", function () {
  var items = [
    { f: "Ca(OH)2", el: "oxygen", n: 2, parse: "The brackets multiply everything inside: Ca(OH)2 has 2 OH units, so 2 oxygen atoms (and 2 hydrogen)." },
    { f: "Ca(OH)2", el: "hydrogen", n: 2, parse: "The subscript 2 outside the brackets doubles the H inside: 2 hydrogen atoms." },
    { f: "Al2(SO4)3", el: "oxygen", n: 12, parse: "Each SO4 unit holds 4 oxygens and there are 3 units: 3 x 4 = 12 oxygen atoms." },
    { f: "Al2(SO4)3", el: "sulfur", n: 3, parse: "There are 3 sulfate units, each with 1 sulfur: 3 sulfur atoms." },
    { f: "Mg(NO3)2", el: "nitrogen", n: 2, parse: "Two nitrate units, one nitrogen each: 2 nitrogen atoms." },
    { f: "Mg(NO3)2", el: "oxygen", n: 6, parse: "Two nitrate units with 3 oxygens each: 2 x 3 = 6 oxygen atoms." },
    { f: "(NH4)3PO4", el: "hydrogen", n: 12, parse: "Three ammonium units with 4 hydrogens each: 3 x 4 = 12 hydrogen atoms." },
    { f: "(NH4)3PO4", el: "nitrogen", n: 3, parse: "Three ammonium units, one nitrogen each: 3 nitrogen atoms." },
    { f: "Fe2(SO4)3", el: "oxygen", n: 12, parse: "Three sulfate units with 4 oxygens each: 12 oxygen atoms." },
    { f: "Ca3(PO4)2", el: "phosphorus", n: 2, parse: "Two phosphate units, one phosphorus each: 2 phosphorus atoms." },
    { f: "Ca3(PO4)2", el: "oxygen", n: 8, parse: "Two phosphate units with 4 oxygens each: 8 oxygen atoms." },
    { f: "CuSO4", el: "oxygen", n: 4, parse: "No brackets and no subscript after the sulfate unit as a whole: the 4 belongs to oxygen inside SO4, giving 4 oxygen atoms." }
  ];
  var it = s6pick(items);
  return mcq("How many " + it.el + " atoms are shown in one formula unit of " + s6fsub(it.f) + "?",
    String(it.n), s6numDist(it.n, [it.n + 1, it.n - 1 > 0 ? it.n - 1 : it.n + 2, it.n * 2], ""),
    it.parse, { f: it.f, el: it.el, n: it.n });
}, ["Multiply inside-out: the subscript outside brackets applies to everything inside them."]);

/* ---------- SC10.8.2 Balancing and conservation of mass ---------- */

var S6_SPECIES = {
  "H2": { H: 2 }, "O2": { O: 2 }, "H2O": { H: 2, O: 1 }, "H2O2": { H: 2, O: 2 },
  "CH4": { C: 1, H: 4 }, "CO2": { C: 1, O: 2 }, "CO": { C: 1, O: 1 }, "C": { C: 1 },
  "Mg": { Mg: 1 }, "MgO": { Mg: 1, O: 1 }, "Na": { Na: 1 }, "Cl2": { Cl: 2 },
  "NaCl": { Na: 1, Cl: 1 }, "Fe": { Fe: 1 }, "Fe2O3": { Fe: 2, O: 3 },
  "Al": { Al: 1 }, "Al2O3": { Al: 2, O: 3 }, "Ca": { Ca: 1 }, "CaO": { Ca: 1, O: 1 },
  "Zn": { Zn: 1 }, "HCl": { H: 1, Cl: 1 }, "ZnCl2": { Zn: 1, Cl: 2 },
  "N2": { N: 2 }, "NH3": { N: 1, H: 3 }, "KClO3": { K: 1, Cl: 1, O: 3 }, "KCl": { K: 1, Cl: 1 },
  "S": { S: 1 }, "SO2": { S: 1, O: 2 }, "Cu": { Cu: 1 }, "CuO": { Cu: 1, O: 1 }, "Ag": { Ag: 1 },
  "CaCO3": { Ca: 1, C: 1, O: 3 }, "NaOH": { Na: 1, O: 1, H: 1 }, "H2SO4": { H: 2, S: 1, O: 4 },
  "Na2SO4": { Na: 2, S: 1, O: 4 }, "CH4O": { C: 1, H: 4, O: 1 }
};
function s6balance(reactants, products) {
  var species = reactants.concat(products);
  var els = {};
  species.forEach(function (s) { Object.keys(S6_SPECIES[s]).forEach(function (e) { els[e] = 1; }); });
  var elList = Object.keys(els);
  var n = species.length, coefs = new Array(n).fill(1);
  function totals() {
    var t = {};
    species.forEach(function (s, i) { Object.keys(S6_SPECIES[s]).forEach(function (e) { t[e] = (t[e] || 0) + S6_SPECIES[s][e] * coefs[i] * (i < reactants.length ? 1 : -1); }); });
    return elList.every(function (e) { return (t[e] || 0) === 0; });
  }
  function search(pos) {
    if (pos === n) return totals();
    for (var c = 1; c <= 4; c++) { coefs[pos] = c; if (search(pos + 1)) return true; }
    coefs[pos] = 1; return false;
  }
  if (!search(0)) return null;
  var g = coefs.reduce(function (a, b) { return s6gcd(a, b); });
  return coefs.map(function (c) { return c / g; });
}
function s6eqText(reactants, products, coefs, blankIdx) {
  function side(list, offset) {
    return list.map(function (s, i) {
      var c = coefs[offset + i];
      var coef = (blankIdx === offset + i) ? "__ " : (c > 1 ? c + " " : "");
      return coef + s6fsub(s);
    }).join(" + ");
  }
  return side(reactants, 0) + " → " + side(products, reactants.length);
}
var S6_REACTIONS_SD = [
  { r: ["Mg", "O2"], p: ["MgO"] }, { r: ["H2", "O2"], p: ["H2O"] },
  { r: ["Na", "Cl2"], p: ["NaCl"] }, { r: ["H2O2"], p: ["H2O", "O2"] },
  { r: ["KClO3"], p: ["KCl", "O2"] }, { r: ["CaCO3"], p: ["CaO", "CO2"] },
  { r: ["Fe", "O2"], p: ["Fe2O3"] }, { r: ["N2", "H2"], p: ["NH3"] },
  { r: ["Al", "O2"], p: ["Al2O3"] }, { r: ["S", "O2"], p: ["SO2"] },
  { r: ["H2O"], p: ["H2", "O2"] }, { r: ["Cu", "O2"], p: ["CuO"] }
];
function s6balDraw(pool) {
  for (var t = 0; t < 40; t++) {
    var rx = s6pick(pool);
    var co = s6balance(rx.r, rx.p);
    if (co) return { rx: rx, co: co };
  }
  return { rx: pool[0], co: s6balance(pool[0].r, pool[0].p) };
}
E("sci-u2-balance-sd", 2, ["SC10.8.2"], 2, "gen", function () {
  var d = s6balDraw(S6_REACTIONS_SD);
  var species = d.rx.r.concat(d.rx.p);
  var idx = s6ri(0, species.length - 1);
  var key = d.co[idx];
  var full = s6eqText(d.rx.r, d.rx.p, d.co, -1);
  return mcq("When the equation " + s6eqText(d.rx.r, d.rx.p, d.co, idx) + " is balanced with the smallest whole-number coefficients, what is the coefficient of " + s6fsub(species[idx]) + "?",
    String(key), s6numDist(key, [key + 1, key === 1 ? 3 : key - 1, key + 2], ""),
    "Balancing this equation gives " + full + ". Count atoms on both sides to check: every element appears the same number of times on each side, which is what balancing requires. The coefficient of " + s6fsub(species[idx]) + " is " + key + ".",
    { eq: full, idx: idx, key: key });
}, ["Balance one element at a time, leaving single elements (like O2) for last, and never change a subscript."]);

var S6_REACTIONS_CR = [
  { r: ["CH4", "O2"], p: ["CO2", "H2O"] }, { r: ["C", "O2"], p: ["CO2"] },
  { r: ["Zn", "HCl"], p: ["ZnCl2", "H2"] }, { r: ["Fe", "HCl"], p: ["FeCl2x", "H2"] },
  { r: ["Mg", "HCl"], p: ["MgCl2x", "H2"] }, { r: ["CH4O", "O2"], p: ["CO2", "H2O"] },
  { r: ["H2SO4", "NaOH"], p: ["Na2SO4", "H2O"] }
];
S6_SPECIES["FeCl2x"] = { Fe: 1, Cl: 2 }; S6_SPECIES["MgCl2x"] = { Mg: 1, Cl: 2 };
var S6_DISPLAY = { "FeCl2x": "FeCl2", "MgCl2x": "MgCl2" };
function s6disp(s) { return s6fsub(S6_DISPLAY[s] || s); }
function s6eqText2(reactants, products, coefs, blankIdx) {
  function nm(s) { return s6fsub(S6_DISPLAY[s] || s); }
  function side(list, offset) {
    return list.map(function (s, i) {
      var c = coefs[offset + i];
      var coef = (blankIdx === offset + i) ? "__ " : (c > 1 ? c + " " : "");
      return coef + nm(s);
    }).join(" + ");
  }
  return side(reactants, 0) + " → " + side(products, reactants.length);
}
E("sci-u2-balance-cr", 2, ["SC10.8.2"], 2, "gen", function () {
  var d = s6balDraw(S6_REACTIONS_CR);
  var species = d.rx.r.concat(d.rx.p);
  var idx = s6ri(0, species.length - 1);
  var key = d.co[idx];
  var full = s6eqText2(d.rx.r, d.rx.p, d.co, -1);
  var dispName = s6fsub(S6_DISPLAY[species[idx]] || species[idx]);
  return mcq("When the equation " + s6eqText2(d.rx.r, d.rx.p, d.co, idx) + " is balanced with the smallest whole-number coefficients, what is the coefficient of " + dispName + "?",
    String(key), s6numDist(key, [key + 1, key === 1 ? 3 : key - 1, key + 2], ""),
    "The balanced equation is " + full + ". Verify by counting: each element's atoms match on the two sides. The coefficient of " + dispName + " is " + key + ".",
    { eq: full, idx: idx, key: key });
}, ["Balance metals first, then nonmetals, then hydrogen and oxygen. Check by counting every atom on both sides."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. One cued counting step: the stem names the element and the side, and multiplying subscripts by coefficients and adding finishes the item. Difficulty is not demand.
// LEVELBASIS: sci-u2-eq-atoms=count one element's atoms on one side of a balanced equation (SC10.8.2)
E("sci-u2-eq-atoms", 2, ["SC10.8.2"], 1, "gen", function () {
  var d = s6balDraw(S6_REACTIONS_SD.concat(S6_REACTIONS_CR));
  var species = d.rx.r.concat(d.rx.p);
  var els = {};
  species.forEach(function (s) { Object.keys(S6_SPECIES[s]).forEach(function (e) { els[e] = 1; }); });
  var el = s6pick(Object.keys(els));
  var side = Math.random() < 0.5 ? 0 : 1;
  var list = side === 0 ? d.rx.r : d.rx.p, offset = side === 0 ? 0 : d.rx.r.length;
  var total = 0;
  list.forEach(function (s, i) { total += (S6_SPECIES[s][el] || 0) * d.co[offset + i]; });
  var full = s6eqText2(d.rx.r, d.rx.p, d.co, -1);
  return mcq("In the balanced equation " + full + ", how many " + el + " atoms are shown on the " + (side === 0 ? "reactants" : "products") + " side?",
    String(total), s6numDist(total, [total + 2, total > 2 ? total - 2 : total + 3, total + 4], ""),
    "Multiply each formula's subscript for " + el + " by its coefficient and add across the " + (side === 0 ? "reactants" : "products") + " side: the total is " + total + ". (The other side must give the same count; that is the point of balancing.)",
    { eq: full, el: el, total: total });
}, ["Coefficient times subscript, summed over every substance on the side. Both sides must agree."]);

E("sci-u2-mass-basic", 2, ["SC10.8.2"], 2, "gen", function () {
  var mode = s6pick(["findproduct", "findreactant", "gas"]);
  var a = s6ri(12, 68), b = s6ri(8, 44), dec = function (x) { return (Math.round(x * 10) / 10).toFixed(1); };
  var skins = [
    { r1: "magnesium", r2: "oxygen", p: "magnesium oxide", verb: "burns in" },
    { r1: "zinc", r2: "hydrochloric acid solution", p: "zinc chloride solution and hydrogen gas", verb: "reacts with" },
    { r1: "calcium carbonate", r2: "heat (it decomposes)", p: "calcium oxide and carbon dioxide", verb: "is heated strongly" }
  ];
  var sk = s6pick(skins);
  if (mode === "findproduct") {
    var tot = a + b;
    return mcq("In a sealed container, " + dec(a) + " g of reactant A reacts completely with " + dec(b) + " g of reactant B. No other substances are involved. What mass of products forms?",
      dec(tot) + " g", s6numDist(tot, [tot - a / 2, tot + b, Math.abs(a - b)], " g").map(function (s) { return dec(parseFloat(s)) + " g"; }),
      "Conservation of mass: in a closed system the total mass of the products equals the total mass of the reactants, " + dec(a) + " + " + dec(b) + " = " + dec(tot) + " g. Atoms are rearranged, never created or destroyed.",
      { mode: mode, shape: mode, tot: tot });
  }
  if (mode === "findreactant") {
    var tot2 = a + b;
    return mcq("A reaction in a sealed flask produces " + dec(tot2) + " g of products in total. One reactant had a mass of " + dec(a) + " g. What was the mass of the other reactant?",
      dec(b) + " g", s6numDist(b, [tot2, a, b + 10], " g").map(function (s) { return dec(parseFloat(s)) + " g"; }),
      "Mass is conserved: reactants total " + dec(tot2) + " g, so the second reactant is " + dec(tot2) + " - " + dec(a) + " = " + dec(b) + " g.",
      { mode: mode, shape: mode, tot: tot2 });
  }
  var before = a + b, esc = s6ri(3, 18), after = before - esc;
  return mcq("A student reacts " + dec(a) + " g of a carbonate with " + dec(b) + " g of acid in an open beaker. When the fizzing stops, the beaker's contents have a mass " + dec(esc) + " g less than the starting total. The missing mass",
    "escaped into the air as carbon dioxide gas; counted with the gas, the mass is still conserved",
    ["was destroyed by the reaction", "turned into heat and no longer exists as matter", "is an error: mass can never change in any container"],
    "The reaction produced a gas that left the open beaker. Conservation of mass applies to everything, including the escaped gas: " + dec(before) + " g of reactants gave " + dec(after) + " g in the beaker plus " + dec(esc) + " g of carbon dioxide in the air.",
    { mode: mode, shape: mode, esc: esc });
}, ["Sealed system: totals must match exactly. Open system: ask what left or entered before doubting conservation."]);

E("sci-u2-conservation-why", 2, ["SC10.8.2"], 2, "var", varset([
  function () {
    return mcq("The law of conservation of mass holds in chemical reactions because",
      "the atoms are only rearranged: every atom present before the reaction is present after it",
      ["atoms change into energy and back again during reactions", "products are always heavier than reactants by the mass of the heat released", "mass is created to balance the equation"],
      "In a chemical reaction bonds break and form, but atoms themselves are unchanged and uncounted nowhere: same atoms in, same atoms out, so the mass is the same. (Mass-energy conversion is a nuclear process, not chemistry.)", {});
  },
  function () {
    return mcq("A log burns down to a small pile of ash weighing far less than the log. This does not break the conservation of mass because",
      "most of the log's mass left as carbon dioxide and water vapour in the smoke and gases",
      ["burning destroys the mass of the wood, turning most of it into heat and light", "the ash absorbed the missing mass as heat, so the mass is stored inside the ash", "conservation of mass does not apply to burning, because burning is not a chemical change"],
      "The ash is only the part that stayed. The gases carried the rest away; weigh the log, the oxygen it consumed, and all the products (ash plus gases) and the totals match.", {});
  },
  function () {
    return mcq("Which change would let a student prove conservation of mass for a fizzing antacid tablet reaction?",
      "Run the reaction in a sealed container (or trap the gas in a balloon) so no product escapes before weighing",
      ["Use a much bigger beaker so the fizzing gas has far more room to spread out before weighing", "Weigh the products while they are still fizzing, before any of the gas can leave the beaker", "Repeat the reaction three times and average the three results to cancel out the lost gas"],
      "The apparent mass loss is gas escaping. Sealing the system keeps every product in the weighing, and then the totals match. Bigger glassware and averaging do nothing about the escaping gas.", {});
  }
]), ["Atoms are neither created nor destroyed in chemistry. If the scale disagrees, hunt for what crossed the container's boundary."]);

E("sci-u2-word-equation", 2, ["SC10.8.2"], 2, "var", varset([
  function () {
    return mcq("The word equation for the reaction of methane with oxygen is: methane + oxygen → carbon dioxide + water. Which statement about this reaction is correct?",
      "The reactants are methane and oxygen, and carbon dioxide and water are the products",
      ["The products are methane and oxygen", "Water is a reactant because it appears in the equation", "Carbon dioxide is a catalyst"],
      "In any equation the substances before the arrow are the reactants (starting materials) and those after it are the products (new substances formed).", {});
  },
  function () {
    return mcq("\"Hydrogen peroxide decomposes into water and oxygen\" written as a word equation is",
      "hydrogen peroxide → water + oxygen",
      ["water + oxygen → hydrogen peroxide", "hydrogen peroxide + water → oxygen", "oxygen → hydrogen peroxide + water"],
      "The starting substance (hydrogen peroxide) goes on the left of the arrow and the substances formed (water and oxygen) go on the right. Reversing the arrow describes the reverse reaction, which is not what the sentence says.", {});
  },
  function () {
    return mcq("In the word equation zinc + hydrochloric acid → zinc chloride + hydrogen, the zinc chloride is",
      "a product: a new substance formed by the reaction",
      ["a reactant left over from the start", "a catalyst speeding the reaction", "the solvent the reaction happens in"],
      "Zinc chloride does not exist in the beaker until the reaction makes it; it appears on the products side of the arrow. Hydrochloric acid provides the medium but is itself a reactant that gets used up.", {});
  }
]), ["Left of the arrow: what you start with. Right of the arrow: what you make."]);

E("sci-u2-reaction-evidence", 2, ["SC10.8.3"], 1, "var", varset([
  function () {
    return mcq("Which observation is the strongest evidence that a chemical reaction (not just a physical change) has occurred?",
      "A new substance with different properties has formed, such as a precipitate appearing when two clear solutions mix",
      ["The mixture became warmer while it was stirred over a flame for several minutes beforehand", "A solid dissolved in a liquid and the solution changed colour slightly as it spread evenly through it", "Bubbles appeared throughout a liquid while it was boiling on a stove at a steady temperature"],
      "A chemical reaction makes new substances. A precipitate from two clear solutions is a new solid that was not there before. Dissolving, boiling and warming over a flame can all happen with no new substance at all.", {});
  },
  function () {
    return mcq("Fizzing is observed in four situations. In which one is the gas certainly from a chemical reaction?",
      "An antacid tablet in water producing gas while the tablet's material is used up and the water's acidity falls",
      ["Soda water releasing bubbles of dissolved gas when the bottle is opened and the pressure drops", "Water boiling on a stove, with bubbles of water vapour forming throughout the hot liquid", "Dry ice producing a white fog in warm air as it turns directly from a solid into a gas"],
      "The antacid's fizz comes from a reaction between the tablet and the acid, consuming reactants and changing the solution. The others are physical: released dissolved gas, a change of state, and condensing vapour.", {});
  },
  function () {
    return mcq("Which list contains only reliable signs that a chemical change may have occurred?",
      "Formation of a precipitate, production of a gas in a mixture at room temperature, a permanent colour change, an unexpected temperature change",
      ["Melting, dissolving, breaking, evaporating, stretching, crushing, bending and mixing substances together without reacting", "A change of shape, a change of state, a change of size, a change of position and a change of temperature from heating", "Boiling, condensing, freezing, dissolving, filtering, separating mixtures and cutting materials into smaller pieces"],
      "Each item in the correct list points to a new substance forming. The other lists are physical changes, where the substance itself stays the same.", {});
  }
]), ["The test is always the same: is a NEW substance there at the end?"]);

/* ---------- SC10.8.3 Classification ---------- */

var S6_CLASSIFY = [
  { r: ["Mg", "O2"], p: ["MgO"], t: "synthesis", note: "Two substances (an element and an element) combine into a single product: synthesis, A + B → AB." },
  { r: ["N2", "H2"], p: ["NH3"], t: "synthesis", note: "Two reactants join into one product: synthesis." },
  { r: ["CaO", "H2O"], p: ["CaOH2x"], t: "synthesis", note: "Two compounds combine into a single product: synthesis." },
  { r: ["H2O2"], p: ["H2O", "O2"], t: "decomposition", note: "One reactant breaks down into two products: decomposition, AB → A + B." },
  { r: ["KClO3"], p: ["KCl", "O2"], t: "decomposition", note: "A single compound splits into two simpler substances: decomposition." },
  { r: ["CaCO3"], p: ["CaO", "CO2"], t: "decomposition", note: "One reactant, two products: decomposition (driven here by heat)." },
  { r: ["Zn", "HCl"], p: ["ZnCl2"], t: "single replacement", extra: ["H2"], note: "An element (Zn) takes the place of another element (H) in a compound: single replacement, A + BC → AC + B." },
  { r: ["Fe", "CuSO4x"], p: ["FeSO4x", "Cu"], t: "single replacement", note: "Iron displaces copper from its compound: a more reactive element replaces a less reactive one, single replacement." },
  { r: ["Cu", "AgNO3x"], p: ["CuNO32x", "Ag"], t: "single replacement", note: "Copper displaces silver from silver nitrate solution: single replacement." },
  { r: ["AgNO3x", "NaCl"], p: ["AgClx", "NaNO3x"], t: "double replacement", note: "The two compounds swap partners: the positive ions trade negative ions, double replacement (here forming the precipitate AgCl)." },
  { r: ["BaCl2x", "Na2SO4"], p: ["BaSO4x", "NaCl"], t: "double replacement", note: "Partner swap between two compounds, forming the precipitate BaSO4: double replacement." },
  { r: ["CH4", "O2"], p: ["CO2", "H2O"], t: "combustion", note: "A fuel reacts with oxygen to give carbon dioxide and water: combustion." },
  { r: ["C", "O2"], p: ["CO2"], t: "combustion", note: "Carbon burning in oxygen is combustion (it also fits the synthesis pattern, but a substance burning in oxygen is classified as combustion)." }
];
S6_SPECIES["CaOH2x"] = { Ca: 1, O: 2, H: 2 };
S6_SPECIES["CuSO4x"] = { Cu: 1, S: 1, O: 4 }; S6_SPECIES["FeSO4x"] = { Fe: 1, S: 1, O: 4 };
S6_SPECIES["AgNO3x"] = { Ag: 1, N: 1, O: 3 }; S6_SPECIES["CuNO32x"] = { Cu: 1, N: 2, O: 6 };
S6_SPECIES["AgClx"] = { Ag: 1, Cl: 1 }; S6_SPECIES["NaNO3x"] = { Na: 1, N: 1, O: 3 };
S6_SPECIES["BaCl2x"] = { Ba: 1, Cl: 2 }; S6_SPECIES["BaSO4x"] = { Ba: 1, S: 1, O: 4 };
S6_DISPLAY["CaOH2x"] = "Ca(OH)2"; S6_DISPLAY["CuSO4x"] = "CuSO4"; S6_DISPLAY["FeSO4x"] = "FeSO4";
S6_DISPLAY["AgNO3x"] = "AgNO3"; S6_DISPLAY["CuNO32x"] = "Cu(NO3)2"; S6_DISPLAY["AgClx"] = "AgCl";
S6_DISPLAY["NaNO3x"] = "NaNO3"; S6_DISPLAY["BaCl2x"] = "BaCl2"; S6_DISPLAY["BaSO4x"] = "BaSO4";
var S6_TYPES = ["synthesis", "decomposition", "single replacement", "double replacement", "combustion"];
function s6classDraw(filter) {
  var pool = S6_CLASSIFY.filter(filter);
  for (var t = 0; t < 40; t++) {
    var item = s6pick(pool);
    var prods = item.extra ? item.p.concat(item.extra) : item.p;
    var co = s6balance(item.r, prods);
    if (co) return { item: item, co: co, prods: prods };
  }
  var it0 = pool[0]; var pr0 = it0.extra ? it0.p.concat(it0.extra) : it0.p;
  return { item: it0, co: s6balance(it0.r, pr0), prods: pr0 };
}
function s6classQ(d) {
  var eq = s6eqText2(d.item.r, d.prods, d.co, -1);
  var others = s6shuf(S6_TYPES.filter(function (x) { return x !== d.item.t; })).slice(0, 3);
  return mcq("Classify the reaction: " + eq + ". What type of reaction is it?",
    d.item.t, others,
    d.item.note + " The balanced equation is " + eq + ".",
    { eq: eq, t: d.item.t });
}
E("sci-u2-classify-basic", 2, ["SC10.8.3"], 2, "gen", function () {
  return s6classQ(s6classDraw(function (x) { return x.t === "synthesis" || x.t === "decomposition"; }));
}, ["Count the substances on each side first: many-to-one is synthesis, one-to-many is decomposition."]);
E("sci-u2-classify-replacement", 2, ["SC10.8.3"], 2, "gen", function () {
  return s6classQ(s6classDraw(function (x) { return x.t !== "synthesis" && x.t !== "decomposition"; }));
}, ["Look for the swap: one element trading places is single replacement; two compounds trading partners is double. Burning in oxygen is combustion."]);

E("sci-u2-types-def", 2, ["SC10.8.3"], 1, "var", varset([
  function () {
    return mcq("Which general pattern describes a decomposition reaction?",
      "AB → A + B: one compound breaks into simpler substances",
      ["A + B → AB", "A + BC → AC + B", "AB + CD → AD + CB"],
      "Decomposition is the one-to-many pattern: a single reactant splits apart. The other patterns are synthesis, single replacement and double replacement respectively.", {});
  },
  function () {
    return mcq("A reaction in which a fuel burns in oxygen to produce carbon dioxide and water is classified as",
      "combustion",
      ["synthesis", "neutralization", "decomposition"],
      "Combustion is defined by the fuel plus oxygen reactants and the carbon dioxide plus water products (for a hydrocarbon fuel). It is its own class in this course's five-type scheme.", {});
  },
  function () {
    return mcq("In a single replacement reaction, the element doing the replacing must be",
      "more reactive than the element it displaces from the compound",
      ["less reactive than the element it displaces", "a nonmetal in every case", "present in a larger mass than the whole compound"],
      "Displacement is a competition: the more reactive element wins the partner. A less reactive element cannot push another out, and the reaction simply does not occur.", {});
  }
]), ["Five patterns: learn the shapes (many-to-one, one-to-many, one swap, two swaps, burn)."]);

/* ---------- SC10.8.4 and 8.5 Acids, bases, salts, neutralization ---------- */

E("sci-u2-acid-properties", 2, ["SC10.8.4"], 1, "var", varset([
  function () {
    return mcq("Which list of properties belongs to acids?",
      "Sour taste, turn blue litmus red, react with metals to produce hydrogen gas, conduct electricity in solution",
      ["Bitter taste, slippery feel, turn red litmus blue", "Neutral taste, never conduct electricity, feel slippery", "Sour taste, turn red litmus blue, feel slippery"],
      "Acids: sour, blue litmus to red, fizz with active metals, and their solutions conduct (they form ions). Bitter and slippery with red-to-blue litmus is the base profile, the mirror image.", {});
  },
  function () {
    return mcq("A solution turns blue litmus paper red and has a pH of 3. The solution is",
      "acidic",
      ["basic", "neutral", "a salt with no ions"],
      "Blue litmus turning red and a pH below 7 are two independent acid tests agreeing with each other. Neutral solutions sit at pH 7 and leave litmus unchanged.", {});
  },
  function () {
    return mcq("Which substance is an acid, judging by its formula and behaviour?",
      "Vinegar (ethanoic acid): it tastes sour and turns blue litmus red",
      ["Baking soda solution: it feels slippery and turns red litmus blue", "Table salt solution: it leaves both litmus papers unchanged", "Soap solution: it is bitter and slippery"],
      "Judge by behaviour, not by the household name: sour plus blue-to-red litmus is the acid pattern. Baking soda and soap solutions are bases; salt solution is neutral.", {});
  }
]), ["Acids: sour, blue to red, pH under 7. Keep the mirror image (bases) straight by contrast."]);

E("sci-u2-base-properties", 2, ["SC10.8.4"], 1, "var", varset([
  function () {
    return mcq("Which list of properties belongs to bases?",
      "Bitter taste, slippery soapy feel, turn red litmus blue, conduct electricity in solution",
      ["Sour taste, turn blue litmus red, produce hydrogen with metals", "No taste, no feel, never conduct in any form", "Bitter taste, turn blue litmus red, pH below 7"],
      "Bases are the mirror image of acids: bitter, slippery, red litmus to blue, pH above 7. The distractors each borrow one acid property, which is exactly the confusion to avoid.", {});
  },
  function () {
    return mcq("A cleaning solution has a pH of 11 and feels slippery. It is classified as",
      "a base (alkaline solution)",
      ["an acid", "a neutral salt solution", "pure water"],
      "pH 11 is well above 7 and the slippery feel is the classic base cue: an alkaline cleaner such as ammonia solution or oven cleaner behaves this way.", {});
  },
  function () {
    return mcq("A solution of sodium hydroxide is a base. Which test result confirms a solution is basic rather than acidic?",
      "It turns red litmus paper blue",
      ["It turns blue litmus paper red", "It leaves both litmus papers unchanged", "It produces hydrogen gas with zinc"],
      "Red to blue is the base direction. Blue to red is the acid direction, unchanged means neutral, and hydrogen with a metal is an acid reaction.", {});
  }
]), ["Bases: bitter, slippery, red to blue, pH over 7."]);

E("sci-u2-ph-scale", 2, ["SC10.8.4"], 1, "var", varset([
  function () {
    return mcq("On the pH scale, a solution with pH 7 is",
      "neutral: neither acidic nor basic (pure water at room temperature)",
      ["a strong acid", "a weak base", "a concentrated salt"],
      "The scale runs 0 to 14 with 7 as the neutral midpoint. Below 7 is acidic, above 7 is basic (alkaline).", {});
  },
  function () {
    return mcq("Which list orders the solutions from most acidic to most basic?",
      "Lemon juice (pH 2), then rainwater (pH 5.6), then seawater (pH 8), then oven cleaner (pH 13)",
      ["Oven cleaner (pH 13), then seawater (pH 8), then rainwater (pH 5.6), then lemon juice (pH 2)", "Rainwater (pH 5.6), then lemon juice (pH 2), then oven cleaner (pH 13), then seawater (pH 8)", "Seawater (pH 8), then lemon juice (pH 2), then rainwater (pH 5.6), then oven cleaner (pH 13)"],
      "Lower pH means more acidic. Reading the values in increasing order gives lemon juice, rainwater (slightly acidic from dissolved carbon dioxide), seawater (slightly basic), oven cleaner (strongly basic).", {});
  },
  function () {
    return mcq("A soil sample tests at pH 5.2. For most garden plants this soil is",
      "slightly acidic",
      ["strongly basic", "exactly neutral", "strongly acidic"],
      "5.2 is below 7 but not far: slightly (weakly) acidic. Garden lime is the usual treatment to nudge it toward neutral, an everyday neutralization.", {});
  }
]), ["Under 7 acidic, 7 neutral, over 7 basic. Distance from 7 tells the strength of the character, not just the direction."]);

E("sci-u2-ph-compare", 2, ["SC10.8.4"], 2, "var", varset([
  function () {
    return mcq("Solution A has pH 3 and Solution B has pH 5. How do their acidities compare?",
      "A is 100 times as acidic as B: each pH step is a factor of 10, and the solutions differ by 2 steps",
      ["A is twice as acidic as B, because its pH reading sits two places lower on the scale", "A is 2 times as acidic as B, because the pH values differ by 2 and each unit counts once", "B is 100 times as acidic as A: each pH step is a factor of 10, read in the other direction"],
      "The pH scale is logarithmic: one unit means ten times the hydrogen ion concentration. Two units of difference means 10 x 10 = 100 times. Subtracting the pH values directly is the classic error.", {});
  },
  function () {
    return mcq("Adding water to dilute an acid with pH 2 will move its pH",
      "upward toward 7, because the hydrogen ions are spread through more water (lower concentration)",
      ["downward toward 0, because adding water makes the acid more concentrated overall", "past 7 into the basic range, because enough added water turns any acid into a base", "nowhere: dilution does not change pH, because only the volume and not the acidity changes"],
      "Dilution lowers the ion concentration, so the pH of an acid rises toward 7, but dilution alone can never carry it past neutral into basic territory.", {});
  },
  function () {
    return mcq("Stomach acid has a pH near 2, and an antacid raises it toward pH 4. By what factor has the hydrogen ion concentration changed?",
      "It has fallen by a factor of about 100",
      ["It has fallen by a factor of 2", "It has doubled", "It has fallen by a factor of 20"],
      "Two pH units of change is 10 squared: the hydrogen ion concentration drops to about one hundredth of its starting value. That is the arithmetic behind antacid relief.", {});
  }
]), ["Every pH step is a tenfold step. Two steps is not two times, it is a hundred times."]);

E("sci-u2-indicators", 2, ["SC10.8.4"], 2, "var", varset([
  function () {
    return mcq("Phenolphthalein is colourless in an unknown solution and turns pink when a few drops of sodium hydroxide solution are added. The colour change shows that",
      "the mixture has become basic: phenolphthalein is colourless in acids and neutral solutions and pink in bases",
      ["the mixture has become acidic: phenolphthalein turns pink only when a solution becomes acidic", "the unknown was a strong acid all along, and the pink colour proves the acid was present", "phenolphthalein reacts with water to make a pink dye, whether the solution is acidic or basic"],
      "Phenolphthalein's job is to signal the acid-base state: colourless at and below neutral, pink in base. The pink appears because the added base carried the mixture past neutral.", {});
  },
  function () {
    return mcq("A student tests three solutions with both litmus papers. Solution X turns blue litmus red; Solution Y turns red litmus blue; Solution Z changes neither. The classifications are",
      "X acidic, Y basic, Z neutral",
      ["X basic, Y acidic, Z neutral", "X acidic, Y neutral, Z basic", "X neutral, Y basic, Z acidic"],
      "Blue to red means acid, red to blue means base, and no change to either paper means neutral. The three results map one-to-one onto the three classes.", {});
  },
  function () {
    return mcq("Red cabbage juice turns red-pink in vinegar, purple in tap water and green in a baking soda solution. Cabbage juice is useful here because it is",
      "a natural indicator: a substance whose colour depends on whether the solution is acidic, neutral or basic",
      ["an acid that reacts with all three solutions and is used up while changing their colours", "a base that neutralizes the other solutions, raising the pH of each one toward neutral", "a salt that precipitates in vinegar, settles in tap water and dissolves in baking soda"],
      "An indicator reports the solution's character through its own colour change without taking part as a reactant in any important way. Plant pigments like cabbage juice do this across a range of colours.", {});
  }
]), ["An indicator is a reporter, not a player: its colour tells you which side of neutral the solution is on."]);

E("sci-u2-acid-formulas", 2, ["SC10.8.4"], 2, "gen", function () {
  var items = [
    { show: "HCl", cls: "an acid", why: "Hydrogen at the front of the formula and it produces H+ ions in water: hydrochloric acid, a strong acid." },
    { show: "H2SO4", cls: "an acid", why: "Sulfuric acid: the leading hydrogen marks it as an acid, and it is a common laboratory acid." },
    { show: "HNO3", cls: "an acid", why: "Nitric acid: an acid by its leading hydrogen and its behaviour in solution." },
    { show: "NaOH", cls: "a base", why: "Sodium hydroxide: a metal hydroxide, and metal hydroxides are bases (the OH group is the giveaway)." },
    { show: "Ca(OH)2", cls: "a base", why: "Calcium hydroxide: a metal hydroxide, used as lime; bases carry the hydroxide group." },
    { show: "KOH", cls: "a base", why: "Potassium hydroxide: a metal hydroxide and a strong base." },
    { show: "NaCl", cls: "a salt", why: "Sodium chloride: a metal cation with a non-hydroxide anion and no leading hydrogen: a salt, the product type made in neutralizations." },
    { show: "KNO3", cls: "a salt", why: "Potassium nitrate: metal plus polyatomic anion, no leading H and no OH: a salt." },
    { show: "CaCO3", cls: "a salt", why: "Calcium carbonate: a salt (the compound in limestone and antacid tablets); it reacts with acids but is classed as a salt." },
    { show: "NH3", cls: "a base", why: "Ammonia forms a basic solution in water (it produces hydroxide ions there), so it is classed with the bases in this course." }
  ];
  var it = s6pick(items);
  var others = ["an acid", "a base", "a salt"].filter(function (c) { return c !== it.cls; });
  return mcq("Classify the substance " + s6fsub(it.show) + ": it is",
    it.cls, others.concat(["a molecular element"]),
    it.why, { show: it.show, cls: it.cls });
}, ["Formula clues: leading H usually means acid, OH in a metal compound means base, metal plus anion with neither means salt."]);

E("sci-u2-salts", 2, ["SC10.8.4"], 2, "var", varset([
  function () {
    return mcq("In this course, a salt is best defined as",
      "an ionic compound whose positive ion comes from a base and whose negative ion comes from an acid; it is what neutralization produces along with water",
      ["any white crystalline solid", "a compound that always tastes salty", "an acid that has lost its hydrogen to a metal"],
      "Table salt (NaCl) is one example of a huge class: salts are the ionic products of neutralization, pairing the base's cation with the acid's anion. Many are not white and none should ever be tasted in a lab.", {});
  },
  function () {
    return mcq("When hydrochloric acid is neutralized by potassium hydroxide, the salt formed is",
      "potassium chloride",
      ["potassium hydroxide", "hydrogen chloride", "sodium chloride"],
      "Take the base's cation (potassium) and the acid's anion (chloride): potassium chloride, plus water. Naming the salt is a naming-system question wearing a reaction costume.", {});
  },
  function () {
    return mcq("Which substance is a salt used as a fertilizer, formed from nitric acid and ammonia?",
      "Ammonium nitrate",
      ["Sodium nitrate", "Ammonium chloride", "Potassium sulfate"],
      "The acid supplies nitrate and the base (ammonia) supplies ammonium: ammonium nitrate. The name of a neutralization salt is always cation-from-base plus anion-from-acid.", {});
  }
]), ["A salt's name is its recipe: cation from the base, anion from the acid."]);

var S6_NEUT = [
  { acid: "HCl", base: "NaOH", salt: "NaCl", saltName: "sodium chloride", water: 1, note: "HCl + NaOH → NaCl + H2O. One hydrogen and one hydroxide make one water." },
  { acid: "HCl", base: "KOH", salt: "KCl", saltName: "potassium chloride", water: 1, note: "HCl + KOH → KCl + H2O." },
  { acid: "HNO3", base: "NaOH", salt: "NaNO3", saltName: "sodium nitrate", water: 1, note: "HNO3 + NaOH → NaNO3 + H2O." },
  { acid: "H2SO4", base: "Ca(OH)2", salt: "CaSO4", saltName: "calcium sulfate", water: 2, note: "H2SO4 + Ca(OH)2 → CaSO4 + 2 H2O. Two hydrogens and two hydroxides make two waters; the equation is already balanced with ones elsewhere." },
  { acid: "HCl", base: "Mg(OH)2", salt: "MgCl2", saltName: "magnesium chloride", water: 2, note: "2 HCl + Mg(OH)2 → MgCl2 + 2 H2O. The magnesium needs two chlorides, so two acid units are required." },
  { acid: "H2SO4", base: "NaOH", salt: "Na2SO4", saltName: "sodium sulfate", water: 2, note: "H2SO4 + 2 NaOH → Na2SO4 + 2 H2O. Two sodiums are needed for the sulfate salt, so two base units and two waters." }
];
E("sci-u2-neut-equation", 2, ["SC10.8.5"], 2, "gen", function () {
  var it = s6pick(S6_NEUT);
  var ask = s6pick(["salt", "water"]);
  if (ask === "salt") {
    var others = s6shuf(S6_NEUT.filter(function (x) { return x !== it; })).slice(0, 3);
    return mcq("An acid and a base react: " + s6fsub(it.acid) + " + " + s6fsub(it.base) + " → ? + ? What salt is formed (along with water)?",
      it.saltName + " (" + s6fsub(it.salt) + ")", others.map(function (x) { return x.saltName + " (" + s6fsub(x.salt) + ")"; }),
      "Neutralization swaps the partners: the base's cation joins the acid's anion. " + it.note,
      { ask: ask, shape: ask, salt: it.salt });
  }
  return mcq("An acid and a base react: " + s6fsub(it.acid) + " + " + s6fsub(it.base) + " → salt + water. When the equation is balanced, the coefficient of water is",
    String(it.water), s6numDist(it.water, [1, 2, 3].filter(function (x) { return x !== it.water; }).concat([4]), ""),
    "Count the hydrogens the acid supplies and the hydroxides the base supplies: each H with an OH makes one H2O. " + it.note,
    { ask: ask, shape: ask, water: it.water });
}, ["Build the salt from the base's cation and the acid's anion; the waters come from matching H with OH."]);

E("sci-u2-neut-apps", 2, ["SC10.8.5"], 2, "var", varset([
  function () {
    return mcq("Antacid tablets contain bases such as magnesium hydroxide. They relieve heartburn by",
      "neutralizing some of the excess hydrochloric acid in the stomach, raising its pH toward a comfortable level",
      ["coating the stomach lining with a protective layer so the acid cannot touch it at all", "stopping the stomach from producing any more acid, permanently shutting down acid production", "diluting the acid with the small amount of water that is taken along with the antacid tablet"],
      "Heartburn is excess stomach acid reaching the esophagus. The antacid base reacts with the acid (neutralization), consuming hydrogen ions and lifting the pH. It treats the excess, not the acid production itself.", {});
  },
  function () {
    return mcq("Farmers spread crushed limestone (calcium carbonate) on fields with acidic soil. The limestone helps because it",
      "reacts with and neutralizes some of the soil's acidity, moving the pH toward neutral where crops grow best",
      ["adds extra acid to the soil, balancing the soil by matching its low pH exactly in every part of the field", "kills all of the organisms living in the soil, removing the original source of the acidity there", "changes the colour of the soil so the darker surface absorbs more sunlight and warms up"],
      "Limestone is a base in this context (a carbonate that consumes hydrogen ions). Liming is an industrial-scale neutralization, the same chemistry as the antacid, applied to a field.", {});
  },
  function () {
    return mcq("A factory must treat acidic wastewater before releasing it into a river. The correct treatment is to",
      "add a base in controlled amounts until the wastewater is near neutral (pH around 7)",
      ["add more acid so the river water cannot change the wastewater any further", "heat the wastewater until all of the acid in it has evaporated into the air", "release it at night, when fewer organisms in the river are active and awake"],
      "Neutralization is the only option that removes the acidity itself: base plus acid gives a salt plus water. Dilution and timing do not change the total acid load the river receives.", {});
  },
  function () {
    return mcq("Bee stings inject a mild acid, and a traditional remedy applies baking soda paste. Wasp stings are alkaline, and vinegar is applied. The logic in both cases is",
      "neutralization: apply the opposite character (a mild base for the acid sting, a mild acid for the alkaline sting)",
      ["the paste smothers the sting so that air cannot reach it, and the sting then fades on its own", "both remedies work by cooling the skin around the sting until the injected chemical breaks down", "the remedies dissolve the sting structure under the skin so the body can absorb it harmlessly"],
      "Acid sting plus mild base, alkaline sting plus mild acid: each remedy is a small neutralization chosen to oppose the sting's chemistry.", {});
  }
]), ["Every application is the same reaction in different clothes: acid plus base, chosen to oppose the problem's character."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant runs the taught neutralization account once (carbonate spends the acid; salt plus water; the hundredfold pH step), and the distractors are false on their face.
// LEVELBASIS: sci-u2-neut-reason=run the taught neutralization mechanism on a stated case (SC10.8.5)
E("sci-u2-neut-reason", 2, ["SC10.8.5"], 2, "var", varset([
  function () {
    return mcq("Acid rain (pH about 4.5) falls on a limestone lake bed and the lake's pH stays near 6.5, while a nearby granite-bed lake falls to pH 5.0. The limestone lake is protected because",
      "the carbonate in the limestone neutralizes incoming acid, consuming hydrogen ions before they can lower the lake's pH much",
      ["limestone reflects the acid rain back into the clouds before it can mix into the lake water at all", "granite produces extra acid of its own that adds to the rain falling on the granite-bed lake nearby", "the limestone lake is deeper, and depth alone sets the pH of a lake regardless of the bedrock beneath it"],
      "This is buffering by neutralization: CaCO3 reacts with the acid (producing a calcium salt, water and carbon dioxide), spending the acid on the rock instead of on the lake. Granite has no such chemistry to offer.", {});
  },
  function () {
    return mcq("A student neutralizes 25 mL of an acid with a base and reports the products are 'just water'. The report is wrong because",
      "a salt is also formed and remains dissolved in the water; evaporating the water would leave it behind",
      ["neutralization produces no water at all, and the liquid left is the original solvent only", "the acid disappears completely from the universe once the base has been added to it", "the base is still present unchanged at the end, dissolved alongside the product water"],
      "Acid plus base gives salt plus water, always both. The salt is invisible only because it is dissolved; evaporation reveals it. Matter is conserved, so the acid's anion and the base's cation must be somewhere: they are the salt.", {});
  },
  function () {
    return mcq("Equal volumes of two acids are tested: Acid X at pH 1 and Acid Y at pH 3. Equal volumes of the same base are added to each. Which result is expected?",
      "Acid X needs roughly 100 times as much base to neutralize, so the added base will neutralize Y but leave X still strongly acidic",
      ["Both are neutralized, because equal volumes of base always neutralize equal volumes of any acid, whatever its pH", "Acid Y needs more base because weaker acids resist neutralization and hold on to their hydrogen ions longer", "Neither result can be predicted from pH at all, because pH says nothing about how much acid is present"],
      "pH 1 versus pH 3 is a hundredfold difference in hydrogen ion concentration (two logarithmic steps). The base supply that handles Y is nowhere near enough for X. Equal volumes do not mean equal amounts of acid.", {});
  }
]), ["Neutralization is quantitative: count the hydrogen ions and the hydroxides, and remember the salt in the beaker."]);

/* ---------- SC10.8.6 Reaction rates ---------- */

E("sci-u2-rates-factors", 2, ["SC10.8.6"], 1, "var", varset([
  function () {
    return mcq("Which change would make a reaction between a solid and a liquid proceed FASTER?",
      "Crush the solid into a powder, increasing its surface area",
      ["Use one large lump of the solid with a smooth surface", "Cool the mixture in ice to slow the particles down", "Dilute the liquid with extra water before mixing it"],
      "Powder exposes far more surface for collisions per second. A lump hides most of its particles inside, cooling slows particles down, and diluting spreads the liquid's particles thinner: all three slow the reaction.", {});
  },
  function () {
    return mcq("The five factors that change reaction rate studied in this course are",
      "temperature, surface area, concentration, catalyst and the nature of the reactants (including light for some reactions)",
      ["mass, volume, colour, density and pressure only, along with the shape and size of the container used", "the size of the container, the brand of chemicals, the mass of solid used and the volume of liquid", "stirring speed alone, together with the volume of the container and the mass of the solid used"],
      "Rate is controlled by anything that changes how often and how effectively particles collide: hotter (faster particles), more surface, more concentrated, a catalyst's lower-energy pathway, and the reactants' own nature.", {});
  },
  function () {
    return mcq("Milk sours faster on a warm counter than in a refrigerator. The best explanation is",
      "higher temperature: the particles move faster, collide more often and collide with more energy, so the souring reactions run faster",
      ["the darkness inside the refrigerator stops all chemistry, so no souring reactions can take place in the cold and dark", "cold milk has fewer bacteria because the cold kills the bacteria instantly at 4 °C, leaving the milk sterile", "warm air pushes the milk particles farther apart, and the extra space lets the souring reactions run faster"],
      "Temperature is the rate factor at work. Refrigeration does not stop reactions or sterilize the milk; it slows particle motion enough that the same reactions take much longer.", {});
  }
]), ["Rate rises with anything that makes collisions more frequent or more effective."]);

E("sci-u2-collision", 2, ["SC10.8.6"], 2, "var", varset([
  function () {
    return mcq("According to collision theory, a reaction happens when particles",
      "collide with enough energy and the right orientation to break and rearrange bonds",
      ["touch each other gently at any speed, provided they stay in contact long enough", "collide any number of times, regardless of their energy or their orientation", "are heated until they melt, and the reaction happens as the liquid forms"],
      "Most collisions do nothing: the particles bounce off unchanged. Only collisions with energy at or above the activation energy, and a workable orientation, rearrange bonds into products.", {});
  },
  function () {
    return mcq("Raising the concentration of a reactant speeds a reaction because",
      "with more particles in the same volume, collisions happen more frequently",
      ["each particle gains extra energy from its neighbours as the mixture gets crowded", "the activation energy of the reaction drops as more reactant is added", "the particles become smaller, so they can move and collide much more easily"],
      "Concentration works through collision frequency alone: same energy per particle, same activation energy, but more encounters per second means more successful reactions per second.", {});
  },
  function () {
    return mcq("A catalyst speeds up a reaction by",
      "providing an alternative pathway with a lower activation energy, and it is not used up in the reaction",
      ["being consumed as it turns into extra product, so more catalyst always means more product", "raising the temperature of the whole mixture automatically as soon as it is added to it", "increasing the concentration of the reactants permanently, packing more particles into the volume"],
      "The catalyst opens an easier route over a lower energy barrier, so a bigger fraction of collisions succeed. It emerges unchanged at the end, which is why a small amount can process a lot of reactant.", {});
  }
]), ["Collisions are the currency: rate factors all work by changing collision frequency, collision energy, or the energy a collision needs."]);

E("sci-u2-rate-scenarios", 2, ["SC10.8.6"], 2, "gen", function () {
  var sc = [
    { setup: "Two identical antacid tablets are dropped into equal volumes of water. One tablet is whole; the other is crushed to powder first. Both fizz until they disappear.",
      ask: "Which tablet finishes first, and why?",
      key: "The crushed tablet: powdering hugely increases surface area, so far more particles are exposed to collisions each second",
      dis: ["The whole tablet: its particles are packed tighter together, and tighter packing is what speeds reactions up", "They finish together: the masses of the two tablets are equal, so their reaction rates must also be equal", "The whole tablet: the powder particles dissolve into the water and are lost before they can react at all"],
      why: "Equal masses can react at very different rates. Surface area decides how many solid particles are available at the surface for collisions, and the powder wins by a wide margin despite identical mass and temperature." },
    { setup: "Zinc reacts with hydrochloric acid, producing hydrogen gas. Trial 1 uses acid labelled 1.0 mol/L; Trial 2 uses acid labelled 3.0 mol/L, with everything else identical.",
      ask: "Which trial bubbles faster at the start?",
      key: "Trial 2: the more concentrated acid packs three times as many acid particles into each volume, so collisions with the zinc are far more frequent",
      dis: ["Trial 1: the dilute acid soaks into the metal better, reaching fresh zinc surfaces deep inside the sample more quickly", "Both start equally: the zinc amount is the same in each trial, and the zinc alone decides the starting rate in both", "Trial 1: concentrated acid particles crowd each other and cannot move, so the dilute acid reaches the zinc first"],
      why: "Concentration is collision frequency. Triple the particles per litre means roughly triple the collision rate at the metal surface, so hydrogen forms faster from the first seconds." },
    { setup: "Hydrogen peroxide decomposes slowly in a dark bottle, releasing oxygen. The rate is much slower in the dark than on a sunny windowsill, even at the same temperature.",
      ask: "What factor explains the difference?",
      key: "Light: for this reaction, light energy helps particles clear the activation energy, so decomposition speeds up in sunlight",
      dis: ["Concentration: sunlight shining on the bottle concentrates the peroxide near the surface of the liquid", "A catalyst: the glass of the bottle acts as a catalyst for the reaction whenever light shines on it", "Surface area: the sunny windowsill exposes more of the bottle and its contents to the open air above it"],
      why: "Some reactions are light-sensitive: photons supply activation energy. That is why peroxide is sold in dark bottles. Temperature, concentration and amount are all unchanged between the two spots." },
    { setup: "A glow stick glows brightly in warm water and dimly in ice water.",
      ask: "What does this show about temperature and reaction rate?",
      key: "The reaction inside runs faster when warm: brighter glow means product (and light) forming faster, matching collision theory's prediction for hotter, faster particles",
      dis: ["Warm water melts the glow chemicals so they can finally mix, and the unmelted chemicals in ice water cannot react at all during the test", "Cold water absorbs the light before it can escape the stick, so the same reaction only appears dimmer while it sits in the ice water bath", "The glow chemicals evaporate in warm water and glow in the air above the stick, while in ice water they stay trapped inside the plastic"],
      why: "Brightness tracks the rate of the light-producing reaction. Warmth speeds the particles, raising both collision frequency and collision energy; ice water slows both, and the glow fades accordingly." }
  ];
  var it = s6pick(sc);
  return mcq(it.setup + " " + it.ask, it.key, it.dis, it.why, { setup: it.setup.slice(0, 40) });
}, ["Name the factor first (temperature, surface area, concentration, catalyst, light, nature), then tell the collision story."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught readings of the canonical gas-volume curves: slope is rate, the shared plateau is the same reactant exhausted; the conditions variant combines the three taught factors against the slope.
// LEVELBASIS: sci-u2-rates-curve=read rate curves by slope and plateau (SC10.8.6)
E("sci-u2-rates-curve", 2, ["SC10.8.6"], 2, "gen", function () {
  var specs = [
    { name: "crushed solid, concentrated acid, warm", k: 3.4 },
    { name: "crushed solid, dilute acid, warm", k: 2.2 },
    { name: "lumps, concentrated acid, warm", k: 1.2 },
    { name: "lumps, dilute acid, cold", k: 0.5 }
  ];
  var L = s6shuf(["A", "B", "C", "D"]);
  var lines = specs.map(function (s, i) {
    var kk = s.k;
    return { fn: function (x) { return 60 * (1 - Math.exp(-kk * x / 40)); }, col: [S6_INK, S6_ACC, S6_ALT, S6_BLUE][i], label: L[i], labelPt: [38, 60 * (1 - Math.exp(-kk * 38 / 40)) + 3] };
  });
  var fig = dataGraphSVG({ xMax: 40, yMax: 70, xStep: 10, yStep: 10, xLab: "time (s)", yLab: "gas produced (mL)", lines: lines });
  var mode = s6pick(["fastest", "conditions", "plateau"]);
  var fastestLetter = L[0], slowestLetter = L[3];
  var q;
  if (mode === "fastest") {
    q = mcq("Four trials of the same gas-producing reaction were run under different conditions. Which curve shows the FASTEST reaction?",
      "Curve " + fastestLetter, ["Curve " + L[1], "Curve " + L[2], "Curve " + slowestLetter],
      "The fastest reaction produces gas quickest, so its curve climbs steepest and levels off first. Curve " + fastestLetter + " (" + specs[0].name + ") rises fastest; curve " + slowestLetter + " (" + specs[3].name + ") is the slowest combination.", { mode: mode });
  } else if (mode === "conditions") {
    q = mcq("Curve " + slowestLetter + " is the slowest of the four trials. Which conditions does it most likely represent?",
      "Lumps of solid in dilute acid, kept cold",
      ["Powdered solid in concentrated acid, kept warm", "Powdered solid in dilute acid, kept warm", "Lumps of solid in concentrated acid, kept warm"],
      "The slowest curve combines every rate-lowering choice: least surface area (lumps), lowest concentration (dilute) and lowest temperature (cold). Curve " + slowestLetter + " climbs the most gently of the four.", { mode: mode });
  } else {
    q = mcq("All four curves level off at the same height (about 60 mL). What does the shared plateau mean?",
      "Each trial produced the same total amount of gas: the same amount of reactant was used up in each; only the speed differed",
      ["The reactions stopped because the containers filled with pressure", "The measuring cylinders all broke at 60 mL", "Each reaction reversed at 60 mL and began consuming gas"],
      "The plateau is the finish line: reactant exhausted. Conditions change how fast the line is reached, not where it sits, because each trial started with the same amount of the limiting reactant.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["Steepness is speed on a product-versus-time graph. The plateau height is the total amount, set by how much reactant you started with."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught reading of the canonical catalyst energy diagram: lower hump, endpoints unchanged; both variants restate that one reading.
// LEVELBASIS: sci-u2-catalyst-curve=read the catalyst energy diagram's taught features (SC10.8.6)
E("sci-u2-catalyst-curve", 2, ["SC10.8.6"], 2, "gen", function () {
  var w = 380, h = 240, x0 = 50, y0 = 200, x1 = 350, y1 = 30;
  function X(f) { return x0 + (x1 - x0) * f; }
  function Y(v) { return y0 - (y0 - y1) * (v / 100); }
  var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" width="380" role="img" aria-label="Energy diagram with and without catalyst">';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#888"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#888"/>';
  s += figText(X(0.99),y0 + 16,"reaction progress",11,false,"end");
  s += figText(x0 - 6,Y(98),"energy",11,false,"end");
  s += '<path d="M ' + X(0.02) + ' ' + Y(38) + ' C ' + X(0.25) + ' ' + Y(38) + ', ' + X(0.33) + ' ' + Y(88) + ', ' + X(0.5) + ' ' + Y(90) + ' C ' + X(0.68) + ' ' + Y(92) + ', ' + X(0.75) + ' ' + Y(60) + ', ' + X(0.97) + ' ' + Y(58) + '" fill="none" stroke="' + S6_INK + '" stroke-width="2.4"/>';
  s += '<path d="M ' + X(0.02) + ' ' + Y(38) + ' C ' + X(0.25) + ' ' + Y(38) + ', ' + X(0.35) + ' ' + Y(62) + ', ' + X(0.5) + ' ' + Y(64) + ' C ' + X(0.66) + ' ' + Y(66) + ', ' + X(0.75) + ' ' + Y(60) + ', ' + X(0.97) + ' ' + Y(58) + '" fill="none" stroke="' + S6_ACC + '" stroke-width="2.4" stroke-dasharray="6 4"/>';
  s += figText(X(0.30),Y(95),"without catalyst",11);
  s += figText(X(0.30),Y(48),"with catalyst (dashed)",11,false,"middle",{fill:S6_ACC});
  s += figText(X(0.06),Y(30),"reactants",11);
  s += figText(X(0.82),Y(70),"products",11);
  s += "</svg>";
  var mode = s6pick(["barrier", "energy"]);
  var q;
  if (mode === "barrier") {
    q = mcq("The diagram shows the energy pathway of a reaction with and without a catalyst. The catalyst works because the dashed pathway",
      "has a lower hump (lower activation energy), so more collisions have enough energy to succeed",
      ["starts from higher-energy reactants than the uncatalyzed pathway starts from", "ends at lower-energy products than the products of the uncatalyzed pathway", "removes the hump completely, so no collision energy is needed for the reaction at all"],
      "A catalyst changes the route, not the endpoints: reactants and products sit at the same energies on both curves. Only the barrier between them drops, letting a larger fraction of collisions succeed.", { mode: mode });
  } else {
    q = mcq("On the energy diagram, the reactants and products sit at exactly the same heights on both the solid and dashed curves. This shows that a catalyst",
      "does not change the overall energy change of the reaction, only how fast equilibrium amounts are reached",
      ["makes the reaction release more energy overall than it would release without a catalyst", "turns an endothermic reaction into an exothermic one by supplying the missing energy itself", "stores the saved energy inside itself permanently, holding it for the rest of the reaction"],
      "Endpoints identical means the energy difference between reactants and products is identical. The catalyst is a shortcut over the hill, not a change of destination, and it is regenerated unchanged.", { mode: mode });
  }
  q.figure = s;
  return q;
}, ["On an energy diagram, compare the hump (activation energy) and the endpoints (overall change). A catalyst moves only the hump."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The enzyme variant is the taught denaturation account; the comparison variant is the taught fair-test routine (one variable at a time) applied to three stated trials.
// LEVELBASIS: sci-u2-rates-experiment=taught denaturation account and fair-test comparison (SC10.8.6)
E("sci-u2-rates-experiment", 2, ["SC10.8.6"], 2, "var", varset([
  function () {
    return mcq("A student times how long magnesium ribbon takes to disappear in acid. In Trial 1 the acid is at 20 °C; in Trial 2 at 40 °C; in Trial 3 at 40 °C but the ribbon is cut into small pieces. Which comparison isolates the effect of surface area alone?",
      "Trial 2 versus Trial 3: same temperature and acid, only the ribbon's form changes",
      ["Trial 1 versus Trial 2: only temperature changes there", "Trial 1 versus Trial 3: the biggest difference shows the biggest effect", "All three trials compared at once give the cleanest answer"],
      "A fair test changes one variable at a time. Trials 2 and 3 share temperature and acid concentration, differing only in the ribbon's surface area, so any time difference belongs to surface area alone. Trial 1 versus 3 changes two variables at once and proves nothing cleanly.", {});
  },
  function () {
    return mcq("Enzymes in the human body are catalysts. A high fever is dangerous partly because",
      "at temperatures well above 37 °C, enzyme molecules lose their shape and stop catalyzing, so essential reactions slow drastically",
      ["enzymes evaporate from the blood as the temperature rises, leaving too few behind to run the reactions", "all chemical reactions in the body stop instantly at 40 °C, including the ones that release energy for cells", "the body runs out of activation energy, so no reaction can clear its energy barrier at all any more"],
      "Biological catalysts are proteins folded into precise shapes; the pathway they offer depends on that shape. Excess heat unfolds (denatures) them, removing the low-energy route for reactions the body cannot do without. Rate and catalyst shape are the same story told twice.", {});
  }
]), ["Design questions are variable questions: find the pair of trials that differ in exactly one factor."]);

/* ---------- WHMIS (Unit 2 safety, tagged with 8.1 per the analysis) ---------- */

E("sci-u2-whmis-symbols", 2, ["SC10.8.1"], 1, "var", varset([
  function () {
    return mcq("A container in the lab carries a WHMIS pictogram showing a flame. The hazard is that the contents are",
      "flammable: they can catch fire easily and must be kept away from heat and sparks",
      ["corrosive to skin and metal: it eats into materials and burns skin on contact", "a health hazard affecting the lungs over time with repeated exposure to it", "compressed gas under pressure: it is stored in a cylinder that may burst if heated"],
      "The flame pictogram means flammable (gases, liquids or solids, and materials that can ignite in air). Each WHMIS pictogram is a picture of its hazard: flame for fire, test tubes dripping for corrosion, a cylinder for compressed gas.", {});
  },
  function () {
    return mcq("The WHMIS pictogram showing a picture of a skull and crossbones means",
      "acute toxicity: the substance can cause death or serious harm from a small exposure",
      ["the substance is explosive: it can detonate or burst violently when it is heated", "the substance is harmful only to fish and aquatic life, and is safe for people to handle", "the substance is a mild skin irritant only, causing redness that fades within a day"],
      "Skull and crossbones is the most serious immediate-health warning in the system: fatal or toxic if swallowed, inhaled or absorbed through skin. It demands the strictest handling in the room.", {});
  },
  function () {
    return mcq("A pictogram shows liquid dripping from test tubes onto a hand and a surface, eating into both. This warns that the substance is",
      "corrosive: it can burn skin and eyes and damage materials on contact",
      ["flammable: it catches fire easily near heat, sparks or open flames", "an oxidizer that feeds fires, releasing oxygen as it burns", "radioactive: it gives off invisible radiation that damages body cells"],
      "The corrosion pictogram shows the damage itself: drips eating into skin and metal. Corrosives like strong acids and bases carry it, which ties straight back to the acids and bases work in this unit.", {});
  },
  function () {
    return mcq("The exclamation mark pictogram on a lab container indicates",
      "a less severe health hazard, such as skin or eye irritation or skin sensitization",
      ["an explosive material that can detonate if it is dropped, heated or struck", "a gas under pressure, stored in a heavy cylinder that must never be heated", "a substance fatal in small doses if it is swallowed, inhaled or absorbed"],
      "The exclamation mark flags the lower-severity health hazards: irritation, allergic skin reaction, drowsiness. It still means read the label and handle with care, but it is a step below the skull and crossbones.", {});
  }
]), ["Read the picture literally: each WHMIS pictogram draws its own hazard."]);

E("sci-u2-whmis-safety", 2, ["SC10.8.1"], 1, "var", varset([
  function () {
    return mcq("Before using any chemical in the lab, the first safety step is to",
      "read its label (and SDS when needed) for the WHMIS pictograms, hazard statements and precautions",
      ["smell it cautiously to identify it, comparing its odour with odours you already know", "mix a small amount with water to see what happens before you use the full amount", "check its colour against a wall chart of common chemicals posted beside the bench"],
      "The label is the contract: pictograms, signal word, hazard and precautionary statements tell you the risks and the handling before you open the container. Never identify a chemical by smell or taste, and never test-react an unknown.", {});
  },
  function () {
    return mcq("A student gets a splash of a corrosive liquid on their skin. The correct immediate action is to",
      "flush the skin with plenty of water at the safety station right away and tell the teacher",
      ["wipe it off carefully with a paper towel and then continue working as if nothing happened", "apply a neutralizing chemical taken from the shelf directly onto the affected skin", "wait until the end of class to mention it to anyone, so the lesson is not interrupted"],
      "Water, immediately and in quantity, dilutes and carries the corrosive away; seconds matter with burns. Neutralizers are for benches and spills under teacher direction, never for skin, and delay makes chemical burns worse.", {});
  }
]), ["Label first, water first: the two reflexes that prevent most lab injuries."]);

/* ---------- Unit 2 CR ---------- */

E("sci-u2-cr-naming", 2, ["SC10.8.1"], 2, "var", varset([
  function () {
    return textq("Naming and formulas (4 marks)\n(a) Write the chemical formula for calcium nitrate. (1)\n(b) Write the name of the compound with the formula FeCl3. (1)\n(c) Write the chemical formula for copper(II) sulfate. (1)\n(d) A binary molecular compound has the formula P2O5. Write its full name. (1)", ["(a) Ca(NO3)2: calcium is Ca2+ and nitrate is NO3- (charge 1), so two nitrate groups in brackets balance one calcium."], 
      "(a) Ca(NO3)2: calcium is Ca2+ and nitrate is NO3- (charge 1), so two nitrate groups in brackets balance one calcium. (b) Iron(III) chloride: iron is multivalent, and three Cl- (total -3) mean the iron is Fe3+, which the name must state. (c) CuSO4: Cu2+ with SO4 2- cancel one-to-one. (d) Diphosphorus pentoxide: prefixes di- (2) and penta- (5), with the second element ending in -ide.", 
      {});
  },
  function () {
    return textq("Naming and formulas (4 marks)\n(a) Write the chemical formula for ammonium phosphate. (1)\n(b) Write the name of the compound with the formula SnO2. (1)\n(c) Write the chemical formula for magnesium hydroxide. (1)\n(d) A compound has the formula Cu2O. Write its name, including the charge on the metal. (1)", ["(a) (NH4)3PO4: three NH4+ balance one PO4 3-, with brackets around the ammonium."], 
      "(a) (NH4)3PO4: three NH4+ balance one PO4 3-, with brackets around the ammonium. (b) Tin(IV) oxide: two O2- (total -4) require Sn4+. (c) Mg(OH)2: Mg2+ needs two OH- groups, shown with brackets and a subscript 2. (d) Copper(I) oxide: two copper ions balance one O2-, so each copper is Cu+.", 
      {});
  },
  function () {
    return textq("A fictional element (4 marks)\nAvalonium (symbol Av) is a fictional metal that behaves like the Group 2 metals: its atoms form ions with a 2+ charge. Portium (symbol Po) is a fictional nonmetal that behaves like the halogens: its atoms form ions with a 1- charge.\n(a) Write the chemical formula for avalonium chloride. (1)\n(b) Write the chemical formula for avalonium oxide. (1)\n(c) Write the chemical formula for the compound of avalonium with portium, and write its full name. (1)\n(d) State the rule you used to decide each formula. (1)",
      ["(a) AvCl2. (b) AvO. (c) AvPo2, avalonium portide. (d) The total positive charge must equal the total negative charge: cross the ion charges down as subscripts and reduce"],
      "(a) AvCl2: one Av2+ needs two Cl- to balance. (b) AvO: Av2+ and O2- balance one-to-one, and the crossed subscripts (2 and 2) reduce to 1 and 1. (c) AvPo2, named avalonium portide: one Av2+ with two Po-, the nonmetal's name ending in -ide. (d) In every ionic formula the charges must sum to zero: the cation's charge becomes the anion's subscript and the anion's charge becomes the cation's subscript (the cross-over), then subscripts are reduced to the lowest whole-number ratio. The fictional symbols change nothing: the rule is about charges, not about which real elements are involved.",
      {});
  }
]), ["Formulas are written with the cross-over of charges, in lowest terms, with brackets around repeated polyatomic groups."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Balance, classify, and state conservation: the unit's taught routine chain for SC10.8.2 and SC10.8.3, each step the named performance.
// LEVELBASIS: sci-u2-cr-balance=balance, classify and verify conservation (SC10.8.2, SC10.8.3)
E("sci-u2-cr-balance", 2, ["SC10.8.2", "SC10.8.3"], 2, "var", varset([
  function () {
    return textq("Balancing and classifying (3 marks)\nConsider the unbalanced equation: ___ C3H8 + ___ O2 → ___ CO2 + ___ H2O (propane burning in a barbecue).\n(a) Balance the equation. (1)\n(b) Classify the reaction type and state the evidence. (1)\n(c) Explain, in terms of atoms, why the balanced equation obeys the law of conservation of mass. (1)", ["(a) C3H8 + 5 O2 → 3 CO2 + 4 H2O."], 
      "(a) C3H8 + 5 O2 → 3 CO2 + 4 H2O. (b) Combustion: a fuel reacts with oxygen to produce carbon dioxide and water (it is also an exothermic reaction releasing heat and light). (c) Counting atoms: left side C 3, H 8, O 10; right side C 3, H 8, O 6 + 4 = 10. Identical atom counts on both sides mean nothing is created or destroyed, only rearranged, so the total mass is unchanged.", 
      {});
  },
  function () {
    return textq("Balancing and classifying (3 marks)\nConsider the unbalanced equation: ___ Al + ___ CuCl2 → ___ AlCl3 + ___ Cu.\n(a) Balance the equation. (1)\n(b) Classify the reaction type and explain which element replaces which. (1)\n(c) A student claims the products will weigh less than the reactants because a shiny new metal appears 'from nowhere'. Correct the claim. (1)", ["(a) 2 Al + 3 CuCl2 → 2 AlCl3 + 3 Cu."], 
      "(a) 2 Al + 3 CuCl2 → 2 AlCl3 + 3 Cu. (b) Single replacement: aluminum, the more reactive element, displaces copper from copper(II) chloride; the copper appears as a solid coating. (c) The copper was always there, dissolved as copper ions in the CuCl2. Atoms are conserved (Al 2, Cu 3, Cl 6 on both sides), so the total mass of products equals the total mass of reactants exactly; the metal changed form, not amount.", 
      {});
  }
]), ["Balance by changing coefficients only, never subscripts. Classification evidence comes from the pattern of reactants and products."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Name the taught rate factors and explain them with the taught collision story, or run the taught fair-test investigation routine; both variants are canonical.
// LEVELBASIS: sci-u2-cr-rates=apply the taught rate factors and collision story in context (SC10.8.6)
E("sci-u2-cr-rates", 2, ["SC10.8.6"], 2, "var", varset([
  function () {
    return textq("Reaction rates investigation (3 marks)\nA group investigates how temperature affects the reaction of marble chips (calcium carbonate) with hydrochloric acid, which produces carbon dioxide gas.\n(a) State the factor being changed, and two variables that must be kept the same for a fair test. (1)\n(b) Describe one way to measure the rate of this reaction. (1)\n(c) Using collision theory, explain why the warm acid reacts faster than the cold acid. (1)", ["(a) Changed: temperature of the acid."], 
      "(a) Changed: temperature of the acid. Kept the same (any two): mass and size of marble chips, volume and concentration of acid, same apparatus and timing method. (b) Measure the volume of CO2 collected in a gas syringe over time (or the mass lost on a balance as gas escapes), and compare how much forms in the first minute. (c) In warm acid the particles move faster: they collide with the marble surface more often, and a greater fraction of collisions carry at least the activation energy, so more collisions per second succeed in reacting.", 
      {});
  },
  function () {
    return textq("Reaction rates in the kitchen and the cold room (3 marks)\nFood spoils because of slow reactions driven by microbes and enzymes.\n(a) Explain, using two rate factors, why food kept in a refrigerator spoils more slowly than food left on the counter. (2)\n(b) A cook wants a marinade to flavour meat quickly. Suggest one change, based on rate factors, and explain why it works. (1)", ["(a) Factor 1, temperature: cold particles move slowly, collisions are less frequent and less energetic, so spoilage reactions crawl."], 
      "(a) Factor 1, temperature: cold particles move slowly, collisions are less frequent and less energetic, so spoilage reactions crawl. Factor 2, nature of reactants / catalyst action: cold also keeps microbial enzymes working far below their best rate, slowing the catalyzed spoilage reactions. (Full credit needs the collision story for temperature plus the enzyme point, or an equivalent second mechanism.) (b) Any one: warm the marinade slightly (temperature), cut the meat into smaller pieces (surface area), or use a more concentrated marinade: each raises collision frequency or energy between marinade and meat surfaces.", 
      {});
  }
]), ["Every rate explanation needs the collision story: frequency, energy, or the activation energy barrier."]);

/* Blueprint CR additions (Nov 19, 2026): the pool-depth audit of the
   test blueprint found Chemical Reactions Test 1 unable to reach its
   6 CR marks from {4, 3} and Test 2 holding a single 3-mark entry
   against a 4-mark target. The 2-mark nomenclature entry (Test 1's
   codes) and the 4-mark neutralization entry (Test 2's codes) close
   both partitions. */

E("sci-u2-cr-nomenclature", 2, ["SC10.7.2"], 2, "var", varset([
  function () {
    return textq("Why names have rules (2 marks)\nA hardware store sells a drain cleaner labelled only 'the strong stuff'. A chemistry supplier sells the same chemical as 'sodium hydroxide, NaOH'.\n(a) State one problem with identifying a chemical by an informal name like 'the strong stuff'. (1)\n(b) Explain how the systematic name and formula prevent that problem. (1)", ["(a) An informal name does not identify the substance: the same nickname can be used for different chemicals, and the same chemical can carry several nicknames, so nobody can be sure what is in the container, what its hazards are, or how much to use."],
      "(a) An informal name does not identify the substance: the same nickname can be used for different chemicals, and the same chemical can carry several nicknames, so nobody can be sure what is in the container, what its hazards are, or how much to use. (b) The systematic name and formula are unique and the same everywhere: NaOH names exactly one substance, of known composition, so its hazards, properties and reactions can be looked up and passed on accurately in any lab, country or language.",
      {});
  },
  function () {
    return textq("One substance, one name (2 marks)\nThe acid in vinegar appears in old wood-distilling records under names like 'pyroligneous acid'. Its systematic name is ethanoic acid and its formula is CH3COOH.\n(a) Give one advantage of a single systematic naming system over local or historical names. (1)\n(b) Explain what information the formula CH3COOH carries that the name alone does not state. (1)", ["(a) One agreed name identifies the same substance for everyone: research results, safety information and trade records stay usable across places, languages and centuries instead of breaking down over local custom."],
      "(a) One agreed name identifies the same substance for everyone: research results, safety information and trade records stay usable across places, languages and centuries instead of breaking down over local custom. (b) The formula states the composition: which elements are present and in what ratio, here 2 carbon, 4 hydrogen and 2 oxygen atoms per molecule. That is the information needed to work out amounts and predict reactions, and the name by itself does not spell it out.",
      {});
  }
]), ["A systematic name is an address: one substance, one name, findable everywhere."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Write the word equation and run the taught neutralization mechanism (ions removed, fizzing as evidence, indicator check) in a household wrapper; every part is the section's routine.
// LEVELBASIS: sci-u2-cr-neutral=word equation plus the taught neutralization mechanism in context (SC10.8.5)
E("sci-u2-cr-neutral", 2, ["SC10.8.5"], 2, "var", varset([
  function () {
    return textq("Neutralizing an acid spill (4 marks)\nA technician spills dilute hydrochloric acid on a bench and adds sodium bicarbonate (baking soda) a little at a time. The mixture fizzes until the fizzing stops.\n(a) Write the word equation for the reaction. (1)\n(b) Explain, in terms of ions, what happens to the hydrogen ions during the reaction. (1)\n(c) Explain why the fizzing is a useful sign, and what its stopping tells the technician. (1)\n(d) The cleaned area is tested with universal indicator and reads pH 7. State what the indicator would show if too much acid remained, and what should be done. (1)", ["(a) Hydrochloric acid + sodium bicarbonate → sodium chloride + water + carbon dioxide."],
      "(a) Hydrochloric acid + sodium bicarbonate → sodium chloride + water + carbon dioxide. (b) The hydrogen ions from the acid react with the bicarbonate ions to form water and carbon dioxide: the H+ ions are removed from the solution, so the acidity falls toward neutral. (c) The fizzing is carbon dioxide forming, visible evidence that neutralization is still happening; when it stops, added bicarbonate finds no acid left to react with, so enough has been added. (d) It would show an acid colour (red to orange, pH below 7); add more bicarbonate a little at a time and retest until the reading is neutral.",
      {});
  },
  function () {
    return textq("Antacid chemistry (4 marks)\nStomach acid is dilute hydrochloric acid. An antacid tablet contains magnesium hydroxide, a base that is safe to swallow in small doses.\n(a) Write the word equation for the reaction in the stomach. (1)\n(b) Explain why the pH of the stomach contents rises after the tablet dissolves. (1)\n(c) A different tablet uses sodium bicarbonate instead. Explain why it also relieves indigestion, and name the gas it produces. (1)\n(d) Explain, in terms of the stomach's chemistry, why taking far more antacid than directed can itself cause problems. (1)", ["(a) Hydrochloric acid + magnesium hydroxide → magnesium chloride + water."],
      "(a) Hydrochloric acid + magnesium hydroxide → magnesium chloride + water. (b) The hydroxide ions from the base combine with the acid's hydrogen ions to form water. Removing H+ from the solution lowers the acidity, so the pH rises toward 7. (c) Bicarbonate is also a base: it reacts with hydrogen ions to form water and carbon dioxide gas, removing acid in the same way (the gas is the fizz, and often a burp). (d) The stomach needs its acid to digest food and to kill microbes in it. Neutralizing far past the excess leaves the contents near neutral or basic, digestion slows, and excess bicarbonate adds gas: the dose is meant to trim the surplus acid, not remove the acid altogether.",
      {});
  }
]), ["Neutralization is hydrogen ions meeting their match: track the ions and the pH follows."]);

/* ---------- Inventory additions: WHMIS pictogram images, predicting products, identifying unknowns ---------- */

/* Official WHMIS 2015 pictograms (the GHS artwork WHMIS adopts),
   swapped in Nov 26, 2026 after teacher reports that the previous
   hand-drawn versions did not look like the real symbols: they used
   a red octagon frame instead of the official red diamond, the flame
   read as a droplet, and the corrosion glyph showed no test tubes or
   hand. Artwork is the public-domain GHS pictogram set.
   Extended the same day to all nine WHMIS 2015 pictograms (Jason's
   direction): flame over circle (oxidizing), exploding bomb, gas
   cylinder, the health hazard silhouette, and biohazardous
   infectious material. The biohazard pictogram is the exception in
   the set: no red diamond, a black trefoil inside a black circle,
   retained from WHMIS 1988; its artwork composes the public-domain
   biohazard trefoil (Wikimedia Commons) inside the ring. The tenth
   GHS pictogram, environmental hazard, is not part of WHMIS in
   Canada and is not included. */
var S6_WHMIS_OFFICIAL = {
  flame: "<svg viewBox=\"0 0 579 579\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path d=\"m25 290 264 264 264-264L289 26 25 290z\" fill=\"#fff\"/><path d=\"M148 148 6 290l142 141 141 142 142-142 142-141-142-142L289 6 148 148zm261 22 119 120-119 119-120 119-119-119L51 290l119-120L289 51l120 119z\" fill=\"red\"/><path d=\"M290 121c-18 34 3 53-20 102-13-10-6-47-30-48 3 12 1 16 0 20-3 17-8 31 3 52-17-8-18-23-32-33 3 16-4 49 15 81-17-2-23-8-41-26 19 100 34 103 105 109-6-1-42-7-55-48 0-10-1 9 34 10-22-35-16-28-14-48 10 13 2 15 27 25-8-26 13-43 8-73 6 13 26 11 25 73 17-19 18-6 26-26 1 11 6 25-17 49 6 2 16 3 31-8-15 18-1 18-40 46 49 1 81-30 80-97-2 6-3 18-29 21 16-16 25-49 12-75-5 4-12 24-29 29 8-14 6-32 6-32s3-25-12-45c-4 30-4 46-23 50 3-17 4-26-6-46-10-21-22-42-24-62zm-81 274v18h171v-18H209z\"/></svg>",
  skull: "<svg viewBox=\"0 0 735 735\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"> <path d=\"m367.5 727.4l360-360-360-360-360 360z\" fill=\"#f00\"/> <path d=\"m367.5 670.3-302.8-302.8l302.8-302.8 302.8 302.8z\" fill=\"#fff\"/> <path d=\"m361.6 364.2c8.23 0 5.45-3.33 12.48-3.33 5.73 0 3.79 3.24 11.56 3.24 7.21 0 8.97-5.45 8.97-7.67 0-3.42-3.88-5.62-5.64-10.26-1.76-4.62-5.18-21.72-15.62-21.72-3.84 0-6.1 1.57-8.97 4.99-4.71 5.55-5.09 14.87-8 18.49-2.87 3.51-3.98 7.28-3.98 9.25 0 2.13 1.02 7 9.25 7m-80.55 58.51-7.9 3.74c-7.91 3.81-17.78 11.77-19.83 28.1-.34 2.68-6.39 9.79-12.59 9.79-3.81 0-8.32-2.52-8.94-6.27-1.08-6.44-5.95-29.55-6.16-30.53-.6-2.85-3.4-4.68-6.26-4.07s-4.68 3.4-4.07 6.26c.001.06.76 3.65.76 3.65-9.18-4.38-9.56-5.17-9.56-8.33 0-3.9 9-8.87 16.1-8.87 5.97 0 10.54 1.71 14.97 3.36 4 1.5 8.13 3.04 12.8 3.04 6.72 0 8.64-.68 11.73-2.35l2.6-1.27c4.07-1.71 35.64-16.78 49.55-23.43 1.94 2.78 4.26 5.57 6.94 8.25m-3.3-52c12.29 7.63 12.1 7.29 12.16 12.1-.15 1.3-.2 3.44-.2 7.41 0 13.1 25.5 24.1 41.52 24.1 17.77 0 41.3-12 41.3-24.49v-6.74c0-5.32.56-5.81 10.83-11.84v24.99c0 6.99-9.58 21.91-26.89 30.62l-.56.28c-8.38 4.21-18.8 9-23.1 9-3.97 0-17.41-3.92-28.1-9.31-17.32-8.7-26.89-23.63-26.89-30.62zm-108-40.9c-.02.0010-.04.03-.07.04.02-.0010.04-.03.07-.04m310.9-9.9c2.33 0 3.34.76 3.9 1.34 3.4 3.51 3.07 13.78 2.84 21.28l-.13 5.95c-.06 2.92 2.25 5.21 5.16 5.28 2.91.06 5.33-2.36 5.4-5.28l.05-2.13c.3.81.44 1.5.44 1.95v10.16c0 2.88-.84 6.32-4.82 6.32-3.27 0-7.46-2.04-11.5-4-4.66-2.27-9.1-4.42-13.57-4.42l-.76-.03c-2.63-.13-8.11-.38-15.83 3.23l-.15.07-57.75 29.3v-14.68c8.54-3.9 41.3-18.92 49.4-23.1 9.13-4.7 16.1-14.75 20.2-20.76l1.59-2.27c2.75-3.78 8.47-8.19 15.56-8.19zm-266.4 39.7-.08-.03c-7.72-3.62-13.2-3.36-15.83-3.23l-.76.03c-4.5 0-8.91 2.15-13.57 4.42-4 1.97-8.22 4-11.5 4-3.99 0-4.82-3.43-4.82-6.32v-10.16c0-.45.14-1.14.44-1.95l.05 2.12c.06 2.92 2.48 5.34 5.4 5.28 2.91-.06 5.23-2.36 5.16-5.28l-.13-5.95c-.24-7.5-.56-17.77 2.83-21.28.56-.57 1.57-1.34 3.9-1.34 7.09 0 12.82 4.41 15.57 8.19l1.59 2.27c4.14 6 11.1 16.1 20.2 20.76 7.08 3.65 32.3 15.23 44.58 20.87v14.45zm117.1-164.8c29.36 0 43.62 12.25 61.7 28.68l9.58 8.59 3.57 3.1c11.48 9.95 22.33 19.35 22.33 24.92 0 6.9-2.41 13.78-5.68 20.2.38-2.35.4-3.9.4-6.89 0-11.37-3.14-16.27-14.75-28.41l-7.63 7.3c10.88 11.37 11.82 13.79 11.82 21.1 0 4.55 0 4.55-2.31 14.8l-3.06 13.74.35 1.25c.04.13 3.59 13.18 3.59 25.7 0 13.1-8 17.98-18.1 24.2l-3.18 1.96-10.89 6.56c-11.5 6.75-17.23 9.73-17.23 21.52v6.74c0 3.91-14.78 13.93-30.53 13.93-14.46 0-30.38-10-30.96-13.64 0-4.83.21-6.92.21-6.92 0-11.56-5.6-14.81-16.77-21.29-3.11-1.8-6.97-4.05-11.52-6.9l-3.18-1.96c-10.14-6.2-17.38-9.72-17.38-24.2 0-15.23 3.63-20.67 3.63-25.37s-5.07-23-5.07-25.87c0-.37.04-3.46.04-3.46 0-6.85.87-12.57 11.46-21.98.86-.76 2.17-3.09 1.12-4.38s-1.47-1.83-2.69-3.27c-.61-.72-1.72-1-2.79-1.01-1.07 0-2.11.28-2.58.7-12.53 11.13-15.1 19.56-15.1 29.94 0 0-.04 3.09-.04 3.55 0 2.82-.12 1.4 1.33 7.33-4.52-7.66-8.32-16.28-8.32-24.95 0-5.39 10.33-14.75 21.27-24.65l4.78-4.34c3.78-3.45 7.1-6.67 10.24-9.79 7.24-7.11 12.95-12.72 19.6-16.1 14.99-7.6 28.6-10.4 42.82-10.4m-62.3 210.5c-18.32 8.76-45.1 21.53-48.57 22.98l-3.52 1.71c-1.53.83-2 1.07-6.71 1.07-2.75 0-5.69-1.1-9.1-2.37-4.81-1.8-10.79-4-18.67-4-10.86 0-26.64 7.57-26.64 19.43 0 10.56 6.77 13.73 17.98 19l4.82 2.29c1.13 5.54 2.21 10.95 2.63 13.48 1.57 9.44 11.1 15.1 19.36 15.1 11.8 0 22.1-11.55 23.1-19 1.19-9.47 5.74-15.99 13.92-19.92l7.79-3.69 44.5-20.95c3.05 2.19 6.36 4.23 9.92 6 8.71 4.38 25.2 10.86 32.88 10.86 6.82 0 17-5.14 28.1-10.72 4.76-2.39 8.84-5 12.49-7.87l54.78 26.35c8.18 3.94 12.73 10.45 13.92 19.92.94 7.49 11.27 19 23.1 19 8.28 0 17.78-5.64 19.36-15.1.42-2.53 1.5-7.94 2.63-13.48l-.47.22.47-.22 4.83-2.29c11.21-5.27 17.98-8.45 17.98-19 0-11.86-15.77-19.43-26.64-19.43-7.88 0-13.86 2.24-18.67 4-3.4 1.27-6.34 2.37-9.1 2.37-4.71 0-5.18-.25-6.71-1.07l-3.52-1.71c-3.71-1.56-34.54-16.26-52.66-24.93.25-.76.46-1.51.63-2.25 12.41-6.28 62.8-31.81 63-31.91 5.34-2.49 8.64-2.34 10.83-2.24l1.26.04c2.06 0 5.56 1.7 8.94 3.35 4.88 2.38 10.42 5.08 16.1 5.08 9.1 0 15.38-6.94 15.38-16.88v-10.16c0-5.52-3.81-13.21-10.9-17.51-.39-6.56-1.77-12.71-5.82-16.89-2.93-3-6.79-4.55-11.48-4.55-11.1 0-19.69 6.48-24.1 12.54l-1.74 2.49c-3.35 4.85-9.57 13.88-16.34 17.36-4.87 2.51-19.21 9.18-31.45 14.82 7.95-5.8 14.75-13.59 14.75-27.7 0-8.82-1.51-17.6-2.67-23l1.9-2.82c7.61-10.99 18-26 18-42.93 0-10.39-10.9-19.83-25.98-32.9l-3.55-3.08-9.4-8.43c-18.2-16.54-35.3-32.2-68.78-32.2-15.72 0-31.3 4-47.59 12.28-8.11 4.11-14.65 10.54-22.2 17.98-3.11 3.05-6.32 6.21-9.96 9.53l-4.75 4.32c-14.36 13-24.74 22.4-24.74 32.48 0 16.89 10.42 31.94 18 42.93l1.35 2c-1.08 7.73-2.2 17.94-2.2 25.1 0 9.85 4.54 16.79 10.47 22.2-9.49-4.41-18.58-8.68-22.28-10.58-6.77-3.48-12.99-12.51-16.34-17.36l-1.74-2.49c-4.41-6.1-13.1-12.54-24.1-12.54-4.69 0-8.56 1.53-11.48 4.55-4.05 4.18-5.44 10.33-5.82 16.9.02-.0010.04-.02.07-.04-.02.0010-.04.02-.07.04-7.09 4.3-10.91 11.99-10.91 17.51v10.16c0 9.94 6.33 16.88 15.39 16.88 5.71 0 11.24-2.7 16.1-5.08 3.38-1.65 6.87-3.35 8.94-3.35l1.26-.04c2.19-.1 5.49-.26 10.83 2.24.19.09 40.2 20.38 57.73 29.2m120.8 14.4c10.77 5.15 48.79 23.32 53.2 25.2l2.6 1.27c3.08 1.67 5 2.35 11.73 2.35 4.66 0 8.8-1.55 12.8-3.04 4.42-1.65 9-3.36 14.97-3.36 7.1 0 16.1 4.97 16.1 8.87 0 3.16-.38 3.95-9.56 8.33.46-2.18.75-3.59.77-3.64.6-2.85-1.22-5.65-4.08-6.26-2.85-.6-5.65 1.22-6.25 4.07-.21.98-5.08 24.1-6.16 30.53-.63 3.75-5.13 6.26-8.94 6.26-6.2 0-12.25-7.11-12.59-9.79-2.05-16.36-11.91-24.32-19.82-28.1l-51-24.53c2.45-2.66 4.55-5.4 6.29-8.1m-13.8-73.1c17.6 0 25-22.1 25-27.79s-4.5-8.1-7.15-8.1h-33.48c-3.57 0-12.17 2.91-12.17 8.47 0 2.08 1.56 6.66 4.92 11.1 5.8 7.68 10.83 16.28 22.87 16.28m-87.49.04c12 0 17.1-8.6 22.87-16.28 3.36-4.45 4.92-9 4.92-11.1 0-5.56-8.6-8.47-12.17-8.47h-33.48c-2.65 0-7.14 2.38-7.14 8.1 0 5.69 7.41 27.79 25 27.79m-9.1 21.76h-7.84c3.76 1.73 6.61 3 7.84 3.59v-3.59m-10.4 36.7c.25 2.14.86 4.46 1.81 6.88z\"/> </svg>",
  corrosion: "<svg viewBox=\"0 0 735 735\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"> <path d=\"m367.5 727.4l360-360-360-360-360 360z\" fill=\"#f00\"/> <path d=\"m367.5 670.3-302.8-302.8l302.8-302.8 302.8 302.8z\" fill=\"#fff\"/> <path d=\"m233.3 384.1c-11.1 0-17.9-3.85-21.1-10.13h-79.98v36.56h199.3v-36.56h-72.5c-4.93 6.32-14.54 10.13-25.76 10.13\"/><path d=\"m251.7 370.5c3.25 0 7.91-1.57 11.67-9.1.86-1.71 1.03-3.89 1.22-6.2.1-1.2.26-3.13.54-3.87.36-.25 1.19-.61 1.78-.87 2.21-.97 5.24-2.29 6.83-5.47.89-1.78 1.15-3.54 1.15-5.22 0-1.26-.15-2.47-.29-3.62-.15-1.21-.28-2.37-.28-3.57 0-.41.001-.82.05-1.24.18-2.1 3.87-6.65 7.19-9.58l-5.07-5.77c-1.54 1.35-9.23 8.4-9.78 14.69-.21 2.47.04 4.56.26 6.4.26 2.19.39 3.48-.11 4.48-.35.69-1.77 1.32-3.04 1.87-1.96.86-4.17 1.82-5.4 4.07-1.08 1.99-1.29 4.58-1.5 7.09-.09 1.15-.23 2.9-.45 3.42-.66 1.31-1.35 2.37-2.06 3.16-.48 1.32-1.31 3.21-2.73 5.25v4.08\"/><path d=\"m241.7 365.7l4.39 6.3c2.51-1.75 4.31-3.73 5.61-5.59 1.42-2.03 2.24-3.92 2.73-5.25.18-.5.32-.92.42-1.23.69-2.15.18-4.19-.27-5.98-.47-1.88-.74-3.09-.22-4.23.6-1.34 1.62-2.14 2.91-3.15 1.47-1.15 3.3-2.59 4.44-5 1.42-2.98.59-6.27-.21-9.44-.56-2.23-1.14-4.54-.83-6.3l-7.56-1.34c-.15.82-.21 1.63-.21 2.44 0 2.51.6 4.91 1.16 7.09.31 1.23.76 3 .76 3.9 0 .16-.001.29-.04.39-.34.72-1.04 1.29-2.24 2.24-1.69 1.33-3.79 2.98-5.16 6-.71 1.58-.95 3.11-.95 4.51 0 1.84.41 3.47.73 4.74.15.6.37 1.48.38 1.84-.79 2.42-2.17 5.5-5.81 8\"/><path d=\"m208 350c.51.95.84 1.84 1.06 2.68.76.49 1.88 1.22 2.1 1.58.34.9.02 3.43-.2 5.11-.07.55-.14 1.08-.19 1.6 1.83 1.83 4.71 3.95 6.26 4.73l-2.89 5.79c1.43 2.04 3.1 4.08 4.62 5.75l5.68-5.17c-3.27-3.6-5.57-7.1-6.12-8.64-.001-.07-.001-.14-.001-.24 0-.67.16-1.95.28-2.84.19-1.51.4-3.12.4-4.71 0-1.44-.17-2.87-.67-4.18-1.01-2.64-3.38-4.15-5.27-5.36-1.12-.71-2.65-1.69-2.73-2.31-.02-.16-.03-.31-.03-.47 0-.77.24-1.56.67-2.9.63-1.95 1.46-4.53 1.46-8.3 0-.51-.02-1.04-.05-1.59l-7.67.46c.19 3.2-.42 5.08-1.06 7.1-.6 1.87-1.29 4-.96 6.67.02.13.04.25.06.38 1.78.94 3.86 2.29 5.25 4.87\"/><path d=\"m191.8 334.1c.13 1.5-.11 2.56-.38 3.8-.47 2.11-1.05 4.73.69 8.19 1.55 3.09 4.21 4.42 6.15 5.38 1.57.78 2.48 1.27 2.99 2.19.63 1.16.56 1.96.44 3.29-.14 1.62-.34 3.85 1.07 6.25 2.3 3.92 8.29 8.11 10.84 9.38l.54-1.08 2.89-5.79c-1.56-.78-4.44-2.89-6.26-4.73-.61-.61-1.1-1.19-1.39-1.68-.14-.23-.15-.52-.04-1.67.11-1.24.25-2.94-.28-4.94-.22-.84-.55-1.74-1.06-2.68-1.4-2.58-3.47-3.93-5.26-4.87-.37-.19-.73-.38-1.07-.55-1.64-.81-2.34-1.21-2.7-1.94-.5-1-.44-1.39-.06-3.1.32-1.46.77-3.45.54-6.12-.44-5.07-4.36-9.32-7.52-12.73l-2.33-2.61-5.94 4.86 2.63 2.96c2.36 2.55 5.29 5.73 5.51 8.18\"/><path d=\"m225.8 339.3c0 5.9 1.42 13.83 8.34 13.83 6.91 0 8.74-8.94 8.74-12.6 0-3.23-4.91-16.91-6.1-29.3-1.53-.02-2.81-.46-3.88-1.16-1.07 13.9-7.15 23.86-7.15 29.2\"/><path d=\"m334.1 227.5c-15.1 2.4-84.1 14.8-90.7 16.1-9.81 1.88-12.1-7-16.56-9.12 0 0 6.61 38.83 7 41.72 1.38 10.38-5.72 15.72-5.72 23.48 0 2.81 1.22 8 4.79 10.35 1.07.7 2.35 1.13 3.88 1.16.05 0 .09 0 .14 0 6.72 0 8.16-6.72 8.16-11.84 0-7.92-3.84-12.48-3.84-14.4s1.6-4.16 7.68-5.12c6.08-.96 82.1-14.16 94.1-16.1s20.88-11.76 18.96-21.84c-1.92-10.1-12.72-16.8-27.84-14.4m5.2 28.32c-10.24.64-99.7 9.28-99.7 9.28l-1.92-12.64s88.5-15.36 98.9-17.1c10.4-1.76 17.76 2.4 17.76 8.96 0 6.56-4.8 10.88-15 11.52\"/><path d=\"m498.8 306.2c-2.07 10.68-6.52 20.93-6.52 23.74 0 3.66 1.09 12.8 8 12.8s9.1-8.13 9.1-14c0-4.66-4.08-12.2-5.79-23.1-1 .44-2.14.7-3.45.7-.47 0-.9-.05-1.32-.13\"/><path d=\"m387.7 261.5c12 1.92 96.1 15.93 102.2 16.9 3.47.55 6.31 2.84 6.31 3.79s-3.71 4.5-3.71 10.73c0 4.76.74 12.26 6.26 13.29.41.08.85.13 1.32.13 1.31 0 2.45-.25 3.45-.7 4.14-1.83 5.78-6.99 5.78-11.69 0-10.97-5.7-8.81-4.33-19.2.38-2.88 5.92-40.54 5.92-40.54-4.48 2.08-5.67 9.82-15.48 7.94-6.67-1.28-83.8-15.51-98.9-17.91s-25.36 5.46-27.3 15.54 6.48 19.79 18.48 21.71m9-29.75c10.41 1.71 104.1 18.1 104.1 18.1l-1.92 12.64s-96.9-8.48-107.1-9.12c-10.24-.64-14.88-4.16-14.88-10.72s8.16-12.8 19.84-10.88\"/><path d=\"m532.7 318.2c.05 1.08.08 1.67-.51 3-1.12 2.48-3.07 5.57-6 6.27l1.75 7.48c3.33-.78 7.99-3.25 11.3-10.6 1.36-3 1.25-5.1 1.18-6.54-.06-1.2-.09-1.7.93-3.31.73-1.14.93-1.19 1.8-1.42 1.97-.52 4.23-1.37 6.18-5 2.22-4.14 1.5-7.58.98-10.1-.28-1.38-.51-2.46-.33-3.59.27-1.72 1.48-3.04 3.79-5.41 1.25-1.29 2.67-2.75 4.11-4.58l-6-4.75c-1.18 1.51-2.4 2.76-3.58 3.97-2.56 2.63-5.2 5.35-5.87 9.56-.4 2.51.04 4.64.4 6.35.46 2.24.63 3.29-.23 4.9-.52.98-.54.98-1.36 1.2-1.93.51-4.18 1.33-6.34 4.74-2.15 3.39-2.23 5.63-2.12 7.81\"/><path d=\"m519.6 331.2c3.68-3.24 4.82-4.41 6.5-9.81 1.09-3.51.84-5.83.64-7.69-.16-1.48-.27-2.55.23-4.46.26-.98.35-1.02 1.42-1.6 1.64-.88 4.38-2.35 5.59-7.11 1.11-4.37-.15-7.12-1.07-9.13-.72-1.56-1.15-2.51-.77-4.56l-7.56-1.38c-.8 4.43.44 7.15 1.35 9.13.72 1.57 1.05 2.29.61 4-.38 1.49-.65 1.63-1.78 2.24-1.53.82-4.1 2.2-5.22 6.39-.88 3.29-.64 5.49-.45 7.26.17 1.56.28 2.6-.34 4.58-1.11 3.57-1.23 3.68-4.24 6.32l-1.79 1.59 5.14 5.71 1.72-1.53\"/><path d=\"m462.7 305.6c.87 3.85 3.61 5.54 5.61 6.78 1.82 1.13 2.44 1.59 2.69 2.8.4 1.88.22 2.42-.05 3.22-.54 1.6-.95 3.28-.13 6.18 1.44 5.1 2.98 6.76 8.1 11.87l5.43-5.43c-4.85-4.85-5.25-5.41-6.15-8.55-.24-.84-.22-.9.02-1.63.56-1.68 1.05-3.63.28-7.26-.96-4.52-4.1-6.45-6.17-7.73-1.57-.97-2-1.32-2.15-1.93-.27-1.22.02-2.15.67-3.98.78-2.22 1.76-4.98 1.3-8.93l-7.63.9c.26 2.17-.26 3.63-.91 5.47-.75 2.13-1.69 4.8-.92 8.23\"/><path d=\"m457.5 303.6c0-1.37-.21-2.96-.85-4.86-1.78-5.23-3.63-7.25-5.77-9.58l-2.15-2.44-5.91 4.9 2.41 2.73c1.93 2.1 2.9 3.16 4.16 6.86.66 1.95.46 2.97.17 4.51-.38 1.98-.91 4.69.79 8.52 1.88 4.22 4.69 5.26 6.56 5.95 1.24.46 1.46.54 1.9 1.47.74 1.6.65 2.06.47 2.89-.23 1.1-.62 2.94.45 5.35 1.37 3.12 5.24 10.48 11.51 11.4l1.12-7.6c-1.54-.23-4-3.25-5.6-6.89l-.06-.18.1-.51c.16-.76.3-1.57.3-2.49 0-1.39-.31-3.04-1.31-5.21-1.77-3.81-4.44-4.8-6.21-5.45-1.32-.49-1.63-.6-2.19-1.86-.38-.86-.52-1.47-.52-2.09 0-.55.11-1.1.25-1.85.19-.99.42-2.16.42-3.58\"/><path d=\"m507.7 348.4c-7.53 6.09-24.39 6.56-33.3-1.56l-1.88-1.71-2.31 1.07c-3.43 1.59-8 1.72-11.67 1.82-4.67.13-8.36.24-10.25 3.19-1.37 2.14-1.24 5.1.37 7.99.26.48.57.96.91 1.44h16.75c-6.23 0-9.5-2.94-10.71-4.8.98-.07 2.15-.12 3.15-.14 3.68-.11 8.11-.31 12.31-1.69 4.58 3.49 10.17 5.49 15.87 6.25 4.13-4.86 11.1-6.64 15.18-6.64v5.75c3.18-.83 6.11-2.06 8.56-3.65 4.08 1.76 9.8 5.23 13.78 7.64 3.46 2.1 5.17 3.13 6.31 3.56 3.48 1.34 18 2.53 26.99 2.53v-7.68c-10.16 0-22.32-1.34-24.2-2.02-.61-.25-3.09-1.75-5.07-2.96-5.17-3.14-12.25-7.44-17.1-9.1l-1.99-.66-1.63 1.32\"/><path d=\"m466.3 360.6h-28.65c-12.9 0-14.28 7.9-14.28 10.67 0 .77.09 1.75.36 2.8h11.64c-3.42 0-4.51-1.34-4.51-2.77s1.31-3 6.79-3h45.99c.25-3.12 1.36-5.66 2.96-7.68h-20.3\"/><path d=\"m491.4 368.3h1.1l22.96-5.36-13.1-2.32h-.24v.66c-.1 0-9.61.43-10.73 7\"/><path d=\"m419.3 374.1c-7.4 0-12.38 5.81-12.38 11.24 0 5.18 4.6 11.43 12.76 11.43h2.39c.55-2.95 2.9-7.15 11.65-7.63v-.05h-14c-2.88 0-5-2.82-5.08-3.76 0-1 1.4-3.55 4.7-3.55h49.89v-7.68h-49.89\"/><path d=\"m422 396.7c-.12.63-.15 1.19-.15 1.66 0 6.3 5.55 11.43 15 11.43h.18c1.44-4.26 6.69-7.26 13.67-7.64v-.05h-13.85c-4.76 0-7.36-2.48-7.36-3.75 0-1.09 2.94-1.66 5.84-1.66h33.77v-7.68h-33.77c-.6 0-1.16.02-1.71.05-8.75.48-11.1 4.68-11.65 7.63\"/><path d=\"m437.1 409.8c-.26.77-.41 1.58-.41 2.42 0 4.82 4.32 10 13.96 10.85 6.98.58 37.1 1.53 42.62 1.53 4.5 0 23.36-.61 33.52-3.57 3-.88 5.55-2.06 8-3.2 5.28-2.46 10.74-5 22.6-5v-7.68c-13.57 0-20.1 3.04-25.84 5.71-2.29 1.06-4.45 2.07-6.91 2.79-8.53 2.49-25.98 3.26-31.37 3.26-5.1 0-35.2-.94-41.99-1.5-4.88-.41-6.91-2.28-6.91-3.19.17-.47 2.52-2.42 7.92-2.42h30.92l-7.4-7.68h-23.52c-.51 0-1.02.02-1.52.05-6.99.38-12.23 3.37-13.67 7.63\"/><path d=\"m486.9 360.2c-.11.13-.22.25-.32.38-1.6 2.02-2.71 4.56-2.96 7.68-.03.43-.06.86-.06 1.31 0 7.14 3.76 19.6 28.96 22.79l.96-7.62c-8.31-1.05-22.2-4.42-22.2-15.17 0-.46.04-.9.11-1.31 1.13-6.59 10.63-7 10.73-7v-7.68c-4.07 0-11.1 1.78-15.18 6.63\"/></svg>",
  exclaim: "<svg viewBox=\"0 0 5790 5790\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path d=\"m253 2897 2640 2640 2641-2640c-880-880-1760-1762-2640-2640L253 2897\" fill=\"#fff\"/><path d=\"m60 2897 2833 2833 2834-2834L2894 63 60 2897zm5218 0L2893 5280 510 2896 2894 512l2384 2384\" fill=\"red\"/><path d=\"M2892 1428h-20a475 475 0 0 0-301 121 229 229 0 0 0-64 113c-3 11-3 14-3 35s0 25 3 37c2 14 195 1314 197 1336a213 213 0 0 0 239 182 213 213 0 0 0 180-182c3-27 195-1324 198-1337 2-12 2-16 2-35 0-23 0-31-5-47a234 234 0 0 0-106-138 496 496 0 0 0-291-85h-30zm20 2011h-12a302 302 0 0 0-243 141 338 338 0 0 0-55 232 343 343 0 0 0 114 218 310 310 0 0 0 199 74 316 316 0 0 0 258-141 341 341 0 0 0 54-234 390 390 0 0 0-32-110 317 317 0 0 0-281-180\"/></svg>"
,
  oxidiz: "<svg viewBox=\"0 0 579 579\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path d=\"M 25.301165,289.67172 289.32987,553.70044 553.40261,289.6277 C 465.35022,201.6757 377.47182,113.54942 289.3739,25.643024 L 25.301165,289.67172 z\" style=\"fill:#ffffff;stroke:none\" /><path d=\"M 147.65941,148.01233 6,289.67173 147.66886,431.34059 289.32827,573 431.01602,431.31224 572.70378,289.62449 431.06327,147.98398 C 353.16571,70.086424 289.40386,6.34347 289.37551,6.34347 c -0.0284,0 -63.79965,63.752403 -141.7161,141.66886 z M 408.62189,170.42535 527.82103,289.62449 408.5652,408.88032 289.31882,528.1267 170.12913,408.87087 50.939444,289.61504 170.13858,170.41591 C 235.69574,104.85874 289.34716,51.22622 289.37551,51.22622 c 0.0283,0 53.68922,53.64197 119.24638,119.19913 z\" style=\"fill:#ff0000;stroke:none\" /><path d=\"m 358.6875,105.6875 c -11.0423,11.95104 -0.0346,61.12295 -22.84375,107.21875 -11.82513,-12.61346 -16.56692,-36.26863 -29.96875,-48.09375 7.07046,18.13186 -12.62633,16.55766 -5.53125,79.625 -10.70725,-2.67681 -11.03725,-7.08846 -34.6875,-35.46875 4.40353,27.52204 1.60663,44.94217 7.125,75.6875 0,0 -5.70036,-1.20109 -33.125,-21.3125 8.90084,29.98175 -6.64874,93.11169 28.78125,137.75 L 268.3125,401 c 2.72662,40.394 31.19994,73.76178 69.125,83.84375 l -68.53125,0 0,29.03125 191.125,0 0,-29.03125 -74.53125,0 c 34.31242,-9.12298 60.86623,-37.31555 67.625,-72.53125 l 0,-0.0312 c 9.39301,-15.01304 51.40412,-63.61206 19.09375,-141.8125 0,0 -9.4793,17.37784 -26.8125,22.0625 0,0 22.20763,-37.01824 3.9375,-67 0,0 -5.35488,21.90682 -23.625,22.84375 0,0 8.89287,-46.72414 -15,-76.46875 -8.67176,19.70855 5.19251,27.87556 -23.65625,44.15625 -3.94686,-60.72292 -16.54987,-70.95791 -28.375,-110.375 z M 352.375,238.125 c 11.01517,6.77856 18.93899,18.4373 21.34375,40.3125 1.05774,9.62189 4.65443,15.13583 7.28125,24.90625 -6.29922,-1.34256 -12.83332,-2.0625 -19.53125,-2.0625 -8.18497,0 -16.11998,1.04974 -23.6875,3.03125 -1.67751,-31.86822 15.00282,-24.87128 14.59375,-66.1875 z M 312.1875,261 c 0,0 4.40898,27.77921 15.65625,46.53125 -7.92479,3.0634 -15.31997,7.1944 -22.03125,12.1875 -3.69493,-28.7985 4.67257,-35.31053 6.375,-58.71875 z m 97.75,14.1875 c 0,0 4.12977,27.81515 9.75,46.46875 -8.90612,-7.11682 -19.14913,-12.63435 -30.28125,-16.125 4.69142,-9.60066 11.90829,-22.24339 20.53125,-30.34375 z m -141.125,30.75 c 0,0 8.37007,8.44267 30.25,19.28125 -7.67749,6.90282 -14.19535,15.07005 -19.25,24.15625 -3.41197,-11.17507 -8.20021,-28.03871 -11,-43.4375 z m 185.28125,10.25 c 0.73429,10.28004 0.74714,35.28952 -3.9375,48.875 l 0.0312,0.46875 c -4.13898,-12.61932 -10.89159,-24.04796 -19.625,-33.65625 5.63339,-4.50221 15.21199,-11.68192 23.53125,-15.6875 z m -93.4375,10.90625 c 36.83069,10e-6 66.71875,29.91931 66.71875,66.75 0,36.83069 -29.88806,66.71875 -66.71875,66.71875 -36.83068,0 -66.71875,-29.88806 -66.71875,-66.71875 0,-36.83068 29.88806,-66.75 66.71875,-66.75 z\" transform=\"scale(0.8,0.8)\" style=\"fill:#000000;stroke:none\" /></svg>",
  explod: "<svg viewBox=\"0 0 579 579\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path d=\"M 25.301165,289.67172 289.32987,553.70044 553.40261,289.6277 C 465.35022,201.6757 377.47182,113.54942 289.3739,25.643024 L 25.301165,289.67172 z\" style=\"fill:#ffffff;stroke:none\" /><path d=\"M 147.65941,148.01233 6,289.67173 147.66886,431.34059 289.32827,573 431.01602,431.31224 572.70378,289.62449 431.06327,147.98398 C 353.16571,70.086424 289.40386,6.34347 289.37551,6.34347 c -0.0284,0 -63.79965,63.752403 -141.7161,141.66886 z M 408.62189,170.42535 527.82103,289.62449 408.5652,408.88032 289.31882,528.1267 170.12913,408.87087 50.939444,289.61504 170.13858,170.41591 C 235.69574,104.85874 289.34716,51.22622 289.37551,51.22622 c 0.0283,0 53.68922,53.64197 119.24638,119.19913 z\" style=\"fill:#ff0000;stroke:none\" /><path d=\"m 393.5,171.5625 c -0.0875,0.0111 -0.14788,0.10408 -0.21875,0.28125 -0.0591,0.17718 -11.33782,32.32626 -25.0625,71.46875 -13.72467,39.14249 -24.984,71.22219 -25.03125,71.28125 -0.14174,0.14173 -1.1368,-0.21728 -1.125,-0.40625 0.0118,-0.12993 29.32971,-91.35309 29.625,-92.15625 0.0354,-0.0945 -0.8415,-0.68699 -2.625,-1.75 -2.65754,-1.58271 -2.96875,-1.75148 -2.96875,-1.5625 0,0.16536 -24.4215,95.359 -24.46875,95.40625 -0.0236,0.0354 -0.68921,-0.11934 -1.46875,-0.34375 -1.86619,-0.53151 -5.0386,-1.17766 -7.09375,-1.4375 -2.3032,-0.28348 -7.54622,-0.29529 -9.625,0 -9.70885,1.35829 -17.57516,5.37438 -24.4375,12.4375 -4.81899,4.96073 -8.65598,11.39408 -10.6875,17.9375 -0.24804,0.77955 -0.484,1.45275 -0.53125,1.5 -0.0473,0.0472 -3.77699,-2.68029 -8.3125,-6.09375 -4.53553,-3.41345 -8.28888,-6.19169 -8.3125,-6.15625 -0.0236,0.0236 0.43306,0.95986 1,2.09375 l 1.03125,2.0625 7.125,4.78125 c 6.88596,4.6182 7.0903,4.78665 7.03125,5.09375 -0.0591,0.29528 0.17196,0.58091 2.15625,2.71875 1.21656,1.32286 2.55536,2.75047 2.96875,3.1875 l 0.78125,0.78125 2.09375,-0.125 2.09375,-0.125 3.9375,2.625 c 2.16146,1.42916 3.79454,2.47786 3.59375,2.3125 -0.18899,-0.16535 -1.75612,-1.36883 -3.46875,-2.65625 -1.70082,-1.27561 -3.02017,-2.33194 -2.9375,-2.34375 0.0827,-0.0118 2.8144,-0.16659 6.0625,-0.34375 l 5.90625,-0.3125 8.5,4.28125 c 4.70089,2.33863 8.58956,4.25 8.625,4.25 0.0354,0 2.17096,-2.5457 4.78125,-5.6875 2.61029,-3.12997 4.82358,-5.78051 4.90625,-5.875 0.12993,-0.15355 -0.21233,-1.04715 -2.03125,-5.5 -1.19294,-2.91737 -2.14863,-5.32013 -2.125,-5.34375 0.0236,-0.0118 2.99894,0.29773 6.625,0.6875 3.62605,0.38977 6.60901,0.69169 6.65625,0.65625 0.0354,-0.0472 0.51156,-1.85035 1.03125,-4 l 0.96875,-3.9375 2.9375,-0.0312 c 1.61815,-0.0118 3.39,0.0153 3.96875,0.0625 l 1.0625,0.0937 -10.0625,11 c -5.55129,6.03555 -10.18257,11.11589 -10.3125,11.28125 -0.44882,0.5315 3.55174,-3.47669 12.90625,-12.9375 l 9.21875,-9.34375 3.4375,-0.0625 3.40625,-0.0625 -0.59375,-0.875 c -0.34253,-0.48426 -0.98868,-1.33169 -1.4375,-1.875 -0.44882,-0.54331 -0.79306,-1.01525 -0.78125,-1.0625 0.0236,-0.0473 1.30829,-1.38604 2.84375,-2.96875 l 2.78125,-2.84375 0.3125,0.65625 c 0.16535,0.37796 0.28125,0.72219 0.28125,0.78125 0,0.18897 0.15469,0.13021 4.84375,-2.03125 2.42131,-1.11026 4.45275,-1.9653 4.5,-1.90625 0.0473,0.0473 0.49213,1.56025 1,3.34375 0.49608,1.7835 0.95275,3.2965 1,3.34375 0.0827,0.0945 14.36785,-11.44144 14.78125,-11.9375 0.0945,-0.12992 1.87052,-3.36065 3.9375,-7.1875 2.06696,-3.83865 3.89715,-7.18529 4.0625,-7.46875 0.16536,-0.28348 0.23892,-0.52362 0.15625,-0.5 -0.0709,0.0236 -3.0115,2.45761 -6.53125,5.375 l -6.40625,5.28125 -4.59375,0.125 c -2.53941,0.0591 -4.79921,0.0861 -5,0.0625 -0.34252,-0.0354 2.19631,-2.61905 42.96875,-43.78125 23.82329,-24.04771 43.34375,-43.76526 43.34375,-43.8125 0,-0.0472 -1.1299,-1.2042 -2.5,-2.5625 -2.33862,-2.33862 -2.49852,-2.4508 -2.6875,-2.25 -0.1063,0.1063 -19.9245,21.68109 -44.03125,47.9375 l -43.8125,47.75 -3.46875,2.4375 c -1.90161,1.33466 -3.52287,2.49164 -3.59375,2.5625 -0.0827,0.0827 0.01,0.38581 0.28125,1 0.33071,0.77954 0.36049,0.91659 0.21875,1.09375 -0.12992,0.16536 -4.68846,5.19191 -5.5625,6.125 -0.2126,0.22442 -0.22242,0.2109 -1.25,-0.78125 -1.9961,-1.97248 -3.8843,-3.4916 -6.1875,-5.0625 l -1.125,-0.78125 L 374.5,282.125 c 17.12631,-29.42181 21.68061,-37.3312 21.5625,-37.4375 -0.0709,-0.0827 -1.19314,-0.78296 -2.46875,-1.5625 l -2.34375,-1.4375 -0.40625,0.71875 c -0.2126,0.40157 -9.01505,17.78995 -19.5625,38.625 -10.87816,21.5201 -19.21801,37.875 -19.3125,37.875 -0.11811,0 -0.10285,-0.14074 0.0625,-0.625 0.12992,-0.33071 11.65229,-32.46456 25.625,-71.40625 13.98452,-38.94169 25.39863,-70.83537 25.375,-70.90625 -0.0472,-0.1063 -8.53984,-4.07552 -9.4375,-4.40625 -0.0354,-0.0118 -0.0646,-0.004 -0.0937,0 z m -43.09375,54.53125 -1.21875,3.03125 -1.1875,3.0625 -2.3125,-0.90625 c -1.28743,-0.50789 -2.37081,-0.89099 -2.40625,-0.84375 -0.0354,0.0472 -0.58094,2.60476 -1.21875,5.6875 -0.62599,3.08274 -1.15207,5.7062 -1.1875,5.8125 -0.0354,0.14174 0.4852,0.42665 2.375,1.3125 1.3583,0.6378 2.50344,1.20275 2.5625,1.25 0.0472,0.0472 0.62744,2.13282 1.3125,4.625 0.67324,2.48036 1.25762,4.53889 1.28125,4.5625 0.0236,0.0236 0.98694,-1.34986 2.15625,-3.0625 2.22053,-3.24809 2.21467,-3.2373 9.21875,-10.84375 l 0.375,-0.40625 -2.03125,-6.5625 -2.03125,-6.5625 -0.875,-0.0625 c -0.48426,-0.0472 -1.75711,-0.0819 -2.84375,-0.0937 l -1.96875,0 z M 511.46875,255.25 c -0.0472,0 -0.12082,0.13951 -0.15625,0.28125 -0.36615,1.21655 -4.10901,12.7965 -4.15625,12.84375 -0.0236,0.0354 -2.55407,0.17077 -5.625,0.3125 l -5.59375,0.25 -1.59375,1.1875 c -0.87403,0.67324 -1.60138,1.2382 -1.625,1.25 -0.0354,0.0354 -1.52362,9.55832 -1.5,9.59375 0.0472,0.0354 8.71456,5 8.75,5 0.0236,0 1.59839,-1.6754 3.5,-3.71875 1.91342,-2.04334 3.49581,-3.73056 3.53125,-3.71875 0.0354,0 3.16553,2.13209 6.96875,4.71875 l 6.90625,4.6875 0.0312,-1.71875 c 0.0118,-0.9449 0.008,-4.7989 -0.0625,-8.53125 l -0.125,-6.78125 -4.59375,-7.84375 c -2.52761,-4.2993 -4.609,-7.8125 -4.65625,-7.8125 z m -117.53125,4.78125 -0.21875,0.28125 c -0.11811,0.15355 -0.82603,1.17517 -1.59375,2.25 l -1.375,1.9375 -0.875,4.375 c -0.47245,2.40949 -0.875,4.49509 -0.875,4.625 0.0118,0.16536 1.00316,1.09913 3.09375,2.90625 1.70083,1.4646 3.11662,2.65625 3.1875,2.65625 0.0591,0 1.12719,-1.21109 2.34375,-2.6875 l 2.21875,-2.71875 0.5,-2.4375 c 0.27166,-1.33468 0.55413,-2.73523 0.625,-3.125 l 0.125,-0.71875 -1.34375,-3.625 c -0.7323,-1.98429 -1.37081,-3.64025 -1.40625,-3.6875 -0.0473,-0.0472 -0.54624,0.44832 -1.125,1.0625 l -1.03125,1.125 -1.125,-1.125 -1.125,-1.09375 z M 466.15625,266.5 c -0.0591,0 -26.09855,18.33224 -57.90625,40.75 -31.8077,22.42956 -57.83612,40.78888 -57.8125,40.8125 0.0118,0.0236 26.09438,-16.11477 57.9375,-35.875 l 57.875,-35.9375 0,-4.90625 c 0,-2.68116 -0.0465,-4.85556 -0.0937,-4.84375 z M 454.71875,298.375 452.375,301 450,303.59375 448.875,306.625 c -0.62599,1.66539 -1.13681,3.03888 -1.125,3.0625 0.0472,0.0473 20.64026,2.516 20.6875,2.46875 0.0236,-0.0118 -3.06415,-3.13846 -6.84375,-6.90625 l -6.875,-6.875 z m 94.96875,1.8125 c -0.0591,-0.0118 -45.92855,11.84716 -101.9375,26.375 -56.00895,14.52784 -101.83612,26.44512 -101.8125,26.46875 0.0354,0.0354 206.54233,-46.74164 206.625,-46.8125 0.0709,-0.0473 -2.78051,-6.00764 -2.875,-6.03125 z m -120,14 c -0.0591,0.0118 -15.32297,7.20063 -33.9375,16 -18.61453,8.79939 -33.93676,16.05414 -34.03125,16.125 -0.12993,0.0945 -0.0876,0.10211 0.125,0.0312 0.4134,-0.14174 68.4257,-26.38263 68.4375,-26.40625 0.0118,0 -0.077,-1.2923 -0.21875,-2.875 -0.14172,-1.73626 -0.29232,-2.875 -0.375,-2.875 z m 147.5625,7.09375 c -0.15354,0.0118 -50.48012,8.55124 -111.875,18.96875 -61.38307,10.40571 -111.77214,18.9375 -111.9375,18.9375 -0.20079,0.0118 -0.71554,-0.34201 -1.625,-1.0625 l -1.375,-1.09375 -0.0625,4.53125 -0.0625,4.53125 -3.53125,2.40625 c -1.94886,1.31105 -3.60482,2.36319 -3.6875,2.375 -0.0827,0 -1.57625,-0.998 -3.3125,-2.25 -4.60639,-3.33078 -4.67504,-3.3197 -0.28125,0.0937 1.65358,1.28744 3.07775,2.359 3.125,2.40625 0.11811,0.1063 -5.55339,3.93406 -5.71875,3.875 -0.0827,-0.0236 -14.01986,-11.89856 -17.46875,-14.875 l -0.78125,-0.6875 -6.46875,5.59375 c -3.55517,3.08274 -6.51525,5.625 -6.5625,5.625 -0.0591,0 -3.71941,-0.95569 -8.125,-2.125 l -8,-2.125 2.25,0.0625 c 1.24018,0.0354 3.11267,0.0583 4.1875,0.0937 1.85436,0.0473 -3.43099,-0.34841 -9.75,-0.75 -1.16931,-0.0827 -7.50726,-0.5123 -14.0625,-0.9375 l -11.9375,-0.78125 -0.0312,-0.34375 c -0.0709,-0.40157 -0.0231,-0.38559 -1.0625,-0.0312 -0.74411,0.24804 -0.85306,0.23549 -3.15625,0.0937 -1.29924,-0.0709 -2.64566,-0.15208 -3,-0.1875 l -0.65625,-0.0937 -0.5625,-1.03125 -0.5625,-1 -4.03125,-0.21875 c -2.22051,-0.11811 -4.32554,-0.1875 -4.65625,-0.1875 l -0.59375,0 -0.53125,0.84375 -0.5,0.875 L 240.25,362.75 c -0.33073,-0.0118 -12.69288,-0.80091 -27.46875,-1.78125 -14.77588,-0.96853 -27.06446,-1.76181 -27.3125,-1.75 l -0.4375,0.0312 1.375,1.46875 c 1.19294,1.29924 1.4151,1.49581 1.78125,1.53125 0.23623,0.0236 11.92518,0.49556 25.96875,1.0625 14.04358,0.56694 25.58956,1.05831 25.625,1.09375 0.0354,0.0354 -0.52951,1.02581 -1.25,2.21875 -0.70868,1.18113 -1.2778,2.22219 -1.21875,2.28125 0.0472,0.0472 1.76154,1.26596 3.78125,2.71875 l 3.65625,2.65625 4.03125,0.65625 c 2.2087,0.37795 4.10481,0.66044 4.1875,0.625 0.0827,-0.0236 0.68995,-0.95225 1.375,-2.0625 l 1.25,-2.03125 2.5625,0 2.5625,0 0,-0.4375 c 0,-0.24804 -0.0888,-1.65277 -0.21875,-3.09375 -0.12993,-1.45279 -0.22294,-2.65207 -0.1875,-2.6875 0.0709,-0.0709 25.50664,0.90551 26.15625,1 0.3071,0.0473 0.375,0.0839 0.375,0.34375 0,0.43703 0.6213,3.18254 1.09375,4.8125 0.40158,1.3701 0.40429,1.37845 0.15625,1.4375 -0.12991,0.0236 -31.42816,3.6104 -69.53125,7.96875 -38.10309,4.37016 -69.26944,7.96875 -69.28125,7.96875 -0.0354,0.0236 -0.28544,3.05833 -0.25,3.09375 0.0236,0.0118 31.31005,-4.21349 69.53125,-9.375 38.2212,-5.16152 69.5812,-9.375 69.6875,-9.375 0.12993,0 0.29159,0.25392 0.46875,0.75 0.15355,0.41339 0.50196,1.25663 0.75,1.90625 0.24804,0.6378 0.42988,1.1757 0.40625,1.1875 -0.0236,0.0118 -23.41678,5.19279 -52,11.5 -28.58322,6.30721 -52.05759,11.5347 -52.1875,11.59375 -0.2008,0.0827 -0.32209,0.38753 -0.59375,1.78125 -0.18897,0.92127 -0.28544,1.71456 -0.25,1.75 0.0591,0.0473 104.77755,-25.74853 105.25,-25.9375 0.0709,-0.0236 0.29921,0.30535 0.5,0.71875 0.25985,0.51969 0.31325,0.77706 0.21875,0.8125 -0.0827,0.0236 -7.97176,2.15571 -17.5625,4.71875 l -17.46875,4.625 -0.21875,1.78125 c -0.12992,0.98032 -0.23056,1.80069 -0.21875,1.8125 0.0118,0.0118 8.16049,-2.65397 18.09375,-5.9375 18.11845,-5.9765 18.23819,-6.01551 18.25,-5.53125 0,0.0709 -12.72584,6.99664 -28.28125,15.40625 l -28.3125,15.28125 0.0937,1.125 c 0.0472,0.61419 0.0778,1.31446 0.125,1.5625 l 0.0937,0.4375 L 263.5,397.9375 c 15.46092,-9.09466 28.2062,-16.609 28.3125,-16.65625 0.15355,-0.0945 0.37671,0.19313 1.15625,1.46875 0.88585,1.46459 2.08413,3.17149 3.3125,4.71875 0.47245,0.61419 0.50149,0.70202 0.3125,0.84375 -0.1063,0.0709 -14.99892,11.96109 -33.09375,26.40625 L 230.625,441 l 2.3125,2.28125 c 1.28743,1.252 2.43676,2.31595 2.53125,2.375 0.14174,0.0827 4.53785,-3.92665 19.65625,-17.78125 10.72461,-9.83876 19.50763,-17.85555 19.53125,-17.84375 0.0236,0.0236 -0.14296,0.37966 -0.34375,0.78125 -0.20079,0.38978 -0.34375,0.75345 -0.34375,0.8125 0,0.0827 3.24409,3.7517 4,4.53125 0.20079,0.20079 0.30656,0.17201 2.5625,-0.84375 l 2.34375,-1.0625 1.1875,1.1875 1.1875,1.15625 2.34375,-1.40625 2.375,-1.4375 0.90625,-3.03125 c 0.50789,-1.6772 0.89444,-3.12426 0.90625,-3.21875 0,-0.1063 -0.89244,-0.7399 -2.15625,-1.53125 l -2.125,-1.34375 -3.4375,-0.0625 -3.40625,-0.0625 8.40625,-7.71875 c 4.6182,-4.22843 8.41388,-7.6875 8.4375,-7.6875 0.0118,0 0.95988,0.90918 2.09375,2.03125 1.13388,1.12206 2.60037,2.48031 3.25,3 7.8781,6.30721 16.83076,9.36541 26.46875,9.09375 7.571,-0.2126 14.30524,-2.35006 20.71875,-6.53125 2.64573,-1.72444 4.30925,-3.07525 6.71875,-5.4375 l 1.5,-1.4375 22.46875,18.09375 c 12.37819,9.9687 22.50764,18.10556 22.53125,18.09375 0.0118,-0.0236 -0.57602,-1.42419 -1.34375,-3.125 l -1.375,-3.09375 -20.875,-15.3125 -20.875,-15.28125 0.40625,-0.5 c 0.22442,-0.25984 0.82824,-1.01844 1.3125,-1.65625 0.49608,-0.62599 0.95275,-1.13681 1,-1.125 0.0591,0.0236 12.65719,9.85533 28,21.84375 15.34281,11.98841 28.0839,21.93601 28.34375,22.125 l 0.46875,0.34375 1.34375,-1.34375 c 0.74411,-0.74411 1.35556,-1.39025 1.34375,-1.4375 -0.0236,-0.0354 -13.16726,-9.57704 -29.21875,-21.1875 -16.03969,-11.61045 -29.2687,-21.17495 -29.375,-21.28125 -0.18897,-0.17717 -0.1538,-0.26893 0.53125,-1.34375 0.46064,-0.72049 0.78051,-1.12919 0.875,-1.09375 0.0827,0.0354 12.0076,7.30545 26.5,16.1875 14.48059,8.87025 26.37082,16.08613 26.40625,16.0625 0.0236,-0.0354 -0.60307,-1.38186 -1.40625,-3 l -1.46875,-2.9375 -24.8125,-13.625 -24.8125,-13.625 0.84375,-1.65625 c 0.47245,-0.90946 1.05684,-2.06643 1.28125,-2.5625 l 0.40625,-0.90625 15.375,3.96875 c 8.45686,2.18509 15.39025,4.01525 15.4375,4.0625 0.0945,0.0945 -1.08464,1.75 -1.25,1.75 -0.0591,0 -2.14883,-0.39493 -4.59375,-0.84375 -2.45674,-0.46064 -4.53051,-0.8125 -4.625,-0.8125 -0.12993,0 -0.64959,0.82772 -1.5,2.375 l -1.3125,2.40625 3.09375,2.28125 c 1.70081,1.2638 3.84816,2.8462 4.78125,3.53125 l 1.6875,1.25 12.5625,2.15625 c 6.89776,1.18113 12.57012,2.11736 12.59375,2.09375 0.0354,-0.0354 0.25689,-3.23372 0.375,-5.3125 l 0.0312,-0.71875 -2.0625,-2.375 -2.0625,-2.34375 -2.5625,-1.09375 c -1.41735,-0.60237 -2.54306,-1.1132 -2.53125,-1.125 0.0118,-0.0118 8.04041,2.03489 17.84375,4.5625 9.80334,2.5276 17.90551,4.59375 18,4.59375 0.0827,0 0.125,-0.0347 0.125,-0.0937 0,-0.0473 0.35604,-2.4618 0.78125,-5.34375 0.4252,-2.88195 0.76181,-5.22639 0.75,-5.25 -0.0236,-0.0118 -18.0734,-2.57351 -40.125,-5.65625 -22.03979,-3.08274 -40.10139,-5.63263 -40.125,-5.65625 -0.0236,-0.0236 0.21235,-0.84397 0.53125,-1.8125 0.33071,-0.96851 0.59375,-1.8312 0.59375,-1.9375 0,-0.12992 -0.86142,-0.47809 -3.09375,-1.28125 L 362.375,368.75 361.75,367.65625 c -0.34252,-0.57875 -0.59794,-1.08958 -0.5625,-1.125 0.0236,-0.0354 17.3655,0.77729 38.53125,1.78125 l 38.46875,1.8125 0.3125,0.3125 0.3125,0.34375 6.96875,0.46875 6.9375,0.46875 0.40625,-0.4375 0.40625,-0.4375 49.1875,2.34375 c 27.05957,1.27561 49.20694,2.29306 49.21875,2.28125 0.0236,-0.0236 -0.90919,-0.73154 -2.03125,-1.59375 l -2.03125,-1.59375 -46.34375,-1.4375 c -25.48868,-0.81498 -46.40551,-1.48819 -46.5,-1.5 -0.0945,-0.0236 1.3004,-1.70443 3.34375,-4.03125 1.93704,-2.19689 3.49238,-4.01944 3.46875,-4.03125 -0.0118,-0.0236 -5.58352,-2.49994 -12.375,-5.5 -6.79146,-3.00006 -12.359,-5.49583 -12.40625,-5.53125 -0.0472,-0.0236 -1.58731,1.38875 -3.40625,3.125 l -3.3125,3.15625 -4.6875,1.5625 c -2.56305,0.86223 -4.69513,1.58956 -4.71875,1.625 -0.0354,0.0236 0.42888,1.935 1.03125,4.25 0.60237,2.31501 1.03544,4.26526 1,4.3125 -0.0472,0.0354 -13.96472,-0.39419 -30.9375,-0.9375 -16.96095,-0.53151 -30.89025,-0.94931 -30.9375,-0.9375 -0.0472,0 -0.31791,-0.42963 -0.625,-0.9375 -0.53151,-0.87404 -0.65471,-1.00365 -3.84375,-3.53125 l -3.3125,-2.59375 0.625,-0.0937 c 0.34253,-0.0473 50.77393,-6.89181 112.0625,-15.21875 l 111.4375,-15.125 0.0625,-3.8125 0,-3.8125 -0.25,0 z m -314.375,18.375 c -0.004,0.0253 0.0135,0.0689 0.0312,0.125 0.0472,0.12993 0.25614,0.70669 0.46875,1.25 L 263.78125,342 282.25,350.90625 c 10.14586,4.88986 18.47639,8.85556 18.5,8.84375 0.0118,-0.0236 -8.22569,-4.43075 -18.3125,-9.78125 -10.07499,-5.3505 -18.61441,-9.87351 -18.96875,-10.0625 -0.43406,-0.24803 -0.58323,-0.32585 -0.59375,-0.25 z m -16.21875,10.8125 c -0.0354,0 -0.82454,0.67321 -1.78125,1.5 -0.95671,0.82679 -1.70349,1.52706 -1.65625,1.5625 0.11811,0.0945 55.05412,8.66462 55.125,8.59375 0.0472,-0.0354 -51.48671,-11.66806 -51.6875,-11.65625 z m 52.0625,11.6875 c -0.12991,-0.0118 -0.2035,0.0271 -0.15625,0.0625 0.0354,0.0354 0.13608,0.0354 0.21875,0 0.0945,-0.0354 0.0674,-0.0625 -0.0625,-0.0625 z m -45.6875,2.6875 0.8125,0.0625 c 0.43703,0.0472 0.96726,0.0819 1.15625,0.0937 0.29527,0 0.25861,0.0568 -0.34375,0.28125 -1.22837,0.47245 -1.17003,0.47245 -1.40625,0 l -0.21875,-0.4375 z m 181.625,1.5625 c 0.0709,0 0.63581,0.52606 1.25,1.1875 L 437,368.8125 l -2,-0.0937 c -1.11026,-0.0472 -3.28467,-0.10901 -4.84375,-0.15625 -1.55909,-0.0354 -2.75074,-0.12081 -2.65625,-0.15625 0.30709,-0.1063 7.03814,-1.98819 7.15625,-2 z m -136.3125,0.25 c -0.0281,0.0118 -0.0236,0.0448 0,0.0625 0.0354,0.0354 0.13608,0.0354 0.21875,0 0.0945,-0.0354 0.0362,-0.0625 -0.0937,-0.0625 -0.065,-0.006 -0.0969,-0.0118 -0.125,0 z m -90.03125,3.5625 c -0.0472,-0.0118 -1.70321,1.19929 -3.6875,2.6875 L 201.03125,375.5625 201,377 c -0.0354,1.40554 -0.0411,1.45275 0.21875,1.5 0.43701,0.0945 19.70964,1.84794 19.875,1.8125 0.11811,-0.0354 -12.54503,-10.0347 -12.78125,-10.09375 z M 232.28125,393.25 c 0,0.1063 7.22564,7.0625 7.34375,7.0625 0.0709,0 1.27434,-0.47613 2.65625,-1.03125 l 2.5,-1 0,-2.1875 0,-2.1875 -0.3125,0 c -0.4134,0 -10.53566,-0.55412 -11.46875,-0.625 -0.4134,-0.0354 -0.71875,-0.0549 -0.71875,-0.0312 z M 205.75,411.625 c -0.0354,0 -0.10139,0.0854 -0.125,0.15625 -0.0354,0.0827 -0.5962,1.97461 -1.28125,4.21875 l -1.25,4.09375 0.375,0.53125 c 2.04335,2.84651 7.11664,9.75763 7.1875,9.78125 0.0472,0.0118 0.28321,-0.55314 0.53125,-1.25 0.24804,-0.70867 0.76647,-2.16336 1.15625,-3.25 l 0.6875,-1.96875 0.4375,-0.0625 c 0.24804,-0.0354 1.25786,-0.10901 2.25,-0.15625 l 1.78125,-0.0625 1.40625,-1.53125 1.40625,-1.5 0.75,-2.28125 c 0.40159,-1.24018 0.67987,-2.25762 0.65625,-2.28125 -0.0709,-0.0709 -6.65133,-2.53125 -6.78125,-2.53125 -0.0709,0 -0.55043,0.5455 -1.09375,1.21875 -0.54331,0.68505 -1.07357,1.21113 -1.15625,1.1875 -0.0709,-0.0236 -1.64563,-0.98694 -3.5,-2.15625 -1.85436,-1.18112 -3.40208,-2.15625 -3.4375,-2.15625 z\" transform=\"scale(0.8,0.8)\" style=\"fill:#000000;stroke:none\" /></svg>",
  gas: "<svg viewBox=\"0 0 579 579\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path d=\"M 25.301165,289.67172 289.32987,553.70044 553.40261,289.6277 C 465.35022,201.6757 377.47182,113.54942 289.3739,25.643024 L 25.301165,289.67172 z\" style=\"fill:#ffffff;stroke:none\" /><path d=\"M 147.65941,148.01233 6,289.67173 147.66886,431.34059 289.32827,573 431.01602,431.31224 572.70378,289.62449 431.06327,147.98398 C 353.16571,70.086424 289.40386,6.34347 289.37551,6.34347 c -0.0284,0 -63.79965,63.752403 -141.7161,141.66886 z M 408.62189,170.42535 527.82103,289.62449 408.57465,408.87087 289.31882,528.1267 170.12913,408.87087 50.948893,289.60559 170.13858,170.41591 C 235.69574,104.85874 289.34716,51.22622 289.37551,51.22622 c 0.0283,0 53.68922,53.64197 119.24638,119.19913 z\" style=\"fill:#ff0000;stroke:none\" /><path d=\"m 437.625,288 c -0.96852,-0.003 -1.94831,0.044 -2.5625,0.15625 -1.19294,0.22442 -231.26696,61.9936 -232.09375,62.3125 -6.51981,2.56304 -10.8959,9.67009 -12.21875,19.875 -0.27166,2.06698 -0.39936,5.8405 -0.28125,8.25 0.18898,3.90952 0.69954,7.2391 1.65625,11.125 3.89771,15.82707 13.74562,28.26275 24.28125,30.625 1.22837,0.27166 4.11537,0.34941 5.34375,0.125 1.03939,-0.17716 229.02875,-61.31076 231.34375,-62.03125 4.4056,-1.3701 7.72314,-4.44552 10.15625,-9.40625 1.3583,-2.75203 2.17814,-5.41479 2.875,-9.3125 0.55513,-3.07092 1.0327,-4.39071 2.34375,-6.375 1.59453,-2.42131 4.35697,-4.48571 7.15625,-5.3125 0.46064,-0.12992 11.84004,-3.17881 25.28125,-6.78125 13.4412,-3.61424 24.7276,-6.70964 25.09375,-6.875 5.43318,-2.49216 7.41122,-10.42801 4.28125,-17.125 -1.72444,-3.67329 -4.8491,-6.38508 -8.15625,-7.09375 -1.12207,-0.23623 -2.83488,-0.20916 -3.96875,0.0625 -0.5197,0.12992 -11.71309,3.12469 -24.90625,6.65625 -13.18136,3.54337 -24.27066,6.51108 -24.625,6.59375 -0.4252,0.1063 -1.36045,0.15625 -2.71875,0.15625 -2.26776,-0.0118 -3.138,-0.16214 -4.96875,-0.90625 -2.29139,-0.9449 -3.73567,-2.09591 -6.0625,-4.8125 -3.48431,-4.06308 -6.62887,-6.62768 -10.125,-8.28125 -1.50002,-0.69686 -3.1139,-1.22071 -4.53125,-1.46875 -0.64962,-0.11221 -1.62523,-0.1533 -2.59375,-0.15625 z\" transform=\"scale(0.8,0.8)\" style=\"fill:#000000;stroke:none\" /></svg>",
  health: "<svg viewBox=\"0 0 919 919\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><path fill=\"#f00\" d=\"m459.5 909.3l449.8-449.8-449.8-449.8-449.8 449.8z\"/><path fill=\"#fff\" d=\"m459.5 838-378.5-378.5 378.5-378.6 378.5 378.6z\"/><path d=\"m461.6 170.1c-53 0-96 46.3-96 103.4 0 37.1 13.88 89.2 40.94 121.1l-3.31 33.86-72.6 26.3c1.16 5.67 6.18 9.93 12.18 9.93 1.06 0 2.09-.15 3.07-.4 1.38 5.36 6.23 9.31 12 9.31.61 0 1.21-.05 1.8-.14 1.42 5.3 6.24 9.21 12 9.21 1.69 0 3.3-.34 4.77-.95.39 3.98 3.76 7.1 7.85 7.1.8 0 1.58-.12 2.31-.35 1 5.85 6.1 10.31 12.24 10.31 4.78 0 8.93-2.7 11-6.65 2.09 1.59 4.69 2.54 7.51 2.54 1.83 0 3.57-.41 5.13-1.12 1.62 3.44 4.63 6.09 8.29 7.23-.14.45-.25.93-.25 1.43 0 2.53 2.05 4.57 4.57 4.57s4.57-2.04 4.57-4.57c0-.56-.11-1.09-.3-1.59 5.33-1.87 9.16-6.93 9.16-12.9 0-2.73-.81-5.27-2.19-7.4 2.24-.3 3.96-2.19 3.96-4.51 0-1.97-1.25-3.64-3-4.27 1.9-2.19 3.07-5 3.07-8.17 0-.59-.06-1.18-.14-1.75 4.69-1.78 8-6.31 8-11.62 0-3.32-1.32-6.32-3.44-8.55.39.11.79.19 1.21.19 2.52 0 4.56-2.05 4.56-4.57 0-2.53-2.04-4.57-4.56-4.57-1 0-1.92.33-2.68.88-.91-1.7-2.56-2.93-4.52-3.25 1.54-2.52 2.44-5.46 2.44-8.63 0-2.05-.39-4-1.07-5.82 4.71-1.76 8.1-6.3 8.1-11.62 0-3.11-1.14-5.94-3-8.12 3.45-1.14 5.94-4.39 5.94-8.23 0-3.15-1.69-5.9-4.2-7.42 1.18-1.48 1.88-3.34 1.88-5.38 0-.52-.05-1.03-.14-1.52 1.8-.09 3.46-.7 4.82-1.72-.11.54-.16 1.08-.16 1.64 0 3.08 1.6 5.78 4 7.32-.48 1.32-.75 2.74-.75 4.22 0 5.07 3 9.41 7.36 11.35-.4 1.42-.63 2.92-.63 4.46 0 5.26 2.48 9.94 6.33 12.94-3.37 1.47-5.73 4.83-5.73 8.74s2.35 7.26 5.71 8.74c-.67 1.16-1.06 2.51-1.06 3.95 0 3.16 1.85 5.87 4.53 7.13-.77 1.91-1.2 3.99-1.2 6.17 0 2.62.63 5.1 1.73 7.3-.53.6-1 1.22-1.45 1.89-.83-.84-1.98-1.36-3.25-1.36-2.52 0-4.57 2.04-4.57 4.57 0 2.52 2.05 4.56 4.57 4.56.22 0 .42-.03.63-.06-.03.42-.06.84-.06 1.27 0 3.17.91 6.11 2.46 8.62-1.33 2.52-2.09 5.39-2.09 8.44 0 4.68 1.78 8.92 4.67 12.14-.8 1.3-1.27 2.82-1.27 4.46 0 4.67 3.78 8.46 8.46 8.46 4.16 0 7.61-3 8.32-6.96 2.29-.25 4.44-.92 6.39-1.93 1 2.17 3.2 3.69 5.75 3.69 3.51 0 6.35-2.84 6.35-6.35 0-2.65-1.64-4.92-3.95-5.87.64-1.38 1.1-2.87 1.38-4.41 1.37.37 2.8.58 4.29.58.18 0 .37-.02.56-.02 1.11 2.86 3.89 4.88 7.15 4.88 2.5 0 4.72-1.2 6.12-3.06.79 2.88 3.42 5 6.56 5 2.37 0 4.46-1.22 5.68-3.07 1.32.81 2.86 1.29 4.53 1.29 4.79 0 8.67-3.89 8.67-8.68 0-1.6-.44-3.09-1.2-4.38.66.22 1.37.33 2.09.33 3.76 0 6.81-3.04 6.81-6.8 0-.32-.03-.63-.08-.94 1.45 2.79 4.35 4.69 7.71 4.69 4.73 0 8.57-3.78 8.66-8.49 2.26-1.4 3.84-3.81 4.09-6.6.44.15.9.24 1.39.24 2.52 0 4.57-2.04 4.57-4.57 0-.52-.09-1.03-.26-1.5l-6.94-2.23-72.5-23.34-.29-30.95c11-11.84 19.59-27.1 25.81-43.69 11.78-31.4 18.1-64.6 18.1-81.98 0-45-43-103.4-96-103.4zm-148.6 291.9c-1.25 0-2.42.36-3.41.97-17.25 6.61-31.57 12.1-37 14.3-12.17 4.86-21.2 17.87-21.2 30.76v41.54l67.3 68.3c.68.15 1.4.22 2.13.22 3.73 0 6.99-2.03 8.73-5 1.35.51 2.82.8 4.35.8 6.87 0 12.44-5.57 12.44-12.44 0-.49-.04-.98-.09-1.45 1.84 2.28 4.66 3.74 7.83 3.74 5.56 0 10.1-4.51 10.1-10.1 0-1.51-.34-2.93-.93-4.21 2-.71 3.74-2.04 4.94-3.76 1.28 1.31 3.06 2.12 5 2.12 3.89 0 7.1-3.16 7.1-7 0-2.03-.86-3.85-2.23-5.14 2.58-1.25 4.54-3.57 5.31-6.39 1.62 1.78 3.87 2.98 6.39 3.24-1 1.23-1.63 2.8-1.63 4.52 0 3.89 3.16 7 7.1 7s7.1-3.16 7.1-7c0-3.19-2.12-5.88-5-6.75 2.24-1.85 3.67-4.65 3.67-7.78 0-.93-.13-1.81-.37-2.66.31.02.62.04.93.04 1.42 0 2.77-.29 3.99-.82.11 2.71 2.32 4.88 5.06 4.88 2.8 0 5.08-2.28 5.08-5.08 0-2.74-2.17-4.95-4.89-5.06.53-1.22.83-2.57.83-3.99 0-.87-.13-1.7-.34-2.5 2.53 0 4.58-2.04 4.58-4.57 0-2.52-2.05-4.56-4.58-4.56-.13 0-.25.02-.38.03-.26-3.8-2.22-7.13-5.13-9.23.001-.29.04-.58.04-.88 0-6.87-5.57-12.43-12.44-12.43-2.39 0-4.62.68-6.51 1.86.27-.72.42-1.5.42-2.31 0-3.6-2.91-6.52-6.51-6.52-.65 0-1.26.1-1.85.27.09-.58.14-1.18.14-1.78 0-6.87-5.56-12.44-12.43-12.44-2.13 0-4.13.53-5.88 1.47-1.57-2.56-4-4.5-6.97-5.39.37-.82.59-1.74.59-2.7 0-3.6-2.92-6.52-6.52-6.52-.85 0-1.65.17-2.39.46-.05-6.83-5.59-12.35-12.43-12.35-1.11 0-2.17.16-3.19.43-.99-2.33-3.3-3.97-6-3.97-1.59 0-3.04.57-4.17 1.52-.44-3.18-3.15-5.63-6.45-5.63m304.3 1.46c-3.06.24-5.55 2.49-6.14 5.44-.93-.48-1.98-.75-3.1-.75-3.76 0-6.8 3.04-6.8 6.8 0 .37.03.73.09 1.08-2.07-1.54-4.63-2.46-7.41-2.46-6.87 0-12.44 5.56-12.44 12.43v.06c-1.26-.3-2.57-.49-3.93-.49-9.1 0-16.41 7.35-16.41 16.42 0 .85.08 1.68.21 2.5-.97-.43-2.04-.67-3.16-.67-2.59 0-4.88 1.26-6.32 3.18-1.49-.49-3.07-.76-4.72-.76-8.09 0-14.67 6.39-15 14.4-.52-.11-1.05-.16-1.6-.16-4.35 0-7.88 3.53-7.88 7.88 0 1.33.33 2.57.9 3.67-1.25-.71-2.7-1.12-4.24-1.12-4.79 0-8.68 3.89-8.68 8.68 0 2.5 1.07 4.75 2.76 6.33v.08c-2 .2-3.68 1.55-4.32 3.39-.26.57-.4 1.2-.4 1.86 0 1.6.83 3 2.08 3.83.87.67 1.94 1.08 3.12 1.08 2.18 0 4-1.37 4.76-3.29 1.18.64 2.53 1 3.97 1 .65 0 1.28-.08 1.89-.22-.05.52-.08 1.05-.08 1.59 0 1.98.39 3.87 1.09 5.61-2.8.66-4.89 3.16-4.89 6.16 0 .93.2 1.8.56 2.59.9 2.29 3.12 3.92 5.73 3.92 2.17 0 4.06-1.12 5.16-2.8.41-.58.74-1.21.95-1.9 1.95.93 4.13 1.46 6.44 1.46.72 0 1.41-.07 2.1-.16-.41 1.09-.64 2.27-.64 3.51 0 1.63.4 3.16 1.09 4.52-.32-.06-.65-.1-.99-.1-2.8 0-5.08 2.27-5.08 5.08 0 2.8 2.28 5.08 5.08 5.08 2.53 0 4.61-1.86 4.99-4.28 1.37 5.38 6.24 9.36 12 9.36 2.61 0 5-.8 7-2.17.6 4.99 4.85 8.86 10 8.86 2.62 0 5-1 6.8-2.66-.02.3-.05.61-.05.92 0 6.86 5.57 12.43 12.44 12.43 2.35 0 4.54-.66 6.42-1.8-.94 1.28-1.5 2.86-1.5 4.57 0 4.29 3.47 7.76 7.75 7.76 2.59 0 4.88-1.28 6.29-3.22l67.3-61.99v-45.4c0-13.77-14.82-30.98-32.74-37.1-4-1.37-30.56-10-30.56-10m-153.4 6c-3.51 0-6.35 2.84-6.35 6.35 0 2.42 1.37 4.5 3.37 5.57-1.91.55-3.31 2.29-3.31 4.37 0 2.53 2.05 4.57 4.57 4.57s4.57-2.04 4.57-4.57c0-1.52-.75-2.86-1.9-3.69 3.05-.46 5.39-3.07 5.39-6.25 0-3.51-2.84-6.35-6.34-6.35m-22.7 5.89l-.03.27-.32-.17c.12-.03.24-.07.35-.1m13.78 21.61c-2.53 0-4.57 2.05-4.57 4.57s2.04 4.57 4.57 4.57c2.52 0 4.57-2.05 4.57-4.57s-2.05-4.57-4.57-4.57m-42.1 4.86c-3.6 0-6.52 2.92-6.52 6.52s2.92 6.51 6.52 6.51 6.52-2.91 6.52-6.51-2.92-6.52-6.52-6.52m73.86 11.58c-2.81 0-5.1 2.29-5.1 5.1 0 2.82 2.29 5.11 5.1 5.11.41 0 .81-.06 1.18-.16.19 3.6 3.15 6.46 6.79 6.46.5 0 .98-.06 1.45-.16 3.16-.36 5.62-3 5.62-6.27 0-1.16-.33-2.23-.87-3.17-1.07-2.36-3.44-4-6.2-4-1.12 0-2.17.27-3.1.75-.63-2.1-2.56-3.65-4.87-3.65m-70.85 11.67c-2.53 0-4.57 2.05-4.57 4.57 0 2.53 2.04 4.57 4.57 4.57.96 0 1.86-.3 2.6-.82.17 3.36 2.91 6 6.31 6 3.51 0 6.35-2.84 6.35-6.35 0-3.5-2.84-6.34-6.35-6.34-1.75 0-3.33.71-4.48 1.85-.48-2-2.28-3.51-4.43-3.51m89 32.51c-3.76 0-6.8 3.04-6.8 6.8 0 .86.16 1.68.45 2.44-2.46.34-4.37 2.44-4.37 5 0 .72.16 1.4.43 2 .71 1.79 2.45 3.07 4.5 3.07h.13c2.82 0 5.1-2.28 5.1-5.08 0-.23-.04-.45-.07-.67.21.02.42.03.63.03 3.76 0 6.8-3.04 6.8-6.8s-3.04-6.8-6.8-6.8m-53.3 8.58c-3.51 0-6.35 2.85-6.35 6.35 0 3.51 2.84 6.35 6.35 6.35 3.5 0 6.34-2.84 6.34-6.35 0-3.5-2.84-6.35-6.34-6.35m-37 .93c-2.8 0-5.08 2.27-5.08 5.08 0 2.8 2.28 5.07 5.08 5.07s5.07-2.27 5.07-5.07c0-2.81-2.27-5.08-5.07-5.08m7.44 13.78c-3.89 0-7.1 3.16-7.1 7 0 3.54 2.61 6.46 6 6.97-.02.26-.05.52-.05.79-2.16-1.78-4.92-2.86-7.94-2.86-4.52 0-8.47 2.43-10.65 6-1.84-2.03-4.49-3.31-7.45-3.31-4.7 0-8.64 3.22-9.75 7.58-1.62-1.11-3.57-1.75-5.68-1.75-5.56 0-10.1 4.5-10.1 10.1 0 .78.09 1.53.26 2.26-2.67-2.43-6.21-3.93-10.1-3.93-6.21 0-11.53 3.76-13.83 9.12-1.62-1.1-3.57-1.75-5.68-1.75-5.56 0-10.1 4.5-10.1 10.1 0 .81.1 1.6.28 2.35l122.2 124.1c1.6-.67 2.72-2.25 2.72-4.09 0-1.74-1.02-3.23-2.48-3.96 1.73-.61 2.98-2.23 2.98-4.17 0-1.83-1.11-3.4-2.69-4.08 1.57-1.03 2.6-2.8 2.6-4.81 0-2.75-1.92-5-4.49-5.62 5.11-3.53 8.47-9.42 8.47-16.1 0-4.13-1.28-7.95-3.46-11.1 3.52-2.2 5.86-6.1 5.86-10.55 0-5-2.98-9.35-7.27-11.31 1.69-1.29 2.78-3.31 2.78-5.6 0-2.39-1.19-4.5-3-5.78 1.03-1.22 1.64-2.79 1.64-4.51 0-3.89-3.16-7-7.1-7-.59 0-1.15.08-1.7.21.79-1.63 1.25-3.46 1.25-5.4 0-1.81-.4-3.53-1.1-5.08 3.66-.26 6.54-3.3 6.54-7 0-3-1.92-5.61-4.61-6.6 2.63-2.28 4.31-5.64 4.31-9.4 0-4.3-2.18-8.09-5.5-10.32 1.92-2.19 3.1-5.06 3.1-8.2 0-2.75-.9-5.28-2.42-7.34 1.96-.7 3.37-2.56 3.37-4.76 0-2.8-2.27-5.08-5.08-5.08-1.71 0-3.22.86-4.14 2.16-2.27-2.81-5.75-4.61-9.65-4.61-1.83 0-3.55.4-5.11 1.1-1.19-2.21-3.53-3.72-6.22-3.72zm69.1 2.03c-4.67 0-8.46 3.79-8.46 8.46 0 1.44.37 2.8 1 3.98-1.22-1-2.78-1.61-4.48-1.61-3.9 0-7.1 3.15-7.1 7 0 3.35 2.34 6.15 5.48 6.86-.92 1.74-1.45 3.71-1.45 5.81 0 4 1.93 7.61 4.91 9.88-1.14 2.12-1.79 4.54-1.79 7.11 0 3.99 1.56 7.61 4.1 10.3-.83 1.87-1.3 3.93-1.3 6.1 0 .84.09 1.66.22 2.46-1.02-.7-2.23-1.16-3.54-1.25.86-1.17 1.38-2.61 1.38-4.17 0-3.9-3.16-7-7.1-7-3.9 0-7.1 3.15-7.1 7 0 1.87.72 3.56 1.91 4.82-2.95.84-5.12 3.56-5.12 6.78 0 3.89 3.16 7 7.1 7 .22 0 .43-.04.65-.06-1.3 2.22-2.06 4.81-2.06 7.57 0 5.25 2.69 9.86 6.76 12.55-5.38 2.29-9.16 7.63-9.16 13.85 0 4.51 1.99 8.55 5.14 11.31-3.26 2.24-5.4 5.99-5.4 10.24 0 1.74.36 3.39 1 4.89-.91 1.51-1.44 3.27-1.44 5.16 0 2.18.71 4.2 1.89 5.85-1.02.81-1.69 2.05-1.69 3.46 0 1.52.77 2.87 1.94 3.67-1.22.79-2 2.15-2 3.71 0 .28.03.56.08.83-1 .81-1.68 2.04-1.68 3.45 0 1.84 1.12 3.41 2.71 4.09l131.7-121.6c.26-.74.41-1.53.41-2.36 0-3.9-3.16-7-7-7-1.21 0-2.35.31-3.34.84-1.22-4.19-5.09-7.25-9.67-7.25-1.98 0-3.81.58-5.37 1.56.02-.26.04-.51.04-.77 0-6.87-5.57-12.44-12.44-12.44-1.61 0-3.14.32-4.55.88-.18-3.74-3.25-6.72-7-6.72-3.9 0-7 3.16-7 7.1 0 .3.02.6.06.89-1.77-2.88-4.95-4.81-8.58-4.81-.58 0-1.14.06-1.69.15-.08-6.8-5.61-12.29-12.43-12.29-.7 0-1.37.07-2.04.18-.33-3.58-3.35-6.38-7-6.38-3.04 0-5.62 1.92-6.62 4.61-.31-.02-.62-.04-.94-.04-1.42 0-2.79.21-4.09.57-1.21-3.19-4.29-5.47-7.91-5.47zm-28.2 27.73c-2.81 0-5.08 2.28-5.08 5.08 0 1.52.68 2.86 1.73 3.79-1.36 1.28-2.21 3.1-2.21 5.12 0 3.89 3.16 7 7.1 7 3.9 0 7.1-3.16 7.1-7 0-2.86-1.7-5.31-4.15-6.42.42-.74.68-1.58.68-2.49 0-2.8-2.27-5.08-5.07-5.08\"/></svg>",
  bio: "<svg viewBox=\"0 0 579 579\" width=\"170\" height=\"170\" role=\"img\" aria-label=\"WHMIS pictogram\"><rect width=\"579\" height=\"579\" fill=\"#fff\"/><circle cx=\"289.5\" cy=\"289.5\" r=\"250\" fill=\"none\" stroke=\"#000\" stroke-width=\"36\"/><g transform=\"translate(289.5,305) scale(8)\"><defs><clipPath id=\"whmisBioB\"><circle cy=\"-15\" r=\"9.5\"/><circle cy=\"-15\" r=\"9.5\" transform=\"rotate(120)\"/><circle cy=\"-15\" r=\"9.5\" transform=\"rotate(240)\"/></clipPath><mask id=\"whmisBioA\" width=\"60\" height=\"60\" x=\"-30\" y=\"-30\" maskUnits=\"userSpaceOnUse\"><path fill=\"#fff\" d=\"M-27-27h54v54h-54z\"/><path d=\"M2-23v-4h-4v4M-.5-6v4h1v-4\"/><circle cy=\"-15\" r=\"10.5\"/><g transform=\"rotate(120)\"><path d=\"M2-23v-4h-4v4M-.5-6v4h1v-4\"/><circle cy=\"-15\" r=\"10.5\"/></g><g transform=\"rotate(240)\"><path d=\"M2-23v-4h-4v4M-.5-6v4h1v-4\"/><circle cy=\"-15\" r=\"10.5\"/></g><circle r=\"3\"/></mask></defs><g mask=\"url(#whmisBioA)\"><circle cy=\"-11\" r=\"15\"/><circle cy=\"-11\" r=\"15\" transform=\"rotate(120)\"/><circle cy=\"-11\" r=\"15\" transform=\"rotate(240)\"/></g><circle r=\"11.75\" fill=\"none\" stroke=\"#000\" stroke-width=\"3.5\" clip-path=\"url(#whmisBioB)\"/></g></svg>"
};
function s6WhmisSVG(kind) {
  return S6_WHMIS_OFFICIAL[kind] || S6_WHMIS_OFFICIAL.exclaim;
}
var S6_WHMIS_IMG = [
  { kind: "flame", ans: "Flammable: the contents can catch fire easily", others: ["Corrosive: the contents eat into skin and metal on contact", "Acute toxicity: a small exposure can be fatal", "Health hazard: the contents irritate skin and eyes"], why: "The flame inside the red diamond is the flammable pictogram: keep the material away from heat, sparks and open flame." },
  { kind: "skull", ans: "Acute toxicity: even a small exposure can cause death or serious harm", others: ["Flammable: the contents can catch fire easily", "Corrosive: the contents eat into skin and metal on contact", "Health hazard: the contents irritate skin and eyes"], why: "Skull and crossbones is the most serious immediate warning in WHMIS: fatal or toxic if swallowed, inhaled or absorbed." },
  { kind: "corrosion", ans: "Corrosive: the contents can burn skin and eyes and damage materials", others: ["Flammable: the contents can catch fire easily", "Acute toxicity: even a small exposure can be fatal", "Explosive: the contents can detonate"], why: "The pictogram shows liquid dripping from test tubes and eating into a surface and a hand: corrosion." },
  { kind: "exclaim", ans: "Health hazard: the contents can irritate skin or eyes or cause an allergic skin reaction", others: ["Acute toxicity: even a small exposure can be fatal", "Flammable: the contents can catch fire easily", "Corrosive: the contents eat into skin and metal on contact"], why: "The exclamation mark flags the less severe health hazards: irritation and sensitization. Serious does not mean ignorable; it means read the label and handle with care." },
  { kind: "oxidiz", ans: "Oxidizing: the contents can make other materials burn or feed a fire", others: ["Flammable: the contents can catch fire easily", "Explosive: the contents can detonate or react violently", "Gas under pressure: the cylinder can burst or rocket if heated"], why: "A flame over a circle is the oxidizing pictogram: the material feeds burning, so it can start a fire in other materials or make a fire much worse." },
  { kind: "explod", ans: "Explosive: the contents can detonate or react violently", others: ["Oxidizing: the contents can make other materials burn or feed a fire", "Gas under pressure: the cylinder can burst or rocket if heated", "Flammable: the contents can catch fire easily"], why: "The exploding bomb is the explosive pictogram: the material can detonate or react explosively when it is heated, struck or mixed." },
  { kind: "gas", ans: "Gas under pressure: the cylinder can burst or rocket if heated", others: ["Flammable: the contents can catch fire easily", "Explosive: the contents can detonate or react violently", "Oxidizing: the contents can make other materials burn or feed a fire"], why: "The cylinder is the gas under pressure pictogram: gas squeezed into a container can burst it, or turn it into a rocket, if the container is heated or damaged." },
  { kind: "health", ans: "Serious health hazard: the contents can cause cancer or damage organs over time", others: ["Acute toxicity: even a small exposure can cause death or serious harm", "Health hazard: the contents can irritate skin or eyes or cause an allergic skin reaction", "Corrosive: the contents can burn skin and eyes and damage materials"], why: "The silhouette with the starburst marks the serious, long-term health hazards: cancer, organ damage and serious breathing problems that build over time. It is a step up from the exclamation mark, which flags milder irritation." },
  { kind: "bio", ans: "Biohazardous: the contents contain living organisms that can cause disease", others: ["Acute toxicity: even a small exposure can cause death or serious harm", "Serious health hazard: the contents can cause cancer or damage organs over time", "Corrosive: the contents can burn skin and eyes and damage materials"], why: "The trefoil inside a black circle, the one WHMIS pictogram with no red diamond, marks biohazardous infectious material: living organisms, or material carrying them, that can cause disease." }
];
E("sci-u2-whmis-images", 2, ["SC10.8.1"], 1, "gen", function () {
  var it = s6pick(S6_WHMIS_IMG);
  var q = mcq("A container in the science lab carries the WHMIS pictogram shown. It warns that",
    it.ans, it.others, it.why, { kind: it.kind });
  q.figure = s6WhmisSVG(it.kind);
  return q;
}, ["Match the picture to the hazard it draws: flame, skull, dripping tubes, exclamation mark, flame over a circle, exploding bomb, gas cylinder, silhouette, trefoil."]);

E("sci-u2-products", 2, ["SC10.8.3"], 2, "gen", function () {
  var d = s6classDraw(function () { return true; });
  var left = s6eqText2(d.item.r, [], d.co, -1).replace(/\s*→\s*$/, "");
  var rightTxt = s6eqText2([], d.prods, d.co, -1).replace(/^\s*→\s*/, "");
  var right = d.co.slice(d.item.r.length).map(function (c, i) {
    var nm = s6disp(d.prods[i]);
    return (c > 1 ? c + " " : "") + nm;
  }).join(" + ");
  var wrongSets = [];
  var others = s6shuf(S6_CLASSIFY.filter(function (x) { return x !== d.item; }));
  for (var i = 0; i < others.length && wrongSets.length < 3; i++) {
    var o = others[i];
    var opr = o.extra ? o.p.concat(o.extra) : o.p;
    var oc = s6balance(o.r, opr);
    if (!oc) continue;
    var ot = oc.slice(o.r.length).map(function (c, j) { return (c > 1 ? c + " " : "") + s6disp(opr[j]); }).join(" + ");
    if (ot !== right && wrongSets.indexOf(ot) < 0) wrongSets.push(ot);
  }
  var eqFull = s6eqText2(d.item.r, d.prods, d.co, -1);
  return mcq("Predict the products: " + left + " → ? The reaction is a " + d.item.t + " reaction. The products are",
    right, wrongSets,
    "Follow the " + d.item.t + " pattern and balance: the full equation is " + eqFull + ".",
    { left: left, t: d.item.t });
}, ["Read the reaction type off the reactants, build the products from the pattern, then check the balance."]);

E("sci-u2-identify", 2, ["SC10.8.1"], 2, "var", varset([
  function () {
    return mcq("An unknown white solid does not conduct electricity as a solid OR when dissolved in water, and it melts at a low temperature. The compound is most likely",
      "a molecular compound (such as sugar): its neutral molecules carry no charge in any state",
      ["an ionic compound: its ions are locked in place in the solid and stay locked when dissolved", "a metal: its electrons are shared in a lattice that carries charge only when it is solid", "an acid: it must produce hydrogen ions in water, which then stay bound and cannot move"],
      "No conduction in either state rules out ions entirely: ionic compounds conduct once their ions are free (molten or dissolved). Charge-free molecules explain both observations and the low melting point fits weak intermolecular forces.", {});
  },
  function () {
    return mcq("A dissolved sample is tested: it conducts electricity, turns blue litmus red, and fizzes with magnesium ribbon. The sample is",
      "an acid solution (such as dilute hydrochloric acid)",
      ["a base solution (such as sodium hydroxide)", "a salt solution (such as sodium chloride)", "a molecular compound that does not ionize (such as sugar)"],
      "Three tests, one conclusion: conduction says ions are present, blue-to-red litmus says acid, and hydrogen gas from a metal confirms it. A salt solution conducts but leaves litmus unchanged; a base flips litmus the other way.", {});
  },
  function () {
    return mcq("Two unlabelled bottles hold white powders: sodium chloride and glucose (a molecular compound). The safest distinguishing test is to",
      "dissolve each in distilled water and test the solutions with a conductivity tester: the salt solution conducts, the glucose solution does not",
      ["taste a tiny amount of each powder in turn and compare the flavours, since salt and sugar taste very different indeed", "heat both powders strongly until they decompose and compare the smells given off as each one breaks down completely", "add acid to both powders and watch closely for fizzing, since only one of them will produce any gas at all"],
      "Ionic versus molecular shows up cleanly in solution conductivity: NaCl releases ions, glucose stays as neutral molecules. Tasting unknown chemicals is never an option, and both powders survive gentle tests without telling you anything as clear.", {});
  }
]), ["Let the properties vote: conduction sorts ionic from molecular, litmus sorts acid from base from neutral."]);

/* ---------- Unit 2 top-ups ---------- */

E("sci-u2-symbolic-read", 2, ["SC10.8.2"], 2, "var", varset([
  function () {
    return mcq("The equation 2 H2 + O2 → 2 H2O is read aloud correctly as",
      "'Two molecules of hydrogen react with one molecule of oxygen to produce two molecules of water'",
      ["'Two atoms of hydrogen react with one atom of oxygen to produce two atoms of water'", "'Hydrogen and oxygen react together in equal amounts to produce hydrogen peroxide'", "'Two grams of hydrogen react with one gram of oxygen to produce two grams of water'"],
      "Coefficients count molecules (or moles) of each substance, not atoms and not grams: the 2 in front of H2 doubles the whole H2 molecule. Subscripts belong to the formulas and are never read as quantities reacting.", {});
  },
  function () {
    return mcq("In the equation CH4 + 2 O2 → CO2 + 2 H2O, the coefficient 2 in front of O2 means",
      "two molecules of oxygen take part for every one molecule of methane burned",
      ["each methane molecule needs two oxygen atoms, taken from a single oxygen molecule", "two grams of oxygen are needed for every gram of methane that is burned", "the oxygen is twice as reactive as the methane, so it reacts twice as fast"],
      "Coefficients are the recipe ratio between substances. The subscript in O2 (the 2 inside the formula) is the one that says two atoms per molecule; the coefficient outside multiplies whole molecules.", {});
  }
]), ["Coefficients count whole molecules in the recipe; subscripts live inside a formula and describe its makeup."]);

E("sci-u2-states", 2, ["SC10.8.2"], 1, "var", varset([
  function () {
    return mcq("In the equation AgNO3(aq) + NaCl(aq) → AgCl(s) + NaNO3(aq), the state symbols tell you that",
      "the silver chloride forms as a solid precipitate, while the other substances are dissolved in water (aqueous)",
      ["all four substances are gases, and the equation describes a reaction between gases in air", "the (s) substance is a solution, while the other substances are all undissolved solids", "the (aq) substances are pure liquids, measured out without any water acting as a solvent"],
      "(aq) means aqueous: dissolved in water. (s) is solid, and a solid appearing from two clear solutions is a precipitate, the visual evidence of this double replacement reaction.", {});
  },
  function () {
    return mcq("Which state symbol set is written correctly?",
      "H2O(l) for liquid water, CO2(g) for carbon dioxide gas, NaCl(s) for solid salt, NaCl(aq) for salt solution",
      ["H2O(g) for liquid water, CO2(g) for carbon dioxide gas, NaCl(s) for solid salt, NaCl(aq) for salt solution", "H2O(l) for liquid water, CO2(s) for carbon dioxide gas, NaCl(s) for solid salt, NaCl(aq) for salt solution", "H2O(l) for liquid water, CO2(g) for carbon dioxide gas, NaCl(aq) for solid salt, NaCl(s) for salt solution"],
      "(s), (l), (g) and (aq) describe the physical state in the reaction as written: beaker water is liquid, soda bubbles are gas, shaker salt is a dry solid, and (aq) requires actual water as the solvent.", {});
  }
]), ["State symbols: (s) solid, (l) liquid, (g) gas, (aq) dissolved in water."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The same buffering account as sci-u2-neut-reason, recognized in the provincial setting; the distractors are false on their face.
// LEVELBASIS: sci-u2-acid-rain=recognize the taught buffering account for acid rain (SC10.8.5)
E("sci-u2-acid-rain", 2, ["SC10.8.5"], 2, "var", varset([
  function () {
    return mcq("Acid rain forms when sulfur dioxide and nitrogen oxides from burning fossil fuels react with water in the atmosphere to make sulfuric and nitric acids. In Newfoundland and Labrador the damage is worse than the emissions alone would suggest because",
      "much of the province's bedrock is granite with little carbonate, so soils and lakes have almost no natural base to neutralize the incoming acid",
      ["the province receives more rain than anywhere else on Earth, so its lakes collect far more acid than lakes in other regions", "the acids in the rain become stronger in cold climates, gaining strength as the rain falls through cold northern air", "local lakes contain no organisms able to absorb the acid, so every bit of acid stays dissolved in the lake water there"],
      "Neutralization capacity (buffering) is geology: limestone country spends the acid on rock, granite country cannot. The same deposition that a limestone lake shrugs off acidifies a granite-bed lake, which is why monitoring here watches lake pH closely.", {});
  },
  function () {
    return mcq("A lake's pH has fallen from 6.5 to 5.0 over twenty years of acid deposition. The hydrogen ion concentration has",
      "increased by a factor of about 30 (1.5 pH units of change, at tenfold per unit)",
      ["increased by a factor of 1.5, matching the size of the pH change itself", "decreased by a factor of about 30, because a falling pH means falling acidity", "stayed the same: only the pH reading changed, not the chemistry of the water"],
      "Each pH unit is a tenfold step: 1 unit is x10, and the extra half unit multiplies by about 3 more, giving roughly x30. Small-looking pH changes are large chemistry changes, which is why a drop of 1.5 units transforms a lake's biology.", {});
  }
]), ["Acid rain is a neutralization problem written across a whole landscape: the damage depends on what base the land can offer."]);

E("sci-u2-ion-count", 2, ["SC10.8.1"], 2, "gen", function () {
  var items = [
    { f: "Ca(OH)2", ion: "hydroxide ions", n: 2, why: "The subscript 2 outside the brackets applies to the whole OH group: 2 hydroxide ions per formula unit (and 1 calcium ion)." },
    { f: "Al2(SO4)3", ion: "sulfate ions", n: 3, why: "The bracket subscript gives 3 sulfate ions; the Al subscript gives 2 aluminum ions." },
    { f: "(NH4)3PO4", ion: "ammonium ions", n: 3, why: "Three NH4+ groups balance the one PO4 3-: 3 ammonium ions per formula unit." },
    { f: "Mg(NO3)2", ion: "nitrate ions", n: 2, why: "Two nitrate groups for the one Mg2+: the bracket subscript 2 is the count." },
    { f: "Na2CO3", ion: "sodium ions", n: 2, why: "The subscript on Na is 2: two sodium ions for each carbonate." },
    { f: "Fe2O3", ion: "iron ions", n: 2, why: "The subscript 2 after Fe counts 2 iron ions (each Fe3+, balancing 3 O2-)." }
  ];
  var it = s6pick(items);
  return mcq("How many " + it.ion + " are in one formula unit of " + s6fsub(it.f) + "?",
    String(it.n), s6numDist(it.n, [it.n + 1, it.n + 2, Math.max(1, it.n - 1)], ""),
    it.why + " Bracket subscripts multiply everything inside the brackets; plain subscripts multiply only their own element or ion.", { f: it.f, n: it.n });
}, ["Read brackets as packages: the outside subscript counts whole packages."]);

/* ---------- STSE tranche (Nov 19, 2026): SC10.7.1, 7.2, 7.3 ----------
   Registered so the unit's blueprint tests (Chemical Reactions Tests
   1 and 2 of the test-shaped practice map) carry their full indicator
   coverage. Content follows the guide's Focus for Learning for each
   outcome: everyday and community chemistry for 7.1, IUPAC and
   trivial names for 7.2, and neutralization technologies (antacids,
   liming, pH control) for 7.3. The remaining STSE codes stay a later
   tranche. */

/* ---------- SC10.7.1 Science and technology in daily life and community ---------- */

E("sci-u2-stse-everyday-chemistry", 2, ["SC10.7.1"], 1, "var", varset([
  function () {
    return mcq("Which morning routine relies most directly on chemistry?",
      "Brushing your teeth with toothpaste, whose fluoride and mild abrasives are formulated chemicals",
      ["Brushing your hair with a brush, whose bristles are arranged to smooth and untangle each strand", "Tying your shoes with laces, whose knots hold by friction between the fibres of the two loops", "Checking the time on a clock, whose hands are driven around the dial by a small electric motor"],
      "Toothpaste is applied chemistry: fluoride compounds for the enamel and abrasives chosen for cleaning are in it because of what they do chemically. The other routines are mechanical or electrical. <b>Brushing your teeth with toothpaste, whose fluoride and mild abrasives are formulated chemicals</b>.", {});
  },
  function () {
    return mcq("A student lists products used before school: shampoo, soap, toothpaste, and a granola bar. These are examples of science and technology in daily life because they are",
      "materials developed and manufactured by applying chemical knowledge",
      ["materials that occur naturally and are used exactly as they are found", "materials whose ingredients are kept secret so no one can study them", "materials that would work exactly the same if their chemistry changed"],
      "Each product was formulated: ingredients chosen and combined for what they do, from detergents in shampoo to the processed ingredients of the bar. Change the chemistry and the products stop working as intended. <b>materials developed and manufactured by applying chemical knowledge</b>.", {});
  },
  function () {
    return mcq("Which of these is the clearest example of chemistry as an integral part of a student's life?",
      "The battery in a phone storing and releasing energy through chemical reactions",
      ["The colour of a phone case matching the colour of a favourite sports team's jersey", "The shape of a phone's screen fitting the shape of the pocket it is carried in daily", "The price of a phone plan depending on the amount of data the student uses monthly"],
      "A battery is a chemical device: it stores energy in reactants and releases it as electricity through reactions that reverse when it charges. Colours, shapes, and prices involve no chemistry. <b>The battery in a phone storing and releasing energy through chemical reactions</b>.", {});
  }
]), ["Look for the option where a chemical reaction or a formulated material does the work."]);

E("sci-u2-stse-community", 2, ["SC10.7.1"], 1, "var", varset([
  function () {
    return mcq("Which community service depends most directly on chemistry?",
      "Treating the town's drinking water to make it safe",
      ["Painting lines on the town's hockey rink each fall", "Plowing the town's roads after a winter snowstorm", "Planting flowers in the town's parks each spring"],
      "Water treatment is chemistry at work for a whole town: substances are added and reactions used to remove or kill what makes water unsafe. The other services are valuable but mechanical. <b>Treating the town's drinking water to make it safe</b>.", {});
  },
  function () {
    return mcq("A community collects leftover paint, solvents, and old batteries at a hazardous waste depot. The depot exists because these materials",
      "contain chemicals that can harm people and the environment if they are dumped or burned",
      ["contain chemicals that become completely harmless as soon as they are a few years old", "are worth a great deal of money, and the community sells them to collectors each year", "are too heavy for regular garbage trucks, so a special building is needed to store them"],
      "Household hazardous waste is a chemistry problem: solvents, paints, and battery contents can poison water and soil. The depot routes them to handling that matches their hazards. Age does not make them harmless. <b>contain chemicals that can harm people and the environment if they are dumped or burned</b>.", {});
  },
  function () {
    return mcq("Road salt spread on icy sidewalks in a Newfoundland town is an example of science in the community because",
      "salt lowers the freezing point of water, so ice melts at temperatures below 0 °C",
      ["salt raises the freezing point of water, so ice forms at temperatures below 0 °C", "salt heats the ice from within, so the sidewalk warms up several degrees at once", "salt colours the ice dark, so the sun's rays melt it faster than white ice melts"],
      "Dissolved salt disrupts ice formation, so salty water stays liquid below 0 °C and the ice in contact with it melts. The salt does not heat the ice or work by colour. <b>salt lowers the freezing point of water, so ice melts at temperatures below 0 °C</b>.", {});
  }
]), ["Community chemistry is the chemistry a whole town relies on: water, waste, and winter roads."]);

E("sci-u2-stse-product-categories", 2, ["SC10.7.1"], 2, "var", varset([
  function () {
    return mcq("The guide for this unit lists cosmetics, batteries, foods, fuels, cleaning products, medicines, and plastics as places chemistry appears in daily life. What do these examples have in common?",
      "Each is a material or product whose making and behaviour rest on chemical knowledge",
      ["Each is a material or product that is manufactured without any chemical processes", "Each is a material or product whose ingredients are elements in their pure form", "Each is a material or product that was invented in Canada in the twentieth century"],
      "The list spans a whole day, but the thread is one: substances designed, made, and used by applying chemistry. None of them is a pure element, and they were not all invented in one country or century. <b>Each is a material or product whose making and behaviour rest on chemical knowledge</b>.", {});
  },
  function () {
    return mcq("A pharmacy's shelves hold pain relievers, antacids, and vitamins. Their presence in daily life illustrates that",
      "chemical knowledge is used to design substances that act on the body in planned ways",
      ["chemical knowledge is used to design substances that act on the body in random ways", "medicines work by tradition and habit rather than by any chemical action in the body", "medicines are natural products that reach the shelf with no testing or manufacture"],
      "A medicine is a designed substance: its molecules were selected for a planned effect on the body's chemistry, then tested and manufactured to a standard. <b>chemical knowledge is used to design substances that act on the body in planned ways</b>.", {});
  },
  function () {
    return mcq("Plastics are named in this unit as chemistry in everyday life because a plastic's properties",
      "are designed by choosing and joining molecules to get the strength, flexibility, or heat resistance wanted",
      ["are decided entirely by the colour added at the factory, which determines what the plastic can be used for", "cannot be changed once the plastic is made, which is why all plastics behave in exactly the same way always", "come from the mould it is poured into, since the material itself has no properties until it is shaped"],
      "Plastics are polymers built molecule by molecule; chain length and structure set the properties, which is why one family of materials can be both a squeeze bottle and a hockey visor. <b>are designed by choosing and joining molecules to get the strength, flexibility, or heat resistance wanted</b>.", {});
  }
]), ["The common thread is applied chemical knowledge: substances made and used on purpose."]);

E("sci-u2-stse-without-reaction", 2, ["SC10.7.1"], 2, "var", varset([
  function () {
    return mcq("How would daily life change if the combustion of fuels suddenly became impossible?",
      "Vehicles, furnaces, and stoves that burn fuel would stop working, removing most heating and transport",
      ["Vehicles, furnaces, and stoves that burn fuel would run more cleanly, removing most air pollution at once", "Only campfires and candles would be affected, since modern engines and furnaces do not burn anything", "Nothing important would change, because combustion is a laboratory reaction with no role in daily life"],
      "Combustion is the reaction daily life runs on: engines, oil furnaces, and wood stoves all burn fuel. Remove it and heating and transport stop together, which is what 'integral' means. <b>Vehicles, furnaces, and stoves that burn fuel would stop working, removing most heating and transport</b>.", {});
  },
  function () {
    return mcq("Baking a cake uses chemistry in daily life because",
      "baking soda or powder reacts with acidic ingredients to release the gas that makes the cake rise",
      ["baking soda or powder reacts with the oven's heat to turn the batter a golden brown colour only", "the heat of the oven melts the batter, and melting is the only change that happens during baking", "the cake rises because the eggs expand as they warm, and no chemical change takes place at all"],
      "The rise is a reaction: the leavening agent meets acidic ingredients and releases carbon dioxide, and the gas bubbles lift the batter. Melting happens too, but it cannot explain the rise. <b>baking soda or powder reacts with acidic ingredients to release the gas that makes the cake rise</b>.", {});
  },
  function () {
    return mcq("A student says chemistry is 'only in labs.' The strongest counterexample from community life is",
      "the town water plant, where chemical treatment makes everyone's drinking water safe every day",
      ["the town water plant, where water is stored in large tanks until it is needed by households", "the school science room, where students wear goggles and follow a written procedure carefully", "the pharmacy downtown, where medicines are kept on shelves behind the counter for customers"],
      "The water plant runs chemical processes continuously for the whole community; it is chemistry as public infrastructure, not as a school subject. Storage, shelving, and lab procedure do not make the point. <b>the town water plant, where chemical treatment makes everyone's drinking water safe every day</b>.", {});
  }
]), ["Pick the example where a chemical process, not just a place or an object, does the work."]);

E("sci-u2-stse-hazard-symbols", 2, ["SC10.7.1"], 2, "var", varset([
  function () {
    return mcq("Hazardous Household Product Symbols appear on cleaners and solvents at home so that users",
      "can recognize dangers such as 'flammable' or 'corrosive' and handle the product safely",
      ["can recognize the brand of the product quickly when shopping for a replacement bottle", "can tell which products are made in Canada and which are imported from other countries", "can compare the prices of similar products without reading the rest of the label at all"],
      "The symbols are a safety language in pictures: flame, corrosion, and poison warnings that a user can read at a glance, whatever their reading language. <b>can recognize dangers such as 'flammable' or 'corrosive' and handle the product safely</b>.", {});
  },
  function () {
    return mcq("WHMIS symbols and safety data sheets in workplaces and school labs serve the same purpose as household hazard symbols: they",
      "communicate a chemical's hazards and safe handling before anyone uses the substance",
      ["communicate a chemical's price and supplier before anyone orders the substance anew", "guarantee that a chemical can never cause harm once its symbol has been read carefully", "replace the need for goggles, gloves, and ventilation when handling hazardous chemicals"],
      "WHMIS is the workplace version of the same idea: know the hazard and the handling before the container is opened. Symbols inform precautions; they never replace them or guarantee safety. <b>communicate a chemical's hazards and safe handling before anyone uses the substance</b>.", {});
  },
  function () {
    return mcq("A bottle under a kitchen sink carries a flame symbol in a red border. The symbol tells the user that the contents",
      "can catch fire easily and must be kept away from heat and open flames",
      ["can explode without warning and must be returned to the store at once", "are meant for use on a stove and will improve the burning of its gas", "are hot to the touch and should be allowed to cool before being used"],
      "The flame pictogram means flammable: the contents can ignite easily. It is a handling instruction, keep away from heat and flame, not a claim that the bottle is hot or explosive. <b>can catch fire easily and must be kept away from heat and open flames</b>.", {});
  }
]), ["The symbols are a safety language: they warn before a substance is used, not after."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is the one science-based statement; the distractors rest on absolutes (always unsafe in every town, always wrong) or on non-science grounds the stem itself excludes.
// LEVELBASIS: sci-u2-stse-integral-judge=recognize the science-based argument among non-science distractors (SC10.7.1)
E("sci-u2-stse-integral-judge", 2, ["SC10.7.1"], 2, "var", varset([
  function () {
    return mcq("A town debates closing its water treatment plant and pumping untreated lake water instead. The strongest science-based argument against the proposal is that",
      "treatment uses chemical processes to remove or kill what makes water unsafe, and untreated water carries disease and contaminants",
      ["treatment uses chemical processes that make the water taste better, and residents prefer the taste of treated water in surveys", "lake water is always unsafe in every town, no matter its source or surroundings, so no town could ever use it without treatment", "the plant employs many people, and closing any workplace is always wrong regardless of the science involved in its operation"],
      "The argument that carries the science is the treatment itself: disinfection and removal of contaminants are chemical processes standing between a community and waterborne disease. Taste and jobs are real considerations, but they are not the science-based argument. <b>treatment uses chemical processes to remove or kill what makes water unsafe, and untreated water carries disease and contaminants</b>.", {});
  },
  function () {
    return mcq("Which claim about science and technology in a community is best supported by the examples in this unit?",
      "They are woven into ordinary life: in its water, food, medicines, fuels, and waste handling",
      ["They are woven into special events: in its festivals, ceremonies, and annual celebrations", "They belong to laboratories and factories, and reach ordinary life only in emergencies", "They matter mostly to scientists, whose work rarely touches the lives of other residents"],
      "The unit's examples are all ordinary: drinking water, meals, medicines, heating fuel, and garbage. Science and technology show up in a community's daily systems, not mainly in its laboratories or festivals. <b>They are woven into ordinary life: in its water, food, medicines, fuels, and waste handling</b>.", {});
  },
  function () {
    return mcq("A student must show that chemistry is integral to their own life, not just present in it. The best evidence would be to",
      "trace one ordinary day and show which activities would fail or change without the chemistry behind them",
      ["trace one ordinary day and list every object touched, whether or not chemistry has anything to do with it", "memorize the names of twenty chemicals and recite them, whether or not they appear in the student's life", "visit a chemical plant on a field trip and describe its size, whether or not its products reach the town"],
      "'Integral' means the day depends on it. Tracing consequences, what stops working without the chemistry, is evidence; lists, recitations, and visits only show presence. <b>trace one ordinary day and show which activities would fail or change without the chemistry behind them</b>.", {});
  }
]), ["'Integral' means life would change without it: look for consequences, not just presence."]);

/* ---------- SC10.7.2 Usefulness of scientific nomenclature systems ---------- */

E("sci-u2-stse-nomenclature", 2, ["SC10.7.2"], 1, "var", varset([
  function () {
    return mcq("A scientific nomenclature system is",
      "a set of agreed rules for naming substances so that each name identifies one substance",
      ["a set of agreed rules for pricing substances so that each price identifies one substance", "a list of the substances a laboratory is required to keep in stock at all times of year", "a list of the scientists who discovered each substance, arranged by the year of discovery"],
      "Nomenclature is naming under rules: given the name, any chemist can identify the substance, and given the substance, the rules produce its name. <b>a set of agreed rules for naming substances so that each name identifies one substance</b>.", {});
  },
  function () {
    return mcq("IUPAC's role in chemical naming is to",
      "create and uphold the rules by which elements and compounds are named worldwide",
      ["create and uphold the rules by which laboratory glassware is manufactured worldwide", "test and approve every chemical sold, by tasting and handling samples of each product", "publish the prices of elements and compounds so that laboratories pay the same amounts"],
      "IUPAC, the International Union of Pure and Applied Chemistry, maintains the naming rules so that a name written in one country means the same substance in every other. <b>create and uphold the rules by which elements and compounds are named worldwide</b>.", {});
  },
  function () {
    return mcq("Before systematic naming, the substance NH3 was known by names based on its source and smell. The move to systematic names was driven by the need for names that",
      "tell the reader what a substance is made of, not just where it was found or how it smells",
      ["tell the reader who discovered a substance, not just where it was found or how it smells", "are shorter than the old names in every case, even when the substance is complicated", "sound impressive in Latin, which was the language of the scientists who named them"],
      "A systematic name encodes composition: 'nitrogen trihydride' states what NH3 contains. Source-and-smell names cannot do that, and shortness was never the point. <b>tell the reader what a substance is made of, not just where it was found or how it smells</b>.", {});
  }
]), ["A nomenclature is a naming system: its job is that a name identifies exactly one substance."]);

E("sci-u2-stse-trivial-names", 2, ["SC10.7.2"], 1, "var", varset([
  function () {
    return mcq("'Baking soda', 'laughing gas', and 'limestone' are called trivial names because they",
      "grew out of a substance's use, appearance, or source rather than its chemical composition",
      ["grew out of a substance's chemical formula rather than its use, appearance, or source", "are the official IUPAC names for those substances in the current naming rule books", "are used only by children, while scientists use them too but pretend not to know them"],
      "Trivial names are historical nicknames: baking soda names a use, laughing gas an effect, limestone a rock. None of them states what the substance contains. <b>grew out of a substance's use, appearance, or source rather than its chemical composition</b>.", {});
  },
  function () {
    return mcq("The main weakness of trivial names is that they",
      "do not reveal a substance's composition, and one substance may collect several of them",
      ["do not reveal a substance's price, and one substance may collect several different prices", "are too easy to pronounce, and scientific names are supposed to be difficult for students", "change every year, because a committee renames common substances on a regular schedule"],
      "From 'laughing gas' alone, nothing follows about N2O. And because trivial names grow locally, the same substance can carry different nicknames in different places and trades, which invites error. <b>do not reveal a substance's composition, and one substance may collect several of them</b>.", {});
  },
  function () {
    return mcq("Two suppliers list 'caustic soda' and 'sodium hydroxide' in their catalogues. A buyer using systematic nomenclature knows that",
      "these are two names for the same substance, NaOH, one trivial and one systematic",
      ["these are two names for different substances, since each name must mean a new chemical", "the systematic name is the one in the older catalogue, since systematic names came first", "the buyer must order both, because a reaction calling for one will not work with the other"],
      "Caustic soda is the trivial name; sodium hydroxide is the systematic one. Nomenclature knowledge is what lets the buyer see one substance, NaOH, behind both listings. <b>these are two names for the same substance, NaOH, one trivial and one systematic</b>.", {});
  }
]), ["Trivial names describe where a substance was found or what it does, not what it contains."]);

E("sci-u2-stse-name-formula", 2, ["SC10.7.2"], 2, "var", varset([
  function () {
    return mcq("A systematic name is useful for writing formulas because",
      "its parts name the elements and their proportions, so the formula can be built from the name",
      ["its parts name the discoverers and their countries, so the formula can be built from the name", "it is always written in the same colour ink, so the formula can be built from the name quickly", "it rhymes with the formula, so the formula can be built from the name by remembering the rhyme"],
      "Prefixes and ion names carry the recipe: 'di-' gives the 2, the cation and anion names give the parts, and the charges give the ratio. That is the working usefulness of the system in this unit. <b>its parts name the elements and their proportions, so the formula can be built from the name</b>.", {});
  },
  function () {
    return mcq("The name 'carbon dioxide' tells a chemist the formula CO2 because the name states",
      "the element carbon and that two oxygen atoms are joined to each carbon atom",
      ["the element carbon and that the gas was first collected over water in a trough", "that the compound is a gas at room temperature and is produced by burning fuels", "that the compound is harmless in small amounts and dangerous only in large ones"],
      "'Di-' is the proportion and 'oxide' names oxygen: the name is a compressed formula. How the gas is collected, and how harmful it is, are not in the name. <b>the element carbon and that two oxygen atoms are joined to each carbon atom</b>.", {});
  },
  function () {
    return mcq("The ending '-ide' in a name such as sodium chloride signals that",
      "the compound is a binary compound whose second element is named as an ion",
      ["the compound is a binary compound whose first element is named as an ion", "the compound contains oxygen as one of its elements in every single case", "the compound was discovered in Sweden and named under Swedish naming rules"],
      "In a binary compound, the second element's name is changed to the -ide form: chlor- becomes chloride. The first element keeps its plain name. <b>the compound is a binary compound whose second element is named as an ion</b>.", {});
  }
]), ["A good name is a compressed formula: elements and proportions are inside it."]);

E("sci-u2-stse-predict-properties", 2, ["SC10.7.2"], 2, "var", varset([
  function () {
    return mcq("Names help predict properties: a substance named as an acid, such as hydrochloric acid, can be expected to",
      "turn blue litmus red and react with bases in a neutralization reaction",
      ["turn red litmus blue and react with bases in a neutralization reaction", "have a pH above 7 and feel slippery when its solution touches the skin", "contain hydroxide ions as its main ion and conduct electricity weakly"],
      "The word 'acid' in the name is a prediction: acids turn blue litmus red, taste sour, and neutralize bases. The other options describe bases or reverse the litmus result. <b>turn blue litmus red and react with bases in a neutralization reaction</b>.", {});
  },
  function () {
    return mcq("A chemist reads the name 'copper(II) sulfate' on a bottle never seen before. The name alone tells the chemist that",
      "the compound contains copper ions with a 2+ charge together with sulfate ions",
      ["the compound contains copper ions with a 1+ charge together with sulfate ions", "the compound contains two copper atoms joined directly to one sulfur atom", "the compound is a mixture of copper metal and sulfur powder in equal parts"],
      "The Roman numeral is part of the name's information: (II) states the copper ion's 2+ charge, and 'sulfate' names the polyatomic ion. The formula CuSO4 follows from the name alone. <b>the compound contains copper ions with a 2+ charge together with sulfate ions</b>.", {});
  },
  function () {
    return mcq("Systematic names let scientists predict how an unfamiliar compound will behave because",
      "the name places the compound in a family whose members share characteristic reactions",
      ["the name places the compound in a family whose members share characteristic colours", "every compound's behaviour is fully described in a table printed beside its name", "unfamiliar compounds always behave exactly like the first compound in their family"],
      "Naming is classification: an '-ate' salt, an acid, a dioxide each belong to a family with known behaviour, so the name carries predictions. Families share reactions, not necessarily colours, and members are similar, not identical. <b>the name places the compound in a family whose members share characteristic reactions</b>.", {});
  }
]), ["A name assigns a family, and family membership predicts behaviour."]);

E("sci-u2-stse-one-name", 2, ["SC10.7.2"], 2, "var", varset([
  function () {
    return mcq("A safety data sheet written in one country can be used in another mainly because",
      "systematic names identify the same substance everywhere, so the hazards attach to the right chemical",
      ["systematic names identify the same substance everywhere, so the prices attach to the right chemical", "safety data sheets are printed in every language on a single page, so no translation is ever needed", "chemicals behave identically in every country, so the local name on the bottle makes no difference"],
      "A data sheet protects only if it is matched to the right substance. Systematic names make that match across borders and languages, which trivial names, varying from place to place, cannot guarantee. <b>systematic names identify the same substance everywhere, so the hazards attach to the right chemical</b>.", {});
  },
  function () {
    return mcq("In an emergency, a poison control centre asks for the exact name of a swallowed cleaner. A systematic name helps because it",
      "identifies the substance exactly, so the right treatment information can be found without delay",
      ["identifies the substance exactly, so the caller's bill for the call can be calculated without delay", "sounds more professional than a household name, so the centre takes the call more seriously at once", "is required by law to be memorized by every caller before the centre is allowed to give any advice"],
      "Treatment depends on the substance. An exact, systematic identification points to the right entry at once; a nickname shared by several products could point to the wrong one. <b>identifies the substance exactly, so the right treatment information can be found without delay</b>.", {});
  },
  function () {
    return mcq("Trade between countries in chemicals depends on nomenclature because",
      "buyers and sellers must be certain they are naming the same substance in contracts and shipping papers",
      ["buyers and sellers must be certain they are naming the same substance in advertisements and catalogues", "each country taxes chemicals by the length of their names, so a shared system keeps the taxes fair", "ships are not allowed to carry a chemical whose name the captain cannot pronounce correctly at sea"],
      "A contract or a shipping manifest has legal and safety consequences; both sides must be naming the same substance. Advertisements matter less, and taxes and pronunciation are not the issue. <b>buyers and sellers must be certain they are naming the same substance in contracts and shipping papers</b>.", {});
  }
]), ["One substance, one name, everywhere: that is what makes records, trade, and treatment safe."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant turns on the one taught point (systematic names carry composition; muriatic acid is hydrochloric acid) recognized in a wrapper; the distractors fail on absolutes or absurdity.
// LEVELBASIS: sci-u2-stse-nomenclature-case=recognize the taught point of systematic nomenclature (SC10.7.2)
E("sci-u2-stse-nomenclature-case", 2, ["SC10.7.2"], 2, "var", varset([
  function () {
    return mcq("A lab technician finds two old bottles labelled 'muriatic acid' and 'hydrochloric acid' and treats them as different chemicals, doubling an order. The error happened because",
      "one substance carried both a trivial and a systematic name, and the technician did not recognize them as the same",
      ["one substance carried both a liquid and a solid form, and the technician did not recognize them as the same", "the labels were printed in two different colours, and the technician sorted the bottles by label colour instead", "the two bottles were different sizes, and the technician assumed that different sizes must hold different acids"],
      "Muriatic acid is the old trivial name for hydrochloric acid. The failure is exactly the weakness nomenclature exists to fix: two names, one substance, and a decision made on the wrong assumption. <b>one substance carried both a trivial and a systematic name, and the technician did not recognize them as the same</b>.", {});
  },
  function () {
    return mcq("A recipe for cleaning a masonry wall calls for 'muriatic acid'. A hardware clerk hands over hydrochloric acid. The clerk is correct because",
      "the trivial and systematic names refer to the same substance, which is what nomenclature knowledge establishes",
      ["the trivial and systematic names refer to similar substances, which is close enough for cleaning masonry walls", "all acids are interchangeable for cleaning, which is what a knowledge of chemical safety establishes firmly", "the store is allowed to substitute any acid for another, which is what the sales regulations establish firmly"],
      "The clerk is not substituting: muriatic acid IS hydrochloric acid under its older name. Acids are not interchangeable in general, which is why knowing the names matter. <b>the trivial and systematic names refer to the same substance, which is what nomenclature knowledge establishes</b>.", {});
  },
  function () {
    return mcq("The strongest argument for teaching systematic naming alongside the naming rules of this unit is that",
      "a substance's systematic name carries its composition, so formulas and properties follow from the name itself",
      ["a substance's systematic name carries its history, so the story of its discovery follows from the name itself", "systematic names are always shorter than trivial names, so formulas and properties are quicker to write down", "systematic names never change once assigned, so students will never need to learn another name for anything"],
      "The payoff of the system is information: composition in the name means formulas can be written and properties predicted from the name alone. History, brevity, and permanence are not what the system is for. <b>a substance's systematic name carries its composition, so formulas and properties follow from the name itself</b>.", {});
  }
]), ["Follow the failure: two names, one substance, and a decision made on the wrong assumption."]);

/* ---------- SC10.7.3 Functioning of domestic and industrial technologies ---------- */

E("sci-u2-stse-antacid", 2, ["SC10.7.3"], 1, "var", varset([
  function () {
    return mcq("An antacid tablet relieves heartburn because it",
      "contains a base that neutralizes some of the excess acid in the stomach",
      ["contains an acid that neutralizes some of the excess base in the stomach", "coats the stomach with a layer of oil that acid cannot pass through at all", "removes the stomach's acid entirely, so digestion stops until more is made"],
      "Heartburn is excess stomach acid causing pain. The tablet supplies a base; acid and base neutralize each other, and the excess is reduced, not eliminated. <b>contains a base that neutralizes some of the excess acid in the stomach</b>.", {});
  },
  function () {
    return mcq("Heartburn is the burning feeling caused by stomach acid reaching the esophagus. An antacid works on the cause by",
      "reacting with the acid in a neutralization reaction, lowering its effect",
      ["reacting with the acid in a combustion reaction, lowering its temperature", "diluting the acid with a large volume of water carried inside the tablet", "numbing the esophagus so the acid is still there but cannot be felt at all"],
      "The tablet treats the chemistry, not just the sensation: its base consumes hydrogen ions from the acid in a neutralization reaction. A tablet carries no large volume of water, and numbing would leave the acid untouched. <b>reacting with the acid in a neutralization reaction, lowering its effect</b>.", {});
  },
  function () {
    return mcq("Calcium carbonate is the active ingredient in some antacids because it",
      "is a base that reacts with hydrochloric acid in the stomach",
      ["is an acid that reacts with hydrochloric acid in the stomach", "is a salt that dissolves the food blocking the stomach's exit", "is a metal that lines the stomach wall against further acid"],
      "Calcium carbonate is a base (a carbonate), and stomach acid is hydrochloric acid. Their reaction is the neutralization the tablet is sold for. <b>is a base that reacts with hydrochloric acid in the stomach</b>.", {});
  }
]), ["Heartburn is an acid problem; the tablet brings the opposite kind of substance."]);

E("sci-u2-stse-everyday-neutralization", 2, ["SC10.7.3"], 2, "var", varset([
  function () {
    return mcq("Lemon juice is rubbed on fish to reduce its odour. This works because",
      "the acid in the juice neutralizes the basic compounds that cause the fishy smell",
      ["the acid in the juice covers the basic compounds that cause the fishy smell with a stronger scent", "the base in the juice neutralizes the acidic compounds that cause the fishy smell completely", "the water in the juice washes the basic compounds that cause the fishy smell off the fish"],
      "The fishy-smelling compounds are bases (amines). Lemon juice is acidic, and the acid converts them to salts that do not evaporate into the air, so the smell itself is removed, not masked. <b>the acid in the juice neutralizes the basic compounds that cause the fishy smell</b>.", {});
  },
  function () {
    return mcq("Baking soda kept in a refrigerator absorbs odours because it",
      "neutralizes the acidic gases given off by spoiling food",
      ["neutralizes the basic gases given off by spoiling food", "perfumes the air inside the refrigerator with its own scent", "cools the air inside the refrigerator below the odour point"],
      "Baking soda is a mild base, and many spoilage odours are acidic gases. Neutralizing them removes the odour chemically; the soda has no scent of its own and no cooling effect. <b>neutralizes the acidic gases given off by spoiling food</b>.", {});
  },
  function () {
    return mcq("Toothpaste helps protect teeth during the day because it",
      "is mildly basic, so it neutralizes acids produced by bacteria feeding on sugars",
      ["is mildly acidic, so it neutralizes acids produced by bacteria feeding on sugars", "is mildly basic, so it dissolves the enamel that bacteria are feeding on at the time", "is mildly basic, so it sweetens the breath and bacteria stop feeding on the sugars"],
      "Mouth bacteria turn sugars into acids that attack enamel. A mildly basic toothpaste neutralizes those acids where they form. Dissolving enamel would be damage, not protection. <b>is mildly basic, so it neutralizes acids produced by bacteria feeding on sugars</b>.", {});
  }
]), ["Each case pairs an acid with a base: find which substance plays which role."]);

E("sci-u2-stse-liming", 2, ["SC10.7.3"], 2, "var", varset([
  function () {
    return mcq("Farmers spread lime (calcium carbonate) on acidic soil because the lime",
      "neutralizes excess acid in the soil, raising its pH toward what crops need",
      ["neutralizes excess base in the soil, lowering its pH toward what crops need", "adds acid to the soil in a slow-release form, feeding the crops as it dissolves", "kills the bacteria in the soil, which are the source of the soil's acidity"],
      "Lime is a base applied by the tonne. It reacts with the soil's excess acid, and the pH rises toward the range crops grow in. It does not work by killing bacteria. <b>neutralizes excess acid in the soil, raising its pH toward what crops need</b>.", {});
  },
  function () {
    return mcq("Lakes damaged by acid precipitation are sometimes treated by adding crushed limestone. The treatment works because the limestone",
      "reacts with the acid in the water, raising the lake's pH back toward neutral",
      ["reacts with the base in the water, lowering the lake's pH back toward neutral", "sinks to the bottom and seals the lake bed, so no more acid can enter the water", "feeds the fish directly, so their populations recover before the water changes"],
      "Limestone is calcium carbonate, a base. Spread through an acidic lake it neutralizes the acid in place, and the pH recovers. It neither seals the lake bed nor feeds the fish. <b>reacts with the acid in the water, raising the lake's pH back toward neutral</b>.", {});
  },
  function () {
    return mcq("Acid precipitation forms when sulfur and nitrogen oxides from burning fuels mix with water in the air. Liming an affected lake treats the",
      "effect, by neutralizing acid already in the lake, rather than the cause at the fuel source",
      ["effect, by neutralizing base already in the lake, rather than the cause at the fuel source", "cause, by stopping fuels from being burned anywhere in the region around the lake at all", "cause, by removing the sulfur from fuels before they are burned in power plants nearby"],
      "Liming is a remedy at the receiving end: the acid is neutralized where it landed. The cause, emissions at the source, is untouched by anything added to the lake. <b>effect, by neutralizing acid already in the lake, rather than the cause at the fuel source</b>.", {});
  }
]), ["Lime is a base delivered by the truckload: it treats acidity where the acid already sits."]);

E("sci-u2-stse-ph-control", 2, ["SC10.7.3"], 2, "var", varset([
  function () {
    return mcq("A swimming pool's water is tested and a chemical is added to bring the pH into the safe range. This is an application of neutralization because",
      "an acid or a base is added in small amounts to counter the water's drift away from the target pH",
      ["an acid or a base is added in large amounts to drive the water's pH as far as possible from neutral", "chlorine is added to kill bacteria, and bacteria are the only reason a pool's pH ever changes at all", "the water is drained and replaced whenever the pH drifts, so no chemical adjustment is ever needed"],
      "Pool care is neutralization as routine maintenance: test, then add the opposite kind of substance in a measured amount to bring the pH back to its target range. <b>an acid or a base is added in small amounts to counter the water's drift away from the target pH</b>.", {});
  },
  function () {
    return mcq("Hydroponic growers monitor the pH of their nutrient solution closely because",
      "plants absorb nutrients properly only within a certain pH range, which acids and bases are used to hold",
      ["plants absorb nutrients properly only within a certain pH range, which sunlight alone is used to hold", "the nutrient solution evaporates faster at the wrong pH, which acids and bases are used to prevent", "the roots of the plants produce the pH themselves, which acids and bases are used to measure only"],
      "Nutrient ions are available to roots only in a certain pH window. Growers hold the solution in that window by adding acid or base as it drifts, neutralization used as a control. <b>plants absorb nutrients properly only within a certain pH range, which acids and bases are used to hold</b>.", {});
  },
  function () {
    return mcq("An aquarium keeper adds a small amount of a base after finding the water too acidic for the fish. The keeper is applying the principle that",
      "a base added in controlled amounts neutralizes excess acid and moves the pH upward",
      ["a base added in controlled amounts neutralizes excess acid and moves the pH downward", "any amount of base is safe to add at once, since bases cannot overshoot the target pH", "the pH of aquarium water corrects itself within a day, so the addition was unnecessary"],
      "The dose is small on purpose: neutralize the excess acid and stop near the target. Overshooting is a real risk, which is why the additions are controlled and retested. <b>a base added in controlled amounts neutralizes excess acid and moves the pH upward</b>.", {});
  }
]), ["Holding a pH is neutralization in small doses: counter the drift, in the right direction."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The guide's own household neutralization example: a weak acid tames a basic residue; one distractor inverts acid and base and the rest are false.
// LEVELBASIS: sci-u2-stse-oven-cleaner=the taught weak-acid neutralization of a basic residue (SC10.7.3)
E("sci-u2-stse-oven-cleaner", 2, ["SC10.7.3"], 2, "var", varset([
  function () {
    return mcq("An oven cleaner has a pH of 13. After cleaning, the oven's inside is wiped with vinegar (acetic acid). The vinegar improves the result because it",
      "neutralizes the strongly basic cleaner left on the surface, bringing residues toward a safer pH",
      ["neutralizes the strongly acidic cleaner left on the surface, bringing residues toward a safer pH", "dissolves the metal of the oven's interior slightly, so the cleaner can be rinsed away more easily", "reacts with the cleaner to produce a stronger cleaning agent that finishes the job the cleaner began"],
      "pH 13 is strongly basic, and a basic residue left where food cooks is a hazard. Vinegar's acetic acid neutralizes the residue toward a safer pH. This is the guide's own example of neutralization as a household technology. <b>neutralizes the strongly basic cleaner left on the surface, bringing residues toward a safer pH</b>.", {});
  },
  function () {
    return mcq("A cleaner with pH 13 is wiped up carelessly and the residue is left on a countertop where food is prepared. The chemistry concern is that the residue",
      "is strongly basic and corrosive, and it remains so until it is neutralized or removed",
      ["is strongly acidic and corrosive, and it remains so until it is neutralized or removed", "becomes harmless the moment it dries, because dryness neutralizes bases on any surface", "turns into table salt on contact with air, because carbon dioxide neutralizes all bases"],
      "Drying does not neutralize a base; the residue stays corrosive on the dry surface. Only neutralizing it or physically removing it ends the hazard. <b>is strongly basic and corrosive, and it remains so until it is neutralized or removed</b>.", {});
  },
  function () {
    return mcq("Why is vinegar, a weak acid, a sensible choice for wiping down an oven cleaned with a pH 13 cleaner, rather than a strong acid?",
      "It neutralizes the basic residue gently, without adding the hazards of a strong acid to the surface",
      ["It neutralizes the basic residue completely and instantly, which a strong acid could not do at all", "It leaves the surface slightly basic, which is the condition recommended for cooking food safely", "It reacts with the residue to form a protective coating that prevents the oven from rusting later"],
      "The job is to tame a residue, not to attack it. A weak acid does the neutralization controllably and is itself food-safe; a strong acid would trade one corrosive residue for another. <b>It neutralizes the basic residue gently, without adding the hazards of a strong acid to the surface</b>.", {});
  }
]), ["Start from the pH: 13 is strongly basic, so the wipe-down must supply the opposite, gently."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Each variant is finished by one recalled fact read off the delivered equation: carbon dioxide sits on the product side, or calcium's 2+ charge needs two chloride ions. No procedure is carried out.
// LEVELBASIS: sci-u2-stse-antacid-equation=read one fact off a given equation: product gas, or charge balance (SC10.7.3)
E("sci-u2-stse-antacid-equation", 2, ["SC10.7.3"], 1, "var", varset([
  function () {
    return mcq("An antacid's active ingredient reacts as CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g). In the stomach, this reaction relieves heartburn because",
      "the carbonate consumes hydrogen ions from the stomach acid, producing water and carbon dioxide",
      ["the carbonate consumes hydroxide ions from the stomach acid, producing water and carbon dioxide", "the calcium chloride produced coats the stomach lining, producing a barrier against the acid", "the carbon dioxide produced dilutes the stomach acid, producing relief by simple mixing alone"],
      "Read the equation as the mechanism: carbonate takes the acid's hydrogen ions, and they end up in water, while the carbon leaves as CO2 gas. Stomach acid contains hydrogen ions, not hydroxide ions. <b>the carbonate consumes hydrogen ions from the stomach acid, producing water and carbon dioxide</b>.", {});
  },
  function () {
    return mcq("In the reaction CaCO3(s) + 2HCl(aq) → CaCl2(aq) + H2O(l) + CO2(g), the '2' in front of HCl is there because",
      "two chloride ions are needed to balance the 2+ charge of the calcium ion in CaCl2",
      ["two chloride ions are needed to balance the 1+ charge of the calcium ion in CaCl2", "two hydrogen ions are needed to supply the oxygen atoms in the carbon dioxide formed", "the equation is balanced by doubling every substance that appears on the left side"],
      "Calcium is Ca2+, so its chloride needs two Cl- ions, hence 2HCl. The same 2 also balances the hydrogens for the water formed. Oxygen in the CO2 comes from the carbonate, not from the acid. <b>two chloride ions are needed to balance the 2+ charge of the calcium ion in CaCl2</b>.", {});
  },
  function () {
    return mcq("A student takes two antacid tablets and feels a need to burp afterward. The burping is explained by the reaction because",
      "carbon dioxide gas is a product of the neutralization, and the gas collects in the stomach",
      ["carbon dioxide gas is a reactant of the neutralization, and the gas collects in the stomach", "oxygen gas is a product of the neutralization, and the gas collects in the stomach after eating", "the tablets dissolve without reacting, and the gas collects in the stomach from swallowed air"],
      "The equation's right side includes CO2(g): the neutralization itself generates the gas, which is why antacids can cause burping. The tablets certainly react; that is their purpose. <b>carbon dioxide gas is a product of the neutralization, and the gas collects in the stomach</b>.", {});
  }
]), ["Read the equation as the mechanism: the carbonate takes the acid's hydrogen ions, and a gas leaves."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: sci-u2-cr-identify-solutions closes Unit 2 Test
   2 (4 marks, Level 2). SME-flagged for the
   specialist pass. */

E("sci-u2-cr-identify-solutions", 2, ["SC10.8.4"], 2, "var", varset([
  function () {
    return textq("Identifying three unlabelled solutions (4 marks)\nThree unlabelled solutions are tested and the results are recorded. Solution A: blue litmus paper turns red; pH 2; magnesium ribbon fizzes steadily; the solution conducts electricity well. Solution B: red litmus paper turns blue; pH 12; magnesium ribbon does not fizz; the solution conducts electricity well. Solution C: neither litmus paper changes colour; pH 7; magnesium ribbon does not fizz; the solution does not conduct electricity.\n(a) Identify each solution as an acid, a base or a neutral solution. (3)\n(b) Choose one solution and justify its identification using two pieces of evidence from the results. (1)",
      ["A is an acid, B is a base and C is a neutral solution."],
      "Marking points (4): 1 mark for A identified as an acid; 1 mark for B identified as a base; 1 mark for C identified as a neutral solution; 1 mark for a justification of one identification that uses two pieces of evidence from the table and links both to the correct class. Model answer: (a) A is an acid, B is a base and C is a neutral solution. (b) For example, solution A is an acid because it turns blue litmus red and has a pH of 2, well below 7; its fizzing with magnesium and its conductivity agree. In full, <b>A is an acid, B is a base and C is a neutral solution</b>.", {});
  },
  function () {
    return textq("Identifying three unlabelled solutions (4 marks)\nThree unlabelled solutions are tested and the results are recorded. Solution A: neither litmus paper changes colour; pH 7; magnesium ribbon does not fizz; the solution conducts electricity well. Solution B: blue litmus paper turns red; pH 3; magnesium ribbon fizzes slowly; the solution conducts electricity. Solution C: red litmus paper turns blue; pH 11; magnesium ribbon does not fizz; the solution conducts electricity well.\n(a) Identify each solution as an acid, a base or a neutral solution. (3)\n(b) Choose one solution and justify its identification using two pieces of evidence from the results. (1)",
      ["A is a neutral solution, B is an acid and C is a base."],
      "Marking points (4): 1 mark for A identified as a neutral solution; 1 mark for B identified as an acid; 1 mark for C identified as a base; 1 mark for a justification of one identification that uses two pieces of evidence from the table and links both to the correct class. Model answer: (a) A is a neutral solution, B is an acid and C is a base. (b) For example, solution A is neutral because its pH is 7 and it changes neither litmus paper; it still conducts because it contains dissolved ions, as a salt solution does, so conductivity alone does not make it an acid or a base. In full, <b>A is a neutral solution, B is an acid and C is a base</b>.", {});
  },
  function () {
    return textq("Identifying three unlabelled solutions (4 marks)\nThree unlabelled solutions are tested and the results are recorded. Solution A: red litmus paper turns blue; pH 9; magnesium ribbon does not fizz; the solution conducts electricity. Solution B: neither litmus paper changes colour; pH 7; magnesium ribbon does not fizz; the solution does not conduct electricity. Solution C: blue litmus paper turns red; pH 2; magnesium ribbon fizzes steadily; the solution conducts electricity.\n(a) Identify each solution as an acid, a base or a neutral solution. (3)\n(b) Choose one solution and justify its identification using two pieces of evidence from the results. (1)",
      ["A is a base, B is a neutral solution and C is an acid."],
      "Marking points (4): 1 mark for A identified as a base; 1 mark for B identified as a neutral solution; 1 mark for C identified as an acid; 1 mark for a justification of one identification that uses two pieces of evidence from the table and links both to the correct class. Model answer: (a) A is a base, B is a neutral solution and C is an acid. (b) For example, solution C is an acid because it turns blue litmus red and fizzes with magnesium ribbon as hydrogen gas forms; its pH of 2 agrees. In full, <b>A is a base, B is a neutral solution and C is an acid</b>.", {});
  }
]), ["Acids turn blue litmus red and sit below pH 7; bases turn red litmus blue and sit above pH 7.", "Conductivity alone does not decide the class: salt solutions conduct and stay neutral, while pure water does not conduct."]);

/* ----- bank-u3.js ----- */
// CRMARKS: sci-u3-cr-delivery-trip=3
// CRMARKS: sci-u3-cr-trip=4
// CRMARKS: sci-u3-cr-dtgraph=3
// CRMARKS: sci-u3-cr-vtgraph=3
// CRMARKS: sci-u3-cr-two-leg-journey=4
// CRMARKS: sci-u3-cr-vt-deceleration=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: sci-u3-sigfigs-count=2
// CRMARKS: sci-u3-sigfigs-round=3
// CRMARKS: sci-u3-sigfigs-calc=3
// CRMARKS: sci-u3-accuracy=2
// CRMARKS: sci-u3-units=2
// CRMARKS: sci-u3-avgspeed=3
// CRMARKS: sci-u3-speed-solve=3
// CRMARKS: sci-u3-convert=3
// CRMARKS: sci-u3-scalar-vector=2
// CRMARKS: sci-u3-dist-disp=3
// CRMARKS: sci-u3-avgvelocity=4
// CRMARKS: sci-u3-disp-scenarios=3
// CRMARKS: sci-u3-dt-read=3
// CRMARKS: sci-u3-dt-match=3
// CRMARKS: sci-u3-dt-slope=4
// CRMARKS: sci-u3-dt-story=3
// CRMARKS: sci-u3-dt-instant=4
// CRMARKS: sci-u3-vt-read=3
// CRMARKS: sci-u3-vt-area=4
// CRMARKS: sci-u3-vt-accel=4
// CRMARKS: sci-u3-scale=3
// CRMARKS: sci-u3-accel-calc=3
// CRMARKS: sci-u3-accel-solve=3
// CRMARKS: sci-u3-motion-vocab=2
// CRMARKS: sci-u3-speed-simple=2
// CRMARKS: sci-u3-dt-shapes=2
// CRMARKS: sci-u3-accel-plain=2
// CRMARKS: sci-u3-round-trip=4
// CRMARKS: sci-u3-avg-velocity-table=3
// CRMARKS: sci-u3-vt-segments-calc=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: sci-u3-sigfigs-count=a
// BIMODAL: sci-u3-sigfigs-round=a
// BIMODAL: sci-u3-sigfigs-calc=a
// BIMODAL: sci-u3-accuracy=b
// BIMODAL: sci-u3-units=b
// BIMODAL: sci-u3-avgspeed=a
// BIMODAL: sci-u3-speed-solve=a
// BIMODAL: sci-u3-convert=a
// BIMODAL: sci-u3-scalar-vector=b
// BIMODAL: sci-u3-dist-disp=a
// BIMODAL: sci-u3-avgvelocity=a
// BIMODAL: sci-u3-disp-scenarios=b
// BIMODAL: sci-u3-dt-read=b
// BIMODAL: sci-u3-dt-match=b
// BIMODAL: sci-u3-dt-slope=a
// BIMODAL: sci-u3-dt-story=a
// BIMODAL: sci-u3-dt-instant=a
// BIMODAL: sci-u3-vt-read=b
// BIMODAL: sci-u3-vt-area=a
// BIMODAL: sci-u3-vt-accel=a
// BIMODAL: sci-u3-scale=a
// BIMODAL: sci-u3-accel-calc=a
// BIMODAL: sci-u3-accel-solve=a
// BIMODAL: sci-u3-motion-vocab=b
// BIMODAL: sci-u3-speed-simple=a
// BIMODAL: sci-u3-dt-shapes=a
// BIMODAL: sci-u3-accel-plain=a
// BIMODAL: sci-u3-round-trip=a
// BIMODAL: sci-u3-avg-velocity-table=a
// BIMODAL: sci-u3-vt-segments-calc=a
/* Science 1206 Unit 3: Motion (SC10.8.7 to 8.12). */
/* Appendix A significant figures are enforced: calculation answers carry the fewest sig figs of the measurements used. */

/* ---------- SC10.8.7 Measurement and significant figures ---------- */

var S6_SFNUMS = [
  { s: "0.00450", n: 3, why: "Leading zeros never count; the trailing zero after the 5 counts because a decimal point is present: 4, 5, 0 = 3." },
  { s: "3.060", n: 4, why: "The captive zero between digits counts, and the trailing zero counts (decimal point shown): 3, 0, 6, 0 = 4." },
  { s: "1200", n: 2, why: "With no decimal point shown, trailing zeros do not count: only 1 and 2 = 2 significant figures (as written in this course)." },
  { s: "1200.", n: 4, why: "The decimal point at the end is shown deliberately, so the trailing zeros count: all four digits = 4." },
  { s: "45.0", n: 3, why: "The zero after the decimal counts (decimal point present): 4, 5, 0 = 3." },
  { s: "700", n: 1, why: "No decimal point shown: only the 7 counts = 1 significant figure." },
  { s: "0.0208", n: 3, why: "Leading zeros are placeholders only: 2, 0, 8 count = 3 (the middle zero is captive)." },
  { s: "506.05", n: 5, why: "Every digit counts here: both zeros are captive (trapped between nonzero digits) = 5." },
  { s: "9.80", n: 3, why: "The trailing zero counts because the decimal point is present: 9, 8, 0 = 3." },
  { s: "0.0007", n: 1, why: "All the zeros are leading placeholders: only the 7 counts = 1." }
];
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u3-dist-disp
// CONTEXT: sci-u3-avgvelocity
// CONTEXT: sci-u3-dt-story
// CONTEXT: sci-u3-cr-trip
// CONTEXT: sci-u3-cr-two-leg-journey
E("sci-u3-sigfigs-count", 3, ["SC10.8.7"], 1, "gen", function () {
  var it = s6pick(S6_SFNUMS);
  var opts = [it.n];
  [it.n + 1, it.n - 1, it.n + 2, it.n + 3, it.n - 2].forEach(function (v) { if (v >= 1 && opts.indexOf(v) < 0) opts.push(v); });
  var q = mcq("How many significant figures are in the measurement " + it.s + "?",
    String(it.n), opts.slice(1, 4).map(String),
    it.why + " Rules (Appendix A): nonzero digits always count, captive zeros count, leading zeros never count, trailing zeros count only when a decimal point is shown.",
    { s: it.s, n: it.n });
  return q;
}, ["Count by the rules, not by the number of digits printed: zeros are the whole game."]);

E("sci-u3-sigfigs-round", 3, ["SC10.8.7"], 2, "gen", function () {
  var cases = [
    { v: 4.6735, n: 3 }, { v: 0.02846, n: 2 }, { v: 13.75, n: 3 }, { v: 256.8, n: 2 },
    { v: 0.9046, n: 3 }, { v: 78.345, n: 4 }, { v: 5.096, n: 2 }, { v: 0.006318, n: 3 }
  ];
  var c = s6pick(cases);
  var key = s6roundSF(c.v, c.n);
  var ds = s6dis(key, [s6roundSF(c.v, c.n + 1), s6roundSF(c.v, Math.max(1, c.n - 1)), String(Math.round(c.v * 100) / 100), s6sf(c.v * 1.05, c.n), String(c.v)], 3);
  return mcq("Round " + c.v + " to " + c.n + " significant figures.",
    key, ds,
    "Keep the first " + c.n + " significant digit(s) and look at the next digit to decide rounding: " + c.v + " becomes " + key + ". Rounding to a number of decimal places instead is a different instruction, and keeping an extra digit overstates the precision.",
    { v: c.v, n: c.n, key: key });
}, ["Significant figures count digits from the first nonzero digit, wherever the decimal point sits."]);

E("sci-u3-sigfigs-calc", 3, ["SC10.8.7"], 2, "gen", function () {
  var aS = s6pick(["12.5", "8.40", "25.0", "3.60", "120", "6.25"]);
  var bS = s6pick(["4.0", "2.50", "0.80", "15.0", "9.6"]);
  var a = parseFloat(aS), b = parseFloat(bS);
  var sfA = s6countSF(aS), sfB = s6countSF(bS);
  var sf = Math.min(sfA, sfB);
  var prod = a * b;
  var key = s6sf(prod, sf);
  var ds = s6dis(key, [s6sf(prod, sf + 1), String(Math.round(prod * 1000) / 1000), s6sf(prod, Math.max(1, sf - 1)), s6sf(prod * 1.5, sf), s6sf(a / b, sf), s6sf(prod * 1.2, sf), s6sf(prod * 0.85, sf), s6sf(prod + 2, sf)], 3);
  return mcq("A student calculates " + aS + " x " + bS + ". What is the product, reported to the correct number of significant figures?",
    key, ds,
    "Multiplication rule: the answer carries the same number of significant figures as the measurement with the fewest. " + aS + " has " + sfA + " and " + bS + " has " + sfB + ", so report " + sf + ": the raw product " + (Math.round(prod * 1000) / 1000) + " is reported as " + key + ". Writing more digits claims precision the measurements never had.",
    { a: a, b: b, sf: sf, key: key });
}, ["The weakest measurement sets the precision of every answer built from it."]);

E("sci-u3-accuracy", 3, ["SC10.8.7"], 1, "var", varset([
  function () {
    var q = mcq("A set of darts all land in a tight cluster, but the cluster is well to the left of the bullseye. The throws are",
      "precise but not accurate: they agree with each other but miss the true target",
      ["accurate but not precise: the tight cluster proves the aim was true and steady", "both accurate and precise: a tight cluster is what careful throwing always produces", "neither accurate nor precise: the cluster misses, so the throws count as neither one"],
      "Accuracy is closeness to the true value; precision is closeness of results to each other. A tight cluster off target is the textbook picture of precision without accuracy, usually a systematic error (aim or equipment) behind it.", {});
    q.figure = s6TargetSVG(-2.3, 0.3, 0.45);
    return q;
  },
  function () {
    return mcq("Four students time the same pendulum swing as 1.48 s, 1.50 s, 1.49 s and 1.49 s. The teacher's photogate reads 1.49 s. Their results are",
      "both accurate (centred on the true value) and precise (tightly clustered)",
      ["precise but not accurate, because hand timing can never match a photogate", "accurate in spread but imprecise: the readings are too far apart to be precise", "neither accurate nor precise: readings that differ cannot show either quality"],
      "The readings cluster tightly (precision) around the accepted value (accuracy). Both qualities can be judged from the same data set: compare the spread for precision, compare the centre to the true value for accuracy.", {});
  },
  function () {
    return mcq("A balance reads 0.3 g with nothing on the pan, and every mass measured afterward is 0.3 g too heavy. This is",
      "a systematic error: it shifts every reading the same way and destroys accuracy while precision can stay high",
      ["a random error: it scatters readings unpredictably, higher one time and lower the next, with no fixed pattern", "a parallax error: it comes from viewing a scale from an angle instead of straight on, at eye level", "not an error at all if the readings are consistent, even though the balance was never re-zeroed first"],
      "A zero error repeats identically, which is the mark of a systematic error. Re-zeroing (taring) the balance removes it. Random errors scatter both ways and cannot be corrected by a single adjustment.", {});
  },
  function () {
    return mcq("Reading a liquid level in a graduated cylinder from an angle, instead of at eye level with the meniscus, produces",
      "a parallax error, which can be avoided by always reading at eye level",
      ["a zero error in the cylinder's scale, printed into the glass at the factory", "no error, because the viewing angle cancels out if you read it the same way", "a change in the liquid's actual volume caused by the viewing angle"],
      "Parallax is the apparent shift from viewing position: the meniscus lines up against different scale marks from different heights. Eye level, bottom of the meniscus, every time, removes the error at its source.", {});
  }
]), ["Accuracy is about the truth; precision is about agreement. Both are judged differently, and each error type has its own fix."]);

E("sci-u3-units", 3, ["SC10.8.7"], 1, "var", varset([
  function () {
    return mcq("Which set lists the correct SI units for displacement, time, velocity and acceleration?",
      "metre (m), second (s), metre per second (m/s), metre per second squared (m/s²)",
      ["kilometre (km), hour (h), kilometre per hour (km/h), metre (m)", "metre (m), second (s), metre (m), second (s)", "centimetre (cm), minute (min), metre per second (m/s), metre per second (m/s)"],
      "Build units from the formulas: velocity is metres divided by seconds, acceleration is (m/s) divided by seconds, giving m/s². Calculations in this unit use metres and seconds so answers come out in these units directly.", {});
  },
  function () {
    return mcq("A measurement is recorded as '12.5' with no unit. The record is incomplete because",
      "a measurement is a number plus a unit: 12.5 m, 12.5 s and 12.5 m/s are entirely different quantities",
      ["numbers over 10 require two units, one for the tens place and one for the ones place in the value", "the teacher prefers fractions, so a decimal value like this one is not an acceptable record", "12.5 has too many significant figures, so the record fails for that reason alone, unit or no unit"],
      "Values and units travel together. Dropping the unit destroys the information: nobody downstream can tell a distance from a time from a speed, and any calculation using it is meaningless.", {});
  }
]), ["Never let a number travel without its unit."]);

/* ---------- SC10.8.7 and 8.8 Speed, velocity, displacement ---------- */

E("sci-u3-avgspeed", 3, ["SC10.8.7"], 2, "gen", function () {
  var sc = [
    { who: "A cyclist rides", dUnit: "m" }, { who: "A delivery van travels", dUnit: "m" },
    { who: "A swimmer completes laps totalling", dUnit: "m" }, { who: "A hiker walks", dUnit: "m" }
  ];
  var it = s6pick(sc);
  var t = s6pick([8.0, 10.0, 12.5, 20.0, 25.0, 40.0]);
  var v = s6pick([3.2, 4.5, 5.0, 6.4, 8.0, 9.5, 12.0]);
  var d = Math.round(v * t * 10) / 10;
  var dStr = Number.isInteger(d) ? d.toFixed(1) : String(d);
  var sf = Math.min(s6countSF(dStr), s6countSF(t.toFixed(1)));
  var key = s6sf(d / t, sf);
  var ds = s6dis(key, [s6sf(t / d * 100, sf), s6sf(d / t, sf + 1), s6sf(d + t, sf), s6sf(d / t * 2, sf), s6sf(d - t, sf)], 3).map(function (x) { return x + " m/s"; });
  return mcq(it.who + " " + dStr + " m in " + t.toFixed(1) + " s at a steady average rate. The average speed is",
    key + " m/s", ds,
    "Average speed = total distance / total time = " + dStr + " m / " + t.toFixed(1) + " s = " + key + " m/s, reported to " + sf + " significant figures (the fewest in the data). Dividing the wrong way, or keeping extra digits, misstates the result.",
    { d: d, t: t, key: key });
}, ["Speed is distance over time. Check the direction of the division with the units: metres per second can only come from m / s."]);

E("sci-u3-speed-solve", 3, ["SC10.8.7", "SC10.8.8"], 2, "gen", function () {
  var mode = s6pick(["findD", "findT"]);
  var v = s6pick([6.0, 7.5, 9.0, 11.0, 14.0]);
  var t = s6pick([12.0, 15.0, 18.0, 24.0, 30.0]);
  var d = v * t;
  var sf = Math.min(s6countSF(v.toFixed(1)), s6countSF(t.toFixed(1)));
  if (mode === "findD") {
    var key = s6sf(d, sf);
    return mcq("A snowmobile travels at an average velocity of " + v.toFixed(1) + " m/s [east] for " + t.toFixed(1) + " s. How far does it travel?",
      key + " m", s6dis(key, [s6sf(v / t * 100, sf), s6sf(d, sf + 1), s6sf(t / v * 10, sf), s6sf(d / 2, sf), s6sf(d + v, sf)], 3).map(function (x) { return x + " m"; }),
      "Rearrange v = d/t to d = v x t = " + v.toFixed(1) + " x " + t.toFixed(1) + " = " + key + " m. Rearranging before substituting keeps the relationship straight.",
      { mode: mode, key: key });
  }
  var key2 = s6sf(d / v, sf);
  return mcq("A boat must travel " + s6sf(d, sf) + " m across a harbour at an average speed of " + v.toFixed(1) + " m/s. How long does the crossing take?",
    key2 + " s", s6dis(key2, [s6sf(d * v / 100, sf), s6sf(v / d * 1000, sf), s6sf(d / v, sf + 1), s6sf(d / v * 2, sf), s6sf(t + v, sf)], 3).map(function (x) { return x + " s"; }),
    "Rearrange v = d/t to t = d/v = " + s6sf(d, sf) + " / " + v.toFixed(1) + " = " + key2 + " s. The seconds land in the answer's unit only when distance is divided by speed.",
    { mode: mode, key: key2 });
}, ["One formula, three shapes: v = d/t, d = vt, t = d/v. Pick by the unknown."]);

E("sci-u3-convert", 3, ["SC10.8.7", "SC10.8.8"], 2, "gen", function () {
  var mode = s6pick(["toMS", "toKMH"]);
  if (mode === "toMS") {
    var kmh = s6pick([36, 54, 72, 90, 108, 27, 45]);
    var ms = kmh / 3.6;
    var key = s6sf(ms, 2) + " m/s";
    var ds = [s6sf(kmh * 3.6, 3) + " m/s", s6sf(kmh / 10, 2) + " m/s", s6sf(ms, 3) + " m/s"];
    return mcq("Convert " + kmh + " km/h to metres per second.",
      key, ds,
      "Divide by 3.6 (because 1 m/s = 3.6 km/h): " + kmh + " / 3.6 = " + s6sf(ms, 2) + " m/s. Multiplying by 3.6 converts the other direction and is the classic slip; sanity check: the m/s value is always the smaller number.",
      { kmh: kmh, key: key, shape: "kmh-to-ms" });
  }
  var v = s6pick([5.0, 8.0, 12.5, 15.0, 20.0, 25.0]);
  var k2 = v * 3.6;
  var sf = s6countSF(v);
  var key2 = s6sf(k2, sf) + " km/h";
  return mcq("Convert " + v.toFixed(1) + " m/s to kilometres per hour.",
    key2, [s6sf(v / 3.6, sf) + " km/h", s6sf(k2, sf + 1) + " km/h", s6sf(v * 36, sf) + " km/h"],
    "Multiply by 3.6: " + v.toFixed(1) + " x 3.6 = " + key2 + ". The km/h value is always the larger number, a quick check on the direction of the conversion.",
    { v: v, key: key2, shape: "ms-to-kmh" });
}, ["km/h to m/s: divide by 3.6. m/s to km/h: multiply by 3.6. The m/s number is always smaller."]);

E("sci-u3-scalar-vector", 3, ["SC10.8.8"], 1, "var", varset([
  function () {
    return mcq("Which list contains only vector quantities?",
      "Displacement, velocity, acceleration: each needs a magnitude and a direction",
      ["Distance, speed, time: each is a motion quantity measured along the path taken", "Displacement, speed, mass: displacement alone carries the direction this list requires", "Velocity, distance, temperature: velocity and distance both describe the motion itself"],
      "Vectors carry direction: 5 m [east] is a displacement, while 5 m alone is a distance (scalar). Speed is the scalar partner of velocity; distance pairs with displacement; time, mass and temperature are scalars.", {});
  },
  function () {
    return mcq("A student records a measurement as '24 m/s [north]'. Because it includes a direction, this quantity is the",
      "velocity (a vector), not the speed",
      ["speed (a scalar), not a vector", "distance travelled along the route", "acceleration for the whole trip"],
      "The bracketed direction is the giveaway: speed plus direction is velocity. The same value without the direction (24 m/s) would be reported as speed.", {});
  },
  function () {
    return mcq("Which measurement is a scalar quantity?",
      "A temperature of -4 °C: it has size but no direction",
      ["A displacement of 300 m [west] from the start", "A velocity of 12 m/s [downstream] in the river", "An acceleration of 2.0 m/s² [south] at the start"],
      "Negative is not a direction: -4 °C is a position on a temperature scale, not a heading in space. The other three each state a direction explicitly, which makes them vectors. (In one-dimensional motion a sign can stand in for direction, but a temperature sign is just above or below zero.)", {});
  }
]), ["Direction present means vector. Learn the pairs: distance/displacement, speed/velocity."]);

E("sci-u3-dist-disp", 3, ["SC10.8.8"], 2, "gen", function () {
  var mode = s6pick(["back1d", "perp"]);
  if (mode === "back1d") {
    var out = s6pick([120, 150, 200, 240, 300]);
    var back = s6pick([40, 50, 60, 80, 90]);
    var dist = out + back, disp = out - back;
    var ask = s6pick(["distance", "displacement"]);
    var figD = s6PathLineSVG([{ len: out, dir: 1, label: out + " m east" }, { len: back, dir: -1, label: back + " m west" }]);
    if (ask === "distance") {
      var q1 = mcq("A dog runs " + out + " m east along a beach, then turns and runs " + back + " m back west. What total distance did the dog travel?",
        dist + " m", [disp + " m", out + " m", (dist + 20) + " m"],
        "Distance adds every leg, direction ignored: " + out + " + " + back + " = " + dist + " m. The " + disp + " m option is the displacement, a different quantity.", { mode: mode, ask: ask, shape: "line-" + ask });
      q1.figure = figD;
      return q1;
    }
    var q2 = mcq("A dog runs " + out + " m east along a beach, then turns and runs " + back + " m back west. What is the dog's displacement?",
      disp + " m [east]", [dist + " m [east]", back + " m [west]", disp + " m"],
      "Displacement is finish minus start, with direction: " + out + " east - " + back + " west = " + disp + " m [east]. Total path length (" + dist + " m) is the distance, and a displacement answer without a direction is incomplete.", { mode: mode, ask: ask, shape: "line-" + ask });
    q2.figure = figD;
    return q2;
  }
  var tri = s6pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]);
  var k = s6pick([10, 20, 25]);
  var a = tri[0] * k, b = tri[1] * k, c = tri[2] * k;
  var q3 = mcq("A hiker walks " + a + " m north, then " + b + " m east. What is the magnitude of the hiker's displacement from the start?",
    c + " m", [(a + b) + " m", Math.abs(a - b) + " m", (c + k) + " m"],
    "The two legs are perpendicular, so the displacement is the hypotenuse: sqrt(" + a + "² + " + b + "²) = sqrt(" + (a * a + b * b) + ") = " + c + " m. Adding the legs (" + (a + b) + " m) gives the distance walked, not the straight-line displacement.", { a: a, b: b, c: c, shape: "perpendicular" });
  q3.figure = s6PathPerpSVG(a, b, a + " m north", b + " m east");
  return q3;
}, ["Distance counts the path; displacement measures the gap between start and finish, direction included."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Total displacement over total time for two legs, with the standard traps (average speed, averaging the leg velocities) as distractors; the taught two-step routine for SC10.8.8.
// LEVELBASIS: sci-u3-avgvelocity=two-leg average velocity from total displacement and time (SC10.8.8)
E("sci-u3-avgvelocity", 3, ["SC10.8.8"], 2, "gen", function () {
  var legs = [
    { d: 300, t: 60, dir: 1 }, { d: 100, t: 50, dir: -1 }
  ];
  var disp = 200, tTot = 110, dist = 400;
  var keyV = s6sf(disp / tTot, 2);
  var avgSpd = s6sf(dist / tTot, 2);
  var legAvg = s6sf((300 / 60 + 100 / 50) / 2, 2);
  var q = mcq("A delivery driver goes 300 m east in 60 s, then 100 m west in 50 s. What is the driver's average velocity for the whole trip?",
    keyV + " m/s [east]", [avgSpd + " m/s [east]", legAvg + " m/s [east]", s6sf(disp / 60, 2) + " m/s [east]"],
    "Average velocity = total displacement / total time. Displacement = 300 - 100 = 200 m [east]; time = 110 s; 200/110 = " + keyV + " m/s [east]. The " + avgSpd + " option is the average speed (uses the 400 m path), and averaging the two leg velocities ignores that the legs took different times.", { keyV: keyV });
  q.figure = s6PathLineSVG([{ len: legs[0].d, dir: 1, label: legs[0].d + " m east" }, { len: legs[1].d, dir: -1, label: legs[1].d + " m west" }]);
  return q;
}, ["Average velocity divides total displacement by total time. Never average the leg velocities directly."]);

E("sci-u3-disp-scenarios", 3, ["SC10.8.8"], 2, "var", varset([
  function () {
    return mcq("An elevator rises 24 m, stops, then descends 9 m to a floor. A passenger's displacement from the start is",
      "15 m [up]", ["33 m [up]", "9 m [down]", "24 m [up]"],
      "Displacement tracks the endpoints only: +24 - 9 = +15 m, so 15 m [up]. The path length was 33 m, which is the distance, not the displacement.", {});
  },
  function () {
    return mcq("A swimmer completes a full lap in a 50 m pool and finishes at the starting wall. Her displacement for the lap is",
      "0 m: she ends where she started",
      ["100 m: the full distance she swam", "50 m: one length of the pool", "200 m: two laps' worth of distance"],
      "Out 50 m and back 50 m returns her to the start, so displacement is zero even though she swam 100 m of distance. Zero displacement with nonzero distance is the signature of any closed loop.", {});
  },
  function () {
    return mcq("A car travels around a roundabout and exits on the same street it entered, heading back the way it came. At the moment it completes the circle, its displacement from entry is",
      "zero, because it is back at its starting position (its distance travelled is the circumference)",
      ["equal to the circumference of the roundabout, because the car travelled that full distance around", "equal to the diameter of the roundabout, because the car ends up across the circle from its entry", "impossible to state without the car's speed, because displacement is calculated from speed and time"],
      "Displacement depends only on start and end positions. Same position means zero displacement, however long and curvy the path between them was.", {});
  }
]), ["If the finish is the start, the displacement is zero, whatever the odometer says."]);

/* ---------- SC10.8.9 Position-time graphs ---------- */

function s6dtGraph(segs, title) {
  var pts = [[0, segs[0].from]];
  var t = 0;
  segs.forEach(function (s) { t += s.dur; pts.push([t, s.to]); });
  var yMax = Math.max.apply(null, pts.map(function (p) { return p[1]; })) + 10;
  return dataGraphSVG({ xMax: t, yMax: yMax, xStep: graphNiceStep(t), yStep: graphNiceStep(yMax), xLab: "time (s)", yLab: "position (m)", lines: [{ pts: pts, col: S6_INK }] });
}
E("sci-u3-dt-read", 3, ["SC10.8.9"], 2, "gen", function () {
  var segs = [
    { from: 0, to: 30, dur: 10 },
    { from: 30, to: 30, dur: 10 },
    { from: 30, to: 10, dur: 10 }
  ];
  var fig = s6dtGraph(segs);
  var mode = s6pick(["stopped", "speed1", "speed3"]);
  var q;
  if (mode === "stopped") {
    q = mcq("The graph shows a cyclist's position over 30 s. Between 10 s and 20 s the cyclist is",
      "stopped: the position stays at 30 m, so the slope (velocity) is zero",
      ["moving at a constant 3.0 m/s, the same speed as the first section of the ride", "returning toward the start at the same steady speed as the ride out", "speeding up steadily as the line continues across the graph"],
      "A flat section on a position-time graph means position is not changing: velocity is the slope, and the slope here is 0. The cyclist rides out for 10 s, rests for 10 s, then rides partway back.", { mode: mode });
  } else if (mode === "speed1") {
    q = mcq("Using the graph, the cyclist's velocity during the first 10 s is",
      "3.0 m/s", ["30 m/s", "0.33 m/s", "10 m/s"],
      "Velocity is the slope: (30 - 0) m / (10 - 0) s = 3.0 m/s. Reading the final position (30) alone, or inverting the division, are the two standard errors this question traps.", { mode: mode });
  } else {
    q = mcq("During the last 10 s of the graph, the cyclist's velocity is",
      "-2.0 m/s: the position falls from 30 m to 10 m, and the negative sign shows motion back toward the start",
      ["2.0 m/s: the speed value is right but the direction back toward the start is ignored, so the sign is lost", "-20 m/s: the total drop in position is used as the velocity, without dividing by the 10 s it took", "0 m/s: the cyclist is treated as stopped because this section follows the flat middle section"],
      "Slope = (10 - 30) / 10 = -2.0 m/s. On a position-time graph the sign of the slope is the direction of travel: negative here means heading back toward the reference point.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["On a position-time graph, slope is velocity: rise over run, sign included."]);

E("sci-u3-dt-match", 3, ["SC10.8.9"], 2, "gen", function () {
  var lines = [
    { pts: [[0, 0], [10, 40]], col: S6_INK, label: "P", labelPt: [9, 42] },
    { pts: [[0, 0], [10, 15]], col: S6_ACC, label: "Q", labelPt: [9, 11] },
    { pts: [[0, 30], [10, 30]], col: S6_ALT, label: "R", labelPt: [9, 33] }
  ];
  var fig = dataGraphSVG({ xMax: 10, yMax: 50, xStep: 2, yStep: 10, xLab: "time (s)", yLab: "position (m)", lines: lines });
  var mode = s6pick(["fastest", "still", "startahead"]);
  var q;
  if (mode === "fastest") {
    q = mcq("Three objects' motions are graphed. Which line shows the fastest constant velocity?",
      "P: it has the steepest slope, covering 40 m in 10 s (4.0 m/s)",
      ["Q: it stays lowest on the graph", "R: it is already farthest from the start", "All three are equal because the lines are all straight"],
      "Steepness is speed on this graph type. P's slope is 4.0 m/s, Q's is 1.5 m/s, and R is flat (stopped). Starting position (R's head start) says nothing about speed.", { mode: mode });
  } else if (mode === "still") {
    q = mcq("Which line shows an object that is not moving?",
      "R: its position stays at 30 m for the whole 10 s",
      ["P: it ends farthest along", "Q: it moves the least distance", "None: every line on a motion graph shows movement"],
      "No change in position means no motion: R's flat line is a stopped object that started 30 m from the reference point. Q moves slowly but genuinely (15 m in 10 s).", { mode: mode });
  } else {
    q = mcq("Which object started farthest from the reference point?",
      "R: its line begins at 30 m at t = 0",
      ["P: its line ends highest", "Q: its line is in the middle", "They all started together at the origin"],
      "Starting position is read where the line meets the position axis (t = 0): R begins at 30 m, while P and Q both begin at 0. Where a line ends tells you the final position, not the start.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["Read three things separately: intercept is the start, slope is the velocity, flat means stopped."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. The stem names the move (velocity from the slope) and prints both marked points' coordinates; one application of rise over run finishes the item, and the figure carries nothing the stem has not already given.
// LEVELBASIS: sci-u3-dt-slope=one slope computation from two coordinates printed in the stem (SC10.8.9)
E("sci-u3-dt-slope", 3, ["SC10.8.9"], 1, "gen", function () {
  var v = s6pick([1.5, 2.0, 2.5, 4.0, 5.0]);
  var t1 = s6pick([4, 5, 6]);
  var t2 = t1 + s6pick([8, 10, 12]);
  var d1 = v * t1, d2 = v * t2;
  var pts = [[0, 0], [t1, d1], [t2, d2]];
  var fig = dataGraphSVG({ xMax: t2 + 2, yMax: d2 + 10, xStep: graphNiceStep(t2 + 2), yStep: graphNiceStep(d2 + 10), xLab: "time (s)", yLab: "position (m)", lines: [{ pts: pts, col: S6_INK }], dots: pts });
  var key = s6sf(v, 2);
  var q = mcq("A student's steady walk is graphed. Calculate the student's velocity from the slope between the marked points (" + t1 + " s, " + d1 + " m) and (" + t2 + " s, " + d2 + " m).",
    key + " m/s", [s6sf(1 / v, 2) + " m/s", s6sf(d2 / t2 === v ? v * 2 : d2 / t2, 2) + " m/s", s6sf(d2 - d1, 2) + " m/s"],
    "Slope = rise/run = (" + d2 + " - " + d1 + ") m / (" + t2 + " - " + t1 + ") s = " + (d2 - d1) + " / " + (t2 - t1) + " = " + key + " m/s. Use the changes between the two points, not a single point's values, and never flip the division.",
    { v: v, key: key });
  q.figure = fig;
  return q;
}, ["Pick two points on the line, subtract in the same order top and bottom, then divide."]);

/* Tranche 5 (Nov 2026): story-to-graph matching. Four position-time
   panels, one per option; the distractors are plausible wrong graphs
   (wrong slope direction, a flat segment that is not in the story, a
   return that stops short or goes too far). */
/* The scenarios are dealt as fixed variants with fixed panel layouts
   (Nov 19, 2026 fix). As a generator re-rolling four stories with
   shuffled panels, the same story could be dealt twice on one paper
   under a different key letter: the composer's duplicate check reads
   prompt plus correct answer, and the letter changed with the shuffle
   while the prompt did not. A fixed variant re-deals identically in
   prompt, figure and answer, so it cannot repeat on a paper. Two
   scenarios (ferry, elevator) were added with the fix, taking the
   set to six. */
var S6_STORY_SCENARIOS = [
  { name: "mailbox", keyIdx: 1,
    story: "Leah walks from her house to the community mailbox at a steady pace, stops to chat with a neighbour for a while, then walks back home at the same steady pace.",
    panels: [
      [[0, 0], [4, 8], [7, 8], [11, 3]],
      [[0, 0], [4, 8], [7, 8], [11, 0]],
      [[0, 0], [4, 8], [7, 8], [11, 10]],
      [[0, 0], [1, 0.7], [2, 2.1], [3, 4.3], [4, 8], [7, 8], [11, 0]]
    ],
    explain: "The position rises steadily (a steady pace away from home), stays flat while she chats (her position is not changing), then falls steadily back to zero (home again, at the same pace). A graph that rises after the flat part has her walking farther away instead of turning home; one whose fall stops above zero has her not getting home; a curved first part has her speeding up instead of keeping a steady pace." },
  { name: "cyclist", keyIdx: 2,
    story: "A cyclist rides away from the trailhead quickly, then turns around and rides back to the trailhead more slowly.",
    panels: [
      [[0, 0], [8, 9], [11, 0]],
      [[0, 0], [3, 9], [6, 9], [11, 0]],
      [[0, 0], [3, 9], [11, 0]],
      [[0, 0], [5.5, 9], [11, 0]]
    ],
    explain: "The steep rise is the fast ride out, and the longer, gentler fall is the slower ride back to position zero, the trailhead. A graph with a flat top adds a rest stop that never happens; one with equal slopes makes the two speeds the same; one with a gentle rise and a steep fall swaps the fast and slow legs." },
  { name: "bus", keyIdx: 0,
    story: "A Metrobus leaves the depot, drives at a steady speed, stops at a bus stop, then drives on at a steady speed in the same direction.",
    panels: [
      [[0, 0], [4, 6], [6, 6], [11, 10]],
      [[0, 0], [4, 6], [6, 6], [11, 0]],
      [[0, 0], [11, 9]],
      [[0, 4], [5, 8], [7, 8], [11, 10]]
    ],
    explain: "The graph rises, goes flat for the stop, then rises again: the bus keeps going the same way. A graph that falls after the flat part brings the bus back toward the depot; a single straight rise has no stop at all; a graph that starts above zero has the bus starting partway along its route instead of at the depot." },
  { name: "lunch", keyIdx: 3,
    story: "Noah walks away from home toward school at a steady pace, realizes he forgot his lunch, walks partway back, then turns and walks on to school.",
    panels: [
      [[0, 0], [4, 7], [7, 0], [11, 10]],
      [[0, 0], [4, 7], [6, 7], [11, 10]],
      [[0, 0], [4, 7], [11, 10]],
      [[0, 0], [4, 7], [6, 4], [11, 10]]
    ],
    explain: "The graph rises (walking away), falls partway (coming back for the lunch, but not all the way home), then rises again to the finish (on to school). A graph that falls to zero has him going all the way home first; a flat middle has him stopping instead of turning back; a graph that only rises leaves out the trip back entirely." },
  { name: "ferry", keyIdx: 1,
    story: "A ferry leaves the dock and crosses to an island at a steady speed, waits at the island while passengers board, then returns to the dock at a slower steady speed.",
    panels: [
      [[0, 0], [5, 10], [7, 10], [10, 0]],
      [[0, 0], [5, 10], [7, 10], [12, 0]],
      [[0, 0], [5, 10], [12, 0]],
      [[0, 0], [5, 10], [7, 10], [12, 4]]
    ],
    explain: "The graph rises steadily (the crossing), stays flat while passengers board (the ferry is not moving), then falls steadily but more gently back to zero (the slower return to the dock). A steeper fall has the ferry coming back faster than it crossed; a graph with no flat part leaves out the wait at the island; a fall that stops above zero has the ferry failing to reach the dock." },
  { name: "elevator", keyIdx: 2,
    story: "An elevator starts at the ground floor of a building, rises at a steady speed to the top floor, pauses there, then descends at a steady speed and stops partway down, at a middle floor.",
    panels: [
      [[0, 0], [4, 9], [6, 9], [10, 0]],
      [[0, 0], [2, 3], [4, 9], [6, 9], [9, 5]],
      [[0, 0], [4, 9], [6, 9], [9, 5]],
      [[0, 0], [4, 9], [9, 5]]
    ],
    explain: "The graph rises steadily (the ride up), goes flat for the pause at the top, then falls steadily and levels off above zero, because the elevator stops at a middle floor, not at the ground floor. A fall to zero has it returning to the ground floor; an uneven rise has it changing speed on the way up; a graph with no flat part leaves out the pause." }
];
function s6storyQ(sc) {
  var letter = "ABCD"[sc.keyIdx];
  var ds = ["A", "B", "C", "D"].filter(function (L) { return L !== letter; }).map(function (L) { return "Graph " + L; });
  var q = mcq(sc.story + " Which graph shows this trip?", "Graph " + letter, ds, sc.explain, { sc: sc.name });
  q.figure = s6StoryPanelsSVG(sc.panels.map(function (pts) { return { pts: pts }; }));
  return q;
}
E("sci-u3-dt-story", 3, ["SC10.8.9"], 2, "var", varset(S6_STORY_SCENARIOS.map(function (sc) {
  return function () { return s6storyQ(sc); };
})), ["Read the story in pieces: each piece of the trip is one segment of the graph."]);

/* ---------- SC10.8.10 Instantaneous vs average ---------- */

E("sci-u3-inst-avg", 3, ["SC10.8.10"], 2, "var", varset([
  function () {
    return mcq("A car's speedometer reads 62 km/h at the instant it passes a sign. That reading is the car's",
      "instantaneous speed: its speed at that one moment",
      ["average speed for the whole trip up to that sign", "average velocity for the whole trip up to that sign", "acceleration at the sign as the car passes it"],
      "A speedometer reports the moment-by-moment speed, not any trip average. Average values are computed afterward from totals (total distance over total time) and can differ a lot from what the needle showed at any instant.", {});
  },
  function () {
    return mcq("A bus completes a route with an average velocity of 8.0 m/s [east]. Which statement must be true?",
      "Its displacement divided by its travel time equals 8.0 m/s [east]; its speedometer may have read many different values along the way",
      ["Its speedometer read exactly 8.0 m/s at every moment, because an average velocity must hold at each instant", "It never stopped during the route, because any stop would make an average velocity in one direction impossible", "Its instantaneous velocity was 8.0 m/s [east] at the midpoint, because the average must equal the value halfway"],
      "An average is a totals statement, not a moment-by-moment claim: stops, starts and speed changes all fold into it. Only the ratio of total displacement to total time is fixed by the average.", {});
  },
  function () {
    return mcq("On a position-time graph, the instantaneous velocity at a point on a CURVED line is found from",
      "the slope of the tangent line drawn touching the curve at that point",
      ["the slope of the line from the origin to that point", "the position value at that point divided by the total trip time", "the steepest slope anywhere on the curve"],
      "A curve's slope changes from point to point, so each point has its own tangent. The origin-to-point line gives the average velocity up to that moment, a useful number, but a different one.", {});
  }
]), ["Instantaneous is a moment; average is a summary. The speedometer shows the first, the trip totals give the second."]);

/* The prompt states the tangent point's position as well as its time
   (Nov 19, 2026 fix): with t0 alone in the text, two draws sharing
   t0 but not a repeated the prompt word for word under different
   keys, and both could be dealt onto one paper. Every (a, t0) pair
   gives a different position, so stating it makes each draw's prompt
   distinct. */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The tangent is drawn and its slope must be read from the graph; the distractors are the taught wrong turns (whole-graph average, d over t at the point). A genuine simple-graph read, Webb DOK 2.
// LEVELBASIS: sci-u3-dt-instant=read instantaneous velocity as the tangent's slope (SC10.8.10)
E("sci-u3-dt-instant", 3, ["SC10.8.10"], 2, "gen", function () {
  var a = s6pick([0.40, 0.50, 0.60, 0.80]);
  var t0 = s6pick([4, 6]);
  var T = 10;
  var dmax = 0.5 * a * T * T;
  var slope = a * t0;
  var d0 = 0.5 * a * t0 * t0;
  var tx1 = Math.max(0, t0 - 2.5), tx2 = Math.min(T, t0 + 2.5);
  var ty1 = d0 + slope * (tx1 - t0), ty2 = d0 + slope * (tx2 - t0);
  var yM = Math.ceil(dmax) + 4;
  var fig = dataGraphSVG({ xMax: T, yMax: yM, xStep: 2, yStep: graphNiceStep(yM), xLab: "time (s)", yLab: "position (m)",
    lines: [
      { fn: function (x) { return 0.5 * a * x * x; }, col: S6_INK },
      { pts: [[tx1, ty1], [tx2, ty2]], col: S6_ALT }
    ], dots: [[t0, d0]] });
  var key = s6sf(slope, 2);
  var avg = s6sf(dmax / T, 2);
  var half = s6sf(slope / 2, 2);
  var d0txt = (Math.round(d0 * 10) / 10).toFixed(1);
  var q = mcq("A cart accelerating from rest follows the curved position-time graph shown. The straight line is the tangent at t = " + t0 + " s, where the cart's position is " + d0txt + " m. The cart's instantaneous velocity at t = " + t0 + " s is",
    key + " m/s", s6dis(key, [avg, half, s6sf(d0, 2), s6sf(slope * 1.5, 2)], 3).map(function (x) { return x + " m/s"; }),
    "Instantaneous velocity is the tangent's slope. The tangent rises " + s6sf(slope * 5, 2) + " m over its 5 s span, giving " + key + " m/s. The " + avg + " m/s option is the average velocity over the whole 10 s, and " + half + " m/s comes from d/t at the point itself, neither of which is the tangent slope.",
    { a: a, t0: t0, key: key });
  q.figure = fig;
  return q;
}, ["Curved position graph means changing velocity: draw (or use) the tangent at the instant you care about."]);

/* ---------- SC10.8.11 Velocity-time graphs ---------- */

function s6vtBase() {
  return [
    { from: 0, to: 6, dur: 5 },
    { from: 6, to: 6, dur: 5 },
    { from: 6, to: 0, dur: 3 }
  ];
}
function s6vtGraph(segs, yMax, title) {
  var pts = [[0, segs[0].from]];
  var t = 0;
  segs.forEach(function (s) { t += s.dur; pts.push([t, s.to]); });
  var ym = yMax || 8;
  return dataGraphSVG({ xMax: t, yMax: ym, xStep: graphNiceStep(t), yStep: graphNiceStep(ym), xLab: "time (s)", yLab: "velocity (m/s)", lines: [{ pts: pts, col: S6_INK }] });
}
E("sci-u3-vt-read", 3, ["SC10.8.11"], 2, "gen", function () {
  var fig = s6vtGraph(s6vtBase());
  var mode = s6pick(["const", "decel", "value"]);
  var q;
  if (mode === "const") {
    q = mcq("The velocity-time graph shows a scooter trip. Between 5 s and 10 s the scooter is",
      "travelling at a constant velocity of 6 m/s (zero acceleration)",
      ["stopped, because a flat line on any motion graph means rest", "speeding up steadily as time passes across this section", "slowing down steadily as time passes across this section"],
      "The line is flat at 6 m/s across that stretch: velocity is not changing, so acceleration is zero. Flat on a velocity graph means steady motion, not rest (flat at zero would be rest).", { mode: mode });
  } else if (mode === "decel") {
    q = mcq("Between 10 s and 13 s, the scooter's motion is",
      "slowing down at a steady rate until it stops",
      ["speeding up as it leaves the flat section behind", "moving backwards for the whole segment shown here", "stopped for the whole segment from its start onward"],
      "The velocity falls steadily from 6 m/s to 0: steady deceleration to a stop. It reaches zero only at the final instant, so 'stopped throughout' misreads the graph; and a falling positive velocity is slowing, not reversing.", { mode: mode });
  } else {
    q = mcq("At t = 2 s, the scooter's velocity is",
      "about 2.4 m/s: the line rises steadily from 0 to 6 m/s over the first 5 s",
      ["6 m/s: the top value of the rising section, read as if it applied from the start", "0 m/s: the starting value, read as if the scooter had not yet begun to move at 2 s", "about 12 m/s: twice the graph's top value, from adding rise and run"],
      "Read the value off the rising line: it gains 6 m/s in 5 s (1.2 m/s each second), so at 2 s it reads about 2.4 m/s. The peak value (6) is not reached until 5 s.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["On a velocity-time graph, the height is the velocity itself: read it before you compute anything."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem describes the graph's three sections in words; splitting the area into triangle, rectangle, triangle and adding is the taught area routine, at three steps.
// LEVELBASIS: sci-u3-vt-area=displacement as the area under a velocity-time graph, in three shapes (SC10.8.11)
E("sci-u3-vt-area", 3, ["SC10.8.11"], 2, "gen", function () {
  var fig = s6vtGraph(s6vtBase());
  var q = mcq("Using the velocity-time graph of the scooter trip (velocity rises 0 to 6 m/s over 5 s, stays 6 m/s for 5 s, then falls to 0 over 3 s), the total displacement is",
    "54 m", ["78 m", "39 m", "93 m"],
    "Displacement equals the area under a velocity-time graph. Split it into shapes: triangle 0.5 x 5 x 6 = 15 m, rectangle 5 x 6 = 30 m, triangle 0.5 x 3 x 6 = 9 m. Total = 15 + 30 + 9 = 54 m. Peak times total time (78) overcounts because the scooter was below peak speed for most of the trip.",
    { total: 54 });
  q.figure = fig;
  return q;
}, ["Area under a velocity-time graph is displacement: cut it into triangles and rectangles."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. One slope read from the graph for one section, sign included; the options announce their own methods, so the student recognizes the sound one rather than assembling a path.
// LEVELBASIS: sci-u3-vt-accel=acceleration as one section's slope on a velocity-time graph (SC10.8.11, SC10.8.12)
E("sci-u3-vt-accel", 3, ["SC10.8.11", "SC10.8.12"], 2, "gen", function () {
  var fig = s6vtGraph(s6vtBase());
  var mode = s6pick(["up", "down"]);
  var q;
  if (mode === "up") {
    q = mcq("From the velocity-time graph, the scooter's acceleration during the first 5 s is",
      "1.2 m/s²: the slope of the rising section, (6 - 0) / 5",
      ["6 m/s²: the final velocity, used without dividing by time", "30 m/s²: velocity multiplied by time instead of divided", "0.83 m/s²: the division is inverted, time over velocity"],
      "Acceleration is the slope of a velocity-time graph: rise 6 m/s over run 5 s gives 1.2 m/s². The inverted division (5/6) and the product are the standard traps.", { mode: mode });
  } else {
    q = mcq("From the velocity-time graph, the scooter's acceleration during the final 3 s is",
      "-2.0 m/s²: the slope of the falling section, (0 - 6) / 3",
      ["2.0 m/s²: the size is right but the negative sign is dropped", "-6 m/s²: the velocity change is used without dividing by the 3 s", "-0.5 m/s²: the division is inverted, time over change"],
      "Slope of the falling section: change in velocity -6 m/s over 3 s = -2.0 m/s². The negative sign carries the meaning: velocity shrinking in the positive direction. Dropping the sign erases the physics.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["Slope of velocity-time is acceleration; area under it is displacement. The two readings answer different questions."]);

E("sci-u3-scale", 3, ["SC10.8.8"], 2, "gen", function () {
  var tri = s6pick([[3, 4, 5], [6, 8, 10]]);
  var cmA = tri[0], cmB = tri[1], cmC = tri[2];
  var scaleM = s6pick([2, 5, 10]);
  var s = '<svg viewBox="0 0 340 240" width="340" role="img" aria-label="Scale diagram of a displacement">';
  s += '<line x1="60" y1="190" x2="' + (60 + cmA * 22) + '" y2="190" stroke="' + S6_INK + '" stroke-width="2.5"/>';
  s += '<line x1="' + (60 + cmA * 22) + '" y1="190" x2="' + (60 + cmA * 22) + '" y2="' + (190 - cmB * 22) + '" stroke="' + S6_INK + '" stroke-width="2.5"/>';
  s += '<line x1="60" y1="190" x2="' + (60 + cmA * 22) + '" y2="' + (190 - cmB * 22) + '" stroke="' + S6_ALT + '" stroke-width="2.5" stroke-dasharray="6 4"/>';
  s += figText(60,206,"start",11);
  s += figText(60 + cmA * 11,206,cmA + " cm",11);
  s += figText(66 + cmA * 22,195 - cmB * 11,cmB + " cm",11);
  s += figText(60 + cmA * 11,178 - cmB * 11,"displacement",11,false,"middle",{fill:S6_ALT});
  s += "</svg>";
  var disp = cmC * scaleM, dist = (cmA + cmB) * scaleM;
  var q = mcq("A scale diagram of a walk uses the scale 1 cm represents " + scaleM + " m. The drawn path goes " + cmA + " cm east, then " + cmB + " cm north (dashed line = displacement). The walker's actual displacement is",
    disp + " m", s6dis(disp + " m", [dist + " m", (cmC + cmA) * scaleM + " m", (cmC - 1) * scaleM + " m", (cmA * scaleM + cmB) + " m", (cmC + 2) * scaleM + " m"], 3),
    "Measure the dashed displacement on the diagram: with legs of " + cmA + " cm and " + cmB + " cm it measures " + cmC + " cm (a " + cmA + "-" + cmB + "-" + cmC + " triangle). Convert with the scale: " + cmC + " cm x " + scaleM + " m/cm = " + disp + " m. The " + dist + " m option is the total distance, found from the solid path instead.",
    { disp: disp });
  q.figure = s;
  return q;
}, ["Scale diagrams are measurements: measure the drawing, then convert with the scale. Displacement uses the straight dashed line."]);

/* ---------- SC10.8.12 Acceleration ---------- */

E("sci-u3-accel-calc", 3, ["SC10.8.12"], 2, "gen", function () {
  var sc = [
    { ctx: "A car merges onto the highway", unit: "m/s" },
    { ctx: "A sprinter leaves the blocks", unit: "m/s" },
    { ctx: "A puck slides and is checked by friction (speeds given as positive magnitudes in the direction of travel)", unit: "m/s" }
  ];
  var it = s6pick(sc);
  var vi = s6pick([0, 2.0, 5.0, 8.0]);
  var dv = s6pick([6.0, 9.0, 12.0, 15.0]);
  var vf = vi + dv;
  var t = s6pick([3.0, 4.0, 5.0, 6.0]);
  var a = dv / t;
  var sf = Math.min(s6countSF(dv.toFixed(1)), s6countSF(t.toFixed(1)));
  var key = s6sf(a, sf);
  var q = mcq(it.ctx + ", changing velocity from " + vi.toFixed(1) + " m/s to " + vf.toFixed(1) + " m/s in " + t.toFixed(1) + " s. Its acceleration is",
    key + " m/s²",
    s6dis(key, [s6sf(vf / t, sf), s6sf(t / dv, sf), s6sf(a, sf + 1), s6sf(a * 2, sf), s6sf(a / 2, sf)], 3).map(function (x) { return x + " m/s²"; }),
    "a = (v_f - v_i) / t = (" + vf.toFixed(1) + " - " + vi.toFixed(1) + ") / " + t.toFixed(1) + " = " + dv.toFixed(1) + " / " + t.toFixed(1) + " = " + key + " m/s². Using the final velocity alone instead of the change is the most common error here.",
    { a: a, key: key });
  return q;
}, ["Acceleration uses the CHANGE in velocity: final minus initial, then divide by time."]);

E("sci-u3-accel-solve", 3, ["SC10.8.12"], 2, "gen", function () {
  var mode = s6pick(["findVf", "findT"]);
  var vi = s6pick([3.0, 6.0, 10.0]);
  var a = s6pick([1.5, 2.0, 2.5, 3.0]);
  var t = s6pick([4.0, 5.0, 8.0]);
  var vf = vi + a * t;
  var sf = 2;
  if (mode === "findVf") {
    return mcq("A cyclist rolling at " + vi.toFixed(1) + " m/s accelerates at " + a.toFixed(1) + " m/s² for " + t.toFixed(1) + " s. The final velocity is",
      s6sf(vf, sf) + " m/s", s6dis(s6sf(vf, sf), [s6sf(vi + a / t * 10, sf), s6sf(a * t, sf), s6sf(vf, 3), s6sf(vf + a, sf), s6sf(vi * t / 2, sf)], 3).map(function (x) { return x + " m/s"; }),
      "v_f = v_i + a t = " + vi.toFixed(1) + " + (" + a.toFixed(1) + " x " + t.toFixed(1) + ") = " + vi.toFixed(1) + " + " + s6sf(a * t, sf) + " = " + s6sf(vf, sf) + " m/s. The a t term alone is the change in velocity, not the final velocity: the starting velocity must be added.",
      { mode: mode });
  }
  return mcq("A cart starts at " + vi.toFixed(1) + " m/s and accelerates at " + a.toFixed(1) + " m/s² until it reaches " + vf.toFixed(1) + " m/s. How long does this take?",
    s6sf(t, sf) + " s", s6dis(s6sf(t, sf), [s6sf(vf / a, sf), s6sf((vf - vi) * a, sf), s6sf(t, 3), s6sf(t * 2, sf), s6sf(vf - vi, sf)], 3).map(function (x) { return x + " s"; }),
    "From a = (v_f - v_i)/t, rearrange: t = (v_f - v_i)/a = (" + vf.toFixed(1) + " - " + vi.toFixed(1) + ") / " + a.toFixed(1) + " = " + s6sf(t, sf) + " s. Dividing the final velocity alone forgets the cart was already moving.",
    { mode: mode });
}, ["Write the relationship first (a = Δv/t or v_f = v_i + at), then solve for the unknown before touching numbers."]);

E("sci-u3-accel-concept", 3, ["SC10.8.12"], 2, "var", varset([
  function () {
    return mcq("A car travelling east slows down for a stop sign. Taking east as positive, its acceleration is",
      "negative: the velocity (positive) is shrinking, so the change in velocity points west",
      ["positive: acceleration is always positive when a car moves forward", "zero: slowing down is not accelerating", "positive and equal to its speed"],
      "Acceleration is the rate of change of velocity, and slowing down is a change. The velocity change (final minus initial) is negative for an eastbound car braking, so the acceleration is negative: directed opposite the motion.", {});
  },
  function () {
    return mcq("Which object is definitely accelerating?",
      "A car rounding a curve at a steady 50 km/h: its direction changes, and velocity includes direction",
      ["A car parked with the engine off, because its weight acts downward on the ground below", "A train moving in a straight line at a constant 80 km/h, because it is travelling very fast indeed", "A book sitting on a desk, because gravity pulls on it the whole time it rests there"],
      "Velocity is speed with direction, so changing direction at constant speed is still a velocity change, which is acceleration. Only the curve qualifies; the others have constant (or zero) velocity.", {});
  },
  function () {
    return mcq("An acceleration of -3.0 m/s² for an object moving in the positive direction means",
      "each second, its velocity drops by 3.0 m/s",
      ["it moves backwards at a steady 3.0 m/s", "it travels 3.0 m every second it moves", "its velocity is -3.0 m/s at every moment"],
      "Acceleration is measured in velocity change per second: -3.0 m/s² subtracts 3.0 m/s from the velocity every second while the sign convention holds. It says nothing directly about the current velocity, which could still be large and positive.", {});
  }
]), ["Acceleration is about change: speeding up, slowing down, or turning all count."]);

/* ---------- Unit 3 CR ---------- */

E("sci-u3-cr-trip", 3, ["SC10.8.8"], 2, "var", varset([
  function () {
    var q = textq("A trip in two legs (4 marks)\nA student walks 240 m east to a store in 200 s, then walks 60 m back west toward home in 75 s.\n(a) Calculate the total distance travelled. (1)\n(b) Calculate the student's displacement for the whole trip, with direction. (1)\n(c) Calculate the average speed for the whole trip. (1)\n(d) Calculate the average velocity for the whole trip. (1)", ["(a) Distance = 240 + 60 = 300 m."], 
      "(a) Distance = 240 + 60 = 300 m. (b) Displacement = 240 - 60 = 180 m [east]. (c) Average speed = 300 m / 275 s = 1.1 m/s. (d) Average velocity = 180 m [east] / 275 s = 0.65 m/s [east]. (Total time 200 + 75 = 275 s; answers to 2 significant figures as the data warrant.)",
      {});
    q.figure = s6PathLineSVG([{ len: 240, dir: 1, label: "240 m east" }, { len: 60, dir: -1, label: "60 m west" }]);
    return q;
  },
  function () {
    var q = textq("Training laps (4 marks)\nA runner on a straight out-and-back course runs 400 m north in 100 s, turns, and runs 400 m south in 125 s, finishing exactly at the start.\n(a) Calculate the total distance run. (1)\n(b) State the runner's displacement for the full run, and explain the value. (1)\n(c) Calculate the average speed for the full run. (1)\n(d) State the average velocity for the full run, and explain why it differs from the average speed. (1)", ["(a) Distance = 400 + 400 = 800 m."], 
      "(a) Distance = 400 + 400 = 800 m. (b) Displacement = 0 m: the finish is the start, so the straight-line change in position is zero. (c) Average speed = 800 m / 225 s = 3.6 m/s. (d) Average velocity = 0 m / 225 s = 0 m/s. It differs because average velocity divides displacement (zero here), while average speed divides distance (800 m); the two quantities agree only for straight-line motion with no reversal.",
      {});
    q.figure = s6PathLineSVG([{ len: 400, dir: 1, label: "400 m north" }, { len: 400, dir: -1, label: "400 m south" }]);
    return q;
  },
  function () {
    return textq("Comparing two drivers (4 marks)\nMaya drives for 2.00 hours at a steady 68.0 km/h. Tomas drives for 120 minutes at a steady 19.0 m/s.\n(a) Convert Tomas's speed to kilometres per hour. (1)\n(b) Who is travelling faster, and by how much? (1)\n(c) Calculate the distance Maya travels. (1)\n(d) Calculate the distance Tomas travels in his 120 minutes. (1)",
      ["(a) 19.0 x 3.6 = 68.4 km/h. (b) Tomas, by 0.4 km/h. (c) 136 km. (d) 136.8 km (about 137 km)"],
      "(a) 19.0 m/s x 3.6 = 68.4 km/h. (b) Tomas is faster, by 68.4 - 68.0 = 0.4 km/h: the comparison is only possible once both speeds share a unit. (c) Maya: d = v x t = 68.0 km/h x 2.00 h = 136 km. (d) Tomas: 120 min = 7200 s; d = 19.0 m/s x 7200 s = 136 800 m = 136.8 km. The slightly faster driver covers slightly more ground in the same time, as (b) predicts.",
      {});
  },
  function () {
    var q = textq("A warden's patrol (4 marks)\nA park warden walks 350 m north in 250 s, then 150 m south in 100 s, then 100 m north in 80 s.\n(a) Calculate the total distance walked. (1)\n(b) Calculate the warden's displacement for the whole patrol. (1)\n(c) Calculate the average speed for the patrol. (1)\n(d) Calculate the average velocity for the patrol. (1)",
      ["(a) 600 m. (b) 300 m [north]. (c) 1.4 m/s. (d) 0.70 m/s [north]"],
      "(a) Distance = 350 + 150 + 100 = 600 m. (b) Displacement = 350 - 150 + 100 = 300 m [north] (north taken as positive). (c) Total time = 250 + 100 + 80 = 430 s; average speed = 600 / 430 = 1.4 m/s. (d) Average velocity = 300 m [north] / 430 s = 0.70 m/s [north]. The southward leg cancels part of the northward progress, so the average velocity comes out well below the average speed even though the warden's walking pace was steady throughout.",
      {});
    q.figure = s6PathLineSVG([{ len: 350, dir: 1, label: "350 m north" }, { len: 150, dir: -1, label: "150 m south" }, { len: 100, dir: 1, label: "100 m north" }]);
    return q;
  }
]), ["Show the formula, the substitution and the unit in every part; direction is part of any displacement or velocity answer."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Describe the sections, compute two slopes, take total displacement over total time: the taught position-time routine in written form.
// LEVELBASIS: sci-u3-cr-dtgraph=position-time graph routine: sections, slopes, average velocity (SC10.8.9)
E("sci-u3-cr-dtgraph", 3, ["SC10.8.9"], 2, "var", varset([
  function () {
    var segs = [
      { from: 0, to: 20, dur: 10 },
      { from: 20, to: 20, dur: 5 },
      { from: 20, to: 0, dur: 10 }
    ];
    var q = textq("Interpreting a position-time graph (3 marks)\nThe graph shows a dog's position east of its home over 25 s.\n(a) Describe the dog's motion in each of the three sections of the graph. (1)\n(b) Calculate the dog's velocity in the first section. (1)\n(c) Calculate the dog's velocity in the last section, and explain what the sign of your answer means. (1)", ["(a) 0 to 10 s: moves steadily east away from home, reaching 20 m."], 
      "(a) 0 to 10 s: moves steadily east away from home, reaching 20 m. 10 to 15 s: stopped at 20 m (flat line). 15 to 25 s: moves steadily back west, arriving home at 25 s. (b) Slope = 20 m / 10 s = 2.0 m/s [east]. (c) Slope = (0 - 20) m / 10 s = -2.0 m/s. The negative sign means the velocity is directed west, back toward the reference point (home); the speed is the same 2.0 m/s as the first section, only the direction differs.", 
      {});
    q.figure = s6dtGraph(segs, "Position vs time: the dog");
    return q;
  },
  function () {
    var segs = [
      { from: 0, to: 12, dur: 4 },
      { from: 12, to: 24, dur: 8 },
      { from: 24, to: 24, dur: 4 }
    ];
    var q = textq("Interpreting a position-time graph (3 marks)\nThe graph shows a remote-controlled car's position over 16 s.\n(a) In which section is the car moving fastest? Justify with the slopes. (1)\n(b) Calculate the car's velocity in the second section. (1)\n(c) Calculate the car's average velocity over the whole 16 s. (1)", ["(a) First section: its slope is 12/4 = 3.0 m/s, steeper than the second section's 12/8 = 1.5 m/s; the third section is flat (stopped)."], 
      "(a) First section: its slope is 12/4 = 3.0 m/s, steeper than the second section's 12/8 = 1.5 m/s; the third section is flat (stopped). (b) (24 - 12) m / (12 - 4) s = 12/8 = 1.5 m/s. (c) Total displacement 24 m over 16 s = 1.5 m/s. (The average lands on the second section's value by coincidence of these numbers; the method, total displacement over total time, is what earns the mark.)", 
      {});
    q.figure = s6dtGraph(segs, "Position vs time: RC car");
    return q;
  }
]), ["Slope calculations earn the marks: show the two points you used and keep the direction sign."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Area for displacement, slope for acceleration, and the taught reason the area is needed: the velocity-time routine in written form.
// LEVELBASIS: sci-u3-cr-vtgraph=velocity-time graph routine: area, slope, why area (SC10.8.11, SC10.8.12)
E("sci-u3-cr-vtgraph", 3, ["SC10.8.11", "SC10.8.12"], 2, "var", varset([
  function () {
    var segs = [
      { from: 0, to: 8, dur: 4 },
      { from: 8, to: 8, dur: 6 },
      { from: 8, to: 0, dur: 4 }
    ];
    var q = textq("Interpreting a velocity-time graph (3 marks)\nThe graph shows a cyclist's velocity over 14 s.\n(a) Calculate the cyclist's acceleration in the first 4 s. (1)\n(b) Calculate the total displacement for the trip using the area under the graph. (1)\n(c) Describe the motion in the final 4 s, including the acceleration. (1)", ["(a) Slope = (8 - 0) m/s / 4 s = 2.0 m/s²."], 
      "(a) Slope = (8 - 0) m/s / 4 s = 2.0 m/s². (b) Area = triangle (0.5 x 4 x 8 = 16) + rectangle (6 x 8 = 48) + triangle (0.5 x 4 x 8 = 16) = 80 m. (c) The cyclist slows steadily from 8 m/s to a stop: acceleration = (0 - 8)/4 = -2.0 m/s², the negative sign showing deceleration in the original direction. The braking is exactly as strong as the starting acceleration, in the opposite sense.", 
      {});
    q.figure = s6vtGraph(segs, 10, "Velocity vs time: the cyclist");
    return q;
  },
  function () {
    var segs = [
      { from: 2, to: 10, dur: 4 },
      { from: 10, to: 10, dur: 4 },
      { from: 10, to: 4, dur: 6 }
    ];
    var q = textq("Interpreting a velocity-time graph (3 marks)\nThe graph shows a ferry's velocity leaving a dock over 14 s (the ferry is already moving at 2 m/s when timing starts).\n(a) Calculate the ferry's displacement in the first 8 s. (1)\n(b) Calculate the acceleration in the final 6 s. (1)\n(c) Explain why the displacement cannot be found by multiplying the final velocity by the total time. (1)", ["(a) Area 0 to 8 s = trapezoid under the rise (average velocity (2 + 10)/2 = 6 m/s over 4 s = 24 m) + rectangle (4 x 10 = 40 m) = 64 m."], 
      "(a) Area 0 to 8 s = trapezoid under the rise (average velocity (2 + 10)/2 = 6 m/s over 4 s = 24 m) + rectangle (4 x 10 = 40 m) = 64 m. (b) Slope = (4 - 10) m/s / 6 s = -1.0 m/s². (c) The velocity changes through most of the trip, so no single velocity multiplied by the time gives the displacement; only the area under the curve accounts for every moment's velocity. Final velocity x time (10 x 14 = 140 m) would badly overcount, since the ferry spent much of the trip below 10 m/s.", 
      {});
    q.figure = s6vtGraph(segs, 12, "Velocity vs time: the ferry");
    return q;
  }
]), ["Slope for acceleration, area for displacement: state which reading you are using before you compute."]);

/* ---------- Unit 3 depth additions ---------- */

E("sci-u3-motion-vocab", 3, ["SC10.8.8"], 1, "var", varset([
  function () {
    return mcq("In motion studies, a position measurement is always made relative to",
      "a reference point: the fixed place chosen as 'zero' that all positions are measured from",
      ["the moving object itself, because its position is measured from wherever it happens to be", "the North Pole in every problem, because all positions on Earth are measured from that one point", "wherever the object stops, because the final position is the one every measurement builds on"],
      "Position has no meaning without an origin: '3 m' only locates something when you know 3 m from what, and in which direction. Changing the reference point changes every position value but no distances travelled.", {});
  },
  function () {
    return mcq("An object is in motion when",
      "its position changes relative to a reference point as time passes",
      ["it makes a sound that a nearby observer can hear while it travels", "its engine is running, whether or not it is going anywhere yet", "it feels like it is moving to a passenger riding on it at the time"],
      "Motion is defined by changing position, full stop. A parked car with the engine running is not in motion; a passenger on a smooth train may feel still while their position changes rapidly. Feelings and engines are not part of the definition.", {});
  }
]), ["Position needs a reference point the way a price needs a currency."]);

E("sci-u3-speed-simple", 3, ["SC10.8.7"], 1, "gen", function () {
  var pairs = [[100, 20], [60, 12], [150, 30], [45, 9], [200, 25], [80, 16], [36, 6], [90, 15]];
  var p = s6pick(pairs);
  var v = p[0] / p[1];
  return mcq("A ball rolls " + p[0] + " m in " + p[1] + " s at a steady rate. Its speed is",
    v + " m/s", [v + 2, v * 2, Math.max(1, v - 2)].map(function (x) { return x + " m/s"; }),
    "Speed = distance / time = " + p[0] + " / " + p[1] + " = " + v + " m/s.", { v: v });
}, ["One division: distance over time."]);

E("sci-u3-dt-shapes", 3, ["SC10.8.9"], 1, "var", varset([
  function () {
    return mcq("On a position-time graph, a straight diagonal line (constant slope) tells you the object is",
      "moving at a constant velocity: equal distances in equal times",
      ["speeding up steadily from rest as the line climbs upward", "slowing down steadily from its fastest speed at the start", "stopped, because a straight line shows no change at all"],
      "Constant slope means constant velocity, since slope IS velocity on this graph. A curve bending upward means speeding up; bending toward flat means slowing down; a flat line is stopped.", {});
  },
  function () {
    return mcq("A position-time graph curves upward, getting steeper and steeper. The object is",
      "speeding up: the slope (velocity) grows as time passes",
      ["moving at constant velocity the whole time shown", "slowing down as the slope gets steeper and steeper", "returning toward its start as the graph goes on"],
      "Steepening slope is growing velocity. Read any curve by asking what the slope is doing: rising slope, speeding up; falling slope, slowing down; steady slope, steady speed.", {});
  }
]), ["Slope behaviour is the whole reading: steady, steepening, flattening or flat."]);

E("sci-u3-accel-plain", 3, ["SC10.8.12"], 1, "var", varset([
  function () {
    return mcq("Which situation involves the greatest acceleration, judged by how quickly velocity changes?",
      "A puck that goes from 0 to 20 m/s in 2 s",
      ["A car that goes from 0 to 20 m/s in 10 s", "A cyclist who gains 5 m/s over 5 s", "A boat that gains 8 m/s over 8 s"],
      "Acceleration is velocity change per second: the puck gains 10 m/s every second; the car 2; the cyclist 1; the boat 1. Same final speed as the car, one fifth of the time: five times the acceleration.", {});
  },
  function () {
    return mcq("A motion described as 'uniform' (constant velocity) has an acceleration of",
      "zero: the velocity is not changing at all",
      ["9.8 m/s², like gravity near Earth's surface", "whatever the velocity is at that moment", "one, by definition of the word uniform"],
      "Acceleration measures change: no change in speed and no change in direction means no acceleration, however fast the object travels. A cruising airliner at 900 km/h in a straight line has zero acceleration.", {});
  }
]), ["Big acceleration means velocity changing fast, not velocity being big."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Total distance over total time with the two leg times computed first; the naive average of the speeds is the standard taught trap.
// LEVELBASIS: sci-u3-round-trip=round-trip average speed from the two leg times (SC10.8.8)
E("sci-u3-round-trip", 3, ["SC10.8.8"], 2, "gen", function () {
  var combos = [[10, 6], [12, 8], [8, 4], [15, 10], [9, 6]];
  var c = s6pick(combos);
  var vOut = c[0], vBack = c[1];
  var d = 120;
  var tTot = d / vOut + d / vBack;
  var avg = 2 * d / tTot;
  var key = s6sf(avg, 2);
  var naive = s6sf((vOut + vBack) / 2, 2);
  var q = mcq("A kayaker paddles 120 m across a pond at " + vOut + " m/s and returns the same 120 m at " + vBack + " m/s. The average speed for the round trip is",
    key + " m/s", [naive + " m/s", s6sf(vOut, 2) + " m/s", s6sf(2 * d / (d / vOut), 2) + " m/s"],
    "Average speed is total distance over total time: time out = 120/" + vOut + " = " + s6sf(d / vOut, 3) + " s; time back = 120/" + vBack + " = " + s6sf(d / vBack, 3) + " s; average = 240 / " + s6sf(tTot, 3) + " = " + key + " m/s. Simply averaging the two speeds (" + naive + ") is wrong because more time is spent at the slower speed.",
    { avg: avg, key: key });
  q.figure = s6PathLineSVG([{ len: d, dir: 1, label: d + " m at " + vOut + " m/s" }, { len: d, dir: -1, label: d + " m at " + vBack + " m/s" }]);
  return q;
}, ["Round trips punish the naive average: you spend longer at the slow speed, so it counts for more."]);




/* Lengthening tranche additions (Nov 20, 2026): depth priced in
   Science-Test-Lengthening-Feasibility-2026-11-20.md, Section 6 and
   Section 7: one SR entry on SC10.8.10, one SR entry on SC10.8.11,
   and one 3-mark Level 2 CR entry closing Unit 3 Test 2's CR gap.
   SME-flagged for the specialist pass. */

E("sci-u3-avg-velocity-table", 3, ["SC10.8.10"], 2, "gen", function () {
  var a = s6pick([0.40, 0.50, 0.80, 1.00, 1.20, 1.50, 2.00]);
  var b = s6pick([2.00, 3.00, 4.00, 5.00, 6.00]);
  var who = s6pick(["A go-kart", "A sprinter", "A delivery robot", "A cyclist"]);
  var t1 = s6pick([1, 2]), t2 = s6pick([3, 4, 5]);
  if (t2 <= t1) t2 = t1 + 2;
  function pos(t) { return a * t * t + b * t; }
  var rows = [0, 1, 2, 3, 4, 5].map(function (t) { return "t = " + t + " s: " + s6sf(pos(t), 3) + " m"; }).join("; ");
  var v = (pos(t2) - pos(t1)) / (t2 - t1);
  var wrongs = [s6sf(pos(t2) / t2, 3) + " m/s", s6sf((pos(t2) - pos(t1)), 3) + " m/s", s6sf(v * 2, 3) + " m/s"].filter(function (w, i, arr) { return w !== s6sf(v, 3) + " m/s" && arr.indexOf(w) === i; });
  while (wrongs.length < 3) wrongs.push(s6sf(v + wrongs.length + 1, 3) + " m/s");
  return mcq(who + " moves along a straight track. Its positions are recorded each second: " + rows + ". What is its average velocity between t = " + t1 + " s and t = " + t2 + " s?",
    s6sf(v, 3) + " m/s", wrongs.slice(0, 3),
    "Average velocity is displacement divided by the time interval: v = (d\u2082 \u2212 d\u2081) / (t\u2082 \u2212 t\u2081) = (" + s6sf(pos(t2), 3) + " \u2212 " + s6sf(pos(t1), 3) + ") m / (" + t2 + " \u2212 " + t1 + ") s = <b>" + s6sf(v, 3) + " m/s</b>. It is not the final position divided by the total time, and it is not the displacement alone.", { a: a, b: b, t1: t1, t2: t2 });
}, ["Average velocity is total displacement divided by total time, start to finish.", "Ignore the stop in the middle: use the first and last rows of the table."]);

E("sci-u3-vt-segments-calc", 3, ["SC10.8.11"], 2, "gen", function () {
  var mode = s6ri(0, 1);
  var v1 = s6pick([0, 2, 4]), v2 = s6pick([8, 10, 12, 14, 16, 20]);
  var dur = s6pick([3, 4, 5, 6, 8, 10]);
  var who = s6pick(["a bus pulling away from a stop", "a snowmobile starting across a lake", "a train leaving a station", "a boat leaving a wharf"]);
  if (mode === 0) {
    var acc = (v2 - v1) / dur;
    var wrongs = [s6sf(v2 / dur, 3) + " m/s\u00B2", s6sf((v2 - v1) * dur, 3) + " m/s\u00B2", s6sf(acc * 2, 3) + " m/s\u00B2"].filter(function (w, i, arr) { return w !== s6sf(acc, 3) + " m/s\u00B2" && arr.indexOf(w) === i; });
    var pad0 = 1; while (wrongs.length < 3) { var cand = s6sf(acc + pad0, 3) + " m/s\u00B2"; pad0++; if (cand !== s6sf(acc, 3) + " m/s\u00B2" && wrongs.indexOf(cand) < 0) wrongs.push(cand); }
    return mcq("On a velocity-time graph, the velocity of " + who + " rises in a straight line from " + v1 + " m/s to " + v2 + " m/s over " + dur + " s. What is its acceleration?",
      s6sf(acc, 3) + " m/s\u00B2", wrongs.slice(0, 3),
      "Acceleration is the slope of a velocity-time graph: a = (v\u2082 \u2212 v\u2081) / t = (" + v2 + " \u2212 " + v1 + ") m/s / " + dur + " s = <b>" + s6sf(acc, 3) + " m/s\u00B2</b>.", { v1: v1, v2: v2, dur: dur, shape: "graph-slope" });
  }
  var disp = (v1 + v2) / 2 * dur;
  var wrongs2 = [s6sf(v2 * dur, 3) + " m", s6sf((v2 - v1) * dur, 3) + " m", s6sf(disp * 2, 3) + " m"].filter(function (w, i, arr) { return w !== s6sf(disp, 3) + " m" && arr.indexOf(w) === i; });
  var pad1 = 1; while (wrongs2.length < 3) { var cand2 = s6sf(disp + pad1 * 5, 3) + " m"; pad1++; if (cand2 !== s6sf(disp, 3) + " m" && wrongs2.indexOf(cand2) < 0) wrongs2.push(cand2); }
  return mcq("On a velocity-time graph, the velocity of " + who + " rises in a straight line from " + v1 + " m/s to " + v2 + " m/s over " + dur + " s. What is its displacement during those " + dur + " s?",
    s6sf(disp, 3) + " m", wrongs2.slice(0, 3),
    "Displacement is the area under a velocity-time graph. The shape is a trapezoid with average height (v\u2081 + v\u2082) / 2 = (" + v1 + " + " + v2 + ") / 2 = " + s6sf((v1 + v2) / 2, 3) + " m/s, over " + dur + " s: displacement = " + s6sf((v1 + v2) / 2, 3) + " \u00D7 " + dur + " = <b>" + s6sf(disp, 3) + " m</b>. Using the final velocity alone overcounts, because the object spent the interval below " + v2 + " m/s.", { v1: v1, v2: v2, dur: dur, shape: "graph-area" });
}, ["On a velocity-time graph, the slope of a segment is the acceleration on that segment.", "Pick the segment asked about and divide its velocity change by its time change."]);

E("sci-u3-cr-delivery-trip", 3, ["SC10.8.11", "SC10.8.12"], 2, "var", varset([
  function () {
    return textq("Analysing a delivery trip (3 marks)\nA delivery van's velocity-time graph is a straight line rising from 0 m/s to 12 m/s over the first 6 s, then a horizontal line at 12 m/s until 16 s.\n(a) Calculate the van's acceleration in the first 6 s. (1)\n(b) Calculate the total displacement of the van over the 16 s. (1)\n(c) A second van covers the same displacement in the same 16 s at a constant velocity. State that velocity, and explain why the two vans can have the same average velocity but different motion. (1)",
      ["(a) Slope = (12 - 0) m/s / 6 s = 2.0 m/s\u00B2."],
      "Marking points (3): (a) 1 mark for a = (12 \u2212 0) / 6 = 2.0 m/s\u00B2 from the slope. (b) 1 mark for the area: triangle 0.5 \u00D7 6 \u00D7 12 = 36 m plus rectangle 10 \u00D7 12 = 120 m, total 156 m. (c) 1 mark for the constant velocity 156 m / 16 s = 9.75 m/s and the explanation that average velocity depends only on total displacement and total time, not on how the velocity varied during the trip. Model answer: (a) 2.0 m/s\u00B2. (b) 156 m. (c) 9.75 m/s; <b>the same average velocity, because average velocity is total displacement divided by total time</b>.", {});
  },
  function () {
    return textq("Analysing a ferry crossing (3 marks)\nA ferry's velocity-time graph rises in a straight line from 0 m/s to 8.0 m/s over 10 s, stays at 8.0 m/s until 30 s, then falls in a straight line to 0 m/s at 50 s.\n(a) Calculate the ferry's displacement while it is speeding up. (1)\n(b) Calculate the total displacement of the crossing. (1)\n(c) Explain how the graph shows that the ferry's acceleration while slowing down is smaller in size than while speeding up. (1)",
      ["(a) Area of the triangle = 0.5 x 10 s x 8.0 m/s = 40 m."],
      "Marking points (3): (a) 1 mark for the triangle area 0.5 \u00D7 10 \u00D7 8.0 = 40 m. (b) 1 mark for the total area: 40 + rectangle 20 \u00D7 8.0 = 160 + triangle 0.5 \u00D7 20 \u00D7 8.0 = 80, total 280 m. (c) 1 mark for comparing slopes: speeding up, the slope is 8.0 / 10 = 0.80 m/s\u00B2; slowing down, the same 8.0 m/s change is spread over 20 s, so the slope is 8.0 / 20 = 0.40 m/s\u00B2, half as steep. Model answer: (a) 40 m. (b) 280 m. (c) <b>Acceleration is the slope of the graph, and the slowing-down section has the shallower slope</b>.", {});
  },
  function () {
    return textq("Analysing a sprinter's race (3 marks)\nA sprinter's velocity-time graph rises in a straight line from 0 m/s to 10 m/s in the first 4.0 s and then stays at 10 m/s until the finish at 10 s.\n(a) Calculate the sprinter's acceleration in the first 4.0 s. (1)\n(b) Calculate the race distance from the graph. (1)\n(c) Another runner finishes the same distance in the same 10 s with a velocity that rises the whole way. Explain why that runner's top speed must be higher than 10 m/s. (1)",
      ["(a) Slope = (10 - 0) m/s / 4.0 s = 2.5 m/s\u00B2."],
      "Marking points (3): (a) 1 mark for a = 10 / 4.0 = 2.5 m/s\u00B2. (b) 1 mark for the area: triangle 0.5 \u00D7 4.0 \u00D7 10 = 20 m plus rectangle 6.0 \u00D7 10 = 60 m, total 80 m. (c) 1 mark for the area argument: the second runner's graph is a triangle with the same area (80 m) and the same base (10 s), so its height must be 2 \u00D7 80 / 10 = 16 m/s, higher than 10 m/s. Model answer: (a) 2.5 m/s\u00B2. (b) 80 m. (c) <b>The triangle under the second graph needs twice the height to hold the same area, so the top speed is higher</b>.", {});
  }
]), ["Work segment by segment: each straight piece of the graph is one steady motion.", "Area under a velocity-time segment gives that segment's displacement; add the areas."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: sci-u3-cr-two-leg-journey closes Unit 3 Test
   1 (4 marks, Level 3) and sci-u3-cr-vt-deceleration closes Unit 3 Test
   2 (4 marks, Level 2). SME-flagged for the
   specialist pass. */

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Four chained taught computations (add the legs, Pythagoras, average speed, average velocity with direction); length is not demand, and the hardest step is itself a taught procedure.
// LEVELBASIS: sci-u3-cr-two-leg-journey=chained distance, displacement and average quantities for two legs (SC10.8.8, SC10.8.10)
E("sci-u3-cr-two-leg-journey", 3, ["SC10.8.8", "SC10.8.10"], 2, "var", varset([
  function () {
    return textq("A two-leg cycling trip (4 marks)\nA cyclist rides 300 m east in 60 s, turns, and then rides 400 m north in 90 s.\n(a) Calculate the total distance travelled. (1)\n(b) Calculate the magnitude of the cyclist's displacement for the whole trip. (1)\n(c) Calculate the cyclist's average speed for the whole trip. (1)\n(d) Calculate the magnitude of the cyclist's average velocity, and state how its direction is set. (1)",
      ["(a) 700 m. (b) 500 m. (c) 4.67 m/s. (d) 3.33 m/s."],
      "Marking points (4): (a) 1 mark for the total distance 300 + 400 = 700 m. (b) 1 mark for the displacement by Pythagoras: the square root of (300 squared + 400 squared) = the square root of 250 000 = 500 m. (c) 1 mark for the average speed: total time 60 + 90 = 150 s, so 700 m / 150 s = 4.67 m/s. (d) 1 mark for the average velocity magnitude 500 m / 150 s = 3.33 m/s, with the direction stated as the direction of the displacement, northeast from the start, not east or north alone. Model answer: (a) 700 m. (b) 500 m. (c) 4.67 m/s. (d) <b>3.33 m/s in the direction of the displacement, northeast from the start</b>.", {});
  },
  function () {
    return textq("A two-leg drone flight (4 marks)\nA delivery drone flies 600 m north in 120 s, turns, and then flies 800 m east in 100 s.\n(a) Calculate the total distance travelled. (1)\n(b) Calculate the magnitude of the drone's displacement for the whole flight. (1)\n(c) Calculate the drone's average speed for the whole flight. (1)\n(d) Calculate the magnitude of the drone's average velocity, and state how its direction is set. (1)",
      ["(a) 1400 m. (b) 1000 m. (c) 6.36 m/s. (d) 4.55 m/s."],
      "Marking points (4): (a) 1 mark for the total distance 600 + 800 = 1400 m. (b) 1 mark for the displacement by Pythagoras: the square root of (600 squared + 800 squared) = the square root of 1 000 000 = 1000 m. (c) 1 mark for the average speed: total time 120 + 100 = 220 s, so 1400 m / 220 s = 6.36 m/s. (d) 1 mark for the average velocity magnitude 1000 m / 220 s = 4.55 m/s, with the direction stated as the direction of the displacement, northeast from the launch point, not north or east alone. Model answer: (a) 1400 m. (b) 1000 m. (c) 6.36 m/s. (d) <b>4.55 m/s in the direction of the displacement, northeast from the launch point</b>.", {});
  },
  function () {
    return textq("A two-leg swim (4 marks)\nA swimmer swims 120 m south along a lake shore in 60 s, turns, and then swims 160 m west in 80 s.\n(a) Calculate the total distance travelled. (1)\n(b) Calculate the magnitude of the swimmer's displacement for the whole swim. (1)\n(c) Calculate the swimmer's average speed for the whole swim. (1)\n(d) Calculate the magnitude of the swimmer's average velocity, and state how its direction is set. (1)",
      ["(a) 280 m. (b) 200 m. (c) 2.00 m/s. (d) 1.43 m/s."],
      "Marking points (4): (a) 1 mark for the total distance 120 + 160 = 280 m. (b) 1 mark for the displacement by Pythagoras: the square root of (120 squared + 160 squared) = the square root of 40 000 = 200 m. (c) 1 mark for the average speed: total time 60 + 80 = 140 s, so 280 m / 140 s = 2.00 m/s. (d) 1 mark for the average velocity magnitude 200 m / 140 s = 1.43 m/s, with the direction stated as the direction of the displacement, southwest from the start, not south or west alone. Model answer: (a) 280 m. (b) 200 m. (c) 2.00 m/s. (d) <b>1.43 m/s in the direction of the displacement, southwest from the start</b>.", {});
  }
]), ["Distance adds the legs; displacement joins the start to the finish with one straight line.", "Average speed divides total distance by total time; average velocity divides displacement by the same total time."]);

E("sci-u3-cr-vt-deceleration", 3, ["SC10.8.11", "SC10.8.12"], 2, "var", varset([
  function () {
    return textq("A snowmobile velocity-time graph (4 marks)\nA snowmobile's velocity-time graph rises in a straight line from 0 m/s to 20 m/s over the first 10 s, stays at 20 m/s until 30 s, then falls in a straight line to 0 m/s at 40 s.\n(a) Calculate the acceleration on the speeding-up segment. (1)\n(b) Calculate the acceleration on the slowing-down segment, and state what its sign means. (1)\n(c) Calculate the total displacement of the snowmobile over the 40 s. (2)",
      ["(a) 2.0 m/s\u00B2. (b) \u22122.0 m/s\u00B2. (c) 600 m."],
      "Marking points (4): (a) 1 mark for the slope (20 \u2212 0) / 10 = 2.0 m/s\u00B2. (b) 1 mark for the slope (0 \u2212 20) / 10 = \u22122.0 m/s\u00B2 and the meaning: the negative sign shows the acceleration points opposite to the motion, so the snowmobile slows down (it decelerates). (c) 1 mark for the area method and 1 mark for the value: triangle 0.5 \u00D7 10 \u00D7 20 = 100 m, plus rectangle 20 \u00D7 20 = 400 m, plus triangle 0.5 \u00D7 10 \u00D7 20 = 100 m, total 600 m. Model answer: (a) 2.0 m/s\u00B2. (b) \u22122.0 m/s\u00B2, opposite to the motion. (c) <b>600 m, from the total area under the graph</b>.", {});
  },
  function () {
    return textq("A subway train velocity-time graph (4 marks)\nA subway train's velocity-time graph rises in a straight line from 0 m/s to 15 m/s over the first 10 s, stays at 15 m/s until 40 s, then falls in a straight line to 0 m/s at 55 s as it enters the next station.\n(a) Calculate the acceleration on the speeding-up segment. (1)\n(b) Calculate the acceleration on the slowing-down segment, and state what its sign means. (1)\n(c) Calculate the total displacement of the train over the 55 s. (2)",
      ["(a) 1.5 m/s\u00B2. (b) \u22121.0 m/s\u00B2. (c) 638 m."],
      "Marking points (4): (a) 1 mark for the slope (15 \u2212 0) / 10 = 1.5 m/s\u00B2. (b) 1 mark for the slope (0 \u2212 15) / 15 = \u22121.0 m/s\u00B2 and the meaning: the negative sign shows the acceleration points opposite to the motion, so the train slows down (it decelerates) even though it is still moving forward. (c) 1 mark for the area method and 1 mark for the value: triangle 0.5 \u00D7 10 \u00D7 15 = 75 m, plus rectangle 30 \u00D7 15 = 450 m, plus triangle 0.5 \u00D7 15 \u00D7 15 = 112.5 m, total 637.5 m, about 638 m. Model answer: (a) 1.5 m/s\u00B2. (b) \u22121.0 m/s\u00B2, opposite to the motion. (c) <b>About 638 m, from the total area under the graph</b>.", {});
  },
  function () {
    return textq("A cyclist velocity-time graph (4 marks)\nA cyclist's velocity-time graph rises in a straight line from 4 m/s to 16 m/s over the first 6 s, stays at 16 m/s until 16 s, then falls in a straight line to 0 m/s at 24 s as the cyclist approaches a stop sign.\n(a) Calculate the acceleration on the speeding-up segment. (1)\n(b) Calculate the acceleration on the slowing-down segment, and state what its sign means. (1)\n(c) Calculate the total displacement of the cyclist over the 24 s. (2)",
      ["(a) 2.0 m/s\u00B2. (b) \u22122.0 m/s\u00B2. (c) 284 m."],
      "Marking points (4): (a) 1 mark for the slope (16 \u2212 4) / 6 = 2.0 m/s\u00B2. (b) 1 mark for the slope (0 \u2212 16) / 8 = \u22122.0 m/s\u00B2 and the meaning: the negative sign shows the acceleration points opposite to the motion, so the cyclist slows down (decelerates) toward the stop. (c) 1 mark for the area method and 1 mark for the value: trapezoid (4 + 16) / 2 \u00D7 6 = 60 m, plus rectangle 10 \u00D7 16 = 160 m, plus triangle 0.5 \u00D7 8 \u00D7 16 = 64 m, total 284 m. Model answer: (a) 2.0 m/s\u00B2. (b) \u22122.0 m/s\u00B2, opposite to the motion. (c) <b>284 m, from the total area under the graph</b>.", {});
  }
]), ["Slope for acceleration, area for displacement: state which reading you are using before you compute.", "A falling segment has a negative slope: the sign tells you the acceleration opposes the motion."]);

/* ----- bank-u4.js ----- */
// CRMARKS: sci-u4-cr-pesticide-chain=2
// CRMARKS: sci-u4-cr-cycle=4
// CRMARKS: sci-u4-cr-bioaccum=3
// CRMARKS: sci-u4-cr-scene=3
// CRMARKS: sci-u4-cr-soil=2
// CRMARKS: sci-u4-cr-biodiv=2
// CRMARKS: sci-u4-cr-energy-transfer=2
// CRMARKS: sci-u4-cr-fragmentation=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: sci-u4-organization=2
// CRMARKS: sci-u4-niche-habitat=3
// CRMARKS: sci-u4-growth-curves=3
// CRMARKS: sci-u4-pop-change=3
// CRMARKS: sci-u4-limiting=3
// CRMARKS: sci-u4-carbon-cycle=3
// CRMARKS: sci-u4-nitrogen=3
// CRMARKS: sci-u4-cycle-reason=4
// CRMARKS: sci-u4-soil=2
// CRMARKS: sci-u4-soil-ph=3
// CRMARKS: sci-u4-bioaccum-table=4
// CRMARKS: sci-u4-bioaccum-concepts=3
// CRMARKS: sci-u4-foodweb=3
// CRMARKS: sci-u4-symbiosis=2
// CRMARKS: sci-u4-adaptations=3
// CRMARKS: sci-u4-biodiversity=3
// CRMARKS: sci-u4-external=4
// CRMARKS: sci-u4-sustainability=3
// CRMARKS: sci-u4-biomes=2
// CRMARKS: sci-u4-foodchain=2
// CRMARKS: sci-u4-invasive=2
// CRMARKS: sci-u4-species-risk=3
// CRMARKS: sci-u4-soil-texture-judge=3
// CRMARKS: sci-u4-bioaccum-calc=3
// CRMARKS: sci-u4-external-effects=3
// CRMARKS: sci-u4-biodiversity-judge=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: sci-u4-organization=b
// BIMODAL: sci-u4-niche-habitat=b
// BIMODAL: sci-u4-growth-curves=b
// BIMODAL: sci-u4-pop-change=a
// BIMODAL: sci-u4-limiting=b
// BIMODAL: sci-u4-carbon-cycle=a
// BIMODAL: sci-u4-nitrogen=b
// BIMODAL: sci-u4-cycle-reason=b
// BIMODAL: sci-u4-soil=b
// BIMODAL: sci-u4-soil-ph=b
// BIMODAL: sci-u4-bioaccum-table=b
// BIMODAL: sci-u4-bioaccum-concepts=b
// BIMODAL: sci-u4-foodweb=b
// BIMODAL: sci-u4-symbiosis=b
// BIMODAL: sci-u4-adaptations=b
// BIMODAL: sci-u4-biodiversity=b
// BIMODAL: sci-u4-external=b
// BIMODAL: sci-u4-sustainability=b
// BIMODAL: sci-u4-biomes=b
// BIMODAL: sci-u4-foodchain=b
// BIMODAL: sci-u4-invasive=b
// BIMODAL: sci-u4-species-risk=b
// BIMODAL: sci-u4-soil-texture-judge=b
// BIMODAL: sci-u4-bioaccum-calc=a
// BIMODAL: sci-u4-external-effects=b
// BIMODAL: sci-u4-biodiversity-judge=b
/* Science 1206 Unit 4: Sustainability of Ecosystems (SC10.10.1 to 10.8). */

/* ---------- SC10.10.1 Ecological organization, biotic and abiotic ---------- */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: sci-u4-limiting
// CONTEXT: sci-u4-bioaccum-table
// CONTEXT: sci-u4-symbiosis
// CONTEXT: sci-u4-adaptations
// CONTEXT: sci-u4-external
// CONTEXT: sci-u4-cr-cycle
// CONTEXT: sci-u4-cr-bioaccum
// CONTEXT: sci-u4-cr-scene
// CONTEXT: sci-u4-cr-soil
// CONTEXT: sci-u4-cr-biodiv
// CONTEXT: sci-u4-cr-pesticide-chain
// CONTEXT: sci-u4-cr-fragmentation
E("sci-u4-organization", 4, ["SC10.10.1"], 1, "var", varset([
  function () {
    return mcq("All the caribou in the George River herd form a",
      "population: all the members of one species living in an area at one time",
      ["community: all the different species in an area", "ecosystem: a community plus its abiotic factors", "biome: a large region with a characteristic climate"],
      "One species, one place, one time: population. Add the other species and it becomes a community; add the non-living environment and it becomes an ecosystem; scale up to a climate region and it is a biome.", {});
  },
  function () {
    return mcq("A pond's community plus the water, sunlight, dissolved oxygen and mud it interacts with is called",
      "an ecosystem: the living community together with the abiotic factors it exchanges matter and energy with",
      ["a population: all the members of one species living together in that pond at the same time", "a habitat only: just the place where one organism lives, without the community around it", "a biosphere: all the ecosystems of Earth combined, taking in every region where life exists"],
      "Ecosystem = community + abiotic environment, with the interactions counted. A habitat is just the place an organism lives; the biosphere is the global sum of all ecosystems.", {});
  },
  function () {
    return mcq("Which list contains only abiotic factors?",
      "Temperature, sunlight, soil pH, dissolved oxygen and wind",
      ["Bacteria, fungi, temperature, sunlight and rainfall", "Soil pH, algae, wind, rainfall and pond water depth", "Predators, prey, temperature, water and dissolved gases"],
      "Abiotic means non-living: physical and chemical conditions. Bacteria, fungi, algae, predators and prey are all living (biotic), whatever list they sneak into.", {});
  }
]), ["One species is a population; all the species are a community; community plus the non-living world is an ecosystem."]);

E("sci-u4-niche-habitat", 4, ["SC10.10.1"], 2, "var", varset([
  function () {
    return mcq("An organism's niche is best described as",
      "its role in the ecosystem: what it eats, what eats it, where and when it is active, and how it interacts with other organisms and factors",
      ["the exact physical spot where it sleeps, shelters from weather and returns each night, with nothing about feeding or interactions", "the size of its territory and the boundaries it defends against rivals of its own species throughout the breeding season", "the species it belongs to, along with the scientific name used to classify it among all the other living organisms"],
      "Habitat is the address; niche is the job description. Two species can share a habitat, but if their niches overlap completely, competition sharpens until one wins out.", {});
  },
  function () {
    return mcq("A moose's habitat, stated properly, is",
      "the boreal forest and wetland environment where it lives and finds food, water and shelter",
      ["eating shrubs and aquatic plants, the foods it spends much of its day gathering and chewing", "being prey for wolves and bears, which hunt it across its range through the seasons", "competing with caribou for browse in the places where their feeding ranges overlap"],
      "Habitat names the place and its conditions. Eating, being eaten and competing are interactions, parts of the niche instead. Mixing the two lists is the classic slip.", {});
  }
]), ["Habitat is where; niche is what it does there."]);

/* ---------- SC10.10.2 Populations ---------- */

E("sci-u4-growth-curves", 4, ["SC10.10.2"], 2, "gen", function () {
  var K = s6pick([400, 600, 800, 1000]);
  var rE = Math.log(0.8 * (K + 200) / 8) / 40;
  var lines = [
    { fn: function (x) { return K / (1 + Math.exp(-0.16 * (x - 18))) + 5; }, col: S6_ACC, label: "L", labelPt: [35, K * 0.8] },
    { fn: function (x) { return 8 * Math.exp(rE * x); }, col: S6_ALT, label: "E", labelPt: [31, 8 * Math.exp(rE * 31) * 0.75] }
  ];
  var fig = dataGraphSVG({ xMax: 40, yMax: K + 200, xStep: 10, yStep: graphNiceStep(K + 200), xLab: "time", yLab: "population size", lines: lines });
  var mode = s6pick(["which", "capacity", "phase"]);
  var q;
  if (mode === "which") {
    q = mcq("Two populations are graphed. Curve L levels off while curve E climbs ever more steeply. Curve L shows",
      "logistic growth: the population grows quickly, then levels at the environment's carrying capacity as limiting factors bite",
      ["exponential growth with no limits: the population keeps doubling, with no ceiling in sight, year after year", "a population going extinct: numbers fall steadily until no individuals are left alive to reproduce at all", "growth controlled only by predators arriving late: numbers rise until hunters alone bring them down"],
      "The S-curve is logistic: early exponential-like growth, then a ceiling. The ceiling is the carrying capacity, the population the environment can sustain with its food, space and other limits. Curve E is the unbounded exponential (J-curve).", { mode: mode });
  } else if (mode === "capacity") {
    q = mcq("From curve L on the graph, the carrying capacity of this environment for the population is approximately",
      K + " individuals: the level where the curve flattens",
      [(K + 400) + " individuals", Math.round(K / 2) + " individuals: the halfway point of the rise", " impossible to read from a growth curve"],
      "Carrying capacity is read where growth stops: the plateau. Curve L flattens at about " + K + ", so the environment sustains roughly " + K + " individuals of this species over the long term.", { mode: mode, K: K });
  } else {
    q = mcq("A population introduced to a new island with plentiful food and no predators at first follows the pattern of curve E. The realistic long-term expectation is that",
      "growth will slow and level off (switching to the logistic pattern) as food, space and waste limits appear",
      ["growth will stay exponential forever, because nothing eats them and limits never develop over time", "the population will stop growing the moment food drops by any amount, falling straight back to its starting size", "the population will return to zero on its own, with every individual dying out within a few years"],
      "Exponential growth is always a temporary chapter: resources are finite, so limiting factors eventually bend the J into an S. Island introductions (rabbits, deer, and locally, moose in Newfoundland's history) show the boom first and the limits later.", { mode: mode });
  }
  q.figure = fig;
  return q;
}, ["J-curve is exponential (no limits yet); S-curve is logistic (limits reached); the plateau is the carrying capacity."]);

E("sci-u4-pop-change", 4, ["SC10.10.2"], 2, "gen", function () {
  var start = s6pick([850, 1200, 2400]);
  var B = s6pick([120, 200, 340]), D = s6pick([80, 150, 210]), I = s6pick([30, 45, 60]), E2 = s6pick([25, 40, 55]);
  var end = start + B - D + I - E2;
  var mode = s6pick(["end", "factor"]);
  if (mode === "end") {
    return mcq("A snowshoe hare population starts the year at " + s6fmt(start) + ". Over the year: " + B + " are born, " + D + " die, " + I + " immigrate in and " + E2 + " emigrate out. The year-end population is",
      s6fmt(end), [s6fmt(start + B - D), s6fmt(start + B + D + I + E2), s6fmt(end + D)],
      "Change = (births + immigration) - (deaths + emigration) = (" + B + " + " + I + ") - (" + D + " + " + E2 + ") = " + (B + I - D - E2) + ". " + s6fmt(start) + " + (" + (B + I - D - E2) + ") = " + s6fmt(end) + ". Arrivals add and departures subtract, whatever door they use.", { end: end });
  }
  return mcq("In the hare population data (" + B + " births, " + D + " deaths, " + I + " immigrating, " + E2 + " emigrating), which pair of factors INCREASES the population?",
    "Births and immigration: both add individuals to the population",
    ["Births and emigration: one adds individuals, one removes them", "Deaths and immigration: one removes individuals, one adds them", "Deaths and emigration: both remove individuals from the population"],
    "Two doors in (birth, immigration) and two doors out (death, emigration). Net growth happens only when the in-door total beats the out-door total.", { mode: mode });
}, ["Population change is bookkeeping: (births + immigration) - (deaths + emigration)."]);

E("sci-u4-limiting", 4, ["SC10.10.2"], 2, "var", varset([
  function () {
    return mcq("A disease spreads through a dense caribou herd, killing a larger fraction of animals than it would in a scattered herd. Disease here is a",
      "density-dependent limiting factor: its impact grows as the population gets more crowded",
      ["density-independent factor: it strikes the same regardless of crowding", "an abiotic factor", "a carrying capacity"],
      "Density-dependent factors (disease, competition, predation pressure) bite harder as density rises, which is what makes them regulators. A flood or a hard frost is density-independent: it takes its share of a sparse herd and a dense one alike.", {});
  },
  function () {
    return mcq("A late-June frost kills half the new growth on blueberry barrens across the whole region, in crowded patches and sparse ones alike. The frost acts as a",
      "density-independent limiting factor: its effect does not depend on how crowded the plants are",
      ["density-dependent factor: its impact grows stronger as the population gets more crowded", "form of competition: plants in crowded patches struggle against each other for light and water", "predator: another organism that attacks the plants and kills a share of them outright"],
      "Weather events are the standard density-independent examples: the fraction harmed is set by exposure, not by population density. They can crash a population, but they do not regulate it smoothly the way density-dependent factors do.", {});
  },
  function () {
    return mcq("As a moose population grows toward the carrying capacity of its range, the growth rate slows mainly because",
      "limiting factors (food shortage, competition, parasites) raise deaths and lower births until gains and losses balance",
      ["moose decide to reproduce less for the good of the herd, spacing their calves on purpose as the range fills up", "the population reaches a fixed age and stops, like an individual animal that has finished growing for good", "immigration becomes physically impossible, because the range is sealed off and no new moose can enter it at all"],
      "No planning is involved: scarcer browse per animal means poorer condition, fewer calves and more deaths. The balance point where births plus immigration equal deaths plus emigration is the carrying capacity in action.", {});
  }
]), ["Sort limiting factors by one question: does the impact grow with crowding?"]);

/* ---------- SC10.10.3 Cycles of matter ---------- */

E("sci-u4-carbon-cycle", 4, ["SC10.10.3"], 2, "gen", function () {
  var ask = s6pick([1, 2, 3, 4, 5, 6, 7]);
  var names = { 1: "photosynthesis: plants draw carbon dioxide out of the air and lock its carbon into sugars", 2: "feeding: animals take in carbon by eating plants (or other animals)", 3: "respiration by animals: carbon returns to the air as carbon dioxide", 4: "respiration by plants: some of the plant's carbon returns to the air as carbon dioxide", 5: "death and waste: carbon passes to decomposers in dead material and droppings", 6: "decay: decomposers release carbon back to the air as carbon dioxide", 7: "combustion: burning fossil fuels releases stored carbon as carbon dioxide" };
  var others = [1, 2, 3, 4, 5, 6, 7].filter(function (n) { return n !== ask; });
  var dis = s6shuf(others).slice(0, 3).map(function (n) { return names[n]; });
  var q = mcq("The diagram numbers the processes of the carbon cycle. Process " + ask + " is",
    names[ask], dis,
    "Trace the arrow for process " + ask + ": " + names[ask] + ". The cycle has no start and no waste pile: every arrow is carbon changing hands between the air, living things, and the ground.",
    { ask: ask });
  q.figure = s6CycleSVG();
  return q;
}, ["Follow the arrow's direction: into a box stores carbon there; out of a box releases it."]);

E("sci-u4-nitrogen", 4, ["SC10.10.3"], 2, "var", varset([
  function () {
    return mcq("Plants cannot use nitrogen gas (N2) directly from the air, even though air is 78 percent nitrogen. The step that makes nitrogen usable is",
      "nitrogen fixation: certain bacteria (and lightning) convert N2 into compounds such as ammonia and nitrates that plants can absorb",
      ["photosynthesis by the plant's leaves, which pulls nitrogen gas in through the leaf pores along with carbon dioxide", "respiration in the roots, which breaks the strong bonds in nitrogen gas while the roots take up soil water", "evaporation of soil water, which leaves the nitrogen from the air dissolved in the topsoil for the roots"],
      "The triple bond in N2 is too strong for most organisms to break. Fixing bacteria, many living in legume root nodules, do the chemistry; that is why clover and alders enrich a soil and why farmers rotate legumes.", {});
  },
  function () {
    return mcq("Denitrification is the part of the nitrogen cycle that",
      "returns nitrogen to the atmosphere: bacteria in waterlogged soil convert nitrates back into nitrogen gas",
      ["builds proteins inside animal bodies, using nitrogen taken in when animals eat plants or other animals", "adds nitrate fertilizer to fields, as farmers spread stored nitrogen compounds on their crops each spring", "converts ammonia into plant food, changing one usable nitrogen compound into another in the soil"],
      "The cycle closes where it opened: denitrifying bacteria turn nitrates back into N2 gas, balancing the fixers. Waterlogged soils (bogs and wetlands, common here) are denitrification hotspots.", {});
  },
  function () {
    return mcq("Excess nitrogen fertilizer washing off fields into a pond most directly causes",
      "an algal bloom: the added nitrogen (with phosphorus) removes the nutrient limit on algae, which multiply, die and decay, using up the water's oxygen",
      ["the pond water to become sterile, killing all the algae and other life in it as soon as the fertilizer arrives in the runoff", "nitrogen gas to bubble out until the pond is empty of nitrogen, leaving the water unable to support any algal growth at all", "fish to grow faster with no downside, feeding on the extra algae and thriving as the pond grows richer in nutrients each year"],
      "Nitrogen is a limiting nutrient in most fresh water, so adding it lifts the limit. The bloom's decay is the oxygen problem: decomposers consume dissolved oxygen faster than it is replaced, and fish suffocate in water full of life gone wrong (eutrophication).", {});
  }
]), ["Nitrogen's problem is access: fixation opens the door, denitrification closes the loop."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant is the section's taught carbon-cycle account (store and pump; peat as slowed decay) recognized; the distractors are false on their face.
// LEVELBASIS: sci-u4-cycle-reason=recognize the taught carbon store and flux accounts (SC10.10.3)
E("sci-u4-cycle-reason", 4, ["SC10.10.3"], 2, "var", varset([
  function () {
    return mcq("Cutting down a forest and burning the wood affects the carbon cycle in two ways that both raise atmospheric carbon dioxide. The two ways are",
      "combustion releases the trees' stored carbon at once, and removing the trees ends their photosynthesis, so less carbon dioxide is drawn back out",
      ["the soil stops producing carbon dioxide entirely, so the ground under the cleared forest stops releasing carbon at all", "rainfall over the region becomes carbonated, carrying the extra carbon back down to the ground in every storm that follows", "animals move in and breathe harder, and their extra respiration becomes the main source of new carbon dioxide in the region"],
      "A standing forest is both a store and a pump. Burning empties the store in days; clearing stops the pump for decades. Either alone raises CO2; together they are the double effect that makes deforestation a major term in the carbon budget.", {});
  },
  function () {
    return mcq("Peat bogs cover large areas of Newfoundland and Labrador and matter to the global carbon cycle because",
      "waterlogged, acidic peat slows decay almost to a stop, locking carbon away in the ground for thousands of years",
      ["peat produces oxygen faster than forests, pulling extra carbon out of the air through the bog plants each summer", "bogs convert carbon dioxide directly into peat fuel for export, storing it in harvested blocks burned elsewhere", "bog water dissolves carbon dioxide permanently, holding it in the dark water so it can never return to the air"],
      "Decay needs what a bog denies: oxygen and warmth. Plant material sinks into cold, airless water and accumulates as peat instead of rotting back to CO2, making northern peatlands one of the planet's great long-term carbon stores. Draining or burning peat reverses the storage.", {});
  }
]), ["Cycles questions come down to stores and flows: what holds the element, and which arrows speed up or slow down."]);

/* ---------- SC10.10.4 Soil ---------- */

E("sci-u4-soil", 4, ["SC10.10.4"], 1, "var", varset([
  function () {
    return mcq("From the surface downward, the usual order of soil horizons is",
      "O (organic litter), A (topsoil), B (subsoil), C (parent material), over bedrock",
      ["A (topsoil), O (litter), C (parent material), B (subsoil), over bedrock", "Bedrock, C (parent material), B (subsoil), A (topsoil), O (litter), from the top", "Topsoil, bedrock, subsoil, litter, then parent material, in that order down"],
      "Soil is built in layers: dead material on top, dark humus-rich topsoil where most roots and organisms live, paler subsoil where washed-down minerals collect, then broken parent rock. Remember 'O-A-B-C' from the surface down.", {});
  },
  function () {
    return mcq("Topsoil (the A horizon) is the most valuable layer for plants because it",
      "contains the humus (decayed organic matter) that holds nutrients and water, plus most of the soil's living organisms",
      ["is the deepest layer, closest to groundwater, lying below the subsoil and the parent material in the profile", "is made of pure sand that drains fastest, with coarse grains that hold neither water nor nutrients for roots", "contains no organisms to compete with roots, so plants grow in a clean layer free of microbes and worms"],
      "Humus is the soil's bank account: it stores nutrients, holds moisture and feeds the microbes that cycle matter. Lose the A horizon to erosion and the land's productivity goes with it, which is why topsoil loss is treated as a slow emergency.", {});
  },
  function () {
    return mcq("Leaching in soil refers to",
      "water percolating down through the soil and carrying dissolved minerals and nutrients with it, out of the upper horizons",
      ["plants pulling water upward against gravity, carrying dissolved minerals from deep soil up into their leaves", "earthworms mixing the horizons together, dragging surface material down and bringing subsoil up as they burrow", "frost heaving stones to the surface, pushing buried rocks upward through the soil a little more each winter"],
      "Heavy rainfall regions (including this province) leach their soils steadily: nutrients wash from the A horizon into the B, leaving acidic, nutrient-poor topsoil. It is one reason local garden soils need lime and feeding.", {});
  }
]), ["O, A, B, C from the top down; the A horizon is where the value is."]);

E("sci-u4-soil-ph", 4, ["SC10.10.4"], 2, "var", varset([
  function () {
    return mcq("Most garden and farm plants grow best in soil that is",
      "slightly acidic to neutral (about pH 6.0 to 7.0): at that range, essential nutrients stay available to roots",
      ["strongly acidic (pH 3 to 4): roots thrive in very sour soil, and nutrients stay fully available there", "strongly alkaline (pH 10 to 11): roots thrive in very limy soil, and nutrients stay available there", "any pH at all: pH does not affect plants, and roots take up the same nutrients equally well in any soil"],
      "Soil pH controls nutrient availability, not just comfort: in strongly acidic soil, aluminum becomes soluble (toxic) and phosphorus locks up; in strongly alkaline soil, iron and manganese lock up instead. The middle range keeps the pantry open.", {});
  },
  function () {
    return mcq("Newfoundland garden soils are often too acidic for vegetables. The standard correction is to add",
      "crushed limestone (lime): a base that neutralizes some of the soil acidity and raises the pH toward neutral",
      ["sulfur, to lower the pH further: a treatment that pushes acidic soil in the direction it already leans", "peat moss, to acidify the soil: a material gardeners use when they want a soil to become more acidic", "extra rainwater collected in barrels: stored rain is slightly acidic and is added to the beds each week"],
      "Liming is neutralization applied to a field: calcium carbonate reacts with soil acids (the same chemistry as Unit 2's antacid). Peat and sulfur push pH the wrong way for this problem.", {});
  },
  function () {
    return mcq("Acid precipitation harms forests partly through the soil: as soil acidifies,",
      "toxic aluminum is released from soil minerals and damages roots, while nutrient cations such as calcium and magnesium leach away faster",
      ["the soil becomes so basic that roots dissolve, as the acid rain turns the topsoil strongly alkaline over time", "all soil bacteria multiply beyond control, feeding on the extra acid and crowding out the roots of the trees", "the horizons physically swap places, with the subsoil rising above the topsoil as acid works down the profile"],
      "Acid rain's damage runs underground: hydrogen ions displace nutrient cations (washed away by leaching) and free aluminum that healthy soil keeps locked up. Trees then starve and weaken even if the rain never touches their leaves.", {});
  }
]), ["Soil pH is a nutrient-availability switch: lime raises it, and the province's soils usually need exactly that."]);

/* ---------- SC10.10.5 Bioaccumulation ---------- */

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The typical deals run the taught biomagnification account or compound the printed table's times-ten pattern; one minority variant asks for a concentration the stem's own table prints, which is read off, not analysed.
// LEVELBASIS: sci-u4-bioaccum-table=biomagnification account and the times-ten pattern in a printed chain (SC10.10.5)
E("sci-u4-bioaccum-table", 4, ["SC10.10.5"], 2, "gen", function () {
  var base = s6pick([0.002, 0.005, 0.01, 0.02]);
  var factor = 10;
  var levels = ["Water fleas (zooplankton)", "Capelin (small fish)", "Cod (larger fish)", "Harbour seal"];
  var conc = levels.map(function (_, i) { return base * Math.pow(factor, i); });
  var mode = s6pick(["top", "factor", "whyrisk"]);
  function fmt(v) { return v < 0.1 ? v.toFixed(3) : (v < 1 ? v.toFixed(2) : String(Math.round(v * 10) / 10)); }
  var tableTxt = "Concentrations of a persistent pesticide in a harbour food chain: " + levels.map(function (n, i) { return n + " " + fmt(conc[i]) + " ppm"; }).join("; ") + ".";
  if (mode === "top") {
    var key = fmt(conc[3]) + " ppm";
    return mcq(tableTxt + " The concentration in the harbour seal is",
      key, s6dis(key, [fmt(conc[2]) + " ppm", fmt(conc[3] * 10) + " ppm", fmt(base * 4) + " ppm", fmt(conc[1]) + " ppm"], 3),
      "Each trophic step multiplies the concentration by about 10: " + fmt(base) + " → " + fmt(conc[1]) + " → " + fmt(conc[2]) + " → " + fmt(conc[3]) + " ppm. The seal carries roughly 1000 times the water fleas' concentration.",
      { mode: mode });
  }
  if (mode === "factor") {
    return mcq(tableTxt + " By what factor is the pesticide concentrated from the water fleas to the harbour seal?",
      "1000 times: three trophic transfers at about 10 times each (10 x 10 x 10)",
      ["10 times: only one trophic transfer at about 10 times, with no compounding at all", "30 times: three trophic transfers added together, 10 plus 10 plus 10 in total", "4 times: one for each level listed, counting the levels instead of the transfers"],
      "Count the arrows, not the animals: flea to capelin (x10), capelin to cod (x10), cod to seal (x10). Three multiplications of 10 compound to 1000. This compounding is the magnification in biomagnification.", { mode: mode });
  }
  return mcq(tableTxt + " The seal faces the greatest risk from this pesticide mainly because",
    "it sits at the top of the chain: it eats many contaminated cod over a long life, and the persistent chemical is stored in fat faster than the body can break it down or excrete it",
    ["seals drink more harbour water than fish do, taking in the pesticide directly from the water in far larger daily amounts than any fish in the harbour", "the pesticide is produced inside seal tissue as the seal digests its food, so each seal makes its own supply rather than receiving it from its prey", "seals have no predators to keep their numbers down, so their growing population crowds the harbour until every seal shares the same contaminated water"],
    "Two ingredients make biomagnification dangerous: the chemical persists (it is not broken down), and each predator concentrates what its many prey carried. Long-lived top consumers collect the whole chain's burden.", { mode: mode });
}, ["Count the arrows between levels and multiply by ten for each: the top of the chain collects everything."]);

E("sci-u4-bioaccum-concepts", 4, ["SC10.10.5"], 2, "var", varset([
  function () {
    return mcq("Bioaccumulation and biomagnification differ in that",
      "bioaccumulation is the build-up of a substance inside one organism over its life; biomagnification is the increasing concentration at higher trophic levels of a food chain",
      ["bioaccumulation happens only in water, biomagnification only on land, and neither process can cross between the two environments in a food chain", "biomagnification is the build-up inside one organism over its life, while bioaccumulation is the rising concentration at higher trophic levels", "they are two names for exactly the same process, used for build-up in a single organism and for rising levels across a whole food chain alike"],
      "One organism versus the whole chain: a mussel accumulating metals from the water is bioaccumulation; the gull eating a thousand mussels and ending with far higher levels is biomagnification. The seal table question shows the chain effect.", {});
  },
  function () {
    return mcq("DDT was banned in Canada after it was linked to thinning eggshells in eagles and falcons. The birds were exposed so heavily because",
      "DDT persists in the environment and biomagnifies: top predators ate many contaminated prey, concentrating the chemical until it interfered with calcium use in eggshells",
      ["farmers sprayed DDT directly on the birds' nests, coating the eggs each spring when sprayers passed the fields and woodlands near the nesting sites", "the birds drank DDT from puddles on farms, where rainwater collected the spray in low spots the birds visited daily through the breeding season", "DDT was fed to the birds as medicine, given to nesting pairs by workers who believed it would protect the birds from insect pests in the nest"],
      "The birds were never the target and never touched the spray: the food chain delivered the dose. Persistence plus trophic magnification is exactly the combination that makes a 'safe at low levels' chemical dangerous at the top.", {});
  },
  function () {
    return mcq("Mercury advisories tell people to limit how much large predatory fish (such as shark or swordfish) they eat, especially during pregnancy, because",
      "methylmercury biomagnifies, so long-lived top predators carry the highest mercury levels, and mercury damages the developing nervous system",
      ["large fish are harder to cook safely, so home cooks often serve them before the mercury in the flesh has been cooked out", "mercury evaporates from small fish before they are caught, so only the largest fish still contain mercury when they reach a net or a hook", "the advisories are about the fish's own health, warning people not to eat fish that are themselves sick from mercury in their bodies"],
      "Same pattern, different chemical: emissions become methylmercury in water, plankton take it up, and each trophic step multiplies it. A top predator's flesh can carry a million times the water's concentration, which is why size and trophic level, not freshness, drive the advice.", {});
  }
]), ["Persistence plus a food chain equals magnification: the top consumer always gets the largest dose."]);

/* ---------- Food webs (drawn) ---------- */

function s6WebSVG() {
  function box(x, y, label, fill) {
    return '<rect x="' + x + '" y="' + y + '" width="98" height="24" rx="5" fill="' + (fill || "#eef4ef") + '" stroke="' + S6_INK + '"/>' + figText(x + 49,y + 16,label,11);
  }
  function arrow(x1, y1, x2, y2) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + S6_ALT + '" stroke-width="2" marker-end="url(#ah)"/>';
  }
  var s = '<svg viewBox="0 0 420 260" width="410" role="img" aria-label="A simple food web. Arrows point from the organism eaten to the eater.">';
  s += '<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L7 3 L0 6 Z" fill="' + S6_ALT + '"/></marker></defs>';
  s += box(30, 210, "Shrubs & grasses", "#e6f0e6"); s += box(165, 210, "Berries & seeds", "#e6f0e6"); s += box(300, 210, "Aquatic plants", "#e6f0e6");
  s += box(30, 140, "Snowshoe hare"); s += box(165, 140, "Field mouse"); s += box(300, 140, "Tadpole");
  /* Middle row spaced November 27, 2026 (student Report a Problem): the frog box at
     x=310 overlapped the great horned owl box (240 to 338) by 28 px at the same y, so
     the frog sat on top of the owl. Fox, owl and frog now sit at x=30, 175 and 318
     with clear gaps, and the arrows were re-aimed at the moved boxes. */
  s += box(30, 70, "Red fox"); s += box(175, 70, "Great horned owl"); s += box(318, 70, "Frog");
  s += box(165, 8, "Lynx");
  s += arrow(79, 210, 79, 166); s += arrow(214, 210, 214, 166); s += arrow(349, 210, 349, 166);
  s += arrow(79, 140, 79, 96); s += arrow(230, 140, 255, 96); s += arrow(349, 140, 362, 96);
  s += arrow(60, 70, 190, 34); s += arrow(190, 140, 120, 96); s += arrow(224, 70, 240, 34);
  s += figText(8,18,"Arrows point from food to eater",10,false,"start",{fill:"#666"});
  s += "</svg>";
  return s;
}
E("sci-u4-foodweb", 4, ["SC10.10.1", "SC10.10.2"], 2, "gen", function () {
  var mode = s6pick(["producer", "topeater", "remove", "energy"]);
  var q;
  if (mode === "producer") {
    q = mcq("In the food web shown, the producers are",
      "shrubs and grasses, berries and seeds, and aquatic plants: they make their own food by photosynthesis and every arrow of energy starts with them",
      ["the snowshoe hare, field mouse and tadpole: the first consumers in the web, feeding directly on the producers at the base", "the red fox and the lynx: two predators near the top of the web, hunting the smaller consumers that feed on plants", "the great horned owl and the frog: two consumers in the middle of the web, catching and eating other animals for food"],
      "Producers sit at the base and have only outgoing arrows (others eat them; they eat nothing in the web). Every consumer in the web traces its energy back to one of these three.", { mode: mode });
  } else if (mode === "topeater") {
    q = mcq("Which organism in the web is a top consumer (nothing in this web eats it)?",
      "The lynx: arrows point into it from fox and owl prey lines, but no arrow leaves it toward another predator",
      ["The red fox: it eats hares and mice, but an arrow also runs from the fox up to the lynx that eats it", "The great horned owl: it eats mice and other small animals, but the lynx also takes owls in this web", "The snowshoe hare: it eats shrubs and grasses, and it is eaten in turn by the fox and by the lynx"],
      "Follow the arrows: the fox is eaten by the lynx, and the owl is also taken by the lynx in this web (both arrows run upward into the lynx). The lynx alone has incoming arrows only.", { mode: mode });
  } else if (mode === "remove") {
    q = mcq("If the snowshoe hare were removed from this web, the most direct effects would be",
      "the fox loses a major prey, and the shrubs and grasses face less grazing pressure; the lynx then leans harder on its other prey",
      ["nothing changes: every species has exactly one food, and each species in the web carries on exactly as before", "the producers all die out within a season, as the shrubs and grasses lose the animal that kept them trimmed", "the owl immediately goes extinct, because it depended entirely on the hare and has no other food in the web"],
      "Webs buffer shocks precisely because most consumers have more than one food (the fox also takes mice). Removal ripples: prey of the hare's predators get hunted harder, and the hare's food is released. Single-chain thinking overstates the damage; ignoring the ripples understates it.", { mode: mode });
  } else {
    q = mcq("A frog in this web gets its energy from the tadpole it eats. Tracing the energy back, the frog's energy originally came from",
      "the Sun, captured by the aquatic plants through photosynthesis, then passed to the tadpole and then the frog",
      ["the water itself, which produces energy as it flows through the pond and passes it to every animal there", "the soil under the pond, where energy stored in the mud is taken up by the tadpole as it feeds below", "the frog's own respiration, which makes new energy inside the frog's body each time it breathes"],
      "Every food chain is a relay of captured sunlight: producer photosynthesis is the entry point, and each consumer passes along only a fraction (about 10 percent) of what it received, which is why chains stay short.", { mode: mode });
  }
  q.figure = s6WebSVG();
  return q;
}, ["Arrows point from the eaten to the eater: energy flows in the direction of the arrowheads."]);

/* ---------- SC10.10.6 and 10.7 Interactions, adaptations ---------- */

E("sci-u4-symbiosis", 4, ["SC10.10.7"], 1, "var", varset([
  function () {
    return mcq("Lichen is a partnership of a fungus and an alga: the fungus provides shelter and moisture, the alga photosynthesizes food for both. This relationship is",
      "mutualism: both partners benefit",
      ["commensalism: one benefits, the other is unaffected", "parasitism: one benefits at the other's expense", "predation"],
      "Score the relationship for each side: fungus + (shelter traded for food), alga +. Two pluses is mutualism. Parasitism is + and -, commensalism is + and 0.", {});
  },
  function () {
    return mcq("A black-legged tick feeds on a moose's blood and can weaken the animal through the winter. The tick and moose relationship is",
      "parasitism: the tick benefits and the moose is harmed",
      ["mutualism: both partners benefit from the relationship", "commensalism: one benefits, the other is unaffected", "competition: both sides lose out while contesting a resource"],
      "The tick gains meals; the moose loses blood, energy and sometimes its life to heavy infestations (winter tick is a real and growing pressure on moose here). Plus for one, minus for the other: parasitism.", {});
  },
  function () {
    return mcq("Whale barnacles ride on a whale's skin, gaining transport to food-rich waters; the whale is neither helped nor noticeably harmed. This is",
      "commensalism: one benefits, the other is unaffected",
      ["mutualism: both partners benefit from the arrangement", "parasitism: one partner benefits and the other is harmed", "intraspecific competition: rivals of one species compete"],
      "One plus and one zero: commensalism. The test is the second partner's score: no clear benefit rules out mutualism, and no harm rules out parasitism.", {});
  },
  function () {
    return mcq("Two bull moose fight over access to a cow moose during the rut. This interaction is",
      "intraspecific competition: members of the SAME species competing for a resource (here, mates)",
      ["interspecific competition: members of different species competing against each other for a shared resource", "predation: one animal hunts, kills and eats another, gaining a meal from the encounter", "mutualism: both animals benefit from taking part in the interaction with each other"],
      "Intra means within: same species. Inter means between species. The contested resource (food, mates, territory, light) can be anything; the classification turns only on whether the rivals are the same species.", {});
  }
]), ["Score each partner (+, -, 0) and the relationship names itself."]);

E("sci-u4-adaptations", 4, ["SC10.10.7"], 2, "var", varset([
  function () {
    return mcq("The snowshoe hare turns white in winter and brown in summer. This adaptation helps it survive mainly by",
      "camouflage: matching the background in each season makes it harder for predators (lynx, owls, foxes) to spot",
      ["keeping it warmer in winter through white fur insulation, because a white coat traps body heat better than a brown one does", "signalling to other hares that winter has arrived, so the whole population changes its behaviour at the same time of year", "absorbing more sunlight in summer to speed digestion, because the brown coat takes in heat that helps the gut work faster"],
      "The colour tracks the background, not the temperature: a white hare on snow and a brown hare on bare ground are both hard to see. Climate shifts that uncouple snow cover from the hare's timing expose it, which is why this adaptation is now a climate-change case study.", {});
  },
  function () {
    return mcq("A ptarmigan's feathered feet act like snowshoes, spreading its weight on snow. This is classified as a",
      "structural (physical) adaptation: a body feature that improves survival in its environment",
      ["behavioural adaptation: something the bird does, an action it takes to improve its chances in snow", "physiological adaptation: an internal body process, a chemical change inside the bird that helps it", "learned behaviour passed down by teaching, as older birds show the young how to manage in deep snow"],
      "The three families: structural (built into the body), behavioural (actions, like migration), physiological (internal chemistry, like producing antifreeze proteins). Feathered feet are anatomy, so structural.", {});
  },
  function () {
    return mcq("Spruce trees in exposed coastal sites grow flagged: branches only on the sheltered side, trunks bent away from the wind (tuckamore). This growth pattern is",
      "a response to an abiotic factor: the constant wind prunes and shapes the growing tree",
      ["a disease caused by a fungus, which kills the branches on the exposed side of the tree", "damage done by moose browsing, as moose strip the reachable branches on one side of trees", "a genetic defect in coastal spruce, passed down in the seed of the trees near the shore"],
      "Wind is abiotic, and the tree's shape is a living record of it. The same species grows tall and straight inland: the difference is environment, not genes, which is the mark of a plastic response to a non-living factor.", {});
  }
]), ["Adaptation questions ask 'what problem does this solve?' Name the problem first."]);

/* ---------- SC10.10.8 Biodiversity, succession, sustainability ---------- */

E("sci-u4-biodiversity", 4, ["SC10.10.8"], 2, "var", varset([
  function () {
    return mcq("A forest with many species is generally more stable than a single-species plantation because",
      "biodiversity provides backups: if one species is hit by disease or a bad year, others fill its role, and food webs reroute",
      ["more species means more sunlight reaches the forest, because a mixed canopy of taller trees lets extra light through", "plantations are illegal in Canada, so single-species stands are never planted and mixed forests are the only kind", "diverse forests have no pests at all, because insects and diseases cannot survive where many tree species grow"],
      "Diversity is insurance. A spruce plantation can be levelled by one budworm outbreak with the right host everywhere; a mixed forest loses some trees and keeps functioning. Stability comes from the web having alternate paths.", {});
  },
  function () {
    return mcq("After a forest fire clears a stand, grasses and fireweed move in first, then shrubs, then birch and aspen, and finally spruce and fir return. This sequence is",
      "secondary succession: regrowth on a site where soil already exists",
      ["primary succession: life colonizing bare rock for the first time", "eutrophication", "biomagnification"],
      "The soil (and seeds, roots and microbes) survived the fire, so the community rebuilds in stages: that is secondary succession. Primary succession starts from bare rock or new land, where soil itself must be built first, and takes far longer.", {});
  },
  function () {
    return mcq("A keystone species is one whose",
      "effect on its ecosystem is far larger than its numbers suggest: removing it reshapes the whole community (sea otters holding kelp forests together by eating urchins is the classic case)",
      ["population is the largest in the ecosystem, with more individuals than any other species in the community, so its sheer numbers dominate every food web in the system around it", "name appears first in the species list, at the head of every official list of the ecosystem's species, which is what marks it out as the most important species present there", "body size is the biggest of any consumer, larger and heavier than every other animal that feeds in the ecosystem, which is what gives it such influence over the whole community"],
      "Keystone status is about leverage, not abundance. Sea otters are few compared with urchins, but remove the otters and urchins strip the kelp, collapsing the habitat for hundreds of other species.", {});
  }
]), ["Diversity is insurance; succession is rebuilding, and it is secondary whenever the soil survives."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each variant is the taught population-balance account (removals beyond replacement; an invader released from its checks) recognized; the distractors are single-cause absurdities.
// LEVELBASIS: sci-u4-external=recognize the taught population-balance accounts (SC10.10.6)
E("sci-u4-external", 4, ["SC10.10.6"], 2, "var", varset([
  function () {
    return mcq("The European green crab, an invasive species, has spread into Placentia Bay and other local waters, where it digs up eelgrass beds and eats juvenile shellfish. Its success as an invader is best explained by",
      "arriving without its natural predators and diseases, in an environment with food and habitat it can exploit, so its population grows unchecked",
      ["being the largest crab species in the Atlantic, too big for any local predator or competitor to challenge in its new home waters", "local species choosing not to compete with it, leaving the eelgrass beds and shellfish grounds open for the crab to take over", "the water being too warm for any native crabs, so the bay held no crabs at all until the green crab arrived from overseas"],
      "Invasions are population ecology with the limits removed: enemy release plus available resources gives exponential-style growth, and the damage falls on native species that evolved without this predator or competitor.", {});
  },
  function () {
    return mcq("The 1992 northern cod moratorium followed decades of improving fishing technology and rising catches. In population terms, the collapse happened because",
      "the harvest removed fish faster than births and growth could replace them, so the population was pushed far below a sustainable level and spawning stock shrank",
      ["cod migrated permanently to another ocean, leaving the Grand Banks empty as the whole stock moved away to distant southern waters for good", "the ocean ran out of plankton in one season, starving the cod all at once when the food at the base of their food chain vanished in a single year", "cod stopped reproducing for genetic reasons, with the whole stock losing the ability to spawn at the same time for reasons inside the fish themselves"],
      "A harvested population is a balance sheet: removals beyond the surplus production draw down the capital (the spawning stock). Once the breeders are too few, even stopping the harvest entirely gives a slow, uncertain recovery, which is the lesson the moratorium taught.", {});
  },
  function () {
    return mcq("A highway and subdivision split a forest into two patches, and a ground-nesting bird disappears from the smaller patch within a few years while surviving in the larger one. The best explanation is",
      "habitat fragmentation: the small patch cannot support a viable population (too few mates, too much edge exposure to predators and weather), so local extinction follows even though some habitat remains",
      ["the birds all chose to move to the bigger patch, preferring its size and leaving the smaller patch empty even though it still offered food and nesting sites of their own", "the smaller patch's soil changed type, turning from rich forest soil into poor ground that could no longer support the trees and plants the birds depended on for cover", "birds cannot cross roads under any circumstances, so the two patches were cut off completely the day the highway opened and no bird ever moved between them again"],
      "Fragmentation shrinks effective population size and raises edge effects. A patch can look green and suitable yet function as a sink, which is why conservation planning counts connected area, not just any green space.", {});
  }
]), ["External factors work through the same population bookkeeping: births, deaths, and the limits they run into."]);

E("sci-u4-sustainability", 4, ["SC10.10.8"], 2, "var", varset([
  function () {
    return mcq("Sustainability, as used in this unit, means",
      "using resources and managing ecosystems so that present needs are met without destroying the ability of future generations (and other species) to meet theirs",
      ["never using any natural resource at all, leaving forests, fish stocks and farmland completely untouched by people in every generation", "maximizing this year's harvest while prices are high, taking as much as the market will buy now and leaving future years to themselves", "keeping every ecosystem exactly as it is today, with no change allowed in any habitat, population or harvest anywhere at any time"],
      "Sustainability is not zero use and not frozen nature; it is use within the system's replacement rates, so the capital (soil, stocks, cycles) survives the spending of the interest. The cod collapse is the local monument to the opposite choice.", {});
  },
  function () {
    return mcq("A town wants its fishery to be sustainable. Which policy best fits the science of this unit?",
      "Set catch limits from population surveys so the harvest stays within the stock's surplus production, and protect spawning habitat",
      ["Let each boat catch as much as it can while fish are plentiful, trusting that the stock will always replace what the fleet takes", "Ban all fishing permanently, everywhere, so that no boat ever removes another fish from any stock in any season again", "Import fish and stop monitoring the local stock, relying on foreign catches while the local population goes uncounted"],
      "Sustainable harvest is arithmetic plus habitat: measure the population, take less than the growth, and keep the nursery habitat intact. A permanent total ban is more than sustainability requires, and unmonitored freedom is how stocks collapse.", {});
  },
  function () {
    return mcq("An ecological footprint measures",
      "the area of land and water needed to supply a person's (or a nation's) resources and absorb its wastes, letting lifestyles be compared for sustainability",
      ["the physical size of a person's property, counting the house lot and any other land the person owns or rents where they live", "the number of species a person can name, scored on a test of the plants and animals found in the region around their home", "the distance a person walks outdoors each year, added up from daily walks and hikes on the trails near their home community"],
      "The footprint converts consumption into the one currency ecosystems deal in: productive area. When humanity's total footprint exceeds the planet's productive area (overshoot), the difference is paid out of stored capital, like drawing down a bank account.", {});
  }
]), ["Sustainability is living on the interest, not the capital."]);

/* ---------- Unit 4 CR ---------- */

E("sci-u4-cr-cycle", 4, ["SC10.10.3"], 2, "var", varset([
  function () {
    return textq("The carbon cycle and the atmosphere (4 marks)\n(a) Name the process by which plants remove carbon dioxide from the atmosphere, and state where the carbon goes. (1)\n(b) Describe TWO different processes that return carbon to the atmosphere as carbon dioxide. (1)\n(c) Explain how burning fossil fuels AND clearing forests together increase atmospheric carbon dioxide more than either would alone. (1)\n(d) State one consequence of rising atmospheric carbon dioxide for ecosystems, and one action that reduces the increase. (1)", ["(a) Photosynthesis: the carbon is built into sugars and then into plant tissues (biomass)."], 
      "(a) Photosynthesis: the carbon is built into sugars and then into plant tissues (biomass). (b) Any two: respiration by plants, animals and decomposers; decay of dead matter by decomposers; combustion of wood or fossil fuels. (c) Burning releases carbon that was locked away underground for millions of years, adding new carbon to the active cycle; clearing forests releases the trees' stored carbon AND removes the photosynthesis that would draw carbon back down. The source grows while the sink shrinks, so the two effects add. (d) Consequence (any one): shifting climate zones stress species adapted to local conditions; ocean acidification harms shell-building organisms; longer growing seasons change species interactions. Action (any one): burn less fossil fuel (efficiency, renewables), protect or replant forests and peatlands, restore wetlands.", 
      {});
  },
  function () {
    return textq("The carbon cycle in a bog (4 marks)\nPeat bogs are common across Newfoundland and Labrador.\n(a) Explain why dead plants in a bog decay so slowly, referring to the conditions in the bog. (1)\n(b) State what happens to the carbon in those dead plants over thousands of years, and why bogs are called a carbon store. (1)\n(c) A developer drains a bog to build on it. Explain, using the carbon cycle, why draining the bog leads to carbon dioxide being released. (1)\n(d) Give one other reason, besides carbon storage, why protecting bogs matters to local ecosystems. (1)", ["(a) The bog is waterlogged, so the dead material sits in cold water with very little oxygen, and the water is acidic: decomposer organisms need oxygen, so decay nearly stops."], 
      "(a) The bog is waterlogged, so the dead material sits in cold water with very little oxygen, and the water is acidic: decomposer organisms need oxygen, so decay nearly stops. (b) The carbon accumulates as peat instead of returning to the air: layer on layer of partly decayed material locks carbon away for thousands of years, a long-term store rather than a quick pass-through. (c) Draining lets oxygen reach the peat: decomposers can then work, respiration and decay resume, and the stored carbon is released as carbon dioxide (the bog flips from store to source). (d) Any one: bogs are habitat for specialized species (orchids, pitcher plants, breeding birds); they hold water and reduce downstream flooding; they filter water entering streams.", 
      {});
  },
  function () {
    return textq("Fertilizer and a pond (4 marks)\nFarms above a pond apply nitrogen fertilizer to their fields each spring. By midsummer the pond is green with algae, and fish are found gasping at the surface on still mornings.\n(a) Explain how the fertilizer reaches the pond. (1)\n(b) Explain why the algae multiply so rapidly once the fertilizer arrives. (1)\n(c) Explain why the fish run short of oxygen, even though the algae produce oxygen while they grow. (1)\n(d) State one change in farm practice that would reduce the problem, and say why it works. (1)",
      ["(a) Rain washes dissolved fertilizer off the fields as runoff into streams feeding the pond. (b) Nitrogen is a limiting nutrient in the pond, so adding it removes the limit on algal growth. (c) When the algae die, decomposers multiply and their decay consumes dissolved oxygen faster than it is replaced. (d) Any practice that keeps nitrogen on the field or out of the water"],
      "(a) Rain and meltwater dissolve the fertilizer and carry it off the fields as runoff, through ditches and streams into the pond: the nutrient travels with the water cycle. (b) Nitrogen (with phosphorus) is normally the limiting nutrient for pond algae: in short supply, it caps their growth. The runoff removes the cap, and the algae bloom. (c) The bloom is short-lived; when the algae die, decomposer populations explode to decay them, and decay is respiration: it consumes dissolved oxygen faster than photosynthesis and the surface can replace it, worst at night and on still mornings when no new oxygen is being made. Fish suffocate in the depleted water (eutrophication). (d) Any one, with its mechanism: plant buffer strips of vegetation along waterways (roots and soil trap and absorb nutrients before they reach the pond); apply only the amount the crop needs, when it needs it (less surplus to wash away); avoid spreading before heavy rain is forecast (less runoff while the fertilizer sits on the surface).",
      {});
  }
]), ["For cycle questions, name the store, the process on each arrow, and what speeds it up or slows it down."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Compute the factor from stated concentrations and restate the taught persistence mechanism and its lesson; the written form of the section's canonical account.
// LEVELBASIS: sci-u4-cr-bioaccum=magnification factor plus the taught persistence mechanism (SC10.10.5)
E("sci-u4-cr-bioaccum", 4, ["SC10.10.5"], 2, "var", varset([
  function () {
    return textq("Mercury in a northern food chain (3 marks)\nMercury entering a lake is converted by bacteria into methylmercury, which is stored in body fat and not excreted. Measurements in one lake: phytoplankton 0.004 ppm; zooplankton 0.04 ppm; small fish 0.4 ppm; lake trout (a top predator) 4 ppm.\n(a) By what factor does the concentration increase from phytoplankton to lake trout? Show your reasoning. (1)\n(b) Explain why the trout, and not the phytoplankton, ends up with a dangerous concentration even though the water itself tests at a barely measurable level. (1)\n(c) A public health advisory recommends limiting meals of large lake trout for pregnant people and young children, but sets no limit on small fish from the same lake. Use the data to justify the different advice. (1)", ["(a) 4 / 0.004 = 1000: a thousandfold increase, built from three trophic transfers of about x10 each."], 
      "(a) 4 / 0.004 = 1000: a thousandfold increase, built from three trophic transfers of about x10 each. (b) The chemical persists: each organism keeps what it eats, and a trout eats many small fish over years of life, each carrying the burden of the zooplankton and phytoplankton beneath them. Concentration compounds up the chain, so the top consumer collects the whole lake's worth in its own tissues. (c) The small fish sit at 0.4 ppm, one tenth of the trout's 4 ppm and far below it in total dose per meal; risk follows concentration, and the most vulnerable (developing nervous systems) get the strictest advice where the concentration is highest.", 
      {});
  },
  function () {
    return textq("A pesticide that would not go away (3 marks)\nA persistent pesticide was sprayed on farmland for years at rates considered safe for the organisms sprayed. A decade later, fish-eating birds in the region were found with pesticide levels hundreds of times higher than the water in their lakes, and their eggshells were thinning.\n(a) Name and define the process that produced the birds' high levels. (1)\n(b) Explain why the pesticide's persistence (it breaks down very slowly) is essential to the problem. (1)\n(c) Suggest why 'the spray was applied at a safe concentration' did not protect the birds, and state the lesson for approving new chemicals. (1)", ["(a) Biomagnification: the increasing concentration of a persistent substance at successively higher trophic levels of a food chain."], 
      "(a) Biomagnification: the increasing concentration of a persistent substance at successively higher trophic levels of a food chain. (b) If the chemical broke down quickly, each organism would clear it before being eaten, and concentrations could not compound; persistence means every meal's dose is kept and added to the next, in the prey and then in the predator. (c) Safety was judged at the level of the sprayed organism, but the food chain multiplied the dose a hundredfold before it reached the birds: the effective exposure of top consumers was never 'safe'. The lesson: approval must consider the whole food chain and the chemical's lifetime, not single-species tests at the applied concentration. (This is the DDT story, the case that created modern pesticide regulation.)", 
      {});
  }
]), ["Risk lives at the top of the chain: concentration, persistence and position together decide it."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Classify scene elements biotic or abiotic, name a competition and its type, recognize the growth pattern: the unit's classification routines applied to a described scene.
// LEVELBASIS: sci-u4-cr-scene=classify scene elements and interactions by the taught categories (SC10.10.1, SC10.10.2)
E("sci-u4-cr-scene", 4, ["SC10.10.1", "SC10.10.2"], 2, "var", varset([
  function () {
    var q = textq("Reading an ecosystem scene (3 marks)\nThe illustration shows a forest clearing in late spring: snowshoe hares graze on new grass and low shrubs while a lynx watches from the treeline. Rain has pooled in a shallow hollow; spruce and birch ring the clearing, and fallen leaves cover the ground under the trees.\n(a) From the scene, identify one biotic factor and one abiotic factor. (1)\n(b) Give one example of competition that could occur in this scene, and state whether it is interspecific or intraspecific competition. (1)\n(c) The hare population in the clearing has grown at the same level for several years, with births balanced by deaths and predation. Is this population in equilibrium or in exponential growth? Explain your answer in one or two sentences. (1)", ["(a) Biotic (any one): hares, lynx, grass, shrubs, spruce, birch."],
      "(a) Biotic (any one): hares, lynx, grass, shrubs, spruce, birch. Abiotic (any one): the rainwater pooled in the hollow, sunlight, the soil beneath the fallen leaves. (b) Any one, correctly classified: hares competing with each other for grass or shrubs (intraspecific, same species); grass and shrubs competing for sunlight, water and space (interspecific, different species). (c) Equilibrium: the population size is steady because gains (births) are balanced by losses (deaths, including predation), the pattern of a population at or near carrying capacity. Exponential growth would show the population climbing at an ever-increasing rate with no balancing losses.",
      {});
    q.figure = '<img src="banks/sci-1206/assets/scene-forest-clearing.jpg" alt="Illustration of a forest clearing in late spring: two snowshoe hares grazing on grass and low shrubs, a lynx watching from the treeline, a rain-filled hollow, and spruce and birch trees ringing the clearing over fallen leaves" style="max-width:100%;height:auto">';
    return q;
  },
  function () {
    var q = textq("Reading an ecosystem scene (3 marks)\nThe illustration shows the edge of a pond in summer: a cow moose and her calf browse in the shallows while a beaver sits at the shore beside the alder trunk it has gnawed through. Cattails and sedges crowd the shallows, water lilies float on the open water, dragonflies hunt over the pond, and the shore is soft mud.\n(a) From the scene, identify one biotic factor and one abiotic factor. (1)\n(b) Give one example of competition that could occur in this scene, and state whether it is interspecific or intraspecific competition. (1)\n(c) The beaver population at the pond has doubled every year for three years since the first pair arrived, with plenty of food and no predators yet. Is this population in equilibrium or in exponential growth? Explain your answer in one or two sentences. (1)", ["(a) Biotic (any one): moose, calf, beaver, water lilies, alders, cattails, sedges, dragonflies."],
      "(a) Biotic (any one): moose, calf, beaver, water lilies, alders, cattails, sedges, dragonflies. Abiotic (any one): pond water, sunlight, mud (soil). (b) Any one, correctly classified: the moose and beaver both eating shoreline vegetation (interspecific); two beavers, or family members, competing for alders (intraspecific); cattails and sedges competing for light and space in the shallows (interspecific). (c) Exponential growth: a constant doubling pattern with no limiting factor yet in play (food plentiful, predators absent) is the J-curve pattern. It cannot continue indefinitely: food, space or predation will eventually bend it toward equilibrium at the carrying capacity.",
      {});
    q.figure = '<img src="banks/sci-1206/assets/scene-pond-edge.jpg" alt="Illustration of the edge of a pond in summer: a cow moose and her calf browsing in the shallows, a beaver beside a gnawed alder trunk, cattails and sedges in the shallows, water lilies and dragonflies over the open water, and a soft mud shore" style="max-width:100%;height:auto">';
    return q;
  }
]), ["Answer from the scene you are given: name the actual organisms and factors pictured, then apply the definitions."]);

/* Blueprint CR additions (Nov 19, 2026): the pool-depth audit of the
   test blueprint found both Sustainability tests unable to reach
   their 5 CR marks (Test 1 held {4, 3}; Test 2 a single 3). One
   2-mark entry in each half of the unit closes both partitions:
   3 + 2 in each case. */

E("sci-u4-cr-soil", 4, ["SC10.10.4"], 2, "var", varset([
  function () {
    return textq("Two fields, two soils (2 marks)\nField A is mostly sand with very little humus. Field B is a loam rich in humus. In a dry summer, Field B's crops keep growing while Field A's crops wilt.\n(a) State one way humus improves a soil for plant growth. (1)\n(b) Explain why Field A dries out faster than Field B after the same rain. (1)", ["(a) Any one: humus holds water and dissolved nutrients in the soil within reach of roots; it feeds the decomposers that release nutrients from dead matter; it binds loose particles into a structure that roots and air can move through."],
      "(a) Any one: humus holds water and dissolved nutrients in the soil within reach of roots; it feeds the decomposers that release nutrients from dead matter; it binds loose particles into a structure that roots and air can move through. (b) Sand grains are large with wide gaps between them, so rain drains straight through and little water is stored. Field B's humus works like a sponge, holding water in the soil (and its finer particles drain slowly), so moisture stays available to the roots long after the rain has stopped.",
      {});
  },
  function () {
    return textq("Reading a soil pit (2 marks)\nA soil pit shows a dark top layer full of roots and earthworms, above a pale lower layer of mostly clay.\n(a) Explain why the dark top layer is the most fertile part of the soil. (1)\n(b) A gardener mixes compost into a clay garden bed. State the change this makes to the soil, and one benefit it gives the plants. (1)", ["(a) The top layer is the topsoil: it holds the humus, the decayed matter whose nutrients the decomposers living there are releasing, so it carries the available minerals that roots take up."],
      "(a) The top layer is the topsoil: it holds the humus, the decayed matter whose nutrients the decomposers living there are releasing, so it carries the available minerals that roots take up. The pale clay below has almost no organic matter and few nutrients to offer. (b) The compost adds organic matter (humus) to the clay. Benefit (any one): the tight clay structure opens up, so water drains and air reaches roots instead of waterlogging; or the compost's nutrients are released as it decays, feeding the plants.",
      {});
  }
]), ["Humus is the soil's savings account: water and nutrients held where roots can reach them."]);

E("sci-u4-cr-biodiv", 4, ["SC10.10.7"], 2, "var", varset([
  function () {
    return textq("One variety or many (2 marks)\nOne farm valley plants a single variety of potato in every field. A neighbouring valley plants several potato varieties alongside other crops.\n(a) State what biodiversity means in this setting. (1)\n(b) Explain why the single-variety valley is at greater risk if a potato disease arrives. (1)", ["(a) The variety of living things in the area: here, the genetic variety within the potato crop and the variety of species grown and living alongside it."],
      "(a) The variety of living things in the area: here, the genetic variety within the potato crop and the variety of species grown and living alongside it. (b) Every plant in the single-variety valley shares the same resistance, so a disease that can attack one plant can attack them all and the whole crop can fail at once. In the mixed valley the varieties differ, so some resist the disease, and the other species present support predators and pollinators that buffer the loss: diversity spreads the risk.",
      {});
  },
  function () {
    return textq("The hedgerow's quiet work (2 marks)\nA farmer removes the hedgerows between fields to plant more wheat. Within a few years, outbreaks of aphids in the wheat grow noticeably worse.\n(a) State one way the hedgerows added to the farm's biodiversity. (1)\n(b) Explain the connection between removing the hedgerows and the worse aphid outbreaks. (1)", ["(a) Any one: the hedgerows were habitat, food, shelter and breeding sites, for birds, insects and other species beyond the crop itself, so they raised the number of species living on the farm."],
      "(a) Any one: the hedgerows were habitat, food, shelter and breeding sites, for birds, insects and other species beyond the crop itself, so they raised the number of species living on the farm. (b) The hedgerows housed the aphids' predators, such as ladybirds, spiders and birds. Removing them removed the predators' habitat, so aphid numbers were no longer held in check and outbreaks grew: the farm had been getting a pest-control service from its biodiversity without noticing it.",
      {});
  }
]), ["Variety is insurance: the more kinds of life, the fewer single points of failure."]);

/* ---------- Unit 4 depth additions ---------- */

E("sci-u4-biomes", 4, ["SC10.10.1"], 1, "var", varset([
  function () {
    return mcq("Most of Newfoundland and Labrador's land area belongs to which terrestrial biome?",
      "Boreal forest (taiga): coniferous forest of spruce and fir with cold winters, short cool summers and acidic, nutrient-poor soils",
      ["Tundra across the whole province, with low plants, permafrost and no trees anywhere from the coast to the interior", "Temperate deciduous forest of maple and oak, with mild winters and broad-leaved trees that drop their leaves in autumn", "Grassland: the province is mostly open prairie, with deep grass soils and almost no forest cover in any region"],
      "The island and southern Labrador are boreal: conifers built for snow load and a short growing season. Tundra takes over in northern Labrador and at high elevations; deciduous forest and grassland belong to milder, drier regions far to the south and west.", {});
  },
  function () {
    return mcq("A biome is defined mainly by",
      "its climate (temperature and precipitation patterns) and the community of organisms adapted to that climate",
      ["the country it is in, together with the borders and the part of the continent where the biome happens to be found", "the single largest animal living there, whose size and habits set the character of the whole community around it", "the type of rock under the soil alone, regardless of the rain, snow and temperatures the region receives each year"],
      "Climate is the sorting force: the same biome (boreal forest, desert, tundra) appears on different continents wherever the same temperature and rainfall pattern occurs, with different but similarly adapted species filling the roles.", {});
  },
  function () {
    return mcq("Tundra plants such as those in northern Labrador are typically low, ground-hugging and fast to flower. These traits are adaptations to",
      "a very short, cold growing season with strong winds and a layer of permanently frozen ground (permafrost) below the surface",
      ["extreme heat and drought, in a climate where summer temperatures stay high and rain almost never falls at all", "deep shade under tall trees, where little sunlight reaches the ground through a closed canopy overhead in summer", "soil that is rich and deep, offering roots easy growing conditions and a long season to spread through it freely"],
      "Tundra life is a race against the calendar: grow low (out of the wind), flower fast, and root shallow above the permafrost. Every trait on the list answers a specific hardship of the climate.", {});
  }
]), ["Biome equals climate plus its adapted community: name the climate and the community follows."]);

E("sci-u4-foodchain", 4, ["SC10.10.1", "SC10.10.2"], 1, "var", varset([
  function () {
    return mcq("In the chain grass → grasshopper → frog → heron, the frog is the",
      "secondary consumer: it eats a primary consumer (the grasshopper, which ate the producer)",
      ["producer: it makes its own food from sunlight by photosynthesis, as the grass does", "primary consumer: it eats a producer (the grass, at the start of the chain) directly", "decomposer: it breaks down dead organisms and returns their nutrients to the soil"],
      "Count from the producer: grass (producer), grasshopper (primary consumer, herbivore), frog (secondary consumer), heron (tertiary consumer). Trophic level and consumer level are the same count.", {});
  },
  function () {
    return mcq("Only about 10 percent of the energy at one trophic level becomes biomass at the next. The other 90 percent is mostly",
      "used by the organisms for living (movement, body heat, life processes) and lost as heat, or passed to decomposers in waste and uneaten parts",
      ["destroyed, violating conservation of energy, so the missing energy simply stops existing once an animal has used its food", "stored in the soil as new minerals, buried under the ground where the next trophic level cannot reach them ever again", "reflected back to the Sun, returned to space as light given off by the animals and plants at each level in turn"],
      "Energy is never destroyed, it is spent: an animal burns most of its food staying alive, and that energy leaves as heat. The 10 percent rule is why food chains rarely exceed four or five levels and why top predators are always rare.", {});
  },
  function () {
    return mcq("Decomposers (bacteria and fungi) are essential to every ecosystem because they",
      "break down dead organisms and waste, returning nutrients to the soil and water for producers to use again",
      ["produce energy from sunlight for the food web, capturing light the way green plants do in photosynthesis", "eat only invasive species, keeping introduced pests down so native food webs are never disturbed by them", "prevent all disease in populations, killing the microbes that would otherwise spread sickness through herds"],
      "Without decomposers, nutrients would stay locked in dead bodies and ecosystems would run out of the raw materials for new growth within years. They are the cycle-closers of Unit 4, just as they were in the carbon cycle.", {});
  }
]), ["Count trophic levels from the producer, and remember the 10 percent toll at every step."]);

E("sci-u4-invasive", 4, ["SC10.10.6"], 1, "var", varset([
  function () {
    return mcq("An invasive species is best defined as",
      "a non-native species whose population spreads and causes harm to native ecosystems, economies or health in its new home",
      ["any species that lives near people, found around towns, farms and harbours wherever settlement provides it with food", "any species with a large population, spreading quickly because its numbers are already high in the place where it lives", "a species that is endangered in its home range, at risk there and protected by law in the country it came from"],
      "Three parts: not from here, spreading, and causing harm. Plenty of introduced species stay quiet (most garden plants); the invasive minority combine fast reproduction with freedom from their natural enemies.", {});
  },
  function () {
    return mcq("Moose are not native to the island of Newfoundland: a few were introduced in 1878 and 1904. Their population exploded in the new home mainly because",
      "the island offered abundant food and habitat with none of the mainland's established wolf packs to limit them",
      ["moose reproduce faster in cold climates by nature, so each cow raised more calves on the island than elsewhere", "the introduced moose were a special fast-breeding variety, selected for rapid reproduction before their release", "there were no other animals eating plants on the island, so every shrub and tree was left to the moose alone"],
      "Classic introduction pattern: resources plentiful, predators and parasites left behind, so the population grew exponentially for decades before food limits and management brought it toward balance. The moose is now both a valued game animal and an ecosystem force (its browsing reshapes forests).", {});
  }
]), ["Introduced is a fact; invasive is introduced plus spreading plus harmful."]);

E("sci-u4-species-risk", 4, ["SC10.10.8"], 2, "var", varset([
  function () {
    return mcq("Newfoundland's woodland caribou herds declined sharply in recent decades. Which combination of factors do biologists most often cite?",
      "Predation on calves (including by coyotes, a recent arrival on the island), habitat change, and hunting pressure together outpacing calf survival",
      ["Caribou forgot their migration routes, losing the paths to their calving grounds and wintering areas as the older animals died off", "The herds all moved to Labrador permanently, leaving the island empty as the animals crossed to the mainland for better feeding", "Winters became so warm that caribou overheat, their heavy winter coats trapping heat through the season until the animals weaken"],
      "Population decline is bookkeeping again: when deaths (calves especially) exceed births year after year, the herd shrinks. A new predator changed the death column while habitat change squeezed the birth column (lichen-rich mature forest lost), and management responds on both sides of the ledger.", {});
  },
  function () {
    return mcq("Protecting a species at risk usually requires protecting its habitat, not just banning hunting, because",
      "a population cannot recover without the food, shelter, breeding sites and space its life cycle needs, however safe individuals are from being killed",
      ["hunting bans are impossible to enforce anywhere at all, so officers cannot stop illegal hunting even where a ban is in place", "habitats are cheaper to protect than species, so governments choose the option that costs the public the least money each year", "individual animals do not matter to populations, so protecting single animals never helps a species recover its numbers"],
      "Individuals are the population only when the environment can carry them: protect the animals but lose the calving grounds or the winter range, and the births column collapses anyway. Habitat is the carrying capacity made visible.", {});
  }
]), ["Conservation works on the whole ledger: births, deaths and the habitat that sets both."]);




/* Lengthening tranche additions (Nov 20, 2026): depth priced in
   Science-Test-Lengthening-Feasibility-2026-11-20.md, Section 6 and
   Section 7: one SR entry each on SC10.10.4, SC10.10.5, SC10.10.6 and
   SC10.10.7, and one 2-mark Level 2 CR entry closing Unit 4 Test 2's
   CR gap. SME-flagged for the specialist pass. */

E("sci-u4-soil-texture-judge", 4, ["SC10.10.4"], 2, "gen", function () {
  var soils = [
    { t: "70% sand, 20% silt, 10% clay", hold: "poorly, because the large sand particles leave big spaces that water drains through quickly", drain: "very fast, because the large spaces between sand particles let water pass through", improve: "adding compost and organic matter to help it hold water and nutrients" },
    { t: "20% sand, 30% silt, 50% clay", hold: "very well, because the tiny clay particles leave small spaces that hold water tightly", drain: "very slowly, because the tiny spaces between clay particles barely let water pass", improve: "adding sand and organic matter to open up its structure and improve drainage" },
    { t: "40% sand, 40% silt, 20% clay", hold: "moderately well, because its mix of particle sizes leaves a balance of large and small spaces", drain: "moderately, because its mix of particle sizes lets some water through while holding some back", improve: "adding a little organic matter each year to maintain its balanced structure" },
    { t: "85% sand, 10% silt, 5% clay", hold: "very poorly, because it is nearly all large sand particles with wide spaces between them", drain: "fastest of all, because almost every space between its particles is large", improve: "adding compost and organic matter to help it hold water and nutrients" },
    { t: "10% sand, 40% silt, 50% clay", hold: "very well, because half of it is tiny clay particles whose small spaces hold water tightly", drain: "slowest of all, because its clay particles pack into spaces too small for water to move through", improve: "adding sand and organic matter to open up its structure and improve drainage" },
    { t: "33% sand, 33% silt, 34% clay", hold: "moderately well, because its even mix of particle sizes holds a fair amount of water", drain: "moderately, because its even mix of particle sizes gives a balance of drainage and holding", improve: "adding a little organic matter each year to maintain its balanced structure" }
  ];
  var s = s6pick(soils), mode = s6ri(0, 2);
  var ctx = s6pick(["A gardener in Newfoundland and Labrador is checking soil before planting.", "A farmer sends a soil sample for analysis.", "A student examines soil from a school garden plot.", "A landscaper tests soil before laying a new lawn.", "A market gardener checks a new field in spring."]);
  if (mode === 0) {
    return mcq(ctx + " The soil is " + s.t + ". Compared with other soils, this soil will hold water",
      s.hold,
      ["very well in all weathers, because its large sand particles soak up water and hold it tightly like the filling of a sponge", "poorly in every case without exception, because soil texture has absolutely no effect at all on how water is held in a soil", "exactly as well as any other soil anywhere, because every soil holds precisely the same amount of water after a rainfall"],
      "Water holding follows particle size: sand has the largest particles and the largest spaces, so water drains through and little is held; clay has the tiniest particles and holds water tightly; silt is in between. A soil that is " + s.t + " holds water <b>" + s.hold + "</b>.", { soil: s.t });
  }
  if (mode === 1) {
    return mcq(ctx + " The soil is " + s.t + ". A soil scientist would describe its drainage as",
      s.drain,
      ["fastest of all when the clay content is at its highest, because the channels between clay particles carry water straight downward", "completely unaffected by its texture, because drainage is decided only by the slope of the land the soil happens to sit on", "always moderate in every field, because all soils drain at very nearly the same rate when measured over a full day"],
      "Drainage is the other side of water holding: large sand particles leave large spaces, so water passes through quickly, while clay's tiny spaces slow drainage down. For a soil that is " + s.t + ", drainage is <b>" + s.drain + "</b>.", { soil: s.t });
  }
  return mcq(ctx + " The soil is " + s.t + ". Which change would most improve this soil for growing vegetables?",
    s.improve,
    ["removing all of its organic matter so that only mineral particles remain in the soil", "compacting it firmly with heavy machinery so that its particles pack tightly together", "replacing the whole topsoil with pure beach sand from the nearest shoreline"],
    "Soil improvement works on the soil's weakness: a sandy soil's weakness is holding water and nutrients, a clay soil's weakness is drainage and workability, and a balanced loam mainly needs its organic matter maintained. For this soil the best change is <b>" + s.improve + "</b>.", { soil: s.t });
}, ["Use the percentages: sand drains fast and holds little, clay holds water but compacts.", "The claim fails when the texture's real behaviour contradicts it."]);

E("sci-u4-bioaccum-calc", 4, ["SC10.10.5"], 2, "gen", function () {
  var base = s6pick([0.002, 0.005, 0.010, 0.020, 0.050]);
  var factor = s6pick([5, 10, 20]);
  var lvl = s6pick([2, 3, 4]);
  var chain = s6pick([
    ["phytoplankton", "zooplankton", "small fish", "large fish", "osprey"],
    ["algae", "snails", "sunfish", "bass", "heron"],
    ["pondweed", "insect larvae", "minnows", "trout", "eagle"]
  ]);
  var conc = base * Math.pow(factor, lvl - 1);
  var wrongs = [s6sf(base * factor * (lvl - 1), 2) + " ppm", s6sf(base * Math.pow(factor, lvl), 2) + " ppm", s6sf(base * lvl, 2) + " ppm"].filter(function (w) { return w !== s6sf(conc, 2) + " ppm"; });
  while (wrongs.length < 3) wrongs.push(s6sf(conc * (wrongs.length + 2), 2) + " ppm");
  return mcq("A pesticide enters a pond food chain: " + chain.join(" \u2192 ") + ". The " + chain[0] + " contain " + base + " ppm of the pesticide, and the concentration is multiplied by " + factor + " at each step up the chain because the pesticide is stored in fat and not broken down. What is the concentration in the " + chain[lvl - 1] + ", at trophic level " + lvl + "?",
    s6sf(conc, 2) + " ppm", wrongs.slice(0, 3),
    "Each step up multiplies the concentration by " + factor + ". From trophic level 1 to level " + lvl + " there are " + (lvl - 1) + " multiplications: " + base + " \u00D7 " + factor + "^" + (lvl - 1) + " = <b>" + s6sf(conc, 2) + " ppm</b>. This is bioaccumulation (biomagnification): the concentration grows at each trophic level, it does not add the factor each time.", { base: base, factor: factor, lvl: lvl });
}, ["Bioaccumulation multiplies at each trophic step; count the steps from the water.", "Apply the factor once per step, in order, and keep track of the units."]);

E("sci-u4-external-effects", 4, ["SC10.10.6"], 2, "var", varset([
  function () {
    return mcq("A three-year drought lowers the water level of a marsh. Which is the most likely long-term effect on the marsh ecosystem?",
      "Water plants decrease, and the animals that feed and shelter in them decline as well",
      ["Every species in the marsh increases, because competition for the remaining water disappears completely", "Nothing else changes, because the ecosystem replaces the lost water entirely on its own within a season", "Only the water level itself changes, because populations are never affected by changes in their habitat"],
      "An external factor such as drought changes the habitat itself: less water means fewer water plants, and the insects, fish and birds that depend on those plants for food and shelter decline with them. The most likely long-term effect is <b>water plants decrease, and the animals that feed and shelter in them decline as well</b>.", {});
  },
  function () {
    return mcq("A forest fire burns a large area of spruce forest, leaving ash-covered soil. Which sequence best describes what follows?",
      "Fast-growing plants colonize the ash-rich soil first, and shrubs and young trees follow as the soil deepens",
      ["The spruce forest returns at its full original height within a single growing season after the fire", "No plants can ever grow there again, because the fire has permanently sterilized the soil beneath the ash", "The animals return first, and the plants come back only after the animals have fully recolonized the area"],
      "Fire is an external factor that resets the community without removing the soil; ash adds minerals, and succession restarts with fast-growing colonizers before shrubs and trees return. The sequence is <b>fast-growing plants colonize the ash-rich soil first, and shrubs and young trees follow as the soil deepens</b>.", {});
  },
  function () {
    return mcq("A town drains a wetland to build a parking lot. Which effect on the local ecosystem is most direct?",
      "Species that depended on the wetland lose their habitat, and local biodiversity falls",
      ["Flooding in the town decreases afterwards, and not a single wetland species is affected by the change", "The wetland species simply move into the parking lot and continue their lives in that habitat instead", "Biodiversity rises across the town, because an entirely new human land use has been added to the area"],
      "Draining removes the habitat itself, an external change imposed on the ecosystem: wetland species lose the conditions they need, so populations fall or disappear locally. The most direct effect is <b>species that depended on the wetland lose their habitat, and local biodiversity falls</b>.", {});
  },
  function () {
    return mcq("Volcanic ash from an eruption covers farmland in a thick layer, blocking sunlight for a season. Which is the most likely effect on the farm ecosystem that year?",
      "Crop growth collapses because photosynthesis is blocked, and organisms that feed on the crops decline",
      ["Crops grow faster than before, because the ash layer blocks every harmful insect from reaching them", "Only the appearance of the fields changes that year, while the crop yields stay exactly the same as usual", "Soil organisms multiply so much in the ash that the crop losses are fully replaced within the same season"],
      "Ash is an external factor acting through sunlight: with light blocked, photosynthesis and crop growth collapse, and the organisms fed by those crops decline in turn. The most likely effect is <b>crop growth collapses because photosynthesis is blocked, and organisms that feed on the crops decline</b>.", {});
  },
  function () {
    return mcq("An introduced disease kills most of the rabbits in an area within two years. Which is the most likely effect on the rest of the ecosystem?",
      "Predators that hunted rabbits switch prey or decline, and plants the rabbits grazed grow denser",
      ["Nothing else in the ecosystem changes, because every species in it lives completely independently of the others", "The grasses decrease across the area, because the rabbits are no longer there to trample and spread them", "The predators increase in number, because there is far less competition for hunting territory without rabbits"],
      "Disease is an external factor acting on one population, and the effects travel through the food web: rabbit predators lose a food source, and the plants rabbits ate are released from grazing. The most likely effect is <b>predators that hunted rabbits switch prey or decline, and plants the rabbits grazed grow denser</b>.", {});
  }
]), ["Sort the options: which ones happen outside the organism's body?", "An effect on one species that lands on another species is external."]);

E("sci-u4-biodiversity-judge", 4, ["SC10.10.7"], 2, "gen", function () {
  var plots = [
    { a: ["12 species", "a mix of grasses, shrubs and wildflowers"], b: ["3 species", "almost all one grass species"], richer: "A" },
    { a: ["4 species", "one wheat variety across the whole field"], b: ["15 species", "many crop and wild plant species"], richer: "B" },
    { a: ["20 species", "trees, shrubs, mosses and fungi in layers"], b: ["18 species", "a plantation of two tree species with little undergrowth"], richer: "A" },
    { a: ["6 species", "a garden of a single potato variety"], b: ["9 species", "several vegetable varieties plus flowering borders"], richer: "B" },
    { a: ["8 species", "a hay meadow with several grasses and legumes"], b: ["5 species", "a lawn of two grass species mowed weekly"], richer: "A" },
    { a: ["2 species", "a greenhouse holding one tomato variety"], b: ["11 species", "a community garden with many kinds of plants"], richer: "B" },
    { a: ["25 species", "a mature forest with plants of many ages and sizes"], b: ["7 species", "a replanted stand of one spruce species"], richer: "A" },
    { a: ["5 species", "a barley field of a single variety"], b: ["14 species", "a mixed farm with crops, hedgerows and a pond"], richer: "B" }
  ];
  var p = s6pick(plots), mode = s6ri(0, 1);
  var ctx = s6pick(["Two plots are surveyed for a science project.", "A conservation group compares two sites.", "Two farms are compared in a study of resilience."]);
  var eq = s6pick(["They are equal, because both plots cover the same area of land", "They are equal, because biodiversity depends only on the number of individual plants", "They are equal, because any two living communities have the same biodiversity"]);
  var desc = ctx + " Plot A has " + p.a[0] + ": " + p.a[1] + ". Plot B has " + p.b[0] + ": " + p.b[1] + ".";
  if (mode === 0) {
    return mcq(desc + " Which plot has the greater biodiversity?",
      "Plot " + p.richer,
      ["Plot " + (p.richer === "A" ? "B" : "A"), eq, "Biodiversity cannot be compared at all without counting every individual organism"],
      "Biodiversity is the variety of species in a community, not the plot size or the raw count of individuals. Comparing the two descriptions, <b>Plot " + p.richer + "</b> has the greater biodiversity.", {});
  }
  return mcq(desc + " A disease arrives that attacks one plant species in each plot. Which plot's plant community is more likely to keep functioning, and why?",
    "Plot " + p.richer + ", because its other species can take over the roles of the species that is lost",
    ["Plot " + (p.richer === "A" ? "B" : "A") + ", because a community with fewer species gives the disease fewer hosts to infect", "Both plots equally, because a plant disease affects every community in exactly the same way", "Neither plot, because losing even one species always causes a whole community to collapse"],
    "A more diverse community has more species able to take over the roles of one that is lost, so it is more resistant to a disturbance such as disease. <b>Plot " + p.richer + ", because its other species can take over the roles of the species that is lost</b>.", {});
}, ["Biodiversity is about the variety and number of species, not the size of one population.", "A monoculture can be huge and still be low in biodiversity."]);

E("sci-u4-cr-pesticide-chain", 4, ["SC10.10.5"], 2, "var", varset([
  function () {
    return textq("Explaining a pesticide's effect (2 marks)\nA farmer sprays a pesticide on a wheat field. Small amounts enter a nearby stream. Explain why fish-eating birds near the stream can be harmed by the pesticide even though they never touch the sprayed field. (2)",
      ["The pesticide is taken up by organisms at the bottom of the food chain and is stored in fat rather than broken down or excreted."],
      "Marking points (2): 1 mark for bioaccumulation: each consumer eats many prey over its life, so the stored pesticide concentrates at each trophic level. 1 mark for the conclusion that top consumers such as fish-eating birds end up with the highest concentrations, high enough to cause harm (for example, thin eggshells or poisoning). Model answer: The pesticide passes from the water into algae and small organisms and is stored in their fat. Small fish eat many of them, larger fish eat many small fish, and birds eat many fish, so the concentration grows at every step. <b>The birds receive the highest dose because the pesticide concentrates up the food chain</b>.", {});
  },
  function () {
    return textq("Explaining a pesticide's effect (2 marks)\nMercury from a distant industrial source is found in a lake at extremely low concentrations, yet the lake's largest fish are unsafe to eat often. Explain how the mercury can be so dilute in the water but so concentrated in the large fish. (2)",
      ["Plankton absorb the mercury from the water and retain it in their tissues."],
      "Marking points (2): 1 mark for uptake and retention: organisms at the first trophic level take in the mercury and store it rather than excreting it. 1 mark for magnification over the chain: each predator consumes many prey in its lifetime, accumulating their mercury, so the oldest, largest top predators carry the highest concentration. Model answer: The mercury enters plankton from the water and stays in their tissues. Small fish eat huge numbers of plankton, and large fish eat many small fish, adding the stored mercury at every step. <b>The large fish concentrate the mercury from everything below them in the food chain</b>.", {});
  },
  function () {
    return textq("Explaining a pesticide's effect (2 marks)\nA mosquito-control spray is applied to a pond at a dose tested to be harmless to fish. Two summers later, the pond's herons are declining. Give an explanation, based on food chains, for how the spray could be responsible. (2)",
      ["Insects and other small organisms in the pond take up the spray chemical and keep it in their bodies."],
      "Marking points (2): 1 mark for the transfer up the chain: fish eat many contaminated insects and store the chemical, reaching concentrations well above the pond water. 1 mark for the herons' exposure: herons eat many fish, accumulating the highest concentration, enough to affect their health or reproduction. Model answer: The chemical is stored in the pond's insects, the fish that eat them build up a much higher concentration, and the herons, eating fish all summer, build up the highest of all. <b>A dose harmless at the bottom of the chain can become harmful at the top</b>.", {});
  }
]), ["Follow the chemical: it concentrates as it moves up the food chain.", "The top predator gets the largest dose per meal because it eats many contaminated prey."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: sci-u4-cr-energy-transfer closes Unit 4 Test
   1 (2 marks, Level 3) and sci-u4-cr-fragmentation closes Unit 4 Test
   2 (3 marks, Level 2). SME-flagged for the
   specialist pass. */

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two applications of the ten percent law and the taught account of where the rest goes; the canonical computation for SC10.10.2.
// LEVELBASIS: sci-u4-cr-energy-transfer=two steps of the ten percent law plus the taught loss account (SC10.10.2)
E("sci-u4-cr-energy-transfer", 4, ["SC10.10.2"], 2, "var", varset([
  function () {
    return textq("Energy reaching the third trophic level (2 marks)\nIn a grassland food chain, the producers capture 50 000 kJ of energy. Grasshoppers (first trophic level consumers, the second trophic level) feed on the producers, and shrews (the third trophic level) feed on the grasshoppers.\n(a) Using the ten percent law, calculate the energy that reaches the third trophic level. Show your steps. (1)\n(b) Explain where the rest of the energy goes, and why this limits the size of top-consumer populations. (1)",
      ["(a) 500 kJ reaches the third trophic level."],
      "Marking points (2): (a) 1 mark for two ten percent steps: 10 percent of 50 000 kJ = 5 000 kJ reaches the second trophic level, and 10 percent of 5 000 kJ = 500 kJ reaches the third trophic level. (b) 1 mark for explaining that most of the energy at each level is used in life processes (movement, body heat and other respiration losses) and lost as heat, with more passed to decomposers in waste and uneaten parts, so only a small share remains to support the next level; with so little energy left at the top, the habitat can feed only a small top-consumer population. Model answer: (a) 500 kJ. (b) The rest is spent on living and lost as heat, or passed to decomposers in waste and uneaten remains, so <b>only 500 kJ reaches the third trophic level, and top consumers stay few because so little energy is left to support them</b>.", {});
  },
  function () {
    return textq("Energy reaching the third trophic level (2 marks)\nIn a pond food chain, the algae (producers) capture 8 000 kJ of energy. Zooplankton (the second trophic level) feed on the algae, and small fish (the third trophic level) feed on the zooplankton.\n(a) Using the ten percent law, calculate the energy that reaches the third trophic level. Show your steps. (1)\n(b) Explain where the rest of the energy goes, and why this limits the size of top-consumer populations. (1)",
      ["(a) 80 kJ reaches the third trophic level."],
      "Marking points (2): (a) 1 mark for two ten percent steps: 10 percent of 8 000 kJ = 800 kJ reaches the second trophic level, and 10 percent of 800 kJ = 80 kJ reaches the third trophic level. (b) 1 mark for explaining that most of the energy at each level is used in life processes (movement, body heat and other respiration losses) and lost as heat, with more passed to decomposers in waste and uneaten parts, so only a small share remains to support the next level; a heron or large fish at the top is fed by what little remains, so top-consumer populations stay small. Model answer: (a) 80 kJ. (b) The rest is spent on living and lost as heat, or passed to decomposers in waste and uneaten remains, so <b>only 80 kJ reaches the third trophic level, and top consumers stay few because so little energy is left to support them</b>.", {});
  },
  function () {
    return textq("Energy reaching the third trophic level (2 marks)\nIn a forest food chain, the trees and shrubs (producers) capture 60 000 kJ of energy. Deer mice (the second trophic level) feed on seeds and leaves, and weasels (the third trophic level) feed on the deer mice.\n(a) Using the ten percent law, calculate the energy that reaches the third trophic level. Show your steps. (1)\n(b) Explain where the rest of the energy goes, and why this limits the size of top-consumer populations. (1)",
      ["(a) 600 kJ reaches the third trophic level."],
      "Marking points (2): (a) 1 mark for two ten percent steps: 10 percent of 60 000 kJ = 6 000 kJ reaches the second trophic level, and 10 percent of 6 000 kJ = 600 kJ reaches the third trophic level. (b) 1 mark for explaining that most of the energy at each level is used in life processes (movement, body heat and other respiration losses) and lost as heat, with more passed to decomposers in waste and uneaten parts, so only a small share remains to support the next level; top consumers higher in the chain live on the small remainder, so their populations stay small. Model answer: (a) 600 kJ. (b) The rest is spent on living and lost as heat, or passed to decomposers in waste and uneaten remains, so <b>only 600 kJ reaches the third trophic level, and top consumers stay few because so little energy is left to support them</b>.", {});
  }
]), ["Apply the ten percent law once for each step up the chain: producers to level two is one step, level two to level three is the second.", "Energy is spent, not destroyed: name the life processes and the heat loss before drawing the population conclusion."]);

E("sci-u4-cr-fragmentation", 4, ["SC10.10.6"], 2, "var", varset([
  function () {
    return textq("A highway through a forest (3 marks)\nA new highway and subdivision split a large forest into two smaller patches. Ground-nesting birds that once nested throughout the forest decline sharply in the smaller patch within a few years.\n(a) Explain two distinct effects of the development on the species of the forest ecosystem. (2)\n(b) Propose one mitigation that addresses one effect you named, and say how it works. (1)",
      ["(a) Any two distinct effects, for example smaller patches and greater edge exposure."],
      "Marking points (3): 1 mark for each of two distinct effects, to a maximum of 2: the habitat is cut into smaller patches, so each patch supports fewer individuals and a population can fall below a viable size; edge effects grow, because nests near the new edges are exposed to predators, wind and disturbance, so ground-nesting birds lose young; the highway blocks movement, so birds cannot reach mates, food or nesting areas in the other patch and the two groups are isolated; traffic kills animals that try to cross. (b) 1 mark for a mitigation tied to a named effect with its mechanism, for example a wide, forested wildlife overpass or corridor joining the patches, which restores movement between them so the two groups function as one population again; or fenced crossing points that keep birds and other animals off the roadway. Model answer: The development shrinks and isolates the habitat: the small patch holds too few birds to stay viable and its nests suffer heavy edge predation, while the highway cuts the population in two. A forested corridor or overpass addresses the isolation, because <b>reconnecting the patches lets the separated groups mix, mate and use the whole forest again</b>.", {});
  },
  function () {
    return textq("A canal through a marsh (3 marks)\nA straight canal is dug through a marsh to drain land for development. The marsh is divided into two sections, the water level in one section drops, and frogs and other wetland amphibians decline.\n(a) Explain two distinct effects of the development on the species of the marsh ecosystem. (2)\n(b) Propose one mitigation that addresses one effect you named, and say how it works. (1)",
      ["(a) Any two distinct effects, for example habitat division and lowered water levels."],
      "Marking points (3): 1 mark for each of two distinct effects, to a maximum of 2: the canal fragments the marsh, so amphibians are cut off from breeding pools or feeding areas in the other section; draining lowers the water level, so shallow breeding pools dry up before tadpoles can mature; the canal edges and drained ground expose amphibians to predators and drying out; isolated small groups cannot find enough mates and lose genetic variety. (b) 1 mark for a mitigation tied to a named effect with its mechanism, for example wide, gently sloped culverts or a vegetated crossing kept wet under the canal works, which lets amphibians move between the sections so the population stays connected; or water control structures that hold the marsh at its natural level so breeding pools last the season. Model answer: The canal divides the marsh and drains part of it: frogs lose access to breeding pools and some pools dry before tadpoles finish developing. Keeping a wet, vegetated crossing between the sections addresses the division, because <b>amphibians can still move between breeding and feeding areas, so the marsh works as one habitat</b>.", {});
  },
  function () {
    return textq("A ski hill through old growth forest (3 marks)\nA ski hill development clears wide runs and a road through an old growth forest. Woodland caribou that fed on lichens in the mature forest and moved seasonally through the area decline after the clearing.\n(a) Explain two distinct effects of the development on the species of the forest ecosystem. (2)\n(b) Propose one mitigation that addresses one effect you named, and say how it works. (1)",
      ["(a) Any two distinct effects, for example loss of lichen feeding areas and blocked seasonal movement."],
      "Marking points (3): 1 mark for each of two distinct effects, to a maximum of 2: clearing removes mature trees and the lichens caribou depend on in winter, so feeding habitat is lost; the runs and road fragment the forest, blocking or discouraging the seasonal movement caribou use to reach food and calving areas; cleared corridors and packed trails give predators such as wolves easier access to caribou; smaller, isolated groups find fewer mates and become more vulnerable to a single bad year or disease. (b) 1 mark for a mitigation tied to a named effect with its mechanism, for example leaving a wide corridor of uncut mature forest linking the two sides, which keeps a lichen-bearing route open so caribou can still move and feed across the whole area; or closing the access road outside the ski season to limit predator and human access. Model answer: The clearing removes lichen-rich feeding grounds and cuts the forest into pieces that block caribou movement and let predators in along the corridors. An uncut mature forest corridor addresses the fragmentation, because <b>caribou keep a connected route with winter food, so the herd can still use the full habitat</b>.", {});
  }
]), ["Name the effect on the species, not just the change to the land: smaller patches, more edge, blocked movement.", "A mitigation earns its mark only when it is tied to one named effect and its working is explained."]);

/* noExample (Jason, Dec 11, 2026): starved mixes in generator dress,
   named by the shape-tag sweep the same day. One drawn graph or one
   written case per ask, so no instance is known to be close to the
   question on screen and the similar-example button is suppressed
   rather than crossing asks. Parameterizing the graphs or authoring
   a second instance per ask is what earns the button back; remove
   the id here when that happens. */
BANK.forEach(function(e){if(({"sci-u3-dt-read":1,"sci-u3-dt-match":1,"sci-u3-vt-read":1,"sci-u3-vt-accel":1,"sci-u4-foodweb":1,"sci-u2-catalyst-curve":1,"sci-u1-windbelts-calm":1,"sci-u2-rates-curve":1,"sci-u4-growth-curves":1,"sci-u1-map-conditions":1})[e.id])e.noExample=true;});

/* ============ Constructed-response marks (generated) ============ */
/* Built by assemble-bank.py from the CRMARKS manifests at the top of
   each unit file. Exam Section B draws only from these entries. */
window.__BANK_CRMARKS={"sci-u1-airmass-id":2,"sci-u1-airmass-source":3,"sci-u1-albedo":2,"sci-u1-albedo-effect":3,"sci-u1-climate-factors":3,"sci-u1-clouds":2,"sci-u1-conduction-materials":3,"sci-u1-coriolis":3,"sci-u1-cr-airmass":3,"sci-u1-cr-climate":4,"sci-u1-cr-forecast":3,"sci-u1-cr-frontpass":3,"sci-u1-cr-mapdescribe":4,"sci-u1-current-effects":4,"sci-u1-currents-cause":2,"sci-u1-extreme":2,"sci-u1-forecast-reason":4,"sci-u1-front-passage":4,"sci-u1-front-symbols":2,"sci-u1-greenhouse":3,"sci-u1-heatsink-app":3,"sci-u1-heatsink-def":2,"sci-u1-isobars":3,"sci-u1-jetstream":2,"sci-u1-labrador-current":3,"sci-u1-low-formation":3,"sci-u1-map-conditions":3,"sci-u1-map-predict":4,"sci-u1-map-read":2,"sci-u1-mountain-winds":3,"sci-u1-precipitation":3,"sci-u1-pressure-systems":2,"sci-u1-pressure-tendency":3,"sci-u1-psychro-chart":3,"sci-u1-psychro-read":2,"sci-u1-sea-breeze":4,"sci-u1-spheres":2,"sci-u1-station-model":3,"sci-u1-stse-canada-anemometer":2,"sci-u1-stse-canada-humidex":2,"sci-u1-stse-canada-mars":3,"sci-u1-stse-canada-models":3,"sci-u1-stse-canada-uv":2,"sci-u1-stse-co2-evidence":3,"sci-u1-stse-computers":3,"sci-u1-stse-discipline-apply":3,"sci-u1-stse-disciplines":2,"sci-u1-stse-disciplines-more":2,"sci-u1-stse-evidence-test":3,"sci-u1-stse-explain-judge":4,"sci-u1-stse-explanation":2,"sci-u1-stse-greenhouse-evidence":3,"sci-u1-stse-hurricane":3,"sci-u1-stse-instruments":2,"sci-u1-stse-interdisciplinary":3,"sci-u1-stse-interdisciplinary-why":4,"sci-u1-stse-models":2,"sci-u1-stse-new-evidence":4,"sci-u1-stse-past-climate":3,"sci-u1-stse-personal-activities":3,"sci-u1-stse-radar":2,"sci-u1-stse-revision-examples":3,"sci-u1-stse-satellites":3,"sci-u1-stse-tech-judge":4,"sci-u1-stse-tech-revises":3,"sci-u1-stse-tentative":2,"sci-u1-table-airmass":3,"sci-u1-table-instruments":3,"sci-u1-transfer-explain":3,"sci-u1-transfer-homes":2,"sci-u1-transfer-id":2,"sci-u1-watercycle":3,"sci-u1-weather-lore":2,"sci-u1-windbelts-calm":3,"sci-u1-windbelts-id":2,"sci-u1-wxdata-front":4,"sci-u1-wxdata-predict":3,"sci-u1-wxdata-read":2,"sci-u2-acid-formulas":3,"sci-u2-acid-rain":4,"sci-u2-balance-cr":3,"sci-u2-balance-sd":3,"sci-u2-base-properties":2,"sci-u2-catalyst-curve":4,"sci-u2-classify-basic":3,"sci-u2-classify-replacement":3,"sci-u2-collision":3,"sci-u2-conservation-why":3,"sci-u2-cr-balance":3,"sci-u2-cr-identify-solutions":4,"sci-u2-cr-naming":4,"sci-u2-cr-neutral":4,"sci-u2-cr-nomenclature":2,"sci-u2-cr-rates":3,"sci-u2-eq-atoms":4,"sci-u2-formula-atoms":3,"sci-u2-formula-poly":3,"sci-u2-formula-simple":2,"sci-u2-identify":3,"sci-u2-indicators":3,"sci-u2-ion-count":3,"sci-u2-mass-basic":3,"sci-u2-name-advanced":3,"sci-u2-name-molecular":3,"sci-u2-name-simple":2,"sci-u2-naming-rules":2,"sci-u2-neut-apps":3,"sci-u2-neut-equation":3,"sci-u2-neut-reason":4,"sci-u2-ph-compare":3,"sci-u2-ph-scale":2,"sci-u2-products":3,"sci-u2-rate-scenarios":3,"sci-u2-rates-curve":4,"sci-u2-rates-experiment":4,"sci-u2-rates-factors":2,"sci-u2-salts":3,"sci-u2-stse-antacid":2,"sci-u2-stse-antacid-equation":4,"sci-u2-stse-everyday-neutralization":3,"sci-u2-stse-hazard-symbols":3,"sci-u2-stse-liming":3,"sci-u2-stse-name-formula":3,"sci-u2-stse-nomenclature":2,"sci-u2-stse-nomenclature-case":4,"sci-u2-stse-one-name":3,"sci-u2-stse-oven-cleaner":4,"sci-u2-stse-ph-control":3,"sci-u2-stse-predict-properties":3,"sci-u2-stse-product-categories":3,"sci-u2-stse-trivial-names":2,"sci-u2-stse-without-reaction":3,"sci-u2-symbolic-read":3,"sci-u2-types-def":2,"sci-u2-whmis-images":2,"sci-u2-whmis-safety":2,"sci-u2-whmis-symbols":2,"sci-u3-accel-calc":3,"sci-u3-accel-plain":2,"sci-u3-accel-solve":3,"sci-u3-accuracy":2,"sci-u3-avg-velocity-table":3,"sci-u3-avgspeed":3,"sci-u3-avgvelocity":4,"sci-u3-convert":3,"sci-u3-cr-delivery-trip":3,"sci-u3-cr-dtgraph":3,"sci-u3-cr-trip":4,"sci-u3-cr-two-leg-journey":4,"sci-u3-cr-vt-deceleration":4,"sci-u3-cr-vtgraph":3,"sci-u3-disp-scenarios":3,"sci-u3-dist-disp":3,"sci-u3-dt-instant":4,"sci-u3-dt-match":3,"sci-u3-dt-read":3,"sci-u3-dt-shapes":2,"sci-u3-dt-slope":4,"sci-u3-dt-story":3,"sci-u3-motion-vocab":2,"sci-u3-round-trip":4,"sci-u3-scalar-vector":2,"sci-u3-scale":3,"sci-u3-sigfigs-calc":3,"sci-u3-sigfigs-count":2,"sci-u3-sigfigs-round":3,"sci-u3-speed-simple":2,"sci-u3-speed-solve":3,"sci-u3-units":2,"sci-u3-vt-accel":4,"sci-u3-vt-area":4,"sci-u3-vt-read":3,"sci-u3-vt-segments-calc":3,"sci-u4-adaptations":3,"sci-u4-bioaccum-calc":3,"sci-u4-bioaccum-concepts":3,"sci-u4-bioaccum-table":4,"sci-u4-biodiversity":3,"sci-u4-biodiversity-judge":3,"sci-u4-biomes":2,"sci-u4-carbon-cycle":3,"sci-u4-cr-bioaccum":3,"sci-u4-cr-biodiv":2,"sci-u4-cr-cycle":4,"sci-u4-cr-energy-transfer":2,"sci-u4-cr-fragmentation":3,"sci-u4-cr-pesticide-chain":2,"sci-u4-cr-scene":3,"sci-u4-cr-soil":2,"sci-u4-cycle-reason":4,"sci-u4-external":4,"sci-u4-external-effects":3,"sci-u4-foodchain":2,"sci-u4-foodweb":3,"sci-u4-growth-curves":3,"sci-u4-invasive":2,"sci-u4-limiting":3,"sci-u4-niche-habitat":3,"sci-u4-nitrogen":3,"sci-u4-organization":2,"sci-u4-pop-change":3,"sci-u4-soil":2,"sci-u4-soil-ph":3,"sci-u4-soil-texture-judge":3,"sci-u4-species-risk":3,"sci-u4-sustainability":3,"sci-u4-symbiosis":2};
/* ============ Bimodal entries (generated) ============ */
/* Built by assemble-bank.py from the BIMODAL manifests in the unit
   files (Spec-Bimodal-Questions-2026-11-19.md): entries whose
   multiple-choice questions may be stripped to constructed
   response, class a (online-checkable) or b (print/self-check). */
window.__BANK_BIMODAL={"sci-u1-airmass-id":"a","sci-u1-airmass-source":"b","sci-u1-albedo":"a","sci-u1-albedo-effect":"b","sci-u1-climate-factors":"b","sci-u1-clouds":"b","sci-u1-conduction-materials":"b","sci-u1-coriolis":"b","sci-u1-current-effects":"b","sci-u1-currents-cause":"b","sci-u1-extreme":"b","sci-u1-forecast-reason":"b","sci-u1-front-passage":"b","sci-u1-front-symbols":"a","sci-u1-greenhouse":"b","sci-u1-heatsink-app":"b","sci-u1-heatsink-def":"b","sci-u1-isobars":"b","sci-u1-jetstream":"b","sci-u1-labrador-current":"b","sci-u1-low-formation":"b","sci-u1-map-conditions":"a","sci-u1-map-predict":"b","sci-u1-map-read":"a","sci-u1-mountain-winds":"b","sci-u1-precipitation":"b","sci-u1-pressure-systems":"b","sci-u1-pressure-tendency":"b","sci-u1-psychro-read":"a","sci-u1-sea-breeze":"b","sci-u1-spheres":"b","sci-u1-station-model":"b","sci-u1-stse-canada-anemometer":"b","sci-u1-stse-canada-humidex":"b","sci-u1-stse-canada-mars":"b","sci-u1-stse-canada-models":"b","sci-u1-stse-canada-uv":"b","sci-u1-stse-co2-evidence":"b","sci-u1-stse-computers":"b","sci-u1-stse-discipline-apply":"a","sci-u1-stse-disciplines":"a","sci-u1-stse-disciplines-more":"a","sci-u1-stse-evidence-test":"b","sci-u1-stse-explain-judge":"b","sci-u1-stse-explanation":"b","sci-u1-stse-greenhouse-evidence":"b","sci-u1-stse-hurricane":"b","sci-u1-stse-instruments":"b","sci-u1-stse-interdisciplinary":"b","sci-u1-stse-interdisciplinary-why":"b","sci-u1-stse-models":"b","sci-u1-stse-new-evidence":"b","sci-u1-stse-past-climate":"b","sci-u1-stse-personal-activities":"a","sci-u1-stse-radar":"b","sci-u1-stse-revision-examples":"b","sci-u1-stse-satellites":"b","sci-u1-stse-tech-judge":"b","sci-u1-stse-tech-revises":"b","sci-u1-stse-tentative":"b","sci-u1-transfer-explain":"b","sci-u1-transfer-homes":"b","sci-u1-transfer-id":"a","sci-u1-watercycle":"b","sci-u1-weather-lore":"b","sci-u1-windbelts-calm":"a","sci-u1-windbelts-id":"a","sci-u1-wxdata-front":"a","sci-u1-wxdata-predict":"b","sci-u1-wxdata-read":"a","sci-u2-acid-formulas":"a","sci-u2-acid-rain":"b","sci-u2-balance-cr":"a","sci-u2-balance-sd":"a","sci-u2-base-properties":"a","sci-u2-catalyst-curve":"b","sci-u2-classify-basic":"a","sci-u2-classify-replacement":"a","sci-u2-collision":"b","sci-u2-conservation-why":"b","sci-u2-eq-atoms":"a","sci-u2-formula-atoms":"a","sci-u2-formula-poly":"a","sci-u2-formula-simple":"a","sci-u2-identify":"b","sci-u2-indicators":"b","sci-u2-ion-count":"a","sci-u2-mass-basic":"b","sci-u2-name-advanced":"a","sci-u2-name-molecular":"a","sci-u2-name-simple":"a","sci-u2-naming-rules":"b","sci-u2-neut-apps":"b","sci-u2-neut-equation":"a","sci-u2-neut-reason":"b","sci-u2-ph-compare":"b","sci-u2-ph-scale":"b","sci-u2-products":"a","sci-u2-rate-scenarios":"b","sci-u2-rates-curve":"b","sci-u2-rates-experiment":"b","sci-u2-rates-factors":"b","sci-u2-salts":"b","sci-u2-stse-antacid":"b","sci-u2-stse-antacid-equation":"b","sci-u2-stse-everyday-neutralization":"b","sci-u2-stse-hazard-symbols":"b","sci-u2-stse-liming":"b","sci-u2-stse-name-formula":"b","sci-u2-stse-nomenclature":"b","sci-u2-stse-nomenclature-case":"b","sci-u2-stse-one-name":"b","sci-u2-stse-oven-cleaner":"b","sci-u2-stse-ph-control":"b","sci-u2-stse-predict-properties":"b","sci-u2-stse-product-categories":"b","sci-u2-stse-trivial-names":"b","sci-u2-stse-without-reaction":"b","sci-u2-symbolic-read":"b","sci-u2-types-def":"b","sci-u2-whmis-images":"b","sci-u2-whmis-safety":"b","sci-u2-whmis-symbols":"b","sci-u3-accel-calc":"a","sci-u3-accel-plain":"a","sci-u3-accel-solve":"a","sci-u3-accuracy":"b","sci-u3-avg-velocity-table":"a","sci-u3-avgspeed":"a","sci-u3-avgvelocity":"a","sci-u3-convert":"a","sci-u3-disp-scenarios":"b","sci-u3-dist-disp":"a","sci-u3-dt-instant":"a","sci-u3-dt-match":"b","sci-u3-dt-read":"b","sci-u3-dt-shapes":"a","sci-u3-dt-slope":"a","sci-u3-dt-story":"a","sci-u3-motion-vocab":"b","sci-u3-round-trip":"a","sci-u3-scalar-vector":"b","sci-u3-scale":"a","sci-u3-sigfigs-calc":"a","sci-u3-sigfigs-count":"a","sci-u3-sigfigs-round":"a","sci-u3-speed-simple":"a","sci-u3-speed-solve":"a","sci-u3-units":"b","sci-u3-vt-accel":"a","sci-u3-vt-area":"a","sci-u3-vt-read":"b","sci-u3-vt-segments-calc":"a","sci-u4-adaptations":"b","sci-u4-bioaccum-calc":"a","sci-u4-bioaccum-concepts":"b","sci-u4-bioaccum-table":"b","sci-u4-biodiversity":"b","sci-u4-biodiversity-judge":"b","sci-u4-biomes":"b","sci-u4-carbon-cycle":"a","sci-u4-cycle-reason":"b","sci-u4-external":"b","sci-u4-external-effects":"b","sci-u4-foodchain":"b","sci-u4-foodweb":"b","sci-u4-growth-curves":"b","sci-u4-invasive":"b","sci-u4-limiting":"b","sci-u4-niche-habitat":"b","sci-u4-nitrogen":"b","sci-u4-organization":"b","sci-u4-pop-change":"a","sci-u4-soil":"b","sci-u4-soil-ph":"b","sci-u4-soil-texture-judge":"b","sci-u4-species-risk":"b","sci-u4-sustainability":"b","sci-u4-symbiosis":"b"};
/* ============ Level basis labels (generated) ============ */
/* Built by assemble-bank.py from the LEVELBASIS comments at each
   audited entry (November 25, 2026): the criterion that decided
   the entry's level under the adopted criteria card, shown in
   teacher mode beside the level on the question card. Entries
   no audit has covered have no label. */
window.__BANK_LEVELBASIS={"sci-u1-airmass-regions":"two-step source read in selected response: the surface (land or ocean) sets the first letter of the code, the latitude band sets the second (SC10.6.4)","sci-u1-cr-airmass":"classify air masses from station-plot evidence against the taught criteria (SC10.6.4)","sci-u1-cr-forecast":"chart routine and taught trend forecast from station data (SC10.6.5)","sci-u1-cr-frontpass":"identify a front from its canonical passage record and restate the taught model (SC10.6.4, SC10.6.5)","sci-u1-current-effects":"apply the taught current-to-air mechanism to a stated case (SC10.6.3)","sci-u1-forecast-reason":"recognize the taught approach-signals principle of forecasting (SC10.6.5, SC10.6.4)","sci-u1-front-passage":"recognize the textbook frontal-passage signature in an instrument sequence (SC10.6.4)","sci-u1-heatsink-data":"compute two temperature ranges and apply the taught heat-sink signature (SC10.6.1)","sci-u1-jetchart-01-l2":"two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)","sci-u1-jetchart-03-l2":"identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)","sci-u1-jetchart-04-l2":"two-part chart read in selected response: temperature band from the scale plus absence of precipitation symbols near a high (SC10.6.5)","sci-u1-jetchart-05-l2":"identify the marked centre and apply the weather a low pressure centre brings (SC10.6.5)","sci-u1-jetchart-06-l2":"identify the marked centre and apply the weather a high pressure centre brings (SC10.6.5)","sci-u1-jetchart-07-l2":"two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)","sci-u1-jetchart-10-l2":"two-part chart read in selected response: combine the temperature scale with the legend symbols, or identify the centre and apply its usual weather (SC10.6.5)","sci-u1-map-predict":"read the taught frontal-passage pattern for a stated map position (SC10.6.4, SC10.6.5)","sci-u1-psychro-chart":"two-step chart routine: compute the depression, then read the chart (SC10.6.5)","sci-u1-psychro-read":"two-step chart routine in selected response: compute the depression, then read the chart (SC10.6.5)","sci-u1-sea-breeze":"run the taught sea and land breeze mechanism once (SC10.6.3, SC10.6.2)","sci-u1-stse-explain-judge":"recognize the taught testability criterion for explanations (SC10.5.1)","sci-u1-stse-interdisciplinary-why":"recognize the taught rationale for interdisciplinary work (SC10.5.6)","sci-u1-stse-new-evidence":"recognize revision on new evidence as the taught norm (SC10.5.5)","sci-u1-stse-tech-judge":"recognize that new instruments revise earlier estimates (SC10.5.3)","sci-u1-table-airmass":"completion of taught air mass properties in the assessed table format (SC10.6.4)","sci-u1-table-instruments":"completion of taught instrument pairings in the assessed table format (SC10.6.5)","sci-u1-wxdata-front":"read a data table for the taught frontal-passage signature (SC10.6.5)","sci-u2-acid-rain":"recognize the taught buffering account for acid rain (SC10.8.5)","sci-u2-catalyst-curve":"read the catalyst energy diagram's taught features (SC10.8.6)","sci-u2-cr-balance":"balance, classify and verify conservation (SC10.8.2, SC10.8.3)","sci-u2-cr-neutral":"word equation plus the taught neutralization mechanism in context (SC10.8.5)","sci-u2-cr-rates":"apply the taught rate factors and collision story in context (SC10.8.6)","sci-u2-eq-atoms":"count one element's atoms on one side of a balanced equation (SC10.8.2)","sci-u2-neut-reason":"run the taught neutralization mechanism on a stated case (SC10.8.5)","sci-u2-rates-curve":"read rate curves by slope and plateau (SC10.8.6)","sci-u2-rates-experiment":"taught denaturation account and fair-test comparison (SC10.8.6)","sci-u2-stse-antacid-equation":"read one fact off a given equation: product gas, or charge balance (SC10.7.3)","sci-u2-stse-integral-judge":"recognize the science-based argument among non-science distractors (SC10.7.1)","sci-u2-stse-nomenclature-case":"recognize the taught point of systematic nomenclature (SC10.7.2)","sci-u2-stse-oven-cleaner":"the taught weak-acid neutralization of a basic residue (SC10.7.3)","sci-u3-avgvelocity":"two-leg average velocity from total displacement and time (SC10.8.8)","sci-u3-cr-dtgraph":"position-time graph routine: sections, slopes, average velocity (SC10.8.9)","sci-u3-cr-two-leg-journey":"chained distance, displacement and average quantities for two legs (SC10.8.8, SC10.8.10)","sci-u3-cr-vtgraph":"velocity-time graph routine: area, slope, why area (SC10.8.11, SC10.8.12)","sci-u3-dt-instant":"read instantaneous velocity as the tangent's slope (SC10.8.10)","sci-u3-dt-slope":"one slope computation from two coordinates printed in the stem (SC10.8.9)","sci-u3-round-trip":"round-trip average speed from the two leg times (SC10.8.8)","sci-u3-vt-accel":"acceleration as one section's slope on a velocity-time graph (SC10.8.11, SC10.8.12)","sci-u3-vt-area":"displacement as the area under a velocity-time graph, in three shapes (SC10.8.11)","sci-u4-bioaccum-table":"biomagnification account and the times-ten pattern in a printed chain (SC10.10.5)","sci-u4-cr-bioaccum":"magnification factor plus the taught persistence mechanism (SC10.10.5)","sci-u4-cr-energy-transfer":"two steps of the ten percent law plus the taught loss account (SC10.10.2)","sci-u4-cr-scene":"classify scene elements and interactions by the taught categories (SC10.10.1, SC10.10.2)","sci-u4-cycle-reason":"recognize the taught carbon store and flux accounts (SC10.10.3)","sci-u4-external":"recognize the taught population-balance accounts (SC10.10.6)"};
/* ============ Contextual story entries (generated) ============ */
/* Built by assemble-bank.py from the CONTEXT manifests in the unit
   files (December 16, 2026, Jason's set-composition ruling):
   entries whose generator deals a story or word-problem stem.
   The composer deals each of these at most once per set; when
   they run out the set deals short rather than repeating one. */
window.__BANK_CONTEXT={"sci-u1-airmass-source":1,"sci-u1-albedo-effect":1,"sci-u1-cr-airmass":1,"sci-u1-cr-climate":1,"sci-u1-cr-forecast":1,"sci-u1-cr-frontpass":1,"sci-u1-cr-mapdescribe":1,"sci-u1-current-effects":1,"sci-u1-forecast-reason":1,"sci-u1-front-passage":1,"sci-u1-goes-01":1,"sci-u1-goes-02":1,"sci-u1-goes-03":1,"sci-u1-goes-04":1,"sci-u1-goes-05":1,"sci-u1-heatsink-app":1,"sci-u1-heatsink-data":1,"sci-u1-isobars":1,"sci-u1-jetchart-01":1,"sci-u1-jetchart-01-l2":1,"sci-u1-jetchart-02":1,"sci-u1-jetchart-03":1,"sci-u1-jetchart-03-l2":1,"sci-u1-jetchart-04":1,"sci-u1-jetchart-04-l2":1,"sci-u1-jetchart-05":1,"sci-u1-jetchart-05-l2":1,"sci-u1-jetchart-06":1,"sci-u1-jetchart-06-l2":1,"sci-u1-jetchart-07":1,"sci-u1-jetchart-07-l2":1,"sci-u1-jetchart-08":1,"sci-u1-jetchart-09":1,"sci-u1-jetchart-10":1,"sci-u1-jetchart-10-l2":1,"sci-u1-map-conditions":1,"sci-u1-map-fronts":1,"sci-u1-map-predict":1,"sci-u1-map-read":1,"sci-u1-sea-breeze":1,"sci-u1-specific-heat":1,"sci-u1-transfer-homes":1,"sci-u1-transfer-id":1,"sci-u2-cr-identify-solutions":1,"sci-u2-cr-neutral":1,"sci-u2-cr-rates":1,"sci-u2-neut-apps":1,"sci-u2-neut-reason":1,"sci-u2-rate-scenarios":1,"sci-u3-avgvelocity":1,"sci-u3-cr-trip":1,"sci-u3-cr-two-leg-journey":1,"sci-u3-dist-disp":1,"sci-u3-dt-story":1,"sci-u4-adaptations":1,"sci-u4-bioaccum-table":1,"sci-u4-cr-bioaccum":1,"sci-u4-cr-biodiv":1,"sci-u4-cr-cycle":1,"sci-u4-cr-fragmentation":1,"sci-u4-cr-pesticide-chain":1,"sci-u4-cr-scene":1,"sci-u4-cr-soil":1,"sci-u4-external":1,"sci-u4-limiting":1,"sci-u4-symbiosis":1};
