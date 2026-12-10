/* Chemistry 2202 bank helpers: the chemistry data shared by the bank.
   In the standalone app these two definitions live in the bank preamble
   its build script wraps around the unit files (chem-2202-review/
   build.py); the unit files read them as globals, so the unified bank
   module carries them in this helpers file, first in the build order.
   Values verbatim from the standalone preamble. */
var CHEM_AM={H:1.01,He:4.00,Li:6.94,Be:9.01,B:10.81,C:12.01,N:14.01,O:16.00,F:19.00,Ne:20.18,Na:22.99,Mg:24.31,Al:26.98,Si:28.09,P:30.97,S:32.07,Cl:35.45,K:39.10,Ca:40.08,Cr:52.00,Mn:54.94,Fe:55.85,Co:58.93,Ni:58.71,Cu:63.55,Zn:65.38,Br:79.90,Ag:107.87,Sn:118.69,I:126.90,Ba:137.33,Hg:200.59,Pb:207.19};
var CHEM_AV=6.02e23;

/* ============ Diagram figures (Phase C, Nov 2026) ============
   Original code-generated SVG drawings, built from each question's own
   drawn values. Two figure families only, both settled as faithful and
   unambiguous in the Phase C audit (see bank-u2.js header):
   1. Lewis structures for the molecules whose usual Lewis structure is
      a single settled drawing and whose bonding pair and lone pair
      counts match the bank's own counts in u2-03 and u2-07. Sulfur
      dioxide and sulfur trioxide are deliberately absent from the spec
      table: both have equivalent resonance forms, and which depiction
      to show is an SME call, so draws of those two molecules carry no
      figure. chemLewisFigure returns null for any formula with no spec.
   2. The shifted ionic lattice for the one u2-35 variant whose stem
      says a diagram shows a layer pushed sideways: generic positive and
      negative ions only, exactly as that stem describes.
   Layout convention for Lewis structures: the school cross layout
   (terminals left, right, top, bottom; lone pairs in the free slots).
   A Lewis structure shows connectivity and electrons, not geometry. */
var CHEM_LEWIS_SPECS={
"H\u2082O":{c:"O",clp:2,t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"NH\u2083":{c:"N",clp:1,t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"CH\u2084":{c:"C",clp:0,t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"CO\u2082":{c:"C",clp:0,t:[{s:"O",b:2,lp:2},{s:"O",b:2,lp:2}]},
"BF\u2083":{c:"B",clp:0,t:[{s:"F",b:1,lp:3},{s:"F",b:1,lp:3},{s:"F",b:1,lp:3}]},
"PCl\u2083":{c:"P",clp:1,t:[{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3}]},
"H\u2082S":{c:"S",clp:2,t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"BeCl\u2082":{c:"Be",clp:0,t:[{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3}]},
"CH\u2082O":{c:"C",clp:0,t:[{s:"O",b:2,lp:2},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"CCl\u2084":{c:"C",clp:0,t:[{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3},{s:"Cl",b:1,lp:3}]},
"NF\u2083":{c:"N",clp:1,t:[{s:"F",b:1,lp:3},{s:"F",b:1,lp:3},{s:"F",b:1,lp:3}]},
"NH\u2084\u207A":{c:"N",clp:0,ch:"+",t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"H\u2083O\u207A":{c:"O",clp:1,ch:"+",t:[{s:"H",b:1,lp:0},{s:"H",b:1,lp:0},{s:"H",b:1,lp:0}]},
"HCl":{pair:[{s:"H",lp:0},{s:"Cl",lp:3}],b:1},
"F\u2082":{pair:[{s:"F",lp:3},{s:"F",lp:3}],b:1},
"O\u2082":{pair:[{s:"O",lp:2},{s:"O",lp:2}],b:2},
"N\u2082":{pair:[{s:"N",lp:1},{s:"N",lp:1}],b:3}
};
function chemLewisFigure(formula){
  var spec=CHEM_LEWIS_SPECS[formula];
  if(!spec)return null;
  var INK="#17352a",W=320,H=190,CX=160,CY=95;
  function n2(v){return Math.round(v*10)/10;}
  function txt(x,y,str,size,bold){
    return '<text x="'+n2(x)+'" y="'+n2(y)+'" font-size="'+(size||15)+'" fill="'+INK+'" stroke="#ffffff" stroke-width="4" style="paint-order:stroke" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central"'+(bold?' font-weight="bold"':"")+'>'+str+'</text>';
  }
  function dots(x,y,angDeg){
    var a=angDeg*Math.PI/180,px=-Math.sin(a),py=Math.cos(a);
    return '<circle cx="'+n2(x+px*4.6)+'" cy="'+n2(y+py*4.6)+'" r="2.4" fill="'+INK+'"/><circle cx="'+n2(x-px*4.6)+'" cy="'+n2(y-py*4.6)+'" r="2.4" fill="'+INK+'"/>';
  }
  function lpAround(x,y,outDeg,count){
    var offs=count===1?[0]:count===2?[-42,42]:count===3?[-58,0,58]:[],out="";
    for(var i=0;i<offs.length;i++){
      var a=(outDeg+offs[i])*Math.PI/180;
      out+=dots(x+Math.cos(a)*22,y+Math.sin(a)*22,outDeg+offs[i]);
    }
    return out;
  }
  function bondLines(x1,y1,x2,y2,order){
    var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1,px=-dy/len,py=dx/len;
    var offs=order===1?[0]:order===2?[-4,4]:[-6,0,6],out="";
    for(var i=0;i<offs.length;i++){
      out+='<line x1="'+n2(x1+px*offs[i])+'" y1="'+n2(y1+py*offs[i])+'" x2="'+n2(x2+px*offs[i])+'" y2="'+n2(y2+py*offs[i])+'" stroke="'+INK+'" stroke-width="2"/>';
    }
    return out;
  }
  var body="";
  if(spec.pair){
    var ax=CX-48,ay=CY,bx=CX+48,by=CY;
    body+=bondLines(ax+15,ay,bx-15,by,spec.b);
    body+=lpAround(ax,ay,180,spec.pair[0].lp);
    body+=lpAround(bx,by,0,spec.pair[1].lp);
    body+=txt(ax,ay,spec.pair[0].s,16,true)+txt(bx,by,spec.pair[1].s,16,true);
  }else{
    var dirs=spec.t.length===1?[[1,0]]:spec.t.length===2?[[-1,0],[1,0]]:spec.t.length===3?[[-1,0],[1,0],[0,-1]]:[[ -1,0],[1,0],[0,-1],[0,1]];
    var R=56,used={},i,d,tx,ty;
    for(i=0;i<spec.t.length;i++){
      d=dirs[i];used[d[0]+","+d[1]]=1;
      tx=CX+d[0]*R;ty=CY+d[1]*R;
      body+=bondLines(CX+d[0]*15,CY+d[1]*15,tx-d[0]*15,ty-d[1]*15,spec.t[i].b);
    }
    var free=[[0,1],[0,-1],[-1,0],[1,0]].filter(function(f){return !used[f[0]+","+f[1]];});
    for(i=0;i<spec.clp&&i<free.length;i++){
      d=free[i];
      body+=dots(CX+d[0]*22,CY+d[1]*22,d[0]!==0?0:90);
    }
    for(i=0;i<spec.t.length;i++){
      d=dirs[i];tx=CX+d[0]*R;ty=CY+d[1]*R;
      var deg=Math.atan2(d[1],d[0])*180/Math.PI;
      body+=lpAround(tx,ty,deg,spec.t[i].lp);
      body+=txt(tx,ty,spec.t[i].s,16,true);
    }
    body+=txt(CX,CY,spec.c,16,true);
    if(spec.ch){
      body+='<path d="M 58 30 L 46 30 L 46 160 L 58 160 M 262 30 L 274 30 L 274 160 L 262 160" fill="none" stroke="'+INK+'" stroke-width="2"/>';
      body+=txt(288,42,spec.ch,16,true);
    }
  }
  return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lewis structure of '+formula+'">'+body+'</svg>';
}
function chemShiftedLatticeSVG(){
  var INK="#17352a",ALT="#b3541e",W=320,H=190;
  function ion(x,y,cat){
    return '<circle cx="'+x+'" cy="'+y+'" r="17" fill="'+(cat?"#dcefe2":"#f7e3d3")+'" stroke="'+INK+'" stroke-width="1.6"/><text x="'+x+'" y="'+y+'" font-size="16" fill="'+INK+'" text-anchor="middle" dominant-baseline="central" font-weight="bold">'+(cat?"+":"-")+'</text>';
  }
  var xs=[70,124,178,232],body="",i;
  body+='<line x1="52" y1="30" x2="102" y2="30" stroke="'+INK+'" stroke-width="2"/><polygon points="102,30 92,25 92,35" fill="'+INK+'"/>';
  body+='<text x="112" y="30" font-size="12" fill="'+INK+'" dominant-baseline="central">one layer shifted sideways</text>';
  for(i=0;i<xs.length;i++){body+=ion(xs[i],68,i%2===0);}
  body+='<line x1="30" y1="106" x2="290" y2="106" stroke="'+ALT+'" stroke-width="1.6" stroke-dasharray="6 5"/>';
  body+='<text x="290" y="94" font-size="11" fill="'+ALT+'" text-anchor="end">plane</text>';
  for(i=0;i<xs.length;i++){body+=ion(xs[i],144,i%2===0);}
  return '<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram: one layer of an ionic lattice shifted sideways by one ion spacing, so ions of the same charge face each other across a plane">'+body+'</svg>';
}

/* ============ Condensed structure figures (Tranche 7, Nov 2026) ============
   A condensed structural formula is parsed into a graph of group tiles
   (CH3, CH2, CH, COOH, and so on) joined by single, double, or triple
   bonds, with bracketed groups drawn as branches. The parse is strict:
   every group tile's incident bond-order sum must equal the valence the
   group has in the bank's own condensed notation, and any formula the
   parser cannot account for completely returns null, so the entry
   carries no figure rather than a wrong one. The diagram transcribes
   the condensed formula already printed in the stem; it adds no atoms,
   bonds, or positions the formula does not state. Ring shorthand
   "(CH2)n ring" draws a polygon of CH2 tiles, and benzene draws as the
   usual hexagon with a circle. Disubstituted benzene formulas such as
   C6H4Cl2 are molecular formulas, not structures, and return null. */
var CHEM_SUBD={"\u2082":2,"\u2083":3,"\u2084":4,"\u2085":5,"\u2086":6,"\u2087":7,"\u2088":8,"\u2089":9};
var CHEM_TOKENS=[
 ["CONH\u2082",{C:1,O:1,N:1,H:2},1],
 ["COOH",{C:1,O:2,H:1},1],
 ["C\u2086H\u2085",{C:6,H:5},1],
 ["C\u2086H\u2084",{C:6,H:4},2],
 ["C\u2082H\u2085",{C:2,H:5},1],
 ["C\u2083H\u2087",{C:3,H:7},1],
 ["C\u2084H\u2089",{C:4,H:9},1],
 ["CH\u2083",{C:1,H:3},1],
 ["CH\u2082",{C:1,H:2},2],
 ["CH\u2084",{C:1,H:4},0],
 ["CHO",{C:1,H:1,O:1},1],
 ["NH\u2082",{N:1,H:2},1],
 ["CH",{C:1,H:1},3],
 ["CO",{C:1,O:1},2],
 ["Cl",{Cl:1},1],
 ["Br",{Br:1},1],
 ["OH",{O:1,H:1},1],
 ["C",{C:1},4],
 ["O",{O:1},2],
 ["H",{H:1},1],
 ["F",{F:1},1],
 ["I",{I:1},1]
];
var CHEM_TOKEN_MAP={};
CHEM_TOKENS.forEach(function(t){CHEM_TOKEN_MAP[t[0]]=t;});
function chemParseSeq(str){
  var items=[],bonds=[],queued=[],i=0,pending=1;
  function clone(o){return JSON.parse(JSON.stringify(o));}
  while(i<str.length){
    var ch=str.charAt(i);
    if(ch===" "){i++;continue;}
    if(ch==="="||ch==="\u2261"){
      if(pending!==1)return null;
      pending=(ch==="=")?2:3; i++; continue;
    }
    if(ch==="("){
      if(pending!==1)return null;
      var depth=0,j=i;
      for(;j<str.length;j++){
        var cj=str.charAt(j);
        if(cj==="(")depth++;
        else if(cj===")"){depth--; if(depth===0)break;}
      }
      if(j>=str.length||depth!==0)return null;
      var inner=chemParseSeq(str.slice(i+1,j));
      if(!inner)return null;
      /* A bracketed substituent on its own, as in CH3CH(OH)CH3, parses to
         an empty sequence with the group left queued; promote the queued
         group to the branch sequence so the branch is not lost. */
      if(inner.seq.length===0){
        if(inner.queued&&inner.queued.length){
          var qItem=inner.queued[0].seq[0];
          qItem.branches=inner.queued.slice(1);
          inner={seq:[qItem],bonds:[]};
        }else{return null;}
      }
      var rep=1,k=j+1;
      if(k<str.length&&CHEM_SUBD[str.charAt(k)]!==undefined){rep=CHEM_SUBD[str.charAt(k)];k++;}
      if(inner.seq.length===1&&inner.seq[0].label==="CH\u2082"&&inner.seq[0].branches.length===0&&rep>=2&&items.length>0){
        for(var r=0;r<rep;r++){bonds.push(1); items.push(clone(inner.seq[0]));}
      }else{
        for(var r2=0;r2<rep;r2++){
          if(items.length>0){items[items.length-1].branches.push(clone(inner));}
          else{queued.push(clone(inner));}
        }
      }
      i=k; continue;
    }
    var matched=null;
    for(var t=0;t<CHEM_TOKENS.length;t++){
      if(str.substr(i,CHEM_TOKENS[t][0].length)===CHEM_TOKENS[t][0]){matched=CHEM_TOKENS[t][0];break;}
    }
    if(!matched)return null;
    /* "CHOH" is a CH group bearing an OH group, not the aldehyde group
       CHO followed by H; condensed notation never writes the latter. */
    if(matched==="CHO"&&str.substr(i,4)==="CHOH")matched="CH";
    /* Halogens, OH, and NH2 written mid-sequence are substituents on the
       previous group (CH3CHClCH3, CH3CHOHCH3), not links in the chain:
       attach them as branches and let the chain continue past them. */
    if(matched==="Cl"||matched==="Br"||matched==="F"||matched==="I"||matched==="OH"||matched==="NH\u2082"){
      if(pending!==1)return null;
      var sbr={seq:[{label:matched,branches:[]}],bonds:[]};
      if(items.length>0){items[items.length-1].branches.push(sbr);}
      else{queued.push(sbr);}
      i+=matched.length; continue;
    }
    var item={label:matched,branches:queued}; queued=[];
    if(items.length>0)bonds.push(pending);
    items.push(item); pending=1; i+=matched.length;
  }
  if(pending!==1)return null;
  return {seq:items,bonds:bonds,queued:queued};
}
function chemBuildGraph(tree){
  var nodes=[],edges=[],occ={},failed=false;
  var SLOTS=[[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,-2],[0,2]];
  function placeSeq(seq,bonds,gx,gy,dx,dy){
    var first=-1,prev=-1;
    for(var idx=0;idx<seq.length;idx++){
      var it=seq[idx];
      var x=gx+dx*idx, y=gy+dy*idx;
      var key=x+","+y;
      if(occ[key]){failed=true;return -1;}
      occ[key]=1;
      var id=nodes.length;
      nodes.push({label:it.label,gx:x,gy:y});
      if(first<0)first=id;
      if(prev>=0)edges.push([prev,id,bonds[idx-1]||1]);
      prev=id;
      for(var b=0;b<it.branches.length;b++){
        var slot=SLOTS[b%SLOTS.length];
        var br=it.branches[b];
        var bid=placeSeq(br.seq,br.bonds,x+slot[0],y+slot[1],slot[0],slot[1]<0?-1:1);
        if(bid<0){failed=true;return -1;}
        edges.push([id,bid,1]);
      }
    }
    return first;
  }
  var first=placeSeq(tree.seq,tree.bonds,0,0,1,0);
  if(failed||first<0)return null;
  return {nodes:nodes,edges:edges};
}
function chemValidateGraph(g){
  var sums=[],atoms={},i;
  for(i=0;i<g.nodes.length;i++)sums.push(0);
  g.edges.forEach(function(e){sums[e[0]]+=e[2]; sums[e[1]]+=e[2];});
  for(i=0;i<g.nodes.length;i++){
    var spec=CHEM_TOKEN_MAP[g.nodes[i].label];
    if(!spec||sums[i]!==spec[2])return null;
    var at=spec[1];
    for(var k in at){atoms[k]=(atoms[k]||0)+at[k];}
  }
  return atoms;
}
function chemFigParts(src){
  if(typeof src!=="string")return null;
  var s=src.trim(),INK="#17352a";
  if(s==="six carbon ring, C\u2086H\u2086"||s==="C\u2086H\u2086 ring"){
    var bbody='<polygon points="110,28 168,61 168,129 110,162 52,129 52,61" fill="none" stroke="'+INK+'" stroke-width="2.2"/><circle cx="110" cy="95" r="30" fill="none" stroke="'+INK+'" stroke-width="2"/>';
    return {body:bbody,w:220,h:190,atoms:{C:6,H:6}};
  }
  var rm=s.match(/^\((CH\u2082)\)(.+) ring$/);
  if(rm){
    var n=CHEM_SUBD[rm[2]];
    if(!n||n<3||n>8)return null;
    var cx=110,cy=95,R=Math.max(34,23/Math.sin(Math.PI/n)),pts=[],i2,rbody="";
    for(i2=0;i2<n;i2++){var a=-Math.PI/2+i2*2*Math.PI/n; pts.push([cx+R*Math.cos(a),cy+R*Math.sin(a)]);}
    for(i2=0;i2<n;i2++){
      var p1=pts[i2],p2=pts[(i2+1)%n];
      rbody+='<line x1="'+fmt(p1[0],1)+'" y1="'+fmt(p1[1],1)+'" x2="'+fmt(p2[0],1)+'" y2="'+fmt(p2[1],1)+'" stroke="'+INK+'" stroke-width="2"/>';
    }
    for(i2=0;i2<n;i2++){
      rbody+='<circle cx="'+fmt(pts[i2][0],1)+'" cy="'+fmt(pts[i2][1],1)+'" r="16" fill="#eef6f0" stroke="'+INK+'" stroke-width="1.4"/>'+figText(pts[i2][0],pts[i2][1],"CH\u2082",11,true);
    }
    return {body:rbody,w:220,h:190,atoms:{C:n,H:2*n}};
  }
  var tree=chemParseSeq(s);
  if(!tree||!tree.seq.length)return null;
  var g=chemBuildGraph(tree);
  if(!g)return null;
  var atoms=chemValidateGraph(g);
  if(!atoms)return null;
  var mnx=1e9,mxx=-1e9,mny=1e9,mxy=-1e9;
  g.nodes.forEach(function(nd){
    mnx=Math.min(mnx,nd.gx); mxx=Math.max(mxx,nd.gx);
    mny=Math.min(mny,nd.gy); mxy=Math.max(mxy,nd.gy);
  });
  function X(nd){return 48+(nd.gx-mnx)*62;}
  function Y(nd){return 46+(nd.gy-mny)*52;}
  var W=(mxx-mnx)*62+96, H=(mxy-mny)*52+92, body="";
  g.edges.forEach(function(e){
    var a=g.nodes[e[0]],b=g.nodes[e[1]];
    var x1=X(a),y1=Y(a),x2=X(b),y2=Y(b);
    var dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy)||1,px=-dy/len,py=dx/len;
    var offs=e[2]===1?[0]:e[2]===2?[-3.6,3.6]:[-4.6,0,4.6];
    offs.forEach(function(off){
      body+='<line x1="'+fmt(x1+px*off,1)+'" y1="'+fmt(y1+py*off,1)+'" x2="'+fmt(x2+px*off,1)+'" y2="'+fmt(y2+py*off,1)+'" stroke="'+INK+'" stroke-width="2"/>';
    });
  });
  g.nodes.forEach(function(nd){
    var wpx=Math.max(34,nd.label.length*8.2+16);
    body+='<rect x="'+fmt(X(nd)-wpx/2,1)+'" y="'+fmt(Y(nd)-14,1)+'" width="'+fmt(wpx,1)+'" height="28" rx="7" fill="#eef6f0" stroke="'+INK+'" stroke-width="1.4"/>';
    body+=figText(X(nd),Y(nd)+1,nd.label,13,true);
  });
  return {body:body,w:W,h:H,atoms:atoms};
}
function chemCondensedFigure(src){
  var p=chemFigParts(src);
  if(!p)return null;
  return '<svg viewBox="0 0 '+p.w+' '+p.h+'" width="340" height="'+Math.round(340*p.h/p.w)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Condensed structure diagram for '+src+'">'+p.body+'</svg>';
}
function chemMultiFigure(srcs,labels){
  var parts=[],i,p;
  for(i=0;i<srcs.length;i++){
    p=chemFigParts(srcs[i]);
    if(!p)return null;
    parts.push(p);
  }
  var W=0,H=0;
  parts.forEach(function(p2){W=Math.max(W,p2.w); H+=p2.h+(labels?18:6);});
  var body="",y=0;
  parts.forEach(function(p2,idx){
    if(labels){body+=figText(14,y+13,labels[idx],13,true,"start"); y+=18;}
    body+='<g transform="translate(0,'+y+')">'+p2.body+'</g>';
    y+=p2.h+6;
  });
  return '<svg viewBox="0 0 '+W+' '+H+'" width="340" height="'+Math.round(340*H/W)+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Condensed structure diagrams">'+body+'</svg>';
}
function chemPairFigure(a,b){
  return chemMultiFigure([a,b],["A","B"]);
}
function chemCondensedInfo(src){
  var p=chemFigParts(src);
  return p?{atoms:p.atoms}:null;
}
