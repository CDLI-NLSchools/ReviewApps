// Math 3200 Unit 8 Logarithmic Functions question bank
// CRMARKS: u8-convert-form=1
// CRMARKS: u8-estimate-approx=1
// CRMARKS: u8-exact-value=1
// CRMARKS: u8-extraneous=3
// CRMARKS: u8-finance-periods=2
// CRMARKS: u8-growth-time=2
// CRMARKS: u8-inverse-graph=1
// CRMARKS: u8-laws-equivalent=2
// CRMARKS: u8-log-scales=2
// CRMARKS: u8-model-log=3
// CRMARKS: u8-sketch-log=1
// CRMARKS: u8-solve-exp-logs=2
// CRMARKS: u8-solve-log-eq=2
// CRMARKS: u8-transformed-log=1
// CRMARKS: u8-transformed-log-features=1
// CRMARKS: u8-wcr-log-difference=5
// CRMARKS: u8-wcr-laws-evaluate=5
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-laws-illustrate=2
// CRMARKS: u8-laws-error=3
// CRMARKS: u8-add-exact-log-value=2
// BIMODAL: u8-model-log=b
// BIMODAL: u8-laws-equivalent=b
// BIMODAL: u8-extraneous=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-laws-illustrate=b
// BIMODAL: u8-laws-error=b
// BIMODAL: u8-add-exact-log-value=a
/* ================= Unit 8: Logarithmic Functions ================= */
/* Unit 8: Logarithmic Functions. All helpers are u8-prefixed. */
function u8L(b, arg){ return "\\log_{" + b + "} " + arg; }
function u8pow(b, e){ return (b < 0 ? "(" + b + ")" : "" + b) + "^{" + e + "}"; }
function u8frac(n, d){ return "\\frac{" + n + "}{" + d + "}"; }
function u8sgn(v){ return v >= 0 ? " + " + v : " - " + (-v); }
function u8argPM(a, s){ return s > 0 ? "(x + " + a + ")" : "(x - " + a + ")"; }
var u8LOG10S = {"2":"0.301","3":"0.477","4":"0.602","5":"0.699","7":"0.845","8":"0.903","9":"0.954"};
var u8RES = {"6":"0.778","11":"1.041","12":"1.079","13":"1.114","14":"1.146","15":"1.176","17":"1.230","18":"1.255","19":"1.279","20":"1.301","21":"1.322","22":"1.342","25":"1.398","26":"1.415","30":"1.477","33":"1.519","35":"1.544","40":"1.602","45":"1.653","50":"1.699","55":"1.740","60":"1.778","70":"1.845","80":"1.903","90":"1.954","100":"2.000"};
var u8LOG2S = {"3":"1.585","5":"2.322","7":"2.807","9":"3.170","11":"3.459","13":"3.700","15":"3.907","17":"4.087","19":"4.248","21":"4.392","25":"4.644","27":"4.755"};
function u8tuples(){
  var out = [], seen = {};
  [2,3,5].forEach(function(b){
    for (var k = 1; k <= 7; k++){
      var v = Math.pow(b, k); if (v > 256) continue;
      var r, d, s, t, a;
      for (r = 2; r <= 40; r++){
        if (v % r) continue;
        d = v / r; if (d < 1 || d >= r) continue;
        a = r - d; if (a < 1 || a > 12) continue;
        var key = b + "," + k + ",-" + a; if (seen[key]) continue; seen[key] = 1;
        out.push({fam:"minus", b:b, k:k, a:a, r:r, r2:-d, v:v});
      }
      for (s = 1; s * s < v; s++){
        if (v % s) continue;
        t = v / s; a = t - s; if (a < 1 || a > 12) continue;
        var key2 = b + "," + k + ",+" + a; if (seen[key2]) continue; seen[key2] = 1;
        out.push({fam:"plus", b:b, k:k, a:a, r:s, r2:-t, v:v});
      }
    }
  });
  return out;
}
function u8logFig(bv,showEq){ /* graph of y = log base bv of x, landmarks (1, 0) and (bv, 1) marked (Tranche 4). showEq prints the asymptote equation; callers pass it only where the question does not ask the asymptote or the domain (fig-honesty-B) */
  var x1=Math.max(Math.pow(bv,2),Math.pow(bv,-2))+1;
  var gx=x1>60?10:x1>20?5:x1>8?2:1;
  return functionPlotSVG(function(x){return Math.log(x)/Math.log(bv);},0,x1,-2.4,2.4,{gx:gx,gy:1,labelX:true,labelY:true,asymX:0,showAsymptoteEquations:!!showEq,points:[[1,0],[bv,1]]});
}
function u8tlogFig(b,a,h,k,showEq){ /* graph of y = a log_b(x - h) + k with its asymptote and the point at x = h + b marked (Tranche 4). showEq as in u8logFig: never on an asymptote or domain ask */
  var fn=function(x){return a*Math.log(x-h)/Math.log(b)+k;};
  var y0=Math.floor(Math.min(-2*a+k,2*a+k)-1), y1=Math.ceil(Math.max(-2*a+k,2*a+k)+1);
  var gx=(b===10)?10:(b===5)?5:1;
  return functionPlotSVG(fn,h,h+b*b,y0,y1,{gx:gx,gy:1,labelX:true,labelY:true,asymX:h,showAsymptoteEquations:!!showEq,points:[[h+b,a+k]]});
}
function u8invSVG(c){
  var ox = 70, oy = 135, u = 20, tmax = c === 2 ? 2.3 : 1.6;
  function PX(x){ return (ox + x * u).toFixed(1); }
  function PY(y){ return (oy - y * u).toFixed(1); }
  var exp = [], log = [], t;
  for (t = -2; t <= tmax + 0.001; t += 0.2){ exp.push(PX(t) + "," + PY(Math.pow(c, t))); log.push(PX(Math.pow(c, t)) + "," + PY(t)); }
  var s = "<svg width=\"240\" height=\"195\" viewBox=\"0 0 240 195\" xmlns=\"http://www.w3.org/2000/svg\">";
  s += "<line x1=\"8\" y1=\"" + oy + "\" x2=\"232\" y2=\"" + oy + "\" stroke=\"#666\" stroke-width=\"1\"/>";
  s += "<line x1=\"" + ox + "\" y1=\"8\" x2=\"" + ox + "\" y2=\"186\" stroke=\"#666\" stroke-width=\"1\"/>";
  s += "<line x1=\"" + PX(-2.6) + "\" y1=\"" + PY(-2.6) + "\" x2=\"" + PX(2.6) + "\" y2=\"" + PY(2.6) + "\" stroke=\"#888\" stroke-width=\"1\" stroke-dasharray=\"4 3\"/>";
  s += "<polyline points=\"" + exp.join(" ") + "\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>";
  s += "<polyline points=\"" + log.join(" ") + "\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>";
  s += "<text x=\"" + PX(tmax) + "\" y=\"" + (PY(Math.pow(c, tmax)) - 4) + "\" font-size=\"11\" fill=\"#2563eb\">y = " + c + "^x</text>";
  s += "<text x=\"" + (PX(Math.pow(c, tmax)) - 62) + "\" y=\"" + (PY(tmax) + 14) + "\" font-size=\"11\" fill=\"#dc2626\">y = log x</text>";
  s += "<text x=\"" + (PX(2.6) - 26) + "\" y=\"" + (PY(2.6) - 4) + "\" font-size=\"11\" fill=\"#555\">y = x</text>";
  s += "</svg>";
  return s;
}

// LEVELBASIS: u8-convert-form=direct recall
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u8-growth-time
// CONTEXT: u8-finance-periods
// CONTEXT: u8-log-scales
// CONTEXT: u8-model-log
E("u8-convert-form",8,["1.1","1.2"],1,"gen",function(){
  var neg = Math.random() < 0.3;
  var mode = neg ? pick(["toExp","toLog"]) : pick(["toExp","toLog","meaning"]);
  var b, e, A, Astr;
  if (neg){ b = ri(2,7); var m = ri(1,3); e = -m; A = Math.pow(b, m); Astr = u8frac(1, A); }
  else { b = ri(2,7); e = pick([2,3,4]); var guard = 0; while (e === b && guard++ < 10) e = pick([2,3,4]); A = Math.pow(b, e); Astr = "" + A; }
  var logEq = u8L(b, Astr) + " = " + e;
  var expEq = u8pow(b, e) + " = " + Astr;
  var sol = "A logarithm is an exponent: \\(" + logEq + "\\) exactly when \\(" + expEq + "\\). The base stays the base, the logarithm itself is the exponent, and the argument is the resulting power.";
  if (mode === "meaning"){
    var corr = "\\(" + b + "\\) raised to the power \\(" + e + "\\) gives \\(" + A + "\\)";
    return mcq("The statement \\(" + logEq + "\\) means that",
      corr,
      ["\\(" + e + "\\) raised to the power \\(" + b + "\\) gives \\(" + A + "\\)",
       "\\(" + b + "\\) raised to the power \\(" + A + "\\) gives \\(" + e + "\\)",
       "\\(" + A + "\\) raised to the power \\(" + b + "\\) gives \\(" + e + "\\)"],
      sol, {mode:mode,shape:({toExp:"to exponential form",toLog:"to logarithmic form",meaning:"meaning"})[mode], b:b, e:e});
  }
  if (mode === "toExp"){
    var dis = neg
      ? ["\\(" + u8pow(b, -e) + " = " + Astr + "\\)",
         "\\(" + u8pow(b, e) + " = " + A + "\\)",
         "\\(" + u8pow(-e, b) + " = " + A + "\\)"]
      : ["\\(" + u8pow(e, b) + " = " + Astr + "\\)",
         "\\(" + u8pow(b, A) + " = " + e + "\\)",
         "\\(" + u8pow(A, b) + " = " + e + "\\)"];
    return mcq("Write \\(" + logEq + "\\) in exponential form.", "\\(" + expEq + "\\)", dis, sol, {mode:mode,shape:({toExp:"to exponential form",toLog:"to logarithmic form",meaning:"meaning"})[mode], b:b, e:e});
  }
  var dis2 = neg
    ? ["\\(" + u8L(b, Astr) + " = " + (-e) + "\\)",
       "\\(" + u8L(b, "" + A) + " = " + e + "\\)",
       "\\(" + u8L(b, "" + A) + " = " + b + "\\)"]
    : ["\\(" + u8L(e, Astr) + " = " + b + "\\)",
       "\\(" + u8L(b, "" + e) + " = " + A + "\\)",
       "\\(" + u8L(A, "" + b) + " = " + e + "\\)"];
  return mcq("Write \\(" + expEq + "\\) in logarithmic form.", "\\(" + logEq + "\\)", dis2, sol, {mode:mode,shape:({toExp:"to exponential form",toLog:"to logarithmic form",meaning:"meaning"})[mode], b:b, e:e});
});

// LEVELBASIS: u8-exact-value=direct recall
E("u8-exact-value",8,["1.3"],1,"gen",function(){
  var b, Astr, ans, steps;
  if (Math.random() < 0.4){
    var r = pick([2,3,4,5]); b = r * r;
    var k = pick([-5,-3,-1,1,3,5]);
    Astr = k > 0 ? "" + Math.pow(r, k) : u8frac(1, Math.pow(r, -k));
    ans = k / 2;
    steps = "\\(" + b + "^{" + u8frac(k, 2) + "} = \\left(" + r + "^2\\right)^{" + u8frac(k, 2) + "} = " + r + "^{" + k + "} = " + Astr + "\\), so the logarithm is \\(" + u8frac(k, 2) + "\\).";
  } else {
    b = ri(2,10);
    var e = pick([-3,-2,-1,2,3,4]);
    Astr = e > 0 ? "" + Math.pow(b, e) : u8frac(1, Math.pow(b, -e));
    ans = e;
    steps = "\\(" + u8pow(b, e) + " = " + Astr + "\\), so the logarithm, which is the exponent, is \\(" + e + "\\).";
  }
  return numq("Determine the exact value of \\(" + u8L(b, Astr) + "\\).", ans, 0.01,
    "Look for the exponent that produces the argument from the base. " + steps, {b:b, ans:ans});
});

// LEVELBASIS: u8-sketch-log=direct recall
E("u8-sketch-log",8,["4.38"],1,"gen",function(){
  var bases = [{v:2,s:"2"},{v:3,s:"3"},{v:4,s:"4"},{v:5,s:"5"},{v:6,s:"6"},{v:7,s:"7"},{v:10,s:"10"},
               {v:0.5,s:u8frac(1,2)},{v:1/3,s:u8frac(1,3)},{v:0.2,s:u8frac(1,5)}];
  var C = pick(bases), cs = C.s;
  var fn = "y = " + u8L(cs, "x");
  var ask = pick(["xint","asym","valc","val1","domain","range","dir"]);
  if (ask === "xint"){ q=mcq("What is the \\(x\\)-intercept of the graph of \\(" + fn + "\\)?",
    "\\(1\\)", ["\\(0\\)", "\\(" + cs + "\\)", "\\(-1\\)"],
    "The graph crosses the \\(x\\)-axis where \\(" + u8L(cs, "x") + " = 0\\). Since \\(" + cs + "^0 = 1\\), this happens at \\(x = 1\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "asym"){ q=mcq("What is the vertical asymptote of the graph of \\(" + fn + "\\)?",
    "\\(x = 0\\)", ["\\(y = 0\\)", "\\(x = 1\\)", "\\(x = " + cs + "\\)"],
    "The argument \\(x\\) must stay positive, and as \\(x\\) approaches \\(0\\) the values drop without bound, so the graph approaches the line \\(x = 0\\) but never touches it.", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "valc"){ q=mcq("What is the value of \\(" + fn + "\\) at \\(x = " + cs + "\\)?",
    "\\(1\\)", ["\\(0\\)", "\\(" + cs + "\\)", "\\(-1\\)"],
    "A logarithm gives the exponent on its base: \\(" + u8L(cs, cs) + " = 1\\) because \\(" + cs + "^1 = " + cs + "\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "val1"){ q=mcq("What is the value of \\(" + fn + "\\) at \\(x = 1\\)?",
    "\\(0\\)", ["\\(1\\)", "\\(" + cs + "\\)", "undefined"],
    "Since \\(" + cs + "^0 = 1\\), the exponent is \\(0\\): \\(" + u8L(cs, "1") + " = 0\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "domain"){ q=mcq("What is the domain of \\(" + fn + "\\)?",
    "\\(x > 0\\)", ["\\(x \\ge 0\\)", "\\(x < 0\\)", "all real numbers"],
    "A logarithm is defined only for positive arguments, so \\(x > 0\\).", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "range"){ q=mcq("What is the range of \\(" + fn + "\\)?",
    "all real numbers", ["\\(y > 0\\)", "\\(y \\ge 0\\)", "\\(y < 0\\)"],
    "As \\(x\\) grows, the logarithm grows without bound, and as \\(x\\) approaches \\(0\\) it falls without bound, so every real value occurs.", {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q; }
  var inc = C.v > 1;
  var q=mcq("As \\(x\\) increases, the values of \\(" + fn + "\\)",
    inc ? "increase" : "decrease",
    [inc ? "decrease" : "increase", "stay the same", "increase, then decrease"],
    (inc ? "The base \\(" + cs + "\\) is greater than \\(1\\), so larger inputs need larger exponents: the graph rises." : "The base \\(" + cs + "\\) is between \\(0\\) and \\(1\\), so larger inputs need smaller exponents: the graph falls."), {ask:ask, c:cs});q.figure=u8logFig(C.v, ask!=="asym" && ask!=="domain");return q;
});

// LEVELBASIS: u8-estimate-approx=one cued step
E("u8-estimate-approx",8,["1.4","1.8"],1,"gen",function(){
  if (Math.random() < 0.5){
    var b = pick([2,3,5,10]);
    var k = b === 10 ? ri(1,2) : ri(1,3);
    var lo = Math.pow(b, k), hi = Math.pow(b, k + 1);
    var A = ri(lo + 1, hi - 1);
    var expr = u8L(b, "" + A);
    function seg(txt){ return "\\(" + txt + "\\)"; }
    var corr = seg(k + " < " + expr + " < " + (k + 1));
    return mcq("Between which two consecutive integers does \\(" + expr + "\\) lie?",
      corr,
      [seg((k - 1) + " < " + expr + " < " + k),
       seg((k + 1) + " < " + expr + " < " + (k + 2)),
       seg(expr + " = " + k)],
      "Use benchmark powers of the base: \\(" + b + "^{" + k + "} = " + lo + "\\) and \\(" + b + "^{" + (k + 1) + "} = " + hi + "\\). Since \\(" + lo + " < " + A + " < " + hi + "\\), the logarithm lies between \\(" + k + "\\) and \\(" + (k + 1) + "\\).",
      {mode:"bracket",shape:"between integers", b:b, A:A});
  }
  var bb = pick([2,10]);
  var tab = bb === 2 ? u8LOG2S : u8LOG10S;
  var keys = Object.keys(tab);
  var m = pick(keys), vStr = tab[m], v = parseFloat(vStr), mn = Number(m);
  var form = pick(["mul","sq","div","root"]);
  var target, ans, why;
  if (form === "mul"){ var j = ri(1,3); target = "" + (mn * Math.pow(bb, j)); ans = v + j;
    why = "\\(" + target + " = " + m + " \\times " + bb + "^{" + j + "}\\), so by the product law the value is \\(" + vStr + " + " + j + " = " + fmt(ans, 3) + "\\)."; }
  else if (form === "sq"){ target = "" + (mn * mn); ans = 2 * v;
    why = "\\(" + target + " = " + m + "^2\\), so by the power law the value is \\(2 \\times " + vStr + " = " + fmt(ans, 3) + "\\)."; }
  else if (form === "div"){ target = u8frac(m, "" + bb); ans = v - 1;
    why = "The argument is the quotient of \\(" + m + "\\) and \\(" + bb + "\\), and since \\(" + u8L(bb, "" + bb) + " = 1\\), the quotient law gives \\(" + vStr + " - 1 = " + fmt(ans, 3) + "\\)."; }
  else { target = "\\sqrt{" + m + "}"; ans = v / 2;
    why = "A square root is the power \\(\\tfrac{1}{2}\\), so by the power law the value is \\(\\tfrac{1}{2} \\times " + vStr + " = " + fmt(ans, 3) + "\\)."; }
  return numq("Given that \\(" + u8L(bb, m) + " \\approx " + vStr + "\\), determine the approximate value of \\(" + u8L(bb, target) + "\\).",
    ans, 0.02, "Rewrite the argument using the given value. " + why, {mode:"given",shape:"from a given logarithm", bb:bb, m:m, form:form});
});

// LEVELBASIS: u8-laws-illustrate=direct recall
E("u8-laws-illustrate",8,["1.5","1.6"],1,"gen",function(){
  var b = pick([2,3,5,10]);
  var law = pick(["product","quotient","power"]);
  var eq, m, n, p;
  if (law === "product"){ m = ri(2,9); n = ri(2,9); if (m === 2 && n === 2) n = 3; if (m === n && m === b * b) n = n - 1; eq = u8L(b, "" + (m * n)) + " = " + u8L(b, "" + m) + " + " + u8L(b, "" + n); }
  else if (law === "quotient"){ n = ri(2,6); var q = ri(2,6); if (q === 2 && n === 2) n = 3; m = q * n; eq = u8L(b, "" + q) + " = " + u8L(b, "" + m) + " - " + u8L(b, "" + n); }
  else { m = ri(2,6); p = pick([2,3]); eq = u8L(b, "" + Math.pow(m, p)) + " = " + p + u8L(b, "" + m); }
  var lawName = {"product":"the product law","quotient":"the quotient law","power":"the power law"}[law];
  var general = {"product":"\\(\\log_b(mn) = \\log_b m + \\log_b n\\)",
                 "quotient":"\\(\\log_b\\left(\\frac{m}{n}\\right) = \\log_b m - \\log_b n\\)",
                 "power":"\\(\\log_b(m^p) = p \\log_b m\\)"}[law];
  var sol = "The equation is an instance of " + lawName + " of logarithms, " + general + ". Numeric examples like this one are how the laws are first spotted: the same pattern holds for every base and every pair of values.";
  if (Math.random() < 0.5){
    return mcq("The equation \\(" + eq + "\\) illustrates which law of logarithms?",
      lawName, ["the product law","the quotient law","the power law","the change of base law"].filter(function(x){ return x !== lawName; }),
      sol, {mode:"identify", law:law, b:b});
  }
  var corr = "\\(" + eq + "\\)";
  var dis;
  if (law === "product"){
    dis = ["\\(" + u8L(b, "(" + m + " + " + n + ")") + " = " + u8L(b, "" + m) + " + " + u8L(b, "" + n) + "\\)",
           "\\(" + u8L(b, "" + (m * n)) + " = " + u8L(b, "" + m) + " \\cdot " + u8L(b, "" + n) + "\\)",
           "\\(" + u8L(b, u8frac(m, n)) + " = " + u8L(b, "" + m) + " + " + u8L(b, "" + n) + "\\)"];
  } else if (law === "quotient"){
    var qq = m / n;
    dis = ["\\(" + u8L(b, u8frac(m, n)) + " = " + u8L(b, "" + m) + " + " + u8L(b, "" + n) + "\\)",
           "\\(" + u8L(b, "(" + m + " - " + n + ")") + " = " + u8L(b, "" + m) + " - " + u8L(b, "" + n) + "\\)",
           "\\(" + u8L(b, u8frac(m, n)) + " = " + u8L(b, "" + n) + " - " + u8L(b, "" + m) + "\\)"];
  } else {
    var pp = ((m === 4 || m === 2) && p === 2) ? 3 : p;
    if (pp === m) pp = pp === 2 ? 3 : 2;
    dis = ["\\(" + u8L(b, "" + Math.pow(m, pp)) + " = \\left(" + u8L(b, "" + m) + "\\right)^{" + pp + "}\\)",
           "\\(" + u8L(b, "" + Math.pow(m, pp)) + " = " + u8L(b, "" + m) + " + " + u8L(b, "" + pp) + "\\)",
           "\\(" + u8L(b, "" + Math.pow(pp, m)) + " = " + pp + u8L(b, "" + m) + "\\)"];
    if (pp !== p){ eq = u8L(b, "" + Math.pow(m, pp)) + " = " + pp + u8L(b, "" + m); corr = "\\(" + eq + "\\)"; }
  }
  return mcq("Which equation illustrates " + lawName + " of logarithms?", corr, dis, sol, {mode:"pick", law:law, b:b});
});

// LEVELBASIS: u8-laws-equivalent=taught procedure, multi-step
E("u8-laws-equivalent",8,["1.7"],2,"gen",function(){
  var b = pick([2,3,5,10]);
  var VS = pick([["x","y","z"],["m","n","p"],["a","b","c"],["p","q","r"]]);
  var X = VS[0], Y = VS[1], Z = VS[2];
  var E1 = ri(2,4), E2 = ri(2,4), E3 = ri(2,4);
  var single = "\\(" + u8L(b, "\\left(" + u8frac(X + "^{" + E1 + "} " + Y + "^{" + E2 + "}", Z + "^{" + E3 + "}") + "\\right)") + "\\)";
  var expanded = "\\(" + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + "\\)";
  var steps = "\\[ \\begin{aligned} " + u8L(b, "\\left(" + u8frac(X + "^{" + E1 + "} " + Y + "^{" + E2 + "}", Z + "^{" + E3 + "}") + "\\right)") + " &= " + u8L(b, "\\left(" + X + "^{" + E1 + "} " + Y + "^{" + E2 + "}\\right)") + " - " + u8L(b, "\\left(" + Z + "^{" + E3 + "}\\right)") + " \\\\ &= " + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + " \\end{aligned} \\]";
  if (Math.random() < 0.5){
    return mcq("Which expression is equivalent to " + single + "?",
      expanded,
      ["\\(" + E1 + u8L(b, X) + " + " + E2 + u8L(b, Y) + " + " + E3 + u8L(b, Z) + "\\)",
       "\\(" + u8L(b, X) + " + " + u8L(b, Y) + " - " + u8L(b, Z) + "\\)",
       "\\(" + E1 + u8L(b, X) + " - " + E2 + u8L(b, Y) + " - " + E3 + u8L(b, Z) + "\\)"],
      "Apply the quotient law, then the product law, then the power law: " + steps + " The quotient contributes the subtraction, and each exponent becomes a coefficient.",
      {mode:"expand",shape:"expand", b:b});
  }
  return mcq("Which single logarithm is equivalent to " + expanded + "?",
    single,
    ["\\(" + u8L(b, "\\left(" + X + "^{" + E1 + "} " + Y + "^{" + E2 + "} " + Z + "^{" + E3 + "}\\right)") + "\\)",
     "\\(" + u8L(b, "\\left(" + u8frac(Z + "^{" + E3 + "}", X + "^{" + E1 + "} " + Y + "^{" + E2 + "}") + "\\right)") + "\\)",
     "\\(" + u8L(b, "\\left(" + u8frac("(" + E1 + X + ")(" + E2 + Y + ")", "(" + E3 + Z + ")") + "\\right)") + "\\)"],
    "Reverse the laws: each coefficient becomes an exponent (power law), the sum becomes a product (product law), and the subtracted term goes to the denominator (quotient law): " + steps,
    {mode:"condense",shape:"condense", b:b});
});

// LEVELBASIS: u8-solve-exp-logs=taught procedure, multi-step
E("u8-solve-exp-logs",8,["4.28"],2,"gen",function(){
  var b = pick([2,3,4,5,7,8,9]);
  var blogS = u8LOG10S["" + b], blog = parseFloat(blogS);
  var keys = Object.keys(u8RES).filter(function(c){ return Number(c) !== b && Number(c) !== b * b; });
  var c = pick(keys), clogS = u8RES[c], clog = parseFloat(clogS);
  var ans = clog / blog;
  var steps, prompt;
  if (Math.random() < 0.5){
    var A = pick([2,3,4,5,6]), C = A * Number(c);
    prompt = "Solve \\(" + A + " \\cdot " + u8pow(b, "x") + " = " + C + "\\). Use \\(\\log " + b + " \\approx " + blogS + "\\) and \\(\\log " + c + " \\approx " + clogS + "\\). Give your answer to two decimal places.";
    steps = "\\[ \\begin{aligned} " + A + " \\cdot " + u8pow(b, "x") + " &= " + C + " \\\\ " + u8pow(b, "x") + " &= " + c + " \\\\ x \\log " + b + " &= \\log " + c + " \\\\ x &= \\frac{\\log " + c + "}{\\log " + b + "} \\approx \\frac{" + clogS + "}{" + blogS + "} \\approx " + fmt(ans, 2) + " \\end{aligned} \\]";
  } else {
    prompt = "Solve \\(" + u8pow(b, "x") + " = " + c + "\\). Use \\(\\log " + b + " \\approx " + blogS + "\\) and \\(\\log " + c + " \\approx " + clogS + "\\). Give your answer to two decimal places.";
    steps = "\\[ \\begin{aligned} " + u8pow(b, "x") + " &= " + c + " \\\\ x \\log " + b + " &= \\log " + c + " \\\\ x &= \\frac{\\log " + c + "}{\\log " + b + "} \\approx \\frac{" + clogS + "}{" + blogS + "} \\approx " + fmt(ans, 2) + " \\end{aligned} \\]";
  }
  return numq(prompt, ans, 0.02,
    "The bases cannot be made the same, so take the common logarithm of both sides and use the power law to bring the exponent down: " + steps, {b:b, c:c});
});

// LEVELBASIS: u8-growth-time=recognition test
E("u8-growth-time",8,["4.29"],1,"gen",function(){
  if (Math.random() < 0.55){
    var g = pick([2,3,4]), k = ri(2,6), L = pick([5,10,15,20,30]);
    var unit = pick(["minutes","hours"]);
    var N0 = ri(4,60) * 10, target = N0 * Math.pow(g, k);
    var ans = k * L;
    var ctx = pick([
      "A bacteria culture starts with \\(" + N0 + "\\) cells. The population multiplies by \\(" + g + "\\) every \\(" + L + "\\) " + unit + ". After how many " + unit + " will the population reach \\(" + target + "\\) cells?",
      "A colony of algae starts with \\(" + N0 + "\\) organisms and multiplies by \\(" + g + "\\) every \\(" + L + "\\) " + unit + ". How many " + unit + " does it take for the colony to reach \\(" + target + "\\) organisms?"
    ]);
    return numq(ctx, ans, 0.01,
      "The population must be multiplied by \\(" + g + "\\) a total of \\(" + k + "\\) times, since \\(" + N0 + " \\times " + g + "^{" + k + "} = " + target + "\\). Using logarithms, the number of periods is \\(\\frac{\\log(" + (target / N0) + ")}{\\log " + g + "} = " + k + "\\). At \\(" + L + "\\) " + unit + " per period, the time is \\(" + k + " \\times " + L + " = " + ans + "\\) " + unit + ".",
      {mode:"grow", g:g, k:k});
  }
  var H = pick([4,6,8,12,20]), kk = ri(2,6), hu = pick(["hours","days","years"]);
  var ansD = kk * H;
  return numq("A radioactive sample has a half-life of \\(" + H + "\\) " + hu + ". How many " + hu + " will it take for only \\(" + u8frac(1, Math.pow(2, kk)) + "\\) of the original sample to remain?",
    ansD, 0.01,
    "Each half-life multiplies the amount by \\(\\tfrac{1}{2}\\), and \\(\\left(\\tfrac{1}{2}\\right)^{" + kk + "} = " + u8frac(1, Math.pow(2, kk)) + "\\), so \\(" + kk + "\\) half-lives are needed. Using logarithms, the number of half-lives is \\(\\frac{\\log\\left(" + u8frac(1, Math.pow(2, kk)) + "\\right)}{\\log\\left(\\tfrac{1}{2}\\right)} = " + kk + "\\). The time is \\(" + kk + " \\times " + H + " = " + ansD + "\\) " + hu + ".",
    {mode:"decay", H:H, kk:kk});
});

// LEVELBASIS: u8-finance-periods=taught procedure, multi-step
E("u8-finance-periods",8,["4.31"],2,"gen",function(){
  var RATES = [{i:5, lg:"0.0212", f:"1.05"},{i:6, lg:"0.0253", f:"1.06"},{i:8, lg:"0.0334", f:"1.08"},{i:10, lg:"0.0414", f:"1.10"},{i:12, lg:"0.0492", f:"1.12"}];
  var MULT = [{m:2, lg:"0.3010"},{m:3, lg:"0.4771"},{m:4, lg:"0.6021"},{m:5, lg:"0.6990"}];
  var R = pick(RATES), M = pick(MULT);
  var ans = parseFloat(M.lg) / parseFloat(R.lg);
  var steps = "\\[ \\begin{aligned} \\left(" + R.f + "\\right)^n &= " + M.m + " \\\\ n \\log " + R.f + " &= \\log " + M.m + " \\\\ n &= \\frac{\\log " + M.m + "}{\\log " + R.f + "} \\approx \\frac{" + M.lg + "}{" + R.lg + "} \\approx " + fmt(ans, 1) + " \\end{aligned} \\]";
  var prompt;
  if (Math.random() < 0.5){
    prompt = "An investment earns \\(" + R.i + "\\%\\) per year, compounded annually. How many years will it take for the investment to grow to \\(" + M.m + "\\) times its original value? Use \\(\\log " + R.f + " \\approx " + R.lg + "\\) and \\(\\log " + M.m + " \\approx " + M.lg + "\\). Give your answer to one decimal place.";
  } else {
    var P = pick([400,500,800,1000,1200,2000,2500]), T = P * M.m;
    var name = pick(["Priya","Tom","Aisha","Ben","Sofia","Liam"]);
    prompt = name + " invests $\\(" + P + "\\) at \\(" + R.i + "\\%\\) per year, compounded annually. How many years will it take for the investment to reach $\\(" + T + "\\)? Use \\(\\log " + R.f + " \\approx " + R.lg + "\\) and \\(\\log " + M.m + " \\approx " + M.lg + "\\). Give your answer to one decimal place.";
  }
  return numq(prompt, ans, 0.1,
    "With annual compounding the value is multiplied by \\(" + R.f + "\\) each year, so solve for the number of periods with logarithms: " + steps, {rate:R.i, mult:M.m});
});

// LEVELBASIS: u8-solve-log-eq=taught procedure, multi-step
E("u8-solve-log-eq",8,["4.32"],2,"gen",function(){
  if (Math.random() < 0.5){
    var b = pick([2,3,4,5]), k = ri(1,3), a = ri(1,9), s = pick([1,-1]), x;
    var guard = 0;
    while (guard++ < 40){ x = s > 0 ? Math.pow(b, k) - a : Math.pow(b, k) + a; if (x > 0) break; a = ri(1,9); }
    var argS = s > 0 ? "(x + " + a + ")" : "(x - " + a + ")";
    return numq("Solve \\(" + u8L(b, argS) + " = " + k + "\\).", x, 0.01,
      "Rewrite the equation in exponential form and solve: \\[ \\begin{aligned} " + argS + " &= " + b + "^{" + k + "} = " + Math.pow(b, k) + " \\\\ x &= " + x + " \\end{aligned} \\] Check: the argument is \\(" + Math.pow(b, k) + " > 0\\), and \\(" + u8L(b, "" + Math.pow(b, k)) + " = " + k + "\\), so the solution checks.",
      {mode:"single", b:b, k:k});
  }
  var T = pick(u8tuples());
  var arg2 = T.fam === "minus" ? "(x - " + T.a + ")" : "(x + " + T.a + ")";
  var eqStr = u8L(T.b, "x") + " + " + u8L(T.b, arg2) + " = " + T.k;
  var mid = T.fam === "minus" ? "x(x - " + T.a + ")" : "x(x + " + T.a + ")";
  var quad = T.fam === "minus" ? "x^2 - " + T.a + "x - " + T.v : "x^2 + " + T.a + "x - " + T.v;
  var fact = "(x - " + T.r + ")(x + " + (-T.r2) + ")";
  return numq("Solve \\(" + eqStr + "\\).", T.r, 0.01,
    "Combine the logarithms with the product law, rewrite in exponential form, and solve the quadratic: \\[ \\begin{aligned} " + u8L(T.b, mid) + " &= " + T.k + " \\\\ " + mid + " &= " + T.b + "^{" + T.k + "} = " + T.v + " \\\\ " + quad + " &= 0 \\\\ " + fact + " &= 0 \\end{aligned} \\] The roots are \\(x = " + T.r + "\\) and \\(x = " + T.r2 + "\\). The negative root makes an argument negative, so it is rejected. Check: both arguments are positive at \\(x = " + T.r + "\\), and the equation holds.",
    {mode:"sum", b:T.b, k:T.k, a:T.a});
});

// LEVELBASIS: u8-log-scales=one cued step
E("u8-log-scales",8,["4.34"],1,"gen",function(){
  var mode = pick(["rdiff","rinv","pdiff","pinv"]);
  if (mode === "rdiff"){
    var M2 = ri(4,7), d = ri(1,4), M1 = M2 + d;
    var place = pick(["Ridge Bay","Port Henry","Cedar Falls","Mill Harbour","Stonebridge"]);
    return numq("An earthquake near " + place + " measured \\(" + M1 + "\\) on the Richter scale. An earlier earthquake in the same region measured \\(" + M2 + "\\). How many times as intense was the stronger earthquake?",
      Math.pow(10, d), 0.01,
      "On the Richter scale, each increase of \\(1\\) means \\(10\\) times the intensity. The magnitudes differ by \\(" + d + "\\), so the intensity ratio is \\(10^{" + d + "} = " + Math.pow(10, d) + "\\).",
      {mode:mode,shape:({pdiff:"pH ratio",pinv:"pH from ratio",rdiff:"Richter ratio",rinv:"Richter difference"})[mode], d:d});
  }
  if (mode === "rinv"){
    var dd = ri(1,5), times = Math.pow(10, dd);
    return numq("One earthquake is \\(" + times + "\\) times as intense as a second earthquake. How much greater is the Richter magnitude of the stronger earthquake?",
      dd, 0.01,
      "Intensity multiplies by \\(10\\) for each step of \\(1\\) on the scale. Since \\(" + times + " = 10^{" + dd + "}\\), the magnitudes differ by \\(" + dd + "\\).",
      {mode:mode,shape:({pdiff:"pH ratio",pinv:"pH from ratio",rdiff:"Richter ratio",rinv:"Richter difference"})[mode], d:dd});
  }
  if (mode === "pdiff"){
    var p1 = ri(2,6), dp = ri(1,4), p2 = p1 + dp; if (p2 > 9) p2 = 9;
    var dpp = p2 - p1;
    return numq("Solution A has a pH of \\(" + p1 + "\\) and solution B has a pH of \\(" + p2 + "\\). How many times as acidic is solution A as solution B?",
      Math.pow(10, dpp), 0.01,
      "On the pH scale, a decrease of \\(1\\) means \\(10\\) times the acidity. The pH values differ by \\(" + dpp + "\\), so solution A is \\(10^{" + dpp + "} = " + Math.pow(10, dpp) + "\\) times as acidic.",
      {mode:mode,shape:({pdiff:"pH ratio",pinv:"pH from ratio",rdiff:"Richter ratio",rinv:"Richter difference"})[mode], d:dpp});
  }
  var pA = pick([1.5,2,2.5,3,3.5,4]), dpn = ri(1,4);
  return numq("Solution A is \\(" + Math.pow(10, dpn) + "\\) times as acidic as solution B. If solution A has a pH of \\(" + pA + "\\), what is the pH of solution B?",
    pA + dpn, 0.01,
    "Being \\(" + Math.pow(10, dpn) + "\\) times as acidic means the pH is \\(" + dpn + "\\) steps lower on the scale, since each step is a factor of \\(10\\). Solution B is less acidic, so its pH is higher: \\(" + pA + " + " + dpn + " = " + (pA + dpn) + "\\).",
    {mode:mode,shape:({pdiff:"pH ratio",pinv:"pH from ratio",rdiff:"Richter ratio",rinv:"Richter difference"})[mode], d:dpn});
});

// LEVELBASIS: u8-transformed-log=taught procedure, multi-step
E("u8-transformed-log",8,["4.39","4.49"],2,"gen",function(){
  var b = pick([2,3,5,10]);
  var a = pick([-3,-2,-1,1,2,3]);
  var h = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var k = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  while (k === h || k === -h) k = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var ask = pick(["xint"]);
  function fnStr(aa, hh, kk){
    var s = "y = ";
    if (aa === -1) s += "-";
    else if (aa !== 1) s += aa;
    s += "\\log_{" + b + "} ";
    s += hh === 0 ? "x" : (hh > 0 ? "(x - " + hh + ")" : "(x + " + (-hh) + ")");
    if (kk > 0) s += " + " + kk; else if (kk < 0) s += " - " + (-kk);
    return s;
  }
  var fn = fnStr(a, h, k);
  var argS = h > 0 ? "(x - " + h + ")" : (h < 0 ? "(x + " + (-h) + ")" : "x");
  if (ask === "xint"){
    var j = pick([-2,-1,1,2]);
    var kk2 = -a * j;
    var fn2 = fnStr(a, h, kk2);
    var ans = h + Math.pow(b, j);
    var q=numq("What is the \\(x\\)-intercept of the graph of \\(" + fn2 + "\\)?", ans, 0.01,
      "Set \\(y = 0\\): \\[ \\begin{aligned} " + (a === -1 ? "-" : "" + a) + u8L(b, argS) + u8sgn(kk2) + " &= 0 \\\\ " + u8L(b, argS) + " &= " + j + " \\\\ " + argS + " &= " + b + "^{" + j + "} = " + fmt(Math.pow(b, j), 3) + " \\\\ x &= " + fmt(ans, 3) + " \\end{aligned} \\] The intercept is \\(x = " + fmt(ans, 3) + "\\).",
      {ask:ask, b:b});q.figure=u8tlogFig(b,a,h,kk2, ask!=="asym" && ask!=="domain");return q;
  }
  if (ask === "asym"){ q=mcq("What is the vertical asymptote of the graph of \\(" + fn + "\\)?",
    "\\(x = " + h + "\\)",
    ["\\(x = " + (-h) + "\\)", "\\(x = " + k + "\\)", "\\(y = " + k + "\\)"],
    "The logarithm is defined only when its argument is positive: \\(" + argS + " > 0\\), so \\(x > " + h + "\\). The graph approaches the line \\(x = " + h + "\\) without ever touching it.",
    {ask:ask, b:b, h:h});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "domain"){ q=mcq("What is the domain of \\(" + fn + "\\)?",
    "\\(x > " + h + "\\)",
    ["\\(x < " + h + "\\)", "\\(x > " + k + "\\)", "all real numbers"],
    "The argument of the logarithm must be positive: \\(" + argS + " > 0\\) gives \\(x > " + h + "\\).",
    {ask:ask, b:b, h:h});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "range"){ q=mcq("What is the range of \\(" + fn + "\\)?",
    "all real numbers",
    ["\\(y > " + k + "\\)", "\\(y < " + k + "\\)", "positive real numbers only"],
    "As \\(" + argS + "\\) approaches \\(0\\), the logarithm falls without bound, and as \\(" + argS + "\\) grows, it rises without bound. The vertical shift and stretch do not bound the values, so every real number occurs.",
    {ask:ask, b:b});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  var q=mcq("The graph of \\(" + fn + "\\) is",
    a > 0 ? "increasing" : "decreasing",
    [a > 0 ? "decreasing" : "increasing", "constant", "first increasing, then decreasing"],
    (a > 0 ? "The coefficient \\(" + a + "\\) is positive and the base \\(" + b + "\\) is greater than \\(1\\), so larger inputs give larger values." : "The coefficient \\(" + a + "\\) is negative, so the base graph is reflected: larger inputs give smaller values."),
    {ask:ask, b:b});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q;
});

// LEVELBASIS: u8-transformed-log-features=direct recall
E("u8-transformed-log-features",8,["4.39","4.49"],1,"gen",function(){
  var b = pick([2,3,5,10]);
  var a = pick([-3,-2,-1,1,2,3]);
  var h = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var k = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  while (k === h || k === -h) k = pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var ask = pick(["asym","domain","range","dir"]);
  function fnStr(aa, hh, kk){
    var s = "y = ";
    if (aa === -1) s += "-";
    else if (aa !== 1) s += aa;
    s += "\\log_{" + b + "} ";
    s += hh === 0 ? "x" : (hh > 0 ? "(x - " + hh + ")" : "(x + " + (-hh) + ")");
    if (kk > 0) s += " + " + kk; else if (kk < 0) s += " - " + (-kk);
    return s;
  }
  var fn = fnStr(a, h, k);
  var argS = h > 0 ? "(x - " + h + ")" : (h < 0 ? "(x + " + (-h) + ")" : "x");
  if (ask === "xint"){
    var j = pick([-2,-1,1,2]);
    var kk2 = -a * j;
    var fn2 = fnStr(a, h, kk2);
    var ans = h + Math.pow(b, j);
    var q=numq("What is the \\(x\\)-intercept of the graph of \\(" + fn2 + "\\)?", ans, 0.01,
      "Set \\(y = 0\\): \\[ \\begin{aligned} " + (a === -1 ? "-" : "" + a) + u8L(b, argS) + u8sgn(kk2) + " &= 0 \\\\ " + u8L(b, argS) + " &= " + j + " \\\\ " + argS + " &= " + b + "^{" + j + "} = " + fmt(Math.pow(b, j), 3) + " \\\\ x &= " + fmt(ans, 3) + " \\end{aligned} \\] The intercept is \\(x = " + fmt(ans, 3) + "\\).",
      {ask:ask,shape:ask, b:b});q.figure=u8tlogFig(b,a,h,kk2, ask!=="asym" && ask!=="domain");return q;
  }
  if (ask === "asym"){ q=mcq("What is the vertical asymptote of the graph of \\(" + fn + "\\)?",
    "\\(x = " + h + "\\)",
    ["\\(x = " + (-h) + "\\)", "\\(x = " + k + "\\)", "\\(y = " + k + "\\)"],
    "The logarithm is defined only when its argument is positive: \\(" + argS + " > 0\\), so \\(x > " + h + "\\). The graph approaches the line \\(x = " + h + "\\) without ever touching it.",
    {ask:ask,shape:ask, b:b, h:h});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "domain"){ q=mcq("What is the domain of \\(" + fn + "\\)?",
    "\\(x > " + h + "\\)",
    ["\\(x < " + h + "\\)", "\\(x > " + k + "\\)", "all real numbers"],
    "The argument of the logarithm must be positive: \\(" + argS + " > 0\\) gives \\(x > " + h + "\\).",
    {ask:ask,shape:ask, b:b, h:h});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  if (ask === "range"){ q=mcq("What is the range of \\(" + fn + "\\)?",
    "all real numbers",
    ["\\(y > " + k + "\\)", "\\(y < " + k + "\\)", "positive real numbers only"],
    "As \\(" + argS + "\\) approaches \\(0\\), the logarithm falls without bound, and as \\(" + argS + "\\) grows, it rises without bound. The vertical shift and stretch do not bound the values, so every real number occurs.",
    {ask:ask,shape:ask, b:b});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q; }
  var q=mcq("The graph of \\(" + fn + "\\) is",
    a > 0 ? "increasing" : "decreasing",
    [a > 0 ? "decreasing" : "increasing", "constant", "first increasing, then decreasing"],
    (a > 0 ? "The coefficient \\(" + a + "\\) is positive and the base \\(" + b + "\\) is greater than \\(1\\), so larger inputs give larger values." : "The coefficient \\(" + a + "\\) is negative, so the base graph is reflected: larger inputs give smaller values."),
    {ask:ask,shape:ask, b:b});q.figure=u8tlogFig(b,a,h,k, ask!=="asym" && ask!=="domain");return q;
});

// LEVELBASIS: u8-model-log=taught procedure, multi-step
E("u8-model-log",8,["4.30"],2,"var",varset([
  function(){
    return mcq("A bacteria culture starts with \\(300\\) cells and the population doubles every \\(4\\) hours. Which function gives the time \\(t\\), in hours, needed for the culture to reach \\(N\\) cells?",
      "\\(t = 4\\log_{2}\\left(\\frac{N}{300}\\right)\\)",
      ["\\(t = \\log_{2}\\left(\\frac{N}{300}\\right)\\)",
       "\\(t = 4\\log_{2}(300N)\\)",
       "\\(N = 300 \\cdot 2^{t/4}\\)"],
      "The population after \\(t\\) hours is \\(N = 300 \\cdot 2^{t/4}\\). Solving for \\(t\\): \\[ \\begin{aligned} 2^{t/4} &= \\frac{N}{300} \\\\ \\frac{t}{4} &= \\log_{2}\\left(\\frac{N}{300}\\right) \\\\ t &= 4\\log_{2}\\left(\\frac{N}{300}\\right) \\end{aligned} \\] The first distractor forgets the \\(4\\) hours per doubling; the last option is the population function, not the time function.",
      {});
  },
  function(){
    return mcq("The pH of a solution is given by \\(\\text{pH} = -\\log[H^+]\\), where \\([H^+]\\) is the hydrogen-ion concentration. Which expression gives \\([H^+]\\) for a solution with pH \\(p\\)?",
      "\\([H^+] = 10^{-p}\\)",
      ["\\([H^+] = 10^{p}\\)", "\\([H^+] = -10^{p}\\)", "\\([H^+] = \\frac{1}{p}\\)"],
      "Solve the model for \\([H^+]\\) by writing it in exponential form: \\[ \\begin{aligned} p &= -\\log[H^+] \\\\ \\log[H^+] &= -p \\\\ [H^+] &= 10^{-p} \\end{aligned} \\] A higher pH means a smaller concentration, so the exponent must be negative.",
      {});
  },
  function(){
    return mcq("An amount \\(P\\) invested at \\(5\\%\\) per year, compounded annually, grows to \\(A\\) after \\(t\\) years. Which equation gives \\(t\\) in terms of \\(A\\) and \\(P\\)?",
      "\\(t = \\frac{\\log(A/P)}{\\log 1.05}\\)",
      ["\\(t = \\log\\left(\\frac{A}{P}\\right) \\cdot \\log 1.05\\)",
       "\\(t = \\frac{A}{P \\log 1.05}\\)",
       "\\(t = \\frac{\\log(A - P)}{\\log 1.05}\\)"],
      "The growth model is \\(A = P(1.05)^t\\). Solving with logarithms: \\[ \\begin{aligned} (1.05)^t &= \\frac{A}{P} \\\\ t \\log 1.05 &= \\log\\left(\\frac{A}{P}\\right) \\\\ t &= \\frac{\\log(A/P)}{\\log 1.05} \\end{aligned} \\]",
      {});
  },
  function(){
    return mcq("The intensity \\(I\\) of an earthquake with Richter magnitude \\(M\\) satisfies \\(M = \\log\\left(\\frac{I}{I_0}\\right)\\), where \\(I_0\\) is a reference intensity. Which expression gives \\(I\\) in terms of \\(M\\)?",
      "\\(I = I_0 \\cdot 10^{M}\\)",
      ["\\(I = \\frac{10^{M}}{I_0}\\)", "\\(I = I_0 \\cdot M^{10}\\)", "\\(I = 10 I_0^{M}\\)"],
      "Write the logarithmic model in exponential form: \\[ \\begin{aligned} \\log\\left(\\frac{I}{I_0}\\right) &= M \\\\ \\frac{I}{I_0} &= 10^{M} \\\\ I &= I_0 \\cdot 10^{M} \\end{aligned} \\]",
      {});
  }
]));

// LEVEL AUDIT 2026-11-30: retagged 3 to 2 (4.33 names this explanation itself, why a value obtained in solving a logarithmic equation may be extraneous; as delivered every variant turns on the one taught domain check, with the explanation recognized in the options). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u8-extraneous=indicator-named explanation (4.33)
E("u8-extraneous",8,["4.33"],2,"gen",function(){
  var T = pick(u8tuples());
  var arg2 = T.fam === "minus" ? "(x - " + T.a + ")" : "(x + " + T.a + ")";
  var eqStr = u8L(T.b, "x") + " + " + u8L(T.b, arg2) + " = " + T.k;
  var mid = T.fam === "minus" ? "x(x - " + T.a + ")" : "x(x + " + T.a + ")";
  var quad = T.fam === "minus" ? "x^2 - " + T.a + "x - " + T.v : "x^2 + " + T.a + "x - " + T.v;
  var fact = "(x - " + T.r + ")(x + " + (-T.r2) + ")";
  var work = "\\[ \\begin{aligned} " + u8L(T.b, mid) + " &= " + T.k + " \\\\ " + mid + " &= " + T.b + "^{" + T.k + "} = " + T.v + " \\\\ " + quad + " &= 0 \\\\ " + fact + " &= 0 \\\\ x &= " + T.r + " \\text{ or } x = " + T.r2 + " \\end{aligned} \\]";
  var sol = "The algebra is correct, but every root must be checked against the domain of the ORIGINAL equation: both arguments, \\(x\\) and \\(" + arg2 + "\\), must be positive. At \\(x = " + T.r + "\\), both arguments are positive and the equation holds. At \\(x = " + T.r2 + "\\), the argument \\(x\\) is negative, so \\(" + u8L(T.b, "x") + "\\) is undefined there. The value \\(x = " + T.r2 + "\\) is an extraneous root. The solution set is \\(x = " + T.r + "\\).";
  var mode = pick(["judge","solset","error","why"]);
  if (mode === "judge"){
    return mcq("A student solves \\(" + eqStr + "\\) and obtains \\(x = " + T.r + "\\) and \\(x = " + T.r2 + "\\). Which values are actually solutions of the equation?",
      "Only \\(x = " + T.r + "\\)",
      ["Only \\(x = " + T.r2 + "\\)", "Both values", "Neither value"],
      sol, {mode:mode, b:T.b});
  }
  if (mode === "solset"){
    return mcq("Solve \\(" + eqStr + "\\). State the solution.",
      "\\(x = " + T.r + "\\)",
      ["\\(x = " + T.r2 + "\\)", "\\(x = " + T.r + " \\text{ or } x = " + T.r2 + "\\)", "no solution"],
      sol, {mode:mode, b:T.b});
  }
  if (mode === "error"){
    return mcq("A student solves the equation as shown. " + work + " The student concludes that both values are solutions. What is the error?",
      "The student did not check the domain of the original equation; \\(x = " + T.r2 + "\\) makes an argument negative",
      ["The student combined the logarithms incorrectly when writing them as one logarithm at the first step of the solution",
       "The student factored the resulting quadratic incorrectly",
       "There is no error in the work shown; both values are solutions of the equation"],
      sol, {mode:mode, b:T.b});
  }
  return mcq("When solving \\(" + eqStr + "\\), the value \\(x = " + T.r2 + "\\) is rejected. Why?",
    "It makes an argument of one of the logarithms negative, so that logarithm is undefined",
    ["Logarithm values cannot be negative, and this value is negative, so it cannot be kept as a solution",
     "It does not satisfy the quadratic equation that came from the first step",
     "An equation with two logarithms can have only one solution, never two"],
    sol, {mode:mode, b:T.b});
});

// LEVELBASIS: u8-inverse-graph=direct recall
E("u8-inverse-graph",8,["4.37"],1,"gen",function(){
  var mode = pick(["exp2log","log2exp","reflect","swap","intercepts"]);
  if (mode === "reflect"){
    var c = pick([2,3]);
    var q = mcq("The graphs of \\(y = " + c + "^{x}\\) and \\(y = " + u8L(c, "x") + "\\) are shown. The two graphs are reflections of each other in which line?",
      "\\(y = x\\)",
      ["\\(y = -x\\)", "the \\(x\\)-axis", "the \\(y\\)-axis"],
      "The two functions are inverses, so each point \\((a, b)\\) on one graph corresponds to the point \\((b, a)\\) on the other. Swapping the coordinates of every point is a reflection in the line \\(y = x\\).",
      {mode:mode,shape:mode, c:c});
    q.figure = u8invSVG(c); return q;
  }
  if (mode === "swap"){
    var c2 = pick([2,3,5,10]);
    if (Math.random() < 0.5){
      var q=mcq("The domain of \\(y = " + u8L(c2, "x") + "\\) is the same as which feature of \\(y = " + c2 + "^{x}\\)?",
        "its range",
        ["its domain", "its \\(x\\)-intercept", "its asymptote"],
        "Inverse functions swap domain and range: \\(y = " + u8L(c2, "x") + "\\) has domain \\(x > 0\\), and \\(y = " + c2 + "^{x}\\) has range \\(y > 0\\). The domains are different: the exponential function is defined for every real \\(x\\).",
        {mode:mode,shape:mode, c:c2});if(c2<=3)q.figure=u8invSVG(c2);return q;
    }
    var q=mcq("The range of \\(y = " + c2 + "^{x}\\) is the same as which feature of \\(y = " + u8L(c2, "x") + "\\)?",
      "its domain",
      ["its range", "its \\(y\\)-intercept", "its asymptote"],
      "Inverse functions swap domain and range: \\(y = " + c2 + "^{x}\\) has range \\(y > 0\\), and \\(y = " + u8L(c2, "x") + "\\) has domain \\(x > 0\\).",
      {mode:mode,shape:mode, c:c2});if(c2<=3)q.figure=u8invSVG(c2);return q;
  }
  if (mode === "intercepts"){
    var c3 = pick([2,3,5,10]);
    return mcq("Which statement is true for the functions \\(y = " + c3 + "^{x}\\) and \\(y = " + u8L(c3, "x") + "\\)?",
      "The point \\((1, 0)\\) is on the graph of \\(y = " + u8L(c3, "x") + "\\) and the point \\((0, 1)\\) is on the graph of \\(y = " + c3 + "^{x}\\)",
      ["The point \\((0, 1)\\) is on the graph of \\(y = " + u8L(c3, "x") + "\\) and the point \\((1, 0)\\) is on the graph of \\(y = " + c3 + "^{x}\\)",
       "Both graphs pass through the point \\((0, 0)\\)",
       "Both graphs pass through the point \\((1, 1)\\)"],
      "The logarithm is \\(0\\) when its argument is \\(1\\), so \\((1, 0)\\) is on the logarithmic graph. The exponential function has value \\(1\\) at \\(x = 0\\), so \\((0, 1)\\) is on its graph. The two points are the image of each other under the swap \\((a, b) \\to (b, a)\\).",
      {mode:mode,shape:mode, c:c3});
  }
  var c4, p;
  if (mode === "exp2log"){
    c4 = pick([2,3,5,10]);
    var ps = c4 === 2 ? [-3,-2,-1,1,2,3] : (c4 === 3 ? [-2,-1,1,2,3] : (c4 === 5 ? [-1,1,2] : [-2,-1,1,2,3]));
    p = pick(ps);
    var val = Math.pow(c4, p);
    var vs = p < 0 ? u8frac(1, Math.pow(c4, -p)) : "" + val;
    var q=mcq("The point \\(\\left(" + p + ", " + vs + "\\right)\\) lies on the graph of \\(y = " + c4 + "^{x}\\). Which point lies on the graph of \\(y = " + u8L(c4, "x") + "\\)?",
      "\\(\\left(" + vs + ", " + p + "\\right)\\)",
      ["\\(\\left(" + p + ", " + vs + "\\right)\\)",
       "\\(\\left(" + vs + ", " + (-p) + "\\right)\\)",
       "\\(\\left(" + (-p) + ", " + vs + "\\right)\\)"],
      "Inverse functions swap coordinates: the point \\(\\left(" + p + ", " + vs + "\\right)\\) on \\(y = " + c4 + "^{x}\\) corresponds to \\(\\left(" + vs + ", " + p + "\\right)\\) on \\(y = " + u8L(c4, "x") + "\\), since \\(" + u8L(c4, vs) + " = " + p + "\\).",
      {mode:mode,shape:mode, c:c4, p:p});if(c4<=3)q.figure=u8invSVG(c4);return q;
  }
  c4 = pick([2,3,5,10]);
  var ps2 = c4 === 2 ? [-3,-2,-1,1,2,3] : (c4 === 3 ? [-2,-1,1,2,3] : (c4 === 5 ? [-1,1,2] : [-2,-1,1,2,3]));
  p = pick(ps2);
  var val2 = Math.pow(c4, p);
  var vs2 = p < 0 ? u8frac(1, Math.pow(c4, -p)) : "" + val2;
  var q=mcq("The point \\(\\left(" + vs2 + ", " + p + "\\right)\\) lies on the graph of \\(y = " + u8L(c4, "x") + "\\). Which point lies on the graph of \\(y = " + c4 + "^{x}\\)?",
    "\\(\\left(" + p + ", " + vs2 + "\\right)\\)",
    ["\\(\\left(" + vs2 + ", " + p + "\\right)\\)",
     "\\(\\left(" + (-p) + ", " + vs2 + "\\right)\\)",
     "\\(\\left(" + vs2 + ", " + (-p) + "\\right)\\)"],
    "Inverse functions swap coordinates: the point \\(\\left(" + vs2 + ", " + p + "\\right)\\) on \\(y = " + u8L(c4, "x") + "\\) corresponds to \\(\\left(" + p + ", " + vs2 + "\\right)\\) on \\(y = " + c4 + "^{x}\\), since \\(" + c4 + "^{" + p + "} = " + vs2 + "\\).",
    {mode:mode,shape:mode, c:c4, p:p});if(c4<=3)q.figure=u8invSVG(c4);return q;
});

// LEVELBASIS: u8-laws-error=taught procedure, multi-step
E("u8-laws-error",8,["1.6","1.7"],2,"gen",function(){
  if (Math.random() < 0.6){
    var b = pick([2,3,5,10]);
    var VS = pick([["x","y"],["a","b"],["m","n"],["p","q"]]);
    var X = VS[0], Y = VS[1];
    var r = pick([2,3]);
    var T1 = u8L(b, "(" + X + Y + ")") + " = " + u8L(b, X) + " + " + u8L(b, Y);
    var T2 = u8L(b, u8frac(X, Y)) + " = " + u8L(b, X) + " - " + u8L(b, Y);
    var T3 = u8L(b, X + "^{" + r + "}") + " = " + r + u8L(b, X);
    var F = pick([1,2,3,4,5]);
    var Fstr;
    if (F === 1) Fstr = u8L(b, "(" + X + " + " + Y + ")") + " = " + u8L(b, X) + " + " + u8L(b, Y);
    else if (F === 2) Fstr = u8L(b, "(" + X + Y + ")") + " = " + u8L(b, X) + " \\cdot " + u8L(b, Y);
    else if (F === 3) Fstr = u8L(b, u8frac(X, Y)) + " = " + u8L(b, Y) + " - " + u8L(b, X);
    else if (F === 4) Fstr = u8L(b, X + "^{" + r + "}") + " = \\left(" + u8L(b, X) + "\\right)^{" + r + "}";
    else Fstr = u8L(b, "(" + X + " - " + Y + ")") + " = " + u8L(b, X) + " - " + u8L(b, Y);
    var sol = "The three laws of logarithms are: \\(" + T1 + "\\), \\(" + T2 + "\\), and \\(" + T3 + "\\). The chosen equality breaks one of them: the laws apply to a product, a quotient, or a power of the argument, never to a sum or a difference of arguments, and the result is a sum or difference of logarithms, never a product or a power of logarithms.";
    return mcq("For positive values of \\(" + X + "\\) and \\(" + Y + "\\), which equality is <b>NOT</b> true?",
      "\\(" + Fstr + "\\)",
      ["\\(" + T1 + "\\)", "\\(" + T2 + "\\)", "\\(" + T3 + "\\)"],
      sol, {mode:"false", F:F, b:b});
  }
  var b2 = 2, k = ri(2,6);
  var S = Math.pow(b2, k);
  return mcq("A student writes \\(" + u8L(b2, "(" + S + " + " + S + ")") + " = " + u8L(b2, "" + S) + " + " + u8L(b2, "" + S) + " = " + (2 * k) + "\\). What is the correct value of \\(" + u8L(b2, "(" + S + " + " + S + ")") + "\\)?",
    "\\(" + (k + 1) + "\\)",
    ["\\(" + (2 * k) + "\\)", "\\(" + (2 * k + 1) + "\\)", "\\(" + k + "\\)"],
    "The student applied the product law to a sum. Add first: \\(" + S + " + " + S + " = " + (2 * S) + " = 2 \\times " + b2 + "^{" + k + "}\\), so \\(" + u8L(b2, "(" + (2 * S) + ")") + " = \\log_{" + b2 + "} 2 + " + u8L(b2, "" + S) + " = 1 + " + k + " = " + (k + 1) + "\\).",
    {mode:"numeric", b:b2, k:k});
});

/* Bimodal build additions (Nov 19, 2026): two written-form entries for Unit 8 (5 marks each), on indicators 4.32 and 1.5/1.7, which have thin written coverage in the unit, and one selected-response entry on indicator 1.3, which has a single existing entry. SME-flagged for the specialist pass. */

// LEVELBASIS: u8-wcr-log-difference=taught procedure, multi-step
E("u8-wcr-log-difference",8,["4.32"],2,"gen",function(){
  var pr=pick([[2,1],[3,1],[2,2],[3,2]]),b=pr[0],k=pr[1],B=Math.pow(b,k);
  var x0=0,c=0,a=0,tries=0;
  do{
    x0=(B===2)?ri(8,20):(B===3)?ri(6,14):(B===4)?ri(6,12):ri(4,7);
    c=(B===9)?ri(1,2):ri(1,3);
    a=(B-1)*x0-B*c;
    tries++;
  }while(tries<200&&(a<3||a>45));
  return numq("Solve \\("+u8L(b,"(x + "+a+")")+" - "+u8L(b,"(x - "+c+")")+" = "+k+"\\).",
    x0,0.01,
    "Combine the logarithms with the quotient law, then write the result in exponential form and solve:"+
    "\\[ \\begin{aligned} "+u8L(b,"\\left(\\frac{x + "+a+"}{x - "+c+"}\\right)")+" &= "+k+" \\\\ \\frac{x + "+a+"}{x - "+c+"} &= "+b+"^{"+k+"} = "+B+" \\\\ x + "+a+" &= "+B+"(x - "+c+") \\\\ x + "+a+" &= "+B+"x - "+(B*c)+" \\\\ "+a+" + "+(B*c)+" &= "+(B-1)+"x \\\\ x &= \\frac{"+(a+B*c)+"}{"+(B-1)+"} = "+x0+" \\end{aligned} \\]"+
    "Check: at \\(x = "+x0+"\\), the arguments are \\("+(x0+a)+"\\) and \\("+(x0-c)+"\\), both positive, and the first is \\("+B+"\\) times the second, so the difference of the logarithms is \\("+u8L(b,""+B)+" = "+k+"\\), as required. The solution is <b>\\(x = "+x0+"\\)</b>.",
    {b:b,k:k,a:a,c:c});
});

// LEVELBASIS: u8-wcr-laws-evaluate=taught procedure, multi-step
E("u8-wcr-laws-evaluate",8,["1.5","1.7"],2,"gen",function(){
  var b=pick([2,3,5,10]);
  var P=ri(4,32),Q=ri(4,32),R=ri(4,32);
  var a1=pick([2,3]),a2=pick([2,3]),a3=pick([2,3]);
  var p=P/10,q=Q/10,r=R/10;
  var V=(a1*P+a2*Q-a3*R)/10;
  var expr=u8L(b,"\\left(\\frac{x^{"+a1+"} y^{"+a2+"}}{z^{"+a3+"}}\\right)");
  return numq("For positive values of \\(x\\), \\(y\\) and \\(z\\), it is given that \\("+u8L(b,"x")+" = "+fmt(p,1)+"\\), \\("+u8L(b,"y")+" = "+fmt(q,1)+"\\) and \\("+u8L(b,"z")+" = "+fmt(r,1)+"\\). Determine the value of \\("+expr+"\\).",
    V,0.02,
    "Apply the quotient law, then the product law, then the power law, and substitute the given values:"+
    "\\[ \\begin{aligned} "+expr+" &= "+u8L(b,"\\left(x^{"+a1+"} y^{"+a2+"}\\right)")+" - "+u8L(b,"\\left(z^{"+a3+"}\\right)")+" \\\\ &= "+a1+" "+u8L(b,"x")+" + "+a2+" "+u8L(b,"y")+" - "+a3+" "+u8L(b,"z")+" \\\\ &= "+a1+"("+fmt(p,1)+") + "+a2+"("+fmt(q,1)+") - "+a3+"("+fmt(r,1)+") \\\\ &= "+fmt(a1*p,1)+" + "+fmt(a2*q,1)+" - "+fmt(a3*r,1)+" \\\\ &= "+fmt(V,1)+" \\end{aligned} \\]"+
    "The value is <b>"+fmt(V,1)+"</b>.",
    {b:b,P:P,Q:Q,R:R});
});

// LEVELBASIS: u8-add-exact-log-value=taught procedure, multi-step
E("u8-add-exact-log-value",8,["1.3"],2,"gen",function(){
  var fam=pick(["sqPos","sqNeg","cubePos","cubeNeg","intPos","intNeg"]);
  function opts(inner,disInners){return disInners.map(function(d){return "\\("+d+"\\)";});}
  if(fam==="sqPos"||fam==="sqNeg"){
    var r=pick([2,3,4,5]),k=pick([3,5,7]),base=r*r,pow=Math.pow(r,k);
    var nums=[1,3,5,7,9].filter(function(d){return d!==k;}).slice(0,3);
    if(fam==="sqPos"){
      return mcq("Determine the exact value of \\("+u8L(base,""+pow)+"\\).",
        "\\(\\frac{"+k+"}{2}\\)",opts("",nums.map(function(d){return "\\frac{"+d+"}{2}";})),
        "Look for the exponent on \\("+base+"\\) that gives \\("+pow+"\\): \\(\\left("+r+"^2\\right)^{\\frac{"+k+"}{2}} = "+r+"^{"+k+"} = "+pow+"\\), and \\("+base+" = "+r+"^2\\), so the exponent is \\(\\frac{"+k+"}{2}\\). The exact value is <b>\\(\\frac{"+k+"}{2}\\)</b>.",
        {fam:fam,r:r,k:k});
    }
    return mcq("Determine the exact value of \\("+u8L(base,u8frac(1,pow))+"\\).",
      "\\(-\\frac{"+k+"}{2}\\)",opts("",nums.map(function(d){return "-\\frac{"+d+"}{2}";})),
      "Look for the exponent on \\("+base+"\\) that gives \\("+u8frac(1,pow)+"\\): \\(\\left("+r+"^2\\right)^{-\\frac{"+k+"}{2}} = "+r+"^{-"+k+"} = "+u8frac(1,pow)+"\\), and \\("+base+" = "+r+"^2\\), so the exponent is \\(-\\frac{"+k+"}{2}\\). The exact value is <b>\\(-\\frac{"+k+"}{2}\\)</b>.",
      {fam:fam,r:r,k:k});
  }
  if(fam==="cubePos"||fam==="cubeNeg"){
    var r2=pick([2,3]),k2=pick([4,5,7,8]),base2=r2*r2*r2,pow2=Math.pow(r2,k2);
    var nums2=[1,2,4,5,7,8].filter(function(d){return d!==k2;}).slice(0,3);
    if(fam==="cubePos"){
      return mcq("Determine the exact value of \\("+u8L(base2,""+pow2)+"\\).",
        "\\(\\frac{"+k2+"}{3}\\)",opts("",nums2.map(function(d){return "\\frac{"+d+"}{3}";})),
        "Look for the exponent on \\("+base2+"\\) that gives \\("+pow2+"\\): \\(\\left("+r2+"^3\\right)^{\\frac{"+k2+"}{3}} = "+r2+"^{"+k2+"} = "+pow2+"\\), and \\("+base2+" = "+r2+"^3\\), so the exponent is \\(\\frac{"+k2+"}{3}\\). The exact value is <b>\\(\\frac{"+k2+"}{3}\\)</b>.",
        {fam:fam,r:r2,k:k2});
    }
    return mcq("Determine the exact value of \\("+u8L(base2,u8frac(1,pow2))+"\\).",
      "\\(-\\frac{"+k2+"}{3}\\)",opts("",nums2.map(function(d){return "-\\frac{"+d+"}{3}";})),
      "Look for the exponent on \\("+base2+"\\) that gives \\("+u8frac(1,pow2)+"\\): \\(\\left("+r2+"^3\\right)^{-\\frac{"+k2+"}{3}} = "+r2+"^{-"+k2+"} = "+u8frac(1,pow2)+"\\), and \\("+base2+" = "+r2+"^3\\), so the exponent is \\(-\\frac{"+k2+"}{3}\\). The exact value is <b>\\(-\\frac{"+k2+"}{3}\\)</b>.",
      {fam:fam,r:r2,k:k2});
  }
  var bb=ri(2,9),kk=pick([2,3,4]),pow3=Math.pow(bb,kk);
  var nums3=[1,2,3,4,5].filter(function(d){return d!==kk;}).slice(0,3);
  if(fam==="intPos"){
    return mcq("Determine the exact value of \\("+u8L(bb,""+pow3)+"\\).",
      "\\("+kk+"\\)",opts("",nums3.map(function(d){return ""+d;})),
      "Look for the exponent on \\("+bb+"\\) that gives \\("+pow3+"\\): \\("+bb+"^{"+kk+"} = "+pow3+"\\), so the exponent is \\("+kk+"\\). The exact value is <b>\\("+kk+"\\)</b>.",
      {fam:fam,b:bb,k:kk});
  }
  return mcq("Determine the exact value of \\("+u8L(bb,u8frac(1,pow3))+"\\).",
    "\\(-"+kk+"\\)",opts("",nums3.map(function(d){return "-"+d;})),
    "Look for the exponent on \\("+bb+"\\) that gives \\("+u8frac(1,pow3)+"\\): \\("+bb+"^{-"+kk+"} = "+u8frac(1,pow3)+"\\), so the exponent is \\(-"+kk+"\\). The exact value is <b>\\(-"+kk+"\\)</b>.",
    {fam:fam,b:bb,k:kk});
});
