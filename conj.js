/* ===== „Спрегни глагола" – една игра в Упражнения (не е на пътя) =====
   Човек сам избира едно време (Present Simple · Present Continuous · Past Simple · Past Continuous · Future will · Future going to)
   и вид изречение (положително · отрицателно · въпрос). После спряга един глагол за всички лица и числа.
   120-те най-чести глагола от банката с думи (DATA.V): 60 неправилни и 60 правилни.
   Без be и can и без глаголи, които не се използват в -ing времена (know, want, like, need…).
   Напредъкът е в S.cj = {t:време, m:вид, ok:{'време+вид:глагол':брой пъти 6 от 6}, f:филтър}. Нищо друго от програмата не се пипа. */
(function(){
  if(typeof S==='undefined'||typeof panelLayer!=='function')return;
  /* неправилни: основна:минало (с / – и двете са верни) */
  const IRR='have:had do:did make:made go:went come:came get:got give:gave take:took bring:brought send:sent put:put keep:kept hold:held see:saw say:said tell:told speak:spoke read:read write:wrote think:thought feel:felt find:found lose:lost win:won sing:sang swim:swam sit:sat stand:stood fall:fell begin:began meet:met become:became let:let build:built break:broke cut:cut draw:drew grow:grew throw:threw catch:caught hit:hit sleep:slept wake:woke eat:ate drink:drank wear:wore drive:drove ride:rode run:ran fly:flew leave:left teach:taught forget:forgot pay:paid buy:bought sell:sold spend:spent choose:chose hurt:hurt lend:lent';
  const REG='live stay wash cook walk turn travel visit arrive return miss learn study remember explain pass save order look watch listen talk ask call try use play dance jump climb open close start finish stop continue wait help show move change agree decide plan prepare fix paint pull push check invite enjoy laugh smile cry worry follow join repeat share';
  /* крайната съгласна се удвоява пред -ing / -ed */
  const DBL=new Set('get put sit swim run win begin cut hit let forget stop plan travel'.split(' '));
  const sForm=b=>b==='have'?'has':/(s|sh|ch|x|z|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
  const ingForm=b=>DBL.has(b)?b+b.slice(-1)+'ing':/[^e]e$/.test(b)?b.slice(0,-1)+'ing':b+'ing';
  const edForm=b=>DBL.has(b)?b+b.slice(-1)+'ed':/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed';
  const BG={};try{DATA.V.forEach(v=>{if(v[2]==='v'&&!BG[v[0]])BG[v[0]]=v[1]})}catch(e){}
  const VERBS=[
    ...IRR.split(' ').map(x=>{const [b,p]=x.split(':');return {b,past:[p],irr:true}}),
    ...REG.split(' ').map(b=>({b,past:b==='travel'?['travelled','traveled']:b==='learn'?['learned','learnt']:[edForm(b)],irr:false}))
  ].filter(v=>BG[v.b]).map(v=>Object.assign(v,{bg:BG[v.b],s:sForm(v.b),ing:v.b==='travel'?['travelling','traveling']:[ingForm(v.b)]}));
  window.__conjVerbs=VERBS;

  /* лица: [английски, български, am/is/are, кратко, was/were, do/does] */
  const P=(en,bg,be,ct,was)=>({en,bg,be,ct,was,doo:be==='is'?'does':'do',third:be==='is'});
  const THIRD=[P('He','той','is',"'s",'was'),P('She','тя','is',"'s",'was')];
  const persons=()=>[P('I','аз','am',"'m",'was'),P('You','ти','are',"'re",'were'),THIRD[Math.floor(Math.random()*2)],P('We','ние','are',"'re",'were'),P('You','вие','are',"'re",'were'),P('They','те','are',"'re",'were')];
  /* шестте времена: [ключ, английско име, българско име, кога се използва] */
  const TENSES=[
    ['ps','Present Simple','Сегашно просто','всеки ден, обикновено'],
    ['pc','Present Continuous','Сегашно продължително','точно сега, в момента'],
    ['pa','Past Simple','Минало просто','вчера, свърши'],
    ['pp','Past Continuous','Минало продължително','вчера в 5 часа – тъкмо се случваше'],
    ['fw','Future – will','Бъдеще с will','ще… (решавам сега, обещавам)'],
    ['fg','Future – going to','Бъдеще с going to','каня се, вече съм го планирал']];
  const MODES=[['pos','➕','Положително','Казвам, че е така'],['neg','➖','Отрицателно','Казвам, че НЕ е така'],['q','❓','Въпрос','Питам']];
  /* редът на думите – блокчета: s = лице, a = помощна дума, n = not, v = глагол */
  const ORDER={
    ps:{pos:[['s','лице'],['v','глагол (he / she: + s)']],neg:[['s','лице'],['n',"don't / doesn't"],['v','глагол']],q:[['a','Do / Does'],['s','лице'],['v','глагол'],['e','?']]},
    pc:{pos:[['s','лице'],['a','am / is / are'],['v','глагол + ing']],neg:[['s','лице'],['a','am / is / are'],['n','not'],['v','глагол + ing']],q:[['a','Am / Is / Are'],['s','лице'],['v','глагол + ing'],['e','?']]},
    pa:{pos:[['s','лице'],['v','глагол + ed (неправилните – наизуст)']],neg:[['s','лице'],['n',"didn't"],['v','глагол – основна форма']],q:[['a','Did'],['s','лице'],['v','глагол – основна форма'],['e','?']]},
    pp:{pos:[['s','лице'],['a','was / were'],['v','глагол + ing']],neg:[['s','лице'],['a','was / were'],['n','not'],['v','глагол + ing']],q:[['a','Was / Were'],['s','лице'],['v','глагол + ing'],['e','?']]},
    fw:{pos:[['s','лице'],['a','will'],['v','глагол']],neg:[['s','лице'],['n',"won't (will not)"],['v','глагол']],q:[['a','Will'],['s','лице'],['v','глагол'],['e','?']]},
    fg:{pos:[['s','лице'],['a','am / is / are'],['a','going to'],['v','глагол']],neg:[['s','лице'],['a','am / is / are'],['n','not'],['a','going to'],['v','глагол']],q:[['a','Am / Is / Are'],['s','лице'],['a','going to'],['v','глагол'],['e','?']]}};
  const beNeg=p=>p.be==='am'?["'m not",'am not']:p.be==='is'?["isn't",'is not',"'s not"]:["aren't",'are not',"'re not"];
  /* всички верни отговори (първият се показва). При въпрос се пише цялото изречение, иначе – това след лицето */
  function answers(v,p,t,m){
    const sub=p.en.toLowerCase(),tail=t==='fg'?['going to '+v.b]:v.ing;
    if(m==='q'){
      if(t==='ps')return [p.doo+' '+sub+' '+v.b];
      if(t==='pa')return ['did '+sub+' '+v.b];
      if(t==='fw')return ['will '+sub+' '+v.b];
      const aux=t==='pp'?p.was:p.be;return tail.map(g=>aux+' '+sub+' '+g)}
    if(m==='neg'){
      if(t==='ps')return [p.doo+"n't "+v.b,p.doo+' not '+v.b];
      if(t==='pa')return ["didn't "+v.b,'did not '+v.b];
      if(t==='fw')return ["won't "+v.b,'will not '+v.b,"'ll not "+v.b];
      const ns=t==='pp'?[p.was+"n't",p.was+' not']:beNeg(p);return ns.flatMap(n=>tail.map(g=>n+' '+g))}
    if(t==='ps')return [p.third?v.s:v.b];
    if(t==='pa')return v.past.slice();
    if(t==='fw')return ['will '+v.b,"'ll "+v.b];
    if(t==='pp')return tail.map(g=>p.was+' '+g);
    return tail.flatMap(g=>[p.be+' '+g,p.ct+' '+g]);
  }
  const clean=s=>String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?,\s]+$/,'').replace(/\s+/g,' ').replace(/ '/g,"'").trim();
  /* лицето вече е написано пред полето; ако човек го напише пак, не е грешка */
  function strip(s,p){s=clean(s);const b=p.en.toLowerCase();
    if(s===b)return '';
    if(s.startsWith(b+' '))s=s.slice(b.length+1);else if(s.startsWith(b+"'"))s=s.slice(b.length);
    return s.trim()}
  const right=(inp,v,p,t,m)=>{const a=m==='q'?clean(inp):strip(inp,p);return !!a&&answers(v,p,t,m).map(clean).includes(a)};
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  function full(v,p,t,m){const a=answers(v,p,t,m)[0];
    if(m==='q')return cap(a.replace(/ i /,' I ').replace(/ i$/,' I'))+'?';
    return (p.en+(a.charAt(0)==="'"?'':' ')+a)+'.'}
  window.__conjCheck=(b,pi,t,m,inp)=>{const v=VERBS.find(x=>x.b===b);const ps=persons();return right(inp,v,ps[pi],t,m)};
  window.__conjFull=(b,pi,t,m)=>{const v=VERBS.find(x=>x.b===b);return full(v,persons()[pi],t,m)};

  /* ---------------- state ---------------- */
  const st=()=>{if(!S.cj||typeof S.cj!=='object')S.cj={};if(!S.cj.ok||typeof S.cj.ok!=='object')S.cj.ok={};
    if(!TENSES.some(t=>t[0]===S.cj.t))S.cj.t='ps';if(!MODES.some(m=>m[0]===S.cj.m))S.cj.m='pos';return S.cj};
  const $p=()=>document.getElementById('panel');
  const goT=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const pool=()=>{const f=st().f;return VERBS.filter(v=>f==='irr'?v.irr:f==='reg'?!v.irr:true)};
  const key=b=>{const s=st();return s.t+s.m+':'+b};
  const doneN=()=>VERBS.filter(v=>st().ok[key(v.b)]).length;
  const everN=()=>{const set=new Set(Object.keys(st().ok).map(k=>k.split(':')[1]));return VERBS.filter(v=>set.has(v.b)).length};
  let CUR=null,LAST=null,RETRY=[];          // текущата задача; сгрешените се връщат след 3 глагола
  function nextTask(){
    const PL=pool();let v=null;
    if(RETRY.length&&RETRY[0].at<=0){const r=RETRY.shift();v=PL.find(x=>x.b===r.b)||null}
    RETRY.forEach(r=>r.at--);
    if(!v){const ok=st().ok,fresh=PL.filter(x=>!ok[key(x.b)]&&x.b!==LAST);
      const src=fresh.length?fresh:PL.filter(x=>x.b!==LAST);
      /* първо по-честите: избира се от първите няколко непознати */
      const top=fresh.length?src.slice(0,8):src;v=top[Math.floor(Math.random()*top.length)]||PL[0]}
    LAST=v.b;CUR={v,ps:persons(),checked:false};
  }

  /* ---------------- screen ---------------- */
  function draw(p){
    const s=st();if(!CUR||!pool().includes(CUR.v))nextTask();
    CUR.checked=false;
    const {v,ps}=CUR,T=TENSES.find(t=>t[0]===s.t),M=MODES.find(m=>m[0]===s.m),isQ=s.m==='q';
    const pick=(k,val)=>{s[k]=val;RETRY=[];save();renderPanel()};
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goT('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'));
    p.append(...head('Спрегни глагола','Изберете време и вид изречение. После напишете глагола за всички лица и натиснете „Провери".'));
    const root=h('div',{class:'cj'});
    root.append(h('details',{class:'cjhelp'},h('summary',null,'❓ Как се играе'),
      h('ol',null,
        h('li',null,h('b',null,'1. Време:'),' изберете едно от шестте времена.'),
        h('li',null,h('b',null,'2. Вид изречение:'),' положително (той ходи), отрицателно (той не ходи) или въпрос (ходи ли той?).'),
        h('li',null,'Виждате един глагол и шест лица: аз, ти, той / тя, ние, вие, те.'),
        h('li',null,'При положително и отрицателно лицето вече е написано – вие пишете само останалото. При въпрос пишете ',h('b',null,'цялото изречение'),', защото редът на думите се сменя.'),
        h('li',null,'Цветните блокчета „Ред на думите" показват кое след кое идва.'),
        h('li',null,'Натиснете ',h('b',null,'„Провери"'),'. Зелено = вярно. Червено = грешно и виждате верния отговор.'),
        h('li',null,'Сгрешеният глагол ще се върне след малко.')),
      h('p',{class:'cjnote'},'Кратките и дългите форми са еднакво верни: ',h('span',{lang:'en'},"I'm = I am, don't = do not, isn't = is not, won't = will not"),'.')));
    root.append(h('section',{class:'cjpick'},h('h3',null,'1. Време'),
      h('div',{class:'cjtenses',role:'group','aria-label':'Време'},TENSES.map(t=>h('button',{type:'button',class:'cjt','aria-pressed':s.t===t[0]?'true':'false',onclick:()=>pick('t',t[0])},h('b',{lang:'en'},t[1]),h('small',null,t[2]))))));
    root.append(h('section',{class:'cjpick'},h('h3',null,'2. Вид изречение'),
      h('div',{class:'cjmodes',role:'group','aria-label':'Вид изречение'},MODES.map(m=>h('button',{type:'button',class:'cjt','aria-pressed':s.m===m[0]?'true':'false',onclick:()=>pick('m',m[0])},h('b',null,m[1]+' '+m[2]),h('small',null,m[3]))))));
    const ex=VERBS.find(x=>x.b==='walk')||v;
    root.append(h('div',{class:'cjorder'},h('div',{class:'cjoh'},'Ред на думите · ',h('span',{lang:'en'},T[1]),' · '+M[2].toLowerCase(),h('small',null,'„'+T[3]+'"')),
      h('div',{class:'cjblocks'},ORDER[s.t][s.m].flatMap(([k,t],i)=>[i&&k!=='e'?h('span',{class:'cjplus','aria-hidden':'true'},'+'):null,h('span',{class:'cjb cjb-'+k},t)])),
      h('div',{class:'cjex'},'Пример: ',h('b',{lang:'en'},full(ex,THIRD[0],s.t,s.m)),' ',h('b',{lang:'en'},full(ex,P('They','те','are',"'re",'were'),s.t,s.m)))));
    const inputs=[];
    const card=h('div',{class:'cjcard'},
      h('div',{class:'cjverb'},h('span',{class:'cjkind'},v.irr?'неправилен глагол':'правилен глагол'),
        h('strong',{lang:'en'},'to '+v.b),h('span',{class:'cjbg'},v.bg)),
      h('div',{class:'cjsubj'},h('b',{lang:'en'},T[1]),' · '+M[1]+' '+M[2]));
    const rows=ps.map((pr,i)=>{
      const inp=h('input',{type:'text',id:'cj-'+i,lang:'en',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false',enterkeyhint:i<5?'next':'done','aria-label':pr.en+' ('+pr.bg+')'});
      inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();if(CUR.checked){next();return}if(i<5)inputs[i+1].focus();else check()});
      inputs.push(inp);
      const fb=h('div',{class:'cjfb','aria-live':'polite'});
      const el=h('div',{class:'cjrow'+(isQ?' cjq':'')},
        i===0?h('div',{class:'cjgrp'},'Единствено число'):i===3?h('div',{class:'cjgrp'},'Множествено число'):null,
        isQ?h('div',{class:'cjwho'},h('b',{lang:'en'},pr.en),' ('+pr.bg+')'):null,
        h('div',{class:'cjin'},isQ?null:h('span',{class:'cjs','aria-hidden':'true'},h('b',{lang:'en'},pr.en),h('small',null,pr.bg)),inp),fb);
      return {pr,inp,fb,el}});
    rows.forEach(r=>card.append(r.el));
    const res=h('div',{class:'cjres','aria-live':'polite'});
    const btn=h('button',{type:'button',class:'btn rose huge cjgo',onclick:()=>CUR.checked?next():check()},'Провери');
    const skip=h('button',{type:'button',class:'btn alt cjskip',onclick:()=>{if(!CUR.checked)check(true)}},'Не знам – покажи');
    card.append(res,h('div',{class:'cjact'},btn,skip));
    root.append(card);
    root.append(h('div',{class:'cjbar'},
      h('div',{class:'cjchips',role:'group','aria-label':'Кои глаголи'},[['all','Всички глаголи'],['reg','Правилни'],['irr','Неправилни']].map(([k,t])=>
        h('button',{type:'button',class:'chip','aria-pressed':(s.f||'all')===k?'true':'false',onclick:()=>{s.f=k;CUR=null;RETRY=[];save();renderPanel()}},t))),
      h('span',{class:'cjprog'},'✓ ',h('b',null,doneN()),' от '+VERBS.length+' глагола в това време и вид')));
    p.append(root);

    function check(show){
      if(CUR.checked)return;
      if(!show&&inputs.every(x=>!x.value.trim())){res.className='cjres warn';res.textContent='Напишете поне един отговор или натиснете „Не знам – покажи".';inputs[0].focus();return}
      CUR.checked=true;let ok=0;
      rows.forEach(r=>{const good=!show&&right(r.inp.value,v,r.pr,s.t,s.m);if(good)ok++;
        const sent=full(v,r.pr,s.t,s.m);
        r.inp.readOnly=true;r.el.classList.add(good?'ok':'bad');
        r.fb.replaceChildren(h('span',{class:'cjmark','aria-hidden':'true'},good?'✓':'✗'),h('span',{lang:'en'},sent),
          (typeof TTS!=='undefined'&&TTS.ok)?h('button',{type:'button',class:'cjsay','aria-label':'Чуй',onclick:e=>{try{say(sent,{btn:e.currentTarget})}catch(_){}}},'🔊'):null)});
      const all=ok===6;
      if(all){s.ok[key(v.b)]=(s.ok[key(v.b)]||0)+1;S.xp=(S.xp||0)+10;try{sfx('ding')}catch(e){}}
      else{RETRY.push({b:v.b,at:3});try{buzz([30,40,30])}catch(e){}}
      save();try{renderStats()}catch(e){}
      res.className='cjres '+(all?'ok':'bad');
      res.textContent=show?'Ето ги шестте форми. Прочетете ги – глаголът ще се върне след малко.':all?'Браво! 6 от 6. +10 точки':ok+' от 6 верни. Верните форми са под червените полета. Глаголът ще се върне след малко.';
      btn.textContent='Напред →';skip.hidden=true;
      const pr=root.querySelector('.cjprog b');if(pr)pr.textContent=doneN();
      try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch(e){}
      try{card.insertBefore(res,rows[0].el);card.querySelector('.cjsubj').scrollIntoView({block:'start',behavior:'auto'})}catch(e){}
      try{window.dockLater&&window.dockLater()}catch(e){}
    }
    function next(){try{ttsStop()}catch(e){}nextTask();renderPanel();
      try{document.querySelector('.cjcard').scrollIntoView({block:'start',behavior:'auto'})}catch(e){}
      const f=document.getElementById('cj-0');if(f&&window.matchMedia&&matchMedia('(min-width:701px)').matches)try{f.focus({preventScroll:true})}catch(e){}}
  }

  /* ---------------- wiring into the app: only the Упражнения page ---------------- */
  try{GNAME.conj='Спрегни глагола';TABINFO.conj='Изберете време. Спрегнете глагола за всички лица – положително, отрицателно и въпрос.'}catch(e){}
  panelLayer({
    pre(){
      if(S.tab==='conj'){try{ttsStop()}catch(e){}const p=$p();p.replaceChildren();
        try{draw(p)}catch(e){console.error(e);CUR=null;p.replaceChildren();try{draw(p)}catch(_){}}
        try{window.dockLater&&window.dockLater()}catch(e){}return true}
    },
    post(){
      if(S.tab==='games'){try{const hub=$p().querySelector('.ghub');if(hub&&!hub.querySelector('.cjcardlink')){
        const n=everN();
        const c=h('button',{type:'button',class:'gmcard cjcardlink',onclick:()=>goT('conj')},h('span',{class:'gi','aria-hidden':'true'},'✍️'),
          h('span',{class:'gt'},h('b',null,'Спрегни глагола'),h('span',null,TABINFO.conj||''),n?h('span',{class:'tn ok'},'✓ '+n+' от '+VERBS.length+' глагола'):null));
        c.style.setProperty('--gc','var(--tab-green-soft)');hub.append(c)}}catch(e){}}
    }
  });
  /* бутонът „Упражнения" долу остава светнал */
  const _rt=renderTabs;
  renderTabs=function(){_rt.apply(this,arguments);try{if(S.tab==='conj'){const n=document.querySelector('.bnav');if(n)n.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.getAttribute('aria-label')==='Упражнения'?'page':'false'))}}catch(e){}};
  try{if(S.tab==='conj'||S.tab==='games'){renderTabs();renderPanel()}}catch(e){}
})();
