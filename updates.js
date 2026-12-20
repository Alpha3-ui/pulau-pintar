'use strict';
function addMapVersion(){
  const btn=document.createElement('button');
  btn.type='button'; btn.className='versionCheck';
  btn.setAttribute('aria-live','polite');
  app.appendChild(btn);
  renderVersion();
}
function renderVersion(){
  for (const btn of document.querySelectorAll('.versionCheck')) {
    const say=btn.closest('#port')?((ms,en)=>en):t;
    const labels={
      checking:say('Menyemak…','Checking…'), current:say('Terkini','Up to date'),
      offline:say('Luar talian','Offline'), retry:say('Cuba semula','Retry'),
      ready:say('Kemas kini ke ','Update to ')+'v'+nextVersion,
      applying:say('Mengemas kini…','Updating…')
    };
    btn.hidden=false;
    btn.dataset.status=updateState;
    btn.textContent='v'+PULAU_VERSION+(updateState==='idle'?'  ↻':' · '+labels[updateState]);
    btn.title=updateState==='ready'?labels.ready:say('Semak kemas kini','Check for updates');
    btn.setAttribute('aria-label',btn.textContent+', '+btn.title);
    btn.onclick=updateState==='ready'?applyUpdate:()=>checkVersion(true);
  }
}
let registration, pendingWorker, nextVersion='', updateState='idle', clearStatus;
let checking=false, applying=false;
const workerAPI=navigator.serviceWorker;
const seenKey='pulau-pintar:'+new URL('./',location.href).pathname+':last-opened';
function statusVersion(value){
  clearTimeout(clearStatus);updateState=value;renderVersion();
  if(value==='current')clearStatus=setTimeout(()=>statusVersion('idle'),4500);
}
function workerVersion(worker){
  return new Promise((resolve,reject)=>{
    const channel=new MessageChannel();
    const timeout=setTimeout(()=>{channel.port1.close();reject(Error('No worker reply'))},4000);
    channel.port1.onmessage=e=>{clearTimeout(timeout);channel.port1.close();resolve(e.data)};
    worker.postMessage('VERSION',[channel.port2]);
  });
}
async function inspectWorker(worker){
  if(!worker||worker.state==='redundant')return;
  const version=await workerVersion(worker);
  if(worker.state==='redundant')return;
  if(version!==PULAU_VERSION){
    pendingWorker=worker;nextVersion=version;
    statusVersion('ready');
  }else if(!nextVersion){
    statusVersion(navigator.onLine?'current':'offline');
  }
}
function watchInstall(){
  const incoming=registration.installing;
  if(!incoming)return;
  statusVersion('checking');
  const changed=()=>{
    if(incoming.state==='installed'||incoming.state==='activated'){
      inspectWorker(incoming).catch(()=>statusVersion('retry'));
    }else if(incoming.state==='redundant'){
      statusVersion(navigator.onLine?'retry':'offline');
    }
  };
  incoming.addEventListener('statechange',changed);
  changed();
}
async function checkVersion(manual=false){
  if(applying||checking)return;
  if(nextVersion&&pendingWorker?.state!=='redundant')return statusVersion('ready');
  nextVersion='';pendingWorker=null;
  if(!navigator.onLine)return statusVersion('offline');
  if(!workerAPI)return statusVersion('retry');
  checking=true;
  if(manual)statusVersion('checking');
  try{
    if(!registration){
      registration=await workerAPI.register('./sw.js',{scope:'./',updateViaCache:'none'});
      registration.addEventListener('updatefound',watchInstall);
      workerAPI.ready.then(()=>{el('note').textContent='Ready to play offline'});
    }
    if(registration.installing){watchInstall();return}
    if(!registration.waiting)await registration.update();
    if(!registration.installing){
      await inspectWorker(registration.waiting||registration.active);
    }
  }catch{
    statusVersion(navigator.onLine?'retry':'offline');
  }finally{checking=false}
}
function safeScreen(){
  return scene==='map'||(scene==='welcome'&&!el('go').disabled&&
    document.activeElement!==el('nickname')&&el('nickname').value===nickname(state.player));
}
function applyUpdate(){
  if(!safeScreen()){
    showNotice(scene==='welcome'?'Finish entering your name and tap Let’s play first.':t('Selesaikan permainan dahulu.','Finish your game first.'));
    return;
  }
  if(!pendingWorker||pendingWorker.state==='redundant')return checkVersion(true);
  if(pendingWorker.state==='activated'){location.reload();return}
  applying=true;statusVersion('applying');
  pendingWorker.postMessage('APPLY');
  setTimeout(()=>{if(applying){applying=false;statusVersion('retry')}},9000);
}
if(workerAPI)workerAPI.addEventListener('controllerchange',async()=>{
  try{
    const worker=workerAPI.controller;
    if(!worker)return;
    const version=await workerVersion(worker);
    if(applying&&version===nextVersion&&safeScreen())return location.reload();
    applying=false;
    // A different window can activate an update while this player is busy.
    if(version!==PULAU_VERSION)await inspectWorker(worker);
  }catch{applying=false;statusVersion('retry')}
});
addEventListener('DOMContentLoaded',()=>{
  renderVersion();
  try{
    const oldVersion=localStorage.getItem(seenKey);
    localStorage.setItem(seenKey,PULAU_VERSION);
    if(oldVersion&&oldVersion!==PULAU_VERSION)showNotice('Pulau Pintar updated to v'+PULAU_VERSION+'!');
  }catch{}
  checkVersion();
});
addEventListener('online',()=>checkVersion());
addEventListener('offline',()=>{if(!nextVersion)statusVersion('offline')});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkVersion()});
