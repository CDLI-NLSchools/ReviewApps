// Math 3201 Unit 8 Counting Methods question bank
// CRMARKS: u8-arrange-all=1
// CRMARKS: u8-comb-r=1
// CRMARKS: u8-comb-two-group=2
// CRMARKS: u8-committee-atleast=3
// CRMARKS: u8-factorial-equation=2
// CRMARKS: u8-factorial-value=1
// CRMARKS: u8-fcp-cases=3
// CRMARKS: u8-fcp-context=1
// CRMARKS: u8-fcp-pattern=1
// CRMARKS: u8-fcp-restricted=3
// CRMARKS: u8-fixed-position=2
// CRMARKS: u8-identical-perm=2
// CRMARKS: u8-mixed-roles=2
// CRMARKS: u8-pathways=2
// CRMARKS: u8-pathways-context=3
// CRMARKS: u8-perm-or-comb=1
// CRMARKS: u8-perm-r=1
// CRMARKS: u8-together-apart=3
// CRMARKS: u8-tree-diagram=1
// CRMARKS: u8-tree-outcomes=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-assumptions=2
// CRMARKS: u8-perm-strategy=2
// CRMARKS: u8-identical-effect=2
// CRMARKS: u8-order-matters=2
// CRMARKS: u8-comb-strategy=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-assumptions=b
// BIMODAL: u8-perm-strategy=b
// BIMODAL: u8-identical-effect=b
// BIMODAL: u8-order-matters=b
// BIMODAL: u8-comb-strategy=b
// Level 2 depth build, December 4, 2026: one new regular Level 2
// entry for each of Unit 8's nine fragile indicators (9.17, 9.18,
// 9.20, 9.21, 9.22, 9.25, 9.26, 9.27, 9.31) and its two indicators
// with no Level 2 carrier (9.16, 9.29), each verified against the
// assembled bank beforehand. Each new entry lifts its indicator to
// regular depth at least 2 with a Level 2 carrier; for 9.16, 9.17,
// 9.18, 9.20, 9.25, 9.27, 9.29 and 9.31 it is the first Level 2
// carrier.
// CRMARKS: u8-organizer-missing=2
// CRMARKS: u8-cases-product=2
// CRMARKS: u8-assumption-cost=2
// CRMARKS: u8-factorial-extend=2
// CRMARKS: u8-factorial-fraction-flip=2
// CRMARKS: u8-perm-equation=2
// CRMARKS: u8-perm-strategy-apply=2
// CRMARKS: u8-identical-count=2
// CRMARKS: u8-identical-effect-pair=2
// CRMARKS: u8-order-pair=2
// CRMARKS: u8-comb-strategy-why=2
// BIMODAL: u8-cases-product=a
// BIMODAL: u8-factorial-fraction-flip=a
// BIMODAL: u8-assumption-cost=b
// BIMODAL: u8-perm-strategy-apply=b
// BIMODAL: u8-identical-effect-pair=b
// BIMODAL: u8-order-pair=b
// BIMODAL: u8-comb-strategy-why=b
/* ================= Unit 8: Counting Methods ================= */
function fact(n){var f=1;for(var i=2;i<=n;i++)f*=i;return f;}
function nPr(n,r){return fact(n)/fact(n-r);}
function nCr(n,r){return fact(n)/(fact(r)*fact(n-r));}

/* --- graphic organizers and the counting principle (9.16, 9.17, 9.18, 9.19) --- */
// LEVELBASIS: u8-tree-diagram=one cued step
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u8-fixed-position
// CONTEXT: u8-perm-r
// CONTEXT: u8-together-apart
// CONTEXT: u8-comb-two-group
// CONTEXT: u8-committee-atleast
// CONTEXT: u8-mixed-roles
// CONTEXT: u8-pathways-context
// CONTEXT: u8-tree-diagram
// CONTEXT: u8-fcp-context
// CONTEXT: u8-arrange-all
// CONTEXT: u8-identical-perm
// CONTEXT: u8-identical-count
// CONTEXT: u8-comb-r
// CONTEXT: u8-organizer-missing
// CONTEXT: u8-fcp-pattern
E("u8-tree-diagram",8,["9.16"],1,"gen",function(){
  var use3=Math.random()<0.6;
  var ctx=pick([
    {parts:use3?[[ri(2,5),"shirts"],[ri(2,5),"pairs of pants"],[ri(2,4),"hats"]]:[[ri(2,5),"shirts"],[ri(2,5),"pairs of pants"]],lead:"An outfit is built from"},
    {parts:use3?[[ri(2,5),"mains"],[ri(2,5),"sides"],[ri(2,4),"drinks"]]:[[ri(2,5),"mains"],[ri(2,5),"sides"]],lead:"A meal is built from"},
    {parts:use3?[[ri(2,4),"bus routes"],[ri(2,4),"ferry crossings"],[ri(2,3),"taxi companies"]]:[[ri(2,4),"bus routes"],[ri(2,4),"ferry crossings"]],lead:"A trip is built from"},
    {parts:use3?[[ri(2,6),"symbols in the first position"],[ri(2,6),"symbols in the second position"],[ri(2,5),"symbols in the third position"]]:[[ri(2,6),"symbols in the first position"],[ri(2,6),"symbols in the second position"]],lead:"A code wheel uses"}
  ]);
  var desc=ctx.parts.map(function(p){return p[0]+" "+p[1];});
  var descText=desc.length===2?desc.join(" and "):desc[0]+", "+desc[1]+" and "+desc[2];
  var counts=ctx.parts.map(function(p){return p[0];});
  var total=counts.reduce(function(x,y){return x*y;},1);
  var titles=ctx.parts.map(function(pp,ix){var t=pp[1];if(t.indexOf("symbols in the ")===0)return "Position "+(ix+1);if(t.indexOf("pairs of ")===0)t=t.slice(9);return t.charAt(0).toUpperCase()+t.slice(1);});
  var q=numq(ctx.lead+" "+descText+". A tree diagram is used to organize the choices. How many different outcomes does the tree have?",
    total,0.001,
    "Each stage of the tree multiplies the number of branches: "+counts.join(" × ")+" = "+total+" outcomes. The tree makes the multiplication visible: every choice at one stage is paired with every choice at the next.",
    {lead:ctx.lead,stages:counts.length});
  var tf=treeSVG(ctx.parts.map(function(pp,ix){var opts=[];for(var jj=1;jj<=pp[0];jj++)opts.push(""+jj);return {title:titles[ix],options:opts};}),{maxLeaves:48});
  if(tf)q.figure=tf;
  return q;
});
// LEVELBASIS: u8-tree-outcomes=one cued step
E("u8-tree-outcomes",8,["9.16"],1,"gen",function(){
  function coinDie(){
    var conds=[],side,d,v,k;
    ["H","T"].forEach(function(s){var sn=s==="H"?"head":"tail";
      conds.push({d:"a "+sn+" and an even number",f:function(o){return o[0]===s&&+o[1]%2===0;}});
      conds.push({d:"a "+sn+" and an odd number",f:function(o){return o[0]===s&&+o[1]%2===1;}});
      for(v=1;v<=6;v++){(function(vv){conds.push({d:"a "+sn+" and a "+vv,f:function(o){return o[0]===s&&+o[1]===vv;}});})(v);}
    });
    for(k=2;k<=5;k++){(function(kk){conds.push({d:"a head and a number greater than "+kk,f:function(o){return o[0]==="H"&&+o[1]>kk;}});})(k);}
    for(k=3;k<=6;k++){(function(kk){conds.push({d:"a tail and a number less than "+kk,f:function(o){return o[0]==="T"&&+o[1]<kk;}});})(k);}
    conds.push({d:"a prime number on the die (either coin result)",f:function(o){return [2,3,5].indexOf(+o[1])>=0;}});
    return {desc:"A coin is tossed and then a standard die is rolled",stages:[["H","T"],["1","2","3","4","5","6"]],titles:["Coin","Die"],lf:function(pp){return pp[0]+pp[1];},conds:conds};
  }
  function diceDice(){
    var conds=[],s,k;
    for(s=5;s<=9;s++){(function(ss){conds.push({d:"a total of "+ss,f:function(o){return +o[0]+ +o[1]===ss;}});})(s);}
    for(k=8;k<=10;k++){(function(kk){conds.push({d:"a total greater than "+kk,f:function(o){return +o[0]+ +o[1]>kk;}});})(k);}
    conds.push({d:"doubles (the same number on both dice)",f:function(o){return o[0]===o[1];}});
    conds.push({d:"two even numbers",f:function(o){return +o[0]%2===0&&+o[1]%2===0;}});
    conds.push({d:"two odd numbers",f:function(o){return +o[0]%2===1&&+o[1]%2===1;}});
    conds.push({d:"one even and one odd number",f:function(o){return (+o[0]%2)!==(+o[1]%2);}});
    conds.push({d:"a larger number on the first die than on the second",f:function(o){return +o[0]>+o[1];}});
    return {desc:"Two standard dice are rolled",stages:[["1","2","3","4","5","6"],["1","2","3","4","5","6"]],titles:["First die","Second die"],lf:function(pp){return "("+pp[0]+", "+pp[1]+")";},conds:conds};
  }
  function spinnerCoin(){
    var conds=[],v;
    ["H","T"].forEach(function(s){var sn=s==="H"?"head":"tail";
      conds.push({d:"a "+sn+" and an odd number",f:function(o){return o[1]===s&&+o[0]%2===1;}});
      conds.push({d:"a "+sn+" and an even number",f:function(o){return o[1]===s&&+o[0]%2===0;}});
      conds.push({d:"a "+sn+" and a number greater than 2",f:function(o){return o[1]===s&&+o[0]>2;}});
      for(v=1;v<=4;v++){(function(vv){conds.push({d:"a "+sn+" and a "+vv,f:function(o){return o[1]===s&&+o[0]===vv;}});})(v);}
    });
    return {desc:"A spinner numbered 1 to 4 is spun and then a coin is tossed",stages:[["1","2","3","4"],["H","T"]],titles:["Spinner","Coin"],lf:function(pp){return pp[0]+pp[1];},conds:conds};
  }
  var T=pick([coinDie(),diceDice(),spinnerCoin()]);
  var cond=pick(T.conds),count=0,totalOut=0;
  T.stages[0].forEach(function(x){T.stages[1].forEach(function(y){totalOut++;if(cond.f([x,y]))count++;});});
  var q=numq(T.desc+". Using a tree diagram (or an organized list), how many outcomes show "+cond.d+"?",
    count,0.001,
    "The tree has "+T.stages[0].length+" × "+T.stages[1].length+" = "+totalOut+" outcomes in total. Following only the branches that match the condition gives "+count+" of them. An organized count beats guessing: list the matching first-stage results and count the second-stage results that complete each one.",
    {t:T.desc.slice(0,14),cond:cond.d});
  q.figure=treeSVG(T.stages.map(function(st,ix){return {title:T.titles[ix],options:st};}),{leafLabel:T.lf});
  return q;
});
// LEVELBASIS: u8-fcp-pattern=one cued step
E("u8-fcp-pattern",8,["9.17"],1,"gen",function(){
  if(Math.random()<0.5){
    var k=pick([2,3,4,5,6]),m=pick([5,6,7,8].filter(function(x){return x!==k;}));
    return mcq("A spinner with "+k+" sections is spun repeatedly. Spinning once gives "+k+" outcomes, spinning twice gives "+Math.pow(k,2)+", and spinning three times gives "+Math.pow(k,3)+". Following this pattern, how many outcomes are there for "+m+" spins?",
      MV(Math.pow(k,m)),[MV(k*m),MV(k+m),MV(Math.pow(m,k))],
      "Each extra spin multiplies the count by "+k+" again: the counts are powers of "+k+", so "+m+" spins give \\("+k+"^{"+m+"} = "+Math.pow(k,m)+"\\) outcomes. This repeated multiplication is the Fundamental Counting Principle in action.",{k:k,m:m});
  }
  var a=ri(2,5),b=ri(2,6),s=pick([2,3,4,5]);
  return mcq("A sandwich counter offers "+a+" kinds of bread and "+b+" fillings. A tree diagram shows "+a+" × "+b+" = "+(a*b)+" sandwiches. The counter then adds "+s+" kinds of sauce. What is the correct way to count the new total?",
    "Multiply the previous total by "+s+": "+(a*b)+" × "+s+" = "+(a*b*s),
    ["Add the choices: "+a+" + "+b+" + "+s+" = "+(a+b+s)+", all at once","Multiply only the newest choices: "+s+" × "+s+" = "+(s*s),"Add "+s+" to the previous total: "+(a*b)+" + "+s+" = "+(a*b+s)+" in all"],
    "Adding a stage to a counting problem multiplies the total by the number of choices at that stage; it never adds them. Generalizing this pattern from small cases is exactly how the Fundamental Counting Principle is built.",{a:a,b:b,s:s});
});
// LEVELBASIS: u8-assumptions=recognition test
E("u8-assumptions",8,["9.18"],1,"var",varset([
  function(){return mcq("A student counts the possible three-letter codes from the alphabet as 26 × 26 × 26. What <b>assumption</b> is built into this count?",
    "Letters are allowed to repeat in the code",
    ["The code cannot contain any vowels","Each position must use a different letter","The order of the letters in the code does not matter"],
    "Using 26 choices at every position, including positions after a letter has already been used, only works if repetition is allowed. If letters could not repeat, the count would be 26 × 25 × 24. Naming the assumption matters because the count collapses if the assumption is false.",{});},
  function(){return mcq("A student counts outfits as 4 shirts × 3 pants × 2 hats = 24 outfits. What <b>assumption</b> does this count make?",
    "Every shirt can be worn with every pair of pants and every hat; there are no clashes or restrictions",
    ["The student already owns exactly 24 outfits, one for every combination the multiplication produces in total","Each item can be worn only once per week, so no shirt, pants or hat is ever repeated in an outfit","A hat must always be worn, so every outfit counted in the total includes one of the two hats"],
    "The multiplication pairs every choice at each stage with every choice at the others. If some shirt could not be worn with some pants, those branches would have to be removed and the product would overcount. The count is only as good as this no-restrictions assumption.",{});},
  function(){return mcq("A student counts the arrangements of 5 people in a line as 5! = 120. One <b>assumption</b> behind this count is that",
    "the 5 people are all different from one another, so swapping any two of them makes a new arrangement",
    ["the line must contain exactly 5 chairs, and each person must have a chair of their own to stand by in the line","no two of the people are friends, because friends standing together would count as one unit","the people are standing in alphabetical order, so only the arrangement in name order is counted"],
    "Factorial counting treats every swap as a new arrangement, which requires the people to be distinguishable. If two of the five were identical (like identical twins in matching outfits being treated as interchangeable), arrangements would have to be divided to correct the overcount.",{});}
]));
// LEVELBASIS: u8-fcp-context=one cued step
E("u8-fcp-context",8,["9.19"],1,"gen",function(){
  var T=pick(["pin","code","outfit","routes","menu","password"]);
  if(T==="pin"){var d=pick([4,5,6]);return numq("A bank PIN is "+d+" digits long, and digits may be repeated. How many different PINs are possible?",
    Math.pow(10,d),0.001,"Each of the "+d+" positions has 10 choices, and digits may repeat, so the Fundamental Counting Principle gives \\(10^{"+d+"} = "+Math.pow(10,d)+"\\) PINs.",{T:T});}
  if(T==="code"){var L=pick([2,3]),D=pick([2,3]);return numq("A product code consists of "+L+" letter(s) followed by "+D+" digit(s). Letters and digits may both be repeated. How many different codes are possible?",
    Math.pow(26,L)*Math.pow(10,D),0.001,"Multiply the choices at each position: 26 choices for each of the "+L+" letter positions and 10 for each of the "+D+" digit positions: \\(26^{"+L+"} \\times 10^{"+D+"} = "+(Math.pow(26,L)*Math.pow(10,D))+"\\) codes.",{T:T});}
  if(T==="outfit"){var a=ri(3,6),b=ri(3,6),c=ri(2,4);return numq("A traveller packs "+a+" shirts, "+b+" pairs of pants and "+c+" jackets. Any shirt can be worn with any pants and any jacket. How many different outfits are possible?",
    a*b*c,0.001,"Multiply the independent choices: \\("+a+" \\times "+b+" \\times "+c+" = "+(a*b*c)+"\\) outfits.",{T:T});}
  if(T==="routes"){var a=ri(2,6),b=ri(2,6);return numq("To travel from town A to town C, a driver must pass through town B. There are "+a+" roads from A to B and "+b+" roads from B to C. How many different routes from A to C are there?",
    a*b,0.001,"Each first-leg road can be paired with each second-leg road: \\("+a+" \\times "+b+" = "+(a*b)+"\\) routes.",{T:T});}
  if(T==="menu"){var a=ri(2,5),b=ri(3,7),c=ri(2,5);return numq("A diner offers "+a+" appetizers, "+b+" main courses and "+c+" desserts. A meal consists of one of each. How many different meals are possible?",
    a*b*c,0.001,"Multiply the choices for the three independent courses: \\("+a+" \\times "+b+" \\times "+c+" = "+(a*b*c)+"\\) meals.",{T:T});}
  var len=pick([3,4]);return numq("A password is "+len+" characters long. Each character can be any digit or any lowercase letter (36 choices), and characters may repeat. How many different passwords are possible?",
    Math.pow(36,len),0.001,"Each of the "+len+" positions has 36 choices with repetition allowed: \\(36^{"+len+"} = "+Math.pow(36,len)+"\\) passwords.",{T:T});
});
function enumNums(D,L,pred,unitFixed){
  var count=0;
  function rec(pos,used,val,units){
    if(pos===L){if(pred(val)&&(unitFixed===null||units===unitFixed))count++;return;}
    for(var i=0;i<D.length;i++){var d=D[i];
      if(used.indexOf(d)>=0)continue;
      if(pos===0&&d===0&&L>1)continue;
      rec(pos+1,used.concat([d]),val*10+d,pos===L-1?d:units);
    }
  }
  rec(0,[],0,null);return count;
}
function rangeDigits(a,b){var D=[];for(var i=a;i<=b;i++)D.push(i);return D;}
// LEVELBASIS: u8-fcp-restricted=taught procedure, multi-step
E("u8-fcp-restricted",8,["9.19"],2,"gen",function(){
  var T=pick(["digitsNoZero","digitsZero","mult5","plate","pin","code","people"]);
  var J=" Justification for Level 3: the restriction changes the stage counts or forces a case split, so the counting has to be restructured before any multiplication.";
  if(T==="digitsNoZero"){
    var set=pick([[1,9],[1,8],[1,7],[1,6],[2,9]]),D=rangeDigits(set[0],set[1]),m=D.length;
    var L=m>=7?pick([3,4]):3,even=Math.random()<0.5;
    var pc=D.filter(function(d){return even?d%2===0:d%2===1;}).length;
    var factors=[pc];for(var i=1;i<L;i++)factors.push(m-i);
    var ans=factors.reduce(function(x,y){return x*y;},1);
    return numq(L+"-digit numbers are formed from the digits "+set[0]+" to "+set[1]+", with no digit repeated. How many of these numbers are <b>"+(even?"even":"odd")+"</b>?",
      ans,0.001,"Fill the most restricted position first: the units digit must be "+(even?"even":"odd")+", giving "+pc+" choices from this set. Each remaining position then loses one choice as digits are used: "+factors.join(" × ")+" = "+ans+". Filling left to right without planning runs into trouble at the units position."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),set:set.join("-"),L:L,even:even});
  }
  if(T==="digitsZero"){
    var setZ=pick([[0,9],[0,8],[0,7]]),DZ=rangeDigits(setZ[0],setZ[1]),mz=DZ.length,evenZ=Math.random()<0.5;
    var pred=evenZ?function(v){return v%2===0;}:function(v){return v%2===1;};
    var totZ=enumNums(DZ,3,pred,null);
    if(evenZ){
      var case0=enumNums(DZ,3,pred,0),caseR=totZ-case0;
      var ec=DZ.filter(function(d){return d%2===0&&d!==0;}).length;
      return numq("Three-digit numbers are formed from the digits 0 to "+setZ[1]+", with no digit repeated. How many of these numbers are <b>even</b>?",
        totZ,0.001,"Split into cases, because 0 behaves differently in the units and hundreds positions. Ends in 0: the hundreds digit has "+(mz-1)+" choices and the tens digit "+(mz-2)+", giving "+case0+" numbers. Ends in an even digit other than 0 ("+ec+" choices): the hundreds digit cannot be 0 or the units digit ("+(mz-2)+" choices) and the tens digit has "+(mz-2)+", giving "+caseR+" numbers. Total: "+case0+" + "+caseR+" = "+totZ+"."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),set:setZ.join("-")});
    }
    var oc=DZ.filter(function(d){return d%2===1;}).length;
    return numq("Three-digit numbers are formed from the digits 0 to "+setZ[1]+", with no digit repeated. How many of these numbers are <b>odd</b>?",
      totZ,0.001,"Fill the units position first: "+oc+" odd digits are available. The hundreds digit cannot be 0 or the units digit ("+(mz-2)+" choices), and the tens digit has "+(mz-2)+" choices. Total: "+oc+" × "+(mz-2)+" × "+(mz-2)+" = "+totZ+"."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),set:setZ.join("-")});
  }
  if(T==="mult5"){
    var mset=pick([[[1,9],4],[[1,8],3],[[0,9],3]]);
    var DM=rangeDigits(mset[0][0],mset[0][1]),LM=mset[1];
    var predM=function(v){return v%5===0;};
    var u5=enumNums(DM,LM,predM,5),u0=DM.indexOf(0)>=0?enumNums(DM,LM,predM,0):0,totM=u5+u0;
    return numq(LM+"-digit numbers are formed from the digits "+mset[0][0]+" to "+mset[0][1]+", with no digit repeated. How many of these numbers are <b>multiples of 5</b>?",
      totM,0.001,"A multiple of 5 must end in 0 or 5, so split by the units digit. Ending in 5: fixing the units digit leaves the other positions to be filled from the remaining digits (with the leading digit never 0): "+u5+" numbers."+(u0>0?" Ending in 0: "+u0+" numbers.":" The set has no 0, so this is the only case.")+" Total: "+totM+"."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction"))});
  }
  if(T==="plate"){
    var Lp=pick([2,3]),Dp=pick([2,3]),rule=pick(["lettersNR","bothNR","digitsNR"]);
    var lf=rule==="digitsNR"?Math.pow(26,Lp):nPr(26,Lp),df=rule==="lettersNR"?Math.pow(10,Dp):nPr(10,Dp);
    var ruleText=rule==="lettersNR"?"The letters cannot repeat, but the digits may repeat":rule==="bothNR"?"Neither the letters nor the digits can repeat":"The letters may repeat, but the digits cannot repeat";
    return numq("A licence plate has "+Lp+" letters followed by "+Dp+" digits. "+ruleText+". How many different plates are possible?",
      lf*df,0.001,"Count the two halves with their own rules: the letters give "+lf+" possibilities and the digits give "+df+", and the halves are independent, so multiply: "+(lf*df)+". Positions where repetition is banned shrink (26, 25, ...) while positions allowing it stay constant."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),Lp:Lp,Dp:Dp,rule:rule});
  }
  if(T==="pin"){
    var lenp=pick([4,5,6]),valp=nPr(10,lenp),facp=[];for(var i=0;i<lenp;i++)facp.push(10-i);
    return numq("A PIN is "+lenp+" digits long and no digit may be repeated. How many different PINs are possible?",
      valp,0.001,"Each position loses a choice as digits are used up: "+facp.join(" × ")+" = "+valp+". (A PIN may start with 0, so the first position keeps all 10 choices.)"+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),len:lenp});
  }
  if(T==="code"){
    var ac=pick([2,3]),bc=pick([1,2]),dNR=Math.random()<0.5;
    var lv=nPr(26,ac),dv=dNR?nPr(10,bc):Math.pow(10,bc);
    return numq("A code consists of "+ac+" letters (no letter repeated) followed by "+bc+" digit(s)"+(dNR?" (no digit repeated)":" (digits may repeat)")+". How many different codes are possible?",
      lv*dv,0.001,"The letters contribute "+lv+" possibilities ("+ac+" shrinking choices from 26) and the digits contribute "+dv+", so the total is "+(lv*dv)+". The two parts follow different repetition rules and must be counted separately."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),ac:ac,bc:bc,dNR:dNR});
  }
  var np=pick([5,6,7]),valpp=(np-2)*fact(np-1);
  return numq(np+" people are arranging themselves in a line. In how many arrangements is one particular person <b>not</b> at either end?",
    valpp,0.001,"Place the restricted person first: they have "+(np-2)+" allowed positions (any except the two ends). The other "+(np-1)+" people then arrange freely in \\("+(np-1)+"! = "+fact(np-1)+"\\) ways. Total: \\("+(np-2)+" \\times "+fact(np-1)+" = "+valpp+"\\)."+J,{T:T,shape:((T==="people")?"people-ends":((T==="plate"||T==="pin"||T==="code")?"plain-codes":"digit-restriction")),n:np});
});
// LEVELBASIS: u8-fcp-cases=taught procedure, multi-step
E("u8-fcp-cases",8,["9.19"],2,"gen",function(){
  var T=pick(["either","startletter","mixed"]);
  var J=" Justification for Level 3: choosing between multiplying (choices in sequence) and adding (either/or cases) at each step is a structural decision, not a formula recall.";
  if(T==="either"){
    var thing=pick(["locker code","bike lock code","gym pass code","storage unit code"]);
    var a=pick([2,3,4]),b=pick([2,3,4,5]),v1=Math.pow(26,a),v2=Math.pow(10,b);
    return numq("A "+thing+" is in one of two formats: either "+a+" letters (repeats allowed) or "+b+" digits (repeats allowed). How many different codes are possible in total?",
      v1+v2,0.001,"The two formats are alternatives, so count each and add: \\(26^{"+a+"} = "+v1+"\\) letter codes and \\(10^{"+b+"} = "+v2+"\\) digit codes, for a total of "+(v1+v2)+"."+J,{T:T,thing:thing});
  }
  if(T==="startletter"){
    var X=pick(["Z","B","M","S"]),d=pick([2,3]);
    return numq("A code consists of one letter followed by "+d+" digits (repeats allowed). How many codes begin with a vowel or with the letter "+X+"?",
      6*Math.pow(10,d),0.001,"The first letter can be any of the 5 vowels or the letter "+X+": 6 choices, and no letter is both, so the cases do not overlap. Each digit position then has 10 choices: \\(6 \\times 10^{"+d+"} = "+(6*Math.pow(10,d))+"\\)."+J,{T:T,X:X});
  }
  var a1=pick([1,2]),b1=pick([2,3]),b2=pick([2,3]),a2=pick([1,2]);
  var w1=Math.pow(26,a1)*Math.pow(10,b1),w2=Math.pow(10,b2)*Math.pow(26,a2);
  return numq("A code is in one of two formats: either "+a1+" letter(s) followed by "+b1+" digits, or "+b2+" digits followed by "+a2+" letter(s). Repeats are allowed throughout. How many different codes are possible in total?",
    w1+w2,0.001,"Count each format with the counting principle and add the alternatives: format one gives \\(26^{"+a1+"} \\times 10^{"+b1+"} = "+w1+"\\) and format two gives \\(10^{"+b2+"} \\times 26^{"+a2+"} = "+w2+"\\), for a total of "+(w1+w2)+"."+J,{T:T});
});
/* --- factorials (9.20, 9.21, 9.22) --- */
// LEVELBASIS: u8-factorial-value=one cued step
E("u8-factorial-value",8,["9.20"],1,"gen",function(){
  var verb=pick(["Determine the value of","Evaluate"]);
  var shape=pick(["plain","times","plusone","minusprev","plusprev"]);
  if(shape==="plain"){
    var n=pick([0,1,2,3,4,5,6,7,8,9]);
    return numq(verb+" \\("+n+"!\\).",
      fact(n),0.001,(n<=1?"By definition, \\("+n+"! = 1\\): the empty product and the single factor both give 1, a convention that keeps the permutation and combination formulas working.":"\\("+n+"! = "+Array.from({length:n},function(_,i){return n-i;}).join(" \\times ")+" = "+fact(n)+"\\). A factorial multiplies the whole numbers from "+n+" down to 1."),{shape:shape,n:n});
  }
  if(shape==="times"){
    var k=pick([2,3,4]),n2=pick([3,4,5,6]);
    return numq(verb+" \\("+k+" \\times "+n2+"!\\).",
      k*fact(n2),0.001,"Work out the factorial first: \\("+n2+"! = "+fact(n2)+"\\), then multiply by "+k+": \\("+k+" \\times "+fact(n2)+" = "+(k*fact(n2))+"\\).",{shape:shape,n:n2,k:k});
  }
  if(shape==="plusone"){
    var n3=pick([1,2,3,4,5,6,7]);
    return numq(verb+" \\(("+n3+" + 1)!\\).",
      fact(n3+1),0.001,"Simplify inside first: \\(("+n3+" + 1)! = "+(n3+1)+"! = "+fact(n3+1)+"\\).",{shape:shape,n:n3});
  }
  if(shape==="minusprev"){
    var n4=pick([3,4,5,6,7]);
    return numq(verb+" \\("+n4+"! - "+(n4-1)+"!\\).",
      fact(n4)-fact(n4-1),0.001,"Evaluate each factorial: \\("+n4+"! = "+fact(n4)+"\\) and \\("+(n4-1)+"! = "+fact(n4-1)+"\\), so the difference is \\("+fact(n4)+" - "+fact(n4-1)+" = "+(fact(n4)-fact(n4-1))+"\\).",{shape:shape,n:n4});
  }
  var n5=pick([3,4,5,6,7]);
  return numq(verb+" \\("+n5+"! + "+(n5-1)+"!\\).",
    fact(n5)+fact(n5-1),0.001,"Evaluate each factorial: \\("+n5+"! = "+fact(n5)+"\\) and \\("+(n5-1)+"! = "+fact(n5-1)+"\\), so the sum is \\("+fact(n5)+" + "+fact(n5-1)+" = "+(fact(n5)+fact(n5-1))+"\\).",{shape:shape,n:n5});
});
// LEVELBASIS: u8-factorial-fraction=taught procedure, multi-step
E("u8-factorial-fraction",8,["9.21"],2,"gen",function(){
  if(Math.random()<0.5){
    var m=pick([2,3,4,5,6,7]),k=pick([1,2,3]),n=m+k,val=1,i;
    for(i=m+1;i<=n;i++)val*=i;
    var prod=[];for(i=n;i>m;i--)prod.push(i);
    var askV=pick([["Simplify"," and give its value."],["Evaluate","."],["Calculate","."]]);
    return numq(askV[0]+" \\(\\frac{"+n+"!}{"+m+"!}\\)"+askV[1],
      val,0.001,"Expand and cancel the shared factors: \\(\\frac{"+n+"!}{"+m+"!} = "+prod.join(" \\times ")+" = "+val+"\\). Everything from "+m+" down cancels between the numerator and the denominator.",{n:n,m:m,shape:"numeric"});
  }
  var shape=pick(["p1","p2","p3","n1","p2b","n1b","n2","p4","two","pmix","p3b","n2b","three","p5","n3"]);
  if(shape==="p1")return mcq("Simplify \\(\\frac{(n + 1)!}{n!}\\).",
    MV("n + 1"),[MV("n"),MV("1"),MV("(n + 1) \\times n")],
    "Expand the numerator one step: \\((n + 1)! = (n + 1) \\times n!\\), so the \\(n!\\) cancels and only \\(n + 1\\) remains.",{shape:"symbolic"});
  if(shape==="p2")return mcq("Simplify \\(\\frac{(n + 2)!}{n!}\\).",
    MV("(n + 2)(n + 1)"),[MV("(n + 1) + 1"),MV("(n + 2)(n + 2)"),MV("2n + 3")],
    "Expand the numerator two steps: \\((n + 2)! = (n + 2)(n + 1) \\times n!\\), so the \\(n!\\) cancels and \\((n + 2)(n + 1)\\) remains.",{shape:"symbolic"});
  if(shape==="p3")return mcq("Simplify \\(\\frac{(n + 3)!}{(n + 1)!}\\).",
    MV("(n + 3)(n + 2)"),[MV("n + 3"),MV("(n + 3)(n + 2)(n + 1)"),MV("2n + 5")],
    "Expand the numerator down to the denominator: \\((n + 3)! = (n + 3)(n + 2) \\times (n + 1)!\\), so \\((n + 1)!\\) cancels and \\((n + 3)(n + 2)\\) remains.",{shape:"symbolic"});
  if(shape==="p2b")return mcq("Simplify \\(\\frac{(n + 2)!}{(n + 1)!}\\).",
    MV("n + 2"),[MV("n + 1"),MV("1"),MV("(n + 2)(n + 1)")],
    "Expand the numerator one step: \\((n + 2)! = (n + 2) \\times (n + 1)!\\), so the \\((n + 1)!\\) cancels and only \\(n + 2\\) remains.",{shape:"symbolic"});
  if(shape==="n1b")return mcq("Simplify \\(\\frac{(n - 1)!}{(n - 2)!}\\).",
    MV("n - 1"),[MV("n - 2"),MV("1"),MV("(n - 1)(n - 2)")],
    "Expand the numerator one step: \\((n - 1)! = (n - 1) \\times (n - 2)!\\), so the \\((n - 2)!\\) cancels and only \\(n - 1\\) remains.",{shape:"symbolic"});
  if(shape==="n2")return mcq("Simplify \\(\\frac{n!}{(n - 2)!}\\).",
    MV("n(n - 1)"),[MV("n - 1"),MV("n^2"),MV("n(n - 1)(n - 2)")],
    "Expand the numerator two steps: \\(n! = n(n - 1) \\times (n - 2)!\\), so the \\((n - 2)!\\) cancels and \\(n(n - 1)\\) remains.",{shape:"symbolic"});
  if(shape==="p4")return mcq("Simplify \\(\\frac{(n + 4)!}{(n + 2)!}\\).",
    MV("(n + 4)(n + 3)"),[MV("n + 4"),MV("(n + 4)(n + 3)(n + 2)"),MV("2n + 7")],
    "Expand the numerator down to the denominator: \\((n + 4)! = (n + 4)(n + 3) \\times (n + 2)!\\), so \\((n + 2)!\\) cancels and \\((n + 4)(n + 3)\\) remains.",{shape:"symbolic"});
  if(shape==="two")return mcq("Simplify \\(\\frac{(2n)!}{(2n - 1)!}\\).",
    MV("2n"),[MV("1"),MV("2n - 1"),MV("(2n)(2n - 1)")],
    "Expand the numerator one step: \\((2n)! = 2n \\times (2n - 1)!\\), so the \\((2n - 1)!\\) cancels and only \\(2n\\) remains.",{shape:"symbolic"});
  if(shape==="pmix")return mcq("Simplify \\(\\frac{(n + 1)!}{(n - 1)!}\\).",
    MV("(n + 1)n"),[MV("n + 1"),MV("n^2"),MV("(n + 1)n(n - 1)")],
    "Expand the numerator down to the denominator: \\((n + 1)! = (n + 1)n \\times (n - 1)!\\), so the \\((n - 1)!\\) cancels and \\((n + 1)n\\) remains.",{shape:"symbolic"});
  if(shape==="p3b")return mcq("Simplify \\(\\frac{(n + 3)!}{n!}\\).",
    MV("(n + 3)(n + 2)(n + 1)"),[MV("(n + 3)(n + 2)"),MV("(n + 2) + 1"),MV("(n + 3) + (n + 2) + (n + 1)")],
    "Expand the numerator three steps: \\((n + 3)! = (n + 3)(n + 2)(n + 1) \\times n!\\), so the \\(n!\\) cancels and \\((n + 3)(n + 2)(n + 1)\\) remains.",{shape:"symbolic"});
  if(shape==="n2b")return mcq("Simplify \\(\\frac{(n - 2)!}{(n - 3)!}\\).",
    MV("n - 2"),[MV("n - 3"),MV("1"),MV("(n - 2)(n - 3)")],
    "Expand the numerator one step: \\((n - 2)! = (n - 2) \\times (n - 3)!\\), so the \\((n - 3)!\\) cancels and only \\(n - 2\\) remains.",{shape:"symbolic"});
  if(shape==="three")return mcq("Simplify \\(\\frac{(3n)!}{(3n - 1)!}\\).",
    MV("3n"),[MV("1"),MV("3n - 1"),MV("(3n)(3n - 1)")],
    "Expand the numerator one step: \\((3n)! = 3n \\times (3n - 1)!\\), so the \\((3n - 1)!\\) cancels and only \\(3n\\) remains.",{shape:"symbolic"});
  if(shape==="p5")return mcq("Simplify \\(\\frac{(n + 5)!}{(n + 4)!}\\).",
    MV("n + 5"),[MV("n + 4"),MV("1"),MV("(n + 5)(n + 4)")],
    "Expand the numerator one step: \\((n + 5)! = (n + 5) \\times (n + 4)!\\), so the \\((n + 4)!\\) cancels and only \\(n + 5\\) remains.",{shape:"symbolic"});
  if(shape==="n3")return mcq("Simplify \\(\\frac{n!}{(n - 3)!}\\).",
    MV("n(n - 1)(n - 2)"),[MV("n(n - 1)"),MV("(n)(n)(n)"),MV("(n - 1) - 1")],
    "Expand the numerator three steps: \\(n! = n(n - 1)(n - 2) \\times (n - 3)!\\), so the \\((n - 3)!\\) cancels and \\(n(n - 1)(n - 2)\\) remains.",{shape:"symbolic"});
  return mcq("Simplify \\(\\frac{n!}{(n - 1)!}\\).",
    MV("n"),[MV("n - 1"),MV("1"),MV("n(n - 1)")],
    "Expand the numerator one step: \\(n! = n \\times (n - 1)!\\), so the \\((n - 1)!\\) cancels and only \\(n\\) remains.",{shape:"symbolic"});
});
// LEVELBASIS: u8-factorial-equation=taught procedure, multi-step
E("u8-factorial-equation",8,["9.22"],2,"gen",function(){
  var shapes=[
    function(){var n=pick([3,4,5,6,7,8,9]);return {eq:"n! = "+fact(n),ans:n,sol:"Read the value against the factorial sequence (3! = 6, 4! = 24, 5! = 120, 6! = 720, and so on): \\("+fact(n)+"\\) is \\("+n+"!\\), so \\(n = "+n+"\\)."};},
    function(){var n=pick([3,4,5,6,7,8,9]);return {eq:"\\frac{(n + 1)!}{n!} = "+(n+1),ans:n,sol:"Simplify first: \\(\\frac{(n + 1)!}{n!} = n + 1\\), so \\(n + 1 = "+(n+1)+"\\) and \\(n = "+n+"\\)."};},
    function(){var n=pick([4,5,6,7,8]);return {eq:"\\frac{n!}{(n - 2)!} = "+(n*(n-1)),ans:n,sol:"Expand: \\(\\frac{n!}{(n - 2)!} = n(n - 1)\\). Solve \\(n(n - 1) = "+(n*(n-1))+"\\): trying whole numbers, \\("+n+" \\times "+(n-1)+" = "+(n*(n-1))+"\\), so \\(n = "+n+"\\)."};},
    function(){var n=pick([3,4,5,6]);return {eq:"\\frac{(n + 2)!}{n!} = "+((n+2)*(n+1)),ans:n,sol:"Expand: \\(\\frac{(n + 2)!}{n!} = (n + 2)(n + 1)\\). Solve \\((n + 2)(n + 1) = "+((n+2)*(n+1))+"\\): \\("+(n+2)+" \\times "+(n+1)+" = "+((n+2)*(n+1))+"\\), so \\(n = "+n+"\\) (the negative root is rejected because factorials need whole numbers)."};},
    function(){var n=pick([3,4,5,6,7]);return {eq:"\\frac{(n + 1)!}{(n - 1)!} = "+((n+1)*n),ans:n,sol:"Expand: \\(\\frac{(n + 1)!}{(n - 1)!} = (n + 1)n\\). Solve \\((n + 1)n = "+((n+1)*n)+"\\): \\("+(n+1)+" \\times "+n+" = "+((n+1)*n)+"\\), so \\(n = "+n+"\\)."};},
    function(){var n=pick([4,5,6,7]);return {eq:"(n - 1)! = "+fact(n-1),ans:n,sol:"Match against the factorial sequence: \\("+fact(n-1)+" = "+(n-1)+"!\\), so \\(n - 1 = "+(n-1)+"\\) and \\(n = "+n+"\\)."};},
    function(){var n=pick([3,4,5,6]);return {eq:"\\frac{(n + 3)!}{(n + 1)!} = "+((n+3)*(n+2)),ans:n,sol:"Expand: \\(\\frac{(n + 3)!}{(n + 1)!} = (n + 3)(n + 2)\\). Solve \\((n + 3)(n + 2) = "+((n+3)*(n+2))+"\\): \\("+(n+3)+" \\times "+(n+2)+" = "+((n+3)*(n+2))+"\\), so \\(n = "+n+"\\)."};},
    function(){var n=pick([4,5,6,7]);return {eq:"\\frac{n!}{(n - 3)!} = "+(n*(n-1)*(n-2)),ans:n,sol:"Expand: \\(\\frac{n!}{(n - 3)!} = n(n - 1)(n - 2)\\). Testing whole numbers gives \\("+n+" \\times "+(n-1)+" \\times "+(n-2)+" = "+(n*(n-1)*(n-2))+"\\), so \\(n = "+n+"\\)."};},
    function(){var n=pick([3,4,5,6,7,8]);return {eq:"\\frac{(2n)!}{(2n - 1)!} = "+(2*n),ans:n,sol:"Simplify: \\(\\frac{(2n)!}{(2n - 1)!} = 2n\\), so \\(2n = "+(2*n)+"\\) and \\(n = "+n+"\\)."};},
    function(){var n=pick([3,4,5,6,7,8,9]);return {eq:"\\frac{(n + 2)!}{(n + 1)!} = "+(n+2),ans:n,sol:"Simplify: \\(\\frac{(n + 2)!}{(n + 1)!} = n + 2\\), so \\(n + 2 = "+(n+2)+"\\) and \\(n = "+n+"\\)." };}
  ];
  var s=pick(shapes)();
  return numq("Solve for the whole number \\(n\\): \\("+s.eq+"\\).",
    s.ans,0.001,s.sol,{eq:s.eq});
});
/* --- permutations (9.23, 9.24, 9.25) --- */
// LEVELBASIS: u8-arrange-all=one cued step
E("u8-arrange-all",8,["9.23"],1,"gen",function(){
  var ctx=pick([
    {n:pick([4,5,6,7,8,9]),what:"books are arranged in a row on a shelf",item:"books"},
    {n:pick([4,5,6,7,8]),what:"people stand in a line for a photo",item:"people"},
    {n:pick([5,6,7,8,9]),what:"different letters are arranged to form a string (all letters are different)",item:"letters"},
    {n:pick([4,5,6,7]),what:"cars are parked in a row of spots",item:"cars"},
    {n:pick([4,5,6,7,8]),what:"DVDs are arranged in a row on a shelf",item:"DVDs"},
    {n:pick([4,5,6,7]),what:"photos are hung in a row on a wall",item:"photos"},
    {n:pick([4,5,6]),what:"bikes are placed in a row in a rack",item:"bikes"},
    {n:pick([4,5,6,7]),what:"flags are raised on a row of poles",item:"flags"}
  ]);
  var ask=pick(["In how many different orders can","How many different arrangements are there of"]);
  return numq(ask+" "+ctx.n+" "+ctx.what+"?",
    fact(ctx.n),0.001,"All "+ctx.n+" "+ctx.item+" are used and every order is different, so the count is \\("+ctx.n+"! = "+fact(ctx.n)+"\\) (factorial notation: "+ctx.n+" choices for the first spot, "+(ctx.n-1)+" for the next, and so on).",{n:ctx.n,item:ctx.item});
});
// LEVELBASIS: u8-fixed-position=taught procedure, multi-step
E("u8-fixed-position",8,["9.23"],2,"gen",function(){
  var n=pick([4,5,6,7,8,9]),pos=pick(["end","first","last","second","centre"]);
  if(pos==="centre"&&n%2===0)pos="end";
  var ctx=pick([
    {w:"books on a shelf",noun:"book"},
    {w:"people in a line for a photo",noun:"person"},
    {w:"runners in the lanes of a final",noun:"runner"},
    {w:"students in a row of chairs",noun:"student"},
    {w:"flags on a row of poles",noun:"flag"}
  ]);
  var mult=pos==="end"?2:1,val=mult*fact(n-1);
  var posText=pos==="end"?"must be at one of the two ends":pos==="first"?"must be placed first (at the left end)":pos==="last"?"must be placed last (at the right end)":pos==="second"?"must be second from the left":"must be in the centre position";
  return numq(n+" "+ctx.w+" are being arranged. One particular "+ctx.noun+" "+posText+". How many arrangements are possible?",
    val,0.001,"Fix the restricted position first: there "+(pos==="end"?"are 2 choices for which end":"is 1 choice for the fixed position")+", and the remaining "+(n-1)+" arrange freely in \\("+(n-1)+"! = "+fact(n-1)+"\\) ways. Total: "+(pos==="end"?"\\(2 \\times "+fact(n-1)+" = "+val+"\\)":"\\("+val+"\\)")+".",{n:n,pos:pos});
});
// LEVELBASIS: u8-perm-r=taught procedure, multi-step
E("u8-perm-r",8,["9.24"],2,"gen",function(){
  var ctx=pick([
    {n:pick([8,9,10,11,12,13]),r:pick([2,3,4]),what:"runners in a race, how many ways can the first {r} finishing positions be filled"},
    {n:pick([6,7,8,9,10,11]),r:pick([2,3,4]),what:"club members, how many ways can an executive of {r} distinct roles be filled"},
    {n:pick([6,7,8,9,10,11]),r:pick([2,3,4]),what:"students, how many ways can {r} distinct awards be presented"},
    {n:pick([8,9,10,11,12,13]),r:pick([2,3,4,5]),what:"songs on a playlist, how many ways can the first {r} positions be ordered"}
  ]);
  var prod=[];for(var i=0;i<ctx.r;i++)prod.push(ctx.n-i);
  return numq("From "+ctx.n+" "+ctx.what.replace("{r}",ctx.r)+"?",
    nPr(ctx.n,ctx.r),0.001,"Order matters and no one can hold two positions, so this is a permutation: \\[ \\begin{aligned} _{"+ctx.n+"}P_{"+ctx.r+"} &= "+prod.join(" \\times ")+" \\\\ &= "+nPr(ctx.n,ctx.r)+" \\end{aligned} \\] The multiplication stops after "+ctx.r+" factors, one for each position filled.",{n:ctx.n,r:ctx.r});
});

// LEVELBASIS: u8-together-apart=taught procedure, multi-step
E("u8-together-apart",8,["9.24"],2,"gen",function(){
  var n=pick([5,6,7]),together=Math.random()<0.5;
  var names=shuffle(["Alex","Blair","Casey","Devon","Emery","Finley","Harper"].slice()).slice(0,2);
  var blockVal=fact(n-1)*2,total=fact(n);
  var ctx=pick(["people stand in a line for a photo","students line up for lunch","runners take their places in a row of lanes"]);
  if(together)return numq(n+" "+ctx+". In how many arrangements are "+names[0]+" and "+names[1]+" standing <b>next to each other</b>?",
    blockVal,0.001,"Glue the two people together as one block: the block plus the other "+(n-2)+" people make "+(n-1)+" objects, arranged in \\("+(n-1)+"! = "+fact(n-1)+"\\) ways, and the two people can swap inside the block (×2). Total: \\(2 \\times "+fact(n-1)+" = "+blockVal+"\\). Justification for Level 3: the condition is handled by restructuring the objects being counted, not by a direct formula.",{n:n,shape:"together"});
  return numq(n+" "+ctx+". In how many arrangements are "+names[0]+" and "+names[1]+" <b>not</b> next to each other?",
    total-blockVal,0.001,"Count the complement: there are \\("+n+"! = "+total+"\\) arrangements in total, and the arrangements where the two stand together number \\(2 \\times "+(n-1)+"! = "+blockVal+"\\) (treat the pair as one block). Subtracting: \\("+total+" - "+blockVal+" = "+(total-blockVal)+"\\). Justification for Level 3: the direct count is awkward, so the problem is solved by counting the opposite case.",{n:n,shape:"apart"});
});
// LEVELBASIS: u8-perm-strategy=recognition test
E("u8-perm-strategy",8,["9.25"],1,"var",varset([
  function(){return mcq("To count the ways to award 1st, 2nd and 3rd place among 8 runners, the efficient strategy is to multiply 8 × 7 × 6. Why does this work?",
    "Each place filled removes one runner from the choices for the next place: 8 choices, then 7, then 6",
    ["There are 3 places, so 8 is multiplied by itself 3 times, giving 8 × 8 × 8 for the three places","Factorials always begin at 8 in a race, because 8 is the number of runners entered in the event","The places are independent, so the choices should be added: 8 + 7 + 6 gives the total number of ways"],
    "A permutation is built position by position: once a runner takes 1st place they cannot also take 2nd, so the pool shrinks by one each time. Generalizing this shrinking-pool pattern gives the permutation formula.",{});},
  function(){return mcq("Why does the calculation of P(10, 3) stop after three factors (10 × 9 × 8) instead of using all of 10!?",
    "Only three positions are being filled; the remaining factors of 10! would arrange the people who were not chosen",
    ["Because 10! is too large to calculate, so the multiplication is stopped early to keep the numbers manageable","Because the last seven factors are all equal to 1, so including them would not change the value of the product at all","Because permutations never use more than three factors, no matter how many positions are being filled in total"],
    "P(n, r) fills r positions from n candidates. Here r = 3, so exactly three factors appear; in the formula \\(P(10, 3) = \\frac{10!}{7!}\\) the other factors cancel. The strategy generalizes: the number of factors equals the number of positions.",{});},
  function(){return mcq("Six finalists are to be arranged in finishing order, and one particular finalist must finish first. Which strategy counts the arrangements correctly?",
    "Fix that finalist in first place, then arrange the remaining 5 finalists freely: 1 × 5!",
    ["Arrange all 6 finalists (6!), then divide by 2 to account for the finalist who must finish first","Choose any of the 6 finalists for first place, then arrange the other 5 finalists","Arrange all 6 finalists and subtract the arrangements where she finishes last instead of first"],
    "A restriction is handled by dealing with the restricted position first: first place is forced (1 choice), and the other five positions are a free arrangement of 5. Choosing 'any of the 6' for first place ignores the restriction and counts all 6! orders.",{});}
]));
// LEVELBASIS: u8-identical-perm=taught procedure, multi-step
E("u8-identical-perm",8,["9.26"],2,"gen",function(){
  function fromCounts(total,counts){var d=1;counts.forEach(function(c){d*=fact(c);});return fact(total)/d;}
  var word=pick([null,null,"BANANA","BALLOON","OTTAWA"]);
  if(word){
    var countsMap={"BANANA":[[3,"A"],[2,"N"],[1,"B"]],"BALLOON":[[2,"L"],[2,"O"],[1,"B"],[1,"A"],[1,"N"]],"OTTAWA":[[2,"T"],[2,"A"],[1,"O"],[1,"W"]]};
    var cm=countsMap[word],total=cm.reduce(function(s,c){return s+c[0];},0),counts=cm.map(function(c){return c[0];});
    var denom=counts.map(function(c){return c+"!";}).join(" \\times ");
    return numq("How many different arrangements are there of the letters of the word "+word+"?",
      fromCounts(total,counts),0.001,"The word has "+total+" letters, but some repeat ("+cm.map(function(c){return c[0]+" "+c[1]+"'s";}).join(", ")+"). Divide the full factorial by the factorials of the repeats: \\[ \\begin{aligned} \\frac{"+total+"!}{"+denom+"} &= "+fromCounts(total,counts)+" \\end{aligned} \\] Swapping two identical letters does not create a new arrangement, which is why the division is needed.",{word:word});
  }
  var ctx=pick([
    {thing:"tiles in a row",groups:["red","blue","green"]},
    {thing:"beads on a string",groups:["red","white","black"]},
    {thing:"flags on a pole",groups:["blue","white","red"]},
    {thing:"books on a shelf",groups:["identical math texts","identical novels","identical atlases"]}
  ]);
  var g=pick([2,3]),counts=[],total=0,tries=0;
  while(tries++<40){counts=[];total=0;for(var i=0;i<g;i++){var c=ri(1,4);counts.push(c);total+=c;}
    if(total>=5&&total<=9&&counts.some(function(c){return c>=2;}))break;}
  if(total<5||total>9){counts=[2,3];total=5;g=2;}
  var descParts=counts.map(function(c,i){return c+" "+ctx.groups[i];});
  var descText=descParts.length===2?descParts.join(" and "):descParts[0]+", "+descParts[1]+" and "+descParts[2];
  var denom=counts.map(function(c){return c+"!";}).join(" \\times ");
  return numq("How many different arrangements are there of "+total+" "+ctx.thing+", made up of "+descText+"?",
    fromCounts(total,counts),0.001,"Start with \\("+total+"!\\) arrangements of "+total+" distinct items, then divide by the factorials of each identical group, since swapping identical items changes nothing: \\[ \\begin{aligned} \\frac{"+total+"!}{"+denom+"} &= "+fromCounts(total,counts)+" \\end{aligned} \\]",{g:g,total:total});
});
// LEVELBASIS: u8-identical-effect=recognition test
E("u8-identical-effect",8,["9.27"],1,"var",varset([
  function(){return mcq("Four different letters can be arranged in 24 ways. Two of the letters are now replaced by copies of a third letter, so the multiset has a pair of identical letters, and the count drops to 12. Why?",
    "Each arrangement was being counted twice, once for each order of the two identical letters, and those orders are no longer different",
    ["Identical letters cannot be arranged among themselves, so every arrangement that used the swapped pair becomes impossible and is removed","Two letters were removed from the set and replaced by nothing, so the shorter word that remains has far fewer arrangements","The count is halved because the word is shorter than it was, and halving is what always happens when a word loses letters from it"],
    "With distinct letters, swapping the two positions of the pair produced a different arrangement. Once the letters are identical, those swaps produce the same arrangement, so every arrangement has been double-counted and the total is divided by 2! = 2. This is the general effect of identical elements: the count is divided by the factorial of each repeat count.",{});},
  function(){return mcq("Which collection has <b>more</b> arrangements in a row?",
    "5 completely different books (120 arrangements)",
    ["5 books with one identical pair (60 arrangements)","5 books with two identical pairs (30 arrangements)","5 identical books (1 arrangement)"],
    "Distinct items maximize the count at 5! = 120. Every set of identical items divides that total by the factorial of its size: one pair divides by 2, two pairs divide by 2 × 2, and five identical books leave just one arrangement. Identical elements can only shrink the count, never grow it.",{});},
  function(){return mcq("A student claims that making two elements of a set identical could <b>increase</b> the number of permutations. The claim is wrong because",
    "identical elements merge arrangements that were previously different, so the count can only stay the same or decrease",
    ["permutations are only defined for numbers, not objects, so swapping objects was never part of the count at all","factorials always get bigger when elements repeat, because each repeated element adds another factor to the count","arrangements are counted with combinations instead, and combinations always give larger counts than permutations"],
    "When two elements become indistinguishable, every arrangement pairs up with the one that swaps them, and the pair collapses into one. Nothing new is created, so the total falls (here, it is divided by 2!). The student's claim reverses the effect.",{});}
]));
/* --- does order matter? (9.29) --- */
/* --- does order matter? (9.29) --- */
// LEVELBASIS: u8-order-matters=recognition test
E("u8-order-matters",8,["9.29"],1,"var",varset([
  function(){return mcq("A club with 10 members elects a president and a vice-president. Does <b>order matter</b> in this counting problem?",
    "Yes: the two roles are different, so electing Alex as president and Blair as vice-president is a different outcome from the reverse (a permutation)",
    ["No: the same two people are chosen either way, so it is a combination; the order their names are announced in does not change who holds office at all","No: order never matters when only two people are chosen, because a pair of names is just a set, and a set has no first or second member at all","Yes: order always matters in every counting problem, because items are always selected one at a time and the sequence is part of the result"],
    "Order matters whenever swapping two selected items produces a genuinely different result. Here a swap exchanges the roles, which is a different executive, so the count is a permutation: 10 × 9 = 90, not C(10, 2) = 45.",{});},
  function(){return mcq("A teacher chooses 3 of the 10 students in a class for a cleanup crew. Does <b>order matter</b> in this counting problem?",
    "No: the crew is the same set of 3 students regardless of the order they were picked in (a combination)",
    ["Yes: the first student picked becomes the crew leader, so the picking order decides who leads the crew","Yes: order always matters when people are chosen, because each person picked takes the next place in line","No: order never matters when more than two are chosen, because a group larger than two is always just a set"],
    "All three chosen students do the same job, so picking Alex, then Blair, then Casey gives the same crew as any other order of the same three. That makes it a combination: C(10, 3) = 120, not 10 × 9 × 8 = 720.",{});},
  function(){return mcq("Gold, silver and bronze medals are awarded in a race with 12 runners. Does <b>order matter</b> in this counting problem?",
    "Yes: finishing order decides which medal each runner gets, so different orders are different results (a permutation)",
    ["No: the same three runners stand on the podium either way, so it is a combination, since only the set of medallists matters","No: medals are objects, and order only matters for people, because objects cannot hold different positions in a result","Yes: because 12 is greater than 10, and a field that large always makes the order of finishing matter in the count"],
    "A swap between gold and silver changes who gets what, so order matters and the count is a permutation: 12 × 11 × 10 = 1320. The identity of the medallists alone (a combination) would only be the right model if the medals were identical.",{});},
  function(){return mcq("A camper chooses 4 books from 9 to pack in a bag. Does <b>order matter</b> in this counting problem?",
    "No: the bag holds the same 4 books no matter which order they were picked in (a combination)",
    ["Yes: the book picked first sits at the bottom of the bag, so the packing order is part of the outcome","Yes: choosing is always a permutation, because items are picked one at a time in some order","No: order never matters for objects, only for people, because people can hold ranked roles"],
    "The outcome is just the set of 4 books in the bag; reordering the picks changes nothing about the result. So the count is a combination, C(9, 4) = 126. What the items are (books or people) is irrelevant; what matters is whether a swap changes the outcome.",{});}
]));
// LEVELBASIS: u8-perm-or-comb=one cued step
E("u8-perm-or-comb",8,["9.29"],1,"gen",function(){
  var T=pick(["perm","comb","fact","power"]);
  var n=pick([6,7,8,9,10,11]),r=pick([2,3,4]);
  var roleSets={2:"a captain and a vice-captain",3:"a chairperson, a secretary and a treasurer",4:"a president, a vice-president, a secretary and a treasurer"};
  var stories={
    perm:"From "+n+" candidates, "+roleSets[r]+" must be chosen (each person takes one role). Which expression counts the possibilities?",
    comb:"From "+n+" candidates, a committee of "+r+" people with equal roles must be chosen. Which expression counts the possibilities?",
    fact:"All "+n+" books in a set are arranged in a row on a shelf. Which expression counts the arrangements?",
    power:"A code has "+r+" positions, and each position can be any of "+n+" symbols, with symbols allowed to repeat. Which expression counts the codes?"
  };
  var exprs={
    perm:MV("_{"+n+"}P_{"+r+"}"),
    comb:MV("\\binom{"+n+"}{"+r+"}"),
    fact:MV(n+"!"),
    power:MV(n+"^{"+r+"}")
  };
  var keys=["perm","comb","fact","power"].filter(function(k){return k!==T;});
  return mcq(stories[T],
    exprs[T],
    [exprs[keys[0]],exprs[keys[1]],exprs[keys[2]]],
    (T==="perm"?"The roles are all different, so order matters and nobody can hold two roles: a permutation, \\(_{"+n+"}P_{"+r+"}\\).":T==="comb"?"The committee members have equal roles, so order is irrelevant: a combination, \\(\\binom{"+n+"}{"+r+"}\\).":T==="fact"?"Every book is used exactly once and order is the whole point: \\("+n+"!\\).":"Repetition is allowed and each position is an independent choice: \\("+n+"^{"+r+"}\\). Each distractor is the right expression for a different kind of counting problem, so decide first whether order matters and whether repetition is allowed."),
    {T:T,n:n,r:r});
});
/* --- combinations (9.30, 9.31) --- */
// LEVELBASIS: u8-comb-r=taught procedure, multi-step
E("u8-comb-r",8,["9.30"],2,"gen",function(){
  var ctx=pick([
    {n:pick([7,8,9,10,11,12,13]),r:pick([2,3,4]),what:"students, how many different committees of {r} can be formed"},
    {n:pick([8,9,10,11,12,13]),r:pick([3,4,5]),what:"books on a shelf, how many ways can {r} of them be chosen to pack"},
    {n:pick([8,9,10,11,12]),r:pick([2,3,4]),what:"toppings on a menu, how many different sets of {r} toppings can be chosen"},
    {n:pick([9,10,11,12,13,14]),r:pick([3,4,5]),what:"players, how many different starting groups of {r} can be chosen"}
  ]);
  return numq("From "+ctx.n+" "+ctx.what.replace("{r}",ctx.r)+"?",
    nCr(ctx.n,ctx.r),0.001,"The order of the chosen items does not matter, so this is a combination: \\[ \\begin{aligned} \\binom{"+ctx.n+"}{"+ctx.r+"} &= \\frac{"+ctx.n+"!}{"+ctx.r+"! \\times "+(ctx.n-ctx.r)+"!} \\\\ &= "+nCr(ctx.n,ctx.r)+" \\end{aligned} \\] Dividing by \\("+ctx.r+"!\\) removes the orderings of each chosen group.",{n:ctx.n,r:ctx.r});
});
// LEVELBASIS: u8-comb-two-group=taught procedure, multi-step
E("u8-comb-two-group",8,["9.30"],2,"gen",function(){
  var g1=pick([5,6,7,8,9]),a=pick([2,3]),g2=pick([5,6,7,8,9]),b=pick([2,3]);
  var ctx=pick([
    {w:"A display team needs "+a+" juniors from a group of "+g1+" and "+b+" seniors from a group of "+g2+". How many different teams are possible?"},
    {w:"A reading list needs "+a+" fiction books from "+g1+" available and "+b+" nonfiction books from "+g2+" available. How many different lists are possible?"},
    {w:"A coach picks "+a+" forwards from "+g1+" available and "+b+" defenders from "+g2+" available. How many different selections are possible?"}
  ]);
  return numq(ctx.w,
    nCr(g1,a)*nCr(g2,b),0.001,"The two choices are independent, so multiply the combinations: \\[ \\begin{aligned} \\binom{"+g1+"}{"+a+"} \\times \\binom{"+g2+"}{"+b+"} &= "+nCr(g1,a)+" \\times "+nCr(g2,b)+" \\\\ &= "+(nCr(g1,a)*nCr(g2,b))+" \\end{aligned} \\] Order within each chosen group does not matter, which is why both factors are combinations.",{g1:g1,a:a,g2:g2,b:b});
});
// LEVELBASIS: u8-committee-atleast=taught procedure, multi-step
E("u8-committee-atleast",8,["9.30"],2,"gen",function(){
  var shape=pick(["atleast","include"]);
  var n=pick([8,9,10,11,12,13]),r=pick([3,4,5]),s=pick([2,3,4]);
  while(n-s<r){s--;}
  if(shape==="atleast"){
    var val=nCr(n,r)-nCr(n-s,r);
    return numq("A committee of "+r+" is to be chosen from "+n+" people, of whom "+s+" are seniors. How many committees include <b>at least one</b> senior?",
      val,0.001,"Count all committees and subtract the ones the condition forbids (committees with no seniors, chosen entirely from the "+(n-s)+" non-seniors): \\[ \\begin{aligned} \\binom{"+n+"}{"+r+"} - \\binom{"+(n-s)+"}{"+r+"} &= "+nCr(n,r)+" - "+nCr(n-s,r)+" \\\\ &= "+val+" \\end{aligned} \\] Counting 'at least one' directly would need three separate cases; the complement needs one. Justification for Level 3: the productive move is recognizing the complement structure.",{n:n,r:r,s:s,shape:"at-least-one"});
  }
  var val2=nCr(n-1,r-1);
  return numq("A committee of "+r+" is to be chosen from "+n+" people, and one particular person, the club president, <b>must</b> be on it. How many different committees are possible?",
    val2,0.001,"Reserve one seat for the president, then choose the remaining "+(r-1)+" members from the other "+(n-1)+" people: \\[ \\begin{aligned} \\binom{"+(n-1)+"}{"+(r-1)+"} &= "+val2+" \\end{aligned} \\] Fixing the required member first turns a conditional problem into a plain combination. Justification for Level 3: the seat-reservation restructure has to be seen before any formula applies.",{n:n,r:r,shape:"must-include"});
});
// LEVELBASIS: u8-comb-strategy=recognition test
E("u8-comb-strategy",8,["9.31"],1,"var",varset([
  function(){return mcq("Why is C(8, 3) equal to P(8, 3) divided by 3!?",
    "Every group of 3 people was counted 3! times in the permutation count, once for each order, and combinations ignore order",
    ["Because 3! happens to be the number of people not chosen from the eight, so dividing removes the unchosen people from the count","Because permutations always overcount by exactly 6, no matter how many people are in the group or how many are chosen from it","Because dividing makes the answer a whole number, and a count of people must always come out as a whole number anyway"],
    "P(8, 3) counts ordered triples. Each unordered group of 3 can be ordered in 3! = 6 ways, so each group appears 6 times in the permutation count. Dividing by 3! collapses those 6 copies into 1, which is the general strategy behind the combination formula.",{});},
  function(){return mcq("C(10, 7) and C(10, 3) are equal. Why?",
    "Choosing the 7 people to include is the same action as choosing the 3 people to leave out",
    ["Because 7 and 3 add to 10, and combinations always pair up this way by coincidence","Because 10! is divisible by both, since both counts are built from the same factorial","Because order matters for one and not the other, which makes the two counts balance out exactly"],
    "Every selection of 7 leaves behind a unique selection of 3, and vice versa, so the two counts must match. This symmetry, C(n, r) = C(n, n − r), is a useful check and a shortcut when r is large.",{});},
  function(){return mcq("A student counts committees of 3 from 8 people by first counting ordered triples (336) and then dividing by 6. What is the 6?",
    "3!, the number of different orders in which any one committee of 3 can be arranged",
    ["The number of people not chosen, counted from the full group of eight people in the room","The number of committees that can be formed from the eight people in total","The number of positions on the committee, doubled to allow for the two directions"],
    "The ordered count lists each committee once for every arrangement of its 3 members, and 3 members can be arranged in 3! = 6 ways. Dividing by 6 removes the ordering: 336 ÷ 6 = 56 committees. Recognizing what the divisor means is the strategy, not just the arithmetic.",{});}
]));
// LEVELBASIS: u8-mixed-roles=taught procedure, multi-step
E("u8-mixed-roles",8,["9.24"],2,"gen",function(){
  var n=pick([6,7,8,9,10,11,12]),r=pick([2,3,4]);
  var jobList={2:"captain and vice-captain",3:"captain, equipment manager, and treasurer",4:"captain, vice-captain, equipment manager, and treasurer"};
  var shiftList={2:"first and second",3:"first, second, and third",4:"first, second, third, and fourth"};
  var ctx=pick([
    {w:"A sports club with "+n+" members selects "+r+" of them and assigns each a different job ("+jobList[r]+"). How many outcomes are possible?"},
    {w:"A play has "+n+" students auditioning. The director casts "+r+" different named roles. How many outcomes are possible?"},
    {w:"From "+n+" volunteers, "+r+" are chosen and given distinct shifts ("+shiftList[r]+"). How many outcomes are possible?"}
  ]);
  return numq(ctx.w,
    nPr(n,r),0.001,"Work in two steps: choose the group, then assign the roles: \\[ \\begin{aligned} \\binom{"+n+"}{"+r+"} \\times "+r+"! &= "+nCr(n,r)+" \\times "+fact(r)+" \\\\ &= "+nPr(n,r)+" \\end{aligned} \\] The two steps combine into the permutation \\(_{"+n+"}P_{"+r+"}\\), because choosing and then ordering is the same as choosing in order.",{n:n,r:r});
});

/* --- pathways on a grid (9.30): combinations in disguise. Split by ruling 49 (Nov 13, 2026): the diagram arms (plain, straight waypoint) sit at Level 2 here; the blocked grid and the story arms sit at Level 3 in u8-pathways-context below. --- */
function pathGridSVG(m,n,opt){
  opt=opt||{};
  var cell=(m>5||n>5)?31:36;
  var L=30,R=30,T=20,B=20,W=L+m*cell+R,H=T+n*cell+B;
  function X(i){return L+i*cell;}
  function Y(j){return T+(n-j)*cell;}
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:'+Math.min(W,360)+'px;background:#fff;border:1px solid #d8d2c4;border-radius:6px" xmlns="http://www.w3.org/2000/svg">';
  var i,j;
  for(i=0;i<=m;i++)out+='<line x1="'+X(i)+'" y1="'+Y(0)+'" x2="'+X(i)+'" y2="'+Y(n)+'" stroke="#a89f83" stroke-width="1.1"/>';
  for(j=0;j<=n;j++)out+='<line x1="'+X(0)+'" y1="'+Y(j)+'" x2="'+X(m)+'" y2="'+Y(j)+'" stroke="#a89f83" stroke-width="1.1"/>';
  for(i=0;i<=m;i++)for(j=0;j<=n;j++){
    if(opt.blk&&opt.blk[0]===i&&opt.blk[1]===j)continue;
    if(opt.wp&&opt.wp[0]===i&&opt.wp[1]===j)continue;
    out+='<circle cx="'+X(i)+'" cy="'+Y(j)+'" r="2.2" fill="'+FIG_INK+'"/>';
  }
  if(opt.blk){
    var bx=X(opt.blk[0]),by=Y(opt.blk[1]);
    out+='<line x1="'+(bx-6)+'" y1="'+(by-6)+'" x2="'+(bx+6)+'" y2="'+(by+6)+'" stroke="'+FIG_ALT+'" stroke-width="2.4"/>';
    out+='<line x1="'+(bx-6)+'" y1="'+(by+6)+'" x2="'+(bx+6)+'" y2="'+(by-6)+'" stroke="'+FIG_ALT+'" stroke-width="2.4"/>';
  }
  if(opt.wp){
    out+='<circle cx="'+X(opt.wp[0])+'" cy="'+Y(opt.wp[1])+'" r="5.2" fill="'+FIG_ACC+'" stroke="#fff" stroke-width="1.6"/>';
    out+='<text x="'+(X(opt.wp[0])+9)+'" y="'+(Y(opt.wp[1])-8)+'" font-size="12" fill="'+FIG_INK+'">P</text>';
  }
  out+='<circle cx="'+X(0)+'" cy="'+Y(0)+'" r="5" fill="'+FIG_INK+'"/>';
  out+='<text x="'+(X(0)-9)+'" y="'+(Y(0)+4)+'" font-size="12" fill="'+FIG_INK+'" text-anchor="end">A</text>';
  out+='<circle cx="'+X(m)+'" cy="'+Y(n)+'" r="5" fill="'+FIG_INK+'"/>';
  out+='<text x="'+(X(m)+9)+'" y="'+(Y(n)+4)+'" font-size="12" fill="'+FIG_INK+'">B</text>';
  return out+'</svg>';
}
// LEVELBASIS: u8-pathways=taught procedure, multi-step
E("u8-pathways",8,["9.30"],2,"gen",function(){
  var arm=pick(["plain","waypoint"]);
  if(arm==="plain"){
    var m=ri(2,6),n=ri(2,6);if(m+n>11)n=11-m;
    var ans=nCr(m+n,m);
    var qp=numq("A path travels from point A to point B along the lines of the grid in the diagram, moving only to the right or up. Point B is "+m+" moves to the right and "+n+" moves up from point A. How many different paths are there from A to B?",
      ans,0.001,
      "Every path uses "+(m+n)+" moves in total: "+m+" to the right and "+n+" up, in some order. Choosing which "+m+" of the "+(m+n)+" moves are the rightward ones fixes the whole path, so the count is a combination: \\[ \\begin{aligned} \\binom{"+(m+n)+"}{"+m+"} &= "+ans+" \\end{aligned} \\] The tempting wrong counts miss the structure: "+m+" \\times "+n+" = "+(m*n)+" counts the blocks of the grid, and "+(m+n)+" counts only the moves in a single path.",
      {arm:arm, shape:"arm-"+(arm),m:m,n:n});
    qp.figure=pathGridSVG(m,n,{});
    return qp;
  }
  if(arm==="waypoint"){
    var m2=ri(3,6),n2=ri(3,6),px=ri(1,m2-1),py=ri(1,n2-1);
    var leg1=nCr(px+py,px),leg2=nCr((m2-px)+(n2-py),m2-px),ans2=leg1*leg2;
    var qw=numq("A path travels from point A to point B along the lines of the grid in the diagram, moving only to the right or up, and the path must pass through point P. How many different paths are there from A to B through P?",
      ans2,0.001,
      "Split the journey at P. From A to P the path makes "+px+" rightward and "+py+" upward moves, in any order: \\(\\binom{"+(px+py)+"}{"+px+"} = "+leg1+"\\) paths. From P to B it makes "+(m2-px)+" rightward and "+(n2-py)+" upward moves: \\(\\binom{"+((m2-px)+(n2-py))+"}{"+(m2-px)+"} = "+leg2+"\\) paths. Every first leg can be followed by every second leg, so multiply: \\("+leg1+" \\times "+leg2+" = "+ans2+"\\).",
      {arm:arm, shape:"arm-"+(arm),m:m2,n:n2,px:px,py:py});
    qw.figure=pathGridSVG(m2,n2,{wp:[px,py]});
    return qw;
  }
});

/* --- pathways in context (9.30): the blocked grid, and the grid hidden in a story (L3) --- */
// LEVELBASIS: u8-pathways-context=taught procedure, multi-step
E("u8-pathways-context",8,["9.30"],2,"gen",function(){
  var J=" Justification for Level 3: nothing in the diagram names an operation; a route first has to be recoded as a sequence of moves, and any point the route must use or avoid restructures the count.";
  var arm=pick(["blocked","context","ctxwp"]);
  if(arm==="blocked"){
    var m3=ri(3,6),n3=ri(3,6),bx=ri(1,m3-1),by=ri(1,n3-1);
    var tot=nCr(m3+n3,m3),thru=nCr(bx+by,bx)*nCr((m3-bx)+(n3-by),m3-bx),ans3=tot-thru;
    var qb=numq("A path travels from point A to point B along the lines of the grid in the diagram, moving only to the right or up. The intersection marked with a cross cannot be used. How many different paths from A to B avoid the marked intersection?",
      ans3,0.001,
      "Count all the paths, then remove the ones that use the marked intersection. In total there are \\(\\binom{"+(m3+n3)+"}{"+m3+"} = "+tot+"\\) paths. A path through the marked intersection is two legs: A to the intersection in \\(\\binom{"+(bx+by)+"}{"+bx+"}\\) ways and onward to B in \\(\\binom{"+((m3-bx)+(n3-by))+"}{"+(m3-bx)+"}\\) ways, giving "+thru+" paths to remove. Avoiding it: \\("+tot+" - "+thru+" = "+ans3+"\\)."+J,
      {arm:arm, shape:"arm-"+(arm),m:m3,n:n3,bx:bx,by:by});
    qb.figure=pathGridSVG(m3,n3,{blk:[bx,by]});
    return qb;
  }
  if(arm==="ctxwp"){
    var stp=pick([
      {who:"Mina",from:"her home",to:"her school",stop:"the library"},
      {who:"Jonah",from:"the bakery",to:"the market",stop:"the post office"},
      {who:"Priya",from:"the arena",to:"the community centre",stop:"the pharmacy"},
      {who:"Tomas",from:"the harbour",to:"the school",stop:"the bakery"}
    ]);
    var m5=ri(3,5),n5=ri(3,5),sx=ri(1,m5-1),sy=ri(1,n5-1);
    var sleg1=nCr(sx+sy,sx),sleg2=nCr((m5-sx)+(n5-sy),m5-sx),ans5=sleg1*sleg2;
    var qs=numq(stp.who+" walks from "+stp.from+" to "+stp.to+" along the streets shown in the diagram, walking only east or north, and stops at "+stp.stop+" on the way. The stop is marked as point P in the diagram: it is "+sx+" blocks east and "+sy+" blocks north of the start. The destination is "+m5+" blocks east and "+n5+" blocks north of the start (point A marks the start and point B the destination). How many different routes can "+stp.who+" take that pass the stop?",
      ans5,0.001,
      "Pull the grid out of the story first: eastward and northward blocks are the moves, and the stop splits the walk into two legs. From the start to "+stp.stop+" the walk makes "+sx+" eastward and "+sy+" northward blocks, in any order: \\(\\binom{"+(sx+sy)+"}{"+sx+"} = "+sleg1+"\\) routes. From the stop to the destination it makes "+(m5-sx)+" eastward and "+(n5-sy)+" northward blocks: \\(\\binom{"+((m5-sx)+(n5-sy))+"}{"+(m5-sx)+"} = "+sleg2+"\\) routes. Every first leg can be followed by every second leg, so multiply: \\("+sleg1+" \\times "+sleg2+" = "+ans5+"\\). The street grid is a combination in disguise on each leg: the blocks travelled are chosen, not arranged one by one."+J,
      {arm:arm, shape:"arm-"+(arm),m:m5,n:n5,px:sx,py:sy});
    qs.figure=pathGridSVG(m5,n5,{wp:[sx,sy]});
    return qs;
  }
  var ctx=pick([
    {who:"Mina",from:"her home",to:"the library"},
    {who:"Jonah",from:"the bakery",to:"the post office"},
    {who:"Priya",from:"the arena",to:"her school"},
    {who:"Tomas",from:"the harbour",to:"the market"}
  ]);
  var m4=ri(2,5),n4=ri(2,5),ans4=nCr(m4+n4,m4);
  var qc=numq(ctx.who+" walks from "+ctx.from+" to "+ctx.to+" along the streets shown in the diagram, walking only east or north. The destination is "+m4+" blocks east and "+n4+" blocks north of the start (point A marks the start and point B the destination). How many different routes can "+ctx.who+" take?",
    ans4,0.001,
    "Lay the walk out as moves: every route makes "+m4+" eastward blocks and "+n4+" northward blocks, "+(m4+n4)+" blocks in total, and the route is fixed once the positions of the "+m4+" eastward blocks among the "+(m4+n4)+" are chosen: \\[ \\begin{aligned} \\binom{"+(m4+n4)+"}{"+m4+"} &= "+ans4+" \\end{aligned} \\] The street grid is a combination in disguise: the blocks travelled are chosen, not arranged one by one."+J,
    {arm:arm, shape:"arm-"+(arm),m:m4,n:n4});
  qc.figure=pathGridSVG(m4,n4,{});
  return qc;
});

/* --- reverse counting (9.19): given a target total, find the conditions that produce it.
   The key set of conditions is built first and the target is read off its count, so the
   item is solvable by construction. Each distractor changes exactly one condition of
   the key (one position's restriction, or the repetition rule of one uniform group),
   so its count lands close to the target but never on it. --- */
var RCN_DIG={
  any:{set:[0,1,2,3,4,5,6,7,8,9],pos:"can be any digit",uni:"can be any digit",short:"any"},
  nz:{set:[1,2,3,4,5,6,7,8,9],pos:"cannot be 0",uni:"is never 0",short:"not 0"},
  even:{set:[0,2,4,6,8],pos:"is even",uni:"is even",short:"even"},
  odd:{set:[1,3,5,7,9],pos:"is odd",uni:"is odd",short:"odd"},
  prime:{set:[2,3,5,7],pos:"is prime",uni:"is prime",short:"prime"},
  gt3:{set:[4,5,6,7,8,9],pos:"is greater than 3",uni:"is greater than 3",short:"over 3"},
  gt4:{set:[5,6,7,8,9],pos:"is greater than 4",uni:"is greater than 4",short:"over 4"},
  gt5:{set:[6,7,8,9],pos:"is greater than 5",uni:"is greater than 5",short:"over 5"},
  lt5:{set:[0,1,2,3,4],pos:"is less than 5",uni:"is less than 5",short:"under 5"},
  lt6:{set:[0,1,2,3,4,5],pos:"is less than 6",uni:"is less than 6",short:"under 6"},
  lo16:{set:[1,2,3,4,5,6],pos:"is from 1 to 6",uni:"is from 1 to 6",short:"1 to 6"},
  hi49:{set:[4,5,6,7,8,9],pos:"is from 4 to 9",uni:"is from 4 to 9",short:"4 to 9"}
};
var RCN_LET={
  any:{set:"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split(""),pos:"can be any letter",uni:"can be any letter",short:"any"},
  vowel:{set:["A","E","I","O","U"],pos:"is a vowel",uni:"is a vowel",short:"vowel"},
  cons:{set:"BCDFGHJKLMNPQRSTVWXYZ".split(""),pos:"is a consonant",uni:"is a consonant",short:"consonant"},
  am:{set:"ABCDEFGHIJKLM".split(""),pos:"is from A to M",uni:"is from A to M",short:"A to M"},
  ntoz:{set:"NOPQRSTUVWXYZ".split(""),pos:"is from N to Z",uni:"is from N to Z",short:"N to Z"}
};
var RCN_WORLDS=[
  {id:"digits3",
   leads:["A locker code consists of three digits (each digit from 0 to 9).","A bike-lock code consists of three digits (each digit from 0 to 9).","A gym locker code consists of three digits (each digit from 0 to 9)."],
   groups:[{alpha:"d",pos:[0,1,2],labels:["the first digit","the middle digit","the last digit"],short:["first","middle","last"]}]},
  {id:"digits4",
   leads:["An access code consists of four digits (each digit from 0 to 9).","An alarm code consists of four digits (each digit from 0 to 9).","A door entry code consists of four digits (each digit from 0 to 9)."],
   groups:[{alpha:"d",pos:[0,1,2,3],labels:["the first digit","the second digit","the third digit","the fourth digit"],short:["first","second","third","fourth"]}]},
  {id:"plateLDD",
   leads:["A permit code consists of one letter followed by two digits.","A visitor pass code consists of one letter followed by two digits."],
   groups:[{alpha:"l",pos:[0],labels:["the letter"],short:["letter"]},
           {alpha:"d",pos:[1,2],labels:["the first digit","the second digit"],short:["first digit","second digit"]}]},
  {id:"plateLLD",
   leads:["A plate code consists of two letters followed by one digit.","A trailer tag code consists of two letters followed by one digit."],
   groups:[{alpha:"l",pos:[0,1],labels:["the first letter","the second letter"],short:["first letter","second letter"]},
           {alpha:"d",pos:[2],labels:["the digit"],short:["digit"]}]}
];
function rcnPool(alpha,leadDigit){
  if(alpha==="l")return ["any","vowel","cons","am","ntoz"];
  var p=["any","even","odd","prime","gt3","gt4","gt5","lt5","lt6","lo16","hi49"];
  return leadDigit?["nz"].concat(p):p;
}
function rcnDesc(alpha,code){return (alpha==="d"?RCN_DIG:RCN_LET)[code];}
function rcnCount(world,spec){
  var factors=[],count=1,i,j,g,ixs,code,s0,f;
  for(var gi=0;gi<world.groups.length;gi++){
    g=world.groups[gi];ixs=g.pos;
    if(spec.rep[g.alpha]){
      for(i=0;i<ixs.length;i++){f=rcnDesc(g.alpha,spec.sets[ixs[i]]).set.length;factors.push(f);count*=f;}
    }else{
      code=spec.sets[ixs[0]];
      for(j=1;j<ixs.length;j++)if(spec.sets[ixs[j]]!==code)return null;
      s0=rcnDesc(g.alpha,code).set.length;
      for(j=0;j<ixs.length;j++){f=s0-j;if(f<=0)return null;factors.push(f);count*=f;}
    }
  }
  return {count:count,factors:factors};
}
function rcnUniformIn(world,spec,g){
  var c=spec.sets[g.pos[0]];
  for(var i=1;i<g.pos.length;i++)if(spec.sets[g.pos[i]]!==c)return false;
  return true;
}
function rcnOptionText(world,spec){
  var parts=[];
  world.groups.forEach(function(g){
    var codes=g.pos.map(function(ix){return spec.sets[ix];});
    var clause;
    if(g.pos.length>1&&rcnUniformIn(world,spec,g)){
      clause="each "+(g.alpha==="d"?"digit":"letter")+" "+rcnDesc(g.alpha,codes[0]).uni;
    }else{
      clause=g.pos.map(function(ix,k){return g.labels[k]+" "+rcnDesc(g.alpha,spec.sets[ix]).pos;}).join(", ");
    }
    if(g.pos.length>1){
      clause+=spec.rep[g.alpha]?"; "+(g.alpha==="d"?"digits":"letters")+" may repeat":"; no "+(g.alpha==="d"?"digit":"letter")+" repeats";
    }
    parts.push(clause);
  });
  var t=parts.join("; ");
  return t.charAt(0).toUpperCase()+t.slice(1)+".";
}
function rcnSummary(world,spec){
  var bits=[];
  world.groups.forEach(function(g){
    g.pos.forEach(function(ix,k){bits.push(g.short[k]+" "+rcnDesc(g.alpha,spec.sets[ix]).short);});
    if(g.pos.length>1)bits.push(spec.rep[g.alpha]?(g.alpha==="d"?"digits":"letters")+" may repeat":"no "+(g.alpha==="d"?"digit":"letter")+" repeats");
  });
  return bits.join(", ");
}
function rcnClone(spec){return {sets:spec.sets.slice(),rep:{d:spec.rep.d,l:spec.rep.l}};}
function rcnBuildDraw(world){
  var attempt,spec,cc,tries=0;
  while(tries++<300){
    spec={sets:[],rep:{d:true,l:true}};
    world.groups.forEach(function(g){
      if(g.pos.length>1&&Math.random()<0.5){
        var c=pick(rcnPool(g.alpha,g.pos[0]===0&&g.alpha==="d"));
        g.pos.forEach(function(ix){spec.sets[ix]=c;});
        spec.rep[g.alpha]=Math.random()<0.5;
      }else{
        g.pos.forEach(function(ix){spec.sets[ix]=pick(rcnPool(g.alpha,ix===0&&g.alpha==="d"));});
        spec.rep[g.alpha]=true;
      }
    });
    cc=rcnCount(world,spec);
    if(!cc||cc.count<24||cc.count>9500)continue;
    var target=cc.count;
    var cand=[],seenCount={};
    function offer(s2){
      var c2=rcnCount(world,s2);if(!c2)return;
      var n=c2.count;
      if(n===target||n<10||n>20000||n<target/9||n>target*9||seenCount[n])return;
      seenCount[n]=1;cand.push({spec:s2,count:n,factors:c2.factors});
    }
    world.groups.forEach(function(g){
      g.pos.forEach(function(ix){
        rcnPool(g.alpha,ix===0&&g.alpha==="d").forEach(function(code){
          if(code===spec.sets[ix])return;
          var s2=rcnClone(spec);s2.sets[ix]=code;offer(s2);
        });
      });
      if(g.pos.length>1&&rcnUniformIn(world,spec,g)){
        var s3=rcnClone(spec);s3.rep[g.alpha]=!s3.rep[g.alpha];offer(s3);
      }
    });
    if(cand.length<3)continue;
    cand.sort(function(a,b){return Math.abs(Math.log(a.count/target))-Math.abs(Math.log(b.count/target));});
    var near=shuffle(cand.slice(0,Math.min(8,cand.length))).slice(0,3);
    var specs=[spec].concat(near.map(function(c){return c.spec;}));
    var texts=specs.map(function(s){return rcnOptionText(world,s);});
    var uniq={};var allDiff=true;
    texts.forEach(function(t){if(uniq[t])allDiff=false;uniq[t]=1;});
    if(!allDiff)continue;
    return {world:world,key:spec,target:target,specs:specs,texts:texts};
  }
  return null;
}
// LEVELBASIS: u8-reverse-count=taught procedure, multi-step
E("u8-reverse-count",8,["9.19"],2,"gen",function(){
  var world=pick(RCN_WORLDS);
  var draw=rcnBuildDraw(world);
  if(!draw){
    world=RCN_WORLDS[0];
    var key={sets:["nz","even","any"],rep:{d:true,l:true}};
    var ds=[{sets:["nz","prime","any"],rep:{d:true,l:true}},{sets:["any","even","any"],rep:{d:true,l:true}},{sets:["nz","even","lt6"],rep:{d:true,l:true}}];
    draw={world:world,key:key,target:450,specs:[key].concat(ds),texts:[key].concat(ds).map(function(s){return rcnOptionText(world,s);})};
  }
  var lead=pick(draw.world.leads);
  var lines=draw.specs.map(function(s){
    var c=rcnCount(draw.world,s);
    return "Conditions ("+rcnSummary(draw.world,s)+"): "+c.factors.join(" \\times ")+" = "+c.count+" codes.";
  });
  var sol="Count the codes under each set of conditions with the Fundamental Counting Principle. "+lines.join(" ")+
    " Only the conditions ("+rcnSummary(draw.world,draw.key)+") give exactly "+draw.target+" codes. Every other set differs from that one in exactly one condition, so its count moves off the target instead of landing on it: running the count backwards from a total to the conditions means testing each candidate set, not guessing one.";
  var alphas=[];
  draw.world.groups.forEach(function(g){g.pos.forEach(function(ix){alphas[ix]=g.alpha;});});
  return mcq(lead+" Which set of conditions produces exactly "+draw.target+" codes?",
    draw.texts[0],[draw.texts[1],draw.texts[2],draw.texts[3]],sol,
    {world:draw.world.id,target:draw.target,alphas:alphas,
     options:draw.specs.map(function(s,i){return {sets:s.sets.slice(),repD:s.rep.d,repL:s.rep.l,count:rcnCount(draw.world,s).count,text:draw.texts[i]};})});
});

/* --- Level 2 depth build, December 4, 2026: eleven new entries --- */
function stageBoxSVG(labels,total){
  var W=440,H=118,bw=118,bh=44,y=18,gap=(W-3*bw)/4,i,x;
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:440px;background:#fff;border:1px solid #d8d2c4;border-radius:6px" xmlns="http://www.w3.org/2000/svg">';
  for(i=0;i<3;i++){x=gap+i*(bw+gap);
    if(i===1){out+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="6" fill="#ffffff" stroke="#b3541e" stroke-width="2"/>';}
    else{out+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+bh+'" rx="6" fill="#cfe4d6" stroke="#17352a" stroke-width="1.4"/>';}
    out+='<text x="'+(x+bw/2)+'" y="'+(y+27)+'" font-size="13" fill="#17352a" text-anchor="middle">'+labels[i]+'</text>';
    if(i<2)out+='<text x="'+(x+bw+gap/2)+'" y="'+(y+29)+'" font-size="16" fill="#2e7d4f" text-anchor="middle">&#8594;</text>';
  }
  out+='<text x="'+(W/2)+'" y="'+(y+bh+30)+'" font-size="13" fill="#17352a" text-anchor="middle">Total combinations: '+total+'</text>';
  return out+'</svg>';
}
// LEVELBASIS: u8-organizer-missing=taught procedure, multi-step
E("u8-organizer-missing",8,["9.16"],2,"gen",function(){
  var ctx=pick([
    {stages:["sandwiches","sides","drinks"],lead:"A graphic organizer for a cafeteria combo lists the choices in three stages: sandwiches, then sides, then drinks."},
    {stages:["flights","hotels","rental cars"],lead:"A graphic organizer for planning a trip lists the choices in three stages: flights, then hotels, then rental cars."},
    {stages:["shirts","pants","jackets"],lead:"A graphic organizer for packing a suitcase lists the choices in three stages: shirts, then pants, then jackets."}
  ]);
  var a=pick([2,3,4]),m=pick([2,3,4,5]),c=pick([2,3]),T=a*m*c;
  var q=numq(ctx.lead+" The first stage has "+a+" choices and the last stage has "+c+" choices. The completed organizer shows "+T+" different combinations in total. How many choices are there at the middle stage?",
    m,0.001,"A graphic organizer counts combinations by multiplying the choices at each stage, so the initial substitution is \\("+a+" \\times x \\times "+c+" = "+T+"\\), where \\(x\\) is the missing stage count. Divide both sides by \\("+a+" \\times "+c+" = "+(a*c)+"\\): \\(x = "+T+" \\div "+(a*c)+" = "+m+"\\). The middle stage has <b>"+m+" choices</b>.",{a:a,m:m,c:c});
  q.figure=stageBoxSVG([a+" "+ctx.stages[0],"? "+ctx.stages[1],c+" "+ctx.stages[2]],T);
  return q;
});
// LEVELBASIS: u8-cases-product=taught procedure, multi-step
E("u8-cases-product",8,["9.17"],2,"gen",function(){
  var shape=pick(["two","three","repeat"]);
  if(shape==="two"){
    return mcq("A student counts two-stage choices and records the results: 2 choices then 3 choices give 6 outcomes; 2 choices then 5 choices give 10 outcomes; 4 choices then 5 choices give 20 outcomes. Following the same pattern, how many outcomes do 3 choices then 6 choices give?",
      MV("18"),[MV("9"),MV("15"),MV("24")],
      "In every recorded case the total is the product of the two stage counts: \\(2 \\times 3 = 6\\), \\(2 \\times 5 = 10\\), \\(4 \\times 5 = 20\\). Generalizing the pattern, 3 choices then 6 choices give \\(3 \\times 6 = 18\\) outcomes. This product pattern, found by inductive reasoning from the cases, is the Fundamental Counting Principle. The number of outcomes is <b>18</b>.",{shape:shape});
  }
  if(shape==="three"){
    return mcq("A student counts choices stage by stage: two stages with 3 and 4 choices give 12 outcomes. Adding a third stage with 2 choices gives 24 outcomes, and adding a fourth stage with 5 choices gives 120 outcomes. If a fifth stage with 3 choices is added, how many outcomes are there?",
      MV("360"),[MV("123"),MV("240"),MV("600")],
      "Each added stage multiplies the total by its number of choices: \\(12 \\times 2 = 24\\) and \\(24 \\times 5 = 120\\). Generalizing, a fifth stage with 3 choices gives \\(120 \\times 3 = 360\\) outcomes. The number of outcomes is <b>360</b>.",{shape:shape});
  }
  return mcq("A code machine adds one symbol wheel at a time. With 1 wheel there are 5 possible codes, with 2 wheels there are 25 codes, and with 3 wheels there are 125 codes. Following the same pattern, how many codes are there with 5 wheels?",
    MV("3125"),[MV("250"),MV("625"),MV("15625")],
    "Each added wheel multiplies the count by 5: \\(5\\), \\(5 \\times 5 = 25\\), \\(25 \\times 5 = 125\\). Generalizing the pattern, 4 wheels give \\(625\\) codes and 5 wheels give \\(625 \\times 5 = 3125\\) codes. The number of codes is <b>3125</b>.",{shape:shape});
});
// LEVELBASIS: u8-assumption-cost=taught procedure, multi-step
E("u8-assumption-cost",8,["9.18"],2,"var",varset([
  function(){return mcq("A student counts the four-digit codes that can be made from the digits 1 to 6 as 6 × 6 × 6 × 6 = 1296. The codes are not allowed to repeat a digit. What assumption did the count make, and what is the correct count?",
    "It assumes digits may be used again in later positions; with no repetition the choices shrink at each position, giving 6 × 5 × 4 × 3 = 360 codes",
    ["It assumes the first digit cannot be zero; since no code here uses the digit zero at all, the assumption is harmless and the count stays 1296 codes",
     "It assumes digits may be used again in later positions; the correct count removes one code for each repeated digit, giving 1296 − 6 = 1290 codes",
     "It assumes the order of the digits does not matter; since each code can be written in 4! orders, the correct count is 1296 ÷ 24 = 54 codes"],
    "Writing 6 choices at every position only works if a digit can be used again after it has already appeared. With no repetition, the pool shrinks by one digit at each position: 6 × 5 × 4 × 3. The correct count is <b>360 codes</b>.",{});},
  function(){return mcq("A student counts outfits made from 5 shirts, 4 pairs of pants and 3 hats as 5 × 4 × 3 = 60. One particular shirt cannot be worn with one particular pair of pants. What assumption did the count make, and what is the correct count?",
    "It assumes every shirt can be paired with every pair of pants; the one forbidden pairing rules out 1 × 3 = 3 outfits, one for each hat, leaving 60 − 3 = 57 outfits",
    ["It assumes a hat is always worn as part of an outfit; since the problem says nothing about leaving hats off, that assumption is harmless and the count stays 60 outfits",
     "It assumes every shirt can be paired with every pair of pants; the one forbidden pairing rules out exactly 1 outfit, leaving 60 − 1 = 59 outfits in total on the rack",
     "It assumes the order of shirt, pants and hat matters in an outfit; dividing by the 3! orders of the three items gives 60 ÷ 6 = 10 outfits in total on the rack"],
    "The multiplication pairs every shirt with every pair of pants, which is exactly the assumption the restriction breaks. The forbidden pairing combines with each of the 3 hats, so 3 outfits are removed, not 1. The correct count is <b>57 outfits</b>.",{});},
  function(){return mcq("A student counts the arrangements of 7 books on a shelf as 7! = 5040. Two of the books are identical copies of the same novel. What assumption did the count make, and what is the correct count?",
    "It assumes all 7 books are different from one another; swapping the two identical copies changes nothing, so each arrangement was counted twice and the correct count is 5040 ÷ 2 = 2520",
    ["It assumes the identical copies must sit side by side on the shelf; treating the pair as a single block gives 6! = 720 arrangements, and the correct count is 720 in total",
     "It assumes all 7 books are different from one another; the correct count removes the extra copy from the shelf entirely, giving 6! = 720 arrangements in total on the shelf",
     "It assumes the shelf is read from left to right only; counting the arrangements in both directions as well gives 5040 × 2 = 10080 arrangements in total on the shelf"],
    "Factorial counting treats every swap as a new arrangement, which assumes the books are all distinguishable. The two identical copies swap without changing the shelf, so every arrangement has been counted 2! = 2 times and the total is divided by 2. The correct count is <b>2520 arrangements</b>.",{});}
]));
// LEVELBASIS: u8-factorial-extend=taught procedure, multi-step
E("u8-factorial-extend",8,["9.20"],2,"gen",function(){
  var shape=pick(["scale","square","sum3","prod"]);
  if(shape==="scale"){
    var k=pick([2,3]),a=pick([4,5]),val=k*fact(a)-fact(a-1);
    return numq("Evaluate \\("+k+" \\times "+a+"! - "+(a-1)+"!\\).",
      val,0.001,"Evaluate each factorial first: \\("+a+"! = "+fact(a)+"\\) and \\("+(a-1)+"! = "+fact(a-1)+"\\). Then \\("+k+" \\times "+fact(a)+" - "+fact(a-1)+" = "+(k*fact(a))+" - "+fact(a-1)+" = "+val+"\\). The value is <b>"+val+"</b>.",{shape:shape,k:k,a:a});
  }
  if(shape==="square"){
    var a2=pick([3,4]),val2=fact(a2)*fact(a2);
    return numq("Evaluate \\(("+a2+"!)^2\\).",
      val2,0.001,"Evaluate the factorial first: \\("+a2+"! = "+fact(a2)+"\\). Then square it: \\("+fact(a2)+"^2 = "+fact(a2)+" \\times "+fact(a2)+" = "+val2+"\\). The value is <b>"+val2+"</b>.",{shape:shape,a:a2});
  }
  if(shape==="sum3"){
    var a3=pick([4,5,6]),val3=fact(a3)+fact(a3-1)+fact(a3-2);
    return numq("Evaluate \\("+a3+"! + "+(a3-1)+"! + "+(a3-2)+"!\\).",
      val3,0.001,"Evaluate each factorial: \\("+a3+"! = "+fact(a3)+"\\), \\("+(a3-1)+"! = "+fact(a3-1)+"\\) and \\("+(a3-2)+"! = "+fact(a3-2)+"\\). Add them: \\("+fact(a3)+" + "+fact(a3-1)+" + "+fact(a3-2)+" = "+val3+"\\). The value is <b>"+val3+"</b>.",{shape:shape,a:a3});
  }
  var a4=pick([3,4]),val4=fact(a4)*fact(a4-1);
  return numq("Evaluate \\("+a4+"! \\times "+(a4-1)+"!\\).",
    val4,0.001,"Evaluate each factorial first: \\("+a4+"! = "+fact(a4)+"\\) and \\("+(a4-1)+"! = "+fact(a4-1)+"\\). Then multiply: \\("+fact(a4)+" \\times "+fact(a4-1)+" = "+val4+"\\). The value is <b>"+val4+"</b>.",{shape:shape,a:a4});
});
// LEVELBASIS: u8-factorial-fraction-flip=taught procedure, multi-step
E("u8-factorial-fraction-flip",8,["9.21"],2,"var",varset([
  function(){return mcq("Simplify \\(\\frac{n!}{(n + 1)!}\\).",
    MV("\\frac{1}{n + 1}"),[MV("n + 1"),MV("\\frac{1}{n}"),MV("\\frac{1}{(n + 1)!}")],
    "Expand the denominator one step: \\((n + 1)! = (n + 1) \\times n!\\), so the \\(n!\\) cancels and only the factor \\(n + 1\\) is left underneath. The simplified form is <b>\\(\\frac{1}{n + 1}\\)</b>.",{});},
  function(){return mcq("Simplify \\(\\frac{n!}{(n + 2)!}\\).",
    MV("\\frac{1}{(n + 2)(n + 1)}"),[MV("\\frac{1}{n + 2}"),MV("(n + 2)(n + 1)"),MV("\\frac{1}{(n + 2)(n + 1)n}")],
    "Expand the denominator two steps: \\((n + 2)! = (n + 2)(n + 1) \\times n!\\), so the \\(n!\\) cancels and the two extra factors are left underneath. The simplified form is <b>\\(\\frac{1}{(n + 2)(n + 1)}\\)</b>.",{});},
  function(){return mcq("Simplify \\(\\frac{(n - 1)!}{(n + 1)!}\\).",
    MV("\\frac{1}{(n + 1)n}"),[MV("\\frac{1}{n + 1}"),MV("(n + 1)n"),MV("\\frac{1}{(n + 1)(n - 1)}")],
    "Expand the denominator down to the numerator: \\((n + 1)! = (n + 1)n \\times (n - 1)!\\), so the \\((n - 1)!\\) cancels and the two extra factors are left underneath. The simplified form is <b>\\(\\frac{1}{(n + 1)n}\\)</b>.",{});},
  function(){return mcq("Simplify \\(\\frac{(n + 2)!}{(n + 4)!}\\).",
    MV("\\frac{1}{(n + 4)(n + 3)}"),[MV("\\frac{1}{n + 4}"),MV("(n + 4)(n + 3)"),MV("\\frac{1}{(n + 4)(n + 3)(n + 2)}")],
    "Expand the denominator down to the numerator: \\((n + 4)! = (n + 4)(n + 3) \\times (n + 2)!\\), so the \\((n + 2)!\\) cancels and the two extra factors are left underneath. The simplified form is <b>\\(\\frac{1}{(n + 4)(n + 3)}\\)</b>.",{});}
]));
// LEVELBASIS: u8-perm-equation=taught procedure, multi-step
E("u8-perm-equation",8,["9.22"],2,"gen",function(){
  var shape=pick(["p2","p3","factk"]);
  if(shape==="p2"){
    var n=pick([5,6,7,8,9,10]),k=n*(n-1);
    return numq("Solve for the whole number \\(n\\): \\({}_nP_{2} = "+k+"\\).",
      n,0.001,"Expand the permutation as a product of factors, starting from \\(n\\): \\({}_nP_{2} = n(n - 1)\\). Solve \\(n(n - 1) = "+k+"\\): the consecutive whole numbers "+n+" and "+(n-1)+" multiply to "+k+", and the negative root of the quadratic is rejected because permutations are defined for whole numbers. The solution is <b>n = "+n+"</b>.",{shape:shape,n:n});
  }
  if(shape==="p3"){
    var n3=pick([5,6,7]),k3=n3*(n3-1)*(n3-2);
    return numq("Solve for the whole number \\(n\\): \\({}_nP_{3} = "+k3+"\\).",
      n3,0.001,"Expand the permutation as a product of factors, starting from \\(n\\): \\({}_nP_{3} = n(n - 1)(n - 2)\\). Solve \\(n(n - 1)(n - 2) = "+k3+"\\): testing whole numbers, \\("+n3+" \\times "+(n3-1)+" \\times "+(n3-2)+" = "+k3+"\\). The solution is <b>n = "+n3+"</b>.",{shape:shape,n:n3});
  }
  var k5=pick([5,6,7,8]);
  return numq("Solve for the whole number \\(n\\): \\((n + 1)! = "+k5+" \\times n!\\).",
    k5-1,0.001,"Expand the left side one step: \\((n + 1)! = (n + 1) \\times n!\\). The equation becomes \\((n + 1) \\times n! = "+k5+" \\times n!\\), so \\(n + 1 = "+k5+"\\). The solution is <b>n = "+(k5-1)+"</b>.",{shape:shape,k:k5});
});
// LEVELBASIS: u8-perm-strategy-apply=taught procedure, multi-step
E("u8-perm-strategy-apply",8,["9.25"],2,"var",varset([
  function(){return mcq("Eleven students volunteer for a yearbook photo. Four of them will stand in a row, in a specific left-to-right order. Which strategy counts the arrangements?",
    "Fill the four positions one at a time, removing each chosen student from the pool: 11 × 10 × 9 × 8 = 7920 arrangements",
    ["Arrange all 11 students in a row and take the first four standing there: 11! = 39916800 arrangements in the photo",
     "Choose the set of 4 students, since only who appears in the photo matters in the end: C(11, 4) = 330 arrangements",
     "Give each of the four positions all 11 choices, since a student can always be picked again: 11 × 11 × 11 × 11 = 14641 arrangements"],
    "The positions are filled one at a time and no student can stand in two positions, so the pool of choices shrinks by one at each step: the number of factors equals the number of positions, and the factors run down from 11. This is the permutation strategy, \\({}_{11}P_{4}\\). The count is <b>7920 arrangements</b>.",{});},
  function(){return mcq("A three-digit code uses the digits 1 to 9, and no digit may be used more than once. Which strategy counts the codes?",
    "Fill the three positions one at a time, removing each used digit from the pool: 9 × 8 × 7 = 504 codes",
    ["Give each of the three positions all 9 digits, since a digit can always be chosen again: 9 × 9 × 9 = 729 codes",
     "Choose the set of 3 digits, since only which digits appear in the code matters in the end: C(9, 3) = 84 codes",
     "Arrange all 9 digits in a row and read off the first three digits written there: 9! = 362880 codes"],
    "Each position filled removes one digit from the pool, so the choices shrink from 9 to 8 to 7, and the number of factors equals the number of positions. Allowing a digit again would give 9 choices every time, and ignoring order would count sets of digits instead of codes. The count is <b>504 codes</b>.",{});},
  function(){return mcq("From 12 songs, a DJ chooses an opening song, a middle song and a closing song for a show. Which strategy counts the playlists?",
    "Fill the three slots one at a time, removing each played song from the pool: 12 × 11 × 10 = 1320 playlists",
    ["Choose the set of 3 songs, since only which songs are played during the show matters: C(12, 3) = 220 playlists",
     "Give each of the three slots all 12 songs, since a song can always be played again later: 12 × 12 × 12 = 1728 playlists",
     "Arrange all 12 songs in a row and take the first three slots of the show from the row: 12! = 479001600 playlists"],
    "The three slots are different (opening, middle, closing) and no song is played twice, so the pool shrinks by one song at each step: three factors, running down from 12. This is the permutation strategy, \\({}_{12}P_{3}\\). The count is <b>1320 playlists</b>.",{});}
]));
// LEVELBASIS: u8-identical-count=taught procedure, multi-step
E("u8-identical-count",8,["9.26"],2,"gen",function(){
  function fromCounts(total,counts){var d=1;counts.forEach(function(c){d*=fact(c);});return fact(total)/d;}
  var word=pick([null,null,"MAMMAL","PEPPER","SOCCER","LOLLIPOP"]);
  if(word){
    var countsMap={"MAMMAL":[[3,"M"],[2,"A"],[1,"L"]],"PEPPER":[[3,"P"],[2,"E"],[1,"R"]],"SOCCER":[[2,"C"],[1,"S"],[1,"O"],[1,"E"],[1,"R"]],"LOLLIPOP":[[3,"L"],[2,"O"],[2,"P"],[1,"I"]]};
    var cm=countsMap[word],total=cm.reduce(function(s,c){return s+c[0];},0),counts=cm.map(function(c){return c[0];});
    var denom=counts.map(function(c){return c+"!";}).join(" \\times ");
    return numq("How many different arrangements are there of the letters of the word "+word+"?",
      fromCounts(total,counts),0.001,"The word has "+total+" letters, but some repeat ("+cm.map(function(c){return c[0]+" "+c[1]+"'s";}).join(", ")+"). Divide the full factorial by the factorials of the repeats: \\[ \\begin{aligned} \\frac{"+total+"!}{"+denom+"} &= "+fromCounts(total,counts)+" \\end{aligned} \\] Swapping two identical letters does not create a new arrangement, which is why the division is needed. The number of arrangements is <b>"+fromCounts(total,counts)+"</b>.",{word:word});
  }
  var ctx=pick([
    {thing:"patio lights in a row",groups:["red bulbs","blue bulbs","white bulbs"]},
    {thing:"tulips in a garden row",groups:["red tulips","yellow tulips","white tulips"]},
    {thing:"cars in a showroom row",groups:["red cars","black cars","silver cars"]},
    {thing:"scarves on a rack",groups:["plaid scarves","striped scarves","plain scarves"]}
  ]);
  var g=pick([2,3]),counts=[],total=0,tries=0;
  while(tries++<40){counts=[];total=0;for(var i=0;i<g;i++){var c=ri(1,4);counts.push(c);total+=c;}
    if(total>=6&&total<=10&&counts.some(function(c){return c>=2;}))break;}
  if(total<6||total>10){counts=[3,3];total=6;g=2;}
  var descParts=counts.map(function(c,i){return c+" "+ctx.groups[i];});
  var descText=descParts.length===2?descParts.join(" and "):descParts[0]+", "+descParts[1]+" and "+descParts[2];
  var denom2=counts.map(function(c){return c+"!";}).join(" \\times ");
  return numq("How many different arrangements are there of "+total+" "+ctx.thing+", made up of "+descText+"?",
    fromCounts(total,counts),0.001,"Start with \\("+total+"!\\) arrangements of "+total+" distinct items, then divide by the factorials of each identical group, since swapping identical items changes nothing: \\[ \\begin{aligned} \\frac{"+total+"!}{"+denom2+"} &= "+fromCounts(total,counts)+" \\end{aligned} \\] The number of arrangements is <b>"+fromCounts(total,counts)+"</b>.",{g:g,total:total});
});
// LEVELBASIS: u8-identical-effect-pair=taught procedure, multi-step
E("u8-identical-effect-pair",8,["9.27"],2,"var",varset([
  function(){return mcq("Six different tiles can be arranged in a row in 720 ways. Three of the tiles are now replaced by identical copies of one tile, so that tile appears three times. What is the new count, and why?",
    "It drops to 120: every arrangement was counted 3! = 6 times, once for each order of the three identical tiles, and those orders are no longer different arrangements",
    ["It drops to 240: the three identical tiles can be arranged among themselves in only one way, so the count is divided by the 3 tiles, giving 720 ÷ 3 = 240 in total",
     "It drops to 717: three arrangements disappear from the count, one for each of the identical tiles that replaced a different tile in the original set of six tiles",
     "It stays at 720: the tiles still occupy six different positions in the row, so every arrangement of the positions is still a different arrangement of the tiles"],
    "With distinct tiles, the three positions holding what is now one repeated tile could be filled in 3! = 6 orders, all counted separately. Once the tiles are identical those 6 orders are the same arrangement, so the total is divided by 3!. The new count is <b>120 arrangements</b>.",{});},
  function(){return mcq("When two elements of a set are made identical, the number of permutations is divided by 2, not reduced by 2. Why?",
    "Every arrangement pairs up with the arrangement that swaps the two elements, and the pairs cover the whole count, so the count shrinks by a factor of 2 rather than by a fixed amount of 2",
    ["Because 2 is the number of identical elements, and a permutation count is always divided by the number of identical elements, whatever the total number of arrangements happens to be",
     "Because subtracting 2 would only work when the total is small, and permutation counts are usually far too large for a subtraction of 2 to have any visible effect on the final total",
     "Because the two identical elements can still be told apart by their positions, so half of the arrangements remain different and only the other half are removed from the count entirely"],
    "Swapping the two elements pairs every arrangement with exactly one other, and making the elements identical merges each pair into a single arrangement. A pairing acts on the whole count at once, which is a division (by 2! = 2), never a fixed subtraction. So the count is <b>divided by 2, not reduced by 2</b>.",{});},
  function(){return mcq("A set of 8 distinct items can be arranged in a row in 40320 ways. Two separate pairs in the set are made identical: two items become copies of one item, and two other items become copies of another. What is the new count, and why?",
    "It falls to 10080: each identical pair halves the count, so the total is divided by 2! × 2! = 4, giving 40320 ÷ 4 = 10080 arrangements of the eight items in a row",
    ["It falls to 20160: making elements identical can only halve the count once, no matter how many pairs are involved, so the total is divided by 2, giving 40320 ÷ 2 = 20160 in total",
     "It falls to 1680: the four identical items can be arranged in 4! = 24 ways that all collapse into one, so the total is divided by 24, giving 40320 ÷ 24 = 1680 arrangements",
     "It falls to 40316: each pair of identical items removes two arrangements from the total, so four arrangements are subtracted, giving 40320 − 4 = 40316 arrangements in a row"],
    "Each pair of identical items merges pairs of arrangements, halving the count, and the two pairs act independently, so the divisions combine: divide by 2! for the first pair and by 2! for the second. The new count is <b>10080 arrangements</b>.",{});}
]));
// LEVELBASIS: u8-order-pair=taught procedure, multi-step
E("u8-order-pair",8,["9.29"],2,"var",varset([
  function(){return mcq("Consider two counting problems. Problem A: the number of different 5-card hands that can be dealt from a standard deck of 52 cards. Problem B: the number of different 5-digit entry codes, where digits may be repeated. Which statement about order is correct?",
    "Order does not matter in A, because the same five cards form the same hand in any order, but order matters in B, because a different order of digits gives a different code",
    ["Order matters in both problems, because in each one the cards or digits are produced one at a time, and the sequence in which they appear is part of the outcome being counted",
     "Order does not matter in either problem, because in each one only the final collection of cards or digits matters, and the order in which they arrived changes nothing at all",
     "Order matters in A, because the cards are dealt one after another in a sequence, but order does not matter in B, because a code is just a set of five digits with no first digit"],
    "Test each problem by swapping two items. Swapping two cards in a hand leaves the same hand, so A is a combination. Swapping two digits in a code gives a code that will not open the lock, so B is a permutation-style count. So <b>order does not matter for the hand, but matters for the code</b>.",{});},
  function(){return mcq("Consider two counting problems. Problem A: the number of ways to choose 3 pizza toppings from a menu of 8. Problem B: the number of ways to award first, second and third place among 8 finalists in a baking contest. Which statement about order is correct?",
    "Order does not matter in A, because the same three toppings make the same pizza in any order, but order matters in B, because a different order of finalists gives a different set of prizes",
    ["Order matters in both problems, because in each one the toppings or finalists are dealt with one at a time, and the sequence in which they are handled is part of the outcome",
     "Order does not matter in either problem, because in each one only the final group of three matters, and the order in which its members were selected changes nothing at all",
     "Order matters in A, because the toppings are added to the pizza one at a time in the kitchen, but order does not matter in B, because the same three finalists stand on the podium"],
    "Swapping two toppings leaves the same pizza, so A is a combination. Swapping first and second place changes who gets which prize, so B is a permutation. So <b>order does not matter for the toppings, but matters for the prizes</b>.",{});},
  function(){return mcq("Consider two counting problems. Problem A: the number of different batting orders a coach can set for the 9 players on a baseball team. Problem B: the number of ways to choose the 9 starting players from a roster of 15. Which statement about order is correct?",
    "Order matters in A, because a different batting order sends the players to the plate in a different sequence, but order does not matter in B, because the same nine players form the same starting team",
    ["Order does not matter in either problem, because in each one the same group of nine players is involved, and a group of players has no first or last member once it has been formed",
     "Order matters in both problems, because in each one the players are considered one at a time by the coach, and the sequence in which they are considered is part of the outcome",
     "Order does not matter in A, because the batting order is only a list of the nine players on the team, but order matters in B, because the players are chosen from the roster one at a time"],
    "Swapping two players in a batting order changes the sequence in which they bat, so A is a permutation. Swapping the order in which two starters were picked leaves the same starting nine, so B is a combination. So <b>order matters for the batting order, but not for choosing the team</b>.",{});}
]));
// LEVELBASIS: u8-comb-strategy-why=taught procedure, multi-step
E("u8-comb-strategy-why",8,["9.31"],2,"var",varset([
  function(){return mcq("The general strategy for counting combinations is to count the permutations first and then divide by r!. Why divide, rather than subtract r!?",
    "Each group of r objects is counted exactly r! times in the permutation count, once for each of its orders, so the overcount is the same factor on every group and division removes it evenly",
    ["Because r! is usually a fairly large number, and subtracting it would make most combination counts come out negative, which is impossible for a count of groups of objects in a problem",
     "Because division is the operation that appears in the permutation formula as well, and the two formulas are kept consistent with each other by using the same operation in both of them",
     "Because each group of r objects is counted r times in the permutation count, once for each object it contains, so dividing by r! actually removes more than the overcount on each group"],
    "In the permutation count, one fixed group of r objects appears once for every ordering of its members, and there are r! orderings. The overcount is therefore a multiplier applied to every group alike, and only division undoes a multiplier. So the strategy is to <b>divide by r!</b>.",{});},
  function(){return mcq("One student computes C(9, 4) = 126 directly from the combination formula. Another student counts the ordered selections, P(9, 4) = 3024, and divides by 24. Why does the second student's strategy give the same answer?",
    "The 24 is 4!: every group of 4 was counted once for each of its 4! = 24 orders in the permutation count, so dividing collapses each set of 24 copies into the single group it represents",
    ["The 24 is the number of ways to arrange the 5 objects that were not chosen, and removing those arrangements from the ordered count leaves only the chosen groups standing in the total",
     "The 24 is a coincidence of these particular numbers: 3024 happens to be divisible by 24, and the same strategy would not give a whole number for other values of n and r in general",
     "The 24 is the number of groups of 4 that can be formed from the 9 objects in the first place, so dividing by it converts the ordered count back into a count of groups directly"],
    "P(9, 4) lists each group of 4 once for every order its members can be arranged in, and 4 members have 4! = 24 orders. Dividing by 24 removes exactly that overcount: 3024 ÷ 24 = 126. Both strategies give <b>126 groups</b>.",{});},
  function(){return mcq("To count the committees of 3 from 10 people that include at least one of the 2 captains, a student counts all C(10, 3) = 120 committees and subtracts the committees that include neither captain. Why is this strategy valid?",
    "Every committee either includes at least one captain or includes neither, and no committee is in both groups, so removing the 'neither' committees from the total leaves exactly the 'at least one' committees",
    ["Because 'at least one captain' means the same thing as 'exactly one captain', so the committees with both captains are not wanted and are removed along with the committees with neither captain",
     "Because the two captains are interchangeable with each other, so every committee containing a captain is counted twice in the total, and subtracting the 'neither' committees corrects that count",
     "Because a committee with a captain is the complement of a committee without one, so the two counts must add up to the number of people, and the subtraction finds the difference between them"],
    "The committees split into two groups that do not overlap and together cover all 120 committees: those with at least one captain and those with neither. Subtracting one whole group from the total leaves the other, which is the complement strategy for combinations. The strategy leaves exactly the <b>committees with at least one captain</b>.",{});}
]));
