/* Kombinatorika – elméleti összefoglalók (T) és a típusválasztó útmutató (GUIDE). */
(function () {
'use strict';
const rnd=K.ri,pick=K.pick,bin=K.binom,fr=K.frac,sl=K.slots;
const {F,C,fmt,dn,kexp,NAMES}=K.Comb;
const T={
pn:{n:'Ismétlés nélküli permutáció',ic:'<i>n</i>!',f:'P<sub>n</sub> = n!',
 th:'<p><b>n különböző elem</b> összes sorrendje (mindet felhasználjuk, a sorrend számít).</p><p>Az első helyre n elem közül választhatunk, a másodikra n−1, … az utolsóra 1: n·(n−1)·…·1 = <b>n!</b> (n faktoriális). Megállapodás: 0! = 1.</p><p class="hint">Példa: 5 barát sorba állása: 5! = 120.</p>'},
pr:{n:'Ismétléses permutáció',ic:fr('<i>n</i>!','<i>k</i>!'),f:fr('n!','k<sub>1</sub>!·k<sub>2</sub>!·…·k<sub>r</sub>!'),
 th:'<p><b>n elem</b> sorba rendezése, ha vannak egyformák: az egyik fajtából k<sub>1</sub>, a másikból k<sub>2</sub> stb. (k<sub>1</sub>+k<sub>2</sub>+…=n).</p><p>Az egyforma elemek felcserélése nem ad új sorrendet, ezért az n!-t osztjuk az egyformák sorrendjeinek számával.</p><p class="hint">Példa: az ANNA szó betűi: 4!/(2!·2!) = 6.</p>'},
vn:{n:'Ismétlés nélküli variáció',ic:'<i>V</i><sub><i>n</i></sub><sup><i>k</i></sup>',f:'V<sub>n</sub><sup>k</sup> = n·(n−1)·…·(n−k+1) = '+fr('n!','(n−k)!'),
 th:'<p>n különböző elemből <b>k darabot választunk úgy, hogy a sorrend számít</b>, és egy elemet legfeljebb egyszer használhatunk.</p><p>Az első helyre n, a másodikra n−1, … a k-adikra n−k+1 lehetőség van.</p><p class="hint">Példa: 10 versenyzőből a dobogó (1., 2., 3.): 10·9·8 = 720.</p>'},
vr:{n:'Ismétléses variáció',ic:'<i>n</i><sup><i>k</i></sup>',f:'V<sub>n</sub><sup>k,i</sup> = n<sup>k</sup>',
 th:'<p>n féle elemből <b>k helyet töltünk ki, a sorrend számít, és egy elem többször is szerepelhet</b>.</p><p>Minden egyes helyre n lehetőség van, függetlenül a többitől: n·n·…·n = <b>n<sup>k</sup></b>.</p><p class="hint">Példa: 3 jegyű szám az 1,2,3,4 számjegyekből: 4<sup>3</sup> = 64.</p>'},
kn:{n:'Ismétlés nélküli kombináció',ic:bin('<i>n</i>','<i>k</i>'),f:'C<sub>n</sub><sup>k</sup> = '+bin('n','k')+' = '+fr('n!','k!·(n−k)!'),
 th:'<p>n különböző elemből <b>k darabot választunk úgy, hogy a sorrend NEM számít</b> (csak az számít, kik kerülnek be), ismétlés nélkül.</p><p>Ha a sorrend számítana, V<sub>n</sub><sup>k</sup> eset lenne, de minden k elemű csoportot k!-szor számoltunk: ezért osztunk k!-sal. Az '+bin('n','k')+' a <b>binomiális együttható</b> (n alatt a k).</p><p class="hint">Példa: lottó 5 a 90-ből: '+bin(90,5)+' = 43 949 268.</p>'}
};
const TR='<p><b>Tálcás felírás:</b> minden helyhez egy „tálcát” rajzolunk, beleírjuk, hányféle elem kerülhet oda, és a számokat összeszorozzuk.</p><div class="ex-box">';
T.pn.th+=TR+sl([5,4,3,2,1])+' = 120</div>';
T.vn.th+=TR+sl([10,9,8])+' = 720</div>';
T.vr.th+=TR+sl([4,4,4])+' = 64</div>';
T.kn.th+='<p><b>Tálcás felírás:</b> a variációk számát osztjuk a k elem sorrendjeinek számával.</p><div class="ex-box">'+kexp(5,3)+'</div>';
const KEYS=Object.keys(T);
const GUIDE=`<ol><li><b>Mindet sorba rakjuk?</b> → permutáció. Vannak egyforma elemek? Igen: <i>ismétléses</i>, nem: <i>ismétlés nélküli</i>.</li><li><b>Kiválasztunk néhányat, és a sorrend számít?</b> → variáció. Egy elem többször is szerepelhet? Igen: <i>ismétléses</i>, nem: <i>ismétlés nélküli</i>.</li><li><b>Kiválasztunk néhányat, és a sorrend nem számít?</b> → ismétlés nélküli kombináció.</li><li><b>Megkötés van?</b> (valaki biztosan bent van, nem lehet az első helyen stb.) → a kiemelt helyet/elemet kezeld először. <b>„Legalább egy”?</b> → gyakran egyszerűbb: összes − egyáltalán nincs.</li></ol>`;

K.mod.T=T;K.mod.KEYS=KEYS;K.mod.GUIDE=GUIDE;
})();
