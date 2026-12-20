'use strict';
let promptInstall=null,gotApp=false,gameShown=false,noticeTimerId;
const isWebTab=()=>!gotApp&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone;
const appURL=()=>"https://alpha3-ui.github.io/pulau-pintar/";
const el=id=>document.getElementById(id);
const showNotice=s=>{
 if(el('assist').open){el('dialogStatus').textContent=s;return}
 const m=el('msg');m.textContent=s;m.hidden=false;clearTimeout(noticeTimerId);
 noticeTimerId=setTimeout(()=>m.hidden=true,3200);
};
function updateInstall(){
 if(!el('install'))return;
 el('promptBtn').hidden=!promptInstall||gotApp;
 el('install').hidden=gotApp||!isWebTab();
}
addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptInstall=event;updateInstall()});
addEventListener('appinstalled',()=>{gotApp=true;promptInstall=null;updateInstall();if(el('assist').open)el('assist').close();showNotice('Pulau Pintar is installed!')});
function showHelp(){
 const sheet=el('assist');
 const ua=navigator.userAgent, mac=/Macintosh/.test(ua);
 el('manual').hidden=true;
 el('dialogStatus').textContent='';
 el('steps').innerHTML=/iPhone|iPad|iPod/i.test(ua)||(mac&&navigator.maxTouchPoints>1)?
 '<p>Open this link in Safari. Tap <b>Share</b>, choose <b>Add to Home Screen</b> and tap <b>Add</b>.</p>':
 mac&&/Safari/.test(ua)&&!/Chrome|Edg|Chromium/.test(ua)?
 '<p>Open this page in <b>Safari</b>. Choose <b>File → Add to Dock</b>, then <b>Add</b>.</p>':
 !/Android/i.test(ua)?
 '<p>Open the link in <b>Chrome</b> or <b>Edge</b>. Click the install icon in the address bar and choose <b>Install</b>.</p>':
 '<ol><li>Open this page in <b>Chrome</b> on your Android phone.</li><li>Tap <b>⋮</b> and select <b>Install app</b> or <b>Add to Home screen</b>.</li><li>Tap <b>Install</b> to confirm.</li></ol><p>If you opened the link in WhatsApp, copy it and paste it into Chrome.</p>';
 updateInstall();
 if(!sheet.open)sheet.showModal();
}
async function askInstall(){
 if(!promptInstall){showHelp();return}
 const evt=promptInstall;promptInstall=null;
 if(el('assist').open)el('assist').close();
 updateInstall();
 try{
  await evt.prompt();const choice=await evt.userChoice;
  if(choice.outcome==='accepted'&&!gotApp)showNotice('Installation started.');
 }catch(err){showHelp()}
}
async function sendURL(onlyCopy=false){
 if(!onlyCopy&&navigator.share){
  try{await navigator.share({title:'Pulau Pintar',text:'Come play Pulau Pintar! 32 learning games for four-year-olds.',url:appURL()});return}
  catch(e){if(e.name==='AbortError')return}
 }
 try{await navigator.clipboard.writeText(appURL());showNotice('Link copied.')}
 catch(err){
  if(!el('assist').open)showHelp();
  const input=el('manual');input.value=appURL();input.hidden=false;input.focus();input.select();
  showNotice('Touch and hold the link to copy it.');
 }
}
let assetsLoading=null;
function loadAudioAndPictures(){
 if(!assetsLoading)assetsLoading=Promise.all(['pictures.js','sounds.js'].map(f=>new Promise((ok,bad)=>{
  const s=document.createElement('script');s.src='./'+f;s.onload=ok;s.onerror=()=>bad(new Error('Could not load '+f));document.head.appendChild(s)
 })));
 return assetsLoading
}
function openLaunch(){
 gameShown=false;showWelcome();
 if(location.search)history.replaceState({},'','./');
 updateInstall()
}
addEventListener('popstate',()=>{if(gameShown)openLaunch()});
addEventListener('DOMContentLoaded',()=>{
 el('share').onclick=()=>sendURL();el('copy').onclick=()=>sendURL(true);
 el('closeSheet').onclick=()=>el('assist').close();
 el('install').onclick=askInstall;el('promptBtn').onclick=askInstall;
 updateInstall();
 // Warm the bundled clips after the welcome screen appears.
 setTimeout(()=>loadAudioAndPictures().catch(()=>{assetsLoading=null}),350)
});
