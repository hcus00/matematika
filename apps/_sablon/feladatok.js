/* SABLON – feladatgenerátorok (feladatok.js)
   Egy generátor a szintet (1–3) kapja, és egy feladat-objektumot ad vissza.
   A kész generátorokat a K.mod névtérbe tesszük, innen veszi át az app.js. */
(function () {
  'use strict';
  const { ri, frac, gcd } = K;                  // közös segédfüggvények: assets/js/math.js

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

  K.mod.GEN = { egy: egyszerusites, hasonl: osszehasonlitas };
})();
