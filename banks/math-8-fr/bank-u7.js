// Math 8 (French) Unit 7 Data Analysis and Probability question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 3199 to 3774).
// CRMARKS: u7-apparent-height-ratio=2
// CRMARKS: u7-apply-rule-percent=2
// CRMARKS: u7-fix-the-graph=2
// CRMARKS: u7-name-the-trick=3
// CRMARKS: u7-same-colour-twice=3
// CRMARKS: u7-two-draws-percent=3
// CRMARKS: u7-two-spinners-decimal=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-choose-graph-basic=2
// CRMARKS: u7-product-rule-intro=2
// CRMARKS: u7-advantages-disadvantages=2
// CRMARKS: u7-misleading-format=2
// CRMARKS: u7-context-for-probability=3
// CRMARKS: u7-deep-critique=3
// CRMARKS: u7-add-choisir-diagramme=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-choose-graph-basic=b
// BIMODAL: u7-product-rule-intro=a
// BIMODAL: u7-advantages-disadvantages=b
// BIMODAL: u7-misleading-format=b
// BIMODAL: u7-context-for-probability=b
// BIMODAL: u7-deep-critique=b
// BIMODAL: u7-add-choisir-diagramme=b
/* TRANSLATOR NOTES
   Chunk: Math 8, Unit 7 (Data Analysis and Probability), chunk G.
   Translated per RULES.md and GLOSSARY.md.

   Judgement calls and term decisions:
   - Graph names (per assignment): circle graph = diagramme circulaire,
     bar graph = diagramme à bandes, double bar graph = diagramme à
     bandes doubles, line graph = diagramme à lignes brisées,
     pictograph = pictogramme. Note: the 8e guide outcome text also
     uses "graphiques à barres"; the assignment wording (à bandes)
     was followed.
   - spinner = roulette, with "sections égales" for its equal sections,
     following the Math 9 FR Unit 9 usage. fair die = dé équitable.
   - to draw = piger. heads = face, tails = pile (the pick arrays for
     coin sides feed display text only, so they carry the French
     words). odds (cote) and theoretical / experimental probability do
     not occur in this chunk.
   - Colours in the generators are stored as feminine singular forms
     (rouge, bleue, verte, dorée, violette, orange, jaune, blanche,
     noire, rose) and are only ever used after "la couleur" ("portent
     la couleur bleue", "tomber sur la couleur rouge", "piger la
     couleur verte"), so agreement holds for every random pick. Bag
     items (billes, jetons, perles, tuiles) are used in the pattern
     "N <objet> de couleur X" for the same reason, and the
     same-colour prompt is rephrased as "les deux tirages donnent la
     même couleur".
   - \text{} labels in u7-apparent-height-ratio: petite hauteur,
     grande hauteur, rapport apparent.
   - Percent: prose percents are spaced ("40 %"); inside math
     displays the percent is written " \%" so it renders spaced.
     Money: "20 $" in u7-choose-graph-basic.
   - textq answer lists are translated, with accented and unaccented
     variants where a typed answer could drop accents.
   - aria-label "Bar graph" in u7bars becomes "Diagramme à bandes".

   FMT-GEOM lines left as fmt( (each carries the marker on its line):
   all in u7bars: the gridline line, the bar rect line, the bar value
   text line and the category text line (coordinates only), and the
   tick text line, where the coordinate fmt( calls stay but the
   visible tick label itself was converted to fmtD. Display fmt(
   elsewhere (u7-two-spinners-decimal, u7-apply-rule-percent,
   u7-apparent-height-ratio) became fmtD.

   Unsure about: nothing blocking. "Diagramme à bandes doubles" for
   double bar graph follows the à bandes choice above.
*/
/* Unit 7: Data Analysis and Probability */
// Unit 7: Data Analysis and Probability (Math 8, NL). Entries only; helpers prefixed u7.

function u7gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u7red(n, d) { var g = u7gcd(n, d); return [n / g, d / g]; }
function u7frac(n, d) { var r = u7red(n, d); return "\\(" + FR(r[0], r[1]) + "\\)"; }

// Simple bar chart. If base > 0 the vertical axis is truncated, which is the
// deliberate flaw several critique entries ask about.
function u7bars(labels, vals, base, top) {
  var W = 320, H = 214, x0 = 48, yb = 176, yt = 30, ph = yb - yt;
  var n = vals.length, slot = (W - x0 - 10) / n, bw = Math.min(56, slot * 0.58);
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme à bandes">';
  var ticks = [base, (base + top) / 2, top];
  for (var i = 0; i < ticks.length; i++) {
    var ty = yb - (ticks[i] - base) / (top - base) * ph;
    out += '<line x1="' + x0 + '" y1="' + fmt(ty, 1) + '" x2="' + (W - 6) + '" y2="' + fmt(ty, 1) + '" stroke="' + FIG_INK + '" stroke-width="0.7"/>'; /* FMT-GEOM */
    out += '<text x="' + (x0 - 5) + '" y="' + fmt(ty, 1) + '" font-size="11" fill="' + FIG_INK + '" text-anchor="end" dominant-baseline="central">' + fmtD(ticks[i]) + '</text>'; /* FMT-GEOM */
  }
  out += '<line x1="' + x0 + '" y1="' + yt + '" x2="' + x0 + '" y2="' + yb + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  out += '<line x1="' + x0 + '" y1="' + yb + '" x2="' + (W - 6) + '" y2="' + yb + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  for (var j = 0; j < n; j++) {
    var bh = (vals[j] - base) / (top - base) * ph;
    var bx = x0 + slot * j + (slot - bw) / 2;
    out += '<rect x="' + fmt(bx, 1) + '" y="' + fmt(yb - bh, 1) + '" width="' + fmt(bw, 1) + '" height="' + fmt(bh, 1) + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="1.6"/>'; /* FMT-GEOM */
    out += '<text x="' + fmt(bx + bw / 2, 1) + '" y="' + fmt(yb - bh - 10, 1) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + vals[j] + '</text>'; /* FMT-GEOM */
    out += '<text x="' + fmt(bx + bw / 2, 1) + '" y="' + (yb + 15) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + labels[j] + '</text>'; /* FMT-GEOM */
  }
  return out + '</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u7-same-data-two-graphs
// CONTEXT: u7-choose-graph-basic
// CONTEXT: u7-advantages-disadvantages
// CONTEXT: u7-misleading-format
// CONTEXT: u7-name-the-trick
// CONTEXT: u7-false-conclusion
// CONTEXT: u7-fix-the-graph
// CONTEXT: u7-apparent-height-ratio
// CONTEXT: u7-deep-critique
// CONTEXT: u7-add-choisir-diagramme
// CONTEXT: u7-two-spinners-decimal
E("u7-same-data-two-graphs", 7, ["11.1"], 1, "var", varset([
  function(){
    return mcq("Soixante élèves ont choisi un repas chaud. Les mêmes résultats sont montrés dans un diagramme circulaire et dans un diagramme à bandes. Quel énoncé compare bien les deux diagrammes ?",
      {t:"Le diagramme circulaire montre chaque choix comme une part des 60 repas, tandis que le diagramme à bandes rend le nombre exact de chaque choix plus facile à comparer", fb:"Exact : un diagramme circulaire met l'accent sur les parts d'un tout, et un diagramme à bandes met l'accent sur les valeurs exactes, catégorie par catégorie."},
      [{t:"Le diagramme circulaire montre le nombre exact de chaque choix, tandis que le diagramme à bandes montre chaque choix comme une part du tout entier", fb:"C'est l'inverse : les parts d'un tout appartiennent au diagramme circulaire, et les nombres exacts appartiennent au diagramme à bandes."},
       {t:"Le diagramme à bandes montre comment les choix ont changé pendant l'année scolaire, tandis que le diagramme circulaire montre le nombre exact pour chaque choix de repas", fb:"Aucun des deux diagrammes ne montre un changement dans le temps ici ; les données sont un seul ensemble de choix de repas, pas une série dans le temps."},
       {t:"Le diagramme circulaire compare les choix de deux classes différentes, tandis que le diagramme à bandes montre seulement le total des choix d'une seule classe", fb:"Les deux diagrammes montrent les mêmes 60 élèves ; comparer deux groupes demanderait un diagramme à bandes doubles."}],
      "Pour les mêmes données, chaque diagramme met en valeur une information différente : le diagramme circulaire montre les <b>parts du tout</b>, tandis que le diagramme à bandes montre les <b>nombres exacts, faciles à comparer</b>.",
      {mode:"compare-lunch"});
  },
  function(){
    return mcq("Le nombre de traversées de traversier chaque mois pendant un an est montré dans un diagramme à lignes brisées et dans un diagramme à bandes. Quel énoncé compare bien les deux diagrammes ?",
      {t:"Le diagramme à lignes brisées montre bien la tendance à la hausse et à la baisse pendant l'année, tandis que le diagramme à bandes rend la lecture du nombre pour un seul mois plus facile", fb:"Exact : un diagramme à lignes brisées met l'accent sur la tendance dans le temps, et des bandes séparées mettent l'accent sur les valeurs de chaque mois."},
      [{t:"Le diagramme à lignes brisées montre chaque mois comme une part de l'année entière, tandis que le diagramme à bandes montre la tendance à la hausse et à la baisse", fb:"Les parts d'un tout appartiennent au diagramme circulaire, et la tendance dans le temps appartient au diagramme à lignes brisées."},
       {t:"Le diagramme à bandes relie les mois pour prouver que les traversées ont causé la tendance, tandis que le diagramme à lignes brisées cache le nombre exact de chaque mois de l'année", fb:"Un diagramme à lignes brisées ne prouve pas une cause, et ses points se trouvent quand même aux nombres de chaque mois."},
       {t:"Le diagramme à lignes brisées compare deux trajets de traversier côte à côte, tandis que le diagramme à bandes montre seulement le trajet le plus occupé parmi tous les trajets de l'année", fb:"Les deux diagrammes montrent le même trajet ; une comparaison côte à côte de deux trajets demanderait un diagramme à bandes doubles."}],
      "Pour les mêmes données, le diagramme à lignes brisées met en valeur <b>la tendance du changement pendant l'année</b>, tandis que le diagramme à bandes met en valeur <b>la valeur de chaque mois</b>.",
      {mode:"compare-ferry"});
  },
  function(){
    return mcq("Les membres des clubs sont montrés dans un diagramme à bandes doubles, avec une bande pour la 7e année et une pour la 8e année dans chaque club, et dans un diagramme à bandes simple des totaux des clubs. Quel énoncé compare bien les deux diagrammes ?",
      {t:"Le diagramme à bandes doubles compare les deux années dans chaque club, tandis que le diagramme à bandes simple montre les totaux des clubs mais cache la répartition de chaque total par année", fb:"Exact : les bandes jumelées gardent la répartition par année visible, et une seule bande de total perd cette répartition."},
      [{t:"Le diagramme à bandes simple compare les deux années dans chaque club de l'école, tandis que le diagramme à bandes doubles montre seulement les totaux des clubs dans le diagramme des totaux", fb:"C'est l'inverse : les bandes jumelées portent la comparaison des années, et les bandes simples portent seulement les totaux."},
       {t:"Le diagramme à bandes doubles montre chaque club comme une part de tous les membres, tandis que le diagramme à bandes simple montre un changement dans le temps au fil des mois de l'année", fb:"Les parts d'un tout appartiennent au diagramme circulaire, et aucun de ces diagrammes ne montre un changement dans le temps."},
       {t:"Le diagramme à bandes simple est trompeur parce que ses totaux sont inventés, tandis que le diagramme à bandes doubles utilise les vrais nombres de membres pour chaque club et chaque année", fb:"Les deux diagrammes utilisent les mêmes vrais nombres ; ils mettent simplement en valeur des comparaisons différentes."}],
      "Pour les mêmes données, le diagramme à bandes doubles met en valeur <b>la comparaison entre la 7e année et la 8e année dans chaque club</b>, tandis que le diagramme à bandes simple met en valeur <b>les totaux des clubs seulement</b>.",
      {mode:"compare-clubs"});
  },
  function(){
    return mcq("Les livres empruntés en une semaine sont montrés dans un pictogramme, où un symbole de livre vaut 10 livres, et dans un diagramme à bandes. Quel énoncé compare bien les deux diagrammes ?",
      {t:"Le pictogramme attire l'oeil et donne une idée rapide de la grandeur, tandis que le diagramme à bandes donne les valeurs exactes plus facilement quand les nombres ne sont pas des multiples de 10", fb:"Exact : les images sont attrayantes mais obligent à utiliser des parties de symboles, tandis qu'un axe gradué de diagramme à bandes lit les valeurs exactes clairement."},
      [{t:"Le pictogramme donne les valeurs exactes plus facilement pour chaque classe de la bibliothèque, tandis que le diagramme à bandes ne peut montrer que des grandeurs approximatives seulement", fb:"C'est l'inverse : les parties de symboles rendent les valeurs du pictogramme approximatives, et l'axe du diagramme à bandes donne les valeurs exactes."},
       {t:"Le diagramme à bandes montre chaque classe de l'école comme une part de tous les livres empruntés, tandis que le pictogramme montre le changement pendant la semaine d'école de la bibliothèque municipale", fb:"Les parts d'un tout appartiennent au diagramme circulaire, et aucun diagramme ici n'est fait pour montrer un changement dans le temps."},
       {t:"Le pictogramme compare deux semaines différentes côte à côte, tandis que le diagramme à bandes montre seulement la semaine la plus lente de la bibliothèque cette année-là au complet", fb:"Les deux diagrammes montrent la même semaine ; une comparaison côte à côte demanderait un diagramme à bandes doubles."}],
      "Pour les mêmes données, le pictogramme met en valeur <b>une idée rapide et accrocheuse de la grandeur</b>, tandis que le diagramme à bandes met en valeur <b>les valeurs exactes</b>.",
      {mode:"compare-books"});
  }
]), ["Demande-toi ce que chaque diagramme est fait pour mettre en valeur : les parts d'un tout, les valeurs exactes, le changement dans le temps ou une comparaison entre groupes.", "Associe d'abord chaque type de diagramme à sa force, puis vérifie l'énoncé contre les deux moitiés."]);

E("u7-choose-graph-basic", 7, ["11.3"], 1, "var", varset([
  function(){
    return mcq("Une classe note la température extérieure chaque heure pendant une journée d'école et veut montrer comment elle a changé. Quel diagramme est le meilleur choix ?",
      {t:"Diagramme à lignes brisées, parce que les données montrent un changement dans le temps", fb:"Exact : des points reliés dans l'ordre du temps rendent les hausses et les baisses faciles à suivre."},
      [{t:"Diagramme circulaire, parce que les données montrent un changement dans le temps", fb:"Un diagramme circulaire montre les parts d'un tout, pas comment une valeur bouge d'heure en heure."},
       {t:"Pictogramme, parce que les données montrent un changement dans le temps pendant toute la journée d'école", fb:"Un pictogramme compare des quantités avec des images ; il ne suit pas bien un changement dans le temps."},
       {t:"Diagramme à bandes doubles, parce que les données montrent un changement dans le temps", fb:"Un diagramme à bandes doubles compare deux groupes ; il n'y a qu'un seul relevé de température ici."}],
      "Les données recueillies dans le temps sont mieux montrées avec un <b>diagramme à lignes brisées</b>, parce que les points reliés montrent le changement directement.",
      {mode:"choose-temperature"});
  },
  function(){
    return mcq("Une élève veut montrer comment son argent de poche de 20 $ est réparti entre les collations, les économies et les jeux. Quel diagramme est le meilleur choix ?",
      {t:"Diagramme circulaire, parce que les parties forment un seul montant total", fb:"Exact : chaque tranche est une part des mêmes 20 $, ce que montre un diagramme circulaire."},
      [{t:"Diagramme à lignes brisées, parce que les parties forment un seul montant total", fb:"Un diagramme à lignes brisées montre un changement dans le temps ; rien ici ne change dans le temps."},
       {t:"Diagramme à bandes, parce que les parties forment un seul montant total", fb:"Un diagramme à bandes compare bien des montants séparés, mais les parts d'un seul tout sont la force du diagramme circulaire."},
       {t:"Pictogramme, parce que les parties forment un seul montant total", fb:"Un pictogramme compare des nombres avec des images ; il ne montre pas clairement les parts d'un tout."}],
      "Quand les parties forment un seul tout, un <b>diagramme circulaire</b> est le meilleur choix, parce que chaque tranche montre une part des 20 $.",
      {mode:"choose-allowance"});
  },
  function(){
    return mcq("Un enseignant veut comparer combien d'élèves se sont inscrits à chacun de cinq clubs du midi différents. Quel diagramme est le meilleur choix ?",
      {t:"Diagramme à bandes, parce que des catégories séparées sont comparées par leur nombre", fb:"Exact : une bande par club rend les nombres faciles à comparer d'un coup d'oeil."},
      [{t:"Diagramme circulaire, parce que des catégories sont comparées par leur nombre", fb:"Un diagramme circulaire met l'accent sur les parts d'un tout ; l'enseignant demandait une comparaison de nombres."},
       {t:"Diagramme à lignes brisées, parce que des catégories séparées sont comparées par leur nombre", fb:"Un diagramme à lignes brisées montre un changement dans le temps ; les catégories de clubs n'ont pas d'ordre dans le temps."},
       {t:"Diagramme à bandes doubles, parce que des catégories séparées sont comparées par leur nombre", fb:"Un diagramme à bandes doubles demande deux groupes à comparer ; on donne un seul nombre par club."}],
      "Comparer des nombres entre des catégories séparées est le travail d'un <b>diagramme à bandes</b>, avec une bande par club.",
      {mode:"choose-clubs"});
  },
  function(){
    return mcq("Un entraîneur veut comparer combien d'élèves de 7e année et de 8e année jouent à chacun de quatre sports. Quel diagramme est le meilleur choix ?",
      {t:"Diagramme à bandes doubles, parce que deux groupes sont comparés dans chaque catégorie", fb:"Exact : les bandes jumelées permettent de comparer les années, sport par sport."},
      [{t:"Diagramme circulaire, parce que deux groupes sont comparés dans chaque catégorie", fb:"Un diagramme circulaire montre les parts d'un seul tout ; il ne peut pas contenir deux groupes pour chaque sport."},
       {t:"Diagramme à lignes brisées, parce que deux groupes sont comparés dans chaque catégorie", fb:"Un diagramme à lignes brisées montre un changement dans le temps ; les catégories de sports n'ont pas d'ordre dans le temps."},
       {t:"Pictogramme, parce que deux groupes sont comparés dans chaque catégorie", fb:"Un pictogramme avec deux ensembles de symboles devient confus ; les bandes jumelées gardent la comparaison claire."}],
      "Comparer deux groupes dans chaque catégorie est le travail d'un <b>diagramme à bandes doubles</b>.",
      {mode:"choose-sports"});
  },
  function(){
    return mcq("Une bibliothécaire fait une affiche pour de jeunes enfants qui montre combien d'albums, de bandes dessinées et de romans ont été empruntés, et elle veut montrer les quantités avec des images. Quel diagramme est le meilleur choix ?",
      {t:"Pictogramme, parce que les symboles imagés rendent les quantités faciles et rapides à saisir", fb:"Exact : les symboles conviennent à un jeune public et donnent une idée immédiate de la plus grande quantité."},
      [{t:"Diagramme à lignes brisées, parce que les symboles imagés rendent les quantités faciles et rapides à saisir", fb:"Un diagramme à lignes brisées montre un changement dans le temps ; ce sont trois catégories séparées."},
       {t:"Diagramme circulaire, parce que les symboles rendent les quantités faciles à saisir", fb:"Un diagramme circulaire montre les parts d'un tout avec des tranches, pas avec des symboles imagés."},
       {t:"Diagramme à bandes doubles, parce que les symboles rendent les quantités faciles à saisir", fb:"Un diagramme à bandes doubles compare deux groupes ; un seul ensemble de quantités est montré."}],
      "Des quantités montrées avec des symboles imagés pour un jeune public demandent un <b>pictogramme</b>.",
      {mode:"choose-poster"});
  }
]), ["Décide d'abord ce que font les données : changer dans le temps, partager un tout, comparer des catégories ou comparer deux groupes.", "Associe ce travail au diagramme fait pour lui : lignes brisées, circulaire, à bandes, à bandes doubles ou pictogramme."]);

E("u7-product-rule-intro", 7, ["12.3"], 1, "gen", function () {
  var attempt = 0, cfg = null;
  while (attempt < 60 && !cfg) {
    attempt++;
    var useSpinner = ri(0, 1) === 1;
    var S = useSpinner ? pick([4, 6, 8, 10, 12]) : 2;
    var F = useSpinner ? ri(1, S - 1) : 1;
    var G = ri(1, 5);
    var nums = shuffle([1, 2, 3, 4, 5, 6]).slice(0, G).sort(function (a, b) { return a - b; });
    var p = u7red(F * G, S * 6), s1 = u7red(F, S), s2 = u7red(G, 6), ad = u7red(F * 6 + G * S, S * 6);
    var texts = [p.join("/"), s1.join("/"), s2.join("/"), ad.join("/")];
    if (new Set(texts).size === 4) cfg = { S: S, F: F, G: G, nums: nums, useSpinner: useSpinner, p: p };
  }
  if (!cfg) cfg = { S: 8, F: 3, G: 2, nums: [2, 4], useSpinner: true, p: u7red(6, 48) };
  var colour = pick(["rouge", "bleue", "verte", "dorée", "violette", "orange"]);
  var side = pick(["face", "pile"]);
  var ev1 = cfg.useSpinner
    ? "Une roulette compte " + cfg.S + " sections égales et " + cfg.F + " d'entre elles portent la couleur " + colour + ". On fait tourner la roulette et on lance un dé équitable."
    : "On lance une pièce et on lance un dé équitable.";
  var ev1name = cfg.useSpinner ? ("tomber sur la couleur " + colour) : ("obtenir " + side);
  var prompt = ev1 + " Quelle est la probabilité de " + ev1name + " et d'obtenir l'un des numéros " + cfg.nums.join(", ") + " au dé ?";
  var f1 = cfg.useSpinner ? u7frac(cfg.F, cfg.S) : "\\(\\frac{1}{2}\\)";
  var sol = "Pour des événements indépendants, multiplie les deux probabilités : \\[ \\begin{aligned} P &= " + (cfg.useSpinner ? FR(cfg.F, cfg.S) : FR(1, 2)) + " \\times " + FR(cfg.G, 6) + " \\\\ &= " + FR(cfg.F * cfg.G, cfg.S * 6) + " \\\\ &= " + FR(cfg.p[0], cfg.p[1]) + " \\end{aligned} \\] Donc la probabilité est <b>\\(" + FR(cfg.p[0], cfg.p[1]) + "\\)</b>.";
  return mcq(prompt,
    { t: u7frac(cfg.p[0], cfg.p[1]), fb: "Exact : les deux événements sont indépendants, donc leurs probabilités se multiplient et le résultat est réduit." },
    [{ t: u7frac(F2A(cfg), F2B(cfg)), fb: "Cela additionne les deux probabilités ; des événements indépendants qui doivent arriver tous les deux utilisent la multiplication, pas l'addition." },
     { t: f1, fb: "C'est la probabilité du premier événement seulement ; le lancer du dé doit aussi être inclus." },
     { t: u7frac(cfg.G, 6), fb: "C'est la probabilité de l'événement du dé seulement ; le premier événement doit aussi être inclus." }],
    sol, { mode: "product-intro", S: cfg.S, F: cfg.F, G: cfg.G });
  function F2A(c) { return u7red(c.F * 6 + c.G * c.S, c.S * 6)[0]; }
  function F2B(c) { return u7red(c.F * 6 + c.G * c.S, c.S * 6)[1]; }
}, ["Des événements indépendants ne s'influencent pas, donc la probabilité que les deux arrivent est un produit.", "Trouve d'abord la probabilité de chaque événement seul, puis multiplie les deux fractions."]);

E("u7-advantages-disadvantages", 7, ["11.2"], 1, "var", varset([
  function(){
    return mcq("Une gérante a besoin du nombre exact de billets vendus dans chacune de six sections de places, pour comparer les sections avec précision. Quel énoncé donne un avantage et un désavantage d'utiliser un diagramme circulaire pour ces données ?",
      {t:"Avantage : il montre d'un coup d'oeil la part de chaque section dans les ventes totales. Désavantage : les nombres exacts sont difficiles à lire à partir de la taille des tranches", fb:"Exact : les tranches mettent l'accent sur les parts, mais les nombres précis sont justement ce que les tranches montrent mal."},
      [{t:"Avantage : il montre clairement le nombre exact dans chaque section. Désavantage : il ne peut pas montrer les parts des ventes totales du tout, même approximativement", fb:"Les deux moitiés sont inversées : les tranches sont faibles pour les nombres exacts et fortes pour les parts."},
       {t:"Avantage : il montre comment les ventes de billets ont changé pendant toute la saison de spectacles. Désavantage : il utilise trop de couleurs différentes pour six sections de places assises", fb:"Un diagramme circulaire ne montre pas du tout un changement dans le temps, donc l'avantage énoncé est faux."},
       {t:"Avantage : il compare deux saisons différentes de ventes côte à côte. Désavantage : les nombres exacts de billets sont difficiles à lire à partir de la taille des tranches du diagramme", fb:"Un seul diagramme circulaire contient un seul ensemble de parts ; comparer deux saisons demanderait deux diagrammes ou des bandes jumelées."}],
      "Un diagramme circulaire est fort pour les <b>parts d'un tout</b> et faible pour les <b>valeurs exactes</b>, donc il convient mal à ces données de billets quand les nombres précis comptent.",
      {mode:"adv-circle"});
  },
  function(){
    return mcq("Des classes notent des nombres de recyclage de 37, 52 et 48 objets pour un pictogramme où un symbole vaut 10 objets. Quel énoncé donne un avantage et un désavantage du pictogramme ici ?",
      {t:"Avantage : les symboles attirent l'oeil et sont faciles à saisir pour de jeunes élèves. Désavantage : des nombres comme 37 demandent des parties de symboles, donc les valeurs exactes sont difficiles à montrer", fb:"Exact : les images attirent les lecteurs, mais les valeurs entre les multiples de 10 obligent à utiliser des parties de symboles maladroites."},
      [{t:"Avantage : il donne des valeurs exactes pour chaque nombre affiché. Désavantage : les symboles sont ennuyeux et difficiles à saisir pour de jeunes élèves de l'école élémentaire du quartier", fb:"Les deux moitiés sont inversées : les parties de symboles rendent les valeurs inexactes, et les symboles sont la partie attrayante."},
       {t:"Avantage : il montre la part de chaque classe de l'école dans tout le recyclage. Désavantage : des parties de symboles sont nécessaires pour des nombres comme 37 dans les données de recyclage", fb:"Un pictogramme compare des quantités avec des symboles ; les parts d'un tout sont le travail du diagramme circulaire."},
       {t:"Avantage : les symboles attirent l'oeil des jeunes élèves. Désavantage : il ne peut pas être utilisé quand il y a trois catégories bien différentes dans les données du recyclage des classes de l'école élémentaire", fb:"Trois catégories vont très bien dans un pictogramme ; la vraie faiblesse est les parties de symboles pour les nombres entre deux multiples."}],
      "Un pictogramme est fort pour <b>l'attrait visuel</b> et faible pour <b>les valeurs exactes qui tombent entre les pas des symboles</b>.",
      {mode:"adv-pictograph"});
  },
  function(){
    return mcq("Un élève utilise un diagramme à lignes brisées pour montrer les parfums de crème glacée préférés d'une classe : chocolat, vanille, fraise et menthe. Quel énoncé donne un avantage et un désavantage de ce choix ?",
      {t:"Avantage : les points sont rapides à placer dans l'ordre. Désavantage : relier les points suggère un changement d'un parfum à l'autre qui n'existe pas", fb:"Exact : les parfums n'ont pas d'ordre dans le temps, donc la ligne reliée invente une tendance entre des catégories sans lien."},
      [{t:"Avantage : il montre clairement la part de chaque parfum dans la classe. Désavantage : relier les points suggère un changement qui n'existe pas", fb:"Les parts d'un tout sont montrées par un diagramme circulaire, pas par des points sur un diagramme à lignes brisées."},
       {t:"Avantage : les points sont rapides à placer dans l'ordre. Désavantage : un diagramme à lignes brisées ne peut jamais être tracé pour des données de catégories", fb:"Un diagramme à lignes brisées peut être tracé, mais c'est un mauvais choix ici parce que la ligne suggère une fausse tendance."},
       {t:"Avantage : il compare deux classes différentes parfum par parfum. Désavantage : l'axe a besoin d'une échelle pour les nombres des élèves", fb:"Une seule classe est montrée, donc il n'y a pas de comparaison de deux groupes dans ce diagramme."}],
      "Un diagramme à lignes brisées est fait pour le <b>changement dans le temps</b> ; l'utiliser sur des catégories sans lien crée une <b>fausse suggestion de tendance</b>.",
      {mode:"adv-line"});
  },
  function(){
    return mcq("Une bibliothécaire utilise un diagramme à bandes doubles pour comparer les emprunts de livres cette année et l'an passé dans huit genres. Quel énoncé donne un avantage et un désavantage de ce choix ?",
      {t:"Avantage : les deux années sont côte à côte dans chaque genre, donc les changements sont faciles à repérer. Désavantage : avec huit genres, le diagramme devient chargé et plus difficile à lire", fb:"Exact : les bandes jumelées excellent pour comparer deux groupes, et beaucoup de catégories rendent les paires encombrées."},
      [{t:"Avantage : il montre la part de chaque genre de livre dans tous les emprunts de la bibliothèque. Désavantage : avec huit genres, le diagramme devient chargé et plus difficile à lire pour les lecteurs", fb:"Les bandes jumelées comparent des nombres ; les parts d'un tout sont le travail du diagramme circulaire."},
       {t:"Avantage : les deux années sont côte à côte dans chaque genre. Désavantage : un diagramme à bandes doubles ne peut pas montrer des nombres, seulement des parts des emprunts de la bibliothèque", fb:"Les bandes jumelées montrent des nombres sur une échelle comme tout diagramme à bandes ; le désavantage donné ici est faux."},
       {t:"Avantage : il suit les emprunts de livres de façon continue entre les deux années. Désavantage : les genres de livres n'ont pas d'ordre dans le temps dans ce diagramme de la bibliothèque", fb:"Les bandes ne suivent rien de façon continue ; la comparaison côte à côte est l'avantage."}],
      "Un diagramme à bandes doubles est fort pour <b>comparer deux groupes dans chaque catégorie</b> et faible quand <b>beaucoup de catégories le rendent chargé</b>.",
      {mode:"adv-doublebar"});
  },
  function(){
    return mcq("Un club météo utilise un diagramme à bandes pour montrer la pluie mensuelle sur trois années complètes, en espérant que les lecteurs verront la tendance à long terme. Quel énoncé donne un avantage et un désavantage de ce choix ?",
      {t:"Avantage : le total de chaque mois peut être lu exactement sur l'échelle. Désavantage : 36 bandes séparées rendent la tendance générale plus difficile à suivre qu'avec une ligne", fb:"Exact : les bandes donnent des valeurs mensuelles exactes, mais une longue suite de bandes cache le fil de la tendance."},
      [{t:"Avantage : les bandes séparées se relient en une tendance lisse et continue. Désavantage : les totaux mensuels de pluie ne peuvent pas être lus sur l'échelle du diagramme", fb:"Les deux moitiés sont fausses : les bandes restent séparées, et leurs totaux se lisent directement sur l'échelle."},
       {t:"Avantage : la part de chaque mois dans la pluie totale de l'année est claire pour les lecteurs. Désavantage : 36 bandes séparées rendent la tendance générale difficile à suivre", fb:"Les parts d'un tout appartiennent au diagramme circulaire ; ces bandes montrent des quantités mensuelles."},
       {t:"Avantage : le total de chaque mois se lit exactement sur l'échelle. Désavantage : les diagrammes à bandes n'ont pas le droit de montrer plus d'une année complète de données mensuelles de pluie", fb:"Les diagrammes à bandes peuvent montrer n'importe quel nombre de mois ; la vraie faiblesse est la lecture d'une tendance sur une longue suite."}],
      "Un diagramme à bandes est fort pour les <b>valeurs exactes</b> et faible pour <b>montrer une tendance sur une longue période</b>, où un diagramme à lignes brisées fonctionne mieux.",
      {mode:"adv-bar-rain"});
  }
]), ["Juge le diagramme selon le travail : que doit faire le lecteur avec ces données, comparer exactement, voir des parts ou suivre une tendance ?", "Vérifie les deux moitiés de chaque énoncé ; une bonne réponse demande un avantage vrai et un désavantage vrai."]);

E("u7-misleading-format", 7, ["11.4"], 1, "var", varset([
  function(){
    var q = mcq("Une affiche d'aréna utilise ce diagramme à bandes pour affirmer que la patinoire Sud est beaucoup plus occupée que la patinoire Nord. Quel élément du format du diagramme peut mener les lecteurs à mal interpréter les données ?",
      {t:"L'axe vertical commence à 80 au lieu de 0, donc une petite différence de fréquentation semble grande", fb:"Exact : les deux bandes sont mesurées à partir de 80, donc les hauteurs visibles exagèrent l'écart entre 92 et 96."},
      [{t:"Les deux bandes ont des largeurs différentes, donc la bande plus large semble plus importante du diagramme", fb:"Les bandes ont la même largeur ; la distorsion vient de l'endroit où l'axe commence."},
       {t:"Les catégories sont listées dans le mauvais ordre, donc la plus petite valeur vient en premier dans la liste", fb:"L'ordre des catégories ne déforme pas la taille ici ; c'est l'axe qui commence à 80 qui le fait."},
       {t:"Le diagramme n'a pas de titre, donc les lecteurs ne peuvent pas dire ce qui est mesuré ici", fb:"Un titre aiderait, mais les valeurs se lisent quand même clairement ; l'élément trompeur est l'axe qui commence à 80."}],
      "Quand un axe vertical commence au-dessus de zéro, les hauteurs des bandes ne correspondent plus aux valeurs. Commencer à <b>80</b> fait paraître 96 beaucoup plus grand que 92, ce qui est l'élément trompeur.",
      {mode:"mislead-truncated"});
    q.figure = u7bars(["Nord", "Sud"], [92, 96], 80, 100);
    return q;
  },
  function(){
    return mcq("Un diagramme à lignes brisées des usagers quotidiens d'autobus marque son axe vertical 0, 10, 15, puis 40 usagers. Quel élément du format du diagramme peut mener les lecteurs à mal interpréter les données ?",
      {t:"Les intervalles de l'axe vertical sont inégaux, donc des pas égaux sur la page représentent des quantités différentes", fb:"Exact : des sauts de 10, 5 et 25 sur un même axe étirent certains changements et en écrasent d'autres."},
      [{t:"La ligne est tracée dans une couleur foncée, donc les lecteurs remarquent le point le plus haut en premier lieu", fb:"La couleur de la ligne ne change pas les valeurs ; c'est l'espacement inégal de l'échelle qui le fait."},
       {t:"Le diagramme place les jours le long du bas du diagramme, donc les fins de semaine semblent moins importantes dans le diagramme", fb:"Placer les jours dans l'ordre est normal pour un changement dans le temps ; l'espacement de l'échelle est le problème."},
       {t:"Le point le plus haut est étiqueté, donc les lecteurs peuvent penser que c'est la moyenne des données du diagramme", fb:"Étiqueter un point ne déforme pas l'échelle ; les intervalles inégaux, oui."}],
      "Une échelle doit utiliser des pas égaux. Des <b>intervalles inégaux</b> sur l'axe étirent et écrasent les changements, donc l'image représente mal les données.",
      {mode:"mislead-intervals"});
  },
  function(){
    return mcq("Un organisme de bienfaisance dessine ses parts de dépenses dans un diagramme circulaire 3D, avec les tranches de devant penchées vers le lecteur. Quel élément du format du diagramme peut mener les lecteurs à mal interpréter les données ?",
      {t:"L'effet 3D fait paraître les tranches de devant plus grandes que des tranches de même part à l'arrière", fb:"Exact : la pente et la profondeur ajoutent de l'aire qui n'a rien à voir avec la part que chaque tranche représente."},
      [{t:"Les tranches sont rangées de la plus grande à la plus petite, donc la première tranche reçoit le plus d'attention", fb:"Ranger les tranches est un choix normal et ne change pas leurs tailles relatives."},
       {t:"Le diagramme utilise des pourcentages au lieu de montants, donc les dépenses totales sont cachées", fb:"Les pourcentages sont une façon juste de montrer des parts ; la distorsion visuelle vient de la pente 3D."},
       {t:"Le nom de l'organisme est imprimé au-dessus, donc les lecteurs font confiance aux tranches trop vite", fb:"La confiance dans la source n'est pas une distorsion de format ; l'effet 3D change la grandeur apparente des tranches."}],
      "Dans un diagramme circulaire, l'aire d'une tranche doit correspondre à sa part. Un <b>effet 3D</b> ajoute une fausse aire aux tranches de devant, donc les lecteurs jugent mal les parts.",
      {mode:"mislead-3d"});
  },
  function(){
    return mcq("Dans un pictogramme des animaux de compagnie possédés, le symbole pour les chiens est dessiné deux fois plus haut et deux fois plus large que le symbole pour les chats, et un symbole vaut 10 animaux dans les deux rangées. Quel élément peut mener les lecteurs à mal interpréter les données ?",
      {t:"Les symboles de chiens couvrent environ quatre fois l'aire, donc les chiens semblent beaucoup plus nombreux que les nombres le disent", fb:"Exact : doubler la hauteur et la largeur multiplie l'aire par quatre, même si un symbole veut toujours dire 10 animaux."},
      [{t:"Les rangées sont empilées verticalement dans le diagramme, donc la rangée du haut est lue en premier par les lecteurs du pictogramme", fb:"L'ordre de lecture ne change pas les quantités ; l'aire des symboles fait la distorsion ici."},
       {t:"Un symbole vaut 10 animaux, donc les petits nombres demandent des parties de symboles pour être montrés dans le diagramme des animaux", fb:"Les parties de symboles sont une vraie faiblesse des pictogrammes, mais la distorsion ici est la taille inégale des symboles."},
       {t:"Le diagramme liste les chiens avant les chats, donc les lecteurs favorisent la première catégorie listée dans le diagramme des animaux de compagnie", fb:"L'ordre des catégories ne gonfle pas un nombre ; les symboles surdimensionnés, oui."}],
      "Les symboles d'un pictogramme doivent tous avoir la même taille. Rendre un symbole <b>plus grand dans les deux sens</b> multiplie son aire et représente mal le nombre.",
      {mode:"mislead-symbols"});
  },
  function(){
    var q = mcq("Une affiche d'école utilise ce diagramme à bandes pour suggérer que la vente de pâtisseries a grandi beaucoup plus vite que la foire du livre. Quel élément du format du diagramme peut mener les lecteurs à mal interpréter les données ?",
      {t:"L'axe vertical commence à 40 au lieu de 0, donc l'écart entre les deux totaux semble beaucoup plus grand qu'il l'est", fb:"Exact : mesurées à partir de 40, les hauteurs visibles des bandes sont 14 et 22, un rapport beaucoup plus grand que 54 contre 62."},
      [{t:"La bande de la foire du livre est ombrée, donc les lecteurs pensent qu'elle a rapporté plus d'argent dans l'affiche", fb:"Les deux bandes utilisent le même ombrage ; la distorsion vient de l'axe qui commence à 40."},
       {t:"Les totaux sont écrits au-dessus des bandes, donc les lecteurs sautent l'axe complètement pour la lecture des données", fb:"Les étiquettes de valeurs aident en fait la précision ; l'élément trompeur est l'axe tronqué."},
       {t:"Seulement deux événements sont montrés, donc les lecteurs ne peuvent pas les comparer équitablement sur un même axe", fb:"Deux catégories se comparent équitablement sur un axe correct ; commencer l'axe à 40 est la distorsion."}],
      "Les hauteurs des bandes doivent être mesurées à partir de zéro pour correspondre aux valeurs. Un axe qui commence à <b>40</b> exagère la différence entre 54 et 62.",
      {mode:"mislead-truncated2"});
    q.figure = u7bars(["Vente de pâtisseries", "Foire du livre"], [54, 62], 40, 70);
    return q;
  }
]), ["Regarde comment l'image est construite : où l'axe commence, comment ses pas sont espacés, et si des effets de taille ajoutent de l'aire.", "Compare la taille visuelle des bandes ou des tranches avec les nombres qu'elles représentent ; un écart nomme le défaut."]);

E("u7-name-the-trick", 7, ["11.5"], 1, "var", varset([
  function(){
    return textq("Un diagramme à bandes montre des moyennes de quiz de 48, 52 et 55 pour trois classes. Son axe vertical commence à 40, donc la bande pour 55 domine celle pour 48. Nomme le choix de format qui représente mal les données.",
      ["axe tronqué", "axe vertical tronqué", "l'axe est tronqué", "l'axe ne commence pas à zéro", "axe qui ne commence pas à zéro", "l'axe commence à 40", "axe qui commence à 40", "l'axe commence au-dessus de zéro", "axe brisé", "ne commence pas à zéro", "commencer l'axe à 40", "l'axe ne commence pas à 0", "axe qui commence à une valeur non nulle", "axe tronque", "l'axe ne commence pas a zero"],
      "Les bandes sont mesurées à partir de 40 au lieu de zéro, donc leurs hauteurs ne correspondent plus aux moyennes. Le choix de format est un <b>axe tronqué (un axe qui ne commence pas à zéro)</b>.",
      {mode:"trick-axis"});
  },
  function(){
    return textq("Un diagramme à lignes brisées des températures du soir marque son axe vertical 0, 5, 20 et 45 degrés, donc une petite hausse semble raide. Nomme le choix de format qui représente mal les données.",
      ["intervalles inégaux", "intervalles inégals", "échelle inégale", "intervalles irréguliers", "les intervalles sont inégaux", "échelle non uniforme", "intervalles d'axe inégaux", "intervalles inconsistants", "echelle inegale", "intervalles inegaux"],
      "Des pas égaux sur la page représentent des sauts de 5, 15 et 25 degrés, donc les changements sont étirés de façon inégale. Le choix de format est des <b>intervalles inégaux</b> sur l'axe.",
      {mode:"trick-intervals"});
  },
  function(){
    return textq("Une ville dessine ses parts de budget dans un diagramme circulaire 3D. La tranche de devant, pour les parcs, semble beaucoup plus grande qu'une tranche à l'arrière avec la même part. Nomme le choix de format qui représente mal les données.",
      ["effet 3d", "effet 3-d", "effet tridimensionnel", "diagramme circulaire 3d", "utiliser la 3d", "utiliser le 3d", "diagramme 3d", "effet en trois dimensions", "3d"],
      "Pencher le diagramme ajoute de la profondeur et de l'aire aux tranches de devant qui n'ont rien à voir avec leurs parts. Le choix de format est l'<b>effet 3D</b>.",
      {mode:"trick-3d"});
  },
  function(){
    return textq("Un pictogramme montre les repas vendus, avec un symbole qui vaut 10 repas dans chaque rangée. Les symboles de la rangée pizza sont dessinés deux fois plus hauts et deux fois plus larges que les symboles de la rangée soupe. Nomme le choix de format qui représente mal les données.",
      ["symboles de tailles différentes", "tailles de symboles différentes", "symboles de différentes tailles", "symboles inégaux", "icônes de tailles différentes", "images de tailles différentes", "les symboles sont de tailles différentes", "symboles plus grands", "symboles de taille différente", "taille des symboles"],
      "Chaque symbole veut toujours dire 10 repas, mais les symboles de pizza couvrent environ quatre fois l'aire. Le choix de format est <b>d'utiliser des symboles de tailles différentes</b>.",
      {mode:"trick-symbols"});
  },
  function(){
    return textq("Un gym annonce avec un diagramme à lignes brisées des nouveaux membres qui montre seulement les trois mois les plus occupés de l'année, quand les inscriptions ont bondi, et laisse de côté les neuf autres mois. Nomme le choix de format qui représente mal les données.",
      ["données choisies", "données sélectionnées", "choix sélectif des données", "sélection des données", "montrer seulement une partie des données", "ne montrer qu'une partie des données", "données partielles", "omettre des données", "laisser de côté des données", "montrer seulement les meilleurs mois", "ne montrer que les meilleurs mois", "données triées sur le volet"],
      "Le diagramme cache les neuf mois plus calmes, donc le bond semble être toute l'histoire. Le choix de format est des <b>données choisies (montrer seulement une partie choisie des données)</b>.",
      {mode:"trick-cherry"});
  }
]), ["Nomme l'élément intégré qui fait le dommage : le départ de l'axe, l'espacement de l'axe, les effets de profondeur, la taille des symboles ou les données manquantes.", "Décris l'élément en mots simples ; un court nom pour l'élément suffit."]);

E("u7-false-conclusion", 7, ["11.6"], 2, "var", varset([
  function(){
    return mcq("Les emprunts à la bibliothèque étaient : lundi 120, mardi 135, mercredi 128, jeudi 150, vendredi 142. Quelle conclusion va contre ces données ?",
      {t:"Les emprunts ont augmenté chaque jour de la semaine", fb:"Exact : les emprunts ont baissé de 135 le mardi à 128 le mercredi, donc ils n'ont pas augmenté chaque jour."},
      [{t:"Le jeudi a eu le plus d'emprunts de la semaine", fb:"Cela correspond aux données : 150 le jeudi est la plus grande valeur listée."},
       {t:"Les emprunts du vendredi étaient plus élevés que ceux du lundi", fb:"Cela correspond aux données : 142 le vendredi est plus grand que 120 le lundi."},
       {t:"Les emprunts du mercredi étaient plus bas que ceux du mardi", fb:"Cela correspond aux données : 128 est plus petit que 135, donc cette conclusion est cohérente."}],
      "Vérifie chaque affirmation contre chaque valeur. Les emprunts ont chuté le mercredi, donc la conclusion qui va contre les données est que <b>les emprunts ont augmenté chaque jour</b>.",
      {mode:"false-loans"});
  },
  function(){
    return mcq("Un diagramme circulaire montre comment les élèves se rendent à l'école : autobus 40 %, marche 35 %, voiture 25 %. Quelle conclusion va contre ces données ?",
      {t:"La plupart des élèves se rendent à l'école en autobus", fb:"Exact : 40 % est la plus grande part, mais la plupart veut dire plus de la moitié, et 40 % est sous la moitié."},
      [{t:"Plus d'élèves prennent l'autobus que la marche", fb:"Cela correspond aux données : 40 % est plus grand que 35 %."},
       {t:"La marche et la voiture ensemble comptent pour 60 % des élèves", fb:"Cela correspond aux données : 35 % plus 25 % font 60 %."},
       {t:"La voiture est le moyen listé le moins courant pour se rendre à l'école", fb:"Cela correspond aux données : 25 % est la plus petite part listée."}],
      "La part de l'autobus est la plus grande, mais ce n'est pas une majorité. La conclusion qui va contre les données est que <b>la plupart des élèves voyagent en autobus</b>, parce que 40 % est moins que la moitié.",
      {mode:"false-bus"});
  },
  function(){
    return mcq("La pluie à une station météo était de 30 mm en avril, 22 mm en mai et 18 mm en juin. Quelle conclusion va contre ces données ?",
      {t:"La pluie a augmenté régulièrement pendant le printemps", fb:"Exact : les valeurs baissent de 30 à 22 à 18, donc la pluie a diminué, pas augmenté."},
      [{t:"Avril a été le plus humide des trois mois du printemps", fb:"Cela correspond aux données : 30 mm en avril est la plus grande valeur."},
       {t:"La pluie de juin était de 12 mm de moins que celle d'avril au printemps", fb:"Cela correspond aux données : 30 moins 18 font 12."},
       {t:"La pluie totale sur les trois mois était de 70 mm", fb:"Cela correspond aux données : 30 plus 22 plus 18 font 70."}],
      "Les quantités baissent mois après mois. La conclusion qui va contre les données est que <b>la pluie a augmenté régulièrement</b>.",
      {mode:"false-rain"});
  },
  function(){
    return mcq("Un diagramme à bandes doubles montre les membres des clubs : les échecs comptent 18 élèves de 7e année et 12 de 8e année ; la robotique compte 10 élèves de 7e année et 16 de 8e année. Quelle conclusion va contre ces données ?",
      {t:"La 8e année compte plus de membres que la 7e année dans les deux clubs", fb:"Exact : aux échecs, la 8e année compte 12 élèves, ce qui est moins que la 7e année avec 18, donc l'affirmation échoue pour les échecs."},
      [{t:"Les échecs comptent plus de membres de 7e année que la robotique cette année", fb:"Cela correspond aux données : 18 est plus grand que 10."},
       {t:"La robotique compte plus de membres de 8e année que les échecs cette année", fb:"Cela correspond aux données : 16 est plus grand que 12."},
       {t:"Les deux clubs comptent 56 membres en tout à l'école cette année", fb:"Cela correspond aux données : 18 plus 12 plus 10 plus 16 font 56."}],
      "Une affirmation sur les deux clubs doit tenir dans chaque club. Les échecs la brisent, donc la conclusion qui va contre les données est que <b>la 8e année compte plus de membres dans les deux clubs</b>.",
      {mode:"false-clubs"});
  },
  function(){
    return mcq("Quatre élèves rapportent leur temps de pratique et leur résultat de quiz : Ana a pratiqué 3 heures et obtenu 70, Ben a pratiqué 1 heure et obtenu 78, Cora a pratiqué 2 heures et obtenu 74, Dan a pratiqué 4 heures et obtenu 82. Quelle conclusion va contre ces données ?",
      {t:"Plus de pratique donne toujours un résultat plus élevé", fb:"Exact : Ben a pratiqué le moins et a quand même dépassé Ana et Cora, donc plus de pratique ne voulait pas toujours dire un résultat plus élevé ici."},
      [{t:"Dan a pratiqué le plus et a obtenu le résultat le plus élevé", fb:"Cela correspond aux données : 4 heures et 82 sont les deux plus grandes valeurs."},
       {t:"Ben a battu Ana même s'il a pratiqué moins", fb:"Cela correspond directement aux données : 78 bat 70 avec 1 heure contre 3 heures."},
       {t:"Les quatre résultats de quiz des élèves vont de 70 à 82 points", fb:"Cela correspond aux données : le résultat le plus bas est 70 et le plus élevé est 82."}],
      "Un seul contre-exemple brise une affirmation avec « toujours ». Ben a pratiqué le moins et a quand même battu deux camarades, donc la conclusion qui va contre les données est que <b>plus de pratique donne toujours un résultat plus élevé</b>.",
      {mode:"false-practice"});
  }
]), ["Teste chaque conclusion contre chaque nombre donné, pas seulement les premiers que tu remarques.", "Surveille les mots forts comme la plupart, toujours et chaque ; ils demandent plus de la moitié, ou chaque cas, pour tenir."]);

E("u7-fix-the-graph", 7, ["11.4"], 1, "var", varset([
  function(){
    return textq("Un diagramme à bandes des points d'équipes commence son axe vertical à 60, ce qui fait paraître une équipe loin devant les autres. Quel seul changement rendrait le diagramme fidèle aux données ? Réponds par une courte phrase.",
      ["commencer l'axe à zéro", "commencer l'axe vertical à zéro", "commencer l'axe à 0", "débuter l'axe à zéro", "commencer à zéro", "faire commencer l'axe à zéro", "partir de zéro", "commencer l'échelle à zéro", "commencer l'axe a zero", "commencer l'axe à zero"],
      "Les hauteurs des bandes ne correspondent aux valeurs que si elles sont mesurées à partir de zéro. La correction est de <b>commencer l'axe à zéro</b>.",
      {mode:"fix-axis"});
  },
  function(){
    return textq("Un diagramme à lignes brisées des ventes de billets utilise des pas d'axe de 0, 10, 15 et 40, donc un petit saut semble énorme. Quel seul changement rendrait le diagramme fidèle aux données ? Réponds par une courte phrase.",
      ["utiliser des intervalles égaux", "utiliser des intervalles réguliers", "utiliser des intervalles constants", "rendre les intervalles égaux", "utiliser la même taille d'intervalle", "intervalles égaux", "utiliser des pas égaux", "rendre l'échelle régulière", "utiliser une échelle constante", "espacer les intervalles également"],
      "Chaque pas sur un axe doit représenter la même quantité. La correction est d'<b>utiliser des intervalles égaux</b>.",
      {mode:"fix-intervals"});
  },
  function(){
    return textq("Un diagramme circulaire 3D fait paraître la tranche de devant d'un budget plus grande qu'une tranche égale à l'arrière. Quel seul changement rendrait le diagramme fidèle aux données ? Réponds par une courte phrase.",
      ["utiliser un diagramme plat", "utiliser un diagramme circulaire plat", "utiliser un diagramme 2d", "utiliser un diagramme en deux dimensions", "enlever l'effet 3d", "retirer l'effet 3d", "le dessiner à plat", "utiliser la 2d", "le rendre plat", "utiliser un diagramme plat (2d)"],
      "La profondeur ajoute de l'aire qui n'appartient à aucune part. La correction est d'<b>utiliser un diagramme circulaire plat (2D)</b>.",
      {mode:"fix-3d"});
  },
  function(){
    return textq("Un diagramme de ventes montre seulement les trois mois de fêtes, quand les ventes ont bondi, et cache le reste de l'année. Quel seul changement rendrait le diagramme fidèle aux données ? Réponds par une courte phrase.",
      ["montrer toutes les données", "montrer tous les mois", "inclure tous les mois", "montrer l'année entière", "montrer l'année complète", "utiliser l'ensemble complet des données", "montrer l'ensemble des données", "inclure toutes les données", "montrer les données complètes", "montrer chaque mois"],
      "Une tranche choisie de l'année ne raconte que la partie qui bondit de l'histoire. La correction est de <b>montrer toutes les données (l'année entière)</b>.",
      {mode:"fix-range"});
  }
]), ["Pense à la seule réparation qui enlève la distorsion que tu vois dans la description.", "Énonce la réparation comme une courte phrase d'action, par exemple ce que l'axe ou l'étendue des données devrait devenir."]);

E("u7-context-for-probability", 7, ["12.2"], 2, "var", varset([
  function(){
    return mcq("Quel contexte donne une probabilité de \\(\\frac{1}{12}\\) ?",
      {t:"Lancer une pièce et lancer un dé ; obtenir face et un 6", fb:"Exact : \\(\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}\\), donc ce contexte correspond à la valeur."},
      [{t:"Lancer deux dés ; obtenir un 6 aux deux dés", fb:"Cela donne \\(\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}\\), pas la valeur énoncée."},
       {t:"Lancer deux pièces ; obtenir face aux deux pièces", fb:"Cela donne \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), pas la valeur énoncée."},
       {t:"Faire tourner une roulette à 4 sections et lancer une pièce ; tomber sur le rouge, 1 des 4 sections, et face", fb:"Cela donne \\(\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}\\), pas la valeur énoncée."}],
      "Multiplie dans chaque contexte et compare. Seuls face et un 6 donnent \\(\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}\\), donc le contexte qui correspond est <b>lancer une pièce et lancer un dé, obtenir face et un 6</b>.",
      {mode:"context-12th"});
  },
  function(){
    return mcq("Quel contexte donne une probabilité de \\(\\frac{1}{4}\\) ?",
      {t:"Lancer deux pièces ; obtenir pile aux deux pièces", fb:"Exact : \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), donc ce contexte correspond à la valeur."},
      [{t:"Faire tourner une roulette à 8 sections et lancer une pièce ; tomber sur le bleu, 2 des 8 sections, et face", fb:"Cela donne \\(\\frac{2}{8} \\times \\frac{1}{2} = \\frac{1}{8}\\), pas la valeur énoncée."},
       {t:"Lancer un dé et lancer une pièce ; obtenir un nombre plus petit que 5 et face", fb:"Cela donne \\(\\frac{4}{6} \\times \\frac{1}{2} = \\frac{1}{3}\\), pas la valeur énoncée."},
       {t:"Piger une carte parmi 4 cartes de lettres égales deux fois avec remise ; obtenir la lettre A les deux fois", fb:"Cela donne \\(\\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{16}\\), pas la valeur énoncée."}],
      "Multiplie dans chaque contexte et compare. Seul pile aux deux pièces donne \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), donc le contexte qui correspond est <b>lancer deux pièces et obtenir pile aux deux pièces</b>.",
      {mode:"context-quarter"});
  },
  function(){
    return mcq("Quel contexte donne une probabilité de \\(\\frac{3}{20}\\) ?",
      {t:"Faire tourner une roulette à 10 sections et lancer une pièce ; tomber sur le rouge, 3 des 10 sections, et face", fb:"Exact : \\(\\frac{3}{10} \\times \\frac{1}{2} = \\frac{3}{20}\\), donc ce contexte correspond à la valeur."},
      [{t:"Faire tourner une roulette à 5 sections et lancer une pièce ; tomber sur le rouge, 3 des 5 sections, et face", fb:"Cela donne \\(\\frac{3}{5} \\times \\frac{1}{2} = \\frac{3}{10}\\), pas la valeur énoncée."},
       {t:"Faire tourner une roulette à 10 sections et lancer un dé ; tomber sur le rouge, 3 des 10 sections, et obtenir un 6", fb:"Cela donne \\(\\frac{3}{10} \\times \\frac{1}{6} = \\frac{1}{20}\\), pas la valeur énoncée."},
       {t:"Lancer deux pièces ; obtenir face aux deux pièces", fb:"Cela donne \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), pas la valeur énoncée."}],
      "Multiplie dans chaque contexte et compare. Seuls le rouge sur la roulette à 10 sections avec face donnent \\(\\frac{3}{10} \\times \\frac{1}{2} = \\frac{3}{20}\\), donc c'est le contexte qui correspond.",
      {mode:"context-320"});
  },
  function(){
    return mcq("Quel contexte donne une probabilité de \\(\\frac{1}{9}\\) ?",
      {t:"Faire tourner une roulette à 3 sections deux fois ; tomber sur la section étoile les deux fois", fb:"Exact : \\(\\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}\\), donc ce contexte correspond à la valeur."},
      [{t:"Faire tourner une roulette à 3 sections et lancer une pièce ; tomber sur la section étoile et face", fb:"Cela donne \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), pas la valeur énoncée."},
       {t:"Faire tourner une roulette à 6 sections deux fois ; tomber sur le rouge, 1 des 6 sections, les deux fois", fb:"Cela donne \\(\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}\\), pas la valeur énoncée."},
       {t:"Lancer deux pièces ; obtenir face aux deux pièces", fb:"Cela donne \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), pas la valeur énoncée."}],
      "Multiplie dans chaque contexte et compare. Seule la section étoile deux fois donne \\(\\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}\\), donc c'est le contexte qui correspond.",
      {mode:"context-ninth"});
  },
  function(){
    return mcq("Quel contexte donne une probabilité de \\(\\frac{1}{6}\\) ?",
      {t:"Faire tourner une roulette à 3 sections et lancer une pièce ; tomber sur le bleu, 1 des 3 sections, et pile", fb:"Exact : \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), donc ce contexte correspond à la valeur."},
      [{t:"Lancer deux pièces ; obtenir face aux deux pièces", fb:"Cela donne \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), pas la valeur énoncée."},
       {t:"Faire tourner une roulette à 4 sections et lancer une pièce ; tomber sur le bleu, 1 des 4 sections, et pile", fb:"Cela donne \\(\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}\\), pas la valeur énoncée."},
       {t:"Lancer un dé et faire tourner une roulette à 4 sections ; obtenir un 6 et tomber sur le bleu, 1 des 4 sections", fb:"Cela donne \\(\\frac{1}{6} \\times \\frac{1}{4} = \\frac{1}{24}\\), pas la valeur énoncée."}],
      "Multiplie dans chaque contexte et compare. Seuls le bleu sur la roulette à 3 sections avec pile donnent \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), donc c'est le contexte qui correspond.",
      {mode:"context-sixth"});
  }
]), ["Calcule la probabilité dans chaque contexte ; un seul contexte correspondra à la valeur énoncée.", "Pour deux événements indépendants, multiplie les deux probabilités simples avant de comparer."]);

E("u7-two-draws-percent", 7, ["12.1"], 1, "gen", function () {
  var triples = [["rouge", "bleue", "verte"], ["rouge", "jaune", "bleue"], ["blanche", "noire", "orange"], ["violette", "verte", "jaune"], ["bleue", "orange", "rose"]];
  var pair = null;
  for (var t = 0; t < 60 && !pair; t++) {
    var ca = ri(2, 5), cb = ri(2, 5);
    if (ca + cb <= 9) pair = [ca, cb];
  }
  if (!pair) pair = [3, 3];
  var cols = pick(triples).slice();
  var item = pick(["billes", "jetons", "perles", "tuiles"]);
  var ans = pair[0] * pair[1];
  var third = 10 - pair[0] - pair[1];
  var prompt = "Un sac contient " + pair[0] + " " + item + " de couleur " + cols[0] + ", " + pair[1] + " de couleur " + cols[1] + " et " + third + " de couleur " + cols[2] + ". On en pige un, on le remet, puis on en pige un autre. Quelle est la probabilité de piger la couleur " + cols[0] + " d'abord, puis la couleur " + cols[1] + " ? Donne ta réponse en pourcentage.";
  var sol = "Multiplie pour des événements indépendants, puis vérifie en comptant les résultats : \\[ \\begin{aligned} P &= " + FR(pair[0], 10) + " \\times " + FR(pair[1], 10) + " \\\\ &= " + FR(ans, 100) + " \\\\ &= " + ans + " \\% \\end{aligned} \\] Vérification par comptage : il y a \\(10 \\times 10 = 100\\) paires ordonnées également probables, et \\(" + pair[0] + " \\times " + pair[1] + " = " + ans + "\\) d'entre elles correspondent, ce qui concorde. Donc la probabilité est <b>" + ans + " %</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "two-draws", a: pair[0], b: pair[1] });
}, ["La remise garde le sac pareil pour le deuxième tirage, donc les deux tirages sont indépendants.", "Écris chaque tirage comme une fraction sur 10, multiplie, puis convertis en pourcentage."]);

E("u7-two-spinners-decimal", 7, ["12.4"], 1, "gen", function () {
  var S1 = pick([4, 5, 10, 20]), S2 = pick([4, 5, 10, 20]);
  var F1 = ri(1, S1 - 1), F2 = ri(1, S2 - 1);
  var c1 = pick(["rouge", "bleue", "verte", "dorée"]), c2 = pick(["violette", "orange", "blanche", "noire"]);
  if (c2 === c1) c2 = "violette";
  var num = F1 * F2, den = S1 * S2, ans = num / den;
  var prompt = "À un jeu de foire scolaire, une roulette compte " + S1 + " sections égales dont " + F1 + " portent la couleur " + c1 + ", et une deuxième roulette compte " + S2 + " sections égales dont " + F2 + " portent la couleur " + c2 + ". On fait tourner les deux roulettes. Quelle est la probabilité de tomber sur la couleur " + c1 + " à la première roulette et sur la couleur " + c2 + " à la deuxième ? Donne ta réponse sous forme décimale.";
  var sol = "Les tours sont indépendants, donc multiplie : \\[ \\begin{aligned} P &= " + FR(F1, S1) + " \\times " + FR(F2, S2) + " \\\\ &= " + FR(num, den) + " \\\\ &= " + fmtD(ans, 4) + " \\end{aligned} \\] Donc la probabilité est <b>" + fmtD(ans, 4) + "</b>.";
  return numq(prompt, ans, 0.0001, sol, { mode: "two-spinners", S1: S1, F1: F1, S2: S2, F2: F2 });
}, ["Deux tours ne s'influencent pas, donc c'est un produit de deux probabilités simples.", "Écris d'abord la probabilité pour chaque roulette, puis multiplie et convertis en nombre décimal."]);

E("u7-apply-rule-percent", 7, ["12.3"], 1, "gen", function () {
  var S = pick([4, 5, 8, 10]);
  var F = ri(1, S - 1);
  var colour = pick(["rouge", "bleue", "verte", "dorée", "violette", "orange"]);
  var side = pick(["face", "pile"]);
  var ans = F / S * 50;
  var prompt = "On lance une pièce et on fait tourner une roulette de " + S + " sections égales, dont " + F + " portent la couleur " + colour + ". En utilisant la règle pour les événements indépendants, quelle est la probabilité d'obtenir " + side + " et de tomber sur la couleur " + colour + " ? Donne ta réponse en pourcentage.";
  var r = u7red(F, S * 2);
  var sol = "Applique la règle de multiplication pour les événements indépendants : \\[ \\begin{aligned} P &= " + FR(1, 2) + " \\times " + FR(F, S) + " \\\\ &= " + FR(r[0], r[1]) + " \\\\ &= " + fmtD(ans) + " \\% \\end{aligned} \\] Donc la probabilité est <b>" + fmtD(ans) + " %</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "apply-rule", S: S, F: F });
}, ["La règle pour les événements indépendants dit de multiplier les probabilités séparées.", "La pièce donne une probabilité de un demi ; multiplie-la par la fraction de la roulette et convertis en pourcentage."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 12.4 names solving a problem that involves determining the probability of independent events, and 12.1 determining the probability of two independent events and verifying it using a different strategy, which the solution's counting check performs; the same-colour deal sums the three taught two-draw products. Indicator-wording ceiling and negative test.
// LEVELBASIS: u7-same-colour-twice=add the two-draw probabilities for each matching colour (12.4, 12.1)
E("u7-same-colour-twice", 7, ["12.4", "12.1"], 2, "gen", function () {
  var triples = [["rouge", "bleue", "verte"], ["rouge", "jaune", "bleue"], ["blanche", "noire", "orange"], ["violette", "verte", "jaune"], ["bleue", "orange", "rose"]];
  var counts = null;
  for (var t = 0; t < 80 && !counts; t++) {
    var a = ri(1, 8), b = ri(1, 9 - a);
    var c = 10 - a - b;
    if (c >= 1) counts = [a, b, c];
  }
  if (!counts) counts = [4, 3, 3];
  var cols = pick(triples).slice();
  var item = pick(["billes", "jetons", "perles"]);
  var ans = counts[0] * counts[0] + counts[1] * counts[1] + counts[2] * counts[2];
  var prompt = "Un sac contient " + counts[0] + " " + item + " de couleur " + cols[0] + ", " + counts[1] + " de couleur " + cols[1] + " et " + counts[2] + " de couleur " + cols[2] + ". On en pige un, on le remet, puis on en pige un autre. Quelle est la probabilité que les deux tirages donnent la même couleur ? Donne ta réponse en pourcentage.";
  var sol = "La même couleur peut arriver de trois façons, et les tirages sont indépendants : \\[ \\begin{aligned} P &= " + FR(counts[0], 10) + " \\times " + FR(counts[0], 10) + " + " + FR(counts[1], 10) + " \\times " + FR(counts[1], 10) + " + " + FR(counts[2], 10) + " \\times " + FR(counts[2], 10) + " \\\\ &= " + FR(counts[0] * counts[0], 100) + " + " + FR(counts[1] * counts[1], 100) + " + " + FR(counts[2] * counts[2], 100) + " \\\\ &= " + FR(ans, 100) + " = " + ans + " \\% \\end{aligned} \\] Vérification par comptage : sur les 100 paires ordonnées, \\(" + counts[0] * counts[0] + " + " + counts[1] * counts[1] + " + " + counts[2] * counts[2] + " = " + ans + "\\) correspondent en couleur. Donc la probabilité est <b>" + ans + " %</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "same-colour", counts: counts.join("-") });
}, ["La même couleur n'est pas un seul événement ; liste chaque couleur qui peut correspondre aux deux tirages.", "Pour chaque couleur, multiplie sa fraction par elle-même, puis additionne les trois résultats."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.4 names explaining how the format of a graph, including where its axis starts, may lead to misinterpretation; the deal quantifies that named effect by the taught measure, both bar heights taken from the axis start, then their ratio. Indicator-wording ceiling.
// LEVELBASIS: u7-apparent-height-ratio=measure two bar heights from a truncated axis start and take their ratio (11.4)
E("u7-apparent-height-ratio", 7, ["11.4"], 2, "gen", function () {
  var contexts = [
    { name: "les moyennes de quiz", labels: ["Classe A", "Classe B"], bases: [70, 80], scale: 1, cap: 100, unit: "points" },
    { name: "les passagers de traversier lors de deux samedis (en centaines)", labels: ["Samedi 1", "Samedi 2"], bases: [300, 400], scale: 20, cap: 700, unit: "passagers" },
    { name: "les paires de chaussures vendues lors de deux semaines", labels: ["Semaine 1", "Semaine 2"], bases: [40, 50], scale: 2, cap: 120, unit: "paires" },
    { name: "les longueurs nagées par deux équipes", labels: ["Équipe rouge", "Équipe bleue"], bases: [60, 80], scale: 2, cap: 160, unit: "longueurs" }
  ];
  var cfg = null;
  for (var t = 0; t < 80 && !cfg; t++) {
    var ctx = pick(contexts);
    var B = pick(ctx.bases);
    var a0 = pick([2, 4, 5, 10]);
    var r = pick([1.5, 2, 2.5, 3, 4]);
    var b0 = a0 * r;
    if (b0 !== Math.round(b0)) continue;
    var v1 = B + a0 * ctx.scale, v2 = B + b0 * ctx.scale;
    if (v2 > ctx.cap) continue;
    cfg = { ctx: ctx, B: B, a0: a0, r: r, v1: v1, v2: v2 };
  }
  if (!cfg) { var c0 = contexts[0]; cfg = { ctx: c0, B: 80, a0: 5, r: 3, v1: 85, v2: 95 }; }
  var top = cfg.v2 + 2 * cfg.ctx.scale;
  var prompt = "Une affiche montre dans un diagramme " + cfg.ctx.name + ". L'axe vertical commence à " + cfg.B + " au lieu de 0. Les valeurs sont " + cfg.v1 + " et " + cfg.v2 + " " + cfg.ctx.unit + ". En jugeant seulement par les hauteurs des bandes dans le diagramme, combien de fois la bande la plus haute semble-t-elle plus haute que la bande la plus courte ? Donne ta réponse sous forme décimale.";
  var sol = "Les hauteurs des bandes sont mesurées à partir du début de l'axe, pas à partir des valeurs elles-mêmes : \\[ \\begin{aligned} \\text{petite hauteur} &= " + cfg.v1 + " - " + cfg.B + " = " + (cfg.v1 - cfg.B) + " \\\\ \\text{grande hauteur} &= " + cfg.v2 + " - " + cfg.B + " = " + (cfg.v2 - cfg.B) + " \\\\ \\text{rapport apparent} &= " + FR(cfg.v2 - cfg.B, cfg.v1 - cfg.B) + " = " + fmtD(cfg.r) + " \\end{aligned} \\] Les valeurs réelles sont presque égales, mais la bande la plus haute semble <b>" + fmtD(cfg.r) + " fois</b> plus haute.";
  var q = numq(prompt, cfg.r, 0.01, sol, { mode: "apparent-ratio", B: cfg.B, v1: cfg.v1, v2: cfg.v2 });
  q.figure = u7bars(cfg.ctx.labels, [cfg.v1, cfg.v2], cfg.B, top);
  return q;
}, ["Ne compare pas les valeurs imprimées ; compare les hauteurs des bandes, qui commencent à la valeur de l'axe.", "Soustrais d'abord le début de l'axe de chaque valeur, puis divise la grande hauteur par la petite hauteur."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.6 names identifying conclusions inconsistent with a given data set or graph and explaining the misinterpretation, and 11.5 the formatting half of the same critique; each scenario's two flaws are the unit's canonical set (a plurality called a majority, a truncated axis, a cherry-picked range, unequal pictograph symbols), and the key is the one option whose two halves are both those taught critiques, the others failing on their face. Indicator-wording ceiling and recognition test.
// LEVELBASIS: u7-deep-critique=critique a data claim on both its numbers and its graph format (11.6, 11.5)
E("u7-deep-critique", 7, ["11.6", "11.5"], 2, "var", varset([
  function(){
    return mcq("Une publicité de kiosque de jus utilise un diagramme à bandes dont l'axe commence à 90. Les ventes étaient de 94 verres en janvier et 98 verres en février, et la publicité affirme que les ventes ont doublé en février. Quelle critique est entièrement exacte ?",
      {t:"L'axe qui commence à 90 exagère l'écart, et 98 est seulement un peu plus que 94, donc l'affirmation de doublement représente mal les données", fb:"Exact : le défaut de format et la fausse affirmation sont nommés, et chacun est vérifié contre les valeurs."},
      [{t:"L'axe qui commence à 90 est correct, et l'affirmation de doublement est juste parce que la bande de février semble deux fois plus haute dans le diagramme", fb:"L'apparence des bandes est justement le piège : des hauteurs mesurées à partir de 90 ne correspondent pas aux valeurs 94 et 98."},
       {t:"L'affirmation de doublement est fausse parce que les ventes ont baissé en février, et l'axe devrait commencer à 100 plutôt qu'à 0", fb:"Les ventes ont légèrement augmenté de 94 à 98, et un axe devrait commencer à 0, pas à 100."},
       {t:"Le seul problème est que les bandes ont des largeurs différentes, donc l'affirmation ne peut pas être jugée du tout avec ces valeurs", fb:"Aucun problème de largeur n'est décrit ; le début de l'axe et l'affirmation peuvent tous deux être jugés à partir des valeurs."}],
      "Une critique complète vérifie l'image et les mots : l'<b>axe tronqué</b> exagère, et <b>98 contre 94 est une petite hausse, pas un doublement</b>.",
      {mode:"deep-juice"});
  },
  function(){
    return mcq("Un titre dit que la plupart des élèves veulent un début d'école plus tôt. Son diagramme circulaire 3D montre 45 % pour plus tôt, 35 % pour la même heure et 20 % pour plus tard. Quelle critique est entièrement exacte ?",
      {t:"45 % est la plus grande part mais pas une majorité, et l'effet 3D peut faire paraître la tranche de devant plus grande que sa part", fb:"Exact : la plupart demande plus de 50 %, et la pente ajoute une deuxième distorsion par-dessus l'erreur du titre."},
      [{t:"Le titre est exact parce que 45 % est la plus grande part, et l'effet 3D ne change aucune taille dans le diagramme du sondage", fb:"Le plus grand n'est pas la même chose que la plupart, et une pente 3D change la grandeur apparente des tranches."},
       {t:"Le titre est faux parce que plus tard a l'appui le plus fort, et les diagrammes circulaires ne peuvent pas montrer de pourcentages dans un titre", fb:"Plus tôt a la plus grande part à 45 %, et les diagrammes circulaires montrent bien les pourcentages quand ils sont tracés à plat."},
       {t:"Le seul problème est l'ordre des tranches, puisque les pourcentages font 100 comme ils le doivent dans ce sondage des élèves", fb:"Les pourcentages font bien 100, mais l'affirmation du titre et la distorsion 3D sont les vrais problèmes."}],
      "Une critique complète vérifie l'affirmation et le format : <b>45 % n'est pas la plupart</b>, et l'<b>effet 3D</b> représente mal la taille des tranches.",
      {mode:"deep-headline"});
  },
  function(){
    return mcq("Une affiche affirme que le recyclage a augmenté pendant tout le trimestre. Son diagramme à lignes brisées montre seulement les semaines 5 à 8, quand les quantités ont augmenté. Le registre de la classe montre que les quantités ont baissé pendant les semaines 1 à 4. Quelle critique est entièrement exacte ?",
      {t:"Le diagramme choisit les semaines qui montent et cache les semaines qui baissent, donc l'affirmation pour tout le trimestre va contre les données complètes", fb:"Exact : l'étendue choisie appuie l'affirmation seulement en laissant de côté les semaines qui la contredisent."},
      [{t:"L'affirmation est exacte parce que le diagramme à lignes brisées monte, et les semaines 1 à 4 sont trop tôt pour compter dans le trimestre", fb:"Les semaines 1 à 4 font partie du trimestre, et leur baisse contredit l'affirmation pour tout le trimestre."},
       {t:"Le seul problème est la couleur de la ligne, puisque les semaines choisies sont tracées avec précision dans le diagramme des semaines choisies", fb:"Les semaines choisies peuvent être précises, mais omettre les semaines qui baissent est la mauvaise représentation."},
       {t:"L'affirmation échoue parce que les quantités des semaines 5 à 8 ont en fait baissé, et un diagramme à bandes était exigé pour ce travail de critique des données", fb:"Les quantités ont augmenté aux semaines 5 à 8 comme énoncé ; aucun type de diagramme n'est exigé, les semaines manquantes sont le problème."}],
      "Une critique complète vérifie l'affirmation contre toutes les données : <b>montrer seulement les semaines 5 à 8</b> cache la baisse des semaines 1 à 4, donc l'<b>affirmation pour tout le trimestre est incohérente</b> avec le registre.",
      {mode:"deep-recycling"});
  },
  function(){
    return mcq("Une affiche sur les animaux utilise un pictogramme où les symboles de chats sont dessinés beaucoup plus grands que les symboles d'oiseaux, un symbole valant 10 animaux dans chaque rangée. Les nombres sont 40 chats et 30 oiseaux, et l'affiche affirme que les chats sont deux fois plus populaires que les oiseaux. Quelle critique est entièrement exacte ?",
      {t:"Les symboles de chats plus grands exagèrent la différence, et 40 contre 30 n'est pas le double, donc l'affirmation représente mal les données", fb:"Exact : la taille des symboles déforme l'image, et les nombres eux-mêmes réfutent l'affirmation de doublement."},
      [{t:"L'affirmation est juste parce que les symboles de chats semblent environ deux fois la taille des symboles d'oiseaux dans l'affiche", fb:"La taille des symboles est la distorsion, pas une preuve ; la popularité doit être jugée à partir des nombres 40 et 30."},
       {t:"L'affirmation est fausse parce que les oiseaux sont en fait plus populaires, et tous les pictogrammes sont trompeurs dans tous les cas montrés", fb:"Les chats mènent 40 contre 30, donc les oiseaux ne sont pas devant, et un pictogramme avec des symboles égaux est juste."},
       {t:"Le seul problème est qu'un symbole vaut 10 animaux, ce qui rend les petits nombres difficiles à montrer dans ce pictogramme", fb:"Les parties de symboles sont une faiblesse mineure ici ; les tailles inégales des symboles et la fausse affirmation sont les vrais problèmes."}],
      "Une critique complète vérifie l'image et les mots : les <b>tailles inégales des symboles</b> exagèrent, et <b>40 n'est pas le double de 30</b>.",
      {mode:"deep-pets"});
  }
]), ["Une critique complète vérifie deux choses : comment le diagramme est construit, et si les mots correspondent aux nombres.", "Teste d'abord l'affirmation avec les valeurs réelles, puis nomme l'élément de format qui pousse les lecteurs dans la même mauvaise direction."]);

/* Bimodal build additions (Nov 19, 2026): one selected-response generator for Unit 7, on the thinnest indicator 11.3. SME-flagged for the specialist pass. */
E("u7-add-choisir-diagramme", 7, ["11.3"], 2, "gen", function () {
  var kinds = [
    { key: "Diagramme à lignes brisées", reason: "les données montrent comment une valeur relevée à intervalles réguliers évolue au fil du temps pendant toute la période d'observation suivie par la classe",
      make: function () {
        var subj = pick(["la température extérieure", "le nombre de passagers d'autobus", "la hauteur d'un tournesol", "le niveau d'eau d'un réservoir"]);
        var unit = subj === "la température extérieure" ? "chaque heure" : (subj === "le nombre de passagers d'autobus" ? "chaque heure" : (subj === "la hauteur d'un tournesol" ? "chaque semaine" : "chaque jour"));
        var n = ri(5, 12);
        return "Une classe note " + subj + " " + unit + " pendant " + n + " périodes de temps de suite et veut montrer comment la valeur a changé.";
      },
      job: "Les données recueillies dans le temps sont montrées en reliant les points dans l'ordre du temps, ce qui rend les hausses et les baisses faciles à suivre." },
    { key: "Diagramme circulaire", reason: "les différentes parties présentées dans le sondage s'additionnent pour former un seul et même tout, dont chaque partie représente une part du total",
      make: function () {
        var amt = ri(30, 90);
        var item = pick(["budget de foire scolaire de " + fmtD(amt) + " $ est réparti entre la nourriture, les jeux, les prix et les fournitures", "commande de dîner de " + fmtD(amt) + " $ est répartie entre les sandwichs, les boissons, les fruits et les desserts", "fonds de voyage de " + fmtD(amt) + " $ est réparti entre l'autobus, les repas, les billets et les collations"]);
        return "Un conseil d'élèves veut montrer comment un " + item + ".";
      },
      job: "Les parties qui forment un seul tout sont montrées en tranches, de sorte que chaque tranche est une part du montant total." },
    { key: "Diagramme à bandes", reason: "des catégories bien distinctes les unes des autres sont comparées entre elles à l'aide de leurs nombres respectifs relevés pendant le sondage mené par la classe",
      make: function () {
        var n = ri(4, 7);
        var item = pick(["le nombre d'élèves inscrits à chacun de " + n + " clubs du midi", "le nombre de livres empruntés dans chacun de " + n + " genres à la bibliothèque", "le nombre de votes donnés à chacun de " + n + " choix pour une sortie de classe", "le nombre de joueurs inscrits dans chacun de " + n + " groupes d'âge d'une ligue"]);
        return "Un enseignant veut comparer " + item + ".";
      },
      job: "Les nombres de catégories distinctes sont comparés avec une bande par catégorie, lue à l'aide d'une échelle." },
    { key: "Diagramme à bandes doubles", reason: "deux groupes différents sont comparés l'un à l'autre à l'intérieur de chacune des catégories présentées dans les données recueillies par les élèves de la classe",
      make: function () {
        var n = ri(3, 6);
        var item = pick(["combien d'élèves de 7e année et de 8e année jouent à chacun de " + n + " sports", "combien de garçons et de filles sont inscrits à chacun de " + n + " cours d'art", "combien de membres juniors et de membres seniors appartiennent à chacun de " + n + " clubs communautaires"]);
        return "Un entraîneur veut comparer " + item + ".";
      },
      job: "Deux groupes à l'intérieur de chaque catégorie sont comparés avec des bandes jumelées, de sorte que les deux groupes se trouvent côte à côte." },
    { key: "Pictogramme", reason: "les quantités destinées à de jeunes enfants sont représentées par des symboles imagés, ce qui rend les grandeurs faciles à saisir d'un seul coup d'oeil par les lecteurs",
      make: function () {
        var val = pick([5, 10]);
        var item = pick(["combien d'albums, de bandes dessinées et de romans sont empruntés par une classe", "combien de pommes, d'oranges et de bananes sont vendues à un kiosque de l'école", "combien d'autos, de camions et d'autobus sont comptés dans une rue"]);
        return "Une enseignante prépare une affiche pour de jeunes enfants qui montre " + item + ", avec des symboles imagés où un symbole vaut " + val + " objets.";
      },
      job: "Les quantités destinées à un jeune public sont montrées avec des symboles imagés, qui donnent une idée rapide et attrayante de la grandeur." }
  ];
  var kind = pick(kinds);
  var prompt = kind.make() + " Quel diagramme est le meilleur choix ?";
  var others = shuffle(kinds.filter(function (k) { return k.key !== kind.key; })).slice(0, 3);
  var ds = others.map(function (k) {
    return { t: k.key + ", parce que " + kind.reason, fb: "Ce diagramme ne convient pas à ce travail. " + kind.job };
  });
  var sol = kind.job + " Le meilleur choix est donc le <b>" + kind.key + "</b>.";
  return mcq(prompt,
    { t: kind.key + ", parce que " + kind.reason, fb: "Exact : " + kind.job },
    ds, sol, { mode: "choisir-diagramme-gen", graph: kind.key });
}, ["Décide d'abord ce que font les données : changer dans le temps, partager un tout, comparer des catégories ou comparer deux groupes.", "Associe ce travail au diagramme construit pour lui : lignes brisées, circulaire, à bandes, à bandes doubles ou pictogramme."]);
