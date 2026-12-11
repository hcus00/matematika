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
  const H = s => K.m(pretty(s));

  /* ================= 1. kibontás, összevonás ================= */
  function g1(d) {
    const pool = d == 1 ? ['x', ''] : d == 2 ? ['x^2', 'x', ''] : sh(['x^2', 'xy', 'y^2', 'x', 'y', '']).slice(0, 3);
    const ts = [];
    for (const m of pool) { let cs; do cs = Array.from({ length: d == 3 ? 2 : 2 + (d == 2 ? ri(0, 1) : 0) }, () => nz(-9, 9)); while (!cs.reduce((a, b) => a + b)); cs.forEach(c => ts.push(tm(c, m))); }
    return { kind: 'expand', q: sum(sh(ts)) };
  }
  function g2(d) {
    if (d == 1) return { kind: 'expand', q: br(rp(['x', ''])) + pick(['+', '-']) + br(rp(['x', ''])) };
    if (d == 2) return { kind: 'expand', q: tm(nz(-9, 9), 'x') + pick(['+', '-']) + br(rp(['x', ''])) + pick(['+', '-']) + br(rp(['x', ''])) };
    return { kind: 'expand', q: br(rp(['x^2', 'x', ''])) + pick(['+', '-']) + br(rp(['x^2', 'x', ''])) + pick(['+', '-']) + br(rp(['x^2', 'x'])) };
  }
  function g3(d) {
    let k, B;
    if (d == 1) { k = '' + nk(); B = rp(['x', '']); }
    else if (d == 2) { k = tm(nk(), 'x'); B = pick([rp(['x', '']), rp(['x^2', 'x', ''])]); }
    else return { kind: 'expand', q: tm(ri(2, 5), 'x') + br(rp(['x', ''])) + pick(['+', '-']) + ri(2, 4) + br(rp(['x^2', 'x'])) };
    return { kind: 'expand', q: k + br(B), mid: B.map(t => wp(k) + '*' + wp(t)).join('+') };
  }
  function g4(d) {
    let A, B;
    if (d == 1) { A = ['x', '' + nz(-9, 9)]; B = ['x', '' + nz(-9, 9)]; }
    else if (d == 2) { A = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; B = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; }
    else { A = rp(['x^2', 'x', '']).map((t, j) => (j ? t : tm(nz(-4, 4), 'x^2'))); B = rp(['x', '']); if (Math.random() < 0.5) [A, B] = [B, A]; }
    return { kind: 'expand', q: br(A) + br(B), mid: A.flatMap(a => B.map(b => wp(a) + '*' + wp(b))).join('+') };
  }
  function g5(d) {
    const A = d == 1 ? 'x' : tm(ri(2, 4), 'x'), B = d == 3 ? tm(ri(2, 5), 'y') : '' + ri(1, 9);
    if (Math.random() < 0.6) { const s = pick(['+', '-']); return { kind: 'expand', q: '(' + A + s + B + ')^2', mid: w(A) + '^2' + s + '2*' + A + '*' + B + '+' + w(B) + '^2' }; }
    const q = Math.random() < 0.5 ? '(' + A + '+' + B + ')(' + A + '-' + B + ')' : '(' + A + '-' + B + ')(' + A + '+' + B + ')';
    return { kind: 'expand', q, mid: w(A) + '^2-' + w(B) + '^2' };
  }

  /* ================= 2. szorzattá alakítás ================= */
  const lin = (a, L, b, L2 = '') => sum([tm(a, L), tm(b, L2)]);   // ax + b vagy ax + by
  const F = (q, ans, k, steps) => ({ kind: 'factor', q, ans, k, steps });

  /* kiemelés */
  function g7(d) {
    return K.retry(() => {
      if (d == 1) {
        const L = pick(['x', 'a', 'y']), a = ri(1, 6), b = nz(-9, 9);
        if (gcd(a, b) != 1) return null;
        if (Math.random() < 0.6) {
          const k = ri(2, 9), ans = k + '(' + lin(a, L, b) + ')';
          return F(ex(ans), ans, 1, [`A tagok legnagyobb közös osztója ${k}, ezt emeljük ki.`, `Minden tagot elosztunk ${k}-vel: ${H(ans)}`]);
        }
        const ans = L + '(' + lin(a, L, b) + ')';
        return F(ex(ans), ans, 1, [`Mindkét tagban szerepel ${H(L)}, ezt emeljük ki.`, `Minden tagot elosztunk ${H(L)}-szel: ${H(ans)}`]);
      }
      if (d == 2) {
        const v = ri(0, 2), k = ri(2, 6);
        if (v < 2) {
          const a = ri(1, 6), b = nz(-7, 7); if (gcd(a, b) != 1) return null;
          const m = v ? 'xy' : 'x', ans = k + m + '(' + lin(a, 'x', b, 'y') + ')';
          return F(ex(ans), ans, 1, [`Az együtthatók legnagyobb közös osztója ${k}, a közös betűs rész ${H(m)}.`, `Kiemeljük ${H(k + m)}-t, és minden tagot elosztunk vele: ${H(ans)}`]);
        }
        const a = ri(1, 5), b = nz(-9, 9), c = nz(-9, 9); if (gcd(gcd(a, b), c) != 1) return null;
        const ans = k + 'x(' + sum([tm(a, 'x^2'), tm(b, 'x'), '' + c]) + ')';
        return F(ex(ans), ans, 1, [`Mindhárom tagban közös a ${k} szorzó és az ${H('x')}: kiemeljük ${H(k + 'x')}-et.`, `A zárójelbe a tagok ${H(k + 'x')}-szel elosztva kerülnek: ${H(ans)}`]);
      }
      /* közös zárójeles tényező kiemelése */
      const L = pick(['y', 'a', 'b']), p = nz(-7, 7), m = ri(2, 7), n = nz(-9, 9);
      if (gcd(m, n) != 1) return null;
      const B = '(' + L + sg(p) + ')', ans = B + '(' + lin(m, 'x', n) + ')';
      if (Math.random() < 0.5) {
        const q = tm(m, 'x') + B + (n < 0 ? '-' + -n : '+' + n) + B;
        return F(q, ans, 2, [`Mindkét tagban szerepel a ${H(B)} tényező: ezt emeljük ki.`, `Ami a tagokban marad: ${H(tm(m, 'x'))} és ${H('' + n)}, ezek kerülnek a második zárójelbe: ${H(ans)}`]);
      }
      /* előjelfordítással: n(L − |p|) = −n(|p| − L), csak p < 0 esetén */
      if (p > 0) return null;
      const Rr = '(' + -p + '-' + L + ')', c2 = -n, t2 = (c2 < 0 ? '-' + -c2 : '+' + c2) + Rr;
      const q = tm(m, 'x') + B + t2;
      return F(q, ans, 2, [`A második tag zárójelében a tagok fordított sorrendben állnak: ${H(Rr)} = −${H(B)}.`, `Így ${H(t2)} = ${H(sg(n) + B)}, és a ${H(B)} kiemelhető: ${H(ans)}`]);
    });
  }

  /* csoportosítás */
  function g8(d) {
    return K.retry(() => {
      if (d == 1) {
        const [X, Y] = pick([['x', 'y'], ['a', 'b'], ['x', 'a']]), p = nz(-9, 9), q = nz(-9, 9);
        const ts = [X + Y, tm(q, X), tm(p, Y), '' + p * q], ans = '(' + X + sg(p) + ')(' + Y + sg(q) + ')';
        return F(sum(ts), ans, 2, [`Csoportosítsuk az első két és az utolsó két tagot: ${H('(' + sum(ts.slice(0, 2)) + ')')} + ${H('(' + sum(ts.slice(2)) + ')')}`,
          `Mindkét csoportból kiemelünk: ${H(X + '(' + Y + sg(q) + ')' + sg(p) + '(' + Y + sg(q) + ')')}`, `A közös ${H('(' + Y + sg(q) + ')')} tényezőt kiemelve: ${H(ans)}`]);
      }
      if (d == 2) {
        const m = ri(1, 5), n = nz(-5, 5), q = nz(-9, 9); if (gcd(m, n) != 1 || m == 1 && Math.abs(n) == 1) return null;
        const A = lin(m, 'a', n, 'b'), ts = [tm(m, 'ax'), tm(m * q, 'a'), tm(n, 'bx'), tm(n * q, 'b')], ans = '(' + A + ')(x' + sg(q) + ')';
        return F(sum(ts), ans, 2, [`Csoportosítsunk: ${H('(' + sum(ts.slice(0, 2)) + ')')} és ${H('(' + sum(ts.slice(2)) + ')')}`,
          `Kiemelés a csoportokból: ${H(tm(m, 'a') + '(x' + sg(q) + ')' + (n < 0 ? '' : '+') + tm(n, 'b') + '(x' + sg(q) + ')')}`, `A közös ${H('(x' + sg(q) + ')')} tényezőt kiemelve: ${H(ans)}`]);
      }
      const r = pick([1, 2, 3, 4, 5, 6, 7, 9, -2, -3, -5, -6, -7]), q = nz(-6, 6);
      const ans = '(x^2' + sg(r) + ')(x' + sg(q) + ')', val = ex(ans);
      return F(val, ans, 2, [`Csoportosítsunk: ${H('(' + sum(['x^3', tm(q, 'x^2')]) + ')')} és ${H('(' + sum([tm(r, 'x'), '' + r * q]) + ')')}`,
        `Kiemelés: ${H('x^2(x' + sg(q) + ')' + (r < 0 ? '' : '+') + r + '(x' + sg(q) + ')')}`, `A közös ${H('(x' + sg(q) + ')')} tényezőt kiemelve: ${H(ans)}`]);
    });
  }

  /* nevezetes azonosságok visszafelé */
  function g9(d) {
    return K.retry(() => {
      const L = pick(['x', 'a', 'y']);
      if (d == 1) {
        const p = ri(1, 12);
        if (Math.random() < 0.5) {
          const ans = '(' + L + '+' + p + ')(' + L + '-' + p + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(L + '^2-' + p * p)} = ${H(L + '^2-' + p + '^2')}`, `${H('a^2-b^2')} = ${H('(a+b)(a-b)')} alapján: ${H(ans)}`]);
        }
        const s = pick(['+', '-']), ans = '(' + L + s + p + ')^2';
        return F(ex(ans), ans, 2, [`Az első és az utolsó tag négyzet: ${H(L + '^2')} és ${H(p * p + '')} = ${H(p + '^2')}; a középső tag ${H(s + '2*' + L + '*' + p)}.`, `${H('a^2' + s + '2ab+b^2')} = ${H('(a' + s + 'b)^2')} alapján: ${H(ans)}`]);
      }
      if (d == 2) {
        const a = ri(1, 5), b = ri(1, 7); if (gcd(a, b) != 1 || a == 1 && b == 1) return null;
        const A = tm(a, 'x'), v = ri(0, 2);
        if (v == 0) {
          const B = tm(b, 'y'), ans = '(' + A + '+' + B + ')(' + A + '-' + B + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(ex(ans))} = ${H(w(A) + '^2-' + w(B) + '^2')}`, `Így: ${H(ans)}`]);
        }
        if (v == 1) {
          if (a == 1) return null;
          const ans = '(' + A + '+' + b + ')(' + A + '-' + b + ')';
          return F(ex(ans), ans, 2, [`Két négyzet különbsége: ${H(ex(ans))} = ${H(w(A) + '^2-' + b + '^2')}`, `Így: ${H(ans)}`]);
        }
        if (a == 1) return null;
        const s = pick(['+', '-']), ans = '(' + A + s + b + ')^2';
        return F(ex(ans), ans, 2, [`${H(ex(ans))}: az első tag ${H(w(A) + '^2')}, az utolsó ${H(b + '^2')}, a középső ${H(s + '2*' + A + '*' + b)}.`, `Teljes négyzet: ${H(ans)}`]);
      }
      const p = ri(1, 9), v = ri(0, 2);
      if (v == 0) {
        const k = ri(2, 7), ans = k + '(x+' + p + ')(x-' + p + ')';
        return F(ex(ans), ans, 2, [`Először kiemelünk: ${H(ex(ans))} = ${H(k + '(x^2-' + p * p + ')')}`, `A zárójelben két négyzet különbsége áll: ${H(ans)}`]);
      }
      if (v == 1) {
        const ans = 'x(x+' + p + ')(x-' + p + ')';
        return F(ex(ans), ans, 2, [`Először kiemeljük az ${H('x')}-et: ${H('x(x^2-' + p * p + ')')}`, `A zárójelben két négyzet különbsége áll: ${H(ans)}`]);
      }
      const k = ri(2, 5), s = pick(['+', '-']), ans = k + '(x' + s + p + ')^2';
      return F(ex(ans), ans, 2, [`Először kiemelünk: ${H(k + '(' + ex('(x' + s + p + ')^2') + ')')}`, `A zárójelben teljes négyzet áll: ${H(ans)}`]);
    });
  }

  /* ================= 3. algebrai törtek ================= */
  const fx = p => (p == 0 ? 'x' : '(x' + sg(p) + ')');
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
    return { kind: 'frac', op, fr, res, zeros };
  }
  function g10(d) {
    const [p] = twoP(), [k, m] = kmPair(), q = -p;
    const L = [
      [[T(k, { [p]: 1 }), T(m, { [p]: 1 })], [T(1, { [p]: 1, [q]: 1 }), T(1, { [p]: 1 })], [T(1, { 0: 1, [p]: 1 }), T(k, { 0: 1 })]],
      [[T(1, { [p]: 1, [q]: 1 }), T(1, { [p]: 2 })], [T(k, { [p]: 1 }), T(1, { [p]: 1, [q]: 1 })], [T(1, { 0: 1, [p]: 1 }), T(1, { [p]: 1, [q]: 1 })], [T(k, { 0: 2 }), T(m, { 0: 1, [p]: 1 })]],
      [[T(k, { [p]: 1, [q]: 1 }), T(1, { [q]: 2 })], [T(1, { 0: 1, [p]: 1, [q]: 1 }), T(1, { 0: 1, [p]: 1 })], [T(k, { 0: 1, [p]: 1 }), T(1, { [p]: 2 })], [T(1, { [p]: 2 }), T(1, { [p]: 1, [q]: 1 })]]
    ][d - 1];
    return fracTask('', [pick(L)]);
  }
  function g11(d) {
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
