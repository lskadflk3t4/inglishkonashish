/* ===== Граматика A1–A2: преговор по теми, тестове и „Моята граматика" =====
   1. Every grammar lesson belongs to a topic (TOPICS). When its lessons are done, the topic goes on the review ladder and comes back
      after 1, 3, 7, 16, 35 and 90 days as three short tasks (key §H<topic> in S.sr; two right of three move it one step up, else it starts again tomorrow).
   2. Wrong sentences of the road's grammar lessons (§J<lesson>|<i>, sentences in DATA.J and G2 of app.js) and wrong verbs of „Спрегни глагола"
      (§C<tense>:<verb>) are ordinary mistakes: they go to „Преговор и грешки" like all the others.
   3. Every answer that belongs to a topic is remembered in S.gt = {topic: last 12 answers as '1'/'0'}; „Моята граматика" (tab gmap, opened from Аз) shows it.
   4. The road has two tests (A:1 after part 3, A:2 after part 8): two tasks a topic, then a card and five tasks for each weak topic only.
   5. A grammar lesson of „Пътят напред" ends with one sentence to write (task kind wr); there is always a button to build it from blocks instead.
   State: S.gt, S.gd = {topic:1} topics that passed the 90-day review, S.gtest = {A1:{d,p}, A2:{…}}, S.gsv = 1 when the topics of earlier lessons were added. */
(function(){
  if(typeof S==='undefined'||typeof renderSpec!=='function'||!window.__G2)return;
  const G2=window.__G2,GRC=window.__GRC||{},J=DATA.J||{},ZD=window.ZD||{T:[],G:[],ok:{F:[],TR:[]}},SXS=(window.SX&&SX.S)||[];
  /* [id, level, icon, title, English name, lessons of the road, lesson in Царски пищови with the card (or '' = the lesson's own card)] */
  const TOPICS=[
    ['pron','A1','👤','Аз, мен, моя','I, me, my, mine',['F:poss','G:obj'],'pron'],
    ['be','A1','🟰','Аз съм, ти си','am, is, are',['F:be'],'be'],
    ['art','A1','🔤','Една книга, книгата','a, an, the',['F:art'],'art'],
    ['plur','A1','👯','Едно дете, две деца','plurals',['G:plur'],'plur'],
    ['dem','A1','👉','Това тук, онова там','this, that, these, those',['G:dem'],'dem'],
    ['gen','A1','🔑','Колата на Мария',"Maria's, whose",['G:gen'],'gen'],
    ['pres','A1','🔁','Какво правя всеки ден','I work, she works',['G:pres'],'pres'],
    ['freq','A1','📅','Винаги, често, никога','always, often, never',['G:freq'],''],
    ['time','A1','🕖','Колко е часът','half past seven',['G:time'],''],
    ['date','A1','🎂','Първи, втори, на 5 май','first, second, on 5 May',['G:date'],'date'],
    ['there','A1','📦','Има, няма','there is, there are',['G:there'],''],
    ['got','A1','🎒','Имам и нямам','have got',['G:got'],'got'],
    ['imp','A1','📣','Отвори! Недей! Хайде!',"open, don't, let's",['G:imp'],'imp'],
    ['prep','A1','📍','В, на, от, до','in, on, at, by, for',['F:place','F:small'],'prep'],
    ['can','A1','💪','Мога, не мога',"can, can't",['F:help'],'can'],
    ['quest','A1','❓','Как да попитам','who, where, how long',['F:ques'],'quest'],
    ['cont','A1','⏳','Какво правя в момента','I am working',['G:cont'],'cont'],
    ['contvs','A1','⚖️','Сега или винаги','I work, I am working',['G:contvs'],''],
    ['was','A2','🕰️','Бях, беше','was, were',['G:was'],''],
    ['twas','A2','🏚️','Имаше и нямаше','there was, there were',['G:twas'],'twas'],
    ['past','A2','⏪','Какво направих вчера','worked, went',['G:past'],'past'],
    ['pastq','A2','🔎','Отиде ли? Не отидох',"did you…? I didn't",['G:pastq'],''],
    ['move','A2','🧭','Срещу, през, покрай','opposite, through, past',['G:move'],'move'],
    ['comp','A2','📏','По-голям, по-евтин','bigger, more expensive',['G:comp'],''],
    ['sup','A2','🥇','Най-голям, най-евтин','the biggest, the most',['G:sup'],''],
    ['count','A2','🔢','Колко? Много, малко','much, many, a few, some',['G:much','G:count'],'count'],
    ['too','A2','🌶️','Твърде, достатъчно','too, enough',['G:too'],'too'],
    ['fut','A2','🔮','Какво ще правя','will, going to',['G:going','G:will'],'fut'],
    ['would','A2','🙏','Бих искал, може ли',"I'd like, could I",['G:would'],''],
    ['some1','A2','🕳️','Някой, нищо, навсякъде','someone, anything',['G:some1'],'some1'],
    ['modal','A2','🚦','Трябва, не бива','must, have to, should',['G:modal'],''],
    ['perf','A2','✅','Бил съм, загубил съм','I have been',['G:perf'],'perf'],
    ['pc','A2','🎞️','Какво правех, когато…','I was working',['G:pc'],'pc'],
    ['adv','A2','🐢','Бавно, добре, внимателно','slowly, well',['G:adv'],'adv'],
    ['conj','A2','➕','И, но, защото, затова','and, but, because, so',['F:conj','G:think'],''],
    ['inf','A2','🎯','Искам да, за да','want to, enjoy -ing',['G:inf'],'inf'],
    ['cond','B1','🌦️','Ако имах…','if I had, I would',['G:if2'],'cond'],
    ['rel','B1','🔗','Човекът, който…','who, which, where',['G:rel'],'rel'],
    ['pass','B1','🏗️','Построено е, говори се','is made, was built',['G:pass'],'pass']
  ].map(x=>({id:x[0],lv:x[1],ic:x[2],t:x[3],en:x[4],les:x[5],card:x[6]}));
  const TOP=Object.fromEntries(TOPICS.map(t=>[t.id,t]));
  /* lesson or bank → topic */
  const LT={art:'art',prep:'prep',quest:'quest',inf:'inf'};TOPICS.forEach(t=>t.les.forEach(c=>{if(c.startsWith('G:'))LT[c.slice(2)]=t.id}));
  /* the first lesson of a topic (or of its bank) whose card is shown */
  function cardHtml(t){
    if(t.card==='can'){const c=GRC['F:help']&&GRC['F:help'][1];return c?c[1]:''}
    const l=t.card&&(DATA.LES||[]).find(x=>x.id===t.card);
    if(l){const x=lessonHtml(l);return '<div class="lescard">'+x.core+x.rules+x.bg+'</div>'}
    return t.les.filter(c=>c.startsWith('G:')&&G2[c.slice(2)]).map(c=>G2[c.slice(2)][1]).join('');
  }
  function openCard(id){const t=TOP[id];if(!t)return;
    const ov=h('div',{class:'cleanov grov',role:'dialog','aria-modal':'true','aria-label':t.t},h('div',{class:'cc gcc'},h('div',{class:'gcard'},h('h3',null,t.t),h('div',{html:cardHtml(t)})),h('button',{class:'btn rose',type:'button'},'Разбрах')));
    ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.gcc > .btn'))ov.remove()});ov.addEventListener('keydown',e=>{if(e.key==='Escape')ov.remove()});
    document.body.append(ov);try{ov.querySelector('.gcc > .btn').focus({preventScroll:true})}catch(e){}}
  window.__gramCard=openCard;

  /* ---------- which topic a task belongs to ---------- */
  const X30=window.__TR30||[];
  const tokAt=(r,g)=>(r[0].replace(/[.?!]$/,'').split(' ')[g[0]]||'').replace(/,$/,'').toLowerCase();
  const isCan=s=>/\b(can|can't|cannot)\b/i.test(s);
  const TRT2={be:'be',pres:'pres',cont:'cont',was:'was',perf:'perf',can:'can',will:'fut',going:'fut',must:'modal',should:'modal',have:'modal',some:'count',pc:'pc',would:'would',passive:'pass',subj:'quest',reg:'past',irr:'past',fut:'fut'};
  const MT2={art:'art',prep:'prep',pron:'pron',poss:'pron',pres:'pres',past:'past',det:'count',conj:'conj',qw:'quest',comp:'comp',freq:'freq',inf:'inf'};
  const LT2={pron:'pron',be:'be',art:'art',prep:'prep',quest:'quest',pres:'pres',cont:'cont',past:'past',comp:'comp',count:'count',fut:'fut',modal:'modal',perf:'perf',pc:'pc',cond:'cond',inf:'inf',rel:'rel',pass:'pass'};
  const FT={},BTT={};(DATA.LES||[]).forEach(l=>{const d=l.d||{},t=LT2[l.id];if(!t)return;(d.F||[]).forEach(i=>{if(!FT[i])FT[i]=t});(d.BT||[]).forEach(i=>{if(!BTT[i])BTT[i]=t})});
  const FIX2={114:'was',115:'was',117:'pastq',109:'pres',110:'pres',118:'pc',119:'pc',148:'sup',150:'sup',145:'can',146:'can',141:'there',142:'there'};
  function topicOf(k){
    let m;if(typeof k!=='string'||k[0]!=='§')return null;
    if(m=/^§J(\w+)\|(\d+)$/.exec(k)){if(m[1]==='x'){const x=X30[+m[2]];return !x?null:/\b(do|does)\b/i.test(x[0]+' '+x[1])?'pres':isCan(x[0])?'can':'be'}
      if(m[1]==='much')return 'count';if(m[1]==='if2')return 'cond';return LT[m[1]]||null}
    if(m=/^§ZG(\d+)$/.exec(k)){const x=ZD.G[+m[1]];if(!x)return null;const w=x[3].toLowerCase();
      if(x[0]==='modal')return w==='can'?'can':w==='will'?'fut':'modal';if(x[0]==='comp')return x[6]==='sup'?'sup':'comp';return TOP[x[0]]?x[0]:null}
    if(m=/^§ZT(\d+)$/.exec(k)){const x=ZD.T[+m[1]];if(!x)return null;const s=x[4],a=x[3]+' '+x[1];
      if(s==='modal')return isCan(a)?'can':'modal';if(s==='there')return /\b(was|were|wasn't|weren't)\b/i.test(a)?'twas':'there';if(s==='bepast')return 'was';if(s==='past')return 'pastq';if(s==='will'||s==='going')return 'fut';return TOP[s]?s:null}
    if(m=/^§T(\d+)$/.exec(k)){const x=DATA.TR[+m[1]];if(!x)return null;if(x[1]==='past')return x[2]==='p'?'past':'pastq';if(x[1]==='there')return /\b(was|were|wasn't|weren't)\b/i.test(x[4])?'twas':'there';return TRT2[x[1]]||null}
    if(m=/^§SG(\d+)\|(\d+)$/.exec(k)){const r=SXS[+m[1]],g=r&&r[2][+m[2]];if(!g)return null;const w=tokAt(r,g),p=(r[0].split(' ')[g[0]-1]||'').toLowerCase();
      return [/^(was|were)$/.test(w)?'was':'be',/^did/.test(w)?'pastq':'pres','pres','pres','past',/^(was|were|wasn't|weren't)$/.test(p)?'pc':'cont',null,'art'][g[1]]||null}
    if(m=/^§M(\d+)$/.exec(k)){const x=DATA.M[+m[1]];return x&&MT2[x[1]]||null}
    if(m=/^§F(\d+)$/.exec(k))return FIX2[+m[1]]||FT[+m[1]]||null;
    if(m=/^§Be(.+)$/.exec(k))return BTT[m[1]]||null;
    if(m=/^§C(\w+):(\w+)$/.exec(k))return m[1]==='f3'?'past':m[2]==='can'?(m[1]==='ps'?'can':null):m[2]==='be'&&m[1]==='ps'?'be':m[2]==='be'&&m[1]==='pa'?'was':({ps:'pres',pc:'cont',pa:'past',pp:'pc',pf:'perf',fw:'fut',fg:'fut'})[m[1]]||null;
    return null}
  /* the last 12 answers of every topic */
  function note(k,ok){const t=topicOf(k);if(!t)return;if(!S.gt||typeof S.gt!=='object')S.gt={};S.gt[t]=(String(S.gt[t]||'')+(ok?'1':'0')).slice(-12)}
  window.__gramNote=(k,ok)=>{note(k,ok);save()};
  {const _rec=rec;rec=function(w,ok,k){try{note(k,ok)}catch(e){}return _rec.apply(this,arguments)}}

  /* ---------- all one-gap tasks of a topic ---------- */
  const okF=new Set((ZD.ok&&ZD.ok.F)||[]),okT=new Set((ZD.ok&&ZD.ok.TR)||[]);let BANK=null;
  function bank(id){
    if(!BANK){BANK={};const add=(k,sp)=>{const t=topicOf(k);if(t)(BANK[t]=BANK[t]||[]).push(Object.assign(sp,{_k:k}))};
      Object.keys(G2).forEach(a=>G2[a][2].forEach((_,i)=>add('§J'+a+'|'+i,{k:'gl',a,i})));['art','prep','quest','inf'].forEach(a=>{if(!G2[a])(J[a]||[]).forEach((_,i)=>add('§J'+a+'|'+i,{k:'gl',a,i}))});
      ZD.G.forEach((x,i)=>{if(!(x[0]==='pron'&&x[3]==='I'))add('§ZG'+i,{k:'zg',i})});ZD.T.forEach((x,i)=>{if(!(window.__ztBad&&window.__ztBad(x)))add('§ZT'+i,{k:'zt',i})});
      SXS.forEach((r,i)=>r[2].forEach((_,j)=>add('§SG'+i+'|'+j,{k:'gf',i,j})));
      DATA.F.forEach((_,i)=>{if(okF.has(i))add('§F'+i,{k:'fill',i})});DATA.TR.forEach((_,i)=>{if(okT.has(i))add('§T'+i,{k:'trans',i})})}
    return BANK[id]||[]}
  /* n tasks: the wrong ones first, then new ones; half of them from the lesson's own sentences. gap = only tasks with one gap (for the tests) */
  function pickTasks(id,n,gap,used){
    used=used||new Set();const all=bank(id).filter(x=>!used.has(x._k)),B=gap&&all.filter(x=>x.k!=='zt'&&x.k!=='trans').length>=n?all.filter(x=>x.k!=='zt'&&x.k!=='trans'):all;
    const ord=l=>{const m=l.filter(x=>S.miss[x._k]),u=l.filter(x=>!S.miss[x._k]&&!S.sr[x._k]),r=l.filter(x=>!S.miss[x._k]&&S.sr[x._k]);return [...shuffle(m),...shuffle(u),...shuffle(r)]};
    const own=ord(B.filter(x=>x.k==='gl')),oth=ord(B.filter(x=>x.k!=='gl')),out=[],half=Math.ceil(n/2);
    out.push(...own.slice(0,oth.length?Math.max(half,n-oth.length):n));out.push(...oth.slice(0,n-out.length));if(out.length<n)out.push(...own.slice(out.length,n));
    out.forEach(x=>used.add(x._k));return shuffle(out).map(x=>Object.assign({},x,gap?{m:'gap'}:{}))}

  /* ---------- the review ladder of the topics ---------- */
  const hk=id=>'§H'+id,isDn=c=>!!(window.__isDn&&window.__isDn(c));
  const taught=t=>t.les.every(isDn)||(t.card&&t.card!=='can'&&isDn('Z:g-'+t.card));
  function mark(id,ok){const tn=tnum(),k=hk(id),r=S.sr[k];
    if(!ok){S.sr[k]={b:0,due:tn+1,ok:0};if(S.gd)delete S.gd[id];save();return}
    if(!r){S.sr[k]={b:1,due:tn+IV[1],ok:tn};save();return}
    if(r.due<=tn){if((r.b||0)>=IV.length-1){delete S.sr[k];(S.gd=S.gd||{})[id]=1;save();return}r.b=(r.b||0)+1}
    r.ok=tn;r.due=tn+IV[r.b||0];save()}
  /* topics whose lessons are done; those of „Първи стъпки" wait until it is finished, so the first weeks stay light */
  function seed(old){
    if(!(window.__PV&&window.__PV()===2))return;const tn=tnum();let i=0;
    TOPICS.forEach(t=>{const k=hk(t.id);if(S.sr[k]||(S.gd&&S.gd[t.id])||!taught(t))return;
      S.sr[k]=old?{b:1,due:tn+1+(i++%14),ok:0}:{b:0,due:tn+1+Math.floor(i++/2),ok:tn}});}
  window.__gramPassed=()=>{seed(false);save()};
  if(!S.gsv){try{seed(true)}catch(e){}S.gsv=1;save()}
  /* the day's review: at most two topics (three tasks each) and four single grammar tasks, the rest are words and the other mistakes */
  const isGr=k=>/^§(J|Z[TG]|S[OG]|C|T\d|M\d|F\d|Be)/.test(k);
  window.__pickDue=n=>{
    const D=dueKeys(),T=D.filter(k=>k.startsWith('§H')),R=D.filter(k=>!k.startsWith('§H')),g=R.filter(isGr),w=R.filter(k=>!isGr(k));
    const tp=T.slice(0,2),left=n-3*tp.length,g1=g.slice(0,Math.max(Math.min(4,left),left-w.length)),w1=w.slice(0,Math.max(0,left-g1.length));
    let out=[...w1,...g1,...tp],room=n-w1.length-g1.length-3*tp.length;
    for(const k of T.slice(2)){if(room<3)break;out.push(k);room-=3}
    return out};

  /* ---------- task kinds: gl a sentence of a lesson, wr the sentence to write, cj a verb of „Спрегни глагола", top a whole topic ---------- */
  const strip=s=>String(s||'').replace(/\{([^|}]*)\|[^}]*\}/g,'$1').replace(/\*/g,'');
  const item=(a,i)=>(G2[a]?G2[a][2]:J[a]||[])[i];
  const fullOf=x=>x[1]==='—'?x[0].replace('___ ',''):x[0].replace('___',x[1]);
  const gone=(q,score,next)=>q.append(h('p',{class:'empty'},'Тази задача вече не съществува.'),h('button',{class:'btn rose',onclick:()=>{score(true);next()}},'Напред →'));
  function done(q,ok,o,score,next){score(ok);if(o.key)rec(null,ok,o.key);const t=o.key&&topicOf(o.key),T=t&&TOP[t],l=T&&T.card&&(DATA.LES||[]).find(x=>x.id===T.card);
    q.append(feedback(ok,{answer:o.full,full:o.full,tr:o.tr,tip:ok?null:o.tip||(l?strip(l.s):null),given:o.given}),
      h('div',{class:'opts'},spkBtn(o.full.replace(/ – /g,', ')),!ok&&T?h('button',{class:'btn alt sm',type:'button',onclick:()=>openCard(t)},'📘 Обяснение'):null),
      h('button',{class:'btn rose',type:'button',onclick:next},'Напред →'));
    try{say(o.full.replace(/ – /g,', '))}catch(e){}try{q.lastChild.focus()}catch(e){}}
  /* words of a sentence as blocks */
  function blocks(q,en,extra,fin){
    const p=/[.?!]$/.test(en)?en.slice(-1):'',toks=(p?en.slice(0,-1):en).split(' ');let over=false;
    const line=h('div',{class:'build','aria-label':'Вашето изречение'}),end=h('span',{class:'punct'},p),pool=h('div',{class:'pool'}),ph=h('span',{class:'bph'},'Докоснете думите отдолу');
    const all=[...toks,...(extra||[])];let or=shuffle(all.map((_,k)=>k));for(let t=0;t<6&&or.slice(0,toks.length).every((k,j)=>all[k]===toks[j]);t++)or=shuffle(or);
    const upd=()=>{ph.hidden=line.querySelectorAll('.tile').length>0};
    or.forEach(k=>{const t=h('button',{class:'tile',type:'button',lang:'en'},all[k]);t.onclick=()=>{if(over)return;if(t.parentNode===pool)line.insertBefore(t,end);else pool.append(t);upd()};pool.append(t)});
    line.append(ph,end);
    const end2=(ok,given)=>{over=true;[...line.querySelectorAll('.tile'),...pool.querySelectorAll('.tile')].forEach(t=>t.disabled=true);line.classList.add(ok?'ok':'bad');row.remove();fin(ok,given)};
    const chk=h('button',{class:'btn',type:'button',onclick:()=>{const g=[...line.querySelectorAll('.tile')].map(t=>t.textContent).join(' ');if(!g||over)return;const ok=g.toLowerCase()===toks.join(' ').toLowerCase();end2(ok,ok?null:g+p)}},'Провери');
    const idk=h('button',{class:'btn idk',type:'button',onclick:()=>{if(!over)end2(false,null)}},'Не знам');
    const row=h('div',{class:'typerow'},chk,idk);q.append(line,pool,row)}
  function rGL(sp,q,score,next){
    const key='§J'+sp.a+'|'+sp.i;
    if(sp.a==='x'){const x=X30[sp.i];if(!x){gone(q,score,next);return}
      const ws=x[1].replace(/[.?!]$/,'').split(' '),lw=ws.map(w=>w.toLowerCase()),ex=['does','do','is','are'].find(w=>!lw.includes(w));
      q.append(h('div',{class:'sent'},{neg:'Направете изречението отрицателно.',aff:'Направете изречението положително.',q:'Направете въпрос.',ans:'Направете от въпроса твърдение.'}[x[2]]),h('div',{class:'sent'},h('b',{lang:'en'},x[0])),h('div',{class:'tr'},x[3]));
      blocks(q,x[1],ex?[ex]:[],(ok,given)=>done(q,ok,{key,full:x[1],tr:x[3],given},score,next));return}
    const x=item(sp.a,sp.i);if(!x){gone(q,score,next);return}
    const full=fullOf(x),n=full.split(' ').length,can=x[1]!=='—'&&n>2&&n<9&&!/[.?!,] /.test(full);
    if(!sp.m)sp.m=can&&Math.random()<.4?'build':'gap';
    if(sp.m==='build'&&can){q.append(h('div',{class:'sent'},'Подредете изречението: ',h('b',null,'„'+x[3]+'"')));
      blocks(q,full,[],(ok,given)=>done(q,ok,{key,full,tr:x[3],given},score,next));return}
    const [a,b]=x[0].split('___'),gap=h('span',{class:'gap'},' ');
    q.append(h('div',{class:'sent'},a,gap,b),h('div',{class:'tr'},x[3]));if(x[2].includes('—')||x[1]==='—')q.append(h('div',{class:'muted'},'— значи: нищо, без дума'));
    answerUI(q,{options:[x[1],...x[2]],answer:x[1],typed:false,gapEl:gap,onAnswer:ok=>done(q,ok,{key,full,tr:x[3]},score,next)})}
  /* --- write one sentence --- */
  const plain=s=>expand(String(s).toLowerCase().replace(/[’‘`´]/g,"'").replace(/\b(do|does|did|is|are|was|were|has|have|had|ca|wo|could|should|would|must)nt\b/g,"$1n't").replace(/\bim\b/g,"i'm").replace(/'s got\b/g,' has got').replace(/[.,!?]/g,' ').replace(/\s+/g,' ').trim());
  function near(a,b){   // one wrong, missing, extra or swapped letter
    if(Math.abs(a.length-b.length)>1||a.startsWith(b)||b.startsWith(a))return false;let i=0;   // „sister" for „sisters" is a grammar mistake, not a slip
    while(i<a.length&&a[i]===b[i])i++;
    const x=a.slice(i),y=b.slice(i);return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))}
  /* right / almost (one small slip in a word that is not the point of the lesson) / wrong */
  function judge(inp,x){const a=plain(inp),b=plain(fullOf(x));if(a===b)return 2;const A=a.split(' '),B=b.split(' ');if(A.length!==B.length)return 0;
    const d=B.map((w,i)=>i).filter(i=>A[i]!==B[i]),ans=new Set(plain(x[1]).split(' '));
    return d.length===1&&B[d[0]].length>3&&!ans.has(B[d[0]])&&near(A[d[0]],B[d[0]])?1:0}
  window.__gramJudge=(inp,a,i)=>judge(inp,item(a,i));
  function rWR(sp,q,score,next){
    const x=item(sp.a,sp.i);if(!x){gone(q,score,next);return}const key='§J'+sp.a+'|'+sp.i,full=fullOf(x);let over=false;
    const tiles=()=>{box.remove();blocks(q,full,[],(ok,given)=>done(q,ok,{key,full,tr:x[3],given},score,next))};
    q.append(h('div',{class:'sent'},'Напишете на английски:'),h('div',{class:'sent'},h('b',null,'„'+x[3]+'"')));
    const inp=h('input',{type:'text',id:'gwr',lang:'en',autocomplete:'off',autocapitalize:'sentences',autocorrect:'off',spellcheck:'false',enterkeyhint:'done',placeholder:'Вашето изречение…','aria-label':'Вашето изречение на английски'});
    const hint=h('div',{class:'muted gwh',hidden:true});let hn=0;const W=full.split(' ');
    const go=()=>{const v=inp.value.trim();if(!v||over)return;over=true;inp.disabled=true;row.remove();const r=judge(v,x);
      done(q,r>0,{key,full,tr:x[3],given:r===2?null:v},score,next);if(r===1){const H=q.querySelector('.fb .h');if(H)H.textContent='Почти! Приемаме го – вижте само правописа.'}};
    inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go()}});
    const row=h('div',{class:'typerow'},h('button',{class:'btn',type:'button',onclick:go},'Провери'),
      h('button',{class:'btn alt',type:'button',onclick:()=>{hn=Math.min(W.length-1,hn+1);hint.hidden=false;hint.textContent='Започва така: '+W.slice(0,hn).join(' ')+' …'}},'Подсказка'),
      h('button',{class:'btn alt',type:'button',onclick:()=>{if(!over)tiles()}},'🧩 С блокчета'));
    const box=h('div',{class:'gwbox'},inp,hint,row);
    if(S.opt&&S.opt.noType===true){tiles();return}
    q.append(box)}
  /* a short sentence the lesson has just practised */
  window.__wrSpec=(a,seen)=>{const L=(G2[a]&&G2[a][2])||[];const ok=L.map((x,i)=>[x,i]).filter(([x])=>{const f=fullOf(x),n=f.split(' ').length;return x[1]!=='—'&&n>=3&&n<=7&&!/[.?!,;] /.test(f)&&!/\d/.test(f)});
    const s=new Set((seen||[]).map(k=>String(k).split('|')[0])),pr=ok.filter(([,i])=>s.has('§G'+a+i)),p=sample(pr.length?pr:ok,1)[0];return p?{k:'wr',a,i:p[1]}:null};
  function rCJ(sp,q,score,next){
    const A=window.__cjAsk&&window.__cjAsk(sp.t,sp.v);if(!A||A.o.length<1){gone(q,score,next);return}
    q.append(h('div',{class:'sent'},A.q),h('div',{class:'tr'},A.sub));
    answerUI(q,{options:[A.a,...A.o],answer:A.a,typed:false,gapEl:h('span'),onAnswer:ok=>done(q,ok,{key:'§C'+sp.t+':'+sp.v,full:A.a,tip:' '},score,next)})}
  function rTop(sp,card,score,next){
    const t=TOP[sp.id];if(!t){const q=h('div',{class:'q'});card.append(q);gone(q,score,next);return}
    const L=pickTasks(t.id,3);let i=0,ok=0;const hd=h('div',{class:'gtophd'}),box=h('div');card.append(hd,box);
    const step=()=>{if(i>=L.length){const g=ok>=Math.ceil(L.length*2/3);mark(t.id,g);score(g);next();return}
      hd.replaceChildren(h('span',{'aria-hidden':'true'},t.ic),h('b',null,t.t),h('span',{class:'muted'},(i+1)+' от '+L.length));box.replaceChildren();let a=false;
      renderSpec(Object.assign({nt:1},L[i]),box,r=>{if(a)return;a=true;i++;if(r===true)ok++},step)};
    if(!L.length){score(true);next();return}step()}
  try{KINDS.gl='Граматика';KINDS.wr='✍️ Едно изречение от вас';KINDS.cj='Спрегни глагола';SC_KINDS.push('gl','cj');GNAME.gmap='Моята граматика'}catch(e){}
  {const _rs=renderSpec;renderSpec=function(sp,card,score,next){
    if(sp&&sp.k==='top')return rTop(sp,card,score,next);
    if(!sp||!['gl','wr','cj'].includes(sp.k))return _rs(sp,card,score,next);
    const q=h('div',{class:'q'});card.append(q);q.append(h('div',{class:'kind'},(sp.sc!=null?'🔁 Втори шанс · ':'')+KINDS[sp.k]));
    /* a sentence that was wrong before comes with the rule of its lesson */
    try{const l=sp.k==='gl'&&S.miss['§J'+sp.a+'|'+sp.i]&&(DATA.LES||[]).find(x=>x.id===(TOP[topicOf('§J'+sp.a+'|'+sp.i)]||{}).card);if(l)q.append(h('div',{class:'mhint'},h('b',null,'💡 Миналия път:'),h('span',null,strip(l.s))))}catch(e){}
    try{({gl:rGL,wr:rWR,cj:rCJ})[sp.k](sp,q,score,next)}catch(e){console.error(e);q.replaceChildren();gone(q,score,next)}}}
  {const _so=specOf;specOf=function(k){let m;if(typeof k==='string'){
    if(m=/^§J(\w+)\|(\d+)$/.exec(k))return (m[1]==='x'?X30[+m[2]]:item(m[1],+m[2]))?{k:'gl',a:m[1],i:+m[2],_k:k}:null;
    if(m=/^§C(\w+):(\w+)$/.exec(k))return window.__cjTitle&&window.__cjTitle(m[1],m[2])?{k:'cj',t:m[1],v:m[2],_k:k}:null;
    if(m=/^§H(\w+)$/.exec(k))return TOP[m[1]]?{k:'top',id:m[1],_k:k}:null}
    return _so(k)}}
  /* the list of mistakes: a line for the kinds of this file, of drills.js and of syntax.js */
  {const _d=describe;describe=function(sp){try{let x;
    if(sp.k==='gl'){if(sp.a==='x'){x=X30[sp.i];return {a:x[0]+' → '+x[1],b:x[3]}}x=item(sp.a,sp.i);return {a:fullOf(x),b:x[3]}}
    if(sp.k==='cj')return window.__cjTitle(sp.t,sp.v);if(sp.k==='top')return {a:TOP[sp.id].t,b:TOP[sp.id].en};
    if(sp.k==='zt'){x=ZD.T[sp.i];return {a:x[1]+' → '+x[3],b:x[2]}}if(sp.k==='zg'){x=ZD.G[sp.i];return {a:x[2].replace('___',x[3]),b:x[5]}}
    if(sp.k==='za'){x=ZD.A[sp.i];return {a:x[0]+' – '+x[1],b:x[2]==='syn'?'близко значение':'обратно значение'}}
    if(sp.k==='ord'||sp.k==='gf'){x=SXS[sp.i];return {a:x[0],b:x[1]}}}catch(e){}return _d(sp)}}

  /* ---------- the test: two tasks a topic, then only the weak topics ---------- */
  const MAXFIX=6;
  function testRun(area,st,lv,finish){
    const T=TOPICS.filter(t=>t.lv===lv);
    const bar=(l,p)=>h('div',{class:'lesbar'},h('span',null,l),h('div',{class:'prog'},h('i',{style:'width:'+p+'%'})));
    const up=()=>{try{window.scrollTo({top:0})}catch(e){}};
    function intro(){area.replaceChildren(h('div',{class:'done-card'},h('div',{class:'big'},'🏅'),h('h3',null,'Тест по граматика '+lv),
        h('p',null,T.length*2+' кратки задачи – по две на тема, около '+Math.round(T.length*2*11/60)+' минути. Може да спрете и да продължите по-късно.'),
        h('p',{class:'muted'},'Няма двойки: накрая упражнявате само темите, които още ви затрудняват.'),
        h('button',{class:'btn rose huge',type:'button',onclick:()=>{const used=new Set(),A=T.map(t=>[t.id,pickTasks(t.id,2,true,used)]);
          st.tq=[...shuffle(A).map(([id,x])=>[id,x[0]]),...shuffle(A).map(([id,x])=>[id,x[1]])].filter(x=>x[1]);st.tr=[];save();ask()}},'Започни теста')))}
    function ask(){const i=st.tr.length,N=st.tq.length;if(i>=N){result();return}
      const card=h('div');area.replaceChildren(bar('🏅 Тест '+lv+' · '+(i+1)+' / '+N,100*i/N),card);let a=false;
      renderSpec(Object.assign({nt:1},st.tq[i][1]),card,r=>{if(a)return;a=true;st.tr.push(r===true?1:0);save()},()=>{ask();up()})}
    function result(){
      if(!st.weak){const by={};st.tq.forEach(([id],i)=>(by[id]=by[id]||[]).push(st.tr[i]));
        const W=Object.keys(by).filter(id=>by[id].includes(0)).sort((a,b)=>by[a].reduce((x,y)=>x+y,0)-by[b].reduce((x,y)=>x+y,0));
        Object.keys(by).forEach(id=>{if(W.includes(id)||!S.sr[hk(id)]&&!(S.gd&&S.gd[id]))mark(id,!W.includes(id))});
        st.weak=W;st.fi=0;st.pc=Math.round(100*st.tr.filter(Boolean).length/st.tr.length);st.first=st.tr.length;st.firstOk=st.tr.filter(Boolean).length;(S.gtest=S.gtest||{})[lv]={d:today(),p:st.pc};save();try{logSession('gmap',st.firstOk,st.first,0)}catch(e){}}
      const W=st.weak,F=W.slice(0,MAXFIX);
      area.replaceChildren(h('div',{class:'done-card'},h('div',{class:'acc'},h('div',{class:'big'},st.pc+'%'),h('span',{class:'lbl2'},'верни отговори')),
        h('p',null,W.length?'Знаете добре '+(T.length-W.length)+' от '+T.length+' теми. '+(W.length===1?'Остава една тема:':'Остават '+W.length+' теми'+(W.length>MAXFIX?'. Сега минаваме първите '+MAXFIX+', другите идват в преговора:':':')):'Всички '+T.length+' теми са ви ясни. Браво!'),
        W.length?h('ul',{class:'missl gweak'},F.map(id=>h('li',null,h('span',{'aria-hidden':'true'},TOP[id].ic),h('span',null,h('b',null,TOP[id].t),h('small',{lang:'en'},TOP[id].en))))):null,
        h('button',{class:'btn rose huge',type:'button',onclick:()=>{st.fx=1;save();fix();up()}},W.length?'Към слабите теми →':'Напред →')))}
    /* one weak topic after another: the card, five tasks; four right are enough, and a second set is the last one */
    function fix(){const F=st.weak.slice(0,MAXFIX);if((st.fi|0)>=F.length){st.picDone=1;save();finish();return}
      const t=TOP[F[st.fi|0]],hd=()=>bar(t.ic+' Тема '+((st.fi|0)+1)+' от '+F.length,100*(st.fi|0)/F.length);
      if(!st.fq){area.replaceChildren(hd(),h('div',{class:'gcard big'},h('h3',null,t.t),h('div',{html:cardHtml(t)})),h('div',{class:'mnav'},h('button',{class:'btn rose huge',type:'button',onclick:()=>{st.fq=pickTasks(t.id,5);st.fr=[];save();fix();up()}},'Към 5 задачи →')));return}
      const i=st.fr.length;if(i>=st.fq.length){const ok=st.fr.filter(Boolean).length;
        if(ok<st.fq.length-1&&!st.f2){st.f2=1;st.fq=null;save();
          area.replaceChildren(hd(),h('div',{class:'done-card'},h('div',{class:'big'},ok+' / 5'),h('p',null,'Погледнете обяснението още веднъж – следват 5 нови задачи.'),h('button',{class:'btn rose huge',type:'button',onclick:()=>{fix();up()}},'📘 Към обяснението')));return}
        st.fi=(st.fi|0)+1;st.fq=null;st.f2=0;save();fix();up();return}
      const card=h('div');area.replaceChildren(hd(),card);let a=false;
      renderSpec(Object.assign({nt:1},st.fq[i]),card,r=>{if(a)return;a=true;st.fr.push(r===true?1:0);save()},()=>{fix();up()})}
    if(!st.tq)intro();else if(st.fx)fix();else if(st.tr.length>=st.tq.length)result();else ask()}
  window.__gramTest=(area,st,L,finish)=>testRun(area,st,L.lv,finish);

  /* ---------- „Моята граматика" ---------- */
  const goT=k=>{S.tab=k;S.pathView=0;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  function state(t){const s=String((S.gt||{})[t.id]||''),n=s.length,p=n?[...s].filter(x=>x==='1').length/n:0;
    if(n<3)return taught(t)||n?['go','Започната']:['new','Предстои'];
    if(p<.65)return ['weak','Слаба'];if(n>=6&&p>=.85)return ['ok','Знам я'];return ['go','Почти']}
  let CUR=null;
  function gMap(p){
    p.append(h('button',{type:'button',class:'backpill xback',onclick:()=>{if(CUR&&!S.run.gmap){CUR=null;renderPanel();return}CUR=null;goT('prog')}},h('span',{'aria-hidden':'true'},'‹'),CUR&&!S.run.gmap?'Моята граматика':'Аз'));
    const R=S.run.gmap;
    if(R&&R.kind==='test'){p.append(...head('Тест по граматика '+R.lv,'Може да спрете и да продължите по-късно.',null));const a=h('div',{class:'les'});p.append(a);testRun(a,R,R.lv,()=>{delete S.run.gmap;save();goT('gmap')});return}
    if(R&&R.kind==='quiz'){p.append(...head('Моята граматика','Упражнение по граматика',null));const rb=h('div'),a=h('div');p.append(rb,a);rb.replaceChildren(resumeBar('gmap',renderPanel));resumeQuiz(a,'gmap',renderPanel);return}
    if(R)delete S.run.gmap;
    const drill=ids=>{const used=new Set(),n=ids.length===1?8:Math.max(2,Math.floor(12/ids.length));const it=ids.slice(0,6).flatMap(id=>pickTasks(id,n,false,used)).slice(0,12);
      startQuiz(p.querySelector('.gmarea')||p,'gmap',shuffle(it),renderPanel);renderPanel();try{window.scrollTo({top:0})}catch(e){}};
    if(CUR&&TOP[CUR]){const t=TOP[CUR],s=state(t);
      p.append(...head(t.ic+' '+t.t,t.en,null),h('div',{class:'gcard big'},h('div',{html:cardHtml(t)})),h('div',{class:'gmarea'}),h('div',{class:'mnav'},h('button',{class:'btn rose huge',type:'button',onclick:()=>drill([t.id])},'▶ Упражни · 8 задачи')),h('p',{class:'muted'},'Сега: '+s[1].toLowerCase()+'.'));return}
    p.append(...head('Моята граматика','Кои теми знаете и кои още ви затрудняват. Докоснете тема, за да видите обяснението и да я упражните.',null));
    const weak=TOPICS.filter(t=>state(t)[0]==='weak');
    p.append(h('div',{class:'gmarea'},weak.length?h('button',{class:'btn rose huge',type:'button',onclick:()=>drill(weak.map(t=>t.id))},'▶ Упражни слабите теми ('+weak.length+')'):null));
    [['A1','Основата'],['A2','Следващото ниво'],['B1','Още малко']].forEach(([lv,nm])=>{
      const T=TOPICS.filter(t=>t.lv===lv),ok=T.filter(t=>state(t)[0]==='ok').length,open=S.master||T.every(taught),g=(S.gtest||{})[lv];
      p.append(h('section',{class:'sect gmsec'},h('h3',null,lv+' · '+nm+' ',h('small',{class:'muted'},ok+' от '+T.length)),
        lv==='B1'?null:h('button',{class:'btn alt gmtest',type:'button',disabled:!open,onclick:()=>{S.run.gmap={kind:'test',lv,t0:Date.now()};save();renderTabs();renderPanel()}},'🏅 Тест '+lv+(g?' · последно '+g.p+'%':'')+(open?'':' – отваря се, когато минете темите')),
        h('div',{class:'gmlist'},T.map(t=>{const s=state(t);return h('button',{type:'button',class:'gmrow '+s[0],onclick:()=>{CUR=t.id;renderPanel();try{window.scrollTo({top:0})}catch(e){}}},
          h('span',{class:'gmi','aria-hidden':'true'},t.ic),h('span',{class:'gmt'},h('b',null,t.t),h('small',{lang:'en'},t.en)),h('span',{class:'gms'},s[1]))}))))})}
  panelLayer({pre(){if(S.tab!=='gmap'){CUR=null;return}try{ttsStop()}catch(e){}const p=document.getElementById('panel');p.replaceChildren();gMap(p);try{window.dockLater&&window.dockLater()}catch(e){}return true}});
  try{if(!TABS.some(t=>t[0]==='gmap'))TABS.push(['gmap','Моята граматика'])}catch(e){}
  /* its card in Аз */
  progLayer(function(p){
    const st=TOPICS.filter(t=>t.lv!=='B1').map(t=>state(t)[0]),ok=st.filter(x=>x==='ok').length,w=st.filter(x=>x==='weak').length;
    const sec=h('section',{class:'sect gmaz'},h('h3',null,'Моята граматика'),h('button',{type:'button',class:'gmcard',onclick:()=>goT('gmap')},h('span',{class:'gi','aria-hidden':'true'},'📐'),
      h('span',{class:'gt'},h('b',null,ok+' от '+st.length+' теми знам'),h('span',null,w?(w===1?'Една слаба тема':w+' слаби теми')+' – вижте ги и ги упражнете.':'Всички теми от A1 и A2 и двата теста на едно място.'))));
    const put=()=>{const a=p.querySelector('.azmore')||p.querySelector('.azhero')||p.querySelector(':scope > .phead');if(a)a.after(sec);else p.prepend(sec)};put();setTimeout(()=>{if(sec.isConnected)put()},0)});
  try{renderTabs();renderPanel()}catch(e){}
})();
