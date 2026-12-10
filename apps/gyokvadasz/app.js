/* Gyökvadász – 10. évfolyam: a négyzetgyök fogalma és azonosságai, gyöktelenítés.
   Feleletválasztós feladatok számokkal és betűs kifejezésekkel, három szinten. */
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

const gN=m0=>{const nm=isN(m0,.5),t=nm?tier([[4],[3,4],[5,3]]):tier([[0,1,2],[2,6],[7,8,6]]),a=R(2,7),x2=pw('x',2);
 if(t==0)return mk(`(x+${a})<sup>2</sup> =`,`${x2}+${2*a}x+${a*a}`,[`${x2}+${a*a}`,`${x2}+${2*a}x−${a*a}`,`${x2}+${a}x+${a*a}`,`${x2}+${2*a}x+${a}`],'(a+b)² = a² + 2ab + b² – a középső tagot ne felejtsd el!');
 if(t==1)return mk(`(x−${a})<sup>2</sup> =`,`${x2}−${2*a}x+${a*a}`,[`${x2}−${a*a}`,`${x2}+${2*a}x+${a*a}`,`${x2}−${2*a}x−${a*a}`,`${x2}−${a}x+${a*a}`],'(a−b)² = a² − 2ab + b²; az utolsó tag mindig pozitív.');
 if(t==2)return mk(`(x+${a})(x−${a}) =`,`${x2}−${a*a}`,[`${x2}+${a*a}`,`${x2}−${2*a}x+${a*a}`,`${x2}−${2*a}`,`${x2}+${2*a}x−${a*a}`],'(a+b)(a−b) = a² − b²; a középső tagok kiesnek.');
 if(t==6){const a=R(2,4),b=R(1,5);return mk(`(${a}x+${b})<sup>2</sup> =`,`${a*a}${x2}+${2*a*b}x+${b*b}`,[`${a*a}${x2}+${b*b}`,`${a}${x2}+${2*a*b}x+${b*b}`,`${a*a}${x2}+${a*b}x+${b*b}`,`${a*a}${x2}+${2*a*b}x−${b*b}`],'Az első tagot is négyzetre kell emelni: (ax)² = a²x². A középső tag 2·ax·b.')}
 if(t==7)return mk(`(${sq('x')}+${sq('y')})<sup>2</sup> =${cd('x, y ≥ 0')}`,`x+y+2${sq('xy')}`,['x+y',`x+y+${sq('xy')}`,`x+y+2${sq('x+y')}`,`x+y−2${sq('xy')}`],`(${sq('x')})² = x, (${sq('y')})² = y, a kétszeres szorzat 2${sq('x')}${sq('y')} = 2${sq('xy')}.`);
 if(t==8)return mk(`(${sq('x')}+${sq('y')})(${sq('x')}−${sq('y')}) =${cd('x, y ≥ 0')}`,'x−y',['x+y','xy','y−x',sq('x−y')],'(a+b)(a−b) = a² − b², itt a = √x, b = √y.');
 if(t==3){const m=pick(SF),n=R(1,3),p=pick([1,-1]),sg=p>0?'+':'−',op=p>0?'−':'+',S=m+n*n;return mk(`(${sq(m)} ${sg} ${n})<sup>2</sup> =`,`${S}${sg}${2*n}${sq(m)}`,[`${S}`,`${S}${op}${2*n}${sq(m)}`,`${S}${sg}${n}${sq(m)}`,`${S+n}${sg}${2*n}${sq(m)}`],`(${sq(m)})² = ${m}, a kétszeres szorzat: 2·${sq(m)}·${n} = ${2*n}${sq(m)}.`)}
 const [p,q]=sh(SF).slice(0,2).sort((x,y)=>y-x);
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

/* ---- betűs feladatok (a változók nemnegatívak, a nevezők nem nullák) ---- */
const gFb=()=>{const t=tier([[0,2],[1,3],[4,1,3]]);
 if(t==0)return mk(`Ha x ≥ 0, akkor ${sq(pw('x',2))} =`,'x',['−x','±x',pw('x',2),'nem értelmezhető'],'Nemnegatív x esetén x² gyöke x.');
 if(t==1)return mk(`Ha x < 0, akkor ${sq(pw('x',2))} =`,'−x',['x','±x',pw('x',2),'nem értelmezhető'],'A gyök nemnegatív, x viszont negatív, ezért az eredmény a nemnegatív −x (azaz |x|).');
 if(t==2)return mk(`Ha x ≥ 0, akkor (${sq('x')})<sup>2</sup> =`,'x',[sq('x'),'2x',pw('x',2),'−x'],'(√a)² = a, ha a ≥ 0.');
 if(t==3){const k=R(2,9);return mk(`Mely x értékekre értelmezett a ${sq('x−'+k)} kifejezés a valós számok körében?`,`x ≥ ${k}`,[`x > ${k}`,`x ≤ ${k}`,`x ≥ −${k}`,`x < ${k}`],`A gyökjel alatt nemnegatív szám állhat: x − ${k} ≥ 0, vagyis x ≥ ${k}.`)}
 return mk(`Ha x, y > 0, akkor ${sq(fr(pw('x',2),pw('y',2)))} =`,fr('x','y'),[fr(pw('x',2),pw('y',2)),fr('x',pw('y',2)),fr(pw('x',2),'y'),fr('y','x')],'Törtből a számlálóból és a nevezőből is gyököt vonunk: √(x²) = x, √(y²) = y.')};
const gAb=()=>{const t=tier([[1],[0,2],[3,0]]);
 if(t==0){const n=pick([2,3,5]),m=R(2,4);return mk(`${sq(n+'x')} · ${sq(n*m*m+'x')} =${cd('x ≥ 0')}`,`${n*m}x`,[`${n*m}${sq('x')}`,`${n*m*m}x`,sq(`${n*m}x`),`${n*n*m}x`],`√(${n}x·${n*m*m}x) = √(${n*n*m*m}x²) = ${n*m}x.`)}
 if(t==1)return mk(`${sq('x')} · ${sq('y')} =${cd('x, y ≥ 0')}`,sq('xy'),[sq('x+y'),'xy',`${sq('x')}+${sq('y')}`,sq('x−y')],'√a·√b = √(a·b), ha a, b ≥ 0.');
 if(t==2){const q=pick([2,3,5,6,7]),m=pick([2,3,5,6,7,4,9]);return mk(`${fr(sq(q*m+'x'),sq(q+'x'))} =${cd('x > 0')}`,rt(m),[String(m),rt(m+1),sq(m+'x'),rt(q*m)],`√a/√b = √(a/b): az x-szel és a ${q}-val egyszerűsíthetünk, marad ${sq(m)}.`)}
 return mk(`Melyik egyenlőség HAMIS?${cd('x, y > 0')}`,`${sq('x+y')} = ${sq('x')}+${sq('y')}`,[`${sq('xy')} = ${sq('x')}·${sq('y')}`,`${sq(fr('x','y'))} = ${fr(sq('x'),sq('y'))}`,`(${sq('x')})<sup>2</sup> = x`],'Összegből nem lehet tagonként gyököt vonni: √(x+y) ≠ √x + √y.')};
const gKb=()=>{const t=tier([[0],[1,2],[3,1]]);
 if(t==0)return mk(`${sq(pw('x',2)+'y')} =${cd('x, y ≥ 0')}`,`x${sq('y')}`,[`${pw('x',2)}${sq('y')}`,sq('xy'),`2x${sq('y')}`,`x${sq('2y')}`],'x²y = x²·y, és az x² gyöke, x kerül a gyökjel elé.');
 if(t==1){const n=pick(SF),k=R(2,7);return mk(`${sq(`${k*k*n}${pw('x',2)}`)} =${cd('x ≥ 0')}`,`${k}x${sq(n)}`,[`${k}${pw('x',2)}${sq(n)}`,`${k*k}x${sq(n)}`,`${k+1}x${sq(n)}`,`${k}x${sq(n*k)}`],`${k*k*n}x² = ${k*k}·x²·${n}, ezért a gyök ${k}x${sq(n)}.`)}
 if(t==2)return mk(`${sq(pw('x',3))} =${cd('x ≥ 0')}`,`x${sq('x')}`,[pw('x',2),`${pw('x',2)}${sq('x')}`,sq('x'),`2x${sq('x')}`],'x³ = x²·x, ezért √(x³) = x√x.');
 const k1=R(2,4),k2=k1+R(1,2);return mk(`${sq(`${k1*k1}x`)}+${sq(`${k2*k2}x`)} =${cd('x ≥ 0')}`,`${k1+k2}${sq('x')}`,[`${k1*k2}${sq('x')}`,sq(`${k1*k1+k2*k2}x`),`${k1+k2}x`,`${k1+k2+1}${sq('x')}`],`Egyszerűsítés után ${k1}${sq('x')} + ${k2}${sq('x')}: a hasonló gyökök együtthatói összeadódnak.`)};
const gBb=()=>{const t=tier([[0],[1],[2,1]]);
 if(t==0)return mk(`x${sq('y')} =${cd('x, y ≥ 0')}`,sq(pw('x',2)+'y'),[sq('xy'),sq('x+y'),sq('x'+pw('y',2)),sq('2xy')],'A gyökjel elé írt x négyzetre emelve kerül a gyökjel alá: x√y = √(x²y).');
 if(t==1){const k=R(2,6),n=pick(SF);return mk(`${k}x${sq(n)} =${cd('x ≥ 0')}`,sq(`${k*k*n}${pw('x',2)}`),[sq(`${k*n}x`),sq(`${k*k*n}x`),sq(`${k*n}${pw('x',2)}`),sq(`${k*k+n}${pw('x',2)}`)],`A ${k}x négyzetre emelve ${k*k}x², ezért ${k}x${sq(n)} = ${sq(`${k*k*n}x<sup>2</sup>`)}.`)}
 return mk(`x${sq('x')} =${cd('x ≥ 0')}`,sq(pw('x',3)),[sq(pw('x',2)),sq('2x'),sq(pw('x',4)),sq('x')],'x√x = √(x²·x) = √(x³).')};
const gEb=()=>{const t=tier([[1],[0],[2]]);
 if(t==0)return mk(`${fr('x',sq('y'))} =${cd('y > 0')}`,fr(`x${sq('y')}`,'y'),[`x${sq('y')}`,fr(sq('y'),'x'),fr(`x${sq('y')}`,pw('y',2)),fr(`y${sq('x')}`,'x')],`Bővíts ${sq('y')}-nal: ${fr('x',sq('y'))}·${fr(sq('y'),sq('y'))} = ${fr(`x${sq('y')}`,'y')}.`);
 if(t==1){const k=R(2,9);return mk(`${fr(k,sq('x'))} =${cd('x > 0')}`,fr(`${k}${sq('x')}`,'x'),[`${k}${sq('x')}`,fr(sq('x'),k),fr(`${k}${sq('x')}`,pw('x',2)),fr(`${k}${sq('x')}`,`${k}x`)],`Bővíts ${sq('x')}-szel: a nevező ${sq('x')}·${sq('x')} = x lesz.`)}
 return mk(`${fr(sq('x'),sq('y'))} =${cd('x ≥ 0, y > 0')}`,fr(sq('xy'),'y'),[fr(sq('x'),'y'),fr(sq('xy'),pw('y',2)),fr(`y${sq('x')}`,'x'),fr(sq('xy'),'x')],`Bővíts ${sq('y')}-nal: a számláló ${sq('x')}·${sq('y')} = ${sq('xy')}, a nevező y.`)};
const gGb=()=>{const k=LVL==1?1:R(1,3),mi=Math.random()<.5,sg=mi?'+':'−',op=mi?'−':'+';
 if(LVL<3){const n=R(1,3),N=n*n;
  return mk(`${fr(k,sq('x')+(mi?'−':'+')+n)} =${cd('x ≥ 0, a nevező ≠ 0')}`,fr(nk(k,sq('x')+sg+n),`x−${N}`),[fr(nk(k,sq('x')+op+n),`x−${N}`),fr(nk(k,sq('x')+sg+n),`x+${N}`),fr(nk(k,sq('x')+sg+n),`x−${n}`),fr(nk(k,sq('x')+sg+n),`${N}−x`)],`Bővíts a konjugálttal (${sq('x')}${sg}${n}): az új nevező (${sq('x')})² − ${n}² = x − ${N}.`)}
 return mk(`${fr(k,sq('x')+(mi?'−':'+')+sq('y'))} =${cd('x, y ≥ 0, a nevező ≠ 0')}`,fr(nk(k,sq('x')+sg+sq('y')),'x−y'),[fr(nk(k,sq('x')+op+sq('y')),'x−y'),fr(nk(k,sq('x')+sg+sq('y')),'x+y'),fr(nk(k,sq('x')+sg+sq('y')),sq('x−y')),fr(nk(k,sq('x')+sg+sq('y')),'y−x')],`Bővíts a konjugálttal (${sq('x')}${sg}${sq('y')}): az új nevező x − y.`)};
const gF=m=>isN(m,.7)?gFn():gFb(),gA=m=>isN(m,.7)?gAn():gAb(),gK=m=>isN(m,.7)?gKn():gKb(),gB=m=>isN(m,.7)?gBn():gBb(),gE=m=>isN(m,.7)?gEn():gEb(),gG=m=>isN(m,.7)?gGn():gGb();

const F=x=>`<div class="rule">${x}</div>`,W=x=>`<div class="warn">${x}</div>`;
const TOP=[
{id:'hat',ic:'⚡',nm:'Hatványozás azonosságai',g:gH,th:`<h3>Azonos alapú hatványok</h3>${F(`a<sup>n</sup> · a<sup>m</sup> = a<sup>n+m</sup> &nbsp; | &nbsp; ${fr('a<sup>n</sup>','a<sup>m</sup>')} = a<sup>n−m</sup> (a≠0) &nbsp; | &nbsp; (a<sup>n</sup>)<sup>m</sup> = a<sup>n·m</sup>`)}<h3>Azonos kitevőjű hatványok</h3>${F(`(a·b)<sup>n</sup> = a<sup>n</sup>·b<sup>n</sup> &nbsp; | &nbsp; (${fr('a','b')})<sup>n</sup> = ${fr('a<sup>n</sup>','b<sup>n</sup>')} (b≠0)`)}<p>Példa: x<sup>5</sup>·x<sup>2</sup> = x<sup>7</sup>, (x<sup>3</sup>)<sup>4</sup> = x<sup>12</sup>, (2x)<sup>3</sup> = 8x<sup>3</sup>, ${fr('x<sup>6</sup>','x<sup>2</sup>')} = x<sup>4</sup>, ${fr('2<sup>5</sup>','2<sup>2</sup>')} = 2<sup>3</sup> = 8.</p>${W('Gyakori hiba: szorzásnál a kitevőket összeadjuk, hatványozásnál szorozzuk. Szorzat hatványozásánál a számot is hatványozni kell: (2x)³ ≠ 2x³.')}`},
{id:'nev',ic:'🧮',nm:'Nevezetes azonosságok',g:gN,th:`${F(`(a+b)² = a² + 2ab + b² <br>(a−b)² = a² − 2ab + b² <br>(a+b)(a−b) = a² − b²`)}<h3>Gyökös példák</h3><p>(${sq(3)}+1)² = 3 + 2${sq(3)} + 1 = 4 + 2${sq(3)}</p><p>(${sq(5)}+${sq(2)})(${sq(5)}−${sq(2)}) = 5 − 2 = 3</p><p>Betűs példa (x, y ≥ 0): (${sq('x')}+${sq('y')})² = x + y + 2${sq('xy')}; &nbsp; (${sq('x')}+${sq('y')})(${sq('x')}−${sq('y')}) = x − y.</p>${W('A (√a)² = a miatt a négyzetre emelés után a gyök eltűnik; a kétszeres szorzat (2ab) viszont gyökös marad. Az összeg és különbség szorzata gyöktelen!')}`},
{id:'fog',ic:'🌱',nm:'A négyzetgyök fogalma',g:gF,th:`<p>Az <b>a ≥ 0</b> szám négyzetgyöke az a <b>nemnegatív</b> szám, amelynek négyzete a.</p>${F(`${sq('a')} ≥ 0 &nbsp; | &nbsp; (${sq('a')})² = a (a≥0) &nbsp; | &nbsp; ${sq('a²')} = |a|`)}<p>Példa: ${sq(49)} = 7, ${sq('(−5)<sup>2</sup>')} = ${sq(25)} = 5, ${sq(fr(9,16))} = ${fr(3,4)}.</p><p>Betűs kifejezésekkel: ${sq('x²')} = |x|, tehát ha x ≥ 0, akkor ${sq('x²')} = x; ha x < 0, akkor ${sq('x²')} = −x. A ${sq('x')} csak x ≥ 0 esetén értelmezett.</p>${W(`Negatív számból nincs valós négyzetgyök: ${sq('−4')} nem értelmezhető. A √25 értéke 5 (nem ±5)!`)}`},
{id:'az',ic:'🔗',nm:'Négyzetgyökvonás azonosságai',g:gA,th:`<p>Ha a ≥ 0 és b ≥ 0 (osztásnál b > 0):</p>${F(`${sq('a')}·${sq('b')} = ${sq('a·b')} &nbsp; | &nbsp; ${fr(sq('a'),sq('b'))} = ${sq(fr('a','b'))}`)}<p>Példa: ${sq(2)}·${sq(18)} = ${sq(36)} = 6; &nbsp; ${fr(sq(12),sq(3))} = ${sq(4)} = 2.</p><p>Betűs példa (x, y ≥ 0): ${sq('x')}·${sq('y')} = ${sq('xy')}; &nbsp; ${fr(sq('8x'),sq('2x'))} = ${sq(4)} = 2 (x > 0).</p>${W(`Összegre és különbségre nincs ilyen szabály: ${sq('a+b')} ≠ ${sq('a')}+${sq('b')}. Pl. ${sq('9+16')} = 5, de ${sq(9)}+${sq(16)} = 7.`)}`},
{id:'ki',ic:'⬆️',nm:'Kivitel a gyökjel elé',g:gK,th:`<p>Keresd a gyökjel alatt a legnagyobb négyzetszám osztót:</p>${F(`${sq('k²·n')} = k·${sq('n')}`)}<p>Példa: ${sq(72)} = ${sq('36·2')} = 6${sq(2)}; &nbsp; ${sq(75)} = 5${sq(3)}.</p><p>Összevonás: csak <b>hasonló</b> gyököket lehet összeadni: ${sq(8)}+${sq(18)} = 2${sq(2)}+3${sq(2)} = 5${sq(2)}.</p><p>Betűs példa (x, y ≥ 0): ${sq('x²y')} = x${sq('y')}; &nbsp; ${sq('12x²')} = 2x${sq(3)}; &nbsp; ${sq('x³')} = x${sq('x')}.</p>${W(`Gyakori hiba: ${sq(72)} ≠ 36${sq(2)} – a négyzetszám gyöke kerül ki, nem maga a négyzetszám.`)}`},
{id:'be',ic:'⬇️',nm:'Bevitel a gyökjel alá',g:gB,th:`<p>A gyökjel elé írt pozitív szám négyzetre emelve kerül a gyökjel alá:</p>${F(`k·${sq('n')} = ${sq('k²·n')} (k ≥ 0)`)}<p>Példa: 3${sq(5)} = ${sq('9·5')} = ${sq(45)}.</p><p><b>Összehasonlítás:</b> 3${sq(5)} és 2${sq(11)} közül melyik a nagyobb? 3${sq(5)} = ${sq(45)}, 2${sq(11)} = ${sq(44)}, tehát 3${sq(5)} a nagyobb.</p><p>Betűs példa (x, y ≥ 0): x${sq('y')} = ${sq('x²y')}; &nbsp; 3x${sq(2)} = ${sq('18x²')}.</p>${W(`Gyakori hiba: 3${sq(5)} ≠ ${sq(15)} – a 3-at négyzetre kell emelni (9·5).`)}`},
{id:'e1',ic:'✂️',nm:'Gyöktelenítés – egy tag',g:gE,th:`<p>Bővítsd a törtet a nevezőben álló gyökkel:</p>${F(`${fr('a',sq('b'))} = ${fr('a',sq('b'))}·${fr(sq('b'),sq('b'))} = ${fr(`a${sq('b')}`,'b')}`)}<p>Példa: ${fr(6,sq(3))} = ${fr(`6${sq(3)}`,3)} = 2${sq(3)}.</p><p>Ha a nevező p·${sq('b')} alakú, itt is ${sq('b')}-vel bővítünk: ${fr(4,`2${sq(3)}`)} = ${fr(`4${sq(3)}`,6)} = ${fr(`2${sq(3)}`,3)}.</p><p>Betűs példa (y > 0): ${fr('x',sq('y'))} = ${fr(`x${sq('y')}`,'y')}; &nbsp; ${fr(sq('x'),sq('y'))} = ${fr(sq('xy'),'y')} (x ≥ 0).</p>${W('Mindig egyszerűsíts a végén, és ellenőrizd, hogy a nevezőben már nincs gyök.')}`},
{id:'e2',ic:'🪄',nm:'Gyöktelenítés – két tag',g:gG,th:`<p>Bővítsd a nevező <b>konjugáltjával</b> (ugyanaz a két tag, de ellenkező előjellel), és használd az (a+b)(a−b) = a²−b² azonosságot:</p>${F(`${fr(1,`${sq('a')}−b`)} = ${fr(`${sq('a')}+b`,`(${sq('a')}−b)(${sq('a')}+b)`)} = ${fr(`${sq('a')}+b`,'a − b²')}`)}<p>Példa: ${fr(4,`${sq(5)}−1`)} = ${fr(`4(${sq(5)}+1)`,'5−1')} = ${sq(5)}+1.</p><p>Két gyökös tagnál: ${fr(6,`${sq(5)}+${sq(2)}`)} = ${fr(`6(${sq(5)}−${sq(2)})`,'5−2')} = 2${sq(5)}−2${sq(2)}.</p><p>Betűs példa (x ≥ 0, x ≠ 1): ${fr(1,`${sq('x')}−1`)} = ${fr(`${sq('x')}+1`,'x−1')}; &nbsp; ${fr(1,`${sq('x')}−${sq('y')}`)} = ${fr(`${sq('x')}+${sq('y')}`,'x−y')}.</p>${W('A nevezőben az előjelet váltsd meg, a számlálóban pedig a teljes számlálót szorozd (zárójel!).')}`}
];

/* ---------- feladat egységes formában ---------- */
const HINT={hat:'Szorzásnál a kitevők összeadódnak, osztásnál kivonódnak, hatványozásnál szorzódnak.',
 nev:'(a+b)² = a² + 2ab + b², (a−b)² = a² − 2ab + b², (a+b)(a−b) = a² − b²; és (√a)² = a.',
 fog:'A √a az a nemnegatív szám, amelynek négyzete a. Negatív számból nincs valós négyzetgyök.',
 az:'√a·√b = √(ab) és √a / √b = √(a/b), ha a, b ≥ 0. Összegre nincs ilyen szabály!',
 ki:'Keresd a gyökjel alatt a legnagyobb négyzetszám osztót: √(k²·n) = k·√n.',
 be:'A gyökjel elé írt szám négyzetre emelve kerül a gyökjel alá: k·√n = √(k²·n).',
 e1:'Bővítsd a törtet a nevezőben álló gyökkel, majd egyszerűsíts.',
 e2:'Bővítsd a nevező konjugáltjával, és használd az (a+b)(a−b) = a² − b² azonosságot.'};
function make(t,level,mode){
 LVL=level;const r=t.g(mode);
 const prose=/^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(r.q);
 return{type:'choice',key:r.q,cap:prose?'Válaszd ki a helyes választ!':'Válaszd ki a helyes eredményt!',
  q:prose?`<span class="txt">${r.q}</span>`:r.q,options:r.o,answer:r.c,explain:`<p>${r.ex}</p>`};
}
K.app({
 id:'gyokvadasz',title:'Gyökvadász',grade:10,icon:'🌱',subtitle:'négyzetgyökvonás gyakorlása',
 intro:'Gyakorold a négyzetgyökvonást a fogalomtól a gyöktelenítésig! Felül választhatsz: vegyes (főleg számos), csak számos vagy csak betűs feladatok.',
 legacy:{key:'gyokvadasz',xp:o=>o.xp},
 ranks:['Magocska','Hajtás','Csemete','Fiatal fa','Terebélyes tölgy','Gyökmester'],
 modes:[{id:'mix',name:'Vegyes'},{id:'n',name:'Csak számok'},{id:'b',name:'Csak betűs'}],
 modeNote:'Betűs feladatoknál a gyökjel alatti változók nemnegatívak, a nevezők nem nullák.',
 groups:[{name:'Ismétlés',topics:['hat','nev']},{name:'A négyzetgyök',topics:['fog','az','ki','be']},{name:'Gyöktelenítés',topics:['e1','e2']},{name:'Dolgozat előtt',topics:['mix']}],
 topics:[...TOP.map(t=>({id:t.id,icon:t.ic,name:t.nm,hint:HINT[t.id],theory:t.th,gen:(l,m)=>make(t,l,m)})),
  {id:'mix',icon:'🎲',name:'Vegyes kihívás',mix:true,pool:['fog','az','ki','be','e1','e2'],
   theory:'<p>Feladatok a négyzetgyökös témákból vegyesen. Mielőtt választasz, gondold végig:</p><ol><li>Értelmezhető-e a kifejezés (nem negatív-e a gyök alatt)?</li><li>Szorzat vagy hányados gyöke? → azonosságok. Összeg gyöke? → tagonként <b>nem</b> vonható gyök.</li><li>Van négyzetszám osztó? → kivitel a gyökjel elé.</li><li>Gyök van a nevezőben? → gyöktelenítés (egy tagnál a gyökkel, két tagnál a konjugálttal bővíts).</li></ol>'}],
 badges:[{id:'gyt',icon:'🪄',name:'Gyöktelenítő',desc:'Szerezd meg mindkét gyöktelenítéses téma összes csillagát.',val:S=>S.stars('e1')+S.stars('e2'),goal:6}]
});
})();
