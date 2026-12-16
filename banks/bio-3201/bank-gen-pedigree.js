// Bimodal registration, November 20, 2026: the two manifests below register
// this file's strippable entries from the Biology selected response
// classification of the same date. The marks manifest carries each
// entry's written marks; the bimodal manifest carries its
// checkability class, a (online-checkable) or b (print/self-check).
// CRMARKS: bio-u2-64-gen-mode=3
// CRMARKS: bio-u2-64-gen-genotype=3
// CRMARKS: bio-u2-64-gen-probability=3
// BIMODAL: bio-u2-64-gen-mode=a
// BIMODAL: bio-u2-64-gen-genotype=a
// BIMODAL: bio-u2-64-gen-probability=a
/* Biology 3201 Unit 2 bank slice: pedigree generator, indicator 6.4.
   One entry per question type: identify the mode of inheritance,
   find a forced genotype, and find a probability for a named couple.
   Every draw builds a fresh family tree and a fresh pedigree diagram
   (squares are males, circles are females, filled symbols are
   affected, labels are Roman-numeral generations numbered left to
   right).

   Source and validation: adapted from the pedigree prototype in the
   Biology 3201 working files (pedigree-prototype/pedigree.js),
   which was validated standalone before being accepted: 2,142
   generated trees and 750 generated questions (250 per type) checked
   by an independently written brute-force consistency checker, zero
   failures. The genetics core below is that prototype, unchanged:
   choose a mode of inheritance, assign founder genotypes, simulate
   Mendelian inheritance down the tree, derive the phenotypes from
   the genotypes, and serve a question only when an exhaustive
   consistency checker proves the keyed answer is the only one the
   drawn phenotypes allow.

   X-linked recessive mode questions keep the prototype's documented
   serving basis. Pure logic cannot separate X-linked recessive from
   autosomal recessive (every X-linked recessive pedigree is also
   consistent with autosomal recessive inheritance), so those
   questions are served only when the tree is consistent with exactly
   those two modes AND shows the textbook X-linked signature: at
   least two affected males, a carrier path through an unaffected
   mother, and no father-to-son transmission. That is the same basis
   the review book's own X-linked pedigree item is keyed on.

   Changes from the prototype, all in the question text layer (the
   genetics, the checker, the tree builder and the SVG renderer are
   untouched):
   - Solutions are rebuilt from the drawn tree: they name the
     individuals and state the deduction (which relative forces which
     allele), instead of shorter generic closers.
   - A genotype question is served only when a concrete deduction of
     that kind exists for its target; otherwise the draw is skipped
     and a new tree is generated. A founder mother whose carrier
     status is settled by a grandchild gets a two-step deduction
     through her carrier daughter.
   - The finished question is passed through the shell's mcq()
     builder, so option order follows the house rule (numeric
     ascending, otherwise alphabetical) like every other entry.

   Serving rule added Nov 26, 2026 (teacher report by R. Reid on a
   probability deal): the prototype checker forced the couple's
   genotypes under the GENERATING mode only, but the student is never
   told the mode, and most drawn trees are consistent with more than
   one mode. A sweep of 2,000 probability deals served under the old
   rule found about 1 in 5 carried an autosomal cross-reading with a
   different keyed answer, and 2 in 3 genotype deals had a different
   genotype forced under another consistent mode. Probability and
   genotype questions are therefore served only when the answer is
   stable across every mode the drawn phenotypes allow: the same
   percentage under every consistent mode (and, between the two
   autosomal modes, the same parental genotypes, so the solution's
   genotype claims hold under either reading), and a genotype target
   forced to the same genotype under every consistent mode.

   Levels: mode identification is Level 3 (weigh the whole tree, rule
   patterns in and out). The forced genotype is Level 3: the prompt
   does not state the mode, so the student must first identify the
   pattern and then run the deduction through the target's
   relatives, the same demand as the book's own genotype item
   (bio-u2-64-q03, tagged Level 3). Probability is Level 3: both
   parents' genotypes must be forced from the tree before the
   Punnett square can even be set up.

   Wiring: assemble-bank.py currently lists bank-u1.js, bank-u2.js
   and bank-u3.js for bio-3201; add "bank-gen-pedigree.js" to that
   list (after bank-u2.js) to include this slice in the assembled
   bank. PED64 is the only global this file adds. */

var PED64 = (function () {
"use strict";

/* ---------------- seeded RNG (mulberry32) ---------------- */
function RNG(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------------- genetics model ----------------
   Autosomal genotypes are allele pairs over {A, a} stored sorted, so
   "AA", "Aa", "aa". For X-linked, females are pairs over {A, a} read as
   X^A X^A, X^A X^a, X^a X^a, and males are single letters read as
   X^A Y / X^a Y. Phenotype: AD affected iff at least one A (A is the
   disease allele); AR affected iff aa; XLR affected iff female aa or
   male a. */
var MODES = {
  AD:  { label: "Autosomal dominant",  kind: "auto" },
  AR:  { label: "Autosomal recessive", kind: "auto" },
  XLR: { label: "X-linked recessive",  kind: "x" }
};
var MODE_KEYS = ["AD", "AR", "XLR"];

function genotypeDomain(mode, sex) {
  if (MODES[mode].kind === "auto") return ["AA", "Aa", "aa"];
  return sex === "M" ? ["A", "a"] : ["AA", "Aa", "aa"];
}
function phenotypeOf(mode, sex, g) {
  if (mode === "AD") return g.indexOf("A") >= 0;
  if (mode === "AR") return g === "aa";
  /* XLR */
  if (sex === "M") return g === "a";
  return g === "aa";
}
function genotypeText(mode, sex, g) {
  if (MODES[mode].kind === "auto") return g;
  if (sex === "M") return g === "A" ? "X\u1D2C Y" : "X\u1D43 Y";
  if (g === "AA") return "X\u1D2C X\u1D2C";
  if (g === "Aa") return "X\u1D2C X\u1D43";
  return "X\u1D43 X\u1D43";
}
function gametes(mode, sex, g) {
  if (MODES[mode].kind === "x" && sex === "M") return [g]; /* his only X */
  return [g.charAt(0), g.charAt(1)];
}
function childGenotype(mode, father, mother, childSex, rnd) {
  var fg = gametes(mode, "M", father), mg = gametes(mode, "F", mother);
  var fa = fg[Math.floor(rnd() * fg.length)];
  var ma = mg[Math.floor(rnd() * mg.length)];
  if (MODES[mode].kind === "x") {
    if (childSex === "M") return ma;            /* son gets mother's X */
    var pair = [fa, ma].sort().join("");        /* daughter: X from each */
    return pair === "aA" ? "Aa" : pair;
  }
  var p = [fa, ma].sort().join("");
  return p === "aA" ? "Aa" : p;
}
function punnett(mode, father, mother) {
  /* All equally likely child genotypes: list of {sex, g}. */
  var out = [], fg = gametes(mode, "M", father), mg = gametes(mode, "F", mother), i, j;
  for (i = 0; i < fg.length; i++) for (j = 0; j < mg.length; j++) {
    ["M", "F"].forEach(function (sex) {
      var fa = fg[i], ma = mg[j], g;
      if (MODES[mode].kind === "x") {
        if (sex === "M") g = ma;
        else { var pr = [fa, ma].sort().join(""); g = pr === "aA" ? "Aa" : pr; }
      } else { var p2 = [fa, ma].sort().join(""); g = p2 === "aA" ? "Aa" : p2; }
      out.push({ sex: sex, g: g });
    });
  }
  return out;
}

/* ---------------- tree generation ----------------
   One founder couple (generation I), their children (II), some of whom
   have partners and children (III). Partners marry in as founders. */
var nextId = 1;
function person(sex, gen, father, mother) {
  return { id: nextId++, sex: sex, gen: gen, father: father, mother: mother,
           partner: null, genotype: null, affected: false, label: "" };
}
function founderGenotype(mode, sex, rnd, wantCarrierRich) {
  var r = rnd();
  if (mode === "AD")  return r < 0.30 ? "Aa" : "aa";      /* A = disease allele */
  if (mode === "AR")  return r < (wantCarrierRich ? 0.55 : 0.35) ? "Aa" : (r < 0.62 ? "aa" : "AA");
  /* XLR */
  if (sex === "M") return r < 0.25 ? "a" : "A";
  return r < 0.45 ? "Aa" : (r < 0.52 ? "aa" : "AA");
}
function generateTree(mode, rnd) {
  nextId = 1;
  var people = [], byId = {};
  function add(p) { people.push(p); byId[p.id] = p; return p; }
  var f = add(person("M", 0, null, null)), m = add(person("F", 0, null, null));
  f.partner = m.id; m.partner = f.id;
  f.genotype = founderGenotype(mode, "M", rnd, true);
  m.genotype = founderGenotype(mode, "F", rnd, true);
  var couples = [{ a: f, b: m }];
  function kids(couple, n, gen) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var sex = rnd() < 0.5 ? "M" : "F";
      var dad = couple.a.sex === "M" ? couple.a : couple.b;
      var mom = couple.a.sex === "F" ? couple.a : couple.b;
      var c = add(person(sex, gen, dad.id, mom.id));
      c.genotype = childGenotype(mode, dad.genotype, mom.genotype, sex, rnd);
      out.push(c);
    }
    return out;
  }
  var genII = kids(couples[0], 2 + Math.floor(rnd() * 3), 1);   /* 2-4 children */
  var shuffled = genII.slice();
  for (var i = shuffled.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = shuffled[i]; shuffled[i] = shuffled[j]; shuffled[j] = t; }
  var nFam = genII.length === 2 ? 2 : (rnd() < 0.6 ? 2 : 1);
  for (var k = 0; k < nFam && k < shuffled.length; k++) {
    var blood = shuffled[k];
    var partner = add(person(blood.sex === "M" ? "F" : "M", 1, null, null));
    partner.genotype = founderGenotype(mode, partner.sex, rnd, false);
    blood.partner = partner.id; partner.partner = blood.id;
    var couple = { a: blood, b: partner };
    couples.push(couple);
    kids(couple, 2 + Math.floor(rnd() * 2), 2);                  /* 2-3 children */
  }
  people.forEach(function (p) { p.affected = phenotypeOf(mode, p.sex, p.genotype); });
  return { people: people, byId: byId, couples: couples };
}
function treeQuality(t) {
  var aff = t.people.filter(function (p) { return p.affected; }).length;
  if (t.people.length < 9) return false;
  if (aff < 1 || aff > Math.ceil(t.people.length * 0.45)) return false;
  return true;
}

/* ---------------- consistency checker ----------------
   Enumerates genotype assignments consistent with the observed
   phenotypes and Mendelian inheritance under a candidate mode, by
   backtracking in parent-before-child order. Returns, per person, the
   set of genotypes they take in any consistent assignment, or null if
   the mode admits no assignment at all. Y-linked is checked by its
   own rule (affected males only, and every son of an affected male
   affected; an affected male's father must be affected). */
function consistentGenotypes(people, byId, mode) {
  if (mode === "YL") {
    for (var i = 0; i < people.length; i++) {
      var p = people[i];
      if (p.affected && p.sex !== "M") return null;
      if (p.affected && p.father != null && !byId[p.father].affected) return null;
      if (!p.affected && p.sex === "M" && p.father != null && byId[p.father].affected) return null;
    }
    var any = {}; people.forEach(function (q) { any[q.id] = new Set(["-"]); });
    return any;
  }
  var order = people.slice().sort(function (a, b) { return a.gen - b.gen || a.id - b.id; });
  var possible = {}, solutions = 0, CAP = 4000;
  order.forEach(function (p) { possible[p.id] = new Set(); });
  var assign = {};
  function childOK(child, g) {
    var dad = byId[child.father], mom = byId[child.mother];
    if (!(dad.id in assign) || !(mom.id in assign)) return true; /* checked later */
    var combos = punnett(mode, assign[dad.id], assign[mom.id]);
    return combos.some(function (c) { return c.sex === child.sex && c.g === g; });
  }
  function parentsOK(p, g) {
    if (p.father == null) return true;
    var dad = byId[p.father], mom = byId[p.mother];
    if (!(dad.id in assign) || !(mom.id in assign)) return true;
    var combos = punnett(mode, assign[dad.id], assign[mom.id]);
    return combos.some(function (c) { return c.sex === p.sex && c.g === g; });
  }
  function bt(idx) {
    if (solutions >= CAP) return;
    if (idx === order.length) {
      solutions++;
      order.forEach(function (p) { possible[p.id].add(assign[p.id]); });
      return;
    }
    var p = order[idx];
    var dom = genotypeDomain(mode, p.sex).filter(function (g) {
      return phenotypeOf(mode, p.sex, g) === p.affected;
    });
    for (var i = 0; i < dom.length; i++) {
      var g = dom[i];
      if (!parentsOK(p, g)) continue;
      assign[p.id] = g;
      /* children already assigned (none: parents come first), so only
         this person's own parent constraint matters here. */
      bt(idx + 1);
      delete assign[p.id];
      if (solutions >= CAP) return;
    }
  }
  bt(0);
  if (solutions === 0) return null;
  return possible;
}
function consistentModes(t) {
  var out = [];
  ["AD", "AR", "XLR", "YL"].forEach(function (mode) {
    if (consistentGenotypes(t.people, t.byId, mode)) out.push(mode);
  });
  return out;
}

/* ---------------- layout and SVG rendering ----------------
   Tidy layout: a mating unit is as wide as its children's units or
   two slots, whichever is wider; partners sit side by side centred
   over their children. Labels are Roman generation numerals, numbered
   left to right within a generation. */
var ROMAN = ["I", "II", "III", "IV"];
function layout(t) {
  var byId = t.byId;
  /* children map per couple key */
  function childrenOf(a, b) {
    return t.people.filter(function (p) {
      return (p.father === a.id && p.mother === b.id) || (p.father === b.id && p.mother === a.id);
    }).sort(function (x, y) { return x.id - y.id; });
  }
  var widthMemo = {};
  function unitWidth(p) {                     /* p is the blood parent */
    if (widthMemo[p.id] != null) return widthMemo[p.id];
    var w = 1;
    if (p.partner != null) {
      var kids = childrenOf(p, byId[p.partner]);
      if (kids.length) {
        var sum = 0;
        kids.forEach(function (c) { sum += unitWidth(c); });
        w = Math.max(2, sum);
      } else w = 2;
    }
    widthMemo[p.id] = w; return w;
  }
  var pos = {};                               /* id -> slot x */
  function place(p, left) {                   /* p heads a unit at slot left */
    var w = unitWidth(p);
    if (p.partner == null) { pos[p.id] = left; return; }
    var partner = byId[p.partner], kids = childrenOf(p, partner);
    if (!kids.length) { pos[p.id] = left; pos[partner.id] = left + 1; return; }
    var sum = 0; kids.forEach(function (c) { sum += unitWidth(c); });
    var coupleLeft = left + Math.max(0, (sum - 2) / 2);
    /* blood parent keeps the side matching birth order position: put
       the blood parent on the left for fathers, right for mothers is
       not standard; standard is male left, female right. */
    var dad = p.sex === "M" ? p : partner, mom = p.sex === "M" ? partner : p;
    pos[dad.id] = coupleLeft; pos[mom.id] = coupleLeft + 1;
    var cx = left;
    kids.forEach(function (c) { place(c, cx); cx += unitWidth(c); });
  }
  var founders = t.people.filter(function (p) { return p.gen === 0; });
  var root = founders[0];
  place(root, 0);
  /* labels: sort each generation by x */
  var gens = {};
  t.people.forEach(function (p) { (gens[p.gen] = gens[p.gen] || []).push(p); });
  Object.keys(gens).forEach(function (g) {
    gens[g].sort(function (a, b) { return pos[a.id] - pos[b.id]; });
    gens[g].forEach(function (p, i) { p.label = ROMAN[g] + "-" + (i + 1); });
  });
  return pos;
}
function renderSVG(t, opts) {
  opts = opts || {};
  var pos = layout(t), byId = t.byId;
  var SLOT = 46, SYM = 26, ROWH = 92, TOP = 26, LEFT = 30;
  var maxSlot = 0;
  t.people.forEach(function (p) { if (pos[p.id] > maxSlot) maxSlot = pos[p.id]; });
  var W = LEFT * 2 + (maxSlot + 1) * SLOT, H = TOP * 2 + 3 * ROWH;
  function cx(p) { return LEFT + pos[p.id] * SLOT + SLOT / 2; }
  function cy(p) { return TOP + p.gen * ROWH + SYM / 2; }
  var s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="' + W + '" height="' + H + '" role="img" aria-label="Pedigree chart">'];
  s.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#ffffff"/>');
  /* mating and descent lines first */
  var drawnCouples = {};
  t.people.forEach(function (p) {
    if (p.partner == null) return;
    var key = Math.min(p.id, p.partner) + "-" + Math.max(p.id, p.partner);
    if (drawnCouples[key]) return; drawnCouples[key] = 1;
    var a = p, b = byId[p.partner], y = cy(a);
    s.push('<line x1="' + cx(a) + '" y1="' + y + '" x2="' + cx(b) + '" y2="' + y + '" stroke="#222" stroke-width="2"/>');
    var kids = t.people.filter(function (c) {
      return (c.father === a.id && c.mother === b.id) || (c.father === b.id && c.mother === a.id);
    });
    if (!kids.length) return;
    var midX = (cx(a) + cx(b)) / 2, kidY = cy(kids[0]);
    var xs = kids.map(function (c) { return cx(c); });
    var sibY = y + ROWH / 2;
    s.push('<line x1="' + midX + '" y1="' + y + '" x2="' + midX + '" y2="' + sibY + '" stroke="#222" stroke-width="2"/>');
    s.push('<line x1="' + Math.min.apply(null, xs.concat([midX])) + '" y1="' + sibY + '" x2="' + Math.max.apply(null, xs.concat([midX])) + '" y2="' + sibY + '" stroke="#222" stroke-width="2"/>');
    kids.forEach(function (c) {
      s.push('<line x1="' + cx(c) + '" y1="' + sibY + '" x2="' + cx(c) + '" y2="' + (kidY - SYM / 2) + '" stroke="#222" stroke-width="2"/>');
    });
  });
  /* symbols */
  t.people.forEach(function (p) {
    var x = cx(p), y = cy(p), fill = p.affected ? "#1f4e79" : "#ffffff";
    if (p.sex === "M") {
      s.push('<rect x="' + (x - SYM / 2) + '" y="' + (y - SYM / 2) + '" width="' + SYM + '" height="' + SYM + '" fill="' + fill + '" stroke="#222" stroke-width="2"/>');
    } else {
      s.push('<circle cx="' + x + '" cy="' + y + '" r="' + (SYM / 2) + '" fill="' + fill + '" stroke="#222" stroke-width="2"/>');
    }
    if (opts.carrierDots && p.sex === "F" && !p.affected && p.genotype === "Aa" && MODES[opts.mode].kind === "x") {
      s.push('<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#222"/>');
    }
    s.push('<text x="' + x + '" y="' + (y + SYM / 2 + 16) + '" font-family="Arial, sans-serif" font-size="12" text-anchor="middle" fill="#222">' + p.label + "</text>");
  });
  s.push("</svg>");
  return s.join("");
}

/* ---------------- question builders ---------------- */
function orderOptions(opts) {
  var numeric = opts.every(function (o) { return /^-?[\d.]+%$/.test(o.t); });
  var arr = opts.slice();
  arr.sort(function (a, b) {
    if (numeric) return parseFloat(a.t) - parseFloat(b.t);
    return a.t < b.t ? -1 : a.t > b.t ? 1 : 0;
  });
  return arr;
}
function toMCQ(prompt, correct, distractors, solution, figure) {
  var seen = {}, opts = [{ t: correct, ok: true }];
  distractors.forEach(function (d) {
    if (d !== correct && !seen[d]) { seen[d] = 1; opts.push({ t: d, ok: false }); }
  });
  var ordered = orderOptions(opts);
  return { prompt: prompt, type: "mc",
           options: ordered.map(function (o) { return o.t; }),
           correct: ordered.findIndex(function (o) { return o.ok; }),
           solution: solution, figure: figure };
}
function pedKids(t, p) {
  return t.people.filter(function (c) { return c.father === p.id || c.mother === p.id; });
}
function joinLbl(labels) {
  if (labels.length <= 1) return labels.join("");
  if (labels.length === 2) return labels[0] + " and " + labels[1];
  return labels.slice(0, -1).join(", ") + " and " + labels[labels.length - 1];
}
function xlrExclusion(t) {
  /* Sound local facts that rule out an X-linked reading of the drawn
     phenotypes, each checked against the tree before it is stated. */
  var byId = t.byId, i, c;
  for (i = 0; i < t.people.length; i++) {
    c = t.people[i];
    if (c.affected && c.sex === "F" && c.father != null && !byId[c.father].affected) {
      return "It is not X-linked either: " + c.label + " is an affected female, and a daughter receives one X chromosome from her father. Her father " + byId[c.father].label + " is unaffected, so the X he passed on carries the normal allele, and she could not be affected under an X-linked pattern.";
    }
  }
  for (i = 0; i < t.people.length; i++) {
    c = t.people[i];
    if (!c.affected && c.sex === "M" && c.mother != null && byId[c.mother].affected) {
      return "It is not X-linked either: " + c.label + " is an unaffected male whose mother " + byId[c.mother].label + " is affected. A son receives his X chromosome from his mother, so under an X-linked pattern he would have received the affected X and shown the trait himself.";
    }
  }
  for (i = 0; i < t.people.length; i++) {
    c = t.people[i];
    if (!c.affected && c.father != null && byId[c.father].affected && byId[c.mother].affected) {
      return "It is not X-linked either: " + byId[c.father].label + " and " + byId[c.mother].label + " are both affected, yet their child " + c.label + " is unaffected. Under an X-linked pattern an affected mother passes the allele to every child and an affected father passes it to every daughter, so no child of theirs could be unaffected.";
    }
  }
  return null;
}
function autosomalNote(t) {
  var f = null, m = null, i;
  for (i = 0; i < t.people.length; i++) {
    if (!t.people[i].affected) continue;
    if (t.people[i].sex === "F" && !f) f = t.people[i];
    if (t.people[i].sex === "M" && !m) m = t.people[i];
  }
  if (f && m) return "Affected individuals include females as well as males (" + f.label + " and " + m.label + " are both affected), which fits a gene carried on an autosome rather than a sex chromosome.";
  if (f) return "Affected individuals include a female (" + f.label + "), which fits a gene carried on an autosome rather than a sex chromosome.";
  return "The pattern fits a gene carried on an autosome rather than a sex chromosome.";
}
function modeClue(t, mode) {
  /* Solution text for the mode question, rebuilt for the review app:
     every fact stated is read off the drawn tree (named individuals
     and the deduction they force), never generic filler. The caller
     appends the pattern name. */
  var byId = t.byId, i, c, p;
  if (mode === "AR") {
    for (i = 0; i < t.people.length; i++) {
      c = t.people[i];
      if (c.affected && c.father != null && !byId[c.father].affected && !byId[c.mother].affected) {
        var excl = xlrExclusion(t);
        return byId[c.father].label + " and " + byId[c.mother].label + " are both unaffected, yet their child " + c.label + " is affected. A dominant trait cannot appear from two unaffected parents, because anyone carrying a dominant allele would show it, so the trait must be recessive, with both parents as carriers who each passed the recessive allele to " + c.label + ". " + (excl || autosomalNote(t));
      }
    }
    return "Two unaffected parents have an affected child, so the trait must be recessive, and affected individuals of both sexes point to an autosome.";
  }
  if (mode === "AD") {
    var txt = null;
    for (i = 0; i < t.people.length; i++) {
      c = t.people[i];
      if (!c.affected && c.father != null && byId[c.father].affected && byId[c.mother].affected) {
        txt = byId[c.father].label + " and " + byId[c.mother].label + " are both affected, yet their child " + c.label + " is unaffected. If the trait were recessive, two affected parents (aa and aa) could only have affected children, so the trait cannot be recessive: " + c.label + " received the recessive allele from both parents, which means each affected parent carries one copy of it.";
        break;
      }
    }
    if (!txt) {
      for (i = 0; i < t.people.length; i++) {
        c = t.people[i];
        if (c.affected && c.father != null && (byId[c.father].affected || byId[c.mother].affected)) {
          p = byId[c.father].affected ? byId[c.father] : byId[c.mother];
          txt = c.label + " is affected, as is " + (p.sex === "M" ? "his father " : "her mother ") + p.label + ", and throughout the pedigree the trait passes directly from affected parents to their children.";
          break;
        }
      }
    }
    if (!txt) txt = "Every affected individual in the pedigree has an affected parent, and affected parents pass the trait to about half of their children.";
    var f = null;
    for (i = 0; i < t.people.length; i++) if (t.people[i].affected && t.people[i].sex === "F") { f = t.people[i]; break; }
    if (f) txt += " Affected females such as " + f.label + " rule out Y-linked inheritance, because females have no Y chromosome.";
    var everyGen = [0, 1, 2].every(function (g) {
      return t.people.some(function (q) { return q.gen === g && q.affected; });
    });
    if (everyGen) txt += " The trait appears in every generation.";
    return txt;
  }
  /* XLR: served on the textbook signature (see xlrSignature): at
     least two affected males, a carrier path through an unaffected
     mother, and no father-to-son transmission. Each fact below is
     verified against the drawn tree before it is stated. */
  var affM = t.people.filter(function (q) { return q.affected && q.sex === "M"; });
  var affF = t.people.filter(function (q) { return q.affected && q.sex === "F"; });
  if (!affM.length) return "The trait passes through unaffected carrier females to their children and never from a father to a son.";
  var verb = affM.length === 1 ? " is" : " are";
  var out;
  if (!affF.length) {
    out = "Every affected individual in the pedigree is male: " + joinLbl(affM.map(function (q) { return q.label; })) + verb + " affected.";
  } else {
    out = "The affected individuals are almost all male: " + joinLbl(affM.map(function (q) { return q.label; })) + verb + " affected, with a single affected female, " + affF[0].label + ".";
    if (affF[0].father != null && byId[affF[0].father].affected) {
      out += " " + affF[0].label + " is the daughter of an affected father, " + byId[affF[0].father].label + ", as this pattern requires: she received his only X chromosome.";
    }
  }
  for (i = 0; i < t.people.length; i++) {
    p = t.people[i];
    if (p.affected && p.sex === "M" && p.mother != null && !byId[p.mother].affected) {
      out += " " + p.label + " is affected even though his mother " + byId[p.mother].label + " is not: a son receives his X chromosome from his mother, so she must be an unaffected carrier who passed the affected X on to him.";
      break;
    }
  }
  var fts = t.people.some(function (q) {
    return q.affected && q.sex === "M" && q.father != null && byId[q.father].affected;
  });
  if (!fts) out += " No affected father passes the trait to a son, which fits: a father gives his sons a Y chromosome, never an X.";
  return out;
}
function genotypeSolution(t, mode, target, possible) {
  /* Worked solution for the genotype question: the mode, the range
     the target's own phenotype allows, then the one relative whose
     phenotype settles which allele the target must carry. Returns
     null when no concrete deduction of that kind exists for this
     target, and the caller then does not serve the question: a
     generated question never ships with a generic solution. */
  var byId = t.byId, p = target.person, g = target.genotype;
  var kids = pedKids(t, p);
  var dad = p.father != null ? byId[p.father] : null;
  var mom = p.mother != null ? byId[p.mother] : null;
  var gText = genotypeText(mode, p.sex, g);
  var open = "The pedigree shows " + MODES[mode].label.toLowerCase() + " inheritance. ";
  if (mode === "AR") open += p.label + " is unaffected, so the genotype is either AA or Aa. ";
  else if (mode === "AD") open += p.label + " is affected, so the genotype is either AA or Aa. ";
  else open += p.label + " is unaffected, so the genotype is either " + genotypeText(mode, "F", "AA") + " or " + genotypeText(mode, "F", "Aa") + ". ";
  var step = null, i, c;
  if (mode === "AR" || mode === "XLR") {
    for (i = 0; i < kids.length; i++) {
      c = kids[i];
      if (!c.affected) continue;
      if (mode === "AR") step = c.label + " is affected (aa), so " + c.label + " received an a allele from each parent, including one from " + p.label + ". That settles it: " + p.label + " carries an a allele.";
      else if (c.sex === "M") step = c.label + " is an affected son (" + genotypeText(mode, "M", "a") + "). A son receives his X chromosome from his mother, so " + p.label + " must carry the affected X.";
      else step = c.label + " is an affected daughter (" + genotypeText(mode, "F", "aa") + "), so she received an affected X from each parent, including one from her mother " + p.label + ".";
      break;
    }
  }
  if (!step && mode === "AD") {
    for (i = 0; i < kids.length; i++) {
      c = kids[i];
      if (c.affected) continue;
      step = c.label + " is unaffected, and under a dominant pattern an unaffected individual is aa, so " + c.label + " received an a allele from each parent, including one from " + p.label + ". So " + p.label + " carries an a allele even though the dominant allele is the one that shows.";
      break;
    }
  }
  if (!step && (mode === "AR" || mode === "XLR")) {
    if (dad && dad.affected) {
      if (mode === "AR") step = p.label + "'s father " + dad.label + " is affected (aa), so " + p.label + " received an a allele from him.";
      else step = p.label + "'s father " + dad.label + " is affected (" + genotypeText(mode, "M", "a") + "). A daughter receives her father's only X chromosome, so " + p.label + " received the affected X from him.";
    } else if (mom && mom.affected) {
      if (mode === "AR") step = p.label + "'s mother " + mom.label + " is affected (aa), so " + p.label + " received an a allele from her.";
      else step = p.label + "'s mother " + mom.label + " is affected (" + genotypeText(mode, "F", "aa") + "), so every X chromosome she passes on carries the allele, and " + p.label + " received one of them.";
    }
  }
  if (!step && mode === "AD") {
    var up = (dad && !dad.affected) ? dad : (mom && !mom.affected) ? mom : null;
    var op = up === dad ? mom : dad;
    if (up) step = p.label + "'s " + (up.sex === "M" ? "father " : "mother ") + up.label + " is unaffected (aa), so the only allele " + up.label + " could pass on is a. " + p.label + " is affected, so the allele from " + (op ? op.label : "the other parent") + " must be A.";
  }
  if (!step && mode === "XLR") {
    for (i = 0; i < kids.length; i++) {
      var d = kids[i];
      if (d.sex !== "F") continue;
      var dset = Array.from(possible[d.id]);
      if (dset.length !== 1 || dset[0] !== "Aa") continue;
      var dk = pedKids(t, d), gc = null, j;
      for (j = 0; j < dk.length; j++) if (dk[j].affected) { gc = dk[j]; break; }
      var df = d.father != null ? byId[d.father] : null;
      if (gc && df && !df.affected) {
        step = "Her daughter " + d.label + " must be a carrier too: " + d.label + "'s " + (gc.sex === "M" ? "son " : "daughter ") + gc.label + " is affected, so " + d.label + " carries the affected X. But " + d.label + "'s father " + df.label + " is an unaffected male (" + genotypeText(mode, "M", "A") + "), so that X cannot have come from him. It came from " + d.label + "'s mother, " + p.label + ".";
        break;
      }
    }
  }
  if (!step) return null;
  return open + step + " So " + p.label + "'s genotype is forced: <b>" + gText + "</b>.";
}
function probBreakdown(mode, dadG, momG) {
  var kids = punnett(mode, dadG, momG), counts = {}, order = [];
  kids.forEach(function (k) {
    var key = MODES[mode].kind === "x" ? (k.sex + "|" + k.g) : k.g;
    if (!(key in counts)) { counts[key] = 0; order.push({ sex: k.sex, g: k.g }); }
    counts[key]++;
  });
  var per4 = kids.length / 4;
  if (MODES[mode].kind === "x") {
    var rank = { AA: 0, Aa: 1, aa: 2, A: 0, a: 1 };
    order.sort(function (a, b) {
      var sa = a.sex === "M" ? 0 : 1, sb = b.sex === "M" ? 0 : 1;
      return sa - sb || rank[a.g] - rank[b.g];
    });
  }
  var parts = order.map(function (o) {
    var n = counts[(MODES[mode].kind === "x" ? (o.sex + "|" + o.g) : o.g)] / per4;
    var num = String(Math.round(n));
    if (MODES[mode].kind === "x") {
      var who = o.sex === "M" ? (n === 1 ? "son" : "sons") : (n === 1 ? "daughter" : "daughters");
      var tag = phenotypeOf(mode, o.sex, o.g) ? ", affected" : (o.g === "Aa" ? (n === 1 ? ", a carrier" : ", carriers") : "");
      return num + " " + who + " " + genotypeText(mode, o.sex, o.g) + tag;
    }
    var tagA = phenotypeOf(mode, "M", o.g) ? ", affected" : (o.g === "Aa" ? (n === 1 ? ", an unaffected carrier" : ", unaffected carriers") : ", unaffected");
    return num + " " + o.g + tagA;
  });
  return "Out of every 4 children, the Punnett square gives " + joinLbl(parts) + ".";
}
function probabilitySolution(t, mode, pa) {
  var txt = "The pedigree forces both parents' genotypes: " + pa.dad.label + " is " + genotypeText(mode, "M", pa.dadG) + " and " + pa.mom.label + " is " + genotypeText(mode, "F", pa.momG) + ". ";
  var kids = t.people.filter(function (c) {
    return (c.father === pa.dad.id && c.mother === pa.mom.id) || (c.father === pa.mom.id && c.mother === pa.dad.id);
  });
  var aff = kids.filter(function (c) { return c.affected; });
  if (aff.length && mode === "AR" && pa.dadG === "Aa" && pa.momG === "Aa") {
    txt += "Their child " + aff[0].label + " is affected (aa), which is how the pedigree settles it: each parent must carry an a allele to have passed one on. ";
  } else if (aff.length && mode === "XLR" && pa.momG === "Aa") {
    var c0 = aff[0];
    if (c0.sex === "M") txt += "Their son " + c0.label + " is affected, which is how the pedigree settles " + pa.mom.label + "'s genotype: a son's X comes from his mother, so she must carry the affected X. ";
    else txt += "Their daughter " + c0.label + " is affected (" + genotypeText(mode, "F", "aa") + "), so she received an affected X from each parent. ";
  }
  txt += probBreakdown(mode, pa.dadG, pa.momG) + " ";
  txt += "The outcome asked for (" + pa.ask.text.replace(/^have /, "") + ") covers " + (pa.ask.pct / 25) + " of those 4, so the probability is <b>" + pa.ask.pct + "%</b>.";
  return txt;
}

function xlrSignature(t) {
  /* The textbook signature that separates X-linked recessive from
     autosomal recessive in practice (the two are not separable by
     pure logic: every X-linked recessive pedigree is also consistent
     with autosomal recessive inheritance). Required: at least two
     affected males, no father-to-son transmission, at least one
     affected male with an unaffected mother in the tree (the carrier
     path made visible), and no affected female whose father is in
     the tree and unaffected. The review book's own X-linked item
     (its question 49) is keyed on exactly this kind of evidence. */
  var byId = t.byId, affM = 0, carrierPath = false, i, p;
  for (i = 0; i < t.people.length; i++) {
    p = t.people[i];
    if (!p.affected) continue;
    if (p.sex === "M") {
      affM++;
      if (p.father != null && byId[p.father].affected) return false;
      if (p.mother != null && !byId[p.mother].affected) carrierPath = true;
    } else {
      if (p.father != null && !byId[p.father].affected) return false;
    }
  }
  return affM >= 2 && carrierPath;
}
function servable(t, mode) {
  var possible = consistentGenotypes(t.people, t.byId, mode);
  if (!possible) return null;
  var out = { possible: possible, genotypeTargets: [], probabilityCouples: [] };
  /* Mode servability: logically unique across the four candidate
     modes, or the X-linked recessive signature case (consistent with
     AR and XLR only, with the textbook X-linked signature present). */
  var modes = consistentModes(t);
  out.modeUnique = modes.length === 1;
  out.modeServable = out.modeUnique ||
    (mode === "XLR" && modes.length === 2 && modes.indexOf("AR") >= 0 &&
     modes.indexOf("XLR") >= 0 && xlrSignature(t));
  /* genotype targets: forced, and not simply read off the phenotype.
     Restricted to three-genotype domains (autosomal, or X-linked
     females) so the option set is AA / Aa / aa plus "cannot tell". */
  t.people.forEach(function (p) {
    if (MODES[mode].kind === "x" && p.sex === "M") return;
    var set = Array.from(possible[p.id]);
    if (set.length !== 1) return;
    var g = set[0];
    var trivial = (mode === "AD" && !p.affected) || (mode === "AR" && p.affected) ||
                  (mode === "XLR" && p.affected);
    if (!trivial) out.genotypeTargets.push({ person: p, genotype: g });
  });
  /* probability couples: both partners forced */
  t.couples.forEach(function (c) {
    var ga = Array.from(possible[c.a.id]), gb = Array.from(possible[c.b.id]);
    if (ga.length === 1 && gb.length === 1) {
      out.probabilityCouples.push({ a: c.a, b: c.b, ga: ga[0], gb: gb[0] });
    }
  });
  return out;
}
function probabilityAsk(mode, couple, rnd) {
  var dad = couple.a.sex === "M" ? couple.a : couple.b;
  var mom = couple.a.sex === "M" ? couple.b : couple.a;
  var dadG = couple.a.sex === "M" ? couple.ga : couple.gb;
  var momG = couple.a.sex === "M" ? couple.gb : couple.ga;
  var kids = punnett(mode, dadG, momG);
  function frac(pred) {
    var n = kids.filter(pred).length;
    return Math.round(100 * n / kids.length);
  }
  var asks = [];
  if (mode === "AR") {
    asks.push({ kind: "child-aff", text: "have a child who is affected", pct: frac(function (k) { return phenotypeOf(mode, k.sex, k.g); }) });
    asks.push({ kind: "child-car", text: "have a child who is a carrier", pct: frac(function (k) { return k.g === "Aa"; }) });
  } else if (mode === "AD") {
    asks.push({ kind: "child-aff", text: "have a child who is affected", pct: frac(function (k) { return phenotypeOf(mode, k.sex, k.g); }) });
  } else {
    asks.push({ kind: "son-aff", text: "have a son who is affected", pct: frac(function (k) { return k.sex === "M" && phenotypeOf(mode, k.sex, k.g); }) });
    asks.push({ kind: "dau-car", text: "have a daughter who is a carrier", pct: frac(function (k) { return k.sex === "F" && k.g === "Aa"; }) });
    asks.push({ kind: "dau-aff", text: "have a daughter who is affected", pct: frac(function (k) { return k.sex === "F" && phenotypeOf(mode, k.sex, k.g); }) });
  }
  var ask = asks[Math.floor(rnd() * asks.length)];
  return { dad: dad, mom: mom, dadG: dadG, momG: momG, ask: ask };
}
function consistentCouplePairs(people, byId, mode, aId, bId) {
  /* Joint enumeration, mirroring consistentGenotypes' backtracking:
     the genotype pairs the two named people take together in any
     assignment consistent with the drawn phenotypes under this mode. */
  var order = people.slice().sort(function (a, b) { return a.gen - b.gen || a.id - b.id; });
  var assign = {}, pairs = {}, solutions = 0, CAP = 4000;
  function parentsOK(p, g) {
    if (p.father == null) return true;
    var dad = byId[p.father], mom = byId[p.mother];
    if (!(dad.id in assign) || !(mom.id in assign)) return true;
    var combos = punnett(mode, assign[dad.id], assign[mom.id]);
    return combos.some(function (c) { return c.sex === p.sex && c.g === g; });
  }
  function bt(idx) {
    if (solutions >= CAP) return;
    if (idx === order.length) {
      solutions++;
      pairs[assign[aId] + "|" + assign[bId]] = true;
      return;
    }
    var p = order[idx];
    var dom = genotypeDomain(mode, p.sex).filter(function (g) {
      return phenotypeOf(mode, p.sex, g) === p.affected;
    });
    for (var i = 0; i < dom.length; i++) {
      var g = dom[i];
      if (!parentsOK(p, g)) continue;
      assign[p.id] = g;
      bt(idx + 1);
      delete assign[p.id];
      if (solutions >= CAP) return;
    }
  }
  bt(0);
  return Object.keys(pairs);
}
function askPctUnder(mode, dadG, momG, kind) {
  var kids = punnett(mode, dadG, momG), pred;
  if (kind === "child-aff") pred = function (k) { return phenotypeOf(mode, k.sex, k.g); };
  else if (kind === "child-car") pred = function (k) { return k.g === "Aa"; };
  else if (kind === "son-aff") pred = function (k) { return k.sex === "M" && phenotypeOf(mode, k.sex, k.g); };
  else if (kind === "dau-car") pred = function (k) { return k.sex === "F" && k.g === "Aa"; };
  else pred = function (k) { return k.sex === "F" && phenotypeOf(mode, k.sex, k.g); };
  var n = kids.filter(pred).length;
  return Math.round(100 * n / kids.length);
}
function probStableAcrossModes(t, mode, pa) {
  /* Nov 26, 2026 serving rule: the keyed percentage must be the only
     one the drawn phenotypes allow, under every consistent mode. A
     Y-linked reading is checked by its own rule (only males affected,
     sons of an affected father all affected, no carriers). Between
     the two autosomal modes the couple's genotypes must also agree,
     so the solution's genotype claims hold under either reading. */
  var modes = consistentModes(t), i, j, m2;
  for (i = 0; i < modes.length; i++) {
    m2 = modes[i];
    if (m2 === mode) continue;
    if (m2 === "YL") {
      var yl = pa.ask.kind === "child-aff" ? (pa.dad.affected ? 50 : 0)
             : pa.ask.kind === "son-aff" ? (pa.dad.affected ? 100 : 0) : 0;
      if (yl !== pa.ask.pct) return false;
      continue;
    }
    var pairs = consistentCouplePairs(t.people, t.byId, m2, pa.dad.id, pa.mom.id);
    for (j = 0; j < pairs.length; j++) {
      var parts = pairs[j].split("|");
      if (askPctUnder(m2, parts[0], parts[1], pa.ask.kind) !== pa.ask.pct) return false;
      if (MODES[mode].kind === "auto" && MODES[m2].kind === "auto" &&
          (parts[0] !== pa.dadG || parts[1] !== pa.momG)) return false;
    }
  }
  return true;
}
function genotypeStableAcrossModes(t, mode, target) {
  /* Nov 26, 2026 serving rule: the target's genotype must be forced
     to the same value under every consistent mode; a tree that also
     fits Y-linked inheritance does not pin an autosomal or X-linked
     genotype at all, so it is not served for this question type. */
  var modes = consistentModes(t), i, m2;
  for (i = 0; i < modes.length; i++) {
    m2 = modes[i];
    if (m2 === mode) continue;
    if (m2 === "YL") return false;
    var poss = consistentGenotypes(t.people, t.byId, m2);
    if (!poss) continue;
    var set = Array.from(poss[target.person.id]);
    if (set.length !== 1 || set[0] !== target.genotype) return false;
  }
  return true;
}
function snap(t) {
  return t.people.map(function (p) {
    return { id: p.id, sex: p.sex, gen: p.gen, father: p.father, mother: p.mother,
             affected: p.affected, genotype: p.genotype, label: p.label };
  });
}
function makePedigreeQuestion(rnd, wantType) {
  for (var attempt = 0; attempt < 600; attempt++) {
    var mode = MODE_KEYS[Math.floor(rnd() * MODE_KEYS.length)];
    var t = generateTree(mode, rnd);
    if (!treeQuality(t)) continue;
    var s = servable(t, mode);
    if (!s) continue;
    var type = wantType;
    if (type === "mode" && !s.modeServable) continue;
    if (type === "genotype" && !s.genotypeTargets.length) continue;
    if (type === "probability" && !s.probabilityCouples.length) continue;
    layout(t);
    if (type === "mode") {
      var others = ["AD", "AR", "XLR", "YL"].filter(function (m2) { return m2 !== mode; })
        .map(function (m2) { return m2 === "YL" ? "Y-linked" : MODES[m2].label; });
      var q = toMCQ("Which inheritance pattern is shown in the pedigree?", MODES[mode].label, others,
        modeClue(t, mode) + " The pattern is <b>" + MODES[mode].label.toLowerCase() + "</b>.",
        renderSVG(t, { mode: mode, carrierDots: false }));
      q.meta = { type: type, mode: mode, people: t.people.length, tree: snap(t) };
      return q;
    }
    if (type === "genotype") {
      var carriers = s.genotypeTargets.filter(function (x) { return x.genotype === "Aa"; });
      var pool = carriers.length ? carriers : s.genotypeTargets;
      var target = pool[Math.floor(rnd() * pool.length)];
      var gsol = genotypeSolution(t, mode, target, s.possible);
      if (!gsol) continue;
      if (!genotypeStableAcrossModes(t, mode, target)) continue;
      var dom = genotypeDomain(mode, target.person.sex)
        .map(function (g) { return genotypeText(mode, target.person.sex, g); });
      var correct = genotypeText(mode, target.person.sex, target.genotype);
      var ds = dom.filter(function (x) { return x !== correct; });
      ds.push("Cannot be determined");
      var q2 = toMCQ("What is the genotype of individual " + target.person.label + "?",
        correct, ds,
        gsol,
        renderSVG(t, { mode: mode, carrierDots: false }));
      q2.meta = { type: type, mode: mode, people: t.people.length, target: target.person.label, genotype: target.genotype, tree: snap(t) };
      return q2;
    }
    /* probability */
    var couple = s.probabilityCouples[Math.floor(rnd() * s.probabilityCouples.length)];
    var pa = probabilityAsk(mode, couple, rnd);
    if (!probStableAcrossModes(t, mode, pa)) continue;
    var pctSet = ["0%", "25%", "50%", "75%", "100%"];
    var correctP = pa.ask.pct + "%";
    var dsP = pctSet.filter(function (x) { return x !== correctP; });
    while (dsP.length > 3) dsP.splice(Math.floor(rnd() * dsP.length), 1);
    var dotsNote = mode === "XLR" ? " Females marked with a dot are carriers." : "";
    var q3 = toMCQ("Individuals " + pa.dad.label + " and " + pa.mom.label + " have children together. What is the probability that they will " + pa.ask.text + "?" + dotsNote,
      correctP, dsP,
      probabilitySolution(t, mode, pa),
      renderSVG(t, { mode: mode, carrierDots: mode === "XLR" }));
    q3.meta = { type: type, mode: mode, people: t.people.length, pct: pa.ask.pct, tree: snap(t) };
    return q3;
  }
  return null;
}

function toBank(q) {
  /* Convert the generator's raw question to the shell's shape: run
     it through mcq() (which dedupes and orders the options by the
     house rule) and attach the pedigree SVG as the figure. */
  var correct = q.options[q.correct];
  var ds = q.options.filter(function (o, i) { return i !== q.correct; });
  var out = mcq(q.prompt, correct, ds, q.solution, {});
  out.figure = q.figure;
  return out;
}

  return { make: makePedigreeQuestion, toBank: toBank, RNG: RNG,
    MODES: MODES, MODE_KEYS: MODE_KEYS,
    consistentGenotypes: consistentGenotypes, consistentModes: consistentModes,
    punnett: punnett, phenotypeOf: phenotypeOf,
    genotypeText: genotypeText, genotypeDomain: genotypeDomain };
})();

/* ---------- 6.4 Pedigrees and Genetic Disorders: generator ---------- */
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. The taught two-step pedigree diagnosis applied to a freshly generated pedigree each deal; the checklist (does it skip generations, who is affected, is there father-to-son transmission) is the same however the pedigree is drawn.
// LEVELBASIS: bio-u2-64-gen-mode=pedigree pattern from the taught two-step diagnosis on a generated pedigree

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: bio-u2-64-gen-mode
// CONTEXT: bio-u2-64-gen-genotype
// CONTEXT: bio-u2-64-gen-probability
E("bio-u2-64-gen-mode", 2, ["6.4"], 2, "gen", function () {
  var q = null;
  for (var k = 0; k < 30 && !q; k++) q = PED64.make(Math.random, "mode");
  return PED64.toBank(q);
}, ["Start with the parents of an affected child: if two unaffected parents have an affected child, the trait cannot be dominant. Then look at who shows the trait, males only or both sexes, and whether any affected father has an affected son."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. One forcing deduction on a generated pedigree: an affected child or parent settles the asked individual's genotype as the carrier or heterozygote, the section's standard move, with the pattern itself identified along the way.
// LEVELBASIS: bio-u2-64-gen-genotype=genotype forced by an affected relative, the taught pedigree deduction

E("bio-u2-64-gen-genotype", 2, ["6.4"], 2, "gen", function () {
  var q = null;
  for (var k = 0; k < 30 && !q; k++) q = PED64.make(Math.random, "genotype");
  return PED64.toBank(q);
}, ["First decide the inheritance pattern from the whole tree. Then look at the named individual's closest relatives: an affected child, or an affected parent, can reveal an allele the individual must carry even when their own shading does not show it."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Force both parents' genotypes from the pedigree, then read the asked outcome off the Punnett square: the section's two taught moves chained, on every deal.
// LEVELBASIS: bio-u2-64-gen-probability=forced parental genotypes, then a Punnett-square probability

E("bio-u2-64-gen-probability", 2, ["6.4"], 2, "gen", function () {
  var q = null;
  for (var k = 0; k < 30 && !q; k++) q = PED64.make(Math.random, "probability");
  return PED64.toBank(q);
}, ["Work out both parents' genotypes from the pedigree before building the Punnett square: a relative such as an affected child can force a parent to be a carrier. Then count the outcomes that match the question, keeping sons and daughters separate for an X-linked trait."]);


/* Final-scope cap flagging (Jason's ruling, Nov 12, 2026): this is
   the last Biology 3201 slice in the assembly order, so this pass
   covers every bank entry, including the generator slices. Every
   Unit 2 entry in the classical half (6.1 to 6.4, plus STSE 9.1
   and 9.2) is flagged preFinal; poolFor holds flagged entries out
   whenever the final scope is composed. bank-u2.js carries the
   same flagging for the fixed entries. */
BANK.forEach(function(e){if(e.unit===2&&e.indicators.some(function(c){return ["6.1","6.2","6.3","6.4","9.1","9.2"].indexOf(c)>=0;}))e.preFinal=true;});
