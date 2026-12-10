// Physics 2204 shared bank helpers: units and significant figures discipline
// (standing rule for the science builds, from the Nov 9, 2026 Chemistry 2202
// pass). Givens print at 3 significant figures. Intermediates print at 4
// significant figures: one guard digit, carrying at least one extra digit
// through a calculation and rounding only the final answer. Final answers
// are stored and printed at 3 significant figures, always with their unit
// in the solution. Exact numbers (counts, coefficients, ratios of counts)
// are exempt. Values of 1000 or more print in the form 6.53 x 10^3 at 3
// significant figures, the established house style of the science apps.
function sfR(x,sf){if(!isFinite(x)||x===0)return 0;var d=Math.pow(10,sf-Math.ceil(Math.log10(Math.abs(x))));return Math.round(x*d)/d;}
function sfSup(e){var m={"-":"\u207B","0":"\u2070","1":"\u00B9","2":"\u00B2","3":"\u00B3","4":"\u2074","5":"\u2075","6":"\u2076","7":"\u2077","8":"\u2078","9":"\u2079"};return String(e).split("").map(function(c){return m[c];}).join("");}
function sfF(x,sf){var r=sfR(x,sf);if(r===0)return "0."+"000".slice(0,Math.max(0,sf-1));var exp=Math.floor(Math.log10(Math.abs(r))),dec=sf-1-exp;if(dec<0){return (r/Math.pow(10,exp)).toFixed(sf-1)+" \u00D7 10"+sfSup(exp);}return r.toFixed(dec);}
function F3(x){return sfF(x,3);}
function iF(x){return sfF(x,4);}
function gF(x){for(var sf=3;sf<=5;sf++){if(Math.abs(sfR(x,sf)-x)<=Math.abs(x)*1e-9+1e-12)return sfF(x,sf);}return fmt(x);}
/* Item 3 fix, Dec 7, 2026 (Jason's ruling): a given whose value is a whole
   multiple of 10 from 100 to 990 prints in scientific notation at 3
   figures (100 prints as 1.00 × 10²), so the print carries the 3 figures
   the entry is built at instead of reading at 1 or 2 under the guide's
   trailing-zero rule. Any other value prints exactly as gF prints it. */
function gR(x){if(isFinite(x)&&x===Math.round(x)&&Math.abs(x)>=100&&Math.abs(x)<1000&&x%10===0)return sfF(x/100,3)+" \u00D7 10"+sfSup(2);return gF(x);}
// Sig-fig pass, Dec 7, 2026: sfStr counts the significant figures of a
// printed given string under the guide's rules (trailing zeros are
// significant only when the number shows a decimal point); sfK prints a
// key at exactly sf figures, marking a significant trailing zero with the
// guide's decimal-point convention ("240.") where the plain print would
// strip it; sfTol is a grading tolerance wide enough to accept any value
// that rounds to the printed key.
function sfStr(s){s=String(s).replace(/[\s,]/g,"").replace(/^[+-]/,"");var mt=s.split("×")[0];var dot=mt.indexOf(".")>=0;var digs=mt.replace(".","").replace(/^0+/,"");if(!digs)return 0;if(dot)return digs.length;var tr=digs.replace(/0+$/,"");return tr.length?tr.length:1;}
function sfK(x,sf){var r=sfR(x,sf);if(isFinite(r)&&Math.abs(r)>=10&&Math.abs(r)===Math.round(Math.abs(r))){var p=String(Math.round(Math.abs(r)));if(sfStr(p)>=sf)return (r<0?"-":"")+p;if(p.length===sf)return (r<0?"-":"")+p+".";}return sfF(x,sf);}
function sfTol(x,sf){if(!isFinite(x)||x===0)return 0;return 0.6*Math.pow(10,Math.ceil(Math.log10(Math.abs(x)))-sf);}
// Physics 2204 diagram figures (Phase C, Nov 2026): original code generated
// SVG drawings, each built inside a generator from that question's own
// drawn values, so labels always match the stem. Unknowns are marked "?"
// and no asked value is printed. Helpers carry the p22 prefix.
var P22_INK="#17352a",P22_ACC="#2e7d4f",P22_ALT="#b3541e",P22_SHADE="#dcebe2";
function p22n(x){return Math.round(x*10)/10;}
function p22Arrow(x1,y1,x2,y2,w,col){var a=Math.atan2(y2-y1,x2-x1),s=8,h="";col=col||P22_INK;
  h+='<line x1="'+p22n(x1)+'" y1="'+p22n(y1)+'" x2="'+p22n(x2)+'" y2="'+p22n(y2)+'" stroke="'+col+'" stroke-width="'+(w||2.2)+'"/>';
  var p1=[x2-s*Math.cos(a-0.42),y2-s*Math.sin(a-0.42)],p2=[x2-s*Math.cos(a+0.42),y2-s*Math.sin(a+0.42)];
  return h+'<polygon points="'+p22n(x2)+','+p22n(y2)+' '+p22n(p1[0])+','+p22n(p1[1])+' '+p22n(p2[0])+','+p22n(p2[1])+'" fill="'+col+'"/>';}
/* Generic x-y plot. cfg: series [{pts, shade}], xt [[x,label]], yt [[y,label]],
   xmax, ymax, xl, yl, dots, labels [{x,y,t}] */
function p22Plot(cfg){
  var W=340,H=232,L=58,R=16,T=14,B=38,PW=W-L-R,PH=H-T-B;
  function X(x){return L+PW*x/cfg.xmax;} function Y(y){return T+PH-PH*y/cfg.ymax;}
  var o="";
  (cfg.xt||[]).forEach(function(tk){o+='<line x1="'+p22n(X(tk[0]))+'" y1="'+p22n(T)+'" x2="'+p22n(X(tk[0]))+'" y2="'+p22n(T+PH)+'" stroke="#b9cdc2" stroke-width="1" stroke-dasharray="3 4"/>';
    o+=figText(X(tk[0]),T+PH+14,tk[1],11,false);});
  (cfg.yt||[]).forEach(function(tk){o+='<line x1="'+p22n(L)+'" y1="'+p22n(Y(tk[0]))+'" x2="'+p22n(L+PW)+'" y2="'+p22n(Y(tk[0]))+'" stroke="#b9cdc2" stroke-width="1" stroke-dasharray="3 4"/>';
    o+=figText(L-6,Y(tk[0]),tk[1],11,false,"end");});
  o+=p22Arrow(L,T+PH,L+PW,T+PH,1.8)+p22Arrow(L,T+PH,L,T,1.8);
  o+=figText(L+PW/2,H-4,cfg.xl||"",12,true)+figText(14,T+PH/2,cfg.yl||"",12,true);
  var series=cfg.series||(cfg.pts?[{pts:cfg.pts,shade:cfg.shade}]:[]);
  series.forEach(function(s){
    var path=s.pts.map(function(p,i){return (i?"L":"M")+p22n(X(p[0]))+" "+p22n(Y(p[1]));}).join(" ");
    if(s.shade){var fp=s.pts.map(function(p){return p22n(X(p[0]))+","+p22n(Y(p[1]));}).join(" ");
      o+='<polygon points="'+p22n(X(s.pts[0][0]))+','+p22n(Y(0))+' '+fp+' '+p22n(X(s.pts[s.pts.length-1][0]))+','+p22n(Y(0))+'" fill="'+P22_SHADE+'"/>';}
    o+='<path d="'+path+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.4"/>';
    if(cfg.dots)s.pts.forEach(function(p){o+='<circle cx="'+p22n(X(p[0]))+'" cy="'+p22n(Y(p[1]))+'" r="3.4" fill="'+P22_INK+'"/>';});
  });
  (cfg.markPts||[]).forEach(function(p){o+='<circle cx="'+p22n(X(p[0]))+'" cy="'+p22n(Y(p[1]))+'" r="3.4" fill="'+P22_INK+'"/>';});
  (cfg.labels||[]).forEach(function(lb){o+=figText(X(lb.x),Y(lb.y),lb.t,11,false,lb.anchor||"middle");});
  return figSVG(W,H,o,"Graph diagram",{maxW:360});
}
/* Signed number line for collinear legs. legs: [{v (signed), t (label)}].
   pos and neg name the two directions (positive direction first). */
function p22Collinear(legs,pos,neg,start,note){
  var cums=[start||0]; legs.forEach(function(l){cums.push(cums[cums.length-1]+l.v);});
  var lo=Math.min.apply(null,cums.concat([0])),hi=Math.max.apply(null,cums.concat([0]));
  if(hi-lo<1){hi+=1;lo-=1;}
  var pad=(hi-lo)*0.14; lo-=pad; hi+=pad;
  var W=340,H=64+legs.length*34+(note?16:0),L=26,R=26,AX=H-30-(note?16:0);
  function X(v){return L+(W-L-R)*(v-lo)/(hi-lo);}
  var o="";
  if(note)o+=figText(W/2,H-8,note,11,false);
  o+=p22Arrow(L,AX,W-8,AX,1.8);
  o+=figText(W-10,AX-12,pos,11,true,"end")+figText(10,AX-12,neg,11,true,"start");
  var seen={};
  cums.forEach(function(c){var k=Math.round(c*1000); if(seen[k])return; seen[k]=1;
    o+=figLine(X(c),AX-5,X(c),AX+5,{w:2})+figText(X(c),AX+16,gF(c),11,false);});
  legs.forEach(function(l,i){var y=26+i*34,x1=X(cums[i]),x2=X(cums[i+1]);
    o+=p22Arrow(x1,y,x2,y,2.4,i%2?P22_ALT:P22_ACC);
    o+=figText((x1+x2)/2,y-13,l.t,11,false);});
  return figSVG(W,H,o,"Number line diagram",{maxW:360});
}
/* Position line with an origin: a start west of the origin and an end east. */
function p22PosLine(west,east){
  var legs=[{v:west+east,t:"start "+gF(-west)+" m to end "+gF(east)+" m"}];
  return p22Collinear(legs,"east","west",-west,null);
}
/* Horizontal vector lanes, one arrow per lane, from a shared origin. */
function p22VecLanes(lanes){
  var mx=1; lanes.forEach(function(l){mx=Math.max(mx,Math.abs(l.v));});
  var W=340,H=lanes.length*46+10,OX=178;
  var o="";
  lanes.forEach(function(l,i){var y=26+i*46,len=104*Math.abs(l.v)/mx,dir=l.east?1:-1;
    o+=figText(10,y-12,l.t,11,false,"start");
    o+=figLine(20,y+8,W-20,y+8,{w:1,dash:"",col:"#b9cdc2"});
    o+=p22Arrow(OX,y+8,OX+dir*len,y+8,2.6,P22_ACC);});
  return figSVG(W,H,o,"Vector diagram",{maxW:360});
}
/* Free body style diagram. forces: [{dx,dy,len,t,oy,alt}] directions in
   screen units; lengths scale to the largest force when values are given. */
function p22FBD(forces,objLabel){
  var W=340,H=210,CX=170,CY=102,mx=1;
  forces.forEach(function(f){if(f.len)mx=Math.max(mx,f.len);});
  var o=figRect(CX-32,CY-21,64,42,{fill:"#ffffff"});
  if(objLabel)o+=figText(CX,CY,objLabel,11,true);
  forces.forEach(function(f){var len=f.len?30+52*f.len/mx:56;
    var ux=f.dx,uy=f.dy,n=Math.sqrt(ux*ux+uy*uy)||1; ux/=n; uy/=n;
    var oy=f.oy||0,x1=CX+ux*34,y1=CY+uy*23+oy,x2=CX+ux*(34+len),y2=CY+uy*(23+len)+oy;
    if(ux!==0){y1=CY+oy;y2=CY+oy;x1=CX+ux*32;}
    if(uy!==0){x1=CX;x2=CX;}
    o+=p22Arrow(x1,y1,x2,y2,2.4,f.alt?P22_ALT:P22_ACC);
    o+=figText(x2+ux*8,y2+uy*14+(ux!==0?-10:0),f.t,11,false,ux>0?"start":(ux<0?"end":"middle"));});
  return figSVG(W,H,o,"Force diagram",{maxW:360});
}
/* Single angled vector with dashed component guides. */
function p22VecAng(flabel,ang){
  var W=340,H=210,OX=70,OY=168,LEN=190,rad=ang*Math.PI/180;
  var ex=OX+LEN*Math.cos(rad),ey=OY-LEN*Math.sin(rad);
  var o=figLine(OX,OY,ex,OY,{w:1.4,dash:true})+figLine(ex,OY,ex,ey,{w:1.4,dash:true});
  o+=figLine(OX,OY,OX+LEN+34,OY,{w:1.4,dash:true});
  o+=p22Arrow(OX,OY,ex,ey,2.6);
  o+=figText((OX+ex)/2+16,(OY+ey)/2-10,flabel,12,true);
  o+='<path d="M '+p22n(OX+44)+' '+p22n(OY)+' A 44 44 0 0 0 '+p22n(OX+44*Math.cos(rad))+' '+p22n(OY-44*Math.sin(rad))+'" fill="none" stroke="'+P22_INK+'" stroke-width="1.6"/>';
  o+=figText(OX+62,OY-14,ang+"\u00B0",12,false);
  return figSVG(W,H,o,"Angled force diagram",{maxW:360});
}
/* Two angled pulls, one north of east and one south of east. */
function p22VecPair(f1,a1,f2,a2){
  var W=340,H=230,OX=60,OY=115,LEN=150;
  var r1=a1*Math.PI/180,r2=a2*Math.PI/180;
  var e1=[OX+LEN*Math.cos(r1),OY-LEN*Math.sin(r1)],e2=[OX+LEN*Math.cos(r2),OY+LEN*Math.sin(r2)];
  var o=figLine(OX,OY,OX+LEN+52,OY,{w:1.4,dash:true})+figText(OX+LEN+58,OY,"east",11,true,"start");
  o+=p22Arrow(OX,OY,e1[0],e1[1],2.6)+p22Arrow(OX,OY,e2[0],e2[1],2.6,P22_ALT);
  o+=figText(e1[0],e1[1]-14,f1+" at "+a1+"\u00B0 north of east",11,false);
  o+=figText(e2[0],e2[1]+16,f2+" at "+a2+"\u00B0 south of east",11,false);
  return figSVG(W,H,o,"Two angled forces diagram",{maxW:360});
}
/* Box on a floor with an angled rope pull (mode pull) or an angled push
   (mode push). fricLabel, when given, adds an unvalued friction arrow. */
function p22AngScene(flabel,ang,mode,fricLabel){
  var W=340,H=205,BX=140,BY=118,BW=74,BH=44,rad=ang*Math.PI/180;
  var o=figLine(24,BY+BH,316,BY+BH,{w:2.4});
  for(var gx=34;gx<316;gx+=18)o+=figLine(gx,BY+BH,gx-8,BY+BH+8,{w:1});
  o+=figRect(BX,BY,BW,BH,{fill:"#ffffff"});
  if(mode==="push"){
    var sx=BX-96*Math.cos(rad),sy=BY-96*Math.sin(rad);
    o+=p22Arrow(sx,sy,BX+6,BY+10,2.6);
    o+=figText(sx-4,sy-14,flabel+" at "+ang+"\u00B0 below horizontal",11,false,"end");
  }else{
    var ex=BX+BW+96*Math.cos(rad),ey=BY+6-96*Math.sin(rad);
    o+=figLine(BX+BW,BY+10,ex,ey,{w:2})+p22Arrow(BX+BW,BY+10,ex,ey,2.6);
    o+=figText(ex-6,ey-14,flabel+" at "+ang+"\u00B0",11,false,"end");
  }
  if(fricLabel)o+=p22Arrow(BX+8,BY+BH-6,BX-52,BY+BH-6,2.2,P22_ALT)+figText(BX-56,BY+BH-18,fricLabel,11,false,"end");
  return figSVG(W,H,o,"Angled force scene diagram",{maxW:360});
}
/* Simple scenes for the free body diagram choice entry: the setting only,
   with no force arrows, because the force list is what the question asks. */
function p22Scene(kind){
  var W=340,H=190,o="";
  if(kind==="book"){
    o+=figLine(30,140,310,140,{w:2.4})+figRect(128,108,84,32,{fill:"#ffffff"})+figText(170,124,"book",12,true);
  }else if(kind==="puck"){
    o+=figLine(30,140,310,140,{w:2.4})+'<ellipse cx="170" cy="132" rx="34" ry="10" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
    o+=p22Arrow(120,96,220,96,2.2,P22_ALT)+figText(170,80,"slides east",11,false);
  }else if(kind==="crate"){
    o+=figLine(30,140,310,140,{w:2.4})+figRect(128,100,84,40,{fill:"#ffffff"})+figText(170,120,"crate",12,true);
    o+=figLine(212,112,282,112,{w:2})+figText(268,98,"rope",11,false);
  }else if(kind==="ball"){
    o+='<circle cx="170" cy="70" r="18" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
    o+=figLine(170,96,170,140,{w:1.6,dash:true})+p22Arrow(170,140,170,158,2,P22_ALT)+figText(196,140,"falling",11,false,"start");
    o+=figLine(60,168,280,168,{w:2.4});
  }else if(kind==="bucket"){
    o+=figLine(90,26,250,26,{w:2.4})+figLine(170,26,170,84,{w:2});
    o+=figRect(144,84,52,40,{fill:"#ffffff"})+figText(170,104,"bucket",11,true);
  }
  return figSVG(W,H,o,"Scene diagram",{maxW:360});
}
function p22Connected(m1,m2,flabel){
  var W=340,H=170,o=figLine(20,132,320,132,{w:2.4});
  o+=figRect(52,88,72,44,{fill:"#ffffff"})+figText(88,110,m1,12,true);
  o+=figLine(124,110,168,110,{w:2});
  o+=figRect(168,88,72,44,{fill:"#ffffff"})+figText(204,110,m2,12,true);
  o+=p22Arrow(240,110,308,110,2.6)+figText(292,92,flabel,12,true,"end");
  return figSVG(W,H,o,"Connected crates diagram",{maxW:360});
}
function p22Atwood(mh,ml){
  var W=340,H=215,o="";
  o+='<circle cx="170" cy="42" r="17" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
  o+=figLine(170,25,170,8,{w:2.4})+figLine(120,8,220,8,{w:2.4});
  o+='<path d="M 153 42 L 153 108 M 187 42 L 187 84" stroke="'+P22_INK+'" stroke-width="2" fill="none"/>';
  o+=figRect(122,108,62,46,{fill:"#ffffff"})+figText(153,131,mh,12,true);
  o+=figRect(156,84,62,46,{fill:"#ffffff"});
  o+=figText(187,107,ml,12,true);
  o+=figText(88,131,"heavier",11,false)+figText(252,107,"lighter",11,false);
  return figSVG(W,H,o,"Atwood machine diagram",{maxW:360});
}
function p22Elevator(mlabel,alabel,up){
  var W=340,H=215,o="";
  o+=figRect(112,18,116,178,{fill:"none"});
  o+='<circle cx="170" cy="86" r="13" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
  o+=figLine(170,99,170,140,{w:2})+figLine(170,112,146,126,{w:2})+figLine(170,112,194,126,{w:2});
  o+=figLine(170,140,152,168,{w:2})+figLine(170,140,188,168,{w:2});
  o+=figRect(140,168,60,10,{fill:P22_SHADE})+figText(170,206,mlabel,11,true);
  var ay=up?70:150;
  o+=up?p22Arrow(262,150,262,70,2.6):p22Arrow(262,70,262,150,2.6);
  o+=figText(262,ay-22,"a = "+alabel,11,true);
  o+=figText(262,196,"elevator",11,false);
  return figSVG(W,H,o,"Elevator diagram",{maxW:360});
}
function p22Pendulum(dhlabel,mlabel){
  var W=340,H=215,o="";
  o+=figLine(120,18,220,18,{w:2.6});
  var px=170,py=18,L=118,a=0.72;
  var rx=px+L*Math.sin(a),ry=py+L*Math.cos(a);
  o+=figLine(px,py,px,py+L,{w:1.4,dash:true});
  o+='<circle cx="'+p22n(px)+'" cy="'+p22n(py+L)+'" r="15" fill="none" stroke="'+P22_INK+'" stroke-width="1.6" stroke-dasharray="4 3"/>';
  o+=figLine(px,py,rx,ry,{w:2});
  o+='<circle cx="'+p22n(rx)+'" cy="'+p22n(ry)+'" r="16" fill="#ffffff" stroke="'+P22_INK+'" stroke-width="2"/>';
  o+=figText(rx,ry,mlabel,10,true);
  o+=figLine(rx,ry,296,ry,{w:1.2,dash:true})+figLine(px,py+L,296,py+L,{w:1.2,dash:true});
  o+=p22Arrow(296,ry,296,py+L,1.8)+figText(302,(ry+py+L)/2,dhlabel,11,false,"start");
  o+=figText(px-8,py+L+22,"lowest position",10,false,"end");
  return figSVG(W,H,o,"Pendulum diagram",{maxW:360});
}
function p22Incline(hlabel){
  var W=340,H=200,o="";
  o+=figLine(50,168,300,168,{w:2.4})+figLine(50,168,50,52,{w:2})+figLine(50,52,300,168,{w:2.4});
  o+=p22Arrow(56,52,56,168,1.8)+figText(38,110,hlabel,12,true,"end");
  o+=figRect(66,30,40,24,{fill:"#ffffff"})+figText(86,20,"sled",11,false);
  o+=figText(210,186,"bottom (reference level)",11,false);
  return figSVG(W,H,o,"Slope diagram",{maxW:360});
}
/* Horizontal spring scene. xlabel labels the stretch or displacement
   bracket, flabel labels the force arrow (or "?" when it is asked). */
function p22Spring(xlabel,flabel){
  var W=340,H=170,o="";
  o+=figRect(28,44,10,86,{fill:P22_SHADE})+figLine(20,150,320,150,{w:2.4});
  var path="M 38 92 ",x=38;
  for(var i=0;i<7;i++){x+=13;path+="L "+x+" "+(i%2?74:110)+" ";}
  path+="L 150 92";
  o+='<path d="'+path+'" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
  o+=figRect(150,66,58,52,{fill:"#ffffff"});
  o+=figLine(122,44,122,132,{w:1.4,dash:true})+figText(122,32,"equilibrium",10,false);
  o+=figLine(122,140,208,140,{w:1.6})+figLine(122,134,122,146,{w:1.6})+figLine(208,134,208,146,{w:1.6});
  o+=figText(165,158,xlabel,11,true);
  if(flabel)o+=p22Arrow(208,92,272,92,2.4)+figText(262,74,flabel,12,true,"end");
  return figSVG(W,H,o,"Spring diagram",{maxW:360});
}
/* Transverse wave train. totalCycles cycles are drawn; a bracket spans the
   first bracketCycles cycles (or the whole train when bracketCycles is 0). */
function p22WaveTrain(totalCycles,bracketCycles,bracketLabel,opts){
  opts=opts||{};
  var W=340,H=185,amp=opts.asym?36:30,tamp=opts.asym?9:30;
  var x0=22,x1=318,y0=92,pts=[];
  for(var i=0;i<=160;i++){var u=i/160,ph=u*totalCycles*2*Math.PI,s=Math.sin(ph);
    pts.push([x0+(x1-x0)*u,y0-(s>=0?amp*s:tamp*s)]);}
  var o=figLine(x0,y0,x1,y0,{w:1.2,dash:true});
  o+='<path d="'+pts.map(function(p,i){return (i?"L":"M")+p22n(p[0])+" "+p22n(p[1]);}).join(" ")+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.4"/>';
  if(opts.rest)o+=figText(x1-2,y0+16,"rest position",10,false,"end");
  var bc=bracketCycles||totalCycles;
  if(bracketLabel){var bx1=x0+(x1-x0)*bc/totalCycles,by=30;
    o+=figLine(x0,by,x0,by+10,{w:1.6})+figLine(bx1,by,bx1,by+10,{w:1.6})+figLine(x0,by+5,bx1,by+5,{w:1.6});
    o+=figText((x0+bx1)/2,by-8,bracketLabel,12,true);}
  return figSVG(W,H,o,"Wave diagram",{maxW:360});
}
/* Longitudinal wave: vertical coil lines, clustered at compressions. */
function p22Longit(bracket){
  var W=340,H=160,o="",xs=[];
  var centres=[70,170,270];
  centres.forEach(function(c){[-14,-7,0,7,14].forEach(function(d){xs.push(c+d);});});
  [118,218,314].forEach(function(c){xs.push(c);});
  xs.sort(function(a,b){return a-b;});
  xs.forEach(function(x){o+=figLine(x,52,x,118,{w:1.8});});
  o+=figText(70,138,"compression",10,false)+figText(170,138,"compression",10,false);
  if(bracket){o+=figLine(70,26,70,36,{w:1.6})+figLine(170,26,170,36,{w:1.6})+figLine(70,31,170,31,{w:1.6});
    o+=figText(120,18,"?",13,true);}
  return figSVG(W,H,o,"Longitudinal wave diagram",{maxW:360});
}
/* Two pulses on a rope moving toward each other. pulses: [{h,t,dir}] with
   h in cm as stated in the stem (sign gives crest or trough). */
function p22Pulses(pulses){
  var W=340,H=185,y0=104,o=figLine(18,y0,322,y0,{w:1.8});
  var spots=[105,235];
  pulses.forEach(function(p,i){var cx=spots[i],hh=p.h*7;
    o+='<path d="M '+p22n(cx-34)+' '+y0+' L '+p22n(cx)+' '+p22n(y0-hh)+' L '+p22n(cx+34)+' '+y0+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.4"/>';
    o+=p22Arrow(cx-22*p.dir,y0-52,cx+22*p.dir,y0-52,2,P22_ALT);
    o+=figText(cx,y0-hh+(p.h>=0?-14:20),p.t,11,false);});
  return figSVG(W,H,o,"Pulses on a rope diagram",{maxW:360});
}
function p22PulseEnd(kind){
  var W=340,H=185,y0=104,o=figLine(18,y0,268,y0,{w:1.8});
  o+='<path d="M 102 '+y0+' L 140 '+p22n(y0-38)+' L 178 '+y0+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.4"/>';
  o+=p22Arrow(96,58,150,58,2,P22_ALT)+figText(120,44,"pulse",11,false);
  if(kind==="fixed"){
    o+=figRect(268,44,10,120,{fill:P22_SHADE})+figText(290,170,"fixed end (wall)",10,false);
  }else{
    o+=figLine(278,36,278,164,{w:2.6})+'<circle cx="268" cy="'+y0+'" r="9" fill="none" stroke="'+P22_INK+'" stroke-width="2"/>';
    o+=figText(292,170,"free end (ring on a post)",10,false);
  }
  return figSVG(W,H,o,"Pulse at the end of a rope diagram",{maxW:360});
}
function p22StandString(n,llabel){
  var W=340,H=180,x0=34,x1=306,y0=92,pts=[],env=[];
  for(var i=0;i<=160;i++){var u=i/160;pts.push([x0+(x1-x0)*u,y0-34*Math.sin(u*n*Math.PI)]);
    env.push([x0+(x1-x0)*u,y0+34*Math.sin(u*n*Math.PI)]);}
  var o=figRect(24,58,10,68,{fill:P22_SHADE})+figRect(306,58,10,68,{fill:P22_SHADE});
  o+='<path d="'+pts.map(function(p,i){return (i?"L":"M")+p22n(p[0])+" "+p22n(p[1]);}).join(" ")+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.2"/>';
  o+='<path d="'+env.map(function(p,i){return (i?"L":"M")+p22n(p[0])+" "+p22n(p[1]);}).join(" ")+'" fill="none" stroke="'+P22_INK+'" stroke-width="1.2" stroke-dasharray="4 3"/>';
  o+=figLine(x0,146,x1,146,{w:1.6})+figLine(x0,140,x0,152,{w:1.6})+figLine(x1,140,x1,152,{w:1.6});
  o+=figText((x0+x1)/2,162,llabel,12,true);
  o+=figText((x0+x1)/2,26,"harmonic "+n,11,false);
  return figSVG(W,H,o,"Standing wave on a string diagram",{maxW:360});
}
/* Air column. kind "open": mode is the resonance number (antinodes at both
   ends). kind "closed": mode is the odd quarter wave count (node at the
   closed end, antinode at the open end). */
function p22Column(kind,mode,llabel,modelabel){
  var W=340,H=180,x0=52,x1=296,y0=88,pts=[];
  for(var i=0;i<=140;i++){var u=i/140;
    var v=kind==="open"?Math.cos(u*mode*Math.PI):Math.sin(u*mode*Math.PI/2);
    pts.push([x0+(x1-x0)*u,y0-26*v]);}
  var o="";
  if(kind==="closed")o+=figRect(x0-10,58,10,60,{fill:P22_SHADE});
  o+=figLine(x0,58,x1,58,{w:2.2})+figLine(x0,118,x1,118,{w:2.2});
  if(kind==="open")o+=figLine(x1,58,x1,118,{w:1.2,dash:true});
  o+='<path d="'+pts.map(function(p,i){return (i?"L":"M")+p22n(p[0])+" "+p22n(p[1]);}).join(" ")+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.2"/>';
  o+=figLine(x0,142,x1,142,{w:1.6})+figLine(x0,136,x0,148,{w:1.6})+figLine(x1,136,x1,148,{w:1.6});
  o+=figText((x0+x1)/2,160,llabel,12,true);
  o+=figText((x0+x1)/2,32,modelabel,11,false);
  o+=figText(kind==="closed"?x0-16:x0-30,44,kind==="closed"?"closed":"open",10,false);
  o+=figText(x1+22,44,"open",10,false);
  return figSVG(W,H,o,"Air column diagram",{maxW:360});
}
function p22TwoColumns(l1,l2){
  var W=340,H=190,o="";
  o+=figRect(70,58,44,84,{fill:"none"})+figRect(70,58,44,10,{fill:P22_SHADE});
  o+=figRect(220,34,44,108,{fill:"none"})+figRect(220,34,44,10,{fill:P22_SHADE});
  o+=figText(92,162,"first resonance",10,false)+figText(92,178,l1,11,true);
  o+=figText(242,162,"next resonance",10,false)+figText(242,178,l2,11,true);
  o+=figText(170,20,"closed air column",11,false);
  return figSVG(W,H,o,"Resonance column diagram",{maxW:360});
}
/* Double slit schematic (not to scale): slit separation d, screen
   distance L, fringe offset x on the screen for bright fringe m. */
function p22Slit(dlabel,llabel,xlabel,m){
  var W=340,H=200,o="";
  o+=p22Arrow(18,100,104,100,2)+figText(56,84,"light",11,false);
  o+=figLine(120,34,120,166,{w:3});
  o+='<rect x="114" y="82" width="12" height="10" fill="#ffffff"/>'+'<rect x="114" y="108" width="12" height="10" fill="#ffffff"/>';
  o+=figLine(140,87,140,113,{w:1.4})+p22Arrow(140,87,140,96,1.4)+p22Arrow(140,113,140,104,1.4);
  o+=figText(160,100,"d = "+dlabel,11,false,"start");
  o+=figLine(120,182,300,182,{w:1.6})+figLine(120,176,120,188,{w:1.6})+figLine(300,176,300,188,{w:1.6});
  o+=figText(210,196,"L = "+llabel,11,true);
  o+=figLine(300,34,300,166,{w:3});
  o+=figLine(120,100,300,100,{w:1.2,dash:true});
  o+='<circle cx="300" cy="100" r="3.4" fill="'+P22_INK+'"/>';
  o+=figText(292,92,"central maximum",10,false,"end");
  var fy=100-34;
  o+='<circle cx="300" cy="'+fy+'" r="3.4" fill="'+P22_ALT+'"/>';
  o+=figText(292,fy-12,"bright fringe "+m,10,false,"end");
  o+=figLine(316,100,316,fy,{w:1.6})+figText(322,83,"x = "+xlabel,11,false,"start");
  o+=figText(210,20,"not to scale",10,false);
  return figSVG(W,H,o,"Double slit diagram",{maxW:360});
}
/* Refraction at a flat boundary. Angles are degrees from the normal.
   The refracted label is supplied by the caller ("?" when it is asked). */
function p22Refract(med1,med2,th1label,th1,th2label,th2){
  var W=340,H=215,CX=170,CY=104,o="";
  o+=figRect(24,24,292,180,{fill:"none"});
  o+=figLine(24,CY,316,CY,{w:2.4});
  o+=figLine(CX,32,CX,196,{w:1.4,dash:true})+figText(CX+8,40,"normal",10,false,"start");
  o+=figText(36,44,med1,12,true,"start")+figText(36,196-24,med2,12,true,"start");
  var r1=th1*Math.PI/180,L1=86;
  var ix=CX-L1*Math.sin(r1),iy=CY-L1*Math.cos(r1);
  o+=p22Arrow(ix,iy,CX,CY,2.6);
  /* Angle arcs from the normal to each ray, November 24, 2026 (Report a Problem,
     u4-89-snell-angle): the arcs and the labels on the bisectors make it visually
     explicit that both angles are measured from the normal, not from the surface. */
  o+='<path d="M '+p22n(CX)+' '+p22n(CY-34)+' A 34 34 0 0 0 '+p22n(CX-34*Math.sin(r1))+' '+p22n(CY-34*Math.cos(r1))+'" fill="none" stroke="'+P22_INK+'" stroke-width="1.2"/>';
  o+=figText(CX-52*Math.sin(r1/2),CY-52*Math.cos(r1/2)+4,th1label,12,true,"middle");
  var r2=th2*Math.PI/180,L2=80;
  var ex=CX+L2*Math.sin(r2),ey=CY+L2*Math.cos(r2);
  o+=p22Arrow(CX,CY,ex,ey,2.6,P22_ALT);
  o+='<path d="M '+p22n(CX)+' '+p22n(CY+30)+' A 30 30 0 0 0 '+p22n(CX+30*Math.sin(r2))+' '+p22n(CY+30*Math.cos(r2))+'" fill="none" stroke="'+P22_INK+'" stroke-width="1.2"/>';
  o+=figText(CX+52*Math.sin(r2/2),CY+52*Math.cos(r2/2)+4,th2label,12,true,"middle");
  return figSVG(W,H,o,"Refraction diagram",{maxW:360});
}
/* Motion graph shapes for the bridging description entry. */
function p22Shape(kind,note){
  var W=340,H=200,L=52,B=158,T=26,R=312;
  var o=p22Arrow(L,B,R,B,1.8)+p22Arrow(L,B,L,T,1.8);
  o+=figText((L+R)/2,186,"time",11,true)+figText(20,(T+B)/2,"distance",11,true);
  var path="";
  if(kind==="line")path="M "+L+" 132 L "+R+" 44";
  else if(kind==="flat")path="M "+L+" 84 L "+R+" 84";
  else if(kind==="riseflat")path="M "+L+" 132 L 150 74 L 208 74 L "+R+" 34";
  else if(kind==="fall")path="M "+L+" 44 L "+R+" 132";
  else path="M "+L+" 140 C 190 132, 250 104, "+R+" 36";
  o+='<path d="'+path+'" fill="none" stroke="'+P22_ACC+'" stroke-width="2.4"/>';
  if(note)o+=figText((L+R)/2,20,note,11,false);
  return figSVG(W,H,o,"Distance time graph diagram",{maxW:360});
}
/* Energy bar chart (Tranche 6, Nov 2026). bars: [{t (category label),
   v (numeric value, sets the height), vl (value label printed above the
   bar)}]. Heights are proportional to the values. Callers pass only
   values the stem itself states, so the chart never displays a computed
   answer or a computed remainder as a bar. */
function p22Bars(bars){
  var W=340,H=212,BASE=164,MAXH=112,mx=0;
  bars.forEach(function(b){mx=Math.max(mx,b.v);});
  var cols=[P22_ACC,P22_ALT,"#476b8a"];
  var o=figText(22,18,"energy (J)",11,true,"start");
  var slot=(W-76)/bars.length,bw=Math.min(88,slot*0.52);
  bars.forEach(function(b,i){
    var cx=48+slot*i+slot/2,bh=MAXH*b.v/mx;
    o+='<rect x="'+p22n(cx-bw/2)+'" y="'+p22n(BASE-bh)+'" width="'+p22n(bw)+'" height="'+p22n(bh)+'" fill="'+cols[i%3]+'" stroke="'+P22_INK+'" stroke-width="1.6"/>';
    o+=figText(cx,BASE-bh-12,b.vl,12,true);
    o+=figText(cx,BASE+17,b.t,11,false);
  });
  o+=figLine(30,BASE,324,BASE,{w:2});
  return figSVG(W,H,o,"Energy bar chart: bar heights are proportional to the energy values labelled, which are the values stated in the question",{maxW:360});
}
/* Ramp and incline diagram (Tranche 6, Nov 2026). cfg: hLabel (label for
   the full height bracket), h and h2 with h2Label (a second, lower point
   on the slope, its height bracket drawn at the right), sLabel (label
   along the slope), ref (mark the bottom as the reference level).
   When cfg.s is given and longer than cfg.h, the slope is drawn to
   scale from the draw's own height and slope length; otherwise the
   slope shape is the bank's standard schematic (as in p22Incline) and
   only the labels carry the draw's values. The unknown a question asks
   for is never encoded: a caller asking for a height passes "?" as its
   label and no s, so the shape stays schematic. */
function p22Ramp(cfg){
  var W=340,H=200,GY=168,TX=66,Hpx=110,RUN=222,toScale=false;
  if(cfg.h&&cfg.s&&cfg.s>cfg.h){
    var run=Math.sqrt(cfg.s*cfg.s-cfg.h*cfg.h),k=Math.min(110/cfg.h,222/run);
    Hpx=cfg.h*k; RUN=run*k; toScale=true;
  }
  var Tx=TX,Ty=GY-Hpx,Bx=TX+RUN;
  var o=figLine(26,GY,322,GY,{w:2.4});
  o+=figLine(Tx,Ty,Tx,GY,{w:1.4,dash:true});
  o+=figLine(Tx,Ty,Bx,GY,{w:2.6});
  var fx=Tx+0.10*RUN,fy=Ty+0.10*Hpx;
  o+=figRect(fx-2,fy-17,32,17,{fill:"#ffffff"});
  o+=figLine(46,Ty,46,GY,{w:1.6})+figLine(41,Ty,51,Ty,{w:1.6})+figLine(41,GY,51,GY,{w:1.6});
  o+=figText(40,(Ty+GY)/2,cfg.hLabel,12,true,"end");
  if(cfg.h2Label&&cfg.h&&cfg.h2){
    var f=(cfg.h-cfg.h2)/cfg.h,Px=Tx+RUN*f,Py=Ty+Hpx*f;
    o+='<circle cx="'+p22n(Px)+'" cy="'+p22n(Py)+'" r="3.4" fill="'+P22_INK+'"/>';
    o+=figLine(Px,Py,304,Py,{w:1.2,dash:true});
    o+=figLine(304,Py,304,GY,{w:1.6})+figLine(299,Py,309,Py,{w:1.6})+figLine(299,GY,309,GY,{w:1.6});
    o+=figText(Px-8,Py-12,cfg.h2Label,11,true,"end");
  }
  if(cfg.sLabel){
    var mxp=(Tx+Bx)/2,myp=(Ty+GY)/2,len=Math.sqrt(RUN*RUN+Hpx*Hpx);
    o+=figText(mxp+Hpx/len*17,myp-RUN/len*17,cfg.sLabel,12,true);
  }
  if(cfg.ref)o+=figText(318,190,"bottom (reference level)",10,false,"end");
  return figSVG(W,H,o,"Ramp diagram: a block at the top of a slope, with the heights and slope length labelled as in the question"+(toScale?"; the slope is drawn to scale from those values":""),{maxW:360});
}
/* Half life decay curve through the three points the stem states. */
function p22Decay(M0,T,unit){
  var pts=[];
  for(var i=0;i<=60;i++){var t=2*T*i/60;pts.push([t,M0*Math.pow(0.5,t/T)]);}
  return p22Plot({series:[{pts:pts}],dots:false,
    xt:[[0,"0"],[T,String(T)],[2*T,String(2*T)]],
    yt:[[M0/4,String(M0/4)],[M0/2,String(M0/2)],[M0,String(M0)]],
    xmax:2*T*1.12,ymax:M0*1.15,xl:"time ("+unit+")",yl:"mass (g)",
    markPts:[[0,M0],[T,M0/2],[2*T,M0/4]]});
}
