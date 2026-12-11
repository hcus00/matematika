/* Másodfokú egyenletek – elméleti összefoglalók (a témák sorrendjében). */
(function () {
'use strict';
const {parse,frac,R,M}=K.Expr;
const mini=K.Graph.mini;
const m=x=>'<span class="m">'+x+'</span>';
const I='<i>x</i>', X2=I+'<sup>2</sup>';
const rule=h=>'<div class="rule prose">'+h+'</div>';
const ex=(t,lines)=>'<div class="ex"><h4>'+t+'</h4>'+lines.map(l=>'<p>'+l+'</p>').join('')+'</div>';
const warn=h=>'<div class="warn"><b>Tipikus hiba:</b> '+h+'</div>';
const rt=x=>K.sqrt(x);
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

K.mod.TH=TH;
})();
