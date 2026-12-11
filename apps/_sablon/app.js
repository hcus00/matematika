/* ==========================================================================
   SABLON ÚJ APPHOZ – egy app három fájlból áll:
     elmelet.js    – az elméleti összefoglalók (K.mod.TH)
     feladatok.js  – a feladatgenerátorok (K.mod.GEN)
     app.js        – ez a fájl: a témák összeállítása és a K.app beállításai
   Ha egy számolórész több appnak is jól jönne, tedd az assets/js/lib mappába (pl. lib/polinom.js).
   1. Másold le ezt a mappát:  apps/_sablon  →  apps/<uj-app-id>
   2. Az index.html <title> sorát írd át; ha lib-fájl kell, vedd fel a <script> sorok közé.
   3. Írd meg az elméletet, a generátorokat és itt a témákat.
   4. Vedd fel az appot az assets/js/apps.js listába.
   5. Ellenőrzés: nyisd meg az appot, és a böngésző konzoljában futtasd:
      K.selfTest()   → üres lista, ha minden generált feladat helyes.
   A felületet, a pontozást, az XP-t, a csillagokat, a jelvényeket és a mentést
   a közös motor (assets/js/core.js) adja, ezzel itt nem kell foglalkozni.
   ========================================================================== */
(function () {
  'use strict';
  const frac = K.frac;
  const { GEN, TH } = K.mod;

  K.app({
    id: '_sablon', title: 'Sablon app', grade: 9, icon: 'Σ', accent: 'indigo',          // icon: rövid matematikai jel vagy beépített ikon (dice, search, parabola); accent: indigo | blue | orange | teal | violet
    subtitle: 'példa egy új apphoz',
    intro: 'Ez egy minta. Másold le, és írd át a témákat!',
    ranks: ['Kezdő', 'Tanonc', 'Gyakorló', 'Haladó', 'Mester', 'Nagymester'],   // 6 rang: 0, 100, 250, 450, 700, 1000 XP
    // modes: [{ id: 'num', name: 'Számokkal' }, { id: 'let', name: 'Betűkkel' }], // opcionális feladattípus-választó
    groups: [{ name: 'Törtek', topics: ['egy', 'hasonl'] }, { name: 'Dolgozat előtt', topics: ['mix'] }],
    topics: [
      { id: 'egy', icon: frac('<i>a</i>', '<i>b</i>'), name: 'Törtek egyszerűsítése', example: K.m(frac(6, 8) + ' = ' + frac(3, 4)), gen: GEN.egy, theory: TH.egy },
      { id: 'hasonl', icon: '&lt;', name: 'Törtek összehasonlítása', example: K.m(frac(2, 3) + ' &gt; ' + frac(3, 5)), gen: GEN.hasonl, theory: TH.hasonl },
      { id: 'mix', icon: 'dice', name: 'Vegyes feladatok', mix: true }        // a többi témából válogat
    ],
    badges: [                                     // opcionális saját jelvények a közösek mellé
      { id: 'tort', icon: '🍰', name: 'Törtmester', desc: 'Szerezd meg az egyszerűsítés 3 csillagát.', val: S => S.stars('egy'), goal: 3 }
    ]
  });
})();
