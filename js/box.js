/* ---------- 📦 내 몬스터 보관함 + 🍬 캔디(키우기 아이템) ---------- */
function noteBest(p){S.best=S.best||{};const s=talentStars(p);if(s>(S.best[p.line]||0))S.best[p.line]=s}
let FILT='';
function filterBar(){return `<div class="chips" id="fb"><button class="chip ${FILT?'':'on'}" data-f="">All</button>`+Object.keys(ELEMENTS).map(k=>`<button class="chip ${FILT===k?'on':''}" data-f="${k}" style="--ec:${ELEMENTS[k].color}" aria-label="${ELEMENTS[k].name}">${elBadge(k,28)}</button>`).join('')+'</div>'}
function bindFilter(fn){document.querySelectorAll('#fb .chip').forEach(b=>b.onclick=()=>{FILT=b.dataset.f;fn()})}
function box(){
  const m=main();S.pets.forEach(noteBest);
  if(!S.pets.length){m.innerHTML='<div class="card center"><p>No monsters yet!</p><button class="btn" data-go="eggs">💎 Go to Gems</button></div>';return}
  m.innerHTML=`<div class="row" style="margin:2px 2px 4px"><b class="h2" style="margin:0">My Monsters (${S.pets.length})</b><span class="sp"></span><small>🍬 Candy ×${S.candy||0}</small></div>${filterBar()}<div class="grid" id="bx"></div>`;bindFilter(box);
  S.pets.map((p,i)=>({p,i})).filter(({p})=>!FILT||lineOf(p.line).el===FILT).sort((a,b)=>(b.i===S.active)-(a.i===S.active)||talentStars(b.p)-talentStars(a.p)||b.p.lv-a.p.lv).forEach(({p,i})=>{
    const L=lineOf(p.line),r=rarOf(p.rarity),t=h(`<button class="tile mcard ${i===S.active?'part':''}" style="--ec:${ELEMENTS[L.el].color}">${elBadge(L.el,24)}<span class="rar" style="background:${r.color};font-size:9px">${r.name}</span><div class="mslot"></div><b style="font-size:12px">${L.names[p.stage-1]}</b><div class="meta"><span>Lv.${p.lv}</span><span class="stg">${[1,2,3,4].map(n=>`<i class="${n<=p.stage?'on':''}"></i>`).join('')}</span></div><div class="stars" style="font-size:12px;color:#ffb300;letter-spacing:1px">${starStr(talentStars(p))}</div>${i===S.active?'<div class="meta" style="color:#2f7a1e">★ Partner</div>':''}</button>`);
    $('.mslot',t).appendChild(monsterEl(p.line,p.stage,66));t.onclick=()=>petDetail(i);$('#bx').appendChild(t)});
}
function petDetail(i){
  const p=S.pets[i];if(!p)return;const L=lineOf(p.line),el=ELEMENTS[L.el],r=rarOf(p.rarity),isA=i===S.active,candy=S.candy||0;
  const s=modal(`<div id="pdm"></div><div class="tagrow">${nameTag({name:L.names[p.stage-1],el:L.el,lv:p.lv,stage:p.stage,rarity:p.rarity,size:'l'})}</div>
   <div class="bar" style="margin:6px 0"><i style="width:${p.xp/need(p.lv)*100}%"></i></div><small>XP ${p.xp} / ${need(p.lv)}</small>${statsHTML(p)}
   <div class="grid g2" style="margin-top:10px"><button class="btn ${isA?'g':''}" id="pa" ${isA?'disabled':''}>${isA?'🤝 Partner':'🤝 Make partner'}</button>
   <button class="btn b2" id="pc" ${candy>0?'':'disabled'}>🍬 Candy ×${candy}<small style="display:block;font-size:10px">+40 XP</small></button></div>
   <div class="row" style="justify-content:center;gap:8px"><button class="btn g" id="pr" style="width:auto">👋 Release</button><button class="btn g" id="px" style="width:auto">Close</button></div>`);
  $('#pdm',s).appendChild(monsterEl(p.line,p.stage,130));
  $('#px',s).onclick=closeLayer;
  $('#pa',s).onclick=()=>{S.active=i;save();beep('ok');closeLayer();toast('🤝 Partner changed!');box()};
  $('#pc',s).onclick=async()=>{if((S.candy||0)<1)return;S.candy--;save();beep('evo');const r2=gainXP(p,40);closeLayer();if(r2.evolved)await showEvolve(p,r2.from);toast('🍬 +40 XP!');box();};
  let sure=false;$('#pr',s).onclick=()=>{
    if(S.pets.length<=1){toast('Keep at least one monster! 💛');return}
    const gain=1+talentStars(p);
    if(!sure){sure=true;$('#pr',s).textContent=`Tap again: release → +${gain} 🍬`;return}
    const act=S.pets[S.active];S.pets.splice(i,1);S.candy=(S.candy||0)+gain;S.active=Math.max(0,S.pets.indexOf(act));save();beep('ok');closeLayer();toast(`👋 Bye! +${gain} 🍬`);box()};
}
function dexDetail(L){
  const got=S.dex[L.id]||0,el=ELEMENTS[L.el],own=S.pets.filter(p=>p.line===L.id).length,best=(S.best||{})[L.id]||0;
  const s=modal(`<div class="tagrow">${nameTag({name:got?L.names[got-1]:'???',el:L.el,stage:got||0,size:'l'})}</div><div class="row" id="fr" style="justify-content:center;gap:4px"></div>
   <p>${L.names.map((n,i)=>i<got?n:'???').join(' → ')}</p><div>Best talent: <span class="stars">${best?starStr(best):'—'}</span> · Owned: <b>${own}</b></div><div id="cb"></div>`);
  for(let st=1;st<=4;st++)$('#fr',s).appendChild(monsterEl(L.id,st,64,{sil:st>got}));
  Speech.speak(L.names[got-1]);const b=h('<button class="btn">OK</button>');b.onclick=closeLayer;$('#cb',s).appendChild(b);
}
