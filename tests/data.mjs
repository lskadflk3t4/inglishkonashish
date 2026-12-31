/* the course content, read outside the browser */
import fs from 'node:fs';import vm from 'node:vm';import crypto from 'node:crypto';import path from 'node:path';import {ROOT} from './lib.mjs';
const c={console};c.window=c;vm.createContext(c);
for(const f of ['data.js','ree/ree.js'])vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8')+(f==='data.js'?';window.DATA=DATA;':''),c,{timeout:20000});
/* drills.js and syntax.js: the content comes first, the program part needs the app and stops at once without it */
for(const f of ['syntax.js','drills.js'])try{vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),c,{timeout:20000})}catch(e){}
export const DATA=c.DATA,ZD=c.ZD,SX=c.SX;
const h=x=>crypto.createHash('sha1').update(JSON.stringify(x)).digest('hex').slice(0,8);
/* Lists whose items are remembered by their NUMBER in people's saved mistakes and reviews (§F12, §Jplur|3 …).
   New items go at the end. An item may be corrected, but never deleted, moved or put in the middle.
   For each item the English sentence is remembered in tests/frozen.json. */
export const LISTS=()=>{const o={F:DATA.F.map(x=>x[2]),TR:DATA.TR.map(x=>x[3]+x[2]),M:DATA.M.map(x=>x[2]),W:DATA.W.map(x=>x.r+'|'+x.i.map(y=>y[0]).join('|')),ZT:ZD.T.map(x=>x[1]+x[0]),ZG:ZD.G.map(x=>x[2]),ZA:ZD.A.map(x=>x[0]+x[1]),SX:SX.S.map(x=>x[0]+'|'+x[2].map(g=>g[0]+'.'+g[1]).join('|'))};
  for(const k in DATA.J)o['J.'+k]=DATA.J[k].map(x=>x[0]);return Object.fromEntries(Object.entries(o).map(([k,l])=>[k,l.map(h)]))};
