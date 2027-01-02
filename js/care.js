/* ---------- 🐾 몬스터 돌보기 (다마고치형) ----------
   상태: food(포만감) joy(행복) clean(청결) energy(에너지) bond(친밀도) — 모두 0~100
   원칙: 오래 안 와도 죽거나 진화가 취소되지 않아요 (바닥값 25 아래로는 내려가지 않아요). */
const FOODS=[{id:'apple',e:'🍎',w:'Apple',ko:'사과',food:24,joy:3},{id:'banana',e:'🍌',w:'Banana',ko:'바나나',food:22,joy:4},{id:'carrot',e:'🥕',w:'Carrot',ko:'당근',food:20,joy:2},{id:'chicken',e:'🍗',w:'Chicken',ko:'치킨',food:30,joy:5},{id:'fish',e:'🐟',w:'Fish',ko:'생선',food:26,joy:4},{id:'milk',e:'🥛',w:'Milk',ko:'우유',food:16,joy:6},{id:'water',e:'💧',w:'Water',ko:'물',food:10,joy:2}];
const SNACKS=[{id:'cookie',e:'🍪',w:'Cookie',ko:'쿠키',joy:18,food:6,cost:2},{id:'icecream',e:'🍦',w:'Ice cream',ko:'아이스크림',joy:22,food:4,cost:8},{id:'jelly',e:'🍮',w:'Jelly',ko:'젤리',joy:20,food:5,cost:8},{id:'candy',e:'🍬',w:'Candy',ko:'별사탕',joy:24,food:3,cost:10},{id:'cake',e:'🍰',w:'Cake',ko:'케이크',joy:28,food:8,cost:12}];
const TOYS=[{id:'ball',e:'⚽',w:'Ball',ko:'공',cost:0},{id:'bear',e:'🧸',w:'Teddy',ko:'곰인형',cost:0},{id:'car',e:'🚗',w:'Car',ko:'자동차',cost:20}];
const HOUSE=[{id:'bed',e:'🛏️',w:'Bed',ko:'침대',cost:0,slot:'r'},{id:'bowl',e:'🥣',w:'Bowl',ko:'밥그릇',cost:0,slot:'l'},{id:'wbowl',e:'🚰',w:'Water bowl',ko:'물그릇',cost:10,slot:'l2'},
 {id:'toybox',e:'🧰',w:'Toy box',ko:'장난감 상자',cost:15,slot:'r2'},{id:'tub',e:'🛁',w:'Tub',ko:'목욕통',cost:20,slot:'r3'},{id:'toilet',e:'🚽',w:'Toilet',ko:'화장실',cost:20,slot:'l3'},
 {id:'plant',e:'🪴',w:'Plant',ko:'화분',cost:12,slot:'w1'},{id:'lamp',e:'🪔',w:'Lamp',ko:'램프',cost:14,slot:'w2'},{id:'frame',e:'🖼️',w:'Picture',ko:'그림 액자',cost:16,slot:'w3'},{id:'rug',e:'🟫',w:'Rug',ko:'러그',cost:18,slot:'f'}];
const PERS={active:{n:'Active',ko:'활동적',e:'⚡',say:'Yay'},sleepy:{n:'Sleepy',ko:'잠꾸러기',e:'😴',say:'Sleepy'},prank:{n:'Prankster',ko:'장난꾸러기',e:'😜',say:'Funny'},shy:{n:'Shy',ko:'수줍음',e:'😳',say:'Shy'}};
const PKEYS=['active','sleepy','prank','shy'];
const XPT={feed:[5,5],snack:[2,4],poop:[3,8],bath:[3,2],pet:[1,6],play:[4,5],sleep:[2,2]};   // [XP, 하루 최대 횟수]
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const hashStr=s=>{let x=7;for(let i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))>>>0;return x};
function homeS(){const d=todayStr();if(!S.home)S.home={stock:{cookie:3,cake:0},day:d,items:['bed','bowl'],toys:['ball','bear']};
  if(S.home.day!==d){S.home.day=d;S.home.stock.cookie=Math.min(5,S.home.stock.cookie+2)}return S.home}
function persOf(p){return PKEYS[hashStr(p.id||'x')%4]}
function favFood(p){return FOODS[(hashStr(p.id||'x')>>3)%FOODS.length]}
function favToy(p){return TOYS.slice(0,2)[(hashStr(p.id||'x')>>5)%2]}
function careOf(p){
  const now=Date.now();let c=p.care;
  if(!c)c=p.care={food:75,joy:75,clean:80,energy:85,bond:0,poop:0,sleep:false,t:now,pf:0,xd:'',xc:{}};
  const hrs=clamp((now-c.t)/3600000,0,12);
  if(hrs>0.001){const P=persOf(p),down=(v,r)=>v>25?Math.max(25,v-r*hrs):v;
    c.food=down(c.food,6);c.joy=down(c.joy,P==='active'?6:4);c.clean=down(c.clean,3+c.poop*2);
    if(c.sleep)c.energy=Math.min(100,c.energy+25*hrs);else c.energy=down(c.energy,P==='sleepy'?5:3);
    if(!c.sleep){c.pf=(c.pf||0)+hrs;while(c.pf>=1.6&&c.poop<3){c.pf-=1.6;c.poop++}if(c.poop>=3)c.pf=0}
    c.t=now}
  if(c.xd!==todayStr()){c.xd=todayStr();c.xc={}}
  return c}
function careTouch(p){careOf(p).t=Date.now();save()}
function bondUp(p,n){const c=careOf(p),b=c.bond;c.bond=clamp(c.bond+n,0,100);[25,50,75,100].forEach(m=>{if(b<m&&c.bond>=m){toast('💗 Best friends level '+[25,50,75,100].indexOf(m)+1+'!');beep('win')}})}
/* 돌보기 경험치: 같은 행동은 하루 횟수 제한 → 다양한 활동을 할수록 잘 커요 */
async function careXp(p,key,gate){
  const c=careOf(p),[n,cap]=XPT[key];if(gate===false)return 0;
  if((c.xc[key]||0)>=cap)return 0;c.xc[key]=(c.xc[key]||0)+1;
  const r=gainXP(p,n);save();xpPop('+'+r.n+' XP');
  if(r.evolved){await sleep(500);await showEvolve(p,r.from)}
  return r.n}
function xpPop(t){
  const pm=document.querySelector('#pm');if(!pm)return;const q=pm.getBoundingClientRect(),d=document.createElement('div');
  d.className='xpf';d.textContent=t;d.style.left=(q.left+q.width/2)+'px';d.style.top=(q.top+q.height*.15)+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1200);
  const bar=document.querySelector('.xbar');if(bar){bar.classList.add('up');setTimeout(()=>bar.classList.remove('up'),700)}}
