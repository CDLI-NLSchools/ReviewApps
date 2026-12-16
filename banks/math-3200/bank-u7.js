// Math 3200 Unit 7 Exponential Functions question bank
// CRMARKS: u7-common-base-linear=2
// CRMARKS: u7-common-base-radical=2
// CRMARKS: u7-compare-models=3
// CRMARKS: u7-compound-amount=2
// CRMARKS: u7-compound-setup=1
// CRMARKS: u7-graph-point-value-cr=3
// CRMARKS: u7-growth-decay-amount=1
// CRMARKS: u7-growth-decay-time=2
// CRMARKS: u7-model-equation=2
// CRMARKS: u7-sketch-key-points=1
// CRMARKS: u7-solve-nocommon-base=2
// CRMARKS: u7-traits-match-cr=2
// CRMARKS: u7-transformed-graph=2
// CRMARKS: u7-wcr-log-time=4
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-identify-growth-decay=2
// CRMARKS: u7-characteristics=2
// BIMODAL: u7-transformed-graph=b
// BIMODAL: u7-traits-match-cr=b
// BIMODAL: u7-solve-nocommon-base=a
// BIMODAL: u7-compare-models=a
// BIMODAL: u7-common-base-radical=a
// BIMODAL: u7-common-base-linear=a
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-identify-growth-decay=b
// BIMODAL: u7-characteristics=b
/* ================= Unit 7: Exponential Functions ================= */
/* ================= Unit 7: Exponential Functions ================= */
/* Helpers are prefixed u7. Every LaTeX fragment built by a helper is only
   ever placed inside \(...\) or \[...\] delimiters (leak rule). */

function u7gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u7red(p,q){if(q<0){p=-p;q=-q;}var g=u7gcd(p,q);return [p/g,q/g];}
function u7rat(p,q){var r=u7red(p,q);if(r[1]===1)return ""+r[0];
  return (r[0]<0?"-":"")+"\\frac{"+Math.abs(r[0])+"}{"+r[1]+"}";}
function u7dec(x){return fmt(x,4);} /* decimal string, up to 4 dp, zeros trimmed */
function u7sgn(n){return (n>=0?" + ":" - ")+Math.abs(n);} /* signed term for display inside math */
function u7expLin(a,b){ /* "2x - 3", "x + 4", "3x", "-x + 1" for a*x + b */
  var s=(a===1?"":(a===-1?"-":""+a))+"x";
  if(b>0)s+=" + "+b;else if(b<0)s+=" - "+Math.abs(b);
  return s;}
function u7baseStr(c){ /* c is a [p,q] base pair */
  if(c[1]===1)return ""+c[0];
  return "\\left(\\frac{"+c[0]+"}{"+c[1]+"}\\right)";}
function u7money(n){var s=fmtF(n,2),parts=s.split("."),ip=parts[0],out="";
  var neg=ip.charAt(0)==="-";if(neg)ip=ip.slice(1);
  while(ip.length>3){out=","+ip.slice(-3)+out;ip=ip.slice(0,-3);}
  return (neg?"-":"")+"$"+ip+out+"."+parts[1];}
function u7pick3(correct,cands){ /* 3 distractor strings, all distinct from correct and each other */
  var seen={},out=[];seen[correct]=1;
  for(var i=0;i<cands.length&&out.length<3;i++){var v=String(cands[i]);
    if(!seen[v]){seen[v]=1;out.push(v);}}
  return out.length===3?out:null;}
function u7ratOpts(p,q,candPairs){ /* distractor builder for a rational correct answer p/q; returns options wrapped in \(...\) */
  var corr=u7rat(p,q),cands=candPairs.map(function(pr){return u7rat(pr[0],pr[1]);});
  var d=u7pick3(corr,cands);
  if(!d){var r=u7red(p,q),fb=[[r[0]+r[1],r[1]],[r[0]-r[1],r[1]],[r[0]+2*r[1],r[1]],[r[0]-2*r[1],r[1]],[-r[0],r[1]],[r[0]+3*r[1],r[1]]];
    d=u7pick3(corr,fb.map(function(pr){return u7rat(pr[0],pr[1]);}));}
  return d.map(function(s){return "\\("+s+"\\)";});}
function u7expStr(a,base,exp,k){ /* content of y = a * base^{exp} + k, no delimiters */
  var s=(a===1?"":(a===-1?"-":""+a))+u7baseStr(base)+"^{"+exp+"}";
  if(k>0)s+=" + "+k;else if(k<0)s+=" - "+Math.abs(k);
  return s;}

// LEVELBASIS: u7-common-base-linear=taught procedure, multi-step
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u7-growth-decay-amount
// CONTEXT: u7-growth-decay-time
// CONTEXT: u7-model-equation
// CONTEXT: u7-compound-amount
// CONTEXT: u7-compare-models
// CONTEXT: u7-model-from-data
// CONTEXT: u7-wcr-log-time
// CONTEXT: u7-compound-setup
E("u7-common-base-linear",7,["4.27"],2,"gen",function(){
  var fam=pick(["num","num","pow","pow","frac","coef"]);
  if(fam==="num"){
    var B,a,x0,b,m,tries=0;
    do{B=pick([2,3,5,7]);a=pick([1,2,3]);x0=ri(-3,4);b=ri(-4,4);m=a*x0+b;tries++;}
    while(tries<300&&(m>8||m<-3||(B===7&&m>4)||(B===5&&m>5)||(B===3&&m>6)));
    var rhs=m>=0?(""+Math.pow(B,m)):("\\frac{1}{"+Math.pow(B,-m)+"}");
    var eq="\\("+B+"^{"+u7expLin(a,b)+"} = "+rhs+"\\)";
    var dis=u7ratOpts(x0,1,[[m+b,a],[b-m,a],[-x0,1],[m-b,1]]);
    return mcq("Solve the equation "+eq+".",
      "\\("+u7rat(x0,1)+"\\)",dis,
      "Write the right side as a power of \\("+B+"\\): \\("+rhs+" = "+B+"^{"+m+"}\\). Since the bases are equal, the exponents are equal:"+
      "\\[ \\begin{aligned} "+u7expLin(a,b)+" &= "+m+" \\\\ "+u7expLin(a,0)+" &= "+(m-b)+" \\\\ x &= "+u7rat(x0,1)+" \\end{aligned} \\]",
      {fam:fam,B:B,a:a,b:b,m:m});
  }
  if(fam==="pow"){
    var pairs=[[2,2,4],[2,3,8],[2,4,16],[3,2,9],[5,2,25],[2,5,32],[3,3,27],[10,2,100],[5,3,125],[3,4,81]];
    var pr,a2,d,e,x02,b2,tries2=0;
    do{pr=pick(pairs);d=pick([1,2]);a2=pick([1,2,3,4]);e=ri(-3,3);x02=ri(-3,3);
      b2=pr[1]*(d*x02+e)-a2*x02;tries2++;}
    while(tries2<300&&(a2===pr[1]*d||Math.abs(b2)>20));
    var Bc=pr[2],c=pr[1],B2=pr[0],cd=c*d,ce=c*e;
    var eq2="\\("+Bc+"^{"+u7expLin(d,e)+"} = "+B2+"^{"+u7expLin(a2,b2)+"}\\)";
    var dis2=u7ratOpts(x02,1,[[e-b2,a2-d],[-x02,1],[b2-ce,cd+a2]]);
    return mcq("Solve the equation "+eq2+".",
      "\\("+u7rat(x02,1)+"\\)",dis2,
      "Write \\("+Bc+"\\) as a power of \\("+B2+"\\): \\("+Bc+" = "+B2+"^{"+c+"}\\), so the left side becomes \\(\\left("+B2+"^{"+c+"}\\right)^{"+u7expLin(d,e)+"} = "+B2+"^{"+u7expLin(cd,ce)+"}\\). Equate the exponents:"+
      "\\[ \\begin{aligned} "+u7expLin(cd,ce)+" &= "+u7expLin(a2,b2)+" \\\\ "+u7expLin(cd-a2,0)+" &= "+(b2-ce)+" \\\\ x &= "+u7rat(x02,1)+" \\end{aligned} \\]",
      {fam:fam,B:B2,c:c,d:d,e:e,a:a2,b:b2});
  }
  if(fam==="frac"){
    var B3=pick([2,3,5]),a3=pick([1,2]),c3=pick([1,2]),x03=ri(-2,3),b3=ri(-3,3);
    var d3=-(a3*x03+b3)-c3*x03;
    var eq3="\\(\\left(\\frac{1}{"+B3+"}\\right)^{"+u7expLin(a3,b3)+"} = "+B3+"^{"+u7expLin(c3,d3)+"}\\)";
    var dis3=u7ratOpts(x03,1,[[d3-b3,a3-c3],[-x03,1],[b3-d3,a3+c3]]);
    return mcq("Solve the equation "+eq3+".",
      "\\("+u7rat(x03,1)+"\\)",dis3,
      "Write the fraction as a power of \\("+B3+"\\): \\(\\frac{1}{"+B3+"} = "+B3+"^{-1}\\), so the left side is \\("+B3+"^{-("+u7expLin(a3,b3)+")}\\). Equate the exponents:"+
      "\\[ \\begin{aligned} -("+u7expLin(a3,b3)+") &= "+u7expLin(c3,d3)+" \\\\ "+u7expLin(-a3,-b3)+" &= "+u7expLin(c3,d3)+" \\\\ x &= "+u7rat(x03,1)+" \\end{aligned} \\]",
      {fam:fam,B:B3,a:a3,b:b3,c:c3,d:d3});
  }
  var B4=pick([2,3,5]),a4=pick([1,2]),x04=pick([1,2,3]),k4=ri(2,9);
  var m4=a4*x04,M4=k4*Math.pow(B4,m4);
  var eq4="\\("+k4+" \\cdot "+B4+"^{"+(a4===1?"x":a4+"x")+"} = "+M4+"\\)";
  var dis4=u7ratOpts(x04,1,[[m4,1],[-x04,1],[m4+k4,a4]]);
  return mcq("Solve the equation "+eq4+".",
    "\\("+u7rat(x04,1)+"\\)",dis4,
    "First isolate the power by dividing both sides by \\("+k4+"\\):"+
    "\\[ \\begin{aligned} "+k4+" \\cdot "+B4+"^{"+(a4===1?"x":a4+"x")+"} &= "+M4+" \\\\ "+B4+"^{"+(a4===1?"x":a4+"x")+"} &= "+Math.pow(B4,m4)+" = "+B4+"^{"+m4+"} \\\\ "+(a4===1?"x":a4+"x")+" &= "+m4+" \\\\ x &= "+u7rat(x04,1)+" \\end{aligned} \\]",
    {fam:fam,B:B4,a:a4,k:k4,m:m4});
});

// LEVELBASIS: u7-common-base-radical=taught procedure, multi-step
E("u7-common-base-radical",7,["4.27"],2,"gen",function(){
  var fam=pick(["sqrt","sqrt","rootfrac","cbrt"]);
  if(fam==="sqrt"||fam==="rootfrac"){
    var B=pick([2,3,5,7]),a,c,d,x0p,x0q,b,tries=0;
    do{a=pick([1,2,3]);c=pick([0,1,2]);d=ri(-2,3);
      var cand=[[ri(-2,4),1],[pick([-3,-1,1,3,5]),2]];
      var cc=pick(cand);x0p=cc[0];x0q=cc[1];
      b=2*(c*(x0p/x0q)+d)-a*(x0p/x0q);tries++;}
    while(tries<300&&(Math.abs(b-Math.round(b))>1e-9||Math.abs(b)>16||a===2*c));
    b=Math.round(b);
    var xs=u7rat(x0p,x0q);
    var dis=u7ratOpts(x0p,x0q,[[d-b,a-c],[2*x0p,x0q],[x0p,2*x0q],[-x0p,x0q]]);
    if(fam==="sqrt"){
      var eq="\\(\\left(\\sqrt{"+B+"}\\right)^{"+u7expLin(a,b)+"} = "+B+"^{"+u7expLin(c,d)+"}\\)";
      return mcq("Solve the equation "+eq+".",
        "\\("+xs+"\\)",dis,
        "Write the radical as a rational exponent: \\(\\sqrt{"+B+"} = "+B+"^{\\frac{1}{2}}\\), so the left side is \\("+B+"^{\\frac{"+u7expLin(a,b)+"}{2}}\\). Equate the exponents and solve:"+
        "\\[ \\begin{aligned} \\frac{"+u7expLin(a,b)+"}{2} &= "+u7expLin(c,d)+" \\\\ "+u7expLin(a,b)+" &= "+u7expLin(2*c,2*d)+" \\\\ x &= "+xs+" \\end{aligned} \\]",
        {fam:fam,B:B,a:a,b:b,c:c,d:d});
    }
    var eq2="\\(\\sqrt{"+B+"^{"+u7expLin(a,b)+"}} = "+B+"^{"+u7expLin(c,d)+"}\\)";
    return mcq("Solve the equation "+eq2+".",
      "\\("+xs+"\\)",dis,
      "The square root divides the exponent by \\(2\\): \\(\\sqrt{"+B+"^{"+u7expLin(a,b)+"}} = "+B+"^{\\frac{"+u7expLin(a,b)+"}{2}}\\). Equate the exponents and solve:"+
      "\\[ \\begin{aligned} \\frac{"+u7expLin(a,b)+"}{2} &= "+u7expLin(c,d)+" \\\\ "+u7expLin(a,b)+" &= "+u7expLin(2*c,2*d)+" \\\\ x &= "+xs+" \\end{aligned} \\]",
      {fam:fam,B:B,a:a,b:b,c:c,d:d});
  }
  var B3=pick([2,3,5]),a3,c3,d3,xp,xq,b3,tries3=0;
  do{a3=pick([1,2,3,6]);c3=pick([0,1,2]);d3=ri(-2,2);
    var cand3=[[ri(-2,3),1],[pick([-2,-1,1,2,4,5]),3],[pick([-3,-1,1,3]),2]];
    var cc3=pick(cand3);xp=cc3[0];xq=cc3[1];
    b3=3*(c3*(xp/xq)+d3)-a3*(xp/xq);tries3++;}
  while(tries3<300&&(Math.abs(b3-Math.round(b3))>1e-9||Math.abs(b3)>18||a3===3*c3));
  b3=Math.round(b3);
  var xs3=u7rat(xp,xq);
  var dis3=u7ratOpts(xp,xq,[[d3-b3,a3-c3],[3*xp,xq],[xp,3*xq],[-xp,xq]]);
  var eq3="\\(\\left(\\sqrt[3]{"+B3+"}\\right)^{"+u7expLin(a3,b3)+"} = "+B3+"^{"+u7expLin(c3,d3)+"}\\)";
  return mcq("Solve the equation "+eq3+".",
    "\\("+xs3+"\\)",dis3,
    "Write the cube root as a rational exponent: \\(\\sqrt[3]{"+B3+"} = "+B3+"^{\\frac{1}{3}}\\), so the left side is \\("+B3+"^{\\frac{"+u7expLin(a3,b3)+"}{3}}\\). Equate the exponents and solve:"+
    "\\[ \\begin{aligned} \\frac{"+u7expLin(a3,b3)+"}{3} &= "+u7expLin(c3,d3)+" \\\\ "+u7expLin(a3,b3)+" &= "+u7expLin(3*c3,3*d3)+" \\\\ x &= "+xs3+" \\end{aligned} \\]",
    {fam:fam,B:B3,a:a3,b:b3,c:c3,d:d3});
});

// LEVELBASIS: u7-solve-nocommon-base=taught procedure, multi-step
E("u7-solve-nocommon-base",7,["4.28"],2,"gen",function(){
  var fam=pick(["logs","logs","logs","logsAsm","bracket"]);
  if(fam==="logs"){
    var a,b,x,tries=0,la,lb,xr;
    do{a=pick([2,3,4,5,6,7,8,9,11,12,15]);
      b=pick([5,6,7,10,11,13,15,20,25,30,40,50,60,70,90,110,150,200]);
      la=Math.round(Math.log10(a)*10000)/10000;lb=Math.round(Math.log10(b)*10000)/10000;
      x=lb/la;xr=Math.round(x*100)/100;tries++;}
    while(tries<300&&(b===a||Math.abs(x-Math.round(x))<0.06||Math.abs(x*2-Math.round(x*2))<0.04||Math.abs(x*3-Math.round(x*3))<0.04||Math.abs(x*100-Math.round(x*100))<0.12));
    var inv=fmtF(Math.round((la/lb)*100)/100,2);
    var dis=u7pick3(fmtF(xr,2),[inv,fmtF(xr+1,2),fmtF(xr-1,2),fmtF(xr+0.5,2),fmtF(xr-0.5,2),fmtF(xr+2,2)]);
    return mcq("Given \\(\\log "+a+" \\approx "+fmtF(la,4)+"\\) and \\(\\log "+b+" \\approx "+fmtF(lb,4)+"\\), determine the solution of the equation \\("+a+"^{x} = "+b+"\\), correct to two decimal places.",
      fmtF(xr,2),dis,
      "Take the logarithm of both sides and use the power law:"+
      "\\[ \\begin{aligned} "+a+"^{x} &= "+b+" \\\\ x \\log "+a+" &= \\log "+b+" \\\\ x &= \\frac{\\log "+b+"}{\\log "+a+"} \\\\ x &\\approx \\frac{"+fmtF(lb,4)+"}{"+fmtF(la,4)+"} \\\\ x &\\approx "+fmtF(xr,2)+" \\end{aligned} \\]"+
      "The bases \\("+a+"\\) and \\("+b+"\\) are not powers of one another, so logarithms are needed here rather than a common base.",
      {fam:fam,a:a,b:b});
  }
  if(fam==="logsAsm"){
    var table={6:[1,1,0],12:[2,1,0],18:[1,2,0],24:[3,1,0],30:[1,1,1],36:[2,2,0],60:[2,1,1],90:[1,2,1],120:[3,1,1],300:[0,1,2]};
    var keys=Object.keys(table);
    var b2=Number(pick(keys)),ij=table[b2],a2=pick([2,3,5,7]);
    var la2=Math.log10(a2),lbAsm=ij[0]*0.3010+ij[1]*0.4771+ij[2];
    var x2=lbAsm/la2,xr2=Math.round(x2*100)/100;
    var parts=[];if(ij[0])parts.push(ij[0]===1?"\\log 2":ij[0]+" \\log 2");if(ij[1])parts.push(ij[1]===1?"\\log 3":ij[1]+" \\log 3");if(ij[2])parts.push(""+ij[2]);
    var inv2=fmtF(Math.round((la2/lbAsm)*100)/100,2);
    var dis2=u7pick3(fmtF(xr2,2),[inv2,fmtF(xr2+1,2),fmtF(xr2-1,2),fmtF(xr2+0.5,2),fmtF(xr2-0.5,2),fmtF(xr2+2,2)]);
    return mcq("Given \\(\\log 2 \\approx 0.3010\\) and \\(\\log 3 \\approx 0.4771\\), determine the solution of the equation \\("+a2+"^{x} = "+b2+"\\), correct to two decimal places.",
      fmtF(xr2,2),dis2,
      "First build \\(\\log "+b2+"\\) from the given values: \\(\\log "+b2+" = "+parts.join(" + ")+" \\approx "+fmt(x2*la2,4)+"\\). Then take logarithms of both sides:"+
      "\\[ \\begin{aligned} "+a2+"^{x} &= "+b2+" \\\\ x &= \\frac{\\log "+b2+"}{\\log "+a2+"} \\\\ x &\\approx \\frac{"+fmt(lbAsm,4)+"}{"+fmt(la2,4)+"} \\\\ x &\\approx "+fmtF(xr2,2)+" \\end{aligned} \\]",
      {fam:fam,a:a2,b:b2});
  }
  var a3=pick([2,3,5,7]),m3=ri(1,5),lo=Math.pow(a3,m3),hi=Math.pow(a3,m3+1);
  var T=ri(lo+1,hi-1);
  var corr="between "+m3+" and "+(m3+1);
  var dis3=u7pick3(corr,["between "+(m3+1)+" and "+(m3+2),"between "+Math.max(0,m3-1)+" and "+m3,"between "+m3+" and "+(m3+2),"between "+(m3+2)+" and "+(m3+3)]);
  return mcq("The solution of the equation \\("+a3+"^{x} = "+T+"\\) lies in which interval?",
    corr,dis3,
    "Compare \\("+T+"\\) with consecutive powers of \\("+a3+"\\): \\("+a3+"^{"+m3+"} = "+lo+"\\) and \\("+a3+"^{"+(m3+1)+"} = "+hi+"\\). Since \\("+lo+" < "+T+" < "+hi+"\\), the exponent satisfies \\("+m3+" < x < "+(m3+1)+"\\), so the solution is <b>"+corr+"</b>.",
    {fam:fam,a:a3,m:m3,T:T});
});

// LEVELBASIS: u7-growth-decay-amount=one cued step
E("u7-growth-decay-amount",7,["4.29"],1,"gen",function(){
  var fam=pick(["half","half","double","pct"]);
  if(fam==="half"){
    var ctx=pick([
      {n:"A sample of a radioactive isotope",u:"mg",tu:"years",hs:[2,3,4,5,6,8,10,12,15,20]},
      {n:"A dose of medication in a patient's bloodstream",u:"mg",tu:"hours",hs:[2,3,4,5,6,8,10,12]},
      {n:"A sample of carbon-14 in an old wooden artifact",u:"g",tu:"years",hs:[5730]},
      {n:"A quantity of a short-lived tracer dye",u:"mL",tu:"hours",hs:[1,2,3,4,5,6]}]);
    var base=pick([6,9,12,15,20,24,30,40,60,80,120]),j=ri(1,5),h=pick(ctx.hs);
    var A0=base*Math.pow(2,j),t=j*h;
    var tu=ctx.tu;
    return numq(ctx.n+" has a half-life of "+h+" "+tu+". A sample starts with "+A0+" "+ctx.u+". How much remains after "+t+" "+tu+"? Give the answer in "+ctx.u+".",
      base,0.1,
      "Use the half-life model with \\(t = "+t+"\\) and \\(h = "+h+"\\), so the sample passes through \\("+j+"\\) half-lives:"+
      "\\[ \\begin{aligned} A(t) &= A_0 \\left(\\frac{1}{2}\\right)^{t/h} \\\\ A("+t+") &= "+A0+" \\left(\\frac{1}{2}\\right)^{"+t+"/"+h+"} \\\\ &= "+A0+" \\left(\\frac{1}{2}\\right)^{"+j+"} \\\\ &= "+base+" \\text{ "+ctx.u+"} \\end{aligned} \\]",
      {fam:fam,A0:A0,h:h,j:j});
  }
  if(fam==="double"){
    var ctx2=pick([
      {n:"A bacteria culture",u:"bacteria",v:"has"},
      {n:"A yeast culture",u:"cells",v:"has"},
      {n:"An algae population in a tank",u:"organisms",v:"has"}]);
    var N0=pick([30,40,50,60,80,120,150,200,250,300]),j2=ri(2,5),p=pick([1,2,3,4,6]);
    var ans=N0*Math.pow(2,j2),t2=j2*p;
    return numq(ctx2.n+" starts with "+N0+" "+ctx2.u+" and doubles every "+p+" hours. How many "+ctx2.u+" are there after "+t2+" hours?",
      ans,Math.max(1,ans*0.005),
      "The population doubles \\("+j2+"\\) times in \\("+t2+"\\) hours:"+
      "\\[ \\begin{aligned} N(t) &= N_0 (2)^{t/"+p+"} \\\\ N("+t2+") &= "+N0+" (2)^{"+j2+"} \\\\ &= "+ans+" \\end{aligned} \\]",
      {fam:fam,N0:N0,p:p,j:j2});
  }
  var grow=pick([true,false]);
  var ctx3=grow?pick([
      {fs:[[1.01,2],[1.01,3],[1.02,2],[1.02,3],[1.03,2],[1.03,3],[1.04,2],[1.04,3]],a0s:[800,1000,1200,2000,2500,3000,4000,5000],
       s:function(pct){return "A town's population grows by "+pct+"% each year. The town starts with ";},u:"people",ask:"What is the population after "},
      {fs:[[1.05,2],[1.05,3],[1.06,2],[1.08,2],[1.08,3],[1.1,2],[1.1,3],[1.12,2],[1.12,3]],a0s:[400,500,600,800,1000,1200,1500,2000,2500],
       s:function(pct){return "The value of a vintage guitar increases by "+pct+"% each year. It is first valued at $";},u:"",ask:"What is it worth after ",money:true},
      {fs:[[1.1,2],[1.1,3],[1.15,2],[1.2,2],[1.2,3],[1.25,2],[1.3,2],[1.3,3],[1.4,2],[1.4,3]],a0s:[800,1000,1200,1500,2000,2500,3000,4000],
       s:function(pct){return "A colony of honeybees grows by "+pct+"% each year. The colony starts with ";},u:"bees",ask:"How many bees are there after "}])
    :pick([
      {fs:[[0.9,2],[0.9,3],[0.85,2],[0.85,3],[0.8,2],[0.8,3],[0.75,2],[0.75,3]],a0s:[400,500,600,800,1000,1200,1500,2000],
       s:function(pct){return "The resale value of a laptop decreases by "+pct+"% each year. It is bought for $";},u:"",ask:"What is it worth after ",money:true},
      {fs:[[0.85,2],[0.85,3],[0.8,2],[0.8,3],[0.75,2],[0.7,2],[0.7,3]],a0s:[2000,2500,3000,4000,5000,6000,8000,10000,12000],
       s:function(pct){return "The value of a used car decreases by "+pct+"% each year. It is first valued at $";},u:"",ask:"What is it worth after ",money:true},
      {fs:[[0.95,2],[0.95,3],[0.9,2],[0.9,3],[0.85,2],[0.85,3]],a0s:[200,400,500,800,1000,1200,2000,2500],
       s:function(pct){return "A stand of elm trees is shrinking by "+pct+"% each year. It starts with ";},u:"trees",ask:"How many trees remain after "}]);
  var pr=pick(ctx3.fs),f=pr[0],n=pr[1],pct=Math.round(Math.abs(f-1)*100);
  var A03=pick(ctx3.a0s);
  var Aans=Math.round(A03*Math.pow(f,n)*100)/100;
  return numq(ctx3.s(pct)+A03+(ctx3.u?" "+ctx3.u:"")+". "+ctx3.ask+n+" years?"+(ctx3.money?" Give the answer in dollars.":""),
    Aans,0.75,
    "Each year the quantity is multiplied by \\("+fmt(f,3)+"\\), so after \\("+n+"\\) years:"+
    "\\[ \\begin{aligned} A(t) &= "+A03+" ("+fmt(f,3)+")^{t} \\\\ A("+n+") &= "+A03+" ("+fmt(f,3)+")^{"+n+"} \\\\ &= "+A03+" \\times "+fmt(Math.pow(f,n),6)+" \\\\ &\\approx "+fmt(Aans,2)+" \\end{aligned} \\]",
    {fam:fam,f:f,n:n,A0:A03});
});

// LEVELBASIS: u7-growth-decay-time=recognition test
E("u7-growth-decay-time",7,["4.29"],1,"gen",function(){
  var fam=pick(["half","half","double","triple","pct"]);
  if(fam==="half"){
    var ctx=pick([
      {n:"A sample of a radioactive isotope",u:"mg",tu:"years",hs:[2,3,4,5,6,8,10,12,15,20]},
      {n:"A dose of medication in a patient's bloodstream",u:"mg",tu:"hours",hs:[2,3,4,5,6,8,10,12]},
      {n:"A sample of a radioactive tracer",u:"g",tu:"hours",hs:[1,2,3,4,5,6]}]);
    var base=pick([5,8,10,15,20,25,40,50,60,100]),j=ri(2,6),h=pick(ctx.hs);
    var A0=base*Math.pow(2,j),tu=ctx.tu,ans=j*h;
    return numq(ctx.n+" has a half-life of "+h+" "+tu+". A sample starts with "+A0+" "+ctx.u+". How long does it take for only "+base+" "+ctx.u+" to remain? Give the answer in "+tu+".",
      ans,0.1,
      "The amount falls from \\("+A0+"\\) to \\("+base+"\\), a factor of \\(\\frac{"+base+"}{"+A0+"} = \\left(\\frac{1}{2}\\right)^{"+j+"}\\), so \\("+j+"\\) half-lives pass:"+
      "\\[ \\begin{aligned} \\frac{t}{"+h+"} &= "+j+" \\\\ t &= "+j+" \\times "+h+" \\\\ &= "+ans+" \\text{ "+tu+"} \\end{aligned} \\]",
      {fam:fam,A0:A0,h:h,j:j});
  }
  if(fam==="double"||fam==="triple"){
    var f=fam==="double"?2:3,word=fam==="double"?"doubles":"triples";
    var N0=pick([40,50,60,80,100,120,200,250]),j2=fam==="double"?ri(2,5):ri(2,3),p=pick([1,2,3,4]);
    var target=N0*Math.pow(f,j2),ans2=j2*p;
    return numq("A bacteria culture starts with "+N0+" bacteria and "+word+" every "+p+" hours. How long does it take for the culture to reach "+target+" bacteria? Give the answer in hours.",
      ans2,0.1,
      "The count grows from \\("+N0+"\\) to \\("+target+"\\), a factor of \\("+Math.pow(f,j2)+" = "+f+"^{"+j2+"}\\), so the culture "+word+" \\("+j2+"\\) times:"+
      "\\[ \\begin{aligned} t &= "+j2+" \\times "+p+" \\\\ &= "+ans2+" \\text{ hours} \\end{aligned} \\]",
      {fam:fam,N0:N0,p:p,j:j2});
  }
  var tab2=[[0.8,3,51.2],[0.8,2,64],[1.2,3,172.8],[1.5,2,225],[1.25,2,156.25],[0.9,2,81],[1.1,3,133.1],[0.75,2,56.25]];
  var pr2=pick(tab2),f2=pr2[0],j3=pr2[1],tpct=pr2[2],pct2=Math.round(Math.abs(f2-1)*100);
  var up=f2>1;
  return numq("An asset "+(up?"increases":"decreases")+" in value by "+pct2+"% each year. After how many years is it worth "+fmt(tpct)+" percent of its original value?",
    j3,0.1,
    "Each year the value is multiplied by \\("+fmt(f2,3)+"\\). Check the powers: \\("+fmt(f2,3)+"^{"+j3+"} = "+fmt(Math.pow(f2,j3),4)+"\\), and \\("+fmt(tpct)+"\\) percent as a decimal is \\("+fmt(tpct/100,4)+"\\). So the value reaches that point after <b>"+j3+" years</b>.",
    {fam:fam,f:f2,j:j3});
});

// LEVELBASIS: u7-model-equation=recognition test
E("u7-model-equation",7,["4.30"],1,"gen",function(){
  var fam=pick(["period","period","pct"]);
  if(fam==="period"){
    var mode=pick(["double","triple","halve"]);
    var A0=pick([3,5,8,12,20,30]),p=pick([2,3,4,5,7]);
    var fS=mode==="double"?"2":(mode==="triple"?"3":"\\frac{1}{2}");
    var fInv=mode==="halve"?"2":"\\frac{1}{2}";
    var ctxS=mode==="halve"
      ?"A patch of ice on a lake starts with an area of "+A0+" m² and melts so that its area is cut in half every "+p+" days."
      :"A patch of duckweed on a pond starts with an area of "+A0+" m² and "+(mode==="double"?"doubles":"triples")+" every "+p+" days.";
    var corr="\\(A(t) = "+A0+" \\left("+fS+"\\right)^{\\frac{t}{"+p+"}}\\)";
    var dis=["\\(A(t) = "+A0+" \\left("+fS+"\\right)^{"+p+"t}\\)",
             "\\(A(t) = "+A0+" \\left("+fInv+"\\right)^{\\frac{t}{"+p+"}}\\)",
             "\\(A(t) = "+A0+" + \\left("+fS+"\\right)^{\\frac{t}{"+p+"}}\\)"];
    return mcq(ctxS+" Let \\(t\\) be the number of days. Which function models the area \\(A(t)\\)?",
      corr,dis,
      "The area is multiplied by \\("+fS+"\\) once every \\("+p+"\\) days, so in \\(t\\) days the multiplication happens \\(\\frac{t}{"+p+"}\\) times. Starting from \\("+A0+"\\), the model is <b>"+corr+"</b>.",
      {fam:fam,mode:mode,A0:A0,p:p});
  }
  var MC=pick([
    {grow:true,rs:[1,2,3,4],a0s:[800,1200,1500,2000,2500,3000,5000]},
    {grow:false,rs:[10,15,20,25,30],a0s:[800,1200,1500,2000,2500,3000,5000]}]);
  var grow2=MC.grow;
  var r=pick(MC.rs),f2=grow2?1+r/100:1-r/100;
  var A02=pick(MC.a0s);
  var vname=grow2?"P":"V";
  var ctx2=grow2
    ?"A town has a population of "+A02+" and its population grows by "+r+"% each year."
    :"A machine is worth $"+A02+" when new and its value decreases by "+r+"% each year.";
  var corr2="\\("+vname+"(t) = "+A02+" ("+fmt(f2,3)+")^{t}\\)";
  var w1f=(!grow2&&r===50)?0.05:r/100;
  var wrong1="\\("+vname+"(t) = "+A02+" ("+fmt(w1f,3)+")^{t}\\)";
  var wrong2=(grow2&&r===50)
    ?"\\("+vname+"(t) = "+A02+" + ("+fmt(f2,3)+")^{t}\\)"
    :"\\("+vname+"(t) = "+A02+" ("+fmt(grow2?(100-r)/100:(100+r)/100,3)+")^{t}\\)";
  var wrong3="\\("+vname+"(t) = "+A02+" ("+r+")^{t}\\)";
  return mcq(ctx2+" Let \\(t\\) be the number of years. Which function models the "+(grow2?"population":"value")+"?",
    corr2,[wrong1,wrong2,wrong3],
    "A change of \\("+r+"\\%\\) each year means the amount is multiplied by \\(1 "+(grow2?"+":"-")+" "+fmt(r/100,3)+" = "+fmt(f2,3)+"\\) every year. Starting from \\("+A02+"\\), the model is <b>"+corr2+"</b>.",
    {fam:fam,r:r,A0:A02});
});

// LEVELBASIS: u7-compound-amount=one cued step
E("u7-compound-amount",7,["4.31"],1,"gen",function(){
  var spec=pick([
    {lab:"compounded annually",per:1,rates:[3,4,5,6,7,8,9,10],years:[2,3,4]},
    {lab:"compounded annually",per:1,rates:[3,4,5,6,7,8,9,10],years:[2,3,4]},
    {lab:"compounded semi-annually",per:2,rates:[4,6,8,10],years:[2,3]},
    {lab:"compounded quarterly",per:4,rates:[4,8,12],years:[1,2]}]);
  var r=pick(spec.rates),Y=pick(spec.years),per=spec.per;
  var i=r/100/per,n=per*Y;
  var P=pick([400,500,600,800,1000,1200,1500,2000,2500,3000,5000]);
  var A=Math.round(P*Math.pow(1+i,n)*100)/100;
  var loan=pick([true,false]),interest=pick([true,false,false]);
  var ans=interest?A-P:A;
  var intro=loan
    ?"A loan of "+u7money(P)+" is taken at "+r+"% per year, "+spec.lab+", with no payments made."
    :"An investment of "+u7money(P)+" earns "+r+"% per year, "+spec.lab+".";
  var ask=interest
    ?" How much interest has accumulated after "+Y+" years? Give the answer in dollars."
    :" What is the value after "+Y+" years? Give the answer in dollars.";
  return numq(intro+ask,
    Math.round(ans*100)/100,1,
    "The rate per compounding period is \\(i = \\frac{"+fmt(r,2)+"\\%}{"+per+"} = "+u7dec(i*100)+"\\%\\) and the number of periods is \\(n = "+per+" \\times "+Y+" = "+n+"\\). Apply the compound interest formula:"+
    "\\[ \\begin{aligned} A &= P(1 + i)^{n} \\\\ &= "+P+" (1 + "+u7dec(i)+")^{"+n+"} \\\\ &= "+P+" ("+fmt(Math.pow(1+i,n),6)+") \\\\ &\\approx "+fmt(A,2)+" \\end{aligned} \\]"+
    (interest?"The future value is about "+u7money(A)+", so the interest accumulated is "+u7money(A)+" minus "+u7money(P)+", which is <b>"+u7money(Math.round(ans*100)/100)+"</b>."
             :"The value after "+Y+" years is about <b>"+u7money(A)+"</b>."),
    {r:r,Y:Y,per:per,P:P});
});

// LEVELBASIS: u7-compound-setup=one cued step
E("u7-compound-setup",7,["4.31"],1,"gen",function(){
  var spec=pick([
    {lab:"semi-annually",per:2,rates:[4,6,8,10,12]},
    {lab:"quarterly",per:4,rates:[4,8,12]},
    {lab:"monthly",per:12,rates:[6,12]}]);
  var j=pick(spec.rates),Y=ri(2,8),per=spec.per;
  var i=j/100/per,n=per*Y;
  var corr="\\(i = "+u7dec(i)+"\\), \\(n = "+n+"\\)";
  var dis=["\\(i = "+u7dec(j/100)+"\\), \\(n = "+n+"\\)",
           "\\(i = "+u7dec(i)+"\\), \\(n = "+Y+"\\)",
           "\\(i = "+j+"\\), \\(n = "+n+"\\)"];
  return mcq("An amount is invested at "+j+"% per year, compounded "+spec.lab+", for "+Y+" years. In the formula \\(A = P(1 + i)^{n}\\), what are the values of \\(i\\) and \\(n\\)?",
    corr,dis,
    "Interest is compounded "+per+" times a year, so the rate for each period is \\(i = \\frac{"+j+"\\%}{"+per+"} = "+u7dec(i*100)+"\\% = "+u7dec(i)+"\\) as a decimal, and the number of periods in "+Y+" years is \\(n = "+per+" \\times "+Y+" = "+n+"\\).",
    {j:j,Y:Y,per:per});
});

// LEVELBASIS: u7-identify-growth-decay=direct recall
E("u7-identify-growth-decay",7,["4.48"],1,"gen",function(){
  var ask=pick(["decay","growth","yint","domain","range"]);
  if(ask==="decay"||ask==="growth"){
    var A=pick([2,3,4,5,6]),fr=pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]),B=pick([2,3,4,5]);
    var dec="\\(y = "+A+" \\left(\\frac{"+fr[0]+"}{"+fr[1]+"}\\right)^{x}\\)";
    var gro="\\(y = "+pick([2,3,4,5])+" ("+B+")^{x}\\)";
    var negD="\\(y = -"+A+" \\left(\\frac{"+fr[0]+"}{"+fr[1]+"}\\right)^{x}\\)";
    var negG="\\(y = -"+pick([2,3,4])+" ("+B+")^{x}\\)";
    var lin="\\(y = "+(ask==="decay"?"-":"")+pick([2,3,4])+"x + "+pick([3,5,7,9])+"\\)";
    if(ask==="decay")
      return mcq("Which function represents <b>exponential decay</b>?",dec,[gro,negD,lin],
        "Exponential decay needs a positive coefficient and a base between \\(0\\) and \\(1\\). Only <b>"+dec+"</b> has both: the base \\(\\frac{"+fr[0]+"}{"+fr[1]+"}\\) is less than \\(1\\), so the values shrink as \\(x\\) grows. A negative coefficient flips the graph, and the last option is linear, not exponential.",{ask:ask,shape:ask});
    return mcq("Which function represents <b>exponential growth</b>?",gro,[dec,negG,lin],
      "Exponential growth needs a positive coefficient and a base greater than \\(1\\). Only <b>"+gro+"</b> has both, so its values increase faster and faster as \\(x\\) grows. A base between \\(0\\) and \\(1\\) gives decay, a negative coefficient flips the graph, and the last option is linear, not exponential.",{ask:ask,shape:ask});
  }
  if(ask==="yint"){
    var a2=pick([2,3,4,5,6,7,8,9]),b2=pick([2,3,4,5,10,0.5,0.25,1.5]);
    if(b2===a2)b2=3;
    var dis2=u7pick3(""+a2,[""+b2,"1",fmt(a2*b2,3),""+(a2+1)]);
    return mcq("What is the <b>y-intercept</b> of the graph of \\(y = "+a2+" ("+fmt(b2,3)+")^{x}\\)?",
      ""+a2,balDp(""+a2,dis2),
      "The y-intercept occurs at \\(x = 0\\). Since \\(("+fmt(b2,3)+")^{0} = 1\\), the value is \\("+a2+" \\times 1 = "+a2+"\\). The y-intercept is <b>"+a2+"</b>.",{ask:ask,shape:ask});
  }
  if(ask==="domain"){
    var b3=pick([2,3,10,"\\frac{1}{2}"]);
    var b3s=typeof b3==="string"?"\\left("+b3+"\\right)":""+b3;
    return mcq("What is the <b>domain</b> of the function \\(y = "+b3s+"^{x}\\)?",
      "the set of all real numbers",
      ["\\(\\{x \\mid x > 0\\}\\)","\\(\\{x \\mid x \\ge 0\\}\\)","every real number except zero itself"],
      "An exponential function is defined for every real exponent: positive, negative and zero inputs all give a value. The domain is <b>the set of all real numbers</b>. It is the range, not the domain, that is restricted.",{ask:ask,shape:ask});
  }
  var a4=pick([2,3,4,5]),b4=pick([2,3,5,"\\frac{1}{3}"]);
  var b4s=typeof b4==="string"?"\\left("+b4+"\\right)":""+b4;
  return mcq("What is the <b>range</b> of the function \\(y = "+a4+" "+b4s+"^{x}\\)?",
    "\\(\\{y \\mid y > 0\\}\\)",
    ["\\(\\{y \\mid y \\ge 0\\}\\)","\\(\\{y \\mid y < 0\\}\\)","the set of all real numbers"],
    "The power "+(typeof b4==="string"?"\\(\\left(\\frac{1}{3}\\right)^{x}\\)":"\\("+b4+"^{x}\\)")+" is always positive, and multiplying by \\("+a4+"\\) keeps it positive. The graph approaches \\(y = 0\\) but never reaches it, so the range is <b>\\(\\{y \\mid y > 0\\}\\)</b>.",{ask:ask,shape:ask});
});

// LEVELBASIS: u7-sketch-key-points=direct recall
E("u7-sketch-key-points",7,["4.35"],1,"gen",function(){
  var c=pick([[2,1],[3,1],[4,1],[5,1],[10,1],[1,2],[1,3],[1,4],[2,3],[3,2],[5,2],[3,4]]);
  var cv=c[0]/c[1],a=pick([1,1,1,2,3]);
  var span=Math.min(3,Math.max(1.5,Math.log(28/a)/Math.log(Math.max(cv,1/cv))));
  var fn=function(x){return a*Math.pow(cv,x);};
  var y1=Math.ceil(Math.max(fn(-span),fn(span)))+1;
  var fig=functionPlotSVG(fn,-span,span,-2,y1,{gx:1,gy:5,labelX:true,labelY:true,points:[[0,a],[1,a*cv]]});
  var eqStr="\\(y = "+(a===1?"":a)+" "+u7baseStr(c)+"^{x}\\)";
  var ask=pick(["yint","pt1","ptm1","asym"]);
  var q;
  if(ask==="yint"){
    var dis=u7pick3(""+a,["0",fmt(cv,3),"1","-1",fmt(a*cv,3)]);
    q=mcq("The graph of "+eqStr+" is shown. What is its <b>y-intercept</b>?",""+a,balDp(""+a,dis),
      "The graph crosses the y-axis at the marked point \\((0, "+a+")\\), and substituting \\(x = 0\\) gives \\(y = "+(a===1?"":a)+" \\times 1 = "+a+"\\). The y-intercept is <b>"+a+"</b>.",{ask:ask,shape:({asym:"asymptote",pt1:"point on graph",ptm1:"point on graph",yint:"y-intercept"})[ask],a:a,c:c});
  }else if(ask==="pt1"){
    var v1=u7rat(a*c[0],c[1]),v1i=u7rat(a*c[1],c[0]);
    var dis2=u7pick3("\\((1, "+v1+")\\)",["\\((1, "+v1i+")\\)","\\(("+u7rat(c[0],c[1])+", "+a+")\\)","\\((0, "+v1+")\\)"]);
    q=mcq("The graph of "+eqStr+" is shown. Which point lies on the graph?","\\((1, "+v1+")\\)",dis2,
      "At \\(x = 1\\) the function value is \\("+(a===1?"":a)+" \\times "+u7rat(c[0],c[1])+" = "+v1+"\\), and the marked point \\((1, "+v1+")\\) sits on the curve. The point <b>\\((1, "+v1+")\\)</b> lies on the graph.",{ask:ask,shape:({asym:"asymptote",pt1:"point on graph",ptm1:"point on graph",yint:"y-intercept"})[ask],a:a,c:c});
  }else if(ask==="ptm1"){
    var vm=u7rat(a*c[1],c[0]),vp=u7rat(a*c[0],c[1]);
    var dis3=u7pick3("\\((-1, "+vm+")\\)",["\\((-1, "+vp+")\\)","\\((1, "+vm+")\\)","\\((-1, -"+vm+")\\)"]);
    q=mcq("The graph of "+eqStr+" is shown. Which point lies on the graph?","\\((-1, "+vm+")\\)",dis3,
      "At \\(x = -1\\) the function value is \\("+(a===1?"":a)+" \\times "+u7baseStr(c)+"^{-1} = "+vm+"\\), since a negative exponent gives the reciprocal of the base. The point <b>\\((-1, "+vm+")\\)</b> lies on the graph.",{ask:ask,shape:({asym:"asymptote",pt1:"point on graph",ptm1:"point on graph",yint:"y-intercept"})[ask],a:a,c:c});
  }else{
    q=mcq("The graph of "+eqStr+" is shown. What is the <b>horizontal asymptote</b> of the graph?",
      "\\(y = 0\\)",["\\(x = 0\\)","\\(y = 1\\)","\\(y = -1\\)"],
      "As \\(x\\) moves far in the direction where the base raised to \\(x\\) shrinks, the values approach \\(0\\) without ever reaching it, and the curve flattens along the x-axis. The horizontal asymptote is <b>\\(y = 0\\)</b>.",{ask:ask,shape:({asym:"asymptote",pt1:"point on graph",ptm1:"point on graph",yint:"y-intercept"})[ask],a:a,c:c});
  }
  q.figure=fig;
  return q;
});

// LEVEL AUDIT 2026-11-25: retagged 2 to 1 (read one characteristic from a transformed exponential). See Level-Audit-Math-3200-2026-11-25.md.
// LEVELBASIS: u7-transformed-graph=direct recall
E("u7-transformed-graph",7,["4.36"],1,"gen",function(){
  var c=pick([[2,1],[3,1],[5,1],[1,2],[1,3]]),cv=c[0]/c[1];
  var form=pick(["A","A","B","C"]);
  var a=form==="B"?1:pick([-3,-2,-1,1,1,2,3]);
  var h=form==="A"?pick([-4,-3,-2,-1,1,2,3,4]):0;
  var k=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var bE=form==="B"?pick([2,3]):1;
  var exp=form==="B"?(bE===1?"x":bE+"x"):(h===0?"x":("x"+u7sgn(-h)));
  if(form==="A"&&h!==0)exp="x"+u7sgn(-h);
  var eq="\\(y = "+u7expStr(a,c,exp,k)+"\\)";
  var fn=function(x){return a*Math.pow(cv,bE*(x-h))+k;};
  var ask=pick(form==="A"?["asym","range","trans","map"]:["asym","range","desc"]);
  if(ask==="desc"){
    var refl=pick([true,false]),hh=pick([-4,-3,-2,-1,1,2,3,4]),kk=pick([-4,-3,-2,-1,1,2,3,4]);
    var aa=refl?-1:1;
    var corrEq="\\(y = "+u7expStr(aa,c,"x"+u7sgn(-hh),kk)+"\\)";
    var disEq=["\\(y = "+u7expStr(-aa,c,"x"+u7sgn(-hh),kk)+"\\)",
               "\\(y = "+u7expStr(aa,c,"x"+u7sgn(hh),kk)+"\\)",
               "\\(y = "+u7expStr(aa,c,"x"+u7sgn(-hh),-kk)+"\\)"];
    var dirH=hh>0?"right":"left",dirK=kk>0?"up":"down";
    return mcq("The graph of \\(y = "+u7baseStr(c)+"^{x}\\) is "+(refl?"reflected in the \\(x\\)-axis and ":"")+"translated "+Math.abs(hh)+" units "+dirH+" and "+Math.abs(kk)+" units "+dirK+". What is the equation of the image graph?",
      corrEq,disEq,
      "A translation of "+Math.abs(hh)+" units "+dirH+" replaces \\(x\\) with \\(x"+u7sgn(-hh)+"\\), "+(refl?"the reflection changes the sign of the coefficient, and ":"")+"a translation of "+Math.abs(kk)+" units "+dirK+" adds \\("+kk+"\\) to the whole function. The image is <b>"+corrEq+"</b>.",
      {ask:ask,shape:ask,form:form});
  }
  if(ask==="trans"){
    var dH=h>0?"right":"left",dK=k>0?"up":"down";
    var dHf=h>0?"left":"right",dKf=k>0?"down":"up";
    var corrT=Math.abs(h)+" units "+dH+" and "+Math.abs(k)+" units "+dK;
    var disT=[Math.abs(h)+" units "+dHf+" and "+Math.abs(k)+" units "+dK,
              Math.abs(h)+" units "+dH+" and "+Math.abs(k)+" units "+dKf,
              Math.abs(h)+" units "+dHf+" and "+Math.abs(k)+" units "+dKf];
    return mcq("The graph of \\(y = "+u7baseStr(c)+"^{x}\\) is transformed into the graph of "+eq+". Which translation is involved?",
      corrT,disT,
      "In "+eq+", the exponent \\(x"+u7sgn(-h)+"\\) means the graph shifts "+Math.abs(h)+" units "+dH+" (the sign inside the exponent works in the opposite direction), and the term \\("+u7sgn(k)+"\\) at the end shifts it "+Math.abs(k)+" units "+dK+". The translation is <b>"+corrT+"</b>.",
      {ask:ask,shape:ask,form:form,h:h,k:k});
  }
  if(ask==="map"){
    var aStr=a===1?"":(a===-1?"-":""+a);
    var corrM="\\((x"+u7sgn(h)+", "+aStr+"y"+u7sgn(k)+")\\)";
    var disM=["\\((x"+u7sgn(-h)+", "+aStr+"y"+u7sgn(k)+")\\)",
              "\\((x"+u7sgn(h)+", "+aStr+"y"+u7sgn(-k)+")\\)",
              "\\(("+aStr+"y"+u7sgn(k)+", x"+u7sgn(h)+")\\)"];
    return mcq("Each point \\((x, y)\\) on the graph of \\(y = "+u7baseStr(c)+"^{x}\\) is mapped to a point on the graph of "+eq+". What is the mapping rule?",
      corrM,disM,
      "The exponent \\(x"+u7sgn(-h)+"\\) shifts every point "+Math.abs(h)+" units "+(h>0?"right":"left")+", so \\(x\\) becomes \\(x"+u7sgn(h)+"\\) in the image. The coefficient "+(a===1?"leaves the \\(y\\)-values unchanged":(a===-1?"negates the \\(y\\)-values":"multiplies the \\(y\\)-values by \\("+a+"\\)"))+", and the final term shifts them by \\("+k+"\\) . The mapping rule is <b>"+corrM+"</b>.",
      {ask:ask,shape:ask,form:form,a:a,h:h,k:k});
  }
  /* Window redesigned Dec 10, 2026 (fig-promotion-stage2b.md, the
     verified fault it left): the old span ignored the shift h and
     the exponent multiplier bE, ylo was fixed at k - 6 and yhi
     followed the larger end value, so 22 of 1,175 figure deals drew
     no curve at all, 341 drew a window so tall the y grid dropped
     out, and the marked point [0, a + k] sat off the curve whenever
     h was nonzero. The window is now built around the transformed
     point (h, a + k), which is on the curve by construction: the
     span is the distance over which the power part grows to about
     14, kept between 2.5 and 5 so the flat side and the asymptote
     both show, and the y window is the asymptote plus that growth
     on the side the curve lives on, with 4 units of room on the
     other side. The curve is therefore in the window on every deal,
     the dashed asymptote always has curve approaching it, and no y
     numbers print, as before, so the asymptote value is still the
     student's to state. */
  var span=Math.min(5,Math.max(2.5,Math.log(14/Math.abs(a))/(bE*Math.abs(Math.log(cv)))));
  var ylo=a>0?k-4:k-14,yhi=a>0?k+14:k+4;
  var fig=functionPlotSVG(fn,h-span,h+span,ylo,yhi,{gx:1,gy:2,labelX:true,asymY:k,points:[[h,a+k]]});
  if(ask==="asym"){
    var q1=mcq("The graph of "+eq+" is shown. What is the <b>horizontal asymptote</b> of the graph?",
      "\\(y = "+k+"\\)",["\\(y = "+(-k)+"\\)","\\(y = 0\\)","\\(x = "+k+"\\)"],
      "The power part of "+eq+" stays positive and can get as close to \\(0\\) as we like, so the values of the function approach \\(0 "+u7sgn(k)+" = "+k+"\\) without reaching it. The dashed line on the graph is the horizontal asymptote, <b>\\(y = "+k+"\\)</b>.",{ask:ask,shape:ask,form:form,k:k});
    q1.figure=fig;return q1;
  }
  var corrR=a>0?"\\(\\{y \\mid y > "+k+"\\}\\)":"\\(\\{y \\mid y < "+k+"\\}\\)";
  var disR=a>0?["\\(\\{y \\mid y \\ge "+k+"\\}\\)","\\(\\{y \\mid y < "+k+"\\}\\)","\\(\\{x \\mid x > "+k+"\\}\\)"]
              :["\\(\\{y \\mid y \\le "+k+"\\}\\)","\\(\\{y \\mid y > "+k+"\\}\\)","\\(\\{x \\mid x < "+k+"\\}\\)"];
  var q2=mcq("The graph of "+eq+" is shown. What is the <b>range</b> of the function?",
    corrR,disR,
    "The power part is always positive. "+(a>0?"Multiplying by \\("+a+"\\) keeps the values positive, and adding \\("+k+"\\) moves them above \\("+k+"\\), never reaching it.":"Multiplying by \\("+a+"\\) makes the values negative, and adding \\("+k+"\\) moves them below \\("+k+"\\), never reaching it.")+" The range is <b>"+corrR+"</b>.",{ask:ask,shape:ask,form:form,a:a,k:k});
  q2.figure=fig;return q2;
});

// LEVELBASIS: u7-characteristics=direct recall
E("u7-characteristics",7,["4.48"],1,"gen",function(){
  var ask=pick(["true","asym","xint","range"]);
  if(ask==="true"){
    var a=pick([2,3,4,5]),c=pick([[2,1],[3,1],[1,2],[1,3],[2,3],[3,2]]),cv=c[0]/c[1];
    var dir=cv>1?"increasing":"decreasing",dirF=cv>1?"decreasing":"increasing";
    var eq="\\(y = "+a+" "+u7baseStr(c)+"^{x}\\)";
    var corr="The graph is "+dir+" and its y-intercept is "+a+".";
    var dis=["The graph is "+dirF+" and its y-intercept is "+a+".",
             "The graph is "+dir+" and its y-intercept is \\("+u7rat(c[0],c[1])+"\\).",
             "The graph is "+dirF+" and its y-intercept is \\("+u7rat(c[0],c[1])+"\\)."];
    var q=mcq("Which statement is <b>true</b> for the graph of "+eq+"?",
      corr,dis,
      "The base \\("+u7rat(c[0],c[1])+"\\) is "+(cv>1?"greater than \\(1\\), so the values grow as \\(x\\) increases: the graph is "+dir+".":"less than \\(1\\), so the values shrink as \\(x\\) increases: the graph is "+dir+".")+" At \\(x = 0\\) the value is \\("+a+" \\times 1 = "+a+"\\), so the y-intercept is \\("+a+"\\). The true statement is: <b>"+corr+"</b>",{ask:ask,shape:"true statement"});
    var spT=Math.min(3,Math.max(1.5,Math.log(28/a)/Math.log(Math.max(cv,1/cv))));
    q.figure=functionPlotSVG(function(x){return a*Math.pow(cv,x);},-spT,spT,undefined,undefined,{gx:1,gy:5,labelX:true,labelY:true,points:[[0,a]]});
    return q;
  }
  if(ask==="asym"){
    var k2=pick([0,0,2,3,-2,-4]),c2=pick([[2,1],[3,1],[1,2],[2,3]]);
    var eq2="\\(y = "+u7expStr(1,c2,"x",k2)+"\\)";
    var asy=k2===0?"y = 0":"y = "+k2;
    var corr2="The graph gets closer and closer to the line \\("+asy+"\\) but never touches or crosses it.";
    var dis2=["The graph crosses the line \\("+asy+"\\) at some point when \\(x\\) is very large.",
              "The graph stops at the line \\("+asy+"\\) and does not continue past it in either direction from there.",
              "The line \\(x = "+k2+"\\) is the horizontal asymptote of the graph shown."];
    var q=mcq("Which statement best describes the <b>horizontal asymptote</b> of the graph of "+eq2+"?",
      corr2,dis2,
      "The power in "+eq2+" is always positive and can become as small as we like, so the function values approach \\("+k2+"\\) (the asymptote \\("+asy+"\\)) without ever equalling it. That is the significance of the asymptote: it is a boundary the graph approaches but never reaches, and the value \\("+k2+"\\) is excluded from the range.",{ask:ask,shape:"asymptote",k:k2});
    q.figure=functionPlotSVG(function(x){return Math.pow(c2[0]/c2[1],x)+k2;},-3,3,undefined,undefined,{gx:1,gy:1,labelX:true,labelY:true,asymY:k2});
    return q;
  }
  if(ask==="xint"){
    var k3=pick([-5,-4,-3,-2,2,3,4,5]),c3=pick([[2,1],[3,1],[5,1]]);
    var eq3="\\(y = "+u7expStr(1,c3,"x",k3)+"\\)";
    var has=k3<0;
    var corr3=has
      ?"It has an x-intercept, because the range \\(\\{y \\mid y > "+k3+"\\}\\) includes \\(0\\)."
      :"It has no x-intercept, because the values are always greater than \\("+k3+"\\), so the graph never reaches \\(y = 0\\).";
    var dis3=has
      ?["It has no x-intercept, because exponential graphs never cross the x-axis at any point.",
        "Its x-intercept is the point \\((0, "+(1+k3)+")\\), on the y-axis.",
        "It has an x-intercept at the point where the graph meets its horizontal asymptote, far out to the right."]
      :["It has an x-intercept, because the range \\(\\{y \\mid y > "+k3+"\\}\\) includes \\(0\\).",
        "Its x-intercept is the point \\((0, "+(1+k3)+")\\), on the y-axis.",
        "It has an x-intercept at the point where the graph meets its horizontal asymptote, far out to the right of the graph."];
    var q=mcq("Which statement about the <b>x-intercept</b> of the graph of "+eq3+" is correct?",
      corr3,dis3,
      "The range of "+eq3+" is \\(\\{y \\mid y > "+k3+"\\}\\) because the power is positive and the graph is shifted by \\("+k3+"\\) . "+(has?"Since \\(0\\) is greater than \\("+k3+"\\), the value \\(0\\) is in the range, so the graph crosses the x-axis: it has an x-intercept. The point \\((0, "+(1+k3)+")\\) is the y-intercept, not the x-intercept.":"Since every value stays above \\("+k3+" > 0\\), the graph never reaches \\(y = 0\\), so there is no x-intercept.")+" The correct statement is: <b>"+corr3+"</b>",{ask:ask,shape:"x-intercept",k:k3});
    q.figure=functionPlotSVG(function(x){return Math.pow(c3[0]/c3[1],x)+k3;},-3,3,undefined,undefined,{gx:1,gy:1,labelX:true,labelY:true});
    return q;
  }
  var a4=pick([1,2,3]),k4=pick([-4,-3,-2,-1,1,2,3,4]),c4=pick([[2,1],[3,1],[1,2]]);
  var dom=pick([true,false]);
  if(dom){
    var q=mcq("What is the <b>domain</b> of the function \\(y = "+u7expStr(a4,c4,"x",k4)+"\\)?",
      "\\(\\mathbb{R}\\)",
      ["\\(\\{x \\mid x > 0\\}\\)","\\(\\{x \\mid x \\ge 0\\}\\)","\\(\\{x \\mid x \\ne 0\\}\\)"],
      "The exponent \\(x\\) can be any real number: the power is defined for positive, negative and zero inputs alike, and the shifts do not restrict the inputs. The domain is <b>all real numbers</b>.",{ask:ask,shape:"domain"});
    q.figure=functionPlotSVG(function(x){return a4*Math.pow(c4[0]/c4[1],x)+k4;},-3,3,undefined,undefined,{gx:1,gy:1,labelX:true,labelY:true,asymY:k4,showAsymptoteEquations:true}); /* domain ask: the equation is given data; the range ask below omits it */
    return q;
  }
  var q=mcq("What is the <b>range</b> of the function \\(y = "+u7expStr(a4,c4,"x",k4)+"\\)?",
    "\\(\\{y \\mid y > "+k4+"\\}\\)",
    ["\\(\\{y \\mid y \\ge "+k4+"\\}\\)","\\(\\{y \\mid y > 0\\}\\)","the set of all real numbers"],
    "The power is always positive, and multiplying by \\("+a4+"\\) keeps it positive, so the function values are all greater than the shift \\("+k4+"\\) and can approach it as closely as we like without reaching it. The range is <b>\\(\\{y \\mid y > "+k4+"\\}\\)</b>.",{ask:ask,shape:"range",k:k4});
    q.figure=functionPlotSVG(function(x){return a4*Math.pow(c4[0]/c4[1],x)+k4;},-3,3,undefined,undefined,{gx:1,gy:1,labelX:true,labelY:true,asymY:k4});
    return q;
});

// LEVELBASIS: u7-compare-models=taught procedure, multi-step
E("u7-compare-models",7,["4.30"],2,"gen",function(){
  var fam=pick(["growth","growth","decay","after"]);
  if(fam==="growth"||fam==="after"){
    var pr=pick([[2,4],[2,6],[3,6],[3,9],[2,8],[4,8]]);
    var fB=pr[0],fA=pr[1],ratio=fA/fB,k=pick([2,3,4]);
    var P=pick([40,50,60,80,100,120,150,200]),Q=P*Math.pow(ratio,k);
    var ctx=pick(["bacteria cultures growing in two dishes","yeast samples fermenting in two flasks","algae populations growing in two tanks"]);
    var stem="Two "+ctx+" start at the same time. Culture A starts with "+P+" organisms and multiplies by "+fA+" every hour. Culture B starts with "+Q+" organisms and multiplies by "+fB+" every hour.";
    if(fam==="growth"){
      var dis=u7pick3(""+k,[""+(k-1),""+(k+1),"They will never be equal",""+(k+2)]);
      return mcq(stem+" After how many hours will the two cultures have the same number of organisms?",
        ""+k,dis,
        "Set the two models equal and compare the ratio of the amounts:"+
        "\\[ \\begin{aligned} "+P+" ("+fA+")^{t} &= "+Q+" ("+fB+")^{t} \\\\ \\left(\\frac{"+fA+"}{"+fB+"}\\right)^{t} &= \\frac{"+Q+"}{"+P+"} \\\\ "+ratio+"^{t} &= "+Math.pow(ratio,k)+" = "+ratio+"^{"+k+"} \\\\ t &= "+k+" \\end{aligned} \\]"+
        "Culture B starts ahead, but culture A grows by the larger factor each hour and catches up after <b>"+k+" hours</b>.",
        {fam:fam,P:P,Q:Q,fA:fA,fB:fB,k:k});
    }
    var t2=k+pick([1,2]);
    var dis2=["Culture B","They are equal at that time","It cannot be determined from the information given"];
    return mcq(stem+" Which culture has more organisms after "+t2+" hours?",
      "Culture A",dis2,
      "The two cultures are equal after "+k+" hours (their ratio equation gives "+ratio+"^{t} = "+ratio+"^{"+k+"}). After that time, culture A, which multiplies by the larger factor each hour, pulls ahead and stays ahead. After "+t2+" hours, <b>culture A</b> has more organisms.",{fam:fam,t:t2,k:k});
  }
  var QB=pick([50,80,100,160,200]),k3=pick([2,3,4]),QA=QB*Math.pow(2,k3);
  var dis3=u7pick3(""+k3,[""+(k3-1),""+(k3+1),"They will never be equal",""+(k3+2)]);
  return mcq("Two radioactive samples are stored side by side. Sample A starts with "+QA+" mg and its amount is multiplied by \\(\\frac{1}{4}\\) every hour. Sample B starts with "+QB+" mg and its amount is multiplied by \\(\\frac{1}{2}\\) every hour. After how many hours will the two samples contain the same amount?",
    ""+k3,dis3,
    "Set the two models equal and compare the ratio of the amounts:"+
    "\\[ \\begin{aligned} "+QA+" \\left(\\frac{1}{4}\\right)^{t} &= "+QB+" \\left(\\frac{1}{2}\\right)^{t} \\\\ \\frac{"+QA+"}{"+QB+"} &= \\left(\\frac{1/2}{1/4}\\right)^{t} \\\\ "+Math.pow(2,k3)+" &= 2^{t} \\\\ t &= "+k3+" \\end{aligned} \\]"+
    "Sample A starts with more, but it decays by the larger factor each hour, so sample B catches up after <b>"+k3+" hours</b>.",
    {fam:fam,QA:QA,QB:QB,k:k3});
});

// LEVELBASIS: u7-model-from-data=taught procedure, multi-step
E("u7-model-from-data",7,["4.30"],2,"gen",function(){
  var spec=pick([
    {f:[2,1],A0s:[15,25,40,60,90,120,200],ctx:"A researcher counts the bacteria in a dish.",unit:"bacteria",tu:"hours"},
    {f:[3,1],A0s:[4,6,9,12,20,30,50],ctx:"A scientist records the number of fruit flies in a jar.",unit:"fruit flies",tu:"days"},
    {f:[4,1],A0s:[3,5,8,12,20],ctx:"A volunteer records the number of yeast cells under a microscope.",unit:"cells",tu:"hours"},
    {f:[1,2],A0s:[96,160,240,320,480,640,960],ctx:"A pharmacist measures the amount of a drug remaining in a test solution.",unit:"mg",tu:"hours"},
    {f:[3,2],A0s:[32,64,96,128],ctx:"A gardener measures the area covered by a ground-cover plant.",unit:"cm²",tu:"weeks"}]);
  var f=spec.f[0]/spec.f[1],A0=pick(spec.A0s);
  var vals=[0,1,2,3].map(function(t){return Math.round(A0*Math.pow(f,t)*100)/100;});
  var table="At 0 "+spec.tu+": "+fmt(vals[0],2)+"; at 1: "+fmt(vals[1],2)+"; at 2: "+fmt(vals[2],2)+"; at 3: "+fmt(vals[3],2)+".";
  var fStr=u7rat(spec.f[0],spec.f[1]);
  var ask=pick(["predict","predict","time","model"]);
  if(ask==="predict"){
    var t5=pick([4,5,6]),ans5=Math.round(A0*Math.pow(f,t5)*100)/100;
    return numq(spec.ctx+" The counts are: "+table+" Assuming the pattern continues, how many "+spec.unit+" will there be after "+t5+" "+spec.tu+"?",
      ans5,Math.max(0.6,ans5*0.01),
      "Compare consecutive values: each count is the previous one multiplied by \\("+fStr+"\\), so the model is \\(N(t) = "+A0+" \\left("+fStr+"\\right)^{t}\\). Then:"+
      "\\[ \\begin{aligned} N("+t5+") &= "+A0+" \\left("+fStr+"\\right)^{"+t5+"} \\\\ &= "+A0+" \\times "+fmt(Math.pow(f,t5),4)+" \\\\ &= "+fmt(ans5,2)+" \\end{aligned} \\]",
      {ask:ask,shape:ask,f:f,A0:A0,t:t5});
  }
  if(ask==="time"){
    var kk=pick([4,5,6]),target=Math.round(A0*Math.pow(f,kk)*100)/100;
    return numq(spec.ctx+" The counts are: "+table+" Assuming the pattern continues, after how many "+spec.tu+" will the amount reach "+fmt(target,2)+" "+spec.unit+"?",
      kk,0.1,
      "Each value is the previous one multiplied by \\("+fStr+"\\), so the model is \\(N(t) = "+A0+" \\left("+fStr+"\\right)^{t}\\). The target satisfies \\("+fmt(target,2)+" = "+A0+" \\times \\left("+fStr+"\\right)^{"+kk+"}\\), since \\(\\left("+fStr+"\\right)^{"+kk+"} = "+fmt(Math.pow(f,kk),4)+"\\) and \\("+A0+" \\times "+fmt(Math.pow(f,kk),4)+" = "+fmt(target,2)+"\\). The amount reaches the target after <b>"+kk+" "+spec.tu+"</b>.",{ask:ask,shape:ask,f:f,A0:A0,k:kk});
  }
  var corrM="\\(N(t) = "+A0+" \\left("+fStr+"\\right)^{t}\\)";
  var disM=["\\(N(t) = "+A0+" \\left("+u7rat(spec.f[1],spec.f[0])+"\\right)^{t}\\)",
            "\\(N(t) = "+A0+((vals[1]-vals[0])>=0?" + ":" - ")+fmt(Math.abs(vals[1]-vals[0]),2)+"t\\)",
            "\\(N(t) = "+fmt(vals[1],2)+" \\left("+fStr+"\\right)^{t}\\)"];
  return mcq(spec.ctx+" The counts are: "+table+" Which function models the amount \\(N(t)\\) after \\(t\\) "+spec.tu+"?",
    corrM,disM,
    "The starting value is \\("+A0+"\\) (at \\(t = 0\\)), and each value is the previous one multiplied by \\("+fStr+"\\): the ratios are all \\("+fStr+"\\). A constant ratio means an exponential model, <b>"+corrM+"</b>. The option with a \\(t\\) added on is linear and fits only the first step.",{ask:ask,shape:ask,f:f,A0:A0});
});

// LEVELBASIS: u7-traits-match-cr=taught procedure, multi-step
E("u7-traits-match-cr",7,["4.48"],2,"gen",function(){
  var fam=pick(["decay","growth"]);
  var a=pick([2,3,4,5,6,8]);
  var bp=fam==="decay"?pick([[1,2],[1,3],[2,3],[1,4],[3,4],[2,5],[3,5]]):pick([[2,1],[3,1],[4,1],[3,2],[4,3],[5,2],[5,3]]);
  var t=pick([2,3]);
  var pt=Math.pow(bp[0],t), qt=Math.pow(bp[1],t);
  var pVal=u7rat(a*pt,qt);
  var key="\\(y = "+u7expStr(a,bp,"x",0)+"\\)";
  var flip="\\(y = "+u7expStr(a,[bp[1],bp[0]],"x",0)+"\\)";
  var shift="\\(y = "+u7expStr(a-1,bp,"x",1)+"\\)";
  var b2=a+pick([1,2,3]);
  var big="\\(y = "+u7expStr(b2,bp,"x",0)+"\\)";
  return mcq("A function is "+(fam==="decay"?"decreasing":"increasing")+", has y-intercept "+a+", and passes through the point \\("+t+", "+pVal+"\\). Which function could it be?",
    key,[flip,shift,big],
    "Check the key against all three traits. At \\(x = 0\\) the power is \\(1\\), so its y-intercept is \\("+a+"\\). Its base is \\("+u7rat(bp[0],bp[1])+"\\), which is "+(fam==="decay"?"less than \\(1\\)":"greater than \\(1\\)")+", so the graph is "+(fam==="decay"?"decreasing":"increasing")+". At \\(x = "+t+"\\): \\("+a+" \\times "+u7rat(pt,qt)+" = "+pVal+"\\), the given point. Each other option breaks a trait: the flipped base runs in the wrong direction, the option ending in \\(+ 1\\) keeps the intercept but misses the point, and the larger coefficient moves the intercept. The function is <b>"+key+"</b>.",
    {fam:fam,a:a,bp:bp,t:t});
});

// LEVELBASIS: u7-graph-point-value-cr=taught procedure, multi-step
E("u7-graph-point-value-cr",7,["4.35"],2,"gen",function(){
  var bp=pick([[2,1],[3,1],[4,1],[5,1],[1,2],[1,3],[2,3],[3,2]]);
  var cv=bp[0]/bp[1];
  var t=pick([2,3]);
  var s=pick([-2,-1,2,3,4].filter(function(v){return v!==t;}));
  var V=Math.pow(cv,t);
  var vStr=u7rat(Math.pow(bp[0],t),Math.pow(bp[1],t));
  var ans=Math.pow(cv,s);
  var ansStr=s>=0?u7rat(Math.pow(bp[0],s),Math.pow(bp[1],s)):u7rat(Math.pow(bp[1],-s),Math.pow(bp[0],-s));
  var cStr=u7rat(bp[0],bp[1]);
  var span=Math.max(2.5,t+0.6);
  var y1=Math.ceil(Math.max(V,Math.pow(cv,span))*1.2)+1;
  var fig=functionPlotSVG(function(x){return Math.pow(cv,x);},-2.5,span,-2,y1,{gx:1,gy:(y1>60?25:5),labelX:true,labelY:true,points:[[t,V]]});
  var q=numq("The graph of \\(y = c^{x}\\) is shown, and it passes through the marked point \\("+t+", "+vStr+"\\). Determine the value of the function when \\(x = "+s+"\\).",
    ans,Math.max(0.01,Math.abs(ans)*0.002),
    "The marked point lies on the graph, so \\("+vStr+" = c^{"+t+"}\\), and taking the "+(t===2?"square":"cube")+" root gives \\(c = "+cStr+"\\). Then at \\(x = "+s+"\\): \\[ y = \\left("+cStr+"\\right)^{"+s+"} = "+ansStr+(Number.isInteger(ans)?"":" \\approx "+fmt(ans,4))+" \\] The value of the function is <b>\\("+ansStr+"\\)</b>.",
    {bp:bp,t:t,s:s});
  q.figure=fig;
  return q;
});

/* Bimodal build additions (Nov 19, 2026): one written-form entry for Unit 7 (4 marks), on indicator 4.28, which has thin written coverage in the unit. SME-flagged for the specialist pass. */

// LEVELBASIS: u7-wcr-log-time=taught procedure, multi-step
E("u7-wcr-log-time",7,["4.28"],2,"gen",function(){
  var f=0,M=0,N0=0,t=0,tries=0,logM=0,logF=0,ans=0;
  do{
    f=pick([1.2,1.25,1.4,1.5,1.6,1.75,2.5,3.5]);
    M=pick([7,9,11,13,17,19,23,27,29,37,39,43]);
    N0=pick([50,80,120,200,250,400,500,1000]);
    t=Math.log(M)/Math.log(f);
    logM=Math.round(Math.log10(M)*10000)/10000;
    logF=Math.round(Math.log10(f)*10000)/10000;
    ans=Math.round((logM/logF)*100)/100;
    tries++;
  }while(tries<200&&(t<1.2||t>14||Math.abs(t-Math.round(t))<0.08));
  var target=N0*M,pct=Math.round((f-1)*100);
  return numq("A bacteria culture starts with "+N0+" cells. The number of cells increases by "+pct+"% every hour. After how many hours will the culture contain "+target+" cells? Give your answer to two decimal places.",
    ans,0.02,
    "The growth factor each hour is \\(1 + "+fmt(f-1,2)+" = "+fmt(f,2)+"\\), and the culture must grow by a factor of \\(\\frac{"+target+"}{"+N0+"} = "+M+"\\). The bases cannot be written as rational powers of one another, so use logarithms:"+
    "\\[ \\begin{aligned} "+N0+" ("+fmt(f,2)+")^{t} &= "+target+" \\\\ ("+fmt(f,2)+")^{t} &= "+M+" \\\\ t \\log "+fmt(f,2)+" &= \\log "+M+" \\\\ t &= \\frac{\\log "+M+"}{\\log "+fmt(f,2)+"} \\\\ t &\\approx \\frac{"+fmt(logM,4)+"}{"+fmt(logF,4)+"} \\\\ t &\\approx "+fmtF(ans,2)+" \\end{aligned} \\]"+
    "The culture contains "+target+" cells after about <b>"+fmtF(ans,2)+" hours</b>.",
    {f:f,M:M,N0:N0});
});
