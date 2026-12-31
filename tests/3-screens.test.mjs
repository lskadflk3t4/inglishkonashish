/* Every screen and every stop of the road is opened and tapped at random. Silent errors count as mistakes (see lib.mjs). */
import test,{before,after} from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {serve,browser,open,loud} from './lib.mjs';import {road,tapStops,solve} from './robot.mjs';
let srv,b;before(async()=>{srv=await serve(loud);b=await browser()});after(async()=>{await b.close();srv.close()});
const N=4,shards=async(list,f)=>(await Promise.all([...Array(N).keys()].map(async k=>{const p=await open(b,srv);await p.evaluate(()=>{S.master=1});const out=[];const L=list.filter((_,i)=>i%N===k);for(let i=0;i<L.length;i+=25){out.push(...await f(p,L.slice(i,i+25)));if(out.length>15)break}await p.context().close();return out}))).flat();
const group=r=>{const m={};r.forEach(([k,c])=>(m[k]=m[k]||[]).push(c));return Object.entries(m).map(([k,v])=>k+'  ('+v.length+': '+v.slice(0,4).join(', ')+')')};

test('програмата се отваря без нито една скрита грешка',async()=>{const p=await open(b,srv);assert.deepEqual((await p.errs()).filter(e=>!/ResizeObserver loop/.test(e)),[]);await p.context().close()});
test('всички екрани',{timeout:300000},async()=>{const p=await open(b,srv);
  const r=await p.evaluate(async()=>{const sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[],panel=()=>document.getElementById('panel');S.master=1;__errs.length=0;
    for(const [k] of TABS){S.run={};S.tab=k;S.pathView=0;renderTabs();renderPanel();await sl(30);
      const look=()=>{const t=panel().innerText,m=/\b(undefined|null|NaN)\b|\[object/.exec(t);if(m)out.push(['на екрана пише „'+t.slice(Math.max(0,m.index-30),m.index+15)+'"',k]);if(!panel().firstElementChild)out.push(['празен екран',k]);if(panel().querySelector('.crash'))out.push(['„Нещо се обърка"',k])};look();
      for(let i=0;i<30;i++){const B=[...panel().querySelectorAll('button:not(:disabled)')].filter(x=>!/Изтрий|Изчисти|Изтегли|Прекрат|Копирай|Сподели|отново/i.test(x.textContent));if(!B.length)break;B[Math.floor(Math.random()*B.length)].click();await sl(2);if(S.tab!==k){S.tab=k;S.pathView=0;renderPanel()}}look();
      document.querySelectorAll('.cleanov,[role=dialog]').forEach(x=>x.remove());__errs.splice(0).forEach(e=>out.push([e,k]))}
    return out.filter(x=>!/ResizeObserver loop/.test(x[0]))});await p.context().close();assert.deepEqual(group(r),[])});
test('всяка спирка на пътя се отваря и понася случайно натискане',{timeout:1200000},async()=>{const p=await open(b,srv),R=await road(p);await p.context().close();
  assert.ok(R.length>800);assert.equal(new Set(R).size,R.length,'повторена спирка');
  const old=JSON.parse(fs.readFileSync(new URL('./frozen.json',import.meta.url))).road;assert.deepEqual(old.filter(c=>!R.includes(c)),[],'изчезнала спирка – напредъкът на хората в нея се губи');
  assert.deepEqual(group(await shards(R,(p,l)=>tapStops(p,l,12))),[])});
test('уроците, преговорите, глаголите, тестовете и „Подреди изреченията" могат да се минат докрай',{timeout:1200000},async()=>{const p=await open(b,srv),R=(await road(p)).filter(c=>/^([TSFPHKXRWNGVYZCBQA]:|R$)/.test(c));await p.context().close();assert.ok(R.length>500);
  assert.deepEqual(group(await shards(R,async(p,l)=>{const o=[];for(const c of l){const r=await solve(p,c);if(!r.ok)o.push(['не може да се мине'+(r.why?': '+r.why:' (стигна до '+r.stage+')'),c]);r.errs.forEach(e=>o.push([e,c]))}return o})),[])});
