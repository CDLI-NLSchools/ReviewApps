// Math 9 (French) Unit 6 Linear Relations question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 3411 to 3904).
// CRMARKS: u6-pattern-word-total=2
// CRMARKS: u6-table-extend=3
// CRMARKS: u6-point-on-graph=2
// CRMARKS: u6-interpolate-graph=3
// CRMARKS: u6-two-plans-graph=3
// CRMARKS: u6-pattern-solve-n=3
// CRMARKS: u6-pattern-large=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-pattern-figure-expr=3
// CRMARKS: u6-context-equation=2
// CRMARKS: u6-equation-context=2
// CRMARKS: u6-table-equation=3
// CRMARKS: u6-graph-describe=3
// CRMARKS: u6-graph-equation=3
// CRMARKS: u6-extrapolate-graph=3
// CRMARKS: u6-add-interpolation-choix=2
// CRMARKS: u6-add-seuil-rentabilite=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-pattern-figure-expr=b
// BIMODAL: u6-context-equation=b
// BIMODAL: u6-equation-context=b
// BIMODAL: u6-table-equation=b
// BIMODAL: u6-graph-describe=b
// BIMODAL: u6-graph-equation=b
// BIMODAL: u6-extrapolate-graph=a
// BIMODAL: u6-add-interpolation-choix=a
// BIMODAL: u6-add-seuil-rentabilite=a
// Unit 6: Linear Relations (Math 9, NL). Entries only; helpers prefixed u6.
function u6lin(m, b, v) {
  var head = (m === 1 ? v : fmtD(m) + v);
  if (b > 0) return head + " + " + fmtD(b);
  if (b < 0) return head + " - " + fmtD(-b);
  return head;
}
function u6pick3(corr, cands) {
  var out = [], seen = {}; seen[corr] = 1;
  var sh = shuffle(cands);
  for (var i = 0; i < sh.length && out.length < 3; i++) {
    if (!seen[sh[i].t]) { seen[sh[i].t] = 1; out.push(sh[i]); }
  }
  return out.length === 3 ? out : null;
}
function u6graph(o) {
  var W = 360, H = 302, x0 = 56, y0 = 256, x1 = 338, y1 = 28;
  var sx = (x1 - x0) / o.xmax, sy = (y0 - y1) / o.ymax;
  function X(v) { return fmt(x0 + v * sx, 1); } /* FMT-GEOM */
  function Y(v) { return fmt(y0 - v * sy, 1); } /* FMT-GEOM */
  var xs = o.xstep || (o.xmax <= 10 ? 1 : 2);
  var ys = o.ystep || (o.ymax <= 12 ? 1 : (o.ymax <= 26 ? 2 : 5));
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graphique d\'une relation linéaire">';
  var g;
  for (g = xs; g < o.xmax; g += xs) s += '<line x1="' + X(g) + '" y1="' + y1 + '" x2="' + X(g) + '" y2="' + y0 + '" stroke="#dce8df" stroke-width="1"/>';
  for (g = ys; g < o.ymax; g += ys) s += '<line x1="' + x0 + '" y1="' + Y(g) + '" x2="' + x1 + '" y2="' + Y(g) + '" stroke="#dce8df" stroke-width="1"/>';
  (o.lines || []).forEach(function (L) {
    var pts = L.pts.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ");
    s += '<polyline points="' + pts + '" fill="none" stroke="' + (L.col || FIG_INK) + '" stroke-width="' + (L.w || 2.5) + '"' + (L.dash ? ' stroke-dasharray="7 5"' : "") + '/>';
    if (L.lab) { var lp = L.pts[L.pts.length - 1]; s += '<text x="' + fmt(x0 + lp[0] * sx - 4, 1) + '" y="' + fmt(y0 - lp[1] * sy - 10, 1) + '" font-size="12" font-weight="bold" fill="' + (L.col || FIG_INK) + '" text-anchor="end">' + L.lab + '</text>'; } /* FMT-GEOM */
  });
  (o.points || []).forEach(function (P) {
    s += '<circle cx="' + X(P.x) + '" cy="' + Y(P.y) + '" r="3.5" fill="' + (P.col || FIG_ACC) + '"/>';
    if (P.lab) s += '<text x="' + fmt(x0 + P.x * sx + 8, 1) + '" y="' + fmt(y0 - P.y * sy - 8, 1) + '" font-size="12" fill="' + FIG_INK + '">' + P.lab + '</text>'; /* FMT-GEOM */
  });
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  s += '<polygon points="' + x1 + ',' + y0 + ' ' + (x1 - 9) + ',' + (y0 - 4) + ' ' + (x1 - 9) + ',' + (y0 + 4) + '" fill="' + FIG_INK + '"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  s += '<polygon points="' + x0 + ',' + y1 + ' ' + (x0 - 4) + ',' + (y1 + 9) + ' ' + (x0 + 4) + ',' + (y1 + 9) + '" fill="' + FIG_INK + '"/>';
  for (g = 0; g <= o.xmax; g += xs) s += '<line x1="' + X(g) + '" y1="' + y0 + '" x2="' + X(g) + '" y2="' + (y0 + 5) + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + X(g) + '" y="' + (y0 + 20) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + g + '</text>';
  for (g = ys; g <= o.ymax; g += ys) s += '<line x1="' + (x0 - 5) + '" y1="' + Y(g) + '" x2="' + x0 + '" y2="' + Y(g) + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + (x0 - 10) + '" y="' + Y(g) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="end" dominant-baseline="central">' + g + '</text>';
  s += '<text x="' + x1 + '" y="' + (y0 + 38) + '" font-size="13" font-style="italic" fill="' + FIG_INK + '" text-anchor="end">' + (o.xlab || "x") + '</text>';
  s += '<text x="' + fmt(x0 - 4, 1) + '" y="' + (y1 - 10) + '" font-size="13" font-style="italic" fill="' + FIG_INK + '" text-anchor="middle">' + (o.ylab || "y") + '</text>'; /* FMT-GEOM */
  return s + '</svg>';
}
function u6stageFig(counts, item) {
  var sq = 15, gap = 3, per = 8, pad = 12, seg = 26;
  var widths = counts.map(function (c) { var cols = Math.min(per, c); return cols * (sq + gap) - gap; });
  var maxRows = 1;
  counts.forEach(function (c) { var r = Math.ceil(c / per); if (r > maxRows) maxRows = r; });
  var totW = pad * 2 + seg * (counts.length - 1);
  widths.forEach(function (w) { totW += w; });
  var H = 22 + (maxRows * (sq + gap) - gap) + 26;
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + totW + '" height="' + H + '" viewBox="0 0 ' + totW + ' ' + H + '" role="img" aria-label="Trois premières étapes d\'une régularité croissante">';
  var cx = pad;
  counts.forEach(function (c, i) {
    var w = widths[i], mid = fmt(cx + w / 2, 1); /* FMT-GEOM */
    s += '<text x="' + mid + '" y="12" font-size="12" font-weight="bold" fill="' + FIG_INK + '" text-anchor="middle">Étape ' + (i + 1) + '</text>';
    for (var k = 0; k < c; k++) {
      var col = k % per, row = Math.floor(k / per);
      s += '<rect x="' + (cx + col * (sq + gap)) + '" y="' + (22 + row * (sq + gap)) + '" width="' + sq + '" height="' + sq + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="1.2"/>';
    }
    s += '<text x="' + mid + '" y="' + (H - 6) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + c + ' ' + item + '</text>';
    cx += w + seg;
  });
  return s + '</svg>';
}

// 1. L1, 7.1: tile pattern in a figure, choose the expression for stage n.
E("u6-pattern-figure-expr", 6, ["7.1"], 2, "gen", function () {
  var item = pick(["tuiles", "points", "blocs", "jetons"]);
  var m = ri(2, 6), b = ri(1, 8), att = 0;
  while (m === b && att < 40) { m = ri(2, 6); b = ri(1, 8); att++; }
  if (m === b) { m = 3; b = 2; }
  var counts = [b + m, b + 2 * m, b + 3 * m];
  var corr = "\\(" + u6lin(m, b, "n") + "\\)";
  var ds = [
    { t: "\\(" + u6lin(b, m, "n") + "\\)", fb: "Cela échange la valeur de départ et le pas. Le nombre augmente de " + fmtD(m) + " à chaque étape, donc " + fmtD(m) + " multiplie n." },
    { t: "\\(" + u6lin(m, -b, "n") + "\\)", fb: "Cela soustrait la valeur de départ. La valeur de départ est ajoutée, car l'étape 1 est déjà plus qu'un seul pas." },
    { t: "\\(" + fmtD(m + b) + "n\\)", fb: "Cela met la valeur de départ dans le pas. La valeur de départ est ajoutée une fois, pas une fois par étape." }
  ];
  var sol = "Les nombres augmentent du même montant à chaque étape : \\[ \\begin{aligned} \\text{pas} &= " + counts[1] + " - " + counts[0] + " = " + fmtD(m) + " \\\\ \\text{départ} &= " + counts[0] + " - " + fmtD(m) + " = " + fmtD(b) + " \\end{aligned} \\] Donc le nombre de " + item + " à l'étape \\(n\\) est <b>" + corr + "</b>.";
  var q = mcq("Le diagramme montre les trois premières étapes d'une régularité faite avec des " + item + ". Quelle expression donne le nombre de " + item + " à l'étape \\(n\\) ?",
    { t: corr, fb: "Exact. La valeur de départ est " + fmtD(b) + " et chaque nouvelle étape ajoute " + fmtD(m) + "." }, ds, sol,
    { mode: "pattern-figure-expr", m: m, b: b, item: item });
  q.figure = u6stageFig(counts, item);
  return q;
}, ["Trouve de combien le nombre augmente d'une étape à l'autre ; cette augmentation est le pas.", "Pars de l'étape 1 et soustrais un pas pour obtenir la valeur de départ."]);

// 2. L2, 7.1, CR 2: pattern in words, total at a larger stage.
E("u6-pattern-word-total", 6, ["7.1"], 1, "gen", function () {
  var S = ri(4, 48), r = ri(2, 9), N = ri(11, 30);
  var ctx = pick([
    "Un pot d'épargne commence avec " + S + " $. Chaque semaine, on ajoute " + r + " $ au pot. Combien d'argent, en dollars, y a-t-il dans le pot après " + N + " semaines ?",
    "Un plant de tomate mesure " + S + " cm. Il grandit de " + r + " cm chaque semaine. Quelle est sa hauteur, en centimètres, après " + N + " semaines ?",
    "Une lectrice a terminé " + S + " pages d'un roman. Elle lit " + r + " pages de plus chaque jour. Combien de pages a-t-elle terminées après " + N + " jours ?",
    "Un réservoir d'eau contient " + S + " litres. Un tuyau ajoute " + r + " litres chaque heure. Combien de litres y a-t-il dans le réservoir après " + N + " heures ?"
  ]);
  var ans = S + r * N;
  var sol = "Commence avec le montant de départ, puis ajoute le pas une fois pour chaque étape : \\[ \\begin{aligned} \\text{total} &= " + S + " + " + fmtD(r) + " \\times " + N + " \\\\ &= " + S + " + " + fmtD(r * N) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc le total après " + N + " étapes est <b>" + fmtD(ans) + "</b>.";
  return numq(ctx, ans, 0.01, sol, { mode: "pattern-word-total", S: S, r: r, N: N });
}, ["Le total est le montant de départ plus le pas, ajouté une fois pour chaque étape.", "Multiplie d'abord le pas par le nombre d'étapes."]);

// 3. L1, 7.2: choose the equation for a simple cost context.
E("u6-context-equation", 6, ["7.2"], 1, "gen", function () {
  var B = ri(3, 40), R = ri(2, 15), att = 0;
  while (B === R && att < 40) { B = ri(3, 40); R = ri(2, 15); att++; }
  if (B === R) { B = 12; R = 3; }
  var ctx = pick([
    "Un trajet en taxi coûte des frais de base de " + B + " $, plus " + R + " $ pour chaque kilomètre parcouru. Soit \\(x\\) le nombre de kilomètres et \\(y\\) le coût total en dollars.",
    "Un gymnase demande des frais d'inscription de " + B + " $, plus " + R + " $ pour chaque cours suivi. Soit \\(x\\) le nombre de cours et \\(y\\) le coût total en dollars.",
    "Un plombier demande des frais de déplacement de " + B + " $, plus " + R + " $ pour chaque heure de travail. Soit \\(x\\) le nombre d'heures et \\(y\\) le coût total en dollars.",
    "Un chariot de collations demande " + B + " $ pour un plateau, plus " + R + " $ pour chaque boisson sur le plateau. Soit \\(x\\) le nombre de boissons et \\(y\\) le coût total en dollars."
  ]);
  var corr = "\\(y = " + u6lin(R, B, "x") + "\\)";
  var sol = "Les frais de " + B + " $ sont payés une fois, et le montant de " + R + " $ est payé \\(x\\) fois : \\[ \\begin{aligned} y &= " + B + " + " + fmtD(R) + "x \\end{aligned} \\] Donc l'équation est <b>" + corr + "</b>.";
  return mcq(ctx + " Quelle équation donne \\(y\\) ?",
    { t: corr, fb: "Exact. Les frais uniques sont la valeur de départ et le montant par unité est le pas." },
    [
      { t: "\\(y = " + u6lin(B, R, "x") + "\\)", fb: "Cela échange les deux montants. Les frais sont payés une fois, donc ils ne sont pas multipliés par x." },
      { t: "\\(y = " + B + " + " + R + " + x\\)", fb: "Cela additionne le taux au lieu de le multiplier par le nombre d'unités." },
      { t: "\\(y = " + fmtD(B + R) + "x\\)", fb: "Cela additionne les frais et le taux, puis multiplie la somme par x, donc les frais sont demandés à chaque unité." }
    ], sol, { mode: "context-equation", B: B, R: R });
}, ["Décide quel montant est payé une fois et quel montant est payé pour chaque unité.", "Le montant payé pour chaque unité multiplie x ; le montant unique reste seul."]);

// 4. L2, 7.3: given an equation, choose a context it could describe.
E("u6-equation-context", 6, ["7.3"], 1, "var", varset([
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 3x + 2\\) ?",
      { t: "Une plante mesure 2 cm à la première mesure, puis grandit de 3 cm chaque semaine. y est sa hauteur en centimètres après x semaines.", fb: "Exact. La valeur de départ est 2 et le pas est 3 chaque semaine." },
      [
        { t: "Une plante mesure 3 cm à la première mesure, puis grandit de 2 cm chaque semaine. y est sa hauteur en centimètres après x semaines.", fb: "Cette situation donne y = 2x + 3 : le départ et le pas sont échangés." },
        { t: "Un réservoir plein contient 2 L d'eau et se vide de 3 L chaque heure. y est l'eau qui reste dans le réservoir après x heures.", fb: "Se vider fait diminuer y, mais dans l'équation, y augmente de 3 à chaque pas." },
        { t: "Un magasin vend des cahiers à 3 $ chacun et des stylos à 2 $ chacun. y est le coût de x cahiers et de x stylos.", fb: "Ce coût est 3x + 2x, c'est-à-dire 5x, sans valeur de départ ajoutée une fois." }
      ],
      "Dans \\(y = 3x + 2\\), la valeur de départ est 2 et le pas est +3 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 2 + 3x \\end{aligned} \\] Donc la situation qui correspond est <b>la plante qui commence à 2 cm et grandit de 3 cm chaque semaine</b>.",
      { mode: "eq-context-plant" });
  },
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 5x + 10\\) ?",
      { t: "Un messager demande des frais de ramassage de 10 $, plus 5 $ pour chaque kilomètre. y est le montant total en dollars pour x kilomètres.", fb: "Exact. La valeur de départ est 10 et le pas est 5 par kilomètre." },
      [
        { t: "Un messager demande des frais de ramassage de 5 $, plus 10 $ pour chaque kilomètre. y est le montant total en dollars pour x kilomètres.", fb: "Cette situation donne y = 10x + 5 : les frais et le taux sont échangés." },
        { t: "Un pot d'épargne contient 10 $ et on retire 5 $ chaque semaine. y est l'argent qui reste dans le pot après x semaines.", fb: "Retirer de l'argent fait diminuer y, mais dans l'équation, y augmente de 5 à chaque pas." },
        { t: "Un magasin vend des chandails à 5 $ chacun et des chapeaux à 10 $ chacun. y est le coût de x chandails et de x chapeaux.", fb: "Ce coût est 5x + 10x, c'est-à-dire 15x, sans frais ajoutés une fois." }
      ],
      "Dans \\(y = 5x + 10\\), la valeur de départ est 10 et le pas est +5 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 10 + 5x \\end{aligned} \\] Donc la situation qui correspond est <b>le messager avec des frais de 10 $ et 5 $ par kilomètre</b>.",
      { mode: "eq-context-courier" });
  },
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 2x + 7\\) ?",
      { t: "Un pot commence avec 7 $ dedans, et on ajoute 2 $ chaque semaine. y est le montant dans le pot après x semaines.", fb: "Exact. La valeur de départ est 7 et le pas est 2 chaque semaine." },
      [
        { t: "Un pot commence avec 2 $ dedans, et on ajoute 7 $ chaque semaine. y est le montant dans le pot après x semaines.", fb: "Cette situation donne y = 7x + 2 : le départ et le pas sont échangés." },
        { t: "Une corde de 7 m est coupée en morceaux de 2 m chacun. y est le nombre de morceaux coupés dans x cordes.", fb: "Ce nombre dépend d'une division, et il n'a pas de valeur de départ de 7 ajoutée une fois." },
        { t: "Une classe achète 2 marqueurs pour chacun de x élèves et 7 pour chacun de x enseignants. y est le total de marqueurs.", fb: "Ce total est 2x + 7x, c'est-à-dire 9x, sans valeur de départ ajoutée une fois." }
      ],
      "Dans \\(y = 2x + 7\\), la valeur de départ est 7 et le pas est +2 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 7 + 2x \\end{aligned} \\] Donc la situation qui correspond est <b>le pot qui commence avec 7 $ et gagne 2 $ chaque semaine</b>.",
      { mode: "eq-context-jar" });
  },
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 4x + 1\\) ?",
      { t: "Un réservoir contient 1 L d'eau et se remplit à 4 L par minute. y est la quantité d'eau après x minutes.", fb: "Exact. La valeur de départ est 1 et le pas est 4 chaque minute." },
      [
        { t: "Un réservoir contient 4 L d'eau et se remplit à 1 L par minute. y est la quantité d'eau après x minutes.", fb: "Cette situation donne y = x + 4 : le départ et le pas sont échangés." },
        { t: "Un gâteau est partagé également entre 4 amis, et 1 part est gardée. y est la taille de chaque part.", fb: "Partager, c'est diviser, et les parts deviennent plus petites quand x augmente, contrairement à cette équation." },
        { t: "Un gymnase vend 4 laissez-passer le matin et 1 par heure après cela. y est le nombre vendu après x heures.", fb: "Cette formulation fait du 4 un montant unique pour le matin, ce qui échange les rôles de 4 et de 1." }
      ],
      "Dans \\(y = 4x + 1\\), la valeur de départ est 1 et le pas est +4 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 1 + 4x \\end{aligned} \\] Donc la situation qui correspond est <b>le réservoir qui commence avec 1 L et se remplit à 4 L par minute</b>.",
      { mode: "eq-context-tank" });
  },
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 6x + 3\\) ?",
      { t: "Un autobus a 3 passagers à son premier arrêt, et 6 passagers de plus montent à chaque arrêt après cela. y est le nombre de passagers après x arrêts.", fb: "Exact. La valeur de départ est 3 et le pas est 6 à chaque arrêt." },
      [
        { t: "Un autobus a 6 passagers à son premier arrêt, et 3 passagers de plus montent à chaque arrêt après cela. y est le nombre de passagers après x arrêts.", fb: "Cette situation donne y = 3x + 6 : le départ et le pas sont échangés." },
        { t: "Un boulanger met 6 petits pains dans chaque boîte et garde 3 boîtes de côté. y est le nombre de petits pains dans x boîtes au total.", fb: "Ce nombre est 6x avec 3 boîtes, et non 3 petits pains, gardés de côté ; l'équation ajoute 3 une fois à y." },
        { t: "Une équipe marque 6 points pour chacun de x matchs et 3 points pour chacune de x pratiques. y est le total de points marqués.", fb: "Ce total est 6x + 3x, c'est-à-dire 9x, sans valeur de départ ajoutée une fois." }
      ],
      "Dans \\(y = 6x + 3\\), la valeur de départ est 3 et le pas est +6 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 3 + 6x \\end{aligned} \\] Donc la situation qui correspond est <b>l'autobus qui commence avec 3 passagers et en gagne 6 à chaque arrêt</b>.",
      { mode: "eq-context-bus" });
  },
  function () {
    return mcq("Quelle situation peut être décrite par l'équation \\(y = 10x + 5\\) ?",
      { t: "La location d'une salle coûte des frais de réservation de 5 $, plus 10 $ pour chaque heure. y est le coût total en dollars pour x heures.", fb: "Exact. La valeur de départ est 5 et le pas est 10 par heure." },
      [
        { t: "La location d'une salle coûte des frais de réservation de 10 $, plus 5 $ pour chaque heure. y est le coût total en dollars pour x heures.", fb: "Cette situation donne y = 5x + 10 : les frais et le taux sont échangés." },
        { t: "Un laissez-passer de sentier coûte 5 $ pour chacun de x marcheurs, et le groupe paie aussi 10 $ pour le stationnement. y est le coût total en dollars.", fb: "Cette situation donne y = 5x + 10 : le coût par personne et le coût unique sont échangés." },
        { t: "Un kiosque de ferme vend des melons à 10 $ chacun et des petits fruits à 5 $ la boîte. y est le coût de x melons et de x boîtes de petits fruits.", fb: "Ce coût est 10x + 5x, c'est-à-dire 15x, sans frais ajoutés une fois." }
      ],
      "Dans \\(y = 10x + 5\\), la valeur de départ est 5 et le pas est +10 pour chaque augmentation de 1 de \\(x\\) : \\[ \\begin{aligned} y &= 5 + 10x \\end{aligned} \\] Donc la situation qui correspond est <b>la location de salle avec des frais de 5 $ et 10 $ par heure</b>.",
      { mode: "eq-context-hall" });
  }
]), ["Dans l'équation, le nombre ajouté une fois est la valeur de départ et le nombre qui multiplie x est le pas.", "Fais d'abord correspondre la valeur de départ : cherche la situation avec ce montant unique."]);

// 5. L1, 7.4: table of values as text lines, choose the equation.
E("u6-table-equation", 6, ["7.4"], 2, "gen", function () {
  var S = ri(1, 12), P = ri(2, 7), att = 0;
  while (S === P && att < 40) { S = ri(1, 12); P = ri(2, 7); att++; }
  if (S === P) { S = 4; P = 3; }
  var x0 = pick([0, 0, 1]);
  var xs = [], ys = [];
  for (var k = 0; k < 5; k++) { xs.push(x0 + k); ys.push(S + P * (x0 + k)); }
  var corr = "\\(y = " + u6lin(P, S, "x") + "\\)";
  var startNote = x0 === 0
    ? "Quand \\(x = 0\\), \\(y = " + S + "\\), donc la valeur de départ est " + S + "."
    : "En prolongeant la régularité d'un pas vers l'arrière, quand \\(x = 0\\), \\(y = " + ys[0] + " - " + P + " = " + S + "\\), donc la valeur de départ est " + S + ".";
  var sol = "Les valeurs de \\(y\\) augmentent du même montant chaque fois que \\(x\\) augmente de 1 : \\[ \\begin{aligned} \\text{pas} &= " + ys[1] + " - " + ys[0] + " = " + fmtD(P) + " \\end{aligned} \\] " + startNote + " Donc l'équation est <b>" + corr + "</b>.";
  var prompt = "Une table de valeurs d'une relation linéaire est montrée.<br>x: " + xs.join(", ") + "<br>y: " + ys.join(", ") + "<br>Quelle équation correspond à la table ?";
  return mcq(prompt,
    { t: corr, fb: "Exact. Le pas est " + fmtD(P) + " et la valeur de départ est " + fmtD(S) + "." },
    [
      { t: "\\(y = " + u6lin(S, P, "x") + "\\)", fb: "Cela échange la valeur de départ et le pas. Vérifie avec la première valeur de la table." },
      { t: "\\(y = " + u6lin(P, -S, "x") + "\\)", fb: "Cela soustrait la valeur de départ. Les valeurs de y sont plus grandes que le pas seul, donc le départ est ajouté." },
      { t: "\\(y = " + u6lin(P, S + P, "x") + "\\)", fb: "Le pas est correct, mais la valeur de départ est trop grande. Utilise la valeur de y quand x vaut 0." }
    ], sol, { mode: "table-equation", S: S, P: P, x0: x0 });
}, ["Trouve d'abord le pas : de combien y change-t-il quand x augmente de 1 ?", "La valeur de départ est la valeur de y quand x vaut 0 ; prolonge la régularité vers l'arrière si la table commence plus tard."]);

// 6. L2, 7.4, CR 3: table pattern, value beyond the table.
E("u6-table-extend", 6, ["7.4"], 2, "gen", function () {
  var S = ri(2, 15), P = ri(2, 8), X = ri(8, 15);
  var xs = [0, 1, 2, 3], ys = xs.map(function (x) { return S + P * x; });
  var ans = S + P * X;
  var sol = "Le pas est le changement de \\(y\\) pour chaque augmentation de 1 de \\(x\\), et la valeur de départ est la valeur de \\(y\\) à \\(x = 0\\) : \\[ \\begin{aligned} \\text{pas} &= " + ys[1] + " - " + ys[0] + " = " + fmtD(P) + " \\\\ y &= " + S + " + " + fmtD(P) + "x \\\\ y(" + X + ") &= " + S + " + " + fmtD(P) + "(" + X + ") \\\\ &= " + S + " + " + fmtD(P * X) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur à \\(x = " + X + "\\) est <b>" + fmtD(ans) + "</b>.";
  var prompt = "Une table de valeurs d'une relation linéaire est montrée.<br>x: " + xs.join(", ") + "<br>y: " + ys.join(", ") + "<br>La régularité se poursuit avec le même pas. Quelle est la valeur de y quand x = " + X + " ?";
  return numq(prompt, ans, 0.01, sol, { mode: "table-extend", S: S, P: P, X: X });
}, ["Construis d'abord l'équation à partir de la table : la valeur de départ plus le pas fois x.", "La valeur de départ est la valeur de y à x = 0, et le pas est le changement de y pour chaque +1 de x."]);

// 7. L2, 7.5: graphed relation, choose the description of its pattern.
E("u6-graph-describe", 6, ["7.5"], 2, "gen", function () {
  var ctxs = [
    { x: "heures", y: "km", xl: "heures", yl: "km" },
    { x: "minutes", y: "litres", xl: "minutes", yl: "L" },
    { x: "articles", y: "dollars", xl: "articles", yl: "$" },
    { x: "semaines", y: "centimètres", xl: "semaines", yl: "cm" }
  ];
  for (var att = 0; att < 300; att++) {
    var b = ri(1, 6), m = ri(1, 3), ctx = pick(ctxs);
    var corr = "Elle commence à " + fmtD(b) + " et augmente de " + fmtD(m) + " à chaque étape.";
    var cands = [
      { t: "Elle commence à " + fmtD(m) + " et augmente de " + fmtD(b) + " à chaque étape.", fb: "Cela échange le départ et le pas. La droite coupe l'axe des ordonnées à " + fmtD(b) + "." },
      { t: "Elle commence à " + fmtD(b) + " et augmente de " + fmtD(m + 1) + " à chaque étape.", fb: "Le départ est correct, mais vérifie la montée entre deux points voisins : elle est de " + fmtD(m) + ", et non de " + fmtD(m + 1) + "." },
      { t: "Elle commence à " + fmtD(b + 1) + " et augmente de " + fmtD(m) + " à chaque étape.", fb: "Le pas est correct, mais la droite coupe l'axe des ordonnées à " + fmtD(b) + ", et non à " + fmtD(b + 1) + "." },
      { t: "Elle commence à " + fmtD(b) + " et diminue de " + fmtD(m) + " à chaque étape.", fb: "La droite monte quand x augmente, donc les valeurs augmentent ; elles ne diminuent pas." },
      { t: "Elle commence à 0 et augmente de " + fmtD(m) + " à chaque étape.", fb: "Le pas est correct, mais la droite coupe l'axe des ordonnées à " + fmtD(b) + ", et non à 0." }
    ];
    var ds = u6pick3(corr, cands);
    if (!ds) continue;
    var xmax = 5, ymax = b + m * xmax;
    var pts = []; for (var k = 0; k <= xmax; k++) pts.push({ x: k, y: b + m * k });
    var sol = "Lis le départ là où la droite coupe l'axe des ordonnées, puis la montée entre deux points voisins : \\[ \\begin{aligned} \\text{départ} &= " + fmtD(b) + " \\\\ \\text{pas} &= " + fmtD(b + m) + " - " + fmtD(b) + " = " + fmtD(m) + " \\end{aligned} \\] Donc la régularité est <b>" + corr + "</b>";
    var q = mcq("Le graphique montre une relation linéaire. L'axe des abscisses est mesuré en " + ctx.x + " et l'axe des ordonnées en " + ctx.y + ". Quelle phrase décrit la régularité dans le graphique ?",
      { t: corr, fb: "Exact. L'ordonnée à l'origine est le départ, et la montée par étape est le pas." }, ds, sol,
      { mode: "graph-describe", b: b, m: m, ctx: ctx.x });
    q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [{ pts: pts.map(function (p) { return [p.x, p.y]; }) }], points: pts });
    return q;
  }
  var qf = mcq("Le graphique montre une relation linéaire. L'axe des abscisses est mesuré en heures et l'axe des ordonnées en km. Quelle phrase décrit la régularité dans le graphique ?",
    { t: "Elle commence à 2 et augmente de 1 à chaque étape.", fb: "Exact. L'ordonnée à l'origine est le départ, et la montée par étape est le pas." },
    [
      { t: "Elle commence à 1 et augmente de 2 à chaque étape.", fb: "Cela échange le départ et le pas." },
      { t: "Elle commence à 2 et augmente de 2 à chaque étape.", fb: "La montée entre deux points voisins est de 1, et non de 2." },
      { t: "Elle commence à 2 et diminue de 1 à chaque étape.", fb: "La droite monte, donc les valeurs augmentent." }
    ],
    "La droite coupe l'axe des ordonnées à 2 et monte de 1 par étape, donc la régularité est <b>Elle commence à 2 et augmente de 1 à chaque étape.</b>",
    { mode: "graph-describe", b: 2, m: 1, ctx: "heures" });
  var ptsf = []; for (var k2 = 0; k2 <= 5; k2++) ptsf.push({ x: k2, y: 2 + k2 });
  qf.figure = u6graph({ xmax: 5, ymax: 7, xlab: "heures", ylab: "km", lines: [{ pts: ptsf.map(function (p) { return [p.x, p.y]; }) }], points: ptsf });
  return qf;
}, ["La valeur de départ est là où la droite coupe l'axe des ordonnées.", "Choisis deux points voisins tracés et trouve de combien y monte de l'un à l'autre."]);

// 8. L2, 7.6: one graph drawn, choose its equation.
/* Solution reworked Nov 26, 2026 (Jason's ruling 3 on the Math 9 guide audit): the guide prescribes matching a graph to an equation by testing ordered pairs from the graph, and defers the slope y-intercept matching method to Grade 10. Prompt, options and key unchanged. */
E("u6-graph-equation", 6, ["7.6"], 2, "gen", function () {
  var ctxs = [
    { x: "heures", y: "km", xl: "heures", yl: "km" },
    { x: "minutes", y: "litres", xl: "minutes", yl: "L" },
    { x: "articles", y: "dollars", xl: "articles", yl: "$" },
    { x: "semaines", y: "centimètres", xl: "semaines", yl: "cm" }
  ];
  var ctx = pick(ctxs);
  var b = ri(1, 8), m = ri(1, 4), att = 0;
  while (b === m && att < 40) { b = ri(1, 8); m = ri(1, 4); att++; }
  if (b === m) { b = 5; m = 2; }
  var xmax = pick([4, 5, 6]), ymax = b + m * xmax;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push({ x: k, y: b + m * k });
  var corr = "\\(y = " + u6lin(m, b, "x") + "\\)";
  var sol = "Teste les points du graphique dans l'équation. La droite passe par (0, " + fmtD(b) + ") et (1, " + fmtD(b + m) + "). Pour \\(y = " + u6lin(m, b, "x") + "\\) : à \\(x = 0\\), \\(y = " + fmtD(m) + " \\times 0 + " + fmtD(b) + " = " + fmtD(b) + "\\), ce qui correspond au graphique ; à \\(x = 1\\), \\(y = " + fmtD(m) + " + " + fmtD(b) + " = " + fmtD(b + m) + "\\), ce qui correspond aussi. Les autres équations échouent à l'un de ces deux points. Donc l'équation de la droite est <b>" + corr + "</b>.";
  var q = mcq("Le graphique montre une relation linéaire. L'axe des abscisses est mesuré en " + ctx.x + " et l'axe des ordonnées en " + ctx.y + ". Quelle équation correspond à la droite tracée ?",
    { t: corr, fb: "Exact. La droite commence à " + fmtD(b) + " et monte de " + fmtD(m) + " à chaque pas de x." },
    [
      { t: "\\(y = " + u6lin(b, m, "x") + "\\)", fb: "Cela échange la valeur de départ et le pas. L'ordonnée à l'origine est " + fmtD(b) + "." },
      { t: "\\(y = " + u6lin(m, -b, "x") + "\\)", fb: "Cela soustrait la valeur de départ. La droite coupe l'axe des ordonnées au-dessus de zéro, à " + fmtD(b) + "." },
      { t: "\\(x = " + u6lin(m, b, "y") + "\\)", fb: "Cela échange les rôles de x et de y. Sur ce graphique, y dépend de x." }
    ], sol, { mode: "graph-equation", b: b, m: m, ctx: ctx.x, xmax: xmax });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [{ pts: pts.map(function (p) { return [p.x, p.y]; }) }], points: pts });
  return q;
}, ["Choisis deux points par lesquels la droite passe et teste-les dans chaque équation.", "Commence par le point où la droite coupe l'axe des ordonnées, puis teste un deuxième point de la même façon."]);

// 9. L2, 7.7, CR 2: sloped, horizontal or vertical graph; choose a point on it.
E("u6-point-on-graph", 6, ["7.7"], 1, "gen", function () {
  var kind = pick(["slope", "slope", "horiz", "vert"]);
  function pt(x, y) { return "(" + fmtD(x) + ", " + fmtD(y) + ")"; }
  if (kind === "slope") {
    for (var att = 0; att < 300; att++) {
      var b = ri(1, 5), m = ri(1, 3);
      var xmax = 6, ymax = b + m * xmax;
      var x0 = ri(2, 5), y0 = b + m * x0;
      var corr = pt(x0, y0);
      var raw = [[x0, y0 + 1], [x0, y0 - 1], [x0 + 1, y0], [x0 - 1, y0], [0, m], [y0, x0]];
      var cands = [];
      raw.forEach(function (c) {
        if (c[0] < 0 || c[1] < 0) return;
        if (b + m * c[0] === c[1]) return;
        cands.push({ t: pt(c[0], c[1]), fb: "Ce point n'est pas sur la droite. À x = " + fmtD(c[0]) + ", la droite a y = " + fmtD(b + m * c[0]) + "." });
      });
      var ds = u6pick3(corr, cands);
      if (!ds) continue;
      var sol = "Les points de la droite suivent sa régularité, en commençant à " + fmtD(b) + " et en montant de " + fmtD(m) + " par pas : \\[ \\begin{aligned} y(" + x0 + ") &= " + b + " + " + fmtD(m) + "(" + x0 + ") \\\\ &= " + fmtD(y0) + " \\end{aligned} \\] Donc un point du graphique est <b>" + corr + "</b>.";
      var q = mcq("Quel point se trouve sur le graphique montré ?", { t: corr, fb: "Exact. Ce point est exactement sur la droite." }, ds, sol, { mode: "point-slope", b: b, m: m, x0: x0 });
      q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: "x", ylab: "y", lines: [{ pts: [[0, b], [xmax, ymax]] }] });
      return q;
    }
  } else if (kind === "horiz") {
    var c = ri(2, 9), x0 = ri(1, 5);
    var corrH = pt(x0, c);
    var rawH = [[x0, c + 1], [x0, c + 2], [x0 + 1, c - 1], [c, x0], [x0 + 2, c + 3]];
    var candsH = [];
    rawH.forEach(function (cc) {
      if (cc[1] === c || cc[1] < 0) return;
      candsH.push({ t: pt(cc[0], cc[1]), fb: "Chaque point de cette droite a y = " + fmtD(c) + ", et ce point a y = " + fmtD(cc[1]) + "." });
    });
    var dsH = u6pick3(corrH, candsH);
    if (dsH) {
      var solH = "Le graphique est une droite horizontale : \\[ \\begin{aligned} y &= " + fmtD(c) + " \\end{aligned} \\] Chaque point de cette droite a \\(y = " + fmtD(c) + "\\), peu importe sa valeur de \\(x\\). Donc un point du graphique est <b>" + corrH + "</b>.";
      var qH = mcq("Quel point se trouve sur le graphique montré ?", { t: corrH, fb: "Exact. Sa valeur de y est " + fmtD(c) + ", comme chaque point de la droite." }, dsH, solH, { mode: "point-horiz", c: c, x0: x0 });
      qH.figure = u6graph({ xmax: 6, ymax: 12, xlab: "x", ylab: "y", lines: [{ pts: [[0, c], [6, c]] }] });
      return qH;
    }
  } else {
    var cv = ri(2, 5), y0v = ri(1, 10);
    var corrV = pt(cv, y0v);
    var rawV = [[cv + 1, y0v], [cv - 1, y0v], [y0v, cv], [cv + 2, y0v + 1]];
    var candsV = [];
    rawV.forEach(function (cc) {
      if (cc[0] === cv) return;
      candsV.push({ t: pt(cc[0], cc[1]), fb: "Chaque point de cette droite a x = " + fmtD(cv) + ", et ce point a x = " + fmtD(cc[0]) + "." });
    });
    var dsV = u6pick3(corrV, candsV);
    if (dsV) {
      var solV = "Le graphique est une droite verticale : \\[ \\begin{aligned} x &= " + fmtD(cv) + " \\end{aligned} \\] Chaque point de cette droite a \\(x = " + fmtD(cv) + "\\), peu importe sa valeur de \\(y\\). Donc un point du graphique est <b>" + corrV + "</b>.";
      var qV = mcq("Quel point se trouve sur le graphique montré ?", { t: corrV, fb: "Exact. Sa valeur de x est " + fmtD(cv) + ", comme chaque point de la droite." }, dsV, solV, { mode: "point-vert", c: cv, y0: y0v });
      qV.figure = u6graph({ xmax: 6, ymax: 12, xlab: "x", ylab: "y", lines: [{ pts: [[cv, 0], [cv, 12]] }] });
      return qV;
    }
  }
  var qf = mcq("Quel point se trouve sur le graphique montré ?", { t: "(3, 7)", fb: "Exact. Ce point est exactement sur la droite." },
    [
      { t: "(3, 6)", fb: "À x = 3, la droite a y = 7." },
      { t: "(3, 8)", fb: "À x = 3, la droite a y = 7." },
      { t: "(4, 7)", fb: "À x = 4, la droite a y = 9." }
    ],
    "La droite commence à 1 et monte de 2 par pas, donc à x = 3, y = 7. Un point du graphique est <b>(3, 7)</b>.",
    { mode: "point-slope", b: 1, m: 2, x0: 3 });
  qf.figure = u6graph({ xmax: 6, ymax: 13, xlab: "x", ylab: "y", lines: [{ pts: [[0, 1], [6, 13]] }] });
  return qf;
}, ["Pour une droite inclinée, utilise son départ et son pas pour trouver la valeur de y pour un x donné. Pour une droite horizontale ou verticale, vérifie quelle coordonnée reste la même.", "Décide d'abord quel type de droite c'est : inclinée, horizontale ou verticale."]);

// 10. L2, 7.8, CR 3: interpolate on a context graph.
E("u6-interpolate-graph", 6, ["7.8"], 1, "gen", function () {
  var ctxs = [
    { xl: "heures", yl: "km", prompt: "Le graphique montre la distance parcourue par un autobus depuis son départ du dépôt. L'axe des abscisses est le temps en heures et l'axe des ordonnées est la distance en kilomètres.", ask: "Combien de kilomètres l'autobus a-t-il parcourus après XQ heures ?" },
    { xl: "minutes", yl: "L", prompt: "Le graphique montre l'eau dans un réservoir pendant qu'il se remplit. L'axe des abscisses est le temps en minutes et l'axe des ordonnées est le volume en litres.", ask: "Combien de litres y a-t-il dans le réservoir après XQ minutes ?" },
    { xl: "photos", yl: "$", prompt: "Le graphique montre le coût de l'impression de photos. L'axe des abscisses est le nombre de photos et l'axe des ordonnées est le coût en dollars.", ask: "Quel est le coût de l'impression de XQ photos, en dollars ?" },
    { xl: "heures", yl: "cm", prompt: "Le graphique montre l'épaisseur de la neige pendant une tempête. L'axe des abscisses est le temps en heures et l'axe des ordonnées est l'épaisseur de la neige en centimètres.", ask: "Quelle est l'épaisseur de la neige après XQ heures, en centimètres ?" }
  ];
  var ctx = pick(ctxs);
  var b = ri(2, 10), m = ri(2, 5), xmax = 6, xq = ri(2, 5);
  var ymax = b + m * xmax, ans = b + m * xq;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push({ x: k, y: b + m * k });
  var sol = "Va horizontalement de \\(x = " + xq + "\\) jusqu'à la droite, puis descends jusqu'à l'axe des ordonnées. La régularité commence à " + fmtD(b) + " et avance par pas de " + fmtD(m) + " : \\[ \\begin{aligned} y &= " + b + " + " + fmtD(m) + "(" + xq + ") \\\\ &= " + b + " + " + fmtD(m * xq) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur à \\(x = " + xq + "\\) est <b>" + fmtD(ans) + "</b>.";
  var q = numq(ctx.prompt + " " + ctx.ask.replace("XQ", xq), ans, 0.01, sol, { mode: "interpolate", b: b, m: m, xq: xq, ctx: ctx.xl + "/" + ctx.yl });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [{ pts: pts.map(function (p) { return [p.x, p.y]; }) }], points: pts });
  return q;
}, ["Va horizontalement de la valeur de x donnée jusqu'à la droite, puis descends tout droit pour lire la valeur de y.", "Tu peux aussi utiliser la régularité : la valeur de départ plus le pas fois x."]);

// 11. L2, 7.9: extrapolate beyond the drawn range.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 7.9 names extrapolating the approximate value of one variable from a given graph given the value of the other; the deal reads the start and step off the drawn line and evaluates beyond the range.
// LEVELBASIS: u6-extrapolate-graph=extrapolate a linear graph beyond its drawn range (7.9)
E("u6-extrapolate-graph", 6, ["7.9"], 2, "gen", function () {
  var ctxs = [
    { xl: "heures", yl: "km", prompt: "Le graphique montre la distance parcourue par une camionnette de livraison lors d'un trajet sur l'autoroute. L'axe des abscisses est le temps en heures et l'axe des ordonnées est la distance en kilomètres.", ask: "Si la camionnette continue de la même façon, combien de kilomètres aura-t-elle parcourus après XQ heures ?" },
    { xl: "semaines", yl: "cm", prompt: "Le graphique montre la hauteur d'un tournesol pendant ses premières semaines. L'axe des abscisses est le temps en semaines et l'axe des ordonnées est la hauteur en centimètres.", ask: "Si le tournesol continue de grandir de la même façon, quelle sera sa hauteur à la semaine XQ, en centimètres ?" },
    { xl: "jours", yl: "$", prompt: "Le graphique montre l'argent dans un compte de collecte de fonds d'une classe. L'axe des abscisses est le temps en jours et l'axe des ordonnées est le montant en dollars.", ask: "Si le compte continue de grandir de la même façon, combien de dollars y aura-t-il après XQ jours ?" }
  ];
  var ctx = pick(ctxs);
  var b = ri(2, 12), m = ri(2, 6), xmax = 5, xq = ri(8, 12);
  var ymax = b + m * xmax, ans = b + m * xq;
  // Distractors sit in strict order on every draw (m >= 2 and xq >= 8):
  // start plus one step (b + m) < last drawn value (b + 5m) < one step
  // too few (ans - m) < extrapolated value (ans), so all four differ.
  var lastVal = b + m * xmax, shortVal = ans - m, oneStepVal = b + m;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push({ x: k, y: b + m * k });
  var sol = "La valeur demandée est au-delà de la partie tracée du graphique, donc prolonge la régularité. La relation commence à " + fmtD(b) + " et avance par pas de " + fmtD(m) + " : \\[ \\begin{aligned} y &= " + b + " + " + fmtD(m) + "x \\\\ y(" + xq + ") &= " + b + " + " + fmtD(m) + "(" + xq + ") \\\\ &= " + b + " + " + fmtD(m * xq) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur prédite à \\(x = " + xq + "\\) est <b>" + fmtD(ans) + "</b>.";
  var q = mcq(ctx.prompt + " " + ctx.ask.replace("XQ", xq),
    { t: fmtD(ans), fb: "Exact. La régularité commence à " + fmtD(b) + " et avance par pas de " + fmtD(m) + ", donc à x = " + xq + " la valeur est " + fmtD(b) + " + " + fmtD(m) + " x " + xq + " = " + fmtD(ans) + "." },
    [
      { t: fmtD(lastVal), fb: "C'est la dernière valeur vraiment tracée sur le graphique, à x = " + xmax + ". La question demande x = " + xq + ", qui est au-delà de l'intervalle tracé, donc continue de prolonger la régularité au lieu de t'arrêter là." },
      { t: fmtD(shortVal), fb: "Cela compte un pas de moins. Pour atteindre x = " + xq + ", il faut " + xq + " pas de " + fmtD(m) + " à partir du départ, et non " + (xq - 1) + " pas." },
      { t: fmtD(oneStepVal), fb: "C'est seulement la valeur de départ plus un pas, la valeur à x = 1. Le x demandé est " + xq + ", donc le pas de " + fmtD(m) + " doit être appliqué " + xq + " fois, et non une fois." }
    ], sol, { mode: "extrapolate", b: b, m: m, xq: xq, ctx: ctx.xl + "/" + ctx.yl });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [{ pts: pts.map(function (p) { return [p.x, p.y]; }) }], points: pts });
  return q;
}, ["La valeur de x demandée est après la fin du graphique tracé, donc trouve la régularité et prolonge-la.", "Trouve d'abord la valeur de départ et le pas dans la partie tracée du graphique."]);

// 12. L2, 7.10, CR 3: solve a problem by graphing two plans.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 7.10 names solving a problem by graphing a linear relation and analyzing the graph; each mode is the canonical two-line analysis.
// LEVELBASIS: u6-two-plans-graph=analyze two graphed plans: difference at a point or the break-even value (7.10)
E("u6-two-plans-graph", 6, ["7.10"], 2, "gen", function () {
  var ctxs = [
    { xl: "Go", yl: "$", thing: "phone plans", xu: "Go de données", prompt: "Le graphique montre le coût mensuel de deux forfaits de téléphone pour différentes quantités de données. L'axe des abscisses est les données utilisées en Go et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." },
    { xl: "jours", yl: "$", thing: "car rentals", xu: "jours loués", prompt: "Le graphique montre le coût de deux offres de location de voiture pour différentes durées de location. L'axe des abscisses est les jours loués et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." },
    { xl: "heures", yl: "$", thing: "bike rentals", xu: "heures louées", prompt: "Le graphique montre le coût de deux offres de location de vélo pour différents temps de location. L'axe des abscisses est les heures louées et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." }
  ];
  var ctx = pick(ctxs);
  var d = ri(1, 3), xs = ri(3, 7), bA = ri(0, 12), mB = ri(1, 4);
  var mA = mB + d, bB = bA + d * xs, ystar = bA + mA * xs;
  var xmax = xs + 3, ymax = bA + mA * xmax + d;
  var mode = pick(["breakeven-x", "breakeven-y", "difference"]);
  var prompt, ans, sol;
  if (mode === "breakeven-x") {
    prompt = ctx.prompt + " À combien de " + ctx.xu.split(" ")[0] + " les deux forfaits coûtent-ils le même prix ?";
    if (ctx.xu === "Go de données") prompt = ctx.prompt + " À combien de Go les deux forfaits coûtent-ils le même prix ?";
    if (ctx.xu === "jours loués") prompt = ctx.prompt + " Après combien de jours les deux forfaits coûtent-ils le même prix ?";
    if (ctx.xu === "heures louées") prompt = ctx.prompt + " Après combien d'heures les deux forfaits coûtent-ils le même prix ?";
    ans = xs;
    sol = "Les forfaits coûtent le même prix là où les deux droites se croisent : \\[ \\begin{aligned} " + bA + " + " + fmtD(mA) + "x &= " + bB + " + " + fmtD(mB) + "x \\\\ " + fmtD(mA) + "x - " + fmtD(mB) + "x &= " + bB + " - " + bA + " \\\\ " + fmtD(d) + "x &= " + fmtD(bB - bA) + " \\\\ x &= " + fmtD(xs) + " \\end{aligned} \\] Donc les deux forfaits coûtent le même prix à <b>" + fmtD(xs) + "</b>.";
  } else if (mode === "breakeven-y") {
    prompt = ctx.prompt + " Les deux forfaits coûtent le même prix à un point du graphique. Quel est ce coût, en dollars ?";
    ans = ystar;
    sol = "Trouve le coût là où les deux droites se croisent, avec l'un ou l'autre forfait : \\[ \\begin{aligned} y &= " + bA + " + " + fmtD(mA) + "(" + fmtD(xs) + ") \\\\ &= " + bA + " + " + fmtD(mA * xs) + " \\\\ &= " + fmtD(ystar) + " \\end{aligned} \\] Donc le coût où les forfaits sont égaux est <b>" + fmtDF(ystar, 2) + " $</b>.";
  } else {
    var u = xs + ri(1, 3);
    var cA = bA + mA * u, cB = bB + mB * u;
    prompt = ctx.prompt + " À " + u + " " + ctx.xu + ", de combien le forfait B est-il moins cher que le forfait A ? Donne la différence en dollars.";
    ans = cA - cB;
    sol = "Calcule le coût de chaque forfait à " + u + " " + ctx.xu + ", puis soustrais : \\[ \\begin{aligned} \\text{Plan A} &= " + bA + " + " + fmtD(mA) + "(" + u + ") = " + fmtD(cA) + " \\\\ \\text{Plan B} &= " + bB + " + " + fmtD(mB) + "(" + u + ") = " + fmtD(cB) + " \\\\ \\text{difference} &= " + fmtD(cA) + " - " + fmtD(cB) + " = " + fmtD(ans) + " \\end{aligned} \\] Donc le forfait B est moins cher de <b>" + fmtDF(ans, 2) + " $</b>.";
  }
  var q = numq(prompt, ans, 0.01, sol, { mode: "two-plans-" + mode, d: d, xs: xs, bA: bA, mA: mA, bB: bB, mB: mB, ctx: ctx.thing });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [
    { pts: [[0, bA], [xmax, bA + mA * xmax]], col: FIG_INK, lab: "Forfait A" },
    { pts: [[0, bB], [xmax, bB + mB * xmax]], col: FIG_ALT, dash: true, lab: "Forfait B" }
  ] });
  return q;
}, ["Chaque droite est un forfait : son départ est ses frais fixes et son pas est son taux.", "Là où les droites se croisent, les forfaits coûtent le même prix ; après ce point, la droite la plus basse est le forfait le moins cher."]);

// 13. L2, 8.23, CR 3: pictorial pattern in words, solve for the figure number.
E("u6-pattern-solve-n", 6, ["8.23"], 2, "gen", function () {
  var F = ri(4, 10), m = ri(2, 5), nT = ri(8, 20);
  var c2 = F + m, c3 = F + 2 * m, T = F + m * (nT - 1);
  var ctx = pick([
    { item: "matchsticks", prompt: "Un motif est construit avec des allumettes. La figure 1 utilise " + F + " allumettes, la figure 2 utilise " + c2 + " allumettes et la figure 3 utilise " + c3 + " allumettes. La régularité se poursuit de la même façon. Quel numéro de figure utilise exactement " + T + " allumettes ?" },
    { item: "tiles", prompt: "Un motif est construit avec des tuiles le long d'une bordure. La figure 1 utilise " + F + " tuiles, la figure 2 utilise " + c2 + " tuiles et la figure 3 utilise " + c3 + " tuiles. La régularité se poursuit de la même façon. Quel numéro de figure utilise exactement " + T + " tuiles ?" },
    { item: "dots", prompt: "Un motif de points grandit. La figure 1 a " + F + " points, la figure 2 a " + c2 + " points et la figure 3 a " + c3 + " points. La régularité se poursuit de la même façon. Quel numéro de figure a exactement " + T + " points ?" }
  ]);
  var sol = "Chaque nouvelle figure ajoute " + fmtD(m) + ", et la figure 1 utilise " + F + ". Soit \\(n\\) le numéro de figure : \\[ \\begin{aligned} " + F + " + " + fmtD(m) + "(n - 1) &= " + T + " \\\\ " + fmtD(m) + "(n - 1) &= " + T + " - " + F + " = " + fmtD(T - F) + " \\\\ n - 1 &= " + fmtD((T - F) / m) + " \\\\ n &= " + fmtD(nT) + " \\end{aligned} \\] Donc la figure qui utilise exactement " + T + " est <b>la figure " + fmtD(nT) + "</b>.";
  return numq(ctx.prompt, nT, 0.01, sol, { mode: "pattern-solve-n", F: F, m: m, nT: nT, item: ctx.item });
}, ["Écris d'abord une équation : le nombre de la première figure plus le pas fois le nombre de figures ajoutées.", "Le pas est la différence entre les nombres de deux figures voisines."]);

// 14. L2, 8.23, CR 2: fractional step size, solve for n or total at a large stage.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.23 names solving pattern problems using a linear equation; the taught first term plus step times (n - 1) model and its inversion are the standard pattern routine.
// LEVELBASIS: u6-pattern-large=solve a linear pattern at a large stage, or for the stage reaching a value (8.23)
E("u6-pattern-large", 6, ["8.23"], 2, "gen", function () {
  var Fh = ri(8, 24), sh = pick([3, 5, 7]);
  var F = Fh / 2, step = sh / 2;
  var c2 = (Fh + sh) / 2, c3 = (Fh + 2 * sh) / 2;
  var ctx = pick([
    "Un plan d'entraînement augmente chaque semaine. La sortie de la semaine 1 mesure " + fmtD(F) + " km, et chaque semaine, la sortie mesure " + fmtD(step) + " km de plus que la semaine précédente.",
    "Une jeune plante est mesurée chaque semaine. À la semaine 1, elle mesure " + fmtD(F) + " cm, et elle grandit de " + fmtD(step) + " cm chaque semaine."
  ]);
  var unit = ctx.indexOf("sortie") >= 0 ? "km" : "cm";
  if (Math.random() < 0.5) {
    var nT = ri(15, 36), T = (Fh + sh * (nT - 1)) / 2;
    var promptA = ctx + " Dans quelle semaine la valeur atteint-elle exactement " + fmtD(T) + " " + unit + " ?";
    var solA = "Soit \\(n\\) le numéro de semaine. La première valeur est " + fmtD(F) + " et le pas est " + fmtD(step) + " : \\[ \\begin{aligned} " + fmtD(F) + " + " + fmtD(step) + "(n - 1) &= " + fmtD(T) + " \\\\ " + fmtD(step) + "(n - 1) &= " + fmtD(T) + " - " + fmtD(F) + " = " + fmtD(T - F) + " \\\\ n - 1 &= " + fmtD((T - F) / step) + " \\\\ n &= " + fmtD(nT) + " \\end{aligned} \\] Donc la valeur atteint " + fmtD(T) + " " + unit + " à <b>la semaine " + fmtD(nT) + "</b>.";
    return numq(promptA, nT, 0.01, solA, { mode: "pattern-large-solve", Fh: Fh, sh: sh, nT: nT, unit: unit });
  }
  var N = ri(24, 60), ans = (Fh + sh * (N - 1)) / 2;
  var promptB = ctx + " Quelle est la valeur à la semaine " + N + ", en " + unit + " ?";
  var solB = "La première valeur est " + fmtD(F) + " et le pas est " + fmtD(step) + ", donc la semaine \\(n\\) a la valeur " + fmtD(F) + " plus le pas pris \\(n - 1\\) fois : \\[ \\begin{aligned} \\text{valeur} &= " + fmtD(F) + " + " + fmtD(step) + "(" + N + " - 1) \\\\ &= " + fmtD(F) + " + " + fmtD(step) + "(" + (N - 1) + ") \\\\ &= " + fmtD(F) + " + " + fmtD(step * (N - 1)) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur à la semaine " + N + " est <b>" + fmtD(ans) + " " + unit + "</b>.";
  return numq(promptB, ans, 0.01, solB, { mode: "pattern-large-total", Fh: Fh, sh: sh, N: N, unit: unit });
}, ["Écris la régularité comme une première valeur plus un pas pris une fois pour chaque passage à la semaine suivante.", "Pour trouver la semaine, défais les étapes en sens inverse : soustrais la première valeur, divise par le pas, puis ajoute 1."]);
/* Bimodal build additions (Nov 19, 2026): selected-response entries for the Unit 6 indicators with no SR entry (7.8 and 7.10). SME-flagged for the specialist pass. */

// 15. L2, 7.8: interpolate on a context graph, MC version.
E("u6-add-interpolation-choix", 6, ["7.8"], 2, "gen", function () {
  var ctxs = [
    { xl: "heures", yl: "km", prompt: "Le graphique montre la distance parcourue par un autobus depuis son départ du dépôt. L'axe des abscisses est le temps en heures et l'axe des ordonnées est la distance en kilomètres.", ask: "Combien de kilomètres l'autobus a-t-il parcourus après XQ heures ?" },
    { xl: "minutes", yl: "L", prompt: "Le graphique montre l'eau dans un réservoir pendant qu'il se remplit. L'axe des abscisses est le temps en minutes et l'axe des ordonnées est le volume en litres.", ask: "Combien de litres y a-t-il dans le réservoir après XQ minutes ?" },
    { xl: "photos", yl: "$", prompt: "Le graphique montre le coût de l'impression de photos. L'axe des abscisses est le nombre de photos et l'axe des ordonnées est le coût en dollars.", ask: "Quel est le coût de l'impression de XQ photos, en dollars ?" },
    { xl: "heures", yl: "cm", prompt: "Le graphique montre l'épaisseur de la neige pendant une tempête. L'axe des abscisses est le temps en heures et l'axe des ordonnées est l'épaisseur de la neige en centimètres.", ask: "Quelle est l'épaisseur de la neige après XQ heures, en centimètres ?" }
  ];
  var ctx = pick(ctxs);
  var b = ri(6, 12), m = ri(2, 5), xmax = 6, xq = ri(2, 5);
  var ymax = b + m * xmax, ans = b + m * xq;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push({ x: k, y: b + m * k });
  var sol = "Va horizontalement de \\(x = " + xq + "\\) jusqu'à la droite, puis descends jusqu'à l'axe des ordonnées. La régularité commence à " + fmtD(b) + " et avance par pas de " + fmtD(m) + " : \\[ \\begin{aligned} y &= " + b + " + " + fmtD(m) + "(" + xq + ") \\\\ &= " + b + " + " + fmtD(m * xq) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur à \\(x = " + xq + "\\) est <b>" + fmtD(ans) + "</b>.";
  var q = mcq(ctx.prompt + " " + ctx.ask.replace("XQ", xq),
    { t: fmtD(ans), fb: "Exact. À x = " + xq + ", la droite donne cette valeur de y." },
    [
      { t: fmtD(ans - m), fb: "C'est la valeur à x = " + (xq - 1) + ", un pas avant le x demandé." },
      { t: fmtD(ans + m), fb: "C'est la valeur à x = " + (xq + 1) + ", un pas après le x demandé." },
      { t: fmtD(m * xq), fb: "Cela oublie la valeur de départ de " + fmtD(b) + " et compte seulement les pas." }
    ], sol, { mode: "interpolation-choix", b: b, m: m, xq: xq, ctx: ctx.xl + "/" + ctx.yl });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [{ pts: pts.map(function (p) { return [p.x, p.y]; }) }], points: pts });
  return q;
}, ["Va horizontalement de la valeur de x donnée jusqu'à la droite, puis descends tout droit pour lire la valeur de y.", "Tu peux aussi utiliser la régularité : la valeur de départ plus le pas fois x."]);

// 16. L2, 7.10: break-even point of two graphed plans, MC version.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Judged fresh: no English counterpart (one of the November 19, 2026 bimodal build's French additions). 7.10 names solving a problem by graphing and analyzing; the stem states both plans' fees and rates outright, and the work is the canonical break-even move, equate the two costs and solve.
// LEVELBASIS: u6-add-seuil-rentabilite=break-even of two plans whose fees and rates are stated: equate the costs and solve (7.10)
E("u6-add-seuil-rentabilite", 6, ["7.10"], 2, "gen", function () {
  var ctxs = [
    { xl: "Go", yl: "$", unit: "Go", ask: "À combien de Go les deux forfaits coûtent-ils le même prix ?", prompt: "Le graphique montre le coût mensuel de deux forfaits de téléphone pour différentes quantités de données. L'axe des abscisses est les données utilisées en Go et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." },
    { xl: "jours", yl: "$", unit: "jour", ask: "Après combien de jours les deux forfaits coûtent-ils le même prix ?", prompt: "Le graphique montre le coût de deux offres de location de voiture pour différentes durées de location. L'axe des abscisses est les jours loués et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." },
    { xl: "heures", yl: "$", unit: "heure", ask: "Après combien d'heures les deux forfaits coûtent-ils le même prix ?", prompt: "Le graphique montre le coût de deux offres de location de vélo pour différents temps de location. L'axe des abscisses est les heures louées et l'axe des ordonnées est le coût en dollars. Le forfait A est la droite pleine et le forfait B est la droite pointillée." }
  ];
  var ctx = pick(ctxs);
  var d = ri(1, 3), xs = ri(3, 6), bA = ri(0, 10), mB = ri(1, 4);
  var mA = mB + d, bB = bA + d * xs, ystar = bA + mA * xs;
  var xmax = xs + 3, ymax = bA + mA * xmax + d;
  var prompt = ctx.prompt + " Le forfait A demande des frais de " + fmtD(bA) + " $, plus " + fmtD(mA) + " $ pour chaque " + ctx.unit + ". Le forfait B demande des frais de " + fmtD(bB) + " $, plus " + fmtD(mB) + " $ pour chaque " + ctx.unit + ". " + ctx.ask;
  var sol = "Les forfaits coûtent le même prix là où les deux droites se croisent. Égale les deux coûts et résous : \\[ \\begin{aligned} " + bA + " + " + fmtD(mA) + "x &= " + bB + " + " + fmtD(mB) + "x \\\\ " + fmtD(mA) + "x - " + fmtD(mB) + "x &= " + bB + " - " + bA + " \\\\ " + fmtD(d) + "x &= " + fmtD(bB - bA) + " \\\\ x &= " + fmtD(xs) + " \\end{aligned} \\] Donc les deux forfaits coûtent le même prix à <b>" + fmtD(xs) + "</b>.";
  var q = mcq(prompt,
    { t: fmtD(xs), fb: "Exact. C'est la valeur de x au point de croisement des deux droites, où le coût commun est de " + fmtD(ystar) + " $." },
    [
      { t: fmtD(xs - 1), fb: "À cette valeur, le forfait A coûte encore moins cher que le forfait B, donc les coûts ne sont pas égaux." },
      { t: fmtD(xs + 1), fb: "À cette valeur, le forfait B est déjà moins cher que le forfait A, donc le point de croisement est déjà passé." },
      { t: fmtD(xs + 2), fb: "À cette valeur, le forfait B est déjà moins cher que le forfait A, donc le point de croisement est déjà passé." }
    ], sol, { mode: "seuil-rentabilite", d: d, xs: xs, bA: bA, mA: mA, bB: bB, mB: mB, ctx: ctx.xl });
  q.figure = u6graph({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, lines: [
    { pts: [[0, bA], [xmax, bA + mA * xmax]], col: FIG_INK, lab: "Forfait A" },
    { pts: [[0, bB], [xmax, bB + mB * xmax]], col: FIG_ALT, dash: true, lab: "Forfait B" }
  ] });
  return q;
}, ["Chaque droite est un forfait : son départ est ses frais fixes et son pas est son taux.", "Là où les droites se croisent, les forfaits coûtent le même prix."]);

/* TRANSLATOR NOTES
- Entries translated: 4 entries in full (entry 1 is a varset of 6 variants; entries 2, 3 and 4 are generators), including every prompt, option, per-answer feedback, worked solution, hint1 and hint2. The source file ends with the comment line for entry 5 and no entry body, so there was nothing further to translate.
- FMT-GEOM lines left as fmt( (each one carries the comment at the end of its line): the return line of u7T (x and y attributes), the u7Pts line (polygon points), the return line of u7Line (x1, y1, x2, y2), the u7Dot line (cx, cy), and the two grid-line loops in u7Grid.
- Every other fmt( became fmtD(, including fmt( calls producing visible figure text labels passed to u7T (the side lengths in entries 2 and 4) and the fmt( calls in u7Coord, which builds visible coordinate text used in prompts and options, not SVG attributes. No fmtF(, no .toFixed(, no money and no percent occur in this chunk, so no fmtDF, dollar or percent conversions arose.
- Literal formatted numbers written into static prose, listed for later reconciliation against the curriculum guides: the decimal comma 0,5 occurs 7 times (entry 1 photo variant, one feedback; entry 1 poster variant, prompt twice, one option, one feedback and the worked solution equation; entry 4 fallback, one option). The thousands grouping 50 000, spaced as in the source, occurs 6 times, all in the entry 1 town map variant (prompt, correct option, three distractor options, worked solution). All other numbers in prose are small integers or are produced at run time by fmtD(.
- KaTeX fragments kept intact, including the English words inside \text{...} (image length, original length, real length, model length, scale factor, image side), following the panels-fr precedent; only the prose around them was translated. The one change inside a KaTeX fragment is the decimal 0.5, written 0,5 per the number rules.
- Judgement calls where the glossary was silent: blueprint = plan; trail map = carte des sentiers; model car and model boat = voiture miniature and bateau miniature; "stands for" in scale statements = représente. The enlargement/reduction word variable now holds "d'une réduction" / "d'un agrandissement" so the article agrees in the rebuilt prompt sentence. Figure labels: "Original" = "Figure d'origine" and "Second" = "Deuxième". Aria labels were translated as screen-reader text.
- Code comments left in English, per the rules. No em dashes used.
*/
