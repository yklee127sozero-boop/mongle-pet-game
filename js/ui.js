/* 공통 UI: 몬스터/알 그리기, 토스트, 효과음, 문제 패널(읽기 챌린지) */
const $=(s,r)=>(r||document).querySelector(s);
function h(html){const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),1800)}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};

/* 효과음 */
let AC;function beep(k){if(!S.settings.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const seq={ok:[[660,.08],[990,.14]],bad:[[260,.18]],win:[[523,.1],[659,.1],[784,.1],[1047,.22]],tap:[[800,.04]],evo:[[392,.12],[523,.12],[659,.12],[784,.12],[1047,.3]]}[k]||[];
  let t=AC.currentTime;for(const [f,d] of seq){const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d);t+=d*.9}}catch(e){}}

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
  const path=`assets/eggs/egg_${el}.png`;
  const ph=()=>{d.innerHTML=`<div class="eb">${e.icon}</div>`};
  if(imgOK[path]===false)ph();else{const im=new Image();im.src=path;im.onerror=()=>{imgOK[path]=false;ph()};im.onload=()=>{imgOK[path]=true};d.appendChild(im)}
  return d}

/* 모달/시트 */
function modal(html){const l=$('#layer');l.className='on mid';l.innerHTML=`<div class="sheet">${html}</div>`;return l.firstChild}
function closeLayer(){const l=$('#layer');l.className='';l.innerHTML=''}

/* ★ 읽기 챌린지: 그림+단어를 보고 소리 내어 읽기 (음성 인식) → 2번 틀리면 골라 누르기로 전환 */
function runChallenge(item){return new Promise(resolve=>{
  const layer=$('#layer');layer.className='on';
  const target=item.s||item.w;let wrong=0,mode=(Speech.supported&&S.settings.speech)?'speak':'pick';
  layer.innerHTML=`<div class="sheet"><div class="pic">${item.e}</div><div class="word ${target.length>12?'long':''}" id="cw"></div><div class="ko">${S.settings.ko?item.ko:''}</div><div class="msg" id="cm"></div><div id="ca"></div></div>`;
  const msg=t=>{const m=$('#cm');if(m)m.textContent=t};
  const showWord=()=>{$('#cw').textContent=mode==='speak'?target:'❓'};
  function finish(){beep('ok');$('#cw').textContent=target;msg('Great! ⭐');noteStat(item,wrong===0);setTimeout(()=>{closeLayer();resolve({wrong,mode})},800)}
  function draw(){
    showWord();const ca=$('#ca');
    if(mode==='speak'){
      ca.innerHTML='<button class="btn g" id="bl">🔊 Listen</button><button class="btn mic" id="bm">🎤 Say it!</button>';
      $('#bl').onclick=()=>Speech.speak(target);
      $('#bm').onclick=async()=>{const b=$('#bm');b.classList.add('on');msg('Listening…');const r=await Speech.listen();b.classList.remove('on');
        if(r.ok&&Speech.match(item,r.alts)){finish();return}
        wrong++;beep('bad');
        if(wrong>=2||/not-allowed|service/.test(r.error||'')){mode='pick';msg('Tap the right one!');draw()}else msg(r.ok?'Try again!':'I could not hear. Try again!')};
    }else{
      const pool=item.s?WORLDS.find(w=>w.id==='talk').items:ALL_WORDS.filter(x=>x.w),
            opts=shuffle([item,...shuffle(pool.filter(x=>x!==item)).slice(0,2)]);
      ca.innerHTML='<button class="btn g" id="bl">🔊 Listen</button><div class="opts" id="op"></div>';
      $('#bl').onclick=()=>Speech.speak(target);
      opts.forEach(o=>{const t=o.s||o.w,b=h(`<button class="opt">${t}</button>`);
        b.onclick=()=>{if(o===item){b.classList.add('good');finish()}else{b.classList.add('bad');wrong++;beep('bad');msg('Try again!')}};$('#op').appendChild(b)});
    }
  }
  Speech.speak(target);draw();
})}
