/* Les questions de préparation n'ont pas de ligne de notes : elles sont exclues de tous les tirages (voir ci-dessous), donc le composeur d'examens ne les tire jamais. */
/* Mathematics 7 readiness check, Unit 3 (Fractions, Decimals and
   Percents), pilot build, December 8, 2026. French mirror of the
   English bank-ready.js in banks/math-7/: same entries, same
   clusters, same mathematics, with all student-facing text in
   French. Fresh items written to the five critical prerequisite
   clusters named in the NL Mathematics 7 Readiness Tasks teacher
   elaboration (Department of Education, 2025; tasks designed by
   Marian Small). Her tasks are not reproduced; her cluster list
   is the blueprint, per the design scope at
   ~/workspace/readiness-audit/.

   Every entry here carries readiness metadata (the READY7_U3
   table at the end of this file): the set id, the cluster id, the
   lane (auto or self) and, on auto clusters, the role (simpler or
   target) that feeds the four state verdict scale (Solid, Partly,
   Not yet, Not enough evidence). The shell's poolFor excludes
   readiness entries from every drawn pool (practice, sheets,
   exams and prerequisite checks): a readiness set is a fixed,
   token built set, reached only through its set code, the course
   page readiness entry, or a teacher route. The French bank
   carries no prior knowledge (PK) tranche at all, so there is no
   follow up tagging table here: each cluster's follow up link is
   an indicator practice address in the French course instead. */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-rdy-c3-add
// CONTEXT: u3-rdy-c3-sub
// CONTEXT: u3-rdy-c4-mult
// CONTEXT: u3-rdy-c4-div
// CONTEXT: u3-rdy-c5-save
E("u3-rdy-c1-greatest", 3, ["3.3"], 1, "gen", function () {
  var quads = [
    [{ v: 0.45, l: "0,45" }, { v: 2 / 5, l: u5M(2, 5) }, { v: 1 / 2, l: u5M(1, 2) }, { v: 0.35, l: "0,35" }],
    [{ v: 0.75, l: "0,75" }, { v: 7 / 10, l: u5M(7, 10) }, { v: 4 / 5, l: u5M(4, 5) }, { v: 0.72, l: "0,72" }],
    [{ v: 1.35, l: "1,35" }, { v: 4 / 3, l: u5M(4, 3) }, { v: 7 / 5, l: "1 2/5" }, { v: 1.3, l: "1,3" }],
    [{ v: 0.08, l: "0,08" }, { v: 1 / 12, l: u5M(1, 12) }, { v: 0.8, l: "0,8" }, { v: 3 / 40, l: u5M(3, 40) }]
  ];
  var quad = pick(quads);
  var top = quad[0]; quad.forEach(function (o) { if (o.v > top.v) top = o; });
  var key = { t: top.l, fb: "Exact : " + top.l + " vaut " + fmtD(top.v, 3) + " sous forme décimale, ce qui est plus que chacun des autres nombres." };
  var ds = quad.filter(function (o) { return o !== top; }).map(function (o) {
    return { t: o.l, fb: "Ce nombre vaut " + fmtD(o.v, 3) + " sous forme décimale. Le plus grand nombre ici est " + top.l + ", qui vaut " + fmtD(top.v, 3) + "." };
  });
  return mcq("Lequel de ces nombres est le plus grand ?", key, ds,
    "Convertis chaque nombre en nombre décimal : " + quad.map(function (o) { return o.l + " = " + fmtD(o.v, 3); }).join(", ") + ". Le plus grand est <b>" + top.l + "</b>.",
    { quad: quad.map(function (o) { return o.v; }), key: top.v });
}, ["Convertis chaque nombre en nombre décimal, puis compare.", "Une fraction est une division : divise le numérateur par le dénominateur."]);

E("u3-rdy-c1-order", 3, ["3.3"], 2, "gen", function () {
  var quads = [
    [{ v: 1 / 2, l: u5M(1, 2) }, { v: 0.35, l: "0,35" }, { v: 5 / 4, l: "1 1/4" }, { v: 0.9, l: "0,9" }],
    [{ v: 2 / 3, l: u5M(2, 3) }, { v: 0.6, l: "0,6" }, { v: 3 / 4, l: u5M(3, 4) }, { v: 0.55, l: "0,55" }],
    [{ v: 3 / 2, l: "1 1/2" }, { v: 7 / 5, l: u5M(7, 5) }, { v: 1.35, l: "1,35" }, { v: 7 / 4, l: "1 3/4" }],
    [{ v: 0.24, l: "0,24" }, { v: 1 / 4, l: u5M(1, 4) }, { v: 0.2, l: "0,2" }, { v: 3 / 10, l: u5M(3, 10) }]
  ];
  var quad = pick(quads);
  var sortedQ = quad.slice().sort(function (a, b) { return a.v - b.v; });
  function lab(list) { return list.map(function (o) { return o.l; }).join(", "); }
  var keyStr = lab(sortedQ);
  var candLists = [
    sortedQ.slice().reverse(),
    [sortedQ[1], sortedQ[0], sortedQ[2], sortedQ[3]],
    [sortedQ[0], sortedQ[2], sortedQ[1], sortedQ[3]],
    [sortedQ[0], sortedQ[1], sortedQ[3], sortedQ[2]]
  ];
  var seen = {}; seen[keyStr] = 1; var ds = [];
  candLists.forEach(function (cl) {
    var s = lab(cl);
    if (!seen[s] && ds.length < 3) { seen[s] = 1; ds.push({ t: s, fb: "Cet ordre n'est pas le bon. Convertis chaque nombre en nombre décimal, puis place les nombres décimaux en ordre." }); }
  });
  return mcq("Quelle liste présente ces nombres en ordre croissant (du plus petit au plus grand) ? " + lab(quad),
    { t: keyStr, fb: "Exact : sous forme décimale, les nombres sont " + sortedQ.map(function (o) { return fmtD(o.v, 3); }).join(", ") + ", dans cet ordre." },
    ds,
    "Sous forme décimale : " + quad.map(function (o) { return o.l + " = " + fmtD(o.v, 3); }).join(", ") + ". En ordre croissant : <b>" + keyStr + "</b>.",
    { quad: quad.map(function (o) { return o.v; }), key: sortedQ.map(function (o) { return o.v; }) });
}, ["Convertis d'abord chaque nombre en nombre décimal.", "Compare les nombres décimaux position par position, en commençant par la plus grande valeur de position."]);

E("u3-rdy-c2-todec", 3, ["3.11"], 1, "gen", function () {
  var pairs = [[3, 8], [5, 8], [1, 8], [7, 20], [9, 20], [3, 20], [11, 20], [17, 20], [1, 4], [3, 5]];
  var pr = pick(pairs), n = pr[0], d = pr[1], v = n / d;
  var key = fmtD(v, 3);
  var third = (n + 1) / d < 1
    ? { t: fmtD((n + 1) / d, 3), fb: "C'est la fraction suivante vers le haut. Divise " + n + " par " + d + " exactement." }
    : { t: fmtD(v + 0.1 < 1 ? v + 0.1 : v - 0.1, 3), fb: "Ce nombre est à un dixième de la valeur de la fraction. Divise " + n + " par " + d + " exactement." };
  var ds = [
    { t: fmtD(v / 10, 3), fb: "Ce nombre est dix fois trop petit : la virgule décimale est déplacée d'une position de trop." },
    { t: "0," + n + d, fb: "Cela écrit simplement le numérateur et le dénominateur après la virgule. Divise plutôt le numérateur par le dénominateur." },
    third
  ];
  return mcq("Écris " + u5M(n, d) + " sous forme décimale.",
    { t: key, fb: "Exact : " + n + " divisé par " + d + " donne " + key + "." },
    ds,
    "Une fraction est une division : \\(" + n + " \\div " + d + " = " + key + "\\). La réponse est <b>" + key + "</b>.",
    { n: n, d: d, key: v });
}, ["Une barre de fraction veut dire diviser : le numérateur divisé par le dénominateur.", "Pense au dénominateur comme au partage de 1 en parties égales."]);

E("u3-rdy-c2-tofrac", 3, ["3.12"], 2, "gen", function () {
  var ab = pick([15, 25, 35, 45, 55, 65, 75, 85, 95, 20, 40, 60, 80, 30, 70, 90, 12, 18, 24, 36, 48]);
  var key = u5M(ab, 100);
  var red = u5red(ab, 100);
  return mcq("Écris 0," + ab + " sous forme de fraction irréductible.",
    { t: key, fb: "Exact : 0," + ab + " correspond à " + ab + " centièmes, qui se réduisent à " + u5M(red[0], red[1]) + "." },
    [{ t: u5M(ab, 10), fb: "Cela lit le nombre décimal comme des dixièmes. Deux chiffres après la virgule veulent dire des centièmes : écris-le sur 100." },
     { t: u5M(ab, 1000), fb: "Cela lit le nombre décimal comme des millièmes. Deux chiffres après la virgule veulent dire des centièmes : écris-le sur 100." },
     { t: u5M(red[1], red[0]), fb: "Cela met la fraction à l'envers. Le nombre décimal est plus petit que 1, donc la fraction doit aussi être plus petite que 1." }],
    "Deux chiffres après la virgule, ce sont des centièmes : \\(0," + ab + " = " + FR(ab, 100) + "\\), ce qui se réduit à <b>" + key + "</b>.",
    { ab: ab, key: ab / 100 });
}, ["Compte les chiffres après la virgule : deux chiffres veulent dire des centièmes.", "Écris les chiffres sur 100, puis réduis."]);

E("u3-rdy-c3-add", 3, ["6.5"], 1, "gen", function () {
  var a = ri(225, 975) / 100, b = ri(14, 86) / 10;
  var ans = Math.round((a + b) * 100) / 100;
  return numq("Un cahier coûte " + fmtDF(a, 2) + " $ et un stylo coûte " + fmtDF(b, 2) + " $. Combien coûtent les deux ensemble ? Donne ta réponse en dollars.",
    ans, 0.01,
    "Aligne les virgules décimales et additionne : \\(" + fmtDF(a, 2) + " + " + fmtDF(b, 2) + " = " + fmtDF(ans, 2) + "\\). La réponse est <b>" + fmtDF(ans, 2) + " $</b>.",
    { a: a, b: b, key: ans });
}, ["Aligne les virgules décimales avant d'additionner.", "Un prix comme 4,6 $ s'écrit aussi 4,60 $ : donne-lui deux chiffres après la virgule."]);

E("u3-rdy-c3-sub", 3, ["6.6"], 2, "gen", function () {
  var total = ri(620, 1180) / 100;
  var walked = ri(180, 540) / 100;
  if (walked >= total) walked = Math.round((total - 1.35) * 100) / 100;
  var ans = Math.round((total - walked) * 100) / 100;
  return numq("Un sentier mesure " + fmtD(total, 2) + " km de long. Priya a marché " + fmtD(walked, 2) + " km de ce sentier. Combien de kilomètres lui reste-t-il à marcher ?",
    ans, 0.01,
    "Soustrais : \\(" + fmtD(total, 2) + " - " + fmtD(walked, 2) + " = " + fmtD(ans, 2) + "\\). La réponse est <b>" + fmtD(ans, 2) + " km</b>.",
    { total: total, walked: walked, key: ans });
}, ["Aligne les virgules décimales avant de soustraire.", "Tu devras peut-être regrouper en traversant la virgule décimale."]);

E("u3-rdy-c4-mult", 3, ["6.7"], 1, "gen", function () {
  var base = ri(105, 295) / 100, cnt = ri(3, 9);
  var ans = Math.round(base * cnt * 100) / 100;
  return numq("Un sac de pommes a une masse de " + fmtD(base, 2) + " kg. Quelle est la masse de " + cnt + " sacs ? Donne ta réponse en kilogrammes.",
    ans, 0.01,
    "Multiplie : \\(" + fmtD(base, 2) + " \\times " + cnt + " = " + fmtD(ans, 2) + "\\). La réponse est <b>" + fmtD(ans, 2) + " kg</b>.",
    { base: base, cnt: cnt, key: ans });
}, ["Multiplie comme avec des nombres entiers, puis place la virgule décimale.", "Estime d'abord : arrondis la masse d'un sac à un nombre entier, puis multiplie par le nombre de sacs."]);

E("u3-rdy-c4-div", 3, ["6.8"], 2, "gen", function () {
  var n = pick([3, 4, 5, 6, 8]), q = ri(115, 385) / 100;
  var total = Math.round(q * n * 100) / 100;
  return numq("Un ruban de " + fmtD(total, 2) + " m de long est coupé en " + n + " morceaux égaux. Quelle est la longueur de chaque morceau ? Donne ta réponse en mètres.",
    q, 0.01,
    "Divise : \\(" + fmtD(total, 2) + " \\div " + n + " = " + fmtD(q, 2) + "\\). Chaque morceau mesure <b>" + fmtD(q, 2) + " m</b>.",
    { n: n, total: total, key: q });
}, ["Divise la longueur totale par le nombre de morceaux.", "Vérifie en multipliant ta réponse par le nombre de morceaux."]);

E("u3-rdy-c5-find", 3, ["6.11"], 1, "gen", function () {
  var kind = pick(["ten", "quarter", "half"]), pct, base;
  if (kind === "ten") { pct = 10; base = ri(4, 90) * 10; }
  else if (kind === "quarter") { pct = 25; base = ri(5, 100) * 4; }
  else { pct = 50; base = ri(3, 90) * 2; }
  var ans = base * pct / 100;
  return numq("Que vaut " + pct + " % de " + base + " ?",
    ans, 0.01,
    pct === 10 ? "10 % correspond à un dixième : \\(" + base + " \\div 10 = " + fmtD(ans, 2) + "\\). La réponse est <b>" + fmtD(ans, 2) + "</b>."
      : pct === 25 ? "25 % correspond à un quart : \\(" + base + " \\div 4 = " + fmtD(ans, 2) + "\\). La réponse est <b>" + fmtD(ans, 2) + "</b>."
      : "50 % correspond à une moitié : \\(" + base + " \\div 2 = " + fmtD(ans, 2) + "\\). La réponse est <b>" + fmtD(ans, 2) + "</b>.",
    { pct: pct, base: base, key: ans });
}, ["Transforme le pourcentage en une fraction du nombre.", "10 % correspond à un dixième, 25 % à un quart et 50 % à une moitié."]);

E("u3-rdy-c5-save", 3, ["6.11"], 2, "gen", function () {
  var price = pick([40, 48, 56, 64, 80, 96, 120, 200]);
  var pct = pick([10, 25, 50]);
  var ans = price * pct / 100;
  return numq("Un manteau coûte " + price + " $. Il est en solde à " + pct + " % de rabais. Combien d'argent économises-tu ? Donne ta réponse en dollars.",
    ans, 0.01,
    "L'économie correspond à " + pct + " % de " + price + " $ : \\(" + price + " \\times " + fmtD(pct / 100, 2) + " = " + fmtD(ans, 2) + "\\). Tu économises <b>" + fmtDF(ans, 2) + " $</b>.",
    { price: price, pct: pct, key: ans });
}, ["L'économie correspond au pourcentage du prix complet.", "Trouve d'abord le pourcentage du prix; tu n'as pas besoin du prix de solde."]);

E("u3-rdy-c5-explain", 3, ["6.11", "3.7"], 2, "gen", function () {
  return textq("Explique pourquoi 50 % de 30 vaut plus que 10 % de 90. Dans ton explication, calcule ce que vaut chaque pourcentage.",
    ["50 % de 30 donne 15 et 10 % de 90 donne 9, et 15 vaut plus que 9, donc la moitié de 30 vaut plus que le dixième de 90, même si 90 est le plus grand nombre."],
    "Calcule chaque pourcentage : 50 % de 30 correspond à la moitié de 30, ce qui donne <b>15</b>. 10 % de 90 correspond à un dixième de 90, ce qui donne <b>9</b>. Comme 15 vaut plus que 9, 50 % de 30 vaut plus. Critères : (1) 50 % de 30 calculé et donne 15; (2) 10 % de 90 calculé et donne 9; (3) les deux valeurs comparées pour répondre à la question. Un pourcentage est une part de son propre nombre, donc une grande part d'un plus petit nombre peut valoir plus qu'une petite part d'un plus grand nombre.",
    { fixed: "50of30vs10of90", key: 15 });
}, ["Calcule d'abord 50 % de 30 : c'est la moitié de 30.", "Calcule ensuite 10 % de 90 : c'est un dixième de 90. Compare les deux réponses."]);

/* Readiness metadata (December 8, 2026): set, cluster, lane and
   role per entry. Metadata only. The French bank has no prior
   knowledge entries, so there is no follow up tagging table; the
   follow up practice per cluster is the indicator address in
   READY_SET_DEFS below. */
var READY7_U3 = {
  "u3-rdy-c1-greatest": { cluster: "m7-u3-c1", lane: "auto", role: "simpler" },
  "u3-rdy-c1-order": { cluster: "m7-u3-c1", lane: "auto", role: "target" },
  "u3-rdy-c2-todec": { cluster: "m7-u3-c2", lane: "auto", role: "simpler" },
  "u3-rdy-c2-tofrac": { cluster: "m7-u3-c2", lane: "auto", role: "target" },
  "u3-rdy-c3-add": { cluster: "m7-u3-c3", lane: "auto", role: "simpler" },
  "u3-rdy-c3-sub": { cluster: "m7-u3-c3", lane: "auto", role: "target" },
  "u3-rdy-c4-mult": { cluster: "m7-u3-c4", lane: "auto", role: "simpler" },
  "u3-rdy-c4-div": { cluster: "m7-u3-c4", lane: "auto", role: "target" },
  "u3-rdy-c5-find": { cluster: "m7-u3-c5", lane: "auto", role: "simpler" },
  "u3-rdy-c5-save": { cluster: "m7-u3-c5", lane: "auto", role: "target" },
  "u3-rdy-c5-explain": { cluster: "m7-u3-c5", lane: "self", role: "" }
};
BANK.forEach(function (e) {
  var m = READY7_U3[e.id];
  if (m) e.ready = { set: "m7-u3", cluster: m.cluster, lane: m.lane, role: m.role };
});

/* The set definition the player reads: cluster names in student
   language, and the follow up practice address per cluster (an
   indicator practice link in the French course, since the French
   bank carries no prior knowledge groups). */
var READY_SET_DEFS = (typeof READY_SET_DEFS !== "undefined" && READY_SET_DEFS) || {};
READY_SET_DEFS["m7-u3"] = {
  course: "math-7-fr", unit: 3,
  title: "Fractions, nombres décimaux et pourcentages",
  clusters: [
    { id: "m7-u3-c1", name: "Comparer des fractions, des nombres fractionnaires et des nombres décimaux", follow: "index.html?course=math-7-fr&unit=3&indicator=3.3" },
    { id: "m7-u3-c2", name: "Passer des fractions aux nombres décimaux et l'inverse", follow: "index.html?course=math-7-fr&unit=3&indicator=3.11,3.12" },
    { id: "m7-u3-c3", name: "Additionner et soustraire des nombres décimaux", follow: "index.html?course=math-7-fr&unit=3&indicator=6.5,6.6" },
    { id: "m7-u3-c4", name: "Multiplier et diviser des nombres décimaux", follow: "index.html?course=math-7-fr&unit=3&indicator=6.7,6.8" },
    { id: "m7-u3-c5", name: "Comprendre les pourcentages et trouver un pourcentage d'un nombre", follow: "index.html?course=math-7-fr&unit=3&indicator=6.11" }
  ]
};
