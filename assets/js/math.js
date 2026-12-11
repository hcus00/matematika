/* ==========================================================================
   Matek appok – közös matematikai segédfüggvények (K.*)
   Minden app használhatja őket: véletlenszámok, megjelenítés (tört, gyök,
   hatvány, binomiális együttható), számválaszok beolvasása és ellenőrzése.
   ========================================================================== */
(function () {
  'use strict';
  const K = (window.K = window.K || {});
  /* az éppen betöltött app részei (feladatok.js, elmelet.js) ide teszik, amit az app.js használ */
  K.mod = K.mod || {};

  /* ---------- véletlen ---------- */
  K.ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));          // egész [a; b]
  K.pick = a => a[Math.floor(Math.random() * a.length)];
  K.nz = (a, b) => { let v; do v = K.ri(a, b); while (!v); return v; };  // nem nulla egész
  K.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* addig hívja f-et, amíg az nem ad vissza értéket (a generátorok „return;”-nel dobhatnak el egy rossz próbát) */
  K.retry = (f, n = 3000) => { for (let i = 0; i < n; i++) { const r = f(); if (r) return r; } throw new Error('Nem sikerült feladatot generálni.'); };

  /* ---------- számelmélet ---------- */
  K.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  K.lcm = (a, b) => Math.abs(a * b) / K.gcd(a, b);
  K.isSq = n => n >= 0 && Number.isInteger(Math.sqrt(n));
  K.fact = n => (n <= 1 ? 1 : n * K.fact(n - 1));
  K.binomial = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

  /* ---------- megjelenítés (HTML) ---------- */
  K.num = x => String(x).replace('.', ',').replace(/^-/, '−');                 // −3,5
  K.fmt = n => Number(n).toLocaleString('hu-HU');                             // 43 949 268
  K.minus = h => String(h).replace(/(<[^>]*>)|-/g, (m, t) => t || '−');        // kötőjel → mínuszjel (címkéken kívül)
  K.m = h => `<span class="m">${h}</span>`;                                   // matematikai betűtípus
  K.sup = (b, e) => `${b}<sup>${e}</sup>`;
  K.frac = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
  /* négyzetgyök; ha törtet tartalmaz, nyújtható (SVG) gyökjelet kap */
  K.sqrt = x => {
    x = String(x);
    if (x.includes('class="fr"'))
      return `<span class="rt tall"><svg class="sg" viewBox="0 0 10 20" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12L2.5 10.5L5.5 20L10 0"/></svg><span class="rad">${x}</span></span>`;
    return `<span class="rt">√<span class="rad">${x}</span></span>`;
  };
  K.binom = (n, k) => `<span class="binom"><span><i>${n}</i><i>${k}</i></span></span>`;
  /* „tálcás” felírás: 5 · 4 · 3 */
  K.slots = a => a.map(x => `<span class="slot">${x}</span>`).join('<b class="slot-dot">·</b>');
  /* beviteli mező egy feladat szövegén belül (pl. kitevő) – „fields” típusú feladathoz */
  K.field = (key, label, cls = '') => `<input class="fld ${cls}" data-k="${key}" autocomplete="off" inputmode="numeric" aria-label="${label}">`;

  /* ---------- feleletválasztós lehetőségek ---------- */
  /* a helyes válasz + legfeljebb n−1 különböző rossz válasz */
  K.choices = (correct, wrongs, n = 4) => {
    correct = String(correct);
    const seen = new Set([correct]), out = [correct];
    for (const w of wrongs.map(String)) { if (w && !seen.has(w)) { seen.add(w); out.push(w); } if (out.length >= n) break; }
    return out;
  };

  /* ---------- számválasz beolvasása ---------- */
  /* „−3”, „2,5”, „8/27”, „-4 / 6” → {v, p, q, frac, int}; üres → null; hibás → false */
  K.readNum = s => {
    s = String(s).replace(/[\s ]/g, '').replace(/[−–]/g, '-').replace(/,/g, '.');
    if (!s) return null;
    const m = /^([+-]?\d+(?:\.\d+)?)(?:\/([+-]?\d+))?$/.exec(s);
    if (!m) return false;
    const p = +m[1], q = m[2] === undefined ? 1 : +m[2];
    if (!q) return false;
    return { v: p / q, p, q, frac: m[2] !== undefined, int: m[2] === undefined && /^[+-]?\d+$/.test(m[1]) };
  };
  /* ellenőrző függvényt ad vissza egy számválaszhoz.
     o.integer: csak egész szám; o.simplest: tört esetén a legegyszerűbb alak kell */
  K.numCheck = (target, o = {}) => s => {
    const r = K.readNum(s);
    if (r === null) return { invalid: 'Írj be egy választ!' };
    if (r === false || (o.integer && !r.int)) return { invalid: o.formatMsg || 'Számmal (vagy a/b alakú törttel) válaszolj!' };
    const ok = Math.abs(r.v - target) < 1e-9 * Math.max(1, Math.abs(target));
    if (ok && o.simplest && r.frac && (K.gcd(r.p, r.q) > 1 || r.q === 1 || !Number.isInteger(r.p)))
      return { invalid: 'Az érték jó, de a törtet még egyszerűsítened kell. Add meg a legegyszerűbb alakot!' };
    return ok ? { ok: true } : { msg: o.wrongMsg || 'Ez még nem jó.' };
  };
})();
