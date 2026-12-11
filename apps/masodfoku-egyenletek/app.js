/* Másodfokú egyenletek – 10. évfolyam
   Az app összeállítása: a generátorok (feladatok.js) eredményét a közös motor
   feladatformátumára alakítja, és megadja a témákat. Elmélet: elmelet.js. */
(function () {
'use strict';
const {parse,R,M}=K.Expr;
const {judgeRoots,judgeFact,rootsHtml}=K.Eq;
const GEN=K.mod.GEN,TH=K.mod.TH,graph=K.Graph.parabola;

/* ---------- előnézet: hogyan értelmezi a program a beírt választ ---------- */
function preview(s,fact){
 if(fact)return R(parse(s));
 if(/^nincs/i.test(s))return 'nincs valós megoldás';
 s=s.toLowerCase().replace(/[{}]/g,'').replace(/x\s*_?[1-4₁₂₃₄]?\s*=/g,';').replace(/\bvagy\b|\bés\b|,(?=\s)/g,';');
 const parts=s.split(';').map(q=>q.trim()).filter(Boolean);
 return parts.map(q=>q[0]=='±'?'±'+R(parse(q.slice(1))):R(parse(q.replace(/±/g,'+')))).join('; &nbsp;');
}
/* ---------- feladat egységes formában ---------- */
function make(gi,level){
 const T=GEN[gi](level),f=T.kind=='fact';
 return{type:'text',key:T.eq||T.expr,cap:T.cap,q:M(T.eq||T.expr),
  input:f?{label:'A szorzatalak',placeholder:'pl. 2(x-1)(x+3)',keys:[['x','x'],['²','^2'],['(','('],[')',')'],['+','+'],['−','-'],['/','/'],['⌫','⌫']]}
   :{label:'Megoldás (több értéket pontosvesszővel válassz el, pl. −2; 5)',placeholder:'pl. -2; 5/3',keys:[[';','; '],['−','-'],['/','/'],['√','√'],['(','('],[')',')'],['±','±'],['⌫','⌫']],extra:[['nincs megoldás','nincs']]},
  preview:s=>preview(s,f),
  check:s=>{const j=f?judgeFact(s,T):judgeRoots(s,T);return j.ok?{ok:true}:{msg:j.msg}},
  answer:f?M(T.ans):rootsHtml(T.roots),expected:f?T.ans:(T.roots.length?T.roots.join('; '):'nincs'),
  hint:T.hint,steps:T.steps,extra:T.graph?graph(T.graph):'',
  tags:[...(T.fake&&T.fake.length?['fake']:[]),...(!f&&!T.roots.length?['none']:[])]};
}
const TOPICS=[
 ['t1','<i>x</i><sup>2</sup>=<i>c</i>','Hiányos egyenlet: gyökvonás','3x^2-27=0'],
 ['t2','<i>x</i>(<i>x</i>−<i>a</i>)','Hiányos egyenlet: kiemelés, szorzat','x^2-5x=0'],
 ['t3','<i>x</i><sub>1,2</sub>','Megoldóképlet','2x^2-3x-5=0'],
 ['t4','…=0','Megoldóképlet rendezéssel','(x+2)^2=3x+10'],
 ['t5','(<i>x</i>−<i>x</i><sub>1</sub>)','Gyöktényezős alak','x^2-x-6'],
 ['t6','<i>x</i><sup>4</sup>','Magasabb fokú egyenletek','x^4-5x^2+4=0'],
 ['t7','<i>y</i>=…','Új ismeretlen bevezetésével megoldható','(x-1)^2-3(x-1)=4'],
 ['t8','√<i>x</i>','Négyzetgyökös egyenletek','sqrt(x+10)=x-2'],
 ['t9','dice','Vegyes feladatok','']];
K.app({
 id:'masodfoku-egyenletek',title:'Másodfokú egyenletek',grade:10,icon:'parabola',accent:'violet',subtitle:'megoldóképlet, szorzatalak, visszavezethető egyenletek',
 intro:'Gyakorold a másodfokú és a másodfokúra visszavezethető egyenletek megoldását! A megoldást pontos alakban (egész, tört vagy gyökös kifejezés) írd be; minden feladathoz levezetés és grafikon is tartozik.',
 legacy:[{key:'gyokkereso-v1',xp:o=>o.xp}],
 ranks:['Újonc','Gyökkereső','Rendező','Képletmester','Diszkrimináns-detektív','Másodfokú nagymester'],
 groups:[{name:'Alapok',topics:['t1','t2']},{name:'Megoldóképlet és szorzatalak',topics:['t3','t4','t5']},{name:'Visszavezethető egyenletek',topics:['t6','t7','t8']},{name:'Dolgozat előtt',topics:['t9']}],
 topics:TOPICS.map(([id,icon,name,eg],i)=>({id,icon,name,example:eg?M(eg):'',theory:TH[i],mix:id=='t9',gen:id=='t9'?undefined:l=>make(i,l)})),
 badges:[
  {id:'fake',icon:'🕵️',name:'Hamisgyök-leleplező',desc:'Oldj meg elsőre 5 olyan egyenletet, amelyben hamis gyök van.',val:S=>S.tag('fake'),goal:5},
  {id:'none',icon:'🕳️',name:'Üres halmaz',desc:'Ismerd fel elsőre 5-ször, hogy nincs megoldás.',val:S=>S.tag('none'),goal:5},
  {id:'t12',icon:'🧩',name:'Hiánypótló',desc:'Szerezd meg mindkét hiányos egyenletes téma összes csillagát.',val:S=>S.stars('t1')+S.stars('t2'),goal:6},
  {id:'t34',icon:'🧮',name:'Képletvirtuóz',desc:'Szerezd meg mindkét megoldóképletes téma összes csillagát.',val:S=>S.stars('t3')+S.stars('t4'),goal:6},
  {id:'t678',icon:'🎭',name:'Átváltoztató',desc:'Szerezd meg a visszavezethető egyenletek mindhárom témájának összes csillagát.',val:S=>S.stars('t6')+S.stars('t7')+S.stars('t8'),goal:9}]
});
})();
