/* ==========================================================================
   SABLON ÚJ APPHOZ
   1. Másold le ezt a mappát:  apps/_sablon  →  apps/<uj-app-id>
   2. Az index.html <title> sorát írd át.
   3. Ebben a fájlban add meg a témákat, a generátorokat és az elméletet.
   4. Vedd fel az appot az assets/js/apps.js listába.
   5. Ellenőrzés: nyisd meg az appot, és a böngésző konzoljában futtasd:
      K.selfTest()   → üres lista, ha minden generált feladat helyes.
   A felületet, a pontozást, az XP-t, a csillagokat, a jelvényeket és a mentést
   a közös motor (assets/js/core.js) adja, ezzel itt nem kell foglalkozni.
   ========================================================================== */
(function () {
  'use strict';
  const { ri, pick, frac, gcd } = K;            // közös segédfüggvények: assets/js/math.js

  /* ---------- 1. példa: számválasz (type: 'text') ---------- */
  function egyszerusites(level) {
    const max = [0, 6, 12, 20][level];            // a szint (1–3) szabja meg a nehézséget
    let a, b; do { a = ri(1, max); b = ri(2, max); } while (gcd(a, b) > 1 || a === b);
    const k = ri(2, level + 2), p = a * k, q = b * k;
    return {
      type: 'text',
      cap: 'Egyszerűsítsd a törtet! A legegyszerűbb alakot add meg (pl. 2/3).',
      q: frac(p, q) + ' = ?',
      input: { label: 'Válasz', placeholder: 'pl. 2/3', keys: [['/', '/'], ['⌫', '⌫']] },
      check: K.numCheck(a / b, { simplest: true }),  // {ok} | {msg} rossz válasz | {invalid} formai hiba
      answer: b === 1 ? String(a) : frac(a, b),        // ezt mutatja a program megoldásként
      expected: b === 1 ? String(a) : `${a}/${b}`,     // önellenőrzéshez: ezt el kell fogadnia
      hint: 'Oszd el a számlálót és a nevezőt a legnagyobb közös osztójukkal.',
      steps: [`A legnagyobb közös osztó: (${p}; ${q}) = ${k}`, `${frac(p, q)} = ${frac(p + ' : ' + k, q + ' : ' + k)} = ${frac(a, b)}`]
    };
  }

  /* ---------- 2. példa: feleletválasztós (type: 'choice') ---------- */
  function osszehasonlitas(level) {
    const a = ri(1, 5 * level), b = ri(1, 5 * level), c = ri(2, 9), d = ri(2, 9);
    const x = a / c, y = b / d;
    const jo = x > y ? '&gt;' : x < y ? '&lt;' : '=';
    return {
      type: 'choice', cap: 'Melyik reláció igaz?',
      q: `${frac(a, c)} ☐ ${frac(b, d)}`,
      options: ['&lt;', '=', '&gt;'], answer: jo,
      hint: 'Hozd közös nevezőre a két törtet!',
      steps: [`${frac(a, c)} = ${frac(a * d, c * d)}, ${frac(b, d)} = ${frac(b * c, c * d)}`, `Tehát ${frac(a, c)} ${jo} ${frac(b, d)}`]
    };
  }

  K.app({
    id: '_sablon', title: 'Sablon app', grade: 9, icon: '🧪', subtitle: 'példa egy új apphoz',
    intro: 'Ez egy minta. Másold le, és írd át a témákat!',
    ranks: ['Kezdő', 'Tanonc', 'Gyakorló', 'Haladó', 'Mester', 'Nagymester'],   // 6 rang: 0, 100, 250, 450, 700, 1000 XP
    // modes: [{ id: 'num', name: 'Számokkal' }, { id: 'let', name: 'Betűkkel' }], // opcionális feladattípus-választó
    groups: [{ name: 'Törtek', topics: ['egy', 'hasonl'] }, { name: 'Dolgozat előtt', topics: ['mix'] }],
    topics: [
      { id: 'egy', icon: '✂️', name: 'Törtek egyszerűsítése', example: K.m(frac(6, 8) + ' = ' + frac(3, 4)), gen: egyszerusites,
        theory: `<p>A törtet úgy egyszerűsítjük, hogy a számlálót és a nevezőt ugyanazzal a nullától különböző számmal osztjuk.</p><div class="rule">${frac('a', 'b')} = ${frac('a : k', 'b : k')}</div><div class="warn"><b>Gyakori hiba:</b> csak a számlálót osztod el.</div>` },
      { id: 'hasonl', icon: '⚖️', name: 'Törtek összehasonlítása', example: K.m(frac(2, 3) + ' &gt; ' + frac(3, 5)), gen: osszehasonlitas,
        theory: '<p>Közös nevezőre hozva a nagyobb számlálójú tört a nagyobb.</p>' },
      { id: 'mix', icon: '🎲', name: 'Vegyes feladatok', mix: true }        // a többi témából válogat
    ],
    badges: [                                     // opcionális saját jelvények a közösek mellé
      { id: 'tort', icon: '🍰', name: 'Törtmester', desc: 'Szerezd meg az egyszerűsítés 3 csillagát.', val: S => S.stars('egy'), goal: 3 }
    ]
  });
})();
