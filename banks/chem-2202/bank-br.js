// Bridging bank: Science 1206 prior-learning review for Chemistry 2202.
// Unit 4 in the app, labelled as prior-learning review. These entries are
// kept out of the Chemistry 2202 coverage counts and out of the mid and
// final exam presets.
// CRMARKS: br-b1-neutrons=2
// CRMARKS: br-b1-ion-electrons=2
// CRMARKS: br-b2-avg-mass=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: br-b1-isotopes-def=2
// CRMARKS: br-b2-why-not-whole=2
// CRMARKS: br-b3-binary-name=2
// CRMARKS: br-b3-molecular-poly=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: br-b1-isotopes-def=a
// BIMODAL: br-b2-why-not-whole=b
// BIMODAL: br-b3-binary-name=a
// BIMODAL: br-b3-molecular-poly=a

/* --- B.1: isotopes and subatomic particles --- */
E("br-b1-neutrons", 4, ["B.1"], 1, "gen", function () {
  var els = [
    { name: "carbon", sym: "C", z: 6, masses: [12, 13, 14] },
    { name: "oxygen", sym: "O", z: 8, masses: [16, 17, 18] },
    { name: "sodium", sym: "Na", z: 11, masses: [23] },
    { name: "magnesium", sym: "Mg", z: 12, masses: [24, 25, 26] },
    { name: "chlorine", sym: "Cl", z: 17, masses: [35, 37] },
    { name: "calcium", sym: "Ca", z: 20, masses: [40, 42, 44, 48] },
    { name: "iron", sym: "Fe", z: 26, masses: [54, 56, 57, 58] },
    { name: "zinc", sym: "Zn", z: 30, masses: [64, 66, 68, 70] },
    { name: "potassium", sym: "K", z: 19, masses: [39, 40, 41] },
    { name: "sulfur", sym: "S", z: 16, masses: [32, 33, 34, 36] }
  ];
  var el = pick(els);
  var a = pick(el.masses);
  var ask = pick(["neutrons", "protons", "electrons"]);
  var n = a - el.z;
  var ans, sol;
  if (ask === "neutrons") {
    ans = n;
    sol = "The atomic number is " + el.z + ", so the atom has " + el.z + " protons. Neutrons = mass number - atomic number = " + a + " - " + el.z + " = <b>" + n + "</b>.";
  } else if (ask === "protons") {
    ans = el.z;
    sol = "The atomic number equals the number of protons. The atomic number of " + el.name + " is " + el.z + ", so the atom has <b>" + el.z + " protons</b>.";
  } else {
    ans = el.z;
    sol = "A neutral atom has equal numbers of protons and electrons. The atom has " + el.z + " protons, so it has <b>" + el.z + " electrons</b>.";
  }
  return numq(
    "An atom of " + el.name + "-" + a + " \\(^{" + a + "}_{" + el.z + "}\\mathrm{" + el.sym + "}\\) is neutral. How many " + ask + " does this atom have?",
    ans, 0, sol,
    { el: el.sym, a: a, z: el.z, ask: ask });
});

E("br-b1-isotopes-def", 4, ["B.1"], 1, "gen", function () {
  var pairs = [
    { name: "carbon", a: 12, b: 13 }, { name: "carbon", a: 12, b: 14 }, { name: "carbon", a: 13, b: 14 },
    { name: "oxygen", a: 16, b: 17 }, { name: "oxygen", a: 16, b: 18 }, { name: "oxygen", a: 17, b: 18 },
    { name: "hydrogen", a: 1, b: 2 }, { name: "lithium", a: 6, b: 7 },
    { name: "nitrogen", a: 14, b: 15 }, { name: "boron", a: 10, b: 11 },
    { name: "chlorine", a: 35, b: 37 }, { name: "magnesium", a: 24, b: 25 },
    { name: "magnesium", a: 24, b: 26 }, { name: "magnesium", a: 25, b: 26 },
    { name: "sulfur", a: 32, b: 34 }, { name: "calcium", a: 40, b: 44 },
    { name: "iron", a: 56, b: 58 }, { name: "zinc", a: 64, b: 68 },
    { name: "copper", a: 63, b: 65 }, { name: "neon", a: 20, b: 22 }
  ];
  var p = pick(pairs);
  var pair = p.name + "-" + p.a + " and " + p.name + "-" + p.b;
  var stems = [
    pair + " are isotopes of the same element because they have",
    "What makes " + pair + " isotopes of each other? They have",
    "Two atoms, " + pair + ", are called isotopes because they have",
    pair + " count as isotopes of one element because they have"
  ];
  return mcq(
    pick(stems),
    "the same number of protons, but a different number of neutrons",
    [
      "the same number of neutrons, but a different number of protons",
      "the same number of electrons, but a different number of protons",
      "a different number of neutrons and a different number of protons"
    ],
    "Isotopes share the same atomic number, so they have the same number of protons. Their mass numbers differ, which means the number of neutrons differs.",
    { el: p.name, a: p.a, b: p.b });
});

E("br-b1-ion-electrons", 4, ["B.1"], 2, "gen", function () {
  var ions = [
    { name: "sodium", sym: "Na", z: 11, ch: 1, cat: true, masses: [23], tex: "\\mathrm{Na}^{+}" },
    { name: "magnesium", sym: "Mg", z: 12, ch: 2, cat: true, masses: [24, 25, 26], tex: "\\mathrm{Mg}^{2+}" },
    { name: "calcium", sym: "Ca", z: 20, ch: 2, cat: true, masses: [40, 44], tex: "\\mathrm{Ca}^{2+}" },
    { name: "aluminum", sym: "Al", z: 13, ch: 3, cat: true, masses: [27], tex: "\\mathrm{Al}^{3+}" },
    { name: "potassium", sym: "K", z: 19, ch: 1, cat: true, masses: [39, 41], tex: "\\mathrm{K}^{+}" },
    { name: "iron(II)", sym: "Fe", z: 26, ch: 2, cat: true, masses: [56, 57, 58], tex: "\\mathrm{Fe}^{2+}" },
    { name: "iron(III)", sym: "Fe", z: 26, ch: 3, cat: true, masses: [56, 57, 58], tex: "\\mathrm{Fe}^{3+}" },
    { name: "zinc", sym: "Zn", z: 30, ch: 2, cat: true, masses: [64, 66, 68], tex: "\\mathrm{Zn}^{2+}" },
    { name: "lithium", sym: "Li", z: 3, ch: 1, cat: true, masses: [6, 7], tex: "\\mathrm{Li}^{+}" },
    { name: "chlorine", sym: "Cl", z: 17, ch: 1, cat: false, masses: [35, 37], tex: "\\mathrm{Cl}^{-}" },
    { name: "oxygen", sym: "O", z: 8, ch: 2, cat: false, masses: [16, 18], tex: "\\mathrm{O}^{2-}" },
    { name: "sulfur", sym: "S", z: 16, ch: 2, cat: false, masses: [32, 34], tex: "\\mathrm{S}^{2-}" },
    { name: "fluorine", sym: "F", z: 9, ch: 1, cat: false, masses: [19], tex: "\\mathrm{F}^{-}" },
    { name: "nitrogen", sym: "N", z: 7, ch: 3, cat: false, masses: [14, 15], tex: "\\mathrm{N}^{3-}" },
    { name: "bromine", sym: "Br", z: 35, ch: 1, cat: false, masses: [79, 81], tex: "\\mathrm{Br}^{-}" }
  ];
  var ion = pick(ions);
  var a = pick(ion.masses);
  var e = ion.cat ? ion.z - ion.ch : ion.z + ion.ch;
  var chargeWord = ion.ch + (ion.cat ? "+" : "-");
  var stems = [
    "An ion of " + ion.name + "-" + a + " forms as \\(" + ion.tex + "\\). The ion has " + ion.z + " protons. How many electrons does this ion have?",
    "A " + ion.name + " ion, \\(" + ion.tex + "\\), has " + ion.z + " protons and a charge of " + chargeWord + ". How many electrons does it have?",
    "Consider the " + ion.name + "-" + a + " ion \\(" + ion.tex + "\\) with " + ion.z + " protons. How many electrons are in this ion?"
  ];
  var sol = ion.cat
    ? "A positive ion forms when an atom loses electrons. Electrons = protons - charge = " + ion.z + " - " + ion.ch + " = <b>" + e + "</b>."
    : "A negative ion forms when an atom gains electrons. Electrons = protons + charge size = " + ion.z + " + " + ion.ch + " = <b>" + e + "</b>.";
  return numq(pick(stems), e, 0, sol, { sym: ion.sym, z: ion.z, ch: ion.ch, cat: ion.cat, a: a });
});

/* --- B.2: average atomic mass --- */
E("br-b2-avg-mass", 4, ["B.2"], 2, "gen", function () {
  // Rebuilt at textbook precision, December 7, 2026 (Jason's ruling): the
  // abundances are the standard two-decimal table values (four figures),
  // jittered only in the last place, and the key carries four figures.
  // The calculation uses the mass numbers, so its result sits near the
  // periodic table value rather than on it (chlorine 35.48 against the
  // table's 35.45, copper and bromine further out); Jason ruled the same
  // day against switching to exact isotopic masses, and the prompt instead
  // frames the task as self-contained: "Given these values, calculate...",
  // with the solution opening "Using the given values,..." to match.
  var pairs = [
    { name: "chlorine", m1: 35, m2: 37, base: 75.76, note: "" },
    { name: "boron", m1: 10, m2: 11, base: 19.90, note: "" },
    { name: "magnesium", m1: 24, m2: 26, base: 78.99, note: " (simplified to two isotopes)" },
    { name: "copper", m1: 63, m2: 65, base: 69.17, note: "" },
    { name: "bromine", m1: 79, m2: 81, base: 50.69, note: "" },
    { name: "lithium", m1: 6, m2: 7, base: 7.59, note: "" },
    { name: "neon", m1: 20, m2: 22, base: 90.48, note: "" },
    { name: "carbon", m1: 12, m2: 13, base: 98.93, note: "" }
  ];
  var pr = pick(pairs);
  var p1 = Math.round((pr.base + ri(-10, 10) * 0.01) * 100) / 100;
  var p2 = Math.round((100 - p1) * 100) / 100;
  var avg = (pr.m1 * p1 + pr.m2 * p2) / 100;
  // The key is taken from the printed intermediates (each at five figures),
  // so the worked solution's chain always reproduces its own key, the same
  // convention the sig-fig pass applied to the chem-3202 Hess entries. It
  // never differs from the exact average's four-figure rounding by more
  // than one unit in the last place, well inside the grading tolerance.
  var ans = sfR(sfR(pr.m1 * p1 / 100, 5) + sfR(pr.m2 * p2 / 100, 5), 4);
  return numq(
    cap(pr.name) + " has two isotopes" + pr.note + ": " + pr.name + "-" + pr.m1 + " with an abundance of " + p1.toFixed(2) + " percent and " + pr.name + "-" + pr.m2 + " with an abundance of " + p2.toFixed(2) + " percent. Given these values, calculate the average atomic mass, in atomic mass units (u).",
    ans, Math.max(0.05, sfTol(ans, 4)),
    "Using the given values, multiply each isotope mass by its abundance as a decimal. (" + pr.m1 + " x " + sfF(p1 / 100, 4) + ") + (" + pr.m2 + " x " + sfF(p2 / 100, 4) + ") = " + sfF(pr.m1 * p1 / 100, 5) + " + " + sfF(pr.m2 * p2 / 100, 5) + " = <b>" + sfK(ans, 4) + " u</b>.",
    { el: pr.name, m1: pr.m1, m2: pr.m2, p1: p1 });
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
});

E("br-b2-why-not-whole", 4, ["B.2"], 1, "gen", function () {
  var names = { Cl: "chlorine", B: "boron", Cu: "copper", Br: "bromine", C: "carbon", Mg: "magnesium", Ne: "neon", Li: "lithium", Fe: "iron", Zn: "zinc", Ag: "silver", Pb: "lead", Hg: "mercury", Ni: "nickel", Sn: "tin" };
  var table = (typeof CHEM_AM !== "undefined") ? CHEM_AM : { Cl: 35.45, B: 10.81, Cu: 63.55, Br: 79.90, C: 12.01, Mg: 24.31, Ne: 20.18, Li: 6.94, Fe: 55.85, Zn: 65.39, Ag: 107.87, Pb: 207.20, Hg: 200.59, Ni: 58.69, Sn: 118.71 };
  var sym = pick(Object.keys(names));
  var mass = fmtF(table[sym], 2);
  var stems = [
    "The periodic table lists the atomic mass of " + names[sym] + " as " + mass + " u, which is not a whole number. Why is that?",
    "Why is the atomic mass of " + names[sym] + " shown on the periodic table as " + mass + " u instead of a whole number?",
    "A student asks why " + names[sym] + " has an atomic mass of " + mass + " u on the periodic table, not a whole number. What is the reason?",
    "The atomic mass of " + names[sym] + " is listed as " + mass + " u. Which statement best explains why it is not a whole number?"
  ];
  return mcq(
    pick(stems),
    "It is a weighted average of the masses of all its naturally occurring isotopes",
    [
      "It is the mass of one atom rounded off using the heaviest isotope only",
      "It is a simple average of the proton and neutron masses in one atom",
      "It is the total mass of all the atoms in a large sample of the element"
    ],
    "Each isotope has its own mass and its own abundance in nature. The table value averages the isotope masses, weighted by abundance, so it usually lands between the isotope masses and is not a whole number.",
    { sym: sym, mass: mass });
});

/* --- B.3: naming compounds and writing formulas (review) --- */
E("br-b3-binary-name", 4, ["B.3"], 1, "gen", function () {
  var items = [
    { f: "NaCl", metal: "sodium", elem: "chlorine", ide: "chloride", ms: 1, ns: 1 },
    { f: "NaBr", metal: "sodium", elem: "bromine", ide: "bromide", ms: 1, ns: 1 },
    { f: "KCl", metal: "potassium", elem: "chlorine", ide: "chloride", ms: 1, ns: 1 },
    { f: "KI", metal: "potassium", elem: "iodine", ide: "iodide", ms: 1, ns: 1 },
    { f: "LiF", metal: "lithium", elem: "fluorine", ide: "fluoride", ms: 1, ns: 1 },
    { f: "CaO", metal: "calcium", elem: "oxygen", ide: "oxide", ms: 1, ns: 1 },
    { f: "CaS", metal: "calcium", elem: "sulfur", ide: "sulfide", ms: 1, ns: 1 },
    { f: "MgO", metal: "magnesium", elem: "oxygen", ide: "oxide", ms: 1, ns: 1 },
    { f: "MgS", metal: "magnesium", elem: "sulfur", ide: "sulfide", ms: 1, ns: 1 },
    { f: "ZnO", metal: "zinc", elem: "oxygen", ide: "oxide", ms: 1, ns: 1 },
    { f: "Na\u2082O", metal: "sodium", elem: "oxygen", ide: "oxide", ms: 2, ns: 1 },
    { f: "K\u2082S", metal: "potassium", elem: "sulfur", ide: "sulfide", ms: 2, ns: 1 },
    { f: "Li\u2082S", metal: "lithium", elem: "sulfur", ide: "sulfide", ms: 2, ns: 1 },
    { f: "CaCl\u2082", metal: "calcium", elem: "chlorine", ide: "chloride", ms: 1, ns: 2 },
    { f: "MgCl\u2082", metal: "magnesium", elem: "chlorine", ide: "chloride", ms: 1, ns: 2 },
    { f: "CaF\u2082", metal: "calcium", elem: "fluorine", ide: "fluoride", ms: 1, ns: 2 },
    { f: "MgBr\u2082", metal: "magnesium", elem: "bromine", ide: "bromide", ms: 1, ns: 2 },
    { f: "Al\u2082O\u2083", metal: "aluminum", elem: "oxygen", ide: "oxide", ms: 2, ns: 3 }
  ];
  function pre(n) { return n === 1 ? "mono" : n === 2 ? "di" : "tri"; }
  var it = pick(items);
  var correct = it.metal + " " + it.ide;
  var stems = [
    "What is the name of the binary ionic compound " + it.f + "?",
    "Name the binary ionic compound with the formula " + it.f + ".",
    "Choose the correct name for the ionic compound " + it.f + ".",
    "A formula is written as " + it.f + ". What is the name of this binary ionic compound?"
  ];
  return mcq(
    pick(stems),
    correct,
    [
      it.metal + " " + it.elem,
      it.metal + " " + pre(it.ns) + it.ide,
      pre(it.ms) + it.metal + " " + it.ide
    ],
    "Binary ionic compounds put the metal name first, then the nonmetal name with an ide ending. Prefixes such as mono and di are not used for ionic compounds, so " + it.f + " is <b>" + correct + "</b>.",
    { f: it.f });
});

E("br-b3-formula-write", 4, ["B.3"], 2, "gen", function () {
  var items = [
    { name: "calcium chloride", metalName: "calcium", nonName: "chlorine", msym: "Ca", mch: 2, nsym: "Cl", nch: 1, ms: 1, ns: 2, plain: "CaCl2", uni: "CaCl\u2082" },
    { name: "magnesium bromide", metalName: "magnesium", nonName: "bromine", msym: "Mg", mch: 2, nsym: "Br", nch: 1, ms: 1, ns: 2, plain: "MgBr2", uni: "MgBr\u2082" },
    { name: "aluminum oxide", metalName: "aluminum", nonName: "oxygen", msym: "Al", mch: 3, nsym: "O", nch: 2, ms: 2, ns: 3, plain: "Al2O3", uni: "Al\u2082O\u2083" },
    { name: "calcium oxide", metalName: "calcium", nonName: "oxygen", msym: "Ca", mch: 2, nsym: "O", nch: 2, ms: 1, ns: 1, plain: "CaO", uni: "CaO" },
    { name: "sodium sulfide", metalName: "sodium", nonName: "sulfur", msym: "Na", mch: 1, nsym: "S", nch: 2, ms: 2, ns: 1, plain: "Na2S", uni: "Na\u2082S" },
    { name: "potassium oxide", metalName: "potassium", nonName: "oxygen", msym: "K", mch: 1, nsym: "O", nch: 2, ms: 2, ns: 1, plain: "K2O", uni: "K\u2082O" },
    { name: "magnesium oxide", metalName: "magnesium", nonName: "oxygen", msym: "Mg", mch: 2, nsym: "O", nch: 2, ms: 1, ns: 1, plain: "MgO", uni: "MgO" },
    { name: "calcium fluoride", metalName: "calcium", nonName: "fluorine", msym: "Ca", mch: 2, nsym: "F", nch: 1, ms: 1, ns: 2, plain: "CaF2", uni: "CaF\u2082" },
    { name: "aluminum chloride", metalName: "aluminum", nonName: "chlorine", msym: "Al", mch: 3, nsym: "Cl", nch: 1, ms: 1, ns: 3, plain: "AlCl3", uni: "AlCl\u2083" },
    { name: "sodium oxide", metalName: "sodium", nonName: "oxygen", msym: "Na", mch: 1, nsym: "O", nch: 2, ms: 2, ns: 1, plain: "Na2O", uni: "Na\u2082O" },
    { name: "lithium sulfide", metalName: "lithium", nonName: "sulfur", msym: "Li", mch: 1, nsym: "S", nch: 2, ms: 2, ns: 1, plain: "Li2S", uni: "Li\u2082S" },
    { name: "magnesium chloride", metalName: "magnesium", nonName: "chlorine", msym: "Mg", mch: 2, nsym: "Cl", nch: 1, ms: 1, ns: 2, plain: "MgCl2", uni: "MgCl\u2082" },
    { name: "barium chloride", metalName: "barium", nonName: "chlorine", msym: "Ba", mch: 2, nsym: "Cl", nch: 1, ms: 1, ns: 2, plain: "BaCl2", uni: "BaCl\u2082" },
    { name: "aluminum sulfide", metalName: "aluminum", nonName: "sulfur", msym: "Al", mch: 3, nsym: "S", nch: 2, ms: 2, ns: 3, plain: "Al2S3", uni: "Al\u2082S\u2083" },
    { name: "calcium sulfide", metalName: "calcium", nonName: "sulfur", msym: "Ca", mch: 2, nsym: "S", nch: 2, ms: 1, ns: 1, plain: "CaS", uni: "CaS" },
    { name: "potassium sulfide", metalName: "potassium", nonName: "sulfur", msym: "K", mch: 1, nsym: "S", nch: 2, ms: 2, ns: 1, plain: "K2S", uni: "K\u2082S" },
    { name: "sodium chloride", metalName: "sodium", nonName: "chlorine", msym: "Na", mch: 1, nsym: "Cl", nch: 1, ms: 1, ns: 1, plain: "NaCl", uni: "NaCl" },
    { name: "zinc sulfide", metalName: "zinc", nonName: "sulfur", msym: "Zn", mch: 2, nsym: "S", nch: 2, ms: 1, ns: 1, plain: "ZnS", uni: "ZnS" },
    { name: "magnesium fluoride", metalName: "magnesium", nonName: "fluorine", msym: "Mg", mch: 2, nsym: "F", nch: 1, ms: 1, ns: 2, plain: "MgF2", uni: "MgF\u2082" },
    { name: "lithium oxide", metalName: "lithium", nonName: "oxygen", msym: "Li", mch: 1, nsym: "O", nch: 2, ms: 2, ns: 1, plain: "Li2O", uni: "Li\u2082O" }
  ];
  var it = pick(items);
  var charges = cap(it.metalName) + " ions carry a " + it.mch + "+ charge and " + it.nonName + " ions carry a " + it.nch + "- charge.";
  var stems = [
    "Write the chemical formula for " + it.name + ". " + charges,
    cap(it.name) + " is a binary ionic compound. " + charges + " Write its chemical formula.",
    "Using charge balance, write the formula for the binary ionic compound " + it.name + ". " + charges
  ];
  var answers = it.uni === it.plain ? [it.uni] : [it.uni, it.plain];
  var total = it.mch * it.ms;
  return textq(
    pick(stems),
    answers,
    "Cross the charge numbers, without their signs, to get the subscripts, then reduce to the lowest whole numbers if needed. The total positive charge is " + it.ms + " x " + it.mch + " = " + total + " and the total negative charge is " + it.ns + " x " + it.nch + " = " + total + ", so the charges balance. The formula is <b>" + it.uni + "</b>.",
    { name: it.name, f: it.plain });
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
});

E("br-b3-molecular-poly", 4, ["B.3"], 2, "gen", function () {
  var items = [
    { f: "CO", fam: "molecular", correct: "carbon monoxide", d: ["carbon oxide", "carbon dioxide", "monocarbon monoxide"] },
    { f: "CO\u2082", fam: "molecular", correct: "carbon dioxide", d: ["carbon monoxide", "carbon oxide", "dicarbon dioxide"] },
    { f: "SO\u2082", fam: "molecular", correct: "sulfur dioxide", d: ["sulfur monoxide", "sulfur oxide", "disulfur dioxide"] },
    { f: "SO\u2083", fam: "molecular", correct: "sulfur trioxide", d: ["sulfur dioxide", "sulfur oxide", "trisulfur trioxide"] },
    { f: "NO", fam: "molecular", correct: "nitrogen monoxide", d: ["nitrogen oxide", "nitrogen dioxide", "mononitrogen monoxide"] },
    { f: "NO\u2082", fam: "molecular", correct: "nitrogen dioxide", d: ["nitrogen monoxide", "nitrogen oxide", "dinitrogen dioxide"] },
    { f: "N\u2082O", fam: "molecular", correct: "dinitrogen monoxide", d: ["nitrogen monoxide", "dinitrogen oxide", "nitrogen dioxide"] },
    { f: "N\u2082O\u2084", fam: "molecular", correct: "dinitrogen tetroxide", d: ["dinitrogen oxide", "nitrogen tetroxide", "dinitrogen dioxide"] },
    { f: "PCl\u2083", fam: "molecular", correct: "phosphorus trichloride", d: ["phosphorus chloride", "phosphorus dichloride", "triphosphorus trichloride"] },
    { f: "PCl\u2085", fam: "molecular", correct: "phosphorus pentachloride", d: ["phosphorus chloride", "phosphorus tetrachloride", "monophosphorus pentachloride"] },
    { f: "CCl\u2084", fam: "molecular", correct: "carbon tetrachloride", d: ["carbon chloride", "carbon trichloride", "monocarbon tetrachloride"] },
    { f: "CS\u2082", fam: "molecular", correct: "carbon disulfide", d: ["carbon sulfide", "carbon monosulfide", "dicarbon disulfide"] },
    { f: "BF\u2083", fam: "molecular", correct: "boron trifluoride", d: ["boron fluoride", "boron difluoride", "triboron trifluoride"] },
    { f: "SiO\u2082", fam: "molecular", correct: "silicon dioxide", d: ["silicon monoxide", "silicon oxide", "disilicon dioxide"] },
    { f: "NaNO\u2083", fam: "polyatomic", correct: "sodium nitrate", d: ["sodium nitrite", "monosodium nitrate", "sodium nitride"] },
    { f: "KNO\u2083", fam: "polyatomic", correct: "potassium nitrate", d: ["potassium nitrite", "monopotassium nitrate", "potassium nitride"] },
    { f: "NaOH", fam: "polyatomic", correct: "sodium hydroxide", d: ["sodium hydride", "monosodium hydroxide", "sodium hydroxite"] },
    { f: "Ca(OH)\u2082", fam: "polyatomic", correct: "calcium hydroxide", d: ["calcium dihydroxide", "calcium hydride", "dicalcium hydroxide"] },
    { f: "K\u2082SO\u2084", fam: "polyatomic", correct: "potassium sulfate", d: ["potassium sulfite", "dipotassium sulfate", "potassium sulfide"] },
    { f: "MgSO\u2084", fam: "polyatomic", correct: "magnesium sulfate", d: ["magnesium sulfite", "magnesium sulfide", "monomagnesium sulfate"] },
    { f: "CaCO\u2083", fam: "polyatomic", correct: "calcium carbonate", d: ["calcium carbonite", "calcium carbide", "monocalcium carbonate"] },
    { f: "Na\u2082CO\u2083", fam: "polyatomic", correct: "sodium carbonate", d: ["sodium carbonite", "disodium carbonate", "sodium carbide"] },
    { f: "NH\u2084Cl", fam: "polyatomic", correct: "ammonium chloride", d: ["ammonium chlorine", "ammonia chloride", "ammonium chlorite"] },
    { f: "(NH\u2084)\u2082SO\u2084", fam: "polyatomic", correct: "ammonium sulfate", d: ["ammonium sulfite", "ammonium sulfide", "diammonium sulfate"] }
  ];
  var it = pick(items);
  var stems = [
    "What is the name of the compound with the formula " + it.f + "?",
    "Name the compound " + it.f + ".",
    "Choose the correct name for the compound " + it.f + "."
  ];
  var sol = it.fam === "molecular"
    ? "Molecular compounds use prefixes to state how many atoms of each element are present, and the second element ends in ide. Mono is dropped from the first element, so " + it.f + " is <b>" + it.correct + "</b>."
    : "In an ionic compound, a polyatomic ion keeps its own name and no prefixes are used. So " + it.f + " is <b>" + it.correct + "</b>.";
  return mcq(pick(stems), it.correct, it.d, sol, { f: it.f, fam: it.fam, shape: it.fam });
});
