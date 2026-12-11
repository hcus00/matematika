/* ==========================================================================
   AZ APPOK LISTÁJA – a főoldal ebből építi fel a kártyákat.
   ÚJ APP: másold le az apps/_sablon mappát (pl. apps/szogfuggvenyek néven),
   írd meg az app.js-t, majd vegyél fel ide egy új sort.
     id     – a mappa neve az apps/ alatt (ékezet és szóköz nélkül), egyben a mentés kulcsa
     grade  – évfolyam (9–12)
     tema   – NAT 2020 témakör (rövid címke a kártyán)
     icon   – rövid matematikai jel (HTML) vagy beépített ikon neve; accent – az app színe (ugyanaz, mint az app.js-ben)
   ========================================================================== */
window.APPS = [
  { id: 'algebrai-kifejezesek', grade: 9,  icon: '<i>a</i>+<i>b</i>', accent: 'blue', title: 'Algebrai kifejezések', tema: 'Algebra',
    desc: 'Összevonás, zárójelfelbontás, szorzás, nevezetes azonosságok, szorzattá alakítás (kiemelés, csoportosítás), algebrai törtek.' },
  { id: 'hatvanyozas',          grade: 9,  icon: '<i>a</i><sup><i>n</i></sup>', accent: 'orange', title: 'Hatványozás', tema: 'Hatványozás',
    desc: 'A hatványozás azonosságai számokkal és betűkkel, negatív és nulla kitevő, együtthatós és betűs kitevős alakok.' },
  { id: 'negyzetgyok',          grade: 10, icon: '√<i>x</i>', accent: 'teal',  title: 'Négyzetgyök', tema: 'Négyzetgyök',
    desc: 'A négyzetgyök fogalma és azonosságai, kivitel a gyökjel alól, bevitel, gyöktelenítés.' },
  { id: 'masodfoku-egyenletek', grade: 10, icon: 'parabola', accent: 'violet', title: 'Másodfokú egyenletek', tema: 'Egyenletek',
    desc: 'Megoldóképlet, diszkrimináns, gyöktényezős alak, másodfokúra visszavezethető és négyzetgyökös egyenletek.' },
  { id: 'kombinatorika',        grade: 10, icon: '<i>n</i>!', accent: 'indigo', title: 'Kombinatorika', tema: 'Kombinatorika',
    desc: 'Permutáció, variáció, kombináció szöveges feladatokkal és típusfelismerő kihívással.' }
];
