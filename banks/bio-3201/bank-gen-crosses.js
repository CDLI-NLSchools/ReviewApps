// Bimodal registration, November 20, 2026: the two manifests below register
// this file's strippable entries from the Biology selected response
// classification of the same date. The marks manifest carries each
// entry's written marks; the bimodal manifest carries its
// checkability class, a (online-checkable) or b (print/self-check).
// CRMARKS: bio-u2-62-g01=2
// CRMARKS: bio-u2-62-g02=2
// CRMARKS: bio-u2-62-g03=2
// CRMARKS: bio-u2-62-g04=2
// CRMARKS: bio-u2-63-g01=2
// CRMARKS: bio-u2-63-g02=2
// CRMARKS: bio-u2-63-g03=2
// CRMARKS: bio-u2-63-g04=3
// CRMARKS: bio-u3-77-g01=2
// CRMARKS: bio-u3-77-g02=3
// CRMARKS: bio-u3-77-g03=3
// BIMODAL: bio-u2-62-g01=a
// BIMODAL: bio-u2-62-g02=a
// BIMODAL: bio-u2-62-g03=a
// BIMODAL: bio-u2-62-g04=a
// BIMODAL: bio-u2-63-g01=a
// BIMODAL: bio-u2-63-g02=a
// BIMODAL: bio-u2-63-g03=a
// BIMODAL: bio-u2-63-g04=a
// BIMODAL: bio-u3-77-g01=a
// BIMODAL: bio-u3-77-g02=a
// BIMODAL: bio-u3-77-g03=a
// Biology 3201 generator bank: Mendelian crosses and Hardy-Weinberg
// Written for the unified review app, Nov 12, 2026. These are
// parameterized families (kind "gen"), not conversions from the
// review books: each draw randomizes the trait context, the parents
// and the target, then builds the Punnett square by enumeration, so
// the keyed answer is computed from the actual cross every time.
// Families: monohybrid probability (6.2), incomplete dominance and
// codominance probability (6.2), dihybrid probability and phenotypic
// ratio (6.2/6.3), test cross inference (6.3, Level 3), and
// Hardy-Weinberg allele frequencies, carrier frequency and expected
// genotype counts (7.7, Unit 3). Probability answers are fractions
// in the cross families and decimals in the Hardy-Weinberg families,
// consistent within each entry. Every entry passes its drawn
// parameters in the mcq params object (kind, parents, target) so a
// harness can recompute the key independently.

/* ---------- shared helpers (bxg prefix, this file only) ---------- */

function bxgGcd(a, b) { return b ? bxgGcd(b, a % b) : a; }

function bxgFrac(n, d) {
  if (n === 0) return "0";
  var g = bxgGcd(n, d); n = n / g; d = d / g;
  return d === 1 ? String(n) : n + "/" + d;
}

/* Gametes a genotype can make: one allele per locus, all combinations. */
function bxgGametes(g) {
  var loci = [], i;
  for (i = 0; i < g.length; i += 2) loci.push([g[i], g[i + 1]]);
  var out = [""];
  loci.forEach(function (L) {
    var next = [];
    out.forEach(function (s) { next.push(s + L[0]); next.push(s + L[1]); });
    out = next;
  });
  return out;
}

/* One locus of an offspring genotype: dominant (uppercase) allele
   first; if both alleles have the same case, alphabetical order. */
function bxgPair(a, b) {
  var au = a === a.toUpperCase(), bu = b === b.toUpperCase();
  if (au !== bu) return au ? a + b : b + a;
  return a <= b ? a + b : b + a;
}

function bxgCross(p1, p2) {
  var counts = {}, total = 0;
  bxgGametes(p1).forEach(function (a) {
    bxgGametes(p2).forEach(function (b) {
      var o = "", i;
      for (i = 0; i < a.length; i++) o += bxgPair(a[i], b[i]);
      counts[o] = (counts[o] || 0) + 1; total++;
    });
  });
  return { counts: counts, total: total };
}

/* Phenotype key under complete dominance: per locus, "D" if any
   dominant allele is present, else "R". */
function bxgPhenoKey(geno) {
  var k = "", i;
  for (i = 0; i < geno.length; i += 2) {
    var pair = geno.slice(i, i + 2);
    k += (pair[0] === pair[0].toUpperCase() || pair[1] === pair[1].toUpperCase()) ? "D" : "R";
  }
  return k;
}

function bxgPhenoCount(cross, key) {
  var n = 0;
  Object.keys(cross.counts).forEach(function (g) {
    if (bxgPhenoKey(g) === key) n += cross.counts[g];
  });
  return n;
}

/* Three distractor strings for a probability key: plausible error
   fractions first (supplied by the caller as [num, den] pairs),
   generic fillers after; never a duplicate of the key or each other. */
function bxgDistr(key, cands) {
  var out = [], seen = {}; seen[key] = 1;
  var all = cands.concat([[1, 3], [2, 3], [1, 5], [4, 5], [1, 6], [5, 6], [1, 8], [7, 8], [3, 8], [5, 8]]);
  for (var i = 0; i < all.length && out.length < 3; i++) {
    var s = bxgFrac(all[i][0], all[i][1]);
    if (!seen[s]) { seen[s] = 1; out.push(s); }
  }
  return out;
}

function bxgGenoWord(g) {
  if (g[0] === g[1]) return g[0] === g[0].toUpperCase() ? "homozygous dominant" : "homozygous recessive";
  return "heterozygous";
}

/* Genotype ratio text for a one-locus cross, in AA, Aa, aa order. */
function bxgRatio1(cross, dom, rec) {
  var order = [dom + dom, dom + rec, rec + rec], parts = [];
  order.forEach(function (g) { if (cross.counts[g]) parts.push(cross.counts[g] + " " + g); });
  return parts.join(" : ");
}

/* ---------- trait pool: monohybrid contexts (6.2, 6.3) ---------- */

var BXG_MONO = [
  { intro: "In pea plants, the allele for round seeds (R) is dominant to the allele for wrinkled seeds (r).",
    dom: "R", rec: "r", domPheno: "round seeds", recPheno: "wrinkled seeds", noun: "plant" },
  { intro: "In pea plants, the allele for purple flowers (P) is dominant to the allele for white flowers (p).",
    dom: "P", rec: "p", domPheno: "purple flowers", recPheno: "white flowers", noun: "plant" },
  { intro: "In pea plants, the allele for green pods (G) is dominant to the allele for yellow pods (g).",
    dom: "G", rec: "g", domPheno: "green pods", recPheno: "yellow pods", noun: "plant" },
  { intro: "In humans, the allele for free earlobes (E) is dominant to the allele for attached earlobes (e).",
    dom: "E", rec: "e", domPheno: "free earlobes", recPheno: "attached earlobes", noun: "individual" },
  { intro: "In humans, the allele for being able to roll the tongue (T) is dominant to the allele for being unable to roll the tongue (t).",
    dom: "T", rec: "t", domPheno: "the ability to roll the tongue", recPheno: "the inability to roll the tongue", noun: "individual" },
  { intro: "In humans, the allele for a widow's peak hairline (W) is dominant to the allele for a straight hairline (w).",
    dom: "W", rec: "w", domPheno: "a widow's peak hairline", recPheno: "a straight hairline", noun: "individual" },
  { intro: "In rabbits, the allele for black fur (B) is dominant to the allele for brown fur (b).",
    dom: "B", rec: "b", domPheno: "black fur", recPheno: "brown fur", noun: "rabbit" }
];

/* Template genotype ("AA", "Aa", "aa") in a trait's own letters. */
function bxgTG(t, tpl) {
  return tpl.split("").map(function (ch) { return ch === "A" ? t.dom : t.rec; }).join("");
}

function bxgCrossSentence(t, tpl1, tpl2) {
  var g1 = bxgTG(t, tpl1), g2 = bxgTG(t, tpl2);
  return "A " + bxgGenoWord(g1) + " " + t.noun + " (" + g1 + ") is crossed with a " +
    bxgGenoWord(g2) + " " + t.noun + " (" + g2 + ").";
}

/* ---------- 6.2 monohybrid: dominant phenotype probability ---------- */

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: bio-u2-62-g01
// CONTEXT: bio-u2-62-g02
// CONTEXT: bio-u2-62-g03
// CONTEXT: bio-u2-62-g04
// CONTEXT: bio-u2-63-g01
// CONTEXT: bio-u2-63-g02
// CONTEXT: bio-u2-63-g03
// CONTEXT: bio-u2-63-g04
E("bio-u2-62-g01", 2, ["6.2"], 2, "gen", function () {
  var t = pick(BXG_MONO), tpl = pick([["Aa", "Aa"], ["Aa", "aa"]]);
  var g1 = bxgTG(t, tpl[0]), g2 = bxgTG(t, tpl[1]);
  var cross = bxgCross(g1, g2), total = cross.total;
  var nDom = bxgPhenoCount(cross, "D"), nRec = cross.total - nDom;
  var key = bxgFrac(nDom, total);
  var cands = [[nRec, total],
    [cross.counts[bxgTG(t, "Aa")] || 0, total],
    [cross.counts[bxgTG(t, "AA")] || 0, total],
    [cross.counts[bxgTG(t, "aa")] || 0, total],
    [3, 4], [1, 4], [1, 1], [0, 1]];
  var sol = "Work the cross as a Punnett square. " + g1 + " x " + g2 + " gives the genotypes " +
    bxgRatio1(cross, t.dom, t.rec) + ", out of " + total + " boxes. Every offspring with at least one " +
    t.dom + " allele shows " + t.domPheno + ": that is " + nDom + " of the " + total +
    " boxes. The probability is " + key + ".";
  return mcq(t.intro + " " + bxgCrossSentence(t, tpl[0], tpl[1]) +
    " What is the probability that an offspring will show the dominant trait (" + t.domPheno + ")?",
    key, bxgDistr(key, cands), sol,
    { kind: "mono", p1: g1, p2: g2, ask: "domPheno" });
}, ["Set up the Punnett square for the cross. Any offspring with at least one dominant allele shows the dominant trait, so count those boxes."]);

/* ---------- 6.2 monohybrid: recessive phenotype probability ---------- */

E("bio-u2-62-g02", 2, ["6.2"], 2, "gen", function () {
  var t = pick(BXG_MONO), tpl = pick([["Aa", "Aa"], ["Aa", "aa"]]);
  var g1 = bxgTG(t, tpl[0]), g2 = bxgTG(t, tpl[1]);
  var cross = bxgCross(g1, g2), total = cross.total;
  var nRec = bxgPhenoCount(cross, "R"), nDom = cross.total - nRec;
  var key = bxgFrac(nRec, total);
  var cands = [[nDom, total],
    [cross.counts[bxgTG(t, "Aa")] || 0, total],
    [cross.counts[bxgTG(t, "AA")] || 0, total],
    [cross.counts[bxgTG(t, "aa")] || 0, total],
    [3, 4], [1, 4], [1, 1], [0, 1]];
  var sol = "Work the cross as a Punnett square. " + g1 + " x " + g2 + " gives the genotypes " +
    bxgRatio1(cross, t.dom, t.rec) + ", out of " + total + " boxes. Only the " + bxgTG(t, "aa") +
    " offspring show " + t.recPheno + ", because the recessive trait appears only with two recessive alleles: that is " +
    nRec + " of the " + total + " boxes. The probability is " + key + ".";
  return mcq(t.intro + " " + bxgCrossSentence(t, tpl[0], tpl[1]) +
    " What is the probability that an offspring will show the recessive trait (" + t.recPheno + ")?",
    key, bxgDistr(key, cands), sol,
    { kind: "mono", p1: g1, p2: g2, ask: "recPheno" });
}, ["Only offspring with two recessive alleles show the recessive trait. Find that genotype in the Punnett square and count its boxes."]);

/* ---------- 6.2 monohybrid: specific genotype probability ---------- */

E("bio-u2-62-g03", 2, ["6.2"], 2, "gen", function () {
  var t = pick(BXG_MONO);
  var draw = pick([["Aa", "Aa", "AA"], ["Aa", "Aa", "Aa"], ["Aa", "Aa", "aa"],
    ["AA", "Aa", "AA"], ["AA", "Aa", "Aa"], ["Aa", "aa", "Aa"], ["Aa", "aa", "aa"]]);
  var g1 = bxgTG(t, draw[0]), g2 = bxgTG(t, draw[1]), target = bxgTG(t, draw[2]);
  var cross = bxgCross(g1, g2), total = cross.total;
  var nT = cross.counts[target] || 0, key = bxgFrac(nT, total);
  var others = ["AA", "Aa", "aa"].filter(function (x) { return x !== draw[2]; });
  var cands = others.map(function (x) { return [cross.counts[bxgTG(t, x)] || 0, total]; })
    .concat([[bxgPhenoCount(cross, "D"), total], [bxgPhenoCount(cross, "R"), total],
      [3, 4], [1, 4], [1, 2], [1, 1], [0, 1]]);
  var sol = "Work the cross as a Punnett square. " + g1 + " x " + g2 + " gives the genotypes " +
    bxgRatio1(cross, t.dom, t.rec) + ", out of " + total + " boxes. The genotype " + target +
    " fills " + nT + " of the " + total + " boxes. The probability is " + key + ".";
  return mcq(t.intro + " " + bxgCrossSentence(t, draw[0], draw[1]) +
    " What is the probability that an offspring will have the genotype " + target + "?",
    key, bxgDistr(key, cands), sol,
    { kind: "mono", p1: g1, p2: g2, ask: "geno", geno: target });
}, ["Set up the Punnett square and count the boxes that hold exactly the genotype named in the question, out of all the boxes."]);

/* ---------- 6.2 incomplete dominance and codominance ---------- */

var BXG_BLEND = [
  { mode: "incomplete dominance",
    intro: "In snapdragons, flower colour shows incomplete dominance. A plant with two R alleles has red flowers, a plant with two W alleles has white flowers, and a plant with one of each (RW) has pink flowers, a blend of the two.",
    a1: "R", a2: "W", pheno: { RR: "red flowers", RW: "pink flowers", WW: "white flowers" } },
  { mode: "incomplete dominance",
    intro: "In four o'clock plants, flower colour shows incomplete dominance. A plant with two R alleles has red flowers, a plant with two W alleles has white flowers, and a plant with one of each (RW) has pink flowers, a blend of the two.",
    a1: "R", a2: "W", pheno: { RR: "red flowers", RW: "pink flowers", WW: "white flowers" } },
  { mode: "codominance",
    intro: "In cattle, coat colour shows codominance. An animal with two R alleles has a red coat and one with two W alleles has a white coat, while an animal with one of each (RW) has a roan coat, with red and white hairs showing side by side.",
    a1: "R", a2: "W", pheno: { RR: "a red coat", RW: "a roan coat", WW: "a white coat" } },
  { mode: "codominance",
    intro: "The MN blood group in humans shows codominance. A person with genotype MM has type M blood and a person with genotype NN has type N blood, while a person with genotype MN has type MN blood, because both alleles are expressed.",
    a1: "M", a2: "N", pheno: { MM: "type M blood", MN: "type MN blood", NN: "type N blood" } }
];

E("bio-u2-62-g04", 2, ["6.2"], 2, "gen", function () {
  var c = pick(BXG_BLEND);
  var homo1 = c.a1 + c.a1, homo2 = c.a2 + c.a2, het = bxgPair(c.a1, c.a2);
  var p1 = het, p2 = pick([het, homo1, homo2]);
  var cross = bxgCross(p1, p2), total = cross.total;
  var targets = Object.keys(c.pheno).filter(function (g) { return (cross.counts[g] || 0) > 0; });
  var target = pick(targets), nT = cross.counts[target], key = bxgFrac(nT, total);
  var cands = [[3, 4]].concat(
    Object.keys(c.pheno).filter(function (g) { return g !== target; })
      .map(function (g) { return [cross.counts[g] || 0, total]; }),
    [[1, 3], [1, 1], [0, 1], [1, 8]]);
  var ratioParts = [homo1, het, homo2].filter(function (g) { return cross.counts[g]; })
    .map(function (g) { return cross.counts[g] + " " + g; });
  var modeNote = c.mode === "incomplete dominance"
    ? "neither allele is fully dominant, so the heterozygote shows a blend and each genotype has its own phenotype"
    : "both alleles are expressed in the heterozygote, so each genotype has its own phenotype";
  var sol = "The cross " + p1 + " x " + p2 + " gives the genotypes " + ratioParts.join(" : ") +
    ", out of " + total + " boxes. This is " + c.mode + ": " + modeNote + ". Offspring with " +
    c.pheno[target] + " have the genotype " + target + ", which fills " + nT + " of the " + total +
    " boxes. The probability is " + key + ".";
  return mcq(c.intro + " One parent has genotype " + p1 + " and the other has genotype " + p2 +
    ". What is the probability that an offspring will have " + c.pheno[target] + "?",
    key, bxgDistr(key, cands), sol,
    { kind: "blend", p1: p1, p2: p2, pheno: c.pheno, ask: c.pheno[target] });
}, ["Do the Punnett square first. Here the heterozygote does not match either homozygote: it has the in-between or combined phenotype described in the introduction."]);

/* ---------- dihybrid contexts (6.2/6.3) ---------- */

var BXG_DI = [
  { intro: "In pea plants, round seeds (R) are dominant to wrinkled seeds (r), and yellow seeds (Y) are dominant to green seeds (y).",
    noun: "plant", plural: "plants",
    loci: [{ dom: "R", rec: "r", domPheno: "round seeds", recPheno: "wrinkled seeds" },
           { dom: "Y", rec: "y", domPheno: "yellow seeds", recPheno: "green seeds" }] },
  { intro: "In fruit flies, a grey body (E) is dominant to an ebony body (e), and normal wings (V) are dominant to vestigial wings (v).",
    noun: "fly", plural: "flies",
    loci: [{ dom: "E", rec: "e", domPheno: "a grey body", recPheno: "an ebony body" },
           { dom: "V", rec: "v", domPheno: "normal wings", recPheno: "vestigial wings" }] },
  { intro: "In rabbits, black fur (B) is dominant to brown fur (b), and short fur (S) is dominant to long fur (s).",
    noun: "rabbit", plural: "rabbits",
    loci: [{ dom: "B", rec: "b", domPheno: "black fur", recPheno: "brown fur" },
           { dom: "S", rec: "s", domPheno: "short fur", recPheno: "long fur" }] }
];

function bxgDiHetero(c) { return c.loci.map(function (L) { return L.dom + L.rec; }).join(""); }
function bxgDiRec(c) { return c.loci.map(function (L) { return L.rec + L.rec; }).join(""); }

function bxgDiCrossSentence(c, testCross) {
  var het = bxgDiHetero(c);
  if (testCross) return "A " + c.noun + " heterozygous for both genes (" + het + ") is crossed with a " +
    c.noun + " that shows both recessive traits (" + bxgDiRec(c) + ").";
  return "Two " + c.plural + " heterozygous for both genes (" + het + ") are crossed.";
}

function bxgComboPhrase(c, combo) {
  return c.loci.map(function (L, i) { return combo[i] ? L.domPheno : L.recPheno; }).join(" and ");
}

/* ---------- 6.2/6.3 dihybrid: phenotype combination probability ---------- */

E("bio-u2-63-g01", 2, ["6.2", "6.3"], 2, "gen", function () {
  var c = pick(BXG_DI), testCross = pick([false, true]);
  var p1 = bxgDiHetero(c), p2 = testCross ? bxgDiRec(c) : p1;
  var cross = bxgCross(p1, p2), total = cross.total;
  var combo = [pick([true, false]), pick([true, false])];
  var key0 = combo.map(function (d) { return d ? "D" : "R"; }).join("");
  var nT = bxgPhenoCount(cross, key0), key = bxgFrac(nT, total);
  var combos = [["D", "D"], ["D", "R"], ["R", "D"], ["R", "R"]]
    .filter(function (k) { return k.join("") !== key0; });
  var cands = combos.map(function (k) { return [bxgPhenoCount(cross, k.join("")), total]; })
    .concat([[9, 16], [3, 4], [1, 2], [3, 16], [1, 16]]);
  /* Per-locus probabilities for the worked solution. */
  var locText = c.loci.map(function (L, i) {
    var lc = bxgCross(p1.slice(2 * i, 2 * i + 2), p2.slice(2 * i, 2 * i + 2));
    var dN = bxgPhenoCount(lc, "D"), rN = lc.total - dN;
    return "for the " + (i === 0 ? "first" : "second") + " gene, " + p1.slice(2 * i, 2 * i + 2) + " x " +
      p2.slice(2 * i, 2 * i + 2) + " gives " + bxgFrac(dN, lc.total) + " showing " + L.domPheno + " and " +
      bxgFrac(rN, lc.total) + " showing " + L.recPheno;
  });
  var f1 = bxgFrac(combo[0] ? bxgPhenoCount(bxgCross(p1.slice(0, 2), p2.slice(0, 2)), "D") : bxgPhenoCount(bxgCross(p1.slice(0, 2), p2.slice(0, 2)), "R"), 4);
  var f2 = bxgFrac(combo[1] ? bxgPhenoCount(bxgCross(p1.slice(2, 4), p2.slice(2, 4)), "D") : bxgPhenoCount(bxgCross(p1.slice(2, 4), p2.slice(2, 4)), "R"), 4);
  var sol = "Treat the two genes one at a time: " + locText.join("; ") + ". The genes assort independently, " +
    "so the probability of the combination is the product, " + f1 + " x " + f2 + " = " + key +
    ". Counting boxes in the full Punnett square agrees: " + nT + " of the " + total +
    " boxes show " + bxgComboPhrase(c, combo) + ".";
  return mcq(c.intro + " " + bxgDiCrossSentence(c, testCross) +
    " What is the probability that an offspring will have " + bxgComboPhrase(c, combo) + "?",
    key, bxgDistr(key, cands), sol,
    { kind: "di", p1: p1, p2: p2, ask: "phenoCombo", combo: combo });
}, ["The two genes assort independently. Work out the probability for each gene on its own, then multiply the two probabilities."]);

/* ---------- 6.2/6.3 dihybrid: genotype combination probability ---------- */

E("bio-u2-63-g02", 2, ["6.2", "6.3"], 2, "gen", function () {
  var c = pick(BXG_DI);
  var p1 = bxgDiHetero(c), p2 = p1;
  var cross = bxgCross(p1, p2), total = cross.total;
  var tpl = pick(["AABB", "AABb", "AAbb", "AaBB", "AaBb", "Aabb", "aaBB", "aaBb", "aabb"]);
  /* Build the target in the context's own letters, locus by locus:
     an uppercase template letter takes the locus's dominant allele. */
  var target = [0, 1].map(function (li) {
    var pair = tpl.slice(2 * li, 2 * li + 2), L = c.loci[li];
    return pair.split("").map(function (ch) { return ch === ch.toUpperCase() ? L.dom : L.rec; }).join("");
  }).join("");
  var nT = cross.counts[target] || 0, key = bxgFrac(nT, total);
  var cands = [[9, 16], [1, 4], [1, 8], [1, 2], [3, 16], [1, 16], [3, 4]];
  var locParts = [0, 1].map(function (li) {
    var lp1 = p1.slice(2 * li, 2 * li + 2), lp2 = p2.slice(2 * li, 2 * li + 2);
    var lc = bxgCross(lp1, lp2), lt = target.slice(2 * li, 2 * li + 2);
    return "P(" + lt + ") from " + lp1 + " x " + lp2 + " is " + bxgFrac(lc.counts[lt] || 0, lc.total);
  });
  var sol = "Treat the two genes one at a time: " + locParts.join(" and ") +
    ". The genes assort independently, so multiply the two probabilities to get " + key +
    ". The full Punnett square agrees: " + nT + " of the " + total + " boxes hold the genotype " + target + ".";
  return mcq(c.intro + " " + bxgDiCrossSentence(c, false) +
    " What is the probability that an offspring will have the genotype " + target + "?",
    key, bxgDistr(key, cands), sol,
    { kind: "di", p1: p1, p2: p2, ask: "geno", geno: target });
}, ["Treat the genes separately: find the probability of the named genotype at the first gene and at the second gene, then multiply."]);

/* ---------- 6.3 dihybrid: expected phenotypic ratio ---------- */

E("bio-u2-63-g03", 2, ["6.3"], 2, "gen", function () {
  var c = pick(BXG_DI), testCross = pick([false, true]);
  var p1 = bxgDiHetero(c), p2 = testCross ? bxgDiRec(c) : p1;
  var cross = bxgCross(p1, p2);
  var classes = [["D", "D"], ["D", "R"], ["R", "D"], ["R", "R"]].map(function (k) {
    return { key: k.join(""), n: bxgPhenoCount(cross, k.join("")),
      phrase: bxgComboPhrase(c, [k[0] === "D", k[1] === "D"]) };
  }).filter(function (cl) { return cl.n > 0; });
  var g = classes.reduce(function (acc, cl) { return bxgGcd(acc, cl.n); }, 0);
  var ordered = classes.slice().sort(function (a, b) {
    return b.n - a.n || (a.key < b.key ? -1 : 1);
  });
  var ratio = ordered.map(function (cl) { return cl.n / g; }).join(":");
  var others = ["9:3:3:1", "1:1:1:1", "3:1", "1:2:1"].filter(function (r) { return r !== ratio; });
  var sol = "Group the " + cross.total + " boxes of the Punnett square by phenotype: " +
    ordered.map(function (cl) { return cl.n + " show " + cl.phrase; }).join(", ") +
    ". Dividing each count by " + g + " gives the expected phenotypic ratio " + ratio + ".";
  return mcq(c.intro + " " + bxgDiCrossSentence(c, testCross) +
    " The offspring fall into four phenotype groups. What is the expected phenotypic ratio of these groups?",
    ratio, others, sol,
    { kind: "di", p1: p1, p2: p2, ask: "ratio" });
}, ["A two-gene Punnett square has 16 boxes when both parents are heterozygous. Group the boxes by phenotype and count how many fall in each of the four groups."]);

/* ---------- 6.3 test cross: infer the unknown genotype (Level 3) ---------- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The test-cross inference the section teaches: any recessive offspring prove the unknown parent carries the recessive allele, and none prove it homozygous dominant. One deduction on every deal; the offspring counts beyond any-or-none are decoration.
// LEVELBASIS: bio-u2-63-g04=test-cross genotype inference from the offspring phenotypes

E("bio-u2-63-g04", 2, ["6.3"], 2, "gen", function () {
  var t = pick(BXG_MONO);
  var hetCase = pick([true, false]);
  var N = pick([16, 20, 24, 30, 36, 40]);
  var AA = bxgTG(t, "AA"), Aa = bxgTG(t, "Aa"), aa = bxgTG(t, "aa");
  var unknown = hetCase ? Aa : AA;
  var outcome, sol;
  if (hetCase) {
    var k = ri(Math.floor(N * 0.4), Math.ceil(N * 0.6));
    outcome = "Of the " + N + " offspring, " + k + " show " + t.recPheno +
      " and the rest show " + t.domPheno + ".";
    sol = "In a test cross, the homozygous recessive partner can pass on only a recessive allele, so each " +
      "offspring's phenotype reveals which allele the unknown parent contributed. Some offspring show " +
      t.recPheno + ": those offspring received a recessive allele from both parents, so the unknown parent " +
      "must carry a recessive allele. Because the unknown parent itself shows " + t.domPheno + ", its other " +
      "allele is dominant. The unknown parent is " + Aa + " (heterozygous).";
  } else {
    outcome = "All " + N + " offspring show " + t.domPheno + "; none show " + t.recPheno + ".";
    sol = "In a test cross, the homozygous recessive partner can pass on only a recessive allele, so each " +
      "offspring's phenotype reveals which allele the unknown parent contributed. Every one of the " + N +
      " offspring shows the dominant trait, so the unknown parent passed on a dominant allele every time and " +
      "has no recessive allele to give. The unknown parent is " + AA + " (homozygous dominant).";
  }
  var opts = {};
  opts[AA] = AA + " (homozygous dominant)";
  opts[Aa] = Aa + " (heterozygous)";
  opts[aa] = aa + " (homozygous recessive)";
  var key = opts[unknown];
  var distr = [opts[hetCase ? AA : Aa], opts[aa], "It cannot be determined from a test cross"];
  var artA = /^[aeiou]/i.test(t.noun) ? "An" : "A";
  var artLow = /^[aeiou]/i.test(t.noun) ? "an" : "a";
  return mcq(t.intro + " " + artA + " " + t.noun + " showing " + t.domPheno + " is crossed with " + artLow + " " + t.noun +
    " showing " + t.recPheno + ", a test cross. " + outcome +
    " What is the genotype of the parent that shows " + t.domPheno + "?",
    key, distr, sol,
    { kind: "testcross", unknown: unknown });
}, ["The recessive partner can only pass on a recessive allele, so an offspring showing the recessive trait must have received a recessive allele from the unknown parent too."]);

/* ---------- 7.7 Hardy-Weinberg (Unit 3) ---------- */

var BXG_HW = [
  { tpl: "In a large population of meadow plants, {F} of the plants have white flowers. White is the recessive form of the flower-colour trait; purple flowers are dominant." },
  { tpl: "In a population of fruit flies, {F} of the flies have vestigial (very short) wings, a recessive trait. Normal wings are dominant." },
  { tpl: "In a large human population, {F} of people have a recessive genetic condition that appears only in individuals who carry two copies of the recessive allele." },
  { tpl: "In a population of garden snails, {F} of the snails have an unbanded shell, a recessive trait. A banded shell is dominant." }
];
var BXG_Q2 = [0.04, 0.09, 0.16, 0.36, 0.49];

function bxgHwSetup() {
  var c = pick(BXG_HW), q2 = pick(BXG_Q2);
  var q = Math.round(Math.sqrt(q2) * 100) / 100, p = Math.round((1 - q) * 100) / 100;
  var asPct = pick([true, false]);
  var fStr = asPct ? Math.round(q2 * 100) + "%" : fmt(q2, 2);
  return { intro: c.tpl.replace("{F}", fStr), q2: q2, q: q, p: p };
}

E("bio-u3-77-g01", 3, ["7.7"], 2, "gen", function () {
  var s = bxgHwSetup();
  var askP = pick([true, false]);
  var key = fmt(askP ? s.p : s.q, 2);
  var distr = [fmt(askP ? s.q : s.p, 2), fmt(s.q2, 2), fmt(2 * s.p * s.q, 2)];
  var sol = askP
    ? "The recessive phenotype appears only in homozygous recessive (qq) individuals, so q^2 = " + fmt(s.q2, 2) +
      ". Taking the square root gives the recessive allele frequency, q = " + fmt(s.q, 2) +
      ". Allele frequencies add to 1 (p + q = 1), so the dominant allele frequency is p = 1 - " + fmt(s.q, 2) +
      " = " + fmt(s.p, 2) + "."
    : "The recessive phenotype appears only in homozygous recessive (qq) individuals, so q^2 = " + fmt(s.q2, 2) +
      ". The recessive allele frequency is the square root of that value: q = " + fmt(s.q, 2) + ".";
  return mcq(s.intro + " Assuming the population is in Hardy-Weinberg equilibrium, what is the frequency of the " +
    (askP ? "dominant" : "recessive") + " allele in the population?",
    key, distr, sol,
    { kind: "hw", q2: s.q2, ask: askP ? "p" : "q" });
}, ["The recessive phenotype frequency is q^2. Take its square root to get q, then use p + q = 1 if you need p."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The same Hardy-Weinberg chain (square root of the recessive frequency, 1 minus q, then 2pq), with the chain's own intermediate values (q squared, q, p) as the distractors.
// LEVELBASIS: bio-u3-77-g02=Hardy-Weinberg carrier frequency by the taught chain

E("bio-u3-77-g02", 3, ["7.7"], 2, "gen", function () {
  var s = bxgHwSetup();
  var key = fmt(2 * s.p * s.q, 2);
  var distr = [fmt(s.p * s.p, 2), fmt(s.q2, 2), fmt(s.p, 2)];
  var sol = "Start from the recessive phenotype: q^2 = " + fmt(s.q2, 2) + ", so q = " + fmt(s.q, 2) +
    " (the square root). Then p = 1 - q = 1 - " + fmt(s.q, 2) + " = " + fmt(s.p, 2) +
    ". Carriers are heterozygotes, and their frequency is 2pq = 2 x " + fmt(s.p, 2) + " x " + fmt(s.q, 2) +
    " = " + key + ".";
  return mcq(s.intro + " Assuming the population is in Hardy-Weinberg equilibrium, what proportion of the population " +
    "are carriers of the recessive allele, that is, heterozygotes who show the dominant trait but carry the recessive allele?",
    key, distr, sol,
    { kind: "hw", q2: s.q2, ask: "2pq" });
}, ["Carriers are the heterozygotes, with frequency 2pq. Find q from the recessive phenotype frequency first, then p, then combine them."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The same Hardy-Weinberg chain carried one step further, the genotype frequency times the population size.
// LEVELBASIS: bio-u3-77-g03=Hardy-Weinberg genotype counts by the taught chain

E("bio-u3-77-g03", 3, ["7.7"], 2, "gen", function () {
  var s = bxgHwSetup();
  var N = pick([200, 400, 500, 1000, 2000, 5000, 10000]);
  var askAa = pick([true, false]);
  var freq = askAa ? 2 * s.p * s.q : s.p * s.p;
  var keyN = Math.round(freq * N);
  var counts = { AA: Math.round(s.p * s.p * N), Aa: Math.round(2 * s.p * s.q * N), aa: Math.round(s.q2 * N) };
  var cands = [counts.AA, counts.Aa, counts.aa, Math.round(s.q * N), Math.round(s.p * N)]
    .filter(function (n) { return n !== keyN; });
  var distr = [], seen = {};
  cands.forEach(function (n) { if (!seen[n] && distr.length < 3) { seen[n] = 1; distr.push(String(n)); } });
  var askText = askAa
    ? "be carriers (heterozygous, showing the dominant trait but carrying the recessive allele)"
    : "have the homozygous dominant genotype";
  var sol = "First get the allele frequencies. q^2 = " + fmt(s.q2, 2) + ", so q = " + fmt(s.q, 2) +
    " and p = 1 - " + fmt(s.q, 2) + " = " + fmt(s.p, 2) + ". The " +
    (askAa ? "carrier (heterozygote) frequency is 2pq = 2 x " + fmt(s.p, 2) + " x " + fmt(s.q, 2) + " = " + fmt(freq, 2)
           : "homozygous dominant frequency is p^2 = " + fmt(s.p, 2) + "^2 = " + fmt(freq, 2)) +
    ". Multiply by the population size: " + fmt(freq, 2) + " x " + N + " = " + keyN + " individuals.";
  return mcq(s.intro + " The population has " + N + " individuals. Assuming Hardy-Weinberg equilibrium, " +
    "how many of them are expected to " + askText + "?",
    String(keyN), distr, sol,
    { kind: "hw", q2: s.q2, ask: askAa ? "countAa" : "countAA", N: N });
}, ["Find the genotype frequency first (p^2 for homozygous dominant, 2pq for carriers), starting from q^2, then multiply that frequency by the population size."]);
