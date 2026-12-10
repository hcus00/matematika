# Matek appok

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
apps/
  <app-id>/index.html      egyforma váz: betölti a közös fájlokat és az app.js-t
  <app-id>/app.js          az app TARTALMA: témák, feladatgenerátorok, elmélet
  _sablon/                 kiinduló minta új apphoz (nem szerepel a főoldalon)
<régi-mappa>/app.html      átirányítás az új helyre (a régi linkek miatt)
```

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
- **Motiváció**: XP (szinttől függő alap + sorozatbónusz), 6 rang, csillagok, közös és appra jellemző
  jelvények, napi sorozat.
- **Mentés**: a böngészőben (`localStorage`, kulcs: `matek:<app-id>`); a haladás törölhető.
- **Hozzáférhetőség**: billentyűzettel kezelhető (Enter = ellenőrzés vagy tovább), látható fókusz,
  `aria` címkék, mobilon is használható, világos és sötét téma, csökkentett mozgás támogatása.
- **Matematikai jelölés**: tört, gyökjel, hatvány, binomiális együttható egységes megjelenítéssel;
  a beírt kifejezésről előnézet mutatja, hogyan értelmezi a program.

## Új app készítése

1. Másold le az `apps/_sablon` mappát, például `apps/szamtani-sorozat` néven.
2. Az `index.html`-ben írd át a `<title>` sort.
3. Az `app.js`-ben add meg a témákat (lásd lent és a sablon kommentjeit).
4. Vedd fel az appot az `assets/js/apps.js` listába.
5. Nyisd meg az appot, és a böngésző konzoljában futtasd: `K.selfTest()`.
   Üres listát kell kapnod: ez minden témára, szintre és módra legenerál 30 feladatot, és
   ellenőrzi, hogy a program elfogadja-e a saját megoldását.

### Az app leírása: `K.app({...})`

| mező | jelentés |
|---|---|
| `id`, `title`, `grade`, `icon`, `subtitle` | azonosító (= mappanév), cím, évfolyam, ikon, alcím |
| `intro` | rövid bevezető a témalista fölött |
| `ranks` | a 6 rang neve (0, 100, 250, 450, 700, 1000 XP-nél) |
| `topics` | a témák listája (lásd lent) |
| `groups` | opcionális csoportosítás: `[{name, topics:[id,…]}]` |
| `modes` | opcionális feladattípus-választó, pl. számokkal/betűkkel: `[{id, name}]` |
| `guide` | opcionális módszertani útmutató a főoldal alján: `{title, html}` |
| `badges` | opcionális saját jelvények: `{id, icon, name, desc, val: S => szám, goal}`; `S.stars(id)`, `S.tag(név)`, `S.st` |
| `legacy` | régi mentés XP-jének átvétele: `{key, xp: o => o.xp}` |

Egy **téma**: `{id, name, icon, example, theory, hint, gen(level, mode)}`.
`mix: true` esetén a téma a többi témából válogat (vegyes feladatok); `special: true` esetén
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

| évf. | app | témakör |
|---|---|---|
| 9. | Polinommester | algebrai kifejezések, nevezetes azonosságok |
| 9. | Hatványmester | hatványozás azonosságai (számokkal és betűkkel) |
| 10. | Hatványvadász | hatványazonosságok és nevezetes azonosságok (feleletválasztós) |
| 10. | Gyökvadász | négyzetgyök, gyöktelenítés |
| 10. | Gyökkereső | másodfokú és visszavezethető egyenletek |
| 10. | Kombi-Kaland | kombinatorika |
