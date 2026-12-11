/* K.Poly – egész együtthatós polinomok (több változóval is) beolvasása, számolás, kiírás,
   valamint a diák válaszának ellenőrzése: kibontott alak, szorzattá alakított alak, algebrai tört.
   Ábrázolás: {'xx':3,'x':-2,'':5} = 3x² − 2x + 5 (a kulcs a betűk rendezett sorozata).
   Újrahasznosítható: bármely app betöltheti a math.js után. */
(function () {
  'use strict';
  const gcd = K.gcd;

  /* ---------- szöveges segédek: tm('-3','x^2') → '-3x^2' ---------- */
  const tm = (c, m) => (!m ? '' + c : c == 1 ? m : c == -1 ? '-' + m : c + m);
  const sum = ts => ts.reduce((s, t, i) => (i ? s + (t[0] == '-' ? t : '+' + t) : t), '');
  const br = ts => '(' + sum(ts) + ')';

  /* ---------- polinom-számolás ---------- */
  const clean = p => { for (const k in p) if (!p[k]) delete p[k]; return p; };
  const add = (p, q) => { const r = { ...p }; for (const k in q) r[k] = (r[k] || 0) + q[k]; return clean(r); };
  const neg = p => { const r = {}; for (const k in p) r[k] = -p[k]; return r; };
  const mul = (p, q) => { const r = {}; for (const a in p) for (const b in q) { const k = (a + b).split('').sort().join(''); r[k] = (r[k] || 0) + p[a] * q[b]; } return clean(r); };
  const cst = n => (n ? { '': n } : {});
  const same = (p, q) => JSON.stringify(Object.keys(p).sort().map(k => [k, p[k]])) == JSON.stringify(Object.keys(q).sort().map(k => [k, q[k]]));
  const deg = p => Math.max(-1, ...Object.keys(p).map(k => k.length));
  const content = p => Object.values(p).reduce((g, c) => gcd(g, Math.abs(c)), 0);

  /* ---------- beolvasás ---------- */
  const norm = s => String(s).toLowerCase().replace(/²/g, '^2').replace(/³/g, '^3').replace(/[−–—]/g, '-').replace(/[·×⋅]/g, '*').replace(/:/g, '/').replace(/\s+/g, '');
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
    if (!s) throw 0;
    const r = expr(); if (i < s.length) throw 0; return r;
  }

  /* ---------- kiírás ---------- */
  const ms = k => [...new Set(k)].map(l => { const n = k.split(l).length - 1; return n > 1 ? l + '^' + n : l; }).join('');
  const fmt = p => { const ks = Object.keys(p).sort((a, b) => b.length - a.length || (a < b ? -1 : 1)); return ks.length ? sum(ks.map(k => tm(p[k], ms(k)))) : '0'; };
  const ex = s => fmt(parse(norm(s)));          // kifejezés-szöveg → kibontott, rendezett alak
  function pretty(s) {                          // '3x^2-(x+1)' → szép HTML
    let o = '', prev = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c == '^') { const m = s.slice(i + 1).match(/^\d+/); if (!m) { o += '^'; prev = c; continue; } o += '<sup>' + m[0] + '</sup>'; i += m[0].length; prev = 'd'; }
      else if (/[a-z]/.test(c)) { o += '<i>' + c + '</i>'; prev = c; }
      else if (c == '+' || c == '-') { const u = i == 0 || '(*+-/'.includes(prev), g = c == '-' ? '−' : '+'; o += u ? g : ' ' + g + ' '; prev = c; }
      else if (c == '*') { o += '·'; prev = c; }
      else { o += c; prev = c; }
    }
    return o;
  }
  const P = s => K.m(pretty(s));

  /* legfelső szintű szétvágás egy jelnél (zárójelen belül nem) */
  function splitTop(s, ch) {
    const out = []; let d = 0, st = 0;
    for (let i = 0; i < s.length; i++) { const c = s[i]; if (c == '(') d++; else if (c == ')') d--; else if (c == ch && !d) { out.push(s.slice(st, i)); st = i + 1; } }
    out.push(s.slice(st)); return out;
  }
  const unwrap = s => { if (s[0] != '(' || s[s.length - 1] != ')') return s; let d = 0; for (let i = 0; i < s.length - 1; i++) { if (s[i] == '(') d++; else if (s[i] == ')') d--; if (!d) return s; } return s.slice(1, -1); };
  /* 'számláló/nevező' szép HTML-ként (előnézethez, megoldáshoz) */
  function prettyFrac(s) {
    const parts = splitTop(s, '/');
    if (parts.length == 1) return pretty(s);
    if (parts.length != 2) throw 0;
    return K.frac(pretty(unwrap(parts[0])), pretty(unwrap(parts[1])));
  }

  const EMPTY = { invalid: 'Írd be a válaszod, vagy használd az alatta lévő gombokat.' };
  const BAD = { invalid: 'Ezt a kifejezést nem tudom értelmezni. Ellenőrizd a zárójeleket és a jeleket!' };

  /* ---------- 1. kibontott, összevont alak ellenőrzése ---------- */
  function judge(raw, q) {
    const n = norm(raw); if (!n) return EMPTY;
    let p; try { p = parse(n); } catch (e) { return BAD; }
    if (!same(p, parse(norm(q)))) return { msg: 'Még nem jó.' };
    if (n.includes('(')) return { invalid: 'Az érték stimmel, de a válaszban még van zárójel. Bontsd fel teljesen!' };
    const seen = {};
    for (const t of n.split(/(?=[+-])/)) {
      if (!t) continue;
      let tp; try { tp = parse(t); } catch (e) { return BAD; }
      const ks = Object.keys(tp); if (ks.length != 1) continue;
      const L = t.replace(/\^\d+/g, '').match(/[a-z]/g) || [];
      if (new Set(L).size < L.length) return { invalid: 'Az érték stimmel, de az azonos betűket hatvány alakban írd (x·x helyett x²).' };
      if (seen[ks[0]]) return { invalid: 'Az érték stimmel, de még van összevonható tag. Vond össze őket!' };
      seen[ks[0]] = 1;
    }
    return { ok: true };
  }

  /* ---------- 2. szorzattá alakított alak ellenőrzése ----------
     A válasz tényezőkre bontása: előjel, majd számok, betűk és zárójeles kifejezések, hatványkitevővel.
     null, ha a válasz legfelső szinten nem szorzat. */
  function factors(n) {
    let i = 0; const out = [];
    if (n[0] == '+' || n[0] == '-') i++;
    while (i < n.length) {
      if (n[i] == '*') { i++; continue; }
      let t;
      if (n[i] == '(') { let d = 0, j = i; for (; j < n.length; j++) { if (n[j] == '(') d++; else if (n[j] == ')' && !--d) break; } if (j >= n.length) return null; t = n.slice(i, j + 1); i = j + 1; }
      else if (/\d/.test(n[i])) { t = n.slice(i).match(/^\d+/)[0]; i += t.length; }
      else if (/[a-z]/.test(n[i])) { t = n[i]; i++; }
      else return null;
      let e = 1; if (n[i] == '^') { const m = (n.slice(i + 1).match(/^\d+/) || [])[0]; if (!m) return null; e = +m; i += 1 + m.length; }
      out.push({ t, e });
    }
    return out;
  }
  /* k: a legalább kéttagú tényezők elvárt száma (multiplicitással) */
  function factorCheck(raw, target, k) {
    const n = norm(raw); if (!n) return EMPTY;
    let p; try { p = parse(n); } catch (e) { return BAD; }
    if (!same(p, parse(norm(target)))) return { msg: 'Még nem jó: ha visszaszorzod, nem az eredeti kifejezést kapod.' };
    const fs = factors(n);
    if (!fs || !fs.length) return { invalid: 'Az érték stimmel, de ez még nem szorzat. Írd fel tényezők szorzataként!' };
    let cnt = 0;
    for (const f of fs) {
      const q = parse(f.t), ks = Object.keys(q);
      if (ks.length < 2) continue;
      if (content(q) > 1) return { invalid: `Az érték stimmel, de a ${P(f.t)} tényezőből még kiemelhető egy szám.` };
      const common = [...new Set(ks.join(''))].filter(l => ks.every(kk => kk.includes(l)));
      if (common.length) return { invalid: `Az érték stimmel, de a ${P(f.t)} tényezőből még kiemelhető: ${P(common[0])}.` };
      cnt += f.e;
    }
    if (cnt < k) return { invalid: 'Az érték stimmel, de még tovább bontható szorzattá. Nézd meg, alkalmazható-e nevezetes azonosság!' };
    return { ok: true };
  }

  /* ---------- 3. algebrai tört ellenőrzése ----------
     A válasz egyetlen tört (számláló/nevező) vagy polinom. A cél (tN/tD) már nem egyszerűsíthető. */
  const topPM = s => { let d = 0; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c == '(') d++; else if (c == ')') d--; else if ((c == '+' || c == '-') && !d && i > 0) return true; } return false; };
  function readFrac(n) {
    const parts = splitTop(n, '/');
    if (parts.length > 2 || parts.some(x => !x)) return null;
    if (parts.length == 2 && parts.some(topPM)) return { paren: true };
    const N = parse(parts[0]), D = parts.length == 2 ? parse(parts[1]) : cst(1);
    return { N, D };
  }
  function fracCheck(raw, tN, tD) {
    const n = norm(raw); if (!n) return EMPTY;
    let f; try { f = readFrac(n); } catch (e) { return BAD; }
    if (!f) return { invalid: 'Egyetlen törtként add meg: számláló/nevező, a többtagú számlálót és nevezőt zárójelbe téve.' };
    if (f.paren) return { invalid: 'A többtagú számlálót és nevezőt tedd zárójelbe, pl. (x-3)/(x+3).' };
    if (!Object.keys(f.D).length) return { invalid: 'A nevező nem lehet 0.' };
    const N = parse(norm(tN)), D = parse(norm(tD));
    if (!same(mul(f.N, D), mul(N, f.D))) return { msg: 'Még nem jó: ez a tört nem egyenlő az eredetivel.' };
    if (deg(f.D) > deg(D) || gcd(content(f.N), content(f.D)) > 1)
      return { invalid: 'Az érték stimmel, de a tört még tovább egyszerűsíthető.' };
    return { ok: true };
  }

  K.Poly = { tm, sum, br, clean, add, neg, mul, cst, same, deg, content, norm, parse, fmt, ex, pretty, P, splitTop, unwrap, prettyFrac, judge, factors, factorCheck, readFrac, fracCheck };
})();
