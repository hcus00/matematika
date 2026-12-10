/* Gyökkereső – 10. évfolyam: másodfokú és másodfokúra visszavezethető egyenletek.
   Saját kifejezés-értelmezővel ellenőrzi a beírt gyököket és szorzatalakokat
   (pontos érték: tört, gyökjel), lépésenkénti levezetést és grafikont ad. */
(function () {
'use strict';
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const nz=(a,b)=>{let v;do v=ri(a,b);while(!v);return v};
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
const isq=n=>n>=0&&Number.isInteger(Math.sqrt(n));
const near=(a,b)=>Math.abs(a-b)<1e-7*Math.max(1,Math.abs(a));

/* ---------- kifejezés-értelmező ---------- */
function lex(s){
 s=String(s).replace(/−|–/g,'-').replace(/·|×|∙/g,'*').replace(/:/g,'/').replace(/²/g,'^2').replace(/³/g,'^3')
  .replace(/⁴/g,'^4').replace(/gyök|gyok|sqrt/gi,'√').replace(/X/g,'x');
 const t=[];let i=0;
 while(i<s.length){const c=s[i];
  if(/\s/.test(c)){i++;continue}
  if(/\d/.test(c)){const m=/^\d+([.,]\d+)?/.exec(s.slice(i));t.push({n:parseFloat(m[0].replace(',','.'))});i+=m[0].length;continue}
  if('x+-*/^()√'.includes(c)){t.push(c);i++;continue}
  throw new Error('Ismeretlen jel: „'+c+'”')}
 return t}
function parse(s){
 const t=lex(s);let p=0;
 const peek=()=>t[p];
 const starts=k=>k!==undefined&&(typeof k=='object'||k=='x'||k=='('||k=='√');
 function expr(){let a=term();while(peek()=='+'||peek()=='-'){const op=t[p++];a={t:'add',op,a,b:term()}}return a}
 function term(){let a=unary();for(;;){
   if(peek()=='*'){p++;a={t:'mul',a,b:unary(),dot:true}}
   else if(peek()=='/'){p++;a={t:'div',a,b:unary()}}
   else if(starts(peek()))a={t:'mul',a,b:power()};
   else return a}}
 function unary(){if(peek()=='-'){p++;return {t:'neg',a:unary()}}if(peek()=='+'){p++;return unary()}return power()}
 function power(){let a=prim();if(peek()=='^'){p++;a={t:'pow',a,b:unary()}}return a}
 function prim(){const k=t[p++];
  if(k===undefined)throw new Error('A kifejezés befejezetlen.');
  if(typeof k=='object')return {t:'num',v:k.n};
  if(k=='x')return {t:'x'};
  if(k=='√')return {t:'sqrt',a:prim()};
  if(k=='('){const e=expr();if(t[p++]!=')')throw new Error('Hiányzik egy bezáró zárójel.');return {t:'par',a:e}}
  throw new Error('Itt nem várt jel áll: „'+k+'”')}
 const e=expr();if(p<t.length)throw new Error('Ellenőrizd a zárójeleket és a műveleti jeleket.');return e}
function comp(n){
 switch(n.t){
  case 'num':return ()=>n.v;
  case 'x':return x=>x;
  case 'par':return comp(n.a);
  case 'neg':{const a=comp(n.a);return x=>-a(x)}
  case 'sqrt':{const a=comp(n.a);return x=>{let v=a(x);if(v<0&&v>-1e-9)v=0;return Math.sqrt(v)}}
 }
 const a=comp(n.a),b=comp(n.b);
 if(n.t=='add')return n.op=='+'?x=>a(x)+b(x):x=>a(x)-b(x);
 if(n.t=='mul')return x=>a(x)*b(x);
 if(n.t=='div')return x=>a(x)/b(x);
 return x=>Math.pow(a(x),b(x))}
/* polinom-együtthatók növekvő fokszám szerint, vagy null */
function poly(n){
 const trim=c=>{while(c.length>1&&Math.abs(c[c.length-1])<1e-10)c.pop();return c};
 const add=(a,b,s)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0)));
 const mul=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((u,i)=>b.forEach((v,j)=>r[i+j]+=u*v));return trim(r)};
 switch(n.t){
  case 'num':return [n.v];
  case 'x':return [0,1];
  case 'par':return poly(n.a);
  case 'neg':{const a=poly(n.a);return a&&a.map(v=>-v)}
  case 'sqrt':{const a=poly(n.a);return a&&a.length==1&&a[0]>=0?[Math.sqrt(a[0])]:null}
 }
 const a=poly(n.a),b=poly(n.b);if(!a||!b)return null;
 if(n.t=='add')return add(a,b,n.op=='+'?1:-1);
 if(n.t=='mul')return mul(a,b);
 if(n.t=='div')return b.length==1&&b[0]?a.map(v=>v/b[0]):null;
 if(b.length!=1||!Number.isInteger(b[0])||b[0]<0||b[0]>8)return null;
 let r=[1];for(let i=0;i<b[0];i++)r=mul(r,a);return r}

/* ---------- szép megjelenítés ---------- */
const strip=n=>n.t=='par'?n.a:n;
const frac=(u,d)=>'<span class="fr"><span>'+u+'</span><span>'+d+'</span></span>';
const lead=n=>n.t=='num'?true:n.t=='neg'?true:(n.t=='mul'||n.t=='pow'||n.t=='add')?lead(n.a):false;
function R(n){
 switch(n.t){
  case 'num':return String(n.v).replace('.',',').replace('-','−');
  case 'x':return '<i>x</i>';
  case 'par':return '('+R(n.a)+')';
  case 'neg':return '−'+R(n.a);
  case 'sqrt':return K.sqrt(R(strip(n.a)));
  case 'add':return R(n.a)+' '+(n.op=='+'?'+':'−')+' '+R(n.b);
  case 'mul':return R(n.a)+(lead(n.b)?' · ':'')+R(n.b);
  case 'pow':return R(n.a)+'<sup>'+R(strip(n.b))+'</sup>';
  case 'div':{let u=strip(n.a),sg='';if(u.t=='neg'){sg='−';u=u.a}return sg+frac(R(u),R(strip(n.b)))}
 }}
const M=s=>'<span class="m">'+String(s).split('=').map(q=>R(parse(q))).join(' = ')+'</span>';

/* ---------- szövegek összerakása ---------- */
/* terms([[2,'x^2'],[-3,'x'],[1,'']]) -> "2x^2-3x+1" */
function terms(list){
 let s='';
 for(const [c,v] of list){if(!c)continue;
  const a=Math.abs(c);s+=(c<0?'-':s?'+':'')+((a==1&&v)?'':a)+v}
 return s||'0'}
const P=(a,b,c)=>terms([[a,'x^2'],[b,'x'],[c,'']]);
const lin=(a,b,v='x')=>terms([[a,v],[b,'']]);
const br=(a,b,v='x')=>b?'('+lin(a,b,v)+')':(a==1?v:'('+lin(a,0,v)+')');
const num=v=>String(v).replace('-','−');
const pn=v=>v<0?'('+num(v)+')':String(v);

/* ---------- pontos gyökök ---------- */
function rat(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d==1?String(n):n+'/'+d}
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
const val=s=>comp(parse(s))(0);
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
/* ---------- feladatgenerátorok ---------- */
const again=f=>{for(let i=0;i<3000;i++){const r=f();if(r)return r}throw new Error('nincs feladat')};

function formulaSteps(a,b,c,roots){
 const D=b*b-4*a*c;
 const out=['Együtthatók: <span class="m"><i>a</i> = '+num(a)+', <i>b</i> = '+num(b)+', <i>c</i> = '+num(c)+'</span>',
  'Diszkrimináns: <span class="m"><i>D</i> = <i>b</i><sup>2</sup> − 4<i>ac</i> = '+pn(b)+'<sup>2</sup> − 4 · '+pn(a)+' · '+pn(c)+' = '+num(D)+'</span>'];
 if(D<0)out.push('Mivel <i>D</i> &lt; 0, nem lehet belőle gyököt vonni.');
 else out.push('<span class="m"><i>x</i> = '+frac(num(-b)+' ± '+K.sqrt(D),num(2*a))+'</span>');
 return out}
/* közös: egyenletből kész feladat */
function quadTask(eq,o={}){
 const s=std(eq),roots=solve(s.a,s.b,s.c);
 const T=Object.assign({kind:'roots',cap:'Oldd meg az egyenletet a valós számok halmazán!',eq,roots,graph:[s.a,s.b,s.c],s},o);
 return T}
const done=roots=>'Megoldás: '+rootsHtml(roots);

/* 1. ax² + c = 0 */
function g1(d){
 let eq,hint='Rendezd úgy, hogy az <i>x</i><sup>2</sup>-es tag (vagy a négyzet) egyedül maradjon az egyik oldalon, utána vonj gyököt. Két előjel!';
 let sq=null;
 if(d==1){const k=ri(1,12),a=ri(2,5);eq=pick(['x^2-'+k*k+'=0','x^2='+k*k,a+'x^2-'+a*Math.min(k,8)**2+'=0'])}
 else if(d==2){const t=pick(['move','frac','frac','none','move']);
  if(t=='move'){const a=ri(2,6),k=ri(1,8),c=nz(-12,12);eq=terms([[a,'x^2'],[c,'']])+'='+(a*k*k+c)}
  else if(t=='frac'){let p,q;do{p=ri(2,7);q=ri(1,11)}while(gcd(p,q)>1);eq=pick([p*p+'x^2-'+q*q+'=0',p*p+'x^2='+q*q])}
  else{const k=ri(1,9),a=ri(1,4);eq=terms([[a,'x^2'],[a*k,'']])+'=0'}}
 else{const t=pick(['sq','sq','surd','both','sqn']);
  if(t=='sq'){const p=nz(-9,9),k=ri(1,9);eq='('+lin(1,p)+')^2='+k*k;sq={p,k}}
  else if(t=='surd'){const r=pick([2,3,5,6,7,8,10,11,12,18,20,27]),a=ri(2,5);eq=a+'x^2-'+a*r+'=0'}
  else if(t=='both'){const c=ri(1,4),a=c+ri(1,5),k=ri(1,7),m=nz(-15,15);eq=terms([[a,'x^2'],[m,'']])+'='+terms([[c,'x^2'],[(a-c)*k*k+m,'']])}
  else{const p=nz(-9,9),k=ri(1,9);eq='('+lin(1,p)+')^2+'+k+'=0';sq={p,k:null,n:k}}}
 const T=quadTask(eq,{hint});
 if(sq){
  T.steps=sq.k?['Mindkét oldalból gyököt vonunk, mindkét előjellel: '+M(lin(1,sq.p))+' = ±'+sq.k,
     'Két eset: '+M(lin(1,sq.p)+'='+sq.k)+' vagy '+M(lin(1,sq.p)+'='+(-sq.k)),done(T.roots)]
   :['Rendezve: '+M('('+lin(1,sq.p)+')^2='+(-sq.n)),'Egy négyzet nem lehet negatív.',done(T.roots)]}
 else{const {a,c}=T.s,q=-c/a;
  T.steps=['Rendezve: '+M(terms([[a,'x^2']])+'='+(-c))].concat(a==1?[]:['Mindkét oldalt osztjuk ezzel: '+num(a)+', így <span class="m"><i>x</i><sup>2</sup> = '+R(parse(rat(-c,a)))+'</span>'],[
   q<0?'Egy szám négyzete nem lehet negatív.':'Gyökvonás mindkét előjellel: <span class="m"><i>x</i> = ±'+K.sqrt(R(parse(rat(-c,a))))+'</span>',done(T.roots)])}
 return T}

/* 2. ax² + bx = 0 */
function g2(d){
 let eq,prod=null;
 if(d==1){const t=pick(['k','k','prod']);
  if(t=='k')eq=terms([[1,'x^2'],[nz(-12,12),'x']])+'=0';
  else{const r=nz(-9,9);let s;do s=nz(-9,9);while(s==r);prod=[[1,-r],[1,-s]]}}
 else if(d==2){const t=pick(['gen','gen','right','prod']);
  if(t=='gen')eq=terms([[ri(2,7),'x^2'],[nz(-15,15),'x']])+'=0';
  else if(t=='right')eq=terms([[ri(1,6),'x^2']])+'='+lin(nz(-14,14),0);
  else{let a,b;do{a=ri(2,5);b=nz(-9,9)}while(gcd(a,b)>1);prod=[[a,b],[1,nz(-9,9)]]}}
 else{const t=pick(['pq','sq','brx','sq2']);
  if(t=='pq'){const p=nz(-7,7);let q;do q=nz(-7,7);while(q==-p);eq=br(1,p)+br(1,q)+'='+p*q}
  else if(t=='sq'){const k=nz(-9,9);eq=br(1,k)+'^2='+k*k}
  else if(t=='brx'){const a=ri(2,5),b=nz(-9,9);let c;do c=nz(-9,9);while(c==b);eq='x'+br(a,b)+'='+lin(c,0)}
  else{const k=nz(-7,7),m=nz(-9,9);eq=br(1,k)+'^2='+lin(m,k*k)}}
 if(prod){eq=prod.map(f=>br(f[0],f[1])).join('')+'=0';
  const T=quadTask(eq,{hint:'Egy szorzat pontosan akkor 0, ha valamelyik tényezője 0.'});
  T.steps=['A szorzat akkor 0, ha valamelyik tényezője 0:',prod.map(f=>M(lin(f[0],f[1])+'=0')).join(' &nbsp;vagy&nbsp; '),done(T.roots)];
  return T}
 const T=quadTask(eq,{hint:'Rendezd 0-ra, majd emeld ki az <i>x</i>-et! <b>Ne ossz el <i>x</i>-szel</b>, mert elveszik egy megoldás.'});
 const {a,b}=T.s;
 T.steps=['Rendezve: '+M(P(a,b,0)+'=0'),'Kiemelés: '+M('x('+lin(a,b)+')=0'),'Tehát <span class="m"><i>x</i> = 0</span> vagy '+M(lin(a,b)+'=0'),done(T.roots)];
 return T}

/* 3. megoldóképlet */
function g3(d){
 return again(()=>{
  let eq,pre=null;
  if(d==1){const r=nz(-9,9),s=nz(-9,9);if(r==s||r==-s)return;eq=P(1,-(r+s),r*s)+'=0'}
  else if(d==2){const t=pick(['frac','frac','frac','double','none','int']);
   if(t=='frac'){const a=ri(2,5),p=nz(-9,9),s=nz(-6,6);if(gcd(a,p)>1||p+a*s==0)return;eq=P(a,-(a*s+p),p*s)+'=0'}
   else if(t=='double'){const a=pick([1,1,4,9]),p=nz(-7,7);const m=Math.sqrt(a);if(gcd(m,p)>1)return;eq=P(a,2*m*p,p*p)+'=0'}
   else if(t=='none'){const a=ri(1,3),b=nz(-6,6),c=ri(1,12);if(b*b-4*a*c>=0)return;eq=P(a,b,c)+'=0'}
   else{const r=nz(-9,9),s=nz(-9,9),k=ri(2,4);if(r==s||r==-s)return;eq=P(k,-k*(r+s),k*r*s)+'=0';
     pre='Egyszerűbb, ha először mindkét oldalt elosztod ezzel a számmal: '+k+'.'}}
  else{const t=pick(['surd','surd','neg','half','two']);
   if(t=='surd'){const a=pick([1,1,1,2]),b=nz(-8,8),c=nz(-7,7),D=b*b-4*a*c;if(D<=0||isq(D))return;eq=P(a,b,c)+'=0'}
   else if(t=='neg'){const a=ri(1,5),p=nz(-9,9),s=nz(-6,6);if(gcd(a,p)>1||p+a*s==0)return;eq=P(-a,a*s+p,-p*s)+'=0'}
   else if(t=='half'){const m=pick([2,3,4]),r=nz(-8,8),s=nz(-8,8);if(r==s||r==-s)return;const b=-(r+s),c=r*s;
     if(gcd(b,m)>1)return;eq='x^2/'+m+(b<0?'-':'+')+(Math.abs(b)==1?'':Math.abs(b))+'x/'+m+(c<0?'-':'+')+rat(Math.abs(c),m)+'=0';
     pre='Szorozd be mindkét oldalt ezzel a számmal: '+m+', így eltűnnek a törtek!'}
   else{const a=ri(2,4),u=ri(2,5),p=nz(-7,7),q=nz(-7,7);if(gcd(a,p)>1||gcd(u,q)>1||a*q+u*p==0||p*u==q*a)return;eq=P(a*u,-(a*q+u*p),p*q)+'=0'}}
  const T=quadTask(eq,{hint:pre||'Olvasd le <i>a</i>, <i>b</i>, <i>c</i> értékét <b>az előjelükkel együtt</b>, és számold ki először a diszkriminánst!'});
  const {a,b,c}=T.s;
  T.steps=(eq==P(a,b,c)+'=0'?[]:['Egész együtthatókkal: '+M(P(a,b,c)+'=0')]).concat(formulaSteps(a,b,c),[done(T.roots)]);
  return T})}

/* 4. rendezés, zárójelbontás */
function g4(d){
 return again(()=>{
  let eq,hint='Bontsd fel a zárójeleket, majd rendezz mindent az egyik oldalra, hogy <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0 alakot kapj.';
  const r=nz(-8,8),s=nz(-8,8);if(r==s)return;
  const S=r+s,Q=r*s;
  if(d==1){const t=pick(['right','prod','both']);
   if(t=='right'){if(!S)return;eq='x^2='+lin(S,-Q)}
   else if(t=='prod'){if(!S)return;eq='x'+br(1,-S)+'='+(-Q)}
   else{const m=nz(-7,7),n=nz(-12,12);eq=terms([[1,'x^2'],[m-S,'x']])+'='+lin(m,n);if(m==S)return;eq=terms([[1,'x^2'],[m-S,'x'],[Q+n,'']])+'='+lin(m,n)}}
  else if(d==2){const t=pick(['two','sq','diff']);const p=nz(-6,6),q=nz(-6,6);
   if(t=='two'){if(p==q||p==-q)return;eq=br(1,p)+br(1,q)+'='+lin(p+q+S,p*q-Q)}
   else if(t=='sq')eq=br(1,p)+'^2='+lin(2*p+S,p*p-Q);
   else{if(p<0)return;eq=br(1,p)+br(1,-p)+'='+lin(S,-p*p-Q)}}
  else{const t=pick(['two','sqs','frac','frac']);
   const p=nz(-6,6),q=nz(-6,6);
   if(t=='two'){if(p==2*q)return;const rhsA=p+2*q+2*S,rhsB=p*q-2*Q;eq=br(2,p)+br(1,q)+'='+lin(rhsA,rhsB)}
   else if(t=='sqs'){if(Math.abs(p)==Math.abs(q)||p==2*q)return;eq=br(2,p)+'^2-'+br(1,q)+'^2='+lin(4*p-2*q+3*S,p*p-q*q-3*Q)}
   else{const u=nz(-6,6),k=nz(-6,6),m=pick([[2,3],[3,2],[3,4],[2,5]]);
    eq=br(1,p)+br(1,q)+'/'+m[0]+'-'+br(1,u)+'/'+m[1]+'='+k;
    const z=std(eq),D=z.b*z.b-4*z.a*z.c;if(D<=0||!isq(D))return;
    const L=solve(z.a,z.b,z.c);if(L.some(v=>/\/(\d\d)/.test(v)))return;
    hint='Először szorozd be az egész egyenletet a nevezők közös többszörösével ('+m[0]*m[1]+'). A mínusz előjel a tört <b>teljes</b> számlálójára vonatkozik!'}}
  const T=quadTask(eq,{hint});
  const {a,b,c}=T.s;if(!a||!b&&!c)return;
  T.steps=['Zárójelbontás és 0-ra rendezés után: '+M(P(a,b,c)+'=0')].concat(formulaSteps(a,b,c),[done(T.roots)]);
  return T})}

/* 5. gyöktényezős alak */
function g5(d){
 return again(()=>{
  let a,b,c;
  if(d==1){const r=nz(-8,8),s=nz(-8,8);if(r==s)return;a=1;b=-(r+s);c=r*s}
  else if(d==2){const k=pick([2,3,4,5,-1,-2,-3]),r=ri(-7,7),s=ri(-7,7);if(!r&&!s)return;a=k;b=-k*(r+s);c=k*r*s}
  else{const m=ri(2,4),u=pick([1,1,2,3]),p=nz(-7,7),q=nz(-7,7);if(gcd(m,p)>1||gcd(u,q)>1||p*u==q*m)return;
   a=m*u;b=-(m*q+u*p);c=p*q}
  const roots=solve(a,b,c),expr=P(a,b,c);
  const x1=roots[0],x2=roots[1]||roots[0];
  const f=s=>{const v=val(s);return v==0?'x':'(x'+(v<0?'+':'-')+s.replace('-','')+')'};
  const lead=a==1?'':a==-1?'-':String(a);
  const ans=lead+(x1==x2?f(x1)+'^2':x2=='0'?'x'+f(x1):f(x1)+f(x2));
  return {kind:'fact',cap:'Alakítsd szorzattá a kifejezést!',expr,ans,roots,graph:[a,b,c],
   hint:'Oldd meg a <span class="m">'+R(parse(expr))+' = 0</span> egyenletet, majd írd be a gyököket az <span class="m"><i>a</i>(<i>x</i> − <i>x</i>₁)(<i>x</i> − <i>x</i>₂)</span> alakba. Az <i>a</i> szorzót ne felejtsd el!',
   steps:['A gyökök az '+M(expr+'=0')+' egyenletből: '+rootsHtml(roots),'A főegyüttható: <span class="m"><i>a</i> = '+num(a)+'</span>',
    'Szorzatalak: '+M(ans)]}})}

/* x² = y visszahelyettesítése */
function fromSquare(y){ /* y: [számláló, nevező] */
 const [n,d]=y;if(n<0)return [];if(n==0)return ['0'];
 if(isq(n)&&isq(d)){const s=rat(Math.sqrt(n),Math.sqrt(d));return ['-'+s,s]}
 let k=1;for(let i=2;i*i<=n;i++)if(n%(i*i)==0)k=i;
 const r=n/(k*k),pos=(k==1?'':k)+'sqrt('+r+')';return ['-'+pos,pos]}
const sortR=L=>[...new Set(L)].sort((a,b)=>val(a)-val(b));
const trapY=(ys,roots)=>{const set=[...new Set(ys)];return sameSet(set,roots.map(val))?[]:[{set,msg:'Ezek még csak az <i>y</i> értékei. Helyettesíts vissza, és számold ki <i>x</i>-et!'}]};
const higher=(eq,roots,hint,steps,ys=[])=>({kind:'roots',cap:'Oldd meg az egyenletet a valós számok halmazán!',eq,roots,hint,steps:steps.concat([done(roots)]),traps:ys.length?trapY(ys,roots):[]});

/* 6. kiemeléssel, illetve y = x² / y = x³ helyettesítéssel */
function g6(d){
 return again(()=>{
  if(d==1){
   const t=pick(['quad','quad','x4','x3']);
   if(t=='quad'){const r=nz(-7,7),s=nz(-7,7);if(r==s)return;const b=-(r+s),c=r*s;
    const q=P(1,b,c),eq=terms([[1,'x^3'],[b,'x^2'],[c,'x']])+'=0';
    return higher(eq,sortR(['0',String(r),String(s)]),'Minden tagban van <i>x</i>: emeld ki, ne ossz vele!',
     ['Kiemelés: '+M('x('+q+')=0'),'Vagy <span class="m"><i>x</i> = 0</span>, vagy '+M(q+'=0')+', ennek gyökei a megoldóképletből: '+rootsHtml(solve(1,b,c))])}
   const k=ri(2,9);
   const hi=t=='x4'?'x^4':'x^3',lo=t=='x4'?'x^2':'x',eq=hi+'-'+k*k+lo+'=0';
   return higher(eq,['-'+k,'0',String(k)],'Emeld ki a lehető legmagasabb hatványt!',
    ['Kiemelés: '+M(lo+'(x^2-'+k*k+')=0'),'Vagy '+M(lo+'=0')+', vagy '+M('x^2='+k*k)])}
  let y1,y2,cube=false;
  if(d==2){const sqs=[1,4,9,16,25];y1=[pick(sqs),1];y2=pick([[pick(sqs),1],[pick(sqs),1],[-ri(1,9),1]])}
  else{const t=pick(['surd','neg','frac','cube','cube']);
   if(t=='surd'){y1=[pick([2,3,5,6,7,8,10,12]),1];y2=pick([[pick([1,4,9]),1],[-ri(1,6),1],[pick([2,3,5,7]),1]])}
   else if(t=='neg'){y1=[-ri(1,9),1];y2=[-ri(1,9),1]}
   else if(t=='frac'){y1=[pick([1,4,9]),1];y2=pick([[1,4],[1,9],[9,4],[4,9]])}
   else{cube=true;y1=[pick([1,8,27,-1,-8,-27,64]),1];y2=[pick([1,8,27,-1,-8,-27]),1]}}
  if(y1[0]/y1[1]==y2[0]/y2[1])return;
  const a=y1[1]*y2[1],b=-(y1[0]*y2[1]+y2[0]*y1[1]),c=y1[0]*y2[0];
  if(!b)return;
  const hp=cube?'x^6':'x^4',lp=cube?'x^3':'x^2';
  const eq=terms([[a,hp],[b,lp],[c,'']])+'=0';
  const yv=[y1,y2].map(q=>rat(q[0],q[1]));
  const roots=cube?sortR([y1,y2].map(q=>String(Math.round(Math.cbrt(q[0]))))):sortR([].concat(fromSquare(y1),fromSquare(y2)));
  const back=[y1,y2].map((q,i)=>{const L=cube?[String(Math.round(Math.cbrt(q[0])))]:fromSquare(q);
    return M(lp+'='+yv[i])+' → '+(L.length?rootsHtml(L):'nincs valós megoldás')});
  return higher(eq,roots,'Vezess be új ismeretlent: <span class="m"><i>y</i> = <i>x</i><sup>'+(cube?3:2)+'</sup></span>. Így <i>y</i>-ra másodfokú egyenletet kapsz.',
   ['Új ismeretlen: <span class="m"><i>y</i> = <i>x</i><sup>'+(cube?3:2)+'</sup></span>, így '+(a==1?'':a)+'<i>y</i><sup>2</sup> '+(b<0?'− ':'+ ')+(Math.abs(b)==1?'':Math.abs(b))+'<i>y</i> '+(c<0?'− ':'+ ')+Math.abs(c)+' = 0',
    'Megoldóképlettel: <span class="m"><i>y</i>₁ = '+R(parse(yv[0]))+', <i>y</i>₂ = '+R(parse(yv[1]))+'</span>','Visszahelyettesítés:'].concat(back),
   [y1,y2].map(q=>q[0]/q[1]))})}

/* 7. zárójeles (vagy gyökös) kifejezés helyettesítése */
function g7(d){
 return again(()=>{
  const y1=nz(-8,12),y2=nz(-8,12);if(y1==y2||y1==-y2)return;
  const b=-(y1+y2),c=y1*y2;
  const T2=(u)=>'('+u+')^2'+(b<0?'-':'+')+(Math.abs(b)==1?'':Math.abs(b))+'('+u+')'+(c<0?'-':'+')+Math.abs(c)+'=0';
  const yeq='<span class="m"><i>y</i><sup>2</sup> '+(b<0?'− ':'+ ')+(Math.abs(b)==1?'':Math.abs(b))+'<i>y</i> '+(c<0?'− ':'+ ')+Math.abs(c)+' = 0</span>';
  const ym='<span class="m"><i>y</i>₁ = '+num(Math.min(y1,y2))+', <i>y</i>₂ = '+num(Math.max(y1,y2))+'</span>';
  const mk=(eq,u,roots,back)=>higher(eq,roots,'Ami kétszer szerepel, azt nevezd el <i>y</i>-nak: <span class="m"><i>y</i> = '+R(parse(u))+'</span>. A végén ne felejts visszahelyettesíteni!',
    ['Új ismeretlen: <span class="m"><i>y</i> = '+R(parse(u))+'</span>, így '+yeq,'Megoldóképlettel: '+ym,'Visszahelyettesítés:'].concat(back),[y1,y2]);
  const both=[Math.min(y1,y2),Math.max(y1,y2)];
  const kind=d==1?'lin':d==2?pick(['lin2','lin2','sq']):pick(['quad','quad','root']);
  if(kind=='lin'||kind=='lin2'){
   const m=kind=='lin'?1:pick([2,3]),k=nz(-7,7),u=lin(m,k);
   const roots=sortR(both.map(y=>rat(y-k,m)));
   return mk(T2(u),u,roots,both.map(y=>M(u+'='+y)+' → '+rootsHtml([rat(y-k,m)])))}
  if(kind=='sq'){const k=nz(-6,9),u=lin(1,k,'x^2');
   if(both.some(y=>y-k>0&&!isq(y-k)))return;if(both.every(y=>y-k<0))return;
   const roots=sortR([].concat(...both.map(y=>fromSquare([y-k,1]))));
   return mk(T2(u),u,roots,both.map(y=>{const L=fromSquare([y-k,1]);return M(u+'='+y)+' → '+(L.length?rootsHtml(L):'nincs valós megoldás')}))}
  if(kind=='quad'){const p=nz(-6,6),u=terms([[1,'x^2'],[p,'x']]);
   const D=both.map(y=>p*p+4*y);if(D.some(v=>v>0&&!isq(v)))return;if(D.every(v=>v<0))return;
   const roots=sortR([].concat(...both.map(y=>solve(1,p,-y))));
   return mk(T2(u),u,roots,both.map(y=>{const L=solve(1,p,-y);return M(P(1,p,-y)+'=0')+' → '+(L.length?rootsHtml(L):'nincs valós megoldás')}))}
  if(both[1]<0||both[0]<-6||both[1]>9)return;
  const eq=terms([[1,'x'],[b,'sqrt(x)'],[c,'']])+'=0';
  const roots=sortR(both.filter(y=>y>=0).map(y=>String(y*y)));
  const T=mk(eq,'sqrt(x)',roots,both.map(y=>M('sqrt(x)='+y)+' → '+(y<0?'nincs megoldás, mert a négyzetgyök nem lehet negatív':rootsHtml([String(y*y)]))));
  T.steps.unshift('<b>Kikötés:</b> <span class="m"><i>x</i> ≥ 0</span>');return T})}

/* 8. négyzetgyökös egyenletek */
/* a·x + b ≥ 0 megoldva */
function ineq(a,b){return '<span class="m nw"><i>x</i> '+(a>0?'≥':'≤')+' '+R(parse(rat(-b,a)))+'</span>'}
function cond(e){const p=poly(parse(e));return M(e)+' ≥ 0, azaz '+ineq(p[1],p[0])}
const valueCond=v=>'Feltétel (a négyzetgyök értéke nem negatív): '+cond(v);
function restrictions(eq){
 const L=[];const walk=n=>{if(!n||typeof n!='object')return;if(n.t=='sqrt')L.push(strip(n.a));else{walk(n.a);walk(n.b)}};
 eq.split('=').forEach(s=>walk(parse(s)));
 return L.map(n=>{const p=poly(n),h='<span class="m">'+R(n)+'</span> ≥ 0';
  return '<b>Kikötés:</b> '+h+(p.length==2?', azaz '+ineq(p[1],p[0]):'. Ez másodfokú egyenlőtlenség, ezért a végén behelyettesítéssel ellenőrizzük.')})}
function rootTask(eq,cands,o){
 const [l,r]=eq.split('=').map(s=>comp(parse(s)));
 const good=x=>{const u=l(x),v=r(x);return isFinite(u)&&isFinite(v)&&near(u,v)};
 const all=[...new Set(cands)].sort((a,b)=>a-b);
 const roots=all.filter(good).map(String),fake=all.filter(x=>!good(x));
 const show=v=>{if(!isFinite(v))return 'nem értelmezett';const w=Math.round(v*1000)/1000;return num(w).replace('.',',')};
 const check=all.map(x=>'Ha <span class="m"><i>x</i> = '+num(x)+'</span>: bal oldal '+show(l(x))+', jobb oldal '+show(r(x))+(good(x)?' <b class="ok">✓ jó</b>':' <b class="no">✗ hamis gyök</b>'));
 const traps=fake.length?[{set:all,msg:'Hamis gyököt is beírtál! Négyzetre emelés után minden értéket ellenőrizni kell az eredeti egyenletben.'}]:[];
 return {kind:'roots',cap:'Oldd meg az egyenletet! Ne felejtsd el az ellenőrzést!',eq,roots,fake,traps,
  hint:'Kezdd a kikötéssel! '+o.hint,steps:restrictions(eq).concat(o.steps,all.length?['<b>Ellenőrzés</b> az eredeti egyenletben:<br>'+check.join('<br>')]:[],[done(roots)])}}
const hIso='Előbb rendezd úgy, hogy a gyökös kifejezés egyedül álljon az egyik oldalon, csak utána emelj négyzetre!';
const hSq='Emeld négyzetre mindkét oldalt. A kéttagú oldal négyzeténél a középső tagot se hagyd ki! A végén ellenőrizz.';
function quadSteps(a,b,c){return ['Rendezve: '+M(P(a,b,c)+'=0'),'Megoldóképlettel: '+rootsHtml(solve(a,b,c))]}
function g8(d){
 return again(()=>{
  if(d==1){const t=pick(['plain','plain','plain','shift','shift','shift','shift','neg']);
   const a=pick([1,1,2,3,4,5]),c=ri(1,9),x0=ri(-8,12),b=c*c-a*x0,u=lin(a,b);
   if(Math.abs(b)>60)return;
   if(t=='neg'){const eq='sqrt('+u+')='+(-c);
    return rootTask(eq,[],{hint:'Gondold végig: lehet-e egy négyzetgyök értéke negatív?',steps:['A négyzetgyök értéke sosem negatív, a jobb oldal viszont negatív.']})}
   if(t=='shift'){const k=nz(-8,8);return rootTask('sqrt('+u+')'+(k<0?'-':'+')+Math.abs(k)+'='+(c+k),[x0],{hint:hIso,
     steps:['A gyök egyedül: '+M('sqrt('+u+')='+c),'Négyzetre emelve: '+M(u+'='+c*c)]})}
   return rootTask('sqrt('+u+')='+c,[x0],{hint:'Emeld négyzetre mindkét oldalt, és elsőfokú egyenletet kapsz.',steps:['Négyzetre emelve: '+M(u+'='+c*c)]})}
  if(d==2){const t=pick(['lin','lin','lin','two']);
   if(t=='two'){const a=ri(2,6),c=ri(1,a-1),x0=nz(-9,9),b=nz(-12,12),dd=a*x0+b-c*x0;
    if(!dd||Math.abs(dd)>40)return;const u=lin(a,b),v=lin(c,dd);
    if(a*x0+b<0&&Math.random()<.7)return;
    return rootTask('sqrt('+u+')=sqrt('+v+')',[x0],{hint:'Mindkét oldal gyökös: négyzetre emelés után a gyökjelek eltűnnek. Ellenőrizd, hogy a gyök alatt nem negatív szám áll-e!',
     steps:['Négyzetre emelve: '+M(u+'='+v),'Ebből: <span class="m"><i>x</i> = '+num(x0)+'</span>']})}
   const p=nz(-6,8),c=nz(-7,7),r=ri(-8,12);if(r+c<0)return;const q=(r+c)**2-p*r,s=p-2*c-r;
   if(r==s||Math.abs(q)>40||Math.abs(s)>20)return;if(s+c>=0&&Math.random()<.65)return;
   const u=lin(p,q),v=lin(1,c);
   return rootTask('sqrt('+u+')='+v,[r,s],{hint:hSq,steps:[valueCond(v),'Négyzetre emelve: '+M(u+'=('+v+')^2')].concat(quadSteps(1,2*c-p,c*c-q))})}
  const t=pick(['iso','coef','quad','both']);
  if(t=='iso'){const p=nz(-5,8),k=nz(-7,7),r=ri(-6,14),c=-k;if(r+c<0)return;const q=(r+c)**2-p*r,s=p-2*c-r;
   if(r==s||Math.abs(q)>45||Math.abs(s)>20||!q)return;if(s+c>=0&&Math.random()<.5)return;
   const u=lin(p,q),v=lin(1,c);
   return rootTask('sqrt('+u+')'+(k<0?'-':'+')+Math.abs(k)+'=x',[r,s],{hint:hIso,steps:['A gyök egyedül: '+M('sqrt('+u+')='+v),valueCond(v),'Négyzetre emelve: '+M(u+'=('+v+')^2')].concat(quadSteps(1,2*c-p,c*c-q))})}
  if(t=='coef'){const k=pick([2,3]),c=nz(-9,9),r=ri(-5,15);if(r+c<0||(r+c)%k)return;const q=((r+c)/k)**2-r,s=k*k-2*c-r;
   if(r==s||Math.abs(q)>30||Math.abs(s)>30||!q)return;
   const u=lin(1,q),v=lin(1,c);
   return rootTask(k+'sqrt('+u+')='+v,[r,s],{hint:'Négyzetre emeléskor a gyök előtti szorzót is négyzetre kell emelni!',steps:[valueCond(v),'Négyzetre emelve: '+M(k*k+'('+u+')=('+v+')^2')].concat(quadSteps(1,2*c-k*k,c*c-k*k*q))})}
  const r=nz(-7,7),s=nz(-7,7);if(r==s)return;
  if(t=='quad'){const c=nz(-5,6),p=2*c-r-s,q=r*s+c*c;if(Math.abs(p)>14||Math.abs(q)>45)return;if(r+c<0&&s+c<0)return;
   const u=P(2,p,q),v=lin(1,c);
   return rootTask('sqrt('+u+')='+v,[r,s],{hint:hSq,steps:[valueCond(v),'Négyzetre emelve: '+M(u+'=('+v+')^2')].concat(quadSteps(1,p-2*c,q-c*c))})}
  const m=nz(-5,6),n=ri(-6,15),p=m-r-s,q=n+r*s;if(!n||Math.abs(p)>14||Math.abs(q)>40)return;
  if(m*r+n<0&&m*s+n<0)return;
  const u=P(1,p,q),v=lin(m,n);
  return rootTask('sqrt('+u+')=sqrt('+v+')',[r,s],{hint:'Négyzetre emelés, rendezés, megoldóképlet, ellenőrzés: ebben a sorrendben.',steps:['Négyzetre emelve: '+M(u+'='+v)].concat(quadSteps(1,p-m,q-n))})})}

const GEN=[g1,g2,g3,g4,g5,g6,g7,g8];
/* ---------- elméleti összefoglalók ---------- */
const m=x=>'<span class="m">'+x+'</span>';
const I='<i>x</i>', X2=I+'<sup>2</sup>';
const rule=h=>'<div class="rule prose">'+h+'</div>';
const ex=(t,lines)=>'<div class="ex"><h4>'+t+'</h4>'+lines.map(l=>'<p>'+l+'</p>').join('')+'</div>';
const warn=h=>'<div class="warn"><b>Tipikus hiba:</b> '+h+'</div>';
const rt=x=>K.sqrt(x);
function mini(up,y0,label){ /* kis parabola a diszkriminánshoz */
 return '<figure><svg viewBox="0 -10 100 84" role="img" aria-label="'+label+'"><line x1="4" y1="45" x2="96" y2="45" class="ax"/><path d="M18 '+(y0-36)+' Q50 '+(y0+36)+' 82 '+(y0-36)+'" class="cv"/>'+
  (y0>45?'<circle cx="'+(50-32*Math.sqrt((y0-45)/36))+'" cy="45" r="3.5"/><circle cx="'+(50+32*Math.sqrt((y0-45)/36))+'" cy="45" r="3.5"/>':y0==45?'<circle cx="50" cy="45" r="3.5"/>':'')+'</svg><figcaption>'+label+'</figcaption></figure>'}

const TH=[
/* 1 */ '<p>Hiányos egy másodfokú egyenlet, ha az '+m('<i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0')+' alakból hiányzik a '+m('<i>bx</i>')+' vagy a '+m('<i>c</i>')+' tag. Itt a '+m('<i>bx</i>')+' hiányzik, ezért <b>gyökvonással</b> oldjuk meg.</p>'+
 rule(m(X2+' = <i>d</i>')+'<br>ha '+m('<i>d</i> > 0')+': két megoldás, '+m(I+' = ±'+rt('<i>d</i>'))+'<br>ha '+m('<i>d</i> = 0')+': egy megoldás, '+m(I+' = 0')+'<br>ha '+m('<i>d</i> < 0')+': nincs valós megoldás')+
 ex('Példa',[M('3x^2-27=0'),M('3x^2=27')+' &nbsp;(átrendeztük)',M('x^2=9')+' &nbsp;(osztottunk 3-mal)',m(I+'₁ = −3, &nbsp;'+I+'₂ = 3')])+
 ex('Ha egy zárójel van négyzeten, ne bontsd fel',[M('(x-2)^2=25'),M('x-2=5')+' vagy '+M('x-2=-5'),m(I+'₁ = 7, &nbsp;'+I+'₂ = −3')])+
 warn('az '+M('x^2=9')+' egyenletnek nem csak a 3 a megoldása. A −3 is az, mert '+M('(-3)^2=9')+'.'),
/* 2 */ '<p>Ha a konstans tag hiányzik ('+m('<i>c</i> = 0')+'), akkor minden tagban van '+I+', tehát <b>kiemelhető</b>.</p>'+
 rule('Egy szorzat pontosan akkor 0, ha valamelyik tényezője 0.<br>'+m('<i>A</i> · <i>B</i> = 0 &nbsp;⟺&nbsp; <i>A</i> = 0 vagy <i>B</i> = 0'))+
 ex('Példa',[M('2x^2-10x=0'),M('2x(x-5)=0'),M('2x=0')+' vagy '+M('x-5=0'),m(I+'₁ = 0, &nbsp;'+I+'₂ = 5')])+
 ex('Ha már szorzat áll a bal oldalon és 0 a jobb oldalon, ne bontsd fel',[M('(x+3)(2x-1)=0'),m(I+'₁ = −3, &nbsp;'+I+'₂ = '+frac(1,2))])+
 warn('ha az '+M('x^2=5x')+' egyenletet elosztod '+I+'-szel, csak az '+M('x=5')+' marad meg, az '+M('x=0')+' elveszik. Rendezz 0-ra, és emelj ki!')+
 warn('a szorzatos szabály csak 0-ra igaz. Az '+M('(x+1)(x+2)=6')+' egyenletnél előbb fel kell bontani a zárójeleket.'),
/* 3 */ '<p>Minden másodfokú egyenlet megoldható, ha először ilyen alakra hozzuk: '+m('<i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0')+', ahol '+m('<i>a</i> ≠ 0')+'.</p>'+
 rule('<span class="m big2">'+I+'<sub>1,2</sub> = '+frac('−<i>b</i> ± '+rt('<i>b</i><sup>2</sup> − 4<i>ac</i>'),'2<i>a</i>')+'</span>')+
 '<p>A gyök alatti kifejezés a <b>diszkrimináns</b>: '+m('<i>D</i> = <i>b</i><sup>2</sup> − 4<i>ac</i>')+'. Ez dönti el, hány megoldás van. A grafikonon ez azt jelenti, hányszor metszi vagy érinti a parabola az '+I+' tengelyt.</p>'+
 '<div class="minis">'+mini(1,62,'D > 0: két megoldás')+mini(1,45,'D = 0: egy megoldás')+mini(1,30,'D < 0: nincs megoldás')+'</div>'+
 ex('Példa',[M('2x^2-3x-5=0')+' &nbsp;→&nbsp; '+m('<i>a</i> = 2, <i>b</i> = −3, <i>c</i> = −5'),m('<i>D</i> = (−3)<sup>2</sup> − 4 · 2 · (−5) = 49'),m(I+'<sub>1,2</sub> = '+frac('3 ± 7','4')),m(I+'₁ = −1, &nbsp;'+I+'₂ = '+frac(5,2))])+
 warn('ha '+m('<i>b</i>')+' negatív, akkor '+m('−<i>b</i>')+' pozitív, és '+m('<i>b</i><sup>2</sup>')+' is pozitív. Negatív számot mindig zárójelben helyettesíts be!'),
/* 4 */ '<p>Ha az egyenlet nincs 0-ra rendezve, vagy zárójeleket, törteket tartalmaz, akkor először <b>alakítsd át</b>, és csak utána jöhet a megoldóképlet.</p>'+
 rule('1. törtek eltüntetése (szorzás a közös nevezővel)<br>2. zárójelek felbontása<br>3. mindent az egyik oldalra viszünk, összevonunk<br>4. megoldóképlet (vagy hiányos egyenlet esetén egyszerűbb módszer)')+
 '<p>Ezek kellenek hozzá:</p>'+rule(m('(<i>a</i> + <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> + 2<i>ab</i> + <i>b</i><sup>2</sup>')+'<br>'+m('(<i>a</i> − <i>b</i>)<sup>2</sup> = <i>a</i><sup>2</sup> − 2<i>ab</i> + <i>b</i><sup>2</sup>')+'<br>'+m('(<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>'))+
 ex('Példa',[M('(2x+1)^2-(x-3)(x+3)=7x+12'),M('4x^2+4x+1-(x^2-9)=7x+12'),M('3x^2-3x-2=0'),m(I+'<sub>1,2</sub> = '+frac('3 ± '+rt(33),6))])+
 warn('a mínusz előjel az <b>egész</b> utána álló szorzatra vagy törtre vonatkozik. Bontás után tedd zárójelbe!'),
/* 5 */ '<p>Ha az '+m('<i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = 0')+' egyenlet gyökei '+m(I+'₁')+' és '+m(I+'₂')+', akkor a kifejezés szorzattá alakítható:</p>'+
 rule('<span class="m big2"><i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i> = <i>a</i>('+I+' − '+I+'₁)('+I+' − '+I+'₂)</span>')+
 '<p>Ha csak egy (kétszeres) gyök van: '+m('<i>a</i>('+I+' − '+I+'₁)<sup>2</sup>')+'. Ha nincs gyök, a kifejezés nem bontható elsőfokú tényezőkre.</p>'+
 ex('Példa',[M('2x^2-4x-6'),'Gyökök: '+m(I+'₁ = −1, &nbsp;'+I+'₂ = 3'),M('2x^2-4x-6=2(x+1)(x-3)')])+
 ex('Törtes gyök: az a beszorozható a zárójelbe',[M('2x^2-5x+2=2(x-2)(x-1/2)'),M('2(x-2)(x-1/2)=(x-2)(2x-1)')])+
 '<p><b>Viète-formulák</b> (gyors ellenőrzéshez): '+m(I+'₁ + '+I+'₂ = −'+frac('<i>b</i>','<i>a</i>'))+', &nbsp;'+m(I+'₁ · '+I+'₂ = '+frac('<i>c</i>','<i>a</i>'))+'</p>'+
 warn('lemarad az '+m('<i>a</i>')+' szorzó, vagy rossz az előjel. A −3 gyökhöz '+M('(x+3)')+' tényező tartozik.'),
/* 6 */ '<p>Néhány magasabb fokú egyenlet visszavezethető másodfokúra. Két gyakori eset:</p>'+
 rule('<b>1. Kiemelés:</b> ha minden tagban van '+I+', emeld ki, és használd a szorzatos szabályt.<br><b>2. Új ismeretlen:</b> ha csak '+m(I+'<sup>4</sup>')+' és '+X2+' (vagy '+m(I+'<sup>6</sup>')+' és '+m(I+'<sup>3</sup>')+') szerepel, legyen '+m('<i>y</i> = '+X2)+' (illetve '+m('<i>y</i> = '+I+'<sup>3</sup>')+').')+
 ex('Kiemelés',[M('x^3-x^2-6x=0'),M('x(x^2-x-6)=0'),m(I+'₁ = 0, &nbsp;'+I+'₂ = −2, &nbsp;'+I+'₃ = 3')])+
 ex('Negyedfokú egyenlet',[M('x^4-5x^2+4=0')+', legyen '+m('<i>y</i> = '+X2),m('<i>y</i><sup>2</sup> − 5<i>y</i> + 4 = 0')+' &nbsp;→&nbsp; '+m('<i>y</i>₁ = 1, <i>y</i>₂ = 4'),M('x^2=1')+' → '+m(I+' = ±1')+'; &nbsp;'+M('x^2=4')+' → '+m(I+' = ±2')])+
 '<p>Ha '+m(X2+' = <i>y</i>')+' és '+m('<i>y</i> < 0')+', abból nem lesz valós megoldás. Köbnél más a helyzet: '+M('x^3=-8')+' megoldása '+M('x=-2')+'.</p>'+
 warn('az '+m('<i>y</i>')+' értékeket írod be végeredménynek. Az eredeti kérdés '+I+'-re vonatkozik!'),
/* 7 */ '<p>Ha ugyanaz a kifejezés többször szerepel (egyszer négyzeten, egyszer anélkül), <b>nevezd el '+m('<i>y</i>')+'-nak</b>. Nem kell felbontani a zárójeleket.</p>'+
 rule('1. '+m('<i>y</i>')+' = az ismétlődő kifejezés<br>2. másodfokú egyenlet '+m('<i>y</i>')+'-ra<br>3. visszahelyettesítés, és megoldás '+I+'-re')+
 ex('Zárójeles kifejezés',[M('(2x-1)^2-4(2x-1)-5=0')+', legyen '+m('<i>y</i> = 2'+I+' − 1'),m('<i>y</i><sup>2</sup> − 4<i>y</i> − 5 = 0')+' &nbsp;→&nbsp; '+m('<i>y</i>₁ = −1, <i>y</i>₂ = 5'),M('2x-1=-1')+' → '+M('x=0')+'; &nbsp;'+M('2x-1=5')+' → '+M('x=3')])+
 ex('Gyökös kifejezés',['<b>Kikötés:</b> '+m(I+' ≥ 0'),M('x-sqrt(x)-6=0')+', legyen '+m('<i>y</i> = '+rt(I))+' (ekkor '+m(I+' = <i>y</i><sup>2</sup>')+')',m('<i>y</i><sup>2</sup> − <i>y</i> − 6 = 0')+' &nbsp;→&nbsp; '+m('<i>y</i>₁ = −2, <i>y</i>₂ = 3'),m('<i>y</i> = −2')+' nem lehet (a négyzetgyök nem negatív), '+m('<i>y</i> = 3')+' → '+M('x=9')])+
 warn('a visszahelyettesítés elmarad, vagy csak az egyik '+m('<i>y</i>')+' értékkel történik meg.'),
/* 8 */ '<p>Négyzetgyökös egyenletben az ismeretlen a gyökjel alatt van. A gyököt <b>négyzetre emeléssel</b> tüntetjük el, de előtte jön a kikötés.</p>'+
 '<h4>Kikötés: a feladat legelső lépése</h4>'+
 '<p>Negatív számnak nincs valós négyzetgyöke, ezért mielőtt bármit átalakítanál, írd fel, mely '+I+' értékekre értelmes az egyenlet: <b>a gyök alatti kifejezés nem lehet negatív</b>. Ha több gyökjel van, mindegyikre külön kikötés kell, és egyszerre kell teljesülniük.</p>'+
 rule(m(rt(I+' + 10'))+' &nbsp;→&nbsp; '+m(I+' + 10 ≥ 0')+' &nbsp;→&nbsp; '+m(I+' ≥ −10')+'<br>'+m(rt('5 − 2'+I))+' &nbsp;→&nbsp; '+m('5 − 2'+I+' ≥ 0')+' &nbsp;→&nbsp; '+m(I+' ≤ '+frac(5,2))+'<br><small>Negatív számmal osztva a relációs jel megfordul!</small>')+
 '<h4>A megoldás menete</h4>'+
 rule('1. <b>kikötés</b>: gyök alatt ≥ 0<br>2. a gyökös kifejezés legyen egyedül az egyik oldalon<br>3. feltétel: a másik oldal sem lehet negatív<br>4. mindkét oldalt négyzetre emeljük, és megoldjuk a kapott egyenletet<br>5. összevetjük a kikötéssel és a feltétellel, majd <b>ellenőrzünk az eredeti egyenletben</b>')+
 '<p>A négyzetre emelés nem ekvivalens átalakítás, ezért <b>hamis gyök</b> keletkezhet (mert pl. '+M('(-3)^2=3^2')+'). A kikötés egymagában nem szűri ki: ezért kell a 3. és az 5. lépés is.</p>'+
 ex('Példa egy hamis gyökkel',[M('sqrt(x+10)+2=x'),'<b>Kikötés:</b> '+m(I+' + 10 ≥ 0')+', azaz '+m(I+' ≥ −10'),M('sqrt(x+10)=x-2')+' &nbsp;(a gyök egyedül)','<b>Feltétel:</b> '+m(I+' − 2 ≥ 0')+', azaz '+m(I+' ≥ 2'),M('x+10=x^2-4x+4'),M('x^2-5x-6=0')+' &nbsp;→&nbsp; '+m(I+'₁ = −1, &nbsp;'+I+'₂ = 6'),m(I+' = −1')+': a kikötésnek megfelel, de a feltételnek nem. <b>Hamis gyök.</b>',m(I+' = 6')+': mindkettőnek megfelel, és '+M('sqrt(16)+2=6')+'. <b>Ez a megoldás.</b>'])+
 warn(M('(x-2)^2')+' nem '+M('x^2-4')+'! A középső tag: −4'+I+'.'),
/* 9 */ '<p>Itt minden témából kapsz feladatot, neked kell felismerni a módszert. Ezen a sorrenden menj végig:</p>'+
 rule('<b>Gyök alatt van az '+I+'?</b> Kikötés, gyök egyedül, négyzetre emelés, ellenőrzés.<br><b>Ismétlődik egy kifejezés, vagy 4. (6.) fokú?</b> Új ismeretlen: '+m('<i>y</i>')+'.<br><b>Minden tagban van '+I+'?</b> Kiemelés.<br><b>Szorzat = 0?</b> Tényezőnként 0.<br><b>Nincs '+I+'-es tag?</b> Gyökvonás.<br><b>Egyébként:</b> 0-ra rendezés, megoldóképlet.')
];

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

/* ---------- előnézet: hogyan értelmezi a program a beírt választ ---------- */
function preview(s,fact){
 if(fact)return R(parse(s));
 if(/^nincs/i.test(s))return 'nincs valós megoldás';
 s=s.toLowerCase().replace(/[{}]/g,'').replace(/x\s*_?[1-4₁₂₃₄]?\s*=/g,';').replace(/\bvagy\b|\bés\b|,(?=\s)/g,';');
 const parts=s.split(';').map(q=>q.trim()).filter(Boolean);
 return parts.map(q=>q[0]=='±'?'±'+R(parse(q.slice(1))):R(parse(q.replace(/±/g,'+')))).join('; &nbsp;');
}
/* ---------- feladat egységes formában ---------- */
function make(gi,level){
 const T=GEN[gi](level),f=T.kind=='fact';
 return{type:'text',key:T.eq||T.expr,cap:T.cap,q:M(T.eq||T.expr),
  input:f?{label:'A szorzatalak',placeholder:'pl. 2(x-1)(x+3)',keys:[['x','x'],['²','^2'],['(','('],[')',')'],['+','+'],['−','-'],['/','/'],['⌫','⌫']]}
   :{label:'Megoldás (több értéket pontosvesszővel válassz el, pl. −2; 5)',placeholder:'pl. -2; 5/3',keys:[[';','; '],['−','-'],['/','/'],['√','√'],['(','('],[')',')'],['±','±'],['⌫','⌫']],extra:[['nincs megoldás','nincs']]},
  preview:s=>preview(s,f),
  check:s=>{const j=f?judgeFact(s,T):judgeRoots(s,T);return j.ok?{ok:true}:{msg:j.msg}},
  answer:f?M(T.ans):rootsHtml(T.roots),expected:f?T.ans:(T.roots.length?T.roots.join('; '):'nincs'),
  hint:T.hint,steps:T.steps,extra:T.graph?graph(T.graph):'',
  tags:[...(T.fake&&T.fake.length?['fake']:[]),...(!f&&!T.roots.length?['none']:[])]};
}
const TOPICS=[
 ['t1','🌱','Hiányos egyenlet: gyökvonás','3x^2-27=0'],
 ['t2','🧲','Hiányos egyenlet: kiemelés, szorzat','x^2-5x=0'],
 ['t3','🧮','Megoldóképlet','2x^2-3x-5=0'],
 ['t4','🧹','Megoldóképlet rendezéssel','(x+2)^2=3x+10'],
 ['t5','✂️','Gyöktényezős alak','x^2-x-6'],
 ['t6','🪜','Magasabb fokú egyenletek','x^4-5x^2+4=0'],
 ['t7','🎭','Új ismeretlen bevezetésével megoldható','(x-1)^2-3(x-1)=4'],
 ['t8','🌳','Négyzetgyökös egyenletek','sqrt(x+10)=x-2'],
 ['t9','🎲','Vegyes feladatok','']];
K.app({
 id:'gyokkereso',title:'Gyökkereső',grade:10,icon:'🔍',subtitle:'másodfokú egyenletek',
 intro:'Gyakorold a másodfokú és a másodfokúra visszavezethető egyenletek megoldását! A megoldást pontos alakban (egész, tört vagy gyökös kifejezés) írd be; minden feladathoz levezetés és grafikon is tartozik.',
 legacy:{key:'gyokkereso-v1',xp:o=>o.xp},
 ranks:['Újonc','Gyökkereső','Rendező','Képletmester','Diszkrimináns-detektív','Másodfokú nagymester'],
 groups:[{name:'Alapok',topics:['t1','t2']},{name:'Megoldóképlet és szorzatalak',topics:['t3','t4','t5']},{name:'Visszavezethető egyenletek',topics:['t6','t7','t8']},{name:'Dolgozat előtt',topics:['t9']}],
 topics:TOPICS.map(([id,icon,name,eg],i)=>({id,icon,name,example:eg?M(eg):'',theory:TH[i],mix:id=='t9',gen:id=='t9'?undefined:l=>make(i,l)})),
 badges:[
  {id:'fake',icon:'🕵️',name:'Hamisgyök-leleplező',desc:'Oldj meg elsőre 5 olyan egyenletet, amelyben hamis gyök van.',val:S=>S.tag('fake'),goal:5},
  {id:'none',icon:'🕳️',name:'Üres halmaz',desc:'Ismerd fel elsőre 5-ször, hogy nincs megoldás.',val:S=>S.tag('none'),goal:5},
  {id:'t12',icon:'🧩',name:'Hiánypótló',desc:'Szerezd meg mindkét hiányos egyenletes téma összes csillagát.',val:S=>S.stars('t1')+S.stars('t2'),goal:6},
  {id:'t34',icon:'🧮',name:'Képletvirtuóz',desc:'Szerezd meg mindkét megoldóképletes téma összes csillagát.',val:S=>S.stars('t3')+S.stars('t4'),goal:6},
  {id:'t678',icon:'🎭',name:'Átváltoztató',desc:'Szerezd meg a visszavezethető egyenletek mindhárom témájának összes csillagát.',val:S=>S.stars('t6')+S.stars('t7')+S.stars('t8'),goal:9}]
});
})();
