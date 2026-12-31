/* Инглишко на шиш – service worker.
   Кодът (index.html, app.js, app.css, data.js …) се отваря веднага от запазеното копие, така че
   програмата тръгва мигновено и без интернет. Във фонов режим се проверява дали има нова версия;
   ако има, тя се сваля цялата и програмата предлага „Обнови".
   Шрифтове, икони и аудио се пазят в кеша; записите от Слушалня и картините от „Живи картини" се свалят във фонов режим при Wi-Fi.
   VERSION се сменя само при смяна на шрифтове или икони. */
const VERSION='2026-12-21g';
const CACHE='inglishko-'+VERSION;
const CODE=["index.html", "app.js", "app.css", "data.js", "ree/ree.js", "fonts.css", "manifest.webmanifest", "scn.html", "scn-photos.js", "syntax.js", "drills.js", "conj.js", "gram.js"];
const ASSETS=[...CODE,...["icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/sc-cards.png", "icons/sc-review.png", "icons/sc-today.png", "fonts/golos-text-cyrillic-400-normal.woff2", "fonts/golos-text-cyrillic-500-normal.woff2", "fonts/golos-text-cyrillic-600-normal.woff2", "fonts/golos-text-cyrillic-700-normal.woff2", "fonts/golos-text-cyrillic-ext-400-normal.woff2", "fonts/golos-text-cyrillic-ext-500-normal.woff2", "fonts/golos-text-cyrillic-ext-600-normal.woff2", "fonts/golos-text-cyrillic-ext-700-normal.woff2", "fonts/golos-text-latin-400-normal.woff2", "fonts/golos-text-latin-500-normal.woff2", "fonts/golos-text-latin-600-normal.woff2", "fonts/golos-text-latin-700-normal.woff2", "fonts/golos-text-latin-ext-400-normal.woff2", "fonts/golos-text-latin-ext-500-normal.woff2", "fonts/golos-text-latin-ext-600-normal.woff2", "fonts/golos-text-latin-ext-700-normal.woff2", "fonts/jetbrains-mono-cyrillic-500-normal.woff2", "fonts/jetbrains-mono-cyrillic-ext-500-normal.woff2", "fonts/jetbrains-mono-latin-500-normal.woff2", "fonts/jetbrains-mono-latin-ext-500-normal.woff2", "fonts/unbounded-cyrillic-500-normal.woff2", "fonts/unbounded-cyrillic-700-normal.woff2", "fonts/unbounded-cyrillic-ext-500-normal.woff2", "fonts/unbounded-cyrillic-ext-700-normal.woff2", "fonts/unbounded-latin-500-normal.woff2", "fonts/unbounded-latin-700-normal.woff2", "fonts/unbounded-latin-ext-500-normal.woff2", "fonts/unbounded-latin-ext-700-normal.woff2", "audio/det-bakery.ogg", "audio/det-bike.ogg", "audio/det-boy.ogg", "audio/det-cat.ogg", "audio/det-hiker.ogg", "audio/det-laptop.ogg", "audio/det-necklace.ogg", "audio/det-painting.ogg", "audio/det-ring.ogg", "audio/det-suitcase.ogg", "audio/det-wallet.ogg", "audio/tour-airport.ogg", "audio/tour-citytour.ogg", "audio/tour-daytrip.ogg", "audio/tour-hotel.ogg", "audio/tour-meet.ogg", "audio/tour-metro.ogg", "audio/tour-mountain.ogg", "audio/tour-oldtown.ogg", "audio/tour-pharmacy.ogg", "audio/tour-station.ogg"]];
const AUDIO=/\.(ogg|mp3)$/;
/* what the page may ask to be saved in the background: the recordings and the pictures of „Живи картини" */
const SAVE=/\.(ogg|mp3)$|\/pic\/.+\.webp$/;

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    /* the code files go in all together or not at all: a dropped connection must never leave half of a new version */
    const code=await Promise.all(CODE.map(async u=>{const r=await fetch(new Request(u,{cache:'reload'}));if(!r.ok||r.status!==200)throw new Error('bad '+u);return [abs(u),r]}));
    const c=await caches.open(CACHE);
    await Promise.all(code.map(([k,r])=>c.put(k,r)));
    await Promise.all(ASSETS.slice(CODE.length).map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
  })());
});

self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    const keys=await caches.keys();
    const old=keys.filter(k=>k.startsWith('inglishko-')&&k!==CACHE);
    // keep cached audio from the old version so it still works offline
    for(const k of old){
      try{const oc=await caches.open(k),nc=await caches.open(CACHE);
        for(const r of await oc.keys()){const p=new URL(r.url).pathname;if(/\.ogg$/.test(p)&&!(await nc.match(r)))await nc.put(r,await oc.match(r))}}catch(_){}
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
  if(e.data==='checkUpdate'){e.waitUntil(revalidate(true));return}
  if(e.data&&e.data.type==='cacheAudio'&&Array.isArray(e.data.urls)){
    e.waitUntil((async()=>{
      const c=await caches.open(CACHE);let saved=0;
      for(const u of e.data.urls){
        try{
          const url=new URL(u,self.registration.scope);
          if(url.origin!==self.location.origin||!SAVE.test(url.pathname))continue;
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
  const type=res.headers.get('Content-Type')||(/\.ogg$/.test(new URL(req.url).pathname)?'audio/ogg':'audio/mpeg');
  return new Response(buf.slice(a,b+1),{status:206,statusText:'Partial Content',headers:{
    'Content-Type':type,'Content-Range':`bytes ${a}-${b}/${size}`,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
}

/* ---------- the code: open from the cache at once, look for a new version in the background ---------- */
const abs=u=>new URL(u,self.registration.scope).href;
const CODESET=new Set(CODE.map(abs));
const codeKey=url=>{const h=url.origin+url.pathname;return h===abs('./')?abs('index.html'):h};
let lastCheck=0,checking=null;
/* fetch the whole code set; only if every file arrived and at least one is different, store them all
   together (so index, app.js and data.js always match) and tell the open windows */
function revalidate(force){
  if(checking)return checking;
  if(!force&&Date.now()-lastCheck<60000)return Promise.resolve();
  lastCheck=Date.now();
  checking=(async()=>{
    try{
      const c=await caches.open(CACHE);
      const fresh=await Promise.all(CODE.map(async u=>{
        const res=await fetch(abs(u),{cache:'no-cache',credentials:'same-origin'});
        if(!res.ok||res.status!==200)throw new Error('bad '+u);
        return [abs(u),res,await res.clone().text()];
      }));
      let changed=false,first=true;
      for(const [k,,txt] of fresh){
        const old=await c.match(k);
        if(!old){changed=true;continue}
        first=false;
        if((await old.text())!==txt)changed=true;
      }
      if(!changed)return;
      await Promise.all(fresh.map(([k,res])=>c.put(k,res)));
      if(!first)for(const cl of await self.clients.matchAll({type:'window'}))try{cl.postMessage({type:'codeUpdated'})}catch(_){}
    }catch(_){}finally{checking=null}
  })();
  return checking;
}

/* the browser must ask here every time: GitHub Pages lets it reuse a file for 10 minutes, and then „Обнови" would show the old version again */
const ask=res=>{const hd=new Headers(res.headers);hd.set('Cache-Control','no-cache');return new Response(res.body,{status:res.status,statusText:res.statusText,headers:hd})};
async function codeFirst(e,key){
  const c=await caches.open(CACHE);
  const hit=await c.match(key);
  if(hit){e.waitUntil(revalidate());return ask(hit)}
  try{
    const res=await fetch(key,{cache:'no-cache',credentials:'same-origin'});
    if(res&&res.ok&&res.status===200){c.put(key,res.clone());return ask(res)}
    return res;
  }catch(err){
    return (key===abs('index.html')||e.request.mode==='navigate')?new Response(
      '<meta charset=utf-8><p style="font:16px sans-serif;padding:24px">Приложението още не е запазено за offline. Отворете го веднъж с интернет.',
      {headers:{'Content-Type':'text/html; charset=utf-8'}}):Response.error();
  }
}

self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  if(url.origin!==self.location.origin)return;
  // the app itself (not the picture game frame, which is scn.html)
  if(req.mode==='navigate'&&req.destination!=='iframe'&&!CODESET.has(url.origin+url.pathname)){e.respondWith(codeFirst(e,abs('index.html')));return}
  const k=codeKey(url);
  if(CODESET.has(k)){e.respondWith(codeFirst(e,k));return}
  // fonts, icons, audio: cache first
  e.respondWith((async()=>{
    const c=await caches.open(CACHE);
    const hit=await c.match(req,{ignoreSearch:true});
    if(hit)return partOf(req,hit);
    try{
      // fetch the whole file (no Range), so it can be kept: a partial answer (206) cannot be saved
      const isAudio=AUDIO.test(url.pathname);
      const res=await fetch(isAudio?new Request(url.href,{credentials:'same-origin'}):req);
      if(res&&res.status===200&&res.type==='basic'){
        await c.put(req.url,res.clone());
        return isAudio?partOf(req,res):res;
      }
      return res;
    }catch(err){return Response.error()}
  })());
});
