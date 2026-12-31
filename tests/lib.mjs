/* Shared by all the tests: a small web server, a phone-size browser and a robot that taps through the app.
   The app's own files are not changed. While testing, every silent `catch(e){}` reports what it swallowed
   (window.__caught), so a hidden error makes a test fail instead of disappearing. */
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createRequire} from 'node:module';
export const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
export const CODE=['data.js','ree/ree.js','app.js','syntax.js','drills.js','conj.js','gram.js'];
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webmanifest':'application/manifest+json','.webp':'image/webp','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.ogg':'audio/ogg'};
/* change(file, text) may return a changed text (or null = the file is missing), to test updates and broken files */
export function serve(change){
  const srv=http.createServer((q,r)=>{
    let f=decodeURIComponent(new URL(q.url,'http://x').pathname).slice(1)||'index.html';const p=path.join(ROOT,f);
    if(!p.startsWith(ROOT)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);r.end();return}
    let b=fs.readFileSync(p);
    if(srv.change&&/\.(js|html|css|webmanifest)$/.test(f)){const t=srv.change(f,b.toString('utf8'));if(t===null){r.writeHead(500);r.end();return}b=Buffer.from(t)}
    r.writeHead(200,{'Content-Type':TYPES[path.extname(p)]||'application/octet-stream','Cache-Control':'no-cache'});r.end(b)});
  srv.change=change||null;
  return new Promise(ok=>srv.listen(0,'127.0.0.1',()=>{srv.url='http://127.0.0.1:'+srv.address().port+'/';ok(srv)}))}
/* every empty catch block tells what it caught, with its file and line */
export const loud=(f,s)=>{if(!f.endsWith('.js')||f==='sw.js'||f==='data.js')return s;let line=1,last=0;
  return s.replace(/catch\((\w+)\)\{\}/g,(m,v,i)=>{for(let k=last;k<i;k++)if(s.charCodeAt(k)===10)line++;last=i;return 'catch('+v+'){window.__caught&&window.__caught('+v+',"'+f+':'+line+'")}'})};
const chromium=()=>{const need=createRequire(import.meta.url);try{return need('playwright').chromium}catch(e){return need('/opt/npm-tools/node_modules/playwright').chromium}};
export async function browser(){const c=chromium();try{return await c.launch()}catch(e){return c.launch({executablePath:'/usr/bin/google-chrome'})}}
/* a phone that can speak: a silent voice that „finishes" every sentence at once; the same „random" numbers in every run */
const PHONE=()=>{
  const V=[{lang:'en-GB',name:'Test voice',localService:true,default:true,voiceURI:'t'}];let q=[];
  const synth={speaking:false,pending:false,paused:false,getVoices:()=>V,cancel(){q=[]},pause(){},resume(){},addEventListener(){},removeEventListener(){},speak(u){q.push(u);setTimeout(()=>{if(q.includes(u)){q=q.filter(x=>x!==u);u.onstart&&u.onstart({});u.onend&&u.onend({})}},1)}};
  try{Object.defineProperty(window,'speechSynthesis',{value:synth,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t}}catch(e){}
  let a=20261231;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  window.__errs=[];window.__caught=(e,where)=>{const s=(e&&e.name||'')+': '+(e&&e.message||e)+' @ '+where;if(!window.__errs.includes(s))window.__errs.push(s)};
  window.addEventListener('error',e=>{if(e.message)window.__caught(e.error||{name:'Error',message:e.message},'NOT CAUGHT '+((e.error&&e.error.stack)||'').split('\n').slice(1,3).join(' ').trim())});
  window.addEventListener('unhandledrejection',e=>window.__caught(e.reason,'PROMISE'));
};
export async function open(b,srv,{state,sw=false,raw}={}){
  const ctx=await b.newContext({viewport:{width:360,height:780},serviceWorkers:sw?'allow':'block',locale:'bg-BG'});
  await ctx.addInitScript(PHONE);
  if(state!==undefined||raw!==undefined)await ctx.addInitScript(s=>{if(location.pathname.endsWith('scn.html')||localStorage.getItem('__seeded'))return;localStorage.setItem('__seeded','1');localStorage.setItem('english1200-v1',s)},raw!==undefined?raw:JSON.stringify(state));
  const p=await ctx.newPage();await p.goto(srv.url+'index.html',{waitUntil:'domcontentloaded',timeout:60000});await p.waitForFunction(()=>window.__gramTest&&document.querySelector('#panel *'),null,{timeout:20000}).catch(()=>{});await p.waitForTimeout(300);
  p.errs=()=>p.evaluate(()=>window.__errs);return p}
