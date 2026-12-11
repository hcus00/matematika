/* Hatványozás – feladatgenerátor a beírós (számos és betűs) feladatokhoz.
   Kifejezésfát épít (A: alap, P: hatvány, M: szorzat, D: hányados, F: tört), amely a
   megoldás lépéseit is rögzíti. Kimenet: K.mod.pow */
(function () {
'use strict';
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
K.mod.pow={gen,rules,mono,valTxt,mh,stp,RG,S};
})();
