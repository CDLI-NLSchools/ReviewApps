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
