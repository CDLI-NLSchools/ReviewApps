// Math 7 Unit 2 Integers question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 565 to 846).
// CRMARKS: u2-add-cr=3
// CRMARKS: u2-sub-cr=2
// CRMARKS: u2-numberline-cr=3
// CRMARKS: u2-problem-cr=3
// CRMARKS: u2-missing-addend-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-add-basic=2
// CRMARKS: u2-add-numberline=2
// CRMARKS: u2-sub-basic=2
// CRMARKS: u2-opposites-zero=2
// CRMARKS: u2-add-context=2
// CRMARKS: u2-sub-numberline=2
// CRMARKS: u2-subtract-negative=2
// CRMARKS: u2-mixed-chain=2
// CRMARKS: u2-error-spot=3
// CRMARKS: u2-problem-two-step=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-add-basic=a
// BIMODAL: u2-add-numberline=a
// BIMODAL: u2-sub-basic=a
// BIMODAL: u2-opposites-zero=b
// BIMODAL: u2-add-context=a
// BIMODAL: u2-sub-numberline=a
// BIMODAL: u2-subtract-negative=a
// BIMODAL: u2-mixed-chain=a
// BIMODAL: u2-error-spot=a
// BIMODAL: u2-problem-two-step=a
/* ===== Unit 2 ===== */
/* Math 7 Unit 2: Integers (addition and subtraction cluster, codes 6.24 to 6.29). Helpers prefixed u2. */
function u2Sg(n){ return n<0?"("+n+")":""+n; }
function u2Distr(ans,cands){
  var seen={},ds=[];
  cands.forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } });
  var g=1; while(ds.length<3){ [ans+g,ans-g].forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } }); g++; }
  return ds;
}
function u2Line(a,end,label,showEnd){
  var lo=Math.min(a,end,0)-2, hi=Math.max(a,end,0)+2;
  var W=344,H=78,x0=16,x1=328;
  function X(v){ return x0+(v-lo)*(x1-x0)/(hi-lo); }
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  s+='<line x1="'+x0+'" y1="54" x2="'+x1+'" y2="54" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="'+x1+',54 '+(x1-7)+',50 '+(x1-7)+',58" fill="'+FIG_INK+'"/>';
  for(var v=lo;v<=hi;v++){ s+='<line x1="'+fmt(X(v),1)+'" y1="50" x2="'+fmt(X(v),1)+'" y2="58" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
    s+='<text x="'+fmt(X(v),1)+'" y="70" font-size="9" fill="'+FIG_INK+'" text-anchor="middle">'+v+'</text>'; }
  s+='<path d="M '+fmt(X(a),1)+' 30 L '+fmt(X(end),1)+' 30" stroke="'+FIG_ALT+'" stroke-width="2.2" fill="none"/>';
  var dir=end>=a?1:-1;
  s+='<polygon points="'+fmt(X(end),1)+',30 '+fmt(X(end)-dir*8,1)+',25 '+fmt(X(end)-dir*8,1)+',35" fill="'+FIG_ALT+'"/>';
  s+='<text x="'+fmt((X(a)+X(end))/2,1)+'" y="18" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">'+label+'</text>';
  s+='<circle cx="'+fmt(X(a),1)+'" cy="54" r="4.5" fill="'+FIG_ACC+'"/>';
  if(showEnd)s+='<circle cx="'+fmt(X(end),1)+'" cy="54" r="4.5" fill="none" stroke="'+FIG_ALT+'" stroke-width="2.2"/>';
  return s+'</svg>';
}
function u2SignRuleSol(a,b,op){
  if(op==="+"){
    if(a===0||b===0) return "Adding zero leaves the other integer unchanged.";
    if((a>0)===(b>0)) return "The signs are the same, so add the sizes and keep the sign: \\(|"+a+"| + |"+b+"| = "+(Math.abs(a)+Math.abs(b))+"\\).";
    return "The signs differ, so subtract the smaller size from the larger and keep the sign of the larger: \\(|"+a+"| - |"+b+"| = "+Math.abs(Math.abs(a)-Math.abs(b))+"\\).";
  }
  return "Rewrite the subtraction as adding the opposite: \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(-b)+"\\).";
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u2-add-context
// CONTEXT: u2-problem-two-step
// CONTEXT: u2-problem-cr
// CONTEXT: u2-opposites-zero
E("u2-add-basic", 2, ["6.25"], 1, "gen", function(){
  var a=0,b=0,g=0;
  while(g++<200){ a=ri(-9,9); b=ri(-9,9); if(a!==0&&b!==0)break; }
  var ans=a+b;
  var ds=u2Distr(ans,[a-b, -(a+b), Math.abs(a)+Math.abs(b), -Math.abs(a)-Math.abs(b), Math.abs(Math.abs(a)-Math.abs(b))]);
  var fbFor=function(z){ if(z===a-b)return "That subtracts the second integer instead of adding it."; if(z===-(a+b))return "That has the right size but the wrong sign."; if(z===Math.abs(a)+Math.abs(b))return "That adds the sizes and drops the signs; the signs decide the result's sign."; return "That does not follow the sign rules for addition."; };
  return mcq("What is \\("+a+" + "+u2Sg(b)+"\\)?",
    {t:String(ans), fb:"Correct: "+((a>0)===(b>0)?"same signs, add the sizes and keep the sign.":"different signs, subtract the sizes and keep the sign of the larger.")},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"+")+" So \\("+a+" + "+u2Sg(b)+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Look at the signs first: same signs and different signs follow different rules.", "Start by comparing the sizes of the two integers."]);

E("u2-add-numberline", 2, ["6.26"], 1, "gen", function(){
  var a=ri(-5,5), b=0,g=0;
  while(g++<100){ b=ri(-5,5); if(b!==0)break; }
  var end=a+b;
  var ds=u2Distr(end,[a-b, end+1, end-1, -end]);
  var q=mcq("The number line shows a jump that starts at \\("+a+"\\) and moves "+Math.abs(b)+" units to the "+(b>0?"right":"left")+". What value does the jump land on?",
    {t:String(end), fb:"Correct: starting at "+a+" and moving "+Math.abs(b)+" units "+(b>0?"right (adding "+b+")":"left (adding "+b+")")+" lands on "+end+"."},
    ds.map(function(z){return {t:String(z), fb:"Count the landing tick again: the jump starts at "+a+" and covers "+Math.abs(b)+" units."};}),
    "Start at \\("+a+"\\) and count "+Math.abs(b)+" units to the "+(b>0?"right":"left")+": the jump lands on \\("+end+"\\), which is \\("+a+" + "+u2Sg(b)+" = "+end+"\\). The answer is <b>"+end+"</b>.",
    {a:a,b:b});
  q.figure=u2Line(a,end,(b>0?"+":"")+b,true);
  return q;
}, ["The direction of the jump tells you the sign of what is added.", "Start at the marked point and count the ticks the arrow covers."]);

E("u2-sub-basic", 2, ["6.27"], 1, "gen", function(){
  var a=ri(-9,9), b=0,g=0;
  while(g++<100){ b=ri(-9,9); if(b!==0)break; }
  var ans=a-b;
  var ds=u2Distr(ans,[a+b, -(a-b), b-a, ans+2*b]);
  var fbFor=function(z){ if(z===a+b&&b<0)return "That drops the extra minus sign; subtracting a negative adds."; if(z===a+b)return "That adds the second integer instead of subtracting it."; if(z===b-a)return "That subtracts in the wrong order."; return "That does not match rewriting the subtraction as adding the opposite."; };
  return mcq("What is \\("+a+" - "+u2Sg(b)+"\\)?",
    {t:String(ans), fb:"Correct: subtracting is adding the opposite, so this is "+a+" + "+u2Sg(-b)+"."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"-")+" Then \\("+a+" + "+u2Sg(-b)+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Change the subtraction into adding the opposite first.", "Start by flipping the sign of the number being subtracted."]);

E("u2-opposites-zero", 2, ["6.24"], 1, "var", varset([
  function(){ return mcq("Which pair of integers has a sum of 0?",
    {t:"7 and -7", fb:"Correct: opposites are the same distance from 0 in opposite directions, so they cancel."},
    [{t:"7 and 7", fb:"That pair adds to 14; both integers have the same sign."},
     {t:"-7 and -7", fb:"That pair adds to -14; both integers have the same sign."},
     {t:"7 and -6", fb:"That pair adds to 1; the sizes differ, so they do not cancel completely."}],
    "Opposite integers have the same size and opposite signs, so their sum is 0: \\(7 + (-7) = 0\\). The answer is <b>7 and -7</b>.", {}); },
  function(){ return mcq("A tile model shows 5 positive tiles and 5 negative tiles. What is the total value of the model?",
    {t:"0", fb:"Correct: each positive tile pairs with a negative tile to make a zero pair."},
    [{t:"10", fb:"That counts the tiles but ignores their signs; the pairs cancel."},
     {t:"-10", fb:"That treats every tile as negative; half of them are positive."},
     {t:"5", fb:"That counts only one set; the other set cancels it."}],
    "Pair each positive tile with a negative tile: each pair is worth \\(1 + (-1) = 0\\), so five pairs total 0. The answer is <b>0</b>.", {}); },
  function(){ return mcq("Why do \\((+6)\\) and \\((-6)\\) add to zero?",
    {t:"They are the same distance from 0 in opposite directions, so they cancel each other out.", fb:"Correct: equal sizes with opposite signs sum to zero."},
    [{t:"Because both of them are close to 0, and numbers close to 0 add to 0 in pairs like this.", fb:"Six is not especially close to 0; it is the matching sizes and opposite signs that matter."},
     {t:"Because adding any two integers gives 0, whatever the two integers happen to be in the question.", fb:"Most pairs do not give 0; only opposites do."},
     {t:"Because the negative number is ignored in addition and does not count toward the total.", fb:"The negative number counts fully; it cancels the positive one."}],
    "On a number line, \\(+6\\) and \\(-6\\) sit the same distance from 0 on opposite sides, so their sum is 0. The answer is <b>they are opposites and cancel</b>.", {}); },
  function(){ return mcq("What must be added to \\(-8\\) to give 0?",
    {t:"8", fb:"Correct: the opposite of -8 is 8, and opposites sum to zero."},
    [{t:"-8", fb:"That gives -16; it doubles the negative instead of cancelling it."},
     {t:"0", fb:"Adding 0 leaves the value at -8."},
     {t:"16", fb:"That overshoots: -8 plus 16 is 8, not 0."}],
    "The number that cancels \\(-8\\) is its opposite, \\(8\\): \\(-8 + 8 = 0\\). The answer is <b>8</b>.", {}); },
  function(){ return mcq("An account balance is -$40. A deposit brings the balance exactly to $0. How large was the deposit?",
    {t:"$40", fb:"Correct: a deposit of 40 cancels the -40 balance."},
    [{t:"$0", fb:"A deposit of 0 would leave the balance at -$40."},
     {t:"$80", fb:"That would take the balance to +$40, past zero."},
     {t:"-$40", fb:"A negative deposit would make the balance more negative."}],
    "The deposit must be the opposite of the balance: \\(-40 + 40 = 0\\). The answer is <b>$40</b>.", {}); }
]), ["Opposites have the same size and opposite signs.", "Start by pairing each positive value with a matching negative value."]);

E("u2-add-context", 2, ["6.25","6.29"], 1, "gen", function(){
  var T=pick([
    {pre:"At dawn the temperature is ", mid:" degrees. By noon it ", ch:["rises by ","drops by "], post:" degrees. What is the temperature at noon?", unit:" degrees"},
    {pre:"A diver is ", mid:" m relative to the surface (below is negative). The diver then ", ch:["swims up ","sinks "], post:" m. What is the diver's new position, in metres?", unit:" m"},
    {pre:"A team's score is ", mid:" points. On the next play the team ", ch:["gains ","loses "], post:" points. What is the team's score now?", unit:" points"},
    {pre:"An account balance is $", mid:". A payment of $", ch:null, post:" is made (a payment lowers the balance). What is the new balance, in dollars?", unit:""}]);
  var a=ri(-18,18), mag=ri(3,16);
  if(T.pre.indexOf("diver")>=0&&a>0)a=-a;
  if(T.ch){
    var up=pick([true,false]); var b=up?mag:-mag;
    var ans=a+b;
    var ds=u2Distr(ans,[a-b, -ans, a+ (up?-mag:mag)]);
    return mcq(T.pre+"\\("+a+"\\)"+T.mid+(up?T.ch[0]:T.ch[1])+"\\("+mag+"\\)"+T.post,
      {t:String(ans), fb:"Correct: "+(up?"a rise adds "+mag:"a drop adds -"+mag)+", giving "+a+" + "+u2Sg(b)+" = "+ans+"."},
      ds.map(function(z){return {t:String(z), fb:"That treats the change with the wrong sign. A "+(up?"rise is positive":"drop is negative")+"."};}),
      "Write the change as a signed integer: \\("+a+" + "+u2Sg(b)+" = "+ans+"\\). The answer is <b>"+ans+T.unit+"</b>.",
      {a:a,b:b});
  }
  var ans2=a-mag;
  var ds2=u2Distr(ans2,[a+mag, -ans2, a]);
  return mcq(T.pre+"\\("+a+"\\)"+T.mid+"\\("+mag+"\\)"+T.post,
    {t:String(ans2), fb:"Correct: a payment subtracts "+mag+" from the balance."},
    ds2.map(function(z){return {t:String(z), fb:"A payment lowers the balance, so the "+mag+" is subtracted, not added."};}),
    "\\[ \\begin{aligned} \\text{new balance} &= "+a+" - "+mag+" \\\\ &= "+ans2+" \\end{aligned} \\] The answer is <b>$"+ans2+"</b>.",
    {a:a,b:-mag});
}, ["Turn words like rises, drops, gains and loses into signed numbers first.", "Start by writing the starting value and the signed change as an addition."]);

E("u2-sub-numberline", 2, ["6.28"], 1, "gen", function(){
  var a=ri(-5,6), b=0,g=0;
  while(g++<100){ b=ri(-5,5); if(b!==0)break; }
  var end=a-b, move=-b;
  var ds=u2Distr(end,[a+b, -end, end+ (move>0?1:-1)]);
  var q=mcq("The number line models the subtraction \\("+a+" - "+u2Sg(b)+"\\) as a jump from \\("+a+"\\). What is the result of the subtraction?",
    {t:String(end), fb:"Correct: subtracting "+b+" moves "+Math.abs(move)+" units to the "+(move>0?"right":"left")+", landing on "+end+"."},
    ds.map(function(z){return {t:String(z), fb:"Watch the direction: subtracting "+b+" is the same as adding "+u2Sg(move)+"."};}),
    "Subtracting is adding the opposite: \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(move)+" = "+end+"\\). The jump lands on \\("+end+"\\). The answer is <b>"+end+"</b>.",
    {a:a,b:b});
  q.figure=u2Line(a,end,(move>0?"+":"")+move,true);
  return q;
}, ["A subtraction jump moves by the opposite of the number being subtracted.", "Start by rewriting the subtraction as an addition."]);

E("u2-subtract-negative", 2, ["6.27"], 1, "gen", function(){
  var mode=pick(["subneg","subneg","subpos"]);
  var a=ri(-8,8), b, ans;
  if(mode==="subneg"){ b=-ri(2,9); } else { b=ri(2,9); }
  ans=a-b;
  var ds=u2Distr(ans,[a+b, -(ans), b-a, a-Math.abs(b)]);
  var fbFor=function(z){ if(z===a+b&&mode==="subneg")return "That treats the second negative as an ordinary subtraction; subtracting a negative adds instead."; if(z===a+b)return "That adds the number instead of subtracting it."; if(z===b-a)return "That subtracts in the wrong order."; return "That keeps the subtraction as a plain move down; rewrite it as adding the opposite."; };
  return mcq("What is \\("+a+" - "+u2Sg(b)+"\\)?",
    {t:String(ans), fb:"Correct: "+(mode==="subneg"?"the two negatives combine into adding "+Math.abs(b)+".":"subtracting "+b+" moves down by "+b+".")},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    u2SignRuleSol(a,b,"-")+" Then \\("+a+" + "+u2Sg(-b)+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {a:a,b:b,mode:mode,shape:(mode)});
}, ["Two negatives in a row change the operation: subtracting a negative adds.", "Start by rewriting the subtraction as adding the opposite."]);

E("u2-mixed-chain", 2, ["6.29","6.25","6.27"], 1, "gen", function(){
  var a=ri(-9,9), b=ri(-9,9), c=ri(-9,9), g=0;
  while(g++<100&&(b===0||c===0)){ b=ri(-9,9); c=ri(-9,9); }
  var subFirst=pick([true,false]);
  var ans=subFirst?(a-b)+c:(a+b)-c;
  var expr=subFirst?(a+" - "+u2Sg(b)+" + "+u2Sg(c)):(a+" + "+u2Sg(b)+" - "+u2Sg(c));
  var wrong1=subFirst?(a+b)+c:(a-b)-c, wrong2=subFirst?(a-b)-c:(a+b)+c;
  var ds=u2Distr(ans,[wrong1,wrong2,-ans]);
  var stepTxt=subFirst?("First \\("+a+" - "+u2Sg(b)+" = "+(a-b)+"\\), then add \\("+u2Sg(c)+"\\)"):("First \\("+a+" + "+u2Sg(b)+" = "+(a+b)+"\\), then subtract \\("+u2Sg(c)+"\\)");
  return mcq("What is \\("+expr+"\\)?",
    {t:String(ans), fb:"Correct: work left to right and the total is "+ans+"."},
    ds.map(function(z){return {t:String(z), fb:"That changes one of the signs along the way. Work left to right, one step at a time."};}),
    stepTxt+": the result is \\("+ans+"\\). The answer is <b>"+ans+"</b>.",
    {a:a,b:b,c:c});
}, ["Work left to right, one operation at a time.", "Start by doing the first operation and writing down the running total."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. Level 1 boundary, with the error-framing principle (November 26, 2026): the student's error is described in the stem but never has to be identified, and the delivered work is one integer addition or subtraction, a single cued operation.
// LEVELBASIS: u2-error-spot=add or subtract two integers (6.25, 6.27)
E("u2-error-spot", 2, ["6.25","6.27"], 1, "var", varset([
  function(){ return mcq("A student works out \\((-4) + (-5)\\) and writes 9, saying the sizes add to 9. What is the correct answer?",
    {t:"-9", fb:"Correct: same signs add the sizes and keep the negative sign."},
    [{t:"9", fb:"That is the student's answer: the sizes add to 9, but two negatives give a negative total."},
     {t:"-1", fb:"That subtracts the sizes; with the same signs, the sizes are added."},
     {t:"1", fb:"That subtracts the sizes and drops the sign as well."}],
    "Both integers are negative, so add the sizes, \\(4 + 5 = 9\\), and keep the negative sign: \\(-9\\). The answer is <b>-9</b>.", {}); },
  function(){ return mcq("A student works out \\(3 - (-6)\\) and writes -3, saying 3 take away 6 is -3. What is the correct answer?",
    {t:"9", fb:"Correct: subtracting -6 is the same as adding 6."},
    [{t:"-3", fb:"That is the student's answer: it treats the problem as 3 - 6 and misses the second negative."},
     {t:"-9", fb:"That adds the sizes but keeps a negative sign; the value rises above 3."},
     {t:"3", fb:"That ignores the -6 completely; it still changes the value."}],
    "Rewrite as addition of the opposite: \\(3 - (-6) = 3 + 6 = 9\\). The answer is <b>9</b>.", {}); },
  function(){ return mcq("A student works out \\((-7) + 4\\) and writes -11, saying the sizes always add. What is the correct answer?",
    {t:"-3", fb:"Correct: different signs subtract the sizes, 7 - 4 = 3, and keep the sign of the larger, negative."},
    [{t:"-11", fb:"That is the student's answer: sizes are only added when the signs match."},
     {t:"3", fb:"That has the right size but the wrong sign; the larger integer is -7."},
     {t:"11", fb:"That adds the sizes and drops both signs."}],
    "The signs differ, so subtract the sizes: \\(7 - 4 = 3\\), and the larger integer is negative, giving \\(-3\\). The answer is <b>-3</b>.", {}); },
  function(){ return mcq("A student works out \\((-2) - (-8)\\) and writes -10, saying the sizes add and stay negative. What is the correct answer?",
    {t:"6", fb:"Correct: subtracting -8 adds 8, and -2 + 8 = 6."},
    [{t:"-10", fb:"That is the student's answer: it adds the sizes as if both steps went downward."},
     {t:"-6", fb:"That keeps a negative sign; after adding 8 the value passes 0."},
     {t:"10", fb:"That adds both sizes as positives and ignores the starting -2."}],
    "Rewrite: \\((-2) - (-8) = -2 + 8 = 6\\). The answer is <b>6</b>.", {}); },
  function(){ return mcq("A student works out \\(5 + (-9)\\) and writes 4, saying the answer takes the sign of the first number. What is the correct answer?",
    {t:"-4", fb:"Correct: the sizes subtract to 4, and the sign comes from the larger integer, -9."},
    [{t:"4", fb:"That is the student's answer: the sign follows the integer with the larger size, which is -9."},
     {t:"-14", fb:"That adds the sizes; with different signs, the sizes are subtracted."},
     {t:"14", fb:"That adds the sizes and drops the signs."}],
    "Different signs: subtract the sizes, \\(9 - 5 = 4\\), and keep the sign of the larger size, negative: \\(-4\\). The answer is <b>-4</b>.", {}); }
]), ["Name the student's error first, then redo the calculation with the sign rules.", "Start by deciding whether the signs are the same or different."]);

E("u2-problem-two-step", 2, ["6.29"], 1, "gen", function(){
  var T=pick([
    {pre:"A submarine is at ", unit:" m relative to the surface (below the surface is negative). It ", v:["rises ","dives "], mid:" m, then it ", post:" m. What is its final position, in metres?"},
    {pre:"The temperature at supper time is ", unit:" degrees. Overnight it ", v:["rises ","falls "], mid:" degrees, then in the morning it ", post:" degrees. What is the morning temperature, in degrees?"},
    {pre:"A hiker's position is ", unit:" m relative to the trailhead (below the trailhead is negative). It ", v:["rises ","drops "], mid:" m, then it ", post:" m. What is the final position, in metres?"}]);
  var s=ri(-20,20), up1=pick([true,false]), up2=pick([true,false]);
  if(T.pre.indexOf("submarine")>=0&&s>0)s=-s;
  var m1=ri(3,14), m2=ri(3,14);
  var ch1=up1?m1:-m1, ch2=up2?m2:-m2;
  var ans=s+ch1+ch2;
  var ds=u2Distr(ans,[s+ch1, s-ch1+ch2, s+ch1-ch2, -ans]);
  var verb=function(up,arr){ return up?arr[0]:arr[1]; };
  return mcq(T.pre+"\\("+s+"\\)"+T.unit+verb(up1,T.v)+"\\("+m1+"\\)"+T.mid+verb(up2,T.v)+"\\("+m2+"\\)"+T.post,
    {t:String(ans), fb:"Correct: the two signed changes are "+u2Sg(ch1)+" and "+u2Sg(ch2)+"."},
    ds.map(function(z){return {t:String(z), fb:"That mishandles one of the two changes. Give each change its sign and add both to the start."};}),
    "\\[ \\begin{aligned} \\text{final} &= "+s+" + "+u2Sg(ch1)+" + "+u2Sg(ch2)+" \\\\ &= "+(s+ch1)+" + "+u2Sg(ch2)+" \\\\ &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {s:s,ch1:ch1,ch2:ch2});
}, ["Give every change a sign, then add them to the starting value in order.", "Start by writing the first change as a signed number."]);

E("u2-add-cr", 2, ["6.25"], 1, "gen", function(){
  var a=0,b=0,g=0;
  while(g++<200){ a=ri(-28,28); b=ri(-28,28); if(a!==0&&b!==0&&(a>0)!==(b>0))break; }
  var ans=a+b;
  return numq("Calculate \\("+a+" + "+u2Sg(b)+"\\) and show the sign rule you used.", ans, 0,
    "The signs differ, so subtract the smaller size from the larger and keep the sign of the larger: \\(|"+a+"| - |"+b+"| = "+Math.abs(Math.abs(a)-Math.abs(b))+"\\), with the sign of \\("+(Math.abs(a)>Math.abs(b)?a:b)+"\\). \\[ \\begin{aligned} "+a+" + "+u2Sg(b)+" &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Decide the sign of the answer before working out its size.", "Start by comparing the sizes of the two integers."]);

E("u2-sub-cr", 2, ["6.27"], 1, "gen", function(){
  var a=ri(-24,24), b=0,g=0;
  while(g++<100){ b=ri(-24,24); if(b!==0)break; }
  var ans=a-b;
  return numq("Calculate \\("+a+" - "+u2Sg(b)+"\\) and show the rewriting step you used.", ans, 0,
    "\\[ \\begin{aligned} "+a+" - "+u2Sg(b)+" &= "+a+" + "+u2Sg(-b)+" \\\\ &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Rewrite the subtraction as adding the opposite, then use the addition rules.", "Start by flipping the sign of the number being subtracted."]);

E("u2-numberline-cr", 2, ["6.26","6.28"], 1, "gen", function(){
  var a=ri(-6,6), isSub=pick([true,false]), b=0,g=0;
  while(g++<100){ b=ri(-6,6); if(b!==0)break; }
  var end=isSub?a-b:a+b, move=isSub?-b:b;
  var q=numq("The number line shows a jump starting at \\("+a+"\\). The jump models "+(isSub?("the subtraction \\("+a+" - "+u2Sg(b)+"\\)"):("the addition \\("+a+" + "+u2Sg(b)+"\\)"))+". What value does the jump land on? Count the ticks as part of your work.", end, 0,
    (isSub?("Subtracting is adding the opposite: \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(move)+"\\). "):"")+"Starting at \\("+a+"\\) and moving "+Math.abs(move)+" units to the "+(move>0?"right":"left")+" lands on \\("+end+"\\). The answer is <b>"+end+"</b>.",
    {a:a,b:b,isSub:isSub,shape:isSub?"subtraction":"addition"});
  q.figure=u2Line(a,end,(move>0?"+":"")+move,false);
  return q;
}, ["The arrow's direction and length give the signed move.", "Start at the marked point and count ticks in the direction of the arrow."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. A chain of three integer gains and losses applied in the order given: multi-step execution of the taught integer routine for 6.29. Length of chain is not demand.
// LEVELBASIS: u2-problem-cr=solve a problem as a chain of integer additions and subtractions (6.29)
E("u2-problem-cr", 2, ["6.29"], 2, "gen", function(){
  var T=pick([
    {pre:"A weather station records a temperature of ", u:" degrees at 6 p.m. During the night the temperature falls ", mid:" degrees, then it rises ", post:" degrees by morning, then falls ", post2:" degrees more by noon. What is the temperature at noon, in degrees?"},
    {pre:"A submersible is at ", u:" m relative to the surface (below is negative). It dives ", mid:" m, then rises ", post:" m, then dives ", post2:" m more. What is its final position, in metres?"},
    {pre:"A game character has a score of ", u:" points. The character loses ", mid:" points, then gains ", post:" points, then loses ", post2:" points. What is the final score?"}]);
  var s=ri(-15,25), f1=ri(3,12), r=ri(3,12), f2=ri(2,10);
  var ans=s-f1+r-f2;
  return numq(T.pre+"\\("+s+"\\)"+T.u+"\\("+f1+"\\)"+T.mid+"\\("+r+"\\)"+T.post+"\\("+f2+"\\)"+T.post2, ans, 0,
    "\\[ \\begin{aligned} \\text{final} &= "+s+" - "+f1+" + "+r+" - "+f2+" \\\\ &= "+(s-f1)+" + "+r+" - "+f2+" \\\\ &= "+(s-f1+r)+" - "+f2+" \\\\ &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {s:s,f1:f1,r:r,f2:f2});
}, ["Give each change its sign and keep a running total.", "Start by writing the first change as a signed number added to the start."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The missing addend is the standard total-minus-known form, settled by one taught inverse move (add the opposite, which the stem itself names) and one integer subtraction: the Mathematics 9 missing-addend disposition. Level 2 boundary.
// LEVELBASIS: u2-missing-addend-cr=find a missing addend using the opposite (6.25, 6.24)
E("u2-missing-addend-cr", 2, ["6.25","6.24"], 2, "gen", function(){
  var a=0,b=ri(-15,15),g=0;
  while(g++<100){ a=ri(-15,15); if(a!==0)break; }
  var ans=b-a;
  return numq("Find the missing integer: \\(\\square + "+u2Sg(a)+" = "+b+"\\). Show how the opposite of "+u2Sg(a)+" helps you.", ans, 0,
    "Add the opposite of \\("+a+"\\) to both sides, so the box is left on its own: \\[ \\begin{aligned} \\square &= "+b+" - "+u2Sg(a)+" \\\\ &= "+b+" + "+u2Sg(-a)+" \\\\ &= "+ans+" \\end{aligned} \\] Check: \\("+ans+" + "+u2Sg(a)+" = "+b+"\\). The answer is <b>"+ans+"</b>.",
    {a:a,b:b});
}, ["Undo the addition by adding the opposite to both sides.", "Start by asking what cancels the known addend."]);
