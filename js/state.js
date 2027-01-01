/* 저장 데이터 */
const KEY='eng-monster-v1';
const todayStr=()=>new Date().toISOString().slice(0,10);
const rnd=n=>Math.floor(Math.random()*n);
function pickWeighted(list){let t=list.reduce((a,b)=>a+b.w,0),r=Math.random()*t;for(const x of list){r-=x.w;if(r<=0)return x}return list[0]}
function newEgg(rar){const els=Object.keys(ELEMENTS);return {id:Date.now().toString(36)+rnd(999),el:els[rnd(els.length)],rarity:(rar||pickWeighted(RARITY)).id}}
function fresh(){return {v:1,coins:30,eggs:[newEgg(RARITY[0])],pets:[],active:-1,balls:{red:5,blue:0,gold:0},stars:{},dex:{},stats:{},lastFree:'',
  settings:{ko:true,speech:true,sound:true}}}
function loadState(){try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&s.v===1){const f=fresh();return Object.assign(f,s,{settings:Object.assign(f.settings,s.settings),balls:Object.assign(f.balls,s.balls)})}}catch(e){}return fresh()}
let S=loadState();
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
