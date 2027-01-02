/* ---------- 👨‍👦 아빠랑 같이: 자유 연습 / 협동 보스 ---------- */
function together(){
  const m=main();
  m.innerHTML=`<div class="card center"><div class="h2">👨‍👦 Play with Dad!</div><p>Practice together, or team up against a boss!</p></div>
   <button class="btn" id="tp">📖 Free Practice</button><p class="center"><small>Take turns reading. No pressure, no timer.</small></p>
   <button class="btn b2" id="tb">🐲 Co-op Boss</button><p class="center"><small>Kid reads words, Dad reads sentences. Combo = big damage!</small></p>`;
  $('#tp').onclick=practiceSetup;$('#tb').onclick=coopBoss;
}

/* ===== 자유 연습: 번갈아 읽기, 잘 읽었는지는 서로 판단 (마이크 없이도 OK) ===== */
function practiceSetup(){
  const m=main();
  m.innerHTML=`<div class="card"><div class="h2">Pick a world</div><div class="grid g2" id="pw"></div></div>`;
  const mix=h(`<button class="tile"><span class="big">🎲</span>Mix<small>all words</small></button>`);
  mix.onclick=()=>practiceRun(ALL_WORDS.filter(x=>x.w),null);$('#pw').appendChild(mix);
  WORLDS.forEach(w=>{const t=h(`<button class="tile${w.bg?' scn':''}"${w.bg?` style="--sc:url(../assets/scenes/${w.bg}.jpg)"`:''}><span class="big">${w.bg?'':w.icon}</span>${w.name}<small>${STAT_INFO[w.stat].e} ${STAT_INFO[w.stat].n}</small></button>`);
    t.onclick=()=>practiceRun(w.items,w);$('#pw').appendChild(t)});
}
function practiceRun(pool,world){
  const items=shuffle(pool.slice()).slice(0,10);let i=0,good=0;const m=main();
  const show=()=>{
    const it=items[i],txt=it.w||it.s,dadFirst=i%2===0;
    m.innerHTML=`<div class="card center"><div class="turnb">${dadFirst?'👨 Dad reads first → 👦 repeat!':'👦 reads first → 👨 repeat!'}</div>
     <div style="font-size:84px;line-height:1.1">${it.e}</div><div class="word ${txt.length>12?'long':''}">${txt}</div><div class="ko">${S.settings.ko?it.ko:''}</div>
     <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><button class="btn g" id="pl" style="width:auto">🔊 Listen</button><button class="btn g" id="ps" style="width:auto">🐢 Slow</button></div>
     <div class="row" style="justify-content:center;gap:8px"><button class="btn g" id="pa" style="width:auto">🔁 Again</button><button class="btn" id="pg" style="width:auto">⭕ Good!</button></div>
     <small>${i+1} / ${items.length} · ⭐ ${good}</small></div><button class="btn g" id="px" style="margin-top:8px">✖ Finish</button>`;
    $('#pl').onclick=()=>Speech.speak(txt);$('#ps').onclick=()=>Speech.speak(txt,.5);
    $('#pa').onclick=()=>{Speech.speak(txt);toast('Try once more! 💪')};
    $('#pg').onclick=()=>{good++;beep('ok');next()};$('#px').onclick=end;
    Speech.speak(txt)};
  const next=()=>{i++;if(i>=items.length)end();else show()};
  async function end(){
    const p=activePet(),coins=good*2;S.coins+=coins;if(good>=8)S.balls.red++;
    if(p){addTrain(p,world?world.stat:['hp','atk','def','spd'][rnd(4)],good*.8);gainXP(p,good*3)}save();beep('win');
    const s=modal(`<div class="h2">Great teamwork! 🎉</div><div style="font-size:44px" class="stars">${'⭐'.repeat(Math.min(3,Math.ceil(good/4)))}</div><p>${good} / ${items.length} good · +${coins} 🪙${good>=8?' · +1 🔴':''}</p><div id="rb"></div>`);
    const b=h('<button class="btn">OK</button>');b.onclick=()=>{closeLayer();go('together')};$('#rb',s).appendChild(b)}
  show();
}

/* ===== 협동 보스: 아이=단어, 아빠=문장, 둘 다 성공하면 콤보! ===== */
async function coopBoss(){
  const p=activePet();if(!p){toast('Awaken a monster first! 💎');go('eggs');return}
  const ally=S.pets.length>1?S.pets[(S.active+1)%S.pets.length]:p;
  const bl=LINES[rnd(LINES.length)],be=ELEMENTS[bl.el],bName='Big '+bl.names[3];
  let bMax=12,bHP=bMax,tMax=5,tHP=tMax,round=0;busy=true;
  const m=main(),kl=lineOf(p.line),al=lineOf(ally.line);
  m.innerHTML=`<div class="card center"><div class="row"><b>${be.icon} ${bName}</b></div><div id="bh" style="letter-spacing:-1px"></div><div id="bm2" style="min-height:150px"></div>
   <div class="msg" id="cmsg">A giant monster appears!</div>
   <div class="row" style="justify-content:space-around"><div class="center"><div id="kp"></div><small>👦 ${kl.names[p.stage-1]}</small></div><div class="center"><div id="dp2"></div><small>👨 ${al.names[ally.stage-1]}</small></div></div>
   <div class="row"><b>Team</b><span class="sp"></span><span id="th"></span></div><button class="btn" id="rd">⚔️ Ready!</button></div>`;
  const boss=monsterEl(bl.id,4,150),kp=monsterEl(p.line,p.stage,90),dp=monsterEl(ally.line,ally.stage,90);
  $('#bm2').appendChild(boss);$('#kp').appendChild(kp);$('#dp2').appendChild(dp);
  const hud=()=>{$('#bh').textContent='❤️'.repeat(Math.max(0,bHP))+'🖤'.repeat(Math.max(0,bMax-bHP));$('#th').textContent='💚'.repeat(Math.max(0,tHP))+'🖤'.repeat(Math.max(0,tMax-tHP))};hud();
  const say=t=>{$('#cmsg').textContent=t;narrate(t)};
  const kidPool=ALL_WORDS.filter(x=>x.w),dadPool=SENTENCES;
  await new Promise(done=>{$('#rd').onclick=async()=>{
    const btn=$('#rd');btn.disabled=true;round++;
    say('👦 Your turn! Read the word.');await sleep(500);busy=false;
    const r1=await runChallenge(kidPool[rnd(kidPool.length)]);
    say('👨 Dad\'s turn! Read the sentence.');await sleep(500);
    const r2=await runChallenge(dadPool[rnd(dadPool.length)]);busy=true;
    const ok1=r1.wrong<=1,ok2=r2.wrong<=1;let dmg=0,txt='';
    if(ok1){dmg+=1+Math.floor(statOf(p,'atk')/40);fxShoot(kp,boss,kl.el);boss.play&&0;await sleep(350)}
    if(ok2){dmg+=2+Math.floor(statOf(ally,'atk')/40);fxShoot(dp,boss,al.el);await sleep(350)}
    const combo=r1.wrong===0&&r2.wrong===0;if(combo){dmg+=3;txt='COMBO! 🌟 ';fxHit(boss,true);beep('evo')}
    addTrain(p,'atk',ok1?.6:.2);if(ally!==p)addTrain(ally,'atk',ok2?.6:.2);
    if(dmg>0){bHP-=dmg;boss.classList.add('hit');fxHit(boss,combo);beep('win');say(`${txt}Boss −${dmg} 💥`);await sleep(700);boss.classList.remove('hit')}
    if(bHP>0&&!(ok1&&ok2)){tHP--;kp.classList.add('hit');dp.classList.add('hit');beep('bad');say('The boss hit the team! 😣');await sleep(700);kp.classList.remove('hit');dp.classList.remove('hit')}
    else if(bHP>0&&dmg===0){say('…')}
    hud();if(bHP<=0||tHP<=0)return done();btn.disabled=false;say('Ready for the next round?')};
  });
  const win=bHP<=0;busy=false;
  if(win){S.coins+=15;S.balls.red+=2;S.balls.blue+=1;let egg=Math.random()<.35;if(egg)S.eggs.push(newEgg(RARITY[1]));
    addTrain(p,'atk',3);if(ally!==p)addTrain(ally,'def',3);save();beep('win');
    const s=modal(`<div class="h2">🎉 Team victory!</div><p>+15 🪙 · +2 🔴 · +1 🔵${egg?' · 💎 Rare gem!':''}</p><div id="rb"></div>`);
    const b=h('<button class="btn">Yay!</button>');b.onclick=async()=>{closeLayer();const r=gainXP(p,30);if(r.evolved)await showEvolve(p,r.from);if(ally!==p)gainXP(ally,20);go('together')};$('#rb',s).appendChild(b)}
  else{S.coins+=3;save();beep('bad');const s=modal(`<div class="h2">Good try! 💪</div><p>Practice more and try again together!<br>+3 🪙</p><div id="rb"></div>`);
    const b=h('<button class="btn">OK</button>');b.onclick=()=>{closeLayer();go('together')};$('#rb',s).appendChild(b)}
}
