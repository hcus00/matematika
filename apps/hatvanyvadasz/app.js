/* Hatványvadász – 10. évfolyam: hatványazonosságok és nevezetes azonosságok,
   feleletválasztós feladatokkal. A generátorok {q, a, w, r, s} objektumot adnak:
   kérdés, helyes válasz, rossz válaszok, szabály, megoldási lépések. */
(function () {
'use strict';
const sup=s=>`<sup>${s}</sup>`;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const pw=(b,e)=>(e===1||e==='1')?b:(e===0||e==='0')?'1':b+sup(e);
const lin=(a,b,v='n')=>{let s=a===0?'':a===1?v:a===-1?'-'+v:a+v;if(b!==0||a===0)s+=(b<0||a===0?'':'+')+b;return s};
const mono=(c,t)=>{const body=t.filter(x=>x[1]!==0&&x[1]!=='0').map(([v,e])=>pw(v,e)).join('');if(!body)return''+c;return(c===1?'':c===-1?'-':c)+body};
const poly=ts=>ts.filter(x=>x[0]!==0).map(([c,t],i)=>{const m=mono(Math.abs(c),t);return i===0?(c<0?'-':'')+m:(c<0?' − ':' + ')+m}).join('');
const frac=K.frac;
const par=(s,e)=>`(${s})${sup(e)}`;
const V=['a','b','x','y','z','m','p','t','c','d'];
const two=()=>{const a=pick(V);let b;do b=pick(V);while(b===a);return[a,b]};
const fmt=h=>h.replace(/(<[^>]*>)|-/g,(m,t)=>t||'−');
/* ---- feladatgenerátorok: {q,a,w:[rossz válaszok],r:szabály,s:[lépések]} ---- */
const rMul=`a${sup('m')} · a${sup('n')} = a${sup('m+n')} (az alap marad, a kitevők összeadódnak)`;
const rDiv=`a${sup('m')} : a${sup('n')} = a${sup('m−n')} (a kitevők kivonódnak, a ≠ 0)`;
const rPP=`(a${sup('m')})${sup('n')} = a${sup('m·n')} (a kitevők szorzódnak)`;
const rPR=`(a·b)${sup('n')} = a${sup('n')} · b${sup('n')} (minden tényezőt hatványozunk)`;
const rFR=`(a/b)${sup('n')} = a${sup('n')} / b${sup('n')} (a számlálót és a nevezőt is hatványozzuk, b ≠ 0)`;

function mulE(){const L=pick(V),m=R(2,8),n=R(2,8),a=pw(L,m+n);
 return{q:`${pw(L,m)} · ${pw(L,n)}`,a,w:[pw(L,m*n),pw(L,Math.abs(m-n)),pw(L,m+n+1),pw(L,m+n-1),'2'+a],r:rMul,
 s:[`${pw(L,m)} · ${pw(L,n)} = ${pw(L,m+'+'+n)}`,`${pw(L,m+'+'+n)} = ${a}`]}}
function mulH1(){const[x,y]=two(),c1=R(2,6),c2=R(2,5),m=R(1,5),n=R(2,5),k=R(1,4),j=R(1,4);
 const a=mono(c1*c2,[[x,m+n],[y,k+j]]);
 return{q:`(${mono(c1,[[x,m],[y,k]])}) · (${mono(c2,[[x,n],[y,j]])})`,a,
 w:[mono(c1+c2,[[x,m+n],[y,k+j]]),mono(c1*c2,[[x,m*n],[y,k*j]]),mono(c1*c2,[[x,m+n],[y,k*j]]),mono(c1*c2,[[x,m+n],[y,k]])],r:rMul,
 s:[`Az együtthatókat összeszorozzuk: ${c1} · ${c2} = ${c1*c2}`,`${x} kitevői: ${m} + ${n} = ${m+n}; ${y} kitevői: ${k} + ${j} = ${k+j}`,`Eredmény: ${a}`]}}
function mulH2(){const L=pick(V),v=pick(['n','k']),a1=R(1,6),b1=R(-4,6),a=pw(L,lin(2,a1+b1,v));
 return{q:`${pw(L,lin(1,a1,v))} · ${pw(L,lin(1,b1,v))}`,a,
 w:[pw(L,lin(1,a1+b1,v)),pw(L,lin(2,a1*b1,v)),pw(L,lin(2,a1+b1+1,v)),pw(L,lin(2,a1-b1,v)),pw(L,lin(1,a1*b1,v))],r:rMul,
 s:[`Az alap ugyanaz (${L}), ezért a kitevőket összeadjuk: (${lin(1,a1,v)}) + (${lin(1,b1,v)})`,`${v} + ${v} = 2${v}; ${a1} + (${b1}) = ${a1+b1}`,`Eredmény: ${a}`]}}
function divE(){const L=pick(V),n=R(2,5),m=n+R(1,5),a=pw(L,m-n);
 return{q:`${pw(L,m)} : ${pw(L,n)}`,a,w:[pw(L,m+n),pw(L,m*n),pw(L,m-n+1),pw(L,m-n-1),pw(L,n-m)],r:rDiv,
 s:[`${pw(L,m)} : ${pw(L,n)} = ${pw(L,m+'−'+n)}`,`${pw(L,m+'−'+n)} = ${a}`]}}
function divH1(){const[x,y]=two(),d=R(2,5),qc=R(2,6),n=R(1,3),m=n+R(1,4),j=R(1,3),k=j+R(1,4);
 const a=mono(qc,[[x,m-n],[y,k-j]]);
 return{q:frac(mono(d*qc,[[x,m],[y,k]]),mono(d,[[x,n],[y,j]])),a,
 w:[mono(d*qc-d,[[x,m-n],[y,k-j]]),mono(qc,[[x,m+n],[y,k+j]]),mono(qc,[[x,m-n],[y,k+j]]),mono(qc,[[x,m-n],[y,k]])],r:rDiv,
 s:[`Az együtthatókat osztjuk: ${d*qc} : ${d} = ${qc}`,`${x} kitevői: ${m} − ${n} = ${m-n}; ${y} kitevői: ${k} − ${j} = ${k-j}`,`Eredmény: ${a}`]}}
function divH2(){const L=pick(V),v=pick(['n','k']),d=R(2,5),qc=R(2,5),a1=R(3,9),b1=R(-3,2),a=mono(qc,[[L,a1-b1]]);
 return{q:frac(mono(d*qc,[[L,lin(1,a1,v)]]),mono(d,[[L,lin(1,b1,v)]])),a,
 w:[mono(qc,[[L,a1+b1]]),mono(qc,[[L,lin(2,a1-b1,v)]]),mono(d*qc-d,[[L,a1-b1]]),mono(qc,[[L,b1-a1]])],r:rDiv,
 s:[`Az együtthatók: ${d*qc} : ${d} = ${qc}`,`A kitevők kivonódnak, a második kitevőt zárójelben kell kivonni: (${lin(1,a1,v)}) − (${lin(1,b1,v)}) = ${v} + ${a1} − ${v} ${b1<0?'+ '+(-b1):'− '+b1} = ${a1-b1}`,`Eredmény: ${a}`]}}
function ppE(){const L=pick(V),m=R(2,6),n=R(2,5),a=pw(L,m*n);
 return{q:par(pw(L,m),n),a,w:[pw(L,m+n),pw(L,m*n+m),pw(L,Math.abs(m-n)),pw(L,m*n-1)],r:rPP,
 s:[`${par(pw(L,m),n)} = ${pw(L,m+'·'+n)}`,`${pw(L,m+'·'+n)} = ${a}`]}}
function ppH1(){const L=pick(V),v=pick(['n','k']),a1=R(1,5),b=R(2,4),a=pw(L,lin(b,a1*b,v));
 return{q:par(pw(L,lin(1,a1,v)),b),a,
 w:[pw(L,lin(1,a1*b,v)),pw(L,lin(b,a1+b,v)),pw(L,lin(b,a1,v)),pw(L,lin(1,a1+b,v))],r:rPP,
 s:[`A kitevőket összeszorozzuk: (${lin(1,a1,v)}) · ${b}`,`Minden tagot szorzunk (zárójel felbontása): ${b}${v} + ${a1*b}`,`Eredmény: ${a}`]}}
function ppH2(){const L=pick(V),m=R(2,3),n=R(2,3),p=R(2,3),a=pw(L,m*n*p);
 return{q:par(par(pw(L,m),n),p),a,w:[pw(L,m+n+p),pw(L,m*n+p),pw(L,m+n*p),pw(L,m*n*p+1)],r:rPP,
 s:[`Belülről kifelé haladunk: ${par(pw(L,m),n)} = ${pw(L,m*n)}`,`${par(pw(L,m*n),p)} = ${pw(L,m*n+'·'+p)} = ${a}`]}}
function prE(){const[x,y]=two(),n=R(2,5),a=pw(x,n)+pw(y,n);
 return{q:par(x+y,n),a,w:[x+pw(y,n),pw(x,n)+y,n+x+y,pw(x,n)+'+'+pw(y,n)],r:rPR,
 s:[`Mindkét tényezőt a ${n}. hatványra emeljük: ${par(x+y,n)} = ${pw(x,n)} · ${pw(y,n)}`,`Eredmény: ${a}`]}}
function prH(){const[x,y]=two(),c=pick([-3,-2,2,3,4]),n=pick([2,3]),a1=R(1,3),b1=R(1,3),a=mono(c**n,[[x,a1*n],[y,b1*n]]);
 return{q:par(mono(c,[[x,a1],[y,b1]]),n),a,
 w:[mono(c*n,[[x,a1*n],[y,b1*n]]),mono(c**n,[[x,a1+n],[y,b1+n]]),mono(c**n,[[x,a1*n],[y,b1]]),mono(Math.abs(c**n),[[x,a1*n],[y,b1*n]]),mono(c**n,[[x,a1*n],[y,b1+n]])],r:rPR,
 s:[`Az együtthatót is hatványozzuk: (${c})${sup(n)} = ${c**n}`,`${x}: ${par(pw(x,a1),n)} = ${pw(x,a1*n)}; ${y}: ${par(pw(y,b1),n)} = ${pw(y,b1*n)}`,`Eredmény: ${a}`]}}
function frE(){const[x,y]=two(),n=R(2,5),a=frac(pw(x,n),pw(y,n));
 return{q:par(frac(x,y),n),a,w:[frac(pw(x,n),y),frac(x,pw(y,n)),frac(n+x,n+y),frac(pw(x,2*n),pw(y,2*n))],r:rFR,
 s:[`A számlálót és a nevezőt is a ${n}. hatványra emeljük`,`Eredmény: ${a}`]}}
function frH(){const[x,y]=two(),c=pick([2,3,4,5]),d=pick([2,3,4,5]),n=pick([2,3]),a1=R(1,3),b1=R(1,3);
 const a=frac(mono(c**n,[[x,a1*n]]),mono(d**n,[[y,b1*n]]));
 return{q:par(frac(mono(c,[[x,a1]]),mono(d,[[y,b1]])),n),a,
 w:[frac(mono(c*n,[[x,a1*n]]),mono(d*n,[[y,b1*n]])),frac(mono(c**n,[[x,a1*n]]),mono(d,[[y,b1*n]])),frac(mono(c**n,[[x,a1]]),mono(d**n,[[y,b1]])),frac(mono(c**n,[[x,a1*n]]),mono(d**n,[[y,b1+n]]))],r:rFR,
 s:[`Számláló: ${par(mono(c,[[x,a1]]),n)} = ${mono(c**n,[[x,a1*n]])}`,`Nevező: ${par(mono(d,[[y,b1]]),n)} = ${mono(d**n,[[y,b1*n]])}`,`Eredmény: ${a}`]}}

function nota(hard,kind){
 kind=kind||pick(['p','m','d']);let A,B;
 if(hard){A=[R(2,5),[[pick(['x','a','m']),R(1,2)]]];const w=pick(['y','b','n']);B=[R(2,6),[[w,R(1,2)]]]}
 else{A=[1,[[pick(['x','a','m','y']),1]]];B=[R(2,9),[]]}
 const sq=t=>[t[0]*t[0],t[1].map(([v,e])=>[v,e*2])];
 const A2=sq(A),B2=sq(B),pr=[A[0]*B[0],A[1].concat(B[1])];
 const sA=poly([A]),sB=poly([B]),pa=`(${sA})${sup(2)}`,pb=`(${sB})${sup(2)}`;
 if(kind==='d'){const ans=poly([A2,[-B2[0],B2[1]]]);
  return{q:`(${poly([A,B])}) · (${poly([A,[-B[0],B[1]]])})`,a:ans,
  w:[poly([A2,B2]),poly([A2,[-2*pr[0],pr[1]],B2]),poly([[-A2[0],A2[1]],B2]),poly([A2,[-B[0],B[1]]])],
  r:`(a + b) · (a − b) = a${sup(2)} − b${sup(2)}`,
  s:[`Itt a = ${sA}, b = ${sB}`,`${pa} − ${pb}`,`Eredmény: ${ans}`]}}
 const s=kind==='p'?1:-1,m=[2*s*pr[0],pr[1]],ans=poly([A2,m,B2]);
 const sg=s>0?'+':'−';
 return{q:`(${poly([A,[s*B[0],B[1]]])})${sup(2)}`,a:ans,
 w:[poly([A2,B2]),poly([A2,[-m[0],m[1]],B2]),poly([A2,[s*pr[0],pr[1]],B2]),poly([A2,m,[-B2[0],B2[1]]])],
 r:`(a ${sg} b)${sup(2)} = a${sup(2)} ${sg} 2ab + b${sup(2)}`,
 s:[`Itt a = ${sA}, b = ${sB}`,`${pa} ${sg} 2 · (${sA}) · (${sB}) + ${pb}`,`Eredmény: ${ans}`]}}

const rNG=`a${sup('0')} = 1 (a ≠ 0) és a${sup('−n')} = 1 / a${sup('n')}`;
function ngE(){const[x,y]=two(),m=R(2,7),n=R(2,7),c=R(2,5),k=R(1,3),v=R(0,2);
 if(v===0){const a=pw(x,m-n);return{q:`${pw(x,m)} · ${pw(x,-n)}`,a,w:[pw(x,m+n),pw(x,n-m),pw(x,-(m+n)),pw(x,-m*n)],r:rMul,
  s:[`Azonos alap, a kitevők összeadódnak: ${m} + (−${n}) = ${m-n}`,`Eredmény: ${a}`]}}
 if(v===1){const e=mono(c,[[x,m],[y,k]]);return{q:par(e,0),a:'1',w:['0',''+c,e,pw(x,m)],r:rNG,
  s:[`Minden nullától különböző kifejezés nulladik hatványa 1 (x ≠ 0, y ≠ 0)`,`Eredmény: 1`]}}
 const a=frac('1',pw(x,n));
 return{q:pw(x,-n),a,w:[frac('-1',pw(x,n)),pw(x,n),'-'+pw(x,n),frac('1',n+x)],r:rNG,
  s:[`A negatív kitevő a reciprokot jelenti: ${pw(x,-n)} = 1 / ${pw(x,n)}`,`Eredmény: ${a}`]}}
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

/* ---- kombinált (több azonosságos) feladatok ---- */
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
const kk=t=>t[1].map(([v,e])=>v+e).sort().join('');
const dg=(t,L)=>t[1].filter(([v])=>v===L).reduce((s,[,e])=>s+e,0);
function comb(ts,x,y){const m=new Map();ts.forEach(([c,v])=>{const k=kk([c,v]);m.has(k)?m.get(k)[0]+=c:m.set(k,[c,v])});
 return[...m.values()].filter(t=>t[0]!==0).sort((p,q)=>dg(q,x)-dg(p,x)||dg(p,y)-dg(q,y))}
const pv=ts=>[poly(ts.map((t,i)=>i?t:[t[0]*2,t[1]])),poly(ts.map((t,i)=>i===ts.length-1?[-t[0],t[1]]:t)),poly(ts.map((t,i)=>i?t:[t[0]+1,t[1]])),poly(ts.map(t=>[t[0]+2,t[1]])),poly(ts.map(t=>[-t[0],t[1]]))];
function kN(){const[x,y]=two(),A=[R(1,3),[[x,1]]],B=Math.random()<.5?[R(2,6),[]]:[R(2,5),[[y,1]]];
 const sq=t=>[t[0]*t[0],t[1].map(([v,e])=>[v,e*2])],A2=sq(A),B2=sq(B),pr=[A[0]*B[0],A[1].concat(B[1])],Bm=[-B[0],B[1]];
 const I=shuf([['('+poly([A,B])+')'+sup(2),[A2,[2*pr[0],pr[1]],B2]],['('+poly([A,Bm])+')'+sup(2),[A2,[-2*pr[0],pr[1]],B2]],['('+poly([A,B])+') · ('+poly([A,Bm])+')',[A2,[-B2[0],B2[1]]]]]).slice(0,2),op=pick([1,-1]);
 const [[q1,X1],[q2,X2]]=I,res=comb([...X1,...X2.map(([c,v])=>[op*c,v])],x,y),a=poly(res),sg=op>0?'+':'−';
 const w=[...pv(res)];if(op<0)w.unshift(poly(comb([...X1,[-X2[0][0],X2[0][1]],...X2.slice(1)],x,y)));
 return{q:`${q1} ${sg} ${q2}`,a,w:w.filter(z=>z),r:`(a ± b)${sup(2)} = a${sup(2)} ± 2ab + b${sup(2)}; (a + b)(a − b) = a${sup(2)} − b${sup(2)}`,
 s:[`${q1} = ${poly(X1)}`,`${q2} = ${poly(X2)}`,`Összevonás${op<0?' (a kivonandó minden tagjának előjele megváltozik!)':''}: ${poly(X1)} ${sg} (${poly(X2)})`,`Eredmény: ${a}`]}}

const GEN={pw:{a:[mulE,divE,ppE,prE,frE,ngE],c:[mulH1,mulH2,divH1,divH2,ppH1,ppH2,prH,frH,ngH1,ngH2,ngH3],k:[kP1,kP2,kP3,kP4,kP5,kP6,kP7,kP8]},no:{a:[()=>nota(0)],c:[()=>nota(1)],k:[kN]}};

/* ---------- elmélet ---------- */
const sp=sup,rr=s=>`<div class="rule">${s}</div>`;
const TH={
pw:`<h3>Azonos alapú hatványok szorzása</h3>${rr(rMul)}<p class="m">Példa: x${sp(3)} · x${sp(4)} = x${sp(7)}; 3a${sp(2)} · 4a${sp(5)} = 12a${sp(7)}</p>
<h3>Azonos alapú hatványok osztása</h3>${rr(rDiv)}<p class="m">Példa: x${sp(7)} : x${sp(4)} = x${sp(3)}; 12y${sp(9)} : 4y${sp(2)} = 3y${sp(7)}</p>
<h3>Hatvány hatványozása</h3>${rr(rPP)}<p class="m">Példa: (x${sp(3)})${sp(4)} = x${sp(12)}</p>
<h3>Szorzat hatványozása</h3>${rr(rPR)}<p class="m">Példa: (2xy${sp(2)})${sp(3)} = 8x${sp(3)}y${sp(6)} (az együtthatót is hatványozzuk!)</p>
<h3>Tört hatványozása</h3>${rr(rFR)}<p class="m">Példa: (${frac('2x','3y')})${sp(2)} = ${frac('4x'+sp(2),'9y'+sp(2))}</p>
<h3>Nulladik és negatív kitevő</h3>${rr('a'+sp(0)+' = 1 (a ≠ 0)')}${rr('a'+sp('−n')+' = 1 / a'+sp('n')+' (a ≠ 0)')}
<p>Miért igaz? <span class="m">x${sp(5)} : x${sp(5)} = 1</span>, másrészt a kitevők kivonásával <span class="m">x${sp(0)}</span>. Példa: <span class="m">x${sp('−2')} = 1/x${sp(2)}; (2/3)${sp('−2')} = (3/2)${sp(2)} = 9/4; (5x${sp(2)})${sp(0)} = 1</span>.</p>
<div class="warn"><b>Gyakori hibák:</b><ul class="m"><li>x${sp(3)} · x${sp(4)} ≠ x${sp(12)} – szorzásnál a kitevők összeadódnak.</li><li>(2x)${sp(3)} ≠ 2x${sp(3)} – a 2-t is a harmadikra kell emelni: 8x${sp(3)}.</li><li>(x${sp(2)})${sp(3)} ≠ x${sp(5)} – hatványozásnál a kitevők szorzódnak.</li><li>Kitevők kivonásánál zárójelezz: (n+5) − (n−2) = n+5−n+2 = 7.</li><li>x${sp('−2')} nem negatív szám, hanem 1/x${sp(2)}.</li></ul></div>`,
no:`<h3>Összeg négyzete</h3>${rr('(a + b)'+sp(2)+' = a'+sp(2)+' + 2ab + b'+sp(2))}<p class="m">Példa: (2x + 3)${sp(2)} = 4x${sp(2)} + 12x + 9</p>
<h3>Különbség négyzete</h3>${rr('(a − b)'+sp(2)+' = a'+sp(2)+' − 2ab + b'+sp(2))}<p class="m">Példa: (3a − 2b)${sp(2)} = 9a${sp(2)} − 12ab + 4b${sp(2)}</p>
<h3>Összeg és különbség szorzata</h3>${rr('(a + b) · (a − b) = a'+sp(2)+' − b'+sp(2))}<p class="m">Példa: (5x + 4)(5x − 4) = 25x${sp(2)} − 16</p>
<h3>Visszafelé is használható</h3><p><span class="m">x${sp(2)} − 49 = (x + 7)(x − 7)</span>. Fejszámolásnál is hasznos: <span class="m">51${sp(2)} = (50 + 1)${sp(2)} = 2601; 49 · 51 = (50 − 1)(50 + 1) = 2499</span>.</p>
<div class="warn"><b>Gyakori hibák:</b><ul class="m"><li>(a + b)${sp(2)} ≠ a${sp(2)} + b${sp(2)} – a középső tag, a 2ab nem maradhat el.</li><li>A középső tag 2ab, nem csak ab.</li><li>(a − b)${sp(2)} végén +b${sp(2)} áll, nem −b${sp(2)}.</li><li>(a + b)(a − b)-nél nincs középső tag, és a végeredmény különbség.</li><li>Ha a tagok együtthatósak, azt is négyzetre kell emelni: (3x)${sp(2)} = 9x${sp(2)}.</li></ul></div>`,
mix:`<p>Összetett feladatnál ezen a sorrenden menj végig:</p><ol><li><b>Zárójelből kifelé haladj:</b> először a hatványozások, utána a szorzás/osztás.</li><li><b>Hatványt hatványozol?</b> → kitevők szorzása. <b>Szorzatot vagy törtet?</b> → minden tényezőt (számlálót és nevezőt is) hatványozz, az együtthatót is.</li><li><b>Azonos alapú hatványokat szorzol/osztasz?</b> → kitevők összeadása/kivonása. Kivonásnál a kivonandó kitevőt zárójelezd!</li><li><b>Kéttagú négyzete?</b> → (a ± b)² = a² ± 2ab + b². <b>Összeg szorozva különbséggel?</b> → a² − b². Kivonásnál a zárójel minden tagjának előjele megváltozik.</li></ol>`};

/* ---------- feladat egységes formában ---------- */
const LV=['a','c','k'];
function make(blk,level){
 let c,n=0,ca,wr;
 do{c=pick(GEN[blk][LV[level-1]])();ca=fmt(c.a);wr=[...new Set(shuf(c.w).map(fmt))].filter(x=>x&&x!==ca)}while(wr.length<3&&++n<80);
 return{type:'choice',key:fmt(c.q),cap:blk==='no'?'Bontsd fel a zárójeleket, vond össze! Válaszd ki a helyes eredményt.':'Írd a legegyszerűbb alakra! Válaszd ki a helyes eredményt.',
  q:fmt(c.q),options:K.choices(ca,wr),answer:ca,hint:fmt(c.r),rule:fmt(c.r),steps:c.s.map(fmt)};
}
K.app({
 id:'hatvanyvadasz',title:'Hatványvadász',grade:10,icon:'🎯',subtitle:'azonosságok gyakorlása',
 intro:'Gyakorold a hatványazonosságokat és a nevezetes azonosságokat feleletválasztós feladatokkal! Könnyű: egy azonosság; közepes: összetett alakok; nehéz: több azonosság kombinálva.',
 legacy:{key:'hv4',xp:o=>o.xp},
 ranks:['Kezdő hatványozó','Kitevő-kezdő','Azonosság-tanonc','Zárójelbontó','Hatvány-harcos','Hatványvadász-legenda'],
 groups:[{name:'Témák',topics:['pw','no']},{name:'Dolgozat előtt',topics:['mix']}],
 topics:[
  {id:'pw',icon:'🧮',name:'Hatványazonosságok',example:'<span class="m">(2x<sup>3</sup>)<sup>2</sup> · x<sup>−4</sup></span>',gen:l=>make('pw',l),theory:TH.pw,
   hint:'Szorzásnál a kitevők összeadódnak, osztásnál kivonódnak, hatványozásnál szorzódnak.'},
  {id:'no',icon:'✨',name:'Nevezetes azonosságok',example:'<span class="m">(3a − 2b)<sup>2</sup></span>',gen:l=>make('no',l),theory:TH.no,
   hint:'(a ± b)² = a² ± 2ab + b²; (a + b)(a − b) = a² − b².'},
  {id:'mix',icon:'🎲',name:'Vegyes feladatok',mix:true,theory:TH.mix}],
 badges:[{id:'kpw',icon:'🧩',name:'Kombinátor',desc:'Szerezd meg a hatványazonosságok nehéz szintjének csillagát.',val:S=>S.stars('pw')>=3?1:0,goal:1},
  {id:'kno',icon:'🔗',name:'Négyzet-király',desc:'Szerezd meg a nevezetes azonosságok 3 csillagát.',val:S=>S.stars('no'),goal:3}]
});
})();
