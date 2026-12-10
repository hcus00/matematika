/* ==========================================================================
   AZ APPOK LISTÁJA – a főoldal ebből építi fel a kártyákat.
   ÚJ APP: másold le az apps/_sablon mappát (pl. apps/szogfuggvenyek néven),
   írd meg az app.js-t, majd vegyél fel ide egy új sort.
     id     – a mappa neve az apps/ alatt (ékezet és szóköz nélkül), egyben a mentés kulcsa
     grade  – évfolyam (9–12)
     tema   – NAT 2020 témakör (rövid címke a kártyán)
   ========================================================================== */
window.APPS = [
  { id: 'polinommester', grade: 9,  icon: '🐣', title: 'Polinommester', tema: 'Algebrai kifejezések',
    desc: 'Polinomok összevonása, zárójelfelbontás, szorzás, nevezetes azonosságok.' },
  { id: 'hatvanymester', grade: 9,  icon: '⚡', title: 'Hatványmester', tema: 'Hatványozás',
    desc: 'A hatványozás azonosságai számokkal és betűkkel, negatív és nulla kitevővel.' },
  { id: 'hatvanyvadasz', grade: 10, icon: '🎯', title: 'Hatványvadász', tema: 'Hatványozás, azonosságok',
    desc: 'Hatványazonosságok és nevezetes azonosságok feleletválasztós feladatokkal.' },
  { id: 'gyokvadasz',    grade: 10, icon: '🌱', title: 'Gyökvadász', tema: 'Négyzetgyök',
    desc: 'A négyzetgyök fogalma és azonosságai, kivitel, bevitel, gyöktelenítés.' },
  { id: 'gyokkereso',    grade: 10, icon: '🔍', title: 'Gyökkereső', tema: 'Másodfokú egyenletek',
    desc: 'Másodfokú és arra visszavezethető egyenletek, gyöktényezős alak, négyzetgyökös egyenletek.' },
  { id: 'kombi-kaland',  grade: 10, icon: '🧭', title: 'Kombi-Kaland', tema: 'Kombinatorika',
    desc: 'Permutáció, variáció, kombináció szöveges feladatokkal és típusfelismerő kihívással.' }
];
