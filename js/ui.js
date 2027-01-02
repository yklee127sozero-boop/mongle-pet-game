/* 공통 UI: 몬스터/알 그리기, 토스트, 효과음, 문제 패널(읽기 챌린지) */
const $=(s,r)=>(r||document).querySelector(s);
function h(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1800)}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* 효과음 (WebAudio 합성) */
let AC;
function sfxNote(t,f,d,o){o=o||{};const a=AC.createOscillator(),g=AC.createGain();a.type=o.type||'triangle';a.frequency.setValueAtTime(f,t);if(o.to)a.frequency.exponentialRampToValueAtTime(o.to,t+d);
  const v=o.v||.12;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+d);a.connect(g);g.connect(AC.__dest||AC.destination);a.start(t);a.stop(t+d+.02)}
function sfxNoise(t,d,v,fq){const n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1)*(1-i/n);
  const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=fq||1200;const g=AC.createGain();g.gain.value=v||.15;s.connect(f);f.connect(g);g.connect(AC.__dest||AC.destination);s.start(t)}
const SFX={
  ok:t=>{sfxNote(t,660,.09);sfxNote(t+.08,990,.16)},
  bad:t=>{sfxNote(t,300,.22,{type:'sawtooth',to:160,v:.08})},
  tap:t=>{sfxNote(t,820,.05,{type:'sine'})},
  win:t=>{[523,659,784,1047].forEach((f,i)=>sfxNote(t+i*.1,f,i>2?.3:.12))},
  evo:t=>{[392,523,659,784,1047,1319].forEach((f,i)=>sfxNote(t+i*.11,f,i>4?.4:.14,{type:'sine',v:.13}));sfxNote(t+.2,2093,.5,{type:'sine',v:.04})},
  throw:t=>{sfxNote(t,300,.35,{type:'sine',to:900,v:.1});sfxNoise(t,.3,.08,2500)},
  wobble:t=>{sfxNote(t,180,.09,{type:'square',v:.07});sfxNote(t+.09,140,.12,{type:'square',v:.06})},
  catch:t=>{[784,988,1175,1568].forEach((f,i)=>sfxNote(t+i*.09,f,.2,{type:'sine',v:.13}));sfxNote(t+.4,2349,.5,{type:'sine',v:.05})},
  escape:t=>{sfxNote(t,700,.3,{type:'sine',to:200,v:.1})},
  chest:t=>{sfxNote(t,220,.12,{type:'square',v:.07});sfxNote(t+.12,330,.12,{type:'square',v:.07});[659,880,1175,1568].forEach((f,i)=>sfxNote(t+.28+i*.07,f,.22,{type:'sine',v:.11}))},
  coin:t=>{sfxNote(t,1319,.07,{type:'square',v:.06});sfxNote(t+.07,1760,.22,{type:'square',v:.06})},
  hit:t=>{sfxNoise(t,.16,.22,900);sfxNote(t,200,.14,{type:'sine',to:60,v:.16})},
  hurt:t=>{sfxNoise(t,.14,.16,500);sfxNote(t,240,.2,{type:'sawtooth',to:90,v:.07})},
  zap:t=>{for(let i=0;i<5;i++)sfxNote(t+i*.04,900+(i%2)*700,.05,{type:'square',v:.06})},
  gem:t=>{[1047,1568,2093].forEach((f,i)=>sfxNote(t+i*.08,f,.3,{type:'sine',v:.09}))},
  step:t=>{sfxNoise(t,.05,.05,400)},
  encounter:t=>{[392,392,523].forEach((f,i)=>sfxNote(t+i*.09,f,.09,{type:'square',v:.07}));sfxNote(t+.3,784,.3,{type:'square',v:.07})}
};
function beep(k){if(!S.settings.sound)return;try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();const mg=AC.createGain();mg.connect(AC.destination);window.__sfxGain=mg;AC.__dest=mg}if(AC.state==='suspended')AC.resume();if(window.__sfxGain)window.__sfxGain.gain.value=S.settings.sv==null?1:S.settings.sv;(SFX[k]||SFX.tap)(AC.currentTime)}catch(e){}}

/* 몬스터 (이미지가 있으면 사용, 없으면 임시 그림) */
const imgOK={},framesOK={};
/* 프레임 애니메이션: assets/frames/{line}_s{n}_{1..6}.png 가 있으면 자동으로 재생 (대기 4 + 공격 2) */
function attachFrames(d,im,key){
  if(framesOK[key]===false)return;const srcs=[1,2,3,4,5,6].map(n=>`assets/frames/${key}_${n}.png`);
  const t=new Image();t.onerror=()=>{framesOK[key]=false};
  t.onload=()=>{framesOK[key]=true;srcs.slice(1).forEach(s=>{new Image().src=s});
    let k=0,lock=0;const seq=[0,1,2,1];
    const iv=setInterval(()=>{if(!d.isConnected){if(d._seen){clearInterval(iv)}return}d._seen=1;if(lock)return;
      if(Math.random()<.07){im.src=srcs[3];lock=1;setTimeout(()=>lock=0,140);return}k=(k+1)%4;im.src=srcs[seq[k]]},240);
    d.play=kind=>{if(kind==='atk'){lock=1;im.src=srcs[4];setTimeout(()=>{im.src=srcs[5]},150);setTimeout(()=>lock=0,400)}
      else if(kind==='hit'){lock=1;im.src=srcs[3];setTimeout(()=>lock=0,450)}}};
  t.src=srcs[0]}
/* 이펙트 도우미 (fx.js 필요) */
function fxPos(n){const q=n.getBoundingClientRect();return [q.left+q.width/2,q.top+q.height/2]}
function fxShoot(a,b,el,cb){if(typeof FX==='undefined'){cb&&cb();return}const A=fxPos(a),B=fxPos(b);FX.shoot(el,A[0]+20,A[1]-10,B[0],B[1],cb,.3)}
function fxHit(n,big){if(typeof FX==='undefined')return;const p=fxPos(n);FX.hit(p[0],p[1],big)}
function fxAt(n,name){if(typeof FX==='undefined')return;const p=fxPos(n);FX[name]&&FX[name](p[0],p[1])}
function monsterEl(lineId,stage,px,opts){
  opts=opts||{};const L=lineOf(lineId),el=ELEMENTS[L.el],d=document.createElement('div');
  d.className='mon'+(opts.sil?' sil':'');d.style.setProperty('--px',px+'px');d.style.setProperty('--ec',el.color);
  const ph=()=>{d.innerHTML=`<div class="ph s${stage}"><span class="el">${el.icon}</span><i class="ey l"></i><i class="ey r"></i><i class="mo"></i></div>`};
  const path=`assets/monsters/${lineId}_s${stage}.png`;
  if(imgOK[path]===false)ph();else{const im=new Image();im.alt=L.names[stage-1];im.src=path;im.onerror=()=>{imgOK[path]=false;ph()};im.onload=()=>{imgOK[path]=true};d.appendChild(im);if(!opts.sil)attachFrames(d,im,lineId+'_s'+stage)}
  return d}
function eggEl(el,rarity,px,wob){
  const e=ELEMENTS[el],d=document.createElement('div');d.className='egg '+rarity+(wob?' wob':'');d.style.setProperty('--px',px+'px');d.style.setProperty('--ec',e.color);
  const path=`assets/gems/gem_${el}.png`;
  const ph=()=>{d.innerHTML=`<div class="eb">${e.icon}</div>`};
  if(imgOK[path]===false)ph();else{const im=new Image();im.src=path;im.onerror=()=>{imgOK[path]=false;ph()};im.onload=()=>{imgOK[path]=true};d.appendChild(im)}
  return d}


const A=p=>(window.__A&&window.__A[p])||p;   // 단일 파일 빌드에서는 그림이 파일 안에 들어 있어요
/* ===== 이름표 (속성 배지 + 이름 + Lv + 진화 점) ===== */
function elBadge(el,px){
  const e=ELEMENTS[el];px=px||34;
  return `<span class="elb" style="--ec:${e.color};--bp:${px}px"><img src="${A(`assets/gems/gem_${el}.png`)}" alt="${e.name}" onerror="this.replaceWith(document.createTextNode('${e.icon}'))"></span>`}
/* o: {name, el, lv, stage, rarity, size:'s'|'m'|'l', side:'left'|'right'} */
function nameTag(o){
  const e=ELEMENTS[o.el],r=o.rarity&&o.rarity!=='common'?rarOf(o.rarity):null,sz=o.size||'m';
  const pips=o.stage?`<span class="pips">${[1,2,3,4].map(i=>`<i class="${i<=o.stage?'on':''}"></i>`).join('')}</span>`:'';
  return `<div class="ntag ${sz} ${o.side==='right'?'rt':''}" style="--ec:${e.color}">${elBadge(o.el,sz==='l'?46:sz==='s'?28:36)}
   <div class="nt"><div class="nm">${o.name}</div><div class="sb"><span class="en">${e.name}</span>${o.lv?`<span class="lv">Lv.${o.lv}</span>`:''}${pips}</div></div>${r?`<span class="rr" style="--rc:${r.color}">${r.name}</span>`:''}</div>`}

function ballImg(k,px){const e=BALLS[k].e;return `<img class="bimg" style="width:${px}px;height:${px}px" src="${A(`assets/balls/ball_${k}.png`)}" alt="${BALLS[k].name}" onerror="this.outerHTML='<span style=\\'font-size:${Math.round(px*.85)}px\\'>${e}</span>'">`}

/* 모달/시트 */
function modal(html){const l=$('#layer');l.className='on mid';l.innerHTML=`<div class="sheet">${html}</div>`;return l.firstChild}
function closeLayer(){const l=$('#layer');l.className='';l.style.backgroundImage='';l.innerHTML=''}

/* ★ 읽기 챌린지: 그림+단어를 보고 소리 내어 읽기 (음성 인식) → 2번 틀리면 골라 누르기로 전환 */
function runChallenge(item,host,opts){opts=opts||{};return new Promise(resolve0=>{
  window.BGMHOLD=true;try{if(BGM)BGM.volume=0}catch(e){}
  const resolve=v=>{const l0=$('#layer');if(l0){l0.classList.remove('scene');l0.style.backgroundImage=''}window.BGMHOLD=false;try{applyVol()}catch(e){}resolve0(v)};
  const layer=host||$('#layer');if(!host){layer.className='on';if(item.bg){layer.classList.add('scene');layer.style.backgroundImage=`url(assets/scenes/${item.bg}.jpg)`}}const closeIt=()=>{host?(host.innerHTML=''):closeLayer()};
  const target=tg(item);let wrong=0,mode='speak';
  const kara=!host;
  layer.innerHTML=kara
   ?`<div class="sheet kara ${item.bg?'sc':''}">${opts.x?'<button class="cx" id="cx" aria-label="close"></button>':''}<div class="pic">${picHTML(item)}</div><div class="kbar"><div class="kp"><div class="word ${target.length>12?'long':''}" id="cw"></div><div class="ko">${S.settings.ko?item.ko:''}</div><div class="heard" id="heard"></div><div class="msg" id="cm"></div></div><div id="ca"></div></div></div>`
   :`<div class="sheet"><div class="pic">${picHTML(item)}</div><div class="word ${target.length>12?'long':''}" id="cw"></div><div class="ko">${S.settings.ko?item.ko:''}</div><div class="msg" id="cm"></div><div class="heard" id="heard"></div><div id="ca"></div></div>`;
  const cx=$('#cx',layer);if(cx)cx.onclick=()=>{if(window.__chal)window.__chal.abort()};
  const nw=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9' ]/g,' ').split(/\s+/).filter(Boolean);
  const words=()=>nw(target);
  const paint=(heardTxt)=>{const hs=new Set(nw(heardTxt||''));const el=$('#cw',layer);if(!el)return;el.innerHTML=target.split(/(\s+)/).map(w=>/^\s+$/.test(w)?w:`<span class="kw${hs.has(nw(w)[0])?' hit':''}">${w}</span>`).join('')};
  const msg=t=>{const m=$('#cm',layer);if(m)m.textContent=t};
  const showWord=()=>{if(mode==='speak')paint('');else $('#cw',layer).textContent='❓'};
  let fin=false;function finish(){if(fin)return;fin=true;beep('ok');paint(target);msg('Great! ⭐');noteStat(item,wrong===0);const sh=layer.firstChild;setTimeout(()=>{if(layer.firstChild===sh)closeIt();resolve({wrong,mode})},800)}
  window.__chal={abort:()=>{if(!fin){fin=true;lid++;closeIt();resolve({wrong:99,mode,aborted:true})}}};
  const sheetEl=layer.firstChild;let lid=0;
  const setHeard=(t,c)=>{const b=$('#heard',layer);if(b){b.textContent=t;b.className='heard '+c}};
  const showBtn=()=>{const b=$('#bm',layer);if(b)b.style.display=''};
  async function autoListen(){
    if(!Speech.supported||!S.settings.speech){showBtn();return}if(fin)return;const my=++lid;
    for(let n=0;n<4;n++){
      if(fin||my!==lid||layer.firstChild!==sheetEl||mode!=='speak')return;
      const ls=$('#ls',layer);if(ls)ls.classList.add('on');msg('Your turn! Say it 🎤');setHeard('🎤 Listening…','');
      const r=await Speech.listen(6000,t=>{const b=$('#heard',layer);if(b){b.textContent='👂 '+t+' …';b.className='heard hi'}paint(t);return Speech.match(item,[t])});
      if(ls)ls.classList.remove('on');
      if(fin||my!==lid||layer.firstChild!==sheetEl)return;
      if(r.ok&&Speech.match(item,r.alts)){setHeard('✅ '+r.alts[0],'ok');finish();return}
      if(r.error&&!/no-speech|nospeech|aborted/.test(r.error)){msg('Mic is off — tap ✅ after you read it!');showBtn();return}
      paint('');wrong++;if(r.ok){beep('bad');setHeard('❌ I heard “'+r.alts[0]+'”','no');msg('Try again!');await sleep(1200)}else setHeard('… no sound heard','no')
    }
    msg('Tap ✅ when you are done!');showBtn();
  }
  function draw(){
    showWord();const ca=$('#ca',layer);
    if(mode==='speak'){
      ca.innerHTML=kara?'<div class="listen" id="ls"></div><div class="kctl"><button class="kbtn lis" id="bl">Listen again</button><button class="kbtn ok" id="bm">✅ I said it!</button></div>':'<div class="listen" id="ls">🎤</div><div class="kctl"><button class="btn g" id="bl" style="font-size:14px;padding:8px">🔊 Listen again</button><button class="btn gr" id="bm" style="font-size:14px;padding:8px">✅ I said it!</button></div>';
      $('#bl',layer).onclick=()=>{Speech.speak(target,.8,()=>autoListen())};
      const bm=$('#bm',layer);bm.onclick=()=>finish();if(Speech.supported&&S.settings.speech)bm.style.display='none';
    }else{
      const pool=item.s?SENTENCES:ALL_WORDS.filter(x=>x.w),
            opts=shuffle([item,...shuffle(pool.filter(x=>x!==item)).slice(0,2)]);
      ca.innerHTML=(kara?'<div class="kctl"><button class="kbtn lis" id="bl">Listen</button></div>':'<div class="kctl"><button class="btn g" id="bl">🔊 Listen</button></div>')+'<div class="opts" id="op"></div>';
      $('#bl',layer).onclick=()=>Speech.speak(target);
      opts.forEach(o=>{const t=tg(o),b=h(`<button class="opt">${t}</button>`);
        b.onclick=()=>{if(o===item){b.classList.add('good');finish()}else{b.classList.add('bad');wrong++;beep('bad');msg('Try again!')}};$('#op',layer).appendChild(b)});
    }
  }
  draw();Speech.speak(target,.8,()=>autoListen());
})}

/* ---------- 앱 안 영어 글자 배우기: 탭하면 읽어주고, 꾹 누르면 우리말 뜻 ---------- */
const UIKO={'Attack':'공격','Study':'공부','Battle':'배틀','Gems':'보석','Free daily gem':'매일 공짜 보석','Random gem':'랜덤 보석','Get a gem':'보석 얻기','Tap to awaken':'눌러서 깨우기','It awakened':'깨어났어요','Dex':'도감','Setup':'설정','Home':'홈','Explore the World':'세상 탐험','Explore':'탐험','Shop':'상점','Maze':'미로','Run away':'도망가기','Listen':'듣기','Say it':'말해 보기','Yay':'야호','Stage clear':'스테이지 클리어','You win':'이겼어요','Good try':'잘했어요','It hatched':'부화했어요','Gotcha':'잡았다','Evolution':'진화','Talent':'재능','Critical':'치명타','Blocked':'막았어요','Hit':'명중','Ouch':'아야','A wild monster appeared':'야생 몬스터가 나타났어요','Super effective':'효과가 굉장했어요','Tough enemy':'강한 상대예요','You got':'얻었어요','Catch':'잡기','Training':'훈련','Monster Dex':'몬스터 도감','My Monsters':'내 몬스터','My balls':'내 볼','Red ball':'빨간 볼','Blue ball':'파란 볼','Gold ball':'금색 볼','Free daily egg':'매일 공짜 알','Random egg':'랜덤 알','Tap to hatch':'눌러서 부화','Get an egg':'알 얻기','Open chests to win balls':'상자를 열어 볼을 받아요','Best talent':'가장 좋은 재능','English Monsters':'영어 몬스터','Animal Land':'동물 나라','Color Park':'색깔 공원','Yummy Town':'맛있는 마을','Number Hill':'숫자 언덕','Body Beach':'몸 해변','Go Go Road':'고고 길','Talk Tower':'말하기 탑','Engmon Words':'잉몬 단어','Engmon Town':'잉몬 마을','Fire Land':'불의 땅','Sun Desert':'태양 사막','Spark Hills':'번개 언덕','Windy Peaks':'바람 봉우리','Green Forest':'초록 숲','Blue Lake':'푸른 호수','Moon Woods':'달빛 숲','Rocky Valley':'바위 계곡','Wall':'벽','Great':'잘했어요'};
function uiClean(t){return (t||'').replace(/[^\x20-\x7EáéíóúñüÁÉÍÓÚÑÜ]/g,' ').replace(/[!?.…×+\-\d\/]/g,' ').replace(/\s+/g,' ').trim()}
function uiKo(t){let c=uiClean(t);if(typeof isES==='function'&&isES()){const e=esRev()[c];if(e)c=e}if(UIKO[c])return UIKO[c];let best='';for(const k in UIKO)if(c.includes(k)&&k.length>best.length)best=k;return best?UIKO[best]:''}
function narrate(t){if(S.settings.read===false)return;const c=uiClean(t);if(c.length>1&&/[A-Za-z]/.test(c)&&!(S.settings.speech&&false))Speech.speak(c)}
(function(){
  let timer=0,lp=false;const SEL='.h2,p,.msg,.word,small,b,#title,.ko,.sub,.names';
  document.addEventListener('pointerdown',e=>{if(S.settings.read===false)return;const el=e.target.closest('button,.tile,.btn');if(!el||el.closest('#layer .sheet #ca'))return;
    clearTimeout(timer);timer=setTimeout(()=>{const c=uiClean(el.textContent);if(!c)return;lp=true;Speech.speak(c);const k=uiKo(el.textContent);toast('🔊 '+c+(k?' — '+k:''))},650)},true);
  const stop=()=>clearTimeout(timer);document.addEventListener('pointerup',stop,true);document.addEventListener('pointercancel',stop,true);document.addEventListener('pointermove',e=>{if(Math.abs(e.movementX)+Math.abs(e.movementY)>6)stop()},true);
  document.addEventListener('click',e=>{
    if(lp){lp=false;e.preventDefault();e.stopPropagation();return}
    if(S.settings.read===false||e.target.closest('button,.tile,.btn,canvas,input,#nav'))return;
    const el=e.target.closest(SEL);if(!el||el.closest('#layer #ca'))return;const c=uiClean(el.textContent);
    if(c.length>1&&/[A-Za-z]/.test(c)){Speech.speak(c);const k=uiKo(el.textContent);if(k)toast('🔊 '+c+' — '+k)}},true);
})();

/* 배경음악 */
let BGM;const bgmOn=()=>S.settings.music!==false;
function bgmStart(){if(!bgmOn())return;try{if(!BGM){BGM=new Audio(A('assets/audio/meadow.mp3'));BGM.loop=true;BGM.volume=S.settings.mv==null?.28:S.settings.mv}BGM.play().catch(()=>{})}catch(e){}}
function bgmStop(){try{BGM&&BGM.pause()}catch(e){}}
document.addEventListener('visibilitychange',()=>{document.hidden?bgmStop():(window.__bgmGo&&bgmStart())});
/* 자동재생: 먼저 시도하고, 브라우저가 막으면 첫 터치에서 시작 */
window.__bgmGo=1;
(()=>{let tried=false;const go=()=>{if(BGM&&!BGM.paused)return;bgmStart()};
  window.addEventListener('load',()=>setTimeout(go,50));
  const first=()=>{if(!tried){tried=true;go()}};
  ['pointerdown','touchend','keydown','click'].forEach(e=>document.addEventListener(e,()=>{if(!BGM||BGM.paused)go()},{passive:true}));})();
