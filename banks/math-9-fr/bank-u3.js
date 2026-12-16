// Math 9 (French) Unit 3 Powers and Exponent Laws question bank
// Cut verbatim from the standalone bank source
// (math-9-review-fr/bank-src.js, lines 753 to 1214).
// CRMARKS: u3-two-laws-evaluate=3
// CRMARKS: u3-power-of-product-quotient=3
// CRMARKS: u3-sum-of-powers=3
// CRMARKS: u3-difference-of-powers=2
// CRMARKS: u3-three-laws-evaluate=3
// CRMARKS: u3-law-then-sum-difference=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-repeated-multiplication=2
// CRMARKS: u3-power-from-repeated=2
// CRMARKS: u3-interchanged-base-exponent=2
// CRMARKS: u3-parentheses-sign=2
// CRMARKS: u3-zero-exponent=2
// CRMARKS: u3-product-law=2
// CRMARKS: u3-quotient-law=2
// CRMARKS: u3-power-of-power-law=2
// CRMARKS: u3-explanations-var=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-repeated-multiplication=b
// BIMODAL: u3-power-from-repeated=a
// BIMODAL: u3-interchanged-base-exponent=a
// BIMODAL: u3-parentheses-sign=a
// BIMODAL: u3-zero-exponent=a
// BIMODAL: u3-product-law=a
// BIMODAL: u3-quotient-law=a
// BIMODAL: u3-power-of-power-law=a
// BIMODAL: u3-explanations-var=b
// Bimodal completion, December 16, 2026 (Jason's approval): the
// Unit 3 bimodal identification is completed by registering the entry
// the November 20 classification had not covered.
// u3-growth-power-mc was authored December 16, 2026 and strips to
// writing the growth factor as a power.
// CRMARKS: u3-growth-power-mc=2
// BIMODAL: u3-growth-power-mc=a
/* Unit 3: Powers and Exponent Laws */
// Unit 3: Powers and Exponent Laws

function u3Pick3(correct, pairs) {
  var out = [], seen = {};
  seen[String(correct)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var v = pairs[i].v;
    if (!seen[String(v)]) { seen[String(v)] = 1; out.push({ t: fmtD(v), fb: pairs[i].fb }); }
  }
  return out;
}
function u3PowDist(a, correctExp, pairs) {
  var out = [], seen = {};
  seen[String(correctExp)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var e = pairs[i].v;
    if (!seen[String(e)]) { seen[String(e)] = 1; out.push({ t: "\\(" + a + "^{" + e + "}\\)", fb: pairs[i].fb }); }
  }
  return out;
}
function u3MultStr(factor, count) {
  var parts = [];
  for (var i = 0; i < count; i++) parts.push(String(factor));
  return "\\(" + parts.join("\\times ") + "\\)";
}

E("u3-repeated-multiplication", 3, ["3.6"], 1, "gen", function () {
  var b = ri(2, 12), e = ri(2, 6);
  var correct = u3MultStr(b, e);
  var cands = [
    { t: u3MultStr(b, e + 1), fb: "Cela utilise un facteur de trop. Compte l'exposant." },
    { t: u3MultStr(b, e - 1), fb: "Cela utilise un facteur de moins. Compte l'exposant." },
    { t: u3MultStr(e, e), fb: "Cela répète l'exposant. La base est le facteur qui se répète." },
    { t: u3MultStr(b, b), fb: "Cela répète la base autant de fois que sa propre valeur." },
    { t: u3MultStr(b + 1, e), fb: "Cela change la base. Garde la base de la puissance." }
  ];
  var ds = [], seen = {}; seen[correct] = 1;
  for (var i = 0; i < cands.length && ds.length < 3; i++) { if (!seen[cands[i].t]) { seen[cands[i].t] = 1; ds.push(cands[i]); } }
  return mcq("Comment écrit-on \\(" + b + "^{" + e + "}\\) comme multiplication répétée ?",
    { t: correct, fb: "Exact. La base se répète autant de fois que l'exposant l'indique." }, ds,
    "La base est \\(" + b + "\\) et l'exposant est \\(" + e + "\\), donc écris \\(" + b + "\\) comme facteur \\(" + e + "\\) fois : \\[ " + correct.replace("\\(", "").replace("\\)", "") + " \\] Donc la multiplication répétée est <b>" + correct + "</b>.",
    { mode: "power-to-repeated", b: b, e: e });
}, ["L'exposant te dit combien de fois la base apparaît comme facteur.", "Écris la base, puis continue à multiplier par elle jusqu'à utiliser le nombre indiqué par l'exposant."]);

E("u3-power-from-repeated", 3, ["3.7"], 1, "gen", function () {
  var mode = pick(["pos", "neg"]);
  if (mode === "pos") {
    var b = ri(2, 9), c = ri(2, 6);
    while (b === c) { b = ri(2, 9); }
    var shown = u3MultStr(b, c);
    var ds = u3PowDist(b, c, [
      { v: b, fb: "Cela échange la base et le nombre de facteurs." },
      { v: c + 1, fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { v: c - 1, fb: "Cela soustrait un de l'exposant. Compte les facteurs montrés." },
      { v: b + c, fb: "Cela additionne la base et le nombre de facteurs. L'exposant est seulement ce nombre." }
    ]);
    // u3PowDist builds options with base b, but the swapped option needs base c; fix by rebuilding manually when needed
    return mcq("Comment écrit-on " + shown + " comme une seule puissance ?",
      { t: "\\(" + b + "^{" + c + "}\\)", fb: "Exact. Le facteur répété est la base et le nombre de facteurs est l'exposant." },
      [
        { t: "\\(" + c + "^{" + b + "}\\)", fb: "Cela échange la base et le nombre de facteurs." },
        { t: "\\(" + b + "^{" + (c + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
        { t: "\\(" + b + "^{" + Math.max(1, c - 1) + "}\\)", fb: "Cela soustrait un de l'exposant. Compte les facteurs montrés." }
      ],
      "Il y a \\(" + c + "\\) facteurs, et chaque facteur est \\(" + b + "\\), donc la puissance est \\(" + b + "^{" + c + "}\\). Donc la puissance unique est <b>\\(" + b + "^{" + c + "}\\)</b>.",
      { mode: "repeated-to-power-pos", b: b, c: c });
  }
  var nb = ri(2, 6), nc = ri(2, 5);
  while (nb === nc) { nb = ri(2, 6); }
  var nshown = u3MultStr("(-" + nb + ")", nc);
  return mcq("Comment écrit-on " + nshown + " comme une seule puissance ?",
    { t: "\\((-" + nb + ")^{" + nc + "}\\)", fb: "Exact. Toute la valeur entre parenthèses est la base répétée." },
    [
      { t: "\\(" + nb + "^{" + nc + "}\\)", fb: "Cela retire le signe négatif de la base." },
      { t: "\\((-" + nb + ")^{" + (nc + 1) + "}\\)", fb: "Cela ajoute un à l'exposant. Compte les facteurs montrés." },
      { t: "\\((-" + nc + ")^{" + nb + "}\\)", fb: "Cela échange la valeur de la base et le nombre de facteurs." }
    ],
    "Il y a \\(" + nc + "\\) facteurs, et chaque facteur est \\((-" + nb + ")\\), donc la puissance est \\((-" + nb + ")^{" + nc + "}\\). Donc la puissance unique est <b>\\((-" + nb + ")^{" + nc + "}\\)</b>.",
    { mode: "repeated-to-power-neg", b: nb, c: nc });
}, ["Compte d'abord les facteurs. Ce nombre devient l'exposant.", "Écris le facteur répété comme base, puis utilise ton compte comme exposant."]);

// December 16, 2026 (French mirror of the new English entry): the first part of the former
// growth item's sketch (read the power that gives the count after h periods) stands on its own
// here as a Level 1 selected-response entry, so the split-off three-part constructed-response
// item is not the only carrier of the context.
E("u3-growth-power-mc", 3, ["3.7"], 1, "gen", function () {
  var fam = pick(["bacteria", "folding"]);
  if (fam === "bacteria") {
    var mult = pick([2, 3]);
    var start = pick([3, 4, 5, 6, 8, 10]);
    var h = ri(3, 6);
    var key = start * Math.pow(mult, h);
    var prompt = "Une culture de bactéries commence avec " + start + " bactéries. Le nombre " + (mult === 2 ? "double" : "triple") + " chaque heure. Combien de bactéries y a-t-il après " + h + " heures ?";
    var sol = "Après chaque heure, le nombre est multiplié par " + mult + ", donc après " + h + " heures, il a été multiplié " + h + " fois : \\[ \\begin{aligned} \\text{nombre} &= " + start + "\\times " + mult + "^{" + h + "} \\\\ &= " + key + " \\end{aligned} \\] Donc il y a <b>" + fmtD(key) + "</b> bactéries.";
    var dsG = u3Pick3(key, [
      { v: start * Math.pow(mult, h - 1), fb: "Cela utilise " + (h - 1) + " périodes de croissance au lieu de " + h + ". Le nombre est multiplié une fois par heure, pendant " + h + " heures." },
      { v: start * Math.pow(mult, h + 1), fb: "Cela utilise " + (h + 1) + " périodes de croissance au lieu de " + h + ". Le nombre est multiplié une fois par heure, pendant " + h + " heures." },
      { v: start * h * mult, fb: "Cela multiplie le nombre de départ par les heures et par le facteur. La croissance répétée est une puissance, pas un produit des trois nombres." },
      { v: start + Math.pow(mult, h), fb: "Cela additionne la puissance au nombre de départ. Chaque bactérie de départ produit sa propre ligne de croissance, donc le nombre de départ multiplie la puissance." },
      { v: Math.pow(start * mult, h), fb: "Cela met le produit du nombre de départ et du facteur à la puissance. Seul le facteur de croissance est élevé à la puissance ; le nombre de départ le multiplie une fois." }
    ]);
    return mcq(prompt, { t: fmtD(key), fb: "Exact. La croissance répétée est le facteur de croissance élevé au nombre d'heures, multiplié par le nombre de départ." }, dsG, sol, { mode: "growth-power-bacteria", mult: mult, start: start, h: h });
  }
  var side0 = pick([2, 4, 8]);
  var folds = ri(3, 5);
  var keyF = side0 * Math.pow(2, folds);
  var promptF = "Une feuille de papier a une aire de " + side0 + " unités carrées. Chaque pli double l'épaisseur, et après " + folds + " plis, la pile se comporte comme une seule feuille dont l'aire effective est multipliée par 2 pour chaque pli. Quelle est l'aire effective après " + folds + " plis ?";
  var solF = "Chaque pli multiplie l'aire effective par 2, donc après " + folds + " plis, elle a été multipliée " + folds + " fois : \\[ \\begin{aligned} \\text{aire} &= " + side0 + "\\times 2^{" + folds + "} \\\\ &= " + keyF + " \\end{aligned} \\] Donc l'aire effective est <b>" + fmtD(keyF) + "</b> unités carrées.";
  var dsF = u3Pick3(keyF, [
    { v: side0 * Math.pow(2, folds - 1), fb: "Cela utilise " + (folds - 1) + " plis au lieu de " + folds + ". L'aire est multipliée une fois par pli." },
    { v: side0 * Math.pow(2, folds + 1), fb: "Cela utilise " + (folds + 1) + " plis au lieu de " + folds + ". L'aire est multipliée une fois par pli." },
    { v: side0 * folds * 2, fb: "Cela multiplie l'aire de départ par les plis et par 2. Un doublement répété est une puissance, pas un produit des trois nombres." },
    { v: side0 + Math.pow(2, folds), fb: "Cela additionne la puissance à l'aire de départ. L'aire de départ multiplie la puissance." }
  ]);
  return mcq(promptF, { t: fmtD(keyF), fb: "Exact. Un doublement répété est 2 élevé au nombre de plis, multiplié par l'aire de départ." }, dsF, solF, { mode: "growth-power-folding", side0: side0, folds: folds });
}, ["Une croissance répétée par le même facteur est une puissance : le facteur, élevé au nombre de périodes.", "Compte combien de fois le facteur de croissance est appliqué, et utilise ce nombre comme exposant."]);

E("u3-evaluate-single-power", 3, ["3.10"], 1, "gen", function () {
  var tuples = [];
  for (var pb = 2; pb <= 12; pb++) for (var pe = 2; pe <= 4; pe++) tuples.push([pb, pe, 1]);
  for (var qb = 2; qb <= 6; qb++) tuples.push([qb, 5, 1]);
  for (var nb2 = 2; nb2 <= 9; nb2++) for (var ne = 2; ne <= 3; ne++) tuples.push([nb2, ne, -1]);
  var tt = pick(tuples), b = tt[0], e = tt[1], mode = tt[2] < 0 ? "neg" : "pos";
  var val, shown;
  if (mode === "neg") { val = Math.pow(-b, e); shown = "(-" + b + ")^{" + e + "}"; }
  else { val = Math.pow(b, e); shown = b + "^{" + e + "}"; }
  var base = (mode === "neg") ? -b : b;
  var sol = "Développe en multiplication répétée et multiplie étape par étape : \\[ \\begin{aligned} " + shown + " &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.";
  return numq("Calcule \\(" + shown + "\\).", val, 0, sol, { mode: "evaluate-single", base: base, e: e });
}, ["Développe d'abord la puissance en multiplication répétée.", "Multiplie la base par elle-même, en utilisant l'exposant comme nombre de fois."]);

E("u3-interchanged-base-exponent", 3, ["3.4", "3.5"], 1, "gen", function () {
  var tuples = [];
  for (var x = 2; x <= 8; x++) for (var y = 2; y <= 5; y++) {
    if (x === y) continue;
    var vx = Math.pow(x, y), vy = Math.pow(y, x);
    if (vx === vy || vx > 20000 || vy > 20000) continue;
    tuples.push([x, y, vx, vy]);
  }
  var t = pick(tuples), a = t[0], b = t[1], va = t[2], vb = t[3];
  var mode = pick(["evalA", "evalB", "greater", "difference"]);
  if (mode === "greater") {
    var greater = va > vb ? "\\(" + a + "^{" + b + "}\\)" : "\\(" + b + "^{" + a + "}\\)";
    var other = va > vb ? "\\(" + b + "^{" + a + "}\\)" : "\\(" + a + "^{" + b + "}\\)";
    return mcq("Laquelle est la plus grande, \\(" + a + "^{" + b + "}\\) ou \\(" + b + "^{" + a + "}\\) ?",
      { t: greater, fb: "Exact. Sa multiplication répétée donne la plus grande valeur." },
      [
        { t: other, fb: "Cette puissance a la plus petite valeur. Développe les deux et compare." },
        { t: "\\(" + a + "^{" + a + "}\\)", fb: "Cela change l'exposant pour qu'il égale la base." },
        { t: "\\(" + b + "^{" + b + "}\\)", fb: "Cela change l'exposant pour qu'il égale la base." }
      ],
      "Développe chaque puissance : \\[ \\begin{aligned} " + a + "^{" + b + "} &= " + fmtD(va) + " \\\\ " + b + "^{" + a + "} &= " + fmtD(vb) + " \\end{aligned} \\] En comparant les valeurs, la plus grande puissance est <b>" + greater + "</b>.",
      { mode: "which-greater",shape:"which-greater", a: a, b: b });
  }
  if (mode === "difference") {
    var diff = Math.abs(va - vb);
    var ds = u3Pick3(diff, [
      { v: diff + a, fb: "C'est un peu trop grand. Soustrais les deux valeurs avec soin." },
      { v: Math.abs(diff - b), fb: "C'est un peu trop petit. Soustrais les deux valeurs avec soin." },
      { v: va + vb, fb: "Cela additionne les valeurs. La question demande la différence." },
      { v: diff + 10, fb: "C'est trop grand. Trouve chaque valeur, puis soustrais." },
      { v: Math.abs(a - b), fb: "Cela soustrait les petits nombres, pas les deux valeurs des puissances." }
    ]);
    return mcq("Quelle est la différence entre \\(" + a + "^{" + b + "}\\) et \\(" + b + "^{" + a + "}\\) ?",
      { t: fmtD(diff), fb: "Exact. Tu as trouvé les deux valeurs et tu les as soustraites." }, ds,
      "Trouve d'abord chaque valeur : \\[ \\begin{aligned} " + a + "^{" + b + "} &= " + fmtD(va) + " \\\\ " + b + "^{" + a + "} &= " + fmtD(vb) + " \\end{aligned} \\] La différence est \\(" + fmtD(Math.max(va, vb)) + "-" + fmtD(Math.min(va, vb)) + "=" + fmtD(diff) + "\\). Donc la différence est <b>" + fmtD(diff) + "</b>.",
      { mode: "difference-interchanged",shape:"difference-interchanged", a: a, b: b });
  }
  var isA = (mode === "evalA");
  var base = isA ? a : b, exp = isA ? b : a, val = isA ? va : vb;
  var ds2 = u3Pick3(val, [
    { v: base * exp, fb: "Cela multiplie la base et l'exposant. Utilise la multiplication répétée." },
    { v: isA ? vb : va, fb: "C'est la valeur avec la base et l'exposant échangés." },
    { v: val + base, fb: "C'est un peu trop grand. Développe la puissance au complet." },
    { v: Math.abs(val - base), fb: "C'est un peu trop petit. Développe la puissance au complet." },
    { v: base + exp, fb: "Cela additionne la base et l'exposant. Utilise la multiplication répétée." }
  ]);
  return mcq("Quelle est la valeur de \\(" + base + "^{" + exp + "}\\) ?",
    { t: fmtD(val), fb: "Exact. La base se répète autant de fois que l'exposant l'indique." }, ds2,
    "La base \\(" + base + "\\) se répète \\(" + exp + "\\) fois : \\[ \\begin{aligned} " + base + "^{" + exp + "} &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
    { mode: "evaluate-interchanged",shape:"evaluate-interchanged", base: base, exp: exp });
}, ["Développe les deux puissances en multiplication répétée avant de comparer ou de soustraire.", "Écris la première puissance au complet, en multipliant la base par elle-même."]);

E("u3-parentheses-sign", 3, ["3.8"], 1, "gen", function () {
  var b = ri(2, 9), e = ri(2, 4);
  if (b >= 8 && e === 4) e = 3;
  var form = pick(["bracket", "outside", "inside"]);
  var val, shown;
  if (form === "bracket") { val = Math.pow(-b, e); shown = "(-" + b + ")^{" + e + "}"; }
  else if (form === "outside") { val = -Math.pow(b, e); shown = "-" + b + "^{" + e + "}"; }
  else { val = -Math.pow(b, e); shown = "(-" + b + "^{" + e + "})"; }
  var ds = u3Pick3(val, [
    { v: -val, fb: "Cela a le signe opposé. Vérifie ce que les parenthèses couvrent." },
    { v: Math.pow(b, e), fb: "Cela ignore le signe négatif dans l'expression." },
    { v: -Math.pow(b, e), fb: "Cela met le signe négatif à l'extérieur de la puissance." },
    { v: b * e, fb: "Cela multiplie la base et l'exposant. Utilise la multiplication répétée." },
    { v: val + b, fb: "C'est proche, mais le signe ou la valeur est faux. Développe avec soin." },
    { v: val - b, fb: "C'est proche, mais le signe ou la valeur est faux. Développe avec soin." }
  ]);
  var explain = form === "bracket" ? "Les parenthèses font de \\((-" + b + ")\\) la base, donc la valeur négative est multipliée chaque fois." : "La puissance s'applique d'abord à \\(" + b + "\\), et le signe négatif reste à l'extérieur.";
  return mcq("Calcule \\(" + shown + "\\).",
    { t: fmtD(val), fb: "Exact. Tu as bien tenu compte des parenthèses et du signe." }, ds,
    explain + " \\[ \\begin{aligned} " + shown + " &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
    { mode: "parentheses-" + form,shape:("parentheses-" + form), b: b, e: e });
}, ["Regarde ce que les parenthèses couvrent. Cela te dit quelle est la base.", "Calcule d'abord la partie avec la puissance, puis applique le signe donné par les parenthèses."]);

E("u3-zero-exponent", 3, ["3.9"], 1, "gen", function () {
  var mode = pick(["direct", "direct", "pattern"]);
  if (mode === "pattern") {
    var a = ri(2, 9);
    var ds = u3Pick3(1, [
      { v: 0, fb: "Cela traite l'exposant zéro comme s'il donnait zéro. Suis la régularité vers le bas." },
      { v: a, fb: "C'est la valeur de la puissance d'exposant 1, pas celle d'exposant 0." },
      { v: a * a, fb: "C'est la valeur de la puissance d'exposant 2, pas celle d'exposant 0." }
    ]);
    return mcq("Une régularité montre \\(" + a + "^{3}=" + fmtD(Math.pow(a, 3)) + "\\), \\(" + a + "^{2}=" + fmtD(Math.pow(a, 2)) + "\\) et \\(" + a + "^{1}=" + fmtD(a) + "\\). Chaque étape divise par \\(" + a + "\\). Que vaut \\(" + a + "^{0}\\) ?",
      { t: "1", fb: "Exact. Diviser une fois de plus par la base donne un." }, ds,
      "Chaque étape vers le bas divise par \\(" + a + "\\) : \\[ \\begin{aligned} " + a + "^{1}\\div " + a + " &= " + fmtD(a) + "\\div " + a + " \\\\ &= 1 \\end{aligned} \\] Donc la valeur est <b>1</b>.",
      { mode: "zero-pattern",shape:"zero-pattern", a: a });
  }
  var aList = [];
  for (var ai = -20; ai <= 20; ai++) { if (ai !== 0 && ai !== 1 && ai !== -1) aList.push(ai); }
  aList = aList.concat([2.5, 3.5, 4.5, 5.5, -2.5, -3.5, -4.5, -5.5, 0.5, -0.5, 1.5, -1.5]);
  var a2 = pick(aList);
  var shownA = a2 < 0 ? "(" + fmtD(a2) + ")^{0}" : fmtD(a2) + "^{0}";
  var ds2 = u3Pick3(1, [
    { v: 0, fb: "Cela traite l'exposant zéro comme s'il donnait zéro." },
    { v: a2, fb: "Cela garde la base comme réponse. Un exposant zéro donne un." },
    { v: -1, fb: "Cela a le mauvais signe. Un exposant zéro donne un positif." }
  ]);
  if (Math.abs(a2 - Math.round(a2)) > 1e-9) { for (var zi = 0; zi < ds2.length; zi++) { if (ds2[zi].t === "0") { ds2[zi].t = "0,0"; break; } } }
  return mcq("Calcule \\(" + shownA + "\\).",
    { t: "1", fb: "Exact. Toute base non nulle à la puissance zéro égale un." }, ds2,
    "Une puissance d'exposant \\(0\\) avec une base non nulle égale \\(1\\) : \\[ \\begin{aligned} " + shownA + " &= 1 \\end{aligned} \\] Donc la valeur est <b>1</b>.",
    { mode: "zero-direct",shape:"zero-direct", a: a2 });
}, ["Pense à la régularité quand l'exposant diminue de un chaque fois.", "Divise la valeur de la puissance d'exposant 1 par la base pour arriver à la puissance d'exposant 0."]);

E("u3-product-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 6), n = ri(1, 6);
  if (m === 2 && n === 2) n = 3;
  var ds = u3PowDist(a, m + n, [
    { v: m * n, fb: "Cela multiplie les exposants. La loi du produit les additionne." },
    { v: m + n + 1, fb: "Cela ajoute un de trop. Additionne seulement les deux exposants." },
    { v: m + n - 1, fb: "C'est un de trop petit. Additionne les deux exposants." },
    { v: Math.abs(m - n), fb: "Cela soustrait les exposants. La loi du produit les additionne." },
    { v: m * n + 1, fb: "Cela multiplie et ajoute un. Additionne les exposants à la place." }
  ]);
  return mcq("Écris \\(" + a + "^{" + m + "}\\times " + a + "^{" + n + "}\\) comme une seule puissance.",
    { t: "\\(" + a + "^{" + (m + n) + "}\\)", fb: "Exact. Même base, donc on additionne les exposants." }, ds,
    "Les bases sont les mêmes, donc additionne les exposants : \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + m + "+" + n + "} \\\\ &= " + a + "^{" + (m + n) + "} \\end{aligned} \\] Donc la puissance unique est <b>\\(" + a + "^{" + (m + n) + "}\\)</b>.",
    { mode: "product-law", a: a, m: m, n: n });
}, ["Vérifie si les bases sont les mêmes. Des bases identiques utilisent la loi du produit.", "Additionne les deux exposants et garde la même base."]);

E("u3-quotient-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), n = ri(1, 4), m = n + ri(2, 5);
  var ds = u3PowDist(a, m - n, [
    { v: m + n, fb: "Cela additionne les exposants. La loi du quotient les soustrait." },
    { v: m * n, fb: "Cela multiplie les exposants. La loi du quotient les soustrait." },
    { v: m - n + 1, fb: "C'est un de trop grand. Soustrais seulement les exposants." },
    { v: m - n - 1, fb: "C'est un de trop petit, ou cela utilise le mauvais ordre." },
    { v: m, fb: "Cela garde l'exposant du haut. Soustrais l'exposant du bas." }
  ]);
  return mcq("Écris \\(" + a + "^{" + m + "}\\div " + a + "^{" + n + "}\\) comme une seule puissance.",
    { t: "\\(" + a + "^{" + (m - n) + "}\\)", fb: "Exact. Même base, donc on soustrait les exposants." }, ds,
    "Les bases sont les mêmes, donc soustrais les exposants : \\[ \\begin{aligned} " + a + "^{" + m + "}\\div " + a + "^{" + n + "} &= " + a + "^{" + m + "-" + n + "} \\\\ &= " + a + "^{" + (m - n) + "} \\end{aligned} \\] Donc la puissance unique est <b>\\(" + a + "^{" + (m - n) + "}\\)</b>.",
    { mode: "quotient-law", a: a, m: m, n: n });
}, ["Vérifie si les bases sont les mêmes. Des bases identiques utilisent la loi du quotient.", "Soustrais l'exposant du bas de l'exposant du haut."]);

E("u3-power-of-power-law", 3, ["3.11"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 5), n = ri(2, 4);
  var ds = u3PowDist(a, m * n, [
    { v: m + n, fb: "Cela additionne les exposants. Une puissance d'une puissance les multiplie." },
    { v: m * n + 1, fb: "C'est un de trop grand. Multiplie seulement les deux exposants." },
    { v: m * n - 1, fb: "C'est un de trop petit. Multiplie les deux exposants." },
    { v: Math.abs(m - n), fb: "Cela soustrait les exposants. Multiplie-les à la place." },
    { v: m, fb: "Cela garde seulement l'exposant intérieur. Utilise les deux exposants." }
  ]);
  return mcq("Écris \\((" + a + "^{" + m + "})^{" + n + "}\\) comme une seule puissance.",
    { t: "\\(" + a + "^{" + (m * n) + "}\\)", fb: "Exact. Une puissance d'une puissance multiplie les exposants." }, ds,
    "Pour une puissance d'une puissance, multiplie les exposants : \\[ \\begin{aligned} (" + a + "^{" + m + "})^{" + n + "} &= " + a + "^{" + m + "\\times " + n + "} \\\\ &= " + a + "^{" + (m * n) + "} \\end{aligned} \\] Donc la puissance unique est <b>\\(" + a + "^{" + (m * n) + "}\\)</b>.",
    { mode: "power-of-power-law", a: a, m: m, n: n });
}, ["Une puissance élevée à une autre puissance utilise la loi de la puissance d'une puissance.", "Multiplie l'exposant intérieur par l'exposant extérieur."]);

E("u3-two-laws-evaluate", 3, ["3.12"], 1, "gen", function () {
  var mode = pick(["prod", "quot", "powpow"]);
  var a, expr, val, steps;
  if (mode === "prod") {
    a = ri(2, 6); var m = ri(2, 3), n = ri(2, 3);
    val = Math.pow(a, m + n);
    expr = a + "^{" + m + "}\\times " + a + "^{" + n + "}";
    steps = a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + (m + n) + "} \\\\ &= " + fmtD(val);
  } else if (mode === "quot") {
    a = ri(2, 7); var n2 = ri(1, 2), m2 = n2 + ri(3, 4);
    val = Math.pow(a, m2 - n2);
    expr = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "}";
    steps = a + "^{" + m2 + "}\\div " + a + "^{" + n2 + "} &= " + a + "^{" + (m2 - n2) + "} \\\\ &= " + fmtD(val);
  } else {
    a = ri(2, 5); var m3 = ri(2, 3), n3 = 2;
    val = Math.pow(a, m3 * n3);
    expr = "(" + a + "^{" + m3 + "})^{" + n3 + "}";
    steps = "(" + a + "^{" + m3 + "})^{" + n3 + "} &= " + a + "^{" + (m3 * n3) + "} \\\\ &= " + fmtD(val);
  }
  return numq("Calcule \\(" + expr + "\\) en l'écrivant d'abord comme une seule puissance.", val, 0,
    "Applique d'abord la loi des exposants, puis calcule : \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
    { mode: "two-laws-" + mode,shape:("two-laws-" + mode), a: a });
}, ["Utilise une loi des exposants pour écrire d'abord l'expression comme une seule puissance.", "Combine les exposants avec la loi qui correspond, puis calcule cette puissance."]);

// Solution display fix Nov 29, 2026 (quotDec mode only): the squared value printed with fmtD's default 2 decimals, so exact values showed rounded (1,75^2 = 3,0625 shown as 3,06 against the key 3,0625). dval now prints at 4 decimals; every dealt dv has at most 2 decimals, so its square has at most 4 and the display is exact on every deal. Key unchanged. (Mirror of the math-9 fix.)
E("u3-power-of-product-quotient", 3, ["3.12"], 1, "gen", function () {
  var mode = pick(["prod", "prod", "quotInt", "quotDec"]);
  if (mode === "prod") {
    var a = ri(2, 6), b = ri(2, 6), n = ri(2, 3);
    var val = Math.pow(a * b, n);
    return numq("Calcule \\((" + a + "\\times " + b + ")^{" + n + "}\\).", val, 0,
      "Calcule d'abord la valeur entre parenthèses, puis applique la puissance : \\[ \\begin{aligned} (" + a + "\\times " + b + ")^{" + n + "} &= " + fmtD(a * b) + "^{" + n + "} \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
      { mode: "power-of-product",shape:"power of product", a: a, b: b, n: n });
  }
  if (mode === "quotInt") {
    var pairs = [[6, 2], [6, 3], [8, 2], [8, 4], [9, 3], [10, 2], [10, 5], [12, 3], [12, 4], [15, 3], [15, 5], [20, 4]];
    var pr = pick(pairs), q = pr[0] / pr[1], n2 = ri(2, 3);
    var val2 = Math.pow(q, n2);
    return numq("Calcule \\((" + pr[0] + "\\div " + pr[1] + ")^{" + n2 + "}\\).", val2, 0,
      "Calcule d'abord la valeur entre parenthèses, puis applique la puissance : \\[ \\begin{aligned} (" + pr[0] + "\\div " + pr[1] + ")^{" + n2 + "} &= " + fmtD(q) + "^{" + n2 + "} \\\\ &= " + fmtD(val2) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val2) + "</b>.",
      { mode: "power-of-quotient-int",shape:"power of quotient", a: pr[0], b: pr[1], n: n2 });
  }
  var dpairs = [[3, 2], [5, 2], [7, 2], [9, 2], [5, 4], [3, 4], [7, 4], [9, 4], [6, 4], [10, 4]];
  var dp = pick(dpairs), dv = dp[0] / dp[1], dval = dv * dv;
  return numq("Calcule \\((" + dp[0] + "\\div " + dp[1] + ")^{2}\\). Donne ta réponse comme nombre décimal.", dval, 0.01,
    "Calcule d'abord la valeur entre parenthèses, puis mets-la au carré : \\[ \\begin{aligned} (" + dp[0] + "\\div " + dp[1] + ")^{2} &= " + fmtD(dv) + "^{2} \\\\ &= " + fmtD(dval, 4) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(dval, 4) + "</b>.",
    { mode: "power-of-quotient-dec",shape:"power of quotient", a: dp[0], b: dp[1], n: 2 });
}, ["Commence par la valeur entre parenthèses.", "Calcule entre les parenthèses, puis applique la puissance extérieure à cette valeur."]);

E("u3-sum-of-powers", 3, ["3.13"], 1, "gen", function () {
  var mode = pick(["same", "diff"]);
  var expr, val, steps;
  if (mode === "same") {
    var a = ri(2, 7), m = ri(3, 4), n = ri(2, 3);
    var v1 = Math.pow(a, m), v2 = Math.pow(a, n);
    val = v1 + v2; expr = a + "^{" + m + "}+" + a + "^{" + n + "}";
    steps = a + "^{" + m + "}+" + a + "^{" + n + "} &= " + fmtD(v1) + "+" + fmtD(v2) + " \\\\ &= " + fmtD(val);
  } else {
    var a2 = ri(2, 7), b2 = ri(2, 7), m2 = ri(2, 3), n2 = ri(2, 3);
    var w1 = Math.pow(a2, m2), w2 = Math.pow(b2, n2);
    val = w1 + w2; expr = a2 + "^{" + m2 + "}+" + b2 + "^{" + n2 + "}";
    steps = a2 + "^{" + m2 + "}+" + b2 + "^{" + n2 + "} &= " + fmtD(w1) + "+" + fmtD(w2) + " \\\\ &= " + fmtD(val);
  }
  return numq("Détermine la somme \\(" + expr + "\\). Montre la valeur de chaque puissance dans ton travail.", val, 0,
    "Calcule d'abord chaque puissance séparément, puis additionne : \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] Donc la somme est <b>" + fmtD(val) + "</b>.",
    { mode: "sum-" + mode });
}, ["Calcule chaque puissance séparément avant d'additionner.", "Trouve la valeur de la première puissance, puis celle de la deuxième, puis additionne-les."]);

E("u3-difference-of-powers", 3, ["3.14"], 1, "gen", function () {
  var mode = pick(["same", "diff"]);
  var expr, val, steps;
  if (mode === "same") {
    var a = ri(2, 7), m = ri(3, 4), n = ri(2, 3);
    if (m === n) m = n + 1;
    var v1 = Math.pow(a, m), v2 = Math.pow(a, n);
    val = v1 - v2; expr = a + "^{" + m + "}-" + a + "^{" + n + "}";
    steps = a + "^{" + m + "}-" + a + "^{" + n + "} &= " + fmtD(v1) + "-" + fmtD(v2) + " \\\\ &= " + fmtD(val);
  } else {
    var a2 = ri(3, 8), b2 = ri(2, 6), m2 = ri(2, 3), n2 = ri(2, 3);
    var w1 = Math.pow(a2, m2), w2 = Math.pow(b2, n2);
    if (w1 <= w2) { var tmp = w1; w1 = w2; w2 = tmp; expr = b2 + "^{" + n2 + "}-" + a2 + "^{" + m2 + "}"; steps = b2 + "^{" + n2 + "}-" + a2 + "^{" + m2 + "} &= " + fmtD(w1) + "-" + fmtD(w2) + " \\\\ &= " + fmtD(w1 - w2); val = w1 - w2; }
    else { expr = a2 + "^{" + m2 + "}-" + b2 + "^{" + n2 + "}"; steps = a2 + "^{" + m2 + "}-" + b2 + "^{" + n2 + "} &= " + fmtD(w1) + "-" + fmtD(w2) + " \\\\ &= " + fmtD(w1 - w2); val = w1 - w2; }
  }
  return numq("Détermine la différence \\(" + expr + "\\). Montre la valeur de chaque puissance dans ton travail.", val, 0,
    "Calcule d'abord chaque puissance séparément, puis soustrais : \\[ \\begin{aligned} " + steps + " \\end{aligned} \\] Donc la différence est <b>" + fmtD(val) + "</b>.",
    { mode: "difference-" + mode });
}, ["Calcule chaque puissance séparément avant de soustraire.", "Trouve la valeur de la première puissance, puis celle de la deuxième, puis soustrais."]);

E("u3-find-the-error", 3, ["3.15"], 2, "gen", function () {
  var tuples = [];
  for (var a = 2; a <= 3; a++) for (var m = 2; m <= 4; m++) for (var n = 2; n <= 4; n++) for (var p = 2; p <= 4; p++) {
    if (m * n === m + n) continue;
    var worst = (a === 2) ? 16 : 10;
    if (m * n + p + 1 > worst) continue;
    tuples.push([a, m, n, p]);
  }
  var t = pick(tuples), a = t[0], m = t[1], n = t[2], p = t[3], q = 1;
  var err = ri(1, 4);
  var e1 = (err === 1) ? (m + n) : (m * n);
  var e2 = (err === 2) ? (e1 - p) : (e1 + p);
  var e3 = (err === 3) ? (e2 + q) : (e2 - q);
  var finalVal = Math.pow(a, e3);
  var shownFinal = (err === 4) ? finalVal * a : finalVal;
  var s1 = "(" + a + "^{" + m + "})^{" + n + "} = " + a + "^{" + e1 + "}";
  var s2 = a + "^{" + e1 + "}\\times " + a + "^{" + p + "} = " + a + "^{" + e2 + "}";
  var s3 = a + "^{" + e2 + "}\\div " + a + "^{" + q + "} = " + a + "^{" + e3 + "}";
  var s4 = a + "^{" + e3 + "} = " + fmtD(shownFinal);
  var prompt = "Un élève simplifie \\(((" + a + "^{" + m + "})^{" + n + "}\\times " + a + "^{" + p + "})\\div " + a + "^{" + q + "}\\) en quatre étapes.<br>Étape 1 : \\(" + s1 + "\\)<br>Étape 2 : \\(" + s2 + "\\)<br>Étape 3 : \\(" + s3 + "\\)<br>Étape 4 : \\(" + s4 + "\\)<br>À quelle étape la première erreur se produit-elle ?";
  var fb = {
    1: "L'étape 1 utilise la loi de la puissance d'une puissance, qui multiplie les exposants.",
    2: "L'étape 2 utilise la loi du produit, qui additionne les exposants.",
    3: "L'étape 3 utilise la loi du quotient, qui soustrait les exposants.",
    4: "L'étape 4 calcule la puissance finale."
  };
  function mkOpt(k) { return { t: "Étape " + k, fb: (k === err) ? "Exact. " + fb[k] : "Cette étape suit correctement l'étape précédente. " + fb[k] }; }
  var correctExp = (function () {
    var ce1 = m * n, ce2 = ce1 + p, ce3 = ce2 - q;
    return { e1: ce1, e2: ce2, e3: ce3, v: Math.pow(a, ce3) };
  })();
  return mcq(prompt, mkOpt(err), [1, 2, 3, 4].filter(function (k) { return k !== err; }).map(mkOpt),
    "Vérifie chaque loi dans l'ordre. La chaîne correcte est \\[ \\begin{aligned} ((" + a + "^{" + m + "})^{" + n + "}\\times " + a + "^{" + p + "})\\div " + a + "^{" + q + "} &= " + a + "^{" + correctExp.e1 + "}\\times " + a + "^{" + p + "}\\div " + a + "^{" + q + "} \\\\ &= " + a + "^{" + correctExp.e3 + "} \\\\ &= " + fmtD(correctExp.v) + " \\end{aligned} \\] La première erreur est à l'<b>étape " + err + "</b>.",
    { mode: "find-error", a: a, m: m, n: n, p: p, err: err });
}, ["Vérifie les étapes dans l'ordre, une loi à la fois.", "Commence par l'étape 1 et demande-toi si la loi de la puissance d'une puissance a été utilisée correctement."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.12 names evaluating a given expression by applying the exponent laws; each deal applies the taught laws in sequence.
// LEVELBASIS: u3-three-laws-evaluate=evaluate an expression by applying the exponent laws in sequence (3.12)
E("u3-three-laws-evaluate", 3, ["3.12"], 2, "gen", function () {
  var mode = pick(["chain", "negbase"]);
  if (mode === "negbase") {
    var b = ri(2, 6), e = pick([2, 3, 4]), f = ri(1, 2);
    var v1 = Math.pow(-b, e), v2 = Math.pow(b, f), val = v1 * v2;
    if (Math.abs(val) > 90000) { f = 1; v2 = b; val = v1 * v2; }
    return numq("Calcule \\((-" + b + ")^{" + e + "}\\times " + b + "^{" + f + "}\\).", val, 0,
      "Calcule d'abord chaque puissance, en surveillant les parenthèses pour le signe : \\[ \\begin{aligned} (-" + b + ")^{" + e + "}\\times " + b + "^{" + f + "} &= " + fmtD(v1) + "\\times " + fmtD(v2) + " \\\\ &= " + fmtD(val) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val) + "</b>.",
      { mode: "three-laws-negbase",shape:"three-laws-negbase", b: b, e: e, f: f });
  }
  var tuples = [];
  for (var a = 2; a <= 5; a++) for (var m = 2; m <= 3; m++) for (var n = 2; n <= 3; n++) for (var p = 1; p <= 3; p++) {
    var tot = m * n + p - 1;
    if (Math.pow(a, tot) > 90000) continue;
    tuples.push([a, m, n, p, tot]);
  }
  var t = pick(tuples), a2 = t[0], m2 = t[1], n2 = t[2], p2 = t[3], tot2 = t[4];
  var val2 = Math.pow(a2, tot2);
  return numq("Calcule \\(((" + a2 + "^{" + m2 + "})^{" + n2 + "}\\times " + a2 + "^{" + p2 + "})\\div " + a2 + "\\).", val2, 0,
    "Applique les lois une à la fois : \\[ \\begin{aligned} ((" + a2 + "^{" + m2 + "})^{" + n2 + "}\\times " + a2 + "^{" + p2 + "})\\div " + a2 + " &= " + a2 + "^{" + tot2 + "} \\\\ &= " + fmtD(val2) + " \\end{aligned} \\] Donc la valeur est <b>" + fmtD(val2) + "</b>.",
    { mode: "three-laws-chain",shape:"three-laws-chain", a: a2, m: m2, n: n2, p: p2 });
}, ["Travaille avec les lois dans un ordre logique, une loi à la fois.", "Commence par la puissance d'une puissance entre parenthèses."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.13 and 3.14 name determining the sum and the difference of two powers and recording the process; the stem also names the first step outright.
// LEVELBASIS: u3-law-then-sum-difference=simplify a power of a power, evaluate, then add or subtract the powers (3.13, 3.14)
E("u3-law-then-sum-difference", 3, ["3.13", "3.14"], 2, "gen", function () {
  var a = ri(2, 6), mn = pick([[2, 2], [2, 3], [3, 2]]), m = mn[0], n = mn[1], p = ri(2, 5);
  var first = Math.pow(a, m * n), second = Math.pow(a, p);
  var isSum = pick([true, false]);
  var word = isSum ? "sum" : "difference";
  var wordFr = isSum ? "somme" : "différence";
  var expr, val, stepLine;
  if (isSum) {
    val = first + second;
    expr = "(" + a + "^{" + m + "})^{" + n + "}+" + a + "^{" + p + "}";
    stepLine = expr + " &= " + fmtD(first) + "+" + fmtD(second) + " \\\\ &= " + fmtD(val);
  } else if (first >= second) {
    val = first - second;
    expr = "(" + a + "^{" + m + "})^{" + n + "}-" + a + "^{" + p + "}";
    stepLine = expr + " &= " + fmtD(first) + "-" + fmtD(second) + " \\\\ &= " + fmtD(val);
  } else {
    val = second - first;
    expr = a + "^{" + p + "}-(" + a + "^{" + m + "})^{" + n + "}";
    stepLine = expr + " &= " + fmtD(second) + "-" + fmtD(first) + " \\\\ &= " + fmtD(val);
  }
  return numq("Détermine la " + wordFr + " \\(" + expr + "\\). Simplifie d'abord la puissance d'une puissance.", val, 0,
    "Simplifie la puissance d'une puissance, calcule chaque partie, puis combine : \\[ \\begin{aligned} " + stepLine + " \\end{aligned} \\] Donc la " + wordFr + " est <b>" + fmtD(val) + "</b>.",
    { mode: "law-then-" + word, a: a, m: m, n: n, p: p });
}, ["Simplifie toute puissance qui demande une loi avant de combiner les valeurs.", "Commence par la puissance d'une puissance, puis calcule chaque partie."]);

/* Level retagged 3 to 2, Nov 26, 2026 (Jason's ruling on a dealt
   instance: "this is level 2, at best"): each variant asks the
   student to recognize the taught meaning of a power or of the
   base, a set method applied, not a path the student must find. */
// December 16, 2026 (French mirror of the English stem fix): the two comparison stems ask what
// explains the relationship between the powers; the earlier difference wording let students
// eliminate the both-equal options from the stem alone.
E("u3-explanations-var", 3, ["3.5", "3.8"], 2, "var", varset([
  function () {
    return mcq("Quel énoncé explique la relation entre \\(2^{3}\\) et \\(3^{2}\\) ?",
      { t: "\\(2^{3}=2\\times 2\\times 2=8\\) alors que \\(3^{2}=3\\times 3=9\\)", fb: "Exact. La multiplication répétée est différente dans chaque puissance." },
      [
        { t: "\\(2^{3}=2\\times 3=6\\) alors que \\(3^{2}=3\\times 2=6\\)", fb: "Cela multiplie la base par l'exposant dans chaque puissance." },
        { t: "\\(2^{3}=3\\times 3=9\\) alors que \\(3^{2}=2\\times 2=4\\)", fb: "Cela répète l'exposant au lieu de la base." },
        { t: "\\(2^{3}\\) et \\(3^{2}\\) valent toutes les deux 8", fb: "Cela garde une valeur et ignore la deuxième puissance." }
      ],
      "Écris chaque puissance comme multiplication répétée : \\[ \\begin{aligned} 2^{3} &= 2\\times 2\\times 2 = 8 \\\\ 3^{2} &= 3\\times 3 = 9 \\end{aligned} \\] Donc la bonne explication est <b>\\(2^{3}=2\\times 2\\times 2=8\\) alors que \\(3^{2}=3\\times 3=9\\)</b>.",
      { mode: "explain-interchanged" });
  },
  function () {
    return mcq("Quel énoncé explique la relation entre \\((-3)^{2}\\) et \\(-3^{2}\\) ?",
      { t: "Dans \\((-3)^{2}\\), la base est \\(-3\\), ce qui donne 9 ; dans \\(-3^{2}\\), seul 3 est mis au carré, ce qui donne -9", fb: "Exact. Les parenthèses changent la base." },
      [
        { t: "Les deux valent 9 parce que mettre au carré rend toujours une valeur positive dans tous les cas et pour toutes les bases", fb: "Cela oublie le signe négatif placé à l'extérieur de la deuxième puissance." },
        { t: "Les deux valent -9 parce que le signe négatif reste toujours avec la réponse dans les deux puissances", fb: "Cela oublie les parenthèses qui font de -3 la base dans la première puissance." },
        { t: "Dans \\((-3)^{2}\\), la réponse est -9 et dans \\(-3^{2}\\), la réponse est 9", fb: "Cela inverse les deux résultats. Vérifie chaque base avec soin." }
      ],
      "Dans la première puissance, les parenthèses font de \\(-3\\) la base : \\[ \\begin{aligned} (-3)^{2} &= (-3)\\times (-3) = 9 \\\\ -3^{2} &= -(3\\times 3) = -9 \\end{aligned} \\] Donc le bon énoncé est <b>Dans \\((-3)^{2}\\), la base est \\(-3\\), ce qui donne 9 ; dans \\(-3^{2}\\), seul 3 est mis au carré, ce qui donne -9</b>.",
      { mode: "explain-parentheses" });
  },
  function () {
    return mcq("Les valeurs \\(5^{3}=125\\), \\(5^{2}=25\\) et \\(5^{1}=5\\) suivent une régularité. Quel argument donne correctement \\(5^{0}\\) ?",
      { t: "Chaque étape divise par 5, donc la valeur suivante est \\(5\\div 5=1\\)", fb: "Exact. Continuer la régularité de division donne un." },
      [
        { t: "Chaque étape soustrait 5, donc la valeur suivante est \\(5-5=0\\)", fb: "Cela utilise la soustraction. La régularité divise par la base chaque fois." },
        { t: "Un exposant zéro veut dire zéro facteur, donc la valeur doit être 0", fb: "Cela donne zéro, mais la régularité de division mène à un." },
        { t: "L'exposant est zéro, donc la valeur reste à la base, qui est 5", fb: "Cela garde la base. Continue la régularité d'une étape de plus." }
      ],
      "Suis la régularité vers le bas : \\[ \\begin{aligned} 5^{3} &= 125 \\\\ 5^{2} &= 125\\div 5 = 25 \\\\ 5^{1} &= 25\\div 5 = 5 \\\\ 5^{0} &= 5\\div 5 = 1 \\end{aligned} \\] Donc le bon argument est <b>Chaque étape divise par 5, donc la valeur suivante est \\(5\\div 5=1\\)</b>.",
      { mode: "explain-zero-pattern" });
  }
]), ["Lis chaque explication au complet et vérifie sa multiplication répétée ou sa régularité.", "Teste la première explication avec les vraies valeurs des puissances."]);
/* TRANSLATOR NOTES
 * Judgement calls (glossary silent): algebra tile = tuile algébrique; large square tile = grande tuile carrée; long thin tile = tuile longue et mince; small square tile = petite tuile carrée; unit tile = tuile d'unité; x squared in prose = x carré; Step = Étape.
 * The u4tiles helper was restructured to French word order (count, then tuile or tuiles, then kind, then the agreeing adjective); counts, signs and logic are unchanged.
 * FMT-GEOM lines: none. This chunk has no SVG attribute or coordinate formatting calls; every display formatting call was converted to fmtD.
 * Literal formatted numbers in static prose: no literal decimals, no thousands, no percent, no money in this chunk. Only tile counts written as digits in the two fallback prompts: u4-tiles-to-expr (2, 3, 1) and u4-tiles-addsub (3, 2, 1, 1). The u4-equiv-var tile prompt also writes tile counts as digits (2, 3, 5). All other literal numbers sit inside KaTeX expressions and are unchanged.
 * KaTeX text labels inside solutions were translated (tiles, missing, other side).
 * Unsure: tuile d'unité and tuile algébrique are provisional, pending the curriculum guides.
 */
