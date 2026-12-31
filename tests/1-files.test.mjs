/* Quick checks without a browser: the files, the course content and the numbering that people's saved progress depends on. */
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import * as acorn from 'acorn';import * as walk from 'acorn-walk';
import {ROOT,CODE} from './lib.mjs';import {DATA,LISTS} from './data.mjs';
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8'),has=f=>fs.existsSync(path.join(ROOT,f));
const list=n=>vm.runInNewContext(read('sw.js').match(new RegExp('const '+n+'=(\\[[^;]*\\]);'))[1].replace('...CODE,',''));

test('всички файлове с код се четат без грешка',()=>{for(const f of [...CODE,'scn-photos.js','sw.js'])assert.doesNotThrow(()=>acorn.parse(read(f),{ecmaVersion:2023}),f)});
test('всеки файл с код е в index.html и в списъка CODE на sw.js',()=>{
  const inPage=[...read('index.html').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]),code=list('CODE');
  assert.deepEqual(inPage,CODE,'редът на скриптовете');for(const f of [...inPage,'scn.html','scn-photos.js','app.css','index.html'])assert.ok(code.includes(f),f+' липсва в CODE – няма да се обновява и няма да работи без интернет');
  for(const f of [...code,...list('ASSETS').flat()])assert.ok(has(f),f+' го няма')});
test('на екрана никога не се добавя празна стойност (показва думата „null")',()=>{
  const bad=[],nul=x=>x&&(x.type==='Literal'&&x.value===null||x.type==='ConditionalExpression'&&(nul(x.consequent)||nul(x.alternate)));
  for(const f of CODE.slice(2))walk.simple(acorn.parse(read(f),{ecmaVersion:2023,locations:true}),{CallExpression(n){if(n.callee.type==='MemberExpression'&&/^(append|prepend|replaceChildren|after|before)$/.test(n.callee.property.name))n.arguments.forEach(a=>nul(a)&&bad.push(f+':'+a.loc.start.line))}});
  assert.deepEqual(bad,[],'append(… : null) – пишете \'\' вместо null')});
test('функция, която обгражда друга, винаги вика предишната',()=>{
  /* rec, renderTabs, renderSpec … are extended by later blocks; each must keep what was there */
  const bad=[];for(const f of CODE.slice(2)){const s=read(f),t=acorn.parse(s,{ecmaVersion:2023,locations:true}),G=new Set(CODE.slice(2).flatMap(x=>acorn.parse(read(x),{ecmaVersion:2023}).body.filter(n=>n.type==='FunctionDeclaration').map(n=>n.id.name)));
    walk.simple(t,{AssignmentExpression(n){if(n.left.type!=='Identifier'||!G.has(n.left.name)||n.right.type!=='FunctionExpression')return;const b=s.slice(n.right.start,n.right.end),before=s.slice(0,n.start);
      const m=[...before.matchAll(new RegExp('const (_\\w+)='+n.left.name+'\\b','g'))].pop();if(!m||!b.includes(m[1]))bad.push(f+':'+n.loc.start.line+' '+n.left.name)}})}
  assert.deepEqual(bad,[])});
test('изреченията на уроците по граматика (DATA.J)',()=>{for(const k in DATA.J){const seen=new Set();DATA.J[k].forEach(([s,a,w,bg],i)=>{const id=k+'|'+i;
  assert.equal(s.split('___').length,2,id+': точно едно празно място');assert.ok(a&&bg&&w.length>=2,id);assert.ok(!w.includes(a)&&new Set(w).size===w.length,id+': верният отговор е и сред грешните');
  assert.ok(/[а-я]/i.test(bg)&&!/[а-я]/i.test(s+a+w.join('')),id+': смесени азбуки');const f=s.replace('___',a);assert.ok(!seen.has(f),id+': повторено изречение');seen.add(f)})}});
test('другите банки със задачи',()=>{
  DATA.F.forEach((f,i)=>{assert.equal(f[2].split('___').length,2,'F'+i);assert.ok(!f[4]||!f[4].includes(f[3]),'F'+i+': верният отговор е и сред грешните')});
  DATA.M.forEach((m,i)=>(m[2].match(/\{[^}]*\}/g)||[assert.fail('M'+i)]).forEach(g=>{const o=g.slice(1,-1).split(';');assert.ok(o.length>1&&new Set(o).size===o.length,'M'+i+' '+g)}));
  DATA.K.forEach(c=>c.q.forEach((q,i)=>assert.ok(Array.isArray(q[2])&&q[2].length>1&&new Set(q[2]).size===q[2].length,'Детектив '+c.id+' '+i)));
  const ids=DATA.LES.map(l=>l.id);assert.equal(new Set(ids).size,ids.length);
  DATA.LES.forEach(l=>{assert.ok(l.t&&l.g&&l.gb&&l.s&&l.r.length&&l.ex.length&&l.warn.length===3,l.id);(l.d.F||[]).forEach(i=>assert.ok(DATA.F[i],l.id+' F'+i));(l.d.J||[]).forEach(j=>assert.ok(DATA.J[j],l.id+' J.'+j))})});
test('картинките и записите от списъците съществуват',()=>{
  for(const [k,v] of Object.entries(DATA.WPIC))assert.ok(has('pic/w/'+v[0]+'.webp'),k);for(const [k,v] of Object.entries(DATA.GPIC||{}))assert.ok(has('pic/w/'+v[0]+'.webp'),k)});
test('номерата, на които се крепи запазеният напредък, не са разместени',()=>{
  const old=JSON.parse(fs.readFileSync(new URL('./frozen.json',import.meta.url))).lists,now=LISTS(),bad=[];
  for(const k in old){if(!now[k]){bad.push('списъкът '+k+' липсва');continue}
    if(now[k].length<old[k].length)bad.push(k+': изтрити са '+(old[k].length-now[k].length)+' задачи');
    /* a corrected sentence changes one mark; a deleted, moved or inserted one shifts many */
    let sh=0;old[k].forEach((h,i)=>{if(now[k][i]!==h&&now[k].includes(h))sh++});if(sh)bad.push(k+': '+sh+' задачи са с друг номер')}
  assert.deepEqual(bad,[],'Нови задачи се добавят само в края на списъка. Иначе грешките на хората сочат към други изречения.')});
