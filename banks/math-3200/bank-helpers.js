// Math 3200 shared bank helpers (added Nov 12, 2026 for Graphics Pass
// Tranche 4). The unit files keep their unit-prefixed local helpers;
// these builders are shared across units.
/* ================= Tranche 4 graphics builders =================
   The function plotter that lived here (fnPlotSVG, fnPathD and the
   bank clipCurveSVG) was promoted into the shell in stage 2B as
   functionPlotSVG and clipCurveSVG, snippets/figmath.js.txt.
   fnPanelsSVG stays: it draws two such panels side
   by side for transformation comparisons. treeSVG draws a branching
   tree diagram with stage titles and edge labels; a stage's options
   may be a fixed list or a function of the path taken so far (for
   arrangements without repetition). treeSVG returns null when the
   tree has more leaves than o.maxLeaves (default 120), so callers can
   leave oversized draws unfigured. */
function fnPanelsSVG(panels,o){
  o=o||{};
  var W=440,H=250,gap=12,np=panels.length;
  var pw=(W-gap*(np-1))/np;
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="100%" style="max-width:440px;background:#fff;border:1px solid #d8d2c4;border-radius:6px" xmlns="http://www.w3.org/2000/svg">';
  panels.forEach(function(pn,pi){
    var ox=pi*(pw+gap),padL=24,padR=5,padT=18,padB=20;
    var x0=pn.x0,x1=pn.x1,y0=pn.y0,y1=pn.y1;
    var X=function(x){return ox+padL+(x-x0)/(x1-x0)*(pw-padL-padR);};
    var Y=function(y){return H-padB-(y-y0)/(y1-y0)*(H-padT-padB);};
    out+='<rect x="'+fmt(ox+0.5,1)+'" y="0.5" width="'+fmt(pw-1,1)+'" height="'+(H-1)+'" fill="none" stroke="#eae5d6" stroke-width="1"/>';
    if(pn.title)out+='<text x="'+fmt(ox+pw/2,1)+'" y="13" font-size="11" fill="'+FIG_INK+'" text-anchor="middle">'+pn.title+'</text>';
    var gx=pn.gx||1,gy=pn.gy||1,g;
    if((x1-x0)/gx<=60){for(g=Math.ceil(x0/gx)*gx;g<=x1+1e-9;g+=gx){
      out+='<line x1="'+fmt(X(g),1)+'" y1="'+padT+'" x2="'+fmt(X(g),1)+'" y2="'+(H-padB)+'" stroke="#eae5d6" stroke-width="1"/>';
      out+='<text x="'+fmt(X(g),1)+'" y="'+(H-5)+'" font-size="8" fill="#5a5344" text-anchor="middle">'+fmt(g)+'</text>';}}
    if((y1-y0)/gy<=60){for(g=Math.ceil(y0/gy)*gy;g<=y1+1e-9;g+=gy){
      out+='<line x1="'+fmt(ox+padL,1)+'" y1="'+fmt(Y(g),1)+'" x2="'+fmt(ox+pw-padR,1)+'" y2="'+fmt(Y(g),1)+'" stroke="#eae5d6" stroke-width="1"/>';
      if(g!==0)out+='<text x="'+fmt(ox+padL-3,1)+'" y="'+fmt(Y(g)+3,1)+'" font-size="8" fill="#5a5344" text-anchor="end">'+fmt(g)+'</text>';}}
    if(y0<0&&y1>0)out+='<line x1="'+fmt(ox+padL,1)+'" y1="'+fmt(Y(0),1)+'" x2="'+fmt(ox+pw-padR,1)+'" y2="'+fmt(Y(0),1)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';
    if(x0<0&&x1>0)out+='<line x1="'+fmt(X(0),1)+'" y1="'+padT+'" x2="'+fmt(X(0),1)+'" y2="'+(H-padB)+'" stroke="'+FIG_INK+'" stroke-width="1.2"/>';
    if(pn.asymY!==undefined&&pn.asymY>y0&&pn.asymY<y1)
      out+='<line x1="'+fmt(ox+padL,1)+'" y1="'+fmt(Y(pn.asymY),1)+'" x2="'+fmt(ox+pw-padR,1)+'" y2="'+fmt(Y(pn.asymY),1)+'" stroke="'+FIG_ALT+'" stroke-width="1.3" stroke-dasharray="5 4"/>';
    if(pn.fn)out+=clipCurveSVG(pn.fn,X,Y,x0,x1,y0,y1,{color:pn.color||FIG_ACC,N:200}); /* shell drawer, stage 2B: panels gain arrowheads and exact domain edges with every other plot */
    (pn.points||[]).forEach(function(p){out+='<circle cx="'+fmt(X(p[0]),1)+'" cy="'+fmt(Y(p[1]),1)+'" r="3.2" fill="'+FIG_ALT+'"/>';});
  });
  return out+'</svg>';
}
