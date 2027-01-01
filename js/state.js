/* 저장 데이터 */
const KEY='eng-monster-v1';
const todayStr=()=>new Date().toISOString().slice(0,10);
const rnd=n=>Math.floor(Math.random()*n);
function pickWeighted(list){let t=list.reduce((a,b)=>a+b.w,0),r=Math.random()*t;for(const x of list){r-=x.w;if(r<=0)return x}return list[0]}
function newEgg(rar){const els=Object.keys(ELEMENTS);return {id:Date.now().toString(36)+rnd(999),el:els[rnd(els.length)],rarity:(rar||pickWeighted(RARITY)).id}}
function fresh(){return {v:1,coins:30,eggs:[newEgg(RARITY[0])],pets:[],active:-1,balls:{red:3,blue:0,gold:0},stars:{},dex:{},stats:{},lastFree:'',
  settings:{ko:true,speech:true,sound:true}}}
function loadState(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1){const f=fresh();return Object.assign(f,s,{settings:Object.assign(f.settings,s.settings),balls:Object.assign(f.balls,s.balls)})}}catch(e){}return fresh()}
/* ---------- 개체 재능(타고난 능력치) ---------- */
const STAT_KEYS=['hp','atk','def','spd'];
const STAT_INFO={hp:{n:'HP',e:'❤️',c:'#ff6b81',ko:'체력'},atk:{n:'ATK',e:'⚔️',c:'#ff9f43',ko:'공격'},def:{n:'DEF',e:'🛡️',c:'#54a0ff',ko:'방어'},spd:{n:'SPD',e:'💨',c:'#1dd1a1',ko:'속도'}};
const RAR_BONUS={common:0,rare:1,epic:2,legendary:3};
function rollTalent(rarity){const b=RAR_BONUS[rarity]||0,t={};STAT_KEYS.forEach(k=>t[k]=Math.min(10,1+rnd(10)+b));return t}   // 1~10 (등급 보너스)
function ensureTal(p){if(!p.tal)p.tal=rollTalent(p.rarity);return p}
const STAT_BASE={hp:20,atk:6,def:6,spd:6},STAT_GROW={hp:3.2,atk:1.4,def:1.2,spd:1.0},STAT_STAGE={hp:8,atk:3,def:3,spd:2};
/* 훈련: 공부/배틀로 쌓인 점수 → 능력치 보너스 (재능이 높을수록 효율이 좋아요) */
function addTrain(p,k,n){if(!k)return;p.train=p.train||{hp:0,atk:0,def:0,spd:0};p.train[k]=(p.train[k]||0)+n}
function trainBonus(p,k){const t=(p.train&&p.train[k])||0;ensureTal(p);return Math.min(40,Math.floor(t*(.6+p.tal[k]*.08)/4))}
function statOf(p,k){ensureTal(p);return Math.round(STAT_BASE[k]+p.tal[k]*2+(p.lv-1)*STAT_GROW[k]+(p.stage-1)*STAT_STAGE[k])+trainBonus(p,k)}
function talentStars(p){ensureTal(p);const avg=STAT_KEYS.reduce((a,k)=>a+p.tal[k],0)/4;return Math.max(1,Math.min(5,Math.round(avg/2)))}
function starStr(n){return '★'.repeat(n)+'☆'.repeat(5-n)}
function statsHTML(p,compact){ensureTal(p);const best=STAT_KEYS.reduce((a,k)=>p.tal[k]>p.tal[a]?k:a,'hp');
  return `<div class="stats"><div class="row" style="justify-content:center;gap:6px"><b>Talent</b><span class="stars">${starStr(talentStars(p))}</span></div>`+
   STAT_KEYS.map(k=>{const i=STAT_INFO[k];return `<div class="st"><span>${i.e} ${i.n}</span><b>${statOf(p,k)}${trainBonus(p,k)?`<em class="tr">+${trainBonus(p,k)}</em>`:''}</b><div class="tb"><i style="width:${p.tal[k]*10}%;background:${i.c}"></i></div><small>${p.tal[k]}/10</small></div>`}).join('')+
   (compact?'':`<small class="best">✨ Best talent: ${STAT_INFO[best].e} ${STAT_INFO[best].n} ${p.tal[best]}/10</small>`)+`</div>`}
let S=loadState();S.pets.forEach(ensureTal);
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const lineOf=id=>LINES.find(l=>l.id===id);
const rarOf=id=>RARITY.find(r=>r.id===id);
const activePet=()=>S.pets[S.active]||null;
const need=lv=>25+10*lv;
const stageOf=lv=>STAGE_LV.filter(x=>lv>=x).length;
function gainXP(pet,base){
  const n=Math.max(1,Math.round(base*rarOf(pet.rarity).mult)),before=pet.stage;pet.xp+=n;
  while(pet.lv<40&&pet.xp>=need(pet.lv)){pet.xp-=need(pet.lv);pet.lv++}
  pet.stage=stageOf(pet.lv);S.dex[pet.line]=Math.max(S.dex[pet.line]||0,pet.stage);save();
  return {n,evolved:pet.stage>before,from:before};
}
function noteStat(item,ok){const k=item.w||item.s;const s=S.stats[k]||(S.stats[k]={ok:0,miss:0});ok?s.ok++:s.miss++}
