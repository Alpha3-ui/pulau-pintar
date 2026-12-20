'use strict';
importScripts('./version.js');
const base = new URL(self.registration.scope);
const prefix = 'pulau-pintar:'+base.pathname+':';
const cacheName = prefix + PULAU_VERSION;
const assets = {
  "alif-audio.txt": "sha256-6q1RmYDP7atHCeSTENjghuai6wDz5llUzj25j1B7aqk=",
  "alif.webp": "sha256-6/hLc2X0l92RVT15PCVqTbV0eC4RU9BGA08k3xdBi0M=",
  "bm.webp": "sha256-lJCvJrq3Qw0GObnsMrxmdcWCeBgB2lcTgb2lAzvwA+c=",
  "content.js": "sha256-eMpfBpPDIEFuQfLmkGnwfW5GpZrNslGeoTYCL+xlUGw=",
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
  "jawi.js": "sha256-EuqNCjXboo1nSe4G4U54OELnjqzkbVXjC9gPkaAXK2Q=",
  "licenses.txt": "sha256-/W/my0SnM0yxvl7iC8cJM3aSpBT4GpPa2oIKNtauOHI=",
  "maskable-512.png": "sha256-iFpQOY4OiqwBH0KzURTXzPTxe1vuC45BPR+HZphH3jw=",
  "math.webp": "sha256-DgP8cIIPKp3MJG26czaaeptH4uW+o+DkB9Gr6aT+B/g=",
  "naskh.txt": "sha256-kQU8I+ig/l/Jtf2+X/dM7/1m9vmWwSPxpspMI0h8H/8=",
  "naskh.woff2": "sha256-0tjmsVUkjWcG4unGAZ6I1DWHOAHv49Wj7W8KtpqhUR4=",
  "noto.txt": "sha256-DkfSIDcJC3l+q+4ijUiU7/fCNi//NyMA3RYEDC4sW0A=",
  "nunito.woff2": "sha256-ujREUeqyWyF6FlNjsZggSKXlgwoNrzZXeXOVWgTKx5M=",
  "pictures.js": "sha256-ChyqzQXu1ob0etkMz76ZuCHeWpeZvQvfwjlLvDzfdMA=",
  "play.js": "sha256-bIZo+O+JqBBzyDPC5kcy92skDpVqut71fR3OXeHILso=",
  "sea.webp": "sha256-zVdCFJQO8WykTH96vnpCMJgtD5kvfkOZxKa5H/ABFLM=",
  "sounds.js": "sha256-WgGTzQflLQ+p1am/29TydZhRUqBx2kTNKCfDwg3TMPE=",
  "voices.js": "sha256-6i5LAJsYU0Yefqjf8KiXInURlDnDxkHOfzB7tIUVMJ8=",
  "whale.webp": "sha256-9mOMXVjVl8loAMLSnl/vVAbCtrjc6v2os4Hyqq9KzUU=",
  "version.js": "sha256-nAwEEXuIafHlHbq/5JYzTlvs3+QSQXGnG/C7k86Zb6g=",
  "updates.js": "sha256-HqwHAMw3ZRMFMWMeL/gHVXI/yvPKD9wpGwZrz3SYpF4=",
  "pages.css": "sha256-wbssxFfSdDS+M6sTwDpqL72TBuTlnxQLUh7aOL8lBy8=",
  "phone.svg": "sha256-nYGp8zFciiQWlBRrCIPefzr5WRQDWZqdMv1VrVXJ5A0=",
  "manifest.webmanifest": "sha256-CzG3mG52lKiFwOl6xUtwqSmMOWkaRJK9MEZqGzKWWII=",
  "index.html": "sha256-K1Q/evFN2CdiBhrRlcuSjMZbuvvzFgQaf791y+5C0rI=",
  "portal.css": "sha256-xwSAUfnX8WNr9ZozAqOR0FTJb0T7edOUgWo00kTh5rk=",
  "portal.js": "sha256-HAK9mWGR7BE3QYyz9l5VhS8cuS4j1a2loxg4DnVfON8=",
  "player.js": "sha256-TvZKQbZloPxW8sOZtlzgmiNM+ipggmu6cgzza71t2xY=",
  "game.js": "sha256-Xv+A5THB9Ky4xxBTpj6Fct2ufHUyiOhSgk64KrXT7u4="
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
