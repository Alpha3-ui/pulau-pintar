'use strict';
// Each pair keeps the two sprites and the spoken Malay and English caption together.
const discovery=[
 {prompt:["Padankan perasaan.","Match the feelings."],pairs:[
  ["k0","p10","Gembira","Happy"],
  ["k1","p11","Sedih","Sad"],
  ["k2","p12","Terkejut","Surprised"],
  ["k3","p13","Takut","Scared"],
  ["k4","p14","Marah","Angry"]
 ]},
 {prompt:["Padankan haiwan dengan makanan.","Match each animal to its food."],pairs:[
  ["z6","z0","Tikus dan keju","Mouse and cheese"],
  ["z7","z1","Monyet dan pisang","Monkey and bananas"],
  ["z8","z2","Lembu dan rumput","Cow and grass"],
  ["z9","z3","Kucing dan ikan","Cat and fish"],
  ["z10","z4","Ayam dan jagung","Hen and corn"],
  ["z11","z5","Anjing dan sosej","Dog and sausage"]
 ]},
 {prompt:["Padankan barang dengan kegunaannya.","Match the things we use."],pairs:[
  ["k12","k8","Sabun untuk cuci tangan","Wash hands with soap"],
  ["k14","k6","Berus untuk sikat rambut","Brush your hair"],
  ["k15","k7","Tuala untuk lap muka","Dry your face with a towel"],
  ["z15","k5","Berus gigi untuk gosok gigi","Brush your teeth"]
 ]},
 {prompt:["Mula di titik kuning. Ikut garisan bertitik.","Start at the yellow dot. Trace the path."],pairs:[
  ["k5","z15","Berus gigi","Toothbrush"],
  ["k8","k12","Sabun","Soap"],
  ["k9","k13","Span mandi","Bath sponge"],
  ["k6","k14","Berus rambut","Hairbrush"]
 ]},
 {prompt:["Padankan permainan di taman.","Match the playground pictures."],pairs:[
  ["p0","p5","Buaian","Swing"],
  ["p1","p6","Bola sepak","Football"],
  ["p2","p7","Gelongsor","Slide"],
  ["p3","p8","Tali skipping","Jump rope"],
  ["p4","p9","Palang bergayut","Monkey bars"]
 ]},
 {prompt:["Padankan gambar dengan bayangnya.","Match each picture to its shadow."],pairs:[
  ["z12","z12","Cawan","Cup"],
  ["k10","k10","Kasut","Shoe"],
  ["z13","z13","Kunci","Key"],
  ["k11","k11","Payung","Umbrella"],
  ["z15","z15","Berus gigi","Toothbrush"],
  ["z14","z14","Sudu","Spoon"]
 ]}
];
const discoveryVoice=clip=>state.lang+'_d_'+clip;
const discoveryArt=(code,shadow=false)=>shadow?'<span class="silhouette">'+draw('d'+code)+'</span>':draw('d'+code);
function discoveryRound(id){
 return discovery[id-18].pairs.map(([left,right,ms,en],i)=>({
  x:i,left,right,cap:t(ms,en),success:[discoveryVoice('a'+(id-18)+i)],trace:id===21
 }))
}
function discoveryExample(i){
 const q=questions[i];
 return {art:`<div class="sideBySide">${discoveryArt(q.left)}<i></i>${discoveryArt(q.right,lesson===23)}</div>`,cap:q.cap,clips:q.success}
}
const matchColours=['#0799e6','#ed5e90','#8056dd','#06b584','#f18118','#2970c6'];
const pictureLabels={
 k0:['Budak gembira','Happy child'],k1:['Budak sedih','Sad child'],k2:['Budak terkejut','Surprised child'],k3:['Budak takut','Scared child'],k4:['Budak marah','Angry child'],
 k5:['Menggosok gigi','Brushing teeth'],k6:['Menyikat rambut','Brushing hair'],k7:['Mengelap muka','Drying a face'],k8:['Mencuci tangan','Washing hands'],
 k12:['Sabun','Soap'],k14:['Berus rambut','Hairbrush'],k15:['Tuala','Towel'],z15:['Berus gigi','Toothbrush'],
 z0:['Tikus','Mouse'],z1:['Monyet','Monkey'],z2:['Lembu','Cow'],z3:['Kucing','Cat'],z4:['Ayam','Hen'],z5:['Anjing','Dog'],
 z6:['Keju','Cheese'],z7:['Pisang','Bananas'],z8:['Rumput','Grass'],z9:['Ikan','Fish'],z10:['Jagung','Corn'],z11:['Sosej','Sausage']
};
function playDiscovery(){
 const trace=lesson===21, info=discovery[lesson-18];
 const prompt=trace?t('Ikut titik kuning','Follow the yellow dot'):t(...info.prompt).replace(/\.$/,'');
 current=questions[pos];failed=false;
 const status=trace?t('Gerakkan jari ikut titik','Trace with your finger'):t('Ketik atau seret','Tap or drag');
 const listen=circle('repeat','sound',t('Dengar semula','Listen again'),'listen');
 const footer=trace?circle('restartTrace','repeat',t('Mula semula','Start again')):starBtn();
 show('playing',header(title(lesson),back(),homeBtn())+bar()+`<section class="panel workpad">
  <div class="prompt"><h2>${prompt}</h2>${listen}</div>
  <div id="board" class="${trace?'follow':'pairs'}"></div>
  <div class="guideText" aria-live="polite">${status}</div>
 </section><div class="bottom">${speaker()}<span id="tally"></span>${footer}</div>`,'discovery'+(trace?' trailGame':''));
 // Keep a completed drag from eating the next toolbar tap on mobile Chrome.
 $('#board').addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
 discoveryTally(trace?pos+1:pos);
 if(trace)followPath(current);else matchPictures();
 speak([discoveryVoice('q'+(lesson-18))])
}
function discoveryTally(value){
 $('#tally').textContent=(review?t('Harian','Daily')+' '+(nextReview+1)+' / 9 · ':'')+value+' / '+questions.length
}
function matchPictures(){
 const board=$('#board'),n=questions.length;
 const saved=questions[0].board;
 const left=saved?saved.left:shuffle(range(n));
 // Separate the two choices in every row, including on a replay.
 let right=saved?saved.right:shuffle(left);
 for(let attempt=0;right.some((v,i)=>v===left[i]);attempt++){
  right=attempt<15?shuffle(left):left.slice(1).concat(left[0])
 }
 const side=(a,s)=>`<div class="side s${s}">${a.map((id,i)=>{
  const q=questions[id],code=s?q.right:q.left,isShadow=lesson===23&&s;
  const label=pictureLabels[code]?t(...pictureLabels[code]):q.cap;
  const prefix=isShadow?t('Bayang ','Shadow of '):s&&lesson===18?t('Emoji ','Emoji '):!s&&lesson===22?t('Bermain ','Playing on '):'';
  return `<button type="button" class="piece" data-side="${s}" data-id="${id}" data-row="${i}" aria-label="${prefix+label}" aria-pressed="false" style="--inkpin:${matchColours[left.indexOf(id)]}">${discoveryArt(code,isShadow)}<i class="pin"></i><b>${icon('tick')}</b></button>`
 }).join('')}</div>`;
 board.style.setProperty('--rows',n);
 board.innerHTML=side(left,0)+`<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none"><g id="lines"></g><path id="rubber"/></svg>`+side(right,1);
 const guide=$('.guideText'),wire=$('.wires'),temp=$('#rubber');
 let chosen=null,drag=null;
 const session=questions[0].board=saved||{left,right,retry:new Set(),done:[]};
 const retry=session.retry;
 function connect(id){
  const a=board.querySelector('.s0 [data-id="'+id+'"]'),b=board.querySelector('.s1 [data-id="'+id+'"]');
  const color=matchColours[left.indexOf(id)];
  $('#lines').insertAdjacentHTML('beforeend',`<path d="${curve(pt(a),pt(b))}" stroke="${color}"/>`);
  for(const card of [a,b]){card.classList.add('connected');card.disabled=true}
 }
 const pt=b=>[b.dataset.side==='0'?0:100,(+b.dataset.row+.5)*100/n];
 const curve=([x,y],[u,v])=>`M${x} ${y} C${x+(u-x)*.39} ${y} ${u-(u-x)*.39} ${v} ${u} ${v}`;
 session.done.forEach(connect);
 function select(b){
  if(chosen){chosen.classList.remove('picked');chosen.setAttribute('aria-pressed','false')}
  chosen=b;
  if(b){b.classList.add('picked');b.setAttribute('aria-pressed','true')}
 }
 function touch(b){
  if(!b||busy||b.disabled)return;
  if(!chosen||chosen.dataset.side===b.dataset.side){
   select(b);chime('tap',pos);
   guide.className='guideText';
   guide.textContent=t('Cari pasangannya','Find its match');
   return
  }
  const id=+chosen.dataset.id;
  if(id!==+b.dataset.id){
   retry.add(id);b.classList.remove('oops');void b.offsetWidth;b.classList.add('oops');
   guide.className='guideText';guide.textContent=t('Cuba lagi ya!','Try again!');
   chime('try');speak([sound(9,9)],false);return
  }
  select(null);session.done.push(id);connect(id);
  const s=stat(lesson);s.correct++;if(!retry.has(id))s.first++;
  if(!s.skills.includes(id))s.skills.push(id);
  state.stats[lesson]=s;save();
  pos++;discoveryTally(pos);
  $('.progress').outerHTML=bar();$('.progress').setAttribute('aria-label',pos+' / '+n);
  guide.className='guideText yes';guide.innerHTML=star+questions[id].cap;
  chime('win');const spoken=speak(questions[id].success,false);
  if(pos===n){
   busy=true;
   const token=epoch;
   Promise.race([Promise.all([spoken,delay(1250)]),delay(3100)]).then(()=>{if(token===epoch)reward()})
  }
 }
 function hit(e){
  const direct=document.elementFromPoint(e.clientX,e.clientY)?.closest('.piece');
  if(direct)return direct;
  return [...board.querySelectorAll('.piece')].find(b=>{
   const r=b.getBoundingClientRect();
   return e.clientX>r.left-19&&e.clientX<r.right+19&&e.clientY>r.top-3&&e.clientY<r.bottom+3
  })
 }
 board.onpointerdown=e=>{
  if(busy||drag||e.button!==0)return;
  const origin=hit(e);
  if(!origin||origin.disabled)return;
  drag={id:e.pointerId,origin,x:e.clientX,y:e.clientY,moved:false};
  board.setPointerCapture(e.pointerId);origin.classList.add('press')
 };
 board.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<9)return;
  if(!drag.moved){drag.moved=true;select(drag.origin)}
  const r=wire.getBoundingClientRect();
  temp.setAttribute('d',curve(pt(drag.origin),[(e.clientX-r.x)*100/r.width,(e.clientY-r.y)*100/r.height]));
  temp.setAttribute('stroke',matchColours[left.indexOf(+drag.origin.dataset.id)]);
  const over=hit(e);
  board.querySelectorAll('.piece').forEach(b=>b.classList.toggle('near',b===over&&b.dataset.side!==drag.origin.dataset.side&&!b.disabled))
 };
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const {origin,moved}=drag;drag=null;
  origin.classList.remove('press');temp.removeAttribute('d');
  board.querySelectorAll('.near').forEach(b=>b.classList.remove('near'));
  if(e.type!=='pointerup')return;
  const end=hit(e);
  if(end&&end.dataset.side!==origin.dataset.side){
   select(origin);touch(end)
  }else if(!moved)touch(origin)
 };
 // Keyboard and assistive technology can activate each card without dragging.
 board.onclick=e=>{e.stopPropagation();if(e.detail===0)touch(e.target.closest('.piece'))}
}

// Large versions of the four pencil-control patterns. The yellow marker
// remembers the last reached point when a little hand leaves the screen.
const discoveryPaths=[
 'M30 38 H85 V180 H167 V65 H231 V124 H290',
 'M28 138 L71 51 L116 173 L161 51 L206 173 L250 51 L294 138',
 'M28 68 C92 62 70 167 160 135 C256 101 149 1 125 84 C104 155 248 233 270 121 Q277 83 296 81',
 'M25 109 H96 L135 33 L185 193 L222 109 H294'
];
function followPath(q){
 const pad=$('#board'),d=discoveryPaths[q.x];
 pad.innerHTML=`<div class="goalPair">${discoveryArt(q.left)}<span>${q.cap}</span>${discoveryArt(q.right)}</div>
  <svg class="track" viewBox="0 0 320 226" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-label="${q.cap}">
   <path class="traceBase" stroke="#b5e6fa" stroke-width="30" d="${d}"/>
   <path stroke="#247daf" stroke-width="5.5" stroke-dasharray=".1 13" d="${d}"/>
   <path class="tracePaint" stroke="#07b990" stroke-width="18" d="${d}"/>
   <g class="goal"><circle r="18" fill="#fff" stroke="#47adf4" stroke-width="3"/><path d="M0-13 4-5 13-4 6 3 8 12 0 8-8 12-6 3-13-4-4-5Z" fill="#ffbd0a" stroke="#f18b08" stroke-width="1.6"/></g>
   <g class="runner"><circle r="20" fill="#ffd51c" opacity=".35"/><circle r="13" fill="#ffdf13" stroke="white" stroke-width="4"/><circle r="7" fill="#ffab06"/></g>
  </svg>`;
 const track=$('.track'),path=$('.traceBase'),ink=$('.tracePaint'),dot=$('.runner');
 const len=path.getTotalLength(),steps=Math.ceil(len/2);
 const samples=range(steps+1).map(i=>path.getPointAtLength(len*i/steps));
 const place=(el,p)=>el.setAttribute('transform',`translate(${p.x} ${p.y})`);
 const distance=(p,r)=>Math.hypot(p.x-r.x,p.y-r.y);
 const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(track.getScreenCTM().inverse());
 let index=0,prev=null,finger=null;
 place($('.goal'),samples[steps]);
 ink.setAttribute('stroke-dasharray',len+' '+len);
 function advance(){
  ink.style.strokeDashoffset=len*(1-index/steps);
  place(dot,samples[index]);
  if(index===steps){
   dot.remove();finger=null;success()
  }
 }
 function step(p){
  // Only advance along a short contiguous segment, even at a loop crossing.
  let best=index,nearest=25;
  for(let i=index;i<=Math.min(index+17,steps);i++){
   const gap=distance(samples[i],p);
   if(gap<nearest){nearest=gap;best=i}
  }
  index=best;
  if(steps-index<=7&&distance(samples[steps],p)<20)index=steps
 }
 function paint(e){
  if(finger!==e.pointerId||busy)return;
  const p=point(e),n=Math.ceil(distance(prev,p)/5),before=index;
  if(n>1&&n<=16)for(let s=1;s<n;s++)step({x:prev.x+(p.x-prev.x)*s/n,y:prev.y+(p.y-prev.y)*s/n});
  step(p);prev=p;
  if(index!==before)advance()
 }
 pad.onpointerdown=e=>{
  if(finger!==null||busy)return;
  const p=point(e);
  if(distance(p,samples[index])>38){
   $('.guideText').textContent=t('Sentuh titik kuning','Touch the yellow dot');
   return
  }
  $('.guideText').textContent=t('Ikut garisan ke bintang','Trace to the star');
  finger=e.pointerId;prev=p;pad.setPointerCapture(finger);paint(e)
 };
 pad.onpointermove=paint;
 pad.onpointerup=pad.onlostpointercapture=pad.onpointercancel=e=>{
  if(e.pointerId!==finger)return;
  if(e.type==='pointerup')paint(e);
  finger=null
 };
 advance()
}
