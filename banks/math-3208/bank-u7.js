// Math 3208 Unit 7 Calculus of Exponential, Logarithmic, and Hyperbolic Trigonometric Functions question bank
// CRMARKS: u7-exponential-limit=1
// CRMARKS: u7-deriv-exponential=2
// CRMARKS: u7-deriv-log=2
// CRMARKS: u7-growth-decay=2
// CRMARKS: u7-hyperbolic-values=2
// CRMARKS: u7-interpret-derivative=2
// CRMARKS: u7-hyperbolic-solve=3
// CRMARKS: u7-wcr-hyperbolic-derivative-point=5
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-exp-log-features=2
// CRMARKS: u7-derivation-next-step=2
// CRMARKS: u7-add-hyperbolic-definition=2
// BIMODAL: u7-interpret-derivative=b
// BIMODAL: u7-hyperbolic-values=a
// BIMODAL: u7-hyperbolic-solve=a
// BIMODAL: u7-growth-decay=a
// BIMODAL: u7-deriv-log=b
// BIMODAL: u7-deriv-exponential=b
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-exp-log-features=b
// BIMODAL: u7-derivation-next-step=b
// BIMODAL: u7-add-hyperbolic-definition=b
/* ================= Unit 7: Calculus of Exponential, Logarithmic, and Hyperbolic Trigonometric Functions (MA3208.1.11, 2.21, 3.41 to 3.48) =================
   Tranche 2, final scope. */

/* Math 3208 Review, Unit 7 (Calculus of Exponential, Logarithmic, and
   Hyperbolic Trigonometric Functions), tranche 2 entries.
   Format per brief-common.md. FR(n, d) from the bank source returns the raw
   \frac fragment and is used only inside math delimiters. */

function u7gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u7fracR(n,d){if(d<0){n=-n;d=-d;}var g=u7gcd(n,d);n/=g;d/=g;if(d===1)return ""+n;return (n<0?"-":"")+"\\frac{"+Math.abs(n)+"}{"+d+"}";}
function u7lin(a,b){var s=(a===1?"x":a===-1?"-x":a+"x");if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u7poly(terms){var out="";for(var i=0;i<terms.length;i++){var c=terms[i][0],p=terms[i][1];if(c===0)continue;var mag;if(p===0)mag=""+Math.abs(c);else mag=(Math.abs(c)===1?"":Math.abs(c))+"x"+(p>1?"^"+p:"");if(out==="")out=(c<0?"-":"")+mag;else out+=(c<0?" - ":" + ")+mag;}return out===""?"0":out;}

// Level 3 audit Nov 29, 2026: level basis labels for the entries retagged in this file.
// LEVELBASIS: u7-interpret-derivative=interpretation of a derivative value as an instantaneous rate; the taught meaning
// LEVELBASIS: u7-hyperbolic-solve=one hyperbolic identity applied per deal; the taught routine
E("u7-exp-log-features",7,["1.11"],1,"var",varset([
  function(){return mcq("Which statement describes the graph of \\( y = e^x \\)?",
    "It increases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
    ["It increases on its whole domain, passes through \\( (1, 0) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
     "It decreases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( x \\)-axis as a horizontal asymptote",
     "It increases on its whole domain, passes through \\( (0, 1) \\), and approaches the \\( y \\)-axis as a vertical asymptote"],
    "The graph of \\( y = e^x \\) is defined for every real \\( x \\). Its values are always positive, it passes through \\( (0, 1) \\) because \\( e^0 = 1 \\), it rises throughout its domain, and on the left it settles toward the \\( x \\)-axis without ever reaching it. The correct description is the one naming <b>an increasing graph through \\( (0, 1) \\) with the \\( x \\)-axis as a horizontal asymptote</b>.",{});},
  function(){return mcq("Which statement describes the graph of \\( y = \\ln x \\)?",
    "It is defined only for \\( x > 0 \\), passes through \\( (1, 0) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
    ["It is defined for every real \\( x \\), passes through \\( (1, 0) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
     "It is defined only for \\( x > 0 \\), passes through \\( (0, 1) \\), and approaches the \\( y \\)-axis as a vertical asymptote",
     "It is defined only for \\( x > 0 \\), passes through \\( (1, 0) \\), and approaches the \\( x \\)-axis as a horizontal asymptote"],
    "The logarithm accepts only positive inputs, so the domain of \\( y = \\ln x \\) is \\( x > 0 \\). Since \\( \\ln 1 = 0 \\), the graph passes through \\( (1, 0) \\), and as \\( x \\) shrinks toward 0 the values fall without bound, making the \\( y \\)-axis a vertical asymptote. The correct description is the one naming <b>a domain of \\( x > 0 \\), the point \\( (1, 0) \\), and the \\( y \\)-axis as a vertical asymptote</b>.",{});},
  function(){return mcq("The graph of \\( y = \\ln x \\) is the reflection of the graph of \\( y = e^x \\) in the line \\( y = x \\). Which statement follows from this?",
    "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (b, a) \\) is on the graph of \\( y = \\ln x \\)",
    ["A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (a, b) \\) is on the graph of \\( y = \\ln x \\)",
     "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (-a, -b) \\) is on the graph of \\( y = \\ln x \\)",
     "A point \\( (a, b) \\) is on the graph of \\( y = e^x \\) exactly when the point \\( (b, a) \\) is on the graph of \\( y = e^x \\)"],
    "Reflecting in the line \\( y = x \\) swaps the two coordinates of every point. So each point \\( (a, b) \\) on the exponential graph corresponds to the point \\( (b, a) \\) on the logarithmic graph, which is exactly the statement that the two functions are inverses of each other. The statement that follows is <b>the one where the coordinates swap between the two graphs</b>.",{});},
  function(){return mcq("Which statement about the functions \\( y = e^x \\) and \\( y = \\ln x \\) is true?",
    "The range of \\( y = e^x \\) is \\( y > 0 \\), and that is exactly the domain of \\( y = \\ln x \\)",
    ["The range of \\( y = e^x \\) is all real numbers, and that is exactly the domain of \\( y = \\ln x \\)",
     "The range of \\( y = \\ln x \\) is \\( y > 0 \\), and that is exactly the domain of \\( y = e^x \\)",
     "The domain of \\( y = \\ln x \\) is all real numbers, and its range is \\( y > 0 \\) as well"],
    "Inverse functions swap domain and range. The exponential \\( y = e^x \\) has domain all real numbers and range \\( y > 0 \\), so its inverse \\( y = \\ln x \\) has domain \\( y > 0 \\) (that is, \\( x > 0 \\) as an input) and range all real numbers. The true statement is <b>the one giving the range of \\( e^x \\) as \\( y > 0 \\) and matching it to the domain of \\( \\ln x \\)</b>.",{});}
]));

E("u7-exponential-limit",7,["2.21"],1,"gen",function(){
  var k=pick([-3,-2,-1,1,2,3,4]);
  var form=pick(["A","B"]);
  var side=pick([1,-1]);
  var hs=pick([[0.1,0.01,0.001],[0.2,0.02,0.002],[0.5,0.05,0.005],[0.25,0.025,0.0025]]);
  var expStr=(k===1?"h":(k===-1?"-h":k+"h"));
  var vals=hs.map(function(h){var hh=side*h;var v=(Math.exp(k*hh)-1)/(form==="A"?hh:k*hh);return fmt(v,3);});
  var expr="\\frac{e^{"+expStr+"} - 1}{"+(form==="A"?"h":expStr)+"}";
  var lim=(form==="A"?k:1);
  var pool=[0,1,-1,k,-k,k+1,k-1,2*k], ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){if(pool[i]!==lim&&ds.indexOf(pool[i])<0)ds.push(pool[i]);}
  var prompt="The values of \\( "+expr+" \\) when \\( h = "+fmt(side*hs[0],4)+" \\), \\( h = "+fmt(side*hs[1],4)+" \\), and \\( h = "+fmt(side*hs[2],4)+" \\) are "+vals[0]+", "+vals[1]+", and "+vals[2]+". As \\( h \\) approaches 0, the values approach";
  var sol="As \\( h \\) shrinks toward 0, the values "+vals[0]+", "+vals[1]+", "+vals[2]+" settle closer and closer to one number. This is the informal way the exponential limit is established: the quotient tends to a definite value rather than growing or oscillating. The values approach <b>"+lim+"</b>.";
  return mcq(prompt,""+lim,ds.map(function(v){return ""+v;}),sol,{k:k,form:form,side:side,hs:hs});
});

E("u7-derivation-next-step",7,["3.41"],1,"var",varset([
  function(){return mcq("To derive the derivative of \\( y = a^x \\), the first step rewrites it as \\( y = e^{x \\ln a} \\). Applying the chain rule to that form gives",
    "\\( a^x \\ln a \\)",
    ["\\( x a^{x - 1} \\)","\\( e^{x \\ln a} \\)","\\( \\frac{a^x}{\\ln a} \\)"],
    "In the form \\( y = e^{x \\ln a} \\), the exponent is \\( x \\ln a \\) and \\( \\ln a \\) is a constant. The chain rule gives the exponential itself times the derivative of its exponent, which is \\( \\ln a \\). Since \\( e^{x \\ln a} = a^x \\), the derivative is <b>\\( a^x \\ln a \\)</b>.",{});},
  function(){return mcq("Starting from the limit definition, the derivative of \\( y = \\ln x \\) comes from \\( \\lim_{h \\to 0} \\frac{\\ln(x + h) - \\ln x}{h} \\). Working that limit through gives the derivative",
    "\\( \\frac{1}{x} \\)",
    ["\\( \\ln x \\)","\\( \\frac{\\ln x}{x} \\)","\\( \\frac{1}{\\ln x} \\)"],
    "Combining the logarithms turns the numerator into \\( \\ln \\left( 1 + \\frac{h}{x} \\right) \\), and the standard exponential limit then reduces the whole expression to \\( \\frac{1}{x} \\). The derivative of \\( \\ln x \\) is <b>\\( \\frac{1}{x} \\)</b>.",{});},
  function(){return mcq("The function \\( y = \\log_a x \\) is rewritten with natural logarithms as \\( y = \\frac{\\ln x}{\\ln a} \\). Its derivative is",
    "\\( \\frac{1}{x \\ln a} \\)",
    ["\\( \\frac{1}{x} \\)","\\( \\frac{\\ln a}{x} \\)","\\( \\frac{1}{a \\ln x} \\)"],
    "Because \\( \\ln a \\) is a constant, \\( y = \\frac{\\ln x}{\\ln a} \\) is just \\( \\frac{1}{\\ln a} \\) times \\( \\ln x \\). Differentiating \\( \\ln x \\) gives \\( \\frac{1}{x} \\), and the constant factor stays. The derivative is <b>\\( \\frac{1}{x \\ln a} \\)</b>.",{});},
  function(){return mcq("The derivative of \\( y = e^x \\) turns out to equal the function itself because, in the limit definition of the derivative, the factor that remains is",
    "the limit \\( \\lim_{h \\to 0} \\frac{e^h - 1}{h} \\), whose value is exactly 1",
    ["the limit \\( \\lim_{h \\to 0} \\frac{e^h - 1}{h} \\), whose value is exactly \\( e \\)",
     "the factor \\( e^{xh} \\), whose limiting value is \\( x \\)",
     "the factor \\( e^h \\), whose limiting value is 0"],
    "Factoring \\( e^x \\) out of the difference quotient leaves \\( e^x \\) times the quotient \\( \\frac{e^h - 1}{h} \\). The number \\( e \\) is exactly the base for which that quotient approaches 1, so the derivative comes out as \\( e^x \\) itself. The remaining factor is <b>the limit of \\( \\frac{e^h - 1}{h} \\), whose value is exactly 1</b>.",{});}
]));

E("u7-deriv-exponential",7,["3.42"],2,"gen",function(){
  var mode=ri(1,4), X0=0.7;
  if(mode===1){
    var a=pick([-4,-3,-2,2,3,4,5]), b=ri(-5,5), u=u7lin(a,b);
    var key={t:"\\( "+a+"e^{"+u+"} \\)",f:function(x){return a*Math.exp(a*x+b);}};
    var ds=[
      {t:"\\( e^{"+u+"} \\)",f:function(x){return Math.exp(a*x+b);}},
      {t:"\\( "+(-a)+"e^{"+u+"} \\)",f:function(x){return -a*Math.exp(a*x+b);}},
      {t:"\\( \\left( "+u+" \\right) e^{"+u+"} \\)",f:function(x){return (a*x+b)*Math.exp(a*x+b);}}];
    var sol="The derivative of \\( e^{u} \\) is \\( e^{u} \\) times the derivative of the exponent. Here the exponent is \\( "+u+" \\), whose derivative is \\( "+a+" \\). \\[ \\begin{aligned} f(x) &= e^{"+u+"} \\\\ f'(x) &= "+a+"e^{"+u+"} \\end{aligned} \\] The derivative is <b>\\( "+a+"e^{"+u+"} \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = e^{"+u+"} \\).",key.t,ds.map(function(d){return d.t;}),sol,{mode:1, shape:"de-"+((1)===3?"product":"chain"),a:a,b:b,x0:X0});
  }
  if(mode===2){
    var A=pick([2,3,4,5,10]), b2=pick([-3,-2,-1,2,3]);
    var exp=(b2===1?"x":b2===-1?"-x":b2+"x"), expM1=(b2===1?"x - 1":b2===-1?"-x - 1":b2+"x - 1");
    var key2={t:"\\( "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return b2*Math.log(A)*Math.pow(A,b2*x);}};
    var ds2=[
      {t:"\\( \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return Math.log(A)*Math.pow(A,b2*x);}},
      {t:"\\( "+b2+" \\cdot "+A+"^{"+exp+"} \\)",f:function(x){return b2*Math.pow(A,b2*x);}},
      {t:"\\( "+b2+"x \\cdot "+A+"^{"+expM1+"} \\)",f:function(x){return b2*x*Math.pow(A,b2*x-1);}}];
    var sol2="Write \\( "+A+"^{"+exp+"} \\) as \\( e^{"+exp+" \\ln "+A+"} \\) and use the chain rule: the result is the function itself times \\( \\ln "+A+" \\) times the derivative of the exponent, which is \\( "+b2+" \\). \\[ \\begin{aligned} f(x) &= "+A+"^{"+exp+"} \\\\ f'(x) &= "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\end{aligned} \\] The derivative is <b>\\( "+b2+" \\ln "+A+" \\cdot "+A+"^{"+exp+"} \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = "+A+"^{"+exp+"} \\).",key2.t,ds2.map(function(d){return d.t;}),sol2,{mode:2, shape:"de-"+((2)===3?"product":"chain"),A:A,b:b2,x0:X0});
  }
  if(mode===3){
    var n=pick([2,3]), a3=pick([-3,-2,-1,1,2,3]);
    var ax=(a3===1?"x":a3===-1?"-x":a3+"x");
    function P3(terms){return u7poly(terms);}
    var keyP=P3([[a3,n],[n,n-1]]), d1P=P3([[n,n-1]]), d2P=P3([[a3,n]]), d3P=P3([[a3,n],[-n,n-1]]);
    var key3={t:"\\( e^{"+ax+"} \\left( "+keyP+" \\right) \\)",f:function(x){return Math.exp(a3*x)*(a3*Math.pow(x,n)+n*Math.pow(x,n-1));}};
    var ds3=[
      {t:"\\( e^{"+ax+"} \\left( "+d1P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*n*Math.pow(x,n-1);}},
      {t:"\\( e^{"+ax+"} \\left( "+d2P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*a3*Math.pow(x,n);}},
      {t:"\\( e^{"+ax+"} \\left( "+d3P+" \\right) \\)",f:function(x){return Math.exp(a3*x)*(a3*Math.pow(x,n)-n*Math.pow(x,n-1));}}];
    /* Dec 10, 2026: solution-only factored form (the bracket always
       has a power of x in common, and sometimes a number as well);
       keys and options are untouched. */
    var g3=u7gcd(a3,n), both3=" This can also be written as \\( f'(x) = "+(g3===1?"":g3)+(n===2?"x":"x^"+(n-1))+" e^{"+ax+"} \\left( "+u7lin(a3/g3,n/g3)+" \\right) \\), and either form is acceptable as a final answer.";
    var sol3="Use the product rule: differentiate each factor in turn and add. The derivative of \\( x^{"+n+"} \\) is \\( "+n+"x^{"+(n-1)+"} \\), and the derivative of \\( e^{"+ax+"} \\) is \\( "+a3+"e^{"+ax+"} \\). \\[ \\begin{aligned} f'(x) &= "+n+"x^{"+(n-1)+"} e^{"+ax+"} + x^{"+n+"} \\cdot "+a3+"e^{"+ax+"} \\\\ &= e^{"+ax+"} \\left( "+keyP+" \\right) \\end{aligned} \\] The derivative is <b>\\( e^{"+ax+"} \\left( "+keyP+" \\right) \\)</b>."+both3;
    return mcq("Find the derivative of \\( f(x) = x^{"+n+"} e^{"+ax+"} \\).",key3.t,ds3.map(function(d){return d.t;}),sol3,{mode:3, shape:"de-"+((3)===3?"product":"chain"),n:n,a:a3,x0:X0});
  }
  var b4=pick([-4,-3,-2,-1,1,2,3,4]);
  var quad=u7poly([[1,2],[b4,1]]), du=u7lin(2,b4);
  var key4={t:"\\( \\left( "+du+" \\right) e^{"+quad+"} \\)",f:function(x){return (2*x+b4)*Math.exp(x*x+b4*x);}};
  var ds4=[
    {t:"\\( e^{"+quad+"} \\)",f:function(x){return Math.exp(x*x+b4*x);}},
    {t:"\\( 2x e^{"+quad+"} \\)",f:function(x){return 2*x*Math.exp(x*x+b4*x);}},
    {t:"\\( \\left( "+du+" \\right) e^{"+du+"} \\)",f:function(x){return (2*x+b4)*Math.exp(2*x+b4);}}];
  var both4=b4%2===0?" This can also be written as \\( f'(x) = 2 \\left( "+u7lin(1,b4/2)+" \\right) e^{"+quad+"} \\), and either form is acceptable as a final answer.":"";
  var sol4="The exponent is the quadratic \\( "+quad+" \\), whose derivative is \\( "+du+" \\). The chain rule multiplies the exponential by that derivative. \\[ \\begin{aligned} f(x) &= e^{"+quad+"} \\\\ f'(x) &= \\left( "+du+" \\right) e^{"+quad+"} \\end{aligned} \\] The derivative is <b>\\( \\left( "+du+" \\right) e^{"+quad+"} \\)</b>."+both4;
  return mcq("Find the derivative of \\( f(x) = e^{"+quad+"} \\).",key4.t,ds4.map(function(d){return d.t;}),sol4,{mode:4, shape:"de-"+((4)===3?"product":"chain"),b:b4,x0:X0});
});

E("u7-deriv-log",7,["3.44"],2,"gen",function(){
  var mode=ri(1,4);
  if(mode===1){
    var a=pick([-4,-3,-2,-1,2,3,4]), b=ri(-6,6), u=u7lin(a,b);
    var x0=null, cand=[2,-2,3,-3,5,-5,8,-8];
    for(var i=0;i<cand.length;i++){if(a*cand[i]+b>0.4){x0=cand[i];break;}}
    var key="\\( "+FR(a,u)+" \\)";
    var ds=["\\( "+FR(1,u)+" \\)","\\( "+FR(u,""+a)+" \\)","\\( "+a+" \\left( "+u+" \\right) \\)"];
    /* Dec 10, 2026: solution-only alternate form when the numerator
       and the denominator share a divisor (signs settled so the
       denominator leads positive); keys and options are untouched. */
    var g=u7gcd(a,b), both="";
    if(g>1){var ra=a/g, rb=b/g; if(ra<0){ra=-ra;rb=-rb;}
      both=" This can also be written as \\( f'(x) = "+FR(ra,u7lin(ra,rb))+" \\), and either form is acceptable as a final answer.";}
    var sol="For \\( \\ln(u) \\), the derivative is \\( \\frac{u'}{u} \\). Here \\( u = "+u+" \\) with \\( u' = "+a+" \\). \\[ \\begin{aligned} f(x) &= \\ln \\left( "+u+" \\right) \\\\ f'(x) &= "+FR(a,u)+" \\end{aligned} \\] The derivative is <b>\\( "+FR(a,u)+" \\)</b>."+both;
    return mcq("Find the derivative of \\( f(x) = \\ln \\left( "+u+" \\right) \\).",key,ds,sol,{mode:1,a:a,b:b,x0:x0});
  }
  if(mode===2){
    var b2=pick([-3,-2,-1,0,1,2,3]), c2=pick([3,5,6]);
    var quad=u7poly([[1,2],[b2,1],[c2,0]]), du=u7lin(2,b2), X0=1.5;
    var key2="\\( "+FR(du,quad)+" \\)";
    var ds2=["\\( "+FR("1",quad)+" \\)","\\( "+du+" \\)","\\( "+FR(quad,du)+" \\)"];
    var sol2="For \\( \\ln(u) \\), the derivative is \\( \\frac{u'}{u} \\). Here \\( u = "+quad+" \\) with \\( u' = "+du+" \\). \\[ \\begin{aligned} f(x) &= \\ln \\left( "+quad+" \\right) \\\\ f'(x) &= "+FR(du,quad)+" \\end{aligned} \\] The derivative is <b>\\( "+FR(du,quad)+" \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = \\ln \\left( "+quad+" \\right) \\).",key2,ds2,sol2,{mode:2,b:b2,c:c2,x0:X0});
  }
  if(mode===3){
    var A=pick([2,3,5,10]);
    var key3="\\( "+FR("1","x \\ln "+A)+" \\)";
    var ds3=["\\( "+FR("1","x")+" \\)","\\( "+FR("\\ln "+A,"x")+" \\)","\\( "+FR("1",A+"x")+" \\)"];
    var sol3="Rewrite with the change of base formula: \\( \\log_{"+A+"} x = \\frac{\\ln x}{\\ln "+A+"} \\). The factor \\( \\frac{1}{\\ln "+A+"} \\) is a constant, and the derivative of \\( \\ln x \\) is \\( \\frac{1}{x} \\). \\[ \\begin{aligned} f(x) &= \\log_{"+A+"} x \\\\ f'(x) &= "+FR("1","x \\ln "+A)+" \\end{aligned} \\] The derivative is <b>\\( "+FR("1","x \\ln "+A)+" \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = \\log_{"+A+"} x \\).",key3,ds3,sol3,{mode:3,A:A,x0:2});
  }
  var sub=pick(["xlnx","lnsq"]);
  if(sub==="xlnx"){
    var key4="\\( \\ln x + 1 \\)";
    var ds4=["\\( \\ln x \\)","\\( "+FR("1","x")+" \\)","\\( \\ln x + x \\)"];
    var sol4="Use the product rule on \\( x \\cdot \\ln x \\): the first factor contributes \\( \\ln x \\) and the second contributes \\( x \\cdot \\frac{1}{x} = 1 \\). \\[ \\begin{aligned} f(x) &= x \\ln x \\\\ f'(x) &= \\ln x + 1 \\end{aligned} \\] The derivative is <b>\\( \\ln x + 1 \\)</b>.";
    return mcq("Find the derivative of \\( f(x) = x \\ln x \\).",key4,ds4,sol4,{mode:4,sub:sub,x0:2});
  }
  var key5="\\( "+FR("2 \\ln x","x")+" \\)";
  var ds5=["\\( "+FR("2","x")+" \\)","\\( 2 \\ln x \\)","\\( "+FR("\\ln x","x")+" \\)"];
  var sol5="Treat \\( (\\ln x)^2 \\) as a square and use the chain rule: the derivative is 2 times \\( \\ln x \\) times the derivative of \\( \\ln x \\), which is \\( \\frac{1}{x} \\). \\[ \\begin{aligned} f(x) &= (\\ln x)^2 \\\\ f'(x) &= "+FR("2 \\ln x","x")+" \\end{aligned} \\] The derivative is <b>\\( "+FR("2 \\ln x","x")+" \\)</b>.";
  return mcq("Find the derivative of \\( f(x) = (\\ln x)^2 \\).",key5,ds5,sol5,{mode:4,sub:sub,x0:2});
});

E("u7-tangent-extremum",7,["3.43"],2,"gen",function(){
  var mode=ri(1,3);
  if(mode===1){
    var c=pick([2,3,4]), a=pick([-3,-2,2,3,4]);
    var ex=(a===-1?"-x":a===1?"x":a+"x");
    var key="\\( y = "+u7lin(a*c,c)+" \\)";
    var ds=["\\( y = "+u7lin(a,c)+" \\)","\\( y = "+u7lin(a*c,-c)+" \\)","\\( y = "+u7lin(c,a*c)+" \\)"];
    var sol="At \\( x = 0 \\) the point on the curve is \\( (0, "+c+") \\) because \\( e^0 = 1 \\). The derivative is \\( y' = "+(a*c)+"e^{"+ex+"} \\), so the slope there is \\( "+(a*c)+" \\). \\[ \\begin{aligned} y &= "+u7lin(a*c,c)+" \\end{aligned} \\] The tangent line is <b>\\( y = "+u7lin(a*c,c)+" \\)</b>.";
    return mcq("Find the equation of the tangent line to \\( y = "+c+"e^{"+ex+"} \\) at \\( x = 0 \\).",key,ds,sol,{mode:1, shape:"te-"+((1)===3?"extremum":"tangent"),c:c,a:a});
  }
  if(mode===2){
    var a2=pick([2,3,4,5]), d=pick([-2,-1,1,2]);
    var dstr=(d>0?" + "+d:" - "+(-d));
    var key2="\\( y = "+u7lin(a2,d-a2)+" \\)";
    var ds2=["\\( y = "+u7lin(1,d-1)+" \\)","\\( y = "+u7lin(a2,d)+" \\)","\\( y = "+u7lin(a2+1,d-a2)+" \\)"];
    var sol2="At \\( x = 1 \\) the point on the curve is \\( (1, "+d+") \\) because \\( \\ln 1 = 0 \\). The derivative is \\( y' = \\frac{"+a2+"}{x} \\), so the slope at \\( x = 1 \\) is \\( "+a2+" \\). \\[ \\begin{aligned} y - "+d+" &= "+a2+"(x - 1) \\\\ y &= "+u7lin(a2,d-a2)+" \\end{aligned} \\] The tangent line is <b>\\( y = "+u7lin(a2,d-a2)+" \\)</b>.";
    return mcq("Find the equation of the tangent line to \\( y = "+a2+" \\ln x"+dstr+" \\) at \\( x = 1 \\).",key2,ds2,sol2,{mode:2, shape:"te-"+((2)===3?"extremum":"tangent"),a:a2,d:d});
  }
  var b=ri(-4,4), c3=pick([1,2,-1]);
  var ex3=(c3===1?"x":c3===-1?"-x":c3+"x");
  var xs=-b-1/c3, kind=(c3>0?"minimum":"maximum");
  var fs="\\left( "+u7lin(1,b)+" \\right) e^{"+ex3+"}";
  var dInner=u7poly([[c3,1],[c3*b+1,0]]);
  var sol3="Differentiate with the product rule. \\[ \\begin{aligned} f'(x) &= e^{"+ex3+"} + "+c3+" \\left( "+u7lin(1,b)+" \\right) e^{"+ex3+"} \\\\ &= e^{"+ex3+"} \\left( "+dInner+" \\right) \\end{aligned} \\] The exponential factor is always positive, so \\( f'(x) = 0 \\) where \\( "+dInner+" = 0 \\), giving \\( x = "+fmt(xs)+" \\). The sign of \\( f' \\) changes from "+(c3>0?"negative to positive":"positive to negative")+" there, so this is the "+kind+" point. The \\( x \\)-coordinate is <b>"+fmt(xs)+"</b>.";
  return numq("Find the \\( x \\)-coordinate of the "+kind+" point on the graph of \\( f(x) = "+fs+" \\).",xs,0.011,sol3,{mode:3, shape:"te-"+((3)===3?"extremum":"tangent"),b:b,c:c3});
});

E("u7-growth-decay",7,["3.43"],2,"gen",function(){
  var mode=pick([1,2]);
  if(mode===1){
    var pair=pick([[200,4],[300,5],[500,5],[250,5],[400,4],[150,3],[600,4],[450,3]]);
    var N0=pair[0], T=pair[1], tt=pick([1,2]), t=tt*T, Nt=N0*Math.pow(2,tt), coef=Nt/T;
    var key="\\( "+coef+" \\ln 2 \\)";
    var ds=["\\( "+coef+" \\)","\\( "+(N0/T)+" \\ln 2 \\)","\\( "+coef+" \\ln "+T+" \\)"];
    var sol="Since \\( 2^{t/"+T+"} = e^{(\\ln 2) t / "+T+"} \\), the derivative is \\( N'(t) = N(t) \\cdot \\frac{\\ln 2}{"+T+"} \\). At \\( t = "+t+" \\), the culture has \\( N("+t+") = "+N0+" \\cdot 2^{"+tt+"} = "+Nt+" \\) bacteria. \\[ \\begin{aligned} N'("+t+") &= "+Nt+" \\cdot \\frac{\\ln 2}{"+T+"} \\\\ &= "+coef+" \\ln 2 \\end{aligned} \\] The exact rate of growth is <b>\\( "+coef+" \\ln 2 \\) bacteria per hour</b>.";
    return mcq("A bacteria culture is modelled by \\( N(t) = "+N0+" \\cdot 2^{t/"+T+"} \\), where \\( N \\) is the number of bacteria and \\( t \\) is in hours. The exact rate of growth, in bacteria per hour, at \\( t = "+t+" \\) is",key,ds,sol,{mode:1,N0:N0,T:T,tt:tt});
  }
  var trip=pick([[192,3],[192,4],[192,6],[192,8],[384,3],[384,4],[384,6],[384,8],[256,4],[256,8],[512,4],[512,8],[240,5],[240,3],[480,5],[480,6]]);
  var A0=trip[0], T2=trip[1], hl=pick([1,2,3]), t2=hl*T2, At=A0/Math.pow(2,hl), coef2=At/T2;
  var key2="\\( "+coef2+" \\ln 2 \\)";
  var ds2=["\\( "+coef2+" \\)","\\( "+(A0/T2)+" \\ln 2 \\)","\\( "+coef2+" \\ln "+T2+" \\)"];
  var sol2="Since \\( \\left( \\frac{1}{2} \\right)^{t/"+T2+"} = e^{-(\\ln 2) t / "+T2+"} \\), the derivative is \\( A'(t) = -A(t) \\cdot \\frac{\\ln 2}{"+T2+"} \\). At \\( t = "+t2+" \\), the sample has \\( A("+t2+") = "+A0+" \\cdot \\left( \\frac{1}{2} \\right)^{"+hl+"} = "+At+" \\) grams. \\[ \\begin{aligned} A'("+t2+") &= -"+At+" \\cdot \\frac{\\ln 2}{"+T2+"} \\\\ &= -"+coef2+" \\ln 2 \\end{aligned} \\] The negative sign shows the mass is dropping, and the exact rate at which it is decreasing is <b>\\( "+coef2+" \\ln 2 \\) grams per hour</b>.";
  return mcq("A radioactive sample has mass \\( A(t) = "+A0+" \\left( \\frac{1}{2} \\right)^{t/"+T2+"} \\) grams after \\( t \\) hours. The exact rate at which the mass is decreasing, in grams per hour, at \\( t = "+t2+" \\) is",key2,ds2,sol2,{mode:2,A0:A0,T:T2,hl:hl});
});

E("u7-log-diff-compute",7,["3.45"],2,"gen",function(){
  var mode=pick([1,2]);
  if(mode===1){
    var m=pick([1,2,3,4]), n=pick([1,2,3]);
    var base=(m===1?"x":m+"x"), expn=(n===1?"x":n+"x");
    var fstr=(m===1?"x^{"+expn+"}":"\\left( "+base+" \\right)^{"+expn+"}");
    var baseIn=(m===1?"x":"\\left( "+base+" \\right)");
    var lead=(n>1?n+" \\cdot ":"");
    var key, ds, solBody;
    if(m===1&&n===1){
      key="\\( x^x \\left( \\ln x + 1 \\right) \\)";
      ds=["\\( x^x \\ln x \\)","\\( x \\cdot x^{x - 1} \\)","\\( \\ln x + 1 \\)"];
      solBody="\\( \\ln y = x \\ln x \\), and differentiating gives \\( \\frac{y'}{y} = \\ln x + 1 \\) by the product rule.";
    } else {
      key="\\( "+lead+fstr.replace("^{","^{")+" \\left( \\ln "+baseIn+" + 1 \\right) \\)";
      var d1="\\( "+lead+fstr+" \\left( \\ln "+baseIn+" \\right) \\)";
      var d2=(n>1)?("\\( "+fstr+" \\left( \\ln "+baseIn+" + 1 \\right) \\)"):("\\( "+fstr+" \\cdot \\frac{1}{x} \\)");
      var d3="\\( "+lead+fstr+" \\left( \\ln "+baseIn+" - 1 \\right) \\)";
      ds=[d1,d2,d3];
      solBody="\\( \\ln y = "+(n>1?n+"x \\ln "+baseIn:"x \\ln "+baseIn)+" \\), and differentiating gives \\( \\frac{y'}{y} = "+(n>1?n+" \\ln "+baseIn+" + "+n:"\\ln "+baseIn+" + 1")+" \\) by the product rule.";
    }
    var sol="Take the natural logarithm of both sides and differentiate. "+solBody+" Multiplying both sides by \\( y \\) gives the derivative. The derivative is <b>"+key+"</b>.";
    return mcq("Use logarithmic differentiation to find the derivative of \\( y = "+fstr+" \\).",key,ds,sol,{mode:1, shape:"mode-"+(1),m:m,n:n,x0:2});
  }
  var a=pick([2,3,4]), c=pick([1,2,3]), d=pick([1,2,3]), pt=pick([1,2]);
  var ans=(function(){var y=Math.pow(pt,a-1)*Math.pow(pt+c,d-1)*(a*(pt+c)+d*pt);return y;})();
  var yv=Math.pow(pt,a)*Math.pow(pt+c,d);
  var ratio=FR(a*(pt+c)+d*pt,""+(pt*(pt+c)));
  var fac=(d===1?"\\left( x + "+c+" \\right)":"\\left( x + "+c+" \\right)^{"+d+"}");
  var sol2="Take the natural logarithm of both sides, then differentiate. \\[ \\begin{aligned} \\ln y &= "+a+" \\ln x + "+d+" \\ln(x + "+c+") \\\\ \\frac{y'}{y} &= \\frac{"+a+"}{x} + \\frac{"+d+"}{x + "+c+"} \\end{aligned} \\] At \\( x = "+pt+" \\), \\( \\frac{y'}{y} = "+ratio+" \\) and \\( y = "+yv+" \\), so \\( y' = "+yv+" \\cdot "+ratio+" = "+ans+" \\). The value is <b>"+ans+"</b>.";
  return numq("Let \\( y = x^{"+a+"} "+fac+" \\). Use logarithmic differentiation to find \\( y'("+pt+") \\).",ans,0.011,sol2,{mode:2, shape:"mode-"+(2),a:a,c:c,d:d,pt:pt});
});

E("u7-hyperbolic-values",7,["3.46","3.47","3.48"],2,"gen",function(){
  if(Math.random()<0.65){
    var fn=pick(["sinh","cosh","tanh","sech","csch","coth"]);
    var n=pick([2,3,4,5,6,7,8]);
    function fracFor(f){switch(f){
      case "sinh": return [n*n-1,2*n];
      case "cosh": return [n*n+1,2*n];
      case "tanh": return [n*n-1,n*n+1];
      case "sech": return [2*n,n*n+1];
      case "csch": return [2*n,n*n-1];
      default: return [n*n+1,n*n-1];}}
    function fnTex(f){return (f==="sinh"||f==="cosh"||f==="tanh")?"\\"+f:"\\operatorname{"+f+"}";}
    var kf=fracFor(fn), key="\\( "+u7fracR(kf[0],kf[1])+" \\)";
    var sibs=shuffle(["sinh","cosh","tanh","sech","csch","coth"].filter(function(f){return f!==fn;}));
    var ds=[], usedV={}; usedV[kf[0]/kf[1]]=1;
    for(var i=0;i<sibs.length&&ds.length<3;i++){var sf=fracFor(sibs[i]);var v=sf[0]/sf[1];if(usedV[v])continue;usedV[v]=1;ds.push("\\( "+u7fracR(sf[0],sf[1])+" \\)");}
    var sol="Use the exponential definitions with \\( e^{\\ln "+n+"} = "+n+" \\) and \\( e^{-\\ln "+n+"} = \\frac{1}{"+n+"} \\). For \\( "+fnTex(fn)+"(\\ln "+n+") \\), substituting those values and simplifying the fraction gives \\( "+u7fracR(kf[0],kf[1])+" \\). The exact value is <b>\\( "+u7fracR(kf[0],kf[1])+" \\)</b>.";
    return mcq("What is the exact value of \\( "+fnTex(fn)+"(\\ln "+n+") \\)?",key,ds,sol,{mode:"val", shape:"mode-"+("val"),fn:fn,n:n});
  }
  var fn2=pick(["sinh","cosh","tanh"]), a=pick([2,3,4,5]), arg=a+"x";
  var key2, ds2;
  if(fn2==="sinh"){
    key2="\\( "+a+" \\cosh("+arg+") \\)";
    ds2=["\\( \\cosh("+arg+") \\)","\\( "+a+" \\sinh("+arg+") \\)","\\( "+a+" \\cosh(x) \\)"];
  } else if(fn2==="cosh"){
    key2="\\( "+a+" \\sinh("+arg+") \\)";
    ds2=["\\( \\sinh("+arg+") \\)","\\( "+a+" \\cosh("+arg+") \\)","\\( "+a+" \\sinh(x) \\)"];
  } else {
    key2="\\( "+a+" \\operatorname{sech}^2("+arg+") \\)";
    ds2=["\\( \\operatorname{sech}^2("+arg+") \\)","\\( -"+a+" \\operatorname{sech}^2("+arg+") \\)","\\( "+a+" \\operatorname{sech}^2(x) \\)"];
  }
  var sol2="The derivatives of the hyperbolic functions mirror the circular ones, with \\( \\sinh \\) and \\( \\cosh \\) trading places and \\( \\tanh \\) giving \\( \\operatorname{sech}^2 \\). The chain rule then multiplies by the derivative of the inside, which is \\( "+a+" \\). The derivative is <b>"+key2+"</b>.";
  return mcq("Find the derivative of \\( y = \\"+fn2+"("+arg+") \\).",key2,ds2,sol2,{mode:"der", shape:"mode-"+("der"),fn:fn2,a:a,x0:0.7});
});

E("u7-log-diff-error",7,["3.45"],3,"var",varset([
  function(){return mcq("A student differentiates \\( y = x^x \\) by logarithmic differentiation: \\[ \\ln y = x \\ln x \\] \\[ \\frac{y'}{y} = \\ln x \\] \\[ y' = x^x \\ln x \\] Which statement identifies the error in the student's work?",
    "The derivative of \\( x \\ln x \\) is \\( \\ln x + 1 \\) by the product rule, so the second line drops a term and the final answer is too small",
    ["The first line is wrong, because \\( \\ln(x^x) \\) cannot be simplified with the power law for logarithms at all",
     "The third line is wrong, because getting \\( y' \\) from \\( y'/y \\) requires dividing by \\( x^x \\), not multiplying by it, as the student did",
     "The method itself is wrong, because logarithmic differentiation only works when the base is a constant throughout"],
    "Taking logarithms is legitimate here, and so is the last step. The slip is in the middle line: \\( x \\ln x \\) is a product, and the product rule gives \\( \\ln x + x \\cdot \\frac{1}{x} = \\ln x + 1 \\). The correct derivative is \\( x^x (\\ln x + 1) \\). The error is <b>the dropped term in the derivative of \\( x \\ln x \\)</b>.",{});},
  function(){return mcq("A student differentiates \\( y = \\left( x^2 + 1 \\right)^x \\) by writing \\[ y' = x \\left( x^2 + 1 \\right)^{x - 1} \\cdot 2x \\] Which statement identifies the error in the student's work?",
    "The power rule applies only when the exponent is constant; here the exponent \\( x \\) varies, so logarithmic differentiation is needed",
    ["The chain rule factor is wrong, because the derivative of \\( x^2 + 1 \\) is \\( 2 \\), not \\( 2x \\), so the answer comes out too large",
     "The exponent in the answer should be \\( x + 1 \\) rather than \\( x - 1 \\) when the power rule is applied this way to the base",
     "The work is correct as written, because the base \\( x^2 + 1 \\) is a polynomial and polynomials follow the power rule in every such case"],
    "The formula \\( n u^{n - 1} u' \\) treats the exponent as a fixed number \\( n \\). In \\( \\left( x^2 + 1 \\right)^x \\) both the base and the exponent change with \\( x \\), so no single power rule or exponential rule applies; taking \\( \\ln y = x \\ln(x^2 + 1) \\) and differentiating is the correct route. The error is <b>using the power rule on a varying exponent</b>.",{});},
  function(){return mcq("A student differentiates \\( y = (2x)^{3x} \\) by logarithmic differentiation: \\[ \\ln y = 3x \\ln(2x) \\] \\[ \\frac{y'}{y} = 3 \\ln(2x) + 3x \\cdot \\frac{1}{2x} = 3 \\ln(2x) + \\frac{3}{2} \\] Which statement identifies the error in the student's work?",
    "The derivative of \\( \\ln(2x) \\) is \\( \\frac{1}{x} \\), not \\( \\frac{1}{2x} \\), so the last term should be \\( 3 \\), not \\( \\frac{3}{2} \\)",
    ["The first line is wrong, because \\( \\ln \\left( (2x)^{3x} \\right) \\) simplifies to \\( 3x \\ln 2 + \\ln x \\) instead",
     "The product rule was skipped: the derivative of \\( 3x \\ln(2x) \\) is just \\( 3 \\ln(2x) \\) with nothing added at all",
     "The arithmetic at the end is wrong, because \\( 3x \\cdot \\frac{1}{2x} \\) equals \\( \\frac{3}{4} \\), not \\( \\frac{3}{2} \\)"],
    "By the chain rule, \\( \\frac{d}{dx} \\ln(2x) = \\frac{2}{2x} = \\frac{1}{x} \\). So the product rule on \\( 3x \\ln(2x) \\) gives \\( 3 \\ln(2x) + 3x \\cdot \\frac{1}{x} = 3 \\ln(2x) + 3 \\). The error is <b>the derivative used for \\( \\ln(2x) \\)</b>.",{});},
  function(){return mcq("A student differentiates \\( y = x^2 (x + 1)^3 \\) by logarithmic differentiation: \\[ \\ln y = 2 \\ln x + 3 \\ln(x + 1) \\] \\[ \\frac{y'}{y} = \\frac{2}{x} + \\frac{3}{x + 1} \\] \\[ y' = \\frac{2}{x} + \\frac{3}{x + 1} \\] Which statement identifies the error in the student's work?",
    "The work is right until the last line: \\( y' \\) equals \\( y \\) times \\( y'/y \\), so the answer must be multiplied by \\( x^2 (x + 1)^3 \\)",
    ["The first line is wrong, because the logarithm of a product must be written as a product of logarithms, not kept as one logarithm of the whole product",
     "The second line is wrong, because the derivative of \\( 3 \\ln(x + 1) \\) is \\( \\frac{3}{x} \\), not \\( \\frac{3}{x + 1} \\) as written",
     "The last line is right, because \\( y \\) cancels when both sides of the equation are divided through by it in the end"],
    "Logarithmic differentiation produces \\( \\frac{y'}{y} \\), and the final step is always to multiply by \\( y \\) itself. Here that multiplication never happens, so the stated \\( y' \\) is really only \\( \\frac{y'}{y} \\). The error is <b>the missing multiplication by \\( y \\) in the last line</b>.",{});}
]));

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Interpreting f'(a) as an instantaneous rate is the taught meaning of the derivative value; the same three-way discrimination (value, total change, average rate) decides every variant.
E("u7-interpret-derivative",7,["3.43"],2,"var",varset([
  function(){return mcq("A town's population \\( t \\) years from now is modelled by \\( P(t) \\). Given that \\( P'(5) = 240 \\), interpret what this value says about the town's population.",
    "At \\( t = 5 \\), the population is increasing at a rate of 240 people per year",
    ["Over the first 5 years, the population increased by a total of 240 people altogether",
     "The average rate of growth over the first 5 years is 240 people per year",
     "At \\( t = 5 \\), the population of the town is exactly 240 people in total"],
    "A derivative is an instantaneous rate of change, measured at one moment, in units of people per year. It says nothing directly about the total change over the five years, the average rate, or the population size itself. The correct interpretation is <b>that at \\( t = 5 \\) the population is increasing at 240 people per year</b>.",{});},
  function(){return mcq("A drink cools so that its temperature \\( T(t) \\) after \\( t \\) minutes, in degrees Celsius, satisfies \\( T'(12) = -1.8 \\). Interpret what this value says about the drink's temperature.",
    "At the 12-minute mark, the temperature is dropping at a rate of 1.8 degrees Celsius per minute",
    ["At the 12-minute mark, the temperature of the drink is exactly \\( -1.8 \\) degrees Celsius at that moment",
     "During the first 12 minutes, the temperature dropped by a total of 1.8 degrees Celsius in all",
     "The average rate of cooling over the first 12 minutes is 1.8 degrees Celsius per minute"],
    "The negative sign shows the temperature is decreasing, and the size of the derivative gives the speed of that decrease at the single instant \\( t = 12 \\), in degrees per minute. It is not the temperature itself, nor a total or average over the interval. The correct interpretation is <b>that at 12 minutes the temperature is dropping at 1.8 degrees Celsius per minute</b>.",{});},
  function(){return mcq("The concentration of a medication in the blood is \\( C(t) \\) milligrams per litre, \\( t \\) hours after a dose. Given that \\( C'(3) = -0.4 \\), interpret what this value says about the concentration.",
    "Three hours after the dose, the concentration is decreasing at a rate of 0.4 milligrams per litre per hour",
    ["Three hours after the dose, the concentration has fallen by a total of 0.4 milligrams per litre",
     "The average rate of change of the concentration over the first 3 hours is 0.4 milligrams per litre per hour",
     "Three hours after the dose, the concentration in the blood is 0.4 milligrams per litre"],
    "As with any derivative, \\( C'(3) \\) is the instantaneous rate at \\( t = 3 \\): its sign says the concentration is falling, and its size gives the speed, with units of milligrams per litre per hour. The correct interpretation is <b>that at 3 hours the concentration is decreasing at 0.4 milligrams per litre per hour</b>.",{});},
  function(){return mcq("A bacteria colony is modelled by \\( N(t) = 500 e^{0.3t} \\), with \\( t \\) in hours, and \\( N'(0) = 150 \\). Interpret what this value says about the colony.",
    "At the start, the colony is growing at a rate of 150 bacteria per hour",
    ["At the start, the colony contains exactly 150 bacteria in total",
     "During the first hour, the colony grows by exactly 150 bacteria",
     "The average rate of growth during the first hour is 150 bacteria per hour"],
    "The value \\( N'(0) \\) is a rate at the single instant \\( t = 0 \\), in bacteria per hour. The size of the colony at the start is \\( N(0) = 500 \\), and the growth over the first hour is a total change, which the derivative alone does not give. The correct interpretation is <b>that the colony is initially growing at 150 bacteria per hour</b>.",{});}
]));

// Level 3 audit Nov 29, 2026: retagged 3 to 2. Each mode applies one hyperbolic identity (with a rigged Pythagorean triple) or the exponential definition, by the taught routine.
E("u7-hyperbolic-solve",7,["3.46"],2,"gen",function(){
  var tl=[[2,1],[3,1],[4,1],[5,1],[6,1],[7,1],[3,2],[4,3],[5,2],[5,3],[7,2],[7,3],[5,4],[7,4],[8,3],[9,2]];
  var pr=pick(tl), p=pr[0], q=pr[1], mode=ri(1,3);
  var F=[p*p-q*q,2*p*q], C=[p*p+q*q,2*p*q], Tv=[p*p-q*q,p*p+q*q];
  var lnArg=(q===1?""+p:"\\frac{"+p+"}{"+q+"}");
  if(mode===1){
    var key="\\( \\ln "+lnArg+" \\)";
    var d1arg=(q===1?"\\frac{1}{"+p+"}":"\\frac{"+q+"}{"+p+"}");
    var ds=["\\( \\ln "+d1arg+" \\)","\\( \\ln "+(p*p)+" \\)","\\( \\ln "+(p+q)+" \\)"];
    var twoF=u7fracR(p*p-q*q,p*q);
    var sol="Write \\( \\sinh x \\) with exponentials and multiply through by \\( 2e^x \\) to clear the negative power. \\[ \\begin{aligned} \\frac{e^x - e^{-x}}{2} &= "+u7fracR(F[0],F[1])+" \\\\ e^{2x} - "+twoF+" e^x - 1 &= 0 \\\\ e^x &= "+u7fracR(F[0],F[1])+" + \\sqrt{\\left( "+u7fracR(F[0],F[1])+" \\right)^2 + 1} = "+u7fracR(F[0],F[1])+" + "+u7fracR(C[0],C[1])+" = "+lnArg+" \\end{aligned} \\] The other root is negative and \\( e^x \\) is always positive, so it is rejected. Taking logarithms gives \\( x = \\ln "+lnArg+" \\). The solution is <b>\\( \\ln "+lnArg+" \\)</b>.";
    return mcq("Solve the equation \\( \\sinh x = "+u7fracR(F[0],F[1])+" \\) for \\( x \\).",key,ds,sol,{mode:1, shape:"hs-"+((1)===1?"solve":"identity"),p:p,q:q});
  }
  if(mode===2){
    var pos=Math.random()<0.5, sgn=pos?1:-1;
    var key2="\\( "+u7fracR(sgn*F[0],F[1])+" \\)";
    var ds2=["\\( "+u7fracR(-sgn*F[0],F[1])+" \\)","\\( "+u7fracR(Tv[0],Tv[1])+" \\)","\\( "+u7fracR(C[0],C[1])+" \\)"];
    var sol2="Use the identity \\( \\cosh^2 x - \\sinh^2 x = 1 \\). Then \\( \\sinh^2 x = \\cosh^2 x - 1 = \\left( "+u7fracR(C[0],C[1])+" \\right)^2 - 1 = \\left( "+u7fracR(F[0],F[1])+" \\right)^2 \\), so \\( \\sinh x = \\pm "+u7fracR(F[0],F[1])+" \\). Since \\( x "+(pos?">":"<")+" 0 \\) and \\( \\sinh \\) has the same sign as its input, the "+(pos?"positive":"negative")+" value is the one that fits. The value is <b>\\( "+u7fracR(sgn*F[0],F[1])+" \\)</b>.";
    return mcq("If \\( \\cosh x = "+u7fracR(C[0],C[1])+" \\) and \\( x "+(pos?">":"<")+" 0 \\), what is the exact value of \\( \\sinh x \\)?",key2,ds2,sol2,{mode:2, shape:"hs-"+((2)===1?"solve":"identity"),p:p,q:q,sgn:sgn});
  }
  var key3="\\( "+u7fracR(C[0],C[1])+" \\)";
  var ds3=["\\( "+u7fracR(F[0],F[1])+" \\)","\\( "+u7fracR(C[0],F[0])+" \\)","\\( "+u7fracR(2*p*q,C[0])+" \\)"];
  var sol3="Use \\( \\operatorname{sech}^2 x = 1 - \\tanh^2 x \\), the reciprocal form of the main identity. Then \\( \\cosh^2 x = \\frac{1}{1 - \\tanh^2 x} = \\frac{1}{1 - \\left( "+u7fracR(Tv[0],Tv[1])+" \\right)^2} = \\left( "+u7fracR(C[0],C[1])+" \\right)^2 \\). Since \\( \\cosh x \\) is always positive, the positive root is taken. The value is <b>\\( "+u7fracR(C[0],C[1])+" \\)</b>.";
  return mcq("If \\( \\tanh x = "+u7fracR(Tv[0],Tv[1])+" \\), what is the exact value of \\( \\cosh x \\)?",key3,ds3,sol3,{mode:3, shape:"hs-"+((3)===1?"solve":"identity"),p:p,q:q});
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 7 on indicator 3.48, which carries only one written entry, and one selected-response entry on indicator 3.47, which carries only one entry in total. SME-flagged for the specialist pass. */
E("u7-wcr-hyperbolic-derivative-point",7,["3.48"],2,"gen",function(){
  var fam=pick(["sinh","cosh"]), a=ri(2,5), c=ri(2,4), n=ri(2,9);
  var isSinh=(fam==="sinh");
  var derFn=isSinh?"cosh":"sinh";
  var num=isSinh?(n*n+1):(n*n-1);
  var den=2*n;
  var ansNum=c*a*num, ansDen=den;
  var ans=ansNum/ansDen;
  var exact=u7fracR(ansNum,ansDen);
  var valAt=u7fracR(num,den);
  var fS=c+" \\"+fam+"("+a+"x)";
  var x0="\\frac{\\ln "+n+"}{"+a+"}";
  var sol="Differentiate with the chain rule, then use the exponential definition of the hyperbolic function at the point, where \\(e^{\\ln "+n+"} = "+n+"\\) and \\(e^{-\\ln "+n+"} = \\frac{1}{"+n+"}\\), so \\(\\"+derFn+"(\\ln "+n+") = "+valAt+"\\): \\[ \\begin{aligned} f'(x) &= "+(c*a)+" \\"+derFn+"("+a+"x) \\\\ f'\\left("+x0+"\\right) &= "+(c*a)+" \\"+derFn+"\\left(\\ln "+n+"\\right) \\\\ &= "+(c*a)+" \\times "+valAt+" = "+exact+" \\end{aligned} \\] The value, to two decimal places, is <b>"+fmt(ans)+"</b>.";
  return numq("Let \\(f(x) = "+fS+"\\). Find \\(f'\\left("+x0+"\\right)\\). Give your answer to two decimal places.",ans,0.011,sol,{fam:fam,a:a,c:c,n:n});
});
E("u7-add-hyperbolic-definition",7,["3.47"],2,"gen",function(){
  var v=pick(["x","t","u"]), a=ri(2,9);
  var arg=a+v;
  function fr(nn,dd){return "\\frac{"+nn+"}{"+dd+"}";}
  var exprs={
    tanh:fr("\\sinh("+arg+")","\\cosh("+arg+")"),
    coth:fr("\\cosh("+arg+")","\\sinh("+arg+")"),
    sech:fr("1","\\cosh("+arg+")"),
    csch:fr("1","\\sinh("+arg+")")
  };
  var names={tanh:"\\tanh",coth:"\\operatorname{coth}",sech:"\\operatorname{sech}",csch:"\\operatorname{csch}"};
  var fn=pick(["tanh","coth","sech","csch"]);
  var key="\\( "+exprs[fn]+" \\)";
  var ds=["tanh","coth","sech","csch"].filter(function(z){return z!==fn;}).map(function(z){return "\\( "+exprs[z]+" \\)";});
  var sol="The remaining hyperbolic functions are defined from \\(\\sinh\\) and \\(\\cosh\\) by ratios and reciprocals: \\[ \\begin{aligned} "+names[fn]+"("+arg+") &= "+exprs[fn]+" \\end{aligned} \\] The expression is <b>"+key+"</b>.";
  return mcq("By definition, in terms of \\(\\sinh\\) and \\(\\cosh\\), the value of \\("+names[fn]+"("+arg+")\\) is",key,ds,sol,{fn:fn,a:a,v:v});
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
E("cpt-c-deriv-log-diff",7,["3.45"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\left(\\cos(3x^2)\\right)^{\\ln x}\\)",
    "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
    ["\\(\\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
     "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) + 6x^2 \\ln x \\tan(3x^2)}{x}\\)",
     "\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\cot(3x^2)}{x}\\)"],
    "Use logarithmic differentiation. Taking the natural logarithm of both sides: \\(\\ln y = \\ln x \\cdot \\ln\\left(\\cos(3x^2)\\right)\\). Differentiating, with the product rule on the right: \\[ \\frac{y'}{y} = \\frac{1}{x} \\ln\\left(\\cos(3x^2)\\right) + \\ln x \\cdot \\frac{-\\sin(3x^2)}{\\cos(3x^2)} \\cdot 6x = \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x} \\] Multiplying by \\(y\\) gives <b>\\(\\left(\\cos(3x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\cos(3x^2)\\right) - 6x^2 \\ln x \\tan(3x^2)}{x}\\)</b>.",
    {src:"CPT-C Q2E"});}
]));
E("cpt-s-deriv-log-diff",7,["3.45"],2,"var",varset([
  function(){return mcq("Compute the derivative of \\(y\\) with respect to \\(x\\): \\(y = \\left(\\sin(5x^2)\\right)^{\\ln x}\\)",
    "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
    ["\\(\\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
     "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) - 10x^2 \\ln x \\cot(5x^2)}{x}\\)",
     "\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\tan(5x^2)}{x}\\)"],
    "Use logarithmic differentiation. Taking the natural logarithm of both sides: \\(\\ln y = \\ln x \\cdot \\ln\\left(\\sin(5x^2)\\right)\\). Differentiating, with the product rule on the right: \\[ \\frac{y'}{y} = \\frac{1}{x} \\ln\\left(\\sin(5x^2)\\right) + \\ln x \\cdot \\frac{\\cos(5x^2)}{\\sin(5x^2)} \\cdot 10x = \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x} \\] Multiplying by \\(y\\) gives <b>\\(\\left(\\sin(5x^2)\\right)^{\\ln x} \\cdot \\frac{\\ln\\left(\\sin(5x^2)\\right) + 10x^2 \\ln x \\cot(5x^2)}{x}\\)</b>.",
    {src:"CPT-S P9"});}
]));
/* CPT flag for this file's placement test entries (Nov 27, 2026). */
BANK.forEach(function(e){if(["cpt-c-deriv-log-diff","cpt-s-deriv-log-diff"].indexOf(e.id)>=0)e.cpt=true;});
