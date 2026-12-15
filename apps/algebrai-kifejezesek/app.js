/* Algebrai kifejezések – 9. évfolyam: polinomműveletek, nevezetes azonosságok,
   szorzattá alakítás, algebrai törtek.
   Az app összeállítása: a generátorok (feladatok.js) és az elmélet (elmelet.js) témákká
   kapcsolása a közös motorhoz. A számolás és az ellenőrzés a K.Poly könyvtárban van. */
(function () {
  'use strict';
  const { fmt, parse, norm, pretty, prettyFrac, P, judge, factorCheck, fracCheck, unwrap } = K.Poly;
  const pu = s => pretty(unwrap(s));
  const { GEN, TH } = K.mod;
  const { prodStr, expStr } = K.mod.frac;
  const KEYS = [['x', 'x'], ['y', 'y'], ['x²', '^2'], ['^', '^'], ['(', '('], [')', ')'], ['+', '+'], ['−', '-'], ['⌫', '⌫']];
  const KEYS_AB = [['x', 'x'], ['y', 'y'], ['a', 'a'], ['b', 'b'], ['^', '^'], ['(', '('], [')', ')'], ['+', '+'], ['−', '-'], ['⌫', '⌫']];
  const KEYS_FR = [['x', 'x'], ['x²', '^2'], ['(', '('], [')', ')'], ['/', '/'], ['+', '+'], ['−', '-'], ['⌫', '⌫']];
  const num = n => (n < 0 ? '−' + -n : '' + n);
  /* gombsor a feladatban szereplő betűkkel (legfeljebb 3 betű) */
  const keysFor = (q, base) => { const ls = [...new Set((q.match(/[a-z]/g) || []))].slice(0, 3);
    return ls.length ? ls.map(l => [l, l]).concat(base.filter(k => !/^[a-z]$/.test(k[1])).map(k => k[1] == '^2' ? [ls[0] + '²', '^2'] : k)) : base; };

  /* ---------- kibontás ---------- */
  function expandTask(k) {
    const ans = fmt(parse(k.q));
    return {
      type: 'text', key: k.q, cap: 'Írd fel zárójel nélkül, összevonva!', q: pretty(k.q),
      input: { label: 'Válasz', placeholder: 'pl. 3x^2-5x+2', keys: keysFor(k.q, KEYS) },
      preview: s => pretty(norm(s)),
      check: s => judge(s, k.q),
      answer: pretty(ans), expected: ans,
      steps: k.mid ? [P(k.q) + ' = ' + P(k.mid), '= ' + P(ans) + ' (összevonás után)'] : [P(k.q) + ' = ' + P(ans)]
    };
  }

  /* ---------- szorzattá alakítás ---------- */
  function factorTask(k) {
    return {
      type: 'text', key: k.q, cap: 'Alakítsd szorzattá, amennyire csak lehet!', q: pretty(k.q),
      input: { label: 'Szorzatalak', placeholder: 'pl. 3x(2x-5)', keys: keysFor(k.q, KEYS_AB) },
      preview: s => pretty(norm(s)),
      check: s => factorCheck(s, k.q, k.k),
      answer: pretty(k.ans), expected: k.ans, steps: k.steps
    };
  }

  /* ---------- algebrai törtek ---------- */
  const fracHtml = ([N, D], f) => K.frac(pu(f(N)), pu(f(D)));
  const zerosTxt = (zs, v = 'x') => { if (!zs.length) return 'nincs kikötés'; const t = zs.map(z => `<i>${v}</i> ≠ ${num(z)}`); return t.length == 1 ? t[0] : t.slice(0, -1).join(', ') + ' és ' + t[t.length - 1]; };
  function fracTask(k) {
    const [N, D] = k.res, nS = prodStr(N), dS = prodStr(D);
    const isOne = D.c == 1 && !Object.keys(D.f).length;
    const expected = isOne ? nS : nS + '/' + (/^\d+$/.test(dS) ? dS : '(' + dS + ')');
    const opS = k.op == '*' ? ' · ' : k.op == ':' ? ' : ' : '';
    const q = k.fr.map(fr => fracHtml(fr, expStr)).join(opS);
    const fact = k.fr.map(fr => fracHtml(fr, prodStr)).join(opS);
    const resH = isOne ? pretty(nS) : K.frac(pu(nS), pu(dS));
    const steps = [`Szorzattá bontva: ${K.m(fact)}`, `Kikötés: ${zerosTxt(k.zeros, k.v)}` + (k.op == ':' ? ' (az osztó számlálója sem lehet 0)' : '')];
    if (k.op == ':') steps.push(`Az osztó reciprokával szorzunk: ${K.m(fracHtml(k.fr[0], prodStr) + ' · ' + fracHtml([k.fr[1][1], k.fr[1][0]], prodStr))}`);
    steps.push(`A közös tényezőkkel egyszerűsítve: ${K.m(resH)}`);
    const cap = !k.op ? 'Egyszerűsítsd a törtet!' : k.op == '*' ? 'Végezd el a szorzást, és egyszerűsíts!' : 'Végezd el az osztást, és egyszerűsíts!';
    return {
      type: 'text', key: q, cap, q,
      input: { label: 'Eredmény (számláló/nevező)', placeholder: 'pl. (x-3)/(x+3)', keys: k.v == 'x' ? KEYS_FR : KEYS_FR.map(x => x[1] == 'x' ? [k.v, k.v] : x[1] == '^2' ? [k.v + '²', '^2'] : x) },
      preview: s => prettyFrac(norm(s)),
      check: s => fracCheck(s, nS, dS),
      answer: K.m(resH) + `<br><small>Kikötés: ${zerosTxt(k.zeros, k.v)}</small>`, expected, steps,
      note: '<p><small>A többtagú számlálót és nevezőt tedd zárójelbe. A szorzatalakot nem kell kibontanod.</small></p>'
    };
  }
  /* kikötés felismerése (feleletválasztós) */
  function domainTask(k) {
    const fr = k.fr[0], key = zs => zs.join(',');
    const right = k.zeros, nz = K.mod.frac.zerosOf([fr[0]]);
    const cands = [nz, right.map(z => -z), right.slice(0, 1), right.slice(1), right.concat(nz), [0], []]
      .map(zs => [...new Set(zs)].sort((a, b) => a - b));
    const seen = new Set([key(right)]), wrong = [];
    for (const c of K.shuffle(cands)) { if (!seen.has(key(c))) { seen.add(key(c)); wrong.push(c); } }
    const opts = K.shuffle([right, ...wrong.slice(0, 3)]).map(zs => zerosTxt(zs, k.v));
    return {
      type: 'choice', key: 'k' + fracHtml(fr, expStr), cap: 'Milyen kikötést kell tenni a törtnél?', q: fracHtml(fr, expStr),
      options: opts, answer: zerosTxt(right, k.v), optClass: 'txt-opt',
      steps: [`A nevező nem lehet 0. Szorzattá bontva: ${K.m(fracHtml(fr, prodStr))}`, `A nevező akkor 0, ha valamelyik tényezője 0: ${zerosTxt(right, k.v)}.`],
      note: '<p><small>A kikötést mindig az <b>eredeti</b> törtből olvasd le, egyszerűsítés előtt!</small></p>'
    };
  }

  const task = id => (d) => {
    const k = GEN[id](d);
    if (k.kind == 'expand') return expandTask(k);
    if (k.kind == 'factor') return factorTask(k);
    if (!k.op && d < 3 && Math.random() < 0.3) return domainTask(k);
    return fracTask(k);
  };
  const T = (id, icon, name, example) => ({ id, icon, name, example, gen: task(id), hint: TH[id].hint, theory: TH[id].theory });

  K.app({
    id: 'algebrai-kifejezesek', title: 'Algebrai kifejezések', grade: 9, icon: '<i>a</i>+<i>b</i>', accent: 'blue',
    subtitle: 'polinomok, szorzattá alakítás, algebrai törtek',
    intro: 'Gyakorold az algebrai kifejezésekkel végzett műveleteket: összevonás, zárójelfelbontás, szorzás, nevezetes azonosságok, szorzattá alakítás és algebrai törtek.',
    legacy: [{ key: 'polinommester', xp: o => o.xp }],
    master: 'Algebramester',
    groups: [{ name: 'Alapműveletek', topics: ['t1', 't2'] }, { name: 'Szorzás', topics: ['t3', 't4', 't5'] },
      { name: 'Szorzattá alakítás', topics: ['t7', 't8', 't9'] }, { name: 'Algebrai törtek', topics: ['t10', 't11'] },
      { name: 'Dolgozat előtt', topics: ['t6', 't12'] }],
    topics: [
      T('t1', '<i>x</i>+<i>x</i>', 'Egynemű tagok összevonása', P('3x^2+2x^2') + ' = ' + P('5x^2')),
      T('t2', '−( )', 'Zárójelfelbontás előjelszabállyal', P('5x-(2x-3)') + ' = ' + P('3x+3')),
      T('t3', '<i>a</i>( )', 'Szorzás egytaggal', P('-2x(x^2-3x+4)')),
      T('t4', '( )( )', 'Zárójeles kifejezések szorzása', P('(x+3)(x-5)')),
      T('t5', '(<i>a</i>+<i>b</i>)<sup>2</sup>', 'Nevezetes azonosságok', P('(2x-3)^2')),
      T('t7', '<i>k</i>(…)', 'Kiemelés', P('6x^2-9x') + ' = ' + P('3x(2x-3)')),
      T('t8', '(+)(+)', 'Csoportosítás', P('xy+3x+2y+6') + ' = ' + P('(y+3)(x+2)')),
      T('t9', '<i>a</i><sup>2</sup>−<i>b</i><sup>2</sup>', 'Szorzattá alakítás nevezetes azonossággal', P('x^2-25') + ' = ' + P('(x+5)(x-5)')),
      T('t10', K.frac('<i>P</i>', '<i>Q</i>'), 'Algebrai törtek egyszerűsítése', K.m(K.frac(pretty('x^2-9'), pretty('x+3'))) + ' = ' + P('x-3')),
      T('t11', K.frac('<i>A</i>', '<i>B</i>') + ':', 'Algebrai törtek szorzása, osztása', K.m(K.frac(pretty('x+1'), pretty('x')) + ' : ' + K.frac(pretty('x^2-1'), pretty('x^2')))),
      { id: 't6', icon: 'dice', name: 'Vegyes: kibontás', mix: true, pool: ['t1', 't2', 't3', 't4', 't5'], theory: TH.t6.theory },
      { id: 't12', icon: 'dice', name: 'Vegyes: szorzattá alakítás és törtek', mix: true, pool: ['t7', 't8', 't9', 't10', 't11'], theory: TH.t12.theory }
    ],
    badges: [
      { id: 'nev', icon: '🎓', name: 'Azonosság-tudor', desc: 'Szerezd meg a nevezetes azonosságok 3 csillagát.', val: S => S.stars('t5'), goal: 3 },
      { id: 'szorzat', icon: '📦', name: 'Szorzattá alakító', desc: 'Szerezd meg a három szorzattá alakító téma összes csillagát.', val: S => S.stars('t7') + S.stars('t8') + S.stars('t9'), goal: 9 },
      { id: 'tort', icon: '✂️', name: 'Törtmester', desc: 'Szerezd meg az algebrai törtes témák összes csillagát.', val: S => S.stars('t10') + S.stars('t11'), goal: 6 }
    ]
  });
})();
