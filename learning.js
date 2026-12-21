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
 '<div class="abcFoot">'+speaker()+go('abcPlay',t('Padankan huruf','Match letters'))+'</div>');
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
const newDaily=(id,i)=>id===16||id===17?32+(i+Math.floor(Date.now()/518400000)+(id-16))%3:id;
function lessonIds(i){
 if(i===2)return [12,13,14,15,...bookIDs,...[16,17].filter(x=>stat(x).played)];
 if(i===0)return [35,0,1,2,3,4,5];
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
 await delay(Math.max(3700-(performance.now()-start),1450));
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
