/* Négyzetgyök – 10. évfolyam
   Az app összeállítása: a feleletválasztós generátorok (feladatok.js) és az elmélet
   (elmelet.js) témákká kapcsolása a közös motorhoz. */
(function () {
'use strict';
const TOP=K.mod.TOP;
/* ---------- feladat egységes formában ---------- */
const HINT={nev:'(a+b)² = a² + 2ab + b², (a−b)² = a² − 2ab + b², (a+b)(a−b) = a² − b²; és (√a)² = a, ha a ≥ 0.',
 fog:'A √a az a nemnegatív szám, amelynek négyzete a. Negatív számból nincs valós négyzetgyök.',
 az:'√a·√b = √(ab) és √a / √b = √(a/b), ha a, b ≥ 0. Összegre nincs ilyen szabály!',
 ki:'Keresd a gyökjel alatt a legnagyobb négyzetszám osztót: √(k²·n) = k·√n.',
 be:'A gyökjel elé írt szám négyzetre emelve kerül a gyökjel alá: k·√n = √(k²·n).',
 e1:'Bővítsd a törtet a nevezőben álló gyökkel, majd egyszerűsíts.',
 e2:'Bővítsd a nevező konjugáltjával, és használd az (a+b)(a−b) = a² − b² azonosságot.'};
function make(t,level,mode){
 K.mod.setLevel(level);const r=K.mod.gen[t.id](mode);
 const prose=/^[A-ZÁÉÍÓÖŐÚÜŰ]/.test(r.q);
 return{type:'choice',key:r.q,cap:prose?'Válaszd ki a helyes választ!':'Válaszd ki a helyes eredményt!',
  q:prose?`<span class="txt">${r.q}</span>`:r.q,options:r.o,answer:r.c,explain:`<p>${r.ex}</p>`};
}
K.app({
 id:'negyzetgyok',title:'Négyzetgyök',grade:10,icon:'√<i>x</i>',accent:'teal',subtitle:'gyökvonás azonosságai, gyöktelenítés',
 intro:'Gyakorold a négyzetgyökvonást a fogalomtól a gyöktelenítésig! Felül választhatsz: vegyes (főleg számos), csak számos vagy csak betűs feladatok.',
 legacy:[{key:'gyokvadasz',xp:o=>o.xp}],
 ranks:['Magocska','Hajtás','Csemete','Fiatal fa','Terebélyes tölgy','Gyökmester'],
 modes:[{id:'mix',name:'Vegyes'},{id:'n',name:'Csak számok'},{id:'b',name:'Csak betűs'}],
 modeNote:'Betűs feladatoknál a gyökjel alatti változók nemnegatívak, a nevezők nem nullák.',
 groups:[{name:'A négyzetgyök',topics:['fog','az','ki','be']},{name:'Azonosságok gyökökkel',topics:['nev']},{name:'Gyöktelenítés',topics:['e1','e2']},{name:'Dolgozat előtt',topics:['mix']}],
 topics:[...TOP.map(t=>({id:t.id,icon:t.ic,name:t.nm,hint:HINT[t.id],theory:t.th,gen:(l,m)=>make(t,l,m)})),
  {id:'mix',icon:'dice',name:'Vegyes kihívás',mix:true,pool:['fog','az','ki','be','nev','e1','e2'],
   theory:'<p>Feladatok a négyzetgyökös témákból vegyesen. Mielőtt választasz, gondold végig:</p><ol><li>Értelmezhető-e a kifejezés (nem negatív-e a gyök alatt)?</li><li>Szorzat vagy hányados gyöke? → azonosságok. Összeg gyöke? → tagonként <b>nem</b> vonható gyök.</li><li>Van négyzetszám osztó? → kivitel a gyökjel elé.</li><li>Gyök van a nevezőben? → gyöktelenítés (egy tagnál a gyökkel, két tagnál a konjugálttal bővíts).</li></ol>'}],
 badges:[{id:'gyt',icon:'🪄',name:'Gyöktelenítő',desc:'Szerezd meg mindkét gyöktelenítéses téma összes csillagát.',val:S=>S.stars('e1')+S.stars('e2'),goal:6}]
});
})();
