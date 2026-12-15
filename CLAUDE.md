# Útmutató a projekthez (Claude számára)

- A projekt felépítése, a közös követelmények és az app-formátum leírása: `README.md`. Ezeket minden új vagy módosított appnál tartsd be.
- Új app: az `apps/_sablon` mintájára, a közös motorral (`K.app`), három fájlra bontva: `elmelet.js`, `feladatok.js`, `app.js`. Ne írj önálló, saját stílusú vagy saját játékmenetű HTML-t.
- Több appban is használható számolás, ellenőrzés vagy ábra: `assets/js/lib/` (K.Poly, K.Expr, K.Eq, K.Graph, K.Comb). Előbb nézd meg, van-e már ilyen.
- Egy tananyagrész csak egy appban szerepeljen (ne legyen átfedés az évfolyamok között).
- Közös viselkedés vagy megjelenés módosítása: `assets/js/core.js`, `assets/css/app.css`. Az egyes appokban ne térj el ettől.
- Új app után vedd fel az appot az `assets/js/apps.js` listába.
- Közzététel előtt futtasd: `sh tools/verzio.sh` (gyorsítótár-frissítés a ?v= verziószámmal).
- Ellenőrzés: minden app konzoljában fusson le a `K.selfTest()`, és üres listát adjon.
- Nyelv: magyar, a diákoknak szóló, közvetlen hangnem. Tartalom: NAT 2020, középszint.
