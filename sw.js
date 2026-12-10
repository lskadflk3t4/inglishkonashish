/* Инглишко на шиш – service worker.
   Кодът на приложението (index.html, .js, .css) се взема първо от интернет,
   за да виждат всички веднага новата версия; без интернет се отваря запазеното копие.
   Шрифтове, икони и аудио се пазят в кеша; записите от Слушалня се свалят
   във фонов режим при Wi-Fi (виж index.html). Не е нужно да се сменя VERSION при ново качване. */
const VERSION='4125e56fc8';
const CACHE='inglishko-'+VERSION;
const ASSETS=["./","index.html","ree/ree.js","manifest.webmanifest","fonts.css","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-512.png","icons/sc-cards.png","icons/sc-review.png","icons/sc-today.png","fonts/golos-text-cyrillic-400-normal.woff2","audio/det-bakery.mp3","audio/det-bike.mp3","audio/det-boy.mp3","audio/det-cat.mp3","audio/det-hiker.mp3","audio/det-laptop.mp3","audio/det-necklace.mp3","audio/det-painting.mp3","audio/det-ring.mp3","audio/det-suitcase.mp3","audio/det-wallet.mp3","audio/tour-airport.mp3","audio/tour-citytour.mp3","audio/tour-daytrip.mp3","audio/tour-hotel.mp3","audio/tour-meet.mp3","audio/tour-metro.mp3","audio/tour-mountain.mp3","audio/tour-oldtown.mp3","audio/tour-pharmacy.mp3","audio/tour-station.mp3","fonts/golos-text-cyrillic-500-normal.woff2","fonts/golos-text-cyrillic-600-normal.woff2","fonts/golos-text-cyrillic-700-normal.woff2","fonts/golos-text-cyrillic-ext-400-normal.woff2","fonts/golos-text-cyrillic-ext-500-normal.woff2","fonts/golos-text-cyrillic-ext-600-normal.woff2","fonts/golos-text-cyrillic-ext-700-normal.woff2","fonts/golos-text-latin-400-normal.woff2","fonts/golos-text-latin-500-normal.woff2","fonts/golos-text-latin-600-normal.woff2","fonts/golos-text-latin-700-normal.woff2","fonts/golos-text-latin-ext-400-normal.woff2","fonts/golos-text-latin-ext-500-normal.woff2","fonts/golos-text-latin-ext-600-normal.woff2","fonts/golos-text-latin-ext-700-normal.woff2","fonts/jetbrains-mono-cyrillic-500-normal.woff2","fonts/jetbrains-mono-cyrillic-ext-500-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2","fonts/jetbrains-mono-latin-ext-500-normal.woff2","fonts/unbounded-cyrillic-500-normal.woff2","fonts/unbounded-cyrillic-700-normal.woff2","fonts/unbounded-cyrillic-ext-500-normal.woff2","fonts/unbounded-cyrillic-ext-700-normal.woff2","fonts/unbounded-latin-500-normal.woff2","fonts/unbounded-latin-700-normal.woff2","fonts/unbounded-latin-ext-500-normal.woff2","fonts/unbounded-latin-ext-700-normal.woff2"];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    const c=await caches.open(CACHE);
    await Promise.all(ASSETS.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    const old=keys.filter(k=>k.startsWith('inglishko-')&&k!==CACHE);
    // keep cached audio from the old version so it still works offline
    for(const k of old){
      try{const oc=await caches.open(k),nc=await caches.open(CACHE);
        for(const r of await oc.keys()){if(/\.mp3$/.test(new URL(r.url).pathname)&&!(await nc.match(r)))await nc.put(r,await oc.match(r))}}catch(_){}
      await caches.delete(k);
    }
    await self.clients.claim();
    // phones stuck on an old copy: reload open windows once onto the new version
    if(old.length){
      for(const cl of await self.clients.matchAll({type:'window'})){try{cl.navigate(cl.url)}catch(_){}}
    }
  })());
});

/* the page asks for the real recordings (ree/audio) to be saved for offline use, a few at a time, in the background */
self.addEventListener('message',e=>{
  if(e.data==='skipWaiting'){self.skipWaiting();return}
  if(e.data&&e.data.type==='cacheAudio'&&Array.isArray(e.data.urls)){
    e.waitUntil((async()=>{
      const c=await caches.open(CACHE);let saved=0;
      for(const u of e.data.urls){
        try{
          const url=new URL(u,self.registration.scope);
          if(url.origin!==self.location.origin||!/\.mp3$/.test(url.pathname))continue;
          if(await c.match(url.href,{ignoreSearch:true}))continue;
          const res=await fetch(url.href,{credentials:'same-origin'});
          if(res.ok&&res.status===200){await c.put(url.href,res);saved++}
        }catch(_){}
      }
      if(e.source)try{e.source.postMessage({type:'audioCached',saved})}catch(_){}
    })());
  }
});

/* <audio> asks for pieces of a file (Range). The cache keeps the whole file and cuts out the piece. */
async function partOf(req,res){
  const r=req.headers.get('range');const m=r&&/^bytes=(\d*)-(\d*)$/.exec(r.trim());
  if(!m||(m[1]===''&&m[2]===''))return res;
  const buf=await res.arrayBuffer();const size=buf.byteLength;
  let a,b;
  if(m[1]===''){a=Math.max(0,size-Number(m[2]));b=size-1}
  else{a=Number(m[1]);b=m[2]===''?size-1:Math.min(Number(m[2]),size-1)}
  if(a>=size||a>b)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  return new Response(buf.slice(a,b+1),{status:206,statusText:'Partial Content',headers:{
    'Content-Type':res.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${a}-${b}/${size}`,
    'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
}

const isCode=p=>p.endsWith('/')||/\.(html|js|css|webmanifest)$/.test(p);

async function networkFirst(req,key){
  const c=await caches.open(CACHE);
  try{
    const res=await Promise.race([
      fetch(req.url,{cache:'no-cache',credentials:'same-origin'}),
      new Promise((_,rej)=>setTimeout(()=>rej(new Error('slow')),6000))
    ]);
    if(res&&res.ok){c.put(key||req,res.clone());return res}
    throw new Error('bad');
  }catch(err){
    return (await c.match(key||req,{ignoreSearch:true}))||(await c.match('./'))||(req.mode==='navigate'?new Response(
      '<meta charset=utf-8><p style="font:16px sans-serif;padding:24px">Приложението още не е запазено за offline. Отворете го веднъж с интернет.',
      {headers:{'Content-Type':'text/html; charset=utf-8'}}):Response.error());
  }
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  if(req.mode==='navigate'){e.respondWith(networkFirst(req,'index.html'));return}
  if(isCode(url.pathname)){e.respondWith(networkFirst(req));return}
  // fonts, icons, audio: cache first
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(req,{ignoreSearch:true});
    if(hit)return partOf(req,hit);
    try{
      // fetch the whole file (no Range), so it can be kept: a partial answer (206) cannot be saved
      const isAudio=/\.mp3$/.test(url.pathname);
      const res=await fetch(isAudio?new Request(url.href,{credentials:'same-origin'}):req);
      if(res&&res.status===200&&res.type==='basic'){
        await c.put(req.url,res.clone());
        return isAudio?partOf(req,res):res;
      }
      return res;
    }catch(err){return Response.error()}
  })());
});
