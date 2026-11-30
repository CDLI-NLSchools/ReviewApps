// Math 9 (French) Unit 8 Circle Geometry question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 4899 to 5250).
// CRMARKS: u8-tangent-length=3
// CRMARKS: u8-chord-length=3
// CRMARKS: u8-inscribed-reflex=3
// CRMARKS: u8-semicircle-angle=2
// CRMARKS: u8-same-arc-angles=2
// CRMARKS: u8-chord-two-step=3
// CRMARKS: u8-tangent-central-inscribed=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-tangent-right-angle=2
// CRMARKS: u8-chord-perp-bisects=2
// CRMARKS: u8-add-angles-meme-arc=2
// CRMARKS: u8-add-tangente-angle-centre=2
// CRMARKS: u8-add-demi-cercle-angle=2
// CRMARKS: u8-add-corde-longueur-choix=2
// CRMARKS: u8-add-angle-inscrit-centre-choix=2
// BIMODAL: u8-tangent-central-inscribed=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-tangent-right-angle=a
// BIMODAL: u8-chord-perp-bisects=a
// BIMODAL: u8-add-angles-meme-arc=a
// BIMODAL: u8-add-tangente-angle-centre=a
// BIMODAL: u8-add-demi-cercle-angle=a
// BIMODAL: u8-add-corde-longueur-choix=a
// BIMODAL: u8-add-angle-inscrit-centre-choix=a
// Unit 8: Circle Geometry (Math 9, NL). Entries only; helpers prefixed u8.
function u8P(deg) { var a = deg * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; }
function u8Rot(p, deg) { var a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }
function u8Dir(from, to) { return Math.atan2(to[1] - from[1], to[0] - from[0]) * 180 / Math.PI; }
function u8Txt(x, y, str, size) {
  return '<text x="' + fmt(x, 1) + '" y="' + fmt(y, 1) + '" font-size="' + (size || 13) + '" fill="' + FIG_INK + '" stroke="#ffffff" stroke-width="3.5" style="paint-order:stroke" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central">' + str + '</text>'; /* FMT-GEOM */
}
/* Reusable circle figure. spec.pts maps names to math coords (centre O is [0,0],
   points on the circle have length 1). Options: segs [[a,b],...], tangentAt name
   (line perpendicular to the radius there), tangentSeg {at,to,beyond,back},
   perp [a,b] (draws O to the chord midpoint M, with a right-angle mark at M),
   angles [{v,a1,a2,r,lr,label}], rightMarks [{v,a1,a2}],
   sideLabs [{a,b,text,off}], ptOff {name:[dx,dy]} label nudges in px. */
function u8Fig(spec) {
  var W = spec.W || 330, H = spec.H || 270, pad = 36;
  var pts = {}; Object.keys(spec.pts).forEach(function (k) { pts[k] = spec.pts[k]; });
  pts.O = [0, 0];
  var fit = [[-1, -1], [1, 1]];
  Object.keys(pts).forEach(function (k) { fit.push(pts[k]); });
  var tanEnds = null;
  if (spec.tangentAt) {
    var T = pts[spec.tangentAt], th = Math.atan2(T[1], T[0]);
    var td = [-Math.sin(th), Math.cos(th)], ext = spec.tanExt || 0.62;
    tanEnds = [[T[0] - td[0] * ext, T[1] - td[1] * ext], [T[0] + td[0] * ext, T[1] + td[1] * ext]];
    fit.push(tanEnds[0]); fit.push(tanEnds[1]);
  }
  var tanSegEnds = null;
  if (spec.tangentSeg) {
    var A0 = pts[spec.tangentSeg.at], B0 = pts[spec.tangentSeg.to];
    var vx = B0[0] - A0[0], vy = B0[1] - A0[1];
    tanSegEnds = [[A0[0] - vx * (spec.tangentSeg.back || 0.35), A0[1] - vy * (spec.tangentSeg.back || 0.35)],
                  [A0[0] + vx * (spec.tangentSeg.beyond || 1.12), A0[1] + vy * (spec.tangentSeg.beyond || 1.12)]];
    fit.push(tanSegEnds[0]); fit.push(tanSegEnds[1]);
  }
  var Mpt = null;
  if (spec.perp) {
    var PA = pts[spec.perp[0]], PB = pts[spec.perp[1]];
    Mpt = [(PA[0] + PB[0]) / 2, (PA[1] + PB[1]) / 2]; pts.M = Mpt; fit.push(Mpt);
  }
  var xs = fit.map(function (p) { return p[0]; }), ys = fit.map(function (p) { return p[1]; });
  var mnx = Math.min.apply(null, xs), mxx = Math.max.apply(null, xs), mny = Math.min.apply(null, ys), mxy = Math.max.apply(null, ys);
  var sc = Math.min((W - 2 * pad) / Math.max(mxx - mnx, 0.01), (H - 2 * pad) / Math.max(mxy - mny, 0.01));
  var cxm = (mnx + mxx) / 2, cym = (mny + mxy) / 2;
  function S(p) { return [W / 2 + (p[0] - cxm) * sc, H / 2 - (p[1] - cym) * sc]; }
  function seg(p, q, w, dash) {
    return '<line x1="' + fmt(p[0], 1) + '" y1="' + fmt(p[1], 1) + '" x2="' + fmt(q[0], 1) + '" y2="' + fmt(q[1], 1) + '" stroke="' + FIG_INK + '" stroke-width="' + (w || 2) + '"' + (dash ? ' stroke-dasharray="5 4"' : '') + '/>'; /* FMT-GEOM */
  }
  function scrDir(deg) { var a = deg * Math.PI / 180; return [Math.cos(a), -Math.sin(a)]; }
  function rightMark(vName, a1, a2) {
    var V = S(pts[vName]), u = scrDir(a1), w = scrDir(a2), sz = 11;
    var p1 = [V[0] + sz * u[0], V[1] + sz * u[1]], p2 = [V[0] + sz * (u[0] + w[0]), V[1] + sz * (u[1] + w[1])], p3 = [V[0] + sz * w[0], V[1] + sz * w[1]];
    return '<polyline points="' + fmt(p1[0], 1) + ',' + fmt(p1[1], 1) + ' ' + fmt(p2[0], 1) + ',' + fmt(p2[1], 1) + ' ' + fmt(p3[0], 1) + ',' + fmt(p3[1], 1) + '" fill="none" stroke="' + FIG_INK + '" stroke-width="1.6"/>'; /* FMT-GEOM */
  }
  var out = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Diagramme du cercle">';
  var Oc = S([0, 0]);
  out += '<circle cx="' + fmt(Oc[0], 1) + '" cy="' + fmt(Oc[1], 1) + '" r="' + fmt(sc, 1) + '" fill="none" stroke="' + FIG_INK + '" stroke-width="2"/>'; /* FMT-GEOM */
  if (tanEnds) out += seg(S(tanEnds[0]), S(tanEnds[1]), 2);
  if (tanSegEnds) out += seg(S(tanSegEnds[0]), S(tanSegEnds[1]), 2);
  (spec.segs || []).forEach(function (sg) { out += seg(S(pts[sg[0]]), S(pts[sg[1]]), 2, sg[2]); });
  if (spec.perp) {
    out += seg(Oc, S(Mpt), 2);
    out += rightMark('M', u8Dir(Mpt, pts.O), u8Dir(Mpt, pts[spec.perp[0]]));
  }
  (spec.rightMarks || []).forEach(function (rm) { out += rightMark(rm.v, rm.a1, rm.a2); });
  (spec.angles || []).forEach(function (an) {
    var V = S(pts[an.v]), r = an.r * sc, d = ((an.a2 - an.a1) % 360 + 360) % 360; if (d === 0) d = 360;
    var p1 = [V[0] + r * scrDir(an.a1)[0], V[1] + r * scrDir(an.a1)[1]], p2 = [V[0] + r * scrDir(an.a2)[0], V[1] + r * scrDir(an.a2)[1]];
    out += '<path d="M ' + fmt(p1[0], 1) + ' ' + fmt(p1[1], 1) + ' A ' + fmt(r, 1) + ' ' + fmt(r, 1) + ' 0 ' + (d > 180 ? 1 : 0) + ' 0 ' + fmt(p2[0], 1) + ' ' + fmt(p2[1], 1) + '" fill="none" stroke="' + FIG_ACC + '" stroke-width="2"/>'; /* FMT-GEOM */
    if (an.label) {
      var mid = an.a1 + d / 2, lp = [V[0] + an.lr * sc * scrDir(mid)[0], V[1] + an.lr * sc * scrDir(mid)[1]];
      out += u8Txt(lp[0], lp[1], an.label, 13);
    }
  });
  (spec.sideLabs || []).forEach(function (sl) {
    var A = S(pts[sl.a]), B = S(pts[sl.b]), Mx = (A[0] + B[0]) / 2, My = (A[1] + B[1]) / 2;
    var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
    var nx = -dy / L, ny = dx / L, off = sl.off || 15;
    if (nx * (Mx - Oc[0]) + ny * (My - Oc[1]) < 0) { nx = -nx; ny = -ny; }
    out += u8Txt(Mx + nx * off, My + ny * off, sl.text, 12);
  });
  Object.keys(pts).forEach(function (k) {
    var P = S(pts[k]);
    out += '<circle cx="' + fmt(P[0], 1) + '" cy="' + fmt(P[1], 1) + '" r="2.6" fill="' + FIG_INK + '"/>'; /* FMT-GEOM */
    var off;
    if (spec.ptOff && spec.ptOff[k]) off = spec.ptOff[k];
    else if (k === 'O') off = [13, 13];
    else if (k === 'M') { var d = [pts.M[0] - 0, pts.M[1] - 0], dl = Math.sqrt(d[0] * d[0] + d[1] * d[1]) || 1; off = [-d[1] / dl * 15, d[0] / dl * 15]; if (off[0] > 0) { off[0] = -off[0]; off[1] = -off[1]; } }
    else { var q = pts[k], ql = Math.sqrt(q[0] * q[0] + q[1] * q[1]) || 1; off = [q[0] / ql * 16, -q[1] / ql * 16]; }
    out += u8Txt(P[0] + off[0], P[1] + off[1], k, 13);
  });
  return out + '</svg>';
}
var U8_TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]];

// 1. 9.4 L1 MC: radius to a tangent is perpendicular to the tangent.
E("u8-tangent-right-angle", 8, ["9.4"], 1, "gen", function () {
  var tAng = pick([160, 175, 190, 205, 220, 235, 250, 265, 280, 295, 310, 325, 340, 355, 10, 25]);
  var r = pick([4, 5, 6, 7, 8, 9, 10, 12]);
  var T = u8P(tAng);
  var fig = u8Fig({ pts: { T: T }, segs: [["O", "T"]], tangentAt: "T", sideLabs: [{ a: "O", b: "T", text: fmtD(r) + " cm", off: 15 }] });
  var prompt = "Le diagramme montre un cercle de centre O. La droite qui passe par T est une tangente : une tangente est une droite qui touche le cercle en un seul point. OT est un rayon de longueur \\(" + fmtD(r) + "\\) cm. Quel énoncé est vrai ?";
  var solution = "Le rayon qui va au point de tangence est perpendiculaire à la tangente. OT rencontre la tangente en T, donc l'angle entre les deux est <b>\\(90^{\\circ}\\)</b>.";
  var q = mcq(prompt,
    { t: "L'angle entre OT et la tangente en T est \\(90^{\\circ}\\).", fb: "Exact. Un rayon qui va au point de tangence est perpendiculaire à la tangente." },
    [
      { t: "L'angle entre OT et la tangente en T est \\(45^{\\circ}\\).", fb: "Le rayon rencontre une tangente à angle droit, pas à \\(45^{\\circ}\\)." },
      { t: "OT est parallèle à la tangente.", fb: "OT rencontre la tangente en T, donc les deux droites ne sont pas parallèles." },
      { t: "La tangente touche le cercle en deux points.", fb: "Une tangente touche un cercle en un seul point, ici le point T." }
    ],
    solution, { mode: "tangent-right-angle", tAng: tAng, r: r });
  q.figure = fig;
  return q;
}, ["Utilise la propriété de la tangente : quel angle un rayon forme-t-il avec une tangente au point où elle touche le cercle ?", "Le rayon OT se termine en T, le point exact où la tangente touche le cercle."]);

// 2. 9.4 L2 num, CR 3: tangent length from a right triangle with a triple.
E("u8-tangent-length", 8, ["9.4"], 1, "gen", function () {
  var tr = pick(U8_TRIPLES), k = pick([1, 2]);
  var legA = tr[0] * k, legB = tr[1] * k, hyp = tr[2] * k;
  var swap = Math.random() < 0.5;
  var OT = swap ? legB : legA, PT = swap ? legA : legB, OP = hyp;
  var mode = pick(["PT", "OP", "OT"]);
  var tAng = pick([205, 225, 245, 290, 310, 330]);
  var T = u8P(tAng), th = tAng * Math.PI / 180;
  var td = [-Math.sin(th), Math.cos(th)];
  if (Math.random() < 0.5) { td = [-td[0], -td[1]]; }
  var P = [T[0] + td[0] * (PT / OT), T[1] + td[1] * (PT / OT)];
  var vals = { OT: OT, PT: PT, OP: OP };
  var lab = function (n) { return n === mode ? "?" : fmtD(vals[n]) + " cm"; };
  var fig = u8Fig({
    pts: { T: T, P: P }, segs: [["O", "T"], ["O", "P"]], tangentSeg: { at: "T", to: "P", beyond: 1.1, back: 0.3 },
    rightMarks: [{ v: "T", a1: u8Dir(T, [0, 0]), a2: u8Dir(T, P) }],
    sideLabs: [{ a: "O", b: "T", text: lab("OT") }, { a: "T", b: "P", text: lab("PT") }, { a: "O", b: "P", text: lab("OP") }]
  });
  var given, ask, sol;
  if (mode === "PT") {
    given = "\\(OT = " + fmtD(OT) + "\\) cm et \\(OP = " + fmtD(OP) + "\\) cm"; ask = "PT";
    sol = "Le triangle OTP est rectangle en T, car le rayon qui va au point de tangence est perpendiculaire à la tangente. Utilise le théorème de Pythagore : \\[ \\begin{aligned} PT^{2} &= OP^{2} - OT^{2} \\\\ &= " + fmtD(OP) + "^{2} - " + fmtD(OT) + "^{2} = " + fmtD(OP * OP - OT * OT) + " \\\\ PT &= \\sqrt{" + fmtD(OP * OP - OT * OT) + "} = " + fmtD(PT) + " \\end{aligned} \\] Donc la longueur de la tangente est <b>" + fmtD(PT) + " cm</b>.";
  } else if (mode === "OP") {
    given = "\\(OT = " + fmtD(OT) + "\\) cm et \\(PT = " + fmtD(PT) + "\\) cm"; ask = "OP";
    sol = "Le triangle OTP est rectangle en T, car le rayon qui va au point de tangence est perpendiculaire à la tangente. OP est l'hypoténuse : \\[ \\begin{aligned} OP^{2} &= OT^{2} + PT^{2} \\\\ &= " + fmtD(OT) + "^{2} + " + fmtD(PT) + "^{2} = " + fmtD(OT * OT + PT * PT) + " \\\\ OP &= \\sqrt{" + fmtD(OT * OT + PT * PT) + "} = " + fmtD(OP) + " \\end{aligned} \\] Donc la distance est <b>" + fmtD(OP) + " cm</b>.";
  } else {
    given = "\\(OP = " + fmtD(OP) + "\\) cm et \\(PT = " + fmtD(PT) + "\\) cm"; ask = "OT, le rayon";
    sol = "Le triangle OTP est rectangle en T, car le rayon qui va au point de tangence est perpendiculaire à la tangente. Utilise le théorème de Pythagore : \\[ \\begin{aligned} OT^{2} &= OP^{2} - PT^{2} \\\\ &= " + fmtD(OP) + "^{2} - " + fmtD(PT) + "^{2} = " + fmtD(OP * OP - PT * PT) + " \\\\ OT &= \\sqrt{" + fmtD(OP * OP - PT * PT) + "} = " + fmtD(OT) + " \\end{aligned} \\] Donc le rayon est <b>" + fmtD(OT) + " cm</b>.";
  }
  var prompt = "Dans le diagramme, P est un point à l'extérieur du cercle de centre O. La droite qui passe par P et T est une tangente (elle touche le cercle en un seul point, T), et " + given + ". Trouve la longueur de " + ask + ", en centimètres.";
  var q = numq(prompt, vals[mode], 0.01, sol, { mode: "tangent-" + mode, OT: OT, PT: PT, OP: OP, tAng: tAng });
  q.figure = fig;
  return q;
}, ["Le rayon qui va au point de tangence est perpendiculaire à la tangente, donc le triangle OTP est rectangle en T.", "Marque l'angle droit en T, puis utilise la relation de Pythagore dans le triangle OTP."]);

// 3. 9.6 L2 MC: the perpendicular from the centre bisects the chord.
E("u8-chord-perp-bisects", 8, ["9.6"], 1, "gen", function () {
  var phi = pick([42, 48, 54, 66, 72, 78, 84, 88]);
  var r = pick([5, 6, 7, 8, 9, 10, 11, 12]);
  var tilt = pick([0, 12, -12, 24]);
  var A = u8Rot(u8P(90 + phi), tilt), B = u8Rot(u8P(90 - phi), tilt);
  var fig = u8Fig({ pts: { A: A, B: B }, segs: [["A", "B"], ["O", "A"]], perp: ["A", "B"], sideLabs: [{ a: "O", b: "A", text: fmtD(r) + " cm", off: 15 }] });
  var prompt = "Dans le diagramme, AB est une corde : une corde est un segment qui relie deux points du cercle. Le segment qui part du centre O est tracé perpendiculaire à AB et il rencontre AB en M. Le rayon mesure \\(" + fmtD(r) + "\\) cm. Quel énoncé est vrai ?";
  var solution = "La perpendiculaire qui va du centre d'un cercle à une corde coupe la corde en deux parties égales, donc M est le milieu de AB et <b>\\(AM = MB\\)</b>.";
  var q = mcq(prompt,
    { t: "\\(AM = MB\\)", fb: "Exact. La perpendiculaire qui va du centre coupe la corde en deux parties égales, donc M est son milieu." },
    [
      { t: "M est le centre du cercle.", fb: "Le centre est O. M est un point sur la corde AB." },
      { t: "\\(OM = OA\\)", fb: "M est à l'intérieur du cercle, donc OM est plus court que le rayon OA, et non égal à lui." },
      { t: "AB passe par le centre O.", fb: "La corde AB est loin de O ; seul un diamètre passe par le centre." }
    ],
    solution, { mode: "chord-perp-bisects", phi: phi, r: r, tilt: tilt });
  q.figure = fig;
  return q;
}, ["Utilise la propriété de la corde : que fait la perpendiculaire qui va du centre à une corde ?", "Le pied de la perpendiculaire est M, le point où OM rencontre AB à angle droit."]);

// 4. 9.6 L2 num, CR 3: chord length from the radius and the distance to the chord.
E("u8-chord-length", 8, ["9.6"], 1, "gen", function () {
  var tr = pick(U8_TRIPLES), k = pick([1, 2]);
  var d = tr[0] * k, half = tr[1] * k, r = tr[2] * k;
  if (Math.random() < 0.5) { var tmp = d; d = half; half = tmp; }
  var tilt = pick([0, 15, -15, 30, -30]);
  var A = u8Rot([-half / r, d / r], tilt), B = u8Rot([half / r, d / r], tilt);
  var fig = u8Fig({
    pts: { A: A, B: B }, segs: [["A", "B"], ["O", "A"]], perp: ["A", "B"],
    sideLabs: [{ a: "O", b: "A", text: fmtD(r) + " cm", off: 15 }, { a: "O", b: "M", text: fmtD(d) + " cm", off: 15 }]
  });
  var prompt = "Dans le diagramme, AB est une corde d'un cercle de centre O et de rayon \\(" + fmtD(r) + "\\) cm. La perpendiculaire qui part de O rencontre AB en M, et \\(OM = " + fmtD(d) + "\\) cm. Trouve la longueur de la corde AB, en centimètres.";
  var solution = "La perpendiculaire qui va du centre coupe la corde en deux parties égales, donc \\(AM = MB\\). Le triangle OMA est rectangle en M : \\[ \\begin{aligned} AM^{2} &= OA^{2} - OM^{2} \\\\ &= " + fmtD(r) + "^{2} - " + fmtD(d) + "^{2} = " + fmtD(r * r - d * d) + " \\\\ AM &= " + fmtD(half) + " \\\\ AB &= 2 \\times " + fmtD(half) + " = " + fmtD(2 * half) + " \\end{aligned} \\] Donc la longueur de la corde est <b>" + fmtD(2 * half) + " cm</b>.";
  var q = numq(prompt, 2 * half, 0.01, solution, { mode: "chord-length", r: r, d: d, half: half, tilt: tilt });
  q.figure = fig;
  return q;
}, ["La perpendiculaire qui va du centre à une corde coupe la corde en deux parties égales, et elle forme un triangle rectangle avec un rayon.", "Trouve AM avec le théorème de Pythagore dans le triangle OMA, puis double-le pour obtenir toute la corde."]);

// 5. 9.7 L1 num: central angle is twice the inscribed angle on the same arc.
E("u8-central-inscribed", 8, ["9.7"], 1, "gen", function () {
  var th = pick([16, 18, 20, 22, 24, 25, 28, 30, 32, 34, 35, 36, 38, 40, 42, 44, 45, 48, 50, 52, 54, 55, 56, 58, 60, 62, 64, 65, 68, 70, 72]);
  var rot = pick([0, 15, 30, 45, 60, 75, 90, 105]);
  var dbl = Math.random() < 0.5;
  var A = u8P(270 - th + rot), B = u8P(270 + th + rot), C = u8P(90 + rot);
  var cen = 2 * th;
  var aO = [{ v: "O", a1: u8Dir([0, 0], A), a2: u8Dir([0, 0], B), r: 0.3, lr: 0.52, label: dbl ? null : fmtD(cen) + "°" }];
  var aC = [{ v: "C", a1: u8Dir(C, A), a2: u8Dir(C, B), r: 0.3, lr: 0.52, label: dbl ? fmtD(th) + "°" : null }];
  var fig = u8Fig({ pts: { A: A, B: B, C: C }, segs: [["O", "A"], ["O", "B"], ["C", "A"], ["C", "B"]], angles: dbl ? aC : aO });
  var prompt, solution, ans;
  if (!dbl) {
    prompt = "Dans le diagramme, O est le centre du cercle. L'angle AOB est un angle au centre (son sommet est au centre) et il mesure \\(" + fmtD(cen) + "^{\\circ}\\). L'angle ACB est un angle inscrit (son sommet est sur le cercle) qui intercepte le même arc AB. Trouve la mesure de l'angle ACB, en degrés.";
    solution = "L'angle au centre sur un arc vaut le double de l'angle inscrit sur le même arc : \\[ \\begin{aligned} \\angle ACB &= " + fmtD(cen) + "^{\\circ} \\div 2 \\\\ &= " + fmtD(th) + "^{\\circ} \\end{aligned} \\] Donc l'angle ACB mesure <b>\\(" + fmtD(th) + "^{\\circ}\\)</b>.";
    ans = th;
  } else {
    prompt = "Dans le diagramme, O est le centre du cercle. L'angle ACB est un angle inscrit (son sommet est sur le cercle) et il mesure \\(" + fmtD(th) + "^{\\circ}\\). L'angle AOB est un angle au centre (son sommet est au centre) qui intercepte le même arc AB. Trouve la mesure de l'angle AOB, en degrés.";
    solution = "L'angle au centre sur un arc vaut le double de l'angle inscrit sur le même arc : \\[ \\begin{aligned} \\angle AOB &= 2 \\times " + fmtD(th) + "^{\\circ} \\\\ &= " + fmtD(cen) + "^{\\circ} \\end{aligned} \\] Donc l'angle AOB mesure <b>\\(" + fmtD(cen) + "^{\\circ}\\)</b>.";
    ans = cen;
  }
  var q = numq(prompt, ans, 0.01, solution, { mode: dbl ? "inscribed-to-central" : "central-to-inscribed", th: th, rot: rot });
  q.figure = fig;
  return q;
}, ["L'angle au centre qui intercepte un arc vaut le double de l'angle inscrit qui intercepte le même arc.", "Décide si l'angle demandé est le double ou la moitié, puis calcule."]);

// 6. 9.7 L2 num, CR 3: inscribed angle where the reflex central angle is the one to halve.
E("u8-inscribed-reflex", 8, ["9.7"], 2, "gen", function () {
  var th = pick([22, 26, 30, 34, 38, 42, 46, 50, 54, 58, 62, 66, 70]);
  var rot = pick([0, 20, 40, 60, 80, 100]);
  var mode = pick(["minor", "reflex", "minorC"]);
  var aA = 270 - th + rot, aB = 270 + th + rot;
  var A = u8P(aA), B = u8P(aB);
  var minor = 2 * th, reflex = 360 - minor, ans = reflex / 2;
  var C, angs, prompt, solution;
  if (mode === "minor") {
    C = u8P(90 + rot); ans = th;
    angs = [{ v: "O", a1: aA, a2: aB, r: 0.3, lr: 0.52, label: fmtD(minor) + "°" }];
    prompt = "Dans le diagramme, O est le centre du cercle et l'angle au centre AOB mesure \\(" + fmtD(minor) + "^{\\circ}\\). Le point C est sur l'arc majeur AB (l'arc le plus long entre A et B). Trouve la mesure de l'angle inscrit ACB, en degrés.";
    solution = "Le point C est sur l'arc majeur, donc l'angle ACB intercepte l'arc mineur AB et vaut la moitié de son angle au centre : \\[ \\begin{aligned} \\angle ACB &= " + fmtD(minor) + "^{\\circ} \\div 2 \\\\ &= " + fmtD(th) + "^{\\circ} \\end{aligned} \\] Donc l'angle ACB mesure <b>\\(" + fmtD(th) + "^{\\circ}\\)</b>.";
  } else if (mode === "reflex") {
    C = u8P(270 + rot);
    angs = [{ v: "O", a1: aB, a2: aB + reflex, r: 0.34, lr: 0.6, label: fmtD(reflex) + "°" }];
    prompt = "Dans le diagramme, O est le centre du cercle. L'angle au centre marqué AOB est l'angle réflexe (plus grand que \\(180^{\\circ}\\)) et il mesure \\(" + fmtD(reflex) + "^{\\circ}\\). Le point C est sur l'arc mineur AB. Trouve la mesure de l'angle inscrit ACB, en degrés.";
    solution = "L'angle ACB intercepte l'arc majeur AB, donc il vaut la moitié de l'angle au centre réflexe sur ce même arc : \\[ \\begin{aligned} \\angle ACB &= " + fmtD(reflex) + "^{\\circ} \\div 2 \\\\ &= " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle ACB mesure <b>\\(" + fmtD(ans) + "^{\\circ}\\)</b>.";
  } else {
    C = u8P(270 + rot);
    angs = [{ v: "O", a1: aA, a2: aB, r: 0.3, lr: 0.52, label: fmtD(minor) + "°" }];
    prompt = "Dans le diagramme, O est le centre du cercle et l'angle au centre marqué AOB mesure \\(" + fmtD(minor) + "^{\\circ}\\). Le point C est sur l'arc mineur AB (l'arc le plus court entre A et B), donc l'angle ACB intercepte l'arc majeur AB. Trouve la mesure de l'angle ACB, en degrés.";
    solution = "L'angle ACB intercepte l'arc majeur, donc trouve d'abord l'angle au centre réflexe sur cet arc, puis prends sa moitié : \\[ \\begin{aligned} \\text{réflexe } \\angle AOB &= 360^{\\circ} - " + fmtD(minor) + "^{\\circ} = " + fmtD(reflex) + "^{\\circ} \\\\ \\angle ACB &= " + fmtD(reflex) + "^{\\circ} \\div 2 = " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle ACB mesure <b>\\(" + fmtD(ans) + "^{\\circ}\\)</b>.";
  }
  var fig = u8Fig({ pts: { A: A, B: B, C: C }, segs: [["O", "A"], ["O", "B"], ["C", "A"], ["C", "B"]], angles: angs });
  var q = numq(prompt, ans, 0.01, solution, { mode: "reflex-" + mode, th: th, rot: rot });
  q.figure = fig;
  return q;
}, ["Un angle inscrit vaut la moitié de l'angle au centre sur le même arc, et l'arc qu'il intercepte décide quel angle au centre utiliser.", "Vérifie sur quel arc C se trouve : l'angle inscrit utilise l'angle au centre sur l'arc opposé, l'angle réflexe au besoin."]);

// 7. 9.8 L2 num, CR 2: angle in a semicircle is a right angle.
E("u8-semicircle-angle", 8, ["9.8"], 1, "gen", function () {
  var gam = pick([44, 52, 60, 68, 76, 84, 96, 104, 112, 120, 128, 136]);
  var rot = pick([0, 14, -14, 28]);
  var atA = Math.random() < 0.5;
  var A = u8Rot([-1, 0], rot), B = u8Rot([1, 0], rot), C = u8Rot(u8P(gam), rot);
  var angA = gam / 2, angB = 90 - angA;
  var given = atA ? angA : angB, ans = atA ? angB : angA;
  var gv = atA ? "A" : "B", ask = atA ? "B" : "A";
  var angs = [{ v: gv, a1: u8Dir(pts0(gv), C), a2: u8Dir(pts0(gv), pts0(ask)), r: 0.3, lr: 0.55, label: fmtD(given) + "°" }];
  function pts0(n) { return n === "A" ? A : (n === "B" ? B : C); }
  var fig = u8Fig({
    pts: { A: A, B: B, C: C }, segs: [["A", "B"], ["A", "C"], ["B", "C"]], angles: angs,
    rightMarks: [{ v: "C", a1: u8Dir(C, A), a2: u8Dir(C, B) }]
  });
  var prompt = "Dans le diagramme, AB est un diamètre du cercle de centre O, et C est un point sur le cercle. L'angle " + gv + " mesure \\(" + fmtD(given) + "^{\\circ}\\). Trouve la mesure de l'angle " + ask + ", en degrés.";
  var solution = "Un angle inscrit dans un demi-cercle est un angle droit, donc l'angle C mesure \\(90^{\\circ}\\). La somme des angles du triangle ABC est \\(180^{\\circ}\\) : \\[ \\begin{aligned} \\angle " + ask + " &= 180^{\\circ} - 90^{\\circ} - " + fmtD(given) + "^{\\circ} \\\\ &= " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle " + ask + " mesure <b>\\(" + fmtD(ans) + "^{\\circ}\\)</b>.";
  var q = numq(prompt, ans, 0.01, solution, { mode: "semicircle-" + gv, gam: gam, rot: rot });
  q.figure = fig;
  return q;
}, ["Un angle inscrit dans un demi-cercle est un angle droit, donc l'angle C mesure 90 degrés.", "Utilise la somme des angles d'un triangle : soustrais 90 et l'angle donné de 180."]);

// 8. 9.9 L2 MC, CR 2: inscribed angles on the same arc are equal.
E("u8-same-arc-angles", 8, ["9.9"], 1, "gen", function () {
  var v = pick([18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 62, 64, 66, 68, 70, 72]);
  var rot = pick([0, 18, 36, 54, 72, 90]);
  var A = u8P(200 + rot), B = u8P(340 + rot), C = u8P(80 + rot), D = u8P(135 + rot);
  var fig = u8Fig({
    pts: { A: A, B: B, C: C, D: D }, segs: [["C", "A"], ["C", "B"], ["D", "A"], ["D", "B"]],
    angles: [{ v: "C", a1: u8Dir(C, A), a2: u8Dir(C, B), r: 0.3, lr: 0.55, label: fmtD(v) + "°" },
             { v: "D", a1: u8Dir(D, A), a2: u8Dir(D, B), r: 0.3, lr: 0.55, label: "?" }]
  });
  var prompt = "Dans le diagramme, C et D sont des points du même côté de la corde AB, donc les angles inscrits ACB et ADB interceptent tous les deux le même arc AB. L'angle ACB mesure \\(" + fmtD(v) + "^{\\circ}\\). Quelle est la mesure de l'angle ADB ?";
  var solution = "Les angles inscrits qui interceptent le même arc sont égaux, donc l'angle ADB a la même mesure que l'angle ACB : <b>\\(" + fmtD(v) + "^{\\circ}\\)</b>.";
  var q = mcq(prompt,
    { t: "\\(" + fmtD(v) + "^{\\circ}\\)", fb: "Exact. Les angles inscrits sur le même arc sont égaux." },
    [
      { t: "\\(" + fmtD(v / 2) + "^{\\circ}\\)", fb: "On prend la moitié pour comparer un angle au centre à un angle inscrit ; ces deux angles sont tous les deux inscrits sur le même arc." },
      { t: "\\(" + fmtD(2 * v) + "^{\\circ}\\)", fb: "Doubler donne l'angle au centre sur cet arc, pas un autre angle inscrit." },
      { t: "\\(" + fmtD(180 - v) + "^{\\circ}\\)", fb: "C'est l'angle supplémentaire de cet angle ; les angles sur le même arc sont égaux, pas supplémentaires." }
    ],
    solution, { mode: "same-arc", v: v, rot: rot });
  q.figure = fig;
  return q;
}, ["Utilise la propriété du même arc : compare les deux angles inscrits qui interceptent l'arc AB.", "Les deux angles ont leur sommet sur le cercle et leurs côtés passent par A et par B."]);

// 9. 9.5 L2 num, CR 3: two-step chord problem through the sagitta MD.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.5 names solving a problem involving application of one or more of the circle properties; the chain (radius minus the sagitta, the perpendicular bisector property, Pythagoras, double) is the unit's standard chord problem.
// LEVELBASIS: u8-chord-two-step=chord length from the radius and sagitta by Pythagoras (9.5)
E("u8-chord-two-step", 8, ["9.5"], 2, "gen", function () {
  var tr = pick(U8_TRIPLES), k = pick([1, 2]);
  var d = tr[0] * k, half = tr[1] * k, r = tr[2] * k;
  if (Math.random() < 0.5) { var tmp = d; d = half; half = tmp; }
  var md = r - d, tilt = pick([0, 15, -15]);
  var A = u8Rot([-half / r, d / r], tilt), B = u8Rot([half / r, d / r], tilt), D = u8Rot([0, 1], tilt);
  var fig = u8Fig({
    pts: { A: A, B: B, D: D }, segs: [["A", "B"], ["O", "A"], ["M", "D"]], perp: ["A", "B"],
    sideLabs: [{ a: "O", b: "A", text: fmtD(r) + " cm", off: 15 }, { a: "M", b: "D", text: fmtD(md) + " cm", off: 15 }]
  });
  var prompt = "Dans le diagramme, AB est une corde d'un cercle de centre O et de rayon \\(" + fmtD(r) + "\\) cm. La droite qui part de O, perpendiculaire à AB, rencontre AB en M et rencontre le cercle en D, avec \\(MD = " + fmtD(md) + "\\) cm. Trouve la longueur de la corde AB, en centimètres.";
  var solution = "Trouve d'abord OM : OD est un rayon, donc \\(OM = OD - MD\\). Utilise ensuite le triangle rectangle OMA, et rappelle-toi que la perpendiculaire qui va du centre coupe la corde en deux parties égales : \\[ \\begin{aligned} OM &= " + fmtD(r) + " - " + fmtD(md) + " = " + fmtD(d) + " \\\\ AM^{2} &= " + fmtD(r) + "^{2} - " + fmtD(d) + "^{2} = " + fmtD(r * r - d * d) + " \\\\ AM &= " + fmtD(half) + " \\\\ AB &= 2 \\times " + fmtD(half) + " = " + fmtD(2 * half) + " \\end{aligned} \\] Donc la longueur de la corde est <b>" + fmtD(2 * half) + " cm</b>.";
  var q = numq(prompt, 2 * half, 0.01, solution, { mode: "chord-two-step", r: r, d: d, half: half, md: md, tilt: tilt });
  q.figure = fig;
  return q;
}, ["Travaille en deux étapes : une longueur d'abord, puis la propriété de la corde avec la perpendiculaire qui va du centre.", "OD est un rayon, donc soustrais MD de OD pour obtenir OM, puis utilise le triangle OMA."]);

// 10. 9.5 L2 MC, CR 2: tangent right angle, then central to inscribed.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.5 names the same performance; the deal chains the tangent right angle, the triangle angle sum, and the inscribed angle as half the central angle.
// LEVELBASIS: u8-tangent-central-inscribed=inscribed angle from a tangent configuration: right angle, central angle, halve (9.5)
E("u8-tangent-central-inscribed", 8, ["9.5"], 2, "gen", function () {
  var delta = pick([40, 50, 55, 65, 70, 75]);
  var tAng = pick([200, 230, 260, 290, 320]);
  var sgn = Math.random() < 0.5 ? 1 : -1;
  var T = u8P(tAng);
  var rayAng = tAng + sgn * delta;
  var U = u8P(rayAng);
  var s = 1 / Math.cos(delta * Math.PI / 180);
  var P = [U[0] * s, U[1] * s];
  var D = U;
  var midMinor = tAng + sgn * delta / 2;
  var C = u8P(midMinor + 180);
  var pAng = 90 - delta, ans = delta / 2;
  var fig = u8Fig({
    pts: { T: T, P: P, D: D, C: C }, segs: [["O", "T"], ["O", "P"], ["C", "T"], ["C", "D"]],
    tangentSeg: { at: "T", to: "P", beyond: 1.05, back: 0.3 },
    rightMarks: [{ v: "T", a1: u8Dir(T, [0, 0]), a2: u8Dir(T, P) }],
    angles: [{ v: "P", a1: u8Dir(P, T), a2: u8Dir(P, [0, 0]), r: 0.3, lr: 0.55, label: fmtD(pAng) + "°" },
             { v: "C", a1: u8Dir(C, T), a2: u8Dir(C, D), r: 0.3, lr: 0.55, label: "?" }]
  });
  var prompt = "Dans le diagramme, la droite qui passe par T et P est une tangente au cercle de centre O (une tangente touche le cercle en un seul point). La droite qui part de O et passe par P rencontre le cercle en D. L'angle OPT mesure \\(" + fmtD(pAng) + "^{\\circ}\\), et C est un point sur l'arc majeur TD. Trouve la mesure de l'angle inscrit TCD, en degrés.";
  var solution = "Le rayon qui va au point de tangence est perpendiculaire à la tangente, donc le triangle OTP est rectangle en T. Trouve d'abord l'angle au centre TOD, puis prends sa moitié, car l'angle inscrit sur le même arc vaut la moitié de l'angle au centre : \\[ \\begin{aligned} \\angle TOD &= 180^{\\circ} - 90^{\\circ} - " + fmtD(pAng) + "^{\\circ} = " + fmtD(delta) + "^{\\circ} \\\\ \\angle TCD &= " + fmtD(delta) + "^{\\circ} \\div 2 = " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle TCD mesure <b>\\(" + fmtD(ans) + "^{\\circ}\\)</b>.";
  var q = mcq(prompt,
    { t: "\\(" + fmtD(ans) + "^{\\circ}\\)", fb: "Exact. L'angle TCD est l'angle inscrit sur l'arc TD, donc il vaut la moitié de l'angle au centre TOD : \\(" + fmtD(delta) + "^{\\circ} \\div 2 = " + fmtD(ans) + "^{\\circ}\\)." },
    [
      { t: "\\(" + fmtD(delta) + "^{\\circ}\\)", fb: "C'est l'angle au centre TOD lui-même. L'angle inscrit sur le même arc vaut la moitié de l'angle au centre, donc il faut encore prendre la moitié de \\(" + fmtD(delta) + "^{\\circ}\\)." },
      { t: "\\(" + fmtD(pAng) + "^{\\circ}\\)", fb: "C'est l'angle OPT, l'angle en P dans le triangle rectangle OTP. La question demande l'angle inscrit TCD, qui vaut la moitié de l'angle au centre TOD." },
      { t: "\\(" + fmtD(180 - ans) + "^{\\circ}\\)", fb: "C'est l'angle supplémentaire de la réponse, \\(180^{\\circ} - " + fmtD(ans) + "^{\\circ}\\). L'angle TCD n'est pas supplémentaire à l'angle au centre ; il vaut la moitié de cet angle." }
    ],
    solution, { mode: "tangent-central-inscribed", delta: delta, tAng: tAng, sgn: sgn });
  q.figure = fig;
  return q;
}, ["Combine deux propriétés : le rayon qui va au point de tangence forme un angle droit avec la tangente, et un angle inscrit vaut la moitié de l'angle au centre sur le même arc.", "Utilise d'abord la somme des angles dans le triangle rectangle OTP pour trouver l'angle au centre TOD."]);

/* Bimodal build additions (Nov 19, 2026): five selected-response entries spread across the Unit 8 circle-geometry indicators, thinnest first (9.9, 9.4, 9.8, 9.6, 9.7; the thickest indicator, 9.5, is skipped). SME-flagged for the specialist pass. */

// 11. 9.9 L2 MC: inscribed angles on the same arc are equal, new point names.
E("u8-add-angles-meme-arc", 8, ["9.9"], 2, "gen", function () {
  var nm = pick([["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"], ["W", "X", "Y", "Z"]]);
  var N1 = nm[0], N2 = nm[1], N3 = nm[2], N4 = nm[3];
  var v = 2 * ri(22, 42); if (v === 60) v = 56; /* at v = 60 the supplement distractor (180 - v) would equal the double distractor (2v) and the option set would collapse to three; nudged, November 20, 2026 */
  var rot = pick([0, 18, 36, 54, 72, 90]);
  var A = u8P(270 - v + rot), B = u8P(270 + v + rot), C = u8P(90 + rot), D = u8P(150 + rot);
  var pts = {}; pts[N1] = A; pts[N2] = B; pts[N3] = C; pts[N4] = D;
  var fig = u8Fig({
    pts: pts, segs: [[N3, N1], [N3, N2], [N4, N1], [N4, N2]],
    angles: [{ v: N3, a1: u8Dir(C, A), a2: u8Dir(C, B), r: 0.3, lr: 0.55, label: fmtD(v) + "°" },
             { v: N4, a1: u8Dir(D, A), a2: u8Dir(D, B), r: 0.3, lr: 0.55, label: "?" }]
  });
  function deg(x) { return "\\(" + fmtD(x) + "^{\\circ}\\)"; }
  var prompt = "Dans le diagramme, " + N3 + " et " + N4 + " sont des points du même côté de la corde " + N1 + N2 + ", donc les angles inscrits " + N1 + N3 + N2 + " et " + N1 + N4 + N2 + " interceptent tous les deux le même arc " + N1 + N2 + ". L'angle " + N1 + N3 + N2 + " mesure " + deg(v) + ". Quelle est la mesure de l'angle " + N1 + N4 + N2 + " ?";
  var solution = "Les angles inscrits qui interceptent le même arc sont égaux, donc l'angle " + N1 + N4 + N2 + " a la même mesure que l'angle " + N1 + N3 + N2 + " : <b>" + deg(v) + "</b>.";
  var q = mcq(prompt,
    { t: deg(v), fb: "Exact. Les angles inscrits sur le même arc sont égaux." },
    [
      { t: deg(v / 2), fb: "On prend la moitié pour comparer un angle au centre à un angle inscrit ; ces deux angles sont tous les deux inscrits sur le même arc." },
      { t: deg(2 * v), fb: "Doubler donne l'angle au centre sur cet arc, pas un autre angle inscrit." },
      { t: deg(180 - v), fb: "C'est l'angle supplémentaire de cet angle ; les angles sur le même arc sont égaux, pas supplémentaires." }
    ],
    solution, { mode: "angles-meme-arc", v: v, rot: rot, nm: nm.join("") });
  q.figure = fig;
  return q;
}, ["Utilise la propriété du même arc : compare les deux angles inscrits qui interceptent le même arc.", "Les deux angles ont leur sommet sur le cercle et leurs côtés passent par les deux bouts de la corde."]);

// 12. 9.4 L2 MC: tangent right angle, then the third angle of the triangle.
E("u8-add-tangente-angle-centre", 8, ["9.4"], 2, "gen", function () {
  var g = 2 * ri(14, 31);
  var r = pick([5, 6, 7, 8, 9, 10, 11, 12]);
  var ans = 90 - g;
  var tAng = pick([205, 225, 245, 290, 310, 330]);
  var T = u8P(tAng);
  var sgn = Math.random() < 0.5 ? 1 : -1;
  var U = u8P(tAng + sgn * ans);
  var sc = 1 / Math.cos(ans * Math.PI / 180);
  var P = [U[0] * sc, U[1] * sc];
  var aOT = u8Dir([0, 0], T), aOP = u8Dir([0, 0], P);
  var dd = ((aOP - aOT) % 360 + 360) % 360;
  var arcA1 = aOT, arcA2 = aOP;
  if (dd > 180) { arcA1 = aOP; arcA2 = aOT; }
  var fig = u8Fig({
    pts: { T: T, P: P }, segs: [["O", "T"], ["O", "P"]], tangentSeg: { at: "T", to: "P", beyond: 1.05, back: 0.3 },
    rightMarks: [{ v: "T", a1: u8Dir(T, [0, 0]), a2: u8Dir(T, P) }],
    angles: [{ v: "P", a1: u8Dir(P, T), a2: u8Dir(P, [0, 0]), r: 0.3, lr: 0.55, label: fmtD(g) + "°" },
             { v: "O", a1: arcA1, a2: arcA2, r: 0.3, lr: 0.52, label: "?" }],
    sideLabs: [{ a: "O", b: "T", text: fmtD(r) + " cm", off: 15 }]
  });
  function deg(x) { return "\\(" + fmtD(x) + "^{\\circ}\\)"; }
  var prompt = "Dans le diagramme, P est un point à l'extérieur du cercle de centre O et de rayon \\(" + fmtD(r) + "\\) cm. La droite qui passe par P et T est une tangente (elle touche le cercle en un seul point, T). L'angle OPT mesure " + deg(g) + ". Trouve la mesure de l'angle TOP, en degrés.";
  var solution = "Le rayon qui va au point de tangence est perpendiculaire à la tangente, donc le triangle OTP est rectangle en T. La somme des angles du triangle donne : \\[ \\begin{aligned} \\angle TOP &= 180^{\\circ} - 90^{\\circ} - " + fmtD(g) + "^{\\circ} \\\\ &= " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle TOP mesure <b>" + deg(ans) + "</b>.";
  var q = mcq(prompt,
    { t: deg(ans), fb: "Exact. Le triangle OTP est rectangle en T, donc ses deux autres angles totalisent 90 degrés." },
    [
      { t: deg(g), fb: "C'est l'angle OPT donné dans le diagramme, pas l'angle au centre demandé." },
      { t: deg(90), fb: "C'est l'angle droit en T, formé par le rayon et la tangente, pas l'angle TOP." },
      { t: deg(180 - g), fb: "Cela soustrait l'angle donné de 180 degrés en oubliant l'angle droit en T." }
    ],
    solution, { mode: "tangente-angle-centre", g: g, r: r, tAng: tAng });
  q.figure = fig;
  return q;
}, ["Le rayon qui va au point de tangence est perpendiculaire à la tangente, donc le triangle OTP est rectangle en T.", "La somme des angles d'un triangle est de 180 degrés ; soustrais l'angle droit et l'angle donné."]);

// 13. 9.8 L2 MC: angle in a semicircle, MC version.
E("u8-add-demi-cercle-angle", 8, ["9.8"], 2, "gen", function () {
  var gam = pick([44, 52, 60, 68, 76, 84, 96, 104, 112, 120, 128, 136]);
  var rot = pick([0, 14, -14, 28]);
  var diam = pick([12, 14, 16, 18, 20, 22, 24, 26, 28, 30]);
  var atA = Math.random() < 0.5;
  var A = u8Rot([-1, 0], rot), B = u8Rot([1, 0], rot), C = u8Rot(u8P(gam), rot);
  var angA = gam / 2, angB = 90 - angA;
  var given = atA ? angA : angB, ans = atA ? angB : angA;
  var gv = atA ? "A" : "B", ask = atA ? "B" : "A";
  var gvPt = atA ? A : B, askPt = atA ? B : A;
  var fig = u8Fig({
    pts: { A: A, B: B, C: C }, segs: [["A", "B"], ["A", "C"], ["B", "C"]],
    angles: [{ v: gv, a1: u8Dir(gvPt, C), a2: u8Dir(gvPt, askPt), r: 0.3, lr: 0.55, label: fmtD(given) + "°" },
             { v: ask, a1: u8Dir(askPt, C), a2: u8Dir(askPt, gvPt), r: 0.3, lr: 0.55, label: "?" }],
    rightMarks: [{ v: "C", a1: u8Dir(C, A), a2: u8Dir(C, B) }]
  });
  function deg(x) { return "\\(" + fmtD(x) + "^{\\circ}\\)"; }
  var prompt = "Dans le diagramme, AB est un diamètre de \\(" + fmtD(diam) + "\\) cm du cercle de centre O, et C est un point sur le cercle. L'angle " + gv + " mesure " + deg(given) + ". Trouve la mesure de l'angle " + ask + ", en degrés.";
  var solution = "Un angle inscrit dans un demi-cercle est un angle droit, donc l'angle C mesure \\(90^{\\circ}\\). La somme des angles du triangle ABC est \\(180^{\\circ}\\) : \\[ \\begin{aligned} \\angle " + ask + " &= 180^{\\circ} - 90^{\\circ} - " + fmtD(given) + "^{\\circ} \\\\ &= " + fmtD(ans) + "^{\\circ} \\end{aligned} \\] Donc l'angle " + ask + " mesure <b>" + deg(ans) + "</b>.";
  var q = mcq(prompt,
    { t: deg(ans), fb: "Exact. L'angle en C est un angle droit, donc les deux autres angles du triangle totalisent 90 degrés." },
    [
      { t: deg(given), fb: "C'est l'angle donné dans le diagramme, pas l'angle demandé à l'autre bout du diamètre." },
      { t: deg(90), fb: "C'est l'angle en C, l'angle inscrit dans le demi-cercle, pas l'angle demandé." },
      { t: deg(180 - given), fb: "Cela soustrait l'angle donné de 180 degrés en oubliant l'angle droit en C." }
    ],
    solution, { mode: "demi-cercle-" + gv, gam: gam, rot: rot, diam: diam });
  q.figure = fig;
  return q;
}, ["Un angle inscrit dans un demi-cercle est un angle droit, donc l'angle C mesure 90 degrés.", "Utilise la somme des angles d'un triangle : soustrais 90 et l'angle donné de 180."]);

// 14. 9.6 L2 MC: chord length from the radius and the distance to the chord, MC version.
E("u8-add-corde-longueur-choix", 8, ["9.6"], 2, "gen", function () {
  var triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29]];
  var d = 6, half = 8, r = 10;
  for (var tries = 0; tries < 200; tries++) {
    var tr = pick(triples), k = pick([1, 2]);
    var dd = tr[0] * k, hh = tr[1] * k, rr = tr[2] * k;
    if (Math.random() < 0.5) { var tmp = dd; dd = hh; hh = tmp; }
    if (2 * hh < 10) continue;
    d = dd; half = hh; r = rr;
    break;
  }
  var chord = 2 * half;
  var tilt = pick([0, 15, -15, 30, -30]);
  var frame = pick(["cercle", "fenetre", "poutre"]);
  var A = u8Rot([-half / r, d / r], tilt), B = u8Rot([half / r, d / r], tilt);
  var fig = u8Fig({
    pts: { A: A, B: B }, segs: [["A", "B"], ["O", "A"]], perp: ["A", "B"],
    sideLabs: [{ a: "O", b: "A", text: fmtD(r) + " cm", off: 15 }, { a: "O", b: "M", text: fmtD(d) + " cm", off: 15 }, { a: "A", b: "B", text: "?", off: 15 }]
  });
  var intro;
  if (frame === "fenetre") intro = "Dans le diagramme, une fenêtre circulaire de centre O a une barre droite AB qui est une corde du cercle. Le rayon mesure \\(" + fmtD(r) + "\\) cm. La perpendiculaire qui part de O rencontre AB en M, et \\(OM = " + fmtD(d) + "\\) cm.";
  else if (frame === "poutre") intro = "Dans le diagramme, une poutre droite AB est une corde d'un cercle de centre O et de rayon \\(" + fmtD(r) + "\\) cm. La perpendiculaire qui part de O rencontre AB en M, et \\(OM = " + fmtD(d) + "\\) cm.";
  else intro = "Dans le diagramme, AB est une corde d'un cercle de centre O et de rayon \\(" + fmtD(r) + "\\) cm. La perpendiculaire qui part de O rencontre AB en M, et \\(OM = " + fmtD(d) + "\\) cm.";
  var prompt = intro + " Trouve la longueur de la corde AB, en centimètres.";
  var solution = "La perpendiculaire qui va du centre coupe la corde en deux parties égales, donc \\(AM = MB\\). Le triangle OMA est rectangle en M : \\[ \\begin{aligned} AM^{2} &= OA^{2} - OM^{2} \\\\ &= " + fmtD(r) + "^{2} - " + fmtD(d) + "^{2} = " + fmtD(r * r - d * d) + " \\\\ AM &= " + fmtD(half) + " \\\\ AB &= 2 \\times " + fmtD(half) + " = " + fmtD(chord) + " \\end{aligned} \\] Donc la longueur de la corde est <b>" + fmtD(chord) + " cm</b>.";
  var q = mcq(prompt,
    { t: fmtD(chord) + " cm", fb: "Exact. La demi-corde vient du théorème de Pythagore, puis elle est doublée." },
    [
      { t: fmtD(half) + " cm", fb: "C'est seulement la demi-corde AM ; la perpendiculaire coupe la corde en deux, donc il faut doubler cette valeur." },
      { t: fmtD(2 * r) + " cm", fb: "C'est le diamètre du cercle, le double du rayon, et non la longueur de cette corde." },
      { t: fmtD(d + half) + " cm", fb: "Cela additionne la distance OM et la demi-corde, ce qui ne donne pas la longueur de la corde." }
    ],
    solution, { mode: "corde-longueur-choix", r: r, d: d, half: half, tilt: tilt, frame: frame });
  q.figure = fig;
  return q;
}, ["La perpendiculaire qui va du centre à une corde coupe la corde en deux parties égales, et elle forme un triangle rectangle avec un rayon.", "Trouve AM avec le théorème de Pythagore dans le triangle OMA, puis double-le pour obtenir toute la corde."]);

// 15. 9.7 L2 MC: central angle and inscribed angle on the same arc, MC version.
E("u8-add-angle-inscrit-centre-choix", 8, ["9.7"], 2, "gen", function () {
  var nm = pick([["A", "B", "C"], ["K", "L", "M"], ["P", "Q", "R"], ["W", "X", "Y"]]);
  var N1 = nm[0], N2 = nm[1], N3 = nm[2];
  var th = 2 * ri(12, 22), cen = 2 * th;
  var rot = pick([0, 15, 30, 45, 60, 75, 90, 105]);
  var dbl = Math.random() < 0.5;
  var A = u8P(270 - th + rot), B = u8P(270 + th + rot), C = u8P(90 + rot);
  var pts = {}; pts[N1] = A; pts[N2] = B; pts[N3] = C;
  var aO = [{ v: "O", a1: u8Dir([0, 0], A), a2: u8Dir([0, 0], B), r: 0.3, lr: 0.52, label: dbl ? "?" : fmtD(cen) + "°" }];
  var aC = [{ v: N3, a1: u8Dir(C, A), a2: u8Dir(C, B), r: 0.3, lr: 0.52, label: dbl ? fmtD(th) + "°" : "?" }];
  var fig = u8Fig({ pts: pts, segs: [["O", N1], ["O", N2], [N3, N1], [N3, N2]], angles: aO.concat(aC) });
  function deg(x) { return "\\(" + fmtD(x) + "^{\\circ}\\)"; }
  var cenName = N1 + "O" + N2, insName = N1 + N3 + N2;
  var prompt, solution, keyT, ds;
  if (!dbl) {
    prompt = "Dans le diagramme, O est le centre du cercle. L'angle " + cenName + " est un angle au centre (son sommet est au centre) et il mesure " + deg(cen) + ". L'angle " + insName + " est un angle inscrit (son sommet est sur le cercle) qui intercepte le même arc " + N1 + N2 + ". Quelle est la mesure de l'angle " + insName + " ?";
    solution = "L'angle au centre sur un arc vaut le double de l'angle inscrit sur le même arc : \\[ \\begin{aligned} \\angle " + insName + " &= " + fmtD(cen) + "^{\\circ} \\div 2 \\\\ &= " + fmtD(th) + "^{\\circ} \\end{aligned} \\] Donc l'angle " + insName + " mesure <b>" + deg(th) + "</b>.";
    keyT = deg(th);
    ds = [
      { t: deg(cen), fb: "C'est l'angle au centre donné ; l'angle inscrit sur le même arc vaut la moitié de cette mesure." },
      { t: deg(th / 2), fb: "Cela prend la moitié une deuxième fois ; une seule division par 2 sépare l'angle au centre de l'angle inscrit." },
      { t: deg(180 - cen), fb: "C'est l'angle supplémentaire de l'angle au centre, pas la moitié demandée." }
    ];
  } else {
    prompt = "Dans le diagramme, O est le centre du cercle. L'angle " + insName + " est un angle inscrit (son sommet est sur le cercle) et il mesure " + deg(th) + ". L'angle " + cenName + " est un angle au centre (son sommet est au centre) qui intercepte le même arc " + N1 + N2 + ". Quelle est la mesure de l'angle " + cenName + " ?";
    solution = "L'angle au centre sur un arc vaut le double de l'angle inscrit sur le même arc : \\[ \\begin{aligned} \\angle " + cenName + " &= 2 \\times " + fmtD(th) + "^{\\circ} \\\\ &= " + fmtD(cen) + "^{\\circ} \\end{aligned} \\] Donc l'angle " + cenName + " mesure <b>" + deg(cen) + "</b>.";
    keyT = deg(cen);
    ds = [
      { t: deg(th), fb: "C'est l'angle inscrit donné ; l'angle au centre sur le même arc vaut le double de cette mesure." },
      { t: deg(th / 2), fb: "Cela prend la moitié de l'angle inscrit, mais l'angle au centre est plus grand que l'angle inscrit, pas plus petit." },
      { t: deg(180 - th), fb: "C'est l'angle supplémentaire de l'angle inscrit, pas le double demandé." }
    ];
  }
  var q = mcq(prompt,
    { t: keyT, fb: "Exact. L'angle au centre sur un arc vaut le double de l'angle inscrit sur le même arc." },
    ds, solution, { mode: dbl ? "inscrit-vers-centre" : "centre-vers-inscrit", th: th, rot: rot, nm: nm.join("") });
  q.figure = fig;
  return q;
}, ["L'angle au centre qui intercepte un arc vaut le double de l'angle inscrit qui intercepte le même arc.", "Décide si l'angle demandé est le double ou la moitié, puis calcule."]);

/*
TRANSLATOR NOTES
- Judgement calls (glossary silent): "subjective judgement" = jugement subjectif; "spinner" = roulette; "draw / pick (cards, marbles)" = piger; "self checkout" = caisse libre-service; "odds statement" in hints rendered as cote.
- Number formatting: no fmt(, fmtF( or .toFixed( calls occur in this chunk, so no fmtD/fmtDF rewrites were needed, and no generated numbers exist to route through fmtD/fmtDF.
- Literal formatted numbers in static prose, for later reconciliation against the guides: percents 70 %, 55 %, 40 %, 52 %, 80 %, 75 %, 25 %, 60 %, 30 % (with repeats in options, feedback and solutions); decimal 7,5 (from 7.5, twice in the checkout variant); thousands: none; dollar amounts with $ sign: none (amounts are written in words, huit dollars and deux dollars).
- FMT-GEOM lines left: none.
- Unsure: original team variant phrase "lost ground in most close races" rendered as losing ground in close matches (matchs serres), keeping the same count logic; "3 in 5 chance" style rendered uniformly as "3 chances sur 5".
*/
