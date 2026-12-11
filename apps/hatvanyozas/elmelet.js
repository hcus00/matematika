/* Hatványozás – elmélet: az azonosságok témái (TH), a negatív és nulla kitevő (EXTRA).
   Kimenet: K.mod.TH, K.mod.EXTRA, K.mod.TOP, K.mod.thTopic */
(function () {
'use strict';
const FR=K.frac;
const TH=[
 ['pp','Hatvány hatványozása','Hatványt úgy hatványozunk, hogy az alapot megtartjuk, a kitevőket összeszorozzuk.','(2<sup>3</sup>)<sup>2</sup> = 2<sup>3·2</sup> = 2<sup>6</sup> = 64','(<i>a</i><sup>4</sup>)<sup>3</sup> = <i>a</i><sup>12</sup>','A kitevőket nem összeadjuk: (a<sup>4</sup>)<sup>3</sup> ≠ a<sup>7</sup>.'],
 ['mul','Azonos alapú hatványok szorzása','Azonos alapú hatványokat úgy szorzunk, hogy az alapot megtartjuk, a kitevőket összeadjuk.','2<sup>3</sup>·2<sup>4</sup> = 2<sup>3+4</sup> = 2<sup>7</sup> = 128','<i>x</i><sup>5</sup>·<i>x</i><sup>2</sup>·<i>x</i> = <i>x</i><sup>8</sup>','Az alap nem szorzódik: 2<sup>3</sup>·2<sup>4</sup> ≠ 4<sup>7</sup>. Ha nincs kitevő, az 1: x = x<sup>1</sup>.'],
 ['div','Azonos alapú hatványok osztása','Azonos alapú hatványokat úgy osztunk (törtként felírva), hogy az alapot megtartjuk, a számláló kitevőjéből kivonjuk a nevező kitevőjét. (Az alap nem lehet 0.)',FR('3<sup>6</sup>','3<sup>2</sup>')+' = 3<sup>6−2</sup> = 3<sup>4</sup> = 81',FR('<i>y</i><sup>3</sup>','<i>y</i><sup>5</sup>')+' = <i>y</i><sup>3−5</sup> = <i>y</i><sup>−2</sup>','A kivonás sorrendje számít: számláló kitevője − nevező kitevője. Negatív eredmény esetén negatív kitevőt kapsz.'],
 ['prod','Szorzat hatványozása','Szorzatot úgy hatványozunk, hogy minden tényezőt külön hatványozunk.','(2·3)<sup>2</sup> = 2<sup>2</sup>·3<sup>2</sup> = 4·9 = 36','(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup> = <i>a</i><sup>2·3</sup>·<i>b</i><sup>3</sup> = <i>a</i><sup>6</sup><i>b</i><sup>3</sup>','Minden tényezőt hatványozni kell, a már hatványként írt tényezőt is: a<sup>2</sup> kitevője is szorzódik.'],
 ['frac','Tört hatványozása','A törtet úgy hatványozzuk, hogy a számlálót és a nevezőt is hatványozzuk. (A nevező nem lehet 0.)',`(${FR(2,3)})<sup>3</sup> = ${FR('2<sup>3</sup>','3<sup>3</sup>')} = ${FR(8,27)}`,`(${FR('<i>a</i><sup>2</sup>','<i>b</i>')})<sup>3</sup> = ${FR('<i>a</i><sup>6</sup>','<i>b</i><sup>3</sup>')} = <i>a</i><sup>6</sup>·<i>b</i><sup>−3</sup>`,'A nevezőt sem szabad kihagyni: a nevező kitevője a végén negatív kitevőként is felírható.']];
const EXTRA=`<section><h3>Negatív egész kitevő és nulla kitevő</h3>
<span class="m hl"><i>a</i><sup>−n</sup> = ${FR(1,'<i>a</i><sup>n</sup>')}</span> <span class="m hl"><i>a</i><sup>0</sup> = 1</span> <span>(<i>a</i> ≠ 0)</span>
<p>A negatív kitevő nem negatív számot jelent: azt mutatja, hogy a hatvány a tört másik oldalára kerül. Ami a számlálóban negatív kitevős, az a nevezőbe kerül pozitív kitevővel, és fordítva.</p>
<div class="tworow">
<div><b>Számokkal</b><div class="ex-box">2<sup>−3</sup> = ${FR(1,'2<sup>3</sup>')} = ${FR(1,8)}</div><div class="ex-box">(${FR(2,3)})<sup>−2</sup> = (${FR(3,2)})<sup>2</sup> = ${FR(9,4)}</div></div>
<div><b>Betűkkel</b><div class="ex-box"><i>a</i><sup>3</sup>·<i>b</i><sup>−2</sup> = ${FR('<i>a</i><sup>3</sup>','<i>b</i><sup>2</sup>')}</div><div class="ex-box">${FR('<i>a</i><sup>2</sup>·<i>b</i><sup>−3</sup>','<i>c</i><sup>−1</sup>')} = ${FR('<i>a</i><sup>2</sup>·<i>c</i>','<i>b</i><sup>3</sup>')}</div></div></div>
<p><b>Így írd át törtalakra:</b></p>
<ol class="m"><li>Előbb végezd el az azonosságokkal az egyszerűsítést: minden alaphoz egy kitevő tartozzon.<br>${FR('<i>a</i><sup>3</sup><i>b</i><sup>2</sup>','<i>a</i><sup>5</sup><i>b</i><sup>4</sup>')} = <i>a</i><sup>3−5</sup>·<i>b</i><sup>2−4</sup> = <i>a</i><sup>−2</sup>·<i>b</i><sup>−2</sup></li>
<li>A pozitív kitevős tényezők a számlálóba, a negatív kitevősek a nevezőbe kerülnek, a kitevő előjelét elhagyva. Ha a számlálóban nem marad tényező, oda 1 kerül.<br><i>a</i><sup>−2</sup>·<i>b</i><sup>−2</sup> = ${FR(1,'<i>a</i><sup>2</sup><i>b</i><sup>2</sup>')}</li></ol>
<div class="warn"><b>Gyakori hiba:</b> 2<sup>−3</sup> nem −8 és nem −6, hanem ${FR(1,8)}. A negatív kitevő a tört „megfordítását” jelenti, nem az előjelet.</div></section>
<section><h3>Összetett alakok felbontása lépésről lépésre</h3>
<p>Ha egy feladathoz több azonosság is kell, ne egyszerre próbáld megoldani. Bontsd kisebb lépésekre:</p>
<ol><li>Keresd meg a legbelső zárójelet vagy hatványt, és azzal kezdj.</li><li>Egy lépésben mindig egyetlen azonosságot alkalmazz, és írd le az eredményt.</li><li>Különböző alapoknál (vagy betűknél) külön-külön számolj.</li><li>A végén vond össze az azonos alapú hatványokat; számoknál számold ki az értéket is.</li></ol>
<div class="tworow">
<div><b>Betűs példa</b><div class="ex-box">${FR('(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup>·<i>a</i><sup>4</sup>','<i>a</i><sup>5</sup>·<i>b</i><sup>2</sup>')}</div>
<ol class="m"><li><b>Szorzat hatványozása</b> a számlálóban:<br>(<i>a</i><sup>2</sup><i>b</i>)<sup>3</sup> = <i>a</i><sup>6</sup><i>b</i><sup>3</sup></li>
<li><b>Azonos alapú szorzás</b> a számlálóban:<br><i>a</i><sup>6</sup><i>b</i><sup>3</sup>·<i>a</i><sup>4</sup> = <i>a</i><sup>10</sup><i>b</i><sup>3</sup></li>
<li><b>Osztás</b> betűnként:<br>${FR('<i>a</i><sup>10</sup><i>b</i><sup>3</sup>','<i>a</i><sup>5</sup><i>b</i><sup>2</sup>')} = <i>a</i><sup>10−5</sup>·<i>b</i><sup>3−2</sup> = <i>a</i><sup>5</sup>·<i>b</i><sup>1</sup></li></ol></div>
<div><b>Számos példa</b><div class="ex-box">(${FR(2,3)})<sup>3</sup>·3<sup>4</sup></div>
<ol class="m"><li><b>Tört hatványozása:</b><br>(${FR(2,3)})<sup>3</sup> = ${FR('2<sup>3</sup>','3<sup>3</sup>')}</li>
<li><b>Szorzás, majd osztás</b> azonos alapon:<br>${FR('2<sup>3</sup>','3<sup>3</sup>')}·3<sup>4</sup> = ${FR('2<sup>3</sup>·3<sup>4</sup>','3<sup>3</sup>')} = 2<sup>3</sup>·3<sup>4−3</sup> = 2<sup>3</sup>·3</li>
<li><b>Kiszámolás:</b><br>2<sup>3</sup>·3 = 8·3 = 24</li></ol></div></div></section>
<div class="rule prose"><b>Jó tudni:</b> a<sup>1</sup> = a, vagyis a kitevő nélküli tényező kitevője 1.<br>
<b>Számos feladatnál</b> a hatványt ki kell számolni, az eredményt nem hagyhatod hatvány alakban. Ha az eredmény tört, a legegyszerűbb alakját add meg (pl. 8/27, nem 16/54).<br>
<b>Betűs feladatnál</b> minden betűvel külön számolj, és csak a kitevőket kell megadnod.</div>`;
const TOP=[
 {id:'pp',icon:'(<i>a</i><sup><i>n</i></sup>)<sup><i>k</i></sup>',n:'Hatvány hatványozása',f:'(a<sup>n</sup>)<sup>k</sup> = a<sup>n·k</sup>'},
 {id:'mul',icon:'<i>a</i><sup><i>n</i></sup>·<i>a</i><sup><i>m</i></sup>',n:'Azonos alapú hatványok szorzása',f:'a<sup>n</sup>·a<sup>m</sup> = a<sup>n+m</sup>'},
 {id:'div',icon:'<i>a</i><sup><i>n</i></sup>:<i>a</i><sup><i>m</i></sup>',n:'Azonos alapú hatványok osztása',f:FR('a<sup>n</sup>','a<sup>m</sup>')+' = a<sup>n−m</sup>'},
 {id:'prod',icon:'(<i>ab</i>)<sup><i>n</i></sup>',n:'Szorzat hatványozása',f:'(a·b)<sup>n</sup> = a<sup>n</sup>·b<sup>n</sup>'},
 {id:'frac',icon:'('+FR('<i>a</i>','<i>b</i>')+')<sup><i>n</i></sup>',n:'Tört hatványozása',f:'('+FR('a','b')+')<sup>n</sup> = '+FR('a<sup>n</sup>','b<sup>n</sup>')},
 {id:'mix',icon:'dice',n:'Vegyes kihívás',f:'minden azonosság együtt'}];
const thTopic=t=>{const tp=TOP.find(x=>x.id==t[0]);return `<p><span class="m hl big2">${tp.f}</span></p><p>${t[2]}</p>
 <div class="ex-box"><b>Számokkal:</b> ${t[3]}</div><div class="ex-box"><b>Betűkkel:</b> ${t[4]}</div><div class="warn"><b>Gyakori hiba:</b> ${t[5]}</div>
 <p class="muted small">A negatív és a nulla kitevőről a „Vegyes kihívás” elméleti részében olvashatsz.</p>`};
Object.assign(K.mod,{TH,EXTRA,TOP,thTopic});
})();
