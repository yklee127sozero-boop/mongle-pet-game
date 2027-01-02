/* 읽어주기(TTS) + 음성 인식(SR) + 판정 */
const ALT={one:['1','won'],two:['2','to','too'],three:['3'],four:['4','for'],five:['5'],six:['6'],seven:['7'],eight:['8','ate'],nine:['9'],ten:['10'],
 eye:['i','ai'],red:['read'],blue:['blew'],up:['op'],right:['write'],go:['goal'],ear:['air']};
function lev(a,b){const m=[];for(let i=0;i<=a.length;i++){m[i]=[i]}for(let j=0;j<=b.length;j++)m[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
const ALT_ES={cero:['0'],uno:['1'],dos:['2'],tres:['3'],cuatro:['4'],cinco:['5'],seis:['6'],siete:['7'],ocho:['8'],nueve:['9'],diez:['10'],ir:['hi']};
const SLANG=()=>(typeof isES==='function'&&isES())?'es-MX':'en-US';
const Speech={
  SR:window.SpeechRecognition||window.webkitSpeechRecognition,
  get supported(){return !!this.SR},
  speak(text,rate,onend){let d=false;const duck=v=>{try{if(typeof BGM!=='undefined'&&BGM){const b=(typeof S!=='undefined'&&S.settings.mv!=null)?S.settings.mv:.28;BGM.volume=window.BGMHOLD?0:(v?b*.35:b)}}catch(e){}};const end=()=>{duck(false);if(!d){d=true;onend&&onend()}};try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(typeof TX==='function'?TX(text):text);u.lang=SLANG();u.rate=rate||.8;u.onend=end;u.onerror=end;duck(true);speechSynthesis.speak(u);if(onend)setTimeout(end,Math.max(2500,text.length*160))}catch(e){end()}},
  listen(ms,onPart){return new Promise(res=>{let done=false;try{const r=new this.SR();r.lang=SLANG();r.interimResults=!!onPart;r.maxAlternatives=5;
    let last='';
    r.onresult=e=>{const x=e.results[e.results.length-1];if(!x.isFinal&&onPart){last=x[0].transcript;let hit=false;try{hit=onPart(last)}catch(_){}if(hit&&!done){done=true;res({ok:true,alts:[last]});try{r.stop()}catch(_){}}return}if(done)return;done=true;res({ok:true,alts:[...x].map(a=>a.transcript)})};
    r.onerror=e=>{if(!done){done=true;if(last&&/no-speech|aborted/.test(e.error||''))res({ok:true,alts:[last]});else res({ok:false,error:e.error})}};
    r.onend=()=>{if(!done){done=true;res(last?{ok:true,alts:[last]}:{ok:false,error:'nospeech'})}};
    r.start();setTimeout(()=>{try{r.stop()}catch(e){}},ms||5000)}catch(e){res({ok:false,error:'unsupported'})}})},
  norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()},
  eq(x,w){if(x===w)return true;if(((ALT[w]||[]).concat(ALT_ES[w]||[])).includes(x))return true;return w.length>=4&&lev(x,w)<=1},
  match(item,alts){const t=this.norm(typeof tg==='function'?tg(item):(item.s||item.w)).split(' ').filter(Boolean);
    for(const a of alts){const toks=this.norm(a).split(' ');
      const hit=t.filter(w=>toks.some(x=>this.eq(x,w))).length;if(t.length&&hit/t.length>=.75)return true}
    return false}
};
