'use strict';
// Nicknames are kept in local storage. Never put a name into a URL or HTML.
const packaged = document.documentElement.hasAttribute('data-packaged');
const byId = id => document.getElementById(id);
let speakingName=null, nameTimeout=0, bannerTimeout=0;
function nickname(value){
 return String(value||'').normalize('NFC').replace(/[^\p{L}\p{M}'’ -]/gu,'').trim().replace(/\s+/g,' ').slice(0,24).trim()
}
function profileKey(label){return 'pulau.profile.'+nickname(label).toLowerCase()}
function choosePlayer(value){
 const name=nickname(value);
 const selected=profileKey(name);
 if(state.player!==undefined && selected!==profileKey(state.player)){
  let saved=null;
  try{
   localStorage.setItem(profileKey(state.player),JSON.stringify(state));
   saved=JSON.parse(localStorage.getItem(selected)||'null')
  }catch(e){}
  const settings={sound:state.sound,fx:state.fx,lang:state.lang,langSet:state.langSet};
  state=Object.assign(fresh(),saved||{},settings)
 }
 state.player=name;
 save()
}
function warmVoices(){
 try{if(!packaged&&window.speechSynthesis)window.speechSynthesis.getVoices()}catch(e){}
}
function stopName(){
 clearTimeout(nameTimeout);
 const mode=speakingName;
 speakingName=null;
 if(!mode)return;
 try{if(mode==='android')window.BiruVoice.stop();else window.speechSynthesis.cancel()}catch(e){}
}
function localVoice(){
 try{
  const voices=speechSynthesis.getVoices().filter(v=>v.localService===true && /^en([-_]|$)/i.test(v.lang));
  const score=v=>(/en[-_]US/i.test(v.lang)?3:0)+(/Samantha|Zira|Jenny|Serena|Aria|Ava|Karen|Google US English/i.test(v.name)?5:0)+(v.default?1:0);
  return voices.sort((a,b)=>score(b)-score(a))[0];
 }catch(e){return null}
}
function announce(){
 silence();
 const nick=nickname(state.player), token=serial;
 const banner=byId('salute');
 if(banner){
  clearTimeout(bannerTimeout);banner.hidden=false;
  banner.querySelector('strong').textContent=nick?'Hi, '+nick+'!':'Hi there!';
  banner.classList.toggle('long',nick.length>12);
  app.classList.add('sayingHi');
  bannerTimeout=setTimeout(()=>{banner.hidden=true;app.classList.remove('sayingHi')},Math.max(4500,2600+nick.length*175))
 }
 if(!state.sound||muted)return;
 if(!nick){speak(['hi_guest'],false);return}
 if(/^mel{1,2}is{1,2}a$/i.test(nick)){speak(['hi_friend'],false);return}
 const fallback=()=>{
  if(token!==serial||muted||!state.sound)return;
  const first=nick.split(/[\s-]/)[0].normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
  const abc=first.replace(/[^a-z]/g,'');
  if(abc.length && abc.length<=12){
   speak(['hi',130,...Array.from(abc,c=>'spell_'+c),220,'hi_play'],false)
  }else speak(['hi_guest'],false)
 };
 const done=()=>{if(token===serial){clearTimeout(nameTimeout);speakingName=null}};
 const fail=()=>{if(token===serial){done();fallback()}};
 try{
  if(packaged&&window.BiruVoice){
   if(window.BiruVoice.greet(nick,token)){
    speakingName='android';
    nameTimeout=setTimeout(()=>{if(token===serial)stopName()},10500);return
   }
  }else{
   const v=localVoice();
   if(v){
    const phrase=new SpeechSynthesisUtterance("Hi, "+nick+"! Let's play the game!");
    phrase.lang=v.lang;phrase.voice=v;phrase.rate=.90;phrase.pitch=1.09;
    phrase.onend=done;phrase.onerror=fail;
    phrase.onstart=()=>{if(token===serial)clearTimeout(nameTimeout)};
    speakingName=phrase;nameTimeout=setTimeout(()=>{if(token===serial){stopName();fallback()}},2800);
    window.speechSynthesis.speak(phrase);return
   }
  }
 }catch(e){done()}
 fallback()
}
function greetingFailed(token){
 if(token===serial&&speakingName==='android'){
  const first=nickname(state.player).split(' ')[0].toLowerCase().replace(/[^a-z]/g,'');
  speak(first&&first.length<=12?['hi',...Array.from(first,c=>'spell_'+c),200,'hi_play']:['hi_guest'],false)
 }
}
function showWelcome(){
 silence();clearTimeout(timer);clearTimeout(bannerTimeout);epoch++;introToken++;
 scene='welcome';app.innerHTML='';app.hidden=true;
 document.documentElement.lang='en';document.body.classList.add('welcomeWeb');
 byId('port').hidden=false;byId('port').scrollTop=0;
 byId('nickname').value=nickname(state.player);
 byId('nickname').dispatchEvent(new Event('input'));
 warmVoices()
}
function backToName(){
 if(packaged)showWelcome();else openLaunch()
}
async function startPlayer(){
 const button=byId('go');
 if(button.disabled)return;
 const nick=nickname(byId('nickname').value);
 byId('nickname').blur();
 if(state.sound)try{audioContext()}catch(e){}
 button.disabled=true;
 const label=button.querySelector('span');label.textContent='Loading…';
 try{
  if(!packaged)await loadAudioAndPictures();
  choosePlayer(nick);
  if(!packaged){
   gameShown=true;
   if(!location.search)history.pushState({},'', './?main=1')
  }
  byId('port').hidden=true;document.body.classList.remove('welcomeWeb');
  app.hidden=false;fit();home(true)
 }catch(e){
  if(!packaged){assetsLoading=null;openLaunch();showNotice('Connect to the internet and try again.')}
  else showWelcome()
 }finally{button.disabled=false;label.textContent="Let's play!"}
}
window.addEventListener('DOMContentLoaded',()=>{
 const field=byId('nickname');
 byId('startForm').addEventListener('submit',ev=>{ev.preventDefault();startPlayer()});
 field.addEventListener('input',()=>{byId('erase').hidden=!field.value});
 byId('erase').onclick=()=>{field.value='';byId('erase').hidden=true;field.focus()};
 byId('sayName').onclick=async()=>{
  if(!state.sound){state.sound=true;save()}
  try{audioContext();if(!packaged)await loadAudioAndPictures();if(scene==='welcome')speak(['hi_name'])}catch(e){if(!packaged)showNotice('Connect to the internet to load audio.')}
 };
 showWelcome()
});
