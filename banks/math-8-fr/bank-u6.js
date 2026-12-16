// Math 8 (French) Unit 6 Linear Equations and Graphing question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 2783 to 3198).
// CRMARKS: u6-graph-extend-pair=2
// CRMARKS: u6-missing-ordered-pair=2
// CRMARKS: u6-missing-ordered-pair-backward=2
// CRMARKS: u6-solve-context-problem=3
// CRMARKS: u6-solve-distributive=3
// CRMARKS: u6-solve-div-plus=2
// CRMARKS: u6-solve-group-problem=3
// CRMARKS: u6-solve-two-step=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-solve-one-step=2
// CRMARKS: u6-verify-left-side=2
// CRMARKS: u6-model-equation=3
// CRMARKS: u6-identify-error=3
// CRMARKS: u6-visual-step=2
// CRMARKS: u6-describe-graph=3
// CRMARKS: u6-construct-graph-points=2
// CRMARKS: u6-verify-conclusion=3
// CRMARKS: u6-add-premiere-etape=3
// CRMARKS: u6-add-tableau-relation=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-solve-one-step=a
// BIMODAL: u6-verify-left-side=a
// BIMODAL: u6-model-equation=b
// BIMODAL: u6-identify-error=b
// BIMODAL: u6-visual-step=a
// BIMODAL: u6-describe-graph=b
// BIMODAL: u6-construct-graph-points=a
// BIMODAL: u6-verify-conclusion=b
// BIMODAL: u6-add-premiere-etape=b
// BIMODAL: u6-add-tableau-relation=b
/* TRANSLATOR NOTES
   - Termes du glossaire appliqués: pente (non requis dans le texte de ce
     morceau), ordonnée à l'origine et abscisse à l'origine (aucun des deux
     n'apparaît dans le morceau source; la valeur de départ suit le précédent
     de Math 9 FR), table de valeurs, couple ordonné, relation linéaire.
     L'abscisse à l'origine reste signalée: aucune preuve dans les guides.
   - Choix quand le glossaire est silencieux: step (augmentation constante)
     = pas, start value = valeur de départ (précédent Math 9 FR); inverse
     operation = opération inverse; distributive property = distributivité;
     balance pan = plateau, bag = sac, counter = jeton, loose counter =
     jeton libre; booking fee = frais de réservation; call-out fee = frais
     de déplacement; driveway = entrée; gear (bicycle) = vitesse; puck =
     rondelle; kit = trousse.
   - Étiquettes \text{} traduites selon la consigne: \text{start} devient
     \text{départ} et \text{step} devient \text{pas} (entrée 12).
   - Lignes FMT-GEOM laissées en fmt( (3), chacune marquée sur sa ligne:
     les aides X et Y de u6graphPts et la ligne de l'étiquette de l'axe des
     ordonnées dans u6graphPts, où fmt( alimente l'attribut x du texte SVG.
     Tous les autres fmt( d'affichage sont devenus fmtD(. Aucun fmtF( et
     aucun .toFixed( dans ce morceau.
   - Argent: les montants générés à partir de variables entières brutes
     gardent la variable et déplacent seulement le $ après le montant
     (précédent Math 9 FR, entrées 2 et 3 du morceau F de 9e); les montants
     littéraux du texte de repli deviennent 10 $, 4 $ et 34 $. Aucun
     pourcentage dans ce morceau. La solution décimale de l'entrée 4
     (x = ...,5) passe par fmtD et prend la virgule.
   - Les valeurs ctx.unit des entrées 6 et 14 sont traduites (kilomètres,
     tables, vitesses; élèves, rondelles, muffins) car elles entrent dans le
     texte de la solution; les chaînes mode restent inchangées.
*/
/* Unit 6: Linear Equations and Graphing */
// Unit 6: Linear Equations and Graphing (Math 8, NL). Entries only; helpers prefixed u6.
function u6pick3(corr, cands) {
  var out = [], seen = {}; seen[corr] = 1;
  var sh = shuffle(cands);
  for (var i = 0; i < sh.length && out.length < 3; i++) {
    if (!seen[sh[i].t]) { seen[sh[i].t] = 1; out.push(sh[i]); }
  }
  return out.length === 3 ? out : null;
}
function u6sgn(v) { return v >= 0 ? " + " + fmtD(v) : " - " + fmtD(-v); }
function u6graphPts(o) {
  var W = 330, H = 290, x0 = 52, y0 = 238, x1 = 312, y1 = 26;
  var sx = (x1 - x0) / o.xmax, sy = (y0 - y1) / o.ymax;
  function X(v) { return fmt(x0 + v * sx, 1); } /* FMT-GEOM */
  function Y(v) { return fmt(y0 - v * sy, 1); } /* FMT-GEOM */
  var xs = o.xstep || 1, ys = o.ystep || (o.ymax <= 12 ? 1 : 2);
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graphique d\'une relation linéaire montrée en points séparés">';
  var g;
  for (g = xs; g < o.xmax; g += xs) s += '<line x1="' + X(g) + '" y1="' + y1 + '" x2="' + X(g) + '" y2="' + y0 + '" stroke="#dce8df" stroke-width="1"/>';
  for (g = ys; g < o.ymax; g += ys) s += '<line x1="' + x0 + '" y1="' + Y(g) + '" x2="' + x1 + '" y2="' + Y(g) + '" stroke="#dce8df" stroke-width="1"/>';
  (o.points || []).forEach(function (P) {
    s += '<circle cx="' + X(P[0]) + '" cy="' + Y(P[1]) + '" r="4" fill="' + FIG_ACC + '" stroke="' + FIG_INK + '" stroke-width="1"/>';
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

// 1. L1, 8.4: solve a one-step equation, ax = b or x/a = b.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u6-model-equation
// CONTEXT: u6-solve-context-problem
// CONTEXT: u6-solve-group-problem
// CONTEXT: u6-describe-graph
// CONTEXT: u6-graph-extend-pair
// CONTEXT: u6-add-tableau-relation
E("u6-solve-one-step", 6, ["8.4"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var form = pick(["ax", "xa"]);
    var a = ri(2, 9), x = ri(2, 12), b = form === "ax" ? a * x : x;
    if (form === "xa") { b = x; x = a * b; } // equation x/a = b, solution x = a*b
    var solX = form === "ax" ? b / a : a * b;
    var eq = form === "ax" ? fmtD(a) + "x = " + fmtD(b) : "\\frac{x}{" + a + "} = " + fmtD(b);
    var wrong = form === "ax" ? [b * a, b - a, b + a] : [b / a, b - a, b + a];
    var corr = fmtD(solX);
    var dpA = (fmtD(wrong[0]).split(",")[1] || "").length;
    var cands = wrong.map(function (w, wi) {
      return { t: (form === "xa" && wi === 1 && dpA > 0) ? fmtDF(w, dpA) : fmtD(w), fb: form === "ax" ? "Cela utilise la mauvaise opération. Pour défaire la multiplication par " + a + ", divise les deux côtés par " + a + "." : "Cela utilise la mauvaise opération. Pour défaire la division par " + a + ", multiplie les deux côtés par " + a + "." };
    });
    var ds = u6pick3(corr, cands);
    if (!ds) continue;
    var steps = form === "ax"
      ? "\\begin{aligned} " + fmtD(a) + "x &= " + fmtD(b) + " \\\\ x &= " + fmtD(b) + " \\div " + fmtD(a) + " \\\\ x &= " + fmtD(solX) + " \\end{aligned}"
      : "\\begin{aligned} \\frac{x}{" + a + "} &= " + fmtD(b) + " \\\\ x &= " + fmtD(b) + " \\times " + fmtD(a) + " \\\\ x &= " + fmtD(solX) + " \\end{aligned}";
    var sol = "Utilise l'opération inverse des deux côtés : \\[ " + steps + " \\] Donc la solution est <b>\\(x = " + fmtD(solX) + "\\)</b>.";
    return mcq("Résous l'équation \\(" + eq + "\\). Quelle est la valeur de \\(x\\) ?",
      { t: corr, fb: "Exact. L'opération inverse isole x." }, ds, sol,
      { mode: "solve-one-step", form: form,shape:(form), a: a, b: b });
  }
  return mcq("Résous l'équation \\(3x = 12\\). Quelle est la valeur de \\(x\\) ?",
    { t: "4", fb: "Exact. Divise les deux côtés par 3." },
    [{ t: "36", fb: "Cela multiplie au lieu de diviser." }, { t: "9", fb: "Cela soustrait 3 au lieu de diviser par 3." }, { t: "15", fb: "Cela additionne 3 au lieu de diviser par 3." }],
    "Divise les deux côtés par 3 : \\[ \\begin{aligned} 3x &= 12 \\\\ x &= 4 \\end{aligned} \\] Donc la solution est <b>\\(x = 4\\)</b>.", { mode: "solve-one-step-fallback" });
}, ["Pense à ce qui est fait à x, puis utilise l'opération contraire.", "Pour ax = b, divise les deux côtés par a ; pour x/a = b, multiplie les deux côtés par a."]);

// 2. L1, 8.3: verify by substitution, find the value of the left side.
E("u6-verify-left-side", 6, ["8.3"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 7), b = ri(1, 9), xt = ri(2, 9);
    var c = a * xt + b;
    var claim = Math.random() < 0.5 ? xt : xt + pick([-2, -1, 1, 2]);
    if (claim <= 0) continue;
    var lhs = a * claim + b;
    var corr = fmtD(lhs);
    var cands = [
      { t: fmtD(c), fb: "C'est le côté droit de l'équation. La question demande le côté gauche après avoir remplacé x par " + claim + "." },
      { t: fmtD(a + claim + b), fb: "Cela additionne les nombres. Le terme " + fmtD(a) + "x veut dire " + a + " fois x, et non " + a + " plus x." },
      { t: fmtD(a * claim), fb: "Cela calcule " + fmtD(a) + "x, mais oublie d'ajouter le " + fmtD(b) + " qui suit." },
      { t: fmtD(lhs + a), fb: "Vérifie la multiplication : " + a + " fois " + claim + " donne " + fmtD(a * claim) + ", puis ajoute " + fmtD(b) + "." }
    ];
    var ds = u6pick3(corr, cands);
    if (!ds) continue;
    var verdict = claim === xt ? " et il est égal au côté droit, " + fmtD(c) + ", donc x = " + claim + " est bien la solution" : " et il n'est pas égal au côté droit, " + fmtD(c) + ", donc x = " + claim + " n'est pas la solution";
    var sol = "Remplace \\(x = " + claim + "\\) dans le côté gauche : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(a) + "(" + claim + ") + " + fmtD(b) + " \\\\ &= " + fmtD(a * claim) + " + " + fmtD(b) + " \\\\ &= " + fmtD(lhs) + " \\end{aligned} \\] Le côté gauche vaut <b>" + fmtD(lhs) + "</b>" + verdict + ".";
    return mcq("Pour vérifier une solution, remplace \\(x = " + claim + "\\) dans l'équation \\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\). Quelle est la valeur du côté gauche ?",
      { t: corr, fb: "Exact. Le remplacement met le nombre à la place de x, puis le calcul donne le côté gauche." }, ds, sol,
      { mode: "verify-left-side", a: a, b: b, claim: claim });
  }
  return mcq("Pour vérifier une solution, remplace \\(x = 3\\) dans l'équation \\(2x + 4 = 10\\). Quelle est la valeur du côté gauche ?",
    { t: "10", fb: "Exact. 2(3) + 4 = 10." },
    [{ t: "6", fb: "Cela oublie d'ajouter le 4." }, { t: "9", fb: "Cela additionne 2 + 3 + 4 au lieu de multiplier 2 par 3 d'abord." }, { t: "12", fb: "Vérifie la multiplication : 2 fois 3 donne 6, puis ajoute 4." }],
    "Remplace : \\[ \\begin{aligned} 2x + 4 &= 2(3) + 4 \\\\ &= 10 \\end{aligned} \\] Le côté gauche vaut <b>10</b>.", { mode: "verify-left-side-fallback" });
}, ["Remplacer veut dire mettre le nombre donné à la place de x partout où x apparaît.", "Fais d'abord la multiplication, puis l'addition."]);

// 3. L1, 7.2: build a table value from an equation.
E("u6-table-missing-value", 6, ["7.2"], 1, "gen", function () {
  var m = ri(2, 6), b = ri(1, 9), qx = ri(0, 4);
  var xs = [0, 1, 2, 3, 4];
  var ys = xs.map(function (x) { return m * x + b; });
  var shown = ys.map(function (y, i) { return i === qx ? "?" : fmtD(y); });
  var ans = ys[qx];
  var sol = "Remplace chaque valeur de \\(x\\) dans \\(y = " + fmtD(m) + "x + " + fmtD(b) + "\\). Pour la valeur manquante, \\(x = " + qx + "\\) : \\[ \\begin{aligned} y &= " + fmtD(m) + "(" + qx + ") + " + fmtD(b) + " \\\\ &= " + fmtD(m * qx) + " + " + fmtD(b) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur manquante dans la table est <b>" + fmtD(ans) + "</b>.";
  var prompt = "Une table de valeurs est faite à partir de l'équation \\(y = " + fmtD(m) + "x + " + fmtD(b) + "\\).<br>x: " + xs.join(", ") + "<br>y: " + shown.join(", ") + "<br>Quelle est la valeur manquante de y ?";
  return numq(prompt, ans, 0.01, sol, { mode: "table-missing-value", m: m, b: b, qx: qx });
}, ["Chaque valeur de y vient du remplacement de sa valeur de x dans l'équation.", "Multiplie la valeur de x de la ligne manquante par le coefficient, puis ajoute la constante."]);

// 4. L2, 8.4, CR 3: solve ax + b = c symbolically (some fractional solutions).
E("u6-solve-two-step", 6, ["8.4"], 2, "gen", function () {
  var frac = Math.random() < 0.35;
  var a, b, x;
  if (frac) { a = pick([2, 4, 6, 8]); x = ri(1, 6) + 0.5; b = ri(1, 12); }
  else { a = ri(2, 9); x = ri(2, 13); b = ri(1, 14); }
  var c = a * x + b;
  var sol = "Défais les étapes dans l'ordre inverse : soustrais d'abord, puis divise : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c) + " - " + fmtD(b) + " \\\\ " + fmtD(a) + "x &= " + fmtD(a * x) + " \\\\ x &= " + fmtD(a * x) + " \\div " + fmtD(a) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Vérification : \\(" + fmtD(a) + "(" + fmtD(x) + ") + " + fmtD(b) + " = " + fmtD(a * x) + " + " + fmtD(b) + " = " + fmtD(c) + "\\). Donc la solution est <b>\\(x = " + fmtD(x) + "\\)</b>.";
  return numq("Résous l'équation \\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\). Quelle est la valeur de x ?", x, 0.01, sol,
    { mode: "solve-two-step", a: a, b: b, frac: frac });
}, ["Défais ce qui a été fait à x dans l'ordre inverse : le nombre ajouté part en premier.", "Soustrais la constante des deux côtés, puis divise les deux côtés par le coefficient de x."]);

// 5. L2, 8.1: model a context with an equation of the form ax + b = c.
E("u6-model-equation", 6, ["8.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 9), b = ri(3, 20), x = ri(3, 12), c = a * x + b;
    if (a === b) continue;
    var ctx = pick([
      "La location d'une patinoire coûte des frais de réservation de " + b + " $, plus " + a + " $ pour chaque heure. Le coût total a été de " + c + " $. Soit x le nombre d'heures de location.",
      "Une excursion en traversier coûte des frais de port de " + b + " $, plus " + a + " $ pour chaque passager. Le coût total a été de " + c + " $. Soit x le nombre de passagers.",
      "Un service de déneigement demande des frais de déplacement de " + b + " $, plus " + a + " $ pour chaque entrée déneigée. Le total facturé a été de " + c + " $. Soit x le nombre d'entrées déneigées."
    ]);
    var corr = "\\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\)";
    var ds = u6pick3(corr, [
      { t: "\\(" + fmtD(b) + "x + " + fmtD(a) + " = " + fmtD(c) + "\\)", fb: "Cela échange les frais et le montant par unité. Les frais sont payés une fois, donc ils ne sont pas multipliés par x." },
      { t: "\\(" + fmtD(a) + "(x + " + fmtD(b) + ") = " + fmtD(c) + "\\)", fb: "Cela multiplie aussi les frais par " + a + ". Les frais sont payés une fois, et non une fois par unité." },
      { t: "\\(\\frac{x}{" + a + "} + " + fmtD(b) + " = " + fmtD(c) + "\\)", fb: "Cela divise x par le montant par unité. Chaque unité ajoute " + a + " $, donc x est multiplié par " + a + "." },
      { t: "\\(" + fmtD(a) + "x = " + fmtD(c) + " + " + fmtD(b) + "\\)", fb: "Cela met les frais du mauvais côté. Dans le modèle, les frais et les montants par unité font ensemble le total." }
    ]);
    if (!ds) continue;
    var sol = "Les frais de " + b + " $ sont payés une fois, et le montant de " + a + " $ est payé x fois, pour un total de " + c + " $ : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\end{aligned} \\] Donc l'équation qui modélise le problème est <b>" + corr + "</b>.";
    return mcq(ctx + " Quelle équation modélise ce problème ?",
      { t: corr, fb: "Exact. Le montant par unité multiplie x, les frais uniques restent seuls, et ensemble ils égalent le total." }, ds, sol,
      { mode: "model-equation", a: a, b: b, c: c });
  }
  return mcq("La location d'une patinoire coûte des frais de réservation de 10 $, plus 4 $ pour chaque heure. Le coût total a été de 34 $. Soit x le nombre d'heures de location. Quelle équation modélise ce problème ?",
    { t: "\\(4x + 10 = 34\\)", fb: "Exact. Le montant par heure multiplie x et les frais restent seuls." },
    [{ t: "\\(10x + 4 = 34\\)", fb: "Cela échange les frais et le montant par heure." }, { t: "\\(4(x + 10) = 34\\)", fb: "Cela multiplie aussi les frais par 4." }, { t: "\\(4x = 34 + 10\\)", fb: "Cela met les frais du mauvais côté." }],
    "Le montant de 4 $ est payé x fois et les frais de 10 $ une fois : \\[ \\begin{aligned} 4x + 10 &= 34 \\end{aligned} \\] Donc le modèle est <b>\\(4x + 10 = 34\\)</b>.", { mode: "model-equation-fallback" });
}, ["Décide quel montant est payé une fois et lequel est payé pour chaque unité.", "Le montant payé pour chaque unité multiplie x ; le montant unique est ajouté une fois."]);

// 6. L2, 8.7, CR 3: solve a problem using a linear equation.
E("u6-solve-context-problem", 6, ["8.7"], 2, "gen", function () {
  var a = ri(2, 9), b = ri(4, 25), x = ri(3, 14), c = a * x + b;
  var ctx = pick([
    { q: "Une école loue un autobus pour une sortie scolaire. La location coûte des frais de réservation de " + b + " $, plus " + a + " $ pour chaque kilomètre parcouru. La facture totale a été de " + c + " $. Combien de kilomètres l'autobus a-t-il parcourus ?", unit: "kilomètres" },
    { q: "Une salle communautaire demande des frais d'installation de " + b + " $, plus " + a + " $ pour chaque table louée. Un groupe a payé " + c + " $ en tout. Combien de tables le groupe a-t-il louées ?", unit: "tables" },
    { q: "Un atelier de vélos demande des frais de service de " + b + " $, plus " + a + " $ pour chaque vitesse réglée. Un client a payé " + c + " $ en tout. Combien de vitesses ont été réglées ?", unit: "vitesses" }
  ]);
  var sol = "Soit \\(x\\) le nombre de " + ctx.unit + ". Les frais sont payés une fois et le montant de " + a + " $ est payé \\(x\\) fois : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c - b) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Donc la réponse est <b>" + fmtD(x) + " " + ctx.unit + "</b>.";
  return numq(ctx.q, x, 0.01, sol, { mode: "solve-context-problem", a: a, b: b, c: c, unit: ctx.unit });
}, ["Écris d'abord une équation : les frais uniques plus le montant par unité fois l'inconnue, égal au total.", "Soustrais les frais du total, puis divise ce qui reste par le montant par unité."]);

// 7. L2, 8.6: identify an error in a worked solution.
E("u6-identify-error", 6, ["8.6"], 2, "gen", function () {
  var type = pick(["add-instead", "divide-one-term", "distribute-part"]);
  if (type === "add-instead") {
    var a = ri(2, 8), b = a * ri(1, 2), x = ri(2, 11), c = a * x + b;
    var wrong = (c + b) / a;
    var prompt = "Un élève résout \\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\) et écrit : \"" + fmtD(a) + "x = " + fmtD(c) + " + " + fmtD(b) + ", donc x = " + fmtD(wrong) + ".\" Quelle erreur l'élève a-t-il faite ?";
    var corr = "L'élève a ajouté " + fmtD(b) + " aux deux côtés au lieu de le soustraire.";
    var sol = "Pour défaire l'addition de " + fmtD(b) + ", soustrais " + fmtD(b) + " des deux côtés : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c) + " - " + fmtD(b) + " = " + fmtD(c - b) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Donc l'erreur est <b>" + corr + "</b>";
    return mcq(prompt, { t: corr, fb: "Exact. L'inverse d'ajouter " + fmtD(b) + " est de soustraire " + fmtD(b) + "." },
      [
        { t: "L'élève a divisé par " + fmtD(a) + " trop tôt, avant de s'occuper du " + fmtD(b) + ".", fb: "Regarde la première ligne de l'élève : l'étape de division n'a jamais eu lieu. Le changement fait au " + fmtD(b) + " est là où le travail dérape." },
        { t: "L'élève a multiplié les deux côtés par " + fmtD(a) + " au lieu de diviser.", fb: "Aucune multiplication par " + fmtD(a) + " n'apparaît dans le travail. Compare la première ligne avec l'équation de départ." },
        { t: "Il n'y a pas d'erreur ; la réponse de l'élève est correcte.", fb: "Vérifie la réponse par remplacement : " + fmtD(a) + "(" + fmtD(wrong) + ") + " + fmtD(b) + " n'égale pas " + fmtD(c) + "." }
      ], sol, { mode: "identify-error-add", a: a, b: b });
  }
  if (type === "divide-one-term") {
    var a2 = ri(2, 8), b2 = a2 * ri(1, 2), x2 = ri(3, 11), c2 = a2 * x2 + b2;
    var prompt2 = "Un élève résout \\(" + fmtD(a2) + "x + " + fmtD(b2) + " = " + fmtD(c2) + "\\) et écrit : \"x + " + fmtD(b2) + " = " + fmtD(c2 / a2) + ", donc x = " + fmtD(c2 / a2 - b2) + ".\" Quelle erreur l'élève a-t-il faite ?";
    var corr2 = "L'élève a divisé le terme " + fmtD(a2) + "x et le total par " + fmtD(a2) + ", mais il n'a pas divisé le terme " + fmtD(b2) + ".";
    var sol2 = "Chaque terme doit être traité de la même façon. Il est plus simple de soustraire d'abord : \\[ \\begin{aligned} " + fmtD(a2) + "x + " + fmtD(b2) + " &= " + fmtD(c2) + " \\\\ " + fmtD(a2) + "x &= " + fmtD(c2 - b2) + " \\\\ x &= " + fmtD(x2) + " \\end{aligned} \\] Donc l'erreur est <b>" + corr2 + "</b>";
    return mcq(prompt2, { t: corr2, fb: "Exact. Diviser seulement certains termes par " + fmtD(a2) + " change l'équation." },
      [
        { t: "L'élève a soustrait " + fmtD(b2) + " d'un seul côté de l'équation au lieu de le soustraire des deux côtés.", fb: "L'élève n'a jamais soustrait " + fmtD(b2) + ". Regarde quels termes ont été divisés dans la première ligne." },
        { t: "L'élève a utilisé la mauvaise variable dans la réponse finale de son travail.", fb: "La variable est x partout. Le problème est dans la façon dont les termes ont été divisés." },
        { t: "Il n'y a pas d'erreur ; la réponse de l'élève est correcte et son travail est bien fait.", fb: "Vérifie par remplacement : " + fmtD(a2) + "(" + fmtD(c2 / a2 - b2) + ") + " + fmtD(b2) + " n'égale pas " + fmtD(c2) + "." }
      ], sol2, { mode: "identify-error-divide", a: a2, b: b2 });
  }
  var a3 = ri(2, 6), b3 = ri(2, 9), x3 = ri(2, 10), c3 = a3 * (x3 + b3);
  var prompt3 = "Un élève résout \\(" + fmtD(a3) + "(x + " + fmtD(b3) + ") = " + fmtD(c3) + "\\) et écrit : \"" + fmtD(a3) + "x + " + fmtD(b3) + " = " + fmtD(c3) + ".\" Quelle erreur l'élève a-t-il faite ?";
  var corr3 = "L'élève a multiplié seulement le terme x par " + fmtD(a3) + " et a laissé le terme " + fmtD(b3) + " inchangé.";
  var sol3 = "La distributivité multiplie chaque terme dans les parenthèses : \\[ \\begin{aligned} " + fmtD(a3) + "(x + " + fmtD(b3) + ") &= " + fmtD(c3) + " \\\\ " + fmtD(a3) + "x + " + fmtD(a3 * b3) + " &= " + fmtD(c3) + " \\end{aligned} \\] Donc l'erreur est <b>" + corr3 + "</b>";
  return mcq(prompt3, { t: corr3, fb: "Exact. Le nombre devant les parenthèses multiplie les deux termes à l'intérieur." },
    [
      { t: "L'élève a additionné " + fmtD(a3) + " et " + fmtD(b3) + " au lieu de multiplier les termes des parenthèses.", fb: "Aucune addition de " + fmtD(a3) + " et " + fmtD(b3) + " n'apparaît. Un terme des parenthèses a été multiplié et l'autre non." },
      { t: "L'élève aurait dû diviser les deux côtés par " + fmtD(b3) + " d'abord, avant de développer les parenthèses.", fb: "Diviser par " + fmtD(a3) + " d'abord serait un bon début ; diviser par " + fmtD(b3) + " n'est pas le problème dans ce travail." },
      { t: "Il n'y a pas d'erreur ; développer les parenthèses donne cette ligne dans ce travail.", fb: "Développer donne " + fmtD(a3) + "x + " + fmtD(a3 * b3) + ", et non " + fmtD(a3) + "x + " + fmtD(b3) + "." }
    ], sol3, { mode: "identify-error-distribute", a: a3, b: b3 });
}, ["Compare la première ligne de l'élève avec l'équation de départ, terme par terme.", "Demande-toi ce que l'élève a fait à chaque terme, et si la même chose a été faite à chaque terme."]);

// 8. L2, 8.2: visual (tile/balance) representation of a solving step.
E("u6-visual-step", 6, ["8.2"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 6), b = ri(2, 12), x = ri(2, 11), c = a * x + b;
    var step = pick(["remove", "split"]);
    if (step === "remove") {
      var corr = "\\(" + fmtD(a) + "x = " + fmtD(c - b) + "\\)";
      var ds = u6pick3(corr, [
        { t: "\\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c - b) + "\\)", fb: "Cela enlève les jetons libres d'un seul côté. Une balance reste en équilibre seulement quand les mêmes jetons sont enlevés des deux côtés." },
        { t: "\\(" + fmtD(a) + "x = " + fmtD(c + b) + "\\)", fb: "Cela ajoute des jetons au côté droit. L'image enlève " + fmtD(b) + " jetons libres de chaque côté." },
        { t: "\\(x = " + fmtD(c - b) + "\\)", fb: "Cela saute une étape. Les sacs sont encore fermés à ce stade, donc le côté gauche est encore " + fmtD(a) + "x." }
      ]);
      if (!ds) continue;
      var sol = "Enlever " + fmtD(b) + " jetons libres des deux côtés garde la balance en équilibre : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c) + " - " + fmtD(b) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c - b) + " \\end{aligned} \\] Donc l'image après cette étape montre <b>" + corr + "</b>.";
      return mcq("Un modèle de balance montre " + fmtD(a) + " sacs fermés (chacun contient x jetons) et " + fmtD(b) + " jetons libres sur le plateau de gauche, en équilibre avec " + fmtD(c) + " jetons sur le plateau de droite. L'image suivante enlève " + fmtD(b) + " jetons libres de chaque plateau. Quelle équation l'image suivante montre-t-elle ?",
        { t: corr, fb: "Exact. Le même enlèvement des deux côtés donne " + fmtD(a) + "x = " + fmtD(c - b) + "." }, ds, sol,
        { mode: "visual-remove",shape:"visual-remove", a: a, b: b });
    }
    var tot = a * x, per = x;
    var corrS = "\\(x = " + fmtD(x) + "\\)";
    var dsS = u6pick3(corrS, [
      { t: "\\(x = " + fmtD(per + 1) + "\\)", fb: "Compte encore : " + fmtD(tot) + " jetons partagés en " + fmtD(a) + " groupes égaux donnent " + fmtD(per) + " jetons dans chaque groupe." },
      { t: "\\(" + fmtD(a) + "x = " + fmtD(tot) + "\\)", fb: "C'est l'image avant le partage. Après le partage, chaque sac seul correspond à un groupe." },
      { t: "\\(x = " + fmtD(tot) + "\\)", fb: "Cela donne tous les " + fmtD(tot) + " jetons à un seul sac. Les jetons sont partagés également entre " + fmtD(a) + " sacs." }
    ]);
    if (!dsS) continue;
    var solS = "Le modèle partage " + fmtD(tot) + " jetons en " + fmtD(a) + " groupes égaux, un groupe pour chaque sac : \\[ \\begin{aligned} x &= " + fmtD(tot) + " \\div " + fmtD(a) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Donc l'image finale montre <b>" + corrS + "</b>.";
    return mcq("Un modèle de balance montre " + fmtD(a) + " sacs fermés (chacun contient x jetons) en équilibre avec " + fmtD(tot) + " jetons. L'image finale partage les jetons en " + fmtD(a) + " groupes égaux et associe un groupe à un sac. Quelle équation l'image finale montre-t-elle ?",
      { t: corrS, fb: "Exact. Chaque sac correspond à un groupe égal de " + fmtD(per) + " jetons." }, dsS, solS,
      { mode: "visual-split",shape:"visual-split", a: a, c: tot });
  }
  return mcq("Un modèle de balance montre 3 sacs fermés (chacun contient x jetons) et 4 jetons libres sur le plateau de gauche, en équilibre avec 19 jetons sur le plateau de droite. L'image suivante enlève 4 jetons libres de chaque plateau. Quelle équation l'image suivante montre-t-elle ?",
    { t: "\\(3x = 15\\)", fb: "Exact. Le même enlèvement des deux côtés donne 3x = 15." },
    [{ t: "\\(3x + 4 = 15\\)", fb: "Cela enlève des jetons d'un seul côté." }, { t: "\\(3x = 23\\)", fb: "Cela ajoute des jetons au lieu de les enlever." }, { t: "\\(x = 15\\)", fb: "Les sacs sont encore fermés, donc le côté gauche est encore 3x." }],
    "On enlève 4 des deux côtés : \\[ \\begin{aligned} 3x + 4 &= 19 \\\\ 3x &= 15 \\end{aligned} \\] Donc l'image montre <b>\\(3x = 15\\)</b>.", { mode: "visual-remove-fallback" ,shape:"visual-remove"});
}, ["Une image de balance change l'équation seulement quand le même changement est fait des deux côtés.", "Associe chaque partie de l'image à un terme : les sacs sont les termes en x, les jetons libres sont les nombres."]);

// 9. L2, 8.5, CR 3: solve a(x + b) = c using the distributive property.
E("u6-solve-distributive", 6, ["8.5"], 2, "gen", function () {
  var a = ri(2, 7), b = ri(1, 10), x = ri(2, 13), c = a * (x + b);
  var sol = "Applique d'abord la distributivité, puis résous : \\[ \\begin{aligned} " + fmtD(a) + "(x + " + fmtD(b) + ") &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x + " + fmtD(a * b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c) + " - " + fmtD(a * b) + " \\\\ " + fmtD(a) + "x &= " + fmtD(a * x) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Vérification : \\(" + fmtD(a) + "(" + fmtD(x) + " + " + fmtD(b) + ") = " + fmtD(a) + "(" + fmtD(x + b) + ") = " + fmtD(c) + "\\). Donc la solution est <b>\\(x = " + fmtD(x) + "\\)</b>.";
  return numq("Résous l'équation \\(" + fmtD(a) + "(x + " + fmtD(b) + ") = " + fmtD(c) + "\\). Quelle est la valeur de x ?", x, 0.01, sol,
    { mode: "solve-distributive", a: a, b: b });
}, ["Le nombre devant les parenthèses multiplie chaque terme à l'intérieur des parenthèses.", "Développe d'abord les parenthèses, puis soustrais et divise comme d'habitude."]);

// 10. L2, 8.4, CR 2: solve x/a + b = c.
E("u6-solve-div-plus", 6, ["8.4"], 2, "gen", function () {
  var a = ri(2, 8), b = ri(1, 12), d = ri(2, 11), x = a * d, c = d + b;
  var sol = "Soustrais d'abord, puis défais la division en multipliant : \\[ \\begin{aligned} \\frac{x}{" + a + "} + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ \\frac{x}{" + a + "} &= " + fmtD(c) + " - " + fmtD(b) + " \\\\ \\frac{x}{" + a + "} &= " + fmtD(d) + " \\\\ x &= " + fmtD(d) + " \\times " + fmtD(a) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Vérification : \\(\\frac{" + fmtD(x) + "}{" + a + "} + " + fmtD(b) + " = " + fmtD(d) + " + " + fmtD(b) + " = " + fmtD(c) + "\\). Donc la solution est <b>\\(x = " + fmtD(x) + "\\)</b>.";
  return numq("Résous l'équation \\(\\frac{x}{" + a + "} + " + fmtD(b) + " = " + fmtD(c) + "\\). Quelle est la valeur de x ?", x, 0.01, sol,
    { mode: "solve-div-plus", a: a, b: b, d: d });
}, ["Travaille dans l'ordre inverse : occupe-toi du nombre ajouté avant la division.", "Soustrais la constante des deux côtés, puis multiplie les deux côtés par le diviseur."]);

// 11. L1, 7.3: missing y value in an ordered pair (forward mode; split under ruling 18, Nov 9, 2026).
E("u6-missing-ordered-pair", 6, ["7.3"], 1, "gen", function () {
  var m = ri(2, 7), b = ri(-4, 9);
  var x = ri(1, 9), y = m * x + b;
  var sol = "Remplace \\(x = " + x + "\\) dans l'équation : \\[ \\begin{aligned} y &= " + fmtD(m) + "(" + x + ")" + u6sgn(b) + " \\\\ &= " + fmtD(m * x) + u6sgn(b) + " \\\\ &= " + fmtD(y) + " \\end{aligned} \\] Donc la valeur manquante dans le couple \\((" + x + ", \\ ?)\\) est <b>" + fmtD(y) + "</b>.";
  return numq("Le couple ordonné \\((" + x + ", \\ ?)\\) se trouve sur la relation \\(y = " + fmtD(m) + "x" + u6sgn(b) + "\\). Quelle est la valeur manquante de y ?", y, 0.01, sol,
    { mode: "missing-pair-y", m: m, b: b, x: x });
}, ["Un couple ordonné sur une relation doit satisfaire son équation quand la valeur connue est remplacée.", "Remplace la coordonnée connue, puis résous la petite équation qui reste."]);

// 11b. L2, 7.3, CR 2: missing x value in an ordered pair (backward mode; split from u6-missing-ordered-pair under ruling 18, Nov 9, 2026).
E("u6-missing-ordered-pair-backward", 6, ["7.3"], 2, "gen", function () {
  var m = ri(2, 7), b = ri(-4, 9);
  var xt = ri(2, 10), yt = m * xt + b;
  var sol2 = "Remplace \\(y = " + yt + "\\) et résous pour \\(x\\) : \\[ \\begin{aligned} " + fmtD(yt) + " &= " + fmtD(m) + "x" + u6sgn(b) + " \\\\ " + fmtD(yt) + (b >= 0 ? " - " + fmtD(b) : " + " + fmtD(-b)) + " &= " + fmtD(m) + "x \\\\ " + fmtD(yt - b) + " &= " + fmtD(m) + "x \\\\ x &= " + fmtD(xt) + " \\end{aligned} \\] Donc la valeur manquante dans le couple \\((?, " + fmtD(yt) + ")\\) est <b>" + fmtD(xt) + "</b>.";
  return numq("Le couple ordonné \\((?, " + fmtD(yt) + ")\\) se trouve sur la relation \\(y = " + fmtD(m) + "x" + u6sgn(b) + "\\). Quelle est la valeur manquante de x ?", xt, 0.01, sol2,
    { mode: "missing-pair-x", m: m, b: b, yt: yt });
}, ["Un couple ordonné sur une relation doit satisfaire son équation quand la valeur connue est remplacée.", "Remplace la coordonnée connue, puis résous la petite équation qui reste."]);

// 12. L2, 7.1: describe the relationship shown in a graph of discrete points.
E("u6-describe-graph", 6, ["7.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var ctx = pick([
      { xl: "invités", yl: "coût ($)", thing: "le coût total en dollars", per: "invité" },
      { xl: "heures", yl: "distance (km)", thing: "la distance en kilomètres", per: "heure" },
      { xl: "semaines", yl: "économies ($)", thing: "l'épargne en dollars", per: "semaine" }
    ]);
    var b = ri(0, 8), m = ri(2, 6);
    var xmax = 5, ymax = b + m * xmax;
    var pts = []; for (var k = 0; k <= xmax; k++) pts.push([k, b + m * k]);
    var corr = "Quand la valeur de x augmente de 1, " + ctx.thing + " augmente de " + fmtD(m) + ", à partir de " + fmtD(b) + ".";
    var ds = u6pick3(corr, [
      { t: "Quand la valeur de x augmente de 1, " + ctx.thing + " augmente de " + fmtD(b) + ", à partir de " + fmtD(m) + ".", fb: "Cela échange le départ et le pas. Le premier point est à " + fmtD(b) + ", et les points voisins montent de " + fmtD(m) + "." },
      { t: "Quand la valeur de x augmente de 1, " + ctx.thing + " augmente de " + fmtD(m + 1) + ", à partir de " + fmtD(b) + ".", fb: "Le départ est correct, mais compare deux points voisins : la montée est de " + fmtD(m) + ", et non de " + fmtD(m + 1) + "." },
      { t: "Quand la valeur de x augmente de 1, " + ctx.thing + " diminue de " + fmtD(m) + ", à partir de " + fmtD(b) + ".", fb: "Les points montent quand x augmente, donc les valeurs augmentent ; elles ne diminuent pas." },
      { t: "Quand la valeur de x augmente de " + fmtD(m) + ", " + ctx.thing + " augmente de 1, à partir de " + fmtD(b) + ".", fb: "Cela inverse les rôles du pas et du changement de x. Lis un pas de x et vérifie la montée de y." }
    ]);
    if (!ds) continue;
    var sol = "Lis le premier point et la montée entre les points voisins : \\[ \\begin{aligned} \\text{départ} &= " + fmtD(b) + " \\\\ \\text{pas} &= " + fmtD(b + m) + " - " + fmtD(b) + " = " + fmtD(m) + " \\end{aligned} \\] Donc la relation est <b>" + corr + "</b>";
    var q = mcq("Le graphique montre une relation linéaire en points séparés. L'axe des abscisses est mesuré en " + ctx.xl + " et l'axe des ordonnées en " + ctx.yl + ". Quelle phrase décrit la relation entre les variables ?",
      { t: corr, fb: "Exact. Le premier point donne le départ et la montée régulière donne le pas." }, ds, sol,
      { mode: "describe-graph", b: b, m: m, ctx: ctx.xl });
    q.figure = u6graphPts({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, points: pts });
    return q;
  }
  var qf = mcq("Le graphique montre une relation linéaire en points séparés. L'axe des abscisses est mesuré en heures et l'axe des ordonnées en distance (km). Quelle phrase décrit la relation entre les variables ?",
    { t: "Quand la valeur de x augmente de 1, la distance en kilomètres augmente de 3, à partir de 2.", fb: "Exact. Le premier point donne le départ et la montée régulière donne le pas." },
    [{ t: "Quand la valeur de x augmente de 1, la distance en kilomètres augmente de 2, à partir de 3.", fb: "Cela échange le départ et le pas." }, { t: "Quand la valeur de x augmente de 1, la distance en kilomètres augmente de 4, à partir de 2.", fb: "La montée entre les points voisins est de 3, et non de 4." }, { t: "Quand la valeur de x augmente de 1, la distance en kilomètres diminue de 3, à partir de 2.", fb: "Les points montent, donc les valeurs augmentent." }],
    "Le premier point est 2 et les points voisins montent de 3, donc la relation est <b>quand x augmente de 1, la distance augmente de 3, à partir de 2</b>.", { mode: "describe-graph-fallback" });
  var pf = []; for (var k2 = 0; k2 <= 5; k2++) pf.push([k2, 2 + 3 * k2]);
  qf.figure = u6graphPts({ xmax: 5, ymax: 17, xlab: "heures", ylab: "distance (km)", points: pf });
  return qf;
}, ["Commence par le point où x vaut 0 : c'est la valeur de départ de la relation.", "Compare deux points voisins pour trouver de combien y change pour chaque pas de 1 de x."]);

// 13. L2, 7.4: construct the graph (choose the correct set of plotted points) for an equation.
E("u6-construct-graph-points", 6, ["7.4"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var m = ri(2, 6), b = ri(1, 8);
    if (m === b) continue;
    var win = pick([[0, 1, 2, 3], [1, 2, 3, 4], [0, 1, 2, 3, 4], [2, 3, 4, 5]]);
    function setStr(mm, bb) { var p = []; for (var k = 0; k < win.length; k++) p.push("(" + win[k] + ", " + fmtD(mm * win[k] + bb) + ")"); return p.join(", "); }
    var corr = setStr(m, b);
    var ds = u6pick3(corr, [
      { t: setStr(b, m), fb: "Cet ensemble vient de l'échange du pas et du départ. Vérifie le point où x = 0 : sa valeur de y devrait être " + fmtD(b) + "." },
      { t: setStr(m, -b), fb: "Cet ensemble soustrait la valeur de départ. À x = 0, l'équation donne y = " + fmtD(b) + ", une valeur positive." },
      { t: setStr(m + 1, b), fb: "Cet ensemble utilise un pas de " + fmtD(m + 1) + ". Le pas de l'équation est le nombre qui multiplie x, c'est-à-dire " + fmtD(m) + "." },
      { t: setStr(m, b + m), fb: "Cet ensemble commence un pas trop haut. À x = 0, la valeur de y est le départ, " + fmtD(b) + ", et non " + fmtD(b + m) + "." }
    ]);
    if (!ds) continue;
    var lines = win.map(function (xv) { return "x=" + xv + "&:\\ y = " + fmtD(m * xv + b); }).join(" \\\\ ");
    var sol = "Remplace chaque valeur de \\(x\\) dans \\(y = " + fmtD(m) + "x + " + fmtD(b) + "\\) : \\[ \\begin{aligned} " + lines + " \\end{aligned} \\] Tracer ces valeurs donne l'ensemble de points <b>" + corr + "</b>.";
    return mcq("Un graphique de la relation \\(y = " + fmtD(m) + "x + " + fmtD(b) + "\\) est construit en traçant des points pour \\(x = " + win.join(", ") + "\\). Quel ensemble de points est tracé ?",
      { t: corr, fb: "Exact. Chaque point vient du remplacement de sa valeur de x dans l'équation." }, ds, sol,
      { mode: "construct-graph-points", m: m, b: b });
  }
  return mcq("Un graphique de la relation \\(y = 2x + 3\\) est construit en traçant des points pour \\(x = 0, 1, 2, 3\\). Quel ensemble de points est tracé ?",
    { t: "(0, 3), (1, 5), (2, 7), (3, 9)", fb: "Exact. Chaque point vient du remplacement de sa valeur de x dans l'équation." },
    [{ t: "(0, 2), (1, 5), (2, 8), (3, 11)", fb: "Cet ensemble échange le pas et le départ." }, { t: "(0, -3), (1, -1), (2, 1), (3, 3)", fb: "Cet ensemble soustrait la valeur de départ." }, { t: "(0, 3), (1, 6), (2, 9), (3, 12)", fb: "Cet ensemble utilise un pas de 3 au lieu de 2." }],
    "Remplace chaque valeur de x : \\[ \\begin{aligned} x=0&:\\ y = 3 \\\\ x=1&:\\ y = 5 \\\\ x=2&:\\ y = 7 \\\\ x=3&:\\ y = 9 \\end{aligned} \\] L'ensemble tracé est <b>(0, 3), (1, 5), (2, 7), (3, 9)</b>.", { mode: "construct-graph-points-fallback" });
}, ["Construis les points un à la fois en remplaçant x = 0, 1, 2, 3 dans l'équation.", "Le point à x = 0 a toujours y égal à la valeur de départ dans l'équation."]);

// 14. L3, 8.7, CR 3: a problem in the a(x + b) = c form.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.7 lists the form a(x + b) = c outright among the equations students solve a problem with; the groups wrapper deals exactly that named form. Indicator-wording ceiling.
// LEVELBASIS: u6-solve-group-problem=model a groups problem as a(x + b) = c and solve (8.7)
E("u6-solve-group-problem", 6, ["8.7"], 2, "gen", function () {
  var a = ri(3, 6), b = ri(1, 4), x = ri(4, 15), c = a * (x + b);
  var ctx = pick([
    { q: "Une école réserve " + a + " fourgonnettes pour une sortie. Chaque fourgonnette transporte x élèves et " + b + " enseignants. En tout, " + c + " personnes voyagent. Combien d'élèves y a-t-il dans chaque fourgonnette ?", unit: "élèves" },
    { q: "Un entraîneur prépare " + a + " trousses identiques. Chaque trousse contient x rondelles et " + b + " rouleaux de ruban. En tout, les trousses contiennent " + c + " articles. Combien de rondelles y a-t-il dans chaque trousse ?", unit: "rondelles" },
    { q: "Un boulanger remplit " + a + " boîtes. Chaque boîte contient x muffins et " + b + " biscuits. En tout, les boîtes contiennent " + c + " pâtisseries. Combien de muffins y a-t-il dans chaque boîte ?", unit: "muffins" }
  ]);
  var sol = "Soit \\(x\\) le nombre par groupe (" + ctx.unit + "). Chacun des " + a + " groupes contient \\(x + " + b + "\\) articles : \\[ \\begin{aligned} " + fmtD(a) + "(x + " + fmtD(b) + ") &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x + " + fmtD(a * b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(a * x) + " \\\\ x &= " + fmtD(x) + " \\end{aligned} \\] Donc il y a <b>" + fmtD(x) + " " + ctx.unit + "</b> dans chaque groupe.";
  return numq(ctx.q, x, 0.01, sol, { mode: "solve-group-problem", a: a, b: b, unit: ctx.unit });
}, ["Chaque groupe contient la quantité inconnue plus le supplément fixe, et il y a plusieurs groupes identiques.", "Écris l'équation avec des parenthèses, développe, puis soustrais et divise."]);

// 15. L3, 7.3, CR 2: extend a graphed discrete relation to a missing ordered pair.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 7.3 names determining the missing value in an ordered pair for a given equation; the deal reads the start and the step off the graphed points and extends the taught pattern to the asked x. Indicator-wording ceiling.
// LEVELBASIS: u6-graph-extend-pair=extend a graphed linear pattern to a missing ordered pair value (7.3)
E("u6-graph-extend-pair", 6, ["7.3"], 2, "gen", function () {
  var ctx = pick([
    { xl: "caisses", yl: "bouteilles", thing: "bouteilles" },
    { xl: "jours", yl: "tours", thing: "tours" },
    { xl: "sacs", yl: "billes", thing: "billes" }
  ]);
  var b = ri(1, 9), m = ri(2, 5), xmax = 4, xq = ri(6, 9);
  var ymax = b + m * xmax, ans = b + m * xq;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push([k, b + m * k]);
  var sol = "Les points suivent une régularité constante avec un départ de " + fmtD(b) + " et un pas de " + fmtD(m) + ", donc la relation est \\(y = " + fmtD(m) + "x + " + fmtD(b) + "\\). Prolonge-la jusqu'à \\(x = " + xq + "\\) : \\[ \\begin{aligned} y &= " + fmtD(m) + "(" + xq + ") + " + fmtD(b) + " \\\\ &= " + fmtD(m * xq) + " + " + fmtD(b) + " \\\\ &= " + fmtD(ans) + " \\end{aligned} \\] Donc la valeur manquante dans le couple \\((" + xq + ", \\ ?)\\) est <b>" + fmtD(ans) + "</b>.";
  var q = numq("Le graphique montre une relation linéaire en points séparés. L'axe des abscisses est mesuré en " + ctx.xl + " et l'axe des ordonnées en " + ctx.yl + ". La régularité se poursuit de la même façon. Quelle est la valeur manquante de y dans le couple ordonné (" + xq + ", ?) ?", ans, 0.01, sol,
    { mode: "graph-extend-pair", b: b, m: m, xq: xq, ctx: ctx.xl });
  q.figure = u6graphPts({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, points: pts });
  return q;
}, ["Trouve d'abord la régularité à partir des points tracés : une valeur de départ et un pas constant.", "Construis l'équation à partir du départ et du pas, puis remplace la valeur de x donnée."]);

// 16. L3, 8.3: verify a claimed solution by substitution and judge the conclusion.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.3 names verifying the solution to a given linear equation; the verdict follows from the taught substitution check, and the true solution carried in the key comes from the unit's standard two-step solve. The wrong claim is the standard check this indicator teaches, not a fresh flaw the student must diagnose. Indicator-wording ceiling and error-framing principle.
// LEVELBASIS: u6-verify-conclusion=verify a claimed solution by substitution and state the correct solution (8.3)
E("u6-verify-conclusion", 6, ["8.3"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 8), b = ri(1, 12), xt = ri(2, 12), c = a * xt + b;
    var claim = xt + pick([-3, -2, -1, 1, 2, 3]);
    if (claim <= 0) continue;
    var lhs = a * claim + b;
    var corr = "La vérification donne un côté gauche de " + fmtD(lhs) + ", et non " + fmtD(c) + ", donc x = " + claim + " n'est pas la solution ; la solution est x = " + fmtD(xt) + ".";
    var ds = u6pick3(corr, [
      { t: "La vérification donne un côté gauche de " + fmtD(lhs) + ", qui correspond à " + fmtD(c) + ", donc x = " + claim + " est la solution dans ce travail.", fb: "Compare les deux côtés : le côté gauche donne " + fmtD(lhs) + " et le côté droit est " + fmtD(c) + ". Ils ne sont pas égaux." },
      { t: "La vérification donne un côté gauche de " + fmtD(c) + ", donc x = " + claim + " est la solution ; aucun autre travail n'est nécessaire.", fb: "Cela donne le côté droit comme résultat de la vérification sans faire le remplacement. Calcule d'abord " + fmtD(a) + "(" + claim + ") + " + fmtD(b) + "." },
      { t: "Le remplacement ne peut pas vérifier cette équation, donc l'affirmation doit être acceptée telle quelle, sans vérification.", fb: "Le remplacement vérifie n'importe quelle équation : mets la valeur affirmée à la place de x et compare les deux côtés." },
      { t: "La vérification donne un côté gauche de " + fmtD(lhs + a) + ", donc la solution est x = " + fmtD(claim) + " après tout dans ce calcul de vérification.", fb: "Revérifie la multiplication : " + fmtD(a) + " fois " + claim + " donne " + fmtD(a * claim) + ", et ajouter " + fmtD(b) + " donne " + fmtD(lhs) + "." }
    ]);
    if (!ds) continue;
    var sol = "Remplace la valeur affirmée et compare les côtés : \\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(a) + "(" + claim + ") + " + fmtD(b) + " \\\\ &= " + fmtD(lhs) + " \\\\ " + fmtD(lhs) + " &\\ne " + fmtD(c) + " \\end{aligned} \\] Résoudre l'équation donne \\(x = " + fmtD(xt) + "\\), car \\(" + fmtD(a) + "(" + fmtD(xt) + ") + " + fmtD(b) + " = " + fmtD(c) + "\\). Donc la conclusion correcte est <b>" + corr + "</b>";
    return mcq("Un élève affirme que \\(x = " + claim + "\\) est la solution de \\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\) et la vérifie par remplacement. Quelle conclusion est correcte ?",
      { t: corr, fb: "Exact. Le côté gauche obtenu ne correspond pas au côté droit, donc l'affirmation échoue à la vérification." }, ds, sol,
      { mode: "verify-conclusion", a: a, b: b, claim: claim });
  }
  return mcq("Un élève affirme que \\(x = 5\\) est la solution de \\(3x + 2 = 14\\) et la vérifie par remplacement. Quelle conclusion est correcte ?",
    { t: "La vérification donne un côté gauche de 17, et non 14, donc x = 5 n'est pas la solution ; la solution est x = 4.", fb: "Exact. 3(5) + 2 = 17, ce qui n'égale pas 14." },
    [{ t: "La vérification donne un côté gauche de 17, qui correspond à 14, donc x = 5 est la solution dans ce travail.", fb: "17 et 14 ne sont pas égaux, donc l'affirmation échoue." }, { t: "La vérification donne un côté gauche de 14, donc x = 5 est la solution ; aucun autre travail n'est nécessaire dans ce travail.", fb: "Calcule 3(5) + 2 : cela donne 17, et non 14." }, { t: "Le remplacement ne peut pas vérifier cette équation, donc l'affirmation doit être acceptée telle quelle.", fb: "Le remplacement vérifie n'importe quelle équation." }],
    "Remplace : \\[ \\begin{aligned} 3x + 2 &= 3(5) + 2 \\\\ &= 17 \\\\ 17 &\\ne 14 \\end{aligned} \\] Donc la conclusion correcte est <b>x = 5 n'est pas la solution ; la solution est x = 4</b>.", { mode: "verify-conclusion-fallback" });
}, ["Une vérification par remplacement compare le côté gauche calculé avec le côté droit.", "Fais le remplacement toi-même d'abord, puis juge chaque conclusion avec tes nombres."]);

/* Bimodal build additions (Nov 19, 2026): two selected-response generators for Unit 6, on the thinnest indicators 8.6 and 7.1. SME-flagged for the specialist pass. */
E("u6-add-premiere-etape", 6, ["8.6"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(3, 8), b = ri(2, 9), x = ri(4, 9);
    if (b === a) continue;
    var ax = a * x, c = ax + b;
    if (ax < 10 || c + b > 99) continue;
    var name = pick(["Élise", "Noah", "Chloé", "Hugo", "Léa", "Nathan"]);
    var keyT = fmtD(a) + "x = " + fmtD(ax);
    var sol = "La première ligne ajoute " + fmtD(b) + " au côté droit. Pour défaire l'addition de " + fmtD(b) + ", il faut plutôt soustraire " + fmtD(b) + " des deux côtés.\\[ \\begin{aligned} " + fmtD(a) + "x + " + fmtD(b) + " &= " + fmtD(c) + " \\\\ " + fmtD(a) + "x &= " + fmtD(c) + " - " + fmtD(b) + " \\\\ " + fmtD(a) + "x &= " + fmtD(ax) + " \\end{aligned} \\] La première ligne devrait donc être <b>" + keyT + "</b>.";
    return mcq(name + " résout l'équation \\(" + fmtD(a) + "x + " + fmtD(b) + " = " + fmtD(c) + "\\). La première ligne de son travail est \\(" + fmtD(a) + "x = " + fmtD(c + b) + "\\). Cette ligne est fausse. Quelle équation devrait être la première ligne ?",
      { t: keyT, fb: "Exact. Soustraire " + fmtD(b) + " des deux côtés donne " + fmtD(c) + " - " + fmtD(b) + " = " + fmtD(ax) + "." },
      [{ t: fmtD(a) + "x = " + fmtD(c + b), fb: "C'est la ligne qui contient l'erreur. Elle ajoute " + fmtD(b) + " au côté droit au lieu de le soustraire." },
       { t: fmtD(a) + "x = " + fmtD(c), fb: "Cela laisse le côté droit inchangé. Le " + fmtD(b) + " doit être soustrait des deux côtés, et non ignoré." },
       { t: fmtD(b) + "x = " + fmtD(ax), fb: "Cela change le coefficient de x. Le coefficient reste " + fmtD(a) + " ; seule la constante se déplace." }],
      sol, { mode: "premiere-etape", a: a, b: b });
  }
  return mcq("Élise résout l'équation \\(3x + 4 = 19\\). La première ligne de son travail est \\(3x = 23\\). Cette ligne est fausse. Quelle équation devrait être la première ligne ?",
    { t: "3x = 15", fb: "Exact. Soustraire 4 des deux côtés donne 19 - 4 = 15." },
    [{ t: "3x = 23", fb: "C'est la ligne qui contient l'erreur." }, { t: "3x = 19", fb: "Cela laisse le côté droit inchangé." }, { t: "4x = 15", fb: "Cela change le coefficient de x." }],
    "Pour défaire l'addition de 4, soustrais 4 des deux côtés.\\[ \\begin{aligned} 3x + 4 &= 19 \\\\ 3x &= 15 \\end{aligned} \\] La première ligne devrait donc être <b>3x = 15</b>.",
    { mode: "premiere-etape-fallback" });
}, ["Regarde ce que la première ligne a fait à la constante du côté gauche.", "Défais une addition en soustrayant la même valeur des deux côtés."]);

E("u6-add-tableau-relation", 6, ["7.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var m = ri(2, 6), b = ri(1, 9);
    if (m === b) continue;
    var ctx = pick([
      { xp: "nombre d'heures", yp: "la distance en kilomètres" },
      { xp: "nombre de caisses", yp: "le nombre de bouteilles" },
      { xp: "nombre de sacs", yp: "le nombre de billes" },
      { xp: "nombre de jours", yp: "la hauteur en centimètres" },
      { xp: "nombre de billets", yp: "le coût total en dollars" }
    ]);
    function sent(step, start, verb) { return "Quand le " + ctx.xp + " augmente de 1, " + ctx.yp + " " + verb + " de " + fmtD(step) + ", en partant de " + fmtD(start) + "."; }
    var keyT = sent(m, b, "augmente");
    var prompt = "Un tableau montre une relation linéaire. Quand x vaut 0, y vaut " + fmtD(b) + ". Quand x vaut 1, y vaut " + fmtD(b + m) + ". Quand x vaut 2, y vaut " + fmtD(b + 2 * m) + ". Quand x vaut 3, y vaut " + fmtD(b + 3 * m) + ". Les valeurs de x comptent le " + ctx.xp + ", et les valeurs de y donnent " + ctx.yp + ". Quel énoncé décrit la relation ?";
    var sol = "La valeur à x = 0 est le point de départ, soit " + fmtD(b) + ". Les valeurs voisines de y augmentent de " + fmtD(b + m) + " - " + fmtD(b) + " = " + fmtD(m) + " chaque fois que x augmente de 1. L'énoncé qui décrit la relation est donc <b>" + keyT + "</b>";
    return mcq(prompt,
      { t: keyT, fb: "Exact. Le départ est la valeur à x = 0, et le pas est l'augmentation constante de y." },
      [{ t: sent(b, m, "augmente"), fb: "Cela échange le départ et le pas. Le départ est la valeur à x = 0, soit " + fmtD(b) + "." },
       { t: sent(m + 1, b, "augmente"), fb: "Ce pas est trop grand. Les valeurs voisines de y augmentent de " + fmtD(m) + ", et non de " + fmtD(m + 1) + "." },
       { t: sent(m, b, "diminue"), fb: "Les valeurs de y augmentent quand x augmente, donc la relation augmente au lieu de diminuer." }],
      sol, { mode: "tableau-relation", m: m, b: b });
  }
  return mcq("Un tableau montre une relation linéaire. Quand x vaut 0, y vaut 2. Quand x vaut 1, y vaut 5. Quand x vaut 2, y vaut 8. Quand x vaut 3, y vaut 11. Les valeurs de x comptent le nombre d'heures, et les valeurs de y donnent la distance en kilomètres. Quel énoncé décrit la relation ?",
    { t: "Quand le nombre d'heures augmente de 1, la distance en kilomètres augmente de 3, en partant de 2.", fb: "Exact. Le départ est 2 et le pas est 3." },
    [{ t: "Quand le nombre d'heures augmente de 1, la distance en kilomètres augmente de 2, en partant de 3.", fb: "Cela échange le départ et le pas." },
     { t: "Quand le nombre d'heures augmente de 1, la distance en kilomètres augmente de 4, en partant de 2.", fb: "Ce pas est trop grand." },
     { t: "Quand le nombre d'heures augmente de 1, la distance en kilomètres diminue de 3, en partant de 2.", fb: "Les valeurs de y augmentent, donc la relation augmente." }],
    "La valeur à x = 0 est le point de départ, soit 2. Les valeurs voisines de y augmentent de 3 chaque fois. L'énoncé qui décrit la relation est donc <b>Quand le nombre d'heures augmente de 1, la distance en kilomètres augmente de 3, en partant de 2.</b>",
    { mode: "tableau-relation-fallback" });
}, ["Commence par la valeur où x vaut 0 : c'est la valeur de départ de la relation.", "Compare deux valeurs voisines de y pour trouver de combien y change pour chaque pas de 1 en x."]);
