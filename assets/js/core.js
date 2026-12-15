/* ==========================================================================
   Matekpálya – közös motor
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
  K.applyTheme();

  /* ---------- megjelenések: az összes appban gyűjtött XP-ért oldhatók fel (kulcs: matek:megjelenes) ---------- */
  const SKIN_KEY = 'matek:megjelenes';
  K.SKINS = [
    { id: 'racs', name: 'Négyzetrács', xp: 0, desc: 'a megszokott füzetlap' },
    { id: 'vonalas', name: 'Vonalas füzet', xp: 300, desc: 'vonalas lap margóvonallal' },
    { id: 'mm', name: 'Milliméterpapír', xp: 800, desc: 'sűrű, kétszintű rács' },
    { id: 'pont', name: 'Pontrács', xp: 1500, desc: 'pontozott, letisztult' },
    { id: 'tabla', name: 'Tábla', xp: 2500, desc: 'sötétzöld, krétaszerű', dark: true },
    { id: 'ejkek', name: 'Éjkék', xp: 4000, desc: 'mélykék, csillagos', dark: true }];
  K.SITE = 'Matekpálya';
  /* összesítés az összes app mentéséből (főoldal profil) */
  K.allStats = () => {
    const a = { xp: 0, stars: 0, total: 0, badges: 0, ok: 0, rounds: 0, perfect: 0, best: 0, apps: 0 };
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i);
      if (!/^matek:/.test(k)) continue;
      try { const o = JSON.parse(localStorage.getItem(k)); if (!o || o.v !== 1 || typeof o.xp !== 'number') continue;
        const st = o.st || {}; a.apps++; a.xp += o.xp; a.total += o.total || 0;
        a.stars += Object.values(o.lv || {}).reduce((x, l) => x + Object.keys(l).length, 0);
        a.badges += Object.keys(o.badges || {}).length; a.ok += st.ok || 0; a.rounds += st.rounds || 0; a.perfect += st.perfect || 0;
        a.best = Math.max(a.best, st.best || 0); } catch (e) { } } } catch (e) { }
    return a;
  };
  /* név / becenév (kulcs: matek:nev) – csak ebben a böngészőben tárolódik */
  const NAME_KEY = 'matek:nev';
  K.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  K.DEFAULT_NAME = 'Dani';
  K.name = () => { try { return (localStorage.getItem(NAME_KEY) || '').trim() || K.DEFAULT_NAME; } catch (e) { return K.DEFAULT_NAME; } };
  K.nameHtml = () => K.esc(K.name());
  K.setName = n => { n = String(n || '').replace(/\s+/g, ' ').trim().slice(0, 20); try { n ? localStorage.setItem(NAME_KEY, n) : localStorage.removeItem(NAME_KEY); } catch (e) { } return n; };
  K.totalXP = () => {                                    // minden app mentéséből összeadva
    let t = 0;
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i);
      if (!/^matek:/.test(k)) continue;
      try { const o = JSON.parse(localStorage.getItem(k)); if (o && o.v === 1 && typeof o.xp === 'number') t += o.xp; } catch (e) { } } } catch (e) { }
    return t;
  };
  K.skinUnlocked = sk => K.totalXP() >= sk.xp;
  K.applySkin = () => {
    let id = null; try { id = localStorage.getItem(SKIN_KEY); } catch (e) { }
    const sk = K.SKINS.find(x => x.id === id);
    if (sk && sk.id !== 'racs' && K.skinUnlocked(sk)) document.documentElement.dataset.skin = sk.id; else delete document.documentElement.dataset.skin;
  };
  K.setSkin = id => { try { localStorage.setItem(SKIN_KEY, id); } catch (e) { } K.applySkin(); };
  K.currentSkin = () => document.documentElement.dataset.skin || 'racs';
  K.newSkins = (before, after) => K.SKINS.filter(sk => sk.xp > before && sk.xp <= after);
  K.applySkin();

  /* ---------- ikonok: egyszínű vonalas SVG-k, minden eszközön egyformák ---------- */
  const SVG = {
    dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.3" class="f"/><circle cx="15.5" cy="15.5" r="1.3" class="f"/><circle cx="12" cy="12" r="1.3" class="f"/><circle cx="8.5" cy="15.5" r="1.3" class="f"/><circle cx="15.5" cy="8.5" r="1.3" class="f"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>',
    parabola: '<path d="M2.5 14.5h19M4.5 3v18" class="thin"/><path d="M7 4C9.5 22 16.5 22 19 4"/>',
    book: '<path d="M4 4.5h6a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4zM20 4.5h-6a2 2 0 0 0-2 2V20a2 2 0 0 1 2-2h6z"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    medal: '<circle cx="12" cy="15" r="5"/><path d="M8.5 3.5l3.5 6.5 3.5-6.5"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
    flame: '<path d="M12 3c.8 3.5 5 5.4 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.6 2-5 .8 1.4 1.3 2 2 2.2.4-2.2-.2-4.6 1-7.2z" class="f"/>',
    print: '<path d="M7 9V4h10v5M7 17H4.5V9.5h15V17H17M7 14h10v6H7z"/>',
    home: '<path d="M4 11l8-6.5 8 6.5M6.5 9.5V19.5h11V9.5"/>',
    palette: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.3-1.2-1.6-1.2-2.8 0-1 .8-1.7 1.8-1.7h2.1A4 4 0 0 0 20.5 10C20.5 6.4 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11" r="1.2" class="f"/><circle cx="10.5" cy="7.3" r="1.2" class="f"/><circle cx="15" cy="7.5" r="1.2" class="f"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    theme: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16z" class="f"/>',
    soundOn: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    soundOff: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    pi: '<path d="M4.5 7.5h15M9 7.5v11M15 7.5v9c0 1.5.8 2.2 2.2 2"/>'
  };
  K.svg = (name, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${SVG[name] || ''}</svg>`;
  /* ikoncsempe: beépített ikon neve vagy rövid matematikai jel (HTML) */
  K.ico = (icon, cls = '') => {
    if (SVG[icon]) return `<span class="ico-tile ${cls}" aria-hidden="true">${K.svg(icon)}</span>`;
    const len = String(icon || '').replace(/<sup>.*?<\/sup>|<sub>.*?<\/sub>/g, '·').replace(/<[^>]+>|&[a-z]+;/g, 'x').length;
    return `<span class="ico-tile g ${len > 5 ? 'g-xs' : len > 3 ? 'g-sm' : ''} ${cls}" aria-hidden="true"><span class="gi">${icon || '?'}</span></span>`;
  };
  /* a jel méretét a csempéhez igazítja (a betűtípus gépenként más, ezért mérni kell) */
  K.fitIcons = (root = document) => {
    root.querySelectorAll('.ico-tile.g > .gi').forEach(g => {
      g.style.transform = '';
      const t = g.parentNode, cs = getComputedStyle(t);
      const W = t.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - 4, H = t.clientHeight - 6;
      const w = g.scrollWidth, h = g.getBoundingClientRect().height;
      const k = Math.min(1, W / w, H / h);
      if (k < 1 && k > 0) g.style.transform = `scale(${k.toFixed(3)})`;
    });
  };
  window.addEventListener('load', () => K.fitIcons());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => K.fitIcons());
  K.themeButton = () => `<button class="btn btn-ghost btn-icon" type="button" onclick="K.toggleTheme()" title="Világos vagy sötét megjelenés" aria-label="Világos vagy sötét megjelenés">${K.svg('theme')}</button>`;

  /* ---------- hang: alapból kikapcsolva, a fejléc gombjával kapcsolható (kulcs: matek:hang) ----------
     A hangokat egyszer kiszámoljuk WAV-fájlnak, és <audio> elemmel játsszuk le: így telefonon is szól
     (iPhone-on a némító kapcsoló a Web Audiót elhallgattatja, az <audio> elemet nem).
     A telefonok csak érintésre indítanak hangot, ezért az első érintéskor „feloldjuk” a lejátszókat. */
  const SOUND_KEY = 'matek:hang';
  K.soundOn = () => { try { return localStorage.getItem(SOUND_KEY) === '1'; } catch (e) { return false; } };
  const NOTES = { ok: [[660, 0, .2], [880, .09, .25]], half: [[600, 0, .2], [700, .1, .22]], bad: [[220, 0, .25], [180, .12, .3]],
    win: [[523, 0, .3], [659, .1, .3], [784, .2, .3], [1047, .3, .45]], silent: [] };
  const wavCache = {};
  function wav(kind) {                                     // 16 bites, mono PCM WAV egy Blob-URL-ben
    if (wavCache[kind]) return wavCache[kind];
    const notes = NOTES[kind] || [], rate = 22050, len = Math.max(.05, ...notes.map(n => n[1] + n[2])) + .02;
    const n = Math.ceil(len * rate), buf = new ArrayBuffer(44 + 2 * n), v = new DataView(buf);
    const str = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); v.setUint32(4, 36 + 2 * n, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, 2 * n, true);
    const amp = kind === 'bad' ? .45 : .5;
    for (let i = 0; i < n; i++) {
      const t = i / rate; let s = 0;
      notes.forEach(([f, t0, d]) => { const u = t - t0; if (u < 0 || u > d) return;
        const env = Math.min(1, u / .012) * Math.pow(1 - u / d, 2);
        const w = kind === 'bad' ? (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * f * u)) : Math.sin(2 * Math.PI * f * u);
        s += w * env; });
      v.setInt16(44 + 2 * i, Math.max(-1, Math.min(1, s * amp)) * 32767, true);
    }
    return (wavCache[kind] = URL.createObjectURL(new Blob([buf], { type: 'audio/wav' })));
  }
  const pool = []; let poolI = 0, unlocked = false;
  function players() {
    if (!pool.length && window.Audio) for (let i = 0; i < 3; i++) { const a = new Audio(); a.preload = 'auto'; pool.push(a); }
    return pool;
  }
  function unlock() {                                      // érintéskor (felhasználói műveletben) egyszer elindítjuk mindet
    if (unlocked || !K.soundOn()) return;
    unlocked = true;
    try { players().forEach(a => { a.src = wav('silent'); const p = a.play(); if (p && p.catch) p.catch(e => { if (e && e.name === 'NotAllowedError') unlocked = false; }); }); } catch (e) { unlocked = false; }
  }
  ['pointerdown', 'touchend', 'keydown'].forEach(ev => document.addEventListener(ev, unlock, { capture: true, passive: true }));
  K.unlockSound = unlock;
  K.sound = kind => {
    if (!K.soundOn() || !NOTES[kind]) return;
    try {
      const P = players(); if (!P.length) return;
      const a = P[poolI++ % P.length];
      a.pause(); a.src = wav(kind); a.currentTime = 0; a.volume = 1;
      const p = a.play(); if (p && p.catch) p.catch(() => { });
    } catch (e) { }
  };
  K.soundButton = () => { const on = K.soundOn();
    return `<button class="btn btn-ghost btn-icon" type="button" data-act="sound" title="${on ? 'Hang kikapcsolása' : 'Hang bekapcsolása'}" aria-label="${on ? 'Hang kikapcsolása' : 'Hang bekapcsolása'}" aria-pressed="${on}">${K.svg(on ? 'soundOn' : 'soundOff')}</button>`; };

  /* ---------- mozgás: konfetti (a „csökkentett mozgás” beállítást tiszteletben tartjuk) ---------- */
  K.motion = () => !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  K.confetti = (n = 110) => {
    if (!K.motion() || !document.body) return;
    const c = document.createElement('canvas'), x = c.getContext && c.getContext('2d');
    if (!x) return;
    const W = (c.width = innerWidth), H = (c.height = innerHeight), cs = getComputedStyle(document.body);
    const col = ['--accent', '--gold', '--ok', '--accent', '--bad'].map(v => cs.getPropertyValue(v).trim() || '#f5a524');
    c.className = 'confetti'; document.body.appendChild(c);
    const P = Array.from({ length: n }, () => ({ x: W * (.2 + Math.random() * .6), y: H * .35, vx: (Math.random() - .5) * 13, vy: -6 - Math.random() * 9,
      r: Math.random() * 6.28, vr: (Math.random() - .5) * .35, w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, c: col[Math.floor(Math.random() * col.length)] }));
    const t0 = performance.now();
    (function step(t) {
      const k = (t - t0) / 1800; x.clearRect(0, 0, W, H);
      P.forEach(p => { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        x.save(); x.globalAlpha = Math.max(0, 1 - k * k); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore(); });
      if (k < 1) requestAnimationFrame(step); else c.remove();
    })(t0);
  };

  /* ---------- napi cél: minden appban együtt számolva (kulcs: matek:napi; a cél 1–5 kör, alapból 2) ---------- */
  const DAILY_KEY = 'matek:napi';
  const ymd = x => `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`;
  const dayRead = () => { let d = {}; try { d = JSON.parse(localStorage.getItem(DAILY_KEY)) || {}; } catch (e) { } return d; };
  const dayWrite = d => { try { localStorage.setItem(DAILY_KEY, JSON.stringify(d)); } catch (e) { } };
  function dayReach(d) {                                 // ha a mai körök elérik a célt, a mai nap teljesült (sorozat +1)
    const now = new Date(), today = ymd(now), yest = ymd(new Date(now - 864e5)), goal = d.goal || 2;
    if (d.day !== today || (d.rounds || 0) < goal || d.goalDay === today) return false;
    d.streak = d.goalDay === yest ? (d.streak || 0) + 1 : 1; d.goalDay = today; return true;
  }
  K.daily = {
    goals: [1, 2, 3, 5],
    get goal() { return dayRead().goal || 2; },
    get() {                                              // {rounds: mai körök, goal, streak: hány napja teljesül egymás után, done}
      const d = dayRead(), now = new Date(), today = ymd(now), yest = ymd(new Date(now - 864e5));
      return { goal: d.goal || 2, rounds: d.day === today ? d.rounds || 0 : 0, streak: d.goalDay === today || d.goalDay === yest ? d.streak || 0 : 0, done: d.goalDay === today, raw: d };
    },
    add() {                                              // egy befejezett kör; true, ha ezzel teljesült a mai cél
      const g = K.daily.get(), d = g.raw;
      d.rounds = g.rounds + 1; d.day = ymd(new Date());
      const reached = dayReach(d); dayWrite(d); return reached;
    },
    setGoal(n) {                                         // új napi cél; ha a mai körök már elérik, a mai nap is teljesül
      const g = K.daily.get(), d = g.raw;
      d.goal = Math.max(1, Math.min(10, +n || 2)); d.rounds = g.rounds; d.day = ymd(new Date());
      dayReach(d); dayWrite(d);
    },
    picker(act = 'goal') {                               // célválasztó gombsor (data-act + data-n)
      const G = K.daily.goal;
      return `<div class="seg goal-seg" role="group" aria-label="Napi cél">${K.daily.goals.map(n => `<button type="button" class="${n === G ? 'on' : ''}" aria-pressed="${n === G}" data-act="${act}" data-n="${n}">${n} kör</button>`).join('')}</div>`;
    }
  };
  /* kör alakú haladásjelző (0–1) */
  K.ring = (p, label = '') => { const C = 2 * Math.PI * 17, v = Math.max(0, Math.min(1, p));
    return `<span class="ring" role="img" aria-label="${label}"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17" class="ring-bg"/><circle cx="20" cy="20" r="17" class="ring-fg" stroke-dasharray="${(C * v).toFixed(1)} ${C.toFixed(1)}"/></svg><b>${Math.round(v * 100)}%</b></span>`; };

  /* közös lábléc (főoldal és minden app) */
  K.footer = (extra = '') => `<footer class="app-foot">${extra ? `<p>${extra}</p>` : ''}<p>© ${new Date().getFullYear()} Horváth Bence · Készült a Claude AI segítségével</p></footer>`;

  /* ======================================================================
     K.app(cfg) – egy gyakorló app létrehozása
     ====================================================================== */
  K.app = function (cfg) {
    const topics = cfg.topics, byId = {};
    topics.forEach(t => (byId[t.id] = t));
    const plain = topics.filter(t => !t.mix && !t.special);
    const levels = cfg.levels || LEVELS;
    const N = cfg.round || ROUND;
    const ranks = ['Újonc', 'Felfedező', 'Gyakorlott', 'Haladó', 'Profi', cfg.master || 'Mester'];   // minden appban ugyanaz a rangsor
    const KEY = 'matek:' + cfg.id;

    /* ---------- mentés ---------- */
    const fresh = () => ({ v: 1, xp: 0, lv: {}, badges: {}, tp: {}, mode: cfg.modes ? cfg.modes[0].id : null,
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
    const save = () => { DB.total = topics.length * 3; try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) { } };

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
      if (R && R.fix && !rnd && topic === R.topic) src = R.srcs[R.i % R.srcs.length];   // hibajavító kör: a hibás feladatok témáiból
      const T = src.gen(level, mode);
      T.topic = T.topic ? byId[T.topic] || src : src;
      T.type = T.type || 'choice';
      if (T.type === 'choice') T.options = K.shuffle(T.options);
      return T;
    }
    function newTask() {
      let T;
      const P = R.plan && R.plan[R.i];                     // ismétlő kör: minden feladatnak saját témája és szintje van
      if (P) R.level = P.level;
      for (let i = 0; i < 40; i++) { T = P ? make(P.src, P.level, DB.mode, true) : make(R.topic, R.level, DB.mode); if (!R.used.includes(T.key || T.q)) break; }
      R.used.push(T.key || T.q);
      Object.assign(R, { task: T, tries: 0, hint: false, over: false, fb: '', val: '', fv: {}, sel: -1 });
    }

    /* ---------- nézetek ---------- */
    let V = 'home', VT = null, sure = false, PREV = ['home', null];
    const nav = () => `<nav class="tabs" aria-label="Menü">${[['home', K.svg('grid') + ' Témák'], ['all', K.svg('book') + ' Elmélet'], ['badges', `${K.svg('medal')} Jelvények <span class="count">${badgeCount()}/${BADGES.length}</span>`]]
      .map(([v, n]) => `<button class="tab" data-act="go" data-v="${v}" aria-current="${V === v ? 'page' : 'false'}">${n}</button>`).join('')}</nav>`;
    const back = (txt = '← Témák') => `<button class="btn btn-ghost btn-sm" data-act="go" data-v="home">${txt}</button>`;
    const levelSeg = (id, act = 'level') => `<div class="seg" role="group" aria-label="Nehézségi szint">${levels.map((n, i) =>
      `<button class="${levelOf(id) === i + 1 ? 'on' : ''}" aria-pressed="${levelOf(id) === i + 1}" data-act="${act}" data-topic="${id}" data-level="${i + 1}">${n}${hasStar(id, i + 1) ? ' ★' : ''}</button>`).join('')}</div>`;
    const modeSeg = () => (cfg.modes ? `<div class="mode"><span class="muted">${cfg.modeLabel || 'Feladatok'}:</span><div class="seg" role="group" aria-label="${cfg.modeLabel || 'Feladatok'}">${cfg.modes.map(m =>
      `<button class="${DB.mode === m.id ? 'on' : ''}" aria-pressed="${DB.mode === m.id}" data-act="mode" data-mode="${m.id}">${m.name}</button>`).join('')}</div>${cfg.modeNote ? `<span class="muted small">${cfg.modeNote}</span>` : ''}</div>` : '');

    function reviewCard() {
      const L = reviewPick();
      if (!L) return `<p class="muted small review-hint">${K.svg('dice')} Ha már legalább két témát gyakoroltál, itt <b>ismétlő kört</b> is indíthatsz.</p>`;
      return `<div class="card review">${K.ico('dice')}<div><b>Ismétlő kör</b><span class="muted small">Vegyesen azokból a témákból, amelyeket régen gyakoroltál, vagy ahol többet hibáztál: ${L.map(x => `<b>${x.t.name}</b>`).join(', ')}.</span></div>
        <button class="btn" data-act="review">Ismétlés →</button></div>`;
    }
    function card(t) {
      return `<article class="card topic">
        <div class="topic-head">${K.ico(t.icon || (t.mix ? 'dice' : '?'))}<h3>${t.name}</h3>${starsHtml(t.id)}</div>
        <div class="topic-eg">${t.example || (t.mix ? 'Minden téma keverve: neked kell felismerni a módszert.' : '')}</div>
        ${levelSeg(t.id)}
        <div class="row"><button class="btn" data-act="start" data-topic="${t.id}">Gyakorlás</button>${t.theory ? `<button class="btn btn-ghost" data-act="theory" data-topic="${t.id}">Elmélet</button>` : ''}</div>
      </article>`;
    }
    const groups = () => cfg.groups || [{ name: 'Témák', topics: topics.map(t => t.id) }];

    const VIEWS = {
      home: () => nav() + (DB.last && byId[DB.last.t] ? `<div class="card continue">${K.ico(byId[DB.last.t].icon || 'dice')}<div><span class="muted small">Folytasd, ahol abbahagytad</span><b>${byId[DB.last.t].name}</b><span class="muted small">${levels[DB.last.l - 1]} szint</span></div><button class="btn" data-act="restart" data-topic="${DB.last.t}" data-level="${DB.last.l}">Folytatás →</button></div>` : '') + `<p class="lead">${K.name() ? `<b>Szia, ${K.nameHtml()}!</b> ` : ''}${cfg.intro || ''} Egy kör ${N} feladat. Minden témában három szint van; ha egy szinten legalább 70%-ot érsz el, csillagot kapsz.</p>` + reviewCard() + modeSeg() +
        groups().map(g => `<section class="group"><h2>${g.name}</h2><div class="grid">${g.topics.map(id => card(byId[id])).join('')}</div></section>`).join('') +
        (cfg.guide ? `<details class="card guide"><summary>🧭 ${cfg.guide.title}</summary>${cfg.guide.html}</details>` : '') +
        `<p class="foot-tools"><button class="btn-link" data-act="reset">${sure ? 'Biztosan törlöd az összes haladásodat? Kattints még egyszer!' : 'Haladás törlése'}</button></p>`,

      theory: () => { const t = byId[VT];
        return `<div class="bar-top">${back()}<h2>${K.ico(t.icon, 'sm')} ${t.name}</h2></div><article class="card theory">${t.theory}</article>
          <div class="start-box">${levelSeg(t.id)}<button class="btn" data-act="start" data-topic="${t.id}">Gyakorlás indítása</button></div>`; },

      all: () => nav() + `<div class="bar-top noprint"><p class="lead">Az összes elméleti összefoglaló egy oldalon.</p><button class="btn btn-ghost btn-sm" onclick="window.print()">${K.svg('print')} Nyomtatás</button></div>` +
        topics.filter(t => t.theory).map(t => `<article class="card theory"><h2>${K.ico(t.icon, 'sm')} ${t.name}</h2>${t.theory}</article>`).join(''),

      badges: () => nav() + `<p class="lead">Legjobb sorozat: <b>${DB.st.best}</b> · Sikeres körök: <b>${DB.st.rounds}</b> · Napi sorozat: <b>${DB.st.days}</b> nap · Csillagok: <b>${totalStars()}/${topics.length * 3}</b></p>
        <ul class="badges">${BADGES.map(b => { const has = !!DB.badges[b[0]], c = Math.min(b[4](), b[5]);
          return `<li class="${has ? 'has' : ''}"><span class="ico" aria-hidden="true">${b[1]}</span><div><h3>${b[2]}</h3><p>${b[3]}</p><p class="state">${has ? '✓ Megszerezted' : b[5] > 1 ? `Itt tartasz: ${c} / ${b[5]}` : 'Még nincs meg'}</p></div></li>`; }).join('')}</ul>`,

      stats: () => {                                       // haladás: rang, csillagok, statisztika, napi cél
        const xp = DB.xp, ri = rankIdx(), nx = RANK_XP[ri + 1], ts = totalStars(), all = topics.length * 3, dl = K.daily.get(), tot = K.totalXP();
        const skin = K.SKINS.find(k => k.xp > tot), cur = K.SKINS.filter(k => k.xp <= tot).length;
        const backBtn = PREV[0] === 'practice' ? '← Vissza a feladathoz' : PREV[0] === 'result' ? '← Vissza az eredményhez' : '← Vissza';
        const ladder = ranks.map((n, i) => `<li class="${i < ri ? 'done' : i === ri ? 'cur' : ''}"><span class="rank-no">${i + 1}</span><b>${n}</b><span class="muted">${RANK_XP[i]} XP</span>${i < ri ? K.svg('check') : i === ri ? '<span class="here">itt tartasz</span>' : ''}</li>`).join('');
        const lvStars = id => [1, 2, 3].map(l => `<span class="${hasStar(id, l) ? 'on' : ''}" title="${levels[l - 1]} szint">★</span>`).join('');
        const tbl = groups().map(g => `<h3>${g.name}</h3><ul class="star-list">${g.topics.map(id => `<li>${K.ico(byId[id].icon || (byId[id].mix ? 'dice' : '?'), 'sm')}<span class="sl-name">${byId[id].name}</span><span class="lv-stars" aria-label="${starCount(id)} csillag a 3-ból">${lvStars(id)}</span></li>`).join('')}</ul>`).join('');
        return `<div class="bar-top">${`<button class="btn btn-ghost btn-sm" data-act="back">${backBtn}</button>`}<h2>${K.name() ? `${K.nameHtml()} haladása` : 'Haladásod'}</h2></div>
        <div class="stats-grid"><div class="st-col">
          <section class="card st-rank"><h3>Rangod: ${ranks[ri]}</h3>
            <p class="big-xp"><b>${xp}</b> XP</p>
            <p class="muted">${nx ? `Még <b>${nx - xp} XP</b>, és ${ranks[ri + 1]} leszel.` : 'Elérted a legmagasabb rangot!'}</p>
            <ol class="ladder">${ladder}</ol>
            <p class="muted small">XP-t minden helyes válaszért kapsz: nehezebb szinten többet, és egymás utáni jó válaszokért bónuszt.</p></section>
          <section class="card st-goal"><h3>${K.svg('flame')} Napi cél</h3>
            <p>Ma: <b>${dl.rounds}/${dl.goal}</b> kör${dl.done ? ' · <b class="ok-t">teljesítve!</b>' : ''}</p>
            <span class="goal-dots" aria-hidden="true">${Array.from({ length: Math.max(dl.goal, Math.min(dl.rounds, 10)) }, (_, i) => `<i class="${i < dl.rounds ? 'on' : ''}"></i>`).join('')}</span>
            <p>Sorozat: <b>${dl.streak}</b> nap</p>
            <p class="muted small">Hány kört szeretnél naponta teljesíteni? (Minden appban közös.)</p>${K.daily.picker()}</section></div>
          <div class="st-col"><section class="card st-stars"><div class="st-head"><h3>Csillagok</h3>${K.ring(all ? ts / all : 0, `${ts} csillag a ${all}-ből`)}</div>
            <p class="muted small">${ts}/${all} csillag. Témánként szintenként egy szerezhető (legalább 70%).</p>${tbl}</section>
          <section class="card st-nums"><h3>Statisztika</h3><dl class="nums">
            <div><dt>Helyes válasz</dt><dd>${DB.st.ok}</dd></div><div><dt>Sikeres kör</dt><dd>${DB.st.rounds}</dd></div>
            <div><dt>Hibátlan kör</dt><dd>${DB.st.perfect}</dd></div><div><dt>Leghosszabb sorozat</dt><dd>${DB.st.best}</dd></div>
            <div><dt>Gyakorlónapok egymás után</dt><dd>${DB.st.days}</dd></div><div><dt>Jelvények</dt><dd>${badgeCount()}/${BADGES.length}</dd></div></dl>
            <h3>Az összes appban</h3><p><b>${tot} XP</b> · ${cur}/${K.SKINS.length} megjelenés feloldva</p>
            <p class="muted small">${skin ? `Következő megjelenés: <b>${skin.name}</b>, még ${skin.xp - tot} XP.` : 'Minden megjelenést feloldottál!'} A főoldalon a ${K.svg('palette')} gombbal választhatsz.</p></section></div>
        </div>`;
      },

      practice: () => {
        const T = R.task, done = R.over;
        const dots = Array.from({ length: R.n }, (_, i) => `<span class="dot ${R.res[i] === 1 ? 'ok' : R.res[i] === 0 ? 'no' : R.res[i] > 0 ? 'half' : ''}${i === R.i && !done ? ' now' : ''}"></span>`).join('');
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
        const acts = done ? `<button class="btn" data-act="next">${R.i === R.n - 1 ? 'Eredmény' : 'Következő feladat'} →</button>`
          : (T.type !== 'choice' ? '<button class="btn" data-act="check">Ellenőrzés</button>' : '') +
            (hint && !R.hint && !R.tries ? `<button class="btn btn-ghost" data-act="hint">${K.svg('bulb')} Tipp</button>` : '') +
            (T.type !== 'choice' ? '<button class="btn btn-ghost" data-act="giveup">Megoldás megmutatása</button>' : '');
        return `<div class="bar-top">${back()}<h2>${K.ico(R.topic.icon || 'dice', 'sm')} ${R.topic.name}</h2></div>
          <div class="practice-meta">${R.review ? `<span class="tag">${T.topic.name} · ${levels[R.level - 1].toLowerCase()} szint</span>` : `${levelSeg(R.topic.id, 'restart')}<span class="muted small">Szintváltáskor új kör indul.</span>`}</div>
          <div class="dots" aria-label="${R.i + 1}. feladat a ${R.n}-ből">${dots}<span class="muted small">${R.fix ? 'Hibajavító kör · ' : ''}${R.i + 1}. feladat a ${R.n}-ből${R.streak > 1 ? ` <span class="streak">${K.svg('flame')} ${R.streak}</span>` : ''}</span></div>
          <section class="card task ${R.anim || ''}"><div class="cap">${T.cap || ''}</div><div class="q">${T.q}</div></section>
          ${ans}<div class="row actions">${acts}</div>
          <div id="hintbox">${R.hint && !done && !R.tries ? `<div class="fb info">${K.svg('bulb')} ${hint}</div>` : ''}</div>
          <div id="fb" aria-live="polite">${R.fb}</div>
          ${T.topic.theory ? `<details class="card remind"><summary>Elméleti emlékeztető: ${T.topic.name}</summary><div class="theory">${T.topic.theory}</div></details>` : ''}`;
      },

      result: () => {
        const E = R.end, t = R.topic, n = R.n, rev = !!t.review, up = !R.fix && !rev && R.level < 3 && E.pass, dl = K.daily.get();
        const daily = `<div class="fb ${E.goal ? 'gold' : 'info'} daily-note">${K.svg('flame')} ${E.goal ? `<b>Mai cél teljesítve!</b> ${dl.streak > 1 ? `${dl.streak} napos sorozat, csak így tovább!` : 'Elindult a sorozatod: holnap is gyere vissza, és folytatódik!'}`
          : dl.done ? `Mai cél: kész (${dl.rounds} kör). Sorozat: <b>${dl.streak}</b> nap.` : `Mai cél: <b>${dl.rounds}/${dl.goal}</b> kör. Még ${dl.goal - dl.rounds} kör, és teljesíted!`} <button class="btn-link" data-act="stats">Cél módosítása</button></div>`;
        const missList = R.miss.length ? `<details class="card misses"><summary>Ezeket érdemes átnézni (${R.miss.length})</summary><ol>${R.miss.map(m =>
          `<li><div class="miss-q">${m.q}</div><div class="miss-a">Helyes válasz: <span class="answer">${m.a}</span></div></li>`).join('')}</ol></details>` : '';
        const fixBtn = R.miss.length ? `<button class="btn ${up ? 'btn-ghost' : ''}" data-act="fix">Gyakorold újra, amit elrontottál (${Math.max(3, R.miss.length)} feladat)</button>` : '';
        const head = R.review ? `<h2>${K.ico('dice', 'sm')} Ismétlő kör</h2><p class="muted small">Témák: ${R.revTopics.join(', ')}</p>`
          : R.fix ? `<h2>${K.ico(t.icon || 'dice', 'sm')} Hibajavító kör${rev ? '' : ` · ${levels[R.level - 1].toLowerCase()} szint`}</h2>`
          : `<h2>${K.ico(t.icon || 'dice', 'sm')} ${t.name} · ${levels[R.level - 1].toLowerCase()} szint</h2>`;
        const msg = R.review ? (E.sc === n ? 'Hibátlan ismétlés, ezek a témák biztosan mennek!' : E.pass ? 'Jól ment az ismétlés! Ami még nem megy, azt nézd át lent.' : 'Ezekre a témákra érdemes még időt szánni: nézd meg a levezetéseket!')
          : R.fix ? (E.sc === n ? 'Most már megy, szép javítás!' : E.pass ? 'Sokat javultál! Ami még nem ment, azt nézd át lent.' : 'Még gyakorold ezeket: nézd meg a lépéseket, és próbáld újra!')
          : E.sc === n ? (K.name() ? `Hibátlan kör, gratulálok, ${K.nameHtml()}!` : 'Hibátlan kör, gratulálok!') : SAY[E.grade];
        const starLine = R.review ? '<p class="muted small">Az ismétlő kör nem ad csillagot, de XP-t igen.</p>' : R.fix ? '<p class="muted small">A hibajavító kör nem ad csillagot, de XP-t igen.</p>'
          : `<p>${E.pass ? (E.fresh ? 'Megszerezted ennek a szintnek a csillagát! ★' : 'Ennek a szintnek a csillaga már megvan.') : `A szint csillagához legalább ${K.num(n * PASS)} pont kell (70%).`}</p><p class="result-stars${E.fresh ? ' fresh' : ''}">${starsHtml(t.id)}</p>`;
        return `<section class="card result">${head}
          <div class="stamp g${E.grade}" aria-label="Osztályzat: ${E.grade}">${E.grade}</div>
          <p>${K.num(E.sc)} pont a ${n}-ből · <b>+${R.gain} XP</b>. ${msg}</p>
          ${starLine}${E.rankUp ? `<div class="fb gold">🎉 ${K.name() ? `Gratulálok, ${K.nameHtml()}! ` : ''}Új rang: <b>${ranks[rankIdx()]}</b></div>` : ''}${badgeNote(R.won)}${R.skins && R.skins.length ? `<div class="fb gold">${K.svg('palette')} Új megjelenést oldottál fel: <b>${R.skins.map(x => x.name).join(', ')}</b>! A főoldalon a ${K.svg('palette')} <b>Megjelenés</b> gombbal választhatod ki.</div>` : ''}${daily}
          <div class="row center">${up ? `<button class="btn" data-act="restart" data-topic="${t.id}" data-level="${R.level + 1}">Tovább: ${levels[R.level].toLowerCase()} szint</button>` : ''}
          ${fixBtn}
          ${rev ? `<button class="btn ${R.miss.length ? 'btn-ghost' : ''}" data-act="review">Új ismétlő kör</button>` : `<button class="btn ${up || R.miss.length ? 'btn-ghost' : ''}" data-act="restart" data-topic="${t.id}" data-level="${R.level}">Új kör ezen a szinten</button>`}
          ${t.theory ? `<button class="btn btn-ghost" data-act="theory" data-topic="${t.id}">Elmélet</button>` : ''}<button class="btn btn-ghost" data-act="go" data-v="home">Témák</button></div></section>${missList}`;
      }
    };

    let shownXP = null, xpAnim = 0;                                     // a sávon éppen látszó XP (a felszámoláshoz)
    function xpHtml(xp) {
      let i = 0; RANK_XP.forEach((x, j) => { if (xp >= x) i = j; });
      const a = RANK_XP[i], b = RANK_XP[i + 1];
      return `<b><span class="rank-no" title="${i + 1}. rang a 6-ból">${i + 1}</span>${ranks[i]}</b><span><span class="xp-n">${xp}</span> XP${b ? ` · következő: ${ranks[i + 1]} (${b} XP)` : ' · elérted a legmagasabb rangot!'}</span><i><i style="width:${b ? ((xp - a) / (b - a)) * 100 : 100}%"></i></i>`;
    }
    function xpBar() {
      const box = $('#xp'), to = DB.xp, from = shownXP, id = ++xpAnim;
      if (from === null || from >= to || !K.motion()) { shownXP = to; box.innerHTML = xpHtml(to); return; }
      box.innerHTML = xpHtml(from);
      const plus = document.createElement('span'); plus.className = 'xp-plus'; plus.textContent = '+' + (to - from) + ' XP';
      box.appendChild(plus); setTimeout(() => plus.remove(), 1400);
      const t0 = performance.now(), dur = 700;
      requestAnimationFrame(function step(t) {
        if (id !== xpAnim) return;                        // közben újabb frissítés indult
        const k = Math.min(1, (t - t0) / dur), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3)));
        const tmp = document.createElement('div'); tmp.innerHTML = xpHtml(v);
        if (tmp.firstChild.textContent !== box.firstChild.textContent) { box.innerHTML = tmp.innerHTML; box.appendChild(plus); }
        else { box.querySelector('.xp-n').textContent = v; box.querySelector('i > i').style.width = tmp.querySelector('i > i').style.width; }
        shownXP = v;
        if (k < 1) requestAnimationFrame(step);
      });
    }
    function render(top) {
      xpBar();
      $('#view').innerHTML = VIEWS[V]();
      K.fitIcons($('#view'));
      if (V === 'practice' && R.anim) {                    // a visszajelzés animációja csak egyszer fut le
        const inp = $('#ans');
        if (R.anim === 'anim-bad' && inp && !R.over) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); }
        R.anim = '';
      }
      if (V === 'result') setTimeout(() => { const E = R && R.end; if (V !== 'result' || !E) return; if (E.fresh || E.rankUp || E.goal || R.skins.length || E.sc === R.n) { K.confetti(E.sc === R.n ? 160 : 110); K.sound('win'); } }, 350);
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
      const t = byId[id]; if (!t) return go('home');
      level = +level || levelOf(id); CH[id] = level; queue = [];
      R = { topic: t, level, n: N, i: 0, res: [], miss: [], streak: 0, gain: 0, won: [], used: [], rank0: rankIdx() };
      DB.last = { t: id, l: level, name: t.name, at: Date.now() }; save(); R.tot0 = K.totalXP();
      newTask(); go('practice');
    }
    /* ---------- ismétlő kör: régen gyakorolt vagy sok hibával járó témákból ----------
       DB.tp[téma] = { h: az utolsó 10 válasz pontja (0 / 0,5 / 1), at: utolsó gyakorlás ideje, l: utolsó szint } */
    const REV = { id: '_rev', name: 'Ismétlő kör', icon: 'dice', review: true };
    function reviewPick() {
      const now = Date.now(), cand = plain.filter(t => (DB.tp[t.id] && DB.tp[t.id].h.length) || starCount(t.id));
      if (cand.length < 2) return null;
      const L = cand.map(t => {
        const r = DB.tp[t.id] || { h: [], at: 0 }, acc = r.h.length ? r.h.reduce((a, b) => a + b, 0) / r.h.length : .8;
        const days = r.at ? (now - r.at) / 864e5 : 30, top = [3, 2, 1].find(l => hasStar(t.id, l)) || 1;
        let level = r.l || top; if (acc < .6 && level > 1) level--;
        return { t, level, acc, days, w: (1 - acc) * 3 + Math.min(days, 30) / 6 + Math.random() * .3 };
      }).sort((a, b) => b.w - a.w).slice(0, 4);
      return L;
    }
    function startReview() {
      const L = reviewPick(); if (!L) return;
      const W = L.reduce((a, x) => a + x.w + .2, 0), plan = [];
      L.forEach(x => { const k = Math.max(1, Math.round(N * (x.w + .2) / W)); for (let i = 0; i < k; i++) plan.push({ src: x.t, level: x.level }); });
      while (plan.length > N) plan.splice(plan.findIndex(p => plan.filter(q => q.src === p.src).length > 1), 1);
      let j = 0; while (plan.length < N) plan.push({ src: L[j % L.length].t, level: L[j++ % L.length].level });
      queue = [];
      R = { tot0: K.totalXP(), topic: REV, level: plan[0].level, n: N, plan: K.shuffle(plan), review: true, revTopics: L.map(x => x.t.name), i: 0, res: [], miss: [], streak: 0, gain: 0, won: [], used: [], rank0: rankIdx() };
      newTask(); go('practice');
    }
    function startFix() {                                  // hibajavító kör: új feladatok a hibásak témáiból, ugyanazon a szinten
      const P = R, srcs = P.miss.map(m => byId[m.src]).filter(Boolean);
      if (!srcs.length) return;
      queue = [];
      R = { tot0: K.totalXP(), topic: P.topic, level: P.level, n: Math.max(3, srcs.length), srcs: K.shuffle(srcs), fix: true, i: 0, res: [], miss: [], streak: 0, gain: 0, won: [], used: [], rank0: rankIdx() };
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
      R.anim = 'anim-bad'; K.sound('bad');
      R.fb = `<div class="fb bad">${res.msg || 'Ez még nem jó.'}${hint ? `<div class="hint-line"><b>Tipp:</b> ${hint}</div>` : ''}<div>Még egyszer próbálkozhatsz.</div></div>`;
      render();
    }
    function finish(score, msg) {
      const T = R.task, st = DB.st;
      if (score < 1) R.miss.push({ src: T.topic.id, q: T.q, a: T.answer, s: score });
      R.over = true; R.res[R.i] = score; R.anim = score === 1 ? 'anim-ok' : score > 0 ? 'anim-half' : 'anim-bad';
      K.sound(score === 1 ? 'ok' : score > 0 ? 'half' : 'bad');
      const d = new Date(), ymd = x => `${x.getFullYear()}-${x.getMonth() + 1}-${x.getDate()}`, today = ymd(d);
      if (st.day !== today) { st.days = st.day === ymd(new Date(d - 864e5)) ? st.days + 1 : 1; st.day = today; }
      let extra = '';
      if (score > 0) {
        R.streak++; st.ok++;
        const x = Math.round((5 + 5 * R.level) * score) + (score === 1 ? 2 * Math.min(R.streak - 1, 5) : 0);
        DB.xp += x; R.gain += x;
        extra = ` <b>+${x} XP</b>${R.streak > 2 ? ` <span class="streak">${K.svg('flame')} ${R.streak} jó egymás után</span>` : ''}${score < 1 ? ' (tipp vagy második próbálkozás: fél pont)' : ''}`;
      } else R.streak = 0;
      const tr = DB.tp[T.topic.id] || (DB.tp[T.topic.id] = { h: [], at: 0, l: 1 });
      tr.h.push(score); if (tr.h.length > 10) tr.h.shift(); tr.at = Date.now(); tr.l = R.level;
      if (score === 1) { st.run++; st.best = Math.max(st.best, st.run); (T.tags || []).forEach(t => (st.tags[t] = (st.tags[t] || 0) + 1)); }
      else st.run = 0;
      save();
      const won = award(); R.won.push(...won);
      if (won.length) setTimeout(() => { K.confetti(70); K.sound('win'); }, 200);
      const body = (T.steps && T.steps.length ? `<ol>${T.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : '') + (T.explain || '') +
        (T.rule ? `<p><b>Szabály:</b> ${T.rule}</p>` : '') + (T.note || '') + (T.extra || '');
      R.fb = `<div class="fb ${score === 1 ? 'ok' : score > 0 ? 'half' : 'bad'}"><b>${score > 0 ? '✅ ' : '❌ '}${msg}</b>${extra}` +
        (score < 1 || T.type === 'choice' ? `<div>A helyes válasz: <span class="answer">${T.answer}</span></div>` : '') + '</div>' + badgeNote(won) +
        (body ? `<details class="sol" ${score < 1 ? 'open' : ''}><summary>Megoldás lépésről lépésre</summary>${body}</details>` : '');
      render();
    }
    function end() {
      const n = R.n, sc = R.res.reduce((a, b) => a + b, 0), p = sc / n, grade = GRADE(p), pass = p >= PASS, st = DB.st, id = R.topic.id;
      let fresh = false;
      const goal = K.daily.add();
      R.skins = K.newSkins(R.tot0 || 0, K.totalXP());
      if (R.fix || R.review) { save(); R.won.push(...award()); R.end = { sc, grade, pass, fresh: false, rankUp: rankIdx() > R.rank0, goal }; return go('result'); }
      if (pass) { DB.lv[id] = DB.lv[id] || {}; if (!DB.lv[id][R.level]) { DB.lv[id][R.level] = 1; fresh = true; delete CH[id]; } st.rounds++; st.seen[id] = 1; }
      if (sc === n) st.perfect++;
      if (grade === 5 && R.level === 3) st.hard5++;
      save(); R.won.push(...award());
      R.end = { sc, grade, pass, fresh, rankUp: rankIdx() > R.rank0, goal };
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
      fix: () => startFix(),
      review: () => startReview(),
      sound: () => { try { localStorage.setItem(SOUND_KEY, K.soundOn() ? '0' : '1'); } catch (e) { } $('.head-sound').innerHTML = K.soundButton(); K.unlockSound(); K.sound('ok'); },
      stats: () => { if (V !== 'stats') PREV = [V, VT]; go('stats'); },
      back: () => go(...PREV),
      goal: d => { K.daily.setGoal(d.n); render(); },
      giveup: () => finish(0, 'Itt a megoldás. A következőt próbáld meg egyedül!'),
      choose: d => { const T = R.task, i = +d.i; R.sel = i; const ok = T.options[i] === T.answer; finish(ok ? (R.hint ? 0.5 : 1) : 0, ok ? 'Helyes!' : 'Nem egészen.'); },
      next: () => { R.i++; if (R.i >= R.n) return end(); newTask(); render(true); },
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
      document.title = `${cfg.title} – ${cfg.grade}. évfolyam · ${K.SITE}`;
      document.body.classList.add('acc', 'acc-' + (cfg.accent || 'indigo'));
      root.innerHTML = `<header class="app-head">
          <a class="btn btn-ghost btn-sm" href="${cfg.home || '../../index.html'}">← Főoldal</a>
          <div class="app-title">${K.ico(cfg.icon, 'lg')}<div><h1>${cfg.title}</h1><p>${cfg.grade}. évfolyam · ${cfg.subtitle}</p></div></div>
          <button type="button" class="xp" id="xp" data-act="stats" title="Haladásod és napi cél" aria-label="Haladásod és napi cél megnyitása"></button><span class="head-theme"><span class="head-sound">${K.soundButton()}</span>${K.themeButton()}</span></header>
        <main id="view"></main>
        ${K.footer('A haladásod ebben a böngészőben mentődik.')}`;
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
      K.fitIcons(root.querySelector('.app-head'));
      const h = new URLSearchParams(location.hash.slice(1));      // a főoldal „Folytasd” gombja: #t=<téma>&l=<szint>
      if (h.get('t') && byId[h.get('t')]) { history.replaceState(null, '', location.pathname + location.search); start(h.get('t'), h.get('l')); }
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
