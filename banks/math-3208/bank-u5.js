// Math 3208 Unit 5 Applications of Derivatives question bank
// CRMARKS: u5-poly-intervals=2
// CRMARKS: u5-rr-ladder=3
// CRMARKS: u5-rr-cone=3
// CRMARKS: u5-rr-separation=2
// CRMARKS: u5-rr-tracking=3
// CRMARKS: u5-opt-setup=2
// CRMARKS: u5-opt-solve-a=3
// CRMARKS: u5-opt-solve-b=2
// CRMARKS: u5-opt-endpoint=4
// CRMARKS: u5-opt-charter=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-concavity-meaning=2
// CRMARKS: u5-rr-interpret=2
// BIMODAL: u5-poly-intervals=a
// BIMODAL: u5-opt-setup=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-concavity-meaning=b
// BIMODAL: u5-rr-interpret=b
/* ================= Unit 5: Applications of Derivatives (MA3208.3.21 to 3.34) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 5 (Applications of Derivatives), tranche 2 entries.
   Format per brief-common.md. Fractions are written as literal \frac strings
   inside math delimiters. All scenarios and values are original. */

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u5-given-deriv=extrema and inflection read off the given f' and f''; the identifications indicators 3.21 and 3.22 name
// LEVELBASIS: u5-rat-arc=full rational-curve description from the given derivatives; taught readings plus one division
// LEVELBASIS: u5-rr-tracking=related rates on the tangent relation; the taught template
// LEVELBASIS: u5-opt-charter=vertex of the discount-tier revenue quadratic; the capacity and tier checks never bind as generated
E("u5-crit-quadratic",5,["3.21"],1,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var a=pick([-4,-3,-2,-1,1,2,3,4]), x0=ri(-5,5), b=-2*a*x0, c=ri(-12,12);
  var prompt="Find the critical number of the function \\( f(x) = "+P([a,b,c])+" \\).";
  var sol="The critical number is where the derivative equals zero. \\[ \\begin{aligned} f'(x) &= "+P([2*a,b])+" \\\\ 0 &= "+(2*a)+"x "+(b>=0?"+ ":"- ")+Math.abs(b)+" \\\\ x &= "+x0+" \\end{aligned} \\] The critical number is <b>"+x0+"</b>.";
  return numq(prompt, x0, 0.011, sol, {a:a});
});

E("u5-poly-features",5,["3.24"],1,"gen",function(){
  function fac(r){ if(r===0) return "x"; return r>0 ? "(x - "+r+")" : "(x + "+(-r)+")"; }
  var mode=ri(0,2);
  if(mode===0){
    var roots=[]; while(roots.length<3){ var r=ri(-6,6); if(roots.indexOf(r)<0) roots.push(r); }
    roots.sort(function(u,v){return u-v;});
    while(roots[1]===0 && roots[0]===-roots[2]){ roots=[]; while(roots.length<3){ var r2=ri(-6,6); if(roots.indexOf(r2)<0) roots.push(r2); } roots.sort(function(u,v){return u-v;}); }
    var p=roots[0], q=roots[1], w=roots[2];
    var prompt="What are the \\( x \\)-intercepts of the graph of \\( f(x) = "+fac(p)+fac(q)+fac(w)+" \\)?";
    var key="\\( x = "+p+" \\), \\( x = "+q+" \\), and \\( x = "+w+" \\)";
    var flips=[[p,q,-w],[p,-q,w],[-p,q,w],[-p,-q,w],[-p,q,-w],[p,-q,-w],[-p,-q,-w]];
    var chosen=[];
    for(var i=0;i<flips.length && chosen.length<2;i++){
      var t=flips[i];
      if(t[0]===p && t[1]===q && t[2]===w) continue;
      var dup=false;
      for(var j=0;j<chosen.length;j++){ if(chosen[j][0]===t[0] && chosen[j][1]===t[1] && chosen[j][2]===t[2]) dup=true; }
      if(!dup) chosen.push(t);
    }
    var d1="\\( x = "+chosen[0][0]+" \\), \\( x = "+chosen[0][1]+" \\), and \\( x = "+chosen[0][2]+" \\)";
    var d2="\\( x = "+p+" \\) and \\( x = "+q+" \\) only";
    var d3="\\( x = "+chosen[1][0]+" \\), \\( x = "+chosen[1][1]+" \\), and \\( x = "+chosen[1][2]+" \\)";
    var sol="A factor \\( (x - r) \\) makes the function zero at \\( x = r \\), and a factor \\( (x + r) \\) makes it zero at \\( x = -r \\). Reading the three factors gives zeros at \\( "+p+" \\), \\( "+q+" \\), and \\( "+w+" \\). The \\( x \\)-intercepts are <b>"+key+"</b>.";
    return mcq(prompt, key, [d1,d2,d3], sol, {mode:"zeros", shape:"pf-"+(("zeros")==="zeros"?"zeros":"yint")});
  }
  if(mode===1){
    var roots=[]; while(roots.length<3){ var r=ri(-6,6); if(roots.indexOf(r)<0) roots.push(r); }
    var p=roots[0], q=roots[1], w=roots[2], ans=-p*q*w;
    var prompt="What is the \\( y \\)-intercept of the graph of \\( f(x) = "+fac(p)+fac(q)+fac(w)+" \\)?";
    var sol="The \\( y \\)-intercept is the value at \\( x = 0 \\): each factor contributes its constant term. \\[ \\begin{aligned} f(0) &= ("+(-p)+")("+(-q)+")("+(-w)+") \\\\ &= "+ans+" \\end{aligned} \\] The \\( y \\)-intercept is <b>"+ans+"</b>.";
    return numq(prompt, ans, 0.011, sol, {mode:"yint3", shape:"pf-"+(("yint3")==="zeros"?"zeros":"yint")});
  }
  var a=pick([1,2,3]), p2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]), q2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  while(q2===p2) q2=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var lead = a===1 ? "" : ""+a;
  var prompt="What is the \\( y \\)-intercept of the graph of \\( f(x) = "+lead+fac(p2)+fac(q2)+" \\)?";
  var ans=a*p2*q2;
  var sol="The \\( y \\)-intercept is the value at \\( x = 0 \\): each factor contributes its constant term. \\[ \\begin{aligned} f(0) &= "+a+"("+(-p2)+")("+(-q2)+") \\\\ &= "+ans+" \\end{aligned} \\] The \\( y \\)-intercept is <b>"+ans+"</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"yint2", shape:"pf-"+(("yint2")==="zeros"?"zeros":"yint")});
});

E("u5-concavity-meaning",5,["3.22"],1,"var",varset([
  function(){return mcq("On an interval where \\( f''(x) > 0 \\) for every \\( x \\), the graph of \\( f \\) is",
    "concave up on the interval",
    ["concave down on the interval","increasing on the interval","decreasing on the interval"],
    "A positive second derivative means the slopes of the tangent lines are increasing, so the graph bends upward: it is concave up. Concavity describes the bending of the graph, not whether the function values rise or fall. The graph is <b>concave up on the interval</b>.",{});},
  function(){return mcq("A point of inflection of the graph of \\( f \\) is a point where",
    "the concavity changes and the graph has a tangent line",
    ["the derivative is zero and the function has an extremum",
     "the function crosses the \\( x \\)-axis and changes sign there",
     "the second derivative is undefined for every nearby value"],
    "A point of inflection is a point on the graph where the bending switches, from concave up to concave down or the reverse, with a tangent line present. A zero of the second derivative alone is not enough: the concavity must actually change. A point of inflection is a point where <b>the concavity changes and the graph has a tangent line</b>.",{});},
  function(){return mcq("The hypercritical numbers of a function \\( f \\) are the \\( x \\)-values where",
    "\\( f''(x) \\) equals zero or \\( f''(x) \\) does not exist",
    ["\\( f'(x) \\) equals zero or \\( f'(x) \\) does not exist",
     "\\( f(x) \\) equals zero or \\( f(x) \\) does not exist",
     "\\( f'(x) \\) changes sign from positive to negative"],
    "Just as critical numbers come from the first derivative, hypercritical numbers come from the second: they are the values where \\( f''(x) = 0 \\) or where \\( f''(x) \\) does not exist. They are the candidates for points of inflection. The hypercritical numbers are where <b>\\( f''(x) \\) equals zero or \\( f''(x) \\) does not exist</b>.",{});},
  function(){return mcq("If \\( f''(c) = 0 \\) and \\( f'' \\) changes sign at \\( x = c \\), then at \\( x = c \\) the graph of \\( f \\) has",
    "a point of inflection",
    ["a local maximum value","a local minimum value","a vertical tangent line"],
    "The second derivative test for inflection asks for a sign change of \\( f'' \\), and a sign change means the concavity reverses at \\( c \\). Extrema are decided by the first derivative, not by \\( f'' \\) alone. At \\( x = c \\) the graph has <b>a point of inflection</b>.",{});},
  function(){return mcq("If \\( f''(x) < 0 \\) on an interval, then on that interval \\( f'(x) \\) is",
    "decreasing",
    ["increasing","negative","positive"],
    "The second derivative is the derivative of the first derivative. Where \\( f''(x) < 0 \\), the quantity \\( f'(x) \\) is falling, whatever its sign happens to be. On that interval \\( f'(x) \\) is <b>decreasing</b>.",{});}
]));

E("u5-rat-features",5,["3.28"],1,"gen",function(){
  var a=pick([1,2,3]), h=ri(-5,5), x0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  while(x0===h) x0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  var b=-a*x0;
  var numStr=(a===1?"x":a+"x")+(b===0?"":(b>0?" + "+b:" - "+(-b)));
  var denStr= h===0 ? "x" : (h>0 ? "x - "+h : "x + "+(-h));
  var fstr="\\frac{"+numStr+"}{"+denStr+"}";
  var mode=ri(0,2);
  if(mode===0){
    var prompt="The vertical asymptote of the graph of \\( f(x) = "+fstr+" \\) is the line \\( x = k \\). What is \\( k \\)?";
    var sol="The function is undefined where its denominator is zero, at \\( x = "+h+" \\), and the numerator is not zero there, so the graph shoots off to infinity on at least one side. The vertical asymptote is <b>\\( x = "+h+" \\)</b>.";
    return numq(prompt, h, 0.011, sol, {mode:"va", shape:"mode-"+("va")});
  }
  if(mode===1){
    var prompt="The horizontal asymptote of the graph of \\( f(x) = "+fstr+" \\) is the line \\( y = k \\). What is \\( k \\)?";
    var sol="The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients, \\( y = \\frac{"+a+"}{1} = "+a+" \\). The horizontal asymptote is <b>\\( y = "+a+" \\)</b>.";
    return numq(prompt, a, 0.011, sol, {mode:"ha", shape:"mode-"+("ha")});
  }
  var prompt="What is the \\( x \\)-intercept of the graph of \\( f(x) = "+fstr+" \\)?";
  var sol="The \\( x \\)-intercept is where the numerator is zero: \\( "+numStr+" = 0 \\) gives \\( x = "+x0+" \\), and this value does not make the denominator zero. The \\( x \\)-intercept is <b>"+x0+"</b>.";
  return numq(prompt, x0, 0.011, sol, {mode:"xint", shape:"mode-"+("xint")});
});

E("u5-poly-critical",5,["3.21"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var r1, r2, tries=0;
  do { r1=ri(-6,1); r2=ri(-1,6); tries++; } while((r1>=r2 || (r1+r2)%2!==0 || r1+r2===0) && tries<80);
  var s=r1+r2, d=r1*r2, c=ri(-9,9);
  var fstr=P([1,-3*s/2,3*d,c]);
  var mode=ri(0,2);
  if(mode===0){
    var key="\\( x = "+r1+" \\) and \\( x = "+r2+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="Differentiate and factor. \\[ \\begin{aligned} f'(x) &= 3x^2 "+( -3*s>=0?"+ ":"- ")+Math.abs(3*s)+"x "+(3*d>=0?"+ ":"- ")+Math.abs(3*d)+" \\\\ &= 3(x - ("+r1+"))(x - ("+r2+")) \\end{aligned} \\] The derivative is zero at \\( x = "+r1+" \\) and at \\( x = "+r2+" \\), and it exists everywhere. The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+r1+" \\) only","\\( x = "+r2+" \\) only","\\( x = "+(-r1)+" \\) and \\( x = "+(-r2)+" \\)"], sol, {mode:"crit", shape:"pc-"+(("crit")==="crit"?"critical":"extremum")});
  }
  if(mode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), at what value of \\( x \\) does \\( f \\) have a local maximum?";
    var sol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). Its sign is positive before \\( "+r1+" \\), negative between \\( "+r1+" \\) and \\( "+r2+" \\), and positive after \\( "+r2+" \\). So \\( f \\) rises, then falls, then rises: the change from increasing to decreasing happens at \\( x = "+r1+" \\). The local maximum occurs at <b>\\( x = "+r1+" \\)</b>.";
    return numq(prompt, r1, 0.011, sol, {mode:"max", shape:"pc-"+(("max")==="crit"?"critical":"extremum")});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), at what value of \\( x \\) does \\( f \\) have a local minimum?";
  var sol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). Its sign is positive before \\( "+r1+" \\), negative between \\( "+r1+" \\) and \\( "+r2+" \\), and positive after \\( "+r2+" \\). So \\( f \\) falls, then rises, starting at \\( x = "+r2+" \\): the change from decreasing to increasing happens there. The local minimum occurs at <b>\\( x = "+r2+" \\)</b>.";
  return numq(prompt, r2, 0.011, sol, {mode:"min", shape:"pc-"+(("min")==="crit"?"critical":"extremum")});
});

E("u5-poly-intervals",5,["3.21"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var r1, r2, tries=0;
  do { r1=ri(-6,1); r2=ri(-1,6); tries++; } while((r1>=r2 || (r1+r2)%2!==0) && tries<80);
  var s=r1+r2, d=r1*r2, c=ri(-9,9);
  var fstr=P([1,-3*s/2,3*d,c]);
  var signSol="The derivative factors as \\( f'(x) = 3(x - ("+r1+"))(x - ("+r2+")) \\). It is positive outside the roots and negative between them, since the parabola \\( f' \\) opens upward.";
  if(Math.random()<0.5){
    var key="\\( ("+r1+", "+r2+") \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) decreasing?";
    var sol=signSol+" A function decreases where its derivative is negative, which here is between the two critical numbers. The function is decreasing on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, "+r1+") \\)","\\( ("+r2+", \\infty) \\)","\\( (-\\infty, "+r2+") \\)"], sol, {mode:"dec"});
  }
  var key="\\( (-\\infty, "+r1+") \\cup ("+r2+", \\infty) \\)";
  var prompt="On which intervals is \\( f(x) = "+fstr+" \\) increasing?";
  var sol=signSol+" A function increases where its derivative is positive, which here is outside the two critical numbers. The function is increasing on <b>"+key+"</b>.";
  return mcq(prompt, key, ["\\( ("+r1+", "+r2+") \\)","\\( ("+r1+", \\infty) \\)","\\( (-\\infty, "+r2+") \\)"], sol, {mode:"inc"});
});

E("u5-poly-second",5,["3.22"],2,"gen",function(){
  function P(cs){var n=cs.length-1,parts=[],i,c,p,t;for(i=0;i<cs.length;i++){c=cs[i];if(c===0)continue;p=n-i;if(p===0)t=""+Math.abs(c);else t=(Math.abs(c)===1?"":Math.abs(c))+(p===1?"x":"x^{"+p+"}");parts.push({neg:c<0,term:t});}
    if(!parts.length)return "0";var s=parts[0].neg?"-"+parts[0].term:parts[0].term;for(var j=1;j<parts.length;j++)s+=parts[j].neg?" - "+parts[j].term:" + "+parts[j].term;return s;}
  var m=ri(-5,5), b=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9]), c=ri(-9,9);
  var fstr=P([1,3*m,b,c]), infl=-m;
  var mode=ri(0,2);
  if(mode===0){
    var prompt="Find the \\( x \\)-coordinate of the point of inflection of \\( f(x) = "+fstr+" \\).";
    var sol="Differentiate twice. \\[ \\begin{aligned} f'(x) &= "+P([3,6*m,b])+" \\\\ f''(x) &= 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" \\end{aligned} \\] Setting \\( f''(x) = 0 \\) gives \\( x = "+infl+" \\), and \\( f'' \\) changes sign there, so the concavity reverses. The point of inflection has \\( x \\)-coordinate <b>"+infl+"</b>.";
    return numq(prompt, infl, 0.011, sol, {mode:"inflx", shape:"ps-"+(("inflx")==="up"?"concavity":"inflection")});
  }
  if(mode===1){
    var key="\\( ("+infl+", \\infty) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
    var sol="The second derivative is \\( f''(x) = 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" = 6(x - ("+infl+")) \\), which is positive when \\( x > "+infl+" \\). The graph is concave up where the second derivative is positive. The function is concave up on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, "+infl+") \\)","\\( (-\\infty, \\infty) \\)","\\( ("+(infl-2)+", "+(infl+2)+") \\)"], sol, {mode:"up", shape:"ps-"+(("up")==="up"?"concavity":"inflection")});
  }
  var yv=2*m*m*m-b*m+c;
  var prompt="Find the \\( y \\)-coordinate of the point of inflection of \\( f(x) = "+fstr+" \\).";
  var sol="The second derivative \\( f''(x) = 6x "+(6*m>=0?"+ ":"- ")+Math.abs(6*m)+" \\) is zero at \\( x = "+infl+" \\), and it changes sign there, so the inflection point sits above \\( x = "+infl+" \\). \\[ \\begin{aligned} f("+infl+") &= "+yv+" \\end{aligned} \\] The point of inflection has \\( y \\)-coordinate <b>"+yv+"</b>.";
  return numq(prompt, yv, 0.011, sol, {mode:"infly", shape:"ps-"+(("infly")==="up"?"concavity":"inflection")});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. With f' and f'' handed over in factored form, each option is settled by the taught readings (roots and leading sign, f'' root); indicators 3.21 and 3.22 name those identifications.
E("u5-given-deriv",5,["3.21","3.22","3.23"],2,"gen",function(){
  var p=ri(-6,3), gap=pick([2,4,6,8]), q=p+gap, m=(p+q)/2, sgn=Math.random()<0.5?1:-1;
  var fp = sgn===1 ? "(x - ("+p+"))(x - ("+q+"))" : "- (x - ("+p+"))(x - ("+q+"))";
  var cst = p+q;
  var fs;
  if(sgn===1){ fs = cst===0 ? "2x" : (cst>0 ? "2x - "+cst : "2x + "+(-cst)); }
  else { fs = cst===0 ? "- 2x" : ""+cst+" - 2x"; }
  var mx = sgn===1 ? p : q, mn = sgn===1 ? q : p;
  var key="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+m+" \\)";
  var d1="\\( f \\) has a local maximum at \\( x = "+mn+" \\), a local minimum at \\( x = "+mx+" \\), and a point of inflection at \\( x = "+m+" \\)";
  var d2="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+p+" \\)";
  var d3="\\( f \\) has a local maximum at \\( x = "+mx+" \\), a local minimum at \\( x = "+mn+" \\), and a point of inflection at \\( x = "+q+" \\)";
  var prompt="A function \\( f \\) has derivatives \\( f'(x) = "+fp+" \\) and \\( f''(x) = "+fs+" \\). Which statement describes the graph of \\( f \\)?";
  var sol="Read the features off the signs of the derivatives. The first derivative is zero at \\( x = "+p+" \\) and \\( x = "+q+" \\); its sign pattern makes \\( f \\) switch from increasing to decreasing at \\( x = "+mx+" \\) and from decreasing to increasing at \\( x = "+mn+" \\). The second derivative is zero at \\( x = "+m+" \\) and changes sign there, so the concavity reverses at that point, which is neither of the critical numbers. The correct description is <b>"+key+"</b>.";
  return mcq(prompt, key, [d1,d2,d3], sol, {sgn:sgn});
});

E("u5-rat-critical",5,["3.25"],2,"gen",function(){
  var fam=Math.random();
  if(fam<0.4){
    var h=ri(-8,8);
    var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
    var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
    var fstr="\\frac{"+numS+"}{"+denS+"}";
    if(Math.random()<0.5){
      var key="\\( x = "+h+" \\) and \\( x = "+(h+2)+" \\)";
      var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
      var sol="Substitute \\( u = x - ("+h+") \\) to see the shape, or differentiate directly: \\( f'(x) = \\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2} \\). The numerator is zero at \\( x = "+h+" \\) and \\( x = "+(h+2)+" \\), and the derivative exists at both points since the denominator only fails at \\( x = "+(h+1)+" \\). The critical numbers are <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( x = "+h+" \\) only","\\( x = "+(h+2)+" \\) only","\\( x = "+(h+1)+" \\) and \\( x = "+(h+2)+" \\)"], sol, {mode:"critA", shape:"rc-"+(/^crit/.test(("critA"))?"critical":(/^class/.test(("critA"))?"classify":"value"))});
    }
    var key2="a local maximum at \\( x = "+h+" \\) and a local minimum at \\( x = "+(h+2)+" \\)";
    var prompt="For \\( f(x) = "+fstr+" \\), which statement about its extrema is correct?";
    var sol="The derivative \\( f'(x) = \\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2} \\) has the sign of its numerator away from the asymptote \\( x = "+(h+1)+" \\): positive before \\( "+h+" \\), negative from \\( "+h+" \\) to \\( "+(h+2)+" \\) on both sides of the asymptote, and positive after \\( "+(h+2)+" \\). So \\( f \\) switches from increasing to decreasing at \\( x = "+h+" \\) and back at \\( x = "+(h+2)+" \\). The function has <b>"+key2+"</b>.";
    return mcq(prompt, key2, ["a local minimum at \\( x = "+h+" \\) and a local maximum at \\( x = "+(h+2)+" \\)","a local maximum at \\( x = "+(h+1)+" \\) and a local minimum at \\( x = "+(h+2)+" \\)","a local maximum at \\( x = "+h+" \\) and a local minimum at \\( x = "+(h+1)+" \\)"], sol, {mode:"classA", shape:"rc-"+(/^crit/.test(("classA"))?"critical":(/^class/.test(("classA"))?"classify":"value"))});
  }
  if(fam<0.7){
  var k=pick([4,9,16,25,36]), r=Math.sqrt(k);
  var fstr="\\frac{x^2 + "+k+"}{x}";
  var bmode=ri(0,2);
  if(bmode===0){
    var key="\\( x = "+(-r)+" \\) and \\( x = "+r+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The numerator is zero at \\( x = \\pm "+r+" \\), and the derivative exists at both points since the denominator only fails at \\( x = 0 \\). The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+r+" \\) only","\\( x = "+(-r)+" \\) only","\\( x = "+(-k)+" \\) and \\( x = "+k+" \\)"], sol, {mode:"critB", shape:"rc-"+(/^crit/.test(("critB"))?"critical":(/^class/.test(("critB"))?"classify":"value"))});
  }
  if(bmode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), find the local minimum value of \\( f \\).";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The critical numbers are \\( x = \\pm "+r+" \\); on the right branch the derivative changes from negative to positive at \\( x = "+r+" \\), giving the local minimum. \\[ \\begin{aligned} f("+r+") &= \\frac{"+(r*r)+" + "+k+"}{"+r+"} = "+(2*r)+" \\end{aligned} \\] The local minimum value is <b>"+(2*r)+"</b>.";
    return numq(prompt, 2*r, 0.011, sol, {mode:"minB", shape:"rc-"+(/^crit/.test(("minB"))?"critical":(/^class/.test(("minB"))?"classify":"value"))});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), find the local maximum value of \\( f \\).";
  var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\), so \\( f'(x) = 1 - \\frac{"+k+"}{x^2} = \\frac{x^2 - "+k+"}{x^2} \\). The critical numbers are \\( x = \\pm "+r+" \\); on the left branch the derivative changes from positive to negative at \\( x = "+(-r)+" \\), giving the local maximum. \\[ \\begin{aligned} f("+(-r)+") &= \\frac{"+(r*r)+" + "+k+"}{"+(-r)+"} = "+(-2*r)+" \\end{aligned} \\] The local maximum value is <b>"+(-2*r)+"</b>.";
  return numq(prompt, -2*r, 0.011, sol, {mode:"maxB", shape:"rc-"+(/^crit/.test(("maxB"))?"critical":(/^class/.test(("maxB"))?"classify":"value"))});
  }
  var h=ri(-4,4), m=ri(Math.abs(h)+1,6), a=m*m-h*h;
  var denC = h===0 ? "x" : (h>0 ? "x - "+h : "x + "+(-h));
  var fstr="\\frac{x^2 + "+a+"}{"+denC+"}";
  var cmode=ri(0,2);
  if(cmode===0){
    var key="\\( x = "+(h-m)+" \\) and \\( x = "+(h+m)+" \\)";
    var prompt="Find the critical numbers of \\( f(x) = "+fstr+" \\).";
    var sol="The quotient rule gives \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\). The numerator is zero at \\( x = "+(h-m)+" \\) and \\( x = "+(h+m)+" \\), and the derivative exists at both points since the denominator only fails at \\( x = "+h+" \\). The critical numbers are <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( x = "+(h-m)+" \\) only","\\( x = "+(h+m)+" \\) only","\\( x = "+h+" \\) and \\( x = "+(h+m)+" \\)"], sol, {mode:"critC", shape:"rc-"+(/^crit/.test(("critC"))?"critical":(/^class/.test(("critC"))?"classify":"value"))});
  }
  if(cmode===1){
    var prompt="For \\( f(x) = "+fstr+" \\), find the local maximum value of \\( f \\).";
    var sol="The derivative \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\) has the sign of its numerator: positive, then negative, then positive, so the local maximum is at \\( x = "+(h-m)+" \\). \\[ \\begin{aligned} f("+(h-m)+") &= "+(2*h-2*m)+" \\end{aligned} \\] The local maximum value is <b>"+(2*h-2*m)+"</b>.";
    return numq(prompt, 2*h-2*m, 0.011, sol, {mode:"maxCv", shape:"rc-"+(/^crit/.test(("maxCv"))?"critical":(/^class/.test(("maxCv"))?"classify":"value"))});
  }
  var prompt="For \\( f(x) = "+fstr+" \\), find the local minimum value of \\( f \\).";
  var sol="The derivative \\( f'(x) = \\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+denC+")^2} \\) has the sign of its numerator: positive, then negative, then positive, so the local minimum is at \\( x = "+(h+m)+" \\). \\[ \\begin{aligned} f("+(h+m)+") &= "+(2*h+2*m)+" \\end{aligned} \\] The local minimum value is <b>"+(2*h+2*m)+"</b>.";
  return numq(prompt, 2*h+2*m, 0.011, sol, {mode:"minCv", shape:"rc-"+(/^crit/.test(("minCv"))?"critical":(/^class/.test(("minCv"))?"classify":"value"))});
});

E("u5-rat-second",5,["3.26"],2,"gen",function(){
  if(Math.random()<0.55){
    var h=ri(-9,9), a1=h+1;
    var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
    var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
    var fstr="\\frac{"+numS+"}{"+denS+"}";
    var mode=ri(0,2);
    if(mode===0){
      var key="\\( ("+a1+", \\infty) \\)";
      var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
      var sol="The second derivative is \\( f''(x) = \\frac{2}{("+denS+")^3} \\). Its sign is the sign of \\( "+denS+" \\): negative before \\( x = "+a1+" \\) and positive after it. The graph is concave up where the second derivative is positive. The function is concave up on <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( (-\\infty, "+a1+") \\)","\\( ("+h+", "+(h+2)+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"up", shape:"rs-"+(("up")==="infl"?"inflection":"concavity")});
    }
    if(mode===1){
      var key="\\( (-\\infty, "+a1+") \\)";
      var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave down?";
      var sol="The second derivative is \\( f''(x) = \\frac{2}{("+denS+")^3} \\). Its sign is the sign of \\( "+denS+" \\): negative before \\( x = "+a1+" \\) and positive after it. The graph is concave down where the second derivative is negative. The function is concave down on <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( ("+a1+", \\infty) \\)","\\( ("+h+", "+(h+2)+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"down", shape:"rs-"+(("down")==="infl"?"inflection":"concavity")});
    }
    var key="There is no point of inflection: the concavity changes across the asymptote \\( x = "+a1+" \\), where \\( f \\) is undefined";
    var prompt="Which statement about points of inflection of \\( f(x) = "+fstr+" \\) is correct?";
    var sol="The second derivative \\( f''(x) = \\frac{2}{("+denS+")^3} \\) is never zero; it only fails to exist at \\( x = "+a1+" \\), where the function itself is undefined and the graph has its vertical asymptote. Concavity does reverse there, from down to up, but a point of inflection must be a point on the graph. The correct statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["There is a point of inflection at \\( x = "+a1+" \\), where the concavity changes from down to up across the vertical asymptote","There is a point of inflection at \\( x = "+h+" \\), the location of the local maximum of \\( f \\) on its graph","There is a point of inflection at \\( x = "+(h+2)+" \\), the location of the local minimum of \\( f \\) on its graph"], sol, {mode:"infl", shape:"rs-"+(("infl")==="infl"?"inflection":"concavity")});
  }
  var k=pick([4,9,16,25,36]), r=Math.sqrt(k);
  var fstr="\\frac{x^2 + "+k+"}{x}";
  var mode=ri(0,2);
  if(mode===0){
    var key="\\( (0, \\infty) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave up?";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\); then \\( f'(x) = 1 - \\frac{"+k+"}{x^2} \\) and \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\). The sign of \\( f'' \\) is the sign of \\( x \\): positive for \\( x > 0 \\). The function is concave up on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (-\\infty, 0) \\)","\\( (-"+r+", "+r+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"up", shape:"rs-"+(("up")==="infl"?"inflection":"concavity")});
  }
  if(mode===1){
    var key="\\( (-\\infty, 0) \\)";
    var prompt="On which interval is \\( f(x) = "+fstr+" \\) concave down?";
    var sol="Write \\( f(x) = x + \\frac{"+k+"}{x} \\); then \\( f'(x) = 1 - \\frac{"+k+"}{x^2} \\) and \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\). The sign of \\( f'' \\) is the sign of \\( x \\): negative for \\( x < 0 \\). The function is concave down on <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( (0, \\infty) \\)","\\( (-"+r+", "+r+") \\)","\\( (-\\infty, \\infty) \\)"], sol, {mode:"down", shape:"rs-"+(("down")==="infl"?"inflection":"concavity")});
  }
  var key="There is no point of inflection: the concavity changes across the asymptote \\( x = 0 \\), where \\( f \\) is undefined";
  var prompt="Which statement about points of inflection of \\( f(x) = "+fstr+" \\) is correct?";
  var sol="The second derivative \\( f''(x) = \\frac{"+(2*k)+"}{x^3} \\) is never zero; it only fails to exist at \\( x = 0 \\), where the function itself is undefined and the graph has its vertical asymptote. Concavity does reverse there, from down to up, but a point of inflection must be a point on the graph. The correct statement is: <b>"+key+"</b>.";
  return mcq(prompt, key, ["There is a point of inflection at \\( x = 0 \\), where the concavity changes from down to up across the vertical asymptote","There is a point of inflection at \\( x = "+r+" \\), the location of the local minimum of \\( f \\) on its graph","There is a point of inflection at \\( x = "+(-r)+" \\), the location of the local maximum of \\( f \\) on its graph"], sol, {mode:"infl", shape:"rs-"+(("infl")==="infl"?"inflection":"concavity")});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Mixed: the oblique asymptote must be produced by division and the inflection-at-the-asymptote option is a real judgement, but with f' and f'' given the rest is the taught readings of indicators 3.25 to 3.28.
E("u5-rat-arc",5,["3.25","3.26","3.27","3.28"],2,"gen",function(){
  function lin(v){ return v===0 ? "x" : (v>0 ? "x - "+v : "x + "+(-v)); }
  if(Math.random()<0.5){
    var h=ri(-5,5), m=ri(Math.abs(h)+1,7), a=m*m-h*h;
    var fstr="\\frac{x^2 + "+a+"}{"+lin(h)+"}";
    var fpstr="\\frac{(x - ("+(h-m)+"))(x - ("+(h+m)+"))}{("+lin(h)+")^2}";
    var fsstr="\\frac{"+(2*m*m)+"}{("+lin(h)+")^3}";
    var mx=h-m, mn=h+m, mxv=2*h-2*m, mnv=2*h+2*m;
    var oblA = h===0 ? "x" : (h>0 ? "x + "+h : "x - "+(-h));
    var extClause="local maximum value "+mxv+" at \\( x = "+mx+" \\) and local minimum value "+mnv+" at \\( x = "+mn+" \\)";
    var extSwap="local maximum value "+mnv+" at \\( x = "+mx+" \\) and local minimum value "+mxv+" at \\( x = "+mn+" \\)";
    var concClause="concave down for \\( x < "+h+" \\) and up for \\( x > "+h+" \\)";
    var key="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extClause+"; "+concClause+", with no point of inflection";
    var d1="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extSwap+"; "+concClause+", with no point of inflection";
    var d2="Vertical asymptote \\( x = "+h+" \\), oblique asymptote \\( y = "+oblA+" \\); "+extClause+"; "+concClause+", with a point of inflection at \\( x = "+h+" \\)";
    var d3="Vertical asymptote \\( x = "+h+" \\), horizontal asymptote \\( y = 1 \\); "+extClause+"; "+concClause+", with no point of inflection";
    var prompt="Let \\( f(x) = "+fstr+" \\), with \\( f'(x) = "+fpstr+" \\) and \\( f''(x) = "+fsstr+" \\). Which statement gives a complete and correct description of the graph of \\( f \\)?";
    var sol="Work through the features one at a time. The denominator vanishes at \\( x = "+h+" \\), a vertical asymptote, and division gives \\( f(x) = "+oblA+" + \\frac{"+(m*m)+"}{"+lin(h)+"} \\), which shows the oblique asymptote \\( y = "+oblA+" \\) (there is no horizontal asymptote, since the numerator has the higher degree). The zeros of \\( f' \\) are \\( x = "+mx+" \\) and \\( x = "+mn+" \\); the sign of \\( f' \\) makes the first a local maximum, with value \\( f("+mx+") = "+mxv+" \\), and the second a local minimum, with value \\( f("+mn+") = "+mnv+" \\). The sign of \\( f'' \\) is the sign of \\( "+lin(h)+" \\), so the graph is concave down before the asymptote and up after it; since \\( f \\) is undefined at \\( x = "+h+" \\), there is no point of inflection. The complete description is <b>"+key+"</b>.";
    return mcq(prompt, key, [d1,d2,d3], sol, {mode:"arcA"});
  }
  var h=ri(-8,8), a1=h+1;
  var numS = h===0 ? "x^2" : (h>0 ? "(x - "+h+")^2" : "(x + "+(-h)+")^2");
  var denS = (h+1)===0 ? "x" : (h+1>0 ? "x - "+(h+1) : "x + "+(-(h+1)));
  var fstr="\\frac{"+numS+"}{"+denS+"}";
  var fpstr="\\frac{(x - ("+h+"))(x - ("+(h+2)+"))}{("+denS+")^2}";
  var fsstr="\\frac{2}{("+denS+")^3}";
  var obl = (1-h)===0 ? "x" : ((1-h)>0 ? "x + "+(1-h) : "x - "+(h-1));
  var key="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with no point of inflection";
  var d1="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 4 \\) at \\( x = "+h+" \\) and local minimum value \\( 0 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with no point of inflection";
  var d2="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave up for \\( x < "+a1+" \\) and down for \\( x > "+a1+" \\), with no point of inflection";
  var d3="Vertical asymptote \\( x = "+a1+" \\), oblique asymptote \\( y = "+obl+" \\); local maximum value \\( 0 \\) at \\( x = "+h+" \\) and local minimum value \\( 4 \\) at \\( x = "+(h+2)+" \\); concave down for \\( x < "+a1+" \\) and up for \\( x > "+a1+" \\), with a point of inflection at \\( x = "+a1+" \\)";
  var prompt="Let \\( f(x) = "+fstr+" \\), with \\( f'(x) = "+fpstr+" \\) and \\( f''(x) = "+fsstr+" \\). Which statement gives a complete and correct description of the graph of \\( f \\)?";
  var sol="Work through the features one at a time. The denominator vanishes at \\( x = "+a1+" \\), a vertical asymptote, and division shows the oblique asymptote \\( y = "+obl+" \\). The zeros of \\( f' \\) are \\( x = "+h+" \\) and \\( x = "+(h+2)+" \\); the sign of \\( f' \\) makes the first a local maximum, with value \\( f("+h+") = 0 \\), and the second a local minimum, with value \\( f("+(h+2)+") = 4 \\). The sign of \\( f'' \\) is the sign of \\( "+denS+" \\), so the graph is concave down before the asymptote and up after it; since \\( f \\) is undefined at \\( x = "+a1+" \\), there is no point of inflection. The complete description is <b>"+key+"</b>.";
  return mcq(prompt, key, [d1,d2,d3], sol, {mode:"arcB"});
});

E("u5-rr-ladder",5,["3.29"],2,"gen",function(){
  var triples=[[3,4,5],[4,3,5],[6,8,10],[8,6,10],[5,12,13],[12,5,13],[8,15,17],[15,8,17],[9,12,15],[12,9,15],[12,16,20],[16,12,20],[7,24,25],[24,7,25],[20,21,29],[21,20,29]];
  var tr=pick(triples), x=tr[0], y=tr[1], L=tr[2];
  var v=pick([0.5,1,1.5,2,2.5,3]);
  if(Math.random()<0.5){
    var ans=-(x*v)/y;
    var prompt="A ladder \\( "+L+" \\) m long leans against a vertical wall. The foot of the ladder is \\( "+x+" \\) m from the wall and is being pulled away from the wall at \\( "+fmt(v)+" \\) m/s. At this instant, how fast is the top of the ladder sliding down the wall, in metres per second? (Give a negative value for a downward rate.)";
    var sol="The foot distance \\( x \\), the height \\( y \\) of the top, and the ladder length satisfy \\( x^2 + y^2 = "+(L*L)+" \\). Differentiating with respect to time and solving for the unknown rate: \\[ \\begin{aligned} 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} &= 0 \\\\ \\frac{dy}{dt} &= -\\frac{x}{y} \\frac{dx}{dt} = -\\frac{"+x+"}{"+y+"} \\left( "+fmt(v)+" \\right) = "+fmt(ans)+" \\end{aligned} \\] The top of the ladder is sliding at <b>"+fmt(ans)+" metres per second</b>, the negative sign showing the height is decreasing.";
    return numq(prompt, ans, 0.011, sol, {mode:"top"});
  }
  var w=pick([0.5,1,1.5,2,2.5,3]);
  var ans=(y*w)/x;
  var prompt="A ladder \\( "+L+" \\) m long leans against a vertical wall. The foot of the ladder is \\( "+x+" \\) m from the wall, and the top is sliding down the wall at \\( "+fmt(w)+" \\) m/s. At this instant, how fast is the foot moving away from the wall, in metres per second?";
  var sol="The foot distance \\( x \\), the height \\( y \\) of the top, and the ladder length satisfy \\( x^2 + y^2 = "+(L*L)+" \\), with \\( y = "+y+" \\) at this instant. Differentiating with respect to time, with \\( \\frac{dy}{dt} = "+(-w)+" \\): \\[ \\begin{aligned} 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} &= 0 \\\\ \\frac{dx}{dt} &= -\\frac{y}{x} \\frac{dy}{dt} = -\\frac{"+y+"}{"+x+"} \\left( "+(-w)+" \\right) = "+fmt(ans)+" \\end{aligned} \\] The foot is moving away from the wall at <b>"+fmt(ans)+" metres per second</b>.";
  return numq(prompt, ans, 0.011, sol, {mode:"foot"});
});

E("u5-rr-cone",5,["3.29"],2,"gen",function(){
  var dims=pick([[3,9],[2,6],[4,8],[3,6],[5,10],[6,9],[4,12],[2,8],[6,12],[5,15]]);
  var R=dims[0], H=dims[1], h0=ri(2,H-1), Q=ri(2,12), mode=ri(0,2);
  var dh=Q*H*H/(Math.PI*R*R*h0*h0);
  var ratio=R/H;
  var tank="A conical tank with radius \\( "+R+" \\) m and height \\( "+H+" \\) m is oriented with its vertex down.";
  if(mode===0){
    var prompt=tank+" Water is being pumped into the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the water depth increasing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\).)";
    var sol="By similar triangles the surface radius is \\( r = \\frac{"+R+"}{"+H+"} h \\), so the volume in terms of the depth alone is \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\). Differentiating and solving for the depth rate at \\( h = "+h0+" \\): \\[ \\begin{aligned} \\frac{dV}{dt} &= \\frac{\\pi "+(R*R)+"}{"+(H*H)+"} h^2 \\frac{dh}{dt} \\\\ \\frac{dh}{dt} &= \\frac{"+Q+" \\times "+(H*H)+"}{\\pi \\times "+(R*R)+" \\times "+(h0*h0)+"} \\approx "+fmt(dh)+" \\end{aligned} \\] The depth is increasing at about <b>"+fmt(dh)+" metres per minute</b>.";
    return numq(prompt, dh, 0.011, sol, {mode:"fill"});
  }
  if(mode===1){
    var prompt=tank+" Water is draining from the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the water depth changing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\). Give a negative value for a decreasing depth.)";
    var sol="By similar triangles the surface radius is \\( r = \\frac{"+R+"}{"+H+"} h \\), so \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\). The volume is decreasing, so \\( \\frac{dV}{dt} = -"+Q+" \\). Differentiating and solving at \\( h = "+h0+" \\): \\[ \\begin{aligned} \\frac{dh}{dt} &= \\frac{-"+Q+" \\times "+(H*H)+"}{\\pi \\times "+(R*R)+" \\times "+(h0*h0)+"} \\approx "+fmt(-dh)+" \\end{aligned} \\] The depth is changing at about <b>"+fmt(-dh)+" metres per minute</b>.";
    return numq(prompt, -dh, 0.011, sol, {mode:"drain"});
  }
  var dr=ratio*dh;
  var prompt=tank+" Water is being pumped into the tank at \\( "+Q+" \\) cubic metres per minute. How fast is the radius of the water surface increasing, in metres per minute, when the depth is \\( "+h0+" \\) m? (Use \\( \\pi \\approx 3.14159 \\).)";
  var sol="Similar triangles give \\( r = \\frac{"+R+"}{"+H+"} h \\) at every instant, and the depth rate at \\( h = "+h0+" \\) comes from the volume relation \\( V = \\frac{\\pi "+(R*R)+"}{"+(3*H*H)+"} h^3 \\): it is \\( \\frac{dh}{dt} \\approx "+fmt(dh)+" \\) metres per minute. Differentiating the similarity relation: \\[ \\begin{aligned} \\frac{dr}{dt} &= \\frac{"+R+"}{"+H+"} \\frac{dh}{dt} \\approx "+fmt(dr)+" \\end{aligned} \\] The surface radius is increasing at about <b>"+fmt(dr)+" metres per minute</b>.";
  return numq(prompt, dr, 0.011, sol, {mode:"radius"});
});

E("u5-rr-separation",5,["3.29"],2,"gen",function(){
  var bases=[[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20],[15,20,25],[7,24,25]];
  var speeds=[20,30,40,50,60,70,80,90];
  var tr, vx, vy, ok=false, tries=0;
  while(!ok && tries<200){ tries++;
    tr=pick(bases); vx=pick(speeds); vy=pick(speeds);
    if((tr[0]*vx+tr[1]*vy)%tr[2]===0) ok=true;
  }
  var x=tr[0]*10, y=tr[1]*10, z=tr[2]*10;
  var dz=(tr[0]*vx+tr[1]*vy)/tr[2];
  var pair=pick([["car","north","east"],["boat","east","north"],["cyclist","north","east"],["hiker","east","north"]]);
  if(Math.random()<0.5){
    var prompt="Two vehicles leave the same intersection at the same time, one travelling "+pair[1]+" and the other travelling "+pair[2]+" along straight roads. At a certain instant the first is \\( "+x+" \\) km from the intersection and moving at \\( "+vx+" \\) km/h, and the second is \\( "+y+" \\) km from the intersection and moving at \\( "+vy+" \\) km/h. At that instant, how fast is the distance between them increasing, in kilometres per hour?";
    var sol="Their distances \\( x \\) and \\( y \\) from the intersection and the separation \\( z \\) form a right triangle: \\( z^2 = x^2 + y^2 \\), with \\( z = "+z+" \\) km at this instant. Differentiating and solving: \\[ \\begin{aligned} 2z \\frac{dz}{dt} &= 2x \\frac{dx}{dt} + 2y \\frac{dy}{dt} \\\\ \\frac{dz}{dt} &= \\frac{"+x+" \\times "+vx+" + "+y+" \\times "+vy+"}{"+z+"} = "+dz+" \\end{aligned} \\] The distance between them is increasing at <b>"+dz+" kilometres per hour</b>.";
    return numq(prompt, dz, 0.011, sol, {mode:"sep", shape:"mode-"+("sep")});
  }
  var prompt="Two vehicles leave the same intersection at the same time, one travelling "+pair[1]+" and the other travelling "+pair[2]+" along straight roads. At a certain instant the first is \\( "+x+" \\) km from the intersection and the second is \\( "+y+" \\) km from the intersection, the second moving at \\( "+vy+" \\) km/h, and the distance between them is increasing at \\( "+dz+" \\) km/h. How fast is the first vehicle moving, in kilometres per hour?";
  var sol="With separation \\( z = "+z+" \\) km at this instant, the relation \\( z^2 = x^2 + y^2 \\) differentiates to \\( z \\frac{dz}{dt} = x \\frac{dx}{dt} + y \\frac{dy}{dt} \\). Solving for the unknown speed: \\[ \\begin{aligned} \\frac{dx}{dt} &= \\frac{"+z+" \\times "+dz+" - "+y+" \\times "+vy+"}{"+x+"} = "+vx+" \\end{aligned} \\] The first vehicle is moving at <b>"+vx+" kilometres per hour</b>.";
  return numq(prompt, vx, 0.011, sol, {mode:"one", shape:"mode-"+("one")});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. The tracking-camera setup is the unit's related-rates template (tangent relation, differentiate, solve for the unknown rate); only the direction of the unknown changes between deals.
E("u5-rr-tracking",5,["3.29"],2,"gen",function(){
  var skins=[
    {obj:"A rocket is launched vertically from a launch pad", cam:"A tracking camera is mounted at ground level", unit:"km", tunit:"km per minute"},
    {obj:"A weather balloon rises vertically from a release site", cam:"A tracking camera is mounted at ground level", unit:"km", tunit:"km per minute"}
  ];
  var sk=pick(skins);
  var pr=pick([[3,4],[4,3],[6,8],[8,6]]);
  var d=pr[0], hh=pr[1], vh=pick([0.5,0.75,1,1.25,1.5,1.75,2,2.5,3]);
  while(((d*vh*100)%(d*d+hh*hh))!==0) vh=pick([0.5,0.75,1,1.25,1.5,1.75,2,2.5,3]);
  var dth=d*vh/(d*d+hh*hh);
  if(Math.random()<0.5){
    var prompt=sk.obj+". "+sk.cam+" \\( "+d+" \\) "+sk.unit+" from the launch point and tracks the object as it rises. When the object is \\( "+hh+" \\) "+sk.unit+" above the ground, it is climbing at \\( "+fmt(vh)+" \\) "+sk.tunit+". At that instant, how fast is the camera's angle of elevation changing, in radians per minute?";
    var sol="Let \\( \\theta \\) be the angle of elevation and \\( h \\) the height. The geometry gives \\( \\tan \\theta = \\frac{h}{"+d+"} \\), but the height itself is not the given rate's variable until it is substituted: the current height \\( h = "+hh+" \\) fixes both \\( \\sec^2 \\theta = 1 + \\frac{"+(hh*hh)+"}{"+(d*d)+"} \\) and the derivative. Differentiating the relation: \\[ \\begin{aligned} \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dh}{dt} \\\\ \\frac{d\\theta}{dt} &= \\frac{"+d+" \\times "+fmt(vh)+"}{"+(d*d)+" + "+(hh*hh)+"} = "+fmt(dth,3)+" \\end{aligned} \\] The angle of elevation is changing at <b>"+fmt(dth,3)+" radians per minute</b>.";
    return numq(prompt, dth, 0.005, sol, {mode:"angle", shape:"mode-"+("angle")});
  }
  var prompt=sk.obj+". "+sk.cam+" \\( "+d+" \\) "+sk.unit+" from the launch point and tracks the object as it rises. When the object is \\( "+hh+" \\) "+sk.unit+" above the ground, the camera's angle of elevation is increasing at \\( "+fmt(dth,3)+" \\) radians per minute. At that instant, how fast is the object climbing, in "+sk.tunit+"?";
  var sol="Let \\( \\theta \\) be the angle of elevation and \\( h \\) the height, so \\( \\tan \\theta = \\frac{h}{"+d+"} \\). Differentiating and using the current height \\( h = "+hh+" \\): \\[ \\begin{aligned} \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dh}{dt} \\\\ \\frac{dh}{dt} &= \\frac{"+(d*d+hh*hh)+"}{"+d+"} \\times "+fmt(dth,3)+" = "+fmt(vh)+" \\end{aligned} \\] The object is climbing at <b>"+fmt(vh)+" "+sk.tunit+"</b>.";
  return numq(prompt, vh, 0.011, sol, {mode:"climb", shape:"mode-"+("climb")});
});

E("u5-rr-interpret",5,["3.30"],1,"var",varset([
  function(){return mcq("A ladder slides down a wall, with \\( x \\) the distance from the wall to the foot and \\( y \\) the height of the top. A student finds \\( \\frac{dy}{dt} = -2.4 \\) m/s at an instant when \\( \\frac{dx}{dt} = 1.8 \\) m/s. The negative sign means",
    "the top of the ladder is moving down the wall at \\( 2.4 \\) m/s",
    ["the top of the ladder is moving down the wall at \\( 1.8 \\) m/s",
     "the height of the top of the ladder is \\( -2.4 \\) m at that instant",
     "the top of the ladder is moving up the wall at \\( 2.4 \\) m/s"],
    "A rate of change carries a direction in its sign: \\( y \\) measures height, so a negative value of \\( \\frac{dy}{dt} \\) means the height is shrinking, at \\( 2.4 \\) m/s. The value \\( 1.8 \\) m/s belongs to the foot, and a height itself cannot be negative here. The negative sign means <b>the top of the ladder is moving down the wall at \\( 2.4 \\) m/s</b>.",{});},
  function(){return mcq("For the same ladder, the foot is pulled away from the wall at a constant rate. As the ladder slides, the value of \\( \\frac{dy}{dt} \\)",
    "changes as the ladder slides, because the ratio \\( x/y \\) in the rate relation changes",
    ["stays constant, because \\( \\frac{dx}{dt} \\) is constant throughout the motion from start to finish",
     "becomes zero when the ladder reaches the ground, then turns positive as it keeps sliding",
     "depends only on the length of the ladder and not on its position"],
    "The rate relation is \\( \\frac{dy}{dt} = -\\frac{x}{y} \\frac{dx}{dt} \\). Even with \\( \\frac{dx}{dt} \\) fixed, the factor \\( x/y \\) grows as the ladder flattens, so the top falls faster and faster. The value of \\( \\frac{dy}{dt} \\) <b>changes as the ladder slides, because the ratio \\( x/y \\) in the rate relation changes</b>.",{});},
  function(){return mcq("Water drains from a conical tank. A calculation gives \\( \\frac{dh}{dt} = -0.35 \\), with \\( h \\) in metres and \\( t \\) in minutes. The correct conclusion is",
    "the water depth is decreasing at \\( 0.35 \\) metres per minute",
    ["the water depth is increasing at \\( 0.35 \\) metres per minute",
     "the water volume is decreasing at \\( 0.35 \\) cubic metres per minute",
     "the water depth is decreasing at \\( 0.35 \\) metres per second"],
    "The differentiated variable is \\( h \\), the depth, so the rate describes the depth, not the volume; the negative sign says the depth is falling, and the time unit is minutes. The correct conclusion is <b>the water depth is decreasing at \\( 0.35 \\) metres per minute</b>.",{});},
  function(){return mcq("A person walks away from a streetlight at \\( 1.5 \\) m/s, and a calculation shows the tip of the person's shadow moving at \\( 2.5 \\) m/s. This result is",
    "reasonable: the tip of a shadow can move faster than the person casting it",
    ["impossible: a rate produced by the motion cannot exceed \\( 1.5 \\) m/s",
     "reasonable: the tip of a shadow always moves at exactly twice the speed",
     "impossible: the tip of a shadow cannot move at a constant speed at all"],
    "Similar triangles amplify the motion: the shadow lengthens as the person walks, and the lengthening adds to the walking speed, so the tip can outpace the person. There is no rule capping a derived rate at the given rate. The result is <b>reasonable: the tip of a shadow can move faster than the person casting it</b>.",{});},
  function(){return mcq("Air is pumped into a spherical balloon, and both \\( \\frac{dV}{dt} \\) and \\( \\frac{dr}{dt} \\) are positive. A classmate claims \\( \\frac{dS}{dt} \\), the rate for the surface area, must be negative because the same air spreads over a larger surface. The claim is",
    "incorrect: \\( S = 4\\pi r^2 \\) grows as \\( r \\) grows, so \\( \\frac{dS}{dt} \\) is positive as well",
    ["correct: a growing radius makes the surface area decrease",
     "incorrect: \\( \\frac{dS}{dt} \\) is zero because the surface area stays constant while the balloon inflates",
     "correct: \\( \\frac{dS}{dt} \\) has the opposite sign of \\( \\frac{dV}{dt} \\) for a sphere, as the two rates trade off"],
    "Surface area is an increasing function of the radius, \\( S = 4\\pi r^2 \\), so \\( \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} > 0 \\) whenever the radius grows. Spreading thinner describes thickness, not area. The claim is <b>incorrect: \\( S = 4\\pi r^2 \\) grows as \\( r \\) grows, so \\( \\frac{dS}{dt} \\) is positive as well</b>.",{});}
]));

E("u5-opt-setup",5,["3.31","3.32"],2,"gen",function(){
  var mode=ri(0,5);
  if(mode===0){
    var A=pick([12,16,20,24,30,36,40]), B=pick([10,14,18,22,26,34,38]);
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Which function gives the volume of the box in terms of \\( x \\)?";
    var key="\\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\)";
    var sol="Each cut removes \\( x \\) from both ends of each side, so the base measures \\( "+A+" - 2x \\) by \\( "+B+" - 2x \\), and the height is \\( x \\). Volume is height times base area. The volume function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( V(x) = x("+A+" - x)("+B+" - x) \\)","\\( V(x) = ("+A+" - 2x)("+B+" - 2x) \\)","\\( V(x) = x("+A+" - 2x)("+B+" - x) \\)"], sol, {mode:"box", shape:"mode-"+("box")});
  }
  if(mode===1){
    var F=pick([40,48,60,80,96,100,120]);
    var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, so the fence covers three sides. With \\( x \\) the length of each side perpendicular to the wall, which function gives the area of the pen in terms of \\( x \\)?";
    var key="\\( A(x) = x("+F+" - 2x) \\)";
    var sol="The two sides of length \\( x \\) use \\( 2x \\) of the fence, leaving \\( "+F+" - 2x \\) for the side parallel to the wall. Area is the product of the two side lengths. The area function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( A(x) = x("+F+" - x) \\)","\\( A(x) = x("+F+" - 4x) \\)","\\( A(x) = (x + 2)("+F+" - 2x) \\)"], sol, {mode:"fence", shape:"mode-"+("fence")});
  }
  if(mode===2){
    var V0=pick([250,400,500,640,750,1000]);
    var prompt="A closed cylindrical can must hold \\( "+V0+" \\) cubic centimetres. Which equation expresses the height \\( h \\) of the can in terms of its radius \\( r \\)?";
    var key="\\( h = \\frac{"+V0+"}{\\pi r^2} \\)";
    var sol="The volume constraint is \\( \\pi r^2 h = "+V0+" \\). Solving the constraint for \\( h \\) gives the parameter equation. The height is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( h = \\frac{"+V0+"}{2\\pi r} \\)","\\( h = "+V0+"\\pi r^2 \\)","\\( h = \\frac{\\pi r^2}{"+V0+"} \\)"], sol, {mode:"canparam", shape:"mode-"+("canparam")});
  }
  if(mode===3){
    var V0=pick([250,400,500,640,750,1000]);
    var prompt="A closed cylindrical can must hold \\( "+V0+" \\) cubic centimetres. Which function gives the surface area of the can in terms of its radius \\( r \\) alone?";
    var key="\\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"}{r} \\)";
    var sol="The constraint gives \\( h = \\frac{"+V0+"}{\\pi r^2} \\). The surface area is two caps plus the lateral area: \\( S = 2\\pi r^2 + 2\\pi r h \\), and substituting the constraint turns the second term into \\( \\frac{"+(2*V0)+"}{r} \\). The surface area function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( S(r) = 2\\pi r^2 + \\frac{"+V0+"}{r} \\)","\\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"}{r} \\)","\\( S(r) = 2\\pi r^2 + "+(2*V0)+"r \\)"], sol, {mode:"canobj", shape:"mode-"+("canobj")});
  }
  if(mode===5){
    /* Scenario arm added Nov 13, 2026 (build order step 9): the tiered
       charter pricing setup from the Math 31 applications files. */
    var P0=pick([60,75,80,90,100,120]), T=pick([20,25,30,40,50]), d=pick([1,2]);
    var key="\\( R(n) = n("+(P0+d*T)+" - "+(d===1?"n":d+"n")+") \\)";
    var prompt="A tour boat charges "+P0+" dollars per person when at most "+T+" people board. If more than "+T+" people board, the fare for every passenger drops by "+d+(d===1?" dollar":" dollars")+" for each passenger beyond "+T+". For \\( n > "+T+" \\), which function gives the total revenue \\( R(n) \\) in dollars?";
    var sol="With \\( n > "+T+" \\) passengers, each passenger beyond "+T+" lowers every fare by "+d+(d===1?" dollar":" dollars")+", so the fare per person is \\( "+P0+" - "+d+"(n - "+T+") = "+(P0+d*T)+" - "+d+"n \\) dollars. Revenue is the number of passengers times the fare each one pays. The revenue function is <b>"+key+"</b>.";
    return mcq(prompt, key, ["\\( R(n) = n("+P0+" - "+(d===1?"n":d+"n")+") \\)","\\( R(n) = "+P0+"n - "+d+"(n - "+T+") \\)","\\( R(n) = n("+(P0+d*T)+" + "+(d===1?"n":d+"n")+") \\)"], sol, {mode:"charter", shape:"mode-"+("charter"),P0:P0,T:T,d:d});
  }
  var P=pick([24,32,40,48,60,80,100]), half=P/2;
  var prompt="A rectangular garden plot is to be enclosed with \\( "+P+" \\) m of fencing on all four sides. With \\( x \\) one side length, which function gives the area in terms of \\( x \\)?";
  var key="\\( A(x) = x("+half+" - x) \\)";
  var sol="The perimeter constraint \\( 2x + 2y = "+P+" \\) gives the other side as \\( y = "+half+" - x \\). Area is the product of the sides. The area function is <b>"+key+"</b>.";
  return mcq(prompt, key, ["\\( A(x) = x("+P+" - x) \\)","\\( A(x) = x("+half+" - 2x) \\)","\\( A(x) = (x + 1)("+half+" - x) \\)"], sol, {mode:"perim", shape:"mode-"+("perim")});
});

E("u5-opt-solve-a",5,["3.33"],2,"gen",function(){
  var mode=ri(0,3);
  if(mode===0){
    var a=pick([12,15,18,21,24,27,30,33,36,42,48]), x=a/6, V=2*a*a*a/27, base=2*a/3;
    /* V'(x) = (a - 2x)(a - 6x), displayed with the greatest common factor
       of each binomial out front (Dec 10, 2026 ruling): for example
       a = 24 gives 12(12 - x)(4 - x), not (24 - 2x)(24 - 6x). */
    function gcd5(u,v){ u=Math.abs(u); v=Math.abs(v); while(v){ var t=u%v; u=v; v=t; } return u||1; }
    var g1=gcd5(a,2), g2=gcd5(a,6);
    function fac5(c,m){ return "("+c+" - "+(m===1?"x":m+"x")+")"; }
    var vpS=(g1*g2)+fac5(a/g1,2/g1)+fac5(a/g2,6/g2);
    var ask=ri(0,2);
    if(ask===0){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. Find the value of \\( x \\), in centimetres, that maximizes the volume.";
      var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\) for \\( 0 < x < "+(a/2)+" \\). Differentiating: \\[ \\begin{aligned} V'(x) &= "+vpS+" \\end{aligned} \\] The interior critical value is \\( x = \\frac{"+a+"}{6} = "+fmt(x)+" \\) (the other zero, \\( x = "+(a/2)+" \\), is the endpoint where the volume is zero), and \\( V' \\) changes from positive to negative there, so it gives the maximum. The maximizing cut is <b>"+fmt(x)+" centimetres</b>.";
      return numq(prompt, x, 0.011, sol, {mode:"boxsqx", shape:"opt-"+(/^fence/.test(("boxsqx"))?"fence":(/^perim/.test(("boxsqx"))?"perimeter":"box"))});
    }
    if(ask===1){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. Find the maximum volume of the box, in cubic centimetres.";
      var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\), with \\( V'(x) = "+vpS+" \\). The maximum occurs at \\( x = "+fmt(x)+" \\), where the base side is \\( "+a+" - 2x = "+fmt(base)+" \\) cm. \\[ \\begin{aligned} V("+fmt(x)+") &= "+fmt(x)+" \\times "+fmt(base)+"^2 = "+V+" \\end{aligned} \\] The maximum volume is <b>"+V+" cubic centimetres</b>.";
      return numq(prompt, V, 0.011, sol, {mode:"boxsqV", shape:"opt-"+(/^fence/.test(("boxsqV"))?"fence":(/^perim/.test(("boxsqV"))?"perimeter":"box"))});
    }
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a square sheet of cardboard \\( "+a+" \\) cm by \\( "+a+" \\) cm and folding up the sides. When the volume is maximized, what is the side length of the square base, in centimetres?";
    var sol="The volume is \\( V(x) = x("+a+" - 2x)^2 \\), maximized at \\( x = "+fmt(x)+" \\) from \\( V'(x) = "+vpS+" = 0 \\). The base side is \\( "+a+" - 2x \\). \\[ \\begin{aligned} "+a+" - 2 \\times "+fmt(x)+" &= "+fmt(base)+" \\end{aligned} \\] The base side at the maximum is <b>"+fmt(base)+" centimetres</b>.";
    return numq(prompt, base, 0.011, sol, {mode:"boxsqbase", shape:"opt-"+(/^fence/.test(("boxsqbase"))?"fence":(/^perim/.test(("boxsqbase"))?"perimeter":"box"))});
  }
  if(mode===1){
    var rects=[[10,16,2,144],[15,24,3,486],[25,40,5,2250],[30,48,6,3888]];
    var rc=pick(rects), A=rc[0], B=rc[1], xx=rc[2], VV=rc[3];
    if(Math.random()<0.5){
      var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Find the value of \\( x \\), in centimetres, that maximizes the volume.";
      var sol="The volume is \\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\). Its derivative \\( V'(x) = "+(A*B)+" - "+(4*(A+B))+"x + 12x^2 \\) factors with zeros at \\( x = "+xx+" \\) and at a value beyond the feasible range \\( 0 < x < "+(A/2)+" \\); the sign change of \\( V' \\) at \\( x = "+xx+" \\) is from positive to negative. The maximizing cut is <b>"+xx+" centimetres</b>.";
      return numq(prompt, xx, 0.011, sol, {mode:"boxrect", shape:"opt-"+(/^fence/.test(("boxrect"))?"fence":(/^perim/.test(("boxrect"))?"perimeter":"box"))});
    }
    var prompt="An open-top box is made by cutting squares of side \\( x \\) from the corners of a \\( "+A+" \\) cm by \\( "+B+" \\) cm sheet of cardboard and folding up the sides. Find the maximum volume of the box, in cubic centimetres.";
    var sol="The volume is \\( V(x) = x("+A+" - 2x)("+B+" - 2x) \\), and \\( V'(x) = "+(A*B)+" - "+(4*(A+B))+"x + 12x^2 \\) is zero in the feasible range at \\( x = "+xx+" \\), where the base measures \\( "+(A-2*xx)+" \\) cm by \\( "+(B-2*xx)+" \\) cm. \\[ \\begin{aligned} V("+xx+") &= "+xx+" \\times "+(A-2*xx)+" \\times "+(B-2*xx)+" = "+VV+" \\end{aligned} \\] The maximum volume is <b>"+VV+" cubic centimetres</b>.";
    return numq(prompt, VV, 0.011, sol, {mode:"boxrectV", shape:"opt-"+(/^fence/.test(("boxrectV"))?"fence":(/^perim/.test(("boxrectV"))?"perimeter":"box"))});
  }
  if(mode===2){
    var F=pick([24,32,40,48,60,80,100,120,160,200]), ask=ri(0,2);
    var xs=F/4, par=F/2, Amax=F*F/8;
    if(ask===0){
      var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. Find the length, in metres, of each side perpendicular to the wall that maximizes the area.";
      var sol="With \\( x \\) the perpendicular side, the area is \\( A(x) = x("+F+" - 2x) \\). \\[ \\begin{aligned} A'(x) &= "+F+" - 4x \\\\ x &= \\frac{"+F+"}{4} = "+xs+" \\end{aligned} \\] The derivative changes from positive to negative there, so this is the maximum. The perpendicular sides should be <b>"+xs+" metres</b>.";
      return numq(prompt, xs, 0.011, sol, {mode:"fencex", shape:"opt-"+(/^fence/.test(("fencex"))?"fence":(/^perim/.test(("fencex"))?"perimeter":"box"))});
    }
    if(ask===1){
      var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. Find the maximum area of the pen, in square metres.";
      var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) and \\( A'(x) = "+F+" - 4x \\), so the maximum is at \\( x = "+xs+" \\), where the parallel side is \\( "+F+" - 2 \\times "+xs+" = "+par+" \\) m. \\[ \\begin{aligned} A("+xs+") &= "+xs+" \\times "+par+" = "+Amax+" \\end{aligned} \\] The maximum area is <b>"+Amax+" square metres</b>.";
      return numq(prompt, Amax, 0.011, sol, {mode:"fenceA", shape:"opt-"+(/^fence/.test(("fenceA"))?"fence":(/^perim/.test(("fenceA"))?"perimeter":"box"))});
    }
    var prompt="A farmer uses \\( "+F+" \\) m of fencing to enclose a rectangular pen against an existing straight wall, the fence covering three sides. When the area is maximized, how long is the side parallel to the wall, in metres?";
    var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) is maximized at \\( x = "+xs+" \\) (where \\( A'(x) = "+F+" - 4x = 0 \\)). The parallel side is what remains of the fence: \\[ \\begin{aligned} "+F+" - 2 \\times "+xs+" &= "+par+" \\end{aligned} \\] The parallel side is <b>"+par+" metres</b>.";
    return numq(prompt, par, 0.011, sol, {mode:"fencepar", shape:"opt-"+(/^fence/.test(("fencepar"))?"fence":(/^perim/.test(("fencepar"))?"perimeter":"box"))});
  }
  var P=pick([16,20,24,28,32,36,40,48,56,60,80,100]);
  if(Math.random()<0.5){
    var prompt="A rectangular plot is enclosed with \\( "+P+" \\) m of fencing on all four sides. Find the side length, in metres, of the plot of maximum area.";
    var sol="With side \\( x \\), the other side is \\( "+(P/2)+" - x \\) and \\( A(x) = x("+ (P/2) +" - x) \\). Then \\( A'(x) = "+(P/2)+" - 2x = 0 \\) gives \\( x = "+(P/4)+" \\), a maximum by the sign change of \\( A' \\). The maximum-area plot is a square with side <b>"+(P/4)+" metres</b>.";
    return numq(prompt, P/4, 0.011, sol, {mode:"perimx", shape:"opt-"+(/^fence/.test(("perimx"))?"fence":(/^perim/.test(("perimx"))?"perimeter":"box"))});
  }
  var prompt="A rectangular plot is enclosed with \\( "+P+" \\) m of fencing on all four sides. Find the maximum area, in square metres.";
  var sol="With side \\( x \\), \\( A(x) = x("+(P/2)+" - x) \\), maximized at \\( x = "+(P/4)+" \\) where \\( A'(x) = "+(P/2)+" - 2x = 0 \\). Both sides are then \\( "+(P/4)+" \\) m. \\[ \\begin{aligned} A &= "+(P/4)+" \\times "+(P/4)+" = "+(P*P/16)+" \\end{aligned} \\] The maximum area is <b>"+(P*P/16)+" square metres</b>.";
  return numq(prompt, P*P/16, 0.011, sol, {mode:"perimA", shape:"opt-"+(/^fence/.test(("perimA"))?"fence":(/^perim/.test(("perimA"))?"perimeter":"box"))});
});

E("u5-opt-solve-b",5,["3.33"],2,"gen",function(){
  var mode=ri(0,5);
  if(mode===0){
    var m=pick([1,2,3,4,5,6]), V0=2*m*m*m;
    if(Math.random()<0.5){
      var prompt="A closed cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the radius of the can, in centimetres.";
      var sol="With \\( h = \\frac{"+V0+"}{r^2} \\) from the volume constraint (the \\( \\pi \\) cancels), the surface area is \\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\). \\[ \\begin{aligned} S'(r) &= 4\\pi r - \\frac{"+(2*V0)+"\\pi}{r^2} = 0 \\\\ r^3 &= \\frac{"+V0+"}{2} = "+(m*m*m)+" \\\\ r &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there, so the material is minimized. The radius is <b>"+m+" centimetres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"canr", shape:"opt-"+(/^post/.test(("canr"))?"poster":(/^num/.test(("canr"))?"numbers":(/^can/.test(("canr"))?"closedcan":(/^ocan/.test(("canr"))?"opencan":(/^box/.test(("canr"))?"box":"enclosure")))))});
    }
    var prompt="A closed cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the height of the can, in centimetres.";
    var sol="Minimizing \\( S(r) = 2\\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\) gives \\( r^3 = "+(m*m*m)+" \\), so \\( r = "+m+" \\) cm. The constraint \\( \\pi r^2 h = "+V0+"\\pi \\) then gives the height. \\[ \\begin{aligned} h &= \\frac{"+V0+"}{"+(m*m)+"} = "+(2*m)+" \\end{aligned} \\] The height is <b>"+(2*m)+" centimetres</b>, twice the radius.";
    return numq(prompt, 2*m, 0.011, sol, {mode:"canh", shape:"opt-"+(/^post/.test(("canh"))?"poster":(/^num/.test(("canh"))?"numbers":(/^can/.test(("canh"))?"closedcan":(/^ocan/.test(("canh"))?"opencan":(/^box/.test(("canh"))?"box":"enclosure")))))});
  }
  if(mode===1){
    var m=pick([1,2,3,4,5,6]), V0=m*m*m;
    if(Math.random()<0.5){
      var prompt="An open-top cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the radius of the can, in centimetres.";
      var sol="With \\( h = \\frac{"+V0+"}{r^2} \\) from the volume constraint, the material is one base plus the lateral area: \\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\). \\[ \\begin{aligned} S'(r) &= 2\\pi r - \\frac{"+(2*V0)+"\\pi}{r^2} = 0 \\\\ r^3 &= "+V0+" \\\\ r &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there, so the material is minimized. The radius is <b>"+m+" centimetres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"ocanr", shape:"opt-"+(/^post/.test(("ocanr"))?"poster":(/^num/.test(("ocanr"))?"numbers":(/^can/.test(("ocanr"))?"closedcan":(/^ocan/.test(("ocanr"))?"opencan":(/^box/.test(("ocanr"))?"box":"enclosure")))))});
    }
    var prompt="An open-top cylindrical can must hold \\( "+V0+"\\pi \\) cubic centimetres and use the least possible material. Find the height of the can, in centimetres.";
    var sol="Minimizing \\( S(r) = \\pi r^2 + \\frac{"+(2*V0)+"\\pi}{r} \\) gives \\( r^3 = "+V0+" \\), so \\( r = "+m+" \\) cm. The constraint \\( \\pi r^2 h = "+V0+"\\pi \\) then gives \\[ \\begin{aligned} h &= \\frac{"+V0+"}{"+(m*m)+"} = "+m+" \\end{aligned} \\] The height is <b>"+m+" centimetres</b>, equal to the radius.";
    return numq(prompt, m, 0.011, sol, {mode:"ocanh", shape:"opt-"+(/^post/.test(("ocanh"))?"poster":(/^num/.test(("ocanh"))?"numbers":(/^can/.test(("ocanh"))?"closedcan":(/^ocan/.test(("ocanh"))?"opencan":(/^box/.test(("ocanh"))?"box":"enclosure")))))});
  }
  if(mode===2){
    var m=pick([2,3,4,5,6]), V0=m*m*m/2;
    var ask=ri(0,2), Smin=3*m*m, hh=m/2;
    if(ask===0){
      var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres and use the least possible material. Find the side length of the base, in metres.";
      var sol="With base side \\( x \\), the height is \\( h = \\frac{"+fmt(V0)+"}{x^2} \\) and the material is \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\). \\[ \\begin{aligned} S'(x) &= 2x - \\frac{"+(4*V0)+"}{x^2} = 0 \\\\ x^3 &= "+(2*V0)+" \\\\ x &= "+m+" \\end{aligned} \\] The derivative changes from negative to positive there. The base side is <b>"+m+" metres</b>.";
      return numq(prompt, m, 0.011, sol, {mode:"boxx", shape:"opt-"+(/^post/.test(("boxx"))?"poster":(/^num/.test(("boxx"))?"numbers":(/^can/.test(("boxx"))?"closedcan":(/^ocan/.test(("boxx"))?"opencan":(/^box/.test(("boxx"))?"box":"enclosure")))))});
    }
    if(ask===1){
      var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres and use the least possible material. Find the height of the box, in metres.";
      var sol="Minimizing \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\) gives \\( x^3 = "+(2*V0)+" \\), so the base side is \\( x = "+m+" \\) m. The height follows from the volume: \\[ \\begin{aligned} h &= \\frac{"+fmt(V0)+"}{"+(m*m)+"} = "+fmt(hh)+" \\end{aligned} \\] The height is <b>"+fmt(hh)+" metres</b>.";
      return numq(prompt, hh, 0.011, sol, {mode:"boxh", shape:"opt-"+(/^post/.test(("boxh"))?"poster":(/^num/.test(("boxh"))?"numbers":(/^can/.test(("boxh"))?"closedcan":(/^ocan/.test(("boxh"))?"opencan":(/^box/.test(("boxh"))?"box":"enclosure")))))});
    }
    var prompt="An open-top box with a square base must hold \\( "+fmt(V0)+" \\) cubic metres. Find the least possible amount of material, in square metres.";
    var sol="Minimizing \\( S(x) = x^2 + \\frac{"+(4*V0)+"}{x} \\) gives the base side \\( x = "+m+" \\) m and height \\( h = "+fmt(hh)+" \\) m. The material is the base plus four sides: \\[ \\begin{aligned} S &= "+(m*m)+" + 4 \\times "+m+" \\times "+fmt(hh)+" = "+Smin+" \\end{aligned} \\] The least possible material is <b>"+Smin+" square metres</b>.";
    return numq(prompt, Smin, 0.011, sol, {mode:"boxS", shape:"opt-"+(/^post/.test(("boxS"))?"poster":(/^num/.test(("boxS"))?"numbers":(/^can/.test(("boxS"))?"closedcan":(/^ocan/.test(("boxS"))?"opencan":(/^box/.test(("boxS"))?"box":"enclosure")))))});
  }
  if(mode===3){
    var mg=pick([[3,2,96,12,8,24],[1,2,72,6,12,32],[2,1,50,10,5,18],[5,2,90,15,6,10],[2,3,96,8,12,24],[4,2,72,12,6,8]]);
    var sm=mg[0], tm=mg[1], A0=mg[2], w=mg[3], hg=mg[4], pr=mg[5], ask=ri(0,2);
    var setup="A poster has area \\( "+A0+" \\) square centimetres, with margins of \\( "+tm+" \\) cm at the top and bottom and \\( "+sm+" \\) cm at the sides. The printed area is maximized.";
    if(ask===0){
      var prompt=setup+" Find the width of the poster, in centimetres.";
      var sol="With width \\( w \\), the height is \\( \\frac{"+A0+"}{w} \\) and the printed area is \\( P(w) = (w - "+(2*sm)+") \\left( \\frac{"+A0+"}{w} - "+(2*tm)+" \\right) = "+A0+" - "+(2*tm)+"w - \\frac{"+(2*sm*A0)+"}{w} + "+(4*sm*tm)+" \\). \\[ \\begin{aligned} P'(w) &= -"+(2*tm)+" + \\frac{"+(2*sm*A0)+"}{w^2} = 0 \\\\ w^2 &= "+(w*w)+" \\\\ w &= "+w+" \\end{aligned} \\] The poster width is <b>"+w+" centimetres</b>.";
      return numq(prompt, w, 0.011, sol, {mode:"postw", shape:"opt-"+(/^post/.test(("postw"))?"poster":(/^num/.test(("postw"))?"numbers":(/^can/.test(("postw"))?"closedcan":(/^ocan/.test(("postw"))?"opencan":(/^box/.test(("postw"))?"box":"enclosure")))))});
    }
    if(ask===1){
      var prompt=setup+" Find the height of the poster, in centimetres.";
      var sol="Maximizing the printed area \\( P(w) = "+A0+" - "+(2*tm)+"w - \\frac{"+(2*sm*A0)+"}{w} + "+(4*sm*tm)+" \\) gives the width \\( w = "+w+" \\) cm (from \\( P'(w) = 0 \\)). The height is \\( \\frac{"+A0+"}{"+w+"} = "+hg+" \\) cm. The poster height is <b>"+hg+" centimetres</b>.";
      return numq(prompt, hg, 0.011, sol, {mode:"posth", shape:"opt-"+(/^post/.test(("posth"))?"poster":(/^num/.test(("posth"))?"numbers":(/^can/.test(("posth"))?"closedcan":(/^ocan/.test(("posth"))?"opencan":(/^box/.test(("posth"))?"box":"enclosure")))))});
    }
    var prompt=setup+" Find the maximum printed area, in square centimetres.";
    var sol="The printed area is maximized at poster width \\( w = "+w+" \\) cm and height \\( "+hg+" \\) cm. Removing the margins leaves a printed region of \\( "+w+" - "+(2*sm)+" = "+(w-2*sm)+" \\) cm by \\( "+hg+" - "+(2*tm)+" = "+(hg-2*tm)+" \\) cm. \\[ \\begin{aligned} P &= "+(w-2*sm)+" \\times "+(hg-2*tm)+" = "+pr+" \\end{aligned} \\] The maximum printed area is <b>"+pr+" square centimetres</b>.";
    return numq(prompt, pr, 0.011, sol, {mode:"postP", shape:"opt-"+(/^post/.test(("postP"))?"poster":(/^num/.test(("postP"))?"numbers":(/^can/.test(("postP"))?"closedcan":(/^ocan/.test(("postP"))?"opencan":(/^box/.test(("postP"))?"box":"enclosure")))))});
  }
  if(mode===5){
    /* Scenario arm added Nov 13, 2026 (build order step 9): the
       fixed-sum number problems from the Math 31 applications files. */
    var S=pick([12,16,20,24,30,36,40,48,60]), half2=S/2, fam=pick(["sumsq","prod"]), askN=ri(0,1);
    if(fam==="sumsq"){
      var minV=S*S/2;
      if(askN===0){
        var prompt="Two positive numbers add to "+S+". Find the minimum possible value of the sum of their squares.";
        var sol="Let one number be \\( x \\); the other is \\( "+S+" - x \\). The sum of the squares is \\( Q(x) = x^2 + ("+S+" - x)^2 = 2x^2 - "+(2*S)+"x + "+(S*S)+" \\). \\[ \\begin{aligned} Q'(x) &= 4x - "+(2*S)+" = 0 \\\\ x &= "+half2+" \\end{aligned} \\] The second derivative is positive, so this is the minimum, reached when both numbers equal \\( "+half2+" \\). \\[ \\begin{aligned} Q("+half2+") &= "+half2+"^2 + "+half2+"^2 = "+minV+" \\end{aligned} \\] The minimum sum of squares is <b>"+minV+"</b>.";
        return numq(prompt, minV, 0.011, sol, {mode:"numsumsq", shape:"opt-"+(/^post/.test(("numsumsq"))?"poster":(/^num/.test(("numsumsq"))?"numbers":(/^can/.test(("numsumsq"))?"closedcan":(/^ocan/.test(("numsumsq"))?"opencan":(/^box/.test(("numsumsq"))?"box":"enclosure"))))),S:S,ask:"value",ans:minV});
      }
      var prompt="Two positive numbers add to "+S+". The sum of their squares is as small as possible. What is the value of each number?";
      var sol="With the numbers \\( x \\) and \\( "+S+" - x \\), the sum of the squares is \\( Q(x) = 2x^2 - "+(2*S)+"x + "+(S*S)+" \\), and \\( Q'(x) = 4x - "+(2*S)+" = 0 \\) gives \\( x = "+half2+" \\). The other number is \\( "+S+" - "+half2+" = "+half2+" \\) as well: the sum of squares is least when the total is split evenly. Each number is <b>"+half2+"</b>.";
      return numq(prompt, half2, 0.011, sol, {mode:"numsumsq", shape:"opt-"+(/^post/.test(("numsumsq"))?"poster":(/^num/.test(("numsumsq"))?"numbers":(/^can/.test(("numsumsq"))?"closedcan":(/^ocan/.test(("numsumsq"))?"opencan":(/^box/.test(("numsumsq"))?"box":"enclosure"))))),S:S,ask:"each",ans:half2});
    }
    var maxV=half2*half2;
    if(askN===0){
      var prompt="Two positive numbers add to "+S+". Find the maximum possible value of their product.";
      var sol="Let one number be \\( x \\); the other is \\( "+S+" - x \\). The product is \\( P(x) = x("+S+" - x) = "+S+"x - x^2 \\). \\[ \\begin{aligned} P'(x) &= "+S+" - 2x = 0 \\\\ x &= "+half2+" \\end{aligned} \\] The second derivative is negative, so this is the maximum, reached when both numbers equal \\( "+half2+" \\). \\[ \\begin{aligned} P("+half2+") &= "+half2+" \\times "+half2+" = "+maxV+" \\end{aligned} \\] The maximum product is <b>"+maxV+"</b>.";
      return numq(prompt, maxV, 0.011, sol, {mode:"numprod", shape:"opt-"+(/^post/.test(("numprod"))?"poster":(/^num/.test(("numprod"))?"numbers":(/^can/.test(("numprod"))?"closedcan":(/^ocan/.test(("numprod"))?"opencan":(/^box/.test(("numprod"))?"box":"enclosure"))))),S:S,ask:"value",ans:maxV});
    }
    var prompt="Two positive numbers add to "+S+". Their product is as large as possible. What is the value of each number?";
    var sol="With the numbers \\( x \\) and \\( "+S+" - x \\), the product is \\( P(x) = "+S+"x - x^2 \\), and \\( P'(x) = "+S+" - 2x = 0 \\) gives \\( x = "+half2+" \\). The other number is \\( "+S+" - "+half2+" = "+half2+" \\) as well: the product is greatest when the total is split evenly. Each number is <b>"+half2+"</b>.";
    return numq(prompt, half2, 0.011, sol, {mode:"numprod", shape:"opt-"+(/^post/.test(("numprod"))?"poster":(/^num/.test(("numprod"))?"numbers":(/^can/.test(("numprod"))?"closedcan":(/^ocan/.test(("numprod"))?"opencan":(/^box/.test(("numprod"))?"box":"enclosure"))))),S:S,ask:"each",ans:half2});
  }
  var A0=pick([36,64,100,144,225,400,900]), sd=Math.sqrt(A0);
  if(Math.random()<0.5){
    var prompt="A rectangular enclosure must have area \\( "+A0+" \\) square metres and use the least possible fencing on all four sides. Find the side length, in metres, of the enclosure.";
    var sol="With sides \\( x \\) and \\( \\frac{"+A0+"}{x} \\), the fencing is \\( P(x) = 2x + \\frac{"+(2*A0)+"}{x} \\). \\[ \\begin{aligned} P'(x) &= 2 - \\frac{"+(2*A0)+"}{x^2} = 0 \\\\ x^2 &= "+A0+" \\\\ x &= "+sd+" \\end{aligned} \\] The derivative changes from negative to positive there. The enclosure is a square with side <b>"+sd+" metres</b>.";
    return numq(prompt, sd, 0.011, sol, {mode:"minside", shape:"opt-"+(/^post/.test(("minside"))?"poster":(/^num/.test(("minside"))?"numbers":(/^can/.test(("minside"))?"closedcan":(/^ocan/.test(("minside"))?"opencan":(/^box/.test(("minside"))?"box":"enclosure")))))});
  }
  var prompt="A rectangular enclosure must have area \\( "+A0+" \\) square metres. Find the least possible amount of fencing, in metres, needed on all four sides.";
  var sol="Minimizing \\( P(x) = 2x + \\frac{"+(2*A0)+"}{x} \\) gives \\( x = "+sd+" \\) m, and the other side is also \\( \\frac{"+A0+"}{"+sd+"} = "+sd+" \\) m. \\[ \\begin{aligned} P &= 4 \\times "+sd+" = "+(4*sd)+" \\end{aligned} \\] The least possible fencing is <b>"+(4*sd)+" metres</b>.";
  return numq(prompt, 4*sd, 0.011, sol, {mode:"minper", shape:"opt-"+(/^post/.test(("minper"))?"poster":(/^num/.test(("minper"))?"numbers":(/^can/.test(("minper"))?"closedcan":(/^ocan/.test(("minper"))?"opencan":(/^box/.test(("minper"))?"box":"enclosure")))))});
});

E("u5-opt-endpoint",5,["3.33","3.34"],3,"gen",function(){
  var F, W, tries=0;
  do { F=ri(60,160); W=ri(16,60); tries++; } while((F%2!==0 || W%2!==0 || W>=F/2) && tries<120);
  var x=(F-W)/2, Amax=W*(F-W)/2, xstar=F/4, parstar=F-2*xstar;
  var skin=pick(["wall","hedge"]);
  var bound = skin==="wall" ? "an existing wall that is only \\( "+W+" \\) m long" : "an existing hedge that is only \\( "+W+" \\) m long";
  if(Math.random()<0.5){
    var prompt="A rectangular pen is built against "+bound+", using \\( "+F+" \\) m of fencing for the other three sides. Because the side parallel to the boundary cannot exceed \\( "+W+" \\) m, find the maximum area of the pen, in square metres.";
    var sol="With \\( x \\) the side perpendicular to the boundary, the parallel side is \\( "+F+" - 2x \\) and the area is \\( A(x) = x("+F+" - 2x) \\). The constraint \\( "+F+" - 2x \\le "+W+" \\) forces \\( x \\ge "+x+" \\). The unconstrained critical point \\( x = "+xstar+" \\) (from \\( A'(x) = "+F+" - 4x = 0 \\)) would need a parallel side of \\( "+parstar+" \\) m, longer than the boundary allows, so it is not available. On the feasible interval \\( A'(x) = "+F+" - 4x \\) stays negative, so the area is largest at the left endpoint \\( x = "+x+" \\), where the parallel side uses the full \\( "+W+" \\) m. \\[ \\begin{aligned} A("+x+") &= "+x+" \\times "+W+" = "+Amax+" \\end{aligned} \\] The maximum area is <b>"+Amax+" square metres</b>, attained at the boundary of the feasible region, not at the critical point.";
    return numq(prompt, Amax, 0.011, sol, {mode:"area"});
  }
  var prompt="A rectangular pen is built against "+bound+", using \\( "+F+" \\) m of fencing for the other three sides. Find the length, in metres, of each side perpendicular to the boundary in the pen of maximum area.";
  var sol="With \\( x \\) the perpendicular side, \\( A(x) = x("+F+" - 2x) \\) and \\( A'(x) = "+F+" - 4x \\). The critical point \\( x = "+xstar+" \\) would force the parallel side to be \\( "+parstar+" \\) m, exceeding the \\( "+W+" \\) m boundary, so it is infeasible. The constraint \\( "+F+" - 2x \\le "+W+" \\) gives \\( x \\ge "+x+" \\), and \\( A \\) is decreasing throughout that feasible interval, so the maximum sits at its left endpoint. The perpendicular sides are <b>"+x+" metres</b> each.";
  return numq(prompt, x, 0.011, sol, {mode:"side"});
});

/* Tiered charter pricing (3.33, L3, CR 3). New entry added Nov 13, 2026
   (build order step 9): the tiered charter problem from the Math 31
   applications files, rewritten. The optimum nStar is chosen first and
   the base fare is read off it (P0 = d(2 nStar - T)), so the vertex of
   the discount-tier revenue sits exactly at nStar, the fare there is
   exactly d*nStar, and the maximum revenue is exactly d*nStar^2. */
// Level 3 audit Nov 29, 2026: retagged 3 to 2. Build the discount-tier revenue and read the vertex: the drilled optimization template. As generated, the vertex always lands inside the tier and within capacity, so the tier and capacity conditions never change the answer.
E("u5-opt-charter",5,["3.33"],2,"gen",function(){
  var skins=[
    {biz:"A whale-watching company",veh:"tour boat",loc:"out of Bay Bulls",capWord:"passengers"},
    {biz:"A harbour cruise company",veh:"cruise boat",loc:"in St. John's harbour",capWord:"passengers"},
    {biz:"A fishing charter company",veh:"charter boat",loc:"out of Petty Harbour",capWord:"passengers"},
    {biz:"A bus company",veh:"charter bus",loc:"for a school trip to Gros Morne",capWord:"passengers"}
  ];
  var sk=pick(skins);
  var d,T,Cap,nStar,P0,t=0;
  do{
    d=pick([1,2]);T=pick([20,24,25,30,32,40]);Cap=pick([60,64,70,75,80,90,100]);
    var lo=Math.max(T+3,Math.floor(Cap/2)+1);
    nStar=ri(lo,Cap-2);P0=d*(2*nStar-T);t++;
  }while(t<300&&(P0<45||P0>180));
  if(t>=300){d=1;T=30;Cap=80;nStar=45;P0=60;}
  var fareStar=d*nStar, revStar=d*nStar*nStar, revT=P0*T;
  var terms="The "+sk.veh+" holds at most "+Cap+" "+sk.capWord+". The fare is "+P0+" dollars per person when at most "+T+" people board. If more than "+T+" people board, the fare for every person drops by "+d+(d===1?" dollar":" dollars")+" for each person beyond "+T+".";
  var ask=ri(0,2);
  var dc=(d===1?"":d);
  var deriv="For \\( n > "+T+" \\) the fare per person is \\( "+P0+" - "+d+"(n - "+T+") = "+(P0+d*T)+" - "+dc+"n \\), so the revenue is \\[ \\begin{aligned} R(n) &= n("+(P0+d*T)+" - "+dc+"n) = -"+dc+"n^2 + "+(P0+d*T)+"n \\\\ R'(n) &= "+(P0+d*T)+" - "+(2*d)+"n \\end{aligned} \\] Setting \\( R'(n) = 0 \\) gives \\( n = "+nStar+" \\), and \\( R''(n) = -"+(2*d)+" < 0 \\), so this critical point is a maximum of the discount-tier revenue. It lies inside the tier (\\( "+nStar+" > "+T+" \\)) and within capacity (\\( "+nStar+" \\le "+Cap+" \\)). For comparison, the best revenue with no discount is at \\( n = "+T+" \\): \\( "+P0+" \\times "+T+" = "+revT+" \\) dollars, less than the discount-tier maximum of "+revStar+" dollars.";
  if(ask===0){
    return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" How many people must board for the revenue to be as large as possible?",
      nStar,0.011,deriv+" The revenue is maximized with <b>"+nStar+" people</b> aboard.",
      {mode:"count",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:nStar});
  }
  if(ask===1){
    return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" What is the greatest possible revenue, in dollars?",
      revStar,0.011,deriv+" At \\( n = "+nStar+" \\) the fare per person is \\( "+(P0+d*T)+" - "+d+" \\times "+nStar+" = "+fareStar+" \\) dollars, so the greatest revenue is \\( "+nStar+" \\times "+fareStar+" = \\) <b>"+revStar+" dollars</b>.",
      {mode:"revenue",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:revStar});
  }
  return numq(sk.biz+" runs a "+sk.veh+" "+sk.loc+". "+terms+" When the revenue is as large as possible, what is the fare paid by each person, in dollars?",
    fareStar,0.011,deriv+" At \\( n = "+nStar+" \\) the fare per person is \\( "+(P0+d*T)+" - "+d+" \\times "+nStar+" = \\) <b>"+fareStar+" dollars</b>.",
    {mode:"fare",skin:sk.biz,P0:P0,d:d,T:T,Cap:Cap,nStar:nStar,ans:fareStar});
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key, with one exception:
   Sample 2's concavity item prints the inflection point's y-coordinate
   as 77/25 in all five of its options, including its key; the correct
   value is 77/45, and cpt-s-curve-concavity uses 77/45. Entries carry
   the cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
// CRMARKS: cpt-c-curve-intercepts=2
// CRMARKS: cpt-c-curve-monotonic=4
// CRMARKS: cpt-c-curve-concavity=4
// CRMARKS: cpt-c-asymptotes-vertical=4
// CRMARKS: cpt-c-asymptotes-horizontal=4
// CRMARKS: cpt-c-related-rates=7
// CRMARKS: cpt-c-optimization=7
// BIMODAL: cpt-c-curve-intercepts=a
// BIMODAL: cpt-c-curve-monotonic=a
// BIMODAL: cpt-c-curve-concavity=a
// BIMODAL: cpt-c-asymptotes-vertical=a
// BIMODAL: cpt-c-asymptotes-horizontal=a
// BIMODAL: cpt-c-related-rates=a
// BIMODAL: cpt-c-optimization=a
E("cpt-c-curve-intercepts",5,["3.28","3.24"],1,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (a) Determine the \\(x\\)- and \\(y\\)-intercepts of the graph of \\(f(x)\\), if any.",
    "\\(x\\)-intercepts \\((-2, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\((0, -4)\\)",
    ["\\(x\\)-intercepts \\((-2, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\((0, 4)\\)",
     "\\(x\\)-intercept \\((2, 0)\\) only; \\(y\\)-intercept \\((0, -4)\\)",
     "\\(x\\)-intercepts \\((-2, 0)\\), \\((2, 0)\\) and \\((1, 0)\\); \\(y\\)-intercept \\((0, -4)\\)"],
    "The \\(x\\)-intercepts occur where the numerator is zero: \\(x^2 - 4 = 0\\) gives \\(x = \\pm 2\\), and both values are in the domain. (The value \\(x = 1\\) makes the denominator zero, so it is a vertical asymptote, not an intercept.) The \\(y\\)-intercept is \\(f(0) = \\frac{-4}{1} = -4\\). The intercepts are <b>\\((-2, 0)\\) and \\((2, 0)\\); \\((0, -4)\\)</b>.",
    {src:"CPT-C Q8a"});}
]));
E("cpt-c-curve-monotonic",5,["3.25"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (b) Determine the intervals on which \\(f(x)\\) is increasing or decreasing, and classify any relative (local) extrema.",
    "Increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
    ["Increasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); decreasing on \\((1, 4)\\); relative minimum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
     "Increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative minimum at \\(\\left(4, \\frac{4}{3}\\right)\\)",
     "Increasing on \\((-\\infty, 4)\\); decreasing on \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)"],
    "The derivative \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) is zero at \\(x = 4\\) and undefined at the asymptote \\(x = 1\\). Checking the sign of \\(f'\\) on each interval: negative on \\((-\\infty, 1)\\), positive on \\((1, 4)\\), and negative on \\((4, \\infty)\\). So \\(f\\) decreases, then increases, then decreases, and \\(f(4) = \\frac{16 - 4}{9} = \\frac{4}{3}\\) is a relative maximum. The answer is <b>increasing on \\((1, 4)\\); decreasing on \\((-\\infty, 1)\\) and \\((4, \\infty)\\); relative maximum at \\(\\left(4, \\frac{4}{3}\\right)\\)</b>.",
    {src:"CPT-C Q8b"});}
]));
E("cpt-c-curve-concavity",5,["3.26"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{x^2 - 4}{(x - 1)^2}\\), with derivatives \\(f'(x) = \\frac{-2x + 8}{(x - 1)^3}\\) and \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\). (c) Determine the intervals on which \\(f(x)\\) is concave upward or concave downward, and identify any points of inflection.",
    "Concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)",
    ["Concave upward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave downward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)",
     "Concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); no points of inflection",
     "Concave downward on \\(\\left(-\\infty, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)"],
    "The second derivative \\(f''(x) = \\frac{4x - 22}{(x - 1)^4}\\) has a positive denominator wherever it is defined, so its sign follows \\(4x - 22\\): negative for \\(x < \\frac{11}{2}\\) and positive for \\(x > \\frac{11}{2}\\). The graph is therefore concave downward on both sides of the asymptote \\(x = 1\\) up to \\(\\frac{11}{2}\\), and concave upward after it. Concavity changes at \\(x = \\frac{11}{2}\\), where the point \\(f\\left(\\frac{11}{2}\\right) = \\frac{\\frac{121}{4} - 4}{\\frac{81}{4}} = \\frac{105}{81} = \\frac{35}{27}\\) is on the graph, so it is a point of inflection. The answer is <b>concave downward on \\((-\\infty, 1)\\) and \\(\\left(1, \\frac{11}{2}\\right)\\); concave upward on \\(\\left(\\frac{11}{2}, \\infty\\right)\\); point of inflection at \\(\\left(\\frac{11}{2}, \\frac{35}{27}\\right)\\)</b>.",
    {src:"CPT-C Q8c"});}
]));
E("cpt-c-asymptotes-vertical",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{3x^3 - 3x^2 - 18x}{x^3 - 9x}\\). (a) Find the vertical asymptotes of the graph of \\(f(x)\\), if any.",
    "\\(x = -3\\)",
    ["\\(x = 0\\) and \\(x = 3\\)","\\(x = 0\\), \\(x = 3\\) and \\(x = -3\\)","There are no vertical asymptotes"],
    "Factor the numerator and the denominator: \\(f(x) = \\frac{3x(x - 3)(x + 2)}{x(x - 3)(x + 3)} = \\frac{3(x + 2)}{x + 3}\\) for \\(x \\ne 0, 3\\). The factors \\(x\\) and \\((x - 3)\\) cancel, so \\(x = 0\\) and \\(x = 3\\) are holes, not asymptotes. The reduced denominator is zero at \\(x = -3\\), where the function grows without bound. The vertical asymptote is <b>\\(x = -3\\)</b>.",
    {src:"CPT-C Q9a"});}
]));
E("cpt-c-asymptotes-horizontal",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{3x^3 - 3x^2 - 18x}{x^3 - 9x}\\). (b) Find the horizontal asymptotes of the graph of \\(f(x)\\), if any.",
    "\\(y = 3\\)",
    ["\\(y = 0\\)","\\(y = 1\\)","There is no horizontal asymptote"],
    "Using the reduced form \\(f(x) = \\frac{3(x + 2)}{x + 3}\\) (for \\(x \\ne 0, 3\\)), the end behaviour is \\(\\lim_{x \\to \\pm\\infty} \\frac{3(x + 2)}{x + 3} = 3\\), the ratio of the leading coefficients. The horizontal asymptote is <b>\\(y = 3\\)</b>.",
    {src:"CPT-C Q9b"});}
]));
E("cpt-c-related-rates",5,["3.29","3.30"],2,"var",varset([
  function(){return mcq("A spotlight on the ground is shining on a vertical wall \\(12\\) m away. A person who is \\(1.8\\) m tall walks from the spotlight directly toward the wall at a speed of \\(1.5\\) m/s. How fast is the height of the person's shadow on the wall decreasing when the person is \\(4\\) m from the wall?",
    "The shadow height is decreasing at \\(\\frac{81}{160}\\) m/s",
    ["The shadow height is decreasing at \\(\\frac{27}{160}\\) m/s","The shadow height is decreasing at \\(\\frac{81}{80}\\) m/s","The shadow height is increasing at \\(\\frac{81}{160}\\) m/s"],
    "Let \\(x\\) be the person's distance from the spotlight and \\(H\\) the height of the shadow on the wall. By similar triangles, \\(\\frac{H}{1.8} = \\frac{12}{x}\\), so \\(H = \\frac{21.6}{x}\\). Differentiating with respect to time: \\(\\frac{dH}{dt} = -\\frac{21.6}{x^2} \\cdot \\frac{dx}{dt}\\). When the person is \\(4\\) m from the wall, \\(x = 12 - 4 = 8\\) m and \\(\\frac{dx}{dt} = 1.5\\) m/s, so \\(\\frac{dH}{dt} = -\\frac{21.6}{64}(1.5) = -\\frac{81}{160}\\) m/s. The negative sign means the height is shrinking: <b>the shadow height is decreasing at \\(\\frac{81}{160}\\) m/s</b>.",
    {src:"CPT-C Q6"});}
]));
E("cpt-c-optimization",5,["3.31","3.33"],2,"var",varset([
  function(){return mcq("An open-top rectangular box with a square base has a volume of \\(32\\) cm\\(^3\\). Find the dimensions of the box that minimize the amount of material used.",
    "\\(4 \\text{ cm} \\times 4 \\text{ cm} \\times 2 \\text{ cm}\\)",
    ["\\(2 \\text{ cm} \\times 2 \\text{ cm} \\times 8 \\text{ cm}\\)","\\(4 \\text{ cm} \\times 2 \\text{ cm} \\times 4 \\text{ cm}\\)","\\(8 \\text{ cm} \\times 8 \\text{ cm} \\times 0.5 \\text{ cm}\\)"],
    "Let the square base have side \\(x\\) and the height be \\(h\\). The volume gives \\(x^2 h = 32\\), so \\(h = \\frac{32}{x^2}\\). The material used is the base plus the four sides: \\(S(x) = x^2 + 4xh = x^2 + \\frac{128}{x}\\). Setting \\(S'(x) = 2x - \\frac{128}{x^2} = 0\\) gives \\(x^3 = 64\\), so \\(x = 4\\) cm, and \\(h = \\frac{32}{16} = 2\\) cm. (The second derivative is positive there, confirming a minimum.) The dimensions are <b>\\(4 \\text{ cm} \\times 4 \\text{ cm} \\times 2 \\text{ cm}\\)</b>.",
    {src:"CPT-C Q7"});}
]));
E("cpt-s-curve-intercepts",5,["3.28"],1,"var",varset([
  function(){return mcq("Determine the \\(x\\)- and \\(y\\)-intercepts of the graph of \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\).",
    "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\(\\left(0, -\\frac{9}{4}\\right)\\)",
    ["\\(x\\)-intercepts \\((-3, 0)\\), \\((3, 0)\\) and \\((2, 0)\\); \\(y\\)-intercept \\(\\left(0, -\\frac{9}{4}\\right)\\)",
     "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\((0, -9)\\)",
     "\\(x\\)-intercepts \\((-3, 0)\\) and \\((3, 0)\\); \\(y\\)-intercept \\(\\left(0, \\frac{9}{4}\\right)\\)"],
    "The \\(x\\)-intercepts occur where the numerator is zero: \\(x^2 - 9 = 0\\) gives \\(x = \\pm 3\\), and both are in the domain. (The value \\(x = 2\\) makes the denominator zero, so it is a vertical asymptote, not an intercept.) The \\(y\\)-intercept is \\(f(0) = \\frac{-9}{4}\\). The intercepts are <b>\\((-3, 0)\\) and \\((3, 0)\\); \\(\\left(0, -\\frac{9}{4}\\right)\\)</b>.",
    {src:"CPT-S P14"});}
]));
E("cpt-s-curve-monotonic",5,["3.25"],2,"var",varset([
  function(){return mcq("Identify the intervals on which the function \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\) is increasing or decreasing, and classify any relative extrema.",
    "Increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative maximum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
    ["Increasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); decreasing on \\(\\left(2, \\frac{9}{2}\\right)\\); relative minimum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
     "Increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative minimum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)",
     "Increasing on \\((2, \\infty)\\); decreasing on \\((-\\infty, 2)\\); no relative extrema"],
    "The quotient rule gives \\(f'(x) = \\frac{2x(x - 2) - 2(x^2 - 9)}{(x - 2)^3} = \\frac{18 - 4x}{(x - 2)^3}\\), which is zero at \\(x = \\frac{9}{2}\\) and undefined at the asymptote \\(x = 2\\). Checking the sign of \\(f'\\): negative on \\((-\\infty, 2)\\), positive on \\(\\left(2, \\frac{9}{2}\\right)\\), and negative on \\(\\left(\\frac{9}{2}, \\infty\\right)\\). So \\(f\\) increases only between the asymptote and \\(\\frac{9}{2}\\), and \\(f\\left(\\frac{9}{2}\\right) = \\frac{\\frac{81}{4} - 9}{\\frac{25}{4}} = \\frac{45}{25} = \\frac{9}{5}\\) is a relative maximum. The answer is <b>increasing on \\(\\left(2, \\frac{9}{2}\\right)\\); decreasing on \\((-\\infty, 2)\\) and \\(\\left(\\frac{9}{2}, \\infty\\right)\\); relative maximum at \\(\\left(\\frac{9}{2}, \\frac{9}{5}\\right)\\)</b>.",
    {src:"CPT-S P15"});}
]));
E("cpt-s-curve-concavity",5,["3.26"],2,"var",varset([
  function(){return mcq("Identify the intervals on which \\(f(x) = \\frac{x^2 - 9}{(x - 2)^2}\\) is concave up or concave down, and identify any points of inflection.",
    "Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)",
    ["Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{25}\\right)\\)",
     "Concave down on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave up on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)",
     "Concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); no points of inflection"],
    "Differentiating \\(f'(x) = \\frac{18 - 4x}{(x - 2)^3}\\) gives \\(f''(x) = \\frac{8x - 46}{(x - 2)^4}\\). The denominator is positive wherever it is defined, so the sign of \\(f''\\) follows \\(8x - 46\\): negative for \\(x < \\frac{23}{4}\\) and positive for \\(x > \\frac{23}{4}\\). Concavity changes at \\(x = \\frac{23}{4}\\), where \\(f\\left(\\frac{23}{4}\\right) = \\frac{\\frac{529}{16} - 9}{\\frac{225}{16}} = \\frac{385}{225} = \\frac{77}{45}\\), so that point is a point of inflection. The answer is <b>concave up on \\(\\left(\\frac{23}{4}, \\infty\\right)\\); concave down on \\((-\\infty, 2)\\) and \\(\\left(2, \\frac{23}{4}\\right)\\); point of inflection at \\(\\left(\\frac{23}{4}, \\frac{77}{45}\\right)\\)</b>.",
    {src:"CPT-S P16 (key corrected; see header note)"});}
]));
E("cpt-s-asymptotes-vertical",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{4x^3 - 4x^2 - 24x}{x^3 - 3x^2}\\). Determine the vertical asymptote(s) of the graph of \\(f(x)\\).",
    "\\(x = 0\\)",
    ["\\(x = 0\\) and \\(x = 3\\)","\\(x = 3\\)","\\(x = -3\\)"],
    "Factor the numerator and the denominator: \\(f(x) = \\frac{4x(x - 3)(x + 2)}{x^2(x - 3)} = \\frac{4(x + 2)}{x}\\) for \\(x \\ne 3\\). The factor \\((x - 3)\\) cancels, so \\(x = 3\\) is a hole, not an asymptote. The reduced denominator is zero at \\(x = 0\\), where the function grows without bound. The vertical asymptote is <b>\\(x = 0\\)</b>.",
    {src:"CPT-S P17"});}
]));
E("cpt-s-asymptotes-horizontal",5,["3.28"],2,"var",varset([
  function(){return mcq("Consider the function \\(f(x) = \\frac{4x^3 - 4x^2 - 24x}{x^3 - 3x^2}\\). Determine the horizontal asymptote(s) of the graph of \\(f(x)\\).",
    "\\(y = 4\\)",
    ["\\(y = 0\\)","\\(y = -4\\)","\\(y = 0\\) and \\(y = 3\\)"],
    "Using the reduced form \\(f(x) = \\frac{4(x + 2)}{x}\\) (for \\(x \\ne 3\\)), the end behaviour is \\(\\lim_{x \\to \\pm\\infty} \\frac{4(x + 2)}{x} = 4\\), the ratio of the leading coefficients. The horizontal asymptote is <b>\\(y = 4\\)</b>.",
    {src:"CPT-S P18"});}
]));
E("cpt-s-related-rates",5,["3.29","3.30"],2,"var",varset([
  function(){return mcq("A spotlight on the ground is shining on a vertical wall \\(15\\) m away. A person who is \\(2\\) m tall walks from the spotlight directly toward the wall at a speed of \\(1.2\\) m/s. How fast is the height of the person's shadow on the wall changing when the person is \\(5\\) m from the wall?",
    "The shadow height is decreasing at \\(\\frac{9}{25}\\) m/s",
    ["The shadow height is increasing at \\(\\frac{9}{25}\\) m/s","The shadow height is decreasing at \\(\\frac{36}{25}\\) m/s","The shadow height is decreasing at \\(\\frac{1}{4}\\) m/s"],
    "Let \\(x\\) be the person's distance from the spotlight and \\(H\\) the height of the shadow on the wall. By similar triangles, \\(\\frac{H}{2} = \\frac{15}{x}\\), so \\(H = \\frac{30}{x}\\). Differentiating with respect to time: \\(\\frac{dH}{dt} = -\\frac{30}{x^2} \\cdot \\frac{dx}{dt}\\). When the person is \\(5\\) m from the wall, \\(x = 15 - 5 = 10\\) m and \\(\\frac{dx}{dt} = 1.2\\) m/s, so \\(\\frac{dH}{dt} = -\\frac{30}{100}(1.2) = -\\frac{9}{25}\\) m/s. The negative sign means the height is shrinking: <b>the shadow height is decreasing at \\(\\frac{9}{25}\\) m/s</b>.",
    {src:"CPT-S P19"});}
]));
E("cpt-s-optimization",5,["3.31","3.33"],2,"var",varset([
  function(){return mcq("An open-top rectangular box with the length \\(2\\) times the width has a volume of \\(36\\) cm\\(^3\\). What are the dimensions of the box that minimize the amount of material used?",
    "\\(3 \\text{ cm} \\times 6 \\text{ cm} \\times 2 \\text{ cm}\\)",
    ["\\(4 \\text{ cm} \\times 2 \\text{ cm} \\times 4.5 \\text{ cm}\\)","\\(12 \\text{ cm} \\times 3 \\text{ cm} \\times 1 \\text{ cm}\\)","\\(3 \\text{ cm} \\times 1.5 \\text{ cm} \\times 8 \\text{ cm}\\)"],
    "Let the width be \\(w\\), so the length is \\(2w\\), and let the height be \\(h\\). The volume gives \\(2w^2 h = 36\\), so \\(h = \\frac{18}{w^2}\\). The material used is the base plus the four sides: \\(S(w) = 2w^2 + 2(2w)h + 2wh = 2w^2 + 6wh = 2w^2 + \\frac{108}{w}\\). Setting \\(S'(w) = 4w - \\frac{108}{w^2} = 0\\) gives \\(w^3 = 27\\), so \\(w = 3\\) cm, the length is \\(6\\) cm, and \\(h = \\frac{18}{9} = 2\\) cm. The dimensions are <b>\\(3 \\text{ cm} \\times 6 \\text{ cm} \\times 2 \\text{ cm}\\)</b> (width \\(\\times\\) length \\(\\times\\) height).",
    {src:"CPT-S P20"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-curve-intercepts","cpt-c-curve-monotonic","cpt-c-curve-concavity","cpt-c-asymptotes-vertical","cpt-c-asymptotes-horizontal","cpt-c-related-rates","cpt-c-optimization","cpt-s-curve-intercepts","cpt-s-curve-monotonic","cpt-s-curve-concavity","cpt-s-asymptotes-vertical","cpt-s-asymptotes-horizontal","cpt-s-related-rates","cpt-s-optimization"].indexOf(e.id)>=0)e.cpt=true;});
