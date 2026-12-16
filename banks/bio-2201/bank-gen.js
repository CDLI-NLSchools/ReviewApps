// Bimodal registration, November 20, 2026: the two manifests below register
// this file's strippable entries from the Biology selected response
// classification of the same date. The marks manifest carries each
// entry's written marks; the bimodal manifest carries its
// checkability class, a (online-checkable) or b (print/self-check).
// CRMARKS: bio-gen-54-mark=2
// CRMARKS: bio-gen-54-density=2
// CRMARKS: bio-gen-54-quadrat=2
// CRMARKS: bio-gen-54-change=2
// CRMARKS: bio-gen-52-up=2
// CRMARKS: bio-gen-52-down=2
// CRMARKS: bio-gen-52-lost=2
// CRMARKS: bio-gen-95-total=2
// CRMARKS: bio-gen-95-fov=2
// CRMARKS: bio-gen-95-size=2
// BIMODAL: bio-gen-54-mark=a
// BIMODAL: bio-gen-54-density=a
// BIMODAL: bio-gen-54-quadrat=a
// BIMODAL: bio-gen-54-change=a
// BIMODAL: bio-gen-52-up=a
// BIMODAL: bio-gen-52-down=a
// BIMODAL: bio-gen-52-lost=a
// BIMODAL: bio-gen-95-total=a
// BIMODAL: bio-gen-95-fov=a
// BIMODAL: bio-gen-95-size=a
// Biology 2201 generator families (indicators 5.4, 5.2 and 9.5).
// Each E entry is one parameterized family in the "gen" idiom: values
// and scenarios are drawn fresh on every call, so students can
// practise the same skill with new numbers. The families extend the
// calculation types the review books drill (mark-recapture and other
// sampling estimates, the ten percent law, magnification and field of
// view), with fresh scenarios and values written for this app; no book
// question is copied. Distractors are the classic errors for each
// method. Validated by brute-force draw harness (validate-gen2201.js
// in the build folder): 3000 draws per entry, keys recomputed from
// the stored parameters.

function g2ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
function g2pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function g2fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
function g2mm(x) {
  var s = (Math.round(x * 100) / 100).toFixed(2);
  return s.replace(/\.?0+$/, "");
}

/* ---------- 5.4 Sampling techniques ---------- */

var G2_MARK_SKINS = [
  { sp: "brook trout", place: "a pond", verb: "caught, tagged and released" },
  { sp: "snowshoe hares", place: "a woodlot", verb: "live-trapped, ear-tagged and released" },
  { sp: "leopard frogs", place: "a marsh", verb: "caught, marked and released" },
  { sp: "song sparrows", place: "a coastal headland", verb: "netted, banded and released" },
  { sp: "meadow voles", place: "a pasture", verb: "live-trapped, marked and released" }
];
E("bio-gen-54-mark", 1, ["5.4"], 2, "gen", function () {
  var skin = g2pick(G2_MARK_SKINS), M = 0, C = 0, R = 0, N = 0, d1 = 0, d2 = 0, d3 = 0, okk = false;
  for (var t = 0; t < 500 && !okk; t++) {
    M = g2pick([40, 50, 60, 75, 80, 100, 120, 150]);
    C = g2pick([20, 24, 25, 30, 32, 40, 48, 50, 60]);
    R = g2pick([4, 5, 6, 8, 10, 12]);
    if ((M * C) % R !== 0) continue;
    N = M * C / R;
    d1 = Math.round(M * R / C);
    d2 = M + C - R;
    d3 = N + (C - R);
    okk = N > C && N <= 2400 && d1 > 0 && d1 !== N && d2 !== N && d3 !== N && d1 !== d2 && d1 !== d3 && d2 !== d3;
  }
  if (!okk) { M = 80; C = 40; R = 8; N = 400; d1 = 16; d2 = 112; d3 = 432; }
  return mcq("To estimate the number of " + skin.sp + " in " + skin.place + ", researchers " + skin.verb + " " + M +
    " of them. A second sample of " + C + " contained " + R + " marked individuals. What is the best estimate of the total population?",
    String(N), [String(d1), String(d2), String(d3)],
    "Mark-recapture: the marked fraction in the second sample estimates the marked fraction in the whole population, so " +
    R + "/" + C + " = " + M + "/N. Solving, N = " + M + " x " + C + " / " + R + " = " + g2fmt(N) + ".",
    { M: M, C: C, R: R, N: N });
});

E("bio-gen-54-density", 1, ["5.4"], 2, "gen", function () {
  var skins = ["barnacles on a rocky shore plot", "dandelions in a meadow plot",
    "mussels in an intertidal plot", "spruce seedlings in a forest plot", "periwinkles on a beach plot"];
  var D = g2pick([3, 4, 5, 6, 8, 10, 12, 15, 20, 25]);
  var A = g2pick([20, 25, 40, 50, 80, 100, 200, 250]);
  var N = D * A;
  return mcq("A researcher counts " + g2fmt(N) + " " + g2pick(skins) + " covering " + A + " m\u00B2. What is the population density?",
    D + " per m\u00B2", [g2mm(1 / D) + " per m\u00B2", (D * 10) + " per m\u00B2", g2fmt(N) + " per m\u00B2"],
    "Population density = number of organisms / area = " + g2fmt(N) + " / " + A + " = " + D + " organisms per m\u00B2.",
    { N: N, A: A, D: D });
});

E("bio-gen-54-quadrat", 1, ["5.4"], 2, "gen", function () {
  var m = g2ri(3, 9);
  var offs = [-2, -1, 0, 1, 2];
  for (var i = offs.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = offs[i]; offs[i] = offs[j]; offs[j] = tmp; }
  var counts = offs.map(function (o) { return m + o; });
  var sum = counts.reduce(function (a, b) { return a + b; }, 0);
  var A = g2pick([400, 600, 800, 1000, 1200, 2000]);
  var est = m * A;
  var plant = g2pick(["dandelions", "clover plants", "wild strawberry plants", "buttercups"]);
  return mcq("A student samples " + plant + " in a field of " + g2fmt(A) + " m\u00B2 using five 1 m\u00B2 quadrats. The counts are " +
    counts.join(", ") + ". What is the best estimate of the total number of " + plant + " in the field?",
    g2fmt(est), [g2fmt(sum * A), g2fmt(m * A / 5), g2fmt(m * A * 2)],
    "Mean per quadrat = (" + counts.join(" + ") + ") / 5 = " + m + " per m\u00B2. Scale up to the whole field: " +
    m + " x " + g2fmt(A) + " = " + g2fmt(est) + ".",
    { counts: counts, A: A, mean: m, est: est });
});

E("bio-gen-54-change", 1, ["5.4"], 2, "gen", function () {
  var N0 = 0, B = 0, D = 0, I = 0, E = 0, N1 = 0, d1 = 0, d2 = 0, d3 = 0, okk = false;
  for (var t = 0; t < 500 && !okk; t++) {
    N0 = g2ri(16, 38) * 25;
    B = g2ri(12, 36) * 5; D = g2ri(8, 28) * 5; I = g2ri(2, 18) * 5; E = g2ri(2, 18) * 5;
    N1 = N0 + B - D + I - E;
    d1 = N0 + B - D + I + E;
    d2 = N0 + B - D;
    d3 = N0 + B + D + I - E;
    okk = I !== E && N1 > 100 && d1 !== N1 && d2 !== N1 && d3 !== N1 && d1 !== d2 && d1 !== d3 && d2 !== d3;
  }
  var sp = g2pick(["snowshoe hares", "red squirrels", "meadow voles", "white-tailed deer"]);
  var net = B + I - D - E;
  return mcq("A population of " + sp + " in a study area starts the year with " + g2fmt(N0) + " individuals. Over the year there are " +
    B + " births, " + D + " deaths, " + I + " immigrants and " + E + " emigrants. What is the population at the end of the year?",
    g2fmt(N1), [g2fmt(d1), g2fmt(d2), g2fmt(d3)],
    "Population change = (births + immigration) - (deaths + emigration) = (" + B + " + " + I + ") - (" + D + " + " + E + ") = " +
    net + ". New population = " + g2fmt(N0) + (net < 0 ? " - " + (-net) : " + " + net) + " = " + g2fmt(N1) + ".",
    { N0: N0, B: B, D: D, I: I, E: E, N1: N1 });
});

/* ---------- 5.2 The ten percent law ---------- */

var G2_E0 = [20000, 50000, 80000, 120000, 250000, 400000, 600000, 1000000];
var G2_LEVELS = ["primary consumers", "secondary consumers", "tertiary consumers"];
E("bio-gen-52-up", 1, ["5.2"], 2, "gen", function () {
  var E0 = g2pick(G2_E0);
  var n = g2ri(1, 3);
  var E = E0 / Math.pow(10, n);
  var lin = E0 * (1 - 0.1 * n);
  var fac = []; for (var fi = 0; fi < n; fi++) fac.push("0.1");
  return mcq("The producers in an ecosystem store " + g2fmt(E0) + " kJ of energy. Using the ten percent law, how much of this energy is available to the " +
    G2_LEVELS[n - 1] + "?",
    g2fmt(E) + " kJ", [g2fmt(E * 10) + " kJ", g2fmt(E / 10) + " kJ", g2fmt(lin) + " kJ"],
    "Only about 10% of the energy at one trophic level passes to the next. The " + G2_LEVELS[n - 1] + " are " + n +
    (n === 1 ? " transfer" : " transfers") + " from the producers, so the energy is " + g2fmt(E0) + " x " + fac.join(" x ") + " = " + g2fmt(E) + " kJ.",
    { E0: E0, n: n, E: E });
});

E("bio-gen-52-down", 1, ["5.2"], 2, "gen", function () {
  var n = g2ri(2, 3);
  var Et = g2pick([150, 240, 300, 450, 600, 900, 1200]);
  var E0 = Et * Math.pow(10, n);
  var tens = []; for (var ti = 0; ti < n; ti++) tens.push("10");
  return mcq("A population of " + G2_LEVELS[n - 1] + " receives " + g2fmt(Et) + " kJ of energy. Using the ten percent law, how much energy must the producers have stored to support them?",
    g2fmt(E0) + " kJ", [g2fmt(Et * Math.pow(10, n - 1)) + " kJ", g2fmt(Et * Math.pow(10, n + 1)) + " kJ", g2fmt(Et * 10 * n) + " kJ"],
    "Work backwards: each trophic level passes on only about 10%, so the level below needed 10 times as much. The " +
    G2_LEVELS[n - 1] + " are " + n + " transfers from the producers, so producer energy = " + g2fmt(Et) + " x " + tens.join(" x ") + " = " + g2fmt(E0) + " kJ.",
    { Et: Et, n: n, E0: E0 });
});

E("bio-gen-52-lost", 1, ["5.2"], 2, "gen", function () {
  var E0 = g2pick(G2_E0);
  var lost = E0 * 0.9;
  return mcq("The producers in a food chain store " + g2fmt(E0) + " kJ of energy. How much of this energy is NOT passed on to the primary consumers?",
    g2fmt(lost) + " kJ", [g2fmt(E0 * 0.1) + " kJ", g2fmt(E0 - 10) + " kJ", g2fmt(E0 * 0.81) + " kJ"],
    "The primary consumers receive only about 10% of the producers' energy: 0.1 x " + g2fmt(E0) + " = " + g2fmt(E0 * 0.1) +
    " kJ. The rest is lost as heat, waste and the producers' own life processes: " + g2fmt(E0) + " - " + g2fmt(E0 * 0.1) + " = " + g2fmt(lost) + " kJ (90%).",
    { E0: E0, lost: lost });
});

/* ---------- 9.5 Magnification and field of view ---------- */

E("bio-gen-95-total", 2, ["9.5"], 2, "gen", function () {
  var obj = g2pick([4, 10, 40, 60]);
  var tot = 10 * obj;
  return mcq("A microscope has a 10x ocular lens and a " + obj + "x objective lens in place. What is the total magnification?",
    tot + "x", [(10 + obj) + "x", obj + "x", (tot * 10) + "x"],
    "Total magnification = ocular x objective = 10 x " + obj + " = " + tot + "x.",
    { ocular: 10, obj: obj, tot: tot });
});

E("bio-gen-95-fov", 2, ["9.5"], 2, "gen", function () {
  var F1 = g2pick([2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0]);
  var M2 = g2pick([100, 200, 400]);
  var F2 = F1 * 40 / M2;
  return mcq("At a total magnification of 40x, a microscope's field of view is " + g2mm(F1) + " mm. What is the field of view at " + M2 + "x?",
    g2mm(F2) + " mm", [g2mm(F1 * M2 / 40) + " mm", g2mm(F1 / 2) + " mm", g2mm(F1) + " mm"],
    "Field of view shrinks in inverse proportion to magnification: FOV at " + M2 + "x = " + g2mm(F1) + " x (40 / " + M2 + ") = " + g2mm(F2) + " mm.",
    { F1: F1, M1: 40, M2: M2, F2: F2 });
});

E("bio-gen-95-size", 2, ["9.5"], 2, "gen", function () {
  var pairs = [[1.8, 3], [1.8, 6], [2.0, 4], [2.0, 5], [2.0, 8], [2.4, 3], [2.4, 4], [2.4, 6], [2.4, 8],
    [3.0, 3], [3.0, 5], [3.0, 6], [3.6, 4], [3.6, 6], [3.6, 8], [4.0, 4], [4.0, 5], [4.0, 8], [4.5, 3], [4.5, 5], [4.5, 6]];
  var pr = g2pick(pairs);
  var F = pr[0], k = pr[1], size = F / k;
  var org = g2pick(["bacteria", "paramecia", "yeast cells", "amoebas"]);
  return mcq("Under a microscope, the diameter of the field of view is " + g2mm(F) + " mm. About " + k + " " + org +
    " fit side by side across the field. What is the approximate size of one organism?",
    g2mm(size) + " mm", [g2mm(F * k) + " mm", g2mm(F) + " mm", g2mm(size * 2) + " mm"],
    "One organism spans about 1/" + k + " of the field: " + g2mm(F) + " / " + k + " = " + g2mm(size) + " mm.",
    { F: F, k: k, size: size });
});
