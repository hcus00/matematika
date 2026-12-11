/* SABLON – elmélet témánként (elmelet.js). Kimenet: K.mod.TH */
(function () {
  'use strict';
  const frac = K.frac;
  K.mod.TH = {
    egy: `<p>A törtet úgy egyszerűsítjük, hogy a számlálót és a nevezőt ugyanazzal a nullától különböző számmal osztjuk.</p><div class="rule">${frac('a', 'b')} = ${frac('a : k', 'b : k')}</div><div class="warn"><b>Gyakori hiba:</b> csak a számlálót osztod el.</div>`,
    hasonl: '<p>Közös nevezőre hozva a nagyobb számlálójú tört a nagyobb.</p>'
  };
})();
