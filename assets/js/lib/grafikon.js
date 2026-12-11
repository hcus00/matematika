/* ==========================================================================
   K.Graph – egyszerű SVG-ábrák: parabola a zérushelyekkel, kis vázlat-parabolák.
   Épít rá: K.Expr (assets/js/lib/kifejezes.js).
   ========================================================================== */
(function () {
'use strict';
const {parse,R,P,num}=K.Expr;
function graph(c){ /* az ax²+bx+c parabola a zérushelyekkel */
 const [a,b,cc]=c,f=x=>a*x*x+b*x+cc,xv=-b/(2*a),D=b*b-4*a*cc;
 const w=D>0?Math.max(Math.sqrt(D)/Math.abs(2*a)*1.7,1.5):3;
 const x0=xv-w,x1=xv+w,ys=[f(x0),f(xv),0];let lo=Math.min(...ys),hi=Math.max(...ys);const m_=(hi-lo)*.14;lo-=m_;hi+=m_;
 const X=x=>20+(x-x0)/(x1-x0)*280,Y=y=>150-(y-lo)/(hi-lo)*140;
 let p='';for(let i=0;i<=60;i++){const x=x0+(x1-x0)*i/60;p+=(i?'L':'M')+X(x).toFixed(1)+' '+Y(f(x)).toFixed(1)}
 const r=D<0?[]:[...new Set([(-b-Math.sqrt(D))/(2*a),(-b+Math.sqrt(D))/(2*a)])].sort((u,v)=>u-v);
 const lab=v=>num(Math.round(v*100)/100).replace('.',',');
 return '<figure class="graph"><svg viewBox="0 0 320 170" role="img" aria-label="A parabola és az x tengely"><line x1="8" x2="312" y1="'+Y(0)+'" y2="'+Y(0)+'" class="ax"/>'+
  (x0<0&&x1>0?'<line y1="6" y2="154" x1="'+X(0)+'" x2="'+X(0)+'" class="ax thin"/>':'')+'<path d="'+p+'" class="cv"/>'+
  r.map((v,i)=>'<circle cx="'+X(v)+'" cy="'+Y(0)+'" r="4.5"/><text x="'+(X(v)+(r.length>1?(i?9:-9):0))+'" y="'+(Y(0)+(a>0?-9:18))+'" text-anchor="'+(r.length>1?(i?'start':'end'):'middle')+'">'+lab(v)+'</text>').join('')+
  '</svg><figcaption><span class="m"><i>y</i> = '+R(parse(P(a,b,cc)))+'</span> grafikonja: '+(r.length==2?'ahol metszi az <i>x</i> tengelyt, ott vannak a gyökök.':r.length?'egyetlen pontban érinti az <i>x</i> tengelyt.':'nem éri el az <i>x</i> tengelyt, ezért nincs gyök.')+'</figcaption></figure>'}
function mini(up,y0,label){ /* kis parabola a diszkriminánshoz */
 return '<figure><svg viewBox="0 -10 100 84" role="img" aria-label="'+label+'"><line x1="4" y1="45" x2="96" y2="45" class="ax"/><path d="M18 '+(y0-36)+' Q50 '+(y0+36)+' 82 '+(y0-36)+'" class="cv"/>'+
  (y0>45?'<circle cx="'+(50-32*Math.sqrt((y0-45)/36))+'" cy="45" r="3.5"/><circle cx="'+(50+32*Math.sqrt((y0-45)/36))+'" cy="45" r="3.5"/>':y0==45?'<circle cx="50" cy="45" r="3.5"/>':'')+'</svg><figcaption>'+label+'</figcaption></figure>'}

K.Graph={parabola:graph,mini};
})();
