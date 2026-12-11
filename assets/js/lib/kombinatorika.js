/* ==========================================================================
   K.Comb – kombinatorikai segédfüggvények és megjelenítés: faktoriális,
   binomiális együttható, „tálcás” felírás, nevek a szöveges feladatokhoz.
   Később valószínűség-számításos appokban is használható.
   ========================================================================== */
(function () {
'use strict';
const F = K.fact, C = K.binomial, fmt = K.fmt;
const dn = n => Array.from({ length: n }, (_, i) => n - i);           // n, n−1, …, 1
/* (n alatt a k) = (n·(n−1)·…)/(k·(k−1)·…) = érték, tálcás felírással */
const kexp = (n, k) => `${K.binom(n, k)} = ${K.frac(K.slots(dn(n).slice(0, k)), K.slots(dn(k)))} = ${fmt(C(n, k))}`;
const NAMES = ['Anna', 'Bence', 'Csilla', 'Dani', 'Emese', 'Feri', 'Gréta', 'Hunor', 'Ildi', 'Jani'];
K.Comb = { F, C, fmt, dn, kexp, NAMES };
})();
