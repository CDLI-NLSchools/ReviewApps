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
      figure. lewisStructureSVG returns null for any formula with no spec.
   2. The shifted ionic lattice for the one u2-35 variant whose stem
      says a diagram shows a layer pushed sideways: generic positive and
      negative ions only, exactly as that stem describes.
   Layout convention for Lewis structures: the school cross layout
   (terminals left, right, top, bottom; lone pairs in the free slots).
   A Lewis structure shows connectivity and electrons, not geometry. */
/* Stage 3 (Dec 10, 2026): the Lewis catalogue is lewisStructureSVG and the condensed parser is condensedStructureSVG moved to the shell, snippets/figscience.js.txt. */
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

