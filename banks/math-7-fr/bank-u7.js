// Math 7 (French) Unit 7 Data Analysis question bank
// Cut verbatim from the standalone bank source
// (math-7-review-fr/bank-src.js, lines 3400 to 3915).
// CRMARKS: u7-missing-value-cr=3
// CRMARKS: u7-median-range-cr=3
// CRMARKS: u7-two-event-pct-cr=2
// CRMARKS: u7-central-problem-cr=3
// CRMARKS: u7-expected-count-cr=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-mean-basic=2
// CRMARKS: u7-median-mode=2
// CRMARKS: u7-range-basic=2
// CRMARKS: u7-prob-basic=2
// CRMARKS: u7-bar-graph=2
// CRMARKS: u7-line-graph=2
// CRMARKS: u7-circle-graph=2
// CRMARKS: u7-choose-measure=2
// CRMARKS: u7-outlier-find=2
// CRMARKS: u7-sample-space=2
// CRMARKS: u7-exp-vs-theor=2
// CRMARKS: u7-two-events-prob=2
// CRMARKS: u7-outlier-measure-choice=3
// CRMARKS: u7-outlier-judge=3
// CRMARKS: u7-zero-one=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-mean-basic=a
// BIMODAL: u7-median-mode=a
// BIMODAL: u7-range-basic=a
// BIMODAL: u7-prob-basic=a
// BIMODAL: u7-bar-graph=a
// BIMODAL: u7-line-graph=a
// BIMODAL: u7-circle-graph=a
// BIMODAL: u7-choose-measure=a
// BIMODAL: u7-outlier-find=a
// BIMODAL: u7-sample-space=a
// BIMODAL: u7-exp-vs-theor=a
// BIMODAL: u7-two-events-prob=a
// BIMODAL: u7-outlier-measure-choice=b
// BIMODAL: u7-outlier-judge=b
// BIMODAL: u7-zero-one=b
/* TRANSLATOR NOTES
 * Terms (Grade 7 guide, Chapitre 7 - L'analyse des données): tendance
 * centrale, moyenne, médiane, mode, étendue, valeur aberrante,
 * probabilité théorique et expérimentale, espace échantillonnal,
 * évènements indépendants, diagramme en arbre (not used in this chunk),
 * roulette (spinner, guide 7SP5.1). "Diagramme à barres", "diagramme
 * linéaire" and "diagramme circulaire" follow guide usage (7SP3,
 * 8SP1 wording for graph types).
 * Judgement calls (glossary silent): heads = "face", tails = "pile"
 * (Math 8 FR precedent); marble = "bille", to draw a marble = "piger"
 * (guide: piger); fair die = "dé équitable"; "laps swum" = "longueurs
 * nagées"; day labels in the line graph are full French day names
 * (Lundi to Vendredi) so they read naturally in prose; bar, line and
 * circle graph category labels are translated because they are
 * student-facing figure text; aria-labels translated (Diagramme à
 * barres, Diagramme linéaire, Diagramme circulaire, Tableau des
 * résultats); table coin codes H/T become F/P (face/pile) in the
 * outcome table, its cells and its prompts, matching the prose;
 * device names in u7-sample-space carry their French articles
 * (une pièce, un dé, une roulette) plus a third array element with
 * the definite form (la pièce, le dé, la roulette) used in feedback;
 * indices 0 and 1 are unchanged. In u7-exp-vs-theor the internal
 * check larger.indexOf("Experimental") becomes indexOf("expérimentale")
 * so the comparison logic still selects the opposite statement.
 * Money: the salary entry writes amounts through fmtD(base2*1000)
 * and fmtD((base2+120)*1000) so they render grouped with the amount
 * before " $" (25 000 $ style); literal amounts in u7-outlier-judge
 * become "10 $ à 25 $", "500 $" and "63 $". Percent: pie labels use
 * pct + " %"; the TeX "\%" in u7-two-event-pct-cr stays "\%" inside
 * the math delimiters while its closing display string uses " %".
 * Literal decimal in prose: "45.0 seconds" becomes "45,0 secondes"
 * in u7-outlier-judge.
 * FMT-GEOM lines left as fmt( (4, each marked on its line): the
 * u7barSVG rect line, the u7lineSVG circle line, the u7lineSVG
 * segment line and the u7pieSVG path line. All other fmt(
 * in the helpers are absent: _txt calls take coordinates already
 * computed, and their visible text (values, labels, percents) is
 * passed raw or with " %" appended, as in the source. Every display
 * fmt( in the entries became fmtD(. No fmtF(, fmtDF( or .toFixed(
 * occurs in the source, so none appears here.
 * Unsure: "seedlings sprouting each day" rendered "semis germés
 * chaque jour"; "Swim" as a bar category rendered "Natation".
 */
/* ===== Unit 7 ===== */
/* Math 7 Unit 7: Data Analysis (targets 11 and 12) */
function u7gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u7fracStr(n,d){if(d<0){n=-n;d=-d;}var g=u7gcd(n,d);n/=g;d/=g;if(d===1)return String(n);return n+"/"+d;}
function u7numOpts(correct,cands){var out=[],seen={};seen[String(correct)]=1;for(var i=0;i<cands.length;i++){var v=cands[i];if(v===null||v===undefined)continue;var k=String(v);if(!seen[k]){seen[k]=1;out.push(v);if(out.length===3)break;}}var step=1;while(out.length<3){var v=correct+step;if(!seen[String(v)]){seen[String(v)]=1;out.push(v);}step++;}return out;}
function u7mean(a){var s=0;for(var i=0;i<a.length;i++)s+=a[i];return s/a.length;}
function u7median(a){var s=a.slice().sort(function(x,y){return x-y;});var m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function u7mode(a){var f={},best=null,bf=0;for(var i=0;i<a.length;i++){f[a[i]]=(f[a[i]]||0)+1;if(f[a[i]]>bf){bf=f[a[i]];best=a[i];}}return best;}
function u7barSVG(labels,vals,unit){
  var W=330,H=215,base=175,top=25,maxV=Math.max.apply(null,vals),bw=34,gap=(W-60-labels.length*bw)/(labels.length+1);
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme à barres">';
  out+='<line x1="45" y1="'+base+'" x2="'+(W-10)+'" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<line x1="45" y1="'+top+'" x2="45" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  for(var i=0;i<labels.length;i++){var x=45+gap+(gap+bw)*i;var h=(base-top)*vals[i]/maxV;var y=base-h;
    out+='<rect x="'+fmt(x,1)+'" y="'+fmt(y,1)+'" width="'+bw+'" height="'+fmt(h,1)+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>'; /* FMT-GEOM */
    out+=_txt(x+bw/2,y-10,String(vals[i]),12,true);
    out+=_txt(x+bw/2,base+16,labels[i],11,false);
  }
  out+=_txt(22,(top+base)/2,unit,11,false);
  return out+'</svg>';
}
function u7lineSVG(labels,vals,unit){
  var W=330,H=215,base=175,top=30,maxV=Math.max.apply(null,vals)+2,minV=0;
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme linéaire">';
  out+='<line x1="45" y1="'+base+'" x2="'+(W-15)+'" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+='<line x1="45" y1="'+top+'" x2="45" y2="'+base+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  var pts=[];
  for(var i=0;i<labels.length;i++){var x=65+i*(W-95)/(labels.length-1);var y=base-(base-top)*(vals[i]-minV)/(maxV-minV);pts.push([x,y]);
    out+='<circle cx="'+fmt(x,1)+'" cy="'+fmt(y,1)+'" r="3.2" fill="'+FIG_INK+'"/>'; /* FMT-GEOM */
    out+=_txt(x,y-13,String(vals[i]),12,true);
    out+=_txt(x,base+16,labels[i],11,false);
  }
  for(var j=0;j<pts.length-1;j++){out+='<line x1="'+fmt(pts[j][0],1)+'" y1="'+fmt(pts[j][1],1)+'" x2="'+fmt(pts[j+1][0],1)+'" y2="'+fmt(pts[j+1][1],1)+'" stroke="'+FIG_INK+'" stroke-width="2"/>';} /* FMT-GEOM */
  out+=_txt(20,(top+base)/2,unit,11,false);
  return out+'</svg>';
}
function u7pieSVG(parts){
  var cx=110,cy=100,R=78,out='<svg viewBox="0 0 330 210" width="330" height="210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme circulaire">';
  var ang=-90;
  for(var i=0;i<parts.length;i++){var sweep=parts[i].pct*3.6;var a1=ang*Math.PI/180,a2=(ang+sweep)*Math.PI/180;
    var x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1),x2=cx+R*Math.cos(a2),y2=cy+R*Math.sin(a2);
    var large=sweep>180?1:0;
    var fill=i%2?FIG_SHADE:"#ffffff";
    out+='<path d="M '+cx+' '+cy+' L '+fmt(x1,1)+' '+fmt(y1,1)+' A '+R+' '+R+' 0 '+large+' 1 '+fmt(x2,1)+' '+fmt(y2,1)+' Z" fill="'+fill+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>'; /* FMT-GEOM */
    var mid=(ang+sweep/2)*Math.PI/180;
    out+=_txt(cx+(R-24)*Math.cos(mid),cy+(R-24)*Math.sin(mid),parts[i].pct+" %",12,true);
    out+=_txt(215,52+i*30,parts[i].label+" "+parts[i].pct+" %",12,false,"start");
    ang+=sweep;
  }
  return out+'</svg>';
}
function u7tableSVG(rowHead,colHead,rows){
  var W=330,rowH=26,colW=(W-70)/colHead.length,H=30+rowH*(rows.length+1);
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Tableau des résultats">';
  out+='<rect x="10" y="10" width="'+(W-20)+'" height="'+(H-20)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  out+=_txt(40,23,rowHead,11,true);
  for(var c=0;c<colHead.length;c++){out+=_txt(70+colW*c+colW/2,23,colHead[c],12,true);}
  for(var r=0;r<rows.length;r++){var y=10+rowH*(r+1);
    out+='<line x1="10" y1="'+y+'" x2="'+(W-10)+'" y2="'+y+'" stroke="'+FIG_INK+'" stroke-width="1"/>';
    out+=_txt(40,y+13,rows[r][0],12,true);
    for(var k=1;k<rows[r].length;k++){out+=_txt(70+colW*(k-1)+colW/2,y+13,rows[r][k],11,false);}
  }
  for(var v=0;v<=colHead.length;v++){var x=v===0?70:70+colW*v;out+='<line x1="'+x+'" y1="10" x2="'+x+'" y2="'+(H-10)+'" stroke="'+FIG_INK+'" stroke-width="1"/>';}
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u7-prob-basic
// CONTEXT: u7-line-graph
// CONTEXT: u7-choose-measure
// CONTEXT: u7-missing-value-cr
// CONTEXT: u7-two-event-pct-cr
// CONTEXT: u7-sample-space
// CONTEXT: u7-exp-vs-theor
// CONTEXT: u7-two-events-prob
// CONTEXT: u7-outlier-measure-choice
// CONTEXT: u7-outlier-judge
// CONTEXT: u7-expected-count-cr
// CONTEXT: u7-mean-basic
// CONTEXT: u7-central-problem-cr
// CONTEXT: u7-zero-one
E("u7-mean-basic",7,["11.6"],1,"gen",function(){
  var ctx=pick(["résultats de quiz","longueurs nagées chaque jour","pages lues chaque jour","points marqués à chaque partie","semis germés chaque jour"]);
  var n=pick([5,5,6]);var vals=[];for(var i=0;i<n;i++)vals.push(ri(2,14));
  var m=u7mean(vals);var ms=fmtD(m);
  var cand=u7numOpts(m,[fmtD(m+1),fmtD(m-1),fmtD(u7median(vals)),fmtD(m+2),fmtD(Math.max.apply(null,vals))]).map(function(v){return String(v);});
  var seen={};var ds=[];cand.forEach(function(v){if(v!==ms&&!seen[v]){seen[v]=1;ds.push({t:v,fb:"Cette valeur n'est pas égale au total divisé par "+n+". Additionne d'abord toutes les valeurs, puis divise par le nombre de valeurs."});}});
  while(ds.length<3){var v=fmtD(m+ds.length+2);if(v!==ms&&!seen[v]){seen[v]=1;ds.push({t:v,fb:"Additionne d'abord toutes les valeurs, puis divise par "+n+"."});}}
  ds=precPair(ms,ds);
  var q=mcq("Un élève a ces "+ctx+" : "+vals.join(", ")+". Quelle est la moyenne ?",
    {t:ms,fb:"Oui : le total est "+fmtD(u7mean(vals)*n)+", et "+fmtD(u7mean(vals)*n)+" divisé par "+n+" donne "+ms+"."},ds.slice(0,3),
    "Additionne les valeurs, puis divise par le nombre de valeurs. \\[ \\begin{aligned} \\text{total} &= "+vals.join(" + ")+" = "+fmtD(m*n)+" \\\\ \\text{moyenne} &= "+fmtD(m*n)+" \\div "+n+" = "+ms+" \\end{aligned} \\] La moyenne est <b>"+ms+"</b>.",
    {mode:"mean",n:n});
  return q;
},["La moyenne est le total de toutes les valeurs divisé par le nombre de valeurs.","Commence par additionner toutes les valeurs."]);

E("u7-median-mode",7,["11.6"],1,"gen",function(){
  var askMode=Math.random()<0.5;
  var base=ri(3,9);var vals;
  if(askMode){var modeV=ri(2,12);var others=[];while(others.length<4){var v=ri(1,15);if(v!==modeV&&others.indexOf(v)<0)others.push(v);}vals=shuffle([modeV,modeV,modeV].concat(others.slice(0,3)));
    var correct=String(modeV);
    var cand=u7numOpts(modeV,[others[0],others[1],Math.round(u7mean(vals))]).map(String);
    var ds=cand.filter(function(v){return v!==correct;}).slice(0,3).map(function(v){return {t:v,fb:"Compte le nombre de fois où chaque valeur apparaît. Le mode est la valeur qui apparaît le plus souvent."};});
    while(ds.length<3){var v=String(modeV+ds.length+3);ds.push({t:v,fb:"Compte le nombre de fois où chaque valeur apparaît."});}
    return mcq("Ensemble de données : "+vals.join(", ")+". Quel est le mode ?",{t:correct,fb:"Oui : "+modeV+" apparaît trois fois, plus souvent que toute autre valeur."},ds,
      "Compte la fréquence de chaque valeur. La valeur "+modeV+" apparaît 3 fois, plus que toute autre valeur. Le mode est <b>"+modeV+"</b>.",{mode:"mode",shape:"mode"});
  }
  var n=pick([5,7]);vals=[];for(var i=0;i<n;i++)vals.push(ri(1,16));
  var med=u7median(vals);var srt=vals.slice().sort(function(a,b){return a-b;});
  var cand2=u7numOpts(med,[fmtD(u7mean(vals)),srt[0],srt[srt.length-1],med+1]).map(function(v){return String(v);});
  var ds2=cand2.filter(function(v){return v!==fmtD(med);}).slice(0,3).map(function(v){return {t:v,fb:"Mets d'abord les valeurs en ordre. La médiane est la valeur du milieu de la liste ordonnée."};});
  while(ds2.length<3){var w=fmtD(med+ds2.length+2);ds2.push({t:w,fb:"Mets d'abord les valeurs en ordre, puis prends celle du milieu."});}
  ds2=precPair(fmtD(med),ds2);
  return mcq("Ensemble de données : "+vals.join(", ")+". Quelle est la médiane ?",{t:fmtD(med),fb:"Oui : en ordre, la liste est "+srt.join(", ")+", et la valeur du milieu est "+fmtD(med)+"."},ds2,
    "Mets les valeurs en ordre : "+srt.join(", ")+". Avec "+n+" valeurs, la position du milieu contient <b>"+fmtD(med)+"</b>.",{mode:"median",shape:"median"});
},["Mets d'abord les valeurs en ordre pour la médiane; compte les fréquences pour le mode.","Commence par réécrire l'ensemble de données en ordre croissant."]);

E("u7-range-basic",7,["11.7"],1,"gen",function(){
  var ctx=pick(["températures maximales quotidiennes en degrés","hauteurs de plantes en centimètres","temps de course en secondes","nombres d'animaux de compagnie par ménage","buts marqués chaque semaine"]);
  var lo=ri(2,10),hi=lo+ri(4,14);var vals=[lo,hi];var n=ri(4,6);for(var i=0;i<n;i++)vals.push(ri(lo,hi));vals=shuffle(vals);
  var r=hi-lo;
  var cand=u7numOpts(r,[hi,lo,r+2,Math.max(r-2,0),hi+lo]);
  var ds=cand.map(function(v){return {t:String(v),fb:v===hi?"C'est la plus grande valeur seule. L'étendue soustrait la plus petite valeur de la plus grande.":"L'étendue est la plus grande moins la plus petite : "+hi+" moins "+lo+"."};});
  return mcq("Un ensemble de "+ctx+" est : "+vals.join(", ")+". Quelle est l'étendue ?",{t:String(r),fb:"Oui : "+hi+" moins "+lo+" donne "+r+"."},ds,
    "La plus grande valeur est "+hi+" et la plus petite est "+lo+". \\[ \\begin{aligned} \\text{étendue} &= "+hi+" - "+lo+" \\\\ &= "+r+" \\end{aligned} \\] L'étendue est <b>"+r+"</b>.",{mode:"range"});
},["L'étendue mesure la dispersion : la plus grande valeur moins la plus petite valeur.","Commence par trouver la plus grande et la plus petite valeur de l'ensemble."]);

E("u7-prob-basic",7,["12.1","12.2"],1,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var mode=pick(["bag","bag","die","spinner","zero"]);
  if(mode==="zero"){
    var cols=["red","blue","green"];var counts=[ri(2,5),ri(2,5),ri(2,5)];var total=counts[0]+counts[1]+counts[2];
    var absent=pick(["violette","orange","jaune"]);
    var ds=[{t:"1/"+total,fb:"Il n'y a aucune bille "+absent+" dans le sac, donc cet évènement ne peut pas se produire."},{t:""+counts[0]+"/"+total,fb:"C'est la probabilité de piger une bille rouge, une couleur qui est dans le sac. Aucune bille "+absent+" signifie que la probabilité est 0."},{t:"1",fb:"Une probabilité de 1 signifie que l'évènement est certain. Piger une bille "+absent+" est impossible ici, pas certain."}];
    return mcq("Un sac contient "+counts[0]+" billes rouges, "+counts[1]+" billes bleues et "+counts[2]+" billes vertes. On pige une bille au hasard. Quelle est la probabilité de piger une bille "+absent+" ?",
      {t:"0",fb:"Oui : il n'y a aucune bille "+absent+", donc la probabilité est 0."},ds,
      "Il y a 0 bille "+absent+" sur "+total+" au total. \\(P = "+FR(0,total)+" = 0\\). La probabilité est <b>0</b>.",{mode:"zero"});
  }
  if(mode==="die"){
    var target=pick(["un nombre pair","un nombre impair","un nombre supérieur à 4","un nombre inférieur à 3","un 6","un nombre supérieur à 2"]);
    var fav={"un nombre pair":3,"un nombre impair":3,"un nombre supérieur à 4":2,"un nombre inférieur à 3":2,"un 6":1,"un nombre supérieur à 2":4}[target];
    var cs=u7fracStr(fav,6);
    var alts=[u7fracStr(6-fav,6),fav+"/6",u7fracStr(fav+1,6),u7fracStr(fav,6-fav+6)];
    var seen={};seen[_vk(cs)]=1;var ds=[];
    alts.forEach(function(a){if(!seen[_vk(a)]){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Compte d'abord les faces favorables, puis écris les favorables sur 6 et simplifie."});}});
    var extra=2;while(ds.length<3){var a=u7fracStr(extra,6);if(!seen[_vk(a)]){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Compte d'abord les faces favorables, puis écris les favorables sur 6 et simplifie."});}extra++;}
    return mcq("On lance une fois un dé équitable à six faces. Quelle est la probabilité d'obtenir "+target+" ?",
      {t:"\\("+cs+"\\)",fb:"Oui : "+fav+" des 6 faces correspondent, et "+fav+"/6 se simplifie en "+cs+"."},ds.slice(0,3),
      "Il y a "+fav+" faces favorables sur 6. \\(P = "+FR(fav,6)+" = "+cs+"\\). La probabilité est <b>\\("+cs+"\\)</b>.",{mode:"die"});
  }
  if(mode==="spinner"){
    var secs=pick([4,6,8]);var favSecs=ri(1,secs-1);var cs2=u7fracStr(favSecs,secs);
    var seen2={};seen2[_vk(cs2)]=1;var ds2=[];
    [u7fracStr(secs-favSecs,secs),favSecs+"/"+secs,u7fracStr(favSecs+1,secs),u7fracStr(1,secs)].forEach(function(a){if(!seen2[_vk(a)]&&ds2.length<3){seen2[_vk(a)]=1;ds2.push({t:"\\("+a+"\\)",fb:"Utilise le nombre de sections correspondantes sur le nombre total de sections égales, puis simplifie."});}});
    var e2=2;while(ds2.length<3){var a2=u7fracStr(e2,secs);if(!seen2[_vk(a2)]){seen2[_vk(a2)]=1;ds2.push({t:"\\("+a2+"\\)",fb:"Utilise les sections correspondantes sur le total des sections, puis simplifie."});}e2++;}
    return mcq("Une roulette compte "+secs+" sections égales. Exactement "+favSecs+" des sections sont ombrées. Quelle est la probabilité de tomber sur une section ombrée ?",
      {t:"\\("+cs2+"\\)",fb:"Oui : "+favSecs+" des "+secs+" sections sont ombrées, ce qui se simplifie en "+cs2+"."},ds2.slice(0,3),
      "Sections favorables : "+favSecs+". Nombre total de sections : "+secs+". \\(P = "+FR(favSecs,secs)+" = "+cs2+"\\). La probabilité est <b>\\("+cs2+"\\)</b>.",{mode:"spinner"});
  }
  var r=ri(1,6),b=ri(1,6),g=ri(0,5);var total2=r+b+g;var colPick=pick(["rouge","bleue"]);var colPl=colPick==="rouge"?"rouges":"bleues";var fav2=colPick==="rouge"?r:b;
  var cs3=u7fracStr(fav2,total2);var seen3={};seen3[_vk(cs3)]=1;var ds3=[];
  [u7fracStr(total2-fav2,total2),fav2+"/"+total2,u7fracStr(fav2,total2-fav2),u7fracStr(fav2+1,total2)].forEach(function(a){if(!seen3[_vk(a)]&&ds3.length<3){seen3[_vk(a)]=1;ds3.push({t:"\\("+a+"\\)",fb:"Le numérateur compte seulement les billes "+colPl+", et le dénominateur est le nombre total de billes. Simplifie à la fin."});}});
  var e3=1;while(ds3.length<3){var a3=u7fracStr(e3,total2+3);if(!seen3[_vk(a3)]){seen3[_vk(a3)]=1;ds3.push({t:"\\("+a3+"\\)",fb:"Compte les billes "+colPl+" sur le total, puis simplifie."});}e3++;}
  return mcq("Un sac contient "+r+" billes rouges, "+b+" billes bleues"+(g?" et "+g+" billes vertes":"")+". On pige une bille au hasard. Quelle est la probabilité de piger une bille "+colPick+" ?",
    {t:"\\("+cs3+"\\)",fb:"Oui : "+fav2+" des "+total2+" billes sont "+colPl+", ce qui se simplifie en "+cs3+"."},ds3.slice(0,3),
    "Résultats favorables : "+fav2+". Nombre total de résultats : "+total2+". \\(P = "+FR(fav2,total2)+" = "+cs3+"\\). La probabilité est <b>\\("+cs3+"\\)</b>.",{mode:"bag"});
},["La probabilité est le nombre de résultats favorables divisé par le nombre total de résultats possibles.","Commence par compter les résultats favorables et le nombre total de résultats, puis simplifie la fraction."]);

E("u7-bar-graph",7,["11.6","11.9"],1,"gen",function(){
  var sets=[["Marche","Autobus","Vélo","Voiture"],["Hockey","Soccer","Natation","Danse"],["Chats","Chiens","Poissons","Oiseaux"],["Pizza","Pâtes","Salade","Soupe"]];
  var labels=pick(sets);var vals=labels.map(function(){return ri(2,14);});
  var mode=pick(["max","total","diff","read"]);
  var prompt,correct,ds,sol;
  if(mode==="max"){var mi=vals.indexOf(Math.max.apply(null,vals));correct=labels[mi];
    ds=labels.filter(function(l,i){return i!==mi;}).map(function(l){return {t:l,fb:"Compare la hauteur des barres. La barre la plus haute montre la plus grande valeur."};});
    prompt="Le diagramme à barres montre les résultats d'un sondage. Quelle catégorie a le plus grand nombre ?";sol="La barre la plus haute est "+labels[mi]+" avec "+vals[mi]+". La réponse est <b>"+labels[mi]+"</b>.";
  } else if(mode==="total"){var tot=vals.reduce(function(a,b){return a+b;},0);correct=String(tot);
    ds=u7numOpts(tot,[tot+3,tot-2,Math.max.apply(null,vals)]).map(function(v){return {t:String(v),fb:"Additionne la hauteur des quatre barres pour obtenir le total."};});
    prompt="Le diagramme à barres montre les résultats d'un sondage. Combien y a-t-il eu de réponses au total ?";sol="Additionne les valeurs des barres : "+vals.join(" + ")+" = "+tot+". Le total est <b>"+tot+"</b>.";
  } else if(mode==="diff"){var i1=ri(0,3),i2=ri(0,3);if(i2===i1)i2=(i1+1)%4;var d=Math.abs(vals[i1]-vals[i2]);correct=String(d);
    ds=u7numOpts(d,[d+2,Math.max(d-1,0),vals[i1]+vals[i2]]).map(function(v){return {t:String(v),fb:"Lis la hauteur des deux barres, puis soustrais la plus petite de la plus grande."};});
    prompt="Le diagramme à barres montre les résultats d'un sondage. Combien de réponses de plus y a-t-il pour "+labels[i1]+" que pour "+labels[i2]+" ?";sol=labels[i1]+" compte "+vals[i1]+" réponses et "+labels[i2]+" en compte "+vals[i2]+". La différence est \\(|"+vals[i1]+" - "+vals[i2]+"| = "+d+"\\). La réponse est <b>"+d+"</b>.";
  } else {var i3=ri(0,3);correct=String(vals[i3]);
    ds=u7numOpts(vals[i3],[vals[i3]+1,Math.max(vals[i3]-1,0),vals[(i3+1)%4]]).map(function(v){return {t:String(v),fb:"Trouve la barre pour "+labels[i3]+" et lis la valeur à son sommet."};});
    prompt="Le diagramme à barres montre les résultats d'un sondage. Combien de réponses y a-t-il pour "+labels[i3]+" ?";sol="Le haut de la barre pour "+labels[i3]+" est à "+vals[i3]+". La réponse est <b>"+vals[i3]+"</b>.";
  }
  var q=mcq(prompt,{t:correct,fb:"Oui, cette lecture correspond au diagramme à barres."},ds,sol,{mode:mode,shape:(mode)});
  q.figure=u7barSVG(labels,vals,"Réponses");
  return q;
},["Lis la hauteur de chaque barre à partir du haut de la barre avant de calculer.","Commence par noter la valeur de chaque barre montrée."]);

E("u7-line-graph",7,["11.9"],1,"gen",function(){
  var days=["Lundi","Mardi","Mercredi","Jeudi","Vendredi"];var vals=days.map(function(){return ri(6,24);});
  var mode=pick(["warmest","change","read"]);
  var prompt,correct,ds,sol;
  if(mode==="warmest"){var mi=vals.indexOf(Math.max.apply(null,vals));correct=days[mi];
    ds=days.filter(function(d,i){return i!==mi;}).slice(0,3).map(function(d){return {t:d,fb:"Le point le plus haut du diagramme linéaire marque la plus grande température."};});
    prompt="Le diagramme linéaire montre la température maximale quotidienne pendant cinq jours. Quel jour a-t-il fait le plus chaud ?";sol="Le point le plus haut correspond à "+days[mi]+" avec "+vals[mi]+" degrés. La réponse est <b>"+days[mi]+"</b>.";
  } else if(mode==="change"){var i1=ri(0,2),i2=ri(3,4);var d=vals[i2]-vals[i1];correct=String(d);
    ds=u7numOpts(d,[d+2,d-2,-d===d?d+3:-d]).map(function(v){return {t:String(v),fb:"Soustrais la température de départ de la température d'arrivée, en gardant le signe."};});
    if(ds.length<3)ds.push({t:String(d+5),fb:"Soustrais la température de départ de la température d'arrivée, en gardant le signe."});
    prompt="Le diagramme linéaire montre la température maximale quotidienne pendant cinq jours. De combien de degrés la température a-t-elle changé entre "+days[i1]+" et "+days[i2]+" ?";sol="\\[ \\begin{aligned} \\text{changement} &= "+vals[i2]+" - "+vals[i1]+" \\\\ &= "+d+" \\end{aligned} \\] Le changement est <b>"+d+" degrés</b>.";
  } else {var i3=ri(0,4);correct=String(vals[i3]);
    ds=u7numOpts(vals[i3],[vals[i3]+2,Math.max(vals[i3]-2,0),vals[(i3+2)%5]]).map(function(v){return {t:String(v),fb:"Trouve "+days[i3]+" sur l'axe horizontal et lis la valeur du point au-dessus."};});
    prompt="Le diagramme linéaire montre la température maximale quotidienne pendant cinq jours. Quelle était la température "+days[i3]+" ?";sol="Le point au-dessus de "+days[i3]+" est à "+vals[i3]+" degrés. La réponse est <b>"+vals[i3]+" degrés</b>.";
  }
  var q=mcq(prompt,{t:correct,fb:"Oui, cette lecture correspond au diagramme linéaire."},ds,sol,{mode:mode,shape:(mode)});
  q.figure=u7lineSVG(days,vals,"Degrés");
  return q;
},["Chaque point d'un diagramme linéaire donne la valeur pour ce jour.","Commence par lire les deux valeurs dont tu as besoin directement sur le diagramme."]);

E("u7-circle-graph",7,["11.9"],1,"gen",function(){
  var labelSets=[["Autobus","Marche","Vélo"],["Lecture","Jeux","Sport","Musique"],["Pommes","Bananes","Oranges"],["Rouge","Bleu","Vert","Jaune"],["Soccer","Hockey","Danse"],["Thé","Jus","Eau","Lait"]];
  var pctSets=[[50,30,20],[40,30,20,10],[25,50,25],[30,30,25,15],[60,25,15],[45,35,20],[20,20,30,30],[35,45,20]];
  var labels=pick(labelSets);var pcts=pick(pctSets);var guard=0;while(pcts.length!==labels.length&&guard<20){pcts=pick(pctSets);guard++;}
  if(pcts.length!==labels.length){labels=["Autobus","Marche","Vélo","Voiture"];pcts=[40,30,20,10];}
  var total=pick([40,60,80,100,120,160,200]);var idx=ri(0,labels.length-1);var qty=pcts[idx]*total/100;
  var ctx=pick(["se rendent à l'école","choisissent une activité de temps libre","choisissent un fruit préféré","choisissent une couleur préférée","s'inscrivent à un club de sport","choisissent une boisson"]);
  var prompt="Un diagramme circulaire montre comment "+total+" élèves "+ctx+". Combien d'élèves la section "+labels[idx]+" représente-t-elle ?";
  var ds=u7numOpts(qty,[qty+5,Math.max(qty-5,1),pcts[idx]]).map(function(v){return {t:String(v),fb:"Multiplie le pourcentage de cette section par le nombre total d'élèves."};});
  var q=mcq(prompt,{t:String(qty),fb:"Oui : "+pcts[idx]+" % de "+total+" donne "+qty+"."},ds,
    "La section "+labels[idx]+" vaut "+pcts[idx]+" % du total. \\[ \\begin{aligned} \\text{quantité} &= "+fmtD(pcts[idx]/100,2)+" \\times "+total+" \\\\ &= "+qty+" \\end{aligned} \\] La réponse est <b>"+qty+" élèves</b>.",{mode:"circle"});
  q.figure=u7pieSVG(labels.map(function(l,i){return {label:l,pct:pcts[i]};}));
  return q;
},["Une section d'un diagramme circulaire montre un pourcentage du total complet.","Commence par multiplier le pourcentage de la section, écrit sous forme décimale, par le total."]);

E("u7-choose-measure",7,["11.8"],2,"var",varset([
  function(){return mcq("Un magasin de chaussures note les pointures vendues en une journée. Le propriétaire veut savoir quelle pointure stocker le plus. Quelle mesure est la plus appropriée ?",
    {t:"Mode",fb:"Oui : le mode nomme la pointure vendue le plus souvent, exactement ce qu'il faut pour stocker."},
    [{t:"Moyenne",fb:"La pointure moyenne peut tomber entre deux pointures et ne nomme pas la pointure la plus courante."},{t:"Médiane",fb:"La médiane donne la pointure du milieu, pas la pointure vendue le plus souvent."},{t:"Étendue",fb:"L'étendue mesure la dispersion, pas la pointure qui se vend le plus."}],
    "Les décisions de stock dépendent de la pointure la plus fréquente, c'est-à-dire le mode. La réponse est <b>Mode</b>.",{mode:"shoe"});},
  function(){return mcq("Dix employés gagnent des salaires typiques, et le propriétaire gagne beaucoup plus que tous les autres. Quelle mesure rapporte le mieux un salaire typique ?",
    {t:"Médiane",fb:"Oui : la médiane est le salaire du milieu et bouge à peine à cause du seul très gros salaire."},
    [{t:"Moyenne",fb:"La moyenne est tirée vers le haut par le salaire du propriétaire, donc elle surestime un salaire typique."},{t:"Mode",fb:"Les salaires peuvent tous être différents, donc il peut ne pas y avoir de mode à rapporter."},{t:"Étendue",fb:"L'étendue mesure la dispersion, pas une valeur typique."}],
    "Un seul salaire extrême tire la moyenne vers le haut. La valeur du milieu, la médiane, représente mieux un salaire typique. La réponse est <b>Médiane</b>.",{mode:"wage"});},
  function(){return mcq("Un enseignant veut un seul nombre pour le rendement global de la classe à un quiz, afin de comparer le total des points obtenus entre deux classes de même taille. Quelle mesure convient le mieux ?",
    {t:"Moyenne",fb:"Oui : la moyenne utilise chaque résultat et reflète le total des points obtenus."},
    [{t:"Mode",fb:"Le mode nomme seulement le résultat le plus courant et ignore le reste."},{t:"Médiane",fb:"La médiane utilise seulement le résultat du milieu et ignore la hauteur des autres."},{t:"Étendue",fb:"L'étendue mesure la dispersion, pas le rendement global."}],
    "Comparer des totaux entre des groupes de même taille demande la moyenne, qui utilise chaque valeur. La réponse est <b>Moyenne</b>.",{mode:"quiz"});},
  function(){return mcq("Un sondage demande aux élèves leur mets préféré au dîner. Quelle mesure peut décrire le choix le plus populaire ?",
    {t:"Mode",fb:"Oui : les mets préférés sont des catégories, et le mode nomme la catégorie la plus choisie."},
    [{t:"Moyenne",fb:"Les catégories n'ont pas de moyenne numérique, donc on ne peut pas calculer de moyenne."},{t:"Médiane",fb:"Les catégories ne peuvent pas être mises en ordre pour donner une valeur du milieu utile ici."},{t:"Étendue",fb:"L'étendue demande des valeurs numériques et mesure la dispersion."}],
    "Les données sont des catégories, donc seul le mode s'applique : il nomme le choix le plus populaire. La réponse est <b>Mode</b>.",{mode:"lunch"});},
  function(){return mcq("Les prix des maisons d'une rue sont pour la plupart semblables, sauf une grande maison qui vaut beaucoup plus. Un rapport veut le prix typique d'une maison. Quelle mesure est la plus appropriée ?",
    {t:"Médiane",fb:"Oui : la médiane se situe parmi les prix typiques et résiste à l'attraction de la grande maison."},
    [{t:"Moyenne",fb:"La grande maison tire la moyenne bien au-dessus du prix typique de la rue."},{t:"Mode",fb:"Les prix se répètent rarement exactement, donc un mode peut ne pas exister."},{t:"Étendue",fb:"L'étendue mesure la dispersion, pas un prix typique."}],
    "La grande maison unique est une valeur aberrante qui fausse la moyenne. La médiane donne le prix typique. La réponse est <b>Médiane</b>.",{mode:"house"});}
]),["Apparie la mesure à la question : la plus fréquente, celle du milieu ou la moyenne globale.","Commence par te demander ce que le rapport doit décrire, et si une valeur est extrême."]);

E("u7-outlier-find",7,["11.10"],1,"gen",function(){
  var base=ri(10,30);var cluster=[];for(var i=0;i<5;i++)cluster.push(base+ri(-3,4));
  var high=Math.random()<0.5;var out=high?base+ri(25,45):Math.max(base-ri(18,26),1);
  var vals=shuffle(cluster.concat([out]));
  var others=cluster.slice().sort(function(a,b){return a-b;});
  var cand=[others[4],others[0],Math.round(u7median(vals))];
  var seen={};seen[String(out)]=1;var ds=[];
  cand.forEach(function(v){if(!seen[String(v)]){seen[String(v)]=1;ds.push({t:String(v),fb:"Cette valeur se trouve dans le groupe principal. Une valeur aberrante est loin du reste des données."});}});
  var k=1;while(ds.length<3){var v=out+k*7;k++;if(seen[String(v)])continue;seen[String(v)]=1;ds.push({t:String(v),fb:"Cette valeur n'est même pas dans l'ensemble de données. Vérifie chaque valeur de la liste par rapport au groupe."});}
  return mcq("Ensemble de données : "+vals.join(", ")+". Quelle valeur est une valeur aberrante ?",
    {t:String(out),fb:"Oui : "+out+" est loin du groupe de valeurs près de "+base+"."},ds,
    "La plupart des valeurs se regroupent près de "+base+", entre "+Math.min.apply(null,cluster)+" et "+Math.max.apply(null,cluster)+". La valeur "+out+" se trouve loin en dehors de ce groupe. La valeur aberrante est <b>"+out+"</b>.",{mode:"find"});
},["Une valeur aberrante est une valeur très éloignée du groupe principal de données.","Commence par imaginer les valeurs sur une droite numérique et cherche un écart."]);

E("u7-missing-value-cr",7,["11.9"],2,"gen",function(){
  var meanT=ri(6,12);var known=[];var s=0;for(var i=0;i<4;i++){var v=ri(3,15);known.push(v);s+=v;}
  var missing=5*meanT-s;var guard=0;
  while((missing<1||missing>20)&&guard<40){known=[];s=0;for(var j=0;j<4;j++){var w=ri(3,15);known.push(w);s+=w;}missing=5*meanT-s;guard++;}
  if(missing<1||missing>20){known=[meanT-2,meanT,meanT+1,meanT+1];s=4*meanT;missing=meanT;}
  return numq("Quatre résultats de quiz sont "+known.join(", ")+". Quel cinquième résultat donne une moyenne d'exactement "+meanT+" ?",
    missing,0,
    "Les cinq résultats doivent totaliser \\(5 \\times "+meanT+" = "+(5*meanT)+"\\). \\[ \\begin{aligned} \\text{total connu} &= "+known.join(" + ")+" = "+s+" \\\\ \\text{cinquième résultat} &= "+(5*meanT)+" - "+s+" = "+missing+" \\end{aligned} \\] Le cinquième résultat est <b>"+missing+"</b>.",
    {mode:"missing",mean:meanT});
},["Travaille à rebours à partir de la moyenne : le total est la moyenne fois le nombre de valeurs.","Commence par multiplier la moyenne visée par 5 pour trouver le total requis."]);

E("u7-median-range-cr",7,["11.6","11.7"],1,"gen",function(){
  var mode=pick(["median6","median5","range"]);
  if(mode==="range"){var lo=ri(3,12),hi=lo+ri(5,16);var vals=[lo,hi];for(var i=0;i<4;i++)vals.push(ri(lo,hi));vals=shuffle(vals);
    return numq("Ensemble de données : "+vals.join(", ")+". Quelle est l'étendue ?",hi-lo,0,
      "La plus grande valeur est "+hi+" et la plus petite est "+lo+". \\[ \\begin{aligned} \\text{étendue} &= "+hi+" - "+lo+" \\\\ &= "+(hi-lo)+" \\end{aligned} \\] L'étendue est <b>"+(hi-lo)+"</b>.",{mode:"range",shape:"range"});
  }
  if(mode==="median5"){var v5=[];for(var a=0;a<5;a++)v5.push(ri(2,18));var s5=v5.slice().sort(function(x,y){return x-y;});var med5=s5[2];
    return numq("Ensemble de données : "+v5.join(", ")+". Quelle est la médiane ?",med5,0,
      "Mets les valeurs en ordre : "+s5.join(", ")+". La valeur du milieu est <b>"+med5+"</b>.",{mode:"median5",shape:"median5"});
  }
  var v6=[];for(var b=0;b<6;b++)v6.push(ri(2,20));var s6=v6.slice().sort(function(x,y){return x-y;});var med6=(s6[2]+s6[3])/2;
  return numq("Ensemble de données : "+v6.join(", ")+". Quelle est la médiane ?",med6,0.01,
    "Mets les valeurs en ordre : "+s6.join(", ")+". Avec six valeurs, fais la moyenne des deux valeurs du milieu. \\[ \\begin{aligned} \\text{médiane} &= \\frac{"+s6[2]+" + "+s6[3]+"}{2} \\\\ &= "+fmtD(med6)+" \\end{aligned} \\] La médiane est <b>"+fmtD(med6)+"</b>.",{mode:"median6",shape:"median6"});
},["Mets les valeurs en ordre avant de trouver une médiane; l'étendue ne demande que les deux extrêmes.","Commence par réécrire l'ensemble de données en ordre croissant."]);

E("u7-two-event-pct-cr",7,["12.4","12.5","12.7"],1,"gen",function(){
  var fam=pick(["coinspin","coinspin","coindie","twocoin","spindie","twospin","dicesum"]);
  var fav,total,desc;
  var opener=pick(["À une table de jeux","Dans une activité en classe","Pendant un jeu de société","À la foire de l'école","Dans une leçon de probabilité"]);
  if(fam==="coinspin"){var s1=pick([3,4,5,6,8]);var k=ri(1,s1);var face=pick(["face","pile"]);fav=1;total=2*s1;desc="on lance une pièce et on fait tourner une roulette à "+s1+" sections, et le résultat est "+face+" et la section "+k;}
  else if(fam==="coindie"){var tg=pick([["face et un nombre pair",3],["pile et un nombre impair",3],["face et un nombre supérieur à 4",2],["pile et un nombre inférieur à 3",2],["face et un 5",1],["pile et un 2",1]]);fav=tg[1];total=12;desc="on lance une pièce et on lance un dé, et le résultat est "+tg[0];}
  else if(fam==="twocoin"){var tg2=pick([["deux faces",1],["deux piles",1],["exactement une face",2],["au moins une face",3]]);fav=tg2[1];total=4;desc="on lance deux pièces, et le résultat est "+tg2[0];}
  else if(fam==="spindie"){var s2=pick([3,4,5,6]);var k2=ri(1,s2);var j=ri(1,6);fav=1;total=6*s2;desc="on fait tourner une roulette à "+s2+" sections et on lance un dé, et le résultat est la section "+k2+" et un "+j;}
  else if(fam==="twospin"){var s3=pick([3,4,5]);var k3=ri(1,s3);fav=1;total=s3*s3;desc="on fait tourner une roulette à "+s3+" sections deux fois, et le résultat est la section "+k3+" les deux fois";}
  else {var t=ri(2,8);fav=t<=7?t-1:13-t;total=36;desc="on lance deux dés, et le résultat est un total de "+t;}
  var pct=fav/total*100;
  var pctR=Math.round(pct*100)/100; /* 26 novembre 2026 : la solution affiche le pourcentage pré-arrondi, qui correspond à la réponse (correction de qualité des questions distribuées, tirée de l'audit du guide de Math 7; portée de la banque anglaise le même jour). */
  return numq(opener+", "+desc+". Quelle est la probabilité théorique de ce résultat, en pourcentage ?",
    Math.round(pct*100)/100,0.02,
    "L'espace échantillonnal combiné compte "+total+" résultats également probables, et "+fav+" d'entre eux correspondent. \\[ \\begin{aligned} P &= "+FR(fav,total)+" \\\\ &= "+fmtD(pctR,2)+"\\% \\end{aligned} \\] La probabilité est <b>"+fmtD(pctR,2)+" %</b>.",
    {mode:"pct",total:total,fav:fav});
},["Note d'abord la taille de l'espace échantillonnal combiné : multiplie les résultats de chaque évènement.","Commence par compter tous les résultats combinés, puis ceux qui correspondent."]);
E("u7-sample-space",7,["12.3","12.4"],1,"gen",function(){
  var mode=pick(["table","table","count","favcount"]);
  if(mode==="table"){
    var d=pick([3,4,5,6]);var useSpin=Math.random()<0.4;
    var colHead=useSpin?["A","B","C"]:["F","P"];var ncols=colHead.length;
    var rows=[];for(var r=1;r<=d;r++){var row=[String(r)];for(var c=0;c<ncols;c++)row.push(colHead[c]+r);rows.push(row);}
    var total=d*ncols;var ask=pick(["total","dienum","single"]);
    if(ask==="total"){
      var dsT=u7numOpts(total,[total+ncols,total-d,d+ncols]).map(function(v){return {t:String(v),fb:"Multiplie les résultats d'un évènement par les résultats de l'autre, ou compte chaque cellule du tableau."};});
      var qT=mcq("Le tableau montre tous les résultats quand "+(useSpin?"on fait tourner une roulette à trois sections":"on lance une pièce")+" et on lance un dé à "+d+" faces. Combien y a-t-il de résultats dans l'espace échantillonnal ?",
        {t:String(total),fb:"Oui : "+d+" résultats du dé fois "+ncols+" résultats de l'autre évènement donnent "+total+"."},dsT,
        "Multiplie les résultats de chaque évènement : \\("+d+" \\times "+ncols+" = "+total+"\\). L'espace échantillonnal compte <b>"+total+"</b> résultats.",{mode:"table",shape:"table"});
      qT.figure=u7tableSVG("Dé",colHead,rows);return qT;
    }
    if(ask==="dienum"){var target=ri(1,d);
      /* Option A fix (Nov 2026): this ask is worded for the coin, so force the coin table here regardless of the spinner draw; the spinner table stays in play for the total ask only. */
      var chead=["F","P"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
      var dsD=u7numOpts(cnc,[cnc+1,ctot,d]).map(function(v){return {t:String(v),fb:"Trouve la rangée de ce numéro de dé et compte ses cellules, une pour chaque résultat de l'autre évènement."};});
      var qD=mcq("Le tableau montre tous les résultats quand on lance une pièce et un dé à "+d+" faces. Combien de résultats ont le numéro de dé "+target+" ?",
        {t:String(cnc),fb:"Oui : le numéro de dé "+target+" apparaît une fois avec face et une fois avec pile."},dsD,
        "La rangée du numéro de dé "+target+" contient une cellule pour face et une pour pile. La réponse est <b>"+cnc+"</b> résultats.",{mode:"table",shape:"table"});
      qD.figure=u7tableSVG("Dé",chead,crows);return qD;
    }
    var k=ri(1,d);var face=pick(["F","P"]);
    /* Option A fix (Nov 2026): as in the dienum branch above, force the coin table for this coin-worded ask. */
    var chead=["F","P"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
    var dsS=u7numOpts(1,[2,d,ctot]).map(function(v){return {t:String(v),fb:"Une seule combinaison exacte apparaît exactement une fois dans un tableau complet des résultats."};});
    var qS=mcq("Le tableau montre tous les résultats quand on lance une pièce et un dé à "+d+" faces. Combien de résultats sont exactement "+face+k+" (résultat de la pièce "+face+", numéro du dé "+k+") ?",
      {t:"1",fb:"Oui : cette combinaison exacte remplit exactement une cellule du tableau."},dsS,
      "Chaque cellule du tableau est une combinaison exacte, et "+face+k+" remplit une cellule. La réponse est <b>1</b>.",{mode:"table",shape:"table"});
    qS.figure=u7tableSVG("Dé",chead,crows);return qS;
  }
  var devA=[["une pièce",2,"la pièce"],["une roulette à trois sections",3,"la roulette"],["une roulette à quatre sections",4,"la roulette"],["une roulette à cinq sections",5,"la roulette"],["un dé à six faces",6,"le dé"],["un dé à huit faces",8,"le dé"]];
  var devB=[["une pièce",2,"la pièce"],["un dé à quatre faces",4,"le dé"],["une roulette à six sections",6,"la roulette"],["un dé à huit faces",8,"le dé"],["une roulette à trois sections",3,"la roulette"],["un dé à quatre faces",4,"le dé"]];
  var A=pick(devA),B=pick(devB);var guard=0;while(A[1]*B[1]>36&&guard<20){B=pick(devB);guard++;}
  if(A[1]*B[1]>36){B=["un dé à quatre faces",4,"le dé"];}
  var tot=A[1]*B[1];
  if(mode==="favcount"){
    var dsF=u7numOpts(A[1],[B[1],tot,A[1]+B[1]]).map(function(v){return {t:String(v),fb:"Fixe le résultat nommé pour le deuxième évènement; le premier évènement peut encore montrer n'importe lequel de ses résultats."};});
    return mcq("On utilise "+A[0]+" avec "+B[0]+". Dans l'espace échantillonnal combiné, combien de résultats montrent un résultat précisé sur "+B[2]+" (avec n'importe quel résultat sur "+A[2]+") ?",
      {t:String(A[1]),fb:"Oui : le deuxième évènement est fixé, et "+A[2]+" peut montrer n'importe lequel de ses "+A[1]+" résultats."},dsF,
      "Avec le deuxième évènement fixé à un résultat, le premier évènement a encore "+A[1]+" résultats possibles. La réponse est <b>"+A[1]+"</b> résultats.",{mode:"favcount",shape:"favcount"});
  }
  var ds3=u7numOpts(tot,[A[1]+B[1],tot+4,Math.max(tot-2,2),tot*2]).map(function(v){return {t:String(v),fb:"Pour des évènements indépendants, multiplie le nombre de résultats de chaque évènement."};});
  return mcq("On utilise "+A[0]+" avec "+B[0]+". Combien y a-t-il de résultats dans l'espace échantillonnal combiné ?",
    {t:String(tot),fb:"Oui : "+A[1]+" résultats fois "+B[1]+" résultats donnent "+tot+"."},ds3,
    "Les évènements sont indépendants, donc multiplie : \\("+A[1]+" \\times "+B[1]+" = "+tot+"\\). L'espace échantillonnal compte <b>"+tot+"</b> résultats.",{mode:"count",shape:"count"});
},["Pour deux évènements indépendants, multiplie les nombres de résultats pour obtenir la taille de l'espace échantillonnal.","Commence par compter les résultats de chaque évènement séparément."]);

E("u7-exp-vs-theor",7,["12.6"],1,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var trials=pick([20,40,50,100]);var theo=pick([["lancer un dé et obtenir un 6",1,6],["lancer une pièce et obtenir face",1,2],["faire tourner une roulette à quatre sections et tomber sur une section donnée",1,4],["piger une bille rouge dans un sac de 3 billes rouges et 2 billes bleues",3,5]]);
  var expected=theo[1]/theo[2]*trials;var obs=Math.max(1,Math.round(expected+ri(-4,4)));var guard=0;while(obs===expected&&guard<10){obs=Math.max(1,Math.round(expected+ri(-4,4)));guard++;}
  var expP=obs/trials;var mode=pick(["expfrac","compare"]);
  if(mode==="compare"){
    var larger=expP>theo[1]/theo[2]?"La probabilité expérimentale est plus grande":"La probabilité théorique est plus grande";
    var other=larger.indexOf("expérimentale")>=0?"La probabilité théorique est plus grande":"La probabilité expérimentale est plus grande";
    return mcq("En "+trials+" essais consistant à "+theo[0]+", le résultat s'est produit "+obs+" fois. Quel énoncé compare correctement les probabilités ?",
      {t:larger,fb:"Oui : la valeur expérimentale est "+u7fracStr(obs,trials)+" et la valeur théorique est "+u7fracStr(theo[1],theo[2])+", et leur comparaison donne ce résultat."},
      [{t:other,fb:"Compare directement les deux valeurs : l'expérimentale est "+obs+"/"+trials+", la théorique est "+theo[1]+"/"+theo[2]+"."},{t:"Les deux probabilités sont exactement égales",fb:"Les comptes ne correspondent pas exactement à la part théorique, donc les probabilités diffèrent."},{t:"Les deux ne peuvent pas se comparer directement",fb:"Les deux sont des fractions entre 0 et 1, donc on peut les comparer directement."}],
      "Probabilité expérimentale : \\("+FR(obs,trials)+"\\). Probabilité théorique : \\("+FR(theo[1],theo[2])+"\\). En comparant les deux, <b>"+larger.toLowerCase()+"</b>.",{mode:"compare",shape:"compare"});
  }
  var cs=u7fracStr(obs,trials);
  var seen={};seen[_vk(cs)]=1;var ds=[];
  [u7fracStr(theo[1],theo[2]),obs+"/"+trials,u7fracStr(trials-obs,trials)].forEach(function(a){if(!seen[_vk(a)]&&ds.length<3){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"La probabilité expérimentale utilise le nombre observé sur le nombre d'essais, puis se simplifie."});}});
  var e=2;while(ds.length<3){var a2=u7fracStr(e,trials);if(!seen[_vk(a2)]){seen[_vk(a2)]=1;ds.push({t:"\\("+a2+"\\)",fb:"La probabilité expérimentale utilise le nombre observé sur le nombre d'essais, puis se simplifie."});}e++;}
  return mcq("En "+trials+" essais consistant à "+theo[0]+", le résultat s'est produit "+obs+" fois. Quelle est la probabilité expérimentale du résultat ?",
    {t:"\\("+cs+"\\)",fb:"Oui : "+obs+" réussites sur "+trials+" essais se simplifient en "+cs+"."},ds,
    "La probabilité expérimentale est les réussites sur les essais. \\(P = "+FR(obs,trials)+" = "+cs+"\\). La probabilité expérimentale est <b>\\("+cs+"\\)</b>.",{mode:"expfrac",shape:"expfrac"});
},["La probabilité expérimentale vient des résultats : les réussites divisées par les essais.","Commence par écrire le nombre observé sur le nombre total d'essais."]);

E("u7-two-events-prob",7,["12.1","12.5"],2,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var fam=pick(["twocoin","coindie","coindie","spincoin","spindie","twospin","dicesum"]);
  var fav,total,desc,target;
  if(fam==="twocoin"){var tg=pick([["deux faces",1],["deux piles",1],["exactement une face",2],["au moins une face",3],["exactement une pile",2]]);fav=tg[1];total=4;desc="on lance deux pièces";target=tg[0];}
  else if(fam==="coindie"){var tg2=pick([["face et un nombre pair",3],["pile et un nombre impair",3],["face et un nombre supérieur à 4",2],["face et un nombre inférieur à 3",2],["pile et un 6",1],["face et un 1",1],["face et un nombre premier",3]]);fav=tg2[1];total=12;desc="on lance une pièce et on lance un dé";target=tg2[0];}
  else if(fam==="spincoin"){var s1=pick([3,4,6,8]);var k=ri(1,s1);var face=pick(["face","pile"]);fav=1;total=2*s1;desc="on fait tourner une roulette à "+s1+" sections et on lance une pièce";target="la section "+k+" et "+face;}
  else if(fam==="spindie"){var s2=pick([3,4,5,6]);var k2=ri(1,s2);var j=ri(1,6);fav=1;total=6*s2;desc="on fait tourner une roulette à "+s2+" sections et on lance un dé";target="la section "+k2+" et un "+j;}
  else if(fam==="twospin"){var s3=pick([3,4,5,6]);var k3=ri(1,s3);var k4=ri(1,s3);fav=1;total=s3*s3;desc="on fait tourner une roulette à "+s3+" sections deux fois";target="la section "+k3+" puis la section "+k4;}
  else {var t=ri(2,9);fav=t<=7?t-1:13-t;total=36;desc="on lance deux dés";target="un total de "+t;}
  var opener=pick(["Quand ","À une table de jeux, quand ","Dans un jeu en classe, quand ","Pendant un jeu de société, quand "]);
  var cs=u7fracStr(fav,total);
  var seen={};seen[_vk(cs)]=1;var ds=[];
  [u7fracStr(total-fav,total),fav+"/"+total,u7fracStr(fav+1,total),u7fracStr(fav,total+6)].forEach(function(a){if(!seen[_vk(a)]&&ds.length<3){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Compte les résultats combinés correspondants sur l'espace échantillonnal complet, puis simplifie."});}});
  var e=3;while(ds.length<3){var a2=u7fracStr(e,total);if(!seen[_vk(a2)]){seen[_vk(a2)]=1;ds.push({t:"\\("+a2+"\\)",fb:"Compte les résultats combinés correspondants sur l'espace échantillonnal complet, puis simplifie."});}e++;}
  return mcq(opener+desc+", quelle est la probabilité théorique d'obtenir "+target+" ?",
    {t:"\\("+cs+"\\)",fb:"Oui : "+fav+" des "+total+" résultats combinés correspondent, ce qui se simplifie en "+cs+"."},ds,
    "L'espace échantillonnal compte "+total+" résultats également probables et "+fav+" correspondent à la cible. \\(P = "+FR(fav,total)+" = "+cs+"\\). La probabilité est <b>\\("+cs+"\\)</b>.",{mode:"two",fam:fam,shape:(fam)});
},["Construis d'abord l'espace échantillonnal combiné, puis compte les résultats correspondants.","Commence par multiplier les nombres de résultats des deux évènements pour obtenir la taille de l'espace échantillonnal."]);
E("u7-outlier-effect",7,["11.11","11.8"],1,"gen",function(){
    var base=ri(8,15);var vals=[];for(var i=0;i<5;i++)vals.push(base+ri(-2,3));var out=base+ri(30,50);var all=vals.concat([out]);
    return mcq("Ensemble de données : "+shuffle(all).join(", ")+". La valeur "+out+" est une valeur aberrante. Quel énoncé décrit correctement son effet ?",
      {t:"Elle fait beaucoup monter la moyenne, mais change à peine la médiane",fb:"Oui : la moyenne utilise la taille complète de la valeur aberrante, tandis que la médiane ne bouge que légèrement de position."},
      [{t:"Elle fait beaucoup monter la médiane, mais change à peine la moyenne",fb:"La médiane dépend de la position, pas de la taille, donc une seule grande valeur la bouge à peine. La moyenne absorbe la valeur complète."},{t:"Elle change la moyenne et la médiane du même montant",fb:"La moyenne est tirée vers la valeur aberrante; la médiane ne l'est pas, donc les effets diffèrent."},{t:"Elle n'a aucun effet sur l'une ou l'autre mesure",fb:"La moyenne doit monter parce que le total augmente alors que le nombre de valeurs n'augmente que de un."}],
      "La valeur aberrante ajoute un gros montant au total, ce qui tire fortement la moyenne vers le haut. La médiane, basée sur la position, bouge très peu. La réponse est <b>Elle fait beaucoup monter la moyenne, mais change à peine la médiane</b>.",{mode:"effect"});
},["Demande-toi quelle mesure la valeur aberrante peut tirer : la moyenne utilise la taille de chaque valeur.","Commence par vérifier si une valeur est loin du reste des données."]);


E("u7-outlier-measure-choice",7,["11.11","11.8"],2,"gen",function(){
  var base2=ri(20,40);
  return mcq("Les salaires dans un petit commerce sont pour la plupart près de "+fmtD(base2*1000)+" $, mais le propriétaire gagne "+fmtD((base2+120)*1000)+" $. Quelle mesure un rapport devrait-il utiliser pour un salaire typique, et pourquoi ?",
    {t:"La médiane, parce que le salaire du propriétaire tire la moyenne vers le haut",fb:"Oui : la médiane résiste au seul salaire extrême et reste typique."},
    [{t:"La moyenne, parce qu'elle utilise chaque salaire, y compris celui du propriétaire",fb:"Utiliser chaque salaire est justement le problème ici : le salaire extrême éloigne la moyenne du typique."},{t:"Le mode, parce que la plupart des salaires se répètent exactement",fb:"Les salaires se répètent rarement exactement, donc un mode peut ne pas exister."},{t:"L'étendue, parce qu'elle montre le salaire typique",fb:"L'étendue montre la dispersion entre les extrêmes, pas une valeur typique."}],
    "Un seul salaire extrême fausse la moyenne. La médiane reste parmi les salaires typiques. La réponse est <b>La médiane, parce que le salaire du propriétaire tire la moyenne vers le haut</b>.",{mode:"choose"});
},["Demande-toi quelle mesure la valeur aberrante peut tirer : la moyenne utilise la taille de chaque valeur.","Commence par vérifier si une valeur est loin du reste des données."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Each key is the guide's own taught verdict for its case, stated in 11.10's Focus for Learning (error outliers ignored, genuine values included, median preferred when outliers are present), recognized among options that fail on their face. Recognition test.
// LEVELBASIS: u7-outlier-judge=judge whether an outlier is kept, excluded or reported with the median (11.10, 11.12, 11.13)
E("u7-outlier-judge",7,["11.10","11.12","11.13"],2,"var",varset([
  function(){return mcq("Les temps de course d'un coureur, en secondes, sont pour la plupart près de 62, mais un temps est 95 parce que le coureur s'est arrêté pour rattacher son soulier. Un rapport sur le temps typique du coureur devrait :",
    {t:"Laisser de côté le 95, parce qu'il reflète l'arrêt, pas la vitesse du coureur",fb:"Oui : la valeur aberrante vient d'une interruption, donc elle représente mal le rendement typique."},
    [{t:"Garder le 95, parce que chaque valeur enregistrée doit toujours être utilisée",fb:"Les valeurs causées par un problème d'enregistrement ou une interruption peuvent être exclues à juste titre, avec une raison énoncée."},{t:"Garder le 95 et rapporter seulement la moyenne de ses temps de course", fb:"La moyenne avec le 95 inclus surestimerait le plus le temps typique."},{t:"Remplacer le 95 par le temps le plus rapide jamais enregistré par le coureur", fb:"Changer une valeur enregistrée pour un autre nombre invente des données."}],
    "Le temps de 95 secondes a été causé par un arrêt, pas par la vitesse de course, donc il devrait être exclu quand on rapporte le rendement typique. La réponse est <b>Laisser de côté le 95</b>.",{mode:"race"});},
  function(){return mcq("Une classe recueille la taille des 20 élèves. Un élève est beaucoup plus grand que les autres, mais la mesure est exacte. Pour un rapport sur les tailles de la classe, la grande valeur devrait :",
    {t:"Être gardée, parce qu'elle est un membre véritable de la classe",fb:"Oui : une mesure exacte qui appartient au groupe reste dans le rapport, et la médiane peut limiter son attraction."},
    [{t:"Être laissée de côté, parce qu'elle est beaucoup plus grande que les autres",fb:"La taille seule n'est pas une raison de rejeter une valeur exacte qui appartient au groupe."},{t:"Être changée pour correspondre au deuxième élève le plus grand",fb:"Ajuster une mesure exacte invente des données."},{t:"Forcer le rapport à utiliser seulement l'étendue des tailles", fb:"L'étendue met en évidence les extrêmes au lieu de décrire la classe."}],
    "La valeur est exacte et appartient au groupe, donc elle reste. On peut rapporter une médiane pour limiter son effet. La réponse est <b>Être gardée</b>.",{mode:"height"});},
  function(){return mcq("Une station météo enregistre les précipitations quotidiennes. Un jour montre 480 mm à cause d'une erreur de capteur; chaque autre jour montre moins de 30 mm. Pour le rapport mensuel des précipitations, la valeur de 480 mm devrait :",
    {t:"Être laissée de côté, parce que c'est une erreur de mesure",fb:"Oui : une valeur d'erreur ne décrit pas les vraies précipitations et fausserait gravement les totaux."},
    [{t:"Être gardée, parce que les instruments ont toujours raison",fb:"Une valeur très éloignée de ce qui est physiquement cohérent avec le reste signale une erreur à vérifier."},{t:"Être incluse dans la moyenne, puisqu'une valeur seule change peu", fb:"Une seule énorme valeur peut déplacer beaucoup une moyenne, surtout dans un petit ensemble."},{t:"Être remplacée par 30 mm, la deuxième plus grande valeur",fb:"La remplacer par une valeur devinée invente des données; exclure une erreur est la démarche honnête."}],
    "La lecture de 480 mm est une erreur de capteur, donc elle est exclue du rapport. La réponse est <b>Être laissée de côté, parce que c'est une erreur de mesure</b>.",{mode:"rain"});},
  function(){return mcq("Une collecte de fonds totalise les dons de 12 personnes. Onze ont donné de 10 $ à 25 $, et une a donné 500 $. L'organisateur rapporte le don typique. La meilleure approche est :",
    {t:"Rapporter la médiane, et mentionner le don de 500 $ séparément",fb:"Oui : la médiane reflète le don typique, tandis que le gros don est quand même souligné."},
    [{t:"Rapporter la moyenne, puisqu'elle donne le don typique",fb:"La moyenne ici est près de 63 $, un montant qu'aucun donateur typique n'a donné; le 500 $ la tire vers le haut."},{t:"Laisser le don de 500 $ hors de tous les dossiers de l'organisateur", fb:"Le don est de l'argent réel et appartient aux totaux, même si la médiane montre mieux le don typique."},{t:"Rapporter le mode des dons donnés par les douze personnes", fb:"Les dons diffèrent, donc il n'y a probablement pas de mode à rapporter."}],
    "Le don de 500 $ est véritable, donc il reste dans les dossiers, mais la médiane représente mieux un don typique. La réponse est <b>Rapporter la médiane, et mentionner le don de 500 $ séparément</b>.",{mode:"donation"});},
  function(){return mcq("Dans quelle situation une valeur aberrante devrait-elle être gardée dans les données quand on rapporte des résultats ?",
    {t:"Un joueur de basketball marque 41 points dans un match alors qu'il marque habituellement près de 15 points",fb:"Oui : le gros match a vraiment eu lieu et fait partie du dossier du joueur."},
    [{t:"Une balance lit mal une masse et donne 900 kg pour un objet de 9 kg dans toute l'expérience du laboratoire", fb:"Cette valeur est une erreur d'instrument, pas un vrai résultat."},{t:"Un temps est tapé 450 secondes au lieu de 45,0 secondes dans le tableau des résultats de l'équipe", fb:"Cette valeur est une erreur de frappe et devrait être corrigée ou exclue."},{t:"Un capteur de température laissé en plein soleil lit bien au-dessus de la température de l'air",fb:"Cette lecture ne mesure pas ce que l'étude veut mesurer, donc elle devrait être exclue."}],
    "Un rendement remarquable et véritable appartient aux données. Les erreurs d'instruments ou de frappe n'y appartiennent pas. La réponse est <b>Un joueur de basketball marque 41 points dans un match</b>.",{mode:"keep"});}
]),["Décide d'abord si la valeur aberrante est une donnée véritable ou une erreur, puis choisis le traitement.","Commence par te demander ce qui a causé la valeur inhabituelle."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. The missing score is the mean's standard problem form, settled by one taught inverse move; the other modes run the forward routine with one preliminary step (French mode census over 60 deals: missing score 22, combined mean 16, remove outlier 22). Reverse-construction qualification.
// LEVELBASIS: u7-central-problem-cr=find a missing score, a combined mean, or a mean after removing an outlier (11.9, 11.11)
E("u7-central-problem-cr",7,["11.9","11.11"],2,"gen",function(){
  var mode=pick(["remove","combine","target"]);
  if(mode==="remove"){
    var base=ri(6,12);var vals=[];for(var i=0;i<5;i++)vals.push(base+ri(-2,2));var out=base+ri(28,44);var all=shuffle(vals.concat([out]));
    var m5=u7mean(vals);
    return numq("Ensemble de données : "+all.join(", ")+". La plus grande valeur est une valeur aberrante. Quelle est la moyenne des cinq valeurs restantes ?",
      m5,0.01,
      "Retire la valeur aberrante "+out+". Les valeurs restantes totalisent "+fmtD(m5*5)+". \\[ \\begin{aligned} \\text{moyenne} &= "+fmtD(m5*5)+" \\div 5 \\\\ &= "+fmtD(m5)+" \\end{aligned} \\] La moyenne est <b>"+fmtD(m5)+"</b>.",{mode:"remove",shape:"remove"});
  }
  if(mode==="combine"){
    var n1=pick([4,5]),n2=pick([4,5]);var m1=ri(6,11),m2=ri(7,13);var ans=(n1*m1+n2*m2)/(n1+n2);
    return numq("Le groupe A compte "+n1+" élèves avec un résultat moyen de "+m1+". Le groupe B compte "+n2+" élèves avec un résultat moyen de "+m2+". Quel est le résultat moyen de tous les élèves combinés ?",
      ans,0.01,
      "Transforme chaque moyenne en total. \\[ \\begin{aligned} \\text{total} &= "+n1+" \\times "+m1+" + "+n2+" \\times "+m2+" = "+(n1*m1+n2*m2)+" \\\\ \\text{moyenne} &= "+(n1*m1+n2*m2)+" \\div "+(n1+n2)+" = "+fmtD(ans)+" \\end{aligned} \\] La moyenne combinée est <b>"+fmtD(ans)+"</b>.",{mode:"combine",shape:"combine"});
  }
  var cur=[ri(5,9),ri(5,9),ri(5,9),ri(5,9)];var s=cur.reduce(function(a,b){return a+b;},0);var target=ri(72,88);var need=target/10*5-s;var guard=0;
  while((need<1||need>10)&&guard<30){cur=[ri(5,9),ri(5,9),ri(5,9),ri(5,9)];s=cur.reduce(function(a,b){return a+b;},0);need=target/10*5-s;guard++;}
  if(need<1||need>10){cur=[7,7,7,7];s=28;target=76;need=10;}
  return numq("Après quatre tests, les résultats d'un élève sont "+cur.join(", ")+" sur 10. Quel résultat au cinquième test donne une moyenne globale de "+fmtD(target/10,1)+" sur 10 ?",
    need,0.01,
    "Cinq tests avec une moyenne de "+fmtD(target/10,1)+" doivent totaliser \\(5 \\times "+fmtD(target/10,1)+" = "+fmtD(target/2,1)+"\\). \\[ \\begin{aligned} \\text{cinquième résultat} &= "+fmtD(target/2,1)+" - "+s+" \\\\ &= "+fmtD(need,1)+" \\end{aligned} \\] Le cinquième résultat est <b>"+fmtD(need,1)+"</b>.",{mode:"target",shape:"target"});
},["Transforme d'abord les moyennes en totaux; ce sont les totaux qui se combinent et se comparent.","Commence par multiplier chaque moyenne par son nombre de valeurs."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Theoretical probability, then multiply by the trials: the two taught steps of the expected count performance. Indicator-wording ceiling.
// LEVELBASIS: u7-expected-count-cr=predict an expected count from theoretical probability (12.6, 12.7)
E("u7-expected-count-cr",7,["12.6","12.7"],2,"gen",function(){
  var fam=pick(["die","die","coin","bag","spinner","twocoin"]);
  var fav,total,trials,desc;
  if(fam==="die"){var tg=pick([["obtenir un 6",1],["obtenir un 1",1],["obtenir un nombre pair",3],["obtenir un nombre impair",3],["obtenir un nombre supérieur à 4",2],["obtenir un nombre inférieur à 3",2],["obtenir un nombre premier",3]]);fav=tg[1];total=6;trials=6*ri(5,30);desc=tg[0]+" avec un dé équitable";}
  else if(fam==="coin"){fav=1;total=2;trials=2*ri(10,90);desc="obtenir face avec une pièce équitable";}
  else if(fam==="bag"){var r=ri(1,5),o=ri(1,5);fav=r;total=r+o;trials=total*ri(4,25);desc="piger une bille rouge dans un sac contenant "+r+" billes rouges et "+o+" billes bleues, en remettant la bille chaque fois";}
  else if(fam==="spinner"){var s1=pick([4,5,6,8]);var rr=ri(1,s1-1);fav=rr;total=s1;trials=s1*ri(4,25);desc="tomber sur le rouge sur une roulette comptant "+rr+" sections rouges sur "+s1+" sections égales";}
  else {fav=1;total=4;trials=4*ri(5,40);desc="obtenir deux faces quand on lance deux pièces équitables";}
  var expected=fav*trials/total;
  var who=pick(["Un élève","Une classe","Un enseignant","Un club de jeux"]);
  return numq(who+" répète une expérience "+trials+" fois. L'expérience consiste à "+desc+". Environ combien de fois le résultat devrait-il se produire ?",
    expected,0.01,
    "La probabilité théorique est \\("+FR(fav,total)+"\\). Multiplie par le nombre d'essais. \\[ \\begin{aligned} \\text{nombre prévu} &= "+FR(fav,total)+" \\times "+trials+" \\\\ &= "+fmtD(expected)+" \\end{aligned} \\] Le nombre prévu est <b>"+fmtD(expected)+"</b>.",{mode:"expected",fam:fam});
},["Le nombre prévu est la probabilité théorique fois le nombre d'essais.","Commence par écrire la probabilité théorique sous forme de fraction."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 1. Each variant is settled by one recalled definition matched to canonical examples (all four spinner sections yellow; no green marbles in the bag; a coin toss and a die roll do not affect each other): TIMSS knowing, recognition of standard relationships. Level 1 boundary.
// LEVELBASIS: u7-zero-one=match the probability 0, probability 1 and independence definitions to examples (12.2, 12.3)
E("u7-zero-one",7,["12.2","12.3"],1,"var",varset([
  function(){return mcq("Un sac contient seulement des billes rouges et bleues. Quel évènement a une probabilité de 0 ?",
    {t:"Piger une bille verte",fb:"Oui : il n'y a aucune bille verte, donc l'évènement est impossible."},
    [{t:"Piger une bille rouge",fb:"Des billes rouges sont dans le sac, donc cette probabilité est supérieure à 0."},{t:"Piger une bille bleue",fb:"Des billes bleues sont dans le sac, donc cette probabilité est supérieure à 0."},{t:"Piger une bille",fb:"Chaque pige donne une bille, donc cette probabilité est 1, pas 0."}],
    "Aucune bille verte n'est dans le sac, donc en piger une est impossible. La réponse est <b>Piger une bille verte</b>.",{mode:"zero"});},
  function(){return mcq("Quel évènement a une probabilité de 1 ?",
    {t:"Obtenir un nombre inférieur à 7 avec un dé à six faces",fb:"Oui : chaque face du dé est inférieure à 7, donc c'est certain."},
    [{t:"Obtenir un 6 avec un dé à six faces en un seul lancer de dé",fb:"Une seule des six faces est un 6, donc la probabilité est inférieure à 1."},{t:"Obtenir face avec une pièce au premier lancer",fb:"Pile est aussi possible, donc la probabilité est inférieure à 1."},{t:"Piger une carte rouge dans un jeu complet de cartes",fb:"Des cartes noires sont aussi dans le jeu, donc ce n'est pas certain."}],
    "Les six faces sont inférieures à 7, donc l'évènement se produit toujours. La réponse est <b>Obtenir un nombre inférieur à 7</b>.",{mode:"one"});},
  function(){return mcq("Quelle paire d'évènements est indépendante ?",
    {t:"Lancer une pièce et lancer un dé",fb:"Oui : le résultat de la pièce ne peut pas changer le résultat du dé, et le dé ne peut pas changer la pièce."},
    [{t:"Piger deux cartes sans les remettre",fb:"La première pige change ce qui reste, donc la deuxième pige en dépend."},{t:"Choisir un élève et son partenaire",fb:"Le premier choix restreint qui peut être choisi ensuite, donc les évènements sont liés."},{t:"Piger deux billes sans les remettre",fb:"Laisser la première bille dehors change le sac pour la deuxième pige."}],
    "Une pièce et un dé ne s'influencent pas, donc les évènements sont indépendants. La réponse est <b>Lancer une pièce et lancer un dé</b>.",{mode:"indep"});},
  function(){return mcq("Une roulette compte 4 sections égales, toutes de couleur jaune. Quelle est la probabilité de tomber sur le jaune, et de quel type d'évènement s'agit-il ?",
    {t:"Probabilité 1, un évènement certain",fb:"Oui : chaque section est jaune, donc la roulette tombe toujours sur le jaune."},
    [{t:"Probabilité 0, un évènement impossible",fb:"Tomber sur le jaune se produit toujours ici, le contraire d'impossible."},{t:"Probabilité 1/4, pour les 4 sections",fb:"Les 4 sections sont jaunes, donc 4 sections sur 4 correspondent, ce qui donne une probabilité de 1."},{t:"Probabilité 4, pour les 4 sections jaunes",fb:"Les probabilités ne dépassent jamais 1."}],
    "Les 4 sections sur 4 sont jaunes : \\(P = "+FR(4,4)+" = 1\\). La réponse est <b>Probabilité 1, un évènement certain</b>.",{mode:"certain"});},
  function(){return mcq("Quelle paire d'évènements est indépendante ?",
    {t:"Faire tourner une roulette et lancer une pièce",fb:"Oui : aucun des deux résultats ne peut influencer l'autre."},
    [{t:"Piger deux noms d'un chapeau sans remise",fb:"Le premier nom est parti, ce qui change la deuxième pige."},{t:"Lancer un dé, puis doubler les points sur un 6",fb:"Le pointage dépend directement du résultat du dé."},{t:"Choisir un capitaine, puis un cocapitaine",fb:"Le premier choix retire un joueur, ce qui change le deuxième choix."}],
    "La roulette et la pièce ne s'influencent pas, donc les évènements sont indépendants. La réponse est <b>Faire tourner une roulette et lancer une pièce</b>.",{mode:"indep2"});}
]),["Une probabilité de 0 signifie impossible et une probabilité de 1 signifie certain; des évènements indépendants ne peuvent pas s'influencer.","Commence par te demander si l'évènement peut se produire, se produit toujours, ou dépend de l'autre évènement."]);

