'use strict';
let scene='',isle=0,lesson=0,questions=[],pos=0,current=null,review=false,high=false,busy=false,failed=false,counted=0;
let timer=0,epoch=0,slide=0,examples=[],introToken=0,gateResult=0,gateText='',returnPage='',currentBadge='',nextReview=0;
function fit(){
 const w=Math.min(innerWidth,innerHeight*.705),h=innerHeight;
 document.documentElement.style.fontSize=Math.min(w/390,h/680)*16+'px';
 document.documentElement.style.setProperty('--w',w+'px');
 app.style.height=h+'px';if(scene==='playing'&&isle===4)sizeBubbles()
}
fit();window.addEventListener('resize',fit);
function show(where,contents,extra=''){
 clearTimeout(timer);epoch++;introToken++;silence();lastClips=[];busy=false;scene=where;
 app.className=where+' '+extra;
 app.innerHTML=contents;
 app.scrollTop=0;document.documentElement.lang=state.lang
}
function btn(act,body,cls='',label='',v=''){
 return `<button type="button" class="${cls}" data-a="${act}" ${label?'aria-label="'+label+'"':''} data-v="${v}">${body}</button>`
}
const circle=(act,k,label,extra='')=>btn(act,icon(k),'round '+extra,label);
const speaker=()=>circle('sound',state.sound?'sound':'mute',t('Bunyi','Sound'),'speaker');
const back=()=>circle('back','left',t('Kembali','Back'));
const homeBtn=()=>circle('home','home',t('Peta pulau','Island map'));
const starBtn=()=>btn('album',star+'<b>'+state.stars+'</b>','counter',t('Album bintang','Star album')+' '+state.stars);
const header=(middle='',left=back(),right=homeBtn())=>`<header>${left}<div class="mid">${middle}</div>${right}</header>`;
const go=(act,text,ic='play',css='')=>btn(act,icon(ic)+text,'cta '+css);
function dateLocal(){let d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function day(){
 const date=dateLocal();
 if(state.date!==date||!state.route||(!state.done&&!state.route.some(id=>id>=24))){
  const now=new Date(),seed=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);
  if(state.date!==date)state.today={};
  state.date=date;state.done=0;
  state.route=range(9).map(i=>i===4?24+seed%8:6*(i%5)+(seed+Math.floor(i/5)*2+i%5)%6);
  save()
 }
}
const stat=id=>state.stats[id]||{played:0,correct:0,first:0,skills:[]};
function home(greet=false){
 day();review=false;
 const dots=`<svg class="path" viewBox="0 0 390 800" preserveAspectRatio="none"><path d="M80 260 Q195 182 306 258 C396 325 280 378 205 397 C55 428 19 501 88 562 Q196 635 302 563 Q390 612 197 714" stroke-linecap="round" stroke="white" opacity=".9" fill="none" stroke-width="4.6" stroke-dasharray="4 13"/></svg>`;
 const logo=`<div class="logo" aria-label="Pulau Pintar"><b data-text="Pulau">Pulau</b> <b data-text="Pintar">Pintar</b></div>`;
 const island=lands.map((x,i)=>btn('island',`<span class="landpic">${draw(x)}</span><span class="sign">${names()[i]}<i>${icon('play')}</i></span>`,'island i'+i,names()[i],i)).join('');
 const whale=btn('hello',draw('whale'),'buddy','Biru · Hear my greeting again');
 const nameControl=btn('player','<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7" r="5"/><path d="M2 22v-3c0-9 20-9 20 0v3z"/></svg><span></span>','profileButton','Change player');
 const greeting='<div id="salute" hidden role="status"><strong></strong><span>Let’s play the game!</span></div>';
 const footer=btn('review',cal+`<span>${t('Ulang Kaji Harian','Daily Practice')}${state.done?'<small>'+state.done+' / 9 '+t('permainan','games')+'</small>':''}</span><i>${icon(state.done===9?'tick':'play')}</i>`,'daily');
 show('map',dots+header(nameControl,starBtn(),speaker()+circle('gate','lock',t('Ibu bapa','Parents')))+logo+greeting+island+whale+`<div class="boat">${draw('boat')}</div>`+footer);
 $('.profileButton span').textContent=nickname(state.player)||'Guest';
 addMapVersion();
 if(greet)announce()
}
function menu(i){
 isle=i;review=false;
 if(i===4)return alifMenu();
 let buttons=(i===0?[0,1,2,3,36,37]:range(i===2?4:6,i*6)).map((id,j)=>{
  let won=stat(id).played>0;
  return btn('learn',`<div class="slot">${draw(cards[id][2])}</div><span>${title(id)}</span><i class="badge ${won?'earned':''}">${won?star:icon('play')}</i>`,'tile tile'+j,'',id)
 }).join('');
 if(i===2)buttons+=libraryTile();
 show('menu',header('',back(),starBtn()+speaker())+`<div class="heading">${draw(lands[i])}<h1 data-text="${names()[i]}">${names()[i]}</h1></div>${i===0?abcEntry():""}<div class="tiles">${buttons}</div>`,i===0?'bmMenu':'');
 speak([i===1?'rbw_'+state.lang+'_say0':i===3?discoveryVoice('land'):sound(i+2,i+2),sound(1,1)])
}
function reviewPage(){
 day();
 state.route=state.route.map((id,i)=>i<state.done?id:newDaily(id,i));save();
 let complete=state.done===9;
 show('route',header(t('Ulang Kaji','Daily Practice'),back(),speaker())+`<section class="panel routePanel">
 <div class="captain">${draw('whale')}</div><h2>${complete?t('Semua selesai!','All done!'):t('Jom belajar!','Let’s play!')}</h2>
 <p>${t('9 permainan • 10–15 minit','9 games • 10–15 minutes')}</p>
 <div class="trail">${state.route.map((id,i)=>`<div class="stage ${i<state.done?'passed':i===state.done?'now':''}"><div>${draw(cards[id][2])}</div>${i<state.done?star:'<span>'+(i+1)+'</span>'}</div>`).join('')}</div>
 <b>${state.done} / 9 ${t('selesai','done')}</b></section>
 ${go(complete?'redo':'daily',complete?t('Main lagi','Play again'):state.done?t('Sambung','Continue'):t('Mula','Start'),complete?'repeat':'play')}`);
 speak([complete?sound(112,27):sound(5,5)])
}
function daily(){
 review=true;nextReview=state.done;learn(state.route[nextReview])
}
function introVoice(){
 if(isle===4)return alifVoice('learn');
 if(lesson>=18)return discoveryVoice('q'+(lesson-18));
 const c=cards[lesson];return subject(lesson)===0?'ms'+c[3]:subject(lesson)===2?'en'+c[3]:sound(c[3],c[4])
}
function learn(id,upper=false){
 id=newDaily(id,nextReview);
 if(rainbow.includes(id))return rainbow.open(id);
 if([12,36,37].includes(id))return workbook.open(id);
 if(isStory(id))return openBook(id-32);
 if(id===35)return alphabet(true);
 lesson=id;isle=subject(id);high=upper;
 if(isle===4){
  examples=alifGroups[id-24];
  questions=colourRound(examples);pos=0
 }else if(isle===3){
  questions=discoveryRound(id);examples=range(questions.length);pos=0
 }else{
 const all=dataset(id,upper),stats=stat(id);
 const windowed=all.slice().concat(all).slice(stats.played*5%all.length,stats.played*5%all.length+Math.min(5,all.length));
 let pack;
 if(id===9)pack=shuffle([4,5,...shuffle(range(4)).slice(0,3)]);
 else if(id===7&&!stats.played)pack=[1,2,3,4,5];
 else if(id===5)pack=range(3).flatMap(i=>{const a='aeiou'[(i+stats.played*3)%5];return [a.toUpperCase(),a]});
 else if(id===14)pack=shuffle(['jump','clap',rand(tones),'wave',rand(['run','sleep'])]);
 else if(id===11||id===6)pack=windowed;
 else pack=shuffle(windowed);
 questions=pack.map(x=>question(id,x,all));pos=0;
 examples=id===17?range(5):id===16?['boat','bee','cat','cake','dog']:id===10?[0,1,2,4,5]:id===5||id===9||id===14?pack:windowed;
 }
 slide=0;
 show('intro',header(title(id),back(),homeBtn())+`<div class="subline"><span>${review?(nextReview+1)+' / 9 · ':''}${t('Kenal','Learn')}</span>${id===6&&!review?[0,1].map(i=>btn('level',i?'11–20':'1–10','mode '+(high===!!i?'selected':''),'',i)).join(''):''}${speaker()}</div>
 <section class="panel example"><div id="slide"></div>
 <div class="pager">${circle('previous','left',t('Sebelum','Previous'))}<div class="pages"></div>${circle('next','arrow',t('Seterusnya','Next'))}</div></section>
 <div class="lower${id===0&&!review?" wsLower":""}">${id===0&&!review?workbook.link("wsVowel"):""}${circle('introRepeat','sound',t('Dengar semula','Listen again'),'listen')}${go('play',t('Main','Play'))}</div>`);
 present(true)
}
async function present(start=false){
 const token=++introToken;
 while(token===introToken&&scene==='intro'){
  const a=isle===4?alifExample(examples[slide]):lesson>=18?discoveryExample(slide):sample(lesson,examples[slide]),c=lesson===16&&slide===0&&start;
  $('#slide').innerHTML=btn('repeatSlide',`<div class="exampleArt popin">${a.art}</div><div class="caption ${String(a.cap).length>13?'line':''}">${a.hint?'<strong>'+a.hint+'</strong> ':''}${a.cap}</div>`,'exampleBtn');
  $('.pages').innerHTML=examples.map((v,i)=>`<i class="${i===slide?'active':''}"></i>`).join('');
  const list=(start?[introVoice(),300]:[]).concat(c?['song']:a.clips);
  const ts=Date.now();await speak(list);
  if(token!==introToken)return;
  const min=start?4700:3250;
  await delay(Math.max(min-(Date.now()-ts),850));
  while(token===introToken&&muted)await delay(500);
  if(token!==introToken||slide===examples.length-1)return;
  slide++;start=false
 }
}
function bar(){
 return `<div class="progress" aria-label="${pos+1} / ${questions.length}">${questions.map((q,i)=>`<i class="${i<pos?'pass':pos===i?'here':''}">${i<pos?icon('tick'):''}</i>`).join('')}</div>`
}
function answers(){
 return current.options.map((o,i)=>btn('choose',o.html,'answer',o.label,i)).join('')
}
function play(){
 if(isStory(lesson))return storyQuestion();
 if(isle===4)return colourGame();
 if(lesson>=18)return playDiscovery();
 current=questions[pos];failed=false;counted=0;const q=current;
 let area=q.trace?'<svg id="trace" viewBox="0 0 200 200" fill="none" stroke-linecap="round" stroke-linejoin="round"></svg>':
 q.count?`<div class="countBox" style="--columns:${q.x>6?4:q.x>4?3:q.x<2?1:2}">${range(q.x).map(i=>btn('count',draw(q.pic),'object',t('Kira objek','Count object')+' '+(i+1),i)).join('')}</div>`:
 q.drag?`<div id="drag">${q.big}</div>`:q.big;
 show('playing',header(title(lesson),back(),homeBtn())+bar()+`<section class="panel exercise">
 <div class="prompt"><h2>${q.text}</h2>${circle('repeat','sound',t('Ulang suara','Replay'),'listen')}</div>
 <div class="challenge">${area}</div><div class="guideText" aria-live="polite">${q.count?'0':q.trace?t('Mula di titik kuning','Start at the yellow dot'):q.drag?t('Seret atau sentuh kotak','Drag or tap a box'):t('Pilih satu','Choose one')}</div>
 <div class="answers ${q.count?'hidden':''}">${!q.trace?answers():''}</div>
 </section><div class="bottom">${speaker()}<span>${review?t('Harian','Daily')+' '+(nextReview+1)+' / 9 · ':''}${pos+1} / ${questions.length}</span>${q.trace?circle('restartTrace','repeat',t('Jejak semula','Trace again')):starBtn()}</div>`,
 'q'+lesson+(q.count?' counting':'')+(q.trace?' tracing':'')+(q.drag?' dragging':''));
 if(q.trace)traceGame(q.x);if(q.drag)dragGame();
 speak(q.clips)
}
function countObject(b){
 if(b.classList.contains('marked')){speak([sayNum(+b.dataset.num)],false);return}
 if(counted>=current.x)return;
 counted++;b.dataset.num=counted;b.classList.add('marked');b.insertAdjacentHTML('beforeend','<b>'+counted+'</b>');
 chime('tap',counted);
 $('.guideText').textContent=counted;
 if(counted===current.x){
  $('.answers').classList.remove('hidden');app.classList.add('counted');
  $('.prompt h2').textContent=t('Ada berapa?','How many?');
  $('.guideText').textContent=t('Pilih nombor','Pick a number');
  speak([sayNum(counted),280,sound(28,31)])
 }else speak([sayNum(counted)],false)
}
function choose(i){
 if(busy||!current||current.trace||(current.count&&counted<current.x))return;
 const b=document.querySelectorAll('.answer')[i];if(!b)return;
 if(current.options[i].v===current.ans){b.classList.add('right');if(isStory(lesson))revealScene();success()}
 else{
  failed=true;chime('try');b.classList.add('again');
  $('.guideText').textContent=t('Cuba lagi ya!','Try again!');
  speak([isStory(lesson)?'book_again':sound(9,9),...lastClips],false);
  setTimeout(()=>b.classList.remove('again'),520)
 }
}
function success(){
 if(busy||scene!=='playing')return;
 busy=true;
 const s=stat(lesson);s.correct++;if(!failed)s.first++;
 if(!s.skills.includes(current.x))s.skills.push(current.x);
 state.stats[lesson]=s;save();
 chime('win');
 $('.guideText').innerHTML=star+' '+t('Bagus!','Well done!');$('.guideText').classList.add('yes');
 $('.progress .here').className='pass';
 let token=epoch;
 const praise=rand([6,7,8]),words=current.success.length?current.success:[sound(praise,praise)];
 Promise.race([Promise.all([speak(words,false),delay(1100)]),delay(2850)]).then(()=>{
  if(token!==epoch)return;
  if(++pos>=questions.length)reward();else play()
 })
}
function reward(){
 if(state.date!==dateLocal()){day();review=false}
 const s=stat(lesson);s.played++;state.stats[lesson]=s;state.stars++;currentBadge=stickers[lesson];
 state.today[lesson]=(state.today[lesson]||0)+1;
 if(review&&nextReview===state.done)state.done++;
 state.history.unshift({date:dateLocal(),id:lesson});state.history=state.history.slice(0,12);save();
 let text=review?state.done===9?t('Selesai','Finish'):t('Sambung','Continue'):t('Main lagi','Play again');
 if(!review&&rainbow.includes(lesson))text=rainbow.nextLabel(text);
 show('reward',header('',back(),starBtn())+`<div class="confetti">${range(24).map(i=>`<i style="left:${Math.random()*100}%;background:${swatches[i%4]};animation-delay:${-Math.random()*3}s"></i>`).join('')}</div>
 <section class="panel prize"><div class="bigstar">${star}</div><h2>${t('Hebat!','Well done!')}</h2><b>+1 ${t('bintang','star')}</b>
 <div class="sticker popin">${draw(currentBadge)}</div><h3>${title(lesson)}</h3><p>${review?state.done+' / 9 '+t('selesai','complete'):t('Pelekat dalam album','Sticker in your album')}</p></section>
 <div class="lower">${homeBtn()}${go(review?'continue':'again',text,review?'play':'repeat')}</div>`);
 chime('star');speak([420,lesson===2?'rbw_baca_4':lesson===1?'rbw_t6':rainbow.includes(lesson)?rainbow.cue(17):isStory(lesson)?'book_win':sound(11,11)])
}
function album(){
 const gallery=lands.flatMap((_,i)=>lessonIds(i));
 returnPage=scene;
 show('album',header(t('Album bintang','Star album'))+`<section class="panel collection"><div class="total">${star} ${state.stars}</div><p>${gallery.filter(i=>stat(i).played).length} / ${gallery.length} ${t('pelekat','stickers')}</p><div class="stickers">${gallery.map(i=>btn('sticker',draw(stickers[i])+(stat(i).played?'<b>'+stat(i).played+'</b>':''),'disc '+(stat(i).played?'won':''),title(i),i)).join('')}</div><h3 id="tag">${t('Sentuh pelekat','Tap a sticker')}</h3></section>`);
 speak([sound(101,25)])
}
function gate(){
 const a=rand(range(8,9)),b=rand(range(6,5));gateResult=a+b;gateText='';
 show('gate',header(t('Ibu bapa','Parents'),back(),'')+`<section class="panel guard">${icon('lock')}<p>${t('Kira untuk masuk','Solve to enter')}</p><h2>${a} + ${b} = <span id="result">?</span></h2>
 <div class="pad">${[1,2,3,4,5,6,7,8,9,'×',0,'⌫'].map(i=>btn('key',i,'key','',i)).join('')}</div></section>`)
}
function parents(){
 day();
 const completed=Object.values(state.today).reduce((a,b)=>a+b,0);
 const skills=[t('Sebut suku kata mudah seperti bo-la.','Say short syllables such as bo-la.'),t('Bilang lima objek satu demi satu.','Count five objects one by one.'),t('Ikut arahan “jump” dan “clap”.','Follow “jump” and “clap”.'),t('Siapkan satu permainan dengan fokus.','Finish one game with attention.'),t('Padankan gambar dan jejak laluan bertitik.','Match pictures and trace dotted paths.'),t('Sebut dan warnakan huruf Hijaiyah yang sama.','Say and colour matching Hijaiyah letters.')];
 show('parents',header(t('Ibu bapa','Parents'),back(),homeBtn())+`<section class="panel report">
 <div class="lineitem"><b>${t('Bahasa aplikasi','App language')}</b>${btn('language',t('BM','English')+' ⇄','switch')}</div>
 <p>${t('Aktiviti bahasa menggunakan sebutan BM atau English mengikut subjek.','Language lessons keep their own pronunciation.')}</p>
 <div class="lineitem">${t('Suara dan bunyi','Audio') }${btn('sound',icon(state.sound?'sound':'mute'),'switch')}</div>
 <div class="lineitem">${t('Kesan bunyi','Sound effects')}${btn('effects',state.fx?t('Ya','On'):t('Tidak','Off'),'switch')}</div>
 <h2>${t('Kemajuan hari ini','Today’s progress')}</h2><p>${completed} ${t('permainan siap','games finished')} · ${t('Ulang kaji','Daily')} ${state.done}/9</p>
 <h2>${t('Semua sesi','All sessions')}</h2><p>${t('Bintang menunjukkan permainan siap. Rekod cubaan pertama merangkumi soalan pilihan yang sudah dijawab.','Stars count finished games. First tries include completed choice questions.')}</p>
 ${lands.map((k,i)=>{
 const ids=lessonIds(i),ss=ids.map(stat),scored=ss.filter((v,j)=>![5,11,21].includes(ids[j]));
 let first=scored.reduce((a,b)=>a+b.first,0),total=scored.reduce((a,b)=>a+b.correct,0);
 return `<details><summary>${names()[i]}　★ ${ss.reduce((a,b)=>a+b.played,0)}</summary><p>${t('Betul kali pertama','First try')}　${first} / ${total}</p>${ss.map((s,j)=>`<div class="lineitem">${title(ids[j])} <b>★ ${s.played}</b></div>`).join('')}</details>`
 }).join('')}
 <h2>${t('Pemerhatian anda','Your checklist')}</h2><p>${t('Tanda sendiri selepas melihat anak mencuba.','Tick what you have seen your child do.')}</p>
 ${skills.map((v,i)=>btn('observe','<i>'+(state.observed[i]?icon('tick'):'')+'</i>'+v,'observe','',i)).join('')}
 <p>${t('Disimpan pada telefon ini sahaja. Tiada iklan, akaun atau rakaman suara.','Saved only on this phone. No ads, accounts or voice recording.')}</p>
 <small>Pulau Pintar ${PULAU_VERSION} · Fredoka & Nunito · Noto Emoji · Noto Naskh Arabic</small>
 <details class="audioCredits"><summary>${t("Rakaman haiwan","Animal recordings")}</summary><p style="overflow-wrap:anywhere">Animal recordings from Wikimedia Commons. Clips trimmed, filtered, levelled and encoded to MP3. Each adapted recording retains the indicated license.</p><p style="overflow-wrap:anywhere">Cat — Jeanot — https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus.ogg — CC BY-SA 2.5 https://creativecommons.org/licenses/by-sa/2.5/</p><p style="overflow-wrap:anywhere">Cow — Secretlondon — https://commons.wikimedia.org/wiki/File:Mudchute_cow_1.ogg — CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/</p><p style="overflow-wrap:anywhere">Bird — QWerk — https://commons.wikimedia.org/wiki/File:House_Sparrows_chirping.ogg — CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/</p><p style="overflow-wrap:anywhere">Dog — Amada44 — https://commons.wikimedia.org/wiki/File:Barking_of_a_dog.ogg — CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/</p><p style="overflow-wrap:anywhere">Duck — Jonathon Jongsma (xeno-canto XC62258) — https://commons.wikimedia.org/wiki/File:Anas_platyrhynchos_-_Mallard_-_XC62258.ogg — CC BY-SA 3.0 https://creativecommons.org/licenses/by-sa/3.0/</p></details><details class="audioCredits"><summary>${t('Suara huruf Pulau Alif','Alif Island recordings')}</summary>
 <p>${t('30 sebutan ini menggunakan rakaman yang dikongsi oleh keluarga. Bunyi latar dikurangkan dan kelantangan diselaraskan untuk setiap huruf.','These 30 letter names use a family recording. Background noise was reduced and the volume was adjusted for each letter.')}</p>
 <p>${t('Ketuk huruf untuk mendengar semula atau pilih Dengar semua pada carta.','Tap a letter to hear it again or choose Play all on the chart.')}</p></details></section>`)
}
function appBack(){
 if(scene==='sheet'){if(rainbow.includes(lesson))rainbow.back();else workbook.back();return true}
 if(scene==='reward'&&rainbow.includes(lesson)&&!review){rainbow.back();return true}
 if(scene==='abcQuiz'||scene==='abcWin'){alphabet();return true}
 if(scene==='reader'||(isStory(lesson)&&['playing','reward'].includes(scene))){
   if(review)reviewPage();else library();return true
 }
 if(scene==='welcome')return false;
 if(scene==='map'){backToName();return true}
 if(scene==='chart'){menu(4);return true}
 if(scene==='menu'||scene==='route'||scene==='parents'||scene==='gate')home();
 else if(scene==='album'){
  const old=returnPage;
  if(old==='menu')menu(isle);
  else if(old==='playing')play();
  else if(old==='reward'&&review)reviewPage();
  else if(old==='reward')menu(isle);
  else home()
 }
 else if(review)reviewPage();
 else menu(isle);
 return true
}
app.addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 const act=b.dataset.a,v=b.dataset.v,i=+v;
 if(busy&&!['sound','home','back'].includes(act))return;
 if(act?.startsWith('rbw')){rainbow.act(act,b,v);return}
 if(act==='wsHear'&&rainbow.includes(lesson)){rainbow.act('rbwEcho');return}
 if(act?.startsWith('ws')){workbook.action(act,b,v);return}
 if(!(isle===4&&scene==='intro'&&(act==='next'||act==='previous'))&&!['count','choose','sound','repeat','repeatSlide','introRepeat','hello','abcPick','abcAnswer','abcReplay','abcAll','abcNext','abcPrev','abcHear','readAgain','readAuto','readNext','readPrev','readGo','readClue'].includes(act))chime();
 if(act==='alphabet'||(act||'').startsWith('abc')){abcAction(act,b,i);return}
 if(act==='library'||act==='openBook'||(act||'').startsWith('read')){storyAction(act,i);return}
 switch(act){
 case 'alifChart':alifChart();break;
 case 'launch':openLaunch();break;
 case 'home':home();break;
 case 'back':appBack();break;
 case 'player':backToName();break;
 case 'hello':announce();break;
 case 'island':menu(i);break;
 case 'sound':state.sound=!state.sound;save();silence();
 if(scene==='chart')stopRecital();
 if(scene==='sheet'){b.innerHTML=icon(state.sound?'sound':'mute');if(rainbow.includes(lesson))rainbow.audio();else workbook.audio();break}
 if(scene==='alphabet'){abcStop();b.innerHTML=icon(state.sound?'sound':'mute');if(state.sound)speak(abcClips(letterAt));break}
 if(scene==='reader'){stopReading();b.innerHTML=icon(state.sound?'sound':'mute');if(state.sound){autoRead=true;readSentence()}break}
 if(scene==='parents')parents();else{b.innerHTML=icon(state.sound?'sound':'mute');if(state.sound){chime();if(scene==='intro')present();else if(scene==='map')announce();else speak(lastClips.length?lastClips:[sound(111,26)])}}break;
 case 'learn':learn(i);break;
 case 'level':learn(6,!!i);break;
 case 'next':case 'previous':slide=(slide+(act==='next'?1:-1)+examples.length)%examples.length;present();break;
 case 'repeatSlide':case 'introRepeat':if(!state.sound){state.sound=true;save();$('.speaker').innerHTML=icon('sound')}present(slide===0&&isle!==4);break;
 case 'play':play();break;
 case 'repeat':if(!state.sound){state.sound=true;save();$('.speaker').innerHTML=icon('sound')}speak(lastClips);break;
 case 'restartTrace':if(lesson===21)playDiscovery();else traceGame(current.x);break;
 case 'choose':choose(i);break;
 case 'count':countObject(b);break;
 case 'again':if(rainbow.includes(lesson))rainbow.again();else learn(lesson,high);break;
 case 'album':album();break;
 case 'sticker':$('#tag').textContent=title(i)+(stat(i).played?'  ★ '+stat(i).played:'');chime(stat(i).played?'win':'tap');break;
 case 'review':reviewPage();break;
 case 'redo':state.done=0;save();daily();break;
 case 'daily':daily();break;
 case 'continue':if(state.done<9)daily();else reviewPage();break;
 case 'gate':gate();break;
 case 'key':
  if(v==='×')home();
  else{
   if(v==='⌫')gateText=gateText.slice(0,-1);else gateText+=v;
   $('#result').textContent=gateText||'?';
   if(gateText.length===2){
    if(+gateText===gateResult)parents();
    else{busy=true;$('#result').textContent='↻';timer=setTimeout(gate,670)}
   }
  }break;
 case 'language':rainbow.r.lang=null;state.langSet=true;state.lang=t('en','ms');save();parents();break;
 case 'effects':state.fx=!state.fx;save();parents();break;
 case 'observe':state.observed[i]=!state.observed[i];save();b.querySelector('i').innerHTML=state.observed[i]?icon('tick'):'';break
 }
});
window.addEventListener('keydown',e=>{if(e.key==='Escape')appBack()});
const test=document.createElement('div');
test.style.cssText='display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden';
test.innerHTML='<i></i><i></i>';document.body.appendChild(test);
if(test.scrollHeight===0)document.body.classList.add('old');
test.remove();

