/* The rules of learning: mistakes come back, topics come back, a drill never comes before its lesson. */
import test,{before,after} from 'node:test';import assert from 'node:assert/strict';import {serve,browser,open} from './lib.mjs';import {road,solve,upTo} from './robot.mjs';
let srv,b,p;before(async()=>{srv=await serve();b=await browser();p=await open(b,srv)});after(async()=>{await b.close();srv.close()});

test('сбърканото в урок по граматика отива в преговора за утре',async()=>{await upTo(p,'G:plur');await p.evaluate(()=>{S.miss={};S.sr={}});await solve(p,'G:plur',3);
  const r=await p.evaluate(()=>Object.keys(S.miss).filter(k=>k.startsWith('§Jplur|')).map(k=>S.sr[k].due-tnum()));assert.ok(r.length>=1);assert.ok(r.every(d=>d===1))});
test('твърде много грешки: урокът се повтаря; без грешки: минава',async()=>{await upTo(p,'G:dem');const a=await solve(p,'G:dem',6);assert.equal(a.ok,false);assert.match(a.card,/Повтори урока/);const c=await solve(p,'G:dem');assert.equal(c.ok,true)});
test('минатата тема се връща след 1, 3, 7, 16, 35 и 90 дни, а при грешка – отначало',async()=>{const r=await p.evaluate(()=>{const k='§Hplur',o=[];
    /* the topic task is played through its real screen, answering every small task */
    const play=good=>{const box=document.createElement('div');document.body.append(box);let end=false;renderSpec({k:'top',id:'plur'},box,()=>{},()=>{end=true});let g=0;while(!end&&g++<40){const nx=[...box.querySelectorAll('.q > .btn.rose')].pop();if(nx){nx.click();continue}
      if(!good){const i=box.querySelector('.idk');i.click();continue}
      const bg=(box.querySelector('.tr')||box.querySelector('.sent b')).textContent.replace(/[„"]/g,''),x=DATA.J.plur.find(x=>x[3]===bg);const line=box.querySelector('.build');
      if(line){for(const w of x[0].replace('___',x[1]).replace(/[.?!]$/,'').split(' '))[...box.querySelectorAll('.pool .tile')].find(t=>t.textContent===w).click();[...box.querySelectorAll('.btn')].find(t=>t.textContent==='Провери').click()}
      else[...box.querySelectorAll('.pool .tile')].find(t=>t.textContent===x[1]).click()}box.remove()};
    S.sr={[k]:{b:0,due:tnum(),ok:0}};S.miss={};
    for(let i=0;i<5;i++){play(true);o.push(S.sr[k].due-tnum());S.sr[k].due=tnum()}play(false);o.push(S.sr[k].due-tnum());return o});
  assert.deepEqual(r,[3,7,16,35,90,1])});
test('дневният преговор е до 12 задачи и думите не изчезват от него',async()=>{const r=await p.evaluate(()=>{S.sr={};S.miss={};['mother','bread','school','cat','water','house','dog','red','book','apple','milk','tea'].forEach(w=>S.sr[w]={b:0,due:tnum(),ok:0});['be','art','plur','dem'].forEach(t=>S.sr['§H'+t]={b:0,due:tnum(),ok:0});for(let i=0;i<9;i++)S.sr['§Jgot|'+i]={b:0,due:tnum(),ok:0};
    const k=__pickDue(12);return {n:k.reduce((a,x)=>a+(x.startsWith('§H')?3:1),0),w:k.filter(x=>x[0]!=='§').length,t:k.filter(x=>x.startsWith('§H')).length}});assert.ok(r.n<=12&&r.w>=2&&r.t===2,JSON.stringify(r))});
test('всеки урок е преди упражненията към него',async()=>{const R=await road(p),at=c=>{const i=R.indexOf(c);assert.ok(i>=0,c+' липсва');return i};
  for(const [a,z] of [['G:pres','V:1'],['G:pres','Z:g-pres'],['G:obj','Z:g-pron'],['G:pastq','Z:g-past'],['G:pastq','Z:g-quest'],['G:sup','Z:g-comp'],['G:count','Z:g-count'],['G:perf','Z:g-perf'],['G:pc','Z:g-pc'],['G:will','Z:g-fut'],['G:modal','Z:g-modal'],['G:imp','A:1'],['G:date','A:1'],['G:adv','A:2'],['G:modal','A:2']])assert.ok(at(a)<at(z),a+' трябва да е преди '+z);
  const v=await p.evaluate(()=>{const L=[];let n,g=0;S.path={done:{}};S.path2={done:{}};S.run={};while((n=__P.next())&&g++<5000){L.push([n.code,n.tense]);S.path.done[n.code]=S.path2.done[n.code]=3}return L}),need={ps:'G:pres',pc:'G:cont',pa:'G:pastq',fg:'G:going',fw:'G:will',pf:'G:perf',pp:'G:pc'};
  v.forEach(([c,t],i)=>{if(t)assert.ok(v.findIndex(x=>x[0]===need[t])<i,c+' ('+t+') е преди '+need[t])})});
test('„Спрегни глагола": верните отговори и грешните предложения',async()=>{assert.deepEqual(await p.evaluate(()=>{const bad=[];const eq=(a,b)=>{if(a!==b)bad.push(a+' ≠ '+b)};
    eq(__conjFull('go',2,'ps','pos').split(' ').pop(),'goes.');eq(__conjFull('study',5,'pa','pos'),'They studied.');eq(__conjFull('be',0,'ps','neg'),"I'm not.");eq(__conjFull('can',1,'pa','q'),'Could you?');eq(__conjFull('have',3,'pf','neg'),"We haven't had.");
    __conjVerbs.forEach(v=>['ps','pc','pa','pp','pf','fw','fg','f3'].forEach(t=>{for(let i=0;i<6;i++){const A=__cjAsk(t,v.b);if(!A)break;if(A.o.length<2||A.o.includes(A.a)||new Set(A.o).size<2)bad.push(t+' '+v.b+' '+JSON.stringify(A));
      /* „I was put" is right English */
      if(!['f3','fw'].includes(t)&&!v.only&&A.o.some(o=>(v.pp||v.past).some(x=>new RegExp('\\b(am|is|are|was|were)(n.t)?\\b.* '+x+'[.?]$','i').test(o))&&!/going/.test(o)))bad.push('страдателен залог: '+A.o)}}));return bad.slice(0,5)}),[])});
test('писане: приема кратки форми и една сбъркана буква, но не и граматична грешка',async()=>{assert.deepEqual(await p.evaluate(()=>[["she's got two sisters",'got',1],['she has got two sister','got',1],['this jaket is too big for me','too',0],['this jacket is to big for me','too',0]].map(x=>__gramJudge(...x))),[2,0,1,0])});
