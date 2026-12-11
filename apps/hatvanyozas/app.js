/* Hatványozás – 9. évfolyam: a hatványozás azonosságai (egész kitevő)
   Az app összeállítása: a generátorok (feladatok.js, feladatok-valasztos.js) és az elmélet
   (elmelet.js) témákká kapcsolása a közös motorhoz. */
(function () {
'use strict';
const FR=K.frac;
const {gen,rules,mono,valTxt,mh,stp,RG,S}=K.mod.pow;
const {TH,EXTRA,TOP,thTopic,choiceGen}=K.mod;
/* ---------- beírós feladatok ---------- */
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
/* ---------- feleletválasztós feladatok (együtthatós és betűs kitevős alakok) ---------- */
function makeChoice(topic,level){
 const r=choiceGen(topic,level);
 return{type:'choice',key:r.q,cap:'Válaszd ki az egyszerűsített alakot!',q:r.q,
  options:K.shuffle([r.a,...r.w]),answer:r.a,steps:r.s,rule:r.r};
}
const TH_EGY=`<p>Ha a hatványok előtt <b>együttható</b> (szorzószám) áll, az együtthatókkal és a hatványokkal külön számolunk.</p>
<div class="rule">(3<i>x</i><sup>2</sup><i>y</i>)·(4<i>x</i><sup>5</sup><i>y</i><sup>3</sup>) = 12<i>x</i><sup>7</sup><i>y</i><sup>4</sup></div>
<ol><li>Az <b>együtthatókat</b> a szokásos módon szorozzuk vagy osztjuk: 3·4 = 12.</li>
<li>A <b>betűk kitevőivel</b> az azonosságok szerint számolunk, betűnként külön: <i>x</i><sup>2</sup>·<i>x</i><sup>5</sup> = <i>x</i><sup>7</sup>, <i>y</i>·<i>y</i><sup>3</sup> = <i>y</i><sup>4</sup>.</li>
<li>Szorzat vagy tört hatványozásakor <b>az együtthatót is hatványozzuk</b>: (2<i>x</i><sup>3</sup>)<sup>2</sup> = 4<i>x</i><sup>6</sup>, és (−2<i>a</i>)<sup>3</sup> = −8<i>a</i><sup>3</sup>.</li></ol>
<div class="ex-box">${FR('12<i>a</i><sup>5</sup><i>b</i><sup>2</sup>','4<i>a</i><sup>7</sup><i>b</i>')} = 3<i>a</i><sup>5−7</sup><i>b</i><sup>2−1</sup> = 3<i>a</i><sup>−2</sup><i>b</i></div>
<p><b>Összetett feladatnál</b> haladj belülről kifelé: először hatványozz (zárójelek), azután szorozz, végül oszd el az azonos alapú hatványokat.</p>
<div class="warn"><b>Gyakori hibák:</b> (2<i>x</i>)<sup>3</sup> ≠ 2<i>x</i><sup>3</sup>, hanem 8<i>x</i><sup>3</sup>. Az együtthatók szorzásakor nem összeadunk: 3<i>x</i><sup>2</sup>·4<i>x</i> = 12<i>x</i><sup>3</sup>, nem 7<i>x</i><sup>3</sup>.</div>`;
const TH_BK=`<p>A kitevő lehet <b>betűs kifejezés</b> is (pl. <i>n</i> + 2, ahol <i>n</i> egész szám). Az azonosságok ugyanúgy érvényesek, csak a kitevőkkel algebrai kifejezésként számolunk.</p>
<div class="rule"><i>a</i><sup><i>n</i>+3</sup>·<i>a</i><sup><i>n</i>−1</sup> = <i>a</i><sup>(<i>n</i>+3)+(<i>n</i>−1)</sup> = <i>a</i><sup>2<i>n</i>+2</sup></div>
<ul><li><b>Szorzásnál</b> a kitevőket összeadjuk, és összevonjuk az egynemű tagokat.</li>
<li><b>Osztásnál</b> a második kitevőt <b>zárójelben</b> vonjuk ki: (<i>n</i> + 5) − (<i>n</i> − 2) = <i>n</i> + 5 − <i>n</i> + 2 = 7.</li>
<li><b>Hatvány hatványozásánál</b> a kitevő minden tagját szorozzuk: (<i>a</i><sup><i>n</i>+2</sup>)<sup>3</sup> = <i>a</i><sup>3<i>n</i>+6</sup>.</li></ul>
<div class="warn"><b>Gyakori hiba:</b> a zárójel elhagyása kivonásnál. Ha a betűs részek kiesnek, a kitevő szám lesz, akár 0 is: ekkor a hatvány értéke 1.</div>`;

K.app({
 id:'hatvanyozas',title:'Hatványozás',grade:9,icon:'<i>a</i><sup><i>n</i></sup>',accent:'orange',subtitle:'a hatványozás azonosságai, egész kitevő',
 intro:'Gyakorold a hatványozás azonosságait számokkal és betűkkel! Felül kiválaszthatod, hogy számos (értéket kiszámolós) vagy betűs (kitevő-beírós) feladatokat kérsz. Az együtthatós és a betűs kitevős témák feleletválasztósak.',
 legacy:[{key:'hatvanymester9v1',xp:o=>o.xp},{key:'hv4',xp:o=>o.xp}],
 ranks:['Hatványtanonc','Kitevő-kezdő','Alapfelismerő','Azonosság-vadász','Hatványhős','Hatványmester'],
 modes:[{id:'num',name:'Számokkal'},{id:'let',name:'Betűkkel'}],modeLabel:'Feladattípus',
 modeNote:'A feladattípus a beírós témákra vonatkozik; az együtthatós és a betűs kitevős témák mindig feleletválasztósak.',
 groups:[{name:'Azonos alapú hatványok',topics:['pp','mul','div']},{name:'Szorzat és tört hatványa',topics:['prod','frac']},
  {name:'Összetettebb alakok',topics:['egy','bk']},{name:'Dolgozat előtt',topics:['mix']}],
 topics:[...TOP.map(tp=>{const t=TH.find(x=>x[0]==tp.id);
  return {id:tp.id,icon:tp.icon,name:tp.n,example:tp.id=='mix'?'':`<span class="m">${tp.f}</span>`,mix:tp.id=='mix',
   gen:tp.id=='mix'?(l,m)=>Math.random()<.25?makeChoice(K.pick(['egy','bk']),l):make('mix',l,m):(l,m)=>make(tp.id,l,m),theory:t?thTopic(t):EXTRA}}),
  {id:'egy',icon:'2<i>x</i><sup>3</sup>',name:'Együtthatós hatványkifejezések',example:'<span class="m">(2<i>x</i><sup>3</sup>)<sup>2</sup>·3<i>x</i> = 12<i>x</i><sup>7</sup></span>',theory:TH_EGY,gen:l=>makeChoice('egy',l)},
  {id:'bk',icon:'<i>a</i><sup><i>n</i>+1</sup>',name:'Betűs kitevők',example:'<span class="m"><i>a</i><sup><i>n</i>+3</sup>·<i>a</i><sup><i>n</i>−1</sup> = <i>a</i><sup>2<i>n</i>+2</sup></span>',theory:TH_BK,gen:l=>makeChoice('bk',l)}],
 badges:[{id:'osszetett',icon:'🧩',name:'Összetett alakok',desc:'Szerezd meg az együtthatós és a betűs kitevős téma összes csillagát.',val:S=>S.stars('egy')+S.stars('bk'),goal:6}]
});
})();
