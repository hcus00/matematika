/* Kombinatorika – 10. évfolyam
   Az app összeállítása: számolós és típusfelismerő feladatok a közös motorhoz. */
(function () {
'use strict';
const pick=K.pick,fmt=K.fmt;
const {T,KEYS,GUIDE,gen}=K.mod;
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
K.app({
 id:'kombinatorika',title:'Kombinatorika',grade:10,icon:'<i>n</i>!',accent:'indigo',subtitle:'permutáció, variáció, kombináció',
 intro:'Gyakorold a kombinatorikát szöveges feladatokkal! Könnyű: alapfeladatok; közepes: egy kiemelt feltétellel; nehéz: összetett feltételek, komplementer módszer.',
 legacy:[{key:'kombi',xp:o=>o.xp}],
 ranks:['Kezdő számolgató','Sorbaállító','Variálgató','Kombinátor','Faktoriális-mester','Kombinatorika-legenda'],
 footer:'Kerettanterv: NAT 2020 (10. évf., kombinatorika) · Érettségi: középszintű követelmények (sorba rendezések és kiválasztások száma, faktoriális, binomiális együttható)',
 guide:{title:'Hogyan döntsem el, melyik típus?',html:GUIDE},
 groups:[{name:'Sorba rendezés (permutáció)',topics:['pn','pr']},{name:'Kiválasztás',topics:['vn','vr','kn']},{name:'Kihívások',topics:['mix','cls']}],
 topics:[...KEYS.map(k=>({id:k,icon:T[k].ic,name:T[k].n,example:`<span class="m">${T[k].f}</span>`,theory:`<div class="ex-box">${T[k].f}</div>`+T[k].th,gen:l=>make(k,l)})),
  {id:'mix',icon:'dice',name:'Vegyes kör',mix:true,theory:'<p>Minden témából kapsz feladatot: neked kell felismerni a típust.</p>'+GUIDE},
  {id:'cls',icon:'search',name:'Típusfelismerő',special:true,example:'Nem számolsz, csak eldöntöd, melyik képlet kell.',gen:l=>classify(l),theory:'<p>Ebben a kihívásban nem kell számolnod, csak felismerni a feladat típusát.</p>'+GUIDE}],
 badges:[{id:'cls10',icon:'🧠',name:'Típusvadász',desc:'Szerezd meg a típusfelismerő 3 csillagát.',val:S=>S.stars('cls'),goal:3}]
});
})();
