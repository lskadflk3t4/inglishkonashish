/* ===== „Спрегни глагола" – игра в Упражнения и спирка на „Пътят напред" (window.__cjRoad: един глагол в едно време) =====
   Човек сам избира едно време (Present Simple · Present Continuous · Past Simple · Past Continuous · Present Perfect · Future will · Future going to).
   Всеки глагол минава сам през три стъпки – положително, отрицателно, въпрос – за всички лица и числа (I, you, he / she / it, we, you, they).
   120-те най-чести глагола от банката с думи (DATA.V): 60 неправилни и 60 правилни.
   Плюс be (без времената с -ing) и can (само can и could), които имат свои форми.
   Без глаголи, които не се използват в -ing времена (know, want, like, need…).
   Сбърканият глагол влиза в преговора с ключ §C<време>:<глагол> (§Cf3:<глагол> за трите форми); там идва като кратък въпрос с избор.
   Напредъкът е в S.cj = {t:време, ok:{'време:глагол':брой пъти без грешка в трите стъпки, 'f3:глагол':…}, f:филтър, d:упражнение}.
   Второ упражнение (d='f3'): трите форми на 60-те неправилни глагола (go – went – gone). Нищо друго от програмата не се пипа. */
(function(){
  if(typeof S==='undefined'||typeof panelLayer!=='function')return;
  /* неправилни: основна:минало:3-та форма (с / – и двете са верни) */
  const IRR='have:had:had do:did:done make:made:made go:went:gone come:came:come get:got:got/gotten give:gave:given take:took:taken bring:brought:brought send:sent:sent put:put:put keep:kept:kept hold:held:held see:saw:seen say:said:said tell:told:told speak:spoke:spoken read:read:read write:wrote:written think:thought:thought feel:felt:felt find:found:found lose:lost:lost win:won:won sing:sang:sung swim:swam:swum sit:sat:sat stand:stood:stood fall:fell:fallen begin:began:begun meet:met:met become:became:become let:let:let build:built:built break:broke:broken cut:cut:cut draw:drew:drawn grow:grew:grown throw:threw:thrown catch:caught:caught hit:hit:hit sleep:slept:slept wake:woke:woken eat:ate:eaten drink:drank:drunk wear:wore:worn drive:drove:driven ride:rode:ridden run:ran:run fly:flew:flown leave:left:left teach:taught:taught forget:forgot:forgotten pay:paid:paid buy:bought:bought sell:sold:sold spend:spent:spent choose:chose:chosen hurt:hurt:hurt lend:lent:lent';
  const REG='live stay wash cook walk turn travel visit arrive return miss learn study remember explain pass save order look watch listen talk ask call try use play dance jump climb open close start finish stop continue wait help show move change agree decide plan prepare fix paint pull push check invite enjoy laugh smile cry worry follow join repeat share';
  /* крайната съгласна се удвоява пред -ing / -ed */
  const DBL=new Set('get put sit swim run win begin cut hit let forget stop plan travel'.split(' '));
  const sForm=b=>b==='have'?'has':/(s|sh|ch|x|z|o)$/.test(b)?b+'es':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ies':b+'s';
  const ingForm=b=>DBL.has(b)?b+b.slice(-1)+'ing':/[^e]e$/.test(b)?b.slice(0,-1)+'ing':b+'ing';
  const edForm=b=>DBL.has(b)?b+b.slice(-1)+'ed':/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed';
  const BG={};try{DATA.V.forEach(v=>{if(v[2]==='v'&&!BG[v[0]])BG[v[0]]=v[1]})}catch(e){}
  const VERBS=[
    ...IRR.split(' ').map(x=>{const [b,p,pp]=x.split(':');return {b,past:p.split('/'),pp:pp.split('/'),irr:true}}),
    ...REG.split(' ').map(b=>({b,past:b==='travel'?['travelled','traveled']:b==='learn'?['learned','learnt']:[edForm(b)],irr:false}))
  ].filter(v=>BG[v.b]).map(v=>Object.assign(v,{bg:BG[v.b],s:sForm(v.b),ing:v.b==='travel'?['travelling','traveling']:[ingForm(v.b)]}));
  /* only = времената, в които глаголът се спряга тук */
  VERBS.unshift({b:'be',past:['was / were','was','were','was/were','was were','was, were'],pp:['been'],irr:true,s:'is',ing:['being'],bg:'съм',only:['ps','pa','pf','fw','fg'],kind:'особен глагол'},
    {b:'can',past:['could'],irr:true,s:'can',ing:[],bg:'мога',only:['ps','pa'],kind:'особен глагол'});
  const inT=(v,t)=>!v.only||v.only.includes(t);
  window.__conjVerbs=VERBS;

  /* лица: [английски, български, am/is/are, кратко, was/were, do/does] */
  const P=(en,bg,be,ct,was)=>({en,bg,be,ct,was,doo:be==='is'?'does':'do',third:be==='is'});
  const HE=P('He','той','is',"'s",'was'),THEY=P('They','те','are',"'re",'were');
  /* всички лица и числа: he / she / it са един ред (формата е една и съща) */
  const HSI=Object.assign(P('He / She / It','той / тя / то','is',"'s",'was'),{subs:['he','she','it']});
  const persons=()=>[P('I','аз','am',"'m",'was'),P('You','ти','are',"'re",'were'),HSI,P('We','ние','are',"'re",'were'),P('You','вие','are',"'re",'were'),THEY];
  /* седемте времена: [ключ, английско име, българско име, кога се използва] */
  const TENSES=[
    ['ps','Present Simple','Сегашно просто','всеки ден, обикновено'],
    ['pc','Present Continuous','Сегашно продължително','точно сега, в момента'],
    ['pa','Past Simple','Минало просто','вчера, свърши'],
    ['pp','Past Continuous','Минало продължително','вчера в 5 часа – тъкмо се случваше'],
    ['pf','Present Perfect','Сегашно перфектно','вече съм го направил – важен е резултатът сега'],
    ['fw','Future – will','Бъдеще с will','ще… (решавам сега, обещавам)'],
    ['fg','Future – going to','Бъдеще с going to','каня се, вече съм го планирал']];
  const MODES=[['pos','➕','Положително','Казвам, че е така'],['neg','➖','Отрицателно','Казвам, че НЕ е така'],['q','❓','Въпрос','Питам']];
  /* редът на думите – блокчета: s = лице, a = помощна дума, n = not, v = глагол */
  const ORDER={
    ps:{pos:[['s','лице'],['v','глагол (he / she: + s)']],neg:[['s','лице'],['n',"don't / doesn't"],['v','глагол']],q:[['a','Do / Does'],['s','лице'],['v','глагол'],['e','?']]},
    pc:{pos:[['s','лице'],['a','am / is / are'],['v','глагол + ing']],neg:[['s','лице'],['a','am / is / are'],['n','not'],['v','глагол + ing']],q:[['a','Am / Is / Are'],['s','лице'],['v','глагол + ing'],['e','?']]},
    pa:{pos:[['s','лице'],['v','глагол + ed (неправилните – наизуст)']],neg:[['s','лице'],['n',"didn't"],['v','глагол – основна форма']],q:[['a','Did'],['s','лице'],['v','глагол – основна форма'],['e','?']]},
    pf:{pos:[['s','лице'],['a','have / has'],['v','глагол – 3-та форма (-ed)']],neg:[['s','лице'],['a','have / has'],['n','not'],['v','глагол – 3-та форма (-ed)']],q:[['a','Have / Has'],['s','лице'],['v','глагол – 3-та форма (-ed)'],['e','?']]},
    pp:{pos:[['s','лице'],['a','was / were'],['v','глагол + ing']],neg:[['s','лице'],['a','was / were'],['n','not'],['v','глагол + ing']],q:[['a','Was / Were'],['s','лице'],['v','глагол + ing'],['e','?']]},
    fw:{pos:[['s','лице'],['a','will'],['v','глагол']],neg:[['s','лице'],['n',"won't (will not)"],['v','глагол']],q:[['a','Will'],['s','лице'],['v','глагол'],['e','?']]},
    fg:{pos:[['s','лице'],['a','am / is / are'],['a','going to'],['v','глагол']],neg:[['s','лице'],['a','am / is / are'],['n','not'],['a','going to'],['v','глагол']],q:[['a','Am / Is / Are'],['s','лице'],['a','going to'],['v','глагол'],['e','?']]}};
  const ORDER_SP={
    be:{ps:{pos:[['s','лице'],['v','am / is / are']],neg:[['s','лице'],['v','am / is / are'],['n','not']],q:[['v','Am / Is / Are'],['s','лице'],['e','?']]},
      pa:{pos:[['s','лице'],['v','was / were']],neg:[['s','лице'],['v',"wasn't / weren't"]],q:[['v','Was / Were'],['s','лице'],['e','?']]}},
    can:{ps:{pos:[['s','лице'],['v','can']],neg:[['s','лице'],['v',"can't (cannot)"]],q:[['v','Can'],['s','лице'],['e','?']]},
      pa:{pos:[['s','лице'],['v','could']],neg:[['s','лице'],['v',"couldn't"]],q:[['v','Could'],['s','лице'],['e','?']]}}};
  const orderOf=(v,t)=>(ORDER_SP[v.b]&&ORDER_SP[v.b][t])||ORDER[t];
  const beNeg=p=>p.be==='am'?["'m not",'am not']:p.be==='is'?["isn't",'is not',"'s not"]:["aren't",'are not',"'re not"];
  /* всички верни отговори (първият се показва). При въпрос се пише цялото изречение, иначе – това след лицето */
  function answers(v,p,t,m,as){
    if(m==='q'&&!as&&p.subs)return [...p.subs,p.en.toLowerCase()].flatMap(x=>answers(v,p,t,m,x));
    if(v.b==='be'&&(t==='ps'||t==='pa')){const s0=as||p.en.toLowerCase(),b=t==='ps'?p.be:p.was;
      return m==='q'?[b+' '+s0]:m==='neg'?(t==='ps'?beNeg(p):[b+"n't",b+' not']):t==='ps'?[b,p.ct]:[b]}
    if(v.b==='can'){const s0=as||p.en.toLowerCase(),c=t==='pa'?'could':'can';
      return m==='q'?[c+' '+s0]:m==='neg'?(t==='pa'?["couldn't",'could not']:["can't",'cannot','can not']):[c]}
    const sub=as||p.en.toLowerCase(),tail=t==='fg'?['going to '+v.b]:v.ing;
    if(t==='pf'){const hv=p.third?'has':'have',hc=p.third?"'s":"'ve",pp=v.pp||v.past;   /* Present Perfect: have / has + 3-та форма (правилните: като миналото, -ed) */
      if(m==='q')return pp.map(g=>hv+' '+sub+' '+g);
      if(m==='neg')return [hv+"n't",hv+' not',hc+' not'].flatMap(n=>pp.map(g=>n+' '+g));
      return pp.flatMap(g=>[hv+' '+g,hc+' '+g])}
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
  function strip(s,p){s=clean(s);
    for(const b of [p.en.toLowerCase(),...(p.subs||[])]){
      if(s===b)return '';
      if(s.startsWith(b+' '))return s.slice(b.length+1).trim();
      if(s.startsWith(b+"'"))return s.slice(b.length).trim()}
    return s}
  const right=(inp,v,p,t,m)=>{const a=m==='q'?clean(inp):strip(inp,p);return !!a&&answers(v,p,t,m).map(clean).includes(a)};
  const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
  function full(v,p,t,m){const a=answers(v,p,t,m,p.en.toLowerCase())[0];
    if(m==='q')return cap(a.replace(/ i /,' I ').replace(/ i$/,' I'))+'?';
    return (p.en+(a.charAt(0)==="'"?'':' ')+a)+'.'}
  window.__conjCheck=(b,pi,t,m,inp)=>{const v=VERBS.find(x=>x.b===b);const ps=persons();return right(inp,v,ps[pi],t,m)};
  window.__conjFull=(b,pi,t,m)=>{const v=VERBS.find(x=>x.b===b);return full(v,persons()[pi],t,m)};

  /* ---------------- state ---------------- */
  const st=()=>{if(!S.cj||typeof S.cj!=='object')S.cj={};if(!S.cj.ok||typeof S.cj.ok!=='object')S.cj.ok={};
    if(!TENSES.some(t=>t[0]===S.cj.t))S.cj.t='ps';return S.cj};
  const $p=()=>document.getElementById('panel');
  const goT=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const pool=()=>{const f=st().f;return VERBS.filter(v=>inT(v,st().t)&&(f==='irr'?v.irr:f==='reg'?!v.irr:true))};
  const key=b=>st().t+':'+b;
  const doneN=()=>VERBS.filter(v=>inT(v,st().t)&&st().ok[key(v.b)]).length;
  const everN=()=>{const set=new Set(Object.keys(st().ok).map(k=>k.split(':')[1]));return VERBS.filter(v=>set.has(v.b)).length};
  /* към преговора: сбърканият глагол се връща след 1, 3, 7… дни */
  const note=(k,ok)=>{try{srMark('§C'+k,ok);window.__gramNote&&window.__gramNote('§C'+k,ok)}catch(e){}};
  /* кратък въпрос с избор за преговора: {q, sub, a, o} */
  window.__cjAsk=function(t,b){
    const v=VERBS.find(x=>x.b===b);if(!v)return null;const any=a=>a[Math.floor(Math.random()*a.length)];
    if(t==='f3'){if(!v.pp)return null;const p2=v.past[0],p3=v.pp[0],a=p2+' – '+p3,reg=/e$/.test(b)?b+'d':b+'ed';
      const o=b==='be'?['was – were','been – was / were']:[...new Set([p3+' – '+p2,reg+' – '+reg,p2+' – '+reg,b+' – '+p2,p2+' – '+b,b+' – '+reg])].filter(x=>x!==a&&!(v.past.includes(x.split(' – ')[0])&&v.pp.includes(x.split(' – ')[1]))).slice(0,2);
      return {q:'Кои са 2-рата и 3-тата форма на глагола?',sub:b+' ('+v.bg+')',a:b+' – '+a,o:o.map(x=>b+' – '+x)}}
    const T=TENSES.find(x=>x[0]===t);if(!T||!inT(v,t))return null;
    const p=any([persons()[0],persons()[1],P(...any([['He','той'],['She','тя']]),'is',"'s",'was'),P(...any([['He','той'],['She','тя']]),'is',"'s",'was'),persons()[3],THEY]),M=any(MODES),m=M[0],S0=p.en,l=S0==='I'?'I':S0.toLowerCase(),b0=v.b,ed=v.past[0],pp=(v.pp||v.past)[0],g=v.ing[0];
    const a=full(v,p,t,m),okAll=new Set(answers(v,p,t,m).map(x=>clean(m==='q'?x:S0+(x.charAt(0)==="'"?'':' ')+x)));
    const D3=p.third?'do':'does',HV=p.third?'have':'has',WS=p.was==='was'?'were':'was',BE=p.be==='is'?'are':'is';let c=[];
    /* put, cut, let, run…: „I was put" is right English (passive), so these verbs get other wrong options */
    const pas=(v.pp||v.past).includes(b0),R=pas?edForm(b0):ed;
    if(b0==='be'&&(t==='ps'||t==='pa'))c=t==='ps'?{pos:[S0+' '+BE,S0+' be'],neg:[S0+' '+BE+" not",S0+" don't be"],q:[BE+' '+l,'do '+l+' be']}[m]:{pos:[S0+' '+WS,S0+' did'],neg:[S0+' '+WS+"n't",S0+" didn't be"],q:[WS+' '+l,'did '+l+' be']}[m];
    else if(b0==='can')c=t==='ps'?{pos:[S0+' cans',S0+' am can'],neg:[S0+" don't can",S0+' not can'],q:['do '+l+' can',(p.third?'does ':'are ')+l+' can']}[m]:{pos:[S0+' canned',S0+' did can'],neg:[S0+" didn't can",S0+" don't could"],q:['did '+l+' can','do '+l+' could']}[m];
    else c=({ps:{pos:[S0+' '+(p.third?b0:v.s),S0+' '+p.be+' '+(pas?v.s:b0)],neg:[S0+' '+D3+"n't "+b0,S0+' '+(p.third?"doesn't "+v.s:'not '+b0)],q:[D3+' '+l+' '+b0,p.third?'does '+l+' '+v.s:p.be+' '+l+' '+(pas?v.s:b0)]},
      pc:{pos:[S0+' '+g,pas?S0+' '+BE+' '+g:S0+' '+p.be+' '+b0],neg:[S0+' not '+g,S0+' '+(p.third?"doesn't ":"don't ")+g],q:[(p.third?'does ':'do ')+l+' '+g,pas?BE+' '+l+' '+g:p.be+' '+l+' '+b0]},
      pa:{pos:pas?[S0+' '+R,S0+' did '+R]:[S0+' did '+ed,S0+' was '+b0],neg:[S0+" didn't "+R,pas?S0+' not '+b0:S0+" wasn't "+b0],q:['did '+l+' '+R,pas?R+' '+l:'was '+l+' '+b0]},
      pf:{pos:[S0+' '+HV+' '+pp,S0+' '+(p.third?'has ':'have ')+g],neg:[S0+' '+HV+"n't "+pp,S0+" didn't have "+pp],q:[HV+' '+l+' '+pp,'did '+l+' have '+pp]},
      pp:{pos:[S0+' '+WS+' '+g,pas?S0+' did '+g:S0+' '+p.was+' '+b0],neg:[S0+' '+WS+"n't "+g,S0+" didn't "+g],q:[WS+' '+l+' '+g,'did '+l+' '+g]},
      fw:{pos:[S0+' will to '+b0,S0+' '+p.be+' will '+b0],neg:[S0+" won't to "+b0,S0+" don't will "+b0],q:[(p.third?'does ':'do ')+l+' will '+b0,'will '+l+' to '+b0]},
      fg:{pos:[S0+' going to '+b0,S0+' '+p.be+' going '+b0],neg:[S0+' not going to '+b0,S0+' '+(p.third?"doesn't":"don't")+' going to '+b0],q:[(p.third?'does ':'do ')+l+' going to '+b0,p.be+' '+l+' going '+b0]}})[t][m];
    const fin=x=>cap(x)+(m==='q'?'?':'.');
    const o=[...new Set(c.filter(x=>!okAll.has(clean(x))).map(fin))].filter(x=>x!==a).slice(0,2);
    return {q:'Изберете правилната форма: '+M[2].toLowerCase()+(m==='q'?'':' изречение')+'.',sub:v.b+' ('+v.bg+') · '+p.bg+' · '+T[2].toLowerCase()+' – „'+T[3]+'"',a,o}};
  window.__cjTitle=(t,b)=>{const v=VERBS.find(x=>x.b===b),T=TENSES.find(x=>x[0]===t);return v?{a:(b==='can'?'':'to ')+b+' – '+v.bg,b:t==='f3'?'трите форми':T?T[1]:''}:null};
  let CUR=null,LAST=null,RETRY=[];          // текущата задача; сгрешените се връщат след 3 глагола
  function nextTask(){
    const PL=pool();let v=null;
    if(RETRY.length&&RETRY[0].at<=0){const r=RETRY.shift();v=PL.find(x=>x.b===r.b)||null}
    RETRY.forEach(r=>r.at--);
    if(!v){const ok=st().ok,fresh=PL.filter(x=>!ok[key(x.b)]&&x.b!==LAST);
      const src=fresh.length?fresh:PL.filter(x=>x.b!==LAST);
      /* първо по-честите: избира се от първите няколко непознати */
      const top=fresh.length?src.slice(0,8):src;v=top[Math.floor(Math.random()*top.length)]||PL[0]}
    LAST=v.b;CUR={v,step:0,miss:false};
  }

  /* ---------------- една стъпка: глагол v, време t, step 0–2 (положително, отрицателно, въпрос) за всички лица ----------------
     o.done(ok, N, all, show) → текстът след резултата; o.next() → следващата стъпка. Използва се в Упражнения и на пътя */
  function task(o){
    const {v,t,step}=o,ps=persons(),T=TENSES.find(x=>x[0]===t),M=MODES[step]||MODES[0],mode=M[0],isQ=mode==='q',N=ps.length;let checked=false;
    const steps=h('ol',{class:'cjsteps'},MODES.map((m,i)=>h('li',{class:i<step?'past':i===step?'now':null,'aria-current':i===step?'step':null},h('b',null,(i<step?'✓':m[1])+' '+m[2]),h('small',null,m[3]))));
    const ex=v.only?v:VERBS.find(x=>x.b==='walk')||v;
    const order=h('div',{class:'cjorder'},h('div',{class:'cjoh'},'Ред на думите · ',h('span',{lang:'en'},T[1]),' · '+M[2].toLowerCase(),h('small',null,'„'+T[3]+'"')),
      h('div',{class:'cjblocks'},orderOf(v,t)[mode].flatMap(([k,x],i)=>[i&&k!=='e'?h('span',{class:'cjplus','aria-hidden':'true'},'+'):null,h('span',{class:'cjb cjb-'+k},x)])),
      h('div',{class:'cjex'},'Пример: ',h('b',{lang:'en'},full(ex,HE,t,mode)),' ',h('b',{lang:'en'},full(ex,THEY,t,mode))));
    const inputs=[];
    const card=h('div',{class:'cjcard'},
      h('div',{class:'cjverb'},h('span',{class:'cjkind'},v.kind||(v.irr?'неправилен глагол':'правилен глагол')),
        h('strong',{lang:'en'},(v.b==='can'?'':'to ')+v.b),h('span',{class:'cjbg'},v.bg)),
      h('div',{class:'cjsubj'},h('b',{lang:'en'},T[1]),' · стъпка '+(step+1)+' от 3: '+M[1]+' '+M[2]));
    const rows=ps.map((pr,i)=>{
      const inp=h('input',{type:'text',id:'cj-'+i,lang:'en',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false',enterkeyhint:i<N-1?'next':'done','aria-label':pr.en+' ('+pr.bg+')'});
      inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();if(checked){next();return}if(i<N-1)inputs[i+1].focus();else check()});
      inputs.push(inp);
      const fb=h('div',{class:'cjfb','aria-live':'polite'});
      const el=h('div',{class:'cjrow'+(isQ?' cjq':'')},
        i===0?h('div',{class:'cjgrp'},'Единствено число'):i===3?h('div',{class:'cjgrp'},'Множествено число'):null,
        isQ?h('div',{class:'cjwho'},h('b',{lang:'en'},pr.en),' ('+pr.bg+')'+(pr.subs?' – изберете едно':'')):null,
        h('div',{class:'cjin'},isQ?null:h('span',{class:'cjs'+(pr.subs?' cj3':''),'aria-hidden':'true'},h('b',{lang:'en'},pr.en),h('small',null,pr.bg)),inp),fb);
      return {pr,inp,fb,el}});
    rows.forEach(r=>card.append(r.el));
    const res=h('div',{class:'cjres','aria-live':'polite'});
    const btn=h('button',{type:'button',class:'btn rose huge cjgo',onclick:()=>checked?next():check()},'Провери');
    const skip=h('button',{type:'button',class:'btn alt cjskip',onclick:()=>{if(!checked)check(true)}},'Не знам – покажи');
    card.append(res,h('div',{class:'cjact'},btn,skip));

    function check(show){
      if(checked)return;
      if(!show&&inputs.every(x=>!x.value.trim())){res.className='cjres warn';res.textContent='Напишете поне един отговор или натиснете „Не знам – покажи".';inputs[0].focus();return}
      checked=true;let ok=0;
      rows.forEach(r=>{const good=!show&&right(r.inp.value,v,r.pr,t,mode);if(good)ok++;
        const sent=full(v,r.pr,t,mode);
        r.inp.readOnly=true;r.el.classList.add(good?'ok':'bad');
        r.fb.replaceChildren(h('span',{class:'cjmark','aria-hidden':'true'},good?'✓':'✗'),h('span',{lang:'en'},sent),
          (typeof TTS!=='undefined'&&TTS.ok)?h('button',{type:'button',class:'cjsay','aria-label':'Чуй',onclick:e=>{try{say(sent.replace(/ \/ she \/ it/i,''),{btn:e.currentTarget})}catch(_){}}},'🔊'):'')});
      const all=ok===N;
      if(all){S.xp=(S.xp||0)+10;try{sfx('ding')}catch(e){}}else{try{buzz([30,40,30])}catch(e){}}
      const nx=o.done(ok,N,all,!!show);
      save();try{renderStats()}catch(e){}
      res.className='cjres '+(all?'ok':'bad');
      res.textContent=(show?'Ето ги верните форми – прочетете ги.':all?'Браво! '+N+' от '+N+'. +10 точки.':ok+' от '+N+' верни. Верните форми са под червените полета.')+nx;
      btn.textContent='Напред →';skip.hidden=true;
      try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch(e){}
      try{card.insertBefore(res,rows[0].el);card.querySelector('.cjsubj').scrollIntoView({block:'start',behavior:'auto'})}catch(e){}
      try{window.dockLater&&window.dockLater()}catch(e){}
    }
    function next(){try{ttsStop()}catch(e){}
      o.next();
      try{const c=document.querySelector('.cjstepsec');c&&c.scrollIntoView({block:'start',behavior:'auto'})}catch(e){}
      const f=document.getElementById('cj-0');if(f&&window.matchMedia&&matchMedia('(min-width:701px)').matches)try{f.focus({preventScroll:true})}catch(e){}}
    return {steps,order,card};
  }

  /* ---------------- screen ---------------- */
  function draw(p){
    const s=st();if(!CUR||!pool().includes(CUR.v))nextTask();
    const {v}=CUR;
    const pick=(k,val)=>{s[k]=val;RETRY=[];CUR.step=0;CUR.miss=false;save();renderPanel()};
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goT('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'));
    const F3=s.d==='f3';
    p.append(...head('Спрегни глагола',F3?'Неправилните глаголи имат три форми, които се учат наизуст. Напишете 2-рата и 3-тата форма и натиснете „Провери".':'Изберете време. Всеки глагол минава сам през три стъпки: положително, отрицателно и въпрос. Напишете формите за всички лица и натиснете „Провери".'));
    const root=h('div',{class:'cj'});
    root.append(h('div',{class:'cjdrills',role:'group','aria-label':'Упражнение'},[['conj','✍️','Спрягане','всички лица в едно време'],['f3','🔱','Трите форми','61 неправилни глагола']].map(([k,ic,t,d])=>
      h('button',{type:'button',class:'cjt','aria-pressed':(F3?'f3':'conj')===k?'true':'false',onclick:()=>{s.d=k;save();renderPanel()}},h('b',null,ic+' '+t),h('small',null,d)))));
    if(F3){drawForms(p,root);return}
    root.append(h('details',{class:'cjhelp'},h('summary',null,'❓ Как се играе'),
      h('ol',null,
        h('li',null,h('b',null,'1. Време:'),' изберете едно от седемте времена.'),
        h('li',null,h('b',null,'2. Три стъпки:'),' с всеки глагол правите първо положително (той ходи), после отрицателно (той не ходи), накрая въпрос (ходи ли той?). Сменят се сами.'),
        h('li',null,'Виждате един глагол и всички лица: аз, ти, той / тя / то (един ред – формата е една и съща), ние, вие, те. Във въпроса за той / тя / то изберете едно: he, she или it.'),
        h('li',null,'При положително и отрицателно лицето вече е написано – вие пишете само останалото. При въпрос пишете ',h('b',null,'цялото изречение'),', защото редът на думите се сменя.'),
        h('li',null,'Цветните блокчета „Ред на думите" показват кое след кое идва.'),
        h('li',null,'Натиснете ',h('b',null,'„Провери"'),'. Зелено = вярно. Червено = грешно и виждате верния отговор.'),
        h('li',null,'Ако има грешка в някоя стъпка, глаголът ще се върне след малко.')),
      h('p',{class:'cjnote'},'Кратките и дългите форми са еднакво верни: ',h('span',{lang:'en'},"I'm = I am, don't = do not, isn't = is not, won't = will not, I've = I have, hasn't = has not"),'.')));
    root.append(h('section',{class:'cjpick'},h('h3',null,'1. Време'),
      h('div',{class:'cjtenses',role:'group','aria-label':'Време'},TENSES.map(t=>h('button',{type:'button',class:'cjt','aria-pressed':s.t===t[0]?'true':'false',onclick:()=>pick('t',t[0])},h('b',{lang:'en'},t[1]),h('small',null,t[2]))))));
    const tk=task({v,t:s.t,step:CUR.step,
      done(ok,N,all){
        const last=CUR.step>=MODES.length-1;if(!all)CUR.miss=true;
        /* глаголът е научен в това време, когато и трите стъпки минат без грешка; иначе се връща след малко */
        if(last){note(s.t+':'+v.b,!CUR.miss);if(!CUR.miss)s.ok[key(v.b)]=(s.ok[key(v.b)]||0)+1;else RETRY.push({b:v.b,at:3})}
        const pr=root.querySelector('.cjprog b');if(pr)pr.textContent=doneN();
        return last?(CUR.miss?' Глаголът ще се върне след малко.':' Глаголът е минат и в трите вида!'):' Следва: '+MODES[CUR.step+1][2].toLowerCase()+'.'},
      next(){if(CUR.step<MODES.length-1)CUR.step++;else nextTask();renderPanel()}});
    root.append(h('section',{class:'cjpick cjstepsec'},h('h3',null,'2. Три стъпки с всеки глагол – идват сами'),tk.steps),tk.order,tk.card);
    root.append(h('div',{class:'cjbar'},
      h('div',{class:'cjchips',role:'group','aria-label':'Кои глаголи'},[['all','Всички глаголи'],['reg','Правилни'],['irr','Неправилни']].map(([k,t])=>
        h('button',{type:'button',class:'chip','aria-pressed':(s.f||'all')===k?'true':'false',onclick:()=>{s.f=k;CUR=null;RETRY=[];save();renderPanel()}},t))),
      h('span',{class:'cjprog'},'✓ ',h('b',null,doneN()),' от '+VERBS.filter(v=>inT(v,s.t)).length+' глагола в това време')));
    p.append(root);
  }

  /* ---------------- спирка на пътя: един глагол, едно време, трите стъпки (L = {verb, tense}); до 1 грешка от 18 форми ---------------- */
  window.__cjTenses=TENSES;
  window.__cjRoad=function(area,ls,L,finish){
    const v=VERBS.find(x=>x.b===L.verb),T=TENSES.find(x=>x[0]===L.tense);if(!v||!T){finish();return}
    const run=()=>{
      if(!area.isConnected)return;
      const step=ls.cs|0;
      if(step>=MODES.length){note(T[0]+':'+v.b,!!ls.first&&ls.firstOk===ls.first);if(ls.first&&ls.firstOk===ls.first){const k=T[0]+':'+v.b,c=st();c.ok[k]=(c.ok[k]||0)+1}finish();return}
      const tk=task({v,t:T[0],step,
        done(ok,N){ls.first=(ls.first||0)+N;ls.firstOk=(ls.firstOk||0)+ok;ls.cs=step+1;
          return step<MODES.length-1?' Следва: '+MODES[step+1][2].toLowerCase()+'.':''},
        next:run});
      area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' Спрегни глагола'),h('span',null,'най-много 1 грешка')),
        h('div',{class:'cj'},h('p',{class:'cjroad'},'Един глагол в едно време: ',h('b',{lang:'en'},T[1]),' ('+T[2].toLowerCase()+'). Напишете формите за всички лица и натиснете „Провери".'),
          h('section',{class:'cjpick cjstepsec'},tk.steps),tk.order,tk.card));
      try{window.dockLater&&window.dockLater()}catch(e){}
    };
    run();
  };

  /* ---------------- второ упражнение: трите форми на 60-те неправилни глагола ---------------- */
  const IRRV=VERBS.filter(v=>v.irr&&v.pp);
  const fDone=()=>IRRV.filter(v=>st().ok['f3:'+v.b]).length;
  const formsOk=(v,k,inp)=>{const a=clean(inp).replace(/^(to|have|has|had) /,'');return !!a&&v[k].includes(a)};
  window.__conjForms=(b,k,inp)=>formsOk(IRRV.find(x=>x.b===b),k,inp);
  let CURF=null,LASTF=null,RETRYF=[];
  function nextForm(){
    let v=null;
    if(RETRYF.length&&RETRYF[0].at<=0){const r=RETRYF.shift();v=IRRV.find(x=>x.b===r.b)||null}
    RETRYF.forEach(r=>r.at--);
    if(!v){const ok=st().ok,fresh=IRRV.filter(x=>!ok['f3:'+x.b]&&x.b!==LASTF);
      const src=fresh.length?fresh.slice(0,8):IRRV.filter(x=>x.b!==LASTF);v=src[Math.floor(Math.random()*src.length)]||IRRV[0]}
    LASTF=v.b;CURF={v,checked:false};
  }
  function drawForms(p,root){
    const s=st();if(!CURF)nextForm();CURF.checked=false;const v=CURF.v;
    root.append(h('details',{class:'cjhelp'},h('summary',null,'❓ Какво са трите форми'),
      h('ol',null,
        h('li',null,h('b',null,'1-ва форма'),' – основната, от речника: ',h('b',{lang:'en'},'go'),'. ',h('span',{lang:'en'},'I go to work.')),
        h('li',null,h('b',null,'2-ра форма'),' – минало време (Past Simple), „вчера": ',h('b',{lang:'en'},'went'),'. ',h('span',{lang:'en'},'Yesterday I went to work.')),
        h('li',null,h('b',null,'3-та форма'),' – след have / has, „вече съм…": ',h('b',{lang:'en'},'gone'),'. ',h('span',{lang:'en'},'I have gone to work.')),
        h('li',null,'Правилните глаголи просто получават -ed (work – worked – worked). Неправилните се променят по свой начин – затова ги учим наизуст.'),
        h('li',null,'Сгрешеният глагол ще се върне след малко.'))));
    const FIELDS=[['past','2','2-ра форма','Past Simple','вчера','Yesterday I …'],['pp','3','3-та форма','Past Participle','след have / has','I have …']];
    const inputs=[];
    const card=h('div',{class:'cjcard'},
      h('div',{class:'cjverb'},h('span',{class:'cjkind'},'неправилен глагол · 1-ва форма'),h('strong',{lang:'en'},v.b),h('span',{class:'cjbg'},v.bg)),
      h('div',{class:'cjsubj'},h('b',null,'Трите форми'),' · напишете 2-рата и 3-тата'));
    const rows=FIELDS.map((f,i)=>{
      const inp=h('input',{type:'text',id:'cjf-'+i,lang:'en',autocomplete:'off',autocapitalize:'none',autocorrect:'off',spellcheck:'false',enterkeyhint:i?'done':'next','aria-label':f[2]+' – '+f[3]});
      inp.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();if(CURF.checked){next();return}if(!i)inputs[1].focus();else check()});
      inputs.push(inp);
      const fb=h('div',{class:'cjfb','aria-live':'polite'});
      return {f,inp,fb,el:h('div',{class:'cjrow cjf'},
        h('label',{class:'cjflab',for:'cjf-'+i},h('span',{class:'cjn'},f[1]),h('span',null,h('b',null,f[2]),' · ',h('span',{lang:'en'},f[3]),h('small',null,'„'+f[4]+'" – ',h('span',{lang:'en'},f[5])))),
        h('div',{class:'cjin'},inp),fb)}});
    rows.forEach(r=>card.append(r.el));
    const res=h('div',{class:'cjres','aria-live':'polite'});
    const btn=h('button',{type:'button',class:'btn rose huge cjgo',onclick:()=>CURF.checked?next():check()},'Провери');
    const skip=h('button',{type:'button',class:'btn alt cjskip',onclick:()=>{if(!CURF.checked)check(true)}},'Не знам – покажи');
    card.append(res,h('div',{class:'cjact'},btn,skip));
    root.append(card);
    root.append(h('div',{class:'cjbar'},h('span',{class:'cjprog'},'✓ ',h('b',null,fDone()),' от '+IRRV.length+' неправилни глагола')));
    root.append(h('details',{class:'cjhelp cjlist'},h('summary',null,'📋 Всички '+IRRV.length+' глагола – за преговор'),
      h('table',{class:'cjtab'},h('thead',null,h('tr',null,h('th',null,'1'),h('th',null,'2'),h('th',null,'3'),h('th',null,''))),
        h('tbody',null,IRRV.map(x=>h('tr',{class:s.ok['f3:'+x.b]?'done':null},h('td',{lang:'en'},x.b),h('td',{lang:'en'},x.past[0]),h('td',{lang:'en'},x.pp[0]),h('td',null,x.bg)))))));
    p.append(root);
    function check(show){
      if(CURF.checked)return;
      if(!show&&inputs.every(x=>!x.value.trim())){res.className='cjres warn';res.textContent='Напишете поне една форма или натиснете „Не знам – покажи".';inputs[0].focus();return}
      CURF.checked=true;let ok=0;
      rows.forEach(r=>{const good=!show&&formsOk(v,r.f[0],r.inp.value);if(good)ok++;
        r.inp.readOnly=true;r.el.classList.add(good?'ok':'bad');
        r.fb.replaceChildren(h('span',{class:'cjmark','aria-hidden':'true'},good?'✓':'✗'),h('span',{lang:'en'},v[r.f[0]][0]))});
      note('f3:'+v.b,ok===2);
      const all=ok===2,line=v.b+' – '+v.past[0]+' – '+v.pp[0];
      if(all){s.ok['f3:'+v.b]=(s.ok['f3:'+v.b]||0)+1;S.xp=(S.xp||0)+10;try{sfx('ding')}catch(e){}}
      else{RETRYF.push({b:v.b,at:3});try{buzz([30,40,30])}catch(e){}}
      save();try{renderStats()}catch(e){}
      res.className='cjres '+(all?'ok':'bad');
      res.replaceChildren(h('span',null,show?'Ето ги трите форми. Глаголът ще се върне след малко.':all?'Браво! +10 точки':ok+' от 2 верни. Глаголът ще се върне след малко.'),
        h('span',{class:'cjline'},h('b',{lang:'en'},line),(typeof TTS!=='undefined'&&TTS.ok)?h('button',{type:'button',class:'cjsay','aria-label':'Чуй',onclick:e=>{try{say(v.b+', '+v.past[0]+', '+v.pp[0],{btn:e.currentTarget})}catch(_){}}},'🔊'):null));
      btn.textContent='Напред →';skip.hidden=true;
      const pr=root.querySelector('.cjprog b');if(pr)pr.textContent=fDone();
      try{document.activeElement&&document.activeElement.blur&&document.activeElement.blur()}catch(e){}
      try{window.dockLater&&window.dockLater()}catch(e){}
    }
    function next(){try{ttsStop()}catch(e){}nextForm();renderPanel();
      try{document.querySelector('.cjcard').scrollIntoView({block:'start',behavior:'auto'})}catch(e){}
      const f=document.getElementById('cjf-0');if(f&&window.matchMedia&&matchMedia('(min-width:701px)').matches)try{f.focus({preventScroll:true})}catch(e){}}
  }

  /* ---------------- wiring into the app: only the Упражнения page ---------------- */
  try{GNAME.conj='Спрегни глагола';TABINFO.conj='Спрегнете глагола за всички лица – положително, отрицателно и въпрос, едно след друго. И трите форми на неправилните глаголи.'}catch(e){}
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
  /* пътят вече знае глаголите и може да покаже спирките */
  try{if(S.tab==='conj'||S.tab==='games'||S.tab==='today'){renderTabs();renderPanel()}}catch(e){}
})();
