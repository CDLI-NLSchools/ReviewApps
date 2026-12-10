// Math 3201 shared bank helpers, carried verbatim from the standalone
// app's bank source: the bank-local helpers the first builds use,
// plus the graph helpers for Units 2 to 4.
/* ================= bank-local helpers (Unit 1-4 builds) ================= */
function gcd2(x,y){x=Math.abs(x);y=Math.abs(y);while(y){var t=x%y;x=y;y=t;}return x||1;}
function frN(n,d){var g=gcd2(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}if(d===1)return ""+n;return "\\frac{"+n+"}{"+d+"}";}
function linS(a,b){var s;if(a===1)s="x";else if(a===-1)s="-x";else if(a===0)s="";else s=a+"x";if(b===0)return s===""?"0":s;if(s==="")return ""+b;return s+(b>0?" + "+b:" - "+(-b));}
function linF(r){if(r===0)return "x";return "(x "+(r>0?"- "+r:"+ "+(-r))+")";}
function quadS(a,b,c){var s;if(a===1)s="x^2";else if(a===-1)s="-x^2";else s=a+"x^2";if(b!==0)s+=(b>0?" + ":" - ")+(Math.abs(b)===1?"x":Math.abs(b)+"x");if(c!==0)s+=(c>0?" + ":" - ")+Math.abs(c);return s;}
function quadR(r1,r2){return quadS(1,-(r1+r2),r1*r2);}
function FR(n,d){return "\\frac{"+n+"}{"+d+"}";}
function MV(s){return "\\("+s+"\\)";}

/* ================= graph helpers for Units 2 to 4 ================= */
/* The function plotters that lived here were promoted into the shell in stage 2B as functionPlotSVG and clipCurveSVG, snippets/figmath.js.txt. */
function tblHTML(xs,ys,xh,yh){
  var s='<table><tr><th>'+xh+'</th>';xs.forEach(function(x){s+='<td>'+x+'</td>';});
  s+='</tr><tr><th>'+yh+'</th>';ys.forEach(function(y){s+='<td>'+(y===null?'?':y)+'</td>';});
  return s+'</tr></table>';
}


/* ================= Venn builders, moved from bank-u7.js (Graphics pass tranche 4) ================= */
function venn3(aO,bO,cO,ab,ac,bc,abc,none,lA,lB,lC){
  var s="<svg viewBox='0 0 220 172' width='220' height='172' xmlns='http://www.w3.org/2000/svg'>"
  +"<rect x='4' y='4' width='212' height='164' fill='none' stroke='#888'/>"
  +"<circle cx='110' cy='64' r='40' fill='#3a7bd5' fill-opacity='0.20' stroke='#3a7bd5'/>"
  +"<circle cx='82' cy='110' r='40' fill='#27ae60' fill-opacity='0.20' stroke='#27ae60'/>"
  +"<circle cx='138' cy='110' r='40' fill='#e67e22' fill-opacity='0.20' stroke='#e67e22'/>"
  +"<text x='14' y='20' font-size='12' fill='#666'>U</text>"
  +"<text x='110' y='16' font-size='13' font-weight='bold' text-anchor='middle' fill='#2c5f9e'>"+lA+"</text>"
  +"<text x='30' y='88' font-size='13' font-weight='bold' fill='#1e8449'>"+lB+"</text>"
  +"<text x='178' y='88' font-size='13' font-weight='bold' fill='#b35c14'>"+lC+"</text>"
  +"<text x='110' y='45' font-size='13' text-anchor='middle'>"+aO+"</text>"
  +"<text x='52' y='133' font-size='13' text-anchor='middle'>"+bO+"</text>"
  +"<text x='168' y='133' font-size='13' text-anchor='middle'>"+cO+"</text>"
  +"<text x='83' y='86' font-size='13' text-anchor='middle'>"+ab+"</text>"
  +"<text x='137' y='86' font-size='13' text-anchor='middle'>"+ac+"</text>"
  +"<text x='110' y='133' font-size='13' text-anchor='middle'>"+bc+"</text>"
  +"<text x='110' y='106' font-size='13' text-anchor='middle'>"+abc+"</text>"
  +"<text x='208' y='162' font-size='13' text-anchor='end'>"+none+"</text>";
  return s+"</svg>";
}
