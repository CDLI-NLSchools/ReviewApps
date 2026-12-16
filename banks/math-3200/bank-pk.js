// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// CRMARKS: u1-pk-factor-common=2
// CRMARKS: u1-pk-factor-trinomial=2
// CRMARKS: u1-pk-factor-nonmonic=2
// CRMARKS: u1-pk-factor-test=2
// CRMARKS: u1-pk-solve-strategies=2
// CRMARKS: u2-pk-vertex-read=2
// CRMARKS: u2-pk-vertex-standard=2
// CRMARKS: u2-pk-complete-square=2
// CRMARKS: u2-pk-npv-basic=2
// CRMARKS: u2-pk-npv-quadratic=2
// CRMARKS: u3-pk-defined-values=2
// CRMARKS: u3-pk-extraneous-why=3
// CRMARKS: u3-pk-which-is-solution=2
// CRMARKS: u4-pk-read-sketch=2
// CRMARKS: u4-pk-same-reference=2
// CRMARKS: u4-pk-point-ratios=2
// CRMARKS: u4-pk-exact-values=2
// CRMARKS: u4-pk-solve-equation=2
// CRMARKS: u6-pk-sign-statements=2
// CRMARKS: u7-pk-laws-integral=2
// CRMARKS: u7-pk-laws-rational=2
// CRMARKS: u7-pk-recip-features=2
// CRMARKS: u7-pk-reciprocal-values=2
// CRMARKS: u8-pk-rational-exp=2
// CRMARKS: u8-pk-product-law=2
// CRMARKS: u8-pk-sqrt-eval=2
// CRMARKS: u9-pk-binom-expand=2
// CRMARKS: u9-pk-monomial-expand=2
// CRMARKS: u9-pk-binomial-expand=2
// CRMARKS: u9-bridge-tree=2
// Reverse bimodal registration, November 20, 2026 (Bimodal-Classification-SR-Pools-2026-11-20.md).
// BIMODAL: u1-pk-factor-common=b
// BIMODAL: u1-pk-factor-trinomial=b
// BIMODAL: u1-pk-factor-nonmonic=b
// BIMODAL: u1-pk-factor-test=b
// BIMODAL: u1-pk-solve-strategies=b
// BIMODAL: u2-pk-vertex-read=a
// BIMODAL: u2-pk-vertex-standard=a
// BIMODAL: u2-pk-complete-square=a
// BIMODAL: u2-pk-npv-basic=b
// BIMODAL: u2-pk-npv-quadratic=a
// BIMODAL: u3-pk-defined-values=b
// BIMODAL: u3-pk-extraneous-why=b
// BIMODAL: u3-pk-which-is-solution=a
// BIMODAL: u4-pk-read-sketch=a
// BIMODAL: u4-pk-same-reference=a
// BIMODAL: u4-pk-point-ratios=a
// BIMODAL: u4-pk-exact-values=a
// BIMODAL: u4-pk-solve-equation=b
// BIMODAL: u6-pk-sign-statements=a
// BIMODAL: u7-pk-laws-integral=b
// BIMODAL: u7-pk-laws-rational=b
// BIMODAL: u7-pk-recip-features=b
// BIMODAL: u7-pk-reciprocal-values=a
// BIMODAL: u8-pk-rational-exp=a
// BIMODAL: u8-pk-product-law=a
// BIMODAL: u8-pk-sqrt-eval=a
// BIMODAL: u9-pk-binom-expand=b
// BIMODAL: u9-pk-monomial-expand=b
// BIMODAL: u9-pk-binomial-expand=b
// BIMODAL: u9-bridge-tree=a
/* Math 3200 PK tranche (November 16, 2026). Prior knowledge check entries
   for all nine units, per Math-3200-PK-Tranche-Spec-2026-11-16.md. Borrowed
   generators are verbatim copies from the Mathematics 2200 and Mathematics
   1201 banks (only the entry id, unit, host indicator tag and tranche
   metadata differ); the four Unit 9 counting entries are authored bridge
   items under Section 7 of the rollout plan, grounded in Grade 7 and 8
   probability work on systematic listing and tree diagrams, with solutions
   written from pre-teaching resources only. The feeder helper functions
   the borrowed generators call, and that neither the shell nor this bank
   defines, are ported verbatim below. No CRMARKS lines are carried over:
   borrowed entries bring no CR marks into this bank, on the Math 9 tranche
   convention. */
function u3Gcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a||1; }
function u3PolyS(cf){ /* coefficients, highest degree first, to a polynomial string in x */
  var out="", first=true, n=cf.length-1, i, c, p, term;
  for(i=0;i<cf.length;i++){ c=cf[i]; p=n-i; if(c===0) continue;
    if(p===0) term=""+Math.abs(c);
    else { var base=(p===1?"x":"x^"+p); term=(Math.abs(c)===1?base:Math.abs(c)+base); }
    if(first){ out=(c<0?"-":"")+term; first=false; }
    else out+=(c<0?" - ":" + ")+term;
  }
  return out===""?"0":out;
}
function u3Opts(key,cands){ /* first 3 candidate strings distinct from the key and each other */
  var out=[], seen={}; seen[key]=1;
  for(var i=0;i<cands.length;i++){ var s=String(cands[i]);
    if(!seen[s]){ seen[s]=1; out.push(s); if(out.length===3) break; } }
  return out;
}
function u3TwoFac(s1,s2){ /* two factor strings concatenated in a fixed (alphabetical) order */
  return s1<=s2 ? s1+s2 : s2+s1;
}
function u3FacS(r){ /* factor (x - r) as a string, for a root r */
  if(r===0) return "x";
  return r>0?"(x - "+r+")":"(x + "+(-r)+")";
}
function u3QuadS(a,b,c){ return u3PolyS([a,b,c]); }
function u3FacLinS(p,q){ /* factor (px + q) as a string, p >= 1 */
  if(q===0) return p===1?"x":"("+p+"x)";
  var lead=(p===1?"x":p+"x");
  return "("+lead+(q>0?" + "+q:" - "+(-q))+")";
}
function u3BinS(r){ /* binomial text for a root r: x - r, x + |r|, or x */
  if(r===0) return "x";
  return r>0?"x - "+r:"x + "+(-r);
}
function u3InnerS(coef,v,k){ /* inner linear expression: coef*v + k, coef >= 1 */
  var s=(coef===1?v:coef+v);
  if(k>0) s+=" + "+k; else if(k<0) s+=" - "+(-k);
  return s;
}
function u3PairNum(a,b){ /* solution-set option for two integer roots, ascending */
  var lo=Math.min(a,b), hi=Math.max(a,b);
  return "\\(x = "+lo+" \\text{ or } x = "+hi+"\\)";
}
function u3SignCands(r1,r2){ /* distractor solution-set options for integer roots r1, r2 */
  return [ u3PairNum(-r1,-r2), u3PairNum(-r1,r2), u3PairNum(r1,-r2),
           u3PairNum(r1+r2, r1*r2), u3PairNum(r1-1, r2), u3PairNum(r1, r2+1),
           u3PairNum(r1+1, r2), u3PairNum(r1, r2-1), u3PairNum(r2-r1, r1+r2),
           u3PairNum(r1-1, r2+1), u3PairNum(r1-2, r2), u3PairNum(r1, r2+2) ];
}
function u2VS(a,p,q){ /* vertex form a(x - p)^2 + q as a string */
  var s=(a===1?"":a===-1?"-":""+a);
  if(p===0) s+="x^2";
  else s+="(x"+(p>0?" - "+p:" + "+(-p))+")^2";
  if(q>0) s+=" + "+q; else if(q<0) s+=" - "+(-q);
  return s;
}
function u2Pair(x,y){ return "\\(("+x+", "+y+")\\)"; }
function u2Std(a,b,c){ /* ax^2 + bx + c as a string */
  var s=(a===1?"x^2":a===-1?"-x^2":a+"x^2");
  if(b!==0) s+=(b>0?" + ":" - ")+(Math.abs(b)===1?"x":Math.abs(b)+"x");
  if(c!==0) s+=(c>0?" + ":" - ")+Math.abs(c);
  return s;
}
function u2JoinSigned(nums){ var out=""; nums.forEach(function(v,i){ if(i===0) out=""+v; else out+=(v<0?" - "+(-v):" + "+v); }); return out; }
function u2QuadB(B){ /* x^2 + Bx as a string, B nonzero */
  return "x^2"+(B>0?" + ":" - ")+(Math.abs(B)===1?"x":Math.abs(B)+"x");
}
function u5frac(n,d){return "\\frac{"+n+"}{"+d+"}";}
function u5wrap(s){return "\\("+s+"\\)";}
function u5dis(correct,cands,n){var out=[],seen={};seen[String(correct)]=1;for(var i=0;i<cands.length&&out.length<n;i++){var s=String(cands[i]);if(!seen[s]){seen[s]=1;out.push(s);}}return out;}
function u5lin(a,b){if(a===0)return ""+b;var s=(a===1?"x":(a===-1?"-x":a+"x"));if(b>0)s+=" + "+b;else if(b<0)s+=" - "+(-b);return s;}
function u5twoRoots(){var r1=pick(U5NZ),r2=pick(U5NZ),t=0;while(r2===r1&&t<60){r2=pick(U5NZ);t++;}return [r1,r2];}
function u5npvStr(vals){var v=vals.slice().sort(function(x,y){return x-y;});return v.map(function(z){return "x \\ne "+z;}).join(", ");}
function u5par(a,b){return "("+u5lin(a,b)+")";}
var U5NZ=[-6,-5,-4,-3,-2,-1,1,2,3,4,5,6];
function u5quad(a,b,c){var s=(a===1?"x^2":(a===-1?"-x^2":a+"x^2"));if(b>0)s+=" + "+(b===1?"x":b+"x");else if(b<0)s+=" - "+(b===-1?"x":(-b)+"x");if(c>0)s+=" + "+c;else if(c<0)s+=" - "+(-c);return s;}
function u4sgn(n){return n>0?" + "+n:(n<0?" - "+(-n):"");}
function u4dis(correct,cands,n){
  var out=[],seen={};seen[String(correct)]=1;
  for(var i=0;i<cands.length&&out.length<n;i++){var s=String(cands[i]);if(!seen[s]){seen[s]=1;out.push(s);}}
  return out;
}
function n5lin(a, b) { var s; if (a === 1) s = "x"; else if (a === -1) s = "-x"; else s = fmt(a) + "x"; if (b > 0) s += "+" + fmt(b); else if (b < 0) s += "-" + fmt(-b); return s; }
function u1dist3(correct, cands) { /* first three candidate strings that differ from the key and each other */
  var out = [];
  for (var i = 0; i < cands.length; i++) {
    var c = cands[i];
    if (c !== null && c !== undefined && c !== correct && out.indexOf(c) < 0) out.push(c);
    if (out.length === 3) break;
  }
  return out;
}
function u1quadOf(deg) { var p = ((deg % 360) + 360) % 360; return p < 90 ? 1 : p < 180 ? 2 : p < 270 ? 3 : 4; }
function u1refOf(deg) { var p = ((deg % 360) + 360) % 360; return p <= 90 ? p : p <= 180 ? 180 - p : p <= 270 ? p - 180 : 360 - p; }
function u1armSVG(deg) { /* axes, unit circle, rotation arc and terminal arm for a standard-position angle */
  var th = deg * Math.PI / 180, cx = 88, cy = 88, R = 64;
  var ex = cx + R * Math.cos(th), ey = cy - R * Math.sin(th);
  var large = Math.abs(deg) > 180 ? 1 : 0, sweep = deg >= 0 ? 0 : 1;
  var ax = cx + 38 * Math.cos(th), ay = cy - 38 * Math.sin(th);
  var out = '<svg viewBox="0 0 176 176" width="176" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Angle in standard position">';
  out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="none" stroke="' + FIG_INK + '" stroke-width="1.3"/>';
  out += '<line x1="' + (cx - R - 12) + '" y1="' + cy + '" x2="' + (cx + R + 12) + '" y2="' + cy + '" stroke="' + FIG_INK + '" stroke-width="1"/>';
  out += '<line x1="' + cx + '" y1="' + (cy - R - 12) + '" x2="' + cx + '" y2="' + (cy + R + 12) + '" stroke="' + FIG_INK + '" stroke-width="1"/>';
  out += '<path d="M ' + (cx + 38) + ' ' + cy + ' A 38 38 0 ' + large + ' ' + sweep + ' ' + fmt(ax, 1) + ' ' + fmt(ay, 1) + '" fill="none" stroke="' + FIG_ACC + '" stroke-width="2"/>';
  out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + fmt(ex, 1) + '" y2="' + fmt(ey, 1) + '" stroke="' + FIG_INK + '" stroke-width="2.2"/>';
  out += '<circle cx="' + fmt(ex, 1) + '" cy="' + fmt(ey, 1) + '" r="3.2" fill="' + FIG_ALT + '"/>';
  return out + '</svg>';
}
function u1fr(n, d) { /* signed reduced fraction as a KaTeX body (no delimiters) */
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  var g = u1gcd(n, d); n /= g; d /= g;
  var s = n < 0 ? "-" : ""; n = Math.abs(n);
  if (d === 1) return s + n;
  return s + "\\frac{" + n + "}{" + d + "}";
}
function u1gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function u1exact(kind, deg) { /* {s, v}: exact string and value of sin/cos/tan at a special degree, or null */
  var th = deg * Math.PI / 180, sv = Math.sin(th), cv = Math.cos(th), v;
  if (kind === "sin") v = sv;
  else if (kind === "cos") v = cv;
  else { if (Math.abs(cv) < 1e-9) return null; v = sv / cv; }
  var mag = u1mag(kind, Math.abs(v));
  if (mag === null) return null;
  return { s: (v < 0 && mag !== "0" ? "-" : "") + mag, v: v };
}
function u1mag(kind, av) { /* exact magnitude string for a special-angle ratio value */
  var table;
  if (kind === "sin" || kind === "cos") table = [[0, "0"], [0.5, "\\frac{1}{2}"], [0.7071, "\\frac{\\sqrt{2}}{2}"], [0.866, "\\frac{\\sqrt{3}}{2}"], [1, "1"]];
  else table = [[0, "0"], [0.5774, "\\frac{\\sqrt{3}}{3}"], [1, "1"], [1.7321, "\\sqrt{3}"]];
  for (var i = 0; i < table.length; i++) if (Math.abs(av - table[i][0]) < 0.01) return table[i][1];
  return null;
}
function u2EffectPanels(items){ /* parPanelsSVG panels for y = v x^2 items, at a common scale */
  function plain(d){ return d.replace(/\\frac\{(\d+)\}\{(\d+)\}/,"$1/$2"); }
  var maxAbs=1; items.forEach(function(it){ if(Math.abs(it.v)>maxAbs) maxAbs=Math.abs(it.v); });
  var yAbs=4*maxAbs, anyNeg=items.some(function(it){ return it.v<0; });
  var yr=anyNeg?[-yAbs*1.06, yAbs*1.06]:[-yAbs*0.16, yAbs*1.06];
  return parPanelsSVG(items.map(function(it){
    return {a:it.v, b:0, c:0, caption:(it.d===""?"y = x\u00B2":"y = "+plain(it.d)+"x\u00B2"), xrange:[-2,2], yrange:yr};
  }));
}
function parPanelsSVG(panels){
  var n=panels.length,pw=150,gap=10,W=n*pw+(n-1)*gap,ph=148,H=ph+22;
  var out='<svg viewBox="0 0 '+W+' '+H+'" width="'+W+'" height="'+H+'" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Parabolas compared side by side">';
  panels.forEach(function(p,idx){
    var ox=idx*(pw+gap),x0=p.xrange[0],x1=p.xrange[1],y0=p.yrange[0],y1=p.yrange[1];
    var mL=8,mR=8,mT=8,iw=pw-mL-mR,ih=ph-mT-8;
    function X(x){return ox+mL+(x-x0)/(x1-x0)*iw;}
    function Y(y){return mT+(y1-y)/(y1-y0)*ih;}
    out+='<rect x="'+ox+'" y="0" width="'+pw+'" height="'+ph+'" fill="none" stroke="#c9d4cd"/>';
    if(y0<0&&y1>0)out+='<line x1="'+ox+'" y1="'+fmt(Y(0),1)+'" x2="'+(ox+pw)+'" y2="'+fmt(Y(0),1)+'" stroke="#9db3a6" stroke-width="1.2"/>';
    if(x0<0&&x1>0)out+='<line x1="'+fmt(X(0),1)+'" y1="0" x2="'+fmt(X(0),1)+'" y2="'+ph+'" stroke="#9db3a6" stroke-width="1.2"/>';
    var d="",pen=false,i,x,y;
    for(i=0;i<=60;i++){
      x=x0+(x1-x0)*i/60;y=p.a*x*x+p.b*x+p.c;
      if(y<y0||y>y1){pen=false;continue;}
      d+=(pen?"L":"M")+fmt(X(x),1)+" "+fmt(Y(y),1);pen=true;
    }
    out+='<path d="'+d+'" fill="none" stroke="'+FIG_INK+'" stroke-width="2"/>';
    out+=_txt(ox+pw/2,ph+13,p.caption,11,true);
  });
  return out+'</svg>';
}
function u5gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a||1;}
function u5cp(c,e){if(e===0)return ""+c;var p=u5pow(e);return c===1?p:c+p;}
function u5pow(e){return e===0?"":(e===1?"x":"x^{"+e+"}");}
function u5fac(r,p){var s=u5par(1,-r);return p===1?s:s+"^"+p;}
function u5fr(n,d){if(d<0){n=-n;d=-d;}if(n===0)return "0";var g=u5gcd(n,d);n/=g;d/=g;var s=n<0?"-":"";n=Math.abs(n);if(d===1)return s+n;return s+"\\frac{"+n+"}{"+d+"}";}
function u5monoVal(cn,cd,e){ /* body for (cn/cd) * x^e, cn,cd positive and reduced, e any sign */
  var top,bot;
  if(e>=0){top=u5cp(cn,e);bot=(cd===1?"":""+cd);}
  else{top=""+cn;bot=(cd===1?"":cd)+u5pow(-e);}
  if(bot==="")return top;
  return "\\frac{"+top+"}{"+bot+"}";
}
function u6Lin(a,b){ /* ax + b as a string */
  var s=(a===1?"x":a===-1?"-x":a+"x");
  if(b>0) s+=" + "+b; else if(b<0) s+=" - "+(-b);
  return s;
}
function u6Quad(a,b,c){ /* ax^2 + bx + c as a string */
  var s=(a===1?"x^2":a===-1?"-x^2":a+"x^2");
  if(b!==0) s+=(b>0?" + ":" - ")+(Math.abs(b)===1?"x":Math.abs(b)+"x");
  if(c!==0) s+=(c>0?" + ":" - ")+Math.abs(c);
  return s;
}
function u6Pt(x,y){ return "("+fmt(x)+", "+fmt(y)+")"; }
function u3Nz(a, b) { var n = 0; while (n === 0) n = ri(a, b); return n; }
function u3Conv(A, B) {
  var out = [], i;
  for (i = 0; i < A.length + B.length - 1; i++) out.push(0);
  A.forEach(function (a, j) { B.forEach(function (b, k) { out[j + k] += a * b; }); });
  return out;
}
function u3PC(coeffs, v) { return u3Str(u3TermsOf(coeffs, v)); }
function u3Mul(P, Q) {
  var out = [];
  P.forEach(function (p) { Q.forEach(function (q) { out.push([p[0] * q[0], p[1] + q[1], p[2] + q[2]]); }); });
  return out;
}
function u3TermsOf(coeffs, v) {
  return coeffs.map(function (c, i) { var p = coeffs.length - 1 - i; return v === "y" ? [c, 0, p] : [c, p, 0]; });
}
function u3Par(coeffs, v) { return "(" + u3PC(coeffs, v) + ")"; }
function u3Alg(lines) { return "\\[ \\begin{aligned} " + lines.join(" \\\\ ") + " \\end{aligned} \\]"; }
function u3StrSeq(list) {
  var parts = list.filter(function (t) { return t[0] !== 0; });
  if (!parts.length) return "0";
  return parts.map(function (t, i) {
    var b = u3Body(t[0], t[1], t[2]);
    if (i === 0) return (t[0] < 0 ? "-" : "") + b;
    return (t[0] < 0 ? " - " : " + ") + b;
  }).join("");
}
function u3M(raw) { return "\\(" + raw + "\\)"; }
function u3DistrCoeffs(keyCoeffs, v, count) {
  var key = u3PC(keyCoeffs, v), seen = {}, out = [];
  shuffle(u3PerturbCoeffs(keyCoeffs)).forEach(function (c) {
    var s = u3PC(c, v);
    if (s !== key && !seen[s]) { seen[s] = 1; out.push(u3M(s)); }
  });
  var guard = 0;
  while (out.length < count && guard < 60) {
    guard++;
    var c2 = keyCoeffs.slice(), i = ri(1, keyCoeffs.length - 1);
    c2[i] += pick([-3, -2, -1, 1, 2, 3]);
    var s2 = u3PC(c2, v);
    if (s2 !== key && !seen[s2]) { seen[s2] = 1; out.push(u3M(s2)); }
  }
  return out.slice(0, count);
}
function u3Str(list) {
  var map = {}, keys = [];
  list.forEach(function (t) {
    if (t[0] === 0) return;
    var k = t[1] * 100 + t[2];
    if (map[k] === undefined) { map[k] = [0, t[1], t[2]]; keys.push(k); }
    map[k][0] += t[0];
  });
  var terms = keys.map(function (k) { return map[k]; }).filter(function (t) { return t[0] !== 0; });
  terms.sort(function (p, q) { var dp = p[1] + p[2], dq = q[1] + q[2]; if (dp !== dq) return dq - dp; return q[1] - p[1]; });
  if (!terms.length) return "0";
  return terms.map(function (t, i) {
    var b = u3Body(t[0], t[1], t[2]);
    if (i === 0) return (t[0] < 0 ? "-" : "") + b;
    return (t[0] < 0 ? " - " : " + ") + b;
  }).join("");
}
function u3Body(c, ex, ey) {
  var vp = u3VarPart(ex, ey);
  return (vp && Math.abs(c) === 1) ? vp : Math.abs(c) + vp;
}
function u3PerturbCoeffs(coeffs) {
  var out = [], i, c2;
  for (i = 1; i < coeffs.length; i++) {
    if (coeffs[i] !== 0) { c2 = coeffs.slice(); c2[i] = -c2[i]; out.push(c2); }
    c2 = coeffs.slice(); c2[i] += 1; out.push(c2);
    c2 = coeffs.slice(); c2[i] -= 1; out.push(c2);
    c2 = coeffs.slice(); c2[i] += 2; out.push(c2);
    c2 = coeffs.slice(); c2[i] -= 2; out.push(c2);
  }
  c2 = coeffs.slice(); c2[0] += 1; out.push(c2);
  if (coeffs[0] > 1) { c2 = coeffs.slice(); c2[0] -= 1; out.push(c2); }
  if (coeffs.length > 2) { c2 = coeffs.slice(); var t = c2[1]; c2[1] = c2[2]; c2[2] = t; out.push(c2); }
  return out;
}
function u3VarPart(ex, ey) {
  var s = "";
  if (ex > 0) s += "x" + (ex > 1 ? "^" + ex : "");
  if (ey > 0) s += "y" + (ey > 1 ? "^" + ey : "");
  return s;
}
function u3PerturbTerms(terms) {
  var base = [];
  var map = {}, keys = [];
  terms.forEach(function (t) { var k = t[1] * 100 + t[2]; if (map[k] === undefined) { map[k] = [0, t[1], t[2]]; keys.push(k); } map[k][0] += t[0]; });
  keys.forEach(function (k) { if (map[k][0] !== 0) base.push(map[k]); });
  var out = [];
  base.forEach(function (t, i) {
    [function (c) { return -c; }, function (c) { return c + 1; }, function (c) { return c - 1; }, function (c) { return c + 2; }].forEach(function (f) {
      var nt = base.map(function (g) { return g.slice(); });
      nt[i][0] = f(nt[i][0]);
      out.push(u3Str(nt));
    });
    var dropped = base.filter(function (g, j) { return j !== i; });
    if (dropped.length) out.push(u3Str(dropped));
  });
  return out;
}
function u2pickS3(ans,cands){
  var out=[],seen={};seen[ans]=1;
  for(var i=0;i<cands.length&&out.length<3;i++){var c=cands[i];if(typeof c==="string"&&c!==ans&&!seen[c]){seen[c]=1;out.push(c);}}
  return out;
}
function FR(n,d){return "\\frac{"+n+"}{"+d+"}";}
function u2red(n,d){var g=u2gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d;}return [n,d];}
function u2expStr(base,n,d){
  var r=u2red(n,d);
  if(r[0]===0)return "\\(1\\)";
  if(r[1]===1){if(r[0]===1)return "\\("+base+"\\)";return "\\("+base+"^{"+r[0]+"}\\)";}
  return "\\("+base+"^{"+FR(r[0],r[1])+"}\\)";
}
function u2radS(idx,rad){return idx===2?("\\sqrt{"+rad+"}"):("\\sqrt["+idx+"]{"+rad+"}");}
function u3PowDist(a, correctExp, pairs) {
  var out = [], seen = {};
  seen[String(correctExp)] = 1;
  for (var i = 0; i < pairs.length && out.length < 3; i++) {
    var e = pairs[i].v;
    if (!seen[String(e)]) { seen[String(e)] = 1; out.push({ t: "\\(" + a + "^{" + e + "}\\)", fb: pairs[i].fb }); }
  }
  return out;
}
// LEVELBASIS: u1-pk-factor-common=one cued step
E("u1-pk-factor-common",1,["3.1"],1,"gen",function(){
  /* Retested Dec 10, 2026 under the bare-"Factor:" ruling (a bare
     factor stem carries the full-factorization expectation; a
     greatest-common-factor check must leave a remainder that is
     unfactorable by construction). The guards already did that work
     and the ranges are unchanged: the remaining coefficients are
     coprime, its constant term is nonzero (so no factor of x is
     left), and a quadratic remainder is dealt only when its
     discriminant is not a perfect square, so it cannot split into
     binomials with rational coefficients. Two things changed.
     (1) The attempt loop now falls back to a fixed valid deal
     instead of being able to fall through with the last rejected
     parameters. (2) The distractors no longer include incomplete
     factorizations of the given polynomial (the numeric factor
     taken out alone, or the power of x taken out alone): those
     expand to exactly the given polynomial, so the item carried
     an equal-value option on every deal, and two of them whenever
     the middle coefficient was zero. The distractors are now
     named errors (the power of x taken out once too often or once
     too few with the bracket left as it stands, the bracket not
     divided by the numeric factor, a sign flipped inside the
     bracket, the numeric factor off by one, the constant term
     dropped), each filtered so its exact expansion differs from
     the given polynomial and from every other option. The solution
     also says why the remainder does not factor further, since
     having no common factor alone does not settle that. */
  var att=0, d, k, A2, A1, A0, inside, origP, okDeal=false;
  while(att<300){
    att++;
    d=ri(2,9); k=ri(1,2);
    A2=pick([0,1,2,3,-2,-3]); A1=ri(-9,9);
    A0=pick([-9,-8,-7,-6,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9]);
    var nz=(A2!==0?1:0)+(A1!==0?1:0)+1;
    if(nz<2) continue;
    if(u3Gcd(u3Gcd(A2,A1),A0)!==1) continue;
    if(A2!==0){ var disc0=A1*A1-4*A2*A0, dsq=Math.sqrt(disc0); if(disc0>=0&&dsq===Math.floor(dsq)) continue; }
    okDeal=true;
    break;
  }
  if(!okDeal){ d=3; k=1; A2=2; A1=5; A0=-4; }
  inside={0:A0,1:A1,2:A2};
  origP={}; Object.keys(inside).forEach(function(p){ origP[Number(p)+k]=d*inside[p]; });
  function polyPS(P){ var ps=Object.keys(P).map(Number).sort(function(x,y){return y-x;});
    /* rebuild with explicit degree so zero gaps are kept */
    var top=ps[0], arr=[], i;
    for(i=top;i>=0;i--) arr.push(P[i]||0);
    return u3PolyS(arr);
  }
  function monoS(c,pw){ return c+(pw>0?"x"+(pw>1?"^"+pw:""):""); }
  var gcfS=monoS(d,k);
  var insideS=polyPS(inside);
  var key=gcfS+"("+insideS+")";
  var scaled={0:d*A0,1:d*A1,2:d*A2};
  var specs=[ [d,k+1,inside],
              [d,k,scaled],
              [d,k,{0:-A0,1:A1,2:A2}],
              [d,k,{0:A0,1:-A1,2:A2}],
              [d,k-1,inside],
              [d+1,k,inside],
              [d,k,{0:0,1:A1,2:A2}],
              [d,k,{0:A0+(A0>0?1:-1),1:A1,2:A2}] ];
  function expKey(c,pw,P){ var out=[], i;
    for(i=0;i<=6;i++) out.push(i>=pw?c*(P[i-pw]||0):0);
    return out.join(",");
  }
  var cands=[], seenE={}; seenE[expKey(d,k,inside)]=1;
  specs.forEach(function(sp){
    if(sp[2][0]===0 && sp[2][1]===0 && sp[2][2]===0) return;
    var e=expKey(sp[0],sp[1],sp[2]);
    if(!seenE[e]){ seenE[e]=1; cands.push(monoS(sp[0],sp[1])+"("+polyPS(sp[2])+")"); }
  });
  var restTxt;
  if(A2===0){
    restTxt="the remaining factor \\("+insideS+"\\) is linear, with no factor common to its terms, so nothing further can be taken out:";
  } else {
    var disc=A1*A1-4*A2*A0;
    restTxt="the remaining factor \\("+insideS+"\\) has no factor common to all of its terms and does not split into two binomials: its discriminant is \\("+disc+"\\), "+
      (disc<0?"which is negative, so it has no real roots:":"which is not a perfect square, so its roots are not rational:");
  }
  return mcq("Factor completely: \\("+polyPS(origP)+"\\)",
    "\\("+key+"\\)",
    u3Opts("\\("+key+"\\)", cands.map(function(s){ return "\\("+s+"\\)"; })),
    "Factor out the greatest common factor first. Every term of \\("+polyPS(origP)+"\\) is divisible by \\("+gcfS+"\\), and "+restTxt+
    "\\[ "+polyPS(origP)+" = "+key+" \\]"+
    "So the complete factorization is <b>\\("+key+"\\)</b>.",
    {d:d, k:k});
});
// LEVELBASIS: u1-pk-factor-trinomial=one cued step
E("u1-pk-factor-trinomial",1,["3.1"],1,"gen",function(){
  var fam=pick(["monic","diffsq"]);
  if(fam==="monic"){
    var r1=ri(-9,9), r2=ri(-9,9), att=0;
    while(att<200 && (r1===0 || r2===0)){ att++; r1=ri(-9,9); r2=ri(-9,9); }
    var b=-(r1+r2), c=r1*r2;
    var key=u3TwoFac(u3FacS(r1), u3FacS(r2));
    function expM(x,y){ return [1, -(x+y), x*y]; }
    var candRoots=[[-r1,r2],[r1,-r2],[-r1,-r2],[r1+1,r2-1],[r1-1,r2+1],[r1+2,r2],[r1,r2+2]];
    var cands=[];
    candRoots.forEach(function(pr){ var e=expM(pr[0],pr[1]);
      if(e[1]!==b || e[2]!==c) cands.push(u3TwoFac(u3FacS(pr[0]), u3FacS(pr[1]))); });
    return mcq("Factor completely: \\("+u3QuadS(1,b,c)+"\\)",
      "\\("+key+"\\)", u3Opts("\\("+key+"\\)", cands.map(function(s){ return "\\("+s+"\\)"; })),
      "Look for two numbers with product \\("+c+"\\) and sum \\("+b+"\\): the numbers are \\("+(-r1)+"\\) and \\("+(-r2)+"\\), since \\(("+(-r1)+") \\times ("+(-r2)+") = "+c+"\\) and \\(("+(-r1)+") + ("+(-r2)+") = "+b+"\\)."+
      "\\[ "+u3QuadS(1,b,c)+" = "+key+" \\]"+
      "So the factorization is <b>\\("+key+"\\)</b>.",
      {fam:fam,shape:({monic:"monic trinomial",diffsq:"difference of squares"})[fam]});
  }
  /* difference of squares. Greatest common factor first (Dec 10, 2026
     ruling): A and B can share a factor g, in which case the terms
     share g^2 and the complete factorization carries g^2 out front
     with coprime binomials inside, never (4x - 6)(4x + 6) for
     16x^2 - 36. Distractors are named errors (both factors given the
     same sign, the squares left unrooted, one square root missed,
     only part of the common factor taken out, a root off by one),
     each filtered so its expansion differs from the given polynomial
     and from every other option. */
  var A=ri(2,9), B=ri(2,9), twoVar=Math.random()<0.5;
  var g=u3Gcd(A,B), a=A/g, b=B/g, G=g*g;
  var stemExpr=(A*A)+"x^2 - "+(B*B)+(twoVar?"y^2":"");
  function sqTerm(c,v){ return (c*c===1?(v?v+"^2":"1"):c*c+(v?v+"^2":"")); }
  var redExpr=sqTerm(a,"x")+" - "+sqTerm(b,twoVar?"y":"");
  function linDS(c,d){ /* (c x + d), d signed, d carried on y in the two-variable deals */
    var ad=Math.abs(d);
    return "("+(c===1?"x":c+"x")+(d<0?" - ":" + ")+(ad===1&&twoVar?"y":ad+(twoVar?"y":""))+")";
  }
  function prodDS(pf,c1,d1,c2,d2){ return (pf>1?pf:"")+linDS(c1,d1)+linDS(c2,d2); }
  var key3=prodDS(G,a,-b,a,b);
  var specs3=[ [G,a,-b,a,-b], [G,a,b,a,b], [1,A*A,-B*B,A*A,B*B],
               [G,a,-b*b,a,b*b], [G,a*a,-b,a*a,b], [g,a,-b,a,b],
               [G,a,-(b+1),a,b+1], [G,a+1,-b,a+1,b] ];
  var cands3=[], seen3={}; seen3[[A*A,0,-B*B].join(",")]=1;
  specs3.forEach(function(sp){
    var e=[sp[0]*sp[1]*sp[3], sp[0]*(sp[1]*sp[4]+sp[2]*sp[3]), sp[0]*sp[2]*sp[4]].join(",");
    if(!seen3[e]){ seen3[e]=1; cands3.push(prodDS(sp[0],sp[1],sp[2],sp[3],sp[4])); }
  });
  var root1=(a===1?"x":a+"x"), root2=(b===1?(twoVar?"y":"1"):b+(twoVar?"y":""));
  var dsLead=(G>1
    ? "Every term is divisible by \\("+G+"\\), so factor out the greatest common factor first: \\("+stemExpr+" = "+G+"("+redExpr+")\\). What remains is a difference of squares"
    : "Each term is a perfect square")+": \\("+sqTerm(a,"x")+" = ("+root1+")^2\\) and \\("+sqTerm(b,twoVar?"y":"")+" = ("+root2+")^2\\). A difference of squares factors as \\(u^2 - v^2 = (u - v)(u + v)\\):";
  return mcq("Factor completely: \\("+stemExpr+"\\)",
    "\\("+key3+"\\)", u3Opts("\\("+key3+"\\)", cands3.map(function(s3){ return "\\("+s3+"\\)"; })),
    dsLead+
    "\\[ "+stemExpr+(G>1?" = "+G+"("+redExpr+")":"")+" = "+key3+" \\]"+
    "So the complete factorization is <b>\\("+key3+"\\)</b>.",
    {fam:fam,shape:({monic:"monic trinomial",diffsq:"difference of squares"})[fam]});
});
// LEVELBASIS: u1-pk-factor-nonmonic=taught procedure, multi-step
E("u1-pk-factor-nonmonic",1,["3.1"],2,"gen",function(){
  var fam="nonmonic";
    var att2=0, p,q,r,s,a2,b2,c2;
    while(att2<300){
      att2++;
      p=pick([1,2,3]); r=pick([1,2,3]); q=ri(-6,6); s=ri(-6,6);
      if(q===0 || s===0) continue;
      a2=p*r; b2=p*s+q*r; c2=q*s;
      if(a2<2) continue;
      break;
    }
    /* Greatest common factor first (Dec 10, 2026 ruling): a dealt
       binomial such as (2x + 6) can carry a common factor of its own,
       and the product of the two binomial common factors is exactly
       the greatest common factor of the trinomial (the reduced
       binomials are coprime inside, so their product is too). The
       key carries that factor out front; the ranges are unchanged.
       Distractors are named errors (a sign flipped in one binomial
       or both, the constants or the leading coefficients swapped,
       the common factor dropped, a constant off by one or two), each
       filtered so its expansion differs from the given trinomial and
       from every other option. */
    var g1=u3Gcd(p,q), g2=u3Gcd(r,s), G=g1*g2;
    var P=p/g1, Q=q/g1, R=r/g2, S=s/g2;
    var pair2=u3TwoFac(u3FacLinS(P,Q), u3FacLinS(R,S));
    var key2=(G>1?G:"")+pair2;
    var red2=u3QuadS(a2/G,b2/G,c2/G);
    function expN(p1,q1,p2,q2){ return [p1*p2, p1*q2+q1*p2, q1*q2]; }
    var specs=[[G,P,-Q,R,S],[G,P,Q,R,-S],[G,P,-Q,R,-S],[G,P,S,R,Q],[G,R,Q,P,S],
               [1,P,Q,R,S],[G,P,Q+1,R,S],[G,P,Q,R,S+1],[G,P,Q-1,R,S],[G,P,Q,R,S-1],
               [G,P,Q+2,R,S],[G,P,Q,R,S+2]];
    var cands2=[], seen2={}; seen2[[a2,b2,c2].join(",")]=1;
    specs.forEach(function(sp){ var e0=expN(sp[1],sp[2],sp[3],sp[4]);
      var e=[sp[0]*e0[0], sp[0]*e0[1], sp[0]*e0[2]].join(",");
      if(!seen2[e]){ seen2[e]=1;
        cands2.push((sp[0]>1?sp[0]:"")+u3TwoFac(u3FacLinS(sp[1],sp[2]), u3FacLinS(sp[3],sp[4]))); } });
    function xTerm(co){ if(co===0) return ""; var t=(Math.abs(co)===1?"x":Math.abs(co)+"x"); return (co<0?" - ":" + ")+t; }
    function cTerm(co){ if(co===0) return ""; return (co<0?" - "+(-co):" + "+co); }
    var expLine=((a2/G)===1?"x^2":(a2/G)+"x^2")+xTerm(P*S)+xTerm(Q*R)+cTerm(Q*S);
    var lead2=(G>1
      ? "Every term is divisible by \\("+G+"\\), so factor out the greatest common factor first: \\("+u3QuadS(a2,b2,c2)+" = "+G+"("+red2+")\\). What remains factors as \\("+pair2+"\\), which can be checked by expanding:"
      : "The factor pair \\("+pair2+"\\) can be checked by expanding:");
    return mcq("Factor completely: \\("+u3QuadS(a2,b2,c2)+"\\)",
      "\\("+key2+"\\)", u3Opts("\\("+key2+"\\)", cands2.map(function(s2){ return "\\("+s2+"\\)"; })),
      lead2+
      "\\[ \\begin{aligned} "+pair2+" &= "+expLine+" \\\\ &= "+red2+" \\end{aligned} \\]"+
      (G>1 ? "Putting the greatest common factor back out front, the complete factorization is <b>\\("+key2+"\\)</b>."
           : "which matches the given trinomial, so the complete factorization is <b>\\("+key2+"\\)</b>."),
      {fam:fam});
});
// LEVELBASIS: u1-pk-factor-test=one cued step
E("u1-pk-factor-test",1,["3.1"],1,"gen",function(){
  var isFac=Math.random()<0.5;
  var k=ri(-6,6); if(k===0) k=3;
  var al=pick([1,2,3]), be=ri(-6,6);
  /* base = (x - k)(al x + be); P(k) = r0 */
  var a=al, b=be-al*k, c=-be*k;
  var r0=0;
  if(!isFac){ r0=pick([-5,-4,-3,-2,-1,1,2,3,4,5]); c+=r0; }
  var P=u3QuadS(a,b,c), val=a*k*k+b*k+c;
  var wk1=pick([1,2,3,4,6]), wk2=pick([-6,-4,-3,-2,-1,1,2,3,4,6]);
  if(wk2===val || wk2===0) wk2=val+3;
  var key, cands;
  if(isFac){
    key="Yes, because \\(P("+k+") = 0\\)";
    cands=["No, because \\(P("+k+") = 0\\)",
           "Yes, because \\(P("+k+") = "+wk1+"\\)",
           "No, because \\(P("+k+") = "+wk2+"\\)"];
  } else {
    key="No, because \\(P("+k+") = "+val+"\\)";
    cands=["Yes, because \\(P("+k+") = 0\\)",
           "Yes, because \\(P("+k+") = "+val+"\\)",
           "No, because \\(P("+k+") = "+wk2+"\\)"];
  }
  return mcq("Let \\(P(x) = "+P+"\\). Is \\("+u3BinS(k)+"\\) a factor of \\(P(x)\\)?",
    key, cands,
    "By the factor theorem, \\("+u3BinS(k)+"\\) is a factor of \\(P(x)\\) exactly when \\(P("+k+") = 0\\). Evaluate:"+
    "\\[ \\begin{aligned} P("+k+") &= "+a+"("+k+")^2 "+(b<0?"- "+(-b):"+ "+b)+"("+k+") "+(c<0?"- "+(-c):"+ "+c)+" \\\\ &= "+val+" \\end{aligned} \\]"+
    (isFac ? "Since \\(P("+k+") = 0\\), the remainder on division by \\("+u3BinS(k)+"\\) is zero, so <b>yes</b>, \\("+u3BinS(k)+"\\) is a factor."
           : "Since \\(P("+k+") = "+val+" \\ne 0\\), division by \\("+u3BinS(k)+"\\) leaves a remainder of \\("+val+"\\), so <b>no</b>, \\("+u3BinS(k)+"\\) is not a factor."),
    {k:k, val:val});
});
// LEVELBASIS: u1-pk-solve-strategies=taught procedure, multi-step
E("u1-pk-solve-strategies",1,["3.1"],2,"gen",function(){
  var fam=pick(["sqroot","sqroot","factor","formula","cts"]);
  if(fam==="sqroot"){
    var h=ri(-6,6); if(h===0) h=4;
    var radical=Math.random()<0.45, K, s, rp;
    if(radical){ var mm=pick([2,3,5,6,7]); s=pick([1,2]); K=s*s*mm; rp=[s,mm]; }
    else { s=ri(2,7); K=s*s; rp=[s,1]; }
    var inner=u3InnerS(1,"x",-h);
    var eqStr="("+inner+")^2 = "+K;
    function radRoot(sign){ /* h + sign * s*sqrt(mm) as a string */
      var coef=rp[0], mm2=rp[1];
      if(mm2===1) return ""+(h+sign*coef);
      var term=(coef===1?"\\sqrt{"+mm2+"}":coef+"\\sqrt{"+mm2+"}");
      if(h===0) return (sign<0?"-":"")+term;
      return h+(sign<0?" - ":" + ")+term;
    }
    var loS=radRoot(-1), hiS=radRoot(1);
    var key="\\(x = "+loS+" \\text{ or } x = "+hiS+"\\)";
    function radRootH(hh, sign){
      var coef=rp[0], mm2=rp[1];
      if(mm2===1) return ""+(hh+sign*coef);
      var term=(coef===1?"\\sqrt{"+mm2+"}":coef+"\\sqrt{"+mm2+"}");
      if(hh===0) return (sign<0?"-":"")+term;
      return hh+(sign<0?" - ":" + ")+term;
    }
    var cands=[ "\\(x = "+radRootH(-h,-1)+" \\text{ or } x = "+radRootH(-h,1)+"\\)",
                "\\(x = "+radRootH(0,-1)+" \\text{ or } x = "+radRootH(0,1)+"\\)" ];
    if(rp[1]===1) cands.push("\\(x = "+(h-s*s)+" \\text{ or } x = "+(h+s*s)+"\\)");
    else if(rp[0]===1) cands.push("\\(x = "+h+" - 2\\sqrt{"+rp[1]+"} \\text{ or } x = "+h+" + 2\\sqrt{"+rp[1]+"}\\)");
    else cands.push("\\(x = "+h+" - "+(rp[0]*rp[1])+"\\sqrt{"+rp[0]+"} \\text{ or } x = "+h+" + "+(rp[0]*rp[1])+"\\sqrt{"+rp[0]+"}\\)");
    var sqrtK=(rp[1]===1? ""+rp[0] : (rp[0]===1?"\\sqrt{"+rp[1]+"}":rp[0]+"\\sqrt{"+rp[1]+"}"));
    return mcq("Solve: \\("+eqStr+"\\)",
      key, u3Opts(key,cands),
      "Take the square root of both sides, keeping both the positive and negative roots:"+
      "\\[ \\begin{aligned} ("+inner+")^2 &= "+K+" \\\\ "+inner+" &= \\pm "+sqrtK+" \\\\ x &= "+h+" \\pm "+sqrtK+" \\end{aligned} \\]"+
      "So the solutions are <b>\\(x = "+loS+"\\)</b> and <b>\\(x = "+hiS+"\\)</b>.",
      {fam:fam});
  }
  if(fam==="factor" || fam==="formula"){
    var a2=(fam==="factor") ? pick([1,2]) : pick([2,3,4]);
    var r1=ri(-8,8), r2=ri(-8,8), att=0;
    while(att<200 && r1===r2){ att++; r2=ri(-8,8); }
    var b2=-a2*(r1+r2), c2=a2*r1*r2, Q=u3QuadS(a2,b2,c2);
    var key2=u3PairNum(r1,r2);
    var sol;
    if(fam==="factor"){
      /* Greatest common factor first (Dec 10, 2026 ruling): with a
         leading 2 and a constant term the 2 comes out as its own
         step before the trinomial is factored; with a root of 0 the
         common factor is x or 2x, named as such, and that extraction
         is the whole factorization. */
      var rts=(r2===0?[r2,r1]:[r1,r2]);
      var facLine=(a2===1?"":a2)+u3FacS(rts[0])+u3FacS(rts[1]);
      var gcfStep=(a2>1 && c2!==0) ? " \\\\ "+a2+"("+u3QuadS(1,b2/a2,c2/a2)+") &= 0" : "";
      var intro=(a2>1 && c2!==0)
        ? "Factor out the greatest common factor, \\("+a2+"\\), first, then factor what remains and set each factor equal to zero:"
        : (c2===0
          ? "Factor out the greatest common factor, \\("+(a2>1?a2+"x":"x")+"\\), and set each factor equal to zero:"
          : "Factor the left side and set each factor equal to zero:");
      sol=intro+
        "\\[ \\begin{aligned} "+Q+" &= 0"+gcfStep+" \\\\ "+facLine+" &= 0 \\end{aligned} \\]"+
        "So \\("+u3BinS(r1)+" = 0\\) or \\("+u3BinS(r2)+" = 0\\), giving <b>\\(x = "+r1+"\\)</b> or <b>\\(x = "+r2+"\\)</b>.";
    } else {
      var D=b2*b2-4*a2*c2, sD=Math.round(Math.sqrt(D));
      sol="Apply the quadratic formula with \\(a = "+a2+"\\), \\(b = "+b2+"\\) and \\(c = "+c2+"\\):"+
        "\\[ \\begin{aligned} x &= \\frac{-("+b2+") \\pm \\sqrt{("+b2+")^2 - 4("+a2+")("+c2+")}}{2("+a2+")} \\\\ &= \\frac{"+(-b2)+" \\pm "+sD+"}{"+(2*a2)+"} \\end{aligned} \\]"+
        "So the solutions are <b>\\(x = "+r1+"\\)</b> and <b>\\(x = "+r2+"\\)</b>.";
    }
    return mcq("Solve: \\("+Q+" = 0\\)",
      key2, u3Opts(key2, u3SignCands(r1,r2)), sol, {fam:fam});
  }
  /* completing the square, presented in the solution */
  var t1=ri(-8,8), t2=ri(-8,8), att3=0;
  while(att3<300){ att3++; t1=ri(-8,8); t2=ri(-8,8);
    if(t1!==t2 && ((t1+t2)%2===0)) break; }
  var B=-(t1+t2), C=t1*t2, m=B/2, s2=Math.abs(t2-t1)/2;
  var key3=u3PairNum(t1,t2);
  return mcq("Solve: \\("+u3QuadS(1,B,C)+" = 0\\)",
    key3, u3Opts(key3, u3SignCands(t1,t2)),
    "Complete the square. Move the constant, then add \\(\\left(\\frac{"+B+"}{2}\\right)^2 = "+(m*m)+"\\) to both sides:"+
    "\\[ \\begin{aligned} x^2 "+(B<0?"- "+(-B):"+ "+B)+"x &= "+(-C)+" \\\\ x^2 "+(B<0?"- "+(-B):"+ "+B)+"x + "+(m*m)+" &= "+(-C)+" + "+(m*m)+" \\\\ (x "+(m<0?"- "+(-m):"+ "+m)+")^2 &= "+(s2*s2)+" \\\\ x "+(m<0?"- "+(-m):"+ "+m)+" &= \\pm "+s2+" \\end{aligned} \\]"+
    "So the solutions are <b>\\(x = "+t1+"\\)</b> and <b>\\(x = "+t2+"\\)</b>.",
    {fam:fam});
});
// LEVELBASIS: u1-pk-discriminant-k=taught procedure, multi-step
E("u1-pk-discriminant-k",1,["3.1"],2,"gen",function(){
  var mode=pick(["constK","constK","linK","leadK","givenD"]);
  if(mode==="constK"){
    var pr=pick([[1,4],[1,6],[1,8],[1,10],[1,12],[1,-6],[1,-8],[1,-10],
                 [4,4],[4,8],[4,12],[4,16],[4,-8],[2,4],[2,8],[2,12],[2,-8]]);
    var A=pr[0], B=pr[1], kv=(B*B)/(4*A);
    return numq("The equation \\("+A+"x^2 "+(B<0?"- "+(-B):"+ "+B)+"x + k = 0\\) has exactly one repeated real root. What is the value of \\(k\\)?",
      kv, 0.001,
      "A repeated root occurs exactly when the discriminant is zero:"+
      "\\[ \\begin{aligned} b^2 - 4ac &= 0 \\\\ ("+B+")^2 - 4("+A+")k &= 0 \\\\ "+(B*B)+" &= "+(4*A)+"k \\\\ k &= "+kv+" \\end{aligned} \\]"+
      "So <b>\\(k = "+kv+"\\)</b>.",
      {mode:mode});
  }
  if(mode==="linK"){
    var m=ri(2,9), C=m*m, kv2=2*m;
    return numq("The equation \\(x^2 + kx + "+C+" = 0\\) has two equal real roots. What is the positive value of \\(k\\)?",
      kv2, 0.001,
      "Equal roots require a discriminant of zero:"+
      "\\[ \\begin{aligned} b^2 - 4ac &= 0 \\\\ k^2 - 4(1)("+C+") &= 0 \\\\ k^2 &= "+(4*C)+" \\\\ k &= \\pm "+kv2+" \\end{aligned} \\]"+
      "The positive value is <b>\\(k = "+kv2+"\\)</b>.",
      {mode:mode});
  }
  if(mode==="leadK"){
    var pr2=pick([[2,1],[4,1],[6,1],[4,4],[8,4],[12,4],[6,9],[12,9],[-6,1],[-8,4]]);
    var B2=pr2[0], C2=pr2[1], kv3=(B2*B2)/(4*C2);
    return numq("The equation \\(kx^2 "+(B2<0?"- "+(-B2):"+ "+B2)+"x + "+C2+" = 0\\) has exactly one repeated real root. What is the value of \\(k\\)?",
      kv3, 0.001,
      "Set the discriminant equal to zero:"+
      "\\[ \\begin{aligned} b^2 - 4ac &= 0 \\\\ ("+B2+")^2 - 4(k)("+C2+") &= 0 \\\\ "+(B2*B2)+" &= "+(4*C2)+"k \\\\ k &= "+kv3+" \\end{aligned} \\]"+
      "So <b>\\(k = "+kv3+"\\)</b>.",
      {mode:mode});
  }
  /* givenD: a discriminant value is given, one coefficient is missing */
  if(Math.random()<0.5){
    var B3=ri(-10,10), c0=ri(-12,12), D0=B3*B3-4*c0;
    return numq("The discriminant of \\(x^2 "+(B3<0?"- "+(-B3):"+ "+B3)+"x + c = 0\\) is "+D0+". What is the value of \\(c\\)?",
      c0, 0.001,
      "Substitute into the discriminant formula and solve for \\(c\\):"+
      "\\[ \\begin{aligned} b^2 - 4ac &= "+D0+" \\\\ ("+B3+")^2 - 4(1)c &= "+D0+" \\\\ "+(B3*B3)+" - 4c &= "+D0+" \\\\ c &= "+c0+" \\end{aligned} \\]"+
      "So <b>\\(c = "+c0+"\\)</b>.",
      {mode:mode});
  }
  var b0=ri(2,10), C3=ri(-8,12), D3=b0*b0-4*C3;
  return numq("The discriminant of \\(x^2 + bx "+(C3<0?"- "+(-C3):"+ "+C3)+" = 0\\) is "+D3+", and \\(b > 0\\). What is the value of \\(b\\)?",
    b0, 0.001,
    "Substitute into the discriminant formula and solve for \\(b\\):"+
    "\\[ \\begin{aligned} b^2 - 4ac &= "+D3+" \\\\ b^2 - 4(1)("+C3+") &= "+D3+" \\\\ b^2 &= "+(b0*b0)+" \\\\ b &= "+b0+" \\end{aligned} \\]"+
    "Taking the positive value, <b>\\(b = "+b0+"\\)</b>.",
    {mode:mode});
});
// LEVELBASIS: u2-pk-vertex-read=direct recall
E("u2-pk-vertex-read",2,["4.1"],1,"gen",function(){
  var a=pick([1,2,3,-1,-2,-3]);
  var p=0, q=0;
  while(p===0) p=ri(-6,6);
  while(q===0) q=ri(-6,6);
  var qv=mcq("What are the coordinates of the <b>vertex</b> of the graph of \\(y = "+u2VS(a,p,q)+"\\)?",
    u2Pair(p,q), [u2Pair(-p,q), u2Pair(p,-q), u2Pair(-p,-q)],
    "In the form \\(y = a(x - p)^2 + q\\), the vertex is \\((p, q)\\): the squared part is zero when \\(x = "+p+"\\), and the value of the function there is \\("+q+"\\). A check on a graphing utility shows the turning point at "+u2Pair(p,q)+", confirming the read-off.",
    {a:a, p:p, q:q});
  qv.figure=parabolaSVG(a,-2*a*p,a*p*p+q,{marks:[{x:p,y:q}]});
  return qv;
});
// LEVELBASIS: u2-pk-vertex-standard=taught procedure, multi-step
E("u2-pk-vertex-standard",2,["4.1"],2,"var",varset([
  function(){
  var a=pick([1,2,3,-1,-2]);
  var p=0, q=0, att=0, b, c;
  while(att<200){
    att++;
    p=0; while(p===0) p=ri(-5,5);
    q=ri(-6,6);
    b=-2*a*p; c=a*p*p+q;
    var fneg=a*p*p - b*p + c; /* f(-p) */
    if(q!==c && fneg!==q && fneg!==c) break;
  }
  b=-2*a*p; c=a*p*p+q;
  var fneg2=a*p*p - b*p + c;
  var sub=(a===1?"":a===-1?"-":""+a)+"("+p+")^2"+(b>0?" + "+b+"("+p+")":b<0?" - "+(-b)+"("+p+")":"")+(c>0?" + "+c:c<0?" - "+(-c):"");
  return mcq("What is the <b>vertex</b> of the graph of \\(y = "+u2Std(a,b,c)+"\\)?",
    u2Pair(p,q), [u2Pair(-p,q), u2Pair(p,c), u2Pair(p,fneg2)],
    "To sketch the graph, first find its turning point. The vertex sits on the axis of symmetry, \\(x = \\frac{-b}{2a}\\):"+
    "\\[ \\begin{aligned} x &= \\frac{-b}{2a} = \\frac{"+(-b)+"}{"+(2*a)+"} = "+p+" \\\\ y &= "+sub+" \\\\ &= "+u2JoinSigned([a*p*p, b*p, c])+" \\\\ &= "+q+" \\end{aligned} \\]"+
    "So the vertex, the point where the graph turns, is "+u2Pair(p,q)+".",
    {a:a, p:p, q:q, b:b, c:c,shape:"equation"});
},
  function(){
    var a=pick([1,2,3,-1,-2]);
    var p=0, q=0, att=0, b, c;
    while(att<200){
      att++;
      p=0; while(p===0) p=ri(-5,5);
      q=ri(-6,6);
      b=-2*a*p; c=a*p*p+q;
      var fneg=a*p*p - b*p + c;
      if(q!==c && fneg!==q && fneg!==c) break;
    }
    b=-2*a*p; c=a*p*p+q;
    var fneg2=a*p*p - b*p + c;
    var qfig=mcq("The graph shows a parabola with its vertex marked. What is the <b>vertex</b> of the graph?",
      u2Pair(p,q), [u2Pair(-p,q), u2Pair(p,c), u2Pair(p,fneg2)],
      "The marked point is the turning point of the graph, its vertex: "+u2Pair(p,q)+".",
      {a:a, p:p, q:q, b:b, c:c,shape:"graph"});
    qfig.figure=parabolaSVG(a,b,c,{labels:"values",marks:[{x:p,y:q}]});
    return qfig;
  }
]));
// LEVELBASIS: u2-pk-complete-square=taught procedure, multi-step
E("u2-pk-complete-square",2,["4.1"],2,"gen",function(){
  var fam=pick(["convert","verify"]);
  var a=1, p=0, q=0, b=0, c=0, key="", att=0, dis=[];
  while(att<200){
    att++;
    a=pick([1,1,2,-1,-2]);
    p=0; while(p===0) p=ri(-5,5);
    q=0; while(q===0) q=ri(-6,6);
    b=-2*a*p; c=a*p*p+q;
    key="\\(y = "+u2VS(a,p,q)+"\\)";
    var pool=["\\(y = "+u2VS(a,-p,q)+"\\)", "\\(y = "+u2VS(a,p,c)+"\\)", "\\(y = "+u2VS(a,p,-q)+"\\)", "\\(y = "+u2VS(a,-p,-q)+"\\)"];
    if(a!==1) pool.push("\\(y = "+u2VS(1,p,q)+"\\)");
    dis=[]; var seen={};
    pool.forEach(function(s){ if(s!==key && !seen[s]){ seen[s]=1; dis.push(s); } });
    if(dis.length>=3){ dis=dis.slice(0,3); break; }
  }
  var B=b/a, P2=p*p;
  var aPre=(a===1?"":a===-1?"-":""+a);
  var cTail=(c>0?" + "+c:c<0?" - "+(-c):"");
  var sol;
  if(fam==="convert"){
    var lines="\\[ \\begin{aligned} y &= "+u2Std(a,b,c)+" \\\\ ";
    if(a===1){
      lines+="&= \\left("+u2QuadB(B)+" + "+P2+"\\right) + \\left("+u2JoinSigned([c,-P2])+"\\right) \\\\ &= "+u2VS(a,p,q)+" \\end{aligned} \\]";
    } else {
      lines+="&= "+aPre+"\\left("+u2QuadB(B)+"\\right)"+cTail+" \\\\ &= "+aPre+"\\left("+u2QuadB(B)+" + "+P2+"\\right) + \\left("+u2JoinSigned([c,-a*P2])+"\\right) \\\\ &= "+u2VS(a,p,q)+" \\end{aligned} \\]";
    }
    sol="Complete the square on the x-terms. Half of the coefficient of \\(x\\) inside the brackets is \\("+(B/2)+"\\), and \\("+(B/2)+"\\) squared is \\("+P2+"\\); that amount is added inside the brackets and balanced outside them:"+
      lines+
      "The result is the vertex form \\(y = "+u2VS(a,p,q)+"\\) with vertex \\(("+p+", "+q+")\\).";
    return mcq("Rewrite \\(y = "+u2Std(a,b,c)+"\\) in the form \\(y = a(x - p)^2 + q\\).",
      key, dis, sol, {fam:fam, a:a, p:p, q:q});
  }
  sol="Expand the squared bracket in the matching choice and compare term by term:"+
    "\\[ \\begin{aligned} "+u2VS(a,p,q)+" &= "+aPre+"\\left("+u2Std(1,-2*p,P2)+"\\right) "+(q>0?"+ "+q:"- "+(-q))+" \\\\ &= "+u2Std(a,b,a*P2)+(q>0?" + "+q:" - "+(-q))+" \\\\ &= "+u2Std(a,b,c)+" \\end{aligned} \\]"+
    "The expansion gives exactly \\(y = "+u2Std(a,b,c)+"\\), so the two forms represent the same function. The other choices expand to different quadratics.";
  return mcq("Which function represents the <b>same function</b> as \\(y = "+u2Std(a,b,c)+"\\)?",
    key, dis, sol, {fam:fam, a:a, p:p, q:q});
});
// LEVELBASIS: u2-pk-npv-basic=one cued step
E("u2-pk-npv-basic",2,["4.1"],1,"gen",function(){
  var shape=pick(["mono","binom","factored","factored3"]);
  if(shape==="mono"){
    var a=ri(2,6),c=ri(2,9),tc=0;
    while(c===a&&tc<40){c=ri(2,9);tc++;}
    var cor="x \\ne 0";
    return mcq("State the non-permissible value of the rational expression \\("+u5frac(c,a+"x")+"\\).",
      u5wrap(cor),u5dis(cor,["x \\ne "+a,"x \\ne "+(-a),"x \\ne "+c,"x \\ne "+(a+2)],3).map(u5wrap),
      "A value is non-permissible when it makes the denominator zero. Here \\("+a+"x = 0\\) when \\(x = 0\\), so the non-permissible value is <b>\\(x \\ne 0\\)</b>.",
      {shape:shape,roots:[0]});
  }
  if(shape==="binom"){
    var r=pick(U5NZ),c2=ri(2,9);
    var cor2="x \\ne "+r;
    return mcq("State the non-permissible value of the rational expression \\("+u5frac(c2,u5lin(1,-r))+"\\).",
      u5wrap(cor2),u5dis(cor2,["x \\ne "+(-r),"x \\ne 0","x \\ne "+(r+(r>0?2:-2))],3).map(u5wrap),
      "Set the denominator equal to zero and solve: \\[ \\begin{aligned} "+u5lin(1,-r)+" &= 0 \\\\ x &= "+r+" \\end{aligned} \\] So the non-permissible value is <b>\\(x \\ne "+r+"\\)</b>.",
      {shape:shape,roots:[r]});
  }
  var rs=u5twoRoots(),r1=rs[0],r2=rs[1],c3=ri(2,9);
  if(shape==="factored"){
    var cor3=u5npvStr([r1,r2]);
    return mcq("State the non-permissible values of the rational expression \\("+u5frac(c3,u5par(1,-r1)+u5par(1,-r2))+"\\).",
      u5wrap(cor3),u5dis(cor3,[u5npvStr([r1]),u5npvStr([r2]),u5npvStr([-r1,-r2]),u5npvStr([r1,-r2])],3).map(u5wrap),
      "The denominator is zero when either factor is zero: \\("+u5lin(1,-r1)+" = 0\\) gives \\(x = "+r1+"\\), and \\("+u5lin(1,-r2)+" = 0\\) gives \\(x = "+r2+"\\). So the non-permissible values are <b>\\("+cor3+"\\)</b>.",
      {shape:shape,roots:[r1,r2]});
  }
  var r3=pick(U5NZ),t3=0;while((r3===r1||r3===r2)&&t3<60){r3=pick(U5NZ);t3++;}
  var cor4=u5npvStr([r1,r2,r3]);
  return mcq("State the non-permissible values of the rational expression \\("+u5frac(c3,u5par(1,-r1)+u5par(1,-r2)+u5par(1,-r3))+"\\).",
    u5wrap(cor4),u5dis(cor4,[u5npvStr([r1,r2]),u5npvStr([-r1,-r2,-r3]),u5npvStr([r1,r3]),u5npvStr([r2,r3])],3).map(u5wrap),
    "The denominator is zero when any one of its factors is zero: \\(x = "+r1+"\\), \\(x = "+r2+"\\), or \\(x = "+r3+"\\). So the non-permissible values are <b>\\("+cor4+"\\)</b>.",
    {shape:shape,roots:[r1,r2,r3]});
});
// LEVELBASIS: u2-pk-npv-quadratic=taught procedure, multi-step
E("u2-pk-npv-quadratic",2,["4.1"],2,"gen",function(){
  var shape=pick(["trinom","trinom","dos"]);
  if(shape==="dos"){
    var a=ri(2,7),n=ri(2,9);
    var cor=u5npvStr([-a,a]);
    return mcq("State the non-permissible values of the rational expression \\("+u5frac(n,"x^2 - "+(a*a))+"\\).",
      u5wrap(cor),u5dis(cor,[u5npvStr([a]),u5npvStr([-a]),u5npvStr([a*a]),u5npvStr([0,a])],3).map(u5wrap),
      "Factor the denominator and set each factor equal to zero: \\[ \\begin{aligned} x^2 - "+(a*a)+" &= 0 \\\\ "+u5par(1,-a)+u5par(1,a)+" &= 0 \\\\ x &= "+a+" \\text{ or } x = "+(-a)+" \\end{aligned} \\] So the non-permissible values are <b>\\("+cor+"\\)</b>.",
      {shape:shape,roots:[-a,a]});
  }
  var rs=u5twoRoots(),r1=rs[0],r2=rs[1];
  var b=-(r1+r2),cc=r1*r2;
  var num=pick(["const","lin"]),nv=(num==="const")?(""+ri(2,9)):u5lin(1,pick(U5NZ));
  var cor2=u5npvStr([r1,r2]);
  return mcq("State the non-permissible values of the rational expression \\("+u5frac(nv,u5quad(1,b,cc))+"\\).",
    u5wrap(cor2),u5dis(cor2,[u5npvStr([-r1,-r2]),u5npvStr([r1]),u5npvStr([r2]),u5npvStr([-r1,r2]),u5npvStr([r1,-r2])],3).map(u5wrap),
    "Factor the denominator, then set each factor equal to zero: \\[ \\begin{aligned} "+u5quad(1,b,cc)+" &= 0 \\\\ "+u5par(1,-r1)+u5par(1,-r2)+" &= 0 \\\\ x &= "+r1+" \\text{ or } x = "+r2+" \\end{aligned} \\] So the non-permissible values are <b>\\("+cor2+"\\)</b>.",
    {shape:shape,roots:[r1,r2]});
});
// LEVELBASIS: u3-pk-defined-values=one cued step
E("u3-pk-defined-values",3,["4.25"],1,"gen",function(){
  var shape=pick(["pos","pos","neg","denom"]);
  var c0=pick([-6,-5,-4,-3,-2,-1,1,2,3,4,5,6]);
  if(shape==="pos"){
    var a=pick([1,2,3,4]);
    var rad="\\sqrt{"+(a===1?"x":a+"x")+u4sgn(-a*c0)+"}";
    var steps=(a===1)?("x"+u4sgn(-a*c0)+" &\\geq 0 \\\\ x &\\geq "+c0)
      :((a+"x")+u4sgn(-a*c0)+" &\\geq 0 \\\\ "+a+"x &\\geq "+(a*c0)+" \\\\ x &\\geq "+c0);
    return mcq("For which values of \\(x\\) is the expression \\("+rad+"\\) defined?",
      "\\(x \\geq "+c0+"\\)",
      ["\\(x \\leq "+c0+"\\)","\\(x \\geq "+(-c0)+"\\)","\\(x > "+c0+"\\)"],
      "A square root is defined when its radicand is non-negative: \\[ \\begin{aligned} "+steps+" \\end{aligned} \\] So the expression is defined for <b>\\(x \\geq "+c0+"\\)</b>. The endpoint is included because a square root of zero is zero.",
      {a:a,c0:c0,shape:shape});
  }
  if(shape==="neg"){
    var a2=pick([1,2,3,4]);
    var rad2="\\sqrt{"+(a2*c0)+(a2===1?" - x":" - "+a2+"x")+"}";
    var steps2=(a2===1)?((a2*c0)+" - x &\\geq 0 \\\\ -x &\\geq "+(-a2*c0)+" \\\\ x &\\leq "+c0)
      :((a2*c0)+" - "+a2+"x &\\geq 0 \\\\ -"+a2+"x &\\geq "+(-a2*c0)+" \\\\ x &\\leq "+c0);
    return mcq("For which values of \\(x\\) is the expression \\("+rad2+"\\) defined?",
      "\\(x \\leq "+c0+"\\)",
      ["\\(x \\geq "+c0+"\\)","\\(x \\leq "+(-c0)+"\\)","\\(x < "+c0+"\\)"],
      "The radicand must be non-negative. Dividing by a negative number reverses the inequality: \\[ \\begin{aligned} "+steps2+" \\end{aligned} \\] So the expression is defined for <b>\\(x \\leq "+c0+"\\)</b>.",
      {a:a2,c0:c0,shape:shape});
  }
  var n=ri(2,9);
  var expr="\\frac{"+n+"}{\\sqrt{x"+u4sgn(-c0)+"}}";
  return mcq("For which values of \\(x\\) is the expression \\("+expr+"\\) defined?",
    "\\(x > "+c0+"\\)",
    ["\\(x \\geq "+c0+"\\)","\\(x < "+c0+"\\)","\\(x > "+(-c0)+"\\)"],
    "The radicand sits in a denominator, so it must be strictly positive: zero would make the denominator zero, and a negative radicand has no real square root. \\[ \\begin{aligned} x"+u4sgn(-c0)+" &> 0 \\\\ x &> "+c0+" \\end{aligned} \\] So the expression is defined for <b>\\(x > "+c0+"\\)</b>.",
    {n:n,c0:c0,shape:shape});
});
// LEVELBASIS: u3-pk-solve-radical=taught procedure, multi-step
E("u3-pk-solve-radical",3,["4.9"],2,"gen",function(){
  var shape=pick(["basic","linear","isolated","twoRad"]);
  if(shape==="basic"){
    var b=pick([-9,-7,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,11,13,15]),c=ri(2,9);
    var x=c*c-b;
    return numq("Solve the equation \\(\\sqrt{x"+u4sgn(b)+"} = "+c+"\\).",
      x,0.01,
      "Restriction: the radicand must be non-negative, so \\(x \\geq "+(-b)+"\\). Square both sides and solve: \\[ \\begin{aligned} \\sqrt{x"+u4sgn(b)+"} &= "+c+" \\\\ x"+u4sgn(b)+" &= "+(c*c)+" \\\\ x &= "+x+" \\end{aligned} \\] Check: \\(\\sqrt{"+x+u4sgn(b)+"} = \\sqrt{"+(c*c)+"} = "+c+"\\), so the root is <b>\\(x = "+x+"\\)</b>.",
      {b:b,c:c,shape:shape});
  }
  if(shape==="linear"){
    var a=pick([2,3,4]),x0=ri(3,15),c2=ri(2,8);
    var Bc=c2*c2-a*x0;
    return numq("Solve the equation \\(\\sqrt{"+a+"x"+u4sgn(Bc)+"} = "+c2+"\\).",
      x0,0.01,
      "Restriction: the radicand must be non-negative, so \\("+a+"x"+u4sgn(Bc)+" \\geq 0\\). Square both sides and solve: \\[ \\begin{aligned} \\sqrt{"+a+"x"+u4sgn(Bc)+"} &= "+c2+" \\\\ "+a+"x"+u4sgn(Bc)+" &= "+(c2*c2)+" \\\\ "+a+"x &= "+(a*x0)+" \\\\ x &= "+x0+" \\end{aligned} \\] Check: \\(\\sqrt{"+a+" \\times "+x0+u4sgn(Bc)+"} = \\sqrt{"+(c2*c2)+"} = "+c2+"\\), so the root is <b>\\(x = "+x0+"\\)</b>.",
      {a:a,x0:x0,c:c2,shape:shape});
  }
  if(shape==="isolated"){
    var p=ri(1,6),c3=ri(2,8),d=p+c3;
    var b3=pick([-9,-7,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,11,13,15]);
    var x3=c3*c3-b3;
    return numq("Solve the equation \\("+p+" + \\sqrt{x"+u4sgn(b3)+"} = "+d+"\\).",
      x3,0.01,
      "First isolate the radical. Restriction: the radicand must be non-negative, so \\(x \\geq "+(-b3)+"\\). \\[ \\begin{aligned} "+p+" + \\sqrt{x"+u4sgn(b3)+"} &= "+d+" \\\\ \\sqrt{x"+u4sgn(b3)+"} &= "+c3+" \\\\ x"+u4sgn(b3)+" &= "+(c3*c3)+" \\\\ x &= "+x3+" \\end{aligned} \\] Check: \\("+p+" + \\sqrt{"+x3+u4sgn(b3)+"} = "+p+" + "+c3+" = "+d+"\\), so the root is <b>\\(x = "+x3+"\\)</b>.",
      {p:p,c:c3,b:b3,shape:shape});
  }
  var av=ri(1,9),bv=ri(1,9),xv=av+bv;
  return numq("Solve the equation \\(\\sqrt{x + "+av+"} = \\sqrt{2x"+u4sgn(-bv)+"}\\).",
    xv,0.01,
    "Restrictions: both radicands must be non-negative, so \\(x \\geq "+(-av)+"\\) and \\(x \\geq "+fmt(bv/2,1)+"\\). Square both sides and solve: \\[ \\begin{aligned} \\sqrt{x + "+av+"} &= \\sqrt{2x"+u4sgn(-bv)+"} \\\\ x + "+av+" &= 2x"+u4sgn(-bv)+" \\\\ x &= "+xv+" \\end{aligned} \\] Check: both radicands equal \\("+(xv+av)+"\\), which is non-negative, so the root is <b>\\(x = "+xv+"\\)</b>.",
    {a:av,b:bv,shape:shape});
});
// LEVELBASIS: u3-pk-verify-roots=one cued step
E("u3-pk-verify-roots",3,["4.9"],1,"gen",function(){
  var shape=pick(["simple","simple","validStmt","extrValue"]);
  if(shape==="simple"){
    var b=pick([-9,-7,-5,-4,-3,-2,-1,1,2,3,4,5,6,7,8,9,11,13,15]),c=ri(2,9);
    var r=c*c-b;
    return numq("A student solves \\(\\sqrt{x"+u4sgn(b)+"} = "+c+"\\) and claims the root is \\(x = "+r+"\\). To verify the claim, the student substitutes \\(x = "+r+"\\) into the <b>left side</b> of the original equation. What value does the left side give?",
      c,0.01,
      "Substitute into the original equation, not a squared version of it: \\[ \\begin{aligned} \\sqrt{"+r+u4sgn(b)+"} &= \\sqrt{"+(c*c)+"} \\\\ &= "+c+" \\end{aligned} \\] The left side gives <b>"+c+"</b>, which matches the right side, so the claim checks.",
      {b:b,c:c,r:r,shape:shape});
  }
  var cc=ri(2,8),kk=ri(1,4),s=cc-kk,r2=2*cc+1-s,bb2=cc*cc-r2*s;
  var eq="\\sqrt{x"+u4sgn(bb2)+"} = x - "+cc, kv=r2-cc;
  if(shape==="validStmt"){
    var corS="Substituting gives \\(\\sqrt{"+(kv*kv)+"} = "+kv+"\\) on the left and \\("+r2+" - "+cc+" = "+kv+"\\) on the right, so the value checks";
    var candsS=["Substituting gives \\(\\sqrt{"+(kv*kv)+"} = "+(-kv)+"\\) on the left and \\("+r2+" - "+cc+" = "+kv+"\\) on the right, so the value checks",
      "Substituting gives \\(\\sqrt{"+(kv*kv)+"} = "+kv+"\\) on the left and \\("+r2+" - "+cc+" = "+(-kv)+"\\) on the right, so the value checks",
      "Substituting gives \\("+(kv*kv)+"\\) on the left and \\("+r2+" - "+cc+" = "+kv+"\\) on the right, so the value checks"];
    return mcq("A student solves \\("+eq+"\\) and obtains \\(x = "+r2+"\\). Which statement shows the <b>correct verification</b> of this value?",
      corS,u4dis(corS,candsS,3),
      "Verification means substituting into the original equation and evaluating each side separately. The left side is \\(\\sqrt{"+r2+u4sgn(bb2)+"} = \\sqrt{"+(kv*kv)+"} = "+kv+"\\) (a square root is never negative), and the right side is \\("+r2+" - "+cc+" = "+kv+"\\). The two sides agree, so <b>\\(x = "+r2+"\\)</b> is verified as a root.",
      {c:cc,s:s,r:r2,shape:shape});
  }
  return numq("A student solves \\("+eq+"\\) by squaring and lists \\(x = "+s+"\\) as a possible root. Substituting \\(x = "+s+"\\) into the <b>left side</b> of the original equation gives what value?",
    kk,0.01,
    "Substitute into the original equation: \\[ \\begin{aligned} \\sqrt{"+s+u4sgn(bb2)+"} &= \\sqrt{"+(kk*kk)+"} \\\\ &= "+kk+" \\end{aligned} \\] The left side gives <b>"+kk+"</b>. The right side at \\(x = "+s+"\\) is \\("+s+" - "+cc+" = "+(-kk)+"\\), which is different, so this substitution shows \\(x = "+s+"\\) is not a root.",
    {c:cc,s:s,r:r2,shape:shape});
});
// LEVEL AUDIT 2026-11-30: retagged 3 to 2, Mixed (the why variants hand over the unit's standard explanation as an option and the diagnosis is one sign check; the which-value variants are substitution checks). See Level-3-Review-Math-3200-2026-11-30.md.
// LEVELBASIS: u3-pk-extraneous-why=recognition test; one sign check and substitution
E("u3-pk-extraneous-why",3,["4.9"],2,"gen",function(){
  var c=ri(2,8),k=ri(1,4),s=c-k,r=2*c+1-s,b=c*c-r*s;
  var eq="\\sqrt{x"+u4sgn(b)+"} = x - "+c;
  var shape=pick(["why","why","step","which"]);
  if(shape==="why"){
    var cor="At \\(x = "+s+"\\), the right side is \\("+s+" - "+c+" = "+(-k)+"\\), which is negative, but a square root is never negative, so the two sides cannot be equal";
    var cands=["At \\(x = "+s+"\\), the radicand \\(x"+u4sgn(b)+"\\) is a negative number, so the square root in the equation is undefined there",
      "Squaring both sides is never a valid step in solving an equation, so both values found this way have to be thrown out entirely",
      "The value \\(x = "+s+"\\) does not satisfy the squared equation either, since it fails \\(x"+u4sgn(b)+" = (x - "+c+")^2\\) when it is substituted back and checked"];
    return mcq("Solving \\("+eq+"\\) by squaring both sides leads to \\(x = "+r+"\\) and \\(x = "+s+"\\). The value \\(x = "+s+"\\) is not a solution of the original equation. Why not?",
      cor,u4dis(cor,cands,3),
      "Check \\(x = "+s+"\\) in the original equation: the left side is \\(\\sqrt{"+s+u4sgn(b)+"} = \\sqrt{"+(k*k)+"} = "+k+"\\) (the radicand there is positive), while the right side is \\("+s+" - "+c+" = "+(-k)+"\\). Squaring can produce values that solve the squared equation but fail the original, because the squared equation cannot tell \\("+k+"\\) from \\("+(-k)+"\\) on the right side. Only \\(x = "+r+"\\) checks.",
      {c:c,k:k,s:s,r:r,shape:shape});
  }
  if(shape==="step"){
    var cor2="When both sides are squared, because the squared equation also admits roots of the equation with the right side negated";
    var cands2=["When the radical is isolated on one side, since moving terms across the equals sign changes the solution set of the equation",
      "When the resulting quadratic is factored, since factoring a quadratic can introduce values that were not there before",
      "When the final answers are checked by substitution, since the check itself can create values that fail the original equation"];
    return mcq("When an equation such as \\("+eq+"\\) is solved, an extraneous root can appear. At which step does it enter?",
      cor2,u4dis(cor2,cands2,3),
      "Squaring is the step that can enlarge the solution set: the squared equation \\(x"+u4sgn(b)+" = (x - "+c+")^2\\) is satisfied not only by roots of the original equation but also by roots of \\(\\sqrt{x"+u4sgn(b)+"} = -(x - "+c+")\\). Isolating and factoring preserve the solution set, and checking only filters values out. That is why every root is checked in the original equation.",
      {c:c,k:k,s:s,r:r,shape:shape});
  }
  return mcq("Solving \\("+eq+"\\) by squaring gives \\(x = "+r+"\\) or \\(x = "+s+"\\). Which value is extraneous?",
    ""+s,[""+r,"Both values","Neither value"],
    "Substitute each value into the original equation. At \\(x = "+r+"\\): the left side is \\(\\sqrt{"+(r+b)+"} = \\sqrt{"+((r-c)*(r-c))+"} = "+(r-c)+"\\) and the right side is \\("+r+" - "+c+" = "+(r-c)+"\\), so it checks. At \\(x = "+s+"\\): the left side is \\(\\sqrt{"+(k*k)+"} = "+k+"\\) but the right side is \\("+s+" - "+c+" = "+(-k)+"\\), so it fails. The extraneous value is <b>\\(x = "+s+"\\)</b>.",
    {c:c,k:k,s:s,r:r,shape:shape});
});
// LEVELBASIS: u3-pk-which-is-solution=one cued step
E("u3-pk-which-is-solution",3,["4.9"], 1, "gen", function () {
  var a = ri(2, 7), x0 = ri(-6, 9), b = ri(-9, 9);
  var c = a * x0 + b;
  function fbFor(v) { return "Substituting \\(x = " + fmt(v) + "\\) gives a left side of " + fmt(a * v + b) + ", which is not " + fmt(c) + "."; }
  var cands = [
    { t: fmt(x0 + 1), fb: fbFor(x0 + 1) },
    { t: fmt(x0 - 1), fb: fbFor(x0 - 1) },
    { t: fmt(x0 + 2), fb: fbFor(x0 + 2) }
  ];
  var sol = "Substitute the value and compare the two sides: \\[ \\begin{aligned} " + n5lin(a, b) + " &= " + fmt(a) + "(" + fmt(x0) + ")" + (b >= 0 ? "+" + fmt(b) : "-" + fmt(-b)) + " \\\\ &= " + fmt(c) + " \\end{aligned} \\] Both sides match, so the solution is <b>\\(x = " + fmt(x0) + "\\)</b>.";
  return mcq("Which value is the solution of \\(" + n5lin(a, b) + " = " + fmt(c) + "\\)?", { t: fmt(x0), fb: "Correct: substituting it makes both sides equal." }, cands, sol, { mode: "which-sol", a: a, b: b, c: c });
}, ["A solution is a value that makes both sides equal when it is substituted.", "First substitute one value and work out the left side, then compare it with the right side."]);
// LEVELBASIS: u4-pk-read-sketch=direct recall
E("u4-pk-read-sketch",4,["7.1"], 1, "gen", function () {
  var pool = [];
  for (var d = 20; d <= 340; d += 5) if (d % 90 !== 0) pool.push(d);
  var deg = pick(pool);
  var corr = deg + "°";
  var cands = [360 - deg, (deg + 180) % 360, (540 - deg) % 360, (deg + 90) % 360, (deg + 270) % 360, (180 - deg + 360) % 360].map(function (x) { return x + "°"; });
  var q = mcq("The diagram shows an angle in standard position. What is the measure of the angle?",
    corr, u1dist3(corr, cands),
    "The initial arm lies on the positive x-axis and the rotation is counterclockwise. The terminal arm is in Quadrant " + ["I", "II", "III", "IV"][u1quadOf(deg) - 1] + " with reference angle " + u1refOf(deg) + "°, which gives the measure <b>" + deg + "°</b>.",
    { deg: deg });
  q.figure = u1armSVG(deg);
  return q;
});
// LEVELBASIS: u4-pk-same-reference=direct recall
E("u4-pk-same-reference",4,["7.1"], 1, "gen", function () {
  if (Math.random() < 0.5) {
    var r = pick([15, 20, 25, 30, 35, 40, 50, 55, 60, 65, 70, 75, 80]);
    function setStr(arr) { return arr.join("°, ") + "°"; }
    var corrArr = [r, 180 - r, 180 + r, 360 - r];
    var corr = setStr(corrArr);
    var cands = [
      setStr([r, 90 + r, 180 + r, 360 - r]),
      setStr([r, 180 - r, 270 + r, 360 - r]),
      setStr([r, 180 - r, 180 + r, 270 - r]),
      setStr([90 - r, 180 - r, 180 + r, 360 - r])
    ];
    return mcq("Which list gives all the angles between 0° and 360° that have a reference angle of " + r + "°?",
      corr, u1dist3(corr, cands),
      "An angle with reference angle " + r + "° can terminate in any quadrant. In Quadrant I the angle is " + r + "°; reflecting the terminal arm into Quadrant II gives \\(180^\\circ - " + r + "^\\circ = " + (180 - r) + "^\\circ\\); into Quadrant III gives \\(180^\\circ + " + r + "^\\circ = " + (180 + r) + "^\\circ\\); into Quadrant IV gives \\(360^\\circ - " + r + "^\\circ = " + (360 - r) + "^\\circ\\). The list is <b>" + corr + "</b>.",
      { mode: "sets",shape:"all angles", r: r });
  }
  var q = pick([2, 3, 4]);
  var deg = q === 2 ? ri(100, 170) : q === 3 ? ri(190, 260) : ri(280, 350);
  var ref = u1refOf(deg);
  var opts = ["the x-axis only", "the y-axis only", "both axes", "the line y = x"];
  var corr = q === 2 ? opts[1] : q === 3 ? opts[2] : opts[0];
  var dis = opts.filter(function (o) { return o !== corr; });
  var how = q === 2 ? "Quadrant II is reached by reflecting the reference arm in the y-axis." : q === 3 ? "Quadrant III is reached by reflecting the reference arm in both axes." : "Quadrant IV is reached by reflecting the reference arm in the x-axis.";
  return mcq("An angle of " + deg + "° has a reference angle of " + ref + "°. The terminal arm of the " + deg + "° angle is the reflection of the terminal arm of its reference angle in",
    corr, dis,
    "The angle " + deg + "° terminates in Quadrant " + ["I", "II", "III", "IV"][q - 1] + ". " + how + " The reflection is in <b>" + corr + "</b>.",
    { mode: "reflect",shape:"reflection", deg: deg });
});
// LEVELBASIS: u4-pk-point-distance=one cued step
E("u4-pk-point-distance",4,["7.12"], 1, "gen", function () {
  var bases = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
  var bs = pick(bases), s = ri(1, 3);
  var lx = bs[0] * s, ly = bs[1] * s, r = bs[2] * s;
  if (Math.random() < 0.5) { var t = lx; lx = ly; ly = t; }
  var x = lx * pick([1, -1]), y = ly * pick([1, -1]);
  return numq("The point P(" + x + ", " + y + ") lies on the terminal arm of an angle in standard position. Determine the distance from the origin to point P.",
    r, 0.1,
    "The distance from the origin to P is the hypotenuse of a right triangle with legs \\(|" + x + "|\\) and \\(|" + y + "|\\). The Pythagorean theorem gives: \\[ \\begin{aligned} r^2 &= (" + x + ")^2 + (" + y + ")^2 \\\\ &= " + (x * x) + " + " + (y * y) + " \\\\ &= " + (r * r) + " \\\\ r &= " + r + " \\end{aligned} \\] The distance is <b>" + r + "</b>.",
    { x: x, y: y });
});
// LEVELBASIS: u4-pk-point-ratios=taught procedure, multi-step
E("u4-pk-point-ratios",4,["7.12"], 2, "gen", function () {
  var bases = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  var bs = pick(bases);
  var lx = bs[0], ly = bs[1], r = bs[2];
  if (Math.random() < 0.5) { var t = lx; lx = ly; ly = t; }
  var x = lx * pick([1, -1]), y = ly * pick([1, -1]);
  var kind = pick(["sin", "cos", "tan"]);
  var kd = "\\" + kind;
  var num = kind === "sin" ? y : kind === "cos" ? x : y;
  var den = kind === "sin" ? r : kind === "cos" ? r : x;
  var corr = "\\(" + u1fr(num, den) + "\\)";
  var candBodies = [u1fr(x, r), u1fr(y, r), u1fr(y, x), u1fr(x, y), u1fr(-y, r), u1fr(-x, r), u1fr(-y, x), u1fr(r, y), u1fr(r, x)];
  var dis = u1dist3(u1fr(num, den), candBodies).map(function (s) { return "\\(" + s + "\\)"; });
  var defn = kind === "sin" ? "\\sin\\theta = \\frac{y}{r}" : kind === "cos" ? "\\cos\\theta = \\frac{x}{r}" : "\\tan\\theta = \\frac{y}{x}";
  return mcq("The point P(" + x + ", " + y + ") lies on the terminal arm of an angle \\(\\theta\\) in standard position. What is the exact value of \\(" + kd + " \\theta\\)?",
    corr, dis,
    "First find the distance from the origin: \\(r = \\sqrt{(" + x + ")^2 + (" + y + ")^2} = " + r + "\\). Using \\(" + defn + "\\): \\[ \\begin{aligned} \\" + kd + " \\theta &= " + corr.slice(2, -2) + " \\end{aligned} \\] The exact value is <b>" + corr + "</b>.",
    { x: x, y: y, kind: kind });
});
// LEVELBASIS: u4-pk-exact-values=taught procedure, multi-step
E("u4-pk-exact-values",4,["7.14"], 2, "gen", function () {
  var degs = [120, 135, 150, 210, 225, 240, 300, 315, 330, 30, 45, 60];
  var deg = pick(degs), kind = pick(["sin", "cos", "tan"]);
  var kd = "\\" + kind;
  var pres = pick([deg, deg, deg + 360, deg - 360]);
  var ex = u1exact(kind, deg);
  var ref = u1refOf(deg);
  var corr = "\\(" + ex.s + "\\)";
  var others = ["sin", "cos", "tan"].filter(function (k) { return k !== kind; });
  var candBodies = [];
  var e1 = u1exact(kind, ref); if (e1) candBodies.push(e1.s);
  var e2 = u1exact(others[0], deg); if (e2) candBodies.push(e2.s);
  var e3 = u1exact(others[1], deg); if (e3) candBodies.push(e3.s);
  var e4 = u1exact(kind, (deg + 180) % 360); if (e4) candBodies.push(e4.s);
  var e5 = u1exact(kind, (360 - deg) % 360); if (e5) candBodies.push(e5.s);
  candBodies.push(ex.s.charAt(0) === "-" ? ex.s.slice(1) : "-" + ex.s);
  candBodies = candBodies.concat(["\\frac{1}{2}", "-\\frac{1}{2}", "\\frac{\\sqrt{2}}{2}", "-\\frac{\\sqrt{2}}{2}", "\\frac{\\sqrt{3}}{2}", "-\\frac{\\sqrt{3}}{2}", "\\frac{\\sqrt{3}}{3}", "-\\frac{\\sqrt{3}}{3}", "\\sqrt{3}", "-\\sqrt{3}", "1", "-1", "0"]);
  var dis = u1dist3(ex.s, candBodies).map(function (s) { return "\\(" + s + "\\)"; });
  var q = u1quadOf(deg);
  var cotNote = pres === deg ? "" : "The angle " + pres + "° is coterminal with " + deg + "°, so it has the same ratio values. ";
  return mcq("Determine the exact value of \\(" + kd + " " + pres + "^\\circ\\).",
    corr, dis,
    cotNote + "The reference angle for " + deg + "° is " + ref + "°, and the angle terminates in Quadrant " + ["I", "II", "III", "IV"][q - 1] + ", where \\(" + kd + "\\) is " + (ex.v < 0 ? "negative" : "positive") + ". Since \\(" + kd + " " + ref + "^\\circ = " + (u1exact(kind, ref) || {}).s + "\\), the value is \\[ \\begin{aligned} " + kd + " " + deg + "^\\circ &= " + ex.s + " \\end{aligned} \\] The exact value is <b>" + corr + "</b>.",
    { deg: deg, pres: pres, kind: kind });
});
// LEVELBASIS: u4-pk-solve-equation=taught procedure, multi-step
E("u4-pk-solve-equation",4,["7.34"], 2, "gen", function () {
  function pairFmt(p) { return "\\(\\theta = " + p[0] + "^\\circ\\) or \\(\\theta = " + p[1] + "^\\circ\\)"; }
  function pairFor(ratio, ref, sign) {
    if (ratio === "sin") { if (ref === 0) return [0, 180]; return sign > 0 ? [ref, 180 - ref] : [180 + ref, 360 - ref]; }
    if (ratio === "cos") { if (ref === 0) return [90, 270]; return sign > 0 ? [ref, 360 - ref] : [180 - ref, 180 + ref]; }
    if (ref === 0) return [0, 180];
    return sign > 0 ? [ref, 180 + ref] : [180 - ref, 360 - ref];
  }
  function validPair(p) { return p[0] !== p[1] && p[0] >= 0 && p[0] < 360 && p[1] >= 0 && p[1] < 360; }
  function samePair(p, q) { return (p[0] === q[0] && p[1] === q[1]) || (p[0] === q[1] && p[1] === q[0]); }
  function distPairs(corrP, candPs) {
    var out = [];
    for (var i = 0; i < candPs.length; i++) {
      var p = candPs[i];
      if (!validPair(p) || samePair(p, corrP)) continue;
      var s = pairFmt(p);
      if (out.indexOf(s) < 0) out.push(s);
      if (out.length === 3) break;
    }
    return out;
  }
  if (Math.random() < 0.55) {
    var table = [
      { ratio: "sin", a: "\\frac{1}{2}", ref: 30, sign: 1 }, { ratio: "sin", a: "\\frac{\\sqrt{2}}{2}", ref: 45, sign: 1 },
      { ratio: "sin", a: "\\frac{\\sqrt{3}}{2}", ref: 60, sign: 1 }, { ratio: "sin", a: "-\\frac{1}{2}", ref: 30, sign: -1 },
      { ratio: "sin", a: "-\\frac{\\sqrt{2}}{2}", ref: 45, sign: -1 }, { ratio: "sin", a: "-\\frac{\\sqrt{3}}{2}", ref: 60, sign: -1 },
      { ratio: "sin", a: "0", ref: 0, sign: 1 },
      { ratio: "cos", a: "\\frac{1}{2}", ref: 60, sign: 1 }, { ratio: "cos", a: "\\frac{\\sqrt{2}}{2}", ref: 45, sign: 1 },
      { ratio: "cos", a: "\\frac{\\sqrt{3}}{2}", ref: 30, sign: 1 }, { ratio: "cos", a: "-\\frac{1}{2}", ref: 60, sign: -1 },
      { ratio: "cos", a: "-\\frac{\\sqrt{2}}{2}", ref: 45, sign: -1 }, { ratio: "cos", a: "-\\frac{\\sqrt{3}}{2}", ref: 30, sign: -1 },
      { ratio: "cos", a: "0", ref: 0, sign: 1 },
      { ratio: "tan", a: "1", ref: 45, sign: 1 }, { ratio: "tan", a: "\\sqrt{3}", ref: 60, sign: 1 },
      { ratio: "tan", a: "\\frac{\\sqrt{3}}{3}", ref: 30, sign: 1 }, { ratio: "tan", a: "-1", ref: 45, sign: -1 },
      { ratio: "tan", a: "-\\sqrt{3}", ref: 60, sign: -1 }, { ratio: "tan", a: "-\\frac{\\sqrt{3}}{3}", ref: 30, sign: -1 },
      { ratio: "tan", a: "0", ref: 0, sign: 1 }
    ];
    var e = pick(table);
    var rd = "\\" + e.ratio;
    var corrP = pairFor(e.ratio, e.ref, e.sign);
    var others = e.ratio === "sin" ? ["cos", "tan"] : e.ratio === "cos" ? ["sin", "tan"] : ["sin", "cos"];
    var candPs = [
      pairFor(e.ratio, e.ref, -e.sign),
      pairFor(e.ratio, 90 - e.ref, e.sign),
      pairFor(others[0], e.ref, e.sign),
      pairFor(others[1], e.ref, e.sign),
      pairFor(e.ratio, e.ref === 30 ? 60 : 30, e.sign),
      pairFor(e.ratio, e.ref === 45 ? 30 : 45, e.sign)
    ];
    var corr = pairFmt(corrP);
    return mcq("Solve \\(" + rd + " \\theta = " + e.a + "\\) for \\(0^\\circ \\le \\theta < 360^\\circ\\).",
      corr, distPairs(corrP, candPs),
      "The reference angle is " + e.ref + "°, since \\(" + rd + " " + e.ref + "^\\circ = " + (e.a === "0" ? "0" : e.a.replace("-", "")) + "\\). The ratio \\(" + rd + "\\) is " + (e.sign > 0 ? "positive" : "negative") + " in the quadrants that give the solutions \\(\\theta = " + corrP[0] + "^\\circ\\) and \\(\\theta = " + corrP[1] + "^\\circ\\). The solutions are <b>" + corr + "</b>.",
      { mode: "exact", ratio: e.ratio, ref: e.ref, sign: e.sign });
  }
  var ratio = pick(["sin", "cos"]);
  var rd2 = "\\" + ratio;
  var av = ri(15, 95) / 100, sign = pick([1, -1]);
  var ref = Math.round((ratio === "sin" ? Math.asin(av) : Math.acos(av)) * 180 / Math.PI);
  var corrP2 = pairFor(ratio, ref, sign);
  var candPs2 = [
    pairFor(ratio, ref, -sign),
    pairFor(ratio, 90 - ref, sign),
    pairFor(ratio === "sin" ? "cos" : "sin", ref, sign),
    pairFor(ratio, Math.max(5, ref - 15), sign),
    pairFor(ratio, Math.min(85, ref + 15), sign)
  ];
  var corr2 = pairFmt(corrP2);
  var aStr = (sign < 0 ? "-" : "") + fmt(av);
  return mcq("Solve \\(" + rd2 + " \\theta = " + aStr + "\\) for \\(0^\\circ \\le \\theta < 360^\\circ\\), to the nearest degree.",
    corr2, distPairs(corrP2, candPs2),
    "The reference angle is \\(" + rd2 + "^{-1}(" + fmt(av) + ") \\approx " + ref + "^\\circ\\). The ratio \\(" + rd2 + "\\) is " + (sign > 0 ? "positive" : "negative") + " in the quadrants that give the solutions \\(\\theta = " + corrP2[0] + "^\\circ\\) and \\(\\theta = " + corrP2[1] + "^\\circ\\). The solutions are <b>" + corr2 + "</b>.",
    { mode: "dec", ratio: ratio, a: aStr });
});
// LEVELBASIS: u6-pk-sign-statements=direct recall
E("u6-pk-sign-statements",6,["7.34"], 1, "gen", function () {
  var q = pick([1, 2, 3, 4]);
  var deg = q === 1 ? ri(8, 82) : q === 2 ? ri(98, 172) : q === 3 ? ri(188, 262) : ri(278, 352);
  var stmts = [
    "\\(\\sin\\theta\\) and \\(\\cos\\theta\\) are both positive",
    "\\(\\sin\\theta\\) is positive and \\(\\cos\\theta\\) is negative",
    "\\(\\sin\\theta\\) and \\(\\cos\\theta\\) are both negative",
    "\\(\\sin\\theta\\) is negative and \\(\\cos\\theta\\) is positive"
  ];
  var corr = stmts[q - 1];
  var dis = stmts.filter(function (s) { return s !== corr; });
  var signs = q === 1 ? "both x and y are positive on the terminal arm, so sine and cosine are both positive"
    : q === 2 ? "x is negative and y is positive on the terminal arm, so sine is positive and cosine is negative"
    : q === 3 ? "both x and y are negative on the terminal arm, so sine and cosine are both negative"
    : "x is positive and y is negative on the terminal arm, so sine is negative and cosine is positive";
  return mcq("For \\(\\theta = " + deg + "^\\circ\\), which statement is true?",
    corr, dis,
    "The angle " + deg + "° terminates in Quadrant " + ["I", "II", "III", "IV"][q - 1] + ", where " + signs + ". The true statement is <b>" + corr + "</b>.",
    { deg: deg });
});
// LEVELBASIS: u7-pk-laws-integral=taught procedure, multi-step
E("u7-pk-laws-integral",7,["4.27"],2,"gen",function(){
  var mode=ri(1,6);
  if(mode===1){
    var a=ri(2,9),b=ri(2,9),t=0;
    while((a*b===a+b||Math.abs(a-b)===a+b||a+b+1===a*b)&&t<100){a=ri(2,9);b=ri(2,9);t++;}
    var key="\\(x^{"+(a+b)+"}\\)";
    var ds=u2pickS3(key,["\\(x^{"+(a*b)+"}\\)","\\(x^{"+Math.abs(a-b)+"}\\)","\\(x^{"+(a+b+1)+"}\\)","\\(x^{"+(a+b-1)+"}\\)"]);
    return mcq("Simplify: \\(x^{"+a+"} \\times x^{"+b+"}\\)",
      key,ds,
      "When multiplying powers with the same base, add the exponents: \\["+
      "\\begin{aligned} x^{"+a+"} \\times x^{"+b+"} &= x^{"+a+" + "+b+"} \\\\ &= x^{"+(a+b)+"} \\end{aligned} \\]"+
      " The simplified form is <b>\\(x^{"+(a+b)+"}\\)</b>.",
      {mode:mode,a:a,b:b,keyStr:key});
  }
  if(mode===2){
    var a2=ri(5,12),b2=ri(2,10),t2=0;
    while((a2-b2<1||a2+b2===a2||a2-b2+1===a2)&&t2<100){a2=ri(5,12);b2=ri(2,a2-2);t2++;}
    var key2="\\(x^{"+(a2-b2)+"}\\)";
    var ds2=u2pickS3(key2,["\\(x^{"+(a2+b2)+"}\\)","\\(x^{"+a2+"}\\)","\\(x^{"+(a2-b2+1)+"}\\)","\\(x^{"+(a2*b2)+"}\\)"]);
    return mcq("Simplify: \\("+FR("x^{"+a2+"}","x^{"+b2+"}")+"\\)",
      key2,ds2,
      "When dividing powers with the same base, subtract the exponents: \\["+
      "\\begin{aligned} "+FR("x^{"+a2+"}","x^{"+b2+"}")+" &= x^{"+a2+" - "+b2+"} \\\\ &= x^{"+(a2-b2)+"} \\end{aligned} \\]"+
      " The simplified form is <b>\\(x^{"+(a2-b2)+"}\\)</b>.",
      {mode:mode,a:a2,b:b2,keyStr:key2});
  }
  if(mode===3){
    var a3=ri(2,4),b3=ri(2,4);
    if(a3===2&&b3===2)a3=3;
    var key3="\\(x^{"+(a3*b3)+"}\\)";
    var ds3=u2pickS3(key3,["\\(x^{"+(a3+b3)+"}\\)","\\(x^{"+Math.pow(a3,b3)+"}\\)","\\(x^{"+Math.pow(b3,a3)+"}\\)","\\(x^{"+(a3*b3+2)+"}\\)"]);
    return mcq("Simplify: \\(\\left(x^{"+a3+"}\\right)^{"+b3+"}\\)",
      key3,ds3,
      "When a power is raised to a power, multiply the exponents: \\["+
      "\\begin{aligned} \\left(x^{"+a3+"}\\right)^{"+b3+"} &= x^{"+a3+" \\times "+b3+"} \\\\ &= x^{"+(a3*b3)+"} \\end{aligned} \\]"+
      " The simplified form is <b>\\(x^{"+(a3*b3)+"}\\)</b>.",
      {mode:mode,a:a3,b:b3,keyStr:key3});
  }
  if(mode===4){
    var a4=ri(2,6);
    var key4="\\(x^{"+a4+"}y^{"+a4+"}\\)";
    var ds4=u2pickS3(key4,["\\(x^{"+a4+"}y\\)","\\(xy^{"+a4+"}\\)","\\((xy)^{"+(a4*a4)+"}\\)"]);
    return mcq("Simplify: \\((xy)^{"+a4+"}\\)",
      key4,ds4,
      "A power of a product applies the exponent to each factor: \\["+
      "\\begin{aligned} (xy)^{"+a4+"} &= x^{"+a4+"}y^{"+a4+"} \\end{aligned} \\]"+
      " The simplified form is <b>\\(x^{"+a4+"}y^{"+a4+"}\\)</b>.",
      {mode:mode,a:a4,keyStr:key4});
  }
  if(mode===5){
    var a5=ri(3,8),b5=ri(3,8),c5=ri(3,8),d5=ri(3,8);
    var key5="\\(x^{"+(a5+c5)+"}y^{"+(b5+d5)+"}\\)";
    var ds5=u2pickS3(key5,["\\(x^{"+(a5*c5)+"}y^{"+(b5*d5)+"}\\)","\\(x^{"+(a5+c5)+"}y^{"+(b5*d5)+"}\\)","\\(x^{"+(a5*c5)+"}y^{"+(b5+d5)+"}\\)","\\(x^{"+Math.abs(a5-c5)+"}y^{"+(b5+d5)+"}\\)"]);
    return mcq("Simplify: \\(x^{"+a5+"}y^{"+b5+"} \\times x^{"+c5+"}y^{"+d5+"}\\)",
      key5,ds5,
      "Group the powers base by base and add exponents for each base: \\["+
      "\\begin{aligned} x^{"+a5+"}y^{"+b5+"} \\times x^{"+c5+"}y^{"+d5+"} &= x^{"+a5+" + "+c5+"}y^{"+b5+" + "+d5+"} \\\\ &= x^{"+(a5+c5)+"}y^{"+(b5+d5)+"} \\end{aligned} \\]"+
      " The simplified form is <b>\\(x^{"+(a5+c5)+"}y^{"+(b5+d5)+"}\\)</b>.",
      {mode:mode,a:a5,b:b5,c:c5,d:d5,keyStr:key5});
  }
  var b6=ri(2,8),c6=pick([3,4,5,6,7]);
  var key6="\\("+c6+"y^{"+b6+"}\\)";
  var ds6=u2pickS3(key6,["\\(0\\)","\\("+c6+"xy^{"+b6+"}\\)","\\(y^{"+b6+"}\\)"]);
  return mcq("Simplify: \\("+c6+"x^0y^{"+b6+"}\\)",
    key6,ds6,
    "Any nonzero base to the exponent \\(0\\) equals \\(1\\), so \\(x^0 = 1\\) and the factor \\(x\\) drops out without changing the coefficient: \\["+
    "\\begin{aligned} "+c6+"x^0y^{"+b6+"} &= "+c6+"(1)y^{"+b6+"} \\\\ &= "+c6+"y^{"+b6+"} \\end{aligned} \\]"+
    " The simplified form is <b>\\("+c6+"y^{"+b6+"}\\)</b>.",
    {mode:mode,b:b6,c:c6,keyStr:key6});
});
// LEVELBASIS: u7-pk-laws-rational=taught procedure, multi-step
E("u7-pk-laws-rational",7,["4.27"],2,"gen",function(){
  var base=pick(["x","y","z","t"]),mode=ri(1,3);
  var p=ri(1,7),q=pick([2,3,4,5,6]),r=ri(1,7),s=pick([2,3,4,5,6]),t=0;
  while(t<200){var rr1=u2red(p,q),rr2=u2red(r,s);if(rr1[1]>=2&&rr2[1]>=2)break;p=ri(1,7);q=pick([2,3,4,5,6]);r=ri(1,7);s=pick([2,3,4,5,6]);t++;}
  p=rr1[0];q=rr1[1];r=rr2[0];s=rr2[1];
  var eN,eD,lawText,exprStr;
  if(mode===1){eN=p*s+r*q;eD=q*s;lawText="When multiplying powers with the same base, add the exponents. Use a common denominator of \\("+(q*s)+"\\)";
    exprStr=base+"^{"+FR(p,q)+"} \\times "+base+"^{"+FR(r,s)+"}";}
  else if(mode===2){eN=p*s-r*q;eD=q*s;var t2=0;while(eN===0&&t2<50){r=ri(1,7);var rr3=u2red(r,s);r=rr3[0];s=rr3[1];eN=p*s-r*q;eD=q*s;t2++;}
    lawText="When dividing powers with the same base, subtract the exponents. Use a common denominator of \\("+(q*s)+"\\)";
    exprStr=FR(base+"^{"+FR(p,q)+"}",base+"^{"+FR(r,s)+"}");}
  else{var kk=pick([2,3]);eN=p*kk;eD=q;lawText="When a power is raised to a power, multiply the exponents";
    exprStr="\\left("+base+"^{"+FR(p,q)+"}\\right)^{"+kk+"}";}
  var er=u2red(eN,eD);eN=er[0];eD=er[1];
  var key=u2expStr(base,eN,eD);
  var candPairs;
  if(mode===1)candPairs=[[p*s-r*q,q*s],[p*r,q*s],[eN+eD,eD],[eN,eD+1]];
  else if(mode===2)candPairs=[[p*s+r*q,q*s],[p*r,q*s],[eN+eD,eD],[eN,eD+1]];
  else candPairs=[[p*2,q],[p*3,q],[p+1,q]];
  var seenV={},ds=[];
  candPairs.forEach(function(pr){
    if(ds.length>=3)return;
    var cr=u2red(pr[0],pr[1]);
    if(cr[0]*eD===eN*cr[1])return;
    var vk=cr[0]+"/"+cr[1];if(seenV[vk])return;seenV[vk]=1;
    ds.push(u2expStr(base,cr[0],cr[1]));
  });
  var pad=2;while(ds.length<3){var cr2=u2red(eN+pad*eD,eD);ds.push(u2expStr(base,cr2[0],cr2[1]));pad++;}
  return mcq("Simplify: \\("+exprStr+"\\)",
    key,ds,
    lawText+": \\[ \\begin{aligned} "+exprStr+" &= "+(key.slice(2,-2))+" \\end{aligned} \\]"+
    " The simplified form is <b>"+key+"</b>.",
    {mode:mode,base:base,p:p,q:q,r:r,s:s,eN:eN,eD:eD,keyStr:key});
});
// LEVELBASIS: u7-pk-negative-exp=one cued step
/* Converted December 16, 2026 under Jason's equivalent-expression
   standing rule: the four modes graded typed values or a by-product
   number, while the assessed skill is the negative-exponent rewriting
   itself. Every mode now asks for the equivalent expression or single
   power, with distractors from the named exponent errors and exclusion
   recomputed on every deal. */
E("u7-pk-negative-exp",7,["4.27"],1,"gen",function(){
  var mode=ri(1,4);
  var pattern="The pattern behind negative exponents comes from dividing by the base at each step: as the exponent drops by \\(1\\), the value is divided by the base. Continuing the pattern past zero gives reciprocals, so \\(a^{-n} = "+FR(1,"a^n")+"\\) for \\(a \\ne 0\\). ";
  function negDs(a,n){
    return [
      {t:"\\(-"+a+"^{"+n+"}\\)",fb:"That reads the negative exponent as a negative value. A negative exponent means a reciprocal, not a negative number."},
      {t:"\\("+a+"^{"+n+"}\\)",fb:"That drops the negative sign from the exponent, and with it the reciprocal."},
      {t:"\\(-"+FR(1,a+"^"+n)+"\\)",fb:"That takes the reciprocal but makes the value negative. The negative sign belongs to the exponent only."}
    ];
  }
  if(mode===1){
    var a=ri(2,30),n=pick([2,2,3,3,4]);if(n===4)a=ri(2,12);
    var key1="\\("+FR(1,a+"^"+n)+"\\)";
    return mcq("Which expression is equivalent to \\("+a+"^{-"+n+"}\\)?",
      {t:key1,fb:"Correct. A negative exponent gives the reciprocal of the positive power."},
      negDs(a,n),
      pattern+"Here \\["+"\\begin{aligned} "+a+"^{-"+n+"} &= "+FR(1,a+"^"+n)+" \\end{aligned} \\]"+
      " So \\("+a+"^{-"+n+"}\\) is <b>"+key1+"</b>.",
      {mode:mode,a:a,n:n});
  }
  if(mode===2){
    var a2=ri(2,15),n2=ri(2,3);
    var key2="\\("+a2+"^{"+n2+"}\\)";
    return mcq("Which expression is equivalent to \\(\\left("+FR(1,a2)+"\\right)^{-"+n2+"}\\)?",
      {t:key2,fb:"Correct. The negative exponent flips the fraction, and the power then applies to the whole number."},
      [
        {t:"\\(\\left("+FR(1,a2)+"\\right)^{"+n2+"}\\)",fb:"That drops the negative sign without flipping the fraction. A negative exponent flips the fraction first."},
        {t:"\\("+FR(1,a2+"^"+n2)+"\\)",fb:"That takes the reciprocal of the result. The negative exponent flips the fraction once, giving the whole number power."},
        {t:"\\(-"+a2+"^{"+n2+"}\\)",fb:"That reads the negative exponent as a negative value."}
      ],
      pattern+"A negative exponent on a fraction flips the fraction first: \\["+
      "\\begin{aligned} \\left("+FR(1,a2)+"\\right)^{-"+n2+"} &= "+a2+"^{"+n2+"} \\end{aligned} \\]"+
      " The equivalent expression is <b>"+key2+"</b>.",
      {mode:mode,a:a2,n:n2});
  }
  if(mode===3){
    var a3=pick([2,4,5,8,10,20,25]),n3=ri(1,3);
    var key3="\\("+FR(1,a3+"^"+n3)+"\\)";
    return mcq("Which expression is equivalent to \\("+a3+"^{-"+n3+"}\\)?",
      {t:key3,fb:"Correct. A negative exponent gives the reciprocal of the positive power."},
      negDs(a3,n3),
      pattern+"Here \\["+"\\begin{aligned} "+a3+"^{-"+n3+"} &= "+FR(1,Math.pow(a3,n3))+" \\end{aligned} \\]"+
      " So \\("+a3+"^{-"+n3+"}\\) is <b>"+key3+"</b>.",
      {mode:mode,a:a3,n:n3});
  }
  var a4=ri(2,30),n4=ri(2,12);
  var key4="\\("+a4+"^{-"+n4+"}\\)";
  return mcq("Which single power is equivalent to \\("+FR(1,a4+"^{"+n4+"}")+"\\)?",
    {t:key4,fb:"Correct. A reciprocal is the power with the exponent negated."},
    [
      {t:"\\("+a4+"^{"+n4+"}\\)",fb:"That keeps the exponent positive. Writing a reciprocal as a single power negates the exponent."},
      {t:"\\(-"+a4+"^{"+n4+"}\\)",fb:"That makes the value negative and drops the reciprocal. The negative sign belongs to the exponent."},
      {t:"\\(-"+a4+"^{-"+n4+"}\\)",fb:"That negates the value as well. The power is positive; only its exponent is negative."}
    ],
    pattern+"The reciprocal \\("+FR(1,a4+"^{"+n4+"}")+"\\) is the power with the exponent negated: \\("+a4+"^{-"+n4+"}\\). The single power is <b>"+key4+"</b>.",
    {mode:mode,a:a4,n:n4});
});
// LEVELBASIS: u7-pk-recip-features=taught procedure, multi-step
E("u7-pk-recip-features",7,["4.27"],2,"gen",function(){
  var fam=pick(["va-linear","va-linear","va-quad","domain-range","point"]);
  if(fam==="va-linear"){
    var a=pick([1,2,3,-2,-3]), k=0;
    while(k===0) k=ri(-6,6);
    var b=-a*k;
    var key="\\(x = "+k+"\\)";
    var dis=["\\(x = "+(-k)+"\\)", "\\(x = "+b+"\\)", "\\(y = 0\\)"];
    if(b===k || b===-k) dis[1]="\\(x = "+(k+1)+"\\)";
    return mcq("What is the <b>vertical asymptote</b> of the graph of \\(y = \\frac{1}{"+u6Lin(a,b)+"}\\)?",
      key, dis,
      "A reciprocal function is undefined exactly where its denominator is zero, and that x-value is the vertical asymptote:"+
      "\\[ \\begin{aligned} "+u6Lin(a,b)+" &= 0 \\\\ "+(a===1?"x":a+"x")+" &= "+(-b)+" \\\\ x &= "+k+" \\end{aligned} \\]"+
      "So the graph approaches the line \\(x = "+k+"\\) without ever reaching it. The horizontal asymptote is \\(y = 0\\), which describes the end behaviour, not a vertical line.",
      {fam:fam,shape:fam, a:a, b:b, va:k});
  }
  if(fam==="va-quad"){
    var r1=ri(-5,2), r2=r1+pick([2,3,4]);
    var S=r1+r2, P=r1*r2;
    return mcq("What are the <b>vertical asymptotes</b> of the graph of \\(y = \\frac{1}{"+u6Quad(1,-S,P)+"}\\)?",
      "\\(x = "+r1+"\\) and \\(x = "+r2+"\\)",
      ["\\(x = "+(-r1)+"\\) and \\(x = "+(-r2)+"\\)", "\\(x = "+r1+"\\) only", "There are no vertical asymptotes"],
      "Factor the denominator first: \\("+u6Quad(1,-S,P)+" = (x - ("+r1+"))(x - ("+r2+"))\\). The function is undefined where either factor is zero, at \\(x = "+r1+"\\) and \\(x = "+r2+"\\). Each zero of the denominator gives a vertical asymptote, so there are two of them.",
      {fam:fam,shape:fam, r1:r1, r2:r2});
  }
  if(fam==="domain-range"){
    var a2=pick([1,2,3,-2]), k2=0;
    while(k2===0) k2=ri(-6,6);
    var b2=-a2*k2;
    function dr(d, rg){ return "Domain: all real numbers except \\(x = "+d+"\\); range: all real numbers except \\(y = "+rg+"\\)"; }
    return mcq("What are the <b>domain and range</b> of \\(y = \\frac{1}{"+u6Lin(a2,b2)+"}\\)?",
      dr(k2, 0), [dr(-k2, 0), dr(k2, 1), "Domain: all real numbers; range: all real numbers"],
      "The denominator is zero when \\("+u6Lin(a2,b2)+" = 0\\), at \\(x = "+k2+"\\), and the function is undefined there, so \\("+k2+"\\) is excluded from the domain. Every other x-value is allowed. The reciprocal of a real number is never 0, so \\(y = 0\\) is excluded from the range, and every other y-value does occur.",
      {fam:fam,shape:fam, a:a2, b:b2, va:k2});
  }
  var x0=ri(-5,5), y0=pick([2,4,5,10,-2,-4,-5,-10]), rev=ri(0,1)===0;
  function ptStr(x,y){ return "\\("+u6Pt(x,y)+"\\)"; }
  var frac1=(y0===2?"\\frac{1}{2}":y0===4?"\\frac{1}{4}":y0===5?"\\frac{1}{5}":y0===10?"\\frac{1}{10}":y0===-2?"-\\frac{1}{2}":y0===-4?"-\\frac{1}{4}":y0===-5?"-\\frac{1}{5}":"-\\frac{1}{10}");
  var recipDisp=frac1;
  function ptRaw(x,y){ return "("+x+", "+y+")"; }
  if(rev){
    return mcq("The point \\("+ptRaw(x0,recipDisp)+"\\) lies on the graph of the reciprocal function \\(y = \\frac{1}{f(x)}\\). Which point lies on the graph of \\(y = f(x)\\)?",
      ptStr(x0,y0),
      ["\\("+ptRaw(x0,recipDisp)+"\\)", "\\("+ptRaw(recipDisp,x0)+"\\)", ptStr(x0,-y0)],
      "A point \\((a, b)\\) on \\(y = \\frac{1}{f(x)}\\) has \\(b = \\frac{1}{f(a)}\\), so \\(f(a) = \\frac{1}{b}\\). Here \\(b = "+recipDisp+"\\), so \\(f("+x0+") = "+y0+"\\), and the corresponding point on the original function is "+ptStr(x0,y0)+". The x-coordinate does not change between the two graphs.",
      {fam:fam,shape:fam, x:x0, y:y0, rev:rev});
  }
  return mcq("The point "+ptStr(x0,y0)+" lies on the graph of \\(y = f(x)\\). Which point lies on the graph of the reciprocal function \\(y = \\frac{1}{f(x)}\\)?",
    "\\("+ptRaw(x0,recipDisp)+"\\)",
    [ptStr(x0,y0), "\\("+ptRaw(recipDisp,x0)+"\\)", ptStr(x0,-y0)],
    "A point \\((a, b)\\) on \\(y = f(x)\\) gives the value \\(f(a) = "+y0+"\\). On the reciprocal function the same x-value appears with the reciprocal of the y-value: \\(\\frac{1}{"+y0+"} = "+recipDisp+"\\). So the corresponding point is \\("+ptRaw(x0,recipDisp)+"\\)",
    {fam:fam,shape:fam, x:x0, y:y0, rev:rev});
});
// LEVELBASIS: u7-pk-reciprocal-values=one cued step
E("u7-pk-reciprocal-values",7,["4.27"],1,"gen",function(){
  var fr=function(p,q){return "\\(\\frac{"+p+"}{"+q+"}\\)";};
  var frI=function(p,q){return "\\frac{"+p+"}{"+q+"}";};
  var mode=ri(0,2);
  if(mode===0){
    var n=pick([-10,-9,-8,-7,-6,-5,-4,-3,-2,2,3,4,5,6,7,8,9,10]);
    var keyIn= n>0 ? frI(1,n) : "-"+frI(1,-n);
    var oppIn= n>0 ? "-"+frI(1,n) : frI(1,-n);
    return mcq("A function table gives \\(f(3) = "+n+"\\). What is \\(\\frac{1}{f(3)}\\)?",
      "\\("+keyIn+"\\)",
      ["\\("+n+"\\)","\\("+(-n)+"\\)","\\("+oppIn+"\\)"],
      "The reciprocal of a number flips it over and keeps its sign: \\(\\frac{1}{"+n+"} = "+keyIn+"\\). A small number has a large reciprocal, and a negative number has a negative reciprocal. The answer is <b>\\("+keyIn+"\\)</b>.",
      {mode:"integer",n:n});
  }
  if(mode===1){
    var k=pick([2,3,4,5,6,8,10]);
    return mcq("A function table gives \\(f(5) = "+frI(1,k)+"\\). What is \\(\\frac{1}{f(5)}\\)?",
      "\\("+k+"\\)",
      [fr(1,k),"\\("+(-k)+"\\)",fr(1,k*k)],
      "The reciprocal of \\("+frI(1,k)+"\\) flips it over: \\(\\frac{1}{1/"+k+"} = "+k+"\\). A number smaller than 1 has a reciprocal larger than 1. The answer is <b>\\("+k+"\\)</b>.",
      {mode:"unit-fraction",k:k});
  }
  var pair=pick([[2,3],[2,5],[3,4],[3,5],[4,5],[2,7],[3,7],[5,6],[5,8],[4,7]]);
  var p=pair[0],q=pair[1];
  return mcq("A function table gives \\(f(2) = -"+frI(p,q)+"\\). What is \\(\\frac{1}{f(2)}\\)?",
    "\\(-"+frI(q,p)+"\\)",
    [fr(q,p),"\\(-"+frI(p,q)+"\\)",fr(p,q)],
    "The reciprocal of \\(-"+frI(p,q)+"\\) flips the fraction over and keeps the negative sign: the reciprocal is \\(-"+frI(q,p)+"\\). The answer is <b>\\(-"+frI(q,p)+"\\)</b>.",
    {mode:"fraction",p:p,q:q});
}, ["The reciprocal flips the number over.", "The sign does not change when you take a reciprocal."]);
// LEVELBASIS: u8-pk-rational-exp=one cued step
E("u8-pk-rational-exp",8,["1.1"],1,"gen",function(){
  var n=ri(2,6),m=ri(1,9),t=0;
  while((u2gcd(m,n)!==1||m===n)&&t<200){m=ri(1,9);n=ri(2,6);t++;}
  var b=ri(2,25),mode=ri(1,2);
  function radPow(bb,mm,nn){
    if(mm===1)return u2radS(nn,bb);
    if(nn===2)return "\\sqrt{"+bb+"^"+mm+"}";
    return "\\sqrt["+nn+"]{"+bb+"^"+mm+"}";
  }
  if(mode===1){
    var key="\\("+radPow(b,m,n)+"\\)";
    var cands=[];
    if(m>1)cands.push("\\("+u2radS(n,b)+"\\)");
    cands.push("\\("+radPow(b,m,n+1)+"\\)");
    cands.push("\\("+radPow(b,m+1,n)+"\\)");
    if(m>=2)cands.push("\\("+radPow(b,n,m)+"\\)");
    cands.push("\\("+radPow(b,1,n)+"\\)");
    cands.push("\\("+radPow(b,m,n+2)+"\\)");
    var ds=u2pickS3(key,cands);
    return mcq("Express \\("+b+"^{"+FR(m,n)+"}\\) as a radical.",
      key,ds,
      "In a rational exponent, the denominator is the index of the root and the numerator is the power: \\["+
      "\\begin{aligned} "+b+"^{"+FR(m,n)+"} &= \\left("+u2radS(n,b)+"\\right)^"+m+" \\\\ &= "+radPow(b,m,n)+" \\end{aligned} \\]"+
      " As a radical, the expression is <b>\\("+radPow(b,m,n)+"\\)</b>.",
      {mode:mode,shape:["power to radical","radical to power"][mode-1],b:b,m:m,n:n,keyStr:key});
  }
  var key2="\\("+b+"^{"+FR(m,n)+"}\\)";
  var cands2=["\\("+b+"^{"+FR(n,m)+"}\\)","\\("+b+"^{"+FR(m+1,n)+"}\\)","\\("+b+"^{"+FR(m,n+1)+"}\\)","\\("+b+"^{"+(m*n)+"}\\)","\\("+b+"^{"+FR(m+2,n)+"}\\)"];
  if(m===1)cands2=cands2.filter(function(s){return s!==key2;});
  var ds2=u2pickS3(key2,cands2);
  return mcq("Express \\("+radPow(b,m,n)+"\\) as a power with a rational exponent.",
    key2,ds2,
    "The index of the root becomes the denominator of the exponent and the power on the radicand becomes the numerator: \\["+
    "\\begin{aligned} "+radPow(b,m,n)+" &= \\left("+b+"^"+m+"\\right)^{"+FR(1,n)+"} \\\\ &= "+b+"^{"+FR(m,n)+"} \\end{aligned} \\]"+
    " As a power, the expression is <b>\\("+b+"^{"+FR(m,n)+"}\\)</b>.",
    {mode:mode,shape:["power to radical","radical to power"][mode-1],b:b,m:m,n:n,keyStr:key2});
});
// LEVELBASIS: u8-pk-rational-pattern=recognition test
E("u8-pk-rational-pattern",8,["1.1"],1,"var",varset([
  function(){var key="The denominator \\(3\\) names the root and the numerator \\(2\\) names the power: \\(\\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4\\)";
    return mcq("Which explanation correctly shows why \\(8^{"+FR(2,3)+"}\\) equals \\(4\\)?",
    key,
    ["The numerator \\(2\\) names the root and the denominator \\(3\\) names the power: \\(\\left(\\sqrt{8}\\right)^3\\) is about \\(4\\)",
     "The fraction \\("+FR(2,3)+"\\) means divide \\(8\\) by \\(3\\) and then round the result up to the whole number \\(4\\)",
     "The exponent means multiply \\(8\\) by itself \\(2\\) times and then divide the answer \\(64\\) by the number \\(3\\)"],
    "Use the pattern from the exponent laws: \\(8^{"+FR(1,3)+"}\\) must satisfy \\(\\left(8^{"+FR(1,3)+"}\\right)^3 = 8\\), so \\(8^{"+FR(1,3)+"} = \\sqrt[3]{8} = 2\\). Raising to the numerator power gives \\(2^2 = 4\\). Numeric check: \\(\\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4\\), matching \\(8^{"+FR(2,3)+"}\\). The denominator names the root and the numerator names the power, giving <b>\\(4\\)</b>.",
    {stmt:true,keyText:key});},
  function(){var key="Raising \\(a^{"+FR(1,"n")+"}\\) to the power \\(n\\) must give \\(a\\), so \\(a^{"+FR(1,"n")+"}\\) is the \\(n\\)th root of \\(a\\); raising that root to \\(m\\) gives the value";
    return mcq("A student asks why \\(a^{"+FR("m","n")+"} = \\left(\\sqrt[n]{a}\\right)^m\\). Which explanation uses the exponent laws correctly?",
    key,
    ["The fraction \\("+FR("m","n")+"\\) means the base \\(a\\) is multiplied by \\(m\\) and then divided by \\(n\\), and roots are just a shorter way to write that division",
     "The exponent laws say exponents in a fraction cancel out, so \\(a^{"+FR("m","n")+"}\\) is the same as \\(a\\), and the root form is only a different notation for \\(a\\)",
     "A root is defined as any fractional exponent, so the equality holds by definition and no exponent law is needed"],
    "By the power law, \\(\\left(a^{"+FR(1,"n")+"}\\right)^n = a^{"+FR(1,"n")+" \\times n} = a^1 = a\\). The only positive quantity raised to the power \\(n\\) that gives \\(a\\) is \\(\\sqrt[n]{a}\\), so \\(a^{"+FR(1,"n")+"} = \\sqrt[n]{a}\\). Then \\(a^{"+FR("m","n")+"} = \\left(a^{"+FR(1,"n")+"}\\right)^m = \\left(\\sqrt[n]{a}\\right)^m\\). Numeric check with \\(a = 27\\), \\(m = 2\\), \\(n = 3\\): \\(\\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9 = 27^{"+FR(2,3)+"}\\). The pattern is: <b>the \\(n\\)th root comes from the denominator, then raise to the numerator power</b>.",
    {stmt:true,keyText:key});},
  function(){var key="Since \\(3^3 = 27\\), the cube root part gives \\(3\\), and the numerator power then gives \\(3^2 = 9\\), so both sides match";
    return mcq("Which statement best explains, using a pattern, why \\(27^{"+FR(2,3)+"}\\) equals \\(\\left(\\sqrt[3]{27}\\right)^2\\)?",
    key,
    ["Since \\(9^2 = 81\\), the square part gives \\(9\\), and the denominator root then adjusts the answer \\(81\\) back down to \\(9\\)",
     "Since \\(27\\) divided by \\(3\\) is \\(9\\), the denominator acts as a plain divisor in the calculation",
     "Since \\(2^3 = 8\\), the powers \\(2\\) and \\(3\\) trade places, and swapping them in any base gives the same value as the root form"],
    "Follow the denominator first: \\(27^{"+FR(1,3)+"} = \\sqrt[3]{27} = 3\\), because \\(3^3 = 27\\). The numerator then says to square: \\(3^2 = 9\\). So \\(27^{"+FR(2,3)+"} = \\left(\\sqrt[3]{27}\\right)^2 = 9\\), and the numeric check confirms the pattern: <b>root first from the denominator, then the numerator power, giving \\(9\\)</b>.",
    {stmt:true,keyText:key});},
  function(){var key="The fourth root of \\(16\\) is \\(2\\), because \\(2^4 = 16\\), and cubing that root gives \\(2^3 = 8\\), which matches the power";
    return mcq("Which explanation correctly shows why \\(16^{"+FR(3,4)+"}\\) equals \\(8\\)?",
    key,
    ["The square root of \\(16\\) is \\(4\\), because \\(4^2 = 16\\), and raising that root to \\(4\\) gives a value near \\(8\\)",
     "The fraction \\("+FR(3,4)+"\\) of \\(16\\) is \\(12\\), and subtracting the denominator \\(4\\) from that part gives the stated answer \\(8\\)",
     "The cube of \\(16\\) is very large, and taking the fourth root of that cube brings the value back down close to the number \\(8\\)"],
    "The denominator \\(4\\) names a fourth root: \\(\\sqrt[4]{16} = 2\\) since \\(2^4 = 16\\). The numerator \\(3\\) then cubes it: \\(2^3 = 8\\). Numeric check: \\(\\left(\\sqrt[4]{16}\\right)^3 = 2^3 = 8 = 16^{"+FR(3,4)+"}\\). The value is <b>\\(8\\)</b>, from the root named by the denominator followed by the power named by the numerator.",
    {stmt:true,keyText:key});}
]));
// LEVELBASIS: u8-pk-evaluate-exp=one cued step
/* Converted December 16, 2026 under Jason's equivalent-expression
   standing rule: the four modes graded typed values, while the assessed
   skill is rewriting a fractional exponent as a root and a power. Every
   mode now asks for the equivalent expression, with distractors from
   the named root-and-power errors and exclusion recomputed on every
   deal. */
E("u8-pk-evaluate-exp",8,["1.1"],1,"gen",function(){
  var mode=ri(1,4);
  function pickDs(keyV,pool){
    var out=[];
    for(var i=0;i<pool.length&&out.length<3;i++){ if(Math.abs(pool[i].v-keyV)>1e-9) out.push({t:pool[i].t,fb:pool[i].fb}); }
    return out;
  }
  if(mode===1){
    var n=pick([2,3,4]),r,m,t=0;
    if(n===2)r=ri(2,14);else if(n===3)r=ri(2,7);else r=ri(2,4);
    m=ri(1,4);while(u2gcd(m,n)!==1&&t<60){m=ri(1,4);t++;}
    var b=Math.pow(r,n);
    var key1="\\("+r+"^{"+m+"}\\)";
    var ds1=pickDs(Math.pow(r,m),[
      {t:"\\("+r+"^{"+n+"}\\)",v:Math.pow(r,n),fb:"That uses the root index as the power. The denominator of the exponent names the root; the numerator is the power."},
      {t:"\\("+b+"^{"+m+"}\\)",v:Math.pow(b,m),fb:"That applies the numerator as a power of the original base, skipping the root."},
      {t:"\\("+FR(1,r+"^"+m)+"\\)",v:Math.pow(r,-m),fb:"That takes a reciprocal. The exponent is positive, so no reciprocal is involved."},
      {t:"\\("+r+"\\)",v:r,fb:"That takes the root only and drops the power."}
    ]);
    return mcq("Which expression is equivalent to \\("+b+"^{"+FR(m,n)+"}\\)?",
      {t:key1,fb:"Correct. The denominator names the root and the numerator names the power."},
      ds1,
      "The denominator names the root and the numerator names the power: \\["+
      "\\begin{aligned} "+b+"^{"+FR(m,n)+"} &= \\left("+u2radS(n,b)+"\\right)^"+m+" \\\\ &= "+r+"^"+m+" \\end{aligned} \\]"+
      " The equivalent expression is <b>"+key1+"</b>.",
      {mode:mode,b:b,m:m,n:n,r:r});
  }
  if(mode===2){
    var fam=pick([2,5]),n2,m2,r2;
    if(fam===2){n2=pick([3,4,5]);r2=2;}else{n2=pick([2,3]);r2=5;}
    m2=ri(1,3);var tg2=0;while(u2gcd(m2,n2)!==1&&tg2<60){m2=ri(1,3);tg2++;}
    var b2=Math.pow(r2,n2);
    var key2="\\("+FR(1,r2+"^"+m2)+"\\)";
    return mcq("Which expression is equivalent to \\("+b2+"^{-"+FR(m2,n2)+"}\\)?",
      {t:key2,fb:"Correct. Take the root, apply the power, then take the reciprocal for the negative exponent."},
      [
        {t:"\\("+r2+"^{"+m2+"}\\)",fb:"That drops the reciprocal. The negative exponent makes the value a reciprocal."},
        {t:"\\("+FR(1,r2+"^"+n2)+"\\)",fb:"That uses the root index as the power in the reciprocal."},
        {t:"\\(-"+FR(1,r2+"^"+m2)+"\\)",fb:"That makes the value negative. The negative sign belongs to the exponent, not the value."}
      ],
      "Take the root first, then the power, then the reciprocal for the negative exponent: \\["+
      "\\begin{aligned} "+b2+"^{-"+FR(m2,n2)+"} &= "+FR(1,b2+"^{"+FR(m2,n2)+" }")+" \\\\ &= "+FR(1,r2+"^"+m2)+" \\end{aligned} \\]"+
      " The equivalent expression is <b>"+key2+"</b>.",
      {mode:mode,b:b2,m:m2,n:n2,r:r2});
  }
  if(mode===3){
    var nA=pick([2,3]),rA=nA===2?ri(2,10):ri(2,5),mA=ri(1,3),tgA=0;
    while(u2gcd(mA,nA)!==1&&tgA<60){mA=ri(1,3);tgA++;}
    var bA=Math.pow(rA,nA),vA=Math.pow(rA,mA);
    var nB=pick([2,3]),rB=nB===2?ri(2,10):ri(2,5),mB=ri(1,3),tgB=0;
    while(u2gcd(mB,nB)!==1&&tgB<60){mB=ri(1,3);tgB++;}
    var bB=Math.pow(rB,nB),vB=Math.pow(rB,mB),t3=0;
    while(bB===bA&&t3<50){rB=nB===2?ri(2,10):ri(2,5);bB=Math.pow(rB,nB);vB=Math.pow(rB,mB);t3++;}
    var key3="\\("+rA+"^{"+mA+"} + "+rB+"^{"+mB+"}\\)";
    var ds3=pickDs(vA+vB,[
      {t:"\\("+rA+"^{"+nA+"} + "+rB+"^{"+mB+"}\\)",v:Math.pow(rA,nA)+vB,fb:"That uses the first root index as the power. In each term the denominator names the root and the numerator is the power."},
      {t:"\\("+rA+"^{"+mA+"} + "+rB+"^{"+nB+"}\\)",v:vA+Math.pow(rB,nB),fb:"That uses the second root index as the power. In each term the denominator names the root and the numerator is the power."},
      {t:"\\("+rA+" + "+rB+"\\)",v:rA+rB,fb:"That adds the roots without applying the powers."},
      {t:"\\("+rA+"^{"+mA+"} \\times "+rB+"^{"+mB+"}\\)",v:vA*vB,fb:"That multiplies the two terms. The expression adds them."},
      {t:"\\("+bA+"^{"+mA+"} + "+rB+"^{"+mB+"}\\)",v:Math.pow(bA,mA)+vB,fb:"That applies the first numerator as a power of the original base, skipping the first root."},
      {t:"\\("+rA+"^{"+mA+"} + "+bB+"^{"+mB+"}\\)",v:vA+Math.pow(bB,mB),fb:"That applies the second numerator as a power of the original base, skipping the second root."}
    ]);
    return mcq("Which expression is equivalent to \\("+bA+"^{"+FR(mA,nA)+"} + "+bB+"^{"+FR(mB,nB)+"}\\)?",
      {t:key3,fb:"Correct. Each power is rewritten root first, then the power, and the results are added."},
      ds3,
      "Rewrite each power separately, root first and then the power: \\["+
      "\\begin{aligned} "+bA+"^{"+FR(mA,nA)+"} &= "+rA+"^{"+mA+"} \\\\ "+bB+"^{"+FR(mB,nB)+"} &= "+rB+"^{"+mB+"} \\end{aligned} \\]"+
      " So the equivalent expression is <b>"+key3+"</b>.",
      {mode:mode,bA:bA,mA:mA,nA:nA,bB:bB,mB:mB,nB:nB});
  }
  var a4=ri(2,6),p4=ri(1,3),q4=p4+ri(1,4);
  var key4="\\("+a4+"^{"+(q4-p4)+"}\\)";
  return mcq("Which single power is equivalent to \\("+a4+"^{-"+p4+"} \\times "+a4+"^{"+q4+"}\\)?",
    {t:key4,fb:"Correct. The product law adds the exponents, and the negative exponent subtracts."},
    [
      {t:"\\("+a4+"^{"+(q4+p4)+"}\\)",fb:"That adds the magnitudes of the exponents. The negative exponent subtracts."},
      {t:"\\("+a4+"^{"+(p4-q4)+"}\\)",fb:"That subtracts in the wrong order. The exponents combine as the second exponent plus the negative first one."},
      {t:"\\("+a4+"^{-"+(p4*q4)+"}\\)",fb:"That multiplies the exponents. The product law adds exponents."}
    ],
    "The bases are the same, so add the exponents (the negative exponent subtracts): \\["+
    "\\begin{aligned} "+a4+"^{-"+p4+"} \\times "+a4+"^{"+q4+"} &= "+a4+"^{"+(q4-p4)+"} \\end{aligned} \\]"+
    " The single power is <b>"+key4+"</b>.",
    {mode:mode,a:a4,p:p4,q:q4});
});
// LEVELBASIS: u8-pk-product-law=one cued step
E("u8-pk-product-law",8,["1.1"], 1, "gen", function () {
  var a = ri(2, 9), m = ri(2, 6), n = ri(1, 6);
  if (m === 2 && n === 2) n = 3;
  var ds = u3PowDist(a, m + n, [
    { v: m * n, fb: "That multiplies the exponents. The product law adds them." },
    { v: m + n + 1, fb: "That adds one extra. Add the two exponents only." },
    { v: m + n - 1, fb: "That is one too small. Add the two exponents." },
    { v: Math.abs(m - n), fb: "That subtracts the exponents. The product law adds them." },
    { v: m * n + 1, fb: "That multiplies and adds one. Add the exponents instead." }
  ]);
  return mcq("Write \\(" + a + "^{" + m + "}\\times " + a + "^{" + n + "}\\) as a single power.",
    { t: "\\(" + a + "^{" + (m + n) + "}\\)", fb: "Correct. Same base, so the exponents add." }, ds,
    "The bases match, so add the exponents: \\[ \\begin{aligned} " + a + "^{" + m + "}\\times " + a + "^{" + n + "} &= " + a + "^{" + m + "+" + n + "} \\\\ &= " + a + "^{" + (m + n) + "} \\end{aligned} \\] So the single power is <b>\\(" + a + "^{" + (m + n) + "}\\)</b>.",
    { mode: "product-law", a: a, m: m, n: n });
}, ["Check whether the bases match. Matching bases use the product law.", "Add the two exponents and keep the same base."]);
// LEVELBASIS: u8-pk-sqrt-eval=one cued step
E("u8-pk-sqrt-eval",8,["1.1"],1,"gen",function(){
  var a=ri(3,15);
  if(ri(0,1)===0){
    return mcq("What is \\(\\sqrt{(-"+a+")^2}\\)?",
      "\\("+a+"\\)",
      ["\\("+(-a)+"\\)","\\("+(a*a)+"\\)","\\("+(-(a*a))+"\\)"],
      "Squaring \\(-"+a+"\\) gives \\((-"+a+")^2 = "+(a*a)+"\\), and the square root then returns the size of the number: \\(\\sqrt{"+(a*a)+"} = "+a+"\\). The answer is <b>\\("+a+"\\)</b>.",
      {mode:"root-of-square",a:a,ans:a});
  }
  return mcq("What is \\((-"+a+")^2\\)?",
    "\\("+(a*a)+"\\)",
    ["\\("+(-(a*a))+"\\)","\\("+a+"\\)","\\("+(2*a)+"\\)"],
    "A negative number squared gives a positive result: \\((-"+a+")^2 = (-"+a+") \\times (-"+a+") = "+(a*a)+"\\). The answer is <b>\\("+(a*a)+"\\)</b>.",
    {mode:"square-of-negative",a:a,ans:a*a});
}, ["Work out the square first, then the root.", "Squaring a negative number gives a positive result."]);
// LEVELBASIS: u9-pk-binom-expand=taught procedure, multi-step
E("u9-pk-binom-expand",9,["3.14"], 2, "gen", function () {
  var A = [ri(1, 3), u3Nz(-5, 5)];
  var B = [ri(1, 3), u3Nz(-5, 5), u3Nz(-6, 6)];
  var prod = u3Conv(A, B), keyRaw = u3PC(prod, "x");
  var partials = u3Mul(u3TermsOf(A, "x"), u3TermsOf(B, "x"));
  var prompt = "Expand and simplify \\(" + u3Par(A, "x") + u3Par(B, "x") + "\\).";
  var sol = "Multiply each term of the binomial by each of the three terms of the trinomial, giving six partial products, then combine like terms." +
    u3Alg([u3Par(A, "x") + u3Par(B, "x") + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3DistrCoeffs(prod, "x", 3), sol,
    { t: "expand", P: u3TermsOf(A, "x"), Q: u3TermsOf(B, "x") });
});
// LEVELBASIS: u9-pk-monomial-expand=direct recall
E("u9-pk-monomial-expand",9,["3.14"], 1, "gen", function () {
  var mode = ri(0, 2), P, Q, pdesc;
  if (mode === 0) {
    var a = u3Nz(-6, 6); if (Math.abs(a) < 2) a = a < 0 ? -3 : 3;
    var k = ri(1, 2), p = ri(1, 4), q = u3Nz(-7, 7);
    P = [[a, k, 0]]; Q = [[p, 1, 0], [q, 0, 0]];
    pdesc = u3Str(P) + u3Par([p, q], "x");
  } else if (mode === 1) {
    var a2 = u3Nz(-5, 5); if (Math.abs(a2) < 2) a2 = a2 < 0 ? -2 : 2;
    var p2 = ri(1, 3), q2 = u3Nz(-6, 6), r2 = u3Nz(-8, 8);
    P = [[a2, 1, 0]]; Q = [[p2, 2, 0], [q2, 1, 0], [r2, 0, 0]];
    pdesc = u3Str(P) + u3Par([p2, q2, r2], "x");
  } else {
    var a3 = u3Nz(-5, 5); if (Math.abs(a3) < 2) a3 = a3 < 0 ? -4 : 4;
    var p3 = ri(1, 3), q3 = u3Nz(-4, 4);
    P = [[a3, 1, 1]]; Q = [[p3, 1, 0], [q3, 0, 1]];
    pdesc = u3Str(P) + "(" + u3Str(Q) + ")";
  }
  var partials = u3Mul(P, Q), keyRaw = u3Str(partials);
  var seen = {}, distr = [];
  shuffle(u3PerturbTerms(partials)).forEach(function (s) {
    if (s !== keyRaw && !seen[s]) { seen[s] = 1; distr.push(u3M(s)); }
  });
  var prompt = "Expand and simplify \\(" + pdesc + "\\).";
  var sol = "Multiply the monomial by every term inside the brackets." +
    u3Alg([pdesc + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), distr.slice(0, 3), sol, { t: "expand", P: P, Q: Q });
});
// LEVELBASIS: u9-pk-binomial-expand=taught procedure, multi-step
E("u9-pk-binomial-expand",9,["3.14"], 2, "gen", function () {
  var v = pick(["x", "x", "y"]);
  var A = [ri(1, 3), u3Nz(-6, 6)], B = [ri(1, 3), u3Nz(-6, 6)];
  var prod = u3Conv(A, B), keyRaw = u3PC(prod, v);
  var partials = u3Mul(u3TermsOf(A, v), u3TermsOf(B, v));
  var prompt = "Expand and simplify \\(" + u3Par(A, v) + u3Par(B, v) + "\\).";
  var sol = "Multiply each term of the first binomial by each term of the second binomial, then combine like terms." +
    u3Alg([u3Par(A, v) + u3Par(B, v) + " &= " + u3StrSeq(partials), "&= " + keyRaw]) +
    "The expanded form is <b>" + u3M(keyRaw) + "</b>.";
  return mcq(prompt, u3M(keyRaw), u3DistrCoeffs(prod, v, 3), sol,
    { t: "expand", P: u3TermsOf(A, v), Q: u3TermsOf(B, v) });
});
// LEVEL AUDIT 2026-11-25: retagged 2 to 1 (dealt item is one counting principle product, at par with u9-fcp-apply). See Level-Audit-Math-3200-2026-11-25.md.
// LEVELBASIS: u9-bridge-codes=one cued step
E("u9-bridge-codes", 9, ["9.1"], 1, "gen", function(){
  var A=ri(3,6), B=ri(4,9), C=ri(3,6), AB=A*B, N=AB*C;
  return numq("A code has three positions. The first position can be any of "+A+" letters, the second position can be any of "+B+" digits, and the third position can be any of "+A+" letters. How many different codes are there?",
    N, 0,
    "Work through the positions in order. For each of the "+A+" choices for the first letter, there are "+B+" choices for the digit, so the first two positions can be filled in "+A+" × "+B+" = "+AB+" ways. For each of those "+AB+" starts, there are "+C+" choices for the last letter, giving "+AB+" × "+C+" = <b>"+N+"</b> codes in all.",
    {A:A,B:B,C:C});
}, ["Take one position at a time: how many choices are there for the first position, then for the second?", "Each choice for one position can be paired with every choice for the next position."]);
// LEVEL AUDIT 2026-11-25: retagged 2 to 1 (dealt item is a direct factorial count, at par with u9-perm-basic). See Level-Audit-Math-3200-2026-11-25.md.
// LEVELBASIS: u9-bridge-lineup=one cued step
E("u9-bridge-lineup", 9, ["9.1"], 1, "gen", function(){
  var n=ri(3,5), facts=[], p=1;
  for(var k=n;k>=1;k--){ facts.push(k); p*=k; }
  return numq(n+" different books are placed in a row on a shelf. How many different orders can the books be in?",
    p, 0,
    "Fill the spots one at a time. There are "+n+" choices for the first spot. Once one book is placed, "+(n-1)+" books remain for the second spot, and the choices keep dropping by one as the row fills. Writing the counts in order gives "+facts.join(" × ")+" = <b>"+p+"</b> different orders.",
    {n:n});
}, ["How many choices are there for the first spot? After one book is placed, how many remain for the second?", "Keep going spot by spot until the row is full, then combine the counts."]);
// LEVEL AUDIT 2026-11-25: retagged 2 to 1 (dealt item is a two-stage tree count, at par with u9-counting-organizers). See Level-Audit-Math-3200-2026-11-25.md.
// LEVELBASIS: u9-bridge-tree=one cued step
E("u9-bridge-tree", 9, ["9.1"], 1, "gen", function(){
  var s=ri(3,5), N=s*2;
  var d3=(s*s===s*3)?(2*s+2):(s*s);
  var key={t:String(N), fb:"Yes. The tree has "+s+" branches for the spinner, and each one splits into 2 for the coin, giving "+s+" × 2 = "+N+" combined outcomes."};
  var ds=[{t:String(s+2), fb:"That adds the two counts. In a tree diagram, each spinner outcome is paired with both coin outcomes, so the counts combine by multiplying, not adding."},
          {t:String(s*3), fb:"That uses 3 coin outcomes, but a coin has only 2 outcomes: heads and tails."},
          {t:String(d3), fb:"That uses the spinner's count again for the second stage, but the second stage is the coin, which has only 2 outcomes."}];
  return mcq("A spinner has "+s+" equal sections. A tree diagram is drawn to list every combined outcome of spinning the spinner once and tossing a coin. How many combined outcomes does the tree have?",
    key, ds,
    "The tree begins with "+s+" branches, one for each section of the spinner. From the end of each spinner branch, the coin adds 2 branches, heads and tails, so each spinner outcome leads to 2 combined outcomes. In all there are "+s+" × 2 = <b>"+N+"</b> combined outcomes.",
    {s:s});
}, ["How many branches does the tree start with, one for each spinner section?", "From each spinner branch, how many coin branches grow?"]);
// LEVEL AUDIT 2026-11-25: retagged 2 to 1 (dealt item is a direct permutation count, at par with u9-perm-basic). See Level-Audit-Math-3200-2026-11-25.md.
// LEVELBASIS: u9-bridge-places=one cued step
E("u9-bridge-places", 9, ["9.1"], 1, "gen", function(){
  var r=ri(5,8), N=r*(r-1)*(r-2);
  return numq("A race has "+r+" runners. In how many different ways can first place, second place and third place be filled?",
    N, 0,
    "Fill the places in order. There are "+r+" choices for first place. Once the winner is set, "+(r-1)+" runners remain for second place, and then "+(r-2)+" runners remain for third place. Writing the counts in order gives "+r+" × "+(r-1)+" × "+(r-2)+" = <b>"+N+"</b> different ways.",
    {r:r});
}, ["How many choices are there for first place? Once the winner is set, how many runners are left for second?", "A runner who has placed cannot place again, so the count drops by one at each step."]);

var PK3200_FOR_C1=["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8"];
var PK3200_FOR_C2=["3.1","3.2","3.3","3.4","3.5","3.6","3.7","3.8","3.9","3.10","3.11","3.12","3.13"];
var PK3200_FOR_C3=["3.14","3.15","3.16","3.17","3.18","3.19"];
var PK3200_FOR_C4=["4.1","4.2","4.3","4.4","4.5","4.6","4.7","4.8","4.9","4.10","4.11","4.12","4.13","4.14","4.15","4.16","4.17","4.18","4.19","4.20","4.21","4.22","4.23","4.24","4.40","4.41","4.42","4.43","4.44","4.45","4.46","4.47"];
var PK3200_FOR_C5=["4.25","4.26","4.27","4.28","4.29","4.30","4.31","4.32","4.33","4.34","4.35","4.36","4.37","4.38","4.39","4.48","4.49"];
var PK3200_FOR_C6=["7.1","7.2","7.3","7.4","7.5","7.6","7.7","7.8","7.9","7.10","7.11","7.12","7.13","7.14","7.15","7.16","7.17","7.18","7.19"];
var PK3200_FOR_C7=["7.20","7.21","7.22","7.23","7.24","7.25","7.26","7.27","7.28","7.29","7.30","7.31","7.32","7.33","7.34","7.35","7.36","7.37","7.38","7.39","7.40","7.41","7.42","7.43","7.44","7.45","7.46"];
var PK3200_FOR_C8=["9.1","9.2","9.3","9.4","9.5","9.6","9.7","9.8","9.9","9.10","9.11","9.12","9.13","9.14","9.15"];
var PKT3200={
  "u1-pk-factor-common":{src:"Math 2200 indicator 3.14",group:"factoring",for:PK3200_FOR_C2},
  "u1-pk-factor-trinomial":{src:"Math 2200 indicator 3.15",group:"factoring",for:PK3200_FOR_C2},
  "u1-pk-factor-nonmonic":{src:"Math 2200 indicator 3.15",group:"factoring",for:PK3200_FOR_C2},
  "u1-pk-factor-test":{src:"Math 2200 indicator 3.16",group:"factoring",for:PK3200_FOR_C2},
  "u1-pk-solve-strategies":{src:"Math 2200 indicator 4.10",group:"solve-quadratic",for:PK3200_FOR_C2},
  "u1-pk-discriminant-k":{src:"Math 2200 indicator 4.14",group:"solve-quadratic",for:PK3200_FOR_C2},
  "u2-pk-vertex-read":{src:"Math 2200 indicator 4.38",group:"transformations",for:PK3200_FOR_C4},
  "u2-pk-vertex-standard":{src:"Math 2200 indicator 4.32",group:"transformations",for:PK3200_FOR_C4},
  "u2-pk-complete-square":{src:"Math 2200 indicators 4.43 and 4.45",group:"transformations",for:PK3200_FOR_C4},
  "u2-pk-npv-basic":{src:"Math 2200 indicators 3.1 and 3.2",group:"undefined-values",for:PK3200_FOR_C4},
  "u2-pk-npv-quadratic":{src:"Math 2200 indicator 3.2",group:"undefined-values",for:PK3200_FOR_C4},
  "u3-pk-defined-values":{src:"Math 2200 indicator 1.12",group:"definedness",for:PK3200_FOR_C5},
  "u3-pk-solve-radical":{src:"Math 2200 indicators 1.16 and 1.17",group:"radical-equations",for:PK3200_FOR_C4},
  "u3-pk-verify-roots":{src:"Math 2200 indicator 1.18",group:"radical-equations",for:PK3200_FOR_C4},
  "u3-pk-extraneous-why":{src:"Math 2200 indicator 1.19",group:"radical-equations",for:PK3200_FOR_C4},
  "u3-pk-which-is-solution":{src:"Math 2200 indicator 1.18",group:"verify-solution",for:PK3200_FOR_C4},
  "u4-pk-read-sketch":{src:"Math 2200 indicator 7.7",group:"trig-ratios",for:PK3200_FOR_C6},
  "u4-pk-same-reference":{src:"Math 2200 indicators 7.10 and 7.11",group:"trig-ratios",for:PK3200_FOR_C6},
  "u4-pk-point-distance":{src:"Math 2200 indicator 7.14",group:"trig-ratios",for:PK3200_FOR_C6},
  "u4-pk-point-ratios":{src:"Math 2200 indicator 7.15",group:"trig-ratios",for:PK3200_FOR_C6},
  "u4-pk-exact-values":{src:"Math 2200 indicator 7.20",group:"trig-ratios",for:PK3200_FOR_C6},
  "u4-pk-solve-equation":{src:"Math 2200 indicator 7.19",group:"trig-ratios",for:PK3200_FOR_C6},
  "u6-pk-sign-statements":{src:"Math 2200 indicator 7.16",group:"trig-ratios",for:PK3200_FOR_C7},
  "u7-pk-laws-integral":{src:"Math 1201 indicator 1.6",group:"exponent-laws",for:PK3200_FOR_C5},
  "u7-pk-laws-rational":{src:"Math 1201 indicator 1.6",group:"exponent-laws",for:PK3200_FOR_C5},
  "u7-pk-negative-exp":{src:"Math 1201 indicator 1.5",group:"exponent-laws",for:PK3200_FOR_C5},
  "u7-pk-recip-features":{src:"Math 2200 indicators 4.33 and 4.34",group:"domain-range",for:PK3200_FOR_C5},
  "u7-pk-reciprocal-values":{src:"Math 2200 indicator 4.33",group:"reciprocal-values",for:PK3200_FOR_C5},
  "u8-pk-rational-exp":{src:"Math 1201 indicator 1.3",group:"exponent-laws",for:PK3200_FOR_C1},
  "u8-pk-rational-pattern":{src:"Math 1201 indicator 1.2",group:"exponent-laws",for:PK3200_FOR_C1},
  "u8-pk-evaluate-exp":{src:"Math 1201 indicators 1.6 and 1.3",group:"exponent-laws",for:PK3200_FOR_C1},
  "u8-pk-product-law":{src:"Math 1201 indicator 1.6",group:"exponent-laws",for:PK3200_FOR_C1},
  "u8-pk-sqrt-eval":{src:"Math 2200 indicator 4.10",group:"powers",for:PK3200_FOR_C1},
  "u9-pk-binom-expand":{src:"Math 2200 indicator 4.43",group:"polynomial-multiply",for:PK3200_FOR_C3},
  "u9-pk-monomial-expand":{src:"Math 2200 indicator 3.14",group:"polynomial-multiply",for:PK3200_FOR_C3},
  "u9-pk-binomial-expand":{src:"Math 1201 indicator 3.4",group:"polynomial-multiply",for:PK3200_FOR_C3},
  "u9-bridge-codes":{src:"Grade 7 and 8 probability: systematic listing and tree diagrams (authored bridge item, rollout plan Section 7; no banked source exists)",group:"counting-bridge",for:PK3200_FOR_C8,bridge:true},
  "u9-bridge-lineup":{src:"Grade 7 and 8 probability: systematic listing and tree diagrams (authored bridge item, rollout plan Section 7; no banked source exists)",group:"counting-bridge",for:PK3200_FOR_C8,bridge:true},
  "u9-bridge-tree":{src:"Grade 7 and 8 probability: systematic listing and tree diagrams (authored bridge item, rollout plan Section 7; no banked source exists)",group:"counting-bridge",for:PK3200_FOR_C8,bridge:true},
  "u9-bridge-places":{src:"Grade 7 and 8 probability: systematic listing and tree diagrams (authored bridge item, rollout plan Section 7; no banked source exists)",group:"counting-bridge",for:PK3200_FOR_C8,bridge:true}
};
BANK.forEach(function(e){var t=PKT3200[e.id];if(t){e.pkFlag=true;e.pkSrc=t.src;e.pkFor=t.for.slice();e.pkGroup=t.group;if(t.bridge)e.pkBridge=true;}});
