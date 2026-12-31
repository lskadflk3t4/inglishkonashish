/* The most important thing: nobody loses their progress and nobody gets stuck on a blank screen. */
import test,{before,after} from 'node:test';import assert from 'node:assert/strict';import {serve,browser,open} from './lib.mjs';
const KEY='english1200-v1';let srv,b;before(async()=>{srv=await serve();b=await browser()});after(async()=>{await b.close();srv.close()});
const good={xp:500,w:{mother:3,bread:2},days:{'2026-12-30':20},sr:{mother:{b:1,due:1,ok:1}},miss:{'§ZG3':1,'§SO5':2,'§Jplur|2':1,'§Cps:go':1},path:{done:{'T:known':3}},ts:1};
const xp=p=>p.evaluate(()=>S.xp),stored=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)).xp,KEY),drawn=p=>p.evaluate(()=>document.querySelector('#panel').innerText.length);
const withPage=async(o,f)=>{const p=await open(b,srv,o);try{await f(p)}finally{await p.context().close()}};

test('напредъкът се чете и остава след затваряне',()=>withPage({state:good},async p=>{assert.equal(await xp(p),500);await p.evaluate(()=>{S.xp=510;save()});await p.reload();await p.waitForTimeout(1200);assert.equal(await xp(p),510);
  const m=await p.evaluate(()=>Object.keys(S.miss));for(const k of Object.keys(good.miss))assert.ok(m.includes(k),'грешката '+k+' е изчезнала от списъка')}));
test('повреден запис: взема се вчерашното копие, а повреденото се пази',()=>withPage({state:good},async p=>{
  assert.ok(await p.evaluate(k=>!!localStorage.getItem(k+'-copy'),KEY),'няма дневно копие');
  const q=await p.context().newPage();await q.goto(srv.url+'manifest.webmanifest');await p.close();await q.evaluate(k=>localStorage.setItem(k,'{"xp":510,"w":{"mo'),KEY);
  await q.goto(srv.url+'index.html');await q.waitForTimeout(1500);assert.equal(await xp(q),500);assert.ok(await q.evaluate(k=>localStorage.getItem(k+'-bad').startsWith('{"xp":510'),KEY))}));
for(const [n,x] of Object.entries({'липсващи части':{w:null,opt:null,sr:null,run:null},'грешен вид':{w:[],days:'x',log:{},xp:'много',miss:7,path:5,run:[]},'счупени записи вътре':{sr:{mother:null,bread:{b:1}},w:{mother:'x'},run:{lesson:null,today:3},log:[null,5]},'празен обект':{}}))
  test('програмата се отваря при повреден запис: '+n,()=>withPage({state:{...good,...x}},async p=>{assert.ok(await drawn(p)>200,'празен екран');await p.evaluate(()=>{for(const k of ['prog','games','miss','gmap','today']){S.tab=k;renderTabs();renderPanel();if(!document.querySelector('#panel').innerText.trim())throw new Error('празно: '+k)}});assert.equal(await p.evaluate(()=>!!document.querySelector('.crash')),false)}));
test('урок, който се чупи, дава изход вместо празен екран',()=>withPage({state:good},async p=>{
  await p.evaluate(()=>{__P.begin('T:known');S.run.lesson.stage='meet';S.run.lesson.mi={};save()});await p.reload();await p.waitForTimeout(1200);
  assert.ok(await p.evaluate(()=>!!document.querySelector('.crash')));await p.click('.crash .btn.huge');await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>!!document.querySelector('.crash')),false);assert.ok(await drawn(p)>200);assert.equal(await xp(p),500)}));
test('грешка в една част не спира останалите',()=>withPage({state:good},async p=>{
  assert.ok(await p.evaluate(()=>{let after=0;panelLayer({pre(){throw new Error('t1')},post(){throw new Error('t2')}});panelLayer({post(){after=1}});S.tab='games';renderPanel();return after&&document.querySelectorAll('#panel .gmcard').length>3}))}));
test('два отворени прозореца: по-старият не изтрива по-новото',()=>withPage({state:good},async p=>{
  const q=await p.context().newPage();await q.goto(srv.url+'index.html');await q.waitForTimeout(1200);await q.evaluate(()=>{S.xp=900;save()});
  await p.evaluate(()=>{save();window.dispatchEvent(new Event('pagehide'))});assert.equal(await stored(q),900);
  await p.mouse.click(5,5);assert.equal(await xp(p),900,'старият прозорец не взе новото');await p.evaluate(()=>{S.xp=950;save()});assert.equal(await stored(p),950)}));
test('няма място на телефона: човекът научава за това',()=>withPage({state:good},async p=>{
  await p.evaluate(()=>{Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError')};S.xp=777;save()});assert.ok(await p.isVisible('.noroom'))}));
test('резервното копие се чете обратно',()=>withPage({state:good},async p=>{
  const r=await p.evaluate(async()=>{S.tab='prog';S.pathView=0;renderPanel();const $=s=>document.querySelector('.bksect '+s),sl=ms=>new Promise(r=>setTimeout(r,ms));document.querySelector('.setbtn').click();await sl(400);$('.bkdet').open=true;[...document.querySelectorAll('.bksect button')].find(x=>/Покажи код/.test(x.textContent)).click();await sl(400);
    const code=$('.bkcode').value;S.xp=1;save();$('textarea:not([readonly])').value=code;[...document.querySelectorAll('.bksect button')].find(x=>/Прочети кода/.test(x.textContent)).click();await sl(400);const a=$('.danger');a.click();await sl(20);a.click();await sl(200);return {xp:S.xp,pre:code.slice(0,6)}});
  assert.deepEqual(r,{xp:500,pre:'INSH1:'})}));
test('изтриването на напредъка наистина го изтрива',()=>withPage({state:good},async p=>{
  await p.evaluate(async()=>{S.tab='prog';S.pathView=0;renderPanel();document.querySelector('.setbtn').click();await new Promise(r=>setTimeout(r,400));const a=[...document.querySelectorAll('.rsect .danger')].find(x=>/Изтрий целия/.test(x.textContent));a.click();await new Promise(r=>setTimeout(r,20));a.click()});
  assert.equal(await xp(p),0);assert.equal(await p.evaluate(k=>localStorage.getItem(k+'-copy'),KEY),null)}));

test('без интернет и при обновяване',async()=>{
  const s2=await serve(),p=await open(b,s2,{sw:true,state:good}),c=p.context();
  try{await p.waitForFunction(async()=>!!(await navigator.serviceWorker.ready).active,null,{timeout:30000});await p.waitForTimeout(1500);
    await c.setOffline(true);await p.reload();await p.waitForTimeout(1500);assert.ok(await drawn(p)>200,'не се отваря без интернет');await c.setOffline(false);
    /* a new version of which one file does not arrive: nothing of it may be used */
    const cached=()=>p.evaluate(async()=>{const c=await caches.open((await caches.keys()).find(k=>k.startsWith('inglishko-')));const t=async f=>(await (await c.match(new URL(f,location.href).href)).text());return [(await t('app.js')).includes('/*NEW*/'),(await t('sw-none').catch(()=>'')).length,(await t('conj.js')).includes('/*NEW*/')]});
    s2.change=(f,t)=>f==='gram.js'?null:/^(app|conj)\.js$/.test(f)?t+'/*NEW*/':f==='sw.js'?t+'\n//2':t;
    await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();r.active.postMessage('checkUpdate');try{await r.update()}catch(e){}});await p.waitForTimeout(2500);
    assert.deepEqual((await cached()).filter(x=>x===true),[],'половин нова версия е запазена');
    s2.change=(f,t)=>/^(app|conj)\.js$/.test(f)?t+'/*NEW*/':t;await p.evaluate(async()=>{(await navigator.serviceWorker.getRegistration()).active.postMessage('checkUpdate')});await p.waitForTimeout(2500);
    const [a,,d]=await cached();assert.ok(a&&d,'новата версия не дойде цяла');assert.ok(await p.isVisible('.updbar'),'няма бутон „Обнови"');
  }finally{await c.close();s2.close()}});
