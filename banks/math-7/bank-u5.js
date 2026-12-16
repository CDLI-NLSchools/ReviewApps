// Math 7 Unit 5 Operations with Fractions question bank
// Cut verbatim from the standalone bank source
// (math-7-review/bank-src.js, lines 2251 to 2651).
// CRMARKS: u5-simplify-solution=3
// CRMARKS: u5-problem-add=3
// CRMARKS: u5-problem-sub-mixed=2
// CRMARKS: u5-three-fractions=3
// CRMARKS: u5-mixed-multistep=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-add-like=2
// CRMARKS: u5-simplify-fraction=2
// CRMARKS: u5-common-denominator=2
// CRMARKS: u5-sub-like=2
// CRMARKS: u5-add-unlike=2
// CRMARKS: u5-sub-unlike=2
// CRMARKS: u5-add-mixed=2
// CRMARKS: u5-sub-mixed=2
// CRMARKS: u5-model-add-figure=2
// CRMARKS: u5-model-sub-figure=2
// CRMARKS: u5-model-sub-equation=2
// CRMARKS: u5-sub-mixed-borrow=3
// CRMARKS: u5-add-model-total=2
// CRMARKS: u5-sub-write-equation=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-add-like=a
// BIMODAL: u5-simplify-fraction=a
// BIMODAL: u5-common-denominator=a
// BIMODAL: u5-sub-like=a
// BIMODAL: u5-add-unlike=a
// BIMODAL: u5-sub-unlike=a
// BIMODAL: u5-add-mixed=a
// BIMODAL: u5-sub-mixed=a
// BIMODAL: u5-model-add-figure=a
// BIMODAL: u5-model-sub-figure=a
// BIMODAL: u5-model-sub-equation=a
// BIMODAL: u5-sub-mixed-borrow=a
// BIMODAL: u5-add-model-total=a
// BIMODAL: u5-sub-write-equation=a
// Level 2 depth build, December 4, 2026 (post-midterm queue): one new
// entry for the unit's two fragile codes, 6.13 and 6.14, whose only
// regular carrier was u5-add-model-total. Code 6.15 remains carried by
// prior knowledge entries only under Jason's November 27, 2026 ruling;
// nothing is authored for it.
// CRMARKS: u5-add-write-equation=2
// BIMODAL: u5-add-write-equation=a
/* ===== Unit 5 ===== */
/* Unit 5: Operations with Fractions (addition and subtraction, codes 6.13-6.23) */
function u5gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u5lcm(a,b){return a*b/u5gcd(a,b);}
function u5red(n,d){var g=u5gcd(n,d);return [n/g,d/g];}
function u5disp(n,d){var r=u5red(n,d);n=r[0];d=r[1];if(d===1)return String(n);if(n>d){var w=Math.floor(n/d),rem=n%d;if(rem===0)return String(w);return w+"\\frac{"+rem+"}{"+d+"}";}return "\\frac{"+n+"}{"+d+"}";}
function u5M(n,d){return "\\("+u5disp(n,d)+"\\)";}
function u5fopts(corr,errs){
  var cr=u5red(corr[0],corr[1]);var seen={};seen[cr[0]+"/"+cr[1]]=1;var out=[];
  function tryAdd(p,fb){if(out.length>=3)return;if(!p||p[0]<=0||p[1]<=0)return;var r=u5red(p[0],p[1]);var k=r[0]+"/"+r[1];if(seen[k])return;seen[k]=1;out.push({t:u5M(r[0],r[1]),fb:fb});}
  errs.forEach(function(e){tryAdd(e.p,e.fb);});
  [[cr[0]+1,cr[1]],[cr[0],cr[1]+1],[cr[0]+1,cr[1]+1],[cr[0]+2,cr[1]],[cr[0],cr[1]+2],[cr[0]+3,cr[1]+1]].forEach(function(p){tryAdd(p,"That value does not match the result you get from the steps in a correct solution.");});
  return out;
}
function u5iopts(corr,errs){
  var seen={};seen[corr]=1;var out=[];
  function tryAdd(v,fb){if(out.length>=3)return;if(v===undefined||v===null||isNaN(v))return;if(seen[v])return;seen[v]=1;out.push({t:String(v),fb:fb});}
  errs.forEach(function(e){tryAdd(e.v,e.fb);});
  [corr+1,corr-1,corr+2,corr+10,corr-2,corr+5].forEach(function(v){tryAdd(v,"That value does not match the result you get from the steps in a correct solution.");});
  return out;
}
function u5accept(N,D){
  var r=u5red(N,D);var out=[r[0]+"/"+r[1]];
  if(r[0]>r[1]){var w=Math.floor(r[0]/r[1]),rem=r[0]%r[1];if(rem>0)out.push(w+" "+rem+"/"+r[1]);}
  var dd=r[1],ok=true;while(dd%2===0)dd/=2;while(dd%5===0)dd/=5;if(dd===1){
    var val=r[0]/r[1];var s=val.toFixed(6).replace(/0+$/,"").replace(/\.$/,"");if(out.indexOf(s)<0)out.push(s);
  }
  return out;
}
function u5barsSVG(rows){
  var h=rows.length*58+12;var out='<svg viewBox="0 0 340 '+h+'" xmlns="http://www.w3.org/2000/svg" role="img">';
  rows.forEach(function(r,idx){var y=8+idx*58;var x0=20,w=300,seg=w/r.d,i,x;
    for(i=0;i<r.d;i++){x=x0+i*seg;if(i<r.n)out+='<rect x="'+fmt(x,1)+'" y="'+y+'" width="'+fmt(seg,1)+'" height="30" fill="'+FIG_SHADE+'"/>';}
    out+='<rect x="'+x0+'" y="'+y+'" width="'+w+'" height="30" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    for(i=0;i<=r.d;i++){x=x0+i*seg;out+='<line x1="'+fmt(x,1)+'" y1="'+y+'" x2="'+fmt(x,1)+'" y2="'+(y+30)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';}
    if(r.cross){for(i=r.n-r.cross;i<r.n;i++){x=x0+i*seg;out+='<line x1="'+fmt(x,1)+'" y1="'+y+'" x2="'+fmt(x+seg,1)+'" y2="'+(y+30)+'" stroke="'+FIG_ALT+'" stroke-width="1.8"/><line x1="'+fmt(x+seg,1)+'" y1="'+y+'" x2="'+fmt(x,1)+'" y2="'+(y+30)+'" stroke="'+FIG_ALT+'" stroke-width="1.8"/>';}}
    out+='<text x="170" y="'+(y+50)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle">'+r.label+'</text>';
  });
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u5-sub-unlike
// CONTEXT: u5-add-mixed
// CONTEXT: u5-sub-mixed
// CONTEXT: u5-problem-add
// CONTEXT: u5-problem-sub-mixed
// CONTEXT: u5-sub-mixed-borrow
// CONTEXT: u5-three-fractions
// CONTEXT: u5-mixed-multistep
// CONTEXT: u5-add-model-total
// CONTEXT: u5-add-like
// CONTEXT: u5-sub-like
// CONTEXT: u5-add-unlike
// CONTEXT: u5-simplify-solution
E("u5-add-like", 5, ["6.14","6.13"], 1, "gen", function(){
  var d=pick([4,5,6,7,8,9,10,11,12]);var a=ri(1,d-2);var b=ri(1,d-1-a);var s=a+b;
  var ctx=pick(["pure","trail","recipe"]);
  var prompt;
  if(ctx==="trail")prompt="A hiker walks "+u5M(a,d)+" of a trail in the morning and "+u5M(b,d)+" of the trail in the afternoon. What fraction of the trail did the hiker walk in all?";
  else if(ctx==="recipe")prompt="A recipe uses "+u5M(a,d)+" of a cup of oats and then another "+u5M(b,d)+" of a cup of oats. How many cups of oats is that in all?";
  else prompt="What is "+u5M(a,d)+" + "+u5M(b,d)+"?";
  var sol="Think of one whole split into "+d+" equal parts. Both fractions count parts of that same size, so add the numerators and keep the denominator.\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d);
  var rr=u5red(s,d);if(rr[0]!==s||rr[1]!==d)sol+=" \\\\ &= "+u5disp(s,d);
  sol+=" \\end{aligned} \\] The answer is <b>"+u5M(s,d)+"</b>.";
  return mcq(prompt,{t:u5M(s,d),fb:"Yes: the parts are the same size, so "+a+" parts + "+b+" parts = "+s+" parts of size "+d+"." },
    u5fopts([s,d],[{p:[s,2*d],fb:"That adds the denominators as well. The size of the parts does not change when you add parts together."},{p:[Math.abs(a-b),d],fb:"That subtracts the numerators. The question asks for the total, so the numerators are added."},{p:[s+1,d],fb:"That counts one part too many: "+a+" + "+b+" = "+s+", not "+(s+1)+"."}]),
    sol,{mode:"add-like",a:a,b:b,d:d});
}, ["The denominators match, so the parts are the same size.", "Start by adding the numerators and keeping the denominator the same."]);

E("u5-simplify-fraction", 5, ["6.15"], 1, "gen", function(){
  var q=pick([3,4,5,6,7,8,9,10,11,12]);var p=ri(1,q-1);var cnt=0;
  while(u5gcd(p,q)!==1&&cnt<40){p=ri(1,q-1);cnt++;}
  if(u5gcd(p,q)!==1){p=1;}
  var k=ri(2,6);var N=p*k,D=q*k;
  var ctx=pick(["pure","length","mass","time"]);
  var prompt;
  if(ctx==="length")prompt="A strip is "+u5M(N,D)+" of a metre long. Write this length as a fraction in lowest terms.";
  else if(ctx==="mass")prompt="A bag has a mass of "+u5M(N,D)+" of a kilogram. Write this mass as a fraction in lowest terms.";
  else if(ctx==="time")prompt="A task takes "+u5M(N,D)+" of an hour. Write this time as a fraction in lowest terms.";
  else prompt="Write "+u5M(N,D)+" in lowest terms.";
  var sol="The greatest common factor of "+N+" and "+D+" is "+k+". Divide the numerator and the denominator by "+k+".\\[ \\begin{aligned} "+FR(N,D)+" &= "+FR(N/k,D/k)+" \\end{aligned} \\] The answer is <b>"+u5M(p,q)+"</b>.";
  return mcq(prompt,{t:u5M(p,q),fb:"Yes: dividing "+N+" and "+D+" each by their common factor "+k+" gives lowest terms."},
    u5fopts([p,q],[{p:[p,D],fb:"That divides only the numerator by "+k+". The denominator must be divided by the same factor."},{p:[N,q],fb:"That divides only the denominator by "+k+". The numerator must be divided by the same factor."},{p:[N-k,D-k],fb:"That subtracts "+k+" from the top and bottom. Simplifying means dividing by a common factor, not subtracting."}]),
    sol,{mode:"simplify",p:p,q:q,k:k});
}, ["Look for the largest number that divides both the numerator and the denominator.", "Start by listing factors of the numerator and the denominator and finding the one they share."]);

E("u5-common-denominator", 5, ["6.16"], 1, "gen", function(){
  var pairs=[[2,4],[2,6],[3,6],[4,6],[3,4],[4,8],[5,10],[6,8],[3,8],[4,10],[5,6],[6,10],[8,12],[9,12],[4,12],[3,9],[5,15],[6,9],[8,10],[10,15]];
  var pr=pick(pairs);var d1=pr[0],d2=pr[1];var L=u5lcm(d1,d2);
  var na=ri(1,d1-1),nb=ri(1,d2-1);
  var prompt="What is the least common denominator of "+u5M(na,d1)+" and "+u5M(nb,d2)+"?";
  var sol="List multiples of "+d1+": "+d1+", "+(2*d1)+", "+(3*d1)+", "+(4*d1)+". List multiples of "+d2+": "+d2+", "+(2*d2)+", "+(3*d2)+", "+(4*d2)+". The first multiple they share is "+L+", so the least common denominator is <b>"+L+"</b>.";
  return mcq(prompt,{t:String(L),fb:"Yes: "+L+" is the smallest number that is a multiple of both "+d1+" and "+d2+"."},
    u5iopts(L,[{v:d1*d2,fb:"That is the product of the denominators. It is a common denominator, but not the least one here."},{v:d1+d2,fb:"That adds the denominators. A common denominator must be a multiple of each denominator."},{v:Math.max(d1,d2),fb:"That is just the larger denominator, and "+Math.min(d1,d2)+" does not divide it evenly here."}]),
    sol,{mode:"lcd",d1:d1,d2:d2});
}, ["A common denominator is a multiple of both denominators.", "Start by listing the multiples of the larger denominator until you find one the other denominator divides."]);

E("u5-sub-like", 5, ["6.19"], 1, "gen", function(){
  var d=pick([4,5,6,7,8,9,10,12]);var a=ri(3,d-1);var b=ri(1,a-1);var s=a-b;
  var ctx=pick(["pure","ribbon","tank"]);
  var prompt;
  if(ctx==="ribbon")prompt="A ribbon is "+u5M(a,d)+" of a metre long. A piece "+u5M(b,d)+" of a metre is cut off. How much ribbon is left?";
  else if(ctx==="tank")prompt="A tank is "+u5M(a,d)+" full. Then "+u5M(b,d)+" of the tank is used. What fraction of the tank is left?";
  else prompt="What is "+u5M(a,d)+" - "+u5M(b,d)+"?";
  var sol="The parts are the same size, so subtract the numerators and keep the denominator.\\[ \\begin{aligned} "+FR(a,d)+" - "+FR(b,d)+" &= "+FR(s,d);
  var rr=u5red(s,d);if(rr[0]!==s||rr[1]!==d)sol+=" \\\\ &= "+u5disp(s,d);
  sol+=" \\end{aligned} \\] The answer is <b>"+u5M(s,d)+"</b>.";
  return mcq(prompt,{t:u5M(s,d),fb:"Yes: "+a+" parts take away "+b+" parts leaves "+s+" parts of size "+d+"."},
    u5fopts([s,d],[{p:[a+b,d],fb:"That adds the numerators. The question asks how much is left, so subtract."},{p:[s,2*d],fb:"That changes the denominator. Subtracting parts does not change the size of each part."},{p:[s+1,d],fb:"That counts one part too many: "+a+" - "+b+" = "+s+", not "+(s+1)+"."}]),
    sol,{mode:"sub-like",a:a,b:b,d:d});
}, ["The denominators match, so the parts are the same size.", "Start by subtracting the numerators and keeping the denominator the same."]);

E("u5-add-unlike", 5, ["6.17","6.16"], 2, "gen", function(){
  var d1=2,d2=3,a=1,c=1,cnt=0,L=6;
  while(cnt<60){d1=pick([2,3,4,5,6,8,9,10,12]);d2=pick([2,3,4,5,6,8,9,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>36){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);break;}
  if(cnt>=60){d1=4;d2=3;a=1;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1+c*m2;
  var ctx=pick(["pure","punch","walk"]);
  var prompt;
  if(ctx==="punch")prompt="A jug holds "+u5M(a,d1)+" of a litre of juice. Another "+u5M(c,d2)+" of a litre is poured in. How much juice is in the jug now, in litres?";
  else if(ctx==="walk")prompt="Sam walks "+u5M(a,d1)+" of a kilometre before lunch and "+u5M(c,d2)+" of a kilometre after lunch. How far does Sam walk in all, in kilometres?";
  else prompt="What is "+u5M(a,d1)+" + "+u5M(c,d2)+"?";
  var sol="Use the common denominator "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" + "+FR(c,d2)+" &= "+FR(a*m1,L)+" + "+FR(c*m2,L)+" \\\\ &= "+FR(N,L);
  var rr=u5red(N,L);if(rr[0]!==N||rr[1]!==L)sol+=" \\\\ &= "+u5disp(N,L);
  sol+=" \\end{aligned} \\] The answer is <b>"+u5M(N,L)+"</b>.";
  return mcq(prompt,{t:u5M(N,L),fb:"Yes: rewritten over the common denominator "+L+", the numerators add to "+N+"."},
    u5fopts([N,L],[{p:[a+c,d1+d2],fb:"That adds the tops and the bottoms. Fractions can only be added once they share a denominator."},{p:[a*m1+c,L],fb:"That rewrites only the first fraction over "+L+". The second fraction must be rewritten too."},{p:[a+c*m2,L],fb:"That rewrites only the second fraction over "+L+". The first fraction must be rewritten too."}]),
    sol,{mode:"add-unlike",a:a,d1:d1,c:c,d2:d2});
}, ["The parts are different sizes, so the fractions need a common denominator first.", "Start by finding the least common multiple of the two denominators."]);

E("u5-sub-unlike", 5, ["6.19","6.16"], 2, "gen", function(){
  var d1=2,d2=3,a=1,c=1,cnt=0,L=6;
  while(cnt<60){d1=pick([3,4,5,6,8,9,10,12]);d2=pick([2,3,4,5,6,8,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>36){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);if(a*L/d1<=c*L/d2){cnt++;continue;}break;}
  if(cnt>=60){d1=3;d2=4;a=2;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1-c*m2;
  var ctx=pick(["pure","flour","paint"]);
  var prompt;
  if(ctx==="flour")prompt="A bin holds "+u5M(a,d1)+" of a kilogram of flour. A baker takes out "+u5M(c,d2)+" of a kilogram. How much flour is left, in kilograms?";
  else if(ctx==="paint")prompt="A can is "+u5M(a,d1)+" full of paint. Then "+u5M(c,d2)+" of the can is used on a fence. What fraction of the can is left?";
  else prompt="What is "+u5M(a,d1)+" - "+u5M(c,d2)+"?";
  var sol="Use the common denominator "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" - "+FR(c,d2)+" &= "+FR(a*m1,L)+" - "+FR(c*m2,L)+" \\\\ &= "+FR(N,L);
  var rr=u5red(N,L);if(rr[0]!==N||rr[1]!==L)sol+=" \\\\ &= "+u5disp(N,L);
  sol+=" \\end{aligned} \\] The answer is <b>"+u5M(N,L)+"</b>.";
  return mcq(prompt,{t:u5M(N,L),fb:"Yes: rewritten over the common denominator "+L+", the difference of the numerators is "+N+"."},
    u5fopts([N,L],[{p:[Math.abs(a-c),Math.abs(d1-d2)|| (d1+d2)],fb:"That subtracts the tops and the bottoms. Fractions can only be subtracted once they share a denominator."},{p:[a*m1-c,L],fb:"That rewrites only the first fraction over "+L+". The second fraction must be rewritten too."},{p:[a*m1+c*m2,L],fb:"That adds the rewritten numerators. The question asks for a difference, so subtract."}]),
    sol,{mode:"sub-unlike",a:a,d1:d1,c:c,d2:d2});
}, ["The parts are different sizes, so the fractions need a common denominator first.", "Start by rewriting both fractions over the least common multiple of the denominators."]);

E("u5-add-mixed", 5, ["6.21","6.20"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w1=ri(1,5),w2=ri(1,4);var n1=ri(1,d-1),n2=ri(1,d-1);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n1=ri(1,d-1);n2=ri(1,d-1);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=5;n1=ri(1,4);n2=ri(1,4);}
  var W=w1+w2,S=n1+n2;var N=W*d+S;
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","bags","laps"]);
  var prompt;
  if(ctx==="bags")prompt="One bag holds "+ "\\("+A+"\\)"+" kilograms of soil and another holds "+"\\("+B+"\\)"+" kilograms. What is the total mass, in kilograms?";
  else if(ctx==="laps")prompt="A runner completes "+"\\("+A+"\\)"+" laps in the morning and "+"\\("+B+"\\)"+" laps in the evening. How many laps is that in all?";
  else prompt="What is "+"\\("+A+"\\)"+" + "+"\\("+B+"\\)"+"?";
  var sol="Add the whole numbers, then add the fraction parts."+(S>=d?" The fraction parts add to more than one whole, so regroup.":"")+"\\[ \\begin{aligned} "+A+" + "+B+" &= "+W+" + "+FR(S,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Yes: the wholes add to "+W+" and the fraction parts add to "+S+"/"+d+", which combines to this total."},
    u5fopts([N,d],[{p:[W*d+(S%d),d],fb:"That keeps the fraction part below one whole but forgets to regroup the extra whole when the fraction parts add past "+d+"/"+d+"."},{p:[W*2*d+S,2*d],fb:"That adds the denominators of the fraction parts. The parts are the same size, so the denominator stays "+d+"."},{p:[W*d+Math.abs(n1-n2),d],fb:"That subtracts the fraction parts. The question asks for a total, so add them."}]),
    sol,{mode:"add-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Work with the whole numbers and the fraction parts separately.", "Start by adding the whole numbers, then add the numerators of the fraction parts."]);

E("u5-sub-mixed", 5, ["6.21","6.20"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n2=ri(1,d-2);var n1=n2+ri(1,d-1-n2);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n2=ri(1,d-2);n1=n2+ri(1,d-1-n2);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n2=ri(1,5);n1=n2+ri(1,6-n2);}
  var N=(w1-w2)*d+(n1-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","board","water"]);
  var prompt;
  if(ctx==="board")prompt="A board is "+"\\("+A+"\\)"+" metres long. A piece "+"\\("+B+"\\)"+" metres long is cut off. How much board is left, in metres?";
  else if(ctx==="water")prompt="A cooler holds "+"\\("+A+"\\)"+" litres of water. A team drinks "+"\\("+B+"\\)"+" litres. How much water is left, in litres?";
  else prompt="What is "+"\\("+A+"\\)"+" - "+"\\("+B+"\\)"+"?";
  var sol="Subtract the whole numbers, then subtract the fraction parts.\\[ \\begin{aligned} "+A+" - "+B+" &= "+(w1-w2)+" + "+FR(n1-n2,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Yes: the wholes differ by "+(w1-w2)+" and the fraction parts differ by "+(n1-n2)+"/"+d+"."},
    u5fopts([N,d],[{p:[(w1-w2)*d+(n1+n2),d],fb:"That adds the fraction parts. The question asks how much is left, so subtract the fraction parts too."},{p:[(w1+w2)*d+(n1-n2),d],fb:"That adds the whole numbers. Both the wholes and the fraction parts are subtracted here."},{p:[(w1-w2)*2*d+(n1-n2),2*d],fb:"That changes the denominator. The parts are the same size, so the denominator stays "+d+"." }]),
    sol,{mode:"sub-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Work with the whole numbers and the fraction parts separately.", "Start by subtracting the whole numbers, then subtract the numerators of the fraction parts."]);

E("u5-model-add-figure", 5, ["6.13","6.14"], 1, "gen", function(){
  var d=pick([4,5,6,8,10,12]);var a=ri(1,d-2);var b=ri(1,d-1-a);var s=a+b;
  var q=mcq("The two shaded strips model a sum. Each strip is one whole split into equal parts. What is the sum modelled by the strips?",
    {t:u5M(s,d),fb:"Yes: the first strip shades "+a+" of "+d+" parts and the second shades "+b+" of "+d+" parts, giving "+s+" parts of size "+d+" in all."},
    u5fopts([s,d],[{p:[s,2*d],fb:"That adds the denominators. Each strip is a whole split into "+d+" parts, so the part size stays the same."},{p:[Math.abs(a-b),d],fb:"That is the difference of the shaded parts. The strips model a sum, so add them."},{p:[s+1,d],fb:"Count the shaded parts again: "+a+" + "+b+" = "+s+", not "+(s+1)+"."}]),
    "Count the shaded parts on each strip. The first strip shows "+u5M(a,d)+" and the second shows "+u5M(b,d)+".\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\end{aligned} \\] The sum modelled is <b>"+u5M(s,d)+"</b>.",
    {mode:"model-add",a:a,b:b,d:d});
  q.figure=u5barsSVG([{n:a,d:d,label:a+"/"+d},{n:b,d:d,label:b+"/"+d}]);
  return q;
}, ["Each strip is one whole, and the shading shows the fraction parts.", "Start by reading the fraction shown by each strip, then add them."]);

E("u5-model-sub-figure", 5, ["6.18","6.19"], 1, "gen", function(){
  var d=pick([5,6,7,8,9,10,12]);var n=ri(3,d-1);var c=ri(1,n-1);var s=n-c;
  var q=mcq("The shaded strip models a subtraction. The crossed-out parts are taken away. What fraction of the strip is left shaded and not crossed out?",
    {t:u5M(s,d),fb:"Yes: "+n+" parts were shaded and "+c+" of them are crossed out, leaving "+s+" of the "+d+" parts."},
    u5fopts([s,d],[{p:[c,d],fb:"That is the part taken away, not the part left."},{p:[n,d],fb:"That is the amount shaded at the start, before any parts are crossed out."},{p:[s+1,d],fb:"Count again: "+n+" shaded parts take away "+c+" crossed parts leaves "+s+" parts."}]),
    "The strip starts with "+u5M(n,d)+" shaded, and "+u5M(c,d)+" is crossed out.\\[ \\begin{aligned} "+FR(n,d)+" - "+FR(c,d)+" &= "+FR(s,d)+" \\end{aligned} \\] The fraction left is <b>"+u5M(s,d)+"</b>.",
    {mode:"model-sub",n:n,c:c,d:d});
  q.figure=u5barsSVG([{n:n,d:d,label:n+"/"+d+" shaded, "+c+" crossed out",cross:c}]);
  return q;
}, ["The whole strip is split into equal parts, and the crossed parts are removed.", "Start by counting the shaded parts, then subtract the crossed-out parts."]);

E("u5-simplify-solution", 5, ["6.22","6.15"], 1, "gen", function(){
  var d=12,a=2,b=4,cnt=0,s=6;
  while(cnt<80){d=pick([6,8,9,10,12,14,15,16,18,20,21,22,24]);a=ri(1,d-2);b=ri(1,d-1-a);s=a+b;if(u5gcd(s,d)>=2)break;cnt++;}
  if(cnt>=80){d=12;a=2;b=4;s=6;}
  var rr=u5red(s,d);var g=u5gcd(s,d);
  var ctx=pick(["pure","gym","garden"]);
  var prompt;
  if(ctx==="gym")prompt="A student trains for "+u5M(a,d)+" of an hour on Monday and "+u5M(b,d)+" of an hour on Tuesday. How many hours is that in all? Give your answer as a fraction in lowest terms (for example, 3/4).";
  else if(ctx==="garden")prompt="A gardener waters "+u5M(a,d)+" of a bed in the morning and "+u5M(b,d)+" of the bed in the afternoon. What fraction of the bed is watered in all? Give your answer as a fraction in lowest terms (for example, 3/4).";
  else prompt="Calculate "+u5M(a,d)+" + "+u5M(b,d)+". Give your answer as a fraction in lowest terms (for example, 3/4).";
  var sol="Add the numerators, then simplify by dividing the numerator and the denominator by their common factor "+g+".\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\\\ &= "+u5disp(s,d)+" \\end{aligned} \\] The answer is <b>"+u5M(s,d)+"</b>.";
  return textq(prompt,u5accept(s,d),sol,{mode:"simplify-solution",a:a,b:b,d:d});
}, ["First add the fractions, then check whether the result can be simplified.", "Start by adding the numerators, since the denominators already match."]);

E("u5-problem-add", 5, ["6.23","6.17"], 2, "gen", function(){
  var d1=4,d2=3,a=1,c=1,cnt=0,L=12;
  while(cnt<60){d1=pick([2,3,4,5,6,8,10,12]);d2=pick([2,3,4,5,6,8,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>24){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);break;}
  if(cnt>=60){d1=4;d2=3;a=1;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1+c*m2;
  var ctx=pick(["flour","trail","paint"]);
  var prompt;
  if(ctx==="flour")prompt="A baker uses "+u5M(a,d1)+" of a cup of flour for a dough and "+u5M(c,d2)+" of a cup of flour for a topping. How many cups of flour does the baker use in all? Give your answer as a fraction or mixed number in lowest terms.";
  else if(ctx==="trail")prompt="A trail crew clears "+u5M(a,d1)+" of a kilometre of path on Saturday and "+u5M(c,d2)+" of a kilometre on Sunday. How many kilometres do they clear in all? Give your answer as a fraction or mixed number in lowest terms.";
  else prompt="A painter uses "+u5M(a,d1)+" of a can of paint on a door and "+u5M(c,d2)+" of a can on a window frame. How many cans of paint is that in all? Give your answer as a fraction or mixed number in lowest terms.";
  var sol="The amounts are added. Use the common denominator "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" + "+FR(c,d2)+" &= "+FR(a*m1,L)+" + "+FR(c*m2,L)+" \\\\ &= "+FR(N,L)+" \\\\ &= "+u5disp(N,L)+" \\end{aligned} \\] The answer is <b>"+u5M(N,L)+"</b>.";
  return textq(prompt,u5accept(N,L),sol,{mode:"problem-add",a:a,d1:d1,c:c,d2:d2});
}, ["The question asks for a total, so the two amounts are added.", "Start by finding a common denominator for the two fractions."]);

E("u5-problem-sub-mixed", 5, ["6.23","6.21"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n2=ri(1,d-2);var n1=n2+ri(1,d-1-n2);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n2=ri(1,d-2);n1=n2+ri(1,d-1-n2);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n2=ri(1,5);n1=n2+ri(1,6-n2);}
  var N=(w1-w2)*d+(n1-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["rope","juice","ribbon"]);
  var prompt;
  if(ctx==="rope")prompt="A rope is "+"\\("+A+"\\)"+" metres long. A piece "+"\\("+B+"\\)"+" metres long is cut off for a tent. How many metres of rope are left? Give your answer as a fraction or mixed number in lowest terms.";
  else if(ctx==="juice")prompt="A jug holds "+"\\("+A+"\\)"+" litres of juice. At lunch, "+"\\("+B+"\\)"+" litres are poured out. How many litres are left? Give your answer as a fraction or mixed number in lowest terms.";
  else prompt="A ribbon is "+"\\("+A+"\\)"+" metres long. A gift uses "+"\\("+B+"\\)"+" metres of it. How many metres of ribbon are left? Give your answer as a fraction or mixed number in lowest terms.";
  var sol="The amount left is a difference. Subtract the whole numbers and then the fraction parts.\\[ \\begin{aligned} "+A+" - "+B+" &= "+(w1-w2)+" + "+FR(n1-n2,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  return textq(prompt,u5accept(N,d),sol,{mode:"problem-sub-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["The question asks how much is left, so the amounts are subtracted.", "Start by subtracting the whole numbers, then subtract the fraction parts."]);

E("u5-model-sub-equation", 5, ["6.18","6.19"], 1, "var", varset([
  function(){
    var q=mcq("A strip is split into 8 equal parts. At first 5 parts are shaded. Then 2 of the shaded parts are crossed out. Which equation records this model?",
      {t:"\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)",fb:"Yes: the model starts at 5/8, removes 2/8, and leaves 3/8."},
      [{t:"\\("+FR(5,8)+" + "+FR(2,8)+" = "+FR(7,8)+"\\)",fb:"That adds the crossed-out parts. Crossed-out parts are taken away, so the model is a subtraction."},
       {t:"\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,16)+"\\)",fb:"The numerators are right, but the denominator stays 8: the size of the parts does not change."},
       {t:"\\("+FR(8,8)+" - "+FR(2,8)+" = "+FR(6,8)+"\\)",fb:"That starts from the whole strip. The model starts from the 5 shaded parts, which is 5/8."}],
      "The shaded parts give the starting amount, "+u5M(5,8)+". Crossing out 2 parts records taking away "+u5M(2,8)+", leaving 3 parts. The equation is <b>\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)</b>.",
      {mode:"model-eq-1"});
    q.figure=u5barsSVG([{n:5,d:8,label:"5/8 shaded, 2 crossed out",cross:2}]);
    return q;
  },
  function(){
    return mcq("A fraction circle is split into 6 equal parts. At first 5 parts are shaded. Then 4 of the shaded parts are crossed out. Which equation records this model?",
      {t:"\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,6)+"\\)",fb:"Yes: the model starts at 5/6, removes 4/6, and leaves 1/6."},
      [{t:"\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,12)+"\\)",fb:"The numerators are right, but the denominator stays 6: the size of the parts does not change."},
       {t:"\\("+FR(6,6)+" - "+FR(4,6)+" = "+FR(2,6)+"\\)",fb:"That starts from the whole circle. The model starts from the 5 shaded parts, which is 5/6."},
       {t:"\\("+FR(4,6)+" - "+FR(1,6)+" = "+FR(3,6)+"\\)",fb:"That starts from the crossed-out part. The model starts from the shaded amount, 5/6."}],
      "The shaded parts give the starting amount, "+u5M(5,6)+". Crossing out 4 parts records taking away "+u5M(4,6)+", leaving 1 part. The equation is <b>\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,6)+"\\)</b>.",
      {mode:"model-eq-2"});
  },
  function(){
    var q=mcq("A strip is split into 10 equal parts. At first 7 parts are shaded. Then 3 of the shaded parts are crossed out. Which equation records this model?",
      {t:"\\("+FR(7,10)+" - "+FR(3,10)+" = "+FR(2,5)+"\\)",fb:"Yes: the model starts at 7/10, removes 3/10, and leaves 4/10, which simplifies to 2/5."},
      [{t:"\\("+FR(7,10)+" - "+FR(3,10)+" = "+FR(4,20)+"\\)",fb:"That subtracts correctly in the numerator but doubles the denominator. The part size stays tenths."},
       {t:"\\("+FR(7,10)+" + "+FR(3,10)+" = "+FR(1,1)+"\\)",fb:"That adds the crossed-out parts. Crossed-out parts are taken away, so the model is a subtraction."},
       {t:"\\("+FR(10,10)+" - "+FR(3,10)+" = "+FR(7,10)+"\\)",fb:"That starts from the whole strip. The model starts from the 7 shaded parts, which is 7/10."}],
      "The shaded parts give the starting amount, "+u5M(7,10)+". Crossing out 3 parts records taking away "+u5M(3,10)+", leaving 4 parts, and "+u5M(4,10)+" simplifies.\\[ \\begin{aligned} "+FR(7,10)+" - "+FR(3,10)+" &= "+FR(4,10)+" \\\\ &= "+u5disp(4,10)+" \\end{aligned} \\] The equation ends at <b>"+u5M(4,10)+"</b>.",
      {mode:"model-eq-3"});
    q.figure=u5barsSVG([{n:7,d:10,label:"7/10 shaded, 3 crossed out",cross:3}]);
    return q;
  },
  function(){
    return mcq("A measuring cup model is split into 4 equal parts. At first 3 parts are shaded. Then 1 of the shaded parts is crossed out. Which equation records this model?",
      {t:"\\("+FR(3,4)+" - "+FR(1,4)+" = "+FR(1,2)+"\\)",fb:"Yes: the model starts at 3/4, removes 1/4, and leaves 2/4, which simplifies to 1/2."},
      [{t:"\\("+FR(3,4)+" - "+FR(1,4)+" = "+FR(2,8)+"\\)",fb:"That counts the right number of parts left but changes the part size to eighths. The parts are quarters."},
       {t:"\\("+FR(4,4)+" - "+FR(1,4)+" = "+FR(3,4)+"\\)",fb:"That starts from the whole cup. The model starts from the 3 shaded parts, which is 3/4."},
       {t:"\\("+FR(3,4)+" + "+FR(1,4)+" = "+FR(1,1)+"\\)",fb:"That adds the crossed-out part. Crossed-out parts are taken away, so the model is a subtraction."}],
      "The shaded parts give the starting amount, "+u5M(3,4)+". Crossing out 1 part records taking away "+u5M(1,4)+", leaving 2 parts, and "+u5M(2,4)+" simplifies.\\[ \\begin{aligned} "+FR(3,4)+" - "+FR(1,4)+" &= "+FR(2,4)+" \\\\ &= "+u5disp(2,4)+" \\end{aligned} \\] The equation ends at <b>"+u5M(2,4)+"</b>.",
      {mode:"model-eq-4"});
  },
  function(){
    return mcq("A strip is split into 12 equal parts. At first 9 parts are shaded. Then 5 of the shaded parts are crossed out. Which equation records this model?",
      {t:"\\("+FR(9,12)+" - "+FR(5,12)+" = "+FR(1,3)+"\\)",fb:"Yes: the model starts at 9/12, removes 5/12, and leaves 4/12, which simplifies to 1/3."},
      [{t:"\\("+FR(9,12)+" - "+FR(5,12)+" = "+FR(4,24)+"\\)",fb:"That counts the right number of parts left but doubles the denominator. The parts are twelfths."},
       {t:"\\("+FR(12,12)+" - "+FR(5,12)+" = "+FR(7,12)+"\\)",fb:"That starts from the whole strip. The model starts from the 9 shaded parts, which is 9/12."},
       {t:"\\("+FR(5,12)+" - "+FR(4,12)+" = "+FR(1,12)+"\\)",fb:"That starts from the crossed-out part. The model starts from the shaded amount, 9/12."}],
      "The shaded parts give the starting amount, "+u5M(9,12)+". Crossing out 5 parts records taking away "+u5M(5,12)+", leaving 4 parts, and "+u5M(4,12)+" simplifies.\\[ \\begin{aligned} "+FR(9,12)+" - "+FR(5,12)+" &= "+FR(4,12)+" \\\\ &= "+u5disp(4,12)+" \\end{aligned} \\] The equation ends at <b>"+u5M(4,12)+"</b>.",
      {mode:"model-eq-5"});
  }
]), ["Crossed-out parts in a model are taken away, so the model records a subtraction.", "Start by writing the shaded amount, then subtract the crossed-out amount."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Mixed-number subtraction with the taught regrouping step: compare the fraction parts, regroup one whole, subtract, simplify. A taught procedure carried over several steps. Indicator-wording ceiling.
// LEVELBASIS: u5-sub-mixed-borrow=subtract mixed numbers with regrouping (6.21, 6.20)
E("u5-sub-mixed-borrow", 5, ["6.21","6.20"], 2, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n1=ri(1,d-2);var n2=n1+ri(1,d-1-n1);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n1=ri(1,d-2);n2=n1+ri(1,d-1-n1);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n1=ri(1,5);n2=n1+ri(1,6-n1);}
  var N=(w1-w2-1)*d+(n1+d-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","trail","tank"]);
  var prompt;
  if(ctx==="trail")prompt="A trail is "+"\\("+A+"\\)"+" kilometres long. A crew has finished "+"\\("+B+"\\)"+" kilometres. How many kilometres are left to finish?";
  else if(ctx==="tank")prompt="A tank holds "+"\\("+A+"\\)"+" litres. Then "+"\\("+B+"\\)"+" litres are drained out. How many litres are left?";
  else prompt="What is "+"\\("+A+"\\)"+" - "+"\\("+B+"\\)"+"?";
  var sol="The fraction part \\(" +FR(n1,d)+ "\\) is smaller than \\(" +FR(n2,d)+ "\\), so regroup one whole from "+w1+" as \\(" +FR(d,d)+ "\\).\\[ \\begin{aligned} "+A+" - "+B+" &= "+u5disp((w1-1)*d+(n1+d),d)+" - "+B+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Yes: after regrouping one whole, the fraction parts subtract cleanly and the wholes drop by one extra."},
    u5fopts([N,d],[{p:[(w1-w2)*d+(n2-n1),d],fb:"That swaps the fraction parts to avoid regrouping. Instead, regroup one whole into "+d+" extra parts."},{p:[(w1-w2)*d+(n1+d-n2),d],fb:"That regroups the fraction part but forgets that the whole number drops by one when you regroup."},{p:[(w1-w2)*d+(n1+n2),d],fb:"That adds the fraction parts. The question asks for a difference, so subtract them after regrouping."}]),
    sol,{mode:"sub-mixed-borrow",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Compare the fraction parts first: the first one may be too small to subtract from directly.", "Start by regrouping one whole into fraction parts with the same denominator."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Three fractions combined over a common denominator: the taught common-denominator procedure applied across a three-term chain. Indicator-wording ceiling.
// LEVELBASIS: u5-three-fractions=add or subtract three fractions using a common denominator (6.23, 6.17, 6.22)
E("u5-three-fractions", 5, ["6.23","6.17","6.22"], 2, "gen", function(){
  var mode=pick(["total","left"]);
  var denoms=[[2,4,8],[3,6,12],[2,3,6],[4,8,12],[2,6,12],[3,4,12],[2,4,12],[6,3,12]];
  var ds=pick(denoms);var L=12;
  var ns=ds.map(function(d){return ri(1,d-1);});
  var i;var prompt,sol,ansN;
  if(mode==="total"){
    ansN=0;for(i=0;i<3;i++)ansN+=ns[i]*(L/ds[i]);
    var ctx=pick(["smoothie","hike","craft"]);
    if(ctx==="smoothie")prompt="A smoothie uses "+u5M(ns[0],ds[0])+" of a litre of milk, "+u5M(ns[1],ds[1])+" of a litre of juice and "+u5M(ns[2],ds[2])+" of a litre of yogurt. How many litres is that in all? Give your answer as a fraction or mixed number in lowest terms.";
    else if(ctx==="hike")prompt="A class hikes "+u5M(ns[0],ds[0])+" of a kilometre, rests, hikes "+u5M(ns[1],ds[1])+" of a kilometre, rests, then hikes "+u5M(ns[2],ds[2])+" of a kilometre. How many kilometres do they hike in all? Give your answer as a fraction or mixed number in lowest terms.";
    else prompt="A craft project uses "+u5M(ns[0],ds[0])+" of a metre of red ribbon, "+u5M(ns[1],ds[1])+" of a metre of blue ribbon and "+u5M(ns[2],ds[2])+" of a metre of green ribbon. How many metres of ribbon is that in all? Give your answer as a fraction or mixed number in lowest terms.";
    sol="Rewrite all three fractions over the common denominator "+L+" and add.\\[ \\begin{aligned} "+FR(ns[0],ds[0])+" + "+FR(ns[1],ds[1])+" + "+FR(ns[2],ds[2])+" &= "+FR(ns[0]*(L/ds[0]),L)+" + "+FR(ns[1]*(L/ds[1]),L)+" + "+FR(ns[2]*(L/ds[2]),L)+" \\\\ &= "+FR(ansN,L)+" \\\\ &= "+u5disp(ansN,L)+" \\end{aligned} \\] The answer is <b>"+u5M(ansN,L)+"</b>.";
  }else{
    var used=ns[0]*(L/ds[0])+ns[1]*(L/ds[1]);var cnt=0;
    while(used>=L&&cnt<30){ns[0]=ri(1,ds[0]-1);ns[1]=ri(1,ds[1]-1);used=ns[0]*(L/ds[0])+ns[1]*(L/ds[1]);cnt++;}
    if(used>=L){ns[0]=1;ns[1]=1;used=(L/ds[0])+(L/ds[1]);}
    ansN=L-used;
    prompt="A full jug holds 1 litre of water. A class pours out "+u5M(ns[0],ds[0])+" of a litre for an experiment and "+u5M(ns[1],ds[1])+" of a litre for cleaning brushes. How many litres are left in the jug? Give your answer as a fraction or mixed number in lowest terms.";
    sol="The jug starts at 1 whole, which is \\(" +FR(L,L)+ "\\). Rewrite the amounts poured out over the common denominator "+L+" and subtract.\\[ \\begin{aligned} 1 - "+FR(ns[0],ds[0])+" - "+FR(ns[1],ds[1])+" &= "+FR(L,L)+" - "+FR(ns[0]*(L/ds[0]),L)+" - "+FR(ns[1]*(L/ds[1]),L)+" \\\\ &= "+FR(ansN,L)+" \\\\ &= "+u5disp(ansN,L)+" \\end{aligned} \\] The answer is <b>"+u5M(ansN,L)+"</b>.";
  }
  return textq(prompt,u5accept(ansN,L),sol,{mode:"three-"+mode,shape:("three-"+mode),ns:ns,ds:ds});
}, ["Work with one common denominator for every fraction in the problem.", "Start by rewriting each fraction over the least common multiple of all the denominators."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Error framing without error identification: the flawed claim is shown, but the student is asked only for the correct sum or difference, so as delivered the item is the taught unlike-denominator procedure (rewrite over a common denominator, then operate). Error-framing principle (November 26, 2026).
// LEVELBASIS: u5-reasonable=add or subtract fractions with unlike denominators (6.23, 6.22)
E("u5-reasonable", 5, ["6.23","6.22"], 2, "var", varset([
  function(){
    return mcq("Alex adds "+u5M(1,2)+" and "+u5M(1,3)+" and gets "+u5M(2,5)+", saying he added the tops and the bottoms. What is the correct sum?",
      {t:u5M(5,6),fb:"Yes: over the common denominator 6, the sum is 3/6 + 2/6 = 5/6."},
      [{t:u5M(2,5),fb:"That is Alex's answer. Adding the tops and the bottoms is not how fractions are added."},
       {t:u5M(2,6),fb:"That keeps the common denominator but forgets to rewrite the numerators when the fractions change to sixths."},
       {t:u5M(1,6),fb:"That is the difference of the rewritten fractions. The question asks for a sum."}],
      "Rewrite both fractions over the common denominator 6.\\[ \\begin{aligned} "+FR(1,2)+" + "+FR(1,3)+" &= "+FR(3,6)+" + "+FR(2,6)+" \\\\ &= "+FR(5,6)+" \\end{aligned} \\] The correct sum is <b>"+u5M(5,6)+"</b>. Note that 2/5 is less than 1/2, so it cannot be the sum of 1/2 and a positive amount.",
      {mode:"reasonable-1"});
  },
  function(){
    return mcq("Priya says the answer to "+u5M(7,8)+" - "+u5M(1,4)+" is "+u5M(6,4)+", saying she subtracted the tops and the bottoms. What is the correct difference?",
      {t:u5M(5,8),fb:"Yes: rewriting 1/4 as 2/8 gives 7/8 - 2/8 = 5/8."},
      [{t:u5M(6,4),fb:"That is Priya's answer, and it is also bigger than the amount she started with, so it cannot be a difference here."},
       {t:u5M(6,8),fb:"That subtracts the numerators but forgets to rewrite 1/4 as eighths first."},
       {t:u5M(3,8),fb:"That rewrites 1/4 as 2/8 but then subtracts 4 instead of 2 in the numerator."}],
      "Rewrite "+u5M(1,4)+" over the denominator 8.\\[ \\begin{aligned} "+FR(7,8)+" - "+FR(1,4)+" &= "+FR(7,8)+" - "+FR(2,8)+" \\\\ &= "+FR(5,8)+" \\end{aligned} \\] The correct difference is <b>"+u5M(5,8)+"</b>.",
      {mode:"reasonable-2"});
  },
  function(){
    return mcq("A recipe needs "+u5M(3,4)+" of a cup of sugar. Ben measures "+u5M(5,4)+" of a cup and says that is exactly right. Which statement best explains the check?",
      {t:"Ben measured too much: 5/4 is more than one whole cup, and 3/4 is less than one whole cup.",fb:"Yes: comparing each amount with the benchmark of one whole cup shows 5/4 is too much."},
      [{t:"Ben is right: 5/4 and 3/4 have the same denominator, so they are equal, whatever the numerators.",fb:"Sharing a denominator does not make fractions equal. The numerators 5 and 3 are different."},
       {t:"Ben measured too little: 5/4 is smaller than 3/4 because 5 is more than 3, by that reasoning.",fb:"With the same denominator, a larger numerator means a larger fraction, not a smaller one."},
       {t:"There is no way to compare the amounts without a common denominator in this question.",fb:"The denominators already match here, and comparing with one whole cup settles it."}],
      "Compare both amounts with one whole cup. "+u5M(3,4)+" is less than one whole cup, while "+u5M(5,4)+" is one whole cup plus "+u5M(1,4)+". So <b>Ben measured too much</b>.",
      {mode:"reasonable-3"});
  },
  function(){
    return mcq("Mia calculates "+"\\("+u5disp(9,4)+"\\)"+" - "+"\\("+u5disp(5,4)+"\\)"+" and writes the answer as "+u5M(4,8)+". What is the correct answer in lowest terms?",
      {t:u5M(1,1),fb:"Yes: the difference is 4/4, which is exactly one whole."},
      [{t:"\\(\\frac{4}{8}\\)",fb:"That is Mia's answer. She changed the denominator to 8, but the parts are quarters and stay quarters."},
       {t:"\\(\\frac{2}{8}\\)",fb:"That uses the numerator 2, but 9 - 5 = 4, not 2."},
       {t:u5M(14,4),fb:"That adds the numerators, giving 14/4. The question asks for a difference, so the numerators are subtracted."}],
      "Subtract the whole numbers and the fraction parts, or work in quarters throughout.\\[ \\begin{aligned} "+u5disp(9,4)+" - "+u5disp(5,4)+" &= "+FR(4,4)+" \\\\ &= 1 \\end{aligned} \\] The correct answer is <b>1</b>.",
      {mode:"reasonable-4"});
  },
  function(){
    return mcq("A tank is "+u5M(5,6)+" full. Noah says that after using "+u5M(1,3)+" of the tank, the amount left must be more than "+u5M(5,6)+", because subtraction makes fractions bigger. What is the correct amount left?",
      {t:u5M(1,2),fb:"Yes: rewriting 1/3 as 2/6 gives 5/6 - 2/6 = 3/6 = 1/2, which is less than 5/6 as it should be."},
      [{t:u5M(7,6),fb:"That adds the rewritten amounts. Using part of the tank makes the amount smaller, not larger."},
       {t:u5M(4,6),fb:"That subtracts the numerators without rewriting 1/3 as sixths first."},
       {t:u5M(5,6),fb:"That is the starting amount. Some of the tank was used, so the amount left must be smaller."}],
      "Rewrite "+u5M(1,3)+" over the denominator 6.\\[ \\begin{aligned} "+FR(5,6)+" - "+FR(1,3)+" &= "+FR(5,6)+" - "+FR(2,6)+" \\\\ &= "+FR(3,6)+" \\\\ &= "+u5disp(3,6)+" \\end{aligned} \\] The amount left is <b>"+u5M(3,6)+"</b>.",
      {mode:"reasonable-5"});
  }
]), ["Check the claim against a benchmark or by redoing the calculation with a common denominator.", "Start by asking whether the claimed answer is even the right size for the question."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two mixed-number operations chained (join then cut, or add the amounts used then subtract from the start): the taught fraction procedures in sequence. Indicator-wording ceiling.
// LEVELBASIS: u5-mixed-multistep=solve a two-step problem with mixed numbers (6.23, 6.21)
E("u5-mixed-multistep", 5, ["6.23","6.21"], 2, "gen", function(){
  var d=pick([4,5,6,8,10,12]);
  var mode=pick(["used-two","add-then-cut"]);
  var N,prompt,sol,A,B,C;
  if(mode==="used-two"){
    var w0=ri(5,8);var n0=ri(0,d-1);var wA=ri(1,2),nA=ri(1,d-1),wB=ri(0,2),nB=ri(1,d-1);
    var start=w0*d+n0,used=wA*d+nA+wB*d+nB;var cnt=0;
    while(used>=start&&cnt<30){nA=ri(1,d-1);nB=ri(1,d-1);used=wA*d+nA+wB*d+nB;cnt++;}
    if(used>=start){nA=1;nB=1;used=wA*d+1+wB*d+1;}
    N=start-used;A=u5disp(start,d);B=u5disp(wA*d+nA,d);C=u5disp(wB*d+nB,d);
    var item=pick(["ribbon","wire","string"]);
    prompt="A roll of "+item+" is "+"\\("+A+"\\)"+" metres long. A class uses "+"\\("+B+"\\)"+" metres on Monday and "+"\\("+C+"\\)"+" metres on Wednesday. How many metres are left? Give your answer as a fraction or mixed number in lowest terms.";
    sol="Add the two amounts used, then subtract the total from the starting length.\\[ \\begin{aligned} "+B+" + "+C+" &= "+u5disp(used,d)+" \\\\ "+A+" - "+u5disp(used,d)+" &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  }else{
    var wA2=ri(2,4),nA2=ri(1,d-1),wB2=ri(1,3),nB2=ri(1,d-1),wC2=ri(1,2),nC2=ri(1,d-1);
    var tot=(wA2+wB2)*d+nA2+nB2;var cut=wC2*d+nC2;var cnt2=0;
    while(cut>=tot&&cnt2<30){nC2=ri(1,d-1);cut=wC2*d+nC2;cnt2++;}
    if(cut>=tot){nC2=1;cut=wC2*d+1;}
    N=tot-cut;A=u5disp(wA2*d+nA2,d);B=u5disp(wB2*d+nB2,d);C=u5disp(wC2*d+nC2,d);
    prompt="Two boards measuring "+"\\("+A+"\\)"+" metres and "+"\\("+B+"\\)"+" metres are joined end to end. Then a piece "+"\\("+C+"\\)"+" metres long is cut off the joined board. How many metres are left? Give your answer as a fraction or mixed number in lowest terms.";
    sol="Joining the boards is an addition, and cutting a piece off is a subtraction.\\[ \\begin{aligned} "+A+" + "+B+" &= "+u5disp(tot,d)+" \\\\ "+u5disp(tot,d)+" - "+C+" &= "+u5disp(N,d)+" \\end{aligned} \\] The answer is <b>"+u5M(N,d)+"</b>.";
  }
  return textq(prompt,u5accept(N,d),sol,{mode:"mixed-multistep-"+mode,shape:("mixed-multistep-"+mode),d:d});
}, ["This problem has two steps: combine amounts first, or add the amounts used before subtracting.", "Start by deciding which operation the first step of the story calls for."]);

/* Bimodal build additions (Nov 19, 2026): two selected-response generators for Unit 5, on the thinnest indicators 6.13, 6.14, 6.18 and 6.19. SME-flagged for the specialist pass. */
E("u5-add-model-total", 5, ["6.13","6.14"], 2, "gen", function(){
  for(var att=0; att<200; att++){
    var d=pick([6,7,8,9]); var a=ri(2,d-2); var b=ri(1,d-1-a); var s=a+b; var diff=Math.abs(a-b);
    if(s<3||s+1>=d) continue;
    if(u5gcd(a,d)!==1||u5gcd(b,d)!==1) continue;
    if(diff<1||diff===s||diff===s-1||diff===s+1) continue;
    var ctx=pick(["trail","recipe","jug","garden"]);
    var prompt;
    if(ctx==="trail") prompt="A hiker walks "+u5M(a,d)+" of a trail in the morning and "+u5M(b,d)+" of the trail in the afternoon. What fraction of the trail did the hiker walk in all?";
    else if(ctx==="recipe") prompt="A recipe uses "+u5M(a,d)+" of a cup of oats and then another "+u5M(b,d)+" of a cup of oats. How many cups of oats is that in all?";
    else if(ctx==="jug") prompt="A jug holds "+u5M(a,d)+" of a litre of juice. Another "+u5M(b,d)+" of a litre is poured in. How much juice is in the jug now?";
    else prompt="A gardener waters "+u5M(a,d)+" of a garden bed in the morning and "+u5M(b,d)+" of the bed in the afternoon. What fraction of the bed is watered in all?";
    var sol="Both fractions count parts of the same size, since each whole is split into "+d+" equal parts. Add the numerators and keep the denominator.\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d);
    var rr=u5red(s,d); if(rr[0]!==s||rr[1]!==d) sol+=" \\\\ &= "+u5disp(s,d);
    sol+=" \\end{aligned} \\] The answer is <b>"+u5M(s,d)+"</b>.";
    return mcq(prompt,
      {t:u5M(s,d), fb:"Yes: "+a+" parts plus "+b+" parts gives "+s+" parts, and the part size does not change."},
      [{t:u5M(diff,d), fb:"That subtracts the numerators. The question asks for the total, so the numerators are added."},
       {t:u5M(s-1,d), fb:"That counts one part too few: "+a+" + "+b+" = "+s+", not "+(s-1)+"."},
       {t:u5M(s+1,d), fb:"That counts one part too many: "+a+" + "+b+" = "+s+", not "+(s+1)+"."}],
      sol, {mode:"add-model-total", a:a, b:b, d:d});
  }
  return mcq("A hiker walks "+u5M(3,8)+" of a trail in the morning and "+u5M(2,8)+" of the trail in the afternoon. What fraction of the trail did the hiker walk in all?",
    {t:u5M(5,8), fb:"Yes: 3 parts plus 2 parts gives 5 parts of size 8."},
    [{t:u5M(1,8), fb:"That subtracts the numerators."}, {t:u5M(4,8), fb:"That counts one part too few."}, {t:u5M(6,8), fb:"That counts one part too many."}],
    "Add the numerators and keep the denominator.\\[ \\begin{aligned} "+FR(3,8)+" + "+FR(2,8)+" &= "+FR(5,8)+" \\end{aligned} \\] The answer is <b>"+u5M(5,8)+"</b>.",
    {mode:"add-model-total-fallback"});
}, ["The denominators match, so the parts are the same size.", "Start by adding the numerators and keeping the denominator the same."]);

E("u5-sub-write-equation", 5, ["6.18","6.19"], 2, "gen", function(){
  for(var att=0; att<200; att++){
    var d=pick([6,7,8,9]); var n=ri(4,d-1); var c=ri(1,n-2); var s=n-c;
    if(n+c>9) continue;
    if(c===s) continue;
    var shape=pick(["strip","fraction circle","bar"]);
    var keyEq="\\("+FR(n,d)+" - "+FR(c,d)+" = "+FR(s,d)+"\\)";
    var prompt="A "+shape+" is split into "+d+" equal parts. At first "+n+" parts are shaded. Then "+c+" of the shaded parts "+(c===1?"is":"are")+" crossed out. Which equation records this model?";
    var sol="The shaded parts give the starting amount, \\("+FR(n,d)+"\\). Crossing out "+c+" part"+(c===1?"":"s")+" records taking away \\("+FR(c,d)+"\\), which leaves "+s+" parts. The equation is <b>"+keyEq+"</b>.";
    var q=mcq(prompt,
      {t:keyEq, fb:"Yes: the model starts at "+n+"/"+d+", removes "+c+"/"+d+", and leaves "+s+"/"+d+"."},
      [{t:"\\("+FR(n,d)+" + "+FR(c,d)+" = "+FR(n+c,d)+"\\)", fb:"That adds the crossed out parts. Crossed out parts are taken away, so the model is a subtraction."},
       {t:"\\("+FR(d,d)+" - "+FR(c,d)+" = "+FR(d-c,d)+"\\)", fb:"That starts from the whole "+shape+". The model starts from the "+n+" shaded parts."},
       {t:"\\("+FR(n,d)+" - "+FR(s,d)+" = "+FR(c,d)+"\\)", fb:"That subtracts the amount left instead of the amount crossed out."}],
      sol, {mode:"sub-write-equation", n:n, c:c, d:d});
    q.figure=u5barsSVG([{n:n, d:d, label:n+"/"+d+" shaded, "+c+" crossed out", cross:c}]);
    return q;
  }
  var keyF="\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)";
  var qf=mcq("A strip is split into 8 equal parts. At first 5 parts are shaded. Then 2 of the shaded parts are crossed out. Which equation records this model?",
    {t:keyF, fb:"Yes: the model starts at 5/8, removes 2/8, and leaves 3/8."},
    [{t:"\\("+FR(5,8)+" + "+FR(2,8)+" = "+FR(7,8)+"\\)", fb:"That adds the crossed out parts."},
     {t:"\\("+FR(8,8)+" - "+FR(2,8)+" = "+FR(6,8)+"\\)", fb:"That starts from the whole strip."},
     {t:"\\("+FR(5,8)+" - "+FR(3,8)+" = "+FR(2,8)+"\\)", fb:"That subtracts the amount left instead of the amount crossed out."}],
    "The shaded parts give the starting amount, "+u5M(5,8)+". Crossing out 2 parts records taking away "+u5M(2,8)+", which leaves 3 parts. The equation is <b>"+keyF+"</b>.",
    {mode:"sub-write-equation-fallback"});
  qf.figure=u5barsSVG([{n:5, d:8, label:"5/8 shaded, 2 crossed out", cross:2}]);
  return qf;
}, ["The shaded parts are the starting amount, and the crossed out parts are taken away.", "Start by writing the starting fraction, then subtract the crossed out fraction."]);

// Level 2 depth build, December 4, 2026 (post-midterm queue): the addition
// analogue of u5-sub-write-equation, for the unit's two fragile codes.
// LEVELBASIS: u5-add-write-equation=record the addition modelled by two shaded strips as an equation, reading each strip's fraction and combining like-denominator parts (6.13, 6.14)
E("u5-add-write-equation", 5, ["6.13","6.14"], 2, "gen", function(){
  for(var att=0; att<200; att++){
    var d=pick([6,7,8,9]); var a=ri(2,d-2); var b=ri(1,d-1-a); var s=a+b; var diff=a-b;
    if(u5gcd(a,d)!==1||u5gcd(b,d)!==1) continue;
    if(diff<1) continue;
    var keyEq="\\("+FR(a,d)+" + "+FR(b,d)+" = "+FR(s,d)+"\\)";
    var prompt="Two strips are shown side by side. Each strip is one whole split into "+d+" equal parts. The first strip has "+a+" part"+(a===1?"":"s")+" shaded and the second strip has "+b+" part"+(b===1?"":"s")+" shaded. Which equation records the total shaded amount modelled by the two strips?";
    var sol="The first strip shows \\("+FR(a,d)+"\\), and the second strip shows \\("+FR(b,d)+ "\\). Combining the shaded parts of the two strips models adding the fractions. The parts are the same size, so add the numerators and keep the denominator.\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\end{aligned} \\] The equation is <b>"+keyEq+"</b>.";
    var q=mcq(prompt,
      {t:keyEq, fb:"Yes: the strips model "+a+"/"+d+" combined with "+b+"/"+d+", which is "+s+"/"+d+" in all."},
      [{t:"\\("+FR(a,d)+" - "+FR(b,d)+" = "+FR(diff,d)+"\\)", fb:"That is the difference of the two strips. The strips are combined, not compared, so the model is an addition."},
       {t:"\\("+FR(a,d)+" + "+FR(b,d)+" = "+FR(s,2*d)+"\\)", fb:"The numerators are right, but the denominator stays "+d+": the size of the parts does not change when parts are combined."},
       {t:"\\("+FR(a,d)+" + "+FR(a,d)+" = "+FR(2*a,d)+"\\)", fb:"That uses the first strip twice. The second strip shades "+b+" part"+(b===1?"":"s")+", not "+a+"."}],
      sol, {mode:"add-write-equation", a:a, b:b, d:d});
    q.figure=u5barsSVG([{n:a, d:d, label:a+"/"+d},{n:b, d:d, label:b+"/"+d}]);
    return q;
  }
  var keyF="\\("+FR(3,8)+" + "+FR(2,8)+" = "+FR(5,8)+"\\)";
  var qf=mcq("Two strips are shown side by side. Each strip is one whole split into 8 equal parts. The first strip has 3 parts shaded and the second strip has 2 parts shaded. Which equation records the total shaded amount modelled by the two strips?",
    {t:keyF, fb:"Yes: the strips model 3/8 combined with 2/8, which is 5/8 in all."},
    [{t:"\\("+FR(3,8)+" - "+FR(2,8)+" = "+FR(1,8)+"\\)", fb:"That is the difference of the two strips. The strips are combined, so the model is an addition."},
     {t:"\\("+FR(3,8)+" + "+FR(2,8)+" = "+FR(5,16)+"\\)", fb:"The numerators are right, but the denominator stays 8."},
     {t:"\\("+FR(3,8)+" + "+FR(3,8)+" = "+FR(6,8)+"\\)", fb:"That uses the first strip twice. The second strip shades 2 parts, not 3."}],
    "The first strip shows "+u5M(3,8)+", and the second strip shows "+u5M(2,8)+". Combining the shaded parts models adding the fractions.\\[ \\begin{aligned} "+FR(3,8)+" + "+FR(2,8)+" &= "+FR(5,8)+" \\end{aligned} \\] The equation is <b>"+keyF+"</b>.",
    {mode:"add-write-equation-fallback"});
  qf.figure=u5barsSVG([{n:3, d:8, label:"3/8"},{n:2, d:8, label:"2/8"}]);
  return qf;
}, ["Each strip is one whole, and the two shaded amounts are combined.", "Start by reading the fraction shown by each strip, then write the addition they model."]);
