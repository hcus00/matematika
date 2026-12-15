/* Négyzetgyök – feladatgenerátorok. Minden generátor {q, c, o, ex} objektumot ad:
   kérdés, helyes válasz, lehetőségek, magyarázat. A számos (…n) és a betűs (…b)
   változatok közül a mód választ; a szint (1–3) a tier() táblázatokon keresztül hat. */
(function () {
'use strict';
let LVL=1;                                    /* az aktuális nehézségi szint (1–3) */
const tier=a=>{const r=a[LVL-1];return r[Math.floor(Math.random()*r.length)]};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],sh=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
const gcd=(a,b)=>b?gcd(b,a%b):a,SF=[2,3,5,6,7,10];
const sq=K.sqrt;
const isN=(m,p)=>m=='n'||(m!='b'&&Math.random()<p),cd=s=>`&nbsp;<small>(${s})</small>`,nk=(k,e)=>k==1?e:`${k}(${e})`;
const fr=K.frac;
const pw=(b,e)=>`${b}<sup>${e}</sup>`;
const term=(c,b)=>(c==1?'':c)+sq(b);
const frm=(c,b,d)=>d==1?term(c,b):fr(term(c,b),d);
const rt=x=>{const s=Math.round(Math.sqrt(x));return s*s==x?''+s:sq(x)};
const mk=(q,c,w,ex)=>{c=String(c);const s=new Set([c]),o=[];for(const x of w.map(String)){if(!s.has(x)){s.add(x);o.push(x)}if(o.length==3)break}return{q,c,o:sh([c,...o]),ex}};

/* ---- feladatgenerátorok ---- */
const gH=m0=>{const nm=isN(m0,.5),t=tier(nm?[[0,1],[2,0,1],[3,2]]:[[0,1],[2,3],[4,3,2]]),b=pick(nm?['2','3','5']:['a','x','b','y']),m=R(2,6),n=R(2,5),P=pw;
 if(t==0)return mk(`${P(b,m)} · ${P(b,n)} =`,P(b,m+n),[P(b,m*n),P(b,m+n+1),P(b,m+n-1),P(b,m-n+1)],'Azonos alapú hatványok szorzásánál a kitevők összeadódnak.');
 if(t==1){const m2=n+R(1,5);return mk(`${fr(P(b,m2),P(b,n))} =`,P(b,m2-n),[P(b,m2+n),P(b,m2*n),P(b,m2-n+1),P(b,m2-n+2)],'Osztásnál a kitevők kivonódnak.')}
 if(t==2)return mk(`(${P(b,m)})<sup>${n}</sup> =`,P(b,m*n),[P(b,m+n),P(b,m*n+1),P(b,m*n-1),P(b,m*n+2)],'Hatvány hatványozásánál a kitevők szorzódnak.');
 if(t==3&&nm){const k=R(2,4),j=k+R(1,2),e=R(2,3);return mk(`(${fr(k,j)})<sup>${e}</sup> =`,fr(k**e,j**e),[fr(k*e,j*e),fr(k**e,j),fr(k,j**e),fr(k**e,j*e)],'Tört hatványozásánál a számlálót és a nevezőt is hatványozzuk.')}
 if(t==3){const k=R(2,4),e=R(2,3);return mk(`(${k}x)<sup>${e}</sup> =`,`${k**e}x<sup>${e}</sup>`,[`${k*e}x<sup>${e}</sup>`,`${k}x<sup>${e}</sup>`,`${k**e}x`,`${k**e}x<sup>${2*e}</sup>`],'Szorzat hatványozásánál mindkét tényezőt hatványozzuk – a számot is!')}
 const k=R(2,4),e=R(2,4);return mk(`(${fr('x',k)})<sup>${e}</sup> =`,fr(P('x',e),k**e),[fr(P('x',e),k*e),fr(P('x',e),k),fr('x',k**e)],'Tört hatványozásánál a számlálót és a nevezőt is hatványozzuk.')};

const gN=m0=>{const nm=isN(m0,.5);if(!nm)return gNb();const t=tier([[4,9],[3,4,9],[5,3,10]]),a=R(2,7),x2=pw('x',2);
 if(t==0)return mk(`(x+${a})<sup>2</sup> =`,`${x2}+${2*a}x+${a*a}`,[`${x2}+${a*a}`,`${x2}+${2*a}x−${a*a}`,`${x2}+${a}x+${a*a}`,`${x2}+${2*a}x+${a}`],'(a+b)² = a² + 2ab + b² – a középső tagot ne felejtsd el!');
 if(t==1)return mk(`(x−${a})<sup>2</sup> =`,`${x2}−${2*a}x+${a*a}`,[`${x2}−${a*a}`,`${x2}+${2*a}x+${a*a}`,`${x2}−${2*a}x−${a*a}`,`${x2}−${a}x+${a*a}`],'(a−b)² = a² − 2ab + b²; az utolsó tag mindig pozitív.');
 if(t==2)return mk(`(x+${a})(x−${a}) =`,`${x2}−${a*a}`,[`${x2}+${a*a}`,`${x2}−${2*a}x+${a*a}`,`${x2}−${2*a}`,`${x2}+${2*a}x−${a*a}`],'(a+b)(a−b) = a² − b²; a középső tagok kiesnek.');
 if(t==6){const a=R(2,4),b=R(1,5);return mk(`(${a}x+${b})<sup>2</sup> =`,`${a*a}${x2}+${2*a*b}x+${b*b}`,[`${a*a}${x2}+${b*b}`,`${a}${x2}+${2*a*b}x+${b*b}`,`${a*a}${x2}+${a*b}x+${b*b}`,`${a*a}${x2}+${2*a*b}x−${b*b}`],'Az első tagot is négyzetre kell emelni: (ax)² = a²x². A középső tag 2·ax·b.')}
 if(t==7)return mk(`(${sq('x')}+${sq('y')})<sup>2</sup> =${cd('x, y ≥ 0')}`,`x+y+2${sq('xy')}`,['x+y',`x+y+${sq('xy')}`,`x+y+2${sq('x+y')}`,`x+y−2${sq('xy')}`],`(${sq('x')})² = x, (${sq('y')})² = y, a kétszeres szorzat 2${sq('x')}${sq('y')} = 2${sq('xy')}.`);
 if(t==8)return mk(`(${sq('x')}+${sq('y')})(${sq('x')}−${sq('y')}) =${cd('x, y ≥ 0')}`,'x−y',['x+y','xy','y−x',sq('x−y')],'(a+b)(a−b) = a² − b², itt a = √x, b = √y.');
 if(t==3){const m=pick(SF),n=R(1,3),p=pick([1,-1]),sg=p>0?'+':'−',op=p>0?'−':'+',S=m+n*n;return mk(`(${sq(m)} ${sg} ${n})<sup>2</sup> =`,`${S}${sg}${2*n}${sq(m)}`,[`${S}`,`${S}${op}${2*n}${sq(m)}`,`${S}${sg}${n}${sq(m)}`,`${S+n}${sg}${2*n}${sq(m)}`],`(${sq(m)})² = ${m}, a kétszeres szorzat: 2·${sq(m)}·${n} = ${2*n}${sq(m)}.`)}
 if(t==9){const m=pick(SF),k=R(1,3),n=R(1,6),K2=k*k*m;return mk(`(${term(k,m)}+${n})(${term(k,m)}−${n}) =`,K2-n*n,[K2+n*n,K2-n,`${K2-n*n}${sq(m)}`,k*m-n*n],`(A+B)(A−B) = A² − B²: (${term(k,m)})² = ${k*k}·${m} = ${K2}, és ${n}² = ${n*n}, így ${K2} − ${n*n} = ${K2-n*n}.`)}
 const [p,q]=sh(SF).slice(0,2).sort((x,y)=>y-x);
 if(t==10)return mk(`(${sq(p)}−${sq(q)})<sup>2</sup> =`,`${p+q}−2${sq(p*q)}`,[`${p-q}`,`${p+q}+2${sq(p*q)}`,`${p+q}−${sq(p*q)}`,`${p-q}−2${sq(p*q)}`],`${p} + ${q} − 2·${sq(p)}·${sq(q)} = ${p+q} − 2${sq(p*q)}`);
 if(t==4)return mk(`(${sq(p)}+${sq(q)})(${sq(p)}−${sq(q)}) =`,p-q,[p+q,p*q,'−'+(p-q),sq(p-q)],'Összeg és különbség szorzata: a² − b², így a gyökök eltűnnek.');
 return mk(`(${sq(p)}+${sq(q)})<sup>2</sup> =`,`${p+q}+2${sq(p*q)}`,[`${p+q}`,`${p+q}+${sq(p*q)}`,`${p+q}+2${sq(p+q)}`,`${p+q}−2${sq(p*q)}`],`${p} + ${q} + 2·${sq(p)}·${sq(q)} = ${p+q} + 2${sq(p*q)}`)};

const gFn=()=>{const t=tier([[0,1],[2,3],[4,2,3]]);
 if(t==0){const k=R(2,15);return mk(`${sq(k*k)} =`,k,['±'+k,k*k,'−'+k,k+1],'A √a az a nemnegatív szám, amelynek négyzete a.')}
 if(t==1){const n=R(3,20);return mk(`(${sq(n)})<sup>2</sup> =`,n,[sq(n),2*n,n*n,n-1,n+1],'(√a)² = a, ha a ≥ 0.')}
 if(t==2){const k=R(2,12);return mk(`${sq(`(−${k})<sup>2</sup>`)} =`,k,['−'+k,'±'+k,'nem értelmezhető',k*k],'Előbb négyzetre emelünk: (−k)² = k² pozitív, a gyök pedig nemnegatív: √(k²) = |k|.')}
 if(t==3){const k=R(2,9);return mk('Melyik kifejezés nem értelmezhető a valós számok körében?',sq('−'+k),[sq(k),sq(0),sq(`(−${k})<sup>2</sup>`),sq(k*k)],'Negatív számból nincs valós négyzetgyök. (A 0 és a (−k)² nemnegatív.)')}
 const [a,b]=pick([[1,2],[2,3],[3,4],[3,5],[5,6],[4,5]]);return mk(`${sq(fr(a*a,b*b))} =`,fr(a,b),[fr(a*a,b*b),fr(a,b*b),fr(a*a,b),fr(b,a)],'Törtből a számlálóból és a nevezőből is gyököt vonunk.')};

const gAn=()=>{const t=tier([[0],[1,2],[3,2]]);
 if(t==0){const [p,q]=sh(SF);return mk(`${sq(p)} · ${sq(q)} =`,sq(p*q),[sq(p+q),p*q,`${sq(p)}+${sq(q)}`,sq(Math.abs(p-q))],'√a·√b = √(a·b), ha a, b ≥ 0.')}
 if(t==1){const n=pick([2,3,5,6,7]),m=R(2,4);return mk(`${sq(n)} · ${sq(n*m*m)} =`,n*m,[rt(n*m),n*m*m,n*n*m,n*m+1,n*m-1,2*n*m],`√${n}·√${n*m*m} = √${n*n*m*m} = ${n*m}`)}
 if(t==2){const q=pick([2,3,5,6,7]),m=pick([2,3,4,5,6,9]),p=q*m;return mk(`${fr(sq(p),sq(q))} =`,rt(m),[rt(p-q),rt(p+q),String(m),rt(m+1)],`${fr(sq('a'),sq('b'))} = ${sq(fr('a','b'))}, ezért ${fr(sq(p),sq(q))} = ${sq(fr(p,q))} = ${rt(m)}.`)}
 const s1=pick([4,9,16,25]),s2=pick([36,49,64,81]);
 return mk('Melyik egyenlőség HAMIS?',`${sq(s1+'+'+s2)} = ${sq(s1)}+${sq(s2)}`,[`${sq(s1+'·'+s2)} = ${sq(s1)}·${sq(s2)}`,`${sq(fr(s2,s1))} = ${fr(sq(s2),sq(s1))}`,`${sq(s1)}·${sq(s1)} = ${s1}`],'Összegből nem lehet tagonként gyököt vonni: √(a+b) ≠ √a + √b. Pl. √(9+16) = 5, de √9 + √16 = 7.')};

const gKn=()=>{
 if(LVL<3){const n=pick(SF),k=LVL==1?R(2,5):R(4,9);return mk(`${sq(k*k*n)} =`,term(k,n),[term(k*k,n),term(k+1,n),term(k-1,n),term(2*k,n)],`Keresd a legnagyobb négyzetszám osztót: ${k*k*n} = ${k*k}·${n}, ezért √${k*k*n} = ${k}√${n}.`)}
 const n=pick(SF),k1=R(1,5),k2=k1+R(1,3);
 return mk(`${sq(k1*k1*n)}+${sq(k2*k2*n)} =`,term(k1+k2,n),[term(k1*k2,n),term(k1+k2+1,n),rt(n*(k1*k1+k2*k2)),term(k1+k2-1,n)],`Mindkettőt egyszerűsítsd: ${term(k1,n)} + ${term(k2,n)} – a hasonló gyökök együtthatói összeadódnak.`)};

const gBn=()=>{
 if(LVL<3){const n=pick(SF),k=LVL==1?R(2,5):R(4,9);return mk(`${term(k,n)} =`,sq(k*k*n),[sq(k*n),sq(k+n),sq(k*n*n),sq(k*k+n)],`A szorzót négyzetre emelve kerül a gyökjel alá: ${k}√${n} = √(${k}²·${n}) = √${k*k*n}.`)}
 let a,b,c,d;const B=[2,3,5,6,7,10,11,13];
 do{a=R(2,6);b=pick(B);c=R(2,6);d=pick(B)}while(a*a*b==c*c*d||Math.abs(a*a*b-c*c*d)>14);
 const A=term(a,b),C=term(c,d);return mk(`Melyik nagyobb: ${A} vagy ${C}?`,a*a*b>c*c*d?A:C,[a*a*b>c*c*d?C:A,'egyenlők'],`Vidd be a gyökjel alá: ${A} = ${sq(a*a*b)}, ${C} = ${sq(c*c*d)}.`)};

const gEn=()=>{const b=pick(SF);
 if(LVL<3){const a=LVL==1?pick([1,2,3,5,7]):R(2,12),g=gcd(a,b);return mk(`${fr(a,sq(b))} =`,frm(a/g,b,b/g),[term(a,b),fr(sq(b),a),term(a*b,b),frm(a/g,b,b/g*b)],`Bővíts ${sq(b)}-vel: ${fr(a,sq(b))}·${fr(sq(b),sq(b))} = ${fr(term(a,b),b)}. Utána egyszerűsíts!`)}
 const p=R(1,9),q=R(2,4),g=gcd(p,q*b);
 return mk(`${fr(p,q+sq(b))} =`,frm(p/g,b,q*b/g),[frm(p,b,q),frm(p,b,b),term(p,b),frm(p/g,b,q*b/g*b)],`Bővíts ${sq(b)}-vel: a nevező ${q}·${b} = ${q*b} lesz, a számláló ${term(p,b)}. Utána egyszerűsíts!`)};

const gGn=()=>{
 if(LVL<3){let m,n;do{m=pick([2,3,5,6,7]);n=R(1,2)}while(n*n>=m);
  const d=m-n*n,t=LVL==1?1:R(1,3),k=d*t,mi=Math.random()<.5,sg=mi?'+':'−',op=mi?'−':'+';
  return mk(`${fr(k,sq(m)+(mi?'−':'+')+n)} =`,term(t,m)+sg+t*n,[term(t,m)+op+t*n,term(k,m)+sg+k*n,term(t,m)+sg+t,term(t+1,m)+sg+t*n],`Bővíts a konjugálttal (${sq(m)}${sg}${n}): az új nevező ${m} − ${n*n} = ${d}, utána egyszerűsíts.`)}
 const [p,q]=sh(SF).slice(0,2).sort((x,y)=>y-x),d=p-q,t=R(1,3),k=d*t,mi=Math.random()<.5,sg=mi?'+':'−',op=mi?'−':'+';
 return mk(`${fr(k,sq(p)+(mi?'−':'+')+sq(q))} =`,term(t,p)+sg+term(t,q),[term(t,p)+op+term(t,q),term(k,p)+sg+term(k,q),term(t+1,p)+sg+term(t,q),term(t,p)+sg+term(t+1,q)],`Bővíts a konjugálttal (${sq(p)}${sg}${sq(q)}): az új nevező ${p} − ${q} = ${d}, utána egyszerűsíts.`)};

/* ---- betűs feladatok (a változók nemnegatívak, a nevezők nem nullák) ----
   A betűk és az együtthatók véletlenszerűek, minden szinten több feladattípus van. */
const V1=()=>pick(['x','a','b','y','t','m']),V2=()=>pick([['x','y'],['a','b'],['m','n'],['p','q'],['a','c'],['u','v']]);
const co=(c,s)=>(c==1?'':c)+s;                 /* együttható betű elé: 1·a → a */
const gNb=()=>{const t=tier([[0,1],[2,3,1],[4,5,3,2]]),u=V1(),[a,b]=V2(),mi=Math.random()<.5,sg=mi?'−':'+',op=mi?'+':'−',S=sq;
 if(t==0){const k=R(1,9),K2=k*k,f1=`(${S(u)}+${k})`,f2=`(${S(u)}−${k})`;return mk(`${mi?f2+f1:f1+f2} =${cd(u+' ≥ 0')}`,`${u}−${K2}`,[`${u}+${K2}`,`${u}−${k}`,`${u}−${2*k}${S(u)}+${K2}`,`${K2}−${u}`],`(A+B)(A−B) = A² − B², itt A = ${S(u)}, B = ${k}: (${S(u)})² − ${k}² = ${u} − ${K2}.`)}
 if(t==1)return mk(`(${S(a)}+${S(b)})(${S(a)}−${S(b)}) =${cd(a+', '+b+' ≥ 0')}`,`${a}−${b}`,[`${a}+${b}`,a+b,`${b}−${a}`,S(`${a}−${b}`)],`(A+B)(A−B) = A² − B², itt A = ${S(a)}, B = ${S(b)}.`);
 if(t==2){const k=R(1,6);return mk(`(${S(u)} ${sg} ${k})<sup>2</sup> =${cd(u+' ≥ 0')}`,`${u}${sg}${co(2*k,S(u))}+${k*k}`,[`${u}+${k*k}`,`${u}${op}${co(2*k,S(u))}+${k*k}`,`${u}${sg}${co(k,S(u))}+${k*k}`,`${u}${sg}${co(2*k,S(u))}${sg}${k*k}`],`(A ${sg} B)² = A² ${sg} 2AB + B²: (${S(u)})² = ${u}, a kétszeres szorzat 2·${k}·${S(u)} = ${co(2*k,S(u))}.`)}
 if(t==3)return mk(`(${S(a)} ${sg} ${S(b)})<sup>2</sup> =${cd(a+', '+b+' ≥ 0')}`,`${a}+${b}${sg}2${S(a+b)}`,[`${a}+${b}`,`${a}+${b}${sg}${S(a+b)}`,`${a}+${b}${op}2${S(a+b)}`,`${a}${sg}${b}`],`(${S(a)})² = ${a}, (${S(b)})² = ${b}, a kétszeres szorzat 2${S(a)}${S(b)} = 2${S(a+b)}.`);
 if(t==4){const m=R(2,4),k=R(1,7);return mk(`(${m}${S(u)}+${k})(${m}${S(u)}−${k}) =${cd(u+' ≥ 0')}`,`${m*m}${u}−${k*k}`,[`${m}${u}−${k*k}`,`${m*m}${u}+${k*k}`,`${m*m}${u}−${k}`,`${2*m}${u}−${k*k}`],`(${m}${S(u)})² = ${m*m}${u} – a számot is négyzetre kell emelni! Így ${m*m}${u} − ${k*k}.`)}
 const m=R(2,3),k=R(1,5);return mk(`(${m}${S(u)} ${sg} ${k})<sup>2</sup> =${cd(u+' ≥ 0')}`,`${m*m}${u}${sg}${2*m*k}${S(u)}+${k*k}`,[`${m*m}${u}+${k*k}`,`${m}${u}${sg}${2*m*k}${S(u)}+${k*k}`,`${m*m}${u}${sg}${m*k}${S(u)}+${k*k}`,`${m*m}${u}${op}${2*m*k}${S(u)}+${k*k}`],`(${m}${S(u)})² = ${m*m}${u}, a kétszeres szorzat 2·${m}${S(u)}·${k} = ${2*m*k}${S(u)}.`)};

const gFb=()=>{const t=tier([[0,2],[1,3,2],[4,1,3,0]]),u=V1(),[a,b]=V2(),k=R(2,9),P=pw;
 if(t==0){if(Math.random()<.5)return mk(`Ha ${u} ≥ 0, akkor ${sq(P(u,2))} =`,u,['−'+u,'±'+u,P(u,2),'nem értelmezhető'],`Nemnegatív ${u} esetén ${u}² gyöke ${u}.`);
  return mk(`Ha ${u} ≥ 0, akkor ${sq(k*k+P(u,2))} =`,`${k}${u}`,[`${k*k}${u}`,`−${k}${u}`,`${k}${P(u,2)}`,`${k}${sq(u)}`],`${k*k}${u}² = (${k}${u})², és ${k}${u} ≥ 0, ezért a gyök ${k}${u}.`)}
 if(t==1){if(Math.random()<.5)return mk(`Ha ${u} < 0, akkor ${sq(P(u,2))} =`,'−'+u,[u,'±'+u,P(u,2),'nem értelmezhető'],`A gyök nemnegatív, ${u} viszont negatív, ezért az eredmény a nemnegatív −${u} (azaz |${u}|).`);
  return mk(`Ha ${u} < 0, akkor ${sq(k*k+P(u,2))} =`,`−${k}${u}`,[`${k}${u}`,`±${k}${u}`,`${k*k}${u}`,'nem értelmezhető'],`${sq(k*k+P(u,2))} = |${k}${u}|, és mivel ${u} < 0, ez −${k}${u} (ami pozitív szám!).`)}
 if(t==2){if(Math.random()<.5)return mk(`Ha ${u} ≥ 0, akkor (${sq(u)})<sup>2</sup> =`,u,[sq(u),'2'+u,P(u,2),'−'+u],'(√A)² = A, ha A ≥ 0.');
  return mk(`Ha ${u} ≥ 0, akkor (${k}${sq(u)})<sup>2</sup> =`,`${k*k}${u}`,[`${k}${u}`,`${k*k}${P(u,2)}`,`${2*k}${u}`,`${k*k}${sq(u)}`],`(${k}${sq(u)})² = ${k}²·(${sq(u)})² = ${k*k}${u}.`)}
 if(t==3){const f=R(0,2);
  if(f==0)return mk(`Mely ${u} értékekre értelmezett a ${sq(u+'−'+k)} kifejezés a valós számok körében?`,`${u} ≥ ${k}`,[`${u} > ${k}`,`${u} ≤ ${k}`,`${u} ≥ −${k}`,`${u} < ${k}`],`A gyökjel alatt nemnegatív szám állhat: ${u} − ${k} ≥ 0, vagyis ${u} ≥ ${k}.`);
  if(f==1)return mk(`Mely ${u} értékekre értelmezett a ${sq(k+'−'+u)} kifejezés a valós számok körében?`,`${u} ≤ ${k}`,[`${u} ≥ ${k}`,`${u} < ${k}`,`${u} ≥ −${k}`,`${u} ≤ −${k}`],`${k} − ${u} ≥ 0, vagyis ${u} ≤ ${k}.`);
  const m=R(2,5);return mk(`Mely ${u} értékekre értelmezett a ${sq(m+u+'+'+m*k)} kifejezés a valós számok körében?`,`${u} ≥ −${k}`,[`${u} ≥ ${k}`,`${u} ≥ −${m*k}`,`${u} > −${k}`,`${u} ≤ −${k}`],`${m}${u} + ${m*k} ≥ 0 → ${m}${u} ≥ −${m*k} → ${u} ≥ −${k}.`)}
 if(Math.random()<.5)return mk(`Ha ${a}, ${b} > 0, akkor ${sq(fr(P(a,2),P(b,2)))} =`,fr(a,b),[fr(P(a,2),P(b,2)),fr(a,P(b,2)),fr(P(a,2),b),fr(b,a)],`Törtből a számlálóból és a nevezőből is gyököt vonunk: √(${a}²) = ${a}, √(${b}²) = ${b}.`);
 return mk(`Ha ${u} ≥ 0, akkor ${sq(P(u,4))} =`,P(u,2),[u,P(u,4),P(u,8),`2${u}`],`${u}⁴ = (${u}²)², és ${u}² ≥ 0, ezért √(${u}⁴) = ${u}².`)};

const gAb=()=>{const t=tier([[1,4],[0,2,4],[3,0,2]]),u=V1(),[a,b]=V2();
 if(t==0){const n=pick([2,3,5]),m=R(2,4);return mk(`${sq(n+u)} · ${sq(n*m*m+u)} =${cd(u+' ≥ 0')}`,`${n*m}${u}`,[`${n*m}${sq(u)}`,`${n*m*m}${u}`,sq(n*m+u),`${n*n*m}${u}`],`√(${n}${u}·${n*m*m}${u}) = √(${n*n*m*m}${u}²) = ${n*m}${u}.`)}
 if(t==1)return mk(`${sq(a)} · ${sq(b)} =${cd(a+', '+b+' ≥ 0')}`,sq(a+b),[sq(a+'+'+b),a+b,`${sq(a)}+${sq(b)}`,sq(a+'−'+b)],'√A·√B = √(A·B), ha A, B ≥ 0.');
 if(t==4){const k=pick([2,3,5,6,7]),m=pick([2,3,5,7].filter(x=>x!=k));return mk(`${sq(k+a)} · ${sq(m+b)} =${cd(a+', '+b+' ≥ 0')}`,sq(k*m+a+b),[sq((k+m)+a+b),`${k*m}${sq(a+b)}`,sq(k*m+a+'+'+b),`${sq(k*m)}${a+b}`],`√(${k}${a}·${m}${b}) = √(${k*m}${a}${b}).`)}
 if(t==2){const q=pick([2,3,5,6,7]),m=pick([2,3,5,6,7,4,9]);
  if(Math.random()<.6)return mk(`${fr(sq(q*m+u),sq(q+u))} =${cd(u+' > 0')}`,rt(m),[String(m),rt(m+1),sq(m+u),rt(q*m)],`√A/√B = √(A/B): ${u}-val és ${q}-val egyszerűsítünk, marad ${sq(m)}.`);
  return mk(`${fr(sq(pw(u,3)),sq(u))} =${cd(u+' > 0')}`,u,[sq(u),pw(u,2),pw(u,3),`${u}${sq(u)}`],`${fr(sq(pw(u,3)),sq(u))} = √(${u}³ : ${u}) = √(${u}²) = ${u}.`)}
 const f=R(0,1);
 if(f==0)return mk(`Melyik egyenlőség HAMIS?${cd(a+', '+b+' > 0')}`,`${sq(a+'+'+b)} = ${sq(a)}+${sq(b)}`,[`${sq(a+b)} = ${sq(a)}·${sq(b)}`,`${sq(fr(a,b))} = ${fr(sq(a),sq(b))}`,`(${sq(a)})<sup>2</sup> = ${a}`],`Összegből nem lehet tagonként gyököt vonni: √(${a}+${b}) ≠ √${a} + √${b}.`);
 return mk(`Melyik egyenlőség HAMIS?${cd(a+', '+b+' > 0')}`,`${sq(pw(a,2)+'+'+pw(b,2))} = ${a}+${b}`,[`${sq(pw(a,2)+pw(b,2))} = ${a}${b}`,`${sq(fr(pw(a,2),pw(b,2)))} = ${fr(a,b)}`,`${sq(a)}·${sq(a)} = ${a}`],`√(${a}²+${b}²) ≠ ${a}+${b}: összegből nem lehet tagonként gyököt vonni. Pl. √(3²+4²) = 5, de 3+4 = 7.`)};

const gKb=()=>{const t=tier([[0,4],[1,2,4],[3,1,2]]),u=V1(),[a,b]=V2();
 if(t==0)return mk(`${sq(pw(a,2)+b)} =${cd(a+', '+b+' ≥ 0')}`,`${a}${sq(b)}`,[`${pw(a,2)}${sq(b)}`,sq(a+b),`2${a}${sq(b)}`,`${a}${sq('2'+b)}`],`${a}²${b} = ${a}²·${b}, és ${a}² gyöke, ${a} kerül a gyökjel elé.`);
 if(t==4){const k=R(2,9);return mk(`${sq(k*k+u)} =${cd(u+' ≥ 0')}`,`${k}${sq(u)}`,[`${k*k}${sq(u)}`,`${k}${u}`,sq(k+u),`${k-1}${sq(u)}`],`${k*k}${u} = ${k}²·${u}, ezért a gyök ${k}${sq(u)}.`)}
 if(t==1){const n=pick(SF),k=R(2,7);return mk(`${sq(`${k*k*n}${pw(u,2)}`)} =${cd(u+' ≥ 0')}`,`${k}${u}${sq(n)}`,[`${k}${pw(u,2)}${sq(n)}`,`${k*k}${u}${sq(n)}`,`${k+1}${u}${sq(n)}`,`${k}${u}${sq(n*k)}`],`${k*k*n}${u}² = ${k*k}·${u}²·${n}, ezért a gyök ${k}${u}${sq(n)}.`)}
 if(t==2){const e=pick([3,5]),h=(e-1)/2,k=pick([1,1,2,3]);const L=co(k,'')+(h==1?u:pw(u,h));
  return mk(`${sq((k>1?k*k:'')+pw(u,e))} =${cd(u+' ≥ 0')}`,`${L}${sq(u)}`,[co(k,'')+pw(u,e-1),`${co(k,'')}${pw(u,e-1)}${sq(u)}`,sq(co(k,u)),`${co(k*k,'')}${h==1?u:pw(u,h)}${sq(u)}`],`${u}<sup>${e}</sup> = ${u}<sup>${e-1}</sup>·${u}, és ${u}<sup>${e-1}</sup> gyöke ${h==1?u:pw(u,h)}.`)}
 const k1=R(2,5),k2=R(2,6),mi=k2>k1&&Math.random()<.4,sg=mi?'−':'+',r=mi?k1-k2:k1+k2,rs=r==1?'':r==-1?'−':r<0?'−'+(-r):r;
 return mk(`${sq(`${k1*k1}${u}`)}${sg}${sq(`${k2*k2}${u}`)} =${cd(u+' ≥ 0')}`,`${rs}${sq(u)}`,[`${k1*k2}${sq(u)}`,sq(`${mi?k1*k1-k2*k2:k1*k1+k2*k2}${u}`),`${rs}${u}`,`${mi?k1+k2:k1+k2+1}${sq(u)}`],`Egyszerűsítés után ${k1}${sq(u)} ${sg} ${k2}${sq(u)}: a hasonló gyökök együtthatóival számolunk.`)};

const gBb=()=>{const t=tier([[0,3],[1,3],[2,1,0]]),u=V1(),[a,b]=V2();
 if(t==0)return mk(`${a}${sq(b)} =${cd(a+', '+b+' ≥ 0')}`,sq(pw(a,2)+b),[sq(a+b),sq(a+'+'+b),sq(a+pw(b,2)),sq('2'+a+b)],`A gyökjel elé írt ${a} négyzetre emelve kerül a gyökjel alá: ${a}${sq(b)} = ${sq(pw(a,2)+b)}.`);
 if(t==3){const k=R(2,9);return mk(`${k}${sq(u)} =${cd(u+' ≥ 0')}`,sq(k*k+u),[sq(k+u),sq(2*k+u),sq(k*k+pw(u,2)),`${sq(k*k)}${u}`],`${k} = ${sq(k*k)}, ezért ${k}${sq(u)} = ${sq(k*k+u)}.`)}
 if(t==1){const k=R(2,6),n=pick(SF);return mk(`${k}${u}${sq(n)} =${cd(u+' ≥ 0')}`,sq(`${k*k*n}${pw(u,2)}`),[sq(`${k*n}${u}`),sq(`${k*k*n}${u}`),sq(`${k*n}${pw(u,2)}`),sq(`${k*k+n}${pw(u,2)}`)],`A ${k}${u} négyzetre emelve ${k*k}${u}², ezért ${k}${u}${sq(n)} = ${sq(`${k*k*n}${pw(u,2)}`)}.`)}
 if(Math.random()<.5)return mk(`${u}${sq(u)} =${cd(u+' ≥ 0')}`,sq(pw(u,3)),[sq(pw(u,2)),sq('2'+u),sq(pw(u,4)),sq(u)],`${u}${sq(u)} = √(${u}²·${u}) = √(${u}³).`);
 return mk(`${pw(u,2)}${sq(u)} =${cd(u+' ≥ 0')}`,sq(pw(u,5)),[sq(pw(u,3)),sq(pw(u,4)),sq(pw(u,6)),`${u}${sq(pw(u,3))}`],`${u}² = √(${u}⁴), ezért ${u}²${sq(u)} = √(${u}⁴·${u}) = √(${u}⁵).`)};

const gEb=()=>{const t=tier([[1,3],[0,1,3],[2,4,0]]),u=V1(),[a,b]=V2();
 if(t==0)return mk(`${fr(a,sq(b))} =${cd(b+' > 0')}`,fr(`${a}${sq(b)}`,b),[`${a}${sq(b)}`,fr(sq(b),a),fr(`${a}${sq(b)}`,pw(b,2)),fr(`${b}${sq(a)}`,a)],`Bővíts ${sq(b)}-vel: ${fr(a,sq(b))}·${fr(sq(b),sq(b))} = ${fr(`${a}${sq(b)}`,b)}.`);
 if(t==1){const k=R(2,9);return mk(`${fr(k,sq(u))} =${cd(u+' > 0')}`,fr(`${k}${sq(u)}`,u),[`${k}${sq(u)}`,fr(sq(u),k),fr(`${k}${sq(u)}`,pw(u,2)),fr(`${k}${sq(u)}`,`${k}${u}`)],`Bővíts ${sq(u)}-val: a nevező ${sq(u)}·${sq(u)} = ${u} lesz.`)}
 if(t==3)return mk(`${fr(u,sq(u))} =${cd(u+' > 0')}`,sq(u),[u,fr(sq(u),u),'1',pw(u,2)],`Bővíts ${sq(u)}-val: ${fr(`${u}${sq(u)}`,u)}, és ${u}-val egyszerűsítve ${sq(u)} marad.`);
 if(t==4){const k=R(1,5)*2,m=2;return mk(`${fr(k,`${m}${sq(u)}`)} =${cd(u+' > 0')}`,fr(`${co(k/m,sq(u))}`,u),[fr(`${k}${sq(u)}`,`${m}${u}`),fr(co(k/m,sq(u)),pw(u,2)),co(k/m,sq(u)),fr(co(k,sq(u)),u)],`Bővíts ${sq(u)}-val: ${fr(`${k}${sq(u)}`,`${m}${u}`)}, majd egyszerűsíts ${m}-vel.`)}
 return mk(`${fr(sq(a),sq(b))} =${cd(a+' ≥ 0, '+b+' > 0')}`,fr(sq(a+b),b),[fr(sq(a),b),fr(sq(a+b),pw(b,2)),fr(`${b}${sq(a)}`,a),fr(sq(a+b),a)],`Bővíts ${sq(b)}-vel: a számláló ${sq(a)}·${sq(b)} = ${sq(a+b)}, a nevező ${b}.`)};

const gGb=()=>{const k=LVL==1?1:R(1,3),mi=Math.random()<.5,sg=mi?'+':'−',op=mi?'−':'+',u=V1(),[a,b]=V2();
 if(LVL<3){const n=R(1,4),N=n*n;
  return mk(`${fr(k,sq(u)+(mi?'−':'+')+n)} =${cd(u+' ≥ 0, a nevező ≠ 0')}`,fr(nk(k,sq(u)+sg+n),`${u}−${N}`),[fr(nk(k,sq(u)+op+n),`${u}−${N}`),fr(nk(k,sq(u)+sg+n),`${u}+${N}`),fr(nk(k,sq(u)+sg+n),`${u}−${n}`),fr(nk(k,sq(u)+sg+n),`${N}−${u}`)],`Bővíts a konjugálttal (${sq(u)}${sg}${n}): az új nevező (${sq(u)})² − ${n}² = ${u} − ${N}.`)}
 return mk(`${fr(k,sq(a)+(mi?'−':'+')+sq(b))} =${cd(a+', '+b+' ≥ 0, a nevező ≠ 0')}`,fr(nk(k,sq(a)+sg+sq(b)),`${a}−${b}`),[fr(nk(k,sq(a)+op+sq(b)),`${a}−${b}`),fr(nk(k,sq(a)+sg+sq(b)),`${a}+${b}`),fr(nk(k,sq(a)+sg+sq(b)),sq(`${a}−${b}`)),fr(nk(k,sq(a)+sg+sq(b)),`${b}−${a}`)],`Bővíts a konjugálttal (${sq(a)}${sg}${sq(b)}): az új nevező ${a} − ${b}.`)};
const gF=m=>isN(m,.7)?gFn():gFb(),gA=m=>isN(m,.7)?gAn():gAb(),gK=m=>isN(m,.7)?gKn():gKb(),gB=m=>isN(m,.7)?gBn():gBb(),gE=m=>isN(m,.7)?gEn():gEb(),gG=m=>isN(m,.7)?gGn():gGb();

K.mod.setLevel=l=>{LVL=l};
K.mod.gen={nev:gN,fog:gF,az:gA,ki:gK,be:gB,e1:gE,e2:gG};
})();
