'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const fresh=()=>({lang:'en',langSet:false,sound:true,fx:true,stats:{},stars:0,done:0,date:'',minutes:0,history:[],today:{},observed:{}});
let state=fresh();
try{Object.assign(state,JSON.parse(localStorage.getItem('pulau1')||'{}'))}catch(e){}
if(!state.langSet)state.lang='en';
function save(){try{localStorage.setItem('pulau1',JSON.stringify(state))}catch(e){}}
const t=(ms,en)=>state.lang==='ms'?ms:en;
const names=()=>[t('Pulau BM','Malay Island'),t('Pulau Pelangi','Rainbow Island'),t('Pulau English','English Island'),t('Pulau Teroka','Discovery Island'),t('Pulau Alif','Alif Island')];
const lands=['bm','math','en','discover','alif'];
const stickers=['shell','crab','turtle','dolphin','octopus','blowfish','star','penguin','seal','shrimp','squid','shark','otter','flamingo','parrot','snail','coral','whale','dp10','dz3','dk12','dp15','dp6','dk11'];
const cards=[
 ['Vokal','Vowels','Aa',13],['Suku kata','Syllables','buku',15],['Mari Membaca','Mari Membaca','mariBook',17],
 ['Bunyi haiwan','Animal sounds','lembu',19],['Huruf awal','First letters','epal',21],['Jejak huruf','Trace letters','pencil',23],
 ['Kenal nombor','Numbers','123',25,28],['Jom kira','Counting','kitten',27,30],['Bentuk','Shapes','bentuk',29,32],
 ['Warna & saiz','Colour & size','palette',31,34],['Sambung pola','Patterns','pola',33,36],['Jejak angka','Trace digits','pencil',35,38],
 ['Phonics','Phonics','ears',13],['First words','First words','anjing',15],['Listen & do','Listen & do','clap',17],
 ['Sight words','Sight words','buku',19],['Rhyme time','Rhyme time','music',21],['Story time','Story time','whale',23],
 ['Perasaan','Feelings','dp10'],
 ['Haiwan & makanan','Animal food','dz1'],
 ['Jaga diri','Clean habits','dk5'],
 ['Ikut titik','Trace the dots','dk9'],
 ['Taman mainan','Playground','dp2'],
 ['Bayang-bayang','Shadows','dk11']
];
const title=id=>t(cards[id][0],cards[id][1]);
const subject=id=>id>=35?0:isStory(id)?2:id>=24?4:Math.floor(id/6);
const shuffle=list=>{let a=list.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rand=a=>a[Math.floor(Math.random()*a.length)];
const range=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
const word=(s,l)=>voiceMap[l+'_'+String(s).toLowerCase()];
const sayNum=i=>t('ms'+(120+i),'en'+(139+i));
const sound=(m,e)=>t('ms'+m,'en'+e);
const iconPaths={
 home:'<path d="M3 11 12 3l9 8M5.5 10v10h5v-6h3v6h5V10"/>',
 left:'<path d="m10 5-7 7 7 7M4 12h17"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',
 play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="M16 8a6 6 0 0 1 0 8M19 4a11 11 0 0 1 0 16"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3Z" fill="currentColor"/><path d="m16 10 5 5m-5 0 5-5"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/><path stroke="white" d="M12 14v3"/>',
 tick:'<path d="m4.5 12 5 5L20 6"/>',
 repeat:'<path d="M3 4v6h6M4 9a8.2 8.2 0 1 1 1 8"/>',
 x:'<path d="m5 5 14 14M19 5 5 19"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="5"/>',
 ear:'<path d="M5 10a7 7 0 1 1 12 5c-3 3-1 6-5 6a3 3 0 0 1-3-2M9 10a3 3 0 1 1 5 2l-2 2"/>'
};
const icon=k=>`<svg aria-hidden="true" class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.7">${iconPaths[k]}</svg>`;
const star=`<svg class="star" viewBox="0 0 64 62" aria-hidden="true"><path d="M27 6Q32-3 37 6L44 19 58 21Q66 23 60 31L50 41 52 54Q53 63 44 59L32 53 19 59Q10 63 12 53L14 41 4 31Q-2 23 7 21L21 19Z" fill="#ffad04" stroke="#e87c08" stroke-width="2"/><path fill="#ffe32d" d="M28 6Q32-1 36 6L43 20 57 22Q63 23 58 28L47 38 49 51Q50 56 45 54L32 47 18 54Q13 56 15 50L17 37 6 27Q2 23 9 22L22 20Z"/><path fill="#fff799" d="m32 4 1 25-24-5 15-3z"/><path d="m26 18 4-8" stroke="white" stroke-width="4" stroke-linecap="round"/></svg>`;
const cal=`<svg class="cal" viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="11" width="54" height="49" rx="11" fill="#1881bf"/><rect x="5" y="8" width="54" height="48" rx="10" fill="white"/><path fill="#fe596d" d="M5 25v-7Q5 8 16 8H48Q59 8 59 18v7Z"/><path stroke="#004e99" stroke-width="6" stroke-linecap="round" d="M19 5v10M45 5v10"/><path d="m20 39 8 7 16-14" stroke="#0ab786" stroke-linecap="round" stroke-linejoin="round" stroke-width="7" fill="none"/></svg>`;
const shapes=['circle','triangle','square','rectangle','star','heart'];
const tones=['blue','red','yellow','green'];
const swatches=['#169cff','#f04449','#ffcd18','#24c783'];
function shape(k,color){
 if(k==='star'&&!color)return star;
 const p={circle:'<circle cx="50" cy="50" r="43"/>',square:'<rect x="9" y="9" width="82" height="82" rx="4"/>',rectangle:'<rect x="3" y="21" width="94" height="58" rx="3"/>',triangle:'<path d="M50 6L96 89H4Z"/>',heart:'<path d="M50 91Q-15 50 10 20Q28 2 50 24Q72 2 90 20Q115 50 50 91"/>',star:'<path d="m50 4 14 30 32 4-23 23 5 33-28-16-28 16 5-33L4 38l32-4Z"/>'};
 return `<svg class="img tile-shape" viewBox="0 0 100 100" style="color:${color||['#10b8fa','#ffab21','#fa677c','#36c97d','#ffcf09','#ec61a5'][shapes.indexOf(k)]}" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round">${p[k]}</svg>`
}
function draw(k){
 if(k==='math')k='islaPelangi';
 if(k==='mariBook')return mari.bookImage();
 if(k==='abcBadge')return '<b class="abcBadge">A<em>b</em></b>';
 if(typeof k==='string'&&k.startsWith('book_'))return pictureBook.symbol(k.slice(5));
 if(/^jewel[0-7]$/.test(k))return alifBadge(+k.slice(5));
 if(/^d[kzp]\d+$/.test(k))return `<img class="img sprite" alt="" src="${cardArt[k]}" draggable="false">`;
 if(shapes.includes(k))return shape(k);
 if(tones.includes(k))return shape('circle',swatches[tones.indexOf(k)]);
 if(['Aa','123'].includes(k))return '<b class="letters">'+[...k].map((x,i)=>'<span style="color:'+['#118ddd','#ff6774','#ffad04'][i]+'">'+x+'</span>').join('')+'</b>';
 if(k==='bentuk'||k==='pola')return '<span class="tiny">'+(k==='pola'?['blue','red','blue']:['circle','triangle','square']).map(draw).join('')+'</span>';
 if(k==='whale'||lands.includes(k))return '<img class="img" alt="" src="'+k+'.webp" draggable="false">';
 if(k==='jump'||k==='run'){
 const j=k==='jump';
 return `<svg class="img" viewBox="0 0 120 120"><ellipse cx="60" cy="111" rx="33" ry="5" fill="#97d9f4"/><g stroke-linecap="round" stroke-width="11" fill="none"><path d="${j?'M50 73 44 93 30 85M70 73 76 93 90 85':'M50 74 34 89 16 78 M67 71 87 81 97 102'}" stroke="#126bc3"/><path d="${j?'M51 53 29 40 18 22M69 53 91 40 102 22':'M56 51 32 48 20 62M70 49 87 58 102 44'}" stroke="#fba86b"/><path d="M49 52H71L76 74H44Z" fill="#fe6468" stroke="#fe6468"/></g><circle cx="60" cy="27" r="22" fill="#ffbf83"/><path d="M38 30Q30 0 61 1Q89 0 82 29L67 16Q58 25 38 23" fill="#623c2e"/><g fill="#403435"><circle cx="51" cy="30" r="2.8"/><circle cx="69" cy="30" r="2.8"/></g><path d="M54 37Q60 46 66 37" fill="#c24542"/></svg>`
 }
 if(k==='fishgreen')return '<svg class="img" viewBox="0 0 128 128"><path d="M92 65Q99 44 125 36Q114 64 125 91Q100 84 92 65M45 42Q59 19 85 22L75 45M45 88Q65 115 84 101L77 86" fill="#159458"/><path d="M5 61Q38 1 105 65Q48 128 5 69Z" fill="#26c75d"/><path d="M6 69Q45 94 105 65Q48 128 6 69" fill="#b7ed6f"/><path d="M55 61Q68 69 76 60Q67 93 55 61" fill="#148953"/><circle cx="33" cy="57" r="9" fill="white"/><circle cx="32" cy="58" r="6" fill="#0d4a42"/><path d="M6 69Q15 80 23 70" fill="none" stroke="#147e3a" stroke-width="3.5" stroke-linecap="round"/></svg>';
 if(k==='boat')return '<svg class="img" viewBox="0 0 128 128"><path d="M63 16V104" stroke="#804235" stroke-width="5" stroke-linecap="round"/><path fill="#f54846" d="M66 10Q107 45 112 82H66ZM58 27Q23 53 13 88Q31 81 58 82Z"/><path d="M68 39Q83 42 99 53L104 64Q87 55 68 54ZM24 65L30 58Q50 55 57 60V69Q42 63 24 65" fill="#fff1e0"/><path fill="#e42a3c" d="M4 94Q62 99 124 90Q116 118 87 119H32Q14 116 4 94"/><path d="M8 102Q56 108 120 99" fill="none" stroke="#fff3cc" stroke-width="5"/></svg>';
 return `<img class="img" alt="" src="${cardArt[k]}" draggable="false">`
}
const vowels=['ayam','epal','ikan','oren','ular'];
const syllables={bola:'bo·la',buku:'bu·ku',baju:'ba·ju',roti:'ro·ti',susu:'su·su',kuda:'ku·da',rumah:'ru·mah',kucing:'ku·cing',pisang:'pi·sang'};
const things=['rumah','kucing','bola','kereta','epal','ikan','kasut','pisang','payung','sudu','buku','baju','kuda','oren','susu'];
const animals={kucing:'cat',lembu:'cow',burung:'bird',anjing:'dog',itik:'duck'};
const starts=['bola','kucing','susu','roti','pisang','rumah','kasut','payung','baju','sudu'];
const phon={moon:'moon',sun:'sun',fish:'ikan',nest:'nest',zebra:'zebra',lion:'singa'};
const vocab={cat:'kucing',dog:'anjing',apple:'epal',book:'buku',car:'kereta',house:'rumah',fish:'ikan',ball:'bola',duck:'itik',banana:'pisang',bird:'burung',moon:'moon',sun:'sun',milk:'susu',snake:'ular'};
const actions={jump:120,clap:119,blue:115,wave:121,run:122,sleep:123,red:116,green:117,yellow:118};
const sight=['I','see','a','my','the','is'];
const rhymes={cat:['hat','kucing','hat'],bee:['tree','bee','tree'],boat:['goat','boat','goat'],cake:['snake','cake','ular'],dog:['log','anjing','log']};
const story=['boat','star','fishgreen','whale'];
const storyNames=['boat','star','fish','whale'];
const storyLines=['Look! A little blue whale.','I see a red boat.','I see a yellow star.','I see a green fish.','The whale waves goodbye.'];
const shapeNames=()=>t(['Bulatan','Segi tiga','Segi empat sama','Segi empat tepat','Bintang','Hati'],['Circle','Triangle','Square','Rectangle','Star','Heart']);
const sortNames=()=>t(['Biru','Merah','Kuning','Hijau','Besar','Kecil'],['Blue','Red','Yellow','Green','Big','Small']);
function dataset(id,high){
 return [vowels,Object.keys(syllables),things,Object.keys(animals),starts,Array.from('AaEeIiOoUu'),
 range(10,high?11:1),range(10,1),shapes,range(6),range(6),Array.from('1234567890'),
 Object.keys(phon),Object.keys(vocab),Object.keys(actions),sight,Object.keys(rhymes),story][id]
}
const sym=x=>`<b class="symbol">${x}</b>`;
function pool(a,ans,n=3){return shuffle([ans,...shuffle(a.filter(v=>v!==ans)).slice(0,n-1)])}
function opt(v,html,label){return {v,html,label:label||String(v)}}
const dots=(n,p)=>`<div class="dots" style="--cols:${Math.min(5,n)}">${range(n).map(()=>draw(p)).join('')}</div>`;
function sample(id,x){
 const m=s=>word(s,'ms'),e=s=>word(s,'en'),a=x=>[x];
 let display=draw, cap=x, clips=[],item=x, hint='';
 switch(id){
 case 0:hint=x[0].toUpperCase()+x[0]; clips=[m(x[0]),m(x)];break;
 case 1:cap=syllables[x];clips=cap.split('·').map(m).concat(m(x));break;
 case 2:clips=[m(x)];break;
 case 3:clips=[animals[x],m(x)];break;
 case 4:hint=x[0].toUpperCase()+x[0];clips=[m(x[0]),m(x)];break;
 case 5:case 11:display=sym;cap=id===5?t(x===x.toUpperCase()?'Huruf besar':'Huruf kecil',x===x.toUpperCase()?'Uppercase':'Lowercase'):title(id);clips=[id===5?m(x):sayNum(+x)];break;
 case 6:case 7:display=n=>dots(n,'epal');cap=x;clips=[sayNum(x)];break;
 case 8:cap=shapeNames()[shapes.indexOf(x)];clips=[word(cap,state.lang)];break;
 case 9:cap=sortNames()[x];display=sortArt;clips=[word(cap,state.lang)];break;
 case 10:display=()=>pattern(x,false);cap=t('Lihat pola','Look at the pattern');clips=[sound(33,36)];break;
 case 12:hint=x[0].toUpperCase()+x[0];item=phon[x];clips=['p'+x[0],e(x)];break;
 case 13:item=vocab[x];clips=[e(x)];break;
 case 14:clips=['en'+actions[x]];break;
 case 15:display=sym;cap=['I see a star.','I see a fish.','I see a star.','My ball is red.','The sun is yellow.','I see the moon.'][sight.indexOf(x)];clips=[e(x),e(cap)];break;
 case 16:cap=x+' · '+rhymes[x][0];display=()=>'<div class="duet">'+draw(rhymes[x][1])+draw(rhymes[x][2])+'</div>';clips=[e(x),e(rhymes[x][0])];break;
 case 17:display=()=>draw(['whale','boat','star','fishgreen','whale'][x]);cap=storyLines[x];clips=['en'+(104+x)];break
 }
 return {art:display(item),cap,clips,hint}
}
function sortArt(n){return n<4?draw(tones[n]):'<div class="size'+n+'">'+draw('bola')+'</div>'}
const patterns=[['red','blue'],['star','heart'],['epal','pisang'],['triangle','circle'],['kucing','kucing','anjing'],['blue','yellow','yellow']];
function pattern(x,ask){
 const a=patterns[x],n=a.length*2;
 return '<div class="pattern">'+range(n).map(j=>j===n-1&&ask?'<b>?</b>':draw(a[j%a.length])).join('')+'</div>'
}
function question(id,x,all){
 let q={id,x,ans:x,options:[],text:'',big:'',clips:[],success:[]};
 const m=s=>word(s,'ms'),e=s=>word(s,'en');
 const opts=(list,disp=draw,n=3)=>pool(list,q.ans,n).map(v=>opt(v,disp(v)));
 
 
 const info=sample(id,id===17?0:x);
 switch(id){
 case 0:q.text='Bunyi apa?';q.big=sym(info.hint);q.clips=['ms14',m(x[0])];q.options=opts(all);q.success=[m(x)];break;
 case 1:q.text='Padankan suku kata';q.big=sym(syllables[x]);q.clips=['ms16',...info.clips.slice(0,-1)];q.options=opts(all);q.success=[m(x)];break;
 case 2:q.text='Mana satu?';q.big=sym(x);q.clips=['ms18',m(x)];q.options=opts(all);q.success=[m(x)];break;
 case 3:q.text='Haiwan apa?';q.big=draw('ears');q.clips=['ms20',animals[x]];q.options=opts(all);q.success=[m(x)];break;
 case 4:q.text='Huruf pertama?';q.big=draw(x);q.clips=['ms22',m(x)];q.ans=x[0];q.options=opts(['b','k','p','r','s'],v=>sym(v.toUpperCase()));q.success=[m(x[0]),m(x)];break;
 case 5:case 11:q.text=t('Ikut titik','Trace the dots');q.clips=[sound(24,39),...info.clips];q.trace=true;break;
 case 6:q.text=t('Nombor mana?','Which number?');q.big=dots(x,'flower');q.clips=[sound(26,29),sayNum(x)];q.options=opts(all,sym);q.success=[sayNum(x)];break;
 case 7:q.text=t('Kira satu-satu','Tap to count');q.clips=[sound(27,30)];q.count=true;q.pic=rand(['epal','ikan','kucing','flower','balloon','turtle']);q.options=opts(range(10,1),sym);q.success=[sayNum(x)];break;
 case 8:q.text=t('Cari bentuk','Find the shape');q.big=sym(info.cap);q.clips=[sound(30,33),...info.clips];q.options=opts(all);q.success=info.clips;break;
 case 9:q.text=t('Padankan','Find a match');q.big=sortArt(x);q.clips=[sound(32,35),...info.clips];q.drag=true;q.options=opts(x<4?range(4):[4,5],sortArt,x<4?3:2);q.success=info.clips;break;
 case 10:{q.text=t('Apa seterusnya?','What comes next?');q.big=pattern(x,true);q.clips=[sound(34,37)];const a=patterns[x];q.ans=a[a.length-1];q.options=opts(Array.from(new Set(a)),draw,2);break}
 case 12:q.text='First sound';q.big=sym(info.hint);q.clips=['en14','p'+x[0]];q.options=opts(all,v=>draw(phon[v]));q.success=info.clips;break;
 case 13:q.text='Find it!';q.big=sym(x);q.clips=['en16',e(x)];q.options=opts(all,v=>draw(vocab[v]));q.success=info.clips;break;
 case 14:q.text='Listen & do';q.big=sym(x);q.clips=info.clips;q.options=opts(tones.includes(x)?tones:all.filter(y=>!tones.includes(y)));q.success=[e(x)];break;
 case 15:q.text='Find the word';q.big=draw('ears');q.clips=['en20',e(x)];q.options=opts(sight,sym);q.success=[e(x)];break;
 case 16:q.text='Which rhymes?';q.big=draw(rhymes[x][1])+sym(x);q.clips=['en22',e(x)];q.ans=rhymes[x][0];q.options=opts(Object.values(rhymes).map(r=>r[0]),v=>draw(Object.values(rhymes).find(r=>r[0]===v)[2])+'<small>'+v+'</small>');q.success=[e(x),e(q.ans)];break;
 case 17:{const a=story.indexOf(x),col=['red','yellow','green','blue'][a];q.text='What was '+col+'?';q.big=draw(col);q.options=opts(story);q.clips=['en'+(109+a)];q.success=[e(storyNames[a])];break}
 }
 return q
}
