/* Algebrai kifejezések – elmélet és súgók témánként. Kimenet: K.mod.TH = {témaazonosító: {hint, theory}} */
(function () {
  'use strict';
  const { pretty, P } = K.Poly;
  const FR = (a, b) => K.frac(pretty(a), pretty(b));

  K.mod.TH = {
    t1: {
      hint: 'Csak azokat vonhatod össze, amelyeknek a betűs része teljesen megegyezik (például x és x² nem egynemű).',
      theory: `<p>Két tag <b>egynemű</b>, ha a betűs részük (a változók és a kitevőik) teljesen megegyezik. Például ${P('3x^2')} és ${P('-5x^2')} egynemű, de ${P('3x^2')} és ${P('3x')} nem.</p><p>Az egynemű tagokat úgy vonjuk össze, hogy az együtthatókat összeadjuk, a betűs rész változatlan marad.</p><div class="ex-box">${pretty('3x^2-5x+2x^2+7x-4')} = ${pretty('5x^2+2x-4')}</div><div class="warn"><b>Gyakori hiba:</b> ${P('3x^2+2x')} nem ${P('5x^3')}: különböző betűs részű tagokat nem lehet összevonni.</div>`
    },
    t2: {
      hint: 'Pluszjel előtt a zárójel egyszerűen elhagyható, mínuszjel előtt minden tag előjele az ellenkezőjére változik.',
      theory: `<p>Ha a zárójel előtt <b>+</b> jel áll, a zárójel egyszerűen elhagyható. Ha <b>−</b> jel áll előtte, a zárójelben <b>minden</b> tag előjele az ellenkezőjére változik.</p><div class="ex-box">${pretty('5x-(2x-3)')} = ${pretty('5x-2x+3')} = ${pretty('3x+3')}</div><div class="warn"><b>Gyakori hiba:</b> csak a zárójel első tagjának előjelét változtatod meg. ${P('-(2x-3)')} = ${P('-2x+3')}, nem ${P('-2x-3')}.</div>`
    },
    t3: {
      hint: 'A zárójel előtti tagot szorozd meg a zárójel minden tagjával. Figyelj az előjelekre és a kitevőkre!',
      theory: `<p>A zárójel előtti tagot a zárójel <b>minden</b> tagjával megszorozzuk: <span class="m"><i>a</i>(<i>b</i> + <i>c</i>) = <i>ab</i> + <i>ac</i></span>. Az együtthatókat összeszorozzuk, az azonos betűk kitevői összeadódnak: ${P('x*x^2')} = ${P('x^3')}.</p><div class="ex-box">${pretty('-2x(x^2-3x+4)')} = ${pretty('-2x^3+6x^2-8x')}</div><div class="warn"><b>Gyakori hiba:</b> negatív szorzónál elfelejtett előjelváltás: ${P('-2x*(-3x)')} = ${P('+6x^2')}.</div>`
    },
    t4: {
      hint: 'Minden tagot szorozz minden taggal, és utána vond össze az egynemű tagokat.',
      theory: `<p>Minden tagot minden taggal megszorzunk, a végén összevonjuk az egynemű tagokat: <span class="m">(<i>a</i> + <i>b</i>)(<i>c</i> + <i>d</i>) = <i>ac</i> + <i>ad</i> + <i>bc</i> + <i>bd</i></span>.</p><div class="ex-box">${pretty('(x+3)(x-5)')} = ${pretty('x^2-5x+3x-15')} = ${pretty('x^2-2x-15')}</div><div class="warn"><b>Gyakori hiba:</b> kimarad egy szorzat. Két kéttagú szorzatánál összevonás előtt 4 tag van.</div>`
    },
    t5: {
      hint: '(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b². Ne felejtsd el a közbülső tagot!',
      theory: `<p>Három nevezetes azonosság:</p><div class="rule">${pretty('(a+b)^2')} = ${pretty('a^2+2ab+b^2')}<br>${pretty('(a-b)^2')} = ${pretty('a^2-2ab+b^2')}<br>${pretty('(a+b)(a-b)')} = ${pretty('a^2-b^2')}</div><div class="ex-box">${pretty('(2x-3)^2')} = ${pretty('4x^2-12x+9')}</div><div class="warn"><b>Gyakori hiba:</b> ${P('(a+b)^2')} nem egyenlő ${P('a^2+b^2')}-tel, mert hiányzik a közbülső tag (2<i>ab</i>)! Az együtthatót is négyzetre kell emelni: ${P('(2x)^2')} = ${P('4x^2')}.</div>`
    },
    t6: {
      theory: '<p>Vegyes feladatok a kibontásos témákból. Neked kell felismerned, melyik módszer kell:</p><div class="rule prose">1. Van zárójel, előtte szám vagy tag? → szorzás egytaggal<br>2. Két zárójel szorzata? → minden tagot minden taggal (vagy nevezetes azonosság)<br>3. Zárójel előtt csak előjel? → előjelszabály<br>4. A végén mindig vond össze az egynemű tagokat!</div>'
    },

    /* ---------- szorzattá alakítás ---------- */
    t7: {
      hint: 'Keresd meg az együtthatók legnagyobb közös osztóját és a minden tagban szereplő betűket (a legkisebb kitevővel). Ezt emeld ki, és minden tagot ossz el vele.',
      theory: `<p><b>Szorzattá alakítás</b>: egy összeget szorzatként írunk fel. Ez a zárójelfelbontás „visszafelé”: <span class="m"><i>ab</i> + <i>ac</i> = <i>a</i>(<i>b</i> + <i>c</i>)</span>.</p>
<p><b>Kiemelés lépései:</b></p>
<ol><li>Keresd meg az együtthatók <b>legnagyobb közös osztóját</b>.</li><li>Keresd meg a <b>minden tagban szereplő betűket</b>, mindegyiket a legkisebb előforduló kitevővel.</li><li>Ezek szorzatát írd a zárójel elé, a zárójelbe pedig a tagokat <b>elosztva</b> vele.</li><li>Ellenőrzés: ha visszaszorzod, az eredeti kifejezést kell kapnod.</li></ol>
<div class="ex-box">${pretty('6x^2-9xy')} = ${pretty('3x(2x-3y)')}</div>
<p><b>Közös zárójeles tényező</b> is kiemelhető, mintha egyetlen betű volna:</p>
<div class="ex-box">${pretty('3x(y-2)-5(y-2)')} = ${pretty('(y-2)(3x-5)')}</div>
<p>Ha a zárójelben a tagok fordított sorrendben állnak, előbb fordítsd meg: ${P('(2-y)')} = ${P('-(y-2)')}.</p>
<div class="warn"><b>Gyakori hibák:</b> ha egy tag teljes egészében kiemelhető, a helyén <b>1</b> marad: ${P('2x+x^2')} = ${P('x(2+x)')}, de ${P('3x+3')} = ${P('3(x+1)')}, nem ${P('3x')}. A kiemelés legyen <b>teljes</b>: ${P('4x^2+6x')} = ${P('2x(2x+3)')}, nem csak ${P('2(2x^2+3x)')}.</div>`
    },
    t8: {
      hint: 'Oszd két csoportra a tagokat (általában az első kettő és az utolsó kettő), mindkettőből emelj ki úgy, hogy ugyanaz a zárójel maradjon, végül ezt a közös zárójelet emeld ki.',
      theory: `<p>Ha nincs minden tagban közös tényező, néha a tagokat <b>csoportosítva</b> lehet kiemelni.</p>
<ol><li>A tagokat két csoportba osztjuk (általában az első kettő és az utolsó kettő).</li><li>Mindkét csoportból kiemelünk úgy, hogy a zárójelekben <b>ugyanaz</b> maradjon.</li><li>A közös zárójelet kiemeljük.</li></ol>
<div class="ex-box">${pretty('xy+3x+2y+6')} = ${pretty('x(y+3)+2(y+3)')} = ${pretty('(y+3)(x+2)')}</div>
<div class="ex-box">${pretty('x^3-2x^2+5x-10')} = ${pretty('x^2(x-2)+5(x-2)')} = ${pretty('(x-2)(x^2+5)')}</div>
<div class="warn"><b>Figyelj az előjelre:</b> ha a második csoport negatív taggal kezdődik, negatív számot emelj ki: ${P('-4y-12')} = ${P('-4(y+3)')}. Ha a két zárójel nem egyezik, próbálj más csoportosítást.</div>`
    },
    t9: {
      hint: 'a² − b² = (a + b)(a − b); a² + 2ab + b² = (a + b)²; a² − 2ab + b² = (a − b)². Először nézd meg, kiemelhető-e valami!',
      theory: `<p>A nevezetes azonosságokat visszafelé olvasva szorzattá alakíthatunk:</p>
<div class="rule">${pretty('a^2-b^2')} = ${pretty('(a+b)(a-b)')}<br>${pretty('a^2+2ab+b^2')} = ${pretty('(a+b)^2')}<br>${pretty('a^2-2ab+b^2')} = ${pretty('(a-b)^2')}</div>
<p><b>Hogyan ismered fel?</b></p>
<ul><li><b>Két tag, köztük mínusz, mindkettő négyzet</b> (pl. ${P('x^2')}, ${P('25')} = ${P('5^2')}, ${P('9y^2')} = ${P('(3y)^2')}): két négyzet különbsége.</li>
<li><b>Három tag</b>, az első és az utolsó négyzet, a középső pedig ezek alapjainak kétszeres szorzata: teljes négyzet.</li></ul>
<div class="ex-box">${pretty('4x^2-9')} = ${pretty('(2x+3)(2x-3)')}</div><div class="ex-box">${pretty('x^2-10x+25')} = ${pretty('(x-5)^2')}</div>
<p><b>Mindig kezdd kiemeléssel!</b> ${P('2x^2-18')} = ${P('2(x^2-9)')} = ${P('2(x+3)(x-3)')}.</p>
<div class="warn"><b>Gyakori hibák:</b> két négyzet <b>összege</b> (pl. ${P('x^2+9')}) nem alakítható így szorzattá. Teljes négyzetnél ellenőrizd a középső tagot: ${P('x^2+6x+9')} = ${P('(x+3)^2')}, de ${P('x^2+5x+9')} nem teljes négyzet.</div>`
    },

    /* ---------- algebrai törtek ---------- */
    t10: {
      hint: 'Bontsd szorzattá a számlálót és a nevezőt is (kiemelés, nevezetes azonosság), írd fel a kikötést, majd egyszerűsíts a közös tényezőkkel.',
      theory: `<p>Az <b>algebrai tört</b> olyan tört, amelynek számlálójában és nevezőjében algebrai kifejezés áll, pl. ${K.m(FR('x^2-9', 'x+3'))}.</p>
<p><b>Kikötés:</b> a nevező nem lehet 0. Itt: ${P('x+3')} ≠ 0, vagyis ${P('x')} ≠ −3.</p>
<p><b>Egyszerűsítés lépései:</b></p>
<ol><li>Bontsd <b>szorzattá</b> a számlálót és a nevezőt.</li><li>Írd fel a <b>kikötést</b> (a nevező szorzatalakjából könnyű leolvasni: egyik tényező sem lehet 0).</li><li>Egyszerűsíts a <b>közös tényezőkkel</b>.</li></ol>
<div class="ex-box">${FR('x^2-9', 'x^2+6x+9')} = ${FR('(x+3)(x-3)', '(x+3)^2')} = ${FR('x-3', 'x+3')}, &nbsp;ha ${P('x')} ≠ −3</div>
<div class="ex-box">${FR('5x+10', '3x+6')} = ${FR('5(x+2)', '3(x+2)')} = ${FR('5', '3')}, &nbsp;ha ${P('x')} ≠ −2</div>
<div class="warn"><b>Gyakori hiba:</b> csak <b>tényezővel</b> szabad egyszerűsíteni, taggal nem! ${K.m(FR('x+3', 'x'))} ≠ 3 és ${K.m(FR('x^2-9', 'x-3'))} ≠ ${P('x-3')}. Előbb mindig alakíts szorzattá!</div>
<p class="muted small">A válaszban a többtagú számlálót és nevezőt tedd zárójelbe, pl. (x-3)/(x+3).</p>`
    },
    t11: {
      hint: 'Szorzásnál a számlálókat és a nevezőket összeszorozzuk; osztásnál az osztó reciprokával szorzunk. Előtte bonts mindent szorzattá, és egyszerűsíts!',
      theory: `<p>Az algebrai törtekkel ugyanúgy számolunk, mint a közönséges törtekkel:</p>
<div class="rule">${FR('A', 'B')} · ${FR('C', 'D')} = ${FR('A*C', 'B*D')} &nbsp;&nbsp;&nbsp; ${FR('A', 'B')} : ${FR('C', 'D')} = ${FR('A', 'B')} · ${FR('D', 'C')}</div>
<ol><li>Bonts szorzattá minden számlálót és nevezőt.</li><li>Kikötés: egyik nevező sem lehet 0; <b>osztásnál</b> az osztó számlálója sem (mert a reciproka a nevezőbe kerül).</li><li>Szorzás előtt egyszerűsíts „keresztben” is: bármelyik számláló bármelyik nevezővel egyszerűsíthető.</li><li>A végén szorozz össze, ami maradt.</li></ol>
<div class="ex-box">${FR('x^2-4', '3x')} · ${FR('6x', 'x+2')} = ${FR('(x+2)(x-2)', '3x')} · ${FR('6x', 'x+2')} = ${pretty('2(x-2)')}, &nbsp;ha ${P('x')} ≠ 0 és ${P('x')} ≠ −2</div>
<div class="ex-box">${FR('x+1', 'x')} : ${FR('x^2-1', 'x^2')} = ${FR('x+1', 'x')} · ${FR('x^2', '(x+1)(x-1)')} = ${FR('x', 'x-1')}, &nbsp;ha ${P('x')} ≠ 0, ±1</div>
<div class="warn"><b>Gyakori hiba:</b> osztásnál kimarad az osztó számlálójára vonatkozó kikötés, vagy nem az osztót, hanem az osztandót fordítod meg.</div>`
    },
    t12: {
      theory: '<p>Vegyes feladatok a szorzattá alakításból és az algebrai törtekből. Gondold végig:</p><div class="rule prose">1. Van minden tagban közös tényező? → kiemelés (mindig ezzel kezdj!)<br>2. Négy tag, nincs közös tényező? → csoportosítás<br>3. Két négyzet különbsége vagy teljes négyzet? → nevezetes azonosság<br>4. Tört? → szorzattá bontás, kikötés, egyszerűsítés</div>'
    }
  };
})();
