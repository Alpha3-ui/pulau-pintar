'use strict';
importScripts('./version.js');
const base = new URL(self.registration.scope);
const prefix = 'pulau-pintar:'+base.pathname+':';
const cacheName = prefix + PULAU_VERSION;
const assets = {
  "alif.webp": "sha256-6/hLc2X0l92RVT15PCVqTbV0eC4RU9BGA08k3xdBi0M=",
  "bm.webp": "sha256-lJCvJrq3Qw0GObnsMrxmdcWCeBgB2lcTgb2lAzvwA+c=",
  "content.js": "sha256-7gxwRSHJUrOFz2X7NZz/AAQ9D0tVHOuNKCAJhymJClw=",
  "discover.css": "sha256-ZIIDY3elbjpwaFU1yVdh9fyC2kcM7mpR+NEVZSrbk3I=",
  "discover.js": "sha256-qcylocU8J5fkpX1xBuSzi6ih8G7wuBEOGegupZizSFk=",
  "discover.webp": "sha256-LPnxQz7hz2DArQNeoL30ovBxTL6XLQebBjx/e1QdT20=",
  "en.webp": "sha256-fHbuuWQBhUBay2Uoyqx0qzRjxHNStlhSBfP4p6NTkq8=",
  "fredoka.woff2": "sha256-mdbHjgQ3ENT4PtkHFneXmLewTraQ9z4K0OjzLR8OmMI=",
  "icon-180.png": "sha256-kOSa4EetKzqxWeQJoZzibE0meM2xh2oyTgEVBBUM5+E=",
  "icon-192.png": "sha256-Q4Z4aM1v7sw+yvoAmSu1HgLiNR4rK4PSVyStdmE7D9k=",
  "icon-512.png": "sha256-l7t2Cavi2axdkby8+H5scaEyY2aYSphkEaBkEYfjQoc=",
  "island.css": "sha256-h1UigEvLrZHgspvaRiduD9oi53IBQAQiCS4lQVWoOKM=",
  "jawi.css": "sha256-Jcs07+WSvE9i+Krl02RxAuT8aapvL4s9KWzw785SRlw=",
  "licenses.txt": "sha256-kBpuTVdjuZgSaxvr1G7HKf2sSmnzRhHr92I8lUxQMQs=",
  "maskable-512.png": "sha256-iFpQOY4OiqwBH0KzURTXzPTxe1vuC45BPR+HZphH3jw=",
  "math.webp": "sha256-DgP8cIIPKp3MJG26czaaeptH4uW+o+DkB9Gr6aT+B/g=",
  "naskh.txt": "sha256-kQU8I+ig/l/Jtf2+X/dM7/1m9vmWwSPxpspMI0h8H/8=",
  "naskh.woff2": "sha256-0tjmsVUkjWcG4unGAZ6I1DWHOAHv49Wj7W8KtpqhUR4=",
  "noto.txt": "sha256-DkfSIDcJC3l+q+4ijUiU7/fCNi//NyMA3RYEDC4sW0A=",
  "nunito.woff2": "sha256-ujREUeqyWyF6FlNjsZggSKXlgwoNrzZXeXOVWgTKx5M=",
  "pictures.js": "sha256-8+GvYMNxGHc6999ro2dVhdA5aQWp/dze0K4Mg6/b50o=",
  "play.js": "sha256-ZCwaxeutMksfKuClarzpM/gdErB7pUPd3xlHmxPc7AA=",
  "sea.webp": "sha256-zVdCFJQO8WykTH96vnpCMJgtD5kvfkOZxKa5H/ABFLM=",
  "voices.js": "sha256-6i5LAJsYU0Yefqjf8KiXInURlDnDxkHOfzB7tIUVMJ8=",
  "whale.webp": "sha256-9mOMXVjVl8loAMLSnl/vVAbCtrjc6v2os4Hyqq9KzUU=",
  "jawi.js": "sha256-C0OHRvTZvDwwRazC75xeqI7r2fy+HHL3zxtPBZJFkZA=",
  "alif-audio.txt": "sha256-PHpH/hXxVbgYUsDzQiHitG1fghU/Q2DBcFbZrteo6Ak=",
  "sounds.js": "sha256-fCAmQhN1qbSjSuXAf2HHwRt/ZTCaMbU7De0KaBxQNpQ=",
  "version.js": "sha256-SjL0OLZhP7FI0+hEMCOkmYUFnZ1RcqcOowTaigv8muo=",
  "updates.js": "sha256-HqwHAMw3ZRMFMWMeL/gHVXI/yvPKD9wpGwZrz3SYpF4=",
  "pages.css": "sha256-wbssxFfSdDS+M6sTwDpqL72TBuTlnxQLUh7aOL8lBy8=",
  "phone.svg": "sha256-nYGp8zFciiQWlBRrCIPefzr5WRQDWZqdMv1VrVXJ5A0=",
  "manifest.webmanifest": "sha256-OHaU9KWhbvK667MmHeEMmd+gqiZbYNgmu4ZR8j9/+Gs=",
  "index.html": "sha256-QWbHQ9NkyNYrBWDkd+xE1ZORndrW61/nIOdgQByg4wI=",
  "portal.css": "sha256-xwSAUfnX8WNr9ZozAqOR0FTJb0T7edOUgWo00kTh5rk=",
  "portal.js": "sha256-NqTC97zN4LWXuL4fVrw3ez/uT7tNsDKVmaDsnbqabjc=",
  "player.js": "sha256-TvZKQbZloPxW8sOZtlzgmiNM+ipggmu6cgzza71t2xY=",
  "game.js": "sha256-/B8jyGUVMkGeBNEp4ecK7v8fTfFNuuDkopX/Fu8k7tw=",
  "learning.js": "sha256-/tH40SA7wy1xvow2SEuYm4m/ANLV5voOj5kJFvxusFw=",
  "learning.css": "sha256-mm+Q2vtJiJBv00MgMkQDnzJBeHcSsA85o1kAcUSN1UQ="
};
self.addEventListener('install', event => event.waitUntil((async()=>{
  // A missing file or an older CDN response rejects the whole batch.
  const cache = await caches.open(cacheName);
  const requests = Object.entries(assets).map(([name,integrity]) =>
    new Request(new URL(name,base),{integrity,cache:'reload',credentials:'omit',redirect:'error'}));
  await cache.addAll(requests);
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for (const key of await caches.keys()) {
    if(key.startsWith(prefix) && key!==cacheName) await caches.delete(key);
  }
  await self.clients.claim();
})()));
self.addEventListener('message',event=>{
  if(event.data==='VERSION')event.ports[0]?.postMessage(PULAU_VERSION);
  if(event.data==='APPLY')event.waitUntil(self.skipWaiting());
});
self.addEventListener('fetch',event=>{
  const req=event.request, url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==base.origin||!url.pathname.startsWith(base.pathname))return;
  const file=url.pathname.slice(base.pathname.length)||'index.html';
  if(!Object.hasOwn(assets,file))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    return await cache.match(new URL(file,base)) || fetch(req);
  })());
});
