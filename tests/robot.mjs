/* the robot: walks the road, taps at random, and solves lessons */
export const road=p=>p.evaluate(()=>{const k=JSON.stringify([S.path,S.path2]),o=[];let n,g=0;S.run={};S.path={done:{}};S.path2={done:{}};while((n=__P.next())&&g++<5000){o.push(n.code);S.path.done[n.code]=3;S.path2.done[n.code]=3}const [a,b]=JSON.parse(k);S.path=a||{done:{}};S.path2=b||{done:{}};return o});
/* marks everything before „code" as done */
export const upTo=(p,code)=>p.evaluate(code=>{let n,g=0;S.path={done:{}};S.path2={done:{}};S.run={};while((n=__P.next())&&g++<5000){if(n.code===code)break;S.path.done[n.code]=3;S.path2.done[n.code]=3}save()},code);
/* starts every stop and taps at random; returns [problem, stop] pairs */
export const tapStops=(p,codes,taps)=>p.evaluate(async ({codes,taps})=>{
  const sl=ms=>new Promise(r=>setTimeout(r,ms)),out=[],panel=()=>document.getElementById('panel');
  const over=()=>document.querySelectorAll('.missov,.cleanov,[role=dialog]').forEach(x=>x.remove());
  for(const c of codes){__errs.length=0;S.run={};S.tab='today';
    try{__P.begin(c)}catch(e){out.push(['спирката не се отваря: '+e.message,c])}over();await sl(3);
    if(!(S.run.lesson&&S.run.lesson.code===c))out.push(['спирката не започва',c]);
    for(let i=0;i<taps;i++){const B=[...panel().querySelectorAll('button:not(:disabled)')].filter(x=>!x.matches('.backpill'));
      if(!B.length){if(!panel().querySelector('iframe,input,textarea'))await sl(60);if(![...panel().querySelectorAll('button:not(:disabled),iframe')].length)out.push(['няма какво да се натисне',c]);break}
      B[Math.floor(Math.random()*B.length)].click();await sl(1);over()}
    const t=panel().innerText,m=/\b(undefined|null|NaN)\b|\[object/.exec(t);if(m)out.push(['на екрана пише „'+t.slice(Math.max(0,m.index-30),m.index+15).replace(/\n/g,' ')+'"',c]);
    if(!panel().firstElementChild)out.push(['празен екран',c]);if(panel().querySelector('.crash'))out.push(['екранът „Нещо се обърка"',c]);
    __errs.splice(0).forEach(e=>out.push([e,c]))}
  return out.filter(x=>!/ResizeObserver loop/.test(x[0]))},{codes,taps});
/* solves a stop to its end. wrong = how many first answers to give wrong. Tasks drawn by renderSpec and picture stops are answered at once
   (their drawing is checked elsewhere). Returns what happened. */
export const solve=(p,code,wrong=0)=>p.evaluate(async ({code,wrong})=>{
  const sl=ms=>new Promise(r=>setTimeout(r,ms)),$$=s=>[...document.querySelectorAll('#panel '+s)];
  const over=()=>document.querySelectorAll('.missov,.cleanov,[role=dialog]').forEach(x=>x.remove());
  const R=renderSpec,G=window.__scnGate;renderSpec=(sp,card,score,next)=>{const q=h('div',{class:'q'},h('button',{class:'btn rose',type:'button',onclick:next},'→'));card.append(q);score(true)};window.__scnGate=(o,a,cb)=>setTimeout(()=>cb(0),1);
  let g=0,left=wrong;const click=b=>{b&&b.click();return !!b};
  try{__P.begin(code);over();
    while(S.run.lesson&&S.run.lesson.code===code&&g++<400){await sl(2);over();const st=S.run.lesson;if(!st)break;
      if(document.querySelector('#panel .crash'))return {ok:false,why:'екранът „Нещо се обърка"',errs:__errs.splice(0,3)};
      const nx=$$('.q > .btn.rose').pop();if(nx&&!nx.disabled&&!nx.hidden&&!/Провери/.test(nx.textContent)){nx.click();continue}
      if($$('.cj').length){const t=(__cjTenses.find(t=>$$('.cjroad')[0].textContent.includes(t[1]))||[])[0],v=$$('.cjverb strong')[0].textContent.replace(/^to /,''),m=['pos','neg','q'][S.run.lesson.cs|0];
        const go=$$('.cjgo')[0]||document.querySelector('.dbtn');if($$('.cjrow.ok,.cjrow.bad').length){click($$('.cjgo')[0]);continue}
        $$('.cjin input').forEach((i,k)=>{const f=__conjFull(v,k,t,m);i.value=k===2&&m==='q'?f.replace('he / she / it','she'):f});click(go);continue}
      if(st.stage==='prac'&&$$('.lq2').length){const {t,it}=__lt,T=$$('.pool .tile:not(:disabled)');
        if(['tr','build'].includes(t)){if(left>0){left--;click($$('.idk')[0]);continue}for(const w of it.en.replace(/[.!?]$/,'').split(' ')){const b=$$('.pool .tile').find(x=>x.textContent===w);if(b)b.click()}continue}
        const want={en2bg:it.bg,hear:it.bg,bg2en:it.en,fill:it.en,gf:it.ans,sq:it.en}[t],same=x=>x.textContent.toLowerCase()===String(want).toLowerCase();
        if(left>0){left--;click(T.find(x=>!same(x)));continue}
        if(!T.some(same))return {ok:false,why:'няма верен отговор: '+t+' '+it.en};click(T.find(same));continue}
      if($$('.sbq').length){const P=__sbPairs(code)[st.res.length];if(P){for(const w of P[0].replace(/[.!?]+$/,'').split(/\s+/)){const b=$$('.pool .tile').find(x=>x.textContent===w);b&&b.click()}const c=$$('.sbbtns .btn').find(x=>!x.hidden&&/Провери/.test(x.textContent));if(click(c))continue}}
      const big=$$('.btn.huge').filter(b=>!b.disabled&&!b.hidden).pop()||$$('.stctl .btn').find(b=>!b.hidden&&/Покажи всичко/.test(b.textContent));if(!click(big))await sl(10)}
    await sl(5);const d=document.querySelector('#panel .done-card');
    return {ok:!!((S.path.done||{})[code]||(S.path2.done||{})[code]),steps:g,stage:S.run.lesson&&S.run.lesson.stage,card:d?d.innerText.replace(/\n+/g,' ').slice(0,160):'',errs:__errs.splice(0).filter(e=>!/ResizeObserver/.test(e))}}
  finally{renderSpec=R;window.__scnGate=G}},{code,wrong});
