/* Math 8 bank module for the unified review app shell.
   Assembled by assemble-bank.py from banks/math-8/; edit the
   per-unit sources there, not this file. Entries register through
   the shell's E(id, unit, indicators, level, kind, gen). */

/* ----- bank-helpers.js ----- */
/* Math 8 bank helpers: FR, cut verbatim from the
   head of the standalone bank source (math-8-review/bank-src.js,
   lines 1 to 7), where it precedes the Unit 1 banner. */
/* Math 8 Review bank source. Full-course build, November 7, 2026, assembled
   from units/unit1.js to unit8.js. FR returns the raw \frac fragment for use
   INSIDE math delimiters, defined here for the entries that use it. CR_MARKS
   stays at the end of this file. */
function FR(n,d){return "\\frac{"+n+"}{"+d+"}";}

/* Figure helpers added November 12, 2026 for the Math 8 geometry
   diagram pass (Units 1, 4 and 8, plus the pool-gap entries in
   bank-fix.js). Every helper takes its labels from the caller, built
   from the same drawn values as the question text, so a label can
   never disagree with the stem. A "?" label marks the unknown. */
function m8RectDiagSVG(w,h,labW,labH,labD){
  var sc=Math.min(225/Math.max(w,1),140/Math.max(h,1));
  var Wd=w*sc,Hd=h*sc,x0=(330-Wd)/2,y0=(215-Hd)/2;
  var mx=x0+Wd/2,my=y0+Hd/2,pl=Math.sqrt(Hd*Hd+Wd*Wd)||1;
  var ox=Hd/pl*17,oy=Wd/pl*17;
  var s='<svg viewBox="0 0 330 215" width="330" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: rectangle with its diagonal">';
  s+='<rect x="'+fmt(x0,1)+'" y="'+fmt(y0,1)+'" width="'+fmt(Wd,1)+'" height="'+fmt(Hd,1)+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="'+fmt(x0,1)+'" y1="'+fmt(y0+Hd,1)+'" x2="'+fmt(x0+Wd,1)+'" y2="'+fmt(y0,1)+'" stroke="'+FIG_ACC+'" stroke-width="2.4"/>';
  s+=_txt(mx,y0+Hd+18,labW,13,false);
  s+=_txt(x0-18,my,labH,13,false);
  s+=_txt(mx-ox,my-oy,labD,14,true);
  return s+'</svg>';
}
function m8SquareAreaSVG(labArea){
  var s='<svg viewBox="0 0 330 195" width="330" height="195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: square with its area marked">';
  s+='<rect x="100" y="25" width="130" height="130" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=_txt(165,90,labArea,15,true);
  s+=_txt(165,173,"?",14,true);
  return s+'</svg>';
}
function m8GridDistSVG(x1,y1,x2,y2){
  var xm=x2+1,ym=y2+1,cell=Math.min(230/Math.max(xm,1),165/Math.max(ym,1));
  var ox=45,oy=195;
  function X(v){return ox+v*cell;} function Y(v){return oy-v*cell;}
  var s='<svg viewBox="0 0 320 225" width="320" height="225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: two points on a grid joined by a straight line">';
  for(var i=0;i<=xm;i++){s+='<line x1="'+fmt(X(i),1)+'" y1="'+fmt(Y(0),1)+'" x2="'+fmt(X(i),1)+'" y2="'+fmt(Y(ym),1)+'" stroke="'+FIG_SHADE+'" stroke-width="1.2"/>';}
  for(var j=0;j<=ym;j++){s+='<line x1="'+fmt(X(0),1)+'" y1="'+fmt(Y(j),1)+'" x2="'+fmt(X(xm),1)+'" y2="'+fmt(Y(j),1)+'" stroke="'+FIG_SHADE+'" stroke-width="1.2"/>';}
  s+='<line x1="'+fmt(X(0),1)+'" y1="'+fmt(Y(0),1)+'" x2="'+fmt(X(xm),1)+'" y2="'+fmt(Y(0),1)+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  s+='<line x1="'+fmt(X(0),1)+'" y1="'+fmt(Y(0),1)+'" x2="'+fmt(X(0),1)+'" y2="'+fmt(Y(ym),1)+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  s+='<line x1="'+fmt(X(x1),1)+'" y1="'+fmt(Y(y1),1)+'" x2="'+fmt(X(x2),1)+'" y2="'+fmt(Y(y1),1)+'" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+='<line x1="'+fmt(X(x2),1)+'" y1="'+fmt(Y(y1),1)+'" x2="'+fmt(X(x2),1)+'" y2="'+fmt(Y(y2),1)+'" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+='<line x1="'+fmt(X(x1),1)+'" y1="'+fmt(Y(y1),1)+'" x2="'+fmt(X(x2),1)+'" y2="'+fmt(Y(y2),1)+'" stroke="'+FIG_ACC+'" stroke-width="2.4"/>';
  s+='<circle cx="'+fmt(X(x1),1)+'" cy="'+fmt(Y(y1),1)+'" r="3.6" fill="'+FIG_INK+'"/>';
  s+='<circle cx="'+fmt(X(x2),1)+'" cy="'+fmt(Y(y2),1)+'" r="3.6" fill="'+FIG_INK+'"/>';
  s+=_txt(X(x1)-4,Y(y1)+18,"("+x1+", "+y1+")",11.5,true);
  s+=_txt(X(x2)+6,Y(y2)-14,"("+x2+", "+y2+")",11.5,true);
  s+=_txt((X(x1)+X(x2))/2-13,(Y(y1)+Y(y2))/2-10,"?",14,true);
  return s+'</svg>';
}
function m8TwoLaddersSVG(foot,h1,h2,lab1,lab2,labFoot){
  var sc=Math.min(118/Math.max(h2,1),185/Math.max(foot,1));
  var ox=92,oy=172,fx=ox+foot*sc,t1=oy-h1*sc,t2=oy-h2*sc;
  var s='<svg viewBox="0 0 330 200" width="330" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: two ladders leaning against a wall from the same distance">';
  s+='<line x1="'+ox+'" y1="'+fmt(t2-16,1)+'" x2="'+ox+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="3"/>';
  s+='<line x1="66" y1="'+oy+'" x2="'+fmt(fx+22,1)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polyline points="'+(ox+11)+','+oy+' '+(ox+11)+','+(oy-11)+' '+ox+','+(oy-11)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
  s+='<line x1="'+ox+'" y1="'+fmt(t1,1)+'" x2="'+fmt(fx,1)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="2.2"/>';
  s+='<line x1="'+ox+'" y1="'+fmt(t2,1)+'" x2="'+fmt(fx,1)+'" y2="'+oy+'" stroke="'+FIG_ALT+'" stroke-width="2.2"/>';
  s+=_txt((ox+fx)/2+16,(t1+oy)/2+7,lab1,12.5,false);
  s+=_txt((ox+fx)/2+16,(t2+oy)/2-9,lab2,12.5,false);
  s+=_txt((ox+fx)/2,oy+17,labFoot,12.5,false);
  return s+'</svg>';
}
function m8BoxLabSVG(labL,labW,labH,open){
  var s='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right rectangular prism">';
  s+='<polygon points="70,75 120,37 230,37 180,75" fill="'+(open?"none":FIG_SHADE)+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="180,75 230,37 230,117 180,155" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="70" y="75" width="110" height="80" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(!open){s+='<line x1="120" y1="37" x2="120" y2="117" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';}
  if(labL){s+=_txt(125,172,labL,13,false);}
  if(labH){s+=_txt(56,115,labH,13,false);}
  if(labW){s+=_txt(212,26,labW,13,false);}
  return s+'</svg>';
}
function m8CylLabSVG(labTop,labH,useD,open){
  var s='<svg viewBox="0 0 300 200" width="300" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right cylinder">';
  s+='<ellipse cx="150" cy="52" rx="56" ry="16" fill="'+(open?"none":FIG_SHADE)+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<path d="M 94 52 L 94 148 A 56 16 0 0 0 206 148 L 206 52" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(labTop){
    if(useD){s+='<line x1="94" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';s+=_txt(150,30,labTop,13,false);}
    else{s+='<line x1="150" y1="52" x2="206" y2="52" stroke="'+FIG_INK+'" stroke-width="1.6"/>';s+=_txt(178,40,labTop,13,false);}
  }
  if(labH){s+=_txt(224,104,labH,13,false);}
  return s+'</svg>';
}
function m8CylBaseSVG(labBase,labH){
  var s='<svg viewBox="0 0 300 200" width="300" height="200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right cylinder with the area of its base marked">';
  s+='<ellipse cx="150" cy="52" rx="56" ry="16" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<path d="M 94 52 L 94 148 A 56 16 0 0 0 206 148 L 206 52" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(labBase){s+=_txt(150,52,labBase,11,true);}
  if(labH){s+=_txt(224,104,labH,13,false);}
  return s+'</svg>';
}
function m8TriPrismLabSVG(labA,labB,labL){
  var s='<svg viewBox="0 0 310 190" width="310" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right triangular prism">';
  s+='<polygon points="150,120 240,120 150,40" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="60,150 150,120 150,40 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="60,150 150,150 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<line x1="150" y1="150" x2="150" y2="120" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  s+='<line x1="240" y1="120" x2="150" y2="150" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
  if(labB){s+=_txt(105,166,labB,13,false);}
  if(labA){s+=_txt(44,110,labA,13,false);}
  if(labL){s+=_txt(198,32,labL,13,false);}
  return s+'</svg>';
}
function m8PrismBaseSVG(kind,labBase,labH){
  if(kind==="cyl"){return m8CylBaseSVG(labBase,labH);}
  if(kind==="rect"){
    var s='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right prism with the area of its base marked">';
    s+='<polygon points="70,75 120,37 230,37 180,75" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<polygon points="180,75 230,37 230,117 180,155" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="70" y="75" width="110" height="80" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<line x1="120" y1="37" x2="120" y2="117" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
    if(labBase){s+=_txt(150,56,labBase,11,true);}
    if(labH){s+=_txt(56,115,labH,13,false);}
    return s+'</svg>';
  }
  if(kind==="tri"){
    var t='<svg viewBox="0 0 310 190" width="310" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right triangular prism with the area of its base marked">';
    t+='<polygon points="150,120 240,120 150,40" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    t+='<polygon points="60,150 150,120 150,40 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    t+='<polygon points="60,150 150,150 60,70" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    t+='<line x1="150" y1="150" x2="150" y2="120" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
    t+='<line x1="240" y1="120" x2="150" y2="150" stroke="'+FIG_INK+'" stroke-width="1.4" stroke-dasharray="5 4"/>';
    if(labBase){t+=_txt(182,94,labBase,11,true);}
    if(labH){t+=_txt(198,32,labH,13,false);}
    return t+'</svg>';
  }
  var g='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a right prism with the area of its base marked">';
  g+='<polygon points="115,72 195,57 210,137 130,157" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  g+='<polygon points="70,44 150,29 165,109 85,129" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  g+='<line x1="115" y1="72" x2="70" y2="44" stroke="'+FIG_INK+'" stroke-width="2"/>';
  g+='<line x1="195" y1="57" x2="150" y2="29" stroke="'+FIG_INK+'" stroke-width="2"/>';
  g+='<line x1="210" y1="137" x2="165" y2="109" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(labBase){g+=_txt(163,108,labBase,11,true);}
  if(labH){g+=_txt(84,44,labH,13,false);}
  return g+'</svg>';
}
function m8NetAreaSVG(top,front,side){
  var s='<svg viewBox="0 0 300 212" width="300" height="212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: the net of a right rectangular prism with the area of each face marked">';
  s+='<rect x="110" y="60" width="70" height="46" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="40" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="180" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="14" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="106" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="152" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=_txt(145,83,top+" cm²",11,true);
  s+=_txt(145,37,front+" cm²",11,false);
  s+=_txt(145,129,front+" cm²",11,false);
  s+=_txt(75,83,side+" cm²",11,false);
  s+=_txt(215,83,side+" cm²",11,false);
  s+=_txt(145,175,top+" cm²",11,false);
  return s+'</svg>';
}
function m8NetPlainSVG(kind,labR){
  var HH=(kind==="rect")?212:190;
  var s='<svg viewBox="0 0 300 '+HH+'" width="300" height="'+HH+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a net laid flat">';
  if(kind==="rect"){
    s+='<rect x="110" y="60" width="70" height="46" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="40" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="180" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="14" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="106" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="110" y="152" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  } else if(kind==="tri"){
    s+='<rect x="30" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="96" y="70" width="66" height="44" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="162" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<polygon points="96,70 162,70 129,30" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<polygon points="96,114 162,114 129,154" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  } else if(kind==="cyl"){
    s+='<rect x="80" y="62" width="140" height="56" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<circle cx="150" cy="34" r="26" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<circle cx="150" cy="146" r="26" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  } else if(kind==="inctri"){
    s+='<rect x="30" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="96" y="70" width="66" height="44" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<rect x="162" y="70" width="66" height="44" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  } else {
    s+='<rect x="80" y="62" width="140" height="56" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+='<circle cx="150" cy="34" r="26" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    if(labR){s+='<line x1="150" y1="34" x2="176" y2="34" stroke="'+FIG_INK+'" stroke-width="1.4"/>';s+=_txt(198,30,labR,12,false);}
  }
  return s+'</svg>';
}
function m8LayersSVG(labBase,labH,n){
  var s='<svg viewBox="0 0 320 195" width="320" height="195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a prism built from stacked layers">';
  s+='<polygon points="105,66 121,49 231,49 215,66" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  for(var i=0;i<n;i++){var y=66+i*17;s+='<rect x="105" y="'+y+'" width="110" height="17" fill="'+(i%2?FIG_SHADE:"none")+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';}
  if(labBase){s+=_txt(160,66+n*17+18,labBase,12,true);}
  if(labH){s+=_txt(252,66+n*17/2,labH,12.5,false);}
  return s+'</svg>';
}
function m8TwoBaseSVG(labP,labQ){
  var s='<svg viewBox="0 0 330 195" width="330" height="195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: two prisms with the same height and different bases">';
  s+='<polygon points="34,78 48,61 102,61 88,78" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="34" y="78" width="54" height="72" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="88,78 102,61 102,133 88,150" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="168,78 182,61 290,61 276,78" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="168" y="78" width="108" height="72" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="276,78 290,61 290,133 276,150" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=_txt(68,40,"P",14,true);
  s+=_txt(229,40,"Q",14,true);
  if(labP){s+=_txt(68,168,labP,11.5,true);}
  if(labQ){s+=_txt(229,168,labQ,11.5,true);}
  return s+'</svg>';
}
function m8TanksSVG(sets,names){
  var s='<svg viewBox="0 0 330 180" width="330" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: four storage tanks with their dimensions">';
  for(var i=0;i<4;i++){
    var ox=i*82+6;
    s+='<polygon points="'+(ox+8)+',70 '+(ox+20)+',54 '+(ox+72)+',54 '+(ox+60)+',70" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
    s+='<rect x="'+(ox+8)+'" y="70" width="52" height="54" fill="none" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
    s+='<polygon points="'+(ox+60)+',70 '+(ox+72)+',54 '+(ox+72)+',108 '+(ox+60)+',124" fill="none" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
    s+=_txt(ox+40,36,names[i],10.5,true);
    s+=_txt(ox+40,142,sets[i][0]+" × "+sets[i][1]+" × "+sets[i][2],9,false);
    s+=_txt(ox+40,158,"cm",9,false);
  }
  return s+'</svg>';
}
function m8PolyRowSVG(items){
  var cw=320/items.length;
  var s='<svg viewBox="0 0 320 125" width="320" height="125" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: regular polygons">';
  for(var i=0;i<items.length;i++){
    var n=items[i][0],cx=cw*i+cw/2,cy=55,R=Math.min(30,cw/2-9),pts=[];
    for(var k=0;k<n;k++){var t=-Math.PI/2+k*2*Math.PI/n;pts.push(fmt(cx+R*Math.cos(t),1)+","+fmt(cy+R*Math.sin(t),1));}
    s+='<polygon points="'+pts.join(" ")+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    if(items[i][1]){s+=_txt(cx,106,items[i][1],12,false);}
  }
  return s+'</svg>';
}
function m8NotchSquareSVG(){
  var s='<svg viewBox="0 0 280 170" width="280" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a square tile with a triangular notch cut from one side and the same triangle added to the opposite side">';
  s+='<polygon points="75,25 195,25 195,65 222,85 195,105 195,145 75,145 75,105 102,85 75,65" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  return s+'</svg>';
}

/* ----- bank-u1.js ----- */
// Math 8 Unit 1 Square Roots and the Pythagorean Theorem question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 8 to 377).
// CRMARKS: u1-calc-approx=3
// CRMARKS: u1-diagonal-square=3
// CRMARKS: u1-hypotenuse=3
// CRMARKS: u1-ladder-context=2
// CRMARKS: u1-missing-leg=3
// CRMARKS: u1-square-plot-perimeter=2
// CRMARKS: u1-triple-find=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-square-of-number=2
// CRMARKS: u1-sqrt-perfect=2
// CRMARKS: u1-perfect-square-region=2
// CRMARKS: u1-factors-root=2
// CRMARKS: u1-estimate-between=2
// CRMARKS: u1-why-approx=2
// CRMARKS: u1-pythag-model=2
// CRMARKS: u1-is-right=2
// CRMARKS: u1-right-test-decide=3
// CRMARKS: u1-best-estimate=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-square-of-number=a
// BIMODAL: u1-sqrt-perfect=a
// BIMODAL: u1-perfect-square-region=a
// BIMODAL: u1-factors-root=a
// BIMODAL: u1-estimate-between=a
// BIMODAL: u1-why-approx=b
// BIMODAL: u1-pythag-model=a
// BIMODAL: u1-is-right=a
// BIMODAL: u1-right-test-decide=b
// BIMODAL: u1-best-estimate=a
// Level 2 depth build, December 3, 2026 (parallel Level 2 lane): seven new Level 2 entries, one for each Unit 1 code a single Level 1 entry carried (3.20, 5.1, 5.3, 6.31, 6.33, 9.1, 9.2).
// CRMARKS: u1-prime-factor-square=3
// CRMARKS: u1-factor-count=2
// CRMARKS: u1-two-squares-area=2
// CRMARKS: u1-root-between-conditions=2
// CRMARKS: u1-rounded-root-check=2
// CRMARKS: u1-squares-on-sides=3
// CRMARKS: u1-not-right-check=3
// BIMODAL: u1-prime-factor-square=b
// BIMODAL: u1-root-between-conditions=a
// BIMODAL: u1-rounded-root-check=b
// BIMODAL: u1-not-right-check=b
/* Unit 1: Square Roots and the Pythagorean Theorem */
function u1d3(val,cands){var out=[];for(var i=0;i<cands.length;i++){var c=cands[i];if(c!==val&&c>0&&out.indexOf(c)<0){out.push(c);}if(out.length===3){break;}}return out;}
function u1nonSquare(lo,hi){var n=ri(lo,hi);var t=0;while(Math.floor(Math.sqrt(n))*Math.floor(Math.sqrt(n))===n&&t<80){n=ri(lo,hi);t++;}if(Math.floor(Math.sqrt(n))*Math.floor(Math.sqrt(n))===n){n=lo+1;while(Math.floor(Math.sqrt(n))*Math.floor(Math.sqrt(n))===n){n++;}}return n;}
function u1r1(x){return Math.round(x*10)/10;}
function u1gridSVG(s){
  var cell=(s>10)?14:22,pad=26,W=s*cell+2*pad,H=s*cell+2*pad+8,out="";
  out+='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square region '+s+' units by '+s+' units">';
  out+='<rect x="'+pad+'" y="'+pad+'" width="'+(s*cell)+'" height="'+(s*cell)+'" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  for(var i=1;i<s;i++){out+='<line x1="'+(pad+i*cell)+'" y1="'+pad+'" x2="'+(pad+i*cell)+'" y2="'+(pad+s*cell)+'" stroke="'+FIG_INK+'" stroke-width="0.7"/>';out+='<line x1="'+pad+'" y1="'+(pad+i*cell)+'" x2="'+(pad+s*cell)+'" y2="'+(pad+i*cell)+'" stroke="'+FIG_INK+'" stroke-width="0.7"/>';}
  out+=_txt(pad+s*cell/2,pad-12,s+" units",12,true);
  out+=_txt(10,pad+s*cell/2,s+"",12,true);
  return out+'</svg>';
}
function u1numLineSVG(lo,hi){
  var W=320,H=70,x0=35,x1=285,out="";
  function X(v){return x0+(v-lo)/(hi-lo)*(x1-x0);}
  out+='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line from '+lo+' to '+hi+'">';
  out+='<line x1="'+x0+'" y1="38" x2="'+x1+'" y2="38" stroke="'+FIG_INK+'" stroke-width="2"/>';
  for(var v=lo;v<=hi;v++){out+='<line x1="'+X(v)+'" y1="32" x2="'+X(v)+'" y2="44" stroke="'+FIG_INK+'" stroke-width="1.6"/>';out+=_txt(X(v),58,String(v),12,false);}
  return out+'</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-ladder-context
// CONTEXT: u1-diagonal-square
// CONTEXT: u1-square-plot-perimeter
// CONTEXT: u1-two-squares-area
// CONTEXT: u1-square-of-number
E("u1-square-of-number", 1, ["5.3"], 1, "gen", function(){
  var n=ri(3,25); var sq=n*n;
  var ds=u1d3(sq,[2*n,sq+n,sq-n,(n+1)*(n+1),(n-1)*(n-1),sq+10]);
  var opts=ds.map(function(d){return {t:String(d), fb:"That is not "+n+" times "+n+": multiply the number by itself."};});
  var mode=pick(["plain","tile","product"]);
  var prompt=(mode==="plain")?("What is \\("+n+"^{2}\\)?"):((mode==="tile")?("A square tile has sides of "+n+" cm. What is the area of the tile, in square centimetres?"):("What is the value of \\("+n+" \\times "+n+"\\)?"));
  return mcq(prompt, {t:String(sq), fb:"Yes: "+n+" times "+n+" equals "+sq+"."}, opts,
    "Squaring means multiplying the number by itself: \\[ \\begin{aligned} "+n+"^{2} &= "+n+" \\times "+n+" \\\\ &= "+sq+" \\end{aligned} \\] The square is <b>"+sq+"</b>.",
    {n:n, mode:mode});
}, ["Squaring a number means multiplying it by itself.", "Write the number times itself and multiply."]);

E("u1-sqrt-perfect", 1, ["5.2"], 1, "gen", function(){
  var r=ri(2,20); var n=r*r;
  var ds=u1d3(r,[r+1,r-1,r+2,Math.max(r-2,1),r+3]);
  var opts=ds.map(function(d){return {t:String(d), fb:fmt(d)+" squared is "+(d*d)+", not "+n+": try another value."};});
  var mode=pick(["plain","area","pairs"]);
  var prompt=(mode==="plain")?("What is \\(\\sqrt{"+n+"}\\)?"):((mode==="area")?("A square has an area of "+n+" square centimetres. What is its side length, in centimetres?"):("A number multiplied by itself gives "+n+". What is the number?"));
  var q=mcq(prompt, {t:String(r), fb:"Yes: "+r+" times "+r+" equals "+n+"."}, opts,
    "Find the number that multiplies by itself to give "+n+": \\[ \\begin{aligned} "+r+" \\times "+r+" &= "+n+" \\\\ \\sqrt{"+n+"} &= "+r+" \\end{aligned} \\] The square root is <b>"+r+"</b>.",
    {r:r, n:n, mode:mode});
  q.figure=u1gridSVG(r);
  return q;
}, ["Think of the number that multiplies by itself to give the value under the root sign.", "Test small squares in order until one equals the number shown."]);

E("u1-perfect-square-region", 1, ["3.19"], 1, "gen", function(){
  var s=ri(2,14); var area=s*s;
  var ds=u1d3(area,[2*s,area+s,area-s,(s+1)*(s+1)]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Count the rows and columns: the region has "+s+" rows of "+s+" squares."};});
  var ctx=pick(["a square region built from small squares","a square patio built from paving stones in a grid","a square quilt block sewn from small squares","a square garden bed marked out in a grid"]);
  var q=mcq("The diagram shows "+ctx+". How many small squares are in the region?", {t:String(area), fb:"Yes: "+s+" rows with "+s+" squares in each row gives "+area+"."}, opts,
    "The region is "+s+" squares along each side, so it is a square array: \\[ \\begin{aligned} \\text{total} &= "+s+" \\times "+s+" \\\\ &= "+area+" \\end{aligned} \\] The region holds <b>"+area+" small squares</b>, so "+area+" is shown as the perfect square \\("+s+"^{2}\\).",
    {s:s});
  q.figure=u1gridSVG(s);
  return q;
}, ["A square region has the same number of squares along each side.", "Count the squares along one side, then multiply that count by itself."]);

E("u1-is-perfect-square", 1, ["3.20"], 1, "gen", function(){
  if(pick(["yes","no"])==="yes"){
    var r=ri(4,16); var n=r*r;
    var ds=[n+1,n-1,n+2];
    var opts=ds.map(function(d){return {t:String(d), fb:d+" lies between neighbouring squares, so no whole number squares to it."};});
    return mcq("Which number is a perfect square?", {t:String(n), fb:"Yes: "+r+" times "+r+" equals "+n+"."}, opts,
      "Only one value is a whole number times itself: \\("+r+" \\times "+r+" = "+n+"\\). The perfect square is <b>"+n+"</b>.",
      {mode:"yes", n:n});
  }
  var k=ri(4,15); var n=k*k+ri(1,2*k-1);
  return mcq("Which statement about the number "+n+" is correct?",
    {t:n+" lies between the squares "+(k*k)+" and "+((k+1)*(k+1))+", so it is not a perfect square", fb:"Yes: "+n+" sits between two neighbouring squares, so no whole number squares to it."},
    [{t:n+" is a perfect square, since it is close to the square "+(k*k), fb:"Close is not equal: a perfect square must be a whole number times itself exactly."},
     {t:n+" is a perfect square, since it ends in a digit that squares can end in", fb:"The last digit alone cannot prove it: compare with the neighbouring squares."},
     {t:n+" lies between the squares "+((k+1)*(k+1))+" and "+((k+2)*(k+2))+", so it is not a perfect square", fb:"Check the bracket: "+n+" is below "+((k+1)*(k+1))+", so that pair is too high."}],
    "The squares near "+n+" are \\("+k+"^{2} = "+(k*k)+"\\) and \\("+(k+1)+"^{2} = "+((k+1)*(k+1))+"\\). Since "+n+" lies between them, no whole number squares to it. The correct statement is <b>"+n+" is not a perfect square</b>.",
    {mode:"no", n:n});
}, ["A perfect square is a whole number multiplied by itself.", "List the squares near each value and check which values appear in the list."]);

E("u1-factors-root", 1, ["5.1"], 1, "gen", function(){
  var r=ri(4,16); var n=r*r;
  var facs=[]; for(var d=1;d<=n;d++){ if(n%d===0){facs.push(d);} }
  var others=facs.filter(function(d){return d!==r;});
  var wrong=pick(others);
  var opts=[
    {t:String(wrong), fb:wrong+" is a factor, but "+wrong+" times "+wrong+" is not "+n+", so it is not the square root."},
    {t:String(n), fb:n+" is a factor, but a square root must multiply by itself to give "+n+"."},
    {t:String(2*r===n?n+1:2*r), fb:"Check the factor pairs: a square root pairs with itself."}
  ];
  var seenOpts={}; var clean=[]; opts.forEach(function(o){if(o.t!==String(r)&&!seenOpts[o.t]){seenOpts[o.t]=1;clean.push(o);}});
  while(clean.length<3){var cand=String(ri(2,20)); if(cand!==String(r)&&!seenOpts[cand]){seenOpts[cand]=1;clean.push({t:cand, fb:"That value does not pair with itself to give "+n+"."});}}
  var fmode=pick(["pairs","which","area","def"]);
  var fprompt=(fmode==="pairs")?(n+" has factor pairs that multiply to "+n+". Which factor is the square root of "+n+"?"):((fmode==="which")?("Which factor of "+n+" is its square root?"):((fmode==="area")?("A square with area "+n+" has whole-number side lengths among the factors of "+n+". Which factor gives the side length?"):("The factors of "+n+" can be listed in pairs. Which factor is the square root of "+n+"?")));
  return mcq(fprompt, {t:String(r), fb:"Yes: "+r+" pairs with itself, since "+r+" times "+r+" equals "+n+"."}, clean.slice(0,3),
    "List the factor pairs of "+n+". Every pair has two different factors except one: \\("+r+" \\times "+r+" = "+n+"\\). A square root is the factor that pairs with itself. The square root is <b>"+r+"</b>.",
    {r:r, n:n});
}, ["A square root is the factor that multiplies by itself to give the number.", "Write out the factor pairs and find the pair where both factors are the same."]);

E("u1-estimate-between", 1, ["6.30"], 1, "gen", function(){
  var n=u1nonSquare(10,200); var k=Math.floor(Math.sqrt(n));
  var pairs=[[k,k+1],[k-1,k],[k+1,k+2],[k+2,k+3]];
  var opts=pairs.slice(1).map(function(pr){return {t:pr[0]+" and "+pr[1], fb:"Square both numbers: "+n+" does not lie between their squares."};});
  var q=mcq("The square root of "+n+" is between which two whole numbers?", {t:k+" and "+(k+1), fb:"Yes: "+n+" lies between "+(k*k)+" and "+((k+1)*(k+1))+"."}, opts,
    "Use the perfect squares on each side as benchmarks: \\[ \\begin{aligned} "+k+"^{2} &= "+(k*k)+" \\\\ "+(k+1)+"^{2} &= "+((k+1)*(k+1))+" \\end{aligned} \\] Since "+(k*k)+" is less than "+n+", which is less than "+((k+1)*(k+1))+", the root lies between <b>"+k+" and "+(k+1)+"</b>.",
    {n:n, k:k});
  q.figure=u1numLineSVG(Math.max(k-1,0),k+2);
  return q;
}, ["Find the perfect squares just below and just above the number.", "Square whole numbers in order until their squares bracket the number."]);

E("u1-root-between-numbers", 1, ["6.31"], 1, "gen", function(){
  var a=ri(2,14); var b=a+ri(1,2);
  var m=a*a+ri(1,(b*b-a*a)-1);
  var opts=[{t:String(a*a), fb:"Its square root is exactly "+a+", an endpoint rather than a value between."},
            {t:String(b*b), fb:"Its square root is exactly "+b+", an endpoint rather than a value between."},
            {t:String(b*b+ri(2,15)), fb:"Its square root is greater than "+b+": square the endpoints to check."}];
  return mcq("Which number has a square root between "+a+" and "+b+"?", {t:String(m), fb:"Yes: "+m+" lies between "+(a*a)+" and "+(b*b)+"."}, opts,
    "Square the endpoints to turn the question into a range: \\[ \\begin{aligned} "+a+"^{2} &= "+(a*a)+" \\\\ "+b+"^{2} &= "+(b*b)+" \\end{aligned} \\] Only "+m+" lies between those squares. The number is <b>"+m+"</b>.",
    {a:a, b:b, m:m});
}, ["Square the two given numbers to get a range for the number itself.", "Check which candidate falls between the two squares."]);

E("u1-calc-approx", 1, ["6.32"], 1, "gen", function(){
  var n=u1nonSquare(11,300);
  var ans=u1r1(Math.sqrt(n));
  return numq("Use a calculator to find \\(\\sqrt{"+n+"}\\), to one decimal place.", ans, 0.05,
    "A calculator gives a long decimal: \\[ \\begin{aligned} \\sqrt{"+n+"} &\\approx "+fmt(Math.sqrt(n))+" \\\\ &\\approx "+fmt(ans)+" \\end{aligned} \\] To one decimal place, the square root is <b>"+fmt(ans)+"</b>.",
    {n:n});
}, ["Enter the number and use the square root key on a calculator.", "Read the display, then round to one decimal place."]);

E("u1-why-approx", 1, ["6.33"], 1, "var", varset([
  function(){
    return mcq("A calculator shows \\(\\sqrt{5} \\approx 2.2360679\\). Why is the value on the screen an approximation?",
      {t:"Squaring 2.2360679 does not give exactly 5, only very close to 5", fb:"Right: the display is rounded, so its square misses 5 slightly."},
      [{t:"The calculator made an arithmetic mistake while finding the root", fb:"The calculator works properly: the limit is the size of the display."},
       {t:"The value is exact because it shows seven decimal places on screen", fb:"Many places still means rounded: the digits continue beyond them."},
       {t:"The number 5 has no square root, so the screen shows a rough guess", fb:"5 does have a square root: its decimal just never ends."}],
      "Squaring the screen value gives a result close to 5 but not equal to 5, because the true value continues past the display. The screen value is <b>an approximation because it is rounded</b>.",
      {mode:"sqrt5"});
  },
  function(){
    return mcq("A student says the exact value of \\(\\sqrt{11}\\) is 3.31662479, the value on the calculator screen. Why is the student wrong?",
      {t:"The true value has decimal digits that continue past the digits shown", fb:"Right: the screen shows only the first digits, rounded."},
      [{t:"The calculator rounded the last digit the wrong way on the screen", fb:"Either rounding direction still cuts the value off: that is the point."},
       {t:"The exact value of the root is 3.3, with only one decimal place", fb:"Roots do not stop at one place: this one keeps going."},
       {t:"The student copied the digits from the screen in the wrong order", fb:"The digits were copied fine: the value itself is incomplete."}],
      "The decimal for \\(\\sqrt{11}\\) never ends, so a screen can show only its first digits, rounded. The student is wrong because <b>the true value continues past the display</b>.",
      {mode:"sqrt11"});
  },
  function(){
    return mcq("For a project, a student uses 4.47 as the value of \\(\\sqrt{20}\\). Why is 4.47 called an approximation?",
      {t:"It is the true value rounded to two decimal places, not the full value", fb:"Right: 4.47 squared is 19.9809, close to 20 but not equal."},
      [{t:"It is an approximation because it was found with a calculator in class", fb:"The tool does not decide it: the rounding is what matters."},
       {t:"It is exact, since two decimal places are enough for the project work", fb:"Enough for a project can still be rounded rather than exact."},
       {t:"It is an approximation because the number 20 has no square root at all", fb:"20 does have a root: it just never terminates or repeats."}],
      "\\(4.47 \\times 4.47 = 19.9809\\), which is close to 20 but not equal to it. The value 4.47 is <b>an approximation because it is the true root rounded to two decimal places</b>.",
      {mode:"sqrt20"});
  }
]), ["Ask whether squaring the shown value gives back the starting number exactly.", "Square the shown value and compare it with the number under the root sign."]);

E("u1-pythag-model", 1, ["9.1"], 1, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]);
  var kk=ri(1,4); var tr=[base[0]*kk,base[1]*kk,base[2]*kk];
  if(pick(["ab","ba"])==="ba"){ var tmp=tr[0]; tr[0]=tr[1]; tr[1]=tmp; }
  var a=tr[0], b=tr[1], c=tr[2];
  var punit=pick(["cm","m"]);
  var correct="\\("+a+"^{2} + "+b+"^{2} = "+c+"^{2}\\)";
  var opts=[
    {t:"\\("+a+" + "+b+" = "+c+"\\)", fb:"The theorem uses squares of the sides, not the sides themselves."},
    {t:"\\("+a+"^{2} + "+c+"^{2} = "+b+"^{2}\\)", fb:"The hypotenuse squared stands alone: here "+c+" is the hypotenuse."},
    {t:"\\("+c+"^{2} - "+a+"^{2} = "+a+"^{2}\\)", fb:"Both legs are squared and added: check which sides are the legs."}
  ];
  var q=mcq("A right triangle has legs of "+a+" "+punit+" and "+b+" "+punit+" and a hypotenuse of "+c+" "+punit+", as shown. Which equation models the Pythagorean theorem for this triangle?", {t:correct, fb:"Yes: the squares of the two legs add to the square of the hypotenuse."}, opts,
    "The theorem says the squares of the legs add to the square of the hypotenuse: \\[ \\begin{aligned} "+a+"^{2} + "+b+"^{2} &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+(c*c)+" \\\\ &= "+c+"^{2} \\end{aligned} \\] The modelling equation is <b>\\("+a+"^{2} + "+b+"^{2} = "+c+"^{2}\\)</b>.",
    {a:a, b:b, c:c});
  q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" "+punit,b+" "+punit,a+" "+punit]});
  return q;
}, ["The hypotenuse is the longest side, opposite the right angle.", "Square each leg, add them, and set the sum equal to the hypotenuse squared."]);

E("u1-hypotenuse", 1, ["9.12"], 1, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37]]);
  var kk=ri(1,4); var tr=[base[0]*kk,base[1]*kk,base[2]*kk];
  var a=tr[0], b=tr[1], c=tr[2];
  var unit=pick(["cm","m"]);
  var q=numq("A right triangle has legs of "+a+" "+unit+" and "+b+" "+unit+", as shown in the diagram. Find the length of the hypotenuse, in "+unit+".", c, 0.01,
    "Use the Pythagorean theorem, with the hypotenuse as the unknown: \\[ \\begin{aligned} c^{2} &= "+a+"^{2} + "+b+"^{2} \\\\ &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+(c*c)+" \\\\ c &= "+c+" \\end{aligned} \\] The hypotenuse is <b>"+c+" "+unit+"</b>.",
    {a:a, b:b, c:c});
  q.figure=triSVG(c,b,a,{L:["A","B","C"],side:["?",b+" "+unit,a+" "+unit]});
  return q;
}, ["The hypotenuse is opposite the right angle and is found from the two legs.", "Square both legs and add, then take the square root of the sum."]);

E("u1-missing-leg", 1, ["9.12"], 1, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
  var kk=ri(1,4); var tr=[base[0]*kk,base[1]*kk,base[2]*kk];
  var a=tr[0], b=tr[1], c=tr[2];
  var known=pick(["a","b"]); var knownLeg=(known==="a")?a:b; var unknown=(known==="a")?b:a;
  var unit=pick(["cm","m"]);
  var q=numq("A right triangle has a hypotenuse of "+c+" "+unit+" and one leg of "+knownLeg+" "+unit+", as shown in the diagram. Find the length of the other leg, in "+unit+".", unknown, 0.01,
    "Rearrange the theorem to solve for the missing leg: \\[ \\begin{aligned} b^{2} &= "+c+"^{2} - "+knownLeg+"^{2} \\\\ &= "+(c*c)+" - "+(knownLeg*knownLeg)+" \\\\ &= "+(unknown*unknown)+" \\\\ b &= "+unknown+" \\end{aligned} \\] The other leg is <b>"+unknown+" "+unit+"</b>.",
    {a:a, b:b, c:c, known:known});
  if(known==="a"){ q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" "+unit,"?",a+" "+unit]}); }
  else { q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" "+unit,b+" "+unit,"?"]}); }
  return q;
}, ["A missing leg is found by subtracting, not adding, the squares.", "Square the hypotenuse, subtract the square of the known leg, then take the square root."]);

E("u1-is-right", 1, ["9.13"], 1, "gen", function(){
  var isRight=pick([true,false]);
  var a,b,c;
  if(isRight){ var tr=pick([[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17]]); a=tr[0]; b=tr[1]; c=tr[2]; }
  else { a=ri(3,9); b=ri(4,12); c=ri(b+1,17); var t=0; while(a*a+b*b===c*c&&t<40){c++;t++;} }
  var sum=a*a+b*b, csq=c*c;
  var ansTxt=isRight?"Yes, it is a right triangle":"No, it is not a right triangle";
  var opts=isRight?[
    {t:"No, it is not a right triangle", fb:"Check the sums: the squares of the two shorter sides add to the square of the longest side."},
    {t:"It cannot be decided", fb:"Side lengths are enough: the theorem gives a yes or no test."},
    {t:"Yes, if the longest side is at the bottom", fb:"Position does not matter: only the side lengths decide."}
  ]:[
    {t:"Yes, it is a right triangle", fb:"Check the sums: "+(a*a)+" + "+(b*b)+" is "+sum+", which does not equal "+csq+"."},
    {t:"It cannot be decided", fb:"Side lengths are enough: the theorem gives a yes or no test."},
    {t:"Yes, since the sides are close to a triple", fb:"Close is not enough: the squares must match exactly."}
  ];
  var q=mcq("A triangle has sides of "+a+" cm, "+b+" cm and "+c+" cm, as shown. Is it a right triangle?", {t:ansTxt, fb:isRight?"Yes: "+(a*a)+" + "+(b*b)+" equals "+csq+".":"Right: "+(a*a)+" + "+(b*b)+" is "+sum+", not "+csq+"."}, opts,
    "Test the longest side against the other two: \\[ \\begin{aligned} "+a+"^{2} + "+b+"^{2} &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+sum+" \\\\ "+c+"^{2} &= "+csq+" \\end{aligned} \\] "+(isRight?"The two values are equal, so the triangle <b>is a right triangle</b>.":"The two values differ, so the triangle <b>is not a right triangle</b>."),
    {a:a, b:b, c:c, isRight:isRight});
  q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" cm",b+" cm",a+" cm"],nora:true});
  return q;
}, ["Square the two shorter sides and compare their sum with the square of the longest side.", "Add the squares of the two shorter sides first."]);

E("u1-only-right", 1, ["9.2"], 1, "var", varset([
  function(){
    var q=mcq("A triangle has sides of 4 cm, 6 cm and 8 cm. A student uses \\(4^{2} + 6^{2} = 8^{2}\\) to find a side and gets a wrong answer. Why did the method fail?",
      {t:"The theorem only works for right triangles, and this triangle is not right", fb:"Right: 16 + 36 is 52, not 64, so the triangle has no right angle."},
      [{t:"The student added the sides in the wrong order when using the theorem", fb:"Order of adding does not matter here: the triangle itself is the problem."},
       {t:"The theorem needs the sides to be measured in metres, not centimetres", fb:"Units do not limit the theorem: the shape of the triangle does."},
       {t:"The student should have used the two longest sides as the legs of the triangle", fb:"Swapping sides still cannot fix it: the triangle is not right."}],
      "\\(4^{2} + 6^{2} = 52\\), while \\(8^{2} = 64\\). The values differ, so the triangle has no right angle, and the theorem does not apply. The method failed because <b>the theorem only works for right triangles</b>.",
      {mode:"not-right"}); q.figure=triSVG(8,6,4,{L:["A","B","C"],side:["8 cm","6 cm","4 cm"]}); return q;
  },
  function(){
    return mcq("Which statement about the Pythagorean theorem is correct?",
      {t:"It connects the sides of right triangles only", fb:"Right: the relationship holds exactly when the triangle has a right angle."},
      [{t:"It connects the sides of every triangle, right or not", fb:"Test a 2, 3, 4 triangle: 4 + 9 is not 16, so it fails there."},
       {t:"It connects equilateral triangles only", fb:"An equilateral triangle has no right angle, so the theorem cannot apply."},
       {t:"It connects the sides of triangles drawn with the right angle at the top", fb:"Position does not matter: having a right angle is what matters."}],
      "For any triangle with no right angle, the squares fail to match, as \\(2^{2} + 3^{2} = 13 \\ne 16 = 4^{2}\\) shows. The correct statement is <b>it connects the sides of right triangles only</b>.",
      {mode:"statement"});
  },
  function(){
    var q=mcq("A triangle has sides of 5 cm, 5 cm and 9 cm. A student applies the square test to it. What does the test show?",
      {t:"The test shows it is not right, since 25 + 25 does not equal 81", fb:"Right: the test itself shows the triangle has no right angle."},
      [{t:"The theorem cannot be used because two sides are equal in length", fb:"Equal legs are fine in a right triangle: the squares are the test."},
       {t:"The theorem cannot be used because the sides are odd numbers", fb:"Odd sides are fine: 9, 12, 15 uses odd sides and is right."},
       {t:"The theorem cannot be used because the triangle is too large", fb:"Size does not matter: only the square relationship matters."}],
      "\\(5^{2} + 5^{2} = 50\\), while \\(9^{2} = 81\\). Since the values differ, the triangle is not right, so <b>the theorem does not apply to it as a right triangle</b>.",
      {mode:"isosceles"}); q.figure=triSVG(9,5,5,{L:["A","B","C"],side:["9 cm","5 cm","5 cm"]}); return q;
  }
]), ["Test the square relationship first before trusting the theorem.", "Square the two shorter sides and compare with the square of the longest side."]);

E("u1-triple-find", 1, ["9.14"], 1, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]]);
  var k=ri(2,5); var a=base[0]*k, b=base[1]*k, c=base[2]*k;
  var miss=pick(["a","b","c"]); var ans=(miss==="a")?a:(miss==="b")?b:c;
  var givenTxt=(miss==="a")?("one leg of "+b+" cm and a hypotenuse of "+c+" cm"):((miss==="b")?("one leg of "+a+" cm and a hypotenuse of "+c+" cm"):("legs of "+a+" cm and "+b+" cm"));
  var q=numq("A right triangle is a scaled copy of the "+base[0]+", "+base[1]+", "+base[2]+" triple, scaled by a factor of "+k+". It has "+givenTxt+". Find the missing side length, in centimetres.", ans, 0.01,
    "Scale every side of the triple by "+k+": \\[ \\begin{aligned} "+base[0]+" \\times "+k+" &= "+a+" \\\\ "+base[1]+" \\times "+k+" &= "+b+" \\\\ "+base[2]+" \\times "+k+" &= "+c+" \\end{aligned} \\] The missing side is <b>"+ans+" cm</b>.",
    {base:base, k:k, miss:miss,shape:({"c":"hypotenuse","a":"leg","b":"leg"})[(miss)]}); q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[(miss==="c"?"?":c+" cm"),(miss==="b"?"?":b+" cm"),(miss==="a"?"?":a+" cm")]}); return q;
}, ["Scaling a triple by the same factor keeps it a triple.", "Multiply each side of the base triple by the scale factor."]);

E("u1-ladder-context", 1, ["9.12"], 1, "gen", function(){
  var mode=pick(["reach","distance","foot"]);
  if(mode==="reach"){
    var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    var kk=ri(1,4); var tr=[base[0]*kk,base[1]*kk,base[2]*kk];
    var foot=tr[0], height=tr[1], lad=tr[2];
    var place=pick(["in St. John's","in Gander","in Corner Brook","in Clarenville"]);
    var q=numq("A ladder "+lad+" m long leans against a wall "+place+". Its foot stands "+foot+" m from the wall, and the wall meets the ground at a right angle. How high up the wall does the ladder reach, in metres?", height, 0.01,
      "The ladder is the hypotenuse: \\[ \\begin{aligned} h^{2} &= "+lad+"^{2} - "+foot+"^{2} \\\\ &= "+(lad*lad)+" - "+(foot*foot)+" \\\\ &= "+(height*height)+" \\\\ h &= "+height+" \\end{aligned} \\] The ladder reaches <b>"+height+" m</b> up the wall.",
      {mode:"reach",shape:"leg", foot:foot, height:height, lad:lad});
    q.figure=triSVG(lad,height,foot,{L:["A","B","C"],side:[lad+" m","?",foot+" m"]});
    return q;
  }
  if(mode==="foot"){
    var base3=pick([[3,4,5],[5,12,13],[8,15,17]]);
    var k3=ri(1,4); var ft=base3[0]*k3, ht=base3[1]*k3, ld=base3[2]*k3;
    var q3=numq("A support cable "+ld+" m long runs from the top of a pole to a point on level ground. The cable touches the ground level at the top of the pole, which is "+ht+" m tall, and the pole meets the ground at a right angle. How far from the base of the pole is the cable anchored, in metres?", ft, 0.01,
      "The cable is the hypotenuse: \\[ \\begin{aligned} f^{2} &= "+ld+"^{2} - "+ht+"^{2} \\\\ &= "+(ld*ld)+" - "+(ht*ht)+" \\\\ &= "+(ft*ft)+" \\\\ f &= "+ft+" \\end{aligned} \\] The anchor is <b>"+ft+" m</b> from the base.",
      {mode:"foot",shape:"leg", ft:ft, ht:ht, ld:ld});
    q3.figure=triSVG(ld,ht,ft,{L:["A","B","C"],side:[ld+" m",ht+" m","?"]});
    return q3;
  }
  var tr2=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
  var sc=ri(1,4); var east=tr2[0]*sc, north=tr2[1]*sc, hyp=tr2[2]*sc;
  var q2=numq("A ferry dock lies "+east+" km east and "+north+" km north of a harbour, in a straight line across open water at a right angle to both legs of the trip. What is the straight-line distance from the harbour to the dock, in kilometres?", hyp, 0.01,
    "The straight line is the hypotenuse: \\[ \\begin{aligned} d^{2} &= "+east+"^{2} + "+north+"^{2} \\\\ &= "+(east*east)+" + "+(north*north)+" \\\\ &= "+(hyp*hyp)+" \\\\ d &= "+hyp+" \\end{aligned} \\] The straight-line distance is <b>"+hyp+" km</b>.",
    {mode:"distance",shape:"hypotenuse", east:east, north:north, hyp:hyp});
  q2.figure=triSVG(hyp,north,east,{L:["A","B","C"],side:["?",north+" km",east+" km"]});
  return q2;
}, ["Draw the situation as a right triangle and mark the hypotenuse.", "Decide whether the unknown is a leg (subtract the squares) or the hypotenuse (add the squares)."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.13 names determining whether or not a given triangle is a right triangle by applying the Pythagorean theorem; the decide deals run that named test on near-triple sides, and the judge-the-claim deals are settled by recognizing the taught full-test correction (the two shorter squares must add to the longest square), the unit's standard incomplete-test caution. Indicator-wording ceiling and recognition test.
// LEVELBASIS: u1-right-test-decide=apply the converse Pythagorean test, or recognize why a partial check proves nothing (9.13)
E("u1-right-test-decide", 1, ["9.13"], 2, "gen", function(){
  var mode=pick(["close-call","claim","swap"]);
  if(mode==="swap"){
    var tb=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
    var ks=ri(1,4); var sa=tb[0]*ks, sb=tb[1]*ks, sc2=tb[2]*ks;
    var optsS=[{t:"Yes, since the longest was squared first", fb:"Order of writing does not matter: what matters is that the sum matches."},
               {t:"No, all sides must differ", fb:"Legs may be equal in some right triangles, and here the square test passes."},
               {t:"No, since a triple must be unscaled", fb:"Scaling a triple by "+ks+" keeps the square relationship true."}];
    var sunit=pick(["cm","m"]);
    var q=mcq("A triangle has sides of "+sa+" "+sunit+", "+sb+" "+sunit+" and "+sc2+" "+sunit+". A student tests it by computing \\("+sb+"^{2} + "+sa+"^{2}\\) and comparing with \\("+sc2+"^{2}\\). Is the triangle a right triangle?", {t:"Yes, it is a right triangle", fb:"Right: "+(sa*sa)+" + "+(sb*sb)+" equals "+(sc2*sc2)+"."}, optsS,
      "Add the squares of the two shorter sides: \\[ \\begin{aligned} "+sa+"^{2} + "+sb+"^{2} &= "+(sa*sa+sb*sb)+" \\\\ "+sc2+"^{2} &= "+(sc2*sc2)+" \\end{aligned} \\] The values match, so the triangle <b>is a right triangle</b>.",
      {mode:"swap", a:sa, b:sb, c:sc2}); q.figure=triSVG(sc2,sb,sa,{L:["A","B","C"],side:[sc2+" "+sunit,sb+" "+sunit,sa+" "+sunit],nora:true}); return q;
  }
  if(mode==="close-call"){
    var tr=pick([[6,8,10],[9,12,15],[12,16,20],[5,12,13],[8,15,17],[20,21,29]]);
    var a=tr[0], b=tr[1], c=tr[2]+pick([-1,1]);
    if(c<=b){c=tr[2]+1;}
    var isR=(a*a+b*b===c*c);
    var ansTxt=isR?"Yes, it is right":"No, it is not right";
    var other=isR?"No, it is not right":"Yes, it is right";
    var opts=[{t:other, fb:"Compute both sides: "+(a*a)+" + "+(b*b)+" is "+(a*a+b*b)+" and "+c+" squared is "+(c*c)+"."},
              {t:"Right only if it is marked", fb:"The lengths alone decide: the square test needs no drawing mark."},
              {t:"Not decidable", fb:"Nearly is decidable: the squares either match exactly or they do not."}];
    var cunit=pick(["m","cm"]);
    var q=mcq("A triangle has sides of "+a+" "+cunit+", "+b+" "+cunit+" and "+c+" "+cunit+". A classmate says it must be a right triangle because its sides are close to a familiar triple. Decide whether it is a right triangle.", {t:ansTxt, fb:"Right: "+(a*a)+" + "+(b*b)+" is "+(a*a+b*b)+", and "+c+" squared is "+(c*c)+"."}, opts,
      "Apply the test exactly: \\[ \\begin{aligned} "+a+"^{2} + "+b+"^{2} &= "+(a*a+b*b)+" \\\\ "+c+"^{2} &= "+(c*c)+" \\end{aligned} \\] "+(isR?"The values match, so it <b>is a right triangle</b>.":"The values do not match, so it is <b>not a right triangle</b>, even though it is close to a triple."),
      {mode:"close-call", a:a, b:b, c:c}); q.figure=triSVG(c,b,a,{L:["A","B","C"],side:[c+" "+cunit,b+" "+cunit,a+" "+cunit],nora:true}); return q;
  }
  var t2=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25]]);
  var kk2=ri(1,4); var a2=t2[0]*kk2, b2=t2[1]*kk2, c2=t2[2]*kk2;
  var opts2=[{t:"The claim is wrong: the longest side must be squared on its own first", fb:"Squaring a shorter side alone proves nothing about the triangle."},
             {t:"The claim is wrong: the sides must be added together before squaring", fb:"Adding first gives a different value, not the theorem test."},
             {t:"The claim is right: any matching square by itself proves a right angle", fb:"One square matching by itself is not the test: the sum must match."}];
  var q=mcq("To test whether a triangle with sides "+a2+", "+b2+" and "+c2+" is right, a student checks only that \\("+b2+"^{2} = "+(b2*b2)+"\\) and claims this proves a right angle. Judge the claim.",
    {t:"The claim is wrong: the two shorter squares must add to the longest square", fb:"Right: "+(a2*a2)+" + "+(b2*b2)+" equals "+(c2*c2)+", and that full test is what proves it."}, opts2,
    "The full test compares a sum with the longest square: \\[ \\begin{aligned} "+a2+"^{2} + "+b2+"^{2} &= "+(a2*a2)+" + "+(b2*b2)+" \\\\ &= "+(c2*c2)+" = "+c2+"^{2} \\end{aligned} \\] One square on its own proves nothing. The claim is <b>wrong: the two shorter squares must add to the longest square</b>.",
    {mode:"claim", a:a2, b:b2, c:c2}); q.figure=triSVG(c2,b2,a2,{L:["A","B","C"],side:[c2+"",b2+"",a2+""],nora:true}); return q;
}, ["Closeness to a triple is not proof: the squares must match exactly.", "Compute the sum of the two shorter squares and the longest square, then compare."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.30 names estimating a square root of a number that is not a perfect square using the roots of perfect squares as benchmarks; refining the bracket to one decimal place is the taught benchmark-and-test-tenths routine, and the options are decided by squaring the candidates. Indicator-wording ceiling.
// LEVELBASIS: u1-best-estimate=estimate a square root to one decimal place using perfect square benchmarks (6.30)
E("u1-best-estimate", 1, ["6.30"], 2, "gen", function(){
  var n=u1nonSquare(20,150); var root=Math.sqrt(n);
  var best=u1r1(root);
  var vals=[u1r1(best-0.4), best, u1r1(best+0.4), u1r1(best+0.8)];
  var uniq=[]; vals.forEach(function(v){if(v>0&&uniq.indexOf(v)<0){uniq.push(v);}});
  while(uniq.length<4){uniq.push(u1r1(best+uniq.length));}
  var opts=uniq.filter(function(v){return v!==best;}).slice(0,3).map(function(v){return {t:fmtF(v,1), fb:"Square it: "+fmt(v)+" squared is "+fmt(Math.round(v*v*100)/100)+", farther from "+n+" than the best choice."};});
  var q=mcq("Which value is the best estimate of \\(\\sqrt{"+n+"}\\), to one decimal place?", {t:fmt(best), fb:"Yes: "+fmt(best)+" squared is "+fmt(Math.round(best*best*100)/100)+", closest to "+n+"."}, opts,
    "Bracket the root first, then test nearby tenths: \\[ \\begin{aligned} \\sqrt{"+n+"} &\\approx "+fmt(root)+" \\\\ &\\approx "+fmt(best)+" \\end{aligned} \\] The best estimate is <b>"+fmt(best)+"</b>.",
    {n:n, best:best});
  var k=Math.floor(root);
  q.figure=u1numLineSVG(k,k+1);
  return q;
}, ["Bracket the root between two whole numbers first.", "Square the nearby one-decimal values and pick the square closest to the number."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.12 names determining the measure of the third side of a right triangle to solve a problem; the diagonal is one application of the theorem with both legs equal to the side. Indicator-wording ceiling.
// LEVELBASIS: u1-diagonal-square=find the diagonal of a square with the Pythagorean theorem (9.12)
E("u1-diagonal-square", 1, ["9.12"], 2, "gen", function(){
  var s=ri(4,20);
  var diag=u1r1(s*Math.sqrt(2));
  var ctx=pick(["A square garden plot in Corner Brook","A square field near Bay Roberts","A square skating rink in Mount Pearl","A square classroom rug in a St. John's school"]);
  var q=numq(ctx+" has sides of "+s+" m. A line runs straight across it from one corner to the opposite corner. Find the length of that line, to one decimal place, in metres.", diag, 0.06,
    "The path is the hypotenuse of a right triangle with both legs equal to "+s+": \\[ \\begin{aligned} d^{2} &= "+s+"^{2} + "+s+"^{2} \\\\ &= "+(s*s)+" + "+(s*s)+" \\\\ &= "+(2*s*s)+" \\\\ d &= \\sqrt{"+(2*s*s)+"} \\approx "+fmt(diag)+" \\end{aligned} \\] The path is <b>"+fmt(diag)+" m</b> long.",
    {s:s}); q.figure=m8RectDiagSVG(s,s,s+" m",s+" m","?"); return q;
}, ["Split the square along the path: it becomes a right triangle with two equal legs.", "Square the side, double it, then take the square root and round."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Two taught moves chained: the side is the square root of a perfect square area (5.2 names determining that root) and the perimeter is four times the side. No choice of approach and no second idea is required. Level 2 boundary.
// LEVELBASIS: u1-square-plot-perimeter=take the square root of the area, then multiply by four for the perimeter (5.2)
E("u1-square-plot-perimeter", 1, ["5.2"], 2, "gen", function(){
  var r=ri(5,20); var area=r*r; var per=4*r;
  var ctx=pick(["A square vegetable plot","A square quilt top","A square sandbox","A square photo print"]);
  var edge=pick(["Fencing is placed around all four sides of it. How many metres of fencing are needed?","A border is sewn around all four sides of it. How many metres of border are needed?","Edging is placed around all four sides of it. How many metres of edging are needed?","A frame runs around all four sides of it. How many metres of framing are needed?"]);
  var q=numq(ctx+" has an area of "+area+" square metres. "+edge, per, 0.01,
    "Find the side length from the area first, then the perimeter: \\[ \\begin{aligned} \\text{side} &= \\sqrt{"+area+"} = "+r+" \\\\ \\text{fencing} &= 4 \\times "+r+" \\\\ &= "+per+" \\end{aligned} \\] The fencing needed is <b>"+per+" m</b>.",
    {r:r, area:area}); q.figure=m8SquareAreaSVG(area+" m\u00B2"); return q;
}, ["The side of a square is the square root of its area.", "Find the side length first, then multiply by 4 for the four sides."]);

// Level 2 depth build, December 3, 2026: one new Level 2 entry for each Unit 1 code that a single Level 1 entry carried (3.20, 5.1, 5.3, 6.31, 6.33, 9.1, 9.2), under Jason's parallel Level 2 lane.
// LEVELBASIS: u1-prime-factor-square=prime factorization with even exponents decides a perfect square (3.20)
E("u1-prime-factor-square", 1, ["3.20"], 2, "gen", function(){
  var primes=[2,3,5];
  var exps=null, n=0, tries=0;
  while(tries++<300){
    var e2=ri(1,4), e3=ri(0,3), e5=ri(0,2);
    var nn=Math.pow(2,e2)*Math.pow(3,e3)*Math.pow(5,e5);
    var distinct=1+(e3>0?1:0)+(e5>0?1:0);
    if(nn<24||nn>1000||distinct<2){ continue; }
    exps=[e2,e3,e5]; n=nn; break;
  }
  var isSq=exps.every(function(e){return e%2===0;});
  var parts=[];
  for(var i=0;i<3;i++){ if(exps[i]>0){ parts.push(exps[i]===1?String(primes[i]):(primes[i]+"^{"+exps[i]+"}")); } }
  var fac=parts.join(" \\times ");
  var prompt="The prime factorization of \\("+n+"\\) is \\("+fac+"\\). Which statement about \\("+n+"\\) is correct?";
  if(isSq){
    var half=1; for(var k2=0;k2<3;k2++){ half*=Math.pow(primes[k2],exps[k2]/2); }
    return mcq(prompt,
      {t:n+" is a perfect square, because every exponent in its factorization is even", fb:"Yes: even exponents mean the factors pair into two equal groups."},
      [{t:n+" is not a perfect square, because every exponent in its factorization is even", fb:"Read the reason again: even exponents are exactly what makes a square."},
       {t:n+" is a perfect square, because it ends in a digit that perfect squares can end in", fb:"The last digit cannot decide it: the exponents are the test."},
       {t:n+" is not a perfect square, because a perfect square must have exactly two prime factors", fb:"A perfect square may have any number of prime factors: their exponents must be even."}],
      "In the factorization \\("+n+" = "+fac+"\\), every exponent is even, so the prime factors split into two identical groups, each multiplying to "+half+": \\("+n+" = "+half+" \\times "+half+"\\). The number <b>"+n+" is a perfect square</b>.",
      {n:n, exps:exps, isSq:isSq});
  }
  var oddPrime=0; for(var j=0;j<3;j++){ if(exps[j]%2===1){ oddPrime=primes[j]; break; } }
  return mcq(prompt,
    {t:n+" is not a perfect square, because the exponent of "+oddPrime+" in its factorization is odd", fb:"Yes: an odd exponent means one prime factor cannot be paired."},
    [{t:n+" is a perfect square, because the exponent of "+oddPrime+" in its factorization is odd", fb:"An odd exponent leaves one factor unpaired, so the number cannot be a square."},
     {t:n+" is a perfect square, because its factors can be listed in pairs that multiply to "+n, fb:"Any number's factors pair up to give the number: a square needs the two groups of factors to be identical."},
     {t:n+" is not a perfect square, because a perfect square must be an even number", fb:n+" is even, so that test says nothing here: check the exponents."}],
    "In the factorization \\("+n+" = "+fac+"\\), the exponent of "+oddPrime+" is odd. Pairing the prime factors into two identical groups always leaves one "+oddPrime+" unpaired, so \\("+n+"\\) is not a whole number times itself. The number <b>"+n+" is not a perfect square</b>.",
    {n:n, exps:exps, isSq:isSq});
}, ["A perfect square has every prime factor appearing an even number of times.", "Check each exponent in the factorization: all even, or is one odd?"]);

// LEVELBASIS: u1-factor-count=count the factor pairs of a perfect square, the self-pair counted once (5.1)
E("u1-factor-count", 1, ["5.1"], 2, "gen", function(){
  var r=ri(6,20); var n=r*r;
  var pairs=[]; for(var d=1;d<=r;d++){ if(n%d===0){ pairs.push([d,n/d]); } }
  var ans=0; pairs.forEach(function(p){ ans+=(p[0]===p[1])?1:2; });
  var pairStr=pairs.map(function(p){return "("+p[0]+", "+p[1]+")";}).join(", ");
  return numq("The number "+n+" is a perfect square. Its factors can be listed in pairs that multiply to "+n+", and one of the factors pairs with itself. How many factors does "+n+" have in all?", ans, 0.01,
    "List the factor pairs of "+n+": \\("+pairStr+"\\). Every pair gives two different factors, except the pair \\("+r+" \\times "+r+"\\), which gives one factor counted once. Counting them gives <b>"+ans+" factors</b>.",
    {r:r, n:n, ans:ans});
}, ["Write the factor pairs in order, starting with 1 times the number.", "The pair where both factors are equal adds one factor, not two."]);

// LEVELBASIS: u1-two-squares-area=square both side lengths, then subtract the areas (5.3)
E("u1-two-squares-area", 1, ["5.3"], 2, "gen", function(){
  var s1=ri(11,25); var s2=ri(5,s1-3);
  var a1=s1*s1, a2=s2*s2, ans=a1-a2;
  var ctx=pick(["tile","garden plot","photo print","quilt square"]);
  return numq("A square "+ctx+" has sides of "+s1+" cm. A smaller square "+ctx+" has sides of "+s2+" cm. How much greater is the area of the larger square than the area of the smaller square, in square centimetres?", ans, 0.01,
    "Square each side length to get the two areas, then subtract: \\[ \\begin{aligned} "+s1+"^{2} &= "+s1+" \\times "+s1+" = "+a1+" \\\\ "+s2+"^{2} &= "+s2+" \\times "+s2+" = "+a2+" \\\\ "+a1+" - "+a2+" &= "+ans+" \\end{aligned} \\] The larger area is greater by <b>"+ans+" square centimetres</b>.",
    {s1:s1, s2:s2, ans:ans});
}, ["The area of a square is its side length squared.", "Find both areas first, then subtract the smaller from the larger."]);

// LEVELBASIS: u1-root-between-conditions=square the endpoints, then test the two stated conditions (6.31)
E("u1-root-between-conditions", 1, ["6.31"], 2, "gen", function(){
  var PROPS=[
    {phrase:"a multiple of 3", test:function(m){return m%3===0;}, show:function(m){return "3 \\times "+(m/3);}},
    {phrase:"a multiple of 4", test:function(m){return m%4===0;}, show:function(m){return "4 \\times "+(m/4);}},
    {phrase:"a multiple of 5", test:function(m){return m%5===0;}, show:function(m){return "5 \\times "+(m/5);}},
    {phrase:"a multiple of 7", test:function(m){return m%7===0;}, show:function(m){return "7 \\times "+(m/7);}},
    {phrase:"an even number", test:function(m){return m%2===0;}, show:function(m){return "2 \\times "+(m/2);}},
    {phrase:"a multiple of 9", test:function(m){return m%9===0;}, show:function(m){return "9 \\times "+(m/9);}}
  ];
  var deal=null, tries=0;
  while(tries++<400 && !deal){
    var a=ri(3,13); var lo=a*a, hi=(a+1)*(a+1);
    var cands=[]; for(var m=lo+1;m<hi;m++){ cands.push(m); }
    for(var pi=0;pi<PROPS.length && !deal;pi++){
      for(var pj=pi+1;pj<PROPS.length && !deal;pj++){
        var P=PROPS[pi], Q=PROPS[pj];
        var both=cands.filter(function(m){return P.test(m)&&Q.test(m);});
        var onlyP=cands.filter(function(m){return P.test(m)&&!Q.test(m);});
        var onlyQ=cands.filter(function(m){return Q.test(m)&&!P.test(m);});
        var neither=cands.filter(function(m){return !P.test(m)&&!Q.test(m);});
        if(both.length===1&&onlyP.length>=1&&onlyQ.length>=1&&neither.length>=1){
          deal={a:a, lo:lo, hi:hi, P:P, Q:Q, key:both[0], dP:onlyP[0], dQ:onlyQ[ri(0,onlyQ.length-1)], dN:neither[ri(0,neither.length-1)]};
        }
      }
    }
  }
  function fbFor(m){
    if(m===deal.key){ return "Yes: "+m+" is "+deal.P.phrase+" and "+deal.Q.phrase+"."; }
    var fails=[]; if(!deal.P.test(m)){ fails.push(deal.P.phrase); } if(!deal.Q.test(m)){ fails.push(deal.Q.phrase); }
    return m+" lies in the range, but it is not "+fails.join(" or ")+", so it fails a condition.";
  }
  var vals=[deal.key, deal.dP, deal.dQ, deal.dN].sort(function(x,y){return x-y;});
  var opts=vals.filter(function(m){return m!==deal.key;}).map(function(m){return {t:String(m), fb:fbFor(m)};});
  return mcq("A whole number has a square root between "+deal.a+" and "+(deal.a+1)+". The number is "+deal.P.phrase+" and "+deal.Q.phrase+". Which number is it?",
    {t:String(deal.key), fb:fbFor(deal.key)}, opts,
    "Square the endpoints to get the range for the number: \\[ \\begin{aligned} "+deal.a+"^{2} &= "+deal.lo+" \\\\ "+(deal.a+1)+"^{2} &= "+deal.hi+" \\end{aligned} \\] The number lies between "+deal.lo+" and "+deal.hi+". In that range, only "+deal.key+" meets both conditions: \\("+deal.key+" = "+deal.P.show(deal.key)+" = "+deal.Q.show(deal.key)+"\\). The number is <b>"+deal.key+"</b>.",
    {a:deal.a, key:deal.key});
}, ["Square the two given numbers to get the range the number must lie in.", "Test each candidate in the range against both conditions."]);

// LEVELBASIS: u1-rounded-root-check=square the rounded value and compare it with the number under the root (6.33)
E("u1-rounded-root-check", 1, ["6.33"], 2, "gen", function(){
  var n=u1nonSquare(10,99);
  var root=Math.sqrt(n);
  var r2=Math.round(root*100)/100;
  var sq=r2*r2;
  var r2s=r2.toFixed(2);
  var sqs=String(parseFloat(sq.toFixed(4)));
  var full=String(Math.round(root*10000000)/10000000);
  var more=sq>n;
  return mcq("A calculator shows \\(\\sqrt{"+n+"} \\approx "+full+"\\). Rounded to two decimal places, the value is "+r2s+". Which statement about "+r2s+" is correct?",
    {t:"\\("+r2s+"^{2} = "+sqs+"\\), so "+r2s+" is a little "+(more?"more":"less")+" than the true root: it is an approximation", fb:"Yes: squaring the rounded value misses "+n+" slightly, on the "+(more?"high":"low")+" side."},
    [{t:"\\("+r2s+"^{2} = "+sqs+"\\), so "+r2s+" is a little "+(more?"less":"more")+" than the true root: it is an approximation", fb:"Compare "+sqs+" with "+n+": the square is "+(more?"greater":"less")+", so the rounded value sits on the other side."},
     {t:"\\("+r2s+"^{2} = "+n+"\\) exactly, so "+r2s+" is the exact value of the square root", fb:"Square it and check: "+r2s+" squared is "+sqs+", not "+n+"."},
     {t:r2s+" is the exact value, because rounding to two decimal places changes nothing", fb:"Rounding always changes the value a little: that is what makes it an approximation."}],
    "Square the rounded value: \\("+r2s+"^{2} = "+sqs+"\\). That is "+(more?"greater":"less")+" than "+n+", so the rounded value must be a little "+(more?"more":"less")+" than the true root, and it is <b>an approximation</b>.",
    {n:n, r2:r2});
}, ["Square the rounded value: does it give back the number under the root sign exactly?", "Compare the square of the rounded value with the starting number."]);

// LEVELBASIS: u1-squares-on-sides=add the areas of the squares on the legs, then take the square root (9.1)
E("u1-squares-on-sides", 1, ["9.1"], 2, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15]]);
  var kk=ri(1,3); var a=base[0]*kk, b=base[1]*kk, c=base[2]*kk;
  var A1=a*a, A2=b*b, sum=A1+A2;
  return numq("Squares are built on the three sides of a right triangle. The square on one leg has an area of "+A1+" square centimetres, and the square on the other leg has an area of "+A2+" square centimetres. What is the length of the hypotenuse, in centimetres?", c, 0.01,
    "The theorem, shown with areas: the area of the square on the hypotenuse equals the sum of the areas of the squares on the legs. \\[ \\begin{aligned} \\text{area on hypotenuse} &= "+A1+" + "+A2+" \\\\ &= "+sum+" \\\\ \\text{hypotenuse} &= \\sqrt{"+sum+"} \\\\ &= "+c+" \\end{aligned} \\] The hypotenuse is <b>"+c+" cm</b>.",
    {a:a, b:b, c:c});
}, ["The areas of the squares on the legs add to the area of the square on the hypotenuse.", "Add the two areas, then take the square root of the sum."]);

// LEVELBASIS: u1-not-right-check=apply the square test to show the theorem does not apply (9.2)
E("u1-not-right-check", 1, ["9.2"], 2, "gen", function(){
  var deal=null, tries=0;
  while(tries++<200 && !deal){
    var base=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15],[12,16,20]]);
    var z=base[2]+pick([-2,-1,1,2]);
    if(z>base[1]){ deal={a:base[0], b:base[1], c:base[2], z:z}; }
  }
  var a=deal.a, b=deal.b, c=deal.c, z=deal.z;
  var S=a*a+b*b, Z=z*z;
  return mcq("A triangle has sides of "+a+" cm, "+b+" cm and "+z+" cm. A student says the Pythagorean theorem can be used to find a missing side of this triangle. Which statement is correct?",
    {t:"It cannot be used: \\("+a+"^{2} + "+b+"^{2} = "+S+"\\), but \\("+z+"^{2} = "+Z+"\\), so the triangle has no right angle", fb:"Yes: the square test fails, so there is no right angle for the theorem to use."},
    [{t:"It can be used: the sides are close to the "+a+", "+b+", "+c+" triple, which is right", fb:"Close to a triple is not a triple: the squares must match exactly."},
     {t:"It cannot be used: the theorem only works when all three sides have different lengths", fb:"Sides may repeat in a right triangle: the square test is what decides."},
     {t:"It can be used: the theorem works for any triangle once its longest side is known", fb:"The theorem needs a right angle: knowing the longest side is not enough."}],
    "Apply the square test to the two shorter sides: \\[ \\begin{aligned} "+a+"^{2} + "+b+"^{2} &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+S+" \\\\ "+z+"^{2} &= "+Z+" \\end{aligned} \\] The values do not match, so the triangle has no right angle. The theorem <b>cannot be used on this triangle</b>.",
    {a:a, b:b, z:z});
}, ["The theorem needs a right angle: test whether the squares match before using it.", "Square the two shorter sides and compare their sum with the square of the longest side."]);

/* ----- bank-u2.js ----- */
// Math 8 Unit 2 Integers question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 378 to 817).
// CRMARKS: u2-div-2by1=3
// CRMARKS: u2-div-2by2=3
// CRMARKS: u2-mixed-problem=2
// CRMARKS: u2-mult-problem=3
// CRMARKS: u2-ooo-brackets-num=3
// CRMARKS: u2-ooo-num=2
// CRMARKS: u2-sign-product-problem=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u2-mult-model-chips=2
// CRMARKS: u2-product-sign-apply=2
// CRMARKS: u2-quotient-sign-apply=2
// CRMARKS: u2-div-model-groups=2
// CRMARKS: u2-identify-operation=2
// CRMARKS: u2-ooo-evaluate-mc=2
// CRMARKS: u2-div-share-change=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u2-mult-model-chips=a
// BIMODAL: u2-product-sign-apply=a
// BIMODAL: u2-quotient-sign-apply=a
// BIMODAL: u2-div-model-groups=a
// BIMODAL: u2-identify-operation=a
// BIMODAL: u2-ooo-evaluate-mc=a
// BIMODAL: u2-div-share-change=a
/* Unit 2: Integers */
// Unit 2: Integers (Math 8, NL). Entries only; helpers prefixed u2.
function u2sg(n) { return n < 0 ? "(" + n + ")" : "" + n; }
function u2word(n) { return n < 0 ? "negative " + Math.abs(n) : "" + n; }
// Build 3 distinct numeric distractors from candidate {v, fb} pairs, with offset fallbacks.
function u2dist(ans, cands) {
  var out = [], used = {};
  used[fmt(ans)] = 1;
  cands.forEach(function (c) {
    if (out.length >= 3) return;
    var k = fmt(c.v);
    if (!used[k]) { used[k] = 1; out.push({ t: k, fb: c.fb }); }
  });
  var offs = [1, -1, 2, -2, 10, -10, 5, -5];
  var i = 0;
  while (out.length < 3 && i < offs.length) {
    var v = ans + offs[i]; i++;
    var k2 = fmt(v);
    if (!used[k2]) { used[k2] = 1; out.push({ t: k2, fb: "This comes from an arithmetic slip in the calculation." }); }
  }
  return out;
}

// 1. L1, 6.17: model multiplication with integer chips, described in words.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u2-identify-operation
// CONTEXT: u2-mult-problem
// CONTEXT: u2-div-2by1
// CONTEXT: u2-sign-product-problem
// CONTEXT: u2-mixed-problem
// CONTEXT: u2-div-share-change
// CONTEXT: u2-context-reasoning-var
E("u2-mult-model-chips", 2, ["6.17"], 1, "gen", function () {
  var g = ri(2, 6), m = ri(2, 7);
  if (Math.random() < 0.5) {
    var val = g * (-m);
    var prompt = "A chip model shows " + g + " equal groups. Each group holds " + m + " red chips, and each red chip stands for \\(-1\\). What product and value does the model show?";
    var solution = "There are " + g + " groups of \\(-" + m + "\\): \\[ \\begin{aligned} " + g + " \\times (-" + m + ") &= " + val + " \\end{aligned} \\] So the model shows the product <b>\\(" + g + " \\times (-" + m + ") = " + val + "\\)</b>.";
    return mcq(prompt,
      { t: fmt(val), fb: "Correct. The model shows " + g + " groups of negative " + m + "." },
      u2dist(val, [
        { v: -val, fb: "The sign is wrong. Groups of red (negative) chips give a negative total." },
        { v: g - m, fb: "That subtracts the group size from the number of groups instead of multiplying." },
        { v: -(g + m), fb: "That adds the two numbers instead of multiplying them." }
      ]),
      solution, { mode: "chips-groups",shape:"chips-groups", g: g, m: m });
  }
  var val2 = g * m;
  var prompt2 = "Starting from zero pairs, a student takes away " + g + " groups of " + m + " red chips, where each red chip stands for \\(-1\\). Taking away red chips is recorded as multiplying by \\(-" + g + "\\). What is the value of the model?";
  var solution2 = "Taking away " + g + " groups of \\(-" + m + "\\) is the product \\((-" + g + ") \\times (-" + m + ")\\). Two negatives give a positive: \\[ \\begin{aligned} (-" + g + ") \\times (-" + m + ") &= " + val2 + " \\end{aligned} \\] So the value of the model is <b>" + val2 + "</b>.";
  return mcq(prompt2,
    { t: fmt(val2), fb: "Correct. Removing groups of negative chips raises the value." },
    u2dist(val2, [
      { v: -val2, fb: "The sign is wrong. A negative times a negative gives a positive." },
      { v: m - g, fb: "That subtracts the numbers of groups instead of multiplying." },
      { v: g + m, fb: "That adds the two numbers instead of multiplying them." }
    ]),
    solution2, { mode: "chips-removal",shape:"chips-removal", g: g, m: m });
}, ["Count the groups first, then the value in each group.", "Red chips stand for negatives, and taking groups away is also a negative action."]);

// 2. L1, 6.18: apply the sign rule through a direct product.
E("u2-product-sign-apply", 2, ["6.18"], 1, "gen", function () {
  var a = 0, b = 0;
  while (a === 0) a = ri(-9, 9);
  while (b === 0) b = ri(-9, 9);
  var val = a * b;
  var prompt = "Evaluate: \\(" + u2sg(a) + " \\times " + u2sg(b) + "\\)";
  var signNote = (a < 0 && b < 0) ? "The signs are the same, so the product is positive."
    : (a < 0 || b < 0) ? "The signs are different, so the product is negative."
    : "Both factors are positive, so the product is positive.";
  var solution = signNote + " Multiply the sizes: \\[ \\begin{aligned} " + u2sg(a) + " \\times " + u2sg(b) + " &= " + val + " \\end{aligned} \\] So the product is <b>" + val + "</b>.";
  return mcq(prompt,
    { t: fmt(val), fb: "Correct. " + signNote },
    u2dist(val, [
      { v: -val, fb: "The size is right but the sign is wrong. Check whether the signs are the same or different." },
      { v: a + b, fb: "That adds the two numbers instead of multiplying them." },
      { v: a - b, fb: "That subtracts the two numbers instead of multiplying them." }
    ]),
    solution, { mode: "product-sign", a: a, b: b });
}, ["Decide the sign first: same signs give a positive, different signs give a negative.", "Multiply the sizes of the two numbers, then attach the sign."]);

// 3. L1, 6.22: apply the sign rule through a direct quotient.
E("u2-quotient-sign-apply", 2, ["6.22"], 1, "gen", function () {
  var d = 0;
  while (d === 0 || Math.abs(d) < 2) d = ri(-9, 9);
  var q = 0;
  while (q === 0 || Math.abs(q) < 2) q = ri(-9, 9);
  var dvd = d * q;
  var prompt = "Evaluate: \\(" + dvd + " \\div " + u2sg(d) + "\\)";
  var signNote = (dvd < 0 && d < 0) || (dvd > 0 && d > 0) ? "The signs are the same, so the quotient is positive." : "The signs are different, so the quotient is negative.";
  var solution = signNote + " Divide the sizes: \\[ \\begin{aligned} " + dvd + " \\div " + u2sg(d) + " &= " + q + " \\end{aligned} \\] So the quotient is <b>" + q + "</b>.";
  return mcq(prompt,
    { t: fmt(q), fb: "Correct. " + signNote },
    u2dist(q, [
      { v: -q, fb: "The size is right but the sign is wrong. Check whether the signs are the same or different." },
      { v: dvd - d, fb: "That subtracts the divisor instead of dividing." },
      { v: d, fb: "That just repeats the divisor. The quotient tells how many groups of the divisor fit." }
    ]),
    solution, { mode: "quotient-sign", d: d, q: q });
}, ["Decide the sign first: same signs give a positive, different signs give a negative.", "Divide the size of the first number by the size of the second, then attach the sign."]);

// 4. L2, 6.21: model division with chips or sharing, described in words.
E("u2-div-model-groups", 2, ["6.21"], 1, "gen", function () {
  var g = ri(2, 8), per = ri(2, 9);
  var total = -g * per;
  if (Math.random() < 0.5) {
    var prompt = "A chip model shows " + Math.abs(total) + " red chips (total value \\(" + total + "\\)) shared equally into " + g + " groups. What is the value of each group?";
    var solution = "Sharing \\(" + total + "\\) equally into " + g + " groups is division: \\[ \\begin{aligned} " + total + " \\div " + g + " &= " + (-per) + " \\end{aligned} \\] So each group has value <b>" + (-per) + "</b>.";
    return mcq(prompt,
      { t: fmt(-per), fb: "Correct. Each group holds " + per + " red chips." },
      u2dist(-per, [
        { v: per, fb: "The sign is wrong. The chips are red, so each group is negative." },
        { v: total + g, fb: "That adds instead of dividing the total into equal groups." },
        { v: -g, fb: "That gives the number of groups, not the value inside each group." }
      ]),
      solution, { mode: "div-sharing",shape:"div-sharing", g: g, per: per });
  }
  var prompt2 = "On a number line, a student makes equal jumps of \\(-" + per + "\\) starting at 0 and lands exactly on \\(" + total + "\\). How many jumps were made?";
  var solution2 = "Counting jumps of \\(-" + per + "\\) that reach \\(" + total + "\\) is division: \\[ \\begin{aligned} " + total + " \\div (-" + per + ") &= " + g + " \\end{aligned} \\] So the student made <b>" + g + "</b> jumps.";
  return mcq(prompt2,
    { t: fmt(g), fb: "Correct. The total divided by the jump size gives the number of jumps." },
    u2dist(g, [
      { v: -g, fb: "The count of jumps is positive. A negative divided by a negative gives a positive." },
      { v: per, fb: "That is the size of each jump, not how many jumps were made." },
      { v: Math.abs(total), fb: "That is the landing point's size, not the number of jumps." }
    ]),
    solution2, { mode: "div-grouping",shape:"div-grouping", g: g, per: per });
}, ["Sharing equally and counting equal groups are both division.", "Write the division the model shows, then use the sign rule."]);

// 5. L2, 6.19: which context matches a given product.
E("u2-mult-context-match", 2, ["6.19"], 1, "gen", function () {
  var r = ri(2, 9), n = ri(3, 8);
  var scens = [
    {
      ok: "The temperature falls " + r + " degrees each hour for " + n + " hours. The total change in temperature.",
      opp: "The temperature rises " + r + " degrees each hour for " + n + " hours. The total change in temperature.",
      add: "The temperature starts at " + (-r) + " degrees and then rises " + n + " degrees. The final temperature.",
      div: "A total temperature drop of " + (r * n) + " degrees is spread evenly over " + n + " hours. The drop each hour."
    },
    {
      ok: "A diver goes " + r + " metres deeper each minute for " + n + " minutes. The total change in the diver's depth.",
      opp: "A diver rises " + r + " metres each minute for " + n + " minutes. The total change in the diver's depth.",
      add: "A diver is " + r + " metres below the surface and then dives " + n + " metres deeper. The diver's final depth.",
      div: "A diver descends " + (r * n) + " metres in equal steps over " + n + " minutes. The descent in each minute."
    },
    {
      ok: "Maya withdraws $" + r + " from her account each week for " + n + " weeks. The total change in her balance.",
      opp: "Maya deposits $" + r + " into her account each week for " + n + " weeks. The total change in her balance.",
      add: "Maya's balance is -$" + r + " and she then deposits $" + n + " into the account. Her new balance after the deposit.",
      div: "Maya pays off a $" + (r * n) + " debt in " + n + " equal payments. The size of each payment."
    },
    {
      ok: "A player loses " + r + " points in each of " + n + " rounds of a game. The player's total change in score.",
      opp: "A player gains " + r + " points in each of " + n + " rounds of a game. The player's total change in score.",
      add: "A player's score is " + (-r) + " points and then the player gains " + n + " more points in the last round. The final score.",
      div: "A player loses " + (r * n) + " points in total over " + n + " equal rounds. The points lost in each round."
    }
  ];
  var s = pick(scens);
  var prompt = "Which situation can be represented by the product \\((-" + r + ") \\times " + n + "\\)?";
  var solution = "The product multiplies a repeating negative change of \\(-" + r + "\\) by " + n + " repeats: \\[ \\begin{aligned} (-" + r + ") \\times " + n + " &= " + (-r * n) + " \\end{aligned} \\] So it matches the situation with the same negative change repeated <b>" + n + " times</b>.";
  return mcq(prompt,
    { t: s.ok, fb: "Correct. A negative change repeated " + n + " times is a multiplication." },
    [
      { t: s.opp, fb: "That change is positive, so it would be represented by a positive first factor." },
      { t: s.add, fb: "That situation combines two single amounts, which is addition, not a repeated change." },
      { t: s.div, fb: "That situation splits a total into equal parts, which is division, not multiplication." }
    ],
    solution, { mode: "mult-context", r: r, n: n });
}, ["A product with a negative factor means a negative change repeated several times.", "Check each situation: is the change negative, and is it repeated or split up?"]);

// 6. L2, 6.20, CR 3: solve a multiplication problem in context (start plus repeated change).
E("u2-mult-problem", 2, ["6.20"], 1, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var start = ri(-6, 8), r = ri(2, 6), h = ri(3, 7);
    var ans = start - r * h;
    var prompt = "At supper time the temperature in Corner Brook is " + start + " degrees. It then falls " + r + " degrees each hour for " + h + " hours. What is the temperature after " + h + " hours, in degrees?";
    var solution = "The total fall is a product, then subtract it from the start: \\[ \\begin{aligned} " + start + " + (-" + r + ") \\times " + h + " &= " + start + " - " + (r * h) + " \\\\ &= " + ans + " \\end{aligned} \\] So the temperature is <b>" + ans + " degrees</b>.";
    return numq(prompt, ans, 0.01, solution, { mode: "temp-fall", start: start, r: r, h: h });
  }
  if (mode === 1) {
    var bal = ri(60, 240), w = ri(6, 20), k = ri(3, 8);
    var ansB = bal - w * k;
    var promptB = "A bank account holds $" + bal + ". The owner withdraws $" + w + " each week for " + k + " weeks, with no other activity. What is the balance after " + k + " weeks, in dollars?";
    var solutionB = "The total withdrawn is a product, then subtract it from the opening balance: \\[ \\begin{aligned} " + bal + " + (-" + w + ") \\times " + k + " &= " + bal + " - " + (w * k) + " \\\\ &= " + ansB + " \\end{aligned} \\] So the balance is <b>$" + ansB + "</b>.";
    return numq(promptB, ansB, 0.01, solutionB, { mode: "bank-withdraw", bal: bal, w: w, k: k });
  }
  var depth = ri(10, 60), rate = ri(3, 9), mins = ri(3, 8);
  var ansD = -(depth + rate * mins);
  var promptD = "A small submersible is " + depth + " m below the surface. It descends a further " + rate + " m each minute for " + mins + " minutes. Using negative numbers for positions below the surface, what is its position after " + mins + " minutes, in metres?";
  var solutionD = "The extra descent is a product, added to the starting depth: \\[ \\begin{aligned} -" + depth + " + (-" + rate + ") \\times " + mins + " &= -" + depth + " - " + (rate * mins) + " \\\\ &= " + ansD + " \\end{aligned} \\] So its position is <b>" + ansD + " m</b>.";
  return numq(promptD, ansD, 0.01, solutionD, { mode: "sub-descend", depth: depth, rate: rate, mins: mins });
}, ["Find the total repeated change first: that part is a multiplication.", "Multiply the change per step by the number of steps, then combine it with the starting value."]);

// 7. L2, 6.23: which context matches a given quotient.
E("u2-div-context-match", 2, ["6.23"], 1, "gen", function () {
  var per = ri(2, 9), n = ri(3, 8), total = per * n;
  var scens = [
    {
      ok: "A temperature drop of " + total + " degrees happens evenly over " + n + " hours. The drop in each hour.",
      mult: "The temperature falls " + per + " degrees each hour for " + n + " hours overnight. The total drop by morning.",
      add: "The temperature is " + (-total) + " degrees and then rises " + n + " degrees in the sun. The final temperature.",
      opp: "A temperature rise of " + total + " degrees happens evenly over " + n + " hours. The rise in each hour."
    },
    {
      ok: "A debt of $" + total + " is paid off in " + n + " equal weekly payments. The change in the debt from each payment.",
      mult: "A payment of $" + per + " is made each week for " + n + " weeks to pay off the whole debt. The total amount paid off in all.",
      add: "A debt of $" + total + " grows by $" + n + " in fees charged by the bank this month. The new debt after the fees.",
      opp: "A savings account grows by $" + total + " spread evenly over " + n + " weeks. The growth each week."
    },
    {
      ok: "A hiker's elevation drops " + total + " m in equal amounts over " + n + " trail sections. The change in elevation on each section.",
      mult: "A hiker drops " + per + " m in elevation on each of " + n + " trail sections along the route. The total drop in elevation.",
      add: "A hiker at " + (-total) + " m relative to the trailhead climbs " + n + " m up the steep slope. The hiker's new position on the trail above.",
      opp: "A hiker's elevation rises " + total + " m in equal amounts over " + n + " trail sections. The change on each section."
    }
  ];
  var s = pick(scens);
  var prompt = "Which situation can be represented by the quotient \\((-" + total + ") \\div " + n + "\\)?";
  var solution = "The quotient splits a total negative change of \\(-" + total + "\\) into " + n + " equal parts: \\[ \\begin{aligned} (-" + total + ") \\div " + n + " &= " + (-per) + " \\end{aligned} \\] So it matches the situation where a total is <b>shared equally</b> into " + n + " parts.";
  return mcq(prompt,
    { t: s.ok, fb: "Correct. A total split into equal parts is a division." },
    [
      { t: s.mult, fb: "That situation repeats a change, which is multiplication, not splitting a total." },
      { t: s.add, fb: "That situation combines two single amounts, which is addition." },
      { t: s.opp, fb: "That total change is positive, so its quotient would be positive, not negative." }
    ],
    solution, { mode: "div-context", per: per, n: n });
}, ["A quotient splits a total into equal parts.", "Check each situation: is a total being shared equally, and is the change negative?"]);

// 8. L2, 6.24, CR 3: division of a 2-digit integer by a 1-digit integer in a problem.
E("u2-div-2by1", 2, ["6.24"], 1, "gen", function () {
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var d = ri(2, 9);
    var q = ri(3, 12) * (Math.random() < 0.5 ? -1 : 1);
    var dvd = d * q;
    if (Math.abs(dvd) < 10 || Math.abs(dvd) > 99) continue;
    P = { d: d, q: q, dvd: dvd };
  }
  if (!P) P = { d: 6, q: -7, dvd: -42 };
  var prompt = "A tide gauge shows the water level changed by a total of " + P.dvd + " cm, made up of " + P.d + " equal hourly changes. What was the change in each hour, in centimetres?";
  var solution = "Split the total change into " + P.d + " equal parts, then use the sign rule: \\[ \\begin{aligned} " + P.dvd + " \\div " + P.d + " &= " + P.q + " \\end{aligned} \\] So the change in each hour was <b>" + P.q + " cm</b>.";
  return numq(prompt, P.q, 0.01, solution, { mode: "div-2by1", d: P.d, q: P.q });
}, ["The dividend has two digits and the divisor has one digit.", "Divide the sizes first, then use the sign rule for the quotient."]);

// 9. L2, 6.25, CR 3: division of a 2-digit integer by a 2-digit integer.
E("u2-div-2by2", 2, ["6.25"], 1, "gen", function () {
  var P = null;
  for (var tries = 0; tries < 300 && !P; tries++) {
    var d = ri(11, 25) * (Math.random() < 0.5 ? -1 : 1);
    var q = ri(2, 9) * (Math.random() < 0.5 ? -1 : 1);
    var dvd = d * q;
    if (Math.abs(dvd) < 10 || Math.abs(dvd) > 99) continue;
    P = { d: d, q: q, dvd: dvd };
  }
  if (!P) P = { d: 12, q: -7, dvd: -84 };
  var prompt = "Evaluate: \\(" + P.dvd + " \\div " + u2sg(P.d) + "\\)";
  var solution = "Divide the sizes, then decide the sign from the two signs: \\[ \\begin{aligned} " + P.dvd + " \\div " + u2sg(P.d) + " &= " + P.q + " \\end{aligned} \\] So the quotient is <b>" + P.q + "</b>.";
  return numq(prompt, P.q, 0.01, solution, { mode: "div-2by2", d: P.d, q: P.q });
}, ["Both numbers have two digits here; the quotient is a single digit.", "Divide the sizes first, then use the sign rule for the quotient."]);

// 10. L2, 6.26: identify the operation (expression) that solves a problem.
E("u2-identify-operation", 2, ["6.26"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var r = ri(2, 8), h = ri(3, 9);
    var prompt = "Each hour, the water level in a harbour tank falls " + r + " cm. Which expression gives the total change in the water level after " + h + " hours?";
    var solution = "The same change repeats " + h + " times, so the operation is multiplication by a negative change: \\[ \\begin{aligned} (-" + r + ") \\times " + h + " &= " + (-r * h) + " \\end{aligned} \\] So the expression is <b>\\((-" + r + ") \\times " + h + "\\)</b>.";
    return mcq(prompt,
      { t: "\\((-" + r + ") \\times " + h + "\\)", fb: "Correct. A repeated negative change is a multiplication." },
      [
        { t: "\\((-" + r + ") + " + h + "\\)", fb: "That adds the two numbers once instead of repeating the change." },
        { t: "\\((-" + r + ") \\div " + h + "\\)", fb: "Division splits a total into parts; here a change is being repeated." },
        { t: "\\(" + h + " - " + r + "\\)", fb: "That subtracts one amount from the other instead of repeating the change." }
      ],
      solution, { mode: "identify-mult", r: r, h: h });
  }
  var per = ri(2, 9), n = ri(3, 8), total = per * n;
  var prompt2 = "A group of friends shares a ferry fare debt of $" + total + " equally, recorded as \\(-" + total + "\\) dollars split among " + n + " friends. Which expression gives the amount each friend owes?";
  var solution2 = "A total split equally among " + n + " friends is division: \\[ \\begin{aligned} (-" + total + ") \\div " + n + " &= " + (-per) + " \\end{aligned} \\] So the expression is <b>\\((-" + total + ") \\div " + n + "\\)</b>.";
  return mcq(prompt2,
    { t: "\\((-" + total + ") \\div " + n + "\\)", fb: "Correct. Sharing a total equally is division." },
    [
      { t: "\\((-" + total + ") \\times " + n + "\\)", fb: "That repeats the whole debt " + n + " times instead of splitting it." },
      { t: "\\((-" + total + ") + " + n + "\\)", fb: "That adds to the debt instead of splitting it into equal shares." },
      { t: "\\(" + n + " - " + total + "\\)", fb: "That subtracts the debt from the count of friends, which mixes unlike quantities." }
    ],
    solution2, { mode: "identify-div", per: per, n: n });
}, ["Ask whether the change repeats, or a total is split into equal parts.", "Repeated change means multiply; equal sharing means divide."]);

// 11. L2, 6.27: order of operations with integers, MC.
E("u2-ooo-evaluate-mc", 2, ["6.27"], 2, "gen", function () {
  var R = null;
  for (var tries = 0; tries < 300 && !R; tries++) {
    var tmpl = ri(0, 2), expr, val, steps, errs;
    if (tmpl === 0) {
      var a = ri(-9, 9), b = 0, c = 0;
      while (b === 0) b = ri(-8, 8);
      while (c === 0) c = ri(-6, 6);
      if (a === 0) continue;
      val = a + b * c;
      expr = "\\(" + a + " + " + u2sg(b) + " \\times " + u2sg(c) + "\\)";
      steps = "\\[ \\begin{aligned} " + a + " + " + u2sg(b) + " \\times " + u2sg(c) + " &= " + a + " + " + (b * c) + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: (a + b) * c, fb: "This adds first, but multiplication is done before addition." },
        { v: a - b * c, fb: "This changes the addition into a subtraction." },
        { v: a + b + c, fb: "This changes the multiplication into an addition." }
      ];
    } else if (tmpl === 1) {
      var a1 = ri(-9, 12), b1 = ri(-9, 9), c1 = 0;
      while (c1 === 0 || Math.abs(c1) < 2) c1 = ri(-6, 6);
      val = (a1 - b1) * c1;
      expr = "\\((" + a1 + " - " + u2sg(b1) + ") \\times " + u2sg(c1) + "\\)";
      steps = "\\[ \\begin{aligned} (" + a1 + " - " + u2sg(b1) + ") \\times " + u2sg(c1) + " &= " + (a1 - b1) + " \\times " + u2sg(c1) + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: a1 - b1 * c1, fb: "This multiplies before doing the brackets, but brackets come first." },
        { v: (a1 + b1) * c1, fb: "This adds inside the brackets where the expression says to subtract." },
        { v: a1 - b1 - c1, fb: "This changes the multiplication into a subtraction." }
      ];
    } else {
      var d2 = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
      var q2 = ri(2, 8) * (Math.random() < 0.5 ? -1 : 1);
      var c2 = d2 * q2;
      var a2 = 0, b2 = 0;
      while (a2 === 0) a2 = ri(-8, 8);
      while (b2 === 0) b2 = ri(-8, 8);
      val = a2 * b2 - q2;
      expr = "\\(" + u2sg(a2) + " \\times " + u2sg(b2) + " - " + c2 + " \\div " + u2sg(d2) + "\\)";
      steps = "\\[ \\begin{aligned} " + u2sg(a2) + " \\times " + u2sg(b2) + " - " + c2 + " \\div " + u2sg(d2) + " &= " + (a2 * b2) + " - " + q2 + " \\\\ &= " + val + " \\end{aligned} \\]";
      errs = [
        { v: a2 * (b2 - q2), fb: "This groups the subtraction with the product, which changes the order." },
        { v: a2 * b2 + q2, fb: "This adds the quotient instead of subtracting it." },
        { v: (a2 * b2 - c2) * d2, fb: "This multiplies by the divisor at the end instead of dividing earlier." }
      ];
    }
    var keys = [val].concat(errs.map(function (e) { return e.v; })).map(fmt);
    if (new Set(keys).size < 4) continue;
    R = { expr: expr, val: val, steps: steps, errs: errs, tmpl: tmpl };
  }
  if (!R) {
    R = { expr: "\\(3 + (-4) \\times 5\\)", val: -17, steps: "\\[ \\begin{aligned} 3 + (-4) \\times 5 &= 3 - 20 \\\\ &= -17 \\end{aligned} \\]", errs: [{ v: -5, fb: "This adds first, but multiplication is done before addition." }, { v: 23, fb: "This changes the addition into a subtraction." }, { v: 4, fb: "This changes the multiplication into an addition." }], tmpl: 0 };
  }
  var prompt = "Evaluate: " + R.expr;
  var solution = "Follow the order of operations, brackets first, then multiplication and division, then addition and subtraction: " + R.steps + " So the value is <b>" + R.val + "</b>.";
  return mcq(prompt,
    { t: fmt(R.val), fb: "Correct. The operations were done in the proper order." },
    R.errs.map(function (e) { return { t: fmt(e.v), fb: e.fb }; }),
    solution, { mode: "ooo-mc-" + R.tmpl, val: R.val });
}, ["Do brackets first, then multiplication and division, then addition and subtraction.", "Rewrite the expression after each single step so the order stays clear."]);

// 12. L2, 6.27, CR 2: order of operations, typed answer.
E("u2-ooo-num", 2, ["6.27"], 2, "gen", function () {
  var s = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
  var qq = ri(2, 9) * (Math.random() < 0.5 ? -1 : 1);
  var r = s * qq;
  var p = 0, q = 0;
  while (p === 0) p = ri(-8, 8);
  while (q === 0) q = ri(-8, 8);
  var val = p * q - qq;
  var prompt = "Evaluate: \\(" + u2sg(p) + " \\times " + u2sg(q) + " - " + r + " \\div " + u2sg(s) + "\\)";
  var solution = "Do the multiplication and the division before the subtraction: \\[ \\begin{aligned} " + u2sg(p) + " \\times " + u2sg(q) + " - " + r + " \\div " + u2sg(s) + " &= " + (p * q) + " - " + qq + " \\\\ &= " + val + " \\end{aligned} \\] So the value is <b>" + val + "</b>.";
  return numq(prompt, val, 0.01, solution, { mode: "ooo-num", p: p, q: q, s: s });
}, ["Multiplication and division are done before addition and subtraction.", "Work out the product and the quotient separately, then combine them."]);

// 13. L2, 6.18 and 6.20, CR 2: signed per-round change applied in a game problem.
E("u2-sign-product-problem", 2, ["6.18", "6.20"], 1, "gen", function () {
  var start = ri(20, 90);
  var per = 0;
  while (per === 0 || Math.abs(per) < 2) per = ri(-9, 9);
  var rounds = ri(3, 8);
  var ans = start + per * rounds;
  var dirWord = per < 0 ? "loses " + Math.abs(per) : "gains " + per;
  var prompt = "In a board game tournament, Liam starts a match with " + start + " points. In each of the " + rounds + " rounds he " + dirWord + " points. What is his score after " + rounds + " rounds?";
  var solution = "The rounds give one product, and its sign follows the sign rule: \\[ \\begin{aligned} " + start + " + " + u2sg(per) + " \\times " + rounds + " &= " + start + " + " + (per * rounds) + " \\\\ &= " + ans + " \\end{aligned} \\] So his score is <b>" + ans + " points</b>.";
  return numq(prompt, ans, 0.01, solution, { mode: "game-score", start: start, per: per, rounds: rounds });
}, ["The rounds all change the score by the same signed amount, so that part is a product.", "Multiply the signed change by the number of rounds, then add it to the starting score."]);

// 14. L3, 6.27, CR 3: order of operations with brackets and three operations.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.27 names solving a problem involving integers taking into consideration order of operations; every deal is that named evaluation carried out in the taught order (brackets, multiplication and division, then subtraction). Indicator-wording ceiling.
// LEVELBASIS: u2-ooo-brackets-num=evaluate an integer expression with brackets using order of operations (6.27)
E("u2-ooo-brackets-num", 2, ["6.27"], 2, "gen", function () {
  var e = pick([2, 3, 4, 5, 6]) * (Math.random() < 0.5 ? -1 : 1);
  var dq = ri(2, 8) * (Math.random() < 0.5 ? -1 : 1);
  var d = e * dq;
  var a = ri(-10, 14), b = ri(-10, 10), c = 0;
  while (c === 0 || Math.abs(c) < 2) c = ri(-6, 6);
  var inner = a - b;
  var val = inner * c - dq;
  var prompt = "Evaluate: \\((" + a + " - " + u2sg(b) + ") \\times " + u2sg(c) + " - " + d + " \\div " + u2sg(e) + "\\)";
  var solution = "Do the brackets first, then the multiplication and division, then the subtraction: \\[ \\begin{aligned} (" + a + " - " + u2sg(b) + ") \\times " + u2sg(c) + " - " + d + " \\div " + u2sg(e) + " &= " + inner + " \\times " + u2sg(c) + " - " + dq + " \\\\ &= " + (inner * c) + " - " + dq + " \\\\ &= " + val + " \\end{aligned} \\] So the value is <b>" + val + "</b>.";
  return numq(prompt, val, 0.01, solution, { mode: "ooo-brackets", a: a, b: b, c: c, e: e });
}, ["Start with the brackets, even when other operations look tempting first.", "Finish the bracket, then do the multiplication and division before the final subtraction."]);

// 15. L3, 6.26 and 6.27, CR 2: multi-step mixed problem, choose and order the operations.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.26 names identifying the operation required and 6.27 the order of operations evaluation; each deal is one of two canonical templates (an account with a repeated fee and a donation, a temperature with a repeated fall and a rise) solved by one product set inside additions. Indicator-wording ceiling.
// LEVELBASIS: u2-mixed-problem=model a short integer problem as one product inside additions and evaluate (6.26, 6.27)
E("u2-mixed-problem", 2, ["6.26", "6.27"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var start = ri(-4, 10), r = ri(2, 5), h = ri(3, 6), rise = ri(2, 9);
    var ans = start - r * h + rise;
    var prompt = "Overnight in Gander, the temperature starts at " + start + " degrees. It falls " + r + " degrees each hour for " + h + " hours, and then rises " + rise + " degrees the next morning. What is the final temperature, in degrees?";
    var solution = "The repeated fall is a multiplication, done before adding the morning rise: \\[ \\begin{aligned} " + start + " + (-" + r + ") \\times " + h + " + " + rise + " &= " + start + " - " + (r * h) + " + " + rise + " \\\\ &= " + ans + " \\end{aligned} \\] So the final temperature is <b>" + ans + " degrees</b>.";
    return numq(prompt, ans, 0.01, solution, { mode: "mixed-temp", start: start, r: r, h: h });
  }
  var bal = ri(80, 200), w = ri(5, 15), k = ri(3, 6), dep = ri(20, 90);
  var ansB = bal - w * k + dep;
  var promptB = "A school trip account holds $" + bal + ". The group pays $" + w + " in ferry fees for each of " + k + " students, then receives a $" + dep + " donation. What is the balance in the account, in dollars?";
  var solutionB = "The ferry fees are one product, done before the donation is added: \\[ \\begin{aligned} " + bal + " - " + w + " \\times " + k + " + " + dep + " &= " + bal + " - " + (w * k) + " + " + dep + " \\\\ &= " + ansB + " \\end{aligned} \\] So the balance is <b>$" + ansB + "</b>.";
  return numq(promptB, ansB, 0.01, solutionB, { mode: "mixed-bank", bal: bal, w: w, k: k });
}, ["One part of the problem repeats, so it is a multiplication; the single extra change is added or subtracted after.", "Work out the repeated part first, then combine it with the starting value and the single change."]);

// 16. L3, 6.19 and 6.23: variant set of context and model reasoning statics.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.19 and 6.23 name providing a context that requires multiplying or dividing two integers; as delivered the student recognizes which given context matches the operation, and each distractor fails on its sign or its structure. Recognition test.
// LEVELBASIS: u2-context-reasoning-var=match an integer product or quotient to the context it represents (6.19, 6.23)
E("u2-context-reasoning-var", 2, ["6.19", "6.23"], 2, "var", varset([
  function () {
    var prompt = "Which situation can be represented by the product \\((-5) \\times 4\\)?";
    var solution = "The product repeats a negative change of \\(-5\\) four times: \\[ \\begin{aligned} (-5) \\times 4 &= -20 \\end{aligned} \\] So it matches the situation with the same loss repeated <b>4 times</b>.";
    return mcq(prompt,
      { t: "A goalie lets in 5 goals in each of 4 games. The total change in the team's goal difference.", fb: "Correct. A negative change of 5 is repeated 4 times." },
      [
        { t: "A goalie lets in 5 goals in one game and 4 goals in the next. The total goals let in.", fb: "That combines two different single amounts, which is addition." },
        { t: "A team is docked 20 points in total, split equally over 4 games. The points docked in each game.", fb: "That splits a total into equal parts, which is division." },
        { t: "A player scores 5 goals in each of 4 games. The total goals scored.", fb: "That change is positive, so it would use a positive first factor." }
      ],
      solution, { mode: "var-mult-context" });
  },
  function () {
    var prompt = "Which situation can be represented by the quotient \\((-36) \\div 6\\)?";
    var solution = "The quotient splits a total negative change of \\(-36\\) into 6 equal parts: \\[ \\begin{aligned} (-36) \\div 6 &= -6 \\end{aligned} \\] So it matches the situation where a total is <b>shared equally</b> into 6 parts.";
    return mcq(prompt,
      { t: "A hiker drops 36 m in elevation in equal amounts over 6 trail sections. The change on each section.", fb: "Correct. A total is split into 6 equal parts." },
      [
        { t: "A hiker drops 6 m in elevation on each of the 36 trail sections along the route. The total drop.", fb: "That repeats a change many times, which is multiplication." },
        { t: "A hiker at -36 m relative to the trailhead climbs 6 m up the bank. The hiker's new position.", fb: "That combines two single amounts, which is addition." },
        { t: "A hiker rises 36 m in elevation in equal amounts over 6 trail sections. The change on each section.", fb: "That total change is positive, so its quotient would be positive." }
      ],
      solution, { mode: "var-div-context" });
  },
  function () {
    var prompt = "A chip model starts from zero pairs. A student removes 3 groups of 4 red chips, where each red chip stands for \\(-1\\). Which product does the model record?";
    var solution = "Removing groups is a negative action on negative chips: \\[ \\begin{aligned} (-3) \\times (-4) &= 12 \\end{aligned} \\] So the model records the product <b>\\((-3) \\times (-4)\\)</b>.";
    return mcq(prompt,
      { t: "\\((-3) \\times (-4)\\)", fb: "Correct. Removing (negative action) groups of red (negative) chips gives two negative factors." },
      [
        { t: "\\(3 \\times (-4)\\)", fb: "That would mean adding 3 groups of red chips, not removing them." },
        { t: "\\((-3) \\times 4\\)", fb: "That treats the chips as positive yellow chips instead of red ones." },
        { t: "\\(3 \\times 4\\)", fb: "That ignores both the removal and the red chips, so nothing in it is negative." }
      ],
      solution, { mode: "var-model-product" });
  }
]), ["For each situation, decide whether a change repeats, a total is split, or single amounts are combined.", "Match the signs as well as the operation: removal and red chips are both negative."]);

/* Bimodal build additions (Nov 19, 2026): one selected-response generator for Unit 2, on the thinnest indicator 6.21. SME-flagged for the specialist pass. */
E("u2-div-share-change", 2, ["6.21"], 2, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var g = ri(3, 6), v = ri(3, 8), T = g * v;
    var third = -g;
    if (third === -v || third === -(v - 1) || third === -(v + 1)) {
      if (v + 2 <= 9) third = -(v + 2); else continue;
    }
    var ctx = pick(["lift", "temp", "account", "tank"]);
    var prompt, part;
    if (ctx === "lift") { prompt = "An elevator descends " + T + " metres in total, in " + g + " equal stages. The change in height is the same in each stage. What is the change in height in each stage, in metres?"; part = "stage"; }
    else if (ctx === "temp") { prompt = "Over " + g + " equal time periods, the temperature changes by -" + T + " degrees in total, changing by the same amount in each period. What is the change in each period, in degrees?"; part = "period"; }
    else if (ctx === "account") { prompt = "A savings account balance changes by -" + T + " dollars over " + g + " weeks, with the same change in the balance each week. What is the change in the balance each week, in dollars?"; part = "week"; }
    else { prompt = "A water tank level changes by -" + T + " centimetres over " + g + " days, with the same change in the level each day. What is the change in the level each day, in centimetres?"; part = "day"; }
    var sol = "Sharing a total change equally is a division. The total change is negative, and the number of parts is positive, so each part is negative.\\[ \\begin{aligned} (" + (-T) + ") \\div " + g + " &= " + (-v) + " \\end{aligned} \\] The change in each " + part + " is <b>" + (-v) + "</b>.";
    return mcq(prompt,
      { t: fmt(-v), fb: "Correct. The total change of -" + T + " split into " + g + " equal parts gives -" + v + " in each part." },
      [{ t: fmt(-(v - 1)), fb: "That part is too small: " + g + " parts of that size would total -" + (g * (v - 1)) + ", not -" + T + "." },
       { t: fmt(-(v + 1)), fb: "That part is too large: " + g + " parts of that size would total -" + (g * (v + 1)) + ", not -" + T + "." },
       { t: fmt(third), fb: "That value does not split the total of -" + T + " into " + g + " equal parts." }],
      sol, { mode: "div-share-change", g: g, v: v });
  }
  return mcq("An elevator descends 24 metres in total, in 4 equal stages. The change in height is the same in each stage. What is the change in height in each stage, in metres?",
    { t: "-6", fb: "Correct. -24 split into 4 equal parts gives -6 in each part." },
    [{ t: "-5", fb: "That part is too small." }, { t: "-7", fb: "That part is too large." }, { t: "-4", fb: "That is the number of stages, not the change in each stage." }],
    "Sharing a total change equally is a division.\\[ \\begin{aligned} (-24) \\div 4 &= -6 \\end{aligned} \\] The change in each stage is <b>-6</b>.",
    { mode: "div-share-change-fallback" });
}, ["Sharing a total into equal parts is division.", "Write the total change divided by the number of parts, then use the sign rule."]);

/* ----- bank-u3.js ----- */
// Math 8 Unit 3 Operations with Fractions question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 818 to 1280).
// CRMARKS: u3-divide-mixed-cr=3
// CRMARKS: u3-divide-word-cr=2
// CRMARKS: u3-mixed-multistep-cr=3
// CRMARKS: u3-model-division-bar=3
// CRMARKS: u3-mult-div-chain-cr=2
// CRMARKS: u3-multiply-mixed-cr=3
// CRMARKS: u3-order-of-ops-fractions=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u3-model-frac-times-whole=2
// CRMARKS: u3-estimate-product-benchmark=2
// CRMARKS: u3-model-whole-div-frac=2
// CRMARKS: u3-multiply-two-fractions=2
// CRMARKS: u3-area-model-product=2
// CRMARKS: u3-context-multiply-expression=2
// CRMARKS: u3-estimate-quotient-benchmark=2
// CRMARKS: u3-divide-frac-by-frac=2
// CRMARKS: u3-context-divide-expression=2
// CRMARKS: u3-identify-operation=2
// CRMARKS: u3-successive-fractions=3
// CRMARKS: u3-estimate-reasoning-var=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u3-model-frac-times-whole=a
// BIMODAL: u3-estimate-product-benchmark=a
// BIMODAL: u3-model-whole-div-frac=a
// BIMODAL: u3-multiply-two-fractions=a
// BIMODAL: u3-area-model-product=a
// BIMODAL: u3-context-multiply-expression=a
// BIMODAL: u3-estimate-quotient-benchmark=a
// BIMODAL: u3-divide-frac-by-frac=a
// BIMODAL: u3-context-divide-expression=a
// BIMODAL: u3-identify-operation=a
// BIMODAL: u3-successive-fractions=a
// BIMODAL: u3-estimate-reasoning-var=a
/* Unit 3: Operations with Fractions */
// Unit 3: Operations with Fractions (Math 8, NL). Entries only; helpers prefixed u3.
function u3gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u3red(n, d) { var g = u3gcd(n, d); return [n / g, d / g]; }
function u3disp(n, d) { var r = u3red(n, d); n = r[0]; d = r[1]; if (d === 1) return "\\(" + n + "\\)"; if (n < d) return "\\(" + FR(n, d) + "\\)"; var w = Math.floor(n / d), rem = n % d; if (rem === 0) return "\\(" + w + "\\)"; return "\\(" + w + FR(rem, d) + "\\)"; }
function u3plain(n, d) { var r = u3red(n, d); n = r[0]; d = r[1]; if (d === 1) return "" + n; if (n < d) return n + "/" + d; var w = Math.floor(n / d), rem = n % d; if (rem === 0) return "" + w; return w + " " + rem + "/" + d; }
function u3accepted(n, d) { var r = u3red(n, d); var rn = r[0], rd = r[1]; var out = []; if (rd === 1) { out.push("" + rn); return out; } out.push(rn + "/" + rd); out.push(rn + " / " + rd); var mix = u3plain(n, d); if (mix.indexOf(" ") >= 0) out.push(mix); var dd = rd; while (dd % 2 === 0) dd /= 2; while (dd % 5 === 0) dd /= 5; if (dd === 1) { var v = rn / rd; out.push(("" + v).replace(/(\.\d*?)0+$/, "$1").replace(/\.$/, "")); } return out; }
/* Area model shading fixed November 27, 2026 (teacher Report a Problem, indicator 6.5):
   both bands now run the FULL length of the rectangle, as in the eNLightenED Focus for
   Learning model: the n1 rows are shaded across every column and the n2 columns down
   every row, and the overlap (the product) is where the two shadings cross. Before this
   fix the row shading stopped at the shaded columns, so a shaded row read as partial. */
function u3areaSVG(n1, d1, n2, d2) {
  var W = 252, H = 144, cw = W / d2, ch = H / d1, cells = "";
  for (var r = 0; r < d1; r++) for (var c = 0; c < d2; c++) {
    var inRow = r < n1, inCol = c < n2, fill = "none", op = "1";
    if (inRow && inCol) { fill = FIG_ACC; op = "0.55"; }
    else if (inCol) fill = FIG_SHADE;
    else if (inRow) { fill = FIG_ALT; op = "0.4"; }
    cells += "<rect x='" + (c * cw) + "' y='" + (r * ch) + "' width='" + cw + "' height='" + ch + "' fill='" + fill + "' fill-opacity='" + op + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
  }
  return "<svg viewBox='0 0 252 144' width='252' height='144' xmlns='http://www.w3.org/2000/svg'>" + cells + "<rect x='0' y='0' width='252' height='144' fill='none' stroke='" + FIG_INK + "' stroke-width='2.5'/></svg>";
}
function u3barSVG(total, shaded, group) {
  var W = 280, H = 46, cw = W / total, cells = "";
  for (var i = 0; i < total; i++) {
    var fill = i < shaded ? FIG_SHADE : "none";
    var sw = (i % group === 0 || i === total - 1) ? 2.5 : 1;
    cells += "<rect x='" + (i * cw) + "' y='4' width='" + cw + "' height='38' fill='" + fill + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    if (i % group === 0) cells += "<line x1='" + (i * cw) + "' y1='2' x2='" + (i * cw) + "' y2='44' stroke='" + FIG_INK + "' stroke-width='" + sw + "'/>";
  }
  cells += "<line x1='280' y1='2' x2='280' y2='44' stroke='" + FIG_INK + "' stroke-width='2.5'/>";
  return "<svg viewBox='0 0 280 50' width='280' height='50' xmlns='http://www.w3.org/2000/svg'>" + cells + "</svg>";
}
/* Diagram added November 30, 2026 (Jason's ruling, model audit): the stem of
   u3-model-frac-times-whole says a model shows the groups, but no figure was
   dealt. The words alone would suffice, and that is the point: the diagram is
   a support a student can use if they choose or need it. w bars, one per
   group, each split into d equal parts with the first n shaded, drawn from
   the deal's own numbers. */
function u3groupsSVG(w, d, n) {
  var bw = 252, bh = 28, gap = 10, pad = 2, cw = bw / d, bars = "";
  var H = pad * 2 + w * bh + (w - 1) * gap;
  for (var g = 0; g < w; g++) {
    var y0 = pad + g * (bh + gap);
    for (var j = 0; j < d; j++) {
      var fill = j < n ? FIG_SHADE : "none";
      bars += "<rect x='" + (pad + j * cw) + "' y='" + y0 + "' width='" + cw + "' height='" + bh + "' fill='" + fill + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    }
    bars += "<rect x='" + pad + "' y='" + y0 + "' width='" + bw + "' height='" + bh + "' fill='none' stroke='" + FIG_INK + "' stroke-width='2.5'/>";
  }
  return "<svg viewBox='0 0 " + (bw + pad * 2) + " " + H + "' width='" + (bw + pad * 2) + "' height='" + H + "' xmlns='http://www.w3.org/2000/svg'>" + bars + "</svg>";
}
/* Diagram added November 30, 2026 (Jason's ruling, model audit): the stem of
   u3-model-whole-div-frac says a diagram shows the wholes split into parts,
   but no figure was dealt. w circles in a row, each cut into d equal sectors
   by lines from the centre. The generator deals d from 3 to 10, so the
   narrowest sector is 36 degrees and stays legible at every dealt value.
   Drawn from the deal's own numbers. */
function u3pizzaSVG(w, d) {
  var r = 32, gap = 12, pad = 3, out = "";
  var W = pad * 2 + w * 2 * r + (w - 1) * gap, H = 2 * r + pad * 2;
  for (var i = 0; i < w; i++) {
    var cx = pad + r + i * (2 * r + gap), cy = pad + r;
    for (var j = 0; j < d; j++) {
      var a = -Math.PI / 2 + j * 2 * Math.PI / d;
      var x = Math.round((cx + r * Math.cos(a)) * 100) / 100, y = Math.round((cy + r * Math.sin(a)) * 100) / 100;
      out += "<line x1='" + cx + "' y1='" + cy + "' x2='" + x + "' y2='" + y + "' stroke='" + FIG_INK + "' stroke-width='1'/>";
    }
    out += "<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "' fill='none' stroke='" + FIG_INK + "' stroke-width='2'/>";
  }
  return "<svg viewBox='0 0 " + W + " " + H + "' width='" + W + "' height='" + H + "' xmlns='http://www.w3.org/2000/svg'>" + out + "</svg>";
}

// 1. L1, 6.4: model fraction times whole (equal groups).
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u3-context-multiply-expression
// CONTEXT: u3-multiply-mixed-cr
// CONTEXT: u3-divide-mixed-cr
// CONTEXT: u3-context-divide-expression
// CONTEXT: u3-identify-operation
// CONTEXT: u3-divide-word-cr
// CONTEXT: u3-successive-fractions
// CONTEXT: u3-mixed-multistep-cr
// CONTEXT: u3-model-whole-div-frac
E("u3-model-frac-times-whole", 3, ["6.4"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d = ri(3, 8), n = ri(1, d - 1), w = ri(2, 6);
    var vals = [u3disp(w * n, d), u3disp(n + w, d), u3disp(n, d), u3disp(w, d)];
    if (new Set(vals).size < 4) continue;
    P = { d: d, n: n, w: w, vals: vals };
  }
  if (!P) P = { d: 4, n: 3, w: 3, vals: [u3disp(9, 4), u3disp(6, 4), u3disp(3, 4), u3disp(3, 4)] };
  var prompt = "A model shows \\(" + P.w + "\\) equal groups. In each group, " + u3disp(P.n, P.d) + " is shaded. What is the total amount shaded?";
  var adds = []; for (var i = 0; i < P.w; i++) adds.push(FR(P.n, P.d));
  var red = u3red(P.n, P.d);
  var solution = "Read the model first: each of the \\(" + P.w + "\\) bars is split into \\(" + red[1] + "\\) equal parts with \\(" + red[0] + "\\) shaded, which is " + u3disp(P.n, P.d) + " of a bar. Counting the shaded parts across all the groups gives \\(" + P.w + " \\times " + red[0] + " = " + (P.w * red[0]) + "\\) shaded parts, and each part is \\(" + FR(1, red[1]) + "\\) of a whole, for a total of " + u3disp(P.w * red[0], red[1]) + ". The algebra agrees: add the same fraction once for each group, which is multiplication: \\[ \\begin{aligned} " + adds.join(" + ") + " &= " + P.w + " \\times " + FR(P.n, P.d) + " \\\\ &= " + FR(P.w * P.n, P.d) + " \\\\ &= " + u3plain(P.w * P.n, P.d) + " \\end{aligned} \\] So the total shaded is <b>" + u3disp(P.w * P.n, P.d) + "</b>.";
  var q = mcq(prompt,
    { t: P.vals[0], fb: "Correct. Each of the " + P.w + " groups contributes the same fraction." },
    [
      { t: P.vals[1], fb: "This adds the whole number to the numerator, but the model repeats the fraction instead." },
      { t: P.vals[2], fb: "That is the amount shaded in just one group." },
      { t: P.vals[3], fb: "This uses the whole number as a numerator over the same denominator, which is not repeated addition." }
    ],
    solution, { mode: "model-times-whole", n: P.n, d: P.d, w: P.w });
  /* The stem displays the fraction in lowest terms (u3disp reduces), so the
     bars are partitioned by the reduced denominator and numerator: the model
     shows exactly the fraction the stem names. */
  q.figure = u3groupsSVG(P.w, u3red(P.n, P.d)[1], u3red(P.n, P.d)[0]);
  return q;
}, ["Multiplication by a whole number means adding the fraction the same number of times.", "Use the model: first write the total as a repeated addition of the fraction."]);

// 2. L1, 6.7: estimate a product against benchmarks 0, 1/2, 1.
E("u3-estimate-product-benchmark", 3, ["6.7"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = ri(3, 10), n1 = ri(1, d1 - 1), d2 = ri(3, 10), n2 = ri(1, d2 - 1);
    var p = (n1 / d1) * (n2 / d2);
    var bench = [0, 0.5, 1], bi = 0, best = 9;
    bench.forEach(function (b, i) { var dd = Math.abs(p - b); if (dd < best) { best = dd; bi = i; } });
    if (best > 0.18) continue;
    var second = 9; bench.forEach(function (b, i) { if (i !== bi) second = Math.min(second, Math.abs(p - b)); });
    if (second - best < 0.12) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, p: p, bi: bi };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 2, d2: 3, p: 0.5, bi: 1 };
  var labels = ["0", "\\(" + FR(1, 2) + "\\)", "\\(" + FR(2, 2) + "\\)", "2"];
  var correct = labels[P.bi];
  var distractors = labels.filter(function (l, i) { return i !== P.bi; }).map(function (l) {
    var fb = l === "2" ? "A product of two fractions less than 1 is less than 1, so it cannot be near 2." : "Compare each factor with \\(" + FR(1, 2) + "\\) first: the product lands nearer a different benchmark.";
    return { t: l, fb: fb };
  });
  var prompt = "The product " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + " is closest to which benchmark?";
  var solution = "Estimate each factor: \\(" + FR(P.n1, P.d1) + "\\) is about \\(" + fmt(Math.round(P.n1 / P.d1 * 2) / 2) + "\\) and \\(" + FR(P.n2, P.d2) + "\\) is about \\(" + fmt(Math.round(P.n2 / P.d2 * 2) / 2) + "\\), and the exact product is \\(" + fmt(Math.round(P.p * 1000) / 1000) + "\\). So the product is closest to <b>" + correct + "</b>.";
  return mcq(prompt, { t: correct, fb: "Correct. Estimating each factor first puts the product nearest this benchmark." }, distractors, solution, { mode: "est-product", bi: P.bi });
}, ["Compare each fraction with one half before you multiply.", "Ask whether each factor is small, near one half, or near one."]);

// 3. L1, 6.9: model whole divided by a unit fraction.
E("u3-model-whole-div-frac", 3, ["6.9"], 1, "gen", function () {
  var w = ri(2, 6), d = ri(3, 10);
  var ans = w * d;
  var thing = pick(["wholes", "pizzas", "ribbons", "litres of juice"]);
  var prompt = "A diagram shows \\(" + w + "\\) " + (thing === "wholes" ? "wholes" : "whole " + thing) + ". Each whole is split into \\(" + d + "\\) equal parts, modelling \\(" + w + " \\div " + FR(1, d) + "\\). How many parts are there in all?";
  var solution = "Read the diagram first: each of the \\(" + w + "\\) wholes is split into \\(" + d + "\\) equal parts, and counting the parts in all the wholes gives \\(" + w + " \\times " + d + " = " + ans + "\\) parts. The algebra agrees: dividing by \\(" + FR(1, d) + "\\) is multiplying by \\(" + d + "\\): \\[ \\begin{aligned} " + w + " \\div " + FR(1, d) + " &= " + w + " \\times " + d + " \\\\ &= " + ans + " \\end{aligned} \\] So there are <b>" + ans + " parts</b> in all.";
  var q = mcq(prompt,
    { t: "" + ans, fb: "Correct. Multiply the number of wholes by the parts in each whole." },
    [
      { t: "" + (w + d), fb: "This adds the two numbers, but each whole holds several parts." },
      { t: "" + d, fb: "That counts the parts in only one whole." },
      { t: "" + (w * (d + 1)), fb: "This counts one extra part in every whole." }
    ],
    solution, { mode: "model-whole-div", w: w, d: d });
  q.figure = u3pizzaSVG(w, d);
  return q;
}, ["On the diagram, count the parts inside one whole first, then scale up to all the wholes.", "Division by a unit fraction asks how many of those parts fit."]);

// 4. L1, 6.8: multiply two proper fractions, small denominators.
E("u3-multiply-two-fractions", 3, ["6.8"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d1 = ri(2, 6), n1 = ri(1, d1 - 1), d2 = ri(2, 6), n2 = ri(1, d2 - 1);
    if (d1 === d2 && n1 === n2) continue;
    var vals = [u3disp(n1 * n2, d1 * d2), u3disp(n1 + n2, d1 + d2), u3disp(n1 * n2, d1 + d2), u3disp(n1 + n2, d1 * d2)];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 2, d1: 3, n2: 3, d2: 5, vals: [u3disp(6, 15), u3disp(5, 8), u3disp(6, 8), u3disp(5, 15)] };
  var g1 = u3gcd(P.n1, P.d2), g2 = u3gcd(P.n2, P.d1);
  var prompt = "Multiply: " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + ". Give the answer in lowest terms.";
  var solution = "Multiply the numerators and multiply the denominators, cancelling first where possible: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.n1 * P.n2, P.d1 * P.d2) + " \\\\ &= " + FR(u3red(P.n1 * P.n2, P.d1 * P.d2)[0], u3red(P.n1 * P.n2, P.d1 * P.d2)[1]) + " \\end{aligned} \\] So the product is <b>" + P.vals[0] + "</b>.";
  return mcq(prompt,
    { t: P.vals[0], fb: "Correct. Numerators multiply, denominators multiply, then reduce." },
    [
      { t: P.vals[1], fb: "This adds across the tops and bottoms, which is not how fractions multiply." },
      { t: P.vals[2], fb: "The numerators are multiplied but the denominators are added instead of multiplied." },
      { t: P.vals[3], fb: "The denominators are multiplied but the numerators are added instead of multiplied." }
    ],
    solution, { mode: "mult-basic", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["For multiplication, no common denominator is needed.", "Cancel any numerator with any denominator before you multiply."]);

// 5. L2, 6.5: area model product with a partitioned rectangle figure.
E("u3-area-model-product", 3, ["6.5"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 200 && !P; t++) {
    var d1 = ri(3, 5), n1 = ri(1, d1 - 1), d2 = ri(3, 6), n2 = ri(1, d2 - 1);
    var vals = [u3disp(n1 * n2, d1 * d2), u3disp(n1, d1), u3disp(n2, d2), u3disp(n1 + n2, d1 + d2)];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 2, d1: 3, n2: 3, d2: 4, vals: [u3disp(6, 12), u3disp(2, 3), u3disp(3, 4), u3disp(5, 7)] };
  var prompt = "A rectangle is split into \\(" + P.d1 + "\\) equal rows and \\(" + P.d2 + "\\) equal columns. " + P.n1 + " of the rows and " + P.n2 + " of the columns are shaded, modelling " + u3disp(P.n1, P.d1) + " \\(\\times\\) " + u3disp(P.n2, P.d2) + ". What fraction of the whole rectangle is shaded both ways, in the overlap?";
  var solution = "The overlap covers \\(" + (P.n1 * P.n2) + "\\) of the \\(" + (P.d1 * P.d2) + "\\) small cells: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.n1 * P.n2, P.d1 * P.d2) + " \\\\ &= " + FR(u3red(P.n1 * P.n2, P.d1 * P.d2)[0], u3red(P.n1 * P.n2, P.d1 * P.d2)[1]) + " \\end{aligned} \\] So the overlap is <b>" + P.vals[0] + "</b> of the rectangle.";
  var q = mcq(prompt,
    { t: P.vals[0], fb: "Correct. The overlap is the product of the two shaded fractions." },
    [
      { t: P.vals[1], fb: "That is only the fraction of rows shaded, ignoring the columns." },
      { t: P.vals[2], fb: "That is only the fraction of columns shaded, ignoring the rows." },
      { t: P.vals[3], fb: "This adds the shaded parts instead of finding their overlap." }
    ],
    solution, { mode: "area-model", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
  q.figure = u3areaSVG(P.n1, P.d1, P.n2, P.d2);
  return q;
}, ["The overlap is where the row shading and the column shading cross.", "Count the overlap cells, then count all the cells in the rectangle."]);

// 6. L2, 6.6: provide a context, choose the multiplication expression.
E("u3-context-multiply-expression", 3, ["6.6"], 1, "gen", function () {
  var tmpls = [
    function (a, b) { return "A recipe uses " + a + " of a bag of flour, and a baker makes " + b + " of the recipe. Which expression gives the fraction of the whole bag used?"; },
    function (a, b) { return "A garden plot is " + a + " planted. Of the planted part, " + b + " grows tomatoes. Which expression gives the fraction of the whole plot growing tomatoes?"; },
    function (a, b) { return "A ferry tank is " + a + " full. On one crossing, " + b + " of the fuel in the tank is used. Which expression gives the fraction of a full tank used?"; },
    function (a, b) { return "A class spends " + a + " of a school day on a field trip. Of that time, " + b + " is spent on the bus. Which expression gives the fraction of the whole day spent on the bus?"; }
  ];
  var d1 = ri(3, 8), n1 = ri(1, d1 - 1), d2 = ri(3, 8), n2 = ri(1, d2 - 1);
  if (u3plain(n1, d1) === u3plain(n2, d2)) { n2 = n2 % (d2 - 1) + 1; if (u3plain(n1, d1) === u3plain(n2, d2)) n1 = n1 % (d1 - 1) + 1; }
  var A = u3disp(n1, d1), B = u3disp(n2, d2);
  var prompt = pick(tmpls)(A, B);
  var mult = "\\(" + FR(n1, d1) + " \\times " + FR(n2, d2) + "\\)";
  var solution = "Taking a fraction of a fraction is multiplication: \\[ \\begin{aligned} " + FR(n1, d1) + " \\times " + FR(n2, d2) + " \\end{aligned} \\] So the expression is <b>" + mult + "</b>.";
  return mcq(prompt,
    { t: mult, fb: "Correct. A fraction of a fraction is found by multiplying." },
    [
      { t: "\\(" + FR(n1, d1) + " \\div " + FR(n2, d2) + "\\)", fb: "Division answers how many fit, but this context takes a part of a part." },
      { t: "\\(" + FR(n1, d1) + " + " + FR(n2, d2) + "\\)", fb: "Addition joins two separate amounts, but the second fraction acts on the first amount." },
      { t: "\\(" + FR(n2, d2) + " \\div " + FR(n1, d1) + "\\)", fb: "This reverses the two amounts and divides, which does not match a part of a part." }
    ],
    solution, { mode: "ctx-mult-expr", n1: n1, d1: d1, n2: n2, d2: d2 });
}, ["Look for the words of or part of a part in the context.", "A fraction of another fraction is a multiplication."]);

// 7. L2, 6.8, CR 3: multiply a mixed number by a fraction in context (typed answer).
E("u3-multiply-mixed-cr", 3, ["6.8"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var w = ri(1, 3), d1 = pick([2, 3, 4, 5, 6]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 3, 4, 5, 6, 8]), n2 = ri(1, d2 - 1);
    var imp = w * d1 + n1;
    var rn = imp * n2, rd = d1 * d2;
    if (u3red(rn, rd)[1] > 8) continue;
    P = { w: w, n1: n1, d1: d1, n2: n2, d2: d2, imp: imp, rn: rn, rd: rd };
  }
  if (!P) P = { w: 2, n1: 1, d1: 2, n2: 3, d2: 4, imp: 5, rn: 15, rd: 8 };
  var prompt = "A hiking trail is " + u3disp(P.imp, P.d1) + " km long. A group hikes " + u3disp(P.n2, P.d2) + " of the trail. How many kilometres do they hike? Give your answer as a fraction or mixed number in lowest terms.";
  var rr = u3red(P.rn, P.rd);
  var solution = "Convert the mixed number to an improper fraction, then multiply: \\[ \\begin{aligned} " + P.w + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + FR(P.imp, P.d1) + " \\times " + FR(P.n2, P.d2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr[0], rr[1]) + " \\end{aligned} \\] So they hike <b>" + u3disp(P.rn, P.rd) + " km</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "mult-mixed-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Change the mixed number to an improper fraction before multiplying.", "First rewrite the trail length as a single fraction."]);

// 8. L2, 6.11: estimate a quotient against whole number benchmarks.
E("u3-estimate-quotient-benchmark", 3, ["6.11"], 2, "gen", function () {
  var cats = ["Less than 1", "About 1", "About 2", "More than 2"];
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
    var q = (n1 / d1) / (n2 / d2);
    var ci = -1;
    if (q < 0.8) ci = 0; else if (q <= 1.3) ci = 1; else if (q >= 1.6 && q <= 2.4) ci = 2; else if (q > 2.6) ci = 3;
    if (ci < 0) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, q: q, ci: ci };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 1, d2: 4, q: 3, ci: 3 };
  var prompt = "Estimate the quotient " + u3disp(P.n1, P.d1) + " \\(\\div\\) " + u3disp(P.n2, P.d2) + ". Which description fits it best?";
  var solution = "Dividing by a fraction asks how many of the divisor fit into the dividend. Here the exact quotient is \\(" + fmt(Math.round(P.q * 100) / 100) + "\\): \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " = " + fmt(Math.round(P.q * 100) / 100) + " \\end{aligned} \\] So the quotient is <b>" + cats[P.ci].toLowerCase() + "</b>.";
  return mcq(prompt,
    { t: cats[P.ci], fb: "Correct. The divisor fits into the dividend about that many times." },
    cats.filter(function (c, i) { return i !== P.ci; }).map(function (c) { return { t: c, fb: "Compare the sizes: a smaller divisor fits more times, so check how many divisors fit before choosing." }; }),
    solution, { mode: "est-quotient", ci: P.ci });
}, ["Ask how many times the divisor fits into the dividend.", "If the divisor is smaller than the dividend, the quotient is greater than 1."]);

// 9. L2, 6.12: divide a proper fraction by a proper fraction.
E("u3-divide-frac-by-frac", 3, ["6.12"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = ri(2, 9), n1 = ri(1, d1 - 1), d2 = ri(2, 9), n2 = ri(1, d2 - 1);
    var vals = [u3disp(n1 * d2, d1 * n2), u3disp(d1 * n2, n1 * d2), u3disp(n1 * n2, d1 * d2), u3disp(d1 * n2, n1 * d2) === u3disp(n1 * d2, d1 * n2) ? "x" : u3disp(d1 * d2, n1 * n2)];
    var inv = u3disp(d1 * n2, n1 * d2);
    vals = [u3disp(n1 * d2, d1 * n2), u3disp(d1 * d2, n1 * n2), u3disp(n1 * n2, d1 * d2), inv];
    if (new Set(vals).size < 4) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, vals: vals };
  }
  if (!P) P = { n1: 3, d1: 4, n2: 2, d2: 5, vals: [u3disp(15, 8), u3disp(20, 6), u3disp(6, 20), u3disp(8, 15)] };
  var prompt = "Divide: " + u3disp(P.n1, P.d1) + " \\(\\div\\) " + u3disp(P.n2, P.d2) + ". Give the answer in lowest terms.";
  var rr = u3red(P.n1 * P.d2, P.d1 * P.n2);
  var solution = "Multiply by the reciprocal of the divisor: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.n1 * P.d2, P.d1 * P.n2) + " \\\\ &= " + FR(rr[0], rr[1]) + " \\end{aligned} \\] So the quotient is <b>" + P.vals[0] + "</b>.";
  return mcq(prompt,
    { t: P.vals[0], fb: "Correct. Only the divisor is flipped, then multiply." },
    [
      { t: P.vals[1], fb: "This flips both fractions, but only the divisor is flipped." },
      { t: P.vals[2], fb: "This multiplies straight across without flipping the divisor." },
      { t: P.vals[3], fb: "This flips the first fraction instead of the divisor." }
    ],
    solution, { mode: "div-frac-frac", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Division by a fraction means multiply by its reciprocal.", "Flip only the second fraction, the divisor."]);

// 10. L2, 6.10, CR 3: model fraction divided by fraction with a bar figure (typed answer).
E("u3-model-division-bar", 3, ["6.10"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = pick([2, 3, 4, 5, 6, 8]), n1 = ri(1, d1 - 1), d2 = pick([2, 3, 4, 5, 6, 8]);
    var L = (d1 * d2) / u3gcd(d1, d2);
    if (L > 20) continue;
    var shaded = n1 * (L / d1), grp = L / d2;
    if (shaded % grp !== 0) continue;
    var cnt = shaded / grp;
    if (cnt < 2) continue;
    P = { n1: n1, d1: d1, d2: d2, L: L, shaded: shaded, grp: grp, cnt: cnt };
  }
  if (!P) P = { n1: 2, d1: 3, d2: 6, L: 6, shaded: 4, grp: 1, cnt: 4 };
  var item = pick(["strip", "ribbon", "rope", "board"]);
  var prompt = "A bar model shows " + u3disp(P.n1, P.d1) + " of a " + item + " shaded. The " + item + " is split into \\(" + P.L + "\\) equal small parts, and the bold marks group the parts into servings of " + u3disp(1, P.d2) + " of a " + item + " each. How many servings are in the shaded part?";
  var solution = "Use the common split of \\(" + P.L + "\\) parts: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " &= " + FR(P.shaded, P.L) + " \\\\ " + FR(1, P.d2) + " &= " + FR(P.grp, P.L) + " \\\\ " + P.shaded + " \\div " + P.grp + " &= " + P.cnt + " \\end{aligned} \\] So there are <b>" + P.cnt + " servings</b> in the shaded part.";
  var q = numq(prompt, P.cnt, 0, solution, { mode: "model-div-bar", n1: P.n1, d1: P.d1, d2: P.d2 });
  q.figure = u3barSVG(P.L, P.shaded, P.grp);
  return q;
}, ["Rewrite both fractions using the small parts shown on the bar.", "Count the shaded small parts, then divide by the parts in one serving."]);

// 11. L2, 6.13, CR 3: divide with a mixed number in context (typed answer).
E("u3-divide-mixed-cr", 3, ["6.13"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var w = ri(2, 5), d1 = pick([2, 3, 4]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 3, 4, 6]), n2 = ri(1, d2 - 1);
    var imp = w * d1 + n1;
    var rn = imp * d2, rd = d1 * n2;
    var rr = u3red(rn, rd);
    if (rr[1] > 4 || rr[0] / rr[1] < 2) continue;
    P = { w: w, n1: n1, d1: d1, n2: n2, d2: d2, imp: imp, rn: rn, rd: rd };
  }
  if (!P) P = { w: 3, n1: 1, d1: 2, n2: 1, d2: 2, imp: 7, rn: 14, rd: 2 };
  var prompt = "A rope is " + u3disp(P.imp, P.d1) + " m long. It is cut into pieces that are each " + u3disp(P.n2, P.d2) + " m long. How many pieces are cut? Give your answer as a number, fraction or mixed number in lowest terms.";
  var rr2 = u3red(P.rn, P.rd);
  var solution = "Convert the mixed number, then multiply by the reciprocal of the piece length: \\[ \\begin{aligned} " + P.w + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.imp, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr2[0], rr2[1]) + " \\end{aligned} \\] So the number of pieces is <b>" + u3disp(P.rn, P.rd) + "</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "div-mixed-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["Change the mixed number to an improper fraction first.", "Dividing by a piece length asks how many pieces fit, so flip the divisor and multiply."]);

// 12. L2, 6.14: provide a context, choose the division expression.
E("u3-context-divide-expression", 3, ["6.14"], 1, "gen", function () {
  var tmpls = [
    function (a, b) { return "A ribbon " + a + " m long is cut into pieces that are each " + b + " m long. Which expression gives the number of pieces?"; },
    function (a, b) { return "A jug holds " + a + " L of juice. It is poured equally into bottles that each hold " + b + " L. Which expression gives the number of bottles filled?"; },
    function (a, b) { return "A trail crew has " + a + " kg of gravel to spread in loads of " + b + " kg each. Which expression gives the number of loads?"; },
    function (a, b) { return "A tank holds " + a + " L of water. Each watering can takes " + b + " L. Which expression gives the number of cans that can be filled?"; }
  ];
  var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
  if (u3plain(n1, d1) === u3plain(n2, d2)) { n2 = n2 % (d2 - 1) + 1; if (u3plain(n1, d1) === u3plain(n2, d2)) n1 = n1 % (d1 - 1) + 1; }
  var A = u3disp(n1, d1), B = u3disp(n2, d2);
  var prompt = pick(tmpls)(A, B);
  var div = "\\(" + FR(n1, d1) + " \\div " + FR(n2, d2) + "\\)";
  var solution = "The context asks how many groups of one size fit into a total, which is division with the total first: \\[ \\begin{aligned} " + FR(n1, d1) + " \\div " + FR(n2, d2) + " \\end{aligned} \\] So the expression is <b>" + div + "</b>.";
  return mcq(prompt,
    { t: div, fb: "Correct. The total is divided by the size of each group." },
    [
      { t: "\\(" + FR(n2, d2) + " \\div " + FR(n1, d1) + "\\)", fb: "This puts the group size first, but division starts from the total amount." },
      { t: "\\(" + FR(n1, d1) + " \\times " + FR(n2, d2) + "\\)", fb: "Multiplication takes a part of a part, but this context counts how many groups fit." },
      { t: "\\(" + FR(n1, d1) + " - " + FR(n2, d2) + "\\)", fb: "Subtraction finds what is left after one removal, not the number of groups." }
    ],
    solution, { mode: "ctx-div-expr", n1: n1, d1: d1, n2: n2, d2: d2 });
}, ["Ask whether the context counts groups that fit into a total.", "In a division expression, the total amount comes first."]);

// 13. L2, 6.16, CR 2: order of operations with fractions (numeric answer as a decimal).
E("u3-order-of-ops-fractions", 3, ["6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var d1 = pick([2, 4, 5, 8, 10]), n1 = ri(1, d1 - 1);
    var d2 = pick([2, 4, 5, 8, 10]), n2 = ri(1, d2 - 1);
    var w = ri(2, 6);
    var val = n1 / d1 + (n2 / d2) * w;
    if (Math.abs(val * 1000 - Math.round(val * 1000)) > 1e-9) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, w: w, val: Math.round(val * 1000) / 1000 };
  }
  if (!P) P = { n1: 1, d1: 2, n2: 3, d2: 4, w: 2, val: 2 };
  var prompt = "Evaluate: \\(" + FR(P.n1, P.d1) + " + " + FR(P.n2, P.d2) + " \\times " + P.w + "\\). Give your answer as a decimal.";
  var prod = u3red(P.n2 * P.w, P.d2);
  var solution = "Multiplication is done before addition: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " + " + FR(P.n2, P.d2) + " \\times " + P.w + " &= " + FR(P.n1, P.d1) + " + " + FR(prod[0], prod[1]) + " \\\\ &= " + fmt(P.val) + " \\end{aligned} \\] So the value is <b>" + fmt(P.val) + "</b>.";
  return numq(prompt, P.val, 0.01, solution, { mode: "ooo-frac", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2, w: P.w });
}, ["Multiplication comes before addition in the order of operations.", "First work out the fraction times the whole number."]);

// 14. L2, 6.15: identify the operation a context requires.
E("u3-identify-operation", 3, ["6.15"], 1, "gen", function () {
  var dens = [3, 4, 5, 6, 8];
  function F() { var d = pick(dens); return u3disp(ri(1, d - 1), d); }
  function G() { var d = pick(dens); var n = ri(1, d - 1); return u3disp(d + n, d); }
  var scens = [
    { op: "Multiplication", txt: function () { return "A muffin recipe calls for " + F() + " cup of berries. A cook makes " + F() + " of the recipe. Which operation finds the cups of berries used?"; } },
    { op: "Multiplication", txt: function () { return "A rope is " + G() + " m long. A climber uses " + F() + " of the rope. Which operation finds the length used?"; } },
    { op: "Division", txt: function () { return "A board " + G() + " m long is cut into shelves that are each " + F() + " m long. Which operation finds the number of shelves?"; } },
    { op: "Division", txt: function () { return F() + " L of soup is shared equally into servings of " + F() + " L each. Which operation finds the number of servings?"; } },
    { op: "Addition", txt: function () { return "A hiker walks " + F() + " km before lunch and " + F() + " km after lunch. Which operation finds the total distance?"; } },
    { op: "Addition", txt: function () { return "A jug holds " + F() + " L of water and " + F() + " L more is poured in. Which operation finds how much water is in the jug now?"; } },
    { op: "Subtraction", txt: function () { return "A tank holds " + G() + " L of fuel and " + F() + " L is used on a trip. Which operation finds the fuel left?"; } },
    { op: "Subtraction", txt: function () { return "A ribbon is " + G() + " m long and a piece " + F() + " m long is cut off. Which operation finds the length remaining?"; } }
  ];
  var s = pick(scens);
  var ops = ["Addition", "Subtraction", "Multiplication", "Division"];
  var why = { "Multiplication": "It takes a fraction of an amount.", "Division": "It counts how many groups of a size fit into a total.", "Addition": "It joins two amounts into a total.", "Subtraction": "It finds what remains after part is taken away." };
  var prompt = s.txt();
  var solution = "Read the context for what is being found. " + why[s.op] + " So the operation is <b>" + s.op.toLowerCase() + "</b>.";
  return mcq(prompt,
    { t: s.op, fb: "Correct. " + why[s.op] },
    ops.filter(function (o) { return o !== s.op; }).map(function (o) { return { t: o, fb: "That operation does not match what the context asks for. " + why[o] }; }),
    solution, { mode: "identify-op", op: s.op });
}, ["Decide what the answer measures: a total, a remainder, a part of a part, or a count of groups.", "Match the story to the operation before looking at the numbers."]);

// 15. L2, 6.12, CR 2: solve a division problem in context (typed answer).
E("u3-divide-word-cr", 3, ["6.12"], 1, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = ri(3, 9), n1 = ri(1, d1 - 1), d2 = ri(3, 9), n2 = ri(1, d2 - 1);
    var rn = n1 * d2, rd = d1 * n2, rr = u3red(rn, rd);
    if (rr[1] > 6) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, rn: rn, rd: rd };
  }
  if (!P) P = { n1: 5, d1: 6, n2: 1, d2: 3, rn: 15, rd: 6 };
  var prompt = "A water tank holds " + u3disp(P.n1, P.d1) + " L. Each bottle is filled with " + u3disp(P.n2, P.d2) + " L. How many bottles can be filled? Give your answer as a number, fraction or mixed number in lowest terms.";
  var rr2 = u3red(P.rn, P.rd);
  var solution = "Divide the total by the amount per bottle: \\[ \\begin{aligned} " + FR(P.n1, P.d1) + " \\div " + FR(P.n2, P.d2) + " &= " + FR(P.n1, P.d1) + " \\times " + FR(P.d2, P.n2) + " \\\\ &= " + FR(P.rn, P.rd) + " \\\\ &= " + FR(rr2[0], rr2[1]) + " \\end{aligned} \\] So the number of bottles is <b>" + u3disp(P.rn, P.rd) + "</b>.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "div-word-cr", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2 });
}, ["The total is divided by the size of one bottle.", "Flip the divisor and multiply."]);

// 16. L3, 6.15 and 6.16: successive fractions of an amount.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.16 names solving a given problem involving positive fractions; the deal runs the unit's canonical remainder template, fraction of the amount, subtract, fraction of what is left, subtract. Indicator-wording ceiling and negative test.
// LEVELBASIS: u3-successive-fractions=take a fraction of an amount, then a fraction of the remainder (6.15, 6.16)
E("u3-successive-fractions", 3, ["6.15", "6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 300 && !P; t++) {
    var a = pick([2, 3, 4, 5]), b = pick([2, 3, 4, 5]);
    var M = a * b * ri(2, 6);
    var spent1 = M / a, left1 = M - spent1, spent2 = left1 / b, left2 = left1 - spent2;
    var wrong1 = M - M / a - M / b;
    var wrong2 = left1;
    var wrong3 = M - spent2;
    var vals = [left2, wrong1, wrong2, wrong3];
    if (new Set(vals).size < 4 || wrong1 <= 0) continue;
    P = { a: a, b: b, M: M, spent1: spent1, left1: left1, spent2: spent2, left2: left2, wrong1: wrong1, wrong3: wrong3 };
  }
  if (!P) P = { a: 2, b: 3, M: 36, spent1: 18, left1: 18, spent2: 6, left2: 12, wrong1: 6, wrong3: 30 };
  var prompt = "Maya has $" + P.M + ". She spends " + u3disp(1, P.a) + " of her money on a book. Then she spends " + u3disp(1, P.b) + " of what is left on a game. How much money does she have left?";
  var solution = "Work one step at a time, because the second fraction acts on what remains: \\[ \\begin{aligned} " + P.M + " \\times " + FR(1, P.a) + " &= " + P.spent1 + " \\\\ " + P.M + " - " + P.spent1 + " &= " + P.left1 + " \\\\ " + P.left1 + " \\times " + FR(1, P.b) + " &= " + P.spent2 + " \\\\ " + P.left1 + " - " + P.spent2 + " &= " + P.left2 + " \\end{aligned} \\] So she has <b>$" + P.left2 + "</b> left.";
  return mcq(prompt,
    { t: "$" + P.left2, fb: "Correct. The second fraction is taken from the amount left after the first purchase." },
    [
      { t: "$" + P.wrong1, fb: "This takes both fractions from the full $" + P.M + ", but the second fraction acts on what is left." },
      { t: "$" + P.left1, fb: "That is the amount left after the book only; the game purchase still has to come off." },
      { t: "$" + P.wrong3, fb: "This subtracts only the second spending from the full amount and skips the book." }
    ],
    solution, { mode: "successive-frac", a: P.a, b: P.b, M: P.M });
}, ["The second fraction is of the amount left, not of the starting amount.", "Find what remains after the first spending before applying the second fraction."]);

// 17. L3, 6.15 and 6.16, CR 3: two step problem, use part then add more (typed answer).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The written form of the same taught chain: fraction of the flour used, subtract it, then add the amount bought (6.15, 6.16). Three cued steps in the order the stem gives them; no path to find. Indicator-wording ceiling.
// LEVELBASIS: u3-mixed-multistep-cr=work a three-step fraction problem: part used, subtract, add (6.15, 6.16)
E("u3-mixed-multistep-cr", 3, ["6.15", "6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var d1 = pick([2, 3, 4]), w = ri(2, 5), n1 = ri(1, d1 - 1);
    var imp = w * d1 + n1;
    var d2 = pick([2, 3, 4, 5, 6]), n2 = ri(1, d2 - 1);
    if ((imp * n2) % (d1 * d2) !== 0) continue;
    var used = (imp * n2) / (d1 * d2);
    var d3 = pick([2, 3, 4, 5, 6, 8]), n3 = ri(1, d3 - 1);
    var rn = (imp - used * d1) * d3 + n3 * d1, rd = d1 * d3;
    var rr = u3red(rn, rd);
    if (rr[1] > 8) continue;
    P = { w: w, n1: n1, d1: d1, imp: imp, n2: n2, d2: d2, used: used, n3: n3, d3: d3, rn: rn, rd: rd };
  }
  if (!P) P = { w: 3, n1: 1, d1: 2, imp: 7, n2: 1, d2: 2, used: 3, n3: 1, d3: 4, rn: 9, rd: 4 };
  var leftN = P.imp - P.used * P.d1;
  var prompt = "A baker has " + u3disp(P.imp, P.d1) + " kg of flour. She uses " + u3disp(P.n2, P.d2) + " of the flour in the morning. Then she buys " + u3disp(P.n3, P.d3) + " kg more. How many kilograms of flour does she have now? Give your answer as a fraction or mixed number in lowest terms.";
  var solution = "First find the part used, then subtract it and add the new flour: \\[ \\begin{aligned} " + FR(P.imp, P.d1) + " \\times " + FR(P.n2, P.d2) + " &= " + P.used + " \\\\ " + FR(P.imp, P.d1) + " - " + P.used + " &= " + FR(leftN, P.d1) + " \\\\ " + FR(leftN, P.d1) + " + " + FR(P.n3, P.d3) + " &= " + u3plain(P.rn, P.rd) + " \\end{aligned} \\] So she has <b>" + u3disp(P.rn, P.rd) + " kg</b> of flour now.";
  return textq(prompt, u3accepted(P.rn, P.rd), solution, { mode: "multistep-cr", imp: P.imp, d1: P.d1, n2: P.n2, d2: P.d2, n3: P.n3, d3: P.d3 });
}, ["Split the problem into steps: find the part used, subtract, then add.", "First multiply to find how much flour the morning baking used."]);

// 18. L3, 6.16, CR 2: bracketed multiply then divide chain (numeric answer as a decimal).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.16 names solving a problem involving positive fractions taking order of operations into consideration; each deal is that named chain (brackets, division, then addition) answered as a decimal. Indicator-wording ceiling.
// LEVELBASIS: u3-mult-div-chain-cr=evaluate a bracketed fraction chain using order of operations (6.16)
E("u3-mult-div-chain-cr", 3, ["6.16"], 2, "gen", function () {
  var P = null;
  for (var t = 0; t < 400 && !P; t++) {
    var pool = [2, 4, 5, 8, 10];
    var d1 = pick(pool), n1 = ri(1, d1 - 1), d2 = pick(pool), n2 = ri(1, d2 - 1), d3 = pick(pool), n3 = ri(1, d3 - 1);
    var d4 = pick(pool), n4 = ri(1, d4 - 1);
    var val = (n1 / d1) * (n2 / d2) / (n3 / d3) + n4 / d4;
    if (Math.abs(val * 1000 - Math.round(val * 1000)) > 1e-9) continue;
    if (val <= 0) continue;
    P = { n1: n1, d1: d1, n2: n2, d2: d2, n3: n3, d3: d3, n4: n4, d4: d4, val: Math.round(val * 1000) / 1000 };
  }
  if (!P) P = { n1: 1, d1: 2, n2: 3, d2: 4, n3: 1, d3: 2, n4: 1, d4: 4, val: 1 };
  var prompt = "Evaluate: \\(\\left(" + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + "\\right) \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + "\\). Give your answer as a decimal.";
  var step1 = fmt(Math.round((P.n1 / P.d1) * (P.n2 / P.d2) * 1000) / 1000);
  var step2 = fmt(Math.round((P.n1 / P.d1) * (P.n2 / P.d2) / (P.n3 / P.d3) * 1000) / 1000);
  var solution = "Do the brackets first, then the division, then the addition: \\[ \\begin{aligned} \\left(" + FR(P.n1, P.d1) + " \\times " + FR(P.n2, P.d2) + "\\right) \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + " &= " + step1 + " \\div " + FR(P.n3, P.d3) + " + " + FR(P.n4, P.d4) + " \\\\ &= " + step2 + " + " + FR(P.n4, P.d4) + " \\\\ &= " + fmt(P.val) + " \\end{aligned} \\] So the value is <b>" + fmt(P.val) + "</b>.";
  return numq(prompt, P.val, 0.01, solution, { mode: "chain-cr", n1: P.n1, d1: P.d1, n2: P.n2, d2: P.d2, n3: P.n3, d3: P.d3 });
}, ["Brackets first, then division, then addition.", "Start with the product inside the brackets."]);

// 19. L3, 6.7 and 6.11: reasoning about products and quotients (variant set).
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.7 names estimating the product of two proper fractions against benchmarks and 6.11 estimating a quotient and comparing it to benchmarks; each deal is settled by the one taught benchmark fact for its case (a product of two proper fractions sits below each factor; dividing by a small fraction gives more than the dividend). Indicator-wording ceiling.
// LEVELBASIS: u3-estimate-reasoning-var=estimate a fraction product or quotient against whole number benchmarks (6.7, 6.11)
E("u3-estimate-reasoning-var", 3, ["6.7", "6.11"], 2, "var", varset([
  function () {
    var prompt = "Which statement about the product \\(" + FR(7, 8) + " \\times " + FR(8, 9) + "\\) is true?";
    var solution = "Both factors are less than 1, so the product is smaller than each factor: \\[ \\begin{aligned} " + FR(7, 8) + " \\times " + FR(8, 9) + " &= " + FR(56, 72) + " = " + FR(7, 9) + " \\end{aligned} \\] Since \\(" + FR(7, 9) + "\\) is less than \\(" + FR(7, 8) + "\\), the product is <b>less than \\(" + FR(7, 8) + "\\)</b>.";
    return mcq(prompt,
      { t: "The product is less than \\(" + FR(7, 8) + "\\)", fb: "Correct. Multiplying by a fraction less than 1 shrinks the amount." },
      [
        { t: "The product is greater than 1", fb: "A product of two numbers each less than 1 stays less than 1." },
        { t: "The product is greater than \\(" + FR(8, 9) + "\\)", fb: "The product is smaller than both factors, not greater." },
        { t: "The product equals \\(" + FR(7, 8) + "\\)", fb: "That would only happen if the other factor were exactly 1." }
      ],
      solution, { mode: "reason-product-shrink" });
  },
  function () {
    var prompt = "Which statement about the quotient \\(" + FR(3, 4) + " \\div " + FR(1, 8) + "\\) is true?";
    var solution = "The divisor is small, so it fits many times: \\[ \\begin{aligned} " + FR(3, 4) + " \\div " + FR(1, 8) + " &= " + FR(3, 4) + " \\times 8 \\\\ &= 6 \\end{aligned} \\] So the quotient is <b>greater than \\(" + FR(3, 4) + "\\)</b>.";
    return mcq(prompt,
      { t: "The quotient is greater than \\(" + FR(3, 4) + "\\)", fb: "Correct. Dividing by a fraction less than 1 gives a larger result." },
      [
        { t: "The quotient is less than \\(" + FR(1, 8) + "\\) in size", fb: "The quotient counts how many eighths fit, and several fit." },
        { t: "The quotient equals exactly \\(" + FR(3, 4) + "\\)", fb: "That would only happen if the divisor were exactly 1." },
        { t: "The quotient is between 0 and 1 in value", fb: "A divisor smaller than the dividend gives a quotient greater than 1." }
      ],
      solution, { mode: "reason-quotient-grow" });
  },
  function () {
    var prompt = "Which statement about the product \\(" + FR(5, 6) + " \\times " + FR(2, 3) + "\\) is true?";
    var solution = "Both factors are less than 1, and the product sits below the smaller factor: \\[ \\begin{aligned} " + FR(5, 6) + " \\times " + FR(2, 3) + " &= " + FR(10, 18) + " = " + FR(5, 9) + " \\end{aligned} \\] Since \\(" + FR(5, 9) + "\\) is less than \\(" + FR(2, 3) + "\\), the product is <b>less than \\(" + FR(2, 3) + "\\)</b>.";
    return mcq(prompt,
      { t: "The product is less than \\(" + FR(2, 3) + "\\)", fb: "Correct. The product of two fractions less than 1 is less than each of them." },
      [
        { t: "The product is between \\(" + FR(2, 3) + "\\) and \\(" + FR(5, 6) + "\\)", fb: "Multiplying by a fraction less than 1 moves below the smaller factor, not between them." },
        { t: "The product is greater than \\(" + FR(5, 6) + "\\)", fb: "The product cannot grow past the larger factor when the other factor is less than 1." },
        { t: "The product equals 1", fb: "Only factors that are reciprocals of each other multiply to 1." }
      ],
      solution, { mode: "reason-product-below-both" });
  }
]), ["Multiplying by a fraction less than 1 makes an amount smaller; dividing by one makes it larger.", "Compare each factor or divisor with 1 before deciding."]);

/* ----- bank-u4.js ----- */
// Math 8 Unit 4 Measuring Prisms and Cylinders question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 1281 to 1744).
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
// CRMARKS: u4-net-choose=2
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
// BIMODAL: u4-net-choose=a
// BIMODAL: u4-net-predict=a
// BIMODAL: u4-net-build-parts=a
// BIMODAL: u4-vol-rect-prism=a
// BIMODAL: u4-vol-missing-height=a
// BIMODAL: u4-base-volume-link=b
// BIMODAL: u4-holds-most=a
// BIMODAL: u4-position-volume=a
// BIMODAL: u4-sa-missing-edge=a
// Level 2 depth build, December 4, 2026 (remaining pre-midterm units): seven new Level 2 entries, one for each Unit 4 code that was fragile or had no Level 2 carrier (9.7, 9.8, 9.10, 10.1, 10.2, 10.11, 10.12).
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
/* Unit 4: Measuring Prisms and Cylinders */
function u4r1(x){return Math.round(x*10)/10;}
function u4r2(x){return Math.round(x*100)/100;}
function u4d3(val,cands){var out=[];for(var i=0;i<cands.length;i++){var c=cands[i];if(c!==val&&c>0&&out.indexOf(c)<0){out.push(c);}if(out.length===3){break;}}return out;}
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

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u4-sa-problem-wrap
// CONTEXT: u4-holds-most
// CONTEXT: u4-position-volume
// CONTEXT: u4-sa-open-tank
// CONTEXT: u4-vol-cylinder-diam
// CONTEXT: u4-vol-fill-added
// CONTEXT: u4-position-claim
// CONTEXT: u4-net-build-parts
// CONTEXT: u4-net-draw-dims
E("u4-net-match", 4, ["10.1"], 1, "gen", function(){
  var kind=pick(["rect","tri","cyl"]);
  var v1=ri(3,14), v2=ri(3,14), v3=ri(3,14);
  var names={rect:"Right rectangular prism", tri:"Right triangular prism", cyl:"Right cylinder"};
  var others=["Right rectangular prism","Right triangular prism","Right cylinder","Square-based pyramid"].filter(function(n){return n!==names[kind];});
  var opts=others.map(function(n){return {t:n, fb:"Count the shapes in the net and picture the fold: that object has a different set of faces."};});
  var q=mcq("The diagram shows a net laid flat. Which 3-D object does this net fold to make?",
    {t:names[kind], fb:"Yes: the shapes in the net are exactly the faces of that object."}, opts,
    "Picture each flap folding up around the shaded middle piece. The flat shapes become the faces of the solid, and this net folds to make <b>"+names[kind].toLowerCase()+"</b>.",
    {mode:kind, v1:v1, v2:v2, v3:v3});
  q.figure=u4netSVG(kind,v1,v2,v3);
  return q;
}, ["Count each shape in the net and think about which faces the finished object needs.", "Start with the shaded middle piece and fold each flap up around it in your mind."]);

E("u4-faces-identify", 4, ["10.3"], 1, "gen", function(){
  var kind=pick(["rect","tri","cyl"]);
  var a=ri(3,12), b=ri(3,12), c=ri(4,15), L=ri(5,16);
  if(kind==="tri")c=Math.max(Math.abs(a-b)+1,Math.min(a+b-1,c)); /* stage 2C: the triangular end must exist; legs dealt independently could violate the triangle inequality (fig-honesty-A). Deterministic after the deal, so no other deal moves. */
  var prompt, correct, cands, sol, fig;
  if(kind==="rect"){
    prompt="A right rectangular prism has length "+a+" cm, width "+b+" cm and height "+c+" cm. How many faces does it have in total?";
    correct=6; cands=[5,4,8,12,3];
    sol="A rectangular prism has a front and back, a left and right side, and a top and bottom: \\[ 2+2+2 = 6 \\] It has <b>6 faces</b>.";
    fig=rectangularPrismSVG(a,b,c,a+" cm",b+" cm",c+" cm");
  } else if(kind==="tri"){
    prompt="A right triangular prism is "+L+" cm long, and each triangular end has sides of "+a+" cm, "+b+" cm and "+c+" cm. How many faces does it have in total?";
    correct=5; cands=[6,4,7,9,3];
    sol="A triangular prism has 2 triangular ends and 3 rectangular sides: \\[ 2+3 = 5 \\] It has <b>5 faces</b>.";
    fig=u4triSVG(a,b,c,L);
  } else {
    prompt="A right cylinder has radius "+a+" cm and height "+L+" cm. How many flat faces does it have?";
    correct=2; cands=[1,3,0,4,5];
    sol="A cylinder has a flat circle at the top and a flat circle at the bottom. The side is curved, so it is not a flat face. It has <b>2 flat faces</b>.";
    fig=cylinderSVG(a,L,a+" cm",L+" cm");
  }
  var ds=u4d3(correct,cands);
  var opts=ds.map(function(d){return {t:String(d), fb:"Count again, one kind of face at a time: ends, then sides, then top and bottom."};});
  var q=mcq(prompt, {t:String(correct), fb:"Yes: that count covers every face of the solid exactly once."}, opts, sol, {mode:kind, a:a, b:b, L:L});
  q.figure=fig;
  return q;
}, ["List the faces by kind first: ends, sides, top and bottom.", "Count the faces of one kind, then add the counts for the other kinds."]);

E("u4-vol-base-times-height", 4, ["9.7"], 1, "gen", function(){
  var B=ri(8,60), h=ri(3,15);
  var obj=pick(["right prism","right triangular prism","right rectangular prism"]);
  var q=numq("A "+obj+" has a base with area "+B+" cm\\(^{2}\\) and a height of "+h+" cm. Find its volume, in cubic centimetres.", B*h, 0.01,
    "The volume of a right prism is the base area multiplied by the height: \\[ \\begin{aligned} V &= B \\times h \\\\ &= "+B+" \\times "+h+" \\\\ &= "+(B*h)+" \\end{aligned} \\] The volume is <b>"+(B*h)+" cm\\(^{3}\\)</b>.",
    {mode:"base-height", B:B, h:h}); q.figure=m8PrismBaseSVG(obj==="right triangular prism"?"tri":(obj==="right rectangular prism"?"rect":"generic"), B+" cm\u00B2", h+" cm"); return q;
}, ["For any right prism, volume is base area multiplied by height.", "Multiply the given base area by the given height."]);

E("u4-sa-from-net", 4, ["9.3"], 1, "gen", function(){
  var l=ri(3,11), w=ri(3,11), h=ri(2,9);
  var top=l*w, front=l*h, side=w*h;
  var sa=2*(top+front+side);
  var once=top+front+side;
  var ds=u4d3(sa,[once,2*top+front+side,top+2*front+2*side,sa+top,4*(top+front+side)]);
  var opts=ds.map(function(d){
    var fb=(d===once)?"That adds each different face only once: every face on a prism has a matching partner opposite it.":"That total double-counts or misses a face: each of the three face areas must appear exactly twice.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("A net of a right rectangular prism has three different face areas: "+top+" cm\\(^{2}\\) for the top, "+front+" cm\\(^{2}\\) for the front and "+side+" cm\\(^{2}\\) for the side. What is the surface area of the prism, in square centimetres?",
    {t:String(sa), fb:"Yes: each face area appears twice, once for each side of the prism."}, opts,
    "Surface area is the total area of the 2-D faces in the net. Each different face has an identical partner opposite it: \\[ \\begin{aligned} SA &= 2("+top+"+"+front+"+"+side+") \\\\ &= 2("+once+") \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"net-areas", l:l, w:w, h:h}); q.figure=m8NetAreaSVG(top,front,side); return q;
}, ["Surface area is the sum of the areas of all the flat faces in the net.", "Add the three different face areas, then double the total because each face has a partner."]);

E("u4-net-choose", 4, ["10.11"], 2, "gen", function(){
  var target=pick(["rect","tri","cyl"]);
  var names={rect:"right rectangular prism", tri:"right triangular prism", cyl:"right cylinder"};
  var kinds=[target].concat(["rect","tri","cyl","pyr"].filter(function(k){return k!==target;})).slice(0,4);
  kinds=shuffle(kinds);
  var letter="ABCD"[kinds.indexOf(target)];
  var svg='<svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">';
  for(var i=0;i<4;i++){ svg+=u4mini(kinds[i],i*80); svg+=_txt(i*80+39,132,"ABCD"[i],14,true); }
  svg+="</svg>";
  var opts=["A","B","C","D"].filter(function(x){return x!==letter;}).map(function(x){
    return {t:"Net "+x, fb:"Picture that net folding up: its shapes make a different object than the one named."};
  });
  var q=mcq("Four nets are shown, labelled A, B, C and D. Which net folds to make a "+names[target]+"?",
    {t:"Net "+letter, fb:"Yes: its flat shapes are exactly the faces of a "+names[target]+"."}, opts,
    "Match the flat shapes to the faces of a "+names[target]+". Only one net has the right shapes in an arrangement that folds together, and it is <b>Net "+letter+"</b>.",
    {mode:target,shape:(target), letter:letter});
  q.figure=svg;
  return q;
}, ["List the faces the named object needs, then check each net for those shapes.", "A cylinder needs circles, a triangular prism needs triangles, and a rectangular prism needs only rectangles."]);

E("u4-net-predict", 4, ["10.2","10.1"], 1, "var", varset([
  function(){
    var q=mcq("A flat net is made of 2 triangles and 3 rectangles joined edge to edge. Which object can be made by folding this net?",
      {t:"Right triangular prism", fb:"Yes: the triangles become the ends and the rectangles wrap around as the sides."},
      [{t:"Right cylinder", fb:"A cylinder net needs circles for its ends: this net has none."},
       {t:"Right rectangular prism", fb:"A rectangular prism has only rectangular faces: the 2 triangles rule it out."},
       {t:"Square-based pyramid", fb:"A pyramid has one base and triangular sides meeting at a point: these rectangles form sides instead."}],
      "The 2 triangles become the two ends, and the 3 rectangles fold around to join them. The object is a <b>right triangular prism</b>.",
      {mode:"static-tri-net"}); q.figure=m8NetPlainSVG("tri",null); return q;
  },
  function(){
    var q=mcq("A flat net is made of 1 long rectangle with a circle joined to one long edge and a matching circle joined to the other long edge. Which object can be made by folding and rolling this net?",
      {t:"Right cylinder", fb:"Yes: the rectangle rolls into the curved side and the circles close the ends."},
      [{t:"Right triangular prism", fb:"A triangular prism needs triangular ends: this net has circles instead."},
       {t:"Right rectangular prism", fb:"A rectangular prism is built only from rectangles: the circles rule it out."},
       {t:"Square-based pyramid", fb:"A pyramid has triangular sides meeting at a point: nothing here folds to a point."}],
      "The long rectangle rolls into a curved side, and the two circles become the top and bottom. The object is a <b>right cylinder</b>.",
      {mode:"static-cyl-net"}); q.figure=m8NetPlainSVG("cyl",null); return q;
  },
  function(){
    var q=mcq("A flat net is made of 6 rectangles arranged in a cross shape, forming 3 matching pairs. Which object can be made by folding this net?",
      {t:"Right rectangular prism", fb:"Yes: the 3 pairs become the front and back, the sides, and the top and bottom."},
      [{t:"Right cylinder", fb:"A cylinder net needs circles for its ends: this net has none."},
       {t:"Right triangular prism", fb:"A triangular prism needs 2 triangular faces: every piece here is a rectangle."},
       {t:"Square-based pyramid", fb:"A pyramid needs triangular faces meeting at a point: these rectangles fold into a box shape."}],
      "Six rectangles in 3 matching pairs fold into opposite faces of a box shape. The object is a <b>right rectangular prism</b>.",
      {mode:"static-rect-net"}); q.figure=m8NetPlainSVG("rect",null); return q;
  }
]), ["Sort the flat shapes first: triangles, rectangles and circles each point to a different solid.", "Match the end shapes in the net to the ends of the object it will make."]);

E("u4-net-build-parts", 4, ["10.12"], 1, "gen", function(){
  var mode=pick(["tri","cyl","rect","incomplete-tri","incomplete-cyl"]);
  if(mode==="tri"){
    var Lt=ri(5,18), at=ri(3,12), bt=ri(3,12);
    var q=mcq("Ren cuts out flat pieces to build a right triangular prism from a net. The prism is "+Lt+" cm long and its triangular ends have legs of "+at+" cm and "+bt+" cm. Which set of pieces does the net need?",
      {t:"2 triangles and 3 rectangles", fb:"Yes: triangles for the two ends and rectangles for the three sides."},
      [{t:"2 triangles and 4 rectangles", fb:"That is one rectangle too many: a triangular prism has only 3 rectangular sides."},
       {t:"3 triangles and 2 rectangles", fb:"The counts are swapped: there are 2 ends and 3 sides on this prism."},
       {t:"2 circles and 3 rectangles", fb:"Circles belong to a cylinder net: this prism has triangular ends."}],
      "A right triangular prism has 2 triangular ends and 3 rectangular sides, so its net needs <b>2 triangles and 3 rectangles</b>.",
      {mode:"tri-parts",shape:"tri-parts"}); q.figure=m8TriPrismLabSVG(at+" cm",bt+" cm",Lt+" cm"); return q;
  }
  if(mode==="cyl"){
    var rc=ri(2,10), hc=ri(4,16);
    var q=mcq("Sofia cuts out flat pieces to build a right cylinder from a net. The cylinder has radius "+rc+" cm and height "+hc+" cm. Which set of pieces does the net need?",
      {t:"2 circles and 1 rectangle", fb:"Yes: the rectangle rolls into the curved side and the circles close the ends."},
      [{t:"2 circles and 2 rectangles", fb:"One rectangle is enough for the curved side: a second one has nowhere to fold."},
       {t:"1 circle and 1 rectangle", fb:"A cylinder has two round ends, top and bottom: one circle leaves an end open."},
       {t:"2 triangles and 1 rectangle", fb:"Triangles belong to a prism net: a cylinder has round ends instead."}],
      "A right cylinder has 2 circular ends and 1 curved side that unrolls into a rectangle, so its net needs <b>2 circles and 1 rectangle</b>.",
      {mode:"cyl-parts",shape:"cyl-parts"}); q.figure=cylinderSVG(rc,hc,rc+" cm",hc+" cm"); return q;
  }
  if(mode==="rect"){
    var lr=ri(4,15), wr=ri(3,12), hr=ri(2,10);
    var q=mcq("Marcus cuts out flat pieces to build a right rectangular prism from a net. The prism is "+lr+" cm long, "+wr+" cm wide and "+hr+" cm high. Which set of pieces does the net need?",
      {t:"6 rectangles in 3 matching pairs", fb:"Yes: each pair forms two opposite faces of the prism."},
      [{t:"6 rectangles all the same size", fb:"Six equal rectangles would make a cube: a general rectangular prism has 3 different pairs."},
       {t:"4 rectangles and 2 squares", fb:"That set only works for one special prism: the full net is 6 rectangles in pairs."},
       {t:"5 rectangles and 1 triangle", fb:"A rectangular prism has no triangular faces at all."}],
      "A right rectangular prism has 6 faces, and opposite faces match, so its net needs <b>6 rectangles in 3 matching pairs</b>.",
      {mode:"rect-parts",shape:"rect-parts"}); q.figure=rectangularPrismSVG(lr,wr,hr,lr+" cm",wr+" cm",hr+" cm"); return q;
  }
  if(mode==="incomplete-tri"){
    var L=ri(5,14);
    var q=mcq("An unfinished net for a right triangular prism, "+L+" cm long, shows the 3 rectangles in a row but nothing else. Which pieces must be added to complete the net?",
      {t:"2 matching triangles, one on each side of the row", fb:"Yes: the two triangular ends are the only faces still missing."},
      [{t:"2 matching rectangles, one on each side of the row", fb:"Rectangles would add extra sides: the missing faces are the two ends."},
       {t:"1 triangle in the middle of the row", fb:"One triangle makes only one end: the prism needs an end at each side."},
       {t:"2 matching circles, one on each side of the row", fb:"Circles are the ends of a cylinder: this prism has triangular ends."}],
      "The 3 rectangles form the sides, so only the 2 ends are missing. The pieces to add are <b>2 matching triangles, one on each side of the row</b>.",
      {mode:"incomplete-tri",shape:"incomplete-tri", L:L}); q.figure=m8NetPlainSVG("inctri",null); return q;
  }
  var r=ri(3,9);
  var q=mcq("An unfinished net for a right cylinder shows the long rectangle and one circle of radius "+r+" cm. Which piece must be added to complete the net?",
    {t:"A second circle with radius "+r+" cm", fb:"Yes: the second end must match the first circle exactly."},
    [{t:"A second circle with radius "+(2*r)+" cm", fb:"That circle is too big: both ends of a cylinder are the same size."},
     {t:"A square with side "+r+" cm", fb:"A square cannot close a round end: the missing face is a circle."},
     {t:"A second rectangle the same size as the first", fb:"The curved side is already complete: the missing piece is the other end."}],
    "A cylinder has two matching circular ends, and one is still missing. The piece to add is <b>a second circle with radius "+r+" cm</b>.",
    {mode:"incomplete-cyl",shape:"incomplete-cyl", r:r}); q.figure=m8NetPlainSVG("inccyl",r+" cm"); return q;
}, ["Count the faces of the finished object, then match the flat pieces to those faces.", "Name the ends of the object first, then count the sides that join them."]);

E("u4-sa-rect-prism", 4, ["9.4"], 2, "gen", function(){
  var l=ri(3,14), w=ri(3,12), h=ri(2,10);
  var sa=2*(l*w+l*h+w*h);
  var q=numq("Find the surface area of the right rectangular prism shown, in square centimetres.", sa, 0.01,
    "Work face by face. The front and back are "+l+" by "+h+", area "+fmt(l*h)+" each; the sides are "+w+" by "+h+", area "+fmt(w*h)+" each; and the top and bottom are "+l+" by "+w+", area "+fmt(l*w)+" each. Double each face area for its matching pair and add: \\[ \\begin{aligned} SA &= 2("+fmt(l*w)+") + 2("+fmt(l*h)+") + 2("+fmt(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"rect-sa", l:l, w:w, h:h});
  q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm");
  return q;
}, ["Picture the net: three different faces, each with a matching partner.", "Find the area of the top, the front and one side, add them, then double."]);

E("u4-sa-tri-prism", 4, ["9.4"], 2, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var sa=a*b+(a+b+c)*L;
  var q=numq("Find the surface area of the right triangular prism shown, in square centimetres.", sa, 0.01,
    "Two triangular ends plus three rectangles along the length. Each triangular end has area "+fmt(a*b/2)+", and the three rectangles have areas "+fmt(a*L)+", "+fmt(b*L)+" and "+fmt(c*L)+": \\[ \\begin{aligned} SA &= 2("+fmt(a*b/2)+") + "+fmt(a*L)+" + "+fmt(b*L)+" + "+fmt(c*L)+" \\\\ &= "+sa+" \\end{aligned} \\] The surface area is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"tri-sa", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Split the surface into the two triangular ends and the three rectangles.", "Find the ends first, then work out each of the three rectangles along the length and add them."]);

E("u4-sa-cylinder", 4, ["9.6"], 2, "gen", function(){
  var r=ri(2,9), h=ri(3,14);
  var sa=u4r1(2*3.14*r*(r+h));
  var q=numq("Find the surface area of the right cylinder shown. Use \\(\\pi = 3.14\\) and give your answer in square centimetres, to one decimal place.", sa, 0.6,
    "Two circles plus the curved side, which unrolls into a rectangle. Each circle has area \\(3.14 \\times "+r+" \\times "+r+" = "+fmt(u4r2(3.14*r*r))+"\\). The rectangle has length the circumference, \\(2 \\times 3.14 \\times "+r+" = "+fmt(u4r2(2*3.14*r))+"\\), and width "+h+", so its area is \\("+fmt(u4r2(2*3.14*r))+" \\times "+h+" = "+fmt(u4r2(2*3.14*r*h))+"\\). Add the parts: \\[ \\begin{aligned} SA &= 2("+fmt(u4r2(3.14*r*r))+") + "+fmt(u4r2(2*3.14*r*h))+" \\\\ &= "+fmt(u4r2(2*3.14*r*r+2*3.14*r*h))+" \\\\ &\\approx "+fmt(sa)+" \\end{aligned} \\] The surface area is <b>"+fmt(sa)+" cm\\(^{2}\\)</b>.",
    {mode:"cyl-sa", r:r, h:h});
  q.figure=cylinderSVG(r,h,r+" cm",h+" cm");
  return q;
}, ["Unroll the cylinder in your mind: two circles and one rectangle.", "Use the radius for both circle areas and for the width around the curved side."]);

E("u4-sa-problem-wrap", 4, ["9.5"], 2, "gen", function(){
  if(pick(["cans","paper"])==="cans"){
    var l=ri(4,10), w=ri(3,9), h=ri(3,8);
    var sa=2*(l*w+l*h+w*h);
    var cover=pick([20,25,30,40,50]);
    var cans=Math.ceil(sa/cover-0.0000001);
    var q=numq("A storage box shaped like a right rectangular prism measures "+l+" m long, "+w+" m wide and "+h+" m high. It is painted on all outside faces. One can of paint covers "+cover+" square metres. How many cans of paint are needed?", cans, 0.01,
      "Find the surface area first: the box's three face areas are "+fmt(l*w)+", "+fmt(l*h)+" and "+fmt(w*h)+", and each face has a matching opposite face: \\[ \\begin{aligned} SA &= 2("+fmt(l*w)+") + 2("+fmt(l*h)+") + 2("+fmt(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] Then \\("+sa+" \\div "+cover+" \\approx "+fmt(u4r2(sa/cover))+"\\), and a part can cannot be bought. The number of cans needed is <b>"+cans+"</b>.",
      {mode:"paint-cans",shape:"paint-cans", l:l, w:w, h:h, cover:cover}); q.figure=m8BoxLabSVG(l+" m",w+" m",h+" m",false); return q;
  }
  var l2=ri(20,60)/2, w2=ri(16,44)/2, h2=ri(12,36)/2;
  var sa2=2*(l2*w2+l2*h2+w2*h2);
  var q=numq("A gift box shaped like a right rectangular prism measures "+fmt(l2)+" cm long, "+fmt(w2)+" cm wide and "+fmt(h2)+" cm high. Wrapping paper covers all faces with no overlap. How many square centimetres of paper are needed?", sa2, 0.01,
    "The paper must cover the whole surface of the box: its three face areas are "+fmt(l2*w2)+", "+fmt(l2*h2)+" and "+fmt(w2*h2)+", and each face has a matching opposite face: \\[ \\begin{aligned} SA &= 2("+fmt(l2*w2)+") + 2("+fmt(l2*h2)+") + 2("+fmt(w2*h2)+") \\\\ &= "+fmt(sa2)+" \\end{aligned} \\] The paper needed is <b>"+fmt(sa2)+" cm\\(^{2}\\)</b>.",
    {mode:"wrap-paper",shape:"wrap-paper", l:l2, w:w2, h:h2}); q.figure=m8BoxLabSVG(fmt(l2)+" cm",fmt(w2)+" cm",fmt(h2)+" cm",false); return q;
}, ["Work out the total surface area before using the coverage or finishing the problem.", "Divide the surface area by the coverage per can and round up, since part cans cannot be bought."]);

E("u4-vol-rect-prism", 4, ["9.11"], 1, "gen", function(){
  var l=ri(3,13), w=ri(2,11), h=ri(2,10);
  var V=l*w*h;
  var sa=2*(l*w+l*h+w*h);
  var ds=u4d3(V,[sa,l+w+h,l*w,l*w*h+l,l*w*(h+1),l*(w+1)*h]);
  var opts=ds.map(function(d){
    var fb=(d===sa)?"That is the surface area in square units: volume counts the space inside, in cubic units.":"That value comes from the wrong combination of dimensions: volume multiplies all three together.";
    return {t:String(d), fb:fb};
  });
  var q=mcq("What is the volume of the right rectangular prism shown, in cubic centimetres?",
    {t:String(V), fb:"Yes: length times width times height gives the space inside."}, opts,
    "Multiply the three dimensions: \\[ \\begin{aligned} V &= l \\times w \\times h \\\\ &= "+l+" \\times "+w+" \\times "+h+" \\\\ &= "+V+" \\end{aligned} \\] The volume is <b>"+V+" cm\\(^{3}\\)</b>.",
    {mode:"rect-vol", l:l, w:w, h:h});
  q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm");
  return q;
}, ["Volume counts the space inside the prism, so all three dimensions are used.", "Multiply length by width by height."]);

E("u4-vol-tri-prism", 4, ["9.7","9.11"], 1, "gen", function(){
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2]; var L=ri(4,16);
  var B=a*b/2; var V=B*L;
  var q=numq("Find the volume of the right triangular prism shown, in cubic centimetres.", V, 0.01,
    "Find the area of the triangular base first, then multiply by the length of the prism: \\[ \\begin{aligned} B &= "+FR(1,2)+"\\times "+a+"\\times "+b+" = "+fmt(B)+" \\\\ V &= B \\times L \\\\ &= "+fmt(B)+" \\times "+L+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"tri-vol", a:a, b:b, c:c, L:L});
  q.figure=u4triSVG(a,b,c,L);
  return q;
}, ["Volume of a prism is base area multiplied by the length it runs for.", "Find the triangle area with one half times leg times leg, then multiply by the prism length."]);

E("u4-vol-cylinder", 4, ["9.9"], 1, "gen", function(){
  var r=ri(2,10), h=ri(3,15);
  var V=u4r1(3.14*r*r*h);
  var q=numq("Find the volume of the right cylinder shown. Use \\(\\pi = 3.14\\) and give your answer in cubic centimetres, to one decimal place.", V, 0.6,
    "A cylinder is a prism with a circular base, so its volume is base area times height: \\[ \\begin{aligned} V &= \\pi r^{2} h \\\\ &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"cyl-vol", r:r, h:h});
  q.figure=cylinderSVG(r,h,r+" cm",h+" cm");
  return q;
}, ["Treat the cylinder like a prism whose base is a circle.", "Find the circle area with pi times radius squared, then multiply by the height."]);

E("u4-vol-missing-height", 4, ["9.7"], 1, "gen", function(){
  var h=ri(2,15), B=pick([6,8,10,12,14,15,16,18,20,24,25,28,30,35,40,50]);
  var V=B*h;
  var kind=pick(["prism","tri","cylinder"]);
  var label={prism:"right prism", tri:"right triangular prism", cylinder:"right cylinder"}[kind];
  var ds=u4d3(h,[h+1,h-1,h+2,2*h,V-B]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Try again: the height is the volume divided by the base area, and "+B+" times "+d+" is not "+V+"."};});
  var q=mcq("The volume of a "+label+" is "+V+" cm\\(^{3}\\), and the area of its base is "+B+" cm\\(^{2}\\). What is its height, in centimetres?",
    {t:String(h), fb:"Yes: "+B+" times "+h+" gives the volume "+V+"."}, opts,
    "Volume is base area times height, so divide the volume by the base area: \\[ \\begin{aligned} h &= V \\div B \\\\ &= "+V+" \\div "+B+" \\\\ &= "+h+" \\end{aligned} \\] The height is <b>"+h+" cm</b>.",
    {mode:kind, B:B, h:h}); q.figure=m8PrismBaseSVG(kind==="tri"?"tri":(kind==="cylinder"?"cyl":"generic"), B+" cm\u00B2", "?"); return q;
}, ["Volume equals base area times height, so one of those values is missing here.", "Divide the volume by the base area to undo the multiplication."]);

E("u4-base-volume-link", 4, ["9.8"], 1, "var", varset([
  function(){
    var q=mcq("A right prism has a base area of 24 cm\\(^{2}\\). Layers of the base shape, each 1 cm thick, are stacked to a height of 5 cm. Which statement explains the volume?",
      {t:"Each layer holds 24 cm\\(^{3}\\), so 5 layers hold 120 cm\\(^{3}\\) in total", fb:"Right: the base area gives the volume of one layer, and the height counts the layers."},
      [{t:"Each layer holds 5 cm\\(^{3}\\), so 5 layers hold 25 cm\\(^{3}\\) in total", fb:"The layer volume comes from the base area, not the height: swap the two numbers."},
       {t:"The volume is 24 plus 5, which is 29 cm\\(^{3}\\), found by adding base and height", fb:"Stacking layers multiplies rather than adds: think of repeated layers, not a sum."},
       {t:"The volume depends only on the shape of the base, so it stays 24 cm\\(^{3}\\)", fb:"A taller stack holds more: the height must enter the calculation."}],
      "One layer, 1 cm thick, has volume equal to the base area: 24 cm\\(^{3}\\). Stacking 5 layers gives \\(24 \\times 5 = 120\\) cm\\(^{3}\\). The volume is <b>120 cm\\(^{3}\\), found as base area times height</b>.",
      {mode:"static-layers"}); q.figure=m8LayersSVG("24 cm\u00B2","5 cm",5); return q;
  },
  function(){
    var q=mcq("Two right prisms have the same height. Prism P has a base area of 18 cm\\(^{2}\\) and Prism Q has a base area of 36 cm\\(^{2}\\). How do their volumes compare?",
      {t:"Prism Q has twice the volume of Prism P", fb:"Right: with equal heights, doubling the base area doubles the volume."},
      [{t:"The two prisms have equal volumes because their heights match", fb:"Equal heights alone do not equalize volume: the base areas differ."},
       {t:"Prism Q has four times the volume of Prism P", fb:"The base area doubled, it did not grow by a factor of four."},
       {t:"Prism P has twice the volume of Prism Q", fb:"The prism with the larger base area holds more, not less."}],
      "Volume is base area times height. The heights are equal, and \\(36 = 2 \\times 18\\), so <b>Prism Q has twice the volume of Prism P</b>.",
      {mode:"static-double-base"}); q.figure=m8TwoBaseSVG("18 cm\u00B2","36 cm\u00B2"); return q;
  },
  function(){
    var q=mcq("The base of a right cylinder is a circle with area 50.24 cm\\(^{2}\\). The cylinder is 6 cm high. Which calculation gives its volume?",
      {t:"50.24 times 6, which is 301.44 cm\\(^{3}\\)", fb:"Right: a cylinder follows the same base area times height rule as a prism."},
      [{t:"50.24 times 2, which is 100.48 cm\\(^{3}\\)", fb:"The multiplier is the height of the cylinder, which is 6, not 2."},
       {t:"50.24 plus 6, which is 56.24 cm\\(^{3}\\)", fb:"Volume stacks the base through the height: multiply rather than add."},
       {t:"50.24 times 6 times 6, which is 1808.64 cm\\(^{3}\\)", fb:"The height is used once: the base area already accounts for the round shape."}],
      "A cylinder is a prism with a circular base, so the prism rule applies: \\[ \\begin{aligned} V &= B \\times h \\\\ &= 50.24 \\times 6 \\\\ &= 301.44 \\end{aligned} \\] The volume is <b>301.44 cm\\(^{3}\\)</b>.",
      {mode:"static-cyl-base"}); q.figure=m8CylBaseSVG("50.24 cm\u00B2","6 cm"); return q;
  }
]), ["Think of the solid as a stack of identical layers, each shaped like the base.", "One layer has volume equal to the base area, so multiply by the number of layers (the height)."]);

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
  var names=["Tank A","Tank B","Tank C","Tank D"];
  var opts=names.filter(function(n,i){return i!==best;}).map(function(n){
    var i=names.indexOf(n);
    return {t:n, fb:n+" holds "+vols[i]+" cm\\(^{3}\\), which is less than the largest volume."};
  });
  var desc=sets.map(function(s,i){return names[i]+": "+s[0]+" cm by "+s[1]+" cm by "+s[2]+" cm";}).join("; ");
  var q=mcq("Four storage tanks are shaped like right rectangular prisms. "+desc+". Which tank holds the most water?",
    {t:names[best], fb:"Yes: its volume, "+vols[best]+" cm\\(^{3}\\), is the largest of the four."}, opts,
    "Find each volume by multiplying the three dimensions: "+vols.map(function(v,i){return names[i]+" holds "+v+" cm\\(^{3}\\)";}).join(", ")+". The largest volume belongs to <b>"+names[best]+"</b>.",
    {mode:"holds-most", best:best}); q.figure=m8TanksSVG(sets,names); return q;
}, ["Holding the most water means having the greatest volume.", "Multiply the three dimensions of each tank, then compare the four volumes."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 1. 9.10 names the invariance itself: demonstrate that the position of a 3-D object does not affect its volume. As delivered the item asks only for the volume, one direct application of V = l x w x h finishes it, and the distractors are the same product with one dimension off by one. Level 1 boundary.
// LEVELBASIS: u4-position-volume=compute the volume of a right rectangular prism from its three dimensions (9.10)
E("u4-position-volume", 4, ["9.10"], 1, "gen", function(){
  var l=ri(4,12), w=ri(3,10), h=ri(2,9);
  var V=l*w*h;
  var ds=u4d3(V,[l*w*(h+1),l*(w+1)*h,(l+1)*w*h,2*V,l*w+w*h]);
  var opts=ds.map(function(d){return {t:String(d), fb:"Tipping changes which face is down, not the dimensions themselves: multiply the same three numbers."};});
  var q=mcq("A fish tank shaped like a right rectangular prism is "+l+" cm long, "+w+" cm wide and "+h+" cm high, and it is full of water. The tank is tipped carefully onto a different face without spilling. What is the volume of water, in cubic centimetres?",
    {t:String(V), fb:"Yes: turning the tank over does not change the amount of water inside."}, opts,
    "Position does not affect volume. The same three dimensions multiply in any position: \\[ \\begin{aligned} V &= "+l+" \\times "+w+" \\times "+h+" \\\\ &= "+V+" \\end{aligned} \\] The volume of water is <b>"+V+" cm\\(^{3}\\)</b>.",
    {mode:"tipped", l:l, w:w, h:h}); q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm"); return q;
}, ["Ask whether turning the tank changes any of its three dimensions.", "Multiply the same length, width and height: tipping only changes which face is on the bottom."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.5 names solving a given problem involving surface area and 9.6 the strategies for determining the surface area of a right cylinder; the open top is the standard taught variation, worked by the net (one circle for the bottom plus the unrolled curved side). Indicator-wording ceiling.
// LEVELBASIS: u4-sa-open-tank=find the surface area of an open-topped right cylinder from its net (9.5, 9.6)
E("u4-sa-open-tank", 4, ["9.5","9.6"], 2, "gen", function(){
  var r=ri(2,8), h=ri(4,14);
  var sa=u4r1(3.14*r*r+2*3.14*r*h);
  var q=numq("A garden water barrel is shaped like a right cylinder with radius "+r+" m and height "+h+" m. It is open at the top. Metal sheet is used for the bottom and the curved side only. How many square metres of metal are needed? Use \\(\\pi = 3.14\\) and give your answer to one decimal place.", sa, 0.6,
    "An open top means only one circle is needed, for the bottom, plus the curved side. The bottom circle has area \\(3.14 \\times "+r+" \\times "+r+" = "+fmt(u4r2(3.14*r*r))+"\\). The curved side unrolls into a rectangle whose length is the circumference, \\(2 \\times 3.14 \\times "+r+" = "+fmt(u4r2(2*3.14*r))+"\\), and whose height is "+h+", so its area is \\("+fmt(u4r2(2*3.14*r))+" \\times "+h+" = "+fmt(u4r2(2*3.14*r*h))+"\\). Add the two parts: \\[ \\begin{aligned} SA &= "+fmt(u4r2(3.14*r*r))+" + "+fmt(u4r2(2*3.14*r*h))+" \\\\ &\\approx "+fmt(sa)+" \\end{aligned} \\] The metal needed is <b>"+fmt(sa)+" m\\(^{2}\\)</b>.",
    {mode:"open-barrel", r:r, h:h}); q.figure=m8CylLabSVG(r+" m",h+" m",false,true); return q;
}, ["An open top changes the count of circles: read the problem for which parts are covered.", "Add one circle for the bottom to the curved side area."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 9.11 names applying a formula to solve a given problem involving the volume of a right cylinder; the deal adds one taught preliminary step, halving the diameter, to that named application. Indicator-wording ceiling.
// LEVELBASIS: u4-vol-cylinder-diam=halve the diameter, then apply the cylinder volume formula (9.9, 9.11)
E("u4-vol-cylinder-diam", 4, ["9.9","9.11"], 2, "gen", function(){
  var r=ri(2,9); var d=2*r; var h=ri(4,16);
  var V=u4r1(3.14*r*r*h);
  var q=numq("A water tank is shaped like a right cylinder with diameter "+d+" cm and height "+h+" cm. How many cubic centimetres of water does it hold when full? Use \\(\\pi = 3.14\\) and give your answer to one decimal place.", V, 0.6,
    "Halve the diameter to get the radius, then use base area times height: \\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r+" \\\\ V &= \\pi r^{2} h \\\\ &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The tank holds <b>"+fmt(V)+" cm\\(^{3}\\)</b>.",
    {mode:"diam-vol", r:r, h:h}); q.figure=cylinderSVG(r,h,null,h+" cm",{dLab:(2*r)+" cm"}); return q;
}, ["The formula needs the radius, but the problem gives the diameter.", "Halve the diameter first, then square the radius and multiply by pi and the height."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. Reverse construction, settled under the card's qualification: the guide's own suggested task for this unit inverts surface area to recover a dimension (determine the volume of a cube having a surface area of 96 cm2), the assembly uses Unit 6's taught equation solving on the face-built expression, and the consecutive integer options can be checked by substitution. One routine assembled from taught parts; removing its hardest step leaves taught procedures. Negative test.
// LEVELBASIS: u4-sa-missing-edge=build the surface area expression from the faces and solve for the missing dimension (9.5)
E("u4-sa-missing-edge", 4, ["9.5"], 2, "gen", function(){
  var l=ri(4,12), w=ri(3,10), h=ri(2,9);
  var sa=2*(l*w+l*h+w*h);
  var ds=u4d3(h,[h+1,h+2,h-1,2*h,h+3]);
  var opts=ds.map(function(d){
    var test=2*(l*w+l*d+w*d);
    return {t:String(d), fb:"With height "+d+" the surface area would be "+test+" cm\\(^{2}\\), not "+sa+"."};
  });
  var q=mcq("A right rectangular prism is "+l+" cm long and "+w+" cm wide, and its total surface area is "+sa+" cm\\(^{2}\\). What is its height, in centimetres?",
    {t:String(h), fb:"Yes: height "+h+" gives exactly the stated surface area."}, opts,
    "Build the surface area from its faces and solve for the height. With height \\(h\\): \\[ \\begin{aligned} 2("+fmt(l*w)+") + 2("+l+"+"+w+")h &= "+sa+" \\\\ "+(2*l*w)+" + "+(2*(l+w))+"h &= "+sa+" \\\\ h &= "+h+" \\end{aligned} \\] The height is <b>"+h+" cm</b>.",
    {mode:"missing-edge", l:l, w:w, h:h}); q.figure=m8BoxLabSVG(l+" cm",w+" cm","?",false); return q;
}, ["Write the surface area face by face, using a letter for the unknown height.", "Work out the known face areas first, then see what is left for the faces that use the height."]);

// Level 2 depth build, December 4, 2026: one new Level 2 entry for each Unit 4 code that was fragile or had no Level 2 carrier (9.7, 9.8, 9.10, 10.1, 10.2, 10.11, 10.12), under Jason's parallel Level 2 lane (remaining pre-midterm units).
function u4arrNetSVG(nets){
  var s='<svg viewBox="0 0 300 268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: four nets of six rectangles in different arrangements">';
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
  var s='<svg viewBox="0 0 300 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a net of a rectangular prism with lettered faces">';
  for(var i=0;i<6;i++){
    s+='<rect x="'+P[i].x+'" y="'+P[i].y+'" width="70" height="46" fill="'+(i===shadePos?FIG_SHADE:"none")+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
    s+=_txt(P[i].x+35,P[i].y+23,labels[i],16,true);
  }
  return s+"</svg>";
}
function u4missNetSVG(){
  var s='<svg viewBox="0 0 300 212" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: a net of a rectangular prism with one face missing">';
  s+='<rect x="110" y="60" width="70" height="46" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="40" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="180" y="60" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="14" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="106" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<rect x="110" y="152" width="70" height="46" fill="none" stroke="'+FIG_INK+'" stroke-width="2" stroke-dasharray="5 4"/>';
  s+=_txt(145,175,"?",16,true);
  return s+"</svg>";
}

// 22. L2, 9.7, gen: added volume from the base area and the rise in height.
// LEVELBASIS: u4-vol-fill-added=find the added volume from the base area and the change in height (9.7)
E("u4-vol-fill-added", 4, ["9.7"], 2, "gen", function(){
  var B=pick([12,15,18,20,24,25,30,36,40,45,48,50,54,60]);
  var h1=ri(2,8), dh=ri(2,7), h2=h1+dh;
  var added=B*dh;
  var ds=u4d3(added,[B*h2,B*h1,B*(h1+h2),B*(dh+1),B*(h2+2)]);
  var opts=ds.map(function(d){
    var fb;
    if(d===B*h2){ fb="That is the total volume of water in the container at the end, not just the water that was added."; }
    else if(d===B*h1){ fb="That is the volume of water that was in the container at the start, before any more was added."; }
    else { fb="That multiplies the base area by the wrong height: only the rise from "+h1+" cm to "+h2+" cm was added."; }
    return {t:String(d), fb:fb};
  });
  var q=mcq("A storage container is shaped like a right prism with a base area of "+B+" cm\\(^{2}\\). It is partly filled with water to a height of "+h1+" cm. More water is poured in until the water height is "+h2+" cm. How many cubic centimetres of water were added?",
    {t:String(added), fb:"Yes: the added water is one layer of the base for each centimetre the water rose."}, opts,
    "Only the added layer counts. The water rose by \\("+h2+" - "+h1+" = "+dh+"\\) cm, and each layer 1 cm thick over the base holds "+B+" cm\\(^{3}\\): \\[ \\begin{aligned} V &= B \\times ("+h2+" - "+h1+") \\\\ &= "+B+" \\times "+dh+" \\\\ &= "+added+" \\end{aligned} \\] The water added is <b>"+added+" cm\\(^{3}\\)</b>.",
    {mode:"fill-added", B:B, h1:h1, h2:h2}); q.figure=m8PrismBaseSVG("generic", B+" cm\u00B2", h2+" cm"); return q;
}, ["The base area does not change as the water rises; only the height of the water changes.", "Find the rise in height first, then multiply by the base area."]);

// 23. L2, 9.8, gen: scale the base area and the height, track the volume through V = B x h.
// LEVELBASIS: u4-vol-scale-change=scale the base area and the height and track the effect on the volume through V = B x h (9.8)
E("u4-vol-scale-change", 4, ["9.8"], 2, "gen", function(){
  var B=pick([12,15,18,20,24,30,36,40]);
  var h=ri(3,9), V=B*h;
  var fb2=pick([2,3]), fh2=pick([2,3]);
  var key=V*fb2*fh2;
  var ds=u4d3(key,[V*fb2,V*fh2,V,V*(fb2+fh2),V*(fb2*fh2+1),2*V*Math.max(fb2,fh2)]);
  var opts=ds.map(function(d){
    var fb;
    if(d===V){ fb="That is the volume of the first prism: both the base area and the height changed."; }
    else if(d===V*fb2||d===V*fh2){ fb="That counts only one of the two changes: both the base area and the height were multiplied."; }
    else if(d===V*(fb2+fh2)){ fb="That adds the two scale factors: the volume is multiplied by each change in turn, so the factors multiply."; }
    else { fb="That is not the product of the two changes: apply each scale factor once, by multiplying."; }
    return {t:String(d), fb:fb};
  });
  var q=mcq("A right prism has a base area of "+B+" cm\\(^{2}\\) and a height of "+h+" cm. A second right prism is built with its base area multiplied by "+fb2+" and its height multiplied by "+fh2+". What is the volume of the second prism, in cubic centimetres?",
    {t:String(key), fb:"Yes: the volume is multiplied by the base change and then by the height change."}, opts,
    "Volume is base area times height, so a change to either one multiplies the volume. Apply both changes: \\[ \\begin{aligned} V &= ("+B+" \\times "+fb2+") \\times ("+h+" \\times "+fh2+") \\\\ &= "+(B*fb2)+" \\times "+(h*fh2)+" \\\\ &= "+key+" \\end{aligned} \\] The volume of the second prism is <b>"+key+" cm\\(^{3}\\)</b>.",
    {mode:"scale-change", B:B, h:h, fb2:fb2, fh2:fh2}); q.figure=m8PrismBaseSVG("generic", B+" cm\u00B2", h+" cm"); return q;
}, ["Volume is base area times height, so a change to either one multiplies the volume.", "Work out the new base area and the new height, then multiply them."]);

// 24. L2, 9.10, var: judge a claim about tipping a 3-D object, showing the volume is the same in both positions.
// LEVELBASIS: u4-position-claim=judge a claim about tipping a 3-D object, showing the volume is the same in both positions (9.10)
E("u4-position-claim", 4, ["9.10"], 2, "var", varset([
  function(){
    var tr=pick([[8,5,3],[9,6,4],[10,6,3],[12,5,4],[9,5,2],[11,6,5],[10,8,4],[12,7,3]]);
    var l=tr[0], w=tr[1], h=tr[2], V=l*w*h;
    var q=mcq("A storage box shaped like a right rectangular prism is "+l+" cm long, "+w+" cm wide and "+h+" cm high. It rests on its largest face. The box is turned onto a smaller face, so it now stands "+l+" cm tall. A student says: \"The volume is bigger now, because the box is taller.\" Which statement is correct?",
      {t:"The student is wrong: the volume is still "+V+" cm\\(^{3}\\), because the base area shrank as the height grew.", fb:"Yes: position does not affect volume, and the smaller base balances the greater height."},
      [{t:"The student is right: the volume is now "+(l*l*w)+" cm\\(^{3}\\), because the height grew from "+h+" cm to "+l+" cm.", fb:"That keeps the old base area with the new height: turning the box changes the base as well as the height."},
       {t:"The student is wrong: the volume dropped to "+(w*h*h)+" cm\\(^{3}\\), because the box now rests on a smaller face.", fb:"That pairs the new base with the old height: in the new position the height is "+l+" cm, not "+h+" cm."},
       {t:"The student is wrong: the volume is still "+V+" cm\\(^{3}\\), because the height of the box did not change.", fb:"The volume is right, but the height did change: it is the base area that adjusted to keep the volume the same."}],
      "Position does not affect volume. In the first position the volume is \\("+l+" \\times "+w+" \\times "+h+" = "+V+"\\), and in the second position the same three dimensions multiply in a different order: \\("+w+" \\times "+h+" \\times "+l+" = "+V+"\\). The volume is <b>"+V+" cm\\(^{3}\\)</b> in both positions.",
      {mode:"claim-taller", l:l, w:w, h:h}); q.figure=rectangularPrismSVG(l,w,h,l+" cm",w+" cm",h+" cm"); return q;
  },
  function(){
    var r=ri(3,5), h=ri(9,14); if(h===2*r){ h=h+1; }
    var V=u4r1(3.14*r*r*h), Y1=u4r1(3.14*r*r*(2*r)), Y2=u4r1(3.14*h*h*r), Y3=u4r1(V/2);
    var q=mcq("A soup can is shaped like a right cylinder with radius "+r+" cm and height "+h+" cm. The can is tipped onto its side. A student says: \"The volume changed, because the height is now the diameter.\" Which statement is correct?",
      {t:"The student is wrong: the volume is still about "+fmt(V)+" cm\\(^{3}\\), because the radius and the can itself did not change.", fb:"Yes: tipping changes which measurement points upward, not the size of the can."},
      [{t:"The student is right: the volume is now about "+fmt(Y1)+" cm\\(^{3}\\), found by using the diameter as the height.", fb:"The diameter is the height across the round end, not the distance between the two ends: the volume uses that distance, which is still "+h+" cm."},
       {t:"The student is right: the volume is now about "+fmt(Y2)+" cm\\(^{3}\\), because the radius and the height trade places.", fb:"The radius is a property of the circular end and does not trade places with the height when the can tips."},
       {t:"The student is wrong: the volume is now about "+fmt(Y3)+" cm\\(^{3}\\), because a tipped can holds less than a standing can.", fb:"A sealed can holds the same amount in any position: tipping does not halve its volume."}],
      "Tipping the can changes which measurement points upward, but the can is unchanged: the radius is still "+r+" cm and the distance between the two circular ends is still "+h+" cm. \\[ \\begin{aligned} V &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(V)+" \\end{aligned} \\] The volume is <b>"+fmt(V)+" cm\\(^{3}\\)</b>, the same as when the can stands upright.",
      {mode:"claim-can", r:r, h:h}); q.figure=cylinderSVG(r,h,r+" cm",h+" cm"); return q;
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
    var q=mcq("A right prism is placed on one face, where its base area is "+B1+" cm\\(^{2}\\) and its height is "+h1+" cm. It is then turned onto another face, where its base area is "+B2+" cm\\(^{2}\\) and its height is "+h2+" cm. Which statement demonstrates that the volume did not change?",
      {t:"Both positions give the same product: "+B1+" \\times "+h1+" = "+V+" and "+B2+" \\times "+h2+" = "+V+", so the volume is exactly the same in the two positions.", fb:"Yes: equal products mean equal volumes, however the prism is placed."},
      [{t:"The second position has the larger volume, because its base area, "+B2+" cm\\(^{2}\\), is the larger base area.", fb:"A larger base alone does not settle it: the height became smaller by the matching factor."},
       {t:"The first position has the larger volume, because its height, "+h1+" cm, is the greater height of the two.", fb:"A greater height alone does not settle it: the base area became smaller by the matching factor."},
       {t:"The volumes cannot be equal, because the base area and the height are both different in the second position.", fb:"Both changing is exactly what can keep the product the same: check the two products."}],
      "Volume is base area times height in either position: \\[ \\begin{aligned} "+B1+" \\times "+h1+" &= "+V+" \\\\ "+B2+" \\times "+h2+" &= "+V+" \\end{aligned} \\] The products are equal, so <b>the volume is "+V+" cm\\(^{3}\\) in both positions</b>.",
      {mode:"claim-two-bases", B1:B1, h1:h1, B2:B2, h2:h2});
    return q;
  }
]), ["Position changes which face is the base and which measurement is the height, but it does not change the solid itself.", "Compute the volume in both positions and compare the two results."]);

// 25. L2, 10.1, gen: test four 6-rectangle arrangements and pick the one that folds to a right rectangular prism.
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
    row6:"Six rectangles in one straight row wrap around the prism, and the last rectangle lands on top of the first face, leaving one end open.",
    block:"In a solid 2 by 3 block, folding brings two rectangles onto the same face and leaves another face with nothing to cover it.",
    row5:"Five rectangles in one row wrap around the prism and overlap, so one face is covered twice and one face is left open."
  };
  var opts=[];
  for(i=0;i<4;i++){ if(i!==good){ opts.push({t:"Net "+"ABCD"[i], fb:flaw[order[i].kind]}); } }
  var q=mcq("Four nets are shown, labelled A, B, C and D. Each net is made of 6 rectangles joined edge to edge. Which net folds to make a right rectangular prism, with every face covered exactly once?",
    {t:"Net "+letter, fb:"Yes: its 6 rectangles each fold onto a different face of the prism."}, opts,
    "All four nets have 6 rectangles, so the count is not the difference: the arrangement is. Only one arrangement lets each rectangle fold onto a different face, with no overlap and no face left open. That net is <b>Net "+letter+"</b>.",
    {mode:"fold-check", letter:letter});
  q.figure=u4arrNetSVG(order);
  return q;
}, ["All four nets have the right number of rectangles, so compare how the rectangles are arranged.", "Fold each net in your mind and check whether two rectangles would ever land on the same face."]);

// 26. L2, 10.2, gen: predict which face of the folded prism sits opposite a given face of the net.
// LEVELBASIS: u4-net-opposite-face=predict which face of the folded prism sits opposite a given face of the net (10.2)
E("u4-net-opposite-face", 4, ["10.2"], 2, "gen", function(){
  var opp=[5,2,1,4,3,0];
  var labels=shuffle(["A","B","C","D","E","F"]);
  var tp=ri(0,5);
  var correct=labels[opp[tp]];
  var pool=labels.filter(function(x){return x!==labels[tp]&&x!==correct;});
  var ds=shuffle(pool).slice(0,3).map(function(x){return {t:x, fb:"That face folds up beside the shaded face as one of its neighbours, not across from it."};});
  var q=mcq("The diagram shows the net of a right rectangular prism, with its faces labelled by letters. The face marked "+labels[tp]+" is shaded. When the net is folded to make the prism, which face is opposite the shaded face?",
    {t:correct, fb:"Yes: it is the one face that ends up across the prism from the shaded face."}, ds,
    "Fold the net up in your mind: the faces around the shaded face become its neighbours on the prism. The face marked "+correct+" ends up across the prism from the shaded face, touching it at no edge. The face opposite the shaded face is <b>"+correct+"</b>.",
    {mode:"opposite", target:labels[tp], correct:correct});
  q.figure=u4oppNetSVG(labels,tp);
  return q;
}, ["Faces that touch the shaded face in the net become its neighbours on the prism.", "Fold the net up in your mind and look for the face that never touches the shaded face."]);

// 27. L2, 10.11, gen: state the dimensions a drawn net must have (rectangle length equals the circumference; the rectangle row matches the three sides of the triangular end).
// LEVELBASIS: u4-net-draw-dims=state the dimensions a drawn net must have: rectangle length equals circumference, or the rectangle row matches the three sides (10.11)
E("u4-net-draw-dims", 4, ["10.11"], 2, "gen", function(){
  if(pick(["cyl","tri"])==="cyl"){
    var r=ri(2,9), h=ri(3,14);
    while(h===2*r||h===r){ h=ri(3,14); }
    var C=u4r1(2*3.14*r), half=u4r1(3.14*r);
    var key="length "+fmt(C)+" cm, width "+h+" cm";
    var opts=[
      {t:"length "+(2*r)+" cm, width "+h+" cm", fb:"That uses the diameter as the length: the rectangle must wrap all the way around the circle, which is the circumference."},
      {t:"length "+fmt(half)+" cm, width "+h+" cm", fb:"That is only half the circumference: the rectangle wraps around the whole circle, not half of it."},
      {t:"length "+fmt(C)+" cm, width "+(2*r)+" cm", fb:"The width of the rectangle is the height of the cylinder, not its diameter: the diameter belongs to the circles."}
    ];
    var q=mcq("Priya is drawing a net for a right cylinder with radius "+r+" cm and height "+h+" cm. In the net, the curved side is drawn as a rectangle. Use \\(\\pi = 3.14\\). What are the length and width of that rectangle?",
      {t:key, fb:"Yes: the length wraps once around the circle, so it is the circumference, and the width is the height."}, opts,
      "The rectangle wraps once around the curved side, so its length is the circumference of the circular end: \\[ \\begin{aligned} C &= 2 \\times 3.14 \\times "+r+" \\\\ &= "+fmt(C)+" \\end{aligned} \\] Its width is the height of the cylinder. The rectangle measures <b>length "+fmt(C)+" cm, width "+h+" cm</b>.",
      {mode:"draw-cyl",shape:"draw-cyl", r:r, h:h}); q.figure=cylinderSVG(r,h,r+" cm",h+" cm"); return q;
  }
  var tr=pick([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20]]);
  var a=tr[0], b=tr[1], c=tr[2], L=ri(4,16);
  var key=a+b+c;
  var ds=u4d3(key,[a+b,a+c,b+c,key+L,2*(a+b)]);
  var opts=ds.map(function(d){return {t:String(d), fb:"That total leaves out at least one side of the triangular end: the row holds one rectangle for each of the three sides."};});
  var q=mcq("Liam is drawing a net for a right triangular prism. The triangular ends have sides of "+a+" cm, "+b+" cm and "+c+" cm, and the prism is "+L+" cm long. In his net, the 3 rectangles are drawn in a row, joined along their long edges. What is the total width of the row, in centimetres?",
    {t:String(key), fb:"Yes: the widths of the three rectangles are the three side lengths of the triangular end."}, opts,
    "Each rectangle in the row has the width of one side of the triangular end, and all three sides appear in the row: \\[ "+a+" + "+b+" + "+c+" = "+key+" \\] The total width of the row is <b>"+key+" cm</b>.",
    {mode:"draw-tri",shape:"draw-tri", a:a, b:b, c:c, L:L}); q.figure=m8NetPlainSVG("tri",null); return q;
}, ["Think about which measurement of the solid each part of the net has to match.", "For a cylinder, the rectangle wraps the circular end; for a triangular prism, the row of rectangles matches the sides of the triangular end."]);

// 28. L2, 10.12, gen: work out the size of the piece still needed to complete a net.
// LEVELBASIS: u4-net-missing-dims=work out the size of the piece still needed to complete a net (10.12)
E("u4-net-missing-dims", 4, ["10.12"], 2, "gen", function(){
  if(pick(["cyl","rect"])==="cyl"){
    var r=pick([3,4,5,6,10]);
    var Cl=u4r1(2*3.14*r), h=ri(4,14);
    var half=u4r1(3.14*r);
    var ds=u4d3(r,[2*r,half,Cl,r+3]);
    var opts=ds.map(function(d){
      var fb;
      if(d===2*r){ fb="That is the diameter of the circle: the radius is half of the diameter."; }
      else if(d===half){ fb="That is half the length of the rectangle: the full length wraps once around the whole circle."; }
      else if(d===Cl){ fb="That is the length of the rectangle itself: it is the circumference, and the radius is much smaller."; }
      else { fb="Check the wrap: the length of the rectangle is the circumference of the circle it must close."; }
      return {t:String(d), fb:fb};
    });
    var q=mcq("A net for a right cylinder is being cut out. The rectangle is already cut: it is "+fmt(Cl)+" cm long and "+h+" cm high. One circle is already cut, and the second circle still has to be drawn with the correct radius. Use \\(\\pi = 3.14\\). What radius must the second circle have, in centimetres?",
      {t:String(r), fb:"Yes: both circles of a cylinder match, and the rectangle's length fixes their size."}, opts,
      "The length of the rectangle wraps exactly once around the circle, so it equals the circumference: \\[ \\begin{aligned} 2 \\times 3.14 \\times r &= "+fmt(Cl)+" \\\\ r &= "+fmt(Cl)+" \\div 6.28 \\\\ &= "+r+" \\end{aligned} \\] The radius must be <b>"+r+" cm</b>.",
      {mode:"missing-cyl",shape:"missing-cyl", r:r, h:h}); q.figure=m8NetPlainSVG("inccyl",null); return q;
  }
  var l=ri(6,14), w=ri(3,11), h=ri(2,9), tries=0;
  while((w===l||h===l||h===w)&&tries<60){ l=ri(6,14); w=ri(3,11); h=ri(2,9); tries++; }
  var key=l+" cm by "+w+" cm";
  var opts=[
    {t:l+" cm by "+h+" cm", fb:"That is the size of a side face: the missing face sits opposite the shaded face, so it matches the shaded face instead."},
    {t:w+" cm by "+h+" cm", fb:"That is the size of an end face: the missing face sits opposite the shaded face, so it matches the shaded face instead."},
    {t:(2*l)+" cm by "+w+" cm", fb:"Opposite faces match exactly: no measurement is doubled."}
  ];
  var q=mcq("The diagram shows a net for a right rectangular prism that is "+l+" cm long, "+w+" cm wide and "+h+" cm high. One face, shown dashed, is still missing from the net. The missing face is opposite the shaded face, and the shaded face measures "+l+" cm by "+w+" cm. What are the measurements of the missing face?",
    {t:key, fb:"Yes: opposite faces of a rectangular prism are identical."}, opts,
    "Opposite faces of a right rectangular prism are identical. The missing face sits opposite the shaded face, so it has the same measurements as the shaded face: <b>"+l+" cm by "+w+" cm</b>.",
    {mode:"missing-rect",shape:"missing-rect", l:l, w:w, h:h}); q.figure=u4missNetSVG(); return q;
}, ["The piece still needed is fixed by the pieces already there: match it to the face it has to fit.", "For a cylinder, the rectangle's length is the circumference of the missing circle; for a prism, a missing face matches the face opposite it."]);

/* ----- bank-u5.js ----- */
// Math 8 Unit 5 Percent, Ratio and Rate question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 1745 to 2564).
// CRMARKS: u5-discount-then-tax=3
// CRMARKS: u5-find-the-whole=3
// CRMARKS: u5-percent-change=3
// CRMARKS: u5-percent-of-number=3
// CRMARKS: u5-percent-of-percent-quantity=2
// CRMARKS: u5-rate-problem-solve=2
// CRMARKS: u5-ratio-problem-solve=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u5-percent-convert=2
// CRMARKS: u5-decimal-convert=2
// CRMARKS: u5-fraction-convert=2
// CRMARKS: u5-two-term-ratio=2
// CRMARKS: u5-express-rate=2
// CRMARKS: u5-grid-fractional-percent=2
// CRMARKS: u5-grid-over-100=2
// CRMARKS: u5-shaded-grid-read=2
// CRMARKS: u5-percent-of-percent=2
// CRMARKS: u5-three-term-ratio=2
// CRMARKS: u5-part-to-whole-fraction=2
// CRMARKS: u5-ratio-as-percent=2
// CRMARKS: u5-meaning-of-ratio-ab=2
// CRMARKS: u5-identify-ratio-simplest=2
// CRMARKS: u5-identify-rate-example=2
// CRMARKS: u5-why-rate-not-percent=2
// CRMARKS: u5-successive-percents=3
// CRMARKS: u5-better-buy=3
// CRMARKS: u5-mixed-forms-order=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u5-percent-convert=a
// BIMODAL: u5-decimal-convert=a
// BIMODAL: u5-fraction-convert=a
// BIMODAL: u5-two-term-ratio=a
// BIMODAL: u5-express-rate=a
// BIMODAL: u5-grid-fractional-percent=a
// BIMODAL: u5-grid-over-100=a
// BIMODAL: u5-shaded-grid-read=a
// BIMODAL: u5-percent-of-percent=a
// BIMODAL: u5-three-term-ratio=a
// BIMODAL: u5-part-to-whole-fraction=a
// BIMODAL: u5-ratio-as-percent=a
// BIMODAL: u5-meaning-of-ratio-ab=b
// BIMODAL: u5-identify-ratio-simplest=a
// BIMODAL: u5-identify-rate-example=a
// BIMODAL: u5-why-rate-not-percent=b
// BIMODAL: u5-successive-percents=a
// BIMODAL: u5-better-buy=a
// BIMODAL: u5-mixed-forms-order=a
// Level 2 depth build, December 4, 2026 (post-midterm queue): fifteen new Level 2 entries, one for each Unit 5 code that a single Level 1 entry carried (3.1, 3.2, 3.3, 3.4, 3.6, 3.8, 3.9, 3.10, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18).
// CRMARKS: u5-percent-check-context=2
// CRMARKS: u5-grid-partial-read=2
// CRMARKS: u5-grid-two-grids-read=2
// CRMARKS: u5-grid-forms-pair=2
// CRMARKS: u5-decimal-forms-pair=2
// CRMARKS: u5-two-term-forms-pair=2
// CRMARKS: u5-three-term-simplest=2
// CRMARKS: u5-part-whole-pair=2
// CRMARKS: u5-identify-describe-ratio=2
// CRMARKS: u5-meaning-scaled-batch=2
// CRMARKS: u5-rate-context-unit=2
// CRMARKS: u5-ratio-context-equivalent=2
// CRMARKS: u5-express-rate-pair=2
// CRMARKS: u5-identify-rate-record=2
// CRMARKS: u5-rate-percent-meaning=2
// BIMODAL: u5-percent-check-context=b
// BIMODAL: u5-grid-partial-read=a
// BIMODAL: u5-grid-two-grids-read=a
// BIMODAL: u5-grid-forms-pair=a
// BIMODAL: u5-decimal-forms-pair=a
// BIMODAL: u5-two-term-forms-pair=a
// BIMODAL: u5-three-term-simplest=a
// BIMODAL: u5-part-whole-pair=a
// BIMODAL: u5-identify-describe-ratio=b
// BIMODAL: u5-meaning-scaled-batch=b
// BIMODAL: u5-rate-context-unit=b
// BIMODAL: u5-ratio-context-equivalent=b
// BIMODAL: u5-express-rate-pair=b
// BIMODAL: u5-identify-rate-record=b
// BIMODAL: u5-rate-percent-meaning=b
/* Unit 5: Percent, Ratio and Rate */
// Unit 5: Percent, Ratio and Rate (Math 8, NL). Entries only; helpers prefixed u5.
function u5gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u5pick3(c, cands) { var out = [], seen = [c]; for (var i = 0; i < cands.length && out.length < 3; i++) { if (seen.indexOf(cands[i].t) < 0) { seen.push(cands[i].t); out.push(cands[i]); } } return out; }
function u5r2(x) { return Math.round(x * 100) / 100; }
function u5gridSVG(shaded) {
  var cell = 17, W = cell * 10 + 2, s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + W + '" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Hundred grid with ' + shaded + ' squares shaded">';
  for (var r = 0; r < 10; r++) { for (var c = 0; c < 10; c++) { var idx = r * 10 + c; s += '<rect x="' + (1 + c * cell) + '" y="' + (1 + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (idx < shaded ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; } }
  return s + '</svg>';
}

// 1. L1, 3.1, var: contexts where a percent is over 100% or between 0% and 1%.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u5-express-rate
// CONTEXT: u5-percent-of-number
// CONTEXT: u5-find-the-whole
// CONTEXT: u5-discount-then-tax
// CONTEXT: u5-percent-of-percent
// CONTEXT: u5-identify-ratio-simplest
// CONTEXT: u5-ratio-problem-solve
// CONTEXT: u5-identify-rate-example
// CONTEXT: u5-rate-problem-solve
// CONTEXT: u5-percent-change
// CONTEXT: u5-successive-percents
// CONTEXT: u5-percent-of-percent-quantity
// CONTEXT: u5-ratio-problem-advanced
// CONTEXT: u5-better-buy
// CONTEXT: u5-decimal-forms-pair
// CONTEXT: u5-identify-describe-ratio
// CONTEXT: u5-express-rate-pair
// CONTEXT: u5-identify-rate-record
// CONTEXT: u5-two-term-ratio
// CONTEXT: u5-three-term-ratio
// CONTEXT: u5-two-term-forms-pair
// CONTEXT: u5-three-term-simplest
// CONTEXT: u5-percent-check-context
E("u5-context-extreme-percent", 5, ["3.1"], 1, "var", varset([
  function () {
    var sol = "A percent over 100% compares a new amount with an earlier whole amount, and the new amount is larger: \\[ \\begin{aligned} 145\\% &> 100\\% \\end{aligned} \\] So a fitting context is <b>the ferry carried 145% as many passengers this July as it carried last July</b>.";
    return mcq("Which situation can be described by a percent of 145%?", { t: "The ferry carried 145% as many passengers this July as it carried last July.", fb: "Correct: the new total is compared with last July and is larger than that whole." }, [
      { t: "A student ate 145% of one whole sandwich at lunch in the cafeteria.", fb: "One sandwich is the whole that can be eaten, so the part eaten cannot pass 100% of it." },
      { t: "A class has 145% of its students absent today out of the whole class.", fb: "The absent students are part of the class, so that share cannot pass 100%." },
      { t: "A tank is filled to 145% of its full capacity with water pumped in from a hose.", fb: "Capacity is the whole tank, so the water in it cannot pass 100% of capacity." }
    ], sol, { mode: "ctx-145" });
  },
  function () {
    var sol = "A percent between 0% and 1% describes a very small part of a large whole: \\[ \\begin{aligned} 0\\% < 0.4\\% &< 1\\% \\end{aligned} \\] So a fitting context is <b>about 0.4% of the people in a town have a February 29 birthday</b>.";
    return mcq("Which situation can be described by a percent of 0.4%?", { t: "About 0.4% of the people in a town have a February 29 birthday.", fb: "Correct: it is a tiny share of a large group, well under 1%." }, [
      { t: "A player scored on 0.4% of 200 shots on goal this season.", fb: "That would be less than one goal out of 200 shots, and goals come in whole numbers here." },
      { t: "A survey of 10 students found 0.4% prefer winter.", fb: "With only 10 students, the smallest share for one student is 10%, not 0.4%." },
      { t: "A recipe uses 0.4% as the share of flour in a 10 g pinch of spice mix.", fb: "That share is far too small for a main ingredient measured in a 10 g pinch in this context." }
    ], sol, { mode: "ctx-04" });
  },
  function () {
    var sol = "Growth compared with an earlier value can pass the earlier whole: \\[ \\begin{aligned} 212\\% &> 100\\% \\end{aligned} \\] So a fitting context is <b>the garden club has 212% as many members this year as it had three years ago</b>.";
    return mcq("Which situation can be described by a percent of 212%?", { t: "The garden club has 212% as many members this year as it had three years ago.", fb: "Correct: membership is compared with an earlier total and has more than doubled." }, [
      { t: "A goalie stopped 212% of all the shots he faced in one hockey game this season.", fb: "Saves are part of the shots faced, so that share cannot pass 100%." },
      { t: "A pie has 212% of its slices served at supper to the family.", fb: "The slices served are part of the one pie, so the share cannot pass 100%." },
      { t: "A phone battery is charged to 212% on its display screen at noon.", fb: "A full charge is 100% on the display, so the charge shown cannot pass it." }
    ], sol, { mode: "ctx-212" });
  },
  function () {
    var sol = "A percent under 1% fits a rare event in a very large group: \\[ \\begin{aligned} 0\\% < 0.75\\% &< 1\\% \\end{aligned} \\] So a fitting context is <b>about 0.75% of the tickets in a large provincial draw were sold in one small community</b>.";
    return mcq("Which situation can be described by a percent of 0.75%?", { t: "About 0.75% of the tickets in a large provincial draw were sold in one small community.", fb: "Correct: one small community accounts for a tiny share of a very large total." }, [
      { t: "A class of only 8 students has 0.75% of its students away today, out of the whole class.", fb: "With 8 students, one student away is already 12.5%, far above 0.75%." },
      { t: "A 4-slice pizza has 0.75% of its slices left over after the meal is done.", fb: "Slices are whole here, and one slice of four is 25%, not a share under 1%." },
      { t: "A team won 0.75% of the 12 games it played this month in its league.", fb: "Wins come in whole games, and one win in 12 games is already over 8%." }
    ], sol, { mode: "ctx-075" });
  },
  function () {
    var sol = "A price compared with its earlier price can rise past the original whole: \\[ \\begin{aligned} 108\\% &> 100\\% \\end{aligned} \\] So a fitting context is <b>this month the price of a trail pass is 108% of its price last month</b>.";
    return mcq("Which situation can be described by a percent of 108%?", { t: "This month the price of a trail pass is 108% of its price last month.", fb: "Correct: the new price is compared with the old price and is a little larger." }, [
      { t: "A runner completed 108% of the whole 10 km race course during the race.", fb: "The course is the whole route, so the part completed in the race cannot pass 100% of it." },
      { t: "A survey says 108% of one whole class picked art as a favourite subject.", fb: "The students picking art are part of the class, so the share cannot pass 100%." },
      { t: "A jug holds 108% of its full volume in juice right now on the counter.", fb: "The volume of the jug is the whole space, so the juice in it cannot pass 100%." }
    ], sol, { mode: "ctx-108" });
  }
]), ["Ask whether the percent compares with an earlier amount, which can be passed, or takes part of one whole, which cannot.", "First decide if the percent is over 100% or under 1%, then match it to a comparison or a tiny share."]);

// 2. L1, 3.5: express a percent in decimal or fractional form.
E("u5-percent-convert", 5, ["3.5"], 1, "gen", function () {
  var pool = [
    { s: "5", pn: 5, pd: 1 }, { s: "10", pn: 10, pd: 1 }, { s: "15", pn: 15, pd: 1 }, { s: "20", pn: 20, pd: 1 },
    { s: "25", pn: 25, pd: 1 }, { s: "30", pn: 30, pd: 1 }, { s: "35", pn: 35, pd: 1 }, { s: "40", pn: 40, pd: 1 },
    { s: "45", pn: 45, pd: 1 }, { s: "55", pn: 55, pd: 1 }, { s: "60", pn: 60, pd: 1 }, { s: "65", pn: 65, pd: 1 },
    { s: "70", pn: 70, pd: 1 }, { s: "75", pn: 75, pd: 1 }, { s: "80", pn: 80, pd: 1 }, { s: "85", pn: 85, pd: 1 },
    { s: "90", pn: 90, pd: 1 }, { s: "95", pn: 95, pd: 1 }, { s: "7", pn: 7, pd: 1 }, { s: "3", pn: 3, pd: 1 },
    { s: "12.5", pn: 25, pd: 2 }, { s: "37.5", pn: 75, pd: 2 }, { s: "62.5", pn: 125, pd: 2 }, { s: "87.5", pn: 175, pd: 2 },
    { s: "2.5", pn: 5, pd: 2 }, { s: "0.5", pn: 1, pd: 2 }, { s: "125", pn: 125, pd: 1 }, { s: "150", pn: 150, pd: 1 },
    { s: "175", pn: 175, pd: 1 }, { s: "200", pn: 200, pd: 1 }, { s: "250", pn: 250, pd: 1 }, { s: "110", pn: 110, pd: 1 },
    { s: "240", pn: 240, pd: 1 }, { s: "1", pn: 1, pd: 1 }, { s: "99", pn: 99, pd: 1 }, { s: "33", pn: 33, pd: 1 }
  ];
  var it = pick(pool), pval = it.pn / it.pd;
  if (Math.random() < 0.5) {
    var dec = pval / 100;
    var dpK = (fmt(dec, 4).split(".")[1] || "").length;
    var cands = [
      { t: fmtF(pval / 10, dpK), fb: "That divides by 10 only; a percent is out of 100, so divide by 100." },
      { t: fmtF(pval / 1000, dpK + 1), fb: "That divides by 1000, one place too far; a percent is out of 100." },
      { t: fmtF(pval, dpK + 1), fb: "That is the percent number itself; it still needs to be divided by 100." },
      { t: fmt(pval * 100, 2), fb: "That multiplies by 100, which is the move for turning a decimal into a percent." }
    ];
    var ds = u5pick3(fmt(dec, 4), cands);
    var sol = "Percent means out of 100, so divide by 100: \\[ \\begin{aligned} " + it.s + "\\% &= " + it.s + " \\div 100 \\\\ &= " + fmt(dec, 4) + " \\end{aligned} \\] So \\(" + it.s + "\\%\\) as a decimal is <b>" + fmt(dec, 4) + "</b>.";
    return mcq("Express \\(" + it.s + "\\%\\) as a decimal.", { t: fmt(dec, 4), fb: "Correct: dividing the percent by 100 gives the decimal." }, ds, sol, { mode: "pct-dec",shape:"pct-dec", p: it.s });
  }
  var fn = it.pn, fd = it.pd * 100, g = u5gcd(fn, fd); fn /= g; fd /= g;
  var fracTex = fd === 1 ? fmt(fn, 0) : FR(fn, fd);
  var corr = "\\(" + fracTex + "\\)";
  var cands2 = [
    { t: "\\(" + FR(it.pn, it.pd * 10) + "\\)", fb: "That uses tenths; a percent is out of 100, not out of 10." },
    { t: "\\(" + FR(fd, fn) + "\\)", fb: "That flips the fraction over; the percent amount belongs in the numerator." },
    { t: "\\(" + FR(it.pn * 2, it.pd * 100) + "\\)", fb: "That doubles the numerator, which changes the value of the fraction." },
    { t: "\\(" + FR(it.pn, it.pd) + "\\)", fb: "That drops the division by 100 that the percent sign stands for." }
  ];
  // reduce candidate fractions for display where they are unreduced by design; keep as written except flip candidate
  var ds2 = u5pick3(corr, cands2);
  var sol2 = "Write the percent as a fraction out of 100, then reduce: \\[ \\begin{aligned} " + it.s + "\\% &= " + FR(it.pn, it.pd * 100) + " \\\\ &= " + fracTex + " \\end{aligned} \\] So \\(" + it.s + "\\%\\) as a fraction in lowest terms is <b>" + corr + "</b>.";
  return mcq("Express \\(" + it.s + "\\%\\) as a fraction in lowest terms.", { t: corr, fb: "Correct: the percent becomes a fraction out of 100, reduced to lowest terms." }, ds2, sol2, { mode: "pct-frac",shape:"pct-frac", p: it.s });
}, ["Percent means out of 100, so every conversion starts from hundredths.", "First write the percent over 100, then turn it into a decimal or reduce the fraction."]);

// 3. L1, 3.6: express a decimal in percent or fractional form.
E("u5-decimal-convert", 5, ["3.6"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var k = ri(1, 2500), v = k / 1000, pct = v * 100;
    var dpP = (fmt(pct, 2).split(".")[1] || "").length;
    var cands = [
      { t: fmtF(pct / 10, 3) + "%", fb: "That moves the decimal point one place only; a percent needs two places." },
      { t: fmtF(pct * 10, dpP) + "%", fb: "That moves the decimal point three places, one too many." },
      { t: fmtF(v, 3) + "%", fb: "That keeps the decimal value and just adds a percent sign; the value must be multiplied by 100." },
      { t: fmt(pct / 100, 3) + "%", fb: "That divides by 100, which is the move for turning a percent into a decimal." }
    ];
    var ds = u5pick3(fmt(pct, 2) + "%", cands);
    var sol = "Multiply by 100 to turn a decimal into a percent: \\[ \\begin{aligned} " + fmt(v, 3) + " \\times 100 &= " + fmt(pct, 2) + " \\end{aligned} \\] So \\(" + fmt(v, 3) + "\\) as a percent is <b>" + fmt(pct, 2) + "%</b>.";
    return mcq("Express \\(" + fmt(v, 3) + "\\) as a percent.", { t: fmt(pct, 2) + "%", fb: "Correct: multiplying the decimal by 100 gives the percent." }, ds, sol, { mode: "dec-pct",shape:"dec-pct", v: v });
  }
  var den0 = pick([10, 100, 1000]), num0 = ri(1, den0 * 2), attD = 0;
  while (num0 === den0 && attD < 60) { num0 = ri(1, den0 * 2); attD++; }
  if (num0 === den0) num0 = den0 + 1;
  var vv = num0 / den0, decPlaces = den0 === 10 ? 1 : den0 === 100 ? 2 : 3;
  var g2 = u5gcd(num0, den0), fn2 = num0 / g2, fd2 = den0 / g2;
  var fracTex2 = fd2 === 1 ? fmt(fn2, 0) : FR(fn2, fd2);
  var corr2 = "\\(" + fracTex2 + "\\)";
  var cands2 = [
    { t: "\\(" + FR(fd2, fn2) + "\\)", fb: "That flips the fraction over; the decimal value belongs in the numerator over its place value." },
    { t: "\\(" + FR(num0, den0 * 10) + "\\)", fb: "That uses the next place value down, which makes the fraction ten times too small." },
    { t: "\\(" + FR(num0 * 10, den0) + "\\)", fb: "That makes the numerator ten times too big for the place value shown." }
  ];
  var ds2b = u5pick3(corr2, cands2);
  var sol2 = "Write the decimal over its place value, then reduce: \\[ \\begin{aligned} " + fmt(vv, decPlaces) + " &= " + FR(num0, den0) + " \\\\ &= " + fracTex2 + " \\end{aligned} \\] So \\(" + fmt(vv, decPlaces) + "\\) as a fraction in lowest terms is <b>" + corr2 + "</b>.";
  return mcq("Express \\(" + fmt(vv, decPlaces) + "\\) as a fraction in lowest terms.", { t: corr2, fb: "Correct: the decimal is written over its place value and reduced." }, ds2b, sol2, { mode: "dec-frac",shape:"dec-frac", v: vv });
}, ["A decimal and a percent differ by a factor of 100, and a decimal fraction uses its place value as the denominator.", "First name the place value of the last decimal digit; that sets the denominator."]);

// 4. L1, 3.7: express a fraction in decimal or percent form.
E("u5-fraction-convert", 5, ["3.7"], 1, "gen", function () {
  var n = 3, d = 8;
  for (var att = 0; att < 200; att++) {
    d = pick([2, 4, 5, 8, 10, 20, 25, 40, 50]); n = ri(1, d * 3);
    if (n % d === 0) continue;
    if ((n * 1000) % d !== 0) continue;
    break;
  }
  if ((n * 1000) % d !== 0 || n % d === 0) { n = 3; d = 8; }
  var val = n / d, pct = val * 100;
  if (Math.random() < 0.5) {
    var dpV = (fmt(val, 3).split(".")[1] || "").length;
    var dpM = Math.max(3, dpV + 1);
    var cands = [
      { t: fmtF(val * 10, dpV), fb: "That is ten times too large; divide the numerator by the denominator as written." },
      { t: fmtF(val / 10, dpM), fb: "That is ten times too small; divide the numerator by the denominator as written." },
      { t: fmtF(d / n, dpM), fb: "That divides the denominator by the numerator, flipping the fraction over." },
      { t: fmt(Math.floor(val), 0) + "." + fmt(n, 0), fb: "That writes the numerator after the decimal point instead of dividing." }
    ];
    var ds = u5pick3(fmt(val, 3), cands);
    var sol = "A fraction means the numerator divided by the denominator: \\[ \\begin{aligned} " + FR(n, d) + " &= " + n + " \\div " + d + " \\\\ &= " + fmt(val, 3) + " \\end{aligned} \\] So the decimal form is <b>" + fmt(val, 3) + "</b>.";
    return mcq("Express \\(" + FR(n, d) + "\\) as a decimal.", { t: fmt(val, 3), fb: "Correct: dividing the numerator by the denominator gives the decimal." }, ds, sol, { mode: "frac-dec",shape:"frac-dec", n: n, d: d });
  }
  var dpV2 = (fmt(val, 3).split(".")[1] || "").length;
  var dpP2 = (fmt(pct, 2).split(".")[1] || "").length;
  var dpM2 = Math.max(dpP2 + 1, dpV2);
  var cands2 = [
    { t: fmtF(pct / 10, dpM2) + "%", fb: "That moves the decimal point one place only after dividing; a percent needs two places." },
    { t: fmtF(pct * 10, dpP2) + "%", fb: "That moves the decimal point one place too many after dividing." },
    { t: fmtF(val, dpM2) + "%", fb: "That is the decimal form with a percent sign added; the value still needs to be multiplied by 100." },
    { t: fmt(d / n * 100, 1) + "%", fb: "That flips the fraction before converting, so the percent is far too large." }
  ];
  var ds2 = u5pick3(fmt(pct, 2) + "%", cands2);
  var sol2 = "Divide first, then multiply by 100 for a percent: \\[ \\begin{aligned} " + FR(n, d) + " &= " + fmt(val, 3) + " \\\\ " + fmt(val, 3) + " \\times 100 &= " + fmt(pct, 2) + " \\end{aligned} \\] So the percent form is <b>" + fmt(pct, 2) + "%</b>.";
  return mcq("Express \\(" + FR(n, d) + "\\) as a percent.", { t: fmt(pct, 2) + "%", fb: "Correct: the fraction is divided out, then multiplied by 100." }, ds2, sol2, { mode: "frac-pct",shape:"frac-pct", n: n, d: d });
}, ["A fraction bar means division: numerator divided by denominator.", "First divide the numerator by the denominator, then decide if a percent is also needed."]);

// 5. L1, 3.8: express a two-term ratio from a context.
E("u5-two-term-ratio", 5, ["3.8"], 1, "gen", function () {
  var ctxs = [
    { a: "red counters", b: "blue counters" }, { a: "girls", b: "boys" }, { a: "wins", b: "losses" },
    { a: "apples", b: "oranges" }, { a: "dogs", b: "cats" }, { a: "cars", b: "trucks" },
    { a: "forwards", b: "defenders" }, { a: "novels", b: "magazines" }
  ];
  var cx = pick(ctxs), a = ri(2, 15), b = ri(2, 15), att = 0;
  while (u5gcd(a, b) !== 1 && att < 60) { a = ri(2, 15); b = ri(2, 15); att++; }
  if (u5gcd(a, b) !== 1) { a = 3; b = 5; }
  var corr = a + ":" + b;
  var cands = [
    { t: b + ":" + a, fb: "That reverses the order; the ratio is asked as " + cx.a + " to " + cx.b + "." },
    { t: a + ":" + (a + b), fb: "That compares the first group with the total; the question asks for the first group to the second group." },
    { t: b + ":" + (a + b), fb: "That compares the second group with the total, not the two groups with each other." },
    { t: (a + b) + ":" + b, fb: "That puts the total first; a two-term ratio here compares the two named groups only." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Match the counts in the order named: \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + a + " : " + b + " \\end{aligned} \\] So the ratio of " + cx.a + " to " + cx.b + " is <b>" + corr + "</b>.";
  return mcq("A group has " + a + " " + cx.a + " and " + b + " " + cx.b + ". What is the ratio of " + cx.a + " to " + cx.b + "?", { t: corr, fb: "Correct: the counts are written in the order the groups are named." }, ds, sol, { mode: "two-term", a: a, b: b });
}, ["A ratio keeps the order of the groups exactly as they are named in the question.", "First write the count for the group named first, then the count for the group named second."]);

// 6. L1, 3.16: express a rate using words or symbols.
E("u5-express-rate", 5, ["3.16"], 1, "gen", function () {
  var tmpls = [
    { desc: "A bus travels {A} km in {B} h", u1: "km", u2: "h", w1: "kilometres", w2: "hour" },
    { desc: "A tap fills {A} L in {B} min", u1: "L", u2: "min", w1: "litres", w2: "minute" },
    { desc: "A worker earns ${A} in {B} h", u1: "$", u2: "h", w1: "dollars", w2: "hour" },
    { desc: "A printer prints {A} pages in {B} min", u1: "pages", u2: "min", w1: "pages", w2: "minute" },
    { desc: "A car uses {A} L of fuel for {B} km driven", u1: "L", u2: "km", w1: "litres", w2: "kilometre" },
    { desc: "A ferry carries {A} passengers in {B} trips", u1: "passengers", u2: "trips", w1: "passengers", w2: "trip" },
    { desc: "A heart beats {A} times in {B} min", u1: "beats", u2: "min", w1: "beats", w2: "minute" },
    { desc: "Snow falls {A} cm in {B} h", u1: "cm", u2: "h", w1: "centimetres", w2: "hour" }
  ];
  var t = pick(tmpls), A = ri(4, 95), B = pick([2, 3, 4, 5, 6, 8, 10, 12]);
  var desc = t.desc.replace("{A}", A).replace("{B}", B);
  var corr = A + " " + t.u1 + "/" + B + " " + t.u2;
  var cands = [
    { t: B + " " + t.u2 + "/" + A + " " + t.u1, fb: "That reverses the rate; the amount measured goes first and the unit it is measured against goes second." },
    { t: A + " " + t.u2 + "/" + B + " " + t.u1, fb: "That swaps the two units; each number must keep the unit it was measured in." },
    { t: A + " " + t.u1 + " in total", fb: "That gives only the amount; a rate must also say what the amount is measured against." },
    { t: A + ":" + B, fb: "That is ratio notation for two amounts of the same kind; a rate keeps both units written in." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "A rate joins an amount to the unit it is measured against: \\[ \\begin{aligned} \\text{rate} &= " + A + " \\text{ " + t.w1 + " per } " + B + " \\text{ " + t.w2 + "} \\end{aligned} \\] Written with symbols, the rate is <b>" + corr + "</b>.";
  return mcq(desc + ". Which expression records this rate with symbols?", { t: corr, fb: "Correct: the measured amount and its unit come first, then the unit it is measured against." }, ds, sol, { mode: "express-rate", a: A, b: B });
}, ["A rate compares two different units, and both units stay in the written rate.", "First write the measured amount with its unit, then a slash, then the second amount with its unit."]);

// 7. L2, 3.2: represent a fractional percent on a grid.
E("u5-grid-fractional-percent", 5, ["3.2"], 1, "gen", function () {
  var fracs = [{ v: 0.25, w: "one quarter" }, { v: 0.5, w: "one half" }, { v: 0.75, w: "three quarters" }];
  var f = pick(fracs), base = pick([0, 1, 2, 3, 5, 6, 8, 9, 12, 15, 17, 21, 24, 28, 31, 35, 38, 42, 45, 52, 57, 63, 68, 74, 81, 90]);
  var p = base + f.v, pStr = fmt(p, 2);
  var comp = 1 - f.v, compW = comp === 0.25 ? "one quarter" : comp === 0.5 ? "one half" : "three quarters";
  var corr = base === 0 ? "Shade " + f.w + " of one square" : "Shade " + base + " full squares and " + f.w + " of one more square";
  var third = f.v === 0.5
    ? (base === 0 ? "Shade half of each of two squares" : "Shade " + base + " full squares and half of each of two more squares")
    : (base === 0 ? "Shade " + compW + " of one square" : "Shade " + base + " full squares and " + compW + " of one more square");
  var thirdFb = f.v === 0.5 ? "That splits the half across two squares, shading a full square in total instead of half of one square." : "That shades the rest of the last square instead of the fractional part named by the percent.";
  var cands = [
    { t: base === 0 ? "Shade one full square only" : "Shade " + (base + 1) + " full squares, with no part of another square", fb: "That rounds the percent up to the next whole square and loses the fractional part." },
    { t: base === 0 ? "Shade no squares at all on the grid" : "Shade " + base + " full squares only, with no part of another square", fb: "That drops the fractional part of the percent; part of one more square is still needed." },
    { t: third, fb: thirdFb }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Each full square on a 100 grid is 1%, and the leftover part shades part of one square: \\[ \\begin{aligned} " + pStr + "\\% &= " + base + "\\% + " + fmt(f.v, 2) + "\\% \\end{aligned} \\] So the representation is: <b>" + corr + "</b>.";
  return mcq("A 100-square grid is used to model a percent. Each full square stands for 1%. How is \\(" + pStr + "\\%\\) represented on the grid?", { t: corr, fb: "Correct: the whole part gives full squares and the fractional part gives part of one more square." }, ds, sol, { mode: "grid-frac-pct", p: pStr });
}, ["Split the percent into its whole part and its fractional part before thinking about squares.", "First count the full squares from the whole number part of the percent."]);

// 8. L2, 3.3: represent a percent over 100 using grids.
E("u5-grid-over-100", 5, ["3.3"], 1, "gen", function () {
  var grids = ri(1, 2), extra = ri(3, 95), p = grids * 100 + extra;
  var gw = grids === 1 ? "one full grid" : "two full grids";
  var corr = "Shade " + gw + " and " + extra + " squares of another grid";
  var cands = [
    { t: "Shade " + extra + " squares of one grid, and none of another", fb: "That shows only the part past the full grids; the full grids themselves must be shaded too." },
    { t: grids === 1 ? "Shade two full grids, and no squares of another grid" : "Shade three full grids, and no squares of another grid", fb: "That rounds up to whole grids only and adds squares the percent does not call for." },
    { t: "Shade " + gw + " and " + (100 - extra) + " squares of another grid", fb: "That shades the complement on the last grid instead of the extra squares named by the percent." },
    { t: "Shade " + p + " squares of one grid, and no squares of another", fb: "One grid holds only 100 squares, so a percent this large needs more than one grid." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Each grid holds 100 squares, so count off full hundreds first: \\[ \\begin{aligned} " + p + "\\% &= " + (grids * 100) + "\\% + " + extra + "\\% \\end{aligned} \\] So the representation is: <b>" + corr + "</b>.";
  return mcq("Hundred grids are used to model a percent. Each grid has 100 squares and each square stands for 1%. How is \\(" + p + "\\%\\) represented?", { t: corr, fb: "Correct: full hundreds fill whole grids and the remainder fills part of one more grid." }, ds, sol, { mode: "grid-over-100", p: p });
}, ["Count off full hundreds first, because each grid holds exactly 100 squares.", "First work out how many whole grids the hundreds in the percent fill."]);

// 9. L2, 3.4: read a shaded grid in percent, decimal and fraction form.
E("u5-shaded-grid-read", 5, ["3.4"], 1, "gen", function () {
  var k = ri(4, 96); if (k === 50) k = 54;
  var g = u5gcd(k, 100), fn = k / g, fd = 100 / g;
  var u = 100 - k, gu = u5gcd(u, 100);
  function forms(p, frn, frd) { return fmt(p, 0) + "%, " + fmtF(p / 100, 2) + ", \\(" + FR(frn, frd) + "\\)"; }
  var corr = forms(k, fn, fd);
  var cands = [
    { t: forms(u, u / gu, 100 / gu), fb: "That describes the unshaded squares; the question asks about the shaded part." },
    { t: fmt(k, 0) + "%, " + fmt(k / 10, 2) + ", \\(" + FR(fn, fd) + "\\)", fb: "The decimal there is ten times too large; a percent is divided by 100 to get its decimal." },
    { t: fmt(k, 0) + "%, " + fmtF(k / 100, 2) + ", \\(" + FR(k, u) + "\\)", fb: "That fraction compares shaded squares with unshaded squares; a part-to-whole fraction uses the whole grid as the denominator." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Count the shaded squares out of the 100 on the grid, then convert: \\[ \\begin{aligned} \\text{percent} &= " + k + "\\% \\\\ \\text{decimal} &= " + k + " \\div 100 = " + fmtF(k / 100, 2) + " \\\\ \\text{fraction} &= " + FR(k, 100) + " = " + FR(fn, fd) + " \\end{aligned} \\] So the shaded part, in percent, decimal and fraction form, is <b>" + corr + "</b>.";
  var q = mcq("The diagram shows a 100-square grid with some squares shaded. Which row gives the shaded part in percent form, decimal form and fraction form in lowest terms, in that order?", { t: corr, fb: "Correct: the count out of 100 gives the percent, and the other forms follow from it." }, ds, sol, { mode: "grid-read", k: k });
  q.figure = u5gridSVG(k);
  return q;
}, ["Count the shaded squares first; out of 100, that count is the percent itself.", "First count the shaded squares, then divide by 100 for the decimal and reduce for the fraction."]);

// 10. L2, 6.1, CR 3: percent of a number in context.
E("u5-percent-of-number", 5, ["6.1"], 1, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var pairs = [[20, 150], [25, 240], [30, 120], [40, 250], [50, 180], [60, 350], [75, 160], [80, 450], [15, 200], [35, 300], [90, 600], [10, 480], [45, 220], [55, 400], [65, 500], [70, 320], [85, 700], [95, 900], [5, 640], [12, 350], [18, 450], [22, 550]];
    var pr = pick(pairs), p = pr[0], W = pr[1], ans = W * p / 100;
    var ctxs = [
      "In a survey, " + p + "% of " + W + " students said they walk to school. How many students said they walk to school?",
      "A hockey team won " + p + "% of its " + W + " shots on goal as goals this season. How many goals did the team score?",
      "A store sold " + p + "% of " + W + " concert tickets in the first hour. How many tickets were sold in the first hour?"
    ];
    var prompt = pick(ctxs);
    var sol = "Find the percent of the whole amount: \\[ \\begin{aligned} " + p + "\\% \\text{ of } " + W + " &= " + fmt(p / 100, 2) + " \\times " + W + " \\\\ &= " + fmt(ans, 0) + " \\end{aligned} \\] So the answer is <b>" + fmt(ans, 0) + "</b>.";
    return numq(prompt, ans, 0.01, sol, { mode: "pct-of-std", p: p, w: W });
  }
  if (mode === 1) {
    var pairs2 = [[110, 200], [120, 250], [125, 160], [130, 300], [150, 240], [175, 120], [200, 90], [140, 350], [115, 400], [135, 500], [160, 450], [180, 600], [225, 320], [250, 280]];
    var pr2 = pick(pairs2), p2 = pr2[0], W2 = pr2[1], ans2 = W2 * p2 / 100;
    var prompt2 = "Last year a trail crew cleared " + W2 + " m of trail. This year the crew cleared " + p2 + "% as much trail as last year. How many metres of trail did the crew clear this year?";
    var sol2 = "A percent over 100% gives an amount larger than the whole it is compared with: \\[ \\begin{aligned} " + p2 + "\\% \\text{ of } " + W2 + " &= " + fmt(p2 / 100, 2) + " \\times " + W2 + " \\\\ &= " + fmt(ans2, 0) + " \\end{aligned} \\] So the crew cleared <b>" + fmt(ans2, 0) + " m</b>.";
    return numq(prompt2, ans2, 0.01, sol2, { mode: "pct-of-over", p: p2, w: W2 });
  }
  var pairs3 = [[5, 4000], [4, 5000], [8, 2000], [5, 8000], [2, 10000], [8, 6000], [4, 12000], [2, 15000], [5, 20000], [8, 9000], [4, 25000], [2, 30000]];
  var pr3 = pick(pairs3), p10 = pr3[0], W3 = pr3[1], ans3 = W3 * p10 / 1000;
  var pStr3 = fmt(p10 / 10, 1);
  var prompt3 = "A town has " + W3 + " residents. About " + pStr3 + "% of the residents were born on a holiday. About how many residents were born on a holiday?";
  var sol3 = "A percent under 1% is a small fraction of the whole: \\[ \\begin{aligned} " + pStr3 + "\\% \\text{ of } " + W3 + " &= " + fmt(p10 / 1000, 4) + " \\times " + W3 + " \\\\ &= " + fmt(ans3, 0) + " \\end{aligned} \\] So about <b>" + fmt(ans3, 0) + " residents</b> were born on a holiday.";
  return numq(prompt3, ans3, 0.01, sol3, { mode: "pct-of-small", p: pStr3, w: W3 });
}, ["Turn the percent into a decimal first, then multiply by the whole amount.", "First write the percent as a decimal by dividing it by 100."]);

// 11. L2, 6.1, CR 3: find the whole given a part and a percent.
E("u5-find-the-whole", 5, ["6.1"], 2, "gen", function () {
  var pool = [[25, 60], [20, 80], [30, 90], [40, 150], [50, 70], [75, 120], [80, 200], [10, 240], [60, 300], [90, 400], [15, 200], [35, 260], [12, 250], [16, 150], [18, 200], [22, 150], [28, 250], [32, 200], [38, 150], [42, 200], [48, 250], [52, 200], [56, 150], [64, 200], [72, 250], [84, 150], [88, 200], [45, 180], [65, 140], [85, 220], [55, 160], [95, 300]];
  var pr = pick(pool), p = pr[0], W = pr[1], part = W * p / 100;
  var ctxs = [
    { q: part + " students is " + p + "% of the students in a school. How many students are in the school?", unit: "students" },
    { q: "A team scored " + part + " points, which is " + p + "% of the points it needs for a banner. How many points does the team need in total?", unit: "points" },
    { q: "After a morning sale, " + part + " tickets remained unsold, and that is " + p + "% of the tickets printed. How many tickets were printed?", unit: "tickets" }
  ];
  var cx = pick(ctxs);
  var sol = "The part and its percent give the whole when the part is divided by the percent as a decimal: \\[ \\begin{aligned} \\text{whole} &= " + part + " \\div " + fmt(p / 100, 2) + " \\\\ &= " + W + " \\end{aligned} \\] So the whole is <b>" + W + " " + cx.unit + "</b>.";
  return numq(cx.q, W, 0.01, sol, { mode: "find-whole", p: p, part: part });
}, ["The given amount is only the named percent of the whole, so the whole is larger.", "First write the percent as a decimal, then divide the part by that decimal."]);

// 12. L2, 6.2, CR 3: combined percents, discount then HST.
E("u5-discount-then-tax", 5, ["6.2"], 2, "gen", function () {
  var items = ["winter jacket", "bicycle helmet", "pair of snowshoes", "school backpack", "set of curling gloves", "rain coat"];
  var item = pick(items), P = pick([60, 80, 100, 120, 160, 200, 240, 300, 400]), d = pick([10, 20, 25, 30, 40, 50]);
  var sale = P * (1 - d / 100), fin = u5r2(sale * 1.15), tax = u5r2(fin - sale);
  var sol = "Apply the discount first, then add HST of 15% to the sale price: \\[ \\begin{aligned} \\text{sale price} &= " + fmtF(P, 2) + " \\times " + fmt(1 - d / 100, 2) + " = " + fmtF(sale, 2) + " \\\\ \\text{final price} &= " + fmtF(sale, 2) + " \\times 1.15 = " + fmtF(fin, 2) + " \\end{aligned} \\] So the final price is <b>$" + fmtF(fin, 2) + "</b>.";
  return numq("A " + item + " is priced at $" + fmtF(P, 2) + ". It is on sale for " + d + "% off. HST of 15% is then added to the sale price. What is the final price, in dollars?", fin, 0.01, sol, { mode: "disc-tax", p: P, d: d });
}, ["Combined percents act one after the other, and the second percent acts on the new amount.", "First take the discount off the full price to get the sale price."]);

// 13. L2, 6.3: percent of a percent.
E("u5-percent-of-percent", 5, ["6.3"], 1, "gen", function () {
  var A = pick([20, 30, 40, 50, 60, 70, 80, 90]), B = pick([20, 30, 40, 50, 60, 70, 80, 90]);
  var ans = A * B / 100;
  var ctxs = [
    { q: "At a school, " + A + "% of students take the bus. Of the students who take the bus, " + B + "% ride Bus 4. What percent of all students ride Bus 4?", thing: "ride Bus 4" },
    { q: "On a team, " + A + "% of players are in Grade 8. Of those Grade 8 players, " + B + "% play defence. What percent of the whole team are Grade 8 players who play defence?", thing: "are Grade 8 defenders" },
    { q: "In a library, " + A + "% of the books are nonfiction. Of the nonfiction books, " + B + "% are about animals. What percent of all the books are nonfiction books about animals?", thing: "are animal nonfiction" }
  ];
  var cx = pick(ctxs);
  var cands = [
    { t: fmt(A + B, 0) + "%", fb: "That adds the two percents; the second percent acts only on the first group, so the percents are multiplied, not added." },
    { t: fmt(B, 0) + "%", fb: "That is the second percent alone; it describes only the smaller group, not the whole group." },
    { t: fmt(A, 0) + "%", fb: "That is the first percent alone; it does not narrow the group down the second time." },
    { t: fmt(Math.abs(A - B), 0) + "%", fb: "That subtracts the two percents; finding a percent of a percent uses multiplication." }
  ];
  var ds = u5pick3(fmt(ans, 0) + "%", cands);
  var sol = "A percent of a percent multiplies the two decimals: \\[ \\begin{aligned} " + fmt(A / 100, 2) + " \\times " + fmt(B / 100, 2) + " &= " + fmt(ans / 100, 4) + " \\\\ &= " + fmt(ans, 0) + "\\% \\end{aligned} \\] So <b>" + fmt(ans, 0) + "%</b> of the whole group " + cx.thing + ".";
  return mcq(cx.q, { t: fmt(ans, 0) + "%", fb: "Correct: the second percent is taken of the first group, so the decimals multiply." }, ds, sol, { mode: "pct-of-pct", a: A, b: B });
}, ["The second percent acts only on the group the first percent picked out.", "First change both percents to decimals, then multiply them."]);

// 14. L2, 3.9: express a three-term ratio from a context.
E("u5-three-term-ratio", 5, ["3.9"], 1, "gen", function () {
  var ctxs = [
    { n: ["red paint", "yellow paint", "white paint"] }, { n: ["nickels", "dimes", "quarters"] },
    { n: ["apples", "pears", "plums"] }, { n: ["drums", "guitars", "fiddles"] },
    { n: ["junior", "intermediate", "senior"] }, { n: ["sand", "gravel", "cement"] }
  ];
  var cx = pick(ctxs), vals = [3, 4, 5], att = 0;
  do { vals = [ri(2, 11), ri(2, 11), ri(2, 11)]; att++; } while (u5gcd(u5gcd(vals[0], vals[1]), vals[2]) !== 1 && att < 80);
  if (u5gcd(u5gcd(vals[0], vals[1]), vals[2]) !== 1) vals = [2, 3, 5];
  var a = vals[0], b = vals[1], c = vals[2], tot = a + b + c;
  var corr = a + ":" + b + ":" + c;
  var cands = [
    { t: c + ":" + b + ":" + a, fb: "That reverses the order; the terms must follow the order the groups are named." },
    { t: a + ":" + b + ":" + tot, fb: "That puts the total in place of the third group; the third term is the third group count." },
    { t: a + ":" + c + ":" + b, fb: "That swaps the second and third groups; check the order the groups are named." },
    { t: b + ":" + a + ":" + c, fb: "That swaps the first and second groups; check the order the groups are named." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Write the three counts in the order the groups are named: \\[ \\begin{aligned} " + cx.n[0] + " : " + cx.n[1] + " : " + cx.n[2] + " &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] So the three-term ratio is <b>" + corr + "</b>.";
  return mcq("A collection has " + a + " " + cx.n[0] + ", " + b + " " + cx.n[1] + " and " + c + " " + cx.n[2] + ". What is the ratio of " + cx.n[0] + " to " + cx.n[1] + " to " + cx.n[2] + "?", { t: corr, fb: "Correct: all three counts appear once, in the order named." }, ds, sol, { mode: "three-term", a: a, b: b, c: c });
}, ["A three-term ratio carries all three counts, in the exact order the groups are named.", "First list the three counts in order, then join them with colons."]);

// 15. L2, 3.10: part-to-part ratio as a part-to-whole fraction.
E("u5-part-to-whole-fraction", 5, ["3.10"], 1, "gen", function () {
  var ctxs = [
    { a: "red counters", b: "blue counters", first: "red" }, { a: "boys", b: "girls", first: "boys" },
    { a: "wins", b: "losses", first: "wins" }, { a: "fiction books", b: "nonfiction books", first: "fiction" }
  ];
  var cx = pick(ctxs), a = ri(2, 14), b = ri(2, 14), att2 = 0;
  while (a === b && att2 < 60) { b = ri(2, 14); att2++; }
  if (a === b) b = a + 1;
  var tot = a + b;
  var g = u5gcd(a, tot), corr = "\\(" + FR(a / g, tot / g) + "\\)";
  var gb = u5gcd(b, tot);
  var cands = [
    { t: "\\(" + FR(a, b) + "\\)", fb: "That is the part-to-part ratio written as a fraction; a part-to-whole fraction needs the total in the denominator." },
    { t: "\\(" + FR(b / gb, tot / gb) + "\\)", fb: "That is the share of the second group; the question asks for the first group." },
    { t: "\\(" + FR(tot, a) + "\\)", fb: "That flips the fraction; the part belongs in the numerator and the whole in the denominator." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "The whole is the two parts added together, and the fraction uses part over whole: \\[ \\begin{aligned} \\text{whole} &= " + a + " + " + b + " = " + tot + " \\\\ \\text{fraction} &= " + FR(a, tot) + " = " + FR(a / g, tot / g) + " \\end{aligned} \\] So the fraction that are " + cx.first + " is <b>" + corr + "</b>.";
  return mcq("The ratio of " + cx.a + " to " + cx.b + " in a set is " + a + ":" + b + ". What fraction of the whole set is made up of " + cx.a + "? Give the fraction in lowest terms.", { t: corr, fb: "Correct: the first part is over the total of both parts, reduced." }, ds, sol, { mode: "part-whole", a: a, b: b });
}, ["Part-to-whole means the denominator is both parts added together, not the other part.", "First add the two ratio terms to get the whole."]);

// 16. L2, 3.11: express a ratio as a percent.
E("u5-ratio-as-percent", 5, ["3.11"], 1, "gen", function () {
  var ctxs = [
    { a: "wins", b: "losses", first: "wins" }, { a: "red marbles", b: "green marbles", first: "red marbles" },
    { a: "sunny days", b: "cloudy days", first: "sunny days" }, { a: "fiction picks", b: "nonfiction picks", first: "fiction picks" }
  ];
  var cx = pick(ctxs), T = pick([5, 10, 20, 25, 50]), a = ri(1, T - 1);
  if (a * 2 === T) a += 1;
  var b = T - a;
  var pct = a * 100 / T, comp = 100 - pct;
  var c1t = fmt(u5r2(a / b * 100), 1) + "%";
  var c2t = (c1t.indexOf(".") >= 0) ? fmtF(comp, 1) + "%" : fmt(comp, 1) + "%";
  var cands = [
    { t: c1t, fb: "That divides the first part by the second part; a percent of the whole divides the first part by the total." },
    { t: c2t, fb: "That is the percent for the second group; the question asks for the first group." },
    { t: fmt(a, 0) + "%", fb: "That uses the count itself as a percent; the count must be compared with the total first." },
    { t: fmt(pct / 10, 2) + "%", fb: "That is ten times too small; the fraction of the whole is multiplied by 100 to get a percent." }
  ];
  var ds = u5pick3(fmt(pct, 1) + "%", cands);
  var sol = "The percent is the first part over the whole, times 100: \\[ \\begin{aligned} \\text{whole} &= " + a + " + " + b + " = " + T + " \\\\ \\text{percent} &= " + FR(a, T) + " \\times 100 = " + fmt(pct, 1) + "\\% \\end{aligned} \\] So " + cx.first.trim() + " make up <b>" + fmt(pct, 1) + "%</b> of the whole.";
  return mcq("The ratio of " + cx.a + " to " + cx.b + " is " + a + ":" + b + ". What percent of the whole is made up of " + cx.a + "?", { t: fmt(pct, 1) + "%", fb: "Correct: the first part is divided by the total and multiplied by 100." }, ds, sol, { mode: "ratio-pct", a: a, b: b });
}, ["A ratio term becomes a percent only after it is compared with the whole, not with the other term.", "First add the terms to get the whole, then divide the first term by the whole."]);

// 17. L2, 3.13, var: explain the meaning of a/b in a ratio context.
E("u5-meaning-of-ratio-ab", 5, ["3.13"], 1, "var", varset([
  function () {
    var sol = "In ratio form, the two numbers compare two separate amounts: \\[ \\begin{aligned} " + FR(2, 3) + " &\\text{ means } 2 \\text{ to } 3 \\end{aligned} \\] So it means <b>for every 2 cups of syrup, there are 3 cups of water</b>.";
    return mcq("In a juice mix, the ratio of syrup to water is written as \\(" + FR(2, 3) + "\\). What does this ratio mean?", { t: "For every 2 cups of syrup, there are 3 cups of water.", fb: "Correct: the numerator and denominator are the two amounts being compared, in order." }, [
      { t: "Syrup makes up 2 of the 3 cups in the whole mix.", fb: "That reads the fraction as part to whole; here the two numbers compare syrup with water directly." },
      { t: "For every 3 cups of syrup, there are 2 cups of water.", fb: "That reverses the two amounts; syrup is named first, so its amount comes first." },
      { t: "The whole mix has 3 cups in total.", fb: "The 3 is the amount of water in the comparison, not the size of the whole mix." }
    ], sol, { mode: "meaning-23" });
  },
  function () {
    var sol = "The fraction compares the first group with the second group: \\[ \\begin{aligned} " + FR(4, 5) + " &\\text{ means } 4 \\text{ to } 5 \\end{aligned} \\] So it means <b>for every 4 boys at practice, there are 5 girls at practice</b>.";
    return mcq("At a practice, the ratio of boys to girls is written as \\(" + FR(4, 5) + "\\). What does this ratio mean?", { t: "For every 4 boys at practice, there are 5 girls at practice.", fb: "Correct: the two numbers are the sizes of the two groups, in the order named." }, [
      { t: "Boys make up 4 of the 5 students at practice.", fb: "That reads the fraction as part to whole; here the numbers compare the two groups with each other." },
      { t: "For every 5 boys at practice, there are 4 girls at practice.", fb: "That reverses the groups; boys are named first, so their number comes first." },
      { t: "There are 5 students at practice in total.", fb: "The 5 is the number of girls in the comparison group, not the total at practice." }
    ], sol, { mode: "meaning-45" });
  },
  function () {
    var sol = "A ratio fraction keeps both amounts and the order they are named in: \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ means } 5 \\text{ to } 2 \\end{aligned} \\] So it means <b>for every 5 cups of flour, there are 2 cups of sugar</b>.";
    return mcq("In a recipe, the ratio of flour to sugar is written as \\(" + FR(5, 2) + "\\). What does this ratio mean?", { t: "For every 5 cups of flour, there are 2 cups of sugar.", fb: "Correct: flour is compared with sugar, using the two amounts in order." }, [
      { t: "Flour makes up 5 of the 2 cups in the recipe.", fb: "A part cannot be larger than its whole that way; the numbers here compare two ingredients with each other." },
      { t: "For every 2 cups of flour, there are 5 cups of sugar.", fb: "That reverses the ingredients; flour is named first in the ratio." },
      { t: "The recipe uses 2 cups in total.", fb: "The 2 is the amount of sugar in the comparison, not the total amount in the recipe." }
    ], sol, { mode: "meaning-52" });
  },
  function () {
    var sol = "Each number in the ratio belongs to one of the two colours being compared: \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ means } 3 \\text{ to } 4 \\end{aligned} \\] So it means <b>for every 3 red counters, there are 4 blue counters</b>.";
    return mcq("In a bin, the ratio of red counters to blue counters is written as \\(" + FR(3, 4) + "\\). What does this ratio mean?", { t: "For every 3 red counters, there are 4 blue counters.", fb: "Correct: the ratio compares the red count with the blue count, in that order." }, [
      { t: "Red counters make up 3 of the 4 counters in the bin.", fb: "That reads the fraction as part to whole; the 4 here is the blue count, not the total." },
      { t: "For every 4 red counters, there are 3 blue counters.", fb: "That reverses the colours; red is named first, so its count comes first." },
      { t: "There are 4 counters in the bin in total.", fb: "The 4 is the blue count in the comparison, not the total number of counters." }
    ], sol, { mode: "meaning-34" });
  },
  function () {
    var sol = "The ratio links the two distances that go with one full turn: \\[ \\begin{aligned} " + FR(7, 5) + " &\\text{ means } 7 \\text{ to } 5 \\end{aligned} \\] So it means <b>for every 7 m the front gear wheel turns in distance, the rear wheel turns 5 m in the same comparison</b>.";
    return mcq("A gear chart writes the ratio of front wheel distance to rear wheel distance as \\(" + FR(7, 5) + "\\). What does this ratio mean?", { t: "For every 7 m of front wheel distance, there are 5 m of rear wheel distance.", fb: "Correct: the two numbers compare the two distances directly, in the order named." }, [
      { t: "The front wheel distance is 7 of the 5 m travelled in total.", fb: "That reads the fraction as part to whole; the 5 is the second distance, not a total." },
      { t: "For every 5 m of front wheel distance, there are 7 m of rear wheel distance.", fb: "That reverses the two wheels; the front wheel is named first." },
      { t: "The two wheels travel 5 m in total.", fb: "The 5 belongs to the rear wheel distance in the comparison, not to a total." }
    ], sol, { mode: "meaning-75" });
  }
]), ["In a ratio, a fraction compares two amounts with each other, not a part with a whole.", "First name which amount the top number belongs to and which amount the bottom number belongs to."]);

// 18. L2, 3.15, var: provide a context where a/b represents a ratio.
E("u5-context-for-ratio-ab", 5, ["3.15"], 1, "var", varset([
  function () {
    var sol = "A ratio compares two separate amounts of the same kind: \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ as a ratio means } 3 \\text{ to } 4 \\end{aligned} \\] So the ratio context is <b>a bin with 3 red pens for every 4 blue pens</b>.";
    return mcq("In which context does \\(" + FR(3, 4) + "\\) represent a ratio?", { t: "A bin holds 3 red pens for every 4 blue pens.", fb: "Correct: two separate groups, red pens and blue pens, are compared with each other." }, [
      { t: "Three of the 4 slices of one pizza have cheese.", fb: "That is a part of one whole pizza, a part-to-whole fraction, not a comparison of two groups." },
      { t: "A class shares 3 pizzas equally among 4 students.", fb: "That is a division sharing situation, not a comparison of two groups." },
      { t: "A car travels 3 km in 4 minutes on a road into town.", fb: "That compares two different units, distance and time, so it is a rate situation." }
    ], sol, { mode: "ctx-ratio-34" });
  },
  function () {
    var sol = "The two numbers must name two groups being compared: \\[ \\begin{aligned} " + FR(5, 3) + " &\\text{ as a ratio means } 5 \\text{ to } 3 \\end{aligned} \\] So the ratio context is <b>a shelf with 5 novels for every 3 comic books</b>.";
    return mcq("In which context does \\(" + FR(5, 3) + "\\) represent a ratio?", { t: "A shelf holds 5 novels for every 3 comic books.", fb: "Correct: novels and comic books are two separate groups being compared." }, [
      { t: "Five of the 3 pages assigned were read last night.", fb: "A part cannot be 5 of 3 pages this way; the numbers do not compare two groups here." },
      { t: "A group splits 5 granola bars among 3 friends.", fb: "That is a sharing division, not a comparison of two groups." },
      { t: "A hose fills 5 L in 3 minutes in the garden.", fb: "That compares litres with minutes, two different units, so it is a rate situation." }
    ], sol, { mode: "ctx-ratio-53" });
  },
  function () {
    var sol = "Wins and losses are two separate results being compared: \\[ \\begin{aligned} " + FR(7, 2) + " &\\text{ as a ratio means } 7 \\text{ to } 2 \\end{aligned} \\] So the ratio context is <b>a team with 7 wins for every 2 losses</b>.";
    return mcq("In which context does \\(" + FR(7, 2) + "\\) represent a ratio?", { t: "A team has 7 wins for every 2 losses this season.", fb: "Correct: wins and losses are two separate counts compared with each other." }, [
      { t: "Seven of the 2 periods in a game were scoreless.", fb: "A part cannot be 7 of 2 periods this way; the numbers do not compare two groups here." },
      { t: "Seven players share 2 water bottles at practice.", fb: "That is a sharing situation, not a comparison of two groups." },
      { t: "A Zamboni covers 7 m in 2 seconds on the ice.", fb: "That compares metres with seconds, two different units, so it is a rate situation." }
    ], sol, { mode: "ctx-ratio-72" });
  },
  function () {
    var sol = "Two plant types in the same garden are compared directly: \\[ \\begin{aligned} " + FR(2, 5) + " &\\text{ as a ratio means } 2 \\text{ to } 5 \\end{aligned} \\] So the ratio context is <b>a garden with 2 rose bushes for every 5 tulip patches</b>.";
    return mcq("In which context does \\(" + FR(2, 5) + "\\) represent a ratio?", { t: "A garden has 2 rose bushes for every 5 tulip patches.", fb: "Correct: two separate groups of plants are compared with each other." }, [
      { t: "Two of the 5 rows in the garden are planted with roses.", fb: "That is a part of one whole garden, a part-to-whole fraction." },
      { t: "Two gardeners share 5 watering cans between them.", fb: "That is a sharing situation, not a comparison of two groups." },
      { t: "Rain falls 2 cm in 5 hours during a storm overnight.", fb: "That compares centimetres with hours, two different units, so it is a rate situation." }
    ], sol, { mode: "ctx-ratio-25" });
  },
  function () {
    var sol = "Two song types in the same playlist are compared with each other: \\[ \\begin{aligned} " + FR(4, 9) + " &\\text{ as a ratio means } 4 \\text{ to } 9 \\end{aligned} \\] So the ratio context is <b>a playlist with 4 rock songs for every 9 pop songs</b>.";
    return mcq("In which context does \\(" + FR(4, 9) + "\\) represent a ratio?", { t: "A playlist has 4 rock songs for every 9 pop songs.", fb: "Correct: rock songs and pop songs are two separate groups being compared." }, [
      { t: "Four of the 9 songs on an album are rock songs.", fb: "That is a part of one whole album, a part-to-whole fraction." },
      { t: "Four singers share 9 microphones on the stage.", fb: "That is a sharing situation, not a comparison of two groups." },
      { t: "A speaker plays 4 songs in 9 minutes at the school dance.", fb: "That compares songs with minutes, two different units, so it is a rate situation." }
    ], sol, { mode: "ctx-ratio-49" });
  }
]), ["A ratio context compares two separate amounts; a part of one whole and a comparison of different units are different ideas.", "First check what the two numbers describe: two groups, one whole, or two different units."]);

// 19. L2, 3.12: identify a ratio from a real-life example and record it in simplest form.
E("u5-identify-ratio-simplest", 5, ["3.12"], 1, "gen", function () {
  var ctxs = [
    { s: "A cafeteria tray count finds {A} juice boxes and {B} milk cartons on the lunch line.", a: "juice boxes", b: "milk cartons" },
    { s: "A pet survey counts {A} dogs and {B} cats in one neighbourhood.", a: "dogs", b: "cats" },
    { s: "A parking lot count finds {A} cars and {B} pickup trucks before a game.", a: "cars", b: "pickup trucks" },
    { s: "A class library audit counts {A} picture books and {B} chapter books on one shelf.", a: "picture books", b: "chapter books" },
    { s: "A rink canteen sells {A} hot chocolates and {B} teas during intermission.", a: "hot chocolates", b: "teas" },
    { s: "A trail group counts {A} adults and {B} youth on a Saturday hike.", a: "adults", b: "youth" }
  ];
  var cx = pick(ctxs);
  var basePairs = [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 7], [2, 5], [4, 7], [5, 3], [7, 4], [3, 2], [5, 4]];
  var bp = pick(basePairs), m = ri(2, 6), A = bp[0] * m, B = bp[1] * m;
  var corr = bp[0] + ":" + bp[1];
  var cands = [
    { t: A + ":" + B, fb: "That is the ratio with the raw counts; the question asks for simplest form, so divide both terms by " + m + "." },
    { t: bp[1] + ":" + bp[0], fb: "That reverses the two groups; the order must stay as named in the example." },
    { t: bp[0] + ":" + (bp[0] + bp[1]), fb: "That compares the first group with the total; a ratio here compares the two groups with each other." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Record the counts as a ratio, then divide both terms by their common factor: \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + A + " : " + B + " \\\\ &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] So the ratio in simplest form is <b>" + corr + "</b>.";
  return mcq(cx.s.replace("{A}", A).replace("{B}", B) + " What is the ratio of " + cx.a + " to " + cx.b + ", in simplest form?", { t: corr, fb: "Correct: the counts keep their order and both terms are divided by the same common factor." }, ds, sol, { mode: "identify-ratio", a: A, b: B });
}, ["Real-life counts become a ratio first, and simplest form divides both terms by the same number.", "First write the ratio with the counted amounts, in the order named."]);

// 20. L2, 6.28, CR 2: solve a ratio problem.
E("u5-ratio-problem-solve", 5, ["6.28"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var pairs = [[2, 3], [3, 5], [2, 5], [3, 4], [4, 7], [5, 3]];
    var pr = pick(pairs), a = pr[0], b = pr[1], s = ri(2, 9), given = a * s, ans = b * s;
    var ctxs = [
      "Paint is mixed in the ratio " + a + ":" + b + " of blue paint to white paint. A batch uses " + given + " L of blue paint. How many litres of white paint does the batch use?",
      "A smoothie recipe uses berries and yogurt in the ratio " + a + ":" + b + ". A large batch uses " + given + " cups of berries. How many cups of yogurt does the large batch use?",
      "Trail mix has peanuts and raisins in the ratio " + a + ":" + b + ". A bag is made with " + given + " g of peanuts. How many grams of raisins are in the bag?"
    ];
    var prompt = pick(ctxs);
    var sol = "Each ratio part stands for the same scale amount: \\[ \\begin{aligned} \\text{scale} &= " + given + " \\div " + a + " = " + s + " \\\\ \\text{second amount} &= " + b + " \\times " + s + " = " + ans + " \\end{aligned} \\] So the second amount is <b>" + ans + "</b>.";
    return numq(prompt, ans, 0.01, sol, { mode: "ratio-scale",shape:"ratio-scale", a: a, b: b });
  }
  var pairs2 = [[3, 2], [5, 3], [4, 3], [7, 5], [3, 5], [5, 2]];
  var pr2 = pick(pairs2), a2 = pr2[0], b2 = pr2[1], s2 = ri(2, 8), tot = (a2 + b2) * s2, ans2 = a2 * s2;
  var ctxs2 = [
    "Two cousins share " + tot + " stickers in the ratio " + a2 + ":" + b2 + ", with the older cousin getting the first share. How many stickers does the older cousin get?",
    "A " + tot + " cm ribbon is cut into two pieces in the ratio " + a2 + ":" + b2 + ". How long is the first piece, in centimetres?",
    "A class fund of $" + tot + " is split between a field trip and supplies in the ratio " + a2 + ":" + b2 + ", with the field trip getting the first share. How many dollars go to the field trip?"
  ];
  var prompt2 = pick(ctxs2);
  var sol2 = "Add the ratio parts to find the value of one part, then take the first share: \\[ \\begin{aligned} \\text{one part} &= " + tot + " \\div " + (a2 + b2) + " = " + s2 + " \\\\ \\text{first share} &= " + a2 + " \\times " + s2 + " = " + ans2 + " \\end{aligned} \\] So the first share is <b>" + ans2 + "</b>.";
  return numq(prompt2, ans2, 0.01, sol2, { mode: "ratio-share",shape:"ratio-share", a: a2, b: b2 });
}, ["Work out the value of one ratio part first; every part in the ratio has that same value.", "First find the scale or the value of one part from the amount you are given."]);

// 21. L2, 3.17: identify and describe a rate from a real-life example.
E("u5-identify-rate-example", 5, ["3.17"], 1, "gen", function () {
  var tmpls = [
    { s: "Maya rode {A} km in {B} h on a coastal trail and paid a $12 trail fee.", A: [12, 60], B: [2, 6], corr: function (A, B) { return A + " km in " + B + " h"; }, rev: function (A, B) { return B + " h in " + A + " km"; }, wrong: "12 dollars for the trail fee", wfb: "The fee is a single amount with no second amount to compare it with, so it is not the rate in this example." },
    { s: "A pump moved {A} L of water in {B} min while a crew of 6 workers watched.", A: [20, 90], B: [2, 9], corr: function (A, B) { return A + " L in " + B + " min"; }, rev: function (A, B) { return B + " min in " + A + " L"; }, wrong: "6 workers on the crew", wfb: "The crew size is a single count with no comparison built in, so it is not the rate in this example." },
    { s: "Jonah earned ${A} for {B} h of yard work and bought a $9 snack afterward.", A: [30, 120], B: [2, 8], corr: function (A, B) { return "$" + A + " in " + B + " h"; }, rev: function (A, B) { return B + " h for $" + A; }, wrong: "$9 for the snack", wfb: "The snack price is a single amount, not a comparison of two amounts, so it is not the rate here." },
    { s: "A printer produced {A} pages in {B} min using 2 ink cartridges.", A: [30, 150], B: [2, 10], corr: function (A, B) { return A + " pages in " + B + " min"; }, rev: function (A, B) { return B + " min in " + A + " pages"; }, wrong: "2 ink cartridges", wfb: "The cartridge count is a single count, not a comparison of two amounts, so it is not the rate here." }
  ];
  var t = pick(tmpls), A = ri(t.A[0], t.A[1]), B = ri(t.B[0], t.B[1]);
  var corr = t.corr(A, B);
  var cands = [
    { t: t.rev(A, B), fb: "That reverses the comparison; the amount earned, moved or produced is described over the time it took." },
    { t: t.wrong, fb: t.wfb },
    { t: A + " to " + B + " as a ratio of the same kind", fb: "The two amounts here have different units, so together they form a rate, not a same-kind ratio." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "A rate is the pair of amounts with different units that go together in the example: \\[ \\begin{aligned} \\text{rate} &= \\text{two amounts measured in different units} \\end{aligned} \\] So the rate described is <b>" + corr + "</b>.";
  return mcq(t.s.replace("{A}", A).replace("{B}", B) + " Which pair of amounts gives the rate in this example?", { t: corr, fb: "Correct: those two amounts, with different units, are the ones compared in the example." }, ds, sol, { mode: "identify-rate", a: A, b: B });
}, ["A rate in an example is a pair of amounts with different units that belong together.", "First look for two amounts measured in different units that describe the same activity."]);

// 22. L2, 3.14, var: provide a context where a/b represents a rate.
E("u5-context-for-rate-ab", 5, ["3.14"], 1, "var", varset([
  function () {
    var sol = "A rate compares amounts in two different units: \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ as a rate links } 5 \\text{ cm with } 2 \\text{ weeks} \\end{aligned} \\] So the rate context is <b>a plant that grows 5 cm in 2 weeks</b>.";
    return mcq("In which context does \\(" + FR(5, 2) + "\\) represent a rate?", { t: "A plant grows 5 cm in 2 weeks.", fb: "Correct: centimetres and weeks are different units, so the comparison is a rate." }, [
      { t: "A shelf holds 5 board games for every 2 card games.", fb: "Both amounts count games, the same kind, so that comparison is a ratio." },
      { t: "Five of the 2 loaves baked were sold at noon.", fb: "A part cannot be 5 of 2 loaves this way; the numbers do not form a rate here." },
      { t: "Five friends share 2 pizzas at a party.", fb: "That is a sharing situation between people and pizzas at one moment, not a measured rate over an interval." }
    ], sol, { mode: "ctx-rate-52" });
  },
  function () {
    var sol = "Distance compared with time is the classic rate pairing: \\[ \\begin{aligned} " + FR(90, 2) + " &\\text{ as a rate links } 90 \\text{ km with } 2 \\text{ h} \\end{aligned} \\] So the rate context is <b>a bus that travels 90 km in 2 h</b>.";
    return mcq("In which context does \\(" + FR(90, 2) + "\\) represent a rate?", { t: "A bus travels 90 km in 2 h.", fb: "Correct: kilometres and hours are different units, so the comparison is a rate." }, [
      { t: "A lot holds 90 cars for every 2 trucks.", fb: "Both amounts count vehicles, the same kind, so that comparison is a ratio." },
      { t: "Ninety of the 2 ferries were on time today.", fb: "A part cannot be 90 of 2 ferries this way; the numbers do not form a rate here." },
      { t: "Ninety students share 2 gyms for an assembly.", fb: "That is a sharing situation at one moment, not a measured rate over an interval." }
    ], sol, { mode: "ctx-rate-902" });
  },
  function () {
    var sol = "Money earned compared with time worked forms a rate: \\[ \\begin{aligned} " + FR(36, 3) + " &\\text{ as a rate links } 36 \\text{ dollars with } 3 \\text{ h} \\end{aligned} \\] So the rate context is <b>a worker who earns $36 in 3 h</b>.";
    return mcq("In which context does \\(" + FR(36, 3) + "\\) represent a rate?", { t: "A worker earns $36 in 3 h of work.", fb: "Correct: dollars and hours are different units, so the comparison is a rate." }, [
      { t: "A shelf holds 36 novels for every 3 biographies.", fb: "Both amounts count books, the same kind, so that comparison is a ratio." },
      { t: "Thirty-six of the 3 shifts at a shop are day shifts.", fb: "A part cannot be 36 of 3 shifts this way; the numbers do not form a rate here." },
      { t: "Thirty-six campers share 3 tents on a trip.", fb: "That is a sharing situation at one moment, not a measured rate over an interval." }
    ], sol, { mode: "ctx-rate-363" });
  },
  function () {
    var sol = "Volume compared with time forms a rate for flowing water: \\[ \\begin{aligned} " + FR(48, 4) + " &\\text{ as a rate links } 48 \\text{ L with } 4 \\text{ min} \\end{aligned} \\] So the rate context is <b>a hose that delivers 48 L in 4 min</b>.";
    return mcq("In which context does \\(" + FR(48, 4) + "\\) represent a rate?", { t: "A hose delivers 48 L of water in 4 min.", fb: "Correct: litres and minutes are different units, so the comparison is a rate." }, [
      { t: "A tank farm holds 48 large tanks for every 4 small tanks.", fb: "Both amounts count tanks, the same kind, so that comparison is a ratio." },
      { t: "Forty-eight of the 4 valves on a pipe are open.", fb: "A part cannot be 48 of 4 valves this way; the numbers do not form a rate here." },
      { t: "Forty-eight swimmers share 4 lanes at a pool.", fb: "That is a sharing situation at one moment, not a measured rate over an interval." }
    ], sol, { mode: "ctx-rate-484" });
  },
  function () {
    var sol = "Pages compared with time forms a rate for reading speed: \\[ \\begin{aligned} " + FR(15, 5) + " &\\text{ as a rate links } 15 \\text{ pages with } 5 \\text{ min} \\end{aligned} \\] So the rate context is <b>a student who reads 15 pages in 5 min</b>.";
    return mcq("In which context does \\(" + FR(15, 5) + "\\) represent a rate?", { t: "A student reads 15 pages in 5 min.", fb: "Correct: pages and minutes are different units, so the comparison is a rate." }, [
      { t: "A display holds 15 hardcover books for every 5 paperback books.", fb: "Both amounts count books, the same kind, so that comparison is a ratio." },
      { t: "Fifteen of the 5 chapters assigned were finished.", fb: "A part cannot be 15 of 5 chapters this way; the numbers do not form a rate here." },
      { t: "Fifteen readers share 5 copies of a novel.", fb: "That is a sharing situation at one moment, not a measured rate over an interval." }
    ], sol, { mode: "ctx-rate-155" });
  }
]), ["A rate context pairs two different units; a ratio context pairs amounts of the same kind.", "First check the units on the two numbers: different units points to a rate."]);

// 23. L2, 3.18, var: explain why a rate cannot be represented as a percent.
E("u5-why-rate-not-percent", 5, ["3.18"], 1, "var", varset([
  function () {
    var sol = "A percent compares a part with a whole measured the same way, while a rate keeps two different units: \\[ \\begin{aligned} 60 \\text{ km/h} &\\text{ compares km with h} \\end{aligned} \\] So the reason is that <b>a rate compares two different units, and a percent compares a part with a whole of the same kind</b>.";
    return mcq("A speed is recorded as 60 km/h. Why can this rate not be written as a percent?", { t: "It compares two different units, kilometres and hours, while a percent compares a part with a whole of the same kind.", fb: "Correct: the two quantities have different units, so there is no single whole to take a percent of." }, [
      { t: "The number 60 is too large to be a percent, because a percent can never go above the number 100 in any situation.", fb: "Percents can be any size, including over 100%; the size of the number is not the issue." },
      { t: "A percent must always be written as a fraction first, before it can be used, and a rate is never written that way.", fb: "Writing form is not the issue; percents and rates compare different kinds of quantities." },
      { t: "Speeds are measured with instruments such as speedometers, and percents are not measured with any instrument at all.", fb: "How a value is measured does not decide its type; the units being compared decide it." }
    ], sol, { mode: "why-speed" });
  },
  function () {
    var sol = "Litres and kilometres are different measures, even though 100 appears in the rate: \\[ \\begin{aligned} 8 \\text{ L}/100 \\text{ km} &\\text{ compares L with km} \\end{aligned} \\] So it is not 8%, because <b>the 100 in the rate counts kilometres, not a whole measured in litres</b>.";
    return mcq("A car uses fuel at 8 L/100 km. Why is this rate not the same as 8%?", { t: "The rate compares litres with kilometres, two different units, while a percent compares a part with a whole of the same kind.", fb: "Correct: the 100 belongs to the kilometres, so the rate is not a part out of 100 of one whole." }, [
      { t: "Fuel use is always larger than 8% in real cars that drive on highways, so a small rate like this cannot be read as a percent.", fb: "The size of real fuel use values is not the point; the units being compared decide the type." },
      { t: "A percent can never contain the number 100 in it, and this rate has 100 right in the middle of it, so it cannot be one.", fb: "Percents are built on 100; the issue is what the 100 measures in this rate." },
      { t: "Rates written with a slash can always be renamed as percents, whatever the two quantities in the rate happen to be.", fb: "A slash alone does not make a percent; the two sides must measure the same kind of whole." }
    ], sol, { mode: "why-fuel" });
  },
  function () {
    var sol = "Dollars and hours measure different things, so no single whole exists for a percent: \\[ \\begin{aligned} 15 \\text{ dollars/h} &\\text{ compares dollars with hours} \\end{aligned} \\] So the reason is that <b>a percent needs a part and a whole in the same unit, and this rate has two different units</b>.";
    return mcq("A wage is recorded as $15/h. Why can this rate not be written as a percent?", { t: "It compares dollars with hours, two different units, while a percent compares a part with a whole measured the same way.", fb: "Correct: pay and time are different measures, so the wage is a rate, not a share of one whole." }, [
      { t: "Wages are paid in money, and percents cannot involve money at all, so an amount paid for work can never be a percent.", fb: "Percents often involve money, such as tax on a price; the unit pairing is the issue here." },
      { t: "The value 15 is a whole number, and percents must always be decimals with a decimal point in them to be percents.", fb: "Percents can be whole numbers; the form of the number is not the issue." },
      { t: "An hourly wage stays the same every week, and percents must change from week to week to count as percents at all.", fb: "Whether a value changes has nothing to do with whether it is a percent." }
    ], sol, { mode: "why-wage" });
  },
  function () {
    var sol = "Beats and minutes are different units, so the count per minute is a rate: \\[ \\begin{aligned} 72 \\text{ beats/min} &\\text{ compares beats with minutes} \\end{aligned} \\] So the reason is that <b>a rate links two different units, and a percent is a share of one whole in a single unit</b>.";
    return mcq("A resting heart rate is 72 beats/min. Why can this rate not be written as a percent?", { t: "It compares beats with minutes, two different units, while a percent is a part out of 100 of one whole.", fb: "Correct: there is no single whole measured in beats that the rate is a share of." }, [
      { t: "Heart rates are about health, and percents are only for school subjects like mathematics.", fb: "Percents are used in health contexts too; the units being compared decide the type." },
      { t: "The number 72 has no decimal part, and percents always need a decimal part after the whole number to be percents.", fb: "Percents can be whole numbers; the form of the number is not the issue." },
      { t: "A percent must describe something that lasts exactly one minute at a time, never anything that is counted per minute.", fb: "Percents have no time requirement; the issue is the two different units in the rate." }
    ], sol, { mode: "why-heart" });
  },
  function () {
    var sol = "A price per kilogram links money with mass, two different measures: \\[ \\begin{aligned} 4 \\text{ dollars/kg} &\\text{ compares dollars with kilograms} \\end{aligned} \\] So the reason is that <b>the rate compares two different units, and a percent compares a part with a whole of the same kind</b>.";
    return mcq("Cheese is priced at $4/kg. Why can this rate not be written as a percent?", { t: "It compares dollars with kilograms, two different units, while a percent compares a part with a whole of the same kind.", fb: "Correct: money and mass are different measures, so the price is a rate, not a share of a whole." }, [
      { t: "Prices per kilogram are always less than 100, and percents are always numbers that are bigger than that in shops.", fb: "Percents can be under 100, equal to 100, or over 100; size is not the issue." },
      { t: "A percent cannot be used in a grocery store for any price, because percents belong only in mathematics classrooms.", fb: "Percents are used in stores for discounts and tax; the unit pairing is the issue here." },
      { t: "The rate uses a slash symbol between its two numbers, and percents never use any symbols in the way they are written.", fb: "Percents use the % symbol; the symbol used is not what decides the type." }
    ], sol, { mode: "why-cheese" });
  }
]), ["Compare what each idea links: a percent links a part to a whole of the same kind, a rate links two different units.", "First list the two units in the rate, then ask whether a percent could compare those same two things."]);

// 24. L2, 6.29, CR 2: solve a rate problem.
E("u5-rate-problem-solve", 5, ["6.29"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var u = ri(12, 28), h1 = ri(3, 9), h2 = ri(10, 20); if (h2 === h1) h2 += 3;
    var earned = u * h1, ans = u * h2;
    var sol = "Find the unit rate first, then use it for the new time: \\[ \\begin{aligned} \\text{unit rate} &= " + earned + " \\div " + h1 + " = " + u + " \\text{ dollars per hour} \\\\ \\text{new earnings} &= " + u + " \\times " + h2 + " = " + ans + " \\end{aligned} \\] So the earnings are <b>$" + ans + "</b>.";
    return numq("Sam earned $" + earned + " for " + h1 + " h of work at a steady rate. At the same rate, how much will Sam earn for " + h2 + " h of work, in dollars?", ans, 0.01, sol, { mode: "rate-earn",shape:"amount from rate", u: u });
  }
  if (mode === 1) {
    var sp = pick([40, 50, 60, 70, 80, 90, 100]), t1 = ri(2, 5), D = sp * ri(3, 7), ansT = D / sp;
    var dist1 = sp * t1;
    var sol2 = "The speed is the unit rate, and time is distance divided by that rate: \\[ \\begin{aligned} \\text{time} &= " + D + " \\div " + sp + " = " + ansT + " \\text{ h} \\end{aligned} \\] So the trip takes <b>" + ansT + " h</b>.";
    return numq("A bus travels at a steady speed. It covers " + dist1 + " km in " + t1 + " h. At the same speed, how many hours will it take to travel " + D + " km?", ansT, 0.01, sol2, { mode: "rate-speed",shape:"time from rate", sp: sp });
  }
  var u3 = ri(3, 12), m1 = ri(2, 8), m2 = ri(9, 20), vol = u3 * m1, ans3 = u3 * m2;
  var sol3 = "Find the flow per minute first, then multiply by the new time: \\[ \\begin{aligned} \\text{unit rate} &= " + vol + " \\div " + m1 + " = " + u3 + " \\text{ L per min} \\\\ \\text{new volume} &= " + u3 + " \\times " + m2 + " = " + ans3 + " \\end{aligned} \\] So the volume is <b>" + ans3 + " L</b>.";
  return numq("A hose delivers " + vol + " L of water in " + m1 + " min at a steady rate. At the same rate, how many litres will it deliver in " + m2 + " min?", ans3, 0.01, sol3, { mode: "rate-flow",shape:"amount from rate", u: u3 });
}, ["Every rate problem starts from the unit rate: the amount for one unit of the second quantity.", "First divide to get the amount per single hour, kilometre or minute in the problem."]);

// 25. L3, 6.1, CR 3: percent increase or decrease.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.1 names solving a given problem involving percents; percent change is the taught two-step form, the change compared with the starting amount. Indicator-wording ceiling.
// LEVELBASIS: u5-percent-change=find a percent increase or decrease as change over the original amount (6.1)
E("u5-percent-change", 5, ["6.1"], 2, "gen", function () {
  var inc = Math.random() < 0.5;
  var c = inc ? pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100]) : pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80]);
  var O = pick([40, 60, 80, 100, 120, 160, 200, 240, 300, 400, 500]);
  var N = O * (inc ? 1 + c / 100 : 1 - c / 100);
  var ctxs = inc ? [
    "School enrolment rose from " + O + " students one year to " + fmt(N, 0) + " students the next year. What is the percent increase in enrolment?",
    "A player's scoring total rose from " + O + " points last season to " + fmt(N, 0) + " points this season. What is the percent increase in the scoring total?",
    "A town trail network grew from " + O + " km of trails to " + fmt(N, 0) + " km of trails. What is the percent increase in trail length?"
  ] : [
    "A jacket price dropped from $" + O + " to $" + fmt(N, 0) + ". What is the percent decrease in the price?",
    "A pond water level count fell from " + O + " cm of depth in spring to " + fmt(N, 0) + " cm in late summer. What is the percent decrease in depth?",
    "A team bus fuel use fell from " + O + " L on one trip to " + fmt(N, 0) + " L on the same trip a year later. What is the percent decrease in fuel use?"
  ];
  var prompt = pick(ctxs), diff = Math.abs(N - O);
  var sol = "Percent change compares the change with the starting amount: \\[ \\begin{aligned} \\text{change} &= " + fmt(diff, 0) + " \\\\ \\text{percent change} &= " + FR(fmt(diff, 0), O) + " \\times 100 = " + c + "\\% \\end{aligned} \\] So the percent " + (inc ? "increase" : "decrease") + " is <b>" + c + "%</b>.";
  return numq(prompt + " Give the percent as a number.", c, 0.01, sol, { mode: inc ? "pct-inc" : "pct-dec", c: c, o: O });
}, ["Percent change always uses the starting amount as the whole, not the ending amount.", "First find the size of the change, then divide it by the starting amount."]);

// 26. L3, 6.2: successive percents, choose the final price.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.2 names combined percents outright; each deal applies two taught multipliers in sequence, each to the amount the step before left. Indicator-wording ceiling.
// LEVELBASIS: u5-successive-percents=apply two percents in sequence, each to the running amount (6.2)
E("u5-successive-percents", 5, ["6.2"], 2, "gen", function () {
  if (Math.random() < 0.5) {
    var P = pick([100, 150, 200, 300, 350, 400]), d1 = pick([10, 20, 25, 30]), d2 = pick([10, 20, 25].filter(function (x) { return x !== d1; }));
    var fin = u5r2(P * (1 - d1 / 100) * (1 - d2 / 100));
    var cands = [
      { t: "$" + fmtF(u5r2(P * (1 - (d1 + d2) / 100)), 2), fb: "That adds the two discounts into one; the second discount acts on the already reduced price, not the full price." },
      { t: "$" + fmtF(u5r2(P * (1 - d1 / 100)), 2), fb: "That applies only the first discount; the second discount still has to come off that price." },
      { t: "$" + fmtF(u5r2(P * (1 - d2 / 100)), 2), fb: "That applies only the second discount; the first discount comes off before it." }
    ];
    var ds = u5pick3("$" + fmtF(fin, 2), cands);
    var mid = u5r2(P * (1 - d1 / 100));
    var sol = "Each discount acts on the price left by the step before it: \\[ \\begin{aligned} \\text{after first discount} &= " + fmtF(P, 2) + " \\times " + fmt(1 - d1 / 100, 2) + " = " + fmtF(mid, 2) + " \\\\ \\text{final price} &= " + fmtF(mid, 2) + " \\times " + fmt(1 - d2 / 100, 2) + " = " + fmtF(fin, 2) + " \\end{aligned} \\] So the final price is <b>$" + fmtF(fin, 2) + "</b>.";
    return mcq("A bike is priced at $" + fmtF(P, 2) + ". It is first discounted by " + d1 + "%, and then the sale price is discounted by another " + d2 + "% at checkout. What is the final price?", { t: "$" + fmtF(fin, 2), fb: "Correct: the second discount is taken off the reduced price, step by step." }, ds, sol, { mode: "two-discounts",shape:"two-discounts", p: P, d1: d1, d2: d2 });
  }
  var P2 = pick([100, 150, 200, 250, 300, 400]), r = pick([10, 15, 20, 25, 30]);
  var fin2 = u5r2(P2 * (1 - r / 100) * (1 + r / 100));
  var cands2 = [
    { t: "$" + fmtF(P2, 2), fb: "Equal percents do not cancel here; the tax is charged on the smaller sale price, so the result is under the full price." },
    { t: "$" + fmtF(u5r2(P2 * (1 - r / 100)), 2), fb: "That is the sale price only; the tax still has to be added to it." },
    { t: "$" + fmtF(u5r2(P2 * (1 + r / 100)), 2), fb: "That taxes the full price and skips the discount; the discount comes first." }
  ];
  var ds2 = u5pick3("$" + fmtF(fin2, 2), cands2);
  var mid2 = u5r2(P2 * (1 - r / 100));
  var sol2 = "The tax percent acts on the sale price, which is smaller than the full price: \\[ \\begin{aligned} \\text{sale price} &= " + fmtF(P2, 2) + " \\times " + fmt(1 - r / 100, 2) + " = " + fmtF(mid2, 2) + " \\\\ \\text{final price} &= " + fmtF(mid2, 2) + " \\times " + fmt(1 + r / 100, 2) + " = " + fmtF(fin2, 2) + " \\end{aligned} \\] So the final price is <b>$" + fmtF(fin2, 2) + "</b>, not the full price.";
  return mcq("A coat is priced at $" + fmtF(P2, 2) + ". It is discounted by " + r + "%, and then tax of " + r + "% is added to the sale price. What is the final price?", { t: "$" + fmtF(fin2, 2), fb: "Correct: the tax is added to the reduced price, so it adds less than the discount took off." }, ds2, sol2, { mode: "discount-tax-equal",shape:"discount-tax-equal", p: P2, r: r });
}, ["Successive percents never act on the same starting amount; each one acts on the amount left by the step before.", "First work out the amount after the first percent change, and use that as the new starting amount."]);

// 27. L3, 6.3, CR 2: percent of a percent applied to a quantity.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.3 names solving a problem that involves finding the percent of a percent; the deal narrows the group twice with two taught percent-of-amount steps. Indicator-wording ceiling.
// LEVELBASIS: u5-percent-of-percent-quantity=take a percent of a quantity, then a percent of the result (6.3)
E("u5-percent-of-percent-quantity", 5, ["6.3"], 2, "gen", function () {
  var T = 800, A = 50, B = 40, att = 0;
  do {
    T = pick([200, 400, 500, 600, 800, 1000, 1200, 2000]); A = pick([20, 25, 30, 40, 50, 60, 75, 80, 90]); B = pick([20, 25, 30, 40, 50, 60, 75, 80, 90]); att++;
  } while ((T * A) % 100 !== 0 || ((T * A / 100) * B) % 100 !== 0);
  var mid = T * A / 100, ans = mid * B / 100;
  var ctxs = [
    { q: "A school has " + T + " students. " + A + "% of the students joined a lunch club. Of those club members, " + B + "% signed up for the cooking session. How many students signed up for the cooking session?", unit: "students" },
    { q: "A community library holds " + T + " books. " + A + "% of the books are in the youth section. Of those youth books, " + B + "% are graphic novels. How many graphic novels does the library hold?", unit: "graphic novels" },
    { q: "A tournament drew " + T + " spectators. " + A + "% of the spectators bought a program. Of those buyers, " + B + "% also bought a raffle ticket. How many spectators bought both a program and a raffle ticket?", unit: "spectators" }
  ];
  var cx = pick(ctxs);
  var sol = "Narrow the group down twice, one percent at a time: \\[ \\begin{aligned} \\text{after first percent} &= " + fmt(A / 100, 2) + " \\times " + T + " = " + mid + " \\\\ \\text{final count} &= " + fmt(B / 100, 2) + " \\times " + mid + " = " + ans + " \\end{aligned} \\] So the answer is <b>" + ans + " " + cx.unit + "</b>.";
  return numq(cx.q, ans, 0.01, sol, { mode: "pct-pct-quantity", t: T, a: A, b: B });
}, ["Take the percents one stage at a time; the second percent acts only on the group left by the first.", "First find how many are in the group after the first percent is applied."]);

// 28. L3, 6.28: advanced ratio problem.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.28 names solving a given problem involving ratio; all three modes (difference of parts, equivalent ratio scale, three-way share) run the taught parts method in two steps. Indicator-wording ceiling.
// LEVELBASIS: u5-ratio-problem-advanced=solve a ratio problem by the value of one part or an equivalent ratio scale (6.28)
E("u5-ratio-problem-advanced", 5, ["6.28"], 2, "gen", function () {
  var mode = ri(0, 2);
  if (mode === 0) {
    var trip = pick([[2, 3, 4], [3, 2, 5], [4, 3, 2], [5, 3, 2], [2, 5, 3], [3, 4, 5]]);
    var a = trip[0], b = trip[1], c = trip[2], s = ri(3, 12), tot = (a + b + c) * s, ans = b * s;
    var sol = "Add all three parts to get the value of one part, then take the middle share: \\[ \\begin{aligned} \\text{one part} &= " + tot + " \\div " + (a + b + c) + " = " + s + " \\\\ \\text{middle share} &= " + b + " \\times " + s + " = " + ans + " \\end{aligned} \\] So the middle share is <b>" + ans + "</b>.";
    return numq("Prize tokens are shared among three players in the ratio " + a + ":" + b + ":" + c + ". There are " + tot + " tokens in total. How many tokens does the second player get?", ans, 0.01, sol, { mode: "ratio-three-total",shape:"ratio-three-total", a: a, b: b, c: c });
  }
  if (mode === 1) {
    var pr = pick([[5, 3], [7, 4], [9, 5], [8, 3], [7, 2], [5, 2]]);
    var a2 = pr[0], b2 = pr[1], s2 = ri(2, 9), diff = (a2 - b2) * s2, ans2 = (a2 + b2) * s2;
    var sol2 = "The difference in parts gives the value of one part: \\[ \\begin{aligned} \\text{one part} &= " + diff + " \\div " + (a2 - b2) + " = " + s2 + " \\\\ \\text{total} &= " + (a2 + b2) + " \\times " + s2 + " = " + ans2 + " \\end{aligned} \\] So the total length is <b>" + ans2 + " cm</b>.";
    return numq("A board is cut into two pieces in the ratio " + a2 + ":" + b2 + ". The longer piece is " + diff + " cm longer than the shorter piece. What is the total length of the board, in centimetres?", ans2, 0.01, sol2, { mode: "ratio-difference",shape:"ratio-difference", a: a2, b: b2 });
  }
  var pr3 = pick([[2, 3], [3, 5], [4, 7], [5, 4], [3, 7], [2, 5]]);
  var a3 = pr3[0], b3 = pr3[1], s3 = ri(3, 11), given = a3 * s3, ans3 = b3 * s3;
  var sol3 = "Equivalent ratios keep the same scale on both terms: \\[ \\begin{aligned} \\text{scale} &= " + given + " \\div " + a3 + " = " + s3 + " \\\\ \\text{missing term} &= " + b3 + " \\times " + s3 + " = " + ans3 + " \\end{aligned} \\] So the missing term is <b>" + ans3 + "</b>.";
  return numq("Two mixes follow the same ratio " + a3 + ":" + b3 + " of sand to cement. The second mix uses " + given + " scoops of sand. How many scoops of cement does the second mix use?", ans3, 0.01, sol3, { mode: "ratio-equivalent",shape:"ratio-equivalent", a: a3, b: b3 });
}, ["Translate the extra information, a total, a difference or a known term, into the value of one ratio part.", "First decide which combination of the ratio parts matches the amount given in the problem."]);

// 29. L3, 6.29: compare unit rates, better buy.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 6.29 names solving a given problem involving rates; the better buy is the canonical unit rate comparison, two divisions and a comparison, with each pack's unit price printed in the options to be verified by those divisions. Indicator-wording ceiling.
// LEVELBASIS: u5-better-buy=compare two packs by their unit rates (6.29)
E("u5-better-buy", 5, ["6.29"], 2, "gen", function () {
  var items = [
    { thing: "granola bars", unit: "bar" }, { thing: "juice boxes", unit: "box" }, { thing: "pencils", unit: "pencil" },
    { thing: "muffins", unit: "muffin" }, { thing: "stickers", unit: "sticker" }, { thing: "tennis balls", unit: "ball" }
  ];
  var it = pick(items);
  var c1 = ri(4, 12), c2 = ri(4, 16); if (c2 === c1) c2 += 4;
  var u1 = ri(40, 120), u2 = u1 + pick([-25, -20, -15, -10, 10, 15, 20, 25]); if (u2 < 25) u2 = u1 + 20;
  var p1 = c1 * u1 / 100, p2 = c2 * u2 / 100;
  var aBetter = u1 < u2;
  var corr = aBetter ? "Pack A, at $" + fmtF(u1 / 100, 2) + " for each " + it.unit : "Pack B, at $" + fmtF(u2 / 100, 2) + " for each " + it.unit;
  var other = aBetter ? "Pack B, at $" + fmtF(u2 / 100, 2) + " for each " + it.unit : "Pack A, at $" + fmtF(u1 / 100, 2) + " for each " + it.unit;
  var cands = [
    { t: other, fb: "That pack costs more for each " + it.unit + "; compare the price for one item, not the pack price alone." },
    { t: "Both packs cost the same for each " + it.unit + ".", fb: "The unit prices are different; divide each pack price by its count to see the gap." },
    { t: "The packs cannot be compared, since counts differ.", fb: "Different counts are exactly why unit rates are used; the price for one item can always be compared." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Compare the price for a single item in each pack: \\[ \\begin{aligned} \\text{Pack A} &= " + fmtF(p1, 2) + " \\div " + c1 + " = " + fmtF(u1 / 100, 2) + " \\text{ per " + it.unit + "} \\\\ \\text{Pack B} &= " + fmtF(p2, 2) + " \\div " + c2 + " = " + fmtF(u2 / 100, 2) + " \\text{ per " + it.unit + "} \\end{aligned} \\] The lower unit price wins, so the better buy is <b>" + corr + "</b>.";
  return mcq("Pack A holds " + c1 + " " + it.thing + " and costs $" + fmtF(p1, 2) + ". Pack B holds " + c2 + " " + it.thing + " and costs $" + fmtF(p2, 2) + ". Which pack is the better buy?", { t: corr, fb: "Correct: that pack has the lower price for each single item." }, ds, sol, { mode: "better-buy", c1: c1, c2: c2 });
}, ["Pack prices cannot be compared directly when the packs hold different counts; compare one item at a time.", "First divide each pack price by the number of items in that pack."]);

// 30. L3, 3.5 and 3.7: order values given in percent, fraction and decimal form.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 3.5 and 3.7 name the conversions themselves (express a percent in decimal or fractional form; express a fraction in decimal or percent form); the deal converts three values to decimals and orders them, the taught convert-then-order routine. Indicator-wording ceiling.
// LEVELBASIS: u5-mixed-forms-order=convert a percent, a fraction and a decimal to one form and order them (3.5, 3.7)
E("u5-mixed-forms-order", 5, ["3.5", "3.7"], 2, "gen", function () {
  var vals = [
    { v: 0.1, fr: [1, 10] }, { v: 0.2, fr: [1, 5] }, { v: 0.25, fr: [1, 4] }, { v: 0.4, fr: [2, 5] },
    { v: 0.5, fr: [1, 2] }, { v: 0.6, fr: [3, 5] }, { v: 0.75, fr: [3, 4] }, { v: 0.8, fr: [4, 5] },
    { v: 0.9, fr: [9, 10] }, { v: 1.2, fr: [6, 5] }, { v: 1.25, fr: [5, 4] }, { v: 1.5, fr: [3, 2] },
    { v: 1.75, fr: [7, 4] }, { v: 2.5, fr: [5, 2] }, { v: 0.35, fr: [7, 20] }, { v: 0.65, fr: [13, 20] }
  ];
  var trio = shuffle(vals).slice(0, 3);
  var forms = shuffle(["pct", "frac", "dec"]);
  function disp(item, form) {
    if (form === "pct") return fmt(item.v * 100, 0) + "%";
    if (form === "frac") return "\\(" + FR(item.fr[0], item.fr[1]) + "\\)";
    return fmt(item.v, 2);
  }
  var labelled = trio.map(function (item, i) { return { v: item.v, s: disp(item, forms[i]) }; });
  var sorted = labelled.slice().sort(function (x, y) { return x.v - y.v; });
  function listOf(arr) { return arr.map(function (x) { return x.s; }).join(", "); }
  var corr = listOf(sorted);
  var rev = sorted.slice().reverse();
  var swapA = sorted.slice(); var tmp = swapA[0]; swapA[0] = swapA[1]; swapA[1] = tmp;
  var swapB = sorted.slice(); var tmp2 = swapB[1]; swapB[1] = swapB[2]; swapB[2] = tmp2;
  var cands = [
    { t: listOf(rev), fb: "That lists the values from greatest to least instead of least to greatest." },
    { t: listOf(swapA), fb: "The first two values are swapped; convert all three to decimals and compare again." },
    { t: listOf(swapB), fb: "The last two values are swapped; convert all three to decimals and compare again." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Convert every value to a decimal before ordering: \\[ \\begin{aligned} " + sorted.map(function (x) { return fmt(x.v, 2); }).join(" &< ") + " \\end{aligned} \\] So the order from least to greatest is <b>" + corr + "</b>.";
  return mcq("Which list orders the values from least to greatest? The values are " + listOf(labelled) + ".", { t: corr, fb: "Correct: after conversion to decimals, the values rise steadily in that order." }, ds, sol, { mode: "mixed-order", vals: sorted.map(function (x) { return x.v; }).join(",") });
}, ["Values in different forms cannot be compared until they share one form.", "First convert the percent and the fraction into decimals, then sort all three decimals."]);

// Level 2 depth build, December 4, 2026: one new Level 2 entry for each Unit 5 code that a single Level 1 entry carried (3.1, 3.2, 3.3, 3.4, 3.6, 3.8, 3.9, 3.10, 3.12, 3.13, 3.14, 3.15, 3.16, 3.17, 3.18), under Jason's parallel Level 2 lane (post-midterm queue).
function u5gridPartialSVG(full, sn, sd) {
  var cell = 17, s = '<svg xmlns="http://www.w3.org/2000/svg" width="262" height="196" viewBox="0 0 262 196" role="img" aria-label="Hundred grid with ' + full + ' squares shaded, and one more square split into ' + sd + ' equal strips with ' + sn + ' of them shaded">';
  for (var r = 0; r < 10; r++) { for (var c = 0; c < 10; c++) { var idx = r * 10 + c; s += '<rect x="' + (1 + c * cell) + '" y="' + (1 + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="' + (idx < full ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; } }
  var px = 186, py = 1, side = 68, sw = side / sd;
  s += '<g data-strips="' + sd + '" data-shaded="' + sn + '">';
  for (var i = 0; i < sd; i++) { s += '<rect x="' + (px + i * sw) + '" y="' + py + '" width="' + sw + '" height="' + side + '" fill="' + (i < sn ? FIG_SHADE : "#ffffff") + '" stroke="' + FIG_INK + '" stroke-width="1"/>'; }
  s += '</g>';
  s += _txt(px + side / 2, py + side + 16, "one more square", 11, false);
  return s + '</svg>';
}

// 31. L2, 3.1, var: judge a stated extreme percent in context, with the reason.
// LEVELBASIS: u5-percent-check-context=judge whether a stated percent over 100 or under 1 fits its context, with the reason (3.1)
E("u5-percent-check-context", 5, ["3.1"], 2, "var", varset([
  function () {
    var sol = "A percent over 100% compares a new amount with an earlier whole, and the new amount can be larger: \\[ \\begin{aligned} 135\\% &> 100\\% \\end{aligned} \\] So the claim <b>can be correct, because the new population is compared with an earlier whole</b>.";
    return mcq("A town report states: \"The population of the town this year is 135% of its population ten years ago.\" Which statement about this claim is correct?", { t: "The claim can be correct, because the new population is compared with an earlier whole and a percent can grow past that whole.", fb: "Correct: the comparison is with an earlier amount, and growth past that amount passes 100%." }, [
      { t: "The claim cannot be correct, because a percent can never be greater than 100% in any situation where amounts are compared.", fb: "Percents over 100% do occur: they compare a new amount with an earlier whole it has grown past." },
      { t: "The claim can be correct, because the new population is a part of the town's whole population and parts can pass 100%.", fb: "A part of one whole cannot pass 100%; this claim works because the comparison is with an earlier whole, not a part." },
      { t: "The claim cannot be correct, because the population this year is part of one whole town and a part stays under 100%.", fb: "The claim does not take a part of the present town; it compares this year's population with the earlier population." }
    ], sol, { mode: "check-growth" });
  },
  function () {
    var sol = "The stops are part of the shots faced, one whole, so their share cannot pass 100%: \\[ \\begin{aligned} \\text{stops} &\\leq \\text{shots faced} \\end{aligned} \\] So the claim <b>cannot be correct, because a part cannot pass 100% of its whole</b>.";
    return mcq("A game summary states: \"The goalie stopped 104% of the shots he faced in the game.\" Which statement about this claim is correct?", { t: "The claim cannot be correct, because the stops are part of the shots faced, and a part cannot pass 100% of its whole.", fb: "Correct: every stop is one of the shots faced, so the share of shots stopped is at most 100%." }, [
      { t: "The claim can be correct, because a percent over 100% is allowed whenever two amounts in a game are compared.", fb: "A percent over 100% needs a comparison with an earlier or separate whole; here the stops are part of the very whole named." },
      { t: "The claim cannot be correct, because a percent can never be greater than 100% in any situation at all.", fb: "Percents can pass 100% when a new amount is compared with an earlier whole; the reason here is that the stops are part of the shots." },
      { t: "The claim can be correct, because the shots faced are compared with an earlier game and can grow past it.", fb: "The claim compares the stops with the shots in the same game, not with an earlier game." }
    ], sol, { mode: "check-goalie" });
  },
  function () {
    var sol = "A percent under 1% describes a very small part of a large whole: \\[ \\begin{aligned} 0\\% < 0.6\\% &< 1\\% \\end{aligned} \\] So the claim <b>can be correct, because 0.6% is a tiny share of a very large whole</b>.";
    return mcq("A draw report states: \"About 0.6% of the 50 000 tickets sold across the province were sold in one small town.\" Which statement about this claim is correct?", { t: "The claim can be correct, because 0.6% is a tiny share of a very large whole, so a share under 1% can occur.", fb: "Correct: one small town can account for well under 1% of a province-wide total." }, [
      { t: "The claim cannot be correct, because a percent can never be smaller than 1% in any situation where amounts are compared.", fb: "Percents under 1% do occur: they describe tiny shares of large wholes, like this one." },
      { t: "The claim can be correct, because the tickets in the town are compared with an earlier whole and can grow past it.", fb: "Growing past an earlier whole explains percents over 100%, not a tiny share like this one." },
      { t: "The claim cannot be correct, because a share of a whole must be at least 1% whenever the whole is counted in tickets.", fb: "A share can be any size; with 50 000 tickets, even a few hundred tickets are under 1%." }
    ], sol, { mode: "check-draw" });
  },
  function () {
    var sol = "With only 20 students, one student is already 5% of the group: \\[ \\begin{aligned} \\frac{1}{20} &= 5\\% \\end{aligned} \\] So the claim <b>cannot be correct, because no share under 1% can occur in a group of 20</b>.";
    return mcq("A survey of 20 students reports: \"0.5% of the students chose winter as their favourite season.\" Which statement about this claim is correct?", { t: "The claim cannot be correct, because one student out of 20 is already 5%, so no share under 1% can occur.", fb: "Correct: the smallest possible share in a group of 20 is one student, which is 5%." }, [
      { t: "The claim can be correct, because a percent under 1% describes a tiny share and tiny shares can occur in any group.", fb: "A tiny share still needs enough members; in a group of 20 the smallest share one student can make is 5%." },
      { t: "The claim cannot be correct, because a percent can never be smaller than 1% in any situation at all.", fb: "Percents under 1% do occur for tiny shares of large wholes; the reason here is the small group size." },
      { t: "The claim can be correct, because the students who chose winter are compared with an earlier whole and can grow past it.", fb: "The claim takes a share of the 20 students surveyed, not a comparison with an earlier whole." }
    ], sol, { mode: "check-survey" });
  }
]), ["Ask whether the percent compares with an earlier amount, which can be passed, or takes part of one whole, and how large that whole is.", "First decide if the percent is over 100% or under 1%, then check the claim against the whole it uses."]);

// 32. L2, 3.2: read a fractional percent from full squares and part of one more square.
// LEVELBASIS: u5-grid-partial-read=read a fractional percent from full squares and part of one more square (3.2)
E("u5-grid-partial-read", 5, ["3.2"], 2, "gen", function () {
  var fracs = [{ sn: 1, sd: 4, v: 0.25 }, { sn: 1, sd: 2, v: 0.5 }, { sn: 3, sd: 4, v: 0.75 }];
  var f = pick(fracs), base = pick([0, 2, 5, 9, 14, 18, 23, 27, 32, 36, 41, 45, 53, 58, 64, 69, 73, 78, 84, 89]);
  var p = base + f.v, pStr = fmt(p, 2);
  var d3v = f.v === 0.5 ? base + 0.25 : base + (1 - f.v);
  var corr = pStr + "%";
  var cands = [
    { t: fmt(base, 0) + "%", fb: "That counts only the full squares; part of one more square is shaded too." },
    { t: fmt(base + 1, 0) + "%", fb: "That rounds the part of a square up to a whole square; only part of it is shaded." },
    { t: fmt(d3v, 2) + "%", fb: "That takes the wrong part of the extra square; count the shaded strips out of all the strips in that square." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Each full square is 1%, and the extra square is split into " + f.sd + " equal strips with " + f.sn + " of them shaded: \\[ \\begin{aligned} \\text{percent} &= " + base + "\\% + " + FR(f.sn, f.sd) + " \\text{ of } 1\\% \\\\ &= " + base + "\\% + " + fmt(f.v, 2) + "\\% \\\\ &= " + pStr + "\\% \\end{aligned} \\] So the percent represented is <b>" + corr + "</b>.";
  var q = mcq("The diagram shows a 100-square grid with full squares shaded, and one more square, shown larger, split into equal strips with some strips shaded. Each full square stands for 1%. What percent is represented?", { t: corr, fb: "Correct: the full squares give the whole part and the shaded strips give the fractional part." }, ds, sol, { mode: "grid-partial", base: base, sn: f.sn, sd: f.sd });
  q.figure = u5gridPartialSVG(base, f.sn, f.sd);
  return q;
}, ["Split the percent into the full squares and the part of one more square.", "First count the full shaded squares; each one is 1%."]);

// 33. L2, 3.3: read a percent over 100 from two hundred grids.
// LEVELBASIS: u5-grid-two-grids-read=read a percent over 100 from two hundred grids (3.3)
E("u5-grid-two-grids-read", 5, ["3.3"], 2, "gen", function () {
  var extra = ri(5, 95); if (extra === 50) extra = 54;
  var p = 100 + extra;
  var corr = p + "%";
  var cands = [
    { t: extra + "%", fb: "That counts only the second grid; the first grid is completely shaded and counts as 100%." },
    { t: "200%", fb: "That treats both grids as completely shaded; the second grid is only partly shaded." },
    { t: (100 + (100 - extra)) + "%", fb: "That adds the unshaded part of the second grid; count the shaded squares on that grid instead." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "The first grid contributes 100 shaded squares and the second grid contributes " + extra + " shaded squares: \\[ \\begin{aligned} \\text{percent} &= 100\\% + " + extra + "\\% \\\\ &= " + p + "\\% \\end{aligned} \\] So the percent represented is <b>" + corr + "</b>.";
  var q = mcq("The diagram shows two 100-square grids. The first grid is completely shaded and the second grid is partly shaded. Each grid stands for 100%. What percent do the two grids represent together?", { t: corr, fb: "Correct: a full grid gives 100% and the shaded squares on the second grid add the rest." }, ds, sol, { mode: "grid-two", extra: extra });
  q.figure = u5gridSVG(100) + u5gridSVG(extra);
  return q;
}, ["Count off full hundreds first, because each grid holds exactly 100 squares.", "First work out what the completely shaded grid contributes."]);

// 34. L2, 3.4: give a shaded grid part in decimal and fraction form as a pair.
// LEVELBASIS: u5-grid-forms-pair=record a shaded grid part in decimal and fraction form (3.4)
E("u5-grid-forms-pair", 5, ["3.4"], 2, "gen", function () {
  var k = ri(4, 96); if (k === 50) k = 54;
  var g = u5gcd(k, 100), fn = k / g, fd = 100 / g;
  var u = 100 - k, gu = u5gcd(u, 100);
  function pair(dec, frn, frd) { return fmtF(dec, 2) + ", \\(" + FR(frn, frd) + "\\)"; }
  var corr = pair(k / 100, fn, fd);
  var cands = [
    { t: pair(u / 100, u / gu, 100 / gu), fb: "That pair describes the unshaded squares; the question asks about the shaded part." },
    { t: pair(k / 100, 2 * k, 200), fb: "The fraction there is not in lowest terms; divide its numerator and denominator by their common factor." },
    { t: pair(k / 10, fn, fd), fb: "The decimal there is ten times too large; a count out of 100 is divided by 100 to get its decimal." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Count the shaded squares out of the 100 on the grid, then convert that count: \\[ \\begin{aligned} \\text{decimal} &= " + k + " \\div 100 = " + fmtF(k / 100, 2) + " \\\\ \\text{fraction} &= " + FR(k, 100) + " = " + FR(fn, fd) + " \\end{aligned} \\] So the shaded part in decimal and fraction form is <b>" + corr + "</b>.";
  var q = mcq("The diagram shows a 100-square grid with some squares shaded. Which pair gives the shaded part in decimal form and in fraction form in lowest terms, in that order?", { t: corr, fb: "Correct: the count out of 100 gives the decimal, and the fraction reduces from the same count." }, ds, sol, { mode: "grid-pair", k: k });
  q.figure = u5gridSVG(k);
  return q;
}, ["Count the shaded squares first; out of 100, that count drives both forms.", "First count the shaded squares, then divide by 100 for the decimal and reduce for the fraction."]);

// 35. L2, 3.6: express a decimal in percent and fraction form as a pair.
// LEVELBASIS: u5-decimal-forms-pair=express a decimal in percent and fraction form together (3.6)
E("u5-decimal-forms-pair", 5, ["3.6"], 2, "gen", function () {
  var d = pick([8, 20, 25, 40, 50]), n = ri(1, 2 * d), att = 0;
  while ((n % d === 0 || (n * 1000) % d !== 0) && att < 200) { n = ri(1, 2 * d); att++; }
  if (n % d === 0 || (n * 1000) % d !== 0) { n = 3; d = 8; }
  var v = n / d, pct = v * 100;
  var g = u5gcd(n, d), fn = n / g, fd = d / g;
  var vStr = fmt(v, 3);
  function pair(p, frn, frd) { return fmt(p, 2) + "%, \\(" + FR(frn, frd) + "\\)"; }
  var corr = pair(pct, fn, fd);
  var cands = [
    { t: pair(pct / 10, fn, fd), fb: "The percent there moves the decimal point one place only; a decimal is multiplied by 100 to get its percent." },
    { t: pair(pct, fd, fn), fb: "The fraction there is flipped over; the decimal value belongs in the numerator over its place value." },
    { t: pair(pct, 2 * n, 2 * d), fb: "The fraction there is not in lowest terms; divide its numerator and denominator by their common factor." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Multiply by 100 for the percent, and write the decimal as a fraction and reduce it: \\[ \\begin{aligned} " + vStr + " \\times 100 &= " + fmt(pct, 2) + "\\% \\\\ " + vStr + " &= " + FR(n, d) + " = " + FR(fn, fd) + " \\end{aligned} \\] So the pair is <b>" + corr + "</b>.";
  return mcq("A report states that \\(" + vStr + "\\) of the students at a school ride the bus. Which pair expresses this amount in percent form and in fraction form in lowest terms, in that order?", { t: corr, fb: "Correct: the percent multiplies the decimal by 100, and the fraction is the same value reduced." }, ds, sol, { mode: "decimal-pair", v: vStr });
}, ["A decimal, a percent and a fraction can all name the same amount; convert each way from the decimal.", "First multiply the decimal by 100 for the percent, then write it as a fraction and reduce."]);

// 36. L2, 3.8: record a two-term ratio in colon form and in word form as a pair.
// LEVELBASIS: u5-two-term-forms-pair=record a two-term ratio in colon form and in word form (3.8)
E("u5-two-term-forms-pair", 5, ["3.8"], 2, "gen", function () {
  var ctxs = [
    { a: "red counters", b: "blue counters" }, { a: "girls", b: "boys" }, { a: "wins", b: "losses" },
    { a: "apples", b: "oranges" }, { a: "dogs", b: "cats" }, { a: "cars", b: "trucks" },
    { a: "forwards", b: "defenders" }, { a: "novels", b: "magazines" }
  ];
  var cx = pick(ctxs), a = ri(2, 15), b = ri(2, 15), att = 0;
  while (u5gcd(a, b) !== 1 && att < 60) { a = ri(2, 15); b = ri(2, 15); att++; }
  if (u5gcd(a, b) !== 1) { a = 3; b = 5; }
  function pair(c1, c2, w1, w2) { return c1 + ":" + c2 + " and " + w1 + " to " + w2; }
  var corr = pair(a, b, a, b);
  var cands = [
    { t: pair(b, a, b, a), fb: "Both forms there reverse the order; the ratio is asked as " + cx.a + " to " + cx.b + "." },
    { t: pair(a, b, b, a), fb: "The colon form is right, but the word form reverses the order of the two groups." },
    { t: pair(a, a + b, a, a + b), fb: "Both forms there compare the first group with the total; the question asks for the two groups with each other." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Match the counts in the order named, in both notations: \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + a + " : " + b + " \\end{aligned} \\] So the pair of forms is <b>" + corr + "</b>.";
  return mcq("A group has " + a + " " + cx.a + " and " + b + " " + cx.b + ". Which pair records the ratio of " + cx.a + " to " + cx.b + " in colon form and in word form, in that order?", { t: corr, fb: "Correct: both forms keep the counts in the order the groups are named." }, ds, sol, { mode: "two-term-pair", a: a, b: b });
}, ["A ratio keeps the order of the groups exactly as they are named, in every form it is written.", "First write the count for the group named first, then the count for the group named second, in both forms."]);

// 37. L2, 3.9: express a three-term ratio in simplest form from counted amounts.
// LEVELBASIS: u5-three-term-simplest=express a three-term ratio in simplest form from counted amounts (3.9)
E("u5-three-term-simplest", 5, ["3.9"], 2, "gen", function () {
  var ctxs = [
    { n: ["red paint", "yellow paint", "white paint"] }, { n: ["nickels", "dimes", "quarters"] },
    { n: ["apples", "pears", "plums"] }, { n: ["drums", "guitars", "fiddles"] },
    { n: ["junior", "intermediate", "senior"] }, { n: ["sand", "gravel", "cement"] }
  ];
  var cx = pick(ctxs);
  var triples = [[2, 3, 5], [3, 4, 2], [4, 5, 3], [5, 3, 4], [2, 5, 3], [3, 5, 4], [5, 2, 3], [4, 3, 5]];
  var tp = pick(triples), m = ri(2, 5);
  var a = tp[0], b = tp[1], c = tp[2], A = a * m, B = b * m, C = c * m;
  var corr = a + ":" + b + ":" + c;
  var cands = [
    { t: A + ":" + B + ":" + C, fb: "That is the ratio with the counted amounts; the question asks for simplest form, so divide every term by " + m + "." },
    { t: c + ":" + b + ":" + a, fb: "That reverses the order of the groups; the terms must follow the order the groups are named." },
    { t: a + ":" + b + ":" + (a + b + c), fb: "That puts the total of the parts in place of the third group; the third term is the third group count, reduced." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Record the counts as a ratio, then divide every term by their common factor: \\[ \\begin{aligned} " + cx.n[0] + " : " + cx.n[1] + " : " + cx.n[2] + " &= " + A + " : " + B + " : " + C + " \\\\ &= " + corr.replace(/:/g, " : ") + " \\end{aligned} \\] So the ratio in simplest form is <b>" + corr + "</b>.";
  return mcq("A collection has " + A + " " + cx.n[0] + ", " + B + " " + cx.n[1] + " and " + C + " " + cx.n[2] + ". What is the ratio of " + cx.n[0] + " to " + cx.n[1] + " to " + cx.n[2] + ", in simplest form?", { t: corr, fb: "Correct: all three terms are divided by the same common factor and keep their order." }, ds, sol, { mode: "three-term-simplest", a: A, b: B, c: C });
}, ["A three-term ratio in simplest form divides all three terms by the same common factor.", "First write the ratio with the counted amounts, in the order named."]);

// 38. L2, 3.10: express both parts of a part-to-part ratio as part-to-whole fractions.
// LEVELBASIS: u5-part-whole-pair=express both parts of a part-to-part ratio as part-to-whole fractions (3.10)
E("u5-part-whole-pair", 5, ["3.10"], 2, "gen", function () {
  var ctxs = [
    { a: "red counters", b: "blue counters" }, { a: "boys", b: "girls" },
    { a: "wins", b: "losses" }, { a: "fiction books", b: "nonfiction books" }
  ];
  var cx = pick(ctxs), a = ri(2, 14), b = ri(2, 14), att2 = 0;
  while (a === b && att2 < 60) { b = ri(2, 14); att2++; }
  if (a === b) b = a + 1;
  var tot = a + b;
  var ga = u5gcd(a, tot), gb = u5gcd(b, tot), gab = u5gcd(a, b);
  var fa = "\\(" + FR(a / ga, tot / ga) + "\\)", fbk = "\\(" + FR(b / gb, tot / gb) + "\\)";
  var corr = fa + " and " + fbk;
  var cands = [
    { t: fbk + " and " + fa, fb: "That pair gives the second group's fraction first; the question asks for " + cx.a + " first, then " + cx.b + "." },
    { t: "\\(" + FR(a / gab, b / gab) + "\\) and " + fbk, fb: "The first fraction there is the part-to-part ratio written as a fraction; a part-to-whole fraction uses the total as its denominator." },
    { t: "\\(" + FR(2 * a, 2 * tot) + "\\) and \\(" + FR(2 * b, 2 * tot) + "\\)", fb: "Those fractions have the right values but are not in lowest terms; divide each numerator and denominator by their common factor." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "The whole is the two parts added together, and each part goes over that whole: \\[ \\begin{aligned} \\text{whole} &= " + a + " + " + b + " = " + tot + " \\\\ " + cx.a + " &= " + FR(a, tot) + " = " + FR(a / ga, tot / ga) + " \\\\ " + cx.b + " &= " + FR(b, tot) + " = " + FR(b / gb, tot / gb) + " \\end{aligned} \\] So the fractions are <b>" + corr + "</b>.";
  return mcq("The ratio of " + cx.a + " to " + cx.b + " in a set is " + a + ":" + b + ". What fraction of the whole set is made up of " + cx.a + ", and what fraction is made up of " + cx.b + "? Give both fractions in lowest terms, in that order.", { t: corr, fb: "Correct: each part is placed over the total of both parts and reduced." }, ds, sol, { mode: "part-whole-pair", a: a, b: b });
}, ["Part-to-whole means the denominator is both parts added together, for each part separately.", "First add the two ratio terms to get the whole."]);

// 39. L2, 3.12: identify a ratio in a real-life example, record it in simplest form and describe it.
// LEVELBASIS: u5-identify-describe-ratio=identify a ratio in a real-life example, record it in simplest form and describe it (3.12)
E("u5-identify-describe-ratio", 5, ["3.12"], 2, "gen", function () {
  var ctxs = [
    { s: "A cafeteria tray count finds {A} juice boxes and {B} milk cartons on the lunch line.", a: "juice boxes", b: "milk cartons" },
    { s: "A pet survey counts {A} dogs and {B} cats in one neighbourhood.", a: "dogs", b: "cats" },
    { s: "A parking lot count finds {A} cars and {B} pickup trucks before a game.", a: "cars", b: "pickup trucks" },
    { s: "A class library audit counts {A} picture books and {B} chapter books on one shelf.", a: "picture books", b: "chapter books" },
    { s: "A rink canteen sells {A} hot chocolates and {B} teas during intermission.", a: "hot chocolates", b: "teas" },
    { s: "A trail group counts {A} adults and {B} youth on a Saturday hike.", a: "adults", b: "youth" }
  ];
  var cx = pick(ctxs);
  var basePairs = [[2, 3], [3, 4], [4, 5], [5, 6], [3, 5], [5, 7], [2, 5], [4, 7], [5, 3], [7, 4], [3, 2], [5, 4]];
  var bp = pick(basePairs), m = ri(2, 6), A = bp[0] * m, B = bp[1] * m;
  function stmt(r1, r2, e1, e2) { return "The ratio of " + cx.a + " to " + cx.b + " is " + r1 + ":" + r2 + ", which means for every " + e1 + " " + cx.a + " there are " + e2 + " " + cx.b + "."; }
  var corr = stmt(bp[0], bp[1], bp[0], bp[1]);
  var cands = [
    { t: stmt(bp[0], bp[1], bp[1], bp[0]), fb: "The recorded ratio is right, but the description swaps the two groups; the first number of the ratio goes with the first group." },
    { t: stmt(A, B, A, B), fb: "That statement uses the counted amounts; the question asks for the ratio recorded in simplest form." },
    { t: "The ratio of " + cx.a + " to " + cx.b + " is " + bp[0] + ":" + (bp[0] + bp[1]) + ", which means " + bp[0] + " of every " + (bp[0] + bp[1]) + " items counted are " + cx.a + ".", fb: "That compares the first group with the total; a ratio here compares the two groups with each other." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "Record the counts as a ratio, divide both terms by their common factor, and describe the result in the same order: \\[ \\begin{aligned} " + cx.a + " : " + cx.b + " &= " + A + " : " + B + " \\\\ &= " + bp[0] + " : " + bp[1] + " \\end{aligned} \\] So the correct statement is: <b>" + corr + "</b>";
  return mcq(cx.s.replace("{A}", A).replace("{B}", B) + " Which statement records the ratio in simplest form and describes it correctly?", { t: corr, fb: "Correct: the ratio is reduced, and the description keeps the two groups in the same order." }, ds, sol, { mode: "identify-describe", a: A, b: B });
}, ["Real-life counts become a ratio first; simplest form divides both terms by the same number, and the description follows the same order.", "First write the ratio with the counted amounts, in the order named."]);

// 40. L2, 3.13, var: explain the meaning of a/b for a scaled batch in a context.
// LEVELBASIS: u5-meaning-scaled-batch=explain the meaning of a/b for a scaled batch in a context (3.13)
E("u5-meaning-scaled-batch", 5, ["3.13"], 2, "var", varset([
  function () {
    var sol = "In ratio form, the two numbers compare two separate amounts, and a batch keeps the comparison when both amounts are scaled by the same factor: \\[ \\begin{aligned} " + FR(2, 3) + " &\\text{ means } 2 \\text{ to } 3, \\text{ and } 6 \\text{ to } 9 \\text{ is that scaled by } 3 \\end{aligned} \\] So the explanation is: <b>for every 2 cups of syrup there are 3 cups of water, and 6 to 9 keeps that comparison</b>.";
    return mcq("In a juice mix, the ratio of syrup to water is written as \\(" + FR(2, 3) + "\\). A large batch of the mix uses 6 cups of syrup and 9 cups of water. Which statement explains what the ratio means for this batch?", { t: "The ratio means that for every 2 cups of syrup there are 3 cups of water, and the batch keeps that comparison: 6 to 9 is 2 to 3 scaled by 3.", fb: "Correct: the batch amounts are the ratio amounts multiplied by the same factor, 3." }, [
      { t: "The ratio means that syrup makes up 2 of every 5 cups in the whole batch, and the batch shows this because its two amounts add to 15 cups.", fb: "That reads the fraction as part to whole; here the two numbers compare syrup with water directly." },
      { t: "The ratio means that for every 3 cups of syrup there are 2 cups of water, and the batch keeps that comparison: 6 to 9 is 3 to 2 scaled by 3.", fb: "That reverses the two amounts; syrup is named first, so its amount comes first in the comparison." },
      { t: "The ratio means that for every 2 cups of syrup there are 3 cups of water, so a batch with 6 cups of syrup would need 12 cups of water to keep it.", fb: "Scaling multiplies both amounts by the same factor: 6 cups of syrup pairs with 9 cups of water, not 12." }
    ], sol, { mode: "meaning-batch-23" });
  },
  function () {
    var sol = "The fraction compares the first group with the second group, and the practice group scales both numbers by 3: \\[ \\begin{aligned} " + FR(4, 5) + " &\\text{ means } 4 \\text{ to } 5, \\text{ and } 12 \\text{ to } 15 \\text{ is that scaled by } 3 \\end{aligned} \\] So the explanation is: <b>for every 4 boys there are 5 girls, and 12 to 15 keeps that comparison</b>.";
    return mcq("At a practice, the ratio of boys to girls is written as \\(" + FR(4, 5) + "\\). One practice group has 12 boys and 15 girls. Which statement explains what the ratio means for this group?", { t: "The ratio means that for every 4 boys at practice there are 5 girls at practice, and the group keeps that comparison: 12 to 15 is 4 to 5 scaled by 3.", fb: "Correct: the group amounts are the ratio amounts multiplied by the same factor, 3." }, [
      { t: "The ratio means that boys make up 4 of every 9 students in the whole group, and the group shows this because its two amounts add to 27 students.", fb: "That reads the fraction as part to whole; here the numbers compare the two groups with each other." },
      { t: "The ratio means that for every 5 boys at practice there are 4 girls at practice, and the group keeps that comparison: 12 to 15 is 5 to 4 scaled by 3.", fb: "That reverses the groups; boys are named first, so their number comes first in the comparison." },
      { t: "The ratio means that for every 4 boys at practice there are 5 girls at practice, so a group with 12 boys would need 20 girls to keep it.", fb: "Scaling multiplies both amounts by the same factor: 12 boys pair with 15 girls, not 20." }
    ], sol, { mode: "meaning-batch-45" });
  },
  function () {
    var sol = "A ratio fraction keeps both amounts and the order they are named in, and the batch scales both by 3: \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ means } 5 \\text{ to } 2, \\text{ and } 15 \\text{ to } 6 \\text{ is that scaled by } 3 \\end{aligned} \\] So the explanation is: <b>for every 5 cups of flour there are 2 cups of sugar, and 15 to 6 keeps that comparison</b>.";
    return mcq("In a recipe, the ratio of flour to sugar is written as \\(" + FR(5, 2) + "\\). A large batch uses 15 cups of flour and 6 cups of sugar. Which statement explains what the ratio means for this batch?", { t: "The ratio means that for every 5 cups of flour there are 2 cups of sugar, and the batch keeps that comparison: 15 to 6 is 5 to 2 scaled by 3.", fb: "Correct: the batch amounts are the ratio amounts multiplied by the same factor, 3." }, [
      { t: "The ratio means that flour makes up 5 of every 7 cups in the whole batch, and the batch shows this because its two amounts add to 21 cups.", fb: "That reads the fraction as part to whole; here the numbers compare two ingredients with each other." },
      { t: "The ratio means that for every 2 cups of flour there are 5 cups of sugar, and the batch keeps that comparison: 15 to 6 is 2 to 5 scaled by 3.", fb: "That reverses the ingredients; flour is named first in the ratio, so its amount comes first." },
      { t: "The ratio means that for every 5 cups of flour there are 2 cups of sugar, so a batch with 15 cups of flour would need 8 cups of sugar to keep it.", fb: "Scaling multiplies both amounts by the same factor: 15 cups of flour pair with 6 cups of sugar, not 8." }
    ], sol, { mode: "meaning-batch-52" });
  },
  function () {
    var sol = "Each number in the ratio belongs to one of the two colours being compared, and the bin scales both numbers by 4: \\[ \\begin{aligned} " + FR(3, 4) + " &\\text{ means } 3 \\text{ to } 4, \\text{ and } 12 \\text{ to } 16 \\text{ is that scaled by } 4 \\end{aligned} \\] So the explanation is: <b>for every 3 red counters there are 4 blue counters, and 12 to 16 keeps that comparison</b>.";
    return mcq("In a bin, the ratio of red counters to blue counters is written as \\(" + FR(3, 4) + "\\). A larger bin has 12 red counters and 16 blue counters. Which statement explains what the ratio means for this bin?", { t: "The ratio means that for every 3 red counters there are 4 blue counters, and the bin keeps that comparison: 12 to 16 is 3 to 4 scaled by 4.", fb: "Correct: the bin amounts are the ratio amounts multiplied by the same factor, 4." }, [
      { t: "The ratio means that red counters make up 3 of every 7 counters in the whole bin, and the bin shows this because its two amounts add to 28 counters.", fb: "That reads the fraction as part to whole; the 4 here is the blue count, not part of a total of 7." },
      { t: "The ratio means that for every 4 red counters there are 3 blue counters, and the bin keeps that comparison: 12 to 16 is 4 to 3 scaled by 4.", fb: "That reverses the colours; red is named first, so its count comes first in the comparison." },
      { t: "The ratio means that for every 3 red counters there are 4 blue counters, so a bin with 12 red counters would need 20 blue counters to keep it.", fb: "Scaling multiplies both amounts by the same factor: 12 red counters pair with 16 blue counters, not 20." }
    ], sol, { mode: "meaning-batch-34" });
  }
]), ["In a ratio, a fraction compares two amounts with each other, and a larger batch keeps the comparison when both amounts are scaled by the same factor.", "First name which amount each number in the ratio belongs to, then check the batch against that comparison."]);

// 41. L2, 3.14, var: provide a context where a/b represents a rate, with the amount for one unit.
// LEVELBASIS: u5-rate-context-unit=provide a context for a/b as a rate and state the amount for one unit (3.14)
E("u5-rate-context-unit", 5, ["3.14"], 2, "var", varset([
  function () {
    var sol = "A rate compares amounts in two different units, and the amount for one unit comes from dividing: \\[ \\begin{aligned} " + FR(5, 2) + " &\\text{ as a rate links } 5 \\text{ cm with } 2 \\text{ weeks, and } 5 \\div 2 = 2.5 \\text{ cm for one week} \\end{aligned} \\] So the answer is: <b>a plant that grows 5 cm in 2 weeks, at 2.5 cm for one week</b>.";
    return mcq("In which context does \\(" + FR(5, 2) + "\\) represent a rate, and what is the amount for one unit in that context?", { t: "A plant grows 5 cm in 2 weeks. The amount for one week is 2.5 cm.", fb: "Correct: centimetres and weeks are different units, and 5 divided by 2 gives the growth for one week." }, [
      { t: "A plant grows 5 cm in 2 weeks. The amount for one week is 7 cm.", fb: "The context is a rate, but the amount for one week comes from dividing 5 by 2, not from adding them." },
      { t: "A shelf holds 5 board games for every 2 card games. The amount for one week is 2.5 cm.", fb: "Both amounts there count games, the same kind, so that comparison is a ratio, not a rate." },
      { t: "Five of the 2 loaves baked were sold at noon. The amount for one week is 2.5 cm.", fb: "A part cannot be 5 of 2 loaves this way; the numbers do not form a rate there." }
    ], sol, { mode: "rate-unit-52" });
  },
  function () {
    var sol = "Distance compared with time is the classic rate pairing, and the amount for one unit comes from dividing: \\[ \\begin{aligned} " + FR(90, 2) + " &\\text{ as a rate links } 90 \\text{ km with } 2 \\text{ h, and } 90 \\div 2 = 45 \\text{ km for one hour} \\end{aligned} \\] So the answer is: <b>a bus that travels 90 km in 2 h, at 45 km for one hour</b>.";
    return mcq("In which context does \\(" + FR(90, 2) + "\\) represent a rate, and what is the amount for one unit in that context?", { t: "A bus travels 90 km in 2 h. The amount for one hour is 45 km.", fb: "Correct: kilometres and hours are different units, and 90 divided by 2 gives the distance for one hour." }, [
      { t: "A bus travels 90 km in 2 h. The amount for one hour is 92 km.", fb: "The context is a rate, but the amount for one hour comes from dividing 90 by 2, not from adding them." },
      { t: "A lot holds 90 cars for every 2 trucks. The amount for one hour is 45 km.", fb: "Both amounts there count vehicles, the same kind, so that comparison is a ratio, not a rate." },
      { t: "Ninety of the 2 ferries were on time today. The amount for one hour is 45 km.", fb: "A part cannot be 90 of 2 ferries this way; the numbers do not form a rate there." }
    ], sol, { mode: "rate-unit-902" });
  },
  function () {
    var sol = "Money earned compared with time worked forms a rate, and the amount for one unit comes from dividing: \\[ \\begin{aligned} " + FR(36, 3) + " &\\text{ as a rate links } 36 \\text{ dollars with } 3 \\text{ h, and } 36 \\div 3 = 12 \\text{ dollars for one hour} \\end{aligned} \\] So the answer is: <b>a worker who earns $36 in 3 h, at 12 dollars for one hour</b>.";
    return mcq("In which context does \\(" + FR(36, 3) + "\\) represent a rate, and what is the amount for one unit in that context?", { t: "A worker earns $36 in 3 h of work. The amount for one hour is 12 dollars.", fb: "Correct: dollars and hours are different units, and 36 divided by 3 gives the earnings for one hour." }, [
      { t: "A worker earns $36 in 3 h of work. The amount for one hour is 39 dollars.", fb: "The context is a rate, but the amount for one hour comes from dividing 36 by 3, not from adding them." },
      { t: "A shelf holds 36 novels for every 3 biographies. The amount for one hour is 12 dollars.", fb: "Both amounts there count books, the same kind, so that comparison is a ratio, not a rate." },
      { t: "Thirty-six of the 3 shifts at a shop are day shifts. The amount for one hour is 12 dollars.", fb: "A part cannot be 36 of 3 shifts this way; the numbers do not form a rate there." }
    ], sol, { mode: "rate-unit-363" });
  },
  function () {
    var sol = "Volume compared with time forms a rate for flowing water, and the amount for one unit comes from dividing: \\[ \\begin{aligned} " + FR(48, 4) + " &\\text{ as a rate links } 48 \\text{ L with } 4 \\text{ min, and } 48 \\div 4 = 12 \\text{ L for one minute} \\end{aligned} \\] So the answer is: <b>a hose that delivers 48 L in 4 min, at 12 L for one minute</b>.";
    return mcq("In which context does \\(" + FR(48, 4) + "\\) represent a rate, and what is the amount for one unit in that context?", { t: "A hose delivers 48 L of water in 4 min. The amount for one minute is 12 L.", fb: "Correct: litres and minutes are different units, and 48 divided by 4 gives the volume for one minute." }, [
      { t: "A hose delivers 48 L of water in 4 min. The amount for one minute is 52 L.", fb: "The context is a rate, but the amount for one minute comes from dividing 48 by 4, not from adding them." },
      { t: "A tank farm holds 48 large tanks for every 4 small tanks. The amount for one minute is 12 L.", fb: "Both amounts there count tanks, the same kind, so that comparison is a ratio, not a rate." },
      { t: "Forty-eight of the 4 valves on a pipe are open. The amount for one minute is 12 L.", fb: "A part cannot be 48 of 4 valves this way; the numbers do not form a rate there." }
    ], sol, { mode: "rate-unit-484" });
  },
  function () {
    var sol = "Pages compared with time forms a rate for reading speed, and the amount for one unit comes from dividing: \\[ \\begin{aligned} " + FR(15, 5) + " &\\text{ as a rate links } 15 \\text{ pages with } 5 \\text{ min, and } 15 \\div 5 = 3 \\text{ pages for one minute} \\end{aligned} \\] So the answer is: <b>a student who reads 15 pages in 5 min, at 3 pages for one minute</b>.";
    return mcq("In which context does \\(" + FR(15, 5) + "\\) represent a rate, and what is the amount for one unit in that context?", { t: "A student reads 15 pages in 5 min. The amount for one minute is 3 pages.", fb: "Correct: pages and minutes are different units, and 15 divided by 5 gives the pages for one minute." }, [
      { t: "A student reads 15 pages in 5 min. The amount for one minute is 20 pages.", fb: "The context is a rate, but the amount for one minute comes from dividing 15 by 5, not from adding them." },
      { t: "A display holds 15 hardcover books for every 5 paperback books. The amount for one minute is 3 pages.", fb: "Both amounts there count books, the same kind, so that comparison is a ratio, not a rate." },
      { t: "Fifteen of the 5 chapters assigned were finished. The amount for one minute is 3 pages.", fb: "A part cannot be 15 of 5 chapters this way; the numbers do not form a rate there." }
    ], sol, { mode: "rate-unit-155" });
  }
]), ["A rate context pairs two different units, and the amount for one unit is the first amount divided by the second.", "First check the units on the two numbers: different units points to a rate."]);

// 42. L2, 3.15, var: provide a context where a/b represents a ratio, with the same comparison in smaller numbers.
// LEVELBASIS: u5-ratio-context-equivalent=provide a context for a/b as a ratio and give the same comparison in smaller numbers (3.15)
E("u5-ratio-context-equivalent", 5, ["3.15"], 2, "var", varset([
  function () {
    var sol = "A ratio compares two separate amounts of the same kind, and dividing both terms by their common factor gives the same comparison in smaller numbers: \\[ \\begin{aligned} " + FR(6, 4) + " &\\text{ as a ratio means } 6 \\text{ to } 4, \\text{ the same as } 3 \\text{ to } 2 \\end{aligned} \\] So the answer is: <b>a bin with 6 red pens for every 4 blue pens, the same comparison as 3 to 2</b>.";
    return mcq("In which context does \\(" + FR(6, 4) + "\\) represent a ratio, and which smaller comparison is the same ratio?", { t: "A bin holds 6 red pens for every 4 blue pens. The same comparison in smaller numbers is 3 red pens for every 2 blue pens.", fb: "Correct: two groups are compared, and dividing both terms by 2 keeps the same comparison." }, [
      { t: "A bin holds 6 red pens for every 4 blue pens. The same comparison in smaller numbers is 2 red pens for every 3 blue pens.", fb: "The context is a ratio, but the smaller comparison reverses the two groups; divide both terms by 2 in the same order." },
      { t: "Six of the 10 pens in a drawer are red pens. The same comparison in smaller numbers is 3 red pens for every 2 blue pens.", fb: "That is a part of one whole drawer of pens, a part-to-whole fraction, not a comparison of two groups." },
      { t: "A car travels 6 km in 4 minutes on a road into town. The same comparison in smaller numbers is 3 red pens for every 2 blue pens.", fb: "That compares two different units, distance and time, so it is a rate situation, not a ratio." }
    ], sol, { mode: "ratio-equiv-64" });
  },
  function () {
    var sol = "The two numbers must name two groups being compared, and dividing both terms by 2 gives the same comparison: \\[ \\begin{aligned} " + FR(10, 6) + " &\\text{ as a ratio means } 10 \\text{ to } 6, \\text{ the same as } 5 \\text{ to } 3 \\end{aligned} \\] So the answer is: <b>a shelf with 10 novels for every 6 comic books, the same comparison as 5 to 3</b>.";
    return mcq("In which context does \\(" + FR(10, 6) + "\\) represent a ratio, and which smaller comparison is the same ratio?", { t: "A shelf holds 10 novels for every 6 comic books. The same comparison in smaller numbers is 5 novels for every 3 comic books.", fb: "Correct: novels and comic books are two groups compared, and dividing both terms by 2 keeps the comparison." }, [
      { t: "A shelf holds 10 novels for every 6 comic books. The same comparison in smaller numbers is 3 novels for every 5 comic books.", fb: "The context is a ratio, but the smaller comparison reverses the two groups; divide both terms by 2 in the same order." },
      { t: "Ten of the 16 books on the shelf are novels. The same comparison in smaller numbers is 5 novels for every 3 comic books.", fb: "That is a part of one whole shelf of books, a part-to-whole fraction, not a comparison of two groups." },
      { t: "A hose fills 10 L in 6 minutes in the garden. The same comparison in smaller numbers is 5 novels for every 3 comic books.", fb: "That compares litres with minutes, two different units, so it is a rate situation, not a ratio." }
    ], sol, { mode: "ratio-equiv-106" });
  },
  function () {
    var sol = "Wins and losses are two separate results being compared, and dividing both terms by 3 gives the same comparison: \\[ \\begin{aligned} " + FR(9, 6) + " &\\text{ as a ratio means } 9 \\text{ to } 6, \\text{ the same as } 3 \\text{ to } 2 \\end{aligned} \\] So the answer is: <b>a team with 9 wins for every 6 losses, the same comparison as 3 to 2</b>.";
    return mcq("In which context does \\(" + FR(9, 6) + "\\) represent a ratio, and which smaller comparison is the same ratio?", { t: "A team has 9 wins for every 6 losses this season. The same comparison in smaller numbers is 3 wins for every 2 losses.", fb: "Correct: wins and losses are two counts compared, and dividing both terms by 3 keeps the comparison." }, [
      { t: "A team has 9 wins for every 6 losses this season. The same comparison in smaller numbers is 2 wins for every 3 losses.", fb: "The context is a ratio, but the smaller comparison reverses the two results; divide both terms by 3 in the same order." },
      { t: "Nine of the 15 games the team played were wins. The same comparison in smaller numbers is 3 wins for every 2 losses.", fb: "That is a part of one whole season of games, a part-to-whole fraction, not a comparison of two groups." },
      { t: "A Zamboni covers 9 m in 6 seconds on the ice. The same comparison in smaller numbers is 3 wins for every 2 losses.", fb: "That compares metres with seconds, two different units, so it is a rate situation, not a ratio." }
    ], sol, { mode: "ratio-equiv-96" });
  },
  function () {
    var sol = "Two plant types in the same garden are compared directly, and dividing both terms by 4 gives the same comparison: \\[ \\begin{aligned} " + FR(8, 4) + " &\\text{ as a ratio means } 8 \\text{ to } 4, \\text{ the same as } 2 \\text{ to } 1 \\end{aligned} \\] So the answer is: <b>a garden with 8 rose bushes for every 4 tulip patches, the same comparison as 2 to 1</b>.";
    return mcq("In which context does \\(" + FR(8, 4) + "\\) represent a ratio, and which smaller comparison is the same ratio?", { t: "A garden has 8 rose bushes for every 4 tulip patches. The same comparison in smaller numbers is 2 rose bushes for every 1 tulip patch.", fb: "Correct: two groups of plants are compared, and dividing both terms by 4 keeps the comparison." }, [
      { t: "A garden has 8 rose bushes for every 4 tulip patches. The same comparison in smaller numbers is 1 rose bush for every 2 tulip patches.", fb: "The context is a ratio, but the smaller comparison reverses the two groups; divide both terms by 4 in the same order." },
      { t: "Eight of the 12 plantings in the garden are rose bushes. The same comparison in smaller numbers is 2 rose bushes for every 1 tulip patch.", fb: "That is a part of one whole garden, a part-to-whole fraction, not a comparison of two groups." },
      { t: "Rain falls 8 cm in 4 hours during a storm overnight. The same comparison in smaller numbers is 2 rose bushes for every 1 tulip patch.", fb: "That compares centimetres with hours, two different units, so it is a rate situation, not a ratio." }
    ], sol, { mode: "ratio-equiv-84" });
  },
  function () {
    var sol = "Two song types in the same playlist are compared with each other, and dividing both terms by 3 gives the same comparison: \\[ \\begin{aligned} " + FR(12, 9) + " &\\text{ as a ratio means } 12 \\text{ to } 9, \\text{ the same as } 4 \\text{ to } 3 \\end{aligned} \\] So the answer is: <b>a playlist with 12 rock songs for every 9 pop songs, the same comparison as 4 to 3</b>.";
    return mcq("In which context does \\(" + FR(12, 9) + "\\) represent a ratio, and which smaller comparison is the same ratio?", { t: "A playlist has 12 rock songs for every 9 pop songs. The same comparison in smaller numbers is 4 rock songs for every 3 pop songs.", fb: "Correct: rock and pop songs are two groups compared, and dividing both terms by 3 keeps the comparison." }, [
      { t: "A playlist has 12 rock songs for every 9 pop songs. The same comparison in smaller numbers is 3 rock songs for every 4 pop songs.", fb: "The context is a ratio, but the smaller comparison reverses the two groups; divide both terms by 3 in the same order." },
      { t: "Twelve of the 21 songs on an album are rock songs. The same comparison in smaller numbers is 4 rock songs for every 3 pop songs.", fb: "That is a part of one whole album, a part-to-whole fraction, not a comparison of two groups." },
      { t: "A speaker plays 12 songs in 9 minutes at the school dance. The same comparison in smaller numbers is 4 rock songs for every 3 pop songs.", fb: "That compares songs with minutes, two different units, so it is a rate situation, not a ratio." }
    ], sol, { mode: "ratio-equiv-129" });
  }
]), ["A ratio context compares two separate amounts, and the same ratio in smaller numbers divides both terms by their common factor.", "First check what the two numbers describe: two groups, one whole, or two different units."]);

// 43. L2, 3.16: express a rate with symbols and state the amount for one unit.
// LEVELBASIS: u5-express-rate-pair=express a rate with symbols and state the amount for one unit (3.16)
E("u5-express-rate-pair", 5, ["3.16"], 2, "gen", function () {
  var tmpls = [
    { desc: "A bus travels {A} km in {B} h", u1: "km", u2: "h", w1: "kilometres", w2: "hour", ur: [15, 40], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "A tap fills {A} L in {B} min", u1: "L", u2: "min", w1: "litres", w2: "minute", ur: [5, 25], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "A worker earns ${A} in {B} h", u1: "$", u2: "h", w1: "dollars", w2: "hour", ur: [8, 20], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "A printer prints {A} pages in {B} min", u1: "pages", u2: "min", w1: "pages", w2: "minute", ur: [10, 40], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "A ferry carries {A} passengers in {B} trips", u1: "passengers", u2: "trips", w1: "passengers", w2: "trip", ur: [20, 45], br: [2, 3, 4, 5, 6, 8, 10] },
    { desc: "A heart beats {A} times in {B} min", u1: "beats", u2: "min", w1: "beats", w2: "minute", ur: [40, 80], br: [2, 3, 4, 5] },
    { desc: "Snow falls {A} cm in {B} h", u1: "cm", u2: "h", w1: "centimetres", w2: "hour", ur: [2, 6], br: [2, 3, 4, 5, 6] }
  ];
  var t = pick(tmpls), B = pick(t.br), u = ri(t.ur[0], t.ur[1]), A = u * B;
  var desc = t.desc.replace("{A}", A).replace("{B}", B);
  var sym = A + " " + t.u1 + "/" + B + " " + t.u2;
  var unitStmt = u + " " + t.w1 + " per " + t.w2;
  var corr = sym + "; " + unitStmt;
  var cands = [
    { t: sym + "; " + (u + B) + " " + t.w1 + " per " + t.w2, fb: "The symbols are right, but the amount for one " + t.w2 + " comes from dividing " + A + " by " + B + ", which gives " + u + "." },
    { t: B + " " + t.u2 + "/" + A + " " + t.u1 + "; " + unitStmt, fb: "That reverses the rate in its symbols; the measured amount goes first and the unit it is measured against goes second." },
    { t: A + ":" + B + "; " + unitStmt, fb: "That is ratio notation for two amounts of the same kind; a rate keeps both units written in its symbols." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "A rate joins an amount to the unit it is measured against, and dividing gives the amount for one unit: \\[ \\begin{aligned} \\text{rate} &= " + A + " \\text{ " + t.w1 + " per } " + B + " \\text{ " + t.w2 + "} \\\\ \\text{for one " + t.w2 + "} &= " + A + " \\div " + B + " = " + u + " \\text{ " + t.w1 + "} \\end{aligned} \\] So the pair is <b>" + corr + "</b>.";
  return mcq(desc + ". Which pair records this rate with symbols and states the amount for one " + t.w2 + "?", { t: corr, fb: "Correct: the symbols keep both units in order, and the amount for one unit comes from dividing." }, ds, sol, { mode: "express-rate-pair", a: A, b: B });
}, ["A rate compares two different units, and both units stay in the written rate; the amount for one unit is the first amount divided by the second.", "First write the measured amount with its unit, then a slash, then the second amount with its unit."]);

// 44. L2, 3.17: identify a rate in a real-life example, record it with symbols and state the amount for one unit.
// LEVELBASIS: u5-identify-rate-record=identify a rate in a real-life example, record it with symbols and state the amount for one unit (3.17)
E("u5-identify-rate-record", 5, ["3.17"], 2, "gen", function () {
  var tmpls = [
    { s: "Maya rode {A} km in {B} h on a coastal trail and paid a $12 trail fee.", u1: "km", u2: "h", w1: "kilometres", w2: "hour", ur: [6, 15], br: [2, 5] },
    { s: "A pump moved {A} L of water in {B} min while a crew of 6 workers watched.", u1: "L", u2: "min", w1: "litres", w2: "minute", ur: [8, 30], br: [2, 6] },
    { s: "Jonah earned ${A} for {B} h of yard work and bought a $9 snack afterward.", u1: "$", u2: "h", w1: "dollars", w2: "hour", ur: [8, 20], br: [2, 6] },
    { s: "A printer produced {A} pages in {B} min using 2 ink cartridges.", u1: "pages", u2: "min", w1: "pages", w2: "minute", ur: [10, 40], br: [2, 6] }
  ];
  var t = pick(tmpls), B = ri(t.br[0], t.br[1]), u = ri(t.ur[0], t.ur[1]), A = u * B;
  var sym = A + " " + t.u1 + "/" + B + " " + t.u2;
  var unitStmt = u + " " + t.w1 + " per " + t.w2;
  var corr = sym + "; " + unitStmt;
  var cands = [
    { t: sym + "; " + (u + B) + " " + t.w1 + " per " + t.w2, fb: "The symbols record the right pair of amounts, but the amount for one " + t.w2 + " is " + A + " divided by " + B + ", which is " + u + "." },
    { t: B + " " + t.u2 + "/" + A + " " + t.u1 + "; " + u + " " + t.w2 + " per " + t.w1, fb: "That reverses the comparison; the amount earned, moved or produced is described over the time it took." },
    { t: A + " to " + B + " as a ratio of the same kind; " + unitStmt, fb: "The two amounts here have different units, so together they form a rate, not a same-kind ratio." }
  ];
  var ds = u5pick3(corr, cands);
  var sol = "A rate is the pair of amounts with different units that go together in the example; record it with symbols, then divide for the amount for one unit: \\[ \\begin{aligned} \\text{rate} &= " + sym + " \\\\ \\text{for one " + t.w2 + "} &= " + A + " \\div " + B + " = " + u + " \\text{ " + t.w1 + "} \\end{aligned} \\] So the correct row is <b>" + corr + "</b>.";
  return mcq(t.s.replace("{A}", A).replace("{B}", B) + " Which row records the rate with symbols and gives the amount for one " + t.w2 + "?", { t: corr, fb: "Correct: those two amounts, with different units, are the rate, and the unit amount comes from dividing them." }, ds, sol, { mode: "identify-rate-record", a: A, b: B });
}, ["A rate in an example is a pair of amounts with different units that belong together; a single amount on its own is not a rate.", "First look for two amounts measured in different units that describe the same activity."]);

// 45. L2, 3.18, var: explain why writing a rate as a percent changes its meaning.
// LEVELBASIS: u5-rate-percent-meaning=explain why writing a rate as a percent changes its meaning (3.18)
E("u5-rate-percent-meaning", 5, ["3.18"], 2, "var", varset([
  function () {
    var sol = "A percent compares a part with a whole measured in the same unit, while the fuel rate keeps two different units: \\[ \\begin{aligned} 8 \\text{ L}/100 \\text{ km} &\\text{ compares L with km} \\end{aligned} \\] So writing it as 8% changes its meaning, because <b>8% would be a part of one whole measured in litres, not a comparison of litres with kilometres</b>.";
    return mcq("A car uses fuel at 8 L/100 km. A student records the fuel use as 8%. Why does writing it as a percent change its meaning?", { t: "As a percent, 8% would mean 8 litres out of every 100 litres, a part of one whole; the rate instead compares 8 litres with 100 kilometres, two different units.", fb: "Correct: the percent would take litres as a part of litres, while the rate compares litres with kilometres." }, [
      { t: "As a percent, 8% would mean 8 kilometres out of every 100 kilometres, a part of one whole; the rate instead compares 8 litres with 100 kilometres, two different units.", fb: "That keeps the rate's second unit as the whole; a percent written from this rate would be read on the first amount, the litres, and the change of meaning is the loss of the two-unit comparison." },
      { t: "It does not change the meaning, because the number 8 stays the same in both forms and the units can be left off the record.", fb: "The units are part of the meaning: dropping them turns a comparison of two units into a share of one whole." },
      { t: "A percent with the number 8 is always a smaller amount than the rate with the same number, so the value would shrink.", fb: "The size of the value is not the issue; a percent and a rate compare different kinds of quantities." }
    ], sol, { mode: "rate-pct-fuel" });
  },
  function () {
    var sol = "A percent compares a part with a whole measured in the same unit, while a speed keeps two different units: \\[ \\begin{aligned} 60 \\text{ km/h} &\\text{ compares km with h} \\end{aligned} \\] So writing it as 60% changes its meaning, because <b>60% would be a part of one whole measured in kilometres, not a comparison of kilometres with hours</b>.";
    return mcq("A speed is recorded as 60 km/h. A student records the speed as 60%. Why does writing it as a percent change its meaning?", { t: "As a percent, 60% would mean 60 kilometres out of every 100 kilometres, a part of one whole; the rate instead compares 60 kilometres with 1 hour, two different units.", fb: "Correct: the percent would take kilometres as a part of kilometres, while the rate compares kilometres with hours." }, [
      { t: "As a percent, 60% would mean 60 hours out of every 100 hours, a part of one whole; the rate instead compares 60 kilometres with 1 hour, two different units.", fb: "That keeps the rate's second unit as the whole; a percent written from this rate would be read on the first amount, the kilometres, and the change of meaning is the loss of the two-unit comparison." },
      { t: "It does not change the meaning, because the number 60 stays the same in both forms and the units can be left off the record.", fb: "The units are part of the meaning: dropping them turns a comparison of two units into a share of one whole." },
      { t: "A percent with the number 60 is always a smaller amount than the rate with the same number, so the value would shrink.", fb: "The size of the value is not the issue; a percent and a rate compare different kinds of quantities." }
    ], sol, { mode: "rate-pct-speed" });
  },
  function () {
    var sol = "Dollars and hours measure different things, so no single whole exists for a percent: \\[ \\begin{aligned} 15 \\text{ dollars/h} &\\text{ compares dollars with hours} \\end{aligned} \\] So writing it as 15% changes its meaning, because <b>15% would be a part of one whole measured in dollars, not a comparison of dollars with hours</b>.";
    return mcq("A wage is recorded as $15/h. A student records the wage as 15%. Why does writing it as a percent change its meaning?", { t: "As a percent, 15% would mean 15 dollars out of every 100 dollars, a part of one whole; the wage instead compares 15 dollars with 1 hour, two different units.", fb: "Correct: the percent would take dollars as a part of dollars, while the wage compares dollars with hours." }, [
      { t: "As a percent, 15% would mean 15 hours out of every 100 hours, a part of one whole; the wage instead compares 15 dollars with 1 hour, two different units.", fb: "That keeps the rate's second unit as the whole; a percent written from this rate would be read on the first amount, the dollars, and the change of meaning is the loss of the two-unit comparison." },
      { t: "It does not change the meaning, because the number 15 stays the same in both forms and the units can be left off the record.", fb: "The units are part of the meaning: dropping them turns a comparison of two units into a share of one whole." },
      { t: "A percent with the number 15 is always a smaller amount than the rate with the same number, so the value would shrink.", fb: "The size of the value is not the issue; a percent and a rate compare different kinds of quantities." }
    ], sol, { mode: "rate-pct-wage" });
  },
  function () {
    var sol = "A price per kilogram links money with mass, two different measures: \\[ \\begin{aligned} 4 \\text{ dollars/kg} &\\text{ compares dollars with kilograms} \\end{aligned} \\] So writing it as 4% changes its meaning, because <b>4% would be a part of one whole measured in dollars, not a comparison of dollars with kilograms</b>.";
    return mcq("Cheese is priced at $4/kg. A student records the price as 4%. Why does writing it as a percent change its meaning?", { t: "As a percent, 4% would mean 4 dollars out of every 100 dollars, a part of one whole; the price instead compares 4 dollars with 1 kilogram, two different units.", fb: "Correct: the percent would take dollars as a part of dollars, while the price compares dollars with kilograms." }, [
      { t: "As a percent, 4% would mean 4 kilograms out of every 100 kilograms, a part of one whole; the price instead compares 4 dollars with 1 kilogram, two different units.", fb: "That keeps the rate's second unit as the whole; a percent written from this rate would be read on the first amount, the dollars, and the change of meaning is the loss of the two-unit comparison." },
      { t: "It does not change the meaning, because the number 4 stays the same in both forms and the units can be left off the record.", fb: "The units are part of the meaning: dropping them turns a comparison of two units into a share of one whole." },
      { t: "A percent with the number 4 is always a smaller amount than the rate with the same number, so the value would shrink.", fb: "The size of the value is not the issue; a percent and a rate compare different kinds of quantities." }
    ], sol, { mode: "rate-pct-cheese" });
  }
]), ["Compare what each idea links: a percent links a part to a whole of the same kind, a rate links two different units.", "First list the two units in the rate, then ask what a percent with the same number would actually describe."]);

/* ----- bank-u6.js ----- */
// Math 8 Unit 6 Linear Equations and Graphing question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 2565 to 2951).
// CRMARKS: u6-graph-extend-pair=2
// CRMARKS: u6-missing-ordered-pair=2
// CRMARKS: u6-missing-ordered-pair-backward=2
// CRMARKS: u6-solve-context-problem=3
// CRMARKS: u6-solve-distributive=3
// CRMARKS: u6-solve-div-plus=2
// CRMARKS: u6-solve-group-problem=3
// CRMARKS: u6-solve-two-step=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u6-solve-one-step=2
// CRMARKS: u6-verify-left-side=2
// CRMARKS: u6-model-equation=3
// CRMARKS: u6-identify-error=3
// CRMARKS: u6-visual-step=2
// CRMARKS: u6-describe-graph=3
// CRMARKS: u6-construct-graph-points=2
// CRMARKS: u6-verify-conclusion=3
// CRMARKS: u6-add-correct-first-step=3
// CRMARKS: u6-add-table-describe=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u6-solve-one-step=a
// BIMODAL: u6-verify-left-side=a
// BIMODAL: u6-model-equation=b
// BIMODAL: u6-identify-error=b
// BIMODAL: u6-visual-step=a
// BIMODAL: u6-describe-graph=b
// BIMODAL: u6-construct-graph-points=a
// BIMODAL: u6-verify-conclusion=b
// BIMODAL: u6-add-correct-first-step=b
// BIMODAL: u6-add-table-describe=b
/* Unit 6: Linear Equations and Graphing */
// Unit 6: Linear Equations and Graphing (Math 8, NL). Entries only; helpers prefixed u6.
function u6pick3(corr, cands) {
  var out = [], seen = {}; seen[corr] = 1;
  var sh = shuffle(cands);
  for (var i = 0; i < sh.length && out.length < 3; i++) {
    if (!seen[sh[i].t]) { seen[sh[i].t] = 1; out.push(sh[i]); }
  }
  return out.length === 3 ? out : null;
}
function u6sgn(v) { return v >= 0 ? " + " + fmt(v) : " - " + fmt(-v); }
function u6graphPts(o) {
  var W = 330, H = 290, x0 = 52, y0 = 238, x1 = 312, y1 = 26;
  var sx = (x1 - x0) / o.xmax, sy = (y0 - y1) / o.ymax;
  function X(v) { return fmt(x0 + v * sx, 1); }
  function Y(v) { return fmt(y0 - v * sy, 1); }
  var xs = o.xstep || 1, ys = o.ystep || (o.ymax <= 12 ? 1 : 2);
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Graph of a linear relation shown as separate points">';
  var g;
  for (g = xs; g < o.xmax; g += xs) s += '<line x1="' + X(g) + '" y1="' + y1 + '" x2="' + X(g) + '" y2="' + y0 + '" stroke="#dce8df" stroke-width="1"/>';
  for (g = ys; g < o.ymax; g += ys) s += '<line x1="' + x0 + '" y1="' + Y(g) + '" x2="' + x1 + '" y2="' + Y(g) + '" stroke="#dce8df" stroke-width="1"/>';
  (o.points || []).forEach(function (P) {
    s += '<circle cx="' + X(P[0]) + '" cy="' + Y(P[1]) + '" r="4" fill="' + FIG_ACC + '" stroke="' + FIG_INK + '" stroke-width="1"/>';
  });
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x1 + '" y2="' + y0 + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  s += '<polygon points="' + x1 + ',' + y0 + ' ' + (x1 - 9) + ',' + (y0 - 4) + ' ' + (x1 - 9) + ',' + (y0 + 4) + '" fill="' + FIG_INK + '"/>';
  s += '<line x1="' + x0 + '" y1="' + y0 + '" x2="' + x0 + '" y2="' + y1 + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  s += '<polygon points="' + x0 + ',' + y1 + ' ' + (x0 - 4) + ',' + (y1 + 9) + ' ' + (x0 + 4) + ',' + (y1 + 9) + '" fill="' + FIG_INK + '"/>';
  for (g = 0; g <= o.xmax; g += xs) s += '<line x1="' + X(g) + '" y1="' + y0 + '" x2="' + X(g) + '" y2="' + (y0 + 5) + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + X(g) + '" y="' + (y0 + 20) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + g + '</text>';
  for (g = ys; g <= o.ymax; g += ys) s += '<line x1="' + (x0 - 5) + '" y1="' + Y(g) + '" x2="' + x0 + '" y2="' + Y(g) + '" stroke="' + FIG_INK + '" stroke-width="1.5"/><text x="' + (x0 - 10) + '" y="' + Y(g) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="end" dominant-baseline="central">' + g + '</text>';
  s += '<text x="' + x1 + '" y="' + (y0 + 38) + '" font-size="13" font-style="italic" fill="' + FIG_INK + '" text-anchor="end">' + (o.xlab || "x") + '</text>';
  s += '<text x="' + fmt(x0 - 4, 1) + '" y="' + (y1 - 10) + '" font-size="13" font-style="italic" fill="' + FIG_INK + '" text-anchor="middle">' + (o.ylab || "y") + '</text>';
  return s + '</svg>';
}

// 1. L1, 8.4: solve a one-step equation, ax = b or x/a = b.
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u6-model-equation
// CONTEXT: u6-solve-context-problem
// CONTEXT: u6-solve-group-problem
E("u6-solve-one-step", 6, ["8.4"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var form = pick(["ax", "xa"]);
    var a = ri(2, 9), x = ri(2, 12), b = form === "ax" ? a * x : x;
    if (form === "xa") { b = x; x = a * b; } // equation x/a = b, solution x = a*b
    var solX = form === "ax" ? b / a : a * b;
    var eq = form === "ax" ? fmt(a) + "x = " + fmt(b) : "\\frac{x}{" + a + "} = " + fmt(b);
    var wrong = form === "ax" ? [b * a, b - a, b + a] : [b / a, b - a, b + a];
    var corr = fmt(solX);
    var dpA = (fmt(wrong[0]).split(".")[1] || "").length;
    var cands = wrong.map(function (w, wi) {
      return { t: (form === "xa" && wi === 1 && dpA > 0) ? fmtF(w, dpA) : fmt(w), fb: form === "ax" ? "That uses the wrong operation. To undo multiplying by " + a + ", divide both sides by " + a + "." : "That uses the wrong operation. To undo dividing by " + a + ", multiply both sides by " + a + "." };
    });
    var ds = u6pick3(corr, cands);
    if (!ds) continue;
    var steps = form === "ax"
      ? "\\begin{aligned} " + fmt(a) + "x &= " + fmt(b) + " \\\\ x &= " + fmt(b) + " \\div " + fmt(a) + " \\\\ x &= " + fmt(solX) + " \\end{aligned}"
      : "\\begin{aligned} \\frac{x}{" + a + "} &= " + fmt(b) + " \\\\ x &= " + fmt(b) + " \\times " + fmt(a) + " \\\\ x &= " + fmt(solX) + " \\end{aligned}";
    var sol = "Use the inverse operation on both sides: \\[ " + steps + " \\] So the solution is <b>\\(x = " + fmt(solX) + "\\)</b>.";
    return mcq("Solve the equation \\(" + eq + "\\). What is the value of \\(x\\)?",
      { t: corr, fb: "Correct. The inverse operation isolates x." }, ds, sol,
      { mode: "solve-one-step", form: form,shape:(form), a: a, b: b });
  }
  return mcq("Solve the equation \\(3x = 12\\). What is the value of \\(x\\)?",
    { t: "4", fb: "Correct. Divide both sides by 3." },
    [{ t: "36", fb: "That multiplies instead of dividing." }, { t: "9", fb: "That subtracts 3 instead of dividing by 3." }, { t: "15", fb: "That adds 3 instead of dividing by 3." }],
    "Divide both sides by 3: \\[ \\begin{aligned} 3x &= 12 \\\\ x &= 4 \\end{aligned} \\] So the solution is <b>\\(x = 4\\)</b>.", { mode: "solve-one-step-fallback" });
}, ["Think about what is being done to x, then use the opposite operation.", "For ax = b divide both sides by a; for x/a = b multiply both sides by a."]);

// 2. L1, 8.3: verify by substitution, find the value of the left side.
E("u6-verify-left-side", 6, ["8.3"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 7), b = ri(1, 9), xt = ri(2, 9);
    var c = a * xt + b;
    var claim = Math.random() < 0.5 ? xt : xt + pick([-2, -1, 1, 2]);
    if (claim <= 0) continue;
    var lhs = a * claim + b;
    var corr = fmt(lhs);
    var cands = [
      { t: fmt(c), fb: "That is the right side of the equation. The question asks for the left side after substituting x = " + claim + "." },
      { t: fmt(a + claim + b), fb: "That adds the numbers. The term " + fmt(a) + "x means " + a + " times x, not " + a + " plus x." },
      { t: fmt(a * claim), fb: "That works out " + fmt(a) + "x but forgets to add the " + fmt(b) + " that follows it." },
      { t: fmt(lhs + a), fb: "Check the multiplication: " + a + " times " + claim + " is " + fmt(a * claim) + ", then add " + fmt(b) + "." }
    ];
    var ds = u6pick3(corr, cands);
    if (!ds) continue;
    var verdict = claim === xt ? " and it equals the right side, " + fmt(c) + ", so x = " + claim + " checks out" : " and it does not equal the right side, " + fmt(c) + ", so x = " + claim + " is not the solution";
    var sol = "Substitute \\(x = " + claim + "\\) into the left side: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(a) + "(" + claim + ") + " + fmt(b) + " \\\\ &= " + fmt(a * claim) + " + " + fmt(b) + " \\\\ &= " + fmt(lhs) + " \\end{aligned} \\] The left side is <b>" + fmt(lhs) + "</b>" + verdict + ".";
    return mcq("To check a solution, substitute \\(x = " + claim + "\\) into the equation \\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\). What is the value of the left side?",
      { t: corr, fb: "Correct. Substitution replaces x, then the arithmetic gives the left side." }, ds, sol,
      { mode: "verify-left-side", a: a, b: b, claim: claim });
  }
  return mcq("To check a solution, substitute \\(x = 3\\) into the equation \\(2x + 4 = 10\\). What is the value of the left side?",
    { t: "10", fb: "Correct. 2(3) + 4 = 10." },
    [{ t: "6", fb: "That forgets to add the 4." }, { t: "9", fb: "That adds 2 + 3 + 4 instead of multiplying 2 by 3 first." }, { t: "12", fb: "Check the multiplication: 2 times 3 is 6, then add 4." }],
    "Substitute: \\[ \\begin{aligned} 2x + 4 &= 2(3) + 4 \\\\ &= 10 \\end{aligned} \\] The left side is <b>10</b>.", { mode: "verify-left-side-fallback" });
}, ["Substitution means replacing x with the given number everywhere x appears.", "Work out the multiplication first, then add."]);

// 3. L1, 7.2: build a table value from an equation.
E("u6-table-missing-value", 6, ["7.2"], 1, "gen", function () {
  var m = ri(2, 6), b = ri(1, 9), qx = ri(0, 4);
  var xs = [0, 1, 2, 3, 4];
  var ys = xs.map(function (x) { return m * x + b; });
  var shown = ys.map(function (y, i) { return i === qx ? "?" : fmt(y); });
  var ans = ys[qx];
  var sol = "Substitute each \\(x\\) value into \\(y = " + fmt(m) + "x + " + fmt(b) + "\\). For the missing entry, \\(x = " + qx + "\\): \\[ \\begin{aligned} y &= " + fmt(m) + "(" + qx + ") + " + fmt(b) + " \\\\ &= " + fmt(m * qx) + " + " + fmt(b) + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the missing table value is <b>" + fmt(ans) + "</b>.";
  var prompt = "A table of values is made from the equation \\(y = " + fmt(m) + "x + " + fmt(b) + "\\).<br>x: " + xs.join(", ") + "<br>y: " + shown.join(", ") + "<br>What is the missing y value?";
  return numq(prompt, ans, 0.01, sol, { mode: "table-missing-value", m: m, b: b, qx: qx });
}, ["Each y value comes from substituting its x value into the equation.", "Multiply the missing row's x value by the coefficient, then add the constant."]);

// 4. L2, 8.4, CR 3: solve ax + b = c symbolically (some fractional solutions).
E("u6-solve-two-step", 6, ["8.4"], 2, "gen", function () {
  var frac = Math.random() < 0.35;
  var a, b, x;
  if (frac) { a = pick([2, 4, 6, 8]); x = ri(1, 6) + 0.5; b = ri(1, 12); }
  else { a = ri(2, 9); x = ri(2, 13); b = ri(1, 14); }
  var c = a * x + b;
  var sol = "Undo the steps in reverse order: subtract first, then divide: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c) + " - " + fmt(b) + " \\\\ " + fmt(a) + "x &= " + fmt(a * x) + " \\\\ x &= " + fmt(a * x) + " \\div " + fmt(a) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] Check: \\(" + fmt(a) + "(" + fmt(x) + ") + " + fmt(b) + " = " + fmt(a * x) + " + " + fmt(b) + " = " + fmt(c) + "\\). So the solution is <b>\\(x = " + fmt(x) + "\\)</b>.";
  return numq("Solve the equation \\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\). What is the value of x?", x, 0.01, sol,
    { mode: "solve-two-step", a: a, b: b, frac: frac });
}, ["Undo what was done to x in reverse order: the added number comes off first.", "Subtract the constant from both sides, then divide both sides by the coefficient of x."]);

// 5. L2, 8.1: model a context with an equation of the form ax + b = c.
E("u6-model-equation", 6, ["8.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 9), b = ri(3, 20), x = ri(3, 12), c = a * x + b;
    if (a === b) continue;
    var ctx = pick([
      "A rink rental costs a $" + b + " booking fee plus $" + a + " for each hour. The total cost was $" + c + ". Let x be the number of hours rented.",
      "A ferry tour costs a $" + b + " harbour fee plus $" + a + " for each passenger. The total cost was $" + c + ". Let x be the number of passengers.",
      "A snow-clearing service charges a $" + b + " call-out fee plus $" + a + " for each driveway cleared. The total charge was $" + c + ". Let x be the number of driveways cleared."
    ]);
    var corr = "\\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\)";
    var ds = u6pick3(corr, [
      { t: "\\(" + fmt(b) + "x + " + fmt(a) + " = " + fmt(c) + "\\)", fb: "That swaps the fee and the per-unit charge. The fee is paid once, so it is not multiplied by x." },
      { t: "\\(" + fmt(a) + "(x + " + fmt(b) + ") = " + fmt(c) + "\\)", fb: "That multiplies the fee by " + a + " as well. The fee is paid once, not once per unit." },
      { t: "\\(\\frac{x}{" + a + "} + " + fmt(b) + " = " + fmt(c) + "\\)", fb: "That divides x by the per-unit charge. Each unit adds $" + a + ", so x is multiplied by " + a + "." },
      { t: "\\(" + fmt(a) + "x = " + fmt(c) + " + " + fmt(b) + "\\)", fb: "That moves the fee to the wrong side. In the model, the fee and the unit charges together make the total." }
    ]);
    if (!ds) continue;
    var sol = "The $" + b + " fee is paid once, and the $" + a + " charge is paid x times, for a total of $" + c + ": \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\end{aligned} \\] So the equation that models the problem is <b>" + corr + "</b>.";
    return mcq(ctx + " Which equation models this problem?",
      { t: corr, fb: "Correct. The per-unit charge multiplies x, the one-time fee stands alone, and together they equal the total." }, ds, sol,
      { mode: "model-equation", a: a, b: b, c: c });
  }
  return mcq("A rink rental costs a $10 booking fee plus $4 for each hour. The total cost was $34. Let x be the number of hours rented. Which equation models this problem?",
    { t: "\\(4x + 10 = 34\\)", fb: "Correct. The per-hour charge multiplies x and the fee stands alone." },
    [{ t: "\\(10x + 4 = 34\\)", fb: "That swaps the fee and the per-hour charge." }, { t: "\\(4(x + 10) = 34\\)", fb: "That multiplies the fee by 4 as well." }, { t: "\\(4x = 34 + 10\\)", fb: "That moves the fee to the wrong side." }],
    "The $4 charge is paid x times and the $10 fee once: \\[ \\begin{aligned} 4x + 10 &= 34 \\end{aligned} \\] So the model is <b>\\(4x + 10 = 34\\)</b>.", { mode: "model-equation-fallback" });
}, ["Decide which amount is paid once and which is paid for each unit.", "The amount paid for each unit multiplies x; the one-time amount is added once."]);

// 6. L2, 8.7, CR 3: solve a problem using a linear equation.
E("u6-solve-context-problem", 6, ["8.7"], 2, "gen", function () {
  var a = ri(2, 9), b = ri(4, 25), x = ri(3, 14), c = a * x + b;
  var ctx = pick([
    { q: "A school rents a bus for a field trip. The rental costs a $" + b + " booking fee plus $" + a + " for each kilometre driven. The total bill was $" + c + ". How many kilometres did the bus drive?", unit: "kilometres" },
    { q: "A community hall charges a $" + b + " setup fee plus $" + a + " for each table rented. A group paid $" + c + " in total. How many tables did the group rent?", unit: "tables" },
    { q: "A bike shop charges a $" + b + " service fee plus $" + a + " for each gear adjusted. A customer paid $" + c + " in total. How many gears were adjusted?", unit: "gears" }
  ]);
  var sol = "Let \\(x\\) be the number of " + ctx.unit + ". The fee is paid once and the $" + a + " charge is paid \\(x\\) times: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c - b) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] So the answer is <b>" + fmt(x) + " " + ctx.unit + "</b>.";
  return numq(ctx.q, x, 0.01, sol, { mode: "solve-context-problem", a: a, b: b, c: c, unit: ctx.unit });
}, ["Write an equation first: one-time fee plus per-unit charge times the unknown, equal to the total.", "Subtract the fee from the total, then divide what is left by the per-unit charge."]);

// 7. L2, 8.6: identify an error in a worked solution.
E("u6-identify-error", 6, ["8.6"], 2, "gen", function () {
  var type = pick(["add-instead", "divide-one-term", "distribute-part"]);
  if (type === "add-instead") {
    var a = ri(2, 8), b = a * ri(1, 2), x = ri(2, 11), c = a * x + b;
    var wrong = (c + b) / a;
    var prompt = "A student solves \\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\) and writes: \"" + fmt(a) + "x = " + fmt(c) + " + " + fmt(b) + ", so x = " + fmt(wrong) + ".\" What error did the student make?";
    var corr = "The student added " + fmt(b) + " to both sides instead of subtracting it.";
    var sol = "To undo adding " + fmt(b) + ", subtract " + fmt(b) + " from both sides: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c) + " - " + fmt(b) + " = " + fmt(c - b) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] So the error is <b>" + corr + "</b>";
    return mcq(prompt, { t: corr, fb: "Correct. The inverse of adding " + fmt(b) + " is subtracting " + fmt(b) + "." },
      [
        { t: "The student divided by " + fmt(a) + " too early, before dealing with the " + fmt(b) + ".", fb: "Look at the student's first line: the division step never happened. The change made to the " + fmt(b) + " is where the work goes wrong." },
        { t: "The student multiplied both sides by " + fmt(a) + " instead of dividing.", fb: "No multiplication by " + fmt(a) + " appears in the work. Compare the first line with the original equation." },
        { t: "There is no error; the student's answer is correct after all.", fb: "Check the answer by substitution: " + fmt(a) + "(" + fmt(wrong) + ") + " + fmt(b) + " does not equal " + fmt(c) + "." }
      ], sol, { mode: "identify-error-add", a: a, b: b });
  }
  if (type === "divide-one-term") {
    var a2 = ri(2, 8), b2 = a2 * ri(1, 2), x2 = ri(3, 11), c2 = a2 * x2 + b2;
    var prompt2 = "A student solves \\(" + fmt(a2) + "x + " + fmt(b2) + " = " + fmt(c2) + "\\) and writes: \"x + " + fmt(b2) + " = " + fmt(c2 / a2) + ", so x = " + fmt(c2 / a2 - b2) + ".\" What error did the student make?";
    var corr2 = "The student divided the " + fmt(a2) + "x term and the total by " + fmt(a2) + ", but did not divide the " + fmt(b2) + " term.";
    var sol2 = "Every term must be treated the same way. It is simpler to subtract first: \\[ \\begin{aligned} " + fmt(a2) + "x + " + fmt(b2) + " &= " + fmt(c2) + " \\\\ " + fmt(a2) + "x &= " + fmt(c2 - b2) + " \\\\ x &= " + fmt(x2) + " \\end{aligned} \\] So the error is <b>" + corr2 + "</b>";
    return mcq(prompt2, { t: corr2, fb: "Correct. Dividing only some terms by " + fmt(a2) + " changes the equation." },
      [
        { t: "The student subtracted " + fmt(b2) + " from one side only, not from both sides of the equation.", fb: "The student never subtracted " + fmt(b2) + " at all. Look at which terms were divided in the first line." },
        { t: "The student used the wrong variable in the final answer and in the working.", fb: "The variable is x throughout. The problem is in how the terms were divided." },
        { t: "There is no error in the student's work; dividing the terms in that way is valid and the answer is correct.", fb: "Check by substitution: " + fmt(a2) + "(" + fmt(c2 / a2 - b2) + ") + " + fmt(b2) + " does not equal " + fmt(c2) + "." }
      ], sol2, { mode: "identify-error-divide", a: a2, b: b2 });
  }
  var a3 = ri(2, 6), b3 = ri(2, 9), x3 = ri(2, 10), c3 = a3 * (x3 + b3);
  var prompt3 = "A student solves \\(" + fmt(a3) + "(x + " + fmt(b3) + ") = " + fmt(c3) + "\\) and writes: \"" + fmt(a3) + "x + " + fmt(b3) + " = " + fmt(c3) + ".\" What error did the student make?";
  var corr3 = "The student multiplied only the x term by " + fmt(a3) + " and left the " + fmt(b3) + " term unchanged.";
  var sol3 = "The distributive property multiplies every term inside the brackets: \\[ \\begin{aligned} " + fmt(a3) + "(x + " + fmt(b3) + ") &= " + fmt(c3) + " \\\\ " + fmt(a3) + "x + " + fmt(a3 * b3) + " &= " + fmt(c3) + " \\end{aligned} \\] So the error is <b>" + corr3 + "</b>";
  return mcq(prompt3, { t: corr3, fb: "Correct. The number outside the brackets multiplies both terms inside." },
    [
      { t: "The student added " + fmt(a3) + " and " + fmt(b3) + " instead of multiplying the terms inside the brackets.", fb: "No addition of " + fmt(a3) + " and " + fmt(b3) + " appears. One bracket term was multiplied and the other was not." },
      { t: "The student should have divided both sides by " + fmt(b3) + " first, before expanding the brackets.", fb: "Dividing by " + fmt(a3) + " first would be a valid start; dividing by " + fmt(b3) + " is not the issue in this work." },
      { t: "There is no error; expanding the brackets gives exactly that line.", fb: "Expanding gives " + fmt(a3) + "x + " + fmt(a3 * b3) + ", not " + fmt(a3) + "x + " + fmt(b3) + "." }
    ], sol3, { mode: "identify-error-distribute", a: a3, b: b3 });
}, ["Compare the student's first line with the original equation, term by term.", "Ask what the student did to each term, and whether the same was done to every term."]);

// 8. L2, 8.2: visual (tile/balance) representation of a solving step.
E("u6-visual-step", 6, ["8.2"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 6), b = ri(2, 12), x = ri(2, 11), c = a * x + b;
    var step = pick(["remove", "split"]);
    if (step === "remove") {
      var corr = "\\(" + fmt(a) + "x = " + fmt(c - b) + "\\)";
      var ds = u6pick3(corr, [
        { t: "\\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c - b) + "\\)", fb: "That removes the unit tiles from one side only. A balance stays level only when the same tiles leave both sides." },
        { t: "\\(" + fmt(a) + "x = " + fmt(c + b) + "\\)", fb: "That adds tiles to the right side. The picture removes " + fmt(b) + " unit tiles from each side." },
        { t: "\\(x = " + fmt(c - b) + "\\)", fb: "That skips a step. The bags are still closed at this stage, so the left side is still " + fmt(a) + "x." }
      ]);
      if (!ds) continue;
      var sol = "Removing " + fmt(b) + " unit tiles from both sides keeps the balance level: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c) + " - " + fmt(b) + " \\\\ " + fmt(a) + "x &= " + fmt(c - b) + " \\end{aligned} \\] So the picture after this step shows <b>" + corr + "</b>.";
      return mcq("A balance model shows " + fmt(a) + " closed bags (each holding x counters) and " + fmt(b) + " loose counters on the left pan, balanced by " + fmt(c) + " counters on the right pan. The next picture removes " + fmt(b) + " loose counters from each pan. Which equation does the next picture show?",
        { t: corr, fb: "Correct. The same removal on both sides gives " + fmt(a) + "x = " + fmt(c - b) + "." }, ds, sol,
        { mode: "visual-remove",shape:"visual-remove", a: a, b: b });
    }
    var tot = a * x, per = x;
    var corrS = "\\(x = " + fmt(x) + "\\)";
    var dsS = u6pick3(corrS, [
      { t: "\\(x = " + fmt(per + 1) + "\\)", fb: "Count again: " + fmt(tot) + " counters split into " + fmt(a) + " equal groups gives " + fmt(per) + " in each group." },
      { t: "\\(" + fmt(a) + "x = " + fmt(tot) + "\\)", fb: "That is the picture before splitting. After the split, each single bag stands alone." },
      { t: "\\(x = " + fmt(tot) + "\\)", fb: "That gives one bag all " + fmt(tot) + " counters. The counters are shared equally among " + fmt(a) + " bags." }
    ]);
    if (!dsS) continue;
    var solS = "The model splits " + fmt(tot) + " counters into " + fmt(a) + " equal groups, one group for each bag: \\[ \\begin{aligned} x &= " + fmt(tot) + " \\div " + fmt(a) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] So the final picture shows <b>" + corrS + "</b>.";
    return mcq("A balance model shows " + fmt(a) + " closed bags (each holding x counters) balanced by " + fmt(tot) + " counters. The final picture splits the counters into " + fmt(a) + " equal groups and matches one group with one bag. Which equation does the final picture show?",
      { t: corrS, fb: "Correct. Each bag matches one equal group of " + fmt(per) + " counters." }, dsS, solS,
      { mode: "visual-split",shape:"visual-split", a: a, c: tot });
  }
  return mcq("A balance model shows 3 closed bags (each holding x counters) and 4 loose counters on the left pan, balanced by 19 counters on the right pan. The next picture removes 4 loose counters from each pan. Which equation does the next picture show?",
    { t: "\\(3x = 15\\)", fb: "Correct. The same removal on both sides gives 3x = 15." },
    [{ t: "\\(3x + 4 = 15\\)", fb: "That removes counters from one side only." }, { t: "\\(3x = 23\\)", fb: "That adds counters instead of removing them." }, { t: "\\(x = 15\\)", fb: "The bags are still closed, so the left side is still 3x." }],
    "Removing 4 from both sides: \\[ \\begin{aligned} 3x + 4 &= 19 \\\\ 3x &= 15 \\end{aligned} \\] So the picture shows <b>\\(3x = 15\\)</b>.", { mode: "visual-remove-fallback" ,shape:"visual-remove"});
}, ["A balance picture changes the equation only when the same change is made on both sides.", "Match each part of the picture to a term: bags are x terms, loose counters are numbers."]);

// 9. L2, 8.5, CR 3: solve a(x + b) = c using the distributive property.
E("u6-solve-distributive", 6, ["8.5"], 2, "gen", function () {
  var a = ri(2, 7), b = ri(1, 10), x = ri(2, 13), c = a * (x + b);
  var sol = "Apply the distributive property first, then solve: \\[ \\begin{aligned} " + fmt(a) + "(x + " + fmt(b) + ") &= " + fmt(c) + " \\\\ " + fmt(a) + "x + " + fmt(a * b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c) + " - " + fmt(a * b) + " \\\\ " + fmt(a) + "x &= " + fmt(a * x) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] Check: \\(" + fmt(a) + "(" + fmt(x) + " + " + fmt(b) + ") = " + fmt(a) + "(" + fmt(x + b) + ") = " + fmt(c) + "\\). So the solution is <b>\\(x = " + fmt(x) + "\\)</b>.";
  return numq("Solve the equation \\(" + fmt(a) + "(x + " + fmt(b) + ") = " + fmt(c) + "\\). What is the value of x?", x, 0.01, sol,
    { mode: "solve-distributive", a: a, b: b });
}, ["The number outside the brackets multiplies every term inside the brackets.", "Expand the brackets first, then subtract and divide as usual."]);

// 10. L2, 8.4, CR 2: solve x/a + b = c.
E("u6-solve-div-plus", 6, ["8.4"], 2, "gen", function () {
  var a = ri(2, 8), b = ri(1, 12), d = ri(2, 11), x = a * d, c = d + b;
  var sol = "Subtract first, then undo the division by multiplying: \\[ \\begin{aligned} \\frac{x}{" + a + "} + " + fmt(b) + " &= " + fmt(c) + " \\\\ \\frac{x}{" + a + "} &= " + fmt(c) + " - " + fmt(b) + " \\\\ \\frac{x}{" + a + "} &= " + fmt(d) + " \\\\ x &= " + fmt(d) + " \\times " + fmt(a) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] Check: \\(\\frac{" + fmt(x) + "}{" + a + "} + " + fmt(b) + " = " + fmt(d) + " + " + fmt(b) + " = " + fmt(c) + "\\). So the solution is <b>\\(x = " + fmt(x) + "\\)</b>.";
  return numq("Solve the equation \\(\\frac{x}{" + a + "} + " + fmt(b) + " = " + fmt(c) + "\\). What is the value of x?", x, 0.01, sol,
    { mode: "solve-div-plus", a: a, b: b, d: d });
}, ["Work in reverse order: deal with the added number before the division.", "Subtract the constant from both sides, then multiply both sides by the divisor."]);

// 11. L1, 7.3: missing y value in an ordered pair (forward mode; split under ruling 18, Nov 9, 2026).
E("u6-missing-ordered-pair", 6, ["7.3"], 1, "gen", function () {
  var m = ri(2, 7), b = ri(-4, 9);
  var x = ri(1, 9), y = m * x + b;
  var sol = "Substitute \\(x = " + x + "\\) into the equation: \\[ \\begin{aligned} y &= " + fmt(m) + "(" + x + ")" + u6sgn(b) + " \\\\ &= " + fmt(m * x) + u6sgn(b) + " \\\\ &= " + fmt(y) + " \\end{aligned} \\] So the missing value in the pair \\((" + x + ", \\ ?)\\) is <b>" + fmt(y) + "</b>.";
  return numq("The ordered pair \\((" + x + ", \\ ?)\\) lies on the relation \\(y = " + fmt(m) + "x" + u6sgn(b) + "\\). What is the missing y value?", y, 0.01, sol,
    { mode: "missing-pair-y", m: m, b: b, x: x });
}, ["An ordered pair on a relation must satisfy its equation when the known value is substituted.", "Substitute the known coordinate, then solve the small equation that remains."]);

// 11b. L2, 7.3, CR 2: missing x value in an ordered pair (backward mode; split from u6-missing-ordered-pair under ruling 18, Nov 9, 2026).
E("u6-missing-ordered-pair-backward", 6, ["7.3"], 2, "gen", function () {
  var m = ri(2, 7), b = ri(-4, 9);
  var xt = ri(2, 10), yt = m * xt + b;
  var sol2 = "Substitute \\(y = " + yt + "\\) and solve for \\(x\\): \\[ \\begin{aligned} " + fmt(yt) + " &= " + fmt(m) + "x" + u6sgn(b) + " \\\\ " + fmt(yt) + (b >= 0 ? " - " + fmt(b) : " + " + fmt(-b)) + " &= " + fmt(m) + "x \\\\ " + fmt(yt - b) + " &= " + fmt(m) + "x \\\\ x &= " + fmt(xt) + " \\end{aligned} \\] So the missing value in the pair \\((?, " + fmt(yt) + ")\\) is <b>" + fmt(xt) + "</b>.";
  return numq("The ordered pair \\((?, " + fmt(yt) + ")\\) lies on the relation \\(y = " + fmt(m) + "x" + u6sgn(b) + "\\). What is the missing x value?", xt, 0.01, sol2,
    { mode: "missing-pair-x", m: m, b: b, yt: yt });
}, ["An ordered pair on a relation must satisfy its equation when the known value is substituted.", "Substitute the known coordinate, then solve the small equation that remains."]);

// 12. L2, 7.1: describe the relationship shown in a graph of discrete points.
E("u6-describe-graph", 6, ["7.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var ctx = pick([
      { xl: "guests", yl: "cost ($)", thing: "total cost in dollars", per: "guest" },
      { xl: "hours", yl: "distance (km)", thing: "distance in kilometres", per: "hour" },
      { xl: "weeks", yl: "savings ($)", thing: "savings in dollars", per: "week" }
    ]);
    var b = ri(0, 8), m = ri(2, 6);
    var xmax = 5, ymax = b + m * xmax;
    var pts = []; for (var k = 0; k <= xmax; k++) pts.push([k, b + m * k]);
    var corr = "As the x value grows by 1, the " + ctx.thing + " grows by " + fmt(m) + ", starting from " + fmt(b) + ".";
    var ds = u6pick3(corr, [
      { t: "As the x value grows by 1, the " + ctx.thing + " grows by " + fmt(b) + ", starting from " + fmt(m) + ".", fb: "That swaps the start and the step. The first point sits at " + fmt(b) + ", and neighbouring points rise by " + fmt(m) + "." },
      { t: "As the x value grows by 1, the " + ctx.thing + " grows by " + fmt(m + 1) + ", starting from " + fmt(b) + ".", fb: "The start is right, but compare two neighbouring points: the rise is " + fmt(m) + ", not " + fmt(m + 1) + "." },
      { t: "As the x value grows by 1, the " + ctx.thing + " shrinks by " + fmt(m) + ", starting from " + fmt(b) + ".", fb: "The points rise as x grows, so the values grow; they do not shrink." },
      { t: "As the x value grows by " + fmt(m) + ", the " + ctx.thing + " grows by 1, starting from " + fmt(b) + ".", fb: "That reverses the roles of the step and the x change. Read across one step in x and check the rise in y." }
    ]);
    if (!ds) continue;
    var sol = "Read the first point and the rise between neighbouring points: \\[ \\begin{aligned} \\text{start} &= " + fmt(b) + " \\\\ \\text{step} &= " + fmt(b + m) + " - " + fmt(b) + " = " + fmt(m) + " \\end{aligned} \\] So the relationship is <b>" + corr + "</b>";
    var q = mcq("The graph shows a linear relation as separate points. The x-axis is measured in " + ctx.xl + " and the y-axis in " + ctx.yl + ". Which sentence describes the relationship between the variables?",
      { t: corr, fb: "Correct. The first point gives the start and the steady rise gives the step." }, ds, sol,
      { mode: "describe-graph", b: b, m: m, ctx: ctx.xl });
    q.figure = u6graphPts({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, points: pts });
    return q;
  }
  var qf = mcq("The graph shows a linear relation as separate points. The x-axis is measured in hours and the y-axis in distance (km). Which sentence describes the relationship between the variables?",
    { t: "As the x value grows by 1, the distance in kilometres grows by 3, starting from 2.", fb: "Correct. The first point gives the start and the steady rise gives the step." },
    [{ t: "As the x value grows by 1, the distance in kilometres grows by 2, starting from 3.", fb: "That swaps the start and the step." }, { t: "As the x value grows by 1, the distance in kilometres grows by 4, starting from 2.", fb: "The rise between neighbouring points is 3, not 4." }, { t: "As the x value grows by 1, the distance in kilometres shrinks by 3, starting from 2.", fb: "The points rise, so the values grow." }],
    "The first point is 2 and neighbouring points rise by 3, so the relationship is <b>as x grows by 1, the distance grows by 3, starting from 2</b>.", { mode: "describe-graph-fallback" });
  var pf = []; for (var k2 = 0; k2 <= 5; k2++) pf.push([k2, 2 + 3 * k2]);
  qf.figure = u6graphPts({ xmax: 5, ymax: 17, xlab: "hours", ylab: "distance (km)", points: pf });
  return qf;
}, ["Start with the point where x is 0: that is the starting value of the relation.", "Compare two neighbouring points to find how much y changes for each step of 1 in x."]);

// 13. L2, 7.4: construct the graph (choose the correct set of plotted points) for an equation.
E("u6-construct-graph-points", 6, ["7.4"], 1, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var m = ri(2, 6), b = ri(1, 8);
    if (m === b) continue;
    var win = pick([[0, 1, 2, 3], [1, 2, 3, 4], [0, 1, 2, 3, 4], [2, 3, 4, 5]]);
    function setStr(mm, bb) { var p = []; for (var k = 0; k < win.length; k++) p.push("(" + win[k] + ", " + fmt(mm * win[k] + bb) + ")"); return p.join(", "); }
    var corr = setStr(m, b);
    var ds = u6pick3(corr, [
      { t: setStr(b, m), fb: "That set comes from swapping the step and the start. Check the point where x = 0: its y value should be " + fmt(b) + "." },
      { t: setStr(m, -b), fb: "That set subtracts the start value. At x = 0 the equation gives y = " + fmt(b) + ", a positive value." },
      { t: setStr(m + 1, b), fb: "That set uses a step of " + fmt(m + 1) + ". The equation's step is the number multiplying x, which is " + fmt(m) + "." },
      { t: setStr(m, b + m), fb: "That set starts one step too high. At x = 0 the y value is the start, " + fmt(b) + ", not " + fmt(b + m) + "." }
    ]);
    if (!ds) continue;
    var lines = win.map(function (xv) { return "x=" + xv + "&:\\ y = " + fmt(m * xv + b); }).join(" \\\\ ");
    var sol = "Substitute each \\(x\\) value into \\(y = " + fmt(m) + "x + " + fmt(b) + "\\): \\[ \\begin{aligned} " + lines + " \\end{aligned} \\] Plotting those values gives the point set <b>" + corr + "</b>.";
    return mcq("A graph of the relation \\(y = " + fmt(m) + "x + " + fmt(b) + "\\) is constructed by plotting points for \\(x = " + win.join(", ") + "\\). Which set of points is plotted?",
      { t: corr, fb: "Correct. Each point comes from substituting its x value into the equation." }, ds, sol,
      { mode: "construct-graph-points", m: m, b: b });
  }
  return mcq("A graph of the relation \\(y = 2x + 3\\) is constructed by plotting points for \\(x = 0, 1, 2, 3\\). Which set of points is plotted?",
    { t: "(0, 3), (1, 5), (2, 7), (3, 9)", fb: "Correct. Each point comes from substituting its x value into the equation." },
    [{ t: "(0, 2), (1, 5), (2, 8), (3, 11)", fb: "That set swaps the step and the start." }, { t: "(0, -3), (1, -1), (2, 1), (3, 3)", fb: "That set subtracts the start value." }, { t: "(0, 3), (1, 6), (2, 9), (3, 12)", fb: "That set uses a step of 3 instead of 2." }],
    "Substitute each x value: \\[ \\begin{aligned} x=0&:\\ y = 3 \\\\ x=1&:\\ y = 5 \\\\ x=2&:\\ y = 7 \\\\ x=3&:\\ y = 9 \\end{aligned} \\] The plotted set is <b>(0, 3), (1, 5), (2, 7), (3, 9)</b>.", { mode: "construct-graph-points-fallback" });
}, ["Build the points one at a time by substituting x = 0, 1, 2, 3 into the equation.", "The point at x = 0 always has y equal to the start value in the equation."]);

// 14. L3, 8.7, CR 3: a problem in the a(x + b) = c form.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.7 lists the form a(x + b) = c outright among the equations students solve a problem with; the groups wrapper deals exactly that named form. Indicator-wording ceiling.
// LEVELBASIS: u6-solve-group-problem=model a groups problem as a(x + b) = c and solve (8.7)
E("u6-solve-group-problem", 6, ["8.7"], 2, "gen", function () {
  var a = ri(3, 6), b = ri(1, 4), x = ri(4, 15), c = a * (x + b);
  var ctx = pick([
    { q: "A school books " + a + " vans for a trip. Each van carries x students and " + b + " teachers. In total, " + c + " people are travelling. How many students are in each van?", unit: "students" },
    { q: "A coach packs " + a + " identical kits. Each kit holds x pucks and " + b + " rolls of tape. In total, the kits hold " + c + " items. How many pucks are in each kit?", unit: "pucks" },
    { q: "A baker fills " + a + " boxes. Each box holds x muffins and " + b + " cookies. In total, the boxes hold " + c + " baked items. How many muffins are in each box?", unit: "muffins" }
  ]);
  var sol = "Let \\(x\\) be the number of " + ctx.unit + " in each group. Each of the " + a + " groups holds \\(x + " + b + "\\) items: \\[ \\begin{aligned} " + fmt(a) + "(x + " + fmt(b) + ") &= " + fmt(c) + " \\\\ " + fmt(a) + "x + " + fmt(a * b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(a * x) + " \\\\ x &= " + fmt(x) + " \\end{aligned} \\] So there are <b>" + fmt(x) + " " + ctx.unit + "</b> in each group.";
  return numq(ctx.q, x, 0.01, sol, { mode: "solve-group-problem", a: a, b: b, unit: ctx.unit });
}, ["Each group holds the unknown amount plus the fixed extra, and there are several identical groups.", "Write the equation with brackets, expand, then subtract and divide."]);

// 15. L3, 7.3, CR 2: extend a graphed discrete relation to a missing ordered pair.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 7.3 names determining the missing value in an ordered pair for a given equation; the deal reads the start and the step off the graphed points and extends the taught pattern to the asked x. Indicator-wording ceiling.
// LEVELBASIS: u6-graph-extend-pair=extend a graphed linear pattern to a missing ordered pair value (7.3)
E("u6-graph-extend-pair", 6, ["7.3"], 2, "gen", function () {
  var ctx = pick([
    { xl: "crates", yl: "bottles", thing: "bottles" },
    { xl: "days", yl: "laps", thing: "laps" },
    { xl: "bags", yl: "marbles", thing: "marbles" }
  ]);
  var b = ri(1, 9), m = ri(2, 5), xmax = 4, xq = ri(6, 9);
  var ymax = b + m * xmax, ans = b + m * xq;
  var pts = []; for (var k = 0; k <= xmax; k++) pts.push([k, b + m * k]);
  var sol = "The points follow a steady pattern with start " + fmt(b) + " and step " + fmt(m) + ", so the relation is \\(y = " + fmt(m) + "x + " + fmt(b) + "\\). Extend it to \\(x = " + xq + "\\): \\[ \\begin{aligned} y &= " + fmt(m) + "(" + xq + ") + " + fmt(b) + " \\\\ &= " + fmt(m * xq) + " + " + fmt(b) + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the missing value in the pair \\((" + xq + ", \\ ?)\\) is <b>" + fmt(ans) + "</b>.";
  var q = numq("The graph shows a linear relation as separate points. The x-axis is measured in " + ctx.xl + " and the y-axis in " + ctx.yl + ". The pattern continues in the same way. What is the missing y value in the ordered pair (" + xq + ", ?)?", ans, 0.01, sol,
    { mode: "graph-extend-pair", b: b, m: m, xq: xq, ctx: ctx.xl });
  q.figure = u6graphPts({ xmax: xmax, ymax: ymax, xlab: ctx.xl, ylab: ctx.yl, points: pts });
  return q;
}, ["Work out the pattern from the plotted points first: a start value and a steady step.", "Build the equation from the start and step, then substitute the given x value."]);

// 16. L3, 8.3: verify a claimed solution by substitution and judge the conclusion.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 8.3 names verifying the solution to a given linear equation; the verdict follows from the taught substitution check, and the true solution carried in the key comes from the unit's standard two-step solve. The wrong claim is the standard check this indicator teaches, not a fresh flaw the student must diagnose. Indicator-wording ceiling and error-framing principle.
// LEVELBASIS: u6-verify-conclusion=verify a claimed solution by substitution and state the correct solution (8.3)
E("u6-verify-conclusion", 6, ["8.3"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(2, 8), b = ri(1, 12), xt = ri(2, 12), c = a * xt + b;
    var claim = xt + pick([-3, -2, -1, 1, 2, 3]);
    if (claim <= 0) continue;
    var lhs = a * claim + b;
    var corr = "The check gives a left side of " + fmt(lhs) + ", not " + fmt(c) + ", so x = " + claim + " is not the solution; the solution is x = " + fmt(xt) + ".";
    var ds = u6pick3(corr, [
      { t: "The check gives a left side of " + fmt(lhs) + ", which matches " + fmt(c) + ", so x = " + claim + " is the solution and the claim is correct.", fb: "Compare the two sides: the left side works out to " + fmt(lhs) + " and the right side is " + fmt(c) + ". They are not equal." },
      { t: "The check gives a left side of " + fmt(c) + ", so x = " + claim + " is the solution; no further work is needed.", fb: "That states the right side as the result of the check without doing the substitution. Work out " + fmt(a) + "(" + claim + ") + " + fmt(b) + " first." },
      { t: "Substitution cannot check this equation, so the claim must be accepted as it stands.", fb: "Substitution checks any equation: replace x with the claimed value and compare the two sides." },
      { t: "The check gives a left side of " + fmt(lhs + a) + ", so the solution is x = " + fmt(claim) + " after all, and the claim was right all along.", fb: "Recheck the multiplication: " + fmt(a) + " times " + claim + " is " + fmt(a * claim) + ", and adding " + fmt(b) + " gives " + fmt(lhs) + "." }
    ]);
    if (!ds) continue;
    var sol = "Substitute the claimed value and compare the sides: \\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(a) + "(" + claim + ") + " + fmt(b) + " \\\\ &= " + fmt(lhs) + " \\\\ " + fmt(lhs) + " &\\ne " + fmt(c) + " \\end{aligned} \\] Solving the equation gives \\(x = " + fmt(xt) + "\\), since \\(" + fmt(a) + "(" + fmt(xt) + ") + " + fmt(b) + " = " + fmt(c) + "\\). So the correct conclusion is <b>" + corr + "</b>";
    return mcq("A student claims that \\(x = " + claim + "\\) is the solution of \\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\) and checks it by substitution. Which conclusion is correct?",
      { t: corr, fb: "Correct. The substituted left side does not match the right side, so the claim fails the check." }, ds, sol,
      { mode: "verify-conclusion", a: a, b: b, claim: claim });
  }
  return mcq("A student claims that \\(x = 5\\) is the solution of \\(3x + 2 = 14\\) and checks it by substitution. Which conclusion is correct?",
    { t: "The check gives a left side of 17, not 14, so x = 5 is not the solution; the solution is x = 4.", fb: "Correct. 3(5) + 2 = 17, which does not equal 14." },
    [{ t: "The check gives a left side of 17, which matches 14, so x = 5 is the solution and the claim is correct.", fb: "17 and 14 are not equal, so the claim fails." }, { t: "The check gives a left side of 14, so x = 5 is the solution; no further work is needed.", fb: "Work out 3(5) + 2: it is 17, not 14." }, { t: "Substitution cannot check this equation, so the claim must be accepted as it stands.", fb: "Substitution checks any equation." }],
    "Substitute: \\[ \\begin{aligned} 3x + 2 &= 3(5) + 2 \\\\ &= 17 \\\\ 17 &\\ne 14 \\end{aligned} \\] So the correct conclusion is <b>x = 5 is not the solution; the solution is x = 4</b>.", { mode: "verify-conclusion-fallback" });
}, ["A check by substitution compares the worked-out left side with the right side.", "Do the substitution yourself first, then judge each conclusion against your numbers."]);

/* Bimodal build additions (Nov 19, 2026): two selected-response generators for Unit 6, on the thinnest indicators 8.6 and 7.1. SME-flagged for the specialist pass. */
E("u6-add-correct-first-step", 6, ["8.6"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var a = ri(3, 8), b = ri(2, 9), x = ri(4, 9);
    if (b === a) continue;
    var ax = a * x, c = ax + b;
    if (ax < 10 || c + b > 99) continue;
    var name = pick(["Liam", "Noor", "Ethan", "Priya", "Marcus", "Sofia"]);
    var keyT = fmt(a) + "x = " + fmt(ax);
    var sol = "The first line adds " + fmt(b) + " to the right side. To undo adding " + fmt(b) + ", subtract " + fmt(b) + " from both sides instead.\\[ \\begin{aligned} " + fmt(a) + "x + " + fmt(b) + " &= " + fmt(c) + " \\\\ " + fmt(a) + "x &= " + fmt(c) + " - " + fmt(b) + " \\\\ " + fmt(a) + "x &= " + fmt(ax) + " \\end{aligned} \\] So the first line should be <b>" + keyT + "</b>.";
    return mcq(name + " solves the equation \\(" + fmt(a) + "x + " + fmt(b) + " = " + fmt(c) + "\\). The first line of the work is \\(" + fmt(a) + "x = " + fmt(c + b) + "\\). That line is wrong. Which equation should the first line be?",
      { t: keyT, fb: "Correct. Subtracting " + fmt(b) + " from both sides gives " + fmt(c) + " - " + fmt(b) + " = " + fmt(ax) + "." },
      [{ t: fmt(a) + "x = " + fmt(c + b), fb: "That is the line with the error. It adds " + fmt(b) + " to the right side instead of subtracting it." },
       { t: fmt(a) + "x = " + fmt(c), fb: "That leaves the right side unchanged. The " + fmt(b) + " must be subtracted from both sides, not ignored." },
       { t: fmt(b) + "x = " + fmt(ax), fb: "That changes the coefficient of x. The coefficient stays " + fmt(a) + "; only the constant moves." }],
      sol, { mode: "correct-first-step", a: a, b: b });
  }
  return mcq("Liam solves the equation \\(3x + 4 = 19\\). The first line of the work is \\(3x = 23\\). That line is wrong. Which equation should the first line be?",
    { t: "3x = 15", fb: "Correct. Subtracting 4 from both sides gives 19 - 4 = 15." },
    [{ t: "3x = 23", fb: "That is the line with the error." }, { t: "3x = 19", fb: "That leaves the right side unchanged." }, { t: "4x = 15", fb: "That changes the coefficient of x." }],
    "To undo adding 4, subtract 4 from both sides.\\[ \\begin{aligned} 3x + 4 &= 19 \\\\ 3x &= 15 \\end{aligned} \\] So the first line should be <b>3x = 15</b>.",
    { mode: "correct-first-step-fallback" });
}, ["Look at what the first line did to the constant on the left side.", "Undo adding a constant by subtracting it from both sides."]);

E("u6-add-table-describe", 6, ["7.1"], 2, "gen", function () {
  for (var att = 0; att < 300; att++) {
    var m = ri(2, 6), b = ri(1, 9);
    if (m === b) continue;
    var ctx = pick([
      { xp: "number of hours", yp: "distance in kilometres" },
      { xp: "number of crates", yp: "number of bottles" },
      { xp: "number of bags", yp: "number of marbles" },
      { xp: "number of days", yp: "height in centimetres" },
      { xp: "number of tickets", yp: "total cost in dollars" }
    ]);
    function sent(step, start, verb) { return "As the " + ctx.xp + " grows by 1, the " + ctx.yp + " " + verb + " by " + fmt(step) + ", starting from " + fmt(start) + "."; }
    var keyT = sent(m, b, "grows");
    var prompt = "A table shows a linear relation. When x is 0, y is " + fmt(b) + ". When x is 1, y is " + fmt(b + m) + ". When x is 2, y is " + fmt(b + 2 * m) + ". When x is 3, y is " + fmt(b + 3 * m) + ". The x values count the " + ctx.xp + ", and the y values give the " + ctx.yp + ". Which sentence describes the relationship?";
    var sol = "The value at x = 0 is the start, which is " + fmt(b) + ". Neighbouring y values rise by " + fmt(b + m) + " - " + fmt(b) + " = " + fmt(m) + " each time x grows by 1. So the sentence that describes the relationship is <b>" + keyT + "</b>";
    return mcq(prompt,
      { t: keyT, fb: "Correct. The start is the value at x = 0, and the step is the steady rise in y." },
      [{ t: sent(b, m, "grows"), fb: "That swaps the start and the step. The start is the value at x = 0, which is " + fmt(b) + "." },
       { t: sent(m + 1, b, "grows"), fb: "That step is too large. Neighbouring y values rise by " + fmt(m) + ", not " + fmt(m + 1) + "." },
       { t: sent(m, b, "shrinks"), fb: "The y values rise as x grows, so the relationship grows rather than shrinks." }],
      sol, { mode: "table-describe", m: m, b: b });
  }
  return mcq("A table shows a linear relation. When x is 0, y is 2. When x is 1, y is 5. When x is 2, y is 8. When x is 3, y is 11. The x values count the number of hours, and the y values give the distance in kilometres. Which sentence describes the relationship?",
    { t: "As the number of hours grows by 1, the distance in kilometres grows by 3, starting from 2.", fb: "Correct. The start is 2 and the step is 3." },
    [{ t: "As the number of hours grows by 1, the distance in kilometres grows by 2, starting from 3.", fb: "That swaps the start and the step." },
     { t: "As the number of hours grows by 1, the distance in kilometres grows by 4, starting from 2.", fb: "That step is too large." },
     { t: "As the number of hours grows by 1, the distance in kilometres shrinks by 3, starting from 2.", fb: "The y values rise, so the relationship grows." }],
    "The value at x = 0 is the start, which is 2. Neighbouring y values rise by 3 each time. So the sentence that describes the relationship is <b>As the number of hours grows by 1, the distance in kilometres grows by 3, starting from 2.</b>",
    { mode: "table-describe-fallback" });
}, ["Start with the value where x is 0: that is the starting value of the relation.", "Compare two neighbouring y values to find how much y changes for each step of 1 in x."]);

/* ----- bank-u7.js ----- */
// Math 8 Unit 7 Data Analysis and Probability question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 2952 to 3482).
// CRMARKS: u7-apparent-height-ratio=2
// CRMARKS: u7-apply-rule-percent=2
// CRMARKS: u7-fix-the-graph=2
// CRMARKS: u7-name-the-trick=3
// CRMARKS: u7-same-colour-twice=3
// CRMARKS: u7-two-draws-percent=3
// CRMARKS: u7-two-spinners-decimal=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u7-choose-graph-basic=2
// CRMARKS: u7-product-rule-intro=2
// CRMARKS: u7-misleading-format=2
// CRMARKS: u7-deep-critique=3
// CRMARKS: u7-add-choose-graph-gen=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u7-choose-graph-basic=a
// BIMODAL: u7-product-rule-intro=a
// BIMODAL: u7-misleading-format=b
// BIMODAL: u7-deep-critique=b
// BIMODAL: u7-add-choose-graph-gen=a
/* Unit 7: Data Analysis and Probability */
// Unit 7: Data Analysis and Probability (Math 8, NL). Entries only; helpers prefixed u7.

function u7gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u7red(n, d) { var g = u7gcd(n, d); return [n / g, d / g]; }
function u7frac(n, d) { var r = u7red(n, d); return "\\(" + FR(r[0], r[1]) + "\\)"; }

// Simple bar chart. If base > 0 the vertical axis is truncated, which is the
// deliberate flaw several critique entries ask about.
function u7bars(labels, vals, base, top) {
  var W = 320, H = 214, x0 = 48, yb = 176, yt = 30, ph = yb - yt;
  var n = vals.length, slot = (W - x0 - 10) / n, bw = Math.min(56, slot * 0.58);
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar graph">';
  var ticks = [base, (base + top) / 2, top];
  for (var i = 0; i < ticks.length; i++) {
    var ty = yb - (ticks[i] - base) / (top - base) * ph;
    out += '<line x1="' + x0 + '" y1="' + fmt(ty, 1) + '" x2="' + (W - 6) + '" y2="' + fmt(ty, 1) + '" stroke="' + FIG_INK + '" stroke-width="0.7"/>';
    out += '<text x="' + (x0 - 5) + '" y="' + fmt(ty, 1) + '" font-size="11" fill="' + FIG_INK + '" text-anchor="end" dominant-baseline="central">' + fmt(ticks[i]) + '</text>';
  }
  out += '<line x1="' + x0 + '" y1="' + yt + '" x2="' + x0 + '" y2="' + yb + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  out += '<line x1="' + x0 + '" y1="' + yb + '" x2="' + (W - 6) + '" y2="' + yb + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  for (var j = 0; j < n; j++) {
    var bh = (vals[j] - base) / (top - base) * ph;
    var bx = x0 + slot * j + (slot - bw) / 2;
    out += '<rect x="' + fmt(bx, 1) + '" y="' + fmt(yb - bh, 1) + '" width="' + fmt(bw, 1) + '" height="' + fmt(bh, 1) + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="1.6"/>';
    out += '<text x="' + fmt(bx + bw / 2, 1) + '" y="' + fmt(yb - bh - 10, 1) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + vals[j] + '</text>';
    out += '<text x="' + fmt(bx + bw / 2, 1) + '" y="' + (yb + 15) + '" font-size="12" fill="' + FIG_INK + '" text-anchor="middle">' + labels[j] + '</text>';
  }
  return out + '</svg>';
}

// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u7-same-data-two-graphs
// CONTEXT: u7-choose-graph-basic
// CONTEXT: u7-advantages-disadvantages
// CONTEXT: u7-misleading-format
// CONTEXT: u7-name-the-trick
// CONTEXT: u7-false-conclusion
// CONTEXT: u7-fix-the-graph
// CONTEXT: u7-two-spinners-decimal
// CONTEXT: u7-apparent-height-ratio
// CONTEXT: u7-deep-critique
// CONTEXT: u7-add-choose-graph-gen
E("u7-same-data-two-graphs", 7, ["11.1"], 1, "var", varset([
  function(){
    return mcq("Sixty students chose a hot lunch. The same results are shown in a circle graph and in a bar graph. Which statement compares the two graphs correctly?",
      {t:"The circle graph shows each choice as a share of all 60 lunches, while the bar graph makes the exact count for each choice easier to compare", fb:"Right: a circle graph stresses shares of a whole, and a bar graph stresses exact values category by category."},
      [{t:"The circle graph shows the exact count for each choice, while the bar graph shows each choice as a share of the whole group of students", fb:"That is backwards: shares of a whole belong to the circle graph, and exact counts belong to the bar graph."},
       {t:"The bar graph shows how the choices changed over the whole school year, while the circle graph shows the count for each choice the students made", fb:"Neither graph shows change over time here; the data are one set of lunch choices, not a time series."},
       {t:"The circle graph compares the choices of two different classes in the school, while the bar graph shows only the total for one class on its own", fb:"Both graphs show the same 60 students; comparing two groups would need a double bar graph."}],
      "For the same data, each graph highlights different information: the circle graph shows <b>shares of the whole</b>, while the bar graph shows <b>exact counts that are easy to compare</b>.",
      {mode:"compare-lunch"});
  },
  function(){
    return mcq("The number of ferry crossings each month for a year is shown in a line graph and in a bar graph. Which statement compares the two graphs correctly?",
      {t:"The line graph shows the rise and fall pattern across the year clearly, while the bar graph makes it easier to read the count for one single month", fb:"Right: a line graph stresses the pattern over time, and separated bars stress individual monthly values."},
      [{t:"The line graph shows each month as a share of the whole year's crossings, while the bar graph shows the rise and fall pattern across the months of the year", fb:"Shares of a whole belong to a circle graph, and the pattern over time belongs to the line graph."},
       {t:"The bar graph connects the months to prove crossings caused the pattern, while the line graph hides every monthly count of crossings for the whole year", fb:"A line graph does not prove a cause, and its points still sit at the monthly counts."},
       {t:"The line graph compares two ferry routes side by side on the same map, while the bar graph shows only the busier of the two routes", fb:"Both graphs show the same single route; side by side comparison of two routes would need a double bar graph."}],
      "For the same data, the line graph highlights <b>the pattern of change over the year</b>, while the bar graph highlights <b>the value for each individual month</b>.",
      {mode:"compare-ferry"});
  },
  function(){
    return mcq("Club membership is shown in a double bar graph, with one bar for Grade 7 and one for Grade 8 in each club, and in a single bar graph of club totals. Which statement compares the two graphs correctly?",
      {t:"The double bar graph compares the two grades inside each club, while the single bar graph shows club totals but hides how each total splits by grade", fb:"Right: paired bars keep the grade split visible, and a single total bar loses that split."},
      [{t:"The single bar graph compares the two grades inside each club, while the double bar graph shows only club totals and hides how the grades split", fb:"That is backwards: the paired bars carry the grade comparison, and the single bars carry only totals."},
       {t:"The double bar graph shows each club as a share of all the members in both grades, while the single bar graph shows change over time in the clubs", fb:"Shares of a whole belong to a circle graph, and neither of these graphs shows change over time."},
       {t:"The single bar graph is misleading because its totals are invented numbers, while the double bar graph uses the real counts for both grades in the school", fb:"Both graphs use the same real counts; they simply highlight different comparisons."}],
      "For the same data, the double bar graph highlights <b>the Grade 7 and Grade 8 comparison inside each club</b>, while the single bar graph highlights <b>club totals only</b>.",
      {mode:"compare-clubs"});
  },
  function(){
    return mcq("Books borrowed in a week are shown in a pictograph, where one book symbol stands for 10 books, and in a bar graph. Which statement compares the two graphs correctly?",
      {t:"The pictograph catches the eye and gives a quick sense of size, while the bar graph gives exact values more easily when counts are not multiples of 10", fb:"Right: pictures are inviting but force part symbols, while a scaled bar axis reads exact values cleanly."},
      [{t:"The pictograph gives exact values more easily for every class in the school, while the bar graph can only show rough sizes for each of the classes", fb:"That is backwards: part symbols make pictograph values rough, and the bar axis gives the exact values."},
       {t:"The bar graph shows each class as a share of all the books borrowed in the week, while the pictograph shows how borrowing changed over the days of the week", fb:"Shares of a whole belong to a circle graph, and neither graph here is built to show change over time."},
       {t:"The pictograph compares two different weeks side by side in the library, while the bar graph shows only the slower of the two weeks", fb:"Both graphs show the same week; side by side comparison would need a double bar graph."}],
      "For the same data, the pictograph highlights <b>a quick, eye catching sense of size</b>, while the bar graph highlights <b>exact values</b>.",
      {mode:"compare-books"});
  }
]), ["Ask what each graph is built to stress: shares of a whole, exact values, change over time, or a comparison between groups.", "Match each graph type to its strength first, then check the statement against both halves."]);

E("u7-choose-graph-basic", 7, ["11.3"], 1, "var", varset([
  function(){
    return mcq("A class records the outdoor temperature every hour during one school day and wants to show how it changed. Which graph is the best choice?",
      {t:"Line graph, because the data show change over time", fb:"Right: points joined in time order make rises and falls easy to follow."},
      [{t:"Circle graph, because the data show change over time", fb:"A circle graph shows shares of a whole, not how a value moves from hour to hour."},
       {t:"Pictograph, because the data show change over time", fb:"A pictograph compares amounts with pictures; it does not trace change over time well."},
       {t:"Double bar graph, because the data show change over time", fb:"A double bar graph compares two groups; there is only one temperature record here."}],
      "Data collected over time are shown best with a <b>line graph</b>, because the joined points display the change directly.",
      {mode:"choose-temperature"});
  },
  function(){
    return mcq("A student wants to show how her 20 dollars of allowance is split among snacks, savings and games. Which graph is the best choice?",
      {t:"Circle graph, because the parts add up to one whole amount of money", fb:"Right: each slice is a share of the same 20 dollars, which is what a circle graph shows."},
      [{t:"Line graph, because the parts add up to one whole amount of money", fb:"A line graph shows change over time; nothing here changes over time."},
       {t:"Bar graph, because the parts add up to one whole amount of money", fb:"A bar graph compares separate amounts well, but shares of one whole are the circle graph strength."},
       {t:"Pictograph, because the parts add up to one whole amount of money", fb:"A pictograph compares counts with pictures; it does not show shares of a whole clearly."}],
      "When the parts make up one whole, a <b>circle graph</b> is the best choice, because each slice shows a share of the 20 dollars.",
      {mode:"choose-allowance"});
  },
  function(){
    return mcq("A teacher wants to compare how many students joined each of five different lunch clubs. Which graph is the best choice?",
      {t:"Bar graph, because separate categories are being compared by count", fb:"Right: one bar per club makes the counts easy to compare at a glance."},
      [{t:"Circle graph, because separate categories are being compared by count", fb:"A circle graph stresses shares of a whole; the teacher asked for a comparison of counts."},
       {t:"Line graph, because separate categories are being compared by count", fb:"A line graph shows change over time; club categories have no time order."},
       {t:"Double bar graph, because separate categories are being compared by count", fb:"A double bar graph needs two groups to compare; only one count per club is given."}],
      "Comparing counts across separate categories is the job of a <b>bar graph</b>, with one bar per club.",
      {mode:"choose-clubs"});
  },
  function(){
    return mcq("A coach wants to compare how many Grade 7 and Grade 8 students play each of four sports. Which graph is the best choice?",
      {t:"Double bar graph, because two groups are compared inside every category", fb:"Right: paired bars let the reader compare the grades sport by sport."},
      [{t:"Circle graph, because two groups are compared inside every category", fb:"A circle graph shows shares of one whole; it cannot hold two groups for each sport."},
       {t:"Line graph, because two groups are compared inside every category", fb:"A line graph shows change over time; sports categories have no time order."},
       {t:"Pictograph, because two groups are compared inside every category", fb:"A pictograph with two symbol sets gets confusing; paired bars keep the comparison clean."}],
      "Comparing two groups inside each category is the job of a <b>double bar graph</b>.",
      {mode:"choose-sports"});
  },
  function(){
    return mcq("A librarian makes a poster for young children showing how many picture books, comics and novels were borrowed, and wants the amounts shown with pictures. Which graph is the best choice?",
      {t:"Pictograph, because picture symbols make amounts friendly and quick to grasp", fb:"Right: symbols suit a young audience and give an instant sense of which amount is biggest."},
      [{t:"Line graph, because picture symbols make amounts friendly and quick to grasp", fb:"A line graph shows change over time; these are three separate categories."},
       {t:"Circle graph, because picture symbols make amounts friendly and quick to grasp", fb:"A circle graph shows shares of a whole with slices, not with picture symbols."},
       {t:"Double bar graph, because picture symbols make amounts friendly and quick to grasp", fb:"A double bar graph compares two groups; only one set of amounts is shown."}],
      "Amounts shown with picture symbols for a young audience call for a <b>pictograph</b>.",
      {mode:"choose-poster"});
  }
]), ["Decide what the data are doing first: changing over time, splitting a whole, comparing categories, or comparing two groups.", "Match that job to the graph built for it: line, circle, bar, double bar, or pictograph."]);

E("u7-product-rule-intro", 7, ["12.3"], 1, "gen", function () {
  var attempt = 0, cfg = null;
  while (attempt < 60 && !cfg) {
    attempt++;
    var useSpinner = ri(0, 1) === 1;
    var S = useSpinner ? pick([4, 6, 8, 10, 12]) : 2;
    var F = useSpinner ? ri(1, S - 1) : 1;
    var G = ri(1, 5);
    var nums = shuffle([1, 2, 3, 4, 5, 6]).slice(0, G).sort(function (a, b) { return a - b; });
    var p = u7red(F * G, S * 6), s1 = u7red(F, S), s2 = u7red(G, 6), ad = u7red(F * 6 + G * S, S * 6);
    var texts = [p.join("/"), s1.join("/"), s2.join("/"), ad.join("/")];
    if (new Set(texts).size === 4) cfg = { S: S, F: F, G: G, nums: nums, useSpinner: useSpinner, p: p };
  }
  if (!cfg) cfg = { S: 8, F: 3, G: 2, nums: [2, 4], useSpinner: true, p: u7red(6, 48) };
  var colour = pick(["red", "blue", "green", "gold", "purple", "orange"]);
  var side = pick(["heads", "tails"]);
  var ev1 = cfg.useSpinner
    ? "A spinner has " + cfg.S + " equal sections and " + cfg.F + " of them are " + colour + ". The spinner is spun and a fair die is rolled."
    : "A coin is tossed and a fair die is rolled.";
  var ev1name = cfg.useSpinner ? ("landing on " + colour) : side;
  var prompt = ev1 + " What is the probability of " + ev1name + " and rolling one of the numbers " + cfg.nums.join(", ") + "?";
  var f1 = cfg.useSpinner ? u7frac(cfg.F, cfg.S) : "\\(\\frac{1}{2}\\)";
  var sol = "For independent events, multiply the two probabilities: \\[ \\begin{aligned} P &= " + (cfg.useSpinner ? FR(cfg.F, cfg.S) : FR(1, 2)) + " \\times " + FR(cfg.G, 6) + " \\\\ &= " + FR(cfg.F * cfg.G, cfg.S * 6) + " \\\\ &= " + FR(cfg.p[0], cfg.p[1]) + " \\end{aligned} \\] So the probability is <b>\\(" + FR(cfg.p[0], cfg.p[1]) + "\\)</b>.";
  return mcq(prompt,
    { t: u7frac(cfg.p[0], cfg.p[1]), fb: "Right: the two events are independent, so their probabilities multiply and the result is reduced." },
    [{ t: u7frac(F2A(cfg), F2B(cfg)), fb: "That adds the two probabilities; independent events that must both happen use multiplication, not addition." },
     { t: f1, fb: "That is the probability of the first event only; the die roll must be included as well." },
     { t: u7frac(cfg.G, 6), fb: "That is the probability of the die event only; the first event must be included as well." }],
    sol, { mode: "product-intro", S: cfg.S, F: cfg.F, G: cfg.G });
  function F2A(c) { return u7red(c.F * 6 + c.G * c.S, c.S * 6)[0]; }
  function F2B(c) { return u7red(c.F * 6 + c.G * c.S, c.S * 6)[1]; }
}, ["Independent events do not affect each other, so the probability that both happen is a product.", "Find the probability of each event on its own first, then multiply the two fractions."]);

E("u7-advantages-disadvantages", 7, ["11.2"], 1, "var", varset([
  function(){
    return mcq("A manager needs the exact number of tickets sold in each of six seat sections, so she can compare sections precisely. Which statement gives an advantage and a disadvantage of using a circle graph for this data?",
      {t:"Advantage: it shows each section share of total sales at a glance. Disadvantage: exact counts are hard to read from slice sizes", fb:"Right: slices stress shares, but precise counts are exactly what slices show poorly."},
      [{t:"Advantage: it shows the exact count in each section clearly on the graph. Disadvantage: it cannot show shares of total sales at all", fb:"Both halves are reversed: slices are weak on exact counts and strong on shares."},
       {t:"Advantage: it shows how sales changed over the whole season of selling. Disadvantage: it uses too many colours for the six sections", fb:"A circle graph does not show change over time at all, so the stated advantage is false."},
       {t:"Advantage: it compares two different seasons side by side in one graph. Disadvantage: exact counts are hard to read from slice sizes", fb:"One circle graph holds one set of shares; comparing two seasons would need two graphs or paired bars."}],
      "A circle graph is strong on <b>shares of a whole</b> and weak on <b>exact values</b>, so it suits this ticket data poorly when precise counts matter.",
      {mode:"adv-circle"});
  },
  function(){
    return mcq("Classes record recycling counts of 37, 52 and 48 items for a pictograph where one symbol stands for 10 items. Which statement gives an advantage and a disadvantage of the pictograph here?",
      {t:"Advantage: the symbols are eye catching and easy for young students to grasp. Disadvantage: counts like 37 need part symbols, so exact values are hard to show", fb:"Right: pictures invite readers in, but values between multiples of 10 force awkward part symbols."},
      [{t:"Advantage: it gives exact values for every count in each of the classes. Disadvantage: the symbols are dull and hard for young students to grasp at first glance", fb:"Both halves are reversed: part symbols make values inexact, and symbols are the inviting part."},
       {t:"Advantage: it shows each class share of all the recycling in the school. Disadvantage: part symbols are needed whenever a count like 37 has to be shown", fb:"A pictograph compares amounts with symbols; shares of a whole are the circle graph job."},
       {t:"Advantage: the symbols are eye catching for every reader of the school poster. Disadvantage: it cannot be used at all when there are only three categories to show", fb:"Three categories are fine in a pictograph; the real weakness is part symbols for in-between counts."}],
      "A pictograph is strong on <b>visual appeal</b> and weak on <b>exact values that fall between symbol steps</b>.",
      {mode:"adv-pictograph"});
  },
  function(){
    return mcq("A student uses a line graph to display favourite ice cream flavours in a class: chocolate, vanilla, strawberry and mint. Which statement gives an advantage and a disadvantage of this choice?",
      {t:"Advantage: the points are quick to plot in order. Disadvantage: joining the points suggests a change from flavour to flavour that does not exist", fb:"Right: flavours have no time order, so the joined line invents a trend between unrelated categories."},
      [{t:"Advantage: it shows each flavour share of the whole class clearly. Disadvantage: joining the points suggests a change that does not really exist", fb:"Shares of a whole are shown by a circle graph, not by points on a line graph."},
       {t:"Advantage: the points are quick to plot in order along the axis. Disadvantage: a line graph can never be drawn for category data of any kind at all", fb:"A line graph can be drawn, but it is a poor choice here because the line suggests a false trend."},
       {t:"Advantage: it compares two classes flavour by flavour in the survey. Disadvantage: the axis needs a scale for the counts in each class as well", fb:"Only one class is shown, so there is no two-group comparison in this graph."}],
      "A line graph is built for <b>change over time</b>; using it on unrelated categories creates a <b>false suggestion of a trend</b>.",
      {mode:"adv-line"});
  },
  function(){
    return mcq("A librarian uses a double bar graph to compare book loans this year and last year across eight genres. Which statement gives an advantage and a disadvantage of this choice?",
      {t:"Advantage: the two years sit side by side inside each genre, so changes are easy to spot. Disadvantage: with eight genres the graph gets crowded and harder to read", fb:"Right: paired bars excel at two-group comparisons, and many categories make the pairs cluttered."},
      [{t:"Advantage: it shows each genre share of all the loans in the library. Disadvantage: with eight genres the graph gets crowded and much harder to read", fb:"Paired bars compare counts; shares of a whole are the circle graph job."},
       {t:"Advantage: the two years sit side by side in each genre on the graph. Disadvantage: a double bar graph cannot show counts, only shares of the whole, never the actual counts", fb:"Paired bars show counts on a scale like any bar graph; the disadvantage given here is false."},
       {t:"Advantage: it traces loans continuously across the two years of records. Disadvantage: genres have no time order, so nothing can be traced across the years", fb:"Bars do not trace anything continuously; the side by side comparison is the advantage."}],
      "A double bar graph is strong on <b>comparing two groups inside each category</b> and weak when <b>many categories make it crowded</b>.",
      {mode:"adv-doublebar"});
  },
  function(){
    return mcq("A weather club uses a bar graph to display monthly rainfall over three full years, hoping readers will see the long term pattern. Which statement gives an advantage and a disadvantage of this choice?",
      {t:"Advantage: each month total can be read exactly from the scale. Disadvantage: 36 separate bars make the overall pattern harder to follow than a line would", fb:"Right: bars give exact monthly values, but a long run of bars hides the flow of the pattern."},
      [{t:"Advantage: the bars connect into a smooth trend across the three years. Disadvantage: monthly totals cannot be read from the scale of the graph at all", fb:"Both halves are wrong: bars stay separate, and their totals read off the scale directly."},
       {t:"Advantage: each month share of the yearly rain is clear on the graph. Disadvantage: 36 separate bars make the overall pattern hard to follow at a glance", fb:"Shares of a whole belong to a circle graph; these bars show monthly amounts."},
       {t:"Advantage: each month total reads exactly from the scale on the axis. Disadvantage: bar graphs are not allowed to show more than one year of data on one graph", fb:"Bar graphs may show any number of months; the real weakness is pattern reading over a long run."}],
      "A bar graph is strong on <b>exact values</b> and weak on <b>showing a pattern across a long time run</b>, where a line graph works better.",
      {mode:"adv-bar-rain"});
  }
]), ["Judge the graph against the job: what must the reader do with this data, exactly compare, see shares, or follow a pattern?", "Check both halves of each statement; a correct answer needs a true advantage and a true disadvantage."]);

E("u7-misleading-format", 7, ["11.4"], 1, "var", varset([
  function(){
    var q = mcq("An arena poster uses this bar graph to claim the South rink is far busier than the North rink. Which feature of the graph format may lead readers to misinterpret the data?",
      {t:"The vertical axis starts at 80 instead of 0, so a small difference in attendance looks large", fb:"Right: both bars are measured from 80, so the visible heights exaggerate the gap between 92 and 96."},
      [{t:"The two bars have different widths, so the wider bar looks more important than the other bar", fb:"The bars have the same width; the distortion comes from where the axis starts."},
       {t:"The categories are listed in the wrong order on the axis, so the smaller value comes first in the graph", fb:"Category order does not distort size here; the axis starting at 80 does."},
       {t:"The graph has no title at the top, so readers cannot tell what is being measured in the graph", fb:"A title would help, but the values still read clearly; the misleading feature is the axis starting at 80."}],
      "When a vertical axis starts above zero, bar heights no longer match the values. Starting at <b>80</b> makes 96 look far bigger than 92, which is the misleading feature.",
      {mode:"mislead-truncated"});
    q.figure = u7bars(["North", "South"], [92, 96], 80, 100);
    return q;
  },
  function(){
    return mcq("A line graph of daily bus riders marks its vertical axis 0, 10, 15, then 40 riders. Which feature of the graph format may lead readers to misinterpret the data?",
      {t:"The intervals on the vertical axis are uneven, so equal steps on the page stand for different amounts", fb:"Right: jumps of 10, 5 and 25 in one axis stretch some changes and squeeze others."},
      [{t:"The line is drawn in a very dark colour, so readers notice the highest point on the line first", fb:"Line colour does not change the values; the uneven spacing of the scale does."},
       {t:"The graph plots days along the bottom axis, so the weekends look less important than the weekdays", fb:"Plotting days in order is normal for change over time; the scale spacing is the problem."},
       {t:"The highest point is labelled with its value, so readers may think it is the average for the week", fb:"Labelling a point does not distort the scale; uneven intervals do."}],
      "A scale must use equal steps. <b>Uneven intervals</b> on the axis stretch and squeeze changes, so the picture misrepresents the data.",
      {mode:"mislead-intervals"});
  },
  function(){
    return mcq("A charity draws its spending shares as a 3-D circle graph, with the front slices tilted toward the reader. Which feature of the graph format may lead readers to misinterpret the data?",
      {t:"The 3-D effect makes the front slices look bigger than slices of the same share at the back", fb:"Right: tilting and depth add area that has nothing to do with the share each slice represents."},
      [{t:"The slices are arranged from largest to smallest, so the first slice gets the most attention", fb:"Ordering slices is a normal choice and does not change their relative sizes."},
       {t:"The graph uses percents instead of dollar amounts, so the total amount of spending is hidden", fb:"Percents are a fair way to show shares; the visual distortion comes from the 3-D tilt."},
       {t:"The charity name is printed above the graph, so readers trust the slices too quickly at first", fb:"Trust in the source is not a format distortion; the 3-D effect changes how big slices look."}],
      "In a circle graph, slice area must match share. A <b>3-D effect</b> adds fake area to the front slices, so readers misjudge the shares.",
      {mode:"mislead-3d"});
  },
  function(){
    return mcq("In a pictograph of pets owned, the symbol for dogs is drawn twice as tall and twice as wide as the symbol for cats, and one symbol stands for 10 pets in both rows. Which feature may lead readers to misinterpret the data?",
      {t:"The dog symbols cover about four times the area, so dogs look far more numerous than the counts say", fb:"Right: doubling height and width multiplies area by four, even though one symbol still means 10 pets."},
      [{t:"The rows are stacked vertically on the page, so the top row of symbols is read first by everyone", fb:"Reading order does not change the amounts; symbol area does the distorting here."},
       {t:"One symbol stands for 10 pets in each row, so small counts of pets need part symbols to be shown", fb:"Part symbols are a real pictograph weakness, but the distortion here is the unequal symbol size."},
       {t:"The graph lists dogs before cats in its rows, so readers favour the first category they come to", fb:"Category order does not inflate a count; the oversized symbols do."}],
      "Pictograph symbols must all be the same size. Making one symbol <b>larger in both directions</b> multiplies its area and misrepresents the count.",
      {mode:"mislead-symbols"});
  },
  function(){
    var q = mcq("A school poster uses this bar graph to suggest the bake sale grew much faster than the book fair. Which feature of the graph format may lead readers to misinterpret the data?",
      {t:"The vertical axis starts at 40 instead of 0, so the gap between the two totals looks much bigger than it is", fb:"Right: measured from 40, the visible bar heights are 14 and 22, a much bigger ratio than 54 to 62."},
      [{t:"The book fair bar is shaded in a darker colour, so readers think it earned more money than the other events shown", fb:"Both bars use the same shading; the distortion comes from the axis starting at 40."},
       {t:"The totals are written above each of the bars, so readers skip the axis entirely when they read it", fb:"Value labels actually help accuracy; the misleading feature is the truncated axis."},
       {t:"Only two events are shown on the whole poster, so readers cannot compare them fairly with each other", fb:"Two categories compare fairly on a proper axis; starting the axis at 40 is the distortion."}],
      "Bar heights must be measured from zero to match values. An axis starting at <b>40</b> exaggerates the difference between 54 and 62.",
      {mode:"mislead-truncated2"});
    q.figure = u7bars(["Bake sale", "Book fair"], [54, 62], 40, 70);
    return q;
  }
]), ["Look at how the picture is built: where the axis starts, how its steps are spaced, and whether size effects add area.", "Compare the visual size of the bars or slices with the numbers they stand for; a mismatch names the flaw."]);

E("u7-name-the-trick", 7, ["11.5"], 1, "var", varset([
  function(){
    return textq("A bar graph shows quiz averages of 48, 52 and 55 for three classes. Its vertical axis starts at 40, so the bar for 55 towers over the bar for 48. Name the formatting choice that misrepresents the data.",
      ["truncated axis", "truncated vertical axis", "axis truncated", "vertical axis does not start at zero", "axis does not start at zero", "axis starts at 40", "axis starts above zero", "broken axis", "not starting at zero", "starting the axis at 40", "axis does not start at 0", "axis starts at a nonzero value"],
      "The bars are measured from 40 instead of from zero, so their heights no longer match the averages. The formatting choice is a <b>truncated axis (an axis that does not start at zero)</b>.",
      {mode:"trick-axis"});
  },
  function(){
    return textq("A line graph of evening temperatures marks its vertical axis 0, 5, 20 and 45 degrees, so a small rise looks steep. Name the formatting choice that misrepresents the data.",
      ["uneven intervals", "unequal intervals", "inconsistent intervals", "uneven scale", "unequal scale", "inconsistent scale", "intervals are uneven", "the scale is uneven", "uneven axis intervals", "non-uniform scale", "nonuniform scale"],
      "Equal steps on the page stand for jumps of 5, 15 and 25 degrees, so changes are stretched unevenly. The formatting choice is <b>uneven intervals</b> on the axis.",
      {mode:"trick-intervals"});
  },
  function(){
    return textq("A town draws its budget shares as a 3-D circle graph. The front slice, for parks, looks much larger than a back slice with the same share. Name the formatting choice that misrepresents the data.",
      ["3-d effect", "3d effect", "three-dimensional effect", "three dimensional effect", "3-d pie chart", "3d pie chart", "using 3-d", "using 3d", "3-d graph", "3d graph"],
      "Tilting the graph adds depth and area to the front slices that has nothing to do with their shares. The formatting choice is the <b>3-D effect</b>.",
      {mode:"trick-3d"});
  },
  function(){
    return textq("A pictograph shows lunches sold, with one symbol standing for 10 lunches in every row. The symbols in the pizza row are drawn twice as tall and twice as wide as the symbols in the soup row. Name the formatting choice that misrepresents the data.",
      ["different sized symbols", "different symbol sizes", "symbols different sizes", "unequal symbol sizes", "icons different sizes", "different sized icons", "picture sizes", "unequal picture sizes", "different sized pictures", "symbols are different sizes", "visual representation", "larger symbols"],
      "Each symbol still means 10 lunches, but the pizza symbols cover about four times the area. The formatting choice is <b>using symbols of different sizes</b>.",
      {mode:"trick-symbols"});
  },
  function(){
    return textq("A gym advertises with a line graph of new members that shows only the three busiest months of the year, when membership spiked, and leaves out the other nine months. Name the formatting choice that misrepresents the data.",
      ["cherry-picked data", "cherry picked data", "cherry-picking", "cherry picking", "only showing part of the data", "showing only part of the data", "selective data", "selecting only the best months", "omitting data", "leaving out data", "only showing the best months", "partial data", "showing a selected range"],
      "The graph hides the nine quieter months, so the spike looks like the whole story. The formatting choice is <b>cherry-picked data (showing only a selected part of the data)</b>.",
      {mode:"trick-cherry"});
  }
]), ["Name the built-in feature doing the damage: axis start, axis spacing, depth effects, symbol size, or missing data.", "Describe the feature in plain words; a short name for the feature is enough."]);

E("u7-false-conclusion", 7, ["11.6"], 2, "var", varset([
  function(){
    return mcq("Library loans were: Monday 120, Tuesday 135, Wednesday 128, Thursday 150, Friday 142. Which conclusion goes against this data?",
      {t:"Loans rose every single day of the week", fb:"Right: loans fell from Tuesday 135 to Wednesday 128, so they did not rise every day."},
      [{t:"Thursday had the most loans of the week", fb:"That matches the data: 150 on Thursday is the largest value listed."},
       {t:"Friday loans were higher than Monday loans", fb:"That matches the data: 142 on Friday is greater than 120 on Monday."},
       {t:"Wednesday loans were lower than Tuesday loans", fb:"That matches the data: 128 is less than 135, so this conclusion is consistent."}],
      "Check each claim against every value. Loans dipped on Wednesday, so the conclusion that goes against the data is <b>loans rose every single day</b>.",
      {mode:"false-loans"});
  },
  function(){
    return mcq("A circle graph shows how students get to school: bus 40%, walk 35%, car 25%. Which conclusion goes against this data?",
      {t:"Most students travel to school by bus", fb:"Right: 40% is the largest share, but most means more than half, and 40% is under half."},
      [{t:"More students ride the bus than walk", fb:"That matches the data: 40% is greater than 35%."},
       {t:"Walking and car rides together account for 60% of students", fb:"That matches the data: 35% plus 25% equals 60%."},
       {t:"The car is the least common way listed to get to school", fb:"That matches the data: 25% is the smallest share listed."}],
      "The bus share is the largest but it is not a majority. The conclusion that goes against the data is <b>most students travel by bus</b>, because 40% is less than half.",
      {mode:"false-bus"});
  },
  function(){
    return mcq("Rainfall at a weather station was 30 mm in April, 22 mm in May and 18 mm in June. Which conclusion goes against this data?",
      {t:"Rainfall increased steadily through the spring", fb:"Right: the values fall from 30 to 22 to 18, so rainfall decreased, not increased."},
      [{t:"April was the wettest of the three months", fb:"That matches the data: 30 mm in April is the largest value."},
       {t:"June rainfall was 12 mm less than April rainfall", fb:"That matches the data: 30 minus 18 equals 12."},
       {t:"Total rainfall over the three months was 70 mm", fb:"That matches the data: 30 plus 22 plus 18 equals 70."}],
      "The amounts drop month by month. The conclusion that goes against the data is <b>rainfall increased steadily</b>.",
      {mode:"false-rain"});
  },
  function(){
    return mcq("A double bar graph shows club members: chess has 18 Grade 7 and 12 Grade 8 students; robotics has 10 Grade 7 and 16 Grade 8 students. Which conclusion goes against this data?",
      {t:"Grade 8 has more members than Grade 7 in both clubs", fb:"Right: in chess, Grade 8 has 12, which is fewer than Grade 7 with 18, so the claim fails for chess."},
      [{t:"Chess has more Grade 7 members than robotics has Grade 7 members", fb:"That matches the data: 18 is greater than 10."},
       {t:"Robotics has more Grade 8 members than chess has Grade 8 members", fb:"That matches the data: 16 is greater than 12."},
       {t:"The two clubs have 56 members in total between them", fb:"That matches the data: 18 plus 12 plus 10 plus 16 equals 56."}],
      "A claim about both clubs must hold in each club. Chess breaks it, so the conclusion that goes against the data is <b>Grade 8 has more members in both clubs</b>.",
      {mode:"false-clubs"});
  },
  function(){
    return mcq("Four students report practice time and quiz score: Ana practised 3 hours and scored 70, Ben practised 1 hour and scored 78, Cora practised 2 hours and scored 74, Dan practised 4 hours and scored 82. Which conclusion goes against this data?",
      {t:"More practice always gives a higher score", fb:"Right: Ben practised the least yet outscored Ana and Cora, so more practice did not always mean a higher score here."},
      [{t:"Dan practised the most and earned the highest score", fb:"That matches the data: 4 hours and 82 are both the largest values."},
       {t:"Ben scored higher than Ana even though he practised less", fb:"That matches the data directly: 78 beats 70 with 1 hour against 3 hours."},
       {t:"The four scores range from 70 to 82", fb:"That matches the data: the lowest score is 70 and the highest is 82."}],
      "One counterexample breaks an always claim. Ben practised least and still beat two classmates, so the conclusion that goes against the data is <b>more practice always gives a higher score</b>.",
      {mode:"false-practice"});
  }
]), ["Test each conclusion against every number given, not just the first ones you notice.", "Watch for strong words like most, always and every; they need more than half, or every case, to hold."]);

E("u7-fix-the-graph", 7, ["11.4"], 1, "var", varset([
  function(){
    return textq("A bar graph of team points starts its vertical axis at 60, making one team look far ahead of the others. What single change would make the graph represent the data fairly? Answer in a short phrase.",
      ["start the axis at zero", "start the vertical axis at zero", "start the axis at 0", "begin the axis at zero", "start at zero", "start the axis from zero", "use an axis starting at zero", "start axis at zero", "make the axis start at zero", "start the scale at zero"],
      "Bar heights only match values when measured from zero. The fix is to <b>start the axis at zero</b>.",
      {mode:"fix-axis"});
  },
  function(){
    return textq("A line graph of ticket sales uses axis steps of 0, 10, 15 and 40, so one small jump looks huge. What single change would make the graph represent the data fairly? Answer in a short phrase.",
      ["use equal intervals", "use even intervals", "use consistent intervals", "make the intervals equal", "use the same interval size", "equal intervals", "use equal steps", "make the scale even", "use a consistent scale", "space the intervals evenly"],
      "Every step on an axis must stand for the same amount. The fix is to <b>use equal intervals</b>.",
      {mode:"fix-intervals"});
  },
  function(){
    return textq("A 3-D circle graph makes the front slice of a budget look larger than an equal slice at the back. What single change would make the graph represent the data fairly? Answer in a short phrase.",
      ["use a flat graph", "use a flat circle graph", "use a flat pie chart", "use a 2-d graph", "use a 2d graph", "use a two-dimensional graph", "remove the 3-d effect", "remove the 3d effect", "draw it flat", "use 2-d", "use 2d", "make it flat", "use a flat chart"],
      "Depth adds area that does not belong to any share. The fix is to <b>use a flat (2-D) circle graph</b>.",
      {mode:"fix-3d"});
  },
  function(){
    return textq("A sales graph shows only the three holiday months, when sales spiked, and hides the rest of the year. What single change would make the graph represent the data fairly? Answer in a short phrase.",
      ["show all the data", "show all months", "include all months", "show the whole year", "show the full year", "use the full data set", "show all of the data", "include all the data", "show the complete data", "show every month"],
      "A selected slice of the year tells only the spiking part of the story. The fix is to <b>show all the data (the whole year)</b>.",
      {mode:"fix-range"});
  }
]), ["Think of the one repair that removes the distortion you can see in the description.", "State the repair as a short action phrase, such as what the axis or the data range should become."]);

E("u7-context-for-probability", 7, ["12.2"], 2, "var", varset([
  function(){
    return mcq("Which context gives a probability of \\(\\frac{1}{12}\\)?",
      {t:"Toss a coin and roll a die; getting heads and a 6", fb:"Right: \\(\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}\\), so this context matches the value."},
      [{t:"Roll two dice; getting a 6 on both dice", fb:"That gives \\(\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}\\), not the stated value."},
       {t:"Toss two coins; getting heads on both coins", fb:"That gives \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), not the stated value."},
       {t:"Spin a 4-section spinner and toss a coin; landing on red, 1 of the 4 sections, and heads", fb:"That gives \\(\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}\\), not the stated value."}],
      "Multiply in each context and compare. Only heads and a 6 gives \\(\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}\\), so the matching context is <b>tossing a coin and rolling a die, getting heads and a 6</b>.",
      {mode:"context-12th"});
  },
  function(){
    return mcq("Which context gives a probability of \\(\\frac{1}{4}\\)?",
      {t:"Toss two coins; getting tails on both coins", fb:"Right: \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), so this context matches the value."},
      [{t:"Spin an 8-section spinner and toss a coin; landing on blue, 2 of the 8 sections, and heads", fb:"That gives \\(\\frac{2}{8} \\times \\frac{1}{2} = \\frac{1}{8}\\), not the stated value."},
       {t:"Roll a die and toss a coin; rolling a number less than 5 and getting heads", fb:"That gives \\(\\frac{4}{6} \\times \\frac{1}{2} = \\frac{1}{3}\\), not the stated value."},
       {t:"Draw a card from 4 equal letter cards twice with replacement; getting the letter A both times", fb:"That gives \\(\\frac{1}{4} \\times \\frac{1}{4} = \\frac{1}{16}\\), not the stated value."}],
      "Multiply in each context and compare. Only two tails gives \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), so the matching context is <b>tossing two coins and getting tails on both</b>.",
      {mode:"context-quarter"});
  },
  function(){
    return mcq("Which context gives a probability of \\(\\frac{3}{20}\\)?",
      {t:"Spin a 10-section spinner and toss a coin; landing on red, 3 of the 10 sections, and heads", fb:"Right: \\(\\frac{3}{10} \\times \\frac{1}{2} = \\frac{3}{20}\\), so this context matches the value."},
      [{t:"Spin a 5-section spinner and toss a coin; landing on red, 3 of the 5 sections, and heads", fb:"That gives \\(\\frac{3}{5} \\times \\frac{1}{2} = \\frac{3}{10}\\), not the stated value."},
       {t:"Spin a 10-section spinner and roll a die; landing on red, 3 of the 10 sections, and rolling a 6", fb:"That gives \\(\\frac{3}{10} \\times \\frac{1}{6} = \\frac{1}{20}\\), not the stated value."},
       {t:"Toss two coins; getting heads on both coins", fb:"That gives \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), not the stated value."}],
      "Multiply in each context and compare. Only red on the 10-section spinner with heads gives \\(\\frac{3}{10} \\times \\frac{1}{2} = \\frac{3}{20}\\), so that is the matching context.",
      {mode:"context-320"});
  },
  function(){
    return mcq("Which context gives a probability of \\(\\frac{1}{9}\\)?",
      {t:"Spin a 3-section spinner twice; landing on the star section both times", fb:"Right: \\(\\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}\\), so this context matches the value."},
      [{t:"Spin a 3-section spinner and toss a coin; landing on the star section and heads", fb:"That gives \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), not the stated value."},
       {t:"Spin a 6-section spinner twice; landing on red, 1 of the 6 sections, both times", fb:"That gives \\(\\frac{1}{6} \\times \\frac{1}{6} = \\frac{1}{36}\\), not the stated value."},
       {t:"Toss two coins; getting heads on both coins", fb:"That gives \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), not the stated value."}],
      "Multiply in each context and compare. Only the star section twice gives \\(\\frac{1}{3} \\times \\frac{1}{3} = \\frac{1}{9}\\), so that is the matching context.",
      {mode:"context-ninth"});
  },
  function(){
    return mcq("Which context gives a probability of \\(\\frac{1}{6}\\)?",
      {t:"Spin a 3-section spinner and toss a coin; landing on blue, 1 of the 3 sections, and tails", fb:"Right: \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), so this context matches the value."},
      [{t:"Toss two coins; getting heads on both coins", fb:"That gives \\(\\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}\\), not the stated value."},
       {t:"Spin a 4-section spinner and toss a coin; landing on blue, 1 of the 4 sections, and tails", fb:"That gives \\(\\frac{1}{4} \\times \\frac{1}{2} = \\frac{1}{8}\\), not the stated value."},
       {t:"Roll a die and spin a 4-section spinner; rolling a 6 and landing on blue, 1 of the 4 sections", fb:"That gives \\(\\frac{1}{6} \\times \\frac{1}{4} = \\frac{1}{24}\\), not the stated value."}],
      "Multiply in each context and compare. Only blue on the 3-section spinner with tails gives \\(\\frac{1}{3} \\times \\frac{1}{2} = \\frac{1}{6}\\), so that is the matching context.",
      {mode:"context-sixth"});
  }
]), ["Work out the probability inside each context; exactly one context will match the stated value.", "For two independent events, multiply the two single probabilities before comparing."]);

E("u7-two-draws-percent", 7, ["12.1"], 1, "gen", function () {
  var triples = [["red", "blue", "green"], ["red", "yellow", "blue"], ["white", "black", "orange"], ["purple", "green", "yellow"], ["blue", "orange", "pink"]];
  var pair = null;
  for (var t = 0; t < 60 && !pair; t++) {
    var ca = ri(2, 5), cb = ri(2, 5);
    if (ca + cb <= 9) pair = [ca, cb];
  }
  if (!pair) pair = [3, 3];
  var cols = pick(triples).slice();
  var item = pick(["marbles", "counters", "beads", "tiles"]);
  var ans = pair[0] * pair[1];
  var third = 10 - pair[0] - pair[1];
  var prompt = "A bag holds " + pair[0] + " " + cols[0] + ", " + pair[1] + " " + cols[1] + " and " + third + " " + cols[2] + " " + item + ". One is drawn, replaced, and another is drawn. What is the probability of drawing " + cols[0] + " first and then " + cols[1] + "? Give your answer as a percent.";
  var sol = "Multiply for independent events, then check by counting outcomes: \\[ \\begin{aligned} P &= " + FR(pair[0], 10) + " \\times " + FR(pair[1], 10) + " \\\\ &= " + FR(ans, 100) + " \\\\ &= " + ans + "\\% \\end{aligned} \\] Counting check: there are \\(10 \\times 10 = 100\\) equally likely ordered pairs, and \\(" + pair[0] + " \\times " + pair[1] + " = " + ans + "\\) of them match, which agrees. So the probability is <b>" + ans + "%</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "two-draws", a: pair[0], b: pair[1] });
}, ["Replacement keeps the bag the same for the second draw, so the two draws are independent.", "Write each draw as a fraction out of 10, multiply, then convert to a percent."]);

E("u7-two-spinners-decimal", 7, ["12.4"], 1, "gen", function () {
  var S1 = pick([4, 5, 10, 20]), S2 = pick([4, 5, 10, 20]);
  var F1 = ri(1, S1 - 1), F2 = ri(1, S2 - 1);
  var c1 = pick(["red", "blue", "green", "gold"]), c2 = pick(["purple", "orange", "white", "black"]);
  if (c2 === c1) c2 = "purple";
  var num = F1 * F2, den = S1 * S2, ans = num / den;
  var prompt = "At a school fair game, one spinner has " + S1 + " equal sections with " + F1 + " coloured " + c1 + ", and a second spinner has " + S2 + " equal sections with " + F2 + " coloured " + c2 + ". Both spinners are spun. What is the probability of landing on " + c1 + " on the first spinner and " + c2 + " on the second? Give your answer as a decimal.";
  var sol = "The spins are independent, so multiply: \\[ \\begin{aligned} P &= " + FR(F1, S1) + " \\times " + FR(F2, S2) + " \\\\ &= " + FR(num, den) + " \\\\ &= " + fmt(ans, 4) + " \\end{aligned} \\] So the probability is <b>" + fmt(ans, 4) + "</b>.";
  return numq(prompt, ans, 0.0001, sol, { mode: "two-spinners", S1: S1, F1: F1, S2: S2, F2: F2 });
}, ["Two spins do not affect each other, so this is a product of two single probabilities.", "Write the probability for each spinner first, then multiply and convert to a decimal."]);

E("u7-apply-rule-percent", 7, ["12.3"], 1, "gen", function () {
  var S = pick([4, 5, 8, 10]);
  var F = ri(1, S - 1);
  var colour = pick(["red", "blue", "green", "gold", "purple", "orange"]);
  var side = pick(["heads", "tails"]);
  var ans = F / S * 50;
  var prompt = "A coin is tossed and a spinner with " + S + " equal sections, " + F + " of them " + colour + ", is spun. Using the rule for independent events, what is the probability of getting " + side + " and landing on " + colour + "? Give your answer as a percent.";
  var r = u7red(F, S * 2);
  var sol = "Apply the multiplication rule for independent events: \\[ \\begin{aligned} P &= " + FR(1, 2) + " \\times " + FR(F, S) + " \\\\ &= " + FR(r[0], r[1]) + " \\\\ &= " + fmt(ans) + "\\% \\end{aligned} \\] So the probability is <b>" + fmt(ans) + "%</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "apply-rule", S: S, F: F });
}, ["The rule for independent events says multiply the separate probabilities.", "The coin contributes one half; multiply it by the spinner fraction and convert to a percent."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 12.4 names solving a problem that involves determining the probability of independent events, and 12.1 determining the probability of two independent events and verifying it using a different strategy, which the solution's counting check performs; the same-colour deal sums the three taught two-draw products. Indicator-wording ceiling and negative test.
// LEVELBASIS: u7-same-colour-twice=add the two-draw probabilities for each matching colour (12.4, 12.1)
E("u7-same-colour-twice", 7, ["12.4", "12.1"], 2, "gen", function () {
  var triples = [["red", "blue", "green"], ["red", "yellow", "blue"], ["white", "black", "orange"], ["purple", "green", "yellow"], ["blue", "orange", "pink"]];
  var counts = null;
  for (var t = 0; t < 80 && !counts; t++) {
    var a = ri(1, 8), b = ri(1, 9 - a);
    var c = 10 - a - b;
    if (c >= 1) counts = [a, b, c];
  }
  if (!counts) counts = [4, 3, 3];
  var cols = pick(triples).slice();
  var item = pick(["marbles", "counters", "beads"]);
  var ans = counts[0] * counts[0] + counts[1] * counts[1] + counts[2] * counts[2];
  var prompt = "A bag holds " + counts[0] + " " + cols[0] + ", " + counts[1] + " " + cols[1] + " and " + counts[2] + " " + cols[2] + " " + item + ". One is drawn, replaced, and another is drawn. What is the probability that the two drawn " + item + " are the same colour as each other? Give your answer as a percent.";
  var sol = "Same colour can happen three ways, and the draws are independent: \\[ \\begin{aligned} P &= " + FR(counts[0], 10) + " \\times " + FR(counts[0], 10) + " + " + FR(counts[1], 10) + " \\times " + FR(counts[1], 10) + " + " + FR(counts[2], 10) + " \\times " + FR(counts[2], 10) + " \\\\ &= " + FR(counts[0] * counts[0], 100) + " + " + FR(counts[1] * counts[1], 100) + " + " + FR(counts[2] * counts[2], 100) + " \\\\ &= " + FR(ans, 100) + " = " + ans + "\\% \\end{aligned} \\] Counting check: of the 100 ordered pairs, \\(" + counts[0] * counts[0] + " + " + counts[1] * counts[1] + " + " + counts[2] * counts[2] + " = " + ans + "\\) match in colour. So the probability is <b>" + ans + "%</b>.";
  return numq(prompt, ans, 0.01, sol, { mode: "same-colour", counts: counts.join("-") });
}, ["Same colour is not one event; list every colour that could match on both draws.", "For each colour, multiply its fraction by itself, then add the three results."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.4 names explaining how the format of a graph, including where its axis starts, may lead to misinterpretation; the deal quantifies that named effect by the taught measure, both bar heights taken from the axis start, then their ratio. Indicator-wording ceiling.
// LEVELBASIS: u7-apparent-height-ratio=measure two bar heights from a truncated axis start and take their ratio (11.4)
E("u7-apparent-height-ratio", 7, ["11.4"], 2, "gen", function () {
  var contexts = [
    { name: "quiz averages", labels: ["Class A", "Class B"], bases: [70, 80], scale: 1, cap: 100, unit: "points" },
    { name: "ferry passengers on two Saturdays (in hundreds)", labels: ["First Sat", "Second Sat"], bases: [300, 400], scale: 20, cap: 700, unit: "passengers" },
    { name: "pairs of shoes sold in two weeks", labels: ["Week 1", "Week 2"], bases: [40, 50], scale: 2, cap: 120, unit: "pairs" },
    { name: "laps swum by two teams", labels: ["Team Red", "Team Blue"], bases: [60, 80], scale: 2, cap: 160, unit: "laps" }
  ];
  var cfg = null;
  for (var t = 0; t < 80 && !cfg; t++) {
    var ctx = pick(contexts);
    var B = pick(ctx.bases);
    var a0 = pick([2, 4, 5, 10]);
    var r = pick([1.5, 2, 2.5, 3, 4]);
    var b0 = a0 * r;
    if (b0 !== Math.round(b0)) continue;
    var v1 = B + a0 * ctx.scale, v2 = B + b0 * ctx.scale;
    if (v2 > ctx.cap) continue;
    cfg = { ctx: ctx, B: B, a0: a0, r: r, v1: v1, v2: v2 };
  }
  if (!cfg) { var c0 = contexts[0]; cfg = { ctx: c0, B: 80, a0: 5, r: 3, v1: 85, v2: 95 }; }
  var top = cfg.v2 + 2 * cfg.ctx.scale;
  var prompt = "A poster graphs " + cfg.ctx.name + ". The vertical axis starts at " + cfg.B + " instead of 0. The values are " + cfg.v1 + " and " + cfg.v2 + " " + cfg.ctx.unit + ". Judging only by the heights of the bars in the graph, how many times as tall does the taller bar look compared with the shorter bar? Give your answer as a decimal.";
  var sol = "Bar heights are measured from the axis start, not from the values themselves: \\[ \\begin{aligned} \\text{shorter height} &= " + cfg.v1 + " - " + cfg.B + " = " + (cfg.v1 - cfg.B) + " \\\\ \\text{taller height} &= " + cfg.v2 + " - " + cfg.B + " = " + (cfg.v2 - cfg.B) + " \\\\ \\text{apparent ratio} &= " + FR(cfg.v2 - cfg.B, cfg.v1 - cfg.B) + " = " + fmt(cfg.r) + " \\end{aligned} \\] The actual values are nearly equal, but the taller bar looks <b>" + fmt(cfg.r) + " times</b> as tall.";
  var q = numq(prompt, cfg.r, 0.01, sol, { mode: "apparent-ratio", B: cfg.B, v1: cfg.v1, v2: cfg.v2 });
  q.figure = u7bars(cfg.ctx.labels, [cfg.v1, cfg.v2], cfg.B, top);
  return q;
}, ["Do not compare the printed values; compare the bar heights, which start at the axis value.", "Subtract the axis start from each value first, then divide the taller height by the shorter height."]);

// Level 3 audit Nov 30, 2026: retagged 3 to 2. 11.6 names identifying conclusions inconsistent with a given data set or graph and explaining the misinterpretation, and 11.5 the formatting half of the same critique; each scenario's two flaws are the unit's canonical set (a plurality called a majority, a truncated axis, a cherry-picked range, unequal pictograph symbols), and the key is the one option whose two halves are both those taught critiques, the others failing on their face. Indicator-wording ceiling and recognition test.
// LEVELBASIS: u7-deep-critique=critique a data claim on both its numbers and its graph format (11.6, 11.5)
E("u7-deep-critique", 7, ["11.6", "11.5"], 2, "var", varset([
  function(){
    return mcq("A juice stand advert uses a bar graph with its axis starting at 90. Sales were 94 glasses in January and 98 glasses in February, and the advert claims sales doubled in February. Which critique is fully correct?",
      {t:"The axis starting at 90 exaggerates the gap, and 98 is only slightly more than 94, so the doubled claim misrepresents the data", fb:"Right: both the format flaw and the false claim are named, and each is checked against the values."},
      [{t:"The axis starting at 90 is fine for this data, and the doubled claim is fair because the February bar looks twice as tall as the other", fb:"Bar looks are exactly the trap: heights measured from 90 do not match the values 94 and 98."},
       {t:"The doubled claim is wrong because sales fell in February from January, and the axis should start at 100 instead of at zero", fb:"Sales rose slightly from 94 to 98, and an axis should start at 0, not at 100."},
       {t:"The only problem is that the bars are different widths on the page, so the claim cannot be judged at all from the graph", fb:"No width problem is described; the axis start and the claim can both be judged from the values."}],
      "A full critique checks both the picture and the words: the <b>truncated axis</b> exaggerates, and <b>98 against 94 is a small rise, not a doubling</b>.",
      {mode:"deep-juice"});
  },
  function(){
    return mcq("A headline says most students want an earlier school start. Its 3-D circle graph shows 45% for earlier, 35% for the same time and 20% for later. Which critique is fully correct?",
      {t:"45% is the largest share but not a majority, and the 3-D effect can make the front slice look bigger than its share", fb:"Right: most needs over 50%, and the tilt adds a second distortion on top of the headline error."},
      [{t:"The headline is correct because 45% is the largest share, and the 3-D effect does not change any of the slice sizes", fb:"Largest is not the same as most, and a 3-D tilt does change how large slices appear."},
       {t:"The headline is wrong because later has the strongest support, and circle graphs cannot show percents in their slices", fb:"Earlier has the largest share at 45%, and circle graphs show percents properly when drawn flat."},
       {t:"The only problem is the order of the slices around the circle, since the percents add to 100 as they should", fb:"The percents do add to 100, but the headline claim and the 3-D distortion are the real problems."}],
      "A full critique checks both the claim and the format: <b>45% is not most</b>, and the <b>3-D effect</b> misrepresents the slice sizes.",
      {mode:"deep-headline"});
  },
  function(){
    return mcq("A poster claims recycling rose all term. Its line graph shows only weeks 5 to 8, when amounts rose. The class log shows amounts fell during weeks 1 to 4. Which critique is fully correct?",
      {t:"The graph cherry-picks the rising weeks and hides the falling weeks, so the all term claim goes against the full data", fb:"Right: the selected range supports the claim only by leaving out the weeks that contradict it."},
      [{t:"The claim is correct because the graph rises, and weeks 1 to 4 are too early to count at all", fb:"Weeks 1 to 4 are part of the term, and their fall contradicts the all term claim."},
       {t:"The only problem is the colour of the line on the graph, since the chosen weeks are all drawn accurately", fb:"The chosen weeks may be accurate, but omitting the falling weeks is the misrepresentation."},
       {t:"The claim fails because amounts in weeks 5 to 8 actually fell over the term, and a bar graph was required instead of a line graph", fb:"Amounts rose in weeks 5 to 8 as stated; no graph type is required, the missing weeks are the issue."}],
      "A full critique checks the claim against all the data: <b>showing only weeks 5 to 8</b> hides the fall in weeks 1 to 4, so the <b>all term claim is inconsistent</b> with the record.",
      {mode:"deep-recycling"});
  },
  function(){
    return mcq("A pet poster uses a pictograph where cat symbols are drawn much larger than bird symbols, one symbol standing for 10 pets in each row. Counts are 40 cats and 30 birds, and the poster claims cats are twice as popular as birds. Which critique is fully correct?",
      {t:"The larger cat symbols exaggerate the difference, and 40 against 30 is not twice as many, so the claim misrepresents the data", fb:"Right: the symbol sizes distort the picture, and the counts themselves refute the doubled claim."},
      [{t:"The claim is fair because the cat symbols on the poster look about twice the size of the bird symbols beside them in the rows", fb:"Symbol size is the distortion, not evidence; popularity must be judged from the counts 40 and 30."},
       {t:"The claim is wrong because birds are actually more popular than cats, and all pictographs are misleading in exactly this same way", fb:"Cats lead 40 to 30, so birds are not ahead, and a pictograph with equal symbols is fair."},
       {t:"The only problem is that one symbol stands for 10 pets in each row, which makes small counts of pets hard to show exactly in a row", fb:"Part symbols are a minor weakness here; unequal symbol sizes and the false claim are the real problems."}],
      "A full critique checks both the picture and the words: <b>unequal symbol sizes</b> exaggerate, and <b>40 is not twice 30</b>.",
      {mode:"deep-pets"});
  }
]), ["A complete critique checks two things: how the graph is built, and whether the words match the numbers.", "Test the claim with the actual values first, then name the format feature that pushes readers the same wrong way."]);

/* Bimodal build additions (Nov 19, 2026): one selected-response generator for Unit 7, on the thinnest indicator 11.3. SME-flagged for the specialist pass. */
E("u7-add-choose-graph-gen", 7, ["11.3"], 2, "gen", function () {
  var kinds = [
    { key: "Line graph", reason: "the data show how a value changes over time",
      make: function () {
        var subj = pick(["outdoor temperature", "number of bus riders", "height of a sunflower", "water level in a tank"]);
        var unit = subj === "outdoor temperature" ? "every hour" : (subj === "number of bus riders" ? "every hour" : (subj === "height of a sunflower" ? "every week" : "every day"));
        var n = ri(5, 12);
        return "A class records the " + subj + " " + unit + " for " + n + " time periods in a row and wants to show how it changed.";
      },
      job: "Data recorded over time are shown by joining the points in time order, so rises and falls are easy to follow." },
    { key: "Circle graph", reason: "the parts add up to one whole amount",
      make: function () {
        var amt = ri(30, 90);
        var item = pick(["school fair budget of " + amt + " dollars is split among food, games, prizes and supplies", "lunch order of " + amt + " dollars is split among sandwiches, drinks, fruit and desserts", "trip fund of " + amt + " dollars is split among the bus, meals, tickets and snacks"]);
        return "A student council wants to show how a " + item + ".";
      },
      job: "Parts that make up one whole are shown as slices, so each slice is a share of the total amount." },
    { key: "Bar graph", reason: "separate categories are compared by their counts",
      make: function () {
        var n = ri(4, 7);
        var item = pick(["students signed up for each of " + n + " lunch clubs", "books borrowed in each of " + n + " genres at the library", "votes cast for each of " + n + " choices for a class trip", "players registered in each of " + n + " age groups in a league"]);
        return "A teacher wants to compare the number of " + item + ".";
      },
      job: "Counts for separate categories are compared with one bar for each category, read against a scale." },
    { key: "Double bar graph", reason: "two groups are compared inside each category",
      make: function () {
        var n = ri(3, 6);
        var item = pick(["Grade 7 and Grade 8 students play each of " + n + " sports", "boys and girls signed up for each of " + n + " art classes", "junior and senior members belong to each of " + n + " community clubs"]);
        return "A coach wants to compare how many " + item + ".";
      },
      job: "Two groups inside each category are compared with paired bars, so the two groups sit side by side." },
    { key: "Pictograph", reason: "amounts for young children are shown with picture symbols",
      make: function () {
        var val = pick([5, 10]);
        var item = pick(["picture books, chapter books and comics were borrowed by a class", "apples, oranges and bananas were sold at a school stand", "cars, trucks and buses were counted on a street"]);
        return "A teacher makes a poster for young children showing how many " + item + ", using picture symbols where one symbol stands for " + val + " items.";
      },
      job: "Amounts for a young audience are shown with picture symbols, which give a quick and friendly sense of size." }
  ];
  var kind = pick(kinds);
  var prompt = kind.make() + " Which graph is the best choice?";
  var others = shuffle(kinds.filter(function (k) { return k.key !== kind.key; })).slice(0, 3);
  var ds = others.map(function (k) {
    return { t: k.key + ", because " + kind.reason, fb: "That graph does not fit this job. " + kind.job };
  });
  var sol = kind.job + " So the best choice is <b>" + kind.key + "</b>.";
  return mcq(prompt,
    { t: kind.key + ", because " + kind.reason, fb: "Right: " + kind.job },
    ds, sol, { mode: "choose-graph-gen", graph: kind.key });
}, ["Decide what the data are doing first: changing over time, splitting a whole, comparing categories, or comparing two groups.", "Match that job to the graph built for it: line, circle, bar, double bar, or pictograph."]);

/* ----- bank-u8.js ----- */
// Math 8 Unit 8 Geometry question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 3483 to 4165).
// CRMARKS: u8-around-point-num=3
// CRMARKS: u8-build-max-num=3
// CRMARKS: u8-cubes-total-num=3
// CRMARKS: u8-front-squares-num=3
// CRMARKS: u8-irregular-angle-num=2
// CRMARKS: u8-mixed-point-num=2
// CRMARKS: u8-rotate-front-num=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u8-top-view-choice=2
// CRMARKS: u8-env-views-var=2
// CRMARKS: u8-front-view-choice=2
// CRMARKS: u8-match-object=3
// CRMARKS: u8-rotate-predict=2
// CRMARKS: u8-build-from-views=2
// CRMARKS: u8-tess-transform=2
// CRMARKS: u8-combo-transform=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u8-top-view-choice=a
// BIMODAL: u8-env-views-var=b
// BIMODAL: u8-front-view-choice=a
// BIMODAL: u8-match-object=b
// BIMODAL: u8-rotate-predict=a
// BIMODAL: u8-build-from-views=a
// BIMODAL: u8-tess-transform=a
// BIMODAL: u8-combo-transform=a
/* Unit 8: Geometry */
// Unit 8: Geometry (Math 8, NL). Entries only; helpers prefixed u8.
// Block objects are shown as height maps: a labelled grid where each number
// tells how many cubes are stacked on that square. Back row is at the top of
// the grid, front row at the bottom, matching looking down at the object.
function u8Rect(x, y, w, h, fill) {
  return '<rect x="' + fmt(x, 1) + '" y="' + fmt(y, 1) + '" width="' + fmt(w, 1) + '" height="' + fmt(h, 1) + '" fill="' + (fill || "none") + '" stroke="' + FIG_INK + '" stroke-width="1.6"/>';
}
// Height-map grid drawn with its top-left corner at (x0, y0). hm rows run back to front.
function u8HM(hm, x0, y0, cell) {
  var s = "", r, c;
  for (r = 0; r < hm.length; r++) for (c = 0; c < hm[r].length; c++) {
    s += u8Rect(x0 + c * cell, y0 + r * cell, cell, cell, hm[r][c] > 0 ? FIG_SHADE : "#ffffff");
    s += figText(x0 + c * cell + cell / 2,y0 + r * cell + cell / 2 + 1,fmt(hm[r][c]),13,true);
  }
  var w = hm[0].length * cell, h = hm.length * cell;
  s += figText(x0 + w / 2,y0 - 11,"BACK",10,true);
  s += figText(x0 + w / 2,y0 + h + 12,"FRONT",10,true);
  s += figText(x0 - 13,y0 + h / 2,"L",10,true);
  s += figText(x0 + w + 13,y0 + h / 2,"R",10,true);
  return s;
}
function u8HMSize(hm, cell) { return [hm[0].length * cell + 30, hm.length * cell + 28]; }
// Occupancy grid (for top views): occ rows back to front, 1 = a stack is there.
function u8Occ(occ, x0, y0, cell) {
  var s = "", r, c;
  for (r = 0; r < occ.length; r++) for (c = 0; c < occ[r].length; c++)
    s += u8Rect(x0 + c * cell, y0 + r * cell, cell, cell, occ[r][c] ? FIG_INK : "#ffffff");
  return s;
}
// Silhouette of a view: prof[c] = stack height in column c, drawn from a baseline.
function u8Sil(prof, x0, yBase, cell) {
  var s = "", c, k;
  for (c = 0; c < prof.length; c++) for (k = 0; k < prof[c]; k++)
    s += u8Rect(x0 + c * cell, yBase - (k + 1) * cell, cell, cell, FIG_SHADE);
  s += '<line x1="' + fmt(x0 - 3, 1) + '" y1="' + fmt(yBase, 1) + '" x2="' + fmt(x0 + prof.length * cell + 3, 1) + '" y2="' + fmt(yBase, 1) + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  return s;
}
function u8FrontProf(hm) {
  var out = [], c, r;
  for (c = 0; c < hm[0].length; c++) { var m = 0; for (r = 0; r < hm.length; r++) m = Math.max(m, hm[r][c]); out.push(m); }
  return out;
}
function u8SideProf(hm) { // right side view, left to right in the drawing = front row to back row
  var out = [], r, c;
  for (r = hm.length - 1; r >= 0; r--) { var m = 0; for (c = 0; c < hm[r].length; c++) m = Math.max(m, hm[r][c]); out.push(m); }
  return out;
}
function u8OccOf(hm) { return hm.map(function (row) { return row.map(function (v) { return v > 0 ? 1 : 0; }); }); }
function u8Sum(hm) { var s = 0; hm.forEach(function (row) { row.forEach(function (v) { s += v; }); }); return s; }
function u8SumArr(a) { var s = 0; a.forEach(function (v) { s += v; }); return s; }
function u8Key(a) { return JSON.stringify(a); }
function u8RandHM(rows, cols, maxH, minTot, maxTot) {
  for (var att = 0; att < 300; att++) {
    var hm = [], r, c, tot = 0, nz = 0;
    for (r = 0; r < rows; r++) { var row = []; for (c = 0; c < cols; c++) { var v = ri(0, maxH); row.push(v); tot += v; if (v > 0) nz++; } hm.push(row); }
    if (tot < minTot || tot > maxTot || nz < 3) continue;
    var heights = {}; hm.forEach(function (rw) { rw.forEach(function (v) { heights[v] = 1; }); });
    if (Object.keys(heights).length < 3) continue;
    return hm;
  }
  return [[2, 0, 1], [1, 3, 1]];
}
function u8RotHM(hm, turns) { // turns of 90 degrees clockwise, seen from above (back stays at top)
  var cur = hm, t, r, c;
  for (t = 0; t < turns; t++) {
    var nr = cur[0].length, nc = cur.length, nxt = [];
    for (r = 0; r < nr; r++) { var row = []; for (c = 0; c < nc; c++) row.push(cur[nc - 1 - c][r]); nxt.push(row); }
    cur = nxt;
  }
  return cur;
}
function u8ProfStr(p) { return p.map(function (v) { return fmt(v); }).join(", "); }
function u8HMStr(hm) {
  var names = hm.length === 2 ? ["Back row", "Front row"] : ["Back row", "Middle row", "Front row"];
  return hm.map(function (row, i) { return names[i] + " (left to right): " + u8ProfStr(row); }).join(". ") + ".";
}
function u8RegPoly(cx, cy, R, n, rotDeg) {
  var pts = [], i, a;
  for (i = 0; i < n; i++) { a = (rotDeg + i * 360 / n - 90) * Math.PI / 180; pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
  return '<polygon points="' + pts.map(function (p) { return fmt(p[0], 1) + "," + fmt(p[1], 1); }).join(" ") + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
}
function u8Interior(n) { return (n - 2) * 180 / n; }
var U8_POLY_NAMES = { 3: "equilateral triangle", 4: "square", 5: "regular pentagon", 6: "regular hexagon", 8: "regular octagon", 10: "regular decagon", 12: "regular dodecagon" };

// 1. 10.15 L1 gen MC with figure: pick the top view from four drawn candidates.
E("u8-top-view-choice", 8, ["10.15"], 1, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 3, 5, 9);
    var occ = u8OccOf(hm);
    var trans = [[occ[0][0], occ[1][0]], [occ[0][1], occ[1][1]], [occ[0][2], occ[1][2]]];
    var mirror = occ.map(function (row) { return row.slice().reverse(); });
    var full = occ.map(function (row) { return row.map(function () { return 1; }); });
    var cands = [
      { g: occ, lab: "the top view", good: true },
      { g: trans, lab: "the top view turned sideways", good: false, why: "That candidate turns the plan sideways, swapping the back-to-front and left-to-right directions." },
      { g: mirror, lab: "the mirrored top view", good: false, why: "That candidate is the mirror image; the left and right sides are swapped." },
      { g: full, lab: "the fully filled top view", good: false, why: "That candidate fills every square, but some squares of the object hold no cubes." }
    ];
    var keys = cands.map(function (cd) { return u8Key(cd.g); });
    if (new Set(keys).size < 4) continue;
    cands = shuffle(cands);
    var gi = cands.findIndex(function (cd) { return cd.good; });
    var cell = 26, hmW = 3 * cell, body = figText(160,14,"Object (numbers = cubes on each square)",11,true);
    body += u8HM(hm, 160 - hmW / 2, 30, cell);
    var cc = 13, pos = [[52, 128], [196, 128], [52, 196], [196, 196]];
    cands.forEach(function (cd, i) {
      var w = cd.g[0].length * cc, h = cd.g.length * cc;
      body += u8Occ(cd.g, pos[i][0], pos[i][1], cc);
      body += figText(pos[i][0] + w / 2,pos[i][1] + h + 12,"View " + "ABCD"[i],11,true);
    });
    var fig = figSVG(320,252,body,"Height map of a block object and four candidate top views labelled A to D",{fixed:true});
    var opts = cands.map(function (cd, i) {
      return { t: "View " + "ABCD"[i], fb: cd.good ? "Correct. Every filled square matches a square that holds at least one cube, and the back row stays at the back." : cd.why };
    });
    var corr = opts[gi], rest = opts.filter(function (o, i) { return i !== gi; });
    var q = mcq("The top part of the diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. Which candidate below is the top view of the object? The top view shows one square for each stack, filled in.",
      corr, rest,
      "Looking straight down, height does not matter: a square is filled exactly when its stack has at least one cube. Matching the filled squares, back row to back row and left to right, gives <b>View " + "ABCD"[gi] + "</b>.",
      { mode: "top-choice", hm: u8Key(hm), good: gi });
    q.figure = fig;
    return q;
  }
  return mcq("Which candidate is the top view of the object?",
    { t: "View A", fb: "Correct." },
    [{ t: "View B", fb: "That swaps left and right." }, { t: "View C", fb: "That fills squares that hold no cubes." }, { t: "View D", fb: "That turns the plan sideways." }],
    "A square is filled exactly when its stack has at least one cube, so the top view is <b>View A</b>.", { mode: "top-choice", hm: "fb", good: 0 });
}, ["The top view cares only about which squares hold cubes, not how tall each stack is.", "Work through the back row first, marking each square filled or empty."]);

// 2. 10.18 L1 var: views of objects in the environment.
// Contextual story entries, December 16, 2026 (Jason's set-composition ruling:
// a contextual story entry deals at most once per set, bare symbolic entries
// keep cycling). Registered in the landing pass phase 2 on Jason's ruling
// that a borderline context which could repeat in a set is registered.
// CONTEXT: u8-env-views-var
// CONTEXT: u8-env-tess-var

E("u8-env-views-var", 8, ["10.18"], 1, "var", varset([
  function () {
    var q=mcq("Sofia sketches a cereal box standing on a kitchen table. From directly above, what shape does she draw for the top view?",
      { t: "A rectangle, the size of the top face of the box.", fb: "Correct. Looking straight down shows the top face in its true shape." },
      [{ t: "A tall rectangle showing the front face of the cereal box.", fb: "That is the front view; the top view shows only the top face." }, { t: "A square the size of the end panel of the box.", fb: "That is close to a side view; the top face is the long rectangle on top." }, { t: "A circle showing the whole box at once from above.", fb: "One view shows one direction only; from above you see the top face." }],
      "A view shows the face you are looking straight at. From above, that is the top face, so the top view is <b>a rectangle, the size of the top face of the box</b>.",
      { mode: "env-cereal" }); q.figure=m8BoxLabSVG("","","",false); return q;
  },
  function () {
    var q=mcq("A lighthouse is roughly a tall cylinder that gets a little narrower toward the top. Which description fits its top view?",
      { t: "A circle.", fb: "Correct. Looking straight down a cylinder shows a circle." },
      [{ t: "A rectangle.", fb: "That fits the front or side view of the tower, not the view from above." }, { t: "A triangle.", fb: "A triangle would fit a cone or pyramid shape seen from the side, not this tower from above." }, { t: "A long oval.", fb: "A view of the object shows the object only; from above the tower is a circle." }],
      "From directly above, a cylinder shows its round top face. So the top view is <b>a circle</b>.",
      { mode: "env-lighthouse" }); q.figure=m8CylLabSVG("","",false,false); return q;
  },
  function () {
    return mcq("Marcus draws the front view of a school bus parked facing him. What should his front view show?",
      { t: "A wide rectangle with the windshield, headlights and front wheels.", fb: "Correct. The front view shows the face of the bus that points at him." },
      [{ t: "A long rectangle with a row of side windows and two wheels.", fb: "That is the side view; the front view is the short end of the bus." }, { t: "A flat rectangle the size of the whole roof of the bus.", fb: "That is the top view; the front view stands upright." }, { t: "The bus cut in half lengthways so all the seats inside it show clearly.", fb: "A view drawing shows the outside face, not a cut through the object." }],
      "The front view shows the face pointing toward the viewer, so it shows <b>a wide rectangle with the windshield, headlights and front wheels</b>.",
      { mode: "env-bus" });
  },
  function () {
    return mcq("A mug sits on a table with its handle pointing to the right. Which description fits the right side view of the mug?",
      { t: "The body of the mug with the handle sticking out on the far side of the drawing.", fb: "Correct. From the right, you look along the handle direction and see the handle profile." },
      [{ t: "A circle for the top of the mug, seen from directly above the table.", fb: "That is the top view; a side view stands upright." }, { t: "The body of the mug with no handle showing at all on either side of the drawing of it.", fb: "That fits the left side view; from the right, the handle is in line with your view and shows." }, { t: "A flat line the full width of the mug, with nothing above or below it.", fb: "That would be an edge only; the side view shows the full height of the mug." }],
      "Each view shows the object from one direction. From the right side, the handle points toward you, so the view is <b>the body of the mug with the handle sticking out on the far side of the drawing</b>.",
      { mode: "env-mug" });
  },
  function () {
    return mcq("Priya photographs a ferry directly from the front as it comes into the wharf. In her photo, what happens to the long side of the ferry?",
      { t: "It points away from her, so the photo shows mainly the narrow bow end.", fb: "Correct. In a front view, the length runs away from the viewer and does not spread across the picture." },
      [{ t: "It spreads across the whole photo, showing every window along the side.", fb: "That describes a side view of the ferry, not the front view." }, { t: "It appears as a flat rectangle on top of the ferry.", fb: "That describes the top view; the photo is taken from the front." }, { t: "It doubles in length because the ferry is moving.", fb: "A view depends on direction, not on the ferry's speed." }],
      "In a front view, the long direction of the object points away from the viewer. So the photo shows <b>mainly the narrow bow end</b>.",
      { mode: "env-ferry" });
  }
]), ["Ask yourself which face of the object points straight at the viewer.", "Top views lie flat, front and side views stand upright, and each view shows one direction only."]);

// 3. 10.4 L1 var: which regular polygon tessellates on its own.
E("u8-regular-tessellates-var", 8, ["10.4"], 1, "var", varset([
  function () {
    var q=mcq("Which regular polygon tessellates on its own, covering a floor with no gaps and no overlaps?",
      { t: "Regular hexagon, interior angle 120°.", fb: "Correct. 360 divided by 120 is 3, so three hexagons meet exactly at each point." },
      [{ t: "Regular pentagon, interior angle 108°.", fb: "360 divided by 108 is not a whole number, so pentagons leave gaps at each point." }, { t: "Regular octagon, interior angle 135°.", fb: "360 divided by 135 is not a whole number, so octagons alone leave gaps." }, { t: "Regular dodecagon, interior angle 150°.", fb: "360 divided by 150 is not a whole number, so dodecagons alone leave gaps." }],
      "Copies meet at a point, so the interior angle must divide 360 exactly: \\[ \\begin{aligned} 360° \\div 120° &= 3 \\end{aligned} \\] So the <b>regular hexagon, interior angle 120°</b>, tessellates on its own.",
      { mode: "reg-hex" }); q.figure=m8PolyRowSVG([[6,"120\u00B0"],[5,"108\u00B0"],[8,"135\u00B0"],[12,"150\u00B0"]]); return q;
  },
  function () {
    var q=mcq("Which regular polygon tessellates on its own, covering a floor with no gaps and no overlaps?",
      { t: "Square, interior angle 90°.", fb: "Correct. 360 divided by 90 is 4, so four squares meet exactly at each point." },
      [{ t: "Regular pentagon, interior angle 108°.", fb: "360 divided by 108 is not a whole number, so pentagons leave gaps at each point." }, { t: "Regular heptagon, interior angle about 129°.", fb: "360 divided by about 129 is not a whole number, so heptagons leave gaps." }, { t: "Regular octagon, interior angle 135°.", fb: "360 divided by 135 is not a whole number, so octagons alone leave gaps." }],
      "Copies meet at a point, so the interior angle must divide 360 exactly: \\[ \\begin{aligned} 360° \\div 90° &= 4 \\end{aligned} \\] So the <b>square, interior angle 90°</b>, tessellates on its own.",
      { mode: "reg-square" }); q.figure=m8PolyRowSVG([[4,"90\u00B0"],[5,"108\u00B0"],[7,"\u2248129\u00B0"],[8,"135\u00B0"]]); return q;
  },
  function () {
    var q=mcq("Which regular polygon tessellates on its own, covering a floor with no gaps and no overlaps?",
      { t: "Equilateral triangle, interior angle 60°.", fb: "Correct. 360 divided by 60 is 6, so six triangles meet exactly at each point." },
      [{ t: "Regular pentagon, interior angle 108°.", fb: "360 divided by 108 is not a whole number, so pentagons leave gaps at each point." }, { t: "Regular decagon, interior angle 144°.", fb: "360 divided by 144 is not a whole number, so decagons leave gaps." }, { t: "Regular dodecagon, interior angle 150°.", fb: "360 divided by 150 is not a whole number, so dodecagons alone leave gaps." }],
      "Copies meet at a point, so the interior angle must divide 360 exactly: \\[ \\begin{aligned} 360° \\div 60° &= 6 \\end{aligned} \\] So the <b>equilateral triangle, interior angle 60°</b>, tessellates on its own.",
      { mode: "reg-tri" }); q.figure=m8PolyRowSVG([[3,"60\u00B0"],[5,"108\u00B0"],[10,"144\u00B0"],[12,"150\u00B0"]]); return q;
  },
  function () {
    var q=mcq("Three regular polygons are tried as patio tiles: a regular pentagon (108°), a regular hexagon (120°) and a regular octagon (135°). Which one covers the patio with no gaps?",
      { t: "The regular hexagon only.", fb: "Correct. Only 120 divides 360 exactly, giving 3 tiles at each point." },
      [{ t: "The regular pentagon only.", fb: "108 does not divide 360, so pentagons cannot meet exactly around a point." }, { t: "The regular octagon only.", fb: "135 does not divide 360, so octagons alone leave square-shaped gaps." }, { t: "All three cover the patio on their own.", fb: "Only one interior angle here divides 360 exactly; check each one." }],
      "Test each angle against 360: \\[ \\begin{aligned} 360° \\div 120° &= 3 \\\\ 360° \\div 108° &\\text{ is not whole} \\\\ 360° \\div 135° &\\text{ is not whole} \\end{aligned} \\] So <b>the regular hexagon only</b> covers the patio.",
      { mode: "reg-patio" }); q.figure=m8PolyRowSVG([[5,"108\u00B0"],[6,"120\u00B0"],[8,"135\u00B0"]]); return q;
  }
]), ["At each meeting point the angles must add to exactly 360 degrees.", "Divide 360 by the interior angle; the shape tessellates alone only when the answer is a whole number."]);

// 4. 10.6 L1 var: tessellations in the environment.
E("u8-env-tess-var", 8, ["10.6"], 1, "var", varset([
  function () {
    return mcq("Which description is a tessellation you can see in the environment? A tessellation covers a surface with no gaps and no overlaps.",
      { t: "Hexagonal cells in a honeycomb, fitted together edge to edge.", fb: "Correct. The hexagons cover the surface completely with no gaps." },
      [{ t: "Round stones scattered on a beach with sand showing between them.", fb: "Gaps of sand show between the stones, so the surface is not fully covered." }, { t: "Overlapping shingles nailed in rows on a roof.", fb: "Shingles overlap each other, and a tessellation has no overlaps." }, { t: "A single large painting hanging on a wall.", fb: "One picture does not repeat to cover a surface in a pattern of shapes." }],
      "A tessellation repeats shapes to cover a surface fully, with no gaps and no overlaps. That matches <b>hexagonal cells in a honeycomb, fitted together edge to edge</b>.",
      { mode: "env-honeycomb" });
  },
  function () {
    return mcq("A hallway floor is covered in square tiles laid in straight rows and columns, grout lines forming a grid. How would you describe this floor?",
      { t: "A tessellation of squares made by sliding the tile across and down.", fb: "Correct. The squares cover the floor fully and repeat by translation." },
      [{ t: "A tessellation of circles made by rotating one tile.", fb: "The tiles are squares, and circles would leave gaps between them." }, { t: "Not a tessellation, because the grout lines break the pattern.", fb: "Grout lines are just the edges of the tiles; the squares still cover the floor with no gaps." }, { t: "Not a tessellation, because all the tiles are the same shape and size.", fb: "A tessellation can use a single shape; using one shape is the simplest kind." }],
      "The squares cover the floor with no gaps or overlaps and repeat by sliding, so the floor is <b>a tessellation of squares made by sliding the tile across and down</b>.",
      { mode: "env-floor" });
  },
  function () {
    return mcq("Bricks in a wall are laid in rows, with each row shifted by half a brick. Why does the brick pattern count as a tessellation?",
      { t: "The rectangles cover the wall with no gaps and no overlaps, and the pattern repeats.", fb: "Correct. Shifting a row is still a repeating covering with no gaps." },
      [{ t: "Because bricks are heavy, strong building materials used for building walls outside.", fb: "The weight of the pieces has nothing to do with whether a pattern tessellates." }, { t: "Because each brick in the wall is a different size from all of its neighbours.", fb: "The bricks are the same size; the pattern works because they fit with no gaps." }, { t: "Because the wall is outdoors, where everyone walking past can see it.", fb: "Being outdoors does not decide it; the covering with no gaps or overlaps does." }],
      "A tessellation needs a repeating covering with no gaps and no overlaps, which is why <b>the rectangles covering the wall with no gaps and no overlaps, in a repeating pattern</b>, counts.",
      { mode: "env-brick" });
  },
  function () {
    return mcq("Which pattern found around a school is a tessellation?",
      { t: "A mosaic of small square and triangle tiles covering a bench top completely.", fb: "Correct. The tiles fit edge to edge and cover the whole bench top." },
      [{ t: "Pebbles glued randomly onto a board in no pattern, with board showing between them.", fb: "Board showing between the pebbles means gaps, so it is not a full covering." }, { t: "Stickers placed on a locker so that some cover parts of others.", fb: "Stickers covering each other are overlaps, which a tessellation does not have." }, { t: "A checkerboard rug with several squares cut out of it.", fb: "The cut-out squares are gaps in the covering, so the rug no longer tessellates there." }],
      "Look for a full covering with no gaps and no overlaps: <b>a mosaic of small square and triangle tiles covering a bench top completely</b>.",
      { mode: "env-mosaic" });
  }
]), ["Check the two tests: no gaps, and no overlaps.", "Name the shape doing the covering and how it repeats."]);

// 5. 10.15 L2 gen MC with figure: pick the front view from four drawn silhouettes.
E("u8-front-view-choice", 8, ["10.15"], 1, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 3, 5, 9);
    var front = u8FrontProf(hm), side = u8SideProf(hm);
    var backV = front.slice().reverse();
    var tall = front.map(function (v) { return Math.min(3, v + 1); });
    if (u8Key(tall) === u8Key(front)) tall = front.map(function (v) { return Math.max(0, v - 1); });
    var cands = [
      { p: front, good: true },
      { p: side, good: false, why: "That candidate is the right side view; its columns run front to back, not left to right." },
      { p: backV, good: false, why: "That candidate reverses left and right, which is what you would see from the back." },
      { p: tall, good: false, why: "That candidate changes a column height; each front column must match the tallest stack in that column." }
    ];
    var keys = cands.map(function (cd) { return u8Key(cd.p); });
    if (new Set(keys).size < 4) continue;
    cands = shuffle(cands);
    var gi = cands.findIndex(function (cd) { return cd.good; });
    var cell = 24, body = figText(160,14,"Object (numbers = cubes on each square)",11,true);
    body += u8HM(hm, 160 - 36, 30, cell);
    var cc = 11, pos = [[40, 148], [185, 148], [40, 218], [185, 218]];
    cands.forEach(function (cd, i) {
      body += u8Sil(cd.p, pos[i][0], pos[i][1] + 30, cc);
      body += figText(pos[i][0] + 16,pos[i][1] + 44,"View " + "ABCD"[i],11,true);
    });
    var fig = figSVG(320,268,body,"Height map of a block object and four candidate front views labelled A to D",{fixed:true});
    var opts = cands.map(function (cd, i) {
      return { t: "View " + "ABCD"[i], fb: cd.good ? "Correct. Each column matches the tallest stack in that column of the object, read left to right." : cd.why };
    });
    var corr = opts[gi], rest = opts.filter(function (o, i) { return i !== gi; });
    var q = mcq("The top part of the diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. Which candidate below is the front view of the object? In a front view, each column is as tall as the tallest stack in that column.",
      corr, rest,
      "Read the object column by column and take the larger of the back and front numbers: the front column heights are \\( " + u8ProfStr(front) + " \\). Matching silhouette is <b>View " + "ABCD"[gi] + "</b>.",
      { mode: "front-choice", hm: u8Key(hm), good: gi });
    q.figure = fig;
    return q;
  }
  return mcq("Which candidate is the front view of the object?",
    { t: "View A", fb: "Correct." },
    [{ t: "View B", fb: "That is a side view." }, { t: "View C", fb: "That reverses left and right." }, { t: "View D", fb: "That changes a column height." }],
    "Each front column matches the tallest stack in that column, so the front view is <b>View A</b>.", { mode: "front-choice", hm: "fb", good: 0 });
}, ["For each left-to-right column, the front view height is the tallest stack in that column.", "Write the column heights from the height map first, then match the silhouette."]);

// 6. 10.9 L2 gen MC with figure: three views shown, pick the matching object description.
E("u8-match-object", 8, ["10.9"], 2, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 3, 6, 10);
    var occ = u8OccOf(hm), front = u8FrontProf(hm), side = u8SideProf(hm), tot = u8Sum(hm);
    var ti = 0, tj = 0, tv = -1, r, c;
    for (r = 0; r < 2; r++) for (c = 0; c < 3; c++) if (hm[r][c] > tv) { tv = hm[r][c]; ti = r; tj = c; }
    var spots = (hm[0].concat(hm[1]).filter(function (v) { return v === tv; }).length);
    if (spots !== 1) continue;
    var rowName = ti === 0 ? "back row" : "front row";
    var colName = tj === 0 ? "left end" : (tj === 1 ? "middle" : "right end");
    var altRow = ti === 0 ? "front row" : "back row";
    var altCol = tj === 0 ? "right end" : "left end";
    var cell = 15;
    var body = figText(52,14,"TOP",11,true) + u8Occ(occ, 25, 24, cell);
    body += figText(160,14,"FRONT",11,true) + u8Sil(front, 130, 78, cell);
    body += figText(268,14,"RIGHT SIDE",11,true) + u8Sil(side, 245, 78, cell);
    body += figText(160,102,"Views of one block object",11,true);
    var fig = figSVG(320,112,body,"Top, front and right side views of a block object",{fixed:true});
    var corrT = "The tallest stack is " + fmt(tv) + " cubes, in the " + rowName + " at the " + colName + ", and the object uses " + fmt(tot) + " cubes in total.";
    var q = mcq("The diagram shows the top, front and right side views of a block object. Which description matches the object the views came from?",
      { t: corrT, fb: "Correct. The tallest column of the front and side views locates the tallest stack, and the views together fix the total." },
      [
        { t: "The tallest stack is " + fmt(tv) + " cubes, in the " + altRow + " at the " + colName + ", and the object uses " + fmt(tot) + " cubes in total.", fb: "That puts the tallest stack in the wrong row; match its position in the side view, where columns run front to back." },
        { t: "The tallest stack is " + fmt(tv) + " cubes, in the " + rowName + " at the " + altCol + ", and the object uses " + fmt(tot) + " cubes in total.", fb: "That mirrors the object left to right; match its position in the front view." },
        { t: "The tallest stack is " + fmt(tv) + " cubes, in the " + rowName + " at the " + colName + ", and the object uses " + fmt(tot + tv) + " cubes in total.", fb: "The position is right, but the total double-counts the tallest stack; add each stack once." }
      ],
      "The front view puts the tallest stack at the " + colName + ", the side view puts it in the " + rowName + ", and combining the views gives " + fmt(tot) + " cubes in total. So the matching description is: <b>the tallest stack is " + fmt(tv) + " cubes, in the " + rowName + " at the " + colName + ", and the object uses " + fmt(tot) + " cubes in total</b>.",
      { mode: "match-object", hm: u8Key(hm) });
    q.figure = fig;
    return q;
  }
  return mcq("The diagram shows the top, front and right side views of a block object. Which description matches the object the views came from?",
    { t: "The tallest stack is 3 cubes, in the back row at the left end, and the object uses 8 cubes in total.", fb: "Correct." },
    [{ t: "The tallest stack is 3 cubes, in the front row at the left end, and the object uses 8 cubes in total.", fb: "That puts the tallest stack in the wrong row." }, { t: "The tallest stack is 3 cubes, in the back row at the right end, and the object uses 8 cubes in total.", fb: "That mirrors the object." }, { t: "The tallest stack is 3 cubes, in the back row at the left end, and the object uses 11 cubes in total.", fb: "That double-counts the tallest stack." }],
    "Combining the views gives <b>the tallest stack of 3 cubes in the back row at the left end, with 8 cubes in total</b>.", { mode: "match-object", hm: "fb" });
}, ["Use the front view to place features left to right, and the side view to place them front to back.", "Find the tallest stack first: it is the tallest column in both the front and side views."]);

// 7. 10.10 L2 gen MC: predict the front view after a rotation on the plan.
E("u8-rotate-predict", 8, ["10.10"], 2, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 3, 5, 9);
    var turns = pick([1, 2, 3]);
    var rot = u8RotHM(hm, turns);
    var newFront = u8FrontProf(rot), oldFront = u8FrontProf(hm), newSide = u8SideProf(rot);
    var mirrorFront = newFront.slice().reverse();
    var optsT = [u8ProfStr(newFront), u8ProfStr(oldFront), u8ProfStr(newSide), u8ProfStr(mirrorFront)];
    if (new Set(optsT).size < 4) continue;
    // where does the tallest stack go?
    var ti = 0, tj = 0, tv = -1, r, c;
    for (r = 0; r < hm.length; r++) for (c = 0; c < hm[0].length; c++) if (hm[r][c] > tv) { tv = hm[r][c]; ti = r; tj = c; }
    if (hm.flat().filter(function (v) { return v === tv; }).length !== 1) continue;
    var dirWord = turns === 1 ? "90° clockwise" : (turns === 2 ? "180°" : "90° counterclockwise");
    var cell = 24, body = figText(160,14,"Object before the turn (numbers = cubes)",11,true);
    body += u8HM(hm, 124, 30, cell);
    var fig = figSVG(320,112,body,"Height map of a block object before a rotation",{fixed:true});
    var q = mcq("The diagram shows a block object as a height map. The whole object is turned " + dirWord + " on the table, seen from above. After the turn, what are the column heights of the front view, read left to right? Each height is the tallest stack in that column.",
      { t: u8ProfStr(newFront), fb: "Correct. Turning the plan and then taking the tallest stack in each new column gives these heights." },
      [
        { t: u8ProfStr(oldFront), fb: "Those are the front heights before the turn; the turn moves the stacks to new columns." },
        { t: u8ProfStr(newSide), fb: "That reads a side direction of the turned object rather than its front." },
        { t: u8ProfStr(mirrorFront), fb: "That reverses the turned front view left to right; check which end the tall stacks move to." }
      ],
      "Turn the height map " + dirWord + " first, then take the tallest stack in each column of the turned map. The turned front column heights are <b>" + u8ProfStr(newFront) + "</b>.",
      { mode: "rotate-predict", hm: u8Key(hm), turns: turns });
    q.figure = fig;
    return q;
  }
  return mcq("A block object is turned 180° on the table. What are the front view column heights after the turn?",
    { t: "1, 2, 3", fb: "Correct." },
    [{ t: "3, 2, 1", fb: "That is the view before the turn." }, { t: "2, 2, 2", fb: "That flattens the stacks." }, { t: "3, 1, 2", fb: "That scrambles the columns." }],
    "Turning the map 180 degrees reverses the columns, giving <b>1, 2, 3</b>.", { mode: "rotate-predict", hm: "fb", turns: 2 });
}, ["Turn the whole height map first, in the direction named, keeping the back of the map at the top.", "After turning, take the tallest stack in each column, left to right."]);

// 8. 10.16 L2 gen num, CR 2: front view squares after a described rotation.
E("u8-rotate-front-num", 8, ["10.16"], 2, "gen", function () {
  var hm = u8RandHM(2, 3, 3, 6, 10);
  var turns = pick([1, 2, 3]);
  var rot = u8RotHM(hm, turns);
  var prof = u8FrontProf(rot), ans = u8SumArr(prof);
  var dirWord = turns === 1 ? "90° clockwise" : (turns === 2 ? "180°" : "90° counterclockwise");
  var cell = 24, body = figText(160,14,"Object before the turn (numbers = cubes)",11,true);
  body += u8HM(hm, 124, 30, cell);
  var fig = figSVG(320,112,body,"Height map of a block object before a rotation",{fixed:true});
  var chain = prof.map(function (v, i) { return (i === 0 ? "" : " &+ ") + fmt(v); }).join("");
  var q = numq("The diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. The object is turned " + dirWord + " on the table, seen from above, and then the front view is drawn. How many squares show in that front view? Count each visible square in every column.",
    ans, 0,
    "Turn the map " + dirWord + ", then take the tallest stack in each column of the turned map: \\[ \\begin{aligned} \\text{front heights} &= " + u8ProfStr(prof) + " \\\\ \\text{squares} &= " + prof.join(" + ") + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So the front view after the turn shows <b>" + fmt(ans) + "</b> squares.",
    { mode: "rotate-front-num", hm: u8Key(hm), turns: turns });
  q.figure = fig;
  return q;
}, ["The rotation changes which stacks line up in each front column.", "Turn the map first, write the new column heights, then add them."]);

// 9. 10.17 L2 gen MC with figure: given the three views, pick the object (height map in words).
E("u8-build-from-views", 8, ["10.17"], 2, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 2, 5, 8);
    var occ = u8OccOf(hm), front = u8FrontProf(hm), side = u8SideProf(hm);
    var swapped = [hm[1], hm[0]];
    var mirrored = hm.map(function (row) { return row.slice().reverse(); });
    var lowered = hm.map(function (row) { return row.slice(); });
    var mi = 0, mj = 0, mv = -1, r, c;
    for (r = 0; r < 2; r++) for (c = 0; c < 3; c++) if (hm[r][c] > mv) { mv = hm[r][c]; mi = r; mj = c; }
    lowered[mi][mj] = mv - 1;
    var optsT = [u8HMStr(hm), u8HMStr(swapped), u8HMStr(mirrored), u8HMStr(lowered)];
    if (new Set(optsT).size < 4) continue;
    var cell = 15;
    var body = figText(52,14,"TOP",11,true) + u8Occ(occ, 25, 24, cell);
    body += figText(160,14,"FRONT",11,true) + u8Sil(front, 130, 78, cell);
    body += figText(268,14,"RIGHT SIDE",11,true) + u8Sil(side, 245, 78, cell);
    body += figText(160,102,"Build the object that has these views",11,true);
    var fig = figSVG(320,112,body,"Top, front and right side views of a block object",{fixed:true});
    var q = mcq("The diagram shows the top, front and right side views of a block object built from cubes. Which height map builds an object with exactly these views? In a height map, each number tells how many cubes are stacked on that square.",
      { t: optsT[0], fb: "Correct. Its top view, front column heights and side column heights all match the diagram." },
      [
        { t: optsT[1], fb: "That swaps the back and front rows; the side view would then read the wrong way." },
        { t: optsT[2], fb: "That mirrors the object left to right; the front view would be reversed." },
        { t: optsT[3], fb: "That lowers the tallest stack by one cube, so the front and side views would be shorter." }
      ],
      "The top view fixes which squares are used, the front view fixes the tallest stack in each column, and the side view fixes the tallest stack in each row. The map that satisfies all three is: <b>" + optsT[0] + "</b>",
      { mode: "build-from-views", hm: u8Key(hm) });
    q.figure = fig;
    return q;
  }
  return mcq("Which height map builds an object with the views shown?",
    { t: "Back row (left to right): 2, 0, 1. Front row (left to right): 1, 1, 1.", fb: "Correct." },
    [{ t: "Back row (left to right): 1, 1, 1. Front row (left to right): 2, 0, 1.", fb: "That swaps the rows." }, { t: "Back row (left to right): 1, 0, 2. Front row (left to right): 1, 1, 1.", fb: "That mirrors the object." }, { t: "Back row (left to right): 1, 0, 1. Front row (left to right): 1, 1, 1.", fb: "That lowers the tallest stack." }],
    "The map matching all three views is <b>Back row (left to right): 2, 0, 1. Front row (left to right): 1, 1, 1.</b>", { mode: "build-from-views", hm: "fb" });
}, ["Use all three views together: top for the footprint, front for column heights, side for row heights.", "Test each candidate map against the front view first; most wrong maps fail there."]);

// 10. 10.17 L2 gen num, CR 3: total cubes in the object shown as a height map.
E("u8-cubes-total-num", 8, ["10.17"], 1, "gen", function () {
  var hm = u8RandHM(2, 3, 3, 7, 12);
  var tot = u8Sum(hm);
  var cell = 26, body = figText(160,14,"Build this object (numbers = cubes on each square)",11,true);
  body += u8HM(hm, 121, 30, cell);
  var fig = figSVG(320,112,body,"Height map of a block object to build",{fixed:true});
  var flat = hm[0].concat(hm[1]);
  var q = numq("The diagram is the plan for a block object: each number tells how many cubes are stacked on that square. How many cubes are needed to build the object in total?",
    tot, 0,
    "Add the stack on every square, back row then front row: \\[ \\begin{aligned} \\text{total} &= " + flat.join(" + ") + " \\\\ &= " + fmt(tot) + " \\end{aligned} \\] So the object needs <b>" + fmt(tot) + "</b> cubes.",
    { mode: "cubes-total", hm: u8Key(hm) });
  q.figure = fig;
  return q;
}, ["Every number on the plan is one stack of cubes in the finished object.", "Add the back row numbers first, then the front row numbers."]);

// 11. 10.9 L2 gen num, CR 3: squares showing in the front view.
E("u8-front-squares-num", 8, ["10.9"], 1, "gen", function () {
  var hm = u8RandHM(2, 3, 3, 7, 12);
  var prof = u8FrontProf(hm), ans = u8SumArr(prof), tot = u8Sum(hm);
  var cell = 26, body = figText(160,14,"Object (numbers = cubes on each square)",11,true);
  body += u8HM(hm, 121, 30, cell);
  var fig = figSVG(320,112,body,"Height map of a block object",{fixed:true});
  var q = numq("The diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. How many squares show in the front view of the object? In the front view, a taller stack hides any shorter stack directly behind it.",
    ans, 0,
    "In each column only the taller stack shows, so the column heights are the larger number in each column: \\[ \\begin{aligned} \\text{front heights} &= " + u8ProfStr(prof) + " \\\\ \\text{squares} &= " + prof.join(" + ") + " \\\\ &= " + fmt(ans) + " \\end{aligned} \\] The object has " + fmt(tot) + " cubes, but the front view shows only <b>" + fmt(ans) + "</b> squares.",
    { mode: "front-squares", hm: u8Key(hm) });
  q.figure = fig;
  return q;
}, ["A view shows silhouettes, not every cube; hidden cubes do not add squares.", "For each column, compare the back and front numbers and keep the larger one, then add the three results."]);

// 12. 10.4 L2 gen num, CR 3: angles around a point with regular tiles.
E("u8-around-point-num", 8, ["10.4"], 1, "gen", function () {
  var mode = ri(0, 2), n, ang, k, ans, prompt, sol;
  var R = ri(24, 34), rot = ri(0, 50);
  if (mode === 0) {
    n = pick([3, 4, 6]); ang = u8Interior(n); ans = 360 / ang;
    prompt = "Copies of a " + U8_POLY_NAMES[n] + " are placed around a single point, corner to corner, with no gaps. The interior angle of the tile is " + fmt(ang) + " degrees. How many tiles meet at the point?";
    sol = "The angles around a point add to 360 degrees, and each tile adds one interior angle: \\[ \\begin{aligned} \\text{tiles} &= 360° \\div " + fmt(ang) + "° \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So <b>" + fmt(ans) + "</b> tiles meet at the point.";
  } else if (mode === 1) {
    n = pick([3, 4, 6, 8, 12]); ang = u8Interior(n); k = ri(1, Math.floor(359 / ang) - 0);
    if (k * ang >= 360) k = 1;
    ans = 360 - k * ang;
    prompt = "A " + U8_POLY_NAMES[n] + " has interior angle " + fmt(ang) + " degrees. " + fmt(k) + (k === 1 ? " copy is" : " copies are") + " placed around a point, corner to corner. How many degrees of the full 360 degrees around the point are still uncovered?";
    sol = "Find the angle the placed tiles cover, then subtract from a full turn: \\[ \\begin{aligned} \\text{covered} &= " + fmt(k) + " \\times " + fmt(ang) + "° = " + fmt(k * ang) + "° \\\\ \\text{uncovered} &= 360° - " + fmt(k * ang) + "° \\\\ &= " + fmt(ans) + "° \\end{aligned} \\] So <b>" + fmt(ans) + " degrees</b> are still uncovered.";
  } else {
    var pair = pick([["hexagon", 120, "triangle", 60, 1], ["hexagon", 120, "triangle", 60, 2], ["square", 90, "triangle", 60, 2]]);
    var covered = pair[4] * pair[1];
    ans = (360 - covered) / pair[3];
    prompt = "Tiles meet at a point with no gaps. At the point there are " + fmt(pair[4]) + " regular " + pair[0] + "s (interior angle " + fmt(pair[1]) + " degrees) and some equilateral triangles (interior angle 60 degrees). How many triangles meet at the point?";
    sol = "The angles around the point must add to 360 degrees: \\[ \\begin{aligned} \\text{left for triangles} &= 360° - " + fmt(pair[4]) + " \\times " + fmt(pair[1]) + "° = " + fmt(360 - covered) + "° \\\\ \\text{triangles} &= " + fmt(360 - covered) + "° \\div 60° \\\\ &= " + fmt(ans) + " \\end{aligned} \\] So <b>" + fmt(ans) + "</b> triangles meet at the point.";
    n = pair[0] === "hexagon" ? 6 : 4;
  }
  var fig = figSVG(120,120,u8RegPoly(60, 60, R, n || 6, rot),"A regular polygon tile",{fixed:true});
  var q = numq(prompt, ans, 0, sol, { mode: "around-point-" + mode,shape:("around-point-" + mode), n: n, k: k || 0 });
  q.figure = fig;
  return q;
}, ["Angles around a point add to exactly 360 degrees.", "Multiply the interior angle by the number of tiles placed, then compare with 360."]);

// 13. 10.5 L2 gen num, CR 2: the missing angle of an irregular quadrilateral, and tessellating.
// PK-flagged November 26, 2026 (Jason's D4 ruling; see the flag assignment at the end of this file).
E("u8-irregular-angle-num", 8, ["10.5"], 1, "gen", function () {
  for (var att = 0; att < 100; att++) {
    var a = ri(55, 130), b = ri(55, 130), c = ri(55, 130);
    var d = 360 - a - b - c;
    if (d < 40 || d > 160) continue;
    var R = ri(26, 34), rot = ri(0, 40);
    var fig = figSVG(120,120,u8RegPoly(60, 60, R, 4, rot),"An irregular quadrilateral tile",{fixed:true});
    var q = numq("An irregular quadrilateral tile has three interior angles of " + fmt(a) + " degrees, " + fmt(b) + " degrees and " + fmt(c) + " degrees. The interior angles of any quadrilateral add to 360 degrees. What is the fourth interior angle, in degrees?",
      d, 0,
      "Add the three known angles and subtract from 360: \\[ \\begin{aligned} \\text{known} &= " + fmt(a) + "° + " + fmt(b) + "° + " + fmt(c) + "° = " + fmt(a + b + c) + "° \\\\ \\text{fourth angle} &= 360° - " + fmt(a + b + c) + "° \\\\ &= " + fmt(d) + "° \\end{aligned} \\] So the fourth angle is <b>" + fmt(d) + " degrees</b>. Copies of any quadrilateral tessellate, because all four of its angles can meet at a point and add to exactly 360 degrees.",
      { mode: "irregular-quad", a: a, b: b, c: c });
    q.figure = fig;
    return q;
  }
  var qf = numq("An irregular quadrilateral tile has three interior angles of 80 degrees, 100 degrees and 90 degrees. What is the fourth interior angle, in degrees?",
    90, 0, "The angles add to 360 degrees: \\[ \\begin{aligned} 360° - (80° + 100° + 90°) &= 90° \\end{aligned} \\] So the fourth angle is <b>90 degrees</b>.", { mode: "irregular-quad", a: 80, b: 100, c: 90 });
  qf.figure = figSVG(120,120,u8RegPoly(60, 60, 30, 4, 10),"An irregular quadrilateral tile",{fixed:true});
  return qf;
}, ["The interior angles of a quadrilateral always add to 360 degrees.", "Add the three given angles first, then subtract from 360."]);

// 13A. 10.5 L2 gen MC: which irregular polygons tessellate, justified by angle measurements.
// SR only, no CRMARKS: the verdict-and-reason options cannot be stripped to a written form, so the
// entry must never deal into Section B (gate-bimodal caught an MC deal there on November 27, 2026;
// same rule as u9-complementary-check in Math 3201).
// Authored November 27, 2026 on Jason's ruling: after the D5 retagging, 10.5 had no regular entry
// (its only carrier, u8-irregular-angle-num above, is prior knowledge). Every verdict rests on the
// angle test: copies tessellate only if their angles can meet around a point and add to exactly 360.
E("u8-irregular-tessellate", 8, ["10.5"], 2, "gen", function () {
  var DIVS = [36, 40, 45, 60, 72, 90, 120];
  function quadAngles() {
    for (var att = 0; att < 200; att++) {
      var a = ri(60, 140), b = ri(60, 140), c = ri(60, 140), d = 360 - a - b - c;
      if (d < 55 || d > 145) continue;
      var angs = [a, b, c, d];
      if (new Set(angs).size < 3) continue;
      if (angs.every(function (x) { return DIVS.indexOf(x) >= 0; })) continue;
      return angs;
    }
    return [85, 95, 110, 70];
  }
  function triAngles() {
    for (var att = 0; att < 200; att++) {
      var a = ri(35, 110), b = ri(35, 110), c = 180 - a - b;
      if (c < 30 || c > 120) continue;
      var angs = [a, b, c];
      if (new Set(angs).size < 3) continue;
      if (angs.every(function (x) { return DIVS.indexOf(x) >= 0; })) continue;
      return angs;
    }
    return [50, 60, 70];
  }
  function listDeg(angs) {
    return angs.slice(0, -1).join(" degrees, ") + " degrees and " + angs[angs.length - 1] + " degrees";
  }
  var mode = pick(["quad", "tri", "hexno", "set"]);
  if (mode === "quad") {
    var qa = quadAngles();
    return mcq("An irregular quadrilateral tile has interior angles of " + listDeg(qa) + ". Can congruent copies of this tile cover a floor with no gaps and no overlaps?",
      { t: "Yes. Its four angles add to 360 degrees, so one of each angle can meet at a point and fill it exactly.", fb: "Correct: the four angles fill the point exactly." },
      [{ t: "Yes, because each of its angles divides 360 degrees evenly.", fb: "Not every angle here divides 360; the four angles fill the point together." },
       { t: "No. Only regular polygons can tessellate.", fb: "Irregular polygons can tessellate too; every quadrilateral does." },
       { t: "No. Its angles are all different, so copies of it would leave gaps.", fb: "Different angles are fine when they add to exactly 360 around a point." }],
      "For copies of a tile to cover a floor with no gaps or overlaps, the angles that meet at each point must add to exactly 360 degrees. The four interior angles add to \\[ \\begin{aligned} " + qa[0] + "° + " + qa[1] + "° + " + qa[2] + "° + " + qa[3] + "° &= 360° \\end{aligned} \\] so one of each angle can meet at every point and fill it exactly. So the quadrilateral <b>does tessellate</b>.",
      { mode: "quad", angles: qa });
  }
  if (mode === "tri") {
    var ta = triAngles();
    return mcq("An irregular triangle tile has interior angles of " + listDeg(ta) + ". Can congruent copies of this tile cover a floor with no gaps and no overlaps?",
      { t: "Yes. Two copies of each angle can meet at a point, and 2 × (" + ta[0] + " + " + ta[1] + " + " + ta[2] + ") = 360 degrees.", fb: "Correct: two of each angle make 360 around a point." },
      [{ t: "No. Its angles add to 180 degrees, not 360 degrees, so they cannot fill a point.", fb: "Copies meet at a point, so each angle appears more than once around it." },
       { t: "No. Only equilateral triangles can tessellate.", fb: "Every triangle tessellates, not just equilateral ones." },
       { t: "Yes, because each of its angles divides 360 degrees evenly.", fb: "Not every angle here divides 360; the angles work in combination." }],
      "For copies of a tile to cover a floor with no gaps or overlaps, the angles that meet at each point must add to exactly 360 degrees. The three interior angles add to 180 degrees, so two copies of each angle meeting at a point add to \\[ \\begin{aligned} 2 \\times (" + ta[0] + "° + " + ta[1] + "° + " + ta[2] + "°) &= 2 \\times 180° \\\\ &= 360° \\end{aligned} \\] which fills the point exactly. So the triangle <b>does tessellate</b>.",
      { mode: "tri", angles: ta });
  }
  if (mode === "hexno") {
    var pair = pick([[100, 140], [105, 135]]);
    var ha = [pair[0], pair[1], pair[0], pair[1], pair[0], pair[1]];
    var s3 = [3 * pair[0], 2 * pair[0] + pair[1], pair[0] + 2 * pair[1], 3 * pair[1]];
    return mcq("An irregular hexagon tile has interior angles of " + listDeg(ha) + ". Can congruent copies of this tile cover a floor with no gaps and no overlaps?",
      { t: "No. No combination of its angles adds to exactly 360 degrees, so its angles cannot fill the space around a point.", fb: "Correct: no meeting of its angles can fill a point." },
      [{ t: "Yes. Its six angles add to 720 degrees, and 720 is a multiple of 360.", fb: "The total of all six angles is not the test; the angles around each point must add to 360." },
       { t: "Yes. It has six sides, and regular hexagons tessellate.", fb: "A regular hexagon's 120 degree angles divide 360; this tile's angles do not combine to 360." },
       { t: "No. An irregular polygon can never tessellate.", fb: "Irregular triangles and quadrilaterals do tessellate; this hexagon fails on its angles." }],
      "For copies of a tile to cover a floor with no gaps or overlaps, the angles that meet at each point must add to exactly 360 degrees. Only three of its angles can meet at a point: two add to at most " + (2 * pair[1]) + " degrees, and four add to at least " + (4 * pair[0]) + " degrees. The three-angle totals are \\[ \\begin{aligned} " + s3[0] + "°, \\quad " + s3[1] + "°, \\quad " + s3[2] + "°, \\quad " + s3[3] + "° \\end{aligned} \\] and none of them is 360 degrees, so a gap or an overlap is unavoidable. So the hexagon <b>does not tessellate</b>.",
      { mode: "hexno", angles: ha });
  }
  var qa2 = quadAngles(), ta2 = triAngles(), pa = [95, 105, 110, 115, 115];
  return mcq("Three irregular tiles are on a table. Tile 1 is a quadrilateral with interior angles of " + listDeg(qa2) + ". Tile 2 is a triangle with interior angles of " + listDeg(ta2) + ". Tile 3 is a pentagon with interior angles of " + listDeg(pa) + ". Which of the tiles can cover a floor in congruent copies, with no gaps and no overlaps?",
    { t: "Tiles 1 and 2 only.", fb: "Correct: the quadrilateral and the triangle pass the angle test; the pentagon does not." },
    [{ t: "All three tiles.", fb: "The pentagon's angles cannot fill a point, so it cannot tessellate." },
     { t: "Tile 1 only.", fb: "The triangle tessellates too: two of each angle make 360 around a point." },
     { t: "Tiles 1 and 3 only.", fb: "The pentagon fails the angle test, and the triangle passes it." }],
    "The angles that meet at each point must add to exactly 360 degrees. Tile 1: its four angles add to " + qa2[0] + "° + " + qa2[1] + "° + " + qa2[2] + "° + " + qa2[3] + "° = 360°, so one of each angle fills every point, and it tessellates. Tile 2: its angles add to 180°, so two copies of each angle add to 360° at every point, and it tessellates. Tile 3: at most three of its angles can meet at a point, because the four smallest already add to 95° + 105° + 110° + 115° = 425°, and its three largest add to only 110° + 115° + 115° = 340°, short of 360°, so its angles can never fill a point. So the tiles that tessellate are <b>Tiles 1 and 2 only</b>.",
    { mode: "set", quad: qa2, tri: ta2, penta: pa });
}, ["Angles around a point add to exactly 360 degrees.", "Check whether the angles, or copies of them, can be combined to make exactly 360."]);

// 14. 10.7 L2 gen MC with figure: which single transformation maps tile 1 to tile 2.
E("u8-tess-transform", 8, ["10.7"], 1, "gen", function () {
  var mode = pick(["translation", "reflection", "rotation"]);
  var s = ri(26, 34), gap = ri(14, 22);
  // Asymmetric tile: a right triangle with a dot near its right-angle corner.
  function tile(cx, cy, kind) {
    var pts;
    if (kind === "base") pts = [[cx - s / 2, cy + s / 2], [cx + s / 2, cy + s / 2], [cx - s / 2, cy - s / 2]];
    if (kind === "mirror") pts = [[cx - s / 2, cy + s / 2], [cx + s / 2, cy + s / 2], [cx + s / 2, cy - s / 2]];
    if (kind === "rot") pts = [[cx + s / 2, cy - s / 2], [cx - s / 2, cy - s / 2], [cx + s / 2, cy + s / 2]];
    var dot = kind === "base" ? [cx - s / 2 + 7, cy + s / 2 - 7] : (kind === "mirror" ? [cx + s / 2 - 7, cy + s / 2 - 7] : [cx + s / 2 - 7, cy - s / 2 + 7]);
    return '<polygon points="' + pts.map(function (p) { return fmt(p[0], 1) + "," + fmt(p[1], 1); }).join(" ") + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="2"/><circle cx="' + fmt(dot[0], 1) + '" cy="' + fmt(dot[1], 1) + '" r="3.2" fill="' + FIG_INK + '"/>';
  }
  var kind2 = mode === "translation" ? "base" : (mode === "reflection" ? "mirror" : "rot");
  var body = tile(70, 60, "base") + tile(70 + s + gap + 40, 60, kind2);
  body += figText(70,60 - s / 2 - 16,"Tile 1",12,true) + figText(70 + s + gap + 40,60 - s / 2 - 16,"Tile 2",12,true);
  var W = 70 + s + gap + 40 + 60;
  var fig = figSVG(W,120,body,"Two tiles in a tessellation pattern, the second an image of the first",{fixed:true});
  var desc = {
    translation: "Tile 2 is tile 1 slid sideways: same size, same way up, and the dot stays by the same corner.",
    reflection: "Tile 2 is tile 1 flipped over: the dot moves to the matching corner on the other side, like a mirror image.",
    rotation: "Tile 2 is tile 1 turned around a point: the dot travels with its corner as the tile spins."
  };
  var names = { translation: "A translation (a slide)", reflection: "A reflection (a flip)", rotation: "A rotation (a turn)" };
  var others = ["translation", "reflection", "rotation"].filter(function (m) { return m !== mode; });
  var q = mcq("The diagram shows two neighbouring tiles in a tessellation. Each tile is a right triangle with a dot near one corner. Which transformation maps Tile 1 onto Tile 2?",
    { t: names[mode], fb: "Correct. " + desc[mode] },
    [
      { t: names[others[0]], fb: "Look at the dot: its position rules this out. " + desc[mode] },
      { t: names[others[1]], fb: "Look at the dot: its position rules this out. " + desc[mode] },
      { t: "An enlargement (a resize)", fb: "The two tiles are exactly the same size, so no resize is involved." }
    ],
    "Compare the dot and the corners of the two tiles. " + desc[mode] + " So the transformation is <b>" + names[mode].toLowerCase() + "</b>.",
    { mode: "tess-transform-" + mode, s: s, gap: gap });
  q.figure = fig;
  return q;
}, ["Track one marked feature, like the dot, from the first tile to the second.", "A slide keeps the tile the same way up, a flip mirrors it, and a turn spins it."]);

// 15. 10.13 L2 var: which plan creates a tessellation.
E("u8-create-tess-var", 8, ["10.13"], 1, "var", varset([
  function () {
    return mcq("A student creates a tessellation from copies of one square tile. Which plan works, and why?",
      { t: "Slide copies across and down in a grid; the area covered is the number of tiles times the area of one tile.", fb: "Correct. Sliding (translating) squares fills the plane, and sliding keeps each tile's area unchanged." },
      [{ t: "Rotate each copy a little more than the last so the pattern fans out; the area grows larger and larger as the fan spreads wider.", fb: "Fanning the tiles opens wedge gaps between them, so the plane is not covered." }, { t: "Shrink each copy slightly so they fit more easily; the total area covered stays exactly the same as before.", fb: "Shrinking leaves gaps, and changing tile size changes the total area covered." }, { t: "Overlap each copy a little over the last; the overlaps keep the total area the same.", fb: "Overlaps cover some ground twice and are not allowed in a tessellation." }],
      "Squares tessellate by translation on a grid, and transformations do not change a tile's area. So the working plan is to <b>slide copies across and down in a grid; the area covered is the number of tiles times the area of one tile</b>.",
      { mode: "create-square" });
  },
  function () {
    return mcq("A class makes a floor pattern from equilateral triangles and squares together. Which statement about the finished tessellation is true?",
      { t: "At each point the angles add to 360 degrees, and the total area is the sum of the areas of all the tiles.", fb: "Correct. Angle sums of 360 keep the covering gap-free, and combining tiles adds their areas." },
      [{ t: "At each point the angles add to 180 degrees, because the tiles lie flat on the floor of the classroom.", fb: "Around a point on a flat floor the angles add to 360 degrees, not 180." }, { t: "The total area of the whole finished pattern is the area of one triangle times the area of one square.", fb: "Areas of combined tiles add; they are not multiplied together." }, { t: "The pattern works only if every tile in it is rotated by exactly the same angle as all the others.", fb: "Tiles in a mixed tessellation can be turned by different amounts; the angle sum at each point is what matters." }],
      "A tessellation needs angle sums of 360 degrees at every point, and areas add when shapes are combined. So <b>at each point the angles add to 360 degrees, and the total area is the sum of the areas of all the tiles</b>.",
      { mode: "create-mixed" });
  },
  function () {
    return mcq("Which plan creates a tessellation using regular hexagons and equilateral triangles?",
      { t: "Surround each hexagon with triangles in its gaps, repeating the group by sliding it across the floor.", fb: "Correct. Hexagon angles of 120 degrees and triangle angles of 60 degrees combine to 360 at each point, and the group repeats by translation." },
      [{ t: "Place the hexagons in a row and leave the gaps empty so the triangles can be added later into the empty spaces.", fb: "Empty gaps mean the surface is not covered, so it is not yet a tessellation." }, { t: "Use only hexagons, but push each row halfway into the row above so the rows lock together.", fb: "Pushing rows into each other creates overlaps, which a tessellation does not allow." }, { t: "Cut each triangle in half and discard the halves so the pieces left over fit into the gaps.", fb: "Discarding pieces changes the shapes and their areas; a tessellation uses whole tiles that fit as they are." }],
      "The hexagon (120 degrees) and triangle (60 degrees) angles combine to 360 degrees at a point, and the finished group repeats by sliding. So the plan is to <b>surround each hexagon with triangles in its gaps, repeating the group by sliding it across the floor</b>.",
      { mode: "create-hex-tri" });
  },
  function () {
    return mcq("A student tessellates a page with copies of a fish shape made earlier. Every copy is the same size, and neighbouring fish are flipped over so head meets tail. Which description of the tessellation is correct?",
      { t: "It is built with reflections, and its total area is the number of fish times the area of one fish.", fb: "Correct. Flipping is reflection, and reflections preserve area." },
      [{ t: "It is built with enlargements, and its total area is twice the area of one single fish.", fb: "All the copies are the same size, so no enlargement is used, and the total is the count times one area." }, { t: "It is built with rotations only, and reflections would change the area of each fish in the pattern.", fb: "The fish are flipped, which is reflection, and a reflection keeps area the same." }, { t: "It is not a tessellation unless the fish also overlap slightly along their edges.", fb: "A tessellation must have no overlaps; flipped copies that meet edge to edge are enough." }],
      "Flipping a copy over is a reflection, and reflections, like all rigid transformations, preserve area. So the tessellation is <b>built with reflections, and its total area is the number of fish times the area of one fish</b>.",
      { mode: "create-fish" });
  }
]), ["A working plan must cover with no gaps and no overlaps, and areas add across tiles.", "Name the transformation doing the repeating, then check what happens to area."]);

// 16. 10.8 L3 gen MC with figure: a combination of transformations in a tessellation.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 10.8 names identifying a combination of transformations in a given tessellation; the entry's single fixed variant states the flip and the shift in its own stem, so the student matches the stem's description to the option that names it. Indicator-wording ceiling.
// LEVELBASIS: u8-combo-transform=identify a glide reflection in a tessellation (10.8)
E("u8-combo-transform", 8, ["10.8"], 2, "gen", function () {
  var s = ri(26, 34), gap = ri(16, 24), lift = ri(6, 12);
  function tile(cx, cy, kind) {
    var pts;
    if (kind === "base") pts = [[cx - s / 2, cy + s / 2], [cx + s / 2, cy + s / 2], [cx - s / 2, cy - s / 2]];
    else pts = [[cx - s / 2, cy - s / 2], [cx + s / 2, cy - s / 2], [cx + s / 2, cy + s / 2]];
    var dot = kind === "base" ? [cx - s / 2 + 7, cy + s / 2 - 7] : [cx + s / 2 - 7, cy - s / 2 + 7];
    return '<polygon points="' + pts.map(function (p) { return fmt(p[0], 1) + "," + fmt(p[1], 1); }).join(" ") + '" fill="' + FIG_SHADE + '" stroke="' + FIG_INK + '" stroke-width="2"/><circle cx="' + fmt(dot[0], 1) + '" cy="' + fmt(dot[1], 1) + '" r="3.2" fill="' + FIG_INK + '"/>';
  }
  var cx2 = 70 + s + gap + 40;
  var body = tile(70, 66, "base") + tile(cx2, 66 - lift, "flip");
  body += figText(70,66 - s / 2 - 16,"Tile 1",12,true) + figText(cx2,66 - lift - s / 2 - 16,"Tile 2",12,true);
  var fig = figSVG(cx2 + 60,132,body,"Two tiles in a pattern where the second is flipped and shifted from the first",{fixed:true});
  var q = mcq("The diagram shows two neighbouring tiles in a tessellation. Each tile is a right triangle with a dot near one corner. Tile 2 is flipped over compared with Tile 1, and it also sits higher and further right. Which description best fits the transformation from Tile 1 to Tile 2?",
    { t: "A reflection combined with a translation (a glide reflection).", fb: "Correct. The tile is mirrored and also shifted, so two transformations act together." },
    [
      { t: "A reflection on its own, with no shift along the pattern.", fb: "A reflection alone would put the tile directly across a mirror line, with no extra shift along the pattern." },
      { t: "A translation on its own, sliding the tile without flipping it over.", fb: "A translation keeps the tile the same way up; this tile is flipped, so a slide alone cannot do it." },
      { t: "A rotation on its own, turning the tile about a point.", fb: "A single turn would keep the tile's handedness; the dot shows the tile has been mirrored as well as moved." }
    ],
    "The dot shows the tile has been mirrored, and its position shows it has also been shifted sideways and up. Two transformations act together: <b>a reflection combined with a translation (a glide reflection)</b>.",
    { mode: "combo-glide", s: s, gap: gap, lift: lift });
  q.figure = fig;
  return q;
}, ["Check two things separately: has the tile been flipped, and has it been shifted?", "When a tile is both mirrored and moved along, the transformation is a combination."]);

// 17. 10.14 L3 var: creating a new tessellating shape from a tessellating polygon.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. 10.14 names creating a new tessellating shape by transforming a portion of a given tessellating polygon and describing the result in terms of transformations and conservation of area; as delivered the student recognizes the taught cut-and-move principle and its area conservation across the variants, and the distractors fail on their face (area growing, the cut piece discarded). Recognition test.
// LEVELBASIS: u8-new-shape-var=apply the cut-and-move construction and conservation of area to a modified tessellating shape (10.14)
E("u8-new-shape-var", 8, ["10.14"], 2, "var", varset([
  function () {
    var q=mcq("A square tessellates. A student cuts a small triangle from the middle of the square's left side and tapes the same triangle onto the middle of the right side. What is true of the new shape?",
      { t: "It still tessellates by sliding, and its area is the same as the square's.", fb: "Correct. The bump on one side fits the notch on the opposite side, and moving a piece keeps the total area unchanged." },
      [{ t: "It still tessellates, but its area is larger than the square's.", fb: "The triangle was moved, not added; no new material was created, so the area is unchanged." }, { t: "It no longer tessellates, because only the original square can tile the plane.", fb: "Shapes made this way do tessellate; the matching bump and notch are exactly what makes copies fit." }, { t: "It tessellates only if the cut triangle is thrown away.", fb: "Throwing the piece away leaves a notch with nothing to fill it and reduces the area." }],
      "The piece cut from one side is added to the opposite side, so copies fit bump into notch under a slide, and the area is conserved. So <b>it still tessellates by sliding, and its area is the same as the square's</b>.",
      { mode: "new-square-slide" }); q.figure=m8NotchSquareSVG(); return q;
  },
  function () {
    return mcq("An equilateral triangle tessellates. A student cuts a small piece from one side and tapes it onto the next side of the same triangle, turning the piece as she moves it. Copies of the new shape are fitted together by turning each copy one third of a full turn about a corner. Which statement describes the result?",
      { t: "The new shape tessellates using rotations, and its area equals the triangle's area.", fb: "Correct. The moved piece matches the cut on the neighbouring copy under a 120 degree turn, and the area is conserved." },
      [{ t: "The new shape tessellates using translations only, and its area is smaller.", fb: "Moving a piece to an adjacent side pairs copies under rotation, not a plain slide, and no area is lost." }, { t: "The new shape cannot tessellate, because it is no longer a polygon with straight sides only left.", fb: "Non-polygon shapes can tessellate; the cut and added piece match between neighbouring copies." }, { t: "The new shape tessellates, but only after each copy is enlarged to twice its size.", fb: "All copies stay the same size; enlarging is not part of the method." }],
      "Cutting a piece from one side and adding it to the adjacent side pairs copies under a turn of 120 degrees, and moving a piece conserves area. So <b>the new shape tessellates using rotations, and its area equals the triangle's area</b>.",
      { mode: "new-triangle-rotate" });
  },
  function () {
    return mcq("A student wants to turn a tessellating parallelogram into a new tessellating shape. Which method works?",
      { t: "Cut a curve from the top side and tape the same curve onto the bottom side, then repeat copies by sliding.", fb: "Correct. Opposite sides of a parallelogram pair up under a slide, so the curve and its copy fit together and area is conserved." },
      [{ t: "Cut a curve from the top side and discard it, then repeat copies by sliding them across the whole page in rows.", fb: "Discarding the piece leaves a gap no copy can fill, and the area changes." }, { t: "Cut a curve from the top side and tape it onto the top side as well, right above where it was cut from.", fb: "Adding to the same side leaves the bottom side straight, so bumps meet bumps and the copies cannot fit." }, { t: "Stretch the parallelogram out to twice its width and cut a small piece from one of its corners.", fb: "Stretching changes the shape's angles, so the copies no longer meet cleanly around each point." }],
      "Pieces moved between opposite sides of a tessellating shape keep the fit under a slide and conserve area. So the working method is to <b>cut a curve from the top side and tape the same curve onto the bottom side, then repeat copies by sliding</b>.",
      { mode: "new-parallelogram" });
  },
  function () {
    return mcq("After modifying a hexagon that tessellates, a student checks her new shape and finds its area is greater than the hexagon's area. What must have happened in her modification?",
      { t: "She added a piece without cutting the same piece away somewhere else.", fb: "Correct. Area grows only when material is added without an equal piece being removed." },
      [{ t: "She moved a piece from one side of the shape to the opposite side.", fb: "Moving a piece keeps the total amount of material, and so the area, the same." }, { t: "She flipped the shape over before copying it for the pattern she made.", fb: "Flipping is a reflection; it does not change area." }, { t: "She rotated each copy by 60 degrees as she placed it in the pattern.", fb: "Rotating copies does not change the area of the shape itself." }],
      "Transformations and moving pieces conserve area; area can grow only when extra material is added. So <b>she added a piece without cutting the same piece away somewhere else</b>.",
      { mode: "new-area-check" });
  }
]), ["The reliable method moves a piece from one side to the side it pairs with, so copies still fit.", "Moving a piece never changes total area; adding or discarding a piece does."]);

// 18. 10.17 L3 gen num, CR 3: greatest number of cubes that could match given views.
// Level 3 audit Nov 30, 2026: FLAGGED for Jason; the level is left at 3 pending his ruling, per the audit protocol for taught-routine calls. The greatest-cubes deal turns on a constraint the student must assemble across the three views (each stack is capped by the smaller of its front and side column heights, summed over the top view). Whether that maximum form is a taught problem type for 10.17 or an untaught assembly is the deciding question, and the guide does not settle it: 10.17 names building a 3-D object given the views, and its Focus for Learning covers drawing, comparing and building from views without naming a greatest or least count. Constraint test if untaught; taught routine if the maximum form is rehearsed.
// LEVELBASIS: u8-build-max-num=greatest possible cube count consistent with the three views (10.17)
E("u8-build-max-num", 8, ["10.17"], 3, "gen", function () {
  for (var att = 0; att < 200; att++) {
    var hm = u8RandHM(2, 3, 3, 6, 10);
    var front = u8FrontProf(hm), side = u8SideProf(hm); // side listed front row to back row
    var occ = u8OccOf(hm);
    var used = occ[0].concat(occ[1]).filter(function (v) { return v; }).length;
    if (used < 5) continue;
    // tallest possible stack on a used square: limited by both its column and row maxima.
    var rowsFB = [hm[1], hm[0]]; // front row first, matching side order
    var tot = 0, rF, c;
    for (rF = 0; rF < 2; rF++) for (c = 0; c < 3; c++) {
      if (rowsFB[rF][c] > 0 || occ[rF === 0 ? 1 : 0][c]) { /* occupancy check below */ }
    }
    tot = 0;
    var occFB = [occ[1], occ[0]];
    for (rF = 0; rF < 2; rF++) for (c = 0; c < 3; c++) if (occFB[rF][c]) tot += Math.min(front[c], side[rF]);
    if (tot <= u8Sum(hm)) continue;
    var cell = 15;
    var body = figText(52,14,"TOP",11,true) + u8Occ(occ, 25, 24, cell);
    body += figText(160,14,"FRONT: " + u8ProfStr(front),11,true) + u8Sil(front, 130, 78, cell);
    body += figText(268,14,"SIDE: " + u8ProfStr(side),11,true) + u8Sil(side, 245, 78, cell);
    body += figText(160,104,"Side view columns run front to back",10,false);
    var fig = figSVG(320,114,body,"Top, front and side views of a block object",{fixed:true});
    var q = numq("The diagram shows the top, front and right side views of a block object. The front view column heights are " + u8ProfStr(front) + ", and the side view column heights, read from the front of the object to the back, are " + u8ProfStr(side) + ". What is the greatest possible number of cubes in an object with exactly these views?",
      tot, 0,
      "A stack on a given square can be no taller than its front column height and no taller than its side column height, so its greatest height is the smaller of the two. Adding those greatest heights over every filled square of the top view gives \\[ \\begin{aligned} \\text{greatest total} &= " + fmt(tot) + " \\end{aligned} \\] So the greatest possible number of cubes is <b>" + fmt(tot) + "</b>.",
      { mode: "build-max", hm: u8Key(hm), tot: tot });
    q.figure = fig;
    return q;
  }
  return numq("What is the greatest possible number of cubes in an object whose front view heights are 2, 2 and whose top view is a single row of 2 squares, with side view height 2?",
    4, 0, "Each stack can be as tall as the smaller of its column and row limits, 2, and there are 2 squares: \\[ \\begin{aligned} 2 \\times 2 &= 4 \\end{aligned} \\] So the greatest total is <b>4</b>.", { mode: "build-max", hm: "fb", tot: 4 });
}, ["Each stack is limited by two views at once: its front column and its side column.", "For every filled square in the top view, take the smaller of the two limiting heights, then add."]);

// 19. 10.13 L3 gen num, CR 2: mixed regular shapes around a point in a created tessellation.
// Level 3 audit Nov 30, 2026: retagged 3 to 2. The angles-around-a-point completion is the taught check for shapes meeting at a point in a tessellation (10.13): subtract the given interior angles from 360 degrees, then share the remainder or read it off. Indicator-wording ceiling.
// LEVELBASIS: u8-mixed-point-num=use angles around a point to complete a tessellation vertex (10.13)
E("u8-mixed-point-num", 8, ["10.13"], 2, "gen", function () {
  var mode = ri(0, 2), ans, prompt, sol, n;
  var R = ri(24, 33), rot = ri(0, 50);
  if (mode === 0) {
    ans = 360 - 135 - 90;
    n = 8;
    prompt = "A student creates a tessellation with regular octagons (interior angle 135 degrees) and squares (interior angle 90 degrees). At one point in the pattern, an octagon and a square already meet. A second octagon is placed in the remaining space. What is the interior angle, in degrees, of that remaining space before the second octagon is placed? In other words, how many degrees around the point are left after the first octagon and the square?";
    sol = "Angles around a point add to 360 degrees: \\[ \\begin{aligned} \\text{remaining} &= 360° - 135° - 90° \\\\ &= " + fmt(ans) + "° \\end{aligned} \\] The remaining <b>" + fmt(ans) + " degrees</b> exactly match the 135 degree interior angle of the second octagon, which is why octagons and squares tessellate together.";
  } else if (mode === 1) {
    ans = 4;
    n = 6;
    prompt = "A student creates a tessellation using regular hexagons (interior angle 120 degrees) and equilateral triangles (interior angle 60 degrees). At each point, one hexagon meets the point, and the rest of the point is filled by triangles. How many triangles meet at each point?";
    sol = "Subtract the hexagon angle from a full turn, then share the rest among 60 degree triangle angles: \\[ \\begin{aligned} \\text{remaining} &= 360° - 120° = 240° \\\\ \\text{triangles} &= 240° \\div 60° \\\\ &= 4 \\end{aligned} \\] So <b>4</b> triangles meet at each point.";
  } else {
    ans = 120;
    n = 12;
    prompt = "A student creates a tessellation using three shapes at each point: a regular dodecagon (interior angle 150 degrees), a square (interior angle 90 degrees) and one regular hexagon. What is the interior angle, in degrees, that the hexagon must contribute at the point for the three shapes to fill it exactly?";
    sol = "The three angles must add to a full turn: \\[ \\begin{aligned} \\text{hexagon angle} &= 360° - 150° - 90° \\\\ &= 120° \\end{aligned} \\] So the third shape must contribute <b>120 degrees</b>, which is exactly the interior angle of a regular hexagon, so the combination fills the point with no gap.";
  }
  var fig = figSVG(120,120,u8RegPoly(60, 60, R, n, rot),"A regular polygon tile used in the pattern",{fixed:true});
  var q = numq(prompt, ans, 0, sol, { mode: "mixed-point-" + mode, n: n });
  q.figure = fig;
  return q;
}, ["Angles around a point in a tessellation add to exactly 360 degrees.", "Add the angles already at the point and subtract from 360."]);

/* Prior knowledge flag, November 26, 2026 (Jason's ruling on the Math 8
   guide audit, finding D4): u8-irregular-angle-num is prior knowledge, not
   enrichment. The Math 7 guide (MA7.9.13, Focus for Learning) treats "the
   sum of the angles of any quadrilateral is 360 degrees" as knowledge
   Grade 7 students build on, so the quadrilateral angle sum this entry
   rehearses is established Grade 7 knowledge feeding Math 8's tessellation
   angle work. Its tag stays 10.5, now read as a feeds-into tag under the
   D5 tightening (the angle sum is the assumed knowledge behind 10.5's
   "use angle measurements to justify choices" for irregular polygons);
   as a regular entry it presented that supporting skill as the
   indicator's own task, which the audit flagged. Flagged the same way
   the removed mean entries were flagged in bank-fix.js. */
BANK.forEach(function(e){if(e.id==="u8-irregular-angle-num"){e.pkFlag=true;}});

/* ----- bank-fix.js ----- */
// Math 8 pool-gap fill additions (November 9, 2026) question bank
// Cut verbatim from the standalone bank source
// (math-8-review/bank-src.js, lines 4166 to 4667).
// CRMARKS: u1-garden-diagonal-gap=2
// CRMARKS: u1-grid-distance-gap=2
// CRMARKS: u1-fence-perimeter-gap=3
// CRMARKS: u1-square-side-perimeter-gap=3
// CRMARKS: u1-two-ladders-gap=3
// CRMARKS: u1-shortcut-saving-gap=3
// CRMARKS: u2-square-minus-product-gap=2
// CRMARKS: u2-missing-factor-follow-gap=3
// CRMARKS: u2-fifth-day-temp-gap=3
// CRMARKS: u2-chain-negative-divisor-gap=3
// CRMARKS: u2-two-divers-gap=3
// CRMARKS: u3-area-decimal-gap=2
// CRMARKS: u3-bottles-roundup-gap=3
// CRMARKS: u3-chain-subtract-product-gap=3
// CRMARKS: u4-tank-litres-gap=2
// CRMARKS: u4-open-box-sa-gap=3
// CRMARKS: u5-down-then-up-gap=3
// CRMARKS: u5-unit-rate-cost-gap=3
// CRMARKS: u5-ratio-part-percent-gap=3
// CRMARKS: u6-decimal-coefficient-gap=2
// CRMARKS: u6-two-points-evaluate-gap=3
// CRMARKS: u7-two-colours-twice-gap=3
// CRMARKS: u7-critique-the-claim=3
// CRMARKS: u8-hidden-cubes-gap=2
// CRMARKS: u8-rotated-side-view-gap=3
// CRMARKS: u8-tiles-at-point-gap=3
// CRMARKS: u8-cube-volume-gap=3
// CRMARKS: u8-changed-side-view-gap=3
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-diagonal-mc-gap=2
// CRMARKS: u3-chain-mc-gap=2
// CRMARKS: u5-find-whole-mc-gap=2
// CRMARKS: u7-two-events-mc-gap=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-diagonal-mc-gap=a
// BIMODAL: u3-chain-mc-gap=a
// BIMODAL: u5-find-whole-mc-gap=a
// BIMODAL: u7-two-events-mc-gap=a
/* Pool-gap fill, November 9, 2026 */
/* Level 2 entries added to close the unit-test and exam composition gaps
   found by the November 9, 2026 level calibration diagnostic. New entries
   only; no existing entry was changed. CR entries always return numq and
   are tagged in CR_MARKS; the four SR entries always return mcq. */

/* Unit 1: Square Roots and the Pythagorean Theorem */
// Contextual story entries, December 16, 2026 (Jason's set-composition
// ruling: a story entry deals at most once per set; the composer deals
// the set short rather than repeating one). Seeded by dealing every
// entry and reading its stems; see assemble-bank.py CONTEXT handling.
// CONTEXT: u1-garden-diagonal-gap
// CONTEXT: u1-grid-distance-gap
// CONTEXT: u1-fence-perimeter-gap
// CONTEXT: u1-square-side-perimeter-gap
// CONTEXT: u1-two-ladders-gap
// CONTEXT: u1-shortcut-saving-gap
// CONTEXT: u1-diagonal-mc-gap
// CONTEXT: u2-fifth-day-temp-gap
// CONTEXT: u2-two-divers-gap
// CONTEXT: u3-area-decimal-gap
// CONTEXT: u3-bottles-roundup-gap
// CONTEXT: u4-tank-litres-gap
// CONTEXT: u4-open-box-sa-gap
// CONTEXT: u5-down-then-up-gap
// CONTEXT: u5-unit-rate-cost-gap
// CONTEXT: u5-ratio-part-percent-gap
// CONTEXT: u5-find-whole-mc-gap
// CONTEXT: u7-critique-the-claim
// CONTEXT: u8-tiles-at-point-gap
E("u1-garden-diagonal-gap", 1, ["9.12", "9.14"], 2, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41],[12,35,37],[20,21,29]]);
  var kk=ri(1,3); var a=base[0]*kk, b=base[1]*kk, c=base[2]*kk;
  var place=pick(["vegetable garden","school garden","community garden plot","rectangular lawn"]);
  var q=numq("A "+place+" is "+a+" m long and "+b+" m wide. A straight path runs from one corner of the rectangle to the opposite corner. How long is the path, in metres?", c, 0.01,
    "The path is the hypotenuse of a right triangle whose legs are the length and the width: \\[ \\begin{aligned} c^{2} &= "+a+"^{2} + "+b+"^{2} \\\\ &= "+(a*a)+" + "+(b*b)+" \\\\ &= "+(c*c)+" \\\\ c &= "+c+" \\end{aligned} \\] The answer is <b>"+c+" m</b>.",
    {mode:"garden-diagonal", a:a, b:b}); q.figure=m8RectDiagSVG(a,b,a+" m",b+" m","?"); return q;
}, ["The straight path is the slanted side of a right triangle hidden in the rectangle.", "Square the length and the width, add the squares, then take the square root of the sum."]);

E("u1-grid-distance-gap", 1, ["9.12"], 2, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[6,8,10],[9,12,15]]);
  var kk=ri(1,2); var dx=base[0]*kk, dy=base[1]*kk, c=base[2]*kk;
  var x1=ri(0,4), y1=ri(0,4), x2=x1+dx, y2=y1+dy;
  var q=numq("On a grid map, a library stands at ("+x1+", "+y1+") and a skating rink stands at ("+x2+", "+y2+"). Each grid square represents 1 km. What is the straight-line distance between the library and the rink, in kilometres?", c, 0.01,
    "The two points give the legs of a right triangle: the horizontal change is "+x2+" - "+x1+" = "+dx+" and the vertical change is "+y2+" - "+y1+" = "+dy+". Then: \\[ \\begin{aligned} d^{2} &= "+dx+"^{2} + "+dy+"^{2} \\\\ &= "+(dx*dx)+" + "+(dy*dy)+" \\\\ &= "+(c*c)+" \\\\ d &= "+c+" \\end{aligned} \\] The answer is <b>"+c+" km</b>.",
    {mode:"grid-distance", x1:x1, y1:y1, x2:x2, y2:y2}); q.figure=m8GridDistSVG(x1,y1,x2,y2); return q;
}, ["Subtract the coordinates to find the two legs before using the theorem.", "Find the horizontal change and the vertical change first, then square and add them."]);

E("u1-fence-perimeter-gap", 1, ["9.12", "9.14"], 2, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]);
  var kk=ri(1,3); var a=base[0]*kk, b=base[1]*kk, c=base[2]*kk;
  var bed=pick(["flower bed","herb plot","vegetable patch","rose garden","shrub bed"]);
  var q=numq("A triangular "+bed+" has two sides of "+a+" m and "+b+" m that meet at a right angle. The third side joins the ends of these two sides. Fencing is placed along all three sides of the bed. How many metres of fencing are needed?", a+b+c, 0.01,
    "First find the third side with the Pythagorean theorem: \\[ \\begin{aligned} c^{2} &= "+a+"^{2} + "+b+"^{2} \\\\ &= "+(c*c)+" \\\\ c &= "+c+" \\end{aligned} \\] Then add all three sides for the perimeter: \\("+a+" + "+b+" + "+c+" = "+(a+b+c)+"\\). The answer is <b>"+(a+b+c)+" m</b>.",
    {mode:"fence-perimeter", a:a, b:b}); q.figure=triSVG(c,b,a,{L:["A","B","C"],side:["?",b+" m",a+" m"]}); return q;
}, ["The fencing follows all three sides, and one side length is not given directly.", "Find the third side with the Pythagorean theorem first, then add the three sides."]);

E("u1-square-side-perimeter-gap", 1, ["3.19", "5.2"], 2, "gen", function(){
  var s=ri(5,30); var area=s*s;
  var place2=pick(["patio","garden","mosaic floor","sandbox","dance floor"]);
  var q=numq("A square "+place2+" has an area of "+area+" square metres. A border is placed around all four sides of the patio. How many metres of border are needed?", 4*s, 0.01,
    "The side length is the square root of the area: \\[ \\begin{aligned} \\text{side} &= \\sqrt{"+area+"} \\\\ &= "+s+" \\end{aligned} \\] The border goes around four equal sides: \\(4 \\times "+s+" = "+(4*s)+"\\). The answer is <b>"+(4*s)+" m</b>.",
    {mode:"square-side-perimeter", s:s}); q.figure=m8SquareAreaSVG(area+" m\u00B2"); return q;
}, ["The area of a square is its side length multiplied by itself.", "Take the square root of the area to get one side, then multiply by four."]);

E("u1-two-ladders-gap", 1, ["9.12", "9.14"], 2, "gen", function(){
  var bases=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41],[12,35,37]];
  var TR=[]; bases.forEach(function(bs){ for(var k=1;k<=3;k++){ TR.push([bs[0]*k, bs[1]*k, bs[2]*k]); TR.push([bs[1]*k, bs[0]*k, bs[2]*k]); } });
  var t1=null, t2=null;
  for(var att=0; att<400 && !t1; att++){
    var p=pick(TR), q=pick(TR);
    if(p[0]===q[0] && p[1]!==q[1] && p[2]!==q[2]){ if(p[1]<q[1]){ t1=p; t2=q; } else { t1=q; t2=p; } }
  }
  if(!t1){ t1=[12,5,13]; t2=[12,9,15]; }
  var foot=t1[0], h1=t1[1], lad1=t1[2], h2=t2[1], lad2=t2[2];
  var wall=pick(["house","barn","lighthouse","school","silo"]);
  var q=numq("Two ladders lean against the wall of a "+wall+", and the foot of each ladder stands "+foot+" m from the wall. The first ladder is "+lad1+" m long and the second ladder is "+lad2+" m long. How much higher up the wall does the second ladder reach than the first ladder, in metres?", h2-h1, 0.01,
    "Apply the Pythagorean theorem to each ladder. For the first ladder: \\[ \\begin{aligned} h^{2} &= "+lad1+"^{2} - "+foot+"^{2} \\\\ &= "+(h1*h1)+" \\\\ h &= "+h1+" \\end{aligned} \\] For the second ladder: \\[ \\begin{aligned} h^{2} &= "+lad2+"^{2} - "+foot+"^{2} \\\\ &= "+(h2*h2)+" \\\\ h &= "+h2+" \\end{aligned} \\] The difference is \\("+h2+" - "+h1+" = "+(h2-h1)+"\\). The answer is <b>"+(h2-h1)+" m</b>.",
    {mode:"two-ladders", foot:foot, lad1:lad1, lad2:lad2}); q.figure=m8TwoLaddersSVG(foot,h1,h2,lad1+" m",lad2+" m",foot+" m"); return q;
}, ["Each ladder forms its own right triangle with the same wall and ground.", "Find the height reached by the first ladder, then the height reached by the second ladder."]);

E("u1-shortcut-saving-gap", 1, ["9.12"], 2, "gen", function(){
  var base=pick([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[9,40,41]]);
  var kk=ri(1,3); var a=base[0]*kk, b=base[1]*kk, c=base[2]*kk;
  var trav=pick(["student","hiker","cyclist","jogger","camper"]);
  var q=numq("A "+trav+" travels "+a+" m east along one trail and then "+b+" m north along a second trail. A straight trail leads directly from the end of the trip back to the start. How many metres shorter is the straight trail back than the route travelled, in metres?", (a+b)-c, 0.01,
    "The straight trail is the hypotenuse of a right triangle with legs "+a+" and "+b+": \\[ \\begin{aligned} d^{2} &= "+a+"^{2} + "+b+"^{2} \\\\ &= "+(c*c)+" \\\\ d &= "+c+" \\end{aligned} \\] The walked route is \\("+a+" + "+b+" = "+(a+b)+" \\) m, so the saving is \\("+(a+b)+" - "+c+" = "+((a+b)-c)+" \\) m. The answer is <b>"+((a+b)-c)+" m</b>.",
    {mode:"shortcut-saving", a:a, b:b}); q.figure=triSVG(c,b,a,{L:["A","B","C"],side:["?",b+" m",a+" m"]}); return q;
}, ["Compare the straight-line distance with the total of the two walked legs.", "Find the straight-line distance with the Pythagorean theorem first, then subtract it from the walked total."]);

E("u1-diagonal-mc-gap", 1, ["9.12", "6.32"], 2, "gen", function(){
  var a=0, b=0, correct=0, dWrong=0, ok=false;
  for(var att=0; att<300 && !ok; att++){
    a=ri(4,15); b=ri(4,15); if(a===b) continue;
    var sq=Math.sqrt(a*a+b*b); if(Math.abs(sq-Math.round(sq))<1e-9) continue;
    correct=sq; dWrong=Math.sqrt(Math.abs(a*a-b*b));
    var strs=[fmtF(correct,1), fmtF(a*a+b*b,1), fmtF(a+b,1), fmtF(dWrong,1)];
    if(new Set(strs).size===4) ok=true;
  }
  if(!ok){ a=7; b=9; correct=Math.sqrt(130); dWrong=Math.sqrt(32); }
  var q=mcq("A rectangular hall is "+a+" m long and "+b+" m wide. What is the distance from one corner of the hall to the opposite corner, in metres? Give your answer to one decimal place.",
    {t:fmtF(correct,1), fb:"Yes: the corner-to-corner distance is the hypotenuse of a right triangle with legs "+a+" and "+b+"."},
    [{t:fmtF(a*a+b*b,1), fb:"That adds the squares of the sides but stops before taking the square root."},
     {t:fmtF(a+b,1), fb:"That adds the length and the width, which is the path along two walls, not the straight distance."},
     {t:fmtF(dWrong,1), fb:"That subtracts the squares of the sides, which treats one side as the hypotenuse; the diagonal is longer than either side."}],
    "The diagonal is the hypotenuse of a right triangle with legs "+a+" and "+b+": \\[ \\begin{aligned} d^{2} &= "+a+"^{2} + "+b+"^{2} \\\\ &= "+(a*a+b*b)+" \\\\ d &= \\sqrt{"+(a*a+b*b)+"} \\\\ &\\approx "+fmtF(correct,1)+" \\end{aligned} \\] The answer is <b>"+fmtF(correct,1)+" m</b>.",
    {mode:"diagonal-mc", a:a, b:b}); q.figure=m8RectDiagSVG(a,b,a+" m",b+" m","?"); return q;
}, ["The corner-to-corner distance is the slanted side of a right triangle hidden in the rectangle.", "Square the length and the width, add, then take the square root and round to one decimal place."]);

/* Unit 2: Integers */
E("u2-square-minus-product-gap", 2, ["6.18", "6.27"], 2, "gen", function(){
  var a=ri(3,9);
  var b=0, c=0; while(b===0) b=ri(-9,9); while(c===0) c=ri(-8,8);
  var prod=b*c, val=a*a-prod;
  return numq("Evaluate: \\( (-"+a+")^{2} - "+u2sg(b)+" \\times "+u2sg(c)+" \\)", val, 0.01,
    "Work out the square and the product first: \\[ \\begin{aligned} (-"+a+")^{2} - "+u2sg(b)+" \\times "+u2sg(c)+" &= "+(a*a)+" - "+u2sg(prod)+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {mode:"square-minus-product", a:a, b:b, c:c});
}, ["The square of a negative number is positive, and the product follows the sign rules.", "Evaluate the squared term and the product separately, then subtract."]);

E("u2-missing-factor-follow-gap", 2, ["6.22", "6.24"], 2, "gen", function(){
  var s=pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);
  var x=0; while(x===0) x=ri(-12,12);
  var P=s*x;
  var t=pick([-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9]);
  var ans=x*t;
  return numq("A number multiplied by \\("+s+"\\) gives \\("+P+"\\). What is the result when that same number is multiplied by \\("+t+"\\)?", ans, 0.01,
    "First find the number by dividing, using the sign rule for quotients: \\[ \\begin{aligned} \\text{number} &= "+P+" \\div "+u2sg(s)+" \\\\ &= "+x+" \\end{aligned} \\] Then multiply that number by "+t+": \\("+x+" \\times "+u2sg(t)+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {mode:"missing-factor-follow", s:s, x:x, t:t});
}, ["The first sentence hides the number, so recover it before doing the second multiplication.", "Divide the product by the known factor to find the number, then multiply by the new factor."]);

E("u2-fifth-day-temp-gap", 2, ["6.27", "6.26"], 2, "gen", function(){
  var temps=null, fifth=0, mean=0;
  for(var att=0; att<400 && !temps; att++){
    var ts=[ri(-11,4), ri(-11,4), ri(-11,4), ri(-11,4)], f=ri(-11,4);
    var tot=ts[0]+ts[1]+ts[2]+ts[3]+f;
    if(tot%5===0){ temps=ts; fifth=f; mean=tot/5; }
  }
  if(!temps){ temps=[-6,-2,0,3]; fifth=0; mean=-1; }
  var sum4=temps[0]+temps[1]+temps[2]+temps[3];
  return numq("The noon temperatures on the first four days of a week were "+temps[0]+", "+temps[1]+", "+temps[2]+" and "+temps[3]+" degrees Celsius. The mean noon temperature for the five days was "+mean+" degrees Celsius. What was the noon temperature on the fifth day, in degrees Celsius?", fifth, 0.01,
    "The mean gives the five-day total first: \\[ \\begin{aligned} \\text{total} &= 5 \\times "+u2sg(mean)+" \\\\ &= "+(5*mean)+" \\end{aligned} \\] The first four days total \\("+temps[0]+" + "+u2sg(temps[1])+" + "+u2sg(temps[2])+" + "+u2sg(temps[3])+" = "+sum4+"\\), so the fifth day is \\("+(5*mean)+" - "+u2sg(sum4)+" = "+fifth+"\\). The answer is <b>"+fifth+"</b>.",
    {mode:"fifth-day-temp", temps:temps.join(","), mean:mean});
}, ["A mean over five days fixes the total of all five values, not just the fifth one.", "Multiply the mean by five to get the total, then subtract the four known temperatures."]);

E("u2-chain-negative-divisor-gap", 2, ["6.27"], 2, "gen", function(){
  var s=pick([-6,-5,-4,-3,-2,2,3,4,5,6]);
  var q=0; while(q===0) q=ri(-9,9);
  var R=s*q;
  var a=ri(-10,14);
  var b=0, c=0; while(b===0) b=ri(-8,8); while(c===0) c=ri(-8,8);
  var val=a+q-b*c;
  return numq("Evaluate: \\( "+a+" + "+u2sg(R)+" \\div "+u2sg(s)+" - "+u2sg(b)+" \\times "+u2sg(c)+" \\)", val, 0.01,
    "Do the division and the multiplication before the addition and subtraction: \\[ \\begin{aligned} "+a+" + "+u2sg(R)+" \\div "+u2sg(s)+" - "+u2sg(b)+" \\times "+u2sg(c)+" &= "+a+" + "+u2sg(q)+" - "+u2sg(b*c)+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {mode:"chain-negative-divisor", a:a, s:s, b:b, c:c});
}, ["Division and multiplication rank ahead of addition and subtraction, and each follows the sign rules.", "Work out the quotient and the product separately, then combine the three values."]);

E("u2-two-divers-gap", 2, ["6.26"], 2, "gen", function(){
  var posA=0, posB0=0, rise=0, posB=0, ans=0, ok=false;
  for(var att=0; att<300 && !ok; att++){
    posA=-ri(10,32); posB0=-ri(8,30); rise=ri(3,12); posB=posB0+rise;
    ans=Math.abs(posA-posB);
    if(posB<0 && ans>=2) ok=true;
  }
  if(!ok){ posA=-24; posB0=-14; rise=4; posB=-10; ans=14; }
  return numq("Positions below the surface of the water are written as negative numbers. One diver is at \\("+posA+"\\) m. A second diver starts at \\("+posB0+"\\) m and rises "+rise+" m. How many metres apart are the two divers vertically after the rise?", ans, 0.01,
    "First update the second diver's position: \\("+posB0+" + "+rise+" = "+posB+"\\). Then find the distance between the two positions: \\[ \\begin{aligned} \\text{distance} &= "+u2sg(posA)+" - "+u2sg(posB)+" \\\\ &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+" m</b>.",
    {mode:"two-divers", posA:posA, posB0:posB0, rise:rise});
}, ["The second diver moves before the distance can be found, so update that position first.", "Add the rise to the second diver's starting position, then subtract the two positions."]);

/* Unit 3: Operations with Fractions */
E("u3-area-decimal-gap", 3, ["6.8", "6.6"], 2, "gen", function(){
  var P=null;
  for(var att=0; att<400 && !P; att++){
    var w1=ri(1,3), d1=pick([2,4,5]), n1=ri(1,d1-1);
    var w2=ri(1,2), d2=pick([2,4,5]), n2=ri(1,d2-1);
    var imp1=w1*d1+n1, imp2=w2*d2+n2;
    var val=(imp1/d1)*(imp2/d2);
    if(Math.abs(val*100-Math.round(val*100))>1e-9) continue;
    if(Math.abs(val-Math.round(val))<1e-9) continue;
    P={w1:w1, n1:n1, d1:d1, imp1:imp1, w2:w2, n2:n2, d2:d2, imp2:imp2, val:Math.round(val*100)/100};
  }
  if(!P) P={w1:2, n1:3, d1:4, imp1:11, w2:1, n2:2, d2:5, imp2:7, val:3.85};
  var rr=u3red(P.imp1*P.imp2, P.d1*P.d2);
  return numq("A garden bed is "+u3disp(P.imp1, P.d1)+" m long and "+u3disp(P.imp2, P.d2)+" m wide. What is the area of the bed, in square metres? Give your answer as a decimal.", P.val, 0.01,
    "Write both mixed numbers as improper fractions and multiply: \\[ \\begin{aligned} "+P.w1+FR(P.n1, P.d1)+" \\times "+P.w2+FR(P.n2, P.d2)+" &= "+FR(P.imp1, P.d1)+" \\times "+FR(P.imp2, P.d2)+" \\\\ &= "+FR(rr[0], rr[1])+" \\\\ &= "+fmt(P.val)+" \\end{aligned} \\] The answer is <b>"+fmt(P.val)+"</b>.",
    {mode:"area-decimal", imp1:P.imp1, d1:P.d1, imp2:P.imp2, d2:P.d2});
}, ["Area is length times width, and mixed numbers multiply most easily as improper fractions.", "Convert both measurements to improper fractions, multiply, then write the product as a decimal."]);

E("u3-bottles-roundup-gap", 3, ["6.12", "6.14"], 2, "gen", function(){
  var T=0, n=0, d=0, ans=0, q=0, ok=false;
  var sizes=[[3,4],[2,3],[3,5],[5,6],[4,5],[5,8]];
  for(var att=0; att<300 && !ok; att++){
    T=ri(9,28); var sz=pick(sizes); n=sz[0]; d=sz[1];
    q=T*d/n;
    if(Math.abs(q-Math.round(q))<1e-9) continue;
    ans=Math.ceil(q); ok=true;
  }
  if(!ok){ T=17; n=3; d=4; q=17*4/3; ans=23; }
  return numq("A tank holds "+T+" L of juice. The juice is poured into bottles that each hold "+u3disp(n, d)+" L. How many bottles are needed to hold all of the juice?", ans, 0.01,
    "Divide the total by the size of one bottle: \\[ \\begin{aligned} "+T+" \\div "+FR(n, d)+" &= "+T+" \\times "+FR(d, n)+" \\\\ &= "+fmt(Math.round(q*100)/100)+" \\end{aligned} \\] A part-filled bottle still counts as a bottle, so the count rounds up to the next whole number. The answer is <b>"+ans+"</b>.",
    {mode:"bottles-roundup", T:T, n:n, d:d});
}, ["Dividing by the bottle size gives the count, but a part-filled bottle still needs a bottle.", "Divide the total by the fraction, then round the result up to a whole number of bottles."]);

E("u3-chain-subtract-product-gap", 3, ["6.16"], 2, "gen", function(){
  var P=null;
  for(var att=0; att<500 && !P; att++){
    var d1=pick([2,4,5,8,10]), n1=ri(1,d1-1);
    var d2=pick([2,4,5,8,10]), n2=ri(1,d2-1);
    var d3=pick([2,4,5,8,10]), n3=ri(1,d3-1);
    var val=n1/d1-(n2/d2)*(n3/d3);
    if(val<=0.2) continue;
    if(Math.abs(val*1000-Math.round(val*1000))>1e-9) continue;
    P={n1:n1, d1:d1, n2:n2, d2:d2, n3:n3, d3:d3, val:Math.round(val*1000)/1000};
  }
  if(!P) P={n1:7, d1:8, n2:1, d2:2, n3:3, d3:4, val:0.5};
  var prod=u3red(P.n2*P.n3, P.d2*P.d3);
  return numq("Evaluate: \\("+FR(P.n1, P.d1)+" - "+FR(P.n2, P.d2)+" \\times "+FR(P.n3, P.d3)+"\\). Give your answer as a decimal.", P.val, 0.01,
    "The multiplication is done before the subtraction: \\[ \\begin{aligned} "+FR(P.n1, P.d1)+" - "+FR(P.n2, P.d2)+" \\times "+FR(P.n3, P.d3)+" &= "+FR(P.n1, P.d1)+" - "+FR(prod[0], prod[1])+" \\\\ &= "+fmt(P.val)+" \\end{aligned} \\] The answer is <b>"+fmt(P.val)+"</b>.",
    {mode:"chain-subtract-product", n1:P.n1, d1:P.d1, n2:P.n2, d2:P.d2, n3:P.n3, d3:P.d3});
}, ["One operation in the chain outranks the other, so the order changes the result.", "Work out the product of the two fractions first, then subtract it from the first fraction."]);

E("u3-chain-mc-gap", 3, ["6.16", "6.15"], 2, "gen", function(){
  var P=null;
  for(var att=0; att<600 && !P; att++){
    var d1=pick([2,4,5,8,10]), n1=ri(1,d1-1);
    var d2=pick([2,4,5,8,10]), n2=ri(1,d2-1);
    var d3=pick([2,4,5,8,10]), n3=ri(1,d3-1);
    var a=n1/d1, b=n2/d2, c=n3/d3;
    var correct=a+b*c, l2r=(a+b)*c, sumAll=a+b+c, wrongProd=a+(n2*n3)/(d2+d3);
    var vals=[correct, l2r, sumAll, wrongProd];
    var strs=vals.map(function(v){ return fmtF(v,3); });
    if(new Set(strs).size<4) continue;
    if(vals.some(function(v){ return v<=0; })) continue;
    if(Math.abs(correct*1000-Math.round(correct*1000))>1e-9) continue;
    P={n1:n1, d1:d1, n2:n2, d2:d2, n3:n3, d3:d3, correct:Math.round(correct*1000)/1000, l2r:l2r, sumAll:sumAll, wrongProd:wrongProd};
  }
  if(!P) P={n1:1, d1:2, n2:3, d2:4, n3:2, d3:5, correct:0.8, l2r:0.5, sumAll:1.65, wrongProd:0.5+6/9};
  var prod=u3red(P.n2*P.n3, P.d2*P.d3);
  return mcq("What is the value of \\("+FR(P.n1, P.d1)+" + "+FR(P.n2, P.d2)+" \\times "+FR(P.n3, P.d3)+"\\)?",
    {t:fmtF(P.correct,3), fb:"Yes: the multiplication is done first, then the sum is completed."},
    [{t:fmtF(P.l2r,3), fb:"That works from left to right, adding before multiplying, which breaks the order of operations."},
     {t:fmtF(P.sumAll,3), fb:"That adds all three fractions and never multiplies."},
     {t:fmtF(P.wrongProd,3), fb:"That multiplies by adding the denominators; fraction multiplication multiplies the denominators instead."}],
    "Multiplication is done before addition: \\[ \\begin{aligned} "+FR(P.n1, P.d1)+" + "+FR(P.n2, P.d2)+" \\times "+FR(P.n3, P.d3)+" &= "+FR(P.n1, P.d1)+" + "+FR(prod[0], prod[1])+" \\\\ &= "+fmt(P.correct)+" \\end{aligned} \\] The answer is <b>"+fmt(P.correct)+"</b>.",
    {mode:"chain-mc", n1:P.n1, d1:P.d1, n2:P.n2, d2:P.d2, n3:P.n3, d3:P.d3});
}, ["One operation in the chain outranks the other, so the order changes the result.", "Work out the product of the two fractions first, then add the first fraction."]);


/* Unit 4: Measuring Prisms and Cylinders */
E("u4-tank-litres-gap", 4, ["9.9", "9.11"], 2, "gen", function(){
  var r=pick([4,5,6,8,10,12,15,20]); var d=2*r; var h=ri(6,40);
  var vol=3.14*r*r*h;
  var litres=Math.round(vol/10)/100;
  var ctx=pick(["storage tank","water barrel","feed silo","rain barrel"]);
  var q=numq("A cylindrical "+ctx+" has a diameter of "+d+" cm and a height of "+h+" cm. How many litres of water does it hold when full? Use \\(\\pi = 3.14\\), and use 1000 cm\\(^{3}\\) = 1 L. Give your answer to two decimal places.", litres, 0.02,
    "Halve the diameter to get the radius, then find the volume: \\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r+" \\\\ V &= \\pi r^{2} h \\\\ &= 3.14 \\times "+r+"^{2} \\times "+h+" \\\\ &= "+fmt(vol)+" \\text{ cm}^{3} \\end{aligned} \\] Convert to litres: \\("+fmt(vol)+" \\div 1000 = "+fmt(litres)+"\\). The answer is <b>"+fmt(litres)+" L</b>.",
    {mode:"tank-litres", r:r, h:h}); q.figure=cylinderSVG(r,h,null,h+" cm",{dLab:(2*r)+" cm"}); return q;
}, ["The formula needs the radius, and the question asks for litres rather than cubic centimetres.", "Halve the diameter first, find the volume, then divide by 1000 to change the unit."]);

E("u4-open-box-sa-gap", 4, ["9.3", "10.3"], 2, "gen", function(){
  var l=ri(4,14), w=ri(3,11), h=ri(2,9);
  var sa=l*w+2*l*h+2*w*h;
  var q=numq("An open-top storage box is shaped like a right rectangular prism. It is "+l+" cm long, "+w+" cm wide and "+h+" cm high, and it has no lid. Cardboard is used for the bottom and the four sides only. How many square centimetres of cardboard are needed?", sa, 0.01,
    "An open top means the top face is missing, so count the bottom and the four side faces. The bottom is "+l+" by "+w+", area "+(l*w)+"; the front and back are "+l+" by "+h+", area "+(l*h)+" each; and the two sides are "+w+" by "+h+", area "+(w*h)+" each: \\[ \\begin{aligned} SA &= "+(l*w)+" + 2("+(l*h)+") + 2("+(w*h)+") \\\\ &= "+sa+" \\end{aligned} \\] The answer is <b>"+sa+" cm\\(^{2}\\)</b>.",
    {mode:"open-box-sa", l:l, w:w, h:h}); q.figure=m8BoxLabSVG(l+" cm",w+" cm",h+" cm",true); return q;
}, ["An open top changes which faces exist, so list the faces before calculating.", "Find the area of the bottom first, then add the two pairs of side faces."]);

/* Unit 5: Percent, Ratio and Rate */
E("u5-down-then-up-gap", 5, ["6.2", "6.1"], 2, "gen", function(){
  var item=pick(["kayak","stand-up paddleboard","greenhouse kit","snowboard","fishing rod set","garden shed kit"]);
  var P=pick([80,120,150,200,240,300,360,400]);
  var d1=pick([10,20,25,30,40,50]), d2=pick([5,10,15,20,25,30]);
  var afterDown=u5r2(P*(1-d1/100));
  var fin=u5r2(afterDown*(1+d2/100));
  return numq("A "+item+" is priced at $"+fmtF(P,2)+". Its price is first reduced by "+d1+"%. The reduced price is then increased by "+d2+"%. What is the final price, in dollars?", fin, 0.01,
    "Each percent acts on the price at that stage. After the reduction: \\[ \\begin{aligned} \\text{reduced price} &= "+fmtF(P,2)+" \\times "+fmt(1-d1/100,2)+" \\\\ &= "+fmtF(afterDown,2)+" \\end{aligned} \\] After the increase on the new price: \\[ \\begin{aligned} \\text{final price} &= "+fmtF(afterDown,2)+" \\times "+fmt(1+d2/100,2)+" \\\\ &= "+fmtF(fin,2)+" \\end{aligned} \\] The answer is <b>$"+fmtF(fin,2)+"</b>.",
    {mode:"down-then-up", P:P, d1:d1, d2:d2});
}, ["The second percent acts on the reduced price, not on the starting price.", "Find the reduced price first, then apply the increase to that amount."]);

E("u5-unit-rate-cost-gap", 5, ["6.29"], 2, "gen", function(){
  var goods=[["muffins","muffin"],["juice boxes","juice box"],["granola bars","granola bar"],["yogurt cups","yogurt cup"],["bagels","bagel"]];
  var g=pick(goods);
  var q1=pick([4,5,8,10,20,25]);
  var unit=pick([0.75,1.25,1.5,1.75,2.25,2.5,3.25,3.5,4.75]);
  var C=u5r2(q1*unit);
  var q2=ri(3,30); if(q2===q1) q2=q1+3;
  var ans=u5r2(unit*q2);
  return numq("A pack of "+q1+" "+g[0]+" costs $"+fmtF(C,2)+". At this rate, what is the cost of "+q2+" "+g[0]+", in dollars?", ans, 0.01,
    "Find the cost of one "+g[1]+" first: \\[ \\begin{aligned} \\text{unit rate} &= "+fmtF(C,2)+" \\div "+q1+" \\\\ &= "+fmtF(unit,2)+" \\text{ dollars per "+g[1]+"} \\end{aligned} \\] Then multiply by the new quantity: \\("+fmtF(unit,2)+" \\times "+q2+" = "+fmtF(ans,2)+"\\). The answer is <b>$"+fmtF(ans,2)+"</b>.",
    {mode:"unit-rate-cost", q1:q1, q2:q2});
}, ["The cost per single item is the bridge between the two quantities.", "Divide the pack cost by the pack size to get the unit rate, then multiply by the new quantity."]);

E("u5-ratio-part-percent-gap", 5, ["6.28", "3.11"], 2, "gen", function(){
  var pair=pick([[1,3],[3,1],[1,4],[4,1],[2,3],[3,2],[3,7],[7,3],[1,9],[9,1],[4,6],[6,4],[2,8],[8,2]]);
  var sum=pair[0]+pair[1], big=Math.max(pair[0], pair[1]);
  var A=sum*ri(20,120);
  var bigPart=A*big/sum;
  var pct=big*100/sum;
  var ctx=pick([["A school club divides"," between its art team and its music team"],["A trail crew divides"," between two work crews"],["A bakery divides"," between its two ovens"]]);
  return numq(ctx[0]+" $"+A+" in the ratio "+pair[0]+" : "+pair[1]+ctx[1]+". The larger share is what percent of the whole amount?", pct, 0.01,
    "First find the larger share. The ratio has "+sum+" parts in total, so each part is \\("+A+" \\div "+sum+" = "+(A/sum)+"\\), and the larger share is \\("+big+" \\times "+(A/sum)+" = "+bigPart+"\\). Then express it as a percent of the whole: \\[ \\begin{aligned} \\text{percent} &= "+bigPart+" \\div "+A+" \\times 100 \\\\ &= "+pct+"\\% \\end{aligned} \\] The answer is <b>"+pct+"%</b>.",
    {mode:"ratio-part-percent", pair:pair.join(":"), A:A});
}, ["Work with the shares themselves before turning one share into a percent.", "Add the ratio parts, find the value of the larger share, then divide it by the whole amount."]);

E("u5-find-whole-mc-gap", 5, ["6.1"], 2, "gen", function(){
  var W=0, p=0, part=0, ok=false;
  for(var att=0; att<400 && !ok; att++){
    W=pick([200,300,400,500,600]);
    p=pick([12,15,16,20,24,25,30,32,40,48,50,60,64,75,80]);
    part=W*p/100;
    if(part!==Math.round(part) || part<10) continue;
    if((part*p)%100!==0) continue;
    var vals=[W, part*p, part*p/100, W/100];
    if(new Set(vals.map(function(v){ return fmt(v); })).size<4) continue;
    ok=true;
  }
  if(!ok){ W=400; p=20; part=80; }
  var ctxs=[
    {q:part+" students is "+p+"% of the students in a school. How many students are in the school?", unit:"students"},
    {q:"A team scored "+part+" points, which is "+p+"% of the points it needs for a banner. How many points does the team need in total?", unit:"points"},
    {q:"After a morning sale, "+part+" tickets remained unsold, and that is "+p+"% of the tickets printed. How many tickets were printed?", unit:"tickets"}
  ];
  var cx=pick(ctxs);
  return mcq(cx.q,
    {t:fmt(W), fb:"Yes: the part is divided by the percent written as a decimal to recover the whole."},
    [{t:fmt(part*p), fb:"That multiplies the part by the whole percent number, which grows the part instead of recovering the whole."},
     {t:fmt(part*p/100), fb:"That finds the percent of the part itself, which is smaller than the part."},
     {t:fmt(W/100), fb:"That divides the part by the percent number without writing the percent as a decimal first."}],
    "The part and its percent give the whole when the part is divided by the percent as a decimal: \\[ \\begin{aligned} \\text{whole} &= "+part+" \\div "+fmt(p/100,2)+" \\\\ &= "+W+" \\end{aligned} \\] The answer is <b>"+W+" "+cx.unit+"</b>.",
    {mode:"find-whole-mc", p:p, part:part});
}, ["The given amount is only the named percent of the whole, so the whole is larger than the part.", "Write the percent as a decimal first, then divide the part by that decimal."]);

/* Unit 6: Linear Equations and Graphing */
E("u6-decimal-coefficient-gap", 6, ["8.1", "8.4"], 2, "gen", function(){
  var a=pick([0.2,0.25,0.4,0.5,0.75,1.25,1.5,2.5]);
  var x=ri(3,16);
  var b=pick([0.5,1,1.5,2,2.5,3,4,5,6,7,8]);
  var ax=a*x, c=ax+b;
  return numq("Solve the equation \\("+fmt(a)+"x + "+fmt(b)+" = "+fmt(c)+"\\). What is the value of x?", x, 0.01,
    "Undo the steps in reverse order: subtract first, then divide: \\[ \\begin{aligned} "+fmt(a)+"x + "+fmt(b)+" &= "+fmt(c)+" \\\\ "+fmt(a)+"x &= "+fmt(c)+" - "+fmt(b)+" \\\\ "+fmt(a)+"x &= "+fmt(ax)+" \\\\ x &= "+fmt(ax)+" \\div "+fmt(a)+" \\\\ x &= "+fmt(x)+" \\end{aligned} \\] The answer is <b>\\(x = "+fmt(x)+"\\)</b>.",
    {mode:"decimal-coefficient", a:a, b:b});
}, ["Undo what was done to x in reverse order: the added number comes off first.", "Subtract the constant from both sides, then divide both sides by the decimal coefficient of x."]);

E("u6-two-points-evaluate-gap", 6, ["7.2", "7.3"], 2, "gen", function(){
  var m=pick([-4,-3,-2,-1,1,2,3,4]);
  var b=ri(-8,10);
  var x1=ri(-2,3), dx=ri(2,4), x2=x1+dx;
  var y1=m*x1+b, y2=m*x2+b;
  var x3=(Math.random()<0.5)?(x2+ri(1,4)):(x1-ri(1,3));
  var ans=m*x3+b;
  return numq("A linear relation passes through the points ("+x1+", "+y1+") and ("+x2+", "+y2+"). What is the y-value of this relation when x = "+x3+"?", ans, 0.01,
    "First extract the rate of change from the two points: \\[ \\begin{aligned} \\text{rate} &= \\frac{"+y2+" - "+u2sg(y1)+"}{"+x2+" - "+u2sg(x1)+"} \\\\ &= \\frac{"+(y2-y1)+"}{"+(x2-x1)+"} \\\\ &= "+m+" \\end{aligned} \\] The relation is \\(y = "+fmt(m)+"x + "+u2sg(b)+"\\), so at \\(x = "+x3+"\\): \\(y = "+fmt(m)+" \\times "+u2sg(x3)+" + "+u2sg(b)+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {mode:"two-points-evaluate", x1:x1, y1:y1, x2:x2, y2:y2, x3:x3});
}, ["The two points hide the rate of change, which must be recovered before the relation can be used.", "Find the rate of change from the two points first, then build the relation and substitute the new x."]);

/* Unit 7: Data Analysis and Probability */
E("u7-two-colours-twice-gap", 7, ["12.4", "12.1"], 2, "gen", function(){
  var a=ri(6,14); if(a===10) a=11;
  var b=20-a;
  var pair=pick([["red","blue"],["green","gold"],["white","black"],["purple","orange"]]);
  var item=pick(["marbles","counters","beads"]);
  var ans=(a*a+b*b)/4;
  return numq("A bag holds "+a+" "+pair[0]+" and "+b+" "+pair[1]+" "+item+", for a total of 20 "+item+". One is drawn, replaced, and another is drawn. What is the probability that the two drawn "+item+" are the same colour as each other? Give your answer as a percent.", ans, 0.01,
    "Same colour can happen two ways, and the draws are independent: \\[ \\begin{aligned} P &= "+FR(a,20)+" \\times "+FR(a,20)+" + "+FR(b,20)+" \\times "+FR(b,20)+" \\\\ &= "+FR(a*a,400)+" + "+FR(b*b,400)+" \\\\ &= "+fmt(ans)+"\\% \\end{aligned} \\] The answer is <b>"+fmt(ans)+"%</b>.",
    {mode:"two-colours-twice", a:a, b:b});
}, ["Same colour has more than one way to happen, and each way is a product of two draws.", "Find the probability of the first colour twice and of the second colour twice, then add them."]);

E("u7-two-events-mc-gap", 7, ["12.3", "12.4"], 2, "gen", function(){
  var S1=0, F1=0, S2=0, F2=0, ok=false;
  var correct=0, add=0, first=0, second=0;
  for(var att=0; att<400 && !ok; att++){
    S1=pick([4,5,8,10]); F1=ri(1,S1-1); S2=pick([4,5,8,10,20]); F2=ri(1,S2-1);
    correct=F1*F2*100/(S1*S2); add=(F1/S1+F2/S2)*100; first=F1/S1*100; second=F2/S2*100;
    if(add>100) continue;
    var strs=[correct, add, first, second].map(function(v){ return fmtF(v,2); });
    if(new Set(strs).size<4) continue;
    ok=true;
  }
  if(!ok){ S1=8; F1=3; S2=10; F2=4; correct=15; add=77.5; first=37.5; second=40; }
  var c1=pick(["red","blue","green","gold"]), c2=pick(["purple","orange","white","black"]);
  return mcq("One spinner has "+S1+" equal sections with "+F1+" coloured "+c1+", and a second spinner has "+S2+" equal sections with "+F2+" coloured "+c2+". Both spinners are spun. What is the probability of landing on "+c1+" on the first spinner and "+c2+" on the second spinner?",
    {t:fmtF(correct,2)+"%", fb:"Yes: the spins are independent, so the two probabilities are multiplied."},
    [{t:fmtF(add,2)+"%", fb:"That adds the two probabilities; probabilities of combined independent events are multiplied, not added."},
     {t:fmtF(first,2)+"%", fb:"That is the probability for the first spinner only; the second spin also has to land on its colour."},
     {t:fmtF(second,2)+"%", fb:"That is the probability for the second spinner only; the first spin also has to land on its colour."}],
    "The spins are independent, so multiply: \\[ \\begin{aligned} P &= "+FR(F1,S1)+" \\times "+FR(F2,S2)+" \\\\ &= "+fmt(correct,2)+"\\% \\end{aligned} \\] The answer is <b>"+fmtF(correct,2)+"%</b>.",
    {mode:"two-events-mc", S1:S1, F1:F1, S2:S2, F2:F2});
}, ["Two spins do not affect each other, so this is a product of two single probabilities.", "Write the probability for each spinner first, then multiply them and write the result as a percent."]);

/* Option 1 addition (November 15, 2026): one ordinary constructed
   response entry for Unit 7, authored under Jason's Option 1 ruling
   on the Math 8 prior knowledge tranche. Setting pkPracticeOnly on
   math-8 took the three flagged mean entries (8 marks) out of this
   unit's exam-eligible constructed response pool, leaving 13 marks
   against the 14-mark unit test target; this entry brings the pool
   to 16 marks. It is ordinary stock: no pk flag and no pk metadata,
   and it changes no prior knowledge count. */
E("u7-critique-the-claim", 7, ["11.6", "11.4"], 2, "var", varset([
  function(){
    return textq("A bike shop advert uses a bar graph with its vertical axis starting at 50. The graph shows 58 bikes sold in May and 64 bikes sold in June, and the advert claims that sales more than doubled in June. Write a critique of the advert. Name the formatting choice that misrepresents the data, and use the values to judge the claim.",
      ["the axis starts at 50 instead of zero, and 64 is only slightly more than 58, not more than double"],
      "<b>Model answer:</b> The vertical axis starts at 50 instead of zero, so the bar heights are measured from 50: the May bar rises 8 units and the June bar rises 14 units, which makes June look far ahead of May. The values tell a different story: 64 bikes is only slightly more than 58 bikes, and more than double 58 would be more than 116 bikes. The claim misrepresents the data.<br><br><b>Marking points (3 marks):</b> 1 mark for naming the formatting choice (a truncated axis, an axis that does not start at zero). 1 mark for using the values (64 against 58, or double 58 is 116). 1 mark for the judgement that the claim misrepresents the data.",
      {mode:"critique-bikes"});
  },
  function(){
    return textq("A cafeteria poster says most students chose the new lunch menu. The results are shown in a 3-D circle graph: 46% of students chose the new menu, 34% chose the old menu and 20% had no preference. Write a critique of the poster. Name the formatting choice that misrepresents the data, and use the values to judge the claim.",
      ["the 3-d effect makes the front slices look bigger than their shares, and 46% is the largest share but not most, because most means more than half"],
      "<b>Model answer:</b> The 3-D effect tilts the circle graph, so the slices at the front look bigger than slices with the same share at the back. The values tell a different story: 46% is the largest share, but most means more than half, and 46% is less than 50%. The claim misrepresents the data.<br><br><b>Marking points (3 marks):</b> 1 mark for naming the formatting choice (the 3-D effect). 1 mark for using the values (46% is under half, so it is not most). 1 mark for the judgement that the claim misrepresents the data.",
      {mode:"critique-menu"});
  },
  function(){
    return textq("A poster about pets in a neighbourhood uses a pictograph in which the dog symbols are drawn much larger than the cat symbols, although one symbol stands for 10 pets in each row. The counts are 50 dogs and 40 cats, and the poster claims there are twice as many dogs as cats. Write a critique of the poster. Name the formatting choice that misrepresents the data, and use the values to judge the claim.",
      ["the dog symbols are drawn larger than the cat symbols, and 50 is not twice 40"],
      "<b>Model answer:</b> The pictograph uses symbols of different sizes: each symbol still stands for 10 pets, but the larger dog symbols cover far more area, which exaggerates how many more dogs there are. The values tell a different story: twice 40 cats would be 80, and 50 dogs is not twice 40 cats. The claim misrepresents the data.<br><br><b>Marking points (3 marks):</b> 1 mark for naming the formatting choice (symbols of different sizes). 1 mark for using the values (twice 40 is 80, not 50). 1 mark for the judgement that the claim misrepresents the data.",
      {mode:"critique-pets"});
  }
]), ["A complete critique checks two things: how the graph is built, and whether the words match the numbers.", "Name the formatting choice first, then test the claim with the actual values given."]);

/* Unit 8: Geometry */
E("u8-hidden-cubes-gap", 8, ["10.9", "10.17"], 2, "gen", function(){
  var hm=u8RandHM(3, 3, 3, 10, 20);
  var tot=u8Sum(hm);
  var stacks=0; hm.forEach(function(row){ row.forEach(function(v){ if(v>0) stacks++; }); });
  var ans=tot-stacks;
  var cell=26, body=figText(160,14,"Object (numbers = cubes on each square)",11,true);
  body+=u8HM(hm, 121, 34, cell);
  var fig=figSVG(320,140,body,"Height map of a block object",{fixed:true});
  var q=numq("The diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. In the top view of the object, only the top cube of each stack shows. How many cubes are NOT visible in the top view?", ans, 0,
    "Count all the cubes first: the stacks total "+tot+" cubes. The top view shows one cube for each stack that has at least one cube, and there are "+stacks+" such stacks. So the hidden cubes are \\("+tot+" - "+stacks+" = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {mode:"hidden-cubes", hm:u8Key(hm)});
  q.figure=fig;
  return q;
}, ["The top view hides every cube except the top one of each stack.", "Add all the numbers for the total, then subtract the number of stacks that hold at least one cube."]);

E("u8-rotated-side-view-gap", 8, ["10.10", "10.16"], 2, "gen", function(){
  var hm=u8RandHM(2, 3, 3, 6, 12);
  var turns=pick([1,2,3]);
  var rot=u8RotHM(hm, turns);
  var prof=u8SideProf(rot), ans=u8SumArr(prof);
  var dirWord=turns===1 ? "90° clockwise" : (turns===2 ? "180°" : "90° counterclockwise");
  var cell=24, body=figText(160,14,"Object before the turn (numbers = cubes)",11,true);
  body+=u8HM(hm, 124, 30, cell);
  var fig=figSVG(320,112,body,"Height map of a block object before a rotation",{fixed:true});
  var q=numq("The diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. The object is turned "+dirWord+" on the table, seen from above, and then the right side view is drawn. How many squares show in that side view?", ans, 0,
    "Turn the map "+dirWord+" first. In the side view, each row of the turned map contributes its tallest stack, giving heights "+u8ProfStr(prof)+": \\[ \\begin{aligned} \\text{squares} &= "+prof.join(" + ")+" \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The answer is <b>"+fmt(ans)+"</b>.",
    {mode:"rotated-side-view", hm:u8Key(hm), turns:turns});
  q.figure=fig;
  return q;
}, ["The rotation changes which stacks line up in the side view, so turn the map before reading it.", "Turn the height map first, then take the tallest stack in each row of the turned map and add them."]);

E("u8-tiles-at-point-gap", 8, ["10.4"], 2, "gen", function(){
  var scenarios=[[3,6,1,4],[3,6,2,2],[3,4,2,3],[8,4,1,2],[4,3,3,2],[4,8,2,1],[12,3,1,2],[6,3,2,2]];
  var sc=pick(scenarios);
  var nA=sc[0], nB=sc[1], kB=sc[2], ans=sc[3];
  var angA=u8Interior(nA), angB=u8Interior(nB);
  var ctx=pick(["floor tiles","patio stones","quilt blocks","mosaic tiles","bathroom tiles","garden pavers","classroom art tiles","pool deck tiles"]);
  var q=numq("A design made of "+ctx+" uses regular polygon tiles around one point, with no gaps or overlaps. "+kB+" tile"+(kB===1?"":"s")+" shaped as a "+U8_POLY_NAMES[nB]+" "+(kB===1?"is":"are")+" placed at the point, and each "+U8_POLY_NAMES[nB]+" tile has an interior angle of "+fmt(angB)+" degrees. The rest of the point is filled with tiles shaped as a "+U8_POLY_NAMES[nA]+". How many "+U8_POLY_NAMES[nA]+" tiles meet at the point?", ans, 0,
    "First find the interior angle of a "+U8_POLY_NAMES[nA]+": \\[ \\begin{aligned} \\text{interior angle} &= \\frac{("+nA+" - 2) \\times 180°}{"+nA+"} \\\\ &= "+fmt(angA)+"° \\end{aligned} \\] The placed tiles cover \\("+kB+" \\times "+fmt(angB)+"° = "+fmt(kB*angB)+"°\\), leaving \\(360° - "+fmt(kB*angB)+"° = "+fmt(360-kB*angB)+"°\\). Then \\("+fmt(360-kB*angB)+"° \\div "+fmt(angA)+"° = "+ans+"\\). The answer is <b>"+ans+"</b>.",
    {mode:"tiles-at-point", nA:nA, nB:nB, kB:kB}); q.figure=m8PolyRowSVG([[nB,null],[nA,null]]); return q;
}, ["The angles around a point add to 360 degrees, and the second shape's angle is given while the first shape's angle is not.", "Find the interior angle of the first shape from its number of sides, then subtract the placed tiles' angles from 360 and divide."]);

E("u8-cube-volume-gap", 8, ["10.17"], 2, "gen", function(){
  var hm=u8RandHM(2, 3, 3, 7, 14);
  var tot=u8Sum(hm), ans=tot*8;
  var cell=26, body=figText(160,14,"Build this object (numbers = cubes on each square)",11,true);
  body+=u8HM(hm, 121, 30, cell);
  var fig=figSVG(320,112,body,"Height map of a block object to build",{fixed:true});
  var flat=hm[0].concat(hm[1]);
  var q=numq("The diagram is the plan for a block object: each number tells how many cubes are stacked on that square. The object is built from cubes with side length 2 cm. What is the total volume of the object, in cubic centimetres?", ans, 0,
    "Add the stack on every square to count the cubes: \\("+flat.join(" + ")+" = "+tot+" \\) cubes. Each cube has volume \\(2 \\times 2 \\times 2 = 8\\) cm\\(^{3}\\), so the total volume is \\("+tot+" \\times 8 = "+ans+"\\). The answer is <b>"+ans+" cm\\(^{3}\\)</b>.",
    {mode:"cube-volume", hm:u8Key(hm)});
  q.figure=fig;
  return q;
}, ["The plan gives a count of cubes, and the question asks for a volume.", "Add the numbers to count the cubes, then multiply by the volume of one 2 cm cube."]);

E("u8-changed-side-view-gap", 8, ["10.15", "10.9"], 2, "gen", function(){
  var hm=u8RandHM(3, 3, 3, 9, 18);
  var r=ri(0,2), c=ri(0,2), delta=ri(1,2);
  var mod=hm.map(function(row){ return row.slice(); });
  mod[r][c]+=delta;
  var prof=u8SideProf(mod), ans=u8SumArr(prof);
  var rowName=["back","middle","front"][r], colName=["left","middle","right"][c];
  var cell=26, body=figText(160,14,"Object before the change (numbers = cubes)",11,true);
  body+=u8HM(hm, 121, 34, cell);
  var fig=figSVG(320,140,body,"Height map of a block object before a change",{fixed:true});
  var q=numq("The diagram shows a block object as a height map: each number tells how many cubes are stacked on that square. Then "+delta+" cube"+(delta===1?" is":"s are")+" added to the stack in the "+rowName+" row, "+colName+" column. How many squares show in the right side view after the cubes are added?", ans, 0,
    "Update the height map first: the stack in the "+rowName+" row, "+colName+" column grows from "+hm[r][c]+" to "+mod[r][c]+". In the right side view, each row contributes its tallest stack, giving heights "+u8ProfStr(prof)+": \\[ \\begin{aligned} \\text{squares} &= "+prof.join(" + ")+" \\\\ &= "+fmt(ans)+" \\end{aligned} \\] The answer is <b>"+fmt(ans)+"</b>.",
    {mode:"changed-side-view", hm:u8Key(hm), r:r, c:c, delta:delta});
  q.figure=fig;
  return q;
}, ["The added cubes change one stack before the side view is read, so update the map first.", "Add the new cubes to the named stack, then take the tallest stack in each row and add them."]);

/* REMOVED Nov 26, 2026 (Jason's ruling on the Math 8 guide audit, findings D2 and D3):
   u7-survey-scale-gap and u7-expected-count-gap were dropped from this bank.
   Survey prediction (scaling a sample to a population) has no indicator home
   in this guide and sat under probability code 12.2, whose own entry
   (u7-context-for-probability) remains; expected counts belong to the
   Grade 7 experimental probability work and are covered in the Math 7 bank
   (u7-expected-count-cr), and code 12.4 keeps its independent-events entries. */
/* REMOVED Nov 26, 2026 (Jason's ruling on the Math 8 guide audit, finding D1):
   u7-missing-mean-value-gap, u7-mean-difference-gap and u7-combined-mean-gap
   were dropped from this bank. They assess Math 7 central tendency outcomes
   (Math 7 indicators 11.6 and 11.9) and sat in Math 8 Unit 7 under graphing
   code 11.1, which they do not address; the same question types are covered
   in the Math 7 bank under their own indicators (u7-mean-basic,
   u7-gap-missing-mean-cr, u7-central-problem-cr). They had carried a pkFlag
   since Nov 13, 2026 under the note this comment replaces. */

/* ----- bank-pk.js ----- */
/* D5 tag tightening, November 26, 2026 (Jason's ruling on the Math 8
   guide audit, finding D5): every PK entry in this file now carries
   exactly one indicator tag, naming the first Math 8 indicator whose
   work assumes the rehearsed skill (the feeds-into tag), or no tag at
   all where no Math 8 indicator honestly assumes it (general fluency
   with no single consumer: whole-number add/sub regrouping, integer
   readiness, common denominators, decimal fluency, range and outlier
   identification). Coverage counts in the load gate now count regular
   entries only, so these tags no longer inflate indicator coverage.
   The pkFor cluster lists in the tables below are unchanged. */
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-pk-divisibility-why=2
// CRMARKS: u1-pk-factor-list=2
// CRMARKS: u1-pk-carroll-cell=2
// CRMARKS: u1-pk-square-area=2
// CRMARKS: u2-pk-add-basic=2
// CRMARKS: u2-pk-sub-basic=2
// CRMARKS: u2-pk-add-context=2
// CRMARKS: u2-pk-mixed-chain=2
// CRMARKS: u2-pk-order-ops-dec=3
// CRMARKS: u3-pk-add-unlike=2
// CRMARKS: u3-pk-sub-unlike=2
// CRMARKS: u3-pk-add-mixed=2
// CRMARKS: u3-pk-sub-mixed=2
// CRMARKS: u3-pk-simplify-fraction=2
// CRMARKS: u3-pk-common-denominator=2
// CRMARKS: u4-pk-area-triangle=2
// CRMARKS: u4-pk-area-parallelogram=2
// CRMARKS: u4-pk-area-circle=2
// CRMARKS: u4-pk-add-sub-decimals=2
// CRMARKS: u4-pk-mult-decimals=2
// CRMARKS: u5-pk-percent-convert=2
// CRMARKS: u5-pk-percent-of=2
// CRMARKS: u5-pk-simplify-fraction=2
// CRMARKS: u5-pk-frac-to-decimal=2
// CRMARKS: u5-pk-div-decimals=2
// CRMARKS: u6-pk-inspection-trial=2
// CRMARKS: u6-pk-solve-two-step=2
// CRMARKS: u6-pk-solve-other-forms=2
// CRMARKS: u6-pk-verify-two-step=3
// CRMARKS: u6-pk-table-missing=2
// CRMARKS: u6-pk-graph-relation=3
// CRMARKS: u6-pk-read-point=2
// CRMARKS: u6-pk-evaluate-expression=2
// CRMARKS: u7-pk-graph-quantities=2
// CRMARKS: u7-pk-range-basic=2
// CRMARKS: u7-pk-outlier-find=2
// CRMARKS: u7-pk-sample-space=2
// CRMARKS: u7-pk-exp-vs-theor=2
// CRMARKS: u8-pk-reflect-point=2
// CRMARKS: u8-pk-transform-describe=2
// CRMARKS: u8-pk-protractor-read=2
// CRMARKS: u2-pkf-fact-recall=2
// CRMARKS: u2-pkf-fact-skip=2
// CRMARKS: u2-pkf-fact-halving=2
// CRMARKS: u2-pkf-mult-2by1=2
// CRMARKS: u2-pkf-mult-2by2=2
// CRMARKS: u2-pkf-mult-zeros=2
// CRMARKS: u2-pkf-div-exact=2
// CRMARKS: u2-pkf-div-remainder=2
// CRMARKS: u2-pkf-div-2digit=2
// CRMARKS: u2-pkf-add-regroup=2
// CRMARKS: u2-pkf-sub-regroup=2
// CRMARKS: u2-pkf-add-three=2
// CRMARKS: u2-pkf-ooo-basic=2
// CRMARKS: u2-pkf-ooo-brackets=2
// CRMARKS: u2-pkf-ooo-chain=2
// CRMARKS: u2-pkf-below-temp=2
// CRMARKS: u2-pkf-below-line=2
// CRMARKS: u1-pkf-order-line=2
// CRMARKS: u1-pkf-order-below=2
// CRMARKS: u6-pkf-model-problem=3
// CRMARKS: u6-pkf-substitute-check=2
// CRMARKS: u1-pkf-square-between=2
// CRMARKS: u3-pkf-equiv-target=2
// CRMARKS: u3-pkf-equiv-divide=2
// CRMARKS: u3-pkf-add-like=2
// CRMARKS: u3-pkf-sub-like=2
// CRMARKS: u5-pkf-write-percent=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-pk-divisibility-why=b
// BIMODAL: u1-pk-factor-list=a
// BIMODAL: u1-pk-carroll-cell=a
// BIMODAL: u1-pk-square-area=a
// BIMODAL: u2-pk-add-basic=a
// BIMODAL: u2-pk-sub-basic=a
// BIMODAL: u2-pk-add-context=a
// BIMODAL: u2-pk-mixed-chain=a
// BIMODAL: u2-pk-order-ops-dec=a
// BIMODAL: u3-pk-add-unlike=a
// BIMODAL: u3-pk-sub-unlike=a
// BIMODAL: u3-pk-add-mixed=a
// BIMODAL: u3-pk-sub-mixed=a
// BIMODAL: u3-pk-simplify-fraction=a
// BIMODAL: u3-pk-common-denominator=a
// BIMODAL: u4-pk-area-triangle=a
// BIMODAL: u4-pk-area-parallelogram=a
// BIMODAL: u4-pk-area-circle=a
// BIMODAL: u4-pk-add-sub-decimals=a
// BIMODAL: u4-pk-mult-decimals=a
// BIMODAL: u5-pk-percent-convert=a
// BIMODAL: u5-pk-percent-of=a
// BIMODAL: u5-pk-simplify-fraction=a
// BIMODAL: u5-pk-frac-to-decimal=a
// BIMODAL: u5-pk-div-decimals=a
// BIMODAL: u6-pk-inspection-trial=a
// BIMODAL: u6-pk-solve-two-step=a
// BIMODAL: u6-pk-solve-other-forms=a
// BIMODAL: u6-pk-verify-two-step=b
// BIMODAL: u6-pk-table-missing=a
// BIMODAL: u6-pk-graph-relation=b
// BIMODAL: u6-pk-read-point=a
// BIMODAL: u6-pk-evaluate-expression=a
// BIMODAL: u7-pk-graph-quantities=a
// BIMODAL: u7-pk-range-basic=a
// BIMODAL: u7-pk-outlier-find=a
// BIMODAL: u7-pk-sample-space=a
// BIMODAL: u7-pk-exp-vs-theor=a
// BIMODAL: u8-pk-reflect-point=a
// BIMODAL: u8-pk-transform-describe=a
// BIMODAL: u8-pk-protractor-read=a
// BIMODAL: u2-pkf-fact-recall=a
// BIMODAL: u2-pkf-fact-skip=a
// BIMODAL: u2-pkf-fact-halving=a
// BIMODAL: u2-pkf-mult-2by1=a
// BIMODAL: u2-pkf-mult-2by2=a
// BIMODAL: u2-pkf-mult-zeros=a
// BIMODAL: u2-pkf-div-exact=a
// BIMODAL: u2-pkf-div-remainder=a
// BIMODAL: u2-pkf-div-2digit=a
// BIMODAL: u2-pkf-add-regroup=a
// BIMODAL: u2-pkf-sub-regroup=a
// BIMODAL: u2-pkf-add-three=a
// BIMODAL: u2-pkf-ooo-basic=a
// BIMODAL: u2-pkf-ooo-brackets=a
// BIMODAL: u2-pkf-ooo-chain=a
// BIMODAL: u2-pkf-below-temp=a
// BIMODAL: u2-pkf-below-line=a
// BIMODAL: u1-pkf-order-line=a
// BIMODAL: u1-pkf-order-below=a
// BIMODAL: u6-pkf-model-problem=b
// BIMODAL: u6-pkf-substitute-check=a
// BIMODAL: u1-pkf-square-between=a
// BIMODAL: u3-pkf-equiv-target=a
// BIMODAL: u3-pkf-equiv-divide=a
// BIMODAL: u3-pkf-add-like=a
// BIMODAL: u3-pkf-sub-like=a
// BIMODAL: u5-pkf-write-percent=a
/* Math 8 PK tranche (November 15, 2026). Prior knowledge check entries
   for all eight units, per Math-8-PK-Tranche-Spec-2026-11-15.md. Borrowed
   generators are verbatim copies from the Mathematics 7 bank (only the
   entry id, unit, host indicator tag and tranche metadata differ); four
   entries are authored against Mathematics 6 outcomes (MA6.9.6 and
   MA6.9.7 in Unit 1; MA6.9.13, MA6.9.15 and MA6.9.16 in Unit 8). The
   feeder helper functions the borrowed generators call, and that neither
   the shell nor this bank defines, are ported verbatim below. No
   CRMARKS lines are carried over: borrowed entries bring no CR marks
   into this bank, on the Math 9 tranche convention. */
function u1Why(n,d,yes){
  var last=n%10, last2=n%100, last3=n%1000, ds=u1DigitSum(n);
  if(d===2) return yes?("its last digit, "+last+", is even"):("its last digit, "+last+", is odd");
  if(d===5) return yes?("it ends in "+last):("it ends in "+last+", not 0 or 5");
  if(d===10) return yes?("it ends in 0"):("it ends in "+last+", not 0");
  if(d===4) return yes?("its last two digits form "+last2+", which is divisible by 4"):("its last two digits form "+last2+", which is not divisible by 4");
  if(d===8) return yes?("its last three digits form "+last3+", which is divisible by 8"):("its last three digits form "+last3+", which is not divisible by 8");
  if(d===3) return yes?("its digits add to "+ds+", which is divisible by 3"):("its digits add to "+ds+", which is not divisible by 3");
  if(d===9) return yes?("its digits add to "+ds+", which is divisible by 9"):("its digits add to "+ds+", which is not divisible by 9");
  if(d===6){ if(yes) return "it is even and its digits add to "+ds+", divisible by 3";
    if(n%2!==0) return "it is odd, so it fails the test for 2"; return "its digits add to "+ds+", not divisible by 3, so it fails the test for 3"; }
  return "";
}
function u1Factors(n){ var f=[]; for(var i=1;i<=n;i++){ if(n%i===0)f.push(i);} return f; }
function u1DigitSum(n){ var s=0; n=Math.abs(n); while(n>0){ s+=n%10; n=Math.floor(n/10);} return s; }
function u2Distr(ans,cands){
  var seen={},ds=[];
  cands.forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } });
  var g=1; while(ds.length<3){ [ans+g,ans-g].forEach(function(z){ if(z!==ans&&!seen[z]&&ds.length<3){ seen[z]=1; ds.push(z); } }); g++; }
  return ds;
}
function u2Sg(n){ return n<0?"("+n+")":""+n; }
function u2SignRuleSol(a,b,op){
  if(op==="+"){
    if(a===0||b===0) return "Adding zero leaves the other integer unchanged.";
    if((a>0)===(b>0)) return "The signs are the same, so add the sizes and keep the sign: \\(|"+a+"| + |"+b+"| = "+(Math.abs(a)+Math.abs(b))+"\\).";
    return "The signs differ, so subtract the smaller size from the larger and keep the sign of the larger: \\(|"+a+"| - |"+b+"| = "+Math.abs(Math.abs(a)-Math.abs(b))+"\\).";
  }
  return "Rewrite the subtraction as adding the opposite: \\("+a+" - "+u2Sg(b)+" = "+a+" + "+u2Sg(-b)+"\\).";
}
function precPair(keyT, ds){
  function parse(s){ var m=String(s).match(/^(\$?)(-?\d+)(?:\.(\d+))?(%?)$/); if(!m) return null; return {pre:m[1], intp:m[2], frac:m[3]||"", suf:m[4], dp:(m[3]||"").length}; }
  var k=parse(keyT); if(!k) return ds;
  var ps=ds.map(function(o){ return parse(o.t); });
  if(ps.some(function(p){ return !p; })) return ds;
  var M=k.dp; ps.forEach(function(p){ if(p.dp>M) M=p.dp; });
  function render(p,target){
    var core;
    if(target===0) core=p.intp;
    else if(p.dp>=target) core=p.intp+"."+p.frac;
    else if(p.dp===0) core=p.intp+"."+("000000".slice(0,target));
    else core=p.intp+"."+p.frac+("000000".slice(0,target-p.dp));
    return p.pre+core+p.suf;
  }
  var targets=new Array(ps.length), found=null;
  function countsOk(arr){ var c={}, i; c[k.dp]=1; for(i=0;i<arr.length;i++) c[arr[i]]=(c[arr[i]]||0)+1; for(var v in c){ if(c[v]===1) return false; } return true; }
  function search(i){ if(found) return; if(i===ps.length){ if(countsOk(targets)) found=targets.slice(); return; } for(var t=ps[i].dp;t<=M;t++){ targets[i]=t; search(i+1); if(found) return; } }
  search(0);
  if(!found) return ds;
  return ds.map(function(o,i){ var nt=render(ps[i],found[i]); if(nt===o.t) return o; var n2={}; for(var kk in o) n2[kk]=o[kk]; n2.t=nt; return n2; });
}
function u5lcm(a,b){return a*b/u5gcd(a,b);}
function u5cop(d){var o=[];for(var n=1;n<d;n++){if(u5gcd(n,d)===1)o.push(n);}return o;}
function u5M(n,d){return "\\("+u5disp(n,d)+"\\)";}
function u5red(n,d){var g=u5gcd(n,d);return [n/g,d/g];}
function u5disp(n,d){var r=u5red(n,d);n=r[0];d=r[1];if(d===1)return String(n);if(n>d){var w=Math.floor(n/d),rem=n%d;if(rem===0)return String(w);return w+"\\frac{"+rem+"}{"+d+"}";}return "\\frac{"+n+"}{"+d+"}";}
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
function figMix(b1,h1,b2,h2,unit){
  var out='<svg viewBox="0 0 300 175" width="300" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallelogram plot joined to a triangular plot">';
  out+='<polygon points="15,130 105,130 125,55 35,55" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<line x1="35" y1="55" x2="35" y2="130" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>';
  out+='<polygon points="165,130 275,130 205,55" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>';
  out+='<line x1="205" y1="55" x2="205" y2="130" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>';
  out+=_txt(60,150,"base = "+b1+" "+unit,12,false);
  out+=_txt(220,150,"base = "+b2+" "+unit,12,false);
  out+=_txt(51,92,"h = "+h1+" "+unit,11.5,false);
  out+=_txt(221,92,"h = "+h2+" "+unit,11.5,false);
  return out+'</svg>';
}
function u3simp(n,d){var g=u3gcd(n,d);return [n/g,d/g];}
function u6iopts(corr,errs){
  var seen={};seen[corr]=1;var out=[];
  function tryAdd(v,fb){if(out.length>=3)return;if(v===undefined||v===null||isNaN(v))return;v=Math.round(v);if(seen[v])return;seen[v]=1;out.push({t:String(v),fb:fb});}
  errs.forEach(function(e){tryAdd(e.v,e.fb);});
  [corr+1,corr-1,corr+2,corr-2,corr+10,corr-10,corr+3].forEach(function(v){tryAdd(v,"That value does not satisfy the equation. Try the inverse operations in the solution.");});
  return out;
}
function u1Expr(a,b,v){ v=v||"n"; var s=(a===1?v:a+v); if(b>0)s+=" + "+b; else if(b<0)s+=" - "+(-b); return s; }
function u1Plot(pts,xMax,yMax,xLab,yLab){
  var W=252,H=214,ox=36,oy=178,sx=(W-ox-14)/xMax,sy=(oy-24)/yMax;
  var s='<svg width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">';
  var yStep=yMax>12?2:1;
  for(var gy=0;gy<=yMax;gy+=yStep){ var Y=oy-gy*sy; s+='<line x1="'+ox+'" y1="'+fmt(Y,1)+'" x2="'+(W-10)+'" y2="'+fmt(Y,1)+'" stroke="#cfe4d6" stroke-width="1"/>';
    s+='<text x="'+(ox-5)+'" y="'+fmt(Y+3,1)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="end">'+gy+'</text>'; }
  for(var gx=0;gx<=xMax;gx++){ var X=ox+gx*sx; s+='<line x1="'+fmt(X,1)+'" y1="18" x2="'+fmt(X,1)+'" y2="'+oy+'" stroke="#cfe4d6" stroke-width="1"/>';
    s+='<text x="'+fmt(X,1)+'" y="'+(oy+13)+'" font-size="9" fill="'+FIG_INK+'" text-anchor="middle">'+gx+'</text>'; }
  s+='<line x1="'+ox+'" y1="18" x2="'+ox+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  s+='<line x1="'+ox+'" y1="'+oy+'" x2="'+(W-10)+'" y2="'+oy+'" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  pts.forEach(function(p){ s+='<circle cx="'+fmt(ox+p[0]*sx,1)+'" cy="'+fmt(oy-p[1]*sy,1)+'" r="4" fill="'+FIG_ACC+'"/>'; });
  if(xLab) s+='<text x="'+fmt(ox+xMax*sx/2,1)+'" y="'+(H-2)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle">'+xLab+'</text>';
  if(yLab) s+='<text x="11" y="'+fmt(oy-yMax*sy/2,1)+'" font-size="10" fill="'+FIG_INK+'" text-anchor="middle" transform="rotate(-90 11 '+fmt(oy-yMax*sy/2,1)+')">'+yLab+'</text>';
  return s+'</svg>';
}
function u8pair(x,y){return "("+x+", "+y+")";}
function u8gridSVG(points,polys,segs){
  var W=280,H=280,c=140,st=20;
  function X(x){return c+x*st;}function Y(y){return c-y*st;}
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cartesian plane grid">';
  for(var g=-6;g<=6;g++){if(g===0)continue;out+='<line x1="'+X(g)+'" y1="8" x2="'+X(g)+'" y2="272" stroke="'+FIG_SHADE+'" stroke-width="1"/>';out+='<line x1="8" y1="'+Y(g)+'" x2="272" y2="'+Y(g)+'" stroke="'+FIG_SHADE+'" stroke-width="1"/>';}
  out+='<line x1="8" y1="140" x2="272" y2="140" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+='<line x1="140" y1="8" x2="140" y2="272" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+='<polygon points="272,140 264,135 264,145" fill="'+FIG_INK+'"/><polygon points="140,8 135,16 145,16" fill="'+FIG_INK+'"/>';
  out+=_txt(266,126,"x",13,true)+_txt(152,20,"y",13,true);
  if(segs)segs.forEach(function(s){out+='<line x1="'+X(s[0])+'" y1="'+Y(s[1])+'" x2="'+X(s[2])+'" y2="'+Y(s[3])+'" stroke="'+FIG_INK+'" stroke-width="2"'+(s[4]?' stroke-dasharray="5 4"':"")+'/>';});
  if(polys)polys.forEach(function(p){out+='<polygon points="'+p.map(function(q){return fmt(X(q[0]),1)+","+fmt(Y(q[1]),1);}).join(" ")+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';});
  if(points)points.forEach(function(p){out+='<circle cx="'+X(p.x)+'" cy="'+Y(p.y)+'" r="3.4" fill="'+FIG_INK+'"/>';if(p.label)out+=_txt(X(p.x)+11,Y(p.y)-10,p.label,13,true);});
  return out+'</svg>';
}
function u8moveText(dx,dy){var parts=[];if(dx!==0)parts.push(Math.abs(dx)+(Math.abs(dx)===1?" unit ":" units ")+(dx>0?"right":"left"));if(dy!==0)parts.push(Math.abs(dy)+(Math.abs(dy)===1?" unit ":" units ")+(dy>0?"up":"down"));return parts.join(" and ");}
function figWideGrid(points,polys,segs){
  var m=6;
  function scan(x,y){var a=Math.max(Math.abs(x),Math.abs(y));if(a>m)m=a;}
  if(points)points.forEach(function(p){scan(p.x,p.y);});
  if(polys)polys.forEach(function(pl){pl.forEach(function(q){scan(q[0],q[1]);});});
  if(segs)segs.forEach(function(s){scan(s[0],s[1]);scan(s[2],s[3]);});
  var E=Math.ceil(m), W=280, c=140, st=126/E;
  function X(x){return c+x*st;} function Y(y){return c-y*st;}
  var out='<svg viewBox="0 0 '+W+' '+W+'" width="'+W+'" height="'+W+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cartesian plane grid">';
  for(var g=-E;g<=E;g++){if(g===0)continue;out+='<line x1="'+fmt(X(g),1)+'" y1="8" x2="'+fmt(X(g),1)+'" y2="272" stroke="'+FIG_SHADE+'" stroke-width="1"/>';out+='<line x1="8" y1="'+fmt(Y(g),1)+'" x2="272" y2="'+fmt(Y(g),1)+'" stroke="'+FIG_SHADE+'" stroke-width="1"/>';}
  out+='<line x1="8" y1="140" x2="272" y2="140" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+='<line x1="140" y1="8" x2="140" y2="272" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  out+=_txt(266,126,"x",13,true)+_txt(152,20,"y",13,true);
  if(segs)segs.forEach(function(s){out+='<line x1="'+fmt(X(s[0]),1)+'" y1="'+fmt(Y(s[1]),1)+'" x2="'+fmt(X(s[2]),1)+'" y2="'+fmt(Y(s[3]),1)+'" stroke="'+FIG_INK+'" stroke-width="2"'+(s[4]?' stroke-dasharray="5 4"':"")+'/>';});
  if(polys)polys.forEach(function(p){out+='<polygon points="'+p.map(function(q){return fmt(X(q[0]),1)+","+fmt(Y(q[1]),1);}).join(" ")+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';});
  if(points)points.forEach(function(p){out+='<circle cx="'+fmt(X(p.x),1)+'" cy="'+fmt(Y(p.y),1)+'" r="3.4" fill="'+FIG_INK+'"/>';if(p.label)out+=_txt(X(p.x)+11,Y(p.y)-10,p.label,13,true);});
  return out+'</svg>';
}
function u4graphData(){
  var topics=[
    {t:"favourite lunch", cats:["Pizza","Salad","Soup","Sandwich"]},
    {t:"favourite sport", cats:["Soccer","Hockey","Dance","Swimming"]},
    {t:"way of getting to school", cats:["Bus","Walk","Car","Bike"]},
    {t:"weekend activity", cats:["Gaming","Reading","Sports","Music"]}
  ];
  var tp=pick(topics), guard=0, ps=null;
  while(guard++<300){
    var a=ri(30,45), b=ri(20,32), c=ri(12,22), d=100-a-b-c;
    if(d<6||d>25)continue;
    var arr=[a,b,c,d], ok=true;
    for(var i=0;i<4;i++)for(var j=i+1;j<4;j++)if(arr[i]===arr[j])ok=false;
    if(ok){ps=arr;break;}
  }
  if(!ps)ps=[40,28,20,12];
  var cats=tp.cats.map(function(name,i){return {name:name, pct:ps[i]};});
  return {topic:tp.t, cats:cats};
}
function u7numOpts(correct,cands){var out=[],seen={};seen[String(correct)]=1;for(var i=0;i<cands.length;i++){var v=cands[i];if(v===null||v===undefined)continue;var k=String(v);if(!seen[k]){seen[k]=1;out.push(v);if(out.length===3)break;}}var step=1;while(out.length<3){var v=correct+step;if(!seen[String(v)]){seen[String(v)]=1;out.push(v);}step++;}return out;}
function u7median(a){var s=a.slice().sort(function(x,y){return x-y;});var m=Math.floor(s.length/2);return s.length%2?s[m]:(s[m-1]+s[m])/2;}
function u7fracStr(n,d){if(d<0){n=-n;d=-d;}var g=u7gcd(n,d);n/=g;d/=g;if(d===1)return String(n);return n+"/"+d;}
function u7tableSVG(rowHead,colHead,rows){
  var W=330,rowH=26,colW=(W-70)/colHead.length,H=30+rowH*(rows.length+1);
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Outcome table">';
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
// CONTEXT: u1-pk-square-area
// CONTEXT: u6-pk-solve-two-step
// CONTEXT: u2-pk-add-context
// CONTEXT: u2-pk-missing-start
// CONTEXT: u3-pk-add-unlike
// CONTEXT: u3-pk-sub-unlike
// CONTEXT: u3-pk-add-mixed
// CONTEXT: u3-pk-sub-mixed
// CONTEXT: u3-pk-problem-add
// CONTEXT: u4-pk-area-mix
// CONTEXT: u4-pk-area-diameter
// CONTEXT: u4-pk-add-sub-decimals
// CONTEXT: u4-pk-mult-decimals
// CONTEXT: u5-pk-percent-of
// CONTEXT: u5-pk-discount-total
// CONTEXT: u5-pk-simplify-solution
// CONTEXT: u5-pk-div-decimals
// CONTEXT: u3-pkf-add-like
// CONTEXT: u3-pkf-sub-like
// CONTEXT: u3-pkf-problem-sub-mixed
// CONTEXT: u5-pkf-find-whole
// CONTEXT: u5-pkf-hst-total
// CONTEXT: u6-pkf-model-problem
// CONTEXT: u6-pkf-problem-two-step
// CONTEXT: u6-pkf-gap-two-step
// CONTEXT: u3-pk-simplify-fraction
// CONTEXT: u5-pk-simplify-fraction
// CONTEXT: u7-pk-two-event-pct
E("u1-pk-divisible-by", 1, ["5.1"], 1, "gen", function(){
  var d=pick([2,3,4,5,6,8,9,10]);
  var n=ri(12,140)*d;
  var ds=[],guard=0;
  while(ds.length<3&&guard++<300){ var m=ri(24,1400); if(m%d!==0&&m!==n&&ds.indexOf(m)<0)ds.push(m); }
  var opts=ds.map(function(m){ return {t:String(m), fb:fmt(m)+" is not divisible by "+d+": "+u1Why(m,d,false)+"."}; });
  return mcq("Which number is divisible by \\("+d+"\\)?",
    {t:String(n), fb:"Yes: "+u1Why(n,d,true)+", so \\("+n+" \\div "+d+"\\) has no remainder."}, opts,
    "Use the divisibility test for \\("+d+"\\): "+u1Why(n,d,true)+". So \\("+n+"\\) is divisible by \\("+d+"\\). The answer is <b>"+n+"</b>.",
    {d:d,n:n});
}, ["Pick the divisor first and recall its divisibility test.", "Start by applying the test to each number in turn until one passes."]);
E("u1-pk-divisibility-why", 1, ["5.1"], 1, "gen", function(){
  var d=pick([3,9]), n=0, guard=0;
  while(guard++<500){ var cand=ri(210,980); if(cand%d===0&&(cand%10)%d!==0&&(cand%100)%d!==0&&(cand%10)!==0&&(cand%10)!==5){ n=cand; break; } }
  if(!n)n=(d===3?417:648);
  var S=u1DigitSum(n), last=n%10, last2=n%100;
  var opts=[
    {t:"Its last digit, "+last+", is itself divisible by "+d+".", fb:"The last digit is the test for 2, 5 and 10, not for "+d+"."},
    {t:"Its last two digits form "+last2+", which is divisible by "+d+".", fb:"The last-two-digits test belongs to 4. For "+d+", use the digit sum."},
    {t:"It ends in 0 or 5, which is the test for 5.", fb:"Ending in 0 or 5 is the test for 5 (and partly for 10), not for "+d+"."}];
  return mcq("Why is \\("+n+"\\) divisible by \\("+d+"\\)?",
    {t:"Its digits add to "+S+", and "+S+" is divisible by "+d+".", fb:"Correct: the digit-sum test decides divisibility by "+d+"."}, opts,
    "Add the digits of \\("+n+"\\): the digit sum is \\("+S+"\\), and \\("+S+" \\div "+d+" = "+(S/d)+"\\). A digit sum divisible by \\("+d+"\\) means the number is divisible by \\("+d+"\\). The answer is <b>the digit sum, "+S+", is divisible by "+d+"</b>.",
    {d:d,n:n,S:S});
}, ["Recall which test goes with this divisor: 3 and 9 use a digit sum.", "Start by adding all the digits of the number."]);
E("u1-pk-factor-list", 1, ["5.1"], 1, "gen", function(){
  var n=0,f=[],g0=0;
  while(g0++<300){ n=ri(12,120); f=u1Factors(n); if(f.length>=4)break; }
  var full=f.join(", ");
  var drop=f.filter(function(x){return x!==1&&x!==n;}); var dv=pick(drop);
  var missing=f.filter(function(x){return x!==dv;}).join(", ");
  var extraVal=0,g=0; while(g++<100){ var c=ri(2,n-1); if(n%c!==0){ extraVal=c; break; } }
  var withExtra=f.concat([extraVal]).sort(function(a,b){return a-b;}).join(", ");
  var proper=f.filter(function(x){return x!==n;}).join(", ");
  var opts=[
    {t:missing, fb:"That list leaves out "+dv+", and "+dv+" divides "+n+" exactly."},
    {t:withExtra, fb:"That list includes "+extraVal+", and "+extraVal+" does not divide "+n+" exactly."},
    {t:proper, fb:"That list leaves out "+n+" itself; a number is always a factor of itself."}];
  return mcq("Which list gives ALL the factors of \\("+n+"\\)?",
    {t:full, fb:"Correct: every number in the list divides "+n+" exactly, and none are missing."}, opts,
    "Test the small numbers in order using the divisibility rules and record each factor pair. The factors of \\("+n+"\\) are "+full+". The answer is <b>"+full+"</b>.",
    {n:n});
}, ["Work through the small numbers in order and test each one.", "Start with 1 and the number itself, then test 2, 3, 4 and so on, recording pairs."]);
E("u1-pk-factors-count", 1, ["5.1"], 2, "gen", function(){
  var n=ri(18,96);
  var f=u1Factors(n);
  var pairs=[]; for(var i=0;i<f.length;i++){ if(f[i]<=n/f[i])pairs.push(f[i]+" x "+(n/f[i])); }
  return numq("How many different factors does \\("+n+"\\) have? List the factors as part of your work.", f.length, 0,
    "Work through the factor pairs of \\("+n+"\\): "+pairs.join(", ")+". The factors are "+f.join(", ")+", which is "+f.length+" factors in total. The answer is <b>"+f.length+"</b>.",
    {n:n});
}, ["Use the divisibility rules to test small numbers in order.", "Start with 1 and work upward, recording each factor as a pair."]);
E("u1-pk-carroll-cell", 1, ["5.1"], 1, "gen", function(){
  var n=ri(11,99), by5=n%5===0, even=n%2===0;
  var cells=["Divisible by 5 and even","Divisible by 5 and not even","Not divisible by 5 and even","Not divisible by 5 and not even"];
  var idx=(by5?0:2)+(even?0:1);
  var facts="\\("+n+"\\) "+(by5?"ends in "+(n%10)+", so it is divisible by 5":"ends in "+(n%10)+", so it is not divisible by 5")+" and it is "+(even?"even":"not even")+".";
  var opts=cells.filter(function(c,i){return i!==idx;}).map(function(c){ return {t:c, fb:"That cell needs different test results. "+facts}; });
  return mcq("A Carroll diagram has rows Divisible by 5 and Not divisible by 5, and columns Even and Not even. Which cell holds \\("+n+"\\)?",
    {t:cells[idx], fb:"Correct: "+facts}, opts,
    "Test \\("+n+"\\): "+facts+" So it belongs in the row and column matching those results. The answer is <b>"+cells[idx]+"</b>.",
    {n:n});
}, ["Run both tests on the number before choosing a cell.", "Start with the test for 5 (the ending digit), then check whether the number is even."]);
E("u1-pk-square-area", 1, ["3.19"], 1, "gen", function(){
  var s=ri(3,15), A=s*s;
  var pool=[4*s, 2*s, A+s, s+4];
  var seen={}; seen[String(A)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){ var v=pool[i]; if(seen[String(v)])continue; seen[String(v)]=1;
    ds.push({t:String(v), fb: i===0?("That is the perimeter: four sides of "+s+" m each. Area counts the square units inside the plot."):("Check the rule: the area of a rectangle is length times width, and for a square both measures are "+s+" m.")}); }
  var g=2; while(ds.length<3){ var z=A+g*3; if(!seen[String(z)]){ seen[String(z)]=1; ds.push({t:String(z), fb:"Check the rule: the area of a rectangle is length times width, and for a square both measures are "+s+" m."}); } g++; }
  var q=mcq("A square garden plot has sides of "+s+" m. What is the area of the plot, in square metres?",
    {t:String(A), fb:"Yes: a square is a rectangle with length and width both "+s+" m, so its area is "+s+" x "+s+" = "+A+"."},
    ds,
    "A square is a rectangle whose length and width are equal, so the rectangle area rule applies with both measures the same. \\[ \\begin{aligned} A &= "+s+" \\times "+s+" \\\\ &= "+A+" \\text{ m}^2 \\end{aligned} \\] The answer is <b>"+A+" m²</b>.",
    {s:s});
  q.figure='<svg viewBox="0 0 220 220" width="220" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Square with its side labelled">'
    +'<rect x="45" y="35" width="130" height="130" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +_txt(110,190,"side = "+s+" m",13,false)
    +'</svg>';
  return q;
}, ["A square is a rectangle with equal length and width, so the rectangle area rule applies.", "Start by multiplying the side length by itself."]);
E("u2-pk-add-basic", 2, ["6.27"], 1, "gen", function(){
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
E("u2-pk-sub-basic", 2, ["6.27"], 1, "gen", function(){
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
E("u2-pk-add-context", 2, ["6.27"], 1, "gen", function(){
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
E("u2-pk-mixed-chain", 2, ["6.27"], 1, "gen", function(){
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
E("u2-pk-missing-start", 2, ["6.27"], 2, "gen", function(){
  var a=ri(3,14), b=ri(3,14), e=ri(-8,12), start=e-a+b;
  return numq("A game score changes twice: first it increases by "+a+" points, then it decreases by "+b+" points. The final score is "+e+" points. What was the starting score? Show your work.", start, 0,
    "Undo the two changes in reverse order, starting from the final score. \\[ \\begin{aligned} \\text{start} &= "+e+" + "+b+" - "+a+" \\\\ &= "+start+" \\end{aligned} \\] Check: \\("+start+" + "+a+" - "+b+" = "+e+"\\). The answer is <b>"+start+"</b>.",
    {a:a,b:b,e:e});
}, ["Work backwards from the final score, undoing each change with its opposite operation.", "Start by undoing the last change: add back the points that were taken away."]);
// Level 3 audit Nov 30, 2026: retagged 3 to 2. Prior knowledge entry. Each deal is a two-operation decimal evaluation taking order of operations into consideration (6.27's named consideration); executing a short taught procedure over two steps is Level 2 work even though the content is rehearsed Grade 7 material. Level 2 boundary.
// LEVELBASIS: u2-pk-order-ops-dec=evaluate a decimal expression in two operations using order of operations (6.27)
E("u2-pk-order-ops-dec", 2, ["6.27"], 2, "gen", function(){
  var tpl=ri(0,2), ans, wrong, prompt, work;
  if(tpl===0){
    var a=ri(12,89)/10, b=ri(11,49)/10, c=ri(2,9);
    ans=a+b*c; wrong=(a+b)*c;
    prompt="Evaluate: "+fmt(a,1)+" + "+fmt(b,1)+" x "+c;
    work="\\[ \\begin{aligned} "+fmt(a,1)+" + "+fmt(b,1)+" \\times "+c+" &= "+fmt(a,1)+" + "+fmt(b*c,1)+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else if(tpl===1){
    var a2=ri(12,59)/10, b2=ri(11,39)/10, c2=ri(2,9);
    ans=(a2+b2)*c2; wrong=a2+b2*c2;
    prompt="Evaluate: ("+fmt(a2,1)+" + "+fmt(b2,1)+") x "+c2;
    work="\\[ \\begin{aligned} ("+fmt(a2,1)+" + "+fmt(b2,1)+") \\times "+c2+" &= "+fmt(a2+b2,1)+" \\times "+c2+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else {
    var d=pick([2,4,5,8]), cq=ri(12,96)/10, c3=cq*d, a3=ri(21,59)/10, b3=ri(2,9);
    ans=a3*b3-cq; wrong=(a3*b3-c3)/d;
    prompt="Evaluate: "+fmt(a3,1)+" x "+b3+" - "+fmt(c3,1)+" / "+d;
    work="\\[ \\begin{aligned} "+fmt(a3,1)+" \\times "+b3+" - "+fmt(c3,1)+" \\div "+d+" &= "+fmt(a3*b3,1)+" - "+fmt(cq,1)+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\]";
  }
  var pool=[wrong,ans+1,ans-1,ans+0.5];
  var seen={}; seen[fmt(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k, fb:i===0?"That works strictly left to right: brackets first, then multiply and divide, then add and subtract.":"That value comes from an arithmetic slip: redo each operation in order."});
  }
  ds=precPair(fmt(ans,3),ds);
  return mcq(prompt,
    {t:fmt(ans,3), fb:"Yes: brackets first, then multiplication and division, then addition and subtraction."},
    ds,
    work+" The answer is <b>"+fmt(ans,3)+"</b>.",
    {tpl:tpl});
}, ["Follow the order of operations: brackets, then multiply and divide, then add and subtract.", "Start by finding any brackets and doing that part first."]);
E("u3-pk-add-unlike", 3, ["6.16"], 2, "gen", function(){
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
E("u3-pk-sub-unlike", 3, ["6.16"], 2, "gen", function(){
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
E("u3-pk-add-mixed", 3, ["6.16"], 1, "gen", function(){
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
E("u3-pk-sub-mixed", 3, ["6.16"], 1, "gen", function(){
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
E("u3-pk-simplify-fraction", 3, ["6.8"], 1, "gen", function(){
  var q=pick([3,4,5,6,7,8,9,10,11,12]);var p=ri(1,q-1);var cnt=0;
  while(u5gcd(p,q)!==1&&cnt<40){p=ri(1,q-1);cnt++;}
  if(u5gcd(p,q)!==1){p=1;}
  var k=ri(2,6);var N=p*k,D=q*k;
  var ctx=pick(["pure","length","mass","time"]);
  var prompt;
  if(ctx==="length")prompt="A strip is "+"\\("+FR(N,D)+"\\)"+" of a metre long. Write this length as a fraction in lowest terms.";
  else if(ctx==="mass")prompt="A bag has a mass of "+"\\("+FR(N,D)+"\\)"+" of a kilogram. Write this mass as a fraction in lowest terms.";
  else if(ctx==="time")prompt="A task takes "+"\\("+FR(N,D)+"\\)"+" of an hour. Write this time as a fraction in lowest terms.";
  else prompt="Write "+"\\("+FR(N,D)+"\\)"+" in lowest terms.";
  var sol="The greatest common factor of "+N+" and "+D+" is "+k+". Divide the numerator and the denominator by "+k+".\\[ \\begin{aligned} "+FR(N,D)+" &= "+FR(N/k,D/k)+" \\end{aligned} \\] The answer is <b>"+u5M(p,q)+"</b>.";
  return mcq(prompt,{t:u5M(p,q),fb:"Yes: dividing "+N+" and "+D+" each by their common factor "+k+" gives lowest terms."},
    u5fopts([p,q],[{p:[p,D],fb:"That divides only the numerator by "+k+". The denominator must be divided by the same factor."},{p:[N,q],fb:"That divides only the denominator by "+k+". The numerator must be divided by the same factor."},{p:[N-k,D-k],fb:"That subtracts "+k+" from the top and bottom. Simplifying means dividing by a common factor, not subtracting."}]),
    sol,{mode:"simplify",p:p,q:q,k:k});
}, ["Look for the largest number that divides both the numerator and the denominator.", "Start by listing factors of the numerator and the denominator and finding the one they share."]);
E("u3-pk-common-denominator", 3, [], 1, "gen", function(){
  var pairs=[[2,4],[2,6],[3,6],[4,6],[3,4],[4,8],[5,10],[6,8],[3,8],[4,10],[5,6],[6,10],[8,12],[9,12],[4,12],[3,9],[5,15],[6,9],[8,10],[10,15]];
  var pr=pick(pairs);var d1=pr[0],d2=pr[1];var L=u5lcm(d1,d2);
  var na=pick(u5cop(d1)),nb=pick(u5cop(d2)); /* coprime numerators: u5M reduces for display, so a shared factor would show the student a different fraction than the solution works with */
  var prompt="What is the least common denominator of "+u5M(na,d1)+" and "+u5M(nb,d2)+"?";
  var sol="List multiples of "+d1+": "+d1+", "+(2*d1)+", "+(3*d1)+", "+(4*d1)+". List multiples of "+d2+": "+d2+", "+(2*d2)+", "+(3*d2)+", "+(4*d2)+". The first multiple they share is "+L+", so the least common denominator is <b>"+L+"</b>.";
  return mcq(prompt,{t:String(L),fb:"Yes: "+L+" is the smallest number that is a multiple of both "+d1+" and "+d2+"."},
    u5iopts(L,[{v:d1*d2,fb:"That is the product of the denominators. It is a common denominator, but not the least one here."},{v:d1+d2,fb:"That adds the denominators. A common denominator must be a multiple of each denominator."},{v:Math.max(d1,d2),fb:"That is just the larger denominator, and "+Math.min(d1,d2)+" does not divide it evenly here."}]),
    sol,{mode:"lcd",d1:d1,d2:d2});
}, ["A common denominator is a multiple of both denominators.", "Start by listing the multiples of the larger denominator until you find one the other denominator divides."]);
E("u3-pk-problem-add", 3, ["6.16"], 2, "gen", function(){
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
E("u4-pk-area-triangle", 4, ["9.3"], 1, "gen", function(){
  var b=ri(6,16), h=ri(4,12), A=b*h/2;
  var fig='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle with base and height labelled">'
    +'<polygon points="55,145 245,145 120,50" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="120" y1="50" x2="120" y2="145" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>'
    +_txt(150,163,"base = "+b+" cm",12.5,false)
    +_txt(104,100,"h = "+h+" cm",12,false)
    +'</svg>';
  var pool=[b*h,b+h,A+b,A*3];
  var seen={}; seen[fmt(A)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i]);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k+" cm²", fb:i===0?"That is the area of the full parallelogram: a triangle is half of it.":"Check the formula: area of a triangle is base times height divided by 2."});
  }
  var q=mcq("What is the area of the triangle in the diagram?",
    {t:fmt(A)+" cm²", fb:"Yes: A = (base x height) / 2 = ("+b+" x "+h+") / 2 = "+fmt(A)+" cm²."},
    ds,
    "\\[ \\begin{aligned} A &= "+FR("b \\times h","2")+" \\\\ &= "+FR(b+" \\times "+h,"2")+" \\\\ &= "+fmt(A)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmt(A)+" cm²</b>.",
    {b:b, h:h});
  q.figure=fig;
  return q;
}, ["Area of a triangle is base times height, divided by 2.", "Start by multiplying base by height, then halve the result."]);
E("u4-pk-area-parallelogram", 4, ["9.3"], 2, "gen", function(){
  var b=ri(6,15), h=ri(4,10), s=h+ri(1,4);
  var A=b*h;
  var fig='<svg viewBox="0 0 300 190" width="300" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parallelogram with base, height and slanted side labelled">'
    +'<polygon points="55,140 215,140 245,60 85,60" fill="'+FIG_SHADE+'" stroke="'+FIG_INK+'" stroke-width="2"/>'
    +'<line x1="110" y1="60" x2="110" y2="140" stroke="'+FIG_ALT+'" stroke-width="1.8" stroke-dasharray="5 4"/>'
    +_txt(135,158,"base = "+b+" cm",12.5,false)
    +_txt(96,102,"h = "+h+" cm",12,false)
    +_txt(238,88,""+s+" cm",12,false)
    +'</svg>';
  var pool=[b*s,A/2,b+h,b*s/2];
  var seen={}; seen[fmt(A)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    var k=fmt(pool[i]);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:k+" cm²", fb:i===0?"That multiplies by the slanted side: area uses the perpendicular height.":"Check the formula: area of a parallelogram is base times height."});
  }
  var q=mcq("What is the area of the parallelogram in the diagram?",
    {t:fmt(A)+" cm²", fb:"Yes: A = base x height = "+b+" x "+h+" = "+A+" cm²."},
    ds,
    "\\[ \\begin{aligned} A &= b \\times h \\\\ &= "+b+" \\times "+h+" \\\\ &= "+A+" \\text{ cm}^2 \\end{aligned} \\] The slanted side length is not used. The answer is <b>"+A+" cm²</b>.",
    {b:b, h:h, s:s});
  q.figure=fig;
  return q;
}, ["Area of a parallelogram is base times the perpendicular height.", "Start by finding the height: the dashed line at right angles to the base."]);
E("u4-pk-area-mix", 4, ["9.3"], 2, "gen", function(){
  var b1=ri(6,14), h1=ri(3,9), b2=ri(6,14), h2=pick([4,6,8,10,12]);
  var A1=b1*h1, A2=b2*h2/2, tot=A1+A2;
  var q=numq("A garden is made of a parallelogram plot with base "+b1+" m and height "+h1+" m, joined to a triangular plot with base "+b2+" m and height "+h2+" m. What is the total area of the garden? Give your answer in square metres.",
    tot, 0.01,
    "\\[ \\begin{aligned} A_{\\text{parallelogram}} &= "+b1+" \\times "+h1+" = "+A1+" \\\\ A_{\\text{triangle}} &= "+FR(b2+" \\times "+h2,"2")+" = "+A2+" \\\\ \\text{total} &= "+A1+" + "+A2+" = "+tot+" \\text{ m}^2 \\end{aligned} \\] The answer is <b>"+tot+" m²</b>.",
    {b1:b1, h1:h1, b2:b2, h2:h2}); q.figure=figMix(b1,h1,b2,h2,"m"); return q;
}, ["Find each plot's area with its own formula, then add.", "Start with the parallelogram: base times height."]);
E("u4-pk-area-circle", 4, ["9.3"], 2, "gen", function(){
  var modeA=ri(0,2);
  if(modeA===2){
    var rs=ri(2,20), As=3.14*rs*rs/2;
    var poolS=[3.14*rs*rs,2*3.14*rs,3.14*rs,As*4,As/2,As*3];
    var seenS={}; seenS[fmtF(As,2)]=1; var dsS=[];
    for(var s2=0;s2<poolS.length&&dsS.length<3;s2++){
      var kk=fmtF(poolS[s2],2);
      if(seenS[kk])continue; seenS[kk]=1;
      dsS.push({t:kk+" cm²", fb:s2===0?"That is the area of the full circle: a semicircle is half of it.":"Check the steps: find the full circle area with pi x r², then halve it."});
    }
    var qS=mcq("The diagram shows a semicircle (half of a circle) with radius "+rs+" cm. What is its area? Use 3.14 for pi.",
      {t:fmtF(As,2)+" cm²", fb:"Yes: half of 3.14 x "+rs+"² is "+fmtF(As,2)+" cm²."},
      dsS,
      "\\[ \\begin{aligned} A &= "+FR("3.14 \\times "+rs+"^2","2")+" \\\\ &= "+fmtF(As,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(As,2)+" cm²</b>.",
      {mode:"semi",shape:"semi", r:rs});
    qS.figure=circleSVG("r = "+rs+" cm","r");
    return qS;
  }
  if(modeA===0){
    var r=ri(3,20), A=3.14*r*r;
    var pool=[2*3.14*r,3.14*r,3.14*2*r*r,A+3.14*r];
    var seen={}; seen[fmtF(A,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var k=fmtF(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k+" cm²", fb:i===0?"That is the circumference: area uses pi times the radius squared.":"Check the formula: A = pi x r² with pi = 3.14."});
    }
    var q=mcq("What is the area of the circle in the diagram? Use 3.14 for pi.",
      {t:fmtF(A,2)+" cm²", fb:"Yes: A = 3.14 x "+r+"² = "+fmtF(A,2)+" cm²."},
      ds,
      "\\[ \\begin{aligned} A &= \\pi r^2 \\\\ &= 3.14 \\times "+r+"^2 \\\\ &= "+fmtF(A,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(A,2)+" cm²</b>.",
      {mode:"r",shape:"r", r:r});
    q.figure=circleSVG("r = "+r+" cm","r");
    return q;
  }
  var d=2*ri(3,20), r2=d/2, A2=3.14*r2*r2;
  var pool2=[2*3.14*r2,3.14*d*d,A2*2,3.14*r2];
  var seen2={}; seen2[fmtF(A2,2)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var k2=fmtF(pool2[j],2);
    if(seen2[k2])continue; seen2[k2]=1;
    ds2.push({t:k2+" cm²", fb:j===1?"That squares the diameter: halve the diameter to get the radius first.":"Check the steps: halve the diameter for the radius, then A = pi x r²."});
  }
  var q2=mcq("What is the area of the circle in the diagram? Use 3.14 for pi.",
    {t:fmtF(A2,2)+" cm²", fb:"Yes: radius is "+r2+" cm, and A = 3.14 x "+r2+"² = "+fmtF(A2,2)+" cm²."},
    ds2,
    "\\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r2+" \\\\ A &= \\pi r^2 = 3.14 \\times "+r2+"^2 \\\\ &= "+fmtF(A2,2)+" \\text{ cm}^2 \\end{aligned} \\] The answer is <b>"+fmtF(A2,2)+" cm²</b>.",
    {mode:"d",shape:"d", d:d});
  q2.figure=circleSVG("d = "+d+" cm","d");
  return q2;
}, ["Area of a circle is pi times the radius squared.", "Start by making sure you have the radius; halve the diameter if that is what is given."]);
E("u4-pk-area-diameter", 4, ["9.3"], 2, "gen", function(){
  var r=ri(3,14), d=2*r, area=Math.round(3.14*r*r*100)/100; var item=pick(["A circular rug","A round clock","A circular pizza pan","A round garden bed","A circular table"]);
  var q=numq(item+" has a diameter of "+d+" cm. Find its area, in square centimetres. Use 3.14 for pi. Show your work.", area, 0.1,
    "The radius is half the diameter, and the area uses the radius. \\[ \\begin{aligned} r &= "+d+" \\div 2 = "+r+" \\\\ A &= 3.14 \\times "+r+"^2 = "+fmt(area,2)+" \\end{aligned} \\] The answer is <b>"+fmt(area,2)+"</b>.",
    {r:r,d:d}); q.figure=circleSVG("d = "+d+" cm","d"); return q;
}, ["Halve the diameter to get the radius before using the area formula.", "Start by dividing the diameter by 2."]);
E("u4-pk-add-sub-decimals", 4, [], 1, "gen", function(){
  var ctxs=[
    {add:true, s:"Maya buys a notebook for $%A and a pen for $%B. How much does she spend in total?"},
    {add:true, s:"A trail has two parts: %A km and %B km. What is the total length of the trail?"},
    {add:true, s:"Three ribbons measure %A m, %B m and %C m. What is their total length?"},
    {add:false, s:"Jonah has $%A and spends $%B on lunch. How much money does he have left?"},
    {add:false, s:"A tank holds %A L of water. A family uses %B L. How much water is left?"},
    {add:false, s:"A board is %A m long. A piece %B m long is cut off. How long is the piece that remains?"}
  ];
  var c=pick(ctxs);
  var A=ri(120,4800)/100, B=ri(110,2900)/100;
  if(!c.add&&B>A){var tmp=A;A=B;B=tmp;}
  var parts=[A,B], ans=A+B;
  if(c.add&&c.s.indexOf("%C")>=0){var C=ri(105,1500)/100; parts.push(C); ans+=C;}
  if(!c.add)ans=A-B;
  var prompt=c.s.replace("%A",fmtF(A,2)).replace("%B",fmtF(B,2));
  if(parts.length===3)prompt=prompt.replace("%C",fmtF(parts[2],2));
  var pool=[ans+0.1,ans-0.1,ans+1,ans-1,ans+0.01,ans+10];
  var seen={}; seen[fmtF(ans,2)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var k=fmtF(pool[i],2);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:"$"+k.replace(/^\$/,""), fb:"Check the place values: line up the decimal points and add or subtract column by column."});
  }
  ds=ds.map(function(o){return {t:(c.s.indexOf("$")>=0?"$":"")+o.t.replace(/^\$/,""), fb:o.fb};});
  var corT=(c.s.indexOf("$")>=0?"$":"")+fmtF(ans,2);
  ds.forEach(function(o){if(o.t.indexOf("$")!==0&&corT.indexOf("$")===0)o.t="$"+o.t;});
  var steps=parts.map(function(x){return fmtF(x,2);}).join(c.add?" + ":"");
  var sol=c.add
    ? "\\[ \\begin{aligned} &"+parts.map(function(x){return fmtF(x,2);}).join(" + ")+" \\\\ &= "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+corT+"</b>."
    : "\\[ \\begin{aligned} "+fmtF(A,2)+" - "+fmtF(B,2)+" &= "+fmtF(ans,2)+" \\end{aligned} \\] The answer is <b>"+corT+"</b>.";
  return mcq(prompt,
    {t:corT, fb:"Yes: lining up the decimal points and working column by column gives this value."},
    ds, sol, {mode:c.add?"add":"sub",shape:(c.add?"add":"sub"), A:A, B:B});
}, ["Line up the decimal points before adding or subtracting.", "Start by rewriting the numbers with the decimal points in one column."]);
E("u4-pk-mult-decimals", 4, [], 1, "gen", function(){
  var mode=ri(0,1), ans, prompt, work;
  if(mode===0){
    var p=ri(125,1999)/100, q=ri(12,48);
    ans=p*q;
    prompt="Fabric costs $"+fmtF(p,2)+" per metre. How much do "+q+" metres cost?";
    work="\\[ \\begin{aligned} "+fmtF(p,2)+" \\times "+q+" &= "+fmt(ans,2)+" \\end{aligned} \\]";
  } else {
    var a=ri(115,999)/100, b=ri(12,35)/10;
    ans=a*b;
    prompt="A garden bed is "+fmt(a,2)+" m long and "+fmt(b,1)+" m wide. What is its area, in square metres?";
    work="\\[ \\begin{aligned} "+fmt(a,2)+" \\times "+fmt(b,1)+" &= "+fmt(ans,3)+" \\end{aligned} \\]";
  }
  var pool=[ans*10,ans/10,ans+a||ans+1,ans+(mode===0?p:a),ans- (mode===0?p:a)];
  var seen={}; seen[fmt(ans,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(mode===0?"$":"")+k, fb:"Check the decimal placement: count the total decimal places in the factors, or estimate the size first."});
  }
  var corT=(mode===0?"$":"")+fmt(ans,3);
  ds.forEach(function(o){if(mode===0&&o.t.indexOf("$")!==0)o.t="$"+o.t;});
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Yes: the multiplication and decimal placement are both right."},
    ds,
    work+" Multiply as with whole numbers, then place the decimal point using the total number of decimal places in the factors. The answer is <b>"+corT+"</b>.",
    {mode:mode});
}, ["Multiply as if the numbers were whole, then place the decimal point.", "Start by estimating the size of the product so a misplaced decimal stands out."]);
E("u5-pk-percent-convert", 5, ["3.4"], 1, "gen", function(){
  var p=ri(2,98);
  if(ri(0,1)===0){
    var s=u3simp(p,100);
    var pool=[[p,100],[100-p,100],[p,10],[p+100,100],[100,p]];
    var seen={}; seen[fmt(p/100,6)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      var cv=pool[i][0]/pool[i][1], key=fmt(cv,6);
      if(seen[key])continue; seen[key]=1;
      var ss=u3simp(pool[i][0],pool[i][1]);
      ds.push({t:"\\("+FR(ss[0],ss[1])+"\\)", fb:"That fraction has a different value: a percent is a part out of 100, then simplify."});
    }
    return mcq("Write "+p+"% as a fraction in lowest terms.",
      {t:"\\("+FR(s[0],s[1])+"\\)", fb:"Yes: "+p+"% = "+p+"/100, which simplifies to the fraction shown."},
      ds,
      "\\[ \\begin{aligned} "+p+"\\% &= "+FR(p,100)+" \\\\ &= "+FR(s[0],s[1])+" \\end{aligned} \\] The answer is <b>\\("+FR(s[0],s[1])+"\\)</b>.",
      {mode:"frac",shape:"frac", p:p});
  }
  var cor=p/100;
  var pool2=[p/10,p/1000,(100+p)/100,p,cor+0.1];
  var seen2={}; seen2[fmt(cor,6)]=1; var ds2=[];
  for(var j=0;j<pool2.length&&ds2.length<3;j++){
    var key2=fmt(pool2[j],6);
    if(seen2[key2])continue; seen2[key2]=1;
    ds2.push({t:fmt(pool2[j],3), fb:"That decimal shifts the percent by the wrong number of places: divide by 100."});
  }
  ds2=precPair(fmt(cor),ds2);
  return mcq("Write "+p+"% as a decimal.",
    {t:fmt(cor), fb:"Yes: dividing "+p+" by 100 moves the decimal point two places left."},
    ds2,
    "A percent is out of 100, so \\("+p+"\\% = "+p+" \\div 100 = "+fmt(cor)+"\\). The answer is <b>"+fmt(cor)+"</b>.",
    {mode:"dec",shape:"dec", p:p});
}, ["Percent means out of 100.", "Start by writing the percent over 100, then simplify or divide."]);
E("u5-pk-percent-of", 5, ["3.4"], 1, "gen", function(){
  if(ri(0,1)===0){
    var Ns=[40,50,60,80,90,120,150,200,240,250,300,400];
    var N=pick(Ns), p=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
    var ans=N*p/100;
    var ctxs=["What is "+p+"% of "+N+"?","A school has "+N+" students and "+p+"% of them take the bus. How many students take the bus?","A test is out of "+N+" marks. A student scores "+p+"%. How many marks is that?","Of "+N+" beads, "+p+"% are red. How many beads are red?"];
    var pool=[p,ans+N*0.05,ans-N*0.05,ans*2,100-p,ans+N*0.1,ans*3,ans/2,p+10];
    var seen={}; seen[fmt(ans,2)]=1; var ds=[];
    for(var i=0;i<pool.length&&ds.length<3;i++){
      if(!(pool[i]>0))continue;
      var k=fmt(pool[i],2);
      if(seen[k])continue; seen[k]=1;
      ds.push({t:k, fb:"Convert the percent to a decimal first ("+p+"% = "+fmt(p/100)+"), then multiply by "+N+"."});
    }
    ds=precPair(fmt(ans,2),ds);
    return mcq(pick(ctxs),
      {t:fmt(ans,2), fb:"Yes: "+p+"% = "+fmt(p/100)+", and "+fmt(p/100)+" of "+N+" is "+fmt(ans,2)+"."},
      ds,
      "\\[ \\begin{aligned} "+p+"\\% \\text{ of } "+N+" &= "+fmt(p/100)+" \\times "+N+" \\\\ &= "+fmt(ans,2)+" \\end{aligned} \\] The answer is <b>"+fmt(ans,2)+"</b>.",
      {mode:"of",shape:"of", N:N, p:p});
  }
  var Ns2=[40,50,60,80,100,120,150,200,240,300];
  var N2=pick(Ns2), k2=pick([5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95]);
  var part=N2*k2/100;
  var pool3=[k2+10,k2-10,100-k2,k2+25,k2+5,k2-5,k2+15,k2-15];
  var seen3={}; seen3[k2+"%"]=1; var ds3=[];
  for(var j=0;j<pool3.length&&ds3.length<3;j++){
    if(pool3[j]<=0||pool3[j]>100)continue;
    var kk=pool3[j]+"%";
    if(seen3[kk])continue; seen3[kk]=1;
    ds3.push({t:kk, fb:"Write the part over the whole as a fraction, then convert to a percent."});
  }
  return mcq(fmt(part,1)+" out of "+N2+" students passed a quiz. What percent passed?",
    {t:k2+"%", fb:"Yes: "+fmt(part,1)+"/"+N2+" = "+fmt(k2/100)+", which is "+k2+"%."},
    ds3,
    "\\[ \\begin{aligned} "+FR(Math.round(part*10),N2*10)+" &= "+fmt(k2/100)+" \\\\ &= "+k2+"\\% \\end{aligned} \\] The answer is <b>"+k2+"%</b>.",
    {mode:"find",shape:"find", N:N2, k:k2});
}, ["Percent of a number: convert the percent to a decimal and multiply.", "Start by writing the percent as a decimal (divide by 100)."]);
E("u5-pk-discount-total", 5, ["6.1"], 2, "gen", function(){
  var P=20*ri(3,12), p=pick([10,15,20,25,30,35,40,45]);
  var disc=P*p/100, ans=P-disc;
  var item=pick(["jacket","bicycle helmet","backpack"]);
  return numq("A "+item+" is priced at $"+P+". The store offers a discount of "+p+"%. How many dollars does a customer pay for the "+item+"? Show your work.", ans, 0,
    "Find the discount amount first, then subtract it from the price. \\[ \\begin{aligned} \\text{discount} &= "+p+"\\% \\text{ of } "+P+" = "+disc+" \\\\ \\text{amount paid} &= "+P+" - "+disc+" = "+ans+" \\end{aligned} \\] The answer is <b>$"+ans+"</b>.",
    {P:P,p:p});
}, ["Find the percent amount first; the amount paid is what remains after it is taken off.", "Start by calculating the discount in dollars."]);
E("u5-pk-simplify-fraction", 5, ["3.4"], 1, "gen", function(){
  var q=pick([3,4,5,6,7,8,9,10,11,12]);var p=ri(1,q-1);var cnt=0;
  while(u5gcd(p,q)!==1&&cnt<40){p=ri(1,q-1);cnt++;}
  if(u5gcd(p,q)!==1){p=1;}
  var k=ri(2,6);var N=p*k,D=q*k;
  var ctx=pick(["pure","length","mass","time"]);
  var prompt;
  if(ctx==="length")prompt="A strip is "+"\\("+FR(N,D)+"\\)"+" of a metre long. Write this length as a fraction in lowest terms.";
  else if(ctx==="mass")prompt="A bag has a mass of "+"\\("+FR(N,D)+"\\)"+" of a kilogram. Write this mass as a fraction in lowest terms.";
  else if(ctx==="time")prompt="A task takes "+"\\("+FR(N,D)+"\\)"+" of an hour. Write this time as a fraction in lowest terms.";
  else prompt="Write "+"\\("+FR(N,D)+"\\)"+" in lowest terms.";
  var sol="The greatest common factor of "+N+" and "+D+" is "+k+". Divide the numerator and the denominator by "+k+".\\[ \\begin{aligned} "+FR(N,D)+" &= "+FR(N/k,D/k)+" \\end{aligned} \\] The answer is <b>"+u5M(p,q)+"</b>.";
  return mcq(prompt,{t:u5M(p,q),fb:"Yes: dividing "+N+" and "+D+" each by their common factor "+k+" gives lowest terms."},
    u5fopts([p,q],[{p:[p,D],fb:"That divides only the numerator by "+k+". The denominator must be divided by the same factor."},{p:[N,q],fb:"That divides only the denominator by "+k+". The numerator must be divided by the same factor."},{p:[N-k,D-k],fb:"That subtracts "+k+" from the top and bottom. Simplifying means dividing by a common factor, not subtracting."}]),
    sol,{mode:"simplify",p:p,q:q,k:k});
}, ["Look for the largest number that divides both the numerator and the denominator.", "Start by listing factors of the numerator and the denominator and finding the one they share."]);
E("u5-pk-simplify-solution", 5, [], 1, "gen", function(){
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
E("u5-pk-frac-to-decimal", 5, ["3.4"], 1, "gen", function(){
  var dens=[2,4,5,8,10,20,25,40,50];
  var d=pick(dens), w=ri(0,2), n=ri(1,d-1);
  var v=(w*d+n)/d;
  var pool=[v+0.1,v-0.1,v+0.02,v-0.02,v+1,v+0.5];
  var seen={}; seen[fmt(v,4)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(pool[i]<=0)continue;
    var key=fmt(pool[i],4);
    if(seen[key])continue; seen[key]=1;
    ds.push({t:fmt(pool[i],3), fb:"That decimal has a different value: divide the numerator by the denominator to check."});
  }
  ds=precPair(fmt(v,3),ds);
  var num=w*d+n;
  return mcq("Write \\("+FR(num,d)+"\\) as a decimal.",
    {t:fmt(v,3), fb:"Yes: "+num+" divided by "+d+" gives this decimal."},
    ds,
    "\\[ \\begin{aligned} "+FR(num,d)+" &= "+num+" \\div "+d+" \\\\ &= "+fmt(v,3)+" \\end{aligned} \\] The answer is <b>"+fmt(v,3)+"</b>.",
    {num:num, d:d});
}, ["A fraction is a division: numerator divided by denominator.", "Start by dividing the top number by the bottom number."]);
E("u5-pk-div-decimals", 5, ["6.29"], 1, "gen", function(){
  var ctxs=[
    {s:"A rope %D m long is cut into %V equal pieces. How long is each piece, in metres?"},
    {s:"A group pays $%D for a van rental, split equally among %V friends. How much does each friend pay?"},
    {s:"A jug holds %D L of juice, poured equally into %V bottles. How many litres are in each bottle?"}
  ];
  var useDecDiv=ri(0,1)===0;
  var dv=useDecDiv?ri(3,9)/10:ri(3,9);
  var q=ri(125,2400)/100;
  var dvd=q*dv;
  var c=pick(ctxs);
  var prompt=c.s.replace("%D",fmt(dvd,3)).replace("%V",fmt(dv,1));
  var money=c.s.indexOf("$")>=0;
  var pool=[q*10,q/10,q+dv,q- dv];
  var seen={}; seen[fmt(q,3)]=1; var ds=[];
  for(var i=0;i<pool.length&&ds.length<3;i++){
    if(!(pool[i]>0))continue;
    var k=fmt(pool[i],3);
    if(seen[k])continue; seen[k]=1;
    ds.push({t:(money?"$":"")+k, fb:"Check by multiplying your answer by the divisor: it should return the starting amount."});
  }
  var corT=(money?"$":"")+fmt(q,3);
  ds.forEach(function(o){if(money&&o.t.indexOf("$")!==0)o.t="$"+o.t;});
  ds=precPair(corT,ds);
  return mcq(prompt,
    {t:corT, fb:"Yes: "+fmt(q,3)+" times "+fmt(dv,1)+" gives back "+fmt(dvd,3)+"."},
    ds,
    "\\[ \\begin{aligned} "+fmt(dvd,3)+" \\div "+fmt(dv,1)+" &= "+fmt(q,3)+" \\end{aligned} \\] Check: \\("+fmt(q,3)+" \\times "+fmt(dv,1)+" = "+fmt(dvd,3)+"\\). The answer is <b>"+corT+"</b>.",
    {dv:dv, q:q});
}, ["Division undoes multiplication: answer times divisor should give the starting amount.", "Start by estimating: how many groups of the divisor fit into the starting amount?"]);
E("u6-pk-inspection-trial", 6, ["8.1"], 1, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["times","plus","trial"]);
  var a,x,b,sol,prompt,errs;
  if(mode==="times"){
    a=ri(2,9);x=ri(2,12);b=a*x;
    prompt="Solve \\("+a+v+" = "+b+"\\) by inspection.";
    sol="Inspection means finding the value that makes the equation true: "+a+" times what equals "+b+"?\\[ \\begin{aligned} "+a+v+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b-a,fb:"That subtracts "+a+" from "+b+". In "+a+v+", the variable is multiplied by "+a+", so divide instead."},{v:x+1,fb:"Check it: "+a+" times "+(x+1)+" is "+(a*(x+1))+", not "+b+"."},{v:b+a,fb:"That adds "+a+" to "+b+", which makes the value far too large."}];
    return mcq(prompt,{t:String(x),fb:"Yes: "+a+" times "+x+" equals "+b+", so the equation is true."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }else if(mode==="plus"){
    a=ri(2,15);x=ri(2,15);b=x+a;
    prompt="Solve \\("+v+" + "+a+" = "+b+"\\) by inspection.";
    sol="Find the value that makes the equation true: what plus "+a+" equals "+b+"?\\[ \\begin{aligned} "+v+" + "+a+" &= "+b+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
    errs=[{v:b+a,fb:"That adds "+a+" to "+b+". The value added to "+a+" must be smaller than "+b+" here."},{v:x+1,fb:"Check it: "+(x+1)+" + "+a+" is "+(x+1+a)+", not "+b+"."},{v:a,fb:"That is the number added to the variable, not the value of the variable."}];
    return mcq(prompt,{t:String(x),fb:"Yes: "+x+" + "+a+" equals "+b+", so the equation is true."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a});
  }
  a=ri(2,6);x=ri(3,9);b=ri(1,10);var c=a*x+b;
  var t1=x-1,t2=x+1;
  prompt="A student solves \\("+a+v+" + "+b+" = "+c+"\\) by systematic trial. Trial \\("+v+" = "+t1+"\\) gives a left side of "+(a*t1+b)+". Trial \\("+v+" = "+t2+"\\) gives a left side of "+(a*t2+b)+". What is the solution?";
  sol="The left side must equal "+c+". The trial "+t1+" gives "+(a*t1+b)+", which is too small, and the trial "+t2+" gives "+(a*t2+b)+", which is too large, so the solution lies between them.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+"("+x+") + "+b+" &= "+(a*x+b)+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>.";
  errs=[{v:t1,fb:"That trial gives a left side of "+(a*t1+b)+", not "+c+", so it is too small."},{v:t2,fb:"That trial gives a left side of "+(a*t2+b)+", not "+c+", so it is too large."},{v:x+2,fb:"The trials bracket the answer between "+t1+" and "+t2+", so it cannot be as large as "+(x+2)+"."}];
  return mcq(prompt,{t:String(x),fb:"Yes: substituting "+x+" makes the left side equal "+c+"."},u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
}, ["Inspection means finding the value that makes the equation true, and trial means testing values in order.", "Start by asking what value, placed in the equation, makes the two sides equal."]);
E("u6-pk-solve-two-step", 6, ["8.2"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);var a=ri(2,9),x=ri(2,12),b=ri(2,15),c=a*x+b;
  var ctx=pick(["pure","gym","books"]);
  var prompt;
  if(ctx==="gym")prompt="A gym charges a joining fee of $"+b+" plus $"+a+" per class. A member pays $"+c+" in total. The number of classes, \\("+v+"\\), satisfies \\("+a+v+" + "+b+" = "+c+"\\). How many classes did the member take?";
  else if(ctx==="books")prompt="A book club charges $"+b+" for shipping plus $"+a+" per book. A member pays $"+c+" in total. The number of books, \\("+v+"\\), satisfies \\("+a+v+" + "+b+" = "+c+"\\). How many books did the member order?";
  else prompt="Solve \\("+a+v+" + "+b+" = "+c+"\\).";
  var sol="Undo the addition first, then undo the multiplication, doing the same to both sides each time.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c-b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Check: "+a+"("+x+") + "+b+" = "+c+".";
  return mcq(prompt,{t:String(x),fb:"Yes: subtracting "+b+" leaves "+a+v+" = "+(c-b)+", and dividing by "+a+" gives "+x+"."},
    u6iopts(x,[{v:c-b,fb:"That subtracts "+b+" but stops before dividing by "+a+". One more step is needed."},{v:x+a,fb:"Check it in the equation: "+a+"("+ (x+a) +") + "+b+" is more than "+c+"."},{v:Math.floor((c+b)/a),fb:"That adds "+b+" instead of subtracting it before dividing."}]),
    sol,{mode:"ax-plus-b",a:a,b:b});
}, ["Undo the operations in reverse order: the added number first, then the multiplier.", "Start by subtracting the added number from both sides."]);
E("u6-pk-solve-other-forms", 6, ["8.2"], 2, "gen", function(){
  var v=pick(["x","n","m","y","t"]);
  var mode=pick(["minus","divide"]);
  var prompt,sol,corr,errs;
  if(mode==="minus"){
    var a=ri(2,9),x=ri(3,12),b=ri(2,a*x-2),c=a*x-b;
    prompt="Solve \\("+a+v+" - "+b+" = "+c+"\\).";
    sol="Undo the subtraction first, then undo the multiplication, doing the same to both sides each time.\\[ \\begin{aligned} "+a+v+" - "+b+" &= "+c+" \\\\ "+a+v+" &= "+(c+b)+" \\\\ "+v+" &= "+x+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+x+"\\)</b>. Check: "+a+"("+x+") - "+b+" = "+c+".";
    corr={t:String(x),fb:"Yes: adding "+b+" leaves "+a+v+" = "+(c+b)+", and dividing by "+a+" gives "+x+"." };
    errs=[{v:c+b,fb:"That adds "+b+" but stops before dividing by "+a+". One more step is needed."},{v:Math.max(1,Math.floor((c-b)/a)),fb:"That subtracts "+b+" instead of adding it back before dividing."},{v:x+2,fb:"Check it in the equation: "+a+"("+(x+2)+") - "+b+" is more than "+c+"." }];
    return mcq(prompt,corr,u6iopts(x,errs),sol,{mode:mode,shape:(mode),a:a,b:b});
  }
  var a2=ri(2,9),x2=ri(2,12),b2=x2;
  prompt="Solve \\(\\frac{"+v+"}{"+a2+"} = "+b2+"\\).";
  sol="The variable is divided by "+a2+", so undo the division by multiplying both sides by "+a2+".\\[ \\begin{aligned} \\frac{"+v+"}{"+a2+"} &= "+b2+" \\\\ "+v+" &= "+b2+" \\times "+a2+" \\\\ "+v+" &= "+(a2*b2)+" \\end{aligned} \\] The answer is <b>\\("+v+" = "+(a2*b2)+"\\)</b>. Check: "+(a2*b2)+" divided by "+a2+" is "+b2+".";
  corr={t:String(a2*b2),fb:"Yes: multiplying both sides by "+a2+" gives "+v+" = "+b2+" times "+a2+" = "+(a2*b2)+"." };
  errs=[{v:b2+a2,fb:"That adds the divisor. The variable is divided by "+a2+", so multiply to undo it."},{v:b2,fb:"That is the result after division, not the value of the variable itself."},{v:Math.max(1,b2-a2),fb:"That subtracts the divisor. The variable is divided by "+a2+", so multiply to undo it."}];
  return mcq(prompt,corr,u6iopts(a2*b2,errs),sol,{mode:mode,shape:(mode),a:a2});
}, ["Look at the form of the equation and undo each operation with its inverse, on both sides.", "Start by undoing the addition or subtraction, or by undoing the division if the variable is divided."]);
E("u6-pk-verify-two-step", 6, ["8.3"], 2, "gen", function(){
  var v=pick(["x","n","m"]);var a=ri(2,6),b=ri(1,10),x=ri(2,10),c=a*x+b;
  var isSol=pick([true,false]);var cand=isSol?x:x+pick([1,2]);
  var lhs=a*cand+b;
  var corrStmt=cand+" substituted: "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", and "+lhs+" = "+c+", so "+cand+" is a solution." : ", and "+lhs+" is not "+c+", so "+cand+" is not a solution.");
  var wrongArith=(a*cand-b);
  var distr=[
    {t:cand+" substituted: "+a+"("+cand+") + "+b+" = "+wrongArith+(isSol?", and that equals "+c+", so "+cand+" is a solution." : ", and that equals "+c+" as well, so "+cand+" is a solution."),fb:"That arithmetic subtracts "+b+" instead of adding it. Redo the substitution carefully."},
    {t:cand+" substituted: "+a+"("+cand+") + "+b+" = "+lhs+(isSol?", so "+cand+" is not a solution." : ", and "+lhs+" = "+c+" exactly, so "+cand+" is a solution."),fb:"The substitution value "+lhs+" is right, but the conclusion is backwards: compare "+lhs+" with the right side "+c+"."},
    {t:cand+" substituted: ("+a+" + "+b+")("+cand+") = "+((a+b)*cand)+(isSol?", so "+cand+" is a solution." : ", so "+cand+" is not a solution, by that check."),fb:"That adds the coefficient and the constant before multiplying. Multiply "+a+" by "+cand+" first, then add "+b+"."}
  ];
  var prompt="Which statement correctly verifies whether \\("+v+" = "+cand+"\\) is a solution of \\("+a+v+" + "+b+" = "+c+"\\)?";
  var sol="Substitute "+cand+" for "+v+" and compare the two sides.\\[ \\begin{aligned} "+a+v+" + "+b+" &= "+a+"("+cand+") + "+b+" \\\\ &= "+lhs+" \\end{aligned} \\] The right side is "+c+", so <b>"+cand+" is "+(isSol?"":"not ")+"a solution</b>.";
  return mcq(prompt,{t:corrStmt,fb:"Yes: the substitution is computed correctly and the conclusion matches the comparison with "+c+"."},distr,sol,{mode:"verify-two-step",cand:cand});
}, ["Verification means substituting the value and comparing the two sides of the equation.", "Start by replacing the variable with the given value and working out the left side."]);
E("u6-pk-table-missing", 6, ["7.2"], 1, "gen", function(){
  var a=ri(2,6), b=ri(1,9), miss=pick([2,3,4]);
  var ys=[1,2,3,4].map(function(x){return a*x+b;});
  var shown=ys.map(function(y,i){return (i+1)===miss?"?":y;}).join(", ");
  var val=a*miss+b;
  var cand=[a*miss, val+a, (a+1)*miss+b, val+2*a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g2=1; while(ds.length<3){ var z2=val+g2*3; if(!seen[z2]){seen[z2]=1;ds.push(z2);} g2++; }
  var fbFor=function(z){ if(z===a*miss)return "That forgets the constant term of the relation."; if(z===a*(miss+1)+b)return "That is the value for the next x, one row too far."; return "That breaks the pattern of adding "+a+" each row."; };
  return mcq("For the relation \\(y = "+u1Expr(a,b,"x")+"\\), a table of values shows \\(x = 1, 2, 3, 4\\) with \\(y = "+shown+"\\). What is the missing value?",
    {t:String(val), fb:"Correct: substitute x = "+miss+" into the relation."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "Substitute \\(x = "+miss+"\\): \\[ \\begin{aligned} y &= "+a+" \\times "+miss+" + "+b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a:a,b:b,miss:miss});
}, ["Use the relation, or follow the step pattern down the table.", "Start by substituting the missing row's x value into the relation."]);
E("u6-pk-graph-relation", 6, ["7.1"], 2, "gen", function(){
  var a=0,b=0,g=0; while(g++<200){ a=ri(1,4); b=ri(1,8); if(a!==b)break; }
  var xmax=pick([3,4,5]);
  var pts=[]; for(var gx=0;gx<=xmax;gx++)pts.push([gx,a*gx+b]);
  var yMax=a*xmax+b+1;
  var corr="y = "+u1Expr(a,b,"x");
  var cand=["y = "+u1Expr(b,a,"x"), "y = "+u1Expr(a,b+1,"x"), "y = "+u1Expr(a+1,b,"x")];
  var q=mcq("The graph shows discrete points plotted from a table of values for a linear relation. Which relation matches the points?",
    {t:corr, fb:"Correct: the points start at "+b+" when x is 0 and rise by "+a+" each step."},
    [{t:cand[0], fb:"That starts at "+a+" when x is 0; the graph starts at "+b+"."},
     {t:cand[1], fb:"That starts one unit too high; the first point is at height "+b+"."},
     {t:cand[2], fb:"That rises by "+(a+1)+" each step; the graph rises by "+a+"."}],
    "Read two features from the graph: at \\(x = 0\\) the height is \\("+b+"\\), the constant term, and each step right raises the height by \\("+a+"\\), the coefficient. The relation is \\("+corr+"\\). The answer is <b>"+corr+"</b>.",
    {a:a,b:b,xmax:xmax});
  q.figure=u1Plot(pts,xmax,yMax,"x","y");
  return q;
}, ["Read the starting height and the step size from the points.", "Start with the point at x = 0; its height is the constant term."]);
E("u6-pk-read-point", 6, ["7.4"],1,"gen",function(){
  var x=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);var y=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);var guard=0;
  while(Math.abs(x)===Math.abs(y)&&guard<20){y=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);guard++;}
  if(Math.abs(x)===Math.abs(y))y=x>0?x-1:x+1;
  var correct=u8pair(x,y);
  var cands=[u8pair(y,x),u8pair(-x,y),u8pair(x,-y)];
  var ds=cands.map(function(t,i){return {t:t,fb:i===0?"The first number is the x-coordinate (horizontal), the second is the y-coordinate (vertical). That pair swaps them.":(i===1?"Check the sign of the x-coordinate: the point is on the other side of the y-axis.":"Check the sign of the y-coordinate: the point is on the other side of the x-axis.")};});
  var q=mcq("Point P is plotted on the Cartesian plane. What are the coordinates of point P?",
    {t:correct,fb:"Yes: from the origin, move "+x+" horizontally and "+y+" vertically to reach P."},ds,
    "From the origin, point P sits "+Math.abs(x)+" units "+(x>0?"right":"left")+" and "+Math.abs(y)+" units "+(y>0?"up":"down")+". The coordinates are <b>"+correct+"</b>.",{mode:"read"});
  q.figure=u8gridSVG([{x:x,y:y,label:"P"}],null,null);
  return q;
},["Coordinates are written (x, y): horizontal movement first, then vertical.","Start at the origin and count across, then up or down."]);
E("u6-pk-evaluate-expression", 6, ["7.2"], 1, "gen", function(){
  var a=ri(2,8), b=ri(2,12), x=ri(2,9), sub=pick([true,false]);
  if(sub&&a*x<=b){ b=a*x-1; if(b<1)b=1; }
  var val=sub?a*x-b:a*x+b, v=pick(["x","n","t"]);
  var shown="\\("+u1Expr(a,sub?-b:b,v)+"\\)";
  var cand=[sub?a*x+b:a*x-b, a*x, a+x+(sub?-b:b), val+ a];
  var seen={},ds=[]; cand.forEach(function(z){ if(z!==val&&!seen[z]&&ds.length<3){seen[z]=1;ds.push(z);} });
  var g=1; while(ds.length<3){ var z=val+g*2; if(z!==val&&!seen[z]){seen[z]=1;ds.push(z);} g++; }
  var fbFor=function(z){ if(z===a*x)return "That multiplies but forgets the constant term."; if(z===(sub?a*x+b:a*x-b))return "That uses the wrong operation on the constant term."; return "That does not follow substituting "+x+" and then following the order of operations."; };
  return mcq("Evaluate "+shown+" when \\("+v+" = "+x+"\\).",
    {t:String(val), fb:"Correct: "+a+" times "+x+" is "+(a*x)+", then "+(sub?"subtract ":"add ")+b+"."},
    ds.map(function(z){return {t:String(z), fb:fbFor(z)};}),
    "\\[ \\begin{aligned} "+u1Expr(a,sub?-b:b,v)+" &= "+a+" \\times "+x+(sub?" - ":" + ")+b+" \\\\ &= "+val+" \\end{aligned} \\] The answer is <b>"+val+"</b>.",
    {a:a,b:b,x:x,sub:sub});
}, ["Substitute first, then follow the order of operations.", "Start by replacing the variable with the given value everywhere it appears."]);
E("u7-pk-graph-quantities", 7, ["11.1"], 1, "gen", function(){
  var g=u4graphData(), idx=ri(0,3), cat=g.cats[idx];
  var T=pick([100,200,300,400]), qty=cat.pct*T/100;
  var ds=g.cats.filter(function(c,i){return i!==idx;}).map(function(c){
    return {t:String(c.pct*T/100), fb:"That is the count for "+c.name+": use the percent for "+cat.name+"."};
  });
  var q=mcq("The circle graph shows the "+g.topic+" of "+T+" students. How many students chose "+cat.name+"?",
    {t:String(qty), fb:"Yes: "+cat.pct+"% of "+T+" is "+qty+"."},
    ds,
    "\\[ \\begin{aligned} \\text{students} &= "+FR(cat.pct,"100")+" \\times "+T+" \\\\ &= "+qty+" \\end{aligned} \\] The answer is <b>"+qty+"</b>.",
    {topic:g.topic, idx:idx, T:T});
  q.figure=pieChartSVG(g.cats,false);
  return q;
}, ["Turn the sector's percent into a count by multiplying it by the total surveyed.", "Start by reading the percent for the category from the legend."]);
E("u7-pk-range-basic", 7, [],1,"gen",function(){
  var ctx=pick(["daily high temperatures in degrees","heights of plants in centimetres","race times in seconds","numbers of pets per household","goals scored each week"]);
  var lo=ri(2,10),hi=lo+ri(4,14);var vals=[lo,hi];var n=ri(4,6);for(var i=0;i<n;i++)vals.push(ri(lo,hi));vals=shuffle(vals);
  var r=hi-lo;
  var cand=u7numOpts(r,[hi,lo,r+2,Math.max(r-2,0),hi+lo]);
  var ds=cand.map(function(v){return {t:String(v),fb:v===hi?"That is the largest value alone. The range subtracts the smallest value from the largest.":"The range is largest minus smallest: "+hi+" minus "+lo+"."};});
  return mcq("A set of "+ctx+" is: "+vals.join(", ")+". What is the range?",{t:String(r),fb:"Yes: "+hi+" minus "+lo+" equals "+r+"."},ds,
    "The largest value is "+hi+" and the smallest is "+lo+". \\[ \\begin{aligned} \\text{range} &= "+hi+" - "+lo+" \\\\ &= "+r+" \\end{aligned} \\] The range is <b>"+r+"</b>.",{mode:"range"});
},["The range measures spread: largest value minus smallest value.","Start by finding the largest and smallest values in the set."]);
E("u7-pk-outlier-find", 7, [],1,"gen",function(){
  var base=ri(10,30);var cluster=[];for(var i=0;i<5;i++)cluster.push(base+ri(-3,4));
  var high=Math.random()<0.5;var out=high?base+ri(25,45):Math.max(base-ri(18,26),1);
  var vals=shuffle(cluster.concat([out]));
  var others=cluster.slice().sort(function(a,b){return a-b;});
  var cand=[others[4],others[0],Math.round(u7median(vals))];
  var seen={};seen[String(out)]=1;var ds=[];
  cand.forEach(function(v){if(!seen[String(v)]){seen[String(v)]=1;ds.push({t:String(v),fb:"That value sits inside the main cluster. An outlier lies far away from the rest of the data."});}});
  var k=1;while(ds.length<3){var v=out+k*7;k++;if(seen[String(v)])continue;seen[String(v)]=1;ds.push({t:String(v),fb:"That value is not even in the data set. Check each listed value against the cluster."});}
  return mcq("Data set: "+vals.join(", ")+". Which value is an outlier?",
    {t:String(out),fb:"Yes: "+out+" lies far from the cluster of values near "+base+"."},ds,
    "Most values cluster near "+base+", between "+Math.min.apply(null,cluster)+" and "+Math.max.apply(null,cluster)+". The value "+out+" lies far outside that cluster. The outlier is <b>"+out+"</b>.",{mode:"find"});
},["An outlier is a value far removed from the main cluster of data.","Start by picturing the values on a number line and looking for a gap."]);
E("u7-pk-two-event-pct", 7, ["12.1"],1,"gen",function(){
  var fam=pick(["coinspin","coinspin","coindie","twocoin","spindie","twospin","dicesum"]);
  var fav,total,desc;
  var opener=pick(["At a games table","In a class activity","During a board game","At the school fair","In a probability lesson"]);
  if(fam==="coinspin"){var s1=pick([3,4,5,6,8]);var k=ri(1,s1);var face=pick(["heads","tails"]);fav=1;total=2*s1;desc="a coin is tossed and a "+s1+"-section spinner is spun, and the outcome is "+face+" and section "+k;}
  else if(fam==="coindie"){var tg=pick([["heads and an even number",3],["tails and an odd number",3],["heads and a number greater than 4",2],["tails and a number less than 3",2],["heads and a 5",1],["tails and a 2",1]]);fav=tg[1];total=12;desc="a coin is tossed and a die is rolled, and the outcome is "+tg[0];}
  else if(fam==="twocoin"){var tg2=pick([["two heads",1],["two tails",1],["exactly one head",2],["at least one head",3]]);fav=tg2[1];total=4;desc="two coins are tossed, and the outcome is "+tg2[0];}
  else if(fam==="spindie"){var s2=pick([3,4,5,6]);var k2=ri(1,s2);var j=ri(1,6);fav=1;total=6*s2;desc="a "+s2+"-section spinner is spun and a die is rolled, and the outcome is section "+k2+" and a "+j;}
  else if(fam==="twospin"){var s3=pick([3,4,5]);var k3=ri(1,s3);fav=1;total=s3*s3;desc="a "+s3+"-section spinner is spun twice, and the outcome is section "+k3+" both times";}
  else {var t=ri(2,8);fav=t<=7?t-1:13-t;total=36;desc="two dice are rolled, and the outcome is a total of "+t;}
  var pct=fav/total*100;
  return numq(opener+", "+desc+". What is the theoretical probability of this outcome, as a percent?",
    Math.round(pct*100)/100,0.02,
    "The combined sample space has "+total+" equally likely outcomes, and "+fav+" of them match. \\[ \\begin{aligned} P &= "+FR(fav,total)+" \\\\ &= "+fmt(pct)+"\\% \\end{aligned} \\] The probability is <b>"+fmt(pct)+"%</b>.",
    {mode:"pct",total:total,fav:fav});
},["List the combined sample space size first: multiply the outcomes of each event.","Start by counting all combined outcomes, then the matching ones."]);
E("u7-pk-sample-space", 7, ["12.1"],1,"gen",function(){
  var mode=pick(["table","table","count","favcount"]);
  if(mode==="table"){
    var d=pick([3,4,5,6]);var useSpin=Math.random()<0.4;
    var colHead=useSpin?["A","B","C"]:["H","T"];var ncols=colHead.length;
    var rows=[];for(var r=1;r<=d;r++){var row=[String(r)];for(var c=0;c<ncols;c++)row.push(colHead[c]+r);rows.push(row);}
    var total=d*ncols;var ask=pick(["total","dienum","single"]);
    if(ask==="total"){
      var dsT=u7numOpts(total,[total+ncols,total-d,d+ncols]).map(function(v){return {t:String(v),fb:"Multiply the outcomes of one event by the outcomes of the other, or count every cell in the table."};});
      var qT=mcq("The table shows all outcomes when a "+(useSpin?"three-section spinner is spun":"coin is tossed")+" and a "+d+"-sided die is rolled. How many outcomes are in the sample space?",
        {t:String(total),fb:"Yes: "+d+" die results times "+ncols+" results from the other event gives "+total+"."},dsT,
        "Multiply the outcomes of each event: \\("+d+" \\times "+ncols+" = "+total+"\\). The sample space has <b>"+total+"</b> outcomes.",{mode:"table",shape:"table"});
      qT.figure=u7tableSVG("Die",colHead,rows);return qT;
    }
    if(ask==="dienum"){var target=ri(1,d);
      /* Option A fix (Nov 2026): this ask is worded for the coin, so force the coin table here regardless of the spinner draw; the spinner table stays in play for the total ask only. */
      var chead=["H","T"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
      var dsD=u7numOpts(cnc,[cnc+1,ctot,d]).map(function(v){return {t:String(v),fb:"Find the row for that die number and count its cells, one for each result of the other event."};});
      var qD=mcq("The table shows all outcomes when a coin is tossed and a "+d+"-sided die is rolled. How many outcomes have die number "+target+"?",
        {t:String(cnc),fb:"Yes: die number "+target+" appears once with heads and once with tails."},dsD,
        "The row for die number "+target+" holds one cell for heads and one for tails. The answer is <b>"+cnc+"</b> outcomes.",{mode:"table",shape:"table"});
      qD.figure=u7tableSVG("Die",chead,crows);return qD;
    }
    var k=ri(1,d);var face=pick(["H","T"]);
    /* Option A fix (Nov 2026): as in the dienum branch above, force the coin table for this coin-worded ask. */
    var chead=["H","T"],cnc=2,ctot=d*2,crows=[];for(var cr=1;cr<=d;cr++){var crow=[String(cr)];for(var cc=0;cc<cnc;cc++)crow.push(chead[cc]+cr);crows.push(crow);}
    var dsS=u7numOpts(1,[2,d,ctot]).map(function(v){return {t:String(v),fb:"A single exact combination appears exactly once in a complete outcome table."};});
    var qS=mcq("The table shows all outcomes when a coin is tossed and a "+d+"-sided die is rolled. How many outcomes are exactly "+face+k+" (coin result "+face+", die number "+k+")?",
      {t:"1",fb:"Yes: that exact combination fills exactly one cell of the table."},dsS,
      "Each cell of the table is one exact combination, and "+face+k+" fills one cell. The answer is <b>1</b>.",{mode:"table",shape:"table"});
    qS.figure=u7tableSVG("Die",chead,crows);return qS;
  }
  var devA=[["coin",2],["three-section spinner",3],["four-section spinner",4],["five-section spinner",5],["six-sided die",6],["eight-sided die",8]];
  var devB=[["coin",2],["four-sided die",4],["six-section spinner",6],["eight-sided die",8],["three-section spinner",3],["four-sided die",4]];
  var A=pick(devA),B=pick(devB);var guard=0;while(A[1]*B[1]>36&&guard<20){B=pick(devB);guard++;}
  if(A[1]*B[1]>36){B=["four-sided die",4];}
  var tot=A[1]*B[1];
  if(mode==="favcount"){
    var dsF=u7numOpts(A[1],[B[1],tot,A[1]+B[1]]).map(function(v){return {t:String(v),fb:"Fix the named result for the second event; the first event can still show any of its outcomes."};});
    return mcq("A "+A[0]+" is used together with a "+B[0]+". In the combined sample space, how many outcomes show one specified result on the "+B[0]+" (with any result on the "+A[0]+")?",
      {t:String(A[1]),fb:"Yes: the second event is fixed, and the "+A[0]+" can show any of its "+A[1]+" outcomes."},dsF,
      "With the second event fixed at one result, the first event still has "+A[1]+" possible results. The answer is <b>"+A[1]+"</b> outcomes.",{mode:"favcount",shape:"favcount"});
  }
  var ds3=u7numOpts(tot,[A[1]+B[1],tot+4,Math.max(tot-2,2),tot*2]).map(function(v){return {t:String(v),fb:"For independent events, multiply the number of outcomes of each event."};});
  return mcq("A "+A[0]+" is used together with a "+B[0]+". How many outcomes are in the combined sample space?",
    {t:String(tot),fb:"Yes: "+A[1]+" outcomes times "+B[1]+" outcomes gives "+tot+"."},ds3,
    "The events are independent, so multiply: \\("+A[1]+" \\times "+B[1]+" = "+tot+"\\). The sample space has <b>"+tot+"</b> outcomes.",{mode:"count",shape:"count"});
},["For two independent events, multiply the outcome counts to size the sample space.","Start by counting the outcomes of each event on its own."]);
E("u7-pk-exp-vs-theor", 7, ["12.1"],1,"gen",function(){
  var _vk=function(a){var p=String(a).split("/");if(p.length!==2)return String(a);var n=+p[0],d=+p[1];if(!d||isNaN(n)||isNaN(d))return String(a);if(n===0)return "0";var g=1;for(var i=2;i<=Math.min(Math.abs(n),d);i++){if(n%i===0&&d%i===0)g=i;}return (n/g)+"/"+(d/g);};
  var trials=pick([20,40,50,100]);var theo=pick([["rolling a 6 on a die",1,6],["flipping heads",1,2],["landing on one section of a four-section spinner",1,4],["drawing a red marble from 3 red and 2 blue",3,5]]);
  var expected=theo[1]/theo[2]*trials;var obs=Math.max(1,Math.round(expected+ri(-4,4)));var guard=0;while(obs===expected&&guard<10){obs=Math.max(1,Math.round(expected+ri(-4,4)));guard++;}
  var expP=obs/trials;var mode=pick(["expfrac","compare"]);
  if(mode==="compare"){
    var larger=expP>theo[1]/theo[2]?"Experimental probability is larger":"Theoretical probability is larger";
    var other=larger.indexOf("Experimental")===0?"Theoretical probability is larger":"Experimental probability is larger";
    return mcq("In "+trials+" trials of "+theo[0]+", the outcome occurred "+obs+" times. Which statement compares the probabilities correctly?",
      {t:larger,fb:"Yes: the experimental value is "+u7fracStr(obs,trials)+" and the theoretical value is "+u7fracStr(theo[1],theo[2])+", and comparing them gives this result."},
      [{t:other,fb:"Compare the two values directly: experimental is "+obs+"/"+trials+", theoretical is "+theo[1]+"/"+theo[2]+"."},{t:"The two probabilities are exactly equal",fb:"The counts do not match the theoretical share exactly, so the probabilities differ."},{t:"The two cannot be compared directly",fb:"Both are fractions between 0 and 1, so they can be compared directly."}],
      "Experimental probability: \\("+FR(obs,trials)+"\\). Theoretical probability: \\("+FR(theo[1],theo[2])+"\\). Comparing the two, <b>"+larger.toLowerCase()+"</b>.",{mode:"compare",shape:"compare"});
  }
  var cs=u7fracStr(obs,trials);
  var seen={};seen[_vk(cs)]=1;var ds=[];
  [u7fracStr(theo[1],theo[2]),obs+"/"+trials,u7fracStr(trials-obs,trials)].forEach(function(a){if(!seen[_vk(a)]&&ds.length<3){seen[_vk(a)]=1;ds.push({t:"\\("+a+"\\)",fb:"Experimental probability uses the observed count over the number of trials, then simplifies."});}});
  var e=2;while(ds.length<3){var a2=u7fracStr(e,trials);if(!seen[_vk(a2)]){seen[_vk(a2)]=1;ds.push({t:"\\("+a2+"\\)",fb:"Experimental probability uses the observed count over the number of trials, then simplifies."});}e++;}
  return mcq("In "+trials+" trials of "+theo[0]+", the outcome occurred "+obs+" times. What is the experimental probability of the outcome?",
    {t:"\\("+cs+"\\)",fb:"Yes: "+obs+" successes out of "+trials+" trials simplifies to "+cs+"."},ds,
    "Experimental probability is successes over trials. \\(P = "+FR(obs,trials)+" = "+cs+"\\). The experimental probability is <b>\\("+cs+"\\)</b>.",{mode:"expfrac",shape:"expfrac"});
},["Experimental probability comes from results: successes divided by trials.","Start by writing the observed count over the total number of trials."]);
E("u7-pk-expected-pct", 7, ["12.4"], 2, "gen", function(){
  var p=pick([10,15,20,25,30,40,50,60,75,80]), N=pick([120,160,200,240,300,400]);
  var ans=N*p/100;
  return numq("A spinner lands on red "+p+"% of the time in the long run. The spinner is spun "+N+" times. How many red results should be expected? Show your work.", ans, 0,
    "Change the percent to a fraction of the trials, then apply it to the number of spins. \\[ \\begin{aligned} \\text{expected reds} &= "+p+"\\% \\text{ of } "+N+" \\\\ &= "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {p:p,N:N});
}, ["An expected count applies the long-run percent to the actual number of trials.", "Start by finding what one percent of the trials is, or by writing the percent as a decimal."]);
E("u8-pk-translate", 8, ["10.7"],1,"gen",function(){
  var x=ri(-6,4),y=ri(-6,4);var dx=pick([-4,-3,-2,-1,1,2,3,4]);var dy=pick([-4,-3,-2,-1,1,2,3,4]);
  var nx=x+dx,ny=y+dy;var askX=Math.random()<0.5;
  var ans=askX?nx:ny;
  var q=numq("Point P "+u8pair(x,y)+" is translated "+u8moveText(dx,dy)+". What is the "+(askX?"x":"y")+"-coordinate of the image point?",
    ans,0,
    "Apply the translation to each coordinate. \\[ \\begin{aligned} \\text{image} &= ("+x+" + ("+dx+"), "+y+" + ("+dy+")) \\\\ &= "+u8pair(nx,ny)+" \\end{aligned} \\] The "+(askX?"x":"y")+"-coordinate is <b>"+ans+"</b>.",{mode:askX?"tx":"ty"}); q.figure=figWideGrid([{x:x,y:y,label:"P"}],null,null); return q;
},["A translation adds to the x-coordinate for left or right moves and to the y-coordinate for up or down moves.","Start by working out how the asked coordinate changes."]);
E("u8-pk-reflect-point", 8, ["10.7"],1,"gen",function(){
  var x=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);var y=pick([-5,-4,-3,-2,-1,1,2,3,4,5]);
  var overX=Math.random()<0.5;var axis=overX?"x-axis":"y-axis";
  var img=overX?[x,-y]:[-x,y];var other=overX?[-x,y]:[x,-y];
  var correct=u8pair(img[0],img[1]);
  var raw=[u8pair(x,y),u8pair(other[0],other[1]),u8pair(-x,-y)];
  var ds=raw.map(function(t,i){return {t:t,fb:i===0?"That is the original point; a reflection moves it across the axis.":(i===1?"That is a reflection across the other axis; check which axis the question names.":"That flips both coordinates, which is a half-turn, not a single-axis reflection.")};});
  var q=mcq("Point P "+u8pair(x,y)+" is reflected across the "+axis+". What are the coordinates of the image?",
    {t:correct,fb:"Yes: reflection across the "+axis+" flips the sign of the "+(overX?"y":"x")+"-coordinate only."},ds,
    "Reflecting across the "+axis+" changes the sign of the "+(overX?"y":"x")+"-coordinate and leaves the other alone: "+u8pair(x,y)+" becomes <b>"+correct+"</b>.",{mode:overX?"rx":"ry",shape:(overX?"rx":"ry")});
  q.figure=u8gridSVG([{x:x,y:y,label:"P"}],null,null);
  return q;
},["Reflection across the x-axis flips the y sign; across the y-axis flips the x sign.","Start by deciding which coordinate changes sign for the named axis."]);
E("u8-pk-transform-describe", 8, ["10.7"],1,"gen",function(){
  var type=pick(["translate","reflectX","reflectY"]);
  var px=pick([-4,-3,-2,-1,1,2,3,4]);var py=pick([-4,-3,-2,-1,1,2,3,4]);
  var qx=px+pick([-3,-2,2,3]);var qy=py+pick([-3,-2,2,3]);if(qx>5||qx<-5)qx=px-2;if(qy>5||qy<-5)qy=py-2;
  var P=[px,py],Q=[qx,qy],P2,Q2,correct;
  function transText(dx,dy){return "Translation: "+u8moveText(dx,dy);}
  var opts=[];
  if(type==="translate"){var dx=pick([-3,-2,-1,1,2,3]);var dy=pick([-3,-2,-1,1,2,3]);if(Math.abs(dx)===Math.abs(dy))dy=dy>0?dy+1:dy-1;
    P2=[px+dx,py+dy];Q2=[qx+dx,qy+dy];correct=transText(dx,dy);
    opts=[{t:transText(dy,dx),fb:"That swaps the horizontal and vertical changes; check the change in x first."},{t:"Reflection across the x-axis",fb:"A reflection would flip the sign of the y-coordinates; here both points shift by the same amounts instead."},{t:"Reflection across the y-axis",fb:"A reflection would flip the sign of the x-coordinates; here both points shift by the same amounts instead."}];
  } else if(type==="reflectX"){P2=[px,-py];Q2=[qx,-qy];correct="Reflection across the x-axis";
    opts=[{t:"Reflection across the y-axis",fb:"That would flip the x signs; here the y signs flipped and the x values stayed."},{t:transText(P2[0]-px,P2[1]-py),fb:"That translation fits point P alone, but it does not carry Q to its image; check both vertices."},{t:transText(Q2[0]-qx,Q2[1]-qy),fb:"That translation fits point Q alone, but it does not carry P to its image; check both vertices."}];
    if(opts[1].t===opts[2].t)opts[2]={t:transText(1,P2[1]-py),fb:"Check both vertices: a single translation must move every vertex by the same change."};
  } else {P2=[-px,py];Q2=[-qx,qy];correct="Reflection across the y-axis";
    opts=[{t:"Reflection across the x-axis",fb:"That would flip the y signs; here the x signs flipped and the y values stayed."},{t:transText(P2[0]-px,P2[1]-py),fb:"That translation fits point P alone, but it does not carry Q to its image; check both vertices."},{t:transText(Q2[0]-qx,Q2[1]-qy),fb:"That translation fits point Q alone, but it does not carry P to its image; check both vertices."}];
    if(opts[1].t===opts[2].t)opts[2]={t:transText(P2[0]-px,1),fb:"Check both vertices: a single translation must move every vertex by the same change."};
  }
  var seen={};seen[correct]=1;var ds=[];
  opts.forEach(function(o){if(!seen[o.t]){seen[o.t]=1;ds.push(o);}});
  var filler=type==="translate"?"Reflection across the origin":"Translation: "+u8moveText(1,1);
  while(ds.length<3){if(!seen[filler]){seen[filler]=1;ds.push({t:filler,fb:"Test the description on both vertices; it must carry each one to its image."});}else filler="Translation: "+u8moveText(2,1);}
  var q=mcq("A two-vertex design has vertices P "+u8pair(P[0],P[1])+" and Q "+u8pair(Q[0],Q[1])+". After a transformation, the images are P' "+u8pair(P2[0],P2[1])+" and Q' "+u8pair(Q2[0],Q2[1])+". Which transformation describes the change?",
    {t:correct,fb:"Yes: applying it to both P and Q gives exactly the image vertices."},ds,
    "Test each vertex. P "+u8pair(P[0],P[1])+" goes to "+u8pair(P2[0],P2[1])+" and Q "+u8pair(Q[0],Q[1])+" goes to "+u8pair(Q2[0],Q2[1])+", which matches: <b>"+correct+"</b>.",{mode:type}); q.figure=figWideGrid([{x:P[0],y:P[1],label:"P"},{x:Q[0],y:Q[1],label:"Q"},{x:P2[0],y:P2[1],label:"P'"},{x:Q2[0],y:Q2[1],label:"Q'"}],[[P,Q],[P2,Q2]],null); return q;
},["Test a description on every vertex, not just one: a transformation must fit them all.","Start by comparing the first vertex with its image, then confirm with the second."]);
E("u8-pk-rotate", 8, ["10.7"], 2, "gen", function(){
  var x=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]), y=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  var cw=Math.random()<0.5;
  var step1=cw?[y,-x]:[-y,x], step2=[-x,-y];
  var askX=Math.random()<0.5, ans=askX?step2[0]:step2[1];
  var dirTxt=cw?"clockwise":"counterclockwise";
  var q=numq("Point P "+u8pair(x,y)+" is rotated 90 degrees "+dirTxt+" about the origin, and the image is then rotated another 90 degrees "+dirTxt+" about the origin. What is the "+(askX?"x":"y")+"-coordinate of the final image? Show your work.", ans, 0,
    "Apply the quarter-turn rule twice, updating the point after each turn. \\[ \\begin{aligned} \\text{start} &= "+u8pair(x,y)+" \\\\ \\text{after one turn} &= "+u8pair(step1[0],step1[1])+" \\\\ \\text{after two turns} &= "+u8pair(step2[0],step2[1])+" \\end{aligned} \\] The "+(askX?"x":"y")+"-coordinate is <b>"+ans+"</b>.",
    {x:x,y:y}); q.figure=figWideGrid([{x:x,y:y,label:"P"}],null,null); return q;
}, ["Apply the rotation one quarter turn at a time, updating the coordinates after each turn.", "Start by applying the first 90 degree turn to the original point."]);
E("u8-pk-angle-chain", 8, ["10.4"], 2, "gen", function(){
  var B=0,C=0,D=0,third=0,g=0;
  while(g++<200){ B=ri(35,120); C=180-B; D=ri(15,60); third=180-C-D; if(third>=10) break; }
  var q=numq("Angle P sits on a straight line with an angle of "+B+" degrees, so angle P and the "+B+" degree angle are supplementary. Angle P is one angle of a triangle whose second angle is "+D+" degrees. Find the third angle of the triangle, in degrees. Show your work.", third, 0,
    "Find angle P from the straight line first, then use the triangle angle sum. \\[ \\begin{aligned} P &= 180 - "+B+" = "+C+" \\\\ \\text{third angle} &= 180 - "+C+" - "+D+" = "+third+" \\end{aligned} \\] The answer is <b>"+third+"</b>.",
    {B:B,D:D}); q.figure=triAngSVG(C,D,third,{L:["","",""],ang:["P",D+"°","?"],nora:true}); return q;
}, ["Two angle facts are chained here: use the straight-line fact first, then feed its result into the triangle.", "Start by finding the supplementary angle on the straight line."]);
E("u8-pk-protractor-read", 8, ["10.4"], 1, "gen", function(){
  var A=pick([20,40,50,70,80,100,110,130,140,160]);
  var cx=170, cy=165, R=125;
  function pt(r,deg){ var t=deg*Math.PI/180; return [cx+r*Math.cos(t), cy-r*Math.sin(t)]; }
  var fig='<svg viewBox="0 0 340 190" width="340" height="190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Angle shown on a protractor scale">';
  for(var dgr=0; dgr<=180; dgr+=10){ var big=(dgr%30===0); var p1=pt(R-((big)?14:8),dgr), p2=pt(R,dgr);
    fig+='<line x1="'+fmt(p1[0],1)+'" y1="'+fmt(p1[1],1)+'" x2="'+fmt(p2[0],1)+'" y2="'+fmt(p2[1],1)+'" stroke="'+FIG_INK+'" stroke-width="'+(big?1.8:1)+'"/>';
    if(big){ var pl=pt(R-30,dgr); fig+=_txt(pl[0],pl[1]+4,String(dgr),11,false,"middle"); } }
  var arc=[]; for(var a2=0;a2<=180;a2+=5){ var pa=pt(R,a2); arc.push(fmt(pa[0],1)+","+fmt(pa[1],1)); }
  fig+='<polyline points="'+arc.join(" ")+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.8"/>';
  var pb=pt(R+8,0), pr=pt(R+8,A);
  fig+='<line x1="'+cx+'" y1="'+cy+'" x2="'+fmt(pb[0],1)+'" y2="'+fmt(pb[1],1)+'" stroke="'+FIG_INK+'" stroke-width="2.4"/>';
  fig+='<line x1="'+cx+'" y1="'+cy+'" x2="'+fmt(pr[0],1)+'" y2="'+fmt(pr[1],1)+'" stroke="'+FIG_INK+'" stroke-width="2.4"/>';
  fig+='<circle cx="'+cx+'" cy="'+cy+'" r="3.5" fill="'+FIG_INK+'"/>';
  fig+='</svg>';
  var wrong=180-A;
  var ds=[{t:String(wrong), fb:"That reads the scale that starts at 0 on the left. The baseline ray points right, so read the scale that starts at 0 on the right."},
          {t:String(A-10), fb:"That is one numbered mark too few: the ray crosses the scale at a numbered tick, not between ticks."},
          {t:String(A+10), fb:"That is one numbered mark too many: check exactly which tick the ray crosses."}];
  var q=mcq("The diagram shows an angle placed on a protractor, with one ray along the baseline to the right. What is the measure of the angle, in degrees?",
    {t:String(A), fb:"Yes: starting from the 0 on the right, the second ray crosses the scale at "+A+"."},
    ds,
    "Place the centre of the protractor on the vertex and line the baseline ray up with 0. Reading from that 0, the second ray crosses the scale at "+A+". The angle measures <b>"+A+" degrees</b>.",
    {A:A});
  q.figure=fig;
  return q;
}, ["Find the 0 that the baseline ray points to, and read the scale that starts there.", "Start by checking whether the angle is acute or obtuse, then read the matching scale."]);
E("u8-pk-triangle-third-angle", 8, ["10.4"], 1, "gen", function(){
  var a=ri(25,80), b=ri(25,80), g=0;
  while(a+b>150&&g++<200){ a=ri(25,80); b=ri(25,80); }
  var c=180-a-b;
  return numq("Two angles of a triangle measure "+a+" degrees and "+b+" degrees. What is the measure of the third angle, in degrees? Show your work.", c, 0,
    "The interior angles of every triangle add to 180 degrees: cutting the corners off a paper triangle and joining them at a point forms a straight angle. \\[ \\begin{aligned} \\text{third angle} &= 180 - "+a+" - "+b+" \\\\ &= "+c+" \\end{aligned} \\] The answer is <b>"+c+" degrees</b>.",
    {a:a,b:b});
}, ["The three interior angles of a triangle always add to the same total.", "Start by adding the two given angles, then subtract from the triangle total."]);
E("u8-pk-quadrilateral-angle", 8, ["10.4"], 2, "gen", function(){
  var a=ri(50,130), b=ri(50,130), c=ri(50,130), g=0;
  while((a+b+c>320||360-(a+b+c)<30)&&g++<300){ a=ri(50,130); b=ri(50,130); c=ri(50,130); }
  var fourth=360-(a+b+c);
  return numq("Three angles of a quadrilateral measure "+a+" degrees, "+b+" degrees and "+c+" degrees. What is the measure of the fourth angle, in degrees? Show your work.", fourth, 0,
    "The interior angles of every quadrilateral add to 360 degrees: joining the four corners at a point forms a full circle. \\[ \\begin{aligned} \\text{fourth angle} &= 360 - "+a+" - "+b+" - "+c+" \\\\ &= "+fourth+" \\end{aligned} \\] The answer is <b>"+fourth+" degrees</b>.",
    {a:a,b:b,c:c});
}, ["The four interior angles of a quadrilateral always add to the same total.", "Start by adding the three given angles, then subtract from the quadrilateral total."]);

var PK8_FOR_C1=["3.19","3.20","5.1","5.2","5.3"];
var PK8_FOR_C2=["9.1","9.2","9.12","9.13","9.14"];
var PK8_FOR_C3=["6.17","6.18","6.19","6.20","6.21","6.22","6.23","6.24","6.25","6.26","6.27"];
var PK8_FOR_C3OOO=["6.27"];
var PK8_FOR_C4=["6.4","6.5","6.6","6.7","6.8","6.9","6.10","6.11","6.12","6.13","6.14","6.15","6.16"];
var PK8_FOR_C5=["10.1","10.11","10.2","10.12","10.3","9.3","9.4","9.5","9.6","9.7","9.8","9.9","9.10","9.11"];
var PK8_FOR_C6=["9.3","9.4","9.5","9.6","9.7","9.8","9.9","9.10","9.11"];
var PK8_FOR_C7=["3.6","3.7","3.13","3.14","3.15","3.16","3.17","3.18","6.1","6.2","6.3"];
var PK8_FOR_C8=["3.8","3.9","3.10","3.11","6.28","6.29"];
var PK8_FOR_C9=["8.1","8.2","8.3","8.4","8.5","8.6","8.7"];
var PK8_FOR_C10=["7.1","7.2","7.3","7.4"];
var PK8_FOR_C10SUB=["7.1","7.2","7.3","7.4","8.5"];
var PK8_FOR_C11=["11.1","11.2","11.3","11.4","11.5","11.6"];
var PK8_FOR_C12=["12.1","12.2","12.3","12.4"];
var PK8_FOR_C13=["10.15","10.9","10.10","10.16","10.17","10.18","10.4","10.5","10.6","10.7","10.8","10.13","10.14"];
var PKT8={
  "u1-pk-divisible-by":{src:"Math 7 indicator 5.1",group:"factors-multiples",for:PK8_FOR_C1},
  "u1-pk-divisibility-why":{src:"Math 7 indicator 5.1",group:"factors-multiples",for:PK8_FOR_C1},
  "u1-pk-factor-list":{src:"Math 7 indicator 5.4",group:"factors-multiples",for:PK8_FOR_C1},
  "u1-pk-factors-count":{src:"Math 7 indicator 5.4",group:"factors-multiples",for:PK8_FOR_C1},
  "u1-pk-carroll-cell":{src:"Math 7 indicators 5.1 and 5.2",group:"factors-multiples",for:PK8_FOR_C1},
  "u1-pk-square-area":{src:"Mathematics 6 outcomes MA6.9.6 and MA6.9.7 (authored for this tranche; no banked source exists)",group:"area",for:PK8_FOR_C2},
  "u2-pk-add-basic":{src:"Math 7 indicator 6.25",group:"integer-operations",for:PK8_FOR_C3},
  "u2-pk-sub-basic":{src:"Math 7 indicator 6.27",group:"integer-operations",for:PK8_FOR_C3},
  "u2-pk-add-context":{src:"Math 7 indicators 6.25 and 6.29",group:"integer-operations",for:PK8_FOR_C3},
  "u2-pk-mixed-chain":{src:"Math 7 indicators 6.25, 6.27 and 6.29",group:"integer-operations",for:PK8_FOR_C3},
  "u2-pk-missing-start":{src:"Math 7 indicators 6.25 and 6.29",group:"integer-operations",for:PK8_FOR_C3},
  "u2-pk-order-ops-dec":{src:"Math 7 indicator 6.10",group:"integer-operations",for:PK8_FOR_C3OOO},
  "u3-pk-add-unlike":{src:"Math 7 indicators 6.16 and 6.17",group:"fraction-operations",for:PK8_FOR_C4},
  "u3-pk-sub-unlike":{src:"Math 7 indicators 6.16 and 6.19",group:"fraction-operations",for:PK8_FOR_C4},
  "u3-pk-add-mixed":{src:"Math 7 indicators 6.20 and 6.21",group:"fraction-operations",for:PK8_FOR_C4},
  "u3-pk-sub-mixed":{src:"Math 7 indicators 6.20 and 6.21",group:"fraction-operations",for:PK8_FOR_C4},
  "u3-pk-simplify-fraction":{src:"Math 7 indicator 6.15",group:"equivalent-fractions",for:PK8_FOR_C4},
  "u3-pk-common-denominator":{src:"Math 7 indicator 6.16",group:"equivalent-fractions",for:PK8_FOR_C4},
  "u3-pk-problem-add":{src:"Math 7 indicators 6.17 and 6.23",group:"fraction-operations",for:PK8_FOR_C4},
  "u4-pk-area-triangle":{src:"Math 7 indicators 9.3 and 9.5",group:"area",for:PK8_FOR_C5},
  "u4-pk-area-parallelogram":{src:"Math 7 indicators 9.2 and 9.3",group:"area",for:PK8_FOR_C5},
  "u4-pk-area-mix":{src:"Math 7 indicator 9.3",group:"area",for:PK8_FOR_C5},
  "u4-pk-area-circle":{src:"Math 7 indicators 9.3 and 9.9",group:"area",for:PK8_FOR_C5},
  "u4-pk-area-diameter":{src:"Math 7 indicators 9.9 and 9.11",group:"area",for:PK8_FOR_C5},
  "u4-pk-add-sub-decimals":{src:"Math 7 indicators 6.5 and 6.6",group:"decimal-operations",for:PK8_FOR_C6},
  "u4-pk-mult-decimals":{src:"Math 7 indicator 6.7",group:"decimal-operations",for:PK8_FOR_C6},
  "u5-pk-percent-convert":{src:"Math 7 indicator 3.7",group:"percent-of-amount",for:PK8_FOR_C7},
  "u5-pk-percent-of":{src:"Math 7 indicators 3.7 and 6.11",group:"percent-of-amount",for:PK8_FOR_C7},
  "u5-pk-discount-total":{src:"Math 7 indicators 6.11 and 6.12",group:"percent-of-amount",for:PK8_FOR_C7},
  "u5-pk-simplify-fraction":{src:"Math 7 indicator 6.15",group:"equivalent-fractions",for:PK8_FOR_C7},
  "u5-pk-simplify-solution":{src:"Math 7 indicators 6.15 and 6.22",group:"equivalent-fractions",for:PK8_FOR_C7},
  "u5-pk-frac-to-decimal":{src:"Math 7 indicator 3.11",group:"rate",for:PK8_FOR_C8},
  "u5-pk-div-decimals":{src:"Math 7 indicator 6.8",group:"rate",for:PK8_FOR_C8},
  "u6-pk-inspection-trial":{src:"Math 7 indicator 8.14",group:"linear-equations",for:PK8_FOR_C9},
  "u6-pk-solve-two-step":{src:"Math 7 indicator 8.14",group:"linear-equations",for:PK8_FOR_C9},
  "u6-pk-solve-other-forms":{src:"Math 7 indicator 8.14",group:"linear-equations",for:PK8_FOR_C9},
  "u6-pk-verify-two-step":{src:"Math 7 indicators 8.16 and 8.17",group:"linear-equations",for:PK8_FOR_C9},
  "u6-pk-table-missing":{src:"Math 7 indicator 7.9",group:"tables-and-graphs",for:PK8_FOR_C10},
  "u6-pk-graph-relation":{src:"Math 7 indicators 7.5 and 7.10",group:"tables-and-graphs",for:PK8_FOR_C10},
  "u6-pk-read-point":{src:"Math 7 indicator 10.7",group:"tables-and-graphs",for:PK8_FOR_C10},
  "u6-pk-evaluate-expression":{src:"Math 7 indicator 7.8",group:"substitution",for:PK8_FOR_C10SUB},
  "u7-pk-graph-quantities":{src:"Math 7 indicators 11.4 and 11.5",group:"graphing-data",for:PK8_FOR_C11},
  "u7-pk-range-basic":{src:"Math 7 indicator 11.7",group:"centre-measures",for:PK8_FOR_C11},
  "u7-pk-outlier-find":{src:"Math 7 indicator 11.10",group:"centre-measures",for:PK8_FOR_C11},
  "u7-pk-two-event-pct":{src:"Math 7 indicators 12.4, 12.5 and 12.7",group:"probability-forms",for:PK8_FOR_C12},
  "u7-pk-sample-space":{src:"Math 7 indicators 12.3 and 12.4",group:"probability-forms",for:PK8_FOR_C12},
  "u7-pk-exp-vs-theor":{src:"Math 7 indicator 12.6",group:"probability-forms",for:PK8_FOR_C12},
  "u7-pk-expected-pct":{src:"Math 7 indicators 12.6 and 12.7",group:"expected-count",for:PK8_FOR_C12},
  "u8-pk-translate":{src:"Math 7 indicator 10.20",group:"transformations",for:PK8_FOR_C13},
  "u8-pk-reflect-point":{src:"Math 7 indicators 10.12 and 10.20",group:"transformations",for:PK8_FOR_C13},
  "u8-pk-transform-describe":{src:"Math 7 indicator 10.11",group:"transformations",for:PK8_FOR_C13},
  "u8-pk-rotate":{src:"Math 7 indicators 10.12 and 10.20",group:"transformations",for:PK8_FOR_C13},
  "u8-pk-angle-chain":{src:"Math 7 indicator 10.1",group:"triangle-angles",for:PK8_FOR_C13},
  "u8-pk-protractor-read":{src:"Mathematics 6 outcome MA6.9.13 (authored for this tranche; no banked source exists)",group:"instrument-reading",for:PK8_FOR_C13},
  "u8-pk-triangle-third-angle":{src:"Mathematics 6 outcome MA6.9.15 (authored for this tranche; no banked source exists)",group:"triangle-angles",for:PK8_FOR_C13},
  "u8-pk-quadrilateral-angle":{src:"Mathematics 6 outcome MA6.9.16 (authored for this tranche; no banked source exists)",group:"polygon-angles",for:PK8_FOR_C13},
  "u8-irregular-angle-num":{src:"Math 7 indicator 9.13",group:"polygon-angles",for:PK8_FOR_C13},
  "u7-missing-mean-value-gap":{src:"Math 7 indicators 11.6 and 11.9",group:"centre-measures",for:PK8_FOR_C11},
  "u7-mean-difference-gap":{src:"Math 7 indicators 11.6 and 11.9",group:"centre-measures",for:PK8_FOR_C11},
  "u7-combined-mean-gap":{src:"Math 7 indicators 11.6 and 11.9",group:"centre-measures",for:PK8_FOR_C11}
};
BANK.forEach(function(e){var t=PKT8[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=t.for.slice();e.pkGroup=t.group;}});


/* =====================================================================
   BAND 3 PIECE 1: THE FLUENCY STRAND, MATHEMATICS 8 ADAPTATION
   (November 16, 2026)
   =====================================================================
   Thirty-four entries, appended after the Band 1 table above and
   flagged by the PKT8S table at the end of this section, plus the
   six Decision 7 completion entries at the end of this file,
   flagged by the PKT8D7 table there. Twenty-seven of the
   thirty-four are verbatim copies of Mathematics 7 generators
   (only the entry id, unit, host indicator tag and tranche
   metadata differ); seven are authored for this adaptation. Provenance is recorded three ways, as
   the specification requires: the pkSrc on each entry, this comment
   block, and the build report's source-to-host table.

   LADDER COPIES FROM THE MATHEMATICS 7 FLUENCY CORE (Section 3.2 of
   the Band 3 specification), three per group at reduced depth, the
   full-depth versions living in the Mathematics 7 app. Housed Unit 2
   (pkFor 6.17 to 6.27), except number line ordering, housed Unit 1
   (pkFor 3.19, 3.20, 5.1 to 5.3, 6.30 to 6.33). The core entries are
   grounded in the elementary guides; each copy's pkSrc keeps that
   grounding. Selection within each core group spans the group's
   grounding codes:
     multiplication-facts: fact-recall (MA5.5.19), fact-skip
       (MA5.5.16), fact-halving (MA5.5.17).
     multiplication-fluency: mult-2by1 (MA4.5.12), mult-2by2
       (MA5.5.4), mult-zeros (MA5.5.18).
     division-fluency: div-exact (MA5.5.8), div-remainder (MA5.5.9),
       div-2digit (MA5.5.x).
     addition-subtraction: add-regroup (MA4.4.4), sub-regroup
       (MA4.4.5), add-three (MA4.4.6).
     order-of-operations: ooo-basic, ooo-brackets, ooo-chain
       (MA6.5.9, MA6.5.10).
     below-zero: below-temp (MA6.1.4), below-line (MA6.1.2),
       below-compare (MA6.1.4).
     ordering-numbers: order-place (MA4.1.1), order-line (MA4.1.2),
       order-below (MA6.1.2).

   SQUARING AND SQUARE NUMBERS (squares, Unit 1, 4 entries): authored
   at the Mathematics 7 pitch, as Section 4 directs: multiply a whole
   number by itself, recognize square numbers to 15 x 15, the skill
   cluster 8-C1 names first. No elementary outcome on file names
   squaring; the entries assess it as a product of two equal factors,
   inside the evidenced multiplication.

   EQUIVALENT FRACTIONS (equivalent-fractions, Unit 3, 3 entries):
   authored for this adaptation under Jason's Decision 6 (November
   16, 2026), to the Band 3 specification's Section 8 design for
   cluster 7-C6: produce and recognize equivalent fractions by
   multiplying or dividing numerator and denominator by the same
   whole number, including finding an equivalent fraction with a
   given denominator. Grounding: MA5.3.1, MA5.3.2, MA5.3.9, MA5.3.10.
   The entries live in this bank only; the Mathematics 7 bank is
   untouched. When Piece 3 builds cluster 7-C6 in Mathematics 7,
   these entries stand as the authored source of record for the
   design, and Piece 3's report reconciles the direction of the copy.

   EQUATION FLUENCY (equation-solving and verify-solution, Unit 6,
   6 entries): verbatim copies of Mathematics 7 bank generators under
   8.12 to 8.17 (whole number equation forms, solving, and verifying
   by substitution), pkFor 8.1 to 8.7.

   FOUR GROUPS COMPLETED UNDER DECISION 7: four groups named in
   Section 4 of the specification (factors-multiples,
   integer-operations, fraction-operations, percent-of-amount) were
   held when this section first shipped, because their named sources
   are Mathematics 7 generators the Band 1 tranche above already
   borrowed into the same groups, and the specification did not
   settle whether those entries count toward the strand pools.
   Jason's Decision 7 (November 16, 2026) rules that they do count.
   On that count, factors-multiples (5 Band 1 entries against a
   specified pool of 4) and integer-operations (6 against 6) already
   stand at the specified depth and gain no entries; the completion
   block at the end of this file tops up fraction-operations by 3
   copies (5 Band 1 entries against a specified 8) and authors the
   percent-of-amount shortfall of 3 entries (3 Band 1 entries
   against a specified 6). No generator already in this bank is
   duplicated under a second ID; that is the standing rule
   Decision 7 sets. See the build report.

   Ported helpers: pk7uniq, pk7fill and pk7line are ported verbatim
   from banks/math-7/bank-pk.js, as the ladder copies call them and
   neither the shell nor this bank defines them. pk8eqf is new in
   this section: it renders a fraction unreduced, which the
   equivalent-fraction items need (u5M reduces before rendering). */

function pk7uniq(ans, list) {
  var out = [], seen = {};
  seen[String(ans)] = 1;
  list.forEach(function (v) { var k = String(v); if (!seen[k]) { seen[k] = 1; out.push(v); } });
  return out;
}

/* Pad a numeric distractor list to at least three distinct values
   with plain offsets, for the draws where an entry's error-based
   candidates collapse onto each other (small facts especially). */

function pk7fill(ans, ds) {
  var out = ds.slice(), offs = [7, -7, 13, -13, 3, -3, 21, -21];
  for (var i = 0; i < offs.length && out.length < 3; i++) {
    var v = ans + offs[i];
    if (v !== ans && out.indexOf(v) < 0) out.push(v);
  }
  return out;
}

/* Number line figure drawn from the item's own values: integer
   ticks from lo to hi, a marker at each value in marks, and the
   tick at missing labelled "?" instead of its value (missing null
   for none). */


/* Stepped number line: ticks at the given values, equally spaced;
   the tick at index missingIdx is labelled "?" (or -1 for none);
   a marker sits over the tick at index markIdx (or -1 for none). */
function pk7lineSteps(values, markIdx, missingIdx) {
  var W = 340, H = 76, x0 = 34, x1 = 306, y = 34, n = values.length;
  function X(i) { return x0 + i / (n - 1) * (x1 - x0); }
  var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Number line">';
  out += '<line x1="' + (x0 - 8) + '" y1="' + y + '" x2="' + (x1 + 8) + '" y2="' + y + '" stroke="' + FIG_INK + '" stroke-width="2"/>';
  for (var i = 0; i < n; i++) {
    out += '<line x1="' + X(i) + '" y1="' + (y - 6) + '" x2="' + X(i) + '" y2="' + (y + 6) + '" stroke="' + FIG_INK + '" stroke-width="1.6"/>';
    out += _txt(X(i), y + 24, (i === missingIdx ? "?" : String(values[i])), 12, false);
    if (i === markIdx) {
      out += '<circle cx="' + X(i) + '" cy="' + y + '" r="5" fill="' + FIG_ACC + '" stroke="' + FIG_INK + '" stroke-width="1.4"/>';
      out += '<polygon points="' + (X(i) - 4.5) + ',' + (y - 16) + ' ' + (X(i) + 4.5) + ',' + (y - 16) + ' ' + X(i) + ',' + (y - 8) + '" fill="' + FIG_ACC + '"/>';
    }
  }
  return out + '</svg>';
}

/* ================= Multiplication facts (multiplication-facts) =================
   Grounding: MA5.5.19 (recall of multiplication facts to 9 x 9 and
   related division facts), MA5.5.16 (mental strategies for the same
   facts), MA5.5.17 (the doubling and halving strategy), MA4.5.19
   beneath (recall to 7 x 7). Supports host indicators 5.1 to 5.4. */

E("u2-pkf-fact-recall", 2, ["6.18"], 1, "gen", function () {
  var a = ri(3, 9), b = ri(3, 9), ans = a * b;
  var ds = pk7fill(ans, pk7uniq(ans, [(a - 1) * b, (a + 1) * b, a * (b - 1), a * (b + 1), ans - a, ans + b])).slice(0, 3);
  return mcq("What is \\(" + a + " \\times " + b + "\\)?",
    { t: String(ans), fb: "Correct: \\(" + a + " \\times " + b + " = " + ans + "\\)." },
    ds.map(function (d) { return { t: String(d), fb: "That is the product of a nearby fact. Say the fact for \\(" + a + " \\times " + b + "\\) itself." }; }),
    "The multiplication facts to \\(9 \\times 9\\) are recalled directly: \\(" + a + " \\times " + b + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Say the fact out loud before you look at the choices.","If the fact will not come, count up by one factor: groups of the other."]);

E("u2-pkf-fact-skip", 2, ["6.18"], 1, "gen", function () {
  var n = ri(3, 9), ans = 5 * n;
  var ds = pk7uniq(ans, [4 * n + (n - 1), 4 * n + (n + 1), 6 * n, 4 * n + 1]).slice(0, 3);
  return mcq("Counting by " + n + "s: \\(" + n + ", " + (2 * n) + ", " + (3 * n) + ", " + (4 * n) + ", \\ldots\\) What number comes next?",
    { t: String(ans), fb: "Correct: add one more " + n + " to " + (4 * n) + "." },
    ds.map(function (d) { return { t: String(d), fb: "Each step adds exactly " + n + "." }; }),
    "Skip counting by " + n + "s adds " + n + " each time: \\(" + (4 * n) + " + " + n + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { n: n });
}, ["What is added at each step of the count?","Say the count out loud and keep going one more step."]);

E("u2-pkf-fact-halving", 2, ["6.18"], 1, "gen", function () {
  var a = ri(2, 4), b = ri(3, 9), known = 2 * a * b, ans = a * b;
  var ds = pk7fill(ans, pk7uniq(ans, [known - b, ans + b, known - 2 * b, ans - b])).slice(0, 3);
  return mcq("You know that \\(" + (2 * a) + " \\times " + b + " = " + known + "\\). What is \\(" + a + " \\times " + b + "\\)?",
    { t: String(ans), fb: "Correct: " + a + " is half of " + (2 * a) + ", so the product halves too: " + known + " halved is " + ans + "." },
    ds.map(function (d) { return { t: String(d), fb: "Halving one factor halves the product; subtracting a group does something else." }; }),
    "\\(" + a + "\\) is half of \\(" + (2 * a) + "\\), so \\(" + a + " \\times " + b + "\\) is half of \\(" + known + "\\): \\(" + known + " \\div 2 = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Compare the first factors of the two facts.","When one factor is halved, what happens to the product?"]);

E("u2-pkf-mult-2by1", 2, ["6.18"], 1, "gen", function () {
  var a = ri(23, 98), b = ri(3, 9), ans = a * b;
  var tens = Math.floor(a / 10) * 10, ones = a % 10;
  var ds = pk7uniq(ans, [tens * b + ones, ones * b + tens, ans + b, ans - b]).slice(0, 3);
  return mcq("What is \\(" + a + " \\times " + b + "\\)?",
    { t: String(ans), fb: "Correct: \\(" + tens + " \\times " + b + " = " + (tens * b) + "\\) and \\(" + ones + " \\times " + b + " = " + (ones * b) + "\\), and " + (tens * b) + " + " + (ones * b) + " = " + ans + "." },
    ds.map(function (d) { return { t: String(d), fb: d === tens * b + ones ? "That multiplies the tens by " + b + " but leaves the ones unmultiplied." : (d === ones * b + tens ? "That multiplies the ones by " + b + " but leaves the tens unmultiplied." : "Multiply both parts of " + a + " by " + b + " and add the parts.") }; }),
    "Split \\(" + a + "\\) into \\(" + tens + " + " + ones + "\\): \\(" + tens + " \\times " + b + " = " + (tens * b) + "\\) and \\(" + ones + " \\times " + b + " = " + (ones * b) + "\\). Adding, \\(" + (tens * b) + " + " + (ones * b) + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Split the bigger number into tens and ones.","Multiply each part by the single digit, then add."]);

E("u2-pkf-mult-2by2", 2, ["6.18"], 2, "gen", function () {
  var a = ri(13, 49), b = ri(12, 39); if (b % 10 === 0) b += 1; if (a % 10 === 0) a += 1;
  var ans = a * b;
  var at = Math.floor(a / 10) * 10, ao = a % 10, bt = Math.floor(b / 10) * 10, bo = b % 10;
  var ds = pk7fill(ans, pk7uniq(ans, [a * bt + ao * bo, at * bt + ao * bo, ans + a, a * bt])).slice(0, 3);
  return mcq("What is \\(" + a + " \\times " + b + "\\)?",
    { t: String(ans), fb: "Correct: \\(" + a + " \\times " + bt + " = " + (a * bt) + "\\) and \\(" + a + " \\times " + bo + " = " + (a * bo) + "\\), and " + (a * bt) + " + " + (a * bo) + " = " + ans + "." },
    ds.map(function (d) { return { t: String(d), fb: d === a * bt ? "That is only the first part, \\(" + a + " \\times " + bt + "\\); the \\(" + a + " \\times " + bo + "\\) part is still missing." : "Both parts of " + b + " must multiply all of " + a + "." }; }),
    "Split \\(" + b + "\\) into \\(" + bt + " + " + bo + "\\): \\(" + a + " \\times " + bt + " = " + (a * bt) + "\\) and \\(" + a + " \\times " + bo + " = " + (a * bo) + "\\). Adding, \\(" + (a * bt) + " + " + (a * bo) + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Split one of the numbers into tens and ones.","There are two partial products to add."]);

E("u2-pkf-mult-zeros", 2, ["6.18"], 1, "gen", function () {
  var form = ri(0, 1), a = ri(2, 9), b = ri(2, 9), x, y, ans, base;
  if (form === 0) { x = a * 100; y = b; base = a * b; }
  else { x = a * 10; y = b * 10; base = a * b; }
  ans = x * y;
  var ds = pk7uniq(ans, [ans / 10, ans * 10, (a + 1) * b * (ans / base), (a - 1) * b * (ans / base)]).slice(0, 3);
  return mcq("What is \\(" + x + " \\times " + y + "\\)?",
    { t: String(ans), fb: "Correct: \\(" + a + " \\times " + b + " = " + base + "\\), and the zeros in the factors give " + ans + "." },
    ds.map(function (d) { return { t: String(d), fb: d === (a + 1) * b * (ans / base) || d === (a - 1) * b * (ans / base) ? "The fact \\(" + a + " \\times " + b + " = " + base + "\\) comes first; then count the zeros." : "Count the zeros: the factors together carry " + (String(x).match(/0*$/) [0].length + String(y).match(/0*$/)[0].length) + " trailing zero(s) onto the fact \\(" + a + " \\times " + b + "\\)." }; }),
    "Start with the fact \\(" + a + " \\times " + b + " = " + base + "\\), then apply the zeros from both factors: \\(" + x + " \\times " + y + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b, form: form });
}, ["Do the basic fact first, ignoring the zeros.","Then put back one zero for each zero in the factors."]);

E("u2-pkf-div-exact", 2, ["6.22"], 1, "gen", function () {
  var d = ri(3, 9), q = ri(31, 99), n = d * q;
  var ds = pk7uniq(q, [q - 1, q + 1, q + 10, q - 10]).slice(0, 3);
  return mcq("What is \\(" + n + " \\div " + d + "\\)?",
    { t: String(q), fb: "Correct: \\(" + d + " \\times " + q + " = " + n + "\\)." },
    ds.map(function (x) { return { t: String(x), fb: "Check by multiplying: \\(" + d + " \\times " + x + "\\) is not " + n + "." }; }),
    "Use the matching multiplication: \\(" + d + " \\times " + q + " = " + n + "\\), so \\(" + n + " \\div " + d + " = " + q + "\\). The answer is <b>" + q + "</b>.",
    { d: d, q: q });
}, ["Check a possible answer by multiplying it by the divisor.","The multiplication fact with the same numbers settles it."]);

E("u2-pkf-div-remainder", 2, ["6.22"], 1, "gen", function () {
  var d = ri(4, 9), q = ri(21, 89), r = ri(1, d - 2), n = d * q + r;
  function lab(qq, rr) { return qq + " remainder " + rr; }
  var ds = pk7uniq(lab(q, r), [lab(q + 1, r), lab(q, r + 1), lab(q - 1, r)]);
  return mcq("What is \\(" + n + " \\div " + d + "\\)?",
    { t: lab(q, r), fb: "Correct: \\(" + d + " \\times " + q + " = " + (d * q) + "\\), which leaves " + r + " over." },
    ds.map(function (x) { return { t: x, fb: "Multiply the quotient by " + d + " and add the remainder: it must give back " + n + ", and a remainder must be smaller than " + d + "." }; }),
    "\\(" + d + " \\times " + q + " = " + (d * q) + "\\), and \\(" + n + " - " + (d * q) + " = " + r + "\\), so \\(" + n + " \\div " + d + " = " + q + "\\) remainder \\(" + r + "\\). The answer is <b>" + lab(q, r) + "</b>.",
    { d: d, q: q, r: r });
}, ["Find the largest multiple of the divisor that fits.","What is left over must be smaller than the divisor."]);

E("u2-pkf-div-2digit", 2, ["6.22"], 2, "gen", function () {
  var d = ri(12, 29); if (d % 10 === 0) d += 1;
  var qmax = Math.floor(999 / d), q = ri(11, qmax), n = d * q;
  var ds = pk7uniq(q, [q - 1, q + 1, q + 2, q - 2]).slice(0, 3);
  return mcq("What is \\(" + n + " \\div " + d + "\\)?",
    { t: String(q), fb: "Correct: \\(" + d + " \\times " + q + " = " + n + "\\)." },
    ds.map(function (x) { return { t: String(x), fb: "Check by multiplying: \\(" + d + " \\times " + x + "\\) is not " + n + "." }; }),
    "Estimate first: \\(" + d + " \\times " + q + " = " + n + "\\) exactly, so \\(" + n + " \\div " + d + " = " + q + "\\). The answer is <b>" + q + "</b>.",
    { d: d, q: q });
}, ["Estimate with a round multiple of the divisor first.","Check the answer by multiplying it by the divisor."]);

E("u2-pkf-add-regroup", 2, [], 1, "gen", function () {
  var a = 0, b = 0, g = 0;
  while (g++ < 300) {
    a = ri(1250, 9899); b = ri(1250, 9899);
    if ((a % 10) + (b % 10) >= 10 || (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) >= 10) break;
  }
  var ans = a + b;
  function noCarry(x, y) { var s = "", p = 1; for (var i = 0; i < 4; i++) { var dx = Math.floor(x / p) % 10, dy = Math.floor(y / p) % 10; s = String((dx + dy) % 10) + s; p *= 10; } return parseInt(s, 10); }
  var ds = pk7fill(ans, pk7uniq(ans, [noCarry(a, b), ans - 100, ans + 10, ans - 10])).slice(0, 3);
  return mcq("What is \\(" + a + " + " + b + "\\)?",
    { t: String(ans), fb: "Correct: add place by place, regrouping whenever a place reaches 10." },
    ds.map(function (d) { return { t: String(d), fb: d === noCarry(a, b) ? "That adds each place but never regroups: when a place reaches 10, carry into the next place." : "Work place by place from the right, regrouping as you go." }; }),
    "Adding place by place with regrouping, \\(" + a + " + " + b + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Start from the ones place and work left.","Whenever a place totals 10 or more, regroup into the next place."]);

E("u2-pkf-sub-regroup", 2, [], 1, "gen", function () {
  var a = ri(3, 9) * 1000 + ri(0, 9), b = ri(1123, a - 1000), ans = a - b;
  function smallFromLarge(x, y) { var s = "", p = 1; for (var i = 0; i < 4; i++) { var dx = Math.floor(x / p) % 10, dy = Math.floor(y / p) % 10; s = String(Math.abs(dx - dy)) + s; p *= 10; } return parseInt(s, 10); }
  var ds = pk7fill(ans, pk7uniq(ans, [smallFromLarge(a, b), ans - 10, ans + 10, ans + 100])).slice(0, 3);
  return mcq("What is \\(" + a + " - " + b + "\\)?",
    { t: String(ans), fb: "Correct: regroup across the zeros before subtracting each place." },
    ds.map(function (d) { return { t: String(d), fb: d === smallFromLarge(a, b) ? "That subtracts the smaller digit from the larger in each place; instead, regroup so each top digit is big enough." : "Regroup from the thousands through the hundreds and tens so the zeros do not block you." }; }),
    "The zeros in \\(" + a + "\\) mean regrouping more than once: borrow from the thousands, then the hundreds, then the tens, and subtract place by place: \\(" + a + " - " + b + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b });
}, ["Look at the zeros: they mean regrouping more than once.","Regroup step by step from the left until each place can be subtracted."]);

E("u2-pkf-add-three", 2, [], 2, "gen", function () {
  var a = ri(148, 989), b = ri(148, 989), c = ri(148, 989), ans = a + b + c;
  var ds = pk7fill(ans, pk7uniq(ans, [a + b, ans - 10, ans + 100, a + c])).slice(0, 3);
  return mcq("What is \\(" + a + " + " + b + " + " + c + "\\)?",
    { t: String(ans), fb: "Correct: all three numbers are added." },
    ds.map(function (d) { return { t: String(d), fb: (d === a + b || d === a + c) ? "That adds only two of the three numbers." : "Add the first two, then add the third to that total." }; }),
    "Add in stages: \\(" + a + " + " + b + " = " + (a + b) + "\\), then \\(" + (a + b) + " + " + c + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b, c: c });
}, ["Add two of the numbers first.","Then add the third number to that total."]);

E("u2-pkf-ooo-basic", 2, ["6.27"], 1, "gen", function () {
  var a = ri(2, 20), b = ri(2, 9), c = ri(2, 9), ans = a + b * c;
  var ds = pk7fill(ans, pk7uniq(ans, [(a + b) * c, a * b + c, ans + b])).slice(0, 3);
  return mcq("What is \\(" + a + " + " + b + " \\times " + c + "\\)?",
    { t: String(ans), fb: "Correct: multiply first, \\(" + b + " \\times " + c + " = " + (b * c) + "\\), then add." },
    ds.map(function (d) { return { t: String(d), fb: d === (a + b) * c ? "That works left to right; multiplication is done before addition." : "Multiplication comes before addition in the standard order." }; }),
    "Multiplication first: \\(" + b + " \\times " + c + " = " + (b * c) + "\\). Then \\(" + a + " + " + (b * c) + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b, c: c });
}, ["Look for multiplication or division first.","Addition is done after the multiplication here."]);

E("u2-pkf-ooo-brackets", 2, ["6.27"], 1, "gen", function () {
  var a = ri(2, 15), b = ri(2, 15), c = ri(2, 9), ans = (a + b) * c;
  var cand = pk7uniq(ans, [a + b * c, (a + b) + c, a * b + c, (a + b) * (c + 1)]);
  if (ans >= 100) cand = cand.filter(function (v) { return v !== a * b + c; });
  var ds = pk7fill(ans, cand).slice(0, 3);
  return mcq("What is \\((" + a + " + " + b + ") \\times " + c + "\\)?",
    { t: String(ans), fb: "Correct: the brackets are done first, \\(" + a + " + " + b + " = " + (a + b) + "\\), then multiply by " + c + "." },
    ds.map(function (d) { return { t: String(d), fb: d === a + b * c ? "That ignores the brackets; brackets are always done first." : "Brackets come before everything else in the standard order." }; }),
    "Brackets first: \\(" + a + " + " + b + " = " + (a + b) + "\\). Then \\(" + (a + b) + " \\times " + c + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b, c: c });
}, ["Look for brackets: they are done first.","Then finish the operations outside the brackets."]);

E("u2-pkf-ooo-chain", 2, ["6.27"], 2, "gen", function () {
  var a = ri(2, 9), b = ri(2, 9), c = ri(2, 6), d = ri(2, 6), g = 0;
  while (g++ < 200 && a * b - c * d < 10) { a = ri(3, 9); b = ri(3, 9); c = ri(2, 6); d = ri(2, 6); }
  var ans = a * b - c * d;
  var ds = pk7fill(ans, pk7uniq(ans, [(a * b - c) * d, a * (b - c) * d, a * b - c + d])).slice(0, 3);
  return mcq("What is \\(" + a + " \\times " + b + " - " + c + " \\times " + d + "\\)?",
    { t: String(ans), fb: "Correct: both multiplications first, \\(" + (a * b) + " - " + (c * d) + "\\), then subtract." },
    ds.map(function (x) { return { t: String(x), fb: "Do both multiplications before any subtraction." }; }),
    "Multiplications first: \\(" + a + " \\times " + b + " = " + (a * b) + "\\) and \\(" + c + " \\times " + d + " = " + (c * d) + "\\). Then \\(" + (a * b) + " - " + (c * d) + " = " + ans + "\\). The answer is <b>" + ans + "</b>.",
    { a: a, b: b, c: c, d: d });
}, ["There are two multiplications; do both of them first.","Only then subtract."]);

E("u2-pkf-below-temp", 2, [], 1, "gen", function () {
  var T = ri(2, 15);
  var ds = pk7uniq("-" + T + " °C", [T + " °C", "0 °C", "-" + (T + 1) + " °C"]);
  return mcq("The temperature is " + T + " degrees below zero. Which temperature is this?",
    { t: "-" + T + " °C", fb: "Correct: below zero is written with a negative sign." },
    ds.map(function (d) { return { t: d, fb: d === T + " °C" ? "That is " + T + " degrees above zero; below zero takes a negative sign." : "Below zero means a negative number of degrees." }; }),
    "Temperatures below zero are negative: " + T + " degrees below zero is <b>-" + T + " °C</b>.",
    { T: T });
}, ["Below zero is the negative side of the scale.","The number of degrees stays the same; the sign changes."]);

E("u2-pkf-below-line", 2, [], 1, "gen", function () {
  var mark = ri(-4, -1);
  var ds = pk7uniq(mark, [-mark, mark - 1, mark + 1]).slice(0, 3);
  var q = mcq("Which integer does the marker show on this number line?",
    { t: String(mark), fb: "Correct: the marker is " + Math.abs(mark) + " tick(s) to the left of 0." },
    ds.map(function (d) { return { t: String(d), fb: d === -mark ? "That is the same distance from zero but on the positive side." : "Count the ticks from 0 and note the side." }; }),
    "The marker is " + Math.abs(mark) + " tick(s) to the left of 0, so it shows <b>" + mark + "</b>.",
    { mark: mark });
  q.figure = numberLineSVG(-5, 5, [mark], null);
  return q;
}, ["Find 0 first, then count the ticks to the marker.","Numbers to the left of 0 are negative."]);

E("u2-pkf-below-compare", 2, [], 1, "gen", function () {
  var cold = ri(11, 15), mild = ri(10, cold - 1), warm = ri(1, 5);
  var key = "-" + cold + " °C";
  var ds = pk7uniq(key, ["-" + mild + " °C", warm + " °C", "0 °C"]);
  return mcq("Which of these temperatures is the coldest?",
    { t: key, fb: "Correct: -" + cold + " °C is furthest below zero." },
    ds.map(function (d) { return { t: d, fb: "The further a temperature is below zero, the colder it is; a bigger number after the negative sign means colder, not warmer." }; }),
    "Below zero, the larger the number after the negative sign, the colder the temperature. The coldest is <b>-" + cold + " °C</b>.",
    { cold: cold, mild: mild, warm: warm });
}, ["Picture the temperatures on a number line.","The coldest temperature is the furthest to the left."]);

E("u1-pkf-order-place", 1, [], 1, "gen", function () {
  var base = ri(200000, 900000);
  var vals = pk7uniq(-1, [base, base + ri(100, 900), base - ri(100, 900), base + ri(1000, 9000)]).slice(0, 4);
  while (vals.length < 4) { var v = base + ri(10000, 90000); if (vals.indexOf(v) < 0) vals.push(v); }
  var greatest = ri(0, 1) === 1, key = greatest ? Math.max.apply(null, vals) : Math.min.apply(null, vals);
  var ds = vals.filter(function (v) { return v !== key; });
  return mcq("Which of these numbers is the " + (greatest ? "greatest" : "smallest") + "?",
    { t: String(key), fb: "Correct: compare the digits place by place from the left." },
    ds.map(function (d) { return { t: String(d), fb: "Compare from the leftmost digit: the first place where two numbers differ decides which is bigger." }; }),
    "All four numbers have six digits, so compare place by place from the left. The " + (greatest ? "greatest" : "smallest") + " is <b>" + key + "</b>.",
    { vals: vals });
}, ["Compare the numbers from the leftmost digit.","The first place where the digits differ settles it."]);

E("u1-pkf-order-line", 1, [], 1, "gen", function () {
  var lo = ri(0, 40), mark = lo + ri(2, 8);
  var ds = pk7uniq(mark, [mark - 1, mark + 1, mark + 2]).slice(0, 3);
  var q = mcq("Which number does the marker show on this number line?",
    { t: String(mark), fb: "Correct: count along the ticks from " + lo + "." },
    ds.map(function (d) { return { t: String(d), fb: "Count the ticks one at a time from the labelled start." }; }),
    "Each tick is one more than the tick before it. Counting from " + lo + ", the marker sits at <b>" + mark + "</b>.",
    { lo: lo, mark: mark });
  q.figure = numberLineSVG(lo, lo + 10, [mark], null);
  return q;
}, ["Start at the labelled number on the left.","Count one tick at a time up to the marker."]);

E("u1-pkf-order-below", 1, [], 2, "gen", function () {
  var mark = ri(-5, -1);
  var ds = pk7uniq(mark, [-mark, mark - 1, mark + 1]).slice(0, 3);
  var q = mcq("Which number does the marker show on this number line?",
    { t: String(mark), fb: "Correct: the marker is " + Math.abs(mark) + " tick(s) to the left of 0." },
    ds.map(function (d) { return { t: String(d), fb: d === -mark ? "That is the same distance from zero but on the positive side; the marker is on the negative side." : "Count the ticks from 0, and note which side of 0 the marker is on." }; }),
    "The marker is " + Math.abs(mark) + " tick(s) to the left of 0, so it shows <b>" + mark + "</b>.",
    { mark: mark });
  q.figure = numberLineSVG(-6, 6, [mark], null);
  return q;
}, ["Find 0 first, then count the ticks to the marker.","Numbers to the left of 0 are negative."]);

E("u6-pkf-model-problem", 6, ["8.1"], 2, "gen", function(){
  var a=ri(2,9),b=ri(2,15);var cnt=0;while(a===b&&cnt<20){b=ri(2,15);cnt++;}
  if(a===b)b=a+3;
  var x=ri(3,12),c=a*x+b;
  var tpl=pick([
    {p:"A taxi ride costs a pickup fee of $"+b+" plus $"+a+" per kilometre. A ride costs $"+c+" in total. Let \\(x\\) be the number of kilometres.",u:"kilometres"},
    {p:"A gardener charges a call-out fee of $"+b+" plus $"+a+" per planter. A job costs $"+c+" in total. Let \\(x\\) be the number of planters.",u:"planters"},
    {p:"A streaming plan costs $"+b+" to join plus $"+a+" per movie rental. A member pays $"+c+" in total. Let \\(x\\) be the number of rentals.",u:"rentals"},
    {p:"A school prints programs for $"+b+" in setup costs plus $"+a+" per program. The total cost is $"+c+". Let \\(x\\) be the number of programs.",u:"programs"}
  ]);
  var prompt=tpl.p+" Which equation models this problem?";
  var sol="The total is the fixed fee plus the per-unit cost times the number of units.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\end{aligned} \\] The modelling equation is <b>\\("+a+"x + "+b+" = "+c+"\\)</b>.";
  return mcq(prompt,
    {t:"\\("+a+"x + "+b+" = "+c+"\\)",fb:"Yes: the per-unit cost "+a+" is multiplied by x, the fixed fee "+b+" is added, and the total is "+c+"."},
    [{t:"\\("+a+"x - "+b+" = "+c+"\\)",fb:"That subtracts the fixed fee. The fee is part of the total cost, so it is added."},
     {t:"\\("+b+"x + "+a+" = "+c+"\\)",fb:"That swaps the two numbers: the fixed fee "+b+" would be charged per unit, which does not match the problem."},
     {t:"\\(\\frac{x}{"+a+"} + "+b+" = "+c+"\\)",fb:"That divides x by the per-unit cost. The cost grows by "+a+" for each unit, so x is multiplied by "+a+"."}],
    sol,{mode:"model-problem",a:a,b:b});
}, ["Split the total into a fixed part and a part that grows with the unknown.","Start by asking which amount is charged once and which amount is charged per unit."]);

E("u6-pkf-problem-two-step", 6, ["8.1"], 2, "gen", function(){
  var a=ri(2,9),b=ri(3,18),x=ri(3,14),c=a*x+b;
  var tpl=pick([
    {p:"A plumber charges a call-out fee of $"+b+" plus $"+a+" per hour of work. A repair costs $"+c+" in total. How many hours did the repair take?",u:"hours"},
    {p:"A bike shop charges $"+b+" for a tune-up inspection plus $"+a+" per part replaced. A bill comes to $"+c+". How many parts were replaced?",u:"parts"},
    {p:"A coach rents a bus for $"+b+" plus $"+a+" per student for tickets. The total cost is $"+c+". How many students went on the trip?",u:"students"},
    {p:"A photo studio charges a sitting fee of $"+b+" plus $"+a+" per print. A customer pays $"+c+" in total. How many prints did the customer order?",u:"prints"}
  ]);
  var sol="Let \\(x\\) be the number of "+tpl.u+". The total is the fixed fee plus the per-unit cost, which gives the equation, and solving it records the process.\\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] The answer is <b>"+x+" "+tpl.u+"</b>. Check: "+a+"("+x+") + "+b+" = "+c+".";
  return numq(tpl.p+" Give your answer as a number of "+tpl.u+".",x,0,sol,{mode:"problem-two-step",a:a,b:b});
}, ["Model the problem with an equation: a fixed amount plus a per-unit amount equals the total.","Start by writing the equation, then undo the added fee on both sides."]);

E("u6-pkf-gap-two-step", 6, ["8.1"], 2, "gen", function(){
  var a=ri(3,9), x=ri(4,15), b=ri(3,20), c=a*x+b;
  return numq("A student buys notebooks at $"+a+" each and pays a delivery fee of $"+b+". The total cost is $"+c+". The cost is modelled by \\("+a+"x + "+b+" = "+c+"\\), where \\(x\\) is the number of notebooks. Solve the equation to find \\(x\\). Show your solving steps.", x, 0,
    "Undo the addition first, then undo the multiplication. \\[ \\begin{aligned} "+a+"x + "+b+" &= "+c+" \\\\ "+a+"x &= "+(c-b)+" \\\\ x &= "+x+" \\end{aligned} \\] The answer is <b>"+x+"</b>.",
    {a:a,b:b,x:x});
}, ["Undo the operations in reverse order: undo the addition before the multiplication.","Start by subtracting the constant from both sides."]);

E("u6-pkf-divide-form", 6, ["8.1"], 2, "gen", function(){
  var a=ri(3,8), k=ri(6,15), b=ri(2,Math.min(10,k-2)), c=k-b, x=a*k;
  return numq("Solve \\(\\frac{x}{"+a+"} - "+b+" = "+c+"\\). Show your solving steps.", x, 0,
    "Undo the subtraction first, then undo the division by multiplying. \\[ \\begin{aligned} \\frac{x}{"+a+"} - "+b+" &= "+c+" \\\\ \\frac{x}{"+a+"} &= "+k+" \\\\ x &= "+a+" \\times "+k+" = "+x+" \\end{aligned} \\] The answer is <b>"+x+"</b>.",
    {a:a,k:k,b:b});
}, ["Undo the operations in reverse order: undo the subtraction before undoing the division.","Start by adding the constant to both sides."]);

E("u6-pkf-substitute-check", 6, ["8.3"], 1, "gen", function(){
  var v=pick(["x","n","m","y"]);
  var mode=pick(["plus","twostep"]);
  var prompt,sol,corr,errs,lhs;
  if(mode==="plus"){
    var a=ri(2,14),b=ri(6,24),x=b-a;var cand=(pick([true,false])?x:x+pick([1,2,-1]));
    if(cand<0)cand=x+1;
    lhs=cand+a;
    prompt="Substitute \\("+v+" = "+cand+"\\) into the equation \\("+v+" + "+a+" = "+b+"\\). What is the value of the left side?";
    corr={t:String(lhs),fb:"Yes: replacing "+v+" with "+cand+" gives "+cand+" + "+a+" = "+lhs+"." };
    errs=[{v:cand-a,fb:"That subtracts "+a+". The equation adds "+a+" to the variable, so add."},{v:b,fb:"That is the right side of the equation. The question asks for the value of the left side after substituting."},{v:cand*a,fb:"That multiplies by "+a+". The equation adds "+a+" to the variable, so add."}];
    sol="Substitution means replacing the variable with the given value wherever it appears.\\[ \\begin{aligned} "+v+" + "+a+" &= "+cand+" + "+a+" \\\\ &= "+lhs+" \\end{aligned} \\] The left side is <b>"+lhs+"</b>, so "+cand+" is "+(lhs===b?"":"not ")+"a solution of the equation.";
    return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand});
  }
  var a2=ri(2,6),b2=ri(1,10),x2=ri(2,10),c2=a2*x2+b2;var cand2=(pick([true,false])?x2:x2+pick([1,2]));
  lhs=a2*cand2+b2;
  prompt="Substitute \\("+v+" = "+cand2+"\\) into the equation \\("+a2+v+" + "+b2+" = "+c2+"\\). What is the value of the left side?";
  corr={t:String(lhs),fb:"Yes: replacing "+v+" with "+cand2+" gives "+a2+"("+cand2+") + "+b2+" = "+lhs+"." };
  errs=[{v:a2*cand2-b2,fb:"That subtracts "+b2+" at the end. The equation adds "+b2+", so add it."},{v:(a2+b2)*cand2,fb:"That adds the coefficient and the constant first. Multiply "+a2+" by "+cand2+" first, then add "+b2+"."},{v:c2,fb:"That is the right side of the equation. The question asks for the value of the left side after substituting."}];
  sol="Substitution means replacing the variable with the given value wherever it appears, then following the order of operations.\\[ \\begin{aligned} "+a2+v+" + "+b2+" &= "+a2+"("+cand2+") + "+b2+" \\\\ &= "+(a2*cand2)+" + "+b2+" \\\\ &= "+lhs+" \\end{aligned} \\] The left side is <b>"+lhs+"</b>, so "+cand2+" is "+(lhs===c2?"":"not ")+"a solution of the equation.";
  return mcq(prompt,corr,u6iopts(lhs,errs),sol,{mode:mode,cand:cand2});
}, ["Substitution means replacing the variable with the given value everywhere it appears.","Start by rewriting the left side with the given value in place of the variable."]);

E("u6-pkf-check-diff", 6, ["8.3"], 2, "gen", function(){
  var a=ri(3,8), b=ri(2,15), xt=ri(4,12), c=a*xt+b;
  var delta=pick([2,3,-2,-3]); if(xt+delta<1) delta=-delta;
  var x0=xt+delta, lhs=a*x0+b, ans=lhs-c;
  return numq("A student claims that \\(x = "+x0+"\\) solves \\("+a+"x + "+b+" = "+c+"\\). Evaluate the left side at \\(x = "+x0+"\\), then give the value of left side minus right side. Show your work.", ans, 0,
    "Substitute the claimed value into the left side, then compare it with the right side. \\[ \\begin{aligned} \\text{left side} &= "+a+" \\times "+x0+" + "+b+" = "+lhs+" \\\\ \\text{left} - \\text{right} &= "+lhs+" - "+c+" = "+ans+" \\end{aligned} \\] The answer is <b>"+ans+"</b>.",
    {a:a,b:b,x0:x0});
}, ["Verification means substituting the claimed value and evaluating, then comparing the two sides.","Start by replacing x with the claimed value in the left side."]);

/* Render a fraction exactly as given, unreduced: the equivalent
   fraction items ask about a specific written form, where u5M's
   reducing display would hide the form being asked about. */
function pk8eqf(n, d) { return "\\(\\frac{" + n + "}{" + d + "}\\)"; }

E("u1-pkf-square-compute", 1, ["3.19"], 1, "gen", function () {
  var n = ri(3, 15), ans = n * n;
  return numq("What is \\(" + n + "^2\\)? Show your work.", ans, 0,
    "Squaring a number means multiplying it by itself: \\[ " + n + "^2 = " + n + " \\times " + n + " = " + ans + " \\] The answer is <b>" + ans + "</b>.",
    { n: n });
}, ["Squaring a number means multiplying it by itself, not multiplying by 2.", "Write the multiplication out in full, then work it out."]);

E("u1-pkf-square-recognize", 1, ["3.20"], 1, "gen", function () {
  var k = ri(4, 12), s = k * k;
  var ds = pk7uniq(s, [s - 1, s + 1, s + 2, s - 2]).slice(0, 3);
  return mcq("Which of these numbers is a square number?",
    { t: String(s), fb: "Correct: \\(" + k + " \\times " + k + " = " + s + "\\), so " + s + " is the square of " + k + "." },
    ds.map(function (d) { return { t: String(d), fb: "That number is not a whole number multiplied by itself." }; }),
    "A square number is a whole number multiplied by itself: \\(" + k + " \\times " + k + " = " + s + "\\). None of the other choices is a product of a whole number with itself. The answer is <b>" + s + "</b>.",
    { k: k });
}, ["Run through the square numbers you know: 1, 4, 9, 16, 25 and so on.", "Check whether any whole number multiplied by itself gives one of the choices."]);

E("u1-pkf-square-side", 1, ["3.19"], 2, "gen", function () {
  var k = ri(4, 15), s = k * k;
  return numq("A whole number multiplied by itself gives \\(" + s + "\\). What is the number? Show your work.", k, 0,
    "Work up through the square numbers: \\(" + (k - 1) + "^2 = " + ((k - 1) * (k - 1)) + "\\) and \\(" + k + "^2 = " + s + "\\), so the number multiplied by itself is " + k + ". The answer is <b>" + k + "</b>.",
    { k: k });
}, ["List the square numbers in order until you reach the given number.", "The number you want is the one whose square matches the given number exactly."]);

E("u1-pkf-square-between", 1, ["6.30"], 2, "gen", function () {
  var k = ri(5, 11), s = (k + 1) * (k + 1);
  var lo = k * k + ri(2, 8), hi = (k + 2) * (k + 2) - ri(2, 8);
  var loSq = k * k, hiSq = (k + 2) * (k + 2), mid = s + 1;
  return mcq("Which square number lies between \\(" + lo + "\\) and \\(" + hi + "\\)?",
    { t: String(s), fb: "Correct: \\(" + (k + 1) + " \\times " + (k + 1) + " = " + s + "\\), and " + s + " lies between " + lo + " and " + hi + "." },
    [{ t: String(loSq), fb: "That is a square number, but it is not greater than " + lo + "." },
     { t: String(hiSq), fb: "That is a square number, but it is not less than " + hi + "." },
     { t: String(mid), fb: "That number does lie between " + lo + " and " + hi + ", but it is not a square number." }],
    "List the square numbers near the range: \\(" + k + "^2 = " + loSq + "\\), \\(" + (k + 1) + "^2 = " + s + "\\), \\(" + (k + 2) + "^2 = " + hiSq + "\\). Only \\(" + s + "\\) is a square number between " + lo + " and " + hi + ". The answer is <b>" + s + "</b>.",
    { k: k });
}, ["List the square numbers in order and find the ones near the range.", "Check each choice twice: is it a square number, and is it between the two values?"]);

E("u3-pkf-equiv-recognize", 3, ["6.8"], 1, "gen", function () {
  var q = ri(4, 9), p = ri(1, q - 1), g0 = 0;
  while (u5gcd(p, q) !== 1 && g0++ < 60) { p = ri(1, q - 1); }
  if (u5gcd(p, q) !== 1) { p = 1; }
  var k = ri(2, 4), N = p * k, D = q * k;
  return mcq("Which fraction is equivalent to " + u5M(p, q) + "?",
    { t: pk8eqf(N, D), fb: "Correct: multiplying the numerator and the denominator of " + u5M(p, q) + " by " + k + " gives " + pk8eqf(N, D) + "." },
    [{ t: pk8eqf(N, q), fb: "That multiplies only the numerator by " + k + ". The denominator must be multiplied by " + k + " as well." },
     { t: pk8eqf(p, D), fb: "That multiplies only the denominator by " + k + ". The numerator must be multiplied by " + k + " as well." },
     { t: pk8eqf(p + 1, q + 1), fb: "That adds 1 to the numerator and the denominator. Adding the same number to both parts changes the value; multiply both by the same number instead." }],
    "Equivalent fractions come from multiplying the numerator and the denominator by the same whole number: \\[ " + FR(p, q) + " = " + FR(N, D) + " \\] The answer is <b>" + pk8eqf(N, D) + "</b>.",
    { p: p, q: q, k: k });
}, ["Look for the choice made by multiplying the top and the bottom by the same number.", "Adding the same number to the top and the bottom does not make an equivalent fraction."]);

E("u3-pkf-equiv-target", 3, ["6.8"], 2, "gen", function () {
  var q = ri(5, 9), p = ri(2, q - 2), g0 = 0;
  while (u5gcd(p, q) !== 1 && g0++ < 60) { p = ri(2, q - 2); }
  if (u5gcd(p, q) !== 1) { p = 2; }
  var k = ri(2, 4), D = q * k, N = p * k;
  var dB = (k > 2) ? p * (k - 1) : N + 1;
  return mcq(u5M(p, q) + " is equivalent to a fraction with denominator \\(" + D + "\\). What is that fraction?",
    { t: pk8eqf(N, D), fb: "Correct: the denominator is multiplied by " + k + ", so the numerator is multiplied by " + k + " too: " + p + " becomes " + N + "." },
    [{ t: pk8eqf(p, D), fb: "That keeps the numerator at " + p + ". When the denominator is multiplied by " + k + ", the numerator must be multiplied by " + k + " as well." },
     { t: pk8eqf(dB, D), fb: (k > 2) ? "That multiplies the numerator by " + (k - 1) + " while the denominator is multiplied by " + k + ". Both parts must be multiplied by the same number." : "That is one more than the numerator you get by scaling. Multiply " + p + " by " + k + " exactly." },
     { t: pk8eqf((p + 1) * k, D), fb: "That scales " + (p + 1) + " instead of " + p + ". Work from the given fraction: multiply its numerator by " + k + "." }],
    "The denominator " + q + " is multiplied by " + k + " to give " + D + ", so the numerator is multiplied by " + k + " as well: \\[ " + FR(p, q) + " = " + FR(N, D) + " \\] The answer is <b>" + pk8eqf(N, D) + "</b>.",
    { p: p, q: q, k: k });
}, ["Find what the denominator was multiplied by to reach the target denominator.", "Multiply the numerator by that same number."]);

E("u3-pkf-equiv-divide", 3, ["6.8"], 2, "gen", function () {
  var q = ri(4, 9), p = ri(2, q - 1), g0 = 0;
  while (u5gcd(p, q) !== 1 && g0++ < 60) { p = ri(2, q - 1); }
  if (u5gcd(p, q) !== 1) { p = 2; }
  var k = ri(2, 4), N = p * k, D = q * k;
  return mcq("Divide the numerator and the denominator of " + pk8eqf(N, D) + " by \\(" + k + "\\). What fraction do you get?",
    { t: pk8eqf(p, q), fb: "Correct: " + N + " divided by " + k + " is " + p + ", and " + D + " divided by " + k + " is " + q + "." },
    [{ t: pk8eqf(p, D), fb: "That divides only the numerator by " + k + ". The denominator must be divided by " + k + " as well." },
     { t: pk8eqf(N, q), fb: "That divides only the denominator by " + k + ". The numerator must be divided by " + k + " as well." },
     { t: pk8eqf(N - k, D - k), fb: "That subtracts " + k + " from the numerator and the denominator. Subtracting changes the value; dividing both by " + k + " keeps it." }],
    "Dividing the numerator and the denominator by the same whole number keeps the value of the fraction: \\[ " + FR(N, D) + " = " + FR(p, q) + " \\] The answer is <b>" + pk8eqf(p, q) + "</b>.",
    { p: p, q: q, k: k });
}, ["Do the same division to the top and the bottom.", "Dividing both parts by the same number keeps the fraction's value."]);


var PK8S_FOR_LADDER = ["6.17", "6.18", "6.19", "6.20", "6.21", "6.22", "6.23", "6.24", "6.25", "6.26", "6.27"];
var PK8S_FOR_U1 = ["3.19", "3.20", "5.1", "5.2", "5.3", "6.30", "6.31", "6.32", "6.33"];
var PK8S_FOR_EQFR = ["3.8", "3.9", "3.10", "3.11", "3.12", "3.13", "3.14", "3.15", "3.16", "3.17", "3.18", "6.28", "6.29"];
var PK8S_FOR_EQ = ["8.1", "8.2", "8.3", "8.4", "8.5", "8.6", "8.7"];
var PKT8S = {
  "u2-pkf-fact-recall": { src: "math-5:MA5.5.19", group: "multiplication-facts", for: PK8S_FOR_LADDER },
  "u2-pkf-fact-skip": { src: "math-5:MA5.5.16", group: "multiplication-facts", for: PK8S_FOR_LADDER },
  "u2-pkf-fact-halving": { src: "math-5:MA5.5.17", group: "multiplication-facts", for: PK8S_FOR_LADDER },
  "u2-pkf-mult-2by1": { src: "math-4:MA4.5.12", group: "multiplication-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-mult-2by2": { src: "math-5:MA5.5.4", group: "multiplication-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-mult-zeros": { src: "math-5:MA5.5.18", group: "multiplication-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-div-exact": { src: "math-5:MA5.5.8", group: "division-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-div-remainder": { src: "math-5:MA5.5.9", group: "division-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-div-2digit": { src: "math-5:MA5.5.x", group: "division-fluency", for: PK8S_FOR_LADDER },
  "u2-pkf-add-regroup": { src: "math-4:MA4.4.4", group: "addition-subtraction", for: PK8S_FOR_LADDER },
  "u2-pkf-sub-regroup": { src: "math-4:MA4.4.5", group: "addition-subtraction", for: PK8S_FOR_LADDER },
  "u2-pkf-add-three": { src: "math-4:MA4.4.6", group: "addition-subtraction", for: PK8S_FOR_LADDER },
  "u2-pkf-ooo-basic": { src: "math-6:MA6.5.9", group: "order-of-operations", for: PK8S_FOR_LADDER },
  "u2-pkf-ooo-brackets": { src: "math-6:MA6.5.9", group: "order-of-operations", for: PK8S_FOR_LADDER },
  "u2-pkf-ooo-chain": { src: "math-6:MA6.5.9", group: "order-of-operations", for: PK8S_FOR_LADDER },
  "u2-pkf-below-temp": { src: "math-6:MA6.1.4", group: "below-zero", for: PK8S_FOR_LADDER },
  "u2-pkf-below-line": { src: "math-6:MA6.1.2", group: "below-zero", for: PK8S_FOR_LADDER },
  "u2-pkf-below-compare": { src: "math-6:MA6.1.4", group: "below-zero", for: PK8S_FOR_LADDER },
  "u1-pkf-order-place": { src: "math-4:MA4.1.1", group: "ordering-numbers", for: PK8S_FOR_U1 },
  "u1-pkf-order-line": { src: "math-4:MA4.1.2", group: "ordering-numbers", for: PK8S_FOR_U1 },
  "u1-pkf-order-below": { src: "math-6:MA6.1.2", group: "ordering-numbers", for: PK8S_FOR_U1 },
  "u1-pkf-square-compute": { src: "authored:square numbers to 15 x 15 (a whole number multiplied by itself), placement per the Band 3 specification, Section 4", group: "squares", for: PK8S_FOR_U1 },
  "u1-pkf-square-recognize": { src: "authored:square numbers to 15 x 15 (a whole number multiplied by itself), placement per the Band 3 specification, Section 4", group: "squares", for: PK8S_FOR_U1 },
  "u1-pkf-square-side": { src: "authored:square numbers to 15 x 15 (a whole number multiplied by itself), placement per the Band 3 specification, Section 4", group: "squares", for: PK8S_FOR_U1 },
  "u1-pkf-square-between": { src: "authored:square numbers to 15 x 15 (a whole number multiplied by itself), placement per the Band 3 specification, Section 4", group: "squares", for: PK8S_FOR_U1 },
  "u3-pkf-equiv-recognize": { src: "authored:equivalent fractions, authored for this adaptation to the 7-C6 design, placement per the specification (MA5.3.1, MA5.3.2, MA5.3.9, MA5.3.10)", group: "equivalent-fractions", for: PK8S_FOR_EQFR },
  "u3-pkf-equiv-target": { src: "authored:equivalent fractions, authored for this adaptation to the 7-C6 design, placement per the specification (MA5.3.1, MA5.3.2, MA5.3.9, MA5.3.10)", group: "equivalent-fractions", for: PK8S_FOR_EQFR },
  "u3-pkf-equiv-divide": { src: "authored:equivalent fractions, authored for this adaptation to the 7-C6 design, placement per the specification (MA5.3.1, MA5.3.2, MA5.3.9, MA5.3.10)", group: "equivalent-fractions", for: PK8S_FOR_EQFR },
  "u6-pkf-model-problem": { src: "math-7:8.12", group: "equation-solving", for: PK8S_FOR_EQ },
  "u6-pkf-problem-two-step": { src: "math-7:8.12,8.15", group: "equation-solving", for: PK8S_FOR_EQ },
  "u6-pkf-gap-two-step": { src: "math-7:8.14", group: "equation-solving", for: PK8S_FOR_EQ },
  "u6-pkf-divide-form": { src: "math-7:8.14", group: "equation-solving", for: PK8S_FOR_EQ },
  "u6-pkf-substitute-check": { src: "math-7:8.17", group: "verify-solution", for: PK8S_FOR_EQ },
  "u6-pkf-check-diff": { src: "math-7:8.17", group: "verify-solution", for: PK8S_FOR_EQ }
};
BANK.forEach(function (e) { var t = PKT8S[e.id]; if (t) { e.pkFlag = true; e.pkSrc = t.src; e.pkFor = t.for.slice(); e.pkGroup = t.group; } });


/* =====================================================================
   DECISION 7 COMPLETION (November 16, 2026): the four held groups
   =====================================================================
   Six entries, flagged by the PKT8D7 table at the end of this block.
   Jason's Decision 7 rules that the Band 1 entries already in this
   bank count toward the strand pools of the four groups held when
   the strand section above first shipped. The accounting:

     factors-multiples (Unit 1): 5 Band 1 entries, specified pool 4.
       At depth on the Band 1 count; no entries added.
     integer-operations (Unit 2): 6 Band 1 entries, specified pool 6.
       At depth on the Band 1 count; no entries added.
     fraction-operations (Unit 3): 5 Band 1 entries, specified
       pool 8. Topped up below by 3 verbatim copies of unborrowed
       in-construct Mathematics 7 generators.
     percent-of-amount (Unit 5): 3 Band 1 entries, specified pool 6.
       The shortfall of 3 is authored below, at Levels 1 and 2,
       because the only unborrowed percent generators in the
       Mathematics 7 bank are both Level 3 and the bank admits
       exactly one flagged Level 3 entry.

   FRACTION-OPERATIONS TOP-UP (3 copies): the pool the Band 1
   tranche left covers unlike-denominator addition and subtraction,
   mixed-number addition and subtraction, and an addition problem.
   The three copies complete the group's named construct (add and
   subtract fractions and mixed numbers) at the grains it lacked:
   like-denominator addition (u5-add-like), like-denominator
   subtraction (u5-sub-like), and a subtraction problem on mixed
   numbers (u5-problem-sub-mixed). Three further unborrowed
   in-construct generators were not taken: the two figure-model
   entries (u5-model-add-figure, u5-model-sub-figure), whose
   u5barsSVG helper this bank does not carry, and the
   constructed-response gap entry (u5-gap-sub-mixed-dec-cr), a
   second format for the mixed-subtraction construct the pool
   already carries twice. The pool reaches its specified depth
   without them; they stay unborrowed, recorded here.

   PERCENT-OF-AMOUNT SHORTFALL (3 authored): written for this
   adaptation under Decision 7, in the group's construct (percent
   as fraction and decimal, percent of a number, one-step percent
   problems) at the sub-constructs the Band 1 three do not cover:
   writing a decimal or a fraction as a percent (the reverse of
   u5-pk-percent-convert's direction), finding the whole when the
   part and the percent are given, and a total with 15% HST added
   at friendly prices (the percent-on counterpart of
   u5-pk-discount-total's percent-off problem, pitched at Level 2;
   the Mathematics 7 bank's own tax generator is Level 3 and stays
   unborrowed, as Decision 7 directs). Grounding: Mathematics 7
   indicators 3.7, 6.11 and 6.12, recorded per entry in pkSrc. */

E("u3-pkf-add-like", 3, ["6.16"], 1, "gen", function(){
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
}, ["The denominators match, so the parts are the same size.","Start by adding the numerators and keeping the denominator the same."]);

E("u3-pkf-sub-like", 3, ["6.16"], 1, "gen", function(){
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
}, ["The denominators match, so the parts are the same size.","Start by subtracting the numerators and keeping the denominator the same."]);

E("u3-pkf-problem-sub-mixed", 3, ["6.16"], 1, "gen", function(){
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
}, ["The question asks how much is left, so the amounts are subtracted.","Start by subtracting the whole numbers, then subtract the fraction parts."]);

E("u5-pkf-write-percent", 5, ["3.4"], 1, "gen", function(){
  var mode = pick(["dec","frac"]);
  var p, prompt, sol;
  if(mode==="dec"){
    p = ri(12,88);
    var stem = fmt(p/100);
    prompt = "Write " + stem + " as a percent.";
    sol = "To write a decimal as a percent, multiply by 100, which moves the decimal point two places to the right. \\[ " + stem + " \\times 100 = " + p + " \\] The answer is <b>" + p + "%</b>.";
  } else {
    var fr = pick([[3,4],[2,5],[3,5],[4,5],[7,10],[3,10],[9,20],[11,20],[13,20],[17,20],[7,25],[13,25],[17,25],[19,25],[21,25],[23,50],[29,50],[31,50],[33,50],[41,50]]);
    p = fr[0]*100/fr[1];
    var k = 100/fr[1];
    prompt = "Write " + u5M(fr[0],fr[1]) + " as a percent.";
    sol = "Rewrite the fraction with denominator 100, since a percent is a part out of 100. \\[ " + FR(fr[0],fr[1]) + " = " + FR(fr[0]*k,100) + " = " + p + "\\% \\] The answer is <b>" + p + "%</b>.";
  }
  var compT = (p === 50) ? "25%" : (100 - p) + "%";
  var compFb = (p === 50)
    ? "That is half of the correct percent. The given value is 50 parts out of 100, not 25."
    : "That is the part of 100 left over after " + p + "% is taken. The question asks for the percent that equals the given value.";
  return mcq(prompt,
    { t: p + "%", fb: "Yes: the given value is " + p + " parts out of 100." },
    [ { t: compT, fb: compFb },
      { t: fmt(p/10) + "%", fb: "That is one tenth of the correct percent. A percent counts parts out of 100, not out of 10." },
      { t: (p*10) + "%", fb: "That is ten times the correct percent. A percent counts parts out of 100, not out of 1000." } ],
    sol, { mode: mode,shape:(mode), p: p });
}, ["A percent is a part out of 100.", "Start by writing the given value as a part out of 100."]);

E("u5-pkf-find-whole", 5, ["6.1"], 2, "gen", function(){
  var W = pick([40,50,60,80,100,120,150,200,240,300,400]);
  var ps = [5,10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90,95].filter(function(x){ return (W*x)%100===0; });
  var p = pick(ps), part = W*p/100;
  var ctx = pick(["pure","bus","league"]);
  var prompt;
  if(ctx==="bus") prompt = part + " students at a school take the bus. That is " + p + "% of the students at the school. How many students are at the school? Show your work.";
  else if(ctx==="league") prompt = "A sports league has " + part + " players who live in one town. That is " + p + "% of the league's players. How many players are in the league? Show your work.";
  else prompt = part + " is " + p + "% of what number? Show your work.";
  var sol = "The given amount is the part, and it is " + p + "% of the whole. Divide the part by the decimal form of the percent. \\[ \\begin{aligned} \\text{whole} &= " + part + " \\div " + fmt(p/100) + " \\\\ &= " + W + " \\end{aligned} \\] Check: " + p + "% of " + W + " is " + part + ". The answer is <b>" + W + "</b>.";
  return numq(prompt, W, 0, sol, { W: W, p: p, part: part });
}, ["The percent and the part are given; the whole is the missing value.", "Start by dividing the part by the percent written as a decimal."]);

E("u5-pkf-hst-total", 5, ["6.1"], 2, "gen", function(){
  var P = pick([40,60,80,100,120,140,160,180,200,240,300]);
  var tax = P*15/100, total = P + tax;
  var item = pick(["pair of winter boots","bicycle helmet","winter jacket","set of skates","backpack"]);
  var sol = "Find the tax first, then add it to the price. \\[ \\begin{aligned} \\text{tax} &= 15\\% \\text{ of } " + P + " = " + tax + " \\\\ \\text{total cost} &= " + P + " + " + tax + " = " + total + " \\end{aligned} \\] The answer is <b>$" + total + "</b>.";
  return numq("A " + item + " is priced at $" + P + " before tax. HST of 15% is added to the price. What is the total cost, in dollars? Show your work.", total, 0, sol, { P: P });
}, ["HST is charged on top of the price: find 15% of the price first, then add it on.", "Start by multiplying the price by 0.15 to get the tax."]);

var PK8S_FOR_FRAC = ["6.4", "6.5", "6.6", "6.7", "6.8", "6.9", "6.10", "6.11", "6.12", "6.13", "6.14", "6.15", "6.16", "3.8", "3.9", "3.10", "3.11", "3.12", "3.13", "3.14", "3.15", "3.16", "3.17", "3.18"];
var PK8S_FOR_PCT = ["3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "6.1", "6.2", "6.3"];
var PKT8D7 = {
  "u3-pkf-add-like": { src: "math-7:6.14,6.13", group: "fraction-operations", for: PK8S_FOR_FRAC },
  "u3-pkf-sub-like": { src: "math-7:6.19", group: "fraction-operations", for: PK8S_FOR_FRAC },
  "u3-pkf-problem-sub-mixed": { src: "math-7:6.23,6.21", group: "fraction-operations", for: PK8S_FOR_FRAC },
  "u5-pkf-write-percent": { src: "authored:percent as a decimal or fraction written as a percent, authored for this adaptation under Decision 7, placement per the specification (Math 7 indicator 3.7)", group: "percent-of-amount", for: PK8S_FOR_PCT },
  "u5-pkf-find-whole": { src: "authored:one-step percent problems (find the whole from the part and the percent), authored for this adaptation under Decision 7, placement per the specification (Math 7 indicators 6.11, 6.12)", group: "percent-of-amount", for: PK8S_FOR_PCT },
  "u5-pkf-hst-total": { src: "authored:one-step percent problems (total cost with 15% HST added), authored for this adaptation under Decision 7, placement per the specification (Math 7 indicators 6.11, 6.12)", group: "percent-of-amount", for: PK8S_FOR_PCT }
};
BANK.forEach(function (e) { var t = PKT8D7[e.id]; if (t) { e.pkFlag = true; e.pkSrc = t.src; e.pkFor = t.for.slice(); e.pkGroup = t.group; } });

/* Enrichment flags (November 26, 2026, Jason's rulings on the Math 8 guide
   audit): the entries named below are kept in the bank as enrichment, the
   house mechanism from the November 13, 2026 ruling. The flag is a property
   on the entry, set here in the bank module the way the enrich flags are set
   in Math 2201's bank-u7.js; flagged entries stay out of practice draws and
   composed papers unless enrichment is deliberately included. B1:
   u2-square-minus-product-gap (exponent work inside integer order of
   operations; the guide's MA8.6.27 Focus defers exponents to Grade 9). B2:
   u6-decimal-coefficient-gap (decimal coefficients; the guide's MA8.8 scope
   limits equations to integer coefficients). C1: u6-two-points-evaluate-gap
   (deriving an equation from two points; the guide never teaches it). */
var ENRICH8 = ["u2-square-minus-product-gap", "u6-decimal-coefficient-gap", "u6-two-points-evaluate-gap"];
BANK.forEach(function(e){if(ENRICH8.indexOf(e.id)>=0)e.enrich=true;});

/* noExample (Jason, Dec 11, 2026): starved mixes in generator dress,
   named by the shape-tag sweep the same day. One drawn graph or one
   written case per ask, so no instance is known to be close to the
   question on screen and the similar-example button is suppressed
   rather than crossing asks. Parameterizing the graphs or authoring
   a second instance per ask is what earns the button back; remove
   the id here when that happens. */
BANK.forEach(function(e){if(({"u8-mixed-point-num":1})[e.id])e.noExample=true;});

/* ============ Constructed-response marks (generated) ============ */
/* Built by assemble-bank.py from the CRMARKS manifests at the top of
   each unit file. Exam Section B draws only from these entries. */
window.__BANK_CRMARKS={"u1-best-estimate":3,"u1-calc-approx":3,"u1-diagonal-mc-gap":2,"u1-diagonal-square":3,"u1-estimate-between":2,"u1-factor-count":2,"u1-factors-root":2,"u1-fence-perimeter-gap":3,"u1-garden-diagonal-gap":2,"u1-grid-distance-gap":2,"u1-hypotenuse":3,"u1-is-right":2,"u1-ladder-context":2,"u1-missing-leg":3,"u1-not-right-check":3,"u1-perfect-square-region":2,"u1-pk-carroll-cell":2,"u1-pk-divisibility-why":2,"u1-pk-factor-list":2,"u1-pk-square-area":2,"u1-pkf-order-below":2,"u1-pkf-order-line":2,"u1-pkf-square-between":2,"u1-prime-factor-square":3,"u1-pythag-model":2,"u1-right-test-decide":3,"u1-root-between-conditions":2,"u1-rounded-root-check":2,"u1-shortcut-saving-gap":3,"u1-sqrt-perfect":2,"u1-square-of-number":2,"u1-square-plot-perimeter":2,"u1-square-side-perimeter-gap":3,"u1-squares-on-sides":3,"u1-triple-find":2,"u1-two-ladders-gap":3,"u1-two-squares-area":2,"u1-why-approx":2,"u2-chain-negative-divisor-gap":3,"u2-div-2by1":3,"u2-div-2by2":3,"u2-div-model-groups":2,"u2-div-share-change":2,"u2-fifth-day-temp-gap":3,"u2-identify-operation":2,"u2-missing-factor-follow-gap":3,"u2-mixed-problem":2,"u2-mult-model-chips":2,"u2-mult-problem":3,"u2-ooo-brackets-num":3,"u2-ooo-evaluate-mc":2,"u2-ooo-num":2,"u2-pk-add-basic":2,"u2-pk-add-context":2,"u2-pk-mixed-chain":2,"u2-pk-order-ops-dec":3,"u2-pk-sub-basic":2,"u2-pkf-add-regroup":2,"u2-pkf-add-three":2,"u2-pkf-below-line":2,"u2-pkf-below-temp":2,"u2-pkf-div-2digit":2,"u2-pkf-div-exact":2,"u2-pkf-div-remainder":2,"u2-pkf-fact-halving":2,"u2-pkf-fact-recall":2,"u2-pkf-fact-skip":2,"u2-pkf-mult-2by1":2,"u2-pkf-mult-2by2":2,"u2-pkf-mult-zeros":2,"u2-pkf-ooo-basic":2,"u2-pkf-ooo-brackets":2,"u2-pkf-ooo-chain":2,"u2-pkf-sub-regroup":2,"u2-product-sign-apply":2,"u2-quotient-sign-apply":2,"u2-sign-product-problem":2,"u2-square-minus-product-gap":2,"u2-two-divers-gap":3,"u3-area-decimal-gap":2,"u3-area-model-product":2,"u3-bottles-roundup-gap":3,"u3-chain-mc-gap":2,"u3-chain-subtract-product-gap":3,"u3-context-divide-expression":2,"u3-context-multiply-expression":2,"u3-divide-frac-by-frac":2,"u3-divide-mixed-cr":3,"u3-divide-word-cr":2,"u3-estimate-product-benchmark":2,"u3-estimate-quotient-benchmark":2,"u3-estimate-reasoning-var":3,"u3-identify-operation":2,"u3-mixed-multistep-cr":3,"u3-model-division-bar":3,"u3-model-frac-times-whole":2,"u3-model-whole-div-frac":2,"u3-mult-div-chain-cr":2,"u3-multiply-mixed-cr":3,"u3-multiply-two-fractions":2,"u3-order-of-ops-fractions":2,"u3-pk-add-mixed":2,"u3-pk-add-unlike":2,"u3-pk-common-denominator":2,"u3-pk-simplify-fraction":2,"u3-pk-sub-mixed":2,"u3-pk-sub-unlike":2,"u3-pkf-add-like":2,"u3-pkf-equiv-divide":2,"u3-pkf-equiv-target":2,"u3-pkf-sub-like":2,"u3-successive-fractions":3,"u4-base-volume-link":2,"u4-faces-identify":2,"u4-holds-most":2,"u4-net-build-parts":2,"u4-net-choose":2,"u4-net-draw-dims":2,"u4-net-fold-check":2,"u4-net-match":2,"u4-net-missing-dims":2,"u4-net-opposite-face":2,"u4-net-predict":2,"u4-open-box-sa-gap":3,"u4-pk-add-sub-decimals":2,"u4-pk-area-circle":2,"u4-pk-area-parallelogram":2,"u4-pk-area-triangle":2,"u4-pk-mult-decimals":2,"u4-position-claim":2,"u4-position-volume":3,"u4-sa-cylinder":3,"u4-sa-from-net":2,"u4-sa-missing-edge":3,"u4-sa-open-tank":3,"u4-sa-problem-wrap":2,"u4-sa-rect-prism":3,"u4-sa-tri-prism":3,"u4-tank-litres-gap":2,"u4-vol-cylinder-diam":2,"u4-vol-fill-added":2,"u4-vol-missing-height":2,"u4-vol-rect-prism":2,"u4-vol-scale-change":2,"u4-vol-tri-prism":2,"u5-better-buy":3,"u5-decimal-convert":2,"u5-decimal-forms-pair":2,"u5-discount-then-tax":3,"u5-down-then-up-gap":3,"u5-express-rate":2,"u5-express-rate-pair":2,"u5-find-the-whole":3,"u5-find-whole-mc-gap":2,"u5-fraction-convert":2,"u5-grid-forms-pair":2,"u5-grid-fractional-percent":2,"u5-grid-over-100":2,"u5-grid-partial-read":2,"u5-grid-two-grids-read":2,"u5-identify-describe-ratio":2,"u5-identify-rate-example":2,"u5-identify-rate-record":2,"u5-identify-ratio-simplest":2,"u5-meaning-of-ratio-ab":2,"u5-meaning-scaled-batch":2,"u5-mixed-forms-order":3,"u5-part-to-whole-fraction":2,"u5-part-whole-pair":2,"u5-percent-change":3,"u5-percent-check-context":2,"u5-percent-convert":2,"u5-percent-of-number":3,"u5-percent-of-percent":2,"u5-percent-of-percent-quantity":2,"u5-pk-div-decimals":2,"u5-pk-frac-to-decimal":2,"u5-pk-percent-convert":2,"u5-pk-percent-of":2,"u5-pk-simplify-fraction":2,"u5-pkf-write-percent":2,"u5-rate-context-unit":2,"u5-rate-percent-meaning":2,"u5-rate-problem-solve":2,"u5-ratio-as-percent":2,"u5-ratio-context-equivalent":2,"u5-ratio-part-percent-gap":3,"u5-ratio-problem-solve":2,"u5-shaded-grid-read":2,"u5-successive-percents":3,"u5-three-term-ratio":2,"u5-three-term-simplest":2,"u5-two-term-forms-pair":2,"u5-two-term-ratio":2,"u5-unit-rate-cost-gap":3,"u5-why-rate-not-percent":2,"u6-add-correct-first-step":3,"u6-add-table-describe":3,"u6-construct-graph-points":2,"u6-decimal-coefficient-gap":2,"u6-describe-graph":3,"u6-graph-extend-pair":2,"u6-identify-error":3,"u6-missing-ordered-pair":2,"u6-missing-ordered-pair-backward":2,"u6-model-equation":3,"u6-pk-evaluate-expression":2,"u6-pk-graph-relation":3,"u6-pk-inspection-trial":2,"u6-pk-read-point":2,"u6-pk-solve-other-forms":2,"u6-pk-solve-two-step":2,"u6-pk-table-missing":2,"u6-pk-verify-two-step":3,"u6-pkf-model-problem":3,"u6-pkf-substitute-check":2,"u6-solve-context-problem":3,"u6-solve-distributive":3,"u6-solve-div-plus":2,"u6-solve-group-problem":3,"u6-solve-one-step":2,"u6-solve-two-step":3,"u6-two-points-evaluate-gap":3,"u6-verify-conclusion":3,"u6-verify-left-side":2,"u6-visual-step":2,"u7-add-choose-graph-gen":2,"u7-apparent-height-ratio":2,"u7-apply-rule-percent":2,"u7-choose-graph-basic":2,"u7-critique-the-claim":3,"u7-deep-critique":3,"u7-fix-the-graph":2,"u7-misleading-format":2,"u7-name-the-trick":3,"u7-pk-exp-vs-theor":2,"u7-pk-graph-quantities":2,"u7-pk-outlier-find":2,"u7-pk-range-basic":2,"u7-pk-sample-space":2,"u7-product-rule-intro":2,"u7-same-colour-twice":3,"u7-two-colours-twice-gap":3,"u7-two-draws-percent":3,"u7-two-events-mc-gap":2,"u7-two-spinners-decimal":3,"u8-around-point-num":3,"u8-build-from-views":2,"u8-build-max-num":3,"u8-changed-side-view-gap":3,"u8-combo-transform":3,"u8-cube-volume-gap":3,"u8-cubes-total-num":3,"u8-env-views-var":2,"u8-front-squares-num":3,"u8-front-view-choice":2,"u8-hidden-cubes-gap":2,"u8-irregular-angle-num":2,"u8-match-object":3,"u8-mixed-point-num":2,"u8-pk-protractor-read":2,"u8-pk-reflect-point":2,"u8-pk-transform-describe":2,"u8-rotate-front-num":2,"u8-rotate-predict":2,"u8-rotated-side-view-gap":3,"u8-tess-transform":2,"u8-tiles-at-point-gap":3,"u8-top-view-choice":2};
/* ============ Bimodal entries (generated) ============ */
/* Built by assemble-bank.py from the BIMODAL manifests in the unit
   files (Spec-Bimodal-Questions-2026-11-19.md): entries whose
   multiple-choice questions may be stripped to constructed
   response, class a (online-checkable) or b (print/self-check). */
window.__BANK_BIMODAL={"u1-best-estimate":"a","u1-diagonal-mc-gap":"a","u1-estimate-between":"a","u1-factors-root":"a","u1-is-right":"a","u1-not-right-check":"b","u1-perfect-square-region":"a","u1-pk-carroll-cell":"a","u1-pk-divisibility-why":"b","u1-pk-factor-list":"a","u1-pk-square-area":"a","u1-pkf-order-below":"a","u1-pkf-order-line":"a","u1-pkf-square-between":"a","u1-prime-factor-square":"b","u1-pythag-model":"a","u1-right-test-decide":"b","u1-root-between-conditions":"a","u1-rounded-root-check":"b","u1-sqrt-perfect":"a","u1-square-of-number":"a","u1-why-approx":"b","u2-div-model-groups":"a","u2-div-share-change":"a","u2-identify-operation":"a","u2-mult-model-chips":"a","u2-ooo-evaluate-mc":"a","u2-pk-add-basic":"a","u2-pk-add-context":"a","u2-pk-mixed-chain":"a","u2-pk-order-ops-dec":"a","u2-pk-sub-basic":"a","u2-pkf-add-regroup":"a","u2-pkf-add-three":"a","u2-pkf-below-line":"a","u2-pkf-below-temp":"a","u2-pkf-div-2digit":"a","u2-pkf-div-exact":"a","u2-pkf-div-remainder":"a","u2-pkf-fact-halving":"a","u2-pkf-fact-recall":"a","u2-pkf-fact-skip":"a","u2-pkf-mult-2by1":"a","u2-pkf-mult-2by2":"a","u2-pkf-mult-zeros":"a","u2-pkf-ooo-basic":"a","u2-pkf-ooo-brackets":"a","u2-pkf-ooo-chain":"a","u2-pkf-sub-regroup":"a","u2-product-sign-apply":"a","u2-quotient-sign-apply":"a","u3-area-model-product":"a","u3-chain-mc-gap":"a","u3-context-divide-expression":"a","u3-context-multiply-expression":"a","u3-divide-frac-by-frac":"a","u3-estimate-product-benchmark":"a","u3-estimate-quotient-benchmark":"a","u3-estimate-reasoning-var":"a","u3-identify-operation":"a","u3-model-frac-times-whole":"a","u3-model-whole-div-frac":"a","u3-multiply-two-fractions":"a","u3-pk-add-mixed":"a","u3-pk-add-unlike":"a","u3-pk-common-denominator":"a","u3-pk-simplify-fraction":"a","u3-pk-sub-mixed":"a","u3-pk-sub-unlike":"a","u3-pkf-add-like":"a","u3-pkf-equiv-divide":"a","u3-pkf-equiv-target":"a","u3-pkf-sub-like":"a","u3-successive-fractions":"a","u4-base-volume-link":"b","u4-faces-identify":"a","u4-holds-most":"a","u4-net-build-parts":"a","u4-net-choose":"a","u4-net-draw-dims":"a","u4-net-fold-check":"a","u4-net-match":"a","u4-net-missing-dims":"a","u4-net-opposite-face":"a","u4-net-predict":"a","u4-pk-add-sub-decimals":"a","u4-pk-area-circle":"a","u4-pk-area-parallelogram":"a","u4-pk-area-triangle":"a","u4-pk-mult-decimals":"a","u4-position-claim":"b","u4-position-volume":"a","u4-sa-from-net":"a","u4-sa-missing-edge":"a","u4-vol-fill-added":"a","u4-vol-missing-height":"a","u4-vol-rect-prism":"a","u4-vol-scale-change":"a","u5-better-buy":"a","u5-decimal-convert":"a","u5-decimal-forms-pair":"a","u5-express-rate":"a","u5-express-rate-pair":"b","u5-find-whole-mc-gap":"a","u5-fraction-convert":"a","u5-grid-forms-pair":"a","u5-grid-fractional-percent":"a","u5-grid-over-100":"a","u5-grid-partial-read":"a","u5-grid-two-grids-read":"a","u5-identify-describe-ratio":"b","u5-identify-rate-example":"a","u5-identify-rate-record":"b","u5-identify-ratio-simplest":"a","u5-meaning-of-ratio-ab":"b","u5-meaning-scaled-batch":"b","u5-mixed-forms-order":"a","u5-part-to-whole-fraction":"a","u5-part-whole-pair":"a","u5-percent-check-context":"b","u5-percent-convert":"a","u5-percent-of-percent":"a","u5-pk-div-decimals":"a","u5-pk-frac-to-decimal":"a","u5-pk-percent-convert":"a","u5-pk-percent-of":"a","u5-pk-simplify-fraction":"a","u5-pkf-write-percent":"a","u5-rate-context-unit":"b","u5-rate-percent-meaning":"b","u5-ratio-as-percent":"a","u5-ratio-context-equivalent":"b","u5-shaded-grid-read":"a","u5-successive-percents":"a","u5-three-term-ratio":"a","u5-three-term-simplest":"a","u5-two-term-forms-pair":"a","u5-two-term-ratio":"a","u5-why-rate-not-percent":"b","u6-add-correct-first-step":"b","u6-add-table-describe":"b","u6-construct-graph-points":"a","u6-describe-graph":"b","u6-identify-error":"b","u6-model-equation":"b","u6-pk-evaluate-expression":"a","u6-pk-graph-relation":"b","u6-pk-inspection-trial":"a","u6-pk-read-point":"a","u6-pk-solve-other-forms":"a","u6-pk-solve-two-step":"a","u6-pk-table-missing":"a","u6-pk-verify-two-step":"b","u6-pkf-model-problem":"b","u6-pkf-substitute-check":"a","u6-solve-one-step":"a","u6-verify-conclusion":"b","u6-verify-left-side":"a","u6-visual-step":"a","u7-add-choose-graph-gen":"a","u7-choose-graph-basic":"a","u7-deep-critique":"b","u7-misleading-format":"b","u7-pk-exp-vs-theor":"a","u7-pk-graph-quantities":"a","u7-pk-outlier-find":"a","u7-pk-range-basic":"a","u7-pk-sample-space":"a","u7-product-rule-intro":"a","u7-two-events-mc-gap":"a","u8-build-from-views":"a","u8-combo-transform":"a","u8-env-views-var":"b","u8-front-view-choice":"a","u8-match-object":"b","u8-pk-protractor-read":"a","u8-pk-reflect-point":"a","u8-pk-transform-describe":"a","u8-rotate-predict":"a","u8-tess-transform":"a","u8-top-view-choice":"a"};
/* ============ Level basis labels (generated) ============ */
/* Built by assemble-bank.py from the LEVELBASIS comments at each
   audited entry (November 25, 2026): the criterion that decided
   the entry's level under the adopted criteria card, shown in
   teacher mode beside the level on the question card. Entries
   no audit has covered have no label. */
window.__BANK_LEVELBASIS={"u1-best-estimate":"estimate a square root to one decimal place using perfect square benchmarks (6.30)","u1-diagonal-square":"find the diagonal of a square with the Pythagorean theorem (9.12)","u1-factor-count":"count the factor pairs of a perfect square, the self-pair counted once (5.1)","u1-not-right-check":"apply the square test to show the theorem does not apply (9.2)","u1-prime-factor-square":"prime factorization with even exponents decides a perfect square (3.20)","u1-right-test-decide":"apply the converse Pythagorean test, or recognize why a partial check proves nothing (9.13)","u1-root-between-conditions":"square the endpoints, then test the two stated conditions (6.31)","u1-rounded-root-check":"square the rounded value and compare it with the number under the root (6.33)","u1-square-plot-perimeter":"take the square root of the area, then multiply by four for the perimeter (5.2)","u1-squares-on-sides":"add the areas of the squares on the legs, then take the square root (9.1)","u1-two-squares-area":"square both side lengths, then subtract the areas (5.3)","u2-context-reasoning-var":"match an integer product or quotient to the context it represents (6.19, 6.23)","u2-mixed-problem":"model a short integer problem as one product inside additions and evaluate (6.26, 6.27)","u2-ooo-brackets-num":"evaluate an integer expression with brackets using order of operations (6.27)","u2-pk-order-ops-dec":"evaluate a decimal expression in two operations using order of operations (6.27)","u3-estimate-reasoning-var":"estimate a fraction product or quotient against whole number benchmarks (6.7, 6.11)","u3-mixed-multistep-cr":"work a three-step fraction problem: part used, subtract, add (6.15, 6.16)","u3-mult-div-chain-cr":"evaluate a bracketed fraction chain using order of operations (6.16)","u3-successive-fractions":"take a fraction of an amount, then a fraction of the remainder (6.15, 6.16)","u4-net-draw-dims":"state the dimensions a drawn net must have: rectangle length equals circumference, or the rectangle row matches the three sides (10.11)","u4-net-fold-check":"test four 6-rectangle arrangements and pick the one that folds to a right rectangular prism (10.1)","u4-net-missing-dims":"work out the size of the piece still needed to complete a net (10.12)","u4-net-opposite-face":"predict which face of the folded prism sits opposite a given face of the net (10.2)","u4-position-claim":"judge a claim about tipping a 3-D object, showing the volume is the same in both positions (9.10)","u4-position-volume":"compute the volume of a right rectangular prism from its three dimensions (9.10)","u4-sa-missing-edge":"build the surface area expression from the faces and solve for the missing dimension (9.5)","u4-sa-open-tank":"find the surface area of an open-topped right cylinder from its net (9.5, 9.6)","u4-vol-cylinder-diam":"halve the diameter, then apply the cylinder volume formula (9.9, 9.11)","u4-vol-fill-added":"find the added volume from the base area and the change in height (9.7)","u4-vol-scale-change":"scale the base area and the height and track the effect on the volume through V = B x h (9.8)","u5-better-buy":"compare two packs by their unit rates (6.29)","u5-decimal-forms-pair":"express a decimal in percent and fraction form together (3.6)","u5-express-rate-pair":"express a rate with symbols and state the amount for one unit (3.16)","u5-grid-forms-pair":"record a shaded grid part in decimal and fraction form (3.4)","u5-grid-partial-read":"read a fractional percent from full squares and part of one more square (3.2)","u5-grid-two-grids-read":"read a percent over 100 from two hundred grids (3.3)","u5-identify-describe-ratio":"identify a ratio in a real-life example, record it in simplest form and describe it (3.12)","u5-identify-rate-record":"identify a rate in a real-life example, record it with symbols and state the amount for one unit (3.17)","u5-meaning-scaled-batch":"explain the meaning of a/b for a scaled batch in a context (3.13)","u5-mixed-forms-order":"convert a percent, a fraction and a decimal to one form and order them (3.5, 3.7)","u5-part-whole-pair":"express both parts of a part-to-part ratio as part-to-whole fractions (3.10)","u5-percent-change":"find a percent increase or decrease as change over the original amount (6.1)","u5-percent-check-context":"judge whether a stated percent over 100 or under 1 fits its context, with the reason (3.1)","u5-percent-of-percent-quantity":"take a percent of a quantity, then a percent of the result (6.3)","u5-rate-context-unit":"provide a context for a/b as a rate and state the amount for one unit (3.14)","u5-rate-percent-meaning":"explain why writing a rate as a percent changes its meaning (3.18)","u5-ratio-context-equivalent":"provide a context for a/b as a ratio and give the same comparison in smaller numbers (3.15)","u5-ratio-problem-advanced":"solve a ratio problem by the value of one part or an equivalent ratio scale (6.28)","u5-successive-percents":"apply two percents in sequence, each to the running amount (6.2)","u5-three-term-simplest":"express a three-term ratio in simplest form from counted amounts (3.9)","u5-two-term-forms-pair":"record a two-term ratio in colon form and in word form (3.8)","u6-graph-extend-pair":"extend a graphed linear pattern to a missing ordered pair value (7.3)","u6-solve-group-problem":"model a groups problem as a(x + b) = c and solve (8.7)","u6-verify-conclusion":"verify a claimed solution by substitution and state the correct solution (8.3)","u7-apparent-height-ratio":"measure two bar heights from a truncated axis start and take their ratio (11.4)","u7-deep-critique":"critique a data claim on both its numbers and its graph format (11.6, 11.5)","u7-same-colour-twice":"add the two-draw probabilities for each matching colour (12.4, 12.1)","u8-build-max-num":"greatest possible cube count consistent with the three views (10.17)","u8-combo-transform":"identify a glide reflection in a tessellation (10.8)","u8-mixed-point-num":"use angles around a point to complete a tessellation vertex (10.13)","u8-new-shape-var":"apply the cut-and-move construction and conservation of area to a modified tessellating shape (10.14)"};
/* ============ Contextual story entries (generated) ============ */
/* Built by assemble-bank.py from the CONTEXT manifests in the unit
   files (December 16, 2026, Jason's set-composition ruling):
   entries whose generator deals a story or word-problem stem.
   The composer deals each of these at most once per set; when
   they run out the set deals short rather than repeating one. */
window.__BANK_CONTEXT={"u1-diagonal-mc-gap":1,"u1-diagonal-square":1,"u1-fence-perimeter-gap":1,"u1-garden-diagonal-gap":1,"u1-grid-distance-gap":1,"u1-ladder-context":1,"u1-pk-square-area":1,"u1-shortcut-saving-gap":1,"u1-square-of-number":1,"u1-square-plot-perimeter":1,"u1-square-side-perimeter-gap":1,"u1-two-ladders-gap":1,"u1-two-squares-area":1,"u2-context-reasoning-var":1,"u2-div-2by1":1,"u2-div-share-change":1,"u2-fifth-day-temp-gap":1,"u2-identify-operation":1,"u2-mixed-problem":1,"u2-mult-problem":1,"u2-pk-add-context":1,"u2-pk-missing-start":1,"u2-sign-product-problem":1,"u2-two-divers-gap":1,"u3-area-decimal-gap":1,"u3-bottles-roundup-gap":1,"u3-context-divide-expression":1,"u3-context-multiply-expression":1,"u3-divide-mixed-cr":1,"u3-divide-word-cr":1,"u3-identify-operation":1,"u3-mixed-multistep-cr":1,"u3-model-whole-div-frac":1,"u3-multiply-mixed-cr":1,"u3-pk-add-mixed":1,"u3-pk-add-unlike":1,"u3-pk-problem-add":1,"u3-pk-simplify-fraction":1,"u3-pk-sub-mixed":1,"u3-pk-sub-unlike":1,"u3-pkf-add-like":1,"u3-pkf-problem-sub-mixed":1,"u3-pkf-sub-like":1,"u3-successive-fractions":1,"u4-holds-most":1,"u4-net-build-parts":1,"u4-net-draw-dims":1,"u4-open-box-sa-gap":1,"u4-pk-add-sub-decimals":1,"u4-pk-area-diameter":1,"u4-pk-area-mix":1,"u4-pk-mult-decimals":1,"u4-position-claim":1,"u4-position-volume":1,"u4-sa-open-tank":1,"u4-sa-problem-wrap":1,"u4-tank-litres-gap":1,"u4-vol-cylinder-diam":1,"u4-vol-fill-added":1,"u5-better-buy":1,"u5-decimal-forms-pair":1,"u5-discount-then-tax":1,"u5-down-then-up-gap":1,"u5-express-rate":1,"u5-express-rate-pair":1,"u5-find-the-whole":1,"u5-find-whole-mc-gap":1,"u5-identify-describe-ratio":1,"u5-identify-rate-example":1,"u5-identify-rate-record":1,"u5-identify-ratio-simplest":1,"u5-percent-change":1,"u5-percent-check-context":1,"u5-percent-of-number":1,"u5-percent-of-percent":1,"u5-percent-of-percent-quantity":1,"u5-pk-discount-total":1,"u5-pk-div-decimals":1,"u5-pk-percent-of":1,"u5-pk-simplify-fraction":1,"u5-pk-simplify-solution":1,"u5-pkf-find-whole":1,"u5-pkf-hst-total":1,"u5-rate-problem-solve":1,"u5-ratio-part-percent-gap":1,"u5-ratio-problem-advanced":1,"u5-ratio-problem-solve":1,"u5-successive-percents":1,"u5-three-term-ratio":1,"u5-three-term-simplest":1,"u5-two-term-forms-pair":1,"u5-two-term-ratio":1,"u5-unit-rate-cost-gap":1,"u6-model-equation":1,"u6-pk-solve-two-step":1,"u6-pkf-gap-two-step":1,"u6-pkf-model-problem":1,"u6-pkf-problem-two-step":1,"u6-solve-context-problem":1,"u6-solve-group-problem":1,"u7-add-choose-graph-gen":1,"u7-advantages-disadvantages":1,"u7-apparent-height-ratio":1,"u7-choose-graph-basic":1,"u7-critique-the-claim":1,"u7-deep-critique":1,"u7-false-conclusion":1,"u7-fix-the-graph":1,"u7-misleading-format":1,"u7-name-the-trick":1,"u7-pk-two-event-pct":1,"u7-same-data-two-graphs":1,"u7-two-spinners-decimal":1,"u8-env-tess-var":1,"u8-env-views-var":1,"u8-tiles-at-point-gap":1};
