// Bimodal registration, November 20, 2026: the two manifests below register
// this file's strippable entries from the Biology selected response
// classification of the same date. The marks manifest carries each
// entry's written marks; the bimodal manifest carries its
// checkability class, a (online-checkable) or b (print/self-check).
// CRMARKS: bio-gen-66-rep=2
// CRMARKS: bio-gen-66-mrna=2
// CRMARKS: bio-gen-67-mrna=2
// CRMARKS: bio-gen-67-aa=2
// CRMARKS: bio-gen-67-anti=2
// CRMARKS: bio-gen-68-sub=2
// CRMARKS: bio-gen-68-indel=3
// CRMARKS: bio-gen-68-aa=3
// BIMODAL: bio-gen-66-rep=a
// BIMODAL: bio-gen-66-mrna=a
// BIMODAL: bio-gen-67-mrna=a
// BIMODAL: bio-gen-67-aa=a
// BIMODAL: bio-gen-67-anti=a
// BIMODAL: bio-gen-68-sub=a
// BIMODAL: bio-gen-68-indel=a
// BIMODAL: bio-gen-68-aa=a
// Biology 3201 DNA-sequence generator families (indicators 6.6, 6.7,
// 6.8). Each E entry is one parameterized family in the "gen" idiom:
// sequences are drawn fresh on every call, so students can practise
// the same skill with new bases. Conventions follow the corrected
// book questions (bio3201-fixes.json): the coding strand matches the
// mRNA except T for U, and a silent mutation changes a codon without
// changing the amino acid. All eight entries sit after the mid-course
// table of specifications (which stops at 6.4), so the trailing block
// flags them postMid, the same mechanism bank-u2.js uses.

/* ---------- shared sequence machinery ---------- */

// Mini codon table: the standard genetic code. SQ_AA_ORDER holds the
// one-letter amino acid for all 64 mRNA codons in U,C,A,G index order
// (first base slowest), "*" for stop; SQ_NAMES expands the letters.
var SQ_AA_ORDER = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
var SQ_BASE_ORDER = "UCAG";
var SQ_NAMES = { F: "phenylalanine", L: "leucine", S: "serine", Y: "tyrosine",
  C: "cysteine", W: "tryptophan", P: "proline", H: "histidine", Q: "glutamine",
  R: "arginine", I: "isoleucine", M: "methionine", T: "threonine",
  N: "asparagine", K: "lysine", V: "valine", A: "alanine", D: "aspartate",
  E: "glutamate", G: "glycine", "*": "stop" };
function sqAAName(mrnaCodon) {
  var i = SQ_BASE_ORDER.indexOf(mrnaCodon.charAt(0)) * 16 +
          SQ_BASE_ORDER.indexOf(mrnaCodon.charAt(1)) * 4 +
          SQ_BASE_ORDER.indexOf(mrnaCodon.charAt(2));
  return SQ_NAMES[SQ_AA_ORDER.charAt(i)];
}

// Codon pool: 40 mRNA codons covering all 20 amino acids, no stops.
// DNA forms come from swapping U for T.
var SQ_POOL = ["AUG","GCU","GCC","GGU","GGC","CCU","CCC","GUU","GUC","UUU",
  "UUC","AAA","AAG","AGA","AGG","CGU","CGC","ACU","ACC","UCU","UCC","GAA",
  "GAG","CAA","CAG","CAU","CAC","AAU","AAC","GAU","GAC","UAU","UAC","CUU",
  "CUC","AUU","AUC","UGG","UGU","UGC"];
function sqDNA(codon) { return codon.replace(/U/g, "T"); }
function sqRNA(codon) { return codon.replace(/T/g, "U"); }
var SQ_POOL_DNA = SQ_POOL.map(sqDNA);

function sqDraw(pool, n) {
  var p = pool.slice(), out = [];
  for (var i = 0; i < n; i++) out.push(p.splice(Math.floor(Math.random() * p.length), 1)[0]);
  return out;
}
var SQ_COMP_DNA = { A: "T", T: "A", C: "G", G: "C" };
var SQ_COMP_DNA_RNA = { A: "U", T: "A", C: "G", G: "C" };
var SQ_COMP_RNA = { A: "U", U: "A", C: "G", G: "C" };
function sqMapCodons(codons, map) {
  return codons.map(function (cd) {
    return cd.split("").map(function (b) { return map[b]; }).join("");
  });
}
function sqFmt(codons, left, right) { return left + codons.join(" ") + right; }
function sqPairs(a, b) {
  return a.map(function (cd, i) { return cd + " \u2192 " + b[i]; }).join(", ");
}
// Three distinct distractor strings for a sequence question: the
// caller's classic-error candidates first, then structural pads
// (codon swap, reversed order, one base flipped), all deduped
// against the correct string.
function sqD3(correctStr, candStrs, correctCodons, left, right, flipMap) {
  var seen = {}, out = [];
  seen[correctStr] = 1;
  function add(s) { if (!seen[s] && out.length < 3) { seen[s] = 1; out.push(s); } }
  candStrs.forEach(add);
  if (correctCodons.length > 1) {
    var sw = correctCodons.slice(); var t = sw[0]; sw[0] = sw[1]; sw[1] = t;
    add(sqFmt(sw, left, right));
    add(sqFmt(correctCodons.slice().reverse(), left, right));
  }
  var fl = correctCodons.slice();
  fl[0] = flipMap[fl[0].charAt(0)] + fl[0].slice(1);
  add(sqFmt(fl, left, right));
  return out;
}
// Three distinct distractor lists for an amino acid sequence
// question, padded by swapping one position's amino acid.
function sqD3AA(correctNames, candLists) {
  var key = correctNames.join(", "), seen = {}, out = [];
  seen[key] = 1;
  function add(list) {
    var s = list.join(", ");
    if (!seen[s] && out.length < 3) { seen[s] = 1; out.push(s); }
  }
  candLists.forEach(add);
  var poolNames = ["alanine","arginine","glycine","leucine","lysine","proline","serine","threonine","valine"];
  for (var pos = correctNames.length - 1; pos >= 0 && out.length < 3; pos--) {
    for (var k = 0; k < poolNames.length && out.length < 3; k++) {
      if (poolNames[k] === correctNames[pos]) continue;
      var v = correctNames.slice(); v[pos] = poolNames[k]; add(v);
    }
  }
  return out;
}
var SQ_CODON_TABLE_FIGURE = '<img src="banks/bio-3201/assets/u2-67-q07.jpg" alt="Codon table titled \'Amino Acids coded by RNA Codons\', giving the amino acid for each RNA codon by its first, second and third letters" style="max-width:100%;height:auto">';
function sqWithTable(q) { q.figure = SQ_CODON_TABLE_FIGURE; return q; }

/* ---------- 6.6 DNA replication ---------- */

E("bio-gen-66-rep", 2, ["6.6"], 2, "gen", function () {
  var template = sqDraw(SQ_POOL_DNA, ri(3, 4));
  var newStrand = sqMapCodons(template, SQ_COMP_DNA);
  var correct = sqFmt(newStrand, "5\u2032-", "-3\u2032");
  var rnaVersion = newStrand.map(sqRNA);
  var distractors = sqD3(correct, [
    sqFmt(template, "5\u2032-", "-3\u2032"),
    sqFmt(rnaVersion, "5\u2032-", "-3\u2032"),
    sqFmt(newStrand.slice().reverse(), "5\u2032-", "-3\u2032")
  ], newStrand, "5\u2032-", "-3\u2032", SQ_COMP_DNA);
  return mcq("One strand of a DNA molecule has the sequence 3\u2032-" + template.join(" ") +
    "-5\u2032. During replication, which sequence is built on this template strand?",
    correct, distractors,
    "The new strand is built antiparallel to the template, pairing A with T and C with G, and DNA contains T, never U. Pairing base by base: " +
    sqPairs(template, newStrand) + ". Reading the template 3' to 5' gives the new strand 5'-" +
    newStrand.join(" ") + "-3'.",
    { template: template, answer: newStrand });
}, ["The new strand pairs with the template base by base: A with T, C with G. It runs antiparallel, so a template written 3' to 5' produces a new strand written 5' to 3'."]);

E("bio-gen-66-mrna", 2, ["6.6"], 2, "gen", function () {
  var template = sqDraw(SQ_POOL_DNA, ri(3, 4));
  var mrna = sqMapCodons(template, SQ_COMP_DNA_RNA);
  var dnaVersion = sqMapCodons(template, SQ_COMP_DNA);
  var correct = sqFmt(mrna, "5\u2032-", "-3\u2032");
  var distractors = sqD3(correct, [
    sqFmt(dnaVersion, "5\u2032-", "-3\u2032"),
    sqFmt(template.map(sqRNA), "5\u2032-", "-3\u2032"),
    sqFmt(mrna, "3\u2032-", "-5\u2032")
  ], mrna, "5\u2032-", "-3\u2032", SQ_COMP_RNA);
  return mcq("A template strand of DNA has the sequence 3\u2032-" + template.join(" ") +
    "-5\u2032. Which mRNA sequence is transcribed from this template?",
    correct, distractors,
    "RNA polymerase reads the template 3' to 5' and builds the mRNA 5' to 3', pairing A with U, T with A, C with G and G with C. Pairing base by base: " +
    sqPairs(template, mrna) + ". The mRNA is 5'-" + mrna.join(" ") +
    "-3'. It contains U where DNA would have T, and it is the complement of the template, not a copy of it.",
    { template: template, answer: mrna });
}, ["Transcription pairs each template base with an RNA base: A with U, T with A, C with G, G with C. The mRNA is built 5' to 3' and contains U instead of T."]);

/* ---------- 6.7 protein synthesis ---------- */

E("bio-gen-67-mrna", 2, ["6.7"], 2, "gen", function () {
  var coding = sqDraw(SQ_POOL_DNA, ri(3, 4));
  var mrna = coding.map(sqRNA);
  var templateRNA = sqMapCodons(coding, SQ_COMP_DNA_RNA);
  var correct = sqFmt(mrna, "5\u2032-", "-3\u2032");
  var distractors = sqD3(correct, [
    sqFmt(templateRNA, "5\u2032-", "-3\u2032"),
    sqFmt(coding, "5\u2032-", "-3\u2032"),
    sqFmt(mrna, "3\u2032-", "-5\u2032")
  ], mrna, "5\u2032-", "-3\u2032", SQ_COMP_RNA);
  return mcq("A DNA coding strand contains the sequence 5\u2032-" + coding.join(" ") +
    "-3\u2032. Which mRNA sequence will be produced?",
    correct, distractors,
    "The coding strand has the same sequence as the mRNA, except that DNA uses T where RNA uses U. RNA polymerase reads the template strand, which is the complement of the coding strand (3'-" +
    sqMapCodons(coding, SQ_COMP_DNA).join(" ") +
    "-5'), and builds the mRNA to match the coding strand. Replacing each T with U gives the mRNA: 5'-" +
    mrna.join(" ") + "-3'.",
    { coding: coding, answer: mrna });
}, ["The coding strand has the same sequence as the mRNA (but with T instead of U). The template strand is its complement. RNA polymerase reads the template, so what mRNA does that produce?"]);

E("bio-gen-67-aa", 2, ["6.7"], 2, "gen", function () {
  var mrna = sqDraw(SQ_POOL, ri(3, 4));
  var names = mrna.map(sqAAName);
  var antiNames = sqMapCodons(mrna, SQ_COMP_RNA).map(sqAAName);
  var reversedNames = mrna.map(function (cd) { return cd.split("").reverse().join(""); }).map(sqAAName);
  var altCodon = mrna[1].split("");
  altCodon[0] = { U: "C", C: "A", A: "G", G: "U" }[altCodon[0]];
  var misread = names.slice(); misread[1] = sqAAName(altCodon.join(""));
  var distractors = sqD3AA(names, [antiNames, reversedNames, misread]);
  var q = mcq("Using the codon table, what amino acid sequence is produced from the mRNA sequence 5\u2032-" +
    mrna.join(" ") + "-3\u2032?",
    names.join(", "), distractors,
    "Read the mRNA in codons of three bases and look each one up in the codon table: " +
    mrna.map(function (cd) { return cd + " = " + sqAAName(cd); }).join(", ") +
    ". The amino acid sequence is " + names.join(", ") + ".",
    { mrna: mrna, answer: names });
  return sqWithTable(q);
}, ["Read the mRNA in codons of three bases, in order, and look each codon up in the codon table."]);

E("bio-gen-67-anti", 2, ["6.7"], 2, "gen", function () {
  var mrna = sqDraw(SQ_POOL, ri(2, 3));
  var anti = sqMapCodons(mrna, SQ_COMP_RNA);
  var correct = sqFmt(anti, "3\u2032-", "-5\u2032");
  var distractors = sqD3(correct, [
    sqFmt(anti, "5\u2032-", "-3\u2032"),
    sqFmt(mrna, "3\u2032-", "-5\u2032"),
    sqFmt(anti.map(sqDNA), "3\u2032-", "-5\u2032")
  ], anti, "3\u2032-", "-5\u2032", SQ_COMP_RNA);
  return mcq("An mRNA molecule contains the codons 5\u2032-" + mrna.join(" ") +
    "-3\u2032. Which tRNA anticodon sequence pairs with these codons during translation?",
    correct, distractors,
    "Anticodons pair antiparallel with codons, base by base, with A pairing U, U pairing A, C pairing G and G pairing C. Pairing base by base: " +
    sqPairs(mrna, anti) + ". Written beneath the codons, the anticodons run 3'-" +
    anti.join(" ") + "-5', and because tRNA is RNA they contain U, not T.",
    { mrna: mrna, answer: anti });
}, ["Anticodons pair antiparallel with codons: A pairs with U, U with A, C with G, G with C. The anticodon sits beneath the codon, so it is written 3' to 5'."]);

/* ---------- 6.8 mutations ---------- */

// Every single-base substitution of a coding sequence, classified by
// its effect on the one codon it touches.
function sqSubstitutions(codingMRNA) {
  var coding = codingMRNA.map(sqDNA), out = [];
  var bases = ["A", "C", "G", "T"];
  coding.forEach(function (cd, ci) {
    for (var j = 0; j < 3; j++) {
      bases.forEach(function (b) {
        if (b === cd.charAt(j)) return;
        var mut = cd.slice(0, j) + b + cd.slice(j + 1);
        var before = sqAAName(codingMRNA[ci]), after = sqAAName(sqRNA(mut));
        var effect = after === "stop" ? "nonsense" : (after === before ? "silent" : "missense");
        out.push({ codonIndex: ci, baseIndex: j, from: cd.charAt(j), to: b,
                   origCodon: cd, mutCodon: mut, before: before, after: after, effect: effect });
      });
    }
  });
  return out;
}
var SQ_EFFECT_LABEL = { silent: "Silent mutation", missense: "Missense mutation",
  nonsense: "Nonsense mutation", frameshift: "Frameshift mutation" };

E("bio-gen-68-sub", 2, ["6.8"], 2, "gen", function () {
  var effect = pick(["silent", "missense", "nonsense"]);
  var codingMRNA = null, sub = null, mutated = null;
  for (var tries = 0; tries < 200 && !sub; tries++) {
    codingMRNA = sqDraw(SQ_POOL, 4);
    var matches = sqSubstitutions(codingMRNA).filter(function (s) { return s.effect === effect; });
    if (matches.length) {
      sub = pick(matches);
      mutated = codingMRNA.map(sqDNA);
      mutated[sub.codonIndex] = sub.mutCodon;
    }
  }
  var coding = codingMRNA.map(sqDNA);
  var distractors = ["silent", "missense", "nonsense", "frameshift"]
    .filter(function (e) { return e !== effect; }).map(function (e) { return SQ_EFFECT_LABEL[e]; });
  var detail;
  if (effect === "silent") detail = "The amino acid is unchanged, so the protein produced is identical: the mutation is silent. Only one codon is affected, so the reading frame does not shift.";
  else if (effect === "nonsense") detail = "The mutated codon is a stop signal, so translation ends early and the protein is cut short: the mutation is nonsense. Only one codon is affected, so the reading frame does not shift.";
  else detail = "One amino acid is swapped for a different one, so the protein changes at a single position: the mutation is missense. Only one codon is affected, so the reading frame does not shift.";
  var q = mcq("A section of the coding strand of a gene reads 5\u2032-" + coding.join(" ") +
    "-3\u2032. In a mutated copy, codon " + (sub.codonIndex + 1) + " changes from " + sub.origCodon +
    " to " + sub.mutCodon + ", giving 5\u2032-" + mutated.join(" ") +
    "-3\u2032. Which type of mutation is this?",
    SQ_EFFECT_LABEL[effect], distractors,
    "Only codon " + (sub.codonIndex + 1) + " changes. The original codon " + sub.origCodon +
    " gives the mRNA codon " + sqRNA(sub.origCodon) + ", which codes for " + sub.before +
    ". The mutated codon " + sub.mutCodon + " gives the mRNA codon " + sqRNA(sub.mutCodon) +
    ", which codes for " + sub.after + ". " + detail,
    { coding: coding, mutated: mutated, codonIndex: sub.codonIndex, effect: effect });
  return sqWithTable(q);
}, ["Translate just the changed codon in both versions, using the codon table. Compare the two amino acids: the same, different, or a stop?"]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 1. The stem states the change (a single base inserted or deleted), the generator deals nothing else, and the key is the same on every deal: one recalled rule, that a one-base insertion or deletion shifts the reading frame, decides it. No computation and no procedure is required; the codon regrouping shown in the solution is never asked of the student.
// LEVELBASIS: bio-gen-68-indel=one recalled rule: a single-base insertion or deletion is a frameshift

E("bio-gen-68-indel", 2, ["6.8"], 1, "gen", function () {
  var bases = ["A", "C", "G", "T"];
  var coding = null, mutatedBases = "", kind = "", pos = 0, base = "";
  for (var tries = 0; tries < 200 && !coding; tries++) {
    var draw = sqDraw(SQ_POOL, 5).map(sqDNA);
    var flat = draw.join("");
    var p = ri(4, 10);
    var mut;
    if (Math.random() < 0.5) { kind = "insertion"; base = pick(bases); mut = flat.slice(0, p + 1) + base + flat.slice(p + 1); pos = p + 1; }
    else { kind = "deletion"; base = flat.charAt(p); mut = flat.slice(0, p) + flat.slice(p + 1); pos = p; }
    var regrouped = [];
    for (var i = 0; i + 3 <= mut.length; i += 3) regrouped.push(mut.slice(i, i + 3));
    var aas = regrouped.map(function (cd) { return sqAAName(sqRNA(cd)); });
    var origAAs = draw.map(function (cd) { return sqAAName(sqRNA(cd)); });
    var changed = aas.some(function (a, i2) { return a !== origAAs[i2]; });
    if (aas.indexOf("stop") < 0 && changed) { coding = draw; mutatedBases = mut; }
  }
  var mutCodons = [];
  for (var k = 0; k < mutatedBases.length; k += 3) mutCodons.push(mutatedBases.slice(k, k + 3));
  var changeText = kind === "insertion"
    ? "a single base, " + base + ", is inserted after base " + pos
    : "the base at position " + (pos + 1) + ", " + base + ", is deleted";
  var distractors = ["silent", "missense", "nonsense"].map(function (e) { return SQ_EFFECT_LABEL[e]; });
  return mcq("A section of the coding strand of a gene reads 5\u2032-" + coding.join(" ") +
    "-3\u2032. In a mutated copy, " + changeText + ", giving 5\u2032-" + mutCodons.join(" ") +
    "-3\u2032. Which type of mutation is this?",
    SQ_EFFECT_LABEL.frameshift, distractors,
    "The sequence changes by one base, and one is not a multiple of three, so every codon after the change is regrouped. The codons before the change are read as before, but from the change onward the codons become " +
    mutCodons.slice(Math.floor(pos / 3)).join(", ") +
    " instead of " + coding.slice(Math.floor(pos / 3)).join(", ") +
    ", so the amino acid sequence changes from that point on. A shift of the reading frame like this is a frameshift mutation.",
    { coding: coding, mutated: mutCodons, kind: kind, pos: pos });
}, ["Count the bases added or removed. If the number is not a multiple of three, every codon after the change point is regrouped and read differently."]);
// Level 3 audit Nov 29, 2026: Retagged 3 to 2. Translate the four codons of the mutated sequence with the supplied table: the taught translation routine, four lookups long, with the options differing at the changed codon and its neighbours.
// LEVELBASIS: bio-gen-68-aa=translation of the mutated sequence with the codon table

E("bio-gen-68-aa", 2, ["6.8"], 2, "gen", function () {
  var codingMRNA = null, sub = null, mutated = null;
  for (var tries = 0; tries < 200 && !sub; tries++) {
    codingMRNA = sqDraw(SQ_POOL, 4);
    var matches = sqSubstitutions(codingMRNA).filter(function (s) { return s.effect === "missense"; });
    if (matches.length) {
      sub = pick(matches);
      mutated = codingMRNA.map(sqDNA);
      mutated[sub.codonIndex] = sub.mutCodon;
    }
  }
  var coding = codingMRNA.map(sqDNA);
  var mutNames = mutated.map(function (cd) { return sqAAName(sqRNA(cd)); });
  var origNames = codingMRNA.map(sqAAName);
  var templateNames = sqMapCodons(mutated, SQ_COMP_DNA).map(function (cd) { return sqAAName(sqRNA(cd)); });
  var distractors = sqD3AA(mutNames, [origNames, templateNames]);
  var q = mcq("A section of the coding strand of a gene reads 5\u2032-" + coding.join(" ") +
    "-3\u2032. In a mutated copy, codon " + (sub.codonIndex + 1) + " changes from " + sub.origCodon +
    " to " + sub.mutCodon + ", giving 5\u2032-" + mutated.join(" ") +
    "-3\u2032. Using the codon table, what amino acid sequence does the mutated gene produce?",
    mutNames.join(", "), distractors,
    "Translate the mutated coding strand codon by codon, swapping T for U to get each mRNA codon: " +
    mutated.map(function (cd) { return cd + " \u2192 " + sqRNA(cd) + " = " + sqAAName(sqRNA(cd)); }).join(", ") +
    ". Only codon " + (sub.codonIndex + 1) + " differs from the original: " + sub.before +
    " is replaced by " + sub.after + ". The mutated amino acid sequence is " + mutNames.join(", ") + ".",
    { coding: coding, mutated: mutated, codonIndex: sub.codonIndex, answer: mutNames });
  return sqWithTable(q);
}, ["Translate the original sequence first. Then change only the one codon named in the question and translate again; every other amino acid stays the same."]);

// Held out of the Mid preset: the PEP mid-course scope stops at 6.4.
BANK.forEach(function (e) {
  if (["bio-gen-66-rep","bio-gen-66-mrna","bio-gen-67-mrna","bio-gen-67-aa","bio-gen-67-anti","bio-gen-68-sub","bio-gen-68-indel","bio-gen-68-aa"].indexOf(e.id) >= 0) e.postMid = true;
});
