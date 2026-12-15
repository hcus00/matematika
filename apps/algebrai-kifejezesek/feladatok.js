/* Algebrai kifejezések – feladatgenerátorok (d = 1, 2, 3 nehézség)
   Kimenet: K.mod.GEN = {t1 … t11}
   - kibontós (t1–t5):        {kind:'expand', q, mid}
   - szorzattá alakító (t7–t9): {kind:'factor', q, ans, k, steps}   (k: a többtagú tényezők elvárt száma)
   - algebrai tört (t10–t11):  {kind:'frac', op, fr:[[N,D],…], res:[N,D], zeros, steps}
     ahol egy N vagy D: {c: pozitív egész, f: {p: kitevő}} = c·∏(x+p)^kitevő  (p = 0 esetén x) */
(function () {
  'use strict';
  const { ri, pick, nz, gcd } = K;
  const { tm, sum, br, fmt, parse, ex, pretty } = K.Poly;
  const sh = K.shuffle;
  const nk = () => { let v; do v = nz(-9, 9); while (Math.abs(v) < 2); return v; };
  const rp = ms => ms.map(m => tm(nz(-9, 9), m));
  const wp = t => (t[0] == '-' ? '(' + t + ')' : t);
  const w = t => (t.length > 1 ? '(' + t + ')' : t);
  const sg = n => (n < 0 ? '' + n : '+' + n);              // előjeles szám: +3, -3
  const sgc = n => (n == 1 ? '+' : n == -1 ? '-' : sg(n));   // előjeles szorzó: +3, −, +
  const H = s => K.m(pretty(s));

  /* ================= betűk =================
     A generátorok x-szel és y-nal dolgoznak, a kész feladatban ezeket véletlen betűkre cseréljük,
     hogy ne mindig ugyanaz a betű szerepeljen. */
  const PAIRS = [['x', 'y'], ['x', 'y'], ['a', 'b'], ['m', 'n'], ['p', 'q'], ['a', 'c'], ['t', 's']];
  const pair = () => pick(PAIRS);
  const ren = (s, [A, B]) => s.replace(/x/g, '\u0001').replace(/y/g, B).replace(/\u0001/g, A);
  const E = (q, mid, V) => ({ kind: 'expand', q: ren(q, V), mid: mid && ren(mid, V) });
  const L1 = () => rp(['x', '']), L2 = () => rp(['x', 'y']), Q3 = () => rp(['x^2', 'x', '']);
  const pm = () => pick(['+', '-']);

  /* ================= 1. kibontás, összevonás ================= */
  function g1(d) {
    const pool = d == 1 ? pick([['x', ''], ['x', ''], ['x', 'y']]) : d == 2 ? pick([['x^2', 'x', ''], ['x^2', 'x', ''], ['x', 'y', ''], ['x^2', 'x', 'y']])
      : sh(['x^2', 'xy', 'y^2', 'x', 'y', '']).slice(0, 3);
    const ts = [];
    for (const m of pool) { let cs; do cs = Array.from({ length: d == 3 ? 2 : 2 + (d == 2 ? ri(0, 1) : 0) }, () => nz(-9, 9)); while (!cs.reduce((a, b) => a + b)); cs.forEach(c => ts.push(tm(c, m))); }
    return E(sum(sh(ts)), null, pair());
  }
  function g2(d) {
    const V = pair(), v = ri(0, 2);
    if (d == 1) {
      if (v == 0) return E(br(L1()) + pm() + br(L1()), null, V);                                   // (3x−2) − (x+5)
      if (v == 1) return E(nz(-9, 9) + '-' + br(L1()), null, V);                                   // 7 − (2x−3)
      return E(tm(nz(-9, 9), 'x') + '-' + br(L1()) + sg(nz(-9, 9)), null, V);                       // 4x − (x+5) + 3
    }
    if (d == 2) {
      if (v == 0) return E(tm(nz(-9, 9), 'x') + pm() + br(L1()) + pm() + br(L1()), null, V);
      if (v == 1) return E(br(L2()) + pm() + br(L2()) + pm() + br(L2()), null, V);                  // két betűvel
      return E(tm(nz(-9, 9), 'x') + '-(' + tm(nz(-9, 9), 'x') + '-' + br(L1()) + ')', null, V);       // egymásba ágyazott zárójel
    }
    if (v == 0) return E(br(Q3()) + pm() + br(Q3()) + pm() + br(rp(['x^2', 'x'])), null, V);
    if (v == 1) return E('x^2-(' + sum(rp(['x^2', 'x'])) + '-' + br(Q3()) + ')' + sg(nz(-9, 9)), null, V);
    return E(br(rp(['x^2', 'xy', 'y^2'])) + pm() + br(rp(['x^2', 'xy', 'y^2'])), null, V);
  }
  function g3(d) {
    const V = pair(), mid = (k, B) => B.map(t => wp(k) + '*' + wp(t)).join('+');
    let k, B;
    if (d == 1) { k = '' + nk(); B = L1(); if (Math.random() < 0.35) B.reverse(); return E(k + br(B), mid(k, B), V); }   // −3(4 − 2x) is
    if (d == 2) {
      const v = ri(0, 2);
      k = tm(nk(), v == 2 ? pick(['x', 'y']) : 'x');
      B = v == 0 ? L1() : v == 1 ? Q3() : L2();
      return E(k + br(B), mid(k, B), V);
    }
    const v = ri(0, 2);
    if (v == 0) return E(tm(ri(2, 5), 'x') + br(L1()) + pm() + ri(2, 4) + br(rp(['x^2', 'x'])), null, V);
    if (v == 1) return E(tm(ri(2, 5), 'x') + br(L2()) + '-' + tm(ri(2, 4), 'y') + br(L2()), null, V);    // 3a(a−2b) − 2b(a+b)
    return E(nk() + br(L1()) + pm() + tm(ri(2, 5), 'x') + br(L1()) + sg(nz(-9, 9)), null, V);
  }
  function g4(d) {
    const V = pair();
    let A, B;
    if (d == 1) {
      A = ['x', '' + nz(-9, 9)]; B = ['x', '' + nz(-9, 9)];
      if (Math.random() < 0.35) B = ['' + nz(-9, 9), pick(['x', '-x'])];                          // (x+2)(3−x)
    } else if (d == 2) {
      if (Math.random() < 0.35) { A = [tm(nz(-3, 3), 'x'), tm(nz(-5, 5), 'y')]; B = [tm(nz(-3, 3), 'x'), tm(nz(-5, 5), 'y')]; }
      else { A = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; B = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; }
    } else {
      const v = ri(0, 2);
      if (v == 1) return E(br(['x', '' + nz(-9, 9)]) + br(['x', '' + nz(-9, 9)]) + '-' + br(['x', '' + nz(-9, 9)]) + '^2', null, V);   // (x+3)(x−2) − (x−1)²
      if (v == 2) return E(br([tm(nz(-3, 3), 'x'), '' + nz(-9, 9)]) + br(['x', '' + nz(-9, 9)]) + pm() + br(['x', '' + nz(-9, 9)]) + br(['x', '' + nz(-9, 9)]), null, V);
      A = rp(['x^2', 'x', '']).map((t, j) => (j ? t : tm(nz(-4, 4), 'x^2'))); B = L1(); if (Math.random() < 0.5) [A, B] = [B, A];
    }
    return E(br(A) + br(B), A.flatMap(a => B.map(b => wp(a) + '*' + wp(b))).join('+'), V);
  }
  function g5(d) {
    const V = pair();
    let A, B;
    if (d == 3 && Math.random() < 0.4) { A = 'x^2'; B = '' + ri(1, 9); }                          // (x² − 3)²
    else { A = d == 1 ? 'x' : tm(ri(2, 4), 'x'); B = d == 3 ? tm(ri(2, 5), 'y') : '' + ri(1, 9); }
    if (d < 3 && Math.random() < 0.35) [A, B] = [B, A];                                             // (5 − x)², (3 + 2x)(3 − 2x)
    if (Math.random() < 0.6) { const s = pm(); return E('(' + A + s + B + ')^2', w(A) + '^2' + s + '2*' + A + '*' + B + '+' + w(B) + '^2', V); }
    const q = Math.random() < 0.5 ? '(' + A + '+' + B + ')(' + A + '-' + B + ')' : '(' + A + '-' + B + ')(' + A + '+' + B + ')';
    return E(q, w(A) + '^2-' + w(B) + '^2', V);
  }

  /* ================= 2. szorzattá alakítás ================= */
  const lin = (a, L, b, L2 = '') => sum([tm(a, L), tm(b, L2)]);   // ax + b vagy ax + by
  const F = (q, ans, k, steps) => ({ kind: 'factor', q, ans, k, steps });
  const LET = ['x', 'a', 'y', 'b', 't', 'm', 'n'];

  /* kiemelés */
  function g7(d) {
    return K.retry(() => {
      if (d == 1) {
        const L = pick(LET), a = ri(1, 6), b = nz(-9, 9);
        if (gcd(a, b) != 1) return null;
        if (Math.random() < 0.6) {
          const k = ri(2, 9), ans = k + '(' + lin(a, L, b) + ')';
          return F(ex(ans), ans, 1, [`A tagok legnagyobb közös osztója ${k}, ezt emeljük ki.`, `Minden tagot elosztunk ${k}-vel: ${H(ans)}`]);
        }
        const ans = L + '(' + lin(a, L, b) + ')';
        return F(ex(ans), ans, 1, [`Mindkét tagban szerepel ${H(L)}, ezt emeljük ki.`, `Minden tagot elosztunk vele: ${H(ans)}`]);
      }
      const [X, Y] = pair();
      if (d == 2) {
        const v = ri(0, 2), k = ri(2, 6);
        if (v < 2) {
          const a = ri(1, 6), b = nz(-7, 7); if (gcd(a, b) != 1) return null;
          const m = v ? [X, Y].sort().join('') : X, ans = k + m + '(' + lin(a, X, b, Y) + ')';
          return F(ex(ans), ans, 1, [`Az együtthatók legnagyobb közös osztója ${k}, a közös betűs rész ${H(m)}.`, `Kiemeljük ${H(k + m)}-t, és minden tagot elosztunk vele: ${H(ans)}`]);
        }
        const a = ri(1, 5), b = nz(-9, 9), c = nz(-9, 9); if (gcd(gcd(a, b), c) != 1) return null;
        const ans = k + X + '(' + sum([tm(a, X + '^2'), tm(b, X), '' + c]) + ')';
        return F(ex(ans), ans, 1, [`Mindhárom tagban közös a ${k} szorzó és ${H(X)}: kiemeljük ${H(k + X)}-t.`, `A tagokat elosztjuk vele, a hányadosok kerülnek a zárójelbe: ${H(ans)}`]);
      }
      /* közös zárójeles tényező kiemelése */
      const v = ri(0, 3), p = nz(-7, 7), B = '(' + Y + sg(p) + ')';
      if (v == 2) {                                                     // (y+3)² + 2(y+3) = (y+3)(y+5)
        const n = nz(-6, 6); if (p + n == 0) return null;
        const ans = B + '(' + Y + sg(p + n) + ')';
        return F(B + '^2' + sgc(n) + B, ans, 2, [`Mindkét tagban szerepel a ${H(B)} tényező, hiszen ${H(B + '^2')} = ${H(B + B)}.`, `Kiemelve: ${H(B + '(' + B + sg(n) + ')')}, a második zárójelben összevonva: ${H(ans)}`]);
      }
      if (v == 3) {                                                     // a(y−4) − (y−4) = (y−4)(a−1)
        const s = pm(), ans = B + '(' + X + s + '1)';
        return F(X + B + s + B, ans, 2, [`A második tag is ${H(B)} szorzata, csak az 1-es szorzó nincs kiírva: ${H(s + '1' + B)}.`, `Kiemelve a ${H(B)} tényezőt: ${H(ans)}`]);
      }
      const m = ri(2, 7), n = nz(-9, 9);
      if (gcd(m, n) != 1) return null;
      const ans = B + '(' + lin(m, X, n) + ')';
      if (v == 0) {
        const q = tm(m, X) + B + sgc(n) + B;
        return F(q, ans, 2, [`Mindkét tagban szerepel a ${H(B)} tényező: ezt emeljük ki.`, `Ami a tagokban marad: ${H(tm(m, X))} és ${H('' + n)}, ezek kerülnek a második zárójelbe: ${H(ans)}`]);
      }
      /* előjelfordítással: n(L − |p|) = −n(|p| − L), csak p < 0 esetén */
      if (p > 0) return null;
      const Rr = '(' + -p + '-' + Y + ')', c2 = -n, t2 = sgc(c2) + Rr;
      const q = tm(m, X) + B + t2;
      return F(q, ans, 2, [`A második tag zárójelében a tagok fordított sorrendben állnak: ${H(Rr)} = −${H(B)}.`, `Így ${H(t2)} = ${H(sg(n) + B)}, és a ${H(B)} kiemelhető: ${H(ans)}`]);
    });
  }

  /* csoportosítás */
  function g8(d) {
    return K.retry(() => {
      if (d == 1) {
        const [X, Y] = pair(), p = nz(-9, 9), q = nz(-9, 9), ans = '(' + X + sg(p) + ')(' + Y + sg(q) + ')';
        if (Math.random() < 0.5) {
          const ts = [X + Y, tm(q, X), tm(p, Y), '' + p * q];
          return F(sum(ts), ans, 2, [`Csoportosítsuk az első két és az utolsó két tagot: ${H('(' + sum(ts.slice(0, 2)) + ')')} + ${H('(' + sum(ts.slice(2)) + ')')}`,
            `Mindkét csoportból kiemelünk: ${H(X + '(' + Y + sg(q) + ')' + sg(p) + '(' + Y + sg(q) + ')')}`, `A közös ${H('(' + Y + sg(q) + ')')} tényezőt kiemelve: ${H(ans)}`]);
        }
        const ts = [X + Y, tm(p, Y), tm(q, X), '' + p * q];                                            // más tagsorrend
        return F(sum(ts), ans, 2, [`Csoportosítsuk az első két és az utolsó két tagot: ${H('(' + sum(ts.slice(0, 2)) + ')')} + ${H('(' + sum(ts.slice(2)) + ')')}`,
          `Mindkét csoportból kiemelünk: ${H(Y + '(' + X + sg(p) + ')' + sg(q) + '(' + X + sg(p) + ')')}`, `A közös ${H('(' + X + sg(p) + ')')} tényezőt kiemelve: ${H(ans)}`]);
      }
      if (d == 2) {
        const [A, B, X] = pick([['a', 'b', 'x'], ['x', 'y', 'a'], ['m', 'n', 't'], ['p', 'q', 'x'], ['a', 'b', 'y']]);
        const m = ri(1, 5), n = nz(-5, 5), q = nz(-9, 9); if (gcd(m, n) != 1 || m == 1 && Math.abs(n) == 1) return null;
        const C = '(' + X + sg(q) + ')', ans = '(' + lin(m, A, n, B) + ')' + C;
        let g1 = [tm(m, A + X), tm(m * q, A)], g2 = [tm(n, B + X), tm(n * q, B)], mid = tm(m, A) + C + (n < 0 ? '' : '+') + tm(n, B) + C;
        if (Math.random() < 0.4) { [g1, g2] = [g2, g1]; mid = tm(n, B) + C + (m < 0 ? '' : '+') + tm(m, A) + C; }
        const ts = g1.concat(g2);
        return F(sum(ts), ans, 2, [`Csoportosítsunk: ${H('(' + sum(g1) + ')')} és ${H('(' + sum(g2) + ')')}`, `Kiemelés a csoportokból: ${H(mid)}`, `A közös ${H(C)} tényezőt kiemelve: ${H(ans)}`]);
      }
      const X = pick(['x', 'a', 'y', 't']), r = pick([1, 2, 3, 4, 5, 6, 7, 9, -2, -3, -5, -6, -7]), q = nz(-6, 6), c = pick([1, 1, 2, 3]);
      if (gcd(c, Math.abs(r)) != 1) return null;
      const C = '(' + X + sg(q) + ')', lead = tm(c, X + '^2'), ans = '(' + lead + sg(r) + ')' + C, val = ex(ans);
      return F(val, ans, 2, [`Csoportosítsunk: ${H('(' + sum([tm(c, X + '^3'), tm(c * q, X + '^2')]) + ')')} és ${H('(' + sum([tm(r, X), '' + r * q]) + ')')}`,
        `Kiemelés: ${H(lead + C + (r < 0 ? '' : '+') + r + C)}`, `A közös ${H(C)} tényezőt kiemelve: ${H(ans)}`]);
    });
  }

  /* nevezetes azonosságok visszafelé */
  function g9(d) {
    return K.retry(() => {
      if (d == 1) {
        const L = pick(LET), p = ri(1, 12);
        if (Math.random() < 0.5) {
          if (Math.random() < 0.3) {                                                                     // 25 − y² = (5 + y)(5 − y)
            const ans = '(' + p + '+' + L + ')(' + p + '-' + L + ')';
            return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(p * p + '-' + L + '^2')} = ${H(p + '^2-' + L + '^2')}`, `${H('a^2-b^2')} = ${H('(a+b)(a-b)')} alapján: ${H(ans)}`]);
          }
          const ans = '(' + L + '+' + p + ')(' + L + '-' + p + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(L + '^2-' + p * p)} = ${H(L + '^2-' + p + '^2')}`, `${H('a^2-b^2')} = ${H('(a+b)(a-b)')} alapján: ${H(ans)}`]);
        }
        const s = pm(), ans = '(' + L + s + p + ')^2';
        return F(ex(ans), ans, 2, [`Az első és az utolsó tag négyzet: ${H(L + '^2')} és ${H(p * p + '')} = ${H(p + '^2')}; a középső tag ${H(s + '2*' + L + '*' + p)}.`, `${H('a^2' + s + '2ab+b^2')} = ${H('(a' + s + 'b)^2')} alapján: ${H(ans)}`]);
      }
      const [X, Y] = pair();
      if (d == 2) {
        const a = ri(1, 5), b = ri(1, 7); if (gcd(a, b) != 1 || a == 1 && b == 1) return null;
        const A = tm(a, X), v = ri(0, 3);
        if (v == 0) {
          const B = tm(b, Y), ans = '(' + A + '+' + B + ')(' + A + '-' + B + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(ex(ans))} = ${H(w(A) + '^2-' + w(B) + '^2')}`, `Így: ${H(ans)}`]);
        }
        if (v == 1) {
          if (a == 1) return null;
          if (Math.random() < 0.4) {                                                                       // 9 − 4x²
            const ans = '(' + b + '+' + A + ')(' + b + '-' + A + ')';
            return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(ex(ans))} = ${H(b + '^2-' + w(A) + '^2')}`, `Így: ${H(ans)}`]);
          }
          const ans = '(' + A + '+' + b + ')(' + A + '-' + b + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(ex(ans))} = ${H(w(A) + '^2-' + b + '^2')}`, `Így: ${H(ans)}`]);
        }
        if (v == 3) {                                                                                     // x² − 6xy + 9y² = (x − 3y)²
          const s = pm(), B = tm(b, Y), ans = '(' + X + s + B + ')^2';
          if (b == 1) return null;
          return F(ex(ans), ans, 2, [`${H(ex(ans))}: az első tag ${H(X + '^2')}, az utolsó ${H(w(B) + '^2')}, a középső ${H(s + '2*' + X + '*' + B)}.`, `Teljes négyzet: ${H(ans)}`]);
        }
        if (a == 1) return null;
        const s = pm(), ans = '(' + A + s + b + ')^2';
        return F(ex(ans), ans, 2, [`${H(ex(ans))}: az első tag ${H(w(A) + '^2')}, az utolsó ${H(b + '^2')}, a középső ${H(s + '2*' + A + '*' + b)}.`, `Teljes négyzet: ${H(ans)}`]);
      }
      const p = ri(1, 9), v = ri(0, 3);
      if (v == 0) {
        const k = ri(2, 7), ans = k + '(' + X + '+' + p + ')(' + X + '-' + p + ')';
        return F(ex(ans), ans, 2, [`Először kiemelünk: ${H(ex(ans))} = ${H(k + '(' + X + '^2-' + p * p + ')')}`, `A zárójelben két négyzet különbsége áll: ${H(ans)}`]);
      }
      if (v == 1) {
        const ans = X + '(' + X + '+' + p + ')(' + X + '-' + p + ')';
        return F(ex(ans), ans, 2, [`Először kiemeljük ${H(X)}-t: ${H(X + '(' + X + '^2-' + p * p + ')')}`, `A zárójelben két négyzet különbsége áll: ${H(ans)}`]);
      }
      if (v == 3) {                                                                                       // 3x³ − 12x² + 12x = 3x(x − 2)²
        const k = ri(1, 5), s = pm(), ans = (k > 1 ? k : '') + X + '(' + X + s + p + ')^2';
        return F(ex(ans), ans, 2, [`Először kiemelünk: ${H(ex(ans))} = ${H((k > 1 ? k : '') + X + '(' + ex('(' + X + s + p + ')^2') + ')')}`, `A zárójelben teljes négyzet áll: ${H(ans)}`]);
      }
      const k = ri(2, 5), s = pm(), ans = k + '(' + X + s + p + ')^2';
      return F(ex(ans), ans, 2, [`Először kiemelünk: ${H(k + '(' + ex('(' + X + s + p + ')^2') + ')')}`, `A zárójelben teljes négyzet áll: ${H(ans)}`]);
    });
  }

  /* ================= 3. algebrai törtek ================= */
  let FV = 'x';                                             // a tört változója (feladatonként véletlen)
  const fx = p => (p == 0 ? FV : '(' + FV + sg(p) + ')');
  /* {c, f} → szorzatalak szövegként: 3x(x-2)^2 */
  const prodStr = t => {
    const keys = Object.keys(t.f).filter(p => t.f[p]).map(Number).sort((a, b) => Math.abs(a) - Math.abs(b) || b - a);
    const body = keys.map(p => fx(p) + (t.f[p] > 1 ? '^' + t.f[p] : '')).join('');
    return body ? (t.c == 1 ? body : t.c + body) : '' + t.c;
  };
  const expStr = t => ex(prodStr(t));
  const T = (c, f) => ({ c, f });
  /* nums/dens szorzata, egyszerűsítve */
  function reduce(nums, dens) {
    let cn = 1, cd = 1; const e = {};
    nums.forEach(t => { cn *= t.c; for (const p in t.f) e[p] = (e[p] || 0) + t.f[p]; });
    dens.forEach(t => { cd *= t.c; for (const p in t.f) e[p] = (e[p] || 0) - t.f[p]; });
    const g = gcd(cn, cd), N = T(cn / g, {}), D = T(cd / g, {});
    for (const p in e) { if (e[p] > 0) N.f[p] = e[p]; if (e[p] < 0) D.f[p] = -e[p]; }
    return [N, D];
  }
  const zerosOf = ts => [...new Set(ts.flatMap(t => Object.keys(t.f).map(p => -p)))].sort((a, b) => a - b);
  const twoP = () => { const p = nz(-9, 9); let q; do q = nz(-9, 9); while (Math.abs(q) == Math.abs(p)); return [p, q]; };
  const kmPair = () => { let k, m; do { k = ri(2, 9); m = ri(2, 9); } while (k == m); return [k, m]; };

  function fracTask(op, fr) {
    const [n1, d1] = fr[0], [n2, d2] = fr[1] || [];
    let res, zeros;
    if (!op) { res = reduce([n1], [d1]); zeros = zerosOf([d1]); }
    else if (op == '*') { res = reduce([n1, n2], [d1, d2]); zeros = zerosOf([d1, d2]); }
    else { res = reduce([n1, d2], [d1, n2]); zeros = zerosOf([d1, d2, n2]); }
    return { kind: 'frac', op, fr, res, zeros, v: FV };
  }
  const pickFV = () => (FV = pick(['x', 'x', 'a', 'y', 't', 'b']));
  function g10(d) {
    pickFV();
    const [p] = twoP(), [k, m] = kmPair(), q = -p;
    const L = [
      [[T(k, { [p]: 1 }), T(m, { [p]: 1 })], [T(1, { [p]: 1, [q]: 1 }), T(1, { [p]: 1 })], [T(1, { 0: 1, [p]: 1 }), T(k, { 0: 1 })]],
      [[T(1, { [p]: 1, [q]: 1 }), T(1, { [p]: 2 })], [T(k, { [p]: 1 }), T(1, { [p]: 1, [q]: 1 })], [T(1, { 0: 1, [p]: 1 }), T(1, { [p]: 1, [q]: 1 })], [T(k, { 0: 2 }), T(m, { 0: 1, [p]: 1 })]],
      [[T(k, { [p]: 1, [q]: 1 }), T(1, { [q]: 2 })], [T(1, { 0: 1, [p]: 1, [q]: 1 }), T(1, { 0: 1, [p]: 1 })], [T(k, { 0: 1, [p]: 1 }), T(1, { [p]: 2 })], [T(1, { [p]: 2 }), T(1, { [p]: 1, [q]: 1 })]]
    ][d - 1];
    return fracTask('', [pick(L)]);
  }
  function g11(d) {
    pickFV();
    const [p, q] = twoP(), [k, m] = kmPair(), r = -p;
    const L = [
      [['*', [T(1, { [p]: 1, [r]: 1 }), T(k, { 0: 1 })], [T(m, { 0: 1 }), T(1, { [p]: 1 })]],
       ['*', [T(k, { [p]: 1 }), T(1, { [q]: 1 })], [T(1, { [q]: 1 }), T(m, { 0: 1 })]]],
      [[':', [T(1, { [p]: 1, [r]: 1 }), T(k, { 0: 1 })], [T(1, { [p]: 1 }), T(m, { 0: 2 })]],
       [':', [T(k, { [p]: 1 }), T(1, { 0: 2 })], [T(1, { [p]: 1, [r]: 1 }), T(m, { 0: 1 })]],
       ['*', [T(1, { [p]: 2 }), T(k, { 0: 1 })], [T(m, { 0: 2 }), T(1, { [p]: 1, [r]: 1 })]]],
      [[':', [T(1, { [p]: 2 }), T(1, { [q]: 1, [-q]: 1 })], [T(k, { [p]: 1 }), T(1, { [-q]: 1 })]],
       ['*', [T(1, { [p]: 1, [r]: 1 }), T(1, { [p]: 2 })], [T(k, { [p]: 1 }), T(m, { [r]: 1 })]],
       [':', [T(1, { 0: 1, [p]: 1, [r]: 1 }), T(k, { [q]: 1 })], [T(1, { 0: 1, [r]: 1 }), T(1, { [q]: 1 })]]]
    ][d - 1];
    const [op, a, b] = pick(L);
    return fracTask(op, [a, b]);
  }

  K.mod.GEN = { t1: g1, t2: g2, t3: g3, t4: g4, t5: g5, t7: g7, t8: g8, t9: g9, t10: g10, t11: g11 };
  K.mod.frac = { prodStr, expStr, zerosOf, fx };
})();
