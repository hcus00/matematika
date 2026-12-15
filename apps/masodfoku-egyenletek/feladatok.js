/* Másodfokú egyenletek – feladatgenerátorok (témánként g1…g8, szint: d = 1…3).
   Minden generátor egy feladatleírást ad: egyenlet, pontos gyökök, tipp,
   megoldási lépések, hamis gyökök (négyzetgyökös egyenleteknél). */
(function () {
'use strict';
const {ri,pick,nz}=K;
const {parse,comp,poly,strip,frac,R,M,terms,P,lin,br,num,pn,rat,val}=K.Expr;
const {solve,std,rootsHtml,sameSet,gcd,isq,near}=K.Eq;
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
 if(d==1){const k=ri(1,12),a=ri(2,5);const m=Math.min(k,8);eq=pick(['x^2-'+k*k+'=0','x^2='+k*k,a+'x^2-'+a*m*m+'=0',k*k+'-x^2=0',a+'x^2='+a*m*m,'0='+a*m*m+'-'+a+'x^2'])}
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
  const T2s=(u)=>'('+u+')^2'+(b<0?'-':'+')+(Math.abs(b)==1?'':Math.abs(b))+'('+u+')'+(c<0?'-':'+')+Math.abs(c)+'=0';
  const T2m=(u)=>'('+u+')^2='+(-b<0?'-':'')+(Math.abs(b)==1?'':Math.abs(b))+'('+u+')'+(-c<0?'-':'+')+Math.abs(c);      /* átrendezett alak */
  const T2=Math.random()<.4?T2m:T2s;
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
   return rootTask(Math.random()<.35?c+'=sqrt('+u+')':'sqrt('+u+')='+c,[x0],{hint:'Emeld négyzetre mindkét oldalt, és elsőfokú egyenletet kapsz.',steps:['Négyzetre emelve: '+M(u+'='+c*c)]})}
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

K.mod.GEN=GEN;
})();
