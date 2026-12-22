'use strict';
const abcList=[["A","ayam","ayam","bm59"],["B","bola","bola","bm64"],["C","ceri","ceri","example_C"],["D","daun","daun","example_D"],["E","epal","epal","bm60"],["F","flamingo","flamingo","example_F"],["G","gendang","drum","example_G"],["H","hadiah","gift","example_H"],["I","ikan","ikan","bm61"],["J","jam","jam","example_J"],["K","kucing","kucing","bm71"],["L","lembu","lembu","bm80"],["M","matahari","sun","example_M"],["N","nanas","nanas","example_N"],["O","oren","oren","bm62"],["P","pisang","pisang","bm74"],["Q","qari","qari","example_Q"],["R","rumah","rumah","bm70"],["S","susu","susu","bm68"],["T","topi","hat","example_T"],["U","ular","ular","bm63"],["V","van","van","example_V"],["W","wau","wau","example_W"],["X","xilofon","xilofon","example_X"],["Y","yo-yo","yoyo","example_Y"],["Z","zirafah","zirafah","example_Z"]];
const stories=[
 {
  "key": "bear",
  "title": "The Brown Bear",
  "lines": [
   "This is a bear.",
   "The bear is big.",
   "The bear has brown fur.",
   "The bear has four legs.",
   "The bear likes to eat fish.",
   "The bear lives in the forest."
  ],
  "quiz": [
   [
    "What animal is this?",
    "bear",
    "rabbit",
    "cat"
   ],
   [
    "What colour is the bear?",
    "brown",
    "black",
    "white"
   ],
   [
    "How many legs does the bear have?",
    "four",
    "two",
    "six"
   ],
   [
    "What does the bear like to eat?",
    "fish",
    "banana",
    "apple"
   ],
   [
    "Where does the bear live?",
    "forest",
    "house",
    "pond"
   ],
   [
    "Is the bear big or small?",
    "big",
    "small"
   ]
  ]
 },
 {
  "key": "whale",
  "title": "Blue Whale",
  "lines": [
   "This is a blue whale.",
   "It is the largest animal on Earth.",
   "It lives in the ocean.",
   "It has a long, smooth body.",
   "It breathes air through its blowhole.",
   "It eats tiny animals called krill.",
   "Blue whales are gentle giants!"
  ],
  "quiz": [
   [
    "What animal is this?",
    "blue whale",
    "bear",
    "cat"
   ],
   [
    "Where does the blue whale live?",
    "ocean",
    "forest",
    "pond"
   ],
   [
    "What does the blue whale eat?",
    "krill",
    "banana",
    "apple"
   ]
  ]
 },
 {
  "key": "cat",
  "title": "A Cat on the Mat",
  "lines": [
   "A cat sat on a mat.",
   "The cat saw a rat.",
   "The rat sat by the mat.",
   "The cat got a hat.",
   "The cat put the hat on the rat.",
   "The cat and the rat sat on the mat.",
   "They had fun at that!",
   "The end."
  ],
  "quiz": [
   [
    "Where did the cat sit?",
    "mat",
    "chair",
    "bed"
   ],
   [
    "What did the cat see?",
    "rat",
    "rabbit",
    "fish"
   ],
   [
    "What did the cat put on the rat?",
    "hat",
    "shoe",
    "apple"
   ],
   [
    "Where did they sit at the end?",
    "mat",
    "chair",
    "bed"
   ]
  ]
 }
];
const storyTimes={
 "bear_s0": [
  0,
  260,
  404,
  490
 ],
 "bear_s1": [
  0,
  168,
  455,
  627
 ],
 "bear_s2": [
  0,
  168,
  455,
  670,
  1044
 ],
 "bear_s3": [
  0,
  173,
  460,
  690,
  1006
 ],
 "bear_s4": [
  0,
  163,
  465,
  795,
  939,
  1169
 ],
 "bear_s5": [
  0,
  178,
  494,
  781,
  896,
  997
 ],
 "bear_q0": [
  0,
  236,
  625,
  778
 ],
 "bear_q1": [
  0,
  232,
  593,
  732,
  843
 ],
 "bear_q2": [
  0,
  213,
  477,
  894,
  1060,
  1171,
  1421
 ],
 "bear_q3": [
  0,
  232,
  399,
  510,
  788,
  1010,
  1135
 ],
 "bear_q4": [
  0,
  227,
  394,
  505,
  783
 ],
 "bear_q5": [
  0,
  185,
  296,
  560,
  783,
  908
 ],
 "whale_s0": [
  0,
  260,
  404,
  490,
  763
 ],
 "whale_s1": [
  0,
  178,
  307,
  436,
  1011,
  1399,
  1571
 ],
 "whale_s2": [
  0,
  226,
  471,
  600,
  744
 ],
 "whale_s3": [
  0,
  168,
  369,
  456,
  1088,
  1476
 ],
 "whale_s4": [
  0,
  188,
  561,
  791,
  992,
  1165
 ],
 "whale_s5": [
  0,
  202,
  432,
  849,
  1337,
  1639
 ],
 "whale_s6": [
  0,
  254,
  613,
  771,
  1145
 ],
 "whale_q0": [
  0,
  236,
  625,
  778
 ],
 "whale_q1": [
  0,
  227,
  394,
  519,
  741,
  991
 ],
 "whale_q2": [
  0,
  227,
  408,
  533,
  755,
  1005
 ],
 "cat_s0": [
  0,
  141,
  529,
  817,
  946,
  1018
 ],
 "cat_s1": [
  0,
  154,
  527,
  772,
  872
 ],
 "cat_s2": [
  0,
  159,
  518,
  849,
  1007,
  1136
 ],
 "cat_s3": [
  0,
  154,
  527,
  757,
  815
 ],
 "cat_s4": [
  0,
  154,
  527,
  714,
  800,
  1073,
  1203,
  1318
 ],
 "cat_s5": [
  0,
  153,
  570,
  699,
  814,
  1159,
  1461,
  1590,
  1691
 ],
 "cat_s6": [
  0,
  154,
  369,
  671,
  815
 ],
 "cat_s7": [
  0,
  163
 ],
 "cat_q0": [
  0,
  236,
  389,
  500,
  861
 ],
 "cat_q1": [
  0,
  227,
  394,
  505,
  866
 ],
 "cat_q2": [
  0,
  241,
  394,
  505,
  852,
  1046,
  1171,
  1269
 ],
 "cat_q3": [
  0,
  236,
  389,
  528,
  778,
  903,
  1014
 ]
};
// Original vector cards for words not in the shared island artwork.
const abcArt=(()=>{
 const path=(d,c,s='none',n=0)=>'<path d="'+d+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+n+'"/>';
 const line=(d,c,w)=>path(d,'none',c,w);
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const rot=(deg,art,x=64,y=64)=>'<g transform="rotate('+[deg,x,y].join(' ')+')">'+art+'</g>';
 const blue='#0987d4',navy='#164b77',red='#ff495c',green='#069864',yellow='#ffcd30',peach='#ffc680',cream='#fff6cb',sky='#66ddff',white='#fff',brown='#844328';
 const r={};
 const cherry=(x,y)=>dot(x,y,27,'#c8174e')+dot(x,y-4,24,red)+line('M'+(x-15)+' '+(y-2)+'q1 -9 11 -12','#ffb4ba',6);
 r.ceri=line('M32 82 Q77 64 81 10 Q68 44 92 90','#697d1c',6)+path('M78 17 Q47 -3 19 26 Q48 49 78 17',green)+line('M76 17 36 23','#72d344',4)+cherry(32,80)+cherry(94,90);
 r.daun=path('M18 99 Q-3 32 73 22 Q100 19 115 6 Q125 115 47 111 Q28 110 18 99','#67cd39')+path('M18 99 Q74 64 115 6 Q125 115 47 111Q28 110 18 99','#13ab62')+line('M9 118 Q37 87 62 68 T106 21 M37 91L36 63 M60 70 L57 42 M38 91 L76 88 M62 69 L92 63','#daff8f',5);
 r.jam=rot(-8,line('M37 100 28 118M93 100 102 118',navy,10)+rect(55,8,18,24,4,navy)+rot(-39,rect(6,10,42,26,13,red),27,24)+rot(39,rect(81,10,42,26,13,red),102,24)+dot(64,67,53,navy)+dot(64,64,52,blue)+dot(64,64,44,white)+range(12).map(i=>rot(30*i,dot(64,28,i%3?2.2:3.5,blue))).join('')+line('M64 39V64L85 71',navy,7)+dot(64,64,6,red));
 r.nanas=path('M58 53Q29 43 25 21 Q46 21 54 31 Q47 15 61 2 Q76 16 70 31 Q78 18 104 16 Q98 46 70 54',green)+path('M50 48 38 13Q53 17 63 39 Q71 18 91 7 L74 54','#7fcd35')+rect(25,39,78,84,35,'#e88712')+rect(26,37,74,80,34,yellow)+
 '<clipPath id="fruit"><rect x="28" y="38" width="70" height="78" rx="33"/></clipPath><g clip-path="url(#fruit)">'+[-1,1].map(s=>range(7,-3).map(i=>rot(s*46,line('M'+(64+i*19)+' -10v180','#f7a017',3.5),64,79)).join('')).join('')+'</g>'+line('M37 71Q40 55 53 51','#fff693',6);
 r.qari=path('M12 115Q14 74 45 71H84Q113 77 116 115Z',green)+rect(52,58,24,27,10,peach)+dot(31,52,8,peach)+dot(97,52,8,peach)+dot(64,46,33,brown)+rect(34,25,60,53,24,peach)+path('M31 37L34 16Q64 -5 94 16L97 37Q67 31 31 37',navy)+line('M36 23Q64 14 92 23',blue,5)+line('M43 50Q48 55 53 50 M75 50Q80 55 85 50',brown,3.7)+dot(64,64,5,'#b34238')+path('M64 89Q37 76 17 81L21 113 64 122 107 113 111 81Q92 76 64 89',cream,navy,5)+path('M64 87 Q45 75 23 76 V103 Q46 104 64 115 Q79 104 104 103 V76 Q82 75 64 87',white)+line('M64 87V119 M32 87 54 94 M32 96 54 103 M74 94 95 87 M74 103 95 96','#edb755',3.5)+dot(18,99,9,peach)+dot(110,99,9,peach);
 r.van=path('M6 46 Q6 30 20 30 H77 Q91 30 96 42 L107 61 Q123 64 123 81V96 H6Z',blue)+path('M6 74H123V96H6Z',yellow)+rect(14,40,45,24,6,'#c7f7ff')+path('M69 40H82Q87 40 90 46L99 64H69Z','#c7f7ff')+line('M35 40V64 M68 69H76',navy,4)+rect(108,74,15,10,4,white)+[30,96].map(x=>dot(x,94,16,'#263b51')+dot(x,94,8,'#bceafa')).join('');
 r.wau=rot(11,path('M64 6Q17 18 4 69Q29 49 64 74Q99 49 124 69Q111 18 64 6',red)+path('M64 6Q35 34 31 59 Q52 62 64 74 Q79 62 97 59 Q93 34 64 6',yellow)+path('M64 58 76 77 Q92 83 107 66 Q107 105 64 111 Q21 105 21 66 Q35 83 52 77Z',blue)+path('M64 66 78 86 64 101 50 86Z',yellow)+path('M64 19 79 44 64 65 49 44Z',green)+dot(64,44,8,white)+line('M64 111 V123 M7 66 7 77 M121 66V77','#fa7329',5));
 r.xilofon=rot(-11,line('M13 58H113 M13 87H113',brown,8)+[red,'#ff8a18',yellow,'#65cf47','#16cfa3',blue,'#895eee'].map((c,j)=>rect(5+j*17,24+j*4,15,94-j*8,5,c)+dot(12+j*17,36+j*4,2.2,navy)+dot(12+j*17,106-j*4,2.2,navy)).join('')+line('M49 19 117 38','#c37f3c',7)+dot(49,19,11,brown)+dot(46,16,5,'#d78e4a'));
 r.yoyo=line('M52 72 C118 52 100 28 114 17 C124 4 83 -4 98 35 Q108 53 112 75',navy,4)+dot(72,76,43,'#bd1949')+dot(71,71,41,red)+dot(56,75,33,navy)+dot(46,77,42,'#be2149')+dot(45,72,41,red)+dot(45,72,30,cream)+dot(45,72,23,yellow)+dot(45,72,11,red)+line('M16 59Q20 49 33 44','#ffadb6',5);
 r.zirafah=path('M46 74 35 119Q65 129 92 119L85 68',yellow)+dot(49,109,9,brown)+dot(78,116,7,brown)+line('M50 39 44 13 M77 39 83 13','#ee9320',9)+dot(44,13,9,brown)+dot(83,13,9,brown)+path('M43 46 Q2 55 6 22 Q31 18 43 46 M85 46 Q126 55 122 22 Q97 18 85 46','#ffaf24')+rect(28,24,72,72,30,yellow)+dot(66,34,9,brown)+dot(38,46,6,brown)+dot(91,45,5,brown)+[47,81].map(x=>dot(x,58,6,brown)+dot(x-2,56,2,white)).join('')+rect(22,67,84,36,20,'#ffdf9e')+dot(42,80,3,brown)+dot(86,80,3,brown)+line('M55 89Q64 96 73 89',brown,3.7);
 return Object.fromEntries(Object.entries(r).map(([k,v])=>[k,'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" stroke-linecap="round" stroke-linejoin="round">'+v+'</svg>')]))
})();
function abcPicture(k){return abcArt[k]?'<img class="img" src="'+abcArt[k]+'" alt="" draggable="false">':draw(k)}

'use strict';
// Keep the original bank and all saved lesson numbers. Only Malay Island
// routes its lessons through the new voice. Daily Practice uses the old bank.
function malaySequence(clips) {
 if (isle!==0 || review || !['menu','intro','playing','reward'].includes(scene))return clips;
 const out=[];
 for(const key of clips){
  if(typeof key!=='string'){out.push(key);continue}
  const n=Number(key.slice(2));
  const prompt=key==='en39'&&lesson===5?'bm24':'bm'+n;
  if(scene!=='menu'&&lesson===5&&/^ms(48|49|50|51|52)$/.test(key))out.push('abc_'+'AEIOU'[n-48]);
  else if(/^ms5[3-8]$/.test(key))out.push('abc_'+'BKSRPM'[n-53]);
  else if((key.startsWith('ms')||key==='en39'&&lesson===5)&&Object.prototype.hasOwnProperty.call(audioBank,prompt)){
   if(n>=59&&n<=84&&/^bm(8[5-9]|9[0-9])$/.test(out[out.length-1]))out.push(165);
   out.push(prompt)
  }else out.push(key)
 }
 return out
}
let letterAt=0,abcReading=false,abcRound=[],abcStep=0,abcFlipped=false;
const abcMastered=()=>state.abcLetters||'';
const abcLabel=i=>abcList[i][0];
function abcEntry(){
 const stamp='<span class="woodBlocks" aria-hidden="true"><b>A</b><b>B</b><b>C</b></span>';
 return btn('alphabet',stamp+'<span>'+t('Kenal ABC','Learn ABC')+'<small>'+t('Huruf besar dan kecil','Uppercase and lowercase')+'</small></span><i>'+icon('play')+'</i>','abcLaunch')
}
function abcEnable(){
 if(!state.sound){state.sound=true;save();const b=$('.speaker');if(b)b.innerHTML=icon('sound')}
}
function abcStop(){
 introToken++;abcReading=false;silence();
 if(scene==='alphabet')abcControl()
}
function abcControl(){
 const b=$('.abcAll');
 if(!b)return;
 b.setAttribute('aria-pressed',String(abcReading));
 b.innerHTML=abcReading?icon('pause')+t('Berhenti','Stop'):icon('play')+t('Dengar A–Z','Play A–Z')
}
function abcShow(i){
 letterAt=(i+26)%26;
 const [c,w,k]=abcList[letterAt];
 const data=$('.abcShow');
 data.innerHTML='<span class="abcCard popin"><span class="abcPair">'+c+'<em>'+c.toLowerCase()+'</em></span><span class="abcArt">'+abcPicture(k)+'</span><span class="abcWord"><b>'+w[0]+'</b>'+w.slice(1)+'</span></span>';
 data.setAttribute('aria-label',c+' · '+w+' · '+t('Dengar lagi','Replay'));
 document.querySelectorAll('.abcKey').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===letterAt)));
}
function abcClips(i){return ['abc_'+abcLabel(i),95,abcList[i][3]]}
function abcRead(i){
 abcStop();abcEnable();abcShow(i);speak(abcClips(letterAt))
}
async function abcAll(){
 if(abcReading){abcStop();return}
 abcEnable();abcReading=true;abcControl();
 const mine=++introToken;
 for(let i=0;i<26;i++){
  if(mine!==introToken||scene!=='alphabet')return;
  abcShow(i);
  await speak(abcClips(i));
  if(mine!==introToken)return;
  await delay(590)
 }
 if(mine===introToken){abcReading=false;abcControl()}
}
function alphabet(first=false){
 isle=0;review=false;abcReading=false;
 const keys=abcList.map(([c],i)=>btn('abcPick',c+(abcMastered().includes(c)?'<i>'+icon('tick')+'</i>':''),'abcKey colour'+i%4,c,i)).join('');
 show('alphabet',header(t('Kenal ABC','Learn ABC'),back(),homeBtn())+
 '<section class="abcPaper"><div class="abcViewer">'+circle('abcPrev','left',t('Sebelum','Previous'))+
 btn('abcReplay','','abcShow')+circle('abcNext','arrow',t('Seterusnya','Next'))+
 '</div><div class="abcHelp">'+icon('sound')+t('Sentuh gambar untuk dengar lagi','Tap the picture to listen again')+'</div></section>'+
 '<section class="abcGrid">'+keys+btn('abcAll','','abcAll')+'</section>'+
 '<div class="abcFoot">'+speaker()+workbook.link('wsABC')+go('abcPlay',t('Main','Play'))+'</div>');
 abcShow(first?0:letterAt);abcControl();
 if(first)speak(['abc_intro',260,...abcClips(0)])
}
function abcStart(){
 const mastered=abcMastered();
 const order=range(26).map(i=>(letterAt+i)%26);
 const list=order.filter(i=>!mastered.includes(abcLabel(i)));
 const rest=shuffle(order.filter(i=>!list.includes(i)));
 abcRound=shuffle(list.concat(rest).slice(0,5));
 abcStep=0;abcQuestion()
}
function abcQuestion(){
 failed=false;
 const i=abcRound[abcStep],c=abcLabel(i);
 abcFlipped=abcStep%2===1;
 const big=abcFlipped?c.toLowerCase():c;
 const q=abcFlipped?t('Cari huruf besar','Find the uppercase letter'):t('Cari huruf kecil','Find the lowercase letter');
 const options=pool(range(26),i).map(j=>{
  const l=abcLabel(j),v=abcFlipped?l:l.toLowerCase();
  return btn('abcAnswer',v,'abcChoice',v,j)
 }).join('');
 const progress=range(5).map(j=>'<i class="'+(j<abcStep?'got':j===abcStep?'current':'')+'">'+(j<abcStep?star:j+1)+'</i>').join('');
 show('abcQuiz',header(t('Padankan huruf','Match letters'),back(),homeBtn())+
 '<div class="abcSteps">'+progress+'</div><section class="panel abcQuestion"><h2>'+q+'</h2>'+
 btn('abcHear','<b>'+big+'</b><span>'+icon('sound')+'</span>','abcTarget',t('Dengar','Listen')+' '+big)+
 '<p id="abcHint" role="status">'+t('Pilih satu','Choose one')+'</p><div class="abcAnswers">'+options+'</div></section>'+
 '<div class="abcFoot">'+speaker()+btn('abcQuit',icon('left')+t('Lihat A–Z','See A–Z'),'abcQuit')+'</div>');
 speak([abcFlipped?'abc_big':'abc_ask',110,'abc_'+c])
}
async function abcAnswer(b,j){
 if(busy||scene!=='abcQuiz')return;
 const i=abcRound[abcStep],mine=epoch,c=abcLabel(i);
 const hint=$('#abcHint');
 if(i!==j){
  failed=true;
  hint.textContent=t('Cuba lagi, ya!','Try again!');
  b.classList.remove('wobble');void b.offsetWidth;b.classList.add('wobble');
  speak(['bm9',140,'abc_'+c],false);return
 }
 busy=true;
 const record=stat(35);record.correct++;if(!failed)record.first++;
 if(!record.skills.includes(c))record.skills.push(c);
 state.stats[35]=record;
 if(!abcMastered().includes(c))state.abcLetters=abcMastered()+c;save();
 b.classList.add('correct');hint.innerHTML=star+t('Betul!','Correct!');
 $('.abcTarget b').innerHTML=c+'<em>'+c.toLowerCase()+'</em>';
 chime('win');await Promise.all([speak([170,'abc_'+c],false),delay(1080)]);
 if(epoch!==mine)return;
 if(++abcStep<5)return abcQuestion();
 day();record.played++;state.today[35]=(state.today[35]||0)+1;
 state.history.unshift({date:dateLocal(),id:35});state.history=state.history.slice(0,12);
 state.stars++;save();
 show('abcWin',header(t('Kenal ABC','Learn ABC'),back(),homeBtn())+
 '<section class="panel abcPrize">'+draw('whale')+'<h2>'+t('Hebatnya!','Well done!')+'</h2><div class="abcGold">'+star+' +1 '+t('bintang','star')+'</div>'+
 '<div class="abcWon">'+abcRound.slice().sort((a,b)=>a-b).map(x=>'<b>'+abcLabel(x)+abcLabel(x).toLowerCase()+'</b>').join('')+'</div>'+
 '<p>'+abcMastered().length+' / 26 '+t('huruf dipadankan','letters matched')+'</p></section>'+
 '<div class="abcFoot">'+btn('abcQuit','A–Z','abcQuit')+go('abcAgain',t('Main lagi','Play again'),'repeat')+'</div>');
 chime('star');speak([390,'bm11'])
}
function abcAction(act,b,i){
 switch(act){
 case 'alphabet':alphabet(true);break;
 case 'abcPick':abcRead(i);break;
 case 'abcPrev':abcRead(letterAt-1);break;
 case 'abcNext':abcRead(letterAt+1);break;
 case 'abcReplay':abcRead(letterAt);break;
 case 'abcAll':abcAll();break;
 case 'abcQuit':alphabet();break;
 case 'abcPlay':case 'abcAgain':abcStart();break;
 case 'abcHear':abcEnable();speak(lastClips);break;
 case 'abcAnswer':abcAnswer(b,i);break
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='alphabet')abcStop()});

'use strict';
// Layered SVG puppets. Each panel has its own paint servers, terrain and poses.
const pictureBook=(()=>{
 let counter=0;
 const path=(d,c,s='none',w=0)=>`<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`;
 const stroke=(d,c,w=3)=>path(d,'none',c,w);
 const el=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
 const dot=(x,y,r,c)=>el(x,y,r,r,c);
 const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
 const at=(x,y,z,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${z})">${body}</g>`;
 const pose=(cls,body,x=0,y=0)=>`<g class="${cls}" style="transform-origin:${x}px ${y}px">${body}</g>`;
 const repeat=(n,fn)=>range(n).map(fn).join('');
 const W='#fff',ink='#302037',peach='#ffc175',choc='#733512',cream='#ffe2a8',tan='#b36529',br='#512410',pink='#ff7b81';
 const eyes=(x,y,r)=>pose('rbBlink',el(x,y,r*.85,r*1.1,ink)+dot(x-r*.24,y-r*.47,r*.35,W)+dot(x+r*.32,y+r*.42,r*.14,W),x,y);
 const smile=(x,y,d)=>stroke(`M${x-d} ${y}q${d/2} ${d*.88} ${d} 0q${d/2} ${d*.88} ${d} 0`,br,2.5);
 const heart=path('M0 11Q-22-3-11-10Q-5-14 0-7Q6-14 12-9Q21-3 0 11','#ff4778',W,1.8);
 const glint=path('M0-14Q2-1 11 0Q2 2 0 14Q-2 2-11 0Q-2-1 0-14','#fff9a2');
 const fish=(c='#178dd6',fin='#0b5fac')=>path('M15 0Q34 -14 31 -9L30 10Q30 15 15 0',fin)+path('M-5 -8Q0 -25 10 -9M-5 8Q2 25 10 9',fin)+el(0,0,21,12,c)+path('M-18 5Q-10 11 17 4 Q0 21-18 5','#fff8c3')+dot(-11,-2,4,W)+dot(-12,-2,2.7,ink)+path('M0 0Q9-7 9 4 Q7 8 0 0',fin);
 const pine=(c='#178761',l='#4fc456')=>rect(-7,-62,14,68,'#7d4824',5)+path('M0-153Q-17-115-37-93L-23-92L-49-57L-31-56L-61-19Q-19-4 0-17Q26-7 59-20L35-55L49-57L25-93L38-93Z',c)+path('M0-153Q-17-115-37-93L-23-92L-49-57L-31-56L-61-19Q-37-14-12-28L0-45L-20-42L4-84L-13-78L6-118Z',l);
 const leaf=(x,y,r,c)=>at(x,y,1,path('M0 2Q-29-19-9-43Q17-37 0 2',c)+stroke('M-6-28L0 0','#ffffff65',2),r);
 function forest(n){
  return rect(0,0,400,310,'url(#dawn)')+
   dot(316,46,31,'#fff8bb')+pose('rbDrift',el(89,46,48,10,'#efffff')+dot(70,39,15,'#efffff')+dot(92,30,23,'#efffff'))+
   path('M0 176Q78 58 159 120Q237 42 328 97L400 65V218H0','#73cdab')+
   repeat(11,i=>at(i*42-3,167+(i%4)*12,.51+(i%3)*.12,pine('#37a986','#6ecf8f')))+
   [[14,192,1.42],[78,182,.84],[331,175,.93],[402,173,1.66]].map(([x,y,k])=>at(x,y,k,pine())).join('')+
   path('M0 167Q100 151 192 174Q301 146 400 178V310H0','url(#meadow)')+
   repeat(14,i=>el((i*67+34)%400,188+i*8,7+(i%3)*8,2.2,'#ecff9d'))+
   (n===4?path('M0 177Q102 177 128 219T189 310H0','#31bfda','#f3ffee',5)+stroke('M0 222h42m-18 26h53M5 271h32','#9cf7ef',5):'')+
   [-1,1].map(sign=>at(sign<0?12:389,300,1,repeat(6,i=>leaf(0,0,i*22-56,i%2?'#44b937':'#008852'))+repeat(3,i=>dot(i*15-18,4-i*5,7,'#fff')+dot(i*15-18,4-i*5,3,'#ffb229')))).join('')
 }
 function bearFace(){
  const ear=dot(0,0,22,br)+dot(0,0,19,tan)+dot(0,0,12,'#803819')+dot(1,2,9,'#f59861');
  return at(-44,-42,1,ear)+at(43,-43,1,ear)+
   path('M-61 2Q-60-50-17-55L-19-63L-2-57L6-66L11-56Q54-55 62-6Q71 51 4 57Q-64 60-61 2','url(#fur)',br,3)+
   path('M-32-37q8-9 15-4M15-42q11-3 18 5','none','#75320f',3.8)+
   eyes(-26,-10,8.5)+eyes(26,-10,8.5)+el(-42,9,9,4,'#ee8861')+el(43,9,9,4,'#ee8861')+
   el(0,22,33,26,cream)+path('M-14 10C-16-1 16-1 14 10Q1 30-14 10',ink)+el(-5,6,5,2,'#ffffff99')+
   stroke('M0 14v10',br,3)+smile(0,24,16)
 }
 function bear(n){
  const leg=(x,y,k,near)=>at(x,y,1,pose('rbLeg rbL'+k,
   path('M-21-48Q-29-26-17 9L-19 17Q-35 23-30 36Q-26 41 10 39Q24 37 21 20L22-46',near?'url(#fur)':'#873c19',br,3)+
   stroke('M-20 38q-3-6 2-9m7 9q-3-5 2-9',br,2.1),0,-39));
  return pose('rbBear',
   pose('rbWag',dot(139,-24,18,tan)+dot(144,-29,10,'#d48d46'),128,-14)+
   leg(-27,49,1,false)+leg(69,48,3,false)+
   path('M-80 1Q-86-87-20-78Q15-80 64-68Q147-66 146 5Q146 62 55 60Q-86 62-80 1','url(#coat)',br,3)+
   path('M-48 20Q6 62 104 41Q50 70-41 45','#f1a356')+
   leg(114,61,4,true)+leg(12,62,2,true)+
   pose('rbHead',at(-49,-34,1.09,bearFace()),-6,-12)+
   (n===3?[-32,7,65,109].map((x,i)=>at(x,123,1,pose('rbNum n'+i,dot(0,0,15,'#fffbd6')+`<text y="6" font-size="19" font-family="Fredoka,sans-serif" fill="#8a4218" text-anchor="middle">${i+1}</text>`))).join(''):'')
  ,0,96)
 }
 function bearScene(n){
  const size=[1.03,1.15,1.35,.98,.97,.74][n],x=[183,178,204,182,227,202][n],y=[163,170,202,144,147,175][n];
  return forest(n)+el(205,251,129*size,13,'#305f273d')+
   at(x,y,size,bear(n))+
   (n===1?at(42,84,.97,pose('rbTwinkle',glint))+at(351,97,1.3,pose('rbTwinkle',glint))+'':'')+
   (n===2?at(270,89,1,pose('rbTwinkle',glint))+at(298,116,.74,pose('rbTwinkle',glint))+at(322,147,1.1,pose('rbTwinkle',glint)):'')+
   (n===4?at(173,153,1.3,pose('rbCatch',fish('#37ceff','#146ebc')))+el(64,247,32,3,'#d5ffff')+at(214,68,1.1,pose('rbLift',heart)):'')+
   (n===5?at(27,280,1.64,pine())+at(390,276,1.49,pine())+at(92,263,.69,pine())+at(316,269,.62,pine()):'')
 }
 function whale(){
  return pose('rbSwim',
   pose('rbFluke',path('M85 1Q129-28 124-71Q90-68 87-102Q116-105 134-90Q146-115 180-114Q176-77 148-73Q156-27 107 29','url(#blueBody)','#114a94',3),106,0)+
   path('M-142 3Q-139-66-59-68Q-10-69 29-43Q86-4 116-26L121 11Q57 87-61 69Q-147 59-142 3','url(#blueBody)','#114a94',3)+
   path('M-141 7Q-94 29-37 20Q33 28 91 32Q52 79-64 68Q-130 63-141 7','#c7f2ff')+
   repeat(6,i=>stroke(`M${-128+16*i} ${18+i*.8}q6 23 35 ${42+i}`,'#87c6e1',2.8))+
   stroke('M-140 5Q-94 31-49 16','#153d7b',4)+
   repeat(11,i=>el(-79+i*11,-44+(i*17)%22,3.7,2.2,'#c9fbff94'))+
   el(-107,-34,13,5,'#d3faff9c')+eyes(-39,-6,10)+el(-21,6,10,4,'#ef8fab')+
   pose('rbFlipper',path('M10 15Q4 51 72 72Q94 76 67 43L34 7','url(#blueBody)','#165293',3),18,18)
  )
 }
 function sea(n){
  const top=n===4;
  return rect(0,0,400,310,'url(#ocean)')+
   (top?rect(0,0,400,134,'url(#dawn)')+dot(331,41,26,'#fffac2')+stroke('M10 133H400','#dbffff',7):
   path('M56 0H133L29 269H0ZM158 0H190L83 272H65ZM290 0H350L248 249H193','#d4ffff30'))+
   stroke(`M0 ${top?132:14}q25 12 50 0t50 0t50 0t50 0t50 0t50 0t50 0t50 0`,'#fafffdb8',4)+
   repeat(14,i=>at(13+i*29,top?264-i%4*21:63+(i*71)%205,1,pose('rbRise b'+i%3,el(0,0,4+i%4,4+i%4,'#e9fcff30')+dot(-1,-3,1.7,W))))+
   path('M0 251Q158 283 240 266T400 243V310H0','#1663ae')+
   path('M0 269Q72 247 192 285Q329 256 400 262V310H0','#50cecb')+
   [0,76,354,398].map((x,i)=>at(x,298,1,repeat(5,j=>leaf(0,0,-56+24*j,j%2?'#38dfa7':'#07a683'))+stroke('M-10 0V-56M-10-27Q-34-21-32-47M-10-14Q15-18 12-35',i%2?'#f59cab':'#fd715e',8))).join('')
 }
 function krill(){
  return path('M-14 -3Q-12-16 2-11Q18-5 7 7L15 12L6 14L5 9Q-1-5-14-3','#ff9272','#b24746',1.7)+dot(-8,-7,2,ink)+stroke('M-12-6Q-21-19-23-9M-6-3l-6 7M1 0l-4 6M6 4l-4 6','#ff9b6d',1.8)
 }
 function whaleScene(n){
  const [x,y,z]=[[191,163,1.04],[191,156,1.12],[204,151,.77],[174,151,1.08],[184,193,.96],[240,155,.9],[185,155,.95]][n];
  return sea(n)+
   (n===1?at(62,53,1,pose('rbDrift',dot(0,0,36,'#1786e8')+path('M-25-24L-9-33L3-26L6-12L-11-10L-7 2L-27-6ZM-4 0L19 5L8 25L-2 30L-6 17L-15 11ZM9-30Q33-22 35-5L17-5L7-16','#76df6f')+el(-11,-23,10,4,'#ffffffab'))):'')+
   (n===2||n===6||n===1?repeat(n===2?8:3,i=>at(51+35*i,220+i%2*19,.45+i%2*.12,pose('rbDrift',fish(i%2?'#ff9b34':'#fff75b','#ff7751')))): '')+
   at(x,y,z,whale())+
   (n===3?pose('rbShine',stroke('M76 237Q140 262 248 229T349 102','#fff7a1',4)+at(348,102,1,glint)):'')+
   (n===4?el(122,130,13,3,'#084482')+pose('rbSpray',path('M120 131Q114 72 61 79C37 85 69 20 122 98C126 53 184 24 193 70Q146 62 126 131','#dbfdff','#83deff',3)+repeat(9,i=>dot(44+20*i,39+(i*17)%34,4+i%4,'#e6ffff')),121,130):'')+
   (n===5?repeat(7,i=>at(36+i%3*26,104+i*20,.72,pose('rbKrill b'+i%3,krill()))):'')+
   (n===6?at(81,52,1.25,pose('rbLift',heart))+at(108,65,.85,pose('rbLift',heart)):'')
 }

 const hat=path('M-33 4L-30-27Q-31-40 0-39Q33-38 32-28L35 3Z','#296ddd','#173e86',3)+rect(-33,-12,67,11,'#ff5266',2)+el(0,3,48,9,'#0e4389')+el(0,0,47,7,'#4a94f8');
 function rat(){
  return pose('rbRat',pose('rbWag',stroke('M0-14Q-43-2-62-16T-76-6','#ce6c71',4),-11,-15)+
   el(0,-22,24,26,'#887467')+el(0,-16,14,16,'#ffdfc1')+el(18,-2,11,5,peach)+el(-12,-2,11,5,peach)+
   pose('rbHead',dot(-21,-67,18,'#8c7d76')+dot(-21,-67,13,pink)+dot(16,-71,16,'#8c7d76')+dot(16,-71,11,pink)+
   path('M-29-48Q-32-80 5-74L38-49Q35-27 2-27Q-29-29-29-48','#a9968a',br,2)+eyes(12,-57,6)+el(24,-41,14,10,'#f7d7bc')+dot(37,-47,6,pink)+stroke('M27-40q-5 8-12 1',ink,2),0,-36),0,0)
 }
 function cat(){
  const gold='url(#ginger)', stripe='#d86814';
  return pose('rbCat',
   pose('rbTail',stroke('M32 72 Q114 80 80 28 Q64 9 62 30','#bd5514',29)+stroke('M32 72 Q114 80 80 28 Q64 9 62 30','#ff9f2c',22)+stroke('M62 29q0-10 9-8','#ffe2b4',20),41,72)+
   el(5,39,57,58,gold)+el(-8,46,36,48,cream)+el(36,74,27,20,gold)+
   el(-22,91,21,10,'#fff5da')+el(21,91,21,10,'#fff5da')+
   pose('rbPaw',stroke('M-36 24Q-55 42-69 41',stripe,28)+stroke('M-36 24Q-55 42-69 41','#ffa335',24)+dot(-69,41,12,'#fff2d4'),-36,24)+
   stroke('M24 28Q27 51 13 69','#f49c28',24)+el(12,72,15,12,'#fff5da')+
   rect(-37,-2,74,19,'#d92f43',8)+dot(-5,18,10,'#ffc61e')+dot(-7,15,3,'#fff890')+
   pose('rbCatHead',path('M-61-56Q-78-129-34-88Q-3-98 32-86Q84-133 63-54C90 23-78 33-61-56',gold,'#963d0d',3)+
   path('M-56-68L-58-92L-40-80ZM41-78L60-95L57-66Z','#ff988c')+path('M-26-89Q-12-59-10-92M-3-92Q4-50 10-92M19-88Q22-58 32-85 M-60-38L-40-33L-58-28M65-44L42-38L63-34',stripe)+
   eyes(-31,-45,11)+eyes(23,-45,11)+el(-20,-15,24,18,'#fff2cf')+el(10,-15,24,18,'#fff2cf')+
   path('M-15-28Q-6-34 4-28Q-5-10-15-28',pink,br,1.5)+smile(-5,-16,12)+stroke('M-37-18L-76-24M-37-13L-72-6M33-18L78-25M35-11L79-5','#8f461f',2.4),1,-8)
   ,0,92)
 }
 const mat=el(0,5,134,35,'#2160ae')+el(0,0,134,33,'#4acbff')+el(0,0,112,27,'#168de1')+el(0,0,99,23,'#64d6ff')+el(0,0,74,16,'#34b3ef');
 function lounge(n){
  return rect(0,0,400,310,'#fff1bc')+repeat(15,i=>rect(i*30,0,12,210,'#ffe9ab'))+
   rect(18,17,142,139,'#df8341',12)+rect(24,23,130,127,'#8ddfff',8)+dot(116,54,19,'#fff68a')+
   path('M24 110Q62 65 95 102Q123 87 154 103V150H24','#7ccb58')+rect(80,23,9,127,W)+rect(24,79,130,8,W)+rect(10,145,158,13,'#a55236',4)+
   path('M0 0H70Q59 45 34 85L51 166L0 171M180 0H109Q120 70 141 86L125 169L182 170','#ff887b')+stroke('M4 86l31-4M142 83l36 3','#ffbb33',9)+
   rect(0,185,400,125,'#ffbe70')+rect(0,179,400,10,'#b36534')+repeat(6,i=>stroke(`M${45+i*60} 190L${i*93-40} 313`,'#e59b57',2))+
   rect(326,132,78,89,'#a55523',6)+rect(331,140,72,41,'#d68533',3)+dot(367,159,4,'#ffe480')+
   repeat(5,i=>leaf(357,102,i*29-40,i%2?'#1eb46f':'#249054'))+path('M331 94H382L376 132H339Z','#e05c4a')+rect(329,95,55,11,'#ff7360',4)+
   at(n<5?228:201,248,n<5?.98:1.35,mat)
 }
 function catScene(n){
  const x=n<5?248:234;
  return lounge(n)+at(x,145,1,cat())+
   (n?at([0,61,67,67,67,128,128,128][n],241,1,rat()):'')+
   (n>=3?at(n===3?164:n===4?67:127,n===3?155:169,1,pose('rbHat',hat),-9):'')+
   (n===1?at(147,72,1,pose('rbTwinkle',glint)):'')+
   (n>5?at(100,60,1.1,pose('rbLift',heart))+at(145,48,1.52,pose('rbLift',heart))+at(177,26,.86,pose('rbLift',heart)):'')+
   (n===7?repeat(7,i=>at(i*63+17,28+(i%3)*40,1,pose('rbTwinkle',glint))):'')
 }
 function gradient(id,a,b){return `<linearGradient id="${id}" x1="0" y1="0" x2=".24" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`}
 function svg(content,id='',box='0 0 400 310'){
  const defs=gradient('fur','#e49445','#a84e19')+gradient('coat','#c37232','#914114')+gradient('blueBody','#63d2ff','#2361bc')+gradient('dawn','#7adeff','#f5ffd3')+gradient('meadow','#cdec6e','#71cb37')+gradient('ocean','#1bd1f2','#17469c')+gradient('ginger','#ffc854','#f58a1e');
  const prefix='rb'+(++counter)+'_';
  return `<svg class="img rbArt ${id}" viewBox="${box}" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round" preserveAspectRatio="xMidYMid meet"><defs>${defs}</defs>${content}</svg>`.replaceAll('url(#','url(#'+prefix).replaceAll('id="','id="'+prefix)
 }
 function scene(key,n){return svg(({bear:bearScene,cat:catScene,whale:whaleScene})[key](n),'rb'+key+' frame'+n)}
 function symbol(key){
  let s;
  switch(key){
   case 'bear':s=at(60,65,.82,bearFace());break;
   case 'cat':s=at(54,60,.56,cat());break;
   case 'blue whale':s=at(54,64,.33,whale());break;
   case 'rabbit':s=[36,84].map((x,i)=>at(x,43,1,el(0,-16,14,26,'#dbc9d6')+el(0,-16,7,19,'#ff91ae'),i?13:-13)).join('')+el(60,74,44,37,'#e4d2dd')+eyes(42,69,6)+eyes(78,69,6)+dot(60,81,6,pink)+smile(60,88,11);break;
   case 'big':case 'small':s=at(54,61,key==='big'?.41:.21,bear(0));break;
   case 'black':case 'white':case 'brown':s=dot(60,60,43,'#9ecde0')+dot(60,60,39,key==='brown'?'#9c552a':key);break;
   case 'two':case 'four':case 'six':s=`<text x="60" y="93" text-anchor="middle" fill="#15558d" font-family="Fredoka" font-size="96">${({two:2,four:4,six:6})[key]}</text>`;break;
   case 'forest':s=at(32,100,.54,pine())+at(90,106,.48,pine())+at(62,111,.68,pine('#0c9669','#71db58'));break;
   case 'pond':s=el(60,72,58,31,'#7fc542')+el(60,72,49,22,'#42cfff')+stroke('M25 59V36M37 62V25','#488632',4)+stroke('M25 42V29M37 32V17',tan,7)+stroke('M50 67h24M62 78h27',W,3);break;
   case 'ocean':s=dot(72,35,23,'#ffd319')+['#76eeff','#1baffa','#005fa7'].map((c,i)=>at(0,i*16,1,path('M6 52Q25 34 38 48T75 48T114 47V67Q95 55 75 67T38 67T6 70Z',c))).join('');break;
   case 'krill':s=at(65,62,2.65,krill());break;
   case 'mat':s=at(60,64,.43,mat);break;
   case 'rat':s=at(67,109,1.12,rat());break;
   case 'hat':s=at(60,76,1.12,hat,-8);break;
   case 'chair':s=rect(19,12,80,56,tan,9)+rect(28,20,62,35,peach,7)+rect(22,68,10,41,tan)+rect(88,68,10,41,tan)+rect(12,63,97,18,'#e28b3c',6);break;
   case 'bed':s=rect(5,27,11,70,tan,5)+rect(103,52,12,45,tan,5)+rect(15,46,28,19,'#9ecdee',6)+rect(40,39,64,35,'#ef7775',9)+rect(11,68,99,13,tan,5);break;
   default:return draw(({house:'rumah',banana:'pisang',apple:'epal',fish:'ikan',shoe:'kasut'})[key]||key)
  }
  return svg(s,'rbSymbol','0 0 120 120')
 }
 return {scene,symbol}
})();

'use strict';
// IDs 16 and 17 remain available to identify previously earned stickers.
// The new stories and ABC have independent records, even after an upgrade.
const isStory=id=>id>=32&&id<=34;
const bookIDs=[32,33,34];
const newDaily=(id,i)=>id===4?36:id===5?37:id===16||id===17?32+(i+Math.floor(Date.now()/518400000)+(id-16))%3:id;
function lessonIds(i){
 if(i===2)return [12,13,14,15,...bookIDs,...[16,17].filter(x=>stat(x).played)];
 if(i===0)return [35,0,1,2,3,36,37,...[4,5].filter(x=>stat(x).played)];
 return range(i===4?8:6,i*6)
}
for(const [i,storyBook] of stories.entries()){
 const sticker='book_'+['bear','blue whale','cat'][i];
 cards.push([storyBook.title,storyBook.title,sticker]);stickers.push(sticker)
}
cards.push(['Kenal ABC','Learn ABC','abcBadge']);stickers.push('abcBadge');
function libraryTile(){
 return btn('library','<div class="rbCast">'+['bear','blue whale','cat'].map(pictureBook.symbol).join('')+'</div><span>Reading Time<small>'+t('3 cerita','3 stories')+'</small></span><i>'+icon('play')+'</i>','tile tile4 rbLibrary')
}
let bookIndex=0,bookPage=0,autoRead=false,readingSession=0;
function library(){
 isle=2;review=false;autoRead=false;
 show('library',header('Reading Time',back(),homeBtn())+
 '<p class="shelfTip">'+t('Pilih satu cerita','Choose a story')+'</p><div class="bookShelf">'+stories.map((b,i)=>
 btn('openBook',pictureBook.scene(b.key,[0,0,5][i])+'<span>'+b.title+'<small>'+b.lines.length+' '+t('ayat','lines')+' · '+b.quiz.length+' '+t('soalan','questions')+'</small></span><i>'+(stat(i+32).played?star:icon('play'))+'</i>','storyCover',b.title,i)).join('')+'</div>');
 speak(['book_pick'])
}
const narrateKey=(part,index)=>'book_'+stories[bookIndex].key+'_'+part+index;
function readingText(line){
 return '<span lang="en">'+line.split(' ').map(w=>'<span class="rbWord">'+w+'</span>').join(' ')+'</span>'
}
// Sync highlights to the sound device, including after a replay.
function markReading(name,source,context){
 const times=storyTimes[name.slice(5)];
 if(!times||!['reader','playing'].includes(scene))return;
 if(scene==='playing'&&name!==narrateKey('q',pos))return;
 const words=app.querySelectorAll('.rbWord');
 const since=context.currentTime;
 let was=-1;
 function follow(){
  let idx=-1;
  if(active===source&&!muted&&state.sound){
   const elapsed=(context.currentTime-since)*1000;
   while(idx+1<times.length&&times[idx+1]<=elapsed)idx++
  }
  if(idx!==was){
   if(words[was]&&words[was].rbSource===source)words[was].classList.remove('readingNow');
   if(words[idx]){words[idx].classList.add('readingNow');words[idx].rbSource=source}
   was=idx
  }
  if(idx>=0)requestAnimationFrame(follow)
 }
 follow()
}
function openBook(i){
 bookIndex=i;lesson=i+32;isle=2;high=false;bookPage=0;
 const book=stories[i];
 questions=book.quiz.map(([text,ans,...others],j)=>({
  id:lesson,x:j,ans,clips:['book_'+book.key+'_q'+j],
  text:readingText(text),
  options:shuffle([ans,...others]).map(v=>opt(v,pictureBook.symbol(v)+'<small lang="en">'+v+'</small>',v)),
  success:['book_'+ans.replace(' ','_')]
 }));
 pos=0;reader()
}
function reader(){
 autoRead=state.sound;
 const book=stories[bookIndex];
 show('reader',header(book.title,back(),speaker())+
 '<div class="rbNav">'+circle('readPrev','left','Previous sentence')+'<span id="rbPages"></span>'+circle('readNext','arrow','Next sentence')+'</div>'+
 '<section class="panel rbPanel">'+btn('readAgain','','rbWindow','Replay this scene')+
 btn('readAgain','','rbSentence','Read this sentence')+
 '<div class="rbTools">'+btn('readAuto','','rbFlow')+btn('readAgain',icon('repeat')+t('Ulang','Replay'),'rbFlow')+'</div></section>'+
 '<div class="rbFoot">'+go('readGo','Next','play')+'</div>');
 readSentence()
}
function rbButtons(){
 const b=$('.rbFlow');if(scene!=='reader'||!b)return;
 b.innerHTML=(autoRead?icon('pause')+t('Jeda','Pause'):icon('play')+t('Baca','Read'));
 b.setAttribute('aria-pressed',String(autoRead));
}
function stopReading(){++readingSession;autoRead=false;silence();rbButtons()}
function readSoundOn(){
 if(!state.sound){state.sound=true;save();$('.speaker').innerHTML=icon('sound')}
}
async function readSentence(){
 const mine=++readingSession,where=epoch;
 const book=stories[bookIndex],last=bookPage===book.lines.length-1;
 const text=book.lines[bookPage];
 $('.rbFoot .cta').classList.remove('readyQuiz');
 $('#rbPages').innerHTML='<b>'+(bookPage+1)+' / '+book.lines.length+'</b><span>'+book.lines.map((v,i)=>'<i class="'+(i<=bookPage?'seen':'')+'"></i>').join('')+'</span>';
 $('[data-a=readPrev]').disabled=bookPage===0;
 $('[data-a=readNext]').disabled=last;
 $('.rbWindow').innerHTML=pictureBook.scene(book.key,bookPage);
 $('.rbSentence').innerHTML=readingText(text);
 $('.rbSentence').setAttribute('aria-label',text);
 $('.rbFoot .cta').innerHTML=last?icon('play')+t('Jom jawab','Answer questions'):t('Seterusnya','Next sentence')+icon('arrow');
 rbButtons();
 const start=performance.now();
 await speak([narrateKey('s',bookPage)]);
 if(mine!==readingSession||where!==epoch||!autoRead)return;
 await delay(Math.max(5300-(performance.now()-start),2400));
 if(mine!==readingSession||where!==epoch||muted||!autoRead)return;
 if(last){
  autoRead=false;rbButtons();
  $('.rbFoot .cta').classList.add('readyQuiz');
  speak(['book_tap'],false)
 }else {bookPage++;readSentence()}
}
function storyQuestion(){
 const book=stories[bookIndex];
 current=questions[pos];failed=false;
 show('playing',header(book.title,back(),homeBtn())+bar()+
 '<section class="panel exercise"><div class="prompt"><h2>'+current.text+'</h2>'+circle('repeat','sound','Replay question','listen')+'</div>'+
 '<div class="challenge">'+btn('readClue',pictureBook.scene(book.key,[0,0,5][bookIndex])+'<span>'+icon('repeat')+t('Lihat semula','Look again')+'</span>','rbClue')+'</div>'+
 '<div class="guideText" aria-live="polite">'+t('Pilih satu','Choose one')+'</div><div class="answers">'+answers()+'</div></section>'+
 '<div class="bottom">'+speaker()+'<span>'+(pos+1)+' / '+questions.length+'</span>'+starBtn()+'</div>','rbQuiz');
 speak(current.clips)
}
const relatedPage=()=>[[0,2,3,4,5,1],[0,2,5],[0,1,4,5]][bookIndex][pos];
function revealScene(){
 const b=$('.rbClue');
 if(!b)return;
 b.innerHTML=pictureBook.scene(stories[bookIndex].key,relatedPage())
}
async function storyClue(){
 if(busy)return;
 readSoundOn();revealScene();
 const e=epoch;
 await speak([narrateKey('s',relatedPage())],false);
 if(e===epoch&&!busy&&!muted&&scene==='playing'&&state.sound&&!active){
  const b=$('.rbClue');
  if(b&&!b.querySelector('span'))b.insertAdjacentHTML('beforeend','<span>'+icon('repeat')+t('Lihat semula','Look again')+'</span>')
 }
}
function storyAction(act,value){
 switch(act){
 case 'library':library();break;
 case 'openBook':openBook(value);break;
 case 'readPrev':case 'readNext':case 'readGo':
  if(act==='readGo'&&bookPage===stories[bookIndex].lines.length-1){stopReading();play();return}
  bookPage=Math.max(0,Math.min(stories[bookIndex].lines.length-1,bookPage+(act==='readPrev'?-1:1)));
  readSentence();break;
 case 'readAgain':readSoundOn();readSentence();break;
 case 'readAuto':if(autoRead)stopReading();else {readSoundOn();autoRead=true;readSentence()}break;
 case 'readClue':storyClue();break
 }
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='reader')stopReading()});

Object.assign(storyTimes,{"bear_s0": [0, 285, 469, 598], "bear_s1": [0, 242, 610, 923], "bear_s2": [0, 212, 562, 929, 1444], "bear_s3": [0, 202, 569, 955, 1194], "bear_s4": [0, 206, 555, 1088, 1254, 1566], "bear_s5": [0, 199, 603, 1081, 1247, 1375], "whale_s0": [0, 291, 500, 651, 1125], "whale_s1": [0, 261, 507, 697, 1625, 2288, 2534], "whale_s2": [0, 243, 736, 944, 1152], "whale_s3": [0, 231, 515, 628, 1613, 2295], "whale_s4": [0, 270, 857, 1085, 1501, 1747], "whale_s5": [0, 262, 679, 1361, 2611, 3084], "whale_s6": [0, 386, 992, 1163, 1863], "cat_s0": [0, 181, 685, 1151, 1338, 1431], "cat_s1": [0, 187, 709, 1064, 1176], "cat_s2": [0, 183, 668, 1135, 1340, 1545], "cat_s3": [0, 159, 626, 962, 1073], "cat_s4": [0, 184, 631, 930, 1061, 1564, 1751, 1900], "cat_s5": [0, 178, 626, 775, 943, 1391, 1876, 2044, 2193], "cat_s6": [0, 173, 527, 957, 1162], "cat_s7": [0, 237]});
const wsVocab=[["a", "apple", "epal"], ["b", "ball", "bola"], ["c", "cat", "kucing"], ["d", "dog", "anjing"], ["e", "egg", "egg"], ["f", "fish", "ikan"], ["g", "goat", "goat"], ["h", "hat", "hat"], ["i", "insect", "bee"], ["j", "jam", "jam"], ["k", "key", "key"], ["l", "lion", "singa"], ["m", "moon", "moon"], ["n", "nest", "nest"], ["o", "octopus", "octopus"], ["p", "pig", "pig"], ["q", "queen", "queen"], ["r", "rabbit", "rabbit"], ["s", "sun", "sun"], ["t", "tree", "tree"], ["u", "umbrella", "payung"], ["v", "van", "van"], ["w", "water", "water"], ["x", "box", "box"], ["y", "yellow", "yellow"], ["z", "zebra", "zebra"]];
// Same centre-line guides as the number and vowel exercises. One path per stroke.
Object.assign(tracePaths,{
 B:['M52 32V169','M52 32H100C167 32 167 96 100 96H52','M52 96H102C176 96 176 169 102 169H52'],
 b:['M59 30V169','M59 101C78 63 143 69 143 123S80 184 59 146'],
 C:['M151 53C115 8 43 28 43 100S115 192 151 147'],c:['M136 90C108 60 57 79 57 124S110 185 138 154'],
 D:['M53 32V169','M53 32H88C179 32 179 169 88 169H53'],d:['M141 30V169','M141 101C122 63 57 69 57 123S120 184 141 146'],
 F:['M55 33V169','M55 33H148','M55 100H129'],f:['M134 37Q95 21 95 66V169','M62 82H131'],
 G:['M151 56C108 8 39 37 39 100S112 190 155 148V105H105'],
 g:['M138 96C114 59 58 71 58 121S115 180 138 147','M138 76V167Q135 221 68 196'],
 H:['M48 32V169','M152 32V169','M48 102H152'],h:['M59 30V169','M59 112C68 66 139 61 139 111V169'],
 J:['M141 32V123C141 186 52 186 52 132','M85 32H141'],j:['M110 80V174Q110 213 73 202','M110 39v1'],
 K:['M53 32V169','M150 32L54 113','M93 81L151 169'],k:['M59 30V169','M133 76L59 135','M90 111L141 169'],
 L:['M60 32V169H150'],l:['M100 32V169'],
 M:['M35 169V32L100 128L165 32V169'],m:['M35 78V169','M35 108C44 65 100 65 100 110V169','M100 108C109 65 165 65 165 110V169'],
 N:['M47 169V32L153 169V32'],n:['M59 78V169','M59 112C68 66 139 61 139 111V169'],
 P:['M55 32V169','M55 32H108C172 32 172 107 108 107H55'],p:['M59 78V205','M59 101C78 63 143 69 143 123S80 184 59 146'],
 Q:[tracePaths.O[0],'M113 131L157 177'],q:['M141 96C122 63 57 69 57 123S120 184 141 146','M141 78V205'],
 R:['M55 32V169','M55 32H108C172 32 172 103 108 103H55','M98 103L154 169'],
 r:['M73 78V169','M73 122Q88 72 136 79'],
 S:['M143 52C104 6 13 51 63 89C90 111 153 94 151 137S71 182 48 149'],
 s:['M134 89C101 61 40 88 78 113C96 125 144 118 137 149S77 174 61 156'],
 T:['M38 32H162','M100 32V169'],t:['M91 46V145Q91 178 131 164','M59 86H130'],
 V:['M39 32L100 169L161 32'],v:['M56 78L100 169L144 78'],
 W:['M23 32L60 169L100 66L140 169L177 32'],w:['M32 78L64 169L100 94L136 169L168 78'],
 X:['M47 32L153 169','M153 32L47 169'],x:['M60 78L140 169','M140 78L60 169'],
 Y:['M43 32L100 103L157 32','M100 103V169'],y:['M55 78L100 164','M144 78L81 205'],
 Z:['M48 32H152L48 169H152'],z:['M60 78H140L60 169H140']
});
// A path can be continued from its last point after lifting a finger.
function wsGuide(svg,strokes,done,tolerance=15){
 const tags=strokes.map((d,i)=>`<path class="wsTrack" d="${d}"/><path class="wsDash" d="${d}"/><path class="wsInk" d="${d}"/>`).join('');
 svg.insertAdjacentHTML('beforeend',tags+'<circle class="wsTip" r="8"/>');
 const guide=svg.querySelector('.wsTip');
 const routes=Array.from(svg.querySelectorAll('.wsInk'),el=>{
  const len=el.getTotalLength();el.style.strokeDasharray=len+' '+(len+2);el.style.strokeDashoffset=len;
  return {el,len}
 });
 let stroke=0,distance=0,pointer=null;
 const tip=()=>{const p=routes[stroke].el.getPointAtLength(distance);guide.setAttribute('cx',p.x);guide.setAttribute('cy',p.y)};
 tip();
 function follow(e){
  if(busy||stroke>=routes.length||!svg.isConnected)return;
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const {el,len}=routes[stroke];
  let best=tolerance,at=-1;
  const limit=Math.min(len,distance+tolerance*2.45);
  for(let s=distance;s<=limit;s+=1.5){
   const dot=el.getPointAtLength(s),d=Math.hypot(dot.x-p.x,dot.y-p.y);
   if(d<best){best=d;at=s}
  }
  if(at<0)return;
  distance=at;el.style.strokeDashoffset=len-distance;
  if(len-distance<Math.min(9,len*.24+1)){
   el.style.strokeDashoffset=0;distance=0;
   if(++stroke===routes.length){guide.remove();done();return}
  }
  tip()
 }
 svg.onpointerdown=e=>{
  if(pointer!==null||!e.isPrimary)return;
  pointer=e.pointerId;svg.setPointerCapture(pointer);follow(e)
 };
 svg.onpointermove=e=>{if(e.pointerId===pointer)follow(e)};
 svg.onlostpointercapture=svg.onpointercancel=svg.onpointerup=e=>{if(e.pointerId===pointer)pointer=null}
}
for(const [i,w,n] of [[2,'cawan',25],[5,'feri',26],[6,'gajah',27],[12,'mata',28]]){
 abcList[i]=[abcLabel(i),w,w,'ws_parts'+n]
}
cards.push(['Maze Huruf','Letter Maze','rabbit'],['Anggota badan','Body Parts','kepala']);
stickers.push('carrot','teddy');
const workbook=(()=>{
 const abc='abcdefghijklmnopqrstuvwxyz',vowels='aiueo';
 const colours=['#ff7778','#56c6ff','#8ddd6e','#ffd544','#c797f6'];
 const wsWord=c=>'abc_'+c.toUpperCase();
 const idFor=k=>({wsABC:35,wsVowel:0}[k]);
 const actionMap={};
 const ws={};
 const link=k=>btn(k,draw('pencil')+t('Latihan','Worksheets'),'wsLink');
 function page(head,tip,body,clips,progress='',reset=false,kind=''){
  ws.clips=clips;
  show('sheet',header(head)+`<section class="wsPaper ${kind}"><div class="wsTitle">${tip}</div>${body}</section><div class="wsFoot">${speaker()}${btn('wsHear',icon('sound')+t('Ulang','Replay'),'wsListen')}<strong>${progress}</strong>${reset?circle('wsReset','repeat',t('Mula semula','Restart')):''}</div>`);
  speak(clips)
 }
 function finish(clips=[],wait=770,then=reward){
  if(busy||scene!=='sheet')return;
  busy=true;const at=epoch;
  chime('win');speak(clips,false);
  timer=setTimeout(()=>{if(epoch===at){busy=false;then()}},wait)
 }
 function score(skill){
  const s=stat(lesson);s.correct++;if(!ws.failed)s.first++;
  if(!s.skills.includes(skill))s.skills.push(skill);
  state.stats[lesson]=s;save();ws.failed=false
 }
 function retry(b,clips=[]){
  ws.failed=true;chime('try');b.classList.add('wsTry');
  setTimeout(()=>b.classList.remove('wsTry'),450);
  if(clips.length)speak(clips,false)
 }
 function open(id){
  lesson=id;isle=subject(id);high=false;
  if(id===12)return wsSounds.start();
  if(review)return start(id===36?'trail':'bodyQuiz');
  hub()
 }
 function hub(){
  ws.mode='hub';
  const entries={
   35:[['match','A ↔ a','Padankan huruf','Match letters'],['trace','✎','Jejak A–Z','Trace A–Z'],['roads','A 〰 a','Laluan huruf','Letter paths']],
   0:[['trace','✎','Jejak vokal','Trace vowels'],['find','ⓐ','Bulatkan vokal','Circle vowels'],['paint','palette','Warna vokal','Colour vowels']],
   36:[['trail','rabbit','Arnab cari lobak','Rabbit maze'],['roads','A 〰 a','Laluan huruf','Letter paths']],
   37:[['myBody','kepala','Kenal dan tulis','Look and trace'],['bodyQuiz','tangan','Mana satu?','Find the part'],['senses','mata','Padankan deria','Match senses'],['senseTrail','flower','Laluan deria','Sense paths']]
  }[lesson];
  const [art,key]=({35:['abcBadge','ws_abc0'],0:['Aa','ws_abc1'],36:['carrot','ws_abc5'],37:['teddy','ws_train0']})[lesson];
  const list=entries.map(([k,image,ms,en],i)=>btn('wsStart',`<b style="background:${colours[(i+1)%5]}45">${/^[a-z]+$/.test(image)?draw(image):image}</b><span>${t(ms,en)}</span>${icon('play')}`,'wsRow','',k)).join('');
  page(title(lesson),t('Pilih latihan','Choose a worksheet'),'<div class="wsHero">'+draw(art)+'</div><div class="wsRows">'+list+'</div>',[key])
 }
 function start(mode){
  ws.mode=mode;ws.failed=false;ws.step=0;
  if(mode==='trace')return pickTrace();
  if(mode==='match'||mode==='roads'){
   return chooseSet()
  }
  if(mode==='trail')return wsBoard.trail();
  if(mode==='find')return wsBoard.find();
  if(mode==='paint')return wsBoard.paint();
  if(mode==='myBody'||mode==='bodyQuiz')return wsBody.start(mode);
  if(mode==='senses')return wsBoard.match();
  if(mode==='senseTrail')return wsBody.sensePath()
 }
 const sets=['abcde','fghij','klmn','opqr','stuv','wxyz'];
 function chooseSet(){
  const road=ws.mode==='roads';
  page(title(lesson),t('Pilih kumpulan huruf','Choose a group'),'<div class="wsSets">'+sets.map((s,i)=>btn('wsSet','<b>'+s[0].toUpperCase()+' – '+s.at(-1).toUpperCase()+'</b><small>'+s.split('').join(' ')+'</small>','wsSet','',i)).join('')+'</div>',[road?'ws_abc6':'ws_abc0'])
 }
 function pickTrace(){
  ws.mode='trace';ws.list=lesson===0?vowels:abc;
  page(title(lesson),t('Pilih huruf untuk dijejak','Pick a letter to trace'),`<div class="wsKeys ${lesson===0?'wsVowels':''}">${[...ws.list].map((c,i)=>btn('wsTrace',c.toUpperCase()+c,'abcKey colour'+i%4,'',c)).join('')}</div>`,['ws_abc1'])
 }
 function trace(word,cursor=0,part=false){
  ws.mode=part?'bodyWrite':'writing';
  const c=word[cursor],cue=part?wsBody.voice(word):wsWord(c);
  const letters=[...word].map((l,j)=>`<b class="${j===cursor?'here':j<cursor?'done':''}">${l}</b>`).join('');
  const body=`<div class="wsSpelling">${part?wsBody.pic(word):''}${letters}</div><svg class="wsTrace" viewBox="-5 0 210 225" aria-label="${c}"><path d="M5 32H195M5 78H195M5 170H195" fill="none" stroke="#b8e0ef" stroke-dasharray="5 4"/></svg>`;
  const redraw=()=>trace(word,cursor,part);
  ws.reset=redraw;
  page(title(lesson),t('Ikut titik kuning','Follow the yellow dot'),body,cursor?[wsWord(c)]:[part?'ws_train3':'ws_abc1',200,cue],(cursor+1)+' / '+word.length,true);
  wsGuide($('.wsTrace'),tracePaths[c],()=>{
   const last=cursor===word.length-1;
   $('.wsSpelling .here').className='done';
   finish(last?[cue]:[],last?1100:450,last?reward:()=>trace(word,cursor+1,part))
  },19)
 }
 function roads(){
  const letters=ws.group;
  const paths=['M8 48 C20 -4 61 6 57 47 S102 94 110 45 S155 1 160 48 S209 94 224 48','M8 48 Q22 96 49 50 T99 48 T149 48 T199 48 Q215 74 224 48','M8 48 H30 C54 48 29 12 61 12 S72 82 104 82 S122 20 148 20 S161 72 193 72 Q214 72 224 48'];
  const rows=[...letters].map((c,i)=>`<div class="wsLane" style="--lane:${colours[i]}"><b>${c.toUpperCase()}</b><svg class="wsRoad" viewBox="-5 0 242 96" aria-label="${c}"></svg><b>${c}</b></div>`);
  ws.reset=roads;
  page(title(lesson),t('Jejak laluan ke huruf kecil','Trace to the little letters'),'<div class="wsRoads">'+rows.join('')+'</div>',['ws_abc6'],'0 / '+letters.length,true);
  let n=0;
  document.querySelectorAll('.wsRoad').forEach((svg,i)=>wsGuide(svg,[paths[i%3]],()=>{
   svg.parentNode.classList.add('wsDone');
   $('.wsFoot strong').textContent=++n+' / '+letters.length;
   if(n===letters.length)finish([wsWord(letters[i])],1050);else speak([wsWord(letters[i])])
  },21))
 }
 function backOut(){
  if(review)return reviewPage();
  if(lesson===12)return wsSounds.back();
  if(ws.mode==='writing')return pickTrace();
  if(ws.mode==='bodyWrite')return wsBody.explore(ws.focus,false);
  if(['match','roads'].includes(ws.mode)&&$('.wsSet')===null)return chooseSet();
  if(ws.mode!=='hub')return hub();
  if(lesson===35)return alphabet();
  if(lesson===0)return learn(0);
  menu(0)
 }
 function action(act,b,v){
  if(idFor(act)!==undefined)return open(idFor(act));
  if(scene!=='sheet')return;
  if(act==='wsStart')return start(v);
  if(act==='wsTrace')return trace(v.toUpperCase()+v);
  if(act==='wsSet'){ws.group=sets[+v];return ws.mode==='roads'?roads():wsBoard.match()}
  if(act==='wsReset')return ws.reset();
  if(act==='wsHear'){abcEnable();return speak(ws.clips)}
  if(act==='wsWrite')return trace(v,0,true);
  actionMap[act]?.(b,v)
 }
 return {abc,vowels,colours,wsWord,ws,link,page,finish,score,retry,open,back:backOut,action,actionMap,audio(){if(ws.mode==="phonics")wsSounds.stop();if(state.sound)speak(ws.clips)}}
})();
const wsBoard=(()=>{
 const {ws,abc,wsWord,vowels,colours,page,finish,score,retry,actionMap}=workbook;
 const meter=(n,total)=>$('.wsFoot strong').textContent=n+' / '+total;
 function match(set){
  const parts=!set&&ws.mode==='senses',items=set?set.items:parts?wsBody.senses.map(p=>p[0]):[...ws.group];
  const right=shuffle(items);
  if(right.every((x,i)=>x===items[i]))right.push(right.shift());
  const column=(list,r)=>'<div class="wsCol">'+list.map((v,i)=>{
   const row=parts?wsBody.senses[items.indexOf(v)]:null;
   if(set)return btn('wsPair',set.tile(v,r),'wsTile '+set.kind,set.label(v,r),(r?'r':'l')+v);
   const txt=parts?(r?row[2]:v):(r?v:v.toUpperCase());
   return btn('wsPair',parts?draw(r?row[1]:v==='kulit'?'tangan':v)+'<small>'+txt+'</small>':txt,'wsTile',txt,(r?'r':'l')+v)
  }).join('')+'</div>';
  ws.reset=()=>set?set.reset():match();
  page(set?set.title:title(lesson),set?set.tip:parts?t('Padankan deria dengan kegunaannya','Match each sense to its use'):t('Padankan huruf besar dan kecil','Match the big and little letters'),
  '<div class="wsMatch">'+column(items,false)+'<svg viewBox="0 0 100 100" preserveAspectRatio="none"></svg>'+column(right,true)+'</div>',set?[set.clip]:[parts?'ws_train4':'ws_abc0'],'0 / '+items.length,true,set?'rainPairs '+set.kind:'');
  const board=$('.wsMatch'),svg=board.querySelector(':scope > svg');
  let picked=null,completed=0,drag=null,skipClick=null;
  const point=(b)=>{
   const r=b.getBoundingClientRect(),area=svg.getBoundingClientRect();
   return [b.dataset.v[0]==='l'?0:100,(r.top+r.height/2-area.top)*100/area.height]
  };
  function line(b,end,ink,temp=false){
   const [x,y]=point(b);
   svg.insertAdjacentHTML('beforeend',`<line x1="${x}" y1="${y}" x2="${end[0]}" y2="${end[1]}" stroke="${ink}" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke" class="${temp?'wsDraft':''}"/>`)
  }
  function select(b){
   if(!b||b.disabled||busy)return;
   const v=b.dataset.v,c=v.slice(1);
   if(!picked||picked.dataset.v[0]===v[0]){
    if(picked)picked.classList.remove('wsOn');
    picked=b;b.classList.add('wsOn');
    if(set){speak(set.voice(c,v[0]==='r'));return}
    speak([parts?(v[0]==='l'?wsBody.voice(c):'ws_senses'+items.indexOf(c)):wsWord(c)]);return
   }
   if(picked.dataset.v.slice(1)!==c)return retry(b);
   const ink=['#de4b67','#087fce','#118d73','#9761ca','#e48008','#2b76ba','#ba5092'][completed];
   line(picked,point(b),ink);
   for(const el of [b,picked]){el.classList.remove('wsOn');el.disabled=true;el.style.borderColor=ink;el.classList.add('wsDone')}
   picked=null;score(c);meter(++completed,items.length);
   const prompt=set?set.voice(c,true):parts?['ws_senses'+items.indexOf(c)]:[wsWord(c)];
   if(completed===items.length)finish(prompt,set?2150:parts?2750:1100);else speak(prompt)
  }
  board.onpointerdown=e=>{
   const b=e.target.closest('.wsTile');if(!b||b.disabled||drag||busy)return;
   skipClick=null;drag={id:e.pointerId,b,x:e.clientX,y:e.clientY};
   b.setPointerCapture(e.pointerId)
  };
  board.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   if(!drag.active&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
   if(!drag.active){picked?.classList.remove('wsOn');picked=null;select(drag.b);drag.active=true}
   svg.querySelector('.wsDraft')?.remove();
   const r=svg.getBoundingClientRect();
   line(drag.b,[(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height],'#16aae3',true)
  };
  board.onpointerup=board.onpointercancel=e=>{
   if(!drag||drag.id!==e.pointerId)return;
   svg.querySelector('.wsDraft')?.remove();
   if(drag.active){
    skipClick=drag.b;
    if(e.type==='pointerup')select(document.elementFromPoint(e.clientX,e.clientY)?.closest('.wsTile'))
   }
   drag=null
  };
  actionMap.wsPair=b=>{if(skipClick!==b)select(b);skipClick=null}
 }
 function find(){
  const c=vowels[ws.step],list=shuffle([...(vowels+vowels+c+rand([...vowels.replace(c,'')]))]);
  let n=0,total=list.filter(x=>x===c).length;
  ws.reset=find;
  page(title(lesson),t('Bulatkan semua huruf','Circle every')+' '+c,`<div class="wsTarget" style="background:${colours[ws.step]}">${c}</div><div class="wsBubbles">${list.map(v=>btn('wsFind',v,'wsBubble','',v)).join('')}</div>`,['ws_abc2',170,wsWord(c)],'0 / '+total,true);
  actionMap.wsFind=(b,v)=>{
   if(b.disabled)return;
   if(v!==c)return retry(b,[wsWord(c)]);
   score(c);b.disabled=true;b.style.borderColor=colours[ws.step];meter(++n,total);
   if(n===total)finish([wsWord(c)],890,++ws.step===5?reward:find);else speak([wsWord(c)])
  }
 }
 function paint(){
  const list=shuffle([...(vowels.repeat(4))]);let n=0;
  const key=[...vowels].map((c,i)=>btn('wsPickInk',c,'wsColour','',c)).join('');
  ws.reset=paint;
  page(title(lesson),t('Pilih warna dan sentuh vokal yang sama','Pick a colour and tap matching vowels'),'<div class="wsPalette">'+key+'</div><div class="wsPaint">'+list.map(v=>btn('wsPaint',v,'wsColour','',v)).join('')+'</div>',['ws_abc3'],'0 / '+list.length,true);
  const ink=v=>colours[vowels.indexOf(v)];
  let choice='a';
  const refresh=()=>document.querySelectorAll('.wsPalette button').forEach(b=>{
   b.style.background=ink(b.dataset.v);b.setAttribute('aria-pressed',b.dataset.v===choice)
  });
  refresh();
  actionMap.wsPickInk=(b,v)=>{choice=v;refresh();speak([wsWord(v)])};
  actionMap.wsPaint=(b,v)=>{
   if(b.disabled)return;
   if(v!==choice)return retry(b,[wsWord(choice)]);
   score(v);b.style.background=ink(v);b.disabled=true;meter(++n,list.length);
   if(n===list.length)finish([wsWord(v)],1050);else speak([wsWord(v)])
  }
 }
 function trail(){
  // Seven rows, six columns. The turns have distractor branches.
  const route=[0,1,2,3,4,10,16,15,14,20,19,18,24,25,26,27,28,29,35,41,40,39,38,37,36,30];
  const extras={5:'s',6:'q',7:'j',8:'r',11:'x',12:'h',13:'e',17:'d',21:'y',22:'t',23:'a',31:'i',32:'d',33:'t',34:'k'};
  let at=0;
  ws.reset=trail;
  const tiles=range(42).map(i=>{const c=abc[route.indexOf(i)]||extras[i];return c?btn('wsTrail',c,'wsStep','',i):'<span></span>'}).join('');
  page(title(lesson),t('Bantu arnab ikut a hingga z','Help Bunny follow a to z'),`<div class="wsQuest">${draw('rabbit')}<b>a</b>${icon('arrow')}<b class="wsNeed">a</b>${icon('arrow')}<b>z</b>${draw('carrot')}</div><div class="wsMaze">${tiles}</div>`,['ws_abc5',190,'ws_abc4',180,wsWord('a')],'0 / 26',true);
  const grid=$('.wsMaze');
  function step(b){
   if(!b||b.disabled||busy)return;
   if(+b.dataset.v!==route[at]){if(!b.classList.contains('wsTry'))retry(b,[wsWord(abc[at])]);return}
   const c=abc[at];score(c);b.disabled=true;b.classList.add('wsDone');
   if(at>0)b.dataset.from=String(route[at-1]-route[at]);
   meter(++at,26);$('.wsNeed').textContent=abc[at]||'★';
   if(at===26)finish([wsWord(c)],1150);else speak([wsWord(c)])
  }
  actionMap.wsTrail=step;
  grid.onpointerdown=e=>{if(e.target.matches('.wsStep'))step(e.target)};
  grid.onpointermove=e=>{if(e.buttons===1)step(document.elementFromPoint(e.clientX,e.clientY)?.closest('.wsStep'))}
 }
 return {match,find,paint,trail}
})();
const wsBody=(()=>{
 const {ws,page,finish,score,retry,actionMap}=workbook;
 const parts=['mata','hidung','telinga','mulut','kepala','tangan','kaki','lutut','kening','pipi','dagu','kulit','lidah'];
 const voice=k=>'ws_parts'+(parts.indexOf(k)<8?10+parts.indexOf(k):20+parts.indexOf(k)-8);
 const senses=[['mata','scope','Melihat'],['hidung','flower','Menghidu'],['telinga','music','Mendengar'],['lidah','candy','Merasa'],['kulit','teddy','Menyentuh']];
 // Coordinates are shared by the name tags and picture quiz.
 const pins={kepala:[152,40],kening:[122,81],mata:[179,100],hidung:[150,117],telinga:[224,111],pipi:[196,127],mulut:[149,135],dagu:[150,158],tangan:[75,244],lutut:[175,302],kaki:[114,341]};
 function child(){
  const side=`<ellipse cx="82" cy="110" rx="15" ry="20" fill="#ffac77"/><ellipse cx="80" cy="111" rx="7" ry="11" fill="#e37f61"/>`;
  const eye=`<path d="M104 84Q117 75 130 82" stroke="#653223" stroke-width="6" stroke-linecap="round" fill="none"/><ellipse cx="121" cy="102" rx="13" ry="16" fill="white"/><ellipse cx="122" cy="102" rx="10" ry="13" fill="#442638"/><circle cx="119" cy="97" r="4" fill="white"/><ellipse cx="105" cy="125" rx="12" ry="7" fill="#ff9274"/>`;
  const limbs=`<path d="M125 258L126 337H110" stroke="#ffb67f" stroke-width="23" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="126" cy="301" r="9" fill="#ffa573"/><path d="M105 199L76 243" fill="none" stroke="#ffb67f" stroke-linecap="round" stroke-width="19"/><path d="M73 235l-10 3m11 3-11 11m15-9-7 15m10-15-2 12" fill="none" stroke="#ffb67f" stroke-linecap="round" stroke-width="7"/>`;
  const both=x=>x+'<g transform="translate(300) scale(-1 1)">'+x+'</g>';
  return `<ellipse cx="150" cy="350" rx="83" ry="8" fill="#a6ddef"/>${both(limbs)}
  <path fill="#2362a3" d="M108 227H192L198 279H156L150 256L144 279H102Z"/>
  <path d="M89 201Q109 158 150 161Q191 158 211 201L190 215V242Q150 251 110 242V215Z" fill="#0bada2"/>
  <path d="M150 180l7 14 16 2-11 12 2 16-14-8-14 8 2-16-11-12 16-2" fill="#ffea52"/>
  <path d="M136 149V164Q150 185 164 164V149" fill="#e98c5f"/>
  ${both(side)}<rect x="81" y="32" width="138" height="131" rx="60" fill="#ffc28c"/>
  <path d="M84 104C64 63 84 27 109 28C121 8 149 3 181 18Q205 20 215 11Q213 28 205 34Q237 53 216 100L201 67Q174 82 144 57Q132 72 96 74Z" fill="#62372b"/>
  <path d="M101 48Q127 10 171 28Q130 28 116 50" fill="#90513a"/>
  ${both(eye)}<path d="M145 110Q132 122 151 122Q160 122 157 117" fill="#ef9364"/>
  <path d="M128 131Q150 136 172 131C168 160 132 160 128 131" fill="#812f3f"/><path d="M137 147Q149 136 163 147Q150 157 137 147" fill="#ff7283"/><path d="M132 132Q150 136 168 132Q166 142 132 137" fill="white"/>`
 }
 function pic(k){
  if(k in cardArt)return draw(k);
  const [x,y]=pins[k];
  return `<svg class="img" viewBox="${x-32} ${y-32} 64 64">${child()}</svg>`
 }
 function picture(tags,focus,quiz){
  const markers=tags.map(([key,side,row])=>{
   const [x,y]=pins[key],sx=side?239:61,sy=48+row*82;
   return `<path d="M${sx} ${sy}L${x} ${y}" stroke="${key===focus?'#db3961':'#1972a5'}" stroke-width="${key===focus?3:1.7}"/><circle cx="${x}" cy="${y}" r="${key===focus?5:3}" fill="${key===focus?'#ed2659':'#1376a4'}" stroke="white" stroke-width="1.6"/>`
  }).join('');
  const buttons=tags.map(([key,side,row])=>`<button class="wsTag ${key===focus?'wsHot':''}" data-a="wsTag" data-v="${key}" style="left:${side?77:0}%;top:${(48+82*row)/365*100}%">${quiz?'?':key}</button>`).join('');
  return `<div class="wsDiagram"><svg viewBox="0 0 300 365">${child()}${markers}</svg>${buttons}</div>`
 }
 const labels=[['kepala',0,0],['mata',1,0],['hidung',0,1],['telinga',1,1],['tangan',0,2],['mulut',1,2],['kaki',0,3],['lutut',1,3]];
 const face=[['kening',0,0],['mata',1,0],['hidung',0,1],['telinga',1,1],['mulut',0,2],['pipi',1,2],['dagu',0,3]];
 function explore(word='mata',intro=true){
  ws.mode='myBody';ws.focus=word;
  const more=ws.face;
  page(title(lesson),t('Sentuh nama dan jejak perkataan','Tap a name, then trace it'),picture(more?face:labels,word,false)+
   '<div class="wsPencils">'+btn('wsWrite',draw('pencil')+word,'wsWrite','',word)+btn('wsFace',more?t('Badan','Body'):t('Muka','Face'),'wsListen')+'</div>',intro?['ws_train0',180,voice(word)]:[voice(word)],'');
  actionMap.wsFace=()=>{ws.face=!ws.face;explore(ws.face?'kening':'mata',false)};
  actionMap.wsTag=(b,k)=>explore(k,false)
 }
 function quiz(){
  const c=ws.queue[ws.step],row=labels.find(a=>a[0]===c)||[c,c==='pipi'?1:0,c==='kening'?0:2];
  const opts=pool(Object.keys(pins),c);
  page(title(lesson),t('Ini anggota apa?','Which body part is this?'),picture([row],c,true)+'<div class="wsOptions">'+opts.map(v=>btn('wsBody',pic(v)+'<small>'+v+'</small>','wsChoice','',v)).join('')+'</div>',['ws_train2'],(ws.step+1)+' / '+ws.queue.length);
  actionMap.wsTag=()=>speak([voice(c)]);
  actionMap.wsBody=(b,v)=>{
   if(v!==c)return retry(b,[voice(v)]);
   score(c);b.classList.add('wsDone');$('.wsTag').textContent=c;
   finish([voice(c)],1250,++ws.step===ws.queue.length?reward:quiz)
  }
 }
 function start(mode){
  if(mode==='myBody'){ws.face=false;return explore()}
  const list=Object.keys(pins);
  ws.queue=shuffle(range(5).map(i=>list[(i+stat(37).played*5)%list.length]));
  quiz()
 }
 function sensePath(){
  ws.reset=sensePath;
  const j=ws.step,rows=[senses[j],senses[(j+1)%5],senses[(j+2)%5]];
  const order=j%2?[2,0,1]:[1,2,0];
  const start=[50,150,250],end=start.map((_,i)=>start[order.indexOf(i)]);
  const route=i=>`M${start[i]} 14 C${start[i]} 98 ${end[i]} 87 ${end[i]} 151 S${end[i]+(i===1?66:-52)} 218 ${end[i]} 272`;
  const chips=(list,last)=>'<div class="wsPorts">'+list.map(i=>`<span class="${!last&&i===0?'wsHot':''}">${draw(last?rows[i][1]:rows[i][0]==='kulit'?'tangan':rows[i][0])}<small>${rows[i][last?2:0]}</small></span>`).join('')+'</div>';
  const field=`<svg viewBox="0 0 300 288" class="wsSenseBoard">${[1,2].map(i=>`<path class="wsTrack" d="${route(i)}"/><path class="wsDash" d="${route(i)}"/>`).join('')}</svg>`;
  page(title(lesson),t('Ikut laluan titik kuning','Follow the yellow dot'),'<div class="wsSense">'+chips([0,1,2],false)+field+chips(order,true)+'</div>',['ws_train5',140,voice(rows[0][0])],(j+1)+' / 5',true);
  wsGuide($('.wsSenseBoard'),[route(0)],()=>{
   document.querySelectorAll('.wsPorts:last-child span')[order.indexOf(0)].classList.add('wsDone');
   finish(['ws_senses'+j],2900,++ws.step===5?reward:sensePath)
  },24)
 }
 return {start,voice,pic,senses,sensePath,explore}
})();
const wsSounds=(()=>{
 const {ws,page,actionMap,finish,retry,score}=workbook;
 let at=0,auto=false;
 const soundOf=c=>['unit_'+c,230,'unit_'+c];
 const chant=c=>[...soundOf(c),345,'exampleen_'+c];
 const art=k=>k==='jam'?'<span class="wsJam">'+draw('jamberry')+'</span>':abcPicture(k);
 function mark(word,c){
  const i=c==='x'?word.length-1:0,n=c==='q'?2:1;
  return word.slice(0,i)+'<b>'+word.slice(i,i+n)+'</b>'+word.slice(i+n)
 }
 function card(i){
  at=(i+26)%26;const [c,w,k]=wsVocab[at];
  ws.clips=chant(c);
  $('.abcShow').innerHTML=`<span class="abcCard popin"><span class="abcPair">${c.toUpperCase()}<em>${c}</em></span><span class="abcArt">${art(k)}</span><span class="abcWord">${mark(w,c)}</span></span>`;
  $('.abcShow').setAttribute('aria-label','Listen · '+w);
  document.querySelectorAll('.abcKey').forEach((b,n)=>b.setAttribute('aria-pressed',String(n===at)))
 }
 function stop(){
  auto=false;introToken++;silence();
  const button=$('.wsPh .abcAll');
  if(button){button.innerHTML=icon('play')+'Play A–Z';button.setAttribute('aria-pressed',false)}
 }
 function learnSound(first=false){
  ws.mode='phonics';auto=false;
  const grid=wsVocab.map(([c],i)=>btn('wsSound',c.toUpperCase(),'abcKey colour'+i%4,c,i)).join('');
  show('sheet',header('Phonics')+'<section class="abcPaper"><div class="abcViewer">'+circle('wsPrev','left','Previous')+btn('wsReplay','','abcShow')+circle('wsNext','arrow','Next')+'</div><div class="abcHelp">'+icon('sound')+'Listen and say the sound twice</div></section><div class="abcGrid">'+grid+btn('wsAll',icon('play')+'Play A–Z','abcAll')+'</div><div class="abcFoot">'+speaker()+go('wsQuiz','Play')+'</div>','wsPh');
  card(at);speak(first?['ws_open0',240,...ws.clips]:ws.clips)
 }
 function listen(i){stop();abcEnable();card(i);speak(ws.clips)}
 actionMap.wsSound=(b,v)=>listen(+v);
 actionMap.wsPrev=()=>listen(at-1);
 actionMap.wsNext=()=>listen(at+1);
 actionMap.wsReplay=()=>listen(at);
 actionMap.wsAll=async b=>{
  if(auto)return stop();
  abcEnable();auto=true;const token=++introToken;
  b.innerHTML=icon('pause')+'Stop';b.setAttribute('aria-pressed',true);
  for(let i=0;i<26;i++){
   if(token!==introToken||muted||!state.sound)break;
   card(i);await speak(ws.clips);await delay(750)
  }
  if(token===introToken)stop()
 };
 function quiz(){
  ws.mode='phonQuiz';
  const i=ws.queue[ws.step],[c,w]=wsVocab[i];
  const rest=shuffle(wsVocab.filter(([a])=>a!==c&&!('ck'.includes(c)&&'ck'.includes(a))&&!(c==='x'&&a==='s')));
  const opts=shuffle([wsVocab[i],...rest.slice(0,2)]);
  page('Phonics',c==='x'?'Which word ends with this sound?':'Which picture starts with this sound?',
  btn('wsHear',c.toUpperCase()+' '+c+icon('sound'),'wsTarget')+'<div class="wsOptions wsPictures">'+opts.map(([a,v,k])=>btn('wsAnswer',art(k)+'<small>'+v+'</small>','wsChoice','',a)).join('')+'</div>',
  [c==='x'?'ws_open2':'ws_open1',250,...soundOf(c)],(ws.step+1)+' / 5');
  actionMap.wsAnswer=(b,v)=>{
   if(v!==c)return retry(b,['exampleen_'+v,300,...soundOf(c)]);
   score(c);b.classList.add('wsDone');b.querySelector('small').innerHTML=mark(w,c);
   finish(chant(c),2450,++ws.step===5?reward:quiz)
  }
 }
 actionMap.wsQuiz=()=>{
  stop();ws.failed=false;ws.step=0;
  ws.queue=shuffle(range(5).map(i=>(at+i)%26));quiz()
 };
 return {start(){at=stat(12).played*5%26;learnSound(true)},back(){stop();if(ws.mode==='phonQuiz')learnSound();else menu(2)},stop}
})();
// Original rounded shapes, miniatures and matching pictures.
const rainbowArt=(()=>{
 const ink=['#fa454d','#ff841d','#ffcf17','#63cd40','#1a99fc','#9254ea','#ff71ac','#9d5637','#9ba5b3','#282538','#fff','#00cfc5'];
 const shapes=[
  'M100 21 A79 79 0 1 1 99.99 21Z','M27 27 H173 V173 H27Z','M100 21L186 171H14Z','M13 46H187V154H13Z',
  'M100 12L128 69L189 78L144 122L155 185L100 155L45 185L56 122L11 78L72 69Z',
  'M100 181C74 161 14 111 14 67C14 16 75 9 100 53C125 9 186 16 186 67C186 111 126 161 100 181Z',
  'M100 40A88 60 0 1 1 99.99 40Z','M57 25H143L186 100L143 175H57L14 100Z'
 ];
 const cast=[5,4,3,1,2,0,6,11];
 const path=(d,fill='none',stroke='none',w=0)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
 const oval=(x,y,rx,ry,col)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col}"/>`;
 const dot=(x,y,r,c)=>oval(x,y,r,r,c);
 const block=(x,y,w,h,r,c)=>`<rect x="${x}" y="${y}" rx="${r}" width="${w}" height="${h}" fill="${c}"/>`;
 const svg=(body,box='0 0 200 200')=>`<svg viewBox="${box}" aria-hidden="true" class="rArt">${body}</svg>`;
 let counter=0;
 function gloss(col){
  const id='rg'+(++counter);
  return [`<defs><linearGradient id="${id}" x2=".23" y2="1"><stop stop-color="${col}"/><stop offset=".08" stop-color="white" stop-opacity=".52"/><stop offset=".28" stop-color="white" stop-opacity=".05"/><stop offset=".66" stop-color="white" stop-opacity="0"/><stop offset="1" stop-color="#05114a" stop-opacity=".22"/></linearGradient></defs>`,'url(#'+id+')']
 }
 function soft(d,c,width=6){
  const [defs,g]=gloss(c);
  return defs+`<g transform="translate(0 5)">${path(d,c,c,width)}${path(d,'#18294c44','#18294c44',width)}</g>`+path(d,c,c,width)+path(d,g,g,width)
 }
 const eyes=(x=100,y=105,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[-1,1].map(d=>oval(d*35,11,10,6,'#ff8797')+oval(d*26,-3,7.5,10,'#222047')+dot(d*26-2,-7,2.7,'white')).join('')}${path('M-9 5Q0 18 9 5','none','#27264c',5)}</g>`;
 function shape(i,cute=true){
  return svg(soft(shapes[i],ink[cast[i]],9)+(cute?eyes(100,[104,102,123,103,107,99,104,101][i],i===4?.82:1):''))
 }
 function digit(n){
  const c=ink[[0,4,3,5,1,6,11,0,5,2,4,3,0,5,1,6,11,0,5,4][n-1]], [defs,g]=gloss(c);
  const face=`<text text-anchor="middle" x="${n>9?105:100}" y="148" letter-spacing="${n>9?10:0}" font-size="${n>9?145:158}" font-family="Fredoka" font-weight="700">${n}</text>`;
  return svg(defs+`<g transform="translate(0 6)" fill="${c}" stroke="${c}" stroke-width="8">${face}</g><g transform="translate(0 6)" fill="#12265044" stroke="#12265044" stroke-width="8">${face}</g><g fill="${c}" stroke="${c}" stroke-width="3">${face}</g><g fill="${g}">${face}</g>`,'0 27 200 142')
 }
 const splash='M85 31C86 1 116 5 114 31Q115 68 141 42C168 13 188 45 159 59Q123 86 169 85C202 81 202 114 170 112Q124 108 156 139C187 167 150 187 139 156Q112 125 115 170C118 202 82 202 86 169Q88 126 60 158C38 188 16 157 43 140Q73 111 31 114C-3 120 1 80 32 86Q72 91 43 62C12 40 43 15 61 43Q89 76 85 31Z';
 const paint=i=>svg(soft(splash,ink[i],3)+oval(76,75,12,8,'#ffffff80')+dot(90,61,5,'#ffffffb0'));
 const fruit=i=>{
  const d={0:'M100 57C34 12 2 100 52 163Q72 187 100 174Q135 187 155 154C205 69 150 25 100 57Z',1:'M100 44A67 67 0 1 1 99.99 44Z',2:'M30 110Q118 168 158 34L172 40Q180 144 100 165Q36 177 18 119Z',3:'M69 72C80 12 121 12 131 73C140 103 173 120 153 157C134 190 66 190 47 157C27 120 60 103 69 72Z',6:'M100 47C7 36 23 110 84 171Q100 188 116 171C180 110 191 36 100 47Z'};
  const leaf=path('M100 58Q101 31 87 19','none','#744024',9)+path('M100 40Q111 5 151 15Q139 47 100 40','#37b643');
  if(i===5)return svg(leaf+[[63,65],[101,57],[140,67],[73,103],[118,104],[93,141],[101,80],[103,119],[96,157]].map(([x,y])=>dot(x,y,24,'#6827ad')+dot(x,y-3,21,ink[i])+dot(x-6,y-9,6,'#ddc2ff')).join(''));
  return svg(soft(d[i],ink[i])+(i===2?path('M28 124Q101 168 150 81','none','#fff7a2',6):leaf+oval(i===3?80:62,91,8,14,'#ffffff8c'))+(i===6?path('M53 40L91 45L103 24L111 45L147 41L116 61L99 76L84 56Z','#42be36')+[[80,89],[120,89],[100,114],[70,120],[126,117],[102,145]].map(([x,y])=>oval(x,y,3,5,'#fff0ba')).join(''):''))
 };
 function outfit(i){
  const d=[
   'M66 49Q41 14 100 14T134 49L159 62L189 133L160 146L144 112V178H56V112L39 146L11 133L41 62Z',
   'M58 22H142L140 62L174 172L124 182L100 102L76 182L26 172L60 62Z',
   'M76 23Q100 58 124 23L180 56L158 94L139 83V172H61V83L42 94L20 56Z',
   'M56 43H144L181 155Q100 177 19 155Z',
   'M42 24H158V177H107L100 87L93 177H42Z',
   'M61 20L83 15Q100 46 117 15L139 20L166 56L142 72L130 57L127 82L174 162Q100 192 26 162L73 82L70 57L58 72L34 56Z',
   'M43 25H91V128C91 181 18 185 13 155Q9 134 43 124ZM110 25H158V124Q191 134 187 155C182 185 110 181 110 128Z'
  ][i];
  let marks=['M74 43L100 60L126 43M83 58V89M117 58V89M65 155L74 123H126L135 155Z','M59 55H141M101 56V92','M82 32Q100 53 118 32','M57 62H143M78 62L65 150M122 62L135 150','M45 46H155M47 77Q74 78 75 48M128 48Q130 78 155 77','M74 83H126M75 93H125','M45 48H89M112 48H156'][i];
  return svg(soft(d,ink[i])+path(marks,'none','#fff9',6)+(i===2?'<g transform="translate(71 62) scale(.29)">'+path(shapes[4],'#fffbee')+'</g>':''))
 }
 function item(i){
  switch(i){
   case 0:return svg(dot(100,100,90,'#196fa7')+dot(100,96,86,'#33b6fa')+dot(100,96,71,'#fff8e0')+range(12).map(a=>dot(100+58*Math.cos(a*Math.PI/6),96+58*Math.sin(a*Math.PI/6),4,'#215272')).join('')+path('M100 55V96L130 112','none','#2b4273',8)+dot(100,96,7,'#fe4861'));
   case 1:return svg(block(16,15,168,169,8,'#ae653f')+block(20,15,160,163,8,'#f0a942')+block(31,27,138,139,3,'#70dafa')+path('M37 80L80 39M118 147L149 116','none','#d2f9ff',10)+path('M100 24V170M31 96H169','none','#ffdf87',11));
   case 2:return svg(path('M18 129H182V169H18Z','#ffb733','#c2782e',8)+path('M19 146L37 153L55 146L73 153L91 146L109 154L127 146L145 153L171 149','none','#66c23b',11)+path('M16 130L100 24L184 130Z','#fff2b9','#db8740',10)+dot(100,92,7,'#ffd271')+dot(69,112,5,'#ffd271'));
   case 3:return svg(block(38,12,124,174,10,'#145f9b')+block(45,19,111,160,7,'#fff5d8')+block(38,12,124,151,8,'#229df5')+block(51,12,8,151,2,'#0875cd')+block(73,44,72,46,5,'white')+path('M85 60H134M85 74H120','none','#72aecd',5));
   case 4:return svg(soft(shapes[4],'#ff8737',10)+[[100,47],[52,95],[148,95],[70,149],[130,149]].map(([x,y])=>dot(x,y,6,'#ffd380')).join('')+eyes(100,102,.76));
   case 5:return svg(path('M101 143Q117 163 100 192','none','#9559ae',3)+'<g transform="translate(12 -2) scale(.88)">'+soft(shapes[5],ink[6])+oval(53,56,12,16,'#fff9')+'</g>');
   case 6:return draw('egg');
   case 7:return svg([[100,48],[55,123],[145,123]].map(([x,y])=>`<g transform="translate(${x-52} ${y-52}) scale(.52) rotate(30 100 100)">${path(shapes[7],'#ea8925','#ffcb28',15)}${path('M53 137L41 93L70 53','none','#ba5625',10)}</g>`).join(''));
  }
 }
 function puppets(n){
  const animals=['katak','teddy','rabbit','kucing','parrot','gajah','singa','lembu','burung','anjing'];
  const positions=[[128],[96,130],[68,100,132],[51,83,115,147],[24,60,96,132,168]][n-1];
  const tones=['#d7f5ff','#fff0bc','#e6f9cf','#ffdeeb','#e9e1ff'];
  const front=positions.map((x,j)=>'M'+x+' '+(43+Math.abs(j-(n-1)/2)*9)+'L'+(x*.63+37)+' 99');
  const palm='M52 86Q74 72 142 79Q161 80 154 113Q151 127 130 135V148H83V138Q52 132 52 86Z';
  const thumb=n<5?'M92 130Q62 119 43 92Q32 72 49 75Q67 82 78 94Q103 88 112 98':'M76 116Q96 101 122 104';
  const skin='#ffce99',edge='#cf7b45';
  let hand=oval(100,79,93,69,tones[n-1])+path(palm,skin,edge,4)+front.map(d=>path(d,'none',edge,29)).join('')+path(palm,skin)+front.map(d=>path(d,'none',skin,23)).join('');
  if(n<4)for(let a=0;a<4-n;a++)hand+=block((n===3?49:54)+a*20,76,22,32,10,edge)+block((n===3?52:57)+a*20,79,16,26,8,skin);
  hand+=path(thumb,n<5?skin:'none',edge,3)+path('M84 139H128V149H84Z','#399bf2','#197ebf',3);
  return `<div class="rPuppet">${svg(hand,'0 0 200 150')}${positions.map((x,j)=>`<span style="left:${x/2}%;top:${5+Math.abs(j-(n-1)/2)*6}%">${draw(animals[(n*(n-1)/2+j)%animals.length])}</span>`).join('')}</div>`
 }
 function rainbow(){
  const arc=[0,1,2,3,4,5].map((k,i)=>{
   const radius=87-10*i;
   return path('M'+(100-radius)+' 102A'+radius+' '+radius+' 0 0 1 '+(100+radius)+' 102','none',ink[k],11)
  }).join('');
  const cloud=x=>'<g transform="translate('+x+' 91)">'+oval(0,10,29,16,'#acdfff')+oval(0,7,29,16,'#fff')+dot(0,-1,17,'white')+eyes(0,8,.36)+'</g>';
  return svg(arc+cloud(34)+cloud(166),'0 0 200 124')
 }
 return {rainbow,ink,shape,shapes,digit,paint,fruit,outfit,item,puppets}
})();
'use strict';
const rainbow=(()=>{
 const A=rainbowArt, {ws,page,finish,retry,score}=workbook;
 const ids=[1,2,6,7,8,9,11],includes=id=>ids.includes(id);
 const groups=['bcdf','ghjk','lmnp','qrst','vwx','yz'],vs='aiueo';
 const numbers=['satu dua tiga empat lima enam tujuh lapan sembilan sepuluh sebelas'.split(' ').concat('dua tiga empat lima enam tujuh lapan sembilan'.split(' ').map(x=>x+' belas'),'dua puluh'),'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ')];
 const colors=[['Merah','Jingga','Kuning','Hijau','Biru','Ungu','Merah jambu','Coklat','Kelabu','Hitam','Putih','Biru firus'],'Red Orange Yellow Green Blue Purple Pink Brown Grey Black White Turquoise'.split(' ')];
 const shapes=[['Bulatan','Segi empat sama','Segi tiga','Segi empat tepat','Bintang','Hati','Bujur','Segi enam'],'Circle Square Triangle Rectangle Star Heart Oval Hexagon'.split(' ')];
 const objects=[['Jam dinding','Tingkap','Sandwic','Buku','Tapak sulaiman','Belon','Telur','Sarang lebah'],'Clock Window Sandwich Book Starfish Balloon Egg Honeycomb'.split(' ')];
 const fruits=[['Epal','Oren','Pisang','Pir','','Anggur','Strawberi'],['Apple','Orange','Banana','Pear','','Grapes','Strawberry']];
 const clothes=[['Baju panas','Seluar pendek','Kemeja-T','Skirt','Seluar','Gaun','Stoking'],['Hoodie','Shorts','T-shirt','Skirt','Trousers','Dress','Socks']];
 const r={lang:null,group:0,pick:'ba',upper:true,num:1,shape:0,paint:0,band:0,word:0,mode:'',seq:0};
 const lang=()=>lesson===1?state.lang:r.lang||state.lang;
 const l=(ms,en)=>lang()==='ms'?ms:en;
 const label=(arr,i)=>arr[lang()==='ms'?0:1][i];
 const heading=()=>l(cards[lesson][0],cards[lesson][1]);
 const key=(name,i)=>'rbw_'+lang()+'_'+name+i;
 const cue=i=>key('say',i), num=n=>key('num',n-1);
 const syl=s=>'rbw_s_'+s.replace(/^q/,'k').replace(/^x/,'z');
 const tc=i=>'rbw_t'+i;
 const pretty=s=>r.upper?s.toUpperCase():s;
 const numberName=n=>label(numbers,n-1);
 const tag=(id,ms,en,cls='',val='')=>btn('rbw'+id,l(ms,en),'rChip '+cls,'',val);
 const listen=(clips)=>{ws.clips=clips;return speak(clips)};
 const dotLabel=(i,total)=>`<div class="rDots">${range(total).map(n=>`<i class="${i===n?'current':n<i?'past':''}"></i>`).join('')}</div>`;
 const navbar=(act,body)=>`<div class="rNav">${btn(act,icon('left'),'rArrow','Previous',-1)}${body}${btn(act,icon('arrow'),'rArrow','Next',1)}</div>`;
 function stop(){
  r.seq++;silence();r.auto=false;
  const b=$('[data-a="rbwAll"]');
  if(b){if(b.dataset.original)b.innerHTML=b.dataset.original;b.setAttribute('aria-pressed','false')}
 }
 function shell(mode,body,tools,clips,menu=false){
  stop();r.mode=mode;ws.mode='rain';ws.failed=false;ws.clips=clips;
  const right=menu&&lesson!==1?btn('rbwLang',lang()==='ms'?'BM':'EN','rLang',l('Tukar kepada English','Switch to Malay')):speaker();
  const head=lesson===1?t('Suku kata','Syllables'):heading();
  show('sheet',header(head,back(),right)+`<section class="rPaper">${body}</section><div class="rTools">${menu&&lesson!==1?speaker():''}${tools}</div>`,'rPage r'+mode);
  document.documentElement.lang=lesson===1?'ms':lang();
  speak(clips)
 }
 const rowPlay=(title)=>btn('rbwAll',icon('play')+title,'rChip rStream');
 const pageTools=(x)=>`<div class="rMini">${x}</div>`;
 async function all(b){
  if(r.auto){stop();return}
  abcEnable();stop();r.auto=true;
  const id=r.seq,here=epoch;
  b.dataset.original=b.innerHTML;
  b.setAttribute('aria-pressed',true);b.innerHTML=icon('pause')+l('Henti','Stop');
  const list=lesson===1?[...vs].map(v=>r.pick[0]+v):lesson===6?range(20,1):lesson===7?range(5,r.band*5+1):range(12);
  for(const v of list){
   if(here!==epoch||id!==r.seq||muted||!state.sound)break;
   await choose(v);await delay(470)
  }
  if(here===epoch&&id===r.seq)stop()
 }
 function choose(v){
  let clips=[];
  if(lesson===1){
   r.pick=v;
   $('.rBlend').innerHTML=blend();
   clips=[syl(v)]
  }else if(lesson===7){
   $('.rSpot').innerHTML=tinyGroup(v,'epal')+'<b>'+v+'</b>';clips=[num(v)]
  }else if(lesson===6){
   r.num=+v;clips=[num(r.num)]
  }else{
   r.paint=+v;clips=[key('paint',r.paint)]
  }
  for(const el of document.querySelectorAll('[data-a=rbwPick]'))el.setAttribute('aria-pressed',String(el.dataset.v===String(v)));
  return listen(clips)
 }
 const blend=()=>`<span>${pretty(r.pick[0])}</span><i>+</i><span>${pretty(r.pick[1])}</span>${icon('arrow')}<b>${pretty(r.pick)}</b>${icon('sound')}`;
 function lessonCV(start=false){
  const letters=groups[r.group];
  if(!letters.includes(r.pick[0]))r.pick=letters[0]+'a';
  const nav=navbar('rbwGroup',`<div class="rSetName">${letters.split('').join(' · ').toUpperCase()}${dotLabel(r.group,6)}</div>`);
  const grid='<div class="rCV"><b></b>'+[...vs].map(v=>'<b>'+pretty(v)+'</b>').join('')+[...letters].map((c,i)=>`<b>${pretty(c)}</b>`+[...vs].map(v=>btn('rbwPick',pretty(c+v),'rSound s'+i,'',c+v)).join('')).join('')+'</div>';
  const tools=tag('Listen','Dengar & pilih','Listen & pick','rGold')+tag('Words','Bina perkataan','Build words');
  shell('Syll',nav+btn('rbwEcho',blend(),'rBlend')+grid+pageTools(rowPlay(t('Baca baris','Play row'))+tag('Case','ABC · abc','ABC · abc','rCase')),tools,start?[tc(0),200,tc(1),220,syl(r.pick)]:[syl(r.pick)],true);
  for(const el of document.querySelectorAll('[data-a=rbwAll]'))el.dataset.original=el.innerHTML;
  $('[data-a=rbwPick][data-v="'+r.pick+'"]').setAttribute('aria-pressed','true')
 }
 const wordKeys=Object.keys(syllables);
 const wordAudio=w=>[...syllables[w].split('·').flatMap(s=>[syl(s),220]),'rbw_word_'+w];
 function words(){
  const w=wordKeys[r.word],p=syllables[w].split('·');
  shell('Words',navbar('rbwWordNav',dotLabel(r.word,wordKeys.length))+btn('rbwEcho',draw(w)+'<strong>'+w+'</strong>','rWordPic',w)+
    '<div class="rCombine">'+p.map(k=>btn('rbwPart',k,'rPart','',k)).join('<b>+</b>')+'</div>'+
    '<div class="rWordStrip">'+wordKeys.map((k,i)=>btn('rbwWord',draw(k),i===r.word?'sel':'',k,i)).join('')+'</div>',
    tag('Pics','Pilih gambar','Pick a picture')+tag('Fill','Lengkapkan','Fill the gap','rGold'),wordAudio(w))
 }
 function numeral(n,trace=false){
  const k=trace?'rbwTrace':'rbwPick';
  return btn(k,A.digit(n)+'<small>'+numberName(n)+'</small>','rNum n'+(n%6),numberName(n),n)
 }
 function numberChart(trace){
  const hint=trace?l('Pilih nombor untuk dijejak','Choose a number to trace'):l('Sentuh dan sebut bersama','Tap a number and say it');
  shell(trace?'Digits':'Numbers','<p class="rHint">'+hint+'</p><div class="rNumbers">'+range(20,1).map(n=>numeral(n,trace)).join('')+'</div>',
    trace?tag('Practice','Jejak 1–20','Trace 1–20','rGold'):rowPlay('1–20')+tag('Listen','Dengar & pilih','Listen & pick','rGold'),[cue(trace?15:1)],true);
  if(!trace){const b=$('[data-a=rbwAll]');b.dataset.original=b.innerHTML}
 }
 function paintChart(){
  const tiles=range(12).map(i=>btn('rbwPick',A.paint(i)+'<small>'+label(colors,i)+'</small>','rPaintTile','',i)).join('');
  shell('Paint','<div class="rPalette">'+tiles+'</div>'+pageTools(rowPlay(l('Sebut semua','Play all'))+tag('Listen','Pilih warna','Pick a colour')),
    tag('PaintGames','Latihan warna & saiz','Colour & size games','rGold'),[cue(10)],true);
  const b=$('[data-a=rbwAll]');b.dataset.original=b.innerHTML
 }
 function shapeShow(intro=false){
  const i=r.shape;
  const spotlight=navbar('rbwShapeNav',btn('rbwEcho',A.shape(i)+'<strong>'+label(shapes,i)+'</strong>','rSample','Replay'))+
  btn('rbwItem',A.item(i)+'<b>'+label(objects,i)+'</b>'+icon('sound'),'rItem')+
  '<div class="rShapeGrid">'+range(8).map(j=>btn('rbwShape',A.shape(j,false),j===i?'sel':'',label(shapes,j),j)).join('')+'</div>';
  const clips=[key('shape',i),360,key('item',i)];
  shell('Shapes',spotlight,tag('ShapeGames','Latihan bentuk','Shape games','rGold'),intro?[cue(6),200,...clips]:clips,true);
  ws.clips=clips
 }
 const option=(v,art,ms,en)=>btn('rbwGame','<span>'+art+'</span><b>'+l(ms,en)+'</b>'+icon('play'),'rOption','',v);
 function gameList(){
  let body='';
  if(lesson===7){
   body='<div class="rBand">'+range(4).map(i=>tag('Band',(i*5+1)+'–'+(i*5+5),(i*5+1)+'–'+(i*5+5),r.band===i?'rGold':'',i)).join('')+'</div>'+
   '<div class="rSpot">'+tinyGroup(r.band*5+3,'epal')+'<b>'+(r.band*5+3)+'</b></div>'+
   option('count',draw('kitten'),'Kira dan warna','Count & colour')+option('amount',draw('birdie'),'Padankan jumlah','Match the numbers')
  }else if(lesson===8){
   body='<div class="rSpot">'+A.shape(r.shape)+'</div>'+option('twins',A.shape(4),'Cari bentuk sama','Match shapes')+option('things',A.item(0),'Objek dan bentuk','Objects & shapes')+option('outlines',draw('pencil'),'Jejak bentuk','Trace shapes')
  }else{
   body='<div class="rSpot">'+A.rainbow()+'</div>'+option('fruit',A.fruit(0),'Buah dan warna','Match fruit')+option('dress',A.outfit(2),'Pakaian dan warna','Match clothes')+option('size',draw('teddy'),'Besar dan kecil','Big & small')
  }
  shell('Games',body,lesson===7?rowPlay(l('Kira bersama','Count along')+' '+(r.band*5+1)+'–'+(r.band*5+5)):tag('Return','Belajar lagi','Learn again','rGold'),[cue(lesson===7?3:lesson===8?6:10)],lesson===7)
 }
 function tinyGroup(n,k){
  if(n<=5)return A.puppets(n);
  return `<span class="rTinyGroup" style="--row:${n>10?5:Math.ceil(n/2)}">${range(n).map(()=>draw(k)).join('')}</span>`
 }
 function pair(kind){
  stop();r.mode='pair';r.game=kind;ws.mode='rain';ws.failed=false;
  let set;
  if(kind==='amount'){
   const pics=['epal','carrot','flower','kucing','bee'];
   set={items:range(5,r.band*5+1),clip:cue(5),tip:l('Padankan gambar dengan nombor','Match each group to a number'),
    tile:(v,b)=>b?A.digit(v):tinyGroup(v,pics[(v-1)%5]),label:(v,b)=>b?numberName(v):l('Kira gambar','Count the pictures'),voice:v=>[num(+v)]}
  }else if(['fruit','dress'].includes(kind)){
   const fruit=kind==='fruit';
   set={items:fruit?[0,2,3,1,5,6]:[0,2,3,4,5,1,6],clip:cue(fruit?11:12),tip:fruit?l('Padankan buah dengan warna','Match fruit to colours'):l('Padankan pakaian dengan warna','Match clothes to colours'),
    tile:(v,b)=>b?A.paint(v)+'<small>'+label(colors,v)+'</small>':(fruit?A.fruit(v):A.outfit(v)),label:(v,b)=>label(b?colors:fruit?fruits:clothes,v),voice:v=>[key('paint',v)]}
  }else{
   const twin=kind==='twins';
   set={items:range(4,r.shape<4?0:4),clip:cue(twin?7:8),tip:twin?l('Padankan bentuk yang sama','Match the same shapes'):l('Cari bentuk setiap objek','Find each object’s shape'),
    tile:(v,b)=>b?A.shape(v,false):twin?A.shape(v):A.item(v),label:(v,b)=>label(twin||b?shapes:objects,v),voice:(v,b)=>[key(twin||b?'shape':'item',v)]}
  }
  set.reset=()=>pair(kind);set.title=heading();set.kind='rPairs'+kind;
  wsBoard.match(set);localise()
 }
 function localise(){
  if(lesson!==1){document.documentElement.lang=lang();$('.wsListen').innerHTML=icon('sound')+l('Ulang','Replay')}
 }
 function quiz(kind){
  stop();r.game=kind;r.mode='quiz';r.step=0;ws.mode='rain';ws.failed=false;
  let list;
  if(kind==='listen')list=lesson===1?[...vs].map(v=>r.pick[0]+v):lesson===6?range(5).map(i=>(r.num-1+i)%20+1):range(5).map(i=>(r.paint+i)%12);
  if(kind==='pics'||kind==='fill')list=range(5).map(i=>wordKeys[(i+r.word)%wordKeys.length]);
  if(kind==='count')list=range(5,r.band*5+1);
  if(kind==='size')list=[0,1,1,0,Math.floor(Math.random()*2)];
  r.queue=shuffle(list);ask()
 }
 function ask(){
  const k=r.game,q=r.queue[r.step];
  let tip='',pic='',choices=[],correct=q,clips=[],good=[],iconOf=String,labelOf=String;
  r.seen=0;
  if(k==='listen'){
   if(lesson===1){
    tip=t('Dengar dan pilih suku kata','Listen and pick the syllable');clips=[tc(2),220,syl(q)];good=[syl(q)];
    choices=pool([...vs].map(c=>r.pick[0]+c),q);
    iconOf=pretty;labelOf=pretty
   }else if(lesson===6){
    tip=l('Nombor yang mana?','Which number?');clips=[cue(2),200,num(q)];good=[num(q)];
    choices=pool(range(20,1),q);iconOf=A.digit;labelOf=numberName
   }else{
    tip=l('Pilih warna yang betul','Pick the colour');clips=[cue(21),200,key('paint',q)];good=[key('paint',q)];
    choices=pool(range(12),q);iconOf=A.paint;labelOf=i=>label(colors,i)
   }
   pic=btn('rbwEcho',draw('ears')+icon('sound')+'<b>'+labelOf(q)+'</b>','rListenArt',l('Dengar','Listen'))
  }else if(k==='pics'||k==='fill'){
   const bits=syllables[q].split('·'),fill=k==='fill';
   tip=fill?t('Lengkapkan perkataan','Complete the word'):t('Pilih gambar yang betul','Pick the picture');
   clips=fill?[tc(8),200,'rbw_word_'+q]:[tc(4),200,syl(bits[0]),200,syl(bits[1])];
   good=['rbw_word_'+q];
   if(fill){
    const hole=r.step%2;correct=bits[hole];
    pic=btn('rbwEcho',draw(q)+'<strong>'+bits.map((s,i)=>i===hole?'<b>?</b>':s).join(' · ')+'</strong>','rGap',q);
    choices=pool([...new Set(Object.values(syllables).map(s=>s.split('·')[hole]))],correct);
    iconOf=v=>v.toUpperCase()
   }else{
    pic=btn('rbwEcho','<b>'+bits.join(' · ')+'</b>'+icon('sound'),'rBigWord');
    choices=pool(wordKeys,q);iconOf=draw
   }
  }else if(k==='count'){
   tip=l('Kira dan warnakan jawapan','Count and colour the answer');
   const obj=['epal','rama','carrot','ikan','bee','itik','kereta','flower','burung','kucing','pelangi','teddy','singa','rabbit','gift','rocket','hat','tree','bola','sun'][q-1];
   pic=`<div class="rCounter"><b>0</b><span>${l('Sentuh setiap gambar','Tap each picture')}</span></div><div class="rCountArea" style="--cols:${Math.min(q,q<=9?3:5)}">`+range(q).map(i=>btn('rbwCount',draw(obj),'rCount',l('Gambar ','Picture ')+(i+1))).join('')+'</div>';
   clips=[cue(3),200,cue(4)];good=[num(q)];
   choices=pool(range(5,1+5*r.band),q);labelOf=numberName
  }else if(k==='size'){
   tip=q?l('Pilih yang kecil','Pick the small one'):l('Pilih yang besar','Pick the big one');
   clips=[cue(13+q)];good=[cue(19+q)];
   pic='<div class="rSizePrompt">'+(q?l('Kecil','Small'):l('Besar','Big'))+'</div>';
   const obj=['teddy','rabbit','gajah','epal','kucing'][r.step];
   choices=shuffle([0,1]);iconOf=v=>'<span class="rSize'+v+'">'+draw(obj)+'</span>';labelOf=v=>v?l('Kecil','Small'):l('Besar','Big')
  }
  const opts=choices.map(v=>btn('rbwAnswer',iconOf(v),'rChoice',labelOf(v),v)).join('');
  page(heading(),tip,dotLabel(r.step,5)+pic+'<div class="rChoices">'+opts+'</div>',clips,(r.step+1)+' / 5',false,'rQuiz q'+k);
  localise();
  if(k==='listen')$('.rListenArt').classList.toggle('rSilent',!state.sound);
  handlers.Answer=(b,v)=>{
   if(String(correct)!==v){
    retry(b,[lesson===1?tc(5):cue(18),190,...clips.slice(k==='listen'?-1:0)]);return
   }
   b.classList.add('rCorrect');score(String(q));
   if(k==='fill')$('.rGap b').textContent=correct;
   if(k==='count'){
    $('.rCounter b').textContent=q;document.querySelectorAll('.rCount').forEach(el=>el.classList.add('rHit'))
   }
   finish(good,lesson===1?1450:lang()==='ms'?2180:1700,++r.step===5?reward:ask)
  }
 }
 function shapeGroup(kind){
  r.game=kind;
  const buttons=[0,4].map(offset=>btn('rbwBatch',range(4,offset).map(i=>A.shape(i)).join(''),'rBatch','',offset)).join('');
  shell('Batch','<p class="rHint">'+l('Pilih kumpulan bentuk','Choose your shapes')+'</p>'+buttons,tag('Return','Kembali','Back'),[cue(kind==='twins'?7:8)])
 }
 function trace(value,series=false){
  stop();r.mode='trace';r.value=value;r.series=series;ws.mode='rain';
  const shape=lesson===8,chars=[...String(value)],cueName=shape?key('shape',value):num(value);
  const vectors=shape?[[A.shapes[value]]]:chars.map(c=>tracePaths[c]);
  const head=shape?A.shape(value):A.digit(value);
  const word=shape?label(shapes,value):numberName(value);
  const guide=vectors.map((_,i)=>`<svg class="wsTrace rTrace" viewBox="${shape?'-9 -10 218 220':'17 -5 166 210'}" aria-label="${shape?word:chars[i]}"></svg>`).join('');
  ws.reset=()=>trace(value,series);
  page(heading(),l('Ikut titik kuning','Follow the yellow dot'),btn('rbwEcho',head+'<b>'+word+'</b>'+icon('sound'),'rTraceHead')+'<div class="rTraces">'+guide+'</div><div class="rDotSteps">'+dotLabel(0,vectors.length)+'</div>',[cue(shape?9:16),220,cueName],shape?(value+1)+' / 8':value+' / 20',true,'rWriting');
  localise();ws.clips=[cueName];
  const boards=document.querySelectorAll('.rTrace');
  function activate(i){
   const svg=boards[i];svg.classList.add('drawing');
   svg.innerHTML='';
   wsGuide(svg,vectors[i],()=>{
    svg.classList.remove('drawing');svg.classList.add('rDone');
    $('.rDotSteps').innerHTML=dotLabel(i+1,vectors.length);
    if(i+1<boards.length){chime('tap');activate(i+1);return}
    const more=series&&value<20&&value%5!==0;
    finish([cueName],lang()==='ms'?2180:1780,more?()=>trace(value+1,true):reward)
   },18)
  }
  boards.forEach((svg,i)=>{svg.innerHTML=vectors[i].map(d=>`<path d="${d}" class="wsTrack"/><path d="${d}" class="wsDash"/>`).join('')});
  activate(0)
 }
 function main(intro=false){
  if(lesson===1)return lessonCV(intro);
  if(lesson===6||lesson===11)return numberChart(lesson===11);
  if(lesson===7)return gameList();
  if(lesson===8)return shapeShow(intro);
  if(lesson===9)return paintChart()
 }
 function open(id){
  stop();lesson=id;isle=subject(id);high=false;
  if(id===2)return mari.open();
  if(id===7)r.band=0;
  if(review){
   if(id===1){r.group=0;r.pick='ba';return quiz('listen')}
   if(id===6){r.num=1+(stat(6).played*5)%20;return quiz('listen')}
   if(id===7)return quiz('count');
   if(id===8)return pair('twins');
   if(id===9)return quiz('size');
   if(id===11)return trace(stat(11).played%20+1)
  }
  main(true)
 }
 function backOut(){
  if(lesson===2)return mari.back();
  stop();
  if(review)return reviewPage();
  if(r.mode==='quiz'&&['fill','pics'].includes(r.game))return words();
  if(['pair','Batch'].includes(r.mode)||r.mode==='quiz'&&r.game==='size')return gameList();
  if(r.mode==='TraceShapes')return gameList();
  if(r.mode==='trace'&&lesson===8)return traceShapes();
  if(['Words','quiz','trace'].includes(r.mode)||r.mode==='Games'&&lesson!==7)return main();
  if(typeof previewMenu==='function'&&previewMenu.direct)return previewMenu();
  menu(isle)
 }
 function traceShapes(){
  shell('TraceShapes','<p class="rHint">'+l('Pilih bentuk','Pick a shape')+'</p><div class="rShapeGrid">'+range(8).map(i=>btn('rbwTrace',A.shape(i,false)+'<small>'+label(shapes,i)+'</small>','','',i)).join('')+'</div>',tag('ShapeGames','Kembali','Back'),[cue(9)])
 }
 function nextLabel(normal){
  if(lesson===2)return 'Cerita lagi';
  const next=l('Seterusnya','Next');
  if(r.mode==='trace'){
   if(lesson===8)return next;
   const n=r.value%20+1;
   return next+' '+(r.series?n+'–'+(n+4):n)
  }
  if(lesson===7){const n=((r.band+1)%4)*5;return next+' '+(n+1)+'–'+(n+5)}
  if(lesson===8||lesson===6||lesson===1||r.game==='listen')return next;
  return normal
 }
 function again(){
  if(lesson===2)return mari.again();
  if(r.mode==='trace'&&lesson===11)return trace(r.value%20+1,r.series);
  if(r.mode==='trace'&&lesson===8)return trace((r.value+1)%8);
  if(r.mode==='quiz'&&lesson===6)r.num=(r.num+4)%20+1;
  if(r.mode==='quiz'&&lesson===9&&r.game==='listen')r.paint=(r.paint+5)%12;
  if(r.mode==='quiz'&&r.game==='listen'&&lesson===1){const c=groups.join('');r.pick=c[(c.indexOf(r.pick[0])+1)%c.length]+'a';r.group=groups.findIndex(s=>s.includes(r.pick[0]))}
  if(r.mode==='quiz'&&['fill','pics'].includes(r.game))r.word=(r.word+5)%wordKeys.length;
  if(lesson===7)r.band=(r.band+1)%4;
  if(r.mode==='quiz')return quiz(r.game);
  if(r.mode==='pair'){
   if(lesson===8)r.shape=(r.shape+4)%8;
   return pair(r.game)
  }
  open(lesson)
 }
 const handlers={
  Group(b,v){r.group=(r.group+Number(v)+6)%6;lessonCV()},
  Case(){r.upper=!r.upper;lessonCV()},
  Pick(b,v){stop();abcEnable();choose(lesson===1?v:+v)},
  All:all,Words:words, WordNav(b,v){r.word=(r.word+Number(v)+wordKeys.length)%wordKeys.length;words()},
  Word(b,v){r.word=+v;words()},Part(b,v){abcEnable();speak([syl(v)])},
  Listen:()=>quiz('listen'),Pics:()=>quiz('pics'),Fill:()=>quiz('fill'),
  Lang(){r.lang=lang()==='ms'?'en':'ms';main()},
  ShapeNav(b,v){r.shape=(r.shape+Number(v)+8)%8;shapeShow()},
  Shape(b,v){r.shape=+v;shapeShow()},Item(){abcEnable();speak([key('item',r.shape)])},
  ShapeGames:gameList,PaintGames:gameList,Return:()=>main(),
  Band(b,v){r.band=+v;gameList()},
  Game(b,v){
   if(v==='outlines')return traceShapes();
   if(v==='count'||v==='size')return quiz(v);
   if(v==='twins'||v==='things')return shapeGroup(v);
   return pair(v)
  },
  Batch(b,v){r.shape=+v;pair(r.game)},
  Count(b){
   if(b.disabled)return;
   b.disabled=true;b.classList.add('rHit');b.insertAdjacentHTML('beforeend','<b>'+ ++r.seen+'</b>');$('.rCounter b').textContent=r.seen;
   speak([num(r.seen)])
  },
  Echo(){stop();abcEnable();$('.rListenArt')?.classList.remove('rSilent');speak(ws.clips)},
  Trace(b,v){trace(+v)},Practice(){trace(1,true)},
  Preview(){if(typeof previewMenu==='function')previewMenu()}
 };
 function audio(){if(lesson===2)return mari.audio();stop();$('.rListenArt')?.classList.toggle('rSilent',!state.sound);if(state.sound)speak(ws.clips)}
 function act(a,b,v){if(a.startsWith('rbwBaca'))return mari.action(a.slice(7),b,v);handlers[a.slice(3)]?.(b,v)}
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&r.auto)stop()});
 return {open,back:backOut,again,act,includes,nextLabel,cue,audio,art:A,r}
})();
const mariPetikan=[
  {
    "name": "Roti",
    "lines": [
      "Ro·ti.",
      "I·ni ro·ti.",
      "I·ni ro·ti Al·ya.",
      "Al·ya su·ka ro·ti ka·ya.",
      "Al·ya sa·pu ka·ya pa·da ro·ti.",
      "Al·ya sa·pu ka·ya gu·na su·du."
    ],
    "question": "Alya sapu kaya guna apa?",
    "answers": [
      "sudu",
      "buku",
      "bola"
    ],
    "reply": "Sudu."
  },
  {
    "name": "Rusa",
    "lines": [
      "Ru·sa.",
      "I·ni ru·sa.",
      "I·ni ru·sa I·man.",
      "Ru·sa I·man su·ka su·su.",
      "Ru·sa I·man su·ka la·ri.",
      "Ru·sa I·man la·ri sa·na si·ni."
    ],
    "question": "Rusa Iman suka minum apa?",
    "answers": [
      "susu",
      "air",
      "jus"
    ],
    "reply": "Susu."
  },
  {
    "name": "Bola",
    "lines": [
      "Bo·la.",
      "I·ni bo·la.",
      "I·ni bo·la bi·ru.",
      "I·ni bo·la bi·ru Li·sa.",
      "Li·sa su·ka bo·la bi·ru.",
      "Li·sa be·li bo·la bi·ru di ko·ta."
    ],
    "question": "Apa warna bola Lisa?",
    "answers": [
      "biru",
      "merah",
      "kuning"
    ],
    "reply": "Biru."
  },
  {
    "name": "Kaki",
    "lines": [
      "Ka·ki.",
      "I·ni ka·ki.",
      "I·ni ka·ki Mi·ka.",
      "Ka·ki a·da ja·ri."
    ],
    "question": "Mana satu kaki Mika?",
    "answers": [
      "kaki",
      "mata",
      "hidung"
    ],
    "reply": "Ini kaki Mika."
  },
  {
    "name": "Buku",
    "lines": [
      "I·ni bu·ku.",
      "I·ni bu·ku A·ma·ra.",
      "A·ma·ra su·ka ba·ca bu·ku.",
      "A·ma·ra ba·ca bu·ku ce·ri·ta."
    ],
    "question": "Amara suka baca apa?",
    "answers": [
      "buku",
      "roti",
      "rusa"
    ],
    "reply": "Buku cerita."
  }
], mariTimes={
 "rbw_petikan0_0": [
  0
 ],
 "rbw_petikan0_1": [
  0,
  682
 ],
 "rbw_petikan0_2": [
  0,
  661,
  1212
 ],
 "rbw_petikan0_3": [
  0,
  640,
  1297,
  1763
 ],
 "rbw_petikan0_4": [
  0,
  619,
  1339,
  1911,
  2398
 ],
 "rbw_petikan0_5": [
  0,
  619,
  1339,
  1953,
  2420
 ],
 "rbw_petikan1_0": [
  0
 ],
 "rbw_petikan1_1": [
  0,
  704
 ],
 "rbw_petikan1_2": [
  0,
  640,
  1254
 ],
 "rbw_petikan1_3": [
  0,
  788,
  1424,
  1996
 ],
 "rbw_petikan1_4": [
  0,
  767,
  1382,
  2017
 ],
 "rbw_petikan1_5": [
  0,
  746,
  1360,
  1869,
  2483
 ],
 "rbw_petikan2_0": [
  0
 ],
 "rbw_petikan2_1": [
  0,
  661
 ],
 "rbw_petikan2_2": [
  0,
  619,
  1148
 ],
 "rbw_petikan2_3": [
  0,
  598,
  1191,
  1763
 ],
 "rbw_petikan2_4": [
  0,
  788,
  1530,
  2038
 ],
 "rbw_petikan2_5": [
  0,
  746,
  1170,
  1657,
  2144,
  2314
 ],
 "rbw_petikan3_0": [
  0
 ],
 "rbw_petikan3_1": [
  0,
  640
 ],
 "rbw_petikan3_2": [
  0,
  682,
  1445
 ],
 "rbw_petikan3_3": [
  0,
  809,
  1339
 ],
 "rbw_petikan4_0": [
  0,
  598
 ],
 "rbw_petikan4_1": [
  0,
  619,
  1191
 ],
 "rbw_petikan4_2": [
  0,
  746,
  1381,
  1890
 ],
 "rbw_petikan4_3": [
  0,
  788,
  1381,
  1890
 ]
};
'use strict';
// An independent session for each passage. Keep the progress and sticker slot for lesson 2.
const mari=(()=>{
 const {ws,score,retry,finish}=workbook;
 let book=0,line=0,mode='list',reading=false,session=0,finished=false;
 const entry=()=>mariPetikan[book];
 const clip=i=>'rbw_petikan'+book+'_'+i;
 const words=s=>s.replaceAll('·','');
 const bookImage=()=>`<svg class="img" viewBox="0 0 200 172" aria-hidden="true">
  <path fill="#045598" d="M5 35Q55 24 100 53Q145 24 195 35V151Q144 142 109 162H91Q56 142 5 151Z"/>
  <path fill="#13a6e6" d="M5 26Q55 15 100 44Q145 15 195 26V142Q144 133 109 153H91Q56 133 5 142Z"/>
  <path d="M16 24Q53 20 100 39Q147 20 184 24V131Q145 126 100 146Q55 126 16 131Z" fill="#ffda75"/>
  <path d="M100 142Q63 118 21 124V12Q63 7 100 33Z" fill="#fff4c5"/>
  <path d="M100 142Q137 118 179 124V12Q137 7 100 33Z" fill="#fffcf0"/>
  <path d="M100 142V33" fill="none" stroke="#f4cc81" stroke-width="4"/>
  <path d="M145 14V68L156 58L167 68V11Z" fill="#ff5368"/>
  <path d="M38 85L81 95M38 102L81 112M119 94L162 84M119 110L162 100" stroke="#69b6e5" stroke-width="6" stroke-linecap="round"/>
  <path d="M59 29L67 44L85 49L73 61L74 77L58 68L42 75L45 57L33 43L51 43Z" stroke-linejoin="round" fill="#ffca13" stroke="#f1a109" stroke-width="3"/>
 </svg>`;
 const blueBall=()=>`<svg viewBox="0 0 200 200" class="img" aria-hidden="true">
  <circle cx="100" cy="100" r="93" fill="#fcffff" stroke="#3989bd" stroke-width="5"/>
  <g stroke="#91d6f8" fill="none" stroke-width="3"><path d="M99 65L99 34M63 90L35 75M77 127L54 156M123 127L150 155M137 90L166 75M15 114L46 145M184 114L154 145M55 25L40 57M145 25L160 57M82 173L118 173"/></g>
  <g fill="#187fe7" stroke="#046abe" stroke-linejoin="round" stroke-width="3"><path d="M99 62L137 89L122 130H76L61 89Z"/>
  <path d="M57 18Q98 -3 143 18L125 38H75ZM10 71L40 52L43 81L18 115L7 109Q6 90 10 71M190 71L160 52L157 81L182 115L193 109Q194 90 190 71M40 143L58 148L80 175L78 191Q44 182 22 152ZM160 143L142 148L120 175L122 191Q156 182 178 152Z"/></g>
  <path d="M25 142Q95 202 168 128L192 90C199 196 69 233 25 142Z" fill="#0e579d26"/>
  <ellipse cx="68" cy="52" rx="34" ry="12" transform="rotate(-30 68 52)" fill="#ffffff88"/></svg>`;
 const picture=k=>{
  if(k==='buku')return bookImage();
  if(k==='bola')return blueBall();
  if(k==='air')return draw('water');
  if(k==='jus')return '<svg class="img" viewBox="0 0 100 100"><path d="M71 10L59 83" stroke="#eb6688" stroke-width="6"/><path d="M21 25H79L72 92H28Z" fill="#d5f3ff88" stroke="#63bee9" stroke-width="4"/><path d="M25 39H75L70 89H30Z" fill="#ffb323"/><circle cx="24" cy="25" r="19" fill="#ff8e00"/><circle cx="24" cy="25" r="16" fill="#ffcf48" stroke="white" stroke-width="2"/><path d="M24 9V41M8 25H40M13 14L35 36M35 14L13 36" stroke="white" stroke-width="1.8"/></svg>';
  if(['biru','merah','kuning'].includes(k))return rainbowArt.paint({biru:4,merah:0,kuning:2}[k]);
  return draw(k)
 };
 function clear(){
  session++;reading=false;silence();
  for(const el of app.querySelectorAll('.mLit'))el.classList.remove('mLit');
  control()
 }
 function control(){
  const b=$('.mReadAll');if(!b)return;
  b.innerHTML=icon(reading?'pause':finished?'repeat':'play')+(reading?'Jeda':finished?'Baca lagi':line?'Sambung':'Baca semua');
  b.setAttribute('aria-pressed',String(reading))
 }
 function page(body,foot=''){
  clear();ws.mode='mari';ws.failed=false;
  show('sheet',header('Mari Membaca',back(),speaker())+'<section lang="ms" class="rPaper mPaper">'+body+'</section>'+foot,'rPage mPage m'+mode);
  document.documentElement.lang='ms'
 }
 function open(){
  if(review)return story(stat(2).played%mariPetikan.length);
  shelf()
 }
 function shelf(){
  mode='list';
  const tiles=mariPetikan.map((s,i)=>btn('rbwBacaBook',`<span>${picture(s.name.toLowerCase())}</span><b>${s.name}</b>${icon('play')}`,'mCard mCard'+i,s.name,i)).join('');
  page('<h2 class="mChoose">Pilih satu cerita</h2><div class="mBooks">'+tiles+'</div>');
  ws.clips=['rbw_baca_0',300,'rbw_baca_1'];speak(ws.clips)
 }
 const spanWord=word=>'<span class="mWord">'+word.split('·').map(s=>'<span>'+s+'</span>').join('')+'</span>';
 function story(i){
  book=(i+mariPetikan.length)%mariPetikan.length;mode='story';line=0;finished=false;
  const e=entry();
  const move=(v,label,ic)=>review?'<span></span>':btn('rbwBacaGo',icon(ic),'rArrow',label,v);
  const art=`<div class="mArt">${move(-1,'Cerita sebelum','left')}<div class="mHero">${picture(e.name.toLowerCase())}<b>${e.name}</b></div>${move(1,'Cerita seterusnya','arrow')}</div>`;
  const rows=e.lines.map((s,n)=>btn('rbwBacaLine','<span class="mText">'+s.split(' ').map(spanWord).join(' ')+'</span>'+icon('sound'),'mLine',words(s),n)).join('');
  const foot='<div class="rTools">'+btn('rbwBacaAll','','rChip rStream mReadAll')+btn('rbwBacaQuiz','Jom jawab'+icon('arrow'),'rChip rGold')+'</div>';
  page(art+'<div class="mLines">'+rows+'</div>',foot);
  control();read(0,true)
 }
 async function read(index,all){
  clear();line=index;finished=false;
  const token=session,at=epoch;
  const valid=()=>token===session&&epoch===at&&scene==='sheet'&&lesson===2&&!muted&&state.sound;
  reading=all&&state.sound;control();
  const buttons=[...app.querySelectorAll('.mLine')];
  for(let j=index;j<buttons.length;j++){
   line=j;
   buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===line)));
   ws.clips=[clip(j)];
   if(!valid()){reading=false;control();return}
   await speak(ws.clips);
   if(!valid())return;
   if(!all||j===buttons.length-1)break;
   await delay(1050);if(!valid())return
  }
  if(token!==session||epoch!==at)return;
  finished=line===buttons.length-1;reading=false;control()
 }
 function mark(key,source,context){
  const cues=mariTimes[key],parts=[...app.querySelectorAll('.mLine[aria-current=true] .mWord')];
  if(!cues||parts.length!==cues.length)return;
  const begin=context.currentTime,token=session;
  let i=-1;
  function follow(){
   if(token!==session||!parts[0].isConnected)return;
   if(active!==source||!state.sound||muted){parts[i]?.classList.remove('mLit');return}
   const t=(context.currentTime-begin)*1000;
   while(i+1<cues.length&&t>=cues[i+1]){
    parts[i]?.classList.remove('mLit');parts[++i].classList.add('mLit')
   }
   requestAnimationFrame(follow)
  }
  follow()
 }

 function question(){
  mode='quiz';
  const e=entry(),stamp=draw('birdie')+'<i aria-hidden="true">?</i>';
  const choices=shuffle(e.answers).map(a=>btn('rbwBacaPick',picture(a)+'<b>'+a+'</b>','mPick',a,a)).join('');
  page('<div class="mStamp">'+stamp+'</div>'+btn('rbwBacaHear',icon('sound')+'<strong>'+e.question+'</strong>','mQuestion')+'<div class="mChoices">'+choices+'</div>',
    '<div class="rTools">'+btn('rbwBacaAgain',icon('repeat')+'Baca semula','rChip')+'</div>');
  ws.clips=['rbw_soalan_'+book];speak(ws.clips)
 }
 function action(a,b,v){
  if(a==='Book')return story(+v);
  if(a==='Go')return story(book+Number(v));
  if(a==='Again')return story(book);
  if(a==='Line'){abcEnable();return read(+v,false)}
  if(a==='All'){
   if(reading){clear();return}
   abcEnable();return read(finished?0:line,true)
  }
  if(a==='Quiz')return question();
  if(a==='Hear'){abcEnable();return speak(ws.clips)}
  if(a==='Pick'){
   if(v!==entry().answers[0])return retry(b,['rbw_baca_5',230,...ws.clips]);
   b.classList.add('rCorrect');score(entry().name);finish(['rbw_jawab_'+book],book>=3?2500:1550)
  }
 }
 function audio(){
  clear();if(!state.sound)return;
  if(mode==='story')read(line,false);else speak(ws.clips)
 }
 function backOut(){
  clear();
  if(review)return reviewPage();
  if(scene==='reward'||mode==='story')return shelf();
  if(mode==='quiz')return story(book);
  if(typeof previewMenu==='function'&&previewMenu.direct)return previewMenu();
  menu(0)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&lesson===2&&scene==='sheet')clear()});
 return {open,back:backOut,action,audio,mark,bookImage,again:()=>story(book+1)}
})();
