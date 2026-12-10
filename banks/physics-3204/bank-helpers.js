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

// Physics 3204 constants (data-sheet values, 3 sf house style)
var PHYS_GRAV = 6.67e-11;   // N m^2/kg^2
var PHYS_K = 8.99e9;        // N m^2/C^2
var PHYS_E = 1.60e-19;      // C, elementary charge (also J per eV)
var PHYS_H = 6.63e-34;      // J s
var PHYS_ME = 9.11e-31;     // kg, electron mass
var PHYS_MP = 1.67e-27;     // kg, proton mass
var PHYS_C = 3.00e8;        // m/s
var PHYS_G = 9.8;           // m/s^2

// ============================================================================
// Physics 3204 diagram figures (Phase C pass, Nov 2026)
// Original code-generated SVG drawings. Every figure is built inside the
// entry's own generator from that draw's values (the values recorded in
// _p, or the generator locals that feed _p), never from hardcoded numbers.
// The unknown a question asks for is labelled "?" and is never drawn to
// scale where its size or direction would give the answer away.
// No em dashes are used in any figure text.
// ============================================================================
function p32cross(cx,cy,s){s=s||5;return figLine(cx-s,cy-s,cx+s,cy+s,{col:FIG_INK,w:1.3})+figLine(cx-s,cy+s,cx+s,cy-s,{col:FIG_INK,w:1.3});}

// --- Unit 1: vectors ---
function p32figVecTri(v,th){
  var O=[64,158], L=132, rad=th*Math.PI/180, E=[O[0]+L*Math.cos(rad), O[1]-L*Math.sin(rad)];
  var s=figLine(O[0],O[1],E[0],O[1],{col:FIG_INK,w:1.6,dash:true})+figLine(E[0],O[1],E[0],E[1],{col:FIG_INK,w:1.6,dash:true});
  s+=figArrow(O[0],O[1],E[0],E[1],{col:FIG_ACC,w:2.6});
  s+=figArc(O[0],O[1],34,0,th);
  s+=figText(O[0]+52,O[1]-8,th+"\u00B0",12,true);
  s+=figText((O[0]+E[0])/2+6,(O[1]+E[1])/2-12,gF(v)+" m/s",12,true);
  s+=figText((O[0]+E[0])/2,O[1]+16,"?",13,true);
  s+=figText(O[0]-14,O[1]+4,"O",11,true);
  return figSVG(330,195,s,"Right triangle diagram: a velocity arrow at the drawn angle, with dashed east and north components",{fixed:true});
}
function p32figVecFromComp(a,b){
  var O=[216,164], sc=9.5, Wp=[O[0]-a*sc,O[1]], T=[O[0]-a*sc,O[1]-b*sc];
  var s=figLine(O[0],O[1],Wp[0],O[1],{col:FIG_INK,w:1.6,dash:true})+figLine(Wp[0],O[1],T[0],T[1],{col:FIG_INK,w:1.6,dash:true});
  s+=figArrow(O[0],O[1],T[0],T[1],{col:FIG_ACC,w:2.6});
  s+=figArc(O[0],O[1],30,90,Math.atan2(b,a)*180/Math.PI+90);
  s+=figText(O[0]-44,O[1]-16,"?",13,true);
  s+=figText((O[0]+Wp[0])/2,O[1]+16,gF(a)+" m west",11,false);
  s+=figText(Wp[0]-8,(O[1]+T[1])/2,gF(b)+" m",11,false,"end");
  s+=figText(T[0]-6,T[1]-12,"?",12,true);
  return figSVG(330,195,s,"Diagram: a displacement with a west component and a north component, and the resultant drawn dashed in direction only",{fixed:true});
}
function p32figCollinear(a,b){
  var sc=190/Math.max(a,1), S=45, E1=S+a*sc, E2=E1-b*sc;
  var s=figLine(30,118,305,118,{col:FIG_INK,w:1.2});
  s+=figArrow(S,96,E1,96,{col:FIG_ACC,w:2.4})+figText((S+E1)/2,82,gF(a)+" km east",11,true);
  s+=figArrow(E1,66,E2,66,{col:FIG_ALT,w:2.4})+figText((E1+E2)/2,52,gF(b)+" km west",11,true);
  s+=figDot(S,118,4)+figDot(E2,118,4);
  s+=figDimX(S,E2,140,"?");
  s+=figText(S,134,"start",10,false);
  return figSVG(330,165,s,"Line diagram: a boat sails east, then back west, with the net distance from the start marked as unknown",{fixed:true});
}
function p32figResultant2(a,b,unit){
  var sc=175/Math.max(a,b,1), O=[52,168], Ex=O[0]+a*sc, Ny=O[1]-b*sc;
  var s=figArrow(O[0],O[1],Ex,O[1],{col:FIG_ACC,w:2.2})+figArrow(Ex,O[1],Ex,Ny,{col:FIG_ACC,w:2.2});
  s+='<line x1="'+fmt(O[0],1)+'" y1="'+fmt(O[1],1)+'" x2="'+fmt(Ex,1)+'" y2="'+fmt(Ny,1)+'" stroke="'+FIG_ALT+'" stroke-width="2.4" stroke-dasharray="6 4"/>';
  s+=figText((O[0]+Ex)/2,O[1]+16,gF(a)+" "+unit+" east",11,false);
  s+=figText(Ex+8,(O[1]+Ny)/2,gF(b)+" "+unit+" north",11,false,"start");
  s+=figText((O[0]+Ex)/2-14,(O[1]+Ny)/2-8,"?",13,true);
  return figSVG(330,200,s,"Diagram: two perpendicular legs and the dashed resultant, whose magnitude is unknown",{fixed:true});
}
function p32figResultant3(a,b,c){
  var tot=a+c, sc=185/Math.max(tot,b,1), O=[46,168], x1=O[0]+a*sc, y1=O[1]-b*sc, x2=O[0]+tot*sc;
  var s=figArrow(O[0],O[1],x1,O[1],{col:FIG_ACC,w:2.1})+figArrow(x1,O[1],x1,y1,{col:FIG_ACC,w:2.1})+figArrow(x1,y1,x2,y1,{col:FIG_ACC,w:2.1});
  s+='<line x1="'+fmt(O[0],1)+'" y1="'+fmt(O[1],1)+'" x2="'+fmt(x2,1)+'" y2="'+fmt(y1,1)+'" stroke="'+FIG_ALT+'" stroke-width="2.4" stroke-dasharray="6 4"/>';
  s+=figText((O[0]+x1)/2,O[1]+16,gF(a)+" m",11,false)+figText(x1+8,(O[1]+y1)/2,gF(b)+" m",11,false,"start");
  s+=figText((x1+x2)/2,y1-12,gF(c)+" m",11,false)+figText((O[0]+x2)/2-12,(O[1]+y1)/2+16,"?",13,true);
  return figSVG(330,200,s,"Diagram: three legs, east then north then east, with the dashed resultant marked as unknown",{fixed:true});
}
// --- Unit 1: river and aircraft ---
function p32riverBase(){
  var s=figRect(28,58,284,96,{fill:"#dcecf5",stroke:FIG_INK});
  s+=figText(40,48,"far bank",10,false,"start")+figText(40,168,"near bank",10,false,"start");
  return s;
}
function p32figRiver(vb,vc,w,mode){
  var s=p32riverBase(), bx=110, by=154, top=58;
  if(mode==="heading"){
    s+=figArrow(bx,by,bx-42,by-78,{col:FIG_ACC,w:2.4});
    s+=figText(bx-58,by-52,gF(vb)+" m/s",11,true);
    s+=figArrow(bx,by-88,bx+62,by-88,{col:FIG_ALT,w:2.2})+figText(bx+34,by-100,gF(vc)+" m/s",11,false);
    s+='<line x1="'+bx+'" y1="'+by+'" x2="'+bx+'" y2="'+top+'" stroke="'+FIG_INK+'" stroke-width="2.2" stroke-dasharray="6 4"/>';
    s+=figArc(bx,by,30,90,122)+figText(bx-16,by-38,"?",12,true);
    s+=figDot(bx,top,4)+figText(bx+10,top-4,"dock",10,false,"start");
  } else {
    s+=figArrow(bx,by,bx,top,{col:FIG_ACC,w:2.4})+figText(bx-8,(by+top)/2,gF(vb)+" m/s",11,true,"end");
    s+=figArrow(bx,by,bx+66,by-46,{col:FIG_INK,w:2.0});
    s+=figArrow(bx,top,bx+66,top,{col:FIG_ALT,w:2.2})+figText(bx+36,top-12,gF(vc)+" m/s",11,false);
    if(mode==="resultant"){
      s+='<line x1="'+bx+'" y1="'+by+'" x2="'+fmt(bx+66,1)+'" y2="'+top+'" stroke="'+FIG_ALT+'" stroke-width="2.2" stroke-dasharray="6 4"/>';
      s+=figText(bx+52,by-58,"?",13,true);
    }
    if(mode==="time"||mode==="drift"){
      s+=figDimY(52,top,by,gF(w)+" m");
    }
    if(mode==="drift"){
      s+='<line x1="'+bx+'" y1="'+top+'" x2="'+fmt(bx+66,1)+'" y2="'+top+'" stroke="'+FIG_INK+'" stroke-width="1.6"/>';
      s+=figDot(bx+66,top,4)+figDimX(bx,bx+66,34,"?");
      s+=figText(bx,top-10,"opposite point",9,false);
    }
  }
  s+=figDot(bx,by,4.5);
  return figSVG(340,190,s,"River diagram: a boat velocity across the river, a current along the river, and the shore reference points named in the question",{fixed:true});
}
function p32figAircraft(va,vw,mode){
  var O=[86,168], s="";
  s+=figLine(30,168,310,168,{col:FIG_INK,w:1.1})+figLine(86,182,86,22,{col:FIG_INK,w:1.1});
  s+=figText(300,158,"E",11,true)+figText(96,30,"N",11,true);
  if(mode==="heading"){
    s+=figArrow(O[0],O[1],O[0]-44,O[1]-96,{col:FIG_ACC,w:2.4})+figText(O[0]-64,O[1]-58,gF(va)+" km/h",11,true);
    s+=figArrow(O[0]-44,O[1]-96,O[0]+34,O[1]-96,{col:FIG_ALT,w:2.2})+figText(O[0]+2,O[1]-108,gF(vw)+" km/h",11,false);
    s+='<line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+O[0]+'" y2="34" stroke="'+FIG_INK+'" stroke-width="2.2" stroke-dasharray="6 4"/>';
    s+=figArc(O[0],O[1],32,90,114)+figText(O[0]-18,O[1]-40,"?",12,true);
  } else {
    s+=figArrow(O[0],O[1],O[0],O[1]-104,{col:FIG_ACC,w:2.4})+figText(O[0]-10,O[1]-56,gF(va)+" km/h",11,true,"end");
    s+=figArrow(O[0],O[1]-104,O[0]+78,O[1]-104,{col:FIG_ALT,w:2.2})+figText(O[0]+42,O[1]-116,gF(vw)+" km/h",11,false);
    s+='<line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+fmt(O[0]+78,1)+'" y2="'+fmt(O[1]-104,1)+'" stroke="'+FIG_ALT+'" stroke-width="2.2" stroke-dasharray="6 4"/>';
    s+=figText(O[0]+46,O[1]-44,"?",13,true);
  }
  return figSVG(340,200,s,"Velocity triangle diagram for an aircraft in a crosswind, with the ground velocity dashed and unknown",{fixed:true});
}
function p32figRoundTrip(d,vb,vc){
  var s=figRect(28,52,284,86,{fill:"#dcecf5",stroke:FIG_INK});
  s+=figArrow(60,76,282,76,{col:FIG_ACC,w:2.4})+figText(171,62,gF(d)+" m downstream",11,true);
  s+=figArrow(282,118,60,118,{col:FIG_ALT,w:2.4})+figText(171,134,gF(d)+" m upstream",11,true);
  s+=figText(171,160,"boat "+gF(vb)+" m/s in still water, current "+gF(vc)+" m/s",11,false);
  return figSVG(340,175,s,"River diagram: a downstream leg and an equal upstream leg, with the boat speed and current speed labelled",{fixed:true});
}
// --- Unit 1: projectiles ---
function p32traj(x0,y0,x1,y1,sag){
  var mx=(x0+x1)/2, my=Math.min(y0,y1)-sag;
  return '<path d="M '+fmt(x0,1)+' '+fmt(y0,1)+' Q '+fmt(mx,1)+' '+fmt(my,1)+' '+fmt(x1,1)+' '+fmt(y1,1)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2" stroke-dasharray="6 4"/>';
}
function p32figCliff(hLabel,vLabel,rLabel,showTraj){
  var s=figRect(28,42,44,138,{fill:FIG_SHADE,stroke:FIG_INK});
  s+=figLine(28,180,318,180,{col:FIG_INK,w:2})+figText(300,194,"water",10,false);
  if(vLabel!==null&&vLabel!=="")s+=figArrow(72,42,128,42,{col:FIG_ACC,w:2.4})+figText(104,28,vLabel,11,true);
  else if(vLabel===null)s+=figArrow(72,42,112,42,{col:FIG_ACC,w:2.4});
  if(showTraj)s+=p32traj(72,42,268,180,26);
  s+=figDot(268,180,4);
  s+=figDimY(16,42,180,hLabel);
  if(rLabel!==null&&rLabel!=="")s+=figDimX(72,268,196,rLabel);
  return figSVG(330,212,s,"Cliff diagram: a horizontal launch from the top of a cliff, with the height and landing distance labelled as in the question",{fixed:true});
}
function p32figLaunch(v,th,mode){
  var s=figLine(24,182,316,182,{col:FIG_INK,w:2}), O=[58,182], rad=th*Math.PI/180, E=[O[0]+64*Math.cos(rad),O[1]-64*Math.sin(rad)];
  s+=figArrow(O[0],O[1],E[0],E[1],{col:FIG_ACC,w:2.6})+figText(E[0]+16,E[1]-8,gF(v)+" m/s",11,true);
  s+=figArc(O[0],O[1],36,0,th)+figText(O[0]+50,O[1]-10,th+"\u00B0",11,true);
  if(mode==="components"){
    s+=figLine(O[0],O[1],E[0],O[1],{col:FIG_INK,w:1.6,dash:true})+figLine(E[0],O[1],E[0],E[1],{col:FIG_INK,w:1.6,dash:true});
    s+=figText(E[0]+10,(O[1]+E[1])/2,"?",13,true,"start");
  }
  if(mode==="maxheight"){
    s+=p32traj(O[0],O[1],282,O[1],86);
    s+=figDimY(288,182-86,182,"?")+figLine(58,96,282,96,{col:FIG_INK,w:1.1,dash:true});
  }
  if(mode==="range"){
    s+=p32traj(O[0],O[1],282,O[1],86);
    s+=figDimX(O[0],282,200,"?");
  }
  return figSVG(330,216,s,"Launch diagram: a projectile launched at the drawn speed and angle, with the asked quantity marked as unknown",{fixed:true});
}
function p32figFence(v,th,d,hf){
  var s=figLine(24,182,316,182,{col:FIG_INK,w:2}), O=[58,182], rad=th*Math.PI/180, E=[O[0]+56*Math.cos(rad),O[1]-56*Math.sin(rad)];
  s+=figArrow(O[0],O[1],E[0],E[1],{col:FIG_ACC,w:2.6})+figText(E[0]+14,E[1]-6,gF(v)+" m/s",11,true);
  s+=figArc(O[0],O[1],32,0,th)+figText(O[0]+46,O[1]-8,th+"\u00B0",11,true);
  s+=figRect(238,112,7,70,{fill:FIG_ALT,stroke:FIG_INK})+figDimY(262,112,182,gF(hf)+" m");
  s+=figDimX(O[0],242,200,gF(d)+" m");
  s+=figText(242,100,"fence",10,true);
  return figSVG(330,216,s,"Diagram: a ball launched toward a fence at the drawn distance and height. No flight path is drawn, so the diagram does not show whether the ball clears the fence",{fixed:true});
}
function p32figMom2D(lab1,lab2,third){
  var s="";
  if(third){
    var C=[158,108];
    s+=figDot(C[0],C[1],5.5,{fill:FIG_ALT})+figText(C[0]+12,C[1]-14,"explosion",10,false,"start");
    s+=figArrow(C[0],C[1],C[0]+104,C[1],{col:FIG_ACC,w:2.4})+figText(C[0]+54,C[1]+18,lab1,11,true);
    s+=figArrow(C[0],C[1],C[0],C[1]-84,{col:FIG_ACC,w:2.4})+figText(C[0]-8,C[1]-44,lab2,11,true,"end");
    s+=figArrow(C[0],C[1],C[0]-74,C[1]+60,{col:FIG_ALT,w:2.4})+figText(C[0]-84,C[1]+78,third,11,true);
    return figSVG(330,196,s,"Explosion diagram: two pieces fly east and north as stated, and the third piece flies in the opposite combined direction with its speed unknown",{fixed:true});
  }
  var O=[70,164];
  s+=figArrow(O[0],O[1],O[0]+118,O[1],{col:FIG_ACC,w:2.4})+figText(O[0]+60,O[1]+18,lab1,11,true);
  s+=figArrow(O[0],O[1],O[0],O[1]-108,{col:FIG_ACC,w:2.4})+figText(O[0]-8,O[1]-58,lab2,11,true,"end");
  s+='<line x1="'+O[0]+'" y1="'+O[1]+'" x2="'+fmt(O[0]+118,1)+'" y2="'+fmt(O[1]-108,1)+'" stroke="'+FIG_ALT+'" stroke-width="2.4" stroke-dasharray="6 4"/>';
  s+=figText(O[0]+86,O[1]-62,"?",13,true);
  return figSVG(330,196,s,"Momentum diagram: perpendicular east and north momenta, with the combined direction shown dashed and its value unknown",{fixed:true});
}
// --- Unit 2: circular motion, inclines, torques ---
function p32figCircleTop(rLabel,vLabel,mLabel,withString){
  var s=figCircle(158,102,72,{fill:"none",stroke:FIG_INK,w:2.2});
  s+=figDot(158,102,3.5);
  if(withString)s+=figLine(158,102,230,102,{col:FIG_INK,w:2});
  else s+=figLine(158,102,230,102,{col:FIG_INK,w:1.5,dash:true});
  s+=figText(194,90,rLabel,11,true);
  s+=figDot(230,102,6,{fill:FIG_ACC});
  if(vLabel)s+=figArrow(230,102,230,44,{col:FIG_ACC,w:2.3})+figText(246,66,vLabel,11,true,"start");
  if(mLabel)s+=figText(230,124,mLabel,11,true);
  return figSVG(330,195,s,"Diagram of circular motion, with the radius and the values named in the question labelled",{fixed:true});
}
function p32figLoop(r,v,m,pos){
  var top=(pos==="top"), bx=164, by=top?32:176;
  var s=figCircle(164,104,72,{fill:"none",stroke:FIG_INK,w:2.4});
  s+=figLine(164,104,bx,by,{col:FIG_INK,w:1.5,dash:true})+figText(176,top?66:142,gF(r)+" m",11,true,"start");
  s+=figDot(bx,by,7,{fill:FIG_ACC});
  if(v)s+=figArrow(bx,by,bx+52,by,{col:FIG_ACC,w:2.3})+figText(bx+30,by+(top?-14:20),gF(v)+" m/s",11,true);
  if(m)s+=figText(bx-12,by+(top?-14:20),gF(m)+" kg",11,true,"end");
  s+=figLine(60,188,268,188,{col:FIG_INK,w:1.4});
  return figSVG(330,200,s,"Side view diagram of a ball at the "+pos+" of a vertical loop, with radius and speed labelled",{fixed:true});
}
function p32figDip(r,v,m){
  var s='<path d="M 52 62 A 118 118 0 0 0 276 62" fill="none" stroke="'+FIG_INK+'" stroke-width="2.6"/>';
  s+=figLine(164,52,164,170,{col:FIG_INK,w:1.4,dash:true})+figText(176,112,gF(r)+" m",11,true,"start");
  s+=figDot(164,52,3);
  s+=figDot(164,170,7,{fill:FIG_ACC});
  s+=figArrow(164,170,222,170,{col:FIG_ACC,w:2.3})+figText(198,156,gF(v)+" m/s",11,true);
  if(m)s+=figText(164,192,gF(m)+" kg",11,true);
  return figSVG(330,204,s,"Side view diagram of the bottom of a bowl shaped dip, with radius, speed and mass labelled",{fixed:true});
}
function p32figCrestDip(kind){
  var s="";
  if(kind==="loop"){
    s+=figCircle(165,98,62,{fill:"none",stroke:FIG_INK,w:2.6})+figDot(165,36,7,{fill:FIG_ACC})+figArrow(165,36,215,36,{col:FIG_ACC,w:2.2});
    s+=figText(165,182,"top of the loop, at the minimum speed",10,false);
    return figSVG(330,195,s,"Diagram: a car at the top of a vertical loop at the minimum speed named in the question",{fixed:true});
  }
  if(kind==="crest")s+='<path d="M 40 150 A 150 150 0 0 1 290 150" fill="none" stroke="'+FIG_INK+'" stroke-width="2.6"/>';
  else if(kind==="dip")s+='<path d="M 40 60 A 150 150 0 0 0 290 60" fill="none" stroke="'+FIG_INK+'" stroke-width="2.6"/>';
  else s+=figLine(40,130,290,130,{col:FIG_INK,w:2.6});
  var cy=(kind==="crest")?58:(kind==="dip")?168:118;
  s+=figDot(165,cy,7,{fill:FIG_ACC})+figArrow(165,cy,215,cy,{col:FIG_ACC,w:2.2});
  return figSVG(330,195,s,"Road profile diagram named in the question, with a vehicle at the named point",{fixed:true});
}
function p32figBanked(v,r){
  var s=figLine(46,168,286,168,{col:FIG_INK,w:1.4});
  s+=figLine(66,150,272,74,{col:FIG_INK,w:2.8});
  s+=figLine(240,168,272,168,{col:FIG_INK,w:1.3,dash:true})+figLine(240,168,272,74,{col:FIG_INK,w:1.1,dash:true});
  s+=figArc(240,168,34,0,20)+figText(212,158,"?",13,true);
  s+=figCircle(178,104,9,{fill:FIG_SHADE,stroke:FIG_INK});
  s+=figText(90,44,"speed "+gF(v)+" m/s",11,true,"start")+figText(90,62,"curve radius "+gF(r)+" m",11,false,"start");
  return figSVG(330,185,s,"Cross section diagram of a banked curve. The banking angle is the unknown and the slope is drawn schematically, not to scale",{fixed:true});
}
function p32figIncline(ang,mLabel,extra){
  var rad=ang*Math.PI/180, x2=292, y2=178-218*Math.tan(rad); if(y2<52)y2=52;
  var s=figLine(36,178,x2,178,{col:FIG_INK,w:1.6})+figLine(36,178,x2,y2,{col:FIG_INK,w:2.6})+figLine(x2,178,x2,y2,{col:FIG_INK,w:1.2});
  s+=figArc(36,178,40,0,ang)+figText(84,166,ang+"\u00B0",11,true);
  var bx=36+(x2-36)*0.52, by=178-(178-y2)*0.52;
  s+='<g transform="rotate('+(-ang)+' '+fmt(bx,1)+' '+fmt(by,1)+')">'+figRect(bx-17,by-30,34,20,{fill:FIG_SHADE,stroke:FIG_INK})+'</g>';
  if(mLabel)s+=figText(bx+2,by-44,mLabel,11,true);
  if(extra==="components"){
    s+=figArrow(bx,by-10,bx,by+42,{col:FIG_ALT,w:2.2});
    s+='<line x1="'+fmt(bx,1)+'" y1="'+fmt(by-10,1)+'" x2="'+fmt(bx+52*Math.cos(rad),1)+'" y2="'+fmt(by-10+52*Math.sin(rad),1)+'" stroke="'+FIG_INK+'" stroke-width="2" stroke-dasharray="5 4"/>';
    s+=figText(bx+62,by+22,"?",13,true);
  }
  if(extra==="friction"){
    var ux=Math.cos(rad), uy=-Math.sin(rad);
    s+=figArrow(bx-ux*36,by-uy*36-12,bx-ux*6,by-uy*6-12,{col:FIG_ALT,w:2.2})+figText(bx-ux*44,by-uy*44-20,"friction",10,false);
    s+=figArrow(bx,by-10,bx,by+38,{col:FIG_INK,w:2.0});
  }
  if(extra==="push"){
    var ux2=Math.cos(rad), uy2=-Math.sin(rad);
    s+=figArrow(bx-ux2*58,by-uy2*58-12,bx-ux2*22,by-uy2*22-12,{col:FIG_ACC,w:2.4})+figText(bx-ux2*66,by-uy2*66-20,"push",10,false);
    s+=figArrow(bx+ux2*22,by+uy2*22-12,bx+ux2*54,by+uy2*54-12,{col:FIG_ALT,w:2.2})+figText(bx+ux2*62,by+uy2*62+2,"friction",10,false,"start");
  }
  return figSVG(330,196,s,"Incline diagram at the drawn angle, with the block and the forces named in the question",{fixed:true});
}
function p32figPulleyH(mt,mh){
  var s=figLine(30,96,238,96,{col:FIG_INK,w:2.6})+figLine(30,96,30,150,{col:FIG_INK,w:1.4})+figLine(238,96,238,150,{col:FIG_INK,w:1.4});
  s+=figRect(96,74,44,22,{fill:FIG_SHADE,stroke:FIG_INK})+figText(118,62,gF(mt)+" kg",11,true);
  s+=figCircle(244,102,10,{fill:"none",stroke:FIG_INK,w:2});
  s+=figLine(140,82,244,94,{col:FIG_INK,w:1.6})+figLine(254,102,254,140,{col:FIG_INK,w:1.6});
  s+=figRect(236,140,36,24,{fill:FIG_SHADE,stroke:FIG_INK})+figText(254,178,gF(mh)+" kg",11,true);
  s+=figText(150,40,"frictionless table",10,false);
  return figSVG(330,192,s,"Diagram: a block on a horizontal table connected over a pulley to a hanging mass, with both masses labelled",{fixed:true});
}
function p32figPulleyIncline(mi,mh,ang,mu){
  var rad=ang*Math.PI/180, x2=268, y2=178-190*Math.tan(rad); if(y2<46)y2=46;
  var s=figLine(30,178,296,178,{col:FIG_INK,w:1.6})+figLine(30,178,x2,y2,{col:FIG_INK,w:2.6});
  s+=figArc(30,178,38,0,ang)+figText(76,166,ang+"\u00B0",11,true);
  var bx=30+(x2-30)*0.42, by=178-(178-y2)*0.42;
  s+='<g transform="rotate('+(-ang)+' '+fmt(bx,1)+' '+fmt(by,1)+')">'+figRect(bx-16,by-28,32,19,{fill:FIG_SHADE,stroke:FIG_INK})+'</g>';
  s+=figText(bx,by-42,gF(mi)+" kg",11,true);
  s+=figLine(bx,by-24,x2,y2+4,{col:FIG_INK,w:1.6})+figCircle(x2+4,y2+2,9,{fill:"none",stroke:FIG_INK,w:2});
  s+=figLine(x2+13,y2+2,x2+13,y2+52,{col:FIG_INK,w:1.6})+figRect(x2-4,y2+52,34,23,{fill:FIG_SHADE,stroke:FIG_INK});
  s+=figText(x2+13,y2+90,gF(mh)+" kg",11,true);
  s+=figText(150,196,"mu_k = "+gF(mu),10,false);
  return figSVG(330,206,s,"Diagram: a block on an incline connected up the slope over a pulley to a hanging mass, with masses, angle and friction coefficient labelled",{fixed:true});
}
function p32figWrench(F,d,phi){
  var dx=70+d*300, s=figCircle(66,118,13,{fill:"none",stroke:FIG_INK,w:2.4})+figDot(66,118,3);
  s+=figLine(66,118,dx,118,{col:FIG_INK,w:3});
  s+=figDimX(66,dx,148,gF(d)+" m");
  if(phi===null){
    s+=figArrow(dx,74,dx,112,{col:FIG_ALT,w:2.5})+figText(dx+10,66,gF(F)+" N",11,true,"start");
  } else {
    var rad=phi*Math.PI/180, sx=dx+58*Math.cos(rad), sy=118-58*Math.sin(rad);
    s+=figArrow(sx,sy,dx,118,{col:FIG_ALT,w:2.5})+figText(sx+8,sy-8,gF(F)+" N",11,true,"start");
    s+=figLine(dx,118,dx+52,118,{col:FIG_INK,w:1.2,dash:true})+figArc(dx,118,38,0,phi)+figText(dx+50,96,phi+"\u00B0",11,true,"start");
  }
  return figSVG(340,168,s,"Wrench diagram: a force applied at the end of a handle at the drawn distance, and at the drawn angle where the question gives one",{fixed:true});
}
function p32figSign(L,m,d){
  var x1=64,x2=272, cmx=x1+(d/L)*(x2-x1);
  var s=figLine(40,30,296,30,{col:FIG_INK,w:2.4});
  s+=figLine(x1,30,x1,74,{col:FIG_INK,w:1.8})+figLine(x2,30,x2,74,{col:FIG_INK,w:1.8});
  s+=figRect(x1,74,x2-x1,52,{fill:FIG_SHADE,stroke:FIG_INK})+figText((x1+x2)/2,104,gF(m)+" kg sign",12,true);
  s+=figDot(cmx,100,4.5,{fill:FIG_ALT})+figLine(cmx,74,cmx,126,{col:FIG_ALT,w:1.4,dash:true});
  s+=figDimX(x1,x2,20,"span "+gF(L)+" m");
  s+=figDimX(x1,cmx,142,"centre of mass "+gF(d)+" m from left wire");
  return figSVG(340,158,s,"Diagram: a sign hanging from two vertical wires, with the span and the centre of mass position labelled",{fixed:true});
}
function p32figSeesaw(m1,d1,m2){
  var s=figLine(38,86,302,86,{col:FIG_INK,w:3});
  s+='<polygon points="170,88 154,118 186,118" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=figLine(30,118,310,118,{col:FIG_INK,w:1.4});
  var lx=170-d1*52;
  s+=figCircle(lx,66,9,{fill:FIG_SHADE,stroke:FIG_INK})+figText(lx,48,gF(m1)+" kg",11,true);
  s+=figCircle(238,66,9,{fill:FIG_SHADE,stroke:FIG_INK})+figText(238,48,gF(m2)+" kg",11,true);
  s+=figDimX(lx,170,132,gF(d1)+" m")+figDimX(170,238,132,"?");
  s+=figText(170,140,"pivot",9,false);
  return figSVG(330,150,s,"Seesaw diagram: one child at the drawn distance, the balancing distance of the second child marked as unknown",{fixed:true});
}
function p32figMetreStick(p,ms){
  var x0=42,x1=302, px=x0+p*260;
  var s=figRect(x0,82,x1-x0,16,{fill:FIG_SHADE,stroke:FIG_INK});
  [0,0.25,0.5,0.75,1].forEach(function(f){var x=x0+f*260;s+=figLine(x,82,x,92,{col:FIG_INK,w:1.2})+figText(x,72,Math.round(f*100)+" cm",9,false);});
  s+='<polygon points="'+fmt(px,1)+',100 '+fmt(px-11,1)+',124 '+fmt(px+11,1)+',124" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=figLine(x0,98,x0,122,{col:FIG_INK,w:1.6})+figRect(x0-13,122,26,18,{fill:FIG_ALT,stroke:FIG_INK})+figText(x0,154,"?",12,true);
  s+=figDot(x0+130,90,4,{fill:FIG_ALT})+figText(x0+130,112,"centre, 50 cm",9,false);
  s+=figText(220,140,"stick "+gF(ms)+" kg, pivot at "+fmt(p*100,0)+" cm",10,false);
  return figSVG(330,162,s,"Metre stick diagram: a uniform stick pivoted at the drawn mark, with a balancing mass hung at the zero end",{fixed:true});
}
function p32figBeam(L,mb,ml,x){
  var x0=52,x1=52+L*62, cx=x0+(x/L)*(x1-x0);
  var s=figLine(x0,96,x1,96,{col:FIG_INK,w:4});
  s+='<polygon points="'+x0+',100 '+(x0-12)+',124 '+(x0+12)+',124" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="'+x1+',100 '+(x1-12)+',124 '+(x1+12)+',124" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=figRect(cx-16,68,32,26,{fill:FIG_SHADE,stroke:FIG_INK})+figText(cx,56,gF(ml)+" kg crate",11,true);
  s+=figDimX(x0,cx,140,gF(x)+" m")+figDimX(x0,x1,158,gF(L)+" m");
  s+=figText((x0+x1)/2,84,"plank "+gF(mb)+" kg",10,false);
  return figSVG(340,172,s,"Beam diagram: a uniform plank on two end supports, with a crate at the drawn position",{fixed:true});
}
function p32figBridge(mb,mw){
  var s=figLine(52,100,288,100,{col:FIG_INK,w:4});
  s+='<polygon points="52,104 40,128 64,128" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+='<polygon points="288,104 276,128 300,128" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  s+=figCircle(170,66,8,{fill:FIG_SHADE,stroke:FIG_INK})+figLine(170,74,170,98,{col:FIG_INK,w:2})+figText(170,48,gF(mw)+" kg worker",11,true);
  s+=figText(170,146,"plank "+gF(mb)+" kg",11,false);
  return figSVG(330,158,s,"Bridge diagram: a uniform plank on two supports with a worker standing at its centre",{fixed:true});
}
function p32figLadder(m,ang,L){
  var rad=ang*Math.PI/180, fx=92, fy=178, tx=fx+150*Math.cos(rad), ty=fy-150*Math.sin(rad);
  var s=figLine(30,178,306,178,{col:FIG_INK,w:2})+figLine(tx+22,178,tx+22,26,{col:FIG_INK,w:2.4});
  s+=figLine(fx,fy,tx,ty,{col:FIG_INK,w:3.2});
  for(var i=1;i<=4;i++){var t=i/5;s+=figLine(fx+(tx-fx)*t,fy+(ty-fy)*t,fx+(tx-fx)*t+10,fy+(ty-fy)*t-4,{col:FIG_INK,w:1.2});}
  s+=figArc(fx,fy,36,0,ang)+figText(fx+48,fy-10,ang+"\u00B0",11,true);
  s+=figText((fx+tx)/2-16,(fy+ty)/2,gF(L)+" m, "+gF(m)+" kg",11,true,"end");
  s+=figText(tx+30,60,"smooth wall",10,false,"start");
  return figSVG(330,192,s,"Ladder diagram: a uniform ladder leaning against a smooth wall at the drawn angle, with length and mass labelled",{fixed:true});
}

// --- Unit 3: circuits ---
function p32resistorH(x,y,len,label){ // horizontal zigzag resistor centred at x,y
  var s='<polyline points="'+fmt(x-len/2,1)+','+y+' '+fmt(x-len/2+6,1)+','+y+' '+fmt(x-len/2+11,1)+','+(y-8)+' '+fmt(x-len/2+19,1)+','+(y+8)+' '+fmt(x-len/2+27,1)+','+(y-8)+' '+fmt(x-len/2+35,1)+','+(y+8)+' '+fmt(x-len/2+41,1)+','+y+' '+fmt(x+len/2,1)+','+y+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(label)s+=figText(x,y-16,label,11,true);
  return s;
}
function p32resistorV(x,y,len,label){ // vertical zigzag resistor
  var s='<polyline points="'+x+','+fmt(y-len/2,1)+' '+x+','+fmt(y-len/2+6,1)+' '+(x-8)+','+fmt(y-len/2+11,1)+' '+(x+8)+','+fmt(y-len/2+19,1)+' '+(x-8)+','+fmt(y-len/2+27,1)+' '+(x+8)+','+fmt(y-len/2+35,1)+' '+x+','+fmt(y-len/2+41,1)+' '+x+','+fmt(y+len/2,1)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
  if(label)s+=figText(x+14,y,label,11,true,"start");
  return s;
}
function p32rawV(V){return (typeof V==="number"&&Math.round(V)===V)?String(V):gF(V);} // stem-exact label: integers print raw, other values at house precision
function p32batteryV(x,y,V){ // battery on a vertical wire segment
  var s=figLine(x,y-26,x,y-4,{col:FIG_INK,w:2})+figLine(x,y+4,x,y+26,{col:FIG_INK,w:2});
  s+=figLine(x-14,y-4,x+14,y-4,{col:FIG_INK,w:2.6})+figLine(x-6,y+4,x+6,y+4,{col:FIG_INK,w:2.6});
  s+=figText(x-10,y,(V!==null&&V!=="")?p32rawV(V)+" V":"",11,true,"end");
  return s;
}
function p32figCircuitSeries(V,labels){
  var top=52, bot=152, x0=64, x1=276, s="";
  s+=figLine(x0,top,x1,top,{col:FIG_INK,w:2})+figLine(x1,top,x1,bot,{col:FIG_INK,w:2})+figLine(x1,bot,x0,bot,{col:FIG_INK,w:2});
  var n=labels.length;
  for(var i=0;i<n;i++){var cx=x0+(x1-x0)*(i+0.5)/n; s+=p32resistorH(cx,top,52,labels[i]);}
  s+=figLine(x0,bot,x0,top,{col:FIG_INK,w:2});
  s+=p32batteryV(x0,(top+bot)/2,V);
  return figSVG(340,178,s,"Circuit diagram: a source in series with the resistors named in the question, values labelled",{fixed:true});
}
function p32figCircuitParallel(V,r1,r2){
  var s=figLine(64,48,276,48,{col:FIG_INK,w:2})+figLine(64,156,276,156,{col:FIG_INK,w:2});
  s+=figLine(64,48,64,156,{col:FIG_INK,w:2})+p32batteryV(64,102,V);
  s+=figLine(150,48,150,156,{col:FIG_INK,w:2})+p32resistorV(150,102,52,p32rawV(r1)+" \u03A9");
  s+=figLine(240,48,240,156,{col:FIG_INK,w:2})+p32resistorV(240,102,52,p32rawV(r2)+" \u03A9");
  s+=figDot(150,48,3.5)+figDot(240,48,3.5)+figDot(150,156,3.5)+figDot(240,156,3.5);
  return figSVG(340,180,s,"Circuit diagram: a source across two parallel branches, with each branch resistance labelled",{fixed:true});
}
function p32figCircuitCombo(V,r1,r2,r3){
  var s=figLine(56,48,286,48,{col:FIG_INK,w:2})+figLine(56,156,286,156,{col:FIG_INK,w:2});
  s+=figLine(56,48,56,156,{col:FIG_INK,w:2})+p32batteryV(56,102,V);
  s+=p32resistorH(112,48,52,p32rawV(r1)+" \u03A9");
  s+=figLine(196,48,196,84,{col:FIG_INK,w:2})+figLine(196,120,196,156,{col:FIG_INK,w:2})+p32resistorV(196,102,36,p32rawV(r2)+" \u03A9");
  s+=figLine(262,48,262,84,{col:FIG_INK,w:2})+figLine(262,120,262,156,{col:FIG_INK,w:2})+p32resistorV(262,102,36,p32rawV(r3)+" \u03A9");
  s+=figLine(196,48,262,48,{col:FIG_INK,w:2})+figLine(196,156,262,156,{col:FIG_INK,w:2});
  s+=figLine(286,48,286,156,{col:FIG_INK,w:2});
  return figSVG(340,180,s,"Circuit diagram: one resistor in series with a parallel pair, all values labelled as in the question",{fixed:true});
}
function p32figJunction(a,b,c){
  var cx=168, cy=102, s="";
  s+=figArrow(52,64,cx-14,cy-6,{col:FIG_ACC,w:2.3})+figText(76,48,fmt(a,2)+" A in",11,true);
  s+=figArrow(52,142,cx-14,cy+6,{col:FIG_ACC,w:2.3})+figText(76,162,fmt(b,2)+" A in",11,true);
  s+=figArrow(cx+14,cy-6,284,64,{col:FIG_ALT,w:2.3})+figText(258,48,fmt(c,2)+" A out",11,true);
  s+=figArrow(cx+14,cy+6,284,142,{col:FIG_ALT,w:2.3})+figText(258,162,"? A out",11,true);
  s+=figDot(cx,cy,6,{fill:FIG_INK})+figText(cx,cy-18,"junction",10,true);
  return figSVG(340,180,s,"Junction diagram: two currents flow in, one known current and one unknown current flow out",{fixed:true});
}
function p32figLoopDrops(emf,v1,v2){
  var s=figLine(64,52,276,52,{col:FIG_INK,w:2})+figLine(276,52,276,152,{col:FIG_INK,w:2})+figLine(276,152,64,152,{col:FIG_INK,w:2})+figLine(64,152,64,52,{col:FIG_INK,w:2});
  s+=p32batteryV(64,102,emf);
  s+=p32resistorH(128,52,52,"drop "+fmt(v1,2)+" V")+p32resistorH(216,52,52,"drop "+fmt(v2,2)+" V");
  s+=p32resistorH(170,152,52,"drop ? V");
  return figSVG(340,178,s,"Loop diagram: a battery and three resistors in series, with two potential drops given and the third unknown",{fixed:true});
}
// --- Unit 3: charges and fields ---
function p32figPointCharge(Q,r){
  var s=figCircle(140,102,15,{fill:FIG_SHADE,stroke:FIG_INK})+figText(140,102,"+"+gF(Q),11,true);
  for(var i=0;i<8;i++){var a=i*Math.PI/4;s+=figLine(140+20*Math.cos(a),102+20*Math.sin(a),140+52*Math.cos(a),102+52*Math.sin(a),{col:FIG_INK,w:1.3});}
  s+=figText(140,66,"+"+gF(Q)+" \u03BCC",11,true);
  s+=figDot(252,102,4.5,{fill:FIG_ALT})+figText(252,84,"P",12,true);
  s+=figDimX(140,252,140,gF(r)+" m");
  return figSVG(330,158,s,"Diagram: a single positive point charge with radial field lines and a point P at the drawn distance",{fixed:true});
}
function p32figMidway(q1,q2,d,opp){
  var s=figCircle(74,96,15,{fill:FIG_SHADE,stroke:FIG_INK})+figText(74,96,"+",12,true)+figText(74,66,"A: +"+gF(q1)+" \u03BCC",11,true);
  s+=figCircle(266,96,15,{fill:FIG_SHADE,stroke:FIG_INK})+figText(266,96,opp?"\u2212":"+",12,true)+figText(266,66,"B: "+(opp?"\u2212":"+")+gF(q2)+" \u03BCC",11,true);
  s+=figLine(89,96,251,96,{col:FIG_INK,w:1.3})+figDot(170,96,4.5,{fill:FIG_ALT})+figText(170,80,"midway P",11,true);
  s+=figDimX(74,266,128,gF(d)+" m");
  return figSVG(340,148,s,"Diagram: two charges separated by the drawn distance, with the midway point marked",{fixed:true});
}
function p32figTwoChargesPoint(q1,q2,d1,d2){
  var nx=52, px=52+Math.round((d2-d1)/d2*150), Px=278;
  var s=figCircle(nx,92,14,{fill:FIG_SHADE,stroke:FIG_INK})+figText(nx,92,"\u2212",12,true)+figText(nx,62,"\u2212"+gF(q2)+" \u03BCC",11,true);
  s+=figCircle(px,92,14,{fill:FIG_SHADE,stroke:FIG_INK})+figText(px,92,"+",12,true)+figText(px,62,"+"+gF(q1)+" \u03BCC",11,true);
  s+=figLine(nx+14,92,Px,92,{col:FIG_INK,w:1.2})+figDot(Px,92,4.5,{fill:FIG_ALT})+figText(Px,74,"P",12,true);
  s+=figDimX(px,Px,124,gF(d1)+" m")+figDimX(nx,Px,148,gF(d2)+" m");
  return figSVG(340,168,s,"Diagram: a negative and a positive charge on a line, with point P beyond the positive charge at the drawn distances",{fixed:true});
}
function p32figZeroPoint(q1,q2,d){
  var s=figCircle(70,92,14,{fill:FIG_SHADE,stroke:FIG_INK})+figText(70,92,"+",12,true)+figText(70,62,"+"+gF(q1)+" \u03BCC (smaller)",10,true);
  s+=figCircle(270,92,16,{fill:FIG_SHADE,stroke:FIG_INK})+figText(270,92,"+",12,true)+figText(270,62,"+"+gF(q2)+" \u03BCC",11,true);
  s+=figLine(84,92,254,92,{col:FIG_INK,w:1.2});
  s+=figDot(158,92,4.5,{fill:FIG_ALT})+figText(158,74,"zero field point",10,true);
  s+=figDimX(70,270,124,gF(d)+" m")+figDimX(70,158,148,"?");
  s+=figText(170,166,"point drawn schematically, not to scale",9,false);
  return figSVG(340,176,s,"Diagram: two positive charges with a zero field point between them. The point is drawn schematically and its distance is unknown",{fixed:true});
}
function p32figTwoSpheres(lab1,lab2,distLabel){
  var s=figCircle(96,92,17,{fill:FIG_SHADE,stroke:FIG_INK})+figText(96,92,lab1.indexOf("-")===0||lab1.indexOf("\u2212")===0?"\u2212":"+",12,true)+figText(96,58,lab1,11,true);
  s+=figCircle(244,92,17,{fill:FIG_SHADE,stroke:FIG_INK})+figText(244,92,lab2.indexOf("-")===0||lab2.indexOf("\u2212")===0?"\u2212":"+",12,true)+figText(244,58,lab2,11,true);
  s+=figLine(113,92,227,92,{col:FIG_INK,w:1.2})+figDimX(96,244,128,distLabel);
  return figSVG(340,146,s,"Diagram: two charged spheres with the separation labelled as in the question",{fixed:true});
}
function p32figCollinear3(qA,qB,qC,dAB,dBC){
  var tot=dAB+dBC, ax=48, bx=ax+Math.round(dAB/tot*200), cx=ax+244;
  var s="";
  [[ax,qA,"A"],[bx,qB,"B"],[cx,qC,"C"]].forEach(function(c){
    s+=figCircle(c[0],90,14,{fill:FIG_SHADE,stroke:FIG_INK})+figText(c[0],90,"+",11,true)+figText(c[0],60,c[2]+": +"+gF(c[1])+" \u03BCC",10,true);
  });
  s+=figLine(ax+14,90,cx-14,90,{col:FIG_INK,w:1.2});
  s+=figDimX(ax,bx,122,gF(dAB)+" m")+figDimX(bx,cx,122,gF(dBC)+" m");
  s+=figText(bx,140,"net force on B: ?",11,true);
  return figSVG(340,152,s,"Diagram: three positive charges on a line in the order A, B, C, with both separations labelled",{fixed:true});
}
function p32figChargeTriangle(cornerLabel,sideLabA,sideLabB,a,b){
  var Px=84, Py=140, Ax=84, Ay=56, Bx=238, By=140;
  var s=figLine(Px,Py,Ax,Ay,{col:FIG_INK,w:1.6})+figLine(Px,Py,Bx,By,{col:FIG_INK,w:1.6})+figLine(Ax,Ay,Bx,By,{col:FIG_INK,w:1.1,dash:true});
  s+=figLine(Px,Py,Px+16,Py,{col:FIG_INK,w:1.2})+figLine(Px+16,Py,Px+16,Py-16,{col:FIG_INK,w:1.2})+figLine(Px,Py-16,Px+16,Py-16,{col:FIG_INK,w:1.2});
  s+=figCircle(Px,Py,13,{fill:FIG_SHADE,stroke:FIG_INK})+figText(Px,Py,"+",10,true)+figText(Px-6,Py+26,cornerLabel,11,true,"end");
  s+=figCircle(Ax,Ay,13,{fill:FIG_SHADE,stroke:FIG_INK})+figText(Ax,Ay,"+",10,true)+figText(Ax,Ay-24,sideLabB,11,true);
  s+=figCircle(Bx,By,13,{fill:FIG_SHADE,stroke:FIG_INK})+figText(Bx,By,"+",10,true)+figText(Bx,By-24,sideLabA,11,true);
  s+=figText((Px+Bx)/2,Py+18,gF(a)+" m",11,true)+figText(Px-10,(Py+Ay)/2,gF(b)+" m",11,true,"end");
  return figSVG(330,178,s,"Right triangle diagram: charges at the corners, with the two side distances from the corner charge labelled",{fixed:true});
}
function p32figFieldLinesVar(kind){
  var s="";
  if(kind==="posneg"){
    s+=figCircle(92,100,15,{fill:FIG_SHADE,stroke:FIG_INK})+figText(92,100,"+",12,true)+figText(92,72,"positive",10,true);
    s+=figCircle(248,100,15,{fill:FIG_SHADE,stroke:FIG_INK})+figText(248,100,"\u2212",12,true)+figText(248,72,"negative",10,true);
    [-36,-18,0,18,36].forEach(function(dy){s+='<path d="M 110 '+fmt(100+dy,1)+' Q 170 '+fmt(100+dy*1.25,1)+' 230 '+fmt(100+dy,1)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.4"/>';});
  } else if(kind==="density"){
    s+=figCircle(170,100,14,{fill:FIG_SHADE,stroke:FIG_INK})+figText(170,100,"+",12,true);
    for(var i=0;i<12;i++){var a=i*Math.PI/6;s+=figLine(170+19*Math.cos(a),100+19*Math.sin(a),170+58*Math.cos(a),100+58*Math.sin(a),{col:FIG_INK,w:1.3});}
    s+=figText(170,178,"lines crowd near the charge, spread far away",10,false);
  } else if(kind==="uniform"){
    [64,88,112,136].forEach(function(y){s+=figLine(70,y,270,y,{col:FIG_INK,w:1.5});});
    s+=figRect(52,52,10,96,{fill:FIG_SHADE,stroke:FIG_INK})+figRect(278,52,10,96,{fill:FIG_SHADE,stroke:FIG_INK});
    s+=figText(57,40,"+",12,true)+figText(283,40,"\u2212",12,true);
    s+=figDot(170,100,5,{fill:FIG_ALT})+figText(170,82,"+ test charge",10,true);
  } else {
    s+=figCircle(170,100,58,{fill:"none",stroke:FIG_INK,w:2.6})+figCircle(170,100,57,{fill:"none",stroke:FIG_INK,w:1});
    s+=figText(170,100,"hollow inside",11,true)+figText(170,178,"closed hollow conductor",10,false);
  }
  return figSVG(340,188,s,"Electric field line diagram of the kind named in the question",{fixed:true});
}
function p32figBarMagnet(withCore){
  var s=figRect(104,88,132,34,{fill:FIG_SHADE,stroke:FIG_INK})+figLine(170,88,170,122,{col:FIG_INK,w:1.6});
  s+=figText(137,105,"S",13,true)+figText(203,105,"N",13,true);
  [-1,1].forEach(function(sg){
    [26,48].forEach(function(off){
      s+='<path d="M 236 '+fmt(105+sg*6,1)+' C 268 '+fmt(105+sg*off,1)+', 72 '+fmt(105+sg*off,1)+', 104 '+fmt(105+sg*6,1)+'" fill="none" stroke="'+FIG_INK+'" stroke-width="1.4"/>';
    });
  });
  s+=figLine(122,88,122,64,{col:FIG_INK,w:1.2})+figLine(218,88,218,64,{col:FIG_INK,w:1.2});
  if(withCore)s+=figText(170,150,"field lines drawn without arrowheads",9,false);
  return figSVG(340,162,s,"Bar magnet diagram: field lines loop outside the magnet from one pole around to the other, closest together near the poles",{fixed:true});
}
function p32figWireCircles(){
  var s=figCircle(170,100,7,{fill:FIG_SHADE,stroke:FIG_INK})+figText(170,100,"",10,true);
  [30,52,74].forEach(function(r){s+=figCircle(170,100,r,{fill:"none",stroke:FIG_INK,w:1.4});});
  s+=figText(170,190,"wire cross section at centre",10,false);
  return figSVG(340,198,s,"Diagram: concentric circular field lines around a long straight wire, drawn without arrowheads",{fixed:true});
}
function p32figCompassWire(horizontal){
  var s="";
  if(horizontal){
    s+=figLine(40,64,300,64,{col:FIG_INK,w:2.6})+figArrow(150,64,196,64,{col:FIG_INK,w:2.2})+figText(170,46,"wire, current north (along the wire)",10,true);
    s+=figCircle(170,138,22,{fill:"none",stroke:FIG_INK,w:2})+figDot(170,138,3)+figText(170,176,"compass below the wire",10,true);
  } else {
    s+=figLine(110,26,110,176,{col:FIG_INK,w:2.6})+figArrow(110,110,110,66,{col:FIG_INK,w:2.2})+figText(110,196,"vertical wire, current upward",10,true);
    s+=figCircle(216,102,22,{fill:"none",stroke:FIG_INK,w:2})+figDot(216,102,3)+figText(216,140,"compass",10,true);
  }
  return figSVG(340,206,s,"Diagram: a compass placed beside a current carrying wire, as described in the question",{fixed:true});
}
function p32figSolenoid(N,L,I){
  var s=figRect(74,78,192,52,{fill:"none",stroke:FIG_INK});
  for(var i=0;i<9;i++){var x=84+i*22;s+='<ellipse cx="'+x+'" cy="104" rx="7" ry="30" fill="none" stroke="'+FIG_INK+'" stroke-width="1.5"/>';}
  s+=figLine(50,104,290,104,{col:FIG_INK,w:1.1,dash:true});
  s+=figText(170,52,N+" turns over "+gF(L)+" m",11,true)+figText(170,152,"current "+gF(I)+" A",11,true);
  s+=figText(60,104,"A",11,true,"end")+figText(280,104,"B",11,true,"start");
  return figSVG(340,166,s,"Solenoid diagram: a coil of the drawn number of turns and length, carrying the drawn current",{fixed:true});
}
function p32figSolenoidEnd(ccw,turns){
  var s=figCircle(160,98,54,{fill:"none",stroke:FIG_INK,w:2.4});
  s+= ccw? figArc(160,98,66,20,300) : figArc(160,98,66,160,-120);
  s+= ccw? figArrow(160+66*Math.cos(300*Math.PI/180),98-66*Math.sin(300*Math.PI/180),160+66*Math.cos(332*Math.PI/180),98-66*Math.sin(332*Math.PI/180),{col:FIG_ACC,w:2.2})
         : figArrow(160+66*Math.cos(-120*Math.PI/180),98-66*Math.sin(-120*Math.PI/180),160+66*Math.cos(-152*Math.PI/180),98-66*Math.sin(-152*Math.PI/180),{col:FIG_ACC,w:2.2});
  s+=figDot(160,98,3.5)+figText(160,98-70,"looking at end A",11,true);
  s+=figText(160,182,"current circulates "+(ccw?"counterclockwise":"clockwise")+", "+turns+" turns",11,false);
  return figSVG(330,192,s,"End view diagram of a solenoid: the current circulates in the direction stated in the question around end A",{fixed:true});
}
function p32figSolenoidCompass(kind){
  var s=figRect(64,80,150,48,{fill:"none",stroke:FIG_INK});
  for(var i=0;i<6;i++){var x=76+i*22;s+='<ellipse cx="'+x+'" cy="104" rx="6" ry="28" fill="none" stroke="'+FIG_INK+'" stroke-width="1.4"/>';}
  if(kind==="inside"){
    s+=figCircle(139,104,13,{fill:"none",stroke:FIG_ALT,w:2})+figDot(139,104,2.5,{fill:FIG_ALT})+figText(139,140,"compass inside",10,true);
  } else if(kind==="core"){
    s+=figRect(64,94,150,20,{fill:"#9db8a6",stroke:FIG_INK})+figText(139,146,"this one has an iron core",10,true);
    s+=figCircle(252,104,16,{fill:"none",stroke:FIG_INK,w:2})+figDot(252,104,2.5);
  } else {
    s+=figText(76,66,"end A",11,true,"start");
    s+=figCircle(252,104,16,{fill:"none",stroke:FIG_INK,w:2})+figDot(252,104,2.5)+figText(252,140,"compass on the axis",10,true);
  }
  return figSVG(330,160,s,"Diagram: a solenoid and a compass in the positions described in the question",{fixed:true});
}
function p32figHandRule(variant){
  var s="";
  if(variant===3){
    s+=figLine(36,84,304,84,{col:FIG_INK,w:2.6})+figArrow(150,84,198,84,{col:FIG_INK,w:2.3})+figText(170,62,"current toward the east",11,true);
    s+=figDot(170,140,5,{fill:FIG_ALT})+figText(170,162,"P: on the table below the wire",11,true);
  } else {
    s+=figLine(150,22,150,168,{col:FIG_INK,w:2.6});
    if(variant===2)s+=figArrow(150,80,150,124,{col:FIG_INK,w:2.3})+figText(150,186,"current downward",11,true);
    else s+=figArrow(150,124,150,80,{col:FIG_INK,w:2.3})+figText(150,186,"current upward",11,true);
    var px=(variant===1)?92:208;
    s+=figDot(px,96,5,{fill:FIG_ALT})+figText(px,74,"P",12,true)+figText(px,186,variant===1?"west of the wire":"east of the wire",10,true);
  }
  return figSVG(330,198,s,"Diagram: a straight wire with the current direction stated in the question, and the point P at the stated position. The field direction at P is not drawn",{fixed:true});
}
function p32figParallelWires(i1,i2,same){
  var s=figLine(118,26,118,164,{col:FIG_INK,w:2.6})+figLine(222,26,222,164,{col:FIG_INK,w:2.6});
  s+=figArrow(118,120,118,78,{col:FIG_ACC,w:2.3})+figArrow(222,same?120:78,222,same?78:120,{col:FIG_ACC,w:2.3});
  s+=figText(118,182,i1+" A",11,true)+figText(222,182,i2+" A",11,true);
  s+=figText(170,16,"currents "+(same?"in the same direction":"in opposite directions"),11,true);
  return figSVG(330,194,s,"Diagram: two long parallel wires carrying the drawn currents in the directions stated in the question",{fixed:true});
}
function p32figForceDir(variant){
  var s="", cx=160, cy=104;
  if(variant===3){
    s+=figLine(cx,168,cx,40,{col:FIG_INK,w:2.4})+figArrow(cx,120,cx,76,{col:FIG_ACC,w:2.4})+figText(cx-10,60,"current north",11,true,"end");
    s+=figArrow(216,cy,262,cy,{col:FIG_ALT,w:2.3})+figText(240,cy-14,"B east",11,true);
    s+=figDot(cx,cy,4.5);
  } else {
    var who=(variant===1)?"electron":"ion / proton";
    s+=figArrow(cx-62,cy,cx+30,cy,{col:variant===2?FIG_INK:FIG_ACC,w:2.2});
    if(variant===2){
      s+=figArrow(cx,140,cx,168,{col:FIG_ALT,w:2.2})+figText(cx+52,160,"B down",11,true);
      s+=figText(cx-16,cy-14,"moves north",11,true,"end");
    } else {
      s+=figArrow(cx,cy+52,cx,cy-52,{col:FIG_ALT,w:2.0});
      s+=figText(cx+14,cy-58,"B north",11,true,"start")+figText(cx-16,cy+22,"moves east",11,false,"end");
    }
    s+=figText(cx,cy+72,who+": force direction not drawn",10,false);
    s+=figDot(cx,cy,4.5);
  }
  if(variant===3)s+=figText(cx,196,"wire: force direction not drawn",10,false);
  return figSVG(330,206,s,"Diagram: the velocity or current and the magnetic field directions stated in the question. The force direction is not drawn",{fixed:true});
}
function p32figChargeCircle(vLabel,bLabel,rLabel,particle){
  var s=figRect(36,22,268,158,{fill:"none",stroke:FIG_INK});
  for(var gx=70;gx<=280;gx+=42)for(var gy=48;gy<=160;gy+=36)s+=p32cross(gx,gy,4);
  s+=figText(170,14,"uniform field B into the page: "+bLabel,10,true);
  s+=figCircle(170,101,54,{fill:"none",stroke:FIG_ACC,w:2.2});
  s+=figLine(170,101,224,101,{col:FIG_INK,w:1.5,dash:true})+figText(198,90,rLabel,11,true);
  s+=figDot(224,101,5.5,{fill:FIG_ALT})+figArrow(224,101,224,64,{col:FIG_ACC,w:2.2})+figText(240,76,vLabel,10,true,"start");
  s+=figText(170,194,particle,10,false);
  return figSVG(340,202,s,"Diagram: a charged particle moving in a circle in a uniform magnetic field directed into the page",{fixed:true});
}
function p32figTransformer(Np,Ns,Vp){
  var s=figRect(150,52,40,104,{fill:FIG_SHADE,stroke:FIG_INK});
  s+=figLine(70,52,70,156,{col:FIG_INK,w:2})+figLine(70,52,150,52,{col:FIG_INK,w:1.4})+figLine(70,156,150,156,{col:FIG_INK,w:1.4});
  for(var i=0;i<4;i++){var y=66+i*22;s+='<path d="M 70 '+y+' q -18 11 0 22" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';}
  s+=figLine(270,52,270,156,{col:FIG_INK,w:2})+figLine(190,52,270,52,{col:FIG_INK,w:1.4})+figLine(190,156,270,156,{col:FIG_INK,w:1.4});
  for(var j=0;j<4;j++){var y2=66+j*22;s+='<path d="M 270 '+y2+' q 18 11 0 22" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';}
  s+=figText(66,176,"primary: "+Np+" turns, "+p32rawV(Vp)+" V",11,true);
  s+=figText(274,176,"secondary: "+Ns+" turns, ? V",11,true);
  s+=figText(170,36,"iron core",10,true);
  return figSVG(340,190,s,"Transformer diagram: primary and secondary coils on a shared iron core, with turns and primary voltage labelled and the secondary voltage unknown",{fixed:true});
}
function p32figMotional(B,l,v){
  var s=figRect(52,58,236,104,{fill:"none",stroke:FIG_INK});
  for(var gx=84;gx<=272;gx+=38)for(var gy=76;gy<=148;gy+=32)s+=p32cross(gx,gy,4);
  s+=figLine(52,84,288,84,{col:FIG_INK,w:2.4})+figLine(52,138,288,138,{col:FIG_INK,w:2.4});
  s+=figLine(206,84,206,138,{col:FIG_INK,w:3.4})+figDimY(192,84,138,gF(l)+" m");
  s+=figArrow(206,66,254,66,{col:FIG_ACC,w:2.4})+figText(232,50,gF(v)+" m/s",11,true);
  s+=figText(170,180,"field "+gF(B)+" T into the page, rod slides on rails",11,false);
  return figSVG(340,192,s,"Diagram: a metal rod sliding on rails through a magnetic field directed into the page, with rod length, speed and field labelled",{fixed:true});
}
function p32figOrbit(label,centreLabel){
  var s=figCircle(160,104,42,{fill:FIG_SHADE,stroke:FIG_INK})+figText(160,104,centreLabel,10,true);
  s+=figCircle(160,104,80,{fill:"none",stroke:FIG_INK,w:1.6})+figDot(160,24,6,{fill:FIG_ACC});
  s+=figLine(160,104,160,24,{col:FIG_INK,w:1.4,dash:true})+figText(172,64,label,11,true,"start");
  s+=figArrow(160,24,192,24,{col:FIG_ACC,w:2.2});
  return figSVG(330,196,s,"Orbit diagram: a satellite or moon in a circular orbit, with the orbit size labelled as in the question",{fixed:true});
}
// --- Unit 4: Bohr, Compton, photoelectric ---
function p32figBohr(nmax,ni,nf,dir){
  // bohrE is defined in the Unit 4 slice; levels drawn for n = 1..nmax
  var s="", x0=104, x1=238;
  function yOf(n){return 176-(1-1/(n*n))*128;}
  for(var n=1;n<=nmax;n++){
    var y=yOf(n);
    s+=figLine(x0,y,x1,y,{col:FIG_INK,w:2});
    s+=figText(x0-8,y,"n = "+n,11,true,"end");
    s+=figText(x1+8,y,gF(bohrE(n))+" eV",11,false,"start");
  }
  if(dir==="down"&&ni&&nf)s+=figArrow(258,yOf(ni),258,yOf(nf),{col:FIG_ALT,w:2.4})+figText(272,(yOf(ni)+yOf(nf))/2,"photon",10,false,"start");
  if(dir==="up"&&ni&&nf)s+=figArrow(258,yOf(ni),258,yOf(nf),{col:FIG_ACC,w:2.4})+figText(272,(yOf(ni)+yOf(nf))/2,"photon",10,false,"start");
  return figSVG(340,192,s,"Bohr energy level diagram for hydrogen: level energies from the level formula, with the drawn transition shown by an arrow and the photon energy not labelled",{fixed:true});
}
function p32figCompton(lamLabel,th){
  var ex=158, ey=104, s="";
  s+=figArrow(36,ey,ex-14,ey,{col:FIG_ACC,w:2.6})+figText(88,ey-16,lamLabel,11,true);
  s+=figCircle(ex,ey,9,{fill:FIG_SHADE,stroke:FIG_INK})+figText(ex,ey+24,"electron",9,true);
  var rad=th*Math.PI/180, sx=ex+104*Math.cos(rad), sy=ey-104*Math.sin(rad);
  if(th===180){sy=ey-22; sx=ex-104;}
  s+=figArrow(ex+8,ey-4,sx,sy,{col:FIG_ALT,w:2.5})+figText(sx,sy-14,"?",12,true);
  s+=figLine(ex,ey,ex+58,ey,{col:FIG_INK,w:1.2,dash:true});
  if(th!==180&&th!==0)s+=figArc(ex,ey,36,0,th)+figText(ex+52,ey-20,th+"\u00B0",11,true,"start");
  if(th===180)s+=figText(ex+66,ey+16,"180\u00B0",11,true,"start");
  s+=figArrow(ex+6,ey+6,ex+52,ey+40,{col:FIG_INK,w:2.0})+figText(ex+58,ey+48,"recoil electron",9,false,"start");
  return figSVG(340,178,s,"Compton scattering diagram: an incoming photon strikes a stationary electron and is scattered at the drawn angle, with the scattered wavelength unknown",{fixed:true});
}
function p32figPhoto(lamLabel,subLabel,showElectron){
  var s=figRect(70,148,220,30,{fill:FIG_SHADE,stroke:FIG_INK})+figText(180,168,"metal surface",11,true);
  s+=figLine(52,60,96,104,{col:FIG_ACC,w:2.2})+figLine(88,48,128,92,{col:FIG_ACC,w:2.2})+figLine(124,60,164,104,{col:FIG_ACC,w:2.2});
  s+=figText(88,34,lamLabel,11,true);
  if(showElectron){s+=figDot(206,128,5,{fill:FIG_ALT})+figArrow(206,128,232,92,{col:FIG_ALT,w:2.2})+figText(240,84,"electron, ?",10,false,"start");}
  if(subLabel)s+=figText(180,196,subLabel,10,false);
  return figSVG(340,206,s,"Photoelectric diagram: light of the drawn wavelength falls on a metal surface and electrons are emitted",{fixed:true});
}
/* Photoelectric graph (Tranche 6, Nov 2026): maximum kinetic energy
   against frequency for a metal of work function phi (eV, from the
   draw). The line is KEmax = hf - phi: its intercept on the energy axis
   is -phi, labelled with the draw's value because the stem states phi.
   The threshold frequency, where the line crosses zero, is what the
   attached questions ask for, so it is marked "?" and the axes carry no
   scale: the crossing is drawn schematically and cannot be read off. */
function p32figPhotoGraph(phi){
  var OX=74,OY=140,s="";
  s+=figArrow(OX,196,OX,28,{col:FIG_INK,w:1.8})+figArrow(OX,OY,314,OY,{col:FIG_INK,w:1.8});
  s+=figText(80,16,"maximum kinetic energy (eV)",11,true,"start");
  s+=figText(310,158,"frequency f",11,true,"end");
  s+=figLine(OX,192,292,42,{col:FIG_ACC,w:2.6});
  s+=figDot(150,OY,4,{fill:FIG_ALT});
  s+=figLine(150,OY,150,166,{col:FIG_INK,w:1.3,dash:true});
  s+=figText(150,180,"f\u2080 = ?",11,true);
  s+=figText(OX-6,196,"-"+gF(phi)+" eV",10,false,"end");
  s+=figText(202,58,"KEmax = hf - \u03C6",11,false);
  s+=figText(314,214,"threshold marked ?, drawn schematically",9,false,"end");
  return figSVG(340,222,s,"Photoelectric graph: maximum kinetic energy against frequency is a straight line whose intercept is minus the work function of the metal; the threshold frequency where the line crosses zero is marked as the unknown and is not drawn to scale",{fixed:true});
}
function p32figStandingWave(n,label){
  var cx=168, cy=102, R=62, pts=[];
  for(var i=0;i<=72;i++){var a=i/72*2*Math.PI, rr=R+7*Math.sin(n*a);pts.push(fmt(cx+rr*Math.cos(a),1)+","+fmt(cy+rr*Math.sin(a),1));}
  var s=figDot(cx,cy,5,{fill:FIG_INK})+figText(cx,cy+18,"nucleus",9,true);
  s+='<polyline points="'+pts.join(" ")+'" fill="none" stroke="'+FIG_ACC+'" stroke-width="2.2"/>';
  s+=figCircle(cx,cy,R,{fill:"none",stroke:FIG_INK,w:1.1});
  if(label)s+=figText(cx,184,label,11,false);
  return figSVG(340,196,s,"Standing wave diagram: an electron wave fitted around a circular orbit, joining up with itself",{fixed:true});
}

function p32figTwoWires(I1,I2,d,midway,x){
  // Cross sections of two parallel wires, currents toward the viewer.
  var w1x=104, w2x=236, cy=100, s="";
  [w1x,w2x].forEach(function(wx){[20,36].forEach(function(r){s+=figCircle(wx,cy,r,{fill:"none",stroke:FIG_INK,w:1.3});});s+=figCircle(wx,cy,8,{fill:FIG_SHADE,stroke:FIG_INK})+figDot(wx,cy,2.5);});
  s+=figText(w1x,cy-52,gF(I1)+" A",11,true)+figText(w2x,cy-52,gF(I2)+" A",11,true);
  s+=figDimX(w1x,w2x,cy+58,gF(d)+" m apart");
  if(midway){
    s+=figDot((w1x+w2x)/2,cy,4.5,{fill:FIG_ALT})+figText((w1x+w2x)/2,cy-16,"midway point",11,true);
  } else {
    s+=figDot(w2x+44,cy,4.5,{fill:FIG_ALT})+figText(w2x+44,cy-16,"point",11,true);
    if(x!==undefined&&x!==null)s+=figDimX(w2x,w2x+44,cy+34,gF(x)+" m beyond wire 2");
  }
  s+=figText(170,188,"wire cross sections, currents in the same direction",10,false);
  return figSVG(340,196,s,"Diagram: cross sections of two parallel wires at the drawn separation, with the field point in the position stated in the question",{fixed:true});
}
