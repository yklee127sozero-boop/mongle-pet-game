/* ---------- 🏡 홈 = 몬스터의 집 (돌보기 + 메뉴) ---------- */
/* 그림이 assets/care/{id}.png 로 들어오면 자동으로 쓰고, 없으면 이모지로 보여줘요 */
function cicon(id,emoji,px){px=px||30;return `<img class="ci" style="width:${px}px;height:${px}px" src="assets/care/${id}.png" alt="" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'ce',textContent:'${emoji}'}))">`}
function ic(n,px){return `<img class="ic-img" style="width:${px||24}px;height:${px||24}px" src="${A('assets/ui/nav_'+n+'.png')}" alt="" onerror="this.remove()">`}
let HT=0;
const EMO={pet:{active:'🥰',sleepy:'😌',prank:'😜',shy:'😳'},eat:{active:'😋',sleepy:'😋',prank:'😝',shy:'😊'},play:{active:'🤩',sleepy:'🥱',prank:'😝',shy:'😊'},bath:{active:'🫧',sleepy:'😌',prank:'💦',shy:'😊'},clean:{active:'✨',sleepy:'✨',prank:'✨',shy:'✨'},full:{active:'😅',sleepy:'😴',prank:'🤭',shy:'🙈'}};
function home(){
  const m=main(),p=activePet();clearInterval(HT);
  if(!p){m.innerHTML=`<div class="empty-home"><img class="henry" src="assets/world/hero_boy_down_2.png" alt=""><div class="box card"><div class="h2">Welcome!</div><p>You have ${S.eggs.length} gem${S.eggs.length===1?'':'s'}.<br>Read words aloud to awaken one!</p><button class="btn" data-go="eggs">${ic('gems',26)} Go to Gems</button></div></div>`;return}
  const L=lineOf(p.line),c=careOf(p),P=persOf(p),hs=homeS(),nextLv=STAGE_LV[p.stage];
  const G5=[['food','🍖','Hungry','#ff9f43'],['joy','😊','Happy','#ff7fa8'],['clean','🫧','Clean','#4fb4e8'],['energy','⚡','Energy','#f5c400'],['bond','💗','Bond','#ef5b8c']];
  m.innerHTML=`<div class="scene" id="scene">
   <div class="tray" id="tray">
    <button data-a="feed"><i>${cicon('c_food','🍎')}</i>Food</button><button data-a="snack"><i>${cicon('c_snack','🍪')}</i>Snack</button>
    <button data-a="bath"><i>${cicon('c_bath','🧼')}</i>Bath</button><button data-a="play"><i>${cicon('c_play','⚽')}</i>Play</button><button data-a="sleep"><i>${cicon('c_sleep','💡')}</i>Sleep</button></div>
   <div class="sc-mid">
    <div class="sc-top"><div class="row" style="gap:8px;width:100%"><span id="pn">${nameTag({name:L.names[p.stage-1],el:L.el,lv:p.lv,stage:p.stage,rarity:p.rarity,size:'m'})}</span><span class="pers" title="${PERS[P].ko}">${PERS[P].e} ${PERS[P].n}</span></div>
     <div class="xp"><div class="bar"><i id="xpb"></i></div><small id="xpt"></small></div>
     <div class="gauges">${G5.map(g=>`<div class="gg" id="g-${g[0]}" title="${g[2]}"><b>${g[1]}</b><div class="bar"><i style="background:${g[3]}"></i></div></div>`).join('')}</div></div>
    <div class="sc-stage" id="stg"><div class="decor" id="decor"></div><div id="poops"></div>
     <img class="henry" src="assets/world/hero_boy_down_2.png" alt="" onerror="this.remove()">
     <div id="pm"><div class="thought" id="tb"></div><div class="emo" id="emo"></div></div>
     <div class="pop" id="pop"></div></div>
   </div>
   <div class="sc-right">
    <button class="btn explore" data-go="world"><img class="bi" src="assets/world/hero_boy_down_2.png" alt="">Explore the World!</button>
    <div class="r2"><button class="btn b2" data-go="study">${ic('study',28)}Study</button><button class="btn b2" data-go="battle">${ic('battle',28)}Battle</button></div>
    <div class="r3"><button class="chip" data-go="hunt"><img src="${A('assets/balls/ball_red.png')}" alt="">Shop</button><button class="chip" data-go="maze">Maze</button><button class="chip" data-go="together"><img src="assets/world/hero_boy_down_2.png" alt="">Dad</button><button class="chip" id="hs">${cicon('c_house','🏠',22)}House</button></div>
   </div><div class="night" id="night"><span>Z</span><span>z</span><span>z</span></div></div>`;
  const pm=$('#pm'),stg=$('#stg'),mon=monsterEl(p.line,p.stage,190);pm.insertBefore(mon,pm.firstChild);
  const pers=P,emo=(k)=>{const e=$('#emo');e.textContent=(EMO[k]||EMO.eat)[pers];e.classList.remove('on');void e.offsetWidth;e.classList.add('on')};
  const react=(cls)=>{mon.classList.remove('r-eat','r-love','r-play','r-bath','r-shy');void mon.offsetWidth;mon.classList.add(cls);setTimeout(()=>mon.classList.remove(cls),1100)};
  const hearts=(n,big)=>{const q=pm.getBoundingClientRect(),r=stg.getBoundingClientRect();for(let i=0;i<(n||1);i++){const h1=document.createElement('div');h1.className='heart';h1.innerHTML=cicon('c_heart','💗',26);h1.style.left=(q.left-r.left+q.width*(.3+Math.random()*.4))+'px';h1.style.top=(q.top-r.top+q.height*.2)+'px';h1.style.setProperty('--dx',(Math.random()*60-30)+'px');h1.style.animationDelay=(i*.12)+'s';stg.appendChild(h1);setTimeout(()=>h1.remove(),1300)}};
  function hud(){
    G5.forEach(g=>{const v=Math.round(c[g[0]]),e=$('#g-'+g[0]);if(!e)return;e.querySelector('.bar i').style.width=v+'%';e.classList.toggle('low',v<35&&g[0]!=='bond')});
    $('#xpb').style.width=(p.xp/need(p.lv)*100)+'%';$('#xpt').textContent=`Lv.${p.lv} · XP ${p.xp}/${need(p.lv)}${nextLv?` · Next form: Lv.${nextLv}`:' · Final form!'}`;
    const tb=$('#tb');let t='';if(c.sleep)t='💤';else if(c.poop>0)t='💩';else if(c.food<35)t='🍖';else if(c.clean<35)t='🫧';else if(c.energy<30)t='💤';else if(c.joy<35)t='😢';
    tb.textContent=t;tb.style.display=t?'flex':'none';$('#scene').classList.toggle('sleeping',!!c.sleep);mon.classList.toggle('sleep',!!c.sleep);
    const pp=$('#poops');pp.innerHTML='';const POS=[[10,18],[72,14],[40,6]];for(let i=0;i<c.poop;i++){const b=document.createElement('button');b.className='poop';b.style.left=POS[i][0]+'%';b.style.bottom=POS[i][1]+'%';b.innerHTML=cicon('c_poop','💩',34);b.onclick=()=>clean(b);pp.appendChild(b)}
    document.querySelectorAll('#tray button').forEach(b=>b.classList.toggle('on',(b.dataset.a==='sleep'&&c.sleep)||b.dataset.a===mode));
  }
  const DEC={l:'left:1%;bottom:3%',l2:'left:1%;bottom:27%',l3:'left:1%;bottom:51%',r:'right:1%;bottom:3%',r2:'right:1%;bottom:27%',r3:'right:1%;bottom:51%',w1:'left:22%;top:2%',w2:'left:46%;top:1%',w3:'right:18%;top:3%'};
  $('#decor').innerHTML=HOUSE.filter(x=>hs.items.includes(x.id)).map(x=>x.slot==='f'?`<div class="rug"></div>`:`<span class="dc" style="${DEC[x.slot]||''}" title="${x.w}">${cicon('h_'+x.id,x.e,34)}</span>`).join('');
  let mode='';
  const save2=()=>{c.t=Date.now();save();hud()};
  async function clean(b){if(b.dataset.done)return;b.dataset.done=1;b.classList.add('gone');beep('ok');Speech.speak('Clean');c.poop=Math.max(0,c.poop-1);c.clean=Math.min(100,c.clean+10);c.joy=Math.min(100,c.joy+3);emo('clean');hearts(1);bondUp(p,1);save2();await careXp(p,'poop');hud()}
  /* 쓰다듬기: 머리를 문지르거나 콕 */
  let rub=0,down=null,travel=0,last=null,lastTap=0;pm.addEventListener('dragstart',e=>e.preventDefault());
  pm.addEventListener('pointerdown',e=>{if(mode==='bath')return;down=true;travel=0;rub=0;last=[e.clientX,e.clientY];pm.setPointerCapture&&pm.setPointerCapture(e.pointerId)});
  pm.addEventListener('pointermove',e=>{if(!down||!last)return;const d=Math.hypot(e.clientX-last[0],e.clientY-last[1]);travel+=d;rub+=d;last=[e.clientX,e.clientY];
    if(rub>150){rub=0;stroke()}});
  const end=()=>{if(!down)return;down=false;if(travel<12)tap()};pm.addEventListener('pointerup',end);pm.addEventListener('pointercancel',()=>{down=false});
  async function stroke(){
    if(c.sleep)return;beep('tap');emo('pet');react(P==='shy'?'r-shy':'r-love');hearts(P==='shy'?1:2);c.joy=Math.min(100,c.joy+3);bondUp(p,1);save2();
    await careXp(p,'pet',c.bond<100);hud()}
  function tap(){
    if(c.sleep){toast('Shh… sleeping 😴');return}
    const now=Date.now();if(now-lastTap<500)return;lastTap=now;beep('ok');
    const w=c.poop>0?'Poop':c.food<35?'Hungry':c.clean<35?'Dirty':c.energy<30?'Sleepy':c.joy<45?'Sad':'Happy';
    Speech.speak(c.poop>0||c.food<35||c.clean<35||c.energy<30||c.joy<45?w:L.names[p.stage-1]);react('r-love');emo(c.joy<45?'full':'pet');hearts(1);bondUp(p,.5);c.t=Date.now();save();hud();
    if(c.poop>0)toast('💩 Tap the poop to clean!');else if(c.food<35)toast('🍖 Hungry! Give food');else toast('🔊 '+L.names[p.stage-1])}
  /* 팝업 트레이 (음식/간식/장난감) */
  const pop=$('#pop');
  function closePop(){pop.innerHTML='';pop.classList.remove('on')}
  function openPop(kind){
    if(c.sleep){toast('Shh… sleeping 😴');return}
    const list=kind==='feed'?FOODS:kind==='snack'?SNACKS:TOYS.filter(t=>hs.toys.includes(t.id));
    pop.innerHTML=list.map(it=>`<button class="pi" data-id="${it.id}"><i>${cicon('i_'+it.id,it.e,38)}</i><small>${it.w}${kind==='snack'?' ×'+(hs.stock[it.id]||0):''}</small>${(kind==='feed'&&favFood(p).id===it.id)||(kind==='play'&&favToy(p).id===it.id)?'<em>💗</em>':''}</button>`).join('');
    pop.classList.add('on');
    pop.querySelectorAll('.pi').forEach(b=>{const it=list.find(x=>x.id===b.dataset.id);
      if(kind==='play'){b.onclick=()=>playWith(it);return}
      b.onpointerdown=e=>dragItem(e,it,kind)})}
  function dragItem(ev,it,kind){
    ev.preventDefault();const g=document.createElement('div');g.className='ghost';g.innerHTML=cicon('i_'+it.id,it.e,48);document.body.appendChild(g);
    let moved=0;const sx=ev.clientX,sy=ev.clientY,mv=e=>{moved=Math.max(moved,Math.hypot(e.clientX-sx,e.clientY-sy));g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'};mv(ev);
    const up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);g.remove();
      const r=mon.getBoundingClientRect(),hit=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;
      if(hit||moved<10)eat(it,kind);else toast('Drag it to the mouth! 👄')};
    addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)}
  async function eat(it,kind){
    if(busy)return;const fav=kind==='feed'&&favFood(p).id===it.id;
    if(kind==='snack'){if((hs.stock[it.id]||0)<=0){toast('No more! Buy some in House 🏠');return}}
    if(kind==='feed'&&c.food>=92){Speech.speak('Full');emo('full');react('r-shy');toast('😅 Full!');return}
    const needXp=kind==='feed'?c.food<85:c.joy<90;
    if(kind==='snack')hs.stock[it.id]--;
    c.food=Math.min(100,c.food+(it.food||0)+(fav?6:0));c.joy=Math.min(100,c.joy+(it.joy||0)+(fav?8:0));
    mode='';closePop();beep('coin');Speech.speak(it.w);react('r-eat');emo('eat');hearts(fav?3:1);bondUp(p,fav?2:1);
    if(kind==='feed'&&Math.random()<.45)setTimeout(()=>{if(document.querySelector('#scene')&&c.poop<3){c.poop++;c.clean=Math.max(25,c.clean-6);save();hud()}},14000);
    save2();await careXp(p,kind==='feed'?'feed':'snack',needXp);hud()}
  async function playWith(it){
    if(c.sleep)return;if(c.energy<25){Speech.speak('Sleepy');emo('full');toast('💤 Too tired. Let it sleep!');return}
    const fav=favToy(p).id===it.id,needXp=c.energy>=30&&c.joy<92;
    c.energy=Math.max(25,c.energy-12);c.joy=Math.min(100,c.joy+16+(fav?12:0));
    mode='';closePop();beep('coin');Speech.speak(it.w);react('r-play');emo('play');hearts(fav?3:2);bondUp(p,fav?2:1);
    const t=document.createElement('div');t.className='toyfx';t.innerHTML=cicon('i_'+it.id,it.e,44);stg.appendChild(t);setTimeout(()=>t.remove(),1100);
    save2();await careXp(p,'play',needXp);hud()}
  /* 목욕: 비누를 몬스터 위에서 문지르기 */
  let soap=null;
  function startBath(){
    if(c.sleep){toast('Shh… sleeping 😴');return}
    const startClean=c.clean;mode='bath';closePop();hud();toast('🧼 Rub the soap on your monster!');Speech.speak('Bath time');
    soap=document.createElement('div');soap.className='soap';soap.innerHTML=cicon('c_soap','🧼',54);stg.appendChild(soap);
    const r0=stg.getBoundingClientRect();soap.style.left=(r0.width*.2)+'px';soap.style.top=(r0.height*.4)+'px';
    let acc=0,on=false,lp=null;
    soap.onpointerdown=e=>{on=true;lp=[e.clientX,e.clientY];soap.setPointerCapture(e.pointerId);e.preventDefault()};
    soap.onpointermove=e=>{if(!on)return;const r=stg.getBoundingClientRect();soap.style.left=(e.clientX-r.left)+'px';soap.style.top=(e.clientY-r.top)+'px';
      const q=mon.getBoundingClientRect();if(e.clientX>q.left&&e.clientX<q.right&&e.clientY>q.top&&e.clientY<q.bottom){acc+=Math.hypot(e.clientX-lp[0],e.clientY-lp[1]);
        if(acc>36){acc-=36;bubble(e.clientX-r.left,e.clientY-r.top);c.clean=Math.min(100,c.clean+4);hud();beep('tap');react('r-bath');
          if(c.clean>=100){on=false;finishBath(startClean)}}}lp=[e.clientX,e.clientY]};
    soap.onpointerup=soap.onpointercancel=()=>{on=false}}
  function bubble(x,y){const b=document.createElement('div');b.className='bub';b.style.left=(x+Math.random()*30-15)+'px';b.style.top=(y+Math.random()*20-10)+'px';b.style.setProperty('--s',(10+Math.random()*16)+'px');stg.appendChild(b);setTimeout(()=>b.remove(),1100)}
  async function finishBath(startClean){
    if(soap){soap.remove();soap=null}mode='';c.clean=100;c.joy=Math.min(100,c.joy+6);beep('win');Speech.speak('Clean');emo('bath');hearts(3);for(let i=0;i<8;i++)setTimeout(()=>bubble(stg.clientWidth*.5,stg.clientHeight*.45),i*60);
    bondUp(p,1);save2();await careXp(p,'bath',startClean<85);hud()}
  /* 잠재우기: 조명 끄기 */
  let sleepT=0,sleepE=0;
  function toggleSleep(){
    if(!c.sleep){if(c.energy>=95){toast('Not sleepy yet 😄');return}closePop();mode='';c.sleep=true;sleepT=Date.now();sleepE=c.energy;Speech.speak('Sleep');beep('tap');save2();startSleepLoop()}
    else{c.sleep=false;Speech.speak('Good morning');beep('ok');const long=Date.now()-sleepT>=6000&&sleepE<80;save2();if(long)careXp(p,'sleep').then(hud)}}
  function startSleepLoop(){clearInterval(HT);HT=setInterval(()=>{if(!document.querySelector('#scene')){clearInterval(HT);return}if(!c.sleep){clearInterval(HT);return}c.energy=Math.min(100,c.energy+2);c.t=Date.now();hud();if(c.energy>=100&&!sleepT){}},2000)}
  if(c.sleep)startSleepLoop();
  /* 트레이 버튼 */
  document.querySelectorAll('#tray button').forEach(b=>b.onclick=()=>{const a=b.dataset.a;beep('tap');
    if(mode==='bath'&&a!=='bath'){if(soap){soap.remove();soap=null}mode=''}
    if(a==='sleep'){mode='';closePop();toggleSleep();hud();return}
    if(a==='bath'){if(mode==='bath'){if(soap){soap.remove();soap=null}mode='';hud()}else startBath();return}
    if(mode===a){mode='';closePop();hud();return}mode=a;openPop(a);hud()});
  $('#hs').onclick=houseShop;
  hud();
}
/* ---------- 🏠 집 꾸미기 & 간식/장난감 사기 ---------- */
function houseShop(){
  const hs=homeS();
  const paint=()=>{
    const s=modal(`<div class="h2">House Shop</div><div class="row" style="justify-content:center;margin-bottom:6px">${COINIMG?'<img class="coinimg" src="assets/ui/coin.png" alt="">':'🪙'} <b>${S.coins}</b></div><div class="shop" id="hsl"></div><button class="btn g" id="hx">Done</button>`);
    const add=(e,id,name,cost,owned,note,fn)=>{const b=h(`<button class="shopi ${owned?'own':''}"><i>${cicon(id,e,40)}</i><b>${name}</b><small>${owned?'✔ Yours':note||''}${owned?'':' · 🪙 '+cost}</small></button>`);
      b.onclick=()=>{if(owned){toast(name+' ✔');return}if(S.coins<cost){toast('Not enough coins 🪙');beep('bad');return}S.coins-=cost;fn();save();beep('win');Speech.speak(name);$('#coins').innerHTML=(COINIMG?'<img class="coinimg" src="assets/ui/coin.png" alt="">':'🪙')+' '+S.coins;paint()};$('#hsl',s).appendChild(b)};
    SNACKS.forEach(x=>add(x.e,'i_'+x.id,x.w+' ×1',x.cost,false,'have '+(hs.stock[x.id]||0),()=>{hs.stock[x.id]=(hs.stock[x.id]||0)+1}));
    TOYS.filter(x=>x.cost>0).forEach(x=>add(x.e,'i_'+x.id,x.w,x.cost,hs.toys.includes(x.id),'new toy',()=>hs.toys.push(x.id)));
    HOUSE.forEach(x=>add(x.e,'h_'+x.id,x.w,x.cost,hs.items.includes(x.id),'decor',()=>hs.items.push(x.id)));
    $('#hx',s).onclick=()=>{closeLayer();go('home')}};
  paint()}
