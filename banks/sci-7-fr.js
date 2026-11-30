/* Sciences 7 bank module for the unified review app shell.
   Assembled by assemble-bank.py from banks/sci-7-fr/; edit the
   per-unit sources there, not this file. Entries register through
   the shell's E(id, unit, indicators, level, kind, gen). */

/* ----- bank-helpers.js ----- */
/* Sciences 7 (français) : générateurs de figures partagés, adaptés des générateurs anglais de sci-7 avec le préfixe s7f, Nov 16, 2026.
   Tout le texte dans les figures est en français; les noms d’organismes sont passés en données et traduits aux points d’appel.
   All figures are inline SVG (or one HTML panel for the key family),
   generated from each item's own values where the family is data
   driven, and drawn once as constants where the family is an
   illustration (pond scene, organization panels, nutrient cycle).
   No figure labels its own answer: callouts are numbers or letters
   only, and the keyed feature is always one of several plausible
   features. */

function s7fEsc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

/* F2: temperature tolerance curve. sp = {lo, optLo, optHi, hi, peak}
   Temperatures in degrees C on the x axis from lo-6 to hi+6. The
   curve is drawn smooth through failure, tolerance and optimum
   zones; the zones are NOT named on the figure. */
function s7fTolCurveSVG(sp) {
  var x0 = sp.lo - 6, x1 = sp.hi + 6, W = 560, H = 250, base = 205, top = 35;
  function X(t) { return 45 + (t - x0) / (x1 - x0) * (W - 70); }
  function Y(v) { return base - v * (base - top); }
  var pts = [];
  var t, v;
  for (t = sp.lo; t <= sp.hi; t += 1) {
    if (t < sp.optLo) v = 0.12 + 0.5 * (t - sp.lo) / (sp.optLo - sp.lo);
    else if (t <= sp.optHi) v = 0.92 + 0.06 * Math.sin((t - sp.optLo) / (sp.optHi - sp.optLo) * Math.PI);
    else v = 0.12 + 0.5 * (sp.hi - t) / (sp.hi - sp.optHi);
    pts.push(X(t).toFixed(1) + "," + Y(Math.min(v, 1)).toFixed(1));
  }
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:560px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<line x1=\"45\" y1=\"" + base + "\" x2=\"" + (W - 25) + "\" y2=\"" + base + "\" stroke=\"#666\"/>";
  s += "<line x1=\"45\" y1=\"" + base + "\" x2=\"45\" y2=\"20\" stroke=\"#666\"/>";
  s += "<polyline fill=\"none\" stroke=\"#1a7f4b\" stroke-width=\"2.5\" points=\"" + pts.join(" ") + "\"/>";
  [sp.lo, sp.optLo, sp.optHi, sp.hi].forEach(function (tv) {
    s += "<line x1=\"" + X(tv) + "\" y1=\"" + base + "\" x2=\"" + X(tv) + "\" y2=\"" + (base + 5) + "\" stroke=\"#666\"/>";
    s += "<text x=\"" + X(tv) + "\" y=\"" + (base + 20) + "\" text-anchor=\"middle\">" + tv + "</text>";
  });
  s += "<text x=\"" + (W / 2) + "\" y=\"" + (H - 2) + "\" text-anchor=\"middle\">Température (°C)</text>";
  s += "<text x=\"14\" y=\"" + (H / 2) + "\" text-anchor=\"middle\" transform=\"rotate(-90 14 " + (H / 2) + ")\">Santé de la population</text>";
  s += "</svg>";
  return s;
}

/* F3: food chain boxes. arrows=true draws energy arrows between the
   boxes; arrows=false leaves the organisms unconnected. */
function s7fChainSVG(orgs, arrows) {
  var W = 620, H = 92, bw = 128, gap = (W - 4 * bw) / 3;
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:620px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"13\">";
  orgs.forEach(function (o, i) {
    var x = i * (bw + gap);
    s += "<rect x=\"" + x + "\" y=\"26\" width=\"" + bw + "\" height=\"40\" rx=\"6\" fill=\"#eef6ee\" stroke=\"#1a7f4b\"/>";
    var words = o.split(" "), lines = [], cur = "";
    words.forEach(function (w) { if ((cur + " " + w).trim().length > 15) { lines.push(cur.trim()); cur = w; } else cur += " " + w; });
    lines.push(cur.trim());
    lines.forEach(function (ln, li) {
      s += "<text x=\"" + (x + bw / 2) + "\" y=\"" + (40 + li * 15) + "\" text-anchor=\"middle\">" + s7fEsc(ln) + "</text>";
    });
    if (arrows && i < orgs.length - 1) {
      var ax = x + bw + 3;
      s += "<line x1=\"" + ax + "\" y1=\"46\" x2=\"" + (ax + gap - 6) + "\" y2=\"46\" stroke=\"#333\" stroke-width=\"2\"/>";
      s += "<polygon points=\"" + (ax + gap - 6) + ",46 " + (ax + gap - 14) + ",41 " + (ax + gap - 14) + ",51\" fill=\"#333\"/>";
    }
  });
  s += "</svg>";
  return s;
}

/* F4: food web. nodes: [{n, x, y}] on a 640x400 canvas; links:
   [preyIndex, eaterIndex], arrows point in the direction of energy
   flow (toward the eater). Each node carries a letter badge. */
function s7fWebSVG(nodes, links) {
  var W = 640, H = 400;
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:640px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<defs><marker id=\"s7fah\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><polygon points=\"0,0 8,3 0,6\" fill=\"#555\"/></marker></defs>";
  links.forEach(function (lk) {
    var a = nodes[lk[0]], b = nodes[lk[1]];
    var dx = b.x - a.x, dy = b.y - a.y, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len, uy = dy / len;
    s += "<line x1=\"" + (a.x + ux * 34) + "\" y1=\"" + (a.y + uy * 16) + "\" x2=\"" + (b.x - ux * 38) + "\" y2=\"" + (b.y - uy * 18) + "\" stroke=\"#888\" stroke-width=\"1.5\" marker-end=\"url(#s7fah)\"/>";
  });
  nodes.forEach(function (nd, i) {
    var label = String.fromCharCode(65 + i);
    var w = Math.max(64, nd.n.length * 7.4 + 14);
    s += "<rect x=\"" + (nd.x - w / 2) + "\" y=\"" + (nd.y - 15) + "\" width=\"" + w + "\" height=\"30\" rx=\"7\" fill=\"#fdfdf5\" stroke=\"#7a6a2f\"/>";
    s += "<text x=\"" + nd.x + "\" y=\"" + (nd.y + 4) + "\" text-anchor=\"middle\">" + s7fEsc(nd.n) + "</text>";
    s += "<circle cx=\"" + (nd.x - w / 2 + 2) + "\" cy=\"" + (nd.y - 15) + "\" r=\"9\" fill=\"#1a7f4b\"/>";
    s += "<text x=\"" + (nd.x - w / 2 + 2) + "\" y=\"" + (nd.y - 11) + "\" text-anchor=\"middle\" fill=\"#fff\" font-size=\"11\" font-weight=\"bold\">" + label + "</text>";
  });
  s += "</svg>";
  return s;
}

/* F1: pond ecosystem scene (drawn once). Numbered callouts:
   1 sunlight warming the pond surface, 2 rain shower over the pond,
   3 bird nesting in the shoreline tree, 4 fish rising to an insect,
   5 cattail roots taking up water, 6 wind bending the reeds. */
var S7F_POND_SVG = "<svg viewBox=\"0 0 640 400\" width=\"100%\" style=\"max-width:640px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">"
  + "<rect x=\"0\" y=\"0\" width=\"640\" height=\"240\" fill=\"#eaf4fb\"/>"
  + "<circle cx=\"90\" cy=\"55\" r=\"26\" fill=\"#f7c948\" stroke=\"#d9a41c\"/>"
  + "<g stroke=\"#f7c948\" stroke-width=\"3\"><line x1=\"90\" y1=\"12\" x2=\"90\" y2=\"24\"/><line x1=\"48\" y1=\"55\" x2=\"60\" y2=\"55\"/><line x1=\"120\" y1=\"55\" x2=\"132\" y2=\"55\"/><line x1=\"60\" y1=\"26\" x2=\"68\" y2=\"34\"/><line x1=\"112\" y1=\"34\" x2=\"120\" y2=\"26\"/></g>"
  + "<g stroke=\"#7fb2d9\" stroke-width=\"2\"><line x1=\"470\" y1=\"70\" x2=\"462\" y2=\"92\"/><line x1=\"500\" y1=\"66\" x2=\"492\" y2=\"88\"/><line x1=\"530\" y1=\"70\" x2=\"522\" y2=\"92\"/><line x1=\"560\" y1=\"66\" x2=\"552\" y2=\"88\"/></g>"
  + "<path d=\"M440 60 q30 -18 60 0 q30 -18 60 0 q-10 14 -30 12 q-30 10 -60 0 q-20 2 -30 -12\" fill=\"#cfdde8\"/>"
  + "<ellipse cx=\"330\" cy=\"300\" rx=\"270\" ry=\"80\" fill=\"#bfe0ea\" stroke=\"#6fa8bd\"/>"
  + "<path d=\"M0 240 L640 240 L640 400 L0 400 Z\" fill=\"#d9e8c9\" opacity=\"0.55\"/>"
  + "<rect x=\"52\" y=\"150\" width=\"14\" height=\"95\" fill=\"#8a6b45\"/>"
  + "<circle cx=\"59\" cy=\"128\" r=\"46\" fill=\"#7cb56b\"/>"
  + "<circle cx=\"30\" cy=\"148\" r=\"30\" fill=\"#8fc47e\"/><circle cx=\"90\" cy=\"146\" r=\"32\" fill=\"#8fc47e\"/>"
  + "<ellipse cx=\"82\" cy=\"112\" rx=\"13\" ry=\"8\" fill=\"#a9805a\"/>"
  + "<circle cx=\"96\" cy=\"102\" r=\"6\" fill=\"#4a90d9\"/><polygon points=\"102,102 112,104 102,107\" fill=\"#e08b2d\"/>"
  + "<path d=\"M300 292 q26 -16 52 0 q-26 12 -52 0\" fill=\"#e08b2d\"/><circle cx=\"342\" cy=\"288\" r=\"3\" fill=\"#333\"/>"
  + "<g stroke=\"#333\" stroke-width=\"1.6\"><line x1=\"238\" y1=\"262\" x2=\"252\" y2=\"252\"/><line x1=\"252\" y1=\"252\" x2=\"266\" y2=\"262\"/></g><circle cx=\"252\" cy=\"250\" r=\"3\" fill=\"#333\"/>"
  + "<g stroke=\"#3e7d3a\" stroke-width=\"3\"><path d=\"M520 330 q-4 -50 4 -84\" fill=\"none\"/><path d=\"M545 330 q2 -46 12 -78\" fill=\"none\"/><path d=\"M495 330 q-8 -44 -2 -76\" fill=\"none\"/></g>"
  + "<g stroke=\"#6b4a2a\" stroke-width=\"4\"><path d=\"M520 246 q2 -14 6 -20\" fill=\"none\"/><path d=\"M549 252 q4 -12 8 -18\" fill=\"none\"/></g>"
  + "<path d=\"M520 330 q0 22 -6 34 M545 330 q2 20 -2 32 M495 330 q-2 20 -8 30\" stroke=\"#7a5c36\" stroke-width=\"2\" fill=\"none\"/>"
  + "<g stroke=\"#9db8c6\" stroke-width=\"2\" fill=\"none\"><path d=\"M150 190 q40 -10 80 0\"/><path d=\"M170 205 q40 -10 80 0\"/></g>"
  + "<g font-weight=\"bold\" font-size=\"13\">"
  + "<circle cx=\"150\" cy=\"120\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"150\" y=\"125\" text-anchor=\"middle\">1</text>"
  + "<circle cx=\"585\" cy=\"110\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"585\" y=\"115\" text-anchor=\"middle\">2</text>"
  + "<circle cx=\"130\" cy=\"86\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"130\" y=\"91\" text-anchor=\"middle\">3</text>"
  + "<circle cx=\"205\" cy=\"300\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"205\" y=\"305\" text-anchor=\"middle\">4</text>"
  + "<circle cx=\"470\" cy=\"352\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"470\" y=\"357\" text-anchor=\"middle\">5</text>"
  + "<circle cx=\"590\" cy=\"270\" r=\"11\" fill=\"#fff\" stroke=\"#333\"/><text x=\"590\" y=\"275\" text-anchor=\"middle\">6</text>"
  + "</g></svg>";

/* F5: general nutrient cycle (drawn once, redrawn from the guide's
   treatment). Arrows lettered: A soil to plants, B plants to animals,
   C organisms to decomposers, D decomposers to soil. Label placement:
   B sits on the horizontal shaft midway between the Plants box and
   the crossing; D sits beside the vertical shaft, midway between the
   crossing and the soil box, so the two labels never cluster at the
   crossing (fixed Nov 19, 2026). */
var S7F_NUTRIENT_SVG = "<svg viewBox=\"0 0 560 330\" width=\"100%\" style=\"max-width:560px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"13\">"
  + "<defs><marker id=\"s7fna\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><polygon points=\"0,0 8,3 0,6\" fill=\"#555\"/></marker></defs>"
  + "<rect x=\"200\" y=\"262\" width=\"160\" height=\"42\" rx=\"7\" fill=\"#efe3cb\" stroke=\"#8a6b45\"/><text x=\"280\" y=\"288\" text-anchor=\"middle\">Nutriments dans le sol</text>"
  + "<rect x=\"40\" y=\"130\" width=\"140\" height=\"42\" rx=\"7\" fill=\"#e2f0da\" stroke=\"#1a7f4b\"/><text x=\"110\" y=\"156\" text-anchor=\"middle\">Plantes</text>"
  + "<rect x=\"380\" y=\"130\" width=\"140\" height=\"42\" rx=\"7\" fill=\"#fdeeda\" stroke=\"#b06f28\"/><text x=\"450\" y=\"156\" text-anchor=\"middle\">Animaux</text>"
  + "<rect x=\"185\" y=\"18\" width=\"190\" height=\"42\" rx=\"7\" fill=\"#ece4f2\" stroke=\"#6a4a8a\"/><text x=\"280\" y=\"44\" text-anchor=\"middle\">Décomposeurs</text>"
  + "<path d=\"M215 262 Q110 235 108 178\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" marker-end=\"url(#s7fna)\"/>"
  + "<path d=\"M186 151 L374 151\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" marker-end=\"url(#s7fna)\"/>"
  + "<path d=\"M450 124 Q400 70 340 62 M110 124 Q160 70 220 62\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" marker-end=\"url(#s7fna)\"/>"
  + "<path d=\"M300 66 L292 256\" fill=\"none\" stroke=\"#555\" stroke-width=\"2\" marker-end=\"url(#s7fna)\"/>"
  + "<g font-weight=\"bold\"><circle cx=\"128\" cy=\"222\" r=\"10\" fill=\"#fff\" stroke=\"#333\"/><text x=\"128\" y=\"227\" text-anchor=\"middle\">A</text>"
  + "<circle cx=\"240\" cy=\"151\" r=\"10\" fill=\"#fff\" stroke=\"#333\"/><text x=\"240\" y=\"156\" text-anchor=\"middle\">B</text>"
  + "<circle cx=\"404\" cy=\"88\" r=\"10\" fill=\"#fff\" stroke=\"#333\"/><text x=\"404\" y=\"93\" text-anchor=\"middle\">C</text>"
  + "<circle cx=\"316\" cy=\"206\" r=\"10\" fill=\"#fff\" stroke=\"#333\"/><text x=\"316\" y=\"211\" text-anchor=\"middle\">D</text></g>"
  + "</svg>";

/* F6: organization panels (drawn once): one bog setting shown four
   ways. A one lynx, B a group of lynx, C lynx with hares and spruce,
   D the whole scene with pond, sun and soil. */
function s7fLynx(x, y, s) {
  return "<g transform=\"translate(" + x + "," + y + ") scale(" + s + ")\" fill=\"#8a6b45\">"
    + "<ellipse cx=\"0\" cy=\"0\" rx=\"17\" ry=\"9\"/><circle cx=\"19\" cy=\"-8\" r=\"7\"/>"
    + "<polygon points=\"15,-14 17,-21 20,-14\"/><polygon points=\"21,-14 24,-20 25,-13\"/>"
    + "<rect x=\"-13\" y=\"6\" width=\"4\" height=\"11\"/><rect x=\"9\" y=\"6\" width=\"4\" height=\"11\"/>"
    + "<path d=\"M-17 0 q-12 -3 -14 -12\" stroke=\"#8a6b45\" stroke-width=\"3\" fill=\"none\"/></g>";
}
var S7F_ORG_SVG = "<svg viewBox=\"0 0 640 210\" width=\"100%\" style=\"max-width:640px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">"
  + "<g><rect x=\"5\" y=\"10\" width=\"150\" height=\"170\" fill=\"#f4f8ef\" stroke=\"#999\"/>" + s7fLynx(78, 100, 1.1) + "<text x=\"16\" y=\"32\" font-weight=\"bold\">A</text></g>"
  + "<g><rect x=\"165\" y=\"10\" width=\"150\" height=\"170\" fill=\"#f4f8ef\" stroke=\"#999\"/>" + s7fLynx(215, 82, 0.95) + s7fLynx(262, 118, 0.95) + s7fLynx(212, 140, 0.8) + "<text x=\"176\" y=\"32\" font-weight=\"bold\">B</text></g>"
  + "<g><rect x=\"325\" y=\"10\" width=\"150\" height=\"170\" fill=\"#f4f8ef\" stroke=\"#999\"/>" + s7fLynx(372, 120, 0.9)
  + "<ellipse cx=\"440\" cy=\"128\" rx=\"10\" ry=\"6\" fill=\"#cbb79a\"/><circle cx=\"450\" cy=\"122\" r=\"4.5\" fill=\"#cbb79a\"/>"
  + "<polygon points=\"405,60 417,28 429,60\" fill=\"#4d7c4d\"/><rect x=\"414\" y=\"60\" width=\"5\" height=\"12\" fill=\"#8a6b45\"/>"
  + "<text x=\"336\" y=\"32\" font-weight=\"bold\">C</text></g>"
  + "<g><rect x=\"485\" y=\"10\" width=\"150\" height=\"170\" fill=\"#eef6fb\" stroke=\"#999\"/>"
  + "<circle cx=\"600\" cy=\"42\" r=\"14\" fill=\"#f7c948\"/>" + s7fLynx(545, 108, 0.85)
  + "<ellipse cx=\"560\" cy=\"152\" rx=\"52\" ry=\"15\" fill=\"#bfe0ea\"/>"
  + "<polygon points=\"492,74 501,48 510,74\" fill=\"#4d7c4d\"/>"
  + "<path d=\"M485 166 L635 166 L635 180 L485 180 Z\" fill=\"#c9a877\"/>"
  + "<text x=\"496\" y=\"32\" font-weight=\"bold\">D</text></g>"
  + "</svg>";

/* F8: line graph of tree height over years, generated from the
   item's own data values. */
function s7fGrowthSVG(years, heights) {
  var W = 540, H = 270, base = 225, left = 52, right = W - 25, top = 25;
  var maxH = Math.max.apply(null, heights) * 1.15;
  function X(i) { return left + i / (years.length - 1) * (right - left); }
  function Y(v) { return base - v / maxH * (base - top); }
  var pts = heights.map(function (h, i) { return X(i).toFixed(1) + "," + Y(h).toFixed(1); });
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:540px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<line x1=\"" + left + "\" y1=\"" + base + "\" x2=\"" + right + "\" y2=\"" + base + "\" stroke=\"#666\"/>";
  s += "<line x1=\"" + left + "\" y1=\"" + base + "\" x2=\"" + left + "\" y2=\"" + top + "\" stroke=\"#666\"/>";
  for (var g = 0; g <= 4; g++) {
    var gv = maxH * g / 4;
    s += "<line x1=\"" + left + "\" y1=\"" + Y(gv) + "\" x2=\"" + right + "\" y2=\"" + Y(gv) + "\" stroke=\"#ddd\"/>";
    s += "<text x=\"" + (left - 6) + "\" y=\"" + (Y(gv) + 4) + "\" text-anchor=\"end\">" + gv.toFixed(1) + "</text>";
  }
  s += "<polyline fill=\"none\" stroke=\"#1a7f4b\" stroke-width=\"2.5\" points=\"" + pts.join(" ") + "\"/>";
  heights.forEach(function (h, i) {
    s += "<circle cx=\"" + X(i) + "\" cy=\"" + Y(h) + "\" r=\"3.5\" fill=\"#1a7f4b\"/>";
    s += "<text x=\"" + X(i) + "\" y=\"" + (base + 18) + "\" text-anchor=\"middle\">" + years[i] + "</text>";
  });
  s += "<text x=\"" + (W / 2) + "\" y=\"" + (H - 4) + "\" text-anchor=\"middle\">Années depuis la récolte</text>";
  s += "<text x=\"14\" y=\"" + (H / 2) + "\" text-anchor=\"middle\" transform=\"rotate(-90 14 " + (H / 2) + ")\">Hauteur moyenne des arbres (m)</text>";
  s += "</svg>";
  return s;
}

/* F9: succession stage panels. Stage art drawn once per stage;
   s7fSuccessionSVG composes the four stages in a given display
   order and letters the panels A to D in display order. */
function s7fStageArt(stage) {
  var g = "";
  if (stage === 0) {
    g = "<path d=\"M8 96 L142 96 L132 62 L96 52 L50 58 L20 74 Z\" fill=\"#b9b3a8\" stroke=\"#8d877c\"/>"
      + "<circle cx=\"52\" cy=\"70\" r=\"5\" fill=\"#a8bf7a\"/><circle cx=\"92\" cy=\"62\" r=\"4\" fill=\"#a8bf7a\"/><circle cx=\"118\" cy=\"76\" r=\"5\" fill=\"#93ad66\"/>";
  } else if (stage === 1) {
    g = "<path d=\"M5 98 L145 98 L145 104 L5 104 Z\" fill=\"#9c8a6d\"/>"
      + "<g stroke=\"#5d8a48\" stroke-width=\"2.5\" fill=\"none\"><path d=\"M30 98 q-3 -16 -8 -22\"/><path d=\"M34 98 q0 -18 4 -26\"/><path d=\"M70 98 q-3 -14 -9 -20\"/><path d=\"M74 98 q1 -16 6 -24\"/><path d=\"M112 98 q-3 -15 -8 -21\"/><path d=\"M116 98 q0 -17 5 -25\"/></g>"
      + "<circle cx=\"52\" cy=\"88\" r=\"6\" fill=\"#a8bf7a\"/><circle cx=\"96\" cy=\"90\" r=\"5\" fill=\"#a8bf7a\"/>";
  } else if (stage === 2) {
    g = "<path d=\"M5 98 L145 98 L145 104 L5 104 Z\" fill=\"#9c8a6d\"/>"
      + "<ellipse cx=\"38\" cy=\"72\" rx=\"20\" ry=\"14\" fill=\"#6da257\"/><ellipse cx=\"112\" cy=\"68\" rx=\"23\" ry=\"16\" fill=\"#639550\"/>"
      + "<polygon points=\"72,84 82,44 92,84\" fill=\"#7cb56b\"/><rect x=\"80\" y=\"84\" width=\"4\" height=\"14\" fill=\"#8a6b45\"/>"
      + "<g stroke=\"#5d8a48\" stroke-width=\"2\" fill=\"none\"><path d=\"M58 98 q-2 -10 -6 -14\"/><path d=\"M128 98 q0 -11 4 -16\"/></g>";
  } else {
    g = "<path d=\"M5 98 L145 98 L145 104 L5 104 Z\" fill=\"#8a7a5c\"/>"
      + "<polygon points=\"22,88 38,26 54,88\" fill=\"#3f7038\"/><polygon points=\"60,90 80,14 100,90\" fill=\"#356b30\"/><polygon points=\"102,88 118,30 134,88\" fill=\"#3f7038\"/>"
      + "<rect x=\"36\" y=\"88\" width=\"4\" height=\"12\" fill=\"#6e5133\"/><rect x=\"78\" y=\"90\" width=\"5\" height=\"12\" fill=\"#6e5133\"/><rect x=\"116\" y=\"88\" width=\"4\" height=\"12\" fill=\"#6e5133\"/>"
      + "<ellipse cx=\"48\" cy=\"94\" rx=\"12\" ry=\"5\" fill=\"#6da257\"/><ellipse cx=\"110\" cy=\"95\" rx=\"11\" ry=\"5\" fill=\"#639550\"/>";
  }
  return g;
}
function s7fSuccessionSVG(order) {
  var s = "<svg viewBox=\"0 0 640 130\" width=\"100%\" style=\"max-width:640px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"13\">";
  order.forEach(function (stage, i) {
    var x = 5 + i * 160;
    s += "<g transform=\"translate(" + x + ",8)\"><rect x=\"0\" y=\"0\" width=\"150\" height=\"112\" fill=\"#f7faf3\" stroke=\"#999\"/>"
      + s7fStageArt(stage)
      + "<text x=\"8\" y=\"18\" font-weight=\"bold\">" + String.fromCharCode(65 + i) + "</text></g>";
  });
  s += "</svg>";
  return s;
}

/* Dark mode fix, Nov 26, 2026 (Report a Problem, Science 7 key figure): the panel paints a light background, so it must also pin a dark text colour; without one the app's dark-mode text colour made the panel unreadable. */
/* F7: dichotomous key panel (HTML figure). keyLines: array of key
   couplets as text; specimens: array of short descriptions. */
function s7fKeyFigure(keyLines, specimens) {
  var h = "<div style=\"border:1px solid #999;border-radius:6px;padding:10px 14px;background:#fdfdf5;max-width:620px;color:#1a1a1a\">";
  h += "<b>Clé d'identification</b><br>" + keyLines.map(s7fEsc).join("<br>");
  h += "<br><br><b>Spécimens</b><br>" + specimens.map(function (sp, i) { return "<b>" + (i + 1) + ".</b> " + s7fEsc(sp); }).join("<br>");
  h += "</div>";
  return h;
}

/* ----- Unit 4 figure families (Earth's Crust, Nov 15, 2026) -----
   G1 layered Earth interior, G2 world distribution map, G3 mineral
   classification key panel, G4 rock cycle diagram, G5 soil drainage
   data display, G6 geological time strip. Same conventions as the
   Unit 1 families: no figure labels its own answer, and data-driven
   families are generated from each item's own values. */

/* G1: layered interior of the Earth, drawn once. Labels name the
   layers only (reference content, as in the nutrient cycle family);
   items ask about composition, state and thickness relations. */
function s7fEarthLayersSVG() {
  var cx = 130, cy = 130;
  var s = "<svg viewBox=\"0 0 460 260\" width=\"100%\" style=\"max-width:460px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"118\" fill=\"#f3e2c7\" stroke=\"#8a6d3b\" stroke-width=\"2\"/>";
  s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"112\" fill=\"#e8a04c\"/>";
  s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"52\" fill=\"#d94f30\"/>";
  s += "<circle cx=\"" + cx + "\" cy=\"" + cy + "\" r=\"22\" fill=\"#8f1d1d\"/>";
  function leader(r, ang, tx, label, sub) {
    var rad = ang * Math.PI / 180;
    var x1 = cx + r * Math.cos(rad), y1 = cy + r * Math.sin(rad);
    var x2 = cx + 128 * Math.cos(rad), y2 = cy + 128 * Math.sin(rad);
    s += "<line x1=\"" + x1.toFixed(1) + "\" y1=\"" + y1.toFixed(1) + "\" x2=\"" + x2.toFixed(1) + "\" y2=\"" + y2.toFixed(1) + "\" stroke=\"#555\" stroke-width=\"1\"/>";
    s += "<text x=\"" + tx + "\" y=\"" + y2.toFixed(1) + "\" font-weight=\"bold\">" + label + "</text>";
    if (sub) s += "<text x=\"" + tx + "\" y=\"" + (y2 + 15).toFixed(1) + "\" fill=\"#444\">" + sub + "</text>";
  }
  leader(115, -38, 268, "Croûte", "mince couche de roche solide");
  leader(82, -8, 268, "Manteau", "");
  leader(38, 28, 268, "Noyau externe", "");
  leader(10, 62, 268, "Noyau interne", "");
  s += "</svg>";
  return s;
}

/* G2: world distribution map, drawn once. Continent outlines are
   simplified coastlines placed from real longitude and latitude
   coordinates (equirectangular projection); the plotted earthquake
   and emplacement d’un volcans are real places. The pattern is the content:
   the points cluster along belts, they do not scatter evenly. */
function s7fWorldMapSVG() {
  var W = 660, H = 300;
  function X(lon) { return (lon + 180) / 360 * W; }
  function Y(lat) { return (84 - lat) / 144 * H; }
  var lands = [
    [[-168,66],[-158,71],[-142,70],[-130,70],[-118,69],[-106,68],[-97,69],[-92,69],[-88,66],[-86,62],[-90,58],[-94,56],[-93,52],[-88,51],[-82,50],[-79,51],[-77,54],[-79,58],[-82,62],[-77,62],[-72,62],[-68,58],[-65,60],[-64,58],[-60,55],[-56,52],[-59,49],[-64,47],[-65,44],[-69,44],[-70,42],[-73,40],[-75,38],[-76,35],[-79,33],[-81,31],[-81,26],[-80,22],[-82,24],[-84,29],[-87,30],[-90,29],[-94,29],[-97,27],[-97,23],[-95,19],[-92,19],[-90,21],[-88,21],[-86,16],[-83,15],[-80,9],[-78,8],[-80,9],[-84,11],[-87,13],[-91,14],[-95,16],[-98,17],[-103,19],[-106,22],[-109,24],[-111,27],[-114,30],[-117,33],[-121,35],[-123,38],[-124,43],[-125,48],[-129,51],[-132,54],[-135,57],[-141,60],[-149,60],[-154,58],[-160,56],[-164,59],[-166,61],[-168,66]],
    [[-53,47],[-53,49],[-56,50],[-59,48],[-57,47],[-54,46],[-53,47]],
    [[-45,60],[-42,62],[-38,65],[-32,68],[-24,70],[-19,74],[-24,78],[-36,80],[-50,79],[-57,76],[-57,72],[-54,68],[-53,64],[-51,61],[-45,60]],
    [[-78,8],[-75,10],[-72,12],[-68,11],[-62,10],[-56,6],[-51,4],[-50,0],[-44,-3],[-35,-8],[-38,-13],[-40,-20],[-42,-23],[-48,-27],[-52,-33],[-57,-38],[-62,-41],[-65,-45],[-67,-50],[-69,-52],[-68,-55],[-71,-54],[-73,-50],[-73,-43],[-73,-37],[-71,-31],[-70,-24],[-70,-18],[-74,-15],[-77,-12],[-80,-6],[-81,-3],[-80,1],[-77,4],[-78,8]],
    [[-9,37],[-9,43],[-2,44],[-1,46],[-4,48],[0,50],[4,52],[7,54],[8,57],[11,58],[14,56],[18,56],[21,59],[23,63],[25,66],[30,70],[40,68],[50,69],[62,69],[72,70],[82,71],[92,72],[102,73],[112,74],[122,73],[132,72],[142,72],[152,71],[162,70],[172,70],[179,66],[179,63],[171,60],[163,58],[159,52],[156,48],[151,45],[143,42],[141,39],[139,36],[135,34],[131,33],[127,30],[122,28],[120,25],[118,22],[110,20],[108,16],[107,12],[104,8],[101,6],[99,9],[97,14],[94,16],[91,22],[88,21],[85,19],[82,16],[80,13],[77,8],[74,13],[72,19],[70,22],[66,25],[61,25],[57,27],[52,28],[49,30],[48,30],[44,29],[40,31],[36,36],[31,36],[27,37],[26,39],[23,37],[21,39],[19,41],[14,43],[11,44],[8,44],[6,43],[3,42],[0,39],[-2,37],[-6,36],[-9,37]],
    [[-5,50],[-3,53],[-5,55],[-7,57],[-5,58],[-3,57],[-1,54],[-1,52],[1,51],[-3,50],[-5,50]],
    [[130,31],[132,33],[135,34],[137,35],[139,36],[140,38],[141,40],[141,42],[142,44],[143,45],[141,43],[140,40],[138,37],[136,35],[133,34],[131,32],[130,31]],
    [[-6,35],[-2,35],[3,37],[10,37],[11,34],[16,32],[22,33],[30,31],[32,31],[34,28],[36,24],[38,21],[39,18],[41,15],[43,12],[44,11],[48,11],[51,12],[50,14],[46,10],[42,4],[41,-1],[40,-6],[39,-11],[38,-16],[36,-21],[34,-26],[31,-29],[28,-33],[21,-35],[19,-34],[18,-31],[16,-27],[14,-21],[13,-15],[12,-9],[13,-4],[9,0],[9,4],[4,6],[-3,5],[-8,5],[-13,8],[-16,12],[-17,15],[-17,20],[-16,25],[-14,29],[-10,31],[-6,35]],
    [[44,-16],[47,-14],[49,-16],[50,-20],[47,-24],[45,-25],[44,-21],[43,-18],[44,-16]],
    [[95,5],[100,0],[104,-3],[106,-6],[103,-5],[99,0],[96,4],[95,5]],
    [[109,1],[113,4],[117,6],[119,2],[117,-2],[113,-3],[110,-2],[109,1]],
    [[106,-6],[110,-7],[114,-8],[114,-9],[108,-8],[106,-7],[106,-6]],
    [[131,-1],[136,-2],[141,-3],[146,-6],[150,-9],[147,-10],[142,-8],[137,-7],[132,-4],[131,-1]],
    [[114,-22],[113,-26],[115,-32],[117,-35],[121,-34],[126,-32],[131,-32],[135,-35],[137,-35],[139,-37],[142,-38],[146,-38],[149,-37],[151,-35],[153,-31],[153,-27],[151,-23],[149,-20],[146,-19],[144,-14],[142,-11],[142,-14],[141,-17],[139,-18],[136,-15],[135,-12],[132,-11],[129,-12],[126,-14],[122,-17],[118,-20],[114,-22]],
    [[167,-45],[170,-43],[172,-41],[174,-39],[176,-38],[175,-37],[173,-39],[171,-42],[169,-44],[167,-46],[167,-45]]
  ];
  var quakes = [[138,37],[95,3],[85,28],[30,39],[53,32],[70,29],[-70,-33],[-72,-13],[-121,36],[-150,61],[-102,18],[22,38],[119,-2],[-18,65],[159,56]];
  var volcs = [[-18,65],[14,41],[105,-6],[110,-7],[138,35],[121,13],[-156,20],[-68,-23],[-78,-1],[29,-1],[-28,39],[159,55],[-165,54],[-99,19],[115,-8],[-30,-2]];
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:660px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"11\">";
  s += "<rect x=\"0\" y=\"0\" width=\"" + W + "\" height=\"" + H + "\" fill=\"#dceef7\"/>";
  lands.forEach(function (poly) {
    var pts = poly.map(function (p) { return X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(" ");
    s += "<polygon points=\"" + pts + "\" fill=\"#e9e2cd\" stroke=\"#8a8266\" stroke-width=\"1\"/>";
  });
  quakes.forEach(function (p) {
    s += "<circle cx=\"" + X(p[0]).toFixed(1) + "\" cy=\"" + Y(p[1]).toFixed(1) + "\" r=\"3.4\" fill=\"#c0392b\" fill-opacity=\"0.85\"/>";
  });
  volcs.forEach(function (p) {
    var x = X(p[0]), y = Y(p[1]);
    s += "<polygon points=\"" + x.toFixed(1) + "," + (y - 4.4).toFixed(1) + " " + (x - 4).toFixed(1) + "," + (y + 3.2).toFixed(1) + " " + (x + 4).toFixed(1) + "," + (y + 3.2).toFixed(1) + "\" fill=\"#e67e22\" stroke=\"#a3540d\" stroke-width=\"0.6\"/>";
  });
  s += "<rect x=\"10\" y=\"" + (H - 40) + "\" width=\"196\" height=\"32\" fill=\"#ffffff\" fill-opacity=\"0.9\" stroke=\"#999\"/>";
  s += "<circle cx=\"24\" cy=\"" + (H - 29) + "\" r=\"3.4\" fill=\"#c0392b\"/>";
  s += "<text x=\"34\" y=\"" + (H - 25) + "\">emplacement d’un séisme</text>";
  s += "<polygon points=\"24," + (H - 19) + " 20," + (H - 12) + " 28," + (H - 12) + "\" fill=\"#e67e22\" stroke=\"#a3540d\" stroke-width=\"0.6\"/>";
  s += "<text x=\"34\" y=\"" + (H - 11) + "\">emplacement d’un volcan</text>";
  s += "</svg>";
  return s;
}

/* G3: mineral classification key panel. The key is a constant (it is
   the key from the guide's mineral study, written for the bank); the
   specimen property rows are supplied per item. The panel never
   names a specimen's identity: the student works the key. */
var S7F_MINERAL_KEY_LINES = [
  "1a. Le minéral est attiré par un aimant ... magnétite",
  "1b. Le minéral n\u2019est pas attiré par un aimant ... aller à 2",
  "2a. Le minéral laisse une trace rouge-brun ... hématite",
  "2b. La trace n\u2019est pas rouge-brun ... aller à 3",
  "3a. Le minéral se brise en morceaux en forme de cube et semble très lourd pour sa taille ... galène",
  "3b. Il ne se brise pas en cubes ... aller à 4",
  "4a. Le minéral se sépare en feuilles minces et souples ... mica",
  "4b. Il ne se sépare pas en feuilles ... aller à 5",
  "5a. Un ongle raye le minéral ... aller à 6",
  "5b. Un ongle ne raye pas le minéral ... aller à 8",
  "6a. Le minéral semble graisseux et marque facilement le papier ... graphite",
  "6b. Il ne marque pas le papier ... aller à 7",
  "7a. Le minéral semble savonneux ou graisseux et il est blanc nacré ... talc",
  "7b. Soyeux ou nacré, blanc ou transparent, et non graisseux ... gypse",
  "8a. Le minéral pétille (fait des bulles) quand on y dépose un acide faible ... calcite",
  "8b. Il ne pétille pas dans l\u2019acide ... aller à 9",
  "9a. Couleur jaune laiton avec un éclat métallique ... pyrite",
  "9b. Pas jaune laiton ... aller à 10",
  "10a. Éclat vitreux, aucun clivage, se brise avec une cassure en forme de coquille, dureté 7 ... quartz",
  "10b. Clivage dans deux directions, éclat nacré à vitreux, dureté 6 ... feldspath"
];
function s7fMineralKeyFigure(specimens) {
  return s7fKeyFigure(S7F_MINERAL_KEY_LINES, specimens);
}

/* G4: rock cycle diagram, drawn once. Boxes name the three rock
   families and magma; arrows are labelled with the processes. The
   guide's own example path (sedimentary to igneous only by way of
   metamorphic rock and melting) is a labelled route through the
   diagram, not an answer key. */
function s7fRockCycleSVG() {
  var s = "<svg viewBox=\"0 0 600 330\" width=\"100%\" style=\"max-width:600px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<defs><marker id=\"s7frcA\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L8,3 L0,6 Z\" fill=\"#555\"/></marker></defs>";
  function box(x, y, w, label, fill) {
    s += "<rect x=\"" + x + "\" y=\"" + y + "\" width=\"" + w + "\" height=\"36\" rx=\"6\" fill=\"" + fill + "\" stroke=\"#555\"/>";
    s += "<text x=\"" + (x + w / 2) + "\" y=\"" + (y + 22) + "\" text-anchor=\"middle\" font-weight=\"bold\">" + label + "</text>";
  }
  function arrow(x1, y1, x2, y2, tx, ty, label, anchor) {
    s += "<line x1=\"" + x1 + "\" y1=\"" + y1 + "\" x2=\"" + x2 + "\" y2=\"" + y2 + "\" stroke=\"#555\" stroke-width=\"1.6\" marker-end=\"url(#s7frcA)\"/>";
    s += "<text x=\"" + tx + "\" y=\"" + ty + "\" text-anchor=\"" + (anchor || "middle") + "\" fill=\"#333\">" + label + "</text>";
  }
  box(240, 12, 120, "Magma", "#f6c9a0");
  box(452, 92, 128, "Roche ignée", "#d9d9d9");
  box(420, 238, 150, "Sédiments", "#efe3b0");
  box(196, 268, 168, "Roche sédimentaire", "#cfe0ef");
  box(20, 92, 150, "Roche métamorphique", "#d8cdea");
  arrow(362, 40, 470, 88, 448, 52, "refroidissement", "middle");
  arrow(512, 130, 500, 232, 522, 186, "altération", "start");
  arrow(512, 196, 500, 232, 522, 204, "et érosion", "start");
  arrow(418, 262, 368, 278, 392, 254, "compaction et", "middle");
  arrow(418, 274, 368, 284, 392, 300, "cimentation", "middle");
  arrow(196, 268, 150, 132, 128, 208, "chaleur et", "middle");
  arrow(196, 268, 158, 132, 128, 222, "pression", "middle");
  arrow(150, 92, 268, 46, 196, 58, "fusion", "middle");
  arrow(452, 110, 172, 110, 312, 100, "chaleur et pression", "middle");
  arrow(300, 268, 300, 52, 312, 168, "fusion", "start");
  s += "</svg>";
  return s;
}

/* G5: soil drainage data display, data driven. samples is a list of
   {name, secs}: the time for 25 mL of water to drain through each
   sample, drawn as horizontal bars. The display shows the data; the
   item asks for the relationship. */
function s7fDrainSVG(samples) {
  var max = 0;
  samples.forEach(function (sm) { if (sm.secs > max) max = sm.secs; });
  var W = 520, rowH = 34, top = 30, H = top + samples.length * rowH + 26;
  var s = "<svg viewBox=\"0 0 " + W + " " + H + "\" width=\"100%\" style=\"max-width:520px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<text x=\"150\" y=\"18\" font-weight=\"bold\">Temps nécessaire pour que 25 mL d’eau traversent chaque échantillon de sol</text>";
  samples.forEach(function (sm, i) {
    var y = top + i * rowH;
    var w = Math.max(4, sm.secs / max * 300);
    s += "<text x=\"142\" y=\"" + (y + 17) + "\" text-anchor=\"end\">" + s7fEsc(sm.name) + "</text>";
    s += "<rect x=\"150\" y=\"" + (y + 3) + "\" width=\"" + w.toFixed(1) + "\" height=\"20\" fill=\"#7fb069\" stroke=\"#4c7a3f\"/>";
    s += "<text x=\"" + (158 + w).toFixed(1) + "\" y=\"" + (y + 17) + "\">" + sm.secs + " s</text>";
  });
  s += "</svg>";
  return s;
}

/* G6: geological time strip, drawn once, era blocks to proportional
   length on a 4.6 billion year line (Precambrian about 87 percent of
   Earth's history). Labels give each era's name and the major events
   the guide names; the proportions are the content. */
function s7fTimeStripSVG() {
  var W = 640, x0 = 30, x1 = 610, y = 58, h = 44;
  var eras = [
    { name: "Précambrien", yrs: 4000, fill: "#b08968", ev: "premières formes de vie" },
    { name: "Paléozoïque", yrs: 290, fill: "#7fb069", ev: "premiers poissons; premières forêts" },
    { name: "Mésozoïque", yrs: 185, fill: "#e0a458", ev: "premiers mammifères; premières plantes à fleurs" },
    { name: "Cénozoïque", yrs: 66, fill: "#5b8e7d", ev: "premiers humains" }
  ];
  var total = 4541, x = x0;
  var s = "<svg viewBox=\"0 0 " + W + " 190\" width=\"100%\" style=\"max-width:640px\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"sans-serif\" font-size=\"12\">";
  s += "<text x=\"" + x0 + "\" y=\"24\" font-weight=\"bold\">Le temps géologique : 4,6 milliards d’années d’histoire de la Terre, à l’échelle</text>";
  s += "<text x=\"" + x0 + "\" y=\"44\">il y a 4,6 milliards d’années</text>";
  s += "<text x=\"" + x1 + "\" y=\"44\" text-anchor=\"end\">aujourd’hui</text>";
  eras.forEach(function (e, i) {
    var w = e.yrs / total * (x1 - x0);
    s += "<rect x=\"" + x.toFixed(1) + "\" y=\"" + y + "\" width=\"" + Math.max(w, 3).toFixed(1) + "\" height=\"" + h + "\" fill=\"" + e.fill + "\" stroke=\"#555\"/>";
    if (i < 2) {
      s += "<text x=\"" + (x + w / 2).toFixed(1) + "\" y=\"" + (y + 26) + "\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#fff\">" + e.name + "</text>";
      s += "<text x=\"" + (x + w / 2).toFixed(1) + "\" y=\"" + (y + h + 20) + "\" text-anchor=\"middle\">" + e.ev + "</text>";
    } else {
      var lx = x + w + 6;
      s += "<line x1=\"" + (x + w / 2).toFixed(1) + "\" y1=\"" + (y + h) + "\" x2=\"" + (x + w / 2).toFixed(1) + "\" y2=\"" + (y + h + 12) + "\" stroke=\"#555\"/>";
      s += "<text x=\"" + Math.min(lx, W - 190) + "\" y=\"" + (y + h + 26 + (i - 2) * 18) + "\" font-weight=\"bold\">" + e.name + ": <tspan font-weight=\"normal\">" + e.ev + "</tspan></text>";
    }
    x += w;
  });
  s += "</svg>";
  return s;
}

/* ================= Unit 2 (Heat) figure families =================
   H1: heating curve, drawn from the item's own plateau values.
   H2: particle panel for the three states at two temperatures, drawn once.
   H3: specific heat bar display, drawn from the item's own values.
   H4: two-line temperature graph for the absorption investigation. */

// H1: temperature-time heating curve. melt and boil are the plateau
// temperatures; tEnd the final time; yMax the top of the temperature axis.
function s7fHeatingCurveSVG(melt, boil, tEnd, yMax) {
  var W = 460, H = 300, x0 = 62, x1 = 428, y0 = 252, y1 = 34;
  function X(t) { return (x0 + (x1 - x0) * t / tEnd).toFixed(1); }
  function Y(v) { return (y0 - (y0 - y1) * v / yMax).toFixed(1); }
  var start = Math.max(0, melt - 18);
  var t1 = tEnd * 0.22, t2 = tEnd * 0.46, t3 = tEnd * 0.72;
  var pts = X(0) + "," + Y(start) + " " + X(t1) + "," + Y(melt) + " " + X(t2) + "," + Y(melt) +
    " " + X(t3) + "," + Y(boil) + " " + X(tEnd) + "," + Y(boil);
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="460" height="300" role="img" aria-label="Heating curve graph" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#33424e" stroke-width="1.5"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#33424e" stroke-width="1.5"/>';
  [melt, boil].forEach(function (v) {
    s += '<line x1="' + x0 + '" y1="' + Y(v) + '" x2="' + x1 + '" y2="' + Y(v) + '" stroke="#c9d4da" stroke-width="1" stroke-dasharray="4 3"/>';
    s += '<text x="' + (x0 - 8) + '" y="' + (Y(v) + 4) + '" font-size="12" text-anchor="end" fill="#1c2b33">' + v + '</text>';
  });
  s += '<text x="' + (x0 - 8) + '" y="' + (y0 + 4) + '" font-size="12" text-anchor="end" fill="#1c2b33">0</text>';
  for (var tt = 0; tt <= tEnd; tt += 5) {
    s += '<text x="' + X(tt) + '" y="' + (y0 + 18) + '" font-size="11" text-anchor="middle" fill="#1c2b33">' + tt + '</text>';
  }
  s += '<polyline points="' + pts + '" fill="none" stroke="#b3541e" stroke-width="2.5"/>';
  s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 6) + '" font-size="12" text-anchor="middle" fill="#1c2b33">Temps (min)</text>';
  s += '<text x="16" y="' + ((y0 + y1) / 2) + '" font-size="12" text-anchor="middle" fill="#1c2b33" transform="rotate(-90 16 ' + ((y0 + y1) / 2) + ')">Température (°C)</text>';
  s += '</svg>';
  return s;
}

// H2: the three states at two temperatures. Dots are particle positions;
// arrow length stands for particle speed. Drawn once as a constant.
function s7fParticlePanelSVG() {
  function box(x, y, label, kind, warm) {
    var s = '<rect x="' + x + '" y="' + y + '" width="118" height="86" fill="#f4f7fb" stroke="#33424e" stroke-width="1.2"/>';
    s += '<text x="' + (x + 59) + '" y="' + (y + 100) + '" font-size="12" text-anchor="middle" fill="#1c2b33">' + label + '</text>';
    var pts = [];
    var r, c;
    if (kind === "solid") {
      for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) pts.push([x + 22 + c * 25, y + 22 + r * 20]);
    } else if (kind === "liquid") {
      var lp = [[20, 58], [42, 64], [64, 56], [86, 62], [30, 38], [56, 42], [80, 36], [98, 52], [46, 24], [72, 22]];
      lp.forEach(function (p) { pts.push([x + p[0], y + p[1]]); });
    } else {
      var gp = [[16, 16], [58, 12], [100, 20], [34, 44], [82, 48], [14, 70], [104, 68], [60, 66]];
      gp.forEach(function (p) { pts.push([x + p[0], y + p[1]]); });
    }
    var alen = warm ? 13 : 6;
    pts.forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="#2e6f8e"/>';
      var dx = (i % 2 === 0) ? alen : -alen, dy = (i % 3 === 0) ? alen * 0.5 : -alen * 0.4;
      s += '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + (p[0] + dx) + '" y2="' + (p[1] + dy) + '" stroke="#b3541e" stroke-width="1.4"/>';
    });
    return s;
  }
  var s = '<svg viewBox="0 0 460 250" width="460" height="250" role="img" aria-label="Particles in the three states of matter at two temperatures" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="460" height="250" fill="#ffffff"/>';
  s += '<text x="8" y="52" font-size="12" fill="#1c2b33">Cooler</text>';
  s += '<text x="8" y="168" font-size="12" fill="#1c2b33">Warmer</text>';
  s += box(70, 14, "Solide", "solid", false) + box(206, 14, "Liquide", "liquid", false) + box(342, 14, "Gaz", "gas", false);
  s += box(70, 130, "Solide", "solid", true) + box(206, 130, "Liquide", "liquid", true) + box(342, 130, "Gaz", "gas", true);
  s += '</svg>';
  return s;
}

// H3: horizontal bars of temperature rise for equal masses given equal energy.
function s7fSHCBarsSVG(rows) {
  var W = 460, rowH = 34, top = 26, H = top + rows.length * rowH + 34;
  var maxV = 0; rows.forEach(function (r) { if (r.rise > maxV) maxV = r.rise; });
  var x0 = 118, x1 = 420;
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="460" height="' + H + '" role="img" aria-label="Temperature rise of equal masses given equal energy" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  rows.forEach(function (r, i) {
    var y = top + i * rowH;
    var wdt = (x1 - x0) * r.rise / maxV;
    s += '<text x="' + (x0 - 8) + '" y="' + (y + 17) + '" font-size="12" text-anchor="end" fill="#1c2b33">' + r.name + '</text>';
    s += '<rect x="' + x0 + '" y="' + y + '" width="' + wdt.toFixed(1) + '" height="20" fill="#2e6f8e"/>';
    s += '<text x="' + (x0 + wdt + 8) + '" y="' + (y + 15) + '" font-size="12" fill="#1c2b33">' + r.rise + ' °C</text>';
  });
  s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 6) + '" font-size="12" text-anchor="middle" fill="#1c2b33">Hausse de température (°C)</text>';
  s += '</svg>';
  return s;
}

// H4: two temperature lines over time for the dark and light cans.
function s7fAbsorbGraphSVG(times, dark, light) {
  var W = 460, H = 290, x0 = 62, x1 = 428, y0 = 240, y1 = 30;
  var tMax = times[times.length - 1];
  var vMax = 0; dark.concat(light).forEach(function (v) { if (v > vMax) vMax = v; });
  vMax = Math.ceil(vMax / 10) * 10;
  function X(t) { return (x0 + (x1 - x0) * t / tMax).toFixed(1); }
  function Y(v) { return (y0 - (y0 - y1) * v / vMax).toFixed(1); }
  function line(vals, color) {
    var pts = vals.map(function (v, i) { return X(times[i]) + "," + Y(v); }).join(" ");
    var out = '<polyline points="' + pts + '" fill="none" stroke="' + color + '" stroke-width="2.5"/>';
    vals.forEach(function (v, i) { out += '<circle cx="' + X(times[i]) + '" cy="' + Y(v) + '" r="3.5" fill="' + color + '"/>'; });
    return out;
  }
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="460" height="290" role="img" aria-label="Temperature of two cans under a lamp over time" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#33424e" stroke-width="1.5"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#33424e" stroke-width="1.5"/>';
  for (var v = 0; v <= vMax; v += 10) {
    s += '<text x="' + (x0 - 8) + '" y="' + (Y(v) + 4) + '" font-size="11" text-anchor="end" fill="#1c2b33">' + v + '</text>';
    s += '<line x1="' + x0 + '" y1="' + Y(v) + '" x2="' + x1 + '" y2="' + Y(v) + '" stroke="#e3eaee" stroke-width="1"/>';
  }
  times.forEach(function (t) {
    s += '<text x="' + X(t) + '" y="' + (y0 + 18) + '" font-size="11" text-anchor="middle" fill="#1c2b33">' + t + '</text>';
  });
  s += line(dark, "#26343d") + line(light, "#b3541e");
  s += '<rect x="' + (x1 - 128) + '" y="' + (y1 + 4) + '" width="124" height="40" fill="#ffffff" stroke="#c9d4da"/>';
  s += '<line x1="' + (x1 - 120) + '" y1="' + (y1 + 16) + '" x2="' + (x1 - 96) + '" y2="' + (y1 + 16) + '" stroke="#26343d" stroke-width="2.5"/>';
  s += '<text x="' + (x1 - 90) + '" y="' + (y1 + 20) + '" font-size="11" fill="#1c2b33">Boîte foncée</text>';
  s += '<line x1="' + (x1 - 120) + '" y1="' + (y1 + 34) + '" x2="' + (x1 - 96) + '" y2="' + (y1 + 34) + '" stroke="#b3541e" stroke-width="2.5"/>';
  s += '<text x="' + (x1 - 90) + '" y="' + (y1 + 38) + '" font-size="11" fill="#1c2b33">Boîte claire</text>';
  s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 4) + '" font-size="12" text-anchor="middle" fill="#1c2b33">Temps (min)</text>';
  s += '<text x="16" y="' + ((y0 + y1) / 2) + '" font-size="12" text-anchor="middle" fill="#1c2b33" transform="rotate(-90 16 ' + ((y0 + y1) / 2) + ')">Température (°C)</text>';
  s += '</svg>';
  return s;
}

/* ================= Unit 3 (Mixtures and Solutions) figure families ====
   M1: solubility curves with lines of best fit, from the item's data.
   M2: particle panel, pure substance against mixtures, drawn once.
   M3: concentration vessels with stated amounts, from the item's data. */

// M1: solubility (g per 100 mL of water) against temperature for two
// solutes. Points are plotted; the line drawn is the least-squares line
// of best fit through each solute's points.
function s7fSolubilitySVG(series, yMax) {
  var W = 460, H = 300, x0 = 62, x1 = 428, y0 = 252, y1 = 34;
  function X(t) { return (x0 + (x1 - x0) * t / 100).toFixed(1); }
  function Y(v) { return (y0 - (y0 - y1) * v / yMax).toFixed(1); }
  function fit(pts) {
    var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var m = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - m * sx) / n;
    return [m, b];
  }
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="460" height="300" role="img" aria-label="Solubility curves for two solutes" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="#33424e" stroke-width="1.5"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="#33424e" stroke-width="1.5"/>';
  for (var v = 0; v <= yMax; v += 20) {
    s += '<text x="' + (x0 - 8) + '" y="' + (Y(v) + 4) + '" font-size="11" text-anchor="end" fill="#1c2b33">' + v + '</text>';
    s += '<line x1="' + x0 + '" y1="' + Y(v) + '" x2="' + x1 + '" y2="' + Y(v) + '" stroke="#e3eaee" stroke-width="1"/>';
  }
  for (var t = 0; t <= 100; t += 20) {
    s += '<text x="' + X(t) + '" y="' + (y0 + 18) + '" font-size="11" text-anchor="middle" fill="#1c2b33">' + t + '</text>';
  }
  series.forEach(function (sr) {
    var fb = fit(sr.pts), m = fb[0], b = fb[1];
    var ta = Math.max(0, sr.pts[0][0] - 4), tb = Math.min(100, sr.pts[sr.pts.length - 1][0] + 10);
    s += '<line x1="' + X(ta) + '" y1="' + Y(m * ta + b) + '" x2="' + X(tb) + '" y2="' + Y(m * tb + b) + '" stroke="' + sr.color + '" stroke-width="2.2"/>';
    sr.pts.forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3.5" fill="' + sr.color + '"/>'; });
  });
  var lx = x1 - 150, ly = y1 + 4;
  s += '<rect x="' + lx + '" y="' + ly + '" width="146" height="' + (series.length * 18 + 8) + '" fill="#ffffff" stroke="#c9d4da"/>';
  series.forEach(function (sr, i) {
    s += '<line x1="' + (lx + 8) + '" y1="' + (ly + 13 + i * 18) + '" x2="' + (lx + 32) + '" y2="' + (ly + 13 + i * 18) + '" stroke="' + sr.color + '" stroke-width="2.5"/>';
    s += '<text x="' + (lx + 38) + '" y="' + (ly + 17 + i * 18) + '" font-size="11" fill="#1c2b33">' + sr.name + '</text>';
  });
  s += '<text x="' + ((x0 + x1) / 2) + '" y="' + (H - 6) + '" font-size="12" text-anchor="middle" fill="#1c2b33">Température (°C)</text>';
  s += '<text x="16" y="' + ((y0 + y1) / 2) + '" font-size="12" text-anchor="middle" fill="#1c2b33" transform="rotate(-90 16 ' + ((y0 + y1) / 2) + ')">Solubilité (g par 100 mL d’eau)</text>';
  s += '</svg>';
  return s;
}

// M2: three containers of particles. Container 1: one kind throughout.
// Container 2: two kinds mixed evenly. Container 3: two kinds in layers.
function s7fMixturePanelSVG() {
  function container(x, label, kind) {
    var s = '<rect x="' + x + '" y="30" width="118" height="120" fill="#f4f7fb" stroke="#33424e" stroke-width="1.2"/>';
    s += '<text x="' + (x + 59) + '" y="172" font-size="12" text-anchor="middle" fill="#1c2b33">' + label + '</text>';
    var pts = [];
    for (var r = 0; r < 5; r++) for (var c = 0; c < 4; c++) pts.push([x + 20 + c * 26 + (r % 2) * 6, 52 + r * 20]);
    pts.forEach(function (p, i) {
      var fill = "#2e6f8e";
      if (kind === "mixed") fill = (i % 2 === 0) ? "#2e6f8e" : "#b3541e";
      if (kind === "layered") fill = (p[1] < 100) ? "#2e6f8e" : "#b3541e";
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="' + fill + '"/>';
    });
    return s;
  }
  var s = '<svg viewBox="0 0 460 190" width="460" height="190" role="img" aria-label="Particles in three containers" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="460" height="190" fill="#ffffff"/>';
  s += container(28, "Récipient 1", "pure") + container(171, "Récipient 2", "mixed") + container(314, "Récipient 3", "layered");
  s += '</svg>';
  return s;
}

// M3: vessels with stated amounts of solute and water.
function s7fConcentrationSVG(vessels) {
  var W = 460, H = 210;
  var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="460" height="210" role="img" aria-label="Three vessels with stated amounts of solute and water" style="max-width:100%;height:auto">';
  s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>';
  vessels.forEach(function (v, i) {
    var x = 36 + i * 148;
    var fillH = 20 + 70 * (v.vol / 200);
    s += '<path d="M ' + x + ' 30 L ' + (x + 14) + ' ' + (30 + 110) + ' L ' + (x + 86) + ' ' + (30 + 110) + ' L ' + (x + 100) + ' 30" fill="none" stroke="#33424e" stroke-width="1.6"/>';
    s += '<rect x="' + (x + 8) + '" y="' + (140 - fillH) + '" width="84" height="' + fillH + '" fill="#bcd6e4" opacity="0.75"/>';
    s += '<text x="' + (x + 50) + '" y="162" font-size="12" text-anchor="middle" fill="#1c2b33">' + v.label + '</text>';
    s += '<text x="' + (x + 50) + '" y="182" font-size="11" text-anchor="middle" fill="#1c2b33">' + v.solute + ' g dans ' + v.vol + ' mL</text>';
  });
  s += '</svg>';
  return s;
}

/* ----- bank-u1.js ----- */
// CRMARKS: s7f-u1-cr-succession-changement=3
// CRMARKS: s7f-u1-cr-marais-changement=2
// CRMARKS: s7f-u1-cr-factor-effect=2
// CRMARKS: s7f-u1-cr-three-interactions=3
// CRMARKS: s7f-u1-cr-web-change=3
// CRMARKS: s7f-u1-cr-energy-flow=3
// CRMARKS: s7f-u1-cr-recycling=2
// CRMARKS: s7f-u1-cr-succession-compare=2
// CRMARKS: s7f-u1-cr-web-interpret=3
// CRMARKS: s7f-u1-cr-silviculture=2
// CRMARKS: s7f-u1-cr-harvest-decision=3
// CRMARKS: s7f-u1-cr-boreal-example=3
// CRMARKS: s7f-u1-cr-habitat-defence=3
// CRMARKS: s7f-u1-cr-design-experiment=4
// CRMARKS: s7f-u1-cr-data-display=3
// CRMARKS: s7f-u1-cr-defend-position=3
// CRMARKS: s7f-u1-cr-succession-stages=2
// CRMARKS: s7f-u1-cr-succession-signs=3
// CRMARKS: s7f-u1-cr-chaine-effets=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: s7f-u1-factor-classify=2
// CRMARKS: s7f-u1-tolerance-curve=3
// CRMARKS: s7f-u1-interaction-classify=2
// CRMARKS: s7f-u1-pond-interactions=3
// CRMARKS: s7f-u1-biotic-abiotic-explore=2
// CRMARKS: s7f-u1-biotic-abiotic-effect=3
// CRMARKS: s7f-u1-symbiosis-define=2
// CRMARKS: s7f-u1-symbiosis-types=2
// CRMARKS: s7f-u1-symbiosis-scenarios=3
// CRMARKS: s7f-u1-role-identify=2
// CRMARKS: s7f-u1-consumer-types=2
// CRMARKS: s7f-u1-niche-reason=3
// CRMARKS: s7f-u1-classify-set=2
// CRMARKS: s7f-u1-classify-set-hard=2
// CRMARKS: s7f-u1-ecosystem-infer=3
// CRMARKS: s7f-u1-energy-loss=2
// CRMARKS: s7f-u1-web-removal=4
// CRMARKS: s7f-u1-chain-order=2
// CRMARKS: s7f-u1-energy-transfer=3
// CRMARKS: s7f-u1-nutrient-cycle=2
// CRMARKS: s7f-u1-succession-types=3
// CRMARKS: s7f-u1-term-context=2
// CRMARKS: s7f-u1-organization-set=3
// CRMARKS: s7f-u1-web-chains=3
// CRMARKS: s7f-u1-web-predict=4
// CRMARKS: s7f-u1-harvest-knowledge=4
// CRMARKS: s7f-u1-boreal-practice=2
// CRMARKS: s7f-u1-boreal-effects=3
// CRMARKS: s7f-u1-career-scenario=3
// CRMARKS: s7f-u1-habitat-influences=2
// CRMARKS: s7f-u1-habitat-tradeoffs=3
// CRMARKS: s7f-u1-groups-interest=3
// CRMARKS: s7f-u1-instrument-choose=2
// CRMARKS: s7f-u1-record-format=3
// CRMARKS: s7f-u1-record-plan=4
// CRMARKS: s7f-u1-communicate-format=2
// CRMARKS: s7f-u1-communicate-judge=3
// CRMARKS: s7f-u1-evaluate-next-step=4
// CRMARKS: s7f-u1-key-work=3
// CRMARKS: s7f-u1-key-work-2=3
// CRMARKS: s7f-u1-key-choose=3
// CRMARKS: s7f-u1-variables-identify=2
// CRMARKS: s7f-u1-design-controls=3
// CRMARKS: s7f-u1-table-choose=2
// CRMARKS: s7f-u1-graph-interpret=4
// CRMARKS: s7f-u1-future-predict=3
// CRMARKS: s7f-u1-future-predict-2=4
// CRMARKS: s7f-u1-succession-order=2
// CRMARKS: s7f-u1-interaction-classer=3
// CRMARKS: s7f-u1-interaction-precise=3
// CRMARKS: s7f-u1-energie-reseau=3
// CRMARKS: s7f-u1-pyramide-calcul=3
// CRMARKS: s7f-u1-recyclage-scenario=3
// CRMARKS: s7f-u1-succession-signes-id=2
// CRMARKS: s7f-u1-succession-signes-suite=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: s7f-u1-factor-classify=a
// BIMODAL: s7f-u1-tolerance-curve=a
// BIMODAL: s7f-u1-interaction-classify=a
// BIMODAL: s7f-u1-pond-interactions=a
// BIMODAL: s7f-u1-biotic-abiotic-explore=b
// BIMODAL: s7f-u1-biotic-abiotic-effect=b
// BIMODAL: s7f-u1-symbiosis-define=b
// BIMODAL: s7f-u1-symbiosis-types=b
// BIMODAL: s7f-u1-symbiosis-scenarios=b
// BIMODAL: s7f-u1-role-identify=a
// BIMODAL: s7f-u1-consumer-types=a
// BIMODAL: s7f-u1-niche-reason=b
// BIMODAL: s7f-u1-classify-set=a
// BIMODAL: s7f-u1-classify-set-hard=b
// BIMODAL: s7f-u1-ecosystem-infer=b
// BIMODAL: s7f-u1-energy-loss=b
// BIMODAL: s7f-u1-web-removal=b
// BIMODAL: s7f-u1-chain-order=b
// BIMODAL: s7f-u1-energy-transfer=a
// BIMODAL: s7f-u1-nutrient-cycle=b
// BIMODAL: s7f-u1-succession-types=b
// BIMODAL: s7f-u1-term-context=b
// BIMODAL: s7f-u1-organization-set=b
// BIMODAL: s7f-u1-web-chains=b
// BIMODAL: s7f-u1-web-predict=b
// BIMODAL: s7f-u1-harvest-knowledge=b
// BIMODAL: s7f-u1-boreal-practice=b
// BIMODAL: s7f-u1-boreal-effects=b
// BIMODAL: s7f-u1-career-scenario=a
// BIMODAL: s7f-u1-habitat-influences=b
// BIMODAL: s7f-u1-habitat-tradeoffs=b
// BIMODAL: s7f-u1-groups-interest=b
// BIMODAL: s7f-u1-instrument-choose=b
// BIMODAL: s7f-u1-record-format=b
// BIMODAL: s7f-u1-record-plan=b
// BIMODAL: s7f-u1-communicate-format=b
// BIMODAL: s7f-u1-communicate-judge=b
// BIMODAL: s7f-u1-evaluate-next-step=b
// BIMODAL: s7f-u1-key-work=b
// BIMODAL: s7f-u1-key-work-2=b
// BIMODAL: s7f-u1-key-choose=b
// BIMODAL: s7f-u1-variables-identify=b
// BIMODAL: s7f-u1-design-controls=b
// BIMODAL: s7f-u1-table-choose=b
// BIMODAL: s7f-u1-graph-interpret=b
// BIMODAL: s7f-u1-future-predict=b
// BIMODAL: s7f-u1-future-predict-2=b
// BIMODAL: s7f-u1-succession-order=b
// BIMODAL: s7f-u1-interaction-classer=b
// BIMODAL: s7f-u1-interaction-precise=b
// BIMODAL: s7f-u1-energie-reseau=b
// BIMODAL: s7f-u1-pyramide-calcul=a
// BIMODAL: s7f-u1-recyclage-scenario=b
// BIMODAL: s7f-u1-succession-signes-id=b
// BIMODAL: s7f-u1-succession-signes-suite=b
// Sciences 7, Unité 1 : Les interactions au sein des écosystèmes
// (SC7.1.1 à SC7.3.13), banque construite le Nov 16, 2026.
// Existing tests and question banks were reviewed only to gauge the expected depth and range of treatment. All items in this bank were written new for this app.
// Honnêteté de couverture : SC7.3.5 (Travailler en collaboration avec des
// membres d'une équipe) est NONE pour ce format et ne porte aucune question,
// par choix, selon le précédent de l'indicateur anglais correspondant.
// Résidu CORE : les questions de SC7.3.3 évaluent le choix d'instruments, le
// format de consignation et le jugement sur un plan de consignation; elles
// n'évaluent pas la prise de mesures sur le terrain. Les questions de SC7.3.4
// évaluent le choix et le jugement d'un format de communication à l'écrit;
// elles n'évaluent pas la communication orale ni la production de la
// communication elle-même. Les questions de SC7.3.6 évaluent les connaissances
// sur l'évaluation des processus de groupe; elles n'évaluent pas l'évaluation
// de son propre groupe par l'élève. Les questions de SC7.3.8 évaluent la
// conception d'expériences; la réalisation est un travail de classe.
// Symbiose : contrairement à la banque anglaise, la symbiose est nommée et
// évaluée comme telle à SC7.1.4 (mutualisme, commensalisme, parasitisme),
// parce que le guide français la définit à cet endroit.

/* Données des réseaux alimentaires pour la famille F4 (les lettres suivent l'ordre des nœuds). */
var S7F_WEB_POND = {
  nodes: [
    { n: "Algues", x: 90, y: 340 }, { n: "Quenouille", x: 250, y: 350 },
    { n: "Puce d'eau", x: 130, y: 215 }, { n: "Escargot", x: 300, y: 225 },
    { n: "Méné", x: 330, y: 105 }, { n: "Libellule", x: 480, y: 235 },
    { n: "Grenouille", x: 500, y: 105 }, { n: "Héron", x: 610, y: 60 }
  ],
  links: [[0, 2], [0, 3], [1, 3], [2, 4], [2, 5], [4, 6], [4, 7], [5, 6], [6, 7]]
};
var S7F_WEB_FOREST = {
  nodes: [
    { n: "Herbe", x: 80, y: 340 }, { n: "Sapin baumier", x: 250, y: 350 },
    { n: "Lièvre", x: 140, y: 205 }, { n: "Écureuil", x: 330, y: 215 },
    { n: "Orignal", x: 480, y: 330 }, { n: "Martre", x: 470, y: 200 },
    { n: "Hibou", x: 560, y: 95 }, { n: "Lynx", x: 300, y: 80 }
  ],
  links: [[0, 2], [0, 4], [1, 4], [1, 3], [2, 7], [2, 6], [3, 5], [3, 6], [5, 7]]
};
var S7F_WEB_MEADOW = {
  nodes: [
    { n: "Herbe", x: 80, y: 340 }, { n: "Trèfle", x: 240, y: 350 },
    { n: "Sauterelle", x: 150, y: 210 }, { n: "Souris", x: 330, y: 225 },
    { n: "Abeille", x: 430, y: 330 }, { n: "Grenouille", x: 460, y: 200 },
    { n: "Serpent", x: 540, y: 95 }, { n: "Faucon", x: 330, y: 75 }
  ],
  links: [[0, 2], [0, 3], [1, 2], [1, 4], [2, 5], [2, 3], [5, 6], [3, 6], [3, 7], [6, 7]]
};
function s7fWebQ(web) { return s7fWebSVG(web.nodes, web.links); }

/* ---------- SC7.1.1 Facteurs biotiques et abiotiques ---------- */
E("s7f-u1-factor-classify", 1, ["SC7.1.1"], 1, "var", varset([
  function () {
    return mcq("Une élève énumère les éléments d’une tourbière : mousse de sphaigne, mouches noires, sarracénies et eau acide. Quel élément est un facteur abiotique?", "L’eau acide de la tourbière", ["La mousse de sphaigne verte", "Les mouches noires actives", "Les sarracénies en fleurs"], "Les facteurs abiotiques sont les éléments non vivants d’un écosystème. L’eau acide est non vivante, tandis que la mousse, les mouches et les sarracénies sont des organismes vivants, donc des facteurs biotiques.", {});
  },
  function () {
    return mcq("Un élève énumère les éléments d’un rivage rocheux : varech, balanes, goélands et embruns salés. Quel élément est un facteur abiotique?", "Les embruns salés du rivage", ["Le varech brun des rochers", "Les balanes fixées aux roches", "Les goélands sur les falaises"], "Les embruns salés sont non vivants : c’est un facteur abiotique. Le varech, les balanes et les goélands sont vivants, donc ce sont des facteurs biotiques.", {});
  }
]), ["Biotique veut dire vivant. Élimine d’abord tout élément qui est vivant.", "Un seul élément de la liste n’est pas vivant. C’est le facteur abiotique."]);
E("s7f-u1-factor-local", 1, ["SC7.1.1"], 1, "var", varset([
  function () {
    return mcq("Lequel des éléments suivants est un facteur abiotique dans un écosystème de landes de Terre-Neuve-et-Labrador?", "Un vent fort et desséchant", ["Des caribous qui broutent le lichen", "Des plants de plaquebière étalés", "Des lièvres arctiques au crépuscule"], "Le vent est non vivant : c’est un facteur abiotique. Les caribous, les plants et les lièvres sont des organismes vivants, donc des facteurs biotiques.", {});
  },
  function () {
    return mcq("Lequel des éléments suivants est un facteur biotique dans un écosystème d’étang?", "Des marcheurs d’eau sur la surface", ["La lumière du soleil dans l’eau peu profonde", "Le gravier au fond de l’étang", "La pluie qui alimente l’étang"], "Les marcheurs d’eau sont des insectes vivants : c’est un facteur biotique. La lumière, le gravier et la pluie sont non vivants, donc abiotiques.", {});
  }
]), ["Classe d’abord chaque choix : vivant ou non vivant.", "La question demande un seul type; trois choix sont de l’autre type."]);
E("s7f-u1-tolerance-curve", 1, ["SC7.1.1"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre comment la santé d’une population d’ombles de fontaine varie selon la température de l’eau. Entre quelles températures la population est-elle en meilleure santé?", "Entre 10 °C et 16 °C", ["Entre 4 °C et 10 °C", "Entre 16 °C et 22 °C", "Entre 4 °C et 22 °C"], "La partie supérieure et plate de la courbe est l’intervalle optimal, où la population est en meilleure santé : de 10 °C à 16 °C. À l’extérieur, la courbe descend dans l’intervalle de tolérance, puis vers l’intervalle d’échec à chaque extrémité.", {}); q.figure = s7fTolCurveSVG({ lo: 4, optLo: 10, optHi: 16, hi: 22 }); return q;
  },
  function () {
    var q = mcq("Le graphique montre comment la santé d’une population de capelans varie selon la température de l’eau. À quelle température la population survit-elle, mais subit-elle le plus grand stress?", "À 19 °C, près de la limite chaude", ["À 12 °C, au centre de l’intervalle optimal", "À 8 °C, bien à l’intérieur de la tolérance", "À 15 °C, juste au-dessus de l’optimal"], "Le stress est le plus grand près des extrémités de l’intervalle de tolérance, où la courbe est tombée près de l’échec, mais où la population survit encore. À 19 °C, la courbe est basse sans avoir atteint le point d’échec.", {}); q.figure = s7fTolCurveSVG({ lo: 2, optLo: 9, optHi: 14, hi: 20 }); return q;
  }
]), ["Repère d’abord le sommet plat de la courbe; c’est là que la population se porte le mieux.", "Les extrémités de la courbe forment l’intervalle d’échec. Juste à l’intérieur se trouve la partie de tolérance où le stress est élevé."]);
E("s7f-u1-cr-factor-effect", 1, ["SC7.1.1"], 2, "var", varset([
  function () {
    return textq("Le niveau d’eau d’un étang baisse pendant un long été sec, et les bords peu profonds s’assèchent complètement. (a) Nomme le facteur abiotique qui a changé. (b) Explique un effet que ce changement pourrait avoir sur les organismes de l’étang. (2 points)", ["le facteur abiotique est l’eau (niveau ou quantité d’eau)", "perte d’habitat peu profond", "les œufs pondus dans les parties peu profondes s’assèchent", "l’eau restante se réchauffe et contient moins d’oxygène"], "<b>Réponse modèle :</b> (a) Le facteur abiotique est l’eau : la quantité d’eau dans l’étang a diminué. (b) Par exemple, les grenouilles et les insectes qui pondent leurs œufs dans les bords peu profonds perdent leur habitat de reproduction quand ces bords s’assèchent, donc moins de jeunes survivent; ou encore, le plus petit volume d’eau se réchauffe et contient moins d’oxygène dissous, ce qui stresse les poissons.<br><br><b>Points d’attribution :</b> 1 point pour avoir nommé l’eau (quantité ou niveau) comme facteur abiotique. 1 point pour un effet sur les organismes, expliqué comme une conséquence du changement.", {});
  },
  function () {
    return textq("On coupe un groupe d’épinettes près d’un jardin scolaire, si bien qu’une parcelle à l’ombre toute la journée est maintenant en plein soleil. (a) Nomme le facteur abiotique qui a changé pour les plantes de la parcelle. (b) Explique un effet que ce changement pourrait avoir sur ces plantes. (2 points)", ["le facteur abiotique est la lumière du soleil (intensité lumineuse)", "les plantes d’ombre sont stressées ou dépérissent", "les plantes de soleil poussent plus vite", "le sol s’assèche plus vite"], "<b>Réponse modèle :</b> (a) Le facteur abiotique est la lumière du soleil : la parcelle reçoit maintenant beaucoup plus de lumière. (b) Par exemple, les plantes adaptées à l’ombre peuvent être stressées et dépérir, tandis que les plantes de soleil poussent plus vite grâce à la lumière supplémentaire pour la photosynthèse; ou encore, le sol exposé s’assèche plus rapidement, donc les plantes manquent d’eau.<br><br><b>Points d’attribution :</b> 1 point pour avoir nommé la lumière du soleil comme facteur abiotique. 1 point pour un effet sur les plantes, expliqué comme une conséquence du changement.", {});
  }
]), ["Sépare d’abord les éléments vivants de l’élément non vivant qui a changé.", "Pour la partie (b), suis la chaîne : le changement modifie une condition, et cette condition compte pour un organisme."]);

/* ---------- SC7.1.2 Interactions entre les facteurs ---------- */
E("s7f-u1-interaction-classify", 1, ["SC7.1.2"], 1, "var", varset([
  function () {
    return mcq("Dans un écosystème local, les vers de terre creusent des tunnels dans le sol et y laissent entrer l’air. C’est un exemple", "d’une interaction biotique-abiotique", ["d’une interaction abiotique-abiotique", "d’une interaction biotique-biotique", "d’un changement qui n’est pas une interaction"], "Classe l’interaction selon les deux facteurs en cause. Le ver de terre est vivant (biotique) et le sol et l’air sont non vivants (abiotiques) : c’est donc une interaction biotique-abiotique.", {});
  },
  function () {
    return mcq("Dans un écosystème local, la lumière du soleil réchauffe la surface d’un lac au printemps. C’est un exemple", "d’une interaction abiotique-abiotique", ["d’une interaction biotique-abiotique", "d’une interaction biotique-biotique", "d’un changement qui n’est pas une interaction"], "La lumière du soleil et l’eau du lac sont toutes les deux non vivantes : c’est une interaction abiotique-abiotique. Nomme toujours chaque facteur avant de décider s’il est vivant.", {});
  },
  function () {
    return mcq("Dans un écosystème local, un lynx chasse un lièvre d’Amérique dans la neige. C’est un exemple", "d’une interaction biotique-biotique", ["d’une interaction biotique-abiotique", "d’une interaction abiotique-abiotique", "d’un changement qui n’est pas une interaction"], "Le lynx et le lièvre sont tous les deux des organismes vivants : c’est une interaction biotique-biotique.", {});
  }
]), ["Nomme les deux facteurs de l’exemple avant de choisir.", "Pour chaque facteur, demande-toi : est-il vivant (biotique) ou non vivant (abiotique)?"]);
E("s7f-u1-pond-interactions", 1, ["SC7.1.2"], 2, "var", varset([
  function () {
    var q = mcq("Dans le schéma de l’étang, quel numéro d’appel montre une interaction abiotique-abiotique?", "L’appel 1, le soleil sur l’eau", ["L’appel 3, l’oiseau dans l’arbre", "L’appel 4, le poisson et l’insecte", "L’appel 5, les racines dans l’eau"], "L’appel 1 montre la lumière du soleil qui réchauffe la surface de l’étang : la lumière et l’eau sont non vivantes, donc l’interaction est abiotique-abiotique. L’appel 3 réunit deux êtres vivants, l’appel 4 aussi, et l’appel 5 réunit une plante vivante et l’eau.", {}); q.figure = S7F_POND_SVG; return q;
  },
  function () {
    var q = mcq("Dans le schéma de l’étang, quel numéro d’appel montre une interaction biotique-abiotique?", "L’appel 5, les racines dans l’eau", ["L’appel 2, la pluie sur l’étang", "L’appel 3, l’oiseau dans l’arbre", "L’appel 4, le poisson et l’insecte"], "L’appel 5 montre les racines de quenouilles qui absorbent l’eau : une plante vivante interagit avec l’eau non vivante, donc c’est une interaction biotique-abiotique. L’appel 2 ne réunit que des éléments non vivants, et les appels 3 et 4 réunissent deux êtres vivants chacun.", {}); q.figure = S7F_POND_SVG; return q;
  }
]), ["Examine les appels un à la fois et nomme les deux facteurs à chacun.", "Un facteur vivant et un facteur non vivant donnent une interaction biotique-abiotique."]);
E("s7f-u1-cr-three-interactions", 1, ["SC7.1.2"], 2, "var", varset([
  function () {
    return textq("Choisis un écosystème local que tu connais (un étang, une forêt, une tourbière ou ta cour d’école). Donne UN exemple de chaque type d’interaction dans cet écosystème : biotique-abiotique, abiotique-abiotique et biotique-biotique. Étiquette chaque exemple avec son type. (3 points)", ["trois exemples correctement étiquetés, un de chaque type, dans un même écosystème nommé", "grenouille sur une roche chaude (biotique-abiotique)", "vent qui ride l’eau (abiotique-abiotique)", "héron qui attrape un méné (biotique-biotique)"], "<b>Réponse modèle :</b> Pour un étang : biotique-abiotique : une grenouille se tient sur une roche réchauffée par le soleil et prend la chaleur de la roche et de la lumière, qui sont non vivantes. Abiotique-abiotique : le vent souffle sur l’étang et soulève des rides à la surface de l’eau; les deux facteurs sont non vivants. Biotique-biotique : un héron attrape et mange un méné; deux organismes vivants interagissent. Tout écosystème bien connu convient, pourvu que chaque exemple réunisse vraiment les deux sortes de facteurs que son étiquette annonce.<br><br><b>Points d’attribution :</b> 1 point pour un véritable exemple biotique-abiotique, correctement étiqueté. 1 point pour un véritable exemple abiotique-abiotique, correctement étiqueté. 1 point pour un véritable exemple biotique-biotique, correctement étiqueté.", {});
  }
]), ["Choisis un seul écosystème et reste dans celui-ci pour les trois exemples.", "Pour chaque exemple, nomme les deux facteurs à voix haute et étiquette chacun : vivant ou non vivant."]);

/* ---------- SC7.1.3 Interaction biotique-abiotique exploree ---------- */
E("s7f-u1-biotic-abiotic-explore", 1, ["SC7.1.3"], 1, "var", varset([
  function () {
    return mcq("Une grenouille passe la matinée assise sur une roche plate au bord d’un étang, puis retourne à l’eau. Quelle interaction entre un facteur biotique et un facteur abiotique est décrite ici?", "La grenouille prend la chaleur de la roche réchauffée par le soleil", ["La grenouille chasse les insectes qui volent au-dessus de l’étang", "La grenouille pond ses œufs parmi les quenouilles du bord", "La grenouille échappe à un héron en plongeant dans l’eau"], "La grenouille est vivante (biotique) et la roche réchauffée par le soleil est non vivante (abiotique) : leur interaction est biotique-abiotique. Dans les autres choix, les deux facteurs en cause sont vivants.", {});
  },
  function () {
    return mcq("Les racines d’une quenouille absorbent l’eau et les nutriments du fond boueux d’un étang. Cette interaction réunit", "une plante vivante et des éléments non vivants du milieu", ["deux plantes vivantes qui se font concurrence pour l’espace", "deux animaux vivants qui partagent le même habitat calme", "deux éléments non vivants qui se mélangent dans l’étang"], "La quenouille est vivante, tandis que l’eau, la boue et les nutriments dissous sont non vivants : c’est une interaction entre un facteur biotique et des facteurs abiotiques.", {});
  }
]), ["Repère le facteur vivant, puis le facteur non vivant avec lequel il interagit.", "Si les deux facteurs sont vivants, ce n’est pas le type d’interaction demandé."]);
E("s7f-u1-biotic-abiotic-effect", 1, ["SC7.1.3"], 2, "var", varset([
  function () {
    return mcq("Dans une tourbière, l’eau acide ralentit la décomposition, si bien que la matière végétale morte s’accumule au lieu de pourrir. Quel énoncé décrit le mieux cette interaction?", "Un facteur abiotique, l’acidité de l’eau, limite l’activité des décomposeurs vivants", ["Un facteur biotique, la mousse vivante, rend l’eau de la tourbière plus acide", "Deux facteurs abiotiques, l’eau et l’acidité, se combinent sans effet sur le vivant", "Deux facteurs biotiques, les plantes et l’eau, échangent des nutriments dissous"], "L’acidité est une propriété non vivante de l’eau (abiotique), et elle agit sur des organismes vivants, les décomposeurs : c’est une interaction biotique-abiotique dont l’effet est de ralentir la décomposition.", {});
  },
  function () {
    return mcq("Après un hiver très enneigé, la fonte tardive garde un pré froid et détrempé, et les fleurs y fleurissent deux semaines plus tard que d’habitude. Quel énoncé décrit le mieux cette interaction?", "Des facteurs abiotiques, la neige et le froid, retardent la croissance des plantes vivantes", ["Des facteurs biotiques, les fleurs vivantes, font fondre la neige du pré plus tard", "Deux facteurs biotiques, les fleurs et la neige, se disputent la lumière du soleil", "Deux facteurs abiotiques, les fleurs et le froid, changent la date de la fonte"], "La neige, l’eau de fonte et le froid sont non vivants (abiotiques), et ils agissent sur les plantes vivantes : c’est une interaction biotique-abiotique qui retarde la floraison.", {});
  }
]), ["Demande-toi dans quel sens va l’effet : quel facteur agit, et quel facteur le subit?", "Le facteur qui agit ici est non vivant; celui qui est touché est vivant."]);

/* ---------- SC7.1.4 Definir la symbiose ---------- */
E("s7f-u1-symbiosis-define", 1, ["SC7.1.4"], 1, "var", varset([
  function () {
    return mcq("Quelle est la meilleure définition de la symbiose?", "Une relation étroite et durable entre deux organismes d’espèces différentes", ["Une relation passagère entre deux organismes qui se rencontrent une seule fois", "Une relation de chasse entre un prédateur et la proie qu’il mange rapidement", "Une relation entre les membres d’une même espèce qui vivent en groupe"], "La symbiose est une relation étroite qui dure dans le temps entre deux organismes d’espèces différentes. Elle comprend le mutualisme, le commensalisme et le parasitisme.", {});
  },
  function () {
    return mcq("Deux organismes vivent en contact étroit pendant presque toute leur vie, et l’un d’eux au moins en retire un avantage. Cette relation est", "une symbiose entre les deux organismes", ["une concurrence entre les deux organismes", "une prédation entre les deux organismes", "une décomposition entre les deux organismes"], "Un contact étroit et durable entre deux organismes d’espèces différentes, dont au moins un retire un avantage, est une symbiose.", {});
  }
]), ["Pense à la durée : la symbiose est une relation qui dure, pas une rencontre brève.", "Les trois types de symbiose sont le mutualisme, le commensalisme et le parasitisme."]);
E("s7f-u1-symbiosis-types", 1, ["SC7.1.4"], 1, "var", varset([
  function () {
    return mcq("Dans le mutualisme, que retire chaque organisme de la relation?", "Chaque organisme retire un avantage de la relation vécue ensemble", ["Un organisme retire un avantage et l’autre organisme est lésé", "Un organisme retire un avantage et l’autre n’est ni aidé ni lésé", "Aucun organisme ne retire d’avantage de la relation vécue"], "Dans le mutualisme, les deux organismes profitent de la relation. Quand un seul profite et que l’autre est lésé, c’est du parasitisme; quand un seul profite sans nuire à l’autre, c’est du commensalisme.", {});
  },
  function () {
    return mcq("Dans le parasitisme, que retire chaque organisme de la relation?", "Un organisme profite de la relation et l’autre organisme est lésé", ["Chaque organisme retire un avantage de la relation vécue ensemble", "Un organisme retire un avantage et l’autre n’est ni aidé ni lésé", "Aucun organisme ne retire d’avantage de la relation vécue"], "Dans le parasitisme, le parasite profite de la relation aux dépens de son hôte, qui est lésé. Si les deux profitaient, ce serait du mutualisme.", {});
  }
]), ["Pour chaque type, demande-toi : qui profite, et qui est lésé?", "Mutualisme : les deux profitent. Parasitisme : un profite, l’autre est lésé."]);
E("s7f-u1-symbiosis-scenarios", 1, ["SC7.1.4"], 2, "var", varset([
  function () {
    return mcq("Une baleine transporte des balanes fixées à sa peau. Les balanes atteignent ainsi des eaux riches en nourriture; la baleine n’est ni aidée ni lésée. De quel type de symbiose s’agit-il?", "Le commensalisme, car un organisme profite sans nuire à l’autre", ["Le mutualisme, car les deux organismes profitent de la relation", "Le parasitisme, car un organisme profite aux dépens de l’autre", "Le commensalisme, car les deux organismes sont lésés ensemble"], "Les balanes profitent du transport et la baleine n’est ni aidée ni lésée : c’est du commensalisme. Le type se décide par l’effet sur chaque partenaire.", {});
  },
  function () {
    return mcq("Une puce vit sur un chien et se nourrit de son sang. Le chien perd du sang et souffre de démangeaisons. De quel type de symbiose s’agit-il?", "Le parasitisme, car la puce profite aux dépens du chien lésé", ["Le mutualisme, car les deux organismes profitent de la relation", "Le commensalisme, car la puce profite sans nuire à son hôte", "Le parasitisme, car le chien profite aux dépens de la puce"], "La puce (le parasite) profite de la relation et le chien (l’hôte) est lésé : c’est du parasitisme.", {});
  },
  function () {
    return mcq("Les abeilles recueillent le nectar des fleurs de trèfle, et le pollen collé à leur corps atteint d’autres fleurs. De quel type de symbiose s’agit-il?", "Le mutualisme, car les abeilles et le trèfle profitent tous les deux", ["Le commensalisme, car les abeilles profitent sans effet sur le trèfle", "Le parasitisme, car les abeilles profitent aux dépens du trèfle lésé", "Le mutualisme, car le trèfle profite seul de la visite des abeilles"], "Les abeilles obtiennent de la nourriture et le trèfle est pollinisé : les deux partenaires profitent, donc c’est du mutualisme.", {});
  }
]), ["Pour chaque partenaire, décide : aidé, lésé, ou ni l’un ni l’autre?", "La combinaison des deux effets donne le type de symbiose."]);

/* ---------- SC7.1.5 Roles des producteurs, consommateurs et decomposeurs ---------- */
E("s7f-u1-role-identify", 1, ["SC7.1.5"], 1, "var", varset([
  function () {
    return mcq("Dans un écosystème de pré, quel organisme joue le rôle de producteur?", "L’herbe qui fabrique sa nourriture par photosynthèse", ["Le campagnol qui mange les graines et les tiges d’herbe", "Le champignon qui décompose l’herbe morte au sol", "Le faucon qui chasse les campagnols au-dessus du pré"], "Les producteurs fabriquent leur propre nourriture par photosynthèse : c’est l’herbe. Le campagnol et le faucon sont des consommateurs, et le champignon est un décomposeur.", {});
  },
  function () {
    return mcq("Dans un écosystème forestier, quel organisme joue le rôle de décomposeur?", "Les bactéries qui décomposent une souche en décomposition", ["L’épinette qui fabrique sa nourriture par photosynthèse", "L’écureuil roux qui mange les graines des cônes d’épinette", "La martre qui chasse les écureuils entre les arbres"], "Les décomposeurs décomposent la matière morte et en libèrent les nutriments : ce sont les bactéries de la souche. L’épinette est un producteur, et l’écureuil et la martre sont des consommateurs.", {});
  }
]), ["Demande-toi comment chaque organisme obtient sa nourriture.", "Producteur : il la fabrique. Consommateur : il mange. Décomposeur : il décompose la matière morte."]);
E("s7f-u1-consumer-types", 1, ["SC7.1.5"], 1, "var", varset([
  function () {
    return mcq("Un lièvre d’Amérique mange des brindilles et de l’écorce pendant l’hiver. Le lièvre est", "un consommateur qui se nourrit de plantes", ["un producteur qui fabrique sa propre nourriture", "un décomposeur qui décompose la matière morte", "un consommateur qui se nourrit d’autres animaux"], "Le lièvre mange des plantes : c’est un consommateur (un herbivore). Il ne fabrique pas sa nourriture et il ne décompose pas la matière morte.", {});
  },
  function () {
    return mcq("Un vison chasse des campagnols et des poissons près d’un ruisseau. Le vison est", "un consommateur qui se nourrit d’autres animaux", ["un consommateur qui se nourrit seulement de plantes", "un producteur qui fabrique sa propre nourriture", "un décomposeur qui décompose la matière morte"], "Le vison mange d’autres animaux : c’est un consommateur (un carnivore).", {});
  }
]), ["Regarde le menu : plantes, animaux, ou matière morte?", "Le rôle suit la source de nourriture de l’organisme."]);
E("s7f-u1-niche-reason", 1, ["SC7.1.5"], 2, "var", varset([
  function () {
    return mcq("Pourquoi les décomposeurs sont-ils essentiels au rôle des producteurs dans un écosystème?", "Ils libèrent les nutriments de la matière morte, que les producteurs absorbent ensuite", ["Ils fabriquent la nourriture que les producteurs utilisent directement pour grandir", "Ils mangent les consommateurs qui, autrement, mangeraient tous les producteurs", "Ils fournissent l’oxygène que les producteurs utilisent pour la photosynthèse"], "Les décomposeurs décomposent les organismes morts et les déchets, et libèrent leurs nutriments dans le sol. Les producteurs absorbent ces nutriments pour grandir : sans décomposeurs, les nutriments resteraient enfermés dans la matière morte.", {});
  },
  function () {
    return mcq("Un étang contient des algues, des ménés et des bactéries sur les plantes mortes du fond. Quel énoncé décrit correctement les rôles dans cet étang?", "Les algues produisent, les ménés consomment et les bactéries décomposent la matière", ["Les algues consomment, les ménés décomposent et les bactéries produisent la matière", "Les algues décomposent, les ménés produisent et les bactéries consomment la matière", "Les algues produisent, les ménés décomposent et les bactéries consomment la matière"], "Les algues fabriquent leur nourriture par photosynthèse (producteurs), les ménés mangent d’autres organismes (consommateurs), et les bactéries décomposent la matière morte (décomposeurs).", {});
  }
]), ["Suis les nutriments : où vont-ils quand un organisme meurt?", "Chaque rôle se définit par la façon dont l’organisme obtient matière et énergie."]);

/* ---------- SC7.1.6 Classer les organismes ---------- */
E("s7f-u1-classify-set", 1, ["SC7.1.6"], 1, "var", varset([
  function () {
    return mcq("Classe ces organismes d’un marais : quenouille, canard colvert, champignon, héron. Lequel est le décomposeur du groupe?", "Le champignon qui pousse sur le bois mort du marais", ["La quenouille qui pousse au bord de l’eau du marais", "Le canard colvert qui mange les graines du marais", "Le héron qui attrape les poissons dans le marais"], "Le champignon décompose la matière morte : c’est le décomposeur. La quenouille est un producteur, et le canard et le héron sont des consommateurs.", {});
  },
  function () {
    return mcq("Classe ces organismes d’une forêt : sapin baumier, lièvre, moisissure, renard. Lequel est le producteur du groupe?", "Le sapin baumier qui pousse dans la forêt claire", ["Le lièvre qui broute les plantes basses de la forêt", "La moisissure qui pousse sur une bûche morte", "Le renard qui chasse les petits mammifères"], "Le sapin fabrique sa nourriture par photosynthèse : c’est le producteur. Le lièvre et le renard sont des consommateurs, et la moisissure est un décomposeur.", {});
  }
]), ["Classe les quatre organismes un par un avant de répondre.", "Un seul des quatre décompose la matière morte (ou fabrique sa nourriture, selon la question)."]);
E("s7f-u1-classify-set-hard", 1, ["SC7.1.6"], 1, "var", varset([
  function () {
    return mcq("Une sarracénie attire des insectes dans ses feuilles en forme de pichet et les digère. Comment faut-il classer la sarracénie?", "Comme un producteur qui obtient un supplément de nutriments des insectes", ["Comme un consommateur qui obtient toute son énergie des insectes mangés", "Comme un décomposeur qui obtient son énergie de la matière morte digérée", "Comme un consommateur qui obtient ses nutriments sans faire de photosynthèse"], "La sarracénie fait la photosynthèse comme les autres plantes vertes : c’est un producteur. Les insectes digérés lui fournissent des nutriments (surtout de l’azote) qui manquent dans le sol de la tourbière, et non son énergie.", {});
  },
  function () {
    return mcq("Le gui est une plante verte qui pousse sur les branches d’un arbre et absorbe l’eau et les nutriments de son hôte, tout en faisant un peu de photosynthèse. Comment faut-il classer le gui?", "Comme un producteur qui vole des nutriments à un autre producteur vivant", ["Comme un décomposeur qui se nourrit de l’écorce morte de l’arbre hôte", "Comme un consommateur qui mange l’arbre hôte morceau par morceau", "Comme un producteur qui n’a aucun lien avec l’arbre sur lequel il pousse"], "Le gui est vert et fait la photosynthèse : il reste un producteur, même s’il prend l’eau et les nutriments de l’arbre hôte vivant.", {});
  }
]), ["Demande-toi d’abord si l’organisme fait la photosynthèse.", "Un cas inhabituel ne change pas la règle de base du classement."]);
E("s7f-u1-ecosystem-infer", 1, ["SC7.1.6"], 2, "var", varset([
  function () {
    return mcq("On retire tous les décomposeurs d’un écosystème forestier, mais les producteurs et les consommateurs restent. Quelle conséquence apparaîtrait en premier?", "La litière morte s’accumulerait et les nutriments resteraient enfermés dedans", ["Les producteurs cesseraient de faire la photosynthèse dès la première saison", "Les consommateurs cesseraient de manger et mourraient en quelques jours", "Le sol deviendrait plus riche en nutriments dès la première année"], "Sans décomposeurs, les feuilles mortes et les organismes morts ne sont plus décomposés : la litière s’accumule et ses nutriments ne retournent pas au sol pour les producteurs.", {});
  },
  function () {
    return mcq("Un jardin reçoit chaque automne une épaisse couche de compost riche en matière décomposée. Pourquoi les plantes du jardin poussent-elles mieux?", "Le compost rend au sol les nutriments libérés par les décomposeurs du tas", ["Le compost ajoute des consommateurs qui mangent les insectes nuisibles du sol", "Le compost remplace la lumière du soleil dont les plantes ont moins besoin", "Le compost empêche complètement les producteurs de perdre leurs nutriments"], "Le travail des décomposeurs dans le compost libère les nutriments de la matière morte; versés au sol du jardin, ces nutriments sont absorbés par les producteurs, qui poussent mieux.", {});
  }
]), ["Suis le trajet des nutriments quand un maillon du classement disparaît.", "Le classement n’est pas qu’une étiquette : chaque rôle fait un travail dans l’écosystème."]);

/* ---------- SC7.1.7 Energie dans le reseau alimentaire ---------- */
E("s7f-u1-energy-loss", 1, ["SC7.1.7"], 1, "var", varset([
  function () {
    return mcq("Dans un réseau alimentaire, qu’arrive-t-il à la plus grande partie de l’énergie à chaque transfert d’un organisme à celui qui le mange?", "Elle est perdue sous forme de chaleur pendant les activités de l’organisme", ["Elle est emmagasinée entière dans le corps de l’organisme qui le mange", "Elle retourne directement au soleil pour être utilisée une autre fois", "Elle est transformée en nutriments que les décomposeurs utilisent"], "À chaque transfert, la plus grande partie de l’énergie sert aux activités de l’organisme (bouger, garder sa chaleur, grandir) et se perd sous forme de chaleur. Seule une petite partie devient la chair que le mangeur suivant peut utiliser.", {});
  },
  function () {
    return mcq("Pourquoi un réseau alimentaire compte-t-il beaucoup plus de producteurs que de grands prédateurs?", "Parce que l’énergie se perd à chaque transfert, il en reste peu pour les prédateurs", ["Parce que les prédateurs fabriquent leur propre nourriture à partir du soleil", "Parce que les producteurs mangent les prédateurs et gardent leur population basse", "Parce que l’énergie augmente à chaque transfert vers les grands prédateurs"], "L’énergie diminue à chaque maillon, car elle se perd en chaleur. Au sommet, il reste peu d’énergie, ce qui ne peut nourrir que quelques grands prédateurs.", {});
  }
]), ["L’énergie ne se recycle pas comme la matière; elle traverse le réseau une seule fois.", "Pense à ce que l’organisme fait de l’énergie avant d’être mangé."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is read off the web's arrows: the removed species' predators lose a prey. The taught direct-link reading of a food web applied to the figure. Level 2 boundary.
// LEVELBASIS: s7f-u1-web-removal=trace direct feeding links in a food web figure (SC7.1.7)
E("s7f-u1-web-removal", 1, ["SC7.1.7"], 2, "var", varset([
  function () {
    var q = mcq("Dans le réseau alimentaire de l’étang, que se passerait-il probablement si les ménés disparaissaient complètement?", "Les grenouilles et les hérons perdraient une proie et devraient se tourner vers d’autres aliments", ["Les puces d’eau disparaîtraient aussi, car les ménés sont leur seule nourriture connue", "Les algues cesseraient de pousser, car les ménés leur fournissent leurs nutriments", "Les libellules deviendraient les seuls prédateurs de tout le réseau de l’étang"], "Les ménés sont une proie des grenouilles et des hérons dans ce réseau : sans eux, ces prédateurs perdent une source de nourriture et doivent compter sur leurs autres proies. Les puces d’eau, elles, seraient libérées d’un prédateur, et non privées de nourriture.", {}); q.figure = s7fWebQ(S7F_WEB_POND); return q;
  },
  function () {
    var q = mcq("Dans le réseau alimentaire de la forêt, que se passerait-il probablement si les lièvres disparaissaient complètement?", "Les lynx et les hiboux perdraient une proie importante et leurs populations pourraient diminuer", ["Les épinettes et les sapins disparaîtraient, car les lièvres sont leurs pollinisateurs", "Les orignaux deviendraient la seule proie de tous les prédateurs de la forêt", "Les écureuils cesseraient de manger, car les lièvres leur préparent la nourriture"], "Le lièvre est une proie du lynx et du hibou dans ce réseau. Sa disparition enlève une source importante de nourriture à ces prédateurs, qui peuvent alors diminuer, même s’ils ont d’autres proies.", {}); q.figure = s7fWebQ(S7F_WEB_FOREST); return q;
  }
]), ["Suis les flèches qui partent de l’organisme retiré et celles qui y arrivent.", "La flèche pointe dans le sens du transfert d’énergie : de la proie vers le mangeur."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two changes traced through the pond web's arrows: the taught web-tracing routine applied to a stated change, and any two correctly traced changes earn the marks. Level 2 boundary.
// LEVELBASIS: s7f-u1-cr-web-change=trace a population change through a food web (SC7.1.7)
E("s7f-u1-cr-web-change", 1, ["SC7.1.7"], 2, "var", varset([
  function () {
    var q = textq("Dans le réseau alimentaire de l’étang, une maladie fait presque disparaître les grenouilles. Prédis DEUX changements qui pourraient suivre dans le réseau, et explique chacun par les liens du réseau. (3 points)", ["les libellules augmentent, car les grenouilles les mangeaient", "les hérons perdent une proie et mangent plus de ménés", "les ménés subissent plus de prédation de la part des hérons"], "<b>Réponse modèle :</b> Premier changement : les libellules peuvent augmenter, parce que les grenouilles qui les mangeaient ont presque disparu, donc moins de libellules sont capturées. Deuxième changement : les hérons perdent les grenouilles comme proie; ils chassent alors davantage les ménés, dont la population peut diminuer sous cette pression accrue. Chaque prédiction suit un lien précis du réseau : qui mange qui.<br><br><b>Points d’attribution :</b> 1 point pour le premier changement prédit. 1 point pour le deuxième changement prédit. 1 point pour avoir expliqué les deux changements par les liens d’alimentation du réseau.", {}); q.figure = s7fWebQ(S7F_WEB_POND); return q;
  }
]), ["Choisis deux organismes liés aux grenouilles dans le réseau : une proie et un prédateur.", "Chaque prédiction doit passer par un lien précis : qui mange qui."]);

/* ---------- SC7.1.8 Energie et pyramide ---------- */
E("s7f-u1-chain-order", 1, ["SC7.1.8"], 1, "var", varset([
  function () {
    var q = mcq("Quelle suite place une chaîne alimentaire d’étang dans le bon ordre, du producteur au consommateur du sommet?", "Algues, puis puce d’eau, puis méné, puis héron", ["Puce d’eau, puis algues, puis héron, puis méné", "Héron, puis méné, puis puce d’eau, puis algues", "Méné, puis héron, puis algues, puis puce d’eau"], "Une chaîne alimentaire commence par le producteur (les algues), suivi des consommateurs dans l’ordre où ils se mangent : la puce d’eau mange les algues, le méné mange la puce d’eau, et le héron mange le méné.", {}); q.figure = s7fChainSVG(["Algues", "Puce d’eau", "Méné", "Héron"], false); return q;
  },
  function () {
    var q = mcq("Quelle suite place une chaîne alimentaire de pré dans le bon ordre, du producteur au consommateur du sommet?", "Herbe, puis sauterelle, puis grenouille, puis serpent", ["Sauterelle, puis herbe, puis serpent, puis grenouille", "Serpent, puis grenouille, puis sauterelle, puis herbe", "Grenouille, puis serpent, puis herbe, puis sauterelle"], "La chaîne commence par le producteur (l’herbe), puis chaque consommateur mange le maillon précédent : la sauterelle mange l’herbe, la grenouille mange la sauterelle, et le serpent mange la grenouille.", {}); q.figure = s7fChainSVG(["Herbe", "Sauterelle", "Grenouille", "Serpent"], false); return q;
  }
]), ["Commence toujours par l’organisme qui fabrique sa nourriture.", "Chaque flèche va de l’organisme mangé vers l’organisme qui le mange."]);
E("s7f-u1-energy-transfer", 1, ["SC7.1.8"], 2, "var", varset([
  function () {
    return mcq("Dans la pyramide d’énergie d’une chaîne alimentaire, pourquoi chaque niveau est-il plus petit que celui du dessous?", "Parce qu’une grande partie de l’énergie se perd en chaleur à chaque transfert", ["Parce que les organismes du sommet fabriquent leur propre énergie au soleil", "Parce que l’énergie des niveaux du bas retourne entière au niveau du haut", "Parce que les organismes du bas mangent ceux qui se trouvent au-dessus d’eux"], "La pyramide rétrécit parce que l’énergie disponible diminue à chaque transfert : la plus grande partie sert aux activités de l’organisme et se perd en chaleur, donc il en reste moins pour le niveau suivant.", {});
  },
  function () {
    return mcq("Une chaîne alimentaire reçoit 10 000 unités d’énergie au niveau des producteurs. Environ combien d’unités restent-elles pour le troisième niveau de consommateurs?", "Environ 10 unités, car il reste à peu près un dixième à chaque transfert", ["Environ 1 000 unités, car il reste à peu près la moitié à chaque transfert", "Environ 5 000 unités, car l’énergie diminue très lentement dans la chaîne", "Environ 10 000 unités, car l’énergie se conserve entière dans la chaîne"], "À chaque transfert, seulement environ un dixième de l’énergie passe au niveau suivant : 10 000, puis 1 000, puis 100, puis environ 10 unités au troisième niveau de consommateurs.", {});
  }
]), ["La forme de la pyramide raconte l’histoire de l’énergie perdue.", "Compte les transferts : producteurs, puis trois niveaux de consommateurs."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written answer is the canonical energy loss account produced in the parts the stem names (source, transfer, loss as heat at each link). Recognition test.
// LEVELBASIS: s7f-u1-cr-energy-flow=produce the taught energy flow and loss account for a food chain (SC7.1.8)
E("s7f-u1-cr-energy-flow", 1, ["SC7.1.8"], 2, "var", varset([
  function () {
    return textq("Décris comment l’énergie est fournie à une chaîne alimentaire d’un pré et comment elle la traverse, des producteurs jusqu’au consommateur du sommet. Ton explication doit dire d’où vient l’énergie au départ et pourquoi elle diminue le long de la chaîne. (3 points)", ["l’énergie vient de la lumière du soleil, captée par les producteurs pendant la photosynthèse", "l’énergie passe de l’organisme mangé à celui qui le mange", "elle diminue parce qu’une grande partie se perd en chaleur à chaque transfert"], "<b>Réponse modèle :</b> L’énergie entre dans la chaîne par la lumière du soleil : les producteurs du pré, comme l’herbe, la captent pendant la photosynthèse et la transforment en nourriture. Quand un consommateur mange un autre organisme, l’énergie passe de l’organisme mangé à celui qui le mange, maillon par maillon, jusqu’au consommateur du sommet. À chaque transfert, la plus grande partie de l’énergie sert aux activités de l’organisme et se perd sous forme de chaleur; il n’en reste qu’environ un dixième pour le maillon suivant, donc l’énergie disponible diminue tout le long de la chaîne.<br><br><b>Points d’attribution :</b> 1 point pour la source d’énergie (la lumière du soleil captée par les producteurs). 1 point pour le transfert d’un organisme à celui qui le mange, jusqu’au sommet. 1 point pour la diminution de l’énergie, expliquée par les pertes en chaleur à chaque transfert.", {});
  }
]), ["Commence par la source : qui capte l’énergie le premier, et comment?", "Termine par les pertes : où va l’énergie qui n’atteint pas le sommet?"]);

/* ---------- SC7.1.9 Recyclage de la matiere ---------- */
E("s7f-u1-decomposer-role", 1, ["SC7.1.9"], 1, "var", varset([
  function () {
    return mcq("Quel énoncé décrit le mieux le rôle des décomposeurs dans le recyclage de la matière?", "Ils décomposent la matière morte et libèrent ses nutriments dans le sol", ["Ils fabriquent de la nourriture neuve à partir de la lumière du soleil", "Ils mangent les organismes vivants et empêchent leur multiplication", "Ils emmagasinent les nutriments dans leur corps pour toujours"], "Les décomposeurs (champignons, bactéries et autres) décomposent les organismes morts et les déchets. Les nutriments libérés retournent au sol, où les plantes les absorbent : c’est le recyclage de la matière.", {});
  },
  function () {
    return mcq("Après la mort d’un arbre, des champignons poussent sur son tronc pendant des années. Quel rôle ces champignons jouent-ils dans le recyclage de la matière?", "Ils décomposent le bois mort et rendent ses nutriments au sol forestier", ["Ils fabriquent le bois neuf qui remplacera le tronc de l’arbre mort", "Ils protègent le tronc pour qu’il reste intact pendant des siècles", "Ils transforment le bois mort en nourriture pour les grands prédateurs"], "Les champignons sont des décomposeurs : ils décomposent le bois mort lentement et libèrent ses nutriments dans le sol, où d’autres plantes peuvent les utiliser.", {});
  }
]), ["Le recyclage concerne la matière, pas l’énergie : suis les nutriments.", "Qui décompose, et qu’est-ce qui est libéré?"]);
E("s7f-u1-nutrient-cycle", 1, ["SC7.1.9"], 1, "var", varset([
  function () {
    var q = mcq("Dans le schéma du cycle des nutriments, quelle flèche montre les nutriments qui passent des décomposeurs au sol?", "La flèche D, des décomposeurs vers le sol", ["La flèche A, du sol vers les plantes", "La flèche B, des plantes vers les animaux", "La flèche C, des organismes vers les décomposeurs"], "La flèche D va des décomposeurs au sol : en décomposant la matière morte, les décomposeurs libèrent les nutriments dans le sol. La flèche A montre l’absorption par les plantes, la B le passage aux animaux, et la C l’arrivée de la matière morte chez les décomposeurs.", {}); q.figure = S7F_NUTRIENT_SVG; return q;
  },
  function () {
    var q = mcq("Dans le schéma du cycle des nutriments, quelle flèche montre les plantes qui absorbent les nutriments du sol?", "La flèche A, du sol vers les plantes", ["La flèche B, des plantes vers les animaux", "La flèche C, des organismes vers les décomposeurs", "La flèche D, des décomposeurs vers le sol"], "La flèche A va du sol aux plantes : c’est l’absorption des nutriments par les racines. Les autres flèches montrent les étapes suivantes du cycle.", {}); q.figure = S7F_NUTRIENT_SVG; return q;
  }
]), ["Pars de la case nommée dans la question et suis la flèche dans le bon sens.", "Le cycle tourne : sol, plantes, animaux, décomposeurs, puis retour au sol."]);
E("s7f-u1-cr-recycling", 1, ["SC7.1.9"], 2, "var", varset([
  function () {
    return textq("Un méné meurt dans un étang. Décris le trajet de la matière de son corps jusqu’à ce qu’elle serve de nouveau à une plante de l’étang, en nommant les groupes d’organismes qui participent à chaque étape. (2 points)", ["les décomposeurs (bactéries et champignons) décomposent le corps et libèrent les nutriments dans l’eau et le fond", "les plantes absorbent les nutriments libérés et les utilisent pour grandir"], "<b>Réponse modèle :</b> Après la mort du méné, les décomposeurs, surtout les bactéries et les champignons, décomposent son corps et libèrent les nutriments qu’il contenait dans l’eau et dans les sédiments du fond. Les plantes de l’étang, comme les quenouilles et les algues, absorbent ensuite ces nutriments et les utilisent pour fabriquer leur nouvelle matière : la matière du méné est ainsi recyclée dans l’écosystème.<br><br><b>Points d’attribution :</b> 1 point pour l’étape de décomposition, avec les décomposeurs nommés et les nutriments libérés. 1 point pour l’absorption des nutriments par les plantes, qui les réutilisent.", {});
  }
]), ["Le trajet compte deux grandes étapes : décomposer, puis absorber.", "Nomme les organismes de chaque étape : qui décompose, qui absorbe?"]);

/* ---------- SC7.1.10 Signes de la succession ecologique ---------- */
E("s7f-u1-succession-identify", 1, ["SC7.1.10"], 1, "var", varset([
  function () {
    return mcq("Un champ abandonné est d’abord couvert d’herbes, puis d’arbustes, et enfin de jeunes arbres après plusieurs années. Ce changement graduel est", "la succession écologique dans le champ abandonné", ["la décomposition écologique dans le champ abandonné", "la photosynthèse écologique dans le champ abandonné", "la concurrence écologique dans le champ abandonné"], "Le remplacement graduel et ordonné des communautés d’un site, ici herbes, puis arbustes, puis jeunes arbres, est la succession écologique.", {});
  },
  function () {
    return mcq("Lequel des signes suivants annonce qu’une succession écologique est en cours sur un terrain rocheux dénudé?", "Des lichens et des mousses colonisent la roche et un sol mince commence à se former", ["Des arbres matures couvrent déjà tout le terrain depuis plusieurs générations", "Le terrain reste complètement nu, sans aucun organisme, année après année", "Un étang profond se forme au centre du terrain dès la première saison chaude"], "Les premiers signes de succession sur la roche nue sont les organismes pionniers (lichens et mousses) et le début de la formation du sol : sans sol, les étapes suivantes sont impossibles.", {});
  }
]), ["La succession est un changement d’espèces dans le temps, dans un ordre reconnaissable.", "Cherche le signe qui montre un début de changement, pas un état final."]);
E("s7f-u1-succession-types", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Un feu de forêt détruit les arbres d’une pente, mais le sol et quelques racines survivent. La repousse qui suit est un exemple de", "succession secondaire, car le sol est déjà présent au départ", ["succession primaire, car tout recommence à partir de la roche nue", "succession secondaire, car elle commence sur une surface sans aucun sol", "succession primaire, car le feu a laissé des racines vivantes dans le sol"], "Quand un sol formé et des organismes survivent à la perturbation, la repousse est une succession secondaire. La succession primaire commence sur une surface sans sol, comme la roche nue.", {});
  },
  function () {
    return mcq("Une coulée de lave refroidie forme une surface de roche neuve, sans sol. Les lichens qui s’y installent commencent une", "succession primaire, car elle commence sur une surface sans sol", ["succession secondaire, car elle commence sur une surface sans sol", "succession primaire, car le sol profond est déjà présent au départ", "succession secondaire, car des racines survivent déjà dans la roche"], "Sans sol au départ, les lichens pionniers amorcent une succession primaire : ils contribuent à former le premier sol.", {});
  }
]), ["Une seule question décide du type : y a-t-il un sol au départ?", "Sol présent : secondaire. Aucun sol : primaire."]);
E("s7f-u1-cr-succession-compare", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return textq("Un terrain A est une carrière de roche abandonnée, sans sol. Un terrain B est une forêt rasée par le feu, dont le sol est intact. Compare la succession qui se déroulera sur chaque terrain : dis quel type de succession aura lieu sur chacun et pourquoi l’un des terrains atteindra l’étape forestière beaucoup plus vite que l’autre. (2 points)", ["terrain A : succession primaire, car il n’y a pas de sol; la formation du sol prend très longtemps", "terrain B : succession secondaire, car le sol survit; la repousse est beaucoup plus rapide"], "<b>Réponse modèle :</b> Sur le terrain A, la succession est primaire : elle commence sur la roche nue, sans sol, et les organismes pionniers doivent d’abord contribuer à former un sol, ce qui prend très longtemps avant que des arbustes et des arbres puissent s’installer. Sur le terrain B, la succession est secondaire : le sol, avec ses nutriments et ses graines, a survécu au feu, donc les plantes repoussent vite et l’étape forestière revient beaucoup plus rapidement.<br><br><b>Points d’attribution :</b> 1 point pour le terrain A : succession primaire, liée à l’absence de sol. 1 point pour le terrain B : succession secondaire, liée au sol intact et à la repousse plus rapide.", {});
  }
]), ["Applique le même test aux deux terrains : le sol est-il présent au départ?", "La vitesse de la succession dépend surtout du travail de formation du sol déjà fait ou non."]);

/* Ajout du 19 novembre 2026 : comble l’écart de dénomination des
   réponses construites du Test 3 de l’unité 1 dans le plan d’épreuves.
   Le test ne porte que sur SC7.1.10, dont le bassin ne contenait qu’une
   réponse construite de 2 points contre une cible de 3 points. Voir
   Spec-French-Test-Map-2026-11-19.md, section 4. */
E("s7f-u1-cr-succession-signs", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return textq("Sur une dune de sable nouvellement formée au bord de la mer, on observe d’abord quelques herbes éparses. Des années plus tard, des arbustes y poussent, et plus tard encore, de petits arbres apparaissent du côté abrité du vent. (a) Nomme le type de succession en cours et justifie ta réponse. (b) Explique comment les herbes rendent possible l’arrivée des arbustes. (c) Explique pourquoi les arbres apparaissent seulement à la fin. (3 points)",
      ["(a) Succession primaire : la dune est une surface neuve, sans sol au départ.",
       "(b) Les herbes retiennent le sable, et leurs racines et leurs restes morts commencent à former un sol qui garde l’eau et les nutriments dont les arbustes ont besoin.",
       "(c) Les arbres exigent un sol plus profond et plus riche; il faut le temps que les étapes précédentes le construisent."],
      "<b>Réponse modèle :</b> (a) C’est une succession primaire : la dune est une surface nouvellement formée, sans sol; la vie doit s’y installer à partir du sable nu. (b) Les herbes sont les organismes pionniers de la dune : leurs racines retiennent le sable et empêchent le vent de tout emporter, et leurs restes morts, en se décomposant, commencent à former un sol qui retient l’eau et les nutriments. C’est ce début de sol qui permet aux arbustes de s’enraciner. (c) Les arbres demandent un sol plus profond, plus riche et plus stable que le sable des débuts. Ce sol n’existe qu’après des années de travail des herbes puis des arbustes, donc les arbres ne peuvent apparaître qu’à la fin de la séquence.<br><br><b>Points d’attribution :</b> 1 point pour la succession primaire, justifiée par l’absence de sol au départ. 1 point pour le rôle des herbes : retenir le sable et amorcer la formation du sol. 1 point pour les arbres en dernier, liés au sol profond et riche construit par les étapes précédentes.", {});
  },
  function () {
    return textq("Un glacier recule lentement et laisse derrière lui une surface de roche nue. Près du glacier, on ne trouve que des lichens et des mousses; un peu plus loin, des herbes et des arbustes; et encore plus loin, une jeune forêt. (a) Nomme le type de succession en cours et justifie ta réponse. (b) Explique pourquoi les organismes changent ainsi avec la distance au glacier. (c) Explique le rôle des lichens dans l’apparition éventuelle de la forêt. (3 points)",
      ["(a) Succession primaire : la roche laissée par le glacier est une surface sans sol.",
       "(b) La roche loin du glacier est exposée depuis plus longtemps : son sol est plus développé, donc des espèces plus exigeantes peuvent y vivre; la distance au glacier reflète le temps écoulé depuis le début de la succession.",
       "(c) Les lichens, organismes pionniers, colonisent la roche nue et contribuent à la désagréger et à former le premier sol, sans lequel ni les herbes, ni les arbustes, ni la forêt ne peuvent s’installer."],
      "<b>Réponse modèle :</b> (a) C’est une succession primaire : le glacier laisse une surface de roche nue, sans aucun sol, et la colonisation recommence à zéro. (b) Plus on s’éloigne du glacier, plus la surface est exposée depuis longtemps. Le sol y est donc plus épais et plus riche, formé par les étapes déjà franchies, ce qui permet à des espèces plus exigeantes, herbes, arbustes puis arbres, de s’y installer. La distance au glacier est en fait une échelle de temps. (c) Les lichens sont les pionniers : ils vivent sur la roche nue, la désagrègent peu à peu et, en mourant, fournissent la matière des premiers sols. Sans ce premier sol, aucune des étapes suivantes, jusqu’à la forêt, ne serait possible.<br><br><b>Points d’attribution :</b> 1 point pour la succession primaire, justifiée par la roche sans sol. 1 point pour le lien entre la distance, le temps d’exposition et le développement du sol. 1 point pour le rôle des lichens pionniers dans la formation du premier sol.", {});
  }
]), ["Une seule question décide du type : y a-t-il un sol au départ?", "Chaque étape prépare le sol dont la suivante a besoin."]);

/* ---------- SC7.2.1 Termes scientifiques pertinents ---------- */
E("s7f-u1-term-context", 1, ["SC7.2.1"], 1, "var", varset([
  function () {
    return mcq("Une élève décrit un étang en disant que « les bibittes mangent les plantes vertes ». Quelle reformulation utilise des termes scientifiques pertinents?", "« Les consommateurs se nourrissent des producteurs de l’étang. »", ["« Les petites choses mangent les affaires vertes de l’étang. »", "« Les bibittes dévorent tout le vert qui pousse dans l’étang. »", "« Les créatures grignotent les plantes de l’étang le matin. »"], "Les termes scientifiques pertinents nomment précisément les rôles : les consommateurs se nourrissent des producteurs. Les autres formulations restent vagues ou familières.", {});
  },
  function () {
    return mcq("Pourquoi les scientifiques préfèrent-ils le terme « facteur abiotique » à une expression comme « les choses non vivantes du coin »?", "Parce que le terme scientifique a un sens précis, compris de la même façon par tous", ["Parce que le terme scientifique est plus long et semble plus impressionnant", "Parce que le terme scientifique cache le sens aux personnes non scientifiques", "Parce que le terme scientifique change de sens selon la personne qui l’emploie"], "Un terme scientifique pertinent est choisi pour son sens précis et partagé : tout le monde comprend la même chose, ce qui rend la communication exacte.", {});
  }
]), ["Cherche la formulation où chaque mot a un sens scientifique précis.", "La précision partagée est la raison d’être des termes scientifiques."]);
E("s7f-u1-organization-set", 1, ["SC7.2.1"], 2, "var", varset([
  function () {
    var q = mcq("Dans les schémas, quel panneau montre une COMMUNAUTÉ d’un écosystème de tourbière?", "Le panneau C, le lynx avec les lièvres et les épinettes réunis", ["Le panneau A, un seul lynx montré seul dans son cadre", "Le panneau B, un groupe de lynx de la même espèce", "Le panneau D, la scène complète avec l’étang et le soleil"], "Une communauté réunit toutes les populations d’espèces différentes d’un endroit : le lynx, les lièvres et les épinettes du panneau C. Le panneau A montre un organisme, le B une population, et le D l’écosystème entier, facteurs abiotiques compris.", {}); q.figure = S7F_ORG_SVG; return q;
  },
  function () {
    var q = mcq("Dans les schémas, quel panneau montre une POPULATION de lynx?", "Le panneau B, un groupe de lynx de la même espèce", ["Le panneau A, un seul lynx montré seul dans son cadre", "Le panneau C, le lynx avec les lièvres et les épinettes", "Le panneau D, la scène complète avec l’étang et le soleil"], "Une population est l’ensemble des individus d’une même espèce dans un endroit : les lynx du panneau B. Le panneau A ne montre qu’un organisme.", {}); q.figure = S7F_ORG_SVG; return q;
  }
]), ["Organisme, population, communauté, écosystème : chaque panneau ajoute un niveau.", "La communauté contient plusieurs espèces, mais pas les facteurs abiotiques."]);

/* ---------- SC7.2.2 Le reseau alimentaire comme outil ---------- */
E("s7f-u1-web-chains", 1, ["SC7.2.2"], 2, "var", varset([
  function () {
    var q = mcq("Dans le réseau alimentaire du pré, quelle chaîne alimentaire complète peut-on lire dans le réseau?", "Herbe, puis sauterelle, puis grenouille, puis serpent", ["Trèfle, puis abeille, puis grenouille, puis serpent", "Herbe, puis souris, puis abeille, puis faucon", "Sauterelle, puis herbe, puis souris, puis faucon"], "Une chaîne tirée d’un réseau doit suivre les flèches du transfert d’énergie : l’herbe est mangée par la sauterelle, elle-même mangée par la grenouille, puis par le serpent. Les autres suites brisent au moins un lien réel du réseau.", {}); q.figure = s7fWebQ(S7F_WEB_MEADOW); return q;
  },
  function () {
    var q = mcq("Dans le réseau alimentaire de l’étang, quel organisme est mangé par le héron selon le réseau?", "Le méné et la grenouille sont tous les deux mangés par le héron", ["La puce d’eau et l’escargot sont tous les deux mangés par le héron", "Les algues et les quenouilles sont toutes les deux mangées par le héron", "La libellule et l’escargot sont tous les deux mangés par le héron"], "Les flèches qui arrivent au héron viennent du méné et de la grenouille : ce sont ses proies dans ce réseau. Lire les flèches vers un organisme donne son menu.", {}); q.figure = s7fWebQ(S7F_WEB_POND); return q;
  }
]), ["Un réseau alimentaire contient plusieurs chaînes; suis les flèches une à une.", "Les flèches pointent vers l’organisme qui reçoit l’énergie, donc vers le mangeur."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The supported prediction is traced link by link through the meadow web: the taught direct-link reading applied to a stated change. Level 2 boundary.
// LEVELBASIS: s7f-u1-web-predict=trace a population change through a food web figure (SC7.2.2)
E("s7f-u1-web-predict", 1, ["SC7.2.2"], 2, "var", varset([
  function () {
    var q = mcq("Un hiver très doux fait doubler la population de souris dans le pré du réseau. Quelle prédiction est la mieux appuyée par le réseau?", "Les serpents et les faucons auront plus de nourriture, et les sauterelles seront moins mangées par les souris", ["Les abeilles disparaîtront, car les souris mangent tout le trèfle du pré en une saison", "Les grenouilles augmenteront, car les souris sont leur principale source de nourriture", "L’herbe disparaîtra, car les souris sont les seuls consommateurs du réseau entier"], "La souris est une proie du serpent et du faucon, et elle mange l’herbe et les sauterelles. Plus de souris signifie plus de nourriture pour ses prédateurs et une pression différente sur ses proies : le réseau appuie cette prédiction, lien par lien.", {}); q.figure = s7fWebQ(S7F_WEB_MEADOW); return q;
  }
]), ["Pars de la souris : qui la mange, et qu’est-ce qu’elle mange?", "Une bonne prédiction ne suit que des liens qui existent dans le réseau."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. One dual-role organism named from the figure and one effect traced through its arrows: recall plus the taught web routine. Recognition test.
// LEVELBASIS: s7f-u1-cr-web-interpret=read a food web: a dual-role organism, one traced effect (SC7.2.2)
E("s7f-u1-cr-web-interpret", 1, ["SC7.2.2"], 2, "var", varset([
  function () {
    var q = textq("Utilise le réseau alimentaire de la forêt comme outil d’interprétation. (a) Nomme un organisme qui joue à la fois le rôle de proie et de prédateur. (b) Explique ce que le réseau nous apprend sur ce qui arriverait aux écureuils si les martres disparaissaient. (3 points)", ["l’écureuil (ou le lièvre, ou la martre) est à la fois proie et prédateur", "sans martres, les écureuils perdent un prédateur et peuvent augmenter, même si les hiboux les chassent encore"], "<b>Réponse modèle :</b> (a) L’écureuil est à la fois une proie (du hibou et de la martre) et un prédateur (il mange les graines et les jeunes pousses du sapin). Le lièvre et la martre conviennent aussi. (b) Le réseau montre une flèche de l’écureuil vers la martre : la martre mange des écureuils. Sans martres, les écureuils perdent un de leurs prédateurs, donc leur population peut augmenter; le hibou continue toutefois de les chasser, ce que le réseau montre aussi.<br><br><b>Points d’attribution :</b> 1 point pour un organisme correctement nommé comme proie et prédateur. 1 point pour la prédiction sur les écureuils sans les martres. 1 point pour l’explication appuyée sur les liens du réseau.", {}); q.figure = s7fWebQ(S7F_WEB_FOREST); return q;
  }
]), ["Un organisme à la fois proie et prédateur a des flèches qui arrivent et qui partent.", "Pour la partie (b), pars du lien martre et écureuil, puis vérifie les autres prédateurs."]);

/* ---------- SC7.2.3 Sylviculture ---------- */
E("s7f-u1-silviculture-why", 1, ["SC7.2.3"], 1, "var", varset([
  function () {
    return mcq("Pourquoi la sylviculture a-t-elle été créée comme domaine de pratiques forestières?", "Parce que le besoin d’un approvisionnement continu en bois exigeait de gérer la repousse des forêts", ["Parce que le besoin de terrains de camping exigeait de dégager de grandes zones forestières", "Parce que le besoin de papier exigeait de remplacer toutes les forêts par des plantations", "Parce que le besoin de routes exigeait de couper les forêts le plus rapidement possible"], "La sylviculture est née du besoin d’un approvisionnement continu en bois : récolter aujourd’hui sans épuiser la forêt de demain exige de planifier la repousse et les soins aux jeunes peuplements.", {});
  },
  function () {
    return mcq("Lequel des énoncés décrit le mieux le but central de la sylviculture?", "Assurer la récolte du bois aujourd’hui tout en garantissant la forêt de demain", ["Assurer la récolte du bois aujourd’hui sans se soucier de la forêt de demain", "Assurer la protection des forêts en interdisant toute récolte de bois partout", "Assurer la conversion des forêts en terres agricoles le plus tôt possible"], "La sylviculture vise l’équilibre : récolter le bois dont la société a besoin tout en renouvelant la forêt pour que l’approvisionnement se poursuive.", {});
  }
]), ["Le mot clé est « continu » : le bois doit être là aujourd’hui et demain.", "Élimine les choix qui sacrifient entièrement un côté de l’équilibre."]);
E("s7f-u1-silviculture-practice", 1, ["SC7.2.3"], 1, "var", varset([
  function () {
    return mcq("Laquelle des pratiques suivantes relève de la sylviculture?", "Replanter des semis d’épinette sur un parterre de coupe et suivre leur croissance", ["Vendre le bois coupé au plus offrant sans planifier la suite du peuplement", "Brûler les résidus de coupe sans vérifier la repousse naturelle du secteur", "Construire un chemin forestier sans tenir compte des peuplements voisins"], "Replanter et suivre la croissance, c’est prendre soin de la prochaine forêt pendant qu’on récolte l’actuelle : c’est le cœur de la sylviculture.", {});
  },
  function () {
    return mcq("Un gestionnaire forestier réserve des bandes d’arbres non coupés le long d’un ruisseau et replante le secteur récolté. Cette démarche montre", "la sylviculture en action, car la récolte est planifiée avec le renouvellement de la forêt", ["la sylviculture en action, car aucun arbre n’est récolté dans le secteur entier", "une récolte sans sylviculture, car la replantation ne fait pas partie du travail", "une récolte sans sylviculture, car les bandes réservées empêchent toute gestion"], "Planifier la récolte, protéger le ruisseau et replanter : c’est la sylviculture, qui joint la récolte du bois au renouvellement de la forêt.", {});
  }
]), ["Cherche le choix où la récolte s’accompagne de soins à la forêt future.", "La sylviculture ne supprime pas la récolte; elle l’organise."]);
E("s7f-u1-cr-silviculture", 1, ["SC7.2.3"], 2, "var", varset([
  function () {
    return textq("Explique en quoi notre besoin d’un approvisionnement continu en bois a donné lieu à la création de la sylviculture. Ton explication doit nommer le problème que la coupe sans gestion posait et ce que la sylviculture fait différemment. (2 points)", ["sans gestion, la coupe épuise la forêt et l’approvisionnement futur n’est plus garanti", "la sylviculture planifie la récolte et le renouvellement (replantation, soins aux jeunes peuplements) pour que la forêt se régénère"], "<b>Réponse modèle :</b> Le bois sert à la construction, au papier et au chauffage, et ce besoin ne disparaît pas après une récolte. Si l’on coupe sans gérer la repousse, la forêt s’épuise et l’approvisionnement futur n’est plus assuré. La sylviculture répond à ce problème en planifiant ensemble la récolte et le renouvellement : replanter, éclaircir et soigner les jeunes peuplements pour que la forêt se régénère et continue de fournir du bois.<br><br><b>Points d’attribution :</b> 1 point pour le problème nommé (la coupe sans gestion épuise la forêt et menace l’approvisionnement continu). 1 point pour ce que la sylviculture fait différemment (planifier la récolte avec le renouvellement de la forêt).", {});
  }
]), ["Commence par le besoin : le bois doit revenir année après année.", "Nomme ensuite le changement de pratique : récolter et renouveler ensemble."]);

/* ---------- SC7.2.4 Decisions sur les techniques d'exploitation ---------- */
E("s7f-u1-harvest-effects", 1, ["SC7.2.4"], 1, "var", varset([
  function () {
    return mcq("Laquelle des techniques de récolte forestière enlève tous les arbres d’un secteur en une seule opération?", "La coupe à blanc, qui enlève tous les arbres du secteur en une fois", ["La coupe sélective, qui enlève seulement certains arbres choisis du secteur", "La coupe par bandes, qui enlève les arbres d’une bande à la fois du secteur", "La coupe de jardinage, qui enlève quelques arbres dispersés dans le secteur"], "La coupe à blanc enlève tous les arbres d’un secteur en une seule opération. Les autres techniques n’en enlèvent qu’une partie à la fois.", {});
  },
  function () {
    return mcq("Quel est un avantage environnemental souvent associé à la coupe sélective par rapport à la coupe à blanc?", "Une partie du couvert forestier reste en place et continue d’abriter les espèces du secteur", ["Tous les arbres du secteur repoussent en même temps dès la saison suivante", "Le sol du secteur est entièrement exposé au soleil et au vent après la coupe", "Aucun chemin forestier n’est nécessaire pour sortir le bois récolté du secteur"], "En coupe sélective, une partie des arbres demeure : le couvert, l’ombre et une partie de l’habitat persistent, ce qui adoucit les effets sur les espèces du secteur.", {});
  }
]), ["Compare ce qui reste debout après chaque technique.", "L’avantage cherché concerne ce qui est conservé, pas la vitesse de la récolte."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Judged fresh in this mirror audit (no English Level 3 counterpart; the English entry sits at Level 2). The key matches the taught site-protection principle to a described stand, or names the site's characteristics as the deciding factor, among options that fail on their face. Recognition test.
// LEVELBASIS: s7f-u1-harvest-knowledge=match a harvest technique to site conditions (SC7.2.4)
E("s7f-u1-harvest-knowledge", 1, ["SC7.2.4"], 2, "var", varset([
  function () {
    return mcq("Une pente abrupte au sol mince surplombe un ruisseau à truites. Quelle technique de récolte est la plus défendable pour ce secteur?", "La coupe sélective, qui garde un couvert et limite l’érosion du sol mince de la pente", ["La coupe à blanc, qui expose le sol mince de la pente au ruissellement vers le ruisseau", "La coupe par bandes larges, qui dénude la pente entière en quelques passages rapides", "La coupe à blanc suivie d’un brûlage, qui laisse la pente sans protection contre la pluie"], "Sur une pente au sol mince près d’un ruisseau, garder un couvert végétal limite l’érosion et protège l’eau : la coupe sélective est la plus défendable. Les autres choix exposent le sol et menacent le ruisseau.", {});
  },
  function () {
    return mcq("Quel facteur doit peser le plus lourd dans le choix d’une technique de récolte pour un secteur donné?", "Les caractéristiques du secteur, comme la pente, le sol, l’eau et les espèces présentes", ["La vitesse à laquelle les machines peuvent terminer le travail dans le secteur", "La quantité totale de bois que le secteur peut fournir en une seule saison", "La préférence habituelle de l’entreprise, quel que soit le secteur à récolter"], "Une décision avisée part du secteur lui-même : sa pente, son sol, ses cours d’eau et ses espèces déterminent quelle technique cause le moins de dommages tout en récoltant le bois.", {});
  }
]), ["Fais correspondre la technique aux conditions du secteur décrit.", "Une décision avisée compare les avantages et les inconvénients pour ce secteur précis."]);
// Level 3 audit Nov 30, 2026: Held at Level 3. Either course (harvest with mitigation, or no harvest) earns full marks when defended with a genuine environmental advantage and a genuine disadvantage of the chosen course and a measure that answers the disadvantage; the considerations are generated from this site's stated features (flat, deep soil, far from watercourses, fast spruce regrowth), not recalled from a taught comparison. Verified on the French item and rubric as delivered: the points go to the decision, the two considerations and the mitigating measure, not to the choice. The verdict is the student's own. Judgement test.
// LEVELBASIS: s7f-u1-cr-harvest-decision=weigh a harvest decision on generated environmental considerations (SC7.2.4)
E("s7f-u1-cr-harvest-decision", 1, ["SC7.2.4"], 3, "var", varset([
  function () {
    return textq("Une entreprise propose une coupe à blanc sur un secteur plat au sol profond, loin des cours d’eau, où l’épinette repousse vite. Un groupe local s’y oppose et propose de ne rien couper. Prends une décision avisée : choisis une démarche, appuie-la sur UN avantage et UN inconvénient pour l’environnement, et dis ce qui rend ta décision raisonnable malgré l’inconvénient. (3 points)", ["une démarche choisie et tenue jusqu’au bout (par exemple coupe à blanc avec replantation, coupe par bandes, ou coupe sélective)", "un avantage environnemental ou lié à l’approvisionnement, et un inconvénient environnemental, tous deux réels", "une mesure qui réduit l’inconvénient (replantation, bandes tampons, suivi de la repousse)"], "<b>Réponse modèle :</b> Décision : autoriser la récolte par bandes avec replantation immédiate. Avantage : le secteur plat au sol profond, loin des cours d’eau, se prête à une récolte efficace qui maintient l’approvisionnement en bois, et la repousse rapide de l’épinette assure le renouvellement. Inconvénient : même par bandes, la récolte enlève un habitat et expose temporairement le sol. La décision reste raisonnable parce que la replantation immédiate, les bandes non coupées laissées comme abri et le suivi de la repousse réduisent l’inconvénient, tandis que ne rien couper déplacerait simplement la récolte vers un secteur peut-être plus fragile.<br><br><b>Points d’attribution :</b> 1 point pour une décision claire et tenue. 1 point pour un avantage et un inconvénient réels pour l’environnement. 1 point pour la mesure qui rend la décision raisonnable malgré l’inconvénient.", {});
  }
]), ["Une décision avisée ne prétend pas qu’il n’y a aucun inconvénient.", "Nommer une mesure concrète (replanter, laisser des bandes) renforce une décision."]);

/* ---------- SC7.2.5 Ecologie de la foret boreale ---------- */
E("s7f-u1-boreal-practice", 1, ["SC7.2.5"], 1, "var", varset([
  function () {
    return mcq("La compréhension de l’écologie de la forêt boréale a conduit à récolter par parcelles de tailles variées qui imitent les trouées laissées par les feux naturels. Quel effet positif cette méthode cherche-t-elle?", "Conserver une mosaïque d’habitats d’âges différents, comme le fait le feu naturel dans la forêt boréale", ["Éliminer complètement les effets des feux naturels sur la composition de la forêt boréale", "Produire une forêt d’un seul âge et d’une seule essence sur tout le territoire récolté", "Empêcher toute repousse après la récolte afin de garder les parcelles ouvertes longtemps"], "La forêt boréale se renouvelle naturellement par le feu, qui crée des trouées variées. Imiter cette mosaïque conserve des habitats d’âges différents pour les espèces qui en dépendent.", {});
  },
  function () {
    return mcq("Quel exemple montre une méthode d’exploitation forestière influencée par l’écologie de la forêt boréale?", "Laisser des arbres semenciers et des chicots debout dans les parterres de coupe pour la faune", ["Enlever chaque arbre mort ou vivant du parterre pour ne laisser qu’un sol entièrement nu", "Planter une seule essence exotique à croissance rapide sur tous les parterres de coupe", "Récolter sans tenir compte des cycles naturels de feu qui renouvellent la forêt boréale"], "Laisser des arbres semenciers et des chicots (arbres morts debout) imite ce que le feu laisse derrière lui et sert la faune : c’est l’écologie de la forêt boréale appliquée à la récolte.", {});
  }
]), ["Demande-toi ce que le feu naturel laisse derrière lui dans la forêt boréale.", "La méthode cherchée copie un processus naturel au lieu de l’effacer."]);
E("s7f-u1-boreal-effects", 1, ["SC7.2.5"], 2, "var", varset([
  function () {
    return mcq("Pourquoi laisser des bandes de forêt intacte entre les parterres de coupe aide-t-il les espèces de la forêt boréale?", "Parce que ces bandes servent de corridors et de refuges pendant que les parterres coupés repoussent", ["Parce que ces bandes empêchent définitivement toute repousse dans les parterres coupés", "Parce que ces bandes remplacent complètement les habitats des parterres coupés pour toujours", "Parce que ces bandes augmentent la température du sol dans les parterres coupés voisins"], "Les bandes intactes gardent un habitat mature, un abri et des passages pour les espèces pendant la repousse des parterres : c’est un effet positif direct d’une récolte inspirée de l’écologie boréale.", {});
  }
]), ["Pense à ce dont une espèce a besoin pendant les années de repousse.", "Refuge et corridor : les deux mots décrivent le travail des bandes."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written answer is the taught fire and patch harvesting example produced, with its positive effect. Recognition test.
// LEVELBASIS: s7f-u1-cr-boreal-example=produce a taught boreal ecology harvesting example (SC7.2.5)
E("s7f-u1-cr-boreal-example", 1, ["SC7.2.5"], 2, "var", varset([
  function () {
    return textq("Donne UN exemple précis d’une méthode d’exploitation forestière qui découle de notre compréhension de l’écologie de la forêt boréale, et explique l’effet positif de cette méthode sur la forêt. (3 points)", ["un exemple précis (par exemple récolte par parcelles imitant les trouées de feu, arbres semenciers laissés sur place, bandes tampons le long des cours d’eau)", "le lien avec l’écologie boréale (le feu renouvelle la forêt, les espèces dépendent d’habitats d’âges variés)", "l’effet positif expliqué (mosaïque d’habitats, refuges, régénération assurée)"], "<b>Réponse modèle :</b> Exemple : récolter la forêt boréale par parcelles de tailles variées qui imitent les trouées laissées par les feux naturels, en laissant des arbres semenciers debout dans chaque parcelle. Lien avec l’écologie : la forêt boréale se renouvelle par le feu, et ses espèces sont adaptées à une mosaïque de peuplements d’âges différents. Effet positif : la mosaïque est conservée, les arbres semenciers assurent la régénération naturelle, et les espèces gardent des habitats de chaque âge au lieu d’un territoire uniforme.<br><br><b>Points d’attribution :</b> 1 point pour un exemple précis de méthode. 1 point pour le lien avec l’écologie de la forêt boréale. 1 point pour l’effet positif expliqué.", {});
  }
]), ["Choisis une méthode que tu peux décrire en une phrase précise.", "Enchaîne : la méthode copie un processus naturel, donc elle produit un effet précis."]);

/* ---------- SC7.2.6 Carrieres forestieres ---------- */
E("s7f-u1-career-match", 1, ["SC7.2.6"], 1, "var", varset([
  function () {
    return mcq("Qui, dans le domaine forestier, a pour travail de planifier où et comment les arbres seront récoltés et replantés?", "Le technicien forestier qui planifie les récoltes et les replantations du territoire", ["Le conducteur de machinerie qui transporte les billes de bois vers la scierie", "Le cuisinier du camp forestier qui prépare les repas des équipes de récolte", "Le mécanicien d’atelier qui répare les scies et les moteurs des machines"], "La planification des récoltes et des replantations est le travail des techniciens et des forestiers professionnels en gestion forestière.", {});
  },
  function () {
    return mcq("Laquelle des carrières suivantes appartient au domaine de la gestion et de l’exploitation forestières?", "Biologiste de la faune qui étudie les habitats dans les secteurs de récolte forestière", ["Biologiste marin qui étudie les populations de poissons dans les eaux côtières", "Météorologue qui prépare les prévisions du temps pour les bulletins quotidiens", "Architecte qui dessine les plans de bâtiments pour les entreprises de construction"], "Le biologiste de la faune qui travaille sur les habitats des secteurs de récolte fait partie des carrières liées à la gestion forestière.", {});
  }
]), ["Relie chaque carrière au lieu et à l’objet de son travail.", "La carrière cherchée travaille avec la forêt gérée ou récoltée."]);
E("s7f-u1-career-scenario", 1, ["SC7.2.6"], 2, "var", varset([
  function () {
    return mcq("Une personne passe ses journées à mesurer la croissance des jeunes peuplements, à vérifier la repousse après la coupe et à consigner les données pour les plans de gestion. Quelle carrière exerce-t-elle?", "Technicienne forestière chargée du suivi de la repousse des peuplements récoltés", ["Operatrice de machinerie chargée de la coupe des arbres des peuplements matures", "Conductrice de camion chargée du transport des billes vers l’usine de transformation", "Cuisinière de camp chargée des repas des équipes qui travaillent en forêt éloignée"], "Mesurer la croissance, vérifier la repousse et alimenter les plans de gestion : c’est le suivi sylvicole du technicien forestier.", {});
  }
]), ["Les gestes décrits (mesurer, vérifier, consigner) désignent la carrière.", "Ce travail se fait après la coupe, pour la forêt qui revient."]);

/* ---------- SC7.2.7 Defendre un plan d'action pour un habitat ---------- */
E("s7f-u1-habitat-influences", 1, ["SC7.2.7"], 1, "var", varset([
  function () {
    return mcq("Pour défendre la protection de l’habitat local d’un organisme, quel argument repose sur des faits écologiques plutôt que sur une préférence personnelle?", "« Sans les milieux humides du secteur, cette espèce n’a aucun autre lieu où se reproduire près d’ici. »", ["« Je préfère garder ce secteur intact parce que j’aime m’y promener la fin de semaine. »", "« Ce secteur devrait rester intact parce qu’il a toujours été comme cela dans le passé. »", "« Les gens du voisinage aiment ce secteur et ne veulent pas qu’il change du tout. »"], "L’argument écologique nomme un besoin précis de l’espèce (un lieu de reproduction sans solution de rechange) : il peut être vérifié et défendu. Les autres énoncés expriment des préférences ou des habitudes.", {});
  },
  function () {
    return mcq("Quel élément renforce le plus un plan d’action pour protéger l’habitat d’une espèce locale?", "Des observations consignées qui montrent comment l’espèce utilise l’habitat menacé", ["Des opinions recueillies auprès de personnes qui visitent rarement le secteur", "Une pétition signée par des personnes qui ne connaissent pas l’espèce visée", "Une description générale des habitats semblables dans d’autres provinces"], "Un plan défendable s’appuie sur des observations directes de l’espèce dans l’habitat en cause : c’est la preuve que le plan répond à un besoin réel.", {});
  }
]), ["Cherche l’énoncé qui pourrait être vérifié par l’observation.", "Un plan d’action se défend avec des faits sur l’espèce et son habitat."]);
E("s7f-u1-habitat-tradeoffs", 1, ["SC7.2.7"], 2, "var", varset([
  function () {
    return mcq("Un promoteur veut drainer un milieu humide où nichent des canards pour y construire un stationnement. Quel plan d’action protège l’habitat tout en répondant au besoin de stationnement?", "Construire le stationnement sur le terrain sec voisin et conserver le milieu humide intact", ["Drainer le milieu humide et promettre de creuser un étang ailleurs dans quelques années", "Construire le stationnement sur le milieu humide en gardant une petite mare décorative", "Abandonner le stationnement et interdire tout accès du public au secteur entier"], "Déplacer le projet sur le terrain sec répond au besoin de stationnement sans détruire l’habitat de nidification : c’est un plan d’action défendable, car il protège l’habitat visé au lieu de le remplacer plus tard.", {});
  }
]), ["Le bon plan satisfait les deux besoins au lieu d’en sacrifier un.", "Un habitat remplacé plus tard ne protège pas l’espèce maintenant."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Level divergence from the English Hold, on the French item as delivered: the stem hands the choice of organism and habitat to the student and the rubric credits a one-sided defence (a concrete plan plus two reasons drawn from the organism's needs). The cost-facing weighing that carried the English Hold is absent, so a one-sided answer earns full marks and the delivered work is the taught propose-and-justify routine. Judgement test not met as delivered.
// LEVELBASIS: s7f-u1-cr-habitat-defence=propose and justify a habitat protection plan from an organism's needs (SC7.2.7)
E("s7f-u1-cr-habitat-defence", 1, ["SC7.2.7"], 2, "var", varset([
  function () {
    return textq("Choisis un organisme local et un habitat dont il dépend. Propose un plan d’action pour protéger cet habitat et défends ton plan avec DEUX raisons fondées sur les besoins de l’organisme. (3 points)", ["un organisme et son habitat nommés, avec le lien de dépendance", "un plan d’action concret (par exemple zone protégée, bande tampon, restriction saisonnière)", "deux raisons liées aux besoins de l’organisme (reproduction, nourriture, abri)"], "<b>Réponse modèle :</b> Organisme et habitat : le pluvier siffleur, qui niche sur les plages de sable et de galets. Plan d’action : fermer la section de plage où les pluviers nichent pendant la saison de nidification, avec des affiches qui expliquent la fermeture. Défense : premièrement, les nids sont posés à même le sol et presque invisibles, donc les marcheurs et les véhicules les détruisent sans le savoir; la fermeture protège directement la reproduction. Deuxièmement, les adultes ont besoin d’un accès tranquille au rivage pour nourrir leurs petits; une plage achalandée les éloigne de leur nourriture.<br><br><b>Points d’attribution :</b> 1 point pour l’organisme, l’habitat et leur lien de dépendance. 1 point pour un plan d’action concret. 1 point pour deux raisons fondées sur les besoins de l’organisme.", {});
  }
]), ["Choisis un organisme dont tu connais un besoin précis (nicher, se nourrir, s’abriter).", "Chaque raison doit répondre à la question : qu’arriverait-il à l’organisme sans ce plan?"]);

/* ---------- SC7.2.8 Groupes qui protegent l'environnement ---------- */
E("s7f-u1-groups-match", 1, ["SC7.2.8"], 1, "var", varset([
  function () {
    return mcq("Une élève fait une recherche sur les personnes et les groupes au Canada qui protègent l’environnement. Laquelle des sources suivantes convient le mieux pour trouver un groupe LOCAL?", "Le site d’un groupe communautaire de protection d’un bassin versant de sa région", ["Le site d’une organisation internationale dont le siège est dans un autre pays", "Un article général sur l’histoire de l’environnement dans le monde entier", "Le catalogue d’un magasin qui vend de l’équipement de plein air au Canada"], "Un groupe communautaire de bassin versant agit localement : c’est une source directe sur les personnes et les groupes de protection près de chez elle.", {});
  },
  function () {
    return mcq("Quel ensemble de sources couvre les niveaux local, national et international demandés pour une recherche sur la protection de l’environnement?", "Un groupe local de rivière, un organisme national canadien et une organisation mondiale", ["Trois groupes locaux de rivière situés dans la même région que l’élève", "Trois organisations mondiales dont les sièges sont dans trois autres pays", "Un groupe local, un magasin de plein air et un bulletin de prévisions météo"], "La recherche couvre trois niveaux : un groupe local, un organisme national et une organisation internationale. Les autres ensembles répètent un seul niveau ou ajoutent des sources hors sujet.", {});
  }
]), ["La recherche demande trois niveaux : local, national et international.", "Vérifie que chaque source parle bien de protection de l’environnement."]);
E("s7f-u1-groups-interest", 1, ["SC7.2.8"], 2, "var", varset([
  function () {
    return mcq("Un groupe national publie un rapport sur la disparition des milieux humides, et un groupe local organise le nettoyage d’un ruisseau. Quel énoncé compare correctement leur travail?", "Le groupe national documente le problème à grande échelle pendant que le groupe local agit directement sur le terrain", ["Le groupe national agit directement sur le terrain pendant que le groupe local documente le problème mondial", "Les deux groupes font exactement le même travail, seulement dans des bureaux de tailles différentes", "Aucun des deux groupes ne s’occupe de protection de l’environnement dans son travail quotidien"], "Les organismes nationaux étudient et signalent les problèmes à l’échelle du pays, tandis que les groupes locaux mènent des actions directes dans leur milieu : les deux niveaux se complètent.", {});
  }
]), ["Compare l’échelle de chaque groupe : le pays entier contre un seul ruisseau.", "Les deux groupes protègent l’environnement, mais pas de la même façon."]);

/* ---------- SC7.3.1 Definir des questions ---------- */
E("s7f-u1-question-identify", 1, ["SC7.3.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle des questions suivantes porte directement sur un écosystème local et peut guider une exploration sur le terrain?", "« Quels types d’espèces vivent dans le marais derrière l’école ce printemps? »", ["« Pourquoi les marais sont-ils importants pour la planète en général? »", "« Quelle est la plus belle saison pour visiter un marais de la région? »", "« Depuis combien d’années le marais derrière l’école existe-t-il ici? »"], "La question sur les espèces présentes dans ce marais, ce printemps, porte sur un écosystème local précis et se répond par l’observation sur le terrain.", {});
  },
  function () {
    return mcq("Un élève veut formuler une question d’exploration sur l’étang du parc. Laquelle est la mieux définie pour commencer?", "« Quelles espèces d’oiseaux visitent l’étang du parc pendant le mois de mai? »", ["« Qu’est-ce qui rend les étangs intéressants pour les gens du quartier? »", "« Comment les étangs du monde entier changent-ils avec les saisons? »", "« Pourquoi l’étang du parc est-il le plus beau de toute la ville? »"], "La question nomme le lieu (l’étang du parc), le sujet (les espèces d’oiseaux) et la période (mai) : elle est définie et peut guider une exploration.", {});
  }
]), ["Une bonne question d’exploration nomme le lieu et ce qu’on va y observer.", "Élimine les questions d’opinion et les questions trop vastes pour un terrain."]);
E("s7f-u1-question-identify-2", 1, ["SC7.3.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle des questions suivantes est une question d’exploration sur un écosystème local, et non une question de fait général?", "« Combien d’espèces de plantes poussent le long du sentier de la rivière cette semaine? »", ["« Combien d’espèces de plantes existe-t-il sur la Terre à l’heure actuelle? »", "« Quelle plante apparaît sur le drapeau de la province cette année? »", "« Pourquoi les plantes ont-elles évolué sur la Terre il y a longtemps? »"], "Compter les espèces le long d’un sentier précis, cette semaine, est une exploration locale qu’on peut réaliser par l’observation. Les autres questions sont générales ou historiques.", {});
  }
]), ["Cherche la question à laquelle on répond en allant observer un lieu précis.", "Un lieu et un moment nommés rendent la question locale."]);
E("s7f-u1-question-best", 1, ["SC7.3.1"], 2, "var", varset([
  function () {
    return mcq("Une équipe veut savoir si les oiseaux utilisent davantage le côté ensoleillé ou le côté ombragé d’un boisé. Quelle question d’exploration est la mieux formulée?", "« Combien d’oiseaux observe-t-on de chaque côté du boisé pendant des périodes égales? »", ["« Pourquoi les oiseaux préfèrent-ils certains côtés des boisés en général? »", "« Les oiseaux aiment-ils mieux le soleil ou l’ombre, en fin de compte? »", "« Quels oiseaux vivent dans les boisés de la province cette année? »"], "La question gagnante se mesure : compter les oiseaux des deux côtés pendant des périodes égales donne des données qui répondent directement à ce que l’équipe veut savoir.", {});
  }
]), ["La meilleure question est celle à laquelle des observations comptées peuvent répondre.", "Compare les questions : une seule précise quoi compter et où."]);

/* ---------- SC7.3.2 Delimiter des questions ---------- */
E("s7f-u1-delimit-choose", 1, ["SC7.3.2"], 1, "var", varset([
  function () {
    return mcq("La question « Qu’est-ce qui vit dans la forêt? » est trop vaste pour une exploration. Quelle reformulation la délimite correctement?", "« Quelles espèces d’arbres poussent dans le boisé derrière l’école, sur une parcelle de 10 m sur 10 m? »", ["« Quelles espèces vivent dans les forêts de la province pendant toute l’année en cours? »", "« Pourquoi la forêt derrière l’école est-elle importante pour tout le monde du quartier? »", "« Comment les forêts du Canada ont-elles changé depuis les cent dernières années? »"], "Délimiter, c’est réduire la question à un lieu, un sujet et une étendue qu’une équipe peut vraiment explorer : ici, les arbres d’une parcelle précise du boisé de l’école.", {});
  },
  function () {
    return mcq("Que fait-on quand on délimite une question d’exploration?", "On la réduit à un lieu, un sujet et une étendue qu’on peut vraiment explorer", ["On l’élargit pour couvrir le plus grand nombre de sujets et de lieux possible", "On la transforme en opinion que l’équipe défendra pendant la présentation", "On la remplace par une réponse trouvée dans un livre avant l’exploration"], "Délimiter une question, c’est en fixer les frontières : un lieu précis, un sujet précis et une étendue réalisable.", {});
  }
]), ["Délimiter veut dire rétrécir de façon précise, pas élargir.", "Cherche le lieu, le sujet et l’étendue nommés dans la formulation."]);
E("s7f-u1-delimit-rewrite", 1, ["SC7.3.2"], 2, "var", varset([
  function () {
    return mcq("« Comment les animaux utilisent-ils la rivière? » Quelle version délimitée permettrait une exploration d’une journée?", "« Quels animaux laissent des traces sur la rive boueuse du pont au sentier, entre 9 h et midi? »", ["« Quels animaux ont utilisé les rivières de la région pendant les dix dernières années? »", "« Pourquoi les animaux des rivières sont-ils importants pour les écosystèmes du pays? »", "« Comment chaque animal de la province utilise-t-il l’eau des rivières au printemps? »"], "La version délimitée fixe le lieu (du pont au sentier), la preuve cherchée (les traces) et la période (une matinée) : une équipe peut la réaliser en une journée.", {});
  }
]), ["Une journée d’exploration impose un lieu court et une période courte.", "La preuve observable (les traces) rend la question réalisable."]);

/* ---------- SC7.3.3 Organiser et consigner les donnees ---------- */
E("s7f-u1-instrument-choose", 1, ["SC7.3.3"], 1, "var", varset([
  function () {
    return mcq("Pour mesurer la température de l’eau d’un étang pendant une exploration, quel instrument convient le mieux?", "Un thermomètre plongé dans l’eau à l’ombre pendant quelques minutes", ["Un baromètre posé sur la rive pour mesurer la pression de l’air ambiant", "Une règle graduée tenue au-dessus de l’eau pour estimer sa profondeur", "Un anémomètre tourné vers le vent pour mesurer la vitesse des rafales"], "La température de l’eau se mesure avec un thermomètre placé dans l’eau. Les autres instruments mesurent la pression, une longueur ou le vent.", {});
  },
  function () {
    return mcq("Pour consigner l’étendue d’une flaque de tourbière, quel instrument convient le mieux?", "Un ruban à mesurer étendu le long du plus grand diamètre de la flaque", ["Un thermomètre plongé dans la flaque pour mesurer sa température", "Un hygromètre tenu au-dessus de la flaque pour mesurer l’humidité", "Un baromètre posé près de la flaque pour mesurer la pression d’air"], "Une étendue est une longueur : elle se mesure au ruban à mesurer. Chaque instrument correspond à une grandeur précise.", {});
  }
]), ["Nomme la grandeur à mesurer, puis choisis l’instrument de cette grandeur.", "Un instrument juste donne une mesure exacte et utilisable."]);
E("s7f-u1-record-format", 1, ["SC7.3.3"], 2, "var", varset([
  function () {
    return mcq("Une équipe compte les oiseaux à quatre stations d’un boisé, à trois moments de la journée. Quel format de consignation garde les données organisées et exactes?", "Un tableau avec une ligne par station et une colonne par moment d’observation", ["Un paragraphe rédigé le soir, de mémoire, sur l’ensemble de la journée passée", "Une liste de nombres sans étiquettes, écrite au fur et à mesure des observations", "Un dessin du boisé avec les totaux de la journée inscrits dans un coin du papier"], "Un tableau étiqueté (stations en lignes, moments en colonnes) conserve chaque comptage à sa place : les données restent organisées, exactes et comparables.", {});
  },
  function () {
    return mcq("Pourquoi consigner les mesures au moment même où on les prend, plutôt que le soir de mémoire?", "Parce que les valeurs exactes et les conditions du moment seraient vite oubliées ou confondues", ["Parce que les instruments cessent de fonctionner quand on attend trop longtemps", "Parce que les tableaux remplis sur le terrain comptent double dans les résultats", "Parce que les observations du soir sont toujours considérées comme des opinions"], "Consigner sur-le-champ préserve les valeurs exactes et les conditions (heure, météo) : la mémoire mélange vite les stations et les moments.", {});
  }
]), ["Le bon format associe chaque valeur à son lieu et à son moment.", "Pense à ce qui se perd quand on attend : l’exactitude."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is the taught rigorous recording conditions recognized (a prepared table labelled by site, with the measure, the time and the conditions). Recognition test.
// LEVELBASIS: s7f-u1-record-plan=recognize a rigorous data recording plan (SC7.3.3)
E("s7f-u1-record-plan", 1, ["SC7.3.3"], 2, "var", varset([
  function () {
    return mcq("Une équipe mesurera le pH de l’eau à cinq endroits d’un ruisseau. Quel plan de consignation est le plus rigoureux?", "Préparer à l’avance un tableau étiqueté par endroit, avec colonnes pour le pH, l’heure et les conditions", ["Noter les résultats sur des bouts de papier séparés et les rassembler à la fin du trimestre", "Retener la valeur la plus surprenante et la rapporter comme résultat de l’équipe", "Écrire un résumé en phrases complètes après avoir jeté les mesures brutes du terrain"], "Un tableau préparé à l’avance, avec une ligne par endroit et des colonnes pour la mesure, l’heure et les conditions, garantit des données complètes, exactes et comparables.", {});
  }
]), ["Un plan rigoureux se prépare avant de partir, pas après.", "Heure et conditions font partie de la donnée, pas du décor."]);

/* ---------- SC7.3.4 Communiquer ---------- */
E("s7f-u1-communicate-format", 1, ["SC7.3.4"], 1, "var", varset([
  function () {
    return mcq("Une équipe veut communiquer ses résultats de comptage d’oiseaux à la classe. Quel moyen convient le mieux pour montrer les nombres recueillis?", "Un tableau ou un graphique qui présente les comptages par station et par moment", ["Un récit oral qui raconte la journée sans présenter les nombres recueillis", "Une affiche de photos du boisé sans aucun résultat de comptage indiqué", "Une liste de questions que l’équipe aimerait explorer l’année prochaine"], "Des résultats chiffrés se communiquent par un tableau ou un graphique : le lecteur y voit les valeurs et peut les comparer.", {});
  },
  function () {
    return mcq("Pour communiquer un plan d’exploration avant de partir, quel format est le plus utile à l’équipe?", "Une liste claire des étapes, du matériel et des rôles de chaque membre de l’équipe", ["Un long paragraphe qui raconte pourquoi l’équipe aime le sujet choisi", "Un dessin du lieu sans aucune indication des étapes ou du matériel", "Un résumé des résultats obtenus lors d’une exploration de l’an passé"], "Un plan se communique par une liste organisée : étapes, matériel et rôles. Chacun sait quoi faire avant le départ.", {});
  }
]), ["Fais correspondre le format au contenu : des nombres demandent un tableau ou un graphique.", "Communiquer, c’est rendre l’information utilisable par son lecteur."]);
E("s7f-u1-communicate-judge", 1, ["SC7.3.4"], 2, "var", varset([
  function () {
    return mcq("Une équipe présente ses résultats dans un texte continu de deux pages où les mesures sont noyées dans les phrases. Quelle amélioration rendrait la communication nettement meilleure?", "Sortir les mesures dans un tableau étiqueté et garder le texte pour l’interprétation des résultats", ["Allonger le texte à quatre pages pour ajouter encore plus de détails au récit", "Remplacer toutes les mesures par des impressions générales sur la journée passée", "Lire le texte à voix haute à la classe au lieu de le distribuer aux élèves"], "Un tableau étiqueté rend les mesures lisibles et comparables; le texte sert alors à interpréter. Séparer les données de l’interprétation est le cœur d’une bonne communication de résultats.", {});
  }
]), ["Juge la communication du point de vue du lecteur : peut-il retrouver les valeurs?", "Données dans un tableau, sens dans le texte."]);

/* ---------- SC7.3.6 Evaluer les processus de groupe ---------- */
E("s7f-u1-evaluate-criteria", 1, ["SC7.3.6"], 2, "var", varset([
  function () {
    return mcq("Une équipe évalue sa façon de travailler après une exploration. Quel critère évalue vraiment son processus de groupe?", "« Avons-nous réparti les tâches et écouté chaque membre avant de décider ensemble? »", ["« Notre affiche finale est-elle la plus colorée parmi celles de la classe? »", "« Avons-nous obtenu la note la plus élevée parmi les équipes de la classe? »", "« Notre sujet était-il le plus intéressant parmi ceux des autres équipes? »"], "Évaluer un processus de groupe, c’est examiner la façon de travailler : répartition des tâches, écoute et décision partagée. Les autres critères jugent le produit ou le sujet, pas le processus.", {});
  }
]), ["Le processus, c’est comment l’équipe a travaillé, pas ce qu’elle a produit.", "Cherche le critère qui parle des membres et de leurs décisions."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is the taught process-evaluation principle recognized: name the process weakness (the division of tasks) and propose the precise fix. Recognition test.
// LEVELBASIS: s7f-u1-evaluate-next-step=recognize a useful process evaluation and next step (SC7.3.6)
E("s7f-u1-evaluate-next-step", 1, ["SC7.3.6"], 2, "var", varset([
  function () {
    return mcq("Après une exploration, une équipe constate qu’une seule personne a pris toutes les mesures pendant que les autres attendaient. Quelle conclusion d’évaluation est la plus utile pour la prochaine fois?", "« Notre répartition des tâches a échoué; la prochaine fois, nous ferons tourner les rôles à chaque station. »", ["« Notre exploration a échoué; la prochaine fois, nous choisirons un sujet beaucoup plus facile. »", "« Notre membre le plus rapide devrait toujours prendre toutes les mesures à chaque station. »", "« Notre équipe devrait éviter d’évaluer son travail pour ne pas décourager ses membres. »"], "Une évaluation utile nomme la faiblesse du processus (la répartition des tâches) et propose un correctif précis pour la prochaine fois : faire tourner les rôles.", {});
  }
]), ["Une bonne évaluation débouche sur un changement précis du processus.", "Le problème décrit est un problème de répartition, pas de sujet."]);

/* ---------- SC7.3.7 Utiliser une cle d'identification ---------- */
E("s7f-u1-key-work", 1, ["SC7.3.7"], 2, "var", varset([
  function () {
    return mcq("Une clé d’identification commence ainsi : « 1a. L’oiseau a un long bec pointu... héron. 1b. L’oiseau a un bec court et crochu... aller à 2. » Un spécimen a un bec court et crochu. Que fait-on?", "On suit le choix 1b et on passe à l’étape 2 de la clé d’identification", ["On conclut que le spécimen est un héron et on arrête l’identification", "On recommence la clé au début jusqu’à obtenir un autre résultat final", "On choisit le nom le plus connu parmi ceux de la première étape"], "Dans une clé, chaque étape offre deux choix opposés : on suit celui qui décrit le spécimen. Un bec court et crochu correspond au choix 1b, qui envoie à l’étape 2.", {});
  },
  function () {
    return mcq("À quoi sert une clé d’identification sur le terrain?", "À identifier un organisme en répondant à une suite de choix sur ses caractères observables", ["À mesurer la taille d’un organisme avec une précision de laboratoire reconnue", "À dessiner un organisme en suivant les étapes numérotées du modèle fourni", "À classer les organismes du plus grand au plus petit selon leur taille réelle"], "Une clé d’identification guide une suite de choix entre caractères opposés jusqu’au nom de l’organisme : c’est un outil d’identification, pas de mesure.", {});
  }
]), ["Une clé avance étape par étape; chaque réponse choisit le chemin suivant.", "Le spécimen décide du choix, pas la préférence de l’observateur."]);
E("s7f-u1-key-work-2", 1, ["SC7.3.7"], 2, "var", varset([
  function () {
    return mcq("Avec une clé des arbres (1a : feuilles en aiguilles; 1b : feuilles larges; 2a : aiguilles en faisceaux de cinq; 2b : aiguilles une à une), un spécimen à feuilles larges et à écorce qui s’écaille en longues bandes arrive à l’étape des feuilles larges. Que peut-on conclure?", "La clé le dirige vers les étapes des arbres à feuilles larges, où d’autres caractères décideront", ["La clé l’identifie immédiatement comme un pin, car son écorce s’écaille en bandes", "La clé ne peut pas servir, car le spécimen aurait dû avoir des aiguilles fines", "La clé le renvoie au groupe des conifères, car l’écorce compte plus que les feuilles"], "La première étape sépare selon les feuilles : des feuilles larges envoient le spécimen dans la branche des feuillus, où les étapes suivantes (écorce, bourgeons, fruits) décideront du nom.", {});
  }
]), ["Travaille la clé dans l’ordre : la première étape tranche la grande division.", "Un caractère ne peut pas annuler le résultat des étapes précédentes."]);
E("s7f-u1-key-choose", 1, ["SC7.3.7"], 2, "var", varset([
  function () {
    return mcq("Un spécimen recueilli ne correspond à aucun des deux choix d’une étape de la clé. Quelle est la démarche la plus rigoureuse?", "Revenir à l’étape précédente et vérifier chaque caractère observé du spécimen", ["Choisir le nom le plus proche et consigner l’identification comme certaine", "Sauter les étapes suivantes et passer directement au dernier nom de la clé", "Rejeter le spécimen et recommencer l’exploration avec un autre organisme"], "Un blocage dans une clé signale presque toujours une observation erronée à une étape antérieure : on revient en arrière et on revérifie chaque caractère avant de continuer.", {});
  }
]), ["Une clé ne se force pas : une impasse signale une erreur d’observation.", "Revérifier vaut mieux que deviner un nom."]);

/* ---------- SC7.3.8 Concevoir une experience ---------- */
E("s7f-u1-variables-identify", 1, ["SC7.3.8"], 1, "var", varset([
  function () {
    return mcq("Une équipe arrose trois groupes de semis avec 50 mL, 100 mL et 150 mL d’eau par semaine et mesure leur croissance. Quelle est la variable indépendante (celle qu’on fait varier)?", "La quantité d’eau donnée à chaque groupe de semis chaque semaine", ["La croissance des semis mesurée à la fin de l’expérience en classe", "La lumière du soleil reçue également par tous les groupes de semis", "La sorte de terre utilisée de la même façon dans tous les groupes"], "La variable indépendante est celle que l’équipe change délibérément : la quantité d’eau. La croissance est la variable mesurée, et la lumière et la terre sont gardées constantes.", {});
  },
  function () {
    return mcq("Dans l’expérience précédente sur les semis, quelles variables doivent rester constantes pour que la comparaison soit juste?", "La lumière, la sorte de terre et le nombre de semis dans chaque groupe étudié", ["La quantité d’eau, la lumière et la croissance mesurée des semis du groupe", "La croissance des semis, la quantité d’eau et la sorte de terre utilisée", "Le nombre de semis, la quantité d’eau et la croissance de chaque groupe"], "Un test juste ne change qu’une variable à la fois : la lumière, la terre et le nombre de semis restent constants, pendant que seule la quantité d’eau varie.", {});
  }
]), ["Variable indépendante : celle qu’on change. Variable dépendante : celle qu’on mesure.", "Tout le reste doit rester pareil, sinon la comparaison n’est pas juste."]);
E("s7f-u1-design-controls", 1, ["SC7.3.8"], 2, "var", varset([
  function () {
    return mcq("Pour tester si la lumière influence la croissance des semis de pois, quelle organisation contrôle correctement les variables?", "Deux groupes de semis identiques, l’un en pleine lumière et l’autre à l’ombre, avec la même eau et la même terre", ["Deux groupes de semis différents, l’un arrosé davantage et placé en pleine lumière du soleil", "Un seul groupe de semis placé près d’une fenêtre, observé pendant une seule semaine de classe", "Deux groupes de semis identiques, l’un avec plus d’eau et plus de lumière que l’autre groupe"], "Un seul facteur change (la lumière) pendant que l’eau, la terre et les semis restent identiques : toute différence de croissance peut alors être attribuée à la lumière.", {});
  }
]), ["Compte les différences entre les groupes : il ne doit y en avoir qu’une.", "Si deux choses changent à la fois, on ne peut pas savoir laquelle a agi."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem names every element of the design (hypothesis, independent and dependent variables, constants, decision rule). Design test.
// LEVELBASIS: s7f-u1-cr-design-experiment=assemble a fair test design from named elements (SC7.3.8)
E("s7f-u1-cr-design-experiment", 1, ["SC7.3.8"], 2, "var", varset([
  function () {
    return textq("Conçois une expérience pour vérifier cette question : « Les semis de haricot poussent-ils plus vite dans un sol de tourbière ou dans un sol de jardin? » Décris (a) ton hypothèse, (b) la variable que tu feras varier, (c) la variable que tu mesureras, (d) deux variables que tu garderas constantes et (e) comment tu décideras si tes données appuient ton hypothèse. (4 points)", ["une hypothèse vérifiable qui compare la croissance dans les deux sols", "variable indépendante : la sorte de sol (tourbière ou jardin)", "variable dépendante : la croissance mesurée (par exemple la hauteur après un nombre fixe de jours)", "deux constantes (même eau, même lumière, même nombre et sorte de graines, même température)", "une règle de décision (comparer les hauteurs moyennes des deux groupes)"], "<b>Réponse modèle :</b> (a) Hypothèse : les semis de haricot poussent plus vite dans le sol de jardin, car il contient plus de nutriments disponibles. (b) Variable indépendante : la sorte de sol, tourbière ou jardin. (c) Variable dépendante : la hauteur des semis après 14 jours, mesurée en millimètres. (d) Constantes : la même quantité d’eau chaque jour, la même lumière, la même température, la même sorte et le même nombre de graines par pot, et des pots identiques. (e) Décision : je compare la hauteur moyenne des deux groupes; si le groupe du sol de jardin est nettement plus haut, les données appuient l’hypothèse, sinon elles la réfutent.<br><br><b>Points d’attribution :</b> 1 point pour une hypothèse vérifiable. 1 point pour la variable indépendante et la variable dépendante correctement identifiées. 1 point pour deux constantes pertinentes. 1 point pour une règle de décision fondée sur la comparaison des résultats.", {});
  }
]), ["Une expérience complète tient en cinq morceaux : hypothèse, variable variée, variable mesurée, constantes, décision.", "La règle de décision se formule avant de voir les résultats."]);

/* ---------- SC7.3.9 Tableaux de donnees ---------- */
E("s7f-u1-table-choose", 1, ["SC7.3.9"], 1, "var", varset([
  function () {
    return mcq("Une équipe a compté les canards sur un étang chaque matin pendant une semaine. Quel tableau présente correctement ces données?", "Un tableau avec un titre, une colonne pour le jour et une colonne pour le nombre de canards", ["Un tableau avec un titre, une colonne pour le jour et une colonne pour la météo prévue", "Un tableau sans titre, avec les nombres de canards écrits sans les jours correspondants", "Un tableau avec une colonne pour le jour et les nombres remplacés par des impressions"], "Un bon tableau de données a un titre et des colonnes étiquetées qui associent chaque valeur à son jour : c’est ce qui rend les données lisibles et comparables.", {});
  },
  function () {
    return mcq("Que doit contenir l’en-tête de chaque colonne d’un tableau de données?", "Le nom de la grandeur consignée et son unité, quand elle en a une", ["Le nom de l’élève qui a recueilli les données de cette colonne précise", "La couleur utilisée pour écrire les valeurs de la colonne entière", "Le numéro de la page du cahier où la colonne a été recopiée"], "L’en-tête nomme la grandeur (et son unité) : le lecteur sait immédiatement ce que chaque colonne contient.", {});
  }
]), ["Un tableau se juge à sa lecture : titre, étiquettes, unités.", "Chaque valeur doit rester attachée à son jour et à sa grandeur."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The key is the curve's trend read directly off the regrowth graph (rising each year, faster in the later years shown): the card's Webb exemplar places reading a simple graph at Level 2. Reason divergence from the English counterpart at the same level: the English key was the taught explanation of slowing growth. Level 2 boundary.
// LEVELBASIS: s7f-u1-graph-interpret=read a trend from a regrowth graph (SC7.3.9)
E("s7f-u1-graph-interpret", 1, ["SC7.3.9"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre la hauteur moyenne des arbres d’un parterre replanté, mesurée chaque année après la récolte. Quelle lecture du graphique est correcte?", "La hauteur augmente chaque année, et la croissance est plus rapide dans les dernières années montrées", ["La hauteur diminue chaque année, car les arbres perdent leurs feuilles chaque automne", "La hauteur reste exactement la même pendant toutes les années montrées au graphique", "La hauteur augmente seulement la première année, puis les arbres cessent de grandir"], "La courbe monte d’année en année et sa pente s’accentue : la croissance se poursuit et s’accélère sur la période montrée.", {}); q.figure = s7fGrowthSVG([0, 1, 2, 3, 4, 5], [0.3, 0.7, 1.4, 2.6, 4.2, 6.1]); return q;
  }
]), ["Lis la pente : monte-t-elle, descend-elle, reste-t-elle plate?", "Une pente qui s’accentue signifie une croissance qui s’accélère."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A table built, a trend read off five counts, then the canonical succession account produced. Recognition test.
// LEVELBASIS: s7f-u1-cr-data-display=display data, describe its trend, link it to succession (SC7.3.9, SC7.1.10)
E("s7f-u1-cr-data-display", 1, ["SC7.3.9", "SC7.1.10"], 2, "var", varset([
  function () {
    return textq("Une équipe a compté les arbustes sur une ancienne terre agricole pendant cinq ans : année 1, 2 arbustes; année 2, 5; année 3, 11; année 4, 19; année 5, 30. (a) Présente ces données dans un tableau organisé. (b) Décris la tendance que montrent les données. (c) Relie cette tendance à la succession écologique. (3 points)", ["un tableau avec titre et colonnes étiquetées (année, nombre d’arbustes)", "la tendance : le nombre d’arbustes augmente chaque année, de plus en plus vite", "le lien : les arbustes colonisent l’ancienne terre, une étape de la succession vers la forêt"], "<b>Réponse modèle :</b> (a) Tableau intitulé « Nombre d’arbustes sur l’ancienne terre agricole » : colonne 1, Année (1 à 5); colonne 2, Nombre d’arbustes (2, 5, 11, 19, 30). (b) Tendance : le nombre d’arbustes augmente chaque année, et l’augmentation s’accélère (de 3, puis 6, puis 8, puis 11 arbustes de plus). (c) Lien : l’ancienne terre, d’abord herbacée, est colonisée par les arbustes : c’est une étape de la succession écologique qui mène graduellement vers un peuplement d’arbustes puis d’arbres.<br><br><b>Points d’attribution :</b> 1 point pour un tableau organisé avec titre et en-têtes. 1 point pour la tendance correctement décrite. 1 point pour le lien avec la succession écologique.", {});
  }
]), ["Le tableau d’abord : titre, colonnes étiquetées, valeurs dans l’ordre.", "Pour la tendance, regarde comment les écarts entre les années évoluent."]);

/* ---------- SC7.3.10 Defendre une position ---------- */
E("s7f-u1-position-support", 1, ["SC7.3.10"], 2, "var", varset([
  function () {
    return mcq("Une élève défend la position « Il faut protéger le milieu humide derrière l’école ». Laquelle de ses phrases appuie sa position sur une découverte de son exploration?", "« Nous y avons compté six espèces d’oiseaux nicheurs et des centaines de têtards ce printemps. »", ["« Tout le monde sait que les milieux humides sont importants pour la nature en général. »", "« Le milieu humide est mon endroit préféré pour observer les oiseaux après les cours. »", "« Un article dit que les milieux humides disparaissent dans plusieurs pays du monde. »"], "Une position défendue à partir de découvertes s’appuie sur les données de sa propre exploration : les comptages d’oiseaux nicheurs et de têtards observés sur place.", {});
  }
]), ["La défense demandée repose sur des découvertes, donc sur des observations faites.", "Distingue les données recueillies des opinions et des généralités."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The position is dictated by the stem; the work is deploying two exploration findings accurately and answering one company argument: the taught evidence-use routine. Near call, as in English. Level 2 boundary.
// LEVELBASIS: s7f-u1-cr-defend-position=defend a given position from exploration findings (SC7.3.10)
E("s7f-u1-cr-defend-position", 1, ["SC7.3.10"], 2, "var", varset([
  function () {
    return textq("Une entreprise veut assécher un marais pour agrandir un terrain industriel. Ton équipe a exploré ce marais pendant un mois. Défends la position « Il faut conserver le marais » en t’appuyant sur DEUX découvertes précises qu’une exploration peut produire, et réponds à UN argument de l’entreprise. (3 points)", ["deux découvertes précises (par exemple des espèces nicheuses comptées, des amphibiens observés, le rôle du marais dans le contrôle des crues observé après une pluie)", "une réponse à un argument de l’entreprise (par exemple l’emploi ou le terrain, traitée par une solution de rechange ou une limite du projet)"], "<b>Réponse modèle :</b> Position : il faut conserver le marais. Découverte 1 : pendant notre exploration, nous avons compté des nids de canards et entendu des grenouilles à chaque visite; le marais est un lieu de reproduction actif, pas un terrain vide. Découverte 2 : après la grosse pluie du printemps, le marais a retenu l’eau pendant des jours pendant que le fossé voisin débordait; il protège les terrains voisins des inondations. Réponse à l’entreprise : l’agrandissement peut se faire sur le terrain déjà défriché au nord du site, ce qui donne l’espace voulu sans détruire un habitat de reproduction ni la protection contre les crues.<br><br><b>Points d’attribution :</b> 1 point pour la première découverte précise à l’appui de la position. 1 point pour la deuxième découverte précise. 1 point pour une réponse raisonnable à un argument de l’entreprise.", {});
  }
]), ["Une découverte précise se compte ou s’observe : espèces, nids, eau retenue.", "Répondre à l’argument adverse renforce une défense au lieu de l’affaiblir."]);

/* ---------- SC7.3.11 Limites des modeles ---------- */
E("s7f-u1-limits-chains", 1, ["SC7.3.11"], 1, "var", varset([
  function () {
    return mcq("Laquelle des affirmations suivantes nomme une limite réelle d’une chaîne alimentaire comme représentation d’un écosystème?", "Elle montre un seul trajet d’alimentation, alors que la plupart des organismes mangent plusieurs proies différentes", ["Elle montre les organismes dans un ordre fixe, alors que les chaînes changent à chaque saison de l’année", "Elle utilise des flèches, alors que les scientifiques préfèrent toujours des tableaux pour ce travail", "Elle nomme les organismes, alors qu’un bon modèle ne devrait jamais nommer les espèces représentées"], "Une chaîne alimentaire ne trace qu’un seul trajet : elle ne peut pas montrer qu’un organisme mange plusieurs proies et sert de proie à plusieurs prédateurs. C’est la limite que le réseau alimentaire corrige en partie.", {});
  },
  function () {
    return mcq("Laquelle des affirmations suivantes nomme une limite réelle d’une pyramide d’énergie?", "Elle montre l’énergie à un moment donné, mais pas les changements du réseau au fil des saisons", ["Elle montre les niveaux dans le mauvais ordre, avec les producteurs placés au sommet du schéma", "Elle oblige à connaître le nom de chaque espèce avant de pouvoir la dessiner correctement", "Elle remplace les nombres par des dessins, ce qui la rend inutilisable pour les scientifiques"], "Une pyramide d’énergie fige une situation : les populations et les transferts changent avec les saisons, ce que la pyramide seule ne montre pas.", {});
  }
]), ["Une limite est ce que le modèle ne peut pas montrer, même bien dessiné.", "Compare le modèle à la réalité : qu’est-ce qui manque?"]);
E("s7f-u1-limits-webs", 1, ["SC7.3.11"], 2, "var", varset([
  function () {
    return mcq("Un réseau alimentaire bien dessiné reste un modèle limité. Laquelle de ses limites est la plus importante pour interpréter un écosystème réel?", "Il ne montre ni la taille des populations ni la quantité d’énergie qui passe par chaque lien du réseau", ["Il ne montre pas la couleur réelle des organismes qui composent le réseau alimentaire dessiné", "Il ne classe pas les organismes par ordre alphabétique dans les cases du réseau alimentaire", "Il ne précise pas le nom de la personne qui a dessiné le réseau alimentaire la première fois"], "Un réseau montre les liens, mais pas leur poids : sans la taille des populations ni les quantités d’énergie, on ne peut pas savoir quels liens comptent le plus dans l’écosystème réel.", {});
  }
]), ["Les liens sont montrés; leurs quantités ne le sont pas.", "Une limite importante change l’interprétation, pas seulement l’apparence."]);

/* ---------- SC7.3.12 Predire l'avenir d'un ecosysteme ---------- */
E("s7f-u1-future-predict", 1, ["SC7.3.12"], 2, "var", varset([
  function () {
    return mcq("Une région côtière au climat froid, couverte de landes et de petits étangs, connaît des étés de plus en plus chauds et secs. Quelle prédiction sur son écosystème futur est la mieux fondée sur ses caractéristiques actuelles?", "Les étangs peu profonds s’assécheront plus souvent et les espèces qui en dépendent déclineront dans la région", ["Les landes deviendront une forêt tropicale dense dès que les étés auront durci quelques années", "Les étangs deviendront plus profonds, car la chaleur augmente toujours la quantité d’eau présente", "Aucun changement ne se produira, car les écosystèmes restent toujours identiques à eux-mêmes"], "Une prédiction fondée part des caractéristiques actuelles (étangs peu profonds, climat qui se réchauffe et s’assèche) et suit leurs conséquences : des assèchements plus fréquents et un déclin des espèces qui dépendent de ces étangs.", {});
  },
  function () {
    return mcq("Un lac nordique peu profond est entouré de forêts de conifères. Si les hivers deviennent plus courts et plus doux pendant des décennies, quelle prédiction est la mieux fondée?", "La glace couvrira le lac moins longtemps, ce qui changera les conditions des espèces adaptées au long hiver", ["Le lac se transformera en désert, car les hivers doux éliminent toute l’eau des lacs nordiques", "Les conifères deviendront des arbres tropicaux en quelques années seulement après le changement", "Les espèces du lac resteront inchangées, car seuls les étés comptent pour les écosystèmes lacustres"], "Des hivers plus courts signifient une couverture de glace plus brève : les espèces adaptées au long hiver (périodes de lumière, de froid et de reproduction) verront leurs conditions changer.", {});
  }
]), ["Une prédiction fondée suit les caractéristiques données, sans les exagérer.", "Élimine les choix qui contredisent les faits de départ ou qui sautent les étapes."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught succession sequence applied to a described drying bog; the distractors (tropical trees, a deepening lake, no change ever) fail on their face. The French counterpart of the English succession-predict entry, dealt as a described site rather than ordered panels. Level 2 boundary.
// LEVELBASIS: s7f-u1-future-predict-2=predict a site's future state from the succession sequence (SC7.3.12)
E("s7f-u1-future-predict-2", 1, ["SC7.3.12"], 2, "var", varset([
  function () {
    return mcq("Une tourbière reçoit de moins en moins de pluie, année après année, et son niveau d’eau baisse lentement. Quelle description de la tourbière dans quelques décennies est la plus plausible?", "La mousse de sphaigne reculera sur les bords asséchés et des arbustes adaptés aux sols plus secs s’y installeront", ["La tourbière deviendra un lac profond, car les mousses retiendront de plus en plus d’eau chaque année", "La tourbière restera exactement la même, car les tourbières ne changent jamais avec le climat régional", "Des arbres tropicaux coloniseront la tourbière dès que le niveau d’eau aura baissé de quelques centimètres"], "Moins de pluie et un niveau d’eau qui baisse assèchent les bords de la tourbière : la sphaigne, qui exige l’humidité, recule, et des arbustes de sols plus secs peuvent s’installer. La prédiction suit graduellement les conditions décrites.", {});
  }
]), ["Projette le changement donné (moins d’eau) sur les organismes qui en dépendent le plus.", "Une bonne prédiction est graduelle et reste dans le même type de milieu."]);

/* ---------- SC7.3.13 Representer la succession ---------- */
E("s7f-u1-succession-order", 1, ["SC7.3.13"], 1, "var", varset([
  function () {
    var q = mcq("Les panneaux montrent des étapes de la succession sur la roche nue, dans le désordre. Quelle suite place les panneaux dans l’ordre réel de la succession, de la première étape à la dernière?", "Roche nue avec lichens, puis herbes, puis arbustes, puis forêt mature en dernier", ["Herbes et arbustes mélangés, puis roche nue, puis forêt mature, puis lichens", "Forêt mature, puis arbustes, puis herbes, puis roche nue avec lichens", "Arbustes, puis forêt mature, puis lichens, puis herbes en dernier"], "La succession primaire suit un ordre : les lichens colonisent la roche nue et amorcent le sol, puis les herbes, puis les arbustes, et enfin la forêt mature.", {}); q.figure = s7fSuccessionSVG([2, 0, 3, 1]); return q;
  },
  function () {
    var q = mcq("Dans la représentation graphique de la succession, quel panneau montre l’étape qui vient juste après les lichens sur la roche nue?", "Le panneau des herbes et des mousses qui poussent dans le sol mince formé", ["Le panneau de la forêt mature avec ses grands arbres et son sol profond", "Le panneau des arbustes et des jeunes arbres qui ombragent le sol mince", "Le panneau de la roche nue où les lichens commencent à peine à s’installer"], "Après les lichens, le sol mince qu’ils ont contribué à former permet aux mousses et aux herbes de s’installer : c’est l’étape suivante de la succession primaire.", {}); q.figure = s7fSuccessionSVG([0, 1, 2, 3]); return q;
  }
]), ["Le fil conducteur est le sol : il s’épaissit d’étape en étape.", "Chaque étape pousse dans les conditions créées par l’étape précédente."]);
E("s7f-u1-cr-succession-stages", 1, ["SC7.3.13", "SC7.1.10"], 2, "var", varset([
  function () {
    var q = textq("Les panneaux montrent quatre étapes de la succession sur la roche nue, en ordre, de la première à la dernière. Décris le changement qui se produit à CHAQUE étape, et nomme la condition que chaque étape crée pour permettre la suivante. (2 points)", ["étape 1 : les lichens colonisent la roche nue et amorcent la formation du sol", "étape 2 : mousses et herbes poussent dans le sol mince et l’épaississent de matière organique", "étape 3 : arbustes et jeunes arbres poussent dans le sol plus profond", "étape 4 : forêt mature, sol profond et sol forestier ombragé"], "<b>Réponse modèle :</b> Étape 1 : les lichens s’installent sur la roche nue et, avec l’altération, commencent à en briser la surface; le premier sol mince se forme. Étape 2 : les mousses et les herbes s’enracinent dans ce sol mince et, en vivant et en mourant, y ajoutent de la matière organique, ce qui l’épaissit et lui permet de retenir l’eau. Étape 3 : les arbustes et les jeunes arbres peuvent alors pousser; leurs racines et leur litière enrichissent encore le sol, et leur ombre change les conditions au sol. Étape 4 : la forêt mature s’installe, avec un sol profond et un parterre ombragé, conditions construites étape par étape par les étapes précédentes.<br><br><b>Points d’attribution :</b> 1 point pour les changements des étapes 1 et 2 décrits en ordre (colonisation, début et épaississement du sol). 1 point pour les changements des étapes 3 et 4 décrits en ordre, avec la condition habilitante nommée (sol plus profond, abri ou ombre).", {}); q.figure = s7fSuccessionSVG([0, 1, 2, 3]); return q;
  }
]), ["Raconte l’histoire du sol : c’est le fil qui relie les quatre étapes.", "Pour chaque étape, pose deux questions : qu’est-ce qui pousse maintenant, et que laisse-t-il derrière lui?"]);

/* Exclusion de la composition : la question de conception d'experience
   ci-dessous porte noCompose et reste disponible dans les tirages de
   pratique et les choix explicites de l'enseignant, mais elle est exclue
   des examens composes. */
var NO_COMPOSE_U1 = { "s7f-u1-cr-design-experiment": true };
BANK.forEach(function (e) { if (NO_COMPOSE_U1[e.id]) { e.noCompose = true; } });



/* Ajouts de l'allongement (20 nov. 2026) : profondeur chiffrée dans
   Science-Test-Lengthening-Feasibility-2026-11-20.md, sections 6-7 :
   SR sur SC7.1.2, SC7.1.3, SC7.1.7, SC7.1.8, SC7.1.9, SC7.1.10 x2, et
   une entrée CR de 2 points, niveau 2, qui comble le manque du
   Test 1 de l'unité 1. Marqué pour la révision SME. */

E("s7f-u1-interaction-classer", 1, ["SC7.1.2"], 2, "var", varset([
  function () {
    return mcq("Les castors construisent un barrage qui fait monter le niveau d'un ruisseau. Comment classer cette interaction?",
      "Un facteur biotique, les castors, modifie un facteur abiotique, le niveau de l'eau du ruisseau",
      ["Un facteur abiotique modifie un autre facteur abiotique, sans qu'aucun être vivant soit impliqué", "Deux facteurs biotiques, les castors et les poissons, interagissent entre eux dans le ruisseau", "Aucun des deux facteurs n'a d'effet sur l'autre, ni pendant la construction ni après"],
      "Il faut d'abord décider quel côté est vivant (biotique) et lequel ne l'est pas (abiotique), puis suivre le sens de l'effet. <b>Un facteur biotique, les castors, modifie un facteur abiotique, le niveau de l'eau du ruisseau</b>.", {});
  },
  function () {
    return mcq("Une sécheresse fait baisser le niveau d'un étang et les plantes du bord meurent. Comment classer cette interaction?",
      "Un facteur abiotique, le manque d'eau, modifie un facteur biotique, les plantes du bord de l'étang",
      ["Un facteur biotique modifie un facteur abiotique, sans qu'il y ait d'effet en retour", "Deux facteurs biotiques, les plantes et les animaux, interagissent entre eux dans l'étang", "Aucun des deux facteurs n'a d'effet sur l'autre pendant toute la saison sèche"],
      "Le manque d'eau est non vivant et les plantes sont vivantes; l'effet va du côté non vivant vers le côté vivant. <b>Un facteur abiotique, le manque d'eau, modifie un facteur biotique, les plantes du bord de l'étang</b>.", {});
  },
  function () {
    return mcq("Les vers de terre creusent des galeries qui aèrent le sol d'un jardin. Comment classer cette interaction?",
      "Un facteur biotique, les vers, modifie un facteur abiotique, les espaces d'air et d'eau dans le sol",
      ["Un facteur abiotique modifie un facteur biotique, sans qu'il y ait d'effet en retour", "Deux facteurs abiotiques, le sol et l'air, interagissent entre eux dans le jardin", "Aucun des deux facteurs n'a d'effet sur l'autre pendant toute la saison de jardinage"],
      "Les vers sont vivants et les espaces du sol ne le sont pas; l'effet va du vivant vers le non-vivant. <b>Un facteur biotique, les vers, modifie un facteur abiotique, les espaces d'air et d'eau dans le sol</b>.", {});
  },
  function () {
    return mcq("Le vent fort et froid de l'hiver tue les bourgeons d'un pommier au printemps. Comment classer cette interaction?",
      "Un facteur abiotique, le gel, modifie un facteur biotique, les bourgeons de l'arbre",
      ["Un facteur biotique modifie un facteur abiotique, sans qu'il y ait d'effet en retour", "Deux facteurs biotiques, l'arbre et les insectes, interagissent entre eux au printemps", "Aucun des deux facteurs n'a d'effet sur l'autre pendant tout l'hiver qui suit"],
      "Le gel est non vivant et les bourgeons sont vivants; l'effet va du non-vivant vers le vivant. <b>Un facteur abiotique, le gel, modifie un facteur biotique, les bourgeons de l'arbre</b>.", {});
  },
  function () {
    return mcq("La lumière du soleil réchauffe l'air à l'intérieur d'une serre. Comment classer cette interaction?",
      "Un facteur abiotique, la lumière du soleil, modifie un facteur abiotique, la température de l'air",
      ["Un facteur biotique modifie un facteur abiotique, sans qu'il y ait d'effet en retour", "Un facteur biotique modifie un autre facteur biotique quelque part dans la serre", "Aucun des deux facteurs n'a d'effet sur l'autre par une journée ensoleillée"],
      "Ici, les deux côtés sont non vivants : la lumière et la température sont des facteurs abiotiques. <b>Un facteur abiotique, la lumière du soleil, modifie un facteur abiotique, la température de l'air</b>.", {});
  },
  function () {
    return mcq("Les racines d'un arbre font craquer un trottoir de béton en grandissant. Comment classer cette interaction?",
      "Un facteur biotique, les racines, modifie un facteur abiotique, la surface de béton",
      ["Un facteur abiotique modifie un facteur biotique, sans qu'il y ait d'effet en retour", "Deux facteurs abiotiques, le béton et le sol, interagissent entre eux avec le temps", "Aucun des deux facteurs n'a d'effet sur l'autre pendant que l'arbre grandit"],
      "Les racines sont vivantes et le béton ne l'est pas; l'effet va du vivant vers le non-vivant. <b>Un facteur biotique, les racines, modifie un facteur abiotique, la surface de béton</b>.", {});
  }
]), ["Décide d'abord quel côté est vivant (biotique) et lequel ne l'est pas (abiotique).", "Suis ensuite le sens de l'effet : qui modifie quoi?"]);

E("s7f-u1-interaction-precise", 1, ["SC7.1.3"], 2, "var", varset([
  function () {
    return mcq("Les lichens qui poussent sur un rocher nu sécrètent des acides faibles qui désagrègent lentement la surface du rocher. Quel énoncé décrit exactement cette interaction?",
      "Les lichens (biotiques) transforment le rocher (abiotique) en particules qui deviendront du sol",
      ["Le rocher (abiotique) nourrit les lichens (biotiques) en leur donnant ses minéraux directement", "Les lichens et le rocher sont deux facteurs abiotiques qui réagissent chimiquement ensemble", "Le rocher protège les lichens, et les lichens n'ont absolument aucun effet sur le rocher"],
      "L'interaction précise va des lichens vers le rocher : leurs acides désagrègent la surface et préparent la formation du sol. <b>Les lichens (biotiques) transforment le rocher (abiotique) en particules qui deviendront du sol</b>.", {});
  },
  function () {
    return mcq("Les plantes d'un marais ralentissent l'eau qui traverse le marais, ce qui laisse déposer les sédiments. Quel énoncé décrit exactement cette interaction?",
      "Les plantes (biotiques) modifient le courant et les dépôts (abiotiques) de l'eau du marais",
      ["L'eau du marais (abiotique) décide seule de l'endroit où les plantes (biotiques) peuvent pousser", "Les plantes et les sédiments sont deux facteurs biotiques qui se disputent l'espace du marais", "Les plantes n'ont aucun effet sur l'eau tant que le niveau du marais reste le même"],
      "L'effet précis décrit va des plantes vers l'eau : elles ralentissent le courant et favorisent le dépôt des sédiments. <b>Les plantes (biotiques) modifient le courant et les dépôts (abiotiques) de l'eau du marais</b>.", {});
  },
  function () {
    return mcq("L'ombre d'un grand érable garde le sol sous l'arbre plus frais et plus humide que le sol au soleil. Quel énoncé décrit exactement cette interaction?",
      "L'érable (biotique) modifie la température et l'humidité (abiotiques) du sol sous sa couronne",
      ["Le soleil (abiotique) ordonne à l'érable (biotique) de faire de l'ombre à cet endroit précis", "L'érable et le sol sont deux facteurs biotiques qui échangent de l'énergie entre eux", "Le sol sous l'arbre reste frais uniquement parce qu'aucun rayon ne peut traverser les feuilles"],
      "L'effet décrit va de l'arbre vers les conditions du sol : son ombre refroidit le sol et garde son humidité. <b>L'érable (biotique) modifie la température et l'humidité (abiotiques) du sol sous sa couronne</b>.", {});
  },
  function () {
    return mcq("Les bactéries dans les racines des pois transforment l'azote de l'air en une forme que la plante peut utiliser, et le sol autour s'enrichit. Quel énoncé décrit exactement cette interaction?",
      "Les bactéries (biotiques) modifient la teneur en azote (abiotique) du sol autour des racines",
      ["L'azote de l'air (abiotique) crée les bactéries (biotiques) directement dans les racines des pois", "Les bactéries et la plante sont deux facteurs abiotiques qui réagissent dans le sol ensemble", "Les bactéries n'ont d'effet que sur la plante et ne changent rien du tout dans le sol"],
      "L'effet précis va des bactéries vers la composition du sol : l'azote devient disponible et le sol s'enrichit. <b>Les bactéries (biotiques) modifient la teneur en azote (abiotique) du sol autour des racines</b>.", {});
  }
]), ["Repère l'effet précis décrit dans le scénario, pas un effet inventé.", "L'effet va de l'être vivant vers le facteur non vivant nommé."]);

E("s7f-u1-energie-reseau", 1, ["SC7.1.7"], 2, "var", varset([
  function () {
    return mcq("D'où vient presque toute l'énergie qui alimente un réseau alimentaire terrestre?",
      "Du Soleil, captée par les producteurs (les plantes vertes) grâce à la photosynthèse",
      ["Des décomposeurs, qui fabriquent de l'énergie entièrement nouvelle à partir des restes des organismes morts de l'écosystème", "Du sol lui-même, dont les minéraux et l'eau fournissent toute l'énergie nécessaire à toutes les plantes qui y poussent", "De la Lune, dont la lumière permet aux plantes de pousser pendant la nuit entière"],
      "L'énergie entre dans le réseau par les producteurs, qui captent la lumière du Soleil. <b>Du Soleil, captée par les producteurs (les plantes vertes) grâce à la photosynthèse</b>.", {});
  },
  function () {
    return mcq("Dans un réseau alimentaire, que devient la plus grande partie de l'énergie quand elle passe d'un niveau trophique au suivant?",
      "Elle est perdue pour le réseau, surtout sous forme de chaleur liée aux activités de l'organisme",
      ["Elle est entièrement transmise au niveau trophique suivant, sans qu'aucune perte ne survienne en cours de route", "Elle retourne directement aux producteurs, qui la réutilisent indéfiniment pour fabriquer encore plus de nourriture", "Elle est emmagasinée dans le sol, où les décomposeurs la transforment en lumière"],
      "À chaque transfert, environ 90 % de l'énergie se perd, surtout en chaleur; seulement une fraction sert à construire le niveau suivant. <b>Elle est perdue pour le réseau, surtout sous forme de chaleur liée aux activités de l'organisme</b>.", {});
  },
  function () {
    return mcq("Un réseau alimentaire d'un étang commence par des algues microscopiques. Quel rôle jouent les algues dans le transfert d'énergie?",
      "Ce sont les producteurs : elles captent l'énergie du Soleil et la rendent disponible aux consommateurs",
      ["Ce sont les décomposeurs de l'étang : elles décomposent les organismes morts qui tombent au fond de l'eau", "Ce sont les consommateurs primaires : elles mangent les petits animaux de l'étang", "Ce sont les prédateurs du sommet : elles fournissent l'énergie en mangeant les poissons"],
      "Les algues photosynthétiques sont la porte d'entrée de l'énergie dans le réseau de l'étang. <b>Ce sont les producteurs : elles captent l'énergie du Soleil et la rendent disponible aux consommateurs</b>.", {});
  },
  function () {
    return mcq("Pourquoi un réseau alimentaire compte-t-il rarement plus de quatre ou cinq niveaux trophiques?",
      "Parce que l'énergie diminue à chaque transfert, il n'en reste plus assez pour nourrir un niveau de plus",
      ["Parce que les prédateurs du sommet de la chaîne refusent catégoriquement de manger les animaux des niveaux inférieurs", "Parce que les producteurs cessent de fournir de l'énergie après le quatrième niveau atteint", "Parce que les décomposeurs consomment toute l'énergie restante avant le cinquième niveau"],
      "Avec environ 90 % de perte à chaque transfert, l'énergie disponible devient trop faible pour soutenir d'autres niveaux. <b>Parce que l'énergie diminue à chaque transfert, il n'en reste plus assez pour nourrir un niveau de plus</b>.", {});
  }
]), ["L'énergie entre dans le réseau par les producteurs, puis se perd à chaque transfert.", "Environ 90 % se perd à chaque niveau, surtout en chaleur."]);

E("s7f-u1-pyramide-calcul", 1, ["SC7.1.8"], 2, "gen", function () {
  var start = pick([5000, 8000, 10000, 20000, 40000, 50000, 80000, 100000, 200000, 500000]);
  var lvl = pick([2, 3, 4]);
  var chain = pick([
    ["les plantes", "les sauterelles", "les grenouilles", "les couleuvres"],
    ["le phytoplancton", "le zooplancton", "les petits poissons", "les grands poissons"],
    ["l'herbe", "les lièvres", "les renards", "les loups"]
  ]);
  var e = start;
  for (var k = 1; k < lvl; k++) e = e / 10;
  function fmt(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  var wrongs = [fmt(e * 10) + " kJ", fmt(e / 10) + " kJ", fmt(start - e) + " kJ"].filter(function (w) { return w !== fmt(e) + " kJ"; });
  while (wrongs.length < 3) wrongs.push(fmt(e * (wrongs.length + 3)) + " kJ");
  return mcq("Dans une pyramide d'énergie, " + chain[0] + " (les producteurs) reçoivent " + fmt(start) + " kJ d'énergie. À chaque niveau, environ 10 % seulement de l'énergie est transmise au niveau suivant. Combien d'énergie se rend jusqu'à " + chain[lvl - 1] + ", au niveau " + lvl + "?",
    fmt(e) + " kJ", wrongs.slice(0, 3),
    "Chaque transfert garde environ 10 % de l'énergie : " + fmt(start) + " kJ \u2192 " + fmt(start / 10) + " kJ \u2192 " + (lvl >= 3 ? fmt(start / 100) + " kJ \u2192 " : "") + (lvl >= 4 ? fmt(start / 1000) + " kJ \u2192 " : "") + "<b>" + fmt(e) + " kJ</b> au niveau " + lvl + ". C'est la règle du 10 % qui dessine la pyramide.", { start: start, lvl: lvl });
}, ["Applique la règle du 10 % une fois par niveau à franchir.", "Pars de l'énergie des producteurs et divise par 10 à chaque niveau."]);

E("s7f-u1-recyclage-scenario", 1, ["SC7.1.9"], 2, "var", varset([
  function () {
    return mcq("Un tronc d'épinette tombé reste des années sur le sol de la forêt. Comment la matière qu'il contient est-elle recyclée?",
      "Les champignons et les bactéries décomposent le bois et retournent ses nutriments au sol pour les nouvelles plantes",
      ["Les nutriments contenus dans le bois disparaissent complètement de la forêt au moment précis où l'arbre meurt et tombe au sol", "Les nutriments restent enfermés dans le bois dur pour toujours et ne sont jamais utilisés de nouveau par aucun être vivant de la forêt", "Les animaux transportent tous les nutriments du bois à l'extérieur de la forêt pour de bon"],
      "La matière n'est ni créée ni détruite : les décomposeurs décomposent les organismes morts et retournent leurs nutriments au sol. <b>Les champignons et les bactéries décomposent le bois et retournent ses nutriments au sol pour les nouvelles plantes</b>.", {});
  },
  function () {
    return mcq("Les feuilles s'accumulent sous un érable chaque automne. Comment la matière qu'elles contiennent est-elle recyclée?",
      "Les décomposeurs du sol décomposent les feuilles et libèrent leurs nutriments pour les racines de l'arbre",
      ["Les nutriments des feuilles mortes sont entièrement détruits par leur chute vers le sol pendant l'automne de chaque année", "Les nutriments s'envolent dans l'air sous forme de gaz et ne retournent jamais au sol de la forêt", "L'arbre réabsorbe les feuilles mortes entières à travers l'écorce de son tronc pendant tout l'hiver qui suit leur chute"],
      "Les décomposeurs du sol décomposent les feuilles mortes et rendent leurs nutriments disponibles aux producteurs. <b>Les décomposeurs du sol décomposent les feuilles et libèrent leurs nutriments pour les racines de l'arbre</b>.", {});
  },
  function () {
    return mcq("Un agriculteur épand du fumier composté sur son champ avant de semer. Comment la matière qu'il contient est-elle recyclée?",
      "Les décomposeurs achèvent la décomposition du fumier et libèrent des nutriments que les cultures peuvent absorber",
      ["Les nutriments contenus dans le fumier traversent le sol entier sans jamais être utilisés par les cultures qui poussent dans le champ", "Les nutriments du fumier se retransforment directement en fumier frais pour l'année suivante", "Les plantes des cultures absorbent le fumier entier directement par leurs feuilles pendant qu'il repose encore sur le sol du champ"],
      "Le compostage commence la décomposition et les décomposeurs du sol la terminent, libérant les nutriments. <b>Les décomposeurs achèvent la décomposition du fumier et libèrent des nutriments que les cultures peuvent absorber</b>.", {});
  },
  function () {
    return mcq("Le corps d'une baleine coule au fond de l'océan après sa mort. Comment la matière qu'il contient est-elle recyclée?",
      "Les charognards et les décomposeurs décomposent le corps pendant des années et recyclent ses nutriments dans l'écosystème océanique",
      ["Les nutriments du corps de la baleine sont retirés de l'océan pour toujours dès qu'il atteint le fond profond et froid de la mer", "Le corps entier de la baleine se dissout entièrement dans l'eau de l'océan en une seule journée après avoir coulé au fond", "Les nutriments remontent à la surface sans changer, encore en un seul morceau solide"],
      "Même au fond de l'océan, charognards et décomposeurs décomposent le corps et retournent ses nutriments à l'écosystème. <b>Les charognards et les décomposeurs décomposent le corps pendant des années et recyclent ses nutriments dans l'écosystème océanique</b>.", {});
  }
]), ["La matière n'est ni créée ni détruite : elle est recyclée dans l'écosystème.", "Les décomposeurs retournent les nutriments des organismes morts au sol."]);

E("s7f-u1-succession-signes-id", 1, ["SC7.1.10"], 1, "var", varset([
  function () {
    return mcq("Sur un rocher nu laissé par un glacier qui se retire, on voit des croûtes de lichens et de petites mousses dans les fissures. Que montrent ces signes?",
      "Le début d'une succession primaire : des espèces pionnières commencent à former du sol",
      ["La fin complète d'une succession écologique : la communauté stable et finale est déjà entièrement installée sur le rocher nu", "Une succession secondaire rapide et complète : toute la forêt repousse après un feu de forêt sur la surface du rocher nu", "Aucune succession : les lichens et les mousses ne font pas partie des écosystèmes"],
      "Les lichens et les mousses sur rocher nu sont les pionniers classiques de la succession primaire. <b>Le début d'une succession primaire : des espèces pionnières commencent à former du sol</b>.", {});
  },
  function () {
    return mcq("Dans un champ abandonné depuis trois ans, les herbes hautes et les fleurs sauvages couvrent le sol, et de jeunes aulnes commencent à paraître. Que montrent ces signes?",
      "Une succession secondaire en cours : les arbustes succèdent aux plantes herbacées sur un sol déjà formé",
      ["Une succession primaire qui commence : les pionniers créent le premier sol du champ", "La fin définitive de toute succession dans ce champ : plus aucun changement ne se produira jamais dans cette communauté à l'avenir", "Une perturbation majeure qui a détruit l'écosystème au complet : le champ ne pourra plus jamais changer ni se rétablir par la suite"],
      "Le sol existe déjà et les étapes se succèdent (herbes, puis arbustes) : c'est une succession secondaire en cours. <b>Une succession secondaire en cours : les arbustes succèdent aux plantes herbacées sur un sol déjà formé</b>.", {});
  },
  function () {
    return mcq("Le long d'une dune de sable récente, des herbes de dune enracinées retiennent le sable, et le sable s'accumule autour d'elles. Que montrent ces signes?",
      "Une succession en cours : les plantes pionnières stabilisent la dune et préparent l'arrivée d'autres espèces",
      ["La fin complète d'une succession : la dune de sable a déjà atteint sa communauté stable, mature et définitive depuis longtemps", "Aucune succession d'aucune sorte : le sable de la dune bouge beaucoup trop pour qu'un écosystème puisse s'y installer un jour", "Une succession primaire terminée : le sol de la dune est déjà profond et riche"],
      "Les herbes pionnières qui stabilisent un milieu neuf sont un signe de succession en cours. <b>Une succession en cours : les plantes pionnières stabilisent la dune et préparent l'arrivée d'autres espèces</b>.", {});
  },
  function () {
    return mcq("Après un feu de forêt, le sol est couvert de cendres, mais dès l'été suivant, l'épilobe et d'autres plantes à croissance rapide le recouvrent. Que montrent ces signes?",
      "Le début d'une succession secondaire : le sol a survécu au feu et les plantes pionnières le recolonisent",
      ["Le début d'une succession primaire : il faudra des siècles avant la moindre plante", "La communauté stable et finale de la succession : ces plantes à croissance rapide resteront dominantes dans le secteur pour toujours", "Aucune succession possible après un feu : un feu de forêt met fin définitivement à tous les changements d'un écosystème forestier"],
      "Le sol intact après un feu permet une succession secondaire rapide, amorcée par les plantes pionnières. <b>Le début d'une succession secondaire : le sol a survécu au feu et les plantes pionnières le recolonisent</b>.", {});
  }
]), ["Rocher nu et lichens : succession primaire. Sol déjà formé : succession secondaire.", "Les pionniers sont les premiers signes; la communauté finale vient en dernier."]);

E("s7f-u1-succession-signes-suite", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Un étang peu profond se comble lentement : les quenouilles avancent des bords vers le centre, année après année. Quel signe annonce l'étape suivante de la succession?",
      "Des arbustes comme les saules s'installent sur les bords asséchés pendant que l'eau libre diminue",
      ["Les grands poissons reviennent en nombre dans l'eau de plus en plus profonde de l'étang", "Une forêt d'épinettes pousse directement dans l'eau libre au centre de l'étang dès l'an prochain", "L'étang se transforme instantanément en rocher nu sur tout son fond en une saison"],
      "À mesure que l'étang se comble, la végétation de marais cède la place aux arbustes des bords asséchés. Le signe est : <b>des arbustes comme les saules s'installent sur les bords asséchés pendant que l'eau libre diminue</b>.", {});
  },
  function () {
    return mcq("Sur une coulée de lave refroidie vieille de dix ans, on trouve des lichens, quelques mousses et une mince couche de particules dans les creux. Quel signe montre que la succession avance?",
      "La couche de particules s'épaissit et de petites plantes enracinées commencent à pousser dans les creux",
      ["Des arbres matures de pleine hauteur dominent déjà toute la surface de la coulée de lave", "La lave redevient liquide et recouvre les lichens qui s'y étaient installés au début", "Les lichens disparaissent tous et le rocher redevient exactement comme au premier jour"],
      "L'épaississement du jeune sol et l'arrivée de plantes enracinées marquent la progression de la succession primaire. <b>La couche de particules s'épaissit et de petites plantes enracinées commencent à pousser dans les creux</b>.", {});
  },
  function () {
    return mcq("Un terrain vague en ville, non entretenu depuis cinq ans, est passé d'un sol nu à des herbes, puis à des arbustes le long des clôtures. Quel signe indiquerait que la succession se poursuit?",
      "De jeunes arbres grandissent parmi les arbustes et commencent à leur faire de l'ombre",
      ["Les herbes disparaissent complètement et le sol redevient nu comme au premier été", "Les arbustes cessent de changer et le terrain reste identique pour les siècles à venir", "Le terrain se recouvre de rocher nu à mesure que les arbustes vieillissent et meurent"],
      "La succession se poursuit quand l'étape suivante (les jeunes arbres) commence à remplacer l'étape des arbustes. <b>De jeunes arbres grandissent parmi les arbustes et commencent à leur faire de l'ombre</b>.", {});
  },
  function () {
    return mcq("Dans un marais salé, la partie la plus haute, rarement inondée, porte maintenant des arbustes bas au lieu des herbes du marais. Que montre ce signe?",
      "La succession transforme le marais en un milieu plus sec à mesure que les dépôts élèvent le sol",
      ["Le marais retourne en arrière : il redeviendra un fond marin profond dans quelques années", "Les arbustes prouvent que la succession du marais est terminée pour toujours à cet endroit", "Les herbes du marais ont été remplacées parce que la mer recouvre le site plus souvent qu'avant"],
      "L'accumulation de dépôts élève le sol, l'inondation diminue, et des plantes de milieu plus sec (les arbustes) remplacent les herbes. <b>La succession transforme le marais en un milieu plus sec à mesure que les dépôts élèvent le sol</b>.", {});
  }
]), ["Cherche le signe que l'étape suivante commence à remplacer l'étape actuelle.", "Le sol qui s'épaissit et les plantes plus grandes annoncent la suite."]);

E("s7f-u1-cr-marais-changement", 1, ["SC7.1.2"], 2, "var", varset([
  function () {
    return textq("Un marais près d'une école est drainé au printemps pour construire un terrain de sport. L'année suivante, les grenouilles qui vivaient dans le marais ont disparu du secteur. Explique DEUX effets du drainage : un effet sur un facteur abiotique et un effet sur un facteur biotique. (2 points)",
      ["Le drainage enlève l'eau stagnante, un facteur abiotique dont dépendait la communauté du marais."],
      "Points de notation (2) : 1 point pour un effet abiotique (l'eau stagnante est enlevée, le sol s'assèche et l'habitat d'eau peu profonde disparaît). 1 point pour un effet biotique lié (les grenouilles perdent l'eau nécessaire à leur reproduction et disparaissent; les plantes du marais et les insectes et oiseaux qui en dépendent diminuent aussi). Réponse modèle : Le drainage enlève l'eau stagnante du marais et assèche le sol. Sans eau pour pondre leurs œufs, <b>les grenouilles ne peuvent plus se reproduire, et la communauté biotique les perd</b>.", {});
  },
  function () {
    return textq("Un agriculteur plante une rangée d'arbres le long d'un champ venteux. Après quelques années, le sol du champ reste humide plus longtemps après la pluie. Explique DEUX effets de la rangée d'arbres : un effet sur un facteur abiotique et un effet sur un facteur biotique. (2 points)",
      ["Les arbres ralentissent le vent au niveau du sol, un facteur abiotique qui agit sur le champ."],
      "Points de notation (2) : 1 point pour un effet abiotique (les arbres réduisent la vitesse du vent sur le champ, donc moins d'eau s'évapore du sol et le sol reste humide plus longtemps; l'ombre refroidit aussi la surface). 1 point pour un effet biotique lié (les cultures poussent mieux avec l'humidité, et les oiseaux et les insectes trouvent abri et nourriture dans la rangée). Réponse modèle : La rangée ralentit le vent, donc le sol perd moins d'eau par évaporation. Avec un sol plus humide, <b>les plantes cultivées poussent plus vigoureusement pendant les périodes sèches</b>.", {});
  },
  function () {
    return textq("Le sel de voirie utilisé en hiver se lave dans un petit étang chaque printemps. À l'été, les escargots de l'étang ont presque disparu. Explique DEUX effets du sel : un effet sur un facteur abiotique et un effet sur un facteur biotique. (2 points)",
      ["Le sel augmente la concentration de sel dans l'eau de l'étang, un facteur abiotique."],
      "Points de notation (2) : 1 point pour un effet abiotique (le sel dissous change la composition chimique de l'eau, dont la concentration de sel augmente chaque printemps). 1 point pour un effet biotique lié (les escargots et d'autres organismes d'eau douce ne tolèrent pas l'eau plus salée; leurs populations chutent, ce qui touche les animaux qui s'en nourrissent). Réponse modèle : Le ruissellement rend l'eau de l'étang plus salée chaque printemps. Les escargots d'eau douce ne survivent pas à ce changement, donc <b>leur population s'effondre, et les oiseaux et les poissons qui les mangeaient perdent une source de nourriture</b>.", {});
  }
]), ["Un effet doit toucher un facteur abiotique, l'autre un facteur biotique.", "Relie-les : le changement abiotique explique souvent le changement biotique."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: s7f-u1-cr-chaine-effets closes Unit 1 Test
   1 (3 marks, Level 3). SME-flagged for the
   specialist pass. */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught three-part chain frame (abiotic change, one justified effect, one knock-on effect) run on rotating scenarios; every part is cued in the stem and any plausible justified link earns its mark. The generated links are 2 of the 3 marks inside a taught frame, which is why the call is recorded. Near call, as in English. Level 2 boundary.
// LEVELBASIS: s7f-u1-cr-chaine-effets=run the taught abiotic change and effect chain frame (SC7.1.1, SC7.1.2)
E("s7f-u1-cr-chaine-effets", 1, ["SC7.1.1", "SC7.1.2"], 2, "var", varset([
  function () {
    return textq("Un étang de castor est drainé pour construire une route : le barrage est ouvert et l’eau s’écoule en quelques jours, jusqu’à ce que le fond de l’étang soit à sec. (a) Nomme le changement abiotique qui déclenche la chaîne d’effets. (1 point) (b) Prédis un effet de ce changement sur un organisme ou une population de l’étang, et justifie ta prédiction. (1 point) (c) Prédis un deuxième effet, en cascade, sur un autre organisme lié au premier. (1 point) (3 points)",
      ["le changement abiotique est la disparition de l’eau de l’étang (la quantité d’eau diminue jusqu’à l’assèchement)", "les poissons et les plantes aquatiques perdent leur habitat et meurent ou quittent le secteur", "les hérons qui mangeaient ces poissons perdent une source de nourriture et diminuent ou partent"],
      "<b>Réponse modèle :</b> (a) Le changement abiotique est la perte de l’eau : l’étang peu profond disparaît et son fond s’assèche. (b) Les poissons et les plantes aquatiques qui vivaient dans cette eau perdent leur habitat; sans eau, ils meurent ou doivent quitter le secteur, donc leurs populations chutent, ce qui suit directement de la disparition de l’eau. (c) En cascade, les hérons qui se nourrissaient de ces poissons perdent une source importante de nourriture : ils fréquentent moins le secteur ou leur population diminue.<br><br><b>Points d’attribution :</b> 1 point pour le changement abiotique nommé (la disparition de l’eau de l’étang). 1 point pour un premier effet sur un organisme ou une population, justifié par ce changement. 1 point pour un deuxième effet, en cascade, sur un autre organisme lié au premier.", {});
  },
  function () {
    return textq("Au printemps, une crue tardive fait monter l’eau d’un marais bien au-dessus de son niveau habituel, et l’eau profonde recouvre les plantes basses du marais pendant deux semaines. (a) Nomme le changement abiotique qui déclenche la chaîne d’effets. (1 point) (b) Prédis un effet de ce changement sur un organisme ou une population du marais, et justifie ta prédiction. (1 point) (c) Prédis un deuxième effet, en cascade, sur un autre organisme lié au premier. (1 point) (3 points)",
      ["le changement abiotique est la hausse du niveau de l’eau (la quantité et la profondeur de l’eau augmentent)", "les plantes basses restent sous l’eau trop longtemps, reçoivent peu de lumière et meurent en grand nombre", "les insectes et les canards qui mangeaient ces plantes perdent leur nourriture et diminuent"],
      "<b>Réponse modèle :</b> (a) Le changement abiotique est la hausse du niveau de l’eau : l’eau devient beaucoup plus profonde dans le marais. (b) Les plantes basses restent complètement submergées pendant deux semaines; elles reçoivent trop peu de lumière pour bien faire la photosynthèse et beaucoup meurent, donc leur population diminue, ce qui suit directement de l’eau plus profonde. (c) En cascade, les insectes et les canards qui se nourrissaient de ces plantes perdent leur nourriture : leurs populations diminuent à leur tour ou ils quittent le marais.<br><br><b>Points d’attribution :</b> 1 point pour le changement abiotique nommé (la hausse du niveau de l’eau). 1 point pour un premier effet sur un organisme ou une population, justifié par ce changement. 1 point pour un deuxième effet, en cascade, sur un autre organisme lié au premier.", {});
  },
  function () {
    return textq("On plante des arbres d’ombrage le long d’un ruisseau où vivent de jeunes saumons. Après quelques années, l’ombre des arbres refroidit l’eau du ruisseau pendant les journées chaudes de l’été. (a) Nomme le changement abiotique qui déclenche la chaîne d’effets. (1 point) (b) Prédis un effet de ce changement sur un organisme ou une population du ruisseau, et justifie ta prédiction. (1 point) (c) Prédis un deuxième effet, en cascade, sur un autre organisme lié au premier. (1 point) (3 points)",
      ["le changement abiotique est la baisse de la température de l’eau (l’eau reçoit moins de lumière et de chaleur)", "les jeunes saumons survivent mieux, car l’eau froide contient plus d’oxygène dissous et reste dans leur intervalle de tolérance", "les visons et les hérons qui mangent les saumons disposent de plus de proies et sont mieux nourris"],
      "<b>Réponse modèle :</b> (a) Le changement abiotique est la baisse de la température de l’eau : à l’ombre, l’eau absorbe moins de chaleur du soleil. (b) Les jeunes saumons survivent mieux dans cette eau plus froide, parce qu’elle contient plus d’oxygène dissous et qu’elle reste dans l’intervalle de températures qu’ils tolèrent bien, donc leur population augmente. (c) En cascade, les visons et les hérons qui chassent les jeunes saumons trouvent plus de proies : ils sont mieux nourris et leurs populations peuvent augmenter.<br><br><b>Points d’attribution :</b> 1 point pour le changement abiotique nommé (la baisse de la température de l’eau). 1 point pour un premier effet sur un organisme ou une population, justifié par ce changement. 1 point pour un deuxième effet, en cascade, sur un autre organisme lié au premier.", {});
  },
  function () {
    return textq("La poussière d’une carrière voisine se dépose en couche épaisse sur les feuilles des plantes d’un pré, jour après jour, pendant tout un été. (a) Nomme le changement abiotique qui déclenche la chaîne d’effets. (1 point) (b) Prédis un effet de ce changement sur un organisme ou une population du pré, et justifie ta prédiction. (1 point) (c) Prédis un deuxième effet, en cascade, sur un autre organisme lié au premier. (1 point) (3 points)",
      ["le changement abiotique est la diminution de la lumière qui atteint les feuilles (la couche de poussière couvre leur surface)", "les plantes font moins de photosynthèse, poussent moins et produisent moins de nourriture et de graines", "les sauterelles qui mangeaient ces plantes ont moins de nourriture et leur population diminue"],
      "<b>Réponse modèle :</b> (a) Le changement abiotique est la diminution de la lumière reçue par les feuilles : la couche de poussière couvre leur surface et bloque une partie de la lumière du soleil. (b) Avec moins de lumière, les plantes font moins de photosynthèse; elles poussent plus lentement et produisent moins de matière, donc la population de plantes du pré s’affaiblit, ce qui suit directement du manque de lumière. (c) En cascade, les sauterelles qui se nourrissaient de ces plantes trouvent moins de nourriture : leur population diminue, et les oiseaux qui mangent les sauterelles sont touchés ensuite.<br><br><b>Points d’attribution :</b> 1 point pour le changement abiotique nommé (la diminution de la lumière reçue par les feuilles). 1 point pour un premier effet sur un organisme ou une population, justifié par ce changement. 1 point pour un deuxième effet, en cascade, sur un autre organisme lié au premier.", {});
  }
]), ["Commence par le facteur non vivant qui change, puis suis la chaîne un maillon à la fois.", "Chaque effet doit mener au suivant : changement abiotique, premier organisme touché, puis organisme lié au premier."]);

/* ---------- Ajout du 21 novembre 2026 : plan de tests (decisions 9, 10, 11) ---------- */
E("s7f-u1-succession-releves", 1, ["SC7.1.10"], 1, "var", varset([
  function () {
    return mcq("Sur un sentier abandonné près d’un étang, on ne voyait que de la terre nue il y a cinq ans. Aujourd’hui, des mousses couvrent les pierres et de petites herbes poussent entre elles. Quel signe de succession écologique ce relevé montre-t-il?", "Des organismes pionniers s’installent et préparent le sol pour les plantes suivantes", ["Des arbres matures forment déjà une canopée fermée au-dessus de tout le sentier", "Le sentier reste exactement pareil, sans aucun changement dans les espèces présentes", "Un étang profond remplace entièrement le sentier depuis la première saison chaude"], "Les mousses sont des organismes pionniers : leur installation sur un site nu, suivie de petites herbes, est un signe que la succession a commencé et que le sol se forme.", {});
  },
  function () {
    return mcq("Dans un ancien stationnement de gravier, une élève note que le gravier nu est maintenant parsemé de pissenlits et de trèfle, et que le sol sous les plantes est plus foncé qu’avant. Quel signe de succession ce relevé montre-t-il?", "La matière organique s’accumule et le sol s’enrichit sous les premières plantes", ["Les plantes matures du site ont cessé de changer depuis plusieurs générations", "Le gravier redevient complètement nu, sans aucune plante, année après année", "Le stationnement se transforme en forêt mature dès la première saison chaude"], "Un sol qui fonce sous les premières plantes signale l’accumulation de matière organique : c’est un signe classique de succession en cours sur un site perturbé.", {});
  },
  function () {
    return mcq("Après le retrait d’une clôture, une bande de pelouse tondue cesse d’être entretenue. Deux ans plus tard, on y trouve des herbes hautes et de jeunes aulnes. Quel signe de succession ce relevé montre-t-il?", "Des plantes plus grandes remplacent graduellement les plantes basses du début", ["Les mêmes plantes basses occupent le site, sans aucun changement de hauteur", "Le site retourne à la terre nue et reste sans plantes pendant plusieurs années", "Des arbres matures de grande taille dominent le site dès la première saison"], "Le remplacement graduel des herbes basses par des arbustes comme l’aulne est un signe de succession : chaque étape modifie les conditions pour la suivante.", {});
  },
  function () {
    return mcq("Sur une dune côtière stabilisée par des herbes de plage, on observe maintenant de petits épinettes rabougris du côté abrité. Quel signe de succession ce relevé montre-t-il?", "Des arbres commencent à s’établir là où seules des herbes pionnières poussaient avant", ["Les herbes de plage ont disparu complètement et la dune redevient du sable nu et mobile", "La dune reste couverte des mêmes herbes, sans aucune nouvelle espèce, depuis toujours", "Un marais profond se forme au centre de la dune dès la première saison de croissance"], "L’arrivée d’arbres sur un site autrefois limité aux herbes pionnières montre que les étapes précédentes ont stabilisé le sol et créé l’abri nécessaire : la succession avance.", {});
  }
]), ["Cherche le changement d’espèces ou de sol par rapport à l’état de départ.", "Un signe de succession montre un début de changement, pas un état final stable."]);
E("s7f-u1-succession-etapes", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Un site présente un sol de 2 cm d’épaisseur, couvert surtout de lichens et de mousses, avec quelques herbes éparses. À quelle étape de la succession ce site se trouve-t-il le plus probablement?", "À une étape précoce, où les pionniers forment encore un sol très mince sur le site", ["À une étape finale, où un sol profond soutient une forêt mature et stable du site", "À une étape intermédiaire, où des arbustes denses dominent déjà tout le site entier", "À une étape avancée, où de grands arbres forment une canopée fermée sur le site"], "Un sol de 2 cm avec lichens et mousses indique une étape précoce : les pionniers commencent à peine à former le sol. Les étapes avancées ont un sol plus profond et des plantes plus grandes.", {});
  },
  function () {
    return mcq("Un site présente un sol de 15 cm d’épaisseur, couvert d’arbustes et de jeunes bouleaux, sans arbres matures. À quelle étape de la succession ce site se trouve-t-il le plus probablement?", "À une étape intermédiaire, où les arbustes et les jeunes arbres occupent le site", ["À une étape précoce, où les lichens et les mousses forment un sol mince du site", "À une étape finale, où une forêt mature et stable couvre entièrement tout le site", "À une étape nulle, où aucun organisme ne vit encore sur la surface rocheuse du site"], "Un sol déjà épais de 15 cm, avec arbustes et jeunes arbres mais sans forêt mature, correspond à une étape intermédiaire de la succession.", {});
  },
  function () {
    return mcq("Quelle suite place ces signes dans l’ordre habituel de la succession sur une roche nue?", "Lichens sur la roche, puis mousses et sol mince, puis herbes, puis arbustes du site", ["Arbustes sur la roche, puis arbres matures, puis lichens, puis sol mince du site", "Herbes sur la roche, puis lichens, puis arbres matures, puis mousses du site entier", "Sol profond sur la roche, puis forêts matures, puis herbes, puis lichens du site"], "Sur la roche nue, les lichens pionniers arrivent d’abord, puis les mousses aident à former un sol mince; les herbes suivent, puis les arbustes quand le sol s’épaissit.", {});
  },
  function () {
    return mcq("Un site présente un sol profond de 30 cm, couvert d’épinettes matures et d’un sous-bois stable depuis des années. À quelle étape de la succession ce site se trouve-t-il le plus probablement?", "À une étape avancée, où une communauté forestière mature occupe durablement le site", ["À une étape précoce, où les lichens pionniers forment un sol mince sur tout le site", "À une étape initiale, où la roche nue ne porte encore aucun organisme vivant du site", "À une étape intermédiaire, où les arbustes remplacent les herbes basses sur le site"], "Un sol profond et une forêt mature stable signalent une étape avancée : la succession a eu le temps de traverser les étapes des pionniers, des herbes et des arbustes.", {});
  }
]), ["Lis les deux indices ensemble : l’épaisseur du sol et le type de plantes présentes.", "Sol mince et pionniers : début. Sol profond et arbres matures : étape avancée."]);
E("s7f-u1-succession-prevoir", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Sur une pente brûlée il y a deux ans, le sol est intact et couvert d’herbes et de jeunes framboisiers. Si on laisse le site tranquille, quel changement prévoit-on le plus probablement ensuite?", "Des arbustes et de jeunes arbres s’établiront et remplaceront peu à peu les herbes", ["Le site redeviendra de la roche nue, sans sol ni plantes, pendant plusieurs années", "Les mêmes herbes resteront les seules plantes du site pendant plusieurs siècles", "Une forêt mature complète apparaîtra d’un seul coup dès la saison chaude suivante"], "Avec un sol intact, la succession secondaire se poursuit : après les herbes et les premiers arbustes, des arbustes plus grands et de jeunes arbres s’établissent graduellement.", {});
  },
  function () {
    return mcq("Des lichens et des mousses couvrent maintenant une dalle de roche autrefois nue, et une mince couche de sol s’accumule dans les crevasses. Quel changement prévoit-on le plus probablement ensuite?", "De petites herbes s’enracineront dans le sol des crevasses et s’y établiront peu à peu", ["De grands arbres matures pousseront directement sur la roche nue dès la saison suivante", "Les lichens disparaîtront et la dalle redeviendra nue pour toujours dès l’hiver suivant", "La dalle se transformera en étang profond avant même l’arrivée des premières herbes"], "Le sol mince formé par les pionniers permet l’étape suivante : de petites herbes s’enracinent dans les crevasses. Les arbres exigent un sol beaucoup plus profond.", {});
  },
  function () {
    return mcq("Un pré abandonné est dominé par des arbustes, et de jeunes pins poussent déjà à travers les arbustes. Quel changement prévoit-on le plus probablement ensuite?", "Les jeunes pins grandiront et formeront peu à peu une jeune forêt au-dessus des arbustes", ["Les arbustes disparaîtront et le pré redeviendra une pelouse tondue dès la saison suivante", "Les pins resteront de jeunes pousses sans grandir pendant plusieurs siècles entiers", "Le pré se transformera en marais profond avant même que les pins puissent grandir"], "Quand de jeunes arbres poussent déjà parmi les arbustes, l’étape suivante habituelle est leur croissance en jeune forêt, qui ombrage graduellement les arbustes.", {});
  },
  function () {
    return mcq("Après l’assèchement d’un petit étang, son fond boueux est colonisé par des quenouilles et des herbes de marais. Quel changement prévoit-on le plus probablement ensuite, si l’assèchement se maintient?", "Des arbustes de milieux humides s’établiront à mesure que les débris végétaux épaissiront le sol", ["Les quenouilles resteront les seules plantes du site pendant plusieurs siècles sans changement", "L’étang profond reviendra d’un seul coup dès la première pluie de la saison chaude suivante", "De grands arbres matures pousseront dans la boue profonde dès la première saison de croissance"], "L’accumulation de débris végétaux épaissit le sol d’un marais qui s’assèche : des arbustes tolérant l’humidité peuvent alors s’établir, étape suivante de la succession.", {});
  }
]), ["Pars de l’étape actuelle et avance d’une seule étape, pas jusqu’à la fin.", "Chaque étape prépare la suivante en modifiant le sol et l’abri."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The described record is read against the taught succession account; the claim framing adds nothing beyond it. Recognition test.
// LEVELBASIS: s7f-u1-succession-affirmation=evaluate a succession claim against a described record (SC7.1.10)
E("s7f-u1-succession-affirmation", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Une élève affirme : « Il n’y a aucune succession sur cette falaise, car on n’y voit que des lichens. » Les relevés montrent des lichens sur la roche, des mousses dans les crevasses et un début de sol. Quelle évaluation de son affirmation est correcte?", "Elle est fausse : les lichens, les mousses et le sol naissant sont des signes de succession", ["Elle est juste : les lichens, les mousses et le sol naissant prouvent l’absence de succession", "Elle est juste : la succession ne commence que lorsque les arbres matures couvrent la falaise", "Elle est fausse : les lichens montrent que la falaise a déjà atteint son étape finale stable"], "Les lichens et les mousses sont les organismes pionniers de la succession sur la roche nue, et le sol qui commence à se former en est un autre signe : l’affirmation contredit les signes observés.", {});
  },
  function () {
    return mcq("Un élève affirme : « La succession est terminée dans ce champ, car il est plein de plantes. » Les relevés montrent surtout des herbes annuelles et quelques arbustes de deux ans sur un sol mince. Quelle évaluation de son affirmation est correcte?", "Elle est prématurée : des herbes et de jeunes arbustes indiquent une succession encore en cours", ["Elle est exacte : un champ plein de plantes a toujours terminé sa succession de façon définitive", "Elle est prématurée : les herbes annuelles prouvent que le champ est déjà une forêt mature stable", "Elle est exacte : les arbustes de deux ans montrent que plus aucun changement n’est possible ici"], "Un champ d’herbes annuelles et de jeunes arbustes sur sol mince est une étape précoce ou intermédiaire : la succession se poursuit tant que les communautés continuent de se remplacer.", {});
  },
  function () {
    return mcq("Une élève affirme : « Ce terrain vague subit une succession, car les espèces y changent chaque année. » Les relevés montrent des herbes la première année, puis des arbustes, puis de jeunes saules, avec un sol qui s’épaissit. Quelle évaluation de son affirmation est correcte?", "Elle est appuyée : le remplacement ordonné des espèces et le sol qui s’épaissit sont des signes de succession", ["Elle est contredite : le remplacement des espèces et le sol qui s’épaissit prouvent l’absence de succession", "Elle est appuyée : les changements annuels montrent que le terrain est déjà devenu une forêt mature stable", "Elle est indécidable : aucun relevé d’espèces ni de sol ne peut jamais renseigner sur la succession en cours"], "Le remplacement graduel et ordonné des communautés, accompagné de l’épaississement du sol, est précisément la signature de la succession écologique : les signes appuient l’affirmation.", {});
  },
  function () {
    return mcq("Un élève affirme : « Il y a une succession dans cette cour, car une nouvelle plante est apparue ce printemps. » Le seul changement noté est un pissenlit dans une fissure du trottoir, sans autre changement d’espèces ni de sol en cinq ans. Quelle évaluation de son affirmation est correcte?", "Elle est mal appuyée : une seule plante nouvelle, sans remplacement de communautés, ne suffit pas comme signe", ["Elle est bien appuyée : une seule plante nouvelle suffit toujours à prouver une succession complète du site", "Elle est mal appuyée : le pissenlit prouve que la cour est déjà rendue à l’étape finale de la succession", "Elle est bien appuyée : l’absence de changement de sol prouve que la succession avance très rapidement ici"], "La succession est le remplacement graduel de communautés entières, avec des changements de sol : une seule plante isolée, sans autre changement en cinq ans, n’est pas un signe suffisant.", {});
  }
]), ["Confronte l’affirmation aux signes décrits, un signe à la fois.", "La succession exige un remplacement de communautés dans le temps, pas un seul individu."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A trend read from three dated data pairs and matched to the taught succession direction. Level 2 boundary.
// LEVELBASIS: s7f-u1-succession-donnees=read a succession trend from dated data (SC7.1.10)
E("s7f-u1-succession-donnees", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return mcq("Un relevé compte les plantes d’une parcelle en 2018, en 2021 et en 2024 : les herbes passent de 90 à 60 puis à 30 plants, les arbustes de 5 à 25 puis à 45 plants, et les jeunes arbres de 0 à 3 puis à 12 plants. Quelle interprétation de ces données est correcte?", "La succession avance : les arbustes et les jeunes arbres remplacent graduellement les herbes de la parcelle", ["La succession recule : les arbustes et les jeunes arbres disparaissent graduellement de la parcelle étudiée", "Aucun changement réel : les nombres montrent une communauté stable et inchangée pendant toute la période", "La succession est terminée : les herbes dominent encore largement la parcelle à la fin de la période étudiée"], "Les herbes diminuent pendant que les arbustes et les jeunes arbres augmentent régulièrement : c’est le remplacement graduel des communautés qui définit la succession.", {});
  },
  function () {
    return mcq("On mesure l’épaisseur du sol d’un site rocheux et le couvert de lichens : en 2015, sol de 0,5 cm et lichens sur 20 pour cent de la roche; en 2020, sol de 1,5 cm et mousses présentes; en 2025, sol de 3 cm et herbes dans les crevasses. Quelle interprétation de ces données est correcte?", "Les données montrent une succession primaire en cours : le sol s’épaissit et les plantes succèdent aux pionniers", ["Les données montrent une succession terminée : le sol s’épaissit et la forêt mature couvre déjà tout le site rocheux", "Les données montrent un site sans changement : le sol et les organismes restent identiques pendant toute la période", "Les données montrent une succession secondaire : le sol profond du départ explique la rapidité des changements notés"], "Le sol passe de 0,5 à 3 cm pendant que lichens, mousses puis herbes se succèdent sur une roche au départ presque nue : c’est une succession primaire en cours, encore loin de la forêt.", {});
  },
  function () {
    return mcq("Un relevé annuel d’une pente brûlée donne le couvert végétal suivant : année 1, herbes 80 pour cent; année 3, herbes 55 pour cent et arbustes 30 pour cent; année 5, herbes 35 pour cent, arbustes 45 pour cent et jeunes arbres 10 pour cent. Quelle interprétation est correcte?", "Le couvert se déplace des herbes vers les arbustes puis les jeunes arbres, signe d’une succession secondaire en cours", ["Le couvert reste dominé par les herbes du début à la fin, signe d’une communauté stable qui ne change pas du tout", "Le couvert montre une forêt mature dès l’année 5, signe que la succession secondaire est déjà entièrement terminée", "Le couvert recule vers la roche nue chaque année, signe que la succession secondaire a échoué sur cette pente brûlée"], "Après un feu sur un sol intact, la succession est secondaire : les pourcentages montrent les herbes qui cèdent graduellement la place aux arbustes, puis aux jeunes arbres.", {});
  },
  function () {
    return mcq("Deux parcelles sont suivies pendant dix ans. Parcelle A : les mêmes herbes dominent chaque année, le sol reste à 8 cm. Parcelle B : les herbes diminuent, les arbustes augmentent, le sol passe de 8 à 14 cm. Quelle interprétation compare correctement les données?", "Seule la parcelle B montre des signes de succession : ses espèces changent et son sol s’épaissit avec le temps", ["Seule la parcelle A montre des signes de succession : ses espèces stables et son sol constant en sont les signes", "Les deux parcelles montrent la même succession : des espèces qui changent comptent autant que des espèces stables", "Aucune parcelle ne montre de succession : seuls les arbres matures peuvent servir de signe dans ce genre de suivi"], "La succession se reconnaît au changement : remplacement d’espèces et épaississement du sol dans la parcelle B. La parcelle A, stable, ne montre pas de succession pendant la période suivie.", {});
  }
]), ["Suis le sens des changements : quelles espèces augmentent, lesquelles diminuent?", "Des nombres qui bougent dans un ordre reconnaissable racontent la succession."]);
E("s7f-u1-cr-succession-changement", 1, ["SC7.1.10"], 2, "var", varset([
  function () {
    return textq("Le marais salé de la baie près du village change lentement : les herbes de marais reculent, des arbustes tolérant le sel s’installent sur les parties plus hautes, et la boue accumulée élève le sol par endroits. Décris DEUX signes qui montrent que la succession est en cours dans ce marais, et dis ce que chaque signe indique sur la suite du changement. (3 points)", ["un signe observé (par exemple le recul des herbes et l’installation des arbustes) et ce qu’il indique", "un deuxième signe observé (par exemple l’accumulation de boue qui élève le sol) et ce qu’il indique"], "<b>Réponse modèle :</b> Premier signe : les herbes de marais reculent pendant que des arbustes tolérant le sel s’installent sur les parties hautes; ce remplacement d’une communauté par une autre indique que la succession avance vers une étape dominée par les arbustes. Deuxième signe : la boue et les débris accumulés élèvent le sol par endroits; un sol plus élevé et moins inondé indique que des plantes de milieux plus secs pourront s’établir ensuite. Chaque signe est à la fois une preuve du changement passé et un indice du changement à venir.<br><br><b>Points d’attribution :</b> 1 point pour le premier signe correctement décrit. 1 point pour le deuxième signe correctement décrit. 1 point pour ce que les signes indiquent sur la suite du changement (remplacement de communautés, conditions modifiées).", {});
  },
  function () {
    return textq("La forêt derrière l’école a brûlé il y a six ans. Aujourd’hui, les herbes du début ont cédé la place à des framboisiers et à de jeunes trembles, et le sol forestier s’est reformé sous la litière nouvelle. Décris DEUX signes qui montrent que la succession est en cours dans cette forêt, et dis ce que chaque signe indique sur la suite du changement. (3 points)", ["un signe observé (par exemple le remplacement des herbes par les framboisiers et les jeunes trembles) et ce qu’il indique", "un deuxième signe observé (par exemple le sol forestier qui se reforme sous la litière) et ce qu’il indique"], "<b>Réponse modèle :</b> Premier signe : les herbes pionnières d’après-feu sont remplacées par des framboisiers et de jeunes trembles; ce remplacement indique que la succession secondaire avance vers une jeune forêt. Deuxième signe : la litière nouvelle reforme un sol forestier riche en matière organique; ce sol indique que des arbres plus exigeants et une communauté forestière plus stable pourront s’établir ensuite. Le sol intact après le feu explique la rapidité de cette succession secondaire.<br><br><b>Points d’attribution :</b> 1 point pour le premier signe correctement décrit. 1 point pour le deuxième signe correctement décrit. 1 point pour ce que les signes indiquent sur la suite du changement (remplacement de communautés, conditions modifiées).", {});
  }
]), ["Nomme deux signes observables, puis dis ce que chacun annonce pour la suite.", "Un signe de succession regarde dans les deux sens : changement passé et changement à venir."]);

/* ----- bank-u2.js ----- */
// CRMARKS: s7f-u2-cr-instrument-paire=3
// CRMARKS: s7f-u2-cr-instrument-releve=2
// CRMARKS: s7f-u2-cr-thermometre-choix=3
// CRMARKS: s7f-u2-cr-rayonnement-expliquer=2
// CRMARKS: s7f-u2-cr-temp-explain=3
// CRMARKS: s7f-u2-cr-expansion=3
// CRMARKS: s7f-u2-cr-plateau=3
// CRMARKS: s7f-u2-cr-transfer-explain=3
// CRMARKS: s7f-u2-cr-absorb=2
// CRMARKS: s7f-u2-cr-heating-example=2
// CRMARKS: s7f-u2-cr-heating-decision=3
// CRMARKS: s7f-u2-cr-improvement=2
// CRMARKS: s7f-u2-cr-pump-chain=3
// CRMARKS: s7f-u2-cr-thermometer-display=2
// CRMARKS: s7f-u2-cr-inquiry=3
// CRMARKS: s7f-u2-cr-display=3
// CRMARKS: s7f-u2-cr-design-test=4
// CRMARKS: s7f-u2-cr-conclusion=3
// CRMARKS: s7f-u2-cr-instrument-jobs=3
// CRMARKS: s7f-u2-cr-instrument-conception=4
// CRMARKS: s7f-u2-cr-dilatation-usage=2
// CRMARKS: s7f-u2-cr-chaleur-specifique=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: s7f-u2-instrument-match=2
// CRMARKS: s7f-u2-instrument-how=2
// CRMARKS: s7f-u2-thermometer-read=3
// CRMARKS: s7f-u2-instrument-choose=4
// CRMARKS: s7f-u2-temp-define=2
// CRMARKS: s7f-u2-particle-points=2
// CRMARKS: s7f-u2-particle-speed=3
// CRMARKS: s7f-u2-states-compare=2
// CRMARKS: s7f-u2-expansion-scenario=3
// CRMARKS: s7f-u2-states-heated=3
// CRMARKS: s7f-u2-change-name=2
// CRMARKS: s7f-u2-plateau-read=3
// CRMARKS: s7f-u2-change-particles=3
// CRMARKS: s7f-u2-transfer-classify=2
// CRMARKS: s7f-u2-transfer-particles=2
// CRMARKS: s7f-u2-stove-three=3
// CRMARKS: s7f-u2-absorb-classify=2
// CRMARKS: s7f-u2-absorb-lab=4
// CRMARKS: s7f-u2-shc-compare=3
// CRMARKS: s7f-u2-shc-coastal=3
// CRMARKS: s7f-u2-heat-vs-temp=2
// CRMARKS: s7f-u2-thermoscope=2
// CRMARKS: s7f-u2-scales=2
// CRMARKS: s7f-u2-past-tech=3
// CRMARKS: s7f-u2-approaches-compare=3
// CRMARKS: s7f-u2-heating-adv=3
// CRMARKS: s7f-u2-heating-disadv=3
// CRMARKS: s7f-u2-pump-cycle=3
// CRMARKS: s7f-u2-insulation-past=2
// CRMARKS: s7f-u2-thermos=3
// CRMARKS: s7f-u2-needs-tech=2
// CRMARKS: s7f-u2-career-scenario=2
// CRMARKS: s7f-u2-thermometer-build=2
// CRMARKS: s7f-u2-calibrate=3
// CRMARKS: s7f-u2-thermometer-test=4
// CRMARKS: s7f-u2-thermometer-data=2
// CRMARKS: s7f-u2-variables-plateau=2
// CRMARKS: s7f-u2-experiment-chain=4
// CRMARKS: s7f-u2-tools-safety=2
// CRMARKS: s7f-u2-tools-accurate=3
// CRMARKS: s7f-u2-table-build=2
// CRMARKS: s7f-u2-graph-choice=4
// CRMARKS: s7f-u2-design-absorb=3
// CRMARKS: s7f-u2-design-challenge=3
// CRMARKS: s7f-u2-apparatus-choice=3
// CRMARKS: s7f-u2-graph-key=2
// CRMARKS: s7f-u2-display-absorb=4
// CRMARKS: s7f-u2-conclusion-support=3
// CRMARKS: s7f-u2-conclusion-refute=3
// CRMARKS: s7f-u2-absorption-prevoir=3
// CRMARKS: s7f-u2-securite-scenario=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: s7f-u2-instrument-match=a
// BIMODAL: s7f-u2-instrument-how=b
// BIMODAL: s7f-u2-thermometer-read=b
// BIMODAL: s7f-u2-instrument-choose=b
// BIMODAL: s7f-u2-temp-define=b
// BIMODAL: s7f-u2-particle-points=b
// BIMODAL: s7f-u2-particle-speed=a
// BIMODAL: s7f-u2-states-compare=b
// BIMODAL: s7f-u2-expansion-scenario=b
// BIMODAL: s7f-u2-states-heated=b
// BIMODAL: s7f-u2-change-name=b
// BIMODAL: s7f-u2-plateau-read=a
// BIMODAL: s7f-u2-change-particles=b
// BIMODAL: s7f-u2-transfer-classify=b
// BIMODAL: s7f-u2-transfer-particles=b
// BIMODAL: s7f-u2-stove-three=b
// BIMODAL: s7f-u2-absorb-classify=b
// BIMODAL: s7f-u2-absorb-lab=b
// BIMODAL: s7f-u2-shc-compare=b
// BIMODAL: s7f-u2-shc-coastal=b
// BIMODAL: s7f-u2-heat-vs-temp=b
// BIMODAL: s7f-u2-thermoscope=b
// BIMODAL: s7f-u2-scales=b
// BIMODAL: s7f-u2-past-tech=b
// BIMODAL: s7f-u2-approaches-compare=b
// BIMODAL: s7f-u2-heating-adv=b
// BIMODAL: s7f-u2-heating-disadv=b
// BIMODAL: s7f-u2-pump-cycle=b
// BIMODAL: s7f-u2-insulation-past=b
// BIMODAL: s7f-u2-thermos=b
// BIMODAL: s7f-u2-needs-tech=b
// BIMODAL: s7f-u2-career-scenario=b
// BIMODAL: s7f-u2-thermometer-build=b
// BIMODAL: s7f-u2-calibrate=b
// BIMODAL: s7f-u2-thermometer-test=b
// BIMODAL: s7f-u2-thermometer-data=b
// BIMODAL: s7f-u2-variables-plateau=b
// BIMODAL: s7f-u2-experiment-chain=b
// BIMODAL: s7f-u2-tools-safety=b
// BIMODAL: s7f-u2-tools-accurate=b
// BIMODAL: s7f-u2-table-build=b
// BIMODAL: s7f-u2-graph-choice=b
// BIMODAL: s7f-u2-design-absorb=b
// BIMODAL: s7f-u2-design-challenge=b
// BIMODAL: s7f-u2-apparatus-choice=b
// BIMODAL: s7f-u2-graph-key=b
// BIMODAL: s7f-u2-display-absorb=b
// BIMODAL: s7f-u2-conclusion-support=b
// BIMODAL: s7f-u2-conclusion-refute=b
// BIMODAL: s7f-u2-absorption-prevoir=b
// BIMODAL: s7f-u2-securite-scenario=b
// Sciences 7, Unite 2 : La chaleur (SC7.4.1 a SC7.6.9), banque
// construite le Nov 16, 2026.
// Existing tests and question banks were reviewed only to gauge the expected depth and range of treatment. All items in this bank were written new for this app.
// Residus CORE : les questions de SC7.6.1 et SC7.6.2 evaluent le choix des
// methodes, l'etalonnage juge par ecrit et l'affichage des donnees; elles
// n'evaluent pas la construction materielle du thermometre par l'eleve.
// Les questions de SC7.6.4 et SC7.6.7 evaluent le jugement sur l'usage sur
// et precis des appareils; elles n'evaluent pas la manipulation reelle.
// Les questions de SC7.6.6 evaluent la conception d'experiences; la
// realisation est un travail de classe.

/* ---------- SC7.4.1 Instruments de mesure de la temperature ---------- */
E("s7f-u2-instrument-match", 2, ["SC7.4.1"], 1, "var", varset([
  function () {
    return mcq("Quel instrument mesure la température du corps en lisant le rayonnement émis par la peau, sans contact?", "Le thermomètre à infrarouge, qui capte le rayonnement émis par la surface", ["Le thermomètre à liquide, qui doit toucher la surface pendant un moment", "Le thermocouple, dont les fils doivent toucher la surface à mesurer", "Le thermomètre à bilame, dont la lame doit toucher la surface chaude"], "Le thermomètre à infrarouge mesure sans contact : il capte le rayonnement infrarouge émis par la surface. Les autres instruments exigent un contact avec l’objet mesuré.", {});
  },
  function () {
    return mcq("Quel instrument de mesure de la température utilise deux métaux soudés dont la jonction produit un signal électrique?", "Le thermocouple, formé de deux fils de métaux différents soudés ensemble", ["Le thermomètre à résistance, formé d’un fil dont la résistance varie toujours", "Le thermomètre à liquide, formé d’un liquide qui monte dans un tube scellé", "Le thermomètre à bilame, formé de deux lames qui se courbent en chauffant"], "Le thermocouple joint deux métaux différents : la jonction produit un signal électrique qui dépend de la température. Chaque instrument nommé fonctionne par un principe différent.", {});
  }
]), ["Relie chaque instrument à son principe de fonctionnement.", "Sans contact : un seul instrument lit un rayonnement."]);
E("s7f-u2-instrument-how", 2, ["SC7.4.1"], 1, "var", varset([
  function () {
    return mcq("Comment un thermomètre à liquide indique-t-il la température?", "Le liquide se dilate en chauffant et monte dans le tube gradué du thermomètre", ["Le liquide change de couleur en chauffant et teinte le tube gradué du thermomètre", "Le liquide bout en chauffant et remplit complètement le tube gradué du thermomètre", "Le liquide gèle en chauffant et descend dans le tube gradué du thermomètre"], "En chauffant, les particules du liquide s’agitent davantage et le liquide prend plus d’espace : il monte dans le tube. La hauteur atteinte indique la température sur l’échelle.", {});
  },
  function () {
    return mcq("Comment un thermostat à bilame commande-t-il un système de chauffage?", "La lame double se courbe quand la température change et ouvre ou ferme un contact", ["La lame double fond quand la température change et bloque le passage du courant", "La lame double vibre quand la température change et produit le courant du système", "La lame double gonfle quand la température change et pousse le liquide du système"], "Un bilame joint deux métaux qui se dilatent inégalement : la lame se courbe avec la température, ce qui ouvre ou ferme le contact qui commande le chauffage.", {});
  }
]), ["Chaque instrument transforme la température en un mouvement ou un signal lisible.", "Dilatation : c’est le principe du liquide et du bilame."]);
E("s7f-u2-thermometer-read", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return mcq("Un thermomètre à liquide plongé dans l’eau d’un bécher montre le liquide arrêté entre les marques 20 °C et 30 °C, exactement à la marque du milieu, chaque petite division valant 1 °C. Quelle est la lecture correcte si le liquide dépasse la marque 24 d’une division?", "25 °C, en lisant la hauteur du liquide à la hauteur des yeux", ["24 °C, en lisant la hauteur du liquide depuis le dessus du bécher", "26 °C, en lisant le bas du tube plutôt que la hauteur du liquide", "20 °C, en lisant la grande marque la plus proche sous le liquide"], "Chaque division vaut 1 °C : une division au-dessus de 24 donne 25 °C. On lit la hauteur de la colonne à la hauteur des yeux pour éviter une lecture faussée par l’angle.", {});
  },
  function () {
    return mcq("Pourquoi faut-il attendre avant de lire un thermomètre à liquide qu’on vient de plonger dans l’eau chaude?", "Parce que le liquide a besoin de temps pour atteindre la température de l’eau mesurée", ["Parce que le verre du thermomètre a besoin de temps pour changer de couleur", "Parce que l’échelle du thermomètre a besoin de temps pour devenir lisible", "Parce que l’eau a besoin de temps pour devenir plus chaude que le liquide"], "Le thermomètre indique sa propre température : il faut attendre que son liquide se réchauffe jusqu’à la température de l’eau, sinon la lecture est trop basse.", {});
  }
]), ["Une lecture exacte demande le bon instrument, bien placé et lu au bon moment.", "Le thermomètre mesure d’abord sa propre température."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. SC7.4.1 names instrument selection as its performance, so the indicator-wording ceiling caps the item: taught instrument properties (range, remote recording) matched to the described job. Indicator-wording ceiling.
// LEVELBASIS: s7f-u2-instrument-choose=match instrument properties to a measurement job (SC7.4.1)
E("s7f-u2-instrument-choose", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return mcq("Il faut surveiller la température à l’intérieur d’un four industriel très chaud et enregistrer les valeurs à distance, sans ouvrir le four. Quel instrument convient le mieux?", "Un thermocouple relié à un enregistreur, conçu pour les températures très élevées", ["Un thermomètre à liquide en verre, glissé par la porte entrouverte du four chaud", "Un thermomètre à bilame domestique, fixé à la poignée extérieure du four chaud", "Un thermomètre à infrarouge de cuisine, pointé une fois sur la porte du four"], "Le thermocouple supporte de très hautes températures et produit un signal électrique qu’on peut enregistrer à distance. Le thermomètre à liquide en verre se briserait et n’enregistre rien.", {});
  }
]), ["Énumère les exigences : chaleur extrême, mesure continue, distance.", "L’instrument gagnant satisfait les trois exigences à la fois."]);

/* Ajout du 19 novembre 2026 : comble l’écart de dénomination des
   réponses construites du Test 1 de l’unité 2 dans le plan d’épreuves.
   Le test ne porte que sur SC7.4.1, qui ne contenait aucune réponse
   construite, contre une cible de 3 points. Entrée jumelle de
   s7-u2-cr-instrument-jobs (même question, même niveau, même nombre
   de points). Voir Spec-French-Test-Map-2026-11-19.md, section 4. */
E("s7f-u2-cr-instrument-jobs", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return textq("Trois tâches de mesure de la température (3 points)\n(a) Une sauveteuse doit vérifier si la surface métallique d’une glissoire est trop chaude pour les enfants, sans la toucher elle-même. (1)\n(b) Un potier doit connaître la température à l’intérieur d’un four de cuisson en marche, bien au-delà du point d’ébullition de l’eau. (1)\n(c) Le propriétaire d’une serre veut que le chauffage se mette en marche et s’arrête tout seul selon la température de l’air, sans personne sur place. (1)\nPour chaque tâche, nomme l’instrument qui convient et dis pourquoi il convient.",
      ["(a) Un thermomètre à infrarouge : il lit le rayonnement émis par la surface, donc aucun contact n’est nécessaire.",
       "(b) Un thermocouple : il est conçu pour supporter et mesurer des températures bien au-delà de la portée d’un thermomètre en verre.",
       "(c) Un thermostat à bilame : la lame se courbe quand la température change et peut actionner l’interrupteur toute seule."],
      "<b>Réponse modèle :</b> (a) Un thermomètre à infrarouge : il mesure le rayonnement invisible émis par la surface chaude, donc la sauveteuse obtient la lecture à distance, sans toucher la glissoire. (b) Un thermocouple : ses fils soudés de deux métaux différents supportent la chaleur extrême d’un four en marche et transforment la température en signal électrique, là où un thermomètre à liquide en verre se briserait. (c) Un thermostat à bilame : ses deux métaux soudés se dilatent inégalement, la lame se courbe quand la température change, et cette courbure peut ouvrir et fermer l’interrupteur du chauffage toute seule.<br><br><b>Points d’attribution :</b> 1 point par tâche : l’instrument qui convient, nommé, avec la raison pour laquelle il répond aux conditions de la tâche.", {});
  },
  function () {
    return textq("Trois tâches de mesure de la température (3 points)\n(a) Une station météorologique enregistre la température de l’air jour et nuit et envoie chaque lecture par des fils jusqu’à un affichage situé dans un bâtiment. (1)\n(b) Une élève mesure la température d’une eau tiède dans un bécher pendant une expérience en classe. (1)\n(c) Une alarme de chaleur doit déclencher un interrupteur toute seule si l’air d’une salle d’entreposage dépasse une température réglée. (1)\nPour chaque tâche, nomme l’instrument qui convient et dis pourquoi il convient.",
      ["(a) Un thermomètre à résistance : la résistance électrique de sa sonde varie avec la température et le signal voyage par les fils jusqu’à l’affichage.",
       "(b) Un thermomètre à liquide en verre : l’instrument courant pour un liquide en laboratoire, lu directement selon la hauteur de la colonne.",
       "(c) Un bilame : il se courbe quand la température monte et peut déclencher l’interrupteur de l’alarme tout seul."],
      "<b>Réponse modèle :</b> (a) Un thermomètre à résistance : la résistance de sa sonde varie avec la température, et ce signal électrique peut être envoyé par des fils jusqu’à un affichage et enregistré, ce qu’exige une station météorologique. (b) Un thermomètre à liquide en verre : c’est l’outil habituel pour mesurer un liquide en laboratoire; le liquide se dilate en chauffant et la hauteur de la colonne donne directement la lecture. (c) Un bilame : deux métaux soudés se dilatent inégalement, la lame se courbe à mesure que la salle se réchauffe, et à la température réglée, la courbure déclenche l’interrupteur, donc l’alarme fonctionne sans surveillance.<br><br><b>Points d’attribution :</b> 1 point par tâche : l’instrument qui convient, nommé, avec la raison pour laquelle il répond aux conditions de la tâche.", {});
  }
]), ["Chaque tâche a une condition qui élimine la plupart des instruments : aucun contact, chaleur extrême, déclenchement automatique, signal par fils, liquide ordinaire.", "Nomme l’instrument et la condition qu’il satisfait, une tâche à la fois."]);

/* ---------- SC7.4.2 La temperature et le modele particulaire ---------- */
E("s7f-u2-temp-define", 2, ["SC7.4.2"], 1, "var", varset([
  function () {
    return mcq("Selon le modèle particulaire de la matière, qu’est-ce que la température d’une substance mesure?", "L’énergie cinétique moyenne des particules de la substance mesurée", ["La quantité totale de particules contenue dans la substance mesurée", "La grosseur moyenne des particules qui composent la substance mesurée", "L’espace total occupé par les particules de la substance mesurée"], "La température est liée au mouvement des particules : elle mesure leur énergie cinétique moyenne. Plus les particules bougent vite en moyenne, plus la température est élevée.", {});
  },
  function () {
    return mcq("Un élève réchauffe de l’eau dans un bécher. Au niveau des particules, que se passe-t-il quand la température monte?", "Les particules d’eau bougent en moyenne plus vite qu’avant le chauffage", ["Les particules d’eau deviennent en moyenne plus grosses qu’avant", "Les particules d’eau deviennent en moyenne plus nombreuses qu’avant", "Les particules d’eau cessent en moyenne de bouger entre elles"], "Chauffer ajoute de l’énergie aux particules : elles bougent plus vite en moyenne, ce qui correspond exactement à une température plus élevée.", {});
  }
]), ["Température et mouvement des particules vont ensemble.", "Ni la grosseur ni le nombre des particules ne changent quand on chauffe."]);
E("s7f-u2-particle-points", 2, ["SC7.4.2"], 1, "var", varset([
  function () {
    var q = mcq("Dans le schéma des particules, que représentent les petites flèches attachées aux particules?", "Le mouvement des particules, dont la longueur indique la vitesse moyenne", ["L’attraction des particules, dont la longueur indique la force moyenne", "La grosseur des particules, dont la longueur indique le diamètre moyen", "Le nombre des particules, dont la longueur indique la quantité moyenne"], "Les flèches montrent le mouvement : dans la rangée plus chaude, les flèches sont plus longues, car les particules bougent plus vite en moyenne.", {}); q.figure = s7fParticlePanelSVG(); return q;
  },
  function () {
    var q = mcq("Dans le schéma des particules, comment reconnaît-on la rangée la plus chaude?", "Ses particules portent les flèches les plus longues dans chaque état montré", ["Ses particules sont dessinées plus grosses que celles de la rangée froide", "Ses particules sont dessinées plus nombreuses que celles de la rangée froide", "Ses particules sont dessinées sans espace entre elles dans chaque état"], "La température se lit au mouvement : les flèches plus longues de la rangée chaude montrent des particules qui bougent plus vite en moyenne, dans les trois états.", {}); q.figure = s7fParticlePanelSVG(); return q;
  }
]), ["Compare les mêmes états entre les deux rangées du schéma.", "La seule chose qui change entre les rangées, c’est le mouvement."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught particle account of temperature recognized: the hotter sample's particles carry the greater average kinetic energy, among the standard misconceptions. Recognition test.
// LEVELBASIS: s7f-u2-particle-speed=recognize the particle account of temperature (SC7.4.2)
E("s7f-u2-particle-speed", 2, ["SC7.4.2"], 2, "var", varset([
  function () {
    return mcq("Deux échantillons d’eau, l’un à 20 °C et l’autre à 60 °C, contiennent exactement les mêmes particules d’eau. Quel énoncé compare correctement leurs particules?", "Les particules de l’échantillon à 60 °C ont une énergie cinétique moyenne plus grande", ["Les particules de l’échantillon à 60 °C sont devenues plus grosses que les autres", "Les particules de l’échantillon à 20 °C ont cessé tout mouvement entre elles", "Les deux échantillons ont des particules d’énergie cinétique moyenne égale"], "Les particules sont les mêmes; seule leur énergie de mouvement diffère. À 60 °C, l’énergie cinétique moyenne est plus grande, et même à 20 °C les particules bougent toujours.", {});
  }
]), ["Mêmes particules, températures différentes : une seule propriété peut différer.", "Le mouvement des particules ne cesse pas à basse température ordinaire."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical particle account produced in written form (collisions transfer energy until the average kinetic energy equalizes). Recognition test.
// LEVELBASIS: s7f-u2-cr-temp-explain=produce the particle account of heating to equilibrium (SC7.4.2)
E("s7f-u2-cr-temp-explain", 2, ["SC7.4.2"], 2, "var", varset([
  function () {
    return textq("Une soupe froide placée sur un élément chaud atteint peu à peu la même température que l’élément. Explique ce qui se passe au niveau des particules, de l’élément jusqu’à la soupe, en utilisant le modèle particulaire de la matière. (3 points)", ["les particules de l’élément chaud bougent très vite et transmettent leur énergie par collisions", "l’énergie passe de particule en particule jusqu’à la soupe, dont les particules bougent de plus en plus vite", "l’équilibre est atteint quand les particules des deux côtés ont la même énergie cinétique moyenne"], "<b>Réponse modèle :</b> Les particules de l’élément chaud vibrent et bougent très vite, car sa température est élevée. Au contact, elles entrent en collision avec les particules du contenant, puis avec celles de la soupe, et leur transmettent une partie de leur énergie. Les particules de la soupe bougent alors de plus en plus vite : sa température monte. Le transfert se poursuit jusqu’à ce que les particules des deux côtés aient la même énergie cinétique moyenne, c’est-à-dire la même température.<br><br><b>Points d’attribution :</b> 1 point pour le point de départ (les particules chaudes bougent vite). 1 point pour le mécanisme de transfert par collisions de particule en particule. 1 point pour l’équilibre décrit comme une énergie cinétique moyenne devenue égale.", {});
  }
]), ["Pense en chaîne : élément, contenant, soupe, collision par collision.", "L’équilibre thermique est un équilibre d’énergie moyenne des particules."]);

/* ---------- SC7.4.3 Les etats de la matiere et la temperature ---------- */
E("s7f-u2-states-compare", 2, ["SC7.4.3"], 1, "var", varset([
  function () {
    return mcq("Quand on chauffe un solide, un liquide et un gaz de la même substance, lequel se dilate généralement le plus pour le même réchauffement?", "Le gaz, dont les particules libres s’écartent beaucoup plus les unes des autres", ["Le solide, dont les particules liées s’écartent beaucoup plus les unes des autres", "Le liquide, dont les particules serrées s’écartent beaucoup plus les unes des autres", "Les trois états se dilatent exactement autant pour le même réchauffement donné"], "Les particules d’un gaz sont déjà libres et éloignées : en chauffant, elles bougent plus vite et occupent beaucoup plus d’espace. Les solides, aux particules liées, se dilatent le moins.", {});
  },
  function () {
    return mcq("Pourquoi un liquide se dilate-t-il plus qu’un solide quand on les chauffe autant?", "Parce que ses particules, moins liées, peuvent s’écarter davantage les unes des autres", ["Parce que ses particules deviennent plus grosses que celles du solide chauffé autant", "Parce que ses particules se multiplient quand la température du liquide augmente", "Parce que ses particules cessent de s’attirer dès que la température du liquide monte"], "Dans un liquide, les particules glissent les unes contre les autres et sont moins retenues que dans un solide : le réchauffement les écarte davantage, donc la dilatation est plus grande.", {});
  }
]), ["Compare la liberté des particules dans chaque état.", "Plus les particules sont libres, plus la dilatation est grande."]);
E("s7f-u2-expansion-scenario", 2, ["SC7.4.3"], 2, "var", varset([
  function () {
    return mcq("Par une chaude journée d’été, une porte métallique qui fermait bien en hiver coince dans son cadre. Quelle explication est correcte?", "Le métal de la porte s’est dilaté avec la chaleur et remplit davantage son cadre", ["Le métal de la porte s’est contracté avec la chaleur et force contre son cadre", "Le cadre de la porte s’est dilaté vers l’intérieur sous l’effet du froid hivernal", "L’humidité de l’été a fait gonfler le métal de la porte comme elle gonfle le bois"], "En chauffant, les particules du métal vibrent davantage et le métal se dilate : la porte occupe plus d’espace et coince. Le froid, lui, contracte les matériaux.", {});
  },
  function () {
    return mcq("On laisse des espaces entre les sections d’un pont d’acier. À quoi servent ces joints de dilatation?", "Ils laissent l’acier se dilater par temps chaud sans pousser ni déformer la structure", ["Ils laissent l’eau de pluie s’écouler sous le pont pendant les orages de l’été", "Ils laissent passer les vibrations des véhicules qui traversent le pont chaque jour", "Ils laissent l’acier se contracter par temps chaud sans tirer sur la structure"], "L’acier se dilate quand il chauffe : sans joints, les sections se pousseraient et déformeraient le pont. Les joints absorbent ce changement de longueur.", {});
  }
]), ["Chaleur : dilatation. Froid : contraction. Pars de là.", "Le scénario décrit un matériau qui prend plus de place qu’avant."]);
E("s7f-u2-states-heated", 2, ["SC7.4.3"], 2, "var", varset([
  function () {
    return mcq("Un ballon gonflé placé au soleil devient plus ferme et tendu, sans qu’on y ajoute d’air. Quelle explication particulaire est correcte?", "Les particules d’air chauffées frappent les parois plus fort et plus souvent qu’avant", ["Les particules d’air chauffées deviennent plus nombreuses à l’intérieur du ballon", "Les particules d’air chauffées deviennent plus lourdes et tombent au fond du ballon", "Les particules d’air chauffées se collent aux parois et gonflent le caoutchouc du ballon"], "L’air chauffé a des particules plus rapides : elles frappent les parois plus fort et plus souvent, ce qui tend le ballon. Le nombre de particules n’a pas changé.", {});
  }
]), ["Même quantité d’air, température plus élevée : que font les particules?", "La fermeté vient des collisions contre les parois."]);
E("s7f-u2-cr-expansion", 2, ["SC7.4.3"], 2, "var", varset([
  function () {
    return textq("Un thermomètre à liquide et une bande bimétallique utilisent tous les deux la dilatation. Explique, pour CHACUN des deux dispositifs, comment la dilatation produit l’indication de température, en nommant ce qui se dilate et ce qui bouge visiblement. (3 points)", ["thermomètre : le liquide se dilate plus que le verre et monte dans le tube; la hauteur indique la température", "bilame : deux métaux se dilatent inégalement, la bande se courbe; la courbure déplace une aiguille ou un contact"], "<b>Réponse modèle :</b> Thermomètre à liquide : en chauffant, le liquide du réservoir se dilate davantage que le verre; il est poussé dans le tube étroit, et la hauteur de la colonne indique la température sur l’échelle. Bande bimétallique : deux métaux soudés se dilatent de quantités différentes quand la température change; la bande se courbe donc d’un côté ou de l’autre, et ce mouvement déplace une aiguille ou ouvre et ferme un contact électrique.<br><br><b>Points d’attribution :</b> 1 point pour le liquide qui se dilate et monte dans le tube. 1 point pour les deux métaux qui se dilatent inégalement et courbent la bande. 1 point pour le lien, dans chaque cas, entre le mouvement produit et l’indication de température.", {});
  }
]), ["Deux dispositifs, un même principe : la dilatation inégale ou visible.", "Pour chacun, nomme ce qui se dilate et ce que l’œil voit bouger."]);

/* ---------- SC7.4.4 Les changements d'etat ---------- */
E("s7f-u2-change-name", 2, ["SC7.4.4"], 1, "var", varset([
  function () {
    return mcq("De la buée se forme sur un miroir froid pendant une douche chaude. Quel changement d’état se produit?", "La condensation, quand la vapeur d’eau devient liquide au contact du miroir froid", ["L’évaporation, quand l’eau liquide devient vapeur au contact du miroir froid", "La fusion, quand la glace du miroir devient liquide sous la chaleur de la douche", "La congélation, quand la vapeur d’eau devient solide au contact du miroir froid"], "La vapeur d’eau de l’air chaud perd de l’énergie au contact du miroir froid et redevient liquide : c’est la condensation.", {});
  },
  function () {
    return mcq("Un glaçon laissé sur le comptoir devient une flaque d’eau. Quel changement d’état se produit?", "La fusion, quand la glace solide devient liquide en absorbant de l’énergie", ["La congélation, quand l’eau solide devient liquide en perdant de l’énergie", "L’évaporation, quand la glace solide devient vapeur en absorbant de l’énergie", "La condensation, quand l’eau liquide devient solide en perdant de l’énergie"], "Le passage du solide au liquide s’appelle la fusion : la glace absorbe l’énergie de la pièce et ses particules se libèrent de leur arrangement fixe.", {});
  }
]), ["Nomme l’état de départ et l’état d’arrivée, puis le nom suit.", "Solide vers liquide : fusion. Gaz vers liquide : condensation."]);
E("s7f-u2-plateau-read", 2, ["SC7.4.4"], 2, "var", varset([
  function () {
    var q = mcq("La courbe de chauffage montre la température d’une substance chauffée régulièrement. Pendant le plateau de la courbe, que se passe-t-il?", "La substance change d’état pendant que sa température reste constante sur le plateau", ["La substance cesse d’absorber l’énergie pendant que sa température reste constante", "La substance change de composition pendant que sa température augmente sur le plateau", "La substance se contracte pendant que sa température diminue lentement sur le plateau"], "Sur un plateau, l’énergie absorbée sert à briser les liens entre les particules pour changer d’état : la température ne monte pas tant que le changement n’est pas terminé.", {}); q.figure = s7fHeatingCurveSVG(0, 100, 25, 120); return q;
  },
  function () {
    var q = mcq("Sur la courbe de chauffage, à quelles températures se produisent les deux changements d’état de cette substance?", "À 0 °C pour la fusion et à 100 °C pour l’ébullition de la substance chauffée", ["À 20 °C pour la fusion et à 80 °C pour l’ébullition de la substance chauffée", "À 0 °C pour la congélation et à 100 °C pour la condensation de la substance", "À 50 °C pour la fusion et à 100 °C pour l’ébullition de la substance chauffée"], "Les deux plateaux de la courbe se situent à 0 °C et à 100 °C : ce sont les températures des changements d’état, la fusion puis l’ébullition, pendant le chauffage.", {}); q.figure = s7fHeatingCurveSVG(0, 100, 25, 120); return q;
  }
]), ["Un plateau signifie : énergie absorbée, température constante.", "Lis les valeurs des plateaux sur l’axe des températures."]);
E("s7f-u2-change-particles", 2, ["SC7.4.4"], 2, "var", varset([
  function () {
    return mcq("Pendant l’évaporation à la surface d’une flaque, quelles particules quittent le liquide en premier?", "Les particules de la surface qui ont le plus d’énergie cinétique à ce moment-là", ["Les particules du fond qui ont le moins d’énergie cinétique à ce moment-là", "Les particules de la surface qui sont les plus grosses de tout le liquide entier", "Toutes les particules du liquide en même temps, dès que le soleil brille dessus"], "L’évaporation est un phénomène de surface : seules les particules de surface assez énergiques échappent aux attractions du liquide. C’est pourquoi une flaque s’évapore sans bouillir.", {});
  }
]), ["L’évaporation se passe à la surface, pas dans tout le liquide.", "Il faut assez d’énergie pour vaincre les attractions du liquide."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical plateau account produced in written form (the energy breaks the solid's bonds while the average kinetic energy, and so the temperature, holds). Recognition test.
// LEVELBASIS: s7f-u2-cr-plateau=produce the particle account of a melting plateau (SC7.4.4)
E("s7f-u2-cr-plateau", 2, ["SC7.4.4"], 2, "var", varset([
  function () {
    return textq("On chauffe régulièrement de la glace pilée et on consigne sa température. Elle monte jusqu’à 0 °C, reste à 0 °C pendant que la glace fond, puis remonte. Explique, avec le modèle particulaire, pourquoi la température reste à 0 °C pendant la fusion même si le chauffage continue. (3 points)", ["avant la fusion, l’énergie augmente l’énergie cinétique des particules, donc la température monte", "pendant la fusion, l’énergie sert à briser les liens qui tiennent les particules en arrangement solide", "l’énergie cinétique moyenne ne change pas pendant la fusion, donc la température reste à 0 °C"], "<b>Réponse modèle :</b> Avant 0 °C, l’énergie fournie augmente l’énergie cinétique des particules de la glace : la température monte. À 0 °C, l’énergie fournie change de travail : elle sert à briser les liens qui maintiennent les particules dans l’arrangement fixe du solide, pour former le liquide. Pendant tout ce temps, l’énergie cinétique moyenne des particules ne change pas, donc la température reste à 0 °C. Quand toute la glace est fondue, l’énergie recommence à augmenter l’énergie cinétique des particules d’eau, et la température remonte.<br><br><b>Points d’attribution :</b> 1 point pour l’énergie qui augmente l’énergie cinétique avant le plateau. 1 point pour l’énergie employée à briser les liens pendant la fusion. 1 point pour le lien entre énergie cinétique moyenne constante et température constante.", {});
  }
]), ["Demande-toi où va l’énergie si elle ne fait pas monter la température.", "Température égale énergie cinétique moyenne : si l’une est constante, l’autre aussi."]);

/* ---------- SC7.4.5 Conduction, convection et rayonnement ---------- */
E("s7f-u2-transfer-classify", 2, ["SC7.4.5"], 1, "var", varset([
  function () {
    return mcq("Une cuillère de métal laissée dans une soupe chaude devient chaude jusqu’au manche. De quel mode de transmission de la chaleur s’agit-il?", "La conduction, de particule en particule le long du métal de la cuillère", ["La convection, par un courant de soupe chaude qui monte le long du manche", "Le rayonnement, par les ondes émises par la soupe vers le manche exposé", "La conduction, par l’air chaud qui circule librement autour de la cuillère"], "Dans un solide, la chaleur se transmet de particule en particule par collisions : c’est la conduction, qui fait chauffer le manche de proche en proche.", {});
  },
  function () {
    return mcq("On sent la chaleur d’un feu de camp sur son visage, à distance, sans toucher les flammes et sans vent. De quel mode de transmission s’agit-il?", "Le rayonnement, qui transporte l’énergie en ondes sans matière intermédiaire", ["La conduction, qui transporte l’énergie de particule en particule dans l’air", "La convection, qui transporte l’énergie par un courant d’air dirigé vers le visage", "Le rayonnement, qui transporte l’énergie seulement quand un liquide la conduit"], "Le rayonnement voyage en ondes (infrarouges) et n’a besoin d’aucune matière : c’est ainsi que la chaleur du feu atteint le visage à distance.", {});
  }
]), ["Contact dans un solide : conduction. Courant dans un fluide : convection. Ondes à distance : rayonnement.", "Le mode se reconnaît au mécanisme, pas à la source."]);
E("s7f-u2-transfer-particles", 2, ["SC7.4.5"], 1, "var", varset([
  function () {
    return mcq("Dans la convection, comment la chaleur se déplace-t-elle d’un endroit à l’autre?", "La matière chaude, devenue moins dense, monte et est remplacée par de la matière plus froide", ["Les particules transmettent leur énergie de proche en proche sans se déplacer elles-mêmes", "Les ondes traversent la matière et la réchauffent sans déplacer aucune de ses parties", "La matière froide, devenue plus dense, monte et pousse la matière chaude vers le bas"], "Dans la convection, c’est la matière elle-même qui se déplace : chauffée, elle se dilate, devient moins dense et monte, pendant que la matière froide descend prendre sa place.", {});
  }
]), ["Convection : la matière bouge. Conduction : seule l’énergie bouge.", "Chaud et moins dense monte; froid et plus dense descend."]);
E("s7f-u2-transfer-compare", 2, ["SC7.4.5"], 2, "var", varset([
  function () {
    return mcq("Quel énoncé compare correctement la conduction et le rayonnement?", "La conduction exige un contact de matière, tandis que le rayonnement traverse même le vide", ["La conduction traverse le vide, tandis que le rayonnement exige un contact de matière", "La conduction et le rayonnement exigent tous les deux un courant de matière en mouvement", "La conduction et le rayonnement ne fonctionnent tous les deux que dans les métaux chauds"], "La conduction passe de particule en particule dans la matière : il faut un milieu. Le rayonnement voyage en ondes et traverse le vide, comme la chaleur du soleil qui atteint la Terre.", {});
  }
]), ["Une question décide : le mode a-t-il besoin de matière pour voyager?", "La chaleur du soleil traverse le vide de l’espace : un seul mode le peut."]);
E("s7f-u2-stove-three", 2, ["SC7.4.5"], 2, "var", varset([
  function () {
    return mcq("Une poêle sur un élément électrique rougi chauffe l’eau qu’elle contient. Quel ensemble associe correctement les trois modes à cette scène?", "Conduction de l’élément à la poêle, convection dans l’eau, rayonnement de l’élément rougi", ["Convection de l’élément à la poêle, conduction dans l’eau, rayonnement de l’élément rougi", "Rayonnement de l’élément à la poêle, conduction dans l’eau, convection de l’élément rougi", "Conduction de l’élément à la poêle, rayonnement dans l’eau, convection de l’élément rougi"], "L’élément touche la poêle : conduction. L’eau chauffée circule en courants : convection. L’élément rougi émet des ondes qu’on sent à distance : rayonnement.", {});
  }
]), ["Associe chaque mode à son mécanisme dans la scène, un par un.", "L’eau qui circule est la convection; le contact est la conduction."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The three taught heat transfer accounts placed in the greenhouse scene, each with its mechanism. Recognition test.
// LEVELBASIS: s7f-u2-cr-transfer-explain=place the three heat transfer processes in a scene (SC7.4.5)
E("s7f-u2-cr-transfer-explain", 2, ["SC7.4.5"], 2, "var", varset([
  function () {
    return textq("Une journée d’hiver ensoleillée réchauffe une serre de trois façons. Donne un exemple précis de conduction, de convection et de rayonnement dans la serre, et explique le mécanisme de chacun en une phrase. (3 points)", ["rayonnement : les ondes du soleil traversent la vitre et réchauffent les surfaces de la serre", "conduction : une surface chaude transmet la chaleur par contact (par exemple une dalle ou un contenant chauffé qui réchauffe le sol ou l’eau par contact)", "convection : l’air chaud monte et circule dans la serre, distribuant la chaleur"], "<b>Réponse modèle :</b> Rayonnement : les ondes infrarouges du soleil traversent la vitre et sont absorbées par les surfaces de la serre, qui se réchauffent sans aucun contact. Conduction : une dalle sombre chauffée par le soleil transmet sa chaleur par contact au sol et aux contenants posés dessus, de particule en particule. Convection : l’air réchauffé au sol devient moins dense, monte, puis redescend en se refroidissant, ce qui fait circuler la chaleur dans toute la serre.<br><br><b>Points d’attribution :</b> 1 point pour le rayonnement avec son mécanisme (ondes absorbées, sans contact). 1 point pour la conduction avec son mécanisme (contact, de particule en particule). 1 point pour la convection avec son mécanisme (la matière chaude qui monte et circule).", {});
  }
]), ["Un mode par mécanisme : ondes, contact, circulation.", "Chaque exemple doit se passer réellement dans une serre ensoleillée."]);

/* ---------- SC7.4.6 Absorption de la chaleur radiante ---------- */
E("s7f-u2-absorb-classify", 2, ["SC7.4.6"], 1, "var", varset([
  function () {
    return mcq("Deux boîtes identiques, l’une peinte en noir mat et l’autre en blanc brillant, sont placées au soleil. Laquelle se réchauffe le plus vite?", "La boîte noire et mate, car les surfaces foncées et mates absorbent plus de rayonnement", ["La boîte blanche et brillante, car les surfaces claires absorbent plus de rayonnement", "Les deux boîtes se réchauffent également, car la couleur ne change rien à l’absorption", "La boîte blanche et brillante, car les surfaces lisses absorbent toujours plus de chaleur"], "Les surfaces foncées et mates absorbent une plus grande partie du rayonnement reçu; les surfaces claires et brillantes en réfléchissent davantage. La boîte noire se réchauffe donc plus vite.", {});
  },
  function () {
    return mcq("Pourquoi les vêtements d’été sont-ils souvent pâles dans les régions très ensoleillées?", "Parce que les surfaces pâles réfléchissent une grande partie du rayonnement du soleil", ["Parce que les surfaces pâles absorbent une grande partie du rayonnement du soleil", "Parce que les surfaces pâles produisent elles-mêmes de la fraîcheur au soleil", "Parce que les surfaces pâles empêchent complètement la chaleur d’atteindre le corps"], "Une surface pâle réfléchit une bonne partie du rayonnement solaire au lieu de l’absorber : le vêtement et la personne restent plus frais.", {});
  }
]), ["Absorber ou réfléchir : la couleur et le fini décident du partage.", "Foncé et mat absorbe; clair et brillant réfléchit."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The steeper curve read off the cans graph: the lab's taught absorption conclusion recognized. Makeup divergence from the English counterpart at the same level: the English key also carried the lab's control caution. Recognition test.
// LEVELBASIS: s7f-u2-absorb-lab=read the absorption conclusion from a heating graph (SC7.4.6)
E("s7f-u2-absorb-lab", 2, ["SC7.4.6"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre la température de deux boîtes, l’une foncée et l’autre claire, placées sous la même lampe. Quelle conclusion les données appuient-elles?", "La surface foncée absorbe le rayonnement plus vite, car sa température monte plus rapidement sous la lampe", ["La surface claire absorbe le rayonnement plus vite, car sa température monte plus rapidement sous la lampe", "Les deux surfaces absorbent également, car leurs températures finales sous la lampe sont identiques", "La lampe réchauffe seulement la boîte foncée, car la boîte claire ne reçoit aucun rayonnement du tout"], "Sous la même lampe, la courbe de la boîte foncée monte plus vite : sa surface absorbe une plus grande partie du rayonnement et se réchauffe plus rapidement.", {}); q.figure = s7fAbsorbGraphSVG([0, 5, 10, 15, 20], [20, 27, 33, 38, 42], [20, 23, 26, 28, 30]); return q;
  }
]), ["Même lampe, mêmes conditions : seule la surface diffère.", "Compare les pentes des deux courbes, pas seulement les valeurs finales."]);
E("s7f-u2-cr-absorb", 2, ["SC7.4.6"], 2, "var", varset([
  function () {
    return textq("Un jardinier hésite entre un tuyau d’arrosage noir et un tuyau pâle pour alimenter en eau tiède une petite serre au printemps. Conseille un choix et appuie-le sur la façon dont les surfaces absorbent la chaleur radiante, en nommant l’effet attendu sur l’eau du tuyau. (2 points)", ["le tuyau noir, car les surfaces foncées absorbent plus de rayonnement solaire", "l’eau du tuyau noir se réchauffera davantage au soleil que celle du tuyau pâle"], "<b>Réponse modèle :</b> Je conseille le tuyau noir. Les surfaces foncées absorbent une plus grande partie du rayonnement du soleil que les surfaces pâles, qui en réfléchissent davantage. Au soleil du printemps, le tuyau noir se réchauffera donc davantage et transmettra cette chaleur à l’eau qu’il contient, ce qui donnera une eau d’arrosage plus tiède pour la serre.<br><br><b>Points d’attribution :</b> 1 point pour le choix du tuyau noir, lié à l’absorption plus forte des surfaces foncées. 1 point pour l’effet attendu sur l’eau, expliqué par le transfert de la chaleur du tuyau à l’eau.", {});
  }
]), ["Le choix suit la règle d’absorption : foncé absorbe, pâle réfléchit.", "Termine la chaîne : surface chauffée, puis eau réchauffée."]);

/* ---------- SC7.4.7 Chaleurs massiques comparees ---------- */
E("s7f-u2-shc-compare", 2, ["SC7.4.7"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre la hausse de température de masses égales d’eau, d’aluminium, de ciment et d’acier qui reçoivent la même quantité d’énergie. Quel énoncé est correct?", "L’eau a la plus grande chaleur massique, car sa température monte le moins pour la même énergie reçue", ["L’eau a la plus petite chaleur massique, car sa température monte le moins pour la même énergie reçue", "L’acier a la plus grande chaleur massique, car sa température monte le plus pour la même énergie reçue", "Les quatre matériaux ont la même chaleur massique, car ils reçoivent la même quantité d’énergie"], "La chaleur massique mesure l’énergie nécessaire pour élever la température d’un matériau. À énergie égale, celui qui se réchauffe le moins, l’eau, a la plus grande chaleur massique.", {}); q.figure = s7fSHCBarsSVG([{name: 'Eau', rise: 5}, {name: 'Glace', rise: 10}, {name: 'Ciment', rise: 24}, {name: 'Aluminium', rise: 23}, {name: 'Acier', rise: 45}]); return q;
  },
  function () {
    return mcq("Des masses égales d’eau et de sable reçoivent la même énergie du soleil pendant une heure. Le sable devient brûlant pendant que l’eau reste fraîche. Quelle propriété explique cette différence?", "La chaleur massique de l’eau est beaucoup plus grande que celle du sable exposé au soleil", ["La chaleur massique du sable est beaucoup plus grande que celle de l’eau exposée au soleil", "La température du sable augmente parce que le sable absorbe toute l’énergie sans exception", "La température de l’eau n’augmente jamais, quelle que soit l’énergie qu’elle reçoit du soleil"], "L’eau exige beaucoup plus d’énergie pour élever sa température : sa chaleur massique est grande. Le sable, de faible chaleur massique, se réchauffe vite avec la même énergie.", {});
  }
]), ["À énergie égale, la plus petite hausse signale la plus grande chaleur massique.", "Le graphique compare des masses égales qui reçoivent la même énergie."]);
E("s7f-u2-shc-coastal", 2, ["SC7.4.7"], 2, "var", varset([
  function () {
    return mcq("Les localités côtières de Terre-Neuve-et-Labrador ont des étés plus frais et des hivers moins froids que les localités de l’intérieur. Quel rôle joue l’océan dans ce climat plus doux?", "L’eau de l’océan, de grande chaleur massique, se réchauffe et se refroidit lentement, ce qui adoucit les températures voisines", ["L’eau de l’océan, de faible chaleur massique, change de température très vite, ce qui adoucit les températures voisines", "L’eau de l’océan ne change jamais de température, ce qui fige complètement les températures des localités voisines", "L’eau de l’océan transmet instantanément sa chaleur aux localités, ce qui rend leurs étés aussi chauds qu’à l’intérieur"], "Parce que l’eau a une grande chaleur massique, l’océan emmagasine l’énergie l’été et la rend lentement l’hiver : les températures côtières varient moins que celles de l’intérieur.", {});
  }
]), ["Le même principe que le sable et l’eau de la plage, à l’échelle d’une région.", "Grande chaleur massique égale changements de température lents."]);
E("s7f-u2-heat-vs-temp", 2, ["SC7.4.7"], 1, "var", varset([
  function () {
    return mcq("Une tasse d’eau bouillante et une baignoire d’eau tiède : laquelle contient le plus d’énergie thermique totale?", "La baignoire d’eau tiède, car sa très grande quantité d’eau contient plus d’énergie au total", ["La tasse d’eau bouillante, car sa température élevée lui donne plus d’énergie au total", "Les deux contiennent exactement la même énergie thermique, car l’eau est la même substance", "La tasse d’eau bouillante, car l’énergie thermique dépend uniquement de la température mesurée"], "La température mesure l’énergie moyenne par particule, mais l’énergie totale dépend aussi de la quantité de matière. La baignoire contient énormément plus d’eau : son énergie thermique totale est plus grande, même à température plus basse.", {});
  }
]), ["Température : moyenne par particule. Énergie totale : moyenne fois quantité.", "Une très grande masse tiède peut contenir plus d’énergie qu’une petite masse chaude."]);

/* ---------- SC7.5.1 Activites personnelles et temperature ---------- */
E("s7f-u2-familiar-temp", 2, ["SC7.5.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces activités personnelles dépend le plus directement de la mesure de la température?", "Vérifier la température d’un four avant d’y mettre un pain à cuire au repas", ["Choisir la couleur d’un chandail avant de partir pour l’école le matin", "Compter les marches d’un escalier avant de monter à l’étage de la maison", "Plier les vêtements avant de les ranger dans le tiroir de la chambre"], "Régler et vérifier un four, c’est mesurer et contrôler une température pour réussir une cuisson : l’activité dépend directement de la température.", {});
  },
  function () {
    return mcq("Un joueur de hockey vérifie la glace et l’air de l’aréna avant un match. Quel lien avec la température est le plus direct?", "La dureté de la glace dépend de sa température, ce qui change le glissement des patins", ["La couleur des chandails dépend de la température de l’air dans l’aréna du match", "Le nombre de joueurs dépend de la température de la glace pendant le match entier", "La durée du match dépend entièrement de la température mesurée avant le match"], "Une glace plus froide est plus dure et plus rapide; une glace plus chaude est plus molle et plus lente. La température de la glace influence directement le jeu.", {});
  }
]), ["Cherche l’activité où une valeur de température change une décision.", "Formel ou informel, le lien doit passer par la température elle-même."]);
E("s7f-u2-activity-temp", 2, ["SC7.5.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces situations informelles montre la température qui guide un choix personnel?", "Mettre un manteau chaud après avoir vu qu’il fait moins 10 °C dehors ce matin", ["Mettre un manteau chaud parce que sa couleur s’accorde avec le pantalon du jour", "Choisir un manteau parce qu’il est accroché le plus près de la porte d’entrée", "Porter un manteau parce que tous les amis en portent un semblable cette saison"], "Le choix est guidé par une température mesurée (moins 10 °C) : c’est un lien direct entre une activité personnelle et la température.", {});
  }
]), ["Le thermomètre doit jouer un rôle dans la décision.", "Les autres choix reposent sur la couleur, la commodité ou l’habitude."]);

/* ---------- SC7.5.2 Technologies anciennes de mesure ---------- */
E("s7f-u2-thermoscope", 2, ["SC7.5.2"], 1, "var", varset([
  function () {
    return mcq("Comment le thermomètre à air de Galilée indiquait-il un changement de température?", "L’air emprisonné se dilatait ou se contractait et faisait monter ou descendre l’eau du tube", ["Un liquide coloré montait dans un tube scellé gradué selon une échelle fixe et précise", "Une aiguille tournait sur un cadran divisé en degrés égaux comme les horloges de l’époque", "Des billes de verre flottaient ou coulaient selon la température exacte de la pièce mesurée"], "Le thermoscope de Galilée utilisait l’air : réchauffé, l’air se dilatait et repoussait l’eau du tube; refroidi, il se contractait et l’eau remontait. Il montrait des changements, sans échelle de degrés précise.", {});
  },
  function () {
    return mcq("Quelle limite partageaient les premiers instruments de mesure de la température?", "Ils montraient qu’il faisait plus chaud ou plus froid, sans échelle commune et précise de degrés", ["Ils donnaient des lectures en degrés Celsius identiques à celles des instruments actuels", "Ils fonctionnaient seulement à l’extérieur, jamais à l’intérieur des maisons de l’époque", "Ils mesuraient la température sans utiliser la dilatation d’une substance quelconque"], "Les premiers thermomètres à air et à liquide indiquaient des variations, mais chaque instrument avait ses repères : il a fallu des points fixes et des échelles communes pour comparer les lectures.", {});
  }
]), ["Les premiers instruments montraient un changement avant de mesurer un nombre.", "Sans points fixes partagés, deux instruments ne s’accordent pas."]);
E("s7f-u2-scales", 2, ["SC7.5.2"], 1, "var", varset([
  function () {
    return mcq("Quels points fixes ont permis de graduer les premiers thermomètres à liquide de façon reproductible?", "La température de la glace qui fond et celle de l’eau qui bout, mesurées dans des conditions définies", ["La température du corps humain et celle d’une journée d’été, mesurées dans des conditions variables", "La température d’un four de cuisine et celle d’une cave, mesurées dans des maisons différentes", "La température du soleil levant et celle de la nuit, mesurées à des saisons différentes de l’année"], "La glace fondante et l’eau bouillante donnent les mêmes températures partout (à pression égale) : ce sont des points fixes fiables pour graduer une échelle.", {});
  }
]), ["Un point fixe doit être le même partout et en tout temps.", "La glace qui fond garde sa température tant qu’elle fond."]);
E("s7f-u2-past-tech", 2, ["SC7.5.2"], 2, "var", varset([
  function () {
    return mcq("Un musée expose un thermomètre à liquide ancien, sans chiffres, avec seulement des perles de verre comme repères. Qu’est-ce que cet objet nous apprend sur la mesure de la température autrefois?", "On pouvait comparer les jours plus chauds et plus froids avant de pouvoir nommer des températures exactes en degrés", ["On mesurait déjà les températures en degrés Celsius exacts, mais on préférait cacher les chiffres aux visiteurs", "On ne s’intéressait pas du tout à la température avant l’invention des thermomètres numériques modernes", "On utilisait les thermomètres seulement comme décorations, sans jamais observer la hauteur du liquide dedans"], "Des repères sans échelle chiffrée permettaient des comparaisons (plus chaud, plus froid) avant que des échelles communes en degrés rendent les lectures exactes et partageables.", {});
  }
]), ["L’objet montre une étape : comparer avant de quantifier.", "Les perles sont des repères, pas des degrés."]);

/* ---------- SC7.5.3 Technologies de chauffage a Terre-Neuve-et-Labrador ---------- */
E("s7f-u2-heating-tech", 2, ["SC7.5.3"], 1, "var", varset([
  function () {
    return mcq("Laquelle des technologies suivantes sert aujourd’hui à chauffer des maisons à Terre-Neuve-et-Labrador?", "La pompe à chaleur air-air, qui déplace la chaleur de l’air extérieur vers l’intérieur de la maison", ["Le poêle à bois, qui déplace la chaleur de l’air extérieur vers l’intérieur de la maison sans brûler", "La chaudière à mazout, qui capte la chaleur du soleil pour la distribuer dans toute la maison", "Le chauffage électrique, qui brûle un combustible dans un foyer fermé au sous-sol de la maison"], "La pompe à chaleur air-air déplace la chaleur au lieu de la produire par combustion : c’est une technologie de chauffage domestique actuelle dans la province. Chaque autre choix mélange deux technologies.", {});
  },
  function () {
    return mcq("Quel ensemble ne contient que des technologies de chauffage domestique utilisées autrefois ou aujourd’hui dans la province?", "Poêle à bois, chaudière à mazout et chauffage électrique à plinthes dans les maisons", ["Poêle à bois, panneau solaire de piscine et chauffage électrique à plinthes dans les maisons", "Chaudière à mazout, fournaise de forge et poêle à bois pour les ateliers des forgerons", "Chauffage électrique, foyer extérieur de camping et radiateur de voiture pour les maisons"], "Le poêle à bois (autrefois et encore), la chaudière à mazout et les plinthes électriques sont des technologies de chauffage de maisons dans la province.", {});
  }
]), ["Vérifie chaque technologie : sert-elle à chauffer une maison, ici?", "Un seul ensemble ne contient aucun intrus."]);
E("s7f-u2-cr-heating-example", 2, ["SC7.5.3"], 2, "var", varset([
  function () {
    return textq("Donne un exemple d’une technologie de chauffage utilisée autrefois à Terre-Neuve-et-Labrador et un exemple d’une technologie utilisée de nos jours. Pour chacune, dis en une phrase comment elle produit ou déplace la chaleur. (2 points)", ["autrefois : le poêle à bois, qui produit la chaleur en brûlant du bois (ou la chaudière à mazout, qui brûle du mazout)", "de nos jours : la pompe à chaleur, qui déplace la chaleur de l’extérieur vers l’intérieur (ou le chauffage électrique, qui transforme l’électricité en chaleur)"], "<b>Réponse modèle :</b> Autrefois : le poêle à bois, qui produit la chaleur en brûlant du bois dans un foyer et la diffuse dans la pièce. De nos jours : la pompe à chaleur air-air, qui ne brûle rien; elle capte la chaleur de l’air extérieur, même froid, et la déplace à l’intérieur de la maison.<br><br><b>Points d’attribution :</b> 1 point pour la technologie d’autrefois avec son mode de production de chaleur. 1 point pour la technologie actuelle avec son mode de production ou de déplacement de la chaleur.", {});
  }
]), ["Une technologie par époque, et le mécanisme de chacune.", "Produire la chaleur et déplacer la chaleur sont deux mécanismes différents."]);

/* ---------- SC7.5.4 Approches du probleme de chauffage ---------- */
E("s7f-u2-approaches", 2, ["SC7.5.4"], 1, "var", varset([
  function () {
    return mcq("Laquelle des démarches suivantes est une approche différente pour résoudre le problème du chauffage domestique en hiver?", "Isoler et étanchéifier la maison pour garder à l’intérieur la chaleur déjà produite", ["Brûler davantage de bois dans le même poêle pour produire plus de chaleur chaque soir", "Installer une chaudière plus puissante pour produire plus de chaleur pendant tout l’hiver", "Ajouter des plinthes électriques pour produire plus de chaleur dans chaque pièce froide"], "Les trois autres démarches produisent plus de chaleur. Isoler la maison attaque le problème autrement : elle réduit les pertes, donc le besoin de chauffage lui-même.", {});
  },
  function () {
    return mcq("Une famille chauffe sa maison en brûlant du bois qu’elle coupe elle-même. Quelle autre approche, fondée sur une autre idée, pourrait réduire son besoin de chauffage?", "Couvrir les fenêtres de pellicules isolantes et calfeutrer les fuites d’air de la maison", ["Acheter un poêle à bois plus grand pour brûler plus de bois pendant les nuits froides", "Couper une réserve de bois plus grande pour alimenter le poêle pendant tout l’hiver", "Ouvrir les portes des pièces pour laisser la chaleur du poêle circuler dans la maison"], "Réduire les pertes de chaleur (pellicules, calfeutrage) est une approche différente de produire plus de chaleur : elle diminue le besoin à la source.", {});
  }
]), ["Une approche différente change d’idée, pas seulement de quantité.", "Produire plus contre perdre moins : ce sont deux approches."]);
E("s7f-u2-approaches-compare", 2, ["SC7.5.4"], 2, "var", varset([
  function () {
    return mcq("Deux voisins chauffent leur maison : l’un remplace sa chaudière par un modèle plus efficace, l’autre ajoute de l’isolant dans le grenier. Quel énoncé compare correctement leurs approches?", "Le premier améliore la production de chaleur pendant que le second réduit les pertes de chaleur de la maison", ["Le premier réduit les pertes de chaleur pendant que le second améliore la production de chaleur de la maison", "Les deux voisins réduisent les pertes de chaleur, mais avec des matériaux complètement différents", "Les deux voisins améliorent la production de chaleur, mais avec des combustibles différents"], "Une chaudière efficace produit la même chaleur avec moins d’énergie; l’isolant du grenier garde la chaleur produite. Ce sont les deux grandes approches du problème de chauffage.", {});
  }
]), ["Classe chaque démarche : produire mieux, ou perdre moins?", "L’isolant ne produit aucune chaleur; il la conserve."]);

/* ---------- SC7.5.5 Decisions sur les technologies de chauffage ---------- */
E("s7f-u2-heating-adv", 2, ["SC7.5.5"], 2, "var", varset([
  function () {
    return mcq("Quel est un avantage réel du chauffage électrique à plinthes pour une maison de la province?", "Il s’installe facilement pièce par pièce et ne demande ni combustible ni conduit de fumée", ["Il produit sa chaleur sans consommer aucune énergie, quelle que soit la température dehors", "Il coûte toujours moins cher à faire fonctionner que toutes les autres technologies connues", "Il continue de chauffer la maison pendant les pannes de courant prolongées de l’hiver"], "Les plinthes électriques sont simples à installer, sans réservoir ni cheminée, et se règlent pièce par pièce. En revanche, elles cessent de fonctionner en cas de panne et leur coût d’usage dépend du prix de l’électricité.", {});
  },
  function () {
    return mcq("Quel est un avantage réel d’une pompe à chaleur par rapport à une chaudière à mazout?", "Elle déplace la chaleur au lieu de la produire, donc elle livre plus de chaleur que l’énergie qu’elle consomme", ["Elle produit de la chaleur sans consommer aucune énergie, même par les journées les plus froides", "Elle fonctionne sans électricité, ce qui la rend utile pendant les pannes de courant de l’hiver", "Elle n’exige aucun entretien pendant toute sa durée de vie utile dans une maison de la province"], "Une pompe à chaleur déplace la chaleur de l’extérieur vers l’intérieur : pour chaque unité d’électricité consommée, elle peut livrer plusieurs unités de chaleur. Elle a toutefois besoin d’électricité et d’entretien.", {});
  }
]), ["Un avantage réel reste vrai même quand on connaît les limites de la technologie.", "Élimine les énoncés absolus : toujours, jamais, aucune énergie."]);
E("s7f-u2-heating-disadv", 2, ["SC7.5.5"], 2, "var", varset([
  function () {
    return mcq("Quel est un inconvénient réel du poêle à bois comme source principale de chauffage?", "Il demande un approvisionnement constant en bois et un chargement régulier pour garder la maison chaude", ["Il ne peut chauffer qu’une seule maison à la fois dans tout un village de la province", "Il produit de la fumée seulement quand le bois brûlé est complètement sec et bien fendu", "Il cesse de fonctionner dès que la température extérieure descend sous le point de congélation"], "Le poêle à bois exige du travail continu : couper, entreposer et charger le bois, et vider les cendres. C’est un inconvénient réel, reconnu dans toute comparaison des technologies.", {});
  }
]), ["Un inconvénient réel se vérifie dans l’usage quotidien de la technologie.", "Les énoncés exagérés ou inversés ne décrivent pas la réalité du poêle."]);
// Level 3 audit Nov 30, 2026: Held at Level 3. Any of the three technologies earns full marks when its advantage and its disadvantage are honestly tied to this coastal family's situation, and the rubric's third point requires a fact that could change the decision: the weighing, reversal condition included, is the student's own, and a one-sided answer cannot earn full marks. Verified on the French item and rubric as delivered. Judgement test.
// LEVELBASIS: s7f-u2-cr-heating-decision=weigh a heating technology against a family's situation into a defended decision (SC7.5.5)
E("s7f-u2-cr-heating-decision", 2, ["SC7.5.5"], 3, "var", varset([
  function () {
    return textq("Une famille d’un village côtier doit remplacer sa vieille chaudière à mazout. Elle hésite entre une nouvelle chaudière à mazout, des plinthes électriques et une pompe à chaleur. Prends une décision avisée pour cette famille : choisis une technologie, donne UN avantage et UN inconvénient de ton choix pour cette situation, et nomme un fait qui pourrait te faire changer d’avis. (3 points)", ["une technologie choisie et tenue", "un avantage et un inconvénient réels, liés à la situation (coût, climat côtier, pannes, entretien, approvisionnement)", "un fait qui changerait la décision (par exemple le prix du mazout, la fréquence des pannes, l’isolation de la maison)"], "<b>Réponse modèle :</b> Décision : la pompe à chaleur, avec les plinthes existantes conservées en appoint. Avantage : elle déplace la chaleur au lieu de brûler du mazout, donc ses coûts de fonctionnement sont plus bas et elle ne dépend pas des livraisons de mazout dans un village côtier. Inconvénient : par grand froid et pendant les pannes de courant, elle ne suffit pas seule, d’où l’appoint électrique conservé. Fait qui changerait la décision : si la maison était très mal isolée, il vaudrait mieux investir d’abord dans l’isolation, car la pompe à chaleur perdrait son avantage dans une maison qui perd sa chaleur.<br><br><b>Points d’attribution :</b> 1 point pour une décision claire. 1 point pour un avantage et un inconvénient réels et liés à la situation. 1 point pour un fait pertinent qui pourrait changer la décision.", {});
  }
]), ["Une décision avisée connaît le prix de son choix : nomme l’inconvénient toi-même.", "Relie chaque argument à la situation : village côtier, vieille chaudière, hiver."]);

/* ---------- SC7.5.6 Amelioration des technologies de chauffage ---------- */
E("s7f-u2-improvement", 2, ["SC7.5.6"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces affirmations décrit une amélioration réelle des technologies de chauffage domestique au fil du temps?", "Les thermostats programmables règlent la température automatiquement selon l’heure et réduisent le gaspillage de chaleur", ["Les maisons anciennes se chauffaient automatiquement selon l’heure, sans aucun réglage de la part des occupants", "Les poêles anciens réglaient leur propre température avec une précision que les systèmes actuels n’atteignent pas", "Les chaudières anciennes consommaient moins de combustible que les modèles efficaces vendus aujourd’hui"], "Le réglage automatique par thermostat programmable est une amélioration moderne : il évite de chauffer une maison vide et réduit le gaspillage.", {});
  },
  function () {
    return mcq("Quel changement montre que le chauffage domestique s’est amélioré au fil du temps?", "Les chaudières actuelles tirent plus de chaleur du même combustible que les chaudières anciennes", ["Les maisons actuelles exigent plus de combustible par hiver que les maisons anciennes comparables", "Les systèmes actuels demandent un chargement manuel du combustible plusieurs fois par jour", "Les fenêtres actuelles laissent passer plus d’air froid que les fenêtres anciennes des maisons"], "L’efficacité a augmenté : une chaudière actuelle convertit une plus grande part de son combustible en chaleur utile pour la maison.", {});
  }
]), ["Une amélioration signifie : même service, moins de pertes ou moins d’efforts.", "Compare les époques dans le bon sens."]);
E("s7f-u2-cr-improvement", 2, ["SC7.5.6"], 2, "var", varset([
  function () {
    return textq("Décris UN exemple précis montrant comment une technologie de chauffage domestique s’est améliorée au fil du temps, et explique en quoi ce changement améliore la vie des occupants. (2 points)", ["un exemple précis (thermostat programmable, chaudière à haut rendement, pompe à chaleur, isolation moderne)", "l’amélioration expliquée (moins de combustible, température stable, moins de travail, moins de gaspillage)"], "<b>Réponse modèle :</b> Exemple : le thermostat programmable a remplacé le réglage manuel des anciens systèmes. Au lieu de chauffer la maison au même niveau jour et nuit, il abaisse la température pendant les absences et la relève avant le retour des occupants. L’amélioration : la maison reste confortable quand elle est occupée, tout en consommant moins de combustible ou d’électricité, donc les coûts et le gaspillage diminuent.<br><br><b>Points d’attribution :</b> 1 point pour un exemple précis d’amélioration au fil du temps. 1 point pour l’effet de cette amélioration sur les occupants, expliqué.", {});
  }
]), ["Choisis un changement que tu peux dater en gros : autrefois contre aujourd’hui.", "L’amélioration doit changer quelque chose de mesurable ou de vécu."]);

/* ---------- SC7.5.7 Evaporation, condensation et pompe a chaleur ---------- */
E("s7f-u2-pump-cycle", 2, ["SC7.5.7"], 2, "var", varset([
  function () {
    return mcq("Dans une pompe à chaleur, que fait le liquide frigorigène quand il s’évapore dans l’unité extérieure?", "Il absorbe la chaleur de l’air extérieur en passant de l’état liquide à l’état gazeux", ["Il libère la chaleur de la maison en passant de l’état gazeux à l’état liquide", "Il absorbe la chaleur de la maison en passant de l’état liquide à l’état gazeux", "Il libère la chaleur de l’air extérieur en passant de l’état solide à l’état liquide"], "À l’extérieur, le frigorigène froid s’évapore : ce changement d’état absorbe la chaleur de l’air extérieur, même froid. La condensation, qui libère la chaleur, se produit à l’intérieur.", {});
  },
  function () {
    return mcq("Pourquoi la compréhension de la condensation a-t-elle été essentielle au développement de la pompe à chaleur?", "Parce que la condensation du frigorigène à l’intérieur libère la chaleur captée dehors, au bon endroit", ["Parce que la condensation du frigorigène à l’extérieur libère la chaleur captée dans la maison", "Parce que la condensation transforme le frigorigène en combustible qui brûle dans l’unité intérieure", "Parce que la condensation empêche le frigorigène de changer d’état pendant tout son parcours"], "La pompe à chaleur fonctionne sur les deux changements d’état : l’évaporation capte la chaleur dehors, et la condensation la libère dedans. Sans la condensation, la chaleur captée ne serait jamais livrée à la maison.", {});
  }
]), ["Évaporation : absorbe. Condensation : libère. Place chacun au bon endroit.", "Le cycle déplace la chaleur; il ne la fabrique pas par combustion."]);
E("s7f-u2-pump-science", 2, ["SC7.5.7"], 2, "var", varset([
  function () {
    return mcq("Quel énoncé explique le mieux comment la science de l’évaporation et de la condensation a mené à la pompe à chaleur?", "En comprenant que les changements d’état absorbent et libèrent de la chaleur, on a pu concevoir un cycle qui déplace la chaleur d’un endroit à l’autre", ["En comprenant que les liquides brûlent plus proprement, on a pu concevoir un brûleur qui déplace la chaleur d’un endroit à l’autre", "En comprenant que les gaz sont toujours chauds, on a pu concevoir un ventilateur qui déplace la chaleur d’un endroit à l’autre", "En comprenant que le froid se déplace comme un liquide, on a pu concevoir un cycle qui déplace le froid d’un endroit à l’autre"], "La découverte clé est énergétique : évaporer absorbe la chaleur et condenser la libère. Enchaîner les deux dans un circuit fermé déplace la chaleur au lieu de la produire.", {});
  }
]), ["La pompe à chaleur est une application directe des changements d’état.", "Ce n’est ni une combustion ni un simple ventilateur."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught knowledge to technology chain produced in written form (the refrigerant's evaporation, compression and condensation steps, each named in the stem). Recognition test.
// LEVELBASIS: s7f-u2-cr-pump-chain=produce the evaporation and condensation chain behind the heat pump (SC7.5.7)
E("s7f-u2-cr-pump-chain", 2, ["SC7.5.7"], 2, "var", varset([
  function () {
    return textq("Explique la chaîne complète qui mène de la compréhension de l’évaporation et de la condensation jusqu’au chauffage d’une maison par une pompe à chaleur. Ta réponse doit suivre le frigorigène dans son cycle et nommer le changement d’état à chaque étape. (3 points)", ["à l’extérieur, le frigorigène s’évapore et absorbe la chaleur de l’air extérieur", "le gaz est comprimé et transporté à l’intérieur", "à l’intérieur, le frigorigène se condense et libère sa chaleur dans la maison, puis le cycle recommence"], "<b>Réponse modèle :</b> Étape 1 : dans l’unité extérieure, le frigorigène liquide et froid s’évapore; ce changement d’état absorbe la chaleur de l’air extérieur, même quand il fait froid. Étape 2 : le gaz est comprimé, ce qui le rend très chaud, et il est envoyé à l’unité intérieure. Étape 3 : dans l’unité intérieure, le gaz se condense en liquide; ce changement d’état libère la chaleur captée, qui chauffe l’air de la maison. Le liquide retourne ensuite à l’extérieur et le cycle recommence : la pompe déplace la chaleur au lieu de la produire.<br><br><b>Points d’attribution :</b> 1 point pour l’évaporation à l’extérieur et la chaleur absorbée. 1 point pour le transport du gaz (compression) vers l’intérieur. 1 point pour la condensation à l’intérieur et la chaleur libérée dans la maison.", {});
  }
]), ["Suis le frigorigène : dehors, trajet, dedans.", "Chaque changement d’état a un travail : absorber ou libérer."]);

/* ---------- SC7.5.8 Technologies isolantes, hier et aujourd'hui ---------- */
E("s7f-u2-insulator-examples", 2, ["SC7.5.8"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces technologies isolantes était utilisée autrefois dans la province pour isoler les maisons?", "Le gazon posé en blocs sur les toits et contre les murs des maisons anciennes", ["La fibre de verre soufflée dans les murs par des machines spécialisées modernes", "Les panneaux de mousse rigide collés sur les fondations des maisons récentes", "Les fenêtres à triple vitrage scellées installées dans les maisons neuves"], "Le gazon (les mottes de tourbe et d’herbe) servait autrefois d’isolant local et gratuit. La fibre de verre soufflée, la mousse rigide et le triple vitrage sont des technologies récentes.", {});
  },
  function () {
    return mcq("Pourquoi la fourrure animale servait-elle d’isolant efficace autrefois?", "Parce que ses poils emprisonnent l’air, et que l’air immobile conduit très mal la chaleur", ["Parce que ses poils produisent de la chaleur quand ils sont exposés au froid de l’hiver", "Parce que ses poils sont métalliques et renvoient la chaleur vers le corps des personnes", "Parce que ses poils absorbent l’eau et deviennent plus lourds pendant les tempêtes"], "Un bon isolant emprisonne l’air : l’air immobile est un mauvais conducteur de chaleur. Les poils de la fourrure gardent une couche d’air contre le corps, comme le font les fibres modernes.", {});
  }
]), ["Un isolant ralentit la conduction; il ne produit pas de chaleur.", "Pense à ce que la fourrure et la fibre de verre ont en commun : l’air emprisonné."]);
E("s7f-u2-insulation-past", 2, ["SC7.5.8"], 1, "var", varset([
  function () {
    return mcq("Quel point commun relie les isolants d’autrefois (fourrure, gazon) et ceux d’aujourd’hui (fibre de verre, matériaux isothermes)?", "Ils emprisonnent tous de l’air immobile, qui ralentit le passage de la chaleur par conduction", ["Ils produisent tous une petite quantité de chaleur quand la température extérieure baisse", "Ils sont tous fabriqués à partir de produits du pétrole raffinés en usine spécialisée", "Ils réfléchissent tous le rayonnement du soleil comme le ferait un miroir métallique"], "D’hier à aujourd’hui, le principe est le même : emprisonner l’air pour ralentir la conduction de la chaleur. Seuls les matériaux et leur mise en œuvre ont changé.", {});
  }
]), ["Le principe n’a pas changé; les matériaux, oui.", "Air immobile : voilà l’isolant véritable dans chaque cas."]);
E("s7f-u2-thermos", 2, ["SC7.5.8"], 2, "var", varset([
  function () {
    return mcq("Une bouteille isotherme garde une soupe chaude pendant des heures. Quelle caractéristique de la bouteille combat la conduction?", "Sa double paroi vide d’air, qui empêche la chaleur de traverser par conduction et par convection", ["Sa paroi extérieure métallique, qui conduit la chaleur vers l’extérieur de la bouteille", "Son bouchon en plastique épais, qui produit une petite quantité de chaleur en continu", "Sa surface intérieure colorée, qui absorbe le rayonnement émis par la soupe chaude"], "Le vide entre les deux parois ne contient presque pas de particules : la conduction et la convection n’ont pas de milieu pour transporter la chaleur, qui reste donc dans la soupe.", {});
  }
]), ["Isotherme veut dire isolant : chaque caractéristique combat un mode de transfert.", "Le vide est l’absence de milieu : deux modes en dépendent."]);

/* ---------- SC7.5.9 Les besoins menent aux developpements ---------- */
E("s7f-u2-needs-tech", 2, ["SC7.5.9"], 1, "var", varset([
  function () {
    return mcq("Quel exemple montre le mieux un besoin humain qui mène à un développement technologique lié à la chaleur?", "Le besoin de conserver les aliments au frais a mené au développement des réfrigérateurs domestiques", ["Le besoin de décorer les cuisines a mené au développement des réfrigérateurs domestiques colorés", "Le besoin de voyager plus vite a mené au développement des réfrigérateurs domestiques modernes", "Le besoin de communiquer à distance a mené au développement des réfrigérateurs domestiques"], "Conserver les aliments est un besoin réel : il a poussé le développement de la réfrigération, une technologie de contrôle de la température.", {});
  },
  function () {
    return mcq("Des pêcheurs devaient autrefois conserver le poisson plusieurs jours sans glace naturelle en été. Quel développement ce besoin a-t-il encouragé?", "Le développement de glacières et de systèmes de réfrigération pour conserver le poisson au froid", ["Le développement de fours plus chauds pour cuire le poisson dès sa sortie de l’eau salée", "Le développement de filets plus fins pour capturer seulement les plus gros poissons pêchés", "Le développement de bateaux plus rapides pour vendre le poisson le jour même de la pêche"], "Le besoin de conserver le poisson a encouragé les technologies du froid : glacières, puis réfrigération mécanique, qui contrôlent la température de conservation.", {});
  }
]), ["Le besoin vient d’abord; la technologie répond ensuite.", "Cherche la technologie qui contrôle la température pour répondre au besoin."]);
E("s7f-u2-winter-clothing", 2, ["SC7.5.9"], 2, "var", varset([
  function () {
    return mcq("Le besoin de travailler dehors par grand froid a mené à des vêtements isolants de plus en plus performants. Quel énoncé décrit correctement ce lien entre besoin et développement?", "Le besoin de rester au chaud a poussé la recherche de fibres qui emprisonnent l’air tout en restant légères et sèches", ["Le besoin de rester au chaud a poussé la recherche de fibres métalliques qui produisent leur propre chaleur", "Le besoin de rester au chaud a éliminé tout intérêt pour la science des matériaux isolants modernes", "Le besoin de rester au chaud a rendu les vêtements d’hiver plus lourds chaque année sans exception"], "Le besoin (travailler au froid) oriente la science des matériaux : des fibres légères qui emprisonnent l’air et gèrent l’humidité gardent la chaleur du corps sans l’alourdir.", {});
  }
]), ["Le développement répond au besoin précis : chaud, léger, sec.", "L’isolant emprisonne l’air; il ne fabrique pas de chaleur."]);

/* ---------- SC7.5.10 Carrieres liees a la chaleur ---------- */
E("s7f-u2-career-match", 2, ["SC7.5.10"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces carrières est directement liée à la chaleur et à la température?", "Technicien en chauffage et en climatisation qui installe et entretient les systèmes des maisons", ["Technicien en informatique qui installe et entretient les réseaux des écoles du district", "Technicien en automobile qui installe et entretient les freins des voitures des clients", "Technicien en éclairage qui installe et entretient les projecteurs des salles de spectacle"], "Le technicien en chauffage et en climatisation (systèmes CVAC) travaille chaque jour avec la production, le déplacement et le contrôle de la chaleur dans les bâtiments.", {});
  },
  function () {
    return mcq("Qui, parmi ces personnes, exerce une carrière fondée sur les sciences de la chaleur?", "L’inspectrice en efficacité énergétique qui mesure les pertes de chaleur des bâtiments anciens", ["L’inspectrice des aliments qui mesure les portions servies dans les cafétérias des écoles", "L’inspectrice des ponts qui mesure la résistance des structures d’acier des ouvrages", "L’inspectrice des élections qui mesure la participation des électeurs aux scrutins"], "Mesurer les pertes de chaleur et conseiller l’isolation : c’est appliquer les sciences de la chaleur et de la température dans une carrière.", {});
  }
]), ["La carrière cherchée manipule la chaleur ou sa mesure chaque jour.", "Le mot « technicien » ne suffit pas; c’est l’objet du travail qui compte."]);
E("s7f-u2-career-scenario", 2, ["SC7.5.10"], 1, "var", varset([
  function () {
    return mcq("Une personne installe des pompes à chaleur, vérifie leur frigorigène et règle leurs thermostats chez des clients. Quelle carrière exerce-t-elle?", "Technicienne en systèmes de chauffage, de ventilation et de climatisation des bâtiments", ["Technicienne en systèmes de plomberie, d’égouts et d’alimentation en eau des bâtiments", "Technicienne en systèmes d’alarme, de surveillance et de sécurité des bâtiments publics", "Technicienne en systèmes de sonorisation, d’éclairage et de scène des bâtiments culturels"], "Installer et entretenir des pompes à chaleur et leurs commandes, c’est le travail des techniciens en chauffage, ventilation et climatisation.", {});
  }
]), ["Les objets nommés (pompe à chaleur, frigorigène, thermostat) désignent le métier.", "Frigorigène égale cycle de chauffage et de refroidissement."]);

/* ---------- SC7.6.1 Construire et mettre a l'essai un thermometre ---------- */
E("s7f-u2-thermometer-build", 2, ["SC7.6.1"], 1, "var", varset([
  function () {
    return mcq("Pour construire un thermomètre scolaire avec une bouteille, de l’eau colorée et une paille, quel choix de méthode convient le mieux?", "Sceller la paille dans le bouchon pour que l’eau colorée monte dans la paille quand elle se dilate", ["Laisser la bouteille ouverte pour que l’eau colorée s’évapore librement pendant les mesures", "Percer le fond de la bouteille pour que l’eau colorée s’écoule pendant le réchauffement", "Remplir la bouteille à ras bord sans aucun espace pour l’air ni pour la paille du modèle"], "Le thermomètre scolaire fonctionne par dilatation : l’eau réchauffée prend plus d’espace et monte dans la paille scellée, où sa hauteur se lit comme une température relative.", {});
  },
  function () {
    return mcq("Quel outil convient le mieux pour marquer les repères d’un thermomètre construit en classe?", "Un thermomètre du commerce placé dans la même eau, pour comparer les lectures des deux instruments", ["Une règle graduée en centimètres, pour espacer les repères également sur toute la paille", "Un chronomètre précis, pour marquer un repère à chaque minute écoulée du chauffage", "Un baromètre de classe, pour associer chaque repère à la pression de l’air du moment"], "Étalonner, c’est comparer : placer le thermomètre construit à côté d’un thermomètre fiable dans la même eau permet de marquer des repères qui correspondent à de vraies températures.", {});
  }
]), ["Construire un thermomètre, c’est choisir une méthode de dilatation lisible, puis l’étalonner.", "Les repères valent ce que vaut l’instrument de comparaison."]);
E("s7f-u2-calibrate", 2, ["SC7.6.1"], 2, "var", varset([
  function () {
    return mcq("Une équipe plonge son thermomètre construit dans l’eau glacée, puis dans l’eau bouillante, et marque la hauteur du liquide dans chaque cas. Que fait l’équipe?", "Elle étalonne son thermomètre en marquant deux points fixes connus de son échelle", ["Elle vérifie si son thermomètre est étanche en le plongeant dans deux eaux différentes", "Elle mesure la quantité d’eau que son thermomètre peut contenir sans déborder", "Elle compare la couleur de son liquide avec celle des liquides des autres équipes"], "Marquer la hauteur à la glace fondante (0 °C) et à l’eau bouillante (100 °C), ce sont les deux points fixes : c’est l’étalonnage qui rend l’échelle utilisable.", {});
  }
]), ["Deux températures connues donnent deux repères : c’est la base de toute échelle.", "Étalonner précède mesurer."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught instrument-test principles recognized (a finer tube for sensitivity, wait for the reading to stabilize). Recognition test.
// LEVELBASIS: s7f-u2-thermometer-test=recognize sound thermometer testing practice (SC7.6.1)
E("s7f-u2-thermometer-test", 2, ["SC7.6.1"], 2, "var", varset([
  function () {
    return mcq("Le thermomètre construit par une équipe réagit lentement et ses lectures varient de plusieurs degrés pour la même eau tiède. Quelle modification améliorerait le plus sa mise à l’essai?", "Utiliser une paille plus fine et attendre que la lecture se stabilise avant de la consigner à chaque essai", ["Utiliser une bouteille plus grande et consigner la première lecture aperçue à chaque essai sans attendre", "Colorer l’eau davantage et lire la hauteur du liquide depuis le dessus de la bouteille à chaque essai", "Plonger le thermomètre quelques secondes seulement et estimer la lecture entre deux essais différents"], "Une paille fine amplifie les petites dilatations, et attendre la stabilisation donne des lectures reproductibles : la mise à l’essai devient à la fois plus sensible et plus fiable.", {});
  }
]), ["Deux défauts sont décrits : lenteur et instabilité. La correction doit traiter les lectures elles-mêmes.", "Lire trop tôt est la source classique des lectures qui varient."]);

/* ---------- SC7.6.2 Compiler et afficher les donnees du thermometre ---------- */
E("s7f-u2-thermometer-data", 2, ["SC7.6.2"], 1, "var", varset([
  function () {
    return mcq("Une équipe met à l’essai son thermomètre construit dans trois eaux (glacée, tiède, chaude) et compare ses lectures à celles d’un thermomètre du commerce. Quel affichage présente correctement ces données?", "Un tableau avec une ligne par eau, une colonne pour le thermomètre construit et une colonne pour le thermomètre du commerce", ["Un tableau avec une ligne par membre de l’équipe, une colonne pour le thermomètre construit et une colonne pour les commentaires", "Un paragraphe qui décrit les trois eaux sans présenter aucune des lectures consignées pendant les essais en classe", "Un dessin du thermomètre construit avec la lecture la plus élevée inscrite dans un coin de la feuille de l’équipe"], "Les données d’une mise à l’essai se comparent côte à côte : pour chaque eau, la lecture construite et la lecture de référence, dans un tableau étiqueté.", {});
  }
]), ["Compiler et afficher, c’est mettre les lectures comparables dans un même tableau.", "Chaque eau a deux lectures : construite et de référence."]);
E("s7f-u2-cr-thermometer-display", 2, ["SC7.6.2"], 2, "var", varset([
  function () {
    return textq("Voici les lectures d’une mise à l’essai : eau glacée, construit 1, commerce 0; eau tiède, construit 22, commerce 25; eau chaude, construit 45, commerce 50 (en degrés de chaque échelle). (a) Présente ces données dans un tableau organisé. (b) Énonce ce que les données montrent sur la précision du thermomètre construit. (2 points)", ["un tableau avec titre et colonnes étiquetées (eau, thermomètre construit, thermomètre du commerce)", "la conclusion : le thermomètre construit sous-estime, et l’écart grandit quand la température monte (0, 3, puis 5 degrés)"], "<b>Réponse modèle :</b> (a) Tableau intitulé « Lectures du thermomètre construit comparées au thermomètre du commerce » : lignes Eau glacée (1, 0), Eau tiède (22, 25), Eau chaude (45, 50). (b) Les données montrent que le thermomètre construit lit toujours plus bas que le thermomètre du commerce, et que l’écart augmente avec la température : 0 degré dans l’eau glacée, 3 degrés dans l’eau tiède et 5 degrés dans l’eau chaude. Son échelle s’étire donc moins vite que l’échelle réelle.<br><br><b>Points d’attribution :</b> 1 point pour un tableau organisé avec titre et en-têtes. 1 point pour la conclusion tirée des écarts, y compris leur augmentation avec la température.", {});
  }
]), ["Le tableau compare les deux instruments eau par eau.", "Calcule les écarts avant de conclure : leur comportement est la découverte."]);

/* ---------- SC7.6.3 Hypothese, experience, variables, conclusion ---------- */
E("s7f-u2-variables-plateau", 2, ["SC7.6.3"], 1, "var", varset([
  function () {
    return mcq("Une équipe chauffe deux béchers d’eau, l’un de 100 mL et l’autre de 200 mL, sur des éléments identiques, pour comparer le temps d’ébullition. Quelle variable est la variable indépendante?", "La quantité d’eau dans chaque bécher, qui est la variable que l’équipe a fait varier", ["Le temps nécessaire pour atteindre l’ébullition, qui est la variable que l’équipe mesure", "La puissance des éléments chauffants, qui est la variable que l’équipe garde constante", "La sorte de bécher utilisée pour les deux chauffages, qui est gardée identique par l’équipe"], "La variable indépendante est celle qu’on fait varier délibérément : ici, la quantité d’eau. Le temps d’ébullition est la variable dépendante mesurée.", {});
  }
]), ["Indépendante : on la change. Dépendante : on la mesure.", "Les constantes sont nommées comme telles dans les choix."]);
E("s7f-u2-hypothesis-form", 2, ["SC7.6.3"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces hypothèses est vérifiable par une expérience sur la fonte de la glace?", "« Si on saupoudre du sel sur la glace, alors elle fondra plus vite que la glace sans sel. »", ["« La glace fond parce que le printemps est la plus belle saison de toute l’année. »", "« Si on regarde la glace assez longtemps, alors elle finira par fondre un jour. »", "« La glace fond toujours trop lentement quand on a hâte de partir en excursion. »"], "Une hypothèse vérifiable relie une variable qu’on change (le sel) à un résultat qu’on mesure (la vitesse de fonte) : elle peut être appuyée ou réfutée par des données.", {});
  }
]), ["Format utile : si (variable changée), alors (résultat mesuré).", "Une opinion ou une évidence ne se vérifie pas par expérience."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught experimental sequence recognized in its order (hypothesis, one variable varied, measurements, conclusion drawn from the data). Reason divergence from the English counterpart at the same level: the English item turned on the canonical confound in a quoted write-up. Recognition test.
// LEVELBASIS: s7f-u2-experiment-chain=recognize the complete experimental sequence in order (SC7.6.3)
E("s7f-u2-experiment-chain", 2, ["SC7.6.3"], 2, "var", varset([
  function () {
    return mcq("Une équipe veut vérifier si la couleur d’un contenant change la vitesse de refroidissement de l’eau chaude. Quelle suite d’étapes respecte l’ordre complet d’une démarche expérimentale?", "Formuler une hypothèse, faire varier seulement la couleur, mesurer les températures, puis énoncer une conclusion fondée sur les données", ["Énoncer une conclusion, formuler une hypothèse ensuite, puis décider quelles variables l’équipe aurait dû contrôler pendant l’essai", "Mesurer les températures, changer plusieurs variables à la fois, puis formuler une hypothèse qui explique les résultats obtenus", "Faire varier seulement la couleur, formuler la conclusion avant les mesures, puis choisir les données qui appuient la conclusion"], "La démarche complète suit un ordre : hypothèse d’abord, expérience contrôlée ensuite, mesures, et conclusion tirée des données à la fin, jamais avant.", {});
  }
]), ["La conclusion vient en dernier, et elle naît des données.", "Une seule variable change à la fois pendant l’expérience."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A conclusion stated from displayed heating results and supported by citing their values: the taught plateau account read off the data. Level 2 boundary.
// LEVELBASIS: s7f-u2-cr-inquiry=state and support a conclusion from displayed results (SC7.6.3)
E("s7f-u2-cr-inquiry", 2, ["SC7.6.3"], 2, "var", varset([
  function () {
    return textq("Une équipe chauffe 100 mL d’eau et consigne : 20 °C au départ, 45 °C après 2 minutes, 70 °C après 4 minutes, 95 °C après 6 minutes, puis 100 °C à 8 minutes et encore 100 °C à 10 minutes. (a) Énonce une conclusion fondée sur ces données. (b) Explique comment les données appuient ta conclusion, en citant les valeurs. (3 points)", ["la température monte régulièrement d’environ 25 °C par 2 minutes jusqu’à l’ébullition, puis reste à 100 °C", "les valeurs citées montrent la montée régulière, puis le plateau à 100 °C malgré le chauffage continu"], "<b>Réponse modèle :</b> (a) Conclusion : l’eau se réchauffe à un rythme régulier jusqu’à son point d’ébullition, puis sa température cesse de monter même si le chauffage continue. (b) Appui : les données montent de 20 à 45, puis 70, puis 95 °C, soit environ 25 °C toutes les 2 minutes; ensuite, les lectures restent à 100 °C à 8 et à 10 minutes, ce qui montre le plateau de l’ébullition, où l’énergie sert au changement d’état.<br><br><b>Points d’attribution :</b> 1 point pour la conclusion sur la montée régulière. 1 point pour la conclusion sur le plateau à 100 °C. 1 point pour les valeurs citées à l’appui des deux parties de la conclusion.", {});
  }
]), ["Décris d’abord le motif des nombres, puis nomme ce qu’il signifie.", "Les deux dernières lectures identiques sont aussi des données."]);

/* ---------- SC7.6.4 Outils et appareils : surete et precision ---------- */
E("s7f-u2-tools-safety", 2, ["SC7.6.4"], 1, "var", varset([
  function () {
    return mcq("Quelle pratique rend l’utilisation d’un élément chauffant à la fois sûre et précise pendant une expérience?", "Placer le bécher au centre de l’élément, surveiller le chauffage et lire le thermomètre à la hauteur des yeux", ["Placer le bécher au bord de l’élément, quitter la table et lire le thermomètre depuis le dessus du bécher", "Chauffer le bécher fermé hermétiquement, sans surveillance, et secouer le thermomètre pour lire la valeur", "Tenir le bécher à la main au-dessus de l’élément et deviner la température sans utiliser le thermomètre"], "Sécurité et précision vont ensemble : montage stable et surveillé, instrument lu correctement à la hauteur des yeux, et jamais de contenant scellé sur un élément chauffant.", {});
  },
  function () {
    return mcq("Avant de verser de l’eau chaude d’un bécher, quelle précaution est la plus importante?", "Vérifier que le bécher est conçu pour la chaleur et le saisir avec une pince ou un gant isolant prévu à cet effet", ["Secouer le bécher pour vérifier la température de l’eau avant de la verser dans l’évier de la classe", "Verser l’eau le plus vite possible pour passer moins de temps près du bécher chaud pendant l’expérience", "Tenir le bécher par le haut avec les doigts pour mieux contrôler le versement de l’eau chaude dedans"], "Un contenant chaud se manipule avec l’outil prévu (pince ou gant isolant) après avoir vérifié qu’il supporte la chaleur : c’est la précaution qui prévient les brûlures et les éclats.", {});
  }
]), ["Sûr et précis : les deux critères doivent être satisfaits ensemble.", "Un contenant scellé ou tenu à la main près d’un élément est un danger."]);
E("s7f-u2-tools-accurate", 2, ["SC7.6.4"], 2, "var", varset([
  function () {
    return mcq("Une équipe mesure la température d’une eau chauffée, mais le thermomètre touche le fond du bécher posé sur l’élément. Pourquoi leurs lectures sont-elles faussées?", "Parce que le thermomètre mesure alors la température du fond chauffé plutôt que celle de l’eau du bécher", ["Parce que le thermomètre mesure alors la température de l’air au-dessus de l’eau du bécher chauffé", "Parce que le fond du bécher refroidit le thermomètre et abaisse toutes ses lectures de moitié", "Parce que le contact avec le fond empêche complètement le liquide du thermomètre de se dilater"], "Le fond du bécher, en contact avec l’élément, est plus chaud que l’eau. Le thermomètre doit être suspendu dans l’eau, sans toucher les parois ni le fond, pour mesurer l’eau elle-même.", {});
  }
]), ["Un instrument mesure ce qu’il touche.", "L’erreur vient de l’emplacement de l’instrument, pas de l’instrument."]);

/* ---------- SC7.6.5 Organiser et afficher les donnees ---------- */
E("s7f-u2-table-build", 2, ["SC7.6.5"], 1, "var", varset([
  function () {
    return mcq("Une équipe consigne la température d’une eau qui refroidit chaque minute pendant dix minutes. Quel affichage organise correctement ces données?", "Un tableau avec une colonne pour le temps en minutes et une colonne pour la température en degrés Celsius", ["Un tableau avec une colonne pour le temps en minutes et une colonne pour la couleur de l’eau à chaque minute", "Un paragraphe qui raconte le refroidissement en phrases, sans présenter les températures consignées chaque minute", "Une liste des températures sans les minutes correspondantes, écrite dans l’ordre où l’équipe s’en souvient"], "Temps et température, avec leurs unités, dans des colonnes étiquetées : c’est l’organisation qui rend les données utilisables et graphables.", {});
  }
]), ["Chaque valeur doit rester liée à son moment et à son unité.", "Un affichage organisé prépare directement le graphique."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught graph-type convention applied (a quantity varying continuously over time takes a line graph); the card's Webb descriptors place choosing how to represent data at Level 2, and the item sits at that level's low end. Reason divergence from the English counterpart at the same level: the English item read plateau values off a heating curve. Level 2 boundary.
// LEVELBASIS: s7f-u2-graph-choice=choose the graph type for continuous time data (SC7.6.5)
E("s7f-u2-graph-choice", 2, ["SC7.6.5"], 2, "var", varset([
  function () {
    return mcq("Des données montrent la température d’une eau chauffée, relevée toutes les deux minutes pendant vingt minutes. Quel graphique convient le mieux pour montrer l’évolution de la température?", "Un graphique en ligne, car la température varie continûment avec le temps pendant tout le chauffage", ["Un diagramme en barres, car la température varie continûment avec le temps pendant tout le chauffage", "Un pictogramme, car la température varie continûment avec le temps pendant tout le chauffage de l’eau", "Un graphique circulaire, car la température varie continûment avec le temps pendant tout le chauffage"], "Une grandeur qui varie continûment dans le temps se représente par un graphique en ligne : la pente y montre directement la vitesse du réchauffement et les plateaux.", {});
  }
]), ["Le type de graphique suit le type de données : continues ou en catégories.", "Temps continu égale ligne continue."]);
E("s7f-u2-cr-display", 2, ["SC7.6.5", "SC7.6.8"], 2, "var", varset([
  function () {
    return textq("Une équipe a mesuré la température d’une eau qui refroidit : 0 min, 80 °C; 2 min, 71 °C; 4 min, 63 °C; 6 min, 56 °C; 8 min, 50 °C; 10 min, 45 °C. (a) Dis quel affichage convient le mieux à ces données et pourquoi. (b) Décris la tendance que l’affichage révèle. (3 points)", ["un graphique en ligne (ou un tableau organisé), car les données varient continûment avec le temps", "la tendance : la température baisse de moins en moins vite (les écarts diminuent : 9, 8, 7, 6, 5 degrés)"], "<b>Réponse modèle :</b> (a) Un graphique en ligne convient le mieux : le temps et la température sont des grandeurs continues, et la ligne montre d’un coup d’œil comment le refroidissement évolue. (b) La température baisse tout au long des dix minutes, mais de moins en moins vite : les baisses par intervalle de 2 minutes sont de 9, 8, 7, 6 puis 5 degrés. Le refroidissement ralentit à mesure que l’eau s’approche de la température de la pièce.<br><br><b>Points d’attribution :</b> 1 point pour l’affichage choisi avec sa justification. 1 point pour la baisse continue décrite. 1 point pour le ralentissement du refroidissement, appuyé sur les écarts entre les lectures.", {});
  }
]), ["Choisis l’affichage selon la nature des données, puis lis sa forme.", "Compare les écarts successifs : ils racontent la tendance."]);

/* ---------- SC7.6.6 Concevoir une experience controlee ---------- */
E("s7f-u2-design-absorb", 2, ["SC7.6.6"], 2, "var", varset([
  function () {
    return mcq("Pour vérifier si les surfaces foncées absorbent plus de rayonnement que les surfaces pâles, quelle organisation d’expérience contrôle correctement les variables?", "Deux boîtes identiques de couleurs différentes, sous la même lampe, à la même distance, avec la même durée d’exposition", ["Deux boîtes de tailles différentes, sous des lampes différentes, placées à des distances choisies au hasard", "Une seule boîte foncée sous une lampe pendant une heure, comparée au souvenir d’une boîte pâle testée hier", "Deux boîtes identiques de couleurs différentes, l’une au soleil et l’autre à l’ombre d’un rideau de la classe"], "Seule la couleur change; la lampe, la distance, la taille des boîtes et la durée restent identiques. Toute différence de température peut alors être attribuée à la surface.", {});
  }
]), ["Une variable changée (la couleur), toutes les autres gardées constantes.", "Si la lumière diffère entre les boîtes, l’expérience ne prouve rien."]);
E("s7f-u2-design-challenge", 2, ["SC7.6.6"], 2, "var", varset([
  function () {
    return mcq("Une équipe veut concevoir l’expérience suivante : quel contenant garde l’eau chaude le plus longtemps? Quelle formulation transforme cette question en expérience contrôlée complète?", "Comparer des contenants de formes différentes mais de même volume, remplis de la même eau à la même température de départ, mesurée aux mêmes intervalles", ["Comparer des contenants remplis de quantités d’eau différentes à des températures de départ choisies par chaque membre de l’équipe", "Comparer un seul contenant mesuré un jour chaud, puis le même contenant mesuré un jour froid de la semaine suivante à l’école", "Comparer des contenants de formes différentes en demandant aux élèves lequel semble garder l’eau chaude le plus longtemps"], "Une expérience complète fixe ce qui varie (la forme du contenant), ce qui se mesure (la température dans le temps) et ce qui reste constant (volume, température de départ, intervalles de mesure).", {});
  }
]), ["Question, variable, mesure, constantes : les quatre morceaux d’un plan complet.", "Une opinion (« semble ») n’est pas une mesure."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem names every element of the design (hypothesis, independent and dependent variables, constants, decision rule). Design test.
// LEVELBASIS: s7f-u2-cr-design-test=assemble a fair test design from named elements (SC7.6.6)
E("s7f-u2-cr-design-test", 2, ["SC7.6.6"], 2, "var", varset([
  function () {
    return textq("Conçois une expérience pour vérifier cette question : « Un contenant enveloppé de papier journal garde-t-il l’eau chaude plus longtemps qu’un contenant sans enveloppe? » Décris (a) ton hypothèse, (b) la variable que tu feras varier, (c) la variable que tu mesureras et comment, (d) deux variables constantes et (e) ta règle de décision. (4 points)", ["une hypothèse vérifiable comparant les deux contenants", "variable indépendante : la présence ou l’absence de l’enveloppe de papier journal", "variable dépendante : la température de l’eau mesurée aux mêmes intervalles pendant une durée fixe", "deux constantes (même contenant de base, même volume et même température de départ, même pièce)", "une règle de décision (comparer les températures finales ou les baisses totales des deux contenants)"], "<b>Réponse modèle :</b> (a) Hypothèse : l’eau du contenant enveloppé de papier journal restera plus chaude, car le papier emprisonne l’air et ralentit les pertes de chaleur. (b) Variable indépendante : la présence ou l’absence de l’enveloppe de papier journal. (c) Variable dépendante : la température de l’eau, mesurée avec le même thermomètre toutes les 2 minutes pendant 20 minutes. (d) Constantes : deux contenants identiques, le même volume d’eau à la même température de départ, la même pièce et les mêmes moments de mesure. (e) Décision : je compare la baisse totale de température des deux contenants; si le contenant enveloppé a perdu nettement moins de degrés, les données appuient l’hypothèse.<br><br><b>Points d’attribution :</b> 1 point pour une hypothèse vérifiable. 1 point pour la variable indépendante et la variable dépendante avec son mode de mesure. 1 point pour deux constantes pertinentes. 1 point pour une règle de décision fondée sur la comparaison des résultats.", {});
  }
]), ["Cinq morceaux : hypothèse, variable variée, variable mesurée, constantes, décision.", "La mesure doit préciser l’instrument, les intervalles et la durée."]);

/* ---------- SC7.6.7 Utiliser les appareils de facon securitaire ---------- */
E("s7f-u2-apparatus-safety", 2, ["SC7.6.7"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces conduites est sécuritaire pendant une expérience avec de l’eau chaude et du verre?", "Signaler immédiatement tout bris de verre à l’enseignant et ne jamais ramasser les morceaux à mains nues", ["Ramasser les morceaux de verre à mains nues et les jeter rapidement dans la poubelle de la classe", "Continuer l’expérience avec un bécher fêlé en le tenant fermement pendant tout le chauffage de l’eau", "Goûter l’eau chauffée pour vérifier sa température avant de la mesurer avec le thermomètre prévu"], "Le verre brisé se signale et se laisse aux soins de l’enseignant avec l’équipement prévu. Un bécher fêlé ne s’utilise jamais, et on ne goûte jamais les substances d’une expérience.", {});
  }
]), ["La sécurité d’abord : signaler, ne pas toucher, ne pas utiliser le matériel endommagé.", "Une seule conduite respecte toutes les règles à la fois."]);
E("s7f-u2-apparatus-choice", 2, ["SC7.6.7"], 2, "var", varset([
  function () {
    return mcq("Pour transférer 100 mL d’eau chaude d’un bécher à un cylindre gradué sans éclaboussures, quel choix d’outil et de geste est le plus sûr?", "Verser lentement le long d’une tige de verre, le cylindre posé sur la table, en tenant le bécher avec une pince prévue", ["Verser rapidement en tenant le cylindre à bout de bras au-dessus de l’évier, en saisissant le bécher à mains nues", "Verser l’eau en secouant le bécher pour vider les dernières gouttes, le cylindre tenu à la main par un coéquipier", "Verser l’eau chaude à travers un entonnoir étroit tenu au-dessus du cylindre posé sur le bord de la table de travail"], "Un versement sûr est lent et contrôlé : récipient stable sur la table, tige de verre pour guider le liquide, et bécher chaud tenu avec l’outil isolant prévu.", {});
  }
]), ["Stabilité, lenteur et protection des mains : les trois critères du geste sûr.", "Tout ce qui est tenu en l’air ou secoué augmente le risque."]);

/* ---------- SC7.6.8 Afficher les donnees en tableaux et graphiques ---------- */
E("s7f-u2-graph-key", 2, ["SC7.6.8"], 1, "var", varset([
  function () {
    var q = mcq("Sur le graphique des deux boîtes sous la lampe, que faut-il consulter pour savoir quelle courbe appartient à la boîte foncée?", "La légende du graphique, qui associe chaque couleur de courbe à la boîte qu’elle représente dans l’expérience", ["Le titre des axes du graphique, qui associe chaque couleur de courbe à la boîte qu’elle représente dans l’expérience", "La taille du graphique, qui associe chaque couleur de courbe à la boîte qu’elle représente dans l’expérience menée", "La date de l’expérience, qui associe chaque couleur de courbe à la boîte qu’elle représente dans le graphique affiché"], "La légende est la clé du graphique : elle dit quelle courbe correspond à quelle boîte. Sans elle, les courbes ne peuvent pas être interprétées correctement.", {}); q.figure = s7fAbsorbGraphSVG([0, 5, 10, 15, 20], [20, 27, 33, 38, 42], [20, 23, 26, 28, 30]); return q;
  }
]), ["Un graphique complet comprend une légende quand plusieurs séries y figurent.", "Axes, titre et légende ont chacun leur travail."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two values read off the graph at 20 minutes, their gap computed, and the taught absorption principle applied to it. Level 2 boundary.
// LEVELBASIS: s7f-u2-display-absorb=read values from a graph and apply the absorption principle (SC7.6.8, SC7.6.5)
E("s7f-u2-display-absorb", 2, ["SC7.6.8", "SC7.6.5"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre les températures des deux boîtes sous la lampe. Après 20 minutes, quel écart sépare les deux boîtes, et que montre cet écart?", "Un écart de 12 °C, qui montre que la surface foncée a absorbé le rayonnement plus vite que la surface claire", ["Un écart de 12 °C, qui montre que la surface claire a absorbé le rayonnement plus vite que la surface foncée", "Un écart de 22 °C, qui montre que la surface foncée a absorbé le rayonnement plus vite que la surface claire", "Un écart de 2 °C, qui montre que les deux surfaces ont absorbé le rayonnement exactement au même rythme"], "À 20 minutes, la boîte foncée atteint 42 °C et la boîte claire 30 °C : l’écart est de 12 °C. Sous la même lampe, cet écart montre que la surface foncée absorbe le rayonnement plus efficacement.", {}); q.figure = s7fAbsorbGraphSVG([0, 5, 10, 15, 20], [20, 27, 33, 38, 42], [20, 23, 26, 28, 30]); return q;
  }
]), ["Lis les deux valeurs finales, puis soustrais.", "L’écart se lit à la fin; son interprétation suit la règle d’absorption."]);

/* ---------- SC7.6.9 Conclusions fondees sur les donnees ---------- */
E("s7f-u2-conclusion-support", 2, ["SC7.6.9"], 2, "var", varset([
  function () {
    return mcq("Hypothèse : « L’eau salée bout à une température plus élevée que l’eau pure. » Les mesures donnent 100 °C pour l’eau pure et 102 °C pour l’eau salée, répétées trois fois. Quelle conclusion est correcte?", "Les données appuient l’hypothèse, car l’eau salée a bouilli à une température plus élevée à chaque essai répété", ["Les données réfutent l’hypothèse, car l’eau salée a bouilli à une température plus élevée à chaque essai répété", "Les données ne disent rien, car un seul essai aurait suffi pour trancher la question dès le départ de l’expérience", "Les données appuient l’hypothèse contraire, car l’eau pure a bouilli à une température plus basse à chaque essai"], "L’hypothèse prévoyait une ébullition plus chaude pour l’eau salée; les mesures répétées le confirment (102 °C contre 100 °C) : les données appuient l’hypothèse.", {});
  }
]), ["Compare la prévision et les mesures, sans inverser les rôles.", "Des essais répétés qui s’accordent renforcent une conclusion."]);
E("s7f-u2-conclusion-refute", 2, ["SC7.6.9"], 2, "var", varset([
  function () {
    return mcq("Hypothèse : « Un contenant noir garde l’eau chaude plus longtemps qu’un contenant blanc. » Après 15 minutes, l’eau du contenant noir est à 48 °C et celle du contenant blanc à 55 °C. Quelle conclusion est correcte?", "Les données réfutent l’hypothèse, car l’eau du contenant noir s’est refroidie davantage que celle du contenant blanc", ["Les données appuient l’hypothèse, car l’eau du contenant noir s’est refroidie davantage que celle du contenant blanc", "Les données appuient l’hypothèse, car les deux contenants ont gardé leur eau exactement à la même température finale", "Les données ne disent rien, car une seule mesure finale ne peut jamais servir à conclure quoi que ce soit du tout"], "L’hypothèse prévoyait un avantage pour le contenant noir; les mesures montrent le contraire (48 °C contre 55 °C) : les données réfutent l’hypothèse pour cet essai.", {});
  }
]), ["La conclusion suit les nombres, pas l’attente de l’équipe.", "Réfuter est un résultat valide, pas un échec."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A two-part hypothesis checked part by part against the given results, with the values cited: the taught conclusion routine. Level 2 boundary.
// LEVELBASIS: s7f-u2-cr-conclusion=state how results stand on each part of a hypothesis (SC7.6.9)
E("s7f-u2-cr-conclusion", 2, ["SC7.6.9"], 2, "var", varset([
  function () {
    return textq("Hypothèse d’une équipe : « Doubler l’épaisseur du papier journal autour d’un contenant doublera le temps pendant lequel l’eau reste au-dessus de 60 °C. » Résultats : sans enveloppe, 6 minutes; une épaisseur, 11 minutes; deux épaisseurs, 15 minutes. Énonce une conclusion complète : dis ce que les données appuient, ce qu’elles réfutent, et cite les valeurs. (3 points)", ["les données appuient l’idée que l’enveloppe ralentit le refroidissement (6, puis 11, puis 15 minutes)", "les données réfutent le doublement exact (11 n’est pas 12, et 15 n’est pas 22)", "la conclusion distingue l’effet réel de l’isolant de la proportion exacte prédite"], "<b>Réponse modèle :</b> Les données appuient l’idée générale de l’hypothèse : chaque épaisseur ajoutée prolonge le temps au-dessus de 60 °C, qui passe de 6 minutes sans enveloppe à 11 minutes avec une épaisseur, puis à 15 minutes avec deux épaisseurs. En revanche, les données réfutent le doublement exact prévu : une épaisseur aurait dû donner 12 minutes (elle donne 11), et deux épaisseurs 22 minutes (elles donnent 15). La conclusion complète est donc nuancée : l’isolant fonctionne, mais son effet augmente moins vite que le doublement annoncé.<br><br><b>Points d’attribution :</b> 1 point pour la partie appuyée, avec les valeurs. 1 point pour la partie réfutée, avec les valeurs comparées aux prévisions. 1 point pour une conclusion qui distingue l’effet réel de la proportion prédite.", {});
  }
]), ["Une conclusion complète peut appuyer une partie et réfuter l’autre.", "Compare chaque résultat à la prévision exacte, pas seulement à l’idée générale."]);

/* Exclusion de la composition : la question de conception d'experience
   ci-dessous porte noCompose et reste disponible dans les tirages de
   pratique et les choix explicites de l'enseignant, mais elle est exclue
   des examens composes. */
var NO_COMPOSE_U2 = { "s7f-u2-cr-design-test": true };
BANK.forEach(function (e) { if (NO_COMPOSE_U2[e.id]) { e.noCompose = true; } });



/* Ajouts de l'allongement (20 nov. 2026) : SR sur SC7.4.2, SC7.4.6,
   SC7.6.7, et deux entrées CR (SC7.4.1, 3 points; SC7.4.6, 2 points)
   qui comblent les manques des Tests 1 et 3 de l'unité 2. Marqué
   pour la révision SME. */

E("s7f-u2-temperature-comparer", 2, ["SC7.4.2"], 2, "gen", function () {
  var a = ri(5, 40), d = ri(2, 12), b = a + d;
  var site = pick(["Deux bols d'eau laissés au soleil", "Deux tasses d'eau chaude laissées sur le comptoir", "Deux thermomètres placés dans une serre"]);
  var unit = pick(["°C", "°C", "degrés Celsius"]);
  return mcq(site[0] === "Deux thermomètres placés dans une serre"
    ? "Dans une serre, un thermomètre à l'ombre indique " + a + " °C et un autre au soleil indique " + b + " °C. Lequel des énoncés est vrai?"
    : site + " : l'un indique " + a + " " + unit + " et l'autre " + b + " " + unit + ". Lequel des énoncés est vrai?",
    "Le deuxième est plus chaud que le premier de " + d + " " + unit + " : il contient plus d'énergie thermique en moyenne par particule",
    ["Le premier est plus chaud que le deuxième de " + d + " " + unit + ", parce qu'il a été mesuré en premier",
     "Les deux sont à la même température, parce que " + a + " et " + b + " sont des mesures du même genre d'eau",
     "Le deuxième est plus froid que le premier de " + d + " " + unit + ", parce que les grands nombres sur un thermomètre indiquent le froid"],
    "La température plus élevée est la plus chaude, et l'écart se calcule par soustraction : " + b + " \u2212 " + a + " = " + d + ". <b>Le deuxième est plus chaud que le premier de " + d + " " + unit + "</b>.", { a: a, b: b, d: d });
}, ["La température compare l'énergie moyenne des particules; soustrais pour l'écart.", "Le plus grand nombre est le plus chaud; l'écart est le second moins le premier."]);

E("s7f-u2-absorption-prevoir", 2, ["SC7.4.6"], 2, "var", varset([
  function () {
    return mcq("Deux plaques de métal identiques, l'une noire et mate, l'autre argentée et brillante, sont placées à la même distance d'une lampe chauffante. Que prévoit-on après dix minutes?",
      "La plaque noire et mate devient plus chaude, parce que les surfaces sombres et mates absorbent davantage le rayonnement",
      ["La plaque argentée et brillante devient nettement plus chaude que l'autre, parce que les surfaces brillantes et polies absorbent davantage le rayonnement de la lampe", "Les deux plaques de métal deviennent exactement également chaudes après dix minutes, parce qu'elles reçoivent toutes les deux exactement le même rayonnement de la lampe", "La plaque noire devient plus froide, parce que les surfaces sombres renvoient tout le rayonnement reçu"],
      "À rayonnement égal, ce sont la couleur et la texture qui décident de l'absorption : sombre et mat absorbe plus. <b>La plaque noire et mate devient plus chaude</b>.", {});
  },
  function () {
    return mcq("Un cycliste porte un chandail blanc un jour d'été ensoleillé, et un chandail noir le lendemain, par le même temps. Que prévoit-on?",
      "Le chandail noir devient plus chaud au soleil, parce que les tissus sombres absorbent une plus grande part du rayonnement",
      ["Le chandail blanc devient nettement plus chaud au soleil que le noir, parce que les tissus pâles et clairs absorbent une plus grande part du rayonnement solaire", "Les deux chandails du cycliste deviennent exactement également chauds au soleil, parce que la couleur d'un tissu ne change absolument rien à l'absorption du rayonnement", "Le chandail noir devient plus froid au soleil, parce que les tissus sombres repoussent le rayonnement solaire"],
      "Les surfaces sombres absorbent une plus grande part du rayonnement solaire que les surfaces pâles. <b>Le chandail noir devient plus chaud au soleil</b>.", {});
  },
  function () {
    return mcq("Deux toits voisins, l'un en bardeaux foncés et l'autre en métal pâle et poli, reçoivent le même soleil de midi. Que prévoit-on pour la température des greniers?",
      "Le grenier sous les bardeaux foncés devient plus chaud, parce que la surface foncée absorbe plus de rayonnement",
      ["Le grenier situé sous le toit de métal pâle et poli devient nettement plus chaud, parce que les surfaces polies et brillantes absorbent toujours plus de rayonnement solaire", "Les deux greniers voisins restent exactement à la même température pendant tout l'après-midi, parce que le soleil de midi chauffe tous les toits de la même façon", "Le grenier sous les bardeaux foncés devient plus froid, parce que les surfaces foncées bloquent le rayonnement"],
      "Bardeaux foncés et mats contre métal pâle et poli : la surface foncée absorbe davantage. <b>Le grenier sous les bardeaux foncés devient plus chaud</b>.", {});
  },
  function () {
    return mcq("On verse de l'eau chaude dans deux tasses identiques, l'une à fini noir mat et l'autre à fini blanc brillant, puis on attend. Que prévoit-on?",
      "L'eau de la tasse noire mate se refroidit un peu plus vite, parce que les surfaces sombres et mates émettent aussi le rayonnement plus facilement",
      ["L'eau chaude de la tasse blanche et brillante se refroidit nettement plus vite que l'autre, parce que les surfaces brillantes et polies émettent toujours plus de rayonnement que les surfaces mates", "L'eau chaude des deux tasses identiques se refroidit exactement au même rythme pendant toute l'attente, parce que la couleur de la tasse ne change absolument rien à l'émission de rayonnement", "L'eau de la tasse noire se réchauffe avec le temps, parce que les surfaces sombres créent de la chaleur"],
      "Un bon absorbeur est aussi un bon émetteur : la surface noire et mate rayonne sa chaleur plus vite. <b>L'eau de la tasse noire mate se refroidit un peu plus vite</b>.", {});
  }
]), ["Les surfaces sombres et mates absorbent plus de rayonnement que les pâles et brillantes.", "Un bon absorbeur est aussi un bon émetteur quand l'objet est chaud."]);

E("s7f-u2-securite-scenario", 2, ["SC7.6.7"], 1, "var", varset([
  function () {
    return mcq("Pendant un laboratoire sur la chaleur, une élève tient un bécher d'eau chaude à mains nues et se brûle légèrement. Quelle pratique sûre aurait prévenu cette brûlure?",
      "Utiliser des pinces ou des gants isolants pour manipuler tout contenant chauffé pendant le laboratoire",
      ["Refroidir le bécher chaud sous l'eau froide du robinet de l'évier avant même de vérifier avec soin s'il était encore chaud au toucher", "Demander à un autre élève de son équipe de tenir le bécher chaud à sa place à mains nues pendant toute la durée de l'activité de laboratoire", "Verser l'eau chaude dans un bécher en plastique avant de commencer l'expérience"],
      "Les contenants chauffés se manipulent avec des pinces ou des gants isolants, jamais à mains nues. <b>Utiliser des pinces ou des gants isolants pour manipuler tout contenant chauffé</b>.", {});
  },
  function () {
    return mcq("Un élève remarque qu'un thermomètre en verre s'est fissuré pendant un laboratoire. Que doit-il faire?",
      "Avertir l'enseignante ou l'enseignant tout de suite et ne pas ramasser le verre brisé à mains nues",
      ["Ramasser soigneusement les morceaux de verre brisé avec ses mains nues et les jeter directement dans la poubelle ordinaire de la classe de sciences", "Cacher discrètement le thermomètre en verre brisé sous la table de laboratoire et continuer l'activité en cours sans rien dire à personne de l'incident", "Rincer les morceaux dans l'évier et les garder pour les réutiliser au prochain laboratoire"],
      "Le verre brisé et les instruments fissurés se signalent immédiatement à l'enseignant; on ne les ramasse jamais à mains nues. <b>Avertir l'enseignante ou l'enseignant tout de suite</b>.", {});
  },
  function () {
    return mcq("Avant de chauffer une substance inconnue, un groupe d'élèves vérifie la fiche de sécurité et porte des lunettes de protection. Pourquoi ces précautions?",
      "Parce que chauffer une substance peut libérer des vapeurs ou causer des éclaboussures, et les symboles de danger indiquent les risques à prévoir",
      ["Parce que les lunettes de protection ne sont exigées que pendant les quelques minutes où l'enseignant regarde directement le groupe travailler à sa table", "Parce que la fiche de sécurité de la substance indique à l'avance la couleur exacte qu'elle prendra quand elle sera chauffée pendant l'expérience", "Parce que les substances inconnues sont toujours inoffensives et que ces gestes ne sont qu'une formalité"],
      "La fiche de sécurité et les symboles SIMDUT décrivent les dangers réels; chauffer peut projeter ou dégager des vapeurs. <b>Parce que chauffer une substance peut libérer des vapeurs ou causer des éclaboussures</b>.", {});
  },
  function () {
    return mcq("Une élève aux cheveux longs se penche au-dessus d'un brûleur allumé pour lire un thermomètre. Quel danger court-elle?",
      "Ses cheveux peuvent prendre feu : il faut attacher les cheveux longs et porter des lunettes près d'une flamme",
      ["Ses longs cheveux peuvent fondre très lentement au-dessus de la flamme du brûleur sans jamais risquer de s'enflammer vraiment pendant le laboratoire", "Aucun danger réel pour elle : la flamme d'un brûleur de laboratoire scolaire ne peut jamais atteindre les cheveux longs d'une élève penchée au-dessus", "Le seul danger est que ses cheveux bloquent sa vue du thermomètre pendant quelques secondes"],
      "Cheveux longs, vêtements amples et flammes ne vont pas ensemble : on attache les cheveux et on porte des lunettes. <b>Ses cheveux peuvent prendre feu</b>.", {});
  }
]), ["Rappelle les règles de sécurité pour la chaleur, le verre et les flammes.", "Le bon geste se fait avant l'accident ou dès que le danger apparaît."]);

E("s7f-u2-cr-thermometre-choix", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return textq("Une classe veut suivre la température d'une serre pendant un mois entier, y compris les fins de semaine quand personne n'est à l'école. Explique pourquoi un thermomètre enregistreur (thermographe) convient mieux qu'un thermomètre à alcool ordinaire pour cette tâche. Dans ta réponse, nomme DEUX caractéristiques à l'appui et explique comment chacune aide à accomplir la tâche. (3 points)",
      ["Un thermographe enregistre les lectures en continu, même quand personne n'est présent pour les lire."],
      "Points de notation (3) : 1 point pour nommer une caractéristique utile (enregistrement en continu; lectures maximale et minimale conservées; mesures à intervalles réguliers). 1 point pour une deuxième caractéristique distincte. 1 point pour expliquer comment les caractéristiques répondent au besoin d'un mois de données sans observateur. Réponse modèle : Un thermographe enregistre la température en continu, jour et nuit, donc aucune donnée n'est perdue les fins de semaine. Il garde aussi les valeurs maximales et minimales de chaque journée. <b>Un thermomètre à alcool ordinaire n'indique que le moment où quelqu'un le lit, donc le mois resterait presque vide de données</b>.", {});
  },
  function () {
    return textq("Une équipe de sciences doit mesurer la température de l'eau d'un étang à plusieurs profondeurs, d'une surface glacée jusqu'à 3 mètres de fond. Explique pourquoi un thermomètre à sonde électronique convient mieux qu'un thermomètre à alcool ordinaire pour cette tâche. Dans ta réponse, nomme DEUX caractéristiques à l'appui et explique comment chacune aide à accomplir la tâche. (3 points)",
      ["Une sonde électronique peut être descendue à la profondeur voulue au bout de son câble."],
      "Points de notation (3) : 1 point pour nommer une caractéristique utile (sonde submersible au bout d'un long câble; lecture numérique lue à la surface; réponse rapide). 1 point pour une deuxième caractéristique distincte. 1 point pour expliquer comment les caractéristiques répondent au besoin de mesures à plusieurs profondeurs sous la glace. Réponse modèle : La sonde descend au bout de son câble jusqu'à la profondeur choisie, et la lecture numérique se lit à la surface sans sortir l'instrument de l'eau. <b>Un thermomètre à alcool devrait être retiré et lu à chaque profondeur, ce qui fausse la mesure et risque de le briser dans la glace</b>.", {});
  },
  function () {
    return textq("Un élève construit un four solaire et veut savoir exactement à quel moment de l'après-midi son four atteint sa température la plus élevée. Explique pourquoi un thermomètre à maximum convient mieux qu'un thermomètre à alcool ordinaire pour cette tâche. Dans ta réponse, nomme DEUX caractéristiques à l'appui et explique comment chacune aide à accomplir la tâche. (3 points)",
      ["Un thermomètre à maximum garde la lecture la plus élevée atteinte, même après un refroidissement."],
      "Points de notation (3) : 1 point pour nommer une caractéristique utile (l'indice de maximum reste en place; la lecture peut se faire plus tard; remise à zéro simple). 1 point pour une deuxième caractéristique distincte. 1 point pour expliquer comment les caractéristiques répondent au besoin de connaître le sommet de l'après-midi. Réponse modèle : Le thermomètre à maximum retient la valeur la plus élevée atteinte pendant que l'élève est ailleurs. L'élève peut donc lire le sommet plus tard et le comparer d'une journée à l'autre. <b>Un thermomètre ordinaire n'affiche que la température du moment où on le regarde, donc le sommet de l'après-midi serait manqué</b>.", {});
  }
]), ["Choisis l'instrument selon la tâche : que doit-il faire sans observateur?", "Nomme des caractéristiques de l'instrument lui-même, pas seulement sa fonction."]);

E("s7f-u2-cr-rayonnement-expliquer", 2, ["SC7.4.6"], 2, "var", varset([
  function () {
    return textq("L'intérieur d'une voiture noire garée au soleil devient beaucoup plus chaud que l'intérieur d'une voiture blanche garée à côté, par la même journée. Explique cet écart à l'aide de l'absorption du rayonnement, puis nomme UN changement, autre que la couleur de la voiture, qui réduirait l'échauffement intérieur de la voiture noire. (2 points)",
      ["Les surfaces sombres absorbent une plus grande part du rayonnement solaire que les surfaces pâles."],
      "Points de notation (2) : 1 point pour expliquer que la peinture noire absorbe une plus grande part du rayonnement solaire que la peinture blanche, qui en réfléchit davantage, de sorte que l'intérieur noir reçoit et garde plus d'énergie. 1 point pour un changement valable (pare-soleil réfléchissant sur le pare-brise, vitres teintées, stationnement à l'ombre, housse pâle). Réponse modèle : La peinture noire absorbe la plupart du rayonnement qui la frappe, tandis que la peinture blanche en réfléchit une grande partie; l'intérieur noir se réchauffe donc davantage. <b>Un pare-soleil réfléchissant sur le pare-brise réduirait l'échauffement de la voiture noire</b>.", {});
  },
  function () {
    return textq("Les tuyaux d'un chauffe-eau solaire sur un toit sont peints en noir mat plutôt qu'en argent brillant. Explique ce choix à l'aide de l'absorption du rayonnement, puis nomme UN changement, autre que la couleur des tuyaux, qui augmenterait encore l'énergie captée. (2 points)",
      ["Les surfaces noires et mates absorbent une plus grande part du rayonnement que les surfaces brillantes."],
      "Points de notation (2) : 1 point pour expliquer que le noir mat absorbe la plus grande part du rayonnement solaire, tandis que l'argent brillant en réfléchirait la majeure partie, de sorte que l'eau des tuyaux noirs se réchauffe davantage. 1 point pour un changement valable (vitre de couverture qui garde la chaleur, orientation des panneaux vers le soleil, isolation des tuyaux, surface de captage plus grande). Réponse modèle : Peints en noir mat, les tuyaux absorbent presque tout le rayonnement qui les atteint et chauffent l'eau efficacement. <b>Une vitre de couverture au-dessus des tuyaux réduirait les pertes et augmenterait encore l'énergie captée</b>.", {});
  },
  function () {
    return textq("Par une journée froide mais ensoleillée, un randonneur portant un manteau noir foncé a sensiblement plus chaud qu'un compagnon en manteau blanc, alors qu'ils marchent côte à côte. Explique cet écart à l'aide de l'absorption du rayonnement, puis nomme UN changement, autre que la couleur du manteau, qui aiderait le compagnon en blanc à se réchauffer. (2 points)",
      ["Le manteau noir absorbe une plus grande part du rayonnement solaire que le manteau blanc."],
      "Points de notation (2) : 1 point pour expliquer que le tissu foncé absorbe la plus grande part du rayonnement solaire et le transforme en chaleur, tandis que le tissu blanc en réfléchit la majeure partie. 1 point pour un changement valable (se placer en plein soleil plutôt qu'à l'ombre, ajouter une couche coupe-vent, marcher plus vite pour produire de la chaleur, porter une couche foncée par-dessus). Réponse modèle : Le manteau noir absorbe le rayonnement du soleil et se réchauffe; le manteau blanc en réfléchit la plus grande partie. <b>Le compagnon se réchaufferait en marchant en plein soleil et en ajoutant une couche coupe-vent</b>.", {});
  }
]), ["Commence par l'absorption : quelle surface prend le plus de rayonnement?", "Pour le changement, pense à bloquer, réfléchir ou évacuer le rayonnement."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: s7f-u2-cr-instrument-conception closes Unit 2 Test
   1 (4 marks, Level 3); s7f-u2-cr-dilatation-usage closes Unit 2 Test
   2 (2 marks, Level 2); s7f-u2-cr-chaleur-specifique closes Unit 2 Test
   3 (3 marks, Level 2). SME-flagged for the
   specialist pass. */
// Level 3 audit Nov 30, 2026: retagged 3 to 2. SC7.4.1 names instrument selection as its performance, so the indicator-wording ceiling caps the item; the four parts (two selections justified by properties, one limitation ruling an instrument out, one trustworthiness condition) are each cued in the stem, over fresh job pairings. Near call, as in English. Indicator-wording ceiling.
// LEVELBASIS: s7f-u2-cr-instrument-conception=select and justify instruments for described jobs (SC7.4.1)
E("s7f-u2-cr-instrument-conception", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return textq("Deux tâches de mesure délicates. Tâche A : mesurer la température à l’intérieur d’un terrarium scellé pour plantes tropicales, sans ouvrir le couvercle, car l’ouverture laisserait échapper l’air chaud et humide. Tâche B : mesurer la température à l’intérieur d’un four de potier en marche, qui dépasse largement 1000 °C, sans ouvrir la porte pendant la cuisson. (a) Pour la tâche A, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (b) Pour la tâche B, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (c) Nomme un instrument qui semble évident, mais qui ne convient pas à l’une des deux tâches, et explique la limite qui l’écarte. (1 point) (d) Dis ce qu’il faut faire pour que les lectures soient fiables. (1 point) (4 points)",
      ["(a) Un thermomètre à sonde électronique : son capteur mince, installé à l’intérieur avant la fermeture, envoie la lecture à un affichage resté à l’extérieur, donc on lit sans ouvrir.", "(b) Un thermocouple : ses fils de deux métaux différents supportent les températures extrêmes et transforment la température en signal électrique lu à distance.", "(c) Un thermomètre à liquide en verre est écarté pour le four : sa portée est bien trop basse et le verre se briserait sous la chaleur.", "(d) Des lectures fiables : attendre que la lecture se stabilise, répéter les mesures et vérifier l’étalonnage de l’instrument."],
      "<b>Réponse modèle :</b> (a) Tâche A : un thermomètre à sonde électronique. Son capteur mince peut être installé à l’intérieur du terrarium avant la fermeture, et son fil fait passer le signal jusqu’à l’affichage resté à l’extérieur : on obtient la température sans jamais ouvrir le couvercle. (b) Tâche B : un thermocouple. Ses deux fils de métaux différents, soudés à la jonction, supportent des températures bien au-delà de 1000 °C et produisent un signal électrique proportionnel à la température, lu sur un appareil à distance. (c) Un thermomètre à liquide en verre, l’instrument habituel de la classe, est écarté pour le four : sa portée s’arrête bien avant 1000 °C et le verre se briserait sous une telle chaleur. (d) Pour des lectures fiables, il faut placer le capteur au bon endroit, attendre que la lecture se stabilise avant de la noter, répéter les mesures et vérifier l’étalonnage de l’instrument, par exemple dans la glace fondante pour les basses températures.<br><br><b>Points d’attribution :</b> 1 point pour le choix de la tâche A, justifié par une propriété de l’instrument (capteur intérieur et lecture extérieure, sans ouverture). 1 point pour le choix de la tâche B, justifié par une propriété de l’instrument (résistance aux températures extrêmes et signal électrique). 1 point pour la limite qui écarte l’instrument inadapté (portée insuffisante et verre fragile pour le four). 1 point pour ce qui rend les lectures fiables (stabilisation, répétition et étalonnage vérifié).", {});
  },
  function () {
    return textq("Deux tâches de mesure délicates. Tâche A : vérifier que la charge entière d’un camion frigorifique reste à 4 °C ou moins pendant un long trajet, sans ouvrir les portes à chaque contrôle, car chaque ouverture laisse entrer l’air chaud. Tâche B : mesurer la température du sol à 50 cm de profondeur dans un champ, pour décider de la date des semailles. (a) Pour la tâche A, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (b) Pour la tâche B, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (c) Nomme un instrument qui semble évident, mais qui ne convient pas à l’une des deux tâches, et explique la limite qui l’écarte. (1 point) (d) Dis ce qu’il faut faire pour que les lectures soient fiables. (1 point) (4 points)",
      ["(a) Un thermomètre enregistreur à sonde : placé dans la charge, il mesure et conserve les lectures en continu pendant tout le trajet, sans ouverture des portes.", "(b) Un thermomètre à sonde longue électronique : sa tige atteint 50 cm de profondeur et la lecture se fait à la surface.", "(c) Un thermomètre à infrarouge est écarté pour le sol : il ne lit que la surface et ne dit rien de la température en profondeur.", "(d) Des lectures fiables : attendre que la sonde prenne la température du sol, répéter les mesures à plusieurs endroits et vérifier l’étalonnage."],
      "<b>Réponse modèle :</b> (a) Tâche A : un thermomètre enregistreur à sonde, par exemple un thermomètre à résistance enregistreur. Placé au milieu de la charge avant le départ, il mesure en continu et conserve chaque lecture avec son heure : on peut prouver après le trajet que la charge est restée à 4 °C ou moins, sans ouvrir les portes en route. (b) Tâche B : un thermomètre à sonde longue. Sa tige rigide descend jusqu’à 50 cm de profondeur, là où la température compte pour les semailles, et l’affichage reste à la surface, facile à lire. (c) Un thermomètre à infrarouge, pointé sur le sol, est écarté pour la tâche B : il ne capte que le rayonnement de la surface, qui peut être chaude au soleil pendant que le sol en profondeur reste froid. (d) Pour des lectures fiables, il faut laisser à la sonde le temps d’atteindre la température du sol avant de lire, répéter la mesure à plusieurs endroits du champ et vérifier l’étalonnage de l’instrument.<br><br><b>Points d’attribution :</b> 1 point pour le choix de la tâche A, justifié par une propriété de l’instrument (enregistrement en continu, sans ouverture). 1 point pour le choix de la tâche B, justifié par une propriété de l’instrument (sonde qui atteint la profondeur voulue). 1 point pour la limite qui écarte l’instrument inadapté (l’infrarouge ne lit que la surface). 1 point pour ce qui rend les lectures fiables (stabilisation, répétition en plusieurs endroits et étalonnage vérifié).", {});
  },
  function () {
    return textq("Deux tâches de mesure délicates. Tâche A : un potier veut suivre la montée en température de son four de potier pendant toute la cuisson, pour ajuster le chauffage au bon moment, alors que le four dépasse largement 1000 °C. Tâche B : un jardinier veut connaître la température du sol à 20 cm de profondeur, là où il sèmera ses graines. (a) Pour la tâche A, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (b) Pour la tâche B, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (c) Nomme un instrument qui semble évident, mais qui ne convient pas à l’une des deux tâches, et explique la limite qui l’écarte. (1 point) (d) Dis ce qu’il faut faire pour que les lectures soient fiables. (1 point) (4 points)",
      ["(a) Un thermocouple relié à un affichage : il supporte la chaleur extrême et donne une lecture continue pendant toute la cuisson.", "(b) Un thermomètre de sol à longue tige métallique : sa tige atteint les 20 cm voulus et son cadran se lit à la surface.", "(c) Un thermomètre à infrarouge pointé sur la porte du four est écarté : il lirait la surface extérieure de la porte, et non l’intérieur du four.", "(d) Des lectures fiables : comparer avec un deuxième instrument ou un point connu, attendre l’équilibre et répéter les mesures."],
      "<b>Réponse modèle :</b> (a) Tâche A : un thermocouple relié à un affichage. Sa jonction de deux métaux différents supporte les températures extrêmes du four et envoie un signal électrique continu : le potier suit la montée en température en direct, sans ouvrir le four. (b) Tâche B : un thermomètre de sol à longue tige métallique. Sa tige s’enfonce jusqu’à 20 cm, exactement à la profondeur des graines, et le cadran à son sommet se lit sans retirer l’instrument. (c) Un thermomètre à infrarouge pointé sur la porte fermée du four est écarté pour la tâche A : il mesurerait la surface extérieure de la porte, beaucoup plus froide que l’air intérieur du four, donc la lecture ne répondrait pas à la question. (d) Pour des lectures fiables, il faut attendre que chaque instrument atteigne la température du milieu mesuré, répéter les mesures et, quand c’est possible, comparer la lecture à celle d’un deuxième instrument ou à un point de référence connu.<br><br><b>Points d’attribution :</b> 1 point pour le choix de la tâche A, justifié par une propriété de l’instrument (résistance à la chaleur extrême et lecture continue à distance). 1 point pour le choix de la tâche B, justifié par une propriété de l’instrument (longue tige qui atteint la profondeur des graines). 1 point pour la limite qui écarte l’instrument inadapté (l’infrarouge ne lit que la surface extérieure de la porte). 1 point pour ce qui rend les lectures fiables (équilibre atteint, répétition et comparaison ou étalonnage).", {});
  },
  function () {
    return textq("Deux tâches de mesure délicates. Tâche A : mesurer la température à l’intérieur d’un terrarium scellé qui abrite un petit lézard, plusieurs fois par jour, sans ouvrir le couvercle, car le lézard s’échapperait et l’air sec entrerait. Tâche B : vérifier que des aliments surgelés restent à moins 18 °C ou moins pendant tout leur transport dans un camion frigorifique. (a) Pour la tâche A, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (b) Pour la tâche B, choisis un instrument et justifie ton choix par une propriété de cet instrument. (1 point) (c) Nomme un instrument qui semble évident, mais qui ne convient pas à l’une des deux tâches, et explique la limite qui l’écarte. (1 point) (d) Dis ce qu’il faut faire pour que les lectures soient fiables. (1 point) (4 points)",
      ["(a) Un thermomètre à résistance à capteur intérieur : le capteur reste dans le terrarium et le fil mince passe par le joint, donc la lecture se fait de l’extérieur, sans ouverture.", "(b) Un thermomètre enregistreur à sonde : il conserve l’historique complet des températures du trajet et prouve que le seuil de moins 18 °C n’a jamais été dépassé.", "(c) Un thermomètre à alcool ordinaire est écarté pour les deux tâches : il faut ouvrir le contenant et le lire sur place, ce qui fausse la mesure et ne laisse aucune trace du trajet.", "(d) Des lectures fiables : capteurs étalonnés, mesures à plusieurs endroits (points chauds et points froids) et lectures répétées."],
      "<b>Réponse modèle :</b> (a) Tâche A : un thermomètre à résistance dont le capteur est installé à l’intérieur du terrarium. La résistance du capteur varie avec la température et le signal voyage par un fil mince qui passe par le joint du couvercle : on lit la température de l’extérieur, plusieurs fois par jour, sans ouvrir et sans déranger le lézard. (b) Tâche B : un thermomètre enregistreur à sonde placé parmi les aliments. Il enregistre la température en continu pendant tout le transport : à l’arrivée, son historique montre si le seuil de moins 18 °C a été respecté du début à la fin. (c) Un thermomètre à alcool ordinaire, l’instrument habituel de la classe, est écarté pour ces deux tâches : il exige d’ouvrir le terrarium ou le camion et d’être lu sur place, au moment même, ce qui laisse entrer l’air extérieur, fausse la mesure et ne conserve aucune preuve des températures entre les contrôles. (d) Pour des lectures fiables, il faut des capteurs étalonnés, placés à plusieurs endroits représentatifs, y compris l’endroit le plus chaud du chargement, et des mesures répétées dans le temps.<br><br><b>Points d’attribution :</b> 1 point pour le choix de la tâche A, justifié par une propriété de l’instrument (capteur intérieur et lecture extérieure, sans ouverture). 1 point pour le choix de la tâche B, justifié par une propriété de l’instrument (enregistrement en continu qui prouve le respect du seuil). 1 point pour la limite qui écarte l’instrument inadapté (ouverture nécessaire et aucune lecture conservée). 1 point pour ce qui rend les lectures fiables (étalonnage, plusieurs emplacements et répétition).", {});
  }
]), ["Chaque tâche a une condition qui élimine la plupart des instruments : aucun contact avec l’intérieur, chaleur extrême, preuve continue, profondeur.", "Pour la fiabilité, pense à trois mots : stabiliser, répéter, étalonner."]);
E("s7f-u2-cr-dilatation-usage", 2, ["SC7.4.3"], 2, "var", varset([
  function () {
    return textq("Un couvercle de métal vissé sur un pot de verre est impossible à dévisser. On passe le couvercle sous l’eau chaude pendant quelques secondes, et il se dévisse alors facilement. Explique ce résultat avec la théorie particulaire de la matière. (2 points)",
      ["l’eau chaude transmet de l’énergie aux particules du métal, qui vibrent plus fort et s’écartent un peu les unes des autres", "le métal se dilate, un peu plus que le verre, donc le diamètre du couvercle augmente légèrement et il se desserre"],
      "<b>Réponse modèle :</b> L’eau chaude transmet de l’énergie aux particules du couvercle de métal : elles vibrent plus fort et s’écartent un peu les unes des autres, sans devenir plus grosses elles-mêmes. Le métal se dilate donc, et il se dilate un peu plus que le verre du pot. Le diamètre du couvercle augmente légèrement, son serrage sur le filet du pot diminue, et il se dévisse facilement.<br><br><b>Points d’attribution :</b> 1 point pour le mécanisme particulaire (les particules chauffées vibrent plus fort et s’écartent, ce qui dilate le métal). 1 point pour le lien avec le résultat observé (le couvercle, dilaté plus que le verre, se desserre et se dévisse).", {});
  },
  function () {
    return textq("On laisse de petits espaces entre les sections de rails d’une voie ferrée. Par une journée très chaude, ces espaces deviennent presque invisibles. Explique, avec la théorie particulaire de la matière, pourquoi ces espaces sont nécessaires et pourquoi ils rétrécissent par temps chaud. (2 points)",
      ["en chauffant, les particules de l’acier vibrent plus fort et s’écartent, donc chaque section de rail s’allonge", "les sections plus longues remplissent les espaces; sans espaces, elles se pousseraient et déformeraient la voie"],
      "<b>Réponse modèle :</b> Quand le soleil chauffe les rails, les particules de l’acier reçoivent plus d’énergie : elles vibrent plus fort et s’écartent un peu les unes des autres. Chaque section de rail s’allonge donc dans toutes les directions, surtout en longueur, et vient remplir l’espace laissé entre les sections, qui devient presque invisible. Ces espaces sont nécessaires : sans eux, les sections allongées se pousseraient les unes contre les autres et la voie se déformerait ou se tordrait.<br><br><b>Points d’attribution :</b> 1 point pour le mécanisme particulaire (les particules chauffées vibrent plus fort et s’écartent, ce qui allonge l’acier). 1 point pour le lien avec le résultat observé (les sections allongées remplissent les espaces, qui protègent la voie d’une déformation).", {});
  },
  function () {
    return textq("Une balle de tennis de table bosselée est déposée dans de l’eau tiède, et la bosse ressort peu à peu jusqu’à ce que la balle redevienne ronde. Explique ce résultat avec la théorie particulaire de la matière. (2 points)",
      ["l’air emprisonné dans la balle se réchauffe; ses particules bougent plus vite et frappent les parois plus fort et plus souvent", "cette poussée plus forte de l’air intérieur repousse la partie bosselée vers l’extérieur et rend sa forme à la balle"],
      "<b>Réponse modèle :</b> L’eau tiède réchauffe l’air emprisonné dans la balle. Les particules de cet air bougent alors plus vite et frappent les parois de la balle plus fort et plus souvent : l’air chauffé pousse davantage vers l’extérieur, car un gaz chauffé tend à occuper plus d’espace. Cette poussée repousse la partie bosselée, qui est la partie la plus souple, jusqu’à ce que la balle reprenne sa forme ronde.<br><br><b>Points d’attribution :</b> 1 point pour le mécanisme particulaire (les particules d’air chauffées bougent plus vite et frappent les parois plus fort et plus souvent). 1 point pour le lien avec le résultat observé (la poussée de l’air intérieur repousse la bosse et rend sa forme à la balle).", {});
  },
  function () {
    return textq("Les fils électriques tendus entre deux poteaux pendent plus bas au milieu d’une chaude journée d’été qu’au milieu d’une nuit froide d’hiver. Explique cette différence avec la théorie particulaire de la matière. (2 points)",
      ["le jour, la chaleur fait vibrer les particules du métal plus fort; elles s’écartent et le fil s’allonge, donc il pend plus bas", "la nuit froide, les particules perdent de l’énergie, se rapprochent et le fil se contracte, donc il se retend"],
      "<b>Réponse modèle :</b> Le jour, le soleil chauffe le métal des fils : ses particules vibrent plus fort et s’écartent un peu les unes des autres, donc le fil se dilate et devient plus long entre les deux poteaux. Un fil plus long, fixé aux mêmes deux points, pend nécessairement plus bas. La nuit froide, le phénomène inverse se produit : les particules perdent de l’énergie, se rapprochent, le fil se contracte et se retend.<br><br><b>Points d’attribution :</b> 1 point pour le mécanisme particulaire (les particules chauffées vibrent plus fort et s’écartent, ce qui allonge le fil). 1 point pour le lien avec le résultat observé (le fil allongé pend plus bas le jour, et le fil contracté se retend la nuit froide).", {});
  }
]), ["Chaleur : les particules bougent plus et s’écartent. Froid : elles se calment et se rapprochent.", "Les particules elles-mêmes ne grossissent pas; ce sont leurs écarts qui changent."]);
E("s7f-u2-cr-chaleur-specifique", 2, ["SC7.4.7"], 2, "var", varset([
  function () {
    return textq("Sur une plage, deux observations reviennent chaque jour d’été. Observation 1 : à midi, le sable est brûlant sous les pieds pendant que la mer reste fraîche. Observation 2 : le soir, après le coucher du soleil, le sable est déjà froid pendant que la mer est encore tiède, plus chaude que le sable. (a) Explique l’observation 1 par la chaleur massique. (1 point) (b) Explique l’observation 2 par la chaleur massique. (1 point) (c) Énonce le principe général qui relie les deux observations. (1 point) (3 points)",
      ["(a) Le sable, de faible chaleur massique, se réchauffe vite sous le même soleil; l’eau, de grande chaleur massique, se réchauffe lentement et reste fraîche.", "(b) Le soir, le sable perd vite sa chaleur et refroidit; l’eau, qui a emmagasiné beaucoup d’énergie, la perd lentement et reste tiède.", "(c) Principe : plus la chaleur massique d’une substance est grande, plus il faut d’énergie pour changer sa température, dans un sens comme dans l’autre."],
      "<b>Réponse modèle :</b> (a) À midi, le sable et la mer reçoivent la même énergie du soleil. Le sable a une faible chaleur massique : peu d’énergie suffit à élever beaucoup sa température, donc il devient brûlant. L’eau a une grande chaleur massique : la même énergie n’élève que peu sa température, donc la mer reste fraîche. C’est aussi pourquoi l’air chauffé au-dessus du sable monte le jour et attire la brise de mer. (b) Le soir, le sable perd rapidement le peu d’énergie qu’il a emmagasinée et refroidit vite. L’eau, au contraire, a emmagasiné une grande quantité d’énergie pendant la journée et la perd lentement : elle reste tiède après le coucher du soleil, plus chaude que le sable, et l’air se déplace alors de la terre vers la mer. (c) Principe général : une substance de grande chaleur massique exige beaucoup d’énergie pour se réchauffer et en libère beaucoup en se refroidissant lentement; sa température change donc lentement dans les deux sens, contrairement à une substance de faible chaleur massique.<br><br><b>Points d’attribution :</b> 1 point pour l’observation 1 expliquée (le sable se réchauffe vite et l’eau lentement, sous la même énergie). 1 point pour l’observation 2 expliquée (le sable refroidit vite et l’eau perd lentement l’énergie emmagasinée). 1 point pour le principe général énoncé (une grande chaleur massique rend les changements de température lents, au réchauffement comme au refroidissement).", {});
  },
  function () {
    return textq("Deux villes sont situées à la même latitude. Observation 1 : la ville côtière, au bord de l’océan, a des hivers nettement plus doux que la ville de l’intérieur des terres. Observation 2 : la ville côtière a aussi des étés plus frais que la ville de l’intérieur. (a) Explique l’observation 1 par la chaleur massique. (1 point) (b) Explique l’observation 2 par la chaleur massique. (1 point) (c) Énonce le principe général qui relie les deux observations. (1 point) (3 points)",
      ["(a) L’hiver, l’océan perd lentement l’énergie emmagasinée pendant l’été et réchauffe l’air de la ville côtière, dont les hivers sont plus doux.", "(b) L’été, l’océan se réchauffe lentement et garde l’air côtier plus frais, pendant que la terre de l’intérieur se réchauffe vite.", "(c) Principe : l’eau, de grande chaleur massique, change de température lentement et adoucit ainsi les températures des terres voisines."],
      "<b>Réponse modèle :</b> (a) Pendant l’été, l’océan emmagasine une énorme quantité d’énergie sans beaucoup se réchauffer. L’hiver, il perd cette énergie lentement et la cède à l’air qui passe au-dessus de lui : l’air qui atteint la ville côtière est réchauffé, donc ses hivers sont plus doux que ceux de l’intérieur. (b) L’été, le même océan se réchauffe très lentement; l’air côtier reste relativement frais, pendant que le sol de la ville de l’intérieur, de faible chaleur massique, se réchauffe vite et rend ses étés plus chauds. (c) Principe général : parce que l’eau a une grande chaleur massique, sa température change lentement dans les deux sens; une grande masse d’eau voisine adoucit donc le climat, avec des hivers moins froids et des étés moins chauds.<br><br><b>Points d’attribution :</b> 1 point pour l’observation 1 expliquée (l’océan rend lentement, l’hiver, l’énergie emmagasinée). 1 point pour l’observation 2 expliquée (l’océan se réchauffe lentement l’été et garde l’air côtier frais). 1 point pour le principe général énoncé (la grande chaleur massique de l’eau rend ses changements de température lents et adoucit le climat voisin).", {});
  },
  function () {
    return textq("On remplit deux bouillottes identiques, l’une d’eau chaude et l’autre de sable sec chauffé à la même température, et on les place dans un lit froid. Observation 1 : après trois heures, la bouillotte d’eau est encore bien chaude. Observation 2 : après trois heures, la bouillotte de sable est déjà froide. (a) Explique l’observation 1 par la chaleur massique. (1 point) (b) Explique l’observation 2 par la chaleur massique. (1 point) (c) Énonce le principe général qui relie les deux observations. (1 point) (3 points)",
      ["(a) L’eau, de grande chaleur massique, a emmagasiné beaucoup d’énergie et la perd lentement : elle reste chaude des heures.", "(b) Le sable, de faible chaleur massique, a emmagasiné peu d’énergie pour la même hausse de température et la perd vite : il refroidit rapidement.", "(c) Principe : à masse et à température égales, la substance de plus grande chaleur massique contient et rend plus d’énergie, plus lentement."],
      "<b>Réponse modèle :</b> (a) Pour atteindre la température de départ, l’eau a dû absorber beaucoup d’énergie, car sa chaleur massique est grande. Dans le lit froid, elle cède cette énergie peu à peu : sa température baisse lentement et elle est encore bien chaude après trois heures. (b) Le sable, de faible chaleur massique, n’a emmagasiné que peu d’énergie pour atteindre la même température. Il la cède vite et sa température chute rapidement : après trois heures, il est déjà froid. (c) Principe général : plus la chaleur massique d’une substance est grande, plus elle emmagasine d’énergie pour une même hausse de température, et plus elle la rend lentement en refroidissant.<br><br><b>Points d’attribution :</b> 1 point pour l’observation 1 expliquée (l’eau emmagasine beaucoup d’énergie et la perd lentement). 1 point pour l’observation 2 expliquée (le sable emmagasine peu d’énergie et refroidit vite). 1 point pour le principe général énoncé (une grande chaleur massique signifie plus d’énergie emmagasinée et un refroidissement plus lent).", {});
  },
  function () {
    return textq("Un mécanicien explique pourquoi les moteurs de voiture sont refroidis par de l’eau qui circule dans le moteur, puis dans un radiateur. Observation 1 : l’eau qui circule dans le moteur chaud absorbe beaucoup de chaleur sans que sa propre température monte beaucoup. Observation 2 : arrivée au radiateur, cette eau cède beaucoup de chaleur à l’air tout en ne refroidissant que de quelques degrés. (a) Explique l’observation 1 par la chaleur massique. (1 point) (b) Explique l’observation 2 par la chaleur massique. (1 point) (c) Énonce le principe général qui relie les deux observations. (1 point) (3 points)",
      ["(a) L’eau, de grande chaleur massique, absorbe une grande quantité d’énergie pour une faible hausse de température : elle retire beaucoup de chaleur au moteur sans bouillir vite.", "(b) Au radiateur, l’eau doit perdre beaucoup d’énergie pour refroidir de quelques degrés seulement : elle cède donc beaucoup de chaleur à l’air.", "(c) Principe : une substance de grande chaleur massique transporte beaucoup d’énergie avec de petits changements de sa propre température."],
      "<b>Réponse modèle :</b> (a) L’eau a une grande chaleur massique : il faut beaucoup d’énergie pour élever sa température d’un seul degré. En circulant dans le moteur, elle absorbe donc une grande quantité de chaleur tout en ne chauffant que modestement, ce qui protège le moteur de la surchauffe. (b) Au radiateur, la relation joue en sens inverse : pour que cette eau refroidisse de quelques degrés, elle doit céder une grande quantité d’énergie, qu’elle transmet à l’air qui traverse le radiateur. (c) Principe général : une substance de grande chaleur massique échange beaucoup d’énergie contre de petits changements de sa propre température; elle transporte donc efficacement la chaleur d’un endroit à un autre, ce qui fait de l’eau un excellent liquide de refroidissement.<br><br><b>Points d’attribution :</b> 1 point pour l’observation 1 expliquée (l’eau absorbe beaucoup de chaleur pour une faible hausse de température). 1 point pour l’observation 2 expliquée (l’eau cède beaucoup de chaleur pour une faible baisse de température). 1 point pour le principe général énoncé (une grande chaleur massique permet d’échanger beaucoup d’énergie avec de petits changements de température).", {});
  }
]), ["Le même principe explique le jour et le soir, l’hiver et l’été : suis l’énergie emmagasinée.", "Grande chaleur massique : température lente à changer, dans un sens comme dans l’autre."]);

/* ---------- Ajout du 21 novembre 2026 : plan de tests (decisions 9, 10, 11) ---------- */
E("s7f-u2-instrument-fonctions", 2, ["SC7.4.1"], 1, "var", varset([
  function () {
    return mcq("Comment un thermocouple mesure-t-il la température?", "Deux fils de métaux différents, soudés, produisent un signal électrique selon la chaleur", ["Un liquide coloré monte dans un tube de verre gradué selon la chaleur du milieu mesuré", "Deux lames de métaux différents se courbent ensemble selon la chaleur du milieu mesuré", "Un capteur capte le rayonnement invisible émis par la surface selon la chaleur mesurée"], "Le thermocouple joint deux métaux différents : leur jonction produit un signal électrique qui dépend de la température. C’est ce signal qu’on lit, pas une colonne de liquide.", {});
  },
  function () {
    return mcq("Comment un thermomètre à résistance mesure-t-il la température?", "La résistance électrique de sa sonde métallique varie de façon régulière avec la chaleur", ["La hauteur d’un liquide coloré dans un tube gradué varie de façon régulière avec la chaleur", "La courbure de deux lames soudées ensemble varie de façon régulière avec la chaleur ambiante", "Le rayonnement capté à distance par sa lentille varie de façon régulière avec la chaleur émise"], "Dans un thermomètre à résistance, la résistance électrique de la sonde augmente ou diminue régulièrement quand la température change : on mesure cette résistance pour connaître la température.", {});
  },
  function () {
    return mcq("Comment un thermomètre à infrarouge mesure-t-il la température?", "Il capte le rayonnement émis par la surface et le convertit en lecture de température", ["Il plonge une sonde métallique dans la matière et attend l’équilibre de température", "Il lit la hauteur d’un liquide qui monte dans un tube de verre gradué et scellé", "Il compare la courbure de deux lames métalliques soudées l’une contre l’autre"], "Le thermomètre à infrarouge n’a pas besoin de contact : il capte le rayonnement infrarouge que toute surface émet et le convertit en température de surface.", {});
  },
  function () {
    return mcq("Comment un thermomètre à bilame, comme celui d’un thermostat, réagit-il à la température?", "Ses deux métaux soudés se dilatent inégalement, ce qui courbe la lame et déplace un contact", ["Son liquide soudé dans un tube se dilate inégalement, ce qui courbe la lame du thermostat", "Ses deux fils soudés produisent un courant, ce qui courbe la lame et déplace un contact", "Son capteur soudé capte un rayonnement, ce qui courbe la lame et déplace le contact visé"], "Un bilame soude deux métaux qui se dilatent de quantités différentes : la lame se courbe quand la température change, et cette courbure peut déplacer une aiguille ou un contact de thermostat.", {});
  },
  function () {
    return mcq("Comment un thermomètre à liquide mesure-t-il la température?", "Son liquide se dilate en chauffant et monte dans un tube gradué jusqu’à la température", ["Sa résistance se dilate en chauffant et monte dans un tube gradué jusqu’à la température", "Ses deux métaux se dilatent en chauffant et se courbent dans un tube jusqu’à la température", "Son rayonnement se dilate en chauffant et monte dans un tube gradué jusqu’à la lecture"], "Le liquide du réservoir se dilate plus que le verre quand il chauffe : il monte dans le tube étroit, et la hauteur de la colonne indique la température sur l’échelle graduée.", {});
  }
]), ["Chaque instrument transforme la température en un signal différent : hauteur, courbure, courant, résistance ou rayonnement.", "Nomme d’abord le principe, puis l’instrument suit."]);
E("s7f-u2-instrument-usages", 2, ["SC7.4.1"], 1, "var", varset([
  function () {
    return mcq("Quel usage convient le mieux à un thermomètre à liquide en verre?", "Mesurer l’eau d’un bécher pendant une expérience ordinaire de laboratoire scolaire", ["Mesurer la surface d’une glissoire au soleil sans jamais toucher le métal chaud", "Mesurer l’intérieur d’un four industriel chauffé à plusieurs centaines de degrés", "Mesurer la température d’un moteur en marche depuis une passerelle éloignée du lieu"], "Le thermomètre à liquide en verre est l’instrument courant des liquides de laboratoire, dans sa plage ordinaire. Le verre fragile et sa plage limitée l’excluent des chaleurs extrêmes et des mesures sans contact.", {});
  },
  function () {
    return mcq("Quel usage convient le mieux à un thermomètre à infrarouge?", "Vérifier la surface chaude d’un appareil sans le toucher, depuis une courte distance", ["Plonger sa sonde dans un bécher d’eau tiède pendant une expérience de laboratoire", "Régler tout seul le chauffage d’une serre selon la température de l’air ambiant", "Enregistrer la température d’un four de potier pendant toute une cuisson longue"], "Le thermomètre à infrarouge lit une surface à distance, sans contact : il convient aux surfaces chaudes ou difficiles d’accès. Il ne plonge pas dans les liquides et ne commande aucun appareil.", {});
  },
  function () {
    return mcq("Quel usage convient le mieux à un thermostat à bilame?", "Mettre le chauffage en marche et l’arrêter tout seul selon la température d’une pièce", ["Mesurer avec précision la température d’un liquide versé dans un bécher de laboratoire", "Lire la température d’une surface éloignée sans établir aucun contact avec cette surface", "Mesurer la chaleur extrême d’un four industriel pendant une cuisson de plusieurs heures"], "Le bilame se courbe avec la température et actionne un contact : le thermostat commande donc le chauffage automatiquement. Ce n’est ni un instrument de lecture précise ni un capteur à distance.", {});
  },
  function () {
    return mcq("Quel usage convient le mieux à un thermocouple?", "Mesurer de très hautes températures, comme celles d’un four ou d’une flamme surveillée", ["Mesurer la température corporelle d’un élève en quelques secondes, sans aucun contact", "Mesurer l’eau tiède d’un bécher avec un instrument simple et peu coûteux de laboratoire", "Commander tout seul un chauffage domestique selon la température réglée de la pièce"], "Le thermocouple supporte des températures très élevées qui briseraient un thermomètre en verre : on l’emploie pour les fours et les flammes, avec un affichage du signal électrique.", {});
  },
  function () {
    return mcq("Quel usage convient le mieux à un thermomètre à résistance?", "Fournir des lectures précises et répétables, envoyées par fils à un affichage électronique", ["Donner une lecture rapide d’une surface chaude sans établir le moindre contact avec elle", "Actionner mécaniquement l’interrupteur d’un chauffage sans aucun circuit électronique lié", "Mesurer les liquides d’une expérience scolaire avec un simple tube de verre peu coûteux"], "La sonde à résistance donne un signal électrique précis et stable, qu’un affichage électronique convertit en température : on l’emploie quand la précision et l’enregistrement comptent.", {});
  }
]), ["Associe chaque instrument à la tâche que son principe rend possible.", "Contact ou non, chaleur extrême ou ordinaire, lecture ou commande : trois questions qui décident."]);
E("s7f-u2-lecture-echelle", 2, ["SC7.4.1"], 2, "gen", function () {
  var pas = pick([1, 2, 5, 10]);
  var depart = pick([-20, -10, 0, 10, 20]);
  var contexte = pick(["plongé dans un bécher d’eau", "placé dans l’air d’une serre", "plongé dans un bain d’eau tiède", "placé dans l’air d’une classe"]);
  var etapes = ri(3, 37);
  var lecture = depart + etapes * pas;
  var opts = [lecture - 2 * pas, lecture - pas, lecture, lecture + pas, lecture + 2 * pas];
  var choix = [opts[0], opts[1], opts[3], opts[4]];
  return mcq("Un thermomètre à liquide est " + contexte + ". Son échelle commence à " + depart + " °C et chaque petite division vaut " + pas + " °C. La colonne de liquide s’arrête après " + etapes + " petites divisions au-dessus du départ de l’échelle. Quelle est la lecture?",
    lecture + " °C",
    [choix[0] + " °C", choix[1] + " °C", choix[2] + " °C"],
    "On multiplie le nombre de divisions par la valeur de chacune : " + etapes + " fois " + pas + " °C égale " + (etapes * pas) + " °C, qu’on ajoute au départ de " + depart + " °C : la lecture est de <b>" + lecture + " °C</b>.", { pas: pas, depart: depart, etapes: etapes, lecture: lecture });
}, ["Multiplie les divisions par leur valeur, puis ajoute le départ de l’échelle.", "Une division de trop ou de moins décale la lecture d’exactement un pas."]);
E("s7f-u2-instrument-tache", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return mcq("Une infirmière scolaire doit mesurer la température d’un front sans contact et obtenir le résultat en quelques secondes. Quel instrument choisir, et pourquoi?", "Le thermomètre à infrarouge, car il lit le rayonnement du front sans le toucher du tout", ["Le thermomètre à liquide, car il lit la hauteur du liquide après un long contact du front", "Le thermocouple de four, car ses fils soudés supportent les chaleurs extrêmes du front", "Le thermostat à bilame, car sa lame courbe commande le chauffage de la pièce de soins"], "La tâche exige une mesure sans contact et rapide : seul le thermomètre à infrarouge lit le rayonnement émis par la surface, sans toucher la peau.", {});
  },
  function () {
    return mcq("Un élève mesure l’eau qui refroidit dans un bécher et consigne la lecture toutes les minutes. Quel instrument choisir, et pourquoi?", "Le thermomètre à liquide, car sa colonne se lit directement dans le liquide du bécher", ["Le thermomètre à infrarouge, car il lit la surface de l’eau sans jamais la toucher", "Le thermocouple de four, car il est conçu pour les températures extrêmes des fours", "Le thermostat à bilame, car il arrête le refroidissement dès la température atteinte"], "Pour un liquide ordinaire de laboratoire suivi minute par minute, le thermomètre à liquide plongé dans le bécher donne une lecture directe et suffisante.", {});
  },
  function () {
    return mcq("Le gardien d’une patinoire veut que le système de réfrigération démarre et s’arrête tout seul pour garder la glace à la bonne température. Quel instrument choisir, et pourquoi?", "Le thermostat à bilame, car sa lame courbe actionne l’interrupteur sans aide humaine", ["Le thermomètre à liquide, car sa colonne monte et descend dans le tube de verre scellé", "Le thermomètre à infrarouge, car il lit la glace à distance depuis les estrades du lieu", "Le thermocouple de four, car ses fils soudés supportent des températures très élevées"], "La tâche est une commande automatique, pas une lecture : le bilame du thermostat se courbe avec la température et ouvre ou ferme le circuit tout seul.", {});
  },
  function () {
    return mcq("Une station météo doit transmettre ses lectures de température par des fils jusqu’à un ordinateur qui les enregistre jour et nuit. Quel instrument choisir, et pourquoi?", "Le thermomètre à résistance, car son signal électrique voyage par les fils jusqu’à l’ordinateur", ["Le thermomètre à liquide, car sa colonne de verre se lit à l’œil nu dans le poste d’observation", "Le thermomètre à infrarouge, car il vise l’air ambiant à distance depuis le toit de la station", "Le thermostat à bilame, car sa lame commande un interrupteur mécanique dans le poste météo"], "L’enregistrement par ordinateur exige un signal électrique : la résistance de la sonde varie avec la température et ce signal se transmet par fils.", {});
  }
]), ["Souligne les exigences de la tâche : contact, vitesse, commande, transmission.", "L’instrument gagnant est celui dont le principe satisfait chaque exigence."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Taught instrument properties matched to extreme jobs (a kiln over eight hours, a blast furnace, a laboratory freezer). Level 2 boundary.
// LEVELBASIS: s7f-u2-instrument-extremes=match instrument properties to extreme jobs (SC7.4.1)
E("s7f-u2-instrument-extremes", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return mcq("Il faut mesurer la température à l’intérieur d’un haut-fourneau, où le métal fond, sans approcher l’instrument de l’ouverture. Quelle justification soutient le meilleur choix?", "Un thermocouple conçu pour les chaleurs extrêmes, car ses fils soudés supportent la chaleur et envoient le signal au loin", ["Un thermomètre à liquide en verre ordinaire, car son tube supporte la chaleur et envoie le signal au loin sans problème", "Un thermostat à bilame domestique ordinaire, car sa lame supporte la chaleur et envoie le signal au loin sans problème", "Un thermomètre à infrarouge de cuisine ordinaire, car sa lentille supporte la chaleur et mesure l’intérieur sans visée"], "Le thermocouple est conçu pour les températures extrêmes : sa jonction soudée supporte la chaleur du fourneau et son signal électrique se lit à distance. Le verre et les instruments domestiques y seraient détruits ou hors plage.", {});
  },
  function () {
    return mcq("Des scientifiques veulent la température de la surface d’une coulée de lave en mouvement, sans y plonger aucun instrument. Quelle justification soutient le meilleur choix?", "Le thermomètre à infrarouge, car il capte le rayonnement de la lave à distance et donne sa température de surface sans contact", ["Le thermomètre à liquide, car il se plonge dans la lave à distance et donne sa température de surface sans aucun contact direct", "Le thermomètre à résistance, car il se plonge dans la lave à distance et donne sa température de surface sans contact direct", "Le thermostat à bilame, car il se fixe sur la lave à distance et donne sa température de surface sans aucun contact direct"], "Aucun instrument de contact ne survit dans une lave en mouvement : le thermomètre à infrarouge lit son rayonnement depuis un endroit sûr et donne la température de sa surface.", {});
  },
  function () {
    return mcq("Un congélateur de laboratoire garde des échantillons à très basse température et un capteur doit y rester en permanence, relié à une alarme. Quelle justification soutient le meilleur choix?", "Un thermomètre à résistance en permanence dans le congélateur, car sa sonde donne un signal précis aux basses températures et peut déclencher l’alarme", ["Un thermomètre à liquide lu une fois par semaine dans le congélateur, car sa colonne donne un signal précis aux basses températures et déclenche l’alarme", "Un thermomètre à infrarouge pointé sur la porte du congélateur, car sa lentille donne un signal précis de l’intérieur et peut déclencher l’alarme", "Un thermostat à bilame lu à l’œil dans le congélateur, car sa lame donne un signal précis aux basses températures et peut déclencher l’alarme"], "Une surveillance permanente avec alarme exige un capteur électrique fixe : la sonde à résistance mesure en continu dans le froid et son signal peut déclencher l’alarme en cas d’écart.", {});
  },
  function () {
    return mcq("Il faut suivre la température d’un four de cuisson de poterie pendant huit heures et garder la trace des valeurs sans rester sur place. Quelle justification soutient le meilleur choix?", "Un thermocouple relié à un enregistreur, car il supporte la chaleur du four pendant des heures et son signal s’enregistre tout seul", ["Un thermomètre à liquide relié à un enregistreur, car il supporte la chaleur du four pendant des heures et sa colonne s’enregistre toute seule", "Un thermomètre à infrarouge relié à un enregistreur, car il vise l’intérieur du four fermé pendant des heures et son signal s’enregistre tout seul", "Un thermostat à bilame relié à un enregistreur, car il supporte la chaleur du four pendant des heures et sa courbure s’enregistre toute seule"], "Le suivi long d’un four exige un capteur qui supporte la chaleur et produit un signal enregistrable : le thermocouple remplit les deux conditions, contrairement aux lectures ponctuelles ou aux instruments en verre.", {});
  }
]), ["Aux températures extrêmes, demande d’abord : l’instrument survit-il, et son signal peut-il sortir?", "Plage de mesure et mode de lecture décident ensemble du choix."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The unit's canonical instrument cautions recognized in described set-ups (the bulb barely touching the water, infrared read on oven glass, a thermostat above a heating pipe). Per the November 26, 2026 principle, the error framing does not raise the level. Error framing.
// LEVELBASIS: s7f-u2-instrument-erreur=recognize canonical instrument use errors (SC7.4.1)
E("s7f-u2-instrument-erreur", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return mcq("Un élève pointe un thermomètre à infrarouge sur la vitre d’un four pour connaître la température de l’air intérieur, et consigne la valeur affichée. Quelle est la faille de ce montage?", "L’instrument mesure la surface de la vitre visée, pas l’air intérieur situé derrière la vitre du four", ["L’instrument mesure la température de l’air intérieur, mais son affichage arrondit toujours la valeur du four", "L’instrument exige un contact avec la vitre, donc la mesure sans contact fausse toujours la valeur du four", "L’instrument ne fonctionne jamais à travers une pièce chaude, donc la valeur affichée ne vaut rien du tout"], "Un thermomètre à infrarouge donne la température de la surface qu’il vise : ici la vitre, dont la température diffère de celle de l’air intérieur. La faille est dans le choix de la cible, pas dans l’instrument.", {});
  },
  function () {
    return mcq("Une élève plonge un thermomètre à liquide dans l’eau chaude et lit la colonne après deux secondes, avant qu’elle cesse de monter. Quelle est la faille de cette mesure?", "Le liquide n’a pas encore atteint la température de l’eau : la lecture prise trop tôt est trop basse et instable", ["Le liquide a dépassé la température de l’eau : la lecture prise trop tôt est trop haute et instable à ce moment", "Le thermomètre mesure sa propre échelle : la lecture prise trop tôt ne dépend jamais de l’eau du bécher chauffé", "Le verre du thermomètre gonfle aussitôt : la lecture prise trop tôt dépend seulement du gonflement du verre"], "Le thermomètre indique la température de son propre liquide : il faut attendre l’équilibre avec l’eau. Une lecture après deux secondes, pendant que la colonne monte encore, sous-estime la température.", {});
  },
  function () {
    return mcq("Un élève tient un thermomètre à liquide par le haut du tube, le réservoir à peine effleurant la surface de l’eau, pour mesurer l’eau du bécher. Quelle est la faille de ce montage?", "Le réservoir doit être entièrement plongé dans l’eau : un contact partiel donne la température entre l’air et l’eau", ["Le réservoir doit rester entièrement hors de l’eau : un contact complet donne la température entre l’air et l’eau", "Le tube doit être entièrement plongé dans l’eau : un contact partiel donne la température du tube plutôt que du liquide", "La main doit serrer le réservoir dans l’eau : un contact partiel donne la température de la main plutôt que du liquide"], "C’est le réservoir qui doit prendre la température du liquide : à peine effleuré, il reste influencé par l’air ambiant, et la lecture se situe entre les deux températures.", {});
  },
  function () {
    return mcq("Pour régler le chauffage d’une serre, on fixe le thermostat à bilame juste au-dessus d’un tuyau de chauffage chaud. Quelle est la faille de ce montage?", "Le thermostat mesure l’air chauffé par le tuyau voisin, pas l’air moyen de la serre : le chauffage s’arrêtera trop tôt", ["Le thermostat mesure l’air moyen de la serre, pas l’air du tuyau voisin : le chauffage s’arrêtera au bon moment prévu", "Le thermostat casse dès qu’il approche d’un tuyau chaud, donc aucune lecture de la serre ne sera jamais possible ici", "Le thermostat mesure seulement la température du tuyau lui-même, donc le chauffage de la serre ne démarrera jamais"], "Un capteur commande selon l’endroit où il se trouve : près du tuyau, l’air local est plus chaud que la moyenne de la serre, donc le thermostat coupe le chauffage avant que la serre entière soit assez chaude.", {});
  }
]), ["Cherche l’écart entre ce que l’instrument mesure vraiment et ce qu’on veut mesurer.", "La plupart des failles sont des failles de cible, de contact ou de temps d’attente."]);
E("s7f-u2-cr-instrument-paire", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return textq("Deux tâches de mesure (3 points)\n(a) Un cuisinier doit vérifier la température de surface d’une plaque de cuisson très chaude sans la toucher. (b) Une technicienne doit suivre la température à l’intérieur d’un four de laboratoire pendant une longue cuisson et enregistrer les valeurs. Pour chaque tâche, nomme l’instrument qui convient et justifie ton choix par le principe ou la propriété qui le rend apte à la tâche.", ["(a) le thermomètre à infrarouge : il lit le rayonnement de la surface, sans contact", "(b) le thermocouple (ou le thermomètre à résistance) relié à un enregistreur : il supporte la chaleur et son signal électrique s’enregistre"], "<b>Réponse modèle :</b> (a) Le thermomètre à infrarouge : il capte le rayonnement émis par la plaque et donne sa température de surface à distance, donc le cuisinier ne touche pas la surface dangereuse. (b) Le thermocouple relié à un enregistreur : sa jonction de deux métaux soudés supporte la chaleur du four pendant toute la cuisson, et le signal électrique produit peut être enregistré automatiquement, sans ouvrir le four.<br><br><b>Points d’attribution :</b> 1 point pour l’instrument de la tâche (a), nommé correctement. 1 point pour l’instrument de la tâche (b), nommé correctement. 1 point pour les justifications, chacune liée au principe ou à la condition décisive de sa tâche (sans contact; chaleur soutenue et signal enregistrable).", {});
  },
  function () {
    return textq("Deux tâches de mesure (3 points)\n(a) Le responsable d’une serre veut que le chauffage démarre et s’arrête tout seul selon la température de l’air. (b) Une élève mesure l’eau tiède d’un bécher pendant une expérience et lit la valeur directement, à chaque minute. Pour chaque tâche, nomme l’instrument qui convient et justifie ton choix par le principe ou la propriété qui le rend apte à la tâche.", ["(a) le thermostat à bilame : sa lame se courbe avec la température et actionne l’interrupteur toute seule", "(b) le thermomètre à liquide : plongé dans le liquide, sa colonne se lit directement sur l’échelle"], "<b>Réponse modèle :</b> (a) Le thermostat à bilame : ses deux métaux soudés se dilatent inégalement, la lame se courbe quand la température de l’air change, et cette courbure ouvre ou ferme l’interrupteur du chauffage sans intervention humaine. (b) Le thermomètre à liquide : plongé dans l’eau du bécher, son liquide se dilate jusqu’à la température de l’eau, et la hauteur de la colonne se lit directement sur l’échelle graduée, minute par minute.<br><br><b>Points d’attribution :</b> 1 point pour l’instrument de la tâche (a), nommé correctement. 1 point pour l’instrument de la tâche (b), nommé correctement. 1 point pour les justifications, chacune liée au principe ou à la condition décisive de sa tâche (commande automatique; lecture directe dans un liquide ordinaire).", {});
  }
]), ["Une tâche à la fois : nomme l’instrument, puis la condition qu’il satisfait.", "La justification doit citer le principe de fonctionnement, pas seulement le nom."]);
E("s7f-u2-cr-instrument-releve", 2, ["SC7.4.1"], 2, "var", varset([
  function () {
    return textq("Décris comment un thermomètre à liquide mesure la température d’un bécher d’eau chaude, et comment on prend correctement sa lecture. Ta description doit couvrir ce qui se passe dans l’instrument et les précautions de lecture. (2 points)", ["le liquide du réservoir se dilate en se réchauffant jusqu’à la température de l’eau et monte dans le tube; la hauteur de la colonne donne la température", "la lecture se prend quand la colonne cesse de monter, à la hauteur des yeux, le réservoir entièrement plongé"], "<b>Réponse modèle :</b> Le réservoir du thermomètre, entièrement plongé dans l’eau, se réchauffe jusqu’à la température de l’eau. Son liquide se dilate alors davantage que le verre et monte dans le tube étroit; quand la colonne cesse de monter, sa hauteur sur l’échelle graduée donne la température. On lit cette hauteur à la hauteur des yeux pour éviter l’erreur d’angle, sans retirer le thermomètre de l’eau.<br><br><b>Points d’attribution :</b> 1 point pour le fonctionnement (dilatation du liquide qui monte dans le tube jusqu’à l’équilibre). 1 point pour la lecture correcte (attendre l’arrêt de la colonne, lire à la hauteur des yeux, réservoir plongé).", {});
  },
  function () {
    return textq("Décris comment un thermocouple mesure la température à l’intérieur d’un four en marche, et comment on obtient sa lecture. Ta description doit couvrir ce qui se passe dans l’instrument et où la lecture se prend. (2 points)", ["la jonction de deux fils de métaux différents, placée dans le four, produit un signal électrique qui dépend de la température", "la lecture se prend sur l’affichage relié aux fils, à l’extérieur du four, sans ouvrir la porte"], "<b>Réponse modèle :</b> La jonction soudée de deux fils de métaux différents est placée à l’intérieur du four; selon la température qu’elle atteint, elle produit un signal électrique plus ou moins fort. Les fils transportent ce signal jusqu’à un affichage situé à l’extérieur, qui le convertit en température : la lecture se prend donc sur l’affichage, sans ouvrir le four et sans exposer l’utilisateur à la chaleur.<br><br><b>Points d’attribution :</b> 1 point pour le fonctionnement (jonction de deux métaux qui produit un signal selon la température). 1 point pour la lecture (signal transmis par les fils et lu sur l’affichage extérieur).", {});
  }
]), ["Deux moitiés : ce qui se passe dans l’instrument, puis comment on lit.", "Le thermomètre indique sa propre température : l’équilibre fait partie de la réponse."]);
E("s7f-u2-outils-securite", 2, ["SC7.6.7"], 2, "var", varset([
  function () {
    return mcq("Un bécher d’eau chauffe sur une plaque chauffante. Quelle conduite est la plus sécuritaire pour mesurer sa température avec un thermomètre en verre?", "Plonger le réservoir dans l’eau sans toucher les parois, attendre la lecture, puis retirer le thermomètre avant de déplacer le bécher", ["Utiliser le thermomètre comme bâton pour brasser l’eau chaude pendant le chauffage, puis le laisser appuyé contre la paroi du bécher", "Tenir le bécher chaud à la main au-dessus de la plaque pendant la lecture, puis poser le thermomètre en travers du bécher ouvert", "Secouer le thermomètre au-dessus du bécher pour le ramener à zéro, puis le plonger d’un coup sec dans l’eau portée à ébullition"], "Le thermomètre en verre est un instrument de mesure, pas un agitateur : on le plonge doucement, on attend la lecture à l’équilibre, et on le retire avant tout déplacement du récipient chaud.", {});
  },
  function () {
    return mcq("Un thermomètre en verre tombe et se brise sur le paillasse, répandant son liquide et des éclats de verre. Quelle conduite est la plus sécuritaire?", "Avertir l’enseignante ou l’enseignant, éloigner les autres élèves et ne rien ramasser à mains nues avant les consignes de nettoyage", ["Ramasser les éclats à mains nues le plus vite possible et jeter le tout dans la poubelle ordinaire de la classe sans rien signaler", "Balayer les éclats vers le sol avec la main, puis continuer l’expérience comme si le bris ne changeait rien au travail en cours", "Verser de l’eau sur les éclats pour les diluer, puis essuyer le paillasse avec les serviettes de papier de son propre cahier d’élève"], "Un bris de verre avec liquide répandu se signale immédiatement : on s’éloigne, on avertit l’adulte responsable et le nettoyage suit la procédure prévue, jamais à mains nues.", {});
  },
  function () {
    return mcq("Une élève doit transporter un bécher d’eau chaude de la plaque chauffante jusqu’à son poste de travail. Quelle conduite est la plus sécuritaire?", "Utiliser des pinces ou des gants résistants à la chaleur, vérifier que le trajet est libre et marcher lentement sans courir du tout", ["Tenir le bécher par le rebord avec deux doigts mouillés, vérifier que le trajet est libre et marcher vite pour finir plus tôt", "Remplir le bécher jusqu’au bord pour éviter les éclaboussures, puis le transporter à bout de bras au-dessus des cahiers des autres", "Poser le bécher chaud directement sur son cahier en arrivant, puis vérifier ensuite si la chaleur a marqué les pages du cahier"], "Un récipient chaud se transporte avec une protection contre la chaleur, sans être rempli à ras bord, sur un trajet dégagé, et se dépose sur une surface résistante à la chaleur.", {});
  },
  function () {
    return mcq("Pendant le chauffage d’un liquide, un élève remarque une fissure dans le bécher qu’il s’apprête à utiliser. Quelle conduite est la plus sécuritaire?", "Mettre le bécher fissuré de côté, en prendre un intact et signaler la fissure à l’enseignante ou à l’enseignant responsable du laboratoire", ["Utiliser le bécher fissuré quand même, en le chauffant plus doucement pour que la fissure ne s’ouvre pas pendant l’expérience en cours", "Coller la fissure avec du ruban adhésif, puis utiliser le bécher comme les autres pour le chauffage prévu pendant toute la période", "Cacher le bécher fissuré au fond d’une armoire pour qu’aucun autre élève ne s’en serve pendant le reste de l’année scolaire entière"], "La verrerie fissurée peut céder sous la chaleur : on la retire du service et on la signale. La réparer avec du ruban ou la cacher laisse le danger en place pour quelqu’un d’autre.", {});
  }
]), ["Sécurité d’abord : verre fragile, surfaces chaudes, déplacements dégagés.", "Le thermomètre mesure; il ne brasse pas et ne sert pas d’appui."]);

/* ----- bank-u3.js ----- */
// CRMARKS: s7f-u3-cr-classer-expliquer=2
// CRMARKS: s7f-u3-cr-pure=2
// CRMARKS: s7f-u3-cr-classify=3
// CRMARKS: s7f-u3-cr-dissolving=3
// CRMARKS: s7f-u3-cr-concentration=3
// CRMARKS: s7f-u3-cr-solubility=2
// CRMARKS: s7f-u3-cr-separate=3
// CRMARKS: s7f-u3-cr-three-part=3
// CRMARKS: s7f-u3-cr-distill=2
// CRMARKS: s7f-u3-cr-salt-decision=3
// CRMARKS: s7f-u3-cr-best-fit=3
// CRMARKS: s7f-u3-cr-design-solubility=4
// CRMARKS: s7f-u3-cr-new-question=2
// CRMARKS: s7f-u3-cr-particule-classer=3
// CRMARKS: s7f-u3-cr-plan-separation=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: s7f-u3-particle-pure=2
// CRMARKS: s7f-u3-pure-misconception=3
// CRMARKS: s7f-u3-light-test=3
// CRMARKS: s7f-u3-combination=3
// CRMARKS: s7f-u3-solute-solvent=2
// CRMARKS: s7f-u3-dissolving-particles=2
// CRMARKS: s7f-u3-conc-compare=3
// CRMARKS: s7f-u3-saturated=2
// CRMARKS: s7f-u3-conc-change=3
// CRMARKS: s7f-u3-solubility-temp=2
// CRMARKS: s7f-u3-solubility-pressure=3
// CRMARKS: s7f-u3-method-match=2
// CRMARKS: s7f-u3-method-property=3
// CRMARKS: s7f-u3-home-techniques=2
// CRMARKS: s7f-u3-choose-technique=3
// CRMARKS: s7f-u3-distill-parts=2
// CRMARKS: s7f-u3-distill-vs-evap=3
// CRMARKS: s7f-u3-fractional=2
// CRMARKS: s7f-u3-lives-effects=2
// CRMARKS: s7f-u3-salt-positive=2
// CRMARKS: s7f-u3-salt-negative=3
// CRMARKS: s7f-u3-salt-classify-effects=3
// CRMARKS: s7f-u3-deicer-compare=3
// CRMARKS: s7f-u3-salt-science=4
// CRMARKS: s7f-u3-salt-adv=3
// CRMARKS: s7f-u3-hypothesis-pattern=2
// CRMARKS: s7f-u3-hypothesis-background=3
// CRMARKS: s7f-u3-delimit=2
// CRMARKS: s7f-u3-delimit-plan=4
// CRMARKS: s7f-u3-best-fit=2
// CRMARKS: s7f-u3-interpolate=3
// CRMARKS: s7f-u3-extrapolate=4
// CRMARKS: s7f-u3-variables-solubility=3
// CRMARKS: s7f-u3-controls=2
// CRMARKS: s7f-u3-controls-judge=4
// CRMARKS: s7f-u3-procedure-order=3
// CRMARKS: s7f-u3-procedure-problem=2
// CRMARKS: s7f-u3-tools-safety=2
// CRMARKS: s7f-u3-tools-accurate=3
// CRMARKS: s7f-u3-new-questions=2
// CRMARKS: s7f-u3-modele-particulaire=3
// CRMARKS: s7f-u3-melange-classer-plus=3
// CRMARKS: s7f-u3-dissolution-identifier=3
// CRMARKS: s7f-u3-solubilite-changement=3
// CRMARKS: s7f-u3-separation-plan=3
// CRMARKS: s7f-u3-separation-propriete=4
// CRMARKS: s7f-u3-technique-quotidienne-id=2
// CRMARKS: s7f-u3-technique-quotidienne-choix=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: s7f-u3-particle-pure=b
// BIMODAL: s7f-u3-pure-misconception=b
// BIMODAL: s7f-u3-light-test=b
// BIMODAL: s7f-u3-combination=b
// BIMODAL: s7f-u3-solute-solvent=b
// BIMODAL: s7f-u3-dissolving-particles=b
// BIMODAL: s7f-u3-conc-compare=b
// BIMODAL: s7f-u3-saturated=b
// BIMODAL: s7f-u3-conc-change=b
// BIMODAL: s7f-u3-solubility-temp=b
// BIMODAL: s7f-u3-solubility-pressure=b
// BIMODAL: s7f-u3-method-match=b
// BIMODAL: s7f-u3-method-property=b
// BIMODAL: s7f-u3-home-techniques=b
// BIMODAL: s7f-u3-choose-technique=b
// BIMODAL: s7f-u3-distill-parts=b
// BIMODAL: s7f-u3-distill-vs-evap=b
// BIMODAL: s7f-u3-fractional=b
// BIMODAL: s7f-u3-lives-effects=b
// BIMODAL: s7f-u3-salt-positive=b
// BIMODAL: s7f-u3-salt-negative=b
// BIMODAL: s7f-u3-salt-classify-effects=b
// BIMODAL: s7f-u3-deicer-compare=b
// BIMODAL: s7f-u3-salt-science=b
// BIMODAL: s7f-u3-salt-adv=b
// BIMODAL: s7f-u3-hypothesis-pattern=b
// BIMODAL: s7f-u3-hypothesis-background=b
// BIMODAL: s7f-u3-delimit=b
// BIMODAL: s7f-u3-delimit-plan=b
// BIMODAL: s7f-u3-best-fit=b
// BIMODAL: s7f-u3-interpolate=a
// BIMODAL: s7f-u3-extrapolate=b
// BIMODAL: s7f-u3-variables-solubility=b
// BIMODAL: s7f-u3-controls=b
// BIMODAL: s7f-u3-controls-judge=b
// BIMODAL: s7f-u3-procedure-order=b
// BIMODAL: s7f-u3-procedure-problem=b
// BIMODAL: s7f-u3-tools-safety=b
// BIMODAL: s7f-u3-tools-accurate=b
// BIMODAL: s7f-u3-new-questions=b
// BIMODAL: s7f-u3-modele-particulaire=b
// BIMODAL: s7f-u3-melange-classer-plus=b
// BIMODAL: s7f-u3-dissolution-identifier=b
// BIMODAL: s7f-u3-solubilite-changement=b
// BIMODAL: s7f-u3-separation-plan=b
// BIMODAL: s7f-u3-separation-propriete=b
// BIMODAL: s7f-u3-technique-quotidienne-id=b
// BIMODAL: s7f-u3-technique-quotidienne-choix=b
// Sciences 7, Unite 3 : Les melanges et les solutions (SC7.7.1 a
// SC7.9.8), banque construite le Nov 16, 2026.
// Existing tests and question banks were reviewed only to gauge the expected depth and range of treatment. All items in this bank were written new for this app.
// Residus CORE : les questions de SC7.7.6 et SC7.9.6 evaluent le choix et
// l'ordre des techniques de separation ainsi que le jugement sur les
// procedures; elles n'evaluent pas la manipulation reelle en laboratoire.
// Les questions de SC7.9.7 evaluent le jugement sur l'usage efficace et
// exact des instruments; elles n'evaluent pas la manipulation elle-meme.

/* ---------- SC7.7.1 Substances pures et melanges ---------- */
E("s7f-u3-classify-pure", 3, ["SC7.7.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces substances est une substance pure, selon la théorie particulaire de la matière?", "L’eau distillée, formée d’un seul type de particules identiques entre elles", ["L’eau de mer, formée de particules d’eau et de sels dissous variés", "L’air de la classe, formé de plusieurs gaz mélangés les uns aux autres", "Le jus d’orange, formé d’eau, de sucres et de pulpe en suspension"], "Une substance pure ne contient qu’un seul type de particules. L’eau distillée n’en contient qu’un; l’eau de mer, l’air et le jus sont des mélanges de plusieurs types de particules.", {});
  },
  function () {
    var q = mcq("Dans le schéma des particules, quel récipient montre une substance pure?", "Le récipient 1, qui contient un seul type de particules du début à la fin", ["Le récipient 2, qui contient deux types de particules mélangés également", "Le récipient 3, qui contient deux types de particules séparés en couches", "Aucun récipient, car les trois contiennent plusieurs types de particules"], "Le récipient 1 ne contient qu’un seul type de particules : c’est une substance pure. Les récipients 2 et 3 contiennent deux types de particules : ce sont des mélanges.", {}); q.figure = s7fMixturePanelSVG(); return q;
  }
]), ["Substance pure égale un seul type de particules.", "Compte les types de particules, pas leur nombre."]);
E("s7f-u3-particle-pure", 3, ["SC7.7.1"], 1, "var", varset([
  function () {
    return mcq("Un échantillon contient uniquement des particules toutes identiques. Comment classe-t-on cet échantillon?", "Comme une substance pure, car un seul type de particules le compose entièrement", ["Comme un mélange homogène, car un seul type de particules le compose entièrement", "Comme un mélange hétérogène, car les particules sont réparties également partout", "Comme une solution, car les particules sont trop petites pour être vues à l’œil nu"], "Un seul type de particules signifie une substance pure. Un mélange, homogène ou non, contient toujours au moins deux types de particules.", {});
  }
]), ["La définition décide : un type ou plusieurs types de particules?", "La répartition égale ne transforme pas une substance pure en mélange."]);
E("s7f-u3-pure-misconception", 3, ["SC7.7.1"], 2, "var", varset([
  function () {
    return mcq("Un élève affirme : « L’eau du robinet est une substance pure parce qu’elle est claire et propre. » Quelle réponse corrige correctement cette affirmation?", "« L’eau du robinet est un mélange : elle contient des minéraux dissous et des produits de traitement en plus des particules d’eau. »", ["« L’eau du robinet est une substance pure : toute eau claire et propre ne contient qu’un seul type de particules. »", "« L’eau du robinet est un mélange hétérogène : on peut voir ses minéraux à l’œil nu quand on la regarde de près. »", "« L’eau du robinet est une substance pure seulement l’hiver, quand les minéraux dissous gèlent dans les tuyaux. »"], "La clarté ne décide pas de la pureté chimique. L’eau du robinet contient des substances dissoutes invisibles : c’est un mélange (une solution), pas une substance pure.", {});
  }
]), ["Pur, en sciences, décrit les particules, pas l’apparence.", "Invisible ne veut pas dire absent : les substances dissoutes comptent."]);
E("s7f-u3-cr-pure", 3, ["SC7.7.1"], 2, "var", varset([
  function () {
    return textq("Un élève mélange du sable fin dans de l’eau distillée, agite, puis laisse reposer. (a) Classe l’eau distillée de départ et le mélange final, en utilisant la théorie particulaire. (b) Explique pourquoi le classement change après l’ajout du sable. (2 points)", ["l’eau distillée est une substance pure (un seul type de particules)", "le mélange final contient deux types de particules (eau et sable) : c’est un mélange, et comme le sable finit par se déposer, un mélange hétérogène"], "<b>Réponse modèle :</b> (a) L’eau distillée de départ est une substance pure : elle ne contient qu’un seul type de particules. Après l’ajout du sable, le contenu du récipient est un mélange, car il contient deux types de particules, celles de l’eau et celles du sable; comme le sable se dépose au fond au lieu de se répartir également, c’est un mélange hétérogène. (b) Le classement change parce que le nombre de types de particules change : un seul type donne une substance pure, deux types ou plus donnent un mélange.<br><br><b>Points d’attribution :</b> 1 point pour les deux classements corrects. 1 point pour l’explication fondée sur le nombre de types de particules.", {});
  }
]), ["Classe par les particules : avant, un type; après, deux types.", "Le sable déposé au fond annonce le caractère hétérogène."]);

/* ---------- SC7.7.2 Melanges heterogenes et homogenes ---------- */
E("s7f-u3-classify-mixtures", 3, ["SC7.7.2"], 1, "var", varset([
  function () {
    return mcq("Lequel de ces mélanges est un mélange homogène (une solution)?", "L’eau salée, où le sel dissous est réparti également dans toute l’eau contenue", ["Le mélange de sable et d’eau, où le sable se dépose au fond du récipient", "La salade de fruits, où chaque morceau de fruit reste visible et distinct", "Le granit, où chaque minéral forme des grains visibles dans la roche"], "Dans un mélange homogène, les particules sont réparties également et on ne distingue pas les composantes : l’eau salée en est un exemple. Les autres mélanges montrent des parties distinctes : ils sont hétérogènes.", {});
  },
  function () {
    return mcq("Lequel de ces mélanges est un mélange hétérogène (mécanique)?", "Le mélange de céréales, où chaque sorte de grain reste visible et séparable", ["L’eau sucrée, où le sucre dissous est réparti également dans toute l’eau", "L’air, où les gaz sont répartis également dans toute l’atmosphère terrestre", "Le vinaigre, où l’acide est réparti également dans toute l’eau du produit"], "Un mélange hétérogène garde des parties distinctes et visibles : les grains de céréales. Les autres exemples sont des solutions, aux composantes réparties également.", {});
  }
]), ["Homogène : impossible de distinguer les parties. Hétérogène : les parties se voient.", "Dissous et réparti également égale solution."]);
E("s7f-u3-light-test", 3, ["SC7.7.2"], 2, "var", varset([
  function () {
    return mcq("On fait traverser un faisceau lumineux à deux liquides : dans le premier, le faisceau reste invisible; dans le second, son trajet brille dans le liquide. Que peut-on conclure?", "Le second liquide contient des particules en suspension assez grosses pour diffuser la lumière : ce n’est pas une vraie solution", ["Le premier liquide contient des particules en suspension assez grosses pour diffuser la lumière dans toutes les directions", "Les deux liquides sont des solutions véritables, car un faisceau peut traverser n’importe quel mélange sans exception", "Le second liquide est une substance pure, car seules les substances pures peuvent diffuser la lumière d’un faisceau"], "Dans une vraie solution, les particules dissoutes sont trop petites pour diffuser la lumière : le faisceau reste invisible. Un trajet brillant signale des particules en suspension : un mélange hétérogène très fin.", {});
  }
]), ["Le faisceau visible trahit des particules assez grosses pour diffuser la lumière.", "Dissous égale trop petit pour être vu, même par un faisceau."]);
E("s7f-u3-combination", 3, ["SC7.7.2"], 2, "var", varset([
  function () {
    return mcq("Un verre contient de l’eau, du sable déposé au fond, du sel dissous invisible et une goutte d’huile qui flotte. Quel énoncé classe correctement le contenu du verre?", "C’est un mélange globalement hétérogène, qui contient en plus une solution (l’eau salée) comme l’une de ses parties", ["C’est une solution complète, car le sel dissous rend tout le contenu homogène du haut jusqu’au fond du verre", "C’est une substance pure, car l’eau constitue la plus grande partie du contenu du verre examiné en classe", "C’est un mélange homogène, car l’huile, le sable et l’eau finissent toujours par se mélanger également"], "Le verre entier n’est pas uniforme (sable au fond, huile en surface) : c’est un mélange hétérogène. Mais sa partie liquide, l’eau salée, est elle-même une solution : les deux classements coexistent à des niveaux différents.", {});
  }
]), ["Classe le tout, puis classe chaque partie séparément.", "Un mélange peut contenir une solution sans être une solution."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught classification criteria applied to three described mixtures and justified by particle distribution. Makeup divergence from the English counterpart at the same level: the English item classified one unknown drink from four examinations. Level 2 boundary.
// LEVELBASIS: s7f-u3-cr-classify=classify mixtures by particle distribution (SC7.7.2)
E("s7f-u3-cr-classify", 3, ["SC7.7.2"], 2, "var", varset([
  function () {
    return textq("Classe chacun de ces mélanges comme homogène ou hétérogène, et justifie chaque classement par la répartition de ses particules : (a) du lait au chocolat bien brassé; (b) de l’eau de mer filtrée des débris; (c) un bol de soupe aux légumes. (3 points)", ["le lait au chocolat bien brassé : homogène en apparence d’usage courant (les particules sont réparties finement); on accepte aussi hétérogène très fin si la justification parle de particules de cacao et de gras en suspension", "l’eau de mer filtrée : homogène, car les sels sont dissous et répartis également", "la soupe aux légumes : hétérogène, car les morceaux restent distincts et inégalement répartis"], "<b>Réponse modèle :</b> (a) Le lait au chocolat bien brassé paraît homogène à l’œil : ses particules sont réparties très finement dans tout le liquide (on accepte aussi « hétérogène très fin », si la justification nomme les particules de cacao et de matière grasse en suspension). (b) L’eau de mer filtrée est homogène : une fois les débris retirés, les sels dissous sont répartis également dans toute l’eau. (c) La soupe aux légumes est hétérogène : ses morceaux restent visibles, distincts et inégalement répartis. Dans chaque cas, le classement suit la répartition des particules : égale et indistincte pour l’homogène, inégale et distincte pour l’hétérogène.<br><br><b>Points d’attribution :</b> 1 point pour le classement du lait au chocolat avec sa justification. 1 point pour l’eau de mer homogène, justifiée par la dissolution. 1 point pour la soupe hétérogène, justifiée par les parties distinctes.", {});
  }
]), ["Un classement par mélange, chacun justifié par les particules.", "La question se décide sur la répartition, pas sur l’apparence générale."]);

/* ---------- SC7.7.3 Dissolution, solute et solvant ---------- */
E("s7f-u3-solute-solvent", 3, ["SC7.7.3"], 1, "var", varset([
  function () {
    return mcq("On prépare une limonade en dissolvant du sucre dans de l’eau. Quels sont le soluté et le solvant?", "Le soluté est le sucre dissous et le solvant est l’eau qui le dissout dans la limonade", ["Le soluté est l’eau dissoute et le solvant est le sucre qui la dissout dans la limonade", "Le soluté est le sucre dissous et le solvant est le verre qui contient la limonade préparée", "Le soluté est la limonade entière et le solvant est le sucre ajouté à la fin de la préparation"], "Le soluté est la substance qui se dissout (le sucre); le solvant est la substance qui dissout (l’eau). Leur union forme la solution.", {});
  },
  function () {
    return mcq("Dans une teinture d’iode, une petite quantité d’iode est dissoute dans beaucoup d’alcool. Quels sont le soluté et le solvant?", "Le soluté est l’iode et le solvant est l’alcool, présent en plus grande quantité dans la teinture", ["Le soluté est l’alcool et le solvant est l’iode, présent en plus grande quantité dans la teinture", "Le soluté est la teinture entière et le solvant est le flacon qui la contient au complet", "Le soluté est l’iode et le solvant est l’air qui entoure le flacon pendant son utilisation"], "Le solvant est généralement la substance présente en plus grande quantité, celle qui dissout : ici l’alcool. L’iode, dissous, est le soluté.", {});
  }
]), ["Soluté : dissous. Solvant : dissout. Les deux mots se ressemblent; leurs rôles sont opposés.", "Le solvant est souvent le liquide présent en plus grande quantité."]);
E("s7f-u3-dissolving-particles", 3, ["SC7.7.3"], 1, "var", varset([
  function () {
    return mcq("Selon le modèle particulaire, que se passe-t-il quand du sel se dissout dans l’eau?", "Les particules de sel se détachent les unes des autres et se répartissent également parmi les particules d’eau", ["Les particules de sel fondent et deviennent des particules d’eau identiques à celles du solvant utilisé", "Les particules de sel disparaissent complètement et cessent d’exister dans la solution obtenue", "Les particules de sel deviennent plus grosses et se déposent lentement au fond du récipient agité"], "Dissoudre ne détruit rien : les particules du soluté se séparent et se dispersent également parmi les particules du solvant. C’est pourquoi le sel reste récupérable par évaporation.", {});
  }
]), ["Les particules du soluté survivent à la dissolution; elles se dispersent.", "Récupérable par évaporation : la preuve que rien n’a disparu."]);
E("s7f-u3-solution-states", 3, ["SC7.7.3"], 2, "var", varset([
  function () {
    return mcq("Laquelle de ces solutions contient un soluté gazeux?", "Une boisson gazeuse, où du dioxyde de carbone est dissous dans l’eau sous pression", ["Une eau salée, où du sel solide est dissous dans l’eau à la pression ordinaire", "Un sirop, où du sucre solide est dissous dans l’eau chaude du récipient utilisé", "Un vinaigre, où un liquide est dissous dans l’eau à la température de la pièce"], "Les bulles d’une boisson gazeuse viennent d’un gaz dissous, le dioxyde de carbone : une solution peut donc contenir un soluté gazeux dans un solvant liquide.", {});
  }
]), ["Un soluté n’est pas forcément un solide : il peut être liquide ou gazeux.", "Les bulles qui s’échappent à l’ouverture étaient dissoutes sous pression."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical particle account of dissolving produced in written form (particles detach, disperse evenly, and are conserved). Recognition test.
// LEVELBASIS: s7f-u3-cr-dissolving=produce the particle account of dissolving (SC7.7.3)
E("s7f-u3-cr-dissolving", 3, ["SC7.7.3"], 2, "var", varset([
  function () {
    return textq("Un cube de sucre déposé dans un thé chaud « disparaît » en quelques minutes. Explique, avec le modèle particulaire de la matière, où est passé le sucre et pourquoi on goûte le sucre dans tout le thé, même dans la première gorgée du haut. (3 points)", ["les particules de sucre se détachent du cube et se séparent les unes des autres", "elles se répartissent également parmi les particules d’eau dans tout le thé", "le goût uniforme prouve la répartition égale; le sucre existe toujours et serait récupérable par évaporation"], "<b>Réponse modèle :</b> Le sucre n’a pas disparu. Au contact de l’eau chaude, ses particules se détachent du cube une à une et se dispersent parmi les particules d’eau. Le brassage et le mouvement des particules les répartissent également dans tout le thé : c’est pourquoi chaque gorgée, même la première en surface, goûte le sucre. La dissolution est une dispersion, pas une destruction : en faisant évaporer l’eau, on récupérerait le sucre.<br><br><b>Points d’attribution :</b> 1 point pour les particules de sucre qui se détachent et se séparent. 1 point pour la répartition égale dans tout le solvant. 1 point pour la conservation du sucre, appuyée par le goût uniforme ou la récupération par évaporation.", {});
  }
]), ["Le mot « disparaît » est le piège : suis les particules.", "Le goût uniforme est une preuve de répartition, pas seulement un détail."]);

/* ---------- SC7.7.4 Concentrations des solutions ---------- */
E("s7f-u3-conc-compare", 3, ["SC7.7.4"], 2, "var", varset([
  function () {
    var q = mcq("Trois béchers contiennent des solutions de jus en poudre : le bécher A, 10 g dans 200 mL; le bécher B, 10 g dans 100 mL; le bécher C, 20 g dans 200 mL. Quel énoncé compare correctement leurs concentrations?", "Les béchers B et C ont la même concentration, deux fois plus élevée que celle du bécher A montré", ["Le bécher A a la concentration la plus élevée, car il contient le plus grand volume de solution", "Le bécher C a une concentration deux fois plus faible que celle du bécher B, car son volume double", "Les trois béchers ont la même concentration, car ils contiennent tous du jus en poudre dissous"], "La concentration compare la quantité de soluté au volume de solution. B : 10 g par 100 mL. C : 20 g par 200 mL, c’est-à-dire aussi 10 g par 100 mL. A : 10 g par 200 mL, soit la moitié. B et C sont donc égaux et doubles de A.", {}); q.figure = s7fConcentrationSVG([{label: 'Becher A', solute: 10, vol: 200}, {label: 'Becher B', solute: 10, vol: 100}, {label: 'Becher C', solute: 20, vol: 200}]); return q;
  },
  function () {
    return mcq("On verse la moitié d’une solution de 20 g de sel dans 200 mL d’eau dans un autre bécher. Que devient la concentration de chaque moitié?", "Elle reste la même dans les deux béchers, car le rapport entre le sel et l’eau ne change pas au partage", ["Elle double dans le premier bécher, car il contient maintenant la même quantité de sel qu’au départ", "Elle tombe à zéro dans le second bécher, car le sel reste toujours dans le premier bécher versé", "Elle diminue de moitié dans les deux béchers, car le volume de chacun a diminué de moitié aussi"], "Partager une solution partage le soluté et le solvant dans la même proportion : le rapport, donc la concentration, reste identique dans chaque moitié.", {});
  }
]), ["Concentration égale quantité de soluté par volume de solution.", "Ramène chaque bécher à la même base : grammes par 100 mL."]);
E("s7f-u3-saturated", 3, ["SC7.7.4"], 1, "var", varset([
  function () {
    return mcq("On ajoute du sucre à un verre d’eau en brassant. À un moment, le sucre ajouté cesse de se dissoudre et reste au fond malgré le brassage. Comment qualifie-t-on la solution?", "Elle est saturée : elle contient le maximum de sucre qu’elle peut dissoudre à cette température", ["Elle est diluée : elle contient le maximum de sucre qu’elle peut dissoudre à cette température", "Elle est concentrée au point de devenir une substance pure à cette température précise", "Elle est devenue un mélange hétérogène définitif qui ne peut plus dissoudre de sucre du tout"], "Une solution saturée contient le maximum de soluté dissous possible à cette température : tout ajout reste non dissous au fond. Chauffer la solution permettrait d’en dissoudre davantage.", {});
  }
]), ["Le soluté qui refuse de se dissoudre annonce la saturation.", "Saturée ne veut pas dire « pour toujours » : la température change la limite."]);
E("s7f-u3-conc-change", 3, ["SC7.7.4"], 2, "var", varset([
  function () {
    return mcq("Une solution de 15 g de sel dans 100 mL d’eau est trop salée pour une expérience. Quelle action la rend moins concentrée sans changer la quantité de sel déjà dissoute?", "Ajouter de l’eau pure pour augmenter le volume, ce qui dilue le même sel dans plus de solvant", ["Faire évaporer une partie de l’eau pour diminuer le volume, ce qui étend le même sel partout", "Brasser la solution plus longtemps pour répartir le même sel dans le même volume d’eau froide", "Refroidir la solution pour ralentir les particules, ce qui rend le même sel moins présent"], "Diluer, c’est ajouter du solvant : la même quantité de sel se répartit dans un plus grand volume, donc la concentration baisse. Évaporer l’eau ferait l’inverse.", {});
  }
]), ["Deux leviers : plus de solvant dilue; moins de solvant concentre.", "La quantité de sel ne change pas dans la bonne réponse."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught concentration routine in two cued steps (the total solute in the prepared volume, then the dilution that halves the concentration). Makeup divergence from the English counterpart at the same level: the English item compared two drinks at a common volume. Level 2 boundary.
// LEVELBASIS: s7f-u3-cr-concentration=compute a solute total and a dilution to a target concentration (SC7.7.4)
E("s7f-u3-cr-concentration", 3, ["SC7.7.4"], 2, "var", varset([
  function () {
    return textq("Une recette d’expérience demande une solution de sel à 5 g par 100 mL. Un élève a préparé 300 mL d’une solution à 10 g par 100 mL. (a) Calcule la quantité de sel dissoute dans ses 300 mL. (b) Explique comment il peut obtenir la concentration demandée à partir de sa solution, et calcule le volume final. (3 points)", ["le sel dissous : 10 g par 100 mL fois 3, donc 30 g de sel dans les 300 mL", "la dilution : ajouter de l’eau pour doubler le volume, car la concentration doit être divisée par deux", "le volume final : 600 mL à 5 g par 100 mL, qui contient toujours les mêmes 30 g de sel"], "<b>Réponse modèle :</b> (a) À 10 g par 100 mL, chaque tranche de 100 mL contient 10 g de sel; 300 mL contiennent donc 3 fois 10 g, soit 30 g de sel. (b) Pour passer de 10 g à 5 g par 100 mL, il faut diviser la concentration par deux, donc doubler le volume en ajoutant de l’eau pure : le volume final est de 600 mL. Les 30 g de sel sont inchangés; ils sont simplement répartis dans deux fois plus d’eau, ce qui donne bien 5 g par 100 mL.<br><br><b>Points d’attribution :</b> 1 point pour la quantité de sel calculée (30 g). 1 point pour la méthode de dilution par ajout d’eau. 1 point pour le volume final de 600 mL, avec la conservation des 30 g de sel.", {});
  }
]), ["Travaille par tranches de 100 mL pour le calcul de départ.", "Diluer ne retire pas de sel; cela ajoute de l’eau."]);

/* ---------- SC7.7.5 Facteurs de la solubilite ---------- */
E("s7f-u3-solubility-temp", 3, ["SC7.7.5"], 1, "var", varset([
  function () {
    return mcq("Comment la solubilité de la plupart des solutés solides change-t-elle quand la température de l’eau augmente?", "Elle augmente : l’eau chaude peut dissoudre une plus grande quantité du solide donné", ["Elle diminue : l’eau chaude peut dissoudre une plus petite quantité du solide donné", "Elle reste exactement la même : la température ne change jamais la solubilité des solides", "Elle devient nulle : l’eau chaude ne peut plus dissoudre aucun solide quel qu’il soit"], "Pour la plupart des solides, la solubilité augmente avec la température : c’est pourquoi le sucre se dissout davantage dans un thé chaud que dans un thé glacé.", {});
  },
  function () {
    return mcq("Pourquoi une boisson gazeuse tiède perd-elle ses bulles plus vite qu’une boisson gazeuse froide?", "Parce que la solubilité des gaz diminue quand la température augmente, donc le gaz s’échappe de la boisson tiède", ["Parce que la solubilité des gaz augmente quand la température augmente, donc le gaz s’échappe de la boisson tiède", "Parce que le gaz d’une boisson tiède se transforme en liquide et coule au fond de la bouteille ouverte", "Parce que la chaleur crée de nouvelles bulles qui poussent les anciennes hors de la boisson tiède"], "Les gaz se comportent à l’inverse des solides : leur solubilité diminue quand la température monte. Réchauffée, la boisson ne peut plus garder son gaz dissous, qui s’échappe en bulles.", {});
  }
]), ["Solides et gaz réagissent en sens opposés à la température.", "Pense au thé sucré pour les solides et à la boisson gazeuse pour les gaz."]);
E("s7f-u3-solubility-pressure", 3, ["SC7.7.5"], 2, "var", varset([
  function () {
    return mcq("Une bouteille de boisson gazeuse est fermée sous pression. Au moment de l’ouverture, un sifflement se fait entendre et des bulles se forment partout. Quelle explication est correcte?", "La pression baisse à l’ouverture, la solubilité du gaz diminue, et le gaz dissous s’échappe en bulles dans la boisson", ["La pression monte à l’ouverture, la solubilité du gaz augmente, et le gaz dissous s’échappe en bulles dans la boisson", "La température baisse à l’ouverture, la solubilité du gaz diminue, et le gaz dissous se transforme en glace dans la boisson", "La pression baisse à l’ouverture, le gaz se dissout davantage, et les bulles viennent de l’air extérieur qui entre"], "Sous pression dans la bouteille fermée, beaucoup de gaz reste dissous. À l’ouverture, la pression chute, la solubilité du gaz diminue d’autant, et l’excès de gaz s’échappe : ce sont les bulles et le sifflement.", {});
  }
]), ["La pression agit surtout sur les gaz dissous.", "Bouteille fermée : haute pression, gaz gardé. Ouverte : pression basse, gaz libéré."]);
E("s7f-u3-cr-solubility", 3, ["SC7.7.5"], 2, "var", varset([
  function () {
    return textq("Un lac se réchauffe pendant une longue canicule, et les poissons montrent des signes de manque d’oxygène même si l’eau reste claire. Explique ce phénomène à l’aide des facteurs qui affectent la solubilité d’un gaz. (2 points)", ["l’oxygène est un gaz dissous dans l’eau du lac", "la solubilité des gaz diminue quand la température augmente, donc l’eau chaude du lac contient moins d’oxygène dissous pour les poissons"], "<b>Réponse modèle :</b> Les poissons respirent l’oxygène dissous dans l’eau, un gaz en solution. Or la solubilité d’un gaz diminue quand la température de l’eau augmente. Pendant la canicule, l’eau du lac, plus chaude, ne peut donc plus garder autant d’oxygène dissous : la quantité disponible pour les poissons baisse, même si l’eau reste claire et semble inchangée.<br><br><b>Points d’attribution :</b> 1 point pour l’oxygène identifié comme un gaz dissous dont dépendent les poissons. 1 point pour le lien entre température élevée et solubilité réduite des gaz.", {});
  }
]), ["Le facteur en jeu est la température, et le soluté est un gaz.", "Applique la règle des gaz, pas celle des solides."]);

/* ---------- SC7.7.6 Identifier et separer les composantes ---------- */
E("s7f-u3-method-match", 3, ["SC7.7.6"], 1, "var", varset([
  function () {
    return mcq("Quelle technique sépare un mélange de sable et d’eau en exploitant la grosseur des particules?", "La filtration, qui retient le sable dans le filtre et laisse passer l’eau du mélange versé", ["L’évaporation, qui retient le sable dans le filtre et laisse passer l’eau du mélange versé", "La distillation, qui retient le sable dans le filtre et laisse passer l’eau du mélange versé", "La décantation magnétique, qui retient le sable et laisse passer l’eau du mélange versé"], "La filtration sépare selon la grosseur : les grains de sable, trop gros pour les pores du filtre, sont retenus, pendant que l’eau traverse.", {});
  },
  function () {
    return mcq("Quelle technique sépare le sel dissous de l’eau salée en exploitant le point d’ébullition de l’eau?", "L’évaporation, qui laisse le sel derrière pendant que l’eau s’échappe en vapeur chauffée", ["La filtration, qui laisse le sel derrière pendant que l’eau s’échappe en vapeur chauffée", "Le tamisage, qui laisse le sel derrière pendant que l’eau s’échappe en vapeur chauffée", "La décantation, qui laisse le sel derrière pendant que l’eau s’échappe en vapeur chauffée"], "Le sel dissous passe à travers tout filtre : il faut changer l’eau d’état. L’évaporation transforme l’eau en vapeur et laisse le sel solide derrière.", {});
  }
]), ["Chaque technique exploite une propriété différente : grosseur, ébullition, densité, magnétisme.", "Dissous signifie trop petit pour un filtre."]);
E("s7f-u3-method-property", 3, ["SC7.7.6"], 2, "var", varset([
  function () {
    return mcq("Un mélange contient de la limaille de fer, du sable et des copeaux de bois dans l’eau. Quelle suite de techniques sépare les trois solides le plus efficacement?", "Un aimant retire le fer, la filtration retient le sable et les copeaux, puis le tri des copeaux qui flottent complète la séparation", ["L’évaporation retire le fer, la filtration dissout le sable, puis le séchage transforme les copeaux en sable fin séparable", "Un aimant retire le sable, la distillation retient le fer, puis la filtration fait flotter les copeaux hors du mélange", "La filtration retire d’abord les trois solides mélangés, puis un aimant sépare le mélange sec sans autre étape utile"], "Chaque propriété est exploitée à son tour : le magnétisme pour le fer, la filtration pour les solides restants, et la flottation pour distinguer les copeaux légers du sable lourd.", {});
  }
]), ["Associe chaque composante à sa propriété distinctive, dans un ordre réalisable.", "L’aimant ne fonctionne que sur le fer : commence par lui."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Taught separation methods chosen for a described four-part mixture and explained by the properties they exploit, in workable order. Makeup divergence from the English counterpart at the same level: the English mixture was sawdust and water. Level 2 boundary.
// LEVELBASIS: s7f-u3-cr-separate=plan a separation from taught methods and their properties (SC7.7.6)
E("s7f-u3-cr-separate", 3, ["SC7.7.6"], 2, "var", varset([
  function () {
    return textq("On te remet un mélange d’eau, de sable, de sel dissous et de petits cailloux. Décris un plan complet, étape par étape, pour récupérer le sable sec, les cailloux et le sel séparément. Nomme la technique de chaque étape et la propriété qu’elle exploite. (3 points)", ["le tamisage ou le tri retient les cailloux (grosseur)", "la filtration sépare le sable de l’eau salée (grosseur des grains contre pores du filtre)", "l’évaporation de l’eau salée récupère le sel (point d’ébullition différent, l’eau devient vapeur)"], "<b>Réponse modèle :</b> Étape 1 : tamiser le mélange pour retirer les cailloux, trop gros pour passer à travers le tamis (propriété : la grosseur des particules). Étape 2 : filtrer le reste; le sable est retenu par le filtre pendant que l’eau salée traverse, puis laisser sécher le sable (propriété : la grosseur des grains de sable contre les pores du filtre). Étape 3 : faire évaporer l’eau du filtrat, par chauffage doux ou au soleil; l’eau devient vapeur et le sel reste au fond du récipient (propriété : l’eau s’évapore à une température où le sel reste solide).<br><br><b>Points d’attribution :</b> 1 point pour le retrait des cailloux par tamisage, avec sa propriété. 1 point pour la filtration du sable, avec sa propriété. 1 point pour l’évaporation qui récupère le sel, avec sa propriété.", {});
  }
]), ["Du plus gros au plus fin, puis le dissous en dernier.", "Chaque étape nomme sa technique et la propriété exploitée."]);

/* ---------- SC7.7.7 Techniques de separation quotidiennes ---------- */
E("s7f-u3-home-techniques", 3, ["SC7.7.7"], 1, "var", varset([
  function () {
    return mcq("Égoutter des spaghettis dans une passoire est un exemple quotidien de quelle technique de séparation?", "La filtration, car la passoire retient les spaghettis et laisse passer l’eau de cuisson chaude", ["La distillation, car la passoire retient les spaghettis et laisse passer l’eau de cuisson chaude", "L’évaporation, car la passoire transforme l’eau de cuisson en vapeur pendant l’égouttage", "La décantation magnétique, car la passoire attire les spaghettis et repousse l’eau de cuisson"], "La passoire est un filtre de cuisine : ses trous laissent passer l’eau et retiennent les spaghettis, selon la grosseur des morceaux.", {});
  },
  function () {
    return mcq("Faire sécher du linge sur une corde sépare l’eau du tissu par quelle technique?", "L’évaporation, car l’eau du tissu devient vapeur et s’échappe dans l’air ambiant du dehors", ["La filtration, car l’eau du tissu traverse les fibres et tombe goutte à goutte au sol", "La condensation, car l’eau du tissu devient vapeur et s’échappe dans l’air ambiant du dehors", "Le tamisage, car le vent trie les gouttes d’eau selon leur grosseur pendant le séchage"], "Le séchage est une évaporation lente : l’eau liquide du linge devient vapeur et quitte le tissu, qui reste sec.", {});
  }
]), ["Les techniques de laboratoire ont leurs jumelles à la maison.", "Passoire égale filtre; séchage égale évaporation."]);
E("s7f-u3-choose-technique", 3, ["SC7.7.7"], 2, "var", varset([
  function () {
    return mcq("Une soupe refroidie montre une couche de gras solide à sa surface. Quelle technique quotidienne permet de retirer ce gras?", "Écumer ou dégraisser la surface, car le gras moins dense flotte au-dessus du bouillon refroidi de la soupe", ["Filtrer la soupe entière à travers un papier filtre fin, car le gras dissous traverse le papier avec le bouillon", "Faire bouillir la soupe longuement, car le gras s’évapore toujours avant l’eau du bouillon refroidi de la soupe", "Ajouter du sel à la soupe, car le sel dissout complètement le gras qui flotte à la surface du bouillon"], "Le gras refroidi forme une couche solide qui flotte : on l’écume à la cuillère. C’est une séparation par densité et par état, utilisée chaque jour en cuisine.", {});
  }
]), ["Le gras flotte et se fige : la technique suit ces deux propriétés.", "Une technique quotidienne doit fonctionner avec des outils de cuisine."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Three techniques recalled from the taught repertoire, each matched to an everyday mixture and the property it exploits. Makeup divergence from the English counterpart at the same level: the English item sequenced one three-part mixture. Recognition test.
// LEVELBASIS: s7f-u3-cr-three-part=recall taught separation techniques with their properties (SC7.7.7)
E("s7f-u3-cr-three-part", 3, ["SC7.7.7"], 2, "var", varset([
  function () {
    return textq("Nomme TROIS techniques de séparation utilisées dans la vie quotidienne (à la maison, à la ferme ou dans la communauté). Pour chacune, dis quel mélange elle sépare et quelle propriété des composantes elle exploite. (3 points)", ["un exemple avec mélange et propriété (par exemple la passoire sépare les pâtes de l’eau par la grosseur)", "un deuxième exemple différent (par exemple la moustiquaire ou l’écran sépare les insectes de l’air par la grosseur des ouvertures)", "un troisième exemple différent (par exemple le dégraissage d’une soupe exploite la densité et la solidification du gras)"], "<b>Réponse modèle :</b> Exemple 1 : la passoire sépare les spaghettis de leur eau de cuisson; elle exploite la grosseur, car les trous laissent passer l’eau et retiennent les pâtes. Exemple 2 : faire sécher le linge sépare l’eau du tissu; elle exploite l’évaporation, car l’eau devient vapeur bien avant que le tissu ne change. Exemple 3 : dégraisser une soupe refroidie sépare le gras du bouillon; elle exploite la densité et l’état, car le gras flotte et se fige en surface, où on l’écume.<br><br><b>Points d’attribution :</b> 1 point par technique quotidienne correctement nommée, avec son mélange et la propriété exploitée.", {});
  }
]), ["Trois scènes différentes de la vie quotidienne valent mieux que trois variantes de la même.", "Chaque exemple tient en trois morceaux : technique, mélange, propriété."]);

/* ---------- SC7.8.1 Science de la distillation ---------- */
E("s7f-u3-distill-parts", 3, ["SC7.8.1"], 1, "var", varset([
  function () {
    return mcq("Dans un dispositif de distillation, à quoi sert le condenseur?", "Il refroidit la vapeur pour la transformer de nouveau en liquide, qu’on recueille séparément", ["Il chauffe le liquide pour le transformer en vapeur au début du dispositif de distillation", "Il filtre le liquide pour retenir les particules solides avant le début de la distillation", "Il mélange la vapeur au liquide pour accélérer le chauffage du dispositif entier"], "La distillation compte deux changements d’état : l’ébullition produit la vapeur dans le ballon, puis le condenseur la refroidit pour la rendre liquide dans le récipient de collecte.", {});
  },
  function () {
    return mcq("Dans un dispositif de distillation d’eau salée, quelle substance recueille-t-on à la sortie du condenseur?", "De l’eau pure, car la vapeur qui se condense vient de l’eau seule, le sel restant dans le ballon chauffé", ["Du sel pur, car la vapeur qui se condense vient du sel seul, l’eau restant dans le ballon chauffé", "De l’eau salée identique, car la distillation ne sépare jamais les composantes d’une solution chauffée", "De l’air chaud, car la vapeur qui se condense dans le dispositif ne produit jamais de liquide recueilli"], "Seule l’eau s’évapore à l’ébullition de la solution; sa vapeur, condensée, donne de l’eau pure. Le sel, qui ne s’évapore pas, reste dans le ballon.", {});
  }
]), ["Ébullition d’un côté, condensation de l’autre : la distillation joint les deux.", "Ce qui ne s’évapore pas ne peut pas être recueilli à la sortie."]);
E("s7f-u3-distill-vs-evap", 3, ["SC7.8.1"], 2, "var", varset([
  function () {
    return mcq("Quelle est la différence essentielle entre la distillation et la simple évaporation d’une solution?", "La distillation recueille le liquide vaporisé par condensation, tandis que l’évaporation simple le laisse s’échapper dans l’air", ["La distillation recueille le solide vaporisé par condensation, tandis que l’évaporation simple le laisse s’échapper dans l’air", "La distillation chauffe le liquide, tandis que l’évaporation simple ne peut jamais se produire avec un liquide chauffé", "La distillation sépare les mélanges hétérogènes, tandis que l’évaporation simple ne sépare que les substances pures"], "Les deux techniques vaporisent le liquide; seule la distillation le récupère, en condensant sa vapeur dans un récipient séparé. On choisit selon la composante qu’on veut garder.", {});
  }
]), ["La question décide : veut-on récupérer le liquide, oui ou non?", "Même début (vaporiser), fin différente (recueillir ou laisser partir)."]);
E("s7f-u3-cr-distill", 3, ["SC7.8.1"], 2, "var", varset([
  function () {
    return textq("Décris le trajet complet d’une particule d’eau pendant la distillation d’une eau salée, en utilisant correctement les termes ébullition, évaporation et condensation dans ta description. (2 points)", ["la particule d’eau quitte la solution à l’ébullition (évaporation rapide dans tout le liquide chauffé)", "la vapeur voyage jusqu’au condenseur, où la condensation la rend liquide; le sel ne fait pas ce trajet"], "<b>Réponse modèle :</b> La particule d’eau fait partie de la solution chauffée dans le ballon. Quand l’ébullition commence, elle reçoit assez d’énergie pour quitter le liquide : c’est l’évaporation, produite dans tout le liquide pendant l’ébullition. Devenue vapeur, elle voyage dans le tube jusqu’au condenseur, où elle perd son énergie et redevient liquide : c’est la condensation. Elle s’écoule alors dans le récipient de collecte, comme eau pure. Les particules de sel, qui ne s’évaporent pas, restent dans le ballon.<br><br><b>Points d’attribution :</b> 1 point pour le départ (ébullition et évaporation correctement placées et définies). 1 point pour l’arrivée (condensation dans le condenseur et collecte de l’eau, le sel restant derrière).", {});
  }
]), ["Suis une seule particule, du ballon au récipient de collecte.", "Trois termes, trois moments du trajet."]);

/* ---------- SC7.8.2 Evolution du raffinage et de la separation ---------- */
E("s7f-u3-fractional", 3, ["SC7.8.2"], 1, "var", varset([
  function () {
    return mcq("En quoi la distillation fractionnée diffère-t-elle de la distillation simple?", "Elle sépare plusieurs liquides mélangés en profitant de leurs points d’ébullition différents, recueillis un à un", ["Elle sépare un solide d’un liquide en profitant de la grosseur différente de leurs particules respectives", "Elle sépare plusieurs liquides mélangés en les filtrant à travers des couches de plus en plus fines", "Elle sépare un liquide de ses gaz en profitant de la pression différente exercée sur le mélange chauffé"], "La distillation fractionnée traite un mélange de liquides : chacun bout à sa température, donc on recueille les composantes une à une selon leur point d’ébullition.", {});
  },
  function () {
    return mcq("Le raffinage du pétrole brut repose sur la distillation fractionnée. Qu’est-ce qui rend cette technique adaptée au pétrole?", "Le pétrole est un mélange de liquides dont les points d’ébullition différents permettent de les séparer en fractions utiles", ["Le pétrole est une substance pure dont le point d’ébullition unique permet de le purifier en une seule fraction utile", "Le pétrole est un mélange de solides dont les grosseurs différentes permettent de les séparer en fractions utiles", "Le pétrole est un mélange magnétique dont les composantes se séparent sous l’effet d’aimants en fractions utiles"], "Le pétrole brut contient de nombreux hydrocarbures liquides aux points d’ébullition variés : la colonne de fractionnement les sépare en essence, kérosène, diesel et autres fractions.", {});
  }
]), ["Fractionnée égale plusieurs liquides, plusieurs points d’ébullition.", "Le raffinage est l’exemple industriel de la distillation fractionnée."]);
E("s7f-u3-refining-evolve", 3, ["SC7.8.2"], 2, "var", varset([
  function () {
    return mcq("Quel énoncé décrit correctement l’évolution des techniques de raffinage et de séparation?", "On est passé de la distillation simple, qui sépare un liquide d’un mélange, à la distillation fractionnée, qui sépare plusieurs liquides en une seule opération continue", ["On est passé de la distillation fractionnée industrielle à la distillation simple de cuisine, devenue la norme dans toutes les raffineries modernes du monde", "On est passé de la filtration du pétrole à sa distillation, car les filtres séparaient mieux les liquides que les colonnes de fractionnement actuelles", "On est resté à la distillation simple, car aucune amélioration des techniques de séparation n’a été nécessaire depuis les débuts du raffinage du pétrole"], "L’évolution va du simple au fractionné : d’abord séparer un liquide par ébullition et condensation, puis séparer toute une famille de liquides en continu grâce à leurs points d’ébullition échelonnés.", {});
  }
]), ["L’évolution suit la complexité des mélanges traités.", "Une seule opération continue remplace de nombreuses distillations simples."]);

/* ---------- SC7.8.3 Les melanges et solutions dans nos vies ---------- */
E("s7f-u3-lives-examples", 3, ["SC7.8.3"], 1, "var", varset([
  function () {
    return mcq("Lequel de ces exemples montre la science des mélanges et des solutions à l’œuvre dans la vie quotidienne?", "Préparer un sirop contre la toux en dissolvant les ingrédients actifs dans un liquide sucré mesuré", ["Préparer un sirop contre la toux en devinant les quantités d’ingrédients sans jamais les mesurer", "Choisir un sirop contre la toux selon la couleur de son étiquette plutôt que selon sa composition", "Conserver un sirop contre la toux dans un flacon décoratif plutôt que dans son flacon d’origine scellé"], "Un sirop est une solution dosée : dissoudre les ingrédients et mesurer leur concentration relève directement de la science des solutions.", {});
  },
  function () {
    return mcq("Quel exemple relie la science des solutions à la santé et à la sécurité?", "Les solutions de réhydratation, qui dissolvent des sels et du sucre dans l’eau selon des proportions précises pour soigner la déshydratation", ["Les solutions de réhydratation, qui dissolvent des sels et du sucre dans l’eau selon des proportions choisies au hasard chaque fois", "Les boissons énergisantes, qui dissolvent des colorants dans l’eau selon des proportions tenues secrètes par leurs fabricants", "Les eaux embouteillées, qui dissolvent des bulles d’air dans l’eau selon des proportions variables d’une bouteille à l’autre"], "Une solution de réhydratation ne fonctionne qu’à la bonne concentration : trop faible, elle n’aide pas; trop forte, elle nuit. C’est la science des solutions appliquée à la santé.", {});
  }
]), ["Cherche l’exemple où la concentration ou la dissolution compte vraiment.", "La précision des proportions est le signe de la science à l’œuvre."]);
E("s7f-u3-lives-effects", 3, ["SC7.8.3"], 1, "var", varset([
  function () {
    return mcq("Un village puise son eau dans un lac où se déversent des engrais dissous des fermes voisines. Quel énoncé relie correctement ce fait à la science des solutions?", "Les engrais dissous voyagent avec l’eau et atteignent le lac, même si l’eau semble claire à l’œil nu des villageois", ["Les engrais dissous restent sur les champs, car une substance dissoute ne peut jamais se déplacer avec l’eau courante", "Les engrais dissous disparaissent complètement dès qu’ils touchent l’eau du ruisseau qui traverse les fermes voisines", "Les engrais dissous rendent l’eau du lac pure, car la dissolution détruit toutes les substances qu’elle touche en chemin"], "Une substance dissoute se déplace avec son solvant : claire ne veut pas dire pure. C’est une conséquence directe de la science des solutions dans la vie d’une communauté.", {});
  }
]), ["Dissous égale invisible, mais présent et mobile.", "La dissolution disperse; elle ne détruit pas."]);

/* ---------- SC7.8.4 Effets positifs et negatifs du sel de voirie ---------- */
E("s7f-u3-salt-positive", 3, ["SC7.8.4"], 1, "var", varset([
  function () {
    return mcq("Quel est un effet positif prévu de l’épandage de sel sur les routes en hiver?", "Le sel abaisse le point de congélation de l’eau, fait fondre la glace et rend la chaussée moins glissante pour les véhicules", ["Le sel élève le point de congélation de l’eau, fait fondre la glace et rend la chaussée moins glissante pour les véhicules", "Le sel colore la glace en blanc, ce qui permet aux conducteurs de mieux voir la chaussée glissante pendant la nuit", "Le sel sèche complètement la chaussée en absorbant toute l’eau de la neige fondue pendant les tempêtes hivernales"], "Le sel dissous dans l’eau de surface abaisse son point de congélation : la glace fond à des températures où l’eau pure resterait gelée, ce qui améliore la sécurité routière.", {});
  }
]), ["L’effet recherché est la fonte de la glace par abaissement du point de congélation.", "Prévu signifie voulu dès le départ par ceux qui épandent."]);
E("s7f-u3-salt-negative", 3, ["SC7.8.4"], 2, "var", varset([
  function () {
    return mcq("Quel est un effet négatif imprévu de l’épandage de sel sur les routes?", "Le sel entraîné par la fonte corrode les véhicules et les ponts et nuit aux plantes et aux cours d’eau voisins des routes", ["Le sel entraîné par la fonte rend l’eau des cours d’eau voisins potable et protège les plantes des bords des routes", "Le sel épandu en hiver fait fondre la glace des lacs voisins et prolonge la saison de navigation des bateaux de pêche", "Le sel épandu en hiver nourrit les sols des bords de route et fait pousser les plantes plus vite au printemps suivant"], "Personne n’épand du sel pour corroder les ponts ou charger les ruisseaux en sel : ce sont des conséquences imprévues, documentées, de l’usage du sel de voirie.", {});
  },
  function () {
    return mcq("On constate que les arbres plantés le long d’une route très salée dépérissent plus que ceux des rues peu salées. Comment classer cet effet?", "Comme un effet négatif imprévu : le sel atteint les racines par le sol, sans que cet effet ait été le but de l’épandage hivernal", ["Comme un effet positif prévu : le sel atteint les racines par le sol, ce qui était le but principal de l’épandage hivernal", "Comme un effet positif imprévu : le sel améliore la santé des arbres en atteignant leurs racines par le sol de la route", "Comme un effet sans lien avec le sel : les arbres des routes dépérissent toujours plus vite que ceux des rues calmes"], "Le dépérissement des arbres n’était pas le but de l’épandage (qui vise la sécurité) et il nuit : c’est un effet négatif imprévu du sel de voirie.", {});
  }
]), ["Classer un effet demande deux questions : positif ou négatif? prévu ou imprévu?", "Le but de l’épandage décide du caractère prévu ou non."]);
E("s7f-u3-salt-classify-effects", 3, ["SC7.8.4"], 2, "var", varset([
  function () {
    return mcq("Quel ensemble classe correctement deux effets du sel de voirie?", "Moins d’accidents sur la glace (positif prévu) et corrosion accrue des véhicules (négatif imprévu) dans la région traitée", ["Moins d’accidents sur la glace (négatif imprévu) et corrosion accrue des véhicules (positif prévu) dans la région traitée", "Moins d’accidents sur la glace (positif imprévu) et disparition complète de la glace (positif prévu) dans la région traitée", "Plus d’accidents sur la glace (positif prévu) et corrosion réduite des véhicules (négatif imprévu) dans la région traitée"], "La sécurité accrue est l’effet positif recherché dès le départ; la corrosion est un effet négatif que personne ne cherchait. Les deux classements doivent être justes ensemble.", {});
  }
]), ["Vérifie chaque classement séparément : sens (positif ou négatif) et intention (prévu ou imprévu).", "Un seul ensemble a ses deux classements corrects."]);

/* ---------- SC7.8.5 Comprendre les solutions pour mieux deglacer ---------- */
E("s7f-u3-deicer-compare", 3, ["SC7.8.5"], 2, "var", varset([
  function () {
    return mcq("Comment notre compréhension des propriétés des solutions a-t-elle amélioré les technologies de déglaçage?", "Elle a permis de choisir et de doser des produits qui abaissent le point de congélation à des températures plus basses, avec moins de produit épandu", ["Elle a permis de colorer les produits de déglaçage pour les rendre visibles sur la glace pendant les tempêtes de neige de l’hiver", "Elle a permis de remplacer tous les produits de déglaçage par de l’eau chaude épandue sur les routes pendant les tempêtes", "Elle a permis de chauffer les routes de l’intérieur grâce à des tuyaux installés sous toutes les chaussées de la province"], "Connaître l’abaissement du point de congélation selon le produit et sa concentration a mené à des déglaçants mieux choisis et mieux dosés : efficaces plus froid, en quantités moindres.", {});
  },
  function () {
    return mcq("Une municipalité épand une saumure (une solution de sel préparée d’avance) avant une tempête plutôt que du sel sec pendant la tempête. Quel avantage des solutions explique ce choix?", "La saumure est déjà dissoute, donc elle agit dès son contact avec la chaussée et reste en place au lieu d’être balayée par les véhicules", ["La saumure est déjà dissoute, donc elle colore la chaussée et avertit les conducteurs de ralentir avant la tempête annoncée", "La saumure contient plus de sel par litre que le sel sec, donc elle fait fondre la glace deux fois plus vite que le sel sec", "La saumure élève le point de congélation de l’eau, donc la glace se forme plus tôt et devient plus facile à briser ensuite"], "Un produit déjà en solution agit immédiatement et adhère à la chaussée; le sel sec doit d’abord se dissoudre et il est en partie balayé par la circulation. C’est une application directe des propriétés des solutions.", {});
  }
]), ["Le déglaçage moderne applique la science des solutions : concentration, dissolution, point de congélation.", "Déjà dissous égale déjà actif."]);
E("s7f-u3-deicing-improve", 3, ["SC7.8.5"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces pratiques est une amélioration du déglaçage fondée sur la compréhension des solutions?", "Épandre le produit au bon moment et à la bonne concentration, mesurée selon la température prévue de la chaussée", ["Épandre le double de produit à chaque tempête, quelle que soit la température prévue de la chaussée ce jour-là", "Épandre le produit seulement après que la glace a atteint son épaisseur maximale sur la chaussée de la route", "Épandre le produit au hasard sur les routes, en laissant le vent décider de sa répartition finale sur la glace"], "Doser selon la température prévue, c’est appliquer la relation entre concentration et point de congélation : assez de produit pour fondre, sans gaspillage ni excès.", {});
  }
]), ["L’amélioration vient de la mesure et du moment, pas de la quantité brute.", "La science des solutions sert à doser juste."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught freezing point limit of a de-icing solution recognized among absolutist distractors. Recognition test.
// LEVELBASIS: s7f-u3-salt-science=recognize a de-icer freezing point limit (SC7.8.5)
E("s7f-u3-salt-science", 3, ["SC7.8.5"], 2, "var", varset([
  function () {
    return mcq("Par une nuit de moins 25 °C, le sel ordinaire épandu sur une route ne fait presque plus fondre la glace. Quelle explication fondée sur les propriétés des solutions est correcte?", "Chaque produit a sa limite : la solution de sel ordinaire n’abaisse le point de congélation que jusqu’à une certaine température", ["Le sel ordinaire cesse complètement d’exister comme substance dès que la température descend sous moins 20 °C pendant la nuit froide", "La glace devient une substance pure à moins 25 °C, donc aucun produit connu ne peut plus jamais réussir à la faire fondre ensuite", "Le sel ordinaire fait fondre la glace seulement quand le soleil brille sur la route, jamais pendant les longues nuits d’hiver froides"], "L’abaissement du point de congélation a une limite propre à chaque produit. Sous cette limite, il faut un autre produit (comme le chlorure de calcium) : c’est la science des solutions qui guide le choix.", {});
  }
]), ["Chaque déglaçant a sa température limite d’efficacité.", "La limite vient de la solution elle-même, pas du soleil ni de l’heure."]);

/* ---------- SC7.8.6 Decision eclairee : le sel de voirie ---------- */
E("s7f-u3-salt-adv", 3, ["SC7.8.6"], 2, "var", varset([
  function () {
    return mcq("Quel argument en faveur du sel comme principal déglaçant repose sur un avantage économique réel?", "Le sel est abondant, peu coûteux et facile à entreposer et à épandre avec l’équipement que les municipalités possèdent déjà", ["Le sel est le seul produit qui ne cause aucun dommage à l’environnement, aux véhicules ni aux infrastructures routières", "Le sel fonctionne à toutes les températures hivernales sans exception, ce qui élimine le besoin de tout autre produit", "Le sel rend les routes complètement sèches après chaque tempête, ce qui élimine tous les accidents de l’hiver entier"], "L’avantage économique du sel est réel : il est bon marché, disponible et compatible avec l’équipement existant. Les autres énoncés exagèrent jusqu’à devenir faux.", {});
  }
]), ["Un avantage défendable reste vrai sans exagération.", "Élimine les énoncés absolus : aucun, toutes, complètement."]);
// Level 3 audit Nov 30, 2026: Held at Level 3. Either position (keep salt as the main de-icer, or replace it progressively) earns full marks when supported by a genuine advantage and a genuine disadvantage of that position, correctly characterized, and a concrete measure that reduces the disadvantage; the stem offers the social, economic and environmental categories as a menu but hands over none of the considerations, and a one-sided answer cannot earn full marks. Verified on the French item and rubric as delivered. Judgement test.
// LEVELBASIS: s7f-u3-cr-salt-decision=weigh road salt use on generated considerations into a defended recommendation (SC7.8.6)
E("s7f-u3-cr-salt-decision", 3, ["SC7.8.6"], 3, "var", varset([
  function () {
    return textq("Une municipalité doit décider si le sel reste son principal produit de déglaçage. Prends une décision avisée : choisis une position, appuie-la sur UN avantage et UN inconvénient (sociaux, économiques ou environnementaux), et nomme une mesure qui réduit l’inconvénient de ta position. (3 points)", ["une position claire (garder le sel comme produit principal, ou le remplacer progressivement)", "un avantage et un inconvénient réels, classés par type (social, économique ou environnemental)", "une mesure de réduction (par exemple saumure préventive, dosage selon la température, produits de rechange sur les tronçons sensibles)"], "<b>Réponse modèle :</b> Position : garder le sel comme principal déglaçant, mais en réduire l’usage par un meilleur dosage. Avantage (économique et social) : le sel est peu coûteux, disponible et éprouvé; il garde les routes praticables et réduit les accidents pendant les tempêtes. Inconvénient (environnemental) : le sel entraîné par la fonte charge les cours d’eau et corrode les ponts et les véhicules. Mesure de réduction : épandre une saumure avant les tempêtes et doser selon la température de la chaussée, ce qui obtient la même fonte avec beaucoup moins de sel, et réserver des produits de rechange aux tronçons proches des cours d’eau sensibles.<br><br><b>Points d’attribution :</b> 1 point pour une position claire et tenue. 1 point pour un avantage et un inconvénient réels et correctement caractérisés. 1 point pour une mesure concrète qui réduit l’inconvénient.", {});
  }
]), ["Une décision avisée reconnaît le coût de sa propre position.", "La mesure de réduction doit s’attaquer à l’inconvénient nommé."]);

/* ---------- SC7.9.1 Enoncer une hypothese ---------- */
E("s7f-u3-hypothesis-pattern", 3, ["SC7.9.1"], 1, "var", varset([
  function () {
    return mcq("En observant que les glaçons fondent plus vite au soleil qu’à l’ombre, un élève formule une hypothèse. Laquelle est fondée sur ce schéma d’événements observés?", "« Les glaçons exposés à plus de lumière fondent plus vite que les glaçons gardés à l’ombre pendant le même temps. »", ["« Les glaçons préfèrent fondre au soleil parce qu’ils aiment la chaleur des journées d’été ensoleillées. »", "« Les glaçons fondent toujours en exactement dix minutes, peu importe où on les place dans la cour. »", "« Les glaçons fondent parce que l’hiver est terminé et que le printemps est la plus belle saison. »"], "L’hypothèse reprend le motif observé (soleil contre ombre) et le formule en prévision mesurable : la vitesse de fonte selon l’exposition.", {});
  }
]), ["Une hypothèse naît d’un motif observé et le transforme en prévision vérifiable.", "Ni préférence ni saison : la prévision parle de la fonte mesurée."]);
E("s7f-u3-hypothesis-form", 3, ["SC7.9.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces phrases est une hypothèse bien formulée pour une expérience de dissolution?", "« Si on brasse l’eau, alors le sucre se dissoudra plus vite que dans l’eau laissée au repos. »", ["« Le sucre se dissout dans l’eau parce que c’est ce que les sucres font depuis toujours. »", "« Si on brasse l’eau, alors l’expérience sera plus intéressante pour toute l’équipe. »", "« Le sucre se dissoudra un jour ou l’autre, peu importe ce qu’on fait pendant l’expérience. »"], "Le format « si... alors... » relie une variable changée (le brassage) à un résultat mesurable (la vitesse de dissolution) : l’hypothèse est vérifiable.", {});
  }
]), ["Cherche le couple : variable changée, résultat mesuré.", "Intéressante n’est pas un résultat mesurable."]);
E("s7f-u3-hypothesis-background", 3, ["SC7.9.1"], 2, "var", varset([
  function () {
    return mcq("Un élève sait que les particules bougent plus vite quand la température monte. Quelle hypothèse utilise correctement ce renseignement de fond pour une expérience sur la dissolution du sel?", "« Si l’eau est plus chaude, alors le sel s’y dissoudra plus vite, car ses particules rencontreront plus souvent celles du sel. »", ["« Si l’eau est plus chaude, alors le sel deviendra une substance pure, car ses particules bougeront plus vite dans l’eau. »", "« Si l’eau est plus chaude, alors le sel cessera de se dissoudre, car ses particules bougeront trop vite pour se séparer. »", "« Si l’eau est plus froide, alors le sel s’y dissoudra plus vite, car ses particules rencontreront plus souvent celles du sel. »"], "Le renseignement de fond (les particules chaudes bougent plus vite et entrent plus souvent en collision) mène logiquement à la prévision : une dissolution plus rapide dans l’eau chaude.", {});
  }
]), ["L’hypothèse doit découler du renseignement, pas le contredire.", "Plus de collisions égale une dissolution plus rapide."]);

/* ---------- SC7.9.2 Definir et delimiter questions et problemes ---------- */
E("s7f-u3-delimit", 3, ["SC7.9.2"], 1, "var", varset([
  function () {
    return mcq("La question « Comment sépare-t-on les mélanges? » est trop vaste pour une recherche scolaire. Quelle reformulation la définit et la délimite correctement?", "« Quelle technique sépare le mieux le sable du sel dans un mélange sec, parmi la dissolution, la filtration et l’évaporation? »", ["« Quelles techniques ont séparé tous les mélanges étudiés par les scientifiques depuis les débuts de la chimie moderne? »", "« Pourquoi les mélanges sont-ils importants pour l’industrie et pour la vie quotidienne des gens en général? »", "« Comment chaque mélange du monde pourrait-il être séparé par une seule technique universelle et parfaite? »"], "La reformulation délimitée nomme le mélange précis (sable et sel), les techniques comparées et le critère (la meilleure) : une recherche réelle peut y répondre.", {});
  }
]), ["Délimiter : un mélange, des techniques nommées, un critère.", "Une question de recherche scolaire doit tenir dans le temps et le matériel disponibles."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught define-and-delimit principle recognized in a plan choice (a precise, feasible question over inflated alternatives). Reason divergence from the English counterpart at the same level: the English item required finding the standard flaw pair in a quoted plan. Recognition test.
// LEVELBASIS: s7f-u3-delimit-plan=recognize a defined and delimited research problem (SC7.9.2)
E("s7f-u3-delimit-plan", 3, ["SC7.9.2"], 2, "var", varset([
  function () {
    return mcq("Une équipe veut étudier « les solutions dans la cuisine ». Quelle première étape définit et délimite correctement son problème de recherche?", "Choisir une question précise et réalisable, comme l’effet de la température de l’eau sur la vitesse de dissolution du sucre de cuisine", ["Lister toutes les solutions utilisées dans toutes les cuisines du monde et décider de les étudier une à une cette année", "Acheter tout le matériel de laboratoire disponible et décider de la question seulement après les premières expériences", "Copier la question d’une autre équipe et l’élargir pour couvrir aussi les solutions utilisées dans l’industrie alimentaire"], "Définir et délimiter vient en premier : une question précise, avec des variables nommées et un matériel de cuisine, transforme un thème immense en recherche réalisable.", {});
  }
]), ["Le problème se délimite avant le matériel et les expériences.", "Une variable, un effet, un lieu : la recherche devient possible."]);

/* ---------- SC7.9.3 Droite la mieux ajustee, interpolation, extrapolation ---------- */
E("s7f-u3-best-fit", 3, ["SC7.9.3"], 1, "var", varset([
  function () {
    return mcq("Sur un graphique de solubilité, à quoi sert la droite la mieux ajustée?", "Elle résume la tendance des points et permet de lire des valeurs entre les points mesurés et au-delà de ceux-ci", ["Elle relie tous les points un à un en zigzag pour montrer exactement le trajet des mesures prises en laboratoire", "Elle remplace les points mesurés, qu’on peut alors effacer du graphique avant de le présenter à la classe", "Elle garantit que toutes les mesures futures tomberont exactement sur la droite tracée par l’équipe"], "La droite la mieux ajustée passe au milieu du nuage de points, selon leur tendance générale : elle sert à interpoler (entre les points) et à extrapoler (au-delà).", {});
  }
]), ["La droite suit la tendance, pas chaque point.", "Interpoler et extrapoler sont ses deux emplois."]);
E("s7f-u3-interpolate", 3, ["SC7.9.3"], 2, "var", varset([
  function () {
    var q = mcq("La droite la mieux ajustée d’une courbe de solubilité passe par 36 g à 20 °C et 52 g à 60 °C, en ligne droite. Quelle lecture par interpolation donne la solubilité à 40 °C?", "Environ 44 g par 100 mL, à mi-chemin entre les deux valeurs lues sur la droite ajustée du graphique", ["Environ 36 g par 100 mL, la même valeur qu’à 20 °C sur la droite ajustée du graphique de solubilité", "Environ 52 g par 100 mL, la même valeur qu’à 60 °C sur la droite ajustée du graphique de solubilité", "Environ 88 g par 100 mL, la somme des deux valeurs lues sur la droite ajustée du graphique"], "Interpoler, c’est lire entre deux points connus : à 40 °C, à mi-chemin entre 20 et 60 °C, la droite donne environ (36 + 52) divisé par 2, soit 44 g par 100 mL.", {}); q.figure = s7fSolubilitySVG([{name: 'Solute A', color: '#2e6f8e', pts: [[20, 35], [40, 45], [60, 51], [80, 60]]}, {name: 'Solute B', color: '#b3541e', pts: [[20, 18], [40, 22], [60, 25], [80, 29]]}], 80); return q;
  }
]), ["40 °C est entre 20 et 60 : c’est une interpolation.", "Sur une droite, le milieu en température donne le milieu en valeur."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught extrapolation caution recognized (a trend extended beyond the data is less sure than readings between measured points). Makeup divergence from the English counterpart at the same level: the English item performed an extrapolation along a named line of best fit. Recognition test.
// LEVELBASIS: s7f-u3-extrapolate=recognize the caution owed to an extrapolation (SC7.9.3)
E("s7f-u3-extrapolate", 3, ["SC7.9.3"], 2, "var", varset([
  function () {
    return mcq("Une équipe prolonge la droite la mieux ajustée au-delà de ses mesures pour prédire la solubilité à 120 °C. Quelle réserve doit accompagner cette prédiction?", "C’est une extrapolation : la tendance peut changer au-delà des données, donc la prédiction est moins sûre que les lectures entre les points mesurés", ["C’est une extrapolation : la prédiction est automatiquement exacte, car une droite la mieux ajustée ne se trompe jamais hors des données", "C’est une interpolation : la prédiction est aussi sûre que les lectures faites entre les points mesurés pendant l’expérience en classe", "C’est une mesure directe : prolonger la droite équivaut à mesurer réellement la solubilité à 120 °C dans le laboratoire de l’école"], "Extrapoler prolonge une tendance hors des données : rien ne garantit que la tendance se maintient (l’eau bout à 100 °C, par exemple). La prédiction doit être présentée comme moins sûre.", {});
  }
]), ["Au-delà des points, la confiance diminue.", "Un événement nouveau (l’ébullition) peut briser la tendance prolongée."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught best-fit method produced (follow the general trend, do not let one suspect point command the line) with the taught honest treatment of that point (remeasure or report it). Makeup divergence from the English counterpart at the same level: the English item ran the three-part graph routine of trend, estimate and prediction. Recognition test.
// LEVELBASIS: s7f-u3-cr-best-fit=produce the best-fit method and the treatment of a suspect point (SC7.9.3)
E("s7f-u3-cr-best-fit", 3, ["SC7.9.3"], 2, "var", varset([
  function () {
    return textq("Les points d’une expérience de solubilité montent régulièrement, sauf un point, très au-dessus des autres, que l’équipe soupçonne venir d’une erreur de pesée. (a) Explique comment tracer la droite la mieux ajustée dans cette situation. (b) Dis comment l’équipe devrait traiter le point suspect et pourquoi. (3 points)", ["la droite suit la tendance générale de la majorité des points, avec autant de points au-dessus qu’au-dessous, sans passer forcément par chaque point", "le point suspect ne doit pas attirer la droite à lui seul", "l’équipe devrait vérifier ou refaire la mesure et signaler le point plutôt que de le cacher"], "<b>Réponse modèle :</b> (a) La droite la mieux ajustée se trace selon la tendance générale des points : elle passe au milieu du nuage, avec à peu près autant de points au-dessus qu’au-dessous, et elle ne doit pas être tirée vers le seul point suspect. (b) Le point suspect vient probablement d’une erreur de pesée; l’équipe devrait refaire cette mesure si c’est possible et, sinon, signaler ouvertement le point douteux dans son compte rendu au lieu de le supprimer en silence. La droite représente alors honnêtement la tendance des mesures fiables.<br><br><b>Points d’attribution :</b> 1 point pour la méthode de traçage selon la tendance générale. 1 point pour le refus de laisser le point suspect commander la droite. 1 point pour le traitement honnête du point (refaire ou signaler).", {});
  }
]), ["La droite sert la tendance de l’ensemble, pas un point isolé.", "Signaler une donnée douteuse est une force, pas une faute."]);

/* ---------- SC7.9.4 Hypothese verifiable : temperature et solubilite ---------- */
E("s7f-u3-hypothesis-temp", 3, ["SC7.9.4"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces hypothèses est vérifiable et porte précisément sur l’effet de la température sur la solubilité d’un solide?", "« Si la température de l’eau augmente, alors la quantité de sel qu’on peut y dissoudre augmentera aussi. »", ["« Si la température de l’eau augmente, alors l’expérience de solubilité deviendra plus intéressante. »", "« La température et la solubilité sont deux sujets importants du chapitre sur les solutions. »", "« Si le sel est beau à regarder, alors sa solubilité augmentera avec la température de l’eau. »"], "L’hypothèse relie la variable changée (la température) au résultat mesuré (la quantité dissoute) : elle se vérifie par une expérience de solubilité.", {});
  }
]), ["Température changée, quantité dissoute mesurée : le couple complet.", "Un sujet de chapitre n’est pas une hypothèse."]);
E("s7f-u3-variables-solubility", 3, ["SC7.9.4"], 2, "var", varset([
  function () {
    return mcq("Pour vérifier l’hypothèse précédente, une équipe dissout du sel dans des béchers d’eau à 10 °C, 25 °C, 40 °C et 60 °C. Quelles variables doivent rester constantes?", "Le volume d’eau, la sorte de sel, le brassage et la façon de juger que la solution est saturée à chaque température", ["La température de l’eau, le volume d’eau et la sorte de sel utilisée dans chaque bécher de l’expérience menée", "La quantité de sel dissoute, la température de l’eau et le volume d’eau de chaque bécher de l’expérience menée", "Le volume d’eau, la température de l’eau et la quantité de sel dissoute dans chaque bécher de l’expérience"], "Seule la température varie. Le volume, le sel, le brassage et le critère de saturation restent identiques, sinon les différences de solubilité ne peuvent pas être attribuées à la température.", {});
  }
]), ["La température est la variable indépendante : tout le reste se fige.", "La quantité dissoute est le résultat, pas une constante."]);

/* ---------- SC7.9.5 Procedures controlant les variables (solubilite) ---------- */
E("s7f-u3-controls", 3, ["SC7.9.5"], 1, "var", varset([
  function () {
    return mcq("Dans une expérience sur l’effet de la température sur la solubilité, pourquoi utilise-t-on le même volume d’eau dans chaque bécher?", "Pour que seule la température diffère entre les béchers, ce qui rend la comparaison des quantités dissoutes juste et valable", ["Pour que les béchers aient l’air identiques sur la table, ce qui rend la comparaison des quantités dissoutes plus jolie", "Pour que l’eau atteigne la même température dans chaque bécher, ce qui rend la comparaison des quantités plus rapide", "Pour que le sel se dissolve à la même vitesse dans chaque bécher, ce qui rend la comparaison des quantités inutile"], "Contrôler les variables, c’est ne laisser qu’une différence entre les essais : ici la température. Le même volume garantit que les quantités dissoutes sont comparables.", {});
  }
]), ["Un test juste ne laisse varier qu’un seul facteur.", "Le volume égal sert la comparaison, pas l’apparence."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical confound recognized: three variables change at once (temperature, volume and stirring), so no effect can be attributed to temperature alone. Recognition test.
// LEVELBASIS: s7f-u3-controls-judge=recognize an uncontrolled comparison (SC7.9.5)
E("s7f-u3-controls-judge", 3, ["SC7.9.5"], 2, "var", varset([
  function () {
    return mcq("Une équipe compare la solubilité à 20 °C et à 50 °C, mais utilise 50 mL d’eau froide et 150 mL d’eau chaude, et brasse seulement le bécher chaud. Pourquoi sa conclusion sur la température est-elle invalide?", "Parce que trois variables changent à la fois (température, volume et brassage), donc l’effet observé ne peut pas être attribué à la température seule", ["Parce que deux béchers ne suffisent jamais, quelles que soient les variables contrôlées pendant l’expérience de solubilité menée en classe", "Parce que le brassage ne change jamais la vitesse de dissolution, donc son effet sur l’expérience de solubilité est toujours nul", "Parce que la conclusion serait valide seulement si l’équipe avait utilisé de l’eau distillée dans les deux béchers chauffés"], "Le volume et le brassage influencent aussi la quantité dissoute et sa vitesse. Avec trois différences à la fois, impossible d’attribuer le résultat à la température : le contrôle des variables a échoué.", {});
  }
]), ["Compte les différences entre les deux béchers : chacune est une explication rivale.", "Une conclusion valide exige une seule différence à la fois."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem names every element of the design (ordered steps, controls with their mode, the outcome measure, the safety precaution). Design test.
// LEVELBASIS: s7f-u3-cr-design-solubility=assemble a solubility study design from named elements (SC7.9.5)
E("s7f-u3-cr-design-solubility", 3, ["SC7.9.5"], 2, "var", varset([
  function () {
    return textq("Conçois la procédure complète d’une expérience pour vérifier si la température de l’eau change la quantité de sucre qu’on peut y dissoudre. Décris (a) les étapes dans l’ordre, (b) les variables contrôlées et comment, (c) la mesure qui servira de résultat et (d) la précaution de sécurité liée au chauffage de l’eau. (4 points)", ["des étapes ordonnées : volumes égaux d’eau à plusieurs températures, ajout du sucre par petites quantités en brassant jusqu’à saturation, consignation des quantités", "les contrôles : même volume, même sucre, même brassage, même critère de saturation", "le résultat : la masse totale de sucre dissoute à chaque température", "la sécurité : manipuler l’eau chaude avec les outils prévus et ne jamais chauffer un contenant scellé"], "<b>Réponse modèle :</b> (a) Étapes : verser 100 mL d’eau dans quatre béchers; porter chaque bécher à une température différente (10, 25, 40 et 60 °C) et la vérifier au thermomètre; ajouter le sucre par cuillerées comptées, en brassant après chaque ajout, jusqu’à ce qu’un ajout refuse de se dissoudre malgré le brassage; noter la quantité totale dissoute à chaque température. (b) Contrôles : le même volume d’eau, le même sucre, le même brassage et le même critère de saturation dans chaque bécher. (c) Résultat : la masse de sucre dissoute à saturation, comparée entre les températures. (d) Sécurité : manipuler les béchers chauds avec une pince ou un gant isolant et ne jamais chauffer un contenant fermé.<br><br><b>Points d’attribution :</b> 1 point pour des étapes complètes et ordonnées. 1 point pour les variables contrôlées, nommées avec leur mode de contrôle. 1 point pour la mesure de résultat clairement définie. 1 point pour une précaution de sécurité pertinente.", {});
  }
]), ["Saturation est le critère : on ajoute jusqu’au refus de dissoudre.", "La procédure doit permettre à une autre équipe de reproduire l’expérience."]);

/* ---------- SC7.9.6 Procedures controlant les variables (separation) ---------- */
E("s7f-u3-procedure-order", 3, ["SC7.9.6"], 2, "var", varset([
  function () {
    return mcq("Une équipe sépare un mélange de sable et de sel sec. Quelle suite de procédures est dans le bon ordre et contrôle le problème pratique de la perte de matière?", "Dissoudre le sel dans l’eau, filtrer pour retenir le sable, puis évaporer l’eau du filtrat pour récupérer le sel séparé", ["Évaporer le mélange sec, filtrer les vapeurs obtenues, puis dissoudre le sable pour récupérer le sel séparé du mélange", "Filtrer le mélange sec sans eau, dissoudre le sable dans l’eau, puis chauffer le sel pour le séparer du sable restant", "Dissoudre le sable dans l’eau, évaporer la solution obtenue, puis filtrer le sel pour le récupérer à la fin du travail"], "L’ordre exploite les propriétés une à une : l’eau dissout le sel (pas le sable), la filtration retient le sable, et l’évaporation récupère le sel du filtrat.", {});
  }
]), ["Le sel doit d’abord devenir invisible (dissous) pour traverser le filtre.", "Chaque étape prépare la suivante."]);
E("s7f-u3-procedure-problem", 3, ["SC7.9.6"], 1, "var", varset([
  function () {
    return mcq("Pendant une filtration, une équipe constate que son filtrat est trouble et contient encore du sable fin. Quelle correction de procédure règle le problème?", "Recommencer la filtration avec un filtre plus fin ou un double filtre, en versant lentement le long d’une tige de verre", ["Brasser le filtrat trouble très fort pour faire disparaître le sable fin qu’il contient encore après la filtration", "Ajouter de l’eau au filtrat trouble pour diluer le sable fin jusqu’à ce qu’il devienne invisible à l’œil nu des élèves", "Déclarer le filtrat pur, car un peu de sable fin ne change jamais les résultats d’une expérience de séparation menée"], "Un filtrat trouble signale un passage de particules : un filtre plus fin et un versement lent corrigent la procédure. Diluer ou déclarer ne sépare rien.", {});
  }
]), ["Le problème est mécanique : des particules passent où elles ne devraient pas.", "La correction change la procédure, pas la description du résultat."]);

/* ---------- SC7.9.7 Outils et instruments : efficacite et exactitude ---------- */
E("s7f-u3-tools-safety", 3, ["SC7.9.7"], 1, "var", varset([
  function () {
    return mcq("Quelle conduite assure un usage efficace et exact des instruments pendant une expérience de séparation?", "Peser le récipient vide avant l’expérience, puis le récipient plein, et consigner les deux masses immédiatement dans le tableau prévu", ["Peser seulement le récipient plein à la fin et deviner la masse du récipient vide d’après son apparence générale", "Estimer les volumes à l’œil plutôt qu’au cylindre gradué, pour gagner du temps pendant l’expérience de séparation", "Consigner les masses de mémoire à la fin de la journée, après avoir rangé tout le matériel de l’expérience menée"], "La précision vient des gestes : tare mesurée, instruments adaptés (balance, cylindre gradué) et consignation immédiate. Deviner et attendre détruisent l’exactitude.", {});
  }
]), ["Efficace et exact : mesurer avec l’instrument prévu, au moment prévu.", "Une masse de départ devinée fausse tous les calculs suivants."]);
E("s7f-u3-tools-accurate", 3, ["SC7.9.7"], 2, "var", varset([
  function () {
    return mcq("Pour lire le volume d’eau dans un cylindre gradué, quelle technique donne la mesure la plus exacte?", "Placer les yeux à la hauteur du liquide et lire le bas du ménisque, la surface courbe de l’eau dans le cylindre gradué", ["Regarder le liquide depuis le haut du cylindre et lire le bord supérieur du ménisque formé par l’eau dedans", "Tenir le cylindre à bout de bras et lire la graduation la plus proche de la surface de l’eau qu’il contient", "Lire la graduation pendant qu’on verse encore l’eau, pour gagner du temps sur les étapes suivantes du travail"], "Le ménisque est la surface courbe du liquide : on lit son bas, les yeux à sa hauteur, le cylindre posé et au repos. Toute autre position fausse la lecture par l’angle.", {});
  }
]), ["Ménisque : on lit le bas de la courbe, à hauteur des yeux.", "Un cylindre qui bouge ou qu’on regarde en angle donne une fausse mesure."]);

/* ---------- SC7.9.8 Nouvelles questions issues des separations ---------- */
E("s7f-u3-new-questions", 3, ["SC7.9.8"], 1, "var", varset([
  function () {
    return mcq("Après avoir séparé un mélange de sable et de sel, une équipe remarque que le sel récupéré pèse moins que le sel de départ. Quelle nouvelle question découle directement de cette activité?", "« Où le sel manquant est-il resté pendant nos étapes, et quelle étape l’a retenu le plus? »", ["« Pourquoi le sel et le sable sont-ils deux substances différentes au départ du mélange? »", "« Quelle est la capitale du pays où le sel de table est produit en plus grande quantité? »", "« Le sel récupéré est-il plus beau que le sel de départ utilisé dans le mélange sec? »"], "Une nouvelle question naît d’un résultat à expliquer : la perte de masse pendant les étapes. Elle se rattache directement aux observations de l’activité de séparation.", {});
  }
]), ["La nouvelle question part d’un résultat observé pendant l’activité.", "Une perte mesurée demande une explication mesurable."]);
E("s7f-u3-cr-new-question", 3, ["SC7.9.8"], 2, "var", varset([
  function () {
    return textq("Une équipe essaie de séparer une solution de sucre par filtration, et le sucre traverse le filtre avec l’eau. (a) Énonce la nouvelle question que ce résultat soulève. (b) Nomme la technique de séparation vers laquelle le résultat oriente l’équipe, et dis pourquoi elle devrait réussir là où la filtration a échoué. (2 points)", ["la nouvelle question porte sur la raison pour laquelle le sucre dissous traverse le filtre (la taille des particules dissoutes)", "l’évaporation (ou la distillation) : les particules dissoutes sont trop petites pour un filtre, mais l’eau et le sucre se séparent par le changement d’état de l’eau"], "<b>Réponse modèle :</b> (a) Nouvelle question : pourquoi la filtration sépare-t-elle certains mélanges, mais pas une solution? Autrement dit, quelle propriété d’une substance dissoute lui permet de traverser un filtre? (b) Le résultat oriente vers l’évaporation (ou la distillation, si on veut aussi récupérer l’eau) : les particules de sucre dissous sont beaucoup trop petites pour être retenues par un filtre, mais l’eau s’évapore en laissant le sucre derrière; la distillation ajoute la condensation pour recueillir l’eau.<br><br><b>Points d’attribution :</b> 1 point pour une nouvelle question qui naît du résultat raté (particules dissoutes, taille, limites de la filtration). 1 point pour l’évaporation ou la distillation nommée, avec le raisonnement sur le changement d’état.", {});
  }
]), ["L’échec est une donnée : demande ce qu’il enseigne.", "De la grosseur des particules au point d’ébullition : c’est le changement de technique."]);

/* Exclusion de la composition : la question de conception d'experience
   ci-dessous porte noCompose et reste disponible dans les tirages de
   pratique et les choix explicites de l'enseignant, mais elle est exclue
   des examens composes. */
var NO_COMPOSE_U3 = { "s7f-u3-cr-design-solubility": true };
BANK.forEach(function (e) { if (NO_COMPOSE_U3[e.id]) { e.noCompose = true; } });



/* Ajouts de l'allongement (20 nov. 2026) : SR sur SC7.7.1, SC7.7.2,
   SC7.7.3, SC7.7.5, SC7.7.6 x2, SC7.7.7 x2, et une entrée CR de
   2 points sur SC7.7.2. Marqué pour la révision SME. */

E("s7f-u3-modele-particulaire", 3, ["SC7.7.1"], 2, "var", varset([
  function () {
    return mcq("Un schéma montre des particules très espacées qui remplissent tout le contenant et se déplacent rapidement dans toutes les directions. Quelle substance le schéma modélise-t-il le mieux?",
      "Un gaz, dont les particules sont très espacées et se déplacent librement dans tout l'espace disponible",
      ["Un liquide, dont les particules restent serrées les unes contre les autres au fond du contenant", "Un solide, dont les particules occupent des positions fixes et ne font que vibrer sur place", "Un mélange de solides, dont les particules gardent chacune leur forme propre dans le contenant"],
      "Selon la théorie particulaire, les particules d'un gaz sont très espacées et libres de remplir le contenant. <b>Un gaz, dont les particules sont très espacées et se déplacent librement</b>.", {});
  },
  function () {
    return mcq("Un schéma montre des particules serrées qui glissent les unes sur les autres et prennent la forme du fond d'un bécher. Quelle substance le schéma modélise-t-il le mieux?",
      "Un liquide, dont les particules restent proches mais peuvent glisser et s'écouler",
      ["Un gaz, dont les particules sont très espacées et remplissent tout le contenant offert", "Un solide, dont les particules sont verrouillées en positions fixes dans un motif régulier", "Un solide cristallin, dont les particules forment des rangées parfaitement ordonnées"],
      "Particules proches mais capables de glisser : c'est le modèle particulaire d'un liquide. <b>Un liquide, dont les particules restent proches mais peuvent glisser et s'écouler</b>.", {});
  },
  function () {
    return mcq("Un schéma montre des particules en rangées ordonnées, chacune vibrant légèrement sans quitter sa place. Quelle substance le schéma modélise-t-il le mieux?",
      "Un solide, dont les particules occupent des positions fixes et ne font que vibrer",
      ["Un liquide, dont les particules glissent librement les unes sur les autres en s'écoulant", "Un gaz, dont les particules sont très espacées et se déplacent rapidement partout", "Une solution, dont les particules de deux substances sont réparties également partout"],
      "Des positions fixes et un motif régulier, avec vibration sur place : c'est le modèle d'un solide. <b>Un solide, dont les particules occupent des positions fixes et ne font que vibrer</b>.", {});
  },
  function () {
    return mcq("On chauffe un solide et il fond. Selon la théorie particulaire, qu'est-il arrivé à ses particules?",
      "Elles ont gagné de l'énergie et leurs mouvements finissent par vaincre les attractions qui les retenaient en positions fixes",
      ["Elles se sont transformées en un nouveau genre de particules, plus grosses et plus lourdes qu'avant", "Elles ont cessé d'être attirées les unes par les autres, et cette attraction ne reviendra jamais", "Elles ont rapetissé jusqu'à devenir assez petites pour s'écouler entre les autres particules"],
      "Le chauffage donne de l'énergie aux particules; à la fusion, leurs mouvements vainquent les attractions qui les fixaient. <b>Elles ont gagné de l'énergie et leurs mouvements finissent par vaincre les attractions</b>.", {});
  }
]), ["L'espacement et le mouvement révèlent l'état : espacées et libres, c'est un gaz.", "Serrées mais glissantes : liquide; en rangées fixes : solide."]);

E("s7f-u3-melange-classer-plus", 3, ["SC7.7.2"], 2, "var", varset([
  function () {
    return mcq("Une poignée de sable de plage contient des grains noirs, blancs et roses qu'on peut distinguer à la loupe. Comment classer ce sable?",
      "Un mélange mécanique : ses parties sont visibles et ne sont pas réparties uniformément",
      ["Une solution : ses parties sont réparties uniformément et impossibles à distinguer", "Une substance pure : elle ne contient qu'un seul genre de particules dans tout l'échantillon", "Un élément : elle ne contient qu'un seul genre d'atomes dans chacun de ses grains"],
      "Des parties visibles et inégalement réparties définissent un mélange mécanique. <b>Un mélange mécanique</b>.", {});
  },
  function () {
    return mcq("Un verre de jus de pomme clair est doré de la même façon du haut au bas, sans aucun dépôt au fond. Comment classer ce jus?",
      "Une solution : ses parties sont réparties uniformément et on ne peut pas les distinguer",
      ["Un mélange mécanique : ses parties sont visibles et inégalement réparties dans le verre", "Une substance pure : elle ne contient qu'un seul genre de particules dans tout le verre", "Un élément : il ne contient qu'un seul genre d'atomes dans chaque goutte du jus"],
      "Uniforme partout, sans parties distinguables : c'est une solution. <b>Une solution</b>.", {});
  },
  function () {
    return mcq("Une vinaigrette se sépare en couches après quelques minutes au repos : l'huile flotte sur le vinaigre. Comment la classer au repos?",
      "Un mélange mécanique : ses parties se séparent en couches visibles et inégales",
      ["Une solution : ses parties restent réparties uniformément même après un long repos", "Une substance pure : elle ne contient qu'un seul genre de particules dans chaque couche", "Un composé : ses parties sont liées chimiquement et ne peuvent jamais se séparer"],
      "Des couches visibles qui se séparent au repos : c'est un mélange mécanique, pas une solution. <b>Un mélange mécanique</b>.", {});
  },
  function () {
    return mcq("Un échantillon d'eau distillée ne contient que des particules d'eau, toutes identiques. Comment classer cette eau?",
      "Une substance pure : elle ne contient qu'un seul genre de particules",
      ["Une solution : deux substances y sont réparties uniformément l'une dans l'autre", "Un mélange mécanique : ses parties sont visibles et inégalement réparties partout", "Un élément métallique : elle ne contient qu'un seul genre d'atomes de métal"],
      "Un seul genre de particules, identiques : c'est une substance pure. <b>Une substance pure</b>.", {});
  },
  function () {
    return mcq("Le lait au chocolat en poudre, une fois bien brassé, a la même couleur et le même goût dans chaque gorgée. Comment le classer?",
      "Une solution : la poudre est dissoute et répartie uniformément dans le lait",
      ["Un mélange mécanique : ses parties sont visibles et inégalement réparties dans le verre", "Une substance pure : il ne contient qu'un seul genre de particules dans tout le verre", "Un élément : il ne contient qu'un seul genre d'atomes dans chaque gorgée bue"],
      "Une poudre dissoute uniformément dans le lait forme une solution. <b>Une solution</b>.", {});
  },
  function () {
    return mcq("Un bocal de marinades montre des tranches de concombre, des grains d'épices et un liquide, chacun reconnaissable. Comment classer le contenu du bocal?",
      "Un mélange mécanique : ses parties sont visibles et gardent leur identité propre",
      ["Une solution : ses parties sont réparties uniformément et impossibles à distinguer", "Une substance pure : elle ne contient qu'un seul genre de particules dans tout le bocal", "Un élément : il ne contient qu'un seul genre d'atomes dans chacune de ses parties"],
      "Des parties visibles qui gardent leur identité : c'est un mélange mécanique. <b>Un mélange mécanique</b>.", {});
  }
]), ["Des parties visibles et inégales indiquent un mélange mécanique.", "Uniforme partout, sans parties distinguables : c'est une solution."]);

function s7fCap(x) { return x.charAt(0).toUpperCase() + x.slice(1); }

E("s7f-u3-dissolution-identifier", 3, ["SC7.7.3"], 2, "var", varset([
  ["de la limonade", "du sucre", "de l'eau sucrée à saveur de citron"],
  ["de l'eau salée pour les pâtes", "du sel de table", "de l'eau"],
  ["un thé glacé sucré", "du sucre", "du thé infusé"],
  ["une boisson gazeuse", "du dioxyde de carbone", "de l'eau aromatisée"],
  ["de l'eau vinaigrée pour marinades", "de l'acide acétique", "de l'eau"],
  ["un sirop contre la toux", "le médicament dissous", "le sirop liquide"]
].reduce(function (acc, row) {
  acc.push(function () {
    return mcq("Pour préparer " + row[0] + ", on dissout " + row[1] + " dans " + row[2] + ". Dans cette solution, qu'est-ce que le soluté?",
      s7fCap(row[1]) + " : c'est la substance qui est dissoute",
      [s7fCap(row[2]) + " : c'est la substance qui est dissoute dans l'autre",
       "La solution entière : soluté et solvant sont deux noms de la même chose",
       "Le contenant : c'est lui qui reçoit le mélange pendant la préparation"],
      "Le soluté est la substance dissoute; le solvant est celle qui dissout. Ici, <b>" + row[1] + "</b> est le soluté et <b>" + row[2] + "</b> est le solvant.", {});
  });
  acc.push(function () {
    return mcq("Pour préparer " + row[0] + ", on dissout " + row[1] + " dans " + row[2] + ". Dans cette solution, qu'est-ce que le solvant?",
      s7fCap(row[2]) + " : c'est la substance qui dissout l'autre",
      [s7fCap(row[1]) + " : c'est la substance qui dissout l'autre dans le mélange",
       "La solution entière : solvant et soluté sont deux noms de la même chose",
       "Le contenant : c'est lui qui dissout pendant toute la préparation"],
      "Le solvant est la substance qui dissout le soluté. Ici, <b>" + row[2] + "</b> est le solvant et <b>" + row[1] + "</b> est le soluté.", {});
  });
  return acc;
}, [])), ["Le soluté est la substance dissoute; le solvant est celle qui dissout.", "Dans les boissons, l'ingrédient en plus petite quantité est souvent le soluté."]);

E("s7f-u3-solubilite-changement", 3, ["SC7.7.5"], 2, "var", varset([
  function () {
    return mcq("Une boisson gazeuse froide, une fois réchauffée sur le comptoir, perd ses bulles beaucoup plus vite. Qu'est-ce qui explique ce changement?",
      "La solubilité des gaz diminue quand la température monte : le gaz dissous s'échappe de la boisson tiède",
      ["La solubilité des gaz dissous augmente quand la température du liquide monte : du gaz supplémentaire entre alors dans la boisson et forme toutes les bulles qu'on voit s'échapper", "Le réchauffement de la boisson crée un tout nouveau gaz à l'intérieur de la bouteille scellée dès le moment précis où on l'ouvre sur le comptoir de la cuisine", "Les bulles n'ont aucun lien avec la solubilité : elles viennent uniquement de l'agitation du liquide"],
      "Pour les gaz, réchauffer le liquide diminue la solubilité : le gaz dissous sort de la solution. <b>La solubilité des gaz diminue quand la température monte</b>.", {});
  },
  function () {
    return mcq("Du sucre en poudre se dissout en quelques secondes dans un thé chaud, tandis qu'un morceau de sucre compact met beaucoup plus longtemps dans le même thé. Qu'est-ce qui explique l'écart?",
      "La poudre offre une plus grande surface de contact : ses petites particules rencontrent le solvant partout à la fois",
      ["La poudre de sucre est un tout autre genre de sucre, chimiquement très différent et beaucoup plus soluble par nature que le sucre compact en morceaux dans le même thé chaud", "Le morceau de sucre doit d'abord fondre complètement avant que la dissolution puisse commencer", "La dissolution dépend uniquement de la température, donc les deux formes devraient prendre le même temps"],
      "À substance égale, la forme en poudre expose plus de surface au solvant et se dissout plus vite. <b>La poudre offre une plus grande surface de contact</b>.", {});
  },
  function () {
    return mcq("Un plongeur qui remonte trop vite d'une plongée profonde peut souffrir parce que l'azote dissous dans son sang forme des bulles. Quel facteur de solubilité est en cause?",
      "La pression : quand elle diminue pendant la remontée, l'azote dissous devient moins soluble et forme des bulles",
      ["La température du sang : le sang du plongeur se réchauffe très brusquement pendant sa remontée rapide vers la surface, et c'est cette chaleur qui chasse l'azote dissous", "L'agitation du liquide : les mouvements du plongeur pendant la remontée transforment son sang en une solution fortement brassée, ce qui fait sortir l'azote en bulles", "La grosseur des particules : les particules d'azote grossissent sous la pression profonde"],
      "Sous la pression profonde, plus d'azote se dissout; à la remontée, la pression chute et le gaz sort de solution en bulles. <b>La pression : quand elle diminue, l'azote dissous devient moins soluble</b>.", {});
  },
  function () {
    return mcq("Pour dissoudre plus de poudre de cacao dans un lait déjà saturé, sans ajouter de lait, que peut-on faire?",
      "Chauffer le lait : la plupart des solutés solides deviennent plus solubles dans un liquide chaud",
      ["Refroidir le lait saturé au réfrigérateur pendant une heure : les solutés solides comme le cacao deviennent toujours beaucoup plus solubles dans un liquide bien froid", "Laisser le lait saturé reposer sur le comptoir sans jamais le toucher ni le brasser : le repos prolongé augmente toujours, à lui seul, la solubilité des solutés solides", "Verser le lait dans un verre plus large : la largeur du contenant augmente la solubilité"],
      "Pour la plupart des solutés solides, chauffer le solvant augmente la quantité qui peut se dissoudre. <b>Chauffer le lait</b>.", {});
  }
]), ["Repère le facteur modifié : température, pression, agitation ou grosseur des particules.", "Les gaz se comportent à l'inverse des solides quand la température monte."]);

E("s7f-u3-separation-plan", 3, ["SC7.7.6"], 2, "var", varset([
  function () {
    return mcq("Un technicien doit récupérer des copeaux de fer mélangés à du sable sec. Quel plan de séparation convient?",
      "Passer un aimant au-dessus du mélange à plusieurs reprises : l'aimant attire les copeaux de fer et laisse le sable",
      ["Verser de l'eau froide dans le mélange sec et filtrer le tout : le fer des copeaux se dissout complètement dans l'eau et traverse le papier filtre avec elle", "Chauffer très fort le mélange sec dans un creuset jusqu'à ce que tout le sable se soit évaporé dans l'air et laisse les copeaux de fer seuls derrière lui", "Laisser reposer le mélange une semaine : le fer finit toujours par flotter au-dessus du sable"],
      "Le fer est magnétique et le sable ne l'est pas : l'aimant sépare les deux proprement. <b>Passer un aimant au-dessus du mélange</b>.", {});
  },
  function () {
    return mcq("Une classe doit séparer de l'eau boueuse en eau claire et en boue. Quel plan de séparation convient?",
      "Verser le mélange dans un filtre : l'eau traverse le papier filtre et la boue y reste",
      ["Ajouter une bonne quantité de savon liquide au mélange et brasser vigoureusement : le savon dissout complètement la boue dans l'eau, qui devient claire d'un coup", "Faire bouillir le mélange entier dans une casserole ouverte : la boue solide disparaît toujours la première, entièrement emportée dans la vapeur qui s'élève", "Attendre que l'eau devienne claire toute seule, sans jamais toucher au mélange"],
      "La filtration retient les particules solides de la boue et laisse passer l'eau. <b>Verser le mélange dans un filtre</b>.", {});
  },
  function () {
    return mcq("On veut récupérer le sel dissous dans un bassin d'eau de mer peu profond. Quel plan de séparation convient?",
      "Laisser l'eau s'évaporer au soleil : l'eau part en vapeur et les cristaux de sel restent dans le bassin",
      ["Filtrer toute l'eau de mer du bassin à travers un papier filtre fin : le papier retiendra soigneusement tout le sel dissous dans l'eau qui le traverse", "Passer un aimant très puissant dans l'eau du bassin à plusieurs reprises : le sel dissous dans l'eau de mer est attiré par les aimants puissants et s'y colle", "Congeler l'eau de mer : le sel sort toujours de la glace en cristaux purs et secs"],
      "Le sel dissous ne se filtre pas; l'évaporation enlève l'eau et laisse le sel. <b>Laisser l'eau s'évaporer au soleil</b>.", {});
  },
  function () {
    return mcq("Un mélange contient des billes de verre et des billes de liège de la même grosseur. Quel plan de séparation convient?",
      "Verser le mélange dans l'eau : les billes de liège flottent et les billes de verre coulent, puis on écume le liège",
      ["Utiliser un aimant puissant passé au-dessus du mélange sec : les billes de verre sont toujours attirées par les aimants forts et se séparent ainsi des billes de liège", "Filtrer le mélange sec à travers un papier filtre ordinaire : les billes de liège, plus légères, traversent le papier filtre en premier et les billes de verre restent", "Chauffer le mélange : le liège s'évapore toujours avant que le verre ne ramollisse"],
      "Flottation : le liège, moins dense, flotte sur l'eau pendant que le verre coule. <b>Verser le mélange dans l'eau et écumer le liège</b>.", {});
  },
  function () {
    return mcq("Une recette demande de séparer des graines de pavot (très petites) de grains de riz (plus gros). Quel plan de séparation convient?",
      "Verser le mélange sur un tamis aux mailles intermédiaires : les graines de pavot traversent et le riz reste sur le tamis",
      ["Verser tout le mélange dans un bol d'eau froide : les petites graines de pavot coulent toujours au fond et les grains de riz flottent toujours à la surface de l'eau", "Passer un aimant de cuisine au-dessus du mélange sec à plusieurs reprises : les grains de riz sont attirés par les aimants et se séparent ainsi des graines de pavot", "Chauffer doucement le mélange : les graines de pavot s'évaporent avant les grains de riz"],
      "Le tamisage sépare selon la grosseur des particules. <b>Verser le mélange sur un tamis aux mailles intermédiaires</b>.", {});
  }
]), ["Associe la technique à la propriété qui diffère : magnétisme, grosseur, solubilité, densité.", "Un solide dissous ne se filtre pas : il faut l'évaporation."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. One recalled property (magnetism, non-miscibility with density) matched to its canonical separation case; one variant names the property pair (solubility, then evaporation) of a two-step plan the stem itself describes. No procedure runs and the distractors fail on their face. The nearest of this bank's two Level 1 calls, as in English. Level 1 boundary.
// LEVELBASIS: s7f-u3-separation-propriete=match a recalled property to a separation case (SC7.7.6)
E("s7f-u3-separation-propriete", 3, ["SC7.7.6"], 1, "var", varset([
  function () {
    return mcq("Un élève sépare de la limaille de fer d'un mélange de sable et de sel en commençant par un aimant. Quelle propriété rend cette première étape possible?",
      "Le magnétisme : la limaille de fer est attirée par l'aimant, tandis que le sable et le sel ne le sont pas",
      ["La solubilité dans le métal : la limaille de fer se dissout lentement dans l'aimant pendant que le sable et le sel du mélange restent secs et intacts à côté", "La densité relative : la limaille de fer est de loin la substance la moins dense de tout le mélange, ce qui la fait monter à la surface près de l'aimant", "Le point d'ébullition : la limaille de fer bout à une température plus basse que le sable"],
      "L'aimant ne fonctionne que parce que le fer est magnétique et que les autres substances ne le sont pas. La propriété est <b>le magnétisme</b>.", {});
  },
  function () {
    return mcq("Pour séparer ensuite le sable du sel dans le même mélange, l'élève ajoute de l'eau, filtre, puis fait évaporer l'eau du filtrat. Quelles propriétés utilise-t-elle?",
      "La solubilité (le sel se dissout, pas le sable) puis l'évaporation (l'eau part, le sel reste)",
      ["Le magnétisme utilisé deux fois de suite dans le plan : une première fois pour retirer le sable du mélange, puis une deuxième fois pour retirer le sel dissous de l'eau", "La densité à elle seule : le sable et le sel finissent par se séparer proprement parce que leurs particules flottent à des niveaux différents dans l'eau du bécher", "Le point de fusion : le sel fond dans l'eau chaude pendant que le sable reste solide"],
      "Le sel se dissout dans l'eau et le sable non : la filtration retient le sable, et l'évaporation récupère le sel du filtrat. Les propriétés sont <b>la solubilité, puis l'évaporation</b>.", {});
  },
  function () {
    return mcq("Un mélange d'eau et d'huile se sépare dans un entonnoir à décantation. Quelle propriété rend cette séparation possible?",
      "La non-miscibilité et la densité : les deux liquides ne se mélangent pas et l'huile, moins dense, forme la couche du dessus",
      ["Le magnétisme faible du métal : l'huile de surface est légèrement attirée vers le haut de l'entonnoir à décantation par les parties métalliques de l'appareil", "La solubilité dans l'eau chaude : l'huile versée se dissout d'abord complètement dans l'eau chaude du mélange, puis remonte ensuite lentement à la surface en refroidissant", "Le point d'ébullition : l'huile bout dès qu'elle touche l'eau à température ambiante"],
      "L'huile et l'eau ne se mélangent pas, et la moins dense flotte : on peut donc laisser couler la couche d'eau. La propriété est <b>la non-miscibilité combinée à la densité</b>.", {});
  },
  function () {
    return mcq("Un fermier sépare les grains de blé de leurs enveloppes légères (la balle) en lançant le mélange au vent. Quelle propriété rend cette séparation possible?",
      "La masse et la prise au vent : le vent emporte les enveloppes légères pendant que les grains lourds tombent près du fermier",
      ["Le magnétisme terrestre : les grains de blé lourds sont attirés vers le sol beaucoup plus fort que les enveloppes légères de la balle pendant le vannage au vent", "La solubilité dans l'air : les enveloppes légères de la balle se dissolvent complètement dans l'air humide des journées de récolte pendant qu'elles volent au vent", "La couleur : le vent trie les particules selon leur teinte, les pâles au loin"],
      "Le vannage repose sur la différence de masse et de prise au vent entre grains lourds et enveloppes légères. La propriété est <b>la masse relative (la densité des particules)</b>.", {});
  }
]), ["Nomme la propriété qui rend la technique possible pour ces substances.", "Aimant = magnétisme; ajout d'eau = solubilité; couches = densité."]);

E("s7f-u3-technique-quotidienne-id", 3, ["SC7.7.7"], 1, "var", varset([
  function () {
    return mcq("Une cafetière à piston : on pousse un piston muni d'un grillage fin qui retient le marc au fond. Quelle technique de séparation est-ce?",
      "La filtration : le grillage retient le solide et laisse passer le liquide",
      ["L'évaporation complète : toute l'eau du café s'en va en vapeur et le café reste concentré au fond de la cafetière à piston après quelques minutes", "La décantation soigneuse : on verse doucement le café liquide dans les tasses en laissant le marc de café déposé derrière, au fond de la cafetière", "La distillation : la vapeur de café est recueillie et condensée"],
      "Un grillage qui retient le solide pendant que le liquide passe : c'est la filtration. <b>La filtration</b>.", {});
  },
  function () {
    return mcq("On verse les pâtes et leur eau de cuisson dans une passoire : l'eau s'en va et les pâtes restent. Quelle technique de séparation est-ce?",
      "La filtration (le tamisage) : la passoire retient le solide et laisse passer le liquide",
      ["L'évaporation rapide : toute l'eau de cuisson des pâtes disparaît en vapeur d'eau au-dessus de la passoire pendant qu'on égoutte les pâtes chaudes", "La distillation complète : l'eau de cuisson est recueillie à l'état pur dans un deuxième contenant placé sous la passoire pendant l'égouttage des pâtes", "La dissolution : les pâtes se dissolvent pendant qu'on les égoutte"],
      "Une passoire est un filtre grossier : elle retient les pâtes et laisse passer l'eau. <b>La filtration (le tamisage)</b>.", {});
  },
  function () {
    return mcq("Une étendue de linge sèche au soleil : l'eau des vêtements disparaît dans l'air. Quelle technique de séparation est-ce?",
      "L'évaporation : l'eau liquide devient vapeur et quitte le linge",
      ["La filtration : l'air filtre l'eau hors des vêtements mouillés", "La décantation : l'eau coule lentement hors des vêtements par gravité", "La distillation : la vapeur d'eau est recueillie et condensée ailleurs"],
      "Un liquide qui devient vapeur et s'en va : c'est l'évaporation. <b>L'évaporation</b>.", {});
  },
  function () {
    return mcq("Un cuisinier laisse reposer une sauce, puis verse doucement la partie claire en laissant le dépôt au fond du pot. Quelle technique de séparation est-ce?",
      "La décantation : on verse le liquide en laissant le dépôt solide derrière",
      ["La filtration fine : le dépôt solide traverse lentement un filtre de papier pendant qu'on verse doucement la partie claire de la sauce dans le plat", "L'évaporation complète : la partie claire de la sauce s'évapore entièrement dans l'air et le dépôt solide reste complètement seul au fond du pot", "Le tamisage : un tamis retient la partie claire de la sauce au passage"],
      "Verser doucement en laissant le dépôt derrière : c'est la décantation. <b>La décantation</b>.", {});
  },
  function () {
    return mcq("Un four à micro-ondes muni d'un plateau tournant ne sépare rien; mais une essoreuse à salade fait sortir l'eau des feuilles par ses trous. Quelle technique l'essoreuse utilise-t-elle?",
      "La filtration par force centrifuge : l'eau est projetée à travers les trous et les feuilles restent",
      ["L'évaporation rapide : l'eau des feuilles devient vapeur pendant la rotation", "La distillation : la vapeur d'eau est condensée sur le couvercle de l'essoreuse", "La dissolution : l'eau dissout les feuilles pendant qu'elle sort par les trous"],
      "L'essoreuse projette l'eau à travers ses ouvertures et retient les feuilles : filtration (par force centrifuge). <b>La filtration par force centrifuge</b>.", {});
  },
  function () {
    return mcq("Un masque antipoussière porté pendant du sablage empêche la poussière d'entrer dans les poumons du bricoleur. Quelle technique de séparation le masque utilise-t-il?",
      "La filtration : le matériau du masque retient les particules et laisse passer l'air",
      ["L'évaporation instantanée : la fine poussière de sablage s'évapore entièrement dans l'air avant même d'atteindre le visage et le masque du bricoleur", "La décantation lente : la poussière de sablage se dépose tranquillement au fond du masque du bricoleur avant de pouvoir être respirée par son nez", "La distillation : l'air est condensé puis revaporisé à travers le masque"],
      "Retenir les particules et laisser passer le fluide (l'air) : c'est la filtration. <b>La filtration</b>.", {});
  }
]), ["Que fait l'appareil : retenir un solide, évaporer un liquide ou verser un liquide?", "Retenir le solide pendant que le liquide passe, c'est la filtration."]);

E("s7f-u3-technique-quotidienne-choix", 3, ["SC7.7.7"], 2, "var", varset([
  function () {
    return mcq("Une famille campe près d'un ruisseau et doit rendre l'eau boueuse potable pour la soirée : ils ont un linge propre, une casserole et un feu. Quel plan utilise correctement une technique de séparation?",
      "Filtrer l'eau à travers le linge pour enlever la boue, puis la faire bouillir dans la casserole pour la rendre potable",
      ["Faire bouillir l'eau boueuse telle quelle d'abord dans la casserole, puis la verser directement dans les verres une fois qu'elle a refroidi un peu", "Laisser l'eau boueuse reposer une petite minute seulement dans un contenant, puis boire directement la partie du dessus sans aucun autre traitement préalable", "Brasser l'eau avec une branche propre pour que la boue se répartisse également partout"],
      "La filtration au linge enlève les particules, et l'ébullition rend ensuite l'eau potable : les deux étapes dans le bon ordre. <b>Filtrer l'eau à travers le linge, puis la faire bouillir</b>.", {});
  },
  function () {
    return mcq("Un jus de fruits frais contient de la pulpe que des enfants n'aiment pas. Quelle technique donne un jus clair sans en changer le goût dissous?",
      "La filtration : verser le jus dans un tamis fin ou un linge qui retient la pulpe",
      ["L'évaporation au soleil : laisser le jus de fruits frais exposé au soleil pendant des heures jusqu'à ce que toute la pulpe ait complètement disparu du liquide", "La distillation complète du jus : chauffer tout le jus et recueillir uniquement la vapeur condensée qui s'en dégage, goutte à goutte, dans un autre contenant", "La décantation prolongée : attendre que la pulpe se dissolve d'elle-même dans le jus"],
      "La pulpe est un solide en suspension : la filtration la retient et laisse passer le jus. <b>La filtration</b>.", {});
  },
  function () {
    return mcq("Après avoir lavé du riz, une cuisinière veut jeter l'eau de rinçage trouble sans perdre les grains. Quelle technique utilise-t-elle en inclinant doucement le bol?",
      "La décantation : elle verse l'eau en retenant les grains déposés au fond du bol",
      ["La filtration à travers le riz : l'eau de rinçage trouble traverse lentement les grains de riz entassés au fond du bol comme à travers un filtre fin de cuisine", "L'évaporation rapide : toute l'eau de rinçage trouble s'évapore complètement dans l'air pendant les quelques secondes où elle incline doucement le bol", "La distillation : la vapeur de l'eau est recueillie sur le couvercle du bol"],
      "Verser le liquide en gardant le solide déposé au fond : c'est la décantation. <b>La décantation</b>.", {});
  },
  function () {
    return mcq("Un aquarium a besoin d'un nettoyage : l'eau contient des déchets solides en suspension. Quelle technique l'entretien hebdomadaire utilise-t-il dans le filtre de l'aquarium?",
      "La filtration : l'eau traverse un matériau qui retient les déchets solides en suspension",
      ["L'évaporation hebdomadaire : le filtre de l'aquarium fait évaporer une bonne partie de l'eau de l'aquarium chaque semaine pendant son fonctionnement continu", "La décantation mécanique : le filtre de l'aquarium verse doucement l'eau propre d'un côté en laissant les poissons et les déchets derrière lui de l'autre côté", "La dissolution : le filtre dissout les déchets jusqu'à ce qu'ils disparaissent"],
      "Le filtre d'aquarium retient les particules solides et laisse passer l'eau : filtration. <b>La filtration</b>.", {});
  }
]), ["Choisis la technique qui enlève la partie indésirable et garde l'autre.", "Solides en suspension : filtration; dépôt au fond : décantation."]);

E("s7f-u3-cr-classer-expliquer", 3, ["SC7.7.2"], 2, "var", varset([
  function () {
    return textq("Un élève examine un verre d'eau pétillante fraîchement versée : des bulles montent partout dans le liquide, qui est clair et de couleur uniforme. Classe ce contenu (solution, mélange mécanique ou substance pure) et justifie ton classement par DEUX observations tirées de la description. (2 points)",
      ["L'eau pétillante est un mélange mécanique pendant que les bulles sont visibles."],
      "Points de notation (2) : 1 point pour le bon classement (mélange mécanique tant que les bulles de gaz sont visibles et montent; on accepte aussi « solution » si l'élève parle du gaz dissous avant son dégagement, avec justification cohérente). 1 point pour deux observations à l'appui tirées de la description (bulles visibles qui montent = une partie distincte non uniformément répartie; le liquide clair et uniforme en apparence). Réponse modèle : Les bulles visibles qui montent forment une partie distincte dans le liquide : <b>c'est un mélange mécanique, car ses parties ne sont pas réparties uniformément</b>.", {});
  },
  function () {
    return textq("Un élève examine un échantillon d'air contenu dans une seringue scellée : on ne voit rien, et l'air semble parfaitement uniforme. Classe ce contenu (solution, mélange mécanique ou substance pure) et justifie ton classement par DEUX faits sur la composition de l'air. (2 points)",
      ["L'air est une solution de gaz : l'azote, l'oxygène et d'autres gaz y sont répartis uniformément."],
      "Points de notation (2) : 1 point pour le bon classement (solution). 1 point pour deux faits à l'appui (l'air contient plusieurs gaz différents; ils sont mélangés uniformément, sans parties visibles ni couches). Réponse modèle : L'air contient de l'azote, de l'oxygène et d'autres gaz mélangés de façon parfaitement uniforme, sans aucune partie visible : <b>c'est une solution, même si elle est invisible</b>.", {});
  },
  function () {
    return textq("Un élève examine une barre d'or pur fondue puis solidifiée : elle est jaune partout, sans taches ni couches, et ne contient rien d'autre que de l'or. Classe ce contenu (solution, mélange mécanique ou substance pure) et justifie ton classement par DEUX observations tirées de la description. (2 points)",
      ["La barre d'or pur est une substance pure : elle ne contient qu'un seul genre de particules."],
      "Points de notation (2) : 1 point pour le bon classement (substance pure). 1 point pour deux observations à l'appui (uniforme partout, sans taches ni couches; ne contient qu'une seule substance, l'or). Réponse modèle : La barre est uniforme partout et ne contient rien d'autre que de l'or : <b>c'est une substance pure, formée d'un seul genre de particules</b>.", {});
  }
]), ["Décide d'abord la classe, puis trouve deux observations qui la prouvent.", "Parties visibles d'un côté; uniformité parfaite de l'autre."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: s7f-u3-cr-particule-classer closes Unit 3 Test
   1 (3 marks, Level 2); s7f-u3-cr-plan-separation closes Unit 3 Test
   3 (4 marks, Level 2). SME-flagged for the
   specialist pass. */
E("s7f-u3-cr-particule-classer", 3, ["SC7.7.1", "SC7.7.2"], 2, "var", varset([
  function () {
    return textq("Deux échantillons sont décrits au niveau des particules. Échantillon A, de l’eau distillée : toutes ses particules sont d’une seule sorte, identiques entre elles, dans tout l’échantillon. Échantillon B, de l’eau de mer : il contient deux sortes de particules, celles de l’eau et celles des sels, réparties également dans tout l’échantillon, sans amas nulle part. (a) Classe l’échantillon A : substance pure, mélange homogène ou mélange hétérogène. (1 point) (b) Classe l’échantillon B : substance pure, mélange homogène ou mélange hétérogène. (1 point) (c) Justifie le classement de l’un des deux échantillons en te servant de sa description particulaire. (1 point) (3 points)",
      ["l’échantillon A est une substance pure : un seul type de particules dans tout l’échantillon", "l’échantillon B est un mélange homogène : deux types de particules répartis également partout", "justification : un seul type de particules donne une substance pure, ou deux types répartis également donnent un mélange homogène"],
      "<b>Réponse modèle :</b> (a) L’eau distillée est une substance pure. (b) L’eau de mer est un mélange homogène (une solution). (c) Justification pour l’échantillon A : sa description ne compte qu’une seule sorte de particules, identiques partout; or une substance pure est formée d’un seul type de particules, donc l’échantillon A est une substance pure. (On accepte aussi la justification de l’échantillon B : deux sortes de particules réparties également partout forment un mélange homogène.)<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A classé comme substance pure. 1 point pour l’échantillon B classé comme mélange homogène. 1 point pour la justification d’un des deux classements, fondée sur le nombre de types de particules et sur leur répartition.", {});
  },
  function () {
    return textq("Deux échantillons sont décrits au niveau des particules. Échantillon A, de l’oxygène en bouteille : toutes ses particules sont d’une seule sorte, identiques entre elles, dans tout l’échantillon. Échantillon B, de l’air : il contient plusieurs sortes de particules, surtout de l’azote et de l’oxygène, réparties également dans tout l’échantillon, sans amas nulle part. (a) Classe l’échantillon A : substance pure, mélange homogène ou mélange hétérogène. (1 point) (b) Classe l’échantillon B : substance pure, mélange homogène ou mélange hétérogène. (1 point) (c) Justifie le classement de l’un des deux échantillons en te servant de sa description particulaire. (1 point) (3 points)",
      ["l’échantillon A est une substance pure : un seul type de particules dans tout l’échantillon", "l’échantillon B est un mélange homogène : plusieurs types de particules de gaz répartis également partout", "justification : un seul type de particules donne une substance pure, ou plusieurs types répartis également donnent un mélange homogène"],
      "<b>Réponse modèle :</b> (a) L’oxygène en bouteille est une substance pure. (b) L’air est un mélange homogène (une solution de gaz). (c) Justification pour l’échantillon B : sa description compte plusieurs sortes de particules, donc c’est un mélange, et ces particules sont réparties également dans tout l’échantillon, sans amas ni parties distinctes, donc le mélange est homogène. (On accepte aussi la justification de l’échantillon A : une seule sorte de particules donne une substance pure.)<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A classé comme substance pure. 1 point pour l’échantillon B classé comme mélange homogène. 1 point pour la justification d’un des deux classements, fondée sur le nombre de types de particules et sur leur répartition.", {});
  },
  function () {
    return textq("Deux échantillons sont décrits au niveau des particules. Échantillon A, du granit : il contient plusieurs sortes de particules réunies en amas visibles et distincts, réparties inégalement, chaque amas gardant sa propre apparence. Échantillon B, du laiton : il contient deux sortes de particules, celles du cuivre et celles du zinc, réparties également dans tout l’échantillon, jusqu’à l’échelle des particules, sans aucune partie distincte. (a) Classe l’échantillon A : substance pure, mélange homogène ou mélange hétérogène. (1 point) (b) Classe l’échantillon B : substance pure, mélange homogène ou mélange hétérogène. (1 point) (c) Justifie le classement de l’un des deux échantillons en te servant de sa description particulaire. (1 point) (3 points)",
      ["l’échantillon A est un mélange hétérogène : plusieurs types de particules en amas distincts et inégalement répartis", "l’échantillon B est un mélange homogène : deux types de particules répartis également, sans parties distinctes", "justification : des amas distincts et inégaux donnent un mélange hétérogène, ou une répartition égale de deux types donne un mélange homogène"],
      "<b>Réponse modèle :</b> (a) Le granit est un mélange hétérogène. (b) Le laiton est un mélange homogène (une solution solide). (c) Justification pour l’échantillon A : sa description montre plusieurs sortes de particules réunies en amas visibles et distincts, répartis inégalement; un mélange dont les parties restent distinctes et inégalement réparties est un mélange hétérogène. (On accepte aussi la justification de l’échantillon B : deux sortes de particules réparties également partout forment un mélange homogène, même dans un solide.)<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A classé comme mélange hétérogène. 1 point pour l’échantillon B classé comme mélange homogène. 1 point pour la justification d’un des deux classements, fondée sur le nombre de types de particules et sur leur répartition.", {});
  },
  function () {
    return textq("Deux échantillons sont décrits au niveau des particules. Échantillon A, du sucre : toutes ses particules sont d’une seule sorte, identiques entre elles, dans tout l’échantillon. Échantillon B, un mélange de sucre et de sable secoué dans un pot : il contient deux sortes de particules en grains distincts et visibles, réparties inégalement, avec des endroits presque entièrement de sable et d’autres presque entièrement de sucre. (a) Classe l’échantillon A : substance pure, mélange homogène ou mélange hétérogène. (1 point) (b) Classe l’échantillon B : substance pure, mélange homogène ou mélange hétérogène. (1 point) (c) Justifie le classement de l’un des deux échantillons en te servant de sa description particulaire. (1 point) (3 points)",
      ["l’échantillon A est une substance pure : un seul type de particules dans tout l’échantillon", "l’échantillon B est un mélange hétérogène : deux types de particules en grains distincts et inégalement répartis", "justification : un seul type de particules donne une substance pure, ou des grains distincts et inégaux donnent un mélange hétérogène"],
      "<b>Réponse modèle :</b> (a) Le sucre est une substance pure. (b) Le mélange de sucre et de sable est un mélange hétérogène. (c) Justification pour l’échantillon B : sa description compte deux sortes de particules, donc c’est un mélange, et elles forment des grains distincts et visibles, répartis inégalement d’un endroit à l’autre du pot; un tel mélange, aux parties distinctes, est hétérogène. (On accepte aussi la justification de l’échantillon A : une seule sorte de particules donne une substance pure.)<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A classé comme substance pure. 1 point pour l’échantillon B classé comme mélange hétérogène. 1 point pour la justification d’un des deux classements, fondée sur le nombre de types de particules et sur leur répartition.", {});
  }
]), ["Deux questions décident de chaque classement : combien de types de particules, et comment sont-ils répartis?", "Un seul type : substance pure. Plusieurs types répartis également : homogène. Plusieurs types en parties distinctes : hétérogène."]);
E("s7f-u3-cr-plan-separation", 3, ["SC7.7.6", "SC7.7.7"], 2, "var", varset([
  function () {
    return textq("Un bécher contient un mélange de limaille de fer, de sable, de sel dissous et d’eau. (a) Décris un plan complet, dans l’ordre, pour récupérer la limaille de fer, le sable sec et le sel séparément; nomme la technique de chaque étape. (2 points) (b) Pour chaque technique, nomme la propriété des composantes qu’elle exploite. (1 point) (c) Explique pourquoi l’ordre de tes étapes compte, ou comment tu sèches ou vérifies l’une des composantes récupérées. (1 point) (4 points)",
      ["étape 1 : un aimant retire la limaille de fer; étape 2 : la filtration retient le sable et laisse passer l’eau salée; étape 3 : l’évaporation de l’eau salée récupère le sel", "les propriétés : le magnétisme du fer; la grosseur des grains de sable contre les pores du filtre; l’eau qui s’évapore pendant que le sel reste solide", "l’ordre compte : retirer le fer d’abord, tant qu’il est libre dans le mélange, et évaporer en dernier, car le sel dissous traverse tout filtre; le sable filtré est ensuite laissé à sécher"],
      "<b>Réponse modèle :</b> (a) Étape 1 : passer un aimant protégé d’un plastique dans le mélange pour retirer toute la limaille de fer. Étape 2 : filtrer le reste; le sable est retenu par le filtre et l’eau salée traverse, puis laisser sécher le sable. Étape 3 : faire évaporer l’eau du filtrat, par un chauffage doux; le sel reste au fond du récipient. (b) Propriétés exploitées : le magnétisme, car seul le fer est attiré par l’aimant; la grosseur des particules, car les grains de sable sont trop gros pour les pores du filtre; la différence de comportement au chauffage, car l’eau s’évapore à une température où le sel reste solide. (c) L’ordre compte : le fer doit sortir en premier, tant qu’il est libre dans le mélange, car une fois mêlé au sable sec dans le filtre, il serait beaucoup plus difficile à en séparer; et l’évaporation doit venir en dernier, car le sel dissous traverse n’importe quel filtre et ne peut être récupéré qu’en enlevant l’eau.<br><br><b>Points d’attribution :</b> 2 points pour un plan complet et dans un ordre réalisable, qui nomme la technique de chaque étape (aimant, filtration, évaporation). 1 point pour la propriété exploitée par chaque technique (magnétisme, grosseur des particules, évaporation de l’eau). 1 point pour la justification de l’ordre des étapes, ou pour le séchage ou la vérification d’une composante récupérée.", {});
  },
  function () {
    return textq("Un bécher contient un mélange de poudre de craie en suspension, de sable déposé au fond, de sel dissous et d’eau. (a) Décris un plan complet, dans l’ordre, pour récupérer le sable sec, la craie sèche et le sel séparément; nomme la technique de chaque étape. (2 points) (b) Pour chaque technique, nomme la propriété des composantes qu’elle exploite. (1 point) (c) Explique pourquoi l’ordre de tes étapes compte, ou comment tu sèches ou vérifies l’une des composantes récupérées. (1 point) (4 points)",
      ["étape 1 : laisser reposer, puis décanter : le sable, déjà au fond, reste dans le bécher pendant qu’on verse l’eau trouble contenant la craie; étape 2 : filtrer l’eau trouble pour retenir la craie; étape 3 : évaporer le filtrat pour récupérer le sel", "les propriétés : la vitesse de dépôt, liée à la grosseur et à la masse des grains de sable; la grosseur des particules de craie contre les pores du filtre; l’eau qui s’évapore pendant que le sel reste solide", "l’ordre compte : décanter avant de filtrer, sinon le sable et la craie se mélangent dans le filtre et restent inséparables; la craie et le sable sont ensuite laissés à sécher"],
      "<b>Réponse modèle :</b> (a) Étape 1 : laisser le mélange reposer, puis décanter avec soin : le sable reste au fond du bécher pendant qu’on verse l’eau trouble, qui emporte la craie en suspension, dans un autre récipient. Étape 2 : filtrer cette eau trouble; la craie est retenue par le filtre et le liquide clair traverse. Étape 3 : faire évaporer l’eau du filtrat; le sel reste au fond du récipient. On laisse ensuite sécher le sable et la craie. (b) Propriétés exploitées : la vitesse de dépôt, car les gros grains lourds de sable tombent vite au fond pendant que la fine poudre de craie reste en suspension; la grosseur des particules, car la craie est trop grosse pour les pores du filtre une fois recueillie; la différence de comportement au chauffage, car l’eau s’évapore pendant que le sel reste solide. (c) L’ordre compte : il faut séparer le sable par décantation avant la filtration, car si le sable et la craie aboutissent ensemble dans le même filtre, aucun outil simple de la classe ne peut plus les séparer l’un de l’autre.<br><br><b>Points d’attribution :</b> 2 points pour un plan complet et dans un ordre réalisable, qui nomme la technique de chaque étape (décantation, filtration, évaporation). 1 point pour la propriété exploitée par chaque technique (vitesse de dépôt, grosseur des particules, évaporation de l’eau). 1 point pour la justification de l’ordre des étapes, ou pour le séchage ou la vérification d’une composante récupérée.", {});
  },
  function () {
    return textq("Un bécher contient un mélange de sciure de bois qui flotte, de gravier déposé au fond, de sel dissous et d’eau. (a) Décris un plan complet, dans l’ordre, pour récupérer la sciure sèche, le gravier sec et le sel séparément; nomme la technique de chaque étape. (2 points) (b) Pour chaque technique, nomme la propriété des composantes qu’elle exploite. (1 point) (c) Explique pourquoi l’ordre de tes étapes compte, ou comment tu sèches ou vérifies l’une des composantes récupérées. (1 point) (4 points)",
      ["étape 1 : écumer la sciure qui flotte à la surface; étape 2 : tamiser ou filtrer pour retenir le gravier et laisser passer l’eau salée; étape 3 : évaporer l’eau salée pour récupérer le sel", "les propriétés : la densité de la sciure, plus faible que celle de l’eau, qui la fait flotter; la grosseur des morceaux de gravier contre les ouvertures du tamis; l’eau qui s’évapore pendant que le sel reste solide", "l’ordre compte : retirer la sciure en premier, car elle boucherait le tamis ou le filtre; la sciure et le gravier sont ensuite étalés pour sécher"],
      "<b>Réponse modèle :</b> (a) Étape 1 : écumer la sciure qui flotte à la surface avec une cuillère ou une petite passoire. Étape 2 : verser le reste dans un tamis ou un filtre; le gravier est retenu et l’eau salée traverse. Étape 3 : faire évaporer l’eau recueillie; le sel reste au fond du récipient. On étale ensuite la sciure et le gravier sur du papier pour les laisser sécher complètement. (b) Propriétés exploitées : la densité, car la sciure, moins dense que l’eau, flotte et se retire en surface; la grosseur des particules, car les morceaux de gravier sont trop gros pour les ouvertures du tamis; la différence de comportement au chauffage, car l’eau s’évapore pendant que le sel reste solide. (c) L’ordre compte : la sciure doit sortir en premier, car si on tamise d’abord, ses fibres bouchent les ouvertures du tamis et se mêlent au gravier mouillé, ce qui rend les deux composantes difficiles à séparer et à sécher.<br><br><b>Points d’attribution :</b> 2 points pour un plan complet et dans un ordre réalisable, qui nomme la technique de chaque étape (écumage par flottation, tamisage ou filtration, évaporation). 1 point pour la propriété exploitée par chaque technique (densité, grosseur des particules, évaporation de l’eau). 1 point pour la justification de l’ordre des étapes, ou pour le séchage ou la vérification d’une composante récupérée.", {});
  }
]), ["Travaille du plus facile à retirer vers le dissous, qui se récupère toujours en dernier.", "Chaque étape tient en trois morceaux : technique, composante retirée, propriété exploitée."]);

/* ---------- Ajout du 21 novembre 2026 : plan de tests (decisions 9, 10, 11) ---------- */
E("s7f-u3-concentration-calcul", 3, ["SC7.7.4"], 2, "gen", function () {
  var volumes = [100, 200, 250, 500, 1000];
  var pasParVol = { 100: 10, 200: 5, 250: 4, 500: 2, 1000: 1 };
  var vol = pick(volumes);
  var pas = pasParVol[vol];
  var candidats = [];
  for (var c = 20; c <= 80; c += pas) candidats.push(c);
  var conc = pick(candidats);
  var masse = conc * vol / 1000;
  var solutes = ["de sel", "de sucre", "de jus en poudre", "de poudre de limonade"];
  var sol = pick(solutes);
  var ecart = pick([5, 10]);
  if (conc + 2 * ecart > 99) ecart = 5;
  var distract = [conc - ecart, conc + ecart, conc + 2 * ecart].sort(function (x, y) { return x - y; });
  return mcq("On dissout " + masse + " g " + sol + " dans de l’eau pour obtenir " + vol + " mL de solution. Quelle est la concentration de cette solution, en grammes par litre (g/L)?",
    conc + " g/L",
    [distract[0] + " g/L", distract[1] + " g/L", distract[2] + " g/L"],
    "La concentration égale la masse de soluté divisée par le volume en litres : " + vol + " mL valent " + (vol / 1000) + " L, et " + masse + " g divisés par " + (vol / 1000) + " L donnent <b>" + conc + " g/L</b>.", { masse: masse, vol: vol, conc: conc });
}, ["Convertis d’abord le volume en litres : 1 000 mL valent 1 L.", "Concentration égale masse de soluté divisée par volume de solution."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Judged fresh in this mirror audit (no English Level 3 counterpart). The taught concentration concept applied: equal solute masses compared per volume, a claim refuted by computing both concentrations (30 g/L against 50 g/L), a qualitative comparison at equal volume. Level 2 boundary.
// LEVELBASIS: s7f-u3-concentration-compare=compare concentrations at a common volume (SC7.7.4)
E("s7f-u3-concentration-compare", 3, ["SC7.7.4"], 2, "var", varset([
  function () {
    return mcq("La solution A contient 12 g de sucre dissous dans 300 mL d’eau. La solution B contient 12 g de sucre dissous dans 200 mL d’eau. Laquelle est la plus concentrée, et pourquoi?", "La solution B, car la même masse de sucre est dissoute dans un plus petit volume d’eau de la solution", ["La solution A, car la même masse de sucre est dissoute dans un plus grand volume d’eau de la solution", "Les deux solutions sont égales, car la même masse de sucre est dissoute dans les deux solutions comparées", "La solution A, car un plus grand volume de solution contient toujours plus de sucre par gorgée prise"], "À masse de soluté égale, le plus petit volume donne la plus grande concentration : B contient 12 g par 200 mL, contre 12 g par 300 mL pour A. La concentration compare le soluté au volume, pas la masse seule.", {});
  },
  function () {
    return mcq("La solution C contient 20 g de sel dissous dans 500 mL d’eau, soit 40 g/L. La solution D contient 15 g de sel dissous dans 250 mL d’eau, soit 60 g/L. Laquelle est la plus concentrée, et pourquoi?", "La solution D, car ses 60 g par litre dépassent les 40 g par litre de la solution C comparée ici", ["La solution C, car ses 20 g de sel au total dépassent les 15 g de sel de la solution D comparée", "Les deux solutions sont égales, car chacune contient du sel dissous dans de l’eau comme solvant", "La solution C, car son volume de 500 mL dépasse le volume de 250 mL de la solution D comparée"], "La concentration se lit par unité de volume : 60 g/L contre 40 g/L. La solution C contient plus de sel au total, mais réparti dans deux fois plus d’eau : elle est moins concentrée.", {});
  },
  function () {
    return mcq("Deux verres de limonade sont préparés sans mesures : le premier a un goût nettement plus sucré et une couleur plus foncée que le second, à volume égal. Quelle conclusion qualitative est correcte?", "Le premier verre est plus concentré : à volume égal, un goût plus sucré signale plus de soluté dissous", ["Le premier verre est moins concentré : à volume égal, un goût plus sucré signale moins de soluté dissous", "Les deux verres sont également concentrés : le goût et la couleur ne renseignent jamais sur la concentration", "Le second verre est plus concentré : à volume égal, une couleur plus pâle signale toujours plus de soluté"], "Qualitativement, l’intensité du goût et de la couleur compare les concentrations à volume égal : plus l’intensité est forte, plus il y a de soluté par volume. C’est une comparaison, pas une mesure exacte.", {});
  },
  function () {
    return mcq("Une élève affirme : « Ma solution est plus concentrée, car j’ai mis 30 g de poudre, contre 20 g pour la tienne. » Sa solution fait 1 000 mL; celle de son camarade fait 400 mL. Quelle évaluation de son affirmation est correcte?", "Elle est fausse : ses 30 g par litre donnent 30 g/L, contre 50 g/L pour les 20 g dans 400 mL du camarade", ["Elle est juste : ses 30 g au total dépassent les 20 g du camarade, donc sa solution est plus concentrée", "Elle est juste : un volume de 1 000 mL contient toujours plus de soluté par litre qu’un volume de 400 mL", "Elle est fausse : ses 30 g par litre donnent 30 g/L, contre 20 g/L pour les 20 g dans 400 mL du camarade"], "La concentration divise la masse par le volume : 30 g dans 1 L donnent 30 g/L, tandis que 20 g dans 0,4 L donnent 50 g/L. La masse totale seule ne décide pas de la concentration.", {});
  }
]), ["Ramène chaque solution à la même base : grammes par litre.", "Un goût ou une couleur plus intenses, à volume égal, signalent une concentration plus élevée."]);

/* ----- bank-u4.js ----- */
// CRMARKS: s7f-u4-cr-sol-choix=2
// CRMARKS: s7f-u4-cr-mineral-tests=3
// CRMARKS: s7f-u4-cr-rock-journey=3
// CRMARKS: s7f-u4-cr-event-compare=3
// CRMARKS: s7f-u4-cr-distribution=3
// CRMARKS: s7f-u4-cr-mountain-explain=2
// CRMARKS: s7f-u4-cr-timeline=2
// CRMARKS: s7f-u4-cr-weathering=3
// CRMARKS: s7f-u4-cr-soil-case=2
// CRMARKS: s7f-u4-cr-theory-evolved=3
// CRMARKS: s7f-u4-cr-big-picture=3
// CRMARKS: s7f-u4-cr-change-explain=3
// CRMARKS: s7f-u4-cr-past-theory=2
// CRMARKS: s7f-u4-cr-mineral-id=2
// CRMARKS: s7f-u4-cr-design-investigation=4
// CRMARKS: s7f-u4-cr-table-display=2
// CRMARKS: s7f-u4-cr-pattern=3
// CRMARKS: s7f-u4-cr-conclusion=3
// CRMARKS: s7f-u4-cr-mineral-identifier=4
// CRMARKS: s7f-u4-cr-sol-formation=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: s7f-u4-mohs-order=2
// CRMARKS: s7f-u4-streak-reliable=3
// CRMARKS: s7f-u4-rock-families=2
// CRMARKS: s7f-u4-igneous-cooling=2
// CRMARKS: s7f-u4-cycle-diagram=2
// CRMARKS: s7f-u4-sedimentary-form=3
// CRMARKS: s7f-u4-metamorphic-parent=3
// CRMARKS: s7f-u4-earth-layers=2
// CRMARKS: s7f-u4-crust-plates=2
// CRMARKS: s7f-u4-study-tech=3
// CRMARKS: s7f-u4-earthquake-why=2
// CRMARKS: s7f-u4-volcano-where=3
// CRMARKS: s7f-u4-event-effects=3
// CRMARKS: s7f-u4-distribution-data=2
// CRMARKS: s7f-u4-distribution-map=3
// CRMARKS: s7f-u4-ring-of-fire=4
// CRMARKS: s7f-u4-fold-fault=2
// CRMARKS: s7f-u4-mountain-process=3
// CRMARKS: s7f-u4-era-order=2
// CRMARKS: s7f-u4-era-scale=3
// CRMARKS: s7f-u4-frost-wedging=2
// CRMARKS: s7f-u4-weathering-erosion=3
// CRMARKS: s7f-u4-winter-chime=3
// CRMARKS: s7f-u4-soil-form=2
// CRMARKS: s7f-u4-soil-drainage=3
// CRMARKS: s7f-u4-boundaries=2
// CRMARKS: s7f-u4-convection=3
// CRMARKS: s7f-u4-new-evidence=4
// CRMARKS: s7f-u4-canadian-match=2
// CRMARKS: s7f-u4-canadian-scenario=2
// CRMARKS: s7f-u4-imagination-role=2
// CRMARKS: s7f-u4-evidence-link=3
// CRMARKS: s7f-u4-change-why=3
// CRMARKS: s7f-u4-drift-identify=2
// CRMARKS: s7f-u4-drift-flaw=3
// CRMARKS: s7f-u4-shift-identify=2
// CRMARKS: s7f-u4-shift-contrast=3
// CRMARKS: s7f-u4-past-explanations=2
// CRMARKS: s7f-u4-past-purpose=3
// CRMARKS: s7f-u4-key-mineral=2
// CRMARKS: s7f-u4-key-mineral-2=3
// CRMARKS: s7f-u4-key-choose=3
// CRMARKS: s7f-u4-tool-ladder=2
// CRMARKS: s7f-u4-method-match=2
// CRMARKS: s7f-u4-method-plan=3
// CRMARKS: s7f-u4-mineral-id=2
// CRMARKS: s7f-u4-mineral-id-2=3
// CRMARKS: s7f-u4-mineral-pair=3
// CRMARKS: s7f-u4-question-best=4
// CRMARKS: s7f-u4-cycle-path=3
// CRMARKS: s7f-u4-fizz-variables=2
// CRMARKS: s7f-u4-fair-test-design=3
// CRMARKS: s7f-u4-instrument-read=2
// CRMARKS: s7f-u4-instrument-choose=2
// CRMARKS: s7f-u4-table-build=2
// CRMARKS: s7f-u4-table-read=3
// CRMARKS: s7f-u4-pattern-drainage=3
// CRMARKS: s7f-u4-pattern-infer=4
// CRMARKS: s7f-u4-conclusion-state=3
// CRMARKS: s7f-u4-conclusion-refute=3
// CRMARKS: s7f-u4-montagne-scenario=3
// CRMARKS: s7f-u4-ordre-evenements=3
// CRMARKS: s7f-u4-sol-texture-test=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: s7f-u4-mohs-order=b
// BIMODAL: s7f-u4-streak-reliable=b
// BIMODAL: s7f-u4-rock-families=b
// BIMODAL: s7f-u4-igneous-cooling=b
// BIMODAL: s7f-u4-cycle-diagram=b
// BIMODAL: s7f-u4-sedimentary-form=b
// BIMODAL: s7f-u4-metamorphic-parent=b
// BIMODAL: s7f-u4-earth-layers=a
// BIMODAL: s7f-u4-crust-plates=b
// BIMODAL: s7f-u4-study-tech=b
// BIMODAL: s7f-u4-earthquake-why=b
// BIMODAL: s7f-u4-volcano-where=b
// BIMODAL: s7f-u4-event-effects=b
// BIMODAL: s7f-u4-distribution-data=b
// BIMODAL: s7f-u4-distribution-map=b
// BIMODAL: s7f-u4-ring-of-fire=b
// BIMODAL: s7f-u4-fold-fault=b
// BIMODAL: s7f-u4-mountain-process=b
// BIMODAL: s7f-u4-era-order=b
// BIMODAL: s7f-u4-era-scale=b
// BIMODAL: s7f-u4-frost-wedging=b
// BIMODAL: s7f-u4-weathering-erosion=b
// BIMODAL: s7f-u4-winter-chime=b
// BIMODAL: s7f-u4-soil-form=b
// BIMODAL: s7f-u4-soil-drainage=b
// BIMODAL: s7f-u4-boundaries=b
// BIMODAL: s7f-u4-convection=b
// BIMODAL: s7f-u4-new-evidence=b
// BIMODAL: s7f-u4-canadian-match=b
// BIMODAL: s7f-u4-canadian-scenario=b
// BIMODAL: s7f-u4-imagination-role=b
// BIMODAL: s7f-u4-evidence-link=b
// BIMODAL: s7f-u4-change-why=b
// BIMODAL: s7f-u4-drift-identify=b
// BIMODAL: s7f-u4-drift-flaw=b
// BIMODAL: s7f-u4-shift-identify=b
// BIMODAL: s7f-u4-shift-contrast=b
// BIMODAL: s7f-u4-past-explanations=b
// BIMODAL: s7f-u4-past-purpose=b
// BIMODAL: s7f-u4-key-mineral=a
// BIMODAL: s7f-u4-key-mineral-2=a
// BIMODAL: s7f-u4-key-choose=b
// BIMODAL: s7f-u4-tool-ladder=b
// BIMODAL: s7f-u4-method-match=b
// BIMODAL: s7f-u4-method-plan=b
// BIMODAL: s7f-u4-mineral-id=a
// BIMODAL: s7f-u4-mineral-id-2=a
// BIMODAL: s7f-u4-mineral-pair=b
// BIMODAL: s7f-u4-question-best=b
// BIMODAL: s7f-u4-cycle-path=b
// BIMODAL: s7f-u4-fizz-variables=b
// BIMODAL: s7f-u4-fair-test-design=b
// BIMODAL: s7f-u4-instrument-read=b
// BIMODAL: s7f-u4-instrument-choose=b
// BIMODAL: s7f-u4-table-build=b
// BIMODAL: s7f-u4-table-read=a
// BIMODAL: s7f-u4-pattern-drainage=b
// BIMODAL: s7f-u4-pattern-infer=b
// BIMODAL: s7f-u4-conclusion-state=b
// BIMODAL: s7f-u4-conclusion-refute=b
// BIMODAL: s7f-u4-montagne-scenario=b
// BIMODAL: s7f-u4-ordre-evenements=a
// BIMODAL: s7f-u4-sol-texture-test=b
// Sciences 7, Unite 4 : La croute terrestre (SC7.10.1 a SC7.12.9),
// banque construite le Nov 16, 2026.
// Existing tests and question banks were reviewed only to gauge the expected depth and range of treatment. All items in this bank were written new for this app.
// Residus CORE : les questions de SC7.12.1 a SC7.12.3 evaluent le travail
// d'une cle de classification et le choix des methodes a l'ecrit; elles
// n'evaluent pas l'identification manipulative d'echantillons reels.
// Les questions de SC7.12.5 a SC7.12.7 evaluent la conception de
// procedures, le jugement sur les instruments et l'affichage de donnees;
// la realisation est un travail de classe.

/* ---------- SC7.10.1 Classifier les mineraux ---------- */
E("s7f-u4-mineral-properties", 4, ["SC7.10.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces propriétés aide à identifier un minéral en frottant un échantillon sur une plaque de porcelaine non émaillée?", "La trace, c’est-à-dire la couleur de la poudre que le minéral laisse sur la plaque", ["L’éclat, c’est-à-dire la façon dont la surface du minéral réfléchit la lumière", "Le clivage, c’est-à-dire la façon dont le minéral se brise en surfaces planes", "La dureté, c’est-à-dire la résistance du minéral à être rayé par d’autres objets"], "La trace est la couleur de la poudre du minéral, obtenue en le frottant sur la porcelaine. C’est une propriété distincte de la couleur de l’échantillon lui-même.", {});
  },
  function () {
    return mcq("Un minéral se brise en feuilles minces et régulières. Quelle propriété cette cassure illustre-t-elle?", "Le clivage, la tendance du minéral à se séparer selon des plans de faiblesse réguliers", ["La fracture, la tendance du minéral à se briser en surfaces courbes ou irrégulières", "L’éclat, la tendance du minéral à réfléchir la lumière selon des plans réguliers", "La trace, la tendance du minéral à laisser une poudre colorée sur les surfaces"], "Se séparer proprement selon des plans réguliers, c’est le clivage. Une cassure irrégulière ou courbe serait une fracture.", {});
  }
]), ["Chaque propriété a son test : trace sur porcelaine, rayure pour la dureté, cassure pour le clivage.", "Le test décrit dans la question nomme la propriété."]);
E("s7f-u4-mineral-define", 4, ["SC7.10.1"], 1, "var", varset([
  function () {
    return mcq("Lequel de ces échantillons est un minéral, au sens scientifique du terme?", "Le quartz, un solide naturel, inorganique, à la composition et à la structure définies", ["Le charbon, un solide naturel formé entièrement des restes compressés de plantes", "Le verre, un solide fabriqué par les humains à partir de sable fondu en usine", "L’ambre, une résine fossile produite autrefois par des arbres vivants de la forêt"], "Un minéral est un solide naturel et inorganique, de composition définie. Le charbon et l’ambre viennent d’êtres vivants, et le verre est fabriqué : aucun des trois n’est un minéral.", {});
  }
]), ["Naturel, inorganique, solide, composition définie : les quatre critères.", "Ce qui vient d’êtres vivants ou d’une usine n’est pas un minéral."]);
E("s7f-u4-mohs-order", 4, ["SC7.10.1"], 1, "var", varset([
  function () {
    return mcq("Quelle suite place ces minéraux du plus tendre au plus dur selon l’échelle de Mohs?", "Talc, puis gypse, puis calcite, puis quartz, du plus tendre au plus dur de la liste donnée", ["Quartz, puis calcite, puis gypse, puis talc, du plus tendre au plus dur de la liste donnée", "Gypse, puis talc, puis quartz, puis calcite, du plus tendre au plus dur de la liste donnée", "Calcite, puis quartz, puis talc, puis gypse, du plus tendre au plus dur de la liste donnée"], "Sur l’échelle de Mohs : talc 1, gypse 2, calcite 3 et quartz 7. L’ordre croissant est donc talc, gypse, calcite, quartz.", {});
  },
  function () {
    return mcq("Un minéral est rayé par une pièce de cuivre (dureté environ 3), mais il raye le gypse (dureté 2). Quelle est sa dureté approximative?", "Entre 2 et 3 sur l’échelle de Mohs, plus dur que le gypse mais plus tendre que le cuivre utilisé", ["Entre 5 et 6 sur l’échelle de Mohs, plus dur que le gypse mais plus tendre que le cuivre utilisé", "Exactement 7 sur l’échelle de Mohs, comme le quartz qui raye presque tous les objets courants", "Moins de 1 sur l’échelle de Mohs, plus tendre que le talc qui est le minéral le plus tendre connu"], "Rayer le gypse place le minéral au-dessus de 2; être rayé par le cuivre le place sous 3 environ. Sa dureté se situe donc entre 2 et 3.", {});
  }
]), ["L’échelle de Mohs classe de 1 (talc) à 10 (diamant).", "Rayer et être rayé placent le minéral entre deux repères."]);
E("s7f-u4-streak-reliable", 4, ["SC7.10.1"], 2, "var", varset([
  function () {
    return mcq("Deux échantillons d’hématite, l’un rouge et l’autre gris acier, laissent tous les deux une trace rouge-brun. Pourquoi la trace est-elle plus fiable que la couleur pour identifier l’hématite?", "Parce que la couleur d’un minéral varie d’un échantillon à l’autre, tandis que la couleur de sa poudre reste constante", ["Parce que la couleur d’un minéral est toujours fausse, tandis que la poudre montre la vraie composition de la roche", "Parce que la trace se mesure sur l’échelle de Mohs, tandis que la couleur ne se mesure sur aucune échelle connue", "Parce que la trace change de couleur selon la lumière, tandis que la couleur de l’échantillon reste toujours constante"], "La couleur visible d’un minéral peut varier (impuretés, altération), mais la couleur de sa poudre, sa trace, est constante : c’est un meilleur indice d’identification.", {});
  }
]), ["Fiable veut dire : le même résultat pour chaque échantillon du même minéral.", "La couleur varie; la trace demeure."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Tests selected from the taught repertoire (streak, hardness, cleavage and density) and their expected results recalled for a look-alike pair. Level 2 boundary.
// LEVELBASIS: s7f-u4-cr-mineral-tests=select mineral tests from the taught repertoire (SC7.10.1)
E("s7f-u4-cr-mineral-tests", 4, ["SC7.10.1"], 2, "var", varset([
  function () {
    return textq("Un échantillon inconnu est jaune laiton, très lourd pour sa taille, et il se brise en cubes. Un autre échantillon est aussi jaune laiton, mais léger et feuilleté. Décris TROIS tests qui distinguent les minéraux par leurs propriétés physiques, et dis ce que chaque test révélerait pour séparer ces deux échantillons. (3 points)", ["le test de la trace (la pyrite laisse une trace noir verdâtre; un autre minéral jaune peut différer)", "le test de la dureté (la pyrite, dureté environ 6, n’est pas rayée par l’acier de la même façon; un minéral feuilleté tendre se raye facilement)", "le test du clivage et de la densité (les cubes et la lourdeur indiquent la galène si la trace et la dureté concordent; les feuillets indiquent le mica ou un minéral à clivage en feuilles)"], "<b>Réponse modèle :</b> Test 1, la trace : frotter chaque échantillon sur la porcelaine; la poudre d’un minéral métallique jaune comme la pyrite est noir verdâtre, différente de celle de plusieurs minéraux jaunes. Test 2, la dureté : la pyrite (dureté environ 6) résiste à la lime d’acier, tandis qu’un minéral feuilleté et léger se raye et se sépare facilement. Test 3, le clivage et la masse relative : l’échantillon lourd qui se brise en cubes montre un clivage cubique et une forte densité, indices qui, combinés à la trace, permettent de trancher entre des minéraux d’apparence semblable. Aucune propriété seule ne suffit : c’est leur combinaison qui identifie.<br><br><b>Points d’attribution :</b> 1 point par test correctement décrit et appliqué à la distinction des deux échantillons.", {});
  }
]), ["Trois propriétés indépendantes valent mieux qu’une seule apparence.", "Applique chaque test aux deux échantillons, pas à un seul."]);

/* ---------- SC7.10.2 Classifier les roches ---------- */
E("s7f-u4-rock-families", 4, ["SC7.10.2"], 1, "var", varset([
  function () {
    return mcq("Quelle famille de roches se forme par le refroidissement et la solidification du magma ou de la lave?", "Les roches ignées, formées quand la matière fondue refroidit et se solidifie complètement", ["Les roches sédimentaires, formées quand des couches de sédiments sont compactées et cimentées", "Les roches métamorphiques, formées quand une roche existante est transformée par la chaleur", "Les roches ignées, formées quand des sédiments sont compactés au fond des anciens océans"], "Ignée vient du feu : ces roches naissent du refroidissement d’une matière fondue, magma sous la surface ou lave à la surface.", {});
  },
  function () {
    return mcq("Quelle famille de roches se forme quand une roche existante est transformée par la chaleur et la pression, sans fondre?", "Les roches métamorphiques, transformées à l’état solide par la chaleur et la pression subies", ["Les roches ignées, transformées à l’état liquide par la chaleur et la pression subies", "Les roches sédimentaires, transformées par le dépôt de nouvelles couches de sédiments", "Les roches métamorphiques, formées par le refroidissement rapide de la lave en surface"], "Métamorphique veut dire « forme changée » : la chaleur et la pression transforment la roche à l’état solide. Si elle fondait, elle redeviendrait du magma.", {});
  }
]), ["Trois familles, trois modes de formation : feu, couches, transformation.", "Sans fondre est le détail qui décide pour le métamorphisme."]);
E("s7f-u4-igneous-cooling", 4, ["SC7.10.2"], 1, "var", varset([
  function () {
    return mcq("Une lave qui refroidit en quelques jours à la surface forme une roche aux cristaux minuscules, presque invisibles. Pourquoi ses cristaux sont-ils si petits?", "Parce que le refroidissement rapide laisse très peu de temps aux cristaux pour grossir dans la lave", ["Parce que le refroidissement lent sous la surface laisse très peu de temps aux cristaux pour grossir", "Parce que la lave de surface contient moins de minéraux que le magma des profondeurs de la croûte", "Parce que la pression de l’air écrase les cristaux pendant qu’ils se forment à la surface de la coulée"], "La taille des cristaux raconte la vitesse de refroidissement : rapide en surface, cristaux minuscules; lent en profondeur, gros cristaux, comme dans le granite.", {});
  },
  function () {
    return mcq("Le granite d’une carrière montre de gros cristaux visibles à l’œil nu. Que révèle cette texture sur sa formation?", "Son magma a refroidi lentement sous la surface, ce qui a laissé le temps aux cristaux de grossir", ["Sa lave a refroidi rapidement à la surface, ce qui a laissé le temps aux cristaux de grossir", "Ses sédiments ont été compactés lentement, ce qui a laissé le temps aux cristaux de grossir", "Sa roche mère a été transformée par la pression, ce qui a fait grossir tous ses cristaux"], "De gros cristaux exigent un refroidissement lent : le granite s’est solidifié en profondeur, à l’abri, pendant que les particules s’organisaient en grands cristaux.", {});
  }
]), ["Texture égale vitesse : petits cristaux, refroidissement rapide; gros cristaux, refroidissement lent.", "Le granite est la roche ignée de profondeur par excellence."]);
E("s7f-u4-cycle-diagram", 4, ["SC7.10.2"], 1, "var", varset([
  function () {
    var q = mcq("Dans le schéma du cycle des roches, quel trajet mène d’une roche sédimentaire à une roche ignée?", "La roche sédimentaire est transformée par la chaleur et la pression, fond, puis le magma refroidit en roche ignée", ["La roche sédimentaire est altérée et érodée en sédiments, qui sont compactés de nouveau en roche ignée", "La roche sédimentaire refroidit directement en surface et devient une roche ignée sans autre étape", "La roche sédimentaire est compactée et cimentée une seconde fois, ce qui la transforme en roche ignée"], "Il n’existe pas de flèche directe : la roche sédimentaire doit d’abord devenir métamorphique sous la chaleur et la pression, puis fondre en magma, dont le refroidissement donne une roche ignée.", {}); q.figure = s7fRockCycleSVG(); return q;
  }
]), ["Suis les flèches du schéma; aucun raccourci n’existe entre ces deux familles.", "La fusion est l’étape obligée avant toute roche ignée."]);
E("s7f-u4-sedimentary-form", 4, ["SC7.10.2"], 2, "var", varset([
  function () {
    return mcq("Quelle suite d’étapes forme une roche sédimentaire à partir d’une montagne de granite?", "Altération et érosion du granite, transport et dépôt des sédiments, puis compaction et cimentation des couches déposées", ["Fusion du granite en magma, refroidissement lent du magma, puis cristallisation des minéraux dans la roche formée", "Chaleur et pression sur le granite, transformation de ses minéraux, puis recristallisation de la roche entière", "Dépôt des sédiments en couches, fusion des couches en magma, puis refroidissement du magma en surface"], "La voie sédimentaire commence par la destruction de la roche (altération et érosion), se poursuit par le dépôt des débris, et se termine par leur transformation en roche par compaction et cimentation.", {});
  }
]), ["La roche sédimentaire naît de débris, pas de matière fondue.", "Compaction et cimentation sont les deux dernières étapes."]);
E("s7f-u4-metamorphic-parent", 4, ["SC7.10.2"], 2, "var", varset([
  function () {
    return mcq("Le marbre est une roche métamorphique formée à partir du calcaire. Qu’est-ce qui a transformé le calcaire en marbre?", "La chaleur et la pression profondes, qui ont recristallisé le calcaire sans le faire fondre complètement", ["La fusion complète du calcaire en magma, qui a refroidi lentement sous la surface de la croûte", "La compaction des coquillages au fond de l’océan, qui a cimenté le calcaire en une roche plus dure", "L’érosion du calcaire par les rivières, qui a poli sa surface pendant des millions d’années entières"], "Le calcaire enfoui et soumis à la chaleur et à la pression recristallise en marbre, à l’état solide. Une fusion complète aurait produit une roche ignée au refroidissement.", {});
  }
]), ["La roche mère du marbre est sédimentaire; son agent de transformation est double.", "Recristalliser sans fondre : c’est la signature du métamorphisme."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical rock cycle paths produced in order, each family named with its process. Recognition test.
// LEVELBASIS: s7f-u4-cr-rock-journey=produce a rock journey through the cycle (SC7.10.2)
E("s7f-u4-cr-rock-journey", 4, ["SC7.10.2"], 2, "var", varset([
  function () {
    return textq("Raconte le voyage complet d’une roche : un magma refroidit en profondeur, la roche formée est soulevée jusqu’en montagne, détruite par les intempéries, transportée par une rivière, déposée au fond d’un lac, transformée en roche en couches, puis enfouie et transformée de nouveau. Nomme la famille de roches à chaque étape et le processus qui mène à l’étape suivante. (3 points)", ["magma refroidi en profondeur : roche ignée (refroidissement lent)", "altération et érosion, transport et dépôt : sédiments, puis compaction et cimentation : roche sédimentaire", "enfouissement avec chaleur et pression : roche métamorphique"], "<b>Réponse modèle :</b> Étape 1 : le magma refroidit lentement en profondeur et devient une roche ignée, comme le granite. Étape 2 : soulevée en montagne, cette roche est attaquée par l’altération et l’érosion; ses débris, transportés par la rivière, se déposent en couches au fond du lac. Étape 3 : sous le poids des couches suivantes, les sédiments subissent la compaction et la cimentation et deviennent une roche sédimentaire. Étape 4 : enfouie profondément, cette roche est transformée par la chaleur et la pression, sans fondre, en roche métamorphique. Chaque famille naît d’un processus précis, et le cycle peut continuer.<br><br><b>Points d’attribution :</b> 1 point pour la roche ignée et son refroidissement. 1 point pour le trajet complet vers la roche sédimentaire (altération, transport, dépôt, compaction et cimentation). 1 point pour la roche métamorphique et son agent (chaleur et pression sans fusion).", {});
  }
]), ["Quatre étapes, quatre noms : ignée, sédiments, sédimentaire, métamorphique.", "Chaque transition a son processus : nomme-le à chaque fois."]);

/* ---------- SC7.10.3 Caracteristiques de la croute terrestre ---------- */
E("s7f-u4-earth-layers", 4, ["SC7.10.3"], 1, "var", varset([
  function () {
    var q = mcq("Dans le schéma de l’intérieur de la Terre, quelle couche est la mince couche de roche solide sur laquelle nous vivons?", "La croûte, la couche solide la plus mince et la plus externe de la Terre entière", ["Le manteau, la couche solide la plus épaisse située juste sous la surface terrestre", "Le noyau externe, la couche liquide la plus chaude située au centre de la Terre", "Le noyau interne, la couche solide la plus dense située au centre de la Terre"], "La croûte est la mince pellicule de roche solide qui forme la surface de la Terre. Le manteau, beaucoup plus épais, se trouve dessous.", {}); q.figure = s7fEarthLayersSVG(); return q;
  },
  function () {
    var q = mcq("Quelle couche de la Terre est liquide et composée surtout de fer et de nickel fondus?", "Le noyau externe, la couche liquide qui entoure le noyau interne solide de la Terre", ["Le noyau interne, la couche liquide qui entoure le manteau solide de la Terre entière", "Le manteau inférieur, la couche liquide qui entoure la croûte solide de la Terre", "La croûte océanique, la couche liquide qui entoure les continents solides de la Terre"], "Le noyau externe est liquide (fer et nickel fondus), tandis que le noyau interne, malgré une chaleur extrême, reste solide sous l’énorme pression.", {}); q.figure = s7fEarthLayersSVG(); return q;
  }
]), ["De l’extérieur vers le centre : croûte, manteau, noyau externe, noyau interne.", "Un seul des noyaux est liquide."]);
E("s7f-u4-crust-plates", 4, ["SC7.10.3"], 1, "var", varset([
  function () {
    return mcq("En quoi la croûte océanique diffère-t-elle de la croûte continentale?", "Elle est plus mince et plus dense que la croûte continentale, et elle se trouve sous les océans de la Terre", ["Elle est plus épaisse et moins dense que la croûte continentale, et elle se trouve sous les continents", "Elle est composée de magma liquide, tandis que la croûte continentale est composée de roche solide froide", "Elle fait partie du manteau, tandis que la croûte continentale fait partie du noyau externe de la Terre"], "La croûte océanique est mince (quelques kilomètres) et dense; la croûte continentale est plus épaisse et moins dense. Toutes deux forment la partie supérieure des plaques.", {});
  }
]), ["Deux croûtes, deux épaisseurs et deux densités opposées.", "Les plaques portent les deux sortes de croûte."]);
E("s7f-u4-study-tech", 4, ["SC7.10.3"], 2, "var", varset([
  function () {
    return mcq("Les scientifiques ne peuvent pas forer jusqu’au manteau. Quelle technologie leur permet quand même d’étudier l’intérieur profond de la Terre?", "L’étude des ondes sismiques des séismes, dont la vitesse et la trajectoire changent selon les couches traversées de la Terre", ["Les forages très profonds, qui atteignent directement le manteau et en rapportent des échantillons de roche fraîche", "Les satellites photographiques, qui voient à travers la croûte et photographient les couches profondes de la Terre", "Les sous-marins profonds, qui descendent dans des fissures de la croûte jusqu’aux limites du manteau terrestre"], "Les ondes sismiques traversent la Terre entière et changent en passant d’une couche à l’autre : leur étude révèle l’épaisseur et l’état des couches. Aucun forage n’atteint le manteau.", {});
  }
]), ["L’intérieur profond s’étudie indirectement, par des ondes qui le traversent.", "Les forages réels ne percent qu’une fraction de la croûte."]);

/* ---------- SC7.10.4 Evenements catastrophiques ---------- */
E("s7f-u4-earthquake-why", 4, ["SC7.10.4"], 1, "var", varset([
  function () {
    return mcq("Quelle est la cause immédiate de la plupart des séismes?", "Le glissement soudain de roches le long d’une faille, qui libère d’un coup l’énergie accumulée par les contraintes", ["L’éruption soudaine d’un volcan voisin, qui secoue le sol chaque fois que la lave atteint la surface terrestre", "L’effondrement soudain des cavernes souterraines, qui libère l’air accumulé sous la surface de la croûte", "Le passage soudain des marées océaniques, qui tire sur la croûte et la fait vibrer pendant quelques minutes"], "Les plaques poussent lentement contre les failles; quand la contrainte dépasse la résistance de la roche, elle glisse d’un coup : c’est le séisme.", {});
  }
]), ["La cause est un mouvement de roche le long d’une faille.", "L’énergie s’accumule lentement et se libère en quelques secondes."]);
E("s7f-u4-volcano-where", 4, ["SC7.10.4"], 2, "var", varset([
  function () {
    return mcq("Pourquoi les volcans se forment-ils souvent là où une plaque océanique plonge sous une autre plaque?", "Parce que la plaque qui plonge fond en profondeur et que le magma formé remonte pour alimenter des volcans en surface", ["Parce que la plaque qui plonge se refroidit en profondeur et que la glace formée remonte pour alimenter des volcans", "Parce que l’eau de l’océan s’infiltre dans la faille et bout au contact de la croûte pour former des volcans en surface", "Parce que les deux plaques frottent l’une contre l’autre et que la friction seule fait fondre la surface des continents"], "En plongeant, la plaque atteint des profondeurs chaudes et fond partiellement; le magma, moins dense, remonte et perce la surface : une chaîne de volcans naît au-dessus de la zone de plongement.", {});
  }
]), ["Plongement, fusion, remontée du magma : la chaîne compte trois maillons.", "Le frottement seul ne fait pas fondre les plaques."]);
E("s7f-u4-event-effects", 4, ["SC7.10.4"], 2, "var", varset([
  function () {
    return mcq("Quel effet distingue une éruption volcanique d’un séisme dans ses conséquences pour les populations voisines?", "L’éruption peut projeter des cendres qui voyagent sur de grandes distances et nuisent à la respiration et à l’aviation", ["Le séisme peut projeter des cendres qui voyagent sur de grandes distances et nuisent à la respiration et à l’aviation", "L’éruption secoue le sol par vagues successives pendant que le séisme produit des coulées de lave lente en surface", "Le séisme émet des gaz chauds qui brûlent les récoltes pendant que l’éruption fissure seulement les fondations"], "Les cendres volcaniques sont propres aux éruptions : elles se dispersent au loin et affectent la santé et le transport aérien. Le séisme, lui, secoue et fissure, sans produire de cendres.", {});
  }
]), ["Chaque événement a sa signature : secousses contre cendres et lave.", "Attribution juste des effets à chaque événement."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Canonical cause and effect accounts produced in cued parts, with one comparison point. Recognition test.
// LEVELBASIS: s7f-u4-cr-event-compare=compare earthquake and eruption causes and effects (SC7.10.4)
E("s7f-u4-cr-event-compare", 4, ["SC7.10.4"], 2, "var", varset([
  function () {
    return textq("Compare un séisme et une éruption volcanique : pour chacun, nomme sa cause immédiate, un effet à la surface de la Terre, et un point commun entre les deux événements. (3 points)", ["le séisme : glissement soudain le long d’une faille; effet : secousses, fissures, bâtiments endommagés", "l’éruption : magma qui remonte et perce la surface; effet : lave, cendres, gaz", "le point commun : les deux sont liés aux mouvements des plaques et libèrent l’énergie de l’intérieur de la Terre"], "<b>Réponse modèle :</b> Séisme : sa cause immédiate est le glissement soudain des roches le long d’une faille, qui libère l’énergie accumulée; à la surface, le sol tremble, se fissure et peut endommager les bâtiments. Éruption volcanique : sa cause immédiate est le magma qui remonte par une fissure et perce la surface; à la surface, elle produit des coulées de lave, des projections de cendres et des gaz. Point commun : les deux événements se produisent surtout près des limites de plaques et libèrent, chacun à sa façon, l’énergie interne de la Terre.<br><br><b>Points d’attribution :</b> 1 point pour le séisme (cause et effet). 1 point pour l’éruption (cause et effet). 1 point pour un point commun juste.", {});
  }
]), ["Deux colonnes mentales : cause, effet; puis la ligne commune.", "Le point commun remonte aux plaques."]);

/* ---------- SC7.10.5 Distribution des seismes et des volcans ---------- */
E("s7f-u4-distribution-data", 4, ["SC7.10.5"], 1, "var", varset([
  function () {
    var q = mcq("Sur la carte mondiale, comment les emplacements des séismes et des volcans sont-ils répartis?", "Ils se concentrent le long de bandes étroites qui dessinent les limites des plaques de la croûte terrestre", ["Ils sont répartis également sur toute la surface des continents et des océans de la planète entière", "Ils se concentrent au centre des continents, loin des côtes et des chaînes de montagnes connues", "Ils sont répartis au hasard, sans aucune régularité que les scientifiques puissent décrire ou utiliser"], "Les points de la carte forment des bandes, notamment autour du Pacifique : ce sont les limites de plaques, où les mouvements de la croûte produisent séismes et volcans.", {}); q.figure = s7fWorldMapSVG(); return q;
  }
]), ["Regarde la forme que dessinent les points, pas chaque point séparément.", "Des bandes, pas une dispersion uniforme."]);
E("s7f-u4-distribution-map", 4, ["SC7.10.5"], 2, "var", varset([
  function () {
    return mcq("Que révèle la superposition des emplacements des séismes et des volcans sur la même carte?", "Les deux phénomènes se produisent souvent aux mêmes endroits, le long des mêmes limites de plaques de la croûte", ["Les deux phénomènes se produisent toujours à des endroits opposés, sans jamais partager la même région du globe", "Les volcans se produisent seulement dans les océans, tandis que les séismes se produisent seulement sur les continents", "Les séismes se produisent seulement près des volcans, tandis que les volcans n’ont aucun lien avec les limites de plaques"], "Séismes et volcans se recouvrent largement le long des limites de plaques : la même cause, le mouvement des plaques, explique les deux distributions.", {});
  }
]), ["Compare les deux séries de symboles de la légende.", "Un recouvrement fréquent signale une cause commune."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 1. One recalled association (the belt follows the boundaries of several plates, where subduction feeds the volcanoes) asked directly, against distractors that fail on their face. Nothing is applied and no procedure runs. Level 1 boundary.
// LEVELBASIS: s7f-u4-ring-of-fire=recall the Ring of Fire and plate boundary association (SC7.10.5)
E("s7f-u4-ring-of-fire", 4, ["SC7.10.5"], 1, "var", varset([
  function () {
    return mcq("La « ceinture de feu » du Pacifique concentre une grande partie des volcans actifs du monde. Quelle interprétation des données de distribution explique cette concentration?", "Le pourtour du Pacifique suit les limites de plusieurs plaques, où les plongements alimentent des chaînes de volcans actifs", ["Le pourtour du Pacifique est la région la plus chaude de la planète, ce qui fait fondre la croûte sous les volcans actifs", "Les volcans se forment au hasard, et leur concentration autour du Pacifique est une coïncidence sans cause géologique", "Le Pacifique est l’océan le plus ancien, donc ses volcans ont eu plus de temps pour devenir actifs que les autres"], "Les données montrent des bandes, et la ceinture de feu suit les limites de plaques du Pacifique : là où une plaque plonge sous une autre, le magma remonte et nourrit des volcans.", {});
  }
]), ["La ceinture épouse le contour d’un océan : pense aux limites de plaques qui le bordent.", "Une régularité mondiale exige une cause mondiale."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The unit's standard inference produced from organized counts: the events concentrate in bands, and the bands are plate boundaries. Recognition test.
// LEVELBASIS: s7f-u4-cr-distribution=infer plate boundaries from an event distribution (SC7.10.5)
E("s7f-u4-cr-distribution", 4, ["SC7.10.5"], 2, "var", varset([
  function () {
    return textq("On te donne les coordonnées de 20 séismes récents : 15 se situent le long de la côte ouest de l’Amérique du Sud, 3 au centre de l’océan Atlantique sur une ligne nord-sud, et 2 sont isolés au centre de continents. Organise ces données en un résumé, décris la régularité qu’elles montrent, et énonce ce qu’elle permet d’inférer sur la croûte terrestre. (3 points)", ["un résumé organisé (par exemple un tableau par région avec les comptages 15, 3 et 2)", "la régularité : les séismes se concentrent en bandes, le long de certaines côtes et d’une ligne océanique, et sont rares au centre des continents", "l’inférence : ces bandes marquent les limites des plaques de la croûte, qui est donc divisée en plaques en mouvement"], "<b>Réponse modèle :</b> Résumé : côte ouest de l’Amérique du Sud, 15 séismes; centre de l’Atlantique (ligne nord-sud), 3 séismes; centres de continents, 2 séismes. Régularité : les séismes ne sont pas répartis au hasard; ils se concentrent en bandes étroites (une côte, une ligne au milieu d’un océan) et sont rares à l’intérieur des continents. Inférence : ces bandes correspondent aux limites des plaques qui composent la croûte terrestre; les séismes se produisent là où les plaques se rencontrent et bougent les unes par rapport aux autres.<br><br><b>Points d’attribution :</b> 1 point pour le résumé organisé des données. 1 point pour la régularité décrite (concentration en bandes). 1 point pour l’inférence sur les limites de plaques.", {});
  }
]), ["Organise, puis décris la forme, puis infère la cause.", "Les nombres par région font apparaître la régularité."]);

/* ---------- SC7.10.6 Formation des montagnes ---------- */
E("s7f-u4-fold-fault", 4, ["SC7.10.6"], 1, "var", varset([
  function () {
    return mcq("Quand deux plaques convergent lentement, que peuvent subir les couches de roche prises entre elles?", "Elles peuvent se plisser en plis, comme les pages d’un livre qu’on pousse des deux côtés à la fois", ["Elles peuvent fondre instantanément en magma, comme la lave d’un volcan en éruption soudaine", "Elles peuvent se transformer en sédiments, comme le sable déposé au fond d’un lac tranquille", "Elles peuvent s’évaporer sous la pression, comme l’eau d’une bouilloire laissée sur le feu"], "Une compression lente plisse les couches de roche ductile : ces plis, redressés et érodés, forment plusieurs chaînes de montagnes.", {});
  }
]), ["Converger égale comprimer; comprimer des couches égale les plisser ou les casser.", "Le processus est lent, à l’échelle des millions d’années."]);
E("s7f-u4-mountain-process", 4, ["SC7.10.6"], 2, "var", varset([
  function () {
    return mcq("Quelle suite explique le mieux la formation d’une grande chaîne de montagnes comme les Rocheuses ou l’Himalaya?", "Des plaques convergent pendant des millions d’années; la croûte se plisse, se faille et s’épaissit, puis le soulèvement et l’érosion façonnent les sommets", ["Un volcan unique entre en éruption pendant quelques années; ses cendres s’accumulent en couches épaisses, puis le vent façonne les sommets", "Les rivières déposent des sédiments pendant des millions d’années; les couches s’empilent jusqu’à former des sommets de plusieurs kilomètres", "La croûte se refroidit et se contracte en quelques siècles; ses rides se figent en montagnes que l’érosion ne peut plus jamais modifier ensuite"], "Les grandes chaînes naissent de la convergence durable des plaques : plissement, failles et épaississement de la croûte soulèvent la roche, que l’érosion sculpte ensuite.", {});
  }
]), ["Montagnes égale convergence plus temps géologique.", "Le dépôt de sédiments fait des couches, pas des sommets."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical collision account produced in written form (compression of the old ocean floor's materials, folding, thickening and uplift). Recognition test. Note for the mirror record: the French entry's registered 2 marks and its rubric agree (two 1-mark points), so the English entry's marks defect has no French counterpart.
// LEVELBASIS: s7f-u4-cr-mountain-explain=produce the collision account of mountain building (SC7.10.6)
E("s7f-u4-cr-mountain-explain", 4, ["SC7.10.6"], 2, "var", varset([
  function () {
    return textq("Explique, en deux ou trois phrases liées, comment la collision de deux plaques continentales peut élever une chaîne de montagnes là où il y avait autrefois un océan. (2 points)", ["les plaques convergent et compriment les sédiments et les roches de l’ancien fond océanique", "la croûte se plisse, se faille et s’épaissit; le soulèvement élève les roches (dont des fossiles marins) en montagnes"], "<b>Réponse modèle :</b> Quand deux plaques continentales convergent, l’océan qui les séparait se referme : les sédiments et les roches de son fond sont comprimés entre les deux masses. La croûte se plisse, se brise en failles et s’épaissit sous la compression, et ce soulèvement prolongé élève l’ensemble en chaîne de montagnes. C’est pourquoi on trouve des fossiles d’organismes marins dans des roches aujourd’hui hautes en montagne.<br><br><b>Points d’attribution :</b> 1 point pour la compression des matériaux de l’ancien océan entre les plaques. 1 point pour le plissement, l’épaississement et le soulèvement qui forment la chaîne.", {});
  }
]), ["Refermer un océan, comprimer son contenu, élever le tout.", "Les fossiles marins en montagne sont la preuve à expliquer."]);

/* ---------- SC7.10.7 Echelle du temps geologique ---------- */
E("s7f-u4-era-order", 4, ["SC7.10.7"], 1, "var", varset([
  function () {
    var q = mcq("Quelle suite place les ères géologiques dans l’ordre chronologique, de la plus ancienne à la plus récente?", "Précambrien, puis Paléozoïque, puis Mésozoïque, puis Cénozoïque, de la plus ancienne à la plus récente des ères", ["Cénozoïque, puis Mésozoïque, puis Paléozoïque, puis Précambrien, de la plus ancienne à la plus récente des ères", "Paléozoïque, puis Précambrien, puis Cénozoïque, puis Mésozoïque, de la plus ancienne à la plus récente des ères", "Mésozoïque, puis Paléozoïque, puis Précambrien, puis Cénozoïque, de la plus ancienne à la plus récente des ères"], "L’échelle du temps géologique se lit du Précambrien (le plus ancien et le plus long) au Cénozoïque (l’ère actuelle), en passant par le Paléozoïque et le Mésozoïque.", {}); q.figure = s7fTimeStripSVG(); return q;
  },
  function () {
    var q = mcq("Dans la bande du temps géologique dessinée à l’échelle, quelle ère occupe de loin la plus grande partie de l’histoire de la Terre?", "Le Précambrien, qui couvre environ 87 pour cent de toute l’histoire de la Terre représentée à l’échelle", ["Le Paléozoïque, qui couvre environ 87 pour cent de toute l’histoire de la Terre représentée à l’échelle", "Le Mésozoïque, qui couvre environ la moitié de toute l’histoire de la Terre représentée à l’échelle ici", "Le Cénozoïque, qui couvre environ le tiers de toute l’histoire de la Terre représentée à l’échelle ici"], "Dessinée à l’échelle, la bande montre que le Précambrien occupe environ 87 pour cent des 4,6 milliards d’années : les autres ères se partagent le reste.", {}); q.figure = s7fTimeStripSVG(); return q;
  }
]), ["À l’échelle, les proportions sont le contenu : la plus longue bande domine.", "L’ère actuelle est la plus courte des quatre."]);
E("s7f-u4-era-scale", 4, ["SC7.10.7"], 2, "var", varset([
  function () {
    return mcq("Pourquoi un modèle chronologique de l’histoire de la Terre doit-il être dessiné à l’échelle pour être honnête?", "Parce que sans échelle, les ères semblent de durées égales, alors que le Précambrien dure beaucoup plus longtemps que toutes les autres réunies", ["Parce que sans échelle, les noms des ères deviennent impossibles à lire sur le modèle chronologique de la classe", "Parce que sans échelle, les événements récents semblent plus anciens que les événements du début de la Terre", "Parce que sans échelle, les couleurs des ères changent et rendent le modèle chronologique impossible à imprimer"], "Un modèle à l’échelle respecte les durées réelles : il montre que l’histoire de la vie complexe tient dans une petite fraction récente de l’histoire de la Terre.", {});
  }
]), ["L’honnêteté du modèle est une question de proportions.", "Quatre cases égales raconteraient un mensonge sur les durées."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Era lengths scaled from the taught durations onto a 4.6 m band and four first appearances placed in their taught eras. Makeup divergence from the English counterpart at the same level: the English item ordered four appearances and justified one era boundary. Level 2 boundary.
// LEVELBASIS: s7f-u4-cr-timeline=scale era lengths and place first appearances (SC7.10.7)
E("s7f-u4-cr-timeline", 4, ["SC7.10.7"], 2, "var", varset([
  function () {
    return textq("Construis le plan d’un modèle chronologique à l’échelle de l’histoire de la Terre (4,6 milliards d’années) sur une bande de 4,6 m. Indique la longueur approximative de chaque ère et place UN événement majeur dans l’ère qui lui convient : premières formes de vie, premiers poissons, premiers mammifères, premiers humains. (2 points)", ["le Précambrien occupe environ 4,0 m de la bande, avec les premières formes de vie", "le Paléozoïque environ 0,29 m (premiers poissons), le Mésozoïque environ 0,19 m (premiers mammifères), le Cénozoïque environ 0,07 m (premiers humains)"], "<b>Réponse modèle :</b> Sur une bande de 4,6 m où 1 m vaut 1 milliard d’années : le Précambrien occupe environ 4,0 m et contient les premières formes de vie. Le Paléozoïque occupe environ 0,29 m, avec les premiers poissons et les premières forêts. Le Mésozoïque occupe environ 0,19 m, avec les premiers mammifères et les premières plantes à fleurs. Le Cénozoïque occupe environ 0,07 m, avec les premiers humains vers son tout début récent. Le modèle montre ainsi que presque toute l’histoire de la Terre précède les ères des animaux et des plantes complexes.<br><br><b>Points d’attribution :</b> 1 point pour des longueurs approximatives proportionnelles aux durées. 1 point pour les quatre événements placés dans les bonnes ères.", {});
  }
]), ["Un mètre par milliard d’années : convertis chaque durée en longueur.", "Les humains appartiennent à la toute dernière ère."]);

/* ---------- SC7.10.8 Alteration, erosion et formation des sols ---------- */
E("s7f-u4-weathering-types", 4, ["SC7.10.8"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces situations illustre une altération mécanique (physique) d’une roche?", "L’eau qui gèle dans une fissure de la roche la fait éclater en morceaux plus petits au printemps", ["L’eau de pluie acide qui dissout lentement la surface d’une statue de calcaire exposée dehors", "Les racines qui produisent des acides faibles qui attaquent les minéraux de la roche du jardin", "L’oxygène qui rouille les minéraux de fer d’une roche exposée à l’air pendant de longues années"], "L’altération mécanique brise la roche sans changer sa composition : le gel de l’eau dans les fissures la fait éclater. Dissoudre, rouiller et attaquer par des acides sont des altérations chimiques.", {});
  },
  function () {
    return mcq("Laquelle de ces situations illustre une altération chimique d’une roche?", "Les acides faibles des racines et de la pluie décomposent les minéraux d’un granite, qui s’effrite peu à peu", ["Le gel et le dégel répétés brisent un granite en éclats anguleux au pied d’une falaise exposée au nord", "Le vent chargé de sable polit et creuse la surface d’un granite dans un désert chaud et très sec", "Une rivière rapide roule et arrondit les galets de granite arrachés aux berges pendant les crues"], "Décomposer les minéraux eux-mêmes, c’est une altération chimique. Briser, polir et arrondir sans changer la composition relèvent de l’altération mécanique et de l’érosion.", {});
  }
]), ["Mécanique : la roche se brise, sa composition reste. Chimique : ses minéraux changent.", "Le gel dans les fissures est l’exemple classique du mécanique."]);
E("s7f-u4-frost-wedging", 4, ["SC7.10.8"], 1, "var", varset([
  function () {
    return mcq("Pourquoi l’eau qui gèle dans une fissure peut-elle faire éclater une roche?", "Parce que l’eau se dilate en gelant et pousse les parois de la fissure, ce qui l’élargit un peu plus à chaque gel", ["Parce que l’eau se contracte en gelant et tire les parois de la fissure vers l’intérieur à chaque gel de l’hiver", "Parce que la glace dissout les minéraux de la roche plus vite que l’eau liquide des pluies du printemps", "Parce que la glace devient plus lourde que la roche et l’écrase sous son poids pendant tout l’hiver entier"], "L’eau est l’une des rares substances qui se dilatent en gelant : la glace pousse les parois de la fissure, et les gels répétés finissent par détacher des éclats de roche.", {});
  }
]), ["La glace prend plus de place que l’eau dont elle vient.", "Répété chaque hiver, le petit élargissement devient une cassure."]);
E("s7f-u4-weathering-erosion", 4, ["SC7.10.8"], 2, "var", varset([
  function () {
    return mcq("Quelle est la différence correcte entre l’altération et l’érosion?", "L’altération brise ou décompose la roche sur place, tandis que l’érosion déplace les débris ainsi formés vers un autre endroit", ["L’altération déplace les débris de roche, tandis que l’érosion brise la roche sur place sans jamais la déplacer ensuite", "L’altération ne concerne que les roches sédimentaires, tandis que l’érosion ne concerne que les roches ignées des volcans", "L’altération se produit seulement sous l’eau, tandis que l’érosion se produit seulement dans les déserts chauds et secs"], "Altération : la roche se défait là où elle est. Érosion : l’eau, la glace, le vent ou la gravité emportent les morceaux. La formation des sols enchaîne les deux.", {});
  }
]), ["Sur place contre en déplacement : c’est la ligne de partage.", "Les sols naissent des débris altérés, souvent déplacés ensuite."]);
E("s7f-u4-winter-chime", 4, ["SC7.10.8"], 2, "var", varset([
  function () {
    return mcq("Au printemps, au pied d’une falaise de la côte, on trouve un amas frais d’éclats de roche anguleux. Quel enchaînement explique le mieux cet amas?", "L’eau a pénétré les fissures pendant l’hiver, gelé et fait éclater la roche, puis la gravité a fait tomber les éclats au pied de la falaise", ["Les vagues ont poli les éclats pendant l’hiver, puis le vent les a triés et déposés en amas au pied de la falaise côtière", "Les racines des plantes ont dissous la falaise pendant l’hiver, puis la pluie a lavé les éclats jusqu’au pied de la falaise", "Le sel de la mer a fait fondre la roche pendant l’hiver, puis la marée a déposé les éclats fondus au pied de la falaise"], "Des éclats anguleux et frais signalent une cassure récente sans transport : le gel dans les fissures (altération mécanique), suivi de la chute par gravité (déplacement minimal).", {});
  }
]), ["Anguleux égale cassé sur place, pas transporté au loin.", "Gel, éclatement, chute : trois étapes dans l’ordre."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical soil formation account produced in its three named contributions (mechanical weathering, chemical weathering, organisms). Recognition test.
// LEVELBASIS: s7f-u4-cr-weathering=produce the weathering and soil formation account (SC7.10.8)
E("s7f-u4-cr-weathering", 4, ["SC7.10.8"], 2, "var", varset([
  function () {
    return textq("Un affleurement rocheux devient peu à peu un sol cultivable. Décris la contribution de l’altération mécanique, de l’altération chimique et des organismes à cette transformation, en donnant un exemple précis de chacun. (3 points)", ["l’altération mécanique brise la roche (par exemple le gel de l’eau dans les fissures)", "l’altération chimique décompose les minéraux et libère des nutriments (par exemple les acides des racines ou la pluie acide naturelle)", "les organismes ajoutent la matière organique et mélangent le sol (racines, vers, décomposition des êtres vivants)"], "<b>Réponse modèle :</b> Altération mécanique : l’eau qui gèle dans les fissures fait éclater la roche en fragments de plus en plus petits, ce qui multiplie les surfaces exposées. Altération chimique : l’eau de pluie légèrement acide et les acides des racines décomposent les minéraux des fragments et libèrent des éléments nutritifs comme le potassium et le calcium. Organismes : les plantes s’enracinent dans les débris, les vers et les microorganismes y mélangent la matière organique des êtres morts et en décomposition, ce qui transforme les débris minéraux en un sol capable de nourrir de nouvelles plantes.<br><br><b>Points d’attribution :</b> 1 point pour l’altération mécanique avec un exemple. 1 point pour l’altération chimique avec un exemple. 1 point pour le rôle des organismes dans la formation du sol.", {});
  }
]), ["Trois agents, trois travaux : briser, décomposer, enrichir.", "Le sol final contient du minéral altéré et de la matière organique."]);

/* ---------- SC7.10.9 Classifier les sols ---------- */
E("s7f-u4-soil-texture", 4, ["SC7.10.9"], 1, "var", varset([
  function () {
    return mcq("Quel sol a la texture la plus grossière, formée des plus grosses particules?", "Le sol de gravier sableux, dont les particules grossières laissent passer l’eau très rapidement entre elles", ["Le sol loameux, dont les particules moyennes retiennent l’eau et les nutriments de façon équilibrée", "Le sol argileux, dont les particules très fines retiennent l’eau longtemps à la surface du terrain", "Le sol de tourbe, dont les particules organiques retiennent l’eau comme une éponge végétale épaisse"], "La texture suit la grosseur des particules : grossière pour le gravier et le sable, moyenne pour le loam, fine pour l’argile. Les grosses particules laissent de grands espaces où l’eau circule vite.", {});
  },
  function () {
    return mcq("Lequel de ces sols est de texture fine?", "Le sol argileux, formé de particules très fines qui se tassent et retiennent l’eau longtemps après la pluie", ["Le sol sableux, formé de particules grossières qui laissent l’eau s’écouler rapidement après la pluie", "Le sol graveleux, formé de pierres et de particules grossières qui drainent très vite après la pluie", "Le sol loameux, formé d’un mélange équilibré qui retient l’eau modérément après les pluies du printemps"], "L’argile est la texture fine : ses particules minuscules laissent peu d’espace à l’eau, qui s’y écoule très lentement.", {});
  }
]), ["Texture égale grosseur des particules : grossière, moyenne, fine.", "Fine égale argile; grossière égale sable et gravier."]);
E("s7f-u4-soil-form", 4, ["SC7.10.9"], 1, "var", varset([
  function () {
    return mcq("De quoi un sol est-il principalement composé?", "De débris de roche altérée mélangés à de la matière organique provenant d’êtres vivants morts et décomposés", ["De roche solide non altérée mélangée à de l’eau pure provenant des pluies accumulées dans le terrain", "De sable importé mélangé à des engrais fabriqués en usine et épandus par les agriculteurs chaque année", "De cendres volcaniques mélangées à de la lave refroidie provenant d’éruptions anciennes de la région"], "Un sol naît sur place : la roche altérée fournit la partie minérale, et les êtres vivants morts et décomposés fournissent la matière organique qui le rend fertile.", {});
  }
]), ["Deux ingrédients : le minéral altéré et l’organique décomposé.", "Un sol n’est ni de la roche intacte ni un produit fabriqué."]);
E("s7f-u4-soil-drainage", 4, ["SC7.10.9"], 2, "var", varset([
  function () {
    var q = mcq("Le graphique montre le temps que mettent 25 mL d’eau à traverser trois échantillons de sol. Quelle conclusion sur les textures est correcte?", "L’échantillon le plus rapide est le sol grossier (sableux) et le plus lent est le sol fin (argileux), car les espaces entre les particules diffèrent", ["L’échantillon le plus rapide est le sol fin (argileux) et le plus lent est le sol grossier (sableux), car les espaces entre les particules diffèrent", "Les trois échantillons ont la même texture, car ils contiennent tous la même quantité de matière organique décomposée", "L’échantillon le plus lent est le sol grossier, car ses grosses particules bloquent complètement le passage de l’eau versée"], "De grosses particules laissent de grands espaces : l’eau traverse vite le sol sableux. Les particules fines de l’argile laissent des espaces minuscules : l’eau y met beaucoup plus de temps.", {}); q.figure = s7fDrainSVG([{name: 'Echantillon 1', secs: 12}, {name: 'Echantillon 2', secs: 47}, {name: 'Echantillon 3', secs: 130}]); return q;
  }
]), ["Relie la vitesse de drainage à la grosseur des particules et à leurs espaces.", "Le temps le plus court appartient à la texture la plus grossière."]);
E("s7f-u4-cr-soil-case", 4, ["SC7.10.9"], 2, "var", varset([
  function () {
    return textq("Un jardinier compare deux terrains : le premier, sableux, sèche dès le lendemain d’une pluie; le second, argileux, garde des flaques pendant des jours. Classe chaque terrain selon sa texture et explique, par la grosseur des particules, pourquoi leur drainage diffère autant. (2 points)", ["le terrain sableux est de texture grossière : ses grosses particules laissent de grands espaces où l’eau s’écoule vite", "le terrain argileux est de texture fine : ses particules minuscules laissent des espaces très petits où l’eau avance lentement"], "<b>Réponse modèle :</b> Le terrain sableux est un sol de texture grossière : ses particules sont grosses et les espaces entre elles sont grands, donc l’eau de pluie les traverse rapidement et le terrain sèche dès le lendemain. Le terrain argileux est un sol de texture fine : ses particules sont minuscules et tassées, les espaces entre elles sont très petits, donc l’eau avance lentement et forme des flaques qui persistent pendant des jours.<br><br><b>Points d’attribution :</b> 1 point pour le terrain sableux (texture grossière et drainage rapide expliqués par les particules). 1 point pour le terrain argileux (texture fine et drainage lent expliqués par les particules).", {});
  }
]), ["La texture explique le drainage : suis les espaces entre les particules.", "Un terrain par point, avec le même raisonnement en miroir."]);

/* ---------- SC7.11.1 Evolution de la theorie de la tectonique des plaques ---------- */
E("s7f-u4-wegener-evidence", 4, ["SC7.11.1"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces observations a appuyé l’idée que les continents ont déjà été réunis?", "Des fossiles de la même plante ancienne se trouvent en Amérique du Sud et en Afrique, séparées aujourd’hui par un océan entier", ["Des fossiles de poissons actuels se trouvent dans tous les océans du monde, reliés aujourd’hui par les courants marins", "Des roches volcaniques récentes se trouvent sur plusieurs continents, formées par des éruptions des derniers siècles", "Des couches de charbon se trouvent dans plusieurs pays, formées dans des forêts qui poussaient sous des climats chauds"], "Une plante terrestre ancienne ne traverse pas un océan : ses fossiles sur deux continents aujourd’hui séparés suggèrent que ces continents étaient autrefois joints.", {});
  }
]), ["L’observation gagnante doit être impossible à expliquer si les continents n’ont jamais bougé.", "Une plante terrestre ne nage pas jusqu’à un autre continent."]);
E("s7f-u4-boundaries", 4, ["SC7.11.1"], 1, "var", varset([
  function () {
    return mcq("À une limite de plaques convergente, que se passe-t-il généralement?", "Les plaques se rapprochent l’une de l’autre, et l’une peut plonger sous l’autre ou la croûte se comprime en montagnes à leur rencontre", ["Les plaques s’écartent l’une de l’autre, et du magma remonte pour former une nouvelle croûte au fond de l’océan entre elles", "Les plaques glissent horizontalement l’une contre l’autre, sans créer ni détruire de croûte à leur limite de rencontre", "Les plaques cessent complètement de bouger, et leur limite devient une zone calme sans séismes ni volcans pendant toujours"], "Convergente veut dire qui se rapproche : plongement d’une plaque ou compression en chaînes de montagnes. L’écartement décrit une limite divergente.", {});
  }
]), ["Convergente, divergente, transformante : trois mouvements, trois limites.", "Le mot « convergente » contient déjà la réponse."]);
E("s7f-u4-convection", 4, ["SC7.11.1"], 2, "var", varset([
  function () {
    return mcq("Quel mécanisme est proposé pour expliquer le mouvement lent des plaques?", "Des courants de convection dans le manteau chaud, où la matière chaude monte et la matière plus froide descend très lentement", ["Des courants de convection dans les océans, où l’eau chaude monte et entraîne les continents comme des radeaux à la surface", "Le vent et les marées, qui poussent les continents un peu plus chaque année dans la direction des courants dominants", "La rotation de la Terre, qui projette les continents vers l’extérieur comme la boue sur une roue qui tourne vite"], "Le manteau, bien que solide, peut s’écouler très lentement : ses courants de convection, alimentés par la chaleur interne, accompagnent le mouvement des plaques à leur surface.", {});
  }
]), ["Le moteur est sous les plaques, dans le manteau chaud.", "Le mouvement se mesure en centimètres par année."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught evidence account recognized (ocean ridges and symmetric magnetic bands) among older or invented evidence. Recognition test.
// LEVELBASIS: s7f-u4-new-evidence=recognize the evidence that transformed drift into plate tectonics (SC7.11.1)
E("s7f-u4-new-evidence", 4, ["SC7.11.1"], 2, "var", varset([
  function () {
    return mcq("Quelle nouvelle donnée, recueillie au vingtième siècle, a transformé la dérive des continents en théorie de la tectonique des plaques?", "La découverte des dorsales océaniques et des bandes magnétiques symétriques du fond des océans, qui montrent une croûte neuve qui s’écarte des dorsales", ["La découverte de fossiles plus anciens sur les continents, qui montrent des plantes identiques sur des continents séparés par des océans entiers", "La mesure précise des marées par satellite, qui montre que les continents montent et descendent avec les cycles de la Lune chaque jour", "La photographie des continents depuis l’espace, qui montre que leurs côtes s’emboîtent comme les pièces d’un casse-tête géant"], "Le fond des océans a livré la preuve décisive : une croûte neuve se forme aux dorsales et s’en écarte symétriquement, comme le prouvent les bandes magnétiques. La dérive a alors reçu un mécanisme et une mesure.", {});
  }
]), ["La donnée décisive vient du fond des océans, pas des continents.", "Une croûte qui naît et qui s’écarte explique le mouvement."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical theory-change account produced in the three parts the stem names (the starting idea and its limit, the new ocean data, the present theory's reach). Recognition test.
// LEVELBASIS: s7f-u4-cr-theory-evolved=produce the drift to plate tectonics account (SC7.11.1)
E("s7f-u4-cr-theory-evolved", 4, ["SC7.11.1"], 2, "var", varset([
  function () {
    return textq("Décris comment la théorie de la tectonique des plaques a évolué à la lumière de nouvelles données géologiques, en nommant l’idée de départ, la donnée nouvelle qui l’a transformée, et ce que la théorie actuelle explique de plus. (3 points)", ["l’idée de départ : la dérive des continents, appuyée par les côtes qui s’emboîtent et les fossiles communs, mais sans mécanisme convaincant", "la donnée nouvelle : les dorsales océaniques, l’expansion du fond des océans et les bandes magnétiques symétriques", "la théorie actuelle explique le mouvement des plaques entières, la formation des océans, des montagnes, des séismes et des volcans aux limites de plaques"], "<b>Réponse modèle :</b> Au départ, l’idée de la dérive des continents reposait sur des indices continentaux : des côtes qui semblent s’emboîter et des fossiles identiques sur des continents séparés. Elle a été longtemps rejetée, faute d’un mécanisme capable de déplacer des continents. Les données nouvelles sont venues des océans : la découverte des dorsales océaniques, de l’expansion du fond des océans et des bandes magnétiques symétriques de part et d’autre des dorsales a prouvé que la croûte bouge et se renouvelle. La théorie actuelle, celle de la tectonique des plaques, explique alors d’un seul tenant le déplacement des plaques, la naissance des océans, la formation des montagnes et la distribution des séismes et des volcans.<br><br><b>Points d’attribution :</b> 1 point pour l’idée de départ et sa limite. 1 point pour les données océaniques nouvelles. 1 point pour la portée explicative de la théorie actuelle.", {});
  }
]), ["Trois temps : idée, donnée nouvelle, théorie élargie.", "La transformation vient d’un nouveau lieu d’observation : le fond des océans."]);

/* ---------- SC7.11.2 Contributions canadiennes a la geologie ---------- */
E("s7f-u4-canadian-match", 4, ["SC7.11.2"], 1, "var", varset([
  function () {
    return mcq("Quelle contribution canadienne à la géologie est correctement décrite?", "J. Tuzo Wilson, géologue canadien, a proposé les failles transformantes et le concept des points chauds dans la tectonique des plaques moderne", ["J. Tuzo Wilson, géologue canadien, a proposé la dérive des continents et les bandes magnétiques du fond des océans entiers", "Un géologue canadien a découvert le noyau interne de la Terre en forant le forage le plus profond du monde au Manitoba", "Des géologues canadiens ont inventé le sismographe et mesuré le premier séisme de l’histoire dans un laboratoire de Toronto"], "J. Tuzo Wilson (Université de Toronto) a enrichi la tectonique des plaques par les failles transformantes et les points chauds : une contribution canadienne majeure à la géologie mondiale.", {});
  },
  function () {
    return mcq("Le Bouclier canadien contribue à notre compréhension de la géologie mondiale surtout parce qu’il", "expose des roches parmi les plus anciennes de la Terre, qui documentent ses premiers milliards d’années d’histoire géologique", ["contient les volcans les plus actifs du monde, qui documentent la formation actuelle des montagnes sur la planète entière", "renferme les océans les plus profonds du monde, qui documentent la formation du fond des océans à l’heure actuelle", "montre les couches de glace les plus épaisses du monde, qui documentent le climat des premiers milliards d’années"], "Le Bouclier canadien expose au jour des roches très anciennes, ailleurs enfouies : il sert de fenêtre sur les débuts de l’histoire de la croûte terrestre.", {});
  }
]), ["La contribution canadienne se rattache à la tectonique des plaques et aux roches anciennes.", "Wilson et le Bouclier sont les deux exemples sûrs."]);
E("s7f-u4-canadian-scenario", 4, ["SC7.11.2"], 1, "var", varset([
  function () {
    return mcq("Des géologues étudient les très anciennes roches du Bouclier canadien près de la baie d’Hudson pour comprendre la jeune croûte terrestre. Quel énoncé décrit correctement la portée de ce travail?", "C’est un exemple de contribution canadienne à la géologie mondiale : un terrain local qui éclaire l’histoire de toute la planète Terre", ["C’est un travail purement local sans portée mondiale, car les roches anciennes ne se trouvent qu’au Canada seulement", "C’est un exemple de géologie appliquée aux mines, qui ne contribue jamais à la compréhension de l’histoire de la Terre", "C’est un travail qui contredit la tectonique des plaques, car les roches anciennes prouvent que la croûte ne bouge pas"], "Les roches du Bouclier comptent parmi les plus vieilles connues : les étudier au Canada renseigne sur les premiers temps de toutes les croûtes continentales du monde.", {});
  }
]), ["Local par le lieu, mondial par la portée.", "Les plus vieilles roches racontent les débuts de toutes les croûtes."]);

/* ---------- SC7.11.3 Les explications reposent sur les donnees ---------- */
E("s7f-u4-imagination-role", 4, ["SC7.11.3"], 1, "var", varset([
  function () {
    return mcq("Pourquoi les explications géologiques de l’évolution de la Terre exigent-elles de relier de nombreuses observations différentes?", "Parce qu’aucune observation seule ne montre le processus entier : les roches, les fossiles et les formes du terrain doivent être reliés pour raconter l’histoire complète", ["Parce que les géologues n’ont pas le droit d’utiliser une seule observation, même quand elle suffit à expliquer un phénomène entier", "Parce que les observations anciennes sont toujours fausses et doivent être remplacées par des observations récentes plus nombreuses", "Parce que chaque observation contredit les autres, et que seule la majorité des observations peut décider de l’explication finale"], "L’histoire de la Terre ne s’observe pas directement : elle se reconstruit en reliant des indices de natures différentes (roches, fossiles, reliefs, mesures) qui se confirment mutuellement.", {});
  }
]), ["Relier des indices différents renforce une explication.", "Le passé profond ne se regarde pas; il se reconstruit."]);
E("s7f-u4-evidence-link", 4, ["SC7.11.3"], 2, "var", varset([
  function () {
    return mcq("On trouve des fossiles de coquillages marins dans une roche sédimentaire située à 500 m d’altitude, loin de la mer. Quel raisonnement relie correctement cette observation aux autres connaissances?", "La roche s’est formée sous la mer (les coquillages), puis les mouvements de la croûte l’ont soulevée jusqu’à son altitude actuelle au fil du temps", ["Les coquillages ont été transportés là par des oiseaux marins, puis enfouis et transformés en fossiles dans la roche des montagnes", "La mer atteignait autrefois 500 m de plus qu’aujourd’hui partout sur la Terre, puis son niveau a baissé uniformément partout", "Les coquillages marins vivaient autrefois en montagne, avant que leurs descendants ne descendent vivre dans les océans actuels"], "Deux observations se relient : des fossiles marins (une mer ancienne sur place) et une altitude élevée (un soulèvement ultérieur). La tectonique des plaques fournit le lien entre les deux.", {});
  }
]), ["Deux faits, un lien : mer ancienne, puis soulèvement.", "Le raisonnement gagnant respecte les deux observations à la fois."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The claim's flaw is the unit's canonical omission (the uplift after the marine rock formed), and the complete explanation the rubric credits is the taught collision account; per the November 26, 2026 principle, the error framing does not raise the level. Reason divergence from the English counterpart at the same level: the English item connected three given observations into the same taught synthesis. Near call. Error framing.
// LEVELBASIS: s7f-u4-cr-big-picture=evaluate a claim against the taught uplift account (SC7.11.3)
E("s7f-u4-cr-big-picture", 4, ["SC7.11.3"], 2, "var", varset([
  function () {
    return textq("Un élève affirme : « Cette montagne est faite de roche qui contient des fossiles marins, donc les montagnes se forment au fond des océans. » Évalue cette explication : dis ce qu’elle a de juste, ce qu’elle oublie, et comment une explication complète relie les observations. (3 points)", ["le juste : la roche s’est bien formée dans un milieu marin, comme le prouvent les fossiles", "l’oubli : la roche a été soulevée après sa formation; la montagne actuelle n’est pas au fond de l’océan", "l’explication complète relie formation marine, compression et soulèvement par les plaques, puis érosion qui expose les fossiles"], "<b>Réponse modèle :</b> Ce que l’explication a de juste : la roche s’est formée dans la mer, car elle contient des fossiles d’organismes marins déposés en sédiments. Ce qu’elle oublie : le soulèvement. La montagne ne s’est pas formée au fond de l’océan; la roche marine a d’abord été durcie, puis comprimée et soulevée par la rencontre des plaques jusqu’à son altitude actuelle. L’explication complète relie donc trois observations : les fossiles (une mer ancienne), la roche en couches (des sédiments durcis) et l’altitude (un soulèvement tectonique), avant que l’érosion n’expose les fossiles en surface.<br><br><b>Points d’attribution :</b> 1 point pour la partie juste, appuyée sur les fossiles. 1 point pour l’oubli identifié (le soulèvement). 1 point pour l’explication complète qui relie les observations.", {});
  }
]), ["Une explication se juge en deux temps : ce qu’elle explique, ce qu’elle oublie.", "Le chaînon manquant est un mouvement vertical de la croûte."]);

/* ---------- SC7.11.4 L'evolution de notre comprehension des forces terrestres ---------- */
E("s7f-u4-change-timeline", 4, ["SC7.11.4"], 1, "var", varset([
  function () {
    return mcq("Quel énoncé décrit correctement l’évolution de notre compréhension des forces qui ont façonné la Terre?", "Elle a changé graduellement à mesure que de nouvelles données s’accumulaient, des explications par catastrophes soudaines vers des processus lents et des plaques en mouvement", ["Elle est restée exactement la même depuis les premières explications, car les données nouvelles n’ont jamais contredit les anciennes idées reçues", "Elle a changé d’un seul coup en une année, quand un seul scientifique a prouvé toutes ses idées sans l’aide d’aucune donnée nouvelle accumulée", "Elle a reculé avec le temps, car les explications anciennes par catastrophes expliquaient mieux les montagnes que la tectonique des plaques actuelle"], "La compréhension géologique a avancé par accumulation : observations des fossiles, des fonds océaniques et des séismes ont graduellement remplacé les anciennes explications.", {});
  }
]), ["Le changement scientifique suit l’accumulation des données.", "Ni figée ni instantanée : graduelle et fondée sur des preuves."]);
E("s7f-u4-change-why", 4, ["SC7.11.4"], 2, "var", varset([
  function () {
    return mcq("Pourquoi l’exploration du fond des océans, au milieu du vingtième siècle, a-t-elle autant changé notre compréhension des forces terrestres?", "Parce qu’elle a révélé un système mondial de dorsales et une croûte océanique jeune et en expansion, que les anciennes explications ne prévoyaient pas du tout", ["Parce qu’elle a révélé que le fond des océans est immobile et très ancien partout, ce qui a confirmé toutes les anciennes explications géologiques", "Parce qu’elle a permis de photographier le noyau de la Terre pour la première fois, ce qui a réglé toutes les questions sur les forces terrestres", "Parce qu’elle a montré que les continents flottent sur l’eau des océans, ce qui a remplacé toutes les explications fondées sur les roches solides"], "Les dorsales, l’âge jeune des fonds océaniques et les bandes magnétiques formaient un faisceau de données nouvelles incompatibles avec une croûte immobile : la compréhension a dû changer.", {});
  }
]), ["Une donnée qui change tout est une donnée que l’ancienne théorie ne peut pas absorber.", "Le fond des océans était le continent inconnu de la géologie."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The canonical theory-change account produced in cued parts (old understanding, new data, current understanding) for a chosen force. Recognition test.
// LEVELBASIS: s7f-u4-cr-change-explain=produce an account of how understanding of one Earth force changed (SC7.11.4)
E("s7f-u4-cr-change-explain", 4, ["SC7.11.4"], 2, "var", varset([
  function () {
    return textq("Choisis UNE force qui a façonné la Terre (les séismes, les volcans ou la formation des montagnes) et explique comment notre compréhension de cette force a évolué à mesure que de nouvelles données étaient recueillies. Ta réponse doit nommer l’ancienne compréhension, une donnée nouvelle et la compréhension actuelle. (3 points)", ["une ancienne compréhension nommée (par exemple les montagnes comme rides d’une Terre qui se contracte en refroidissant)", "une donnée nouvelle (par exemple la distribution des séismes et des volcans en bandes, ou les mesures du fond des océans)", "la compréhension actuelle (les forces liées aux mouvements des plaques)"], "<b>Réponse modèle :</b> Exemple, la formation des montagnes. Ancienne compréhension : on expliquait les montagnes par la contraction d’une Terre qui se refroidit, comme la peau ridée d’une pomme qui sèche. Donnée nouvelle : les séismes et les volcans se distribuent en bandes étroites, les fonds océaniques sont jeunes et en expansion, et les chaînes de montagnes se trouvent le long de ces mêmes bandes. Compréhension actuelle : les montagnes naissent de la convergence des plaques, qui plissent, faillent et épaississent la croûte pendant des millions d’années. Chaque donnée nouvelle a rendu l’ancienne explication moins tenable et la nouvelle plus complète.<br><br><b>Points d’attribution :</b> 1 point pour l’ancienne compréhension. 1 point pour une donnée nouvelle pertinente. 1 point pour la compréhension actuelle et son lien avec la donnée.", {});
  }
]), ["Trois temps : avant, la donnée, maintenant.", "Choisis une seule force et tiens-toi à elle."]);

/* ---------- SC7.11.5 La derive des continents ---------- */
E("s7f-u4-drift-identify", 4, ["SC7.11.5"], 1, "var", varset([
  function () {
    return mcq("Quelle idée la théorie de la dérive des continents proposait-elle?", "Que les continents étaient autrefois réunis en un supercontinent et qu’ils se sont lentement séparés pour atteindre leurs positions actuelles sur la Terre", ["Que les continents ont toujours occupé leurs positions actuelles et que seuls les océans ont changé de forme au cours de l’histoire de la Terre", "Que les continents flottent sur les océans et dérivent au gré des courants marins de surface, en quelques années seulement à chaque fois", "Que les océans étaient autrefois réunis en un superocéan et que les continents sont apparus récemment par l’activité des volcans sous-marins"], "La dérive des continents (Wegener) proposait un supercontinent ancien, la Pangée, lentement disloqué en continents qui se sont écartés les uns des autres.", {});
  }
]), ["L’idée centrale : des continents autrefois joints, aujourd’hui séparés.", "La dérive concerne les continents, pas les courants de surface."]);
E("s7f-u4-drift-evidence", 4, ["SC7.11.5"], 2, "var", varset([
  function () {
    return mcq("Lequel de ces indices appuyait la dérive des continents, mais n’expliquait pas comment les continents pouvaient bouger?", "La correspondance des formes des côtes de l’Amérique du Sud et de l’Afrique, qui s’emboîtent comme les pièces d’un casse-tête presque parfait", ["La découverte des dorsales océaniques et de l’expansion du fond des océans, qui a fourni le mécanisme du mouvement des plaques entières", "La mesure directe par satellite du déplacement actuel des continents, qui confirme le mouvement à quelques centimètres par année mesurée", "L’enregistrement des bandes magnétiques du fond des océans, qui date l’écartement des plaques depuis les dorsales océaniques du monde"], "Les côtes qui s’emboîtent suggèrent un ancien assemblage, mais ne disent rien du moteur du déplacement. Les autres indices, découverts plus tard, ont fourni mécanisme et mesure.", {});
  }
]), ["Indice ancien contre preuve tardive : trie par époque et par fonction.", "Suggérer un assemblage n’est pas expliquer un mouvement."]);
E("s7f-u4-drift-flaw", 4, ["SC7.11.5"], 2, "var", varset([
  function () {
    return mcq("Pourquoi la théorie de la dérive des continents a-t-elle été rejetée par de nombreux scientifiques de son époque?", "Parce qu’elle ne proposait aucun mécanisme plausible capable de déplacer d’énormes masses continentales à travers le fond des océans solides", ["Parce qu’elle contredisait les formes des côtes, qui ne s’emboîtent d’aucune façon entre l’Amérique du Sud et l’Afrique du tout", "Parce qu’elle reposait sur des fossiles inventés, que les scientifiques ont découverts faux dès les premières vérifications menées", "Parce qu’elle affirmait que les continents n’avaient jamais bougé, ce que les mesures de l’époque réfutèrent immédiatement après"], "Les indices de Wegener étaient réels, mais sans moteur crédible, la communauté scientifique a refusé l’idée : il a fallu les données des fonds océaniques pour la relancer sous forme de tectonique des plaques.", {});
  }
]), ["Un rejet scientifique peut viser le mécanisme, pas les observations.", "Les indices étaient bons; le moteur manquait."]);

/* ---------- SC7.11.6 La tectonique des plaques, changement de vision du monde ---------- */
E("s7f-u4-shift-identify", 4, ["SC7.11.6"], 1, "var", varset([
  function () {
    return mcq("Pourquoi la tectonique des plaques est-elle décrite comme un changement radical de notre vision du monde?", "Parce qu’elle a remplacé l’image d’une Terre fixe et immuable par celle d’une surface entière en mouvement permanent, qui recycle sa croûte au fil du temps", ["Parce qu’elle a remplacé l’image d’une Terre ronde par celle d’une Terre légèrement aplatie aux pôles, mesurée par les satellites modernes", "Parce qu’elle a prouvé que la Terre est beaucoup plus jeune qu’on le croyait, ce qui a raccourci toute l’échelle du temps géologique connue", "Parce qu’elle a remplacé l’étude des roches par l’étude des étoiles comme fondement principal de la géologie moderne des continents"], "Passer d’une croûte fixe à des plaques mobiles qui créent et détruisent la croûte change l’interprétation de presque tous les phénomènes géologiques : c’est un changement de vision du monde.", {});
  }
]), ["Un changement radical touche les fondements, pas un détail.", "Fixe contre mobile : tout le reste en découle."]);
E("s7f-u4-shift-contrast", 4, ["SC7.11.6"], 2, "var", varset([
  function () {
    return mcq("Quel contraste résume le mieux le passage des anciennes explications à la tectonique des plaques?", "Avant : une croûte fixe où chaque phénomène s’explique séparément. Après : des plaques mobiles qui relient séismes, volcans, montagnes et océans en un seul système", ["Avant : des plaques mobiles sans preuves. Après : une croûte fixe confirmée par les mesures modernes du fond des océans et des satellites récents", "Avant : une Terre très jeune expliquée par des catastrophes. Après : une Terre du même âge expliquée par les mêmes catastrophes mieux décrites", "Avant : une géologie sans fossiles. Après : une géologie qui utilise les fossiles pour la première fois de son histoire scientifique entière"], "La force de la nouvelle théorie est son unité : un seul mécanisme, le mouvement des plaques, relie des phénomènes autrefois expliqués séparément.", {});
  }
]), ["Le contraste porte sur l’unité de l’explication autant que sur le mouvement.", "Un système contre des cas séparés."]);

/* ---------- SC7.11.7 Theories anciennes des volcans, seismes et montagnes ---------- */
E("s7f-u4-past-explanations", 4, ["SC7.11.7"], 1, "var", varset([
  function () {
    return mcq("Autrefois, comment expliquait-on souvent les éruptions volcaniques avant la tectonique des plaques?", "Par des feux souterrains et des matières qui brûlaient sous la croûte, sans lien avec des plaques en mouvement les unes par rapport aux autres", ["Par le plongement des plaques océaniques, qui fondent en profondeur et alimentent les volcans des arcs insulaires du Pacifique entier", "Par les courants de convection du manteau, mesurés par les satellites qui suivent le mouvement actuel des plaques de la croûte", "Par l’expansion du fond des océans, qui pousse le magma vers les volcans des dorsales et des limites de plaques convergentes"], "Les anciennes explications invoquaient des feux et des combustions souterraines : elles décrivaient un phénomène local, sans le système global des plaques découvert plus tard.", {});
  }
]), ["Les théories anciennes étaient locales; la nouvelle est globale.", "Élimine les choix qui utilisent le vocabulaire des plaques."]);
E("s7f-u4-past-purpose", 4, ["SC7.11.7"], 2, "var", varset([
  function () {
    return mcq("Pourquoi est-il utile d’étudier les théories anciennes sur les volcans et les séismes, même si elles sont fausses?", "Parce qu’elles montrent comment les explications dépendent des données disponibles et comment de meilleures données produisent de meilleures théories en sciences", ["Parce qu’elles pourraient redevenir vraies un jour, et qu’il faut donc les mémoriser au cas où la tectonique des plaques serait abandonnée bientôt", "Parce qu’elles prouvent que les scientifiques anciens étaient moins intelligents que les scientifiques actuels qui étudient les mêmes phénomènes", "Parce qu’elles contiennent les mesures les plus précises des séismes anciens, supérieures à celles des sismographes modernes du monde entier"], "Les anciennes théories étaient des réponses raisonnables aux données de leur temps. Les étudier montre la démarche scientifique elle-même : les explications changent quand les données s’améliorent.", {});
  }
]), ["L’utilité est méthodologique : comprendre comment la science avance.", "Fausse ne veut pas dire stupide : les données manquaient."]);
E("s7f-u4-cr-past-theory", 4, ["SC7.11.7"], 2, "var", varset([
  function () {
    return textq("Donne un exemple d’une théorie utilisée autrefois pour expliquer l’activité volcanique, les séismes OU la formation des montagnes, et explique pourquoi cette théorie a été remplacée. (2 points)", ["une ancienne théorie nommée (par exemple les feux souterrains pour les volcans, ou la contraction d’une Terre qui refroidit pour les montagnes)", "la raison du remplacement (des données nouvelles qu’elle ne pouvait pas expliquer, comme la distribution en bandes ou l’expansion des fonds océaniques)"], "<b>Réponse modèle :</b> Exemple : les montagnes expliquées par la contraction d’une Terre qui se refroidit et se ride comme la peau d’une pomme qui sèche. Cette théorie a été remplacée parce que de nouvelles données ne s’y ajustaient pas : les montagnes se concentrent en bandes étroites plutôt que partout, les fonds océaniques sont jeunes et en expansion, et les séismes dessinent les limites de plaques. La tectonique des plaques explique ensemble toutes ces régularités, ce que la contraction ne pouvait pas faire.<br><br><b>Points d’attribution :</b> 1 point pour une ancienne théorie correctement décrite. 1 point pour la raison de son remplacement, appuyée sur des données nouvelles.", {});
  }
]), ["Une théorie tombe quand des données qu’elle ne peut pas expliquer s’accumulent.", "Nommer la donnée décisive vaut mieux qu’un jugement général."]);

/* ---------- SC7.12.1 Utiliser une cle de classification des mineraux ---------- */
E("s7f-u4-key-mineral", 4, ["SC7.12.1"], 1, "var", varset([
  function () {
    var q = mcq("Avec la clé de classification des minéraux, un spécimen attiré par un aimant est identifié dès la première étape. De quel minéral s’agit-il?", "La magnétite, le seul minéral de la clé qui soit attiré par un aimant dès la première étape du classement", ["La pyrite, un minéral jaune laiton que la clé identifie par sa couleur et son éclat métallique marqué", "La galène, un minéral lourd que la clé identifie par son clivage en cubes et sa grande densité relative", "Le quartz, un minéral vitreux que la clé identifie par sa dureté de 7 et son absence de clivage net"], "La première étape de la clé sépare sur le magnétisme : un spécimen attiré par un aimant est la magnétite, sans autre test nécessaire.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : attire un aimant, couleur gris fonce, eclat metallique']); return q;
  },
  function () {
    var q = mcq("Un spécimen n’est pas attiré par un aimant et laisse une trace rouge-brun. Selon la clé, de quel minéral s’agit-il?", "L’hématite, identifiée à l’étape 2 par sa trace rouge-brun caractéristique sur la porcelaine non émaillée", ["La magnétite, identifiée à l’étape 1 par son attraction pour les aimants ordinaires utilisés en classe", "La pyrite, identifiée à l’étape 9 par sa couleur jaune laiton et son éclat métallique sur les faces fraîches", "La calcite, identifiée à l’étape 8 par son effervescence au contact d’un acide faible versé en gouttes"], "Après l’étape 1 (non magnétique), l’étape 2 trie sur la trace : une trace rouge-brun désigne l’hématite.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : non attire par un aimant, trace rouge-brun, eclat terreux']); return q;
  }
]), ["Travaille la clé dans l’ordre; chaque étape élimine des possibilités.", "La clé décide par les caractères, jamais par la ressemblance générale."]);
E("s7f-u4-key-mineral-2", 4, ["SC7.12.1"], 2, "var", varset([
  function () {
    var q = mcq("Un spécimen non magnétique, à trace pâle, se sépare en feuilles minces et souples. Selon la clé, de quel minéral s’agit-il?", "Le mica, identifié par son clivage parfait en feuilles minces et souples à l’étape prévue de la clé utilisée", ["Le talc, identifié par son toucher savonneux et sa très faible dureté à l’étape prévue de la clé utilisée", "Le gypse, identifié par son éclat soyeux et sa faible dureté à l’étape prévue de la clé utilisée en classe", "Le feldspath, identifié par son clivage en deux directions et sa dureté de 6 à l’étape prévue de la clé"], "Des feuilles minces et souples qui se séparent facilement décrivent le clivage du mica : la clé y mène à l’étape des minéraux en feuilles.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : non magnetique, trace pale, se separe en feuilles souples']); return q;
  }
]), ["Le caractère décisif est la séparation en feuilles.", "Suis la clé : non magnétique, trace pâle, puis les feuilles."]);
E("s7f-u4-key-choose", 4, ["SC7.12.1"], 2, "var", varset([
  function () {
    return mcq("Pour appliquer une clé de classification à un problème pratique (identifier le minéral qui raye les tuiles d’un atelier), quelle démarche est la plus rigoureuse?", "Observer les caractères du minéral inconnu dans l’ordre de la clé et suivre chaque étape jusqu’au nom qu’elle donne pour ce spécimen", ["Comparer le minéral inconnu à des photographies et choisir le nom de celui qui lui ressemble le plus au premier regard", "Deviner le nom d’après la couleur seule, puis chercher dans la clé les étapes qui confirment ce premier choix personnel", "Utiliser seulement la dernière étape de la clé, car les noms des minéraux y sont tous énumérés en ordre alphabétique"], "Une clé se travaille du début à la fin, caractère par caractère : contourner les étapes ou partir de la couleur seule produit des identifications fragiles.", {});
  }
]), ["La rigueur d’une clé tient à l’ordre de ses étapes.", "La couleur seule est le caractère le moins fiable."]);

/* ---------- SC7.12.2 Choisir methodes et outils pour identifier les mineraux ---------- */
E("s7f-u4-tool-ladder", 4, ["SC7.12.2"], 1, "var", varset([
  function () {
    return mcq("Pour tester la dureté d’un minéral inconnu, quelle suite d’outils essaie-t-on dans l’ordre croissant habituel?", "L’ongle, puis la pièce de cuivre, puis la lime ou la lame d’acier, puis la plaque de verre, du plus tendre au plus dur des outils", ["La plaque de verre, puis la lime d’acier, puis la pièce de cuivre, puis l’ongle, du plus tendre au plus dur des outils", "L’aimant, puis la porcelaine, puis l’acide faible, puis la loupe, du plus tendre au plus dur des outils de la trousse", "La balance, puis le cylindre gradué, puis le bécher, puis l’entonnoir, du plus tendre au plus dur des outils de la trousse"], "Les tests de dureté montent en échelle : ongle (environ 2,5), cuivre (environ 3), acier (environ 5,5) et verre (environ 5,5 à 6), ce qui encadre la dureté du minéral.", {});
  }
]), ["Chaque outil a sa dureté approximative; l’ordre va du tendre au dur.", "Aimant, porcelaine et acide testent d’autres propriétés."]);
E("s7f-u4-method-match", 4, ["SC7.12.2"], 1, "var", varset([
  function () {
    return mcq("Pour recueillir des données afin d’identifier un minéral, quelle méthode convient pour vérifier s’il réagit à l’acide?", "Déposer une goutte d’acide faible sur une surface fraîche du minéral et observer s’il pétille sous l’effet de l’acide versé", ["Déposer une goutte d’eau sur la surface du minéral et observer si sa couleur change sous l’effet de l’eau versée", "Chauffer le minéral au-dessus d’une flamme et observer s’il change de couleur sous l’effet de la chaleur appliquée", "Plonger le minéral dans l’eau pendant une journée et observer s’il se dissout sous l’effet de l’immersion prolongée"], "Le test à l’acide se fait avec une goutte d’acide faible sur une surface fraîche : l’effervescence (les bulles) signale un carbonate comme la calcite.", {});
  }
]), ["Chaque propriété a son outil et son geste précis.", "L’effervescence est la réponse cherchée pour les carbonates."]);
E("s7f-u4-method-plan", 4, ["SC7.12.2"], 2, "var", varset([
  function () {
    return mcq("Une équipe doit identifier trois minéraux inconnus et organiser ses données. Quel plan de collecte est le plus complet et le plus ordonné?", "Préparer un tableau avec une ligne par minéral et une colonne par propriété testée (trace, dureté, clivage, réaction à l’acide, magnétisme), puis effectuer chaque test pour chaque minéral", ["Effectuer les tests au hasard selon l’humeur du moment et consigner les résultats marquants dans un paragraphe rédigé à la fin de la période de laboratoire prévue", "Tester seulement la couleur des trois minéraux et classer les résultats par ordre de préférence de l’équipe pour la présentation finale devant la classe entière", "Confier chaque minéral à un membre différent qui choisira ses propres tests, puis rassembler les noms devinés par chacun à la fin de la période de laboratoire"], "Un plan complet croise tous les spécimens et toutes les propriétés dans un tableau préparé : les données sont alors comparables et la clé peut être appliquée à chaque ligne.", {});
  }
]), ["Complet égale chaque test pour chaque minéral; ordonné égale un tableau préparé.", "Des tests différents selon les membres rendent les données incomparables."]);

/* ---------- SC7.12.3 Identifier les mineraux courants avec une cle ---------- */
E("s7f-u4-mineral-id", 4, ["SC7.12.3"], 1, "var", varset([
  function () {
    var q = mcq("Un minéral vitreux, sans clivage, qui se brise en cassure en forme de coquille et que l’acier ne raye pas (dureté 7). Selon la clé, de quel minéral s’agit-il?", "Le quartz, dont la dureté de 7, l’éclat vitreux et l’absence de clivage correspondent à la fin de la clé des minéraux courants", ["Le feldspath, dont la dureté de 6, l’éclat nacré et le clivage en deux directions correspondent à la fin de la clé", "La calcite, dont la faible dureté et l’effervescence dans l’acide correspondent à une étape du milieu de la clé", "Le gypse, dont la faible dureté et l’éclat soyeux correspondent à une étape du début de la clé des minéraux"], "Dureté 7, éclat vitreux, pas de clivage et cassure conchoïdale (en coquille) : la clé mène au quartz.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : eclat vitreux, aucun clivage, cassure en coquille, durete 7']); return q;
  },
  function () {
    var q = mcq("Un minéral pétille quand on y dépose une goutte d’acide faible et un ongle ne le raye pas, mais une pièce de cuivre le raye. Selon la clé, de quel minéral s’agit-il?", "La calcite, qui réagit à l’acide faible par une effervescence visible à l’étape correspondante de la clé des minéraux", ["Le quartz, qui réagit à l’acide faible par une effervescence visible à l’étape correspondante de la clé des minéraux", "La magnétite, qui réagit à l’acide faible par une effervescence visible à l’étape correspondante de la clé des minéraux", "La pyrite, qui réagit à l’acide faible par une effervescence visible à l’étape correspondante de la clé des minéraux"], "L’effervescence dans l’acide faible est le caractère décisif de la calcite dans la clé.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : petille dans un acide faible, durete environ 3']); return q;
  }
]), ["Un caractère décisif peut suffire quand la clé le place en évidence.", "L’acide tranche pour les carbonates."]);
E("s7f-u4-mineral-id-2", 4, ["SC7.12.3"], 2, "var", varset([
  function () {
    var q = mcq("Un minéral blanc nacré, très tendre, au toucher savonneux, qu’un ongle raye facilement et qui ne marque pas le papier. Selon la clé, de quel minéral s’agit-il?", "Le talc, le minéral le plus tendre de la clé, au toucher savonneux ou graisseux caractéristique des spécimens blancs nacrés", ["Le graphite, un minéral très tendre qui marque le papier facilement et laisse les doigts noirs au toucher des spécimens", "Le gypse, un minéral tendre à l’éclat soyeux ou nacré, qui ne présente pas le toucher savonneux du spécimen décrit ici", "Le mica, un minéral qui se sépare en feuilles souples et dont le toucher n’est pas décrit comme savonneux dans la clé"], "Toucher savonneux, dureté minimale (1) et couleur blanc nacré : la clé mène au talc, après avoir écarté le graphite, qui marquerait le papier.", {}); q.figure = s7fMineralKeyFigure(['Specimen 1 : blanc nacre, tres tendre, toucher savonneux, ne marque pas le papier']); return q;
  }
]), ["Deux caractères éliminent les voisins : savonneux, et ne marque pas le papier.", "La dureté 1 est le plancher de l’échelle de Mohs."]);
E("s7f-u4-mineral-pair", 4, ["SC7.12.3"], 2, "var", varset([
  function () {
    return mcq("La pyrite et l’or se ressemblent par leur couleur jaune métallique. Quel test les distingue le plus sûrement en classe?", "La trace et la dureté : la pyrite laisse une trace noir verdâtre et elle est dure et cassante, tandis que l’or laisse une trace jaune et reste malléable", ["La couleur sous une autre lampe : la pyrite devient argentée sous la lumière fluorescente, tandis que l’or devient rougeâtre sous la même lumière", "Le magnétisme : la pyrite est attirée par un aimant ordinaire, tandis que l’or est repoussé par le même aimant ordinaire de la classe", "La flottation : la pyrite flotte sur l’eau à cause de sa faible densité, tandis que l’or coule immédiatement dans l’eau du bécher"], "La ressemblance visuelle trompe (« l’or des fous ») : la trace sombre et la dureté cassante de la pyrite la distinguent de l’or, mou et à trace jaune.", {});
  }
]), ["Quand la couleur confond, passe à la trace et à la dureté.", "Cassante contre malléable : le comportement tranche."]);
E("s7f-u4-cr-mineral-id", 4, ["SC7.12.3"], 2, "var", varset([
  function () {
    return textq("Un spécimen inconnu présente les caractères suivants : non attiré par un aimant; trace blanche; clivage en deux directions; éclat nacré à vitreux; l’acier le raye difficilement et sa dureté est d’environ 6. Travaille la clé à voix haute, étape par étape, et conclus par le nom du minéral. (2 points)", ["le parcours écarte la magnétite (non magnétique), l’hématite (trace non rouge-brun), la galène (pas de cubes), le mica (pas de feuilles), les minéraux tendres (dureté 6) et la calcite (pas d’effervescence décrite), la pyrite (pas jaune laiton)", "la conclusion : le feldspath, dureté 6, clivage en deux directions, éclat nacré à vitreux"], "<b>Réponse modèle :</b> Étape 1 : non attiré par un aimant, donc pas la magnétite; on continue. Étape 2 : la trace n’est pas rouge-brun, donc pas l’hématite. Étapes 3 et 4 : pas de cassure en cubes (pas la galène) et pas de feuilles souples (pas le mica). Étape 5 : un ongle ne le raye pas; sa dureté est d’environ 6, donc on passe les minéraux tendres (graphite, talc, gypse). Étape 8 : aucune effervescence n’est décrite et la dureté dépasse celle de la calcite. Étapes 9 et 10 : il n’est pas jaune laiton (pas la pyrite); il reste le minéral à clivage en deux directions, éclat nacré à vitreux et dureté 6 : le feldspath.<br><br><b>Points d’attribution :</b> 1 point pour un parcours d’étapes cohérent qui écarte les voisins. 1 point pour la conclusion correcte : le feldspath.", {});
  }
]), ["Énonce chaque étape et le minéral qu’elle écarte.", "Le nom final doit être le seul que les caractères n’ont pas écarté."]);

/* ---------- SC7.12.4 Questions issues de l'etude du cycle des roches ---------- */
E("s7f-u4-question-identify", 4, ["SC7.12.4"], 1, "var", varset([
  function () {
    return mcq("Laquelle de ces questions peut naître directement de l’étude du cycle des roches et mener à une recherche?", "« Une roche sédimentaire peut-elle devenir ignée sans passer par l’état de magma, selon le cycle des roches étudié? »", ["« Quelle est la plus belle roche du cycle des roches parmi celles que la classe a examinées cette semaine? »", "« Combien de roches différentes un collectionneur peut-il ranger dans une boîte de rangement ordinaire? »", "« Pourquoi le cycle des roches porte-t-il le mot cycle dans son nom, selon le manuel de la classe? »"], "La question gagnante interroge un trajet du cycle lui-même et se répond par l’étude du schéma et des processus : c’est une question de recherche née du cycle des roches.", {});
  }
]), ["Une question de recherche interroge un processus, pas une préférence.", "Le cycle lui-même fournit les trajets à questionner."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The taught investigable-question criteria applied to four candidate questions. Recognition test.
// LEVELBASIS: s7f-u4-question-best=apply the investigable question criteria (SC7.12.4)
E("s7f-u4-question-best", 4, ["SC7.12.4"], 2, "var", varset([
  function () {
    return mcq("Une équipe veut transformer son étonnement devant le schéma du cycle des roches en question de recherche vérifiable. Laquelle y parvient le mieux?", "« La roche métamorphique formée à partir d’un grès contient-elle encore des traces visibles des grains de sable d’origine, et comment les observer? »", ["« Pourquoi le cycle des roches est-il dessiné en cercle plutôt qu’en ligne droite dans les manuels de sciences de la Terre? »", "« Les roches métamorphiques sont-elles plus intéressantes que les roches sédimentaires pour les collectionneurs de la région? »", "« Combien de temps faudrait-il à une roche pour accomplir un tour complet du cycle des roches dans la nature réelle? »"], "La question gagnante est précise et vérifiable par l’observation d’échantillons (les grains hérités dans la roche transformée). La durée d’un tour complet, elle, ne se mesure pas à l’échelle d’une recherche scolaire.", {});
  }
]), ["Vérifiable à l’école signifie observable sur des échantillons ou des données accessibles.", "Une question immense n’est pas une question de recherche scolaire."]);
E("s7f-u4-cycle-path", 4, ["SC7.12.4"], 2, "var", varset([
  function () {
    var q = mcq("L’étude du cycle soulève cette question : « Que doit subir une roche ignée pour devenir sédimentaire? » Quelle réponse le schéma appuie-t-il?", "Elle doit être altérée et érodée en sédiments, qui seront ensuite compactés et cimentés en roche sédimentaire au fil du temps géologique", ["Elle doit fondre en magma, puis refroidir lentement sous la surface pour devenir une roche sédimentaire aux couches bien visibles", "Elle doit être chauffée et pressée sans fondre, ce qui la transforme directement en roche sédimentaire en couches minérales", "Elle doit être enfouie et attendre, sans aucun changement, jusqu’à ce que son nom devienne sédimentaire dans les classifications"], "Le schéma ne montre aucune flèche directe de l’ignée à la sédimentaire : le trajet passe par les sédiments (altération et érosion), puis par la compaction et la cimentation.", {}); q.figure = s7fRockCycleSVG(); return q;
  }
]), ["Suis les flèches : le trajet passe obligatoirement par les sédiments.", "Une question née du cycle se répond par le cycle."]);

/* ---------- SC7.12.5 Procedures controlant les variables ---------- */
E("s7f-u4-fizz-variables", 4, ["SC7.12.5"], 1, "var", varset([
  function () {
    return mcq("Une équipe compare la vitesse d’effervescence de trois minéraux dans l’acide. Pour que la comparaison soit juste, que doit-elle garder constant?", "La quantité et la concentration de l’acide, la grosseur des échantillons et la durée d’observation de chaque essai effectué en classe", ["La vitesse d’effervescence de chaque minéral, la quantité d’acide et la grosseur des échantillons utilisés pendant les essais", "La quantité d’acide, la concentration de l’acide et la vitesse d’effervescence attendue de chaque minéral testé en classe", "La grosseur des échantillons, la durée d’observation et le nom des minéraux choisis par l’équipe pour ses trois essais"], "Un test juste garde constants l’acide (quantité et concentration), la taille des échantillons et la durée : seule la sorte de minéral varie, et l’effervescence est le résultat mesuré.", {});
  }
]), ["Ce qui varie : le minéral. Ce qui se mesure : l’effervescence. Tout le reste se fige.", "Le résultat ne peut pas être une constante."]);
E("s7f-u4-fair-test-design", 4, ["SC7.12.5"], 2, "var", varset([
  function () {
    return mcq("Pour répondre à la question pratique « Quel échantillon de sol laisse passer l’eau le plus vite? », quelle organisation contrôle correctement les variables?", "Des volumes égaux de chaque sol dans des entonnoirs identiques, le même volume d’eau versé de la même façon, et le temps de drainage mesuré pour chacun des échantillons testés", ["Des volumes différents de chaque sol dans des entonnoirs variés, des volumes d’eau choisis au hasard, et le temps estimé de mémoire à la fin de la journée de laboratoire", "Un seul échantillon de sol testé trois fois, comparé au souvenir d’autres sols testés le mois précédent dans un autre local de l’école par une autre équipe", "Des volumes égaux de chaque sol, mais l’eau chaude pour l’un et l’eau froide pour l’autre, avec des entonnoirs de tailles différentes pour chacun des deux sols"], "Même volume de sol, même entonnoir, même eau, même geste : seul le sol change, donc la différence de drainage lui est attribuable.", {});
  }
]), ["La question pratique exige la même rigueur qu’une expérience de laboratoire.", "Chaque « même » nommé est une variable contrôlée."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The stem names every element of the design (hypothesis, independent and dependent variables with their measure, constants, decision rule). Design test.
// LEVELBASIS: s7f-u4-cr-design-investigation=assemble a fair test design from named elements (SC7.12.5)
E("s7f-u4-cr-design-investigation", 4, ["SC7.12.5"], 2, "var", varset([
  function () {
    return textq("Une question pratique se pose : « Les éclats de calcaire se dissolvent-ils plus vite dans une eau de pluie acide quand ils sont petits ou quand ils sont gros? » Conçois une recherche complète pour y répondre : (a) l’hypothèse, (b) la variable indépendante, (c) la variable dépendante et son mode de mesure, (d) deux variables constantes et (e) la règle de décision. (4 points)", ["une hypothèse vérifiable (par exemple les petits éclats se dissolvent plus vite, car ils offrent plus de surface à l’acide)", "variable indépendante : la grosseur des éclats de calcaire", "variable dépendante : la perte de masse des éclats après un temps fixe, mesurée à la balance", "deux constantes (même masse de départ, même eau acide, même volume, même durée, même température)", "une règle de décision (comparer les pertes de masse moyennes des deux groupes)"], "<b>Réponse modèle :</b> (a) Hypothèse : les petits éclats se dissolvent plus vite que les gros, car, à masse égale, ils présentent une plus grande surface totale au contact de l’acide. (b) Variable indépendante : la grosseur des éclats (petits contre gros). (c) Variable dépendante : la perte de masse après 30 minutes dans l’eau acide, mesurée à la balance au dixième de gramme, les éclats étant séchés de la même façon avant chaque pesée. (d) Constantes : la même masse totale de calcaire par bécher, le même volume et la même concentration d’eau acide, la même durée et la même température. (e) Décision : je compare la perte de masse moyenne des deux groupes; si les petits éclats perdent nettement plus de masse, les données appuient l’hypothèse.<br><br><b>Points d’attribution :</b> 1 point pour une hypothèse vérifiable avec sa raison. 1 point pour la variable indépendante et la variable dépendante avec son mode de mesure. 1 point pour deux constantes pertinentes. 1 point pour une règle de décision fondée sur la comparaison.", {});
  }
]), ["Cinq morceaux : hypothèse, variable variée, variable mesurée, constantes, décision.", "À masse égale, la surface totale est le cœur de l’hypothèse."]);

/* ---------- SC7.12.6 Instruments de collecte de donnees ---------- */
E("s7f-u4-instrument-read", 4, ["SC7.12.6"], 1, "var", varset([
  function () {
    return mcq("Pour mesurer la masse d’un échantillon de minéral au dixième de gramme près, quel instrument et quel geste donnent une donnée exacte?", "Une balance électronique remise à zéro avec le récipient vide dessus, puis l’échantillon posé doucement au centre du plateau de la balance", ["Une balance électronique utilisée sans remise à zéro, l’échantillon posé sur le bord du plateau pendant que la balance bouge encore", "Un cylindre gradué rempli d’eau, en lisant la hausse du niveau depuis le dessus du cylindre tenu à bout de bras par un coéquipier", "Une règle graduée, en comparant la longueur de l’échantillon à celle d’échantillons de masse connue rangés dans la même boîte"], "La tare (remise à zéro avec le récipient) et un plateau stable donnent la masse nette exacte de l’échantillon.", {});
  }
]), ["Exactitude égale bon instrument plus bon geste plus consignation.", "La tare élimine la masse du récipient de la lecture."]);
E("s7f-u4-instrument-choose", 4, ["SC7.12.6"], 1, "var", varset([
  function () {
    return mcq("Pour recueillir la donnée « densité relative » d’un minéral en le pesant dans l’air puis dans l’eau, quel instrument est indispensable aux deux pesées?", "Une balance précise, utilisée de façon identique pour la pesée dans l’air et pour la pesée dans l’eau du même échantillon de minéral", ["Un thermomètre précis, utilisé de façon identique pour la pesée dans l’air et pour la pesée dans l’eau du même échantillon", "Un aimant puissant, utilisé de façon identique pour la pesée dans l’air et pour la pesée dans l’eau du même échantillon de minéral", "Une loupe éclairante, utilisée de façon identique pour la pesée dans l’air et pour la pesée dans l’eau du même échantillon"], "La densité relative compare deux masses du même échantillon (dans l’air, puis suspendu dans l’eau) : la balance est l’instrument des deux mesures.", {});
  }
]), ["La donnée demandée est un rapport de masses : l’instrument suit.", "Deux pesées, un seul instrument, un même échantillon."]);

/* ---------- SC7.12.7 Compiler et afficher les donnees en tableaux ---------- */
E("s7f-u4-table-build", 4, ["SC7.12.7"], 1, "var", varset([
  function () {
    return mcq("Une équipe a mesuré la dureté, la trace et la masse de cinq minéraux. Quel affichage compile correctement ces données?", "Un tableau avec un titre, une ligne par minéral et une colonne par propriété mesurée, avec les unités quand elles s’appliquent aux données recueillies", ["Un tableau avec un titre, une ligne par membre de l’équipe et une colonne par propriété préférée, avec les unités quand elles s’appliquent aux données", "Un paragraphe par minéral qui raconte les mesures dans des phrases, sans colonnes pour comparer les propriétés entre les minéraux de l’ensemble", "Une liste des masses seulement, car la dureté et la trace ne peuvent pas figurer dans le même affichage que les données numériques recueillies"], "Compiler, c’est croiser les spécimens et les propriétés dans un tableau étiqueté : chaque minéral y a sa ligne et chaque propriété sa colonne.", {});
  }
]), ["Lignes égale spécimens; colonnes égale propriétés.", "Un tableau sert à comparer : il faut les deux dimensions."]);
E("s7f-u4-table-read", 4, ["SC7.12.7"], 2, "var", varset([
  function () {
    return mcq("Dans un tableau de résultats, la colonne « Dureté (Mohs) » donne : quartz 7, calcite 3, talc 1, feldspath 6, gypse 2. Quel minéral du tableau raye tous les autres?", "Le quartz, dont la dureté de 7 est la plus élevée des cinq minéraux consignés dans le tableau des résultats de l’équipe", ["Le feldspath, dont la dureté de 6 est la plus élevée des cinq minéraux consignés dans le tableau des résultats de l’équipe", "La calcite, dont la dureté de 3 est la plus élevée des cinq minéraux consignés dans le tableau des résultats de l’équipe", "Le talc, dont la dureté de 1 est la plus élevée des cinq minéraux consignés dans le tableau des résultats de l’équipe"], "Un minéral raye ceux qui sont moins durs que lui : avec 7, le quartz dépasse le feldspath (6), la calcite (3), le gypse (2) et le talc (1).", {});
  }
]), ["Lire un tableau, c’est comparer une colonne entière.", "Le plus dur raye tous les moins durs."]);
E("s7f-u4-cr-table-display", 4, ["SC7.12.7"], 2, "var", varset([
  function () {
    return textq("Voici des données brutes recueillies en désordre : magnétite, trace noire, dureté 6, attirée par l’aimant; talc, trace blanche, dureté 1, toucher savonneux; quartz, trace blanche, dureté 7, éclat vitreux. (a) Présente ces données dans un tableau organisé. (b) Dis quelle colonne du tableau permet de repérer immédiatement le minéral magnétique. (2 points)", ["un tableau avec titre, une ligne par minéral et des colonnes pour la trace, la dureté et le caractère spécial", "la colonne du caractère spécial (ou du magnétisme), où la mention « attirée par l’aimant » n’apparaît que pour la magnétite"], "<b>Réponse modèle :</b> (a) Tableau intitulé « Propriétés de trois minéraux » : colonnes Minéral, Trace, Dureté (Mohs), Caractère spécial. Lignes : Magnétite, noire, 6, attirée par l’aimant; Talc, blanche, 1, toucher savonneux; Quartz, blanche, 7, éclat vitreux. (b) La colonne « Caractère spécial » permet de repérer immédiatement la magnétite : c’est la seule ligne qui y mentionne l’attraction par l’aimant.<br><br><b>Points d’attribution :</b> 1 point pour un tableau organisé avec titre et en-têtes, toutes les données placées. 1 point pour la colonne correctement identifiée avec sa raison.", {});
  }
]), ["Le tableau d’abord : les données brutes deviennent des lignes et des colonnes.", "La bonne colonne est celle où le caractère cherché n’apparaît qu’une fois."]);

/* ---------- SC7.12.8 Regularites et tendances dans les donnees ---------- */
E("s7f-u4-pattern-drainage", 4, ["SC7.12.8"], 2, "var", varset([
  function () {
    var q = mcq("Les temps de drainage de 25 mL d’eau sont : gravier sableux 10 s, loam 45 s, argile 150 s. Quelle relation entre les variables ces données montrent-elles?", "Plus les particules du sol sont fines, plus le drainage est lent : la grosseur des particules et la vitesse de drainage varient en sens opposés", ["Plus les particules du sol sont fines, plus le drainage est rapide : la grosseur des particules et la vitesse de drainage varient dans le même sens", "La grosseur des particules n’a aucun lien avec le drainage : les trois temps sont trop rapprochés pour montrer une relation quelconque", "Le drainage dépend seulement de la couleur du sol : les sols pâles drainent vite et les sols foncés drainent lentement à tout coup"], "Les données ordonnent les sols de la texture grossière (rapide) à la texture fine (lente) : c’est une relation claire entre la grosseur des particules et la vitesse de drainage.", {}); q.figure = s7fDrainSVG([{name: 'Gravier sableux', secs: 10}, {name: 'Loam', secs: 45}, {name: 'Argile', secs: 150}]); return q;
  }
]), ["Ordonne les données, puis décris le sens de la variation.", "Une tendance régulière dans des données ordonnées est une relation."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A taught relationship (fine texture, slow drainage) read off ten concordant sites and applied to a new site of the same region. Level 2 boundary.
// LEVELBASIS: s7f-u4-pattern-infer=apply an observed pattern to a new case (SC7.12.8)
E("s7f-u4-pattern-infer", 4, ["SC7.12.8"], 2, "var", varset([
  function () {
    return mcq("Sur dix sites d’une région, les sols sableux sont toujours secs deux jours après la pluie, les loams sont humides et les argiles sont encore détrempées. Quelle inférence ces régularités autorisent-elles pour un nouveau site argileux de la même région?", "On peut inférer qu’il restera détrempé plusieurs jours après la pluie, car la relation entre texture fine et drainage lent s’est répétée sur tous les sites observés", ["On peut inférer qu’il séchera en quelques heures, car chaque nouveau site se comporte toujours à l’inverse des sites déjà observés dans la région", "On ne peut rien inférer du tout, car une régularité observée sur dix sites ne dit jamais rien sur un onzième site de la même région étudiée", "On peut inférer qu’il deviendra sableux après la pluie, car les sols changent de texture chaque fois qu’ils sont détrempés par la pluie"], "Inférer, c’est appliquer une régularité établie à un cas nouveau comparable : dix sites concordants autorisent la prévision pour le onzième, sans la garantir absolument.", {});
  }
]), ["Une inférence étend une régularité à un cas semblable nouveau.", "Dix cas concordants pèsent plus qu’un seul cas isolé."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A measurement pattern described (hardness near-constant for one mineral) and its break interpreted through the taught characteristic property account, with the standard retest checks. Makeup divergence from the English counterpart at the same level: the English item explained drainage times through particle spaces. Level 2 boundary.
// LEVELBASIS: s7f-u4-cr-pattern=describe a measurement pattern and interpret its break (SC7.12.8)
E("s7f-u4-cr-pattern", 4, ["SC7.12.8"], 2, "var", varset([
  function () {
    return textq("Une équipe a mesuré la dureté de huit échantillons d’un même minéral provenant de huit carrières : 6, 6, 5,5, 6, 6, 5,5, 6 (échelle de Mohs). (a) Décris la régularité que montrent ces données. (b) Un neuvième échantillon du même minéral donne 3. Explique ce que cette valeur suggère et ce que l’équipe devrait vérifier. (3 points)", ["la régularité : la dureté est presque constante (5,5 à 6) pour ce minéral, d’une carrière à l’autre", "la valeur 3 rompt la régularité : elle suggère un autre minéral ou une erreur de test", "les vérifications : refaire le test, vérifier l’identification par d’autres propriétés (trace, clivage)"], "<b>Réponse modèle :</b> (a) Régularité : les huit mesures se tiennent entre 5,5 et 6, avec une valeur dominante de 6. La dureté de ce minéral est donc pratiquement constante, quel que soit le lieu d’origine de l’échantillon : c’est une propriété caractéristique du minéral. (b) La valeur 3 rompt complètement la régularité. Elle suggère que le neuvième échantillon n’est pas le même minéral, ou que le test a été mal fait (par exemple une surface altérée). L’équipe devrait refaire le test de dureté sur une surface fraîche et vérifier l’identité de l’échantillon par d’autres propriétés, comme la trace et le clivage, avant de l’ajouter aux données.<br><br><b>Points d’attribution :</b> 1 point pour la régularité décrite avec les valeurs. 1 point pour l’interprétation de la valeur 3 comme rupture significative. 1 point pour les vérifications proposées.", {});
  }
]), ["Une régularité se décrit par l’étendue et la valeur dominante.", "Une valeur qui rompt une régularité forte demande une explication, pas un rejet silencieux."]);

/* ---------- SC7.12.9 Conclusions fondees sur les donnees ---------- */
E("s7f-u4-conclusion-state", 4, ["SC7.12.9"], 2, "var", varset([
  function () {
    return mcq("Idée de départ : « Le sol le plus foncé draine le plus vite. » Les mesures donnent : sol foncé (riche en matière organique) 90 s, sol pâle sableux 12 s, sol rouge loameux 40 s. Quelle conclusion les données imposent-elles?", "Les données réfutent l’idée de départ : le sol pâle sableux draine le plus vite, et le sol foncé est le plus lent des trois sols mesurés par l’équipe", ["Les données appuient l’idée de départ : le sol foncé draine le plus vite, et le sol pâle est le plus lent des trois sols mesurés par l’équipe", "Les données ne permettent aucune conclusion, car les trois temps de drainage sont trop différents les uns des autres pour être comparés", "Les données appuient l’idée contraire : la couleur détermine toujours le drainage, et les sols foncés drainent toujours plus vite que les pâles"], "La conclusion suit les nombres : 12 s pour le sableux pâle contre 90 s pour le foncé. L’idée de départ est réfutée; c’est la texture, pas la couleur, qui gouverne le drainage.", {});
  }
]), ["La conclusion lit les données, pas l’idée de départ.", "Le plus petit temps gagne le drainage."]);
E("s7f-u4-conclusion-refute", 4, ["SC7.12.9"], 2, "var", varset([
  function () {
    return mcq("Idée de départ : « Tous les minéraux jaunes sont de l’or. » Un échantillon jaune laisse une trace noir verdâtre et se brise en éclats sous le marteau. Quelle conclusion correcte tire-t-on de ces données?", "Les données réfutent l’idée pour cet échantillon : sa trace sombre et sa fragilité montrent qu’il s’agit de pyrite, et non d’or malléable à trace jaune", ["Les données appuient l’idée pour cet échantillon : sa couleur jaune suffit à prouver qu’il s’agit d’or véritable et précieux", "Les données ne disent rien, car la trace et la fragilité ne sont pas des propriétés reconnues des minéraux en géologie", "Les données prouvent que l’or laisse une trace noir verdâtre, car cet échantillon jaune est certainement de l’or véritable"], "La trace et le comportement sous le marteau contredisent l’identification à l’or : la conclusion réfute l’idée de départ pour cet échantillon, qui est de la pyrite.", {});
  }
]), ["Deux propriétés mesurées valent mieux qu’une couleur observée.", "Réfuter une idée par des données est une conclusion complète."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. A conclusion and its limit read directly off three mass losses measured against a stated claim, the single-trial limit included. Level 2 boundary.
// LEVELBASIS: s7f-u4-cr-conclusion=state a conclusion and its limit from given results (SC7.12.9)
E("s7f-u4-cr-conclusion", 4, ["SC7.12.9"], 2, "var", varset([
  function () {
    return textq("Idée de départ d’une équipe : « L’eau acide dissout le calcaire deux fois plus vite que l’eau pure. » Résultats après 24 heures : perte de masse dans l’eau pure, 0,2 g; dans l’eau acide faible, 0,5 g; dans l’eau acide forte, 1,1 g. Énonce une conclusion complète qui dit ce que les données appuient, ce qu’elles ne permettent pas d’affirmer, et pourquoi. (3 points)", ["les données appuient l’effet de l’acide : la perte augmente avec l’acidité (0,2, puis 0,5, puis 1,1 g)", "le « deux fois plus vite » exact n’est pas établi : l’acide faible donne 2,5 fois la perte de l’eau pure, et un seul essai par condition ne suffit pas à fixer un rapport exact", "la conclusion doit rester proportionnée aux données (un essai par condition, une seule durée)"], "<b>Réponse modèle :</b> Ce que les données appuient : l’acide accélère nettement la dissolution du calcaire. La perte de masse passe de 0,2 g dans l’eau pure à 0,5 g dans l’eau acide faible et à 1,1 g dans l’eau acide forte : plus l’eau est acide, plus la dissolution est rapide. Ce que les données ne permettent pas d’affirmer : le rapport exact de « deux fois plus vite ». L’acide faible donne environ 2,5 fois la perte de l’eau pure, et chaque condition n’a été essayée qu’une fois pendant une seule durée de 24 heures : un rapport précis exigerait des essais répétés. La conclusion honnête est donc : l’effet de l’acide est réel et croissant, mais son ampleur exacte reste à mesurer.<br><br><b>Points d’attribution :</b> 1 point pour la partie appuyée, avec les valeurs. 1 point pour la limite identifiée (le rapport exact non établi). 1 point pour la raison de la limite (essais uniques, une seule durée).", {});
  }
]), ["Appuyé, non établi, et pourquoi : les trois morceaux d’une conclusion complète.", "Un seul essai par condition ne fixe pas un rapport exact."]);

/* Exclusion de la composition : la question de conception de recherche
   ci-dessous porte noCompose et reste disponible dans les tirages de
   pratique et les choix explicites de l'enseignant, mais elle est exclue
   des examens composes. */
var NO_COMPOSE_U4 = { "s7f-u4-cr-design-investigation": true };
BANK.forEach(function (e) { if (NO_COMPOSE_U4[e.id]) { e.noCompose = true; } });



/* Ajouts de l'allongement (20 nov. 2026) : SR sur SC7.10.6, SC7.10.7,
   SC7.10.9, et une entrée CR de 2 points sur SC7.10.9. Marqué pour
   la révision SME. */

E("s7f-u4-montagne-scenario", 4, ["SC7.10.6"], 2, "var", varset([
  function () {
    return mcq("Les rochers d'une falaise le long de la côte se fendent un peu plus chaque hiver : l'eau entre dans les fissures, gèle la nuit et dégèle le jour. Quel processus est à l'œuvre?",
      "La météorisation physique par le gel et le dégel : l'eau gelée prend de l'expansion et élargit les fissures",
      ["La météorisation chimique par l'eau : l'eau de mer dissout complètement tous les minéraux de la falaise chaque nuit pendant la marée haute", "L'érosion par le vent marin : le vent des tempêtes arrache directement les gros rochers de la falaise et les emporte au loin pendant tout l'hiver", "Le dépôt : les sédiments s'accumulent dans les fissures et poussent les rochers vers la mer"],
      "L'eau qui gèle prend de l'expansion et force les fissures : météorisation physique (gel-dégel). <b>La météorisation physique par le gel et le dégel</b>.", {});
  },
  function () {
    return mcq("Les racines d'un arbre qui pousse sur un affleurement rocheux écartent lentement les plaques de roche les unes des autres. Quel processus est à l'œuvre?",
      "La météorisation physique (biologique) : la croissance des racines exerce une force qui fend la roche",
      ["La météorisation chimique par les racines : les racines de l'arbre dissolvent complètement la roche dure avec leurs acides puissants en une seule année de croissance", "L'érosion par les racines : les racines de l'arbre transportent lentement les morceaux de roche loin de l'affleurement rocheux, jusqu'à la vallée située en contrebas", "Le dépôt : les racines déposent de nouvelles couches de roche autour de l'affleurement"],
      "Une force vivante qui fend la roche sans la dissoudre : météorisation physique par les racines. <b>La météorisation physique (biologique)</b>.", {});
  },
  function () {
    return mcq("Sur un vieux bâtiment, la pierre calcaire près des gouttières est devenue molle et poudreuse après des décennies de pluies acides. Quel processus est à l'œuvre?",
      "La météorisation chimique : l'acide des pluies réagit avec le calcaire et le désagrège",
      ["La météorisation physique par le gel et le dégel : l'eau entrée dans la pierre du bâtiment a gelé pendant les nuits froides et l'a fait éclater en morceaux avec le temps", "L'érosion éolienne prolongée : le vent chargé de sable a poli la surface de la pierre calcaire pendant des décennies jusqu'à la rendre molle et poudreuse au toucher", "Le dépôt chimique : les pluies ont déposé une couche de poudre sur la pierre dure"],
      "Une réaction acide qui désagrège le minéral : météorisation chimique. <b>La météorisation chimique</b>.", {});
  },
  function () {
    return mcq("Un ruisseau de montagne transporte des cailloux qui deviennent de plus en plus ronds et lisses d'année en année. Quel processus arrondit ces cailloux?",
      "La météorisation physique par abrasion : les cailloux se frottent et s'usent pendant leur transport",
      ["La météorisation chimique par l'eau : l'eau froide du ruisseau de montagne dissout chimiquement les coins pointus des cailloux, un peu plus chaque année de transport", "Le dépôt de sédiments : le ruisseau en mouvement dépose lentement une couche lisse et polie sur la surface de chaque caillou qu'il transporte dans son lit", "L'érosion glaciaire : les glaciers ont arrondi les cailloux avant de les laisser dans le ruisseau"],
      "Le frottement répété pendant le transport use et arrondit les cailloux : abrasion, une météorisation physique. <b>La météorisation physique par abrasion</b>.", {});
  }
]), ["La roche est-elle brisée par une force ou dissoute par une réaction?", "Gel, racines et frottement sont physiques; les acides sont chimiques."]);

E("s7f-u4-ordre-evenements", 4, ["SC7.10.7"], 2, "var", varset([
  function () { return s7fOrderQ("la formation d'une chaîne de montagnes sédimentaires plissées", ["une épaisse couche de sédiments se dépose au fond d'une mer ancienne", "les couches sont enfouies et durcissent en roche sédimentaire", "des forces internes plissent et soulèvent les couches", "l'érosion découpe des vallées dans les couches soulevées"]); },
  function () { return s7fOrderQ("l'effondrement d'un bloc de falaise par le gel", ["une fissure s'ouvre dans une pente rocheuse", "l'eau s'infiltre dans la fissure et gèle pendant la nuit", "la glace force la fissure à s'élargir un peu plus", "un bloc de roche finit par se détacher et tombe au pied de la pente"]); },
  function () { return s7fOrderQ("l'histoire d'une vallée glaciaire après le retrait des glaces", ["un glacier avance en raclant le fond d'une vallée", "le glacier dépose ses débris en une longue crête de moraine", "le glacier se retire et un lac se forme derrière la moraine", "des sédiments comblent lentement le lac au fil des siècles"]); }
]), ["Trouve l'événement qui doit arriver en premier : rien d'autre n'est possible avant.", "Enchaîne ensuite : chaque étape rend la suivante possible."]);

function s7fOrderQ(ctx, steps) {
  var rot = ri(0, 3);
  var listed = steps.slice(rot).concat(steps.slice(0, rot));
  var correctStr = "C'est « " + steps[1] + " » qui arrive en deuxième dans l'histoire complète";
  var wrongs = [steps[0], steps[2], steps[3]].map(function (x) {
    return "C'est « " + x + " » qui arrive en deuxième dans l'histoire complète";
  });
  return mcq("Voici quatre événements de " + ctx + ", présentés dans le désordre : (1) " + listed[0] + " ; (2) " + listed[1] + " ; (3) " + listed[2] + " ; (4) " + listed[3] + ". Lequel arrive EN DEUXIÈME dans l'ordre réel?",
    correctStr, wrongs,
    "Ordre correct : (1) " + steps[0] + " ; (2) " + steps[1] + " ; (3) " + steps[2] + " ; (4) " + steps[3] + ". Le deuxième événement est donc <b>« " + steps[1] + " »</b>.", { rot: rot });
}

E("s7f-u4-sol-texture-test", 4, ["SC7.10.9"], 2, "var", varset([
  function () {
    return mcq("Une élève frotte un échantillon de sol humide entre ses doigts : il est granuleux et ne colle pas du tout. Que peut-elle conclure sur sa texture?",
      "Le sol est riche en sable : les particules grossières donnent cette sensation granuleuse et non collante",
      ["Le sol est très riche en argile fine : les sols argileux humides sont toujours granuleux, rugueux et complètement secs au toucher entre les doigts d'un élève", "Le sol est très riche en limon fin : les sols limoneux humides se reconnaissent facilement à leurs gros grains rugueux et durs qu'on sent entre les doigts", "Le sol est de l'humus pur : l'humus se reconnaît à ses grains de sable bien visibles"],
      "Granuleux et non collant au test des doigts = particules grossières, donc sol sableux. <b>Le sol est riche en sable</b>.", {});
  },
  function () {
    return mcq("Un élève roule un échantillon de sol humide entre ses paumes : il forme facilement un long « serpent » flexible qui ne casse pas. Que peut-il conclure sur sa texture?",
      "Le sol est riche en argile : les particules très fines et collantes permettent de former un serpent flexible",
      ["Le sol est très riche en sable grossier : les sols sableux humides forment toujours les serpents de sol les plus longs, les plus flexibles et les plus résistants", "Le sol est très riche en gravier grossier : les gros fragments de roche contenus dans le sol roulent facilement entre les paumes humides de l'élève pendant le test", "Le sol est sec et poudreux : seuls les sols secs peuvent être roulés de cette façon"],
      "Un serpent flexible qui tient = particules fines et plastiques, donc sol argileux. <b>Le sol est riche en argile</b>.", {});
  },
  function () {
    return mcq("Une élève frotte un échantillon de sol humide : il est doux et soyeux comme de la farine, légèrement collant, et il tache les doigts. Que peut-elle conclure sur sa texture?",
      "Le sol est riche en limon : les particules de taille moyenne donnent cette sensation douce et soyeuse",
      ["Le sol est très riche en sable fin : les sols sableux humides sont toujours parfaitement doux et soyeux au toucher, exactement comme de la farine tamisée", "Le sol est formé d'argile complètement pure : l'argile pure et sèche a exactement la texture douce et soyeuse de la farine tamisée quand on la frotte", "Le sol est du gravier fin : le gravier tache les doigts d'une poudre soyeuse au frottement"],
      "Doux, soyeux, légèrement collant : ce sont les particules moyennes du limon. <b>Le sol est riche en limon</b>.", {});
  },
  function () {
    return mcq("Dans un bocal d'eau secoué puis laissé au repos, un sol forme trois couches : une couche grossière au fond en quelques secondes, une couche moyenne en quelques minutes, et l'eau reste trouble pendant des heures. Que montre la couche qui trouble l'eau si longtemps?",
      "L'argile : ses particules extrêmement fines restent en suspension très longtemps avant de se déposer",
      ["Le sable grossier du fond : ses grosses et lourdes particules restent en suspension dans l'eau du bocal plus longtemps que toutes les autres particules du sol", "Le gravier grossier de l'échantillon : ses gros fragments de roche restent suspendus dans l'eau trouble du bocal pendant des heures entières avant de se déposer", "Le limon : ses particules moyennes sont les dernières à se déposer dans le bocal"],
      "Plus les particules sont fines, plus elles mettent de temps à se déposer : la trouble persistant vient de l'argile. <b>L'argile : ses particules extrêmement fines restent en suspension très longtemps</b>.", {});
  }
]), ["Granuleux = sable; soyeux = limon; collant et modelable = argile.", "Dans le bocal, les particules les plus fines se déposent en dernier."]);

E("s7f-u4-cr-sol-choix", 4, ["SC7.10.9"], 2, "var", varset([
  function () {
    return textq("Un jardinier compare deux sols pour un potager de légumes racines (carottes) : le sol A est sableux et se draine en quelques minutes après la pluie; le sol B est un loam équilibré qui reste humide une journée sans être détrempé. Choisis le meilleur sol pour les carottes et justifie ton choix par DEUX propriétés liées à sa texture. (2 points)",
      ["Le loam équilibré est le meilleur choix pour les carottes."],
      "Points de notation (2) : 1 point pour le bon choix (le loam B). 1 point pour deux propriétés à l'appui liées à la texture (le loam garde l'eau assez longtemps pour les racines sans rester détrempé; sa texture meuble laisse les racines droites s'allonger, contrairement au sable qui se draine trop vite et appauvrit les plantes). Réponse modèle : Le loam garde l'humidité une journée entière et reste assez meuble pour que les carottes poussent droites. <b>Le sol sableux se draine en quelques minutes et laisserait les racines au sec</b>.", {});
  },
  function () {
    return textq("Une pépinière compare deux sols pour des semis en pots qui doivent rester uniformément humides : le sol A est très argileux et devient dur et craquelé en séchant; le sol B est un loam riche en matière organique. Choisis le meilleur sol pour les semis et justifie ton choix par DEUX propriétés liées à sa texture. (2 points)",
      ["Le loam riche en matière organique est le meilleur choix pour les semis."],
      "Points de notation (2) : 1 point pour le bon choix (le loam B). 1 point pour deux propriétés à l'appui liées à la texture (le loam reste humide de façon uniforme sans se compacter; sa texture fine mais meuble laisse passer les jeunes racines et l'air, contrairement à l'argile qui durcit et craquelle en séchant). Réponse modèle : Le loam garde une humidité uniforme et ne se compacte pas, donc les racines délicates des semis peuvent s'y développer. <b>L'argile pure devient dure et craquelée en séchant, ce qui étouffe les semis</b>.", {});
  },
  function () {
    return textq("Un paysagiste compare deux sols pour un terrain de jeux qui doit rester ferme et sec après la pluie : le sol A est argileux et reste boueux pendant des jours; le sol B est sableux et se draine en moins d'une heure. Choisis le meilleur sol pour le terrain de jeux et justifie ton choix par DEUX propriétés liées à sa texture. (2 points)",
      ["Le sol sableux est le meilleur choix pour le terrain de jeux."],
      "Points de notation (2) : 1 point pour le bon choix (le sable B). 1 point pour deux propriétés à l'appui liées à la texture (les grosses particules du sable laissent l'eau s'écouler vite, donc la surface redevient ferme et sèche rapidement; le sable ne devient pas collant ni boueux comme l'argile). Réponse modèle : Le sable se draine en moins d'une heure et sa surface redevient ferme après la pluie. <b>L'argile resterait boueuse et collante pendant des jours, impropre au jeu</b>.", {});
  }
]), ["Associe le sol à l'usage : drainage, rétention d'eau et fermeté suivent la texture.", "Donne deux raisons liées à la texture, pas une simple préférence."]);

/* CR denomination tranche additions (Nov 20, 2026): written
   entries closing the exact CR denomination gaps named in
   CR-Denomination-Gap-2026-11-20.md: s7f-u4-cr-mineral-identifier closes Unit 4 Test
   1 (4 marks, Level 2); s7f-u4-cr-sol-formation closes Unit 4 Test
   3 (3 marks, Level 2). SME-flagged for the
   specialist pass. */
E("s7f-u4-cr-mineral-identifier", 4, ["SC7.10.1"], 2, "var", varset([
  function () {
    return textq("Deux échantillons inconnus doivent être départagés entre la calcite et le quartz. Voici leurs résultats. Échantillon A : dureté 3, car une pièce de cuivre le raye; trace blanche; éclat vitreux; une goutte d’acide dilué produit des bulles à sa surface (effervescence). Échantillon B : dureté 7, car il raye le verre et l’acier ne le raye pas; trace blanche; éclat vitreux; l’acide dilué ne produit aucun effet. (a) Identifie l’échantillon A. (1 point) (b) Identifie l’échantillon B. (1 point) (c) Justifie chaque identification par deux résultats de tests. (2 points) (4 points)",
      ["l’échantillon A est la calcite : dureté 3 et effervescence avec l’acide dilué", "l’échantillon B est le quartz : dureté 7 et aucun effet de l’acide dilué"],
      "<b>Réponse modèle :</b> (a) L’échantillon A est la calcite. (b) L’échantillon B est le quartz. (c) Justification de A : sa dureté de 3 correspond à la calcite, et surtout, l’acide dilué produit une effervescence à sa surface, réaction caractéristique de la calcite; le quartz ne réagit pas ainsi. Justification de B : sa dureté de 7, qui lui permet de rayer le verre, correspond au quartz, beaucoup plus dur que la calcite; et l’absence totale d’effet de l’acide confirme qu’il ne s’agit pas de la calcite.<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A identifié comme la calcite. 1 point pour l’échantillon B identifié comme le quartz. 1 point pour la justification de A par deux résultats (dureté 3 et effervescence à l’acide). 1 point pour la justification de B par deux résultats (dureté 7 et absence d’effet de l’acide).", {});
  },
  function () {
    return textq("Deux échantillons inconnus doivent être départagés entre l’hématite et la magnétite. Voici leurs résultats. Échantillon A : trace rouge-brun sur la porcelaine; éclat métallique terne; dureté environ 6; un aimant ne l’attire pas. Échantillon B : trace noire sur la porcelaine; éclat métallique; dureté environ 6; un aimant l’attire fortement. (a) Identifie l’échantillon A. (1 point) (b) Identifie l’échantillon B. (1 point) (c) Justifie chaque identification par deux résultats de tests. (2 points) (4 points)",
      ["l’échantillon A est l’hématite : trace rouge-brun et aucun magnétisme", "l’échantillon B est la magnétite : fortement attiré par l’aimant et trace noire"],
      "<b>Réponse modèle :</b> (a) L’échantillon A est l’hématite. (b) L’échantillon B est la magnétite. (c) Justification de A : sa trace rouge-brun est la signature de l’hématite, dont la poudre est toujours de cette couleur, et l’aimant ne l’attire pas, ce qui écarte la magnétite. Justification de B : un aimant l’attire fortement, propriété caractéristique de la magnétite, et sa trace est noire, et non rouge-brun comme celle de l’hématite. La dureté, environ 6 pour les deux, ne permet pas de les départager : ce sont la trace et le magnétisme qui décident.<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A identifié comme l’hématite. 1 point pour l’échantillon B identifié comme la magnétite. 1 point pour la justification de A par deux résultats (trace rouge-brun et absence d’attraction par l’aimant). 1 point pour la justification de B par deux résultats (forte attraction par l’aimant et trace noire).", {});
  },
  function () {
    return textq("Deux échantillons inconnus doivent être départagés entre le mica et le feldspath. Voici leurs résultats. Échantillon A : dureté environ 2,5, car une pièce de cuivre le raye facilement; éclat nacré et brillant; il se sépare en feuilles minces et souples qu’on peut peler une à une. Échantillon B : dureté 6, car l’acier le raye difficilement; trace blanche; éclat vitreux à nacré; il se brise selon deux directions de clivage presque à angle droit, sans former de feuilles souples. (a) Identifie l’échantillon A. (1 point) (b) Identifie l’échantillon B. (1 point) (c) Justifie chaque identification par deux résultats de tests. (2 points) (4 points)",
      ["l’échantillon A est le mica : feuilles minces et souples et faible dureté d’environ 2,5", "l’échantillon B est le feldspath : dureté 6 et clivage en deux directions presque à angle droit"],
      "<b>Réponse modèle :</b> (a) L’échantillon A est le mica. (b) L’échantillon B est le feldspath. (c) Justification de A : il se sépare en feuilles minces et souples, le clivage en feuilles caractéristique du mica, et sa faible dureté d’environ 2,5 confirme un minéral tendre, très différent du feldspath. Justification de B : sa dureté de 6 correspond au feldspath, et son clivage en deux directions presque à angle droit, sans feuilles souples, est l’autre caractère qui le distingue du mica.<br><br><b>Points d’attribution :</b> 1 point pour l’échantillon A identifié comme le mica. 1 point pour l’échantillon B identifié comme le feldspath. 1 point pour la justification de A par deux résultats (feuilles minces et souples et dureté d’environ 2,5). 1 point pour la justification de B par deux résultats (dureté 6 et clivage en deux directions presque à angle droit).", {});
  }
]), ["Aucun test seul ne suffit toujours : cherche les deux résultats qui tranchent entre les deux noms donnés.", "Élimine d’abord le minéral que les résultats contredisent, puis nomme celui qui reste."]);
E("s7f-u4-cr-sol-formation", 4, ["SC7.10.8", "SC7.10.9"], 2, "var", varset([
  function () {
    return textq("Sur le flanc d’une colline, le sol est mince et plein de cailloux, tandis que dans la vallée juste en dessous, le sol est profond et presque sans pierres. (a) Explique comment l’altération, l’érosion et le dépôt ont produit cette différence entre les deux sols. (2 points) (b) Dis lequel des deux sols convient le mieux à l’agriculture, et donne une raison liée à la grosseur de ses particules ou à son comportement avec l’eau. (1 point) (3 points)",
      ["sur la colline, l’altération brise la roche, mais l’érosion par la pluie et la gravité emporte les débris vers le bas à mesure, donc le sol reste mince", "dans la vallée, le dépôt accumule les débris transportés, couche après couche, donc le sol devient profond", "le sol de la vallée convient mieux à l’agriculture : ses particules plus fines et mélangées retiennent l’eau et les nutriments, et sa profondeur laisse la place aux racines"],
      "<b>Réponse modèle :</b> (a) Sur la colline, l’altération brise la roche en débris, par exemple par le gel de l’eau dans les fissures, mais l’érosion ne les laisse pas en place : la pluie et la gravité les emportent vers le bas à mesure qu’ils se forment, donc le sol de la colline reste mince et caillouteux. Dans la vallée, ces mêmes débris arrivent et s’y déposent, couche après couche, mélangés à la matière organique; le dépôt répété épaissit le sol, qui devient profond. (b) Le sol de la vallée convient mieux à l’agriculture : ses particules, plus fines et mieux mélangées que les cailloux de la colline, retiennent l’eau et les nutriments près des racines au lieu de les laisser filer, et sa profondeur donne aux racines la place de se développer.<br><br><b>Points d’attribution :</b> 1 point pour le rôle de l’altération et de l’érosion sur la colline (les débris formés sont emportés, le sol reste mince). 1 point pour le rôle du dépôt dans la vallée (les débris transportés s’accumulent, le sol devient profond). 1 point pour le sol de la vallée choisi pour l’agriculture, avec une raison liée à la grosseur des particules ou à la rétention de l’eau.", {});
  },
  function () {
    return textq("Le long d’une rivière, le sol de la rive basse est profond et riche, tandis que sur la colline voisine, le sol est mince et rocailleux. (a) Explique comment l’altération, l’érosion et le dépôt ont produit cette différence entre les deux sols. (2 points) (b) Dis lequel des deux sols convient le mieux à l’agriculture, et donne une raison liée à la grosseur de ses particules ou à son comportement avec l’eau. (1 point) (3 points)",
      ["sur la colline, l’altération brise la roche, mais l’érosion emporte les débris vers la rivière, donc le sol reste mince", "à chaque crue, la rivière dépose des sédiments fins sur la rive basse, ce qui épaissit et enrichit son sol couche après couche", "le sol de la rive convient mieux à l’agriculture : ses particules fines retiennent l’eau et les nutriments près des racines"],
      "<b>Réponse modèle :</b> (a) Sur la colline, l’altération fragmente la roche, mais la pluie entraîne les débris vers le bas par érosion, donc le sol y reste mince et rocailleux. La rivière transporte ces débris et, à chaque crue, elle déborde sur la rive basse et y dépose une couche de sédiments fins; répété pendant longtemps, ce dépôt construit un sol profond et riche en matière fine et en nutriments. (b) Le sol de la rive convient mieux à l’agriculture : ses particules fines, déposées par la rivière, retiennent l’eau et les nutriments près des racines, tandis que le sol mince et rocailleux de la colline laisse l’eau s’écouler trop vite entre ses grosses particules.<br><br><b>Points d’attribution :</b> 1 point pour le rôle de l’altération et de l’érosion sur la colline (les débris formés sont emportés, le sol reste mince). 1 point pour le rôle du dépôt sur la rive (les crues déposent des sédiments fins qui épaississent le sol). 1 point pour le sol de la rive choisi pour l’agriculture, avec une raison liée à la grosseur des particules ou à la rétention de l’eau.", {});
  },
  function () {
    return textq("Sur une pente raide et dénudée, le sol est presque absent et la roche paraît par endroits, tandis que sur le terrain plat juste au pied de la pente, le sol est épais. (a) Explique comment l’altération, l’érosion et le dépôt ont produit cette différence entre les deux sols. (2 points) (b) Dis lequel des deux sols convient le mieux à l’agriculture, et donne une raison liée à la grosseur de ses particules ou à son comportement avec l’eau. (1 point) (3 points)",
      ["sur la pente, l’altération brise la roche, mais la gravité et l’eau de ruissellement emportent aussitôt les débris vers le bas, donc aucun sol épais ne peut s’accumuler", "au pied de la pente, les débris transportés ralentissent et se déposent, couche après couche, donc le sol s’épaissit", "le sol du pied de la pente convient mieux à l’agriculture : plus profond, il retient mieux l’eau grâce à ses particules fines mélangées"],
      "<b>Réponse modèle :</b> (a) Sur la pente raide, l’altération brise la roche en débris, mais la gravité et l’eau qui ruisselle les emportent presque aussitôt vers le bas : c’est l’érosion, et elle empêche tout sol épais de s’accumuler sur la pente. Au pied de la pente, le terrain plat ralentit l’eau et les débris; ils s’y déposent, couche après couche, mélangés à la matière organique, et forment un sol épais. (b) Le sol au pied de la pente convient mieux à l’agriculture : il est profond, et ses particules fines et mélangées retiennent l’eau près des racines, tandis que la pente rocailleuse n’offre ni profondeur ni réserve d’eau aux plantes.<br><br><b>Points d’attribution :</b> 1 point pour le rôle de l’altération et de l’érosion sur la pente (les débris formés sont emportés, le sol reste presque absent). 1 point pour le rôle du dépôt au pied de la pente (les débris transportés s’accumulent, le sol devient épais). 1 point pour le sol du pied de la pente choisi pour l’agriculture, avec une raison liée à la grosseur des particules ou à la rétention de l’eau.", {});
  },
  function () {
    return textq("Sur le sommet d’une butte exposée au vent, le sol est mince et grossier, tandis que dans le creux abrité juste à côté, le sol est profond et fin. (a) Explique comment l’altération, l’érosion et le dépôt ont produit cette différence entre les deux sols. (2 points) (b) Dis lequel des deux sols convient le mieux à l’agriculture, et donne une raison liée à la grosseur de ses particules ou à son comportement avec l’eau. (1 point) (3 points)",
      ["sur le sommet, l’altération brise la roche, mais le vent et la pluie emportent les particules fines à mesure, donc il ne reste qu’un sol mince et grossier", "dans le creux abrité, les particules transportées ralentissent et se déposent, et la matière organique s’y accumule, donc le sol devient profond et fin", "le sol du creux convient mieux à l’agriculture : ses particules fines retiennent l’eau et les nutriments, contrairement au sol grossier du sommet qui se draine trop vite"],
      "<b>Réponse modèle :</b> (a) Sur le sommet exposé, l’altération fragmente la roche, mais le vent et la pluie emportent les particules fines à mesure qu’elles se forment; il ne reste sur place que les grosses particules, trop lourdes à transporter, donc le sol reste mince et grossier. Dans le creux abrité, le vent ralentit et dépose les particules fines qu’il transportait; la pluie y dépose aussi des débris, et la matière organique des plantes s’y accumule, donc le dépôt répété construit un sol profond et fin. (b) Le sol du creux convient mieux à l’agriculture : ses particules fines laissent des espaces minuscules qui retiennent l’eau et les nutriments près des racines, tandis que le sol grossier du sommet laisse l’eau filer rapidement entre ses grosses particules.<br><br><b>Points d’attribution :</b> 1 point pour le rôle de l’altération et de l’érosion sur le sommet (les particules fines formées sont emportées, le sol reste mince et grossier). 1 point pour le rôle du dépôt dans le creux (les particules transportées s’y accumulent, le sol devient profond et fin). 1 point pour le sol du creux choisi pour l’agriculture, avec une raison liée à la grosseur des particules ou à la rétention de l’eau.", {});
  }
]), ["Suis les débris : formés par l’altération, déplacés par l’érosion, accumulés par le dépôt.", "Le meilleur sol agricole est presque toujours le sol profond, aux particules fines qui retiennent l’eau."]);

/* ---------- Ajout du 21 novembre 2026 : plan de tests (decisions 9, 10, 11) ---------- */
E("s7f-u4-catastrophe-effets", 4, ["SC7.10.4"], 2, "var", varset([
  function () {
    return mcq("Un séisme sous-marin déplace soudainement le fond de l’océan au large d’une côte. Quel effet à la surface peut suivre ce séisme pour les localités côtières?", "Un tsunami : de grandes vagues soulevées par le déplacement de l’eau atteignent la côte et inondent les terres basses", ["Une éruption : de la lave soulevée par le déplacement de l’eau atteint la côte et recouvre les terres basses du rivage", "Une chute de cendres : des cendres soulevées par le déplacement de l’eau tombent sur la côte et couvrent les terres basses", "Un glissement de neige : une avalanche soulevée par le déplacement de l’eau descend sur la côte et bloque les terres basses"], "Un séisme qui déplace le fond marin déplace aussi la colonne d’eau au-dessus : l’énergie voyage en vagues qui grandissent près de la côte et peuvent inonder les terres basses. C’est un effet de surface d’un séisme sous-marin.", {});
  },
  function () {
    return mcq("Après une éruption, un vent régulier pousse le nuage de cendres volcaniques vers une ville située à 80 km du volcan, qui n’a reçu aucune lave. Quel effet de surface la ville subit-elle?", "Une chute de cendres qui couvre les toits et les récoltes, nuit à la respiration et perturbe les déplacements de la ville", ["Des secousses qui fissurent les fondations des bâtiments, nuisent aux routes et perturbent les déplacements de la ville", "Des coulées de lave qui couvrent les toits et les récoltes, brûlent les champs et perturbent les déplacements de la ville", "Une inondation côtière qui couvre les terres basses de la ville, noie les récoltes et perturbe ses déplacements quotidiens"], "Les cendres fines voyagent avec le vent bien au-delà du volcan : une ville sans lave ni secousses majeures peut quand même subir une chute de cendres, avec ses effets sur la santé, les bâtiments et le transport.", {});
  },
  function () {
    return mcq("Un séisme frappe une ville construite sur un sol meuble et saturé d’eau. En plus des secousses, le sol se comporte par endroits comme un liquide et des bâtiments s’enfoncent. Quel énoncé décrit correctement cet effet de surface?", "Le sol meuble amplifie les secousses et perd sa solidité, ce qui aggrave les dommages aux bâtiments de la ville touchée", ["Le sol meuble absorbe les secousses et garde sa solidité, ce qui réduit les dommages aux bâtiments de la ville touchée", "Le sol meuble transforme les secousses en cendres, ce qui aggrave les dommages aux bâtiments de la ville touchée ici", "Le sol meuble empêche les secousses d’atteindre la surface, ce qui annule les dommages aux bâtiments de la ville"], "Un sol meuble et gorgé d’eau amplifie le tremblement et peut perdre sa solidité pendant le séisme : les bâtiments s’enfoncent ou basculent. L’effet de surface dépend donc aussi du sol, pas seulement de la force du séisme.", {});
  },
  function () {
    return mcq("Une éruption produit une coulée de lave lente qui descend vers un village évacué depuis deux jours. Quel énoncé décrit correctement l’effet de surface de cette coulée?", "La lave brûle et ensevelit tout sur son passage, mais sa lenteur a laissé le temps d’évacuer les habitants du village", ["La lave refroidit et épargne tout sur son passage, et sa lenteur a laissé le temps d’évacuer les habitants du village", "La lave secoue et fissure tout sur son passage, mais sa lenteur a laissé le temps d’évacuer les habitants du village", "La lave inonde et noie tout sur son passage, mais sa profondeur a laissé le temps d’évacuer les habitants du village"], "Une coulée de lave détruit par brûlure et ensevelissement les bâtiments et les terres de son trajet; souvent lente, elle laisse en général le temps d’évacuer, contrairement aux secousses soudaines d’un séisme.", {});
  }
]), ["Relie chaque effet à son événement : secousses et tsunami pour le séisme; lave et cendres pour l’éruption.", "Un effet peut se produire loin de sa source : les cendres voyagent, les vagues aussi."]);

/* ============ Constructed-response marks (generated) ============ */
/* Built by assemble-bank.py from the CRMARKS manifests at the top of
   each unit file. Exam Section B draws only from these entries. */
window.__BANK_CRMARKS={"s7f-u1-biotic-abiotic-effect":3,"s7f-u1-biotic-abiotic-explore":2,"s7f-u1-boreal-effects":3,"s7f-u1-boreal-practice":2,"s7f-u1-career-scenario":3,"s7f-u1-chain-order":2,"s7f-u1-classify-set":2,"s7f-u1-classify-set-hard":2,"s7f-u1-communicate-format":2,"s7f-u1-communicate-judge":3,"s7f-u1-consumer-types":2,"s7f-u1-cr-boreal-example":3,"s7f-u1-cr-chaine-effets":3,"s7f-u1-cr-data-display":3,"s7f-u1-cr-defend-position":3,"s7f-u1-cr-design-experiment":4,"s7f-u1-cr-energy-flow":3,"s7f-u1-cr-factor-effect":2,"s7f-u1-cr-habitat-defence":3,"s7f-u1-cr-harvest-decision":3,"s7f-u1-cr-marais-changement":2,"s7f-u1-cr-recycling":2,"s7f-u1-cr-silviculture":2,"s7f-u1-cr-succession-changement":3,"s7f-u1-cr-succession-compare":2,"s7f-u1-cr-succession-signs":3,"s7f-u1-cr-succession-stages":2,"s7f-u1-cr-three-interactions":3,"s7f-u1-cr-web-change":3,"s7f-u1-cr-web-interpret":3,"s7f-u1-design-controls":3,"s7f-u1-ecosystem-infer":3,"s7f-u1-energie-reseau":3,"s7f-u1-energy-loss":2,"s7f-u1-energy-transfer":3,"s7f-u1-evaluate-next-step":4,"s7f-u1-factor-classify":2,"s7f-u1-future-predict":3,"s7f-u1-future-predict-2":4,"s7f-u1-graph-interpret":4,"s7f-u1-groups-interest":3,"s7f-u1-habitat-influences":2,"s7f-u1-habitat-tradeoffs":3,"s7f-u1-harvest-knowledge":4,"s7f-u1-instrument-choose":2,"s7f-u1-interaction-classer":3,"s7f-u1-interaction-classify":2,"s7f-u1-interaction-precise":3,"s7f-u1-key-choose":3,"s7f-u1-key-work":3,"s7f-u1-key-work-2":3,"s7f-u1-niche-reason":3,"s7f-u1-nutrient-cycle":2,"s7f-u1-organization-set":3,"s7f-u1-pond-interactions":3,"s7f-u1-pyramide-calcul":3,"s7f-u1-record-format":3,"s7f-u1-record-plan":4,"s7f-u1-recyclage-scenario":3,"s7f-u1-role-identify":2,"s7f-u1-succession-order":2,"s7f-u1-succession-signes-id":2,"s7f-u1-succession-signes-suite":3,"s7f-u1-succession-types":3,"s7f-u1-symbiosis-define":2,"s7f-u1-symbiosis-scenarios":3,"s7f-u1-symbiosis-types":2,"s7f-u1-table-choose":2,"s7f-u1-term-context":2,"s7f-u1-tolerance-curve":3,"s7f-u1-variables-identify":2,"s7f-u1-web-chains":3,"s7f-u1-web-predict":4,"s7f-u1-web-removal":4,"s7f-u2-absorb-classify":2,"s7f-u2-absorb-lab":4,"s7f-u2-absorption-prevoir":3,"s7f-u2-apparatus-choice":3,"s7f-u2-approaches-compare":3,"s7f-u2-calibrate":3,"s7f-u2-career-scenario":2,"s7f-u2-change-name":2,"s7f-u2-change-particles":3,"s7f-u2-conclusion-refute":3,"s7f-u2-conclusion-support":3,"s7f-u2-cr-absorb":2,"s7f-u2-cr-chaleur-specifique":3,"s7f-u2-cr-conclusion":3,"s7f-u2-cr-design-test":4,"s7f-u2-cr-dilatation-usage":2,"s7f-u2-cr-display":3,"s7f-u2-cr-expansion":3,"s7f-u2-cr-heating-decision":3,"s7f-u2-cr-heating-example":2,"s7f-u2-cr-improvement":2,"s7f-u2-cr-inquiry":3,"s7f-u2-cr-instrument-conception":4,"s7f-u2-cr-instrument-jobs":3,"s7f-u2-cr-instrument-paire":3,"s7f-u2-cr-instrument-releve":2,"s7f-u2-cr-plateau":3,"s7f-u2-cr-pump-chain":3,"s7f-u2-cr-rayonnement-expliquer":2,"s7f-u2-cr-temp-explain":3,"s7f-u2-cr-thermometer-display":2,"s7f-u2-cr-thermometre-choix":3,"s7f-u2-cr-transfer-explain":3,"s7f-u2-design-absorb":3,"s7f-u2-design-challenge":3,"s7f-u2-display-absorb":4,"s7f-u2-expansion-scenario":3,"s7f-u2-experiment-chain":4,"s7f-u2-graph-choice":4,"s7f-u2-graph-key":2,"s7f-u2-heat-vs-temp":2,"s7f-u2-heating-adv":3,"s7f-u2-heating-disadv":3,"s7f-u2-instrument-choose":4,"s7f-u2-instrument-how":2,"s7f-u2-instrument-match":2,"s7f-u2-insulation-past":2,"s7f-u2-needs-tech":2,"s7f-u2-particle-points":2,"s7f-u2-particle-speed":3,"s7f-u2-past-tech":3,"s7f-u2-plateau-read":3,"s7f-u2-pump-cycle":3,"s7f-u2-scales":2,"s7f-u2-securite-scenario":2,"s7f-u2-shc-coastal":3,"s7f-u2-shc-compare":3,"s7f-u2-states-compare":2,"s7f-u2-states-heated":3,"s7f-u2-stove-three":3,"s7f-u2-table-build":2,"s7f-u2-temp-define":2,"s7f-u2-thermometer-build":2,"s7f-u2-thermometer-data":2,"s7f-u2-thermometer-read":3,"s7f-u2-thermometer-test":4,"s7f-u2-thermos":3,"s7f-u2-thermoscope":2,"s7f-u2-tools-accurate":3,"s7f-u2-tools-safety":2,"s7f-u2-transfer-classify":2,"s7f-u2-transfer-particles":2,"s7f-u2-variables-plateau":2,"s7f-u3-best-fit":2,"s7f-u3-choose-technique":3,"s7f-u3-combination":3,"s7f-u3-conc-change":3,"s7f-u3-conc-compare":3,"s7f-u3-controls":2,"s7f-u3-controls-judge":4,"s7f-u3-cr-best-fit":3,"s7f-u3-cr-classer-expliquer":2,"s7f-u3-cr-classify":3,"s7f-u3-cr-concentration":3,"s7f-u3-cr-design-solubility":4,"s7f-u3-cr-dissolving":3,"s7f-u3-cr-distill":2,"s7f-u3-cr-new-question":2,"s7f-u3-cr-particule-classer":3,"s7f-u3-cr-plan-separation":4,"s7f-u3-cr-pure":2,"s7f-u3-cr-salt-decision":3,"s7f-u3-cr-separate":3,"s7f-u3-cr-solubility":2,"s7f-u3-cr-three-part":3,"s7f-u3-deicer-compare":3,"s7f-u3-delimit":2,"s7f-u3-delimit-plan":4,"s7f-u3-dissolution-identifier":3,"s7f-u3-dissolving-particles":2,"s7f-u3-distill-parts":2,"s7f-u3-distill-vs-evap":3,"s7f-u3-extrapolate":4,"s7f-u3-fractional":2,"s7f-u3-home-techniques":2,"s7f-u3-hypothesis-background":3,"s7f-u3-hypothesis-pattern":2,"s7f-u3-interpolate":3,"s7f-u3-light-test":3,"s7f-u3-lives-effects":2,"s7f-u3-melange-classer-plus":3,"s7f-u3-method-match":2,"s7f-u3-method-property":3,"s7f-u3-modele-particulaire":3,"s7f-u3-new-questions":2,"s7f-u3-particle-pure":2,"s7f-u3-procedure-order":3,"s7f-u3-procedure-problem":2,"s7f-u3-pure-misconception":3,"s7f-u3-salt-adv":3,"s7f-u3-salt-classify-effects":3,"s7f-u3-salt-negative":3,"s7f-u3-salt-positive":2,"s7f-u3-salt-science":4,"s7f-u3-saturated":2,"s7f-u3-separation-plan":3,"s7f-u3-separation-propriete":4,"s7f-u3-solubilite-changement":3,"s7f-u3-solubility-pressure":3,"s7f-u3-solubility-temp":2,"s7f-u3-solute-solvent":2,"s7f-u3-technique-quotidienne-choix":3,"s7f-u3-technique-quotidienne-id":2,"s7f-u3-tools-accurate":3,"s7f-u3-tools-safety":2,"s7f-u3-variables-solubility":3,"s7f-u4-boundaries":2,"s7f-u4-canadian-match":2,"s7f-u4-canadian-scenario":2,"s7f-u4-change-why":3,"s7f-u4-conclusion-refute":3,"s7f-u4-conclusion-state":3,"s7f-u4-convection":3,"s7f-u4-cr-big-picture":3,"s7f-u4-cr-change-explain":3,"s7f-u4-cr-conclusion":3,"s7f-u4-cr-design-investigation":4,"s7f-u4-cr-distribution":3,"s7f-u4-cr-event-compare":3,"s7f-u4-cr-mineral-id":2,"s7f-u4-cr-mineral-identifier":4,"s7f-u4-cr-mineral-tests":3,"s7f-u4-cr-mountain-explain":2,"s7f-u4-cr-past-theory":2,"s7f-u4-cr-pattern":3,"s7f-u4-cr-rock-journey":3,"s7f-u4-cr-soil-case":2,"s7f-u4-cr-sol-choix":2,"s7f-u4-cr-sol-formation":3,"s7f-u4-cr-table-display":2,"s7f-u4-cr-theory-evolved":3,"s7f-u4-cr-timeline":2,"s7f-u4-cr-weathering":3,"s7f-u4-crust-plates":2,"s7f-u4-cycle-diagram":2,"s7f-u4-cycle-path":3,"s7f-u4-distribution-data":2,"s7f-u4-distribution-map":3,"s7f-u4-drift-flaw":3,"s7f-u4-drift-identify":2,"s7f-u4-earth-layers":2,"s7f-u4-earthquake-why":2,"s7f-u4-era-order":2,"s7f-u4-era-scale":3,"s7f-u4-event-effects":3,"s7f-u4-evidence-link":3,"s7f-u4-fair-test-design":3,"s7f-u4-fizz-variables":2,"s7f-u4-fold-fault":2,"s7f-u4-frost-wedging":2,"s7f-u4-igneous-cooling":2,"s7f-u4-imagination-role":2,"s7f-u4-instrument-choose":2,"s7f-u4-instrument-read":2,"s7f-u4-key-choose":3,"s7f-u4-key-mineral":2,"s7f-u4-key-mineral-2":3,"s7f-u4-metamorphic-parent":3,"s7f-u4-method-match":2,"s7f-u4-method-plan":3,"s7f-u4-mineral-id":2,"s7f-u4-mineral-id-2":3,"s7f-u4-mineral-pair":3,"s7f-u4-mohs-order":2,"s7f-u4-montagne-scenario":3,"s7f-u4-mountain-process":3,"s7f-u4-new-evidence":4,"s7f-u4-ordre-evenements":3,"s7f-u4-past-explanations":2,"s7f-u4-past-purpose":3,"s7f-u4-pattern-drainage":3,"s7f-u4-pattern-infer":4,"s7f-u4-question-best":4,"s7f-u4-ring-of-fire":4,"s7f-u4-rock-families":2,"s7f-u4-sedimentary-form":3,"s7f-u4-shift-contrast":3,"s7f-u4-shift-identify":2,"s7f-u4-soil-drainage":3,"s7f-u4-soil-form":2,"s7f-u4-sol-texture-test":3,"s7f-u4-streak-reliable":3,"s7f-u4-study-tech":3,"s7f-u4-table-build":2,"s7f-u4-table-read":3,"s7f-u4-tool-ladder":2,"s7f-u4-volcano-where":3,"s7f-u4-weathering-erosion":3,"s7f-u4-winter-chime":3};
/* ============ Bimodal entries (generated) ============ */
/* Built by assemble-bank.py from the BIMODAL manifests in the unit
   files (Spec-Bimodal-Questions-2026-11-19.md): entries whose
   multiple-choice questions may be stripped to constructed
   response, class a (online-checkable) or b (print/self-check). */
window.__BANK_BIMODAL={"s7f-u1-biotic-abiotic-effect":"b","s7f-u1-biotic-abiotic-explore":"b","s7f-u1-boreal-effects":"b","s7f-u1-boreal-practice":"b","s7f-u1-career-scenario":"a","s7f-u1-chain-order":"b","s7f-u1-classify-set":"a","s7f-u1-classify-set-hard":"b","s7f-u1-communicate-format":"b","s7f-u1-communicate-judge":"b","s7f-u1-consumer-types":"a","s7f-u1-design-controls":"b","s7f-u1-ecosystem-infer":"b","s7f-u1-energie-reseau":"b","s7f-u1-energy-loss":"b","s7f-u1-energy-transfer":"a","s7f-u1-evaluate-next-step":"b","s7f-u1-factor-classify":"a","s7f-u1-future-predict":"b","s7f-u1-future-predict-2":"b","s7f-u1-graph-interpret":"b","s7f-u1-groups-interest":"b","s7f-u1-habitat-influences":"b","s7f-u1-habitat-tradeoffs":"b","s7f-u1-harvest-knowledge":"b","s7f-u1-instrument-choose":"b","s7f-u1-interaction-classer":"b","s7f-u1-interaction-classify":"a","s7f-u1-interaction-precise":"b","s7f-u1-key-choose":"b","s7f-u1-key-work":"b","s7f-u1-key-work-2":"b","s7f-u1-niche-reason":"b","s7f-u1-nutrient-cycle":"b","s7f-u1-organization-set":"b","s7f-u1-pond-interactions":"a","s7f-u1-pyramide-calcul":"a","s7f-u1-record-format":"b","s7f-u1-record-plan":"b","s7f-u1-recyclage-scenario":"b","s7f-u1-role-identify":"a","s7f-u1-succession-order":"b","s7f-u1-succession-signes-id":"b","s7f-u1-succession-signes-suite":"b","s7f-u1-succession-types":"b","s7f-u1-symbiosis-define":"b","s7f-u1-symbiosis-scenarios":"b","s7f-u1-symbiosis-types":"b","s7f-u1-table-choose":"b","s7f-u1-term-context":"b","s7f-u1-tolerance-curve":"a","s7f-u1-variables-identify":"b","s7f-u1-web-chains":"b","s7f-u1-web-predict":"b","s7f-u1-web-removal":"b","s7f-u2-absorb-classify":"b","s7f-u2-absorb-lab":"b","s7f-u2-absorption-prevoir":"b","s7f-u2-apparatus-choice":"b","s7f-u2-approaches-compare":"b","s7f-u2-calibrate":"b","s7f-u2-career-scenario":"b","s7f-u2-change-name":"b","s7f-u2-change-particles":"b","s7f-u2-conclusion-refute":"b","s7f-u2-conclusion-support":"b","s7f-u2-design-absorb":"b","s7f-u2-design-challenge":"b","s7f-u2-display-absorb":"b","s7f-u2-expansion-scenario":"b","s7f-u2-experiment-chain":"b","s7f-u2-graph-choice":"b","s7f-u2-graph-key":"b","s7f-u2-heat-vs-temp":"b","s7f-u2-heating-adv":"b","s7f-u2-heating-disadv":"b","s7f-u2-instrument-choose":"b","s7f-u2-instrument-how":"b","s7f-u2-instrument-match":"a","s7f-u2-insulation-past":"b","s7f-u2-needs-tech":"b","s7f-u2-particle-points":"b","s7f-u2-particle-speed":"a","s7f-u2-past-tech":"b","s7f-u2-plateau-read":"a","s7f-u2-pump-cycle":"b","s7f-u2-scales":"b","s7f-u2-securite-scenario":"b","s7f-u2-shc-coastal":"b","s7f-u2-shc-compare":"b","s7f-u2-states-compare":"b","s7f-u2-states-heated":"b","s7f-u2-stove-three":"b","s7f-u2-table-build":"b","s7f-u2-temp-define":"b","s7f-u2-thermometer-build":"b","s7f-u2-thermometer-data":"b","s7f-u2-thermometer-read":"b","s7f-u2-thermometer-test":"b","s7f-u2-thermos":"b","s7f-u2-thermoscope":"b","s7f-u2-tools-accurate":"b","s7f-u2-tools-safety":"b","s7f-u2-transfer-classify":"b","s7f-u2-transfer-particles":"b","s7f-u2-variables-plateau":"b","s7f-u3-best-fit":"b","s7f-u3-choose-technique":"b","s7f-u3-combination":"b","s7f-u3-conc-change":"b","s7f-u3-conc-compare":"b","s7f-u3-controls":"b","s7f-u3-controls-judge":"b","s7f-u3-deicer-compare":"b","s7f-u3-delimit":"b","s7f-u3-delimit-plan":"b","s7f-u3-dissolution-identifier":"b","s7f-u3-dissolving-particles":"b","s7f-u3-distill-parts":"b","s7f-u3-distill-vs-evap":"b","s7f-u3-extrapolate":"b","s7f-u3-fractional":"b","s7f-u3-home-techniques":"b","s7f-u3-hypothesis-background":"b","s7f-u3-hypothesis-pattern":"b","s7f-u3-interpolate":"a","s7f-u3-light-test":"b","s7f-u3-lives-effects":"b","s7f-u3-melange-classer-plus":"b","s7f-u3-method-match":"b","s7f-u3-method-property":"b","s7f-u3-modele-particulaire":"b","s7f-u3-new-questions":"b","s7f-u3-particle-pure":"b","s7f-u3-procedure-order":"b","s7f-u3-procedure-problem":"b","s7f-u3-pure-misconception":"b","s7f-u3-salt-adv":"b","s7f-u3-salt-classify-effects":"b","s7f-u3-salt-negative":"b","s7f-u3-salt-positive":"b","s7f-u3-salt-science":"b","s7f-u3-saturated":"b","s7f-u3-separation-plan":"b","s7f-u3-separation-propriete":"b","s7f-u3-solubilite-changement":"b","s7f-u3-solubility-pressure":"b","s7f-u3-solubility-temp":"b","s7f-u3-solute-solvent":"b","s7f-u3-technique-quotidienne-choix":"b","s7f-u3-technique-quotidienne-id":"b","s7f-u3-tools-accurate":"b","s7f-u3-tools-safety":"b","s7f-u3-variables-solubility":"b","s7f-u4-boundaries":"b","s7f-u4-canadian-match":"b","s7f-u4-canadian-scenario":"b","s7f-u4-change-why":"b","s7f-u4-conclusion-refute":"b","s7f-u4-conclusion-state":"b","s7f-u4-convection":"b","s7f-u4-crust-plates":"b","s7f-u4-cycle-diagram":"b","s7f-u4-cycle-path":"b","s7f-u4-distribution-data":"b","s7f-u4-distribution-map":"b","s7f-u4-drift-flaw":"b","s7f-u4-drift-identify":"b","s7f-u4-earth-layers":"a","s7f-u4-earthquake-why":"b","s7f-u4-era-order":"b","s7f-u4-era-scale":"b","s7f-u4-event-effects":"b","s7f-u4-evidence-link":"b","s7f-u4-fair-test-design":"b","s7f-u4-fizz-variables":"b","s7f-u4-fold-fault":"b","s7f-u4-frost-wedging":"b","s7f-u4-igneous-cooling":"b","s7f-u4-imagination-role":"b","s7f-u4-instrument-choose":"b","s7f-u4-instrument-read":"b","s7f-u4-key-choose":"b","s7f-u4-key-mineral":"a","s7f-u4-key-mineral-2":"a","s7f-u4-metamorphic-parent":"b","s7f-u4-method-match":"b","s7f-u4-method-plan":"b","s7f-u4-mineral-id":"a","s7f-u4-mineral-id-2":"a","s7f-u4-mineral-pair":"b","s7f-u4-mohs-order":"b","s7f-u4-montagne-scenario":"b","s7f-u4-mountain-process":"b","s7f-u4-new-evidence":"b","s7f-u4-ordre-evenements":"a","s7f-u4-past-explanations":"b","s7f-u4-past-purpose":"b","s7f-u4-pattern-drainage":"b","s7f-u4-pattern-infer":"b","s7f-u4-question-best":"b","s7f-u4-ring-of-fire":"b","s7f-u4-rock-families":"b","s7f-u4-sedimentary-form":"b","s7f-u4-shift-contrast":"b","s7f-u4-shift-identify":"b","s7f-u4-soil-drainage":"b","s7f-u4-soil-form":"b","s7f-u4-sol-texture-test":"b","s7f-u4-streak-reliable":"b","s7f-u4-study-tech":"b","s7f-u4-table-build":"b","s7f-u4-table-read":"a","s7f-u4-tool-ladder":"b","s7f-u4-volcano-where":"b","s7f-u4-weathering-erosion":"b","s7f-u4-winter-chime":"b"};
/* ============ Level basis labels (generated) ============ */
/* Built by assemble-bank.py from the LEVELBASIS comments at each
   audited entry (November 25, 2026): the criterion that decided
   the entry's level under the adopted criteria card, shown in
   teacher mode beside the level on the question card. Entries
   no audit has covered have no label. */
window.__BANK_LEVELBASIS={"s7f-u1-cr-boreal-example":"produce a taught boreal ecology harvesting example (SC7.2.5)","s7f-u1-cr-chaine-effets":"run the taught abiotic change and effect chain frame (SC7.1.1, SC7.1.2)","s7f-u1-cr-data-display":"display data, describe its trend, link it to succession (SC7.3.9, SC7.1.10)","s7f-u1-cr-defend-position":"defend a given position from exploration findings (SC7.3.10)","s7f-u1-cr-design-experiment":"assemble a fair test design from named elements (SC7.3.8)","s7f-u1-cr-energy-flow":"produce the taught energy flow and loss account for a food chain (SC7.1.8)","s7f-u1-cr-habitat-defence":"propose and justify a habitat protection plan from an organism's needs (SC7.2.7)","s7f-u1-cr-harvest-decision":"weigh a harvest decision on generated environmental considerations (SC7.2.4)","s7f-u1-cr-web-change":"trace a population change through a food web (SC7.1.7)","s7f-u1-cr-web-interpret":"read a food web: a dual-role organism, one traced effect (SC7.2.2)","s7f-u1-evaluate-next-step":"recognize a useful process evaluation and next step (SC7.3.6)","s7f-u1-future-predict-2":"predict a site's future state from the succession sequence (SC7.3.12)","s7f-u1-graph-interpret":"read a trend from a regrowth graph (SC7.3.9)","s7f-u1-harvest-knowledge":"match a harvest technique to site conditions (SC7.2.4)","s7f-u1-record-plan":"recognize a rigorous data recording plan (SC7.3.3)","s7f-u1-succession-affirmation":"evaluate a succession claim against a described record (SC7.1.10)","s7f-u1-succession-donnees":"read a succession trend from dated data (SC7.1.10)","s7f-u1-web-predict":"trace a population change through a food web figure (SC7.2.2)","s7f-u1-web-removal":"trace direct feeding links in a food web figure (SC7.1.7)","s7f-u2-absorb-lab":"read the absorption conclusion from a heating graph (SC7.4.6)","s7f-u2-cr-conclusion":"state how results stand on each part of a hypothesis (SC7.6.9)","s7f-u2-cr-design-test":"assemble a fair test design from named elements (SC7.6.6)","s7f-u2-cr-heating-decision":"weigh a heating technology against a family's situation into a defended decision (SC7.5.5)","s7f-u2-cr-inquiry":"state and support a conclusion from displayed results (SC7.6.3)","s7f-u2-cr-instrument-conception":"select and justify instruments for described jobs (SC7.4.1)","s7f-u2-cr-plateau":"produce the particle account of a melting plateau (SC7.4.4)","s7f-u2-cr-pump-chain":"produce the evaporation and condensation chain behind the heat pump (SC7.5.7)","s7f-u2-cr-temp-explain":"produce the particle account of heating to equilibrium (SC7.4.2)","s7f-u2-cr-transfer-explain":"place the three heat transfer processes in a scene (SC7.4.5)","s7f-u2-display-absorb":"read values from a graph and apply the absorption principle (SC7.6.8, SC7.6.5)","s7f-u2-experiment-chain":"recognize the complete experimental sequence in order (SC7.6.3)","s7f-u2-graph-choice":"choose the graph type for continuous time data (SC7.6.5)","s7f-u2-instrument-choose":"match instrument properties to a measurement job (SC7.4.1)","s7f-u2-instrument-erreur":"recognize canonical instrument use errors (SC7.4.1)","s7f-u2-instrument-extremes":"match instrument properties to extreme jobs (SC7.4.1)","s7f-u2-particle-speed":"recognize the particle account of temperature (SC7.4.2)","s7f-u2-thermometer-test":"recognize sound thermometer testing practice (SC7.6.1)","s7f-u3-concentration-compare":"compare concentrations at a common volume (SC7.7.4)","s7f-u3-controls-judge":"recognize an uncontrolled comparison (SC7.9.5)","s7f-u3-cr-best-fit":"produce the best-fit method and the treatment of a suspect point (SC7.9.3)","s7f-u3-cr-classify":"classify mixtures by particle distribution (SC7.7.2)","s7f-u3-cr-concentration":"compute a solute total and a dilution to a target concentration (SC7.7.4)","s7f-u3-cr-design-solubility":"assemble a solubility study design from named elements (SC7.9.5)","s7f-u3-cr-dissolving":"produce the particle account of dissolving (SC7.7.3)","s7f-u3-cr-salt-decision":"weigh road salt use on generated considerations into a defended recommendation (SC7.8.6)","s7f-u3-cr-separate":"plan a separation from taught methods and their properties (SC7.7.6)","s7f-u3-cr-three-part":"recall taught separation techniques with their properties (SC7.7.7)","s7f-u3-delimit-plan":"recognize a defined and delimited research problem (SC7.9.2)","s7f-u3-extrapolate":"recognize the caution owed to an extrapolation (SC7.9.3)","s7f-u3-salt-science":"recognize a de-icer freezing point limit (SC7.8.5)","s7f-u3-separation-propriete":"match a recalled property to a separation case (SC7.7.6)","s7f-u4-cr-big-picture":"evaluate a claim against the taught uplift account (SC7.11.3)","s7f-u4-cr-change-explain":"produce an account of how understanding of one Earth force changed (SC7.11.4)","s7f-u4-cr-conclusion":"state a conclusion and its limit from given results (SC7.12.9)","s7f-u4-cr-design-investigation":"assemble a fair test design from named elements (SC7.12.5)","s7f-u4-cr-distribution":"infer plate boundaries from an event distribution (SC7.10.5)","s7f-u4-cr-event-compare":"compare earthquake and eruption causes and effects (SC7.10.4)","s7f-u4-cr-mineral-tests":"select mineral tests from the taught repertoire (SC7.10.1)","s7f-u4-cr-mountain-explain":"produce the collision account of mountain building (SC7.10.6)","s7f-u4-cr-pattern":"describe a measurement pattern and interpret its break (SC7.12.8)","s7f-u4-cr-rock-journey":"produce a rock journey through the cycle (SC7.10.2)","s7f-u4-cr-theory-evolved":"produce the drift to plate tectonics account (SC7.11.1)","s7f-u4-cr-timeline":"scale era lengths and place first appearances (SC7.10.7)","s7f-u4-cr-weathering":"produce the weathering and soil formation account (SC7.10.8)","s7f-u4-new-evidence":"recognize the evidence that transformed drift into plate tectonics (SC7.11.1)","s7f-u4-pattern-infer":"apply an observed pattern to a new case (SC7.12.8)","s7f-u4-question-best":"apply the investigable question criteria (SC7.12.4)","s7f-u4-ring-of-fire":"recall the Ring of Fire and plate boundary association (SC7.10.5)"};
