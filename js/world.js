/* ---------- 🗺️ 넓은 2D 월드: 걸어 다니며 야생 몬스터를 만나고, 🎁 상자에서 볼을 얻어요 ---------- */
const WSIZE=64,WT=44,WC=WSIZE>>1;               // 맵 크기, 타일 크기(px), 중심(마을)
const BIOMES=['fire','sun','electric','wind','nature','water','moon','earth'];   // 마을 둘레 8방향
const BIO={
  fire:{g:'#f0b892',g2:'#e6a27a',blk:['🌋','🪨'],dec:'🔥',n:'Fire Land'},
  sun:{g:'#ffe6a0',g2:'#ffd984',blk:['🌴','🪨'],dec:'🌻',n:'Sun Desert'},
  electric:{g:'#f6ec9a',g2:'#eedd76',blk:['🗻','🪨'],dec:'⚡',n:'Spark Hills'},
  wind:{g:'#dcf3ea',g2:'#c8e8dc',blk:['🌲','🗻'],dec:'🍃',n:'Windy Peaks'},
  nature:{g:'#aee592',g2:'#97d67c',blk:['🌳','🌲'],dec:'🌸',n:'Green Forest'},
  water:{g:'#a7dcec',g2:'#8fcfe2',blk:['🌊','🌴'],dec:'🐚',n:'Blue Lake'},
  moon:{g:'#d2c8f2',g2:'#beb2e8',blk:['🌲','🪨'],dec:'🍄',n:'Moon Woods'},
  earth:{g:'#dcc08e',g2:'#cdae78',blk:['🪨','🌵'],dec:'💎',n:'Rocky Valley'}
};
const TILE={GRASS:0,TALL:1,BLOCK:2,PATH:3,CHEST:4,SHOP:5,HOUSE:6};
let WMAP=null;
function wrng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function biomeAt(x,y){const a=Math.atan2(y-WC,x-WC);return BIOMES[((Math.floor((a+Math.PI)/(Math.PI*2)*8))%8+8)%8]}
function buildWorld(){
  const R=wrng(20270101),t=[],bio=[],deco=[];
  const n=(x,y)=>Math.sin(x*.55)*Math.cos(y*.47)+Math.sin((x+y)*.31)*.8+Math.cos((x-y)*.23)*.6;
  for(let y=0;y<WSIZE;y++){t[y]=[];bio[y]=[];deco[y]=[];for(let x=0;x<WSIZE;x++){
    const b=biomeAt(x,y),d=Math.hypot(x-WC,y-WC);bio[y][x]=b;let k=TILE.GRASS,dc='';
    const edge=x<1||y<1||x>=WSIZE-1||y>=WSIZE-1;
    const road=(Math.abs(x-WC)<=1||Math.abs(y-WC)<=1)&&d<WC-2;              // 십자 길 (각 구역으로 가는 길)
    if(edge)k=TILE.BLOCK;
    else if(d<6)k=TILE.GRASS;                                               // 마을 광장
    else if(road)k=TILE.PATH;
    else{const v=n(x,y),r=R();
      if(v>1.15&&R()<.85)k=TILE.TALL;                                        // 풀숲 = 몬스터 출몰
      else if(r<.11)k=TILE.BLOCK;
      else if(r<.15)dc=BIO[b].dec}
    t[y][x]=k;deco[y][x]=k===TILE.BLOCK?BIO[b].blk[(x*7+y*3)%2]:dc}}
  t[WC-3][WC]=TILE.SHOP;t[WC-3][WC-2]=TILE.HOUSE;t[WC-3][WC+2]=TILE.HOUSE;
  for(let y=WC-4;y<=WC+4;y++)for(let x=WC-4;x<=WC+4;x++)if(t[y][x]===TILE.BLOCK)t[y][x]=TILE.GRASS;
  t[WC-3][WC]=TILE.SHOP;t[WC-3][WC-2]=TILE.HOUSE;t[WC-3][WC+2]=TILE.HOUSE;
  // 상자: 각 구역에 흩뿌리기
  const chests=[];let tries=0;while(chests.length<40&&tries++<4000){const x=2+Math.floor(R()*(WSIZE-4)),y=2+Math.floor(R()*(WSIZE-4));
    if(Math.hypot(x-WC,y-WC)>8&&t[y][x]===TILE.GRASS&&!deco[y][x]){t[y][x]=TILE.CHEST;chests.push(y*WSIZE+x)}}
  return {t,bio,deco,chests}}
function wDay(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function wState(){if(!S.world)S.world={x:WC,y:WC+2,day:wDay(),opened:[],steps:0};
  if(S.world.day!==wDay()){S.world.day=wDay();S.world.opened=[]}     // 상자는 매일 새로 채워져요
  return S.world}

let WLOOP=0;
function world(){
  if(!WMAP)WMAP=buildWorld();const M=WMAP,W=wState(),m=main();
  m.innerHTML=`<div class="card" style="padding:8px"><div class="row" style="margin-bottom:6px"><b id="wb"></b><span class="sp"></span><span id="wbl"></span></div>
   <canvas id="wc" style="width:100%;height:min(56vh,480px);border-radius:14px;display:block;touch-action:none"></canvas>
   <div id="dp" style="display:grid;grid-template-columns:repeat(3,64px);grid-template-rows:repeat(2,58px);gap:6px;justify-content:center;margin-top:8px">
    <span></span><button class="tile dpb" data-d="up">⬆️</button><span></span>
    <button class="tile dpb" data-d="left">⬅️</button><button class="tile dpb" data-d="down">⬇️</button><button class="tile dpb" data-d="right">➡️</button></div>
   <small>🎁 Open chests to win balls! Walk in tall grass to meet wild monsters.</small></div>`;
  const cv=$('#wc'),cx=cv.getContext('2d'),dpr=Math.min(devicePixelRatio||1,2);
  function fit(){const r=cv.getBoundingClientRect();cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr)}fit();
  const DIR={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};let held=null,stepT=0,from=[W.x,W.y],moving=false,face=1;
  const press=(d,on)=>{if(on)held=d;else if(held===d)held=null};
  m.querySelectorAll('#dp button').forEach(b=>{const d=b.dataset.d;
    b.onpointerdown=e=>{e.preventDefault();press(d,true);b.setPointerCapture&&b.setPointerCapture(e.pointerId)};
    b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>press(d,false)});
  // 화면 드래그로도 이동 (조이스틱 느낌)
  let dragO=null;cv.onpointerdown=e=>{dragO=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};
  cv.onpointermove=e=>{if(!dragO)return;const dx=e.clientX-dragO[0],dy=e.clientY-dragO[1];
    if(Math.hypot(dx,dy)<14){held=null;return}held=Math.abs(dx)>Math.abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')};
  cv.onpointerup=cv.onpointercancel=()=>{dragO=null;held=null};
  const key=e=>{const d={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(d){e.preventDefault();press(d,e.type==='keydown')}};
  addEventListener('keydown',key);addEventListener('keyup',key);
  // 동행 몬스터 (활성 펫)
  const pet=activePet(),pl=pet&&lineOf(pet.line),petImg=new Image();if(pet)petImg.src=`assets/monsters/${pet.line}_s${pet.stage}.png`;
  let trail=[[W.x,W.y]];
  const solid=(x,y)=>x<0||y<0||x>=WSIZE||y>=WSIZE||M.t[y][x]===TILE.BLOCK||M.t[y][x]===TILE.SHOP||M.t[y][x]===TILE.HOUSE;
  const opened=()=>new Set(W.opened);
  const hud=()=>{const b=M.bio[W.y][W.x],e=ELEMENTS[b];$('#wb').textContent=Math.hypot(W.x-WC,W.y-WC)<7?'🏘️ Engmon Town':(e?e.icon:'')+' '+BIO[b].n;
    $('#wbl').textContent=Object.keys(BALLS).map(k=>BALLS[k].e+S.balls[k]).join('  ')+'  🎁'+(M.chests.length-W.opened.length)};hud();
  async function arrive(){
    const tt=M.t[W.y][W.x],id=W.y*WSIZE+W.x;W.steps++;hud();save();
    if(tt===TILE.CHEST&&!W.opened.includes(id)){held=null;await openChest(id);return}
    const near=[[0,-1],[0,1],[-1,0],[1,0]].some(([dx,dy])=>M.t[W.y+dy]&&M.t[W.y+dy][W.x+dx]===TILE.SHOP);
    if(near){held=null;toast('🏪 Shop');go('hunt');return}
    if(tt===TILE.TALL&&Math.random()<.17){held=null;wild()}}
  async function openChest(id){busy=true;
    const item=shuffle(ALL_WORDS.filter(x=>x.w))[0];W.opened.push(id);save();
    busy=false;const r=await runChallenge(item);busy=true;
    const roll=Math.random(),k=roll<.7?'red':roll<.95?'blue':'gold',n=k==='red'?2+rnd(2):1,coin=5+rnd(10);
    S.balls[k]+=n;S.coins+=coin;save();beep('evo');
    const s=modal(`<div class="h2">🎁 You got!</div><div class="word long">${BALLS[k].e} ${BALLS[k].name} ball ×${n}</div><div class="ko">🪙 +${coin}</div><div id="cb"></div>`);
    const b=h('<button class="btn">Yay!</button>');b.onclick=()=>{closeLayer();busy=false;go('world')};$('#cb',s).appendChild(b);}
  function wild(){
    if(Object.values(S.balls).every(x=>x<=0)){toast('A wild monster! 😢 No balls — open 🎁 chests!');return}
    encBack='world';encounter(M.bio[W.y][W.x])}
  // 렌더링
  function draw(now){
    const w=cv.width,hgt=cv.height,T=WT*dpr*(Math.min(w,hgt*.8)/(9*WT*dpr)>0?1:1);
    const px=(from[0]+(W.x-from[0])*Math.min(1,stepT))*1,py=(from[1]+(W.y-from[1])*Math.min(1,stepT))*1;
    const ox=px*T+T/2-w/2,oy=py*T+T/2-hgt/2;cx.clearRect(0,0,w,hgt);cx.textAlign='center';cx.textBaseline='middle';
    const x0=Math.max(0,Math.floor(ox/T)),x1=Math.min(WSIZE-1,Math.ceil((ox+w)/T)),y0=Math.max(0,Math.floor(oy/T)),y1=Math.min(WSIZE-1,Math.ceil((oy+hgt)/T));
    const op=opened();
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const b=M.bio[y][x],k=M.t[y][x],X=x*T-ox,Y=y*T-oy;
      const plaza=Math.hypot(x-WC,y-WC)<7;cx.fillStyle=plaza?'#bfe8a4':BIO[b].g;cx.fillRect(X,Y,T+1,T+1);if((x+y)%2){cx.fillStyle='rgba(0,0,0,.045)';cx.fillRect(X,Y,T+1,T+1)}cx.fillStyle='#000';
      if(k===TILE.PATH){cx.fillStyle='#e8d5b0';cx.fillRect(X,Y,T+1,T+1);cx.fillStyle='#dcc69a';cx.fillRect(X+T*.3,Y+T*.3,T*.12,T*.12);cx.fillStyle='#000'}
      if(k===TILE.TALL){cx.fillStyle='rgba(40,140,60,.38)';cx.fillRect(X+2,Y+2,T-4,T-4);cx.fillStyle='#000';cx.font=`${T*.6}px serif`;cx.fillText('🌿',X+T/2,Y+T/2+1)}
      else if(k===TILE.BLOCK||M.deco[y][x]){cx.font=`${T*.78}px serif`;cx.fillText(M.deco[y][x],X+T/2,Y+T/2+2)}
      if(k===TILE.CHEST){cx.font=`${T*.7}px serif`;cx.globalAlpha=op.has(y*WSIZE+x)?.3:1;cx.fillText(op.has(y*WSIZE+x)?'📭':'🎁',X+T/2,Y+T/2+2+(op.has(y*WSIZE+x)?0:Math.sin(now/260+x)*2));cx.globalAlpha=1}
      if(k===TILE.SHOP||k===TILE.HOUSE){cx.font=`${T*.95}px serif`;cx.fillText(k===TILE.SHOP?'🏪':'🏠',X+T/2,Y+T/2)}}
    // 동행 몬스터 → 주인공
    const tr=trail.length>1?trail[trail.length-2]:[W.x,W.y];
    const sc=T*1.05;
    const same=tr[0]===W.x&&tr[1]===W.y&&!moving,shx=same?-T*.55:0;
    if(pet&&petImg.complete&&petImg.naturalWidth){const bob=Math.sin(now/180)*T*.04;cx.drawImage(petImg,tr[0]*T-ox+T/2-sc/2+shx,tr[1]*T-oy+T-sc*.98+bob,sc,sc)}
    else if(pet){cx.font=`${T*.7}px serif`;cx.fillText(ELEMENTS[pl.el].icon,tr[0]*T-ox+T/2+shx,tr[1]*T-oy+T/2)}
    cx.fillStyle='#000';cx.font=`${T*.9}px serif`;cx.save();cx.translate(px*T-ox+T/2,py*T-oy+T/2-(moving?Math.abs(Math.sin(stepT*Math.PI))*T*.12:0));cx.scale(face,1);cx.fillText('🧒',0,0);cx.restore();
    cx.fillStyle='#000'}
  let last=performance.now();
  (function loop(now){
    if(screen!=='world'||!cv.isConnected){removeEventListener('keydown',key);removeEventListener('keyup',key);return}
    WLOOP=requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;
    if(moving){stepT+=dt/.16;if(stepT>=1){stepT=1;moving=false;from=[W.x,W.y];arrive()}}
    else if(held&&!busy&&!$('#layer').className){const d=DIR[held],nx=W.x+d[0],ny=W.y+d[1];if(d[0])face=d[0]<0?-1:1;
      if(!solid(nx,ny)){from=[W.x,W.y];W.x=nx;W.y=ny;stepT=0;moving=true;trail.push([from[0],from[1]]);if(trail.length>3)trail.shift()}}
    draw(now)})(performance.now());
}
