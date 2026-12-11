/* ==========================================================================
   Matek appok – közös motor
   Egy app csak a tartalmát írja le (témák, feladatgenerátorok, elmélet), és
   meghívja a K.app({...}) függvényt. A felület, a játékmenet, a pontozás, az
   XP, a csillagok, a jelvények és a mentés minden appban ugyanaz.
   A konfiguráció és a feladatobjektum leírása: README.md.
   ========================================================================== */
(function () {
  'use strict';
  const K = (window.K = window.K || {});
  const $ = s => document.querySelector(s);

  /* ---------- közös beállítások ---------- */
  const LEVELS = ['Könnyű', 'Közepes', 'Nehéz'];
  const RANK_XP = [0, 100, 250, 450, 700, 1000];     // a 6 rang XP-határa
  const ROUND = 8;                                   // feladat egy körben
  const PASS = 0.7;                                  // csillaghoz szükséges arány
  const GRADE = p => (p >= 0.85 ? 5 : p >= 0.7 ? 4 : p >= 0.55 ? 3 : p >= 0.4 ? 2 : 1);
  const SAY = ['', 'Nézd át az elméletet, és kezdd a könnyű szinttel!', 'Az alap alakul. Még egy kör, és sokat javulsz.',
    'Közepes eredmény. A levezetésekből kiderül, hol csúszik el.', 'Szép munka!', 'Kiváló, szinte hibátlan!'];

  /* ---------- világos / sötét megjelenés (minden oldalon közös) ---------- */
  const THEME_KEY = 'matek:tema';
  K.applyTheme = () => {
    let t = null;
    try { t = localStorage.getItem(THEME_KEY); } catch (e) { }
    if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  };
  K.toggleTheme = () => {
    const cur = document.documentElement.dataset.theme;
    const dark = cur ? cur === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    try { localStorage.setItem(THEME_KEY, dark ? 'light' : 'dark'); } catch (e) { }
    K.applyTheme();
  };
  K.themeButton = () => '<button class="btn btn-ghost btn-icon" type="button" onclick="K.toggleTheme()" title="Világos vagy sötét megjelenés" aria-label="Világos vagy sötét megjelenés">🌓</button>';
  K.applyTheme();

  /* ======================================================================
     K.app(cfg) – egy gyakorló app létrehozása
     ====================================================================== */
  K.app = function (cfg) {
    const topics = cfg.topics, byId = {};
    topics.forEach(t => (byId[t.id] = t));
    const plain = topics.filter(t => !t.mix && !t.special);
    const levels = cfg.levels || LEVELS;
    const N = cfg.round || ROUND;
    const ranks = cfg.ranks || ['Kezdő', 'Tanonc', 'Gyakorló', 'Haladó', 'Mester', 'Nagymester'];
    const KEY = 'matek:' + cfg.id;

    /* ---------- mentés ---------- */
    const fresh = () => ({ v: 1, xp: 0, lv: {}, badges: {}, mode: cfg.modes ? cfg.modes[0].id : null,
      st: { ok: 0, run: 0, best: 0, perfect: 0, rounds: 0, hard5: 0, day: '', days: 0, tags: {}, seen: {} } });
    let DB = fresh();
    try {
      const s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) DB = Object.assign(fresh(), s, { st: Object.assign(fresh().st, s.st) });
      else if (cfg.legacy) {                             // a régi változat(ok) XP-jét átvesszük (összevont appnál összeadjuk)
        [].concat(cfg.legacy).forEach(L => {
          try { const o = JSON.parse(localStorage.getItem(L.key)); if (o) DB.xp += Math.max(0, Math.round(L.xp(o)) || 0); } catch (e) { }
        });
      }
    } catch (e) { }
    if (cfg.modes && !cfg.modes.some(m => m.id === DB.mode)) DB.mode = cfg.modes[0].id;
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } };

    /* ---------- csillagok, rang ---------- */
    const hasStar = (id, l) => !!(DB.lv[id] && DB.lv[id][l]);
    const starCount = id => [1, 2, 3].filter(l => hasStar(id, l)).length;
    const totalStars = () => topics.reduce((a, t) => a + starCount(t.id), 0);
    const starsHtml = id => `<span class="stars" aria-label="${starCount(id)} csillag a 3-ból" title="Minden szinten egy csillag szerezhető (legalább 70%)">${'★'.repeat(starCount(id))}<span>${'★'.repeat(3 - starCount(id))}</span></span>`;
    const rankIdx = () => { let i = 0; RANK_XP.forEach((x, j) => { if (DB.xp >= x) i = j; }); return i; };
    const CH = {};                                         // témánként kiválasztott szint
    const suggest = id => [1, 2, 3].find(l => !hasStar(id, l)) || 3;
    const levelOf = id => CH[id] || suggest(id);

    /* ---------- jelvények: [azonosító, ikon, név, leírás, állás(), cél] ---------- */
    const S = { get st() { return DB.st; }, get xp() { return DB.xp; }, stars: starCount, tag: t => DB.st.tags[t] || 0 };
    const BADGES = [
      ['first', '🌱', 'Első lépés', 'Adj egy helyes választ.', () => DB.st.ok, 1],
      ['s5', '🔥', 'Lendületben', '5 egymás utáni feladat elsőre helyes.', () => DB.st.best, 5],
      ['s15', '⚡', 'Megállíthatatlan', '15 egymás utáni feladat elsőre helyes.', () => DB.st.best, 15],
      ['perfect', '💯', 'Hibátlan kör', `Egy kör mind a ${N} feladata elsőre helyes.`, () => DB.st.perfect, 1],
      ['hard5', '🏔️', 'Hegymászó', 'Szerezz ötöst nehéz szinten.', () => DB.st.hard5, 1],
      ['days3', '📅', 'Rendszeres gyakorló', 'Gyakorolj 3 egymást követő napon.', () => DB.st.days, 3],
      ...(cfg.badges || []).map(b => [b.id, b.icon, b.name, b.desc, () => b.val(S), b.goal]),
      ['explorer', '🧭', 'Felfedező', `Mind a ${topics.length} témában teljesíts egy kört legalább 70%-kal.`, () => Object.keys(DB.st.seen).length, topics.length],
      ['r10', '💪', 'Kitartó', 'Teljesíts 10 kört legalább 70%-kal.', () => DB.st.rounds, 10],
      ['king', '👑', cfg.title, `Szerezd meg mind a ${topics.length * 3} csillagot.`, totalStars, topics.length * 3]];
    const award = () => { const got = BADGES.filter(b => !DB.badges[b[0]] && b[4]() >= b[5]); got.forEach(b => (DB.badges[b[0]] = 1)); if (got.length) save(); return got; };
    const badgeCount = () => BADGES.filter(b => DB.badges[b[0]]).length;
    const badgeNote = L => (L.length ? `<div class="fb gold">${L.map(b => `<div><span aria-hidden="true">${b[1]}</span> Új jelvény: <b>${b[2]}</b></div>`).join('')}</div>` : '');

    /* ---------- feladat készítése ---------- */
    let R = null;                                          // a futó kör állapota
    let queue = [];
    function make(topic, level, mode, rnd) {
      let src = topic;
      if (topic.mix && !topic.gen) {                       // vegyes: a többi témából, kiegyensúlyozottan
        const pool = topic.pool ? topic.pool.map(id => byId[id]) : plain;
        if (rnd) src = pool[Math.floor(Math.random() * pool.length)];
        else { if (!queue.length) queue = K.shuffle(pool); src = queue.pop(); }
      }
      const T = src.gen(level, mode);
      T.topic = T.topic ? byId[T.topic] || src : src;
      T.type = T.type || 'choice';
      if (T.type === 'choice') T.options = K.shuffle(T.options);
      return T;
    }
    function newTask() {
      let T;
      for (let i = 0; i < 40; i++) { T = make(R.topic, R.level, DB.mode); if (!R.used.includes(T.key || T.q)) break; }
      R.used.push(T.key || T.q);
      Object.assign(R, { task: T, tries: 0, hint: false, over: false, fb: '', val: '', fv: {}, sel: -1 });
    }

    /* ---------- nézetek ---------- */
    let V = 'home', VT = null, sure = false;
    const nav = () => `<nav class="tabs" aria-label="Menü">${[['home', '📚 Témák'], ['all', '📖 Elmélet'], ['badges', `🏅 Jelvények ${badgeCount()}/${BADGES.length}`]]
      .map(([v, n]) => `<button class="tab" data-act="go" data-v="${v}" aria-current="${V === v ? 'page' : 'false'}">${n}</button>`).join('')}</nav>`;
    const back = (txt = '← Témák') => `<button class="btn btn-ghost btn-sm" data-act="go" data-v="home">${txt}</button>`;
    const levelSeg = (id, act = 'level') => `<div class="seg" role="group" aria-label="Nehézségi szint">${levels.map((n, i) =>
      `<button class="${levelOf(id) === i + 1 ? 'on' : ''}" aria-pressed="${levelOf(id) === i + 1}" data-act="${act}" data-topic="${id}" data-level="${i + 1}">${n}${hasStar(id, i + 1) ? ' ★' : ''}</button>`).join('')}</div>`;
    const modeSeg = () => (cfg.modes ? `<div class="mode"><span class="muted">${cfg.modeLabel || 'Feladatok'}:</span><div class="seg" role="group" aria-label="${cfg.modeLabel || 'Feladatok'}">${cfg.modes.map(m =>
      `<button class="${DB.mode === m.id ? 'on' : ''}" aria-pressed="${DB.mode === m.id}" data-act="mode" data-mode="${m.id}">${m.name}</button>`).join('')}</div>${cfg.modeNote ? `<span class="muted small">${cfg.modeNote}</span>` : ''}</div>` : '');

    function card(t) {
      return `<article class="card topic">
        <div class="topic-head"><span class="topic-icon" aria-hidden="true">${t.icon || '📘'}</span><h3>${t.name}</h3>${starsHtml(t.id)}</div>
        <div class="topic-eg">${t.example || (t.mix ? 'Minden téma keverve: neked kell felismerni a módszert.' : '')}</div>
        ${levelSeg(t.id)}
        <div class="row"><button class="btn" data-act="start" data-topic="${t.id}">Gyakorlás</button>${t.theory ? `<button class="btn btn-ghost" data-act="theory" data-topic="${t.id}">Elmélet</button>` : ''}</div>
      </article>`;
    }
    const groups = () => cfg.groups || [{ name: 'Témák', topics: topics.map(t => t.id) }];

    const VIEWS = {
      home: () => nav() + `<p class="lead">${cfg.intro || ''} Egy kör ${N} feladat. Minden témában három szint van; ha egy szinten legalább 70%-ot érsz el, csillagot kapsz.</p>` + modeSeg() +
        groups().map(g => `<section class="group"><h2>${g.name}</h2><div class="grid">${g.topics.map(id => card(byId[id])).join('')}</div></section>`).join('') +
        (cfg.guide ? `<details class="card guide"><summary>🧭 ${cfg.guide.title}</summary>${cfg.guide.html}</details>` : '') +
        `<p class="foot-tools"><button class="btn-link" data-act="reset">${sure ? 'Biztosan törlöd az összes haladásodat? Kattints még egyszer!' : 'Haladás törlése'}</button></p>`,

      theory: () => { const t = byId[VT];
        return `<div class="bar-top">${back()}<h2>${t.icon || ''} ${t.name}</h2></div><article class="card theory">${t.theory}</article>
          <div class="start-box">${levelSeg(t.id)}<button class="btn" data-act="start" data-topic="${t.id}">Gyakorlás indítása</button></div>`; },

      all: () => nav() + `<div class="bar-top noprint"><p class="lead">Az összes elméleti összefoglaló egy oldalon.</p><button class="btn btn-ghost btn-sm" onclick="window.print()">🖨️ Nyomtatás</button></div>` +
        topics.filter(t => t.theory).map(t => `<article class="card theory"><h2>${t.icon || ''} ${t.name}</h2>${t.theory}</article>`).join(''),

      badges: () => nav() + `<p class="lead">Legjobb sorozat: <b>${DB.st.best}</b> · Sikeres körök: <b>${DB.st.rounds}</b> · Napi sorozat: <b>${DB.st.days}</b> nap · Csillagok: <b>${totalStars()}/${topics.length * 3}</b></p>
        <ul class="badges">${BADGES.map(b => { const has = !!DB.badges[b[0]], c = Math.min(b[4](), b[5]);
          return `<li class="${has ? 'has' : ''}"><span class="ico" aria-hidden="true">${b[1]}</span><div><h3>${b[2]}</h3><p>${b[3]}</p><p class="state">${has ? '✓ Megszerezted' : b[5] > 1 ? `Itt tartasz: ${c} / ${b[5]}` : 'Még nincs meg'}</p></div></li>`; }).join('')}</ul>`,

      practice: () => {
        const T = R.task, done = R.over;
        const dots = Array.from({ length: N }, (_, i) => `<span class="dot ${R.res[i] === 1 ? 'ok' : R.res[i] === 0 ? 'no' : R.res[i] > 0 ? 'half' : ''}${i === R.i && !done ? ' now' : ''}"></span>`).join('');
        let ans = '';
        if (T.type === 'choice')
          ans = `<div class="opts">${T.options.map((o, i) => `<button class="opt ${T.optClass || ''} ${done ? (o === T.answer ? 'good' : i === R.sel ? 'wrong' : '') : ''}" data-act="choose" data-i="${i}" ${done ? 'disabled' : ''}>${o}</button>`).join('')}</div>`;
        else if (T.type === 'text') {
          const I = T.input || {};
          ans = `<label for="ans" class="cap">${I.label || 'Válasz'}</label>
            <input id="ans" class="inp" autocomplete="off" autocapitalize="off" spellcheck="false" inputmode="${I.inputmode || 'text'}" placeholder="${I.placeholder || ''}" ${done ? 'readonly' : ''}>` +
            (done || !I.keys ? '' : `<div class="pad">${I.keys.map((k, i) => `<button type="button" tabindex="-1" class="btn btn-ghost key" data-act="key" data-i="${i}" aria-label="${k[0]} beszúrása">${k[0]}</button>`).join('')}${(I.extra || []).map((k, i) => `<button type="button" class="btn btn-ghost key" data-act="xkey" data-i="${i}">${k[0]}</button>`).join('')}</div>`) +
            (T.preview ? '<div id="pv" class="preview" aria-live="polite"></div>' : '');
        }
        const hint = T.hint || T.topic.hint;
        const acts = done ? `<button class="btn" data-act="next">${R.i === N - 1 ? 'Eredmény' : 'Következő feladat'} →</button>`
          : (T.type !== 'choice' ? '<button class="btn" data-act="check">Ellenőrzés</button>' : '') +
            (hint && !R.hint && !R.tries ? '<button class="btn btn-ghost" data-act="hint">💡 Tipp</button>' : '') +
            (T.type !== 'choice' ? '<button class="btn btn-ghost" data-act="giveup">Megoldás megmutatása</button>' : '');
        return `<div class="bar-top">${back()}<h2>${R.topic.icon || ''} ${R.topic.name}</h2></div>
          <div class="practice-meta">${levelSeg(R.topic.id, 'restart')}<span class="muted small">Szintváltáskor új kör indul.</span></div>
          <div class="dots" aria-label="${R.i + 1}. feladat a ${N}-ből">${dots}<span class="muted small">${R.i + 1}. feladat a ${N}-ből${R.streak > 1 ? ` · 🔥 ${R.streak}` : ''}</span></div>
          <section class="card task"><div class="cap">${T.cap || ''}</div><div class="q">${T.q}</div></section>
          ${ans}<div class="row actions">${acts}</div>
          <div id="hintbox">${R.hint && !done && !R.tries ? `<div class="fb info">💡 ${hint}</div>` : ''}</div>
          <div id="fb" aria-live="polite">${R.fb}</div>
          ${T.topic.theory ? `<details class="card remind"><summary>Elméleti emlékeztető: ${T.topic.name}</summary><div class="theory">${T.topic.theory}</div></details>` : ''}`;
      },

      result: () => {
        const E = R.end, t = R.topic, up = R.level < 3 && E.pass;
        return `<section class="card result"><h2>${t.icon || ''} ${t.name} · ${levels[R.level - 1].toLowerCase()} szint</h2>
          <div class="stamp" aria-label="Osztályzat: ${E.grade}">${E.grade}</div>
          <p>${K.num(E.sc)} pont a ${N}-ből · <b>+${R.gain} XP</b>. ${E.sc === N ? 'Hibátlan kör, gratulálok!' : SAY[E.grade]}</p>
          <p>${E.pass ? (E.fresh ? 'Megszerezted ennek a szintnek a csillagát! ★' : 'Ennek a szintnek a csillaga már megvan.') : `A szint csillagához legalább ${K.num(N * PASS)} pont kell (70%).`}</p>
          <p>${starsHtml(t.id)}</p>${E.rankUp ? `<div class="fb gold">🎉 Új rang: <b>${ranks[rankIdx()]}</b></div>` : ''}${badgeNote(R.won)}
          <div class="row center">${up ? `<button class="btn" data-act="restart" data-topic="${t.id}" data-level="${R.level + 1}">Tovább: ${levels[R.level].toLowerCase()} szint</button>` : ''}
          <button class="btn ${up ? 'btn-ghost' : ''}" data-act="restart" data-topic="${t.id}" data-level="${R.level}">Új kör ezen a szinten</button>
          ${t.theory ? `<button class="btn btn-ghost" data-act="theory" data-topic="${t.id}">Elmélet</button>` : ''}<button class="btn btn-ghost" data-act="go" data-v="home">Témák</button></div></section>`;
      }
    };

    function xpBar() {
      const i = rankIdx(), a = RANK_XP[i], b = RANK_XP[i + 1];
      $('#xp').innerHTML = `<b>${ranks[i]}</b><span>${DB.xp} XP${b ? ` · következő rang: ${b} XP` : ''}</span><i><i style="width:${b ? ((DB.xp - a) / (b - a)) * 100 : 100}%"></i></i>`;
    }
    function render(top) {
      xpBar();
      $('#view').innerHTML = VIEWS[V]();
      if (V === 'practice') {
        const T = R.task, inp = $('#ans');
        if (inp) { inp.value = R.val; preview(); }
        document.querySelectorAll('#view .fld').forEach(f => { f.value = R.fv[f.dataset.k] || ''; f.disabled = R.over; });
        const fine = window.matchMedia && matchMedia('(pointer:fine)').matches;
        if (R.over) { const b = $('[data-act="next"]'); if (b) b.focus({ preventScroll: true }); }
        else if (fine) { const f = inp || $('#view .fld'); if (f) f.focus({ preventScroll: true }); }
        if (T.type === 'choice' && R.over) { const f = $('#fb'); if (f && f.scrollIntoView) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
      }
      if (top) window.scrollTo(0, 0);
    }
    const go = (v, t) => { V = v; VT = t || null; sure = false; render(true); };

    /* ---------- kör ---------- */
    function start(id, level) {
      const t = byId[id]; level = +level || levelOf(id); CH[id] = level; queue = [];
      R = { topic: t, level, i: 0, res: [], streak: 0, gain: 0, won: [], used: [], rank0: rankIdx() };
      newTask(); go('practice');
    }
    function preview() {
      const T = R.task, o = $('#pv');
      if (!o || !T.preview) return;
      const s = R.val.trim();
      if (!s) { o.innerHTML = ''; return; }
      try { o.innerHTML = 'Így értem: ' + T.preview(s); } catch (e) { o.innerHTML = '<span class="muted">(a kifejezés még nem teljes)</span>'; }
    }
    const setFb = (cls, html) => { R.fb = `<div class="fb ${cls}">${html}</div>`; $('#fb').innerHTML = R.fb; };
    function check() {
      const T = R.task;
      let res;
      try { res = T.check(T.type === 'fields' ? R.fv : R.val); } catch (e) { res = { invalid: e.message || 'Ezt nem tudom értelmezni.' }; }
      if (!res) res = { msg: 'Ez még nem jó.' };
      if (res.invalid) return setFb('warn', res.invalid);
      if (res.ok) return finish(R.tries || R.hint ? 0.5 : 1, 'Helyes!');
      R.tries++;
      if (R.tries >= 2) return finish(0, (res.msg || 'Ez most nem sikerült.') + ' Nézd át a megoldást!');
      const hint = T.hint || T.topic.hint;
      R.fb = `<div class="fb bad">${res.msg || 'Ez még nem jó.'}${hint ? `<div class="hint-line"><b>Tipp:</b> ${hint}</div>` : ''}<div>Még egyszer próbálkozhatsz.</div></div>`;
      render();
    }
    function finish(score, msg) {
      const T = R.task, st = DB.st;
      R.over = true; R.res[R.i] = score;
      const d = new Date(), ymd = x => `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`, today = ymd(d);
      if (st.day !== today) { st.days = st.day === ymd(new Date(d - 864e5)) ? st.days + 1 : 1; st.day = today; }
      let extra = '';
      if (score > 0) {
        R.streak++; st.ok++;
        const x = Math.round((5 + 5 * R.level) * score) + (score === 1 ? 2 * Math.min(R.streak - 1, 5) : 0);
        DB.xp += x; R.gain += x;
        extra = ` <b>+${x} XP</b>${R.streak > 2 ? ` · 🔥 ${R.streak} jó egymás után` : ''}${score < 1 ? ' (tipp vagy második próbálkozás: fél pont)' : ''}`;
      } else R.streak = 0;
      if (score === 1) { st.run++; st.best = Math.max(st.best, st.run); (T.tags || []).forEach(t => (st.tags[t] = (st.tags[t] || 0) + 1)); }
      else st.run = 0;
      save();
      const won = award(); R.won.push(...won);
      const body = (T.steps && T.steps.length ? `<ol>${T.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : '') + (T.explain || '') +
        (T.rule ? `<p><b>Szabály:</b> ${T.rule}</p>` : '') + (T.note || '') + (T.extra || '');
      R.fb = `<div class="fb ${score === 1 ? 'ok' : score > 0 ? 'half' : 'bad'}"><b>${score > 0 ? '✅ ' : '❌ '}${msg}</b>${extra}` +
        (score < 1 || T.type === 'choice' ? `<div>A helyes válasz: <span class="answer">${T.answer}</span></div>` : '') + '</div>' + badgeNote(won) +
        (body ? `<details class="sol" ${score < 1 ? 'open' : ''}><summary>Megoldás lépésről lépésre</summary>${body}</details>` : '');
      render();
    }
    function end() {
      const sc = R.res.reduce((a, b) => a + b, 0), p = sc / N, grade = GRADE(p), pass = p >= PASS, st = DB.st, id = R.topic.id;
      let fresh = false;
      if (pass) { DB.lv[id] = DB.lv[id] || {}; if (!DB.lv[id][R.level]) { DB.lv[id][R.level] = 1; fresh = true; delete CH[id]; } st.rounds++; st.seen[id] = 1; }
      if (sc === N) st.perfect++;
      if (grade === 5 && R.level === 3) st.hard5++;
      save(); R.won.push(...award());
      R.end = { sc, grade, pass, fresh, rankUp: rankIdx() > R.rank0 };
      go('result');
    }

    /* ---------- események ---------- */
    const ACT = {
      go: d => go(d.v),
      theory: d => go('theory', d.topic),
      level: d => { CH[d.topic] = +d.level; render(); },
      mode: d => { DB.mode = d.mode; save(); render(); },
      start: d => start(d.topic),
      restart: d => start(d.topic || R.topic.id, d.level),
      reset: () => { if (sure) { DB = fresh(); save(); go('home'); } else { sure = true; render(); } },
      check, hint: () => { R.hint = true; render(); },
      giveup: () => finish(0, 'Itt a megoldás. A következőt próbáld meg egyedül!'),
      choose: d => { const T = R.task, i = +d.i; R.sel = i; const ok = T.options[i] === T.answer; finish(ok ? (R.hint ? 0.5 : 1) : 0, ok ? 'Helyes!' : 'Nem egészen.'); },
      next: () => { R.i++; if (R.i >= N) return end(); newTask(); render(true); },
      key: d => insert(R.task.input.keys[+d.i][1]),
      xkey: d => { const k = R.task.input.extra[+d.i]; const e = $('#ans'); e.value = k[1]; R.val = k[1]; preview(); e.focus(); }
    };
    function insert(s) {
      const e = $('#ans'); if (!e) return;
      const a = e.selectionStart ?? e.value.length, b = e.selectionEnd ?? a;
      if (s === '⌫') { const f = a === b ? Math.max(0, a - 1) : a; e.value = e.value.slice(0, f) + e.value.slice(b); e.setSelectionRange(f, f); }
      else { e.value = e.value.slice(0, a) + s + e.value.slice(b); e.setSelectionRange(a + s.length, a + s.length); }
      e.focus(); R.val = e.value; preview();
    }
    function boot() {
      const root = document.getElementById('app');
      document.title = `${cfg.title} – ${cfg.grade}. évfolyam`;
      root.innerHTML = `<header class="app-head">
          <a class="btn btn-ghost btn-sm" href="${cfg.home || '../../index.html'}">← Főoldal</a>
          <div class="app-title"><span class="app-icon" aria-hidden="true">${cfg.icon}</span><div><h1>${cfg.title}</h1><p>${cfg.grade}. évfolyam · ${cfg.subtitle}</p></div></div>
          <div class="xp" id="xp"></div><span class="head-theme">${K.themeButton()}</span></header>
        <main id="view"></main>
        <footer class="app-foot">${cfg.footer || 'NAT 2020 · középszintű matematika'} · A haladásod ebben a böngészőben mentődik.</footer>`;
      root.addEventListener('click', ev => { const el = ev.target.closest('[data-act]'); if (el && ACT[el.dataset.act]) { ev.preventDefault(); ACT[el.dataset.act](el.dataset); } });
      root.addEventListener('input', ev => {
        if (!R) return;
        if (ev.target.id === 'ans') { R.val = ev.target.value; preview(); }
        else if (ev.target.classList.contains('fld')) R.fv[ev.target.dataset.k] = ev.target.value;
      });
      root.addEventListener('keydown', ev => {
        if (ev.key !== 'Enter' || V !== 'practice' || ev.target.tagName === 'BUTTON') return;
        ev.preventDefault();
        if (R.over) ACT.next(); else if (R.task.type !== 'choice') check();
      });
      award();
      go('home');
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

    /* ---------- önellenőrzés (fejlesztéshez): K.selfTest() a konzolban ---------- */
    const A = { cfg, topics, make, task: () => R && R.task };
    K.current = A;
    K.selfTest = (n = 30) => {
      const errs = [], modes = cfg.modes ? cfg.modes.map(m => m.id) : [null];
      for (const t of topics) for (let lv = 1; lv <= 3; lv++) for (const md of modes) for (let i = 0; i < n; i++) {
        const where = `${t.id}/${lv}/${md}`;
        let T;
        try { T = make(t, lv, md, true); } catch (e) { errs.push(`${where}: generátorhiba: ${e.message}`); continue; }
        if (!T.q || !T.answer) errs.push(`${where}: hiányzó kérdés vagy válasz`);
        if (T.type === 'choice') {
          if (!T.options.includes(T.answer)) errs.push(`${where}: a helyes válasz nincs a lehetőségek között: ${T.q}`);
          if (new Set(T.options).size !== T.options.length || T.options.length < 2) errs.push(`${where}: kevés vagy ismétlődő lehetőség: ${T.q}`);
        } else {
          let r; try { r = T.check(T.expected); } catch (e) { r = { invalid: e.message }; }
          if (!r || !r.ok) errs.push(`${where}: a saját megoldását nem fogadja el (${JSON.stringify(T.expected)} → ${JSON.stringify(r)}): ${T.q}`);
          if (T.type === 'text' && T.preview) { try { T.preview(String(T.expected)); } catch (e) { errs.push(`${where}: előnézeti hiba: ${T.expected}`); } }
        }
      }
      return errs;
    };
    return A;
  };
})();
