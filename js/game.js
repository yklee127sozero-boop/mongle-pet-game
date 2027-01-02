/* 화면 구성과 게임 로직 */
let COINIMG=false;
let screen='title',busy=false,encBack='hunt';
const main=()=>$('#main');
function go(name,arg){if(busy)return;screen=name;render(arg)}
function render(arg){
  $('#coins').innerHTML=(COINIMG?'<img class="coinimg" src="assets/ui/coin.png" alt="">':'🪙')+'<span>'+S.coins+'</span>';
  const navOf={eggs:'box',dex:'box',hunt:'world',maze:'study',memory:'study',together:'home',settings:''}[screen]||screen;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===navOf));
  $('#back').classList.toggle('hide',!(arg||['maze','memory','hunt','world','together','battle'].includes(screen)));
  $('#back').onclick=()=>{if(screen==='battle'&&window.BATT){BATT.ask();return}go(screen==='study'&&arg?'study':'home')};
  $('#app').classList.toggle('intro',screen==='title');document.body.classList.toggle('ttl-on',screen==='title');
  $('#app').classList.toggle('focus',['world','battle','maze','memory','together','home'].includes(screen));
  $('#app').classList.toggle('fullmain',['world','battle','home'].includes(screen));
  main().scrollTop=0;main().className=screen;({title:titleScreen,starter,memory,home,eggs,study,battle,dex,settings,maze,hunt,world,together,box})[screen](arg);
  if(['box','eggs','dex'].includes(screen))addTabs();
  main().querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
  $('#title').textContent={title:'Engmon',starter:'Your first gem',home:'',eggs:'Gems',study:'Study',battle:'Battle',dex:'Monster Dex',settings:'Parent zone',maze:'Maze Escape',memory:'Memory Match',hunt:'Shop',world:'Explore',together:'Together',box:'My Monsters'}[screen];
}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#gear').onclick=()=>go('settings');
function addTabs(){const m=main(),cur=screen,t=h(`<div class="tabs"><button data-go="box">${ic('monsters',24)}Monsters</button><button data-go="eggs">${ic('gems',24)}Gems</button><button data-go="dex">${ic('dex',24)}Dex</button></div>`);t.querySelectorAll('button').forEach(b=>{b.classList.toggle('on',b.dataset.go===cur)});m.insertBefore(t,m.firstChild)}

/* ---------- 공통: XP 지급 + 진화 연출 ---------- */
async function reward(pet,base,mode){
  const r=gainXP(pet,base*(mode==='speak'?1:.5));if(r.evolved)await showEvolve(pet,r.from);return r}
function showEvolve(pet,from){return new Promise(async res=>{
  const L=lineOf(pet.line),el=ELEMENTS[L.el];beep('evo');let skipR=null;const wait=ms=>Promise.race([sleep(ms),new Promise(r=>skipR=r)]);
  const s=modal(`<div class="cine" style="--ec:${el.color}"><div class="rays"></div><div class="h2">✨ Evolution! ✨</div><div id="ev"></div><div class="word long" id="en"></div><div class="ko" id="ek"></div><div id="eb"></div></div>`);
  const ev=$('#ev',s),old=monsterEl(pet.line,from,150);old.classList.add('glow','shake');ev.appendChild(old);
  const sk=h('<button class="btn g" style="width:auto;padding:4px 18px;min-height:38px;font-size:13px;margin:4px auto">Skip ▶</button>');sk.onclick=()=>skipR&&skipR();$('#eb',s).appendChild(sk);
  await wait(1300);
  $('#app').classList.add('shake');setTimeout(()=>$('#app').classList.remove('shake'),450);try{FX.confetti&&FX.confetti()}catch(e){}
  ev.innerHTML='';const m=monsterEl(pet.line,pet.stage,170);m.classList.add('flash','glow','pop');ev.appendChild(m);beep('win');
  $('#en',s).textContent=L.names[pet.stage-1];$('#ek',s).textContent=STAGE_NAMES[pet.stage-1]+' form!';Speech.speak(L.names[pet.stage-1]);
  const eb=$('#eb',s);eb.innerHTML='';const b=h('<button class="btn">OK!</button>');b.onclick=()=>{closeLayer();res()};eb.appendChild(b)})}

/* ---------- GEMS (구 알) ---------- */
function eggs(){
  const m=main(),canFree=S.lastFree!==todayStr();
  m.innerHTML=`<div class="card"><div class="h2">Get a gem</div>
   <button class="btn b2" id="free" ${canFree?'':'disabled'}>🎁 Free daily gem ${canFree?'':'(come back tomorrow)'}</button>
   <button class="btn g" id="buy" ${S.coins>=60?'':'disabled'}>🪙 60 — Random gem</button></div>
   <div class="h2">My gems (${S.eggs.length})</div><div class="grid g2" id="eg"></div>
   ${S.eggs.length?'<p class="center"><small>Tap a gem, then read 5 words to awaken it!</small></p>':''}`;
  $('#free').onclick=()=>{S.lastFree=todayStr();S.eggs.push(newEgg());save();beep('win');toast('New gem! 💎');render()};
  $('#buy').onclick=()=>{if(S.coins<60)return;S.coins-=60;S.eggs.push(newEgg());save();beep('win');toast('New gem! 💎');render()};
  S.eggs.forEach((e,i)=>{const r=rarOf(e.rarity),t=h(`<button class="tile"><span class="rar" style="background:${r.color}">${r.name}</span><div style="margin:6px 0" class="eslot"></div>${ELEMENTS[e.el].name}<small>Tap to awaken</small></button>`);
    $('.eslot',t).appendChild(eggEl(e.el,e.rarity,70));t.onclick=()=>hatch(i);$('#eg').appendChild(t)});
}
async function hatch(i){
  if(busy)return;busy=true;const egg=S.eggs[i],items=shuffle(ALL_WORDS.filter(x=>x.w)).slice(0,5);let done=0;
  const m=main();
  const paint=()=>{m.innerHTML=`<div class="card center"><div class="h2">Awakening…</div><div id="he"></div><div class="h2 stars">${'🥚'.repeat(0)}${'●'.repeat(done)}${'○'.repeat(5-done)}</div><p>Read each word to wake the gem!</p></div>`;$('#he').appendChild(eggEl(egg.el,egg.rarity,130,true))};
  paint();await sleep(500);
  for(const it of items){await runChallenge(it);done++;paint();await sleep(350)}
  m.innerHTML=`<div class="card center"><div class="gemstage" style="--ec:${ELEMENTS[egg.el].color}"><div class="h2">💎 …!</div><div id="he" class="cine"><div class="rays"></div></div></div></div>`;
  {const g2=eggEl(egg.el,egg.rarity,150);g2.classList.add('shake','glow');$('#he').appendChild(g2)}beep('gem');try{FX.confetti&&FX.confetti()}catch(e){}await sleep(1100);
  const lines=LINES.filter(l=>l.el===egg.el),L=lines[rnd(lines.length)],isNew=!S.dex[L.id];
  S.eggs.splice(i,1);const pet={id:Date.now().toString(36),line:L.id,stage:1,lv:1,xp:0,rarity:egg.rarity,tal:rollTalent(egg.rarity)};S.pets.push(pet);noteBest(pet);if(S.active<0)S.active=S.pets.length-1;
  S.dex[L.id]=Math.max(S.dex[L.id]||0,1);save();beep('evo');
  const s=modal(`<div class="cine" style="--ec:${rarOf(egg.rarity).color}"><div class="rays"></div><div class="h2">💎 It awakened!</div>${isNew?'<span class="newbadge">NEW! Added to Dex</span>':''}<div id="hm"></div><div class="tagrow">`+nameTag({name:L.names[0],el:L.el,lv:1,stage:1,rarity:egg.rarity,size:'l'})+'</div>'+statsHTML(pet,true)+'<div id="hb"></div></div>');
  {const mm=monsterEl(L.id,1,160);mm.classList.add('glow','pop');$('#hm',s).appendChild(mm)}Speech.speak(L.names[0]);
  const b=h('<button class="btn">Yay!</button>');b.onclick=()=>{closeLayer();busy=false;go('home')};$('#hb',s).appendChild(b);
}

/* ---------- 🎬 타이틀(메인) 화면 ---------- */
function titleScreen(){
  const m=main(),have=S.pets.length>0,H=innerHeight;
  const gems=['fire','water','electric','wind','nature','earth','sun','moon'];
  m.innerHTML=`<div class="ttl"><div class="ttl-gems">${gems.map((e,i)=>`<img src="${A(`assets/gems/gem_${e}.png`)}" style="--i:${i};top:${14+(i%3)*9}%" alt="" onerror="this.remove()">`).join('')}</div>
   <div class="ttl-logo"><img src="${A('assets/title/logo.png')}" alt="Engmon" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'ttl-logotxt',innerHTML:'Eng<span>mon</span><small>English Monsters</small>'}))"></div>
   <div class="ttl-cast" id="tc"></div>
   <div class="ttl-lang"><button data-l="en" class="${isES()?'':'on'}">🇺🇸 English</button><button data-l="es" class="${isES()?'on':''}">🇲🇽 Español</button></div>
   <button class="ttl-play" id="tp">▶ ${have?'Continue':'Start'}</button><div class="ttl-tap">Tap to start</div></div>`;
  m.querySelectorAll('.ttl-lang button').forEach(b=>b.onclick=e=>{e.stopPropagation();const l=b.dataset.l;if((S.lang||'en')===l)return;S.lang=l;save();location.reload()});
  const cast=$('#tc'),px=Math.max(70,Math.min(130,Math.round(H*.27)));
  const base=have?S.pets.slice().sort((a,b)=>b.lv-a.lv).slice(0,3):[{line:'fire1',stage:1},{line:'water1',stage:1},{line:'nature1',stage:1}];
  const hero=new Image();hero.className='ttl-hero';hero.style.height=Math.round(px*1.15)+'px';hero.src='assets/world/hero_boy_down_2.png';hero.onerror=()=>hero.remove();
  const slots=[base[1],base[0],null,base[2]];
  slots.forEach(q=>{if(!q&&!slots.includes(undefined)){cast.appendChild(hero);return}if(q)cast.appendChild(monsterEl(q.line,q.stage,px))});
  $('#tp').onclick=()=>{beep('evo');window.__bgmGo=1;bgmStart();go(have?'home':'starter')};
}

/* ---------- 💎 처음 시작: 젬을 골라서 나만의 잉몬 만들기 ---------- */
const GEM_WORD={fire:'Brave',water:'Calm',electric:'Quick',wind:'Free',nature:'Kind',earth:'Strong',sun:'Bright',moon:'Dreamy'};
function starter(){
  const m=main();let pick=null;
  m.innerHTML=`<div class="card center" style="margin-bottom:6px"><div class="h2">💎 Pick your first gem!</div><small>Your very own Engmon will wake up inside.</small></div>
   <div class="grid" id="sg" style="grid-template-columns:repeat(4,1fr);gap:8px"></div>
   <div class="card center" id="sp" style="margin-top:8px;min-height:84px"><small>Tap a gem to choose.</small></div>`;
  Object.keys(ELEMENTS).forEach(el=>{const e=ELEMENTS[el],t=h(`<button class="tile sgem" style="--ec:${e.color};padding:8px 4px"><div class="eslot"></div><b>${e.name}</b><small>${GEM_WORD[el]}</small></button>`);
    $('.eslot',t).appendChild(eggEl(el,'common',64));
    t.onclick=()=>{pick=el;document.querySelectorAll('#sg .tile').forEach(x=>x.classList.remove('on'));t.classList.add('on');Speech.speak(e.name+'. '+GEM_WORD[el]);
      const sp=$('#sp');sp.innerHTML=`<div class="row" style="justify-content:center;gap:12px;flex-wrap:wrap"><div class="row" style="gap:3px" id="sq"></div><div style="text-align:left"><b>${e.name} gem</b> · ${GEM_WORD[el]}<br><small>Who will wake up? ❓</small></div><button class="btn" id="sgo" style="width:auto;padding:10px 22px">💎 Awaken this gem!</button></div>`;
      LINES.filter(l=>l.el===el).forEach(l=>$('#sq',sp).appendChild(monsterEl(l.id,1,40,{sil:true})));
      $('#sgo',sp).onclick=()=>awakenFirst(el)};
    $('#sg').appendChild(t)});
}
async function awakenFirst(el){
  if(busy)return;busy=true;const items=shuffle(ALL_WORDS.filter(x=>x.w)).slice(0,3);let done=0;const m=main();
  const paint=()=>{m.innerHTML=`<div class="card center"><div class="h2">Awakening…</div><div id="he"></div><div class="h2 stars">${'●'.repeat(done)}${'○'.repeat(3-done)}</div><p>Read each word to wake the gem!</p></div>`;$('#he').appendChild(eggEl(el,'common',130,true))};
  paint();await sleep(500);
  for(const it of items){await runChallenge(it);done++;paint();await sleep(350)}
  try{
  const lines=LINES.filter(l=>l.el===el),L=lines[rnd(lines.length)],rar=pickWeighted(RARITY.filter(r=>r.id==='common'||r.id==='rare')).id;
  const pet={id:Date.now().toString(36),line:L.id,stage:1,lv:1,xp:0,rarity:rar,tal:rollTalent(rar)};S.pets.push(pet);noteBest(pet);S.active=S.pets.length-1;S.dex[L.id]=1;save();beep('evo');
  const s=modal('<div class="h2">🎉 Your first Engmon!</div><div id="hm"></div><div class="tagrow">'+nameTag({name:L.names[0],el:L.el,lv:1,stage:1,rarity:rar,size:'l'})+'</div>'+statsHTML(pet)+'<div id="hb"></div>');
  $('#hm',s).appendChild(monsterEl(L.id,1,150));Speech.speak(L.names[0]);try{FX.confetti&&FX.confetti()}catch(e){}
  const b=h('<button class="btn">Let\'s go!</button>');b.onclick=()=>{closeLayer();busy=false;go('home')};$('#hb',s).appendChild(b);
  }catch(err){busy=false;closeLayer();toast('Oops: '+(err&&err.message));go('home')}
}

/* ---------- STUDY ---------- */
const chunk=(a,n)=>{const r=[];for(let i=0;i<a.length;i+=n)r.push(a.slice(i,i+n));return r};
function study(wid){
  const m=main();
  if(!wid){
    m.innerHTML='<div class="row stg-games"><button class="btn b2" data-go="maze">🧭 Maze Escape</button><button class="btn b2" data-go="memory">🃏 Memory Match</button></div><div class="grid g2" id="wg"></div>';
    WORLDS.forEach(w=>{const n=chunk(w.items,STAGE_SIZE).length,st=chunk(w.items,STAGE_SIZE).reduce((a,_,i)=>a+(S.stars[w.id+'-'+i]||0),0);
      const t=h(`<button class="tile${w.bg?' scn':''}"${w.bg?` style="--sc:url(../assets/scenes/${w.bg}.jpg)"`:''}><span class="big">${w.bg?'':w.icon}</span>${w.name}<small>⭐ ${st} / ${n*3} · ${STAT_INFO[w.stat].e}${STAT_INFO[w.stat].n}</small></button>`);t.onclick=()=>go('study',w.id);$('#wg').appendChild(t)});
    return}
  const w=WORLDS.find(x=>x.id===wid);
  m.innerHTML=`<div class="card center">${w.bg?`<div class="sc-ban" style="background-image:url(assets/scenes/${w.bg}.jpg)"></div>`:`<div style="font-size:44px">${w.icon}</div>`}<div class="h2">${w.name}</div><small>Training: ${STAT_INFO[w.stat].e} ${STAT_INFO[w.stat].n} (${STAT_INFO[w.stat].ko})</small></div><div class="grid" id="sg"></div>`;
  chunk(w.items,STAGE_SIZE).forEach((items,i)=>{const s=S.stars[wid+'-'+i]||0;
    const t=h(`<button class="btn ${i%2?'b2':''}">Stage ${i+1} &nbsp; <span class="stars">${'⭐'.repeat(s)}${'☆'.repeat(3-s)}</span></button>`);t.onclick=()=>runStage(w,i,items);$('#sg').appendChild(t)});
}
async function runStage(w,i,items){
  const pet=activePet();if(!pet){toast('Awaken a monster first! 💎');go('eggs');return}
  busy=true;let perfect=0;const before=statOf(pet,w.stat);
  let quitS=false;for(const it of shuffle(items)){const r=await runChallenge(it,null,{x:true});if(r.aborted){quitS=true;break}if(r.wrong===0)perfect++;addTrain(pet,w.stat,(it.s?2:1)*(r.mode==='speak'?1:.5)*(r.wrong===0?1.5:1));await reward(pet,it.s?15:5,r.mode)}
  if(quitS){busy=false;go('study',w.id);return}
  const gain=statOf(pet,w.stat)-before;
  const stars=perfect>=items.length?3:perfect>=Math.ceil(items.length/2)?2:1,key=w.id+'-'+i,coins=stars*3;
  S.stars[key]=Math.max(S.stars[key]||0,stars);S.coins+=coins;if(stars>=2){S.balls.red++;toast('+1 🔴 ball')}save();beep('win');busy=false;
  const s=modal(`<div class="h2">Stage clear!</div><div style="font-size:44px" class="stars">${'⭐'.repeat(stars)}</div><p>+${coins} 🪙</p><p class="train">💪 ${STAT_INFO[w.stat].e} ${STAT_INFO[w.stat].n} training${gain>0?` <b>+${gain}</b>`:' …keep going!'}</p><div id="rb"></div>`);
  const b=h('<button class="btn">OK</button>');b.onclick=()=>{closeLayer();go('study',w.id)};$('#rb',s).appendChild(b);
}

/* ---------- BATTLE (단어/문장을 읽어서 공격) — 전체 화면 전투 + 하단 문제 독 ---------- */
function battle(){
  const p=activePet();
  if(!p){main().innerHTML='<div class="card center"><p>Awaken a monster first!</p><button class="btn" data-go="eggs">Go to Gems</button></div>';return}
  runBattle(p);
}
window.BATT=null;
/* 공격 이펙트: 입 위치(몬스터 윗부분, 바라보는 쪽)에서 출발 */
const FXI={fire:'fx_fire',water:'fx_water',electric:'fx_electric',wind:'fx_wind',nature:'fx_nature',earth:'fx_earth',sun:'fx_stars',moon:'fx_moon'};
function bShoot(ar,from,to,elk,dir){
  const a=ar.getBoundingClientRect(),f=from.getBoundingClientRect(),t=to.getBoundingClientRect(),sz=Math.max(48,f.height*.4);
  const x0=f.left-a.left+f.width*(dir>0?.74:.26),y0=f.top-a.top+f.height*.36,x1=t.left-a.left+t.width*.5,y1=t.top-a.top+t.height*.42;
  const im=document.createElement('img');im.src='assets/battle/'+(FXI[elk]||'fx_burst')+'.png';im.className='fxp';im.style.cssText=`left:${x0-sz/2}px;top:${y0-sz/2}px;width:${sz}px`;ar.appendChild(im);
  const ang=Math.atan2(y1-y0,x1-x0)*180/Math.PI;
  if(im.animate){im.animate([{transform:'translate(0,0) scale(.3) rotate(0deg)',opacity:0},{transform:'translate(0,0) scale(1) rotate(0deg)',opacity:1,offset:.15},{transform:`translate(${x1-x0}px,${y1-y0}px) scale(1.15) rotate(${dir>0?40:-40}deg)`,opacity:1,offset:.95},{transform:`translate(${x1-x0}px,${y1-y0}px) scale(.6)`,opacity:0}],{duration:520,easing:'cubic-bezier(.4,0,.6,1)'})}
  setTimeout(()=>im.remove(),540)}
function bBurst(ar,to,name){
  const a=ar.getBoundingClientRect(),t=to.getBoundingClientRect(),sz=Math.max(70,t.height*.7),im=document.createElement('img');im.src='assets/battle/'+name+'.png';im.className='fxp';
  im.style.cssText=`left:${t.left-a.left+t.width/2-sz/2}px;top:${t.top-a.top+t.height*.4-sz/2}px;width:${sz}px`;ar.appendChild(im);
  if(im.animate)im.animate([{transform:'scale(.2) rotate(-20deg)',opacity:0},{transform:'scale(1.1) rotate(5deg)',opacity:1,offset:.35},{transform:'scale(1) rotate(0)',opacity:0}],{duration:650});
  setTimeout(()=>im.remove(),660)}
async function runBattle(p){
  busy=true;let quit=false,wake=null;const pl=lineOf(p.line),el=ELEMENTS[pl.el];
  const eL=LINES[rnd(LINES.length)],eStage=Math.max(1,Math.min(4,p.stage-rnd(2))),eEl=ELEMENTS[eL.el];
  const ep=ensureTal({stage:eStage,lv:STAGE_LV[eStage-1]+rnd(3),rarity:'common'}),pMax=3+Math.floor(statOf(p,'hp')/45),eMax=5+Math.floor(statOf(ep,'hp')/45);let eHP=eMax,pHP=pMax;
  const adv=(CHART[pl.el]||[]).includes(eL.el),weak=(CHART[eL.el]||[]).includes(pl.el);
  const m=main(),px=Math.round(Math.max(120,Math.min(270,innerHeight*.46)));
  m.innerHTML=`<div class="arena" id="ar" style="--ec1:${el.color};--ec2:${eEl.color}"><div class="bmsg" id="bm"></div>
   <div class="fighter en"><div class="fplate pe"><b class="pn">${eEl.icon} ${eL.names[eStage-1]}</b><span class="pl">Lv.${ep.lv}</span><div class="hpb"><i id="eh"></i><small id="et"></small></div></div><div class="mwrap"><div class="ground"></div><div id="em"></div></div></div>
   <div class="fighter pl"><div class="mwrap"><div class="ground"></div><div id="pm"></div></div><div class="fplate pa"><b class="pn">${el.icon} ${pl.names[p.stage-1]}</b><span class="pl">Lv.${p.lv}</span><div class="hpb"><i id="ph"></i><small id="pt"></small></div></div></div></div>
   <div class="dock" id="dock"></div>`;
  const em=monsterEl(eL.id,eStage,px),pm=monsterEl(p.line,p.stage,Math.round(px*1.04));$('#em').appendChild(em);$('#pm').appendChild(pm);
  const ar=$('#ar'),dock=$('#dock');
  const hud=()=>{const ew=Math.max(0,eHP/eMax*100),pw=Math.max(0,pHP/pMax*100);$('#eh').style.width=ew+'%';$('#ph').style.width=pw+'%';$('#eh').classList.toggle('low',ew<35);$('#ph').classList.toggle('low',pw<35);$('#et').textContent=Math.max(0,eHP)+'/'+eMax;$('#pt').textContent=Math.max(0,pHP)+'/'+pMax};hud();
  const bm=t=>{$('#bm').textContent=t;narrate(t)};
  const num=(node,t,cls)=>{const a=ar.getBoundingClientRect(),q=node.getBoundingClientRect(),d=document.createElement('div');d.className='dmg '+(cls||'');d.textContent=t;d.style.left=(q.left-a.left+q.width*.4)+'px';d.style.top=(q.top-a.top+q.height*.2)+'px';ar.appendChild(d);setTimeout(()=>d.remove(),950)};
  window.BATT={ask(){if($('#layer').className)return;const s=modal('<div class="h2">Leave the battle?</div><div class="row" style="gap:10px;justify-content:center"><button class="btn" id="bs1" style="width:auto;padding:10px 26px">Stay</button><button class="btn g" id="bl1" style="width:auto;padding:10px 26px">Leave</button></div>');
    $('#bs1',s).onclick=closeLayer;$('#bl1',s).onclick=()=>{closeLayer();quit=true;window.__chal&&window.__chal.abort();wake&&wake()}}};
  bm(adv?'Super effective! 💥':weak?'Tough enemy… 😬':'A wild monster appeared!');
  while(eHP>0&&pHP>0&&!quit){
    dock.innerHTML=`<button class="btn" id="atk">${ic('battle',32)} Attack!</button>`;
    await new Promise(r=>{wake=r;$('#atk').onclick=r});if(quit)break;
    const sentence=p.stage>=2&&Math.random()<.35,pool=sentence?SENTENCES:ALL_WORDS.filter(x=>x.w),item=pool[rnd(pool.length)];
    const r=await runChallenge(item,dock);if(quit||r.aborted)break;
    if(r.wrong<=1||r.mode==='pick'&&r.wrong<=2){
      const crit=Math.random()<statOf(p,'spd')/(statOf(p,'spd')+120);let dmg=(sentence?3:1)+(adv?1:0)+Math.floor(statOf(p,'atk')/35)-Math.floor(statOf(ep,'def')/60);dmg=Math.max(1,dmg)+(crit?1:0);eHP-=dmg;
      pm.classList.add('atk');pm.play&&pm.play('atk');bShoot(ar,pm,em,pl.el,1);await sleep(420);em.classList.add('hit');em.play&&em.play('hit');fxHit(em,sentence);bBurst(ar,em,sentence||crit?'fx_stars':'fx_burst');beep(crit?'zap':'hit');ar.classList.add('shake');setTimeout(()=>ar.classList.remove('shake'),450);
      num(em,'-'+dmg,'');bm(`${crit?'Critical! ⚡ ':''}Hit!`);hud();await sleep(550);pm.classList.remove('atk');em.classList.remove('hit');
    }else if(Math.random()<statOf(p,'def')/(statOf(p,'def')+150)){beep('ok');num(pm,'Block!','heal');bm('Blocked! 🛡️');await sleep(650)}
    else{pHP--;em.classList.add('atk');bShoot(ar,em,pm,eL.el,-1);await sleep(420);em.classList.remove('atk');pm.classList.add('hit');pm.play&&pm.play('hit');fxHit(pm,false);bBurst(ar,pm,'fx_burst');beep('hurt');num(pm,'-1','');bm('Ouch! Try again next time!');hud();await sleep(550);pm.classList.remove('hit')}
    addTrain(p,'atk',(item.s?1:.5)*(r.mode==='speak'?1:.5));await reward(p,item.s?6:2,r.mode);
  }
  window.BATT=null;
  if(quit){busy=false;go('home');return}
  const win=eHP<=0,coins=win?5:1;S.coins+=coins;if(win&&Math.random()<.5)S.balls.red++;save();busy=false;beep(win?'win':'bad');
  if(win){pm.classList.add('r-play');$('#bm').textContent='You win! 🎉'}
  const s=modal(`<div class="h2">${win?'🎉 You win!':'Good try! 💪'}</div><p>+${coins} ${COINIMG?'<img class="coinimg" src="assets/ui/coin.png" alt="">':'🪙'}</p><div id="rb"></div>`);
  const b=h('<button class="btn">OK</button>');b.onclick=()=>{closeLayer();go('home')};$('#rb',s).appendChild(b);
  if(win){const r=gainXP(p,15);xpPop&&0;if(r.evolved){closeLayer();await showEvolve(p,r.from);go('home')}}
}

/* ---------- DEX ---------- */
function dex(){
  const m=main();let html=`<div class="row" style="margin:2px 2px 4px"><b class="h2" style="margin:0">Found ${Object.values(S.dex).filter(Boolean).length} / ${LINES.length}</b></div>${filterBar()}`;
  for(const k in ELEMENTS){if(FILT&&FILT!==k)continue;html+=`<div class="dexh" style="--ec:${ELEMENTS[k].color}">${elBadge(k,30)}${ELEMENTS[k].name}</div><div class="grid g2" id="dx-${k}"></div>`}
  m.innerHTML=html;bindFilter(dex);
  LINES.filter(L=>!FILT||L.el===FILT).forEach(L=>{const got=S.dex[L.id]||0,t=h(`<button class="tile dexc" style="padding:6px"><div class="row" style="justify-content:center;gap:1px;flex-wrap:nowrap"></div><small>${got?L.names[Math.max(0,got-1)]:'???'}${(S.best||{})[L.id]?` <span class="stars" style="font-size:10px">${'★'.repeat(S.best[L.id])}</span>`:''}</small></button>`);
    const row=$('.row',t);for(let st=1;st<=4;st++)row.appendChild(monsterEl(L.id,st,st===4?38:34,{sil:st>got}));
    t.onclick=()=>{if(!got){toast('Not found yet 🔒');return}dexDetail(L)};$('#dx-'+L.el).appendChild(t)});
}

/* ---------- 부모 모드 (학습 현황 · 소리 · 데이터) ---------- */
function applyMotion(){document.body.classList.toggle('rm',!!S.settings.rm)}
function applyVol(){try{if(BGM)BGM.volume=(S.settings.mv==null?.28:S.settings.mv)}catch(e){}}
function settings(){
  const m=main(),st=S.settings,known=Object.values(S.stats).filter(x=>x.ok>0),weak=Object.entries(S.stats).filter(([k,v])=>v.miss>v.ok).map(([k])=>k).slice(0,12);
  const tg=(id,label,on)=>`<div class="row prow"><span class="sp">${label}</span><button class="btn g" id="${id}" style="width:auto;margin:0;padding:6px 16px;min-height:44px">${on?'On':'Off'}</button></div>`;
  const sl=(id,label,v)=>`<div class="row prow"><span style="min-width:120px">${label}</span><input type="range" id="${id}" min="0" max="100" value="${Math.round(v*100)}" style="flex:1;height:32px"></div>`;
  m.innerHTML=`<div class="tabs"><button class="on">Parent zone</button></div>
   <div class="pgrid"><div class="card"><div class="h2">Learning</div>
    <p>Words read correctly: <b>${known.length}</b> / ${ALL_WORDS.length}<br>Monsters: <b>${S.pets.length}</b> · Dex: <b>${Object.values(S.dex).filter(Boolean).length}</b> / ${LINES.length}</p>
    <div class="bar" style="margin:4px 0 8px"><i style="width:${Math.min(100,known.length/ALL_WORDS.length*100)}%"></i></div>
    <small>${weak.length?'Need practice: <b>'+weak.join(', ')+'</b>':'No tricky words yet 🎉'}</small></div>
   <div class="card"><div class="h2">Sound</div>${tg('t5','🎵 Music',st.music!==false)}${sl('v1','Music volume',st.mv==null?.28:st.mv)}${tg('t3','🔊 Sound effects',st.sound)}${sl('v2','Effects volume',st.sv==null?1:st.sv)}</div>
   <div class="card"><div class="h2">Reading</div>${tg('t1','🇰🇷 Korean hints',st.ko)}${tg('t2','🎤 Speech recognition'+(Speech.supported?'':' (not supported here)'),st.speech&&Speech.supported)}${tg('t4','👆 Tap text to hear',st.read!==false)}</div>
   <div class="card"><div class="h2">Comfort</div>${tg('t6','🌀 Reduce motion',!!st.rm)}${tg('t7','🔇 Mute everything',st.sound===false&&st.music===false)}<button class="btn g" id="rs" style="margin-top:10px">Reset all data</button></div></div>`;
  const re=()=>settings();
  $('#t1').onclick=()=>{st.ko=!st.ko;save();re()};$('#t2').onclick=()=>{st.speech=!st.speech;save();re()};$('#t5').onclick=()=>{st.music=st.music===false;save();st.music===false?bgmStop():bgmStart();re()};$('#t3').onclick=()=>{st.sound=!st.sound;save();re()};$('#t4').onclick=()=>{st.read=st.read===false;save();re()};
  $('#t6').onclick=()=>{st.rm=!st.rm;save();applyMotion();re()};
  $('#t7').onclick=()=>{const mute=!(st.sound===false&&st.music===false);st.sound=!mute;st.music=!mute;save();mute?bgmStop():bgmStart();re()};
  $('#v1').oninput=e=>{st.mv=e.target.value/100;save();applyVol()};$('#v2').oninput=e=>{st.sv=e.target.value/100;save()};
  let sure=false;$('#rs').onclick=()=>{if(!sure){sure=true;$('#rs').textContent='Tap again to erase everything';return}try{localStorage.removeItem(KEY)}catch(e){}S=fresh();save();go('home')};
}
applyMotion();

/* ---------- MAZE ESCAPE : Up / Down / Left / Right ---------- */
const DIRS={up:{dx:0,dy:-1,e:'⬆️',ko:'위로',o:'n'},down:{dx:0,dy:1,e:'⬇️',ko:'아래로',o:'s'},left:{dx:-1,dy:0,e:'⬅️',ko:'왼쪽',o:'w'},right:{dx:1,dy:0,e:'➡️',ko:'오른쪽',o:'e'}};
function genMaze(n){
  const g=Array.from({length:n},()=>Array.from({length:n},()=>({n:0,s:0,e:0,w:0,v:0})));const st=[[0,0]];g[0][0].v=1;
  while(st.length){const [x,y]=st[st.length-1],nb=shuffle(Object.entries(DIRS)).filter(([k,d])=>{const a=x+d.dx,b=y+d.dy;return a>=0&&b>=0&&a<n&&b<n&&!g[b][a].v});
    if(!nb.length){st.pop();continue}const [k,d]=nb[0],a=x+d.dx,b=y+d.dy,opp={n:'s',s:'n',e:'w',w:'e'};g[y][x][d.o]=1;g[b][a][opp[d.o]]=1;g[b][a].v=1;st.push([a,b])}
  return g}
function bfsNext(g,n,from){ // 출구까지 최단 경로의 다음 방향
  const q=[[from.x,from.y,null]],seen={[from.x+','+from.y]:1},prev={};
  while(q.length){const [x,y]=q.shift();if(x===n-1&&y===n-1){let k=x+','+y,path=[];while(prev[k]){path.unshift(prev[k].dir);k=prev[k].from}return path}
    for(const [k,d] of Object.entries(DIRS)){if(!g[y][x][d.o])continue;const a=x+d.dx,b=y+d.dy,key=a+','+b;if(seen[key])continue;seen[key]=1;prev[key]={from:x+','+y,dir:k};q.push([a,b])}}
  return []}
/* 미로 타일 이미지: assets/maze/maze_{wall,wall2,floor,floor2,start,exit}.png (없으면 임시 그림) */
const MZI={};
let MZT='nature';
const MZMAP=n=>({floor:`assets/world/${MZT}_ground1.png`,floor2:`assets/world/${MZT}_ground2.png`,wall:`assets/world/${MZT}_tall.png`,wall2:`assets/world/${MZT}_block1.png`,start:'',exit:''}[n]||`assets/maze/maze_${n}.png`);
function mazeImg(name){let im=MZI[name];if(!im){im=new Image();im.ok=0;im.onload=()=>{im.ok=1;if(MZI.redraw)MZI.redraw()};im.onerror=()=>{im.ok=0};im.src=MZMAP(name);MZI[name]=im}return im}
function maze(){
  MZT=['nature','sun','electric','moon','wind','earth','fire','water'][rnd(8)];for(const k in MZI)if(k!=='redraw')delete MZI[k];
  const m=main(),p=activePet(),n=Math.min(6,S.mazeN||4);let mode='free';
  const g=genMaze(n),pos={x:0,y:0},W=(innerWidth>innerHeight)?Math.max(150,Math.min(360,innerHeight-62)):Math.min(330,innerWidth-48),N2=2*n+1,c=W/N2;
  const pickups=[],words=shuffle(ALL_WORDS.filter(x=>x.w)).slice(0,3);
  for(const w of words){let x,y;do{x=rnd(n);y=rnd(n)}while((x===0&&y===0)||(x===n-1&&y===n-1)||pickups.some(q=>q.x===x&&q.y===y));pickups.push({x,y,w})}
  let moves=0,opt=bfsNext(g,n,pos).length,locked=false;
  m.innerHTML=`<div class="card center mz"><div class="mz-l"><div style="position:relative;width:${W}px;height:${W}px;margin:6px auto"><canvas id="mc" width="${W*2}" height="${W*2}" style="width:${W}px;height:${W}px;border-radius:14px"></canvas><div id="mo"></div></div></div><div class="mz-r"><div class="row" style="justify-content:center;gap:8px"><button class="btn g" id="m1" style="width:auto;margin:0;padding:8px 14px">🧭 Free</button><button class="btn g" id="m2" style="width:auto;margin:0;padding:8px 14px">🗣️ Follow words</button></div>
   <div class="word" id="md" style="min-height:52px;margin-top:6px"></div><div class="ko" id="mk"></div>
   <div class="msg" id="mm">Reach the ⭐!</div>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:270px;margin:0 auto" id="dp"></div>
   ${Speech.supported&&S.settings.speech?'<button class="btn mic" id="mic">🎤 Say Up, Down, Left or Right!</button>':''}</div></div>`;
  const cv=$('#mc'),ctx=cv.getContext('2d');ctx.scale(2,2);
  // 블록형 타일 지도: 벽=1 / 길=0
  const open=Array.from({length:N2},()=>Array(N2).fill(0));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const cl=g[y][x];open[2*y+1][2*x+1]=1;if(cl.e)open[2*y+1][2*x+2]=1;if(cl.s)open[2*y+2][2*x+1]=1}
  const hash=(x,y)=>(x*7+y*13+x*y)%5;
  function tileImg(name,x,y,w){const im=mazeImg(name);if(im.ok){ctx.drawImage(im,x,y,w,w);return true}return false}
  function drawMaze(){
    for(let ty=0;ty<N2;ty++)for(let tx=0;tx<N2;tx++){const X=tx*c,Y=ty*c,hs=hash(tx,ty);
      if(open[ty][tx]){ if(!tileImg(hs===0?'floor2':'floor',X,Y,c+.5)){ctx.fillStyle='#f6e7c8';ctx.fillRect(X,Y,c+.5,c+.5);ctx.fillStyle='#ecd5a8';ctx.beginPath();ctx.arc(X+c*(.3+.1*hs),Y+c*.6,c*.07,0,7);ctx.fill()} }
      else{ tileImg('floor',X,Y,c+.5);ctx.fillStyle='rgba(30,20,60,.38)';ctx.fillRect(X,Y,c+.5,c+.5);if(!tileImg(hs<2?'wall2':'wall',X,Y,c+.5)){ctx.fillStyle='#4fb560';ctx.beginPath();ctx.roundRect(X+1,Y+1,c-2,c-2,c*.25);ctx.fill();ctx.strokeStyle='#2f8a45';ctx.lineWidth=2;ctx.stroke();
        ctx.fillStyle='#7fd88a';ctx.beginPath();ctx.arc(X+c*.32,Y+c*.32,c*.1,0,7);ctx.arc(X+c*.66,Y+c*.6,c*.08,0,7);ctx.fill()} }}
    const sx=1*c,sy=1*c,ex=(2*n-1)*c;
    if(!tileImg('start',sx,sy,c)){ctx.fillStyle='rgba(107,188,255,.45)';ctx.beginPath();ctx.arc(sx+c/2,sy+c/2,c*.42,0,7);ctx.fill()}
    if(!tileImg('exit',ex,ex,c)){ctx.font=`${c*.85}px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('⭐',ex+c/2,ex+c/2+1)}
  }
  MZI.redraw=drawMaze;['wall','wall2','floor','floor2','start','exit'].forEach(mazeImg);drawMaze();
  const mo=$('#mo');mo.style.cssText='position:absolute;inset:0;pointer-events:none';
  const place=(el,cx,cy,scale)=>{const bs=c*scale,mid=(2*cx+1)*c+c/2;el.style.cssText=`position:absolute;left:${mid-bs/2}px;top:${mid-bs/2+(cy-cx)*2*c}px;width:${bs}px;height:${bs}px;display:flex;align-items:center;justify-content:center;font-size:${bs*.8}px;transition:left .2s,top .2s`};
  const pk=pickups.map(q=>{const d=h('<div><img alt="" style="width:100%;height:100%;object-fit:contain" src="assets/icons/gift.png"></div>');
    d.firstChild.onerror=()=>{d.textContent='🎁'};place(d,q.x,q.y,1);mo.appendChild(d);return d});
  const pm=h('<div></div>');place(pm,0,0,1.6);const pet=p?monsterEl(p.line,p.stage,c*1.6):h(`<div style="font-size:${c*1.2}px">🐣</div>`);pm.appendChild(pet);mo.appendChild(pm);
  const msg=t=>$('#mm').textContent=t;
  const nextHint=()=>{if(mode!=='follow'){$('#md').textContent='';$('#mk').textContent='';return}const path=bfsNext(g,n,pos);if(!path.length)return;const d=path[0];$('#md').textContent='Go '+d.toUpperCase()+'!';$('#mk').textContent=S.settings.ko?DIRS[d].ko:'';Speech.speak('Go '+d)};
  const setMode=k=>{mode=k;$('#m1').style.outline=k==='free'?'3px solid #ff8fb3':'';$('#m2').style.outline=k==='follow'?'3px solid #ff8fb3':'';msg(k==='free'?'Choose your way!':'Follow the words!');nextHint()};
  $('#m1').onclick=()=>setMode('free');$('#m2').onclick=()=>setMode('follow');
  async function move(k){
    if(locked)return;const d=DIRS[k],cl=g[pos.y][pos.x];
    if(mode==='follow'){const need=bfsNext(g,n,pos)[0];if(k!==need){beep('bad');msg('Not that way! Try '+need.toUpperCase());return}}
    Speech.speak(k,.9);$('#md').textContent=k.toUpperCase()+'!';$('#mk').textContent=S.settings.ko?d.ko:'';
    if(!cl[d.o]){beep('bad');msg('Wall! 🧱');pm.classList.add('hit');setTimeout(()=>pm.classList.remove('hit'),400);return}
    pos.x+=d.dx;pos.y+=d.dy;moves++;place(pm,pos.x,pos.y,1.6);beep('tap');
    const qi=pickups.findIndex(q=>q.x===pos.x&&q.y===pos.y);
    if(qi>=0){locked=true;const q=pickups.splice(qi,1)[0];pk.splice(qi,1)[0].remove();await sleep(250);const r=await runChallenge(q.w);if(p){addTrain(p,'spd',.5);await reward(p,5,r.mode)}locked=false}
    if(pos.x===n-1&&pos.y===n-1){locked=true;const stars=moves<=opt+2?3:moves<=opt*1.6?2:1,coins=3+stars*2;S.coins+=coins;S.balls.red++;S.mazeN=Math.min(6,n+1);save();beep('win');
      if(p)await reward(p,20,'speak');const s=modal(`<div class="h2">🎉 Escaped!</div><div class="stars" style="font-size:44px">${'⭐'.repeat(stars)}</div><p>${moves} moves · +${coins} 🪙 · +1 🔴</p><div id="rb"></div>`);
      const b=h('<button class="btn">Next maze</button>');b.onclick=()=>{closeLayer();render()};$('#rb',s).appendChild(b);return}
    nextHint();
  }
  [['','up',''],['left','','right'],['','down','']].flat().forEach(k=>{if(!k){$('#dp').appendChild(h('<div></div>'));return}const b=h(`<button class="tile" style="padding:10px 4px"><span class="big" style="font-size:28px">${DIRS[k].e}</span>${k.charAt(0).toUpperCase()+k.slice(1)}</button>`);b.onclick=()=>move(k);$('#dp').appendChild(b)});
  const mic=$('#mic');if(mic)mic.onclick=async()=>{mic.classList.add('on');msg('Listening…');const r=await Speech.listen(4000);mic.classList.remove('on');
    if(r.ok){for(const a of r.alts){const t=Speech.norm(a).split(' ');const hit=Object.keys(DIRS).find(k=>t.some(x=>Speech.eq(x,k)));if(hit){move(hit);return}}msg('Say: Up, Down, Left or Right')}else msg('I could not hear. Try again!')};
  setMode('free');
}

/* ---------- CATCH! : "Throw the ball!" 이라고 말해서 야생 몬스터 잡기 ---------- */
const BALLS={red:{e:'🔴',name:'Red',mult:1,price:5,ko:'빨간'},blue:{e:'🔵',name:'Blue',mult:1.5,price:15,ko:'파란'},gold:{e:'🟡',name:'Gold',mult:2.5,price:40,ko:'금색'}};
const CATCH_BASE={common:.45,rare:.28,epic:.14,legendary:.06};
function hunt(){
  const m=main();
  m.innerHTML=`<div class="card center"><div class="h2">🎯 Catch!</div><p>Walk around the world, meet wild monsters and say<br><b>“Throw the ball!”</b> to catch them!</p><button class="btn" id="ex">🗺️ Explore the World</button></div>
   <div class="card"><div class="h2">My balls</div><div id="bl"></div><small>Open 🎁 chests in the world, or clear stages, battles and mazes to win balls!</small></div>`;
  for(const k in BALLS){const b=BALLS[k],row=h(`<div class="row" style="margin:6px 0"><span style="display:inline-flex;width:38px;justify-content:center">${ballImg(k,34)}</span><b class="sp">${b.name} ball ×${S.balls[k]}</b><button class="btn g" style="width:auto;margin:0;padding:8px 14px" ${S.coins>=b.price?'':'disabled'}>🪙 ${b.price}</button></div>`);
    $('button',row).onclick=()=>{if(S.coins<b.price)return;S.coins-=b.price;S.balls[k]++;save();beep('ok');render()};$('#bl').appendChild(row)}
  $('#ex').onclick=()=>go('world');
}
async function encounter(forceEl){
  if(Object.values(S.balls).every(x=>x<=0)){toast('No balls! Study to win some 🔴');return}
  busy=true;beep('encounter');const pet=activePet(),L=(forceEl?(()=>{const a=LINES.filter(x=>x.el===forceEl);return a[rnd(a.length)]})():LINES[rnd(LINES.length)]),stage=pickWeighted([{w:60,s:1},{w:28,s:2},{w:10,s:3},{w:2,s:4}]).s,rar=pickWeighted(RARITY),el=ELEMENTS[L.el],name=L.names[stage-1];
  let tries=3,caught=false;const m=main();
  $('#app').classList.add('focus','fullmain');
  m.innerHTML=`<div class="enc" style="--ec:${el.color}"><div class="enc-top">${nameTag({name:name,el:L.el,stage:stage,rarity:rar.id,size:'m'})}</div>
   <div id="wm"></div>
   <div class="enc-dock"><div class="enc-msg"><div class="msg" id="hm"></div><div class="ko" id="hk"></div></div><div class="enc-bt" id="bt"></div><button class="btn g" id="run">🏃 Run</button></div></div>`;
  const wm=$('#wm'),mon=monsterEl(L.id,stage,230);wm.appendChild(mon);
  const msg=t=>{$('#hm').textContent=t;narrate(t)};
  const wild=`A wild ${name} appears!`;msg(wild);Speech.speak(wild);await sleep(900);
  const pickBall=()=>new Promise(res=>{const bt=$('#bt');bt.innerHTML='';
    for(const k in BALLS){if(S.balls[k]<=0)continue;const b=h(`<button class="tile" data-b="${k}" style="padding:8px 14px"><span class="big" style="display:flex;justify-content:center">${ballImg(k,40)}</span>${BALLS[k].name} ×${S.balls[k]}</button>`);b.onclick=()=>res(k);bt.appendChild(b)}
    $('#run').onclick=()=>res(null);msg(`Tap a ball! (${tries} left)`)});
  while(tries>0&&!caught){
    const k=await pickBall();if(!k)break;
    $('#bt').innerHTML='';const item={s:`Throw the ${k} ball.`,es:`Lanza la pelota ${({red:'roja',blue:'azul',gold:'dorada'})[k]}.`,e:BALLS[k].e,ko:`${BALLS[k].ko} 공을 던져!`};
    const r=await runChallenge(item);S.balls[k]--;save();tries--;
    beep('throw');const ball=h(`<div class="ball">${ballImg(k,56)}</div>`);wm.appendChild(ball);await sleep(30);ball.classList.add('fly');await sleep(550);
    mon.style.transition='all .3s';mon.style.transform='scale(.1)';mon.style.opacity='0';await sleep(350);ball.classList.remove('fly');ball.classList.add('wobble');
    const chance=Math.min(.95,CATCH_BASE[rar.id]*BALLS[k].mult*(1-.15*(stage-1))+(r.wrong===0&&r.mode==='speak'?.1:0));
    const win=Math.random()<chance;const counts=['one','two','three'];
    for(let i=0;i<3;i++){beep('wobble');msg(counts[i]+'…');Speech.speak(counts[i]);await sleep(800);if(!win&&i===2)break}
    ball.remove();
    if(win){caught=true;beep('catch');break}else beep('escape');
    mon.style.transform='';mon.style.opacity='1';beep('bad');msg(tries>0?'Oh no! It broke free!':'');await sleep(900);
  }
  busy=false;
  if(!caught){msg(tries<=0?'The monster ran away…':'You ran away.');await sleep(900);go(encBack);return}
  const pet2={id:Date.now().toString(36),line:L.id,stage,lv:STAGE_LV[stage-1],xp:0,rarity:rar.id,tal:rollTalent(rar.id)};S.pets.push(pet2);noteBest(pet2);if(S.active<0)S.active=S.pets.length-1;
  S.dex[L.id]=Math.max(S.dex[L.id]||0,stage);save();beep('evo');
  const s=modal(`<div class="h2">🎉 Gotcha!</div><div id="cm2"></div><div class="word long">${name}</div><div class="ko">${el.icon} ${el.name} · ${rar.name}</div>${statsHTML(pet2)}<div id="cb"></div>`);
  $('#cm2',s).appendChild(monsterEl(L.id,stage,150));Speech.speak(`Gotcha! ${name}`);
  const b=h('<button class="btn">Yay!</button>');b.onclick=()=>{closeLayer();go(encBack==='world'?'world':'home')};$('#cb',s).appendChild(b);
}

/* ---------- 시작 ---------- */
render();

/* 가로 고정 시도 (안드로이드 크롬: 전체화면 + 가로 잠금 / 아이폰은 '옆으로 돌려 주세요' 안내 화면이 대신함) */
(function(){let tried=false;addEventListener('pointerdown',async()=>{if(tried)return;tried=true;try{if(matchMedia('(pointer:coarse)').matches&&document.documentElement.requestFullscreen&&!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'});if(screen.orientation&&screen.orientation.lock)await screen.orientation.lock('landscape')}catch(e){}})})();

/* '옆으로 돌려 주세요' 화면 그림 (있으면 이모지 대신 표시) */
(function(){const i=document.querySelector('#rot .rimg');if(!i)return;i.onload=()=>{i.style.display='block';const p=document.querySelector('#rot .ph');if(p)p.style.display='none'};i.onerror=()=>{i.remove()};i.src='assets/title/rotate.png'})();

/* 메뉴바 아이콘 그림 (assets/ui/nav_*.png 가 있으면 이모지 대신 사용) */
const NAVIMG={home:'home',study:'study',battle:'battle',box:'monsters'};
(function(){
  document.querySelectorAll('#nav button').forEach(b=>{const n=NAVIMG[b.dataset.go],i=b.querySelector('i');if(!n||!i)return;
    const im=new Image();im.onload=()=>{i.innerHTML='';im.className='navimg';im.alt='';i.appendChild(im)};im.src='assets/ui/nav_'+n+'.png'});
  {const i=document.querySelector('#nav [data-go=world] i'),im=new Image();im.onload=()=>{i.innerHTML='';im.className='navimg';im.alt='';i.appendChild(im)};im.src='assets/world/hero_boy_down_2.png'}
  {const g=document.querySelector('#gear'),im=new Image();im.onload=()=>{g.innerHTML='';g.appendChild(im)};im.src='assets/ui/nav_setup.png'}
  const c=new Image();c.onload=()=>{COINIMG=true;try{render()}catch(e){}};c.src='assets/ui/coin.png';
})();

(()=>{const i=new Image();i.onload=()=>document.body.classList.add('titleart');i.src='assets/title/title_bg.jpg'})();
