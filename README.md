# Matekpálya

Gyakorló alkalmazások középiskolásoknak (NAT 2020, középszintű matematika, 9–12. évfolyam).
Tiszta HTML + CSS + JavaScript: nincs telepítés és nincs fordítás. Az oldalak GitHub Pages-en
és helyben (a fájlt megnyitva) is működnek.

## Felépítés

```
index.html                 főoldal: évfolyamok szerint listázza az appokat
assets/
  css/app.css              közös megjelenés (világos/sötét téma, matematikai jelölés, nyomtatás)
  js/core.js               közös motor: felület, játékmenet, pontozás, XP, csillagok, jelvények, mentés
  js/math.js               közös segédfüggvények: véletlen, tört, gyök, binom, számválasz ellenőrzése
  js/apps.js               AZ APPOK LISTÁJA (ebből készül a főoldal)
  js/lib/                  újrahasznosítható számolókönyvtárak (bármelyik app betöltheti):
    polinom.js             K.Poly  – polinomok beolvasása, kiírása; kibontott, szorzatalak és algebrai tört ellenőrzése
    kifejezes.js           K.Expr  – racionális kifejezések (törtek, gyökök) beolvasása, értéke, egyenlősége
    egyenlet.js            K.Eq    – másodfokú egyenlet megoldása, gyökök és gyöktényezős alak ellenőrzése
    grafikon.js            K.Graph – parabola és kis grafikonok SVG-ben
    kombinatorika.js       K.Comb  – faktoriális, binomiális együttható, kombinatorikai kifejezések
apps/
  <app-id>/index.html      egyforma váz: betölti a közös fájlokat, a szükséges lib-eket és az app fájljait
  <app-id>/elmelet.js      az elméleti összefoglalók (K.mod.TH …)
  <app-id>/feladatok.js    a feladatgenerátorok (K.mod.GEN …), több típusnál több fájl is lehet
  <app-id>/app.js          az összeállítás: témák, csoportok, jelvények, K.app({...})
  _sablon/                 kiinduló minta új apphoz (nem szerepel a főoldalon)
<régi-mappa>/app.html      átirányítás az új helyre (a régi linkek miatt)
```

Az app fájljai a `K.mod` névtéren keresztül adják át egymásnak a tartalmat, ezért a betöltési
sorrend: `math.js`, `core.js`, lib-ek, `elmelet.js`, `feladatok.js`, végül `app.js`.
Ami több appban is kellhet (beolvasás, ellenőrzés, ábra), az a `assets/js/lib` mappába kerül.

**Átfedések elkerülése:** egy tananyagrész egy helyen szerepeljen. A hatványozás teljes anyaga
(együtthatós és betűs kitevős alakokkal) a Hatványozás appban van, a nevezetes azonosságok és a
szorzattá alakítás az Algebrai kifejezések appban; a Négyzetgyök app csak a gyökös alakokkal foglalkozik.

## Közös követelmények (minden appra érvényes)

- **Magyar nyelv**, a korosztálynak megfelelő, közvetlen, érthető megfogalmazás, NAT 2020 szerinti tartalom.
- **Témák**: mindegyikhez elméleti összefoglaló (szabály, kidolgozott példa, gyakori hiba) és gyakorlás.
  Az elmélet egy oldalon is megnyitható és kinyomtatható.
- **Három nehézségi szint** (könnyű, közepes, nehéz), minden szinten egy csillag szerezhető (legalább 70%).
- **Egy kör 8 feladat**, a végén osztályzat (5: 85%-tól, 4: 70%-tól, 3: 55%-tól, 2: 40%-tól).
- **Pontozás**: elsőre jó válasz 1 pont; tippel vagy második próbálkozásra 0,5 pont. Beírós
  feladatnál két próbálkozás van, feleletválasztósnál egy. A formai hiba (pl. nem egyszerűsített tört,
  maradt zárójel) nem számít próbálkozásnak, csak figyelmeztetést ad.
- **Visszajelzés**: helyes válasz, lépésenkénti megoldás, szükség esetén tipp és elméleti emlékeztető.
- **Megjelenés**: minden appnak saját színe és matematikai jelekből álló ikonjai vannak; a jó és rossz válasz,
  az XP-szerzés, a csillag, a rangemelkedés és az új jelvény rövid animációval jár (csökkentett mozgásnál kikapcsol).
- **Motiváció**: XP (szinttől függő alap + sorozatbónusz), 6 rang, csillagok, közös és appra jellemző
  jelvények, napi sorozat.
- **Mentés**: a böngészőben (`localStorage`, kulcs: `matek:<app-id>`); a haladás törölhető.
- **Haladás és visszatérés**: a főoldalon minden app kártyáján kör alakú haladásjelző (megszerzett / összes csillag),
  „Folytasd, ahol abbahagytad” kártya (az utoljára gyakorolt témát nyitja meg: `apps/<id>/index.html#t=<téma>&l=<szint>`),
  és közös napi cél (1, 2, 3 vagy 5 kör naponta, alapból 2; egymás utáni napokon nő a sorozat; kulcs: `matek:napi`).
- **Haladásod nézet**: a fejléc XP/rang dobozára kattintva nyílik (rangsor, csillagok témánként, statisztika, napi cél választása). A „Vissza” gomb oda visz, ahonnan jöttél, akár egy félbehagyott feladathoz is.
- **Megjelenések**: az összes appban gyűjtött XP-ért feloldható háttérstílusok, a főoldal „Megjelenés” gombjával választhatók
  (kulcs: `matek:megjelenes`): Négyzetrács (0), Vonalas füzet (300), Milliméterpapír (800), Pontrács (1500),
  Tábla (2500, mindig sötét), Éjkék (4000, mindig sötét). A lista a `core.js`-ben (`K.SKINS`), a stílusok az `app.css` végén vannak.
  Feloldáskor a kör végén értesítés jelenik meg.
- **Hibajavítás**: a kör végén a rossz vagy fél pontos feladatok listája a helyes válasszal, és egy „Gyakorold újra,
  amit elrontottál” gomb: rövid hibajavító kör új feladatokkal ugyanazokból a témákból, ugyanazon a szinten (XP jár érte, csillag nem).
- **Hang**: opcionális, alapból kikapcsolt rövid hangjelzés (jó/rossz válasz, siker); a fejléc gombjával kapcsolható, a beállítás minden appra érvényes (`matek:hang`). A hangok előre kiszámolt WAV-ok, `<audio>` elemmel szólnak, így telefonon (iPhone némító kapcsolója mellett is) működnek.
- **Lábléc és ikon**: a lábléc közös (`K.footer()`), a favicon az `assets/favicon.svg` (plusz `favicon-32.png`, `apple-touch-icon.png`); új app `index.html`-jébe ezeket is linkeld be.
- **Hozzáférhetőség**: billentyűzettel kezelhető (Enter = ellenőrzés vagy tovább), látható fókusz,
  `aria` címkék, mobilon is használható, világos és sötét téma, csökkentett mozgás támogatása.
- **Matematikai jelölés**: tört, gyökjel, hatvány, binomiális együttható egységes megjelenítéssel;
  a beírt kifejezésről előnézet mutatja, hogyan értelmezi a program.

## Új app készítése

1. Másold le az `apps/_sablon` mappát, például `apps/szamtani-sorozat` néven.
2. Az `index.html`-ben írd át a `<title>` sort; ha lib kell, vedd fel a `<script>` sorok közé.
3. Az `elmelet.js`-ben írd meg az elméletet, a `feladatok.js`-ben a generátorokat, az `app.js`-ben
   állítsd össze a témákat (lásd lent és a sablon kommentjeit).
4. Vedd fel az appot az `assets/js/apps.js` listába.
5. Nyisd meg az appot, és a böngésző konzoljában futtasd: `K.selfTest()`.
   Üres listát kell kapnod: ez minden témára, szintre és módra legenerál 30 feladatot, és
   ellenőrzi, hogy a program elfogadja-e a saját megoldását.

### Az app leírása: `K.app({...})`

| mező | jelentés |
|---|---|
| `id`, `title`, `grade`, `icon`, `subtitle` | azonosító (= mappanév), cím, évfolyam, ikon, alcím |
| `accent` | az app színe: `indigo`, `blue`, `orange`, `teal` vagy `violet` (ugyanezt írd az `apps.js`-be is) |
| `intro` | rövid bevezető a témalista fölött |
| `master` | a legmagasabb rang neve (pl. `'Hatványmester'`); a rangsor minden appban közös: Újonc, Felfedező, Gyakorlott, Haladó, Profi, *master* (0, 100, 250, 450, 700, 1000 XP) |
| `topics` | a témák listája (lásd lent) |
| `groups` | opcionális csoportosítás: `[{name, topics:[id,…]}]` |
| `modes` | opcionális feladattípus-választó, pl. számokkal/betűkkel: `[{id, name}]` |
| `guide` | opcionális módszertani útmutató a főoldal alján: `{title, html}` |
| `badges` | opcionális saját jelvények: `{id, icon, name, desc, val: S => szám, goal}`; `S.stars(id)`, `S.tag(név)`, `S.st` |
| `legacy` | régi mentés(ek) XP-jének átvétele: `[{key, xp: o => o.xp}, …]` (összeadódnak) |

Egy **téma**: `{id, name, icon, example, theory, hint, gen(level, mode)}`.
Az **ikon** (appnál és témánál is) egy rövid matematikai jel HTML-ben (pl. `'<i>a</i><sup><i>n</i></sup>'`, `K.frac('1','√<i>a</i>')`),
vagy egy beépített ikon neve: `dice` (vegyes), `search` (felismerős), `parabola`. Emojit ne használj: eszközönként másképp néz ki.
`mix: true` esetén a téma a többi témából válogat (vegyes feladatok; `pool: [id,…]` szűkíti a kört); `special: true` esetén
kimarad a vegyes válogatásból.

### A feladat (amit a `gen` visszaad)

| mező | jelentés |
|---|---|
| `type` | `'choice'` (feleletválasztós), `'text'` (beírós) vagy `'fields'` (mezők a feladat szövegében, `K.field(kulcs, címke)`) |
| `cap`, `q` | utasítás és maga a feladat (HTML) |
| `options`, `answer` | `choice`: a lehetőségek és a helyes (a motor összekeveri őket); minden típusnál: a megmutatott helyes válasz |
| `input` | `text`: `{label, placeholder, keys:[[felirat, beszúrandó]], extra:[[felirat, érték]]}`; a `'⌫'` törlés |
| `check(válasz)` | `text`/`fields`: `{ok:true}`, `{msg}` (rossz válasz) vagy `{invalid}` (formai hiba, nem számít próbálkozásnak) |
| `expected` | `text`/`fields`: egy elfogadandó válasz az önellenőrzéshez |
| `preview(s)` | opcionális: a beírt kifejezés szép alakja |
| `hint`, `steps`, `explain`, `rule`, `note`, `extra` | tipp, lépések listája, szabad magyarázat, szabály, megjegyzés, ábra |
| `tags` | címkék jelvényekhez (pl. `['fake']`), elsőre jó válasznál számolódnak |
| `topic` | ha a feladat egy másik témához tartozik (vegyes feladatoknál az emlékeztető miatt) |

## Az appok

| évf. | app (mappa) | témakör |
|---|---|---|
| 9. | Algebrai kifejezések (`algebrai-kifejezesek`) | összevonás, zárójelfelbontás, szorzás, nevezetes azonosságok, szorzattá alakítás (kiemelés, csoportosítás, nevezetes azonosság), algebrai törtek (egyszerűsítés, szorzás, osztás) |
| 9. | Hatványozás (`hatvanyozas`) | hatványozás azonosságai számokkal és betűkkel, negatív és nulla kitevő, együtthatós és betűs kitevős alakok |
| 10. | Négyzetgyök (`negyzetgyok`) | négyzetgyök fogalma, azonosságai, kivitel, bevitel, gyöktelenítés |
| 10. | Másodfokú egyenletek (`masodfoku-egyenletek`) | megoldóképlet, gyöktényezős alak, visszavezethető és négyzetgyökös egyenletek |
| 10. | Kombinatorika (`kombinatorika`) | permutáció, variáció, kombináció |

A korábbi nevek (Polinommester, Hatványmester, Hatványvadász, Gyökvadász, Gyökkereső, Kombi-Kaland)
régi mappái átirányítanak az új helyre, és az ott gyűjtött XP átkerül az új appba.

## Ismétlő kör, profil

- **Ismétlő kör** (minden appban, a Témák nézetben): a motor témánként tárolja az utolsó 10 válasz pontját, az utolsó gyakorlás idejét és szintjét (`DB.tp`). Ebből választ legfeljebb 4 témát, ahol régen gyakoroltál vagy többet hibáztál, és ezekből ad egy 8 feladatos vegyes kört (csillagot nem ad, XP-t igen). Legalább két gyakorolt téma kell hozzá.
- **Profil a főoldalon**: a jobb felső sarokban kis gomb (kezdőbetű, név, összes XP); rákattintva nyílik a profilkártya (név módosítása, következő megjelenés, összesített statisztika). A név kulcsa `matek:nev`, alapértéke „Dani” (`K.DEFAULT_NAME`).
- **Változatos feladatok**: a generátorok szintenként több sablont használnak, a betűs feladatokban a változó betűje is véletlen (x, a, m, t …). Új generátornál is erre törekedj.

## Frissítés közzététele

Módosítás után futtasd: `sh tools/verzio.sh`. Ez a HTML-fájlokban a `.js` és `.css` hivatkozások mögé új verziószámot ír (`?v=…`), így a böngészők nem a régi, gyorsítótárban maradt fájlokat töltik be.
