/* FX: 캔버스 파티클 이펙트 엔진 (이미지 0장, 코드만) */
const FX=(()=>{
  const TAU=Math.PI*2,R=(a,b)=>a+Math.random()*(b-a),P=[],B=[],RG=[];let cv,cx,W=0,H=0,raf=0,shakeEl=null,flashEl=null;
  const EL={fire:['#ff3b1d','#ff9a1f','#ffe14d'],water:['#1e7bff','#4cc9ff','#d8f6ff'],electric:['#ffe600','#fff7a0','#ffffff'],
    wind:['#b8ffe0','#e8fff4','#ffffff'],nature:['#2fbf4a','#8be05a','#e4ff9a'],earth:['#8a5a2b','#c08a4a','#e6c590'],
    sun:['#ffb300','#ffe066','#fffbe0'],moon:['#7b5cff','#b9a6ff','#eae6ff']};
  function init(canvas,opt={}){cv=canvas;cx=cv.getContext('2d');shakeEl=opt.shake||null;flashEl=opt.flash||null;resize();addEventListener('resize',resize);if(!raf)raf=requestAnimationFrame(tick)}
  function resize(){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
  function p(o){P.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,drag:1,life:1,t:0,s:6,s1:0,c:'#fff',sh:'c',rot:0,vr:0,add:true,a:1},o));if(P.length>900)P.shift()}
  function shake(px=8,ms=300){if(!shakeEl)return;const t0=performance.now();(function f(){const e=performance.now()-t0;if(e>=ms){shakeEl.style.transform='';return}const k=1-e/ms;shakeEl.style.transform=`translate(${R(-px,px)*k}px,${R(-px,px)*k}px)`;requestAnimationFrame(f)})()}
  function flash(col='#fff',ms=350,a=.8){if(!flashEl)return;flashEl.style.transition='none';flashEl.style.background=col;flashEl.style.opacity=a;requestAnimationFrame(()=>{flashEl.style.transition=`opacity ${ms}ms`;flashEl.style.opacity=0})}
  function ring(x,y,col,r1=90,life=.5,w=5){RG.push({x,y,col,r:6,r1,life,t:0,w})}
  /* 속성별 투사체 머리/꼬리 */
  function trail(el,x,y){const c=EL[el]||EL.fire;
    if(el==='fire')p({x,y,vx:R(-20,20),vy:R(-60,-10),life:R(.3,.5),s:R(9,16),s1:0,c:c[R(0,3)|0]});
    else if(el==='water')p({x,y,vx:R(-30,30),vy:R(-10,50),g:300,life:R(.3,.5),s:R(5,9),s1:2,c:c[R(0,3)|0]});
    else if(el==='electric')p({x,y,vx:R(-60,60),vy:R(-60,60),life:R(.12,.25),s:R(2,4),s1:0,c:c[R(0,3)|0],sh:'l'});
    else if(el==='wind')p({x,y,vx:R(-40,40),vy:R(-40,40),life:R(.3,.5),s:R(8,14),s1:0,c:c[1],sh:'r',a:.5});
    else if(el==='nature')p({x,y,vx:R(-50,50),vy:R(-50,50),life:R(.5,.8),s:R(6,10),s1:0,c:c[R(0,3)|0],sh:'leaf',rot:R(0,TAU),vr:R(-8,8),add:false});
    else if(el==='earth')p({x,y,vx:R(-40,40),vy:R(-50,0),g:500,life:R(.4,.7),s:R(5,9),s1:3,c:c[R(0,3)|0],sh:'sq',rot:R(0,TAU),vr:R(-10,10),add:false});
    else if(el==='sun')p({x,y,vx:R(-50,50),vy:R(-50,50),life:R(.3,.6),s:R(3,7),s1:0,c:c[R(0,3)|0],sh:'star'});
    else p({x,y,vx:R(-30,30),vy:R(-30,30),life:R(.4,.7),s:R(4,8),s1:0,c:c[R(0,3)|0],sh:'star'})}
  /* burst: 명중 폭발 */
  function burst(el,x,y,n=36,pw=1){const c=EL[el]||EL.fire;
    for(let i=0;i<n;i++){const a=R(0,TAU),v=R(80,300)*pw;
      const o={x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.92,life:R(.4,.9),s:R(4,10),s1:0,c:c[R(0,3)|0]};
      if(el==='water'){o.g=500;o.s1=2;o.drag=.98}
      if(el==='fire'){o.vy-=90;o.s=R(8,16)}
      if(el==='electric'){o.sh='l';o.life=R(.15,.4);o.s=R(2,4);o.vx*=1.4;o.vy*=1.4}
      if(el==='nature'){o.sh='leaf';o.add=false;o.g=120;o.rot=R(0,TAU);o.vr=R(-9,9);o.life=R(.7,1.2);o.s=R(7,12)}
      if(el==='earth'){o.sh='sq';o.add=false;o.g=700;o.rot=R(0,TAU);o.vr=R(-10,10);o.s=R(6,12);o.s1=3}
      if(el==='wind'){o.sh='r';o.a=.5;o.s=R(10,22);o.s1=0}
      if(el==='sun'||el==='moon'){o.sh='star';o.s=R(6,12)}
      p(o)}
    ring(x,y,c[1],110*pw,.45,6);if(el==='electric'||el==='fire')ring(x,y,c[2],60*pw,.3,3)}
  /* 번개 줄기 */
  function bolt(x0,y0,x1,y1,col='#fff7a0',life=.28){const pts=[[x0,y0]],n=9;
    for(let i=1;i<n;i++){const t=i/n;pts.push([x0+(x1-x0)*t+R(-22,22),y0+(y1-y0)*t+R(-22,22)])}pts.push([x1,y1]);B.push({pts,col,life,t:0})}
  /* 투사체 날리기 */
  function shoot(el,x0,y0,x1,y1,cb,dur=.5){const s={el,x:x0,y:y0,x0,y0,x1,y1,dur,t:0,cb};
    if(el==='electric'){bolt(x0,y0,x1,y1);bolt(x0,y0,x1,y1,'#fff',.2);setTimeout(()=>{burst(el,x1,y1,30);shake(8,250);cb&&cb()},120);return}
    if(el==='earth'){s.arc=-110}if(el==='water'){s.arc=-60}
    s.live=true;pj.push(s)}
  const pj=[];
  /* 상태 이펙트 */
  function hit(x,y,big){burst('fire',x,y,big?34:18,big?1.2:.7);for(let i=0;i<10;i++){const a=R(0,TAU);p({x,y,vx:Math.cos(a)*R(200,420),vy:Math.sin(a)*R(200,420),drag:.85,life:.25,s:R(2,4),c:'#fff',sh:'l'})}
    ring(x,y,'#fff',big?120:80,.25,big?9:6);shake(big?14:8,big?380:250);flash('#fff',160,.35)}
  function heal(x,y){for(let i=0;i<22;i++)p({x:x+R(-50,50),y:y+R(-10,60),vy:R(-110,-40),vx:R(-12,12),life:R(.9,1.5),s:R(6,11),c:['#7dffb1','#c9ffe0','#fff'][R(0,3)|0],sh:'plus'});ring(x,y+30,'#7dffb1',90,.7,4)}
  function levelup(x,y){ring(x,y+50,'#ffe066',130,.7,6);ring(x,y+50,'#fff',80,.5,3);for(let i=0;i<30;i++)p({x:x+R(-60,60),y:y+R(20,70),vy:R(-260,-100),vx:R(-20,20),g:120,life:R(.8,1.3),s:R(6,12),c:['#ffe066','#fff3b0','#ffffff'][R(0,3)|0],sh:'star'})}
  function evolve(x,y,done){let k=0;const iv=setInterval(()=>{k++;for(let i=0;i<4;i++){const a=R(0,TAU),r=R(140,220);p({x:x+Math.cos(a)*r,y:y+Math.sin(a)*r,vx:-Math.cos(a)*r*1.6,vy:-Math.sin(a)*r*1.6,life:.6,s:R(4,9),c:['#fff','#ffe9a8','#b9e3ff'][R(0,3)|0],sh:'star',drag:1})}
      if(k%6===0)ring(x,y,'#fff',200,.6,3);if(k>=26){clearInterval(iv);flash('#fff',900,1);setTimeout(()=>{done&&done();ring(x,y,'#ffe066',240,.8,10);ring(x,y,'#fff',160,.6,6);for(let i=0;i<70;i++){const a=R(0,TAU),v=R(120,420);p({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,drag:.93,life:R(.8,1.5),s:R(5,12),c:['#ffe066','#fff','#ffb3d9','#9ad7ff'][R(0,4)|0],sh:'star'})}shake(10,400)},120)}},45)}
  function catchStars(x,y){for(let i=0;i<26;i++){const a=R(0,TAU),v=R(90,260);p({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,g:260,drag:.97,life:R(.8,1.4),s:R(7,13),c:['#ffe066','#ff8fb3','#8fd3ff','#b6ff8f'][R(0,4)|0],sh:'star'})}ring(x,y,'#ffe066',120,.6,5)}
  function confetti(){for(let i=0;i<70;i++)p({x:R(0,W),y:R(-40,0),vx:R(-50,50),vy:R(80,200),g:60,life:R(1.6,2.6),s:R(6,10),c:['#ff5c8a','#ffd166','#06d6a0','#4cc9f0','#b388ff'][R(0,5)|0],sh:'sq',rot:R(0,TAU),vr:R(-9,9),add:false})}
  function coins(x,y){for(let i=0;i<14;i++)p({x,y,vx:R(-120,120),vy:R(-380,-200),g:900,life:1.1,s:R(8,12),c:'#ffd23f',sh:'coin',add:false,rot:R(0,TAU),vr:R(-12,12)})}
  function sleepZ(x,y){p({x,y,vx:R(10,24),vy:-28,life:2,s:18,c:'#bcd0ff',sh:'z',add:false})}
  function draw1(q,k){const a=q.a*Math.min(1,(1-k)*2.2),sz=q.s+(q.s1-q.s)*k+(q.s1===0?0:0),s=q.s1===0?q.s*(1-k):q.s+(q.s1-q.s)*k;
    cx.globalAlpha=Math.max(0,a);cx.fillStyle=q.c;cx.strokeStyle=q.c;cx.save();cx.translate(q.x,q.y);cx.rotate(q.rot);
    switch(q.sh){
      case'c':cx.beginPath();cx.arc(0,0,Math.max(.1,s),0,TAU);cx.fill();break;
      case'sq':cx.fillRect(-s/2,-s/2,s,s*.7);break;
      case'l':cx.lineWidth=Math.max(1,s*.6);cx.lineCap='round';cx.beginPath();cx.moveTo(0,0);cx.lineTo(-q.vx*.04,-q.vy*.04);cx.stroke();break;
      case'r':cx.lineWidth=2;cx.beginPath();cx.arc(0,0,Math.max(.1,s),0,TAU*.7);cx.stroke();break;
      case'leaf':cx.beginPath();cx.ellipse(0,0,s,s*.45,0,0,TAU);cx.fill();break;
      case'star':cx.beginPath();for(let i=0;i<8;i++){const rr=i%2?s*.4:s;cx.lineTo(Math.cos(i*Math.PI/4-Math.PI/2)*rr,Math.sin(i*Math.PI/4-Math.PI/2)*rr)}cx.closePath();cx.fill();break;
      case'plus':cx.fillRect(-s/2,-s/6,s,s/3);cx.fillRect(-s/6,-s/2,s/3,s);break;
      case'coin':cx.scale(1,Math.abs(Math.cos(q.rot)));cx.beginPath();cx.arc(0,0,s,0,TAU);cx.fill();cx.strokeStyle='#b8860b';cx.lineWidth=2;cx.stroke();break;
      case'z':cx.font='900 '+s+'px system-ui';cx.fillText('Z',0,0);break}
    cx.restore()}
  let last=0;
  function tick(now){raf=requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000||.016);last=now;cx.clearRect(0,0,W,H);
    /* 투사체 */
    for(let i=pj.length-1;i>=0;i--){const s=pj[i];s.t+=dt;const k=Math.min(1,s.t/s.dur);s.x=s.x0+(s.x1-s.x0)*k;s.y=s.y0+(s.y1-s.y0)*k+(s.arc?s.arc*Math.sin(k*Math.PI):0);
      for(let j=0;j<3;j++)trail(s.el,s.x+R(-4,4),s.y+R(-4,4));
      /* 머리 */
      const c=EL[s.el]||EL.fire,g=cx.createRadialGradient(s.x,s.y,2,s.x,s.y,26);g.addColorStop(0,c[2]);g.addColorStop(.4,c[1]);g.addColorStop(1,'rgba(255,255,255,0)');
      cx.globalCompositeOperation='lighter';cx.globalAlpha=1;cx.fillStyle=g;cx.beginPath();cx.arc(s.x,s.y,26,0,TAU);cx.fill();cx.globalCompositeOperation='source-over';
      if(k>=1){pj.splice(i,1);burst(s.el,s.x1,s.y1,40);shake(10,300);s.cb&&s.cb()}}
    /* 번개 */
    for(let i=B.length-1;i>=0;i--){const b=B[i];b.t+=dt;if(b.t>b.life){B.splice(i,1);continue}
      cx.globalCompositeOperation='lighter';cx.globalAlpha=1-b.t/b.life;cx.strokeStyle=b.col;cx.lineCap='round';cx.lineJoin='round';
      for(const [w,al] of [[10,.25],[4,1]]){cx.lineWidth=w;cx.globalAlpha=(1-b.t/b.life)*al;cx.beginPath();b.pts.forEach(([x,y],j)=>j?cx.lineTo(x,y):cx.moveTo(x,y));cx.stroke()}cx.globalCompositeOperation='source-over'}
    /* 링 */
    for(let i=RG.length-1;i>=0;i--){const r=RG[i];r.t+=dt;const k=r.t/r.life;if(k>=1){RG.splice(i,1);continue}
      cx.globalCompositeOperation='lighter';cx.globalAlpha=1-k;cx.strokeStyle=r.col;cx.lineWidth=r.w*(1-k)+1;cx.beginPath();cx.arc(r.x,r.y,r.r+(r.r1-r.r)*(1-Math.pow(1-k,3)),0,TAU);cx.stroke();cx.globalCompositeOperation='source-over'}
    /* 파티클 */
    for(let i=P.length-1;i>=0;i--){const q=P[i];q.t+=dt;const k=q.t/q.life;if(k>=1){P.splice(i,1);continue}
      q.vy+=q.g*dt;q.vx*=Math.pow(q.drag,dt*60);q.vy*=Math.pow(q.drag,dt*60);q.x+=q.vx*dt;q.y+=q.vy*dt;q.rot+=q.vr*dt;
      cx.globalCompositeOperation=q.add?'lighter':'source-over';draw1(q,k)}
    cx.globalAlpha=1;cx.globalCompositeOperation='source-over'}
  return {init,shoot,burst,hit,heal,levelup,evolve,catchStars,confetti,coins,sleepZ,flash,shake,ring,bolt,EL}
})();
