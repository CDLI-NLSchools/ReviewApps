// Math 8 (French) Unit 4 Measuring Prisms and Cylinders question bank
// Cut verbatim from the standalone bank source
// (math-8-review-fr/bank-src.js, lines 1392 to 1886).
// CRMARKS: u4-sa-cylinder=3
// CRMARKS: u4-sa-open-tank=3
// CRMARKS: u4-sa-problem-wrap=2
// CRMARKS: u4-sa-rect-prism=3
// CRMARKS: u4-sa-tri-prism=3
// CRMARKS: u4-vol-cylinder-diam=2
// CRMARKS: u4-vol-tri-prism=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u4-net-match=2
// CRMARKS: u4-faces-identify=2
// CRMARKS: u4-sa-from-net=2
// CRMARKS: u4-net-predict=2
// CRMARKS: u4-net-build-parts=2
// CRMARKS: u4-vol-rect-prism=2
// CRMARKS: u4-vol-missing-height=2
// CRMARKS: u4-base-volume-link=2
// CRMARKS: u4-holds-most=2
// CRMARKS: u4-position-volume=3
// CRMARKS: u4-sa-missing-edge=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u4-net-match=a
// BIMODAL: u4-faces-identify=a
// BIMODAL: u4-sa-from-net=a
// BIMODAL: u4-net-predict=a
// BIMODAL: u4-net-build-parts=a
// BIMODAL: u4-vol-rect-prism=a
// BIMODAL: u4-vol-missing-height=a
// BIMODAL: u4-base-volume-link=b
// BIMODAL: u4-holds-most=a
// BIMODAL: u4-position-volume=a
// BIMODAL: u4-sa-missing-edge=a
// Level 2 depth build, December 4, 2026 (remaining pre-midterm units): seven new Level 2 entries, one for each Unit 4 code that was fragile or had no Level 2 carrier (9.7, 9.8, 9.10, 10.1, 10.2, 10.11, 10.12). Full mirrors of the English bank's build of the same date.
// CRMARKS: u4-vol-fill-added=2
// CRMARKS: u4-vol-scale-change=2
// CRMARKS: u4-position-claim=2
// CRMARKS: u4-net-fold-check=2
// CRMARKS: u4-net-opposite-face=2
// CRMARKS: u4-net-draw-dims=2
// CRMARKS: u4-net-missing-dims=2
// BIMODAL: u4-vol-fill-added=a
// BIMODAL: u4-vol-scale-change=a
// BIMODAL: u4-position-claim=b
// BIMODAL: u4-net-fold-check=a
// BIMODAL: u4-net-opposite-face=a
// BIMODAL: u4-net-draw-dims=a
// BIMODAL: u4-net-missing-dims=a
/* TRANSLATOR NOTES
   Chunk: Math 8, Unit 4 (Measuring Prisms and Cylinders), entries u4-*.
   Translated per RULES.md and GLOSSARY.md (grade 8 specifics).

   Judgement calls:
   - Surface area is "aire totale" in grade 8 (not grade 9 "aire de la
     surface"), and the worked-solution abbreviation SA becomes AT.
   - Net is "développement". Right rectangular prism is "prisme droit à
     base rectangulaire", right triangular prism is "prisme droit à base
     triangulaire", right cylinder is "cylindre droit", square-based
     pyramid is "pyramide à base carrée".
   - "Legs" of the triangular ends rendered "cathètes".
   - Tank names rendered "Réservoir A" to "Réservoir D"; personal names
     kept unchanged (Ren, Sofia, Marcus).
   - "Can of paint" rendered "pot de peinture".
   - Formula symbols V, B, h, l, w, r kept unchanged; only SA changed
     to AT, per the grade 8 abbreviation rule.

   FMT-GEOM lines left as fmt(: none. The figure helpers in this chunk
   contain no fmt( calls; every display fmt( in prompts, options and
   worked solutions became fmtD(. There are no fmtF( calls.

   Literal formatted numbers written into static prose:
   - Decimal commas: pi = 3,14 in prompts and worked solutions (the JS
     numeric literal 3.14 in code outside strings is unchanged);
     50,24 ; 301,44 ; 100,48 ; 56,24 in u4-base-volume-link.
   - Thousands: 1 808,64 (no-break space) in u4-base-volume-link.
   - Percent literals: none in this chunk.
   - Dollar literals: none in this chunk.

   Unsure about: nothing blocking.
*/
/* Unit 4: Measuring Prisms and Cylinders */
function u4r1(x){return Math.round(x*10)/10;}
function u4r2(x){return Math.round(x*100)/100;}
function u4d3(val,cands){var out=[];for(var i=0;i<cands.length;i++){var c=cands[i];if(c!==val&&c>0&&out.indexOf(c)<0){out.push(c);}if(out.length===3){break;}}return out;}
function u4boxSVG(l,w,h){
  var s='<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg">';
  s+='<polygon points="70,75 120,37 230,37 180,75" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="180,75 230,37 230,117 180,155" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="70" y="75" width="110" height="80" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="120" y1="37" x2="120" y2="117" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+=_txt(125,172,l+" cm",13,false);
  s+=_txt(56,115,h+" cm",13,false);
  s+=_txt(212,26,w+" cm",13,false);
  return s+"</svg>";
}
function u4triSVG(a,b,c,L){
  var s='<svg viewBox="0 0 310 190" xmlns="http://www.w3.org/2000/svg">';
  s+='<polygon points="150,120 240,120 150,40" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="60,150 150,120 150,40 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="60,150 150,150 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="150" y1="150" x2="150" y2="120" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+='<line x1="240" y1="120" x2="150" y2="150" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+=_txt(105,166,b+" cm",13,false);
  s+=_txt(44,110,a+" cm",13,false);
  s+=_txt(96,84,c+" cm",13,false);
  s+=_txt(198,32,L+" cm",13,false);
  return s+"</svg>";
}
function u4cylSVG(r,h,useD){
  var s='<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">';
  s+='<ellipse cx="150" cy="52" rx="56" ry="16" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<path d="M 94 52 L 94 148 A 56 16 0 0 0 206 148 L 206 52" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(useD){
    s+='<line x1="94" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+=_txt(150,30,(2*r)+" cm",13,false);
  } else {
    s+='<line x1="150" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+=_txt(178,40,r+" cm",13,false);
  }
  s+=_txt(224,104,h+" cm",13,false);
  return s+"</svg>";
}
function u4netSVG(kind,v1,v2,v3){
  var s='<svg viewBox="0 0 300 '+(kind==="rect"?224:190)+'" xmlns="http://www.w3.org/2000/svg">';
  if(kind==="rect"){
    s+='<rect x="110" y="60" width="70" height="46" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="40" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="180" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="14" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="106" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="152" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+=_txt(145,50,v1+" cm",12,false);
    s+=_txt(145,216,v2+" cm",12,false);
    s+=_txt(268,86,v3+" cm",12,false);
  } else if(kind==="tri"){
    s+='<rect x="30" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="96" y="70" width="66" height="44" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="162" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<polygon points="96,70 162,70 129,30" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<polygon points="96,114 162,114 129,154" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+=_txt(129,168,v1+" cm",12,false);
    s+=_txt(246,96,v2+" cm",12,false);
    s+=_txt(178,44,v3+" cm",12,false);
  } else {
    s+='<rect x="80" y="62" width="140" height="56" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<circle cx="150" cy="34" r="26" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<circle cx="150" cy="146" r="26" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<line x1="150" y1="34" x2="176" y2="34" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
    s+=_txt(150,140,"",12,false);
    s+=_txt(238,94,v1+" cm",12,false);
    s+=_txt(196,26,v2+" cm",12,false);
    s+=_txt(150,182,v3+" cm",12,false);
  }
  return s+"</svg>";
}
function u4mini(kind,ox){
  var s="";
  if(kind==="rect"){
    s+='<rect x="'+(ox+28)+'" y="55" width="22" height="18" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+6)+'" y="55" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+50)+'" y="55" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+28)+'" y="37" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+28)+'" y="73" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+28)+'" y="91" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  } else if(kind==="tri"){
    s+='<rect x="'+(ox+4)+'" y="55" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+26)+'" y="55" width="22" height="18" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<rect x="'+(ox+48)+'" y="55" width="22" height="18" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+26)+',55 '+(ox+48)+',55 '+(ox+37)+',38" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+26)+',73 '+(ox+48)+',73 '+(ox+37)+',90" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  } else if(kind==="cyl"){
    s+='<rect x="'+(ox+16)+'" y="50" width="44" height="28" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<circle cx="'+(ox+38)+'" cy="37" r="11" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<circle cx="'+(ox+38)+'" cy="91" r="11" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  } else {
    s+='<rect x="'+(ox+27)+'" y="52" width="24" height="24" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+27)+',52 '+(ox+51)+',52 '+(ox+39)+',34" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+27)+',76 '+(ox+51)+',76 '+(ox+39)+',94" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+27)+',52 '+(ox+27)+',76 '+(ox+10)+',64" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    s+='<polygon points="'+(ox+51)+',52 '+(ox+51)+',76 '+(ox+68)+',64" fill="none" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
  }
  return s;
}

E("u4-net-match", 4, ["10.1"], 1, "gen", function(){
  var kind=pick(["rect","tri","cyl"]);
  var v1=ri(3,14), v2=ri(3,14), v3=ri(3,14);
  var names={rect:"Prisme droit à base rectangulaire", tri:"Prisme droit à base triangulaire", cyl:"Cylindre droit"};
  var others=["Prisme droit à base rectangulaire","Prisme droit à base triangulaire","Cylindre droit","Pyramide à base carrée"].filter(function(n){return n!==names[kind];});
  var opts=others.map(function(n){return {t:n, fb:"Compte les formes dans le développement et imagine le pliage : cet objet a un ensemble de faces différent."};});
  var q=mcq("Le schéma montre un développement à plat. Quel objet à trois dimensions ce développement forme-t-il une fois plié ?",
    {t:names[kind], fb:"Oui : les formes du développement sont exactement les faces de cet objet."}, opts,
    "Imagine chaque rabat qui se plie autour de la pièce centrale ombrée. Les formes plates deviennent les faces du solide, et ce développement forme un <b>"+names[kind].toLowerCase()+"</b>.",
    {mode:kind, v1:v1, v2:v2, v3:v3});
  q.figure=u4netSVG(kind,v1,v2,v3);
  return q;
}, ["Compte chaque forme dans le développement et pense aux faces dont l'objet fini a besoin.", "Commence par la pièce centrale ombrée et imagine chaque rabat qui se plie autour d'elle."]);

E("u4-faces-identify", 4, ["10.3"], 1, "gen", function(){
  var kind=pick(["rect","tri","cyl"]);
  var a=ri(3,12), b=ri(3,12), c=ri(4,15), L=ri(5,16);
  var prompt, correct, cands, sol, fig;
  if(kind==="rect"){
    prompt="Un prisme droit à base rectangulaire a une longueur de "+a+" cm, une largeur de "+b+" cm et une hauteur de "+c+" cm. Combien de faces a-t-il en tout ?";
    correct=6; cands=[5,4,8,12,3];
    sol="Un prisme rectangulaire a un devant et un dos, un côté gauche et un côté droit, et un dessus et un dessous : \\[ 2+2+2 = 6 \\] Il a <b>6 faces</b>.";
    fig=u4boxSVG(a,b,c);
  } else if(kind==="tri"){
    prompt="Un prisme droit à base triangulaire mesure "+L+" cm de long, et chaque extrémité triangulaire a des côtés de "+a+" cm, "+b+" cm et "+c+" cm. Combien de faces a-t-il en tout ?";
    correct=5; cands=[6,4,7,9,3];
    sol="Un prisme triangulaire a 2 extrémités triangulaires et 3 côtés rectangulaires : \\[ 2+3 = 5 \\] Il a <b>5 faces</b>.";
    fig=u4triSVG(a,b,c,L);
  } else {
    prompt="Un cylindre droit a un rayon de "+a+" cm et une hauteur de "+L+" cm. Combien de faces planes a-t-il ?";
    correct=2; cands=[1,3,0,4,5];
    sol="Un cylindre a un cercle plat en haut et un cercle plat en bas. Le côté est courbé, donc ce n'est pas une face plane. Il a <b>2 faces planes</b>.";
    fig=u4cylSVG(a,L,false);
  }
  var ds=u4d3(correct,cands);
  var opts=ds.map(function(d){return {t:String(d), fb:"Recompte, une sorte de face à la fois : les extrémités, puis les côtés, puis le dessus et le dessous."};});
  var q=mcq(prompt, {t:String(correct), fb:"Oui : ce compte couvre chaque face du solide exactement une fois."}, opts, sol, {mode:kind, a:a, b:b, L:L});
  q.figure=fig;
  return q;
}, ["Dresse d'abord la liste des faces par sorte : extrémités, côtés, dessus et dessous.", "Compte les faces d'une sorte, puis additionne les comptes des autres sortes."]);

E("u4-vol-base-times-height", 4, ["9.7"], 1, "gen", function(){
  var B=ri(8,60), h=ri(3,15);
  var obj=pick(["prisme droit","prisme droit à base triangulaire","prisme droit à base rectangulaire"]);
  var q=numq("Un "+obj+" a une base d'aire "+B+" cm\\(^{2}\\) et une hauteur de "+h+" cm. Trouve son volume, en centimètres cubes.", B*h, 0.01,
    "Le volume d'un prisme droit est l'aire de la base multipliée par la hauteur : \\[ \\begin{aligned} V &= B \\times h \\\\ &= "+B+" \\times "+h+" \\\\ &= "+(B*h)+" \\end{aligned} \\] Le volume est <b>"+(B*h)+" cm\\(^{3}\\)</b>.",
    {mode:"base-height", B:B, h:h}); q.figure=m8PrismBaseSVG(obj==="prisme droit \u00E0 base triangulaire"?"tri":(obj==="prisme droit \u00E0 base rectangulaire"?"rect":"generic"), B+" cm\u00B2", h+" cm"); return q;
}, ["Pour tout prisme droit, le volume est l'aire de la base multipliée par la hauteur.", "Multiplie l'aire de la base donnée par la hauteur donnée."]);

E("u4-sa-from-net", 4, ["9.3"], 1, "gen", function(){
  var l=ri(3,11), w=ri(3,11), h=ri(2,9);
  var top=l*w, front=l*h, side=w*h;
  var sa=2*(top+front+side);
  var once=top+front+side;
  var ds=u4d3(sa,[once,2*top+front+side,top+2*front+2*side,sa+top,4*(top+front+side)]);
  var opts=ds.map(function(d){
    var fb=(d===once)?"Cela additionne chaque face différente une seule fois : chaque face d'un prisme a une face correspondante en face d'elle.":"Ce total compte une face deux fois de trop ou en oublie une : chacune des trois aires de faces doit apparaître exactement deux fois.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("Un développement d'un prisme droit à base rectangulaire a trois aires de faces différentes : "+top+" cm\\(^{2}\\) pour le dessus, "+front+" cm\\(^{2}\\) pour le devant et "+side+" cm\\(^{2}\\) pour le côté. Quelle est l'aire totale du prisme, en centimètres carrés ?",
    {t:String(sa), fb:"Oui : chaque aire de face apparaît deux fois, une fois pour chaque côté du prisme."}, opts,
    "L'aire totale est l'aire totale des faces à deux dimensions du développement. Chaque face différente a une face identique en face d'elle : \\[ \\begin{aligned} AT &= 2("+top+"+"+front+"+"+side+") \\\\ &= 2("+once+") \\\\ &= "+sa+" \\end{aligned} \\] L'aire totale est <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"net-areas", l:l, w:w, h:h}); q.figure=m8NetAreaSVG(top,front,side); return q;
}, ["L'aire totale est la somme des aires de toutes les faces planes du développement.", "Additionne les trois aires de faces différentes, puis double le total parce que chaque face a une face correspondante."]);

E("u4-net-choose", 4, ["10.11"], 2, "gen", function(){
  var target=pick(["rect","tri","cyl"]);
  var names={rect:"prisme droit à base rectangulaire", tri:"prisme droit à base triangulaire", cyl:"cylindre droit"};
  var kinds=[target].concat(["rect","tri","cyl","pyr"].filter(function(k){return k!==target;})).slice(0,4);
  kinds=shuffle(kinds);
  var letter="ABCD"[kinds.indexOf(target)];
  var svg='<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">';
  for(var i=0;i<4;i++){ svg+=u4mini(kinds[i],i*80); svg+=_txt(i*80+39,132,"ABCD"[i],14,true); }
  svg+="</svg>";
  var opts=["A","B","C","D"].filter(function(x){return x!==letter;}).map(function(x){
    return {t:"Développement "+x, fb:"Imagine ce développement qui se plie : ses formes forment un objet différent de celui qui est nommé."};
  });
  var q=mcq("Quatre développements sont montrés, étiquetés A, B, C et D. Quel développement forme un "+names[target]+" une fois plié ?",
    {t:"Développement "+letter, fb:"Oui : ses formes plates sont exactement les faces d'un "+names[target]+"."}, opts,
    "Fais correspondre les formes plates aux faces d'un "+names[target]+". Un seul développement a les bonnes formes dans un arrangement qui se plie ensemble, et c'est le <b>développement "+letter+"</b>.",
    {mode:target, letter:letter});
  q.figure=svg;
  return q;
}, ["Dresse la liste des faces dont l'objet nommé a besoin, puis vérifie chaque développement pour ces formes.", "Un cylindre a besoin de cercles, un prisme triangulaire a besoin de triangles, et un prisme rectangulaire a besoin seulement de rectangles."]);

E("u4-net-predict", 4, ["10.2","10.1"], 1, "var", varset([
  function(){
    var q=mcq("Un développement plat est formé de 2 triangles et de 3 rectangles joints bord à bord. Quel objet peut-on former en pliant ce développement ?",
      {t:"Prisme droit à base triangulaire", fb:"Oui : les triangles deviennent les extrémités et les rectangles s'enroulent autour pour former les côtés."},
      [{t:"Cylindre droit", fb:"Un développement de cylindre a besoin de cercles pour ses extrémités : ce développement n'en a aucun."},
       {t:"Prisme droit à base rectangulaire", fb:"Un prisme rectangulaire a seulement des faces rectangulaires : les 2 triangles l'excluent."},
       {t:"Pyramide à base carrée", fb:"Une pyramide a une base et des côtés triangulaires qui se rejoignent en un point : ces rectangles forment des côtés à la place."}],
      "Les 2 triangles deviennent les deux extrémités, et les 3 rectangles se plient autour pour les joindre. L'objet est un <b>prisme droit à base triangulaire</b>.",
      {mode:"static-tri-net"}); q.figure=m8NetPlainSVG("tri",null); return q;
  },
  function(){
    var q=mcq("Un développement plat est formé d'un long rectangle avec un cercle joint à un long bord et un cercle correspondant joint à l'autre long bord. Quel objet peut-on former en pliant et en roulant ce développement ?",
      {t:"Cylindre droit", fb:"Oui : le rectangle s'enroule pour former le côté courbé et les cercles ferment les extrémités."},
      [{t:"Prisme droit à base triangulaire", fb:"Un prisme triangulaire a besoin d'extrémités triangulaires : ce développement a des cercles à la place."},
       {t:"Prisme droit à base rectangulaire", fb:"Un prisme rectangulaire est formé seulement de rectangles : les cercles l'excluent."},
       {t:"Pyramide à base carrée", fb:"Une pyramide a des côtés triangulaires qui se rejoignent en un point : rien ici ne se plie en un point."}],
      "Le long rectangle s'enroule pour former un côté courbé, et les deux cercles deviennent le dessus et le dessous. L'objet est un <b>cylindre droit</b>.",
      {mode:"static-cyl-net"}); q.figure=m8NetPlainSVG("cyl",null); return q;
  },
  function(){
    var q=mcq("Un développement plat est formé de 6 rectangles disposés en forme de croix, qui forment 3 paires correspondantes. Quel objet peut-on former en pliant ce développement ?",
      {t:"Prisme droit à base rectangulaire", fb:"Oui : les 3 paires deviennent le devant et le dos, les côtés, et le dessus et le dessous."},
      [{t:"Cylindre droit", fb:"Un développement de cylindre a besoin de cercles pour ses extrémités : ce développement n'en a aucun."},
       {t:"Prisme droit à base triangulaire", fb:"Un prisme triangulaire a besoin de 2 faces triangulaires : chaque pièce ici est un rectangle."},
       {t:"Pyramide à base carrée", fb:"Une pyramide a besoin de faces triangulaires qui se rejoignent en un point : ces rectangles se plient en forme de boîte."}],
      "Six rectangles en 3 paires correspondantes se plient pour former les faces opposées d'une forme de boîte. L'objet est un <b>prisme droit à base rectangulaire</b>.",
      {mode:"static-rect-net"}); q.figure=m8NetPlainSVG("rect",null); return q;
  }
]), ["Trie d'abord les formes plates : les triangles, les rectangles et les cercles pointent chacun vers un solide différent.", "Fais correspondre les formes des extrémités du développement aux extrémités de l'objet qu'il formera."]);

E("u4-net-build-parts", 4, ["10.12"], 1, "gen", function(){
  var mode=pick(["tri","cyl","rect","incomplete-tri","incomplete-cyl"]);
  if(mode==="tri"){
    var Lt=ri(5,18), at=ri(3,12), bt=ri(3,12);
    var q=mcq("Ren découpe des pièces plates pour construire un prisme droit à base triangulaire à partir d'un développement. Le prisme mesure "+Lt+" cm de long et ses extrémités triangulaires ont des cathètes de "+at+" cm et de "+bt+" cm. De quel ensemble de pièces le développement a-t-il besoin ?",
      {t:"2 triangles et 3 rectangles", fb:"Oui : des triangles pour les deux extrémités et des rectangles pour les trois côtés."},
      [{t:"2 triangles et 4 rectangles", fb:"C'est un rectangle de trop : un prisme triangulaire a seulement 3 côtés rectangulaires."},
       {t:"3 triangles et 2 rectangles", fb:"Les comptes sont inversés : ce prisme a 2 extrémités et 3 côtés."},
       {t:"2 cercles et 3 rectangles", fb:"Les cercles appartiennent au développement d'un cylindre : ce prisme a des extrémités triangulaires."}],
      "Un prisme droit à base triangulaire a 2 extrémités triangulaires et 3 côtés rectangulaires, donc son développement a besoin de <b>2 triangles et 3 rectangles</b>.",
      {mode:"tri-parts"}); q.figure=m8TriPrismLabSVG(at+" cm",bt+" cm",Lt+" cm"); return q;
  }
  if(mode==="cyl"){
    var rc=ri(2,10), hc=ri(4,16);
    var q=mcq("Sofia découpe des pièces plates pour construire un cylindre droit à partir d'un développement. Le cylindre a un rayon de "+rc+" cm et une hauteur de "+hc+" cm. De quel ensemble de pièces le développement a-t-il besoin ?",
      {t:"2 cercles et 1 rectangle", fb:"Oui : le rectangle s'enroule pour former le côté courbé et les cercles ferment les extrémités."},
      [{t:"2 cercles et 2 rectangles", fb:"Un seul rectangle suffit pour le côté courbé : un deuxième n'a nulle part où se plier."},
       {t:"1 cercle et 1 rectangle", fb:"Un cylindre a deux extrémités rondes, le dessus et le dessous : un seul cercle laisse une extrémité ouverte."},
       {t:"2 triangles et 1 rectangle", fb:"Les triangles appartiennent au développement d'un prisme : un cylindre a des extrémités rondes à la place."}],
      "Un cylindre droit a 2 extrémités circulaires et 1 côté courbé qui se déroule en un rectangle, donc son développement a besoin de <b>2 cercles et 1 rectangle</b>.",
      {mode:"cyl-parts"}); q.figure=u4cylSVG(rc,hc,false); return q;
  }
  if(mode==="rect"){
    var lr=ri(4,15), wr=ri(3,12), hr=ri(2,10);
    var q=mcq("Marcus découpe des pièces plates pour construire un prisme droit à base rectangulaire à partir d'un développement. Le prisme mesure "+lr+" cm de long, "+wr+" cm de large et "+hr+" cm de haut. De quel ensemble de pièces le développement a-t-il besoin ?",
      {t:"6 rectangles en 3 paires correspondantes", fb:"Oui : chaque paire forme deux faces opposées du prisme."},
      [{t:"6 rectangles tous de la même taille", fb:"Six rectangles égaux formeraient un cube : un prisme rectangulaire général a 3 paires différentes."},
       {t:"4 rectangles et 2 carrés de la même taille", fb:"Cet ensemble fonctionne seulement pour un prisme spécial : le développement complet est 6 rectangles en paires."},
       {t:"5 rectangles et 1 triangle", fb:"Un prisme rectangulaire n'a aucune face triangulaire."}],
      "Un prisme droit à base rectangulaire a 6 faces, et les faces opposées correspondent, donc son développement a besoin de <b>6 rectangles en 3 paires correspondantes</b>.",
      {mode:"rect-parts"}); q.figure=u4boxSVG(lr,wr,hr); return q;
  }
  if(mode==="incomplete-tri"){
    var L=ri(5,14);
    var q=mcq("Un développement inachevé pour un prisme droit à base triangulaire, de "+L+" cm de long, montre les 3 rectangles en rangée mais rien d'autre. Quelles pièces doit-on ajouter pour compléter le développement ?",
      {t:"2 triangles correspondants, un de chaque côté de la rangée", fb:"Oui : les deux extrémités triangulaires sont les seules faces qui manquent encore."},
      [{t:"2 rectangles correspondants, un de chaque côté de la rangée", fb:"Des rectangles ajouteraient des côtés supplémentaires : les faces manquantes sont les deux extrémités."},
       {t:"1 triangle au milieu de la rangée", fb:"Un seul triangle forme une seule extrémité : le prisme a besoin d'une extrémité de chaque côté."},
       {t:"2 cercles correspondants, un de chaque côté de la rangée", fb:"Les cercles sont les extrémités d'un cylindre : ce prisme a des extrémités triangulaires."}],
      "Les 3 rectangles forment les côtés, donc il manque seulement les 2 extrémités. Les pièces à ajouter sont <b>2 triangles correspondants, un de chaque côté de la rangée</b>.",
      {mode:"incomplete-tri", L:L}); q.figure=m8NetPlainSVG("inctri",null); return q;
  }
  var r=ri(3,9);
  var q=mcq("Un développement inachevé pour un cylindre droit montre le long rectangle et un cercle de rayon "+r+" cm. Quelle pièce doit-on ajouter pour compléter le développement ?",
    {t:"Un deuxième cercle de rayon "+r+" cm", fb:"Oui : la deuxième extrémité doit correspondre exactement au premier cercle."},
    [{t:"Un deuxième cercle de rayon "+(2*r)+" cm", fb:"Ce cercle est trop grand : les deux extrémités d'un cylindre ont la même taille."},
     {t:"Un carré de côté "+r+" cm", fb:"Un carré ne peut pas fermer une extrémité ronde : la face manquante est un cercle."},
     {t:"Un deuxième rectangle de la même taille que le premier", fb:"Le côté courbé est déjà complet : la pièce manquante est l'autre extrémité."}],
    "Un cylindre a deux extrémités circulaires correspondantes, et il en manque encore une. La pièce à ajouter est <b>un deuxième cercle de rayon "+r+" cm</b>.",
    {mode:"incomplete-cyl", r:r}); q.figure=m8NetPlainSVG("inccyl",r+" cm"); return q;
}, ["Compte les faces de l'objet fini, puis fais correspondre les pièces plates à ces faces.", "Nomme d'abord les extrémités de l'objet, puis compte les côtés qui les joignent."]);

E("u4-sa-rect-prism", 4, ["9.4"], 2, "gen", function(){
  var l=ri(3,14), w=ri(3,12), h=ri(2,10);
  var sa=2*(l*w+l*h+w*h);
  var q=numq("Trouve l'aire totale du prisme droit à base rectangulaire montré, en centimètres carrés.", sa, 0.01,
    "Travaille face par face. Le devant et le dos mesurent "+l+" sur "+h+", d'aire "+fmtD(l*h)+" chacun ; les côtés mesurent "+w+" sur "+h+", d'aire "+fmtD(w*h)+" chacun ; et le dessus et le dessous mesurent "+l+" sur "+w+", d'aire "+fmtD(l*w)+" chacun. Double l'aire de chaque face pour sa paire et additionne : \\[ \\begin{aligned} AT &= 2("+fmtD(l*w)+") + 2("+fmtD(l*h)+") + 2("+fmtD(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] L'aire totale est <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"rect-sa", l:l, w:w, h:h});
  q.figure=u4boxSVG(l,w,h);
  return q;
}, ["Imagine le développement : trois faces différentes, chacune avec une face correspondante.", "Trouve l'aire du dessus, du devant et d'un côté, additionne-les, puis double."]);

E("u4-sa-tri-prism", 4, ["9.4"], 2, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var sa=a*b+(a+b+c)*L;
  var q=numq("Trouve l'aire totale du prisme droit à base triangulaire montré, en centimètres carrés.", sa, 0.01,
    "Deux extrémités triangulaires plus trois rectangles le long de la longueur. Chaque extrémité triangulaire a une aire de "+fmtD(a*b/2)+", et les trois rectangles ont des aires de "+fmtD(a*L)+", "+fmtD(b*L)+" et "+fmtD(c*L)+" : \\[ \\begin{aligned} AT &= 2("+fmtD(a*b/2)+") + "+fmtD(a*L)+" + "+fmtD(b*L)+" + "+fmtD(c*L)+" \\\\ &= "+sa+" \\end{aligned} \\] L'aire totale est <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"tri-sa", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Divise la surface en deux extrémités triangulaires et trois rectangles.", "Trouve d'abord les extrémités, puis calcule chacun des trois rectangles le long de la longueur et additionne-les."]);

E("u4-sa-cylinder", 4, ["9.6"], 2, "gen", function(){
  var r=ri(2,9), h=ri(3,14);
  var sa=u4r1(2*3.14*r*(r+h));
  var q=numq("Trouve l'aire totale du cylindre droit montré. Utilise \\(\\pi = 3,14\\) et donne ta réponse en centimètres carrés, avec une décimale.", sa, 0.6,
    "Deux cercles plus le côté courbé, qui se déroule en un rectangle. Chaque cercle a une aire de \\(3,14 \\times "+r+" \\times "+r+" = "+fmtD(u4r2(3.14*r*r))+"\\). Le rectangle a pour longueur la circonférence, \\(2 \\times 3,14 \\times "+r+" = "+fmtD(u4r2(2*3.14*r))+"\\), et pour largeur "+h+", donc son aire est \\("+fmtD(u4r2(2*3.14*r))+" \\times "+h+" = "+fmtD(u4r2(2*3.14*r*h))+"\\). Additionne les parties : \\[ \\begin{aligned} AT &= 2("+fmtD(u4r2(3.14*r*r))+") + "+fmtD(u4r2(2*3.14*r*h))+" \\\\ &= "+fmtD(u4r2(2*3.14*r*r+2*3.14*r*h))+" \\\\ &\\approx "+fmtD(sa)+" \\end{aligned} \\] L'aire totale est <b>"+fmtD(sa)+" cm\\(^{2}\\)</b>.",
    {mode:"cyl-sa", r:r, h:h});
  q.figure=u4cylSVG(r,h,false);
  return q;
}, ["Déroule le cylindre dans ta tête : deux cercles et un rectangle.", "Utilise le rayon pour les aires des deux cercles et pour la largeur autour du côté courbé."]);

E("u4-sa-problem-wrap", 4, ["9.5"], 2, "gen", function(){
  if(pick(["cans","paper"])==="cans"){
    var l=ri(4,10), w=ri(3,9), h=ri(3,8);
    var sa=2*(l*w+l*h+w*h);
    var cover=pick([20,25,30,40,50]);
    var cans=Math.ceil(sa/cover-0.0000001);
    var q=numq("Une boîte de rangement en forme de prisme droit à base rectangulaire mesure "+l+" m de long, "+w+" m de large et "+h+" m de haut. Elle est peinte sur toutes ses faces extérieures. Un pot de peinture couvre "+cover+" mètres carrés. Combien de pots de peinture sont nécessaires ?", cans, 0.01,
      "Trouve d'abord l'aire totale : les trois faces de la boîte ont des aires de "+fmtD(l*w)+", "+fmtD(l*h)+" et "+fmtD(w*h)+", et chaque face a une face opposée identique : \\[ \\begin{aligned} AT &= 2("+fmtD(l*w)+") + 2("+fmtD(l*h)+") + 2("+fmtD(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] Puis \\("+sa+" \\div "+cover+" \\approx "+fmtD(u4r2(sa/cover))+"\\), et on ne peut pas acheter un pot partiel. Le nombre de pots nécessaires est <b>"+cans+"</b>.",
      {mode:"paint-cans", l:l, w:w, h:h, cover:cover}); q.figure=m8BoxLabSVG(l+" m",w+" m",h+" m",false); return q;
  }
  var l2=ri(20,60)/2, w2=ri(16,44)/2, h2=ri(12,36)/2;
  var sa2=2*(l2*w2+l2*h2+w2*h2);
  var q=numq("Une boîte-cadeau en forme de prisme droit à base rectangulaire mesure "+fmtD(l2)+" cm de long, "+fmtD(w2)+" cm de large et "+fmtD(h2)+" cm de haut. Le papier d'emballage couvre toutes les faces sans chevauchement. Combien de centimètres carrés de papier sont nécessaires ?", sa2, 0.01,
    "Le papier doit couvrir toute la surface de la boîte : ses trois faces ont des aires de "+fmtD(l2*w2)+", "+fmtD(l2*h2)+" et "+fmtD(w2*h2)+", et chaque face a une face opposée identique : \\[ \\begin{aligned} AT &= 2("+fmtD(l2*w2)+") + 2("+fmtD(l2*h2)+") + 2("+fmtD(w2*h2)+") \\\\ &= "+fmtD(sa2)+" \\end{aligned} \\] Le papier nécessaire est <b>"+fmtD(sa2)+" cm\\(^{2}\\)</b>.",
    {mode:"wrap-paper", l:l2, w:w2, h:h2}); q.figure=m8BoxLabSVG(fmtD(l2)+" cm",fmtD(w2)+" cm",fmtD(h2)+" cm",false); return q;
}, ["Calcule l'aire totale avant d'utiliser la surface couverte ou de finir le problème.", "Divise l'aire totale par la surface couverte par pot et arrondis vers le haut, car on ne peut pas acheter un pot partiel."]);

E("u4-vol-rect-prism", 4, ["9.11"], 1, "gen", function(){
  var l=ri(3,13), w=ri(2,11), h=ri(2,10);
  var V=l*w*h;
  var sa=2*(l*w+l*h+w*h);
  var ds=u4d3(V,[sa,l+w+h,l*w,l*w*h+l,l*w*(h+1),l*(w+1)*h]);
  var opts=ds.map(function(d){
    var fb=(d===sa)?"C'est l'aire totale en unités carrées : le volume compte l'espace à l'intérieur, en unités cubiques.":"Cette valeur vient d'une mauvaise combinaison des dimensions : le volume les multiplie toutes les trois ensemble.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("Quel est le volume du prisme droit à base rectangulaire montré, en centimètres cubes ?",
    {t:String(V), fb:"Oui : longueur fois largeur fois hauteur donne l'espace à l'intérieur."}, opts,
    "Multiplie les trois dimensions : \\[ \\begin{aligned} V &= l \\times w \\times h \\\\ &= "+l+" \\times "+w+" \\times "+h+" \\\\ &= "+V+" \\end{aligned} \\] Le volume est <b>"+V+" cm\\(^{3}\\)</b>.",
    {mode:"rect-vol", l:l, w:w, h:h});
  q.figure=u4boxSVG(l,w,h);
  return q;
}, ["Le volume compte l'espace à l'intérieur du prisme, donc on utilise les trois dimensions.", "Multiplie la longueur par la largeur par la hauteur."]);

E("u4-vol-tri-prism", 4, ["9.7","9.11"], 1, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var B=a*b/2; var V=B*L;
  var q=numq("Trouve le volume du prisme droit à base triangulaire montré, en centimètres cubes.", V, 0.01,
    "Trouve d'abord l'aire de la base triangulaire, puis multiplie par la longueur du prisme : \\[ \\begin{aligned} B &= "+FR(1,2)+"\\times "+a+"\\times "+b+" = "+fmtD(B)+" \\\\ V &= B \\times L \\\\ &= "+fmtD(B)+" \\times "+L+" \\\\ &= "+fmtD(V)+" \\end{aligned} \\] Le volume est <b>"+fmtD(V)+" cm\\(^{3}\\)</b>.",
    {mode:"tri-vol", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Le volume d'un prisme est l'aire de la base multipliée par la longueur sur laquelle elle se prolonge.", "Calcule l'aire du triangle : la moitié du produit des cathètes, puis multiplie par la longueur du prisme."]);

E("u4-vol-cylinder", 4, ["9.9"], 1, "gen", function(){
  var r=ri(2,10), h=ri(3,15);
  var V=u4r1(3.14*r*r*h);
  var q=numq("Trouve le volume du cylindre droit montré. Utilise \\(\\pi = 3,14\\) et donne ta réponse en centimètres cubes, avec une décimale.", V, 0.6,
    "Un cylindre est un prisme avec une base circulaire, donc son volume est l'aire de la base multipliée par la hauteur : \\[ \\begin{aligned} V &= \\pi r^{2} h \\\\ &= 3,14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmtD(V)+" \\end{aligned} \\] Le volume est <b>"+fmtD(V)+" cm\\(^{3}\\)</b>.",
    {mode:"cyl-vol", r:r, h:h});
  q.figure=u4cylSVG(r,h,false);
  return q;
}, ["Traite le cylindre comme un prisme dont la base est un cercle.", "Trouve l'aire du cercle avec pi fois le rayon au carré, puis multiplie par la hauteur."]);

E("u4-vol-missing-height", 4, ["9.7"], 1, "gen", function(){
  var h=ri(2,15), B=pick([6,8,10,12,14,15,16,18,20,24,25,28,30,35,40,50]);
  var V=B*h;
  var kind=pick(["prism","tri","cylinder"]);
  var label={prism:"prisme droit", tri:"prisme droit à base triangulaire", cylinder:"cylindre droit"}[kind];
  var ds=u4d3(h,[h+1,h-1,h+2,2*h,V-B]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Réessaie : la hauteur est le volume divisé par l'aire de la base, et "+B+" fois "+d+" ne donne pas "+V+"."};});
  var q=mcq("Le volume d'un "+label+" est "+V+" cm\\(^{3}\\), et l'aire de sa base est "+B+" cm\\(^{2}\\). Quelle est sa hauteur, en centimètres ?",
    {t:String(h), fb:"Oui : "+B+" fois "+h+" donne le volume "+V+"."}, opts,
    "Le volume est l'aire de la base multipliée par la hauteur, donc divise le volume par l'aire de la base : \\[ \\begin{aligned} h &= V \\div B \\\\ &= "+V+" \\div "+B+" \\\\ &= "+h+" \\end{aligned} \\] La hauteur est <b>"+h+" cm</b>.",
    {mode:kind, B:B, h:h}); q.figure=m8PrismBaseSVG(kind==="tri"?"tri":(kind==="cylinder"?"cyl":"generic"), B+" cm\u00B2", "?"); return q;
}, ["Le volume égale l'aire de la base multipliée par la hauteur, donc une de ces valeurs manque ici.", "Divise le volume par l'aire de la base pour défaire la multiplication."]);

E("u4-base-volume-link", 4, ["9.8"], 1, "var", varset([
  function(){
    var q=mcq("Un prisme droit a une aire de base de 24 cm\\(^{2}\\). Des couches de la forme de la base, chacune de 1 cm d'épaisseur, sont empilées jusqu'à une hauteur de 5 cm. Quelle phrase explique le volume ?",
      {t:"Chaque couche contient 24 cm\\(^{3}\\), donc 5 couches contiennent 120 cm\\(^{3}\\) en tout", fb:"Exact : l'aire de la base donne le volume d'une couche, et la hauteur compte les couches."},
      [{t:"Chaque couche contient 5 cm\\(^{3}\\), donc 5 couches contiennent 25 cm\\(^{3}\\) en tout", fb:"Le volume d'une couche vient de l'aire de la base, pas de la hauteur : inverse les deux nombres."},
       {t:"Le volume est 24 plus 5, ce qui donne 29 cm\\(^{3}\\), trouvé en additionnant la base et la hauteur", fb:"Empiler des couches multiplie plutôt qu'additionner : pense à des couches répétées, pas à une somme."},
       {t:"Le volume dépend seulement de la forme de la base, donc il reste 24 cm\\(^{3}\\)", fb:"Une pile plus haute contient plus : la hauteur doit entrer dans le calcul."}],
      "Une couche, de 1 cm d'épaisseur, a un volume égal à l'aire de la base : 24 cm\\(^{3}\\). Empiler 5 couches donne \\(24 \\times 5 = 120\\) cm\\(^{3}\\). Le volume est <b>120 cm\\(^{3}\\), trouvé comme l'aire de la base multipliée par la hauteur</b>.",
      {mode:"static-layers"}); q.figure=m8LayersSVG("24 cm\u00B2","5 cm",5); return q;
  },
  function(){
    var q=mcq("Deux prismes droits ont la même hauteur. Le prisme P a une aire de base de 18 cm\\(^{2}\\) et le prisme Q a une aire de base de 36 cm\\(^{2}\\). Comment leurs volumes se comparent-ils ?",
      {t:"Le prisme Q a deux fois le volume du prisme P", fb:"Exact : avec des hauteurs égales, doubler l'aire de la base double le volume."},
      [{t:"Les deux prismes ont des volumes égaux parce que leurs hauteurs correspondent", fb:"Des hauteurs égales seules n'égalisent pas le volume : les aires de base diffèrent."},
       {t:"Le prisme Q a quatre fois le volume du prisme P", fb:"L'aire de la base a doublé, elle n'a pas été multipliée par quatre."},
       {t:"Le prisme P a deux fois le volume du prisme Q", fb:"Le prisme avec la plus grande aire de base contient plus, pas moins."}],
      "Le volume est l'aire de la base multipliée par la hauteur. Les hauteurs sont égales, et \\(36 = 2 \\times 18\\), donc <b>le prisme Q a deux fois le volume du prisme P</b>.",
      {mode:"static-double-base"}); q.figure=m8TwoBaseSVG("18 cm\u00B2","36 cm\u00B2"); return q;
  },
  function(){
    var q=mcq("La base d'un cylindre droit est un cercle d'aire 50,24 cm\\(^{2}\\). Le cylindre mesure 6 cm de haut. Quel calcul donne son volume ?",
      {t:"50,24 fois 6, ce qui donne 301,44 cm\\(^{3}\\)", fb:"Exact : un cylindre suit la même règle, aire de la base fois hauteur, qu'un prisme."},
      [{t:"50,24 fois 2, ce qui donne 100,48 cm\\(^{3}\\)", fb:"Le multiplicateur est la hauteur du cylindre, qui est 6, pas 2."},
       {t:"50,24 plus 6, ce qui donne 56,24 cm\\(^{3}\\)", fb:"Le volume empile la base sur la hauteur : multiplie plutôt qu'additionner."},
       {t:"50,24 fois 6 fois 6, ce qui donne 1 808,64 cm\\(^{3}\\)", fb:"La hauteur est utilisée une fois : l'aire de la base tient déjà compte de la forme ronde."}],
      "Un cylindre est un prisme avec une base circulaire, donc la règle du prisme s'applique : \\[ \\begin{aligned} V &= B \\times h \\\\ &= 50,24 \\times 6 \\\\ &= 301,44 \\end{aligned} \\] Le volume est <b>301,44 cm\\(^{3}\\)</b>.",
      {mode:"static-cyl-base"}); q.figure=m8CylBaseSVG("50,24 cm\u00B2","6 cm"); return q;
  }
]), ["Pense au solide comme une pile de couches identiques, chacune en forme de base.", "Une couche a un volume égal à l'aire de la base, donc multiplie par le nombre de couches (la hauteur)."]);

E("u4-holds-most", 4, ["9.11"], 2, "gen", function(){
  var sets=null, vols=null, t=0;
  while(t<200){
    var cand=[]; for(var i=0;i<4;i++){ cand.push([ri(2,12),ri(2,12),ri(2,12)]); }
    var vs=cand.map(function(s){return s[0]*s[1]*s[2];});
    var mx=Math.max.apply(null,vs);
    if(vs.filter(function(v){return v===mx;}).length===1 && new Set(vs).size>=3){ sets=cand; vols=vs; break; }
    t++;
  }
  if(!sets){ sets=[[4,5,6],[3,5,9],[6,6,5],[2,8,7]]; vols=sets.map(function(s){return s[0]*s[1]*s[2];}); }
  var best=vols.indexOf(Math.max.apply(null,vols));
  var names=["Réservoir A","Réservoir B","Réservoir C","Réservoir D"];
  var opts=names.filter(function(n,i){return i!==best;}).map(function(n){
    var i=names.indexOf(n);
    return {t:n, fb:n+" contient "+vols[i]+" cm\\(^{3}\\), ce qui est moins que le plus grand volume."};
  });
  var desc=sets.map(function(s,i){return names[i]+": "+s[0]+" cm sur "+s[1]+" cm sur "+s[2]+" cm";}).join("; ");
  var q=mcq("Quatre réservoirs de rangement ont la forme de prismes droits à base rectangulaire. "+desc+". Quel réservoir contient le plus d'eau ?",
    {t:names[best], fb:"Oui : son volume, "+vols[best]+" cm\\(^{3}\\), est le plus grand des quatre."}, opts,
    "Trouve chaque volume en multipliant les trois dimensions : "+vols.map(function(v,i){return names[i]+" contient "+v+" cm\\(^{3}\\)";}).join(", ")+". Le plus grand volume appartient au <b>"+names[best]+"</b>.",
    {mode:"holds-most", best:best}); q.figure=m8TanksSVG(sets,names); return q;
}, ["Contenir le plus d'eau signifie avoir le plus grand volume.", "Multiplie les trois dimensions de chaque réservoir, puis compare les quatre volumes."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. 9.10 names the invariance itself: demonstrate that the position of a 3-D object does not affect its volume. As delivered the item asks only for the volume, one direct application of V = l x w x h finishes it, and the distractors are the same product with one dimension off by one. Level 1 boundary.
// LEVELBASIS: u4-position-volume=compute the volume of a right rectangular prism from its three dimensions (9.10)
E("u4-position-volume", 4, ["9.10"], 1, "gen", function(){
  var l=ri(4,12), w=ri(3,10), h=ri(2,9);
  var V=l*w*h;
  var ds=u4d3(V,[l*w*(h+1),l*(w+1)*h,(l+1)*w*h,2*V,l*w+w*h]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Basculer change la face qui est en bas, pas les dimensions elles-mêmes : multiplie les mêmes trois nombres."};});
  var q=mcq("Un aquarium en forme de prisme droit à base rectangulaire mesure "+l+" cm de long, "+w+" cm de large et "+h+" cm de haut, et il est plein d'eau. On bascule l'aquarium avec soin sur une autre face sans renverser d'eau. Quel est le volume d'eau, en centimètres cubes ?",
    {t:String(V), fb:"Oui : retourner l'aquarium ne change pas la quantité d'eau à l'intérieur."}, opts,
    "La position n'affecte pas le volume. Les mêmes trois dimensions se multiplient dans toute position : \\[ \\begin{aligned} V &= "+l+" \\times "+w+" \\times "+h+" \\\\ &= "+V+" \\end{aligned} \\] Le volume d'eau est <b>"+V+" cm\\(^{3}\\)</b>.",
    {mode:"tipped", l:l, w:w, h:h}); q.figure=u4boxSVG(l,w,h); return q;
}, ["Demande-toi si retourner l'aquarium change une de ses trois dimensions.", "Multiplie la même longueur, largeur et hauteur : basculer change seulement la face qui est en bas."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.5 names solving a given problem involving surface area and 9.6 the strategies for determining the surface area of a right cylinder; the open top is the standard taught variation, worked by the net (one circle for the bottom plus the unrolled curved side). Indicator-wording ceiling.
// LEVELBASIS: u4-sa-open-tank=find the surface area of an open-topped right cylinder from its net (9.5, 9.6)
E("u4-sa-open-tank", 4, ["9.5","9.6"], 2, "gen", function(){
  var r=ri(2,8), h=ri(4,14);
  var sa=u4r1(3.14*r*r+2*3.14*r*h);
  var q=numq("Un baril d'eau de jardin a la forme d'un cylindre droit de rayon "+r+" m et de hauteur "+h+" m. Il est ouvert en haut. Une feuille de métal est utilisée pour le fond et le côté courbé seulement. Combien de mètres carrés de métal sont nécessaires ? Utilise \\(\\pi = 3,14\\) et donne ta réponse avec une décimale.", sa, 0.6,
    "Un dessus ouvert signifie qu'un seul cercle est nécessaire, pour le fond, plus le côté courbé. Le cercle du fond a une aire de \\(3,14 \\times "+r+" \\times "+r+" = "+fmtD(u4r2(3.14*r*r))+"\\). Le côté courbé se déroule en un rectangle dont la longueur est la circonférence, \\(2 \\times 3,14 \\times "+r+" = "+fmtD(u4r2(2*3.14*r))+"\\), et la hauteur est "+h+", donc son aire est \\("+fmtD(u4r2(2*3.14*r))+" \\times "+h+" = "+fmtD(u4r2(2*3.14*r*h))+"\\). Additionne les deux parties : \\[ \\begin{aligned} AT &= "+fmtD(u4r2(3.14*r*r))+" + "+fmtD(u4r2(2*3.14*r*h))+" \\\\ &\\approx "+fmtD(sa)+" \\end{aligned} \\] Le métal nécessaire est <b>"+fmtD(sa)+" m\\(^{2}\\)</b>.",
    {mode:"open-barrel", r:r, h:h}); q.figure=m8CylLabSVG(r+" m",h+" m",false,true); return q;
}, ["Un dessus ouvert change le nombre de cercles : lis le problème pour voir quelles parties sont couvertes.", "Additionne un cercle pour le fond à l'aire du côté courbé."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.11 names applying a formula to solve a given problem involving the volume of a right cylinder; the deal adds one taught preliminary step, halving the diameter, to that named application. Indicator-wording ceiling.
// LEVELBASIS: u4-vol-cylinder-diam=halve the diameter, then apply the cylinder volume formula (9.9, 9.11)
E("u4-vol-cylinder-diam", 4, ["9.9","9.11"], 2, "gen", function(){
  var r=ri(2,9); var d=2*r; var h=ri(4,16);
  var V=u4r1(3.14*r*r*h);
  var q=numq("Un réservoir d'eau a la forme d'un cylindre droit de diamètre "+d+" cm et de hauteur "+h+" cm. Combien de centimètres cubes d'eau contient-il quand il est plein ? Utilise \\(\\pi = 3,14\\) et donne ta réponse avec une décimale.", V, 0.6,
    "Divise le diamètre par deux pour obtenir le rayon, puis utilise l'aire de la base fois la hauteur : \\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r+" \\\\ V &= \\pi r^{2} h \\\\ &= 3,14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmtD(V)+" \\end{aligned} \\] Le réservoir contient <b>"+fmtD(V)+" cm\\(^{3}\\)</b>.",
    {mode:"diam-vol", r:r, h:h}); q.figure=u4cylSVG(r,h,true); return q;
}, ["La formule a besoin du rayon, mais le problème donne le diamètre.", "Divise d'abord le diamètre par deux, puis mets le rayon au carré et multiplie par pi et par la hauteur."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Reverse construction, settled under the card's qualification: the guide's own suggested task for this unit inverts surface area to recover a dimension (determine the volume of a cube having a surface area of 96 cm2), the assembly uses Unit 6's taught equation solving on the face-built expression, and the consecutive integer options can be checked by substitution. One routine assembled from taught parts; removing its hardest step leaves taught procedures. Negative test.
// LEVELBASIS: u4-sa-missing-edge=build the surface area expression from the faces and solve for the missing dimension (9.5)
E("u4-sa-missing-edge", 4, ["9.5"], 2, "gen", function(){
  var l=ri(4,12), w=ri(3,10), h=ri(2,9);
  var sa=2*(l*w+l*h+w*h);
  var ds=u4d3(h,[h+1,h+2,h-1,2*h,h+3]);
  var opts=ds.map(function(d){
    var test=2*(l*w+l*d+w*d);
    return {t:String(d), fb:"Avec une hauteur de "+d+" l'aire totale serait "+test+" cm\\(^{2}\\), pas "+sa+"."};
  });
  var q=mcq("Un prisme droit à base rectangulaire mesure "+l+" cm de long et "+w+" cm de large, et son aire totale est "+sa+" cm\\(^{2}\\). Quelle est sa hauteur, en centimètres ?",
    {t:String(h), fb:"Oui : une hauteur de "+h+" donne exactement l'aire totale donnée."}, opts,
    "Construis l'aire totale à partir de ses faces et résous pour la hauteur. Avec une hauteur \\(h\\) : \\[ \\begin{aligned} 2("+fmtD(l*w)+") + 2("+l+"+"+w+")h &= "+sa+" \\\\ "+(2*l*w)+" + "+(2*(l+w))+"h &= "+sa+" \\\\ h &= "+h+" \\end{aligned} \\] La hauteur est <b>"+h+" cm</b>.",
    {mode:"missing-edge", l:l, w:w, h:h}); q.figure=m8BoxLabSVG(l+" cm",w+" cm","?",false); return q;
}, ["Écris l'aire totale face par face, avec une lettre pour la hauteur inconnue.", "Calcule d'abord les aires des faces connues, puis vois ce qui reste pour les faces qui utilisent la hauteur."]);

// Level 2 depth build, December 4, 2026: one new Level 2 entry for each Unit 4 code that was fragile or had no Level 2 carrier (9.7, 9.8, 9.10, 10.1, 10.2, 10.11, 10.12), under Jason's parallel Level 2 lane (remaining pre-midterm units). Full mirrors of the English bank's build of the same date.
function u4arrNetSVG(nets){
  var s='<svg viewBox="0 0 300 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme : quatre développements de six rectangles dans des arrangements différents">';
  for(var n=0;n<nets.length;n++){
    var top=n*67;
    s+=_txt(14,top+34,"ABCD"[n],15,true);
    var cells=nets[n].cells, sh=nets[n].shade, maxC=0, maxR=0, i, c;
    for(i=0;i<cells.length;i++){ if(cells[i][0]>maxC)maxC=cells[i][0]; if(cells[i][1]>maxR)maxR=cells[i][1]; }
    var ox=36+Math.round((258-(maxC+1)*23)/2), oy=top+Math.round((67-(maxR+1)*15)/2);
    for(i=0;i<cells.length;i++){
      c=cells[i];
      s+='<rect x="'+(ox+c[0]*23)+'" y="'+(oy+c[1]*15)+'" width="21" height="13" fill="'+((c[0]===sh[0]&&c[1]===sh[1])?FIG_SHADE:"none")+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
    }
  }
  return s+"</svg>";
}
function u4oppNetSVG(labels, shadePos){
  var P=[{x:110,y:60},{x:40,y:60},{x:180,y:60},{x:110,y:14},{x:110,y:106},{x:110,y:152}];
  var s='<svg viewBox="0 0 300 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme : un développement d\u2019un prisme rectangulaire avec des faces étiquetées par des lettres">';
  for(var i=0;i<6;i++){
    s+='<rect x="'+P[i].x+'" y="'+P[i].y+'" width="70" height="46" fill="'+(i===shadePos?FIG_SHADE:"none")+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+=_txt(P[i].x+35,P[i].y+23,labels[i],16,true);
  }
  return s+"</svg>";
}
function u4missNetSVG(){
  var s='<svg viewBox="0 0 300 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme : un développement d\u2019un prisme rectangulaire avec une face manquante">';
  s+='<rect x="110" y="60" width="70" height="46" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="40" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="180" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="14" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="106" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="152" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2" stroke-dasharray="5 4"/>';
  s+=_txt(145,175,"?",16,true);
  return s+"</svg>";
}

// 22. L2, 9.7, gen: le volume ajouté à partir de l'aire de la base et de la montée de la hauteur.
// LEVELBASIS: u4-vol-fill-added=find the added volume from the base area and the change in height (9.7)
E("u4-vol-fill-added", 4, ["9.7"], 2, "gen", function(){
  var B=pick([12,15,18,20,24,25,30,36,40,45,48,50,54,60]);
  var h1=ri(2,8), dh=ri(2,7), h2=h1+dh;
  var added=B*dh;
  var ds=u4d3(added,[B*h2,B*h1,B*(h1+h2),B*(dh+1),B*(h2+2)]);
  var opts=ds.map(function(d){
    var fb;
    if(d===B*h2){ fb="C'est le volume total de l'eau dans le contenant à la fin, et non seulement l'eau qui a été ajoutée."; }
    else if(d===B*h1){ fb="C'est le volume de l'eau qui était dans le contenant au début, avant qu'on en ajoute."; }
    else { fb="Cela multiplie l'aire de la base par la mauvaise hauteur : seulement la montée de "+h1+" cm à "+h2+" cm a été ajoutée."; }
    return {t:String(d), fb:fb};
  });
  var q=mcq("Un contenant de rangement a la forme d'un prisme droit dont la base a une aire de "+B+" cm\\(^{2}\\). Il est rempli d'eau jusqu'à une hauteur de "+h1+" cm. On ajoute de l'eau jusqu'à ce que la hauteur de l'eau soit de "+h2+" cm. Combien de centimètres cubes d'eau ont été ajoutés ?",
    {t:String(added), fb:"Oui : l'eau ajoutée forme une couche de la base pour chaque centimètre de montée de l'eau."}, opts,
    "Seule la couche ajoutée compte. L'eau est montée de \\("+h2+" - "+h1+" = "+dh+"\\) cm, et chaque couche de 1 cm d'épaisseur au-dessus de la base contient "+B+" cm\\(^{3}\\) : \\[ \\begin{aligned} V &= B \\times ("+h2+" - "+h1+") \\\\ &= "+B+" \\times "+dh+" \\\\ &= "+added+" \\end{aligned} \\] L'eau ajoutée est <b>"+added+" cm\\(^{3}\\)</b>.",
    {mode:"fill-added", B:B, h1:h1, h2:h2}); q.figure=m8PrismBaseSVG("generic", B+" cm\u00B2", h2+" cm"); return q;
}, ["L'aire de la base ne change pas quand l'eau monte; seule la hauteur de l'eau change.", "Trouve d'abord la montée de la hauteur, puis multiplie par l'aire de la base."]);

// 23. L2, 9.8, gen: multiplier l'aire de la base et la hauteur, et suivre l'effet sur le volume par V = B x h.
// LEVELBASIS: u4-vol-scale-change=scale the base area and the height and track the effect on the volume through V = B x h (9.8)
E("u4-vol-scale-change", 4, ["9.8"], 2, "gen", function(){
  var B=pick([12,15,18,20,24,30,36,40]);
  var h=ri(3,9), V=B*h;
  var fb2=pick([2,3]), fh2=pick([2,3]);
  var key=V*fb2*fh2;
  var ds=u4d3(key,[V*fb2,V*fh2,V,V*(fb2+fh2),V*(fb2*fh2+1),2*V*Math.max(fb2,fh2)]);
  var opts=ds.map(function(d){
    var fb;
    if(d===V){ fb="C'est le volume du premier prisme : l'aire de la base et la hauteur ont toutes les deux changé."; }
    else if(d===V*fb2||d===V*fh2){ fb="Cela compte un seul des deux changements : l'aire de la base et la hauteur ont toutes les deux été multipliées."; }
    else if(d===V*(fb2+fh2)){ fb="Cela additionne les deux facteurs de changement : le volume est multiplié par chaque changement à tour de rôle, donc les facteurs se multiplient."; }
    else { fb="Ce n'est pas le produit des deux changements : applique chaque facteur une seule fois, en multipliant."; }
    return {t:String(d), fb:fb};
  });
  var q=mcq("Un prisme droit a une base d'aire "+B+" cm\\(^{2}\\) et une hauteur de "+h+" cm. On construit un deuxième prisme droit en multipliant l'aire de sa base par "+fb2+" et sa hauteur par "+fh2+". Quel est le volume du deuxième prisme, en centimètres cubes ?",
    {t:String(key), fb:"Oui : le volume est multiplié par le changement de la base, puis par le changement de la hauteur."}, opts,
    "Le volume est l'aire de la base multipliée par la hauteur, donc un changement à l'un ou l'autre multiplie le volume. Applique les deux changements : \\[ \\begin{aligned} V &= ("+B+" \\times "+fb2+") \\times ("+h+" \\times "+fh2+") \\\\ &= "+(B*fb2)+" \\times "+(h*fh2)+" \\\\ &= "+key+" \\end{aligned} \\] Le volume du deuxième prisme est <b>"+key+" cm\\(^{3}\\)</b>.",
    {mode:"scale-change", B:B, h:h, fb2:fb2, fh2:fh2}); q.figure=m8PrismBaseSVG("generic", B+" cm\u00B2", h+" cm"); return q;
}, ["Le volume est l'aire de la base multipliée par la hauteur, donc un changement à l'un ou l'autre multiplie le volume.", "Calcule la nouvelle aire de la base et la nouvelle hauteur, puis multiplie-les."]);

// 24. L2, 9.10, var: juger une affirmation sur le basculement d'un objet 3-D, en montrant que le volume est le même dans les deux positions.
// LEVELBASIS: u4-position-claim=judge a claim about tipping a 3-D object, showing the volume is the same in both positions (9.10)
E("u4-position-claim", 4, ["9.10"], 2, "var", varset([
  function(){
    var tr=pick([[8,5,3],[9,6,4],[10,6,3],[12,5,4],[9,5,2],[11,6,5],[10,8,4],[12,7,3]]);
    var l=tr[0], w=tr[1], h=tr[2], V=l*w*h;
    var q=mcq("Une boîte de rangement en forme de prisme droit à base rectangulaire mesure "+l+" cm de long, "+w+" cm de large et "+h+" cm de haut. Elle repose sur sa plus grande face. On la tourne sur une plus petite face, de sorte qu'elle mesure maintenant "+l+" cm de haut. Un élève dit : « Le volume est plus grand maintenant, parce que la boîte est plus haute. » Quelle affirmation est correcte ?",
      {t:"L'élève a tort : le volume est toujours "+V+" cm\\(^{3}\\), parce que l'aire de la base a diminué à mesure que la hauteur a augmenté.", fb:"Oui : la position ne change pas le volume, et la base plus petite compense la plus grande hauteur."},
      [{t:"L'élève a raison : le volume est maintenant "+(l*l*w)+" cm\\(^{3}\\), parce que la hauteur est passée de "+h+" cm à "+l+" cm.", fb:"Cela garde l'ancienne aire de la base avec la nouvelle hauteur : tourner la boîte change la base autant que la hauteur."},
       {t:"L'élève a tort : le volume a baissé à "+(w*h*h)+" cm\\(^{3}\\), parce que la boîte repose maintenant sur une plus petite face.", fb:"Cela combine la nouvelle base avec l'ancienne hauteur : dans la nouvelle position, la hauteur est de "+l+" cm, et non de "+h+" cm."},
       {t:"L'élève a tort : le volume est toujours "+V+" cm\\(^{3}\\), parce que la hauteur de la boîte n'a pas changé.", fb:"Le volume est juste, mais la hauteur a changé : c'est l'aire de la base qui s'est ajustée pour garder le même volume."}],
      "La position ne change pas le volume. Dans la première position, le volume est \\("+l+" \\times "+w+" \\times "+h+" = "+V+"\\), et dans la deuxième position, les trois mêmes dimensions se multiplient dans un autre ordre : \\("+w+" \\times "+h+" \\times "+l+" = "+V+"\\). Le volume est <b>"+V+" cm\\(^{3}\\)</b> dans les deux positions.",
      {mode:"claim-taller", l:l, w:w, h:h}); q.figure=u4boxSVG(l,w,h); return q;
  },
  function(){
    var r=ri(3,5), h=ri(9,14); if(h===2*r){ h=h+1; }
    var V=u4r1(3.14*r*r*h), Y1=u4r1(3.14*r*r*(2*r)), Y2=u4r1(3.14*h*h*r), Y3=u4r1(V/2);
    var q=mcq("Une boîte de soupe a la forme d'un cylindre droit de rayon "+r+" cm et de hauteur "+h+" cm. On couche la boîte sur son côté. Un élève dit : « Le volume a changé, parce que la hauteur est maintenant le diamètre. » Quelle affirmation est correcte ?",
      {t:"L'élève a tort : le volume est toujours environ "+fmtD(V)+" cm\\(^{3}\\), parce que le rayon et la boîte elle-même n'ont pas changé.", fb:"Oui : coucher la boîte change la mesure qui pointe vers le haut, et non la taille de la boîte."},
      [{t:"L'élève a raison : le volume est maintenant environ "+fmtD(Y1)+" cm\\(^{3}\\), calculé en utilisant le diamètre comme hauteur.", fb:"Le diamètre est la hauteur à travers l'extrémité ronde, et non la distance entre les deux extrémités : le volume utilise cette distance, qui est toujours de "+h+" cm."},
       {t:"L'élève a raison : le volume est maintenant environ "+fmtD(Y2)+" cm\\(^{3}\\), parce que le rayon et la hauteur échangent leurs places.", fb:"Le rayon est une propriété de l'extrémité circulaire et n'échange pas sa place avec la hauteur quand la boîte se couche."},
       {t:"L'élève a tort : le volume est maintenant environ "+fmtD(Y3)+" cm\\(^{3}\\), parce qu'une boîte couchée contient moins qu'une boîte debout.", fb:"Une boîte fermée contient la même quantité dans n'importe quelle position : la coucher ne réduit pas son volume de moitié."}],
      "Coucher la boîte change la mesure qui pointe vers le haut, mais la boîte ne change pas : le rayon est toujours de "+r+" cm et la distance entre les deux extrémités circulaires est toujours de "+h+" cm. \\[ \\begin{aligned} V &= 3,14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmtD(V)+" \\end{aligned} \\] Le volume est <b>"+fmtD(V)+" cm\\(^{3}\\)</b>, le même que lorsque la boîte est debout.",
      {mode:"claim-can", r:r, h:h}); q.figure=u4cylSVG(r,h,false); return q;
  },
  function(){
    var V=pick([120,144,180,240,200,168]);
    var pairs=[];
    for(var d=2;d<=12;d++){ if(V%d===0 && V/d>=12 && V/d<=60){ pairs.push([V/d,d]); } }
    var p1=pick(pairs);
    var bigger=pairs.filter(function(p){return p[0]>p1[0];});
    if(!bigger.length){ bigger=pairs.filter(function(p){return p[0]<p1[0];}); var tmp=p1; p1=bigger[0]; bigger=[tmp]; }
    var p2=pick(bigger);
    var B1=p1[0], h1=p1[1], B2=p2[0], h2=p2[1];
    if(B2<B1){ var tB=B1,tH=h1; B1=B2; h1=h2; B2=tB; h2=tH; }
    var q=mcq("Un prisme droit est placé sur une face, où l'aire de sa base est de "+B1+" cm\\(^{2}\\) et sa hauteur de "+h1+" cm. On le tourne ensuite sur une autre face, où l'aire de sa base est de "+B2+" cm\\(^{2}\\) et sa hauteur de "+h2+" cm. Quelle affirmation démontre que le volume n'a pas changé ?",
      {t:"Les deux positions donnent le même produit : "+B1+" \\times "+h1+" = "+V+" et "+B2+" \\times "+h2+" = "+V+", donc le volume est exactement le même dans les deux positions.", fb:"Oui : des produits égaux signifient des volumes égaux, peu importe la position du prisme."},
      [{t:"La deuxième position a le plus grand volume, parce que son aire de base, "+B2+" cm\\(^{2}\\), est la plus grande des deux.", fb:"Une plus grande base ne suffit pas à trancher : la hauteur est devenue plus petite par le facteur correspondant."},
       {t:"La première position a le plus grand volume, parce que sa hauteur, "+h1+" cm, est la plus grande des deux hauteurs.", fb:"Une plus grande hauteur ne suffit pas à trancher : l'aire de la base est devenue plus petite par le facteur correspondant."},
       {t:"Les volumes ne peuvent pas être égaux, parce que l'aire de la base et la hauteur sont différentes dans la deuxième position.", fb:"C'est justement parce que les deux changent que le produit peut rester le même : vérifie les deux produits."}],
      "Le volume est l'aire de la base multipliée par la hauteur dans l'une ou l'autre position : \\[ \\begin{aligned} "+B1+" \\times "+h1+" &= "+V+" \\\\ "+B2+" \\times "+h2+" &= "+V+" \\end{aligned} \\] Les produits sont égaux, donc <b>le volume est de "+V+" cm\\(^{3}\\) dans les deux positions</b>.",
      {mode:"claim-two-bases", B1:B1, h1:h1, B2:B2, h2:h2});
    return q;
  }
]), ["La position change la face qui sert de base et la mesure qui sert de hauteur, mais elle ne change pas le solide lui-même.", "Calcule le volume dans les deux positions et compare les deux résultats."]);

// 25. L2, 10.1, gen: vérifier quatre arrangements de 6 rectangles et choisir celui qui se plie en prisme droit à base rectangulaire.
// LEVELBASIS: u4-net-fold-check=test four 6-rectangle arrangements and pick the one that folds to a right rectangular prism (10.1)
E("u4-net-fold-check", 4, ["10.1"], 2, "gen", function(){
  var defs=[
    {kind:"cross", cells:[[1,0],[0,1],[1,1],[2,1],[1,2],[1,3]], shade:[1,1]},
    {kind:"row6", cells:[[0,1],[1,1],[2,1],[3,1],[4,1],[5,1]], shade:[2,1]},
    {kind:"block", cells:[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]], shade:[1,0]},
    {kind:"row5", cells:[[0,1],[1,1],[2,1],[3,1],[4,1],[2,0]], shade:[2,1]}
  ];
  var order=shuffle(defs);
  var good=-1, i;
  for(i=0;i<4;i++){ if(order[i].kind==="cross"){ good=i; } }
  var letter="ABCD"[good];
  var flaw={
    row6:"Six rectangles en une seule rangée droite s'enroulent autour du prisme, et le dernier rectangle tombe sur la première face, laissant une extrémité ouverte.",
    block:"Dans un bloc plein de 2 par 3, le pliage amène deux rectangles sur la même face et laisse une autre face sans rien pour la couvrir.",
    row5:"Cinq rectangles en une rangée s'enroulent autour du prisme et se chevauchent, donc une face est couverte deux fois et une face reste ouverte."
  };
  var opts=[];
  for(i=0;i<4;i++){ if(i!==good){ opts.push({t:"Développement "+"ABCD"[i], fb:flaw[order[i].kind]}); } }
  var q=mcq("Quatre développements sont montrés, étiquetés A, B, C et D. Chaque développement est formé de 6 rectangles joints bord à bord. Quel développement se plie pour former un prisme droit à base rectangulaire, avec chaque face couverte exactement une fois ?",
    {t:"Développement "+letter, fb:"Oui : ses 6 rectangles se plient chacun sur une face différente du prisme."}, opts,
    "Les quatre développements ont 6 rectangles, donc ce n'est pas le compte qui diffère : c'est l'arrangement. Un seul arrangement permet à chaque rectangle de se plier sur une face différente, sans chevauchement et sans face laissée ouverte. C'est le <b>développement "+letter+"</b>.",
    {mode:"fold-check", letter:letter});
  q.figure=u4arrNetSVG(order);
  return q;
}, ["Les quatre développements ont le bon nombre de rectangles, alors compare la façon dont les rectangles sont disposés.", "Plie chaque développement dans ta tête et vérifie si deux rectangles tombent sur la même face."]);

// 26. L2, 10.2, gen: prédire quelle face du prisme plié se trouve en face d'une face donnée du développement.
// LEVELBASIS: u4-net-opposite-face=predict which face of the folded prism sits opposite a given face of the net (10.2)
E("u4-net-opposite-face", 4, ["10.2"], 2, "gen", function(){
  var opp=[5,2,1,4,3,0];
  var labels=shuffle(["A","B","C","D","E","F"]);
  var tp=ri(0,5);
  var correct=labels[opp[tp]];
  var pool=labels.filter(function(x){return x!==labels[tp]&&x!==correct;});
  var ds=shuffle(pool).slice(0,3).map(function(x){return {t:x, fb:"Cette face se plie à côté de la face ombrée comme l'une de ses voisines, et non en face d'elle."};});
  var q=mcq("Le diagramme montre le développement d'un prisme droit à base rectangulaire, dont les faces sont étiquetées par des lettres. La face marquée "+labels[tp]+" est ombrée. Quand le développement est plié pour former le prisme, quelle face est opposée à la face ombrée ?",
    {t:correct, fb:"Oui : c'est la seule face qui se retrouve de l'autre côté du prisme par rapport à la face ombrée."}, ds,
    "Plie le développement dans ta tête : les faces autour de la face ombrée deviennent ses voisines sur le prisme. La face marquée "+correct+" se retrouve de l'autre côté du prisme par rapport à la face ombrée, sans la toucher par aucun bord. La face opposée à la face ombrée est <b>"+correct+"</b>.",
    {mode:"opposite", target:labels[tp], correct:correct});
  q.figure=u4oppNetSVG(labels,tp);
  return q;
}, ["Les faces qui touchent la face ombrée dans le développement deviennent ses voisines sur le prisme.", "Plie le développement dans ta tête et cherche la face qui ne touche jamais la face ombrée."]);

// 27. L2, 10.11, gen: donner les dimensions qu'un développement dessiné doit avoir (la longueur du rectangle égale la circonférence; la rangée de rectangles correspond aux trois côtés de l'extrémité triangulaire).
// LEVELBASIS: u4-net-draw-dims=state the dimensions a drawn net must have: rectangle length equals circumference, or the rectangle row matches the three sides (10.11)
E("u4-net-draw-dims", 4, ["10.11"], 2, "gen", function(){
  if(pick(["cyl","tri"])==="cyl"){
    var r=ri(2,9), h=ri(3,14);
    while(h===2*r||h===r){ h=ri(3,14); }
    var C=u4r1(2*3.14*r), half=u4r1(3.14*r);
    var key="longueur "+fmtD(C)+" cm, largeur "+h+" cm";
    var opts=[
      {t:"longueur "+(2*r)+" cm, largeur "+h+" cm", fb:"Cela utilise le diamètre comme longueur : le rectangle doit s'enrouler autour du cercle au complet, ce qui est la circonférence."},
      {t:"longueur "+fmtD(half)+" cm, largeur "+h+" cm", fb:"C'est seulement la moitié de la circonférence : le rectangle s'enroule autour du cercle au complet, et non à moitié."},
      {t:"longueur "+fmtD(C)+" cm, largeur "+(2*r)+" cm", fb:"La largeur du rectangle est la hauteur du cylindre, et non son diamètre : le diamètre appartient aux cercles."}
    ];
    var q=mcq("Priya dessine un développement pour un cylindre droit de rayon "+r+" cm et de hauteur "+h+" cm. Dans le développement, le côté courbé est dessiné comme un rectangle. Utilise \\(\\pi = 3,14\\). Quelles sont la longueur et la largeur de ce rectangle ?",
      {t:key, fb:"Oui : la longueur s'enroule une fois autour du cercle, donc c'est la circonférence, et la largeur est la hauteur."}, opts,
      "Le rectangle s'enroule une fois autour du côté courbé, donc sa longueur est la circonférence de l'extrémité circulaire : \\[ \\begin{aligned} C &= 2 \\times 3,14 \\times "+r+" \\\\ &= "+fmtD(C)+" \\end{aligned} \\] Sa largeur est la hauteur du cylindre. Le rectangle mesure <b>longueur "+fmtD(C)+" cm, largeur "+h+" cm</b>.",
      {mode:"draw-cyl", r:r, h:h}); q.figure=u4cylSVG(r,h,false); return q;
  }
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2], L=ri(4,16);
  var key=a+b+c;
  var ds=u4d3(key,[a+b,a+c,b+c,key+L,2*(a+b)]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Ce total laisse de côté au moins un côté de l'extrémité triangulaire : la rangée contient un rectangle pour chacun des trois côtés."};});
  var q=mcq("Liam dessine un développement pour un prisme droit à base triangulaire. Les extrémités triangulaires ont des côtés de "+a+" cm, "+b+" cm et "+c+" cm, et le prisme mesure "+L+" cm de long. Dans son développement, les 3 rectangles sont dessinés en une rangée, joints le long de leurs longs bords. Quelle est la largeur totale de la rangée, en centimètres ?",
    {t:String(key), fb:"Oui : les largeurs des trois rectangles sont les trois longueurs de côtés de l'extrémité triangulaire."}, opts,
    "Chaque rectangle de la rangée a la largeur d'un côté de l'extrémité triangulaire, et les trois côtés apparaissent dans la rangée : \\[ "+a+" + "+b+" + "+c+" = "+key+" \\] La largeur totale de la rangée est <b>"+key+" cm</b>.",
    {mode:"draw-tri", a:a, b:b, c:c, L:L}); q.figure=m8NetPlainSVG("tri",null); return q;
}, ["Pense à la mesure du solide à laquelle chaque partie du développement doit correspondre.", "Pour un cylindre, le rectangle s'enroule autour de l'extrémité circulaire; pour un prisme triangulaire, la rangée de rectangles correspond aux côtés de l'extrémité triangulaire."]);

// 28. L2, 10.12, gen: trouver la taille de la pièce encore nécessaire pour compléter un développement.
// LEVELBASIS: u4-net-missing-dims=work out the size of the piece still needed to complete a net (10.12)
E("u4-net-missing-dims", 4, ["10.12"], 2, "gen", function(){
  if(pick(["cyl","rect"])==="cyl"){
    var r=pick([3,4,5,6,10]);
    var Cl=u4r1(2*3.14*r), h=ri(4,14);
    var half=u4r1(3.14*r);
    var ds=u4d3(r,[2*r,half,Cl,r+3]);
    var opts=ds.map(function(d){
      var fb;
      if(d===2*r){ fb="C'est le diamètre du cercle : le rayon est la moitié du diamètre."; }
      else if(d===half){ fb="C'est la moitié de la longueur du rectangle : la longueur au complet s'enroule une fois autour du cercle au complet."; }
      else if(d===Cl){ fb="C'est la longueur du rectangle elle-même : c'est la circonférence, et le rayon est beaucoup plus petit."; }
      else { fb="Vérifie l'enroulement : la longueur du rectangle est la circonférence du cercle qu'elle doit fermer."; }
      return {t:String(d), fb:fb};
    });
    var q=mcq("On découpe un développement pour un cylindre droit. Le rectangle est déjà découpé : il mesure "+fmtD(Cl)+" cm de long et "+h+" cm de haut. Un cercle est déjà découpé, et le deuxième cercle doit encore être dessiné avec le bon rayon. Utilise \\(\\pi = 3,14\\). Quel rayon le deuxième cercle doit-il avoir, en centimètres ?",
      {t:String(r), fb:"Oui : les deux cercles d'un cylindre correspondent, et la longueur du rectangle fixe leur taille."}, opts,
      "La longueur du rectangle s'enroule exactement une fois autour du cercle, donc elle est égale à la circonférence : \\[ \\begin{aligned} 2 \\times 3,14 \\times r &= "+fmtD(Cl)+" \\\\ r &= "+fmtD(Cl)+" \\div 6,28 \\\\ &= "+r+" \\end{aligned} \\] Le rayon doit être de <b>"+r+" cm</b>.",
      {mode:"missing-cyl", r:r, h:h}); q.figure=m8NetPlainSVG("inccyl",null); return q;
  }
  var l=ri(6,14), w=ri(3,11), h=ri(2,9), tries=0;
  while((w===l||h===l||h===w)&&tries<60){ l=ri(6,14); w=ri(3,11); h=ri(2,9); tries++; }
  var key=l+" cm par "+w+" cm";
  var opts=[
    {t:l+" cm par "+h+" cm", fb:"C'est la taille d'une face latérale : la face manquante est opposée à la face ombrée, donc elle correspond à la face ombrée."},
    {t:w+" cm par "+h+" cm", fb:"C'est la taille d'une face d'extrémité : la face manquante est opposée à la face ombrée, donc elle correspond à la face ombrée."},
    {t:(2*l)+" cm par "+w+" cm", fb:"Les faces opposées correspondent exactement : aucune mesure n'est doublée."}
  ];
  var q=mcq("Le diagramme montre un développement pour un prisme droit à base rectangulaire qui mesure "+l+" cm de long, "+w+" cm de large et "+h+" cm de haut. Une face, montrée en pointillés, manque encore au développement. La face manquante est opposée à la face ombrée, et la face ombrée mesure "+l+" cm par "+w+" cm. Quelles sont les mesures de la face manquante ?",
    {t:key, fb:"Oui : les faces opposées d'un prisme rectangulaire sont identiques."}, opts,
    "Les faces opposées d'un prisme droit à base rectangulaire sont identiques. La face manquante est située en face de la face ombrée, donc elle a les mêmes mesures que la face ombrée : <b>"+l+" cm par "+w+" cm</b>.",
    {mode:"missing-rect", l:l, w:w, h:h}); q.figure=u4missNetSVG(); return q;
}, ["La pièce qui manque est déterminée par les pièces déjà là : fais-la correspondre à la face à laquelle elle doit s'ajuster.", "Pour un cylindre, la longueur du rectangle est la circonférence du cercle manquant; pour un prisme, une face manquante correspond à la face qui lui est opposée."]);
