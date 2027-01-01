/* AnimSprite: PNG 한 장을 메쉬 변형(WebGL)으로 움직이게 해요.
   - 불꽃/밝은 노란색 부분은 자동으로 일렁임(색으로 마스크 계산)
   - 꼬리는 계열별 설정(SPR_TAIL)으로 좌우 흔들림
   - 몸 전체: 숨쉬기, 통통 튀기, 공격, 맞기, 잠자기 */
const SPR_TAIL={ // c=꼬리 중심, b=꼬리 뿌리(회전축), r=영향 반경 (0~1 좌표)
  fire1_s1:{c:[.86,.5],b:[.77,.68],r:.3},fire1_s2:{c:[.82,.38],b:[.67,.63],r:.36},
  fire1_s3:{c:[.82,.35],b:[.66,.6],r:.36},fire1_s4:{c:[.82,.35],b:[.68,.62],r:.36}
};
const AnimSprite=(()=>{
  const GX=28,GY=28,list=new Set();let raf=0;
  const VS=`attribute vec2 a_pos;attribute float a_wf;attribute float a_wt;
  uniform float u_t,u_fl,u_tl,u_rot;uniform vec2 u_base,u_off,u_scale;varying vec2 v_uv;
  void main(){vec2 p=a_pos;float ang=sin(u_t*2.6)*0.11*a_wt*u_tl;vec2 d=p-u_base;float c=cos(ang),s=sin(ang);
   p=u_base+vec2(d.x*c-d.y*s,d.x*s+d.y*c);
   p.x+=sin(u_t*9.0+p.y*20.0+p.x*7.0)*0.007*a_wf*u_fl;p.y+=(cos(u_t*11.0+p.x*16.0)*0.005-0.003)*a_wf*u_fl;
   vec2 q=(p-vec2(.5,1.))*u_scale*0.82;float cr=cos(u_rot),sr=sin(u_rot);q=vec2(q.x*cr-q.y*sr,q.x*sr+q.y*cr);q+=vec2(.5,.96)+u_off;
   v_uv=a_pos;gl_Position=vec4(q.x*2.-1.,1.-q.y*2.,0.,1.);}`;
  const FS=`precision mediump float;uniform sampler2D u_tex;uniform vec4 u_tint;varying vec2 v_uv;
   void main(){vec4 c=texture2D(u_tex,v_uv);c.rgb=mix(c.rgb,u_tint.rgb*c.a,u_tint.a);gl_FragColor=c;}`;
  const sm=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  function shader(gl,type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s}
  function weights(img,cfg){ // 꼭짓점마다 불꽃 가중치/꼬리 가중치 계산
    const R=96,c=document.createElement('canvas');c.width=c.height=R;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0,R,R);
    let d;try{d=x.getImageData(0,0,R,R).data}catch(e){d=new Uint8ClampedArray(R*R*4)}const fl=new Float32Array(R*R);
    for(let i=0;i<R*R;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2],a=d[i*4+3]/255;
      fl[i]=a*sm(115,175,g)*(1-sm(110,165,b))*(r>195?1:0)}
    const wf=[],wt=[];
    for(let j=0;j<=GY;j++)for(let i=0;i<=GX;i++){
      let s=0,n=0;const cx=Math.round(i/GX*(R-1)),cy=Math.round(j/GY*(R-1));
      for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){const X=cx+dx,Y=cy+dy;if(X<0||Y<0||X>=R||Y>=R)continue;s+=fl[Y*R+X];n++}
      wf.push(Math.min(1,(s/n)*2.2));
      let w=0;if(cfg){const u=i/GX,v=j/GY,dist=Math.hypot(u-cfg.c[0],v-cfg.c[1]);w=1-sm(cfg.r*.35,cfg.r,dist)}
      wt.push(w)}
    return {wf,wt}}
  function create(img,key,px){
    const cfg=SPR_TAIL[key]||null,cv=document.createElement('canvas'),dpr=Math.min(window.devicePixelRatio||1,2);
    cv.width=cv.height=Math.max(64,Math.round(px*dpr));cv.style.cssText='width:100%;height:100%;display:block';
    const gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true});if(!gl)return null;
    const pr=gl.createProgram();gl.attachShader(pr,shader(gl,gl.VERTEX_SHADER,VS));gl.attachShader(pr,shader(gl,gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
    const {wf,wt}=weights(img,cfg),pos=[],idx=[];
    for(let j=0;j<=GY;j++)for(let i=0;i<=GX;i++)pos.push(i/GX,j/GY);
    for(let j=0;j<GY;j++)for(let i=0;i<GX;i++){const a=j*(GX+1)+i,b=a+1,c=a+GX+1,d=c+1;idx.push(a,b,c,b,d,c)}
    const buf=(data,loc,size)=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);const l=gl.getAttribLocation(pr,loc);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,0,0)};
    buf(pos,'a_pos',2);buf(wf,'a_wf',1);buf(wt,'a_wt',1);
    const ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(idx),gl.STATIC_DRAW);
    const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    for(const [k,v] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    const U=n=>gl.getUniformLocation(pr,n);
    const u={t:U('u_t'),fl:U('u_fl'),tl:U('u_tl'),rot:U('u_rot'),base:U('u_base'),off:U('u_off'),scale:U('u_scale'),tint:U('u_tint')};
    const S={cv,gl,act:'idle',t0:performance.now()/1000,loop:true,fl:1,tl:1,
      play(a){const loop=a==='idle'||a==='happy'||a==='sleep';S.act=a;S.t0=performance.now()/1000;S.loop=loop},
      draw(now){
        const t=now/1000,e=t-S.t0;let ox=0,oy=0,sx=1,sy=1,rot=0,tint=[0,0,0,0],fl=S.fl,tl=S.tl,dur=0;
        const br=Math.sin(t*2.2);
        switch(S.act){
          case'hop':dur=.7;{const p=e/dur,h=Math.sin(Math.min(1,p)*Math.PI);oy=-.14*h;sy=1+.06*h-(p<.1||p>.9?.08:0);sx=2-sy}break;
          case'attack':dur=.55;{const p=Math.min(1,e/dur),k=Math.sin(p*Math.PI);ox=.16*k;rot=.08*k;sx=1+.06*k;sy=1-.05*k}break;
          case'hurt':dur=.6;{const p=Math.min(1,e/dur);ox=Math.sin(e*55)*.025*(1-p);tint=[1,.15,.1,.55*(1-p)];rot=-.05*(1-p)}break;
          case'happy':{const h=Math.abs(Math.sin(e*5.5));oy=-.07*h;sy=1+.03*h;sx=2-sy;rot=Math.sin(e*5.5)*.03;fl=1.4}break;
          case'sleep':{const b=Math.sin(t*1.1);sy=1+.022*b;sx=1-.012*b;rot=.05;tint=[.05,.08,.35,.28];fl=.35;tl=.3}break;
          default:{sy=1+.018*br;sx=1-.012*br;oy=0;rot=Math.sin(t*1.1)*.008}
        }
        if(dur&&e>=dur&&!S.loop)S.play('idle');
        gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(u.t,t);gl.uniform1f(u.fl,fl);gl.uniform1f(u.tl,cfg?tl:0);gl.uniform1f(u.rot,rot);
        gl.uniform2f(u.base,cfg?cfg.b[0]:.5,cfg?cfg.b[1]:.5);gl.uniform2f(u.off,ox,oy);gl.uniform2f(u.scale,sx,sy);gl.uniform4f(u.tint,...tint);
        gl.drawElements(gl.TRIANGLES,idx.length,gl.UNSIGNED_SHORT,0)}};
    list.add(S);if(!raf)raf=requestAnimationFrame(loop);return S}
  function loop(now){
    for(const s of list){if(!s.cv.isConnected&&s.seen){list.delete(s);try{s.gl.getExtension('WEBGL_lose_context')&&s.gl.getExtension('WEBGL_lose_context').loseContext()}catch(e){}continue}
      if(s.cv.isConnected)s.seen=1;s.draw(now)}
    raf=list.size?requestAnimationFrame(loop):0}
  return {create,list}
})();
