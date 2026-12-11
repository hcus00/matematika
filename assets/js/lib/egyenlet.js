/* ==========================================================================
   K.Eq – másodfokú egyenletek: pontos megoldás (tört, gyökös alak), a diák
   által beírt gyökök és szorzatalakok ellenőrzése, tipikus hibák felismerése.
   Épít rá: K.Expr (assets/js/lib/kifejezes.js).
   ========================================================================== */
(function () {
'use strict';
const {parse,comp,poly,R,rat,val}=K.Expr;
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const isq=n=>n>=0&&Number.isInteger(Math.sqrt(n));
const near=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a));
/* ---------- pontos gyökök ---------- */
function surd(num0,k,r,den,sign){ /* (num0 ± k·√r)/den */
 const rad=(k==1?'':k)+'sqrt('+r+')';
 const top=num0?num0+(sign<0?'-':'+')+rad:(sign<0?'-':'')+rad;
 return den==1?top:(num0?'('+top+')':top)+'/'+den}
function solve(a,b,c){
 const D=b*b-4*a*c;if(D<0)return [];
 if(isq(D)){const s=Math.sqrt(D);const L=[[-b-s,2*a],[-b+s,2*a]].sort((u,v)=>u[0]/u[1]-v[0]/v[1]).map(q=>rat(q[0],q[1]));
  return [...new Set(L)]}
 let k=1;for(let i=2;i*i<=D;i++)if(D%(i*i)==0)k=i;
 let r=D/(k*k),nu=-b,den=2*a;if(den<0){nu=-nu;den=-den}
 const g=gcd(gcd(nu,k),den);nu/=g;k/=g;den/=g;
 return [surd(nu,k,r,den,-1),surd(nu,k,r,den,1)]}
/* ax²+bx+c=0 alak egy (másodfokú) egyenletből, egész együtthatókkal */
function std(eq){
 const [l,r]=eq.split('=');const a=poly(parse(l)),b=poly(parse(r));
 const c=[0,1,2].map(i=>(a[i]||0)-(b[i]||0));
 for(let k=1;k<=60;k++){const q=c.map(v=>v*k);
  if(q.every(v=>Math.abs(v-Math.round(v))<1e-8)){const z=q.map(v=>Math.round(v)||0);
   return {a:z[2],b:z[1],c:z[0],k}}}
 throw new Error('std '+eq)}

const sub=['₁','₂','₃','₄'];
function rootsHtml(L){
 if(!L.length)return '<b>nincs valós megoldás</b>';
 return L.map((s,i)=>'<span class="m nw"><i>x</i>'+(L.length>1?sub[i]:'')+' = '+R(parse(s))+'</span>').join(', &nbsp;')}
/* ---------- a diák válaszának beolvasása ---------- */
function readRoots(raw){
 let s=raw.trim().toLowerCase();
 if(!s)throw new Error('Írj be egy választ!');
 if(/^(nincs( (valós )?(megoldás|gyök))?|∅|\{\s*\})\.?$/.test(s))return [];
 s=s.replace(/[{}]/g,'').replace(/x\s*_?[1-4₁₂₃₄]?\s*=/g,';').replace(/\bvagy\b|\bés\b|,(?=\s)/g,';');
 const out=[];
 for(const part of s.split(';')){
  const q=part.trim();if(!q)continue;
  for(const v of (q.includes('±')?[q.replace(/±/g,'+'),q.replace(/±/g,'-')]:[q])){
   const tree=parse(v),pl=poly(tree);
   if(/x/.test(v))throw new Error('A megoldás szám legyen, ne szerepeljen benne x.');
   const w=comp(tree)(0);
   if(!isFinite(w))throw new Error('„'+q+'” nem értelmezhető valós számként.');
   if(!out.some(u=>near(u,w)))out.push(w)}}
 if(!out.length)throw new Error('Nem találtam számot a válaszban.');
 return out.sort((a,b)=>a-b)}

const sameSet=(a,b)=>a.length==b.length&&a.every(u=>b.some(v=>near(u,v)));
/* visszaadja: {ok} vagy {msg} */
function judgeRoots(raw,T){
 const g=readRoots(raw),want=T.roots.map(val);
 if(sameSet(g,want))return {ok:true,g};
 for(const tr of T.traps||[])if(sameSet(g,tr.set))return {g,msg:tr.msg};
 if(!g.length)return {g,msg:'Ennek az egyenletnek van megoldása.'};
 if(!want.length)return {g,msg:'Nézd meg újra: biztos, hogy van valós megoldás?'};
 const bad=g.filter(u=>!want.some(v=>near(u,v)));
 if(bad.length&&bad.every(u=>want.some(v=>Math.abs(u-v)<0.006)))return {g,msg:'Majdnem! Ne kerekíts, add meg a pontos értéket (törttel vagy gyökjellel).'};
 if(bad.some(u=>(T.fake||[]).some(v=>near(u,v))))return {g,msg:'Az egyik értéked hamis gyök. Helyettesítsd vissza az eredeti egyenletbe!'};
 if(!bad.length)return {g,msg:'Amit beírtál, jó, de van még megoldás!'};
 if(sameSet(g.map(u=>-u),want))return {g,msg:'Az előjelek fordítva vannak. Nézd meg újra!'};
 if(bad.length<g.length)return {g,msg:'Van köztük jó megoldás, de nem mindegyik az.'};
 return {g,msg:'Ez még nem jó.'}}

/* szorzatalak ellenőrzése */
function factors(n,out){
 if(n.t=='mul'){factors(n.a,out);factors(n.b,out)}
 else if(n.t=='neg'){out.push([-1]);factors(n.a,out)}
 else if(n.t=='div'){const d=poly(n.b);if(d&&d.length==1){factors(n.a,out);out.push([1/d[0]])}else out.push(poly(n))}
 else if(n.t=='par'&&(n.a.t=='mul'||n.a.t=='neg'||n.a.t=='pow'))factors(n.a,out);
 else if(n.t=='pow'){const e=poly(n.b);if(e&&e.length==1&&e[0]>0&&e[0]<5&&Number.isInteger(e[0]))for(let i=0;i<e[0];i++)factors(n.a,out);else out.push(poly(n))}
 else out.push(poly(n));
 return out}
function judgeFact(raw,T){
 const s=raw.trim();if(!s)throw new Error('Írj be egy választ!');
 if(s.includes('='))throw new Error('Csak a szorzatot írd be, egyenlőségjel nélkül.');
 const tree=parse(s),got=poly(tree),want=poly(parse(T.expr));
 if(!got)throw new Error('Ezt nem tudom polinomként értelmezni.');
 const eqv=(a,b)=>a.length==b.length&&a.every((v,i)=>Math.abs(v-b[i])<1e-7);
 const F=factors(tree,[]);
 const linear=F.filter(f=>f&&f.length==2).length, big=F.some(f=>!f||f.length>2);
 if(eqv(got,want)){
  if(!big&&linear==2)return {ok:true};
  return {msg:'Az érték jó, de ez még nem szorzatalak: két elsőfokú tényező szorzata kell.'}}
 if(got.length==want.length){const q=got[2]/want[2];
  if(eqv(got,want.map(v=>v*q)))return {msg:'A zárójelek jók, de a szorzó nem stimmel. Mekkora a főegyüttható (a)?'}}
 return {msg:'Ha kibontod, nem az eredeti kifejezést kapod. Ellenőrizd a gyököket és az előjeleket!'}}

K.Eq={solve,surd,std,rootsHtml,readRoots,sameSet,judgeRoots,factors,judgeFact,isq,near,gcd,sub};
})();
