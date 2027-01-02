/* ---------- 🃏 Memory Match: 그림 카드 + 단어 카드 짝 맞추기 ---------- */
function memory(){
  const m=main(),p=activePet(),lv=Math.min(8,Math.max(3,S.memN||3));
  const pool=shuffle(ALL_WORDS.filter(x=>x.w&&x.e&&[...x.e].length<=3)),items=pool.slice(0,lv);
  const cards=shuffle(items.flatMap((it,i)=>[{k:i,t:'pic',it},{k:i,t:'word',it}])),total=cards.length;
  const rows=2,cols=total/2;
  m.innerHTML=`<div class="mem"><div class="mem-top"><b id="mmv">Moves 0</b><span id="mmp">0 / ${lv}</span><button class="btn g" id="mmr" style="width:auto;margin:0;padding:4px 12px;min-height:38px;font-size:13px">🔀 New</button></div>
   <div class="mem-grid" id="mg" style="--cols:${cols};--rows:${rows}"></div><div class="msg" id="mmm">Find the picture and its word!</div></div>`;
  let first=null,lock=false,moves=0,found=0;
  cards.forEach((c,i)=>{
    const el=h(`<button class="mc" data-i="${i}" data-k="${c.k}"><div class="mci"><div class="mcf mcb">❓</div><div class="mcf mcv ${c.t}">${c.t==='pic'?`<span>${picHTML(c.it)}</span>`:`<b class="${tg(c.it).length>7?'sm':''}">${tg(c.it)}</b>`}</div></div></button>`);
    el.onclick=async()=>{
      if(lock||el.classList.contains('up')||el.classList.contains('done'))return;
      el.classList.add('up');beep('tap');Speech.speak(tg(c.it));
      if(!first){first={c,el};return}
      moves++;$('#mmv').textContent='Moves '+moves;
      const a=first;first=null;
      if(a.c.k===c.k&&a.c.t!==c.t){
        lock=true;await sleep(450);a.el.classList.add('done');el.classList.add('done');beep('ok');found++;$('#mmp').textContent=found+' / '+lv;
        $('#mmm').textContent='⭐ '+tg(c.it)+'!';lock=false;if(found===lv)finish();
      }else{
        lock=true;beep('bad');await sleep(1000);a.el.classList.remove('up');el.classList.remove('up');lock=false}};
    $('#mg').appendChild(el)});
  $('#mmr').onclick=()=>render();
  async function finish(){
    lock=true;const good=lv+2,stars=moves<=good?3:moves<=good*1.7?2:1,coins=2+stars*2+Math.floor(lv/2);
    S.coins+=coins;S.memN=Math.min(8,lv+1);if(stars===3&&Math.random()<.5)S.balls.red++;save();beep('win');
    if(p){addTrain(p,'def',.5+stars*.25);await reward(p,8+lv,'speak')}
    const s=modal(`<div class="h2">🎉 Great memory!</div><div class="stars" style="font-size:44px">${'⭐'.repeat(stars)}</div><p>${moves} moves · +${coins} 🪙</p><div id="rb"></div>`);
    const b=h('<button class="btn">Next round</button>');b.onclick=()=>{closeLayer();render()};$('#rb',s).appendChild(b)}
}
