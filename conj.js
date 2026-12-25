/* ===== „Спрегни глагола" – една игра в Упражнения (не е на пътя) =====
   Един глагол в основна форма + едно лице → шест времена:
   Present Simple · Present Continuous · Past Simple · Past Continuous · Future (will) · Future (going to).
   120-те най-чести глагола от банката с думи (DATA.V): 60 неправилни и 60 правилни.
   Без be и can и без глаголи, които не се използват в -ing времена (know, want, like, need…).
   Напредъкът е в S.cj = {ok:{глагол:брой верни от първия път}, f:филтър}. Нищо друго от програмата не се пипа. */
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

  const SUBJ=[['I','аз','am',"'m",'was'],['You','ти','are',"'re",'were'],['He','той','is',"'s",'was'],['She','тя','is',"'s",'was'],['We','ние','are',"'re",'were'],['They','те','are',"'re",'were']];
  /* шестте времена: [ключ, английско име, българско име, кога се използва, как се прави] */
  const TENSES=[
    ['ps','Present Simple','Сегашно просто','всеки ден, обикновено','глаголът; за he / she → + <b>s</b>'],
    ['pc','Present Continuous','Сегашно продължително','точно сега, в момента','<b>am / is / are</b> + глагол + <b>ing</b>'],
    ['pa','Past Simple','Минало просто','вчера, свърши','глагол + <b>ed</b>; неправилните – наизуст'],
    ['pp','Past Continuous','Минало продължително','вчера в 5 часа – тъкмо се случваше','<b>was / were</b> + глагол + <b>ing</b>'],
    ['fw','Future – will','Бъдеще с will','ще… (решавам сега, обещавам)','<b>will</b> + глагол'],
    ['fg','Future – going to','Бъдеще с going to','каня се, вече съм го планирал','<b>am / is / are going to</b> + глагол']];
  /* всички верни отговори за едно време (първият се показва) */
  function answers(v,sj,k){
    const [,, be,ct,was]=sj,third=be==='is';
    if(k==='ps')return [third?v.s:v.b];
    if(k==='pc')return v.ing.flatMap(g=>[be+' '+g,ct+' '+g]);
    if(k==='pa')return v.past.slice();
    if(k==='pp')return v.ing.map(g=>was+' '+g);
    if(k==='fw')return ['will '+v.b,"'ll "+v.b];
    return [be+' going to '+v.b,ct+' going to '+v.b];
  }
  const clean=s=>String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.!?,]+$/,'').replace(/\s+/g,' ').trim();
  /* лицето вече е написано пред полето; ако човек го напише пак, не е грешка */
  function strip(s,sj){s=clean(s);const p=sj[0].toLowerCase();
    if(s===p)return '';
    if(s.startsWith(p+' '))s=s.slice(p.length+1);else if(s.startsWith(p+"'"))s=s.slice(p.length);
    return s.replace(/^' /,"'").trim()}
  const right=(inp,v,sj,k)=>{const a=strip(inp,sj);return !!a&&answers(v,sj,k).includes(a)};
  window.__conjCheck=(b,si,k,inp)=>{const v=VERBS.find(x=>x.b===b);return right(inp,v,SUBJ[si],k)};
  const full=(v,sj,k)=>{const a=answers(v,sj,k)[0];return sj[0]+' '+a};

  /* ---------------- state ---------------- */
  const st=()=>{if(!S.cj||typeof S.cj!=='object')S.cj={};if(!S.cj.ok||typeof S.cj.ok!=='object')S.cj.ok={};return S.cj};
  const $p=()=>document.getElementById('panel');
  const goT=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const pool=()=>{const f=st().f;return VERBS.filter(v=>f==='irr'?v.irr:f==='reg'?!v.irr:true)};
  const doneN=()=>VERBS.filter(v=>st().ok[v.b]).length;
  let CUR=null,LAST=null,RETRY=[];          // текущата задача; сгрешените се връщат след 3 глагола
  function nextTask(){
    const P=pool();let v=null;
    if(RETRY.length&&RETRY[0].at<=0){const r=RETRY.shift();v=P.find(x=>x.b===r.b)||null}
    RETRY.forEach(r=>r.at--);
    if(!v){const ok=st().ok,fresh=P.filter(x=>!ok[x.b]&&x.b!==LAST);
      const src=fresh.length?fresh:P.filter(x=>x.b!==LAST);
      /* първо по-честите: избира се от първите няколко непознати */
      const top=fresh.length?src.slice(0,8):src;v=top[Math.floor(Math.random()*top.length)]||P[0]}
    LAST=v.b;CUR={v,sj:SUBJ[Math.floor(Math.random()*SUBJ.length)],checked:false};
  }

  /* ---------------- screen ---------------- */
  function draw(p){
    const s=st();if(!CUR||!pool().includes(CUR.v))nextTask();
    const {v,sj}=CUR;
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goT('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'));
    p.append(...head('Спрегни глагола','Един глагол – шест времена. Напишете формата във всяко поле и натиснете „Провери". После продължете към следващия глагол.'));
    const root=h('div',{class:'cj'});
    root.append(h('details',{class:'cjhelp'},h('summary',null,'❓ Как се играе и как се правят времената'),
      h('ol',null,
        h('li',null,'Горе виждате глагола и ',h('b',null,'лицето'),' (например ',h('span',{lang:'en'},'He'),' – той).'),
        h('li',null,'Лицето вече е написано. Вие пишете само ',h('b',null,'глагола'),' – в шестте времена.'),
        h('li',null,'Натиснете ',h('b',null,'„Провери"'),'. Зелено = вярно. Червено = грешно и виждате верния отговор.'),
        h('li',null,'Сгрешеният глагол ще се върне след малко, за да го опитате пак.')),
      h('table',{class:'cjtab'},h('tbody',null,TENSES.map(t=>h('tr',null,h('th',null,h('span',{lang:'en'},t[1]),h('small',null,t[2])),h('td',null,h('span',{html:t[4]}),h('small',null,'„'+t[3]+'"'),
        h('em',{lang:'en'},full(VERBS.find(x=>x.b==='walk')||v,SUBJ[2],t[0]))))))),
      h('p',{class:'cjnote'},'Кратките форми също са верни: ',h('span',{lang:'en'},"I'm, he's, we're, I'll"),'.')));
    root.append(h('div',{class:'cjbar'},
      h('div',{class:'cjchips',role:'group','aria-label':'Кои глаголи'},[['all','Всички'],['reg','Правилни'],['irr','Неправилни']].map(([k,t])=>
        h('button',{type:'button',class:'chip','aria-pressed':(s.f||'all')===k?'true':'false',onclick:()=>{s.f=k;CUR=null;RETRY=[];save();renderPanel()}},t))),
      h('span',{class:'cjprog'},'✓ ',h('b',null,doneN()),' от '+VERBS.length+' глагола')));
    const inputs=[];
    const card=h('div',{class:'cjcard'},
      h('div',{class:'cjverb'},h('span',{class:'cjkind'},v.irr?'неправилен глагол':'правилен глагол'),
        h('strong',{lang:'en'},'to '+v.b),h('span',{class:'cjbg'},v.bg)),
      h('div',{class:'cjsubj'},'Лице: ',h('b',{lang:'en'},sj[0]),' ('+sj[1]+')'));
    const rows=TENSES.map((t,i)=>{
      const inp=h('input',{type:'text',id:'cj-'+t[0],lang:'en',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false',enterkeyhint:i<5?'next':'done','aria-describedby':'cjh-'+t[0]});
      inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();if(CUR.checked){next();return}if(i<5)inputs[i+1].focus();else check()});
      inputs.push(inp);
      const fb=h('div',{class:'cjfb','aria-live':'polite'});
      return {t,inp,fb,el:h('div',{class:'cjrow'},
        h('label',{for:'cj-'+t[0]},h('span',{class:'cjn'},i+1),h('span',{class:'cjl'},h('b',{lang:'en'},t[1]),h('small',null,t[2]))),
        h('div',{class:'cjwhen',id:'cjh-'+t[0]},'„'+t[3]+'"'),
        h('div',{class:'cjin'},h('span',{class:'cjs',lang:'en','aria-hidden':'true'},sj[0]),inp),fb)}});
    rows.forEach(r=>card.append(r.el));
    const res=h('div',{class:'cjres','aria-live':'polite'});
    const btn=h('button',{type:'button',class:'btn rose huge cjgo',onclick:()=>CUR.checked?next():check()},'Провери');
    const skip=h('button',{type:'button',class:'btn alt cjskip',onclick:()=>{if(!CUR.checked)check(true)}},'Не знам – покажи');
    card.append(res,h('div',{class:'cjact'},btn,skip));
    root.append(card);p.append(root);

    function check(show){
      if(CUR.checked)return;
      if(!show&&inputs.every(x=>!x.value.trim())){res.className='cjres warn';res.textContent='Напишете поне един отговор или натиснете „Не знам – покажи".';inputs[0].focus();return}
      CUR.checked=true;let ok=0;
      rows.forEach(r=>{const good=!show&&right(r.inp.value,v,sj,r.t[0]);if(good)ok++;
        r.inp.readOnly=true;r.el.classList.add(good?'ok':'bad');
        r.fb.replaceChildren(h('span',{class:'cjmark','aria-hidden':'true'},good?'✓':'✗'),h('span',{lang:'en'},full(v,sj,r.t[0])),
          (typeof TTS!=='undefined'&&TTS.ok)?h('button',{type:'button',class:'cjsay','aria-label':'Чуй',onclick:e=>{try{say(full(v,sj,r.t[0]),{btn:e.currentTarget})}catch(_){}}},'🔊'):null)});
      const all=ok===6;
      if(all){s.ok[v.b]=(s.ok[v.b]||0)+1;S.xp=(S.xp||0)+10;try{sfx('ding')}catch(e){}}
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
    function next(){try{ttsStop()}catch(e){}nextTask();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}
      const f=document.getElementById('cj-ps');if(f&&window.matchMedia&&matchMedia('(min-width:701px)').matches)try{f.focus()}catch(e){}}
  }

  /* ---------------- wiring into the app: only the Упражнения page ---------------- */
  try{GNAME.conj='Спрегни глагола';TABINFO.conj='Един глагол – шест времена: сегашно, минало и бъдеще. Пишете формите сами.'}catch(e){}
  panelLayer({
    pre(){
      if(S.tab==='conj'){try{ttsStop()}catch(e){}const p=$p();p.replaceChildren();
        try{draw(p)}catch(e){console.error(e);CUR=null;p.replaceChildren();try{draw(p)}catch(_){}}
        try{window.dockLater&&window.dockLater()}catch(e){}return true}
    },
    post(){
      if(S.tab==='games'){try{const hub=$p().querySelector('.ghub');if(hub&&!hub.querySelector('.cjcardlink')){
        const n=doneN();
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
