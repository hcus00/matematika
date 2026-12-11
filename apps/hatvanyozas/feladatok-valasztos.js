/* Hatványozás – feleletválasztós feladatok együtthatós és betűs kitevős hatványkifejezésekkel
   (a korábbi Hatványvadász app anyaga). Kimenet: K.mod.choiceGen = {egy, bk}
   Egy generátor eredménye: {q: feladat, a: helyes válasz, w: [rossz válaszok], r: szabály, s: [lépések]} */
(function () {
'use strict';
const R=K.ri,pick=K.pick;
const sup=s=>`<sup>${s}</sup>`;
const pw=(b,e)=>(e===1||e==='1')?b:(e===0||e==='0')?'1':b+sup(e);
const lin=(a,b,v='n')=>{let s=a===0?'':a===1?v:a===-1?'-'+v:a+v;if(b!==0||a===0)s+=(b<0||a===0?'':'+')+b;return s};
const mono=(c,t)=>{const body=t.filter(x=>x[1]!==0&&x[1]!=='0').map(([v,e])=>pw(v,e)).join('');if(!body)return''+c;return(c===1?'':c===-1?'-':c)+body};
const frac=K.frac;
const par=(s,e)=>`(${s})${sup(e)}`;
const V=['a','b','x','y','z','m','p','t','c','d'];
const two=()=>{const a=pick(V);let b;do b=pick(V);while(b===a);return[a,b]};

const rMul=`a${sup('m')} · a${sup('n')} = a${sup('m+n')} (az alap marad, a kitevők összeadódnak)`;
const rDiv=`a${sup('m')} : a${sup('n')} = a${sup('m−n')} (a kitevők kivonódnak, a ≠ 0)`;
const rPP=`(a${sup('m')})${sup('n')} = a${sup('m·n')} (a kitevők szorzódnak)`;
const rPR=`(a·b)${sup('n')} = a${sup('n')} · b${sup('n')} (minden tényezőt hatványozunk)`;
const rFR=`(a/b)${sup('n')} = a${sup('n')} / b${sup('n')} (a számlálót és a nevezőt is hatványozzuk, b ≠ 0)`;
const rNG=`a${sup('0')} = 1 (a ≠ 0) és a${sup('−n')} = 1 / a${sup('n')}`;
function mulH1(){const[x,y]=two(),c1=R(2,6),c2=R(2,5),m=R(1,5),n=R(2,5),k=R(1,4),j=R(1,4);
 const a=mono(c1*c2,[[x,m+n],[y,k+j]]);
 return{q:`(${mono(c1,[[x,m],[y,k]])}) · (${mono(c2,[[x,n],[y,j]])})`,a,
 w:[mono(c1+c2,[[x,m+n],[y,k+j]]),mono(c1*c2,[[x,m*n],[y,k*j]]),mono(c1*c2,[[x,m+n],[y,k*j]]),mono(c1*c2,[[x,m+n],[y,k]])],r:rMul,
 s:[`Az együtthatókat összeszorozzuk: ${c1} · ${c2} = ${c1*c2}`,`${x} kitevői: ${m} + ${n} = ${m+n}; ${y} kitevői: ${k} + ${j} = ${k+j}`,`Eredmény: ${a}`]}}
function mulH2(){const L=pick(V),v=pick(['n','k']),a1=R(1,6),b1=R(-4,6),a=pw(L,lin(2,a1+b1,v));
 return{q:`${pw(L,lin(1,a1,v))} · ${pw(L,lin(1,b1,v))}`,a,
 w:[pw(L,lin(1,a1+b1,v)),pw(L,lin(2,a1*b1,v)),pw(L,lin(2,a1+b1+1,v)),pw(L,lin(2,a1-b1,v)),pw(L,lin(1,a1*b1,v))],r:rMul,
 s:[`Az alap ugyanaz (${L}), ezért a kitevőket összeadjuk: (${lin(1,a1,v)}) + (${lin(1,b1,v)})`,`${v} + ${v} = 2${v}; ${a1} + (${b1}) = ${a1+b1}`,`Eredmény: ${a}`]}}
function divH1(){const[x,y]=two(),d=R(2,5),qc=R(2,6),n=R(1,3),m=n+R(1,4),j=R(1,3),k=j+R(1,4);
 const a=mono(qc,[[x,m-n],[y,k-j]]);
 return{q:frac(mono(d*qc,[[x,m],[y,k]]),mono(d,[[x,n],[y,j]])),a,
 w:[mono(d*qc-d,[[x,m-n],[y,k-j]]),mono(qc,[[x,m+n],[y,k+j]]),mono(qc,[[x,m-n],[y,k+j]]),mono(qc,[[x,m-n],[y,k]])],r:rDiv,
 s:[`Az együtthatókat osztjuk: ${d*qc} : ${d} = ${qc}`,`${x} kitevői: ${m} − ${n} = ${m-n}; ${y} kitevői: ${k} − ${j} = ${k-j}`,`Eredmény: ${a}`]}}
function divH2(){const L=pick(V),v=pick(['n','k']),d=R(2,5),qc=R(2,5),a1=R(3,9),b1=R(-3,2),a=mono(qc,[[L,a1-b1]]);
 return{q:frac(mono(d*qc,[[L,lin(1,a1,v)]]),mono(d,[[L,lin(1,b1,v)]])),a,
 w:[mono(qc,[[L,a1+b1]]),mono(qc,[[L,lin(2,a1-b1,v)]]),mono(d*qc-d,[[L,a1-b1]]),mono(qc,[[L,b1-a1]])],r:rDiv,
 s:[`Az együtthatók: ${d*qc} : ${d} = ${qc}`,`A kitevők kivonódnak, a második kitevőt zárójelben kell kivonni: (${lin(1,a1,v)}) − (${lin(1,b1,v)}) = ${v} + ${a1} − ${v} ${b1<0?'+ '+(-b1):'− '+b1} = ${a1-b1}`,`Eredmény: ${a}`]}}
function ppH1(){const L=pick(V),v=pick(['n','k']),a1=R(1,5),b=R(2,4),a=pw(L,lin(b,a1*b,v));
 return{q:par(pw(L,lin(1,a1,v)),b),a,
 w:[pw(L,lin(1,a1*b,v)),pw(L,lin(b,a1+b,v)),pw(L,lin(b,a1,v)),pw(L,lin(1,a1+b,v))],r:rPP,
 s:[`A kitevőket összeszorozzuk: (${lin(1,a1,v)}) · ${b}`,`Minden tagot szorzunk (zárójel felbontása): ${b}${v} + ${a1*b}`,`Eredmény: ${a}`]}}
function ppH2(){const L=pick(V),m=R(2,3),n=R(2,3),p=R(2,3),a=pw(L,m*n*p);
 return{q:par(par(pw(L,m),n),p),a,w:[pw(L,m+n+p),pw(L,m*n+p),pw(L,m+n*p),pw(L,m*n*p+1)],r:rPP,
 s:[`Belülről kifelé haladunk: ${par(pw(L,m),n)} = ${pw(L,m*n)}`,`${par(pw(L,m*n),p)} = ${pw(L,m*n+'·'+p)} = ${a}`]}}
function prH(){const[x,y]=two(),c=pick([-3,-2,2,3,4]),n=pick([2,3]),a1=R(1,3),b1=R(1,3),a=mono(c**n,[[x,a1*n],[y,b1*n]]);
 return{q:par(mono(c,[[x,a1],[y,b1]]),n),a,
 w:[mono(c*n,[[x,a1*n],[y,b1*n]]),mono(c**n,[[x,a1+n],[y,b1+n]]),mono(c**n,[[x,a1*n],[y,b1]]),mono(Math.abs(c**n),[[x,a1*n],[y,b1*n]]),mono(c**n,[[x,a1*n],[y,b1+n]])],r:rPR,
 s:[`Az együtthatót is hatványozzuk: (${c})${sup(n)} = ${c**n}`,`${x}: ${par(pw(x,a1),n)} = ${pw(x,a1*n)}; ${y}: ${par(pw(y,b1),n)} = ${pw(y,b1*n)}`,`Eredmény: ${a}`]}}
function frH(){const[x,y]=two(),c=pick([2,3,4,5]),d=pick([2,3,4,5]),n=pick([2,3]),a1=R(1,3),b1=R(1,3);
 const a=frac(mono(c**n,[[x,a1*n]]),mono(d**n,[[y,b1*n]]));
 return{q:par(frac(mono(c,[[x,a1]]),mono(d,[[y,b1]])),n),a,
 w:[frac(mono(c*n,[[x,a1*n]]),mono(d*n,[[y,b1*n]])),frac(mono(c**n,[[x,a1*n]]),mono(d,[[y,b1*n]])),frac(mono(c**n,[[x,a1]]),mono(d**n,[[y,b1]])),frac(mono(c**n,[[x,a1*n]]),mono(d**n,[[y,b1+n]]))],r:rFR,
 s:[`Számláló: ${par(mono(c,[[x,a1]]),n)} = ${mono(c**n,[[x,a1*n]])}`,`Nevező: ${par(mono(d,[[y,b1]]),n)} = ${mono(d**n,[[y,b1*n]])}`,`Eredmény: ${a}`]}}
function ngH1(){const[x,y]=two(),d=R(2,5),qc=R(2,6),m=R(1,3),n=m+R(1,4),j=R(1,3),k=j+R(1,4);
 const a=mono(qc,[[x,m-n],[y,k-j]]);
 return{q:frac(mono(d*qc,[[x,m],[y,k]]),mono(d,[[x,n],[y,j]])),a,
 w:[mono(qc,[[x,n-m],[y,k-j]]),mono(qc,[[x,m+n],[y,k-j]]),mono(d*qc-d,[[x,m-n],[y,k-j]]),mono(qc,[[x,m-n],[y,j-k]])],r:rDiv+'; '+rNG,
 s:[`Az együtthatók: ${d*qc} : ${d} = ${qc}`,`${x} kitevői: ${m} − ${n} = ${m-n} (negatív is lehet!); ${y} kitevői: ${k} − ${j} = ${k-j}`,`Eredmény: ${a}`]}}
function ngH2(){const[x,y]=two(),n=R(2,3),a1=R(1,3),b1=R(1,3),a=pw(x,a1*n)+pw(y,-b1*n);
 return{q:par(pw(x,a1)+pw(y,-b1),n),a,w:[pw(x,a1*n)+pw(y,b1*n),pw(x,a1+n)+pw(y,-b1-n),pw(x,a1*n)+pw(y,-b1-n),pw(x,-a1*n)+pw(y,-b1*n)],r:rPR+'; '+rPP,
 s:[`Minden tényezőt hatványozunk, a kitevők szorzódnak`,`${x}: ${a1}·${n} = ${a1*n}; ${y}: (−${b1})·${n} = ${-b1*n}`,`Eredmény: ${a}`]}}
function ngH3(){const L=pick(V),v=pick(['n','k']),a1=R(-4,4),b1=R(-3,5),a=pw(L,a1+b1);
 return{q:`${pw(L,lin(1,a1,v))} · ${pw(L,lin(-1,b1,v))}`,a,w:[pw(L,lin(1,a1+b1,v)),pw(L,lin(2,a1+b1,v)),pw(L,lin(-2,a1+b1,v)),pw(L,a1-b1),pw(L,-(a1+b1)||7)],r:rMul,
 s:[`Az alap azonos, a kitevők összeadódnak: (${lin(1,a1,v)}) + (${lin(-1,b1,v)})`,`A ${v} és a −${v} kiesik: ${a1} + (${b1}) = ${a1+b1}`,`Eredmény: ${a}`+(a1+b1===0?' (nulladik hatvány!)':'')]}}
const ch=(t,i,d)=>t.map(([v,e],j)=>[v,j===i?e+d:e]);
const wm=(c,t)=>[mono(c,ch(t,0,1)),mono(c,ch(t,t.length-1,-1)),mono(c,ch(t,0,-1)),mono(c+1,t),mono(-c,t),mono(c,ch(t,t.length-1,2)),mono(c,ch(t,t.length-1,1))];
const rK=`Haladj zárójelből kifelé: először hatványozunk (a kitevők szorzódnak, szorzatnál/törtnél minden tényezőre), utána azonos alapú hatványokat szorzunk (a kitevők összeadódnak) vagy osztunk (kivonódnak)`;
function kP1(){const[x,y]=two(),c1=pick([2,3]),c2=R(2,4),a=R(1,3),b=R(1,4),k=R(1,3),n=pick([2,3]),c=c1**n*c2,t=[[x,a*n+b],[y,k]];
 return{q:`${par(mono(c1,[[x,a]]),n)} · ${mono(c2,[[x,b],[y,k]])}`,a:mono(c,t),w:[mono(c1*n*c2,t),mono(c,[[x,a+n+b],[y,k]]),...wm(c,t)],r:rK,
 s:[`Először hatványozunk: ${par(mono(c1,[[x,a]]),n)} = ${mono(c1**n,[[x,a*n]])}`,`Majd szorzunk: az együtthatók ${c1**n} · ${c2} = ${c}; ${x} kitevői: ${a*n} + ${b} = ${a*n+b}`,`Eredmény: ${mono(c,t)}`]}}
function kP2(){const[x,y]=two(),c=pick([2,3]),n=pick([2,3]),a=R(1,3),b=R(1,3),p=c**n,d=pick(p===8?[2,4,8]:p===4?[2,4]:p===9?[3,9]:[3,9,27]),m=R(1,a*n),j=R(1,b*n),cc=p/d,t=[[x,a*n-m],[y,b*n-j]];
 return{q:frac(par(mono(c,[[x,a],[y,b]]),n),mono(d,[[x,m],[y,j]])),a:mono(cc,t),w:wm(cc,t),r:rK,
 s:[`A számlálót hatványozzuk: ${par(mono(c,[[x,a],[y,b]]),n)} = ${mono(p,[[x,a*n],[y,b*n]])}`,`Osztunk: ${p} : ${d} = ${cc}; ${x}: ${a*n} − ${m} = ${a*n-m}; ${y}: ${b*n} − ${j} = ${b*n-j}`,`Eredmény: ${mono(cc,t)}`]}}
function kP3(){const[x,y]=two(),n=pick([2,3]),a=R(1,3),b=R(1,3),c=R(1,6),d=R(1,6),t=[[x,a*n-d],[y,c-b*n]];
 return{q:`${par(frac(pw(x,a),pw(y,b)),n)} · ${frac(pw(y,c),pw(x,d))}`,a:mono(1,t),w:[mono(1,[[x,a*n+d],[y,c+b*n]]),...wm(1,t)],r:rK,
 s:[`Hatványozunk: ${par(frac(pw(x,a),pw(y,b)),n)} = ${frac(pw(x,a*n),pw(y,b*n))}`,`Szorzunk, azonos alapokat összevonunk: ${x}: ${a*n} − ${d} = ${a*n-d}; ${y}: ${c} − ${b*n} = ${c-b*n}`,`Eredmény: ${mono(1,t)} (negatív kitevő is lehet)`]}}
function kP4(){const L=pick(V),v=pick(['n','k']),a=R(1,4),b=pick([2,3]),c=R(-3,5),r=a*b+c;
 return{q:`${par(pw(L,lin(1,a,v)),b)} · ${pw(L,lin(-b,c,v))}`,a:pw(L,r),w:[pw(L,lin(1,r,v)),pw(L,lin(b,a+c,v)),pw(L,a+b+c),pw(L,lin(b,r,v)),pw(L,a*b-c),pw(L,r+1)],r:rK,
 s:[`Hatványozunk: ${par(pw(L,lin(1,a,v)),b)} = ${pw(L,lin(b,a*b,v))}`,`Szorzunk, a kitevők összeadódnak: (${lin(b,a*b,v)}) + (${lin(-b,c,v)}) = ${r}`,`Eredmény: ${pw(L,r)}${r===0?' (nulladik hatvány!)':''}`]}}
function kP5(){const[x,y]=two(),c1=pick([2,3]),c2=2,a=R(1,3),b=R(1,3),n=pick([2,3]),m=pick([2,3]),c=c1**n*c2**m,t=[[x,a*n],[y,n+b*m]];
 return{q:`${par(mono(c1,[[x,a],[y,1]]),n)} · ${par(mono(c2,[[y,b]]),m)}`,a:mono(c,t),w:[mono(c1*n*c2*m,t),...wm(c,t)],r:rK,
 s:[`Mindkét tényezőt hatványozzuk: ${mono(c1**n,[[x,a*n],[y,n]])} és ${mono(c2**m,[[y,b*m]])}`,`Szorzunk: ${c1**n} · ${c2**m} = ${c}; ${y} kitevői: ${n} + ${b*m} = ${n+b*m}`,`Eredmény: ${mono(c,t)}`]}}
function kP6(){const[x,y]=two(),a=R(1,3),b=R(1,3),c=R(1,3),d=R(1,3),n=pick([2,3]),m=pick([2,3]),t=[[x,a*n-c*m],[y,b*n-d*m]];
 return{q:frac(par(pw(x,a)+pw(y,b),n),par(pw(x,c)+pw(y,d),m)),a:mono(1,t),w:wm(1,t),r:rK,
 s:[`Számláló: ${mono(1,[[x,a*n],[y,b*n]])}; nevező: ${mono(1,[[x,c*m],[y,d*m]])}`,`Osztunk: ${x}: ${a*n} − ${c*m} = ${a*n-c*m}; ${y}: ${b*n} − ${d*m} = ${b*n-d*m}`,`Eredmény: ${mono(1,t)}`]}}
function kP7(){const L=pick(V),c=R(2,6),a=R(1,3),m=R(2,7),n=R(2,7);
 return{q:`${par(mono(c,[[L,a]]),0)} · ${pw(L,m)} · ${pw(L,-n)}`,a:pw(L,m-n),w:[...wm(1,[[L,m-n]]),pw(L,m+n),mono(c,[[L,m-n]])],r:rK+'; a'+sup(0)+' = 1',
 s:[`A nulladik hatvány: ${par(mono(c,[[L,a]]),0)} = 1`,`A kitevők összeadódnak: ${m} + (−${n}) = ${m-n}`,`Eredmény: ${pw(L,m-n)}`]}}
function kP8(){const[x,y]=two(),a=R(1,3),b=R(1,3),n=R(1,3),c=R(1,6),d=R(1,6),t=[[x,c-a*n],[y,d-b*n]];
 return{q:`${par(pw(x,a)+pw(y,b),-n)} · ${pw(x,c)}${pw(y,d)}`,a:mono(1,t),w:[mono(1,[[x,c+a*n],[y,d+b*n]]),...wm(1,t)],r:rK+'; a'+sup('−n')+' = 1 / a'+sup('n'),
 s:[`Hatványozunk: ${par(pw(x,a)+pw(y,b),-n)} = ${mono(1,[[x,-a*n],[y,-b*n]])}`,`Szorzunk: ${x}: ${c} + (${-a*n}) = ${c-a*n}; ${y}: ${d} + (${-b*n}) = ${d-b*n}`,`Eredmény: ${mono(1,t)}`]}}
/* megjelenítés: betűk dőlten, mínuszjel tipográfiailag; a címkéken belül nem nyúlunk semmihez */
const fm=h=>String(h).replace(/(<[^>]*>)|-|([a-z])/g,(m,t,l)=>t||(l?`<i>${l}</i>`:'−'));
const fmS=h=>String(h).replace(/(<[^>]*>)|-/g,(m,t)=>t||'−');
const LV={
 egy:[[mulH1,divH1],[prH,frH,ngH1,ngH2,kP7],[kP1,kP2,kP3,kP5,kP6,kP8]],
 bk:[[mulH2,ppH1],[divH2,ngH3],[kP4]]};
function build(topic,level){
 return K.retry(()=>{
  const r=pick(LV[topic][level-1])(),a=fm(r.a);
  const w=[...new Set(r.w.map(fm))].filter(x=>x&&x!==a);
  if(w.length<3)return null;
  return{q:fm(r.q),a,w:K.shuffle(w).slice(0,3),r:fmS(r.r),s:r.s.map(fmS)};
 });
}
K.mod.choiceGen=build;
})();
