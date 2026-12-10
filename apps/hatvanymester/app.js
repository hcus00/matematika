/* Hatványmester – 9. évfolyam: a hatványozás azonosságai (egész kitevő)
   A feladatgenerátor kifejezésfát épít (A: alap, P: hatvány, M: szorzat, D: hányados,
   F: tört), amely a megoldás lépéseit is rögzíti. */
(function () {
'use strict';
/* ---------- feladatgenerátor ---------- */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],e=R;
const S=s=>/\d/.test(s)?s:`<i>${s}</i>`;
const FR=K.frac;
const ex=x=>String(x).replace('-','−');
const sc=(m,k)=>{const o={};for(const s in m)o[s]=m[s]*k;return o};
const ad=(a,b,g)=>{const o={...a};for(const s in b)o[s]=(o[s]||0)+g*b[s];return o};
const sh=(a,b)=>Object.keys(a.m).some(s=>s in b.m);
const mh=m=>Object.keys(m).sort((a,b)=>isNaN(a)||isNaN(b)?a.localeCompare(b):a-b).map(k=>S(k)+(m[k]==1?'':`<sup>${m[k]}</sup>`)).join('·').replace(/-/g,'−');
const stp=(f,to,r)=>({f,to,r});
const A=(s,x)=>{const h=S(s)+(x==1?'':`<sup>${ex(x)}</sup>`);return{t:'a',x,h,c:h,m:{[s]:x},r:[],s:[]}};
const P=(n,k)=>{
 const m=sc(n.m,k),at=n.t=='a'&&n.x==1,r=n.t=='m'?'prod':n.t=='f'?'frac':(n.t=='p'||(n.t=='a'&&n.x!=1))?'pp':null;
 const h=(at?n.h:`(${n.h})`)+`<sup>${ex(k)}</sup>`,c=mh(m),s=[...n.s];
 if(r=='frac'){const t=FR(mh(sc(n.a.m,k)),mh(sc(n.b.m,k)));s.push(stp(`(${n.c})<sup>${ex(k)}</sup>`,t,'frac'),stp(t,c,sh(n.a,n.b)?'div':'neg'))}
 else if(r)s.push(stp(`(${n.c})<sup>${ex(k)}</sup>`,c,r));
 return{t:'p',h,c,m,r:[...n.r,...(r?[r]:[])],s};
};
const M=(a,b)=>{
 const m=ad(a.m,b.m,1),ff=a.t=='f'&&b.t=='f',d=ff||sh(a,b),k=ff?'fmul':'mul',s=[...a.s,...b.s],h=a.h+'·'+b.h,c=d?mh(m):`${a.c}·${b.c}`;
 if(d)s.push(stp(`${a.c}·${b.c}`,c,k));
 return{t:'m',h,c,m,r:[...a.r,...b.r,...(d?[k]:[])],s};
};
const D=(a,b)=>{
 const m=ad(a.m,b.m,-1),d=sh(a,b),s=[...a.s,...b.s],h=FR(a.h,b.h),c=d?mh(m):FR(a.c,b.c);
 if(d)s.push(stp(FR(a.c,b.c),c,'div'));
 return{t:'d',h,c,m,r:[...a.r,...b.r,...(d?['div']:[])],s};
};
const DF=(a,b)=>{
 const m=ad(a.m,b.m,-1),c=mh(m),s=[...a.s,...b.s],rc=`${a.c}·${FR(b.b.c,b.a.c)}`;
 s.push(stp(`${a.c} : ${b.c}`,rc,'recip'),stp(rc,c,'fmul'));
 return{t:'d',h:`${a.h} : ${b.h}`,c,m,r:[...a.r,...b.r,'recip','fmul'],s};
};
const F=(a,b)=>({t:'f',h:FR(a.h,b.h),c:FR(a.c,b.c),m:ad(a.m,b.m,-1),r:[...a.r,...b.r],s:[...a.s,...b.s],a,b});
const TPL={
pp:[[x=>P(A(x,e(2,5)),e(2,4))],
 [x=>M(P(A(x,e(2,4)),e(2,3)),A(x,e(2,6))),x=>D(P(A(x,e(2,4)),e(2,4)),A(x,e(2,5))),(x,y)=>M(P(A(x,e(2,4)),e(2,3)),P(A(y,e(2,4)),e(2,3)))],
 [x=>P(P(A(x,e(2,3)),e(2,3)),e(2,3)),x=>D(P(A(x,e(2,5)),e(2,4)),P(A(x,e(2,4)),e(2,3))),(x,y)=>M(P(A(x,e(2,4)),e(2,3)),D(P(A(y,e(2,5)),e(2,3)),A(y,e(2,6)))),x=>D(M(P(A(x,3),2),A(x,e(2,4))),P(A(x,e(2,4)),2))]],
mul:[[x=>M(A(x,e(2,6)),A(x,e(2,6)))],
 [x=>M(M(A(x,e(1,4)),A(x,e(1,4))),A(x,e(1,4))),(x,y)=>M(M(A(x,e(2,4)),A(y,e(2,4))),M(A(x,e(1,3)),A(y,e(1,3)))),(x,y)=>M(M(A(x,e(2,4)),A(y,e(1,3))),A(x,e(2,4)))],
 [x=>D(M(A(x,e(2,5)),A(x,e(2,5))),A(x,e(2,6))),(x,y)=>M(P(A(x,e(2,3)),2),M(A(x,e(2,4)),A(y,e(1,3)))),x=>M(M(A(x,e(2,4)),P(A(x,e(1,3)),2)),D(A(x,e(5,7)),A(x,e(2,3))))]],
div:[[x=>{const m=e(1,4);return D(A(x,m+e(1,4)),A(x,m))}],
 [x=>D(M(A(x,e(2,4)),A(x,e(2,4))),A(x,e(2,4))),(x,y)=>M(D(A(x,e(3,7)),A(x,e(1,3))),D(A(y,e(3,7)),A(y,e(1,3)))),x=>D(A(x,e(5,9)),M(A(x,e(1,3)),A(x,e(1,3))))],
 [x=>D(A(x,e(2,4)),A(x,e(5,8))),(x,y)=>D(M(A(x,e(3,6)),A(y,e(2,4))),M(A(x,e(2,5)),A(y,e(3,6)))),x=>D(P(A(x,e(2,3)),e(2,3)),M(A(x,e(2,3)),A(x,e(3,4))))]],
prod:[[(x,y)=>P(M(A(x,1),A(y,1)),e(2,4))],
 [(x,y)=>P(M(A(x,e(2,3)),A(y,e(2,3))),e(2,3)),(x,y)=>P(M(A(x,1),A(y,e(2,3))),e(2,4)),(x,y)=>M(P(M(A(x,1),A(y,1)),e(2,3)),A(x,e(1,3)))],
 [(x,y)=>D(P(M(A(x,e(2,3)),A(y,e(2,3))),e(2,3)),M(A(x,e(1,3)),A(y,e(1,2)))),(x,y)=>M(P(M(A(x,2),A(y,1)),3),P(M(A(x,1),A(y,3)),2)),(x,y)=>P(M(P(A(x,e(2,3)),2),A(y,e(1,3))),e(2,3))]],
frac:[[(x,y)=>P(F(A(x,1),A(y,1)),e(2,4))],
 [(x,y)=>P(F(A(x,e(2,3)),A(y,e(1,3))),e(2,3)),(x,y)=>P(F(A(x,1),A(y,e(2,3))),e(2,4)),(x,y)=>M(P(F(A(x,1),A(y,1)),e(2,3)),A(y,e(1,4)))],
 [(x,y)=>D(P(F(A(x,e(2,3)),A(y,e(2,3))),e(2,3)),A(x,e(2,4))),(x,y)=>M(P(F(A(x,2),A(y,1)),e(2,3)),P(F(A(y,3),A(x,1)),2)),(x,y)=>P(F(M(A(x,e(1,2)),A(y,e(1,2))),P(A(y,e(1,2)),2)),e(2,3))]]
};
const nE=(a,b)=>-e(a,b);
const fm1=(x,y)=>M(F(M(A(x,e(2,4)),A(x,e(1,3))),P(A(y,e(1,3)),2)),F(P(A(y,e(2,3)),2),A(x,e(1,3))));
const fm2=(x,y)=>M(F(P(M(A(x,e(1,2)),A(y,e(1,2))),2),A(y,e(2,4))),F(A(x,e(2,3)),M(A(x,e(1,2)),P(A(y,e(1,2)),2))));
const fm3=(x,y)=>M(F(M(A(x,nE(1,3)),A(y,e(2,3))),P(A(x,e(1,2)),2)),F(P(A(y,nE(1,2)),2),A(x,e(1,3))));
const fd1=(x,y)=>DF(F(M(A(x,e(2,4)),A(x,e(1,3))),A(y,e(2,3))),F(P(A(x,e(1,3)),2),M(A(y,e(1,2)),A(y,e(1,3)))));
const fd2=(x,y)=>DF(F(P(A(x,e(2,3)),e(2,3)),M(A(y,e(2,3)),A(y,e(1,2)))),F(A(x,e(2,4)),P(A(y,e(2,3)),2)));
const fd3=(x,y)=>DF(F(M(A(x,e(2,4)),P(A(y,e(1,2)),2)),A(x,e(1,3))),F(P(M(A(x,1),A(y,1)),2),A(y,e(2,3))));
TPL.pp[1].push(x=>P(A(x,nE(1,4)),e(2,3)),x=>M(P(A(x,e(2,4)),e(2,3)),A(x,nE(2,6))),(x,y)=>M(P(A(x,e(2,4)),0),A(y,e(2,4))));
TPL.mul[1].push(x=>M(A(x,nE(1,4)),A(x,e(2,6))),x=>M(A(x,nE(2,4)),A(x,nE(1,3))),(x,y)=>M(M(A(x,e(2,4)),A(y,nE(1,3))),A(x,nE(1,3))));
TPL.div[1].push(x=>D(A(x,nE(1,3)),A(x,e(2,4))),x=>D(A(x,e(2,4)),A(x,nE(1,3))),x=>{const n=e(2,5);return D(A(x,n),A(x,n))});
TPL.prod[1].push((x,y)=>P(M(A(x,nE(1,3)),A(y,e(1,3))),e(2,3)),(x,y)=>P(M(A(x,e(1,3)),A(y,e(1,3))),nE(1,2)));
TPL.frac[1].push((x,y)=>P(F(A(x,e(1,3)),A(y,e(1,3))),nE(1,3)),(x,y)=>P(F(A(x,nE(1,3)),A(y,e(1,3))),e(2,3)));
TPL.pp[2].push((x,y)=>M(P(A(x,nE(1,3)),e(2,3)),D(A(y,e(2,4)),P(A(y,nE(1,2)),2))),x=>D(P(A(x,e(2,3)),nE(1,2)),P(A(x,nE(1,3)),e(2,3))));
TPL.mul[2].push((x,y)=>M(M(A(x,nE(2,4)),P(A(y,e(1,3)),-2)),M(A(x,e(3,6)),A(y,e(2,4)))),x=>M(M(A(x,nE(1,3)),A(x,0)),D(A(x,e(2,4)),A(x,nE(1,3)))),fm1);
TPL.div[2].push((x,y)=>D(M(A(x,nE(1,3)),A(y,e(2,4))),M(A(x,nE(2,4)),A(y,nE(1,3)))),x=>D(P(A(x,nE(1,3)),e(2,3)),M(A(x,0),A(x,nE(1,3)))),fd1);
TPL.prod[2].push((x,y)=>D(P(M(A(x,nE(1,3)),A(y,e(2,3))),nE(1,2)),M(A(x,e(1,3)),A(y,nE(1,2)))));
TPL.frac[2].push((x,y)=>M(P(F(A(x,nE(1,3)),A(y,e(1,2))),nE(1,2)),A(x,e(2,4))),fm1,fm2,fm3,fd1,fd2,fd3);
const LT=['a','b','c','x','y','z','m','n','p','q'],NB=[2,2,3,3,5,10];
const gcd=(a,b)=>b?gcd(b,a%b):a;
function two(p){const x=pick(p);let y=pick(p);while(y==x)y=pick(p);return[String(x),String(y)]}
function gen(topic,tier,mode,seen){
 for(let i=0;i<600;i++){
  const tp=topic=='mix'?pick(['pp','mul','div','prod','frac']):topic;
  const [x,y]=two(mode=='num'?NB:LT);
  const n=pick(TPL[tp][tier])(x,y),ks=Object.keys(n.m);
  const z=ks.filter(k=>n.m[k]==0).length;if(seen.has(n.h)||z==ks.length||(z&&tier==0))continue;
  if(!(tier>0||tp=='frac')&&ks.some(k=>n.m[k]<0))continue;
  let N=1,D2=1;
  if(mode=='num'){
   for(const k of ks){const v=n.m[k];if(v>0)N*=k**v;else D2*=k**-v}
   const c=tier>1?[40000,3000]:[5000,500];if(N>c[0]||D2>c[1])continue;
   const g=gcd(N,D2);N/=g;D2/=g;
  }
  return{tp,n,N,D:D2,mode,h:n.h};
 }
}
const RN={pp:['Hatvány hatványozása','(a<sup>n</sup>)<sup>k</sup> = a<sup>n·k</sup>'],mul:['Azonos alapú hatványok szorzása','a<sup>n</sup>·a<sup>m</sup> = a<sup>n+m</sup>'],div:['Azonos alapú hatványok osztása',FR('a<sup>n</sup>','a<sup>m</sup>')+' = a<sup>n−m</sup>'],prod:['Szorzat hatványozása','(a·b)<sup>n</sup> = a<sup>n</sup>·b<sup>n</sup>'],frac:['Tört hatványozása','('+FR('a','b')+')<sup>n</sup> = '+FR('a<sup>n</sup>','b<sup>n</sup>')],fmul:['Törtek szorzása',FR('a','b')+'·'+FR('c','d')+' = '+FR('a·c','b·d')],recip:['Tört osztása',FR('a','b')+' : '+FR('c','d')+' = '+FR('a','b')+'·'+FR('d','c')]};
const rules=q=>[...new Set(q.n.r)].map(r=>`<li><b>${RN[r][0]}:</b> <span class="m">${RN[r][1]}</span></li>`).join('');
const mono=q=>mh(q.n.m);
const valTxt=q=>q.D==1?`${q.N}`:`${q.N}/${q.D}`;
const RG={pp:'Hatvány hatványozása: a kitevőket összeszorozzuk.',mul:'Azonos alapú hatványok szorzása: a kitevőket összeadjuk.',div:'Azonos alapú hatványok osztása: a számláló kitevőjéből kivonjuk a nevező kitevőjét.',prod:'Szorzat hatványozása: minden tényezőt hatványozunk, a kitevők szorzódnak.',frac:'Tört hatványozása: a számlálót és a nevezőt is hatványozzuk.',neg:`Átírás negatív kitevővel: ${FR(1,'a<sup>n</sup>')} = a<sup>−n</sup>, illetve ${FR(1,'a<sup>−n</sup>')} = a<sup>n</sup>.`,coll:'Összegyűjtjük az egyes alapok hatványait.',fmul:'Törtek szorzása: a számlálókat és a nevezőket is összeszorozzuk, majd összevonjuk az azonos alapú hatványokat.',recip:'Tört osztása: az osztó reciprokával szorzunk (az osztó számlálóját és nevezőjét felcseréljük).',val:'Kiszámoljuk az értéket; törtnél a legegyszerűbb alakot adjuk meg.'};
function guide(q){
 const s=[...q.n.s],fin=mh(q.n.m);
 if(q.n.c!==fin&&!(s.length&&s[s.length-1].to===fin))s.push(stp(q.n.c,fin,'coll'));
 if(q.mode=='num')s.push(stp(fin,q.D==1?`${q.N}`:FR(q.N,q.D),'val'));
 return `<div style="margin-top:8px"><b>A megoldás menete:</b> haladj belülről kifelé: előbb a zárójeles hatványozásokat végezd el, utána az azonos alapú szorzásokat és osztásokat.<ol>${s.map(x=>`<li><span class="m">${x.f} = ${x.to}</span><br><small>${RG[x.r]}</small></li>`).join('')}</ol>${Object.values(q.n.m).some(v=>v<=0)?`<small class="m">Emlékeztető: a<sup>0</sup> = 1, és a<sup>−n</sup> = ${FR(1,'a<sup>n</sup>')}.</small>`:''}</div>`;
}
function parseNum(s){s=s.replace(/\s/g,'').replace('−','-').replace(',','.');if(!s)return NaN;if(s.includes('/')){const[a,b]=s.split('/');return +b?+a/+b:NaN}return +s}
const okNum=(q,s)=>Math.abs(parseNum(s)-q.N/q.D)<1e-9*Math.max(1,q.N/q.D);

/* ---------- elmélet ---------- */
const TH=[
 ['pp','Hatvány hatványozása','Hatványt úgy hatványozunk, hogy az alapot megtartjuk, a kitevőket összeszorozzuk.','(2<sup>3</sup>)<sup>2</sup> = 2<sup>3·2</sup> = 2<sup>6</sup> = 64','(<i>a</i><sup>4</sup>)<sup>3</sup> = <i>a</i><sup>12</sup>','A kitevőket nem összeadjuk: (a<sup>4</sup>)<sup>3</sup> ≠ a<sup>7</sup>.'],
 ['mul','Azonos alapú hatványok szorzása','Azonos alapú hatványokat úgy szorzunk, hogy az alapot megtartjuk, a kitevőket összeadjuk.','2<sup>3</sup>·2<sup>4</sup> = 2<sup>3+4</sup> = 2<sup>7</sup> = 128','<i>x</i><sup>5</sup>·<i>x</i><sup>2</sup>·<i>x</i> = <i>x</i><sup>8</sup>','Az alap nem szorzódik: 2<sup>3</sup>·2<sup>4</sup> ≠ 4<sup>7</sup>. Ha nincs kitevő, az 1: x = x<sup>1</sup>.'],
 ['div','Azonos alapú hatványok osztása','Azonos alapú hatványokat úgy osztunk (törtként felírva), hogy az alapot megtartjuk, a számláló kitevőjéből kivonjuk a nevező kitevőjét. (Az alap nem lehet 0.)',FR('3<sup>6</sup>','3<sup>2</sup>')+' = 3<sup>6−2</sup> = 3<sup>4</sup> = 81',FR('<i>y</i><sup>3</sup>','<i>y</i><sup>5</sup>')+' = <i>y</i><sup>3−5</sup> = <i>y</i><sup>−2</sup>','A kivonás sorrendje számít: számláló kitevője − nevező kitevője. Negatív eredmény esetén negatív kitevőt kapsz.'],
 ['prod','Szorzat hatványozása','Szorzatot úgy hatványozunk, hogy minden tényezőt külön hatványozunk.','(2·3)<sup>2</sup> = 2<sup>2</sup>·3<sup>2</sup> = 4·9 = 36','(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup> = <i>a</i><sup>2·3</sup>·<i>b</i><sup>3</sup> = <i>a</i><sup>6</sup><i>b</i><sup>3</sup>','Minden tényezőt hatványozni kell, a már hatványként írt tényezőt is: a<sup>2</sup> kitevője is szorzódik.'],
 ['frac','Tört hatványozása','A törtet úgy hatványozzuk, hogy a számlálót és a nevezőt is hatványozzuk. (A nevező nem lehet 0.)',`(${FR(2,3)})<sup>3</sup> = ${FR('2<sup>3</sup>','3<sup>3</sup>')} = ${FR(8,27)}`,`(${FR('<i>a</i><sup>2</sup>','<i>b</i>')})<sup>3</sup> = ${FR('<i>a</i><sup>6</sup>','<i>b</i><sup>3</sup>')} = <i>a</i><sup>6</sup>·<i>b</i><sup>−3</sup>`,'A nevezőt sem szabad kihagyni: a nevező kitevője a végén negatív kitevőként is felírható.']];
const EXTRA=`<section><h3>Negatív egész kitevő és nulla kitevő</h3>
<span class="m hl"><i>a</i><sup>−n</sup> = ${FR(1,'<i>a</i><sup>n</sup>')}</span> <span class="m hl"><i>a</i><sup>0</sup> = 1</span> <span>(<i>a</i> ≠ 0)</span>
<p>A negatív kitevő nem negatív számot jelent: azt mutatja, hogy a hatvány a tört másik oldalára kerül. Ami a számlálóban negatív kitevős, az a nevezőbe kerül pozitív kitevővel, és fordítva.</p>
<div class="tworow">
<div><b>Számokkal</b><div class="ex-box">2<sup>−3</sup> = ${FR(1,'2<sup>3</sup>')} = ${FR(1,8)}</div><div class="ex-box">(${FR(2,3)})<sup>−2</sup> = (${FR(3,2)})<sup>2</sup> = ${FR(9,4)}</div></div>
<div><b>Betűkkel</b><div class="ex-box"><i>a</i><sup>3</sup>·<i>b</i><sup>−2</sup> = ${FR('<i>a</i><sup>3</sup>','<i>b</i><sup>2</sup>')}</div><div class="ex-box">${FR('<i>a</i><sup>2</sup>·<i>b</i><sup>−3</sup>','<i>c</i><sup>−1</sup>')} = ${FR('<i>a</i><sup>2</sup>·<i>c</i>','<i>b</i><sup>3</sup>')}</div></div></div>
<p><b>Így írd át törtalakra:</b></p>
<ol class="m"><li>Előbb végezd el az azonosságokkal az egyszerűsítést: minden alaphoz egy kitevő tartozzon.<br>${FR('<i>a</i><sup>3</sup><i>b</i><sup>2</sup>','<i>a</i><sup>5</sup><i>b</i><sup>4</sup>')} = <i>a</i><sup>3−5</sup>·<i>b</i><sup>2−4</sup> = <i>a</i><sup>−2</sup>·<i>b</i><sup>−2</sup></li>
<li>A pozitív kitevős tényezők a számlálóba, a negatív kitevősek a nevezőbe kerülnek, a kitevő előjelét elhagyva. Ha a számlálóban nem marad tényező, oda 1 kerül.<br><i>a</i><sup>−2</sup>·<i>b</i><sup>−2</sup> = ${FR(1,'<i>a</i><sup>2</sup><i>b</i><sup>2</sup>')}</li></ol>
<div class="warn"><b>Gyakori hiba:</b> 2<sup>−3</sup> nem −8 és nem −6, hanem ${FR(1,8)}. A negatív kitevő a tört „megfordítását” jelenti, nem az előjelet.</div></section>
<section><h3>Összetett alakok felbontása lépésről lépésre</h3>
<p>Ha egy feladathoz több azonosság is kell, ne egyszerre próbáld megoldani. Bontsd kisebb lépésekre:</p>
<ol><li>Keresd meg a legbelső zárójelet vagy hatványt, és azzal kezdj.</li><li>Egy lépésben mindig egyetlen azonosságot alkalmazz, és írd le az eredményt.</li><li>Különböző alapoknál (vagy betűknél) külön-külön számolj.</li><li>A végén vond össze az azonos alapú hatványokat; számoknál számold ki az értéket is.</li></ol>
<div class="tworow">
<div><b>Betűs példa</b><div class="ex-box">${FR('(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup>·<i>a</i><sup>4</sup>','<i>a</i><sup>5</sup>·<i>b</i><sup>2</sup>')}</div>
<ol class="m"><li><b>Szorzat hatványozása</b> a számlálóban:<br>(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup> = <i>a</i><sup>6</sup><i>b</i><sup>3</sup></li>
<li><b>Azonos alapú szorzás</b> a számlálóban:<br><i>a</i><sup>6</sup><i>b</i><sup>3</sup>·<i>a</i><sup>4</sup> = <i>a</i><sup>10</sup><i>b</i><sup>3</sup></li>
<li><b>Osztás</b> betűnként:<br>${FR('<i>a</i><sup>10</sup><i>b</i><sup>3</sup>','<i>a</i><sup>5</sup><i>b</i><sup>2</sup>')} = <i>a</i><sup>10−5</sup>·<i>b</i><sup>3−2</sup> = <i>a</i><sup>5</sup>·<i>b</i><sup>1</sup></li></ol></div>
<div><b>Számos példa</b><div class="ex-box">(${FR(2,3)})<sup>3</sup>·3<sup>4</sup></div>
<ol class="m"><li><b>Tört hatványozása:</b><br>(${FR(2,3)})<sup>3</sup> = ${FR('2<sup>3</sup>','3<sup>3</sup>')}</li>
<li><b>Szorzás, majd osztás</b> azonos alapon:<br>${FR('2<sup>3</sup>','3<sup>3</sup>')}·3<sup>4</sup> = ${FR('2<sup>3</sup>·3<sup>4</sup>','3<sup>3</sup>')} = 2<sup>3</sup>·3<sup>4−3</sup> = 2<sup>3</sup>·3</li>
<li><b>Kiszámolás:</b><br>2<sup>3</sup>·3 = 8·3 = 24</li></ol></div></div></section>
<div class="rule prose"><b>Jó tudni:</b> a<sup>1</sup> = a, vagyis a kitevő nélküli tényező kitevője 1.<br>
<b>Számos feladatnál</b> a hatványt ki kell számolni, az eredményt nem hagyhatod hatvány alakban. Ha az eredmény tört, a legegyszerűbb alakját add meg (pl. 8/27, nem 16/54).<br>
<b>Betűs feladatnál</b> minden betűvel külön számolj, és csak a kitevőket kell megadnod.</div>`;

/* ---------- feladat egységes formában ---------- */
const TOP=[
 {id:'pp',icon:'🔁',n:'Hatvány hatványozása',f:'(a<sup>n</sup>)<sup>k</sup> = a<sup>n·k</sup>'},
 {id:'mul',icon:'✖️',n:'Azonos alapú hatványok szorzása',f:'a<sup>n</sup>·a<sup>m</sup> = a<sup>n+m</sup>'},
 {id:'div',icon:'➗',n:'Azonos alapú hatványok osztása',f:FR('a<sup>n</sup>','a<sup>m</sup>')+' = a<sup>n−m</sup>'},
 {id:'prod',icon:'🧱',n:'Szorzat hatványozása',f:'(a·b)<sup>n</sup> = a<sup>n</sup>·b<sup>n</sup>'},
 {id:'frac',icon:'🍰',n:'Tört hatványozása',f:'('+FR('a','b')+')<sup>n</sup> = '+FR('a<sup>n</sup>','b<sup>n</sup>')},
 {id:'mix',icon:'🎲',n:'Vegyes kihívás',f:'minden azonosság együtt'}];
const toInt=s=>{s=String(s==null?'':s).trim().replace(/[−–]/g,'-');return /^[-+]?\d+$/.test(s)?+s:NaN};
function steps(q){
 const s=[...q.n.s],fin=mh(q.n.m);
 if(q.n.c!==fin&&!(s.length&&s[s.length-1].to===fin))s.push(stp(q.n.c,fin,'coll'));
 if(q.mode=='num')s.push(stp(fin,q.D==1?`${q.N}`:FR(q.N,q.D),'val'));
 return s.map(x=>`<span class="m">${x.f} = ${x.to}</span><br><small>${RG[x.r]}</small>`);
}
function make(topic,level,mode){
 const q=gen(topic,level-1,mode,new Set());
 const base={key:q.h+mode,hint:`<b>Ezeket az azonosságokat használd:</b><ul>${rules(q)}</ul>`,steps:steps(q),
  note:'<p><small>Haladj belülről kifelé: előbb a zárójeles hatványozásokat végezd el, utána az azonos alapú szorzásokat és osztásokat.'+
   (Object.values(q.n.m).some(v=>v<=0)?` Emlékeztető: a<sup>0</sup> = 1, és a<sup>−n</sup> = ${FR(1,'a<sup>n</sup>')}.`:'')+'</small></p>'};
 if(mode=='num')return Object.assign(base,{type:'text',
  cap:'Számítsd ki az értékét! A hatványt számold ki, ne hagyd hatvány alakban. Ha az eredmény tört, a legegyszerűbb alakját add meg (pl. 8/27, nem 16/54).',
  q:q.h+' = ?',input:{label:'Eredmény (egész szám vagy a/b alakú tört)',placeholder:'pl. 64 vagy 8/27',keys:[['/','/'],['−','-'],['⌫','⌫']]},
  check:K.numCheck(q.N/q.D,{simplest:true,formatMsg:'Számmal vagy a/b alakú törttel válaszolj: a hatványt számold ki!'}),
  answer:`<span class="m">${mono(q)} = ${q.D==1?q.N:FR(q.N,q.D)}</span>`,expected:valTxt(q)});
 const ks=Object.keys(q.n.m).sort();
 return Object.assign(base,{type:'fields',
  cap:'Egyszerűsítsd, és az egyes betűk mellé írd be a kitevőt! A kitevő negatív vagy nulla is lehet.',
  q:q.h+' = '+ks.map(k=>S(k)+K.field(k,k+' kitevője')).join('<span class="slot-dot">·</span>'),
  check:v=>{if(ks.some(k=>!String(v[k]==null?'':v[k]).trim()))return{invalid:'Előbb töltsd ki az összes mezőt!'};
   if(ks.some(k=>isNaN(toInt(v[k]))))return{invalid:'A kitevő egész szám legyen (pl. 5, 0 vagy −3).'};
   return ks.every(k=>toInt(v[k])===q.n.m[k])?{ok:true}:{msg:'Valamelyik kitevő még nem jó.'}},
  answer:`<span class="m">${mono(q)}</span>`,expected:Object.fromEntries(ks.map(k=>[k,String(q.n.m[k])]))});
}
const thTopic=t=>{const tp=TOP.find(x=>x.id==t[0]);return `<p><span class="m hl big2">${tp.f}</span></p><p>${t[2]}</p>
 <div class="ex-box"><b>Számokkal:</b> ${t[3]}</div><div class="ex-box"><b>Betűkkel:</b> ${t[4]}</div><div class="warn"><b>Gyakori hiba:</b> ${t[5]}</div>
 <p class="muted small">A negatív és a nulla kitevőről a „Vegyes kihívás” elméleti részében olvashatsz.</p>`};

K.app({
 id:'hatvanymester',title:'Hatványmester',grade:9,icon:'⚡',subtitle:'hatványazonosságok gyakorlása',
 intro:'Gyakorold a hatványozás azonosságait számokkal és betűkkel! Felül kiválaszthatod, hogy számos (értéket kiszámolós) vagy betűs (kitevő-beírós) feladatokat kérsz.',
 legacy:{key:'hatvanymester9v1',xp:o=>o.xp},
 ranks:['Hatványtanonc','Kitevő-kezdő','Alapfelismerő','Azonosság-vadász','Hatványhős','Hatványmester'],
 modes:[{id:'num',name:'🔢 Számokkal'},{id:'let',name:'🔤 Betűkkel'}],modeLabel:'Feladattípus',
 groups:[{name:'Azonos alapú hatványok',topics:['pp','mul','div']},{name:'Szorzat és tört hatványa',topics:['prod','frac']},{name:'Dolgozat előtt',topics:['mix']}],
 topics:TOP.map(tp=>{const t=TH.find(x=>x[0]==tp.id);
  return {id:tp.id,icon:tp.icon,name:tp.n,example:tp.id=='mix'?'':`<span class="m">${tp.f}</span>`,mix:tp.id=='mix',
   gen:(l,m)=>make(tp.id,l,m),theory:t?thTopic(t):EXTRA}})
});
})();
