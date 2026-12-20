'use strict';
// The 30 entries and eight colour keys follow the supplied Hijaiyah sheets.
// The order of Wau and Ha follows the chart. Lam Alif is a two-letter ligature.
const alifLetters=[
 ["ا","Alif","alif"],
 ["ب","Ba","ba"],
 ["ت","Ta","ta"],
 ["ث","Tsa","tha"],
 ["ج","Jim","jim"],
 ["ح","Ḥa","ha"],
 ["خ","Kha","kha"],
 ["د","Dal","dal"],
 ["ذ","Dzal","dhal"],
 ["ر","Ra","ra"],
 ["ز","Zai","zay"],
 ["س","Sin","sin"],
 ["ش","Syin","shin"],
 ["ص","Sad","sad"],
 ["ض","Dhad","dad"],
 ["ط","Tha","tta"],
 ["ظ","Zha","zza"],
 ["ع","‘Ain","ayn"],
 ["غ","Ghain","ghayn"],
 ["ف","Fa","fa"],
 ["ق","Qaf","qaf"],
 ["ك","Kaf","kaf"],
 ["ل","Lam","lam"],
 ["م","Mim","mim"],
 ["ن","Nun","nun"],
 ["و","Wau","waw"],
 ["ه","Ha","haa"],
 ["لا","Lam Alif","lamalif"],
 ["ء","Hamzah","hamza"],
 ["ي","Ya","ya"]
];
const alifSources=["Alif_A.wav","Baaudio.wav","Taaudio.wav","Thaaudio.wav","Jeemaudio.wav","Haaudio.wav","Khaaudio.wav","Dalaudio.wav","Dzalaudio.wav","RAAUDIO.wav","ZaiAUDIO.wav","Senaudio.wav","Shenaudio.wav","Sadaudio.wav","Ddadaudio.wav","Ttaaudio.wav","Dddaudio.wav","Aaaudio.wav","Ghaudio.wav","Faaudio.wav","Qafaudio.wav","Kafaudio.wav","Lamudio.wav","Maudio.wav","Naudio.wav","Wawaudio.wav","Haaaudio.wav","Hamza_h.wav","Yaaudio.wav"];
const alifGroups=[range(4),range(3,4),range(4,7),range(4,11),range(4,15),range(4,19),range(4,23),range(3,27)];
const alifPaint=['#ff625c','#4ba4ff','#85cf5c','#ffdb32','#fa80ad','#b394ed','#ff9440'];
const alifInk=['#d83838','#0170c6','#358b1d','#b06600','#db3067','#8150ca','#d95106'];
const alifKeys=[[0,1,2,3],[4,5,6],[0,1,2,3],[4,5,2,6],[0,1,2,3],[4,5,2,6],[0,1,2,3],[4,5,6]];
const alifCue=id=>'ar_'+alifLetters[id][2];
const alifVoice=key=>state.lang+'_j_'+key;
const alifName=id=>alifLetters[id][1];
// Optical vertical centres for Noto Naskh Arabic at 100 units per em.
// Keep the dots on Ya, Nun and Ghain away from borders and captions.
const alifShift=[12.5,-11,2.5,5.5,-16,-16,-5.5,.5,11,-13,-2.5,-15.5,-5.5,-14.5,-3.5,12,12,-13,-2.5,15,-5.5,12,-.5,-19.5,-14.5,-13.5,0,13,-8,-24];
function alifGlyph(id,joined=false){
 const text=id===26?(joined?'هـ':'\ufee9'):alifLetters[id][0];
 const zoom=[11,12,13,14,18].includes(id)?.91:1;
 return `<bdi class="glyph" lang="ar" dir="rtl" style="--dy:${alifShift[id]/100}em;--zoom:${zoom}">${text}</bdi>`
}
alifGroups.forEach((ids,i)=>{
 const caption=alifName(ids[0])+' – '+alifName(ids[ids.length-1]);
 cards.push([caption,caption,'jewel'+i]);stickers.push('jewel'+i)
});
function alifBadge(index){
 return `<div class="rosette" style="--seal:${['#e85a78','#058dd6','#00ad85','#ff893c','#8259d6','#20bcca','#e94e9c','#225eca'][index]}"><i>${alifGlyph(alifGroups[index][0])}</i></div>`
}
function alifMenu(){
 const tiles=alifGroups.map((ids,i)=>{
  const won=stat(i+24).played;
  const letters=ids.map((id,j)=>`<span style="color:${alifInk[alifKeys[i][j]]}">${alifGlyph(id,true)}</span>`).join('');
  return btn('learn',`<span class="paintRow" dir="ltr">${letters}</span><span class="setCaption"><b>${i+1}</b>${title(24+i)}${won?star:icon('play')}</span>`,'paintSet tile'+i,title(i+24),i+24)
 }).join('');
 const chart=go('alifChart',t('Carta huruf','Letter chart'),'sound','openChart');
 show('menu',header('',back(),starBtn()+speaker())+`<div class="heading">${draw('alif')}<h1 data-text="${names()[4]}">${names()[4]}</h1></div>${chart}<div class="sets">${tiles}</div>`,'alifMenu');
 speak([alifVoice('land')])
}
let recital=0,playingChart=false;
function stopRecital(){
 recital++;playingChart=false;
 const b=$('.allSounds');
 if(b)b.innerHTML=icon('play')+t('Dengar semua','Play all')
}
function alifChart(){
 const list=alifLetters.map(([glyph,name],i)=>`<button type="button" class="letterKey" data-letter="${i}" aria-label="${name}" style="--tone:${['#8458c4','#108adc','#54a329','#ea4677','#e27711','#099d87','#d64f8e','#0176c0'][i%8]}">${alifGlyph(i)}<span dir="ltr">${name}</span></button>`).join('');
 show('chart',header(t('Carta huruf','Letter chart'),back(),homeBtn())+`<div class="chartTitle">${t('Sentuh huruf untuk dengar','Tap a letter to listen')}</div>
 <section class="panel lettersPanel"><div class="lettersGrid" dir="rtl">${list}</div></section>
 <div class="lower">${speaker()}${go('allSounds',t('Dengar semua','Play all'),'play','allSounds')}</div>`);
 const keys=[...document.querySelectorAll('.letterKey')],playAll=$('.allSounds'),here=epoch;
 stopRecital();
 function focus(i){
  keys.forEach((el,j)=>{el.classList.toggle('heard',j===i);el.setAttribute('aria-pressed',String(j===i))})
 }
 function listen(){
  if(!state.sound){state.sound=true;save();$('.speaker').innerHTML=icon('sound')}
 }
 keys.forEach((el,i)=>el.onclick=e=>{
  e.stopPropagation();stopRecital();listen();focus(i);speak([alifCue(i)])
 });
 playAll.onclick=async e=>{
  e.stopPropagation();
  if(playingChart){stopRecital();silence();return}
  listen();playingChart=true;
  const run=++recital;
  playAll.innerHTML=icon('pause')+t('Berhenti','Stop');
  for(let i=0;i<keys.length;i++){
   if(run!==recital||here!==epoch)return;
   if(muted||!state.sound)break;
   focus(i);await speak([alifCue(i),450])
  }
  if(run===recital&&here===epoch)stopRecital()
 };
 speak([alifVoice('chart')])
}
function alifExample(id){
 const j=lesson-24,key=alifKeys[j][alifGroups[j].indexOf(id)];
 return {art:`<div class="alifBig" style="--paint:${alifPaint[key]}">${alifGlyph(id,true)}</div>`,cap:alifName(id),clips:[alifCue(id)]}
}
function colourRound(ids){
 // Three turns with each letter. Each replay has a new layout.
 return shuffle([...ids,...ids,...ids]).map(id=>({id,painted:false,retried:false}))
}
function colourGame(){
 const group=lesson-24,ids=alifGroups[group],keys=alifKeys[group],n=questions.length;
 const tone=id=>alifPaint[keys[ids.indexOf(id)]];
 const label=t('Pilih warna','Pick a colour');
 const chips=ids.map(id=>`<button type="button" class="swatch" aria-label="${alifName(id)}" aria-pressed="false" data-ink="${id}" style="--paint:${tone(id)}">${alifGlyph(id,true)}<i>${icon('tick')}</i></button>`).join('');
 const bubbles=questions.map((q,i)=>`<button type="button" class="bubble" data-bubble="${i}" aria-label="${alifName(q.id)} ${i+1}" style="--paint:${tone(q.id)}">${alifGlyph(q.id,true)}<i>${icon('tick')}</i></button>`).join('');
 show('playing',header(title(lesson),back(),homeBtn())+`<section class="panel colourPage">
 <div class="prompt"><h2>${t('Warnakan huruf sama','Colour matching letters')}</h2>${circle('repeat','sound',t('Dengar arahan','Hear instructions'),'listen')}</div>
 <div class="paintBoard">
  <div class="paintBox">${chips}</div>
  <div class="paintHint" aria-live="polite"></div>
  <div class="paintGrid" style="--rows:${ids.length}">${bubbles}</div>
 </div>
 </section><div class="bottom">${speaker()}<span id="paintScore"></span>${starBtn()}</div>`,'painting');
 const board=$('.paintBoard'),sw=[...board.querySelectorAll('.swatch')],cells=[...board.querySelectorAll('.bubble')];
 const hint=$('.paintHint'),here=epoch;
 let picked=null,finger=null;
 const remaining=id=>questions.some(q=>q.id===id&&!q.painted);
 function render(){
  sw.forEach((b,i)=>{
   b.disabled=!remaining(ids[i]);
   b.setAttribute('aria-pressed',String(ids[i]===picked))
  });
  cells.forEach((b,i)=>{b.disabled=questions[i].painted});
  $('#paintScore').textContent=(review?t('Harian','Daily')+' '+(nextReview+1)+' / 9 · ':'')+pos+' / '+n;
  hint.textContent=picked==null?label:t('Cari ','Find ')+alifName(picked)
 }
 function pick(id){
  if(busy||!remaining(id))return;
  picked=id;render();speak([alifCue(id)],false)
 }
 function paint(i,brushing=false){
  const q=questions[i],b=cells[i];
  if(busy||!q||q.painted)return;
  if(picked===null){
   if(brushing)return;
   const key=sw[ids.indexOf(q.id)];
   key.classList.remove('hinting');void key.offsetWidth;key.classList.add('hinting');
   hint.textContent=t('Pilih warna untuk ','Pick the colour for ')+alifName(q.id);
   speak([alifCue(q.id)],false);return
  }
  if(q.id!==picked){
   if(brushing)return;
   q.retried=true;
   b.classList.remove('wobble');void b.offsetWidth;b.classList.add('wobble');
   hint.textContent=t('Cuba cari ','Try finding ')+alifName(picked);
   chime('try');speak([alifCue(picked)],false);return
  }
  q.painted=true;pos++;
  const s=stat(lesson);s.correct++;if(!q.retried)s.first++;
  if(!s.skills.includes(q.id))s.skills.push(q.id);
  state.stats[lesson]=s;save();
  const all=!remaining(q.id);
  if(all)picked=null;
  render();chime(all?'win':'tap',pos%4);
  if(pos===n){
   busy=true;hint.innerHTML=star+t('Hebat!','Great job!');
   Promise.race([Promise.all([speak([alifCue(q.id)],false),delay(1180)]),delay(3000)]).then(()=>{if(here===epoch)reward()})
  }else{
   speak(all?[alifCue(q.id),220,alifVoice('pick')]:[alifCue(q.id)],false)
  }
 }
 function hit(e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('.swatch,.bubble')}
 board.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 board.onpointerdown=e=>{
  if(busy||finger||e.button!==0)return;
  const start=hit(e);
  if(!start||start.disabled)return;
  finger={id:e.pointerId,start,x:e.clientX,y:e.clientY,moved:false};
  board.setPointerCapture(e.pointerId);
  if(start.dataset.ink!==undefined)pick(+start.dataset.ink)
 };
 board.onpointermove=e=>{
  if(!finger||finger.id!==e.pointerId)return;
  if(Math.hypot(e.clientX-finger.x,e.clientY-finger.y)>9)finger.moved=true;
  if(finger.moved&&picked!==null){
   const b=hit(e);if(b&&b.dataset.bubble!==undefined)paint(+b.dataset.bubble,true)
  }
 };
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
  if(!finger||finger.id!==e.pointerId)return;
  const start=finger.start,moved=finger.moved;finger=null;
  if(e.type!=='pointerup')return;
  const b=hit(e);
  if(b&&b.dataset.bubble!==undefined)paint(+b.dataset.bubble,moved&&start!==b)
 };
 board.onclick=e=>{
  e.stopPropagation();if(e.detail!==0)return;
  const b=e.target.closest('button');if(!b||b.disabled)return;
  if(b.dataset.ink!==undefined)pick(+b.dataset.ink);else paint(+b.dataset.bubble)
 };
 render();sizeBubbles();speak([alifVoice('colour')])
}

function sizeBubbles(){
 const grid=$('.paintGrid');if(!grid)return;
 const style=getComputedStyle(grid),gap=parseFloat(style.rowGap);
 const rowH=(grid.clientHeight-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)+gap)/examples.length-gap;
 const colW=(grid.clientWidth-2*parseFloat(style.columnGap))/3;
 grid.style.setProperty('--size',Math.floor(Math.min(rowH-1,colW-3))+'px')
}
