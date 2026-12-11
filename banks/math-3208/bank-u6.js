// Math 3208 Unit 6 Calculus of Trigonometry question bank
// CRMARKS: u6-inv-exact=1
// CRMARKS: u6-inv-compose=2
// CRMARKS: u6-trig-limit=2
// CRMARKS: u6-trig-deriv=3
// CRMARKS: u6-invderiv=2
// CRMARKS: u6-angle-rate=2
// CRMARKS: u6-limit-param=2
// CRMARKS: u6-wcr-tangent-slope-tan=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-inv-relate=2
// CRMARKS: u6-std-limits=2
// CRMARKS: u6-inv-restrict=2
// CRMARKS: u6-inv-graph=2
// CRMARKS: u6-deriv-proof=2
// CRMARKS: u6-invderiv-derive=2
// BIMODAL: u6-trig-deriv=b
// BIMODAL: u6-limit-param=a
// BIMODAL: u6-invderiv=b
// BIMODAL: u6-inv-compose=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-inv-relate=a
// BIMODAL: u6-std-limits=b
// BIMODAL: u6-inv-restrict=b
// BIMODAL: u6-inv-graph=a
// BIMODAL: u6-deriv-proof=b
// BIMODAL: u6-invderiv-derive=b
/* ================= Unit 6: Calculus of Trigonometry (MA3208.1.12 to 1.15, 2.19 to 2.20, 3.35 to 3.40) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 6 (Calculus of Trigonometry), tranche 2 entries.
   Format per brief-common.md. Fractions are written as literal \frac strings
   inside math delimiters. All trigonometry is in radians. All scenarios and
   values are original. */

function u6gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u6fr(p,q){var g=u6gcd(p,q);p/=g;q/=g;if(q===1)return ""+p;if(p<0)return "-\\frac{"+(-p)+"}{"+q+"}";return "\\frac{"+p+"}{"+q+"}";}
function u6powS(e){return e===1?"x":"x^"+e;}
function u6pick3(pool,key){var c=pool.filter(function(s){return s!==key;}),out=[];while(out.length<3){var s=pick(c);if(out.indexOf(s)<0)out.push(s);}return out;}

var U6ANG=[["-\\frac{\\pi}{2}",-Math.PI/2],["-\\frac{\\pi}{3}",-Math.PI/3],["-\\frac{\\pi}{4}",-Math.PI/4],["-\\frac{\\pi}{6}",-Math.PI/6],["0",0],["\\frac{\\pi}{6}",Math.PI/6],["\\frac{\\pi}{4}",Math.PI/4],["\\frac{\\pi}{3}",Math.PI/3],["\\frac{\\pi}{2}",Math.PI/2],["\\frac{2\\pi}{3}",2*Math.PI/3],["\\frac{3\\pi}{4}",3*Math.PI/4],["\\frac{5\\pi}{6}",5*Math.PI/6],["\\pi",Math.PI]];
var U6PAIRS=[[6,3],[6,2],[8,2],[8,4],[9,3],[4,2],[10,5],[3,6],[2,8],[4,8],[5,10],[10,2],[12,4],[12,3]];

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u6-extrema-trig=extrema of a sin x + b cos x by the standard derivative procedure
// LEVELBASIS: u6-angle-rate=related rates on the tangent relation; the taught template
// LEVELBASIS: u6-limit-param=one standard-limit fact inverted to recover the parameter
E("u6-inv-exact",6,["1.15"],1,"gen",function(){
  var RS="\\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right]", RC="[0, \\pi]", RT="\\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right)";
  var ROWS=[
    {f:"\\arcsin",w:"sine",rng:RS,a:"0",av:0,ai:4},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{1}{2}",av:0.5,ai:5},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{\\sqrt{2}}{2}",av:Math.SQRT1_2,ai:6},
    {f:"\\arcsin",w:"sine",rng:RS,a:"\\frac{\\sqrt{3}}{2}",av:Math.sqrt(3)/2,ai:7},
    {f:"\\arcsin",w:"sine",rng:RS,a:"1",av:1,ai:8},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{1}{2}",av:-0.5,ai:3},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{\\sqrt{2}}{2}",av:-Math.SQRT1_2,ai:2},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-\\frac{\\sqrt{3}}{2}",av:-Math.sqrt(3)/2,ai:1},
    {f:"\\arcsin",w:"sine",rng:RS,a:"-1",av:-1,ai:0},
    {f:"\\arccos",w:"cosine",rng:RC,a:"1",av:1,ai:4},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{\\sqrt{3}}{2}",av:Math.sqrt(3)/2,ai:5},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{\\sqrt{2}}{2}",av:Math.SQRT1_2,ai:6},
    {f:"\\arccos",w:"cosine",rng:RC,a:"\\frac{1}{2}",av:0.5,ai:7},
    {f:"\\arccos",w:"cosine",rng:RC,a:"0",av:0,ai:8},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{1}{2}",av:-0.5,ai:9},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{\\sqrt{2}}{2}",av:-Math.SQRT1_2,ai:10},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-\\frac{\\sqrt{3}}{2}",av:-Math.sqrt(3)/2,ai:11},
    {f:"\\arccos",w:"cosine",rng:RC,a:"-1",av:-1,ai:12},
    {f:"\\arctan",w:"tangent",rng:RT,a:"0",av:0,ai:4},
    {f:"\\arctan",w:"tangent",rng:RT,a:"\\frac{\\sqrt{3}}{3}",av:1/Math.sqrt(3),ai:5},
    {f:"\\arctan",w:"tangent",rng:RT,a:"1",av:1,ai:6},
    {f:"\\arctan",w:"tangent",rng:RT,a:"\\sqrt{3}",av:Math.sqrt(3),ai:7},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-1",av:-1,ai:2},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-\\sqrt{3}",av:-Math.sqrt(3),ai:1},
    {f:"\\arctan",w:"tangent",rng:RT,a:"-\\frac{\\sqrt{3}}{3}",av:-1/Math.sqrt(3),ai:3}
  ];
  var r=pick(ROWS), pool=[], ds=[];
  for(var i=0;i<U6ANG.length;i++){ if(i!==r.ai) pool.push(i); }
  while(ds.length<3){ var j=pick(pool); if(ds.indexOf(j)<0) ds.push(j); }
  var key="\\( "+U6ANG[r.ai][0]+" \\)";
  var distract=ds.map(function(j){return "\\( "+U6ANG[j][0]+" \\)";});
  var prompt=pick(["What is the exact value of ","Evaluate ","Determine the exact value of "])+"\\( "+r.f+" \\left( "+r.a+" \\right) \\)?";
  var sol="The value \\( "+r.f+" v \\) is the angle in the interval \\( "+r.rng+" \\) whose "+r.w+" equals \\( v \\). The angle in that interval whose "+r.w+" is \\( "+r.a+" \\) is \\( "+U6ANG[r.ai][0]+" \\). The exact value is <b>"+key+"</b>.";
  return mcq(prompt, key, distract, sol, {f:r.f, av:r.av, ai:r.ai});
});

E("u6-inv-relate",6,["1.12"],1,"var",varset([
  function(){return mcq("If \\( y = \\arcsin x \\), which statement is true?",
    "\\( \\sin y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)",
    ["\\( \\sin y = x \\) and \\( 0 \\leq y \\leq \\pi \\)",
     "\\( \\cos y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)",
     "\\( \\sin y = x \\) and \\( -\\pi \\leq y \\leq \\pi \\)"],
    "An inverse function undoes the original: \\( y = \\arcsin x \\) means \\( \\sin y = x \\). The outputs of \\( \\arcsin \\) are exactly the restricted domain of sine, the interval \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). The true statement is <b>\\( \\sin y = x \\) and \\( -\\frac{\\pi}{2} \\leq y \\leq \\frac{\\pi}{2} \\)</b>.",{});},
  function(){return mcq("The graph of \\( y = \\arccos x \\) is obtained from the graph of \\( y = \\cos x \\) on \\( [0, \\pi] \\) by reflecting across",
    "the line \\( y = x \\)",
    ["the \\( x \\)-axis","the \\( y \\)-axis","the line \\( y = -x \\)"],
    "Inverse functions swap the roles of input and output, which interchanges the coordinates of every point. Interchanging coordinates is reflection across the line \\( y = x \\). The reflection is across <b>the line \\( y = x \\)</b>.",{});},
  function(){return mcq("What is the domain of the function \\( y = \\arctan x \\)?",
    "all real numbers",
    ["\\( [-1, 1] \\)","\\( [0, \\pi] \\)","\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)"],
    "On the interval \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) the tangent function takes every real value, so its inverse accepts every real number as an input. The interval listed among the choices is the range of \\( \\arctan \\), not its domain. The domain is <b>all real numbers</b>.",{});},
  function(){return mcq("The equation \\( \\arcsin(\\sin x) = x \\) holds exactly when",
    "\\( x \\) lies in \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",
    ["\\( x \\) lies in \\( [0, \\pi] \\)","\\( x \\) lies in \\( [-\\pi, \\pi] \\)","\\( x \\) is any real number"],
    "The outer function \\( \\arcsin \\) can only return values in its range, the interval \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). Outside that interval the composition returns the equivalent angle inside the range instead. The equation holds exactly when <b>\\( x \\) lies in \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)</b>.",{});},
  function(){return mcq("For \\( -1 \\leq x \\leq 1 \\), the value of \\( \\arcsin x + \\arccos x \\) is",
    "\\( \\frac{\\pi}{2} \\)",
    ["\\( 0 \\)","\\( \\pi \\)","\\( \\frac{3\\pi}{2} \\)"],
    "Let \\( \\theta = \\arcsin x \\). Then \\( \\arccos x \\) is the complementary angle \\( \\frac{\\pi}{2} - \\theta \\), since sine and cosine swap roles on complementary angles. The two terms therefore always add to the same constant. The value is <b>\\( \\frac{\\pi}{2} \\)</b>.",{});}
]));

E("u6-std-limits",6,["2.19"],1,"var",varset([
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\sin x}{x} \\)?",
    "\\( 1 \\)",
    ["\\( 0 \\)","\\( -1 \\)","the limit does not exist"],
    "This is one of the standard trigonometric limits. Squeezing \\( \\frac{\\sin x}{x} \\) between \\( \\cos x \\) and \\( 1 \\), both of which approach \\( 1 \\) as \\( x \\to 0 \\), forces the quotient to the same value. The limit is <b>\\( 1 \\)</b>.",{});},
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\cos x - 1}{x} \\)?",
    "\\( 0 \\)",
    ["\\( 1 \\)","\\( -1 \\)","the limit does not exist"],
    "Multiply the numerator and denominator by \\( \\cos x + 1 \\): the quotient becomes \\( -\\frac{\\sin x}{x} \\cdot \\frac{\\sin x}{\\cos x + 1} \\), which approaches \\( -1 \\times \\frac{0}{2} = 0 \\). The limit is <b>\\( 0 \\)</b>.",{});},
  function(){return mcq("A table of values of \\( \\frac{\\sin x}{x} \\) at \\( x = \\pm 0.1 \\), \\( \\pm 0.01 \\) and \\( \\pm 0.001 \\) gives values approaching \\( 1 \\) from below on both sides. This table is informal evidence that",
    "\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\), with the expression undefined at \\( 0 \\) itself",
    ["\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 0 \\), with the expression undefined at \\( 0 \\) itself",
     "the expression has the value \\( 1 \\) at \\( x = 0 \\), so no limit statement is needed",
     "the values approach \\( 1 \\) from the right only, so the two-sided limit does not exist"],
    "Values taken at points closing in on \\( 0 \\) from both sides settle toward \\( 1 \\), which is exactly the informal meaning of the limit statement. The expression itself is still undefined at \\( x = 0 \\), since it divides by \\( x \\). The table is evidence that <b>\\( \\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\), with the expression undefined at \\( 0 \\) itself</b>.",{});},
  function(){return mcq("For small positive \\( x \\), the inequalities \\( \\cos x < \\frac{\\sin x}{x} < 1 \\) hold. Since \\( \\cos x \\to 1 \\) as \\( x \\to 0 \\), the squeeze theorem gives",
    "\\( \\frac{\\sin x}{x} \\to 1 \\) as \\( x \\to 0 \\)",
    ["\\( \\frac{\\sin x}{x} \\to 0 \\) as \\( x \\to 0 \\)",
     "\\( \\frac{\\sin x}{x} \\to \\cos x \\) as \\( x \\to 0 \\)",
     "\\( \\frac{\\sin x}{x} \\) has no limit as \\( x \\to 0 \\)"],
    "The quotient is trapped between two quantities that both approach \\( 1 \\), so the squeeze theorem forces the quotient to approach \\( 1 \\) as well. The conclusion is <b>\\( \\frac{\\sin x}{x} \\to 1 \\) as \\( x \\to 0 \\)</b>.",{});},
  function(){return mcq("What is \\( \\lim_{x \\to 0} \\frac{\\sin 5x}{5x} \\)?",
    "\\( 1 \\)",
    ["\\( 5 \\)","\\( \\frac{1}{5} \\)","\\( 0 \\)"],
    "Substitute \\( u = 5x \\). As \\( x \\to 0 \\), also \\( u \\to 0 \\), and the expression becomes the standard limit \\( \\lim_{u \\to 0} \\frac{\\sin u}{u} = 1 \\). The limit is <b>\\( 1 \\)</b>.",{});}
]));

E("u6-inv-restrict",6,["1.13"],1,"var",varset([
  function(){return mcq("A trigonometric function must have its domain restricted before an inverse can be defined because, on its full domain, the function",
    "is not one-to-one, and only one-to-one functions have inverses",
    ["is not bounded, and only bounded functions have inverses",
     "is not continuous, and only continuous functions have inverses",
     "is not one-to-one, and only one-to-one functions have derivatives"],
    "An inverse must assign exactly one output to each input, which is possible only when the original function never repeats an output value. Sine, cosine and tangent all repeat their values across their full domains, so a restriction that keeps just one copy of each value is needed first. The reason is that the function <b>is not one-to-one, and only one-to-one functions have inverses</b>.",{});},
  function(){return mcq("The interval \\( [0, \\pi] \\) is the standard restriction for defining \\( \\arccos \\). On this interval, cosine",
    "is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)",
    ["is one-to-one and takes every value from \\( 0 \\) to \\( 1 \\)",
     "is increasing and takes every value from \\( -1 \\) to \\( 1 \\)",
     "is periodic and takes every value from \\( -1 \\) to \\( 1 \\)"],
    "Cosine falls steadily from \\( 1 \\) to \\( -1 \\) across \\( [0, \\pi] \\), hitting each value in between exactly once. That makes it one-to-one with the full range of cosine, which is what an inverse needs. On this interval, cosine <b>is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)</b>.",{});},
  function(){return mcq("Suppose \\( \\arcsin \\) were instead defined using the restriction of sine to \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\). The resulting inverse would",
    "still be a function, with range \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\)",
    ["still be a function, with range \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",
     "fail to be a function, because sine is undefined on that interval",
     "fail to be a function, because sine is increasing on that interval"],
    "Sine decreases from \\( 1 \\) to \\( -1 \\) across \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\), so it is one-to-one there and an inverse exists. The range of any inverse is the restricted domain it was built from. The inverse would <b>still be a function, with range \\( \\left[ \\frac{\\pi}{2}, \\frac{3\\pi}{2} \\right] \\)</b>.",{});},
  function(){return mcq("The interval \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) works as the restriction for defining \\( \\arctan \\) because, on this interval, tangent",
    "is one-to-one and takes every real value",
    ["is one-to-one and takes every value from \\( -1 \\) to \\( 1 \\)",
     "is decreasing and takes every real value",
     "is one-to-one and takes every positive value"],
    "Tangent climbs from \\( -\\infty \\) to \\( \\infty \\) across \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) without repeating a value, so it is one-to-one and its range is all real numbers. On this interval, tangent <b>is one-to-one and takes every real value</b>.",{});},
  function(){return mcq("A student claims that \\( \\arcsin \\frac{1}{2} \\) equals both \\( \\frac{\\pi}{6} \\) and \\( \\frac{5\\pi}{6} \\), since sine takes the value \\( \\frac{1}{2} \\) at both angles. The claim is incorrect because",
    "\\( \\frac{5\\pi}{6} \\) lies outside the range of \\( \\arcsin \\), so it cannot be one of its outputs",
    ["\\( \\frac{5\\pi}{6} \\) lies outside the domain of \\( \\arcsin \\), so it cannot be one of its outputs",
     "sine does not take the value \\( \\frac{1}{2} \\) at the angle \\( \\frac{5\\pi}{6} \\)",
     "\\( \\arcsin \\) returns the larger of the possible angles, which is \\( \\frac{5\\pi}{6} \\)"],
    "Sine does equal \\( \\frac{1}{2} \\) at both angles, but \\( \\arcsin \\) is a function: it returns the single angle inside its range \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\). The angle \\( \\frac{5\\pi}{6} \\) is outside that range, so it can never be an output. The claim fails because <b>\\( \\frac{5\\pi}{6} \\) lies outside the range of \\( \\arcsin \\), so it cannot be one of its outputs</b>.",{});}
]));

var U6FEATS=["\\( [-1, 1] \\)","\\( [0, \\pi] \\)","\\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)","\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)","\\( [0, 2\\pi] \\)","\\( [-\\pi, \\pi] \\)","all real numbers"];
var U6FNS=[
  {n:"\\arcsin",dom:"\\( [-1, 1] \\)",rng:"\\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",mono:"increasing",pt:"\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)",pd:["\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)"]},
  {n:"\\arccos",dom:"\\( [-1, 1] \\)",rng:"\\( [0, \\pi] \\)",mono:"decreasing",pt:"\\( (1, 0) \\)",pd:["\\( (-1, 0) \\)","\\( (0, 0) \\)","\\( (1, \\pi) \\)"]},
  {n:"\\arctan",dom:"all real numbers",rng:"\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)",mono:"increasing",pt:"\\( (0, 0) \\)",pd:["\\( (1, 0) \\)","\\( \\left( 0, \\frac{\\pi}{4} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{4} \\right) \\)"]}
];

E("u6-inv-graph",6,["1.14"],1,"gen",function(){
  var fn=pick(U6FNS), mode=ri(0,9), F="\\( y = "+fn.n+" x \\)";
  var PTS={
    "\\arcsin":{t:["\\( \\left( -1, -\\frac{\\pi}{2} \\right) \\)","\\( (0, 0) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)"],f:["\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)","\\( \\left( 1, -\\frac{\\pi}{2} \\right) \\)","\\( (-1, \\pi) \\)"],sym:"It is symmetric about the origin",pair:"\\( [-1, 1] \\) and \\( \\left[ -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right] \\)",yint:"\\( 0 \\)",xint:"\\( 0 \\)",hi:"\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)",lo:"\\( \\left( -1, -\\frac{\\pi}{2} \\right) \\)"},
    "\\arccos":{t:["\\( (-1, \\pi) \\)","\\( \\left( 0, \\frac{\\pi}{2} \\right) \\)","\\( (1, 0) \\)"],f:["\\( (-1, 0) \\)","\\( (0, 0) \\)","\\( (1, \\pi) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{2} \\right) \\)"],sym:"It is symmetric about the point \\( \\left( 0, \\frac{\\pi}{2} \\right) \\)",pair:"\\( [-1, 1] \\) and \\( [0, \\pi] \\)",yint:"\\( \\frac{\\pi}{2} \\)",xint:"\\( 1 \\)",hi:"\\( (-1, \\pi) \\)",lo:"\\( (1, 0) \\)"},
    "\\arctan":{t:["\\( \\left( -1, -\\frac{\\pi}{4} \\right) \\)","\\( (0, 0) \\)","\\( \\left( 1, \\frac{\\pi}{4} \\right) \\)"],f:["\\( (1, 0) \\)","\\( \\left( 0, \\frac{\\pi}{4} \\right) \\)","\\( \\left( -1, \\frac{\\pi}{4} \\right) \\)","\\( \\left( 1, \\frac{\\pi}{2} \\right) \\)","\\( (0, 1) \\)"],sym:"It is symmetric about the origin",pair:"all real numbers and \\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\)",yint:"\\( 0 \\)",xint:"\\( 0 \\)",hi:null,lo:null}
  };
  var D=PTS[fn.n], VP=["\\( 0 \\)","\\( 1 \\)","\\( -1 \\)","\\( \\frac{\\pi}{2} \\)","\\( \\pi \\)","\\( -\\frac{\\pi}{2} \\)"];
  function sample3(pool,key){var c=pool.filter(function(s){return s!==key;}),out=[];while(out.length<3){var s=pick(c);if(out.indexOf(s)<0)out.push(s);}return out;}
  if(mode===0){
    var key=fn.rng, ph=pick(["What is the range of the function ","The range of ","Which interval gives all output values of "]);
    var prompt=ph+F+(ph.charAt(0)==="W"?"?":" is");
    if(ph.indexOf("Which")===0) prompt=ph+F+"?";
    var sol="The range of an inverse function is the restricted domain of the original function. For "+F+" that interval is "+key+". The range is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(U6FEATS, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===1){
    var key=fn.dom, ph=pick(["What is the domain of the function ","The domain of ","The function ","defined for "]);
    var prompt, sol;
    if(ph==="defined for "){ prompt="The function "+F+" is defined for \\( x \\) in which set?"; }
    else if(ph==="The function "){ prompt="The domain of "+F+" is"; }
    else prompt=ph+F+(ph.charAt(0)==="W"?"?":" is");
    sol="The domain of an inverse function is the range of the original function. For "+F+" the accepted inputs are "+key+". The domain is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(U6FEATS, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===2){
    var others=U6FNS.filter(function(g){return g.n!==fn.n;}).map(function(g){return PTS[g.n].pair;});
    var swap=fn.n==="\\arctan" ? "\\( \\left( -\\frac{\\pi}{2}, \\frac{\\pi}{2} \\right) \\) and all real numbers" : fn.rng+" and "+fn.dom;
    var key=D.pair;
    var prompt=Math.random()<0.5 ? "Which pair gives, in order, the domain and range of "+F+"?" : "The domain and range of "+F+" are, in order,";
    var sol="Swap the roles of input and output: the domain of "+F+" is "+fn.dom+" and its range is "+fn.rng+". The pair, in order, is <b>"+key+"</b>.";
    return mcq(prompt, key, others.concat([swap]), sol, {fn:fn.n, mode:mode});
  }
  if(mode===3){
    var key="It is "+fn.mono+" on its whole domain";
    var prompt="Which statement about the graph of "+F+" is true?";
    var sol="The inverse keeps the direction of the restricted original function, so across its whole domain the graph of "+F+" moves in one direction only. The true statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["It is "+(fn.mono==="increasing"?"decreasing":"increasing")+" on its whole domain","It is periodic with period \\( 2\\pi \\)","It has a vertical asymptote at a point of its domain"], sol, {fn:fn.n, mode:mode});
  }
  if(mode===4){
    var prompt="On its whole domain, the function "+F+" is";
    var sol="Reading the direction of the graph from left to right across its whole domain, "+F+" is "+fn.mono+" throughout. The function is <b>"+fn.mono+"</b>.";
    return mcq(prompt, fn.mono, [fn.mono==="increasing"?"decreasing":"increasing","periodic","constant"], sol, {fn:fn.n, mode:mode});
  }
  if(mode===5 || mode===9){
    var key=pick(D.t);
    var prompt=mode===5 ? "Which point lies on the graph of "+F+"?" : "The graph of "+F+" passes through which point?";
    var sol="The point comes straight off the graph of the inverse function: "+F+" passes through "+key+". The point is <b>"+key+"</b>.";
    return mcq(prompt, key, sample3(D.f, null), sol, {fn:fn.n, mode:mode});
  }
  if(mode===6){
    var isY=Math.random()<0.5, key=isY?D.yint:D.xint;
    var prompt="What is the \\( "+(isY?"y":"x")+" \\)-intercept of the graph of "+F+"?";
    var sol="The \\( "+(isY?"y":"x")+" \\)-intercept is read off the graph where it crosses the \\( "+(isY?"y":"x")+" \\)-axis, at the value "+key+". The intercept is <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(VP, key), sol, {fn:fn.n, mode:mode});
  }
  if(mode===7){
    var key=D.sym;
    var prompt="Which symmetry does the graph of "+F+" have?";
    var sol="Like the restricted original it came from, the graph of "+F+" has the symmetry stated in the correct choice. <b>"+key+"</b>.";
    return mcq(prompt, key, ["It is symmetric about the \\( y \\)-axis","It is symmetric about the \\( x \\)-axis", fn.n==="\\arccos" ? "It is symmetric about the origin" : "It is symmetric about the point \\( \\left( 0, \\frac{\\pi}{2} \\right) \\)"], sol, {fn:fn.n, mode:mode});
  }
  if(fn.n==="\\arctan"){
    var sub=ri(0,2);
    if(sub===0){
      var key="\\( y = \\frac{\\pi}{2} \\) and \\( y = -\\frac{\\pi}{2} \\)";
      var prompt="What are the horizontal asymptotes of the graph of \\( y = \\arctan x \\)?";
      var sol="As \\( x \\) grows without bound, \\( \\arctan x \\) closes in on \\( \\frac{\\pi}{2} \\), and as \\( x \\) falls without bound it closes in on \\( -\\frac{\\pi}{2} \\); the graph approaches both lines but never reaches them. The horizontal asymptotes are <b>"+key+"</b>.";
      return mcq(prompt, key, ["\\( y = \\frac{\\pi}{2} \\) only","\\( x = \\frac{\\pi}{2} \\) and \\( x = -\\frac{\\pi}{2} \\)","It has no horizontal asymptotes"], sol, {fn:fn.n, mode:mode});
    }
    var pos=sub===1, key=pos?"\\( \\frac{\\pi}{2} \\)":"\\( -\\frac{\\pi}{2} \\)";
    var prompt="As \\( x \\to "+(pos?"\\infty":"-\\infty")+" \\), the values of \\( \\arctan x \\) approach";
    var sol="The graph of \\( \\arctan x \\) levels off toward its horizontal asymptote on that side, the line \\( y = "+(pos?"\\frac{\\pi}{2}":"-\\frac{\\pi}{2}")+" \\). The values approach <b>"+key+"</b>.";
    return mcq(prompt, key, u6pick3(VP, key), sol, {fn:fn.n, mode:mode});
  }
  var hiQ=Math.random()<0.5, key=hiQ?D.hi:D.lo;
  var prompt="The graph of "+F+" reaches its "+(hiQ?"highest":"lowest")+" point at which point?";
  var sol="The extreme point of the graph of "+F+" sits at an endpoint of its domain, at "+key+". The point is <b>"+key+"</b>.";
  return mcq(prompt, key, sample3(D.f, null), sol, {fn:fn.n, mode:mode});
});
var U6TRIPLES=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]];
var U6CF=[
  {o:"\\sin",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [a,c];},res:function(a,b,c){return [a,b];}},
  {o:"\\sin",i:"\\arctan",ifn:"\\tan",arg:function(a,b,c){return [a,b];},res:function(a,b,c){return [a,c];}},
  {o:"\\cos",i:"\\arctan",ifn:"\\tan",arg:function(a,b,c){return [a,b];},res:function(a,b,c){return [b,c];}},
  {o:"\\tan",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,b];}},
  {o:"\\sin",i:"\\arccos",ifn:"\\cos",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,c];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [a,c];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",arg:function(a,b,c){return [b,c];},res:function(a,b,c){return [b,a];}},
  {o:"\\tan",i:"\\arcsin",ifn:"\\sin",neg:true,arg:function(a,b,c){return [-a,c];},res:function(a,b,c){return [-a,b];}},
  {o:"\\cos",i:"\\arcsin",ifn:"\\sin",neg:true,arg:function(a,b,c){return [-a,c];},res:function(a,b,c){return [b,c];}},
  {o:"\\sin",i:"\\arctan",ifn:"\\tan",neg:true,arg:function(a,b,c){return [-a,b];},res:function(a,b,c){return [-a,c];}}
];
var U6CE=[
  {p:"\\sin \\left( \\arccos x \\right)",key:"\\sqrt{1 - x^2}",d:["\\sqrt{1 + x^2}","1 - x^2","\\frac{1}{\\sqrt{1 - x^2}}"],sol:"Let \\( \\theta = \\arccos x \\), so \\( \\cos \\theta = x \\). In a right triangle with hypotenuse \\( 1 \\) and adjacent side \\( x \\), the opposite side is \\( \\sqrt{1 - x^2} \\), and \\( \\sin \\theta \\) is that side divided by the hypotenuse."},
  {p:"\\cos \\left( \\arcsin x \\right)",key:"\\sqrt{1 - x^2}",d:["\\sqrt{1 + x^2}","\\frac{x}{\\sqrt{1 - x^2}}","1 - x^2"],sol:"Let \\( \\theta = \\arcsin x \\), so \\( \\sin \\theta = x \\). In a right triangle with hypotenuse \\( 1 \\) and opposite side \\( x \\), the adjacent side is \\( \\sqrt{1 - x^2} \\), and \\( \\cos \\theta \\) is that side divided by the hypotenuse."},
  {p:"\\tan \\left( \\arcsin x \\right)",key:"\\frac{x}{\\sqrt{1 - x^2}}",d:["\\sqrt{1 - x^2}","\\frac{\\sqrt{1 - x^2}}{x}","\\frac{x}{\\sqrt{1 + x^2}}"],sol:"Let \\( \\theta = \\arcsin x \\), so \\( \\sin \\theta = x \\). The right triangle with hypotenuse \\( 1 \\) and opposite side \\( x \\) has adjacent side \\( \\sqrt{1 - x^2} \\), and \\( \\tan \\theta \\) is the opposite side divided by the adjacent side."},
  {p:"\\sin \\left( \\arctan x \\right)",key:"\\frac{x}{\\sqrt{1 + x^2}}",d:["\\frac{1}{\\sqrt{1 + x^2}}","\\frac{x}{\\sqrt{1 - x^2}}","\\sqrt{1 + x^2}"],sol:"Let \\( \\theta = \\arctan x \\), so \\( \\tan \\theta = x \\). The right triangle with opposite side \\( x \\) and adjacent side \\( 1 \\) has hypotenuse \\( \\sqrt{1 + x^2} \\), and \\( \\sin \\theta \\) is the opposite side divided by the hypotenuse."},
  {p:"\\cos \\left( \\arctan x \\right)",key:"\\frac{1}{\\sqrt{1 + x^2}}",d:["\\frac{x}{\\sqrt{1 + x^2}}","\\frac{1}{\\sqrt{1 - x^2}}","\\sqrt{1 + x^2}"],sol:"Let \\( \\theta = \\arctan x \\), so \\( \\tan \\theta = x \\). The right triangle with opposite side \\( x \\) and adjacent side \\( 1 \\) has hypotenuse \\( \\sqrt{1 + x^2} \\), and \\( \\cos \\theta \\) is the adjacent side divided by the hypotenuse."},
  {p:"\\tan \\left( \\arccos x \\right)",key:"\\frac{\\sqrt{1 - x^2}}{x}",d:["\\frac{x}{\\sqrt{1 - x^2}}","\\sqrt{1 - x^2}","\\frac{\\sqrt{1 + x^2}}{x}"],sol:"Let \\( \\theta = \\arccos x \\), so \\( \\cos \\theta = x \\). The right triangle with hypotenuse \\( 1 \\) and adjacent side \\( x \\) has opposite side \\( \\sqrt{1 - x^2} \\), and \\( \\tan \\theta \\) is the opposite side divided by the adjacent side."}
];

E("u6-inv-compose",6,["1.15"],2,"gen",function(){
  if(Math.random()<0.35){
    var ei=ri(0,U6CE.length-1), ce=U6CE[ei];
    var key="\\( "+ce.key+" \\)";
    var prompt="Which expression equals \\( "+ce.p+" \\) for \\( x \\) in the appropriate domain?";
    var sol=ce.sol+" The expression equals <b>"+key+"</b>.";
    return mcq(prompt, key, ce.d.map(function(s){return "\\( "+s+" \\)";}), sol, {mode:"expr", form:ei});
  }
  var tr=pick(U6TRIPLES), a=tr[0], b=tr[1], c=tr[2], fi=ri(0,U6CF.length-1), f=U6CF[fi];
  var argPQ=f.arg(a,b,c), resPQ=f.res(a,b,c), argS=u6fr(argPQ[0],argPQ[1]), resS=u6fr(resPQ[0],resPQ[1]);
  var pool=[[a,b],[a,c],[b,a],[b,c],[c,a],[c,b]];
  if(f.neg) pool=[[-b,c],[a,b],[-a,c],[b,a],[a,c],[c,a],[c,b],[-a,b]];
  var seen={}, ds=[];
  for(var i=0;i<pool.length && ds.length<3;i++){
    var s=u6fr(pool[i][0],pool[i][1]);
    if(s!==resS && !seen[s]){ seen[s]=1; ds.push("\\( "+s+" \\)"); }
  }
  var key="\\( "+resS+" \\)";
  var prompt="What is the exact value of \\( "+f.o+" \\left( "+f.i+" "+argS+" \\right) \\)?";
  var sol="Let \\( \\theta = "+f.i+" "+argS+" \\), so \\( "+f.ifn+" \\theta = "+argS+" \\). Build the right triangle for \\( \\theta \\): its sides are "+a+", "+b+" and "+c+", a Pythagorean triple, with hypotenuse "+c+"."+(f.neg?" The angle lies in the fourth quadrant, so the adjacent side stays positive while the opposite side is negative.":"")+" Reading the requested ratio off the triangle gives \\( "+f.o+" \\theta = "+resS+" \\). The exact value is <b>"+key+"</b>.";
  return mcq(prompt, key, ds, sol, {mode:"val", form:fi, a:a, b:b, c:c, kv:resPQ[0]/resPQ[1]});
});

E("u6-trig-limit",6,["2.20"],2,"gen",function(){
  var mode=ri(0,9), prompt, sol, ans, prm={mode:mode};
  if(mode===0){
    var k=ri(2,9); ans=k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\).";
    sol="Rescale so the standard limit applies: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} &= "+k+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+k+" \\times 1 = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===1){
    var k=ri(2,9); ans=k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{x} \\).";
    sol="Write the tangent as a quotient and use the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x \\cos "+k+"x} \\\\ &= "+k+" \\times \\frac{1}{1} = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===2){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} \\).";
    sol="Factor out the ratio of the coefficients and apply the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} &= "+u6fr(k,m)+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+u6fr(k,m)+" \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===3){
    var k=pick([1,2,3]), ks=k===1?"":""+k; ans=k*k/2; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{1 - \\cos "+ks+"x}{x^2} \\).";
    sol="Multiply the numerator and denominator by \\( 1 + \\cos "+ks+"x \\) to reach a sine square: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{1 - \\cos "+ks+"x}{x^2} &= \\lim_{x \\to 0} \\frac{\\sin^2 "+ks+"x}{x^2 \\left( 1 + \\cos "+ks+"x \\right)} \\\\ &= "+(k*k)+" \\times \\frac{1}{2} = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===4){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{\\sin "+m+"x} \\).";
    sol="Divide the numerator and denominator by \\( x \\) and use the standard limit twice: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{\\sin "+m+"x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{x}{\\sin "+m+"x} \\\\ &= \\frac{"+k+"}{"+m+"} = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===5){
    var av=pick([1,2,3,-1,4]), k=ri(2,6), sh=av>=0?"x - "+av:"x + "+(-av); ans=k; prm.k=k; prm.a=av;
    prompt="Evaluate \\( \\lim_{x \\to "+av+"} \\frac{\\sin \\left( "+k+"("+sh+") \\right)}{"+sh+"} \\).";
    sol="Substitute \\( u = "+sh+" \\); as \\( x \\to "+av+" \\), also \\( u \\to 0 \\), and the expression becomes a rescaled standard limit: \\[ \\begin{aligned} \\lim_{x \\to "+av+"} \\frac{\\sin \\left( "+k+"("+sh+") \\right)}{"+sh+"} &= "+k+" \\lim_{u \\to 0} \\frac{\\sin "+k+"u}{"+k+"u} \\\\ &= "+k+" \\times 1 = "+k+" \\end{aligned} \\] The limit is <b>"+k+"</b>.";
  } else if(mode===6){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; ans=k/m; prm.k=k; prm.m=m;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{\\sin "+m+"x} \\).";
    sol="Write the tangent as a quotient, divide through by \\( x \\), and use the standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{\\tan "+k+"x}{\\sin "+m+"x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{x}{\\sin "+m+"x} \\cdot \\frac{1}{\\cos "+k+"x} \\\\ &= \\frac{"+k+"}{"+m+"} \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===7){
    var k=pick([2,4,5,10]); ans=1/k; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{x}{\\sin "+k+"x} \\).";
    sol="This is the reciprocal of a rescaled standard limit: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{x}{\\sin "+k+"x} &= \\frac{1}{"+k+"} \\lim_{x \\to 0} \\frac{"+k+"x}{\\sin "+k+"x} \\\\ &= \\frac{1}{"+k+"} \\times 1 = "+fmt(ans,3)+" \\end{aligned} \\] The limit is <b>"+fmt(ans,3)+"</b>.";
  } else if(mode===8){
    var sub=ri(0,1); ans=-1; prm.sub=sub;
    if(sub===0){
      prompt="Evaluate \\( \\lim_{x \\to \\pi} \\frac{\\sin x}{x - \\pi} \\).";
      sol="Substitute \\( u = x - \\pi \\). Since \\( \\sin x = \\sin(u + \\pi) = -\\sin u \\), the limit becomes \\[ \\begin{aligned} \\lim_{x \\to \\pi} \\frac{\\sin x}{x - \\pi} &= \\lim_{u \\to 0} \\frac{-\\sin u}{u} \\\\ &= -1 \\end{aligned} \\] The limit is <b>-1</b>.";
    } else {
      prompt="Evaluate \\( \\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{x - \\frac{\\pi}{2}} \\).";
      sol="Substitute \\( u = x - \\frac{\\pi}{2} \\). Since \\( \\cos x = \\cos \\left( u + \\frac{\\pi}{2} \\right) = -\\sin u \\), the limit becomes \\[ \\begin{aligned} \\lim_{x \\to \\frac{\\pi}{2}} \\frac{\\cos x}{x - \\frac{\\pi}{2}} &= \\lim_{u \\to 0} \\frac{-\\sin u}{u} \\\\ &= -1 \\end{aligned} \\] The limit is <b>-1</b>.";
    }
  } else {
    var k=ri(2,6); ans=0; prm.k=k;
    prompt="Evaluate \\( \\lim_{x \\to 0} \\frac{1 - \\cos "+k+"x}{x} \\).";
    sol="Multiply the numerator and denominator by \\( 1 + \\cos "+k+"x \\) and split the result into two standard pieces: \\[ \\begin{aligned} \\lim_{x \\to 0} \\frac{1 - \\cos "+k+"x}{x} &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{x} \\cdot \\frac{\\sin "+k+"x}{1 + \\cos "+k+"x} \\\\ &= "+k+" \\times \\frac{0}{2} = 0 \\end{aligned} \\] The limit is <b>0</b>.";
  }
  return numq(prompt, ans, 0.011, sol, prm);
});

E("u6-deriv-proof",6,["3.35"],1,"var",varset([
  function(){return mcq("The derivative of \\( \\sin x \\) is derived from the definition \\( \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h} \\). Applying the sum identity for sine rewrites the numerator as",
    "\\( \\sin x \\cos h + \\cos x \\sin h - \\sin x \\)",
    ["\\( \\sin x \\cos h - \\cos x \\sin h - \\sin x \\)",
     "\\( \\sin x \\sin h + \\cos x \\cos h - \\sin x \\)",
     "\\( \\sin x \\cos h + \\cos x \\sin h + \\sin x \\)"],
    "The sum identity gives \\( \\sin(x + h) = \\sin x \\cos h + \\cos x \\sin h \\), and the numerator subtracts the final \\( \\sin x \\) from the definition. The numerator becomes <b>\\( \\sin x \\cos h + \\cos x \\sin h - \\sin x \\)</b>.",{});},
  function(){return mcq("Continuing the derivation, the difference quotient for \\( \\sin x \\) regroups as \\( \\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h} \\). Using the standard limits as \\( h \\to 0 \\), the derivative of \\( \\sin x \\) is",
    "\\( \\cos x \\)",
    ["\\( -\\cos x \\)","\\( \\sin x \\)","\\( -\\sin x \\)"],
    "As \\( h \\to 0 \\), the factor \\( \\frac{\\cos h - 1}{h} \\) approaches \\( 0 \\), which wipes out the first term, while \\( \\frac{\\sin h}{h} \\) approaches \\( 1 \\), leaving \\( \\cos x \\) untouched. The derivative of \\( \\sin x \\) is <b>\\( \\cos x \\)</b>.",{});},
  function(){return mcq("To derive the derivative of \\( \\cos x \\) from the definition, the sum identity gives \\( \\cos(x + h) = \\cos x \\cos h - \\sin x \\sin h \\). Regrouping the difference quotient and using the standard limits, the derivative of \\( \\cos x \\) is",
    "\\( -\\sin x \\)",
    ["\\( \\sin x \\)","\\( \\cos x \\)","\\( -\\cos x \\)"],
    "The regrouped quotient is \\( \\cos x \\cdot \\frac{\\cos h - 1}{h} - \\sin x \\cdot \\frac{\\sin h}{h} \\). The first term vanishes and the second gives \\( -\\sin x \\times 1 \\). The derivative of \\( \\cos x \\) is <b>\\( -\\sin x \\)</b>.",{});},
  function(){return mcq("Writing \\( \\tan x = \\frac{\\sin x}{\\cos x} \\) and applying the quotient rule, the numerator of the derivative is \\( \\cos x \\cos x - \\sin x (-\\sin x) = \\cos^2 x + \\sin^2 x = 1 \\). The derivative of \\( \\tan x \\) is therefore",
    "\\( \\sec^2 x \\)",
    ["\\( \\csc^2 x \\)","\\( -\\sec^2 x \\)","\\( \\sec x \\tan x \\)"],
    "With numerator \\( 1 \\) over the squared denominator \\( \\cos^2 x \\), the derivative is \\( \\frac{1}{\\cos^2 x} \\), which is the definition of \\( \\sec^2 x \\). The derivative of \\( \\tan x \\) is <b>\\( \\sec^2 x \\)</b>.",{});},
  function(){return mcq("Since \\( \\sec x = \\frac{1}{\\cos x} \\), applying the chain rule to \\( (\\cos x)^{-1} \\) gives the derivative of \\( \\sec x \\) as",
    "\\( \\sec x \\tan x \\)",
    ["\\( -\\sec x \\tan x \\)","\\( \\sec^2 x \\)","\\( -\\csc x \\cot x \\)"],
    "The chain rule gives \\( -(\\cos x)^{-2}(-\\sin x) = \\frac{\\sin x}{\\cos^2 x} \\), which splits as \\( \\frac{1}{\\cos x} \\cdot \\frac{\\sin x}{\\cos x} = \\sec x \\tan x \\). The derivative of \\( \\sec x \\) is <b>\\( \\sec x \\tan x \\)</b>.",{});}
]));

E("u6-trig-deriv",6,["3.36"],2,"gen",function(){
  var mode=ri(0,6), chkX=0.9, chkVal, prompt, key, ds, sol, prm={mode:mode, shape:"td-"+((mode)===2?"product":((mode)===5?"quotient":"chain")), chkX:chkX};
  if(mode===0){
    var a=ri(2,5), b=ri(2,6); prm.a=a; prm.b=b;
    chkVal=a*b*Math.cos(b*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\sin "+b+"x \\).";
    key="\\( "+(a*b)+" \\cos "+b+"x \\)";
    ds=["\\( "+a+" \\cos "+b+"x \\)","\\( -"+(a*b)+" \\cos "+b+"x \\)","\\( "+(a*b)+" \\sin "+b+"x \\)"];
    sol="The derivative of \\( \\sin "+b+"x \\) brings out the chain-rule factor \\( "+b+" \\): \\[ \\begin{aligned} f'(x) &= "+a+" \\times "+b+" \\cos "+b+"x \\\\ &= "+(a*b)+" \\cos "+b+"x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===1){
    var a=ri(2,5), b=ri(2,6), c=ri(2,5), n=pick([2,3]); prm.a=a; prm.b=b; prm.c=c; prm.n=n;
    chkVal=-a*b*Math.sin(b*chkX)+c*n*Math.pow(chkX,n-1);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\cos "+b+"x + "+c+"x^"+n+" \\).";
    key="\\( -"+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)";
    ds=["\\( "+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)","\\( -"+a+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\)","\\( -"+(a*b)+" \\sin "+b+"x + "+c+"x^"+n+" \\)"];
    sol="Differentiate term by term, with the chain rule on the cosine term: \\[ \\begin{aligned} f'(x) &= -"+a+" \\times "+b+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\\\ &= -"+(a*b)+" \\sin "+b+"x + "+(c*n)+u6powS(n-1)+" \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===2){
    var n=pick([2,3,4]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)*Math.sin(chkX)+Math.pow(chkX,n)*Math.cos(chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = x^"+n+" \\sin x \\).";
    key="\\( "+n+u6powS(n-1)+" \\sin x + x^"+n+" \\cos x \\)";
    ds=["\\( "+n+u6powS(n-1)+" \\cos x \\)","\\( x^"+n+" \\cos x \\)","\\( "+n+u6powS(n-1)+" \\sin x - x^"+n+" \\cos x \\)"];
    /* Dec 10, 2026: solution-only factored form (the two terms always
       have a power of x in common); keys and options are untouched. */
    sol="Use the product rule, differentiating each factor in turn: \\[ \\begin{aligned} f'(x) &= "+n+u6powS(n-1)+" \\sin x + x^"+n+" \\cos x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>. This can also be written as \\( f'(x) = "+u6powS(n-1)+" \\left( "+n+" \\sin x + x \\cos x \\right) \\), and either form is acceptable as a final answer.";
  } else if(mode===3){
    var b=ri(2,6), c=ri(2,6); while(c===b) c=ri(2,6); prm.b=b; prm.c=c;
    chkVal=b*Math.cos(b*chkX)-c*Math.sin(c*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\sin "+b+"x + \\cos "+c+"x \\).";
    key="\\( "+b+" \\cos "+b+"x - "+c+" \\sin "+c+"x \\)";
    ds=["\\( "+b+" \\cos "+b+"x + "+c+" \\sin "+c+"x \\)","\\( \\cos "+b+"x - \\sin "+c+"x \\)","\\( "+c+" \\cos "+b+"x - "+b+" \\sin "+c+"x \\)"];
    sol="Each term takes its own chain-rule factor: the sine term contributes \\( "+b+" \\cos "+b+"x \\) and the cosine term contributes \\( -"+c+" \\sin "+c+"x \\). So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===4){
    var b=ri(2,6); prm.b=b;
    chkVal=b/Math.pow(Math.cos(b*chkX),2);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\tan "+b+"x \\).";
    key="\\( "+b+" \\sec^2 "+b+"x \\)";
    ds=["\\( \\sec^2 "+b+"x \\)","\\( "+b+" \\sec "+b+"x \\tan "+b+"x \\)","\\( -"+b+" \\csc^2 "+b+"x \\)"];
    sol="The derivative of \\( \\tan u \\) is \\( \\sec^2 u \\) times the derivative of the inside, here \\( "+b+" \\): \\[ \\begin{aligned} f'(x) &= "+b+" \\sec^2 "+b+"x \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===5){
    prm.mode=5;
    chkVal=(chkX*Math.cos(chkX)-Math.sin(chkX))/(chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\frac{\\sin x}{x} \\).";
    key="\\( \\frac{x \\cos x - \\sin x}{x^2} \\)";
    ds=["\\( \\frac{x \\cos x + \\sin x}{x^2} \\)","\\( \\frac{\\cos x - \\sin x}{x^2} \\)","\\( \\frac{\\sin x - x \\cos x}{x^2} \\)"];
    sol="Use the quotient rule, keeping the order of the numerator terms as top derivative times bottom, minus top times bottom derivative: \\[ \\begin{aligned} f'(x) &= \\frac{\\cos x \\cdot x - \\sin x \\cdot 1}{x^2} \\\\ &= \\frac{x \\cos x - \\sin x}{x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else {
    var n=pick([2,3]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)*Math.cos(Math.pow(chkX,n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\sin \\left( x^"+n+" \\right) \\).";
    key="\\( "+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\)";
    ds=["\\( \\cos \\left( x^"+n+" \\right) \\)","\\( "+n+u6powS(n-1)+" \\sin \\left( x^"+n+" \\right) \\)","\\( -"+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\)"];
    sol="The chain rule multiplies by the derivative of the inside function \\( x^"+n+" \\), which is \\( "+n+u6powS(n-1)+" \\): \\[ \\begin{aligned} f'(x) &= "+n+u6powS(n-1)+" \\cos \\left( x^"+n+" \\right) \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  }
  prm.chkVal=chkVal;
  return mcq(prompt, key, ds, sol, prm);
});

var U6SA=[
  {x:"0",xv:0,sv:0,cv:1,sS:"0",cS:"1",secS:"1"},
  {x:"\\frac{\\pi}{6}",xv:Math.PI/6,sv:0.5,cv:Math.sqrt(3)/2,sS:"\\frac{1}{2}",cS:"\\frac{\\sqrt{3}}{2}",secS:"\\frac{4}{3}"},
  {x:"\\frac{\\pi}{4}",xv:Math.PI/4,sv:Math.SQRT1_2,cv:Math.SQRT1_2,sS:"\\frac{\\sqrt{2}}{2}",cS:"\\frac{\\sqrt{2}}{2}",secS:"2"},
  {x:"\\frac{\\pi}{3}",xv:Math.PI/3,sv:Math.sqrt(3)/2,cv:0.5,sS:"\\frac{\\sqrt{3}}{2}",cS:"\\frac{1}{2}",secS:"4"},
  {x:"\\frac{\\pi}{2}",xv:Math.PI/2,sv:1,cv:0,sS:"1",cS:"0",secS:""},
  {x:"\\frac{2\\pi}{3}",xv:2*Math.PI/3,sv:Math.sqrt(3)/2,cv:-0.5,sS:"\\frac{\\sqrt{3}}{2}",cS:"-\\frac{1}{2}",secS:"4"},
  {x:"\\frac{3\\pi}{4}",xv:3*Math.PI/4,sv:Math.SQRT1_2,cv:-Math.SQRT1_2,sS:"\\frac{\\sqrt{2}}{2}",cS:"-\\frac{\\sqrt{2}}{2}",secS:"2"},
  {x:"\\frac{5\\pi}{6}",xv:5*Math.PI/6,sv:0.5,cv:-Math.sqrt(3)/2,sS:"\\frac{1}{2}",cS:"-\\frac{\\sqrt{3}}{2}",secS:"\\frac{4}{3}"}
];
var U6TL=[
  {f:"\\cos x",fn:"cos",px:"\\frac{\\pi}{2}",pxv:Math.PI/2,py:0,slope:-1,key:"\\( y = -x + \\frac{\\pi}{2} \\)",d:["\\( y = x - \\frac{\\pi}{2} \\)","\\( y = -x - \\frac{\\pi}{2} \\)","\\( y = x + \\frac{\\pi}{2} \\)"],dp:"f'(x) = -\\sin x",dv:"-\\sin \\frac{\\pi}{2} = -1"},
  {f:"\\sin x",fn:"sin",px:"0",pxv:0,py:0,slope:1,key:"\\( y = x \\)",d:["\\( y = -x \\)","\\( y = x + 1 \\)","\\( y = 1 \\)"],dp:"f'(x) = \\cos x",dv:"\\cos 0 = 1"},
  {f:"\\sin x",fn:"sin",px:"\\pi",pxv:Math.PI,py:0,slope:-1,key:"\\( y = -x + \\pi \\)",d:["\\( y = x - \\pi \\)","\\( y = -x - \\pi \\)","\\( y = -x + 2\\pi \\)"],dp:"f'(x) = \\cos x",dv:"\\cos \\pi = -1"},
  {f:"\\tan x",fn:"tan",px:"\\frac{\\pi}{4}",pxv:Math.PI/4,py:1,slope:2,key:"\\( y = 2x + 1 - \\frac{\\pi}{2} \\)",d:["\\( y = 2x + 1 + \\frac{\\pi}{2} \\)","\\( y = 2x - 1 - \\frac{\\pi}{2} \\)","\\( y = x + 1 - \\frac{\\pi}{4} \\)"],dp:"f'(x) = \\sec^2 x",dv:"\\sec^2 \\frac{\\pi}{4} = 2"}
];

E("u6-tangent-trig",6,["3.37"],2,"gen",function(){
  if(Math.random()<0.35){
    var r=pick(U6TL);
    var prompt="Which line is tangent to the graph of \\( f(x) = "+r.f+" \\) at \\( x = "+r.px+" \\)?";
    var sol="The point of tangency is \\( \\left( "+r.px+", "+r.py+" \\right) \\) and \\( "+r.dp+" \\) gives the slope \\( "+r.dv+" \\). Point-slope form: \\[ \\begin{aligned} y - "+r.py+" &= "+r.slope+" \\left( x - "+r.px+" \\right) \\end{aligned} \\] which simplifies to the line <b>"+r.key+"</b>.";
    return mcq(prompt, r.key, r.d.slice(), sol, {mode:1, fn:r.fn, a:1, x0:r.pxv, slope:r.slope});
  }
  var fn=pick(["sin","cos","tan"]), a, ang, slope, fstr, sol;
  if(fn==="tan"){
    a=pick([1,2]); ang=U6SA[ri(0,3)]; slope=a/(ang.cv*ang.cv);
    fstr=(a===1?"":a)+"\\tan x";
    sol="Differentiate: \\( f'(x) = "+(a===1?"":a)+"\\sec^2 x \\). At \\( x = "+ang.x+" \\), \\( \\sec^2 \\left( "+ang.x+" \\right) = "+ang.secS+" \\), so the slope is \\( "+(a===1?"":a+" \\times "+ang.secS+" = ")+fmt(slope,3)+" \\). The slope of the tangent line is <b>"+fmt(slope,3)+"</b>.";
  } else {
    a=ri(1,4); ang=pick(U6SA); slope=fn==="sin"?a*ang.cv:-a*ang.sv;
    fstr=(a===1?"":a)+"\\"+fn+" x";
    var base=fn==="sin"?ang.cS:(ang.sv===0?"0":"-"+ang.sS);
    sol="Differentiate: \\( f'(x) = "+(a===1?"":a)+(fn==="sin"?"\\cos x":"-\\sin x")+" \\). At \\( x = "+ang.x+" \\) this is \\( "+(a===1?"":""+a+" \\times ")+"\\left( "+base+" \\right) = "+fmt(slope,3)+" \\). The slope of the tangent line is <b>"+fmt(slope,3)+"</b>.";
  }
  var prompt="What is the slope of the tangent line to the graph of \\( f(x) = "+fstr+" \\) at \\( x = "+ang.x+" \\)?";
  return numq(prompt, slope, 0.011, sol, {mode:0, fn:fn, a:a, x0:ang.xv});
});

E("u6-invderiv-derive",6,["3.38"],1,"var",varset([
  function(){return mcq("To derive the derivative of \\( \\arcsin x \\), set \\( y = \\arcsin x \\), so that \\( \\sin y = x \\). Differentiating both sides with respect to \\( x \\) gives",
    "\\( \\cos y \\, \\frac{dy}{dx} = 1 \\)",
    ["\\( \\sin y \\, \\frac{dy}{dx} = 1 \\)","\\( \\cos y \\, \\frac{dy}{dx} = 0 \\)","\\( -\\sin y \\, \\frac{dy}{dx} = 1 \\)"],
    "Implicit differentiation treats \\( y \\) as a function of \\( x \\): the derivative of \\( \\sin y \\) is \\( \\cos y \\) times \\( \\frac{dy}{dx} \\) by the chain rule, and the derivative of \\( x \\) is \\( 1 \\). Differentiating gives <b>\\( \\cos y \\, \\frac{dy}{dx} = 1 \\)</b>.",{});},
  function(){return mcq("Continuing the derivation, \\( \\cos y = \\sqrt{1 - \\sin^2 y} = \\sqrt{1 - x^2} \\), with the positive root because \\( y \\) lies in the range of \\( \\arcsin \\). The derivative of \\( \\arcsin x \\) is",
    "\\( \\frac{1}{\\sqrt{1 - x^2}} \\)",
    ["\\( -\\frac{1}{\\sqrt{1 - x^2}} \\)","\\( \\frac{1}{\\sqrt{1 + x^2}} \\)","\\( \\sqrt{1 - x^2} \\)"],
    "From \\( \\cos y \\, \\frac{dy}{dx} = 1 \\), divide by \\( \\cos y = \\sqrt{1 - x^2} \\). The positive root is the right one on the range of \\( \\arcsin \\), where cosine is nonnegative. The derivative is <b>\\( \\frac{1}{\\sqrt{1 - x^2}} \\)</b>.",{});},
  function(){return mcq("To derive the derivative of \\( \\arctan x \\), set \\( y = \\arctan x \\), so \\( \\tan y = x \\). Implicit differentiation gives \\( \\sec^2 y \\, \\frac{dy}{dx} = 1 \\), and \\( \\sec^2 y \\) can be rewritten, using \\( \\tan y = x \\), as",
    "\\( 1 + x^2 \\)",
    ["\\( 1 - x^2 \\)","\\( \\sqrt{1 + x^2} \\)","\\( \\frac{1}{1 + x^2} \\)"],
    "The identity \\( \\sec^2 y = 1 + \\tan^2 y \\) with \\( \\tan y = x \\) gives \\( \\sec^2 y = 1 + x^2 \\), which is what produces the denominator of the final derivative. The rewrite is <b>\\( 1 + x^2 \\)</b>.",{});},
  function(){return mcq("The derivative of \\( \\arccos x \\) is the negative of the derivative of \\( \\arcsin x \\). The reason is that",
    "\\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)",
    ["\\( \\arccos x = \\frac{\\pi}{2} + \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)",
     "\\( \\arccos x = \\pi - \\arcsin x \\), and the derivative of the constant \\( \\pi \\) is \\( 0 \\)",
     "\\( \\arccos x = -\\arcsin x \\), and differentiating a negative gives the negative"],
    "The two inverse functions are complementary: \\( \\arcsin x + \\arccos x = \\frac{\\pi}{2} \\) for every \\( x \\) in the domain. Differentiating \\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\) then gives the negative of the arcsine derivative. The reason is that <b>\\( \\arccos x = \\frac{\\pi}{2} - \\arcsin x \\), and the derivative of the constant \\( \\frac{\\pi}{2} \\) is \\( 0 \\)</b>.",{});},
  function(){return mcq("By the inverse function rule, the derivative of an inverse function at a point is the reciprocal of the derivative of the original function at the corresponding point. Applied to \\( \\arcsin \\), this rule says \\( \\frac{d}{dx} \\arcsin x \\) equals",
    "\\( \\frac{1}{\\cos(\\arcsin x)} \\)",
    ["\\( \\frac{1}{\\sin(\\arcsin x)} \\)","\\( \\cos(\\arcsin x) \\)","\\( \\frac{1}{\\arccos x} \\)"],
    "The original function behind \\( \\arcsin \\) is sine, whose derivative is cosine. The rule evaluates that derivative at the corresponding point, which is \\( \\arcsin x \\) itself, and takes the reciprocal. The derivative equals <b>\\( \\frac{1}{\\cos(\\arcsin x)} \\)</b>.",{});}
]));

E("u6-invderiv",6,["3.39"],2,"gen",function(){
  var mode=ri(0,9), chkX=0.9, chkVal, prompt, key, ds, sol, prm={mode:mode};
  if(mode===0){
    var b=ri(2,7); chkX=0.1; prm.b=b;
    chkVal=b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin("+b+"x) \\).";
    key="\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( \\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)"];
    sol="The derivative of \\( \\arcsin u \\) is \\( \\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===1){
    var b=ri(2,7); chkX=0.1; prm.b=b;
    chkVal=-b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arccos("+b+"x) \\).";
    key="\\( -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( -\\frac{1}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)"];
    sol="The derivative of \\( \\arccos u \\) is \\( -\\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= -\\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = -\\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===2){
    var b=ri(2,7); prm.b=b;
    chkVal=b/(1+b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan("+b+"x) \\).";
    key="\\( \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\)";
    ds=["\\( \\frac{1}{1 + "+(b*b)+"x^2} \\)","\\( \\frac{"+b+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( \\frac{"+b+"}{1 - "+(b*b)+"x^2} \\)"];
    sol="The derivative of \\( \\arctan u \\) is \\( \\frac{1}{1 + u^2} \\), and the chain rule multiplies by the derivative of \\( "+b+"x \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+b+"}{1 + ("+b+"x)^2} = \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===3){
    var b=ri(2,7); prm.b=b;
    chkVal=b/(chkX*chkX+b*b);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( \\frac{"+b+"}{x^2 + "+(b*b)+"} \\)";
    ds=["\\( \\frac{1}{x^2 + "+(b*b)+"} \\)","\\( \\frac{"+b+"}{\\sqrt{x^2 + "+(b*b)+"}} \\)","\\( \\frac{"+b+"}{x^2 - "+(b*b)+"} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= \\frac{1}{1 + \\left( \\frac{x}{"+b+"} \\right)^2} \\cdot \\frac{1}{"+b+"} = \\frac{"+b+"}{x^2 + "+(b*b)+"} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===4){
    var b=ri(2,7); prm.b=b;
    chkVal=1/Math.sqrt(b*b-chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{"+(b*b)+" + x^2}} \\)","\\( \\frac{"+b+"}{\\sqrt{"+(b*b)+" - x^2}} \\)","\\( -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= \\frac{1}{\\sqrt{1 - \\left( \\frac{x}{"+b+"} \\right)^2}} \\cdot \\frac{1}{"+b+"} = \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===5){
    var b=ri(2,7); prm.b=b;
    chkVal=-1/Math.sqrt(b*b-chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arccos \\left( \\frac{x}{"+b+"} \\right) \\).";
    key="\\( -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\)","\\( -\\frac{1}{\\sqrt{"+(b*b)+" + x^2}} \\)","\\( -\\frac{"+b+"}{\\sqrt{"+(b*b)+" - x^2}} \\)"];
    sol="With \\( u = \\frac{x}{"+b+"} \\), the chain rule gives \\[ \\begin{aligned} f'(x) &= -\\frac{1}{\\sqrt{1 - \\left( \\frac{x}{"+b+"} \\right)^2}} \\cdot \\frac{1}{"+b+"} = -\\frac{1}{\\sqrt{"+(b*b)+" - x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===6){
    var n=pick([2,3]); prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)/(1+Math.pow(chkX,2*n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arctan \\left( x^"+n+" \\right) \\).";
    key="\\( \\frac{"+n+u6powS(n-1)+"}{1 + x^"+(2*n)+"} \\)";
    ds=["\\( \\frac{1}{1 + x^"+(2*n)+"} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 + x^"+(2*n)+"}} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{1 - x^"+(2*n)+"} \\)"];
    sol="The derivative of \\( \\arctan u \\) is \\( \\frac{1}{1 + u^2} \\), and the chain rule multiplies by the derivative of \\( x^"+n+" \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+n+u6powS(n-1)+"}{1 + \\left( x^"+n+" \\right)^2} = \\frac{"+n+u6powS(n-1)+"}{1 + x^"+(2*n)+"} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===7){
    var n=pick([2,3]); chkX=0.6; prm.n=n;
    chkVal=n*Math.pow(chkX,n-1)/Math.sqrt(1-Math.pow(chkX,2*n));
    prompt="Find \\( f'(x) \\) for \\( f(x) = \\arcsin \\left( x^"+n+" \\right) \\).";
    key="\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\)";
    ds=["\\( \\frac{1}{\\sqrt{1 - x^"+(2*n)+"}} \\)","\\( \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 + x^"+(2*n)+"}} \\)","\\( -\\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\)"];
    sol="The derivative of \\( \\arcsin u \\) is \\( \\frac{1}{\\sqrt{1 - u^2}} \\), and the chain rule multiplies by the derivative of \\( x^"+n+" \\): \\[ \\begin{aligned} f'(x) &= \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - \\left( x^"+n+" \\right)^2}} = \\frac{"+n+u6powS(n-1)+"}{\\sqrt{1 - x^"+(2*n)+"}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else if(mode===8){
    var a=ri(2,4), b=ri(2,5); prm.a=a; prm.b=b;
    chkVal=a*b/(1+b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\arctan("+b+"x) \\).";
    key="\\( \\frac{"+(a*b)+"}{1 + "+(b*b)+"x^2} \\)";
    ds=["\\( \\frac{"+b+"}{1 + "+(b*b)+"x^2} \\)","\\( \\frac{"+(a*b)+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( \\frac{"+(a*b)+"}{1 - "+(b*b)+"x^2} \\)"];
    sol="The constant multiple \\( "+a+" \\) stays in front, and the chain rule supplies the factor \\( "+b+" \\) from the inside: \\[ \\begin{aligned} f'(x) &= "+a+" \\times \\frac{"+b+"}{1 + ("+b+"x)^2} = \\frac{"+(a*b)+"}{1 + "+(b*b)+"x^2} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  } else {
    var a=ri(2,4), b=ri(2,5); chkX=0.1; prm.a=a; prm.b=b;
    chkVal=a*b/Math.sqrt(1-b*b*chkX*chkX);
    prompt="Find \\( f'(x) \\) for \\( f(x) = "+a+" \\arcsin("+b+"x) \\).";
    key="\\( \\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)";
    ds=["\\( \\frac{"+b+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)","\\( \\frac{"+(a*b)+"}{\\sqrt{1 + "+(b*b)+"x^2}} \\)","\\( -\\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\)"];
    sol="The constant multiple \\( "+a+" \\) stays in front, and the chain rule supplies the factor \\( "+b+" \\) from the inside: \\[ \\begin{aligned} f'(x) &= "+a+" \\times \\frac{"+b+"}{\\sqrt{1 - ("+b+"x)^2}} = \\frac{"+(a*b)+"}{\\sqrt{1 - "+(b*b)+"x^2}} \\end{aligned} \\] So \\( f'(x) = \\) <b>"+key+"</b>.";
  }
  prm.chkX=chkX; prm.chkVal=chkVal;
  return mcq(prompt, key, ds, sol, prm);
});

var U6AB=[[3,4],[4,3],[6,8],[8,6],[5,12],[12,5],[9,12],[12,9],[8,15],[15,8],[7,24],[24,7],[20,21],[21,20],[12,16],[16,12]];

// Level 3 audit Nov 29, 2026: retagged 3 to 2. The extrema of a sin x + b cos x come from the standard procedure (derivative, critical point, evaluate) and the value is always the amplitude at an interior point; a rehearsed chain, however many steps.
E("u6-extrema-trig",6,["3.37"],2,"gen",function(){
  var pr=pick(U6AB), a=pr[0], b=pr[1], R=Math.sqrt(a*a+b*b), sgn=Math.random()<0.5?1:-1, mode=ri(0,3);
  var fstr=a+" \\sin x "+(sgn>0?"+ ":"- ")+b+" \\cos x";
  var dstr=sgn>0 ? a+" \\cos x - "+b+" \\sin x" : a+" \\cos x + "+b+" \\sin x";
  var prm={a:a, b:b, sgn:sgn, mode:mode, R:R};
  if(mode===3){
    var key="The maximum value is \\( "+R+" \\), attained at a critical point inside the interval";
    var prompt="Let \\( f(x) = "+fstr+" \\) on the interval \\( [0, 2\\pi] \\). Which statement about its maximum is correct?";
    var sol="The derivative \\( f'(x) = "+dstr+" \\) vanishes at points where the function reaches \\( \\sqrt{"+a+"^2 + "+b+"^2} = "+R+" \\); the endpoint values are \\( f(0) = "+(sgn>0?b:-b)+" \\) and \\( f(2\\pi) = "+(sgn>0?b:-b)+" \\), both smaller. A sum of a sine and a cosine reaches its peak once per period, at a critical point strictly inside the interval. The correct statement is: <b>"+key+"</b>.";
    return mcq(prompt, key, ["The maximum value is \\( "+R+" \\), attained at an endpoint of the interval","The maximum value is \\( "+(a+b)+" \\), attained at a critical point inside the interval","The maximum value is \\( "+R+" \\), attained at two critical points in the interval"], sol, prm);
  }
  var wantMax=mode!==1, ivl=mode===2?"[0, \\pi]":"[0, 2\\pi]", ans=wantMax?R:-R;
  var prompt="Find the "+(wantMax?"maximum":"minimum")+" value of \\( f(x) = "+fstr+" \\) on the interval \\( "+ivl+" \\).";
  var pt=sgn>0
    ? (wantMax?"the first-quadrant critical point, where \\( \\sin x = "+u6fr(a,R)+" \\) and \\( \\cos x = "+u6fr(b,R)+" \\)":"the third-quadrant critical point, where \\( \\sin x = -"+u6fr(a,R)+" \\) and \\( \\cos x = -"+u6fr(b,R)+" \\)")
    : (wantMax?"the second-quadrant critical point, where \\( \\sin x = "+u6fr(a,R)+" \\) and \\( \\cos x = -"+u6fr(b,R)+" \\)":"the fourth-quadrant critical point, where \\( \\sin x = -"+u6fr(a,R)+" \\) and \\( \\cos x = "+u6fr(b,R)+" \\)");
  var sol="Differentiate and locate the critical points: \\[ \\begin{aligned} f'(x) &= "+dstr+" \\end{aligned} \\] The extreme value on the interval occurs at "+pt+". Substituting those sine and cosine values gives \\( f = "+(wantMax?R:-R)+" \\), and the endpoint values, \\( "+(sgn>0?b:-b)+" \\) and \\( "+(mode===2?(sgn>0?-b:b):(sgn>0?b:-b))+" \\), do not beat it. The "+(wantMax?"maximum":"minimum")+" value is <b>"+ans+"</b>.";
  return numq(prompt, ans, 0.011, sol, prm);
});

var U6SK=[
  {pre:"A camera is mounted at ground level ", mid:" from a straight road and tracks a car travelling along the road. Let \\( \\theta \\) be the angle between the camera's line of sight and the perpendicular from the camera to the road, and let \\( x \\) be the distance from the car to the point of the road closest to the camera.", thing:"car", pairs:[[30,40],[40,30],[60,80],[80,60]]},
  {pre:"A searchlight is placed ", mid:" from a straight running track and shines on a runner moving along the track. Let \\( \\theta \\) be the angle between the beam and the perpendicular from the searchlight to the track, and let \\( x \\) be the distance from the runner to the point of the track closest to the searchlight.", thing:"runner", pairs:[[15,20],[20,15],[9,12],[12,9]]},
  {pre:"An observer on a dock is ", mid:" from the straight path of a boat travelling parallel to the shore and watches the boat through binoculars. Let \\( \\theta \\) be the angle between the observer's line of sight and the perpendicular from the dock to the boat's path, and let \\( x \\) be the distance from the boat to the point of its path closest to the dock.", thing:"boat", pairs:[[30,40],[45,60],[60,45],[36,48]]}
];

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Same related-rates template as u5-rr-tracking, with the angle as the unknown rate.
E("u6-angle-rate",6,["3.40"],2,"gen",function(){
  var sk=pick(U6SK), pr=pick(sk.pairs), d=pr[0], x=pr[1], den=d*d+x*x, v=0, tries=0;
  do { v=ri(2,12); tries++; } while(((d*v*1000)%den)!==0 && tries<200);
  var rate=d*v/den, mode=ri(0,1);
  var head=sk.pre+"\\( "+d+" \\) m"+sk.mid;
  var block="\\[ \\begin{aligned} \\tan \\theta &= \\frac{x}{"+d+"} \\\\ \\sec^2 \\theta \\, \\frac{d\\theta}{dt} &= \\frac{1}{"+d+"} \\frac{dx}{dt} \\\\ \\frac{d\\theta}{dt} &= \\frac{"+d+"}{"+den+"} \\frac{dx}{dt} \\end{aligned} \\]";
  if(mode===0){
    var prompt=head+" At the instant when \\( x = "+x+" \\) m, the "+sk.thing+" is moving at \\( "+v+" \\) m/s. At what rate is \\( \\theta \\) changing at that instant, in radians per second?";
    var sol="The angle is tied to the position by an inverse trigonometric relation, \\( \\theta = \\arctan \\frac{x}{"+d+"} \\). Differentiating with respect to time: "+block+" Substituting \\( \\frac{dx}{dt} = "+v+" \\) gives \\( \\frac{d\\theta}{dt} = \\frac{"+d+" \\times "+v+"}{"+den+"} = "+fmt(rate,3)+" \\). The angle is changing at <b>"+fmt(rate,3)+" radians per second</b>.";
    return numq(prompt, rate, 0.011, sol, {d:d, x:x, v:v, mode:mode});
  }
  var prompt=head+" At the instant when \\( x = "+x+" \\) m, the angle \\( \\theta \\) is changing at \\( "+fmt(rate,3)+" \\) radians per second. How fast is the "+sk.thing+" moving at that instant, in metres per second?";
  var sol="The angle is tied to the position by \\( \\theta = \\arctan \\frac{x}{"+d+"} \\). Differentiating with respect to time: "+block+" Solving for the speed with \\( \\frac{d\\theta}{dt} = "+fmt(rate,3)+" \\): \\( \\frac{dx}{dt} = \\frac{"+den+"}{"+d+"} \\times "+fmt(rate,3)+" = "+v+" \\). The "+sk.thing+" is moving at <b>"+v+" metres per second</b>.";
  return numq(prompt, v, 0.011, sol, {d:d, x:x, v:v, mode:mode});
});

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Each mode inverts a single standard-limit fact (sin kx over mx, or 1 - cos kx over x squared) in one step; the parameter falls out of the memorized ratio.
E("u6-limit-param",6,["2.20"],2,"gen",function(){
  var mode=ri(0,3), prompt, sol, key, ds, prm={mode:mode};
  function opts(ansV, cands){
    var seen={}, out=[];
    function push(v, str){ if(Math.abs(v-ansV)<1e-9 || seen[v]) return; seen[v]=1; out.push("\\( "+str+" \\)"); }
    for(var i=0;i<cands.length && out.length<3;i++) push(cands[i][0], cands[i][1]);
    return out;
  }
  if(mode===0){
    var pr=pick(U6PAIRS), k=pr[0], m=pr[1]; prm.k=k; prm.m=m; prm.ans=k/m;
    prompt="The function \\( f(x) = \\frac{\\sin "+k+"x}{"+m+"x} \\) for \\( x \\neq 0 \\) is made continuous at \\( x = 0 \\) by defining \\( f(0) = L \\). What is \\( L \\)?";
    sol="Continuity at \\( x = 0 \\) requires the defined value to equal the limit: \\[ \\begin{aligned} L &= \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+m+"x} = "+u6fr(k,m)+" \\lim_{x \\to 0} \\frac{\\sin "+k+"x}{"+k+"x} \\\\ &= "+u6fr(k,m)+" = "+fmt(k/m,3)+" \\end{aligned} \\] So \\( L = \\) <b>"+fmt(k/m,3)+"</b>.";
    key="\\( "+u6fr(k,m)+" \\)";
    ds=opts(k/m, [[m/k, u6fr(m,k)], [(k+m)/m, u6fr(k+m,m)], [k/(2*m), u6fr(k,2*m)]]);
  } else if(mode===1){
    var b=ri(2,5), L=ri(2,4), a=b*L; prm.b=b; prm.a=a; prm.L=L; prm.ans=a;
    prompt="Find the value of \\( a \\) such that \\( \\lim_{x \\to 0} \\frac{\\sin(ax)}{"+b+"x} = "+L+" \\).";
    sol="The standard limit gives \\( \\lim_{x \\to 0} \\frac{\\sin(ax)}{"+b+"x} = \\frac{a}{"+b+"} \\). Setting this equal to \\( "+L+" \\) gives \\( a = "+b+" \\times "+L+" = "+a+" \\). The value is <b>"+a+"</b>.";
    key="\\( "+a+" \\)";
    ds=opts(a, [[L,""+L],[b,""+b],[a-b,""+(a-b)],[a+L,""+(a+L)],[a+1,""+(a+1)],[a-1,""+(a-1)],[a+2,""+(a+2)]]);
  } else if(mode===2){
    var rows=[[1,"0.5"],[2,"2"],[3,"4.5"],[4,"8"],[5,"12.5"]], rw=pick(rows), k=rw[0]; prm.k=k; prm.c=k*k/2; prm.ans=k;
    prompt="Find the positive value of \\( k \\) such that \\( \\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = "+rw[1]+" \\).";
    sol="The standard limits give \\( \\lim_{x \\to 0} \\frac{1 - \\cos(kx)}{x^2} = \\frac{k^2}{2} \\). Setting \\( \\frac{k^2}{2} = "+rw[1]+" \\) gives \\( k^2 = "+(k*k)+" \\), and the positive value is \\( k = "+k+" \\). The value is <b>"+k+"</b>.";
    key="\\( "+k+" \\)";
    ds=opts(k, [[k*k/2, rw[1]],[2*k, rw[1].indexOf(".")>=0 ? (2*k).toFixed(1) : ""+(2*k)],[k+1,""+(k+1)],[k+2,""+(k+2)],[k-1,""+(k-1)]]);
  } else {
    var b=ri(1,6), c=ri(b+2,b+8), a=c-b; prm.b=b; prm.a=a; prm.c=c; prm.ans=a;
    prompt="Find the value of \\( a \\) such that \\( \\lim_{x \\to 0} \\frac{\\sin(ax) + "+b+"x}{x} = "+c+" \\).";
    sol="Split the quotient and use the standard limit: \\( \\lim_{x \\to 0} \\frac{\\sin(ax) + "+b+"x}{x} = a + "+b+" \\). Setting this equal to \\( "+c+" \\) gives \\( a = "+c+" - "+b+" = "+a+" \\). The value is <b>"+a+"</b>.";
    key="\\( "+a+" \\)";
    ds=opts(a, [[c,""+c],[b,""+b],[a+1,""+(a+1)],[a-1,""+(a-1)],[a+2,""+(a+2)]]);
  }
  return mcq(prompt, key, ds, sol, prm);
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 6 on indicators 3.36 and 3.37, which each carry only one written entry, evaluating a trigonometric derivative at a special angle. SME-flagged for the specialist pass. */
E("u6-wcr-tangent-slope-tan",6,["3.36","3.37"],2,"gen",function(){
  var c=ri(2,5), a=ri(2,6), d=0;
  do{d=ri(-6,6);}while(d===0);
  var th=pick([{s:"0",sec:1},{s:"\\frac{\\pi}{4}",sec:2},{s:"\\frac{\\pi}{3}",sec:4}]);
  var x0=(th.sec===1?"0":(th.sec===2?"\\frac{\\pi}{"+(4*a)+"}":"\\frac{\\pi}{"+(3*a)+"}"));
  var ans=c*a*th.sec+d;
  var dTerm=(d>0?"+ "+d:"- "+(-d));
  var fS=c+" \\tan "+a+"x "+(d>0?"+ "+d+"x":"- "+(-d)+"x");
  var sol="Differentiate term by term. The derivative of \\(\\tan "+a+"x\\) is \\("+a+" \\sec^2 "+a+"x\\) by the chain rule, and the derivative of the linear term is its coefficient: \\[ \\begin{aligned} f'(x) &= "+(c*a)+" \\sec^2 "+a+"x "+dTerm+" \\\\ f'\\left("+x0+"\\right) &= "+(c*a)+" \\sec^2\\left("+th.s+"\\right) "+dTerm+" \\\\ &= "+(c*a)+" \\times "+th.sec+" "+dTerm+" = "+ans+" \\end{aligned} \\] The value is <b>"+ans+"</b>.";
  return numq("Let \\(f(x) = "+fS+"\\). Find \\(f'\\left("+x0+"\\right)\\).",ans,0.011,sol,{c:c,a:a,d:d,sec:th.sec});
});

/* ================= Calculus Placement Test entries (Nov 27, 2026) =================
   Mined from two CPT samples shared with NL mathematics teachers by
   Jonathan Mauger (Holy Heart) through the Teachers: Mathematics 7-12
   list: the June 2026 Version C paper (ids cpt-c-) and the Classroom
   practice set "Sample 2" (ids cpt-s-). Every key was re-solved at
   authoring and agrees with the sample's own key. Entries carry the
   cpt flag (set at the end of this file) and are excluded from
   ordinary unit and test draws; they deal in the Calculus Placement
   Test practice scope and in teacher-built sets that include them. */
// CRMARKS: cpt-s-proof-sine-derivative=3
E("cpt-c-limit-trig",6,["2.20"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{x \\to 0} \\frac{x \\sin(6x)}{\\tan^2(3x)}\\)",
    "\\(\\frac{2}{3}\\)",
    ["\\(1\\)","\\(2\\)","\\(\\text{does not exist}\\)"],
    "Rewrite the expression using the standard limits \\(\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1\\) and \\(\\lim_{t \\to 0} \\frac{\\tan t}{t} = 1\\): \\[ \\frac{x \\sin(6x)}{\\tan^2(3x)} = \\frac{\\sin(6x)}{6x} \\cdot \\frac{2}{3} \\cdot \\left(\\frac{3x}{\\tan(3x)}\\right)^2 \\] Each factor approaches \\(1\\), \\(\\frac{2}{3}\\) and \\(1\\) respectively, so the limit is <b>\\(\\frac{2}{3}\\)</b>.",
    {src:"CPT-C Q1C"});}
]));
E("cpt-s-limit-trig",6,["2.20"],2,"var",varset([
  function(){return mcq("Evaluate the limit, or indicate that the limit does not exist: \\(\\lim_{\\theta \\to 0} \\frac{\\theta \\sin(8\\theta)}{\\tan^2(4\\theta)}\\)",
    "\\(\\frac{1}{2}\\)",
    ["\\(1\\)","\\(2\\)","\\(4\\)"],
    "Rewrite the expression using the standard limits \\(\\lim_{t \\to 0} \\frac{\\sin t}{t} = 1\\) and \\(\\lim_{t \\to 0} \\frac{\\tan t}{t} = 1\\): \\[ \\frac{\\theta \\sin(8\\theta)}{\\tan^2(4\\theta)} = \\frac{\\sin(8\\theta)}{8\\theta} \\cdot \\frac{1}{2} \\cdot \\left(\\frac{4\\theta}{\\tan(4\\theta)}\\right)^2 \\] Each factor approaches \\(1\\), \\(\\frac{1}{2}\\) and \\(1\\) respectively, so the limit is <b>\\(\\frac{1}{2}\\)</b>.",
    {src:"CPT-S P4"});}
]));
E("cpt-c-deriv-chain-trig-exp",6,["3.36"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\sin^5(e^{2x})\\)",
    "\\(10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)",
    ["\\(5e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)","\\(-10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)","\\(10 \\sin^4(e^{2x}) \\cos(e^{2x})\\)"],
    "Apply the chain rule three times: the power, then the sine, then the exponential. \\[ y' = 5\\sin^4(e^{2x}) \\cdot \\cos(e^{2x}) \\cdot e^{2x} \\cdot 2 = 10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x}) \\] The derivative is <b>\\(10e^{2x} \\sin^4(e^{2x}) \\cos(e^{2x})\\)</b>.",
    {src:"CPT-C Q2C"});}
]));
E("cpt-s-deriv-chain-trig-exp",6,["3.36"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\cos^6(e^{4x})\\)",
    "\\(-24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)",
    ["\\(24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)","\\(-6e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)","\\(-24 \\cos^5(e^{4x}) \\sin(e^{4x})\\)"],
    "Apply the chain rule three times: the power, then the cosine, then the exponential. \\[ y' = 6\\cos^5(e^{4x}) \\cdot \\left(-\\sin(e^{4x})\\right) \\cdot e^{4x} \\cdot 4 = -24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x}) \\] The derivative is <b>\\(-24e^{4x} \\cos^5(e^{4x}) \\sin(e^{4x})\\)</b>.",
    {src:"CPT-S P7"});}
]));
E("cpt-s-proof-sine-derivative",6,["3.35"],2,"var",varset([
  function(){return textq("Use the definition of the derivative and the trigonometric identity \\(\\sin(u + v) = \\sin u \\cos v + \\cos u \\sin v\\) to prove that \\(\\frac{d}{dx}[\\sin x] = \\cos x\\). (3 marks)",
    ["cos x"],
    "By the definition of the derivative, \\[ f'(x) = \\lim_{h \\to 0} \\frac{\\sin(x + h) - \\sin x}{h} \\] Expand \\(\\sin(x + h)\\) with the addition identity (1 mark): \\[ f'(x) = \\lim_{h \\to 0} \\frac{\\sin x \\cos h + \\cos x \\sin h - \\sin x}{h} = \\lim_{h \\to 0} \\left[\\sin x \\cdot \\frac{\\cos h - 1}{h} + \\cos x \\cdot \\frac{\\sin h}{h}\\right] \\] (1 mark). Now apply the two standard trigonometric limits, \\(\\lim_{h \\to 0} \\frac{\\cos h - 1}{h} = 0\\) and \\(\\lim_{h \\to 0} \\frac{\\sin h}{h} = 1\\) (1 mark): \\[ f'(x) = \\sin x \\cdot 0 + \\cos x \\cdot 1 = \\cos x \\] The derivative is <b>\\(\\cos x\\)</b>.",
    {src:"CPT-S P21"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-limit-trig","cpt-s-limit-trig","cpt-c-deriv-chain-trig-exp","cpt-s-deriv-chain-trig-exp","cpt-s-proof-sine-derivative"].indexOf(e.id)>=0)e.cpt=true;});
