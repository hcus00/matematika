/* Polinommester – 9. évfolyam: polinomműveletek, nevezetes azonosságok */
(function () {
  'use strict';
  const { ri, pick, nz } = K;
  const nk = () => { let v; do v = nz(-9, 9); while (Math.abs(v) < 2); return v; };
  const sh = K.shuffle;
  const tm = (c, m) => (!m ? '' + c : c == 1 ? m : c == -1 ? '-' + m : c + m);
  const sum = ts => ts.reduce((s, t, i) => (i ? s + (t[0] == '-' ? t : '+' + t) : t), '');
  const br = ts => '(' + sum(ts) + ')';
  const rp = ms => ms.map(m => tm(nz(-9, 9), m));
  const wp = t => (t[0] == '-' ? '(' + t + ')' : t);
  const w = t => (t.length > 1 ? '(' + t + ')' : t);

  /* ---------- polinom-számolás: {'xx':3,'x':-2,'':5} ---------- */
  const clean = p => { for (const k in p) if (!p[k]) delete p[k]; return p; };
  const add = (p, q) => { const r = { ...p }; for (const k in q) r[k] = (r[k] || 0) + q[k]; return clean(r); };
  const neg = p => { const r = {}; for (const k in p) r[k] = -p[k]; return r; };
  const mul = (p, q) => { const r = {}; for (const a in p) for (const b in q) { const k = (a + b).split('').sort().join(''); r[k] = (r[k] || 0) + p[a] * q[b]; } return clean(r); };
  const cst = n => (n ? { '': n } : {});
  const norm = s => s.toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/[−–—]/g, '-').replace(/[·×⋅]/g, '*').replace(/\s+/g, '');
  function parse(s) {
    let i = 0; const pk = () => s[i];
    const atom = () => {
      const c = pk();
      if (c == '(') { i++; const r = expr(); if (pk() != ')') throw 0; i++; return r; }
      if (/\d/.test(c)) { const m = s.slice(i).match(/^\d+/)[0]; i += m.length; return cst(+m); }
      if (/[a-z]/.test(c)) { i++; return { [c]: 1 }; }
      throw 0;
    };
    const fac = () => {
      let b = atom();
      if (pk() == '^') { i++; const m = (s.slice(i).match(/^\d+/) || [])[0]; if (!m || +m > 8) throw 0; i += m.length; let r = { '': 1 }; for (let k = 0; k < +m; k++) r = mul(r, b); b = r; }
      return b;
    };
    const term = () => {
      let sg = 1; while (pk() == '+' || pk() == '-') if (s[i++] == '-') sg = -sg;
      let r = fac(); while (i < s.length && /[*a-z0-9(]/.test(pk())) { if (pk() == '*') i++; r = mul(r, fac()); }
      return sg < 0 ? neg(r) : r;
    };
    const expr = () => { let r = term(); while (pk() == '+' || pk() == '-') { const o = s[i++]; const t = term(); r = add(r, o == '-' ? neg(t) : t); } return r; };
    const r = expr(); if (i < s.length) throw 0; return r;
  }
  const same = (p, q) => JSON.stringify(Object.keys(p).sort().map(k => [k, p[k]])) == JSON.stringify(Object.keys(q).sort().map(k => [k, q[k]]));
  const ms = k => [...new Set(k)].map(l => { const n = k.split(l).length - 1; return n > 1 ? l + '^' + n : l; }).join('');
  const fmt = p => { const ks = Object.keys(p).sort((a, b) => b.length - a.length || (a < b ? -1 : 1)); return ks.length ? sum(ks.map(k => tm(p[k], ms(k)))) : '0'; };
  function pretty(s) {
    let o = '', prev = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c == '^') { const m = s.slice(i + 1).match(/^\d+/); if (!m) { o += '^'; prev = c; continue; } o += '<sup>' + m[0] + '</sup>'; i += m[0].length; prev = 'd'; }
      else if (/[a-z]/.test(c)) { o += '<i>' + c + '</i>'; prev = c; }
      else if (c == '+' || c == '-') { const u = i == 0 || '(*+-'.includes(prev), g = c == '-' ? '−' : '+'; o += u ? g : ' ' + g + ' '; prev = c; }
      else if (c == '*') { o += '·'; prev = c; }
      else { o += c; prev = c; }
    }
    return o;
  }
  const P = s => K.m(pretty(s));

  /* ---------- ellenőrzés: érték és forma ---------- */
  function judge(raw, q) {
    const n = norm(raw); if (!n) return { invalid: 'Írd be a válaszod, vagy használd az alatta lévő gombokat.' };
    let p; try { p = parse(n); } catch (e) { return { invalid: 'Ezt a kifejezést nem tudom értelmezni. Ellenőrizd a zárójeleket és a jeleket!' }; }
    if (!same(p, parse(q))) return { msg: 'Még nem jó.' };
    if (n.includes('(')) return { invalid: 'Az érték stimmel, de a válaszban még van zárójel. Bontsd fel teljesen!' };
    const seen = {};
    for (const t of n.split(/(?=[+-])/)) {
      if (!t) continue;
      let tp; try { tp = parse(t); } catch (e) { return { invalid: 'Ezt a kifejezést nem tudom értelmezni.' }; }
      const ks = Object.keys(tp); if (ks.length != 1) continue;
      const L = t.replace(/\^\d+/g, '').match(/[a-z]/g) || [];
      if (new Set(L).size < L.length) return { invalid: 'Az érték stimmel, de az azonos betűket hatvány alakban írd (x·x helyett x²).' };
      if (seen[ks[0]]) return { invalid: 'Az érték stimmel, de még van összevonható tag. Vond össze őket!' };
      seen[ks[0]] = 1;
    }
    return { ok: true };
  }

  /* ---------- feladatgenerátorok (d = 1, 2, 3) ---------- */
  function g1(d) {
    const pool = d == 1 ? ['x', ''] : d == 2 ? ['x^2', 'x', ''] : sh(['x^2', 'xy', 'y^2', 'x', 'y', '']).slice(0, 3);
    const ts = [];
    for (const m of pool) { let cs; do cs = Array.from({ length: d == 3 ? 2 : 2 + (d == 2 ? ri(0, 1) : 0) }, () => nz(-9, 9)); while (!cs.reduce((a, b) => a + b)); cs.forEach(c => ts.push(tm(c, m))); }
    return { q: sum(sh(ts)) };
  }
  function g2(d) {
    if (d == 1) return { q: br(rp(['x', ''])) + pick(['+', '-']) + br(rp(['x', ''])) };
    if (d == 2) return { q: tm(nz(-9, 9), 'x') + pick(['+', '-']) + br(rp(['x', ''])) + pick(['+', '-']) + br(rp(['x', ''])) };
    return { q: br(rp(['x^2', 'x', ''])) + pick(['+', '-']) + br(rp(['x^2', 'x', ''])) + pick(['+', '-']) + br(rp(['x^2', 'x'])) };
  }
  function g3(d) {
    let k, B;
    if (d == 1) { k = '' + nk(); B = rp(['x', '']); }
    else if (d == 2) { k = tm(nk(), 'x'); B = pick([rp(['x', '']), rp(['x^2', 'x', ''])]); }
    else return { q: tm(ri(2, 5), 'x') + br(rp(['x', ''])) + pick(['+', '-']) + ri(2, 4) + br(rp(['x^2', 'x'])) };
    return { q: k + br(B), mid: B.map(t => wp(k) + '*' + wp(t)).join('+') };
  }
  function g4(d) {
    let A, B;
    if (d == 1) { A = ['x', '' + nz(-9, 9)]; B = ['x', '' + nz(-9, 9)]; }
    else if (d == 2) { A = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; B = [tm(nz(-4, 4), 'x'), '' + nz(-9, 9)]; }
    else { A = rp(['x^2', 'x', '']).map((t, j) => (j ? t : tm(nz(-4, 4), 'x^2'))); B = rp(['x', '']); if (Math.random() < 0.5) [A, B] = [B, A]; }
    return { q: br(A) + br(B), mid: A.flatMap(a => B.map(b => wp(a) + '*' + wp(b))).join('+') };
  }
  function g5(d) {
    const A = d == 1 ? 'x' : tm(ri(2, 4), 'x'), B = d == 3 ? tm(ri(2, 5), 'y') : '' + ri(1, 9);
    if (Math.random() < 0.6) { const s = pick(['+', '-']); return { q: '(' + A + s + B + ')^2', mid: w(A) + '^2' + s + '2*' + A + '*' + B + '+' + w(B) + '^2' }; }
    const q = Math.random() < 0.5 ? '(' + A + '+' + B + ')(' + A + '-' + B + ')' : '(' + A + '-' + B + ')(' + A + '+' + B + ')';
    return { q, mid: w(A) + '^2-' + w(B) + '^2' };
  }

  /* a generátor eredményéből egységes feladat */
  const task = g => d => {
    const k = g(d), ans = fmt(parse(k.q));
    return {
      type: 'text', key: k.q, cap: 'Írd fel zárójel nélkül, összevonva!', q: pretty(k.q),
      input: { label: 'Válasz', placeholder: 'pl. 3x^2-5x+2', keys: [['x', 'x'], ['y', 'y'], ['x²', '^2'], ['^', '^'], ['(', '('], [')', ')'], ['+', '+'], ['−', '-'], ['⌫', '⌫']] },
      preview: s => { const v = norm(s); parse(v); return pretty(v); },
      check: s => judge(s, k.q),
      answer: pretty(ans), expected: ans,
      steps: k.mid ? [P(k.q) + ' = ' + P(k.mid), '= ' + P(ans) + ' (összevonás után)'] : [P(k.q) + ' = ' + P(ans)]
    };
  };

  K.app({
    id: 'polinommester', title: 'Polinommester', grade: 9, icon: '🐣',
    subtitle: 'polinomműveletek, nevezetes azonosságok',
    intro: 'Gyakorold a polinomokkal végzett műveleteket: összevonás, zárójelfelbontás, szorzás, nevezetes azonosságok.',
    legacy: { key: 'polinommester', xp: o => o.xp },
    ranks: ['Újonc', 'Tagfelismerő', 'Összevonó', 'Zárójelbontó', 'Szorzómester', 'Polinommester'],
    groups: [{ name: 'Alapműveletek', topics: ['t1', 't2'] }, { name: 'Szorzás', topics: ['t3', 't4', 't5'] }, { name: 'Dolgozat előtt', topics: ['t6'] }],
    topics: [
      { id: 't1', icon: '🧺', name: 'Egynemű tagok összevonása', example: P('3x^2+2x^2') + ' = ' + P('5x^2'), gen: task(g1),
        hint: 'Csak azokat vonhatod össze, amelyeknek a betűs része teljesen megegyezik (például x és x² nem egynemű).',
        theory: `<p>Két tag <b>egynemű</b>, ha a betűs részük (a változók és a kitevőik) teljesen megegyezik. Például ${P('3x^2')} és ${P('-5x^2')} egynemű, de ${P('3x^2')} és ${P('3x')} nem.</p><p>Az egynemű tagokat úgy vonjuk össze, hogy az együtthatókat összeadjuk, a betűs rész változatlan marad.</p><div class="ex-box">${pretty('3x^2-5x+2x^2+7x-4')} = ${pretty('5x^2+2x-4')}</div><div class="warn"><b>Gyakori hiba:</b> ${P('3x^2+2x')} nem ${P('5x^3')}: különböző betűs részű tagokat nem lehet összevonni.</div>` },
      { id: 't2', icon: '➖', name: 'Zárójelfelbontás előjelszabállyal', example: P('5x-(2x-3)') + ' = ' + P('3x+3'), gen: task(g2),
        hint: 'Pluszjel előtt a zárójel egyszerűen elhagyható, mínuszjel előtt minden tag előjele az ellenkezőjére változik.',
        theory: `<p>Ha a zárójel előtt <b>+</b> jel áll, a zárójel egyszerűen elhagyható. Ha <b>−</b> jel áll előtte, a zárójelben <b>minden</b> tag előjele az ellenkezőjére változik.</p><div class="ex-box">${pretty('5x-(2x-3)')} = ${pretty('5x-2x+3')} = ${pretty('3x+3')}</div><div class="warn"><b>Gyakori hiba:</b> csak a zárójel első tagjának előjelét változtatod meg. ${P('-(2x-3)')} = ${P('-2x+3')}, nem ${P('-2x-3')}.</div>` },
      { id: 't3', icon: '✖️', name: 'Szorzás egytaggal', example: P('-2x(x^2-3x+4)'), gen: task(g3),
        hint: 'A zárójel előtti tagot szorozd meg a zárójel minden tagjával. Figyelj az előjelekre és a kitevőkre!',
        theory: `<p>A zárójel előtti tagot a zárójel <b>minden</b> tagjával megszorozzuk: <span class="m"><i>a</i>(<i>b</i> + <i>c</i>) = <i>ab</i> + <i>ac</i></span>. Az együtthatókat összeszorozzuk, az azonos betűk kitevői összeadódnak: ${P('x*x^2')} = ${P('x^3')}.</p><div class="ex-box">${pretty('-2x(x^2-3x+4)')} = ${pretty('-2x^3+6x^2-8x')}</div><div class="warn"><b>Gyakori hiba:</b> negatív szorzónál elfelejtett előjelváltás: ${P('-2x*(-3x)')} = ${P('+6x^2')}.</div>` },
      { id: 't4', icon: '🔗', name: 'Zárójeles kifejezések szorzása', example: P('(x+3)(x-5)'), gen: task(g4),
        hint: 'Minden tagot szorozz minden taggal, és utána vond össze az egynemű tagokat.',
        theory: `<p>Minden tagot minden taggal megszorzunk, a végén összevonjuk az egynemű tagokat: <span class="m">(<i>a</i> + <i>b</i>)(<i>c</i> + <i>d</i>) = <i>ac</i> + <i>ad</i> + <i>bc</i> + <i>bd</i></span>.</p><div class="ex-box">${pretty('(x+3)(x-5)')} = ${pretty('x^2-5x+3x-15')} = ${pretty('x^2-2x-15')}</div><div class="warn"><b>Gyakori hiba:</b> kimarad egy szorzat. Két kéttagú szorzatánál összevonás előtt 4 tag van.</div>` },
      { id: 't5', icon: '✨', name: 'Nevezetes azonosságok', example: P('(2x-3)^2'), gen: task(g5),
        hint: '(a + b)² = a² + 2ab + b², (a − b)² = a² − 2ab + b², (a + b)(a − b) = a² − b². Ne felejtsd el a közbülső tagot!',
        theory: `<p>Három nevezetes azonosság:</p><div class="rule">${pretty('(a+b)^2')} = ${pretty('a^2+2ab+b^2')}<br>${pretty('(a-b)^2')} = ${pretty('a^2-2ab+b^2')}<br>${pretty('(a+b)(a-b)')} = ${pretty('a^2-b^2')}</div><div class="ex-box">${pretty('(2x-3)^2')} = ${pretty('4x^2-12x+9')}</div><div class="warn"><b>Gyakori hiba:</b> ${P('(a+b)^2')} nem egyenlő ${P('a^2+b^2')}-tel, mert hiányzik a közbülső tag (2<i>ab</i>)! Az együtthatót is négyzetre kell emelni: ${P('(2x)^2')} = ${P('4x^2')}.</div>` },
      { id: 't6', icon: '🎲', name: 'Vegyes feladatok', mix: true,
        theory: '<p>Vegyes feladatok az öt témakörből. Neked kell felismerned, melyik módszer kell:</p><div class="rule prose">1. Van zárójel, előtte szám vagy tag? → szorzás egytaggal<br>2. Két zárójel szorzata? → minden tagot minden taggal (vagy nevezetes azonosság)<br>3. Zárójel előtt csak előjel? → előjelszabály<br>4. A végén mindig vond össze az egynemű tagokat!</div>' }
    ],
    badges: [{ id: 'nev', icon: '🎓', name: 'Azonosság-tudor', desc: 'Szerezd meg a nevezetes azonosságok 3 csillagát.', val: S => S.stars('t5'), goal: 3 }]
  });
})();
