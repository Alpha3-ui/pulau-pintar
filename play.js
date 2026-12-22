'use strict';
let ac=null,active=null,muted=false,serial=0,cache=new Map(),effects=new Set(),lastClips=[];
function audioContext(){
 if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();
 if(ac.state==='suspended'&&!muted)ac.resume().catch(()=>{});
 return ac
}
function fetchClip(name){
 if(cache.has(name))return cache.get(name);
 const a=audioContext(), str=atob(audioBank[name]), buf=new Uint8Array(str.length);
 for(let i=0;i<str.length;i++)buf[i]=str.charCodeAt(i);
 const p=new Promise((yes,no)=>a.decodeAudioData(buf.buffer,yes,no));
 if(cache.size>38)cache.delete(cache.keys().next().value);
 cache.set(name,p);return p
}
function silence(){
 serial++;stopName();
 if(active){try{active.stop()}catch(e){} active=null}
 app.classList.remove('talking')
}
const delay=n=>new Promise(done=>setTimeout(done,n));
async function speak(arr,remember=true){
 silence();
 if(remember)lastClips=arr;
 const mine=serial;
 if(!state.sound||muted||!arr.length)return;
 app.classList.add('talking');
 for(let name of malaySequence(arr)){
  if(mine!==serial||muted)break;
  if(typeof name==='number'){await delay(name);continue}
  try{
   const data=await fetchClip(name);
   if(mine!==serial||muted)break;
   const a=audioContext(),src=a.createBufferSource();active=src;
   src.buffer=data;src.connect(a.destination);
   await new Promise(done=>{src.onended=done;src.start();if(name.startsWith('book_'))markReading(name,src,a);else if(name.startsWith('rbw_petikan'))mari.mark(name,src,a)});
   if(mine===serial)active=null
  }catch(e){console.warn('Audio unavailable',name,String(e))}
 }
 if(mine===serial)app.classList.remove('talking')
}
function chime(mode='pop',n=0){
 if(!state.sound||muted||!state.fx)return;
 try{
  const ctx=audioContext();
  ({pop:[620],win:[523,659,784],star:[523,659,784,1047,1319],try:[420,392],tap:[400+40*n]}[mode]).forEach((f,i)=>{
   const osc=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+i*.105,l=mode==='pop'?.108:.32;
   osc.frequency.setValueAtTime(f*.95,at);osc.frequency.exponentialRampToValueAtTime(f*1.05,at+.07);
   g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.068,at+.018);g.gain.exponentialRampToValueAtTime(.0001,at+l);
   osc.connect(g);g.connect(ctx.destination);osc.start(at);osc.stop(at+l);effects.add(osc);osc.onended=()=>effects.delete(osc)
  })
 }catch(e){}
}
function sleepApp(){
 muted=true;silence();for(const s of effects){try{s.stop()}catch(e){}}
 if(ac)ac.suspend().catch(()=>{});save()
}
function wakeApp(){muted=document.hidden;if(ac&&!muted)ac.resume().catch(()=>{})}
document.addEventListener('visibilitychange',()=>document.hidden?sleepApp():wakeApp());
document.addEventListener('pointerdown',()=>{if(!muted&&state.sound)audioContext()});
const tracePaths={
 A:['M100 32L39 170','M100 32L161 170','M65 115H135'],
 a:['M135 99C115 54 57 73 57 124S116 188 135 146','M137 78V169'],
 E:['M55 33V169','M55 33H148','M55 100H129','M55 169H149'],
 e:['M53 121H148C148 61 54 54 54 123C54 165 105 190 143 151'],
 I:['M61 33H139','M100 33V169','M61 169H139'],
 i:['M100 82V169','M100 39v1'],
 O:['M100 30C22 30 22 171 100 171C178 171 178 30 100 30'],
 o:['M100 76C40 76 40 170 100 170C160 170 160 76 100 76'],
 U:['M46 32V115C46 193 154 193 154 115V32'],
 u:['M59 76V132Q59 204 138 147','M138 76V169'],
 0:['M100 30C31 30 31 171 100 171C169 171 169 30 100 30'],
 1:['M70 62L103 32V169','M68 169H139'],
 2:['M52 70C55 11 150 20 145 74Q144 95 51 169H151'],
 3:['M56 53Q70 29 104 30C166 33 155 99 96 99C167 97 166 169 102 170Q68 170 51 148'],
 4:['M122 33L43 123H155','M122 33V171'],
 5:['M144 33H65L59 96C160 47 186 172 99 170Q68 170 51 148'],
 6:['M138 36C79 3 24 121 72 159C117 194 168 144 139 106C119 83 81 84 58 118'],
 7:['M44 33H151Q95 95 85 169'],
 8:['M100 99C15 65 78 15 119 34C150 48 149 76 100 99C7 143 77 191 127 164C158 147 153 120 100 99'],
 9:['M142 84C137 11 54 15 54 74C54 126 127 133 142 84Q150 141 81 171']
};
function traceGame(x){
 const board=$('#trace'),paths=tracePaths[x];
 const panel=board.parentElement,side=Math.min(panel.clientWidth,panel.clientHeight);
 board.style.width=board.style.height=side+"px";
 let points=[],pos=0,down=null;
 board.innerHTML=paths.map(d=>`<path d="${d}" stroke="#b2dff6" stroke-width="22"/><path class="road" d="${d}" stroke="#f9ffff" stroke-width="3" stroke-dasharray="4 7"/>`).join('');
 board.querySelectorAll('.road').forEach((p,i)=>{
  const len=p.getTotalLength(),n=Math.ceil(len/6);
  for(let j=0;j<=n;j++){let pt=p.getPointAtLength(len*j/n);points.push({x:pt.x,y:pt.y,stroke:i})}
 });
 const ns='http://www.w3.org/2000/svg',dot=document.createElementNS(ns,'circle');
 dot.setAttribute('class','guide');dot.setAttribute('r',8);board.appendChild(dot);
 function moveDot(){let next=points[pos];
  if(next){dot.setAttribute('cx',next.x);dot.setAttribute('cy',next.y)}
  else{dot.remove();success()}
 }
 function paint(e){
  if(down!==e.pointerId||!points[pos]||busy)return;
  const rect=board.getBoundingClientRect(),px=(e.clientX-rect.left)*200/rect.width,py=(e.clientY-rect.top)*200/rect.height;
  const stroke=points[pos].stroke;
  let limit=pos+5,j=pos;
  while(j<limit&&points[j]&&points[j].stroke===stroke&&Math.hypot(points[j].x-px,points[j].y-py)<16){
   const pt=points[j],c=document.createElementNS(ns,'circle');
   c.setAttribute('cx',pt.x);c.setAttribute('cy',pt.y);c.setAttribute('fill','#139edf');c.setAttribute('r',8);
   board.insertBefore(c,dot);j++
  }
  if(j>pos){pos=j;moveDot();if(points[pos]&&points[pos].stroke!==stroke)chime('tap',stroke)}
 }
 board.onpointerdown=e=>{if(down!==null||busy)return;down=e.pointerId;board.setPointerCapture(down);paint(e)};
 board.onpointermove=paint;
 board.onlostpointercapture=board.onpointercancel=board.onpointerup=e=>{if(e.pointerId===down)down=null};
 moveDot()
}
function dragGame(){
 const chip=$('#drag');let origin=null;
 chip.onpointerdown=e=>{
  if(origin||busy)return;
  origin={x:e.clientX,y:e.clientY,id:e.pointerId};chip.setPointerCapture(e.pointerId);chip.classList.add('moving')
 };
 function target(e){
  return [...document.querySelectorAll('.answer')].find(b=>{let r=b.getBoundingClientRect();return e.clientX>=r.left-3&&e.clientX<=r.right+3&&e.clientY>=r.top-8&&e.clientY<=r.bottom+8})
 }
 chip.onpointermove=e=>{
  if(!origin||origin.id!==e.pointerId)return;
  chip.style.transform=`translate(${e.clientX-origin.x}px,${e.clientY-origin.y}px)`;
  const hover=target(e);document.querySelectorAll('.answer').forEach(b=>b.classList.toggle('over',b===hover))
 };
 chip.onpointerup=chip.onpointercancel=e=>{
  if(!origin||origin.id!==e.pointerId)return;
  origin=null;chip.style.transform='';chip.classList.remove('moving');
  document.querySelectorAll('.answer').forEach(b=>b.classList.remove('over'));
  const b=target(e);if(e.type==='pointerup'&&b)choose(+b.dataset.v);
  else if(e.type==='pointerup')speak(lastClips)
 }
}
