/* Kombi-Kaland – 10. évfolyam: kombinatorika (permutáció, variáció, kombináció)
   Szöveges feladatok számválasszal, valamint típusfelismerő kihívás. */
(function () {
'use strict';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[rnd(0,a.length-1)];
const F=n=>n<=1?1:n*F(n-1),C=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
const fmt=n=>n.toLocaleString('hu-HU');
const bin=K.binom;
const fr=K.frac;
const sl=K.slots;
const dn=n=>Array.from({length:n},(_,i)=>n-i);
const kexp=(n,k)=>`${bin(n,k)} = ${fr(sl(dn(n).slice(0,k)),sl(dn(k)))} = ${fmt(C(n,k))}`;
const NAMES=['Anna','Bence','Csilla','Dani','Emese','Feri','Gréta','Hunor','Ildi','Jani'];

const T={
pn:{n:'Ismétlés nélküli permutáció',ic:'🔀',f:'P<sub>n</sub> = n!',
 th:'<p><b>n különböző elem</b> összes sorrendje (mindet felhasználjuk, a sorrend számít).</p><p>Az első helyre n elem közül választhatunk, a másodikra n−1, … az utolsóra 1: n·(n−1)·…·1 = <b>n!</b> (n faktoriális). Megállapodás: 0! = 1.</p><p class="hint">Példa: 5 barát sorba állása: 5! = 120.</p>'},
pr:{n:'Ismétléses permutáció',ic:'🔤',f:fr('n!','k<sub>1</sub>!·k<sub>2</sub>!·…·k<sub>r</sub>!'),
 th:'<p><b>n elem</b> sorba rendezése, ha vannak egyformák: az egyik fajtából k<sub>1</sub>, a másikból k<sub>2</sub> stb. (k<sub>1</sub>+k<sub>2</sub>+…=n).</p><p>Az egyforma elemek felcserélése nem ad új sorrendet, ezért az n!-t osztjuk az egyformák sorrendjeinek számával.</p><p class="hint">Példa: az ANNA szó betűi: 4!/(2!·2!) = 6.</p>'},
vn:{n:'Ismétlés nélküli variáció',ic:'🥇',f:'V<sub>n</sub><sup>k</sup> = n·(n−1)·…·(n−k+1) = '+fr('n!','(n−k)!'),
 th:'<p>n különböző elemből <b>k darabot választunk úgy, hogy a sorrend számít</b>, és egy elemet legfeljebb egyszer használhatunk.</p><p>Az első helyre n, a másodikra n−1, … a k-adikra n−k+1 lehetőség van.</p><p class="hint">Példa: 10 versenyzőből a dobogó (1., 2., 3.): 10·9·8 = 720.</p>'},
vr:{n:'Ismétléses variáció',ic:'🔁',f:'V<sub>n</sub><sup>k,i</sup> = n<sup>k</sup>',
 th:'<p>n féle elemből <b>k helyet töltünk ki, a sorrend számít, és egy elem többször is szerepelhet</b>.</p><p>Minden egyes helyre n lehetőség van, függetlenül a többitől: n·n·…·n = <b>n<sup>k</sup></b>.</p><p class="hint">Példa: 3 jegyű szám az 1,2,3,4 számjegyekből: 4<sup>3</sup> = 64.</p>'},
kn:{n:'Ismétlés nélküli kombináció',ic:'🎯',f:'C<sub>n</sub><sup>k</sup> = '+bin('n','k')+' = '+fr('n!','k!·(n−k)!'),
 th:'<p>n különböző elemből <b>k darabot választunk úgy, hogy a sorrend NEM számít</b> (csak az számít, kik kerülnek be), ismétlés nélkül.</p><p>Ha a sorrend számítana, V<sub>n</sub><sup>k</sup> eset lenne, de minden k elemű csoportot k!-szor számoltunk: ezért osztunk k!-sal. Az '+bin('n','k')+' a <b>binomiális együttható</b> (n alatt a k).</p><p class="hint">Példa: lottó 5 a 90-ből: '+bin(90,5)+' = 43 949 268.</p>'}
};
const TR='<p><b>Tálcás felírás:</b> minden helyhez egy „tálcát” rajzolunk, beleírjuk, hányféle elem kerülhet oda, és a számokat összeszorozzuk.</p><div class="ex-box">';
T.pn.th+=TR+sl([5,4,3,2,1])+' = 120</div>';
T.vn.th+=TR+sl([10,9,8])+' = 720</div>';
T.vr.th+=TR+sl([4,4,4])+' = 64</div>';
T.kn.th+='<p><b>Tálcás felírás:</b> a variációk számát osztjuk a k elem sorrendjeinek számával.</p><div class="ex-box">'+kexp(5,3)+'</div>';
const KEYS=Object.keys(T);

const G={
pn(adv){const n=rnd(adv?5:4,8);
 if(!adv)return{t:'pn',q:pick([`${n} barát sorba áll a mozipénztárnál. Hányféle sorrendben állhatnak?`,`${n} különböző könyvet egymás mellé teszünk a polcon. Hányféleképpen tehetjük ezt meg?`,`Egy ${n} fős osztály ${n} különböző színű zászlót tűz ki egy sorban. Hányféle sorrend lehetséges?`,`${n} diák ül egy padsorban ${n} széken. Hányféle ülésrend lehetséges?`]),a:F(n),e:`<p>Minden helyre eggyel kevesebb elem közül választhatunk:</p><div class="ex-box">${sl(dn(n))} = ${n}! = ${fmt(F(n))}</div>`,h:'Mind a különböző elemet sorba rakjuk, a sorrend számít.'};
 const A=pick(NAMES),B=pick(NAMES.filter(x=>x!==A)),c=rnd(0,2);
 if(c===0)return{t:'pn',q:`${n} fős csoport sorba áll fényképezkedni. ${A} mindig a sor elején áll. Hányféle sorrend lehetséges?`,a:F(n-1),e:`<p>Az első hely adott (1 lehetőség), a többi ${n-1} embert szabadon rendezhetjük:</p><div class="ex-box">${sl([1,...dn(n-1)])} = ${fmt(F(n-1))}</div>`,h:'Kiemelt hely: azt rögzítsd, a többiek sorrendje szabad.'};
 if(c===1)return{t:'pn',q:`${n} ember sorba áll, ${A} és ${B} egymás mellett állnak (bármelyik sorrendben). Hányféle sorrend lehetséges?`,a:2*F(n-1),e:`<p>${A} és ${B} egy „blokkot” alkot, belső sorrendjük 2-féle. A blokkot és a többi ${n-2} embert ${n-1} „elemként” rendezzük:</p><div class="ex-box">${sl([2,...dn(n-1)])} = ${fmt(2*F(n-1))}</div>`,h:'Kezeld a két kiemelt embert egyetlen elemként, de a belső sorrendjüket se felejtsd el.'};
 return{t:'pn',q:`${n} ember sorba áll, a sor két szélén ${A} és ${B} áll (bármelyik sorrendben). Hányféle sorrend lehetséges?`,a:2*F(n-2),e:`<p>A két szélső hely: 2-féle módon foglalhatják el, a köztes ${n-2} helyre a többiek kerülnek:</p><div class="ex-box">${sl([2,...dn(n-2)])} = ${fmt(2*F(n-2))}</div>`,h:'Először a kiemelt helyeket töltsd ki, aztán a többieket.'}},
pr(adv){const pw=()=>pick(['ANNA','BANÁN','LEVEL','KOKOSZ','KARAKTER','MISSISSIPPI','MATEMATIKA','ALMA','ANANÁSZ','KALAPÁCS','SZERENCSE','ABRAKADABRA']);
 const ex=(n,ks)=>`<div class="ex-box">${fr(n+'!',ks.map(k=>k+'!').join('·'))} = ${fmt(F(n)/ks.reduce((p,k)=>p*F(k),1))}</div>`;
 if(adv){const w=pw(),m={};for(const c of w)m[c]=(m[c]||0)+1;const L=pick(Object.keys(m)),first=Math.random()<.5;m[L]--;const ks=Object.values(m).filter(x=>x>0),n=w.length-1,a=F(n)/ks.reduce((p,k)=>p*F(k),1);
  return{t:'pr',q:`Hányféleképpen rendezhetjük sorba a(z) ${w} szó betűit úgy, hogy a ${first?'első':'utolsó'} betű ${L} legyen? (Nem kell, hogy értelmes szó legyen.)`,a,e:`<p>A ${first?'első':'utolsó'} hely adott (${L}), a maradék ${n} betűt rendezzük, az egyformák miatt osztunk:</p>${ex(n,ks)}`,h:'Rögzítsd a kiemelt helyet, a maradék betűk közt viszont még mindig vannak egyformák.'}}
 if(Math.random()<.6){const w=pw(),m={};for(const c of w)m[c]=(m[c]||0)+1;const ks=Object.values(m),a=F(w.length)/ks.reduce((p,k)=>p*F(k),1);
  return{t:'pr',q:`Hányféleképpen rendezhetjük sorba a(z) ${w} szó betűit? (Nem kell, hogy értelmes szó legyen.)`,a,e:`<p>${w.length} betű van, az egyformák felcserélése nem ad új sorrendet, ezért osztunk:</p>${ex(w.length,ks)}`,h:'Vannak egyforma betűk: az ismétlődőkkel osztani kell.'}}
 const r=rnd(2,4),b=rnd(1,3),g=rnd(1,3),n=r+b+g,a=F(n)/(F(r)*F(b)*F(g));
 return{t:'pr',q:`${r} piros, ${b} kék és ${g} zöld golyót sorba rakunk. Az azonos színűek nem különböztethetők meg. Hány különböző sorrend lehetséges?`,a,e:`<p>${n} golyó, az azonos színűek egyformák:</p>${ex(n,[r,b,g])}`,h:'Az azonos színűek egyformák: az egyformák számának faktoriálisával osztunk.'}},
vn(adv){const A=pick(NAMES);
 if(adv){if(Math.random()<.5){const n=rnd(7,15);return{t:'vn',q:`${n} versenyző indul egy futóversenyen, ${A} biztosan megnyeri. Hányféleképpen alakulhat a dobogó (1., 2., 3. hely)?`,a:(n-1)*(n-2),e:`<p>Az 1. hely adott (1 lehetőség), a 2. helyre ${n-1}, a 3. helyre ${n-2} versenyző jöhet szóba:</p><div class="ex-box">${sl([1,n-1,n-2])} = ${(n-1)*(n-2)}</div>`,h:'Kiemelt hely: azt rögzítsd, a többi helyre a maradék elemek közül választ.'}}
  const n=rnd(6,9),k=rnd(2,3),e=Math.floor(n/2),l=dn(n-1).slice(0,k-1),a=l.reduce((p,x)=>p*x,e);
  return{t:'vn',q:`Hány páros ${k} jegyű szám készíthető az 1, 2, …, ${n} számjegyekből, ha egy számjegyet csak egyszer használhatunk fel?`,a,e:`<p>Először az utolsó számjegyet választjuk (${e} páros számjegy van), utána a többi helyre a maradékból:</p><div class="ex-box">${sl([e,...l])} = ${a}</div>`,h:'Kiemelt hely: a kötöttséggel rendelkező (utolsó) helyet töltsd ki először.'}}
 const c=rnd(0,1);if(c===0){const n=rnd(6,14);return{t:'vn',q:`${n} versenyző indul egy futóversenyen. Hányféleképpen alakulhat a dobogó (1., 2. és 3. hely)?`,a:n*(n-1)*(n-2),e:`<p>Az 1. helyre ${n}, a 2.-ra ${n-1}, a 3.-ra ${n-2} versenyző jöhet szóba:</p><div class="ex-box">${sl([n,n-1,n-2])} = ${fmt(n*(n-1)*(n-2))}</div>`,h:'Különböző helyezések, senki nem lehet két helyen: a sorrend számít, ismétlés nincs.'}}
 const n=rnd(5,9),k=rnd(2,4),l=dn(n).slice(0,k),a=l.reduce((p,x)=>p*x,1);
 return{t:'vn',q:`Hány különböző ${k} jegyű szám készíthető az 1, 2, …, ${n} számjegyekből, ha egy számjegyet csak egyszer használhatunk fel?`,a,e:`<p>Minden helyiértékre eggyel kevesebb számjegy közül választhatunk:</p><div class="ex-box">${sl(l)} = ${fmt(a)}</div>`,h:'Más sorrend más szám, de számjegy nem ismétlődhet.'}},
vr(adv){const E=(l,a)=>`<div class="ex-box">${sl(l)} = ${fmt(a)}</div>`;
 if(adv){const c=rnd(0,2);if(c===0){const k=rnd(3,5);return{t:'vr',q:`Hány ${k} jegyű szám írható fel a 0, 1, …, 9 számjegyekkel, ha a számjegyek ismétlődhetnek?`,a:9*10**(k-1),e:`<p>Az első helyen nem állhat 0 (9 lehetőség), a többi helyen bármely számjegy (10):</p>${E([9,...Array(k-1).fill(10)],9*10**(k-1))}`,h:'Kiemelt hely: az első jegy nem lehet 0.'}}
  if(c===1){const n=rnd(3,6),k=rnd(3,5);return{t:'vr',q:`Hány ${k} jegyű szám készíthető az 1, 2, …, ${n} számjegyekből, ha a számjegyek ismétlődhetnek, de a szám első jegye 1?`,a:n**(k-1),e:`<p>Az első hely adott (1 lehetőség), a többi ${k-1} helyre ${n}-féle számjegy kerülhet:</p>${E([1,...Array(k-1).fill(n)],n**(k-1))}`,h:'Kiemelt hely: rögzítsd, a többi hely szabad.'}}
  const k=rnd(3,4),a=9*10**(k-2)*5;return{t:'vr',q:`Hány páratlan ${k} jegyű szám írható fel a 0, 1, …, 9 számjegyekkel, ha a számjegyek ismétlődhetnek?`,a,e:`<p>Az első helyen 9 (nem lehet 0), a középsőkön 10, az utolsón 5 (páratlan) lehetőség van:</p>${E([9,...Array(k-2).fill(10),5],a)}`,h:'Két kiemelt hely van: az első és az utolsó jegy.'}}
 const c=rnd(0,2);if(c===0){const n=rnd(3,6),k=rnd(3,5);return{t:'vr',q:`Hány ${k} jegyű szám készíthető az 1, 2, …, ${n} számjegyekből, ha a számjegyek ismétlődhetnek?`,a:n**k,e:`<p>Mindegyik helyre ${n}-féle számjegy kerülhet:</p>${E(Array(k).fill(n),n**k)}<p>${n}<sup>${k}</sup> = ${fmt(n**k)}</p>`,h:'Minden helyiértékre ugyanannyi lehetőség van, számjegy ismétlődhet.'}}
 if(c===1){const m=rnd(3,4),k=rnd(4,7);return{t:'vr',q:`Egy ${k} kérdéses tesztben mindegyik kérdésre ${m} válaszlehetőség van, és pontosan egy jelölhető meg. Hányféleképpen tölthető ki a teszt?`,a:m**k,e:`<p>Mindegyik kérdésre ${m}-féleképpen válaszolhatunk:</p>${E(Array(k).fill(m),m**k)}<p>${m}<sup>${k}</sup> = ${fmt(m**k)}</p>`,h:'Minden kérdésre egymástól függetlenül választunk.'}}
 const k=rnd(3,5);return{t:'vr',q:`Egy dobókockával ${k}-szor egymás után dobunk. Hány különböző dobássorozat lehetséges?`,a:6**k,e:`<p>Mindegyik dobásnál 6 kimenetel van:</p>${E(Array(k).fill(6),6**k)}<p>6<sup>${k}</sup> = ${fmt(6**k)}</p>`,h:'Minden dobásnál 6 kimenetel van, ismétlődhetnek.'}},
kn(adv){const A=pick(NAMES),B=pick(NAMES.filter(x=>x!==A));
 if(adv){const n=rnd(8,16),k=rnd(3,5),c=rnd(0,2);
  if(c===0)return{t:'kn',q:`${n} tanulóból ${k} fős csapatot választunk. ${A} biztosan tagja a csapatnak. Hányféleképpen választhatjuk ki a csapatot?`,a:C(n-1,k-1),e:`<p>${A} már bent van, a maradék ${n-1} tanulóból még ${k-1} főt választunk:</p><div class="ex-box">${kexp(n-1,k-1)}</div>`,h:'Kiemelt elem: ő biztos, a többiek közül választunk (és a sorrend nem számít).'};
  if(c===1)return{t:'kn',q:`${n} tanulóból ${k} fős csapatot választunk. ${A} nem lehet a csapat tagja. Hányféleképpen választhatjuk ki a csapatot?`,a:C(n-1,k),e:`<p>${A} kiesik, a maradék ${n-1} tanulóból választunk ${k} főt:</p><div class="ex-box">${kexp(n-1,k)}</div>`,h:'Kiemelt elem: ő nem választható, tehát eggyel kevesebb elemből választunk.'};
  return{t:'kn',q:`${n} tanulóból ${k} fős csapatot választunk. ${A} és ${B} mindketten tagjai a csapatnak. Hányféleképpen választhatjuk ki a csapatot?`,a:C(n-2,k-2),e:`<p>Ők ketten már bent vannak, a maradék ${n-2} tanulóból még ${k-2} főt választunk:</p><div class="ex-box">${kexp(n-2,k-2)}</div>`,h:'Két kiemelt elem biztosan bent van, a többiek közül választunk.'}}
 const c=rnd(0,2);if(c===0){const n=rnd(8,16),k=rnd(2,4);return{t:'kn',q:`${n} tanulóból ${k} fős csapatot választunk. Hányféleképpen tehetjük ezt meg?`,a:C(n,k),e:`<p>Ha számítana a sorrend, a variációk számát kapnánk; a ${k} kiválasztott sorrendje (${k}!) azonban nem számít, ezért osztunk:</p><div class="ex-box">${kexp(n,k)}</div>`,h:'A csapatban nincs sorrend, csak az számít, kik kerülnek be.'}}
 if(c===1){const n=rnd(6,20);return{t:'kn',q:`Egy buliban ${n} ember van, és mindenki kezet fog mindenkivel pontosan egyszer. Hány kézfogás történik?`,a:C(n,2),e:`<p>Egy kézfogás egy pár (A–B ugyanaz, mint B–A):</p><div class="ex-box">${kexp(n,2)}</div>`,h:'Egy kézfogás = egy pár; A–B ugyanaz, mint B–A.'}}
 const n=pick([20,30,35,45,90]),k=rnd(2,5);return{t:'kn',q:`Egy játékban ${n} számból ${k}-et húznak ki (a húzás sorrendje nem számít). Hányféle húzási eredmény lehetséges?`,a:C(n,k),e:`<p>A kihúzott számok halmaza számít:</p><div class="ex-box">${kexp(n,k)}</div>`,h:'A kihúzott számok halmaza számít, a sorrendjük nem.'}}
};

/* ---------- nehéz szint (3.): komplementer, összetett feltételek ---------- */
const G3={
pn(){const n=rnd(5,8),A=pick(NAMES),B=pick(NAMES.filter(x=>x!==A));
 if(Math.random()<.5){const a=F(n)-2*F(n-1);return{t:'pn',q:`${n} ember sorba áll. ${A} és ${B} nem állhatnak egymás mellett. Hányféle sorrend lehetséges?`,a,e:`<p>Az összes sorrendből (${n}!) kivonjuk azokat, amelyekben egymás mellett állnak (őket egy „blokknak” tekintve 2·${n-1}!):</p><div class="ex-box">${n}! − 2·${n-1}! = ${fmt(F(n))} − ${fmt(2*F(n-1))} = ${fmt(a)}</div>`,h:'Komplementer módszer: számold ki, hány sorrendben állnak egymás mellett, és vond le az összesből.'}}
 const k=rnd(2,4),a=2*F(k)*F(k);return{t:'pn',q:`${k} fiú és ${k} lány sorba áll úgy, hogy a fiúk és a lányok felváltva állnak. Hányféle sorrend lehetséges?`,a,e:`<p>A sor kezdődhet fiúval vagy lánnyal (2 lehetőség); a fiúk egymás közti sorrendje ${k}!, a lányoké is ${k}!:</p><div class="ex-box">2 · ${k}! · ${k}! = ${fmt(a)}</div>`,h:'Először döntsd el, ki áll elöl (fiú vagy lány), aztán rendezd külön a fiúkat és a lányokat.'}},
pr(){if(Math.random()<.5){const n=rnd(6,12),k=rnd(2,Math.min(5,n-2)),a=C(n,k);return{t:'pr',q:`Hány olyan ${n} hosszúságú 0–1 sorozat van, amelyben pontosan ${k} darab 1-es szerepel?`,a,e:`<p>${n} jelet rendezünk sorba: ${k} egyforma 1-est és ${n-k} egyforma 0-t:</p><div class="ex-box">${fr(n+'!',k+'!·'+(n-k)+'!')} = ${fmt(a)}</div>`,h:'Ismétléses permutáció: kétféle egyforma elem van (1-esek és 0-k).'}}
 const a1=rnd(2,5),b1=rnd(2,5),a=C(a1+b1,a1);return{t:'pr',q:`Egy négyzethálós városban ${a1} saroknyit kell keletre és ${b1} saroknyit északra mennünk, mindig csak keletre vagy északra lépve. Hány különböző legrövidebb útvonal van?`,a,e:`<p>Minden útvonal ${a1+b1} lépés: ${a1} „K” és ${b1} „É”. A lépések sorrendje számít, de az egyforma betűk nem különböztethetők meg:</p><div class="ex-box">${fr((a1+b1)+'!',a1+'!·'+b1+'!')} = ${fmt(a)}</div>`,h:'Írd fel az útvonalat betűsorozatként (K, É), és számold meg a lehetséges sorrendeket.'}},
vn(){if(Math.random()<.5){const n=rnd(5,9),k=rnd(3,4),l=[n,...dn(n).slice(0,k-1)],a=l.reduce((p,x)=>p*x,1);return{t:'vn',q:`Hány ${k} jegyű szám készíthető a 0, 1, 2, …, ${n} számjegyekből, ha egy számjegyet csak egyszer használhatunk fel?`,a,e:`<p>${n+1} számjegyünk van. Az első helyen nem állhat 0 (${n} lehetőség), a második helyre ismét ${n} jegy közül választhatunk (a 0 már bekerülhet), utána mindig eggyel kevesebb:</p><div class="ex-box">${sl(l)} = ${fmt(a)}</div>`,h:'Kiemelt hely: az első jegy nem lehet 0. Ezzel kezdd!'}}
 const n=rnd(8,25),A=pick(NAMES),a=(n-1)*(n-1)*(n-2);return{t:'vn',q:`Egy ${n} fős osztály elnököt, titkárt és pénztárost választ (egy ember csak egy tisztséget kaphat). ${A} nem lehet elnök. Hányféleképpen alakulhat a választás?`,a,e:`<p>Az elnök ${n-1}-féle lehet (${A} nem). A titkár a maradék ${n-1} emberből kerülhet ki (most már ${A} is), a pénztáros ${n-2}-ből:</p><div class="ex-box">${sl([n-1,n-1,n-2])} = ${fmt(a)}</div>`,h:'Kiemelt hely: kezdd az elnökkel, ott van megkötés.'}},
vr(){if(Math.random()<.5){const k=rnd(3,4),a=10**k-9**k;return{t:'vr',q:`Hány olyan ${k} jegyű PIN-kód van (a kód kezdődhet 0-val is), amelyben legalább egy 0 szerepel?`,a,e:`<p>Komplementer módszer: az összes kódból (10<sup>${k}</sup>) kivonjuk azokat, amelyekben egyáltalán nincs 0 (9<sup>${k}</sup>):</p><div class="ex-box">10<sup>${k}</sup> − 9<sup>${k}</sup> = ${fmt(10**k)} − ${fmt(9**k)} = ${fmt(a)}</div>`,h:'„Legalább egy” típusú kérdésnél gyakran könnyebb így számolni: összes − egyáltalán nincs.'}}
 const l=rnd(2,3),d=rnd(2,4),a=26**l*10**d;return{t:'vr',q:`Egy rendszám ${l} betűből és utána ${d} számjegyből áll. A betűk az angol ábécé 26 betűjéből, a számjegyek a 0–9 jegyekből kerülhetnek ki, és ismétlődhetnek. Hány különböző rendszám készíthető?`,a,e:`<p>Minden betűhelyre 26, minden számjegyhelyre 10 lehetőség van, és ezek egymástól függetlenek:</p><div class="ex-box">${sl([...Array(l).fill(26),...Array(d).fill(10)])} = 26<sup>${l}</sup> · 10<sup>${d}</sup> = ${fmt(a)}</div>`,h:'Minden hely kitöltése független a többitől: a lehetőségek számát összeszorozzuk.'}},
kn(){const f=rnd(5,10),g=rnd(4,9),k=rnd(3,4);
 if(Math.random()<.5){const j=rnd(1,k-1),a=C(g,j)*C(f,k-j);return{t:'kn',q:`Egy osztályba ${f} fiú és ${g} lány jár. ${k} fős küldöttséget választanak úgy, hogy abban pontosan ${j} lány legyen. Hányféleképpen tehetik ezt meg?`,a,e:`<p>A lányok közül ${j}, a fiúk közül ${k-j} főt választunk. A két választás független, ezért szorzunk:</p><div class="ex-box">${bin(g,j)} · ${bin(f,k-j)} = ${C(g,j)} · ${C(f,k-j)} = ${fmt(a)}</div>`,h:'Válassz külön a lányok és külön a fiúk közül, majd szorozd össze.'}}
 const a=C(f+g,k)-C(f,k);return{t:'kn',q:`Egy osztályba ${f} fiú és ${g} lány jár. ${k} fős küldöttséget választanak úgy, hogy legalább egy lány legyen benne. Hányféleképpen tehetik ezt meg?`,a,e:`<p>Komplementer módszer: az összes ${k} fős csoportból kivonjuk a csak fiúkból állókat:</p><div class="ex-box">${bin(f+g,k)} − ${bin(f,k)} = ${fmt(C(f+g,k))} − ${fmt(C(f,k))} = ${fmt(a)}</div>`,h:'„Legalább egy lány”: összes − egyáltalán nincs lány.'}}
};
const gen=(t,level)=>level==3&&Math.random()<.65?G3[t]():G[t](level>=2);

/* ---------- feladat egységes formában ---------- */
const typeName=k=>`${T[k].ic} ${T[k].n}`;
function make(t,level){
 const c=gen(t,level);
 return{type:'text',key:c.q,cap:'Számold ki! A kiszámított végeredményt számként írd be (pl. 120), ne műveletként (pl. 5!).',
  q:`<span class="txt">${c.q}</span>`,input:{label:'Végeredmény',placeholder:'A kiszámított végeredmény…',inputmode:'numeric'},
  check:K.numCheck(c.a,{integer:true,formatMsg:'Ez még nem a végeredmény! Számold ki az értéket, és számként írd be (pl. 120, nem 5!).'}),
  answer:fmt(c.a),expected:String(c.a),hint:c.h,explain:c.e,note:`<p>Típus: <b>${T[c.t].n}</b></p>`,topic:c.t};
}
function classify(level){
 const c=gen(pick(KEYS),level);
 return{type:'choice',key:'cls'+c.q,cap:'Melyik típusba tartozik a feladat? Most nem kell számolni!',q:`<span class="txt">${c.q}</span>`,
  options:KEYS.map(typeName),answer:typeName(c.t),optClass:'txt-opt',hint:'Mindet sorba rakjuk? → permutáció. Kiválasztunk néhányat, és számít a sorrend? → variáció. Nem számít a sorrend? → kombináció.',
  explain:c.e+`<p>Eredmény: <b>${fmt(c.a)}</b></p>`};
}
const GUIDE=`<ol><li><b>Mindet sorba rakjuk?</b> → permutáció. Vannak egyforma elemek? Igen: <i>ismétléses</i>, nem: <i>ismétlés nélküli</i>.</li><li><b>Kiválasztunk néhányat, és a sorrend számít?</b> → variáció. Egy elem többször is szerepelhet? Igen: <i>ismétléses</i>, nem: <i>ismétlés nélküli</i>.</li><li><b>Kiválasztunk néhányat, és a sorrend nem számít?</b> → ismétlés nélküli kombináció.</li><li><b>Megkötés van?</b> (valaki biztosan bent van, nem lehet az első helyen stb.) → a kiemelt helyet/elemet kezeld először. <b>„Legalább egy”?</b> → gyakran egyszerűbb: összes − egyáltalán nincs.</li></ol>`;
K.app({
 id:'kombi-kaland',title:'Kombi-Kaland',grade:10,icon:'🧭',subtitle:'kombinatorika gyakorló',
 intro:'Gyakorold a kombinatorikát szöveges feladatokkal! Könnyű: alapfeladatok; közepes: egy kiemelt feltétellel; nehéz: összetett feltételek, komplementer módszer.',
 legacy:{key:'kombi',xp:o=>o.xp},
 ranks:['Kezdő számolgató','Sorbaállító','Variálgató','Kombinátor','Faktoriális-mester','Kombinatorika-legenda'],
 footer:'Kerettanterv: NAT 2020 (10. évf., kombinatorika) · Érettségi: középszintű követelmények (sorba rendezések és kiválasztások száma, faktoriális, binomiális együttható)',
 guide:{title:'Hogyan döntsem el, melyik típus?',html:GUIDE},
 groups:[{name:'Sorba rendezés (permutáció)',topics:['pn','pr']},{name:'Kiválasztás',topics:['vn','vr','kn']},{name:'Kihívások',topics:['mix','cls']}],
 topics:[...KEYS.map(k=>({id:k,icon:T[k].ic,name:T[k].n,example:`<span class="m">${T[k].f}</span>`,theory:`<div class="ex-box">${T[k].f}</div>`+T[k].th,gen:l=>make(k,l)})),
  {id:'mix',icon:'🎲',name:'Vegyes kör',mix:true,theory:'<p>Minden témából kapsz feladatot: neked kell felismerni a típust.</p>'+GUIDE},
  {id:'cls',icon:'🕵️',name:'Típusfelismerő',special:true,example:'Nem számolsz, csak eldöntöd, melyik képlet kell.',gen:l=>classify(l),theory:'<p>Ebben a kihívásban nem kell számolnod, csak felismerni a feladat típusát.</p>'+GUIDE}],
 badges:[{id:'cls10',icon:'🧠',name:'Típusvadász',desc:'Szerezd meg a típusfelismerő 3 csillagát.',val:S=>S.stars('cls'),goal:3}]
});
})();
