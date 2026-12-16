// Math 7 (French) Unit 5 Operations with Fractions question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 2386 to 2828).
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
// CRMARKS: u5-reasonable=3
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
// BIMODAL: u5-model-sub-equation=b
// BIMODAL: u5-sub-mixed-borrow=a
// BIMODAL: u5-reasonable=b
// Level 2 depth build, December 4, 2026 (post-midterm queue): two new
// entries. u5-add-write-equation mirrors the English bank's new entry of
// the same day (codes 6.13 and 6.14 had no Level 2 carrier in this bank);
// u5-sub-write-equation ports the English bank's entry of November 19,
// 2026 (code 6.18 had no Level 2 carrier in this bank). Code 6.15 also
// has no Level 2 carrier here, but nothing is authored for it, matching
// the English bank and Jason's November 27, 2026 prior knowledge ruling.
// CRMARKS: u5-add-write-equation=2
// CRMARKS: u5-sub-write-equation=2
// BIMODAL: u5-add-write-equation=a
// BIMODAL: u5-sub-write-equation=a
/* TRANSLATOR NOTES
   Chunk: Math 7, Unit 5 (Les opérations sur les fractions), 18 entries u5-*.
   Translated per RULES.md and GLOSSARY.md; Grade 7 guide terms win (7N5:
   fractions positives, nombres fractionnaires, dénominateur commun,
   simplifier, facteur commun, numérateur, dénominateur).

   Judgement calls:
   - "Lowest terms" rendered "sous sa forme la plus simple", matching the
     Math 8 FR pipeline wording and the guides' "plus simple expression".
   - In the mixed-number entries, "whole numbers / fraction parts" are
     rendered "parties entières / parties fractionnaires"; "mixed number"
     in answer instructions is "nombre fractionnaire".
   - "Benchmark" rendered "repère". "Least common denominator" rendered
     "plus petit dénominateur commun"; hints keep "plus petit commun
     multiple" where the English says least common multiple.
   - The u5barsSVG figure label in u5-model-sub-figure uses "ombré, retrait
     de N" for the crossed-out count, so the wording stays correct for any
     generated count (1 or more). The fixed-count labels in
     u5-model-sub-equation use "N parties barrées" (singular "1 partie
     barrée" where the count is 1).
   - The item list in u5-mixed-multistep (ribbon, wire, string) is student
     facing, so it is translated: ruban, fil, ficelle, each fitting
     "Un rouleau de ... mesure ...". Personal names kept unchanged
     (Sam, Alex, Priya, Ben, Mia, Noah).
   - "Lunch" rendered "dîner" (the midday meal) in the walk and juice
     contexts.
   - Fraction literals in typed-answer instructions and feedback
     (par exemple, 3/4; 3/6 + 2/6 = 5/6) stay in slash form: they show the
     typed answer format, they are not decimal numbers.

   FMT-GEOM lines left as fmt(: 3 lines, all in u5barsSVG (the rect line,
   the tick line line, and the cross lines line). Every fmt( there feeds
   SVG attributes or coordinates. The helper's only visible text is
   r.label, a string built at the call sites, and those labels were
   translated at the call sites. There is no other fmt( in this chunk.

   The .toFixed(6) in u5accept is left unchanged: it builds accepted
   typed answers in code, not display text, and the app accepts both the
   comma and the point. No money, no percents and no literal display
   decimals occur in this chunk.

   Unsure about: nothing blocking.
*/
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
  [[cr[0]+1,cr[1]],[cr[0],cr[1]+1],[cr[0]+1,cr[1]+1],[cr[0]+2,cr[1]],[cr[0],cr[1]+2],[cr[0]+3,cr[1]+1]].forEach(function(p){tryAdd(p,"Cette valeur ne correspond pas au résultat que donnent les étapes d'une solution correcte.");});
  return out;
}
function u5iopts(corr,errs){
  var seen={};seen[corr]=1;var out=[];
  function tryAdd(v,fb){if(out.length>=3)return;if(v===undefined||v===null||isNaN(v))return;if(seen[v])return;seen[v]=1;out.push({t:String(v),fb:fb});}
  errs.forEach(function(e){tryAdd(e.v,e.fb);});
  [corr+1,corr-1,corr+2,corr+10,corr-2,corr+5].forEach(function(v){tryAdd(v,"Cette valeur ne correspond pas au résultat que donnent les étapes d'une solution correcte.");});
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
    for(i=0;i<r.d;i++){x=x0+i*seg;if(i<r.n)out+='<rect x="'+fmt(x,1)+'" y="'+y+'" width="'+fmt(seg,1)+'" height="30" fill="'+FIG_SHADE+'"/>';} /* FMT-GEOM */
    out+='<rect x="'+x0+'" y="'+y+'" width="'+w+'" height="30" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    for(i=0;i<=r.d;i++){x=x0+i*seg;out+='<line x1="'+fmt(x,1)+'" y1="'+y+'" x2="'+fmt(x,1)+'" y2="'+(y+30)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';} /* FMT-GEOM */
    if(r.cross){for(i=r.n-r.cross;i<r.n;i++){x=x0+i*seg;out+='<line x1="'+fmt(x,1)+'" y1="'+y+'" x2="'+fmt(x+seg,1)+'" y2="'+(y+30)+'" stroke="'+FIG_ALT+'" stroke-width="1.8"/><line x1="'+fmt(x+seg,1)+'" y1="'+y+'" x2="'+fmt(x,1)+'" y2="'+(y+30)+'" stroke="'+FIG_ALT+'" stroke-width="1.8"/>';}} /* FMT-GEOM */
    out+='<text x="170" y="'+(y+50)+'" font-size="13" fill="'+FIG_INK+'" text-anchor="middle">'+r.label+'</text>';
  });
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u5-add-like
// CONTEXT: u5-add-unlike
// CONTEXT: u5-sub-unlike
// CONTEXT: u5-sub-mixed
// CONTEXT: u5-simplify-solution
// CONTEXT: u5-problem-add
// CONTEXT: u5-problem-sub-mixed
// CONTEXT: u5-three-fractions
// CONTEXT: u5-reasonable
// CONTEXT: u5-mixed-multistep
// CONTEXT: u5-simplify-fraction
// CONTEXT: u5-sub-like
// CONTEXT: u5-add-mixed
// CONTEXT: u5-sub-mixed-borrow
E("u5-add-like", 5, ["6.14","6.13"], 1, "gen", function(){
  var d=pick([4,5,6,7,8,9,10,11,12]);var a=ri(1,d-2);var b=ri(1,d-1-a);var s=a+b;
  var ctx=pick(["pure","trail","recipe"]);
  var prompt;
  if(ctx==="trail")prompt="Un randonneur parcourt "+u5M(a,d)+" d'un sentier le matin et "+u5M(b,d)+" du sentier l'après-midi. Quelle fraction du sentier le randonneur a-t-il parcourue en tout ?";
  else if(ctx==="recipe")prompt="Une recette utilise "+u5M(a,d)+" d'une tasse d'avoine, puis encore "+u5M(b,d)+" d'une tasse d'avoine. Cela fait combien de tasses d'avoine en tout ?";
  else prompt="Que vaut "+u5M(a,d)+" + "+u5M(b,d)+" ?";
  var sol="Imagine un tout divisé en "+d+" parties égales. Les deux fractions comptent des parties de cette même taille, donc additionne les numérateurs et garde le dénominateur.\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d);
  var rr=u5red(s,d);if(rr[0]!==s||rr[1]!==d)sol+=" \\\\ &= "+u5disp(s,d);
  sol+=" \\end{aligned} \\] La réponse est <b>"+u5M(s,d)+"</b>.";
  return mcq(prompt,{t:u5M(s,d),fb:"Oui : les parties sont de la même taille, donc "+a+" parties + "+b+" parties = "+s+" parties de taille "+d+"." },
    u5fopts([s,d],[{p:[s,2*d],fb:"Cela additionne aussi les dénominateurs. La taille des parties ne change pas quand on additionne des parties ensemble."},{p:[Math.abs(a-b),d],fb:"Cela soustrait les numérateurs. La question demande le total, donc on additionne les numérateurs."},{p:[s+1,d],fb:"Cela compte une partie de trop : "+a+" + "+b+" = "+s+", et non "+(s+1)+"."}]),
    sol,{mode:"add-like",a:a,b:b,d:d});
}, ["Les dénominateurs sont les mêmes, donc les parties sont de la même taille.", "Commence par additionner les numérateurs en gardant le même dénominateur."]);

E("u5-simplify-fraction", 5, ["6.15"], 1, "gen", function(){
  var q=pick([3,4,5,6,7,8,9,10,11,12]);var p=ri(1,q-1);var cnt=0;
  while(u5gcd(p,q)!==1&&cnt<40){p=ri(1,q-1);cnt++;}
  if(u5gcd(p,q)!==1){p=1;}
  var k=ri(2,6);var N=p*k,D=q*k;
  var ctx=pick(["pure","length","mass","time"]);
  var prompt;
  if(ctx==="length")prompt="Une bande mesure "+u5M(N,D)+" d'un mètre de long. Écris cette longueur comme une fraction sous sa forme la plus simple.";
  else if(ctx==="mass")prompt="Un sac a une masse de "+u5M(N,D)+" d'un kilogramme. Écris cette masse comme une fraction sous sa forme la plus simple.";
  else if(ctx==="time")prompt="Une tâche prend "+u5M(N,D)+" d'une heure. Écris cette durée comme une fraction sous sa forme la plus simple.";
  else prompt="Écris "+u5M(N,D)+" sous sa forme la plus simple.";
  var sol="Le plus grand facteur commun de "+N+" et de "+D+" est "+k+". Divise le numérateur et le dénominateur par "+k+".\\[ \\begin{aligned} "+FR(N,D)+" &= "+FR(N/k,D/k)+" \\end{aligned} \\] La réponse est <b>"+u5M(p,q)+"</b>.";
  return mcq(prompt,{t:u5M(p,q),fb:"Oui : diviser "+N+" et "+D+" chacun par leur facteur commun "+k+" donne la forme la plus simple."},
    u5fopts([p,q],[{p:[p,D],fb:"Cela divise seulement le numérateur par "+k+". Le dénominateur doit être divisé par le même facteur."},{p:[N,q],fb:"Cela divise seulement le dénominateur par "+k+". Le numérateur doit être divisé par le même facteur."},{p:[N-k,D-k],fb:"Cela soustrait "+k+" en haut et en bas. Simplifier veut dire diviser par un facteur commun, et non soustraire."}]),
    sol,{mode:"simplify",p:p,q:q,k:k});
}, ["Cherche le plus grand nombre qui divise à la fois le numérateur et le dénominateur.", "Commence par lister les facteurs du numérateur et du dénominateur et par trouver celui qu'ils ont en commun."]);

E("u5-common-denominator", 5, ["6.16"], 1, "gen", function(){
  var pairs=[[2,4],[2,6],[3,6],[4,6],[3,4],[4,8],[5,10],[6,8],[3,8],[4,10],[5,6],[6,10],[8,12],[9,12],[4,12],[3,9],[5,15],[6,9],[8,10],[10,15]];
  var pr=pick(pairs);var d1=pr[0],d2=pr[1];var L=u5lcm(d1,d2);
  var na=ri(1,d1-1),nb=ri(1,d2-1);
  var prompt="Quel est le plus petit dénominateur commun de "+u5M(na,d1)+" et de "+u5M(nb,d2)+" ?";
  var sol="Liste les multiples de "+d1+" : "+d1+", "+(2*d1)+", "+(3*d1)+", "+(4*d1)+". Liste les multiples de "+d2+" : "+d2+", "+(2*d2)+", "+(3*d2)+", "+(4*d2)+". Le premier multiple qu'ils ont en commun est "+L+", donc le plus petit dénominateur commun est <b>"+L+"</b>.";
  return mcq(prompt,{t:String(L),fb:"Oui : "+L+" est le plus petit nombre qui est un multiple à la fois de "+d1+" et de "+d2+"."},
    u5iopts(L,[{v:d1*d2,fb:"C'est le produit des dénominateurs. C'est un dénominateur commun, mais ce n'est pas le plus petit ici."},{v:d1+d2,fb:"Cela additionne les dénominateurs. Un dénominateur commun doit être un multiple de chaque dénominateur."},{v:Math.max(d1,d2),fb:"C'est seulement le plus grand dénominateur, et "+Math.min(d1,d2)+" ne le divise pas exactement ici."}]),
    sol,{mode:"lcd",d1:d1,d2:d2});
}, ["Un dénominateur commun est un multiple des deux dénominateurs.", "Commence par lister les multiples du plus grand dénominateur jusqu'à en trouver un que l'autre dénominateur divise."]);

E("u5-sub-like", 5, ["6.19"], 1, "gen", function(){
  var d=pick([4,5,6,7,8,9,10,12]);var a=ri(3,d-1);var b=ri(1,a-1);var s=a-b;
  var ctx=pick(["pure","ribbon","tank"]);
  var prompt;
  if(ctx==="ribbon")prompt="Un ruban mesure "+u5M(a,d)+" d'un mètre de long. On coupe un morceau de "+u5M(b,d)+" d'un mètre. Combien de ruban reste-t-il ?";
  else if(ctx==="tank")prompt="Un réservoir est rempli à "+u5M(a,d)+". Ensuite, on utilise "+u5M(b,d)+" du réservoir. Quelle fraction du réservoir reste-t-il ?";
  else prompt="Que vaut "+u5M(a,d)+" - "+u5M(b,d)+" ?";
  var sol="Les parties sont de la même taille, donc soustrais les numérateurs et garde le dénominateur.\\[ \\begin{aligned} "+FR(a,d)+" - "+FR(b,d)+" &= "+FR(s,d);
  var rr=u5red(s,d);if(rr[0]!==s||rr[1]!==d)sol+=" \\\\ &= "+u5disp(s,d);
  sol+=" \\end{aligned} \\] La réponse est <b>"+u5M(s,d)+"</b>.";
  return mcq(prompt,{t:u5M(s,d),fb:"Oui : "+a+" parties moins "+b+" parties, il reste "+s+" parties de taille "+d+"."},
    u5fopts([s,d],[{p:[a+b,d],fb:"Cela additionne les numérateurs. La question demande ce qui reste, donc soustrais."},{p:[s,2*d],fb:"Cela change le dénominateur. Soustraire des parties ne change pas la taille de chaque partie."},{p:[s+1,d],fb:"Cela compte une partie de trop : "+a+" - "+b+" = "+s+", et non "+(s+1)+"."}]),
    sol,{mode:"sub-like",a:a,b:b,d:d});
}, ["Les dénominateurs sont les mêmes, donc les parties sont de la même taille.", "Commence par soustraire les numérateurs en gardant le même dénominateur."]);

E("u5-add-unlike", 5, ["6.17","6.16"], 2, "gen", function(){
  var d1=2,d2=3,a=1,c=1,cnt=0,L=6;
  while(cnt<60){d1=pick([2,3,4,5,6,8,9,10,12]);d2=pick([2,3,4,5,6,8,9,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>36){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);break;}
  if(cnt>=60){d1=4;d2=3;a=1;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1+c*m2;
  var ctx=pick(["pure","punch","walk"]);
  var prompt;
  if(ctx==="punch")prompt="Une cruche contient "+u5M(a,d1)+" d'un litre de jus. On verse encore "+u5M(c,d2)+" d'un litre. Combien de jus y a-t-il dans la cruche maintenant, en litres ?";
  else if(ctx==="walk")prompt="Sam parcourt "+u5M(a,d1)+" d'un kilomètre avant le dîner et "+u5M(c,d2)+" d'un kilomètre après le dîner. Quelle distance Sam parcourt-il en tout, en kilomètres ?";
  else prompt="Que vaut "+u5M(a,d1)+" + "+u5M(c,d2)+" ?";
  var sol="Utilise le dénominateur commun "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" + "+FR(c,d2)+" &= "+FR(a*m1,L)+" + "+FR(c*m2,L)+" \\\\ &= "+FR(N,L);
  var rr=u5red(N,L);if(rr[0]!==N||rr[1]!==L)sol+=" \\\\ &= "+u5disp(N,L);
  sol+=" \\end{aligned} \\] La réponse est <b>"+u5M(N,L)+"</b>.";
  return mcq(prompt,{t:u5M(N,L),fb:"Oui : avec le dénominateur commun "+L+", la somme des numérateurs est "+N+"."},
    u5fopts([N,L],[{p:[a+c,d1+d2],fb:"Cela additionne les numérateurs et les dénominateurs. On ne peut additionner des fractions que si elles ont le même dénominateur."},{p:[a*m1+c,L],fb:"Cela réécrit seulement la première fraction avec "+L+". La deuxième fraction doit aussi être réécrite."},{p:[a+c*m2,L],fb:"Cela réécrit seulement la deuxième fraction avec "+L+". La première fraction doit aussi être réécrite."}]),
    sol,{mode:"add-unlike",a:a,d1:d1,c:c,d2:d2});
}, ["Les parties n'ont pas la même taille, donc il faut d'abord un dénominateur commun.", "Commence par trouver le plus petit commun multiple des deux dénominateurs."]);

E("u5-sub-unlike", 5, ["6.19","6.16"], 2, "gen", function(){
  var d1=2,d2=3,a=1,c=1,cnt=0,L=6;
  while(cnt<60){d1=pick([3,4,5,6,8,9,10,12]);d2=pick([2,3,4,5,6,8,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>36){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);if(a*L/d1<=c*L/d2){cnt++;continue;}break;}
  if(cnt>=60){d1=3;d2=4;a=2;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1-c*m2;
  var ctx=pick(["pure","flour","paint"]);
  var prompt;
  if(ctx==="flour")prompt="Un bac contient "+u5M(a,d1)+" d'un kilogramme de farine. Un boulanger en retire "+u5M(c,d2)+" d'un kilogramme. Combien de farine reste-t-il, en kilogrammes ?";
  else if(ctx==="paint")prompt="Un pot est rempli de peinture à "+u5M(a,d1)+". Ensuite, on utilise "+u5M(c,d2)+" du pot sur une clôture. Quelle fraction du pot reste-t-il ?";
  else prompt="Que vaut "+u5M(a,d1)+" - "+u5M(c,d2)+" ?";
  var sol="Utilise le dénominateur commun "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" - "+FR(c,d2)+" &= "+FR(a*m1,L)+" - "+FR(c*m2,L)+" \\\\ &= "+FR(N,L);
  var rr=u5red(N,L);if(rr[0]!==N||rr[1]!==L)sol+=" \\\\ &= "+u5disp(N,L);
  sol+=" \\end{aligned} \\] La réponse est <b>"+u5M(N,L)+"</b>.";
  return mcq(prompt,{t:u5M(N,L),fb:"Oui : avec le dénominateur commun "+L+", la différence des numérateurs est "+N+"."},
    u5fopts([N,L],[{p:[Math.abs(a-c),Math.abs(d1-d2)|| (d1+d2)],fb:"Cela soustrait les numérateurs et les dénominateurs. On ne peut soustraire des fractions que si elles ont le même dénominateur."},{p:[a*m1-c,L],fb:"Cela réécrit seulement la première fraction avec "+L+". La deuxième fraction doit aussi être réécrite."},{p:[a*m1+c*m2,L],fb:"Cela additionne les numérateurs réécrits. La question demande une différence, donc soustrais."}]),
    sol,{mode:"sub-unlike",a:a,d1:d1,c:c,d2:d2});
}, ["Les parties n'ont pas la même taille, donc il faut d'abord un dénominateur commun.", "Commence par réécrire les deux fractions avec le plus petit commun multiple des dénominateurs."]);

E("u5-add-mixed", 5, ["6.21","6.20"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w1=ri(1,5),w2=ri(1,4);var n1=ri(1,d-1),n2=ri(1,d-1);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n1=ri(1,d-1);n2=ri(1,d-1);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=5;n1=ri(1,4);n2=ri(1,4);}
  var W=w1+w2,S=n1+n2;var N=W*d+S;
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","bags","laps"]);
  var prompt;
  if(ctx==="bags")prompt="Un sac contient "+"\\("+A+"\\)"+" kilogrammes de terre et un autre en contient "+"\\("+B+"\\)"+" kilogrammes. Quelle est la masse totale, en kilogrammes ?";
  else if(ctx==="laps")prompt="Un coureur fait "+"\\("+A+"\\)"+" tours le matin et "+"\\("+B+"\\)"+" tours le soir. Cela fait combien de tours en tout ?";
  else prompt="Que vaut "+"\\("+A+"\\)"+" + "+"\\("+B+"\\)"+" ?";
  var sol="Additionne les parties entières, puis additionne les parties fractionnaires."+(S>=d?" Les parties fractionnaires donnent plus d'un tout, donc regroupe.":"")+"\\[ \\begin{aligned} "+A+" + "+B+" &= "+W+" + "+FR(S,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Oui : les parties entières s'additionnent pour donner "+W+" et les parties fractionnaires s'additionnent pour donner "+S+"/"+d+", ce qui donne ce total."},
    u5fopts([N,d],[{p:[W*d+(S%d),d],fb:"Cela garde la partie fractionnaire sous un tout, mais oublie de regrouper le tout supplémentaire quand les parties fractionnaires dépassent "+d+"/"+d+"."},{p:[W*2*d+S,2*d],fb:"Cela additionne les dénominateurs des parties fractionnaires. Les parties sont de la même taille, donc le dénominateur reste "+d+"."},{p:[W*d+Math.abs(n1-n2),d],fb:"Cela soustrait les parties fractionnaires. La question demande un total, donc additionne-les."}]),
    sol,{mode:"add-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Traite les parties entières et les parties fractionnaires séparément.", "Commence par additionner les parties entières, puis additionne les numérateurs des parties fractionnaires."]);

E("u5-sub-mixed", 5, ["6.21","6.20"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n2=ri(1,d-2);var n1=n2+ri(1,d-1-n2);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n2=ri(1,d-2);n1=n2+ri(1,d-1-n2);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n2=ri(1,5);n1=n2+ri(1,6-n2);}
  var N=(w1-w2)*d+(n1-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","board","water"]);
  var prompt;
  if(ctx==="board")prompt="Une planche mesure "+"\\("+A+"\\)"+" mètres de long. On coupe un morceau de "+"\\("+B+"\\)"+" mètres de long. Combien de planche reste-t-il, en mètres ?";
  else if(ctx==="water")prompt="Une glacière contient "+"\\("+A+"\\)"+" litres d'eau. Une équipe boit "+"\\("+B+"\\)"+" litres. Combien d'eau reste-t-il, en litres ?";
  else prompt="Que vaut "+"\\("+A+"\\)"+" - "+"\\("+B+"\\)"+" ?";
  var sol="Soustrais les parties entières, puis soustrais les parties fractionnaires.\\[ \\begin{aligned} "+A+" - "+B+" &= "+(w1-w2)+" + "+FR(n1-n2,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Oui : la différence des parties entières est "+(w1-w2)+" et la différence des parties fractionnaires est "+(n1-n2)+"/"+d+"."},
    u5fopts([N,d],[{p:[(w1-w2)*d+(n1+n2),d],fb:"Cela additionne les parties fractionnaires. La question demande ce qui reste, donc soustrais aussi les parties fractionnaires."},{p:[(w1+w2)*d+(n1-n2),d],fb:"Cela additionne les parties entières. Ici, les parties entières et les parties fractionnaires sont toutes soustraites."},{p:[(w1-w2)*2*d+(n1-n2),2*d],fb:"Cela change le dénominateur. Les parties sont de la même taille, donc le dénominateur reste "+d+"." }]),
    sol,{mode:"sub-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Traite les parties entières et les parties fractionnaires séparément.", "Commence par soustraire les parties entières, puis soustrais les numérateurs des parties fractionnaires."]);

E("u5-model-add-figure", 5, ["6.13","6.14"], 1, "gen", function(){
  var d=pick([4,5,6,8,10,12]);var a=ri(1,d-2);var b=ri(1,d-1-a);var s=a+b;
  var q=mcq("Les deux bandes ombrées modélisent une somme. Chaque bande est un tout divisé en parties égales. Quelle est la somme modélisée par les bandes ?",
    {t:u5M(s,d),fb:"Oui : la première bande ombre "+a+" parties sur "+d+" et la deuxième ombre "+b+" parties sur "+d+", ce qui donne "+s+" parties de taille "+d+" en tout."},
    u5fopts([s,d],[{p:[s,2*d],fb:"Cela additionne les dénominateurs. Chaque bande est un tout divisé en "+d+" parties, donc la taille des parties reste la même."},{p:[Math.abs(a-b),d],fb:"C'est la différence des parties ombrées. Les bandes modélisent une somme, donc additionne-les."},{p:[s+1,d],fb:"Recompte les parties ombrées : "+a+" + "+b+" = "+s+", et non "+(s+1)+"."}]),
    "Compte les parties ombrées de chaque bande. La première bande montre "+u5M(a,d)+" et la deuxième montre "+u5M(b,d)+".\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\end{aligned} \\] La somme modélisée est <b>"+u5M(s,d)+"</b>.",
    {mode:"model-add",a:a,b:b,d:d});
  q.figure=u5barsSVG([{n:a,d:d,label:a+"/"+d},{n:b,d:d,label:b+"/"+d}]);
  return q;
}, ["Chaque bande est un tout, et l'ombrage montre les parties fractionnaires.", "Commence par lire la fraction montrée par chaque bande, puis additionne-les."]);

E("u5-model-sub-figure", 5, ["6.18","6.19"], 1, "gen", function(){
  var d=pick([5,6,7,8,9,10,12]);var n=ri(3,d-1);var c=ri(1,n-1);var s=n-c;
  var q=mcq("La bande ombrée modélise une soustraction. Les parties barrées sont retirées. Quelle fraction de la bande reste ombrée et non barrée ?",
    {t:u5M(s,d),fb:"Oui : "+n+" parties étaient ombrées et "+c+" d'entre elles sont barrées, ce qui laisse "+s+" parties sur "+d+"."},
    u5fopts([s,d],[{p:[c,d],fb:"C'est la partie retirée, et non la partie qui reste."},{p:[n,d],fb:"C'est la quantité ombrée au départ, avant que des parties soient barrées."},{p:[s+1,d],fb:"Recompte : "+n+" parties ombrées moins "+c+" parties barrées, il reste "+s+" parties."}]),
    "La bande commence avec "+u5M(n,d)+" ombré, et "+u5M(c,d)+" est barré.\\[ \\begin{aligned} "+FR(n,d)+" - "+FR(c,d)+" &= "+FR(s,d)+" \\end{aligned} \\] La fraction qui reste est <b>"+u5M(s,d)+"</b>.",
    {mode:"model-sub",n:n,c:c,d:d});
  q.figure=u5barsSVG([{n:n,d:d,label:n+"/"+d+" ombré, retrait de "+c,cross:c}]);
  return q;
}, ["La bande entière est divisée en parties égales, et les parties barrées sont retirées.", "Commence par compter les parties ombrées, puis soustrais les parties barrées."]);

E("u5-simplify-solution", 5, ["6.22","6.15"], 1, "gen", function(){
  var d=12,a=2,b=4,cnt=0,s=6;
  while(cnt<80){d=pick([6,8,9,10,12,14,15,16,18,20,21,22,24]);a=ri(1,d-2);b=ri(1,d-1-a);s=a+b;if(u5gcd(s,d)>=2)break;cnt++;}
  if(cnt>=80){d=12;a=2;b=4;s=6;}
  var rr=u5red(s,d);var g=u5gcd(s,d);
  var ctx=pick(["pure","gym","garden"]);
  var prompt;
  if(ctx==="gym")prompt="Un élève s'entraîne pendant "+u5M(a,d)+" d'une heure le lundi et "+u5M(b,d)+" d'une heure le mardi. Cela fait combien d'heures en tout ? Donne ta réponse comme une fraction sous sa forme la plus simple (par exemple, 3/4).";
  else if(ctx==="garden")prompt="Un jardinier arrose "+u5M(a,d)+" d'un parterre le matin et "+u5M(b,d)+" du parterre l'après-midi. Quelle fraction du parterre est arrosée en tout ? Donne ta réponse comme une fraction sous sa forme la plus simple (par exemple, 3/4).";
  else prompt="Calcule "+u5M(a,d)+" + "+u5M(b,d)+". Donne ta réponse comme une fraction sous sa forme la plus simple (par exemple, 3/4).";
  var sol="Additionne les numérateurs, puis simplifie en divisant le numérateur et le dénominateur par leur facteur commun "+g+".\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\\\ &= "+u5disp(s,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(s,d)+"</b>.";
  return textq(prompt,u5accept(s,d),sol,{mode:"simplify-solution",a:a,b:b,d:d});
}, ["Additionne d'abord les fractions, puis vérifie si le résultat peut être simplifié.", "Commence par additionner les numérateurs, car les dénominateurs sont déjà les mêmes."]);

E("u5-problem-add", 5, ["6.23","6.17"], 2, "gen", function(){
  var d1=4,d2=3,a=1,c=1,cnt=0,L=12;
  while(cnt<60){d1=pick([2,3,4,5,6,8,10,12]);d2=pick([2,3,4,5,6,8,10,12]);if(d1===d2){cnt++;continue;}L=u5lcm(d1,d2);if(L>24){cnt++;continue;}a=ri(1,d1-1);c=ri(1,d2-1);break;}
  if(cnt>=60){d1=4;d2=3;a=1;c=1;L=12;}
  var m1=L/d1,m2=L/d2;var N=a*m1+c*m2;
  var ctx=pick(["flour","trail","paint"]);
  var prompt;
  if(ctx==="flour")prompt="Un boulanger utilise "+u5M(a,d1)+" d'une tasse de farine pour une pâte et "+u5M(c,d2)+" d'une tasse de farine pour une garniture. Combien de tasses de farine le boulanger utilise-t-il en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  else if(ctx==="trail")prompt="Une équipe dégage "+u5M(a,d1)+" d'un kilomètre de sentier le samedi et "+u5M(c,d2)+" d'un kilomètre le dimanche. Combien de kilomètres dégage-t-elle en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  else prompt="Un peintre utilise "+u5M(a,d1)+" d'un pot de peinture sur une porte et "+u5M(c,d2)+" d'un pot sur un cadre de fenêtre. Cela fait combien de pots de peinture en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  var sol="On additionne les quantités. Utilise le dénominateur commun "+L+".\\[ \\begin{aligned} "+FR(a,d1)+" + "+FR(c,d2)+" &= "+FR(a*m1,L)+" + "+FR(c*m2,L)+" \\\\ &= "+FR(N,L)+" \\\\ &= "+u5disp(N,L)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,L)+"</b>.";
  return textq(prompt,u5accept(N,L),sol,{mode:"problem-add",a:a,d1:d1,c:c,d2:d2});
}, ["La question demande un total, donc on additionne les deux quantités.", "Commence par trouver un dénominateur commun pour les deux fractions."]);

E("u5-problem-sub-mixed", 5, ["6.23","6.21"], 1, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n2=ri(1,d-2);var n1=n2+ri(1,d-1-n2);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n2=ri(1,d-2);n1=n2+ri(1,d-1-n2);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n2=ri(1,5);n1=n2+ri(1,6-n2);}
  var N=(w1-w2)*d+(n1-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["rope","juice","ribbon"]);
  var prompt;
  if(ctx==="rope")prompt="Une corde mesure "+"\\("+A+"\\)"+" mètres de long. On coupe un morceau de "+"\\("+B+"\\)"+" mètres de long pour une tente. Combien de mètres de corde reste-t-il ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  else if(ctx==="juice")prompt="Une cruche contient "+"\\("+A+"\\)"+" litres de jus. Au dîner, on en verse "+"\\("+B+"\\)"+" litres. Combien de litres reste-t-il ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  else prompt="Un ruban mesure "+"\\("+A+"\\)"+" mètres de long. Un cadeau utilise "+"\\("+B+"\\)"+" mètres de ce ruban. Combien de mètres de ruban reste-t-il ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
  var sol="La quantité qui reste est une différence. Soustrais les parties entières, puis les parties fractionnaires.\\[ \\begin{aligned} "+A+" - "+B+" &= "+(w1-w2)+" + "+FR(n1-n2,d)+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  return textq(prompt,u5accept(N,d),sol,{mode:"problem-sub-mixed",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["La question demande ce qui reste, donc on soustrait les quantités.", "Commence par soustraire les parties entières, puis soustrais les parties fractionnaires."]);

E("u5-model-sub-equation", 5, ["6.18","6.19"], 1, "var", varset([
  function(){
    var q=mcq("Une bande est divisée en 8 parties égales. Au départ, 5 parties sont ombrées. Ensuite, 2 des parties ombrées sont barrées. Quelle équation représente ce modèle ?",
      {t:"\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)",fb:"Oui : le modèle commence à 5/8, retire 2/8 et laisse 3/8."},
      [{t:"\\("+FR(5,8)+" + "+FR(2,8)+" = "+FR(7,8)+"\\)",fb:"Cela additionne les parties barrées. Les parties barrées sont retirées, donc le modèle est une soustraction."},
       {t:"\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,16)+"\\)",fb:"Les numérateurs sont bons, mais le dénominateur reste 8 : la taille des parties ne change pas."},
       {t:"\\("+FR(8,8)+" - "+FR(2,8)+" = "+FR(6,8)+"\\)",fb:"Cela part de la bande entière. Le modèle part des 5 parties ombrées, c'est-à-dire 5/8."}],
      "Les parties ombrées donnent la quantité de départ, "+u5M(5,8)+". Le fait de barrer 2 parties représente le retrait de "+u5M(2,8)+", et il reste 3 parties. L'équation est <b>\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)</b>.",
      {mode:"model-eq-1"});
    q.figure=u5barsSVG([{n:5,d:8,label:"5/8 ombré, 2 parties barrées",cross:2}]);
    return q;
  },
  function(){
    return mcq("Un cercle de fractions est divisé en 6 parties égales. Au départ, 5 parties sont ombrées. Ensuite, 4 des parties ombrées sont barrées. Quelle équation représente ce modèle ?",
      {t:"\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,6)+"\\)",fb:"Oui : le modèle commence à 5/6, retire 4/6 et laisse 1/6."},
      [{t:"\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,12)+"\\)",fb:"Les numérateurs sont bons, mais le dénominateur reste 6 : la taille des parties ne change pas."},
       {t:"\\("+FR(6,6)+" - "+FR(4,6)+" = "+FR(2,6)+"\\)",fb:"Cela part du cercle entier. Le modèle part des 5 parties ombrées, c'est-à-dire 5/6."},
       {t:"\\("+FR(4,6)+" - "+FR(1,6)+" = "+FR(3,6)+"\\)",fb:"Cela part de la partie barrée. Le modèle part de la quantité ombrée, 5/6."}],
      "Les parties ombrées donnent la quantité de départ, "+u5M(5,6)+". Le fait de barrer 4 parties représente le retrait de "+u5M(4,6)+", et il reste 1 partie. L'équation est <b>\\("+FR(5,6)+" - "+FR(4,6)+" = "+FR(1,6)+"\\)</b>.",
      {mode:"model-eq-2"});
  },
  function(){
    var q=mcq("Une bande est divisée en 10 parties égales. Au départ, 7 parties sont ombrées. Ensuite, 3 des parties ombrées sont barrées. Quelle équation représente ce modèle ?",
      {t:"\\("+FR(7,10)+" - "+FR(3,10)+" = "+FR(2,5)+"\\)",fb:"Oui : le modèle commence à 7/10, retire 3/10 et laisse 4/10, ce qui se simplifie en 2/5."},
      [{t:"\\("+FR(7,10)+" - "+FR(3,10)+" = "+FR(4,20)+"\\)",fb:"Cela soustrait correctement le numérateur, mais double le dénominateur. Les parties restent des dixièmes."},
       {t:"\\("+FR(7,10)+" + "+FR(3,10)+" = "+FR(1,1)+"\\)",fb:"Cela additionne les parties barrées. Les parties barrées sont retirées, donc le modèle est une soustraction."},
       {t:"\\("+FR(10,10)+" - "+FR(3,10)+" = "+FR(7,10)+"\\)",fb:"Cela part de la bande entière. Le modèle part des 7 parties ombrées, c'est-à-dire 7/10."}],
      "Les parties ombrées donnent la quantité de départ, "+u5M(7,10)+". Le fait de barrer 3 parties représente le retrait de "+u5M(3,10)+", et il reste 4 parties, et "+u5M(4,10)+" se simplifie.\\[ \\begin{aligned} "+FR(7,10)+" - "+FR(3,10)+" &= "+FR(4,10)+" \\\\ &= "+u5disp(4,10)+" \\end{aligned} \\] L'équation se termine par <b>"+u5M(4,10)+"</b>.",
      {mode:"model-eq-3"});
    q.figure=u5barsSVG([{n:7,d:10,label:"7/10 ombré, 3 parties barrées",cross:3}]);
    return q;
  },
  function(){
    return mcq("Un modèle de tasse à mesurer est divisé en 4 parties égales. Au départ, 3 parties sont ombrées. Ensuite, 1 des parties ombrées est barrée. Quelle équation représente ce modèle ?",
      {t:"\\("+FR(3,4)+" - "+FR(1,4)+" = "+FR(1,2)+"\\)",fb:"Oui : le modèle commence à 3/4, retire 1/4 et laisse 2/4, ce qui se simplifie en 1/2."},
      [{t:"\\("+FR(3,4)+" - "+FR(1,4)+" = "+FR(2,8)+"\\)",fb:"Cela compte le bon nombre de parties restantes, mais change la taille des parties en huitièmes. Les parties sont des quarts."},
       {t:"\\("+FR(4,4)+" - "+FR(1,4)+" = "+FR(3,4)+"\\)",fb:"Cela part de la tasse entière. Le modèle part des 3 parties ombrées, c'est-à-dire 3/4."},
       {t:"\\("+FR(3,4)+" + "+FR(1,4)+" = "+FR(1,1)+"\\)",fb:"Cela additionne la partie barrée. Les parties barrées sont retirées, donc le modèle est une soustraction."}],
      "Les parties ombrées donnent la quantité de départ, "+u5M(3,4)+". Le fait de barrer 1 partie représente le retrait de "+u5M(1,4)+", et il reste 2 parties, et "+u5M(2,4)+" se simplifie.\\[ \\begin{aligned} "+FR(3,4)+" - "+FR(1,4)+" &= "+FR(2,4)+" \\\\ &= "+u5disp(2,4)+" \\end{aligned} \\] L'équation se termine par <b>"+u5M(2,4)+"</b>.",
      {mode:"model-eq-4"});
  },
  function(){
    return mcq("Une bande est divisée en 12 parties égales. Au départ, 9 parties sont ombrées. Ensuite, 5 des parties ombrées sont barrées. Quelle équation représente ce modèle ?",
      {t:"\\("+FR(9,12)+" - "+FR(5,12)+" = "+FR(1,3)+"\\)",fb:"Oui : le modèle commence à 9/12, retire 5/12 et laisse 4/12, ce qui se simplifie en 1/3."},
      [{t:"\\("+FR(9,12)+" - "+FR(5,12)+" = "+FR(4,24)+"\\)",fb:"Cela compte le bon nombre de parties restantes, mais double le dénominateur. Les parties sont des douzièmes."},
       {t:"\\("+FR(12,12)+" - "+FR(5,12)+" = "+FR(7,12)+"\\)",fb:"Cela part de la bande entière. Le modèle part des 9 parties ombrées, c'est-à-dire 9/12."},
       {t:"\\("+FR(5,12)+" - "+FR(4,12)+" = "+FR(1,12)+"\\)",fb:"Cela part de la partie barrée. Le modèle part de la quantité ombrée, 9/12."}],
      "Les parties ombrées donnent la quantité de départ, "+u5M(9,12)+". Le fait de barrer 5 parties représente le retrait de "+u5M(5,12)+", et il reste 4 parties, et "+u5M(4,12)+" se simplifie.\\[ \\begin{aligned} "+FR(9,12)+" - "+FR(5,12)+" &= "+FR(4,12)+" \\\\ &= "+u5disp(4,12)+" \\end{aligned} \\] L'équation se termine par <b>"+u5M(4,12)+"</b>.",
      {mode:"model-eq-5"});
  }
]), ["Dans un modèle, les parties barrées sont retirées, donc le modèle représente une soustraction.", "Commence par écrire la quantité ombrée, puis soustrais la quantité barrée."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Compare the fraction parts, regroup one whole, subtract, simplify: the taught regrouping procedure over several steps. Indicator-wording ceiling.
// LEVELBASIS: u5-sub-mixed-borrow=subtract mixed numbers with regrouping (6.21, 6.20)
E("u5-sub-mixed-borrow", 5, ["6.21","6.20"], 2, "gen", function(){
  var d=pick([3,4,5,6,8,10,12]);var w2=ri(1,3);var w1=w2+ri(1,3);var n1=ri(1,d-2);var n2=n1+ri(1,d-1-n1);var cc=0;
  while((u5gcd(n1,d)!==1||u5gcd(n2,d)!==1)&&cc<40){n1=ri(1,d-2);n2=n1+ri(1,d-1-n1);cc++;}
  if(u5gcd(n1,d)!==1||u5gcd(n2,d)!==1){d=7;n1=ri(1,5);n2=n1+ri(1,6-n1);}
  var N=(w1-w2-1)*d+(n1+d-n2);
  var A=u5disp(w1*d+n1,d),B=u5disp(w2*d+n2,d);
  var ctx=pick(["pure","trail","tank"]);
  var prompt;
  if(ctx==="trail")prompt="Un sentier mesure "+"\\("+A+"\\)"+" kilomètres de long. Une équipe a terminé "+"\\("+B+"\\)"+" kilomètres. Combien de kilomètres reste-t-il à terminer ?";
  else if(ctx==="tank")prompt="Un réservoir contient "+"\\("+A+"\\)"+" litres. Ensuite, "+"\\("+B+"\\)"+" litres sont retirés. Combien de litres reste-t-il ?";
  else prompt="Que vaut "+"\\("+A+"\\)"+" - "+"\\("+B+"\\)"+" ?";
  var sol="La partie fractionnaire \\(" +FR(n1,d)+ "\\) est plus petite que \\(" +FR(n2,d)+ "\\), donc regroupe un tout pris de "+w1+" sous la forme \\(" +FR(d,d)+ "\\).\\[ \\begin{aligned} "+A+" - "+B+" &= "+u5disp((w1-1)*d+(n1+d),d)+" - "+B+" \\\\ &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  return mcq(prompt,{t:u5M(N,d),fb:"Oui : après avoir regroupé un tout, les parties fractionnaires se soustraient facilement et les parties entières diminuent d'un de plus."},
    u5fopts([N,d],[{p:[(w1-w2)*d+(n2-n1),d],fb:"Cela échange les parties fractionnaires pour éviter le regroupement. Regroupe plutôt un tout en "+d+" parties supplémentaires."},{p:[(w1-w2)*d+(n1+d-n2),d],fb:"Cela regroupe la partie fractionnaire, mais oublie que la partie entière diminue de un quand on regroupe."},{p:[(w1-w2)*d+(n1+n2),d],fb:"Cela additionne les parties fractionnaires. La question demande une différence, donc soustrais-les après le regroupement."}]),
    sol,{mode:"sub-mixed-borrow",w1:w1,n1:n1,w2:w2,n2:n2,d:d});
}, ["Compare d'abord les parties fractionnaires : la première est peut-être trop petite pour soustraire directement.", "Commence par regrouper un tout en parties fractionnaires avec le même dénominateur."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Three fractions combined over a common denominator: the taught procedure across a three-term chain. Indicator-wording ceiling. (A display defect in this entry's solutions is recorded in the audit table.)
// LEVELBASIS: u5-three-fractions=combine three fractions over a common denominator (6.23, 6.17, 6.22)
E("u5-three-fractions", 5, ["6.23","6.17","6.22"], 2, "gen", function(){
  var mode=pick(["total","left"]);
  var denoms=[[2,4,8],[3,6,12],[2,3,6],[4,8,12],[2,6,12],[3,4,12],[2,4,12],[6,3,12]];
  var ds=pick(denoms);var L=12;
  var ns=ds.map(function(d){return ri(1,d-1);});
  var i;var prompt,sol,ansN;
  if(mode==="total"){
    ansN=0;for(i=0;i<3;i++)ansN+=ns[i]*(L/ds[i]);
    var ctx=pick(["smoothie","hike","craft"]);
    if(ctx==="smoothie")prompt="Un smoothie utilise "+u5M(ns[0],ds[0])+" d'un litre de lait, "+u5M(ns[1],ds[1])+" d'un litre de jus et "+u5M(ns[2],ds[2])+" d'un litre de yogourt. Cela fait combien de litres en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    else if(ctx==="hike")prompt="Une classe parcourt "+u5M(ns[0],ds[0])+" d'un kilomètre, se repose, parcourt "+u5M(ns[1],ds[1])+" d'un kilomètre, se repose, puis parcourt "+u5M(ns[2],ds[2])+" d'un kilomètre. Combien de kilomètres la classe parcourt-elle en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    else prompt="Un projet d'artisanat utilise "+u5M(ns[0],ds[0])+" d'un mètre de ruban rouge, "+u5M(ns[1],ds[1])+" d'un mètre de ruban bleu et "+u5M(ns[2],ds[2])+" d'un mètre de ruban vert. Cela fait combien de mètres de ruban en tout ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    sol="Réécris les trois fractions avec le dénominateur commun "+L+" et additionne.\\[ \\begin{aligned} "+FR(ns[0],ds[0])+" + "+FR(ns[1],ds[1])+" + "+FR(ns[2],ds[2])+" &= "+FR(fmtD(ns[0]*(L/ds[0])),L)+" + "+FR(fmtD(ns[1]*(L/ds[1])),L)+" + "+FR(fmtD(ns[2]*(L/ds[2])),L)+" \\\\ &= "+FR(fmtD(ansN),L)+" \\\\ &= "+u5disp(ansN,L)+" \\end{aligned} \\] La réponse est <b>"+u5M(ansN,L)+"</b>.";
  }else{
    var used=ns[0]*(L/ds[0])+ns[1]*(L/ds[1]);var cnt=0;
    while(used>=L&&cnt<30){ns[0]=ri(1,ds[0]-1);ns[1]=ri(1,ds[1]-1);used=ns[0]*(L/ds[0])+ns[1]*(L/ds[1]);cnt++;}
    if(used>=L){ns[0]=1;ns[1]=1;used=(L/ds[0])+(L/ds[1]);}
    ansN=L-used;
    prompt="Une cruche pleine contient 1 litre d'eau. Une classe verse "+u5M(ns[0],ds[0])+" d'un litre pour une expérience et "+u5M(ns[1],ds[1])+" d'un litre pour nettoyer des pinceaux. Combien de litres reste-t-il dans la cruche ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    sol="La cruche commence à 1 tout, c'est-à-dire \\(" +FR(L,L)+ "\\). Réécris les quantités versées avec le dénominateur commun "+L+" et soustrais.\\[ \\begin{aligned} 1 - "+FR(ns[0],ds[0])+" - "+FR(ns[1],ds[1])+" &= "+FR(L,L)+" - "+FR(fmtD(ns[0]*(L/ds[0])),L)+" - "+FR(fmtD(ns[1]*(L/ds[1])),L)+" \\\\ &= "+FR(fmtD(ansN),L)+" \\\\ &= "+u5disp(ansN,L)+" \\end{aligned} \\] La réponse est <b>"+u5M(ansN,L)+"</b>.";
  }
  return textq(prompt,u5accept(ansN,L),sol,{mode:"three-"+mode,shape:("three-"+mode),ns:ns,ds:ds});
}, ["Utilise un seul dénominateur commun pour chaque fraction du problème.", "Commence par réécrire chaque fraction avec le plus petit commun multiple de tous les dénominateurs."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The flawed claim is shown but never has to be identified or judged; as delivered the item is the taught unlike-denominator procedure or the taught benchmark comparison (the best-explanation variant, 16 of 60 French deals, is settled by recognizing that comparison). Error-framing principle (November 26, 2026).
// LEVELBASIS: u5-reasonable=add or subtract fractions with unlike denominators (6.23, 6.22)
E("u5-reasonable", 5, ["6.23","6.22"], 2, "var", varset([
  function(){
    return mcq("Alex additionne "+u5M(1,2)+" et "+u5M(1,3)+" et obtient "+u5M(2,5)+", en disant qu'il a additionné les numérateurs et les dénominateurs. Quelle est la somme correcte ?",
      {t:u5M(5,6),fb:"Oui : avec le dénominateur commun 6, la somme est 3/6 + 2/6 = 5/6."},
      [{t:u5M(2,5),fb:"C'est la réponse d'Alex. Additionner les numérateurs et les dénominateurs n'est pas la façon d'additionner des fractions."},
       {t:u5M(2,6),fb:"Cela garde le dénominateur commun, mais oublie de réécrire les numérateurs quand les fractions deviennent des sixièmes."},
       {t:u5M(1,6),fb:"C'est la différence des fractions réécrites. La question demande une somme."}],
      "Réécris les deux fractions avec le dénominateur commun 6.\\[ \\begin{aligned} "+FR(1,2)+" + "+FR(1,3)+" &= "+FR(3,6)+" + "+FR(2,6)+" \\\\ &= "+FR(5,6)+" \\end{aligned} \\] La somme correcte est <b>"+u5M(5,6)+"</b>. Remarque que 2/5 est plus petit que 1/2, donc ce ne peut pas être la somme de 1/2 et d'une quantité positive.",
      {mode:"reasonable-1"});
  },
  function(){
    return mcq("Priya dit que la réponse à "+u5M(7,8)+" - "+u5M(1,4)+" est "+u5M(6,4)+", en disant qu'elle a soustrait les numérateurs et les dénominateurs. Quelle est la différence correcte ?",
      {t:u5M(5,8),fb:"Oui : réécrire 1/4 sous la forme 2/8 donne 7/8 - 2/8 = 5/8."},
      [{t:u5M(6,4),fb:"C'est la réponse de Priya, et elle est aussi plus grande que la quantité de départ, donc ce ne peut pas être une différence ici."},
       {t:u5M(6,8),fb:"Cela soustrait les numérateurs, mais oublie de réécrire d'abord 1/4 en huitièmes."},
       {t:u5M(3,8),fb:"Cela réécrit 1/4 sous la forme 2/8, mais soustrait ensuite 4 au lieu de 2 au numérateur."}],
      "Réécris "+u5M(1,4)+" avec le dénominateur 8.\\[ \\begin{aligned} "+FR(7,8)+" - "+FR(1,4)+" &= "+FR(7,8)+" - "+FR(2,8)+" \\\\ &= "+FR(5,8)+" \\end{aligned} \\] La différence correcte est <b>"+u5M(5,8)+"</b>.",
      {mode:"reasonable-2"});
  },
  function(){
    return mcq("Une recette demande "+u5M(3,4)+" d'une tasse de sucre. Ben mesure "+u5M(5,4)+" d'une tasse et dit que c'est exactement la bonne quantité. Quel énoncé explique le mieux la vérification ?",
      {t:"Ben en a mesuré trop : 5/4 est plus qu'une tasse entière, et 3/4 est moins qu'une tasse entière.",fb:"Oui : comparer chaque quantité au repère d'une tasse entière montre que 5/4, c'est trop."},
      [{t:"Ben a raison : 5/4 et 3/4 ont le même dénominateur, donc ils sont égaux, quels que soient les numérateurs.", fb:"Avoir le même dénominateur ne rend pas des fractions égales. Les numérateurs 5 et 3 sont différents."},
       {t:"Ben en a mesuré trop peu : 5/4 est plus petit que 3/4 parce que 5 est plus grand que 3, selon ce raisonnement.", fb:"Avec le même dénominateur, un numérateur plus grand donne une fraction plus grande, et non plus petite."},
       {t:"Il n'y a aucun moyen de comparer les quantités sans dénominateur commun dans cette question.", fb:"Les dénominateurs sont déjà les mêmes ici, et la comparaison avec une tasse entière règle la question."}],
      "Compare les deux quantités avec une tasse entière. "+u5M(3,4)+" est moins qu'une tasse entière, tandis que "+u5M(5,4)+" est une tasse entière plus "+u5M(1,4)+". Donc <b>Ben en a mesuré trop</b>.",
      {mode:"reasonable-3"});
  },
  function(){
    return mcq("Mia calcule "+"\\("+u5disp(9,4)+"\\)"+" - "+"\\("+u5disp(5,4)+"\\)"+" et écrit la réponse "+u5M(4,8)+". Quelle est la réponse correcte sous sa forme la plus simple ?",
      {t:u5M(1,1),fb:"Oui : la différence est 4/4, ce qui est exactement un tout."},
      [{t:"\\(\\frac{4}{8}\\)",fb:"C'est la réponse de Mia. Elle a changé le dénominateur pour 8, mais les parties sont des quarts et restent des quarts."},
       {t:"\\(\\frac{2}{8}\\)",fb:"Cela utilise le numérateur 2, mais 9 - 5 = 4, et non 2."},
       {t:u5M(14,4),fb:"Cela additionne les numérateurs, ce qui donne 14/4. La question demande une différence, donc on soustrait les numérateurs."}],
      "Soustrais les parties entières et les parties fractionnaires, ou travaille en quarts du début à la fin.\\[ \\begin{aligned} "+u5disp(9,4)+" - "+u5disp(5,4)+" &= "+FR(4,4)+" \\\\ &= 1 \\end{aligned} \\] La réponse correcte est <b>1</b>.",
      {mode:"reasonable-4"});
  },
  function(){
    return mcq("Un réservoir est rempli à "+u5M(5,6)+". Noah dit qu'après avoir utilisé "+u5M(1,3)+" du réservoir, la quantité restante doit être plus grande que "+u5M(5,6)+", parce que la soustraction rend les fractions plus grandes. Quelle est la quantité correcte qui reste ?",
      {t:u5M(1,2),fb:"Oui : réécrire 1/3 sous la forme 2/6 donne 5/6 - 2/6 = 3/6 = 1/2, ce qui est plus petit que 5/6, comme il se doit."},
      [{t:u5M(7,6),fb:"Cela additionne les quantités réécrites. Utiliser une partie du réservoir rend la quantité plus petite, et non plus grande."},
       {t:u5M(4,6),fb:"Cela soustrait les numérateurs sans d'abord réécrire 1/3 en sixièmes."},
       {t:u5M(5,6),fb:"C'est la quantité de départ. Une partie du réservoir a été utilisée, donc la quantité restante doit être plus petite."}],
      "Réécris "+u5M(1,3)+" avec le dénominateur 6.\\[ \\begin{aligned} "+FR(5,6)+" - "+FR(1,3)+" &= "+FR(5,6)+" - "+FR(2,6)+" \\\\ &= "+FR(3,6)+" \\\\ &= "+u5disp(3,6)+" \\end{aligned} \\] La quantité restante est <b>"+u5M(3,6)+"</b>.",
      {mode:"reasonable-5"});
  }
]), ["Vérifie l'affirmation avec un repère ou en refaisant le calcul avec un dénominateur commun.", "Commence par te demander si la réponse annoncée a même la bonne taille pour la question."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two mixed-number operations chained: the taught procedures in sequence. Indicator-wording ceiling.
// LEVELBASIS: u5-mixed-multistep=chain two mixed-number operations (6.23, 6.21)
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
    var item=pick(["ruban","fil","ficelle"]);
    prompt="Un rouleau de "+item+" mesure "+"\\("+A+"\\)"+" mètres de long. Une classe utilise "+"\\("+B+"\\)"+" mètres le lundi et "+"\\("+C+"\\)"+" mètres le mercredi. Combien de mètres reste-t-il ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    sol="Additionne les deux quantités utilisées, puis soustrais le total de la longueur de départ.\\[ \\begin{aligned} "+B+" + "+C+" &= "+u5disp(used,d)+" \\\\ "+A+" - "+u5disp(used,d)+" &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  }else{
    var wA2=ri(2,4),nA2=ri(1,d-1),wB2=ri(1,3),nB2=ri(1,d-1),wC2=ri(1,2),nC2=ri(1,d-1);
    var tot=(wA2+wB2)*d+nA2+nB2;var cut=wC2*d+nC2;var cnt2=0;
    while(cut>=tot&&cnt2<30){nC2=ri(1,d-1);cut=wC2*d+nC2;cnt2++;}
    if(cut>=tot){nC2=1;cut=wC2*d+1;}
    N=tot-cut;A=u5disp(wA2*d+nA2,d);B=u5disp(wB2*d+nB2,d);C=u5disp(wC2*d+nC2,d);
    prompt="Deux planches mesurant "+"\\("+A+"\\)"+" mètres et "+"\\("+B+"\\)"+" mètres sont jointes bout à bout. Ensuite, un morceau de "+"\\("+C+"\\)"+" mètres de long est coupé de la planche jointe. Combien de mètres reste-t-il ? Donne ta réponse comme une fraction ou un nombre fractionnaire sous sa forme la plus simple.";
    sol="Joindre les planches est une addition, et couper un morceau est une soustraction.\\[ \\begin{aligned} "+A+" + "+B+" &= "+u5disp(tot,d)+" \\\\ "+u5disp(tot,d)+" - "+C+" &= "+u5disp(N,d)+" \\end{aligned} \\] La réponse est <b>"+u5M(N,d)+"</b>.";
  }
  return textq(prompt,u5accept(N,d),sol,{mode:"mixed-multistep-"+mode,shape:("mixed-multistep-"+mode),d:d});
}, ["Ce problème a deux étapes : combine d'abord les quantités, ou additionne les quantités utilisées avant de soustraire.", "Commence par décider quelle opération la première étape de l'histoire demande."]);

// Level 2 depth build, December 4, 2026 (post-midterm queue). Miroir de
// l'entrée anglaise du même jour.
// LEVELBASIS: u5-add-write-equation=représenter l'addition modélisée par deux bandes ombrées par une équation, en lisant la fraction de chaque bande et en combinant des parties de même dénominateur (6.13, 6.14)
E("u5-add-write-equation", 5, ["6.13","6.14"], 2, "gen", function(){
  for(var att=0; att<200; att++){
    var d=pick([6,7,8,9]); var a=ri(2,d-2); var b=ri(1,d-1-a); var s=a+b; var diff=a-b;
    if(u5gcd(a,d)!==1||u5gcd(b,d)!==1) continue;
    if(diff<1) continue;
    var keyEq="\\("+FR(a,d)+" + "+FR(b,d)+" = "+FR(s,d)+"\\)";
    var prompt="Deux bandes sont illustrées côte à côte. Chaque bande représente un tout divisé en "+d+" parties égales. La première bande a "+a+(a===1?" partie ombrée":" parties ombrées")+" et la deuxième bande a "+b+(b===1?" partie ombrée":" parties ombrées")+". Quelle équation représente la quantité totale ombrée que modélisent les deux bandes ?";
    var sol="La première bande montre \\("+FR(a,d)+"\\), et la deuxième bande montre \\("+FR(b,d)+ "\\). Le fait de réunir les parties ombrées des deux bandes modélise l'addition des fractions. Les parties ont la même taille, donc on additionne les numérateurs et on garde le dénominateur.\\[ \\begin{aligned} "+FR(a,d)+" + "+FR(b,d)+" &= "+FR(s,d)+" \\end{aligned} \\] L'équation est <b>"+keyEq+"</b>.";
    var q=mcq(prompt,
      {t:keyEq, fb:"Oui : les bandes modélisent "+a+"/"+d+" combiné à "+b+"/"+d+", ce qui donne "+s+"/"+d+" en tout."},
      [{t:"\\("+FR(a,d)+" - "+FR(b,d)+" = "+FR(diff,d)+"\\)", fb:"C'est la différence des deux bandes. Les bandes sont réunies, pas comparées, donc le modèle est une addition."},
       {t:"\\("+FR(a,d)+" + "+FR(b,d)+" = "+FR(s,2*d)+"\\)", fb:"Les numérateurs sont bons, mais le dénominateur reste "+d+" : la taille des parties ne change pas quand on réunit des parties."},
       {t:"\\("+FR(a,d)+" + "+FR(a,d)+" = "+FR(2*a,d)+"\\)", fb:"Cela utilise la première bande deux fois. La deuxième bande a "+b+(b===1?" partie ombrée":" parties ombrées")+", pas "+a+"."}],
      sol, {mode:"add-write-equation", a:a, b:b, d:d});
    q.figure=u5barsSVG([{n:a, d:d, label:a+"/"+d},{n:b, d:d, label:b+"/"+d}]);
    return q;
  }
  var keyF="\\("+FR(3,8)+" + "+FR(2,8)+" = "+FR(5,8)+"\\)";
  var qf=mcq("Deux bandes sont illustrées côte à côte. Chaque bande représente un tout divisé en 8 parties égales. La première bande a 3 parties ombrées et la deuxième bande a 2 parties ombrées. Quelle équation représente la quantité totale ombrée que modélisent les deux bandes ?",
    {t:keyF, fb:"Oui : les bandes modélisent 3/8 combiné à 2/8, ce qui donne 5/8 en tout."},
    [{t:"\\("+FR(3,8)+" - "+FR(2,8)+" = "+FR(1,8)+"\\)", fb:"C'est la différence des deux bandes. Les bandes sont réunies, donc le modèle est une addition."},
     {t:"\\("+FR(3,8)+" + "+FR(2,8)+" = "+FR(5,16)+"\\)", fb:"Les numérateurs sont bons, mais le dénominateur reste 8."},
     {t:"\\("+FR(3,8)+" + "+FR(3,8)+" = "+FR(6,8)+"\\)", fb:"Cela utilise la première bande deux fois. La deuxième bande a 2 parties ombrées, pas 3."}],
    "La première bande montre "+u5M(3,8)+", et la deuxième bande montre "+u5M(2,8)+". Le fait de réunir les parties ombrées modélise l'addition des fractions.\\[ \\begin{aligned} "+FR(3,8)+" + "+FR(2,8)+" &= "+FR(5,8)+" \\end{aligned} \\] L'équation est <b>"+keyF+"</b>.",
    {mode:"add-write-equation-fallback"});
  qf.figure=u5barsSVG([{n:3, d:8, label:"3/8"},{n:2, d:8, label:"2/8"}]);
  return qf;
}, ["Chaque bande représente un tout, et les deux quantités ombrées sont réunies.", "Commence par lire la fraction que montre chaque bande, puis écris l'addition qu'elles modélisent."]);

// Level 2 depth build, December 4, 2026 (post-midterm queue). Port de
// l'entrée anglaise du 19 novembre 2026, absente de cette banque.
// LEVELBASIS: u5-sub-write-equation=représenter la soustraction modélisée par une bande dont des parties ombrées sont barrées par une équation (6.18, 6.19)
E("u5-sub-write-equation", 5, ["6.18","6.19"], 2, "gen", function(){
  for(var att=0; att<200; att++){
    var d=pick([6,7,8,9]); var n=ri(4,d-1); var c=ri(1,n-2); var s=n-c;
    if(n+c>9) continue;
    if(c===s) continue;
    var sh=pick([{art:"Une",nom:"bande",part:"divisée"},{art:"Un",nom:"cercle de fractions",part:"divisé"},{art:"Une",nom:"barre",part:"divisée"}]);
    var keyEq="\\("+FR(n,d)+" - "+FR(c,d)+" = "+FR(s,d)+"\\)";
    var prompt=sh.art+" "+sh.nom+" est "+sh.part+" en "+d+" parties égales. Au départ, "+n+" parties sont ombrées. Ensuite, "+c+" des parties ombrées "+(c===1?"est barrée":"sont barrées")+". Quelle équation représente ce modèle ?";
    var sol="Les parties ombrées donnent la quantité de départ, \\("+FR(n,d)+"\\). Le fait de barrer "+c+" partie"+(c===1?"":"s")+" représente le retrait de \\("+FR(c,d)+"\\), et il reste "+s+" parties. L'équation est <b>"+keyEq+"</b>.";
    var q=mcq(prompt,
      {t:keyEq, fb:"Oui : le modèle commence à "+n+"/"+d+", retire "+c+"/"+d+" et laisse "+s+"/"+d+"."},
      [{t:"\\("+FR(n,d)+" + "+FR(c,d)+" = "+FR(n+c,d)+"\\)", fb:"Cela additionne les parties barrées. Les parties barrées sont retirées, donc le modèle est une soustraction."},
       {t:"\\("+FR(d,d)+" - "+FR(c,d)+" = "+FR(d-c,d)+"\\)", fb:"Cela part du tout entier. Le modèle part des "+n+" parties ombrées."},
       {t:"\\("+FR(n,d)+" - "+FR(s,d)+" = "+FR(c,d)+"\\)", fb:"Cela soustrait la quantité restante au lieu de la quantité barrée."}],
      sol, {mode:"sub-write-equation", n:n, c:c, d:d});
    q.figure=u5barsSVG([{n:n, d:d, label:n+"/"+d+" ombré, retrait de "+c, cross:c}]);
    return q;
  }
  var keyF="\\("+FR(5,8)+" - "+FR(2,8)+" = "+FR(3,8)+"\\)";
  var qf=mcq("Une bande est divisée en 8 parties égales. Au départ, 5 parties sont ombrées. Ensuite, 2 des parties ombrées sont barrées. Quelle équation représente ce modèle ?",
    {t:keyF, fb:"Oui : le modèle commence à 5/8, retire 2/8 et laisse 3/8."},
    [{t:"\\("+FR(5,8)+" + "+FR(2,8)+" = "+FR(7,8)+"\\)", fb:"Cela additionne les parties barrées."},
     {t:"\\("+FR(8,8)+" - "+FR(2,8)+" = "+FR(6,8)+"\\)", fb:"Cela part de la bande entière."},
     {t:"\\("+FR(5,8)+" - "+FR(3,8)+" = "+FR(2,8)+"\\)", fb:"Cela soustrait la quantité restante au lieu de la quantité barrée."}],
    "Les parties ombrées donnent la quantité de départ, "+u5M(5,8)+". Le fait de barrer 2 parties représente le retrait de "+u5M(2,8)+", et il reste 3 parties. L'équation est <b>"+keyF+"</b>.",
    {mode:"sub-write-equation-fallback"});
  qf.figure=u5barsSVG([{n:5, d:8, label:"5/8 ombré, 2 parties barrées", cross:2}]);
  return qf;
}, ["Les parties ombrées sont la quantité de départ, et les parties barrées sont retirées.", "Commence par écrire la fraction de départ, puis soustrais la fraction barrée."]);

