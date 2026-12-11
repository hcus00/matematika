/* ==========================================================================
   K.Expr – egyváltozós (x) algebrai kifejezések: beolvasás, kiértékelés,
   polinommá alakítás és szép (HTML) megjelenítés.
   Bemenet pl.: "2x^2-3x+1", "(x+1)/(x-2)", "sqrt(5)", "√(x+3)", "3·x", "x²"
   Használja: Másodfokú egyenletek, Algebrai kifejezések (algebrai törtek).
   ========================================================================== */
(function () {
'use strict';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a};
/* ---------- kifejezés-értelmező ---------- */
function lex(s){
 s=String(s).replace(/−|–/g,'-').replace(/·|×|∙/g,'*').replace(/:/g,'/').replace(/²/g,'^2').replace(/³/g,'^3')
  .replace(/⁴/g,'^4').replace(/gyök|gyok|sqrt/gi,'√').replace(/X/g,'x');
 const t=[];let i=0;
 while(i<s.length){const c=s[i];
  if(/\s/.test(c)){i++;continue}
  if(/\d/.test(c)){const m=/^\d+([.,]\d+)?/.exec(s.slice(i));t.push({n:parseFloat(m[0].replace(',','.'))});i+=m[0].length;continue}
  if('x+-*/^()√'.includes(c)){t.push(c);i++;continue}
  throw new Error('Ismeretlen jel: „'+c+'”')}
 return t}
function parse(s){
 const t=lex(s);let p=0;
 const peek=()=>t[p];
 const starts=k=>k!==undefined&&(typeof k=='object'||k=='x'||k=='('||k=='√');
 function expr(){let a=term();while(peek()=='+'||peek()=='-'){const op=t[p++];a={t:'add',op,a,b:term()}}return a}
 function term(){let a=unary();for(;;){
   if(peek()=='*'){p++;a={t:'mul',a,b:unary(),dot:true}}
   else if(peek()=='/'){p++;a={t:'div',a,b:unary()}}
   else if(starts(peek()))a={t:'mul',a,b:power()};
   else return a}}
 function unary(){if(peek()=='-'){p++;return {t:'neg',a:unary()}}if(peek()=='+'){p++;return unary()}return power()}
 function power(){let a=prim();if(peek()=='^'){p++;a={t:'pow',a,b:unary()}}return a}
 function prim(){const k=t[p++];
  if(k===undefined)throw new Error('A kifejezés befejezetlen.');
  if(typeof k=='object')return {t:'num',v:k.n};
  if(k=='x')return {t:'x'};
  if(k=='√')return {t:'sqrt',a:prim()};
  if(k=='('){const e=expr();if(t[p++]!=')')throw new Error('Hiányzik egy bezáró zárójel.');return {t:'par',a:e}}
  throw new Error('Itt nem várt jel áll: „'+k+'”')}
 const e=expr();if(p<t.length)throw new Error('Ellenőrizd a zárójeleket és a műveleti jeleket.');return e}
function comp(n){
 switch(n.t){
  case 'num':return ()=>n.v;
  case 'x':return x=>x;
  case 'par':return comp(n.a);
  case 'neg':{const a=comp(n.a);return x=>-a(x)}
  case 'sqrt':{const a=comp(n.a);return x=>{let v=a(x);if(v<0&&v>-1e-9)v=0;return Math.sqrt(v)}}
 }
 const a=comp(n.a),b=comp(n.b);
 if(n.t=='add')return n.op=='+'?x=>a(x)+b(x):x=>a(x)-b(x);
 if(n.t=='mul')return x=>a(x)*b(x);
 if(n.t=='div')return x=>a(x)/b(x);
 return x=>Math.pow(a(x),b(x))}
/* polinom-együtthatók növekvő fokszám szerint, vagy null */
function poly(n){
 const trim=c=>{while(c.length>1&&Math.abs(c[c.length-1])<1e-10)c.pop();return c};
 const add=(a,b,s)=>trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0)+s*(b[i]||0)));
 const mul=(a,b)=>{const r=Array(a.length+b.length-1).fill(0);a.forEach((u,i)=>b.forEach((v,j)=>r[i+j]+=u*v));return trim(r)};
 switch(n.t){
  case 'num':return [n.v];
  case 'x':return [0,1];
  case 'par':return poly(n.a);
  case 'neg':{const a=poly(n.a);return a&&a.map(v=>-v)}
  case 'sqrt':{const a=poly(n.a);return a&&a.length==1&&a[0]>=0?[Math.sqrt(a[0])]:null}
 }
 const a=poly(n.a),b=poly(n.b);if(!a||!b)return null;
 if(n.t=='add')return add(a,b,n.op=='+'?1:-1);
 if(n.t=='mul')return mul(a,b);
 if(n.t=='div')return b.length==1&&b[0]?a.map(v=>v/b[0]):null;
 if(b.length!=1||!Number.isInteger(b[0])||b[0]<0||b[0]>8)return null;
 let r=[1];for(let i=0;i<b[0];i++)r=mul(r,a);return r}

/* ---------- szép megjelenítés ---------- */
const strip=n=>n.t=='par'?n.a:n;
const frac=(u,d)=>'<span class="fr"><span>'+u+'</span><span>'+d+'</span></span>';
const lead=n=>n.t=='num'?true:n.t=='neg'?true:(n.t=='mul'||n.t=='pow'||n.t=='add')?lead(n.a):false;
function R(n){
 switch(n.t){
  case 'num':return String(n.v).replace('.',',').replace('-','−');
  case 'x':return '<i>x</i>';
  case 'par':return '('+R(n.a)+')';
  case 'neg':return '−'+R(n.a);
  case 'sqrt':return K.sqrt(R(strip(n.a)));
  case 'add':return R(n.a)+' '+(n.op=='+'?'+':'−')+' '+R(n.b);
  case 'mul':return R(n.a)+(lead(n.b)?' · ':'')+R(n.b);
  case 'pow':return R(n.a)+'<sup>'+R(strip(n.b))+'</sup>';
  case 'div':{let u=strip(n.a),sg='';if(u.t=='neg'){sg='−';u=u.a}return sg+frac(R(u),R(strip(n.b)))}
 }}
const M=s=>'<span class="m">'+String(s).split('=').map(q=>R(parse(q))).join(' = ')+'</span>';
/* ---------- szövegek összerakása ---------- */
/* terms([[2,'x^2'],[-3,'x'],[1,'']]) -> "2x^2-3x+1" */
function terms(list){
 let s='';
 for(const [c,v] of list){if(!c)continue;
  const a=Math.abs(c);s+=(c<0?'-':s?'+':'')+((a==1&&v)?'':a)+v}
 return s||'0'}
const P=(a,b,c)=>terms([[a,'x^2'],[b,'x'],[c,'']]);
const lin=(a,b,v='x')=>terms([[a,v],[b,'']]);
const br=(a,b,v='x')=>b?'('+lin(a,b,v)+')':(a==1?v:'('+lin(a,0,v)+')');
const num=v=>String(v).replace('-','−');
const pn=v=>v<0?'('+num(v)+')':String(v);
function rat(n,d){const g=gcd(n,d)||1;n/=g;d/=g;if(d<0){n=-n;d=-d}return d==1?String(n):n+'/'+d}
const val=s=>comp(parse(s))(0);

/* ---------- algebrai tört: számláló/nevező szétválasztása, egyenértékűség ---------- */
/* a fa legfelső szintjén álló törtet bontja számlálóra és nevezőre (polinom-együtthatókkal) */
function fracParts(tree){
 let n=strip(tree),sg=1;
 while(n.t=='neg'){sg=-sg;n=strip(n.a)}
 if(n.t=='div'){const a=poly(n.a),b=poly(n.b);if(!a||!b)return null;return{num:a.map(v=>v*sg),den:b}}
 const p=poly(n);return p?{num:p.map(v=>v*sg),den:[1]}:null}
/* két kifejezés ugyanaz-e: értékük egyezik-e néhány véletlen helyen (ahol mindkettő értelmezett) */
function equivalent(t1,t2){
 const f=comp(t1),g=comp(t2);let n=0;
 for(let i=0;i<60&&n<7;i++){const x=Math.round((Math.random()*14-7)*1000)/1000+0.0137;const u=f(x),v=g(x);
  if(!isFinite(u)||!isFinite(v)||Math.abs(u)>1e8)continue;n++;if(Math.abs(u-v)>1e-7*Math.max(1,Math.abs(u)))return false}
 return n>=4}
const deg=p=>p.length-1;

K.Expr={lex,parse,comp,poly,strip,frac,R,M,terms,P,lin,br,num,pn,rat,val,fracParts,equivalent,deg};
})();
