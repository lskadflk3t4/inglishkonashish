/* Инглишко на шиш – the app. Former inline <script> blocks, in their original order. */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.__bip=e;document.dispatchEvent(new Event('bipready'))});
;
/* ===== v10: the First 100 — the words every beginner needs, taught before all others ===== */
const FIRST100=["what", "and", "in", "I", "yes", "all", "be", "man", "good", "who", "but", "on", "you", "no", "some", "have", "woman", "bad", "where", "or", "at", "he", "not", "many", "do", "child", "big", "when", "because", "to", "she", "please", "much", "go", "friend", "small", "why", "so", "from", "it", "more", "come", "family", "new", "how", "if", "with", "we", "very", "get", "day", "old", "which", "than", "for", "they", "only", "make", "time", "of", "me", "now", "want", "year", "about", "my", "today", "like", "house", "under", "your", "tomorrow", "know", "home", "near", "this", "always", "see", "water", "next to", "that", "never", "say", "food", "before", "here", "eat", "money", "after", "there", "drink", "name", "work", "people", "live", "thing", "need", "help", "give", "take"];
function first100(){return FIRST100.map(w=>byEn[w]&&byEn[w][0]).filter(Boolean)}
const f100Learned=()=>first100().filter(v=>(S.w[v.en]||0)>=2).length;
const f100Done=()=>f100Learned()>=first100().length;
/* the next unmastered ones: those already met but not yet learned first, then new ones, in teaching order;
   words due in today's review are left out, the review brings them anyway */
let VOC_F100=false;
/* progress strip: on Днес it links to the cards, in Карти it shows how far along the deck is */
function f100Row(onToday){
  const all=first100().length,k=f100Learned(),done=k>=all;
  const row=h('div',{class:'f100'+(done?' done':'')},
    h('span',{class:'f1s','aria-hidden':'true'},done?'🎉':'⭐'),
    h('div',{class:'f1t'},
      h('div',{class:'f1h'},h('b',null,'Първите 100'),h('span',{class:'f1n'},`${k} / ${all}`)),
      h('div',{class:'prog'},h('i',{style:`width:${Math.round(100*k/all)}%`})),
      h('div',{class:'f1d'},done?'Всичките са научени. Вече получавате и останалите думи.'
        :onToday?'Най-важните думи идват първи – всеки ден, докато ги научите.':'Плъзнете надясно думите, които знаете. Всяка се брои за научена след два верни отговора.')),
    onToday?h('button',{type:'button',class:'f1go',onclick:()=>{VOC_FC=true;VOC_F100=true;S.tab='vocab';save();renderTabs();renderPanel();try{scrollTo(0,0)}catch(e){}}},'Карти →'):null);
  return row;
}
function first100Next(n){
  const tn=tnum(),open=first100().filter(v=>(S.w[v.en]||0)<2&&!(S.sr[v.en]&&S.sr[v.en].due<=tn));
  return [...open.filter(v=>S.w[v.en]!==undefined),...open.filter(v=>S.w[v.en]===undefined)].slice(0,n);
}
;
/* ===== v6: pictograms ===== */
/* Diagram pictograms for words no emoji can show.
   pictoSVG('P:in') -> an SVG string, 48x48 units, drawn in the theme's ink colour
   with the meaning picked out in the accent colour. */
const pictoSVG=(function(){
  const N='n',A='a';                       // n = neutral outline, a = accent
  const R=(x,y,w,h,c=N,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c==='a'?'af':c==='s'?'sf':'no'}"/>`;
  const C=(x,y,r,c=A)=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c==='a'?'af':c==='h'?'ao':c==='s'?'sf':'no'}"/>`;
  const L=(x1,y1,x2,y2,c=N,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c==='a'?'as':'ns'}"${d?` stroke-dasharray="${d}"`:''}/>`;
  const P=(d,c=N,fill=false)=>`<path d="${d}" class="${fill?(c==='a'?'af':'sf'):(c==='a'?'as':'ns')}"/>`;
  const T=(x,y,t,size,c=A)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${size}" class="${c==='a'?'at':'nt'}">${t}</text>`;
  function arrow(x1,y1,x2,y2,c=A,d=''){
    const a=Math.atan2(y2-y1,x2-x1),h=5.5,w=.5;
    const p1=[x2-h*Math.cos(a-w),y2-h*Math.sin(a-w)],p2=[x2-h*Math.cos(a+w),y2-h*Math.sin(a+w)];
    return L(x1,y1,x2,y2,c,d)+`<path d="M${x2} ${y2} L${p1[0].toFixed(1)} ${p1[1].toFixed(1)} L${p2[0].toFixed(1)} ${p2[1].toFixed(1)} Z" class="${c==='a'?'af':'sf'}"/>`;
  }
  /* a person: head and body; dress=true gives a skirt shape */
  function person(x,y,c=N,s=1,dress=false){
    const hd=C(x,y-9*s,3.8*s,c==='a'?'a':'s');
    const body=dress?P(`M${x-5.5*s} ${y+8*s} L${x-2.5*s} ${y-4*s} L${x+2.5*s} ${y-4*s} L${x+5.5*s} ${y+8*s} Z`,c,true)
                    :R(x-4.5*s,y-4*s,9*s,12*s,c==='a'?'a':'s',3*s);
    return hd+body;
  }
  const speak=(x,y)=>P(`M${x} ${y-3} q3 3 0 6`)+P(`M${x+3} ${y-5.5} q5 5.5 0 11`);
  const glass=(fill,line)=>P('M14 10 L17 40 H31 L34 10')+(fill>0?P(`M${14+3*(1-fill)*0} ${40-30*fill} L${14.5+2.6*(1-fill)} ${40-30*fill} L17 40 H31 L${33.5-2.6*(1-fill)} ${40-30*fill} Z`,A,true):'')+(line?L(10,22,38,22,A,'3 2'):'');

  const tpl={
    /* ---------- place and movement ---------- */
    P(v){
      switch(v){
        case 'in':      return P('M13 18 V40 H35 V18')+C(24,32,5.5);
        case 'on':      return R(13,27,22,14)+C(24,21,5.5);
        case 'under':   return R(11,8,26,8)+L(14,16,14,30)+L(34,16,34,30)+C(24,25,5.5);
        case 'above':   return R(13,28,22,13)+C(24,10,5.5);
        case 'over':    return R(14,28,20,13)+P('M6 34 Q24 0 42 34','a')+C(24,13,4.5);
        case 'below':   return R(13,7,22,13)+C(24,37,5.5);
        case 'behind':  return C(31,22,6)+R(11,22,22,18,'s')+R(11,22,22,18);
        case 'front':   return R(16,12,22,18)+C(18,32,6.5);
        case 'next':    return R(6,22,18,18)+C(33,34,6);
        case 'between': return R(3,22,13,18)+R(32,22,13,18)+C(24,34,6);
        case 'near':    return R(8,22,16,18)+C(31,34,5);
        case 'far':     return R(3,24,12,16)+L(18,36,38,36,N,'2 3')+C(42,36,3.5);
        case 'opposite':return R(17,3,14,11)+L(4,19,44,19)+L(4,29,44,29)+L(10,24,16,24,N)+L(22,24,28,24,N)+L(34,24,40,24,N)+C(24,39,5.5);
        case 'around':  return R(17,17,14,14)+`<circle cx="24" cy="24" r="17" class="as" stroke-dasharray="3 3" fill="none"/>`+C(24,7,4.5);
        case 'through': return P('M14 40 V16 Q24 6 34 16 V40')+arrow(3,30,45,30);
        case 'into':    return P('M13 24 V42 H35 V24')+arrow(24,3,24,32);
        case 'outof':   return P('M13 24 V42 H35 V24')+arrow(24,36,24,9)+C(24,6,3.5);
        case 'across':  return P('M16 6 q-4 6 0 12 t0 12 t0 12')+P('M32 6 q-4 6 0 12 t0 12 t0 12')+arrow(4,24,44,24);
        case 'along':   return L(4,36,44,36)+L(4,40,44,40)+arrow(6,28,42,28);
        case 'among':   return R(5,6,9,9)+R(34,6,9,9)+R(5,33,9,9)+R(34,33,9,9)+R(19,3,9,8)+R(19,38,9,8)+C(24,24,5.5);
        case 'towards': return R(32,16,12,18)+C(7,25,4.5)+arrow(13,25,27,25);
        case 'to':      return R(32,16,12,18)+C(6,25,4)+arrow(11,25,31,25);
        case 'from':    return R(4,16,12,18)+arrow(17,25,37,25)+C(42,25,4);
        case 'up':      return L(10,42,38,42)+arrow(24,40,24,6);
        case 'down':    return L(10,6,38,6)+arrow(24,8,24,42);
        case 'outside': return P('M8 24 L19 13 L30 24 V40 H8 Z')+C(39,35,5.5);
        case 'against': return R(33,6,8,36,'s',2)+R(33,6,8,36)+C(26,24,6.5)+L(8,20,15,20)+L(6,24,15,24)+L(8,28,15,28);
        case 'with':    return C(14,28,6.5)+R(22,18,18,20)+L(19,22,23,22,'a');
        case 'without': return C(12,28,6.5)+R(24,18,18,20,N)+L(22,16,44,40,'a')+L(44,16,22,40,'a');
        case 'at':      return `<ellipse cx="24" cy="38" rx="14" ry="4" class="no"/>`+P('M24 38 C14 26 14 22 14 18 A10 10 0 1 1 34 18 C34 22 34 26 24 38 Z',A,true)+C(24,18,3.5,'n');
        case 'away':    return R(3,16,12,18)+arrow(17,25,40,25)+L(30,19,36,19,N)+L(30,31,36,31,N);
      }
      return '';
    },
    /* ---------- time: a line, "now" in the middle ---------- */
    T(v){
      const line=L(3,30,45,30), now=L(24,20,24,40,N,'2 2'), dot=(x,c='a')=>C(x,30,4.5,c);
      const diamond=x=>P(`M${x} 25 L${x+5} 30 L${x} 35 L${x-5} 30 Z`,N,true);
      const clock=x=>C(x,30,5,'n')+L(x,30,x,27)+L(x,30,x+2.5,30);
      const days=i=>[0,1,2].map(k=>R(4+k*14,14,12,12,k===i?'a':'n',2)).join('')+L(24,30,24,38,N,'2 2')+T(24,42,'↑',7,'n');
      switch(v){
        case 'yesterday': return days(0);
        case 'today':     return days(1);
        case 'tomorrow':  return days(2);
        case 'now':       return line+now+C(24,30,9,'h')+dot(24);
        case 'past':      return line+now+`<line x1="4" y1="30" x2="23" y2="30" class="as" stroke-width="6"/>`;
        case 'future':    return line+now+`<line x1="25" y1="30" x2="44" y2="30" class="as" stroke-width="6"/>`;
        case 'before':    return line+diamond(30)+dot(13);
        case 'after':     return line+diamond(18)+dot(35);
        case 'during':    return line+`<line x1="9" y1="30" x2="39" y2="30" class="ns" stroke-width="8" opacity=".35"/>`+dot(24);
        case 'until':     return line+`<line x1="5" y1="30" x2="29" y2="30" class="as" stroke-width="5"/>`+L(30,20,30,40,'a');
        case 'since':     return line+now+L(11,20,11,40,'a')+`<line x1="12" y1="30" x2="23" y2="30" class="as" stroke-width="5"/>`;
        case 'ago':       return line+now+arrow(23,22,9,22)+dot(9);
        case 'soon':      return line+now+dot(31);
        case 'already':   return line+now+`<line x1="5" y1="30" x2="17" y2="30" class="as" stroke-width="5"/>`+P('M10 18 l3 3 l6 -7','a');
        case 'yet':       return line+now+L(25,30,37,30,'a','2 2')+C(40,30,4.5,'h');
        case 'still':     return line+now+`<line x1="6" y1="30" x2="36" y2="30" class="as" stroke-width="5"/>`+arrow(36,30,44,30);
        case 'then':      return line+C(12,30,4,'n')+arrow(17,30,30,30)+dot(36);
        case 'early':     return line+clock(31)+dot(13);
        case 'late':      return line+clock(17)+dot(37);
        case 'recently':  return line+now+dot(18)+arrow(19,22,23,22);
        case 'finally':   return line+C(10,30,3,'n')+C(20,30,3,'n')+L(40,30,40,12,'a')+P('M40 12 L48 16 L40 20 Z',A,true);
        case 'suddenly':  return line+P('M27 6 L19 24 H26 L20 42 L32 20 H25 L31 6 Z',A,true);
        case 'immediately':return line+now+dot(26)+L(30,24,36,20,'a')+L(30,30,38,30,'a')+L(30,36,36,40,'a');
        case 'while':     return `<line x1="6" y1="20" x2="36" y2="20" class="as" stroke-width="6"/>`+`<line x1="14" y1="32" x2="42" y2="32" class="ns" stroke-width="6" opacity=".5"/>`;
      }
      return '';
    },
    /* ---------- how often: a week of seven days ---------- */
    F(v){
      const n=+v;let s='';
      for(let i=0;i<7;i++)s+=R(2.5+i*6.3,14,5.2,20,i<n?'a':'n',1.5);
      return s+(n===0?L(2,40,46,8,'a'):'');
    },
    /* ---------- who: the speaker is always on the left ---------- */
    R(v){
      const me=(c)=>person(10,26,c,1)+(c==='a'?'':''), sp=speak(16,17);
      const third=(c,dress)=>person(38,26,c,.95,dress);
      const thing=(x,y,c='a')=>R(x-6,y-6,12,12,c,2);
      const own=(x)=>L(x,34,x,38,'a')+thing(x,42,'a').replace('height="12"','height="8"').replace(`y="36"`,'y="38"');
      const loop=(x)=>P(`M${x+8} 10 A10 10 0 1 1 ${x+9} 24`,'a')+P(`M${x+9} 24 l-5 -1 l3 -4 z`,'a',true);
      switch(v){
        case 'I':        return person(24,26,'a',1.2)+speak(31,15);
        case 'me':       return person(24,26,'a',1.2)+arrow(44,26,33,26);
        case 'you':      return person(10,26,'n')+sp+person(36,26,'a',1.1);
        case 'he':       return person(8,27,'n',.8)+person(22,27,'n',.8)+third('a',false);
        case 'him':      return person(8,27,'n',.8)+arrow(14,14,33,14)+third('a',false);
        case 'she':      return person(8,27,'n',.8)+person(22,27,'n',.8)+third('a',true);
        case 'her':      return person(8,27,'n',.8)+arrow(14,14,33,14)+third('a',true);
        case 'it':       return person(10,26,'n')+sp+thing(36,30);
        case 'we': case 'us': return person(14,26,'a',1)+person(32,26,'a',1)+(v==='us'?arrow(24,6,24,13):speak(20,17));
        case 'they': case 'them': return person(8,27,'n',.85)+sp+person(29,27,'a',.85)+person(41,27,'a',.85);
        case 'my': case 'mine':     return person(18,22,'a',1)+thing(36,34)+L(23,30,30,34,'a');
        case 'your': case 'yours':  return person(10,22,'n',.85)+person(26,22,'a',.9)+thing(40,36)+L(31,30,35,33,'a');
        case 'his':      return person(16,22,'a',1)+thing(36,34)+L(21,30,30,34,'a');
        case 'its':      return R(8,14,16,16,'a',2)+thing(36,36)+L(24,26,30,31,'a');
        case 'our':      return person(10,22,'a',.9)+person(24,22,'a',.9)+thing(39,36)+L(29,30,33,33,'a');
        case 'their':    return person(8,22,'a',.85)+person(21,22,'a',.85)+thing(38,36)+L(26,30,32,33,'a');
        case 'myself': case 'yourself': return person(20,28,'a',1.15)+loop(14);
        case 'this':     return person(8,26,'n',.95)+arrow(14,26,22,26)+thing(29,26);
        case 'these':    return person(8,26,'n',.95)+arrow(14,26,21,26)+thing(29,19)+thing(29,34)+thing(41,26);
        case 'that':     return person(8,26,'n',.95)+L(14,26,34,26,N,'2 3')+thing(41,26).replace(/width="12" height="12"/,'width="8" height="8"');
        case 'those':    return person(8,26,'n',.95)+L(14,26,30,26,N,'2 3')+R(34,18,7,7,'a',2)+R(34,30,7,7,'a',2)+R(41,24,6,6,'a',2);
        case 'here':     return person(20,22,'n',1.05)+`<ellipse cx="20" cy="40" rx="11" ry="3.5" class="af"/>`;
        case 'there':    return person(8,24,'n',.95)+L(14,30,36,38,N,'2 3')+`<ellipse cx="40" cy="40" rx="7" ry="2.5" class="af"/>`;
      }
      return '';
    },
    /* ---------- how many: ten dots ---------- */
    Q(v){
      const dots=(n,hollowAll=false)=>{let s='';for(let i=0;i<10;i++){const x=8+(i%5)*8,y=i<5?17:31;s+=C(x,y,3.2,!hollowAll&&i<n?'a':'n')}return s};
      const bars=(l,r)=>R(10,44-l,10,l,'n',1.5)+R(28,44-r,10,r,'a',1.5);
      const q=T(24,24,'?',22);
      switch(v){
        case 'all': case 'everything': case 'everyone': case 'everybody': case 'every': return dots(10);
        case 'most': return dots(8);
        case 'many': case 'much': case 'lot': return dots(7);
        case 'some': return dots(4);
        case 'few': return dots(2);
        case 'something': case 'someone': case 'somebody': return dots(1);
        case 'almost': case 'nearly': return dots(9);
        case 'nothing': case 'nobody': return dots(0)+L(4,42,44,6,'a');
        case 'any': case 'anything': case 'anyone': return dots(0,true)+R(16,12,16,24,'s',4)+q;
        case 'more': return bars(14,30)+arrow(24,10,24,4).replace(/class="as"/,'class="as"');
        case 'less': return bars(30,14);
        case 'enough': return glass(.6,true);
        case 'each': {let s='';for(let i=0;i<4;i++){s+=C(9+i*10,20,3.6)+P(`M${6+i*10} 32 l2.5 2.5 l5 -5.5`,'a')}return s}
        case 'both': return C(15,24,8)+C(33,24,8);
        case 'other': return C(15,24,8,'n')+C(33,24,8);
        case 'another': return C(13,24,7,'n')+C(33,24,8)+T(23,24,'+',12,'n');
        case 'half': return C(24,24,16,'n')+P('M24 8 A16 16 0 0 0 24 40 Z',A,true);
        case 'whole': return C(24,24,16);
      }
      return '';
    },
    /* ---------- numbers ---------- */
    N(v){const sz=v.length<=1?30:v.length===2?24:v.length<=3?19:15;return T(24,25,v,sz)},
    /* ---------- days and months ---------- */
    D(v){const n=+v;let s='';for(let i=1;i<=7;i++)s+=R(2.5+(i-1)*6.3,16,5.2,16,i===n?'a':(i>5?'s':'n'),1.5);
      return s+L(2.5,10,45.5,10)},
    M(v){const n=+v;let s='';for(let i=1;i<=12;i++){const c=(i-1)%4,r=Math.floor((i-1)/4);s+=R(5+c*10,8+r*11,8,8.5,i===n?'a':'n',1.5)}return s},
    /* ---------- colour swatch ---------- */
    C(v){return `<circle cx="24" cy="24" r="15" fill="${v}" class="sw"/>`},
    /* ---------- size and shape ---------- */
    S(v){
      switch(v){
        case 'big': case 'large': return C(10,34,4.5,'n')+C(31,26,13);
        case 'small':  return C(14,26,13,'n')+C(38,34,5);
        case 'huge':   return C(24,24,20)+C(8,42,2.5,'n');
        case 'tiny':   return C(16,26,12,'n')+C(39,35,2.6);
        case 'long':   return R(5,12,14,6,'n',2)+R(5,28,38,6,'a',2);
        case 'short':  return R(5,12,38,6,'n',2)+R(5,28,14,6,'a',2);
        case 'tall':   return L(4,44,44,44)+person(14,33,'n',.8)+person(32,26,'a',1.45);
        case 'high':   return L(4,44,44,44)+L(10,44,10,10,N,'2 3')+C(24,10,5.5);
        case 'low':    return L(4,44,44,44)+L(10,44,10,10,N,'2 3')+C(24,38,5.5);
        case 'wide':   return R(4,14,10,26,'n',2)+R(18,14,26,26,'a',2);
        case 'narrow': return R(4,14,26,26,'n',2)+R(36,14,7,26,'a',2);
        case 'deep':   return P('M6 10 H16 V42 H32 V10 H42')+arrow(24,14,24,38);
        case 'thick':  return R(4,12,40,3,'n',1)+R(4,24,40,14,'a',2);
        case 'thin':   return R(4,12,40,14,'n',2)+R(4,34,40,3,'a',1);
        case 'fat':    return person(12,28,'n',.9)+C(33,17,4.5)+`<ellipse cx="33" cy="32" rx="11" ry="10" class="af"/>`;
        case 'full':   return glass(1,false);
        case 'empty':  return glass(0,false);
      }
      return '';
    },
    /* ---------- parts of a thing ---------- */
    B(v){
      const box=R(9,9,30,30);
      switch(v){
        case 'top':    return box+R(9,9,30,9,'a',3);
        case 'bottom': return box+R(9,30,30,9,'a',3);
        case 'middle': return box+R(18,18,12,12,'a',2);
        case 'side':   return box+R(9,9,9,30,'a',3);
        case 'front':  return P('M9 18 L18 9 H42 V33 L33 42')+L(33,18,42,9)+R(9,18,24,24,'a',2);
        case 'floor':  return P('M6 22 L24 6 L42 22 V42 H6 Z')+R(7,36,34,6,'a',1);
      }
      return '';
    }
  };
  return function(code){
    const i=code.indexOf(':'),t=code.slice(0,i),v=code.slice(i+1);
    const body=tpl[t]?tpl[t](v):'';
    if(!body)return '';
    return `<svg class="pg-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${body}</svg>`;
  };
})();

const PICTO={"adult|n":"🧑","body|n":"🧍","hair|n":"💇","ill|adj":"🤒","food|n":"🍽️","taste|n":"😋","take off|phr":"🛫","count|v":"🔢","piece|n":"🧩","group|n":"👥","minute|n":"⏱️","rainy|adj":"🌧️","cloudy|adj":"☁️","grass|n":"🌱","hill|n":"⛰️","river|n":"🏞️","air|n":"🌬️","town|n":"🏘️","centre|n":"🎯","country|n":"🗺️","foreign|adj":"🌐","border|n":"🛂","luggage|n":"🧳","worker|n":"👷","officer|n":"👮","writer|n":"✍️","business|n":"📊","skill|n":"🛠️","test|n":"📝","art|n":"🎨","teach|v":"🧑‍🏫","understand|v":"💡","education|n":"🎓","cost|v":"🏷️","look|v":"👀","say|v":"💬","hate|v":"😠","close|v":"🔒","begin|v":"🏁","check|v":"✔️","compare|v":"⚖️","depend|v":"🔗","improve|v":"📈","produce|v":"🏭","shout|v":"📢","worry|v":"😟","care|v":"🤗","remove|v":"🗑️","heavy|adj":"🏋️","wonderful|adj":"🤩","fantastic|adj":"🎉","funny|adj":"😂","wrong|adj":"❌","true|adj":"✅","impossible|adj":"🚫","traditional|adj":"🏺","perfect|adj":"💯","weak|adj":"🥀","scared|adj":"😨","bored|adj":"🥱","clever|adj":"🦉","smile|n":"😊","love|n":"❤️","novel|n":"📕","very|adv":"‼️","well|adv":"👍","badly|adv":"👎","problem|n":"⚠️","form|n":"📋","fact|n":"📌","culture|n":"🎭","government|n":"🏛️","level|n":"📶","chance|n":"🎲","help|n":"🆘","service|n":"🛎️","action|n":"🎬","success|n":"🏆","voice|n":"🗣️","silence|n":"🤫","material|n":"🧵","mind|n":"🧠","thought|n":"💭","research|n":"🔬","project|n":"📁","paint|n":"🖌️","point|n":"📍","painter|n":"🧑‍🎨","photographer|n":"📸","platform|n":"🚉","wild|adj":"🐺","tourist office|n":"ℹ️","statue|n":"🗽","exchange rate|n":"💱","peaceful|adj":"🕊️","children|n":"👧👦","son|n":"👪➡️👦","daughter|n":"👪➡️👧","brother|n":"👦👦","sister|n":"👧👧","husband|n":"💍🤵","wife|n":"💍👰","friend|n":"🙂🤝🙂","boyfriend|n":"❤️👨","girlfriend|n":"❤️👩","neighbour|n":"🏠👋🏠","guest|n":"🙋🚪","age|n":"🎂🔢","married|adj":"💍👫","single|adj":"1️⃣🧍","teenager|n":"🛹🧑","member|n":"👥➕🧍","relationship|n":"👫💬","generation|n":"👴👨👦","skin|n":"🖐️🧴","health|n":"💪❤️","healthy|adj":"🥗💪","hurt|v":"🤕💥","nurse|n":"👩‍⚕️💉","dentist|n":"🦷👩‍⚕️","fever|n":"🤒🌡️","headache|n":"🧠💢","wake|v":"⏰😳","rest|n":"🛋️😌","die|v":"⚰️","dead|adj":"💀","alive|adj":"💓","born|adj":"👶🎂","fruit|n":"🍇🍎","sugar|n":"🍬🥄","lunch|n":"🕛🍽️","dinner|n":"🌙🍽️","meal|n":"🍲🍽️","dish|n":"🍛🍽️","menu|n":"📋🍽️","cafe|n":"☕🪑","hungry|adj":"🍽️😩","thirsty|adj":"💧😩","flat|n":"🏢🔑","room|n":"🛋️🚪","kitchen|n":"🍳🔪","bedroom|n":"🛏️🚪","roof|n":"🏠⬆️","stairs|n":"🪜","table|n":"🍽️🪑","desk|n":"🖥️🪑","fridge|n":"🧊🚪","cooker|n":"🍳🔥","furniture|n":"🛋️🪑🛏️","rent|n":"🏠💶","dirty|adj":"🧦🤢","live|v":"🏠🧍","stay|v":"🏨🛏️","clothes|n":"👕👖","wear|v":"👕🧍","put on|phr":"🧥⬇️🧍","fashion|n":"👗✨","animal|n":"🐾","pet|n":"🐕🏠","zoo|n":"🦒🎟️","shape|n":"🔺🟦⚪","pair|n":"🧦🧦","total|adj":"🧮","amount|n":"⚖️📦","part|n":"🍕✂️","hour|n":"🕐","moment|n":"⚡⏱️","day|n":"🌅🌇","week|n":"7️⃣📅","month|n":"📆","year|n":"🗓️","afternoon|n":"🕒☀️","weekend|n":"🛋️📅","season|n":"🌸☀️🍂❄️","when|adv":"🕐❓","century|n":"💯🗓️","again|adv":"↩️🔁","warm|adj":"🌡️🙂","cool|adj":"😎","lake|n":"💧🏞️","environment|n":"🌍🌿","street|n":"🏠🛣️🏠","corner|n":"📐","market|n":"🍅🧺","park|n":"🌳🪑","office|n":"🏢💼","drive|v":"🚗🧑","fly|v":"✈️⬆️","trip|n":"🧳🗺️","journey|n":"🛤️🧳","visit|v":"🏠🚶","arrive|v":"🚶➡️🏠","leave|v":"🏠➡️🚶","return|v":"🔁🏠","miss|v":"🚌💨😩","reservation|n":"📅✅","abroad|adv":"🌍✈️","language|n":"🗣️🌍","capital|n":"🏛️⭐","guide|n":"🧭🧑","job|n":"💼🧑","company|n":"🏢👥","boss|n":"👔⭐","manager|n":"👔📋","driver|n":"🚕🧑","waiter|n":"🍽️🤵","lawyer|n":"⚖️👔","salary|n":"💶📅","career|n":"📈💼","meeting|n":"👥🗓️","interview|n":"🤝💼","customer|n":"🛒🧑","colleague|n":"🧑‍💼🧑‍💼","experience|n":"🧠⭐","earn|v":"💼➡️💶","employ|v":"🤝👷","class|n":"🧑‍🏫👥","lesson|n":"📖🧑‍🏫","course|n":"📚🗓️","homework|n":"📝🏠","answer|n":"💬✅","example|n":"🔍📝","sentence|n":"🔤🔤🔤","subject|n":"📚🔬","learn|v":"🧠📚","study|v":"📖✏️","know|v":"🧠✅","remember|v":"🧠💭","forget|v":"🧠❓","practise|v":"🔁🏋️","explain|v":"🗣️💡","pass|v":"📝✅","fail|v":"📝❌","knowledge|n":"📚💡","sell|v":"🛍️➡️💶","save|v":"💰⬇️🏦","cheap|adj":"🏷️⬇️","change|n":"🪙↩️","size|n":"📏👕","sale|n":"🏷️📉","order|v":"📝🍽️","choose|v":"🤔👉","afford|v":"💶✅","poor|adj":"🪙😟","have|v":"🤲📦","do|v":"💪✅","make|v":"🔨✨","go|v":"🚶➡️","come|v":"⬅️🚶","get|v":"📦⬅️","give|v":"🎁➡️","bring|v":"📦🚶","put|v":"📦⬇️","keep|v":"🔒📦","carry|v":"🧍📦","hear|v":"👂🔊","tell|v":"🗣️👂","talk|v":"🗣️💬","ask|v":"🙋❓","believe|v":"🙏✨","feel|v":"🤲❤️","want|v":"🤲✨","need|v":"❗🤲","prefer|v":"⭐👉","try|v":"💪🎯","use|v":"🔧👆","lose|v":"🔍❓","lie|v":"🛌 🤥","fall|v":"🤸⬇️","show|v":"👉👀","move|v":"📦➡️🏠","become|v":"🐛➡️🦋","happen|v":"💥❗","seem|v":"🤔👀","let|v":"🟢👉","allow|v":"✅🚪","agree|v":"👍🤝","decide|v":"🤔✅","plan|v":"🗺️📝","prepare|v":"🧑‍🍳🥕","break|v":"🍽️💥","pull|v":"⬅️🤲","push|v":"🤲➡️","catch|v":"🧤⚾","kill|v":"🗡️💀","describe|v":"🗣️🖼️","discuss|v":"🗣️🗣️","mean|v":"📖❓","include|v":"➕📦","belong|v":"🏷️🧑","develop|v":"🌱➡️🌳","increase|v":"⬆️📈","reduce|v":"⬇️📉","create|v":"✨🔨","enjoy|v":"😊🎶","fill|v":"🥛⬆️","follow|v":"👣➡️","lead|v":"🚩🚶","join|v":"➕👥","borrow|v":"📚⬅️","lend|v":"📚➡️","pick|v":"🍎🤏","reach|v":"🏁✋","reply|v":"↩️💬","report|v":"📄🗣️","rise|v":"🌅⬆️","share|v":"🍕🤝","shut|v":"🚪🔒","spell|v":"🔤🗣️","suggest|v":"💡👉","offer|v":"🤲🎁","support|v":"🤝💪","expect|v":"⏳👀","imagine|v":"💭🌈","notice|v":"👀❗","recognise|v":"👀💡","complain|v":"😤💬","arrange|v":"📋✅","manage|v":"🎛️✅","sound|v":"🔊","old|adj":"👴⌛","young|adj":"🌱🧒","fast|adj":"🏃💨","quick|adj":"⏱️⚡","difficult|adj":"😓🧗","hard|adj":"🧱😓","soft|adj":"☁️🧸","beautiful|adj":"🌹✨","pretty|adj":"💐✨","ugly|adj":"👹","nice|adj":"🙂👍","interesting|adj":"🤔✨","famous|adj":"🌟📸","popular|adj":"👥❤️","special|adj":"✨","different|adj":"🍎🍐","same|adj":"🍎🍎","similar|adj":"🍎🍏","false|adj":"❌🤥","correct|adj":"🎯✅","possible|adj":"👍❓","necessary|adj":"🔑❗","open|adj":"🔓✅","closed|adj":"⛔🚪","busy|adj":"📞📋","noisy|adj":"🔊📢","safe|adj":"🛡️🙂","ready|adj":"✅🏁","real|adj":"💎✅","main|adj":"🥇","simple|adj":"🔘","clear|adj":"🔍✨","modern|adj":"📱✨","local|adj":"📍🏘️","international|adj":"🌍🤝","national|adj":"🏛️🚩","usual|adj":"📅🔁","wet|adj":"💧👕","dry|adj":"☀️👕","fresh|adj":"🥬✨","own|adj":"🔑🏠","fine|adj":"🌤️🙂","excellent|adj":"🏆⭐","awful|adj":"😖","proud|adj":"🏅😊","lonely|adj":"🧍🌧️","friendly|adj":"😊🤝","polite|adj":"🎩🙂","rude|adj":"🤬","intelligent|adj":"🧠💡","stupid|adj":"🤦","brave|adj":"🛡️😤","careful|adj":"⚠️👀","patient|adj":"⏳😌","feeling|n":"💭❤️","fear|n":"👻😨","hope|n":"🌈🤞","mood|n":"🙂😐☹️","hobby|n":"🎨🎸","team|n":"👥⚽","concert|n":"🎤🎶","story|n":"📖✨","magazine|n":"📰✨","club|n":"🎶🕺","mobile|adj":"📱🚶","website|n":"🌐🖥️","online|adj":"📶🌐","conversation|n":"💬💬","who|pron":"🧑❓","what|pron":"📦❓","which|pron":"🍎🍐❓","where|adv":"📍❓","why|adv":"❓🤔","how|adv":"⚙️❓","whose|pron":"👜❓","somewhere|adv":"📍❔","everywhere|adv":"📍📍📍","nowhere|adv":"🚫📍","and|conj":"🍎➕🍐","or|conj":"🍎❓🍐","because|conj":"❓➡️💡","neither|det":"🚫🍎🚫🍐","only|adv":"☝️1️⃣","really|adv":"❗✅","alone|adv":"🧍🏝️","perhaps|adv":"🤷❓","probably|adv":"👍🤷","of course|adv":"🙂✅","quickly|adv":"🏃⚡","carefully|adv":"⚠️🤲","easily|adv":"👌✨","especially|adv":"⭐👉","exactly|adv":"📐✅","actually|adv":"💡❗","thing|n":"📦🔧","way|n":"🛤️➡️","reason|n":"❓💡","result|n":"📊✅","beginning|n":"🏁▶️","kind|n":"🔠","type|n":"🔠🔡","truth|n":"✅💬","life|n":"🌱❤️","death|n":"🪦","society|n":"👥🏙️","power|n":"💪⚡","choice|n":"👉🍎🍐","decision|n":"⚖️✅","opinion|n":"💬🤔","advice|n":"💡👂","situation|n":"📍❓","system|n":"⚙️⚙️","process|n":"➡️⚙️➡️","activity|n":"🏃🎨","event|n":"📅🎉","interest|n":"👀✨","difference|n":"🍎↔️🍐","rule|n":"📏📋","noise|n":"🔊💥","plastic|n":"🧴","object|n":"🔷","height|n":"📏⬆️","speed|n":"💨⏱️","area|n":"🗺️📍","memory|n":"📸💭","attention|n":"🎯👀","habit|n":"🔁📅","trouble|n":"😖⚠️","quality|n":"⭐⭐⭐","role|n":"🎭🧑","effect|n":"➡️💥","cause|n":"❓➡️💥","article|n":"📰📝","gate|n":"🚧","fence|n":"🪵🪵","neighbourhood|n":"🏘️🏘️","shelf|n":"🗄️📚","blanket|n":"🛏️🧶","pillow|n":"🛏️☁️","tidy|adj":"🧹✨","iron|n":"👔♨️","hang|v":"🧥🪝","dust|n":"🌫️🧹","jam|n":"🍓🍯","beef|n":"🐄🥩","pork|n":"🐖🥩","recipe|n":"📜🍲","bake|v":"🍞🔥","boil|v":"♨️🍲","mix|v":"🥣🥄","pour|v":"🥛⬇️","slice|n":"🍞🔪","kilo|n":"⚖️ 1 kg","litre|n":"🥛 1 l","metre|n":"📏 1 m","tip|n":"💶🙂","queue|n":"🧍🧍🧍","crowd|n":"👥👥","delay|n":"⏰⚠️","coast|n":"🏖️🌊","cough|n":"😷💨","appointment|n":"📅🩺","journalist|n":"📰✍️","secretary|n":"🧑‍💼📞","cleaner|n":"🧹🧑","musician|n":"🎸🧑","actor|n":"🎬🧑","uniform|n":"👔🎖️","walk|n":"🚶🌳","warn|v":"⚠️📢","prove|v":"🔍✅","competition|n":"🏁🏆","score|n":"🔢⚽","sight|n":"👀🏰","guided tour|n":"🚩👥","tour guide|n":"🚩🧑","excursion|n":"🚌🏞️","guest house|n":"🏡🛏️","receptionist|n":"🛎️🧑","single room|n":"1️⃣🛏️","double room|n":"2️⃣🛏️","check in|phr":"🏨✅","check out|phr":"🧳🚪","balcony|n":"🏢🌇","brochure|n":"📄🗺️","exit|n":"🚪➡️","old town|n":"🏰🏘️","backpacker|n":"🎒🚶","check-in desk|n":"✈️🧾","terminal|n":"🛫🏢","visa|n":"🛂📄","travel agency|n":"🏢✈️","package holiday|n":"📦🏖️","return ticket|n":"🎫🔁","single ticket|n":"🎫➡️","rush hour|n":"🚗🚗🕗","crowded|adj":"🚇👥","breathtaking|adj":"😮🏔️","valley|n":"⛰️🏞️⛰️","cave|n":"🕳️⛰️","lost property|n":"🧳❓","public|adj":"👥🏛️","private|adj":"🔒🏠","for|prep":"🎁➡️🧑","not|adv":"🚫","also|adv":"➕","case|n":"💼❓","in|prep":"@P:in","on|prep":"@P:on","under|prep":"@P:under","above|prep":"@P:above","over|prep":"@P:over","below|prep":"@P:below","behind|prep":"@P:behind","in front of|prep":"@P:front","next to|prep":"@P:next","between|prep":"@P:between","near|prep":"@P:near","far|adv":"@P:far","opposite|prep":"@P:opposite","around|prep":"@P:around","through|prep":"@P:through","into|prep":"@P:into","out of|prep":"@P:outof","across|prep":"@P:across","along|prep":"@P:along","among|prep":"@P:among","towards|prep":"@P:towards","to|prep":"@P:to","from|prep":"@P:from","up|adv":"@P:up","down|adv":"@P:down","inside|adv":"@P:in","outside|adv":"@P:outside","against|prep":"@P:against","with|prep":"@P:with","without|prep":"@P:without","at|prep":"@P:at","away|adv":"@P:away","by|prep":"@P:next","yesterday|adv":"@T:yesterday","today|adv":"@T:today","tomorrow|adv":"@T:tomorrow","now|adv":"@T:now","past|n":"@T:past","future|n":"@T:future","before|prep":"@T:before","after|prep":"@T:after","during|prep":"@T:during","until|prep":"@T:until","since|prep":"@T:since","ago|adv":"@T:ago","soon|adv":"@T:soon","already|adv":"@T:already","yet|adv":"@T:yet","still|adv":"@T:still","then|adv":"@T:then","early|adv":"@T:early","late|adj":"@T:late","recently|adv":"@T:recently","finally|adv":"@T:finally","suddenly|adv":"@T:suddenly","immediately|adv":"@T:immediately","while|conj":"@T:while","just|adv":"@T:recently","always|adv":"@F:7","usually|adv":"@F:5","often|adv":"@F:4","sometimes|adv":"@F:2","never|adv":"@F:0","once|adv":"@F:1","I|pron":"@R:I","you|pron":"@R:you","he|pron":"@R:he","she|pron":"@R:she","it|pron":"@R:it","we|pron":"@R:we","they|pron":"@R:they","me|pron":"@R:me","him|pron":"@R:him","her|pron":"@R:her","us|pron":"@R:us","them|pron":"@R:them","my|det":"@R:my","your|det":"@R:your","his|det":"@R:his","its|det":"@R:its","our|det":"@R:our","their|det":"@R:their","mine|pron":"@R:mine","yours|pron":"@R:yours","myself|pron":"@R:myself","yourself|pron":"@R:yourself","this|det":"@R:this","that|det":"@R:that","these|det":"@R:these","those|det":"@R:those","here|adv":"@R:here","there|adv":"@R:there","all|det":"@Q:all","most|det":"@Q:most","many|det":"@Q:many","much|det":"@Q:much","some|det":"@Q:some","few|det":"@Q:few","less|det":"@Q:less","more|det":"@Q:more","enough|det":"@Q:enough","every|det":"@Q:every","each|det":"@Q:each","both|det":"@Q:both","other|det":"@Q:other","another|det":"@Q:another","any|det":"@Q:any","half|n":"@Q:half","lot|n":"@Q:lot","whole|adj":"@Q:whole","almost|adv":"@Q:almost","nearly|adv":"@Q:nearly","nothing|pron":"@Q:nothing","everything|pron":"@Q:everything","something|pron":"@Q:something","anything|pron":"@Q:anything","nobody|pron":"@Q:nobody","everyone|pron":"@Q:everyone","everybody|pron":"@Q:everybody","someone|pron":"@Q:someone","somebody|pron":"@Q:somebody","anyone|pron":"@Q:anyone","four|num":"@N:4","five|num":"@N:5","six|num":"@N:6","seven|num":"@N:7","eight|num":"@N:8","nine|num":"@N:9","eleven|num":"@N:11","twelve|num":"@N:12","twenty|num":"@N:20","thirty|num":"@N:30","thousand|num":"@N:1000","million|num":"@N:1M","Monday|n":"@D:1","Tuesday|n":"@D:2","Wednesday|n":"@D:3","Thursday|n":"@D:4","Friday|n":"@D:5","Saturday|n":"@D:6","Sunday|n":"@D:7","January|n":"@M:1","grey|adj":"@C:#9AA0A6","pink|adj":"@C:#F4A6C1","big|adj":"@S:big","small|adj":"@S:small","large|adj":"@S:large","long|adj":"@S:long","short|adj":"@S:short","tall|adj":"@S:tall","high|adj":"@S:high","low|adj":"@S:low","wide|adj":"@S:wide","narrow|adj":"@S:narrow","deep|adj":"@S:deep","thick|adj":"@S:thick","thin|adj":"@S:thin","fat|adj":"@S:fat","huge|adj":"@S:huge","tiny|adj":"@S:tiny","full|adj":"@S:full","empty|adj":"@S:empty","top|n":"@B:top","bottom|n":"@B:bottom","middle|n":"@B:middle","side|n":"@B:side","front|n":"@B:front","floor|n":"@B:floor"};
/* the small pictures of the core words: DATA.WPIC (pic/w/). wp(v) = [file, clear at small size, words seen in it too].
   When a picture cannot be loaded (offline, not saved yet) the emoji, the pictogram or the Bulgarian word stands in its place */
const wp=v=>v&&DATA.WPIC?DATA.WPIC[v.en+'|'+v.pos]:null;
function wImg(v,cls){
  const e=document.createElement('img');e.className='wph'+(cls?' '+cls:'');e.alt='';e.decoding='async';e.draggable=false;e.width=400;e.height=478;
  e.addEventListener('error',()=>{const t=picEm(v)||Object.assign(document.createElement('span'),{className:'wpt',textContent:v.bg});e.replaceWith(t)});
  e.src='pic/w/'+wp(v)[0]+'.webp';return e;
}
/* big places (cards, lessons) show the picture first; the thin list rows keep the emoji */
function picOf(v,big){
  if(!v)return null;
  const w=wp(v);if(w&&big)return wImg(v);
  return picEm(v)||(w?wImg(v,'sm'):null);
}
function picEm(v){
  if(v.em)return document.createTextNode(v.em);
  const p=PICTO[v.en+'|'+v.pos];if(!p)return null;
  const sp=document.createElement('span');
  if(p[0]==='@'){sp.className='pgd';sp.innerHTML=pictoSVG(p.slice(1))}
  else{let n=2;try{n=[...new Intl.Segmenter().segment(p)].filter(x=>x.segment.trim()).length}catch(e){}
    sp.className='pgc'+(n>=4?' n4':n>=3?' n3':'');sp.textContent=p}
  return sp;
}
;
const LV=['1','2'];
const $=s=>document.querySelector(s);
function h(tag,a,...kids){const e=document.createElement(tag);if(a)for(const k in a){const v=a[k];if(v==null||v===false)continue;if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='html')e.innerHTML=v;else e.setAttribute(k,v===true?'':v)}for(const c of kids.flat()){if(c==null||c===false)continue;e.append(c.nodeType?c:document.createTextNode(c))}return e}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sample=(a,n)=>shuffle(a).slice(0,n);
const norm=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'').trim();
/* ---------- state ---------- */
const KEY='english1200-v1';
const DEF=()=>({lvl:'all',cum:true,tab:'pics',xp:0,streak:0,best:0,w:{},miss:{},dlg:{},opt:{},log:[],days:{},sr:{},run:{},goal:20,bestDays:0,ts:0,frz:{},badges:{},redo:{},fzb:0,fzw:{},lw:{}});
let S=DEF();
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s)S=Object.assign(S,s)}catch(e){}
S.lvl='all';S.cum=true;   // one single level: everything is always on
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
/* dates: local calendar days */
const pad=n=>String(n).padStart(2,'0');
const dstr=(t=new Date())=>`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
const dnum=s=>{const [y,m,d]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5)};
const today=()=>dstr();const tnum=()=>dnum(today());
/* saving: progress is kept in this browser's storage; „Резервно копие" exports it to a file */
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function flush(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flush()});
window.addEventListener('pagehide',flush);
const okLv=()=>true;   // one single level
const V=DATA.V.map(v=>({en:v[0],bg:v[1],pos:v[2],l:v[3],em:v[4],t:v[5]}));
/* v.ph: has a picture that is clear at small size · v.g: can be shown in the picture games (picture or emoji) */
V.forEach(v=>{const w=wp(v);v.ph=!!(w&&w[1]);v.g=v.ph||!!v.em});
/* the number of different words (a word with two meanings, like „watch", is one word) */
/* the course's goal: the 1,200 core words (DATA.CORE). V keeps every word for the road; VC is the core */
const CORE=new Set(DATA.CORE||V.map(v=>v.en)),VC=V.filter(v=>CORE.has(v.en));
const NWORDS=new Set(VC.map(v=>v.en)).size;
const byEn={};V.forEach(v=>{(byEn[v.en]=byEn[v.en]||[]).push(v)});
/* two words "clash" when one could be a right answer for the other: they share a Bulgarian meaning
   (болен → ill / sick, карта → map / card) or are listed as synonyms. Clashing words are never offered
   as wrong options for each other, and either one is accepted when typed. */
const SENSES=new Map();
const sensesOf=w=>{if(SENSES.has(w))return SENSES.get(w);const set=new Set();(byEn[w]||[]).forEach(v=>String(v.bg).split(/[;,]/).forEach(x=>{x=x.replace(/\(.*?\)/g,'').trim().toLowerCase();if(x)set.add(x)}));SENSES.set(w,set);return set};
const SYN=new Map();try{(DATA.S.syn||[]).forEach(([a,b])=>{[[a,b],[b,a]].forEach(([x,y])=>{if(!SYN.has(x))SYN.set(x,new Set());SYN.get(x).add(y)})})}catch(e){}
function clash(a,b){
  if(a===b)return true;if(SYN.has(a)&&SYN.get(a).has(b))return true;
  const A=sensesOf(a),B=sensesOf(b);for(const x of A)if(B.has(x))return true;return false;
}
/* two words whose pictures must not stand in one task: the same picture or emoji, one is also seen in the picture of the other, or clashing words */
const picKey=v=>v.ph?'#'+wp(v)[0]:v.em;
const wSees=(a,b)=>a.ph&&wp(a)[2].split('|').includes(b.en);
const picClash=(a,b)=>a.en===b.en||picKey(a)===picKey(b)||(!!a.em&&a.em===b.em)||wSees(a,b)||wSees(b,a)||clash(a.en,b.en);
/* up to n words from cand whose pictures go together (and with those in „with") */
function picPick(cand,n,withs){
  const out=[];for(const v of shuffle(cand)){if(out.length>=n)break;if([...(withs||[]),...out].some(x=>picClash(x,v)))continue;out.push(v)}
  return out;
}
/* a board of n: all pictures or all emoji when there are enough of them, else mixed */
function picBoard(cand,n,ph){
  const a=picPick(cand.filter(v=>v.ph===ph),n);if(a.length>=n)return a;
  const b=picPick(cand.filter(v=>v.ph!==ph),n);if(b.length>=n)return b;
  return picPick(cand,n);
}
const gamePic=v=>v.ph?wImg(v):document.createTextNode(v.em||'');
/* a board of given words: a picture that shows another word of the board too gives way to the emoji */
function boardPic(v,all){return v.ph&&v.em&&all.some(x=>x!==v&&(wSees(v,x)||(x.ph&&wp(x)[0]===wp(v)[0])))?document.createTextNode(v.em):gamePic(v)}
/* stricter: words with exactly the same translation, or listed synonyms – accepted as right answers when typed */
const altsOf=w=>{const b=(byEn[w]||[]).map(v=>v.bg);return [...new Set(V.filter(v=>v.en!==w&&(b.includes(v.bg)||(SYN.has(w)&&SYN.get(w).has(v.en)))).map(v=>v.en))]};
const bgOf=w=>(byEn[w]&&byEn[w][0].bg)||DATA.GL[w]||'';
const IX=a=>new Map(a.map((x,i)=>[x,i]));
const FIX=IX(DATA.F),TRIX=IX(DATA.TR),MIX=IX(DATA.M),WIX=IX(DATA.W);
/* ---------- mistakes & spaced review ----------
   keys: an English word, or "§" + type + reference for whole tasks:
   §F12 fill-in · §W3|1 word form · §Y<a|b|lv|syn> synonym · §T5 transformation · §M7 long sentence
   §G<id> dialogue · §K<case>|<q> detective question · §O<trip>|<step> tourist task
   §ZT|ZG|ZA<i> drills.js · §SO<i>, §SG<i>|<j> syntax.js · §J<lesson>|<i> sentence of a grammar lesson · §C<tense>:<verb> verb table
   §H<topic> a whole grammar topic (gram.js; only on the review ladder, never among the mistakes) */
/* review ladder in days. A wrong answer starts the ladder again from 1 day. A new word answered
   right for the first time also gets on the ladder, so every word you meet comes back until it sticks.
   After the 90-day step the item is retired. */
const IV=[1,3,7,16,35,90];
function srMark(k,ok){
  const tn=tnum();const r=S.sr[k];
  if(!ok){S.miss[k]=(S.miss[k]||0)+1;S.sr[k]={b:0,due:tn+1,ok:0};return}
  if(!r){if(!k.startsWith('§')&&byEn[k])S.sr[k]={b:0,due:tn+IV[0],ok:tn};return}
  if(S.miss[k]&&r.ok&&r.ok!==tn)delete S.miss[k];   // right on two different days → off the list
  if(r.due<=tn){
    if((r.b||0)>=IV.length-1){if(!S.miss[k]){delete S.sr[k];return}}   // passed the 90-day review → done
    else r.b=(r.b||0)+1;
  }
  r.ok=tn;r.due=tn+IV[r.b||0];
}
function migrate(){
  for(const k of Object.keys(S.miss)){
    if(!k.startsWith('§')||/^§(F\d+|W\d+\|\d+|Y.+|T\d+|M\d+|G\S+|K.+\|\d+|O.+\|\d+|L.+|B[sme].+|Z[TGA]\d+|SO\d+|SG\d+\|\d+|J\w+\|\d+|C\w+:\w+)$/.test(k)&&!k.includes(' '))continue;
    const s=k.slice(1);let nk=null,i;
    if((i=DATA.F.findIndex(x=>x[2]===s))>=0)nk='§F'+i;
    else if((i=DATA.M.findIndex(x=>x[2]===s))>=0)nk='§M'+i;
    else if((i=DATA.TR.findIndex(x=>x[3]===s))>=0)nk='§T'+i;
    else DATA.W.some((f,fi)=>{const j=f.i.findIndex(it=>it[2]===s);if(j>=0){nk='§W'+fi+'|'+j;return true}return false});
    if(nk)S.miss[nk]=(S.miss[nk]||0)+S.miss[k];
    delete S.miss[k];
  }
  const tn=tnum();for(const k in S.miss)if(!S.sr[k])S.sr[k]={b:0,due:tn,ok:0};
  for(const k of ['log','days','sr','run','frz','badges','redo','fzw'])if(!S[k]||typeof S[k]!=='object')S[k]=DEF()[k];
  if(!Array.isArray(S.log))S.log=[];
  for(const k in S.sr){if((S.sr[k].b||0)>IV.length-1)S.sr[k].b=IV.length-1}
  /* v2 of the review ladder: words you already got right once (before every word went on the ladder) come back
     too – spread over three weeks, so the review list does not explode on the day of the update */
  if((S.srv||0)<2){let i=0;for(const w of Object.keys(S.w||{})){if((S.w[w]||0)>=1&&!S.sr[w]&&byEn[w]){S.sr[w]={b:1,due:tn+1+(i++%21),ok:0}}}S.srv=2}
  S.goal=goalTier(S.goal);applyFreeze();
  if(!S.badges||typeof S.badges!=='object')S.badges={};
  DATA.T.forEach((t,i)=>{if(!S.badges[i]){const ws=VC.filter(v=>v.t===i);if(ws.length&&ws.every(learnedW))S.badges[i]=today()}});
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
}
function rec(word,ok,key){
  const g0=S.goal||100,d0=S.days[today()]||0;
  sfx(ok?'ding':(IDKQ?'soft':'bonk'));
  if(ok){S.xp+=10;S.streak++;S.best=Math.max(S.best,S.streak)}else{S.streak=0}
  const t=today();S.days[t]=(S.days[t]||0)+1;
  const ds=Object.keys(S.days).sort();if(ds.length>150)ds.slice(0,ds.length-150).forEach(d=>delete S.days[d]);
  applyFreeze();S.bestDays=Math.max(S.bestDays||0,dayStreak());
  if(word)S.w[word]=Math.max(-3,Math.min(5,(S.w[word]||0)+(ok?1:-1)));
  const k=key||(word&&byEn[word]?word:null);
  if(k)srMark(k,ok);
  if(word&&ok)checkBadges(word);
  save();renderStats();
  if(d0<g0&&(S.days[today()]||0)>=g0)goalParty();
}
function itemMark(k,ok){srMark(k,ok);save()}
/* day streak: a frozen day keeps the streak alive but does not add to it */
const dkey=n=>{const t=new Date(n*864e5);return `${t.getUTCFullYear()}-${pad(t.getUTCMonth()+1)}-${pad(t.getUTCDate())}`};
const act=n=>!!(S.days&&S.days[dkey(n)]);
const frz=n=>!!(S.frz&&S.frz[dkey(n)]);
const wk=n=>Math.floor((n+3)/7);            // Monday-based week
const weekFree=w=>!Object.keys(S.frz||{}).some(d=>S.frz[d]===1&&wk(dnum(d))===w);
function applyFreeze(){
  if(!S.frz||typeof S.frz!=='object')S.frz={};
  if(!S.fzw||typeof S.fzw!=='object')S.fzw={};
  S.fzb=Math.max(0,+S.fzb||0);
  const tn=tnum();
  // earn: +1 banked freeze for every finished Monday–Sunday week played on all 7 days
  let got=0;
  for(let w=wk(tn)-1;w>=wk(tn)-22;w--){
    if(S.fzw[w])continue;let all=true;
    for(let d=w*7-3;d<=w*7+3;d++)if(!act(d)){all=false;break}
    if(all){S.fzw[w]=1;S.fzb++;got++}
  }
  if(got)setTimeout(()=>{try{toast(got===1?'❄️ +1 замразяване за пълна седмица (7 от 7 дни)':`❄️ +${got} замразявания за пълни седмици`);renderStats()}catch(e){}},400);
  // use: bridge the days missed since the last played (or frozen) day, if there are enough freezes
  const miss=[];let d=tn-1;
  while(miss.length<60&&!act(d)&&!frz(d)){miss.push(d);d--}
  let used=false;
  if(miss.length&&miss.length<60&&(act(d)||frz(d))){
    const plan=[];let bank=S.fzb;const wUsed=new Set();
    for(const m of miss.slice().reverse()){
      const w=wk(m);
      if(weekFree(w)&&!wUsed.has(w)){plan.push([m,1]);wUsed.add(w)}
      else if(bank>0){plan.push([m,2]);bank--}
      else{plan.length=0;break}
    }
    if(plan.length===miss.length){plan.forEach(([m,t])=>{S.frz[dkey(m)]=t});S.fzb=bank;used=true}
  }
  const ks=Object.keys(S.frz).sort();if(ks.length>60)ks.slice(0,ks.length-60).forEach(x=>delete S.frz[x]);
  const ws=Object.keys(S.fzw).map(Number).sort((a,b)=>a-b);if(ws.length>60)ws.slice(0,ws.length-60).forEach(x=>delete S.fzw[x]);
  return used||!!got;
}
function dayStreak(){
  let t=tnum();if(!act(t))t--;
  let n=0;while(act(t)||frz(t)){if(act(t))n++;t--}return n;
}
function renderStats(){
  const learned=Object.values(S.w).filter(x=>x>=2).length;
  const done=S.days[today()]||0,goal=S.goal||100;
  $('#stats').replaceChildren(
    h('span',{class:'stat'},'Точки ',h('strong',null,S.xp)),
    flameChip(),
    h('button',{class:'stat goalc'+(done>=goal?' hit':''),type:'button',title:'Дневна цел – сменете я в „Напредък"',onclick:()=>{S.tab='prog';save();renderTabs();renderPanel()}},
      ring(Math.min(1,done/goal),26,4),'Цел ',h('strong',null,done),' / '+goal),
    h('span',{class:'stat'},'Научени ',h('strong',null,learned),' / '+NWORDS),
    h('button',{class:'stat sfx'+(opt('sfx',true)?'':' off'),type:'button','aria-pressed':opt('sfx',true)?'true':'false',
      title:opt('sfx',true)?'Звукови ефекти: включени (английският глас не се влияе)':'Звукови ефекти: изключени (английският глас не се влияе)',
      'aria-label':'Звукови ефекти',onclick:()=>{setOpt('sfx',!opt('sfx',true));renderStats();if(opt('sfx',true))sfx('ding')}},opt('sfx',true)?'🔔':'🔕'));
}
/* ---------- session history ---------- */
const GNAME={trap:'Капани за българи',pics:'Думи и картинки',mix:'Смесена тренировка',cat:'Категории',det:'Детектив',tour:'Изгубеният турист',miss:'Преговор и грешки'};
function logSession(g,c,n,retry){
  const p=n?Math.round(100*c/n):0;
  S.log.push({d:today(),ts:Date.now(),g,c,n,p,l:S.lvl,r:retry?1:0});
  if(S.log.length>120)S.log=S.log.slice(-120);
  save();renderTabs();return p;
}
function lastOf(g){for(let i=S.log.length-1;i>=0;i--){const e=S.log[i];if(e.g===g&&!e.r)return e}return null}
function opt(k,d){return S.opt[k]===undefined?d:S.opt[k]}
function setOpt(k,v){S.opt[k]=v;save()}
/* the size setting zooms the page: getBoundingClientRect, innerWidth and pointer positions are in screen px, styles in page px. Divide by this */
function pageZoom(){const z=parseFloat(document.documentElement.style.getPropertyValue('--tz'))||1,b=document.body;
  /* older browsers measure in page px already */
  return z!==1&&b&&b.offsetWidth&&Math.abs(b.getBoundingClientRect().width/b.offsetWidth-1)<.03?1:z}
/* ---------- level bar ---------- */
function renderLevels(){const lb=$('#levels');if(lb){lb.replaceChildren();lb.hidden=true}}
/* ---------- tabs ---------- */
const TABS=[
  ['path','Първи стъпки'],['stories','Истории и диалози'],['pics','Думи и картинки'],['mix','Смесена тренировка'],['phr','Фрази за всеки ден'],['blitz','Match Madness'],['cat','Категории'],['det','Детектив'],['tour','Изгубеният турист'],['trap','Капани за българи'],['gram','Царски пищови'],['vocab','Речник'],['miss','Преговор и грешки'],['prog','Напредък']];
function dueKeys(){const tn=tnum();return Object.keys(S.sr).filter(k=>S.sr[k].due<=tn&&specOf(k)).sort((a,b)=>S.sr[a].due-S.sr[b].due)}
function tabNote(k){
  if(S.run&&S.run[k])return h('span',{class:'tn go'},S.run[k].retry&&S.redo&&S.redo[k]?'поправка на грешки':'незавършен рунд');
  if(S.redo&&S.redo[k]&&S.redo[k].length)return h('span',{class:'tn go'},`поправи ${S.redo[k].length} ${S.redo[k].length===1?'грешка':'грешки'}`);
  if(k==='miss'){const d=dueKeys(),n=d.length;if(!n)return null;const w=d.every(x=>!x.startsWith('§'));
    return h('span',{class:'tn go'},w?`${n} ${n===1?'дума чака':'думи чакат'}`:`${n} ${n===1?'задача чака':'задачи чакат'}`)}
  if(k==='map'){const b=Object.keys(S.badges||{}).length;return b?h('span',{class:'tn ok'},`🏅 ${b} / ${DATA.T.length}`):null}
  const e=lastOf(k);if(!e)return null;
  return h('span',{class:'tn'+(e.d===today()?' ok':'')},(e.d===today()?'✓ днес · ':'посл. ')+e.p+'%');
}
function renderTabs(){
  $('#tabs').replaceChildren(...TABS.map(([k,t],i)=>h('button',{class:'tab',role:'tab','aria-selected':S.tab===k?'true':'false',onclick:()=>{S.tab=k;save();renderTabs();renderPanel();const pn=$('#panel');if(pn.getBoundingClientRect().top<0){try{pn.scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}}},h('span',{class:'n'},String(i+1).padStart(2,'0')),h('span',{class:'t'},t),tabNote(k))));
  const tb=$('#tabs'),cur=tb.querySelector('[aria-selected="true"]');
  if(cur){const l=cur.offsetLeft-tb.offsetLeft-16;try{tb.scrollTo({left:Math.max(0,l),behavior:'smooth'})}catch(e){tb.scrollLeft=l}}
}
function head(title,sub,how){
  return [h('div',{class:'phead'},h('div',null,h('h2',null,title),h('p',null,sub))),how?h('div',{class:'how',html:how}):null].filter(Boolean);
}
function chipGroup(label,items,cur,on){
  return h('div',{class:'opts'},h('span',{class:'lbl'},label),h('div',{class:'chips'},items.map(([k,t])=>h('button',{class:'chip','aria-pressed':cur===k?'true':'false',onclick:()=>on(k)},t))));
}
function toggle(id,label,key,def,on){
  const cb=h('input',{type:'checkbox',id});cb.checked=opt(key,def);cb.addEventListener('change',()=>{setOpt(key,cb.checked);on&&on()});
  return h('label',{class:'chk',for:id},cb,label);
}
/* renderPanel is built in layers. Each part of the app adds one with panelLayer({pre,post,fin}):
   pre runs before the screen is drawn, newest layer first, and returns true if it drew the screen itself;
   then the base screen is drawn (renderPanelBase), then every post runs, oldest layer first.
   fin runs right before its layer's post, and also if drawing failed. */
const PANEL_LAYERS=[];
function panelLayer(l){PANEL_LAYERS.push(l)}
function renderPanel(){
  const L=PANEL_LAYERS;let stop=-1;
  for(let i=L.length-1;i>=0;i--){if(L[i].pre&&L[i].pre()===true){stop=i;break}}
  let i=stop+1;const finDone=new Set();
  try{
    if(stop<0)renderPanelBase();
    for(;i<L.length;i++){const l=L[i];if(l.fin){finDone.add(l);l.fin()}if(l.post)l.post()}
  }finally{
    for(let j=stop+1;j<L.length;j++){const l=L[j];if(l.fin&&!finDone.has(l)){try{l.fin()}catch(e){}}}
  }
}
function renderPanelBase(){
  ttsStop();const p=$('#panel');p.replaceChildren();
  if(S.tab==='map')S.tab='pics';   // the level map now lives inside tab 1
  if(['fill','fam','syn','trans','multi','mean','dlg','listen','cat'].includes(S.tab))S.tab='mix';
  (({trap:p=>window.gTrap(p),stories:p=>window.gStories(p),path:p=>window.gPath(p),road:p=>window.gRoad(p),boss:p=>window.gBoss(p),drill:p=>window.gDrill(p),phr:p=>window.gPhr(p),blitz:p=>window.gBlitz(p),album:p=>window.gAlbum(p),pics:gPicsMix,mix:gMixChain,cat:gCat,det:gDet,tour:gTour,gram:gGram,vocab:gVocab,miss:gMiss,prog:gProgPlus,map:gMap})[S.tab]||gPics)(p);
}
function renderAll(){renderStats();renderLevels();renderTabs();renderPanel()}
/* a bar shown when a saved round is picked up again */
function resumeBar(tab,onNew){
  const r=S.run[tab];if(!r)return null;
  const done=r.kind==='quiz'?(r.res||[]).filter(x=>x!=null).length:r.kind==='case'?(r.res||[]).length:(r.done||r.placed||[]).length;
  const total=r.kind==='quiz'?r.items.length:r.kind==='case'?r.total:(r.kind==='board'?r.words.length:r.words.length);
  const fix=r.retry&&S.redo&&S.redo[tab];
  return h('div',{class:'resume'},h('span',null,h('b',null,fix?'Поправяте грешките от последния рунд.':'Продължавате оттам, където спряхте.'),` Готови: ${done} от ${total}.`),
    h('button',{class:'btn alt',onclick:()=>{delete S.run[tab];save();renderTabs();onNew()}},fix?'Започни поправката отначало':'Започни нов рунд'));
}
/* ---------- generic matching board ---------- */
// left: [{id, node(el builder), ans(text shown when done), sub}], blocks: [{id,label,sub}]
function matchBoard(host,{left,blocks,pics,onDone,showSub,pre,errs0,onMatch,onErr}){
  let sel=null,armed=null,errors=errs0||0,done=0;
  const wrap=h('div',{class:'match'+(pics?'':' side')});
  const slots=h('div',{class:'slots'+(pics?' pics':'')});
  const pool=h('div',{class:'pool'});
  const bmap={};
  const fb=h('div',{class:'bar'},h('span',{id:'mstat'},`Съвпадения: 0 / ${left.length}`));
  function mark(slotEl,item,b){
    slotEl.classList.add('done');slotEl.classList.remove('ready');
    const ph=slotEl.querySelector('.ph');
    if(ph)ph.textContent=b.label;else{slotEl.append(h('span',{class:'ans'},b.label));}
    if(item.sub)slotEl.append(h('span',{class:'bg'},item.sub));
    b.el.disabled=true;b.el.classList.add('ok','gone');b.el.classList.remove('sel');
    done++;fb.firstChild.textContent=`Съвпадения: ${done} / ${left.length}`;
  }
  function place(slotEl,item,bid){
    if(slotEl.classList.contains('done'))return;
    const b=bmap[bid];if(!b)return;
    if(bid===item.id){
      mark(slotEl,item,b);onMatch&&onMatch(item.id,errors);
      rec(item.word,true);sel=null;clearReady();disarm();
      const nx=slots.querySelector('.slot:not(.done)');if(nx&&window.keepInView)window.keepInView(nx,pool);
      if(done===left.length)setTimeout(()=>onDone(errors),450);
    }else{
      errors++;onErr&&onErr(item.word,errors);rec(item.word,false);
      b.el.classList.add('bad');setTimeout(()=>b.el.classList.remove('bad'),400);
    }
  }
  function clearReady(){slots.querySelectorAll('.slot').forEach(s=>s.classList.remove('ready'))}
  /* row first: tap a row, then the word for it */
  function disarm(){if(armed){armed.s.classList.remove('armed');armed=null}pool.classList.remove('ready')}
  function arm(s,item){
    if(s.classList.contains('done'))return;
    if(armed&&armed.s===s){disarm();return}
    disarm();armed={s,item};s.classList.add('armed');pool.classList.add('ready');
  }
  const slotOf={};
  left.forEach(item=>{
    const s=h('div',{class:'slot'+(pics?'':' row'),tabindex:'0',role:'button'});slotOf[item.id]=s;
    item.node(s);
    const go=()=>{if(sel!=null){place(s,item,sel);return}arm(s,item)};
    s.addEventListener('click',go);
    s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});
    s.addEventListener('dragover',e=>{e.preventDefault();s.classList.add('over')});
    s.addEventListener('dragleave',()=>s.classList.remove('over'));
    s.addEventListener('drop',e=>{e.preventDefault();s.classList.remove('over');place(s,item,e.dataTransfer.getData('text/plain'))});
    slots.append(s);
  });
  shuffle(blocks).forEach(b=>{
    const el=h('button',{class:'tile',draggable:'true'},b.label,showSub&&b.sub?h('small',null,b.sub):null);
    el.addEventListener('click',()=>{if(el.disabled)return;
      if(armed){place(armed.s,armed.item,b.id);return}
      pool.querySelectorAll('.tile').forEach(t=>t.classList.remove('sel'));
      if(sel===b.id){sel=null;clearReady();return}sel=b.id;el.classList.add('sel');slots.querySelectorAll('.slot:not(.done)').forEach(s=>s.classList.add('ready'))});
    el.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',b.id)});
    b.el=el;bmap[b.id]=b;pool.append(el);
  });
  wrap.append(slots,pool);host.append(wrap,fb);
  (pre||[]).forEach(id=>{const it=left.find(x=>x.id===id);if(it&&bmap[id])mark(slotOf[id],it,bmap[id])});
  if(left.length&&done===left.length)setTimeout(()=>onDone(errors),50);
}
/* end-of-round card: score, history line, retry of the mistakes */
function roundDone(host,{pct,line,again,retry,retryN,g}){
  const prev=g?S.log.filter(e=>e.g===g&&!e.r):[];
  const best=prev.length?Math.max(...prev.map(e=>e.p)):null;
  const left=Math.max(0,(S.goal||100)-(S.days[today()]||0));
  host.replaceChildren(h('div',{class:'done-card'},
    h('div',{class:'big'},pct+'%'),
    h('div',null,line),
    best!=null&&prev.length>1?h('div',{class:'sub'},`Най-добър резултат тук: ${best}% · рундове: ${prev.length}`):null,
    h('div',{class:'sub'},left?`До дневната цел остават ${left} отговора.`:'Дневната цел е изпълнена. Браво!'),
    retry&&retryN?h('button',{class:'btn rose',onclick:retry},`Повтори грешките (${retryN})`):null,
    h('button',{class:'btn'+(retry&&retryN?' alt':' rose'),onclick:again},'Нов рунд')));
  host.querySelector('.done-card .btn').focus();
}
/* board rounds (pictures, categories): wrong words come back as quick word questions */
function boardDone(host,tab,correct,errors,missed,again){
  const pct=Math.max(0,Math.round(100*(correct/(correct+errors))));
  delete S.run[tab];
  S.log.push({d:today(),ts:Date.now(),g:tab,c:correct,n:correct+errors,p:pct,l:S.lvl,r:0});
  if(S.log.length>120)S.log=S.log.slice(-120);save();renderTabs();
  const words=[...new Set(missed)].filter(w=>byEn[w]);window.__RW=words.map(w=>({k:'word',w}));
  roundDone(host,{pct,g:tab,again,
    line:errors===0?'Без нито една грешка. Браво!':`Грешни опити: ${errors}. Сбърканите думи отиват в „Преговор и грешки".`,
    retryN:words.length,retry:()=>startQuiz(host,tab,words.map(w=>({k:'word',w})),again,true)});
}
/* ---------- 1. pictures ---------- */
function gPics(p){
  p.append(...head('Думи и картинки','Свържете всяка английска дума с картинката ѝ.',
    '<b>Как се играе:</b> докоснете блокче с дума, после картинката, която му съответства. Под всяка вярна картинка се появява преводът на български.'));
  const themes=DATA.T.map((t,i)=>[i,t[1]]).filter(([i])=>V.some(v=>v.t===i&&v.g&&okLv(v.l)));
  const th=opt('picT','all');
  const sel=h('select',{id:'picT','aria-label':'Тема'},h('option',{value:'all'},'Всички теми'),themes.map(([i,n])=>h('option',{value:i},n)));
  sel.value=String(th);if(sel.selectedIndex<0)sel.value='all';
  sel.addEventListener('change',()=>{setOpt('picT',sel.value);delete S.run.pics;save();renderTabs();renderPanel()});
  p.append(h('div',{class:'opts'},h('span',{class:'lbl'},'Тема'),sel,toggle('picBg','покажи превода на блокчетата','picBg',false,renderPanel)));
  const rb=h('div');p.append(rb);
  const area=h('div');p.append(area);
  const VIX=IX(V);
  const board=R=>{
    const pick=R.words.map(i=>V[i]).filter(Boolean);
    matchBoard(area,{pics:true,showSub:opt('picBg',false),pre:R.done,errs0:R.errs,
      onMatch:id=>{R.done.push(id)},onErr:(w,e)=>{R.errs=e;if(w)R.missed.push(w)},
      left:pick.map((v,i)=>({id:'p'+i,word:v.en,sub:v.bg,node:s=>s.append(h('span',{class:'pic','aria-label':'картинка'},boardPic(v,pick)))})),
      blocks:pick.map((v,i)=>({id:'p'+i,label:v.en,sub:v.bg})),
      onDone:e=>{rb.replaceChildren();boardDone(area,'pics',pick.length,e,R.missed,play)}});
  };
  const play=()=>{
    area.replaceChildren();rb.replaceChildren();
    let cand=VC.filter(v=>v.g&&okLv(v.l)&&(sel.value==='all'||v.t==+sel.value));
    if(cand.length<4)cand=VC.filter(v=>v.g&&okLv(v.l));
    const pick=picBoard(cand,6,Math.random()<.6);
    const R={kind:'board',words:pick.map(v=>VIX.get(v)),done:[],errs:0,missed:[]};
    S.run.pics=R;save();renderTabs();board(R);
  };
  const R=S.run.pics;
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('pics',play));resumeQuiz(area,'pics',play)}
  else if(R&&R.kind==='board'){R.missed=R.missed||[];rb.replaceChildren(resumeBar('pics',play));board(R)}
  else play();
}
/* ---------- grammar terms (clickable notes) ---------- */
const TERM={};DATA.GR.forEach(g=>g.i.forEach(i=>{TERM[i[0]]={en:i[1],bg:i[2],x:i[3],ex:i[4],exb:i[5]}}));
/* text of the explanations: {English|български} = English with a small Bulgarian translation, *x* = highlighted */
function rich(s,cell){
  return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
    .replace(/\{([^{}|]+)\|([^{}|]+)\}/g,(m,en,bg)=>`<span class="ent" lang="en">${en}</span> <small class="bgt">${cell?bg:`(${bg})`}</small>`)
    .replace(/\*([^*]+)\*/g,(m,t)=>t[0]==='-'?`<b class="nw">${t}</b>`:`<b>${t}</b>`);
}
function terms(keys,label,task,align){
  const box=h('div',{class:'terms'+(align?' left':'')});const note=h('div',{class:'termnote'});note.hidden=true;let cur=null;
  const row=h('div',{class:'trow'});
  if(label)row.append(h('span',{class:'tag strong'},label));
  [...new Set(keys||[])].filter(k=>TERM[k]).forEach(k=>{const t=TERM[k];
    const b=h('button',{class:'tag term',type:'button','aria-expanded':'false',title:'Натиснете за обяснение'},t.bg);
    b.addEventListener('click',e=>{e.stopPropagation();
      if(cur===k){note.hidden=true;cur=null;b.setAttribute('aria-expanded','false');return}
      row.querySelectorAll('.term').forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded','true');cur=k;
      note.replaceChildren(h('b',null,t.en+' ',h('small',{class:'bgt'},t.bg)),h('span',{html:rich(t.x)}),h('span',{class:'ex'},h('i',null,t.ex),' ',t.exb?h('small',{class:'bgt'},t.exb):null));note.hidden=false});
    row.append(b)});
  box.append(row);if(task)box.append(h('div',{class:'task'},task));box.append(note);return box;
}
/* ---------- 2. meanings (mixed) ---------- */
const MEANT={def:['Определение','Прочетете обяснението на английски и намерете думата, която то описва.'],
  ex:['Пример','Намерете думата, която липсва в изречението.'],
  tr:['Превод','Намерете английската дума за българския превод.']};
function gMean(p){
  p.append(...head('Значения','Свържете думите с определения, примерни изречения и преводи. Трите вида задачи са смесени във всеки рунд.',
    '<b>Как се играе:</b> изберете блокче с дума и го поставете до текста, който му отговаря. Етикетът на всеки ред показва вида задача: <b>Определение</b> – обяснение на прост английски; <b>Пример</b> – изречение с липсваща дума; <b>Превод</b> – българска дума.'));
  const area=h('div');p.append(area);
  const play=()=>{
    area.replaceChildren();const used=new Set(),items=[];
    const add=(k,w,text,sub)=>{if(used.has(w))return false;used.add(w);items.push({k,w,text,sub});return true};
    let n=0;for(const d of shuffle(DATA.D.filter(d=>okLv(d[2])))){if(add('def',d[0],d[1],bgOf(d[0]))&&++n===2)break}
    n=0;for(const f of shuffle(DATA.F.filter(f=>!f[4]&&okLv(f[1])))){if(add('ex',f[3],f[2].replace('___','_____'),f[5])&&++n===2)break}
    n=0;const ub=[];for(const v of shuffle(V.filter(v=>okLv(v.l)&&!v.en.includes(' ')))){if(ub.some(w=>clash(w,v.en))||items.some(it=>clash(it.w,v.en)&&it.w!==v.en))continue;ub.push(v.en);if(add('tr',v.en,v.bg,null)&&++n===2)break}
    const its=shuffle(items);
    matchBoard(area,{
      left:its.map((it,i)=>({id:'m'+i,word:it.w,sub:it.sub,node:s=>s.append(h('span',{class:'txt'},
        h('span',{class:'rowhead'},h('span',{class:'tag strong'},MEANT[it.k][0]),h('span',{class:'task'},MEANT[it.k][1])),
        h('span',{class:'rtext'},it.text)),h('span',{class:'ph'},'?'))})),
      blocks:its.map((it,i)=>({id:'m'+i,label:it.w})),
      onDone:e=>roundDone(area,e,its.length,play)});
  };
  play();
}
/* ---------- 3. fill in ---------- */
function distractors(ans,n){
  const e=(byEn[ans]||[])[0];if(!e)return [];
  const c=V.filter(v=>v.pos===e.pos&&v.en!==ans&&!clash(v.en,ans)&&v.t!==e.t&&!v.en.includes(' ')===!ans.includes(' ')&&Math.abs(LV.indexOf(v.l)-LV.indexOf(e.l))<=1);
  return sample([...new Set(c.map(v=>v.en))],n);
}
/* Saved question rounds. A round is a list of plain task descriptions ("specs"),
   kept in S.run[tab] with one result per task, so it can be picked up after the app closes. */
function startQuiz(host,tab,items,again,retry){
  if(!items.length){host.replaceChildren(h('p',{class:'empty'},'Няма задачи за този рунд.'));return}
  S.run[tab]={kind:'quiz',items,res:[],retry:retry?1:0,t0:Date.now()};save();renderTabs();
  runQuiz(host,tab,again);
}
function resumeQuiz(host,tab,again){runQuiz(host,tab,again)}
function runQuiz(host,tab,again){
  const R=S.run[tab];const N=()=>R.items.length;
  const orig=j=>R.items[j]&&R.items[j].sc==null;   // second-chance copies do not count towards the score
  const bar=h('div',{class:'bar'});const card=h('div');host.replaceChildren(bar,card);
  const cnt=()=>R.res.filter((x,j)=>x===true&&orig(j)).length;
  const cur=()=>{let i=0;while(i<N()&&R.res[i]!=null)i++;return i};
  const upd=i=>bar.replaceChildren(h('span',null,`Въпрос ${Math.min(i+1,N())} / ${N()}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/N()}%`})),h('span',null,`Верни: ${cnt()}`));
  const next=()=>{
    if(S.run[tab]!==R)return;
    const i=cur();
    if(i>=N()){
      const c=cnt();const fixedLater=j=>R.items.some((x,k)=>x.sc===j&&R.res[k]===true);
      const wrong=R.items.filter((x,j)=>R.res[j]===false&&orig(j)&&!fixedLater(j));
      const skN=R.res.filter((x,j)=>x==='skip'&&orig(j)).length,M=R.items.filter((_,j)=>orig(j)).length-skN;   // skipped listening tasks do not count
      if(MUSTFIX.includes(tab)){if(wrong.length)S.redo[tab]=wrong;else if(R.retry)delete S.redo[tab]}
      delete S.run[tab];
      if(!M){save();renderTabs();host.replaceChildren(h('div',{class:'done-card'},h('div',{class:'big'},'🔇'),h('div',null,'Всички задачи в този рунд бяха за слушане и ги пропуснахте.'),h('button',{class:'btn rose',onclick:again},'Нов рунд')));return}
      window.__RW=wrong;
      const p=logSession(tab,c,M,R.retry);
      const skT=skN?` Пропуснати задачи за слушане: ${skN}.`:'';
      if(MUSTFIX.includes(tab)&&wrong.length){redoDone(host,tab,p,c,M,R.retry,again);return}
      roundDone(host,{pct:p,g:tab,again,
        line:(c===M?'Всички задачи са верни. Браво!':`Верни: ${c} от ${M}. Сбърканите задачи отиват в „Преговор и грешки".`)+skT,
        retryN:wrong.length,retry:()=>startQuiz(host,tab,wrong,again,true)});
      return;
    }
    upd(i);card.replaceChildren();
    let answered=false;
    renderSpec(R.items[i],card,ok=>{if(answered)return;answered=true;R.res[i]=ok==='skip'?'skip':!!ok;
      /* instant second chance: a wrong answer comes back 3–5 tasks later in the same round */
      const sp=R.items[i];
      if(ok===false&&sp.sc==null&&!R.retry&&SC_KINDS.includes(sp.k)&&R.items.filter(x=>x.sc!=null).length<6){
        const at=Math.min(R.items.length,i+3+Math.floor(Math.random()*3));R.items.splice(at,0,Object.assign({},sp,{sc:i}));R.res.length=Math.min(R.res.length,at);}
      save()},next);
  };
  next();
}
const SC_KINDS=['word','fill','fam','syn','trans','multi','lp','lm','ln','ld','lf','bt'];
const KINDS={mean:'Значения',dlg:'Диалози',fill:'Попълни празното място',fam:'Словоформи',syn:'Синоними и антоними',pair:'Синоними и антоними',trans:'Трансформация',multi:'Дълги изречения',word:'Дума',det:'Детектив',tour:'Изгубеният турист'};
function renderSpec(sp,card,score,next){
  const q=h('div',{class:'q'});card.append(q);const typed=!sp.nt&&opt('mixTy',false);
  q.append(h('div',{class:'kind'},(sp.sc!=null?'🔁 Втори шанс · ':'')+(KINDS[sp.k]||'')));
  try{window.mistakeHint&&window.mistakeHint(sp,q)}catch(e){}
  const gone=()=>{q.append(h('p',{class:'empty'},'Тази задача вече не съществува.'),h('button',{class:'btn rose',onclick:()=>{score(true);next()}},'Напред →'))};
  try{
    if(sp.k==='mean')rMean(q,score,next,sp);
    else if(sp.k==='dlg'){const g=DATA.G[sp.i];g?rDlg(g,q,score,next):gone()}
    else if(sp.k==='fill'){const f=DATA.F[sp.i];f?rFill(f,q,score,next,typed):gone()}
    else if(sp.k==='fam'){const f=DATA.W[sp.i];f&&f.i[sp.j]?rFam({f,it:f.i[sp.j]},q,score,next,typed):gone()}
    else if(sp.k==='syn')rSynPick(sp.x,q,score,next);
    else if(sp.k==='pair')rSynPair(sp.x,q,score,next);
    else if(sp.k==='trans'){const t=DATA.TR[sp.i];t?rTrans(t,q,score,next,typed):gone()}
    else if(sp.k==='multi'){const m=DATA.M[sp.i];m?rMulti(m,q,score,next):gone()}
    else if(sp.k==='word'){const v=byEn[sp.w]&&byEn[sp.w][0];v?rWord(v,q,score,next):gone()}
    else if(sp.k==='det'){const c=DATA.K.find(x=>x.id===sp.c);c&&c.q[sp.q]?rDetSpec(c,sp.q,q,score,next):gone()}
    else if(sp.k==='tour'){const c=DATA.TO.find(x=>x.id===sp.c);c&&c.st[sp.s]?rTourSpec(c,sp.s,q,score,next):gone()}
    else if(LREND[sp.k]){
      if(LSKIP.includes(sp.k)){   // listening task: offer to skip it
        let sk=null;const sc=ok=>{if(sk)sk.remove();score(ok)};
        LREND[sp.k](sp,q,sc,next);
        sk=h('button',{class:'btn alt lskip',type:'button',onclick:()=>{ttsStop();sk.remove();score('skip');next()}},'🔇 Не мога да слушам сега');
        q.append(sk);
      }else LREND[sp.k](sp,q,score,next);
    }
    else gone();
  }catch(e){q.replaceChildren();gone()}
}
/* mistake key → task description */
function specOf(k){
  let m;
  if(!k.startsWith('§'))return byEn[k]?{k:'word',w:k}:null;
  if(m=k.match(/^§F(\d+)$/))return DATA.F[+m[1]]?{k:'fill',i:+m[1]}:null;
  if(m=k.match(/^§W(\d+)\|(\d+)$/))return DATA.W[+m[1]]&&DATA.W[+m[1]].i[+m[2]]?{k:'fam',i:+m[1],j:+m[2]}:null;
  if(m=k.match(/^§T(\d+)$/))return DATA.TR[+m[1]]?{k:'trans',i:+m[1]}:null;
  if(m=k.match(/^§M(\d+)$/))return DATA.M[+m[1]]?{k:'multi',i:+m[1]}:null;
  if(k.startsWith('§Y')){const x=k.slice(2).split('|');return x.length===4?{k:'syn',x}:null}
  if(k.startsWith('§G')){const i=DATA.G.findIndex(g=>g.id===k.slice(2));return i>=0?{k:'dlg',i}:null}
  if(m=k.match(/^§K(.+)\|(\d+)$/)){const c=DATA.K.find(x=>x.id===m[1]);return c&&c.q[+m[2]]?{k:'det',c:m[1],q:+m[2]}:null}
  if(m=k.match(/^§O(.+)\|(\d+)$/)){const c=DATA.TO.find(x=>x.id===m[1]);return c&&c.st[+m[2]]?{k:'tour',c:m[1],s:+m[2]}:null}
  if(k.startsWith('§L'))return lSpec(k);
  if(m=k.match(/^§B([sme])(.+)$/))return btSpec(m[1],m[2]);
  return null;
}
function rWord(v,q,score,next){
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},v.l)),h('div',{class:'sent'},'Как е на английски ',h('b',null,`„${v.bg}"`),'?'),wp(v)?h('div',{class:'wq'},wImg(v)):v.em?h('div',{style:'font-size:44px'},v.em):null);
  const others=sample(V.filter(x=>x.pos===v.pos&&x.en!==v.en&&!clash(x.en,v.en)),3).map(x=>x.en);
  answerUI(q,{options:[v.en,...others],answer:v.en,typed:false,gapEl:h('span'),onAnswer:ok=>{
    score(ok);rec(v.en,ok);
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),h('span',null,h('b',null,v.en),' = '+v.bg)),h('button',{class:'btn rose',onclick:next},'Напред →'));
    q.lastChild.focus();
  }});
}
let IDKQ=false;   // the current answer was "не знам", not a wrong guess
function answerUI(card,{options,answer,typed,onAnswer,gapEl,after,accept}){
  // returns nothing; builds tiles or input; onAnswer(ok, given)
  let locked=false;
  const idk=h('button',{class:'btn idk',type:'button'},'Не знам');
  const fin=(ok,given)=>{if(locked)return;locked=true;idk.remove();
    gapEl.textContent=answer;gapEl.className='gap '+(ok?'ok':'bad');onAnswer(ok,given)};
  let reveal=()=>{};
  if(typed){
    const inp=h('input',{type:'text',id:'typein',autocomplete:'off',autocapitalize:'off',spellcheck:'false',placeholder:'Напишете думата…','aria-label':'Отговор'});
    const go=()=>{if(!inp.value.trim())return;const g=norm(inp.value);fin(g===norm(answer)||(accept||[]).some(a=>norm(a)===g),inp.value);inp.disabled=true;b.disabled=true};
    const b=h('button',{class:'btn',onclick:go},'Провери');
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
    card.append(h('div',{class:'typerow'},inp,b));setTimeout(()=>inp.focus(),30);
    const hint=h('button',{class:'btn alt',onclick:()=>{inp.placeholder=answer[0]+'…'+' ('+answer.length+' букви)';hint.disabled=true}},'Подсказка');
    card.lastChild.append(hint);
    reveal=()=>{inp.disabled=true;b.disabled=true;hint.disabled=true};
  }else{
    const pool=h('div',{class:'pool'});
    shuffle(options).forEach(o=>{const t=h('button',{class:'tile'},o);t.addEventListener('click',()=>{if(locked)return;
      const ok=o===answer;t.classList.add(ok?'ok':'bad');
      if(!ok)pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===answer)x.classList.add('ok')});
      pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);fin(ok,o)});pool.append(t)});
    card.append(pool);
    reveal=()=>pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===answer)x.classList.add('ok');x.disabled=true});
  }
  /* "Не знам": show the answer, file it honestly as unknown, no buzzer, no blame */
  idk.addEventListener('click',()=>{
    if(locked)return;
    reveal();IDKQ=true;
    try{fin(false,null)}finally{IDKQ=false}
    const hs=card.querySelectorAll('.fb .h');
    if(hs.length)hs[hs.length-1].textContent='Нищо страшно – ето отговора:';
  });
  card.append(idk);
}
function feedback(ok,{answer,full,tr,tip,given}){
  return h('div',{class:'fb '+(ok?'ok':'bad')},
    h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'+(given?` Вашият отговор: „${given}"`:'')),
    h('span',null,'Правилно: ',h('b',null,full)),
    tr?h('span',{class:'tr'},tr):null,
    tip?h('span',{class:'tip'},tip):null);
}
function sentNode(s,cls){const [a,b]=s.split('___');const g=h('span',{class:'gap '+(cls||'')},' ');return {node:h('div',{class:'sent'},a,g,b),gap:g}}
/* ---------- 4. word families ---------- */
/* ---------- 5. dialogues ---------- */
function parseLine(t){const out=[];let last=0;t.replace(/\{([^}]*)\}/g,(m,g,i)=>{out.push(t.slice(last,i));out.push(g.split(';'));last=i+m.length});out.push(t.slice(last));return out}
function gDlg(p){
  p.append(...head('Диалози','Попълнете празните места в разговори от всекидневни ситуации.',
    '<b>Как се играе:</b> изберете ситуация. Разговорът върви ред по ред; когато стигне празно място, изберете подходящата дума отдолу. Докоснете реплика, за да видите превода ѝ.'));
  const area=h('div');p.append(area);
  const list=()=>{
    const ds=DATA.G.filter(g=>okLv(g.l));
    area.replaceChildren(ds.length?h('div',{class:'dgrid'},ds.map(g=>{const best=S.dlg[g.id];const gaps=g.x.reduce((a,l)=>a+(l[1].match(/\{/g)||[]).length,0);
      return h('button',{class:'dcard',onclick:()=>openD(g)},h('span',{class:'t'},g.t),h('span',{class:'d'},g.d),h('span',{class:'row'},h('span',{class:'tag'},g.l),h('span',null,best!=null?`Най-добър: ${best}/${gaps}`:`${gaps} празни места`)))})):h('p',{class:'empty'},'Няма диалози за това ниво.'));
  };
  const openD=g=>{
    const chat=h('div',{class:'chat'});const choices=h('div',{class:'pool'});
    const status=h('div',{class:'bar'});
    let li=0,correct=0,total=0;
    area.replaceChildren(h('div',{class:'opts'},h('button',{class:'btn alt',onclick:list},'← Всички диалози'),h('strong',null,g.t),h('span',{class:'tag'},g.l)),h('p',{class:'how',style:'margin:0'},g.d),chat,choices,status);
    const queue=[];
    const showLine=()=>{
      if(li>=g.x.length){finish();return}
      const [spk,text,tr]=g.x[li];const parts=parseLine(text);
      const bub=h('div',{class:'bub'});const btr=h('span',{class:'btr'},tr);btr.hidden=true;
      bub.addEventListener('click',()=>{btr.hidden=!btr.hidden});
      const gaps=[];
      parts.forEach(pt=>{if(typeof pt==='string')bub.append(pt);else{const gp=h('span',{class:'gap'},' ? ');gaps.push({el:gp,o:pt});bub.append(gp)}});
      chat.append(h('div',{class:'msg '+spk},h('span',{class:'who'},spk==='A'?'Човек А':'Човек Б'),bub,btr));
      li++;
      let gi=0;
      const nextGap=()=>{
        if(gi>=gaps.length){choices.replaceChildren();setTimeout(showLine,gaps.length?350:250);return}
        const {el,o}=gaps[gi];el.classList.add('cur');total++;
        choices.replaceChildren(...shuffle(o).map(w=>{const t=h('button',{class:'tile'},w);t.addEventListener('click',()=>{
          const ok=w===o[0];choices.querySelectorAll('.tile').forEach(x=>x.disabled=true);
          t.classList.add(ok?'ok':'bad');el.textContent=o[0];el.classList.remove('cur');el.classList.add(ok?'ok':'bad');
          if(ok)correct++;rec(byEn[o[0]]?o[0]:null,ok);
          if(!ok){choices.querySelectorAll('.tile').forEach(x=>{if(x.textContent===o[0])x.classList.add('ok')});btr.hidden=false}
          gi++;setTimeout(nextGap,ok?450:1300)});return t}));
        status.replaceChildren(h("span",null,`Верни досега: ${correct} от ${total-1}`));
      };
      nextGap();
    };
    const finish=()=>{
      choices.replaceChildren();S.dlg[g.id]=Math.max(S.dlg[g.id]||0,correct);save();
      status.replaceChildren(h('div',{class:'done-card',style:'width:100%'},h('div',{class:'big'},`${correct}/${total}`),
        h('div',null,correct===total?'Отлично! Целият разговор е верен.':'Докоснете репликите, за да прочетете превода и да видите грешките си.'),
        h('div',{class:'opts',style:'justify-content:center'},h('button',{class:'btn rose',onclick:()=>openD(g)},'Отначало'),h('button',{class:'btn alt',onclick:list},'Друг диалог'))));
    };
    showLine();
  };
  list();
}
/* ---------- item renderers shared by the mixed tab ---------- */
const FILLN={vocab:['Изберете думата, която пасва по смисъл в изречението.',[]],
  prep:['Изберете правилния предлог.',['preposition']],
  tense:['Изберете правилната форма на глагола. Вижте думите за време (yesterday, now, since...).',['pres','past','perf','future']],
  grammar:['Изберете правилната граматическа форма.',['article','comp','modal','quantifier']]};
function rFill(f,q,score,next,typed){
  const [g,lv,s,ans,ds,tr,tip,also]=f;const gk=DATA.FG[g][0];const fn=FILLN[gk]||['',[]];
  const sn=sentNode(s);
  const trEl=h('div',{class:'tr'},tr);trEl.hidden=!opt('fillTr',false);
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},lv)),terms(fn[1],DATA.FG[g][1],fn[0]),sn.node,trEl);
  const acc=[...(also||[]),...(byEn[ans]?altsOf(ans):[])];
  const opts=ds?[ans,...ds.filter(d=>!acc.includes(d))]:[ans,...distractors(ans,3).filter(d=>!acc.includes(d))];
  answerUI(q,{options:opts,answer:ans,typed,accept:acc,gapEl:sn.gap,onAnswer:(ok,given)=>{
    score(ok);rec(byEn[ans]?ans:null,ok,'§F'+FIX.get(f));
    trEl.hidden=true;
    q.append(feedback(ok,{answer:ans,full:s.replace('___',ans),tr,tip:tip||null,given:typed?given:null}),h('button',{class:'btn rose',onclick:next},'Напред →'));
    q.lastChild.focus();
  }});
}
const FAMN={deriv:['Изберете частта на речта (съществително, прилагателно, наречие...), която пасва в изречението.',['wf','suffix','prefix']],
  irr:['Изберете правилната форма на неправилния глагол.',['irregular','pastparticiple']],
  comp:['Изберете правилната степен на сравнение.',['comp','superl']],
  plural:['Изберете единствено или множествено число.',['plural']]};
function rFam({f,it},q,score,next,typed){
  const [form,lab,s,tr]=it;const wk=DATA.WK[f.k];const fn=FAMN[wk[0]]||['',[]];
  const fam=h('div',{class:'fam'},h('span',{class:'lbl'},'Семейство'),h('span',{class:'root'},f.r),h('span',{class:'rule'},f.n));
  const sn=sentNode(s);const labEl=h('span',{class:'lab'},' ');
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},f.l)),terms(fn[1],wk[1],fn[0]),fam,labEl,sn.node);
  answerUI(q,{options:f.i.map(x=>x[0]),answer:form,typed,gapEl:sn.gap,onAnswer:(ok,given)=>{
    score(ok);rec(byEn[form]?form:(byEn[f.r]?f.r:null),ok,'§W'+WIX.get(f)+'|'+f.i.indexOf(it));labEl.textContent=lab;
    q.append(feedback(ok,{answer:form,full:s.replace('___',form),tr,given:typed?given:null}),h('button',{class:'btn rose',onclick:next},'Напред →'));
    q.lastChild.focus();
  }});
}
const synAll=()=>[...DATA.S.syn.map(x=>[...x,'syn']),...DATA.S.ant.map(x=>[...x,'ant'])].filter(x=>okLv(x[2]));
function rSynPick(x,q,score,next){
  const A=synAll();const [a,b,lv,k]=x;const isS=k==='syn';
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},lv)),
    terms([isS?'synonym':'antonym'],isS?'Синоним':'Антоним',isS?'Изберете думата със същото или близко значение.':'Изберете думата с противоположно значение.'),
    h('div',{class:'sent'},isS?'Кой е синонимът на ':'Кой е антонимът на ',h('b',null,`„${a}"`),'?'),
    h('div',{class:'tr'},bgOf(a)));
  const rel=new Set(A.filter(y=>y[0]===a||y[1]===a).map(y=>y[0]===a?y[1]:y[0]));rel.add(a);
  const poolW=[...new Set(A.flatMap(y=>[y[0],y[1]]))].filter(w=>!rel.has(w));
  const trap=(isS?DATA.S.ant:DATA.S.syn).filter(y=>y[0]===a&&y[1]!==b).map(y=>y[1]);
  const ds=[...new Set([...trap,...sample(poolW,3)])].filter(w=>w!==b).slice(0,3);
  answerUI(q,{options:[b,...ds],answer:b,typed:false,gapEl:h('span'),onAnswer:ok=>{
    score(ok);rec(byEn[a]?a:null,ok,'§Y'+x.join('|'));
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),
      h('span',null,h('b',null,a),` (${bgOf(a)}) – `,h('b',null,b),` (${bgOf(b)})`),
      h('span',{class:'tr'},isS?'Двете думи имат близко значение.':'Двете думи имат противоположно значение.')),
      h('button',{class:'btn rose',onclick:next},'Напред →'));
    q.lastChild.focus();
  }});
}
function rSynPair(r,q,score,next){
  const A=synAll();const isS=r==='syn';
  q.append(terms([isS?'synonym':'antonym'],'Двойки',isS?'Свържете всяка дума с нейния синоним (дума с близко значение).':'Свържете всяка дума с нейния антоним (дума с противоположно значение).'));
  const pick=[];const used=new Set();
  for(const x of shuffle(A.filter(x=>x[3]===r))){if(used.has(x[0])||used.has(x[1]))continue;used.add(x[0]);used.add(x[1]);pick.push(x);if(pick.length===5)break}
  const hold=h('div',{style:'width:100%;text-align:left'});q.append(hold);
  matchBoard(hold,{
    left:pick.map((x,i)=>({id:'s'+i,word:x[0],sub:`${bgOf(x[0])} → ${bgOf(x[1])}`,node:s=>s.append(h('span',{class:'txt'},h('b',null,x[0]),h('br'),h('span',{class:'bg'},bgOf(x[0]))),h('span',{class:'ph'},'?'))})),
    blocks:pick.map((x,i)=>({id:'s'+i,label:x[1]})),
    onDone:e=>{score(e===0);q.append(h('div',{class:'fb '+(e===0?'ok':'bad')},h('span',{class:'h'},e===0?'Всички двойки са верни!':`Готово. Грешни опити: ${e}.`)),h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()}});
}
const TRT={q:['Въпрос','Превърнете изречението във въпрос с отговор „да/не".',['question','aux']],
  n:['Отрицание','Превърнете изречението в отрицателно.',['negative','aux']],
  w:['Въпрос с въпросителна дума','Направете въпрос, който започва с думата в скобите.',['qw','question']],
  p:['Минало време','Превърнете изречението в минало време. Добавете думите за време от скобите.',['past']],
  f:['Бъдеще време','Превърнете изречението в бъдеще време. Добавете думите за време от скобите.',['future']],
  s:['Сегашно време','Превърнете изречението в сегашно време. Добавете думите за време от скобите.',['pres']]};
const TRC={be:['be'],pres:['pres','thirdperson'],cont:['cont'],past:['past','irregular'],was:['be','past'],perf:['perf','pastparticiple'],can:['modal'],will:['future','modal'],going:['future'],must:['modal'],should:['modal'],have:['modal'],there:['be'],some:['quantifier'],pc:['pc'],would:['modal','cond'],passive:['passive'],subj:['qw','subject'],
  reg:['regular'],irr:['irregular'],neg:['negative'],q:['question'],fut:['future'],modal:['modal']};
function expand(s){
  return norm(s).replace(/\?$/,'').replace(/won't/g,'will not').replace(/can't/g,'can not').replace(/cannot/g,'can not').replace(/n't\b/g,' not')
    .replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ll\b/g,' will').replace(/'ve\b/g,' have').replace(/'d\b/g,' would')
    .replace(/\b(he|she|it|that|there|what|where|who)'s\b/g,'$1 is').replace(/\s+/g,' ').trim();
}
function rTrans(t,q,score,next,typed){
  const [lv,cat,ty,st,ans,ds,tr,tip]=t;const tt=TRT[ty];
  const punct=/[?.]$/.test(ans)?ans.slice(-1):'';const core=ans.replace(/[?.]$/,'');const toks=core.split(' ');
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},lv)),terms([...tt[2],...(TRC[cat]||[])],tt[0],tt[1]),h('div',{class:'sent'},st));
  let done=false;
  const fin=(ok,given)=>{done=true;score(ok);rec(null,ok,'§T'+TRIX.get(t));
    q.append(feedback(ok,{answer:ans,full:ans,tr,tip,given}),h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()};
  if(typed){
    const inp=h('input',{type:'text',id:'trin',autocomplete:'off',autocapitalize:'off',spellcheck:'false',placeholder:'Напишете новото изречение…','aria-label':'Отговор',style:'max-width:520px'});
    const go=()=>{if(done||!inp.value.trim())return;inp.disabled=true;b.disabled=true;const ok=expand(inp.value)===expand(ans);fin(ok,ok?null:inp.value)};
    const b=h('button',{class:'btn',onclick:go},'Провери');inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
    q.append(h('div',{class:'typerow'},inp,b));setTimeout(()=>inp.focus(),30);return;
  }
  const line=h('div',{class:'build','aria-label':'Вашето изречение'});const end=h('span',{class:'punct'},punct);
  const pool=h('div',{class:'pool'});const ph=h('span',{class:'bph'},'Докоснете блокчетата отдолу');
  const upd=()=>{ph.hidden=line.querySelectorAll('.tile').length>0};
  shuffle([...toks,...ds]).forEach(w=>{const t=h('button',{class:'tile'},w);
    t.addEventListener('click',()=>{if(done)return;if(t.parentNode===pool)line.insertBefore(t,end);else pool.append(t);upd()});pool.append(t)});
  line.append(ph,end);
  const check=h('button',{class:'btn',onclick:()=>{if(done)return;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent);if(!got.length)return;
    const ok=got.join(' ')===core;line.querySelectorAll('.tile').forEach(x=>{x.disabled=true});pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);
    line.classList.add(ok?'ok':'bad');check.disabled=true;clr.disabled=true;fin(ok,ok?null:got.join(' ')+punct)}},'Провери');
  const clr=h('button',{class:'btn alt',onclick:()=>{if(done)return;line.querySelectorAll('.tile').forEach(x=>pool.append(x));upd()}},'Изчисти');
  q.append(h('div',{class:'arrow'},'↓'),line,pool,h('div',{class:'typerow'},check,clr));
}
const MT={art:['Членове',['article']],prep:['Предлози',['preposition']],pron:['Местоимения',['pronoun','subject','object','reflexive','relative']],
  poss:['Притежателни прилагателни',['possadj','posspron','possessive']],aux:['Спомагателни глаголи',['aux','shortanswer','questiontag']],
  be:['Форми на be',['be']],pres:['Сегашно просто време',['pres','thirdperson']],past:['Минало просто време',['past','irregular']],
  modal:['Модални глаголи',['modal']],det:['Определители и количество',['determiner','quantifier','countable','uncountable']],
  conj:['Свързващи думи',['conjunction']],qw:['Въпросителни думи',['qw']],comp:['Сравнителна и превъзходна степен',['comp','superl']],
  freq:['Наречия за честота',['freq']],inf:['Инфинитив и -ing форма',['infinitive','gerund']],wf:['Словоформи',['wf','suffix','prefix','edingadj']],voc:['Речник',[]]};
const fillAll=t=>t.replace(/\{([^}]*)\}/g,(m,g)=>g.split(';')[0]).replace(/\s*—\s*/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/\s+/g,' ').trim();
function rMulti(m,q,score,next){
  const [lv,tp,tx,tr,tip]=m;const mt=MT[tp]||[tp,[]];
  const parts=parseLine(tx);const sent=h('div',{class:'sent long'});const gaps=[];
  parts.forEach(pt=>{if(typeof pt==='string')sent.append(pt);else{const g=h('span',{class:'gap'},' ? ');gaps.push({el:g,o:pt});sent.append(g)}});
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},lv),h('span',{class:'tag'},`${gaps.length} празни места`)),
    terms(mt[1],mt[0],'Изберете правилната дума за всяко празно място, едно по едно. Знакът „—" означава, че нищо не се слага.'),sent);
  const pool=h('div',{class:'pool'});q.append(pool);
  let gi=0,wrong=0;
  const step=()=>{
    if(gi>=gaps.length){pool.remove();const ok=wrong===0;score(ok);rec(null,ok,'§M'+MIX.get(m));
      q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Всички места са верни!':`Грешни места: ${wrong} от ${gaps.length}.`),
        h('span',null,'Правилно: ',h('b',null,fillAll(tx))),h('span',{class:'tr'},tr),tip?h('span',{class:'tip'},tip):null),
        h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus();return}
    const {el,o}=gaps[gi];el.classList.add('cur');
    pool.replaceChildren(...shuffle(o).map(w=>{const t=h('button',{class:'tile'},w);t.addEventListener('click',()=>{
      const ok=w===o[0];pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
      if(!ok){wrong++;pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===o[0])x.classList.add('ok')})}
      el.textContent=o[0];el.classList.remove('cur');el.classList.add(ok?'ok':'bad');gi++;setTimeout(step,ok?350:1100)});return t}));
  };
  step();
}
/* ---------- 3. mixed training (fill, word forms, synonyms, transformations, long sentences) ---------- */
function gMix(p){
  const typed=opt('mixTy',false);
  p.append(...head('Смесена тренировка','Всички речникови и граматични упражнения на едно място: значения, диалози, попълване, словоформи, синоними и антоними, трансформации на изречения, дълги изречения с няколко празни места и задачи за слушане.',
    '<b>Как се играе:</b> всеки рунд има 18 задачи от различен вид. Задачите за слушане пускат звука сами – натиснете големия бутон, за да чуете отново колкото пъти искате. Сивият надпис горе показва упражнението, тъмният етикет – вида задача, а под него има кратка бележка какво да направите. Натиснете термините с ⓘ за просто обяснение. Включете <b>„пиша сам"</b>, ако искате да пишете отговорите вместо да избирате.'));
  p.append(h('div',{class:'opts'},toggle('mixTy','пиша сам (без избор)','mixTy',false,renderPanel),toggle('fillTr','покажи превода преди отговора','fillTr',false,renderPanel)));
  const rb=h('div');p.append(rb);
  const area=h('div');p.append(area);
  const play=()=>{
    rb.replaceChildren();
    const F=DATA.F.map((f,i)=>[f,i]).filter(([f])=>okLv(f[1])).map(([,i])=>i);
    const W=[];DATA.W.forEach((f,fi)=>{if(okLv(f.l))f.i.forEach((it,j)=>W.push({i:fi,j}))});
    const T=DATA.TR.map((t,i)=>[t,i]).filter(([t])=>okLv(t[0]));const TQ=T.filter(([t])=>'qnw'.includes(t[2])).map(x=>x[1]),TT=T.filter(([t])=>'pfs'.includes(t[2])).map(x=>x[1]);
    const M=DATA.M.map((m,i)=>[m,i]).filter(([m])=>okLv(m[0])).map(x=>x[1]);const A=synAll();
    const G=DATA.G.map((g,i)=>[g,i]).filter(([g])=>okLv(g.l)).map(x=>x[1]);
    const pr=Math.random()<.5?'syn':'ant';const pairIt=A.filter(x=>x[3]===pr).length>=4?[{k:'pair',x:pr}]:sample(A,1).map(x=>({k:'syn',x}));
    const items=[
      ...sample(F,2).map(i=>({k:'fill',i})),
      ...sample(W,2).map(x=>({k:'fam',i:x.i,j:x.j})),
      ...sample(A,1).map(x=>({k:'syn',x})),
      ...pairIt,
      ...sample(TQ,2).map(i=>({k:'trans',i})),
      ...sample(TT,2).map(i=>({k:'trans',i})),
      ...sample(M,2).map(i=>({k:'multi',i})),
      {k:'mean'},
      ...sample(G,1).map(i=>({k:'dlg',i})),
      ...lMixItems()];
    if(!items.length){area.replaceChildren(h('p',{class:'empty'},'Няма задачи за това ниво.'));return}
    startQuiz(area,'mix',shuffle(items),play);
  };
  if(S.run.mix&&S.run.mix.kind==='quiz'){rb.replaceChildren(resumeBar('mix',play));resumeQuiz(area,'mix',play)}
  else play();
}
/* ---------- 8. categories ---------- */
const CATK=[['Части на речта',['noun','verb','adjective']],['a или an',['article']],['Броими',['countable','uncountable']],['ножествено',['plural']],['Правилни и неправилни',['regular','irregular']],['Предлози',['preposition']],['Наречия за честота',['freq']],['Местоимения',['subject','object','pronoun']],['Притежателни',['possadj','posspron']],['-ed или -ing',['edingadj']],['Степени',['comp','superl']],['Сегашно или минало',['pres','past']],['Свързващи',['conjunction']],['Модални',['modal']],['Инфинитив',['infinitive','gerund']],['Определители',['determiner','quantifier']],['Съществително, глагол или наречие',['noun','verb','adverb','suffix']],['Въпросителни',['qw']]];
function gCat(p){
  p.append(...head('Категории','Подредете блокчетата с думи в правилните групи.',
    '<b>Как се играе:</b> всеки рунд има своя тема – прочетете етикета и бележката. Докоснете блокче, после групата, в която отива (на компютър можете и да го плъзнете). Някои рундове са по теми от речника, други – по граматика.'));
  const area=h('div');p.append(area);
  const themeSet=()=>{
    const ok=DATA.T.map((t,i)=>({i,n:t[1],w:VC.filter(v=>v.t===i&&okLv(v.l)&&v.pos==='n')})).filter(x=>x.w.length>=4);
    const pick=sample(ok,3);
    return {t:'Теми от речника',n:'Към коя тема принадлежи думата?',k:[],c:pick.map(x=>[x.n,'',sample(x.w,4).map(v=>v.en)])};
  };
  const rb=h('div');p.insertBefore(rb,area);
  const play=()=>{
    const sets=DATA.C.filter(c=>okLv(c.l)).map(c=>({t:c.t,n:c.n,k:(CATK.find(x=>c.t.includes(x[0]))||[0,[]])[1],c:c.c}));
    const set=(Math.random()<.25||!sets.length)?themeSet():sets[Math.random()*sets.length|0];
    const per=set.c.length>=3?4:5;
    const words=[];set.c.forEach((c,ci)=>sample(c[2],per).forEach(w=>words.push({w,ci})));
    S.run.cat={kind:'cat',set:{t:set.t,n:set.n,k:set.k,c:set.c.map(c=>[c[0],c[1],[]])},words,placed:[],errs:0,missed:[]};
    save();renderTabs();rb.replaceChildren();board(S.run.cat);
  };
  const board=R=>{
    area.replaceChildren();
    const set=R.set,words=R.words.map(x=>({w:x.w,ci:x.ci}));
    let sel=null,errs=R.errs||0,left=words.length;
    const bins=h('div',{class:'bins'});const pool=h('div',{class:'pool'});
    const drops=[];
    const put=wi=>{const it=words[wi];const t=it.el;t.classList.remove('sel');t.classList.add('ok');t.disabled=true;t.draggable=false;
      const bg=bgOf(it.w);if(bg&&!t.querySelector('small'))t.append(h('small',null,bg));drops[it.ci].append(t);left--};
    const binEls=set.c.map((c,ci)=>{const drop=h('div',{class:'bdrop'});
      const b=h('div',{class:'bin',tabindex:'0',role:'button','aria-label':'Група '+c[0]},h('div',{class:'bhead'},h('strong',null,c[0]),c[1]&&c[1]!==c[0]?h('span',null,c[1]):null),drop);
      const go=wi=>{if(wi==null||!words[wi]||words[wi].el.disabled)return;const it=words[wi];
        if(it.ci===ci){R.placed.push(wi);put(wi);rec(byEn[it.w]?it.w:null,true);sel=null;bins.querySelectorAll('.bin').forEach(x=>x.classList.remove('ready'));
          if(left===0)setTimeout(()=>{rb.replaceChildren();boardDone(area,'cat',words.length,errs,R.missed,play)},500);}
        else{errs++;R.errs=errs;if(byEn[it.w])R.missed.push(it.w);rec(byEn[it.w]?it.w:null,false);it.el.classList.add('bad');setTimeout(()=>it.el.classList.remove('bad'),400)}};
      drops[ci]=drop;
      b.addEventListener('click',()=>go(sel));
      b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(sel)}});
      b.addEventListener('dragover',e=>{e.preventDefault();b.classList.add('over')});
      b.addEventListener('dragleave',()=>b.classList.remove('over'));
      b.addEventListener('drop',e=>{e.preventDefault();b.classList.remove('over');go(+e.dataTransfer.getData('text/plain'))});
      bins.append(b);return b});
    shuffle(words.map((x,i)=>i)).forEach(i=>{const it=words[i];const t=h('button',{class:'tile',draggable:'true'},it.w);it.el=t;
      t.addEventListener('click',e=>{e.stopPropagation();if(t.disabled)return;pool.querySelectorAll('.tile').forEach(x=>x.classList.remove('sel'));
        if(sel===i){sel=null;bins.querySelectorAll('.bin').forEach(x=>x.classList.remove('ready'));return}
        sel=i;t.classList.add('sel');bins.querySelectorAll('.bin').forEach(x=>x.classList.add('ready'))});
      t.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',String(i)));pool.append(t)});
    bins.style.setProperty('--n',set.c.length);
    area.append(h('div',{class:'q',style:'padding:14px'},terms(set.k,set.t,set.n)),pool,bins);
    R.placed.forEach(wi=>{if(words[wi]&&!words[wi].el.disabled)put(wi)});
    if(words.length&&left===0)boardDone(area,'cat',words.length,errs,R.missed,play);
  };
  const R=S.run.cat;
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('cat',play));resumeQuiz(area,'cat',play)}
  else if(R&&R.kind==='cat'){R.missed=R.missed||[];rb.replaceChildren(resumeBar('cat',play));board(R)}
  else play();
}
/* ---------- detective game ---------- */
const QWN={who:['Who','Who = кой? Пита за човек.'],what:['What','What = какво? Пита за нещо или за информация (предмет, цвят, работа...).'],
  where:['Where','Where = къде? Пита за място.'],when:['When','When = кога? Пита за време: ден, месец, година, част от деня.'],
  why:['Why','Why = защо? Пита за причина. Отговорът често започва с because (защото) или to (за да).'],
  which:['Which','Which = кой/коя/кое (от няколко)? Пита за избор между определени неща: коя стая, кой автобус.'],
  whose:['Whose','Whose = чий/чия/чие? Пита на кого принадлежи нещо. Отговорът често е с \'s (Anna\'s).'],
  how:['How','How = как? Пита за начина, по който става нещо, или за състояние.'],
  howmany:['How many','How many = колко (на брой)? Използва се с броими неща: хора, кифлички, улики.'],
  howmuch:['How much','How much = колко? Пита за цена (пари) или за количество на неброими неща.'],
  howoften:['How often','How often = колко често? Пита за честота: every day, twice a week, never.'],
  howlong:['How long','How long = колко време? Пита за продължителност: for an hour, three days.'],
  howfar:['How far','How far = колко далеч? Пита за разстояние: metres, kilometres.'],
  howold:['How old','How old = на колко години? Пита за възраст.'],
  whattime:['What time','What time = в колко часа? Пита за точния час: at seven o\'clock.']};
/* ---------- real recordings with sentence highlighting (Детектив + Изгубеният турист) ---------- */
const AUD={"det-cat":{"s":[0.0,3.02,6.75,10.3,16.79,19.26,21.61,26.09,32.15,33.53,35.28,39.23]},"det-wallet":{"s":[0.0,1.52,4.31,7.33,9.63,14.92,19.18,23.95,26.0,30.81,33.02,35.26,38.0,39.83,41.33]},"det-bike":{"s":[0.0,2.85,7.24,11.5,14.03,18.98,20.37,22.95,26.35,28.43,32.79,36.04,38.5,41.49,43.55,46.22]},"det-boy":{"s":[0.0,5.34,7.6,12.87,16.26,19.44,24.07,26.95,30.24,33.74,37.48,39.86,45.46,47.28,52.52,55.19,58.43]},"det-necklace":{"s":[0.0,4.74,10.61,15.17,18.78,22.6,25.6,29.35,32.18,35.99,38.88,41.92,43.46,46.32,48.68,51.23]},"det-painting":{"s":[0.0,5.72,11.34,14.87,19.15,21.25,24.18,31.14,34.72,41.51,44.29,46.13,49.21,53.59,57.78,60.11,63.93]},"det-laptop":{"s":[0.0,3.86,8.19,16.11,18.85,21.02,23.11,27.36,32.63,39.87,42.21,44.66,49.28,51.98,54.18]},"det-hiker":{"s":[0.0,3.87,8.18,12.79,18.71,22.18,30.24,33.2,38.55,41.53,46.77,48.87,54.36,56.99,61.12]},"det-ring":{"s":[0.0,2.75,10.12,15.96,18.2,23.51,25.14,27.95,33.03,35.73,41.12,45.45,47.74,49.29,53.06,55.96]},"det-suitcase":{"s":[0.0,4.32,7.16,13.27,19.29,21.58,25.88,28.21,33.01,35.13,39.46,42.37,45.8,49.88,52.93,54.9,57.87]},"det-bakery":{"s":[0.0,3.74,7.95,11.44,16.94,19.27,22.8,27.05,31.21,34.46,39.54,42.74,45.55,49.63,54.9]},"tour-station":{"s":[0.0,3.05,6.18,10.18,12.66]},"tour-hotel":{"s":[0.0,2.69,5.52,9.19,12.88,15.13]},"tour-oldtown":{"s":[0.0,2.85,7.67,11.89,16.06,19.85,23.53]},"tour-airport":{"s":[0.0,2.19,9.3,11.65,14.04,18.06,24.63]},"tour-daytrip":{"s":[0.0,3.05,10.05,13.83,18.31,23.37]},"tour-pharmacy":{"s":[0.0,3.92,6.86,9.7,15.99,20.47,23.85]},"tour-meet":{"s":[0.0,5.39,10.34,14.43,19.87]},"tour-mountain":{"s":[0.0,3.97,6.64,9.5,16.01,19.18,24.0]},"tour-citytour":{"s":[0.0,4.74,7.27,12.98,16.99,21.05,27.11]},"tour-metro":{"s":[0.0,3.42,7.03,9.42,12.12,14.92,20.04]}};
let AU_CUR=null;
/* ---------- tap a word in any listening text: translation + highlight ---------- */
const TWG="a=един, една (неопределен член)\nab=AB (букви от пощенски код)\nabandon=изоставям, зарязвам\nable=способен (be able to = мога)\nabsence=отсъствие\nabsolutely=абсолютно\naccess=достъп\naccommodate=настанявам\naccording=според\naccount=сметка\naccountant=счетоводител\naccounts=сметки; счетоводство\naccurately=точно\nachieved=постигна\nachieving=постигане\nactivated=активиран\nactivates=активира\nactive=активен\nactual=действителен\nactually=всъщност\nadage=поговорка\nadam=(име)\nadapt=приспособявам се\nadd=добавям\nadded=добави\naddicted=зависим\nadding=добавяне\nadjective=прилагателно\nadjectives=прилагателни\nadmin=административна работа\nadmit=признавам\nadvance=напред; in advance = предварително\nadvantage=предимство\nadventure=приключение\nadvertise=рекламирам\nadvertising=реклама\naffecting=засягащ\naffects=засяга\nagency=агенция\nagile=гъвкав\nah=а!\nahead=напред\nahh=ааа!\nairline=авиокомпания\naisle=пътека (между рафтове)\nal=(име)\nalexander=(име)\nalexandra=(име)\nalgorithms=алгоритми\nalongside=заедно с\nalright=добре, наред\naltogether=изцяло; общо\nam=съм\namazing=невероятен\namerica=Америка\namerican=американски\namfo=(фамилия)\namplify=усилвам\nan=един, една (неопределен член)\nana=(име)\nancient=древен\nandrea=(име)\nandroid=Андроид\nangel's=на Ейнджъл\nanger=гняв\nangle=ъгъл\nangrily=гневно\nanna=(име)\nanthropologist=антрополог\nanticipation=очакване\nanxiety=тревожност\nanybody=някой; всеки\nanymore=вече (не)\nanytime=по всяко време\nanyway=както и да е\nanywhere=навсякъде; където и да е\napart=настрана\nappeared=появи се\nappetite=апетит\napplied=кандидатства\nappreciate=ценя; оценявам\nappropriate=подходящ\nare=са; си; сме\naren't=не са\narguing=споря\nark=ковчег\narmenia=Армения\narrested=арестуван\nartificial=изкуствен\nasia=Азия\nasleep=заспал\nassistant=помощник\nassociated=свързан\nassuming=ако приемем\nastana=Астана\nate=ядох\nathlete=спортист\nattach=прикрепям\nattachment=привързаност\nattacked=нападна\nattacker=нападател\nattempted=опита\nattitudes=нагласи\nattracted=привлечен\nattractive=привлекателен\naudiobook=аудиокнига\naugust=август\naustralia=Австралия\naustralian=австралийски\nauthor=автор\nautobiography=автобиография\nautomatic=автоматичен\navailable=наличен; свободен\naverage=среден; средно\navoid=избягвам\nawareness=осъзнатост\nb=(буквата B)\nba=(код на авиокомпания British Airways)\nba73vn=номер на полет\nbackwards=назад\nbaffles=обърква\nbai=(бай – обръщение към по-възрастен мъж)\nbait=стръв; въдица\nbaiting=подмамване\nbalance=баланс\nbanned=забранен\nbar=бар\nbarbecue=барбекю\nbarcelona=Барселона\nbarker=(фамилия)\nbased=базиран\nbasement=сутерен\nbasic=основен\nbasically=по принцип; в основата си\nbasket=кошница\nbattle=битка\nbbc=Би Би Си\nbbc's=на Би Би Си\nbbclearningenglish=BBC Learning English\nbblearningenglish=BBC Learning English\nbc=(преди Христа)\nbe=съм, бъда\nbeating=бия\nbecame=станах\nbecca=(име)\nbeen=бил (има + been)\nbegan=започна\nbegun=започнат\nbehaviours=поведения\nbeing=като е; бидейки\nbelfast=Белфаст\nbelief=вяра\nbelongings=вещи\nbelt=колан\nben=(име)\nbenefits=ползи\nbesides=освен това\nbest=най-добър; най-добре\nbet=обзалагам се\nbeth=(име)\nbetter=по-добър; по-добре\nbeyond=отвъд\nbias=предубеденост\nbillion=милиард\nbinge=преяждам; гледам на един дъх\nbit=малко (a bit); хапка\nbits=парченца\nbitter=горчив\nblocking=блокиране\nblows=духа\nboard=табло; качвам се\nboarding=качване (на самолет)\nbookshop=книжарница\nboost=подсилвам\nboris=(име)\nborovets=Боровец\nbother=притеснявам; безпокоя\nbought=купих\nbounce=отскачам\nbrady=(фамилия)\nbrand=марка\nbrands=марки\nbrazil=Бразилия\nbreach=нарушение\nbritain=Великобритания\nbritish=британски\nbroke=счупи\nbroken=счупен\nbrought=донесох\nbuilt=построен\nbulgaria=България\nbun=кифла (име на куче)\nburgas=Бургас (град в България)\nburn=горя; изгарям\nbusinessman=бизнесмен\nbustle=шум и движение\nbusyness=заетост\nbye=чао\nc=(буквата C)\ncab=такси\ncabinet=шкаф\ncaf=кафене\ncaffeine=кофеин\ncalifornia=Калифорния\ncalories=калории\ncame=дойдох\ncan=мога, може\ncan't=не мога\ncancellation=отказ, анулиране\ncannot=не мога\ncap=шапка (с козирка)\ncaribbean=карибски\ncarla=(име)\ncarnival=карнавал\ncart=количка (за пазаруване)\ncatherine=(име)\ncattle=добитък\ncaught=хванах\ncavemen=пещерни хора\ncd=CD (букви от пощенски код)\ncelebrate=празнувам\ncelebrity=знаменитост\ncent=цент\ncentral=централен\nceo=изпълнителен директор\ncereal=зърнена закуска\ncertain=сигурен; определен\ncertainly=разбира се; със сигурност\nchallenge=предизвикателство\nchallenges=предизвикателства\nchangeable=променлив\ncharmaine=(име)\ncheck-up=профилактичен преглед\ncheck-ups=профилактични прегледи\ncheeseburger=чийзбургер\ncheeseburgers=чийзбургери\ncheetah=гепард\nchemical=химичен; химикал\nchemicals=химикали\nchemistry=химия\nchest=гърди; сандък\nchina=Китай\nchips=пържени картофи\nchosen=избран\nchronic=хроничен\nchronically=хронично\nclaimed=твърдеше\nclapped=ръкопляскаха\nclara=(име)\nclare=(име)\nclerks=чиновници\nclients=клиенти\ncloser=по-близо\nclues=улики\ncoaching=треньорство\ncoastline=крайбрежие\ncollecting=събиране\ncollection=колекция\ncollins=(фамилия)\ncolombia=Колумбия\ncolourings=оцветители\ncolumbia=Колумбия\ncom=(.com – интернет адрес)\ncombat=борба; бия се\ncombination=комбинация\ncome=идвам\ncomment=коментар\ncommitted=извърши; ангажиран\ncommon=обичаен; общ\ncommunal=общ\ncompelled=принуден\ncompensate=компенсирам\ncompeting=състезава се\ncomplete=пълен; завършвам\ncompletely=напълно\ncompulsion=принуда\nconcern=загриженост\nconcerned=загрижен\nconcorde=Конкорд (свръхзвуков самолет)\nconditioned=приучен\nconditioning=климатизация\nconditions=условия\nconfuses=обърква\nconfusing=объркващ\ncongratulations=поздравления\nconnect=свързвам\nconnected=свързан\nconnection=връзка\nconsider=обмислям; смятам\nconsiders=смята\nconsolidates=затвърждава\nconstantly=постоянно\nconsultation=консултация, преглед\nconsume=консумирам\ncontain=съдържам\ncontained=съдържаше\ncontainer=съд; кутия\ncontaining=съдържащ\ncontains=съдържа\ncontent=съдържание\ncontributing=допринася\ncontrol=контрол; управлявам\ncontrolled=контролиран\ncontrols=контроли\nconvert=превръщам\ncooper=бъчвар\ncork=Корк\ncoronavirus=коронавирус\ncorridor=коридор\ncould=можех, бих могъл\ncouldn't=не можех\ncourtney=(име)\ncover=покривам; корица\ncovid=ковид\ncozier=(фамилия)\ncrave=копнея за\ncrawl=пълзя\ncream=крем; сметана\ncreative=творчески\ncreator=създател\ncreators=създатели\ncredit=кредит\ncreeping=пълзящ\ncrime=престъпление\ncriminal=престъпник\ncriminal's=на престъпника\ncriminals=престъпници\ncrisis=криза\ncritical=критичен\nculturally=културно\ncurious=любопитен\ncurries=къри ястия\ncute=сладък\ncyber=кибер-\ncycle=цикъл; колоездене\ncycles=колоездене; цикли\nd'you=ти/вие (do you)\ndaily=ежедневен\ndairy=млечни продукти\ndamage=щета; вреда\ndamaged=повреден\ndamped=заглушен\ndaniel=(име)\ndaniel's=на Даниел\ndata=данни\nde=(де)\ndeal=сделка, изгодно предложение, оферта\ndear=уважаеми, скъп\ndeceptive=подвеждащ\ndecoration=украса\ndefinitely=определено\ndefraud=мамя\ndefrauding=измамване\ndegree=степен; градус\ndegrees=градуса\ndelivery=доставка\ndemaio=(фамилия)\ndemand=искане; търсене\ndependable=надежден\ndepress=потискам\ndepressing=депресиращ\ndepression=депресия\ndesigned=проектиран; създаден\ndesire=желание\ndesperate=отчаян\ndessert=десерт\ndetailed=подробен\ndetails=подробности\ndetective=детектив\ndevious=хитър; коварен\ndiabetes=диабет\ndiamond=диамант\ndid=направих (минало от do)\ndidn't=не (не направих)\ndig=копая; забивам\ndilutes=разрежда\ndimitrova=(фамилия)\ndine=вечерям\ndirection=посока\ndirectly=директно\ndisappeared=изчезна\ndisappears=изчезва\ndisappointed=разочарован\ndisappointing=разочароващ\ndiscovered=откри\ndiscovers=открива\ndiscussion=дискусия\ndisease=болест\ndisgusting=отвратителен\ndislike=не харесвам\ndisplay=показвам; дисплей\ndisturbing=смущаващ\nditch=зарязвам\ndive=хвърлям се, гмуркам се\ndocument=документ\ndoes=прави (той/тя)\ndoesn't=не (той/тя не прави)\ndoing=правя; правене\ndollars=долара\ndon't=не (не правя)\ndone=направено\ndoom=гибел; обреченост\ndoomscroll=безкрайно скролване на лоши новини\ndoomscrolling=безкрайно скролване на лоши новини\ndouble=двоен\ndoubts=съмнения\ndozen=дузина (dozens of = десетки)\ndr=д-р\ndramatic=драматичен\ndropped=изпусна\ndrove=карах (кола)\ndublin=Дъблин\ndue=дължим; предвиден\ndug=копах\ne=(буквата E)\neast=изток\neaten=изяден\neconomic=икономически\neconomy=икономика\nedinburgh=Единбург\neighty=осемдесет\nelectronic=електронен\nelements=елементи\nelena=(име)\nella=(име)\nelse=още; друго\nelse's=на някой друг\nemily=Емили (женско име)\nemotional=емоционален\nemotions=емоции\nemployee=служител\nemployment=заетост\nencourage=насърчавам\nencourages=насърчава\nencouraging=насърчаване\nengage=ангажирам\nengagement=ангажираност\nengine=двигател\nengland=Англия\nenhancing=подобряване\nent=УНГ (уши, нос и гърло)\nenter=влизам\nentire=цял\nepidemiological=епидемиологичен\nepisode=епизод\nequals=е равно на\nequipment=оборудване\ner=ъъ\nerr=ъъ\nessential=съществен; необходим\nethical=етичен\nethiopia=Етиопия\neuros=евро\never=някога\neveryday=всекидневен\nevidence=доказателство\nevil=зъл\nevolution=еволюция\nevolutionary=еволюционен\nexacerbated=влоши\nexact=точен\nexaggerating=преувеличавам\nexcept=освен\nexciting=вълнуващ\nexcuse=извинете\nexhibitions=изложби\nexpert=експерт\nexperts=експерти\nexplanation=обяснение\nexplode=избухвам, експлодирам\nexploit=експлоатирам\nexplore=изследвам\nexpress=експресен, бърз\nexpression=израз\nextra=допълнителен\nextracted=извлечен\nfabricated=измислен\nfacebook=Фейсбук\nfairly=доста\nfake=фалшив\nfan=фен; вентилатор\nfancy=лъскав; харесвам\nfantasy=фантазия\nfashioned=(old-fashioned = старомоден)\nfeel=чувствам\nfell=падна (от fall); се спусна\nfelt=почувствах; усетих\nfi=(Wi-Fi)\nfierce=ожесточен, свиреп\nfifteen=петнадесет\nfifty=петдесет\nfight=бия се; битка\nfighting=бием се\nfigure=фигура; цифра\nfinal=последен, окончателен\nfinancial=финансов\nfind=намирам\nfiona=(име)\nfirework=фойерверк\nfirm=фирма; твърд\nfit=във форма; побирам се\nfits=пасва\nfizzy=газиран\nflew=летя\nflexibility=гъвкавост\nflexibly=гъвкаво\nflies=лети; мухи\nflour=брашно\nfocus=фокус; съсредоточавам се\nfootprint=отпечатък от стъпка\nforce=сила; принуждавам\nforced=принуден\nforcing=принуждаване\nforever=завинаги\nforgive=прощавам\nforgotten=забравен\nforty=четиридесет\nforward=напред\nfought=биха се\nfound=намерих\nfourteen=четиринадесет\nfourth=четвърти\nframe=рамка\nfrance=Франция\nfraud=измама\nfraudulently=чрез измама\nfreedom=свобода\nfreelancer=свободен професионалист\nfrench=френски\nfries=пържени картофи\nfrightening=плашещ\nfroze=замръзна (от freeze)\nfrozen=замръзнал\nfrustrating=дразнещ\nfully=напълно, изцяло\nfund=фонд\nfurther=по-нататък; още\ng=(буквата G)\ngain=печеля; придобивам\ngained=придоби\nganyo=(Бай Ганьо)\nganyo's=на Бай Ганьо\ngarage=гараж\ngas=газ\ngather=събирам (се)\ngave=дадох\ngears=предавки\ngeneral=общ\ngenius=гений\ngentleman=господин; джентълмен\ngentlemen=господа\ngeorgia=Грузия\ngeorgie=(име)\ngeorgiev=(фамилия)\ngeorgieva=(фамилия)\ngeorgina=(име)\ngerman=немски\ngermany=Германия\nget=получавам; ставам\ngets=получава; става\ngiant=огромен; великан\nginny=(име)\ngive=давам\ngiven=дадено\nglobal=световен\nglobally=по света\ngod=бог\ngoes=отива; казва\ngoing=отивам; ще (going to)\ngone=отишъл\ngoodbye=довиждане\ngoodness=добрина (my goodness = Боже мой)\ngot=получих; имам\ngotta=трябва да (got to)\ngps=GPS, навигация\ngrab=грабвам\ngrammar=граматика\ngrams=грама\ngraph=графика\ngreece=Гърция\ngreek=гръцки\ngrew=растях\ngrocery=хранителни стоки (grocery store = магазин за хранителни стоки)\nground=земя; почва\ngrown=пораснал\nguard=охранител; пазя\nguard's=на охранителя\nguards=охранители\nguess=предполагам; налучквам\nguessed=предположи\nguilty=виновен\nguys=хора; момчета\nhack=хакерско проникване\nhad=имах; беше имал\nhadn't=не бях (вече)\nhall=зала\nhalo=ореол\nhamburger=хамбургер\nhamburgers=хамбургери\nhankering=силно желание\nhappily=щастливо, радостно\nharm=вреда\nharmful=вреден\nharry=(име)\nharry's=на Хари\nhas=има (той/тя)\nhateful=омразен\nhaven=(haven't = нямам)\nhaven't=нямам; не съм (вече)\nhayward=(фамилия)\nhe's=той е\nheadlines=заглавия\nhealthily=здравословно\nheard=чух\nheld=държа\nhello=здравей, ало\nhelpful=полезен\nherbs=билки\nhere's=ето\nheritage=наследство\nhermione=(име)\nhero=герой\nherself=самата тя; себе си\nhey=хей!\nhi=здрасти\nhid=скри се\nhidden=скрит\nhire=наемам\nhistorical=исторически\nhmm=хм\nhogwarts=Хогуортс\nhole=дупка\nhomemade=домашен\nhonestly=честно казано\nhook=кука; закачка\nhooks=куки\nhoover=прахосмукачка\nhopefully=дано; надявам се\nhorrible=ужасен\nhospitality=гостоприемство; хотелиерство\nhost=водещ; домакин\nhousehold=домакинство\nhow's=как е\nhugged=прегърна\nhuman=човешки; човек\nhumans=хора; човеци\nhunt=ловувам; търся\nhurry=бързам; бързане\nhustle=суматоха\nhut=хижа\nhyde=(Хайд парк)\ni'd=аз бих; аз бях\ni'll=аз ще\ni'm=аз съм\ni've=аз имам; аз съм (вече)\nick=гадост\nid=документ за самоличност\nidiom=идиом\nidioms=идиоми\nimmediate=незабавен\nimmediately=веднага\nimmune=имунен\nimposing=налагане\nimpressive=впечатляващ\nincome=доход\nincredibly=невероятно\nindian=индийски\nindiana=Индиана\nindirectly=индиректно\ninflation=инфлация\ninfluence=влияние\ninfluencer=инфлуенсър\ninfluencers=инфлуенсъри\ninformal=неформален\ningredients=съставки\ninquiry=запитване\ninspire=вдъхновявам\ninstagram=Инстаграм\ninstance=случай (for instance = например)\ninstead=вместо това\ninterviewer=интервюиращ\ninvest=инвестирам\ninvestigating=разследване\ninvestors=инвеститори\ninvolves=включва\nios=iOS\nireland=Ирландия\nis=е\nisn't=не е\nissue=въпрос; проблем\nit's=то е; то има\nitalian=италиански\nitaly=Италия\nitems=предмети\nitself=самото\nivan=(име)\nivanov=(фамилия)\nivanova=(фамилия)\nivelina=Ивелина (женско име)\njamaican=ямайски\njames=(име)\njaneiro=Жанейро\njapan=Япония\njapanese=японски\njerk=глупак (грубо)\njewellery=бижута\njohn=(име)\njohnstone=(фамилия)\njones=(фамилия)\njoyous=радостен\njuly=юли\nkate=(име)\nkazakh=казахстански\nkazakhstan=Казахстан\nkent=(Кент – графство)\nkept=пазих\nkick=ритам\nkid=дете\nkids=деца\nkilometre=километър\nkilometres=километра\nkind=вид; мил\nknee=коляно\nknew=знаех\nknock=чукам\nknow=знам\nknown=известен; познат\nkostov=(фамилия)\nla=(ла)\nlaboratory=лаборатория\nlack=липса\nladder=стълба\nladies=дами\nland=земя\nlandscape=пейзаж\nlargest=най-голям\nlast=последен; миналия\nlater=по-късно\nlatin=латински\nlawton=(фамилия)\nlay=лежах\nle=(ле)\nlearnt=научих\nleast=най-малко\nled=водеше\nleft=тръгнах; ляво; останало\nlengthen=удължавам\nlent=зае (на някого)\nleo=(име)\nlet's=нека (да)\nlifestyle=начин на живот\nlifetime=живот (продължителност)\nlighthouse=фар\nliked=хареса\nlikely=вероятно\nlily=(име)\nlimit=ограничение\nlimiting=ограничаване\nlincoln=(Линкълн)\nlinked=свързан\nlinkedin=ЛинкдИн\nlinks=връзки\nliquid=течност\nlisa=(име)\nlisteners=слушатели\nliterally=буквално\nlivestock=добитък\nload=товар; зареждам\nloads=много\nloaf=самун (хляб)\nlobby=фоайе\nlocation=място, местоположение\nlocked=заключен\nlogin=вход (в акаунт)\nlondon=Лондон\nloose=разпилян, свободен; хлабав\nloss=загуба\nlost=изгубен\nlots=много\nloudspeaker=високоговорител\nloved=обичаше; обичах\nloyalty=лоялност\nluckily=за щастие\nlucky=късметлия\nluna=(луна)\nlunchtime=обедно време\nlunge=хвърлям се (към нещо)\nlying=лъжа; лежа\nmac=(Мак)\nmadam=госпожо\nmade=направих\nmadness=лудост\nmadrid=Мадрид\nmagic=магия; вълшебен\nmagically=като по магия\nmaglev=маглев (влак на магнитна възглавница)\nmaiden=мома\nmail=поща\nmaintain=поддържам\nmake=правя\nmanchester=Манчестър\nmanoeuvres=маневри\nmanufacturer=производител\nmarco=(име)\nmaria=(име)\nmarian=(име)\nmark=(име)\nmarketer=маркетолог\nmarketing=маркетинг\nmarkov=(фамилия)\nmaster's=магистърска (степен)\nmatter=въпрос; има значение\nmay=може (да)\nmayonnaise=майонеза\nmcdonald's=на Макдоналдс\nmcdonalds=Макдоналдс\nmcfries=пържени картофи от Макдоналдс\nmeant=означаваше\nmeasured=измерен\nmedal=медал\nmedia=медии\nmedical=медицински, здравен\nmedium=среден\nmega=мега, супер\nmegamart=„МегаМарт“ (име на магазин)\nmegan=(име)\nmeme=мем\nmen=мъже\nmen's=мъжки\nmental=умствен; психически\nmentality=манталитет\nmentally=психически\nmentioned=спомена\nmentioning=споменаване\nmentions=споменава\nmessy=разхвърлян\nmet=срещнах\nmetabolise=преработвам (в тялото)\nmetabolising=преработващ (в тялото)\nmetro=метро\nmexican=мексикански\nmight=може би, може да\nmilan=Милано\nmiles=мили\nmimi=(име на котка)\nmined=добиван (от мина)\nmines=мини; мои\nminimalist=минималист\nminimally=минимално\nmmm=мм\nmonster=чудовище\nmontenegro=Черна гора\nmortality=смъртност\nmoscow=Москва\nmr=господин\nmrs=госпожа\nmum's=на мама\nmusala=Мусала\nmust=трябва (задължително)\nnap=дрямка\nnatural=естествен\nnaturally=естествено\nnecklace=огърлица\nnegative=отрицателен; негативен\nnegativity=негативизъм\nneil=(име)\nneutral=неутрален\nnewcastle=Нюкасъл\nnext=следващ\nnicer=по-приятен\nniki=(име)\nnikolov=(фамилия)\nnon=не-\nnone=никой; нито един\nnoon=обед\nnorth=север\nnorthern=северен\nnotify=известявам\nnoun=съществително\nnowadays=в днешно време\nnutrition=хранене\nnutritional=хранителен\no=(буквата O)\no'clock=часа (в … часа)\nobservational=наблюдателен\nobvious=очевиден\nobviously=очевидно\noccasion=повод\nodd=странен\noff=изключен; извън\nofficially=официално\nofficials=служители; представители\noh=о!\nok=добре, окей\nokay=добре, окей\nolympic=олимпийски\nolympics=олимпийски игри\nones=такива (one = един)\nonto=върху, на\nooh=оо!\nooo=оо!\noptions=възможности\nordinary=обикновен\norganisation=организация\norganise=организирам\norganised=организиран\nosint=разузнаване от открити източници\notherwise=иначе\nout=навън; вън\noutdoor=на открито\noutlines=очертава\noutrage=възмущение\noutrageous=възмутителен\noverall=като цяло\novercome=преодолявам\noverconsumption=прекомерна консумация\novernight=за една нощ\nowe=дължа\nowners=собственици\noxford=Оксфорд\np=(буквата P)\npack=пакет\npacket=пакет\npaid=плати; платен\npainful=болезнен\npaintings=картини\npale=блед\npandemic=пандемия\npaolo=(име)\npaperboy=разносвач на вестници\nparis=Париж\nparticular=определен; особен\nparticularly=особено\npartnership=партньорство\npastry=сладкиш\npath=пътека\npatientcheckup-mayaclinicgp.com=имейл адрес на клиниката\npayment=плащане\npeak=връх\npeaty=(фамилия)\npence=пенса\npension=пенсия\nper=на (на час)\nperceived=възприет\nperception=възприятие\nperfume=парфюм\nperiod=период\npermanent=постоянен\npermission=разрешение\npersisted=упорстваше\npersonal=личен\nperspective=гледна точка\npeter=(име)\npeterson=(фамилия)\npetrova=(фамилия)\nphil=(име)\nphrasal=(фразов глагол)\nphrase=фраза; израз\nphrases=фрази\nphysiological=физиологичен\npinch=щипка\npl70wt=номер на полет\npleasant=приятен\nplenty=много, предостатъчно\nplovdiv=Пловдив\nplus=плюс\npocket=джоб\npodcast=подкаст\npodcasts=подкасти\npolitics=политика\npool=басейн\npopov=(фамилия)\nposing=преструвам се\npositive=положителен; позитивен\npositivity=позитивност\npost=пощенска кутия; публикация\nposted=публикува\nposts=публикации\npotter=(Хари Потър)\npound=паунд\npounds=паунда (британска валута)\npractice=упражнение; практика\nprague=Прага\npresentation=презентация\npresentations=презентации\npresenter=водещ\npreservatives=консерванти\npreserve=запазвам; консервирам\npreserved=запазен\npressure=натиск; налягане\npretend=преструвам се\nprevious=предишен\nprince=принц\nprint=печатам\nproducer=продуцент\nproduct=продукт\nproducts=продукти\nprofessor=професор\nprofitable=печеливш\nprogram=програма\nprograme=предаване\nprogramme=предаване; програма\nprogrammes=предавания\npromise=обещавам; обещание\npromote=популяризирам\npromoted=повишен\nproof=доказателство\nproper=правилен; истински\nproperly=както трябва\nprovocative=провокативен\nprovoke=предизвиквам\nprovoking=предизвикващ\npsychological=психологически\npsychologically=психологически\npsychology=психология\npublicist=рекламен агент\npump=помпа\npuppies=кученца\nput=слагам\nquarter=четвърт\nquit=отказвам се\nquiz=викторина\nr=(буквата R)\nrachel=(име)\nrage=ярост\nraiders=иманяри\nrakia=ракия\nran=тичах\nrapidly=бързо\nreact=реагирам\nreacting=реагиращ\nreaction=реакция\nreactions=реакции\nreade=(фамилия)\nrealise=осъзнавам\nreality=реалност\nrecap=резюме; повторение\nrecent=скорошен\nrecommend=препоръчвам\nrecommendations=препоръки\nrecommended=препоръчан\nrecommends=препоръчва\nrecord=записвам; запис\nrecovered=възстанови се\nreevaluate=преоценявам\nrefers=отнася се\nreflects=отразява\nrefresh=обновявам\nrefund=възстановяване на сума; възстановявам\nregarded=смятан\nregardless=независимо\nregular=редовен\nregularly=редовно\nrelated=свързан\nrelatively=сравнително\nrelax=отпускам се; релаксирам\nrelaxed=отпуснат\nrelaxing=релаксиращ\nrelief=облекчение\nremains=остава\nremind=напомням\nremote=далечен; дистанционен\nremoval=преместване; премахване\nremovals=преместване (на мебели)\nrepair=поправка; поправям\nrepeatedly=многократно\nrescue=спасяване\nrescuers=спасители\nresilience=устойчивост\nresponse=отговор; реакция\nresponses=отговори\nresponsibility=отговорност\nresponsible=отговорен\nretaining=задържане\nretention=задържане\nreuters=Ройтерс\nreveal=разкривам\nrevenue=приходи\nreview=преглед; ревю\nribbon=панделка\nribbons=панделки\nrid=освободен (get rid of = отървавам се)\nrigid=твърд; негъвкав\nriiiiip=трррас! (звук от скъсване)\nrila=Рила\nrio=Рио\nrisk=риск\nrisky=рисков\nroadworks=ремонт на пътя\nrob=(име)\nrock=скала; рок\nroll=кифла; търкалям\nrolls=кифлички\nron=(име)\nrosa=(име)\nrosa's=на Роза\nrose=роза; изгря\nrossi=(фамилия)\nrota=график на смените\nrotting=гниене\nroutine=рутина\nrub=търкам\nrun=тичам\nrush=бързане\nruth=(име)\ns=(’s = притежание или is)\nsabotage=саботаж\nsafer=по-безопасен\nsaid=каза\nsalesman=продавач\nsalesperson=продавач\nsaltiest=най-солен\nsalty=солен\nsam=(име)\nsandro=(име)\nsang=пя\nsara=(име)\nsarah=(име)\nsat=седях\nsatisfying=задоволяващ\nsauce=сос\nsaw=видях\nsay=казвам\nsays=казва\nscale=скала\nscary=страшен\nscene=сцена\nschedule=график\nscheme=схема; план\nschenk=(фамилия)\nscientifically=научно\nscotland=Шотландия\nscript=сценарий; писмо\nscrolling=скролване\nscrub=търкам\nsection=отдел, щанд, част\nsecurity=сигурност; охрана\nsee=виждам\nseek=търся\nseen=видян\nself=себе си\nsense=смисъл; усещане\nsensitive=чувствителен\nsent=изпратих\nseries=поредица; сериал\nserve=сервирам\nserved=сервира\nset=комплект; задавам\nsetting=обстановка\nseventy=седемдесет\nshake=клатя, тръскам\nshamahi=(фамилия)\nshanghai=Шанхай\nsharp=остър\nshe's=тя е\nshepherd=овчар\nshining=блестящ\nshinkansen=Шинкансен (японски бърз влак)\nshock=шок, изумление\nshopper=клиент, купувач (в магазин)\nshopska=шопска (салата)\nshots=изстрели; кадри\nshould=трябва, би трябвало\nshouldn't=не бива да\nshown=показан\nshut=затворен; затварям\nsignificantly=значително\nsilly=глупав\nsilver=сребро\nsir=господине\nskateboarding=скейтборд\nslang=жаргон\nslept=спах\nslightly=малко; леко\nsmiley=усмихнато личице\nsmith=(фамилия)\nsmoke=дим; пуфтя\nsmoking=пушене\nsocial=социален\nsofia=София\nsofia's=на София\nsoftware=софтуер\nsold=продаден\nsolely=единствено\nsolid=твърд; здрав\nsolutions=решения\nsolved=реши\nsophie=Софи (женско име)\nsore=болезнен\nsorry=съжалявам; извинявайте\nsort=вид; тип (sort of = нещо като)\nsour=кисел\nsource=източник\nsouth=юг\nspain=Испания\nspan=период\nspasova=Спасова (фамилия)\nspeaker=високоговорител; говорител\nspecialising=специализиращ се\nspecies=вид (животни)\nspecific=конкретен\nspecifically=конкретно\nsped=ускори\nspent=прекара; похарчи\nspice=подправка\nspices=подправки\nspiciest=най-лют\nspoke=говори\nsponsorship=спонсорство\nspot=забелязвам; петно; място\nspots=забелязва; петна\nspreading=разпространяване\nsprint=тичам с всички сили, спринтирам\nspy=шпионин\nsquashed=смачкан\nstaff=персонал\nstate=състояние; щат\nsteppes=степи\nstolen=откраднат\nstood=стоеше\nstorage=съхранение\nstore=магазин; съхранявам\nstores=магазини; съхранява\nstoyanova=(фамилия)\nstrangers=непознати\nstrangest=най-странен\nstrategist=стратег\nstrength=сила\nstress=стрес\nstressed=стресиран\nstrokes=инсулти\nstruck=удари\nstructure=структура\nstruggle=мъча се, боря се\nstuck=заседнал\nstuff=неща\nsubconsciously=подсъзнателно\nsubtitles=субтитри\nsuccessful=успешен\nsuccessfully=успешно\nsuch=такъв\nsudden=внезапен\nsuffer=страдам\nsugary=сладък (със захар)\nsuit=костюм\nsuki=(име)\nsumbiva=(име)\nsung=изпят\nsunshine=слънце, слънчева светлина\nsuper=супер\nsupply=доставка\nsupposed=трябва; предполага се\nsure=сигурен; разбира се\nsurfaces=повърхности\nsurgery=операция; хирургия\nsurprise=изненада\nsurreptitiously=тайно\nsurvive=оцелявам\nsustains=поддържа\nswam=плува\nsweating=потене\nsweeteners=подсладители\nswept=метях\nsymptoms=симптоми\nt=(n’t = не)\ntablets=таблетки\ntactics=тактики\ntake=вземам\ntaken=взето\ntap=чешма; докосвам\ntariffs=мита\ntask=задача\ntasks=задачи\ntaught=преподавах\ntaxi.booking@blabla.com=имейл адрес за резервации\ntbilisi=Тбилиси\nteaspoon=чаена лъжичка\ntechnical=технически\nteenage=тийнейджърски\ntemporarily=временно\ntend=склонен съм\ntension=напрежение\nterm=термин; срок\nterms=термини; условия\nterrace=тераса\ntext=текст\ntgv=TGV (френски бърз влак)\nth=(окончание: 5th = пети)\nthames=Темза\nthank=благодаря (thank you)\nthanked=благодари\nthankfully=за щастие\nthanks=благодаря\nthat's=това е\nthe=(член – определителен)\ntheft=кражба\nthemselves=самите те; себе си\ntheory=теория\nthere's=има\nthereby=по този начин\nthey'd=те биха\nthey'll=те ще\nthey're=те са\nthey've=те имат; те са (вече)\nthink=мисля\nthomas=(име)\nthough=макар че; обаче\nthought=помислих; мисъл\nthreat=заплаха\nthreatening=заплашителен\nthrew=хвърли\nthroat=гърло\nthroughout=през целия\nthrown=хвърлен\ntight=тесен; стегнат\ntim=(име)\ntimber=дървен материал\ntire=гума; изморявам\ntitles=заглавия\ntoast=препечена филия\ntobac=тютюн\ntobacco=тютюн\ntokyo=Токио\ntold=каза (на някого)\ntom=(име)\ntongue=език (орган)\ntonight=тази вечер\ntonnes=тона\ntook=взех\ntopic=тема\ntopical=актуален\ntopics=теми\ntore=скъса (от tear)\ntouch=докосвам; допир\ntoward=към\ntower=кула\ntoxic=токсичен\ntracksuit=анцуг\ntrade=търговия\ntram=трамвай\ntrams=трамваи\ntranscript=текст на записа\ntransport=транспорт\ntrauma's=на травмата\ntraumatic=травматичен\ntreating=лекуващ; отнасящ се\ntrend=тенденция\ntrending=модерен в момента\ntrick=трик\ntricky=сложен; труден\ntried=опитах\ntries=опитва\ntrophy=трофей, купа\ntrust=доверие; вярвам\ntruthful=искрен\ntube=метро (в Лондон)\ntv=телевизия\ntwice=два пъти\ntwitter=Туитър\nuk=Великобритания\nukraine=Украйна\nultimately=в крайна сметка\nultra=свръх\num=ъъ\nuncertain=несигурен\nuncertainty=несигурност\nuncomfortable=неудобен\nunconscious=несъзнателен\nunderlying=основен\nunderstood=разбрах\nunhealthy=нездравословен\nunlike=за разлика от\nunpleasant=неприятен\nunsalted=несолен\nunusual=необичаен\nunwittingly=несъзнателно\nupdated=обновен\nupset=разстроен\nupstairs=горе\nurgh=уф!\nuseful=полезен\nusing=използвам\nv=(буквата V)\nvacuuming=чистене с прахосмукачка\nvalue=стойност\nvalues=ценности\nvan=бус; микробус\nvans=бусове\nvariety=разнообразие\nvarna=Варна (град в България)\nvehicle=превозно средство\nverb=глагол\nversion=версия\nvictims=жертви\nvictoria=(име)\nvictoria's=на Виктория\nvietnam=Виетнам\nviolent=насилствен\nvirtual=виртуален\nviruses=вируси\nvisitors=посетители\nvocabulary=речников запас; думи\nvoldemort=Волдемор\nvulnerable=уязвим\nwallet=портфейл\nwandered=се скиташе\nwardrobes=гардероби\nwas=беше\nwasn't=не беше\nwaste=губя; отпадъци\nwatchers=зрители\nwe'll=ние ще\nwe're=ние сме\nwe've=ние имаме; ние сме (вече)\nweakened=отслабен\nwelcome=добре дошли; приветствам\nwent=отидох\nwere=бяха; бяхме\nweren't=не бяха\nwhat's=какво е\nwhenever=когато и да е\nwhere's=къде е\nwhereas=докато (за контраст)\nwherever=където и да\nwhilst=докато\nwhisper=шепна\nwho's=кой е\nwho've=които са (вече)\nwi=(Wi-Fi)\nwifi=безжичен интернет\nwill=ще\nwilliam=(име)\nwindy=ветровит\nwinks=намига\nwipe=бърша\nwithdraw=теглене; оттеглям\nwoke=събуди се\nwoken=събуден\nwon=спечелих\nwon't=няма да\nwondering=чудя се\nwooden=дървен\nwore=носех (дрехи)\nworksheet=работен лист\nworse=по-лош; по-зле\nworst=най-лош\nworth=струва; на стойност\nwould=би, бих\nwouldn't=не би\nwow=уау!\nwrapped=увит\nwrapper=опаковка\nwritten=написан\nwrote=писах\nyeah=да (разговорно)\nyell=крещя, викам\nyep=да (разговорно)\nyoga=йога\nyork=(New York = Ню Йорк)\nyou'd=ти би; ти беше\nyou'll=ти ще; вие ще\nyou're=ти си; вие сте\nyou've=ти имаш; ти си (вече)\nyoutube=Ютюб\nzero=нула\nzoom=профучавам";
let TWM=null,TWV=null,TW_SEL=null,TW_TIP=null,TW_T=0;
function twFind(w){
  if(TWM[w])return {w,bg:TWM[w]};
  if(TWV[w])return {w,bg:TWV[w]};
  const st=[];if(w.endsWith("'s"))st.push(w.slice(0,-2));
  [['ies','y'],['es',''],['s',''],['ed',''],['ed','e'],['ing',''],['ing','e'],['d',''],['ly',''],['er',''],['est',''],['ier','y'],['ied','y']].forEach(([a,b])=>{
    if(w.endsWith(a)&&w.length>a.length+2){const x=w.slice(0,-a.length)+b;st.push(x);if(x.length>2&&x[x.length-1]===x[x.length-2])st.push(x.slice(0,-1))}});
  for(const x of st){if(TWM[x])return {w,base:x,bg:TWM[x]};if(TWV[x])return {w,base:x,bg:TWV[x]}}
  return null;
}
function twLookup(raw){
  const w=String(raw).toLowerCase().replace(/[’‘]/g,"'").replace(/^[^a-z]+|[^a-z]+$/g,'');
  if(!w)return null;
  if(!TWM){TWM={};TWG.split('\n').forEach(l=>{const i=l.indexOf('=');if(i>0)TWM[l.slice(0,i)]=l.slice(i+1)});TWV={};DATA.V.forEach(v=>{const k=String(v[0]).toLowerCase();if(!TWV[k])TWV[k]=v[1]})
    try{const E=window.__REE.eps;Object.keys(E).forEach(id=>E[id].v.forEach(v=>{const k=String(v[0]).toLowerCase();if(!/\s/.test(k)&&!TWV[k])TWV[k]=v[1]}))}catch(e){}}
  const r=twFind(w);if(r)return r;
  if(w.includes('-')){const ps=w.split('-').map(twFind);if(ps.every(Boolean))return {w,bg:ps.map(x=>x.bg).join(' + ')}}
  return {w,bg:null};
}
function twWords(t){const out=[];String(t).split(/(\s+)/).forEach(x=>{if(!x)return;if(/[A-Za-z]/.test(x))out.push(h('span',{class:'tw',lang:'en'},x));else out.push(x)});return out}
function twHint(){return S.twSeen?null:h('p',{class:'twhint'},'👆 Докоснете коя да е английска дума от текста, за да видите превода ѝ.')}
/* unknown words: tap a word → "⭐ Непозната" – it stays highlighted in every text until it is unmarked */
function twKey(r){return r?(r.base||r.w):''}
function twUnk(){if(!S.unk||typeof S.unk!=='object')S.unk={};return S.unk}
/* the marked words as card objects for Флашкарти / the list in Речник */
function unkCards(){const U=twUnk();return Object.keys(U).sort((a,b)=>(U[b].t||0)-(U[a].t||0)).map(k=>{
  const v=(typeof byEn!=='undefined'&&byEn[k])?byEn[k][0]:null;let bg=U[k].bg||(v&&v.bg)||'';if(!bg){const r=twLookup(k);bg=(r&&r.bg)||'—'}
  return {en:k,bg,em:v?v.em:'',pos:v?v.pos:'',t:-1,l:v?v.l:'',unk:1}})}
function openUnkCards(){setOpt('fcT','unk');VOC_FC=true;S.tab='vocab';save();renderTabs();renderPanel();try{scrollTo(0,0)}catch(e){}}
function unkPanel(){
  const C=unkCards();
  const box=h('details',{class:'unkbox',open:C.length?'':null},h('summary',null,'⭐ Моите непознати думи ',h('b',null,'('+C.length+')')));
  if(!C.length){box.append(h('p',{class:'muted'},'Докоснете дума в текст (Слушалня, Детектив, Истински разговори…) и натиснете „⭐ Непозната“ – думата ще се появи тук и ще светне в жълто навсякъде.'));return box}
  box.append(h('div',{class:'unkact'},h('button',{type:'button',class:'btn rose',onclick:openUnkCards},'🃏 Упражнявай ги като карти'),
    h('span',{class:'muted'},'„Знам“ два пъти подред – думата излиза от списъка.')));
  const list=h('div',{class:'vlist'});
  C.forEach(v=>{const row=h('div',{class:'vrow'},h('span',{class:'e'},picOf(v)||'⭐'),h('div',{style:'min-width:0'},h('div',{class:'w',lang:'en'},v.en),h('div',{class:'b'},v.bg)),
    h('button',{type:'button',class:'unksay','aria-label':'Чуй думата',onclick:()=>{try{say(v.en)}catch(e){}}},'🔊'),
    h('button',{type:'button',class:'unkdel','aria-label':'Махни от непознатите',title:'Вече я знам',onclick:()=>{delete twUnk()[v.en];save();row.remove();
      box.querySelector('summary b').textContent='('+Object.keys(twUnk()).length+')';try{twMarkAll()}catch(e){}}},'✓'));list.append(row)});
  box.append(list);return box;
}
function twUnkBtn(r){
  const k=twKey(r);if(!k)return null;
  const b=h('button',{type:'button',class:'wtunk'});
  const lab=()=>{const on=!!twUnk()[k];b.textContent=on?'✓ Вече я знам':'⭐ Непозната';b.classList.toggle('on',on);
    b.setAttribute('aria-label',on?'Махни от непознатите думи':'Отбележи като непозната дума')};
  b.onclick=ev=>{ev.stopPropagation();const U=twUnk();if(U[k])delete U[k];else U[k]={bg:r.bg||'',t:Date.now()};save();lab();twMarkAll()};
  lab();return b;
}
const TWK=new WeakMap();let TWM_RAF=0;
function twMarkAll(){
  const U=twUnk(),any=Object.keys(U).length;
  document.querySelectorAll('.tw,.lsen .lw').forEach(el=>{
    if(el.closest('.regap'))return;
    const t=el.textContent;let c=TWK.get(el);
    if(!c||c.t!==t){if(!any){el.classList.remove('wunk');return}const r=twLookup(t);c={t,k:r?twKey(r):''};TWK.set(el,c)}
    el.classList.toggle('wunk',!!(c.k&&U[c.k]))});
}
/* new text on screen (a lesson, a story, a transcript) gets its unknown words highlighted */
new MutationObserver(recs=>{if(!S.unk||!Object.keys(S.unk).length||TWM_RAF)return;
  if(!recs.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('.tw,.lw')||n.querySelector('.tw,.lw')))))return;
  TWM_RAF=requestAnimationFrame(()=>{TWM_RAF=0;twMarkAll()})}).observe(document.documentElement,{childList:true,subtree:true});
function twClose(){if(TW_SEL)TW_SEL.classList.remove('wsel');TW_SEL=null;if(TW_TIP)TW_TIP.remove();TW_TIP=null;clearInterval(TW_T)}
function twShow(el){
  const same=TW_SEL===el;twClose();if(same)return;
  const r=twLookup(el.textContent);if(!r)return;
  el.classList.add('wsel');TW_SEL=el;
  if(!S.twSeen){S.twSeen=1;save();document.querySelectorAll('.twhint').forEach(x=>x.remove())}
  const tip=h('div',{class:'wtip',role:'status'},
    h('div',null,h('div',{class:'wtw',lang:'en'},r.w+(r.base?' ← '+r.base:'')),
    h('div',{class:'wtb'+(r.bg?'':' none')},r.bg||'Няма превод за тази дума')),
    h('button',{type:'button',class:'wtsay','aria-label':'Чуй думата',onclick:ev=>{ev.stopPropagation();try{say(r.w)}catch(e){}}},'🔊'),
    twUnkBtn(r));
  document.body.append(tip);TW_TIP=tip;
  const b=el.getBoundingClientRect(),z=pageZoom(),W=document.documentElement.clientWidth,tw=tip.offsetWidth*z,th=tip.offsetHeight*z;
  let left=b.left+b.width/2-tw/2;left=Math.max(8,Math.min(left,W-tw-8));
  let top=b.bottom+8;if(top+th>innerHeight-8&&b.top-th-8>8)top=b.top-th-8;
  tip.style.left=(left+scrollX)/z+'px';tip.style.top=(top+scrollY)/z+'px';
  TW_T=setInterval(()=>{if(!TW_SEL||!TW_SEL.isConnected)twClose()},400);
}
document.addEventListener('click',ev=>{
  const t=ev.target.closest&&ev.target.closest('.tw,.lsen .lw');
  if(t&&!t.closest('.regap')){ev.stopPropagation();ev.preventDefault();twShow(t);return}
  if(TW_TIP&&!ev.target.closest('.wtip'))twClose();
},true);
addEventListener('keydown',e=>{if(e.key==='Escape')twClose()});
function auSplit(t){const out=[];let cur=0;const re=/[.!?]["”]?\s+(?=["“A-Z0-9])/g;let m;while((m=re.exec(t))){out.push(t.slice(cur,m.index+m[0].length).trim());cur=m.index+m[0].length}out.push(t.slice(cur).trim());return out.filter(Boolean)}
const auFmt=s=>{s=Math.max(0,Math.round(s||0));return (s/60|0)+':'+String(s%60).padStart(2,'0')};
function audioText(text,key,upto){
  const meta=AUD[key],all=auSplit(text),parts=upto?all.slice(0,upto):all;
  const p=h('p',{class:'ctext atext'});p.dataset.sp='1';          /* dataset.sp: no robotic "read aloud" button on top of the real recording */
  if(!meta||meta.s.length!==all.length){p.append(...twWords(parts.join(' ')));return p}
  /* upto: only the beginning of the recording (the case file before the solution) */
  const END=upto&&meta.s[upto]!=null?meta.s[upto]-0.06:null;
  const au=new Audio();au.preload='auto';
  const url='audio/'+key+'.ogg';
  let ready=null;
  const load=()=>ready||(ready=fetch(url).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{au.src=URL.createObjectURL(b);return new Promise(ok=>{if(au.readyState>=1)return ok();au.addEventListener('loadedmetadata',ok,{once:true})})}).catch(()=>{ready=null;throw 0}));
  const spans=parts.map((s,i)=>h('span',{class:'asent',onclick:()=>{load().then(()=>{au.currentTime=meta.s[i];play()}).catch(()=>{})}},twWords(s)));
  spans.forEach((sp,i)=>{if(i)p.append(' ');p.append(sp)});
  const btn=h('button',{class:'btn rose aplay',type:'button','aria-label':'Слушай'},'▶ Слушай');
  const rng=h('input',{type:'range',class:'aseek',min:0,max:1000,value:0,step:1,'aria-label':'Позиция'});
  const tm=h('span',{class:'atime'},'0:00');
  const speeds=[1,0.85,0.7];let si=0;
  const spd=h('button',{class:'btn alt aspd',type:'button',title:'Скорост',onclick:()=>{si=(si+1)%speeds.length;au.playbackRate=speeds[si];spd.textContent=speeds[si]+'×'}},'1×');
  const bar=h('div',{class:'abar'},btn,rng,tm,spd);
  const wrap=h('div',{class:'aud'},bar,twHint(),p);
  let cur=-1;
  const mark=t=>{let i=-1;for(let j=0;j<meta.s.length;j++)if(meta.s[j]-0.12<=t)i=j;if(i===cur)return;cur=i;spans.forEach((sp,j)=>sp.classList.toggle('on',j===i))};
  const play=()=>{if(typeof ttsStop==='function')try{ttsStop()}catch(e){}
    if(AU_CUR&&AU_CUR!==au)AU_CUR.pause();AU_CUR=au;au.playbackRate=speeds[si];au.play().catch(()=>{})};
  btn.addEventListener('click',()=>{if(!au.paused){au.pause();return}load().then(play).catch(()=>{btn.textContent='Няма звук'})});
  au.addEventListener('play',()=>{btn.textContent='⏸ Пауза'});
  au.addEventListener('pause',()=>{btn.textContent=au.ended?'↺ Отново':'▶ Слушай'});
  const DUR=()=>END!=null?END:au.duration;
  const atEnd=()=>{btn.textContent='↺ Отново';cur=-2;spans.forEach(sp=>sp.classList.remove('on'));au.currentTime=0;rng.value=0;tm.textContent=auFmt(DUR())};
  au.addEventListener('ended',atEnd);
  if(END!=null){const chk=()=>{if(au.paused)return;if(au.currentTime>=END){au.pause();atEnd();return}requestAnimationFrame(chk)};au.addEventListener('play',()=>requestAnimationFrame(chk))}
  au.addEventListener('timeupdate',()=>{if(!wrap.isConnected){au.pause();return}
    if(DUR()){rng.value=Math.round(1000*Math.min(1,au.currentTime/DUR()));tm.textContent=auFmt(au.currentTime)+' / '+auFmt(DUR())}mark(au.currentTime)});
  rng.addEventListener('input',()=>{load().then(()=>{au.currentTime=DUR()*rng.value/1000;mark(au.currentTime)}).catch(()=>{})});
  load().catch(()=>{});                                            /* small files: fetch now so the first tap plays at once (and gets cached for offline) */
  return wrap;
}
/* Детектив: first only the case file up to the turn, then the detective's questions (who? where? how do you know?),
   and only then the whole story with the detail questions. c.f = [English sentences, Bulgarian sentences] of the case file,
   c.d = [[question, question in Bulgarian, right, wrong, wrong], …] */
const bgSplit=t=>{const out=[];let cur=0;const re=/[.!?][“"”]?\s+(?=[„"“А-ЯA-Z0-9])/g;let m;while((m=re.exec(t))){out.push(t.slice(cur,m.index+m[0].length).trim());cur=m.index+m[0].length}out.push(t.slice(cur).trim());return out.filter(Boolean)};
function detDeduce(c,area,R,done,head){
  const D=c.d||[];if(!Array.isArray(R.ded))R.ded=[];
  const trEl=h('p',{class:'ctr'},bgSplit(c.b).slice(0,c.f[1]).join(' '));trEl.hidden=true;
  const trBtn=h('button',{class:'btn alt',type:'button',onclick:()=>{trEl.hidden=!trEl.hidden;trBtn.textContent=trEl.hidden?'Покажи превода':'Скрий превода'}},'Покажи превода');
  const file=h('div',{class:'casefile'},h('div',{class:'chead'},h('span',{class:'cno'},'ДОСИЕ № '+(DATA.K.indexOf(c)+101)),h('span',{class:'stamp'},c.s)),h('h3',null,c.t),
    audioText(c.x,'det-'+c.id,c.f[0]),h('p',{class:'dedend'},'🔍 Досието свършва тук. Какво се е случило според вас?'),trEl,h('div',null,trBtn));
  const qa=h('div');area.replaceChildren(...(head||[]),file,qa);
  const ask=()=>{
    if(!area.isConnected)return;
    const i=R.ded.length;
    if(i>=D.length){qa.replaceChildren(h('div',{class:'dedgo'},h('p',null,'Сега прочетете и чуйте целия случай – вижте дали сте прави.'),
      h('button',{class:'btn rose huge',type:'button',onclick:()=>{R.rev=1;try{save()}catch(e){}done()}},'📂 Разкрий случая →')));return}
    const [qe,qb,right,...wr]=D[i];
    const q=h('div',{class:'q dedq'});
    q.append(h('div',{class:'bar',style:'width:100%'},h('span',null,'Заключение '+(i+1)+' / '+D.length),h('div',{class:'prog'},h('i',{style:`width:${100*i/D.length}%`})),h('span',null,'Верни: '+R.ded.filter(Boolean).length)),
      h('div',{class:'kind'},'🕵️ Детективът пита'),h('div',{class:'sent',lang:'en'},qe),h('div',{class:'tr'},qb));
    const pool=h('div',{class:'pool dedpool'});
    shuffle([right,...wr]).forEach(o=>{const t=h('button',{class:'tile',type:'button',lang:'en'},o);t.addEventListener('click',()=>{
      if(t.disabled)return;const ok=o===right;pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
      if(!ok)pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===right)x.classList.add('ok')});
      R.ded.push(ok);try{save()}catch(e){}try{sfx(ok?'ok':'bad')}catch(e){}
      q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Добро заключение!':'Не съвсем. Погледнете уликите отново.'),h('span',null,'Отговор: ',h('b',{lang:'en'},right))),
        h('button',{class:'btn rose',type:'button',onclick:ask},i+1<D.length?'Следващ въпрос →':'Готово →'));try{q.lastChild.focus()}catch(e){}});pool.append(t)});
    q.append(pool);qa.replaceChildren(q);
  };
  ask();
}
function gDet(p){
  p.append(...head('Детектив','Прочетете полицейското досие и разкрийте случая, като отговорите на въпросите на детектива.',
    '<b>Как се играе:</b> изберете случай. Първо получавате само досието – до момента, в който случаят още не е разкрит. Помислете като детектив и отговорете кой, къде или защо според уликите. После се отваря целият случай. Прочетете текста внимателно – можете да отворите превода на български. После отговорете на въпросите с блокчетата с думи. Етикетът показва въпросителната дума и какво пита тя. Преводът на въпроса се отваря само ако натиснете бутона „Превод на въпроса". Всеки верен отговор влиза в бележника на детектива.'));
  const area=h('div');p.append(area);
  const list=()=>{
    const cs=DATA.K.slice().sort((a,b)=>String(a.l).localeCompare(String(b.l)));   // every case is shown, whatever the level
    area.replaceChildren(cs.length?h('div',{class:'dgrid'},cs.map((c,i)=>{const best=S.det&&S.det[c.id];
      return h('button',{class:'dcard case',onclick:()=>openC(c)},h('span',{class:'cno'},'ДОСИЕ № '+String(DATA.K.indexOf(c)+101)),h('span',{class:'t'},c.t),h('span',{class:'d'},c.s),
        h('span',{class:'row'},h('span',{class:'tag'},c.l),h('span',null,best!=null?`Разкрит: ${best}/${c.q.length}`:`${c.q.length} въпроса`)))})):h('p',{class:'empty'},'Няма случаи за това ниво.'));
  };
  const openC=(c,R)=>{
    if(!R){R={kind:'case',id:c.id,total:c.q.length,res:[]};S.run.det=R;save();renderTabs()}
    if(c.d&&c.f&&!R.rev&&!R.res.length){detDeduce(c,area,R,()=>openC(c,R),[h('div',{class:'opts'},h('button',{class:'btn alt',onclick:list},'← Всички случаи'),h('span',{class:'tag'},c.l))]);return}
    const no=String(DATA.K.indexOf(c)+101);
    const trEl=h('p',{class:'ctr'},c.b);trEl.hidden=true;
    const trBtn=h('button',{class:'btn alt',type:'button',onclick:()=>{trEl.hidden=!trEl.hidden;trBtn.textContent=trEl.hidden?'Покажи превода':'Скрий превода'}},'Покажи превода');
    const file=h('div',{class:'casefile'},h('div',{class:'chead'},h('span',{class:'cno'},'ДОСИЕ № '+no),h('span',{class:'stamp'},c.s)),h('h3',null,c.t),audioText(c.x,'det-'+c.id),trEl,h('div',null,trBtn));
    const notes=h('ol',{class:'notes'});const nbox=h('div',{class:'notebook'},h('div',{class:'lbl'},'Бележник на детектива'),notes);
    const qa=h('div');
    area.replaceChildren(h('div',{class:'opts'},h('button',{class:'btn alt',onclick:list},'← Всички случаи'),h('span',{class:'tag'},c.l)),file,qa,nbox);
    const qs=c.q;
    const note=(j,ok)=>notes.append(h('li',{class:ok?'':'miss'},h('span',{class:'nq'},qs[j][1]),' ',h('b',null,qs[j][2][0])));
    R.res.forEach((ok,j)=>note(j,ok));
    const ask=()=>{
      if(S.run.det!==R)return;
      const i=R.res.length,score=R.res.filter(Boolean).length;
      if(i>=qs.length){S.det=S.det||{};S.det[c.id]=Math.max(S.det[c.id]||0,score);
        delete S.run.det;rb.replaceChildren();
        const dd=(R.ded||[]),dOk=dd.filter(Boolean).length;
        const p=logSession('det',score+dOk,qs.length+dd.length,0);
        const wrong=qs.map((_,j)=>j).filter(j=>R.res[j]===false);
        qa.replaceChildren(h('div',{class:'done-card'},h('div',{class:'big'},`${score}/${qs.length}`),dd.length?h('div',{class:'sub'},`Заключения преди развръзката: ${dOk} от ${dd.length}`):null,
          h('div',null,score===qs.length?'Случаят е разкрит! Отлична детективска работа.':score>=qs.length*0.7?'Случаят е разкрит! Прегледайте бележника, за да видите всички факти.':'Случаят е почти разкрит. Прочетете текста отново и опитайте пак.'),
          h('div',{class:'sub'},`Резултат: ${p}%`),
          h('div',{class:'opts',style:'justify-content:center'},
            wrong.length?h('button',{class:'btn rose',onclick:()=>{area.replaceChildren();startQuiz(area,'det',wrong.map(j=>({k:'det',c:c.id,q:j})),list,true)}},`Повтори грешните въпроси (${wrong.length})`):null,
            h('button',{class:'btn '+(wrong.length?'alt':'rose'),onclick:()=>openC(c)},'Отначало'),h('button',{class:'btn alt',onclick:list},'Друг случай'))));return}
      const q=h('div',{class:'q'});
      q.append(h('div',{class:'bar',style:'width:100%'},h('span',null,`Въпрос ${i+1} / ${qs.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/qs.length}%`})),h('span',null,`Верни: ${score}`)));
      detQ(c,i,q,ok=>{
        R.res.push(ok);rec(null,ok,'§K'+c.id+'|'+i);note(i,ok);
        q.append(h('button',{class:'btn rose',onclick:ask},i+1<qs.length?'Следващ въпрос →':'Разкрий случая →'));q.lastChild.focus()});
      qa.replaceChildren(q);
    };
    ask();
  };
  const rb=h('div');p.insertBefore(rb,area);
  const R=S.run.det;const rc=R&&R.kind==='case'&&DATA.K.find(x=>x.id===R.id);
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('det',list));resumeQuiz(area,'det',list)}
  else if(rc){rb.replaceChildren(resumeBar('det',list));openC(rc,R)}
  else{if(R)delete S.run.det;list()}
}
/* one detective question: used in the case and in mistake reviews */
function detQ(c,i,q,cb){
  const [qw,text,opts,bg]=c.q[i];const qn=QWN[qw]||[qw,''];
  q.append(terms(['qw'],qn[0],qn[1]),h('div',{class:'sent'},text));
  const bgEl=h('div',{class:'tr'},bg);bgEl.hidden=true;
  q.append(h('button',{class:'tag term plain',type:'button',onclick:()=>{bgEl.hidden=!bgEl.hidden}},'Превод на въпроса'),bgEl);
  const pool=h('div',{class:'pool'});
  shuffle(opts).forEach(o=>{const t=h('button',{class:'tile'},o);t.addEventListener('click',()=>{
    if(t.disabled)return;
    const ok=o===opts[0];pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
    if(!ok)pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===opts[0])x.classList.add('ok')});
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно! Записано в бележника.':'Не съвсем. Прочетете текста отново.'),h('span',null,'Отговор: ',h('b',null,opts[0]))));
    cb(ok)});pool.append(t)});
  q.append(pool);
}
/* the case or trip text, folded, for reviewing one question out of its story */
function contextBox(label,title,text,tr,extra){
  const d=h('details',{class:'ctx'},h('summary',null,label+': ',h('b',null,title)));
  const trEl=h('p',{class:'ctr'},tr);trEl.hidden=true;
  d.append(extra||null,h('p',{class:'ctext'},text),trEl,h('button',{class:'btn alt',type:'button',onclick:e=>{trEl.hidden=!trEl.hidden;e.target.textContent=trEl.hidden?'Покажи превода':'Скрий превода'}},'Покажи превода'));
  return d;
}
function rDetSpec(c,i,q,score,next){
  q.append(contextBox('Досие',c.t,c.x,c.b));
  detQ(c,i,q,ok=>{score(ok);rec(null,ok,'§K'+c.id+'|'+i);q.append(h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()});
}
/* ---------- mixed-tab renderers for meanings board and dialogues ---------- */
function rMean(q,score,next,sp){
  q.append(terms([],'Значения','Свържете думите с определения, примерни изречения и преводи. Етикетът на всеки ред показва вида задача.'));
  const used=new Set(),items=[];
  const add=(k,w,text,sub)=>{if(used.has(w))return false;used.add(w);items.push({k,w,text,sub});return true};
  /* a stop on the road gives its own words (sp.ws): a definition or an example where there is one, otherwise the translation; one slip is allowed */
  const ws=sp&&Array.isArray(sp.ws)?sp.ws.filter(w=>byEn[w]):null;
  if(ws){let nd=0,ne=0;ws.forEach(w=>{const d=nd<2&&DATA.D.find(d=>d[0]===w);if(d&&add('def',w,d[1],bgOf(w))){nd++;return}
      const f=ne<2&&DATA.F.find(f=>!f[4]&&f[3]===w);if(f&&add('ex',w,f[2].replace('___','_____'),f[5])){ne++;return}
      add('tr',w,bgOf(w),null)})}
  if(!ws){let n=0;for(const d of shuffle(DATA.D.filter(d=>okLv(d[2])))){if(add('def',d[0],d[1],bgOf(d[0]))&&++n===2)break}
  n=0;for(const f of shuffle(DATA.F.filter(f=>!f[4]&&okLv(f[1])))){if(add('ex',f[3],f[2].replace('___','_____'),f[5])&&++n===2)break}
  n=0;const ub=[];for(const v of shuffle(V.filter(v=>okLv(v.l)&&!v.en.includes(' ')))){if(ub.some(w=>clash(w,v.en))||items.some(it=>clash(it.w,v.en)&&it.w!==v.en))continue;ub.push(v.en);if(add('tr',v.en,v.bg,null)&&++n===2)break}}
  const its=shuffle(items);const hold=h('div',{style:'width:100%;text-align:left'});q.append(hold);
  matchBoard(hold,{
    left:its.map((it,i)=>({id:'m'+i,word:it.w,sub:it.sub,node:s=>s.append(h('span',{class:'txt'},
      h('span',{class:'rowhead'},h('span',{class:'tag strong'},MEANT[it.k][0]),h('span',{class:'task'},MEANT[it.k][1])),
      h('span',{class:'rtext'},it.text)),h('span',{class:'ph'},'?'))})),
    blocks:its.map((it,i)=>({id:'m'+i,label:it.w})),
    onDone:e=>{const ok=e===0||(ws&&e===1);score(ok);q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},e===0?'Всички съвпадения са верни!':ok?'Добре! Само един грешен опит.':`Готово. Грешни опити: ${e}.`)),h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()}});
}
function rDlg(g,q,score,next){
  q.append(h('div',{class:'meta'},h('span',{class:'tag'},g.l)),terms([],'Диалог: '+g.t,g.d+' Попълнете празните места ред по ред. Докоснете реплика, за да видите превода ѝ.'));
  const chat=h('div',{class:'chat',style:'width:100%;text-align:left'});const choices=h('div',{class:'pool'});q.append(chat,choices);
  let li=0,correct=0,total=0;
  const showLine=()=>{
    if(li>=g.x.length){choices.remove();S.dlg[g.id]=Math.max(S.dlg[g.id]||0,correct);const ok=correct===total;score(ok);itemMark('§G'+g.id,ok);
      q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Целият разговор е верен!':`Верни места: ${correct} от ${total}. Докоснете репликите, за да прочетете превода.`)),h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus();return}
    const [spk,text,tr]=g.x[li];const parts=parseLine(text);
    const bub=h('div',{class:'bub'});const btr=h('span',{class:'btr'},tr);btr.hidden=true;bub.addEventListener('click',()=>{btr.hidden=!btr.hidden});
    const gaps=[];parts.forEach(pt=>{if(typeof pt==='string')bub.append(pt);else{const gp=h('span',{class:'gap'},' ? ');gaps.push({el:gp,o:pt});bub.append(gp)}});
    chat.append(h('div',{class:'msg '+spk},h('span',{class:'who'},spk==='A'?'Човек А':'Човек Б'),bub,btr));li++;
    let gi=0;
    const nextGap=()=>{
      if(gi>=gaps.length){choices.replaceChildren();setTimeout(showLine,gaps.length?350:200);return}
      const {el,o}=gaps[gi];el.classList.add('cur');total++;
      choices.replaceChildren(...shuffle(o).map(w=>{const t=h('button',{class:'tile'},w);t.addEventListener('click',()=>{
        const ok=w===o[0];choices.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
        el.textContent=o[0];el.classList.remove('cur');el.classList.add(ok?'ok':'bad');if(ok)correct++;rec(byEn[o[0]]?o[0]:null,ok);
        if(!ok){choices.querySelectorAll('.tile').forEach(x=>{if(x.textContent===o[0])x.classList.add('ok')});btr.hidden=false}
        gi++;setTimeout(nextGap,ok?400:1200)});return t}));
    };
    nextGap();
  };
  showLine();
}
/* ---------- lost tourist ---------- */
const TOURT={ask:['Питане за посока','Задайте въпроса учтиво – подредете блокчетата или изберете правилния въпрос.',['question','qw']],
  give:['Упътване','Дайте или разберете упътване. Внимавайте с left (ляво) / right (дясно) и с предлозите за място.',['imperative','preposition']],
  env:['Описание на мястото','Опишете какво има около вас. Използвайте There is / There are и предлози за място (next to, opposite, between, behind).',['preposition','be']],
  time:['Планиране на времето','Пресметнете времето и направете план. Внимавайте с часовете и с at / in / on.',['future','preposition']],
  why:['Разбиране на текста','Намерете причината в текста.',['qw']]};
function mapEl(rows,legend){
  const lg={};(legend||'').split(';').forEach(p=>{const [e,n]=p.split('=');if(e)lg[e]=n});
  const grid=h('div',{class:'tmap',style:`--c:${rows[0].length}`});
  rows.forEach((r,ri)=>r.forEach(c=>{
    const cls=c==='═'?'road':c==='·'?'void':c==='⭐'?'road you':ri===1?'road water':'bld';
    grid.append(h('div',{class:'cell '+cls},c==='═'||c==='·'?'':h('span',{class:'ce'},c),lg[c]?h('span',{class:'cl'},lg[c]):c==='⭐'?h('span',{class:'cl'},'you'):null))}));
  return h('div',{class:'tmapwrap'},grid,h('div',{class:'tleg'},'⭐ = вие. Гледате надясно → ; горният ред е от лявата ви страна, долният – от дясната.'));
}
function gTour(p){
  p.append(...head('Изгубеният турист','Ориентирайте се в непознато място: питайте и давайте упътване, описвайте какво виждате и планирайте времето си.',
    '<b>Как се играе:</b> изберете ситуация и прочетете описанието (и картата, ако има). После минете през задачите една по една: изберете правилното блокче, подредете блокчета с думи в изречение или попълнете празните места. Етикетът показва вида задача, а преводът на задачата се отваря само ако натиснете бутона.'));
  const area=h('div');p.append(area);
  const list=()=>{
    const cs=DATA.TO.slice().sort((a,b)=>String(a.l).localeCompare(String(b.l)));   // every trip is shown, whatever the level
    area.replaceChildren(cs.length?h('div',{class:'dgrid'},cs.map(c=>{const best=S.tour&&S.tour[c.id];
      return h('button',{class:'dcard trip',onclick:()=>openT(c)},h('span',{class:'t'},c.t),h('span',{class:'d'},c.s),
        h('span',{class:'row'},h('span',{class:'tag'},c.l),h('span',null,best!=null?`Най-добър: ${best}/${c.st.length}`:`${c.st.length} задачи`)))})):h('p',{class:'empty'},'Няма ситуации за това ниво.'));
  };
  const openT=(c,R)=>{
    if(!R){R={kind:'case',id:c.id,total:c.st.length,res:[]};S.run.tour=R;save();renderTabs()}
    const trEl=h('p',{class:'ctr'},c.y);trEl.hidden=true;
    const trBtn=h('button',{class:'btn alt',type:'button',onclick:()=>{trEl.hidden=!trEl.hidden;trBtn.textContent=trEl.hidden?'Покажи превода':'Скрий превода'}},'Покажи превода');
    const card=h('div',{class:'casefile tourfile'},h('div',{class:'chead'},h('span',{class:'cno'},'ПЪТЕВОДИТЕЛ'),h('span',{class:'stamp'},c.s)),h('h3',null,c.t),
      c.m.length?mapEl(c.m,c.lg):null,audioText(c.x,'tour-'+c.id),trEl,h('div',null,trBtn));
    const qa=h('div');
    area.replaceChildren(h('div',{class:'opts'},h('button',{class:'btn alt',onclick:list},'← Всички ситуации'),h('span',{class:'tag'},c.l)),card,qa);
    const ask=()=>{
      if(S.run.tour!==R)return;
      const i=R.res.length,score=R.res.filter(Boolean).length;
      if(i>=c.st.length){S.tour=S.tour||{};S.tour[c.id]=Math.max(S.tour[c.id]||0,score);
        delete S.run.tour;rb.replaceChildren();
        const p=logSession('tour',score,c.st.length,0);
        const wrong=c.st.map((_,j)=>j).filter(j=>R.res[j]===false);
        qa.replaceChildren(h('div',{class:'done-card'},h('div',{class:'big'},`${score}/${c.st.length}`),
          h('div',null,score===c.st.length?'Стигнахте до целта без нито една грешка!':'Стигнахте до целта! Прочетете описанието отново и опитайте пак за пълен резултат.'),
          h('div',{class:'sub'},`Резултат: ${p}%`),
          h('div',{class:'opts',style:'justify-content:center'},
            wrong.length?h('button',{class:'btn rose',onclick:()=>{area.replaceChildren();startQuiz(area,'tour',wrong.map(j=>({k:'tour',c:c.id,s:j})),list,true)}},`Повтори грешните задачи (${wrong.length})`):null,
            h('button',{class:'btn '+(wrong.length?'alt':'rose'),onclick:()=>openT(c)},'Отначало'),h('button',{class:'btn alt',onclick:list},'Друга ситуация'))));return}
      const q=h('div',{class:'q'});
      q.append(h('div',{class:'bar',style:'width:100%'},h('span',null,`Задача ${i+1} / ${c.st.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/c.st.length}%`})),h('span',null,`Верни: ${score}`)));
      tourStep(c,i,q,ok=>{R.res.push(ok);rec(null,ok,'§O'+c.id+'|'+i);
        q.append(h('button',{class:'btn rose',onclick:ask},i+1<c.st.length?'Следваща задача →':'Край →'));q.lastChild.focus()});
      qa.replaceChildren(q);
    };
    ask();
  };
  const rb=h('div');p.insertBefore(rb,area);
  const R=S.run.tour;const rc=R&&R.kind==='case'&&DATA.TO.find(x=>x.id===R.id);
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('tour',list));resumeQuiz(area,'tour',list)}
  else if(rc){rb.replaceChildren(resumeBar('tour',list));openT(rc,R)}
  else{if(R)delete S.run.tour;list()}
}
function rTourSpec(c,i,q,score,next){
  q.append(contextBox('Ситуация',c.t,c.x,c.y,c.m.length?mapEl(c.m,c.lg):null));
  tourStep(c,i,q,ok=>{score(ok);rec(null,ok,'§O'+c.id+'|'+i);q.append(h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()});
}
/* one tourist task: used in the trip and in mistake reviews */
function tourStep(c,i,q,done){
      const st=c.st[i];const tt=TOURT[st.g]||['','',[]];
      const bgEl=h('div',{class:'tr'},st.b);bgEl.hidden=true;
      const bgBtn=h('button',{class:'tag term plain',type:'button',onclick:()=>{bgEl.hidden=!bgEl.hidden}},'Превод на задачата');
      q.append(terms(tt[2],tt[0],tt[1]));
      if(st.k==='C'){
        q.append(h('div',{class:'sent'},st.q),bgBtn,bgEl);
        const pool=h('div',{class:'pool col'});
        shuffle(st.o).forEach(o=>{const t=h('button',{class:'tile'},o);t.addEventListener('click',()=>{
          const ok=o===st.o[0];pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
          if(!ok)pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===st.o[0])x.classList.add('ok')});
          q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),h('span',null,'Правилно: ',h('b',null,st.o[0]))));done(ok)});pool.append(t)});
        q.append(pool);
      }else if(st.k==='B'){
        q.append(h('div',{class:'sent'},st.q),bgBtn,bgEl);
        const line=h('div',{class:'build'});const pool=h('div',{class:'pool'});const ph=h('span',{class:'bph'},'Докоснете блокчетата отдолу');line.append(ph);
        const upd=()=>{ph.hidden=line.querySelectorAll('.tile').length>0};let fin=false;
        shuffle([...st.c,...st.d]).forEach(w=>{const t=h('button',{class:'tile'},w);t.addEventListener('click',()=>{if(fin)return;if(t.parentNode===pool)line.append(t);else pool.append(t);upd()});pool.append(t)});
        const check=h('button',{class:'btn',onclick:()=>{if(fin)return;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent);if(!got.length)return;fin=true;
          const ok=got.join(' ')===st.c.join(' ');line.classList.add(ok?'ok':'bad');q.querySelectorAll('.tile').forEach(x=>x.disabled=true);check.disabled=true;clr.disabled=true;
          q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),h('span',null,'Правилно: ',h('b',null,st.c.join(' '))),h('span',{class:'tr'},st.b)));done(ok)}},'Провери');
        const clr=h('button',{class:'btn alt',onclick:()=>{if(fin)return;line.querySelectorAll('.tile').forEach(x=>pool.append(x));upd()}},'Изчисти');
        q.append(line,pool,h('div',{class:'typerow'},check,clr));
      }else{
        const parts=parseLine(st.q);const sent=h('div',{class:'sent long'});const gaps=[];
        parts.forEach(pt=>{if(typeof pt==='string')sent.append(pt);else{const g=h('span',{class:'gap'},' ? ');gaps.push({el:g,o:pt});sent.append(g)}});
        q.append(sent,bgBtn,bgEl);const pool=h('div',{class:'pool'});q.append(pool);
        let gi=0,wrong=0;
        const step=()=>{
          if(gi>=gaps.length){pool.remove();const ok=wrong===0;
            q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Всички места са верни!':`Грешни места: ${wrong} от ${gaps.length}.`),h('span',null,'Правилно: ',h('b',null,fillAll(st.q))),h('span',{class:'tr'},st.b)));done(ok);return}
          const {el,o}=gaps[gi];el.classList.add('cur');
          pool.replaceChildren(...shuffle(o).map(w=>{const t=h('button',{class:'tile'},w);t.addEventListener('click',()=>{
            const ok=w===o[0];pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);t.classList.add(ok?'ok':'bad');
            if(!ok){wrong++;pool.querySelectorAll('.tile').forEach(x=>{if(x.textContent===o[0])x.classList.add('ok')})}
            el.textContent=o[0];el.classList.remove('cur');el.classList.add(ok?'ok':'bad');gi++;setTimeout(step,ok?350:1100)});return t}));
        };
        step();
      }
}
/* ---------- 10. grammar guide ---------- */
function gGram(p){
  if(gramResume(p))return;
  p.append(...head('Царски пищови','Потърсете това, което искате да кажете, или отворете тема от списъка.',null));
  const q=h('input',{class:'search',type:'search',id:'gsearch',placeholder:'Търсене: вчера, ще, мога, the…','aria-label':'Търсене в царските пищови'});
  const les=h('div',{class:'lessec'}),list=h('div',{class:'glist'}),none=h('p',{class:'empty'},'Няма такъв пищов. Опитайте с една дума, например „вчера“ или „трябва“.');
  p.append(h('div',{class:'opts gsbar'},q));
  if(p.id==='panel')p.append(h('div',{id:'gramdrill'}));
  p.append(les,list,none);
  const LX=(DATA.LES||[]).map(l=>({l,a:gWords([l.t,l.g,l.gb,l.kw].join(' ')),b:gWords(JSON.stringify([l.s,l.p,l.tb,l.r,l.bg,l.ex]))}));
  const TX=DATA.GR.map(g=>({s:g.s,i:g.i.map(i=>({l:i,a:gWords(i[1]+' '+i[2]),b:gWords(i.slice(3).join(' '))}))}));
  const draw=()=>{
    const s=gWords(q.value),flat=TX.flatMap(g=>g.i);
    let L=LX,T=null;
    if(s.length){
      /* first what matches by name or by everyday word; only if nothing does, look inside the texts */
      L=gFind(LX,s,'a');T=gFind(flat,s,'a');
      if(!L.length&&!T.length){L=gFind(LX,s,'b');T=gFind(flat,s,'b')}
      if(!L.length&&!T.length&&s.length>1){const w=s.filter(x=>x.length>2);L=LX.filter(x=>w.some(y=>gHit(x.a,y)))}
    }
    les.replaceChildren(...(L.length?[h('h3',{class:'gsec'},'📘 Какво искате да кажете?'),lessonCards(L.map(x=>x.l),s.length>0&&L.length===1)]:[]));
    const gs=TX.map(g=>({s:g.s,i:T?g.i.filter(x=>T.includes(x)):g.i})).filter(g=>g.i.length);
    list.replaceChildren(...(gs.length?[h('h3',{class:'gsec'},'📖 Термини')]:[]),...gs.flatMap(g=>[h('h4',{class:'gsub'},g.s),h('div',{class:'gcards'},g.i.map(({l:i})=>
      h('div',{class:'gcard',id:'t-'+i[0]},h('div',{class:'gt'},h('strong',{lang:'en'},i[1]),h('small',{class:'bgt'},i[2])),h('p',{html:rich(i[3])}),
        h('p',{class:'gex'},h('i',{lang:'en'},i[4]),' ',h('small',{class:'bgt'},i[5])))))]));
    none.hidden=!!(L.length||gs.length);
    if(p.id!=='panel')try{decorate(p)}catch(e){}
  };
  q.addEventListener('input',draw);draw();
}
/* search: whole words from their beginning („ще“ does not find „къща“); apostrophes do not matter */
function gWords(s){return String(s).toLowerCase().replace(/[’'`]/g,'').split(/[^a-zа-яѝ0-9]+/).filter(Boolean)}
function gHit(words,w){return words.some(x=>x===w||(w.length>2&&x.startsWith(w))||(x.length>4&&w.startsWith(x)))}
function gFind(X,s,k){
  const r=X.filter(x=>s.every(w=>gHit(x[k],w))),ex=r.filter(x=>s.every(w=>x[k].includes(w)));
  return ex.length?[...ex,...r.filter(x=>!ex.includes(x))]:r;
}
/* ---------- vocab list ---------- */
function gVocabList(p){
  p.append(...head('Речник',`Всички ${NWORDS} думи в програмата, подредени по теми. Цветната точка показва докъде сте стигнали с всяка дума.`,null));
  const q=h('input',{class:'search',type:'search',id:'vsearch',placeholder:'Търсене на английски или български…','aria-label':'Търсене'});
  const th=h('select',{id:'vth','aria-label':'Тема'},h('option',{value:'all'},'Всички теми'),DATA.T.map((t,i)=>h('option',{value:i},t[1])));
  if(VOC_T!=null){th.value=String(VOC_T);VOC_T=null}
  const legend=h('span',{class:'opts',style:'gap:10px'},h('span',{class:'dot'}),'нова',h('span',{class:'dot k1'}),'в процес',h('span',{class:'dot k2'}),'научена');
  const list=h('div',{class:'vlist'});const cnt=h('span',{class:'lbl'});
  p.append(h('div',{class:'opts'},q,th),h('div',{class:'opts'},cnt,legend),list);
  const draw=()=>{const s=q.value.trim().toLowerCase();
    const r=VC.filter(v=>okLv(v.l)&&(th.value==='all'||v.t==+th.value)&&(!s||v.en.toLowerCase().includes(s)||v.bg.toLowerCase().includes(s)));
    cnt.textContent=`${r.length} думи`;
    list.replaceChildren(...r.map(v=>{const m=S.w[v.en]||0;return h('div',{class:'vrow'},h('span',{class:'e'},picOf(v)),h('div',{style:'min-width:0'},h('div',{class:'w'},v.en),h('div',{class:'b'},v.bg)),h('span',{class:'m'},v.l),h('span',{class:'dot'+(m>=2?' k2':m>0?' k1':'')}))}));
    
  };
  q.addEventListener('input',draw);th.addEventListener('change',draw);draw();
}
/* ---------- review & mistakes ---------- */
const MTYPE=[['all','Всички'],['word','Думи'],['sent','Изречения'],['dlg','Диалози'],['det','Детектив'],['tour','Турист']];
const typeOf=sp=>sp.k[0]==='l'?'lis':sp.k==='word'?'word':sp.k==='det'?'det':sp.k==='tour'?'tour':sp.k==='dlg'?'dlg':'sent';
function describe(sp){
  try{
    if(sp.k[0]==='l')return lDescribe(sp);
    if(sp.k==='word'){const v=byEn[sp.w][0];return {a:v.en,b:v.bg,em:v.em}}
    if(sp.k==='fill'){const f=DATA.F[sp.i];return {a:f[2].replace('___',f[3]),b:f[5]}}
    if(sp.k==='fam'){const it=DATA.W[sp.i].i[sp.j];return {a:it[2].replace('___',it[0]),b:it[3]}}
    if(sp.k==='syn'){const x=sp.x;return {a:`${x[0]} – ${x[1]}`,b:x[3]==='syn'?'синоними':'антоними'}}
    if(sp.k==='trans'){const t=DATA.TR[sp.i];return {a:`${t[3]} → ${t[4]}`,b:t[6]}}
    if(sp.k==='multi'){const m=DATA.M[sp.i];return {a:fillAll(m[2]),b:m[3]}}
    if(sp.k==='dlg'){const g=DATA.G[sp.i];return {a:'Диалог: '+g.t,b:g.d}}
    if(sp.k==='bt')return btDescribe(sp);
    if(sp.k==='det'){const c=DATA.K.find(x=>x.id===sp.c);const q=c.q[sp.q];return {a:`${q[1]} → ${q[2][0]}`,b:'Досие: '+c.t}}
    if(sp.k==='tour'){const c=DATA.TO.find(x=>x.id===sp.c);const st=c.st[sp.s];
      return {a:st.k==='C'?`${st.q} → ${st.o[0]}`:st.k==='B'?st.c.join(' '):fillAll(st.q),b:'Ситуация: '+c.t}}
  }catch(e){}
  return {a:'',b:''};
}
function whenTxt(due){const d=due-tnum();return d<=0?'за преговор днес':d===1?'преговор утре':`преговор след ${d} дни`}
function gMiss(p){
  p.append(...head('Преговор и грешки','Тук се събира всичко за преговор: сбъркани думи, изречения, въпроси от досиетата, задачи от пътешествията и думите от Карти с картинки.',
    '<b>Как работи:</b> всяка грешка идва тук. Сбърканата задача се връща за преговор след 1, 3, 7, 16, 35 и 90 дни. Всяка нова дума, която познаете, също влиза в този график. Тя излиза от списъка с грешки, когато я решите вярно в <b>два различни дни</b>.'));
  const rb=h('div'),area=h('div',{class:'mwrap'});p.append(rb,area);
  const R=S.run.miss;
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('miss',renderPanel));resumeQuiz(area,'miss',renderPanel);return}
  if(R)delete S.run.miss;
  // today's review
  const due=dueKeys();
  const sec1=h('section',{class:'sect'},h('h3',null,'Днешен преговор'));
  if(due.length){
    const n=Math.min(15,due.length);
    sec1.append(h('p',null,due.length===1?'1 задача чака днес.':`${due.length} задачи чакат днес.`+(due.length>15?' Един рунд е до 15 задачи.':'')),
      h('div',{class:'opts'},h('button',{class:'btn rose',onclick:()=>startQuiz(area,'miss',due.slice(0,n).map(specOf),renderPanel)},`Започни преговора (${n})`)));
  }else{
    const fut=Object.values(S.sr).map(r=>r.due).filter(d=>d>tnum());
    if(fut.length){const m=Math.min(...fut);const c=fut.filter(d=>d===m).length;
      sec1.append(h('p',{class:'muted'},`За днес няма задачи. Следващият преговор е ${m-tnum()===1?'утре':'след '+(m-tnum())+' дни'}: ${c} ${c===1?'задача':'задачи'}.`))}
    else sec1.append(h('p',{class:'muted'},'Още няма задачи за преговор. Те се появяват, след като сбъркате нещо в игрите.'));
  }
  area.append(sec1);
  // all mistakes
  const all=Object.keys(S.miss).map(k=>({k,sp:specOf(k),n:S.miss[k]})).filter(x=>x.sp).sort((a,b)=>b.n-a.n);
  const sec2=h('section',{class:'sect'},h('h3',null,'Всички грешки'));area.append(sec2);
  if(!all.length){sec2.append(h('p',{class:'empty'},'Все още нямате грешки. Започнете с някоя игра.'));return}
  let f=opt('missF','all');if(!all.some(x=>f==='all'||typeOf(x.sp)===f))f='all';
  const cnt=t=>all.filter(x=>t==='all'||typeOf(x.sp)===t).length;
  sec2.append(chipGroup('Покажи',MTYPE.filter(([t])=>cnt(t)).map(([t,n])=>[t,`${n} · ${cnt(t)}`]),f,k=>{setOpt('missF',k);renderPanel()}));
  const list=all.filter(x=>f==='all'||typeOf(x.sp)===f);
  const n=Math.min(10,list.length);
  const top=list.slice(0,Math.max(n,Math.min(list.length,20)));
  let armed=false;
  const clr=h('button',{class:'btn alt',onclick:()=>{
    if(!armed){armed=true;clr.textContent='Сигурни ли сте? Изчисти';clr.classList.add('warn');return}
    list.forEach(x=>{delete S.miss[x.k];delete S.sr[x.k]});save();renderTabs();renderPanel()}},f==='all'?'Изчисти списъка':'Изчисти тези');
  sec2.append(h('div',{class:'opts'},h('button',{class:'btn rose',onclick:()=>startQuiz(area,'miss',sample(top,n).map(x=>x.sp),renderPanel)},`Упражни ${n} ${n===1?'задача':'задачи'}`),clr));
  sec2.append(h('div',{class:'vlist mlist'},list.map(x=>{const d=describe(x.sp);const r=S.sr[x.k];
    return h('div',{class:'vrow'},x.sp.k==='word'?h('span',{class:'e'},d.em||''):null,
      h('div',{style:'min-width:0'},h('div',{class:'w'},d.a),h('div',{class:'b'},d.b),r?h('div',{class:'when'+(r.due<=tnum()?' now':'')},whenTxt(r.due)):null),
      h('span',{class:'m'},'×'+x.n))})));
}
/* ---------- progress ---------- */
const PROGG=['pics','mix','cat','det','tour','miss'];
const WD=['Н','П','В','С','Ч','П','С'];
function gProg(p){
  p.append(...head('Напредък','Вашите дни, рундове и резултати. Всичко се пази и след като затворите приложението.',null));
  const done=S.days[today()]||0,goal=S.goal||100,ds=dayStreak();
  const learned=Object.values(S.w).filter(x=>x>=2).length;
  // summary
  p.append(h('div',{class:'psum'},
    h('div',{class:'pcell'},h('span',{class:'lbl'},'Дни подред'),h('strong',null,(ds?'🔥 ':'')+ds),h('span',{class:'muted'},`най-много: ${Math.max(S.bestDays||0,ds)}`)),
    h('div',{class:'pcell'},h('span',{class:'lbl'},'Днес'),h('strong',null,`${done} / ${goal}`),h('div',{class:'prog'},h('i',{style:`width:${Math.min(100,100*done/goal)}%`}))),
    h('div',{class:'pcell'},h('span',{class:'lbl'},'Научени думи'),h('strong',null,learned),h('span',{class:'muted'},`от ${NWORDS}`)),
    h('div',{class:'pcell'},h('span',{class:'lbl'},'Точки'),h('strong',null,S.xp),h('span',{class:'muted'},`най-дълга серия верни: ${S.best}`))));
  p.append(h('div',{class:'opts'},h('span',{class:'lbl'},'Дневна цел'),h('div',{class:'gtiers'},GOALS.map(([n,t])=>
    h('button',{class:'gtier',type:'button','aria-pressed':goal===n?'true':'false',onclick:()=>{S.goal=n;save();renderStats();renderPanel()}},h('b',null,t),h('span',null,n+' отговора на ден'),h('span',null,(n<=40?5:n<=100?8:12)+' нови думи'))))));
  p.append(freezeBox());
  // last 14 days
  const days=[];for(let i=13;i>=0;i--){const t=new Date();t.setDate(t.getDate()-i);days.push(t)}
  const max=Math.max(goal,...days.map(t=>S.days[dstr(t)]||0));
  const gl=100*goal/max;
  p.append(h('section',{class:'sect'},h('h3',null,'Последните 14 дни'),
    h('div',{class:'days',role:'img','aria-label':'Отговори по дни за последните 14 дни'},
      h('div',{class:'goal',style:`bottom:calc(var(--lab) + var(--plot) * ${(gl/100).toFixed(3)})`},h('span',null,'цел '+goal)),
      days.map(t=>{const k=dstr(t),v=S.days[k]||0,isT=k===today();
        const fz=!!(S.frz&&S.frz[k]);
        return h('div',{class:'day'+(isT?' today':'')+(v>=goal?' hit':'')+(fz?' frozen':''),title:`${t.getDate()}.${pad(t.getMonth()+1)}: `+(fz?'замразен ден':`${v} отговора`)},
          h('span',{class:'v'},fz?'❄️':(v||'')),h('div',{class:'col'},h('i',{style:`height:${100*v/max}%`})),h('span',{class:'dl'},WD[t.getDay()]),h('span',{class:'dn'},t.getDate()))}))));
  // unfinished rounds
  const open=Object.keys(S.run||{}).filter(k=>GNAME[k]);
  if(open.length)p.append(h('section',{class:'sect'},h('h3',null,'Незавършени рундове'),h('div',{class:'opts'},open.map(k=>
    h('button',{class:'btn alt',onclick:()=>{S.tab=k;save();renderTabs();renderPanel()}},'Продължи: '+GNAME[k])))));
  // per drill
  const rows=PROGG.map(g=>{const L=S.log.filter(e=>e.g===g&&!e.r);if(!L.length)return null;
    const last=L[L.length-1],best=Math.max(...L.map(e=>e.p)),avg=Math.round(L.slice(-5).reduce((a,e)=>a+e.p,0)/Math.min(5,L.length));
    return h('tr',null,h('th',{scope:'row'},GNAME[g]),h('td',null,L.length),h('td',null,last.p+'%'),h('td',null,best+'%'),h('td',null,avg+'%'))}).filter(Boolean);
  const sec=h('section',{class:'sect'},h('h3',null,'По игри'));p.append(sec);
  if(rows.length)sec.append(h('div',{class:'tscroll'},h('table',{class:'ptable'},
    h('thead',null,h('tr',null,h('th',null,'Игра'),h('th',null,'Рундове'),h('th',null,'Последен'),h('th',null,'Най-добър'),h('th',null,'Средно (5)'))),h('tbody',null,rows))));
  else sec.append(h('p',{class:'muted'},'Още няма завършени рундове. Резултатът от всеки рунд ще се появи тук.'));
  // recent rounds
  const rec=S.log.slice(-15).reverse();
  if(rec.length)p.append(h('section',{class:'sect'},h('h3',null,'Последни рундове'),h('div',{class:'vlist',style:'grid-template-columns:1fr'},rec.map(e=>{
    const [y,m,d]=e.d.split('-');
    return h('div',{class:'vrow'},h('span',{class:'m',style:'margin:0'},`${d}.${m}`),h('div',{style:'min-width:0'},h('div',{class:'w'},(GNAME[e.g]||e.g)+(e.r?' · повторение':'')),h('div',{class:'b'},`${e.c} от ${e.n} верни`)),
      h('span',{class:'pp'+(e.p>=80?' hi':e.p<50?' lo':'')},e.p+'%'))}))));
}
/* ---------- short manual ---------- */
const TABINFO={stories:'Бай Ганьо пътува до Лондон: 4 истории и 4 дълги диалога с превод и звук.',path:'Кратки уроци за пълни начинаещи: поздрави, числа, служебни думи и Първите 100.',pics:'Свържете английските думи с картинките им.',
  blitz:'Две стени от тухли-думи – свържете българската с английската. Безкрайна игра, трудността се сменя сама.',
  phr:'Готови фрази за летище, хотел, ресторант, магазин, лекар, път, работа и спешни случаи.',
  mix:'Всички упражнения, смесени в рунд от 14 задачи: значения, диалози, попълване, словоформи, синоними и антоними, трансформации, дълги изречения.',
  cat:'Подредете блокчета с думи в групи – по теми или по граматика.',
  det:'Прочетете полицейско досие и отговорете на въпросите на детектива: Who, Where, How long…',
  trap:'Лъжливи приятели (magazine не е магазин) и грешките, които българите правят най-често: I am agree, explain me…',
  tour:'Питайте и давайте упътване, описвайте мястото и планирайте времето си.',
  gram:(DATA.LES||[]).length+' кратки урока по граматика – с разликите от българския и упражнение към всеки – и обяснения на термините.',
  vocab:'Всички думи с превод, теми и вашия напредък.',
  miss:'Днешният преговор и всичко, което сте сбъркали. Упражнете го, докато изчезне.',
  prog:'Дни подред, дневна цел, резултати от рундовете по игри.',
  map:'Нивата като път от спирки – по една за всяка тема. Пълните теми носят значка.'};
function renderManual(){
  const m=$('#manual');m.open=opt('manOpen',!(window.matchMedia&&matchMedia('(max-width:700px)').matches));
  m.replaceChildren(h('summary',null,'Как работи програмата'),
    h('div',{class:'mbody'},
      h('ul',{class:'mtips'},
        
        h('li',null,h('b',null,'Блокчета: '),'докоснете блокче, после мястото, където отива – или първо мястото, после блокчето. На компютър можете и да го плъзнете.'),
        h('li',null,h('b',null,'Етикети: '),'тъмният етикет показва вида задача. Термините с ⓘ отварят кратко обяснение на български.'),
        h('li',null,h('b',null,'Звук: '),'натиснете бутона с високоговорител до английски текст или докоснете блокче с английска дума, за да я чуете. Задачите за слушане са в „Думи и картинки" и в „Смесена тренировка".'),
        h('li',null,h('b',null,'Преводи: '),'скрити са по подразбиране – отворете ги с бутона, само ако наистина ви трябват.'),
        h('li',null,h('b',null,'Напредък: '),'всеки отговор се записва веднага. Ако затворите приложението по средата на рунд, при следващото отваряне продължавате от същия въпрос.')),
      h('div',{class:'mtabs'},TABS.map(([k,n],i)=>h('button',{class:'mtab',type:'button',onclick:()=>{S.tab=k;save();renderTabs();renderPanel();try{$('#panel').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}},
        h('span',{class:'n'},String(i+1).padStart(2,'0')),h('span',{class:'mt'},n),h('span',{class:'md'},TABINFO[k]||''))))));
  m.addEventListener('toggle',()=>setOpt('manOpen',m.open));
}
/* ================= LISTENING (added): speech, 🔊 buttons, listening tab ================= */
/* ---- speech engine: the device's own English voices ---- */
const TTS={ok:'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined',v:[],ready:false,btn:null,gen:0};
function ttsLoad(){
  if(!TTS.ok)return;let all=[];try{all=speechSynthesis.getVoices()||[]}catch(e){}
  const sc=v=>(/GB/i.test(v.lang)?4:/US/i.test(v.lang)?2:0)+(v.localService?1:0)+(/google|natural|enhanced|premium|neural/i.test(v.name)?2:0);
  TTS.v=all.filter(v=>/^en([-_]|$)/i.test(v.lang)).sort((a,b)=>sc(b)-sc(a));
  if(all.length)TTS.ready=true;
  document.dispatchEvent(new Event('ttsvoices'));
}
if(TTS.ok){ttsLoad();try{speechSynthesis.addEventListener('voiceschanged',ttsLoad)}catch(e){speechSynthesis.onvoiceschanged=ttsLoad}
  setTimeout(()=>{TTS.ready=true;ttsLoad()},1600)}
function ttsStop(){if(!TTS.ok)return;TTS.gen++;try{speechSynthesis.cancel()}catch(e){}if(TTS.btn){TTS.btn.classList.remove('on');TTS.btn=null}}
function ttsClean(t){return String(t||'').replace(/_{2,}/g,' … ').replace(/[\u{1F000}-\u{1FAFF}☀-➿️‍]/gu,'').replace(/[→⭐═·]/g,', ').replace(/\s+/g,' ').trim()}
function ttsChunks(t){const parts=t.match(/[^.!?]+[.!?]*["”')]*\s*/g)||[t];const out=[];let cur='';
  for(const p of parts){if(cur&&(cur+p).length>190){out.push(cur);cur=p}else cur+=p}if(cur.trim())out.push(cur);return out.map(s=>s.trim()).filter(Boolean)}
/* say(text,{btn,voice:0|1,rate,onend}) – voice 1 is a second voice for person B in dialogues */
function say(text,o){
  o=o||{};if(!TTS.ok)return false;const t=ttsClean(text);if(!t)return false;
  ttsStop();const g=TTS.gen;const btn=o.btn||null;if(btn){btn.classList.add('on');TTS.btn=btn}
  const two=TTS.v.length>1;const v=TTS.v[o.voice&&two?1:0];const ch=ttsChunks(t);let k=0;
  const done=()=>{if(g!==TTS.gen)return;if(btn){btn.classList.remove('on');if(TTS.btn===btn)TTS.btn=null}o.onend&&o.onend()};
  const nx=()=>{if(g!==TTS.gen)return;if(k>=ch.length){done();return}
    const u=new SpeechSynthesisUtterance(ch[k++]);if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';
    u.rate=o.rate||0.95;u.pitch=o.voice&&!two?1.35:1;
    u.onend=nx;u.onerror=()=>{if(g===TTS.gen)nx()};
    try{speechSynthesis.resume()}catch(e){}
    try{speechSynthesis.speak(u)}catch(e){done()}};
  setTimeout(nx,60);return true;
}
const SPK_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.6 6a8.6 8.6 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function spkBtn(getText,o){
  const b=h('button',{class:'spk',type:'button','aria-label':'Чуй на английски',title:'Чуй'});b.innerHTML=SPK_SVG;
  b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();if(b.classList.contains('on')){ttsStop();return}
    say(typeof getText==='function'?getText():getText,Object.assign({btn:b},o||{}))});
  b.addEventListener('keydown',e=>e.stopPropagation());
  return b;
}
function readBtn(getText){
  const b=h('button',{class:'btn alt rd',type:'button'});b.innerHTML=SPK_SVG;b.append('Прочети на глас');
  b.addEventListener('click',e=>{e.stopPropagation();if(b.classList.contains('on')){ttsStop();return}say(getText(),{btn:b})});
  return b;
}
const isEn=t=>!!t&&/[A-Za-z]/.test(t)&&!/[Ѐ-ӿ]/.test(t);
function bubText(bub){const c=bub.cloneNode(true);c.querySelectorAll('.gap').forEach(g=>{if(!g.classList.contains('ok')&&!g.classList.contains('bad'))g.textContent=' … '});c.querySelectorAll('.spk').forEach(x=>x.remove());return c.textContent}
/* ---- 🔊 buttons next to English text in every game ---- */
function decorate(root){
  if(!TTS.ok)return;
  const each=(sel,fn)=>root.querySelectorAll(sel).forEach(el=>{if(el.dataset.sp)return;el.dataset.sp='1';try{fn(el)}catch(e){}});
  each('.vrow .w',el=>{const t=el.textContent;if(isEn(t))el.append(spkBtn(t.replace(/\s+→\s+/g,'. ').replace(/\s+–\s+/g,', ')))});
  each('.sent',el=>{if(el.querySelector('.gap')||el.closest('.lq'))return;const t=el.textContent;if(isEn(t))el.append(spkBtn(t))});
  each('.fb b',el=>{const t=el.textContent;if(isEn(t))el.after(spkBtn(t))});
  each('.ctext',el=>{if(isEn(el.textContent))el.before(h('div',{class:'rdrow'},readBtn(()=>el.textContent)))});
  each('.msg',el=>{const who=el.querySelector('.who'),bub=el.querySelector('.bub');if(!who||!bub)return;
    who.append(spkBtn(()=>bubText(bub),{voice:el.classList.contains('B')?1:0}))});
  each('.slot .ans',el=>{const t=el.textContent;if(isEn(t))el.after(spkBtn(t))});
  each('.slot.done .ph',el=>{const t=el.textContent;if(isEn(t))el.append(spkBtn(t))});
  each('.rtext',el=>{const t=el.textContent;if(isEn(t))el.append(spkBtn(t))});
  each('.gex i, .termnote .ex i',el=>{const t=el.textContent;if(isEn(t))el.after(spkBtn(t))});
}
let decoQ=false;
const decoMO=new MutationObserver(()=>{if(decoQ)return;decoQ=true;requestAnimationFrame(()=>{decoQ=false;const pn=$('#panel');if(pn)decorate(pn)})});
if(TTS.ok&&$('#panel'))decoMO.observe($('#panel'),{childList:true,subtree:true,characterData:true});
/* tapping a tile with an English word says it (not inside listening tasks, where that would give the answer away) */
document.addEventListener('click',e=>{
  if(!TTS.ok||!e.target.closest)return;const t=e.target.closest('.tile');if(!t||t.disabled||t.closest('.lq,.ltab'))return;
  const n=t.firstChild;const tx=n&&n.nodeType===3?n.textContent:t.textContent;if(isEn(tx))say(tx);
},true);

/* ---- listening data ---- */
/* minimal pairs: [word A, word B, превод A, превод Б, sound group] */
const MP=[
 ['ship','sheep','кораб','овца','I'],['sit','seat','седя','седалка','I'],['fill','feel','пълня','чувствам','I'],['hit','heat','удрям','топлина','I'],
 ['chip','cheap','картофче (чипс)','евтин','I'],['bin','bean','кофа за боклук','бобено зърно','I'],['fit','feet','в добра форма','стъпала','I'],['still','steal','все още','крада','I'],
 ['bed','bad','легло','лош','E'],['pen','pan','химикалка','тиган','E'],['men','man','мъже','мъж','E'],['said','sad','каза','тъжен','E'],['head','had','глава','имаше','E'],['set','sat','поставям','седна','E'],
 ['cup','cap','чаша','шапка с козирка','U'],['hut','hat','колиба','шапка','U'],['cut','cat','режа','котка','U'],['fun','fan','забавление','вентилатор','U'],['bug','bag','буболечка','чанта','U'],
 ['full','fool','пълен','глупак','OO'],['pull','pool','дърпам','басейн','OO'],
 ['not','note','не','бележка','O'],['cost','coast','струва','крайбрежие','O'],['got','goat','получи','коза','O'],
 ['work','walk','работя','вървя пеша','ER'],['bird','board','птица','дъска','ER'],['shirt','short','риза','къс','ER'],['burn','born','горя','роден','ER'],['firm','form','фирма','формуляр','ER'],
 ['think','sink','мисля','мивка','TS'],['thick','sick','дебел (за предмет)','болен','TS'],['mouth','mouse','уста','мишка','TS'],['thing','sing','нещо','пея','TS'],['faith','face','вяра','лице','TS'],
 ['three','tree','три','дърво','TT'],['thin','tin','тънък','консерва, тенекия','TT'],['both','boat','и двата','лодка','TT'],['thank','tank','благодаря','резервоар','TT'],
 ['they','day','те','ден','DD'],['then','den','тогава','бърлога','DD'],['breathe','breed','дишам','развъждам','DD'],
 ['wine','vine','вино','лоза','WV'],['west','vest','запад','потник','WV'],['wet','vet','мокър','ветеринар','WV'],['worse','verse','по-лош','стих','WV'],
 ['bag','back','чанта','гръб','FN'],['dog','dock','куче','пристанище','FN'],['eyes','ice','очи','лед','FN'],['prize','price','награда','цена','FN'],
 ['leave','leaf','тръгвам','лист (на дърво)','FN'],['peas','peace','грах','мир','FN'],['card','cart','картичка','количка','FN'],['send','sent','изпращам','изпрати','FN']];
const MPT={I:'[ɪ] в „ship" е кратко и отпуснато. [iː] в „sheep" е дълго и изтеглено, като дълго българско „и".',
 E:'[e] в „bed" е като българското „е". [æ] в „bad" е по-отворено – между „е" и „а", с широко отворена уста.',
 U:'[ʌ] в „cup" е кратко, близко до българското „ъ" или „а". [æ] в „cap" е между „е" и „а".',
 OO:'[ʊ] в „full" е кратко и отпуснато. [uː] в „fool" е дълго, с изпънати напред устни.',
 O:'[ɒ] в „not" е кратко „о". [əʊ] в „note" е двоен звук – нещо като „оу".',
 ER:'[ɜː] в „work" е като дълго „ъ" без закръглени устни. [ɔː] в „walk" е дълго „о" със закръглени устни.',
 TS:'[θ] в „think": върхът на езика е между зъбите и духате въздух. [s] в „sink": езикът е зад зъбите.',
 TT:'[θ] в „three": въздухът минава между езика и зъбите. [t] в „tree": езикът спира въздуха за миг зад зъбите.',
 DD:'[ð] в „they": езикът е между зъбите и гласът звучи. [d] в „day": езикът е зад зъбите.',
 WV:'[w] в „wine": само устните се закръглят, зъбите не докосват устната. [v] във „vine": горните зъби докосват долната устна.',
 FN:'В българския звучната съгласна в края на думата оглушава („хляб" звучи като „хляп"). В английския не е така: „bag" и „back" са различни думи. Гласната преди звучна съгласна е и малко по-дълга.'};
const NW1=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
const NT=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
function nw(n){
  if(n<20)return NW1[n];if(n<100)return NT[n/10|0]+(n%10?'-'+NW1[n%10]:'');
  if(n<1000){const r=n%100;return NW1[n/100|0]+' hundred'+(r?' and '+nw(r):'')}
  const th=n/1000|0,r=n%1000;return nw(th)+' thousand'+(r?(r<100?' and ':' ')+nw(r):'');
}
function yw(y){if(y>=2000&&y<2010)return 'two thousand'+(y%10?' and '+NW1[y%10]:'');const a=y/100|0,b=y%100;return nw(a)+' '+(b===0?'hundred':b<10?'oh '+NW1[b]:nw(b))}
function tw(hh,mm){const H=n=>nw(((n-1)%12)+1);
  if(mm===0)return H(hh)+" o'clock";if(mm===15)return 'a quarter past '+H(hh);if(mm===30)return 'half past '+H(hh);if(mm===45)return 'a quarter to '+H(hh+1);
  return mm<30?nw(mm)+' past '+H(hh):nw(60-mm)+' to '+H(hh+1)}
const CUR={'£':['pound','pounds'],'€':['euro','euros'],'$':['dollar','dollars']};
function seqSay(arr,word){const out=[];for(let i=0;i<arr.length;){if(arr[i]===arr[i+1]&&arr[i]!==arr[i+2]){out.push('double '+word(arr[i]));i+=2}else{out.push(word(arr[i]));i++}}return out}
const ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function lnGen(t,L2){
  if(t==='teen'){const n=ri(13,19);return {k:'ln',t,a:String(Math.random()<.5?n:(n-10)*10)}}
  if(t==='num')return {k:'ln',t,a:String(L2?(Math.random()<.5?ri(101,999):ri(1001,9999)):ri(21,99))};
  if(t==='year')return {k:'ln',t,a:String(Math.random()<.5?ri(1950,1999):ri(2000,2030))};
  if(t==='time')return {k:'ln',t,a:ri(1,12)+':'+pad(L2?ri(0,11)*5:[0,15,30,45][ri(0,3)])};
  if(t==='price'){const p=L2?ri(1,99):ri(1,20);const ct=L2?(Math.random()<.2?0:ri(2,19)*5):[0,50,20,75][ri(0,3)];return {k:'ln',t,a:p+'.'+pad(ct),c:['£','€','$'][ri(0,2)]}}
  if(t==='phone'){const d=['0',['8','9'][ri(0,1)]];for(let i=0;i<8;i++)d.push(String(ri(0,9)));if(Math.random()<.6){const k=ri(2,8);d[k+1]=d[k];if(d[k+2]===d[k])d[k+2]=String((+d[k]+1)%10)}return {k:'ln',t,a:d.join('')}}
  return lnGen('teen',L2);
}
function lnSay(sp){
  const a=sp.a;
  if(sp.t==='teen'||sp.t==='num')return nw(+a);
  if(sp.t==='year')return yw(+a);
  if(sp.t==='time'){const [hh,mm]=a.split(':').map(Number);return tw(hh,mm)}
  if(sp.t==='price'){const [p,ct]=a.split('.').map(Number);const c=CUR[sp.c]||CUR['£'];return nw(p)+' '+(p===1?c[0]:c[1])+(ct?' '+nw(ct):'')}
  if(sp.t==='phone'){const g=[a.slice(0,4),a.slice(4,7),a.slice(7)];return g.map(x=>seqSay(x.split(''),d=>d==='0'?'oh':NW1[+d]).join(' ')).join(', ')}
  return '';
}
function lnShow(sp){if(sp.t==='price')return (sp.c||'')+sp.a;if(sp.t==='phone')return sp.a.slice(0,4)+' '+sp.a.slice(4,7)+' '+sp.a.slice(7);return sp.a}
const lnKey=sp=>'§Ln|'+sp.t+'|'+sp.a+(sp.c?'|'+sp.c:'');
const LNN={teen:'-teen или -ty',num:'Числа',year:'Години',time:'Часове',price:'Цени',phone:'Телефонен номер'};
const LNTASK={teen:'Чуйте числото и изберете правилното блокче.',num:'Чуйте числото и изберете правилното блокче.',year:'Чуйте годината и изберете правилното блокче.',
  time:'Чуйте часа и изберете правилното блокче.',price:'Чуйте цената и изберете правилното блокче.',
  phone:'Чуйте телефонния номер и изберете правилния.'};
const LNT={teen:'thirTEEN (13): ударението е в края, „t" се чува ясно, а „ee" е дълго. THIRty (30): ударението е в началото, „ty" е кратко.',
  num:'В британския английски след hundred се казва „and": 365 = three hundred and sixty-five.',
  year:'Годините се казват на две части: 1998 = nineteen ninety-eight. 2005 = two thousand and five. 2024 = twenty twenty-four.',
  time:'past = след (минути след часа), to = до (минути до следващия час). a quarter = 15 минути, half = 30 минути.',
  price:'Казва се „twelve pounds forty", без „and" и често без „pence" или „cents".',
  phone:'„oh" = 0. „double eight" = 88. Номерата се казват цифра по цифра, на групи.'};

/* ---- shared player: plays once by itself, then as many times as the learner wants ---- */
function lPlayer(q,getText,o){
  o=o||{};
  const big=h('button',{class:'lplay',type:'button','aria-label':'Чуй отново'});big.innerHTML=SPK_SVG;
  const api={play(){say(getText(),Object.assign({btn:big},o))},unlock(){}};
  big.addEventListener('click',()=>{if(big.classList.contains('on')){ttsStop();return}api.play()});
  q.append(h('div',{class:'lbox'},big,h('span',{class:'lleft'},'Натиснете, за да чуете отново – колкото пъти искате.')));
  setTimeout(()=>{if(big.isConnected)api.play()},300);
  return api;
}
const next1=(q,next)=>{q.append(h('button',{class:'btn rose',onclick:next},'Напред →'));q.lastChild.focus()};

/* 2. hear the word, tap the picture */
function rLp(sp,q,score,next){
  const v=byEn[sp.w]&&byEn[sp.w].find(x=>x.g);if(!v)throw 0;
  q.classList.add('lq');q.append(h('div',{class:'task'},'Чуйте думата и докоснете нейната картинка.'));
  const pl=lPlayer(q,()=>v.en);
  /* all six are pictures or all six are emoji, so the kind of drawing does not give the answer away */
  const opts=[v];
  for(const f of [x=>x.ph===v.ph&&x.t!==v.t,x=>x.ph===v.ph])if(opts.length<6)opts.push(...picPick(V.filter(x=>x.g&&f(x)&&okLv(x.l)),6-opts.length,opts.slice()));
  const grid=h('div',{class:'lgrid'+(v.ph?' ph':'')});let done=false;
  shuffle(opts).forEach(x=>{const b=h('button',{class:'tile lpic',type:'button','aria-label':'картинка'},gamePic(x));b._v=x;
    b.addEventListener('click',()=>{if(done)return;done=true;const ok=x===v;
      grid.querySelectorAll('.tile').forEach(t=>{t.disabled=true;if(t._v===v)t.classList.add('ok')});if(!ok)b.classList.add('bad');
      score(ok);rec(v.en,ok,'§Lp|'+v.en);pl.unlock();
      q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),h('span',null,v.ph?'':v.em+' ',h('b',null,v.en),' = '+v.bg),
        ok?null:h('span',{class:'tr'},`Вие избрахте ${x.ph?'„'+x.bg+'“':x.em+' ('+x.bg+')'}.`)));next1(q,next)});
    grid.append(b)});
  q.append(grid);
}
/* 3. minimal pairs */
function rLm(sp,q,score,next){
  const m=MP[sp.i];if(!m)throw 0;const said=m[sp.j];
  q.classList.add('lq');q.append(h('div',{class:'task'},'Двете думи звучат почти еднакво. Коя от тях чухте?'));
  const pl=lPlayer(q,()=>said);
  const row=h('div',{class:'lpair'});let done=false;
  [0,1].forEach(j=>{const b=h('button',{class:'tile lword',type:'button'},m[j]);
    b.addEventListener('click',()=>{if(done)return;done=true;const ok=j===sp.j;
      row.querySelectorAll('.tile').forEach((t,k)=>{t.disabled=true;if(k===sp.j)t.classList.add('ok')});if(!ok)b.classList.add('bad');
      score(ok);rec(null,ok,'§Lm|'+sp.i+'|'+sp.j);pl.unlock();
      q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},(ok?'Вярно! ':'Не съвсем. ')+`Чухте „${said}".`),h('span',{class:'tip'},MPT[m[4]])),
        h('div',{class:'lcmp'},h('span',{class:'lbl'},'Чуйте ги една след друга'),[0,1].map(k=>h('div',{class:'lcw'},h('b',null,m[k]),h('span',null,m[2+k]),spkBtn(m[k])))));
      next1(q,next)});
    row.append(b)});
  q.append(row);
}
/* 4. numbers, times, prices, phone numbers: pick the right block among look-alikes */
const tyPair=n=>n>=13&&n<=19?(n-10)*10:n>=30&&n<=90&&n%10===0?n/10+10:null;
function lnDecoys(sp){
  const a=sp.a,out=new Set();const add=x=>{if(x!=null&&x!==''&&String(x)!==a)out.add(String(x))};
  const numMut=n=>{const s=String(n),r=[];r.push(n+1,n-1,n+10,n-10);if(s.length>2)r.push(n+100,n-100);
    for(let i=0;i<s.length-1;i++){const c=s.split('');[c[i],c[i+1]]=[c[i+1],c[i]];if(c[0]!=='0')r.push(+c.join(''))}
    const t=n%100,tp=tyPair(t);if(tp!=null)r.push(n-t+tp);return r.filter(x=>x>0&&String(x).length===s.length)};
  if(sp.t==='teen'){const n=+a,tp=tyPair(n);add(tp);
    if(n<20){add(n+1<=19?n+1:n-2);add(n-1>=13?n-1:n+2);add(tyPair(n+1<=19?n+1:n-2));add(tyPair(n-1>=13?n-1:n+2))}
    else{const b=n/10;add(b+1<=9?(b+1)*10:(b-2)*10);add(b-1>=3?(b-1)*10:(b+2)*10);add(10+(b+1<=9?b+1:b-2));add(n+5)}}
  else if(sp.t==='num'||sp.t==='year')shuffle(numMut(+a)).forEach(add);
  else if(sp.t==='time'){const [hh,mm]=a.split(':').map(Number);const w=x=>((x-1+12)%12)+1;const f=(H,M)=>{M=(M+60)%60;return w(H)+':'+pad(M)};
    if(mm>0&&mm!==30){add(f(hh,60-mm));add(f(mm<30?hh-1:hh+1,60-mm))}
    add(f(hh+1,mm));add(f(hh-1,mm));add(f(hh,mm+5));add(f(hh,mm-5));add(f(hh,mm+30))}
  else if(sp.t==='price'){const [p,ct]=a.split('.').map(Number);const f=(P,C)=>P>0&&C>=0&&C<100?P+'.'+pad(C):null;
    add(f(ct,p));const tp=tyPair(p);if(tp!=null)add(f(tp,ct));const tc=tyPair(ct);if(tc!=null)add(f(p,tc));
    add(f(p+1,ct));add(f(p,ct+10));add(f(p,ct?ct-10:20));add(f(p-1,ct));add(f(p+10,ct))}
  else if(sp.t==='phone'){for(let k=0;k<12&&out.size<6;k++){const c=a.split('');const i=ri(2,9);
    if(Math.random()<.5&&i<9)[c[i],c[i+1]]=[c[i+1],c[i]];else c[i]=String((+c[i]+ri(1,9))%10);add(c.join(''))}}
  for(let k=0;k<20&&out.size<5;k++)add(lnGen(sp.t,true).a);
  return shuffle([...out]).slice(0,5);
}
function rLn(sp,q,score,next){
  const words=lnSay(sp);if(!words||sp.t==='spell')throw 0;const rate=sp.t==='phone'?0.85:0.95;
  q.classList.add('lq');q.append(h('div',{class:'meta'},h('span',{class:'tag'},LNN[sp.t]||'')),h('div',{class:'task'},LNTASK[sp.t]||''));
  const pl=lPlayer(q,()=>words,{rate});
  const show=x=>lnShow(Object.assign({},sp,{a:x}));const ans=show(sp.a);
  answerUI(q,{options:[ans,...lnDecoys(sp).map(show)],answer:ans,typed:false,gapEl:h('span'),onAnswer:ok=>{
    score(ok);rec(null,ok,lnKey(sp));pl.unlock();
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),
      h('span',null,'Правилно: ',h('b',null,ans)),h('span',{class:'tr lsay'},`Чухте: „${words}"`,spkBtn(words,{rate})),h('span',{class:'tip'},LNT[sp.t]||'')));
    next1(q,next)}});
  q.lastChild.classList.add('lnopts');
}
/* 5. dictation: type the whole sentence */
function lev1(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,e=0;
  while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}
  return e+(a.length-i)+(b.length-j)<=1}
function dictDiff(target,given){
  const A=target.split(/\s+/).filter(Boolean),B=given.trim().split(/\s+/).filter(Boolean);
  const kk=w=>w.toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9']/g,'').replace(/^'+|'+$/g,'');
  const a=A.map(kk),b=B.map(kk),n=a.length,m=b.length;
  const L=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)L[i][j]=a[i]&&a[i]===b[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const ops=[];let i=0,j=0;
  while(i<n&&j<m){if(a[i]&&a[i]===b[j]){ops.push(['=',i,j]);i++;j++}else if(L[i+1][j]>=L[i][j+1])ops.push(['-',i++]);else ops.push(['+',j++])}
  while(i<n)ops.push(['-',i++]);while(j<m)ops.push(['+',j++]);
  const rA=new Array(n).fill('wbad'),rB=new Array(m).fill('wx');let good=0,k=0;
  while(k<ops.length){
    if(ops[k][0]==='='){rA[ops[k][1]]='wok';rB[ops[k][2]]='wok';good++;k++;continue}
    const del=[],ins=[];while(k<ops.length&&ops[k][0]!=='='){(ops[k][0]==='-'?del:ins).push(ops[k][1]);k++}
    for(let t=0;t<Math.min(del.length,ins.length);t++){const x=del[t],y=ins[t];if(a[x].length>=3&&lev1(a[x],b[y])){rA[x]='wtypo';rB[y]='wtypo'}}
  }
  const ce=s=>expand(s.replace(/[’`]/g,"'").replace(/[^A-Za-z0-9'\s]/g,' '));
  const ok=ce(target)===ce(given)||(good===n&&m===n);
  return {ok,good,total:n,right:A.map((w,x)=>h('span',{class:rA[x]},w)),mine:B.length?B.map((w,y)=>h('span',{class:rB[y]},w)):[h('span',{class:'wx'},'—')]};
}
/* decoy words for the dictation blocks: real words that sound or look close to the ones in the sentence */
const HOMO=[['their','there',"they're"],['to','too','two'],['hear','here'],['your',"you're"],['its',"it's"],['know','no','now'],['write','right'],['buy','by','bye'],
  ['wear','where','were'],['our','hour'],['son','sun'],['meet','meat'],['sea','see'],['week','weak'],['one','won'],['for','four'],['whose',"who's"],['then','than'],
  ['a','an','the'],['in','on','at'],['is','are','was','were'],['do','does','did','done'],['he','she','it','they'],['this','these','that','those'],['his','her','him','he'],
  ['have','has','had'],['can',"can't",'could'],['will',"won't",'would'],['some','any'],['much','many'],['go','goes','went','going'],['make','made','makes'],
  ['like','likes','liked'],['live','lives','lived','leave'],['work','works','worked','walk'],['want','wants','wanted','won\'t'],['come','comes','came'],['get','gets','got'],
  ['eat','eats','ate','it'],['see','sees','saw'],['take','takes','took'],['give','gives','gave'],['say','says','said'],['tell','tells','told'],['think','thinks','thought','thing'],
  ['me','my','mine'],['we','us','our'],['you','your','you\'re'],['very','every'],['with','without'],['from','for'],['when','then','where'],['what','which','who'],
  ['not','note','nut'],['quite','quiet'],['live','life'],['walk','work'],['ship','sheep'],['sit','seat'],['full','fool'],['bad','bed'],['cap','cup'],['three','tree','free']];
const isReal=w=>!!byEn[w]||HOMO.some(g=>g.includes(w));
function wordVariants(w){
  const l=w.toLowerCase(),out=new Set();
  HOMO.forEach(g=>{if(g.includes(l))g.forEach(x=>{if(x!==l)out.add(x)})});
  if(/^[a-z]{3,}$/.test(l)){
    const c=[l.endsWith('s')&&!l.endsWith('ss')?l.slice(0,-1):l+'s',l.endsWith('e')?l+'d':l+'ed',l.endsWith('ed')?l.slice(0,-2):null,l.endsWith('e')?l.slice(0,-1)+'ing':l+'ing',l.endsWith('y')?l.slice(0,-1)+'ies':null];
    c.forEach(x=>{if(x&&x!==l&&isReal(x))out.add(x)});
  }
  const cap=w[0]!==w[0].toLowerCase()&&l!=='i';
  return [...out].map(x=>cap?x[0].toUpperCase()+x.slice(1):x);
}
function dictDecoys(toks,k){
  const have=new Set(toks.map(t=>t.toLowerCase()));const pool=new Set();
  shuffle(toks).forEach(t=>wordVariants(t).forEach(v=>{if(!have.has(v.toLowerCase()))pool.add(v)}));
  let out=shuffle([...pool]).slice(0,k);
  if(out.length<k){const extra=new Set();
    shuffle(toks).forEach(t=>{const l=t.toLowerCase();if(byEn[l])distractors(l,2).forEach(d=>{if(!d.includes(' ')&&!have.has(d))extra.add(d)})});
    out=out.concat(shuffle([...extra]).slice(0,k-out.length))}
  if(out.length<k)out=out.concat(sample(V.filter(v=>okLv(v.l)&&!v.en.includes(' ')&&!have.has(v.en)).map(v=>v.en),k-out.length));
  return out;
}
const sentToks=s=>s.replace(/[.,!?;:"“”()]/g,' ').split(/\s+/).filter(Boolean);
/* 5. dictation: build the sentence you hear from word blocks (with many decoys) */
function rLd(sp,q,score,next){
  const f=sp.en?[0,'',sp.en,'',null,sp.bg||'']:DATA.F[sp.i];if(!f)throw 0;const full=f[2].replace('___',f[3]);const toks=sentToks(full);
  q.classList.add('lq');q.append(h('div',{class:'task'},'Чуйте изречението и го подредете от блокчетата. Внимавайте: има и блокчета, които не са в изречението.'));
  const pl=lPlayer(q,()=>full);
  const nd=Math.min(9,Math.max(6,toks.length));
  const line=h('div',{class:'build','aria-label':'Вашето изречение'});const pool=h('div',{class:'pool'});
  const ph=h('span',{class:'bph'},'Докоснете блокчетата отдолу в реда, в който ги чувате');line.append(ph);
  const upd=()=>{ph.hidden=line.querySelectorAll('.tile').length>0};let done=false;
  shuffle([...toks,...dictDecoys(toks,nd)]).forEach(w=>{const t=h('button',{class:'tile',type:'button'},w);
    t.addEventListener('click',()=>{if(done)return;if(t.parentNode===pool)line.append(t);else pool.append(t);upd()});pool.append(t)});
  const check=h('button',{class:'btn',onclick:()=>{if(done)return;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent);if(!got.length)return;done=true;
    const ok=got.join(' ').toLowerCase()===toks.join(' ').toLowerCase();
    line.classList.add(ok?'ok':'bad');q.querySelectorAll('.build .tile, .pool .tile').forEach(x=>x.disabled=true);check.disabled=true;clr.disabled=true;
    score(ok);rec(null,ok,sp.en?undefined:'§Ld|'+sp.i);
    const r=dictDiff(toks.join(' '),got.join(' '));
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},
      h('span',{class:'h'},ok?'Вярно! Изречението е подредено точно.':`Верни думи: ${r.good} от ${r.total}.`),
      ok?null:h('div',{class:'ldiff'},h('span',{class:'lbl'},'Вашето изречение'),h('div',{class:'dl'},r.mine)),
      h('div',{class:'ldiff'},h('span',{class:'lbl'},'Правилно'),h('div',{class:'dl'},h('span',{class:'wok'},full),spkBtn(full))),
      ok?null:h('div',{class:'lkey'},h('span',{class:'wok'},'на мястото си'),h('span',{class:'wx'},'грешно или излишно')),
      h('span',{class:'tr'},f[5])));
    next1(q,next)}},'Провери');
  const clr=h('button',{class:'btn alt',onclick:()=>{if(done)return;line.querySelectorAll('.tile').forEach(x=>pool.append(x));upd()}},'Изчисти');
  q.append(h('div',{class:'arrow'},'↓'),line,pool,h('div',{class:'typerow'},check,clr));
}
/* 6. hear the definition, choose the word */
function rLf(sp,q,score,next){
  const d=DATA.D[sp.i];if(!d)throw 0;const [w,def]=d;
  q.classList.add('lq');q.append(h('div',{class:'task'},'Чуйте обяснението на прост английски. Коя дума описва то?'));
  const pl=lPlayer(q,()=>def);
  let ds=distractors(w,3);if(ds.length<3)ds=[...new Set([...ds,...sample(DATA.D.filter(x=>x[0]!==w).map(x=>x[0]),6)])].filter(x=>x!==w).slice(0,3);
  answerUI(q,{options:[w,...ds],answer:w,typed:false,gapEl:h('span'),onAnswer:ok=>{
    score(ok);rec(byEn[w]?w:null,ok,'§Lf|'+sp.i);pl.unlock();
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),h('span',null,h('b',null,w),' = '+bgOf(w)),
      h('span',{class:'tr lsay'},`Чухте: „${def}"`,spkBtn(def))));
    next1(q,next)}});
}
const LREND={lp:rLp,lm:rLm,ln:rLn,ld:rLd,lf:rLf};
const LSKIP=['lp','lm','ln','ld','lf'];   // listening tasks that can be skipped
Object.assign(KINDS,{lp:'Чуй и посочи',lm:'Слушане · Чуй разликата',ln:'Слушане · Числа, часове, цени',ld:'Слушане · Диктовка',lf:'Слушане · Чуй определението'});
function lSpec(k){
  const x=k.slice(2).split('|');
  if(x[0]==='p')return byEn[x[1]]&&byEn[x[1]].some(v=>v.g)?{k:'lp',w:x[1]}:null;
  if(x[0]==='m')return MP[+x[1]]?{k:'lm',i:+x[1],j:+x[2]?1:0}:null;
  if(x[0]==='n')return x.length>=3&&LNN[x[1]]?{k:'ln',t:x[1],a:x[2],c:x[3]||''}:null;
  if(x[0]==='d')return DATA.F[+x[1]]?{k:'ld',i:+x[1]}:null;
  if(x[0]==='f')return DATA.D[+x[1]]?{k:'lf',i:+x[1]}:null;
  return null;
}
function lDescribe(sp){
  if(sp.k==='lp'){const v=byEn[sp.w].find(x=>x.g)||byEn[sp.w][0];return {a:sp.w,b:'Слушане · '+v.bg}}
  if(sp.k==='lm'){const m=MP[sp.i];return {a:m[0]+' / '+m[1],b:`Слушане · чухте „${m[sp.j]}"`}}
  if(sp.k==='ln')return {a:lnShow(sp),b:'Слушане · '+(LNN[sp.t]||'')};
  if(sp.k==='ld'){const f=DATA.F[sp.i];return {a:f[2].replace('___',f[3]),b:'Диктовка'}}
  if(sp.k==='lf'){const d=DATA.D[sp.i];return {a:d[0]+' – '+d[1],b:'Слушане · определение'}}
  return {a:'',b:''};
}

function soundCheck(){
  const box=h('div',{class:'lcheck'});let init=false;
  const draw=()=>{
    if(init&&!box.isConnected){document.removeEventListener('ttsvoices',draw);return}init=true;
    let cls='',msg;
    if(!TTS.ok){cls='bad';msg='Този браузър не може да говори. Отворете програмата в Chrome, Safari или Edge.'}
    else if(TTS.v.length){cls='ok';msg=`Звукът е готов: ${TTS.v.length} английски ${TTS.v.length===1?'глас':'гласа'} на това устройство.`+(TTS.v.length===1?' В диалозите човек Б ще говори със същия глас, но по-високо.':'')}
    else if(!TTS.ready)msg='Търся английски гласове на това устройство…';
    else{cls='warn';msg='Не открих английски глас на това устройство. Натиснете „Тест". Ако думите звучат на български или няма звук, вижте указанията отдолу.'}
    box.className='lcheck '+cls;
    box.replaceChildren(h('span',{class:'ldot'}),
      h('div',{class:'lmsg'},h('div',null,msg),TTS.ok?h('details',{class:'lhelp',open:cls==='warn'?true:null},h('summary',null,'Няма звук или звучи странно?'),
        h('ol',null,h('li',null,'Проверете дали звукът на телефона е включен.'),
          h('li',null,'Android: отворете Настройки и потърсете „Синтезиран говор" (Text-to-speech).'),
          h('li',null,'Изберете „Speech Services by Google" (на Samsung може да е „Samsung TTS").'),
          h('li',null,'В настройките му изберете „Инсталиране на гласови данни" → English (United Kingdom) и го изтеглете.'),
          h('li',null,'iPhone: Настройки → Достъпност → Изговорено съдържание → Гласове → English.'),
          h('li',null,'Презаредете тази страница.'))):null),
      TTS.ok?h('button',{class:'btn alt',type:'button',onclick:e=>say('Hello! Nice to meet you.',{btn:e.currentTarget})},'Тест'):null);
  };
  document.addEventListener('ttsvoices',draw);draw();
  return box;
}
/* ---- tab 1: picture boards and "hear and tap" take turns ---- */
function rPb(sp,q,score,next){
  const pick=sp.w.map(i=>V[i]).filter(Boolean);if(pick.length<2)throw 0;
  q.append(h('div',{class:'task'},'Докоснете блокче с дума, после нейната картинка.'));
  const hold=h('div',{style:'width:100%;text-align:left'});q.append(hold);
  /* on the road (sp.r) the words are new: the Bulgarian is shown and one slip is allowed */
  matchBoard(hold,{pics:true,showSub:!!sp.r,
    left:pick.map((v,i)=>({id:'p'+i,word:v.en,sub:v.bg,node:s=>s.append(h('span',{class:'pic','aria-label':'картинка'},boardPic(v,pick)))})),
    blocks:pick.map((v,i)=>({id:'p'+i,label:v.en,sub:v.bg})),
    onDone:e=>{const ok=e===0||(!!sp.r&&e===1);score(ok);q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},e===0?'Всички картинки са свързани без грешка!':ok?'Добре! Само един грешен опит.':`Готово. Грешни опити: ${e}.`)));next1(q,next)}});
}
LREND.pb=rPb;KINDS.pb='Свържи думите с картинките';KINDS.lp='Чуй и посочи';
/* ---- tab 1, third task: one big picture, put the word blocks on the right objects ---- */
/* scene: [id, title, setting, [[word, x%, y%], ...]] – settings: in (room), out (park/farm), sea (beach), street */
const SCENES=[
 ['kitchen','В кухнята','in',[['coffee',13,30],['milk',37,30],['bread',63,30],['cheese',87,30],['apple',13,74],['banana',37,74],['egg',63,74],['cake',87,74]]],
 ['room','В стаята','in',[['window',13,28],['clock',37,26],['picture',63,26],['mirror',87,28],['door',13,72],['chair',37,76],['bed',63,74],['box',87,76]]],
 ['park','В парка','out',[['sun',12,20],['cloud',40,18],['bird',72,22],['tree',10,70],['flower',30,76],['dog',50,74],['bike',70,74],['ball',90,78]]],
 ['street','На улицата','street',[['shop',13,30],['bank',37,30],['hotel',63,30],['church',87,30],['car',15,78],['bus',40,78],['taxi',65,78],['traffic',88,76]]],
 ['beach','На плажа','sea',[['sun',12,18],['plane',45,16],['cloud',80,18],['boat',22,50],['sea',52,50],['fish',82,52],['hat',20,82],['umbrella',50,82],['ball',80,82]]],
 ['farm','Във фермата','out',[['sun',12,20],['bird',45,18],['tree',82,24],['horse',12,72],['cow',37,74],['pig',62,74],['sheep',87,74],['farm',62,24]]],
 ['school','В училището','in',[['clock',13,26],['map',45,26],['computer',80,28],['pen',12,74],['pencil',31,74],['notebook',50,74],['book',69,74],['paper',88,74]]]];
const emOf=w=>(byEn[w]||[]).find(v=>v.em);
function sceneItems(sc){return sc[3].map(([w,x,y])=>({w,x,y,v:emOf(w)})).filter(it=>it.v&&okLv(it.v.l))}
function scenesOk(){return SCENES.filter(sc=>sceneItems(sc).length>=6)}
function rScene(sp,q,score,next){
  const sc=SCENES.find(s=>s[0]===sp.s);if(!sc)throw 0;const items=sceneItems(sc);if(items.length<4)throw 0;
  const used=new Set(items.map(it=>it.w)),th=new Set(items.map(it=>it.v.t));
  let dpool=V.filter(v=>v.em&&okLv(v.l)&&!v.en.includes(' ')&&!used.has(v.en)&&th.has(v.t));if(dpool.length<2)dpool=V.filter(v=>v.em&&okLv(v.l)&&!v.en.includes(' ')&&!used.has(v.en));
  const decoys=[...new Set(sample(dpool,6).map(v=>v.en))].slice(0,2);
  q.append(h('div',{class:'task'},`${sc[1]}: докоснете блокче с дума, после предмета в картината. Две от блокчетата са излишни – те остават.`));
  const pic=h('div',{class:'scene sc-'+sc[2],role:'group','aria-label':'Картина: '+sc[1]});
  pic.append(h('div',{class:'sc-a'}),h('div',{class:'sc-b'}),h('div',{class:'sc-c'}));
  const pool=h('div',{class:'pool'});const stat=h('div',{class:'bar'});
  let sel=null,errs=0,left=items.length;
  const upd=()=>stat.replaceChildren(...[h('span',null,`Поставени: ${items.length-left} / ${items.length}`),errs?h('span',null,`Грешни опити: ${errs}`):null].filter(Boolean));
  const ready=on=>pic.querySelectorAll('.spot:not(.done)').forEach(s=>s.classList.toggle('ready',on));
  const place=(it,spot,word)=>{
    if(spot.classList.contains('done')||word==null)return;const tile=pool.querySelector(`.tile[data-w="${CSS.escape(word)}"]:not([disabled])`);if(!tile)return;
    if(word===it.w){spot.classList.add('done');spot.classList.remove('ready');spot.querySelector('.sclab').textContent=it.w;
      spot.setAttribute('aria-label',it.w+' – '+it.v.bg);spot.title=it.v.bg;
      tile.disabled=true;tile.classList.add('ok','gone');tile.classList.remove('sel');sel=null;ready(false);left--;rec(it.w,true);upd();
      if(left===0){pool.querySelectorAll('.tile:not([disabled])').forEach(t=>{t.disabled=true;t.classList.add('gone')});
        score(errs===0);q.append(h('div',{class:'fb '+(errs===0?'ok':'bad')},h('span',{class:'h'},errs===0?'Цялата картина е подписана без грешка!':`Готово. Грешни опити: ${errs}.`),
          h('span',{class:'tr'},items.map(x=>x.w+' – '+x.v.bg).join(' · '))));next1(q,next)}}
    else{errs++;rec(byEn[word]?word:null,false);rec(it.w,false);upd();tile.classList.add('bad');spot.classList.add('bad');setTimeout(()=>{tile.classList.remove('bad');spot.classList.remove('bad')},400)}
  };
  items.forEach(it=>{
    const spot=h('div',{class:'spot',role:'button',tabindex:'0','aria-label':'Предмет без надпис',style:`left:${it.x}%;top:${it.y}%`},h('span',{class:'em'},it.v.em),h('span',{class:'sclab'},'?'));
    spot.addEventListener('click',()=>{if(spot.classList.contains('done')){say(it.w);return}place(it,spot,sel)});
    spot.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();place(it,spot,sel)}});
    spot.addEventListener('dragover',e=>{e.preventDefault();spot.classList.add('over')});
    spot.addEventListener('dragleave',()=>spot.classList.remove('over'));
    spot.addEventListener('drop',e=>{e.preventDefault();spot.classList.remove('over');place(it,spot,e.dataTransfer.getData('text/plain'))});
    pic.append(spot)});
  shuffle([...items.map(it=>it.w),...decoys]).forEach(w=>{const t=h('button',{class:'tile',type:'button',draggable:'true','data-w':w},w);
    t.addEventListener('click',()=>{if(t.disabled)return;pool.querySelectorAll('.tile').forEach(x=>x.classList.remove('sel'));
      if(sel===w){sel=null;ready(false);return}sel=w;t.classList.add('sel');ready(true)});
    t.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',w));pool.append(t)});
  upd();q.append(h('div',{class:'scwrap'},pic),pool,stat);
}
LREND.scene=rScene;KINDS.scene='Голяма картина';

const PCHAIN=[['pb','Свържи думите с картинките'],['lp','Чуй и посочи'],['map','Карта на темите']];
function gPicsMix(p){
  const R0=S.run.pics;
  if(R0&&(R0.kind!=='quiz'||(R0.ch!==3&&!R0.retry))){delete S.run.pics;save();renderTabs()}  // a round saved by an older version of this tab starts over in the new order
  p.append(...head('Думи и картинки','Свържете английските думи с картинките им, разпознайте ги на слух и упражнете думите на една тема от картата на темите.',
    '<b>Как се играе:</b> задачите идват сами, в реда от бележката отдолу. „Свържи" и „Чуй и посочи" идват по 2 пъти, после следва картата. <b>Свържи</b>: докоснете блокче с дума, после картинката. <b>Чуй и посочи</b>: чувате дума и докосвате нейната картинка – можете да я чуете колкото пъти искате. <b>Карта на темите</b>: изберете спирка (тема) и минете през картите ѝ – плъзнете надясно за „знам", наляво за „не знам", нагоре, за да чуете думата.'));
  const ch=chainNote(PCHAIN,'Върви автоматично. „Свържи" и „Чуй и посочи" идват по 2 пъти, после следва картата на темите.');p.append(ch.box);
  const themes=DATA.T.map((t,i)=>[i,t[1]]).filter(([i])=>V.some(v=>v.t===i&&v.g&&okLv(v.l)));
  const sel=h('select',{id:'picT','aria-label':'Тема'},h('option',{value:'all'},'Всички теми'),themes.map(([i,n])=>h('option',{value:i},n)));
  sel.value=String(opt('picT','all'));if(sel.selectedIndex<0)sel.value='all';
  sel.addEventListener('change',()=>{setOpt('picT',sel.value);delete S.run.pics;save();renderTabs();renderPanel()});
  p.append(h('div',{class:'opts'},h('span',{class:'lbl'},'Тема'),sel),soundCheck());
  const rb=h('div'),area=h('div');p.append(rb,area);
  const VIX=IX(V);let lastItems=null;
  const refresh=()=>{const R=S.run.pics;if(R&&R.kind==='quiz'){lastItems=R.items;ch.draw(R,false)}else if(lastItems)ch.draw({items:lastItems,res:[]},true);else ch.draw(null,false)};
  const mo=new MutationObserver(()=>{if(!ch.box.isConnected){mo.disconnect();return}refresh()});mo.observe(area,{childList:true,subtree:true});
  const play=()=>{
    rb.replaceChildren();
    if(redoGate(area,'pics',play)){refresh();return}
    let cand=VC.filter(v=>v.g&&okLv(v.l)&&!v.en.includes(' ')&&(sel.value==='all'||v.t==+sel.value));
    if(cand.length<12)cand=VC.filter(v=>v.g&&okLv(v.l)&&!v.en.includes(' '));
    /* one board of pictures, one of emoji (when the theme has enough of both), then two words to hear */
    const B=x=>({k:'pb',w:x.map(v=>VIX.get(v))});
    const b1=picBoard(cand,6,true),b2=picBoard(cand.filter(v=>!b1.includes(v)),6,false),used=[...b1,...b2];
    const rest=cand.filter(v=>!used.some(x=>x.en===v.en)),ls=sample(rest.length>=2?rest:used,2).map(v=>({k:'lp',w:v.en}));
    const items=[B(b1),...(b2.length>=3?[B(b2)]:[]),...ls,{k:'map'}];
    lastItems=items;startQuiz(area,'pics',items,play);if(S.run.pics){S.run.pics.ch=3;save()}refresh();
  };
  if(S.run.pics&&S.run.pics.kind==='quiz'){rb.replaceChildren(resumeBar('pics',play));resumeQuiz(area,'pics',play)}
  else play();
  refresh();
}
/* ---- listening tasks that join the mixed training ---- */
function lMixItems(){
  const L2=okLv('2');
  const F=DATA.F.map((f,i)=>[f,i]).filter(([f])=>okLv(f[1])&&!/\d/.test(f[2]+f[3])&&sentToks(f[2]).length<=(L2?14:10)).map(x=>x[1]);
  const D=DATA.D.map((d,i)=>[d,i]).filter(([d])=>okLv(d[2])).map(x=>x[1]);
  const nt=shuffle(['teen','num','time','price','phone',...(L2?['year']:[])]);
  return [
    ...sample(MP.map((_,i)=>i),1).map(i=>({k:'lm',i,j:Math.random()<.5?0:1})),
    lnGen(nt[0],L2),
    ...sample(F,1).map(i=>({k:'ld',i})),
    ...sample(D,1).map(i=>({k:'lf',i}))];
}
TABINFO.pics='Три задачи в автоматичен ред: свържи думите с картинките и чуй и посочи (по 2 пъти), после карта на темите с карти за една тема.';
TABINFO.mix='Всички упражнения, смесени в рунд от 18 задачи: значения, диалози, попълване, словоформи, синоними и антоними, трансформации, дълги изречения и задачи за слушане.';
MTYPE.push(['lis','Слушане']);
/* ---- tab 2: categories join the mixed training; fixed order, each task type twice ---- */
function rCatSpec(sp,q,score,next){
  const sets=DATA.C.filter(c=>okLv(c.l)).map(c=>({t:c.t,n:c.n,k:(CATK.find(x=>c.t.includes(x[0]))||[0,[]])[1],c:c.c}));
  let set=sp.set||null;
  if(set){}else if(Math.random()<.25||!sets.length){const ok=DATA.T.map((t,i)=>({n:t[1],w:V.filter(v=>v.t===i&&okLv(v.l)&&v.pos==='n')})).filter(x=>x.w.length>=4);
    set={t:'Теми от речника',n:'Към коя тема принадлежи думата?',k:[],c:sample(ok,3).map(x=>[x.n,'',sample(x.w,4).map(v=>v.en)])}}
  else set=sets[Math.random()*sets.length|0];
  const per=set.c.length>=3?4:5;const words=[];set.c.forEach((c,ci)=>sample(c[2],per).forEach(w=>words.push({w,ci})));
  if(!words.length)throw 0;
  let sel=null,errs=0,left=words.length;
  const bins=h('div',{class:'bins'});const pool=h('div',{class:'pool'});const drops=[];
  const put=wi=>{const it=words[wi],t=it.el;t.classList.remove('sel');t.classList.add('ok');t.disabled=true;t.draggable=false;
    const bg=bgOf(it.w);if(bg&&!t.querySelector('small'))t.append(h('small',null,bg));drops[it.ci].append(t);left--};
  set.c.forEach((c,ci)=>{const drop=h('div',{class:'bdrop'});
    const b=h('div',{class:'bin',tabindex:'0',role:'button','aria-label':'Група '+c[0]},h('div',{class:'bhead'},h('strong',null,c[0]),c[1]&&c[1]!==c[0]?h('span',null,c[1]):null),drop);
    const go=wi=>{if(wi==null||!words[wi]||words[wi].el.disabled)return;const it=words[wi];
      if(it.ci===ci){put(wi);rec(byEn[it.w]?it.w:null,true);sel=null;bins.querySelectorAll('.bin').forEach(x=>x.classList.remove('ready'));
        if(left===0){score(errs===0);q.append(h('div',{class:'fb '+(errs===0?'ok':'bad')},h('span',{class:'h'},errs===0?'Всички думи са в правилните групи!':`Готово. Грешни опити: ${errs}.`)));next1(q,next)}}
      else{errs++;rec(byEn[it.w]?it.w:null,false);it.el.classList.add('bad');setTimeout(()=>it.el.classList.remove('bad'),400)}};
    drops[ci]=drop;
    b.addEventListener('click',()=>go(sel));
    b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(sel)}});
    b.addEventListener('dragover',e=>{e.preventDefault();b.classList.add('over')});
    b.addEventListener('dragleave',()=>b.classList.remove('over'));
    b.addEventListener('drop',e=>{e.preventDefault();b.classList.remove('over');go(+e.dataTransfer.getData('text/plain'))});
    bins.append(b)});
  shuffle(words.map((x,i)=>i)).forEach(i=>{const it=words[i];const t=h('button',{class:'tile',draggable:'true'},it.w);it.el=t;
    t.addEventListener('click',e=>{e.stopPropagation();if(t.disabled)return;pool.querySelectorAll('.tile').forEach(x=>x.classList.remove('sel'));
      if(sel===i){sel=null;bins.querySelectorAll('.bin').forEach(x=>x.classList.remove('ready'));return}
      sel=i;t.classList.add('sel');bins.querySelectorAll('.bin').forEach(x=>x.classList.add('ready'))});
    t.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',String(i)));pool.append(t)});
  bins.style.setProperty('--n',set.c.length);
  q.append(terms(set.k,set.t,set.n),h('div',{style:'width:100%;text-align:left;display:flex;flex-direction:column;gap:10px'},pool,bins));
}
LREND.cat=rCatSpec;KINDS.cat='Категории';
/* the order of task types in a round; each type comes twice in a row */
const CHAIN=[['mean','Значения'],['fill','Попълни празното място'],['fam','Словоформи'],['syn','Синоними и антоними'],['cat','Категории'],
  ['trans','Трансформация'],['multi','Дълги изречения'],['dlg','Диалози'],['lm','Чуй разликата'],['ln','Числа, часове, цени'],['ld','Диктовка'],['lf','Чуй определението']];
const chainKey=sp=>sp.k==='pair'?'syn':sp.k;
function chainItems(){
  const L2=okLv('2');
  const F=DATA.F.map((f,i)=>[f,i]).filter(([f])=>okLv(f[1])).map(([,i])=>i);
  const W=[];DATA.W.forEach((f,fi)=>{if(okLv(f.l))f.i.forEach((it,j)=>W.push({i:fi,j}))});
  const T=DATA.TR.map((t,i)=>[t,i]).filter(([t])=>okLv(t[0]));const TQ=T.filter(([t])=>'qnw'.includes(t[2])).map(x=>x[1]),TT=T.filter(([t])=>'pfs'.includes(t[2])).map(x=>x[1]);
  const M=DATA.M.map((m,i)=>[m,i]).filter(([m])=>okLv(m[0])).map(x=>x[1]);const A=synAll();
  const G=DATA.G.map((g,i)=>[g,i]).filter(([g])=>okLv(g.l)).map(x=>x[1]);
  const FD=DATA.F.map((f,i)=>[f,i]).filter(([f])=>okLv(f[1])&&!/\d/.test(f[2]+f[3])&&sentToks(f[2]).length<=(L2?14:10)).map(x=>x[1]);
  const D=DATA.D.map((d,i)=>[d,i]).filter(([d])=>okLv(d[2])).map(x=>x[1]);
  const pr=Math.random()<.5?'syn':'ant';
  const nt=shuffle(['teen','num','time','price','phone',...(L2?['year']:[])]);
  const two=(arr,f)=>sample(arr,2).map(f);
  const by={
    mean:[{k:'mean'},{k:'mean'}],
    fill:two(F,i=>({k:'fill',i})),
    fam:two(W,x=>({k:'fam',i:x.i,j:x.j})),
    syn:[...sample(A,1).map(x=>({k:'syn',x})),...(A.filter(x=>x[3]===pr).length>=4?[{k:'pair',x:pr}]:sample(A,1).map(x=>({k:'syn',x})))],
    cat:[{k:'cat'},{k:'cat'}],
    trans:[...sample(TQ,1),...sample(TT,1)].map(i=>({k:'trans',i})),
    multi:two(M,i=>({k:'multi',i})),
    dlg:two(G,i=>({k:'dlg',i})),
    lm:sample(MP.map((_,i)=>i),2).map(i=>({k:'lm',i,j:Math.random()<.5?0:1})),
    ln:[lnGen(nt[0],L2),lnGen(nt[1],L2)],
    ld:two(FD,i=>({k:'ld',i})),
    lf:two(D,i=>({k:'lf',i}))};
  return CHAIN.flatMap(([k])=>by[k]||[]);
}
/* the chain note: every step of the round, done / now / next */
function chainNote(def,note){
  def=def||CHAIN;
  const box=h('div',{class:'chain'});
  const draw=(R,finished)=>{
    const items=R?R.items:chainItems.last||[];const res=R?R.res:[];
    const groups=[];items.forEach((sp,i)=>{const k=chainKey(sp);const g=groups[groups.length-1];if(g&&g.k===k)g.ix.push(i);else groups.push({k,ix:[i]})});
    const list=groups.length?groups:def.map(([k])=>({k,ix:[0,1]}));
    let curSet=false;
    box.replaceChildren(h('div',{class:'chead'},h('span',{class:'lbl'},'Ред на задачите'),h('span',{class:'cnote'},note||'Върви автоматично. Всяка задача идва по 2 пъти, после е ред на следващата.')),
      h('ol',{class:'clist'},list.map((g,n)=>{
        const done=finished?g.ix.length:R?g.ix.filter(i=>res[i]!=null).length:0;
        let st=done>=g.ix.length?'done':'next';if(st==='next'&&!curSet&&R){st='cur';curSet=true}
        const name=(def.find(c=>c[0]===g.k)||[0,KINDS[g.k]||g.k])[1];
        return h('li',{class:'cstep '+st,'aria-current':st==='cur'?'step':null},h('span',{class:'cn'},st==='done'?'✓':String(n+1)),h('span',{class:'ct'},name),h('span',{class:'cc'},`${Math.min(done+(st==='cur'?1:0),g.ix.length)}/${g.ix.length}`))})));
  };
  return {box,draw};
}
function gMixChain(p){
  p.append(...head('Смесена тренировка','Всички речникови, граматични и слушателни упражнения на едно място: значения, попълване, словоформи, синоними и антоними, категории, трансформации, дълги изречения, диалози и задачи за слушане.',
    '<b>Как се играе:</b> задачите идват сами, в реда от бележката отдолу. Всеки вид задача идва 2 пъти, после е ред на следващия. Сивият надпис над задачата показва упражнението, а под него има кратка бележка какво да направите. Натиснете термините с ⓘ за просто обяснение. Включете <b>„пиша сам"</b>, ако искате да пишете отговорите вместо да избирате. Задачите за слушане пускат звука сами – натиснете големия бутон, за да чуете отново колкото пъти искате.'));
  const ch=chainNote(CHAIN);p.append(ch.box);
  p.append(h('div',{class:'opts'},toggle('mixTy','пиша сам (без избор)','mixTy',false,renderPanel),toggle('fillTr','покажи превода преди отговора','fillTr',false,renderPanel)),soundCheck());
  const rb=h('div');p.append(rb);
  const area=h('div');p.append(area);
  let lastItems=null;
  const refresh=()=>{const R=S.run.mix;if(R&&R.kind==='quiz'){lastItems=R.items;ch.draw(R,false)}else if(lastItems)ch.draw({items:lastItems,res:[]},true);else ch.draw(null,false)};
  const mo=new MutationObserver(()=>{if(!ch.box.isConnected){mo.disconnect();return}refresh()});mo.observe(area,{childList:true,subtree:true});
  const play=()=>{
    rb.replaceChildren();
    if(redoGate(area,'mix',play)){refresh();return}
    const items=chainItems();
    if(!items.length){area.replaceChildren(h('p',{class:'empty'},'Няма задачи за това ниво.'));return}
    lastItems=items;startQuiz(area,'mix',items,play);if(S.run.mix){S.run.mix.ch=1;save()}refresh();
  };
  if(S.run.mix&&!S.run.mix.ch&&!S.run.mix.retry){delete S.run.mix;save()}   // a round saved in the old shuffled order starts over in the new order
  if(S.run.mix&&S.run.mix.kind==='quiz'){rb.replaceChildren(resumeBar('mix',play));resumeQuiz(area,'mix',play)}
  else play();
  refresh();
}
{const ci=TABS.findIndex(t=>t[0]==='cat');if(ci>=0)TABS.splice(ci,1)}
TABINFO.mix='Всички упражнения в автоматичен ред, всяко по 2 пъти: значения, попълване, словоформи, синоними и антоними, категории, трансформации, дълги изречения, диалози и задачи за слушане.';
/* ---- tab 8: reset buttons ---- */
function armBtn(label,armedLabel,onGo){
  let armed=false,t=null;
  const b=h('button',{class:'btn alt rst',type:'button'},label);
  b.addEventListener('click',()=>{
    if(!armed){armed=true;b.textContent=armedLabel;b.classList.add('armed');clearTimeout(t);
      t=setTimeout(()=>{armed=false;b.textContent=label;b.classList.remove('armed')},6000);return}
    clearTimeout(t);onGo();
  });
  return b;
}
/* the Аз screen: the base screen, then every section added with progLayer(fn), in order */
const PROG_LAYERS=[];
function progLayer(f){PROG_LAYERS.push(f)}
function gProgPlus(p){gProgBase(p);for(const f of PROG_LAYERS)f(p)}
function gProgBase(p){
  gProg(p);
  const open=Object.keys(S.run||{});
  const names=open.map(k=>GNAME[k]||k);
  const msg=h('p',{class:'rmsg',role:'status'});msg.hidden=true;
  const cancel=armBtn('Прекрати незавършените рундове','Сигурни ли сте? Натиснете отново',()=>{
    S.run={};save();renderTabs();renderPanel();
    const m=$('#panel .rmsg');if(m){m.textContent='Незавършените рундове са прекратени. Следващият път всяка игра започва нов рунд.';m.hidden=false}});
  if(!open.length)cancel.disabled=true;
  const reset=armBtn('Изтрий целия напредък','Всичко ще се изтрие. Натиснете отново',()=>{
    const keep={lvl:S.lvl,cum:S.cum,goal:S.goal,gv:S.gv,opt:S.opt};
    S=Object.assign(DEF(),keep);S.tab='prog';save();renderAll();
    const m=$('#panel .rmsg');if(m){m.textContent='Напредъкът е изтрит. Започвате отначало.';m.hidden=false}});
  reset.classList.add('danger');
  p.append(h('section',{class:'sect rsect'},h('h3',null,'Нулиране'),
    h('div',{class:'rrow'},
      h('div',{class:'rtxt'},h('strong',null,'Незавършени рундове'),
        h('span',null,open.length?`Сега има ${open.length}: ${names.join(', ')}. Прекратяват се само тези рундове – точките, грешките и историята остават.`:'В момента няма незавършени рундове.')),cancel),
    h('div',{class:'rrow'},
      h('div',{class:'rtxt'},h('strong',null,'Целият напредък'),
        h('span',null,'Изтрива точките, дните подред, научените думи, грешките и преговора, историята на рундовете и незавършените рундове. Дневната цел остава.')),reset),
    msg));
}
/* ================= end of LISTENING ================= */

/* ================= GAMIFICATION: goal tiers, flame, topic rings & badges, level map ================= */
const GOALS=[[40,'Лесна'],[100,'Нормална'],[180,'Сериозна']];
function goalTier(g){
  g=+g||0;
  if(S.gv!==2){S.gv=2;return g<=10?40:g<=20?100:180}   // old 10 / 20 / 40 → new 40 / 100 / 180
  return g<=0?100:g<=70?40:g<=140?100:180;
}
let VOC_T=null,VOC_FC=false,VOC_L=null;
const TEM=['👪','🫀','🍎','🏠','👕','🐾','🎨','🔢','⏰','🌳','🏙️','🧳','💼','💰','🏃','✨','😊','🎮','📱','🔗','💡','☀️','➕','🏖️'];
function ring(f,size,sw,label){
  const r=(size-sw)/2,c=2*Math.PI*r,NS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`0 0 ${size} ${size}`);svg.setAttribute('width',size);svg.setAttribute('height',size);
  svg.setAttribute('class','ring'+(f>=1?' full':''));svg.setAttribute('aria-hidden','true');
  const mk=(cls,off)=>{const e=document.createElementNS(NS,'circle');e.setAttribute('cx',size/2);e.setAttribute('cy',size/2);e.setAttribute('r',r);e.setAttribute('fill','none');
    e.setAttribute('stroke-width',sw);e.setAttribute('class',cls);if(off!=null){e.setAttribute('stroke-dasharray',c.toFixed(2));e.setAttribute('stroke-dashoffset',off.toFixed(2));e.setAttribute('stroke-linecap','round');e.setAttribute('transform',`rotate(-90 ${size/2} ${size/2})`)}return e};
  svg.append(mk('rt'),mk('rv',c*(1-Math.max(0,Math.min(1,f)))));
  if(f>0&&f<.02)svg.lastChild.setAttribute('stroke-dashoffset',(c*.98).toFixed(2));
  if(f<=0)svg.lastChild.setAttribute('stroke-opacity','0');
  return svg;
}
function flameChip(){
  const ds=dayStreak(),played=act(tnum()),free=weekFree(wk(tnum())),bank=+S.fzb||0,tot=(free?1:0)+bank;
  return h('span',{class:'stat flame'+(ds?'':' off'),title:(played?'Днес вече сте играли. ':'Играйте днес, за да продължи серията. ')+(free?'Седмичното замразяване е налично. ':'Седмичното замразяване е използвано. ')+(bank?`В запас: ${bank}.`:'')},
    h('span',{class:'fl'},'🔥'),h('strong',null,ds),ds===1?' ден':' дни',tot?h('span',{class:'frz','aria-label':`замразявания: ${tot}`},'❄️'+(tot>1?tot:'')):null);
}
function freezeBox(){
  const tn=tnum(),w=wk(tn),used=Object.keys(S.frz||{}).filter(d=>S.frz[d]===1&&wk(dnum(d))===w);
  const txt=used.length?`Тази седмица замразяването е използвано (${used.map(d=>{const [,m,dd]=d.split('-');return dd+'.'+m}).join(', ')}). Ново идва в понеделник.`:'Тази седмица имате 1 замразяване на разположение.';
  const bank=+S.fzb||0,mon=w*7-3;let k=0;for(let d=mon;d<tn;d++)if(act(d))k++;const allSoFar=k===tn-mon;
  const wk7=allSoFar?`Тази седмица: ${k+(act(tn)?1:0)} от 7 дни.`:'Тази седмица вече има пропуснат ден – следващата пълна седмица носи бонус.';
  return h('div',{class:'frzbox'},h('span',{class:'fi'},'❄️'),h('div',null,h('b',null,'Замразяване на серията. '),
    'Ако пропуснете ден, той се замразява автоматично и огънчето не угасва. Всяка седмица имате 1 замразяване. ',
    h('b',null,'Бонус: '),'за всяка пълна седмица (понеделник–неделя, 7 от 7 дни) получавате още 1 замразяване в запас. Запасът се трупа и се използва, когато седмичното е изразходвано. ',
    h('span',{class:'muted',style:'display:inline'},`${txt} В запас: ${bank}. ${wk7}`)));
}
/* learned words per topic (and per level) */
const learnedW=v=>(S.w[v.en]||0)>=2;
function topicStats(lv){
  return DATA.T.map((t,i)=>{const ws=VC.filter(v=>v.t===i&&(lv==null||v.l===lv));const n=ws.length,k=ws.filter(learnedW).length;return {i,name:t[1],n,k,f:n?k/n:0}});
}
function levelPct(lv){const ws=VC.filter(v=>v.l===lv);return ws.length?ws.filter(learnedW).length/ws.length:0}
let toastT=null;
function toast(msg){let t=$('#toast');if(!t){t=h('div',{id:'toast',class:'toast',role:'status','aria-live':'polite'});document.body.append(t)}
  t.textContent=msg;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),3200)}
function checkBadges(word){
  if(!S.badges||typeof S.badges!=='object')S.badges={};
  const ts=new Set((byEn[word]||[]).map(v=>v.t));
  ts.forEach(i=>{if(S.badges[i])return;const ws=VC.filter(v=>v.t===i);
    if(ws.length&&ws.every(learnedW)){S.badges[i]=today();setTimeout(()=>{toast(`🏅 Нова значка: ${DATA.T[i][1]}`);sfx('fanfare')},300);try{renderTabs()}catch(e){}}});
}
function openTopic(i,lv){VOC_T=i;VOC_FC=true;VOC_L=null;S.tab='vocab';save();renderLevels();renderTabs();renderPanel();
  try{$('#panel').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}
const XS=[0,28,56,84,56,28];
function gMap(p,o){
  o=o||{};const pick=o.pick||openTopic,redraw=o.redraw||renderPanel;
  if(!o.step)p.append(...head('Карта на темите','Пътят минава през спирки – по една за всяка тема. Кръгът около спирката показва каква част от думите ѝ сте научили.',
    '<b>Как работи:</b> научена е дума със зелена точка в „Речник" – отговорили сте вярно на нея поне 2 пъти повече, отколкото грешно. Докоснете спирка, за да упражните думите ѝ с карти. Когато научите всички думи от една тема, получавате <b>значка</b>.'));
  let v=opt('mapV','r');if(v!=='b')v='r';
  p.append(chipGroup('Покажи',[['r','Път'],['b','Значки']],v,k=>{setOpt('mapV',k);redraw()}));
  if(v==='b'){drawBadges(p,pick);return}
  const lv='all',st=topicStats(null).filter(x=>x.n);
  const tot=st.reduce((a,x)=>a+x.n,0),got=st.reduce((a,x)=>a+x.k,0),dn=st.filter(x=>x.k===x.n).length;const pct=tot?got/tot:0;
  p.append(h('div',{class:'lvhead'},ring(pct,52,6),h('div',{class:'lt'},h('strong',null,`Всички теми · ${Math.round(pct*100)}%`),
    h('span',{class:'muted'},`${got} от ${tot} думи · ${dn} от ${st.length} спирки завършени`),h('div',{class:'prog'},h('i',{style:`width:${(pct*100).toFixed(1)}%`})))));
  const soft=false;
  const nx=st.findIndex(x=>x.k<x.n);
  p.append(h('ol',{class:'route'+(soft?' soft':''),'aria-label':'Път през темите'},st.map((x,j)=>{
    const done=x.k===x.n,next=j===nx;
    return h('li',{class:'stop'+(done?' done':'')+(next?' next':''),style:`--x:${XS[j%XS.length]}px`},
      h('span',{class:'snode'},ring(x.f,64,6),h('span',{class:'se'},TEM[x.i]||'•'),done?h('span',{class:'sk'},'🏅'):null),
      h('button',{class:'sbtn',type:'button',onclick:()=>pick(x.i,lv)},
        next?h('span',{class:'snx'},'Следваща спирка'):done?h('span',{class:'snx'},'Завършена'):null,
        h('span',{class:'sn'},`${j+1}. ${x.name}`),h('span',{class:'sc'},`${x.k} / ${x.n} думи · ${Math.round(x.f*100)}%`)));
  })),h('div',{class:'finish'},h('span',null,'🏁'),h('span',null,'Край на пътя – всички думи в програмата.')));
}
function drawBadges(p,pick){
  pick=pick||openTopic;
  const st=topicStats(null),n=Object.keys(S.badges||{}).length;
  p.append(h('p',{class:'bsum'},`Значки: ${n} от ${st.length}. Всяка тема дава значка, когато научите всичките ѝ думи.`));
  p.append(h('div',{class:'bgrid'},st.map(x=>{const g=S.badges&&S.badges[x.i];
    return h('button',{class:'badge'+(g?' got':''),type:'button',onclick:()=>pick(x.i,'all')},
      h('span',{class:'bring'},ring(x.f,72,7),h('span',{class:'se'},TEM[x.i]||'•'),g?h('span',{class:'medal'},'🏅'):null),
      h('span',{class:'bn'},x.name),h('span',{class:'bc'},g?'Значка спечелена':`${x.k} / ${x.n} · ${Math.round(x.f*100)}%`))})));
}
/* mandatory fixing of mistakes in tabs 1 and 2 */
const MUSTFIX=['pics','mix'];
function redoGate(host,tab,again){
  const W=S.redo&&S.redo[tab];if(!W||!W.length)return false;
  host.replaceChildren(h('div',{class:'done-card'},
    h('div',{class:'big'},'✏️'),
    h('div',null,h('b',null,'Първо поправете грешките от последния рунд.')),
    h('div',{class:'sub'},`${W.length===1?'Остава 1 задача':'Остават '+W.length+' задачи'}. Новият рунд се отключва, когато всички станат верни.`),
    h('button',{class:'btn rose',onclick:()=>startQuiz(host,tab,W,again,true)},`Поправи грешките (${W.length})`)));
  return true;
}
function redoDone(host,tab,pct,c,N,wasRetry,again){
  const W=S.redo[tab]||[];
  host.replaceChildren(h('div',{class:'done-card'},
    h('div',{class:'big'},pct+'%'),
    h('div',null,wasRetry?`Поправка: ${c} от ${N} верни. ${W.length===1?'Остава 1 задача':'Остават '+W.length+' задачи'} за поправяне.`:`Верни: ${c} от ${N}. Сбърканите задачи отиват в „Преговор и грешки".`),
    h('div',{class:'sub'},'Преди нов рунд поправете грешките. Новият рунд се отключва, когато всички станат верни.'),
    h('button',{class:'btn rose',onclick:()=>startQuiz(host,tab,W,again,true)},`Поправи грешките (${W.length})`),
    h('button',{class:'btn alt',disabled:true,title:'Първо поправете грешките'},'🔒 Нов рунд')));
  try{host.querySelector('.done-card .btn').focus()}catch(e){}
}
/* ================= end of GAMIFICATION ================= */

/* ================= SOUND EFFECTS, CONFETTI, SWIPE FLASHCARDS ================= */
/* sound effects: made on the device with Web Audio, separate from the English voice */
let AC=null;const SFXT={};
function sfx(kind){
  if(!opt('sfx',true))return;
  const now0=Date.now();if(SFXT[kind]&&now0-SFXT[kind]<150)return;SFXT[kind]=now0;
  try{
    if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=new C()}
    if(AC.state==='suspended')AC.resume();
    const t=AC.currentTime+.01;
    const tone=(f,st,dur,type,vol,f2)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type||'sine';
      o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+dur);
      g.gain.setValueAtTime(0.0001,t+st);g.gain.exponentialRampToValueAtTime(vol||.2,t+st+.012);g.gain.exponentialRampToValueAtTime(0.0001,t+st+dur);
      o.connect(g).connect(AC.destination);o.start(t+st);o.stop(t+st+dur+.05)};
    if(kind==='ding'){tone(1318.5,0,.5,'sine',.16);tone(2637,0,.25,'sine',.04)}
    else if(kind==='bonk'){tone(180,0,.22,'triangle',.28,90);tone(120,.02,.18,'sine',.18,70)}
    else if(kind==='soft'){tone(392,0,.26,'sine',.13);tone(523.25,.09,.3,'sine',.09)}
    else if(kind==='fanfare'){[[523.25,0],[659.25,.12],[783.99,.24]].forEach(([f,st])=>tone(f,st,.22,'triangle',.18));
      tone(1046.5,.38,.7,'triangle',.22);tone(783.99,.38,.7,'sine',.1);tone(659.25,.38,.7,'sine',.08)}
  }catch(e){}
}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
/* daily goal reached: confetti from the header ring, fanfare, vibration */
function goalParty(){
  sfx('fanfare');buzz([70,50,70,50,160]);
  setTimeout(()=>toast('🎯 Дневната цел е изпълнена!'),200);
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const r=$('#stats .goalc');let x=innerWidth/2,y=80;
  if(r){const b=r.getBoundingClientRect();if(b.bottom>0&&b.top<innerHeight){x=b.left+18;y=b.top+b.height/2}else{x=innerWidth/2;y=60}}
  {const z=pageZoom();x/=z;y/=z}
  const cols=['var(--rose)','var(--ok)','var(--gold)','var(--tab-blue,#1D5FB0)','var(--tab-red,#B42318)'];
  for(let i=0;i<70;i++){
    const c=h('i',{class:'confetti'});c.style.background=cols[i%cols.length];document.body.append(c);
    const a=Math.random()*Math.PI*2,v=120+Math.random()*260,dx=Math.cos(a)*v,dy=Math.sin(a)*v-140,rot=Math.random()*720-360,fall=260+Math.random()*320;
    const an=c.animate([{transform:`translate(${x}px,${y}px) rotate(0deg)`,opacity:1},
      {transform:`translate(${x+dx}px,${y+dy}px) rotate(${rot/2}deg)`,opacity:1,offset:.45},
      {transform:`translate(${x+dx*1.3}px,${y+dy+fall}px) rotate(${rot}deg)`,opacity:0}],{duration:1500+Math.random()*700,easing:'cubic-bezier(.2,.7,.3,1)'});
    an.onfinish=()=>c.remove();
  }
}
/* Речник: list or swipe cards */
function gVocab(p){
  const mode=VOC_FC?'cards':opt('vMode','list');VOC_FC=false;
  const sw=chipGroup('Режим',[['list','📖 Речник'],['cards','🃏 Карти']],mode,k=>{setOpt('vMode',k);renderPanel()});sw.classList.add('vmode');
  if(mode==='cards'){gCards(p,sw);return}
  gVocabList(p);const ph=p.querySelector('.phead');if(ph)ph.after(sw);else p.prepend(sw);
  try{sw.after(unkPanel())}catch(e){}
}
function gCards(p,sw){
  p.append(...head('Речник · карти','Бърз режим: една дума на карта. Плъзнете надясно, ако я знаете, наляво – ако не я знаете.',
    '<b>Как се играе:</b> плъзнете картата <b>надясно – „знам"</b>, <b>наляво – „не знам"</b>, <b>нагоре – чуйте думата</b>. Докоснете картата, за да видите превода. Думите с „не знам" отиват направо в „Преговор и грешки" за преговор утре. Можете да ползвате и бутоните отдолу.'));
  p.append(sw);
  const nU=Object.keys(twUnk()).length;
  const VU=window.__vocUnit;window.__vocUnit=null;
  const th=h('select',{id:'vth','aria-label':'Тема'},VU?h('option',{value:'unit'},'🗺️ Речник на частта: '+VU.n+' ('+VU.w.length+')'):null,nU?h('option',{value:'unk'},'🟨 Моите непознати думи ('+nU+')'):null,h('option',{value:'first'},'⭐ Първите 100'),h('option',{value:'all'},'Всички теми'),DATA.T.map((t,i)=>h('option',{value:i},t[1])));
  if(VOC_T!=null){th.value=String(VOC_T);VOC_T=null}else{th.value=String(opt('fcT',f100Done()?'all':'first'));if(th.selectedIndex<0)th.value='all'}
  if(VOC_F100){th.value='first';VOC_F100=false}
  if(VU)th.value='unit';
  th.addEventListener('change',()=>{if(th.value!=='unit')setOpt('fcT',th.value);deal()});
  p.append(h('div',{class:'opts'},h('span',{class:'lbl'},'Тема'),th));
  const fRow=h('div');p.append(fRow);
  const area=h('div',{class:'fcwrap'});p.append(area);
  const onlyL=VOC_L;VOC_L=null;   // opened from a level-map stop: only that level's words
  const N=20;let deck=[],i=0,known=0,unk=[];
  function deal(){
    fRow.replaceChildren(th.value==='first'?f100Row(false):'');
    if(th.value==='unk'&&!Object.keys(twUnk()).length){th.value='all';setOpt('fcT','all')}
    if(th.value==='unk'){deck=shuffle(unkCards()).slice(0,30);i=0;known=0;unk=[];draw();return}
    const pool=th.value==='unit'&&VU?VU.w.map(w=>byEn[w]&&byEn[w][0]).filter(Boolean):th.value==='first'?first100():VC.filter(v=>(onlyL?v.l===onlyL:okLv(v.l))&&(th.value==='all'||v.t==+th.value));
    const seen=new Set();const uniq=shuffle(pool).filter(v=>!seen.has(v.en)&&seen.add(v.en));
    const sc=v=>S.w[v.en]||0;
    deck=[...uniq.filter(v=>sc(v)<2),...uniq.filter(v=>sc(v)>=2)].slice(0,N);
    deck=[...shuffle(deck.filter(v=>sc(v)<2)),...shuffle(deck.filter(v=>sc(v)>=2))];
    i=0;known=0;unk=[];draw();
  }
  function card(v,under){
    const c=h('div',{class:'fcard'+(under?' under':''),role:under?null:'group','aria-label':under?null:'Карта с дума'},
      h('span',{class:'fbtag k'},'ЗНАМ'),h('span',{class:'fbtag n'},'НЕ ЗНАМ'),h('span',{class:'fbtag u'},'🔊'),
      h('div',{class:'fe'},picOf(v,true)),h('div',{class:'fw',lang:'en'},v.en),h('div',{class:'fb2'},''),
      h('div',{class:'fhint'},'докоснете за превод'));
    return c;
  }
  function draw(){
    if(!deck.length){area.replaceChildren(h('p',{class:'empty'},'Няма думи за тази тема.'));return}
    if(i>=deck.length){finish();return}
    const v=deck[i];
    const stage=h('div',{class:'fcstage'});
    if(deck[i+1])stage.append(card(deck[i+1],true));
    const c=card(v,false);stage.append(c);
    const bar=h('div',{class:'fcbar'},h('span',null,`Карта ${i+1} / ${deck.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/deck.length}%`})),h('span',null,`✓ ${known} · ✗ ${unk.length}`));
    const bNo=h('button',{class:'btn no',type:'button'},'← Не знам'),bSay=h('button',{class:'btn alt',type:'button','aria-label':'Чуй думата'},'🔊'),bYes=h('button',{class:'btn yes',type:'button'},'Знам →');
    area.replaceChildren(bar,stage,h('div',{class:'fcbtns'},bNo,bSay,bYes));
    const tags={k:c.querySelector('.fbtag.k'),n:c.querySelector('.fbtag.n'),u:c.querySelector('.fbtag.u')};
    const hear=()=>{say(v.en);};
    const reveal=()=>{c.querySelector('.fb2').textContent=v.bg;c.querySelector('.fhint').textContent=''};
    let busy=false;
    const go=yes=>{if(busy)return;busy=true;
      c.style.transform=`translateX(${yes?'140%':'-140%'}) rotate(${yes?18:-18}deg)`;c.style.opacity='0';
      if(yes)known++;else unk.push(v.en);
      const y0=scrollY,keepY=()=>{if(Math.abs(scrollY-y0)>1)scrollTo({top:y0,behavior:'instant'})};
      if(v.unk){const U=twUnk(),u=U[v.en];if(u){u.ok=yes?(u.ok||0)+1:0;if(u.ok>=2)delete U[v.en]}}
      setTimeout(()=>{rec(v.unk&&!byEn[v.en]?null:v.en,!!yes);keepY()},0);buzz(yes?15:[20,40,20]);
      setTimeout(()=>{i++;draw();keepY();requestAnimationFrame(keepY)},230)};
    bNo.onclick=()=>go(false);bYes.onclick=()=>go(true);bSay.onclick=hear;
    // swipe
    let sx=0,sy=0,dx=0,dy=0,down=false,moved=false;
    c.addEventListener('pointerdown',e=>{if(busy)return;down=true;moved=false;sx=e.clientX;sy=e.clientY;dx=dy=0;c.classList.add('drag');try{c.setPointerCapture(e.pointerId)}catch(_){}});
    c.addEventListener('pointermove',e=>{if(!down)return;const z=pageZoom();dx=(e.clientX-sx)/z;dy=(e.clientY-sy)/z;if(Math.abs(dx)+Math.abs(dy)>8)moved=true;
      c.style.transform=`translate(${dx}px,${Math.min(dy,40)}px) rotate(${dx/18}deg)`;
      tags.k.style.opacity=Math.max(0,Math.min(1,dx/90));tags.n.style.opacity=Math.max(0,Math.min(1,-dx/90));
      tags.u.style.opacity=Math.abs(dx)<50?Math.max(0,Math.min(1,-dy/80)):0});
    const end=()=>{if(!down)return;down=false;c.classList.remove('drag');
      Object.values(tags).forEach(t=>t.style.opacity=0);
      if(dx>90)return go(true);
      if(dx<-90)return go(false);
      c.style.transform='';
      if(dy<-70&&Math.abs(dx)<60){hear();reveal();return}
      if(!moved)reveal()};
    c.addEventListener('pointerup',end);c.addEventListener('pointercancel',()=>{down=false;c.classList.remove('drag');c.style.transform='';Object.values(tags).forEach(t=>t.style.opacity=0)});
    c.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(true);else if(e.key==='ArrowLeft')go(false);else if(e.key==='ArrowUp'){e.preventDefault();hear()}});
    c.tabIndex=0;
  }
  function finish(){
    const pct=Math.round(100*known/deck.length);
    if(pct===100)sfx('fanfare');
    area.replaceChildren(h('div',{class:'done-card'},
      h('div',{class:'big'},pct+'%'),
      h('div',null,`Знаете ${known} от ${deck.length} думи.`),
      h('div',{class:'fcsum'},h('span',null,'✓ знам ',h('b',null,known)),h('span',null,'✗ не знам ',h('b',null,unk.length))),
      th.value==='unk'?h('div',{class:'sub'},`Непознати думи: остават ${Object.keys(twUnk()).length}. Дума, която познаете два пъти подред, излиза от списъка.`):
      unk.length?h('div',{class:'sub'},`Думите с „не знам" са в „Преговор и грешки" – ще ви чакат за преговор утре: ${unk.slice(0,8).join(', ')}${unk.length>8?'…':''}.`):null,
      h('button',{class:'btn rose',type:'button',onclick:deal},'Нови карти'),
      unk.length?h('button',{class:'btn alt',type:'button',onclick:()=>{S.tab='miss';save();renderTabs();renderPanel()}},'Към „Преговор и грешки"'):null));
  }
  deal();
}
/* ---- tab 1, step 3: the level map, then flashcards for the chosen stop ---- */
KINDS.map='Карта на темите';
function rMapStep(sp,q,score,next){
  q.append(h('div',{class:'task'},'Изберете спирка от картата и минете през картите с думите ѝ.'));
  const box=h('div',{class:'mapstep'});q.append(box);
  const drawMap=()=>{box.replaceChildren();gMap(box,{step:true,pick:startDeck,redraw:drawMap})};
  function startDeck(i,lv){
    const nm=DATA.T[i]?DATA.T[i][1]:'';
    box.replaceChildren(h('div',{class:'opts'},h('button',{class:'btn alt',type:'button',onclick:drawMap},'← Към картата'),h('strong',null,`${TEM[i]||''} ${nm}`),h('span',{class:'tag'},VC.filter(v=>v.t===i).length+' думи')));
    const deckBox=h('div');box.append(deckBox);
    flashDeck(deckBox,VC.filter(v=>v.t===i),(known,n)=>{
      score(true);
      deckBox.replaceChildren(h('div',{class:'done-card'},h('div',{class:'big'},(n?Math.round(100*known/n):100)+'%'),
        h('div',null,`${nm}: знаете ${known} от ${n} думи.`),
        known<n?h('div',{class:'sub'},'Думите с „не знам" са в „Преговор и грешки" за преговор утре.'):null,
        h('button',{class:'btn rose',type:'button',onclick:next},'Напред →')));
      try{deckBox.querySelector('.btn.rose').focus()}catch(e){}
    });
  }
  drawMap();
}
LREND.map=rMapStep;
/* a deck of swipe cards (same gestures as the Речник cards) */
function flashDeck(area,pool,onEnd){
  const seen=new Set();const uniq=shuffle(pool).filter(v=>!seen.has(v.en)&&seen.add(v.en));const sc=v=>S.w[v.en]||0;
  let deck=[...uniq.filter(v=>sc(v)<2),...uniq.filter(v=>sc(v)>=2)].slice(0,20);
  deck=[...shuffle(deck.filter(v=>sc(v)<2)),...shuffle(deck.filter(v=>sc(v)>=2))];
  let i=0,known=0,unk=0;
  const card=(v,under)=>h('div',{class:'fcard'+(under?' under':'')},
    h('span',{class:'fbtag k'},'ЗНАМ'),h('span',{class:'fbtag n'},'НЕ ЗНАМ'),h('span',{class:'fbtag u'},'🔊'),
    h('div',{class:'fe'},picOf(v,true)),h('div',{class:'fw',lang:'en'},v.en),h('div',{class:'fb2'},''),h('div',{class:'fhint'},'докоснете за превод'));
  function draw(){
    if(!deck.length){area.replaceChildren(h('p',{class:'empty'},'Няма думи за тази спирка.'));onEnd(0,0);return}
    if(i>=deck.length){onEnd(known,deck.length);return}
    const v=deck[i];const wrap=h('div',{class:'fcwrap'});const stage=h('div',{class:'fcstage'});
    if(deck[i+1])stage.append(card(deck[i+1],true));
    const c=card(v,false);stage.append(c);c.tabIndex=0;
    const bNo=h('button',{class:'btn no',type:'button'},'← Не знам'),bSay=h('button',{class:'btn alt',type:'button','aria-label':'Чуй думата'},'🔊'),bYes=h('button',{class:'btn yes',type:'button'},'Знам →');
    wrap.append(h('div',{class:'fcbar'},h('span',null,`Карта ${i+1} / ${deck.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/deck.length}%`})),h('span',null,`✓ ${known} · ✗ ${unk}`)),stage,h('div',{class:'fcbtns'},bNo,bSay,bYes));
    area.replaceChildren(wrap);
    const tags={k:c.querySelector('.fbtag.k'),n:c.querySelector('.fbtag.n'),u:c.querySelector('.fbtag.u')};
    const hear=()=>say(v.en);const reveal=()=>{c.querySelector('.fb2').textContent=v.bg;c.querySelector('.fhint').textContent=''};
    let busy=false;
    const go=yes=>{if(busy)return;busy=true;c.style.transform=`translateX(${yes?'140%':'-140%'}) rotate(${yes?18:-18}deg)`;c.style.opacity='0';
      if(yes)known++;else unk++;const y0=scrollY,keepY=()=>{if(Math.abs(scrollY-y0)>1)scrollTo({top:y0,behavior:'instant'})};setTimeout(()=>{rec(v.en,!!yes);keepY()},0);buzz(yes?15:[20,40,20]);setTimeout(()=>{i++;draw();keepY();requestAnimationFrame(keepY)},230)};
    bNo.onclick=()=>go(false);bYes.onclick=()=>go(true);bSay.onclick=hear;
    let sx=0,sy=0,dx=0,dy=0,down=false,moved=false;
    c.addEventListener('pointerdown',e=>{if(busy)return;down=true;moved=false;sx=e.clientX;sy=e.clientY;dx=dy=0;c.classList.add('drag');try{c.setPointerCapture(e.pointerId)}catch(_){}});
    c.addEventListener('pointermove',e=>{if(!down)return;const z=pageZoom();dx=(e.clientX-sx)/z;dy=(e.clientY-sy)/z;if(Math.abs(dx)+Math.abs(dy)>8)moved=true;
      c.style.transform=`translate(${dx}px,${Math.min(dy,40)}px) rotate(${dx/18}deg)`;
      tags.k.style.opacity=Math.max(0,Math.min(1,dx/90));tags.n.style.opacity=Math.max(0,Math.min(1,-dx/90));tags.u.style.opacity=Math.abs(dx)<50?Math.max(0,Math.min(1,-dy/80)):0});
    c.addEventListener('pointerup',()=>{if(!down)return;down=false;c.classList.remove('drag');Object.values(tags).forEach(t=>t.style.opacity=0);
      if(dx>90)return go(true);if(dx<-90)return go(false);c.style.transform='';
      if(dy<-70&&Math.abs(dx)<60){hear();reveal();return}if(!moved)reveal()});
    c.addEventListener('pointercancel',()=>{down=false;c.classList.remove('drag');c.style.transform='';Object.values(tags).forEach(t=>t.style.opacity=0)});
    c.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(true);else if(e.key==='ArrowLeft')go(false);else if(e.key==='ArrowUp'){e.preventDefault();hear()}});
  }
  draw();
}
/* ================= end of SOUND / CARDS ================= */

/* ---------- boot ---------- */
if(['fill','fam','syn','trans','multi','mean','dlg','listen','cat'].includes(S.tab))S.tab='mix';
if(S.run&&S.run.listen)delete S.run.listen;
/* ===== Капани за българи: false friends and the mistakes Bulgarians make most often =====
   Tasks (review keys): §Bs<id> false friend in a sentence · §Bm<id> what does the false friend mean · §Be<id> find the mistake */
const BTF=new Map(((DATA.BT&&DATA.BT.f)||[]).map(x=>[x.id,x])),BTE=new Map(((DATA.BT&&DATA.BT.e)||[]).map(x=>[x.id,x]));
function btSpec(t,id){if(t==='e')return BTE.has(id)?{k:'bt',t,id}:null;const f=BTF.get(id);return f&&!(t==='m'&&f.nom)?{k:'bt',t,id}:null}
const btKey=sp=>'§B'+sp.t+sp.id;
const btToks=s=>s.split(' ').map(w=>({w:w.replace(/\*/g,''),bad:/^\*.*\*[.,!?]?$/.test(w)}));
function btDescribe(sp){
  if(sp.t==='e'){const e=BTE.get(sp.id);return {a:e.fix?e.s.replace(/\*/g,'')+' → '+e.fix:e.s,b:'Намери грешката · '+e.tr}}
  const f=BTF.get(sp.id);return sp.t==='m'?{a:`${f.w} = ${f.wb}`,b:`Лъжлив приятел (не е „${f.b}")`}:{a:f.s.replace('___',f.r),b:f.tr};
}
KINDS.bt='Капани за българи';
LREND.bt=function(sp,q,score,next){
  const done=(ok,parts)=>{score(ok);rec(null,ok,btKey(sp));
    if(sp.t!=='e'){try{const f=BTF.get(sp.id);window.__markWord(f.w,ok);window.__markWord(f.r,ok)}catch(e){}}
    q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Не съвсем.'),...parts.filter(Boolean)),h('button',{class:'btn rose',onclick:next},'Напред →'));
    q.lastChild.focus()};
  if(sp.t==='e'){
    const e=BTE.get(sp.id);const toks=btToks(e.s);let locked=false;
    q.append(h('p',{class:'tr-ask'},'Докоснете грешната дума. Ако изречението е вярно – „Няма грешка".'));
    const pool=h('div',{class:'pool tr-pool'});const none=h('button',{type:'button',class:'btn alt tr-none'},'✓ Няма грешка');
    const finish=(ok,el)=>{if(locked)return;locked=true;
      pool.querySelectorAll('.tile').forEach((t,i)=>{t.disabled=true;if(toks[i].bad)t.classList.add(el===t?'ok':'miss')});
      if(el&&el!==none&&!ok)el.classList.add('bad');none.disabled=true;if(el===none)none.classList.add(ok?'ok':'bad');
      done(ok,[e.fix?h('span',null,'Правилно: ',h('b',null,e.fix),' ',spkBtn(e.fix)):h('span',null,h('b',null,e.s),' ',spkBtn(e.s)),h('span',{class:'tr'},e.tr),h('span',{class:'tip'},e.n)])};
    toks.forEach(t=>{const b=h('button',{type:'button',class:'tile'},t.w);b.addEventListener('click',()=>finish(t.bad,b));pool.append(b)});
    none.addEventListener('click',()=>finish(!e.fix,none));
    q.append(pool,h('div',{class:'opts'},none));
    return;
  }
  const f=BTF.get(sp.id);
  if(sp.t==='m'){
    q.append(h('div',{class:'sent'},'Какво означава ',h('b',null,f.w),'?'));
    answerUI(q,{options:f.ob,answer:f.ob[0],typed:false,gapEl:h('span'),onAnswer:ok=>done(ok,[h('span',null,h('b',null,`${f.w} = ${f.wb}`)),h('span',{class:'tip'},f.n)])});
    return;
  }
  const sn=sentNode(f.s);q.append(sn.node);
  answerUI(q,{options:f.o,answer:f.o[0],typed:false,gapEl:sn.gap,onAnswer:ok=>done(ok,[h('span',null,'Правилно: ',h('b',null,f.s.replace('___',f.r)),' ',spkBtn(f.s.replace('___',f.r))),h('span',{class:'tr'},f.tr),h('span',{class:'tip'},f.n)])});
};
/* a round: items you got wrong first, then ones you have not met, then the rest */
function btRound(kind,n){
  const all=[];
  if(kind!=='e'){BTF.forEach(f=>{all.push({k:'bt',t:'s',id:f.id});if(!f.nom)all.push({k:'bt',t:'m',id:f.id})})}
  if(kind!=='f'){BTE.forEach(e=>all.push({k:'bt',t:'e',id:e.id}))}
  const rank=sp=>{const k=btKey(sp);return S.miss[k]?0:S.sr[k]?2:1};
  const pick=[];
  [0,1,2].forEach(r=>shuffle(all.filter(sp=>rank(sp)===r)).forEach(sp=>{if(pick.length<n&&!(sp.t!=='e'&&pick.some(x=>x.t!=='e'&&x.id===sp.id)))pick.push(sp)}));
  return shuffle(pick);
}
window.gTrap=function(p){
  p.append(...head('Капани за българи','Думи, които звучат познато, но значат друго, и грешките, които българите правят най-често.',
    '<b>Как работи:</b> „Лъжливи приятели" са английски думи, които приличат на български, но значат нещо друго (magazine е списание, а не магазин). В „Намери грешката" докосвате думата, която е сгрешена – или „Няма грешка". Грешките отиват в „Преговор и грешки".'));
  const rb=h('div'),area=h('div');p.append(rb,area);
  const R=S.run.trap;
  if(R&&R.kind==='quiz'){rb.replaceChildren(resumeBar('trap',renderPanel));resumeQuiz(area,'trap',renderPanel);return}
  if(R)delete S.run.trap;
  const go=(kind,n)=>startQuiz(area,'trap',btRound(kind,n),renderPanel);
  area.append(h('section',{class:'sect'},h('h3',null,'Упражнения'),
    h('div',{class:'opts'},h('button',{class:'btn rose',type:'button',onclick:()=>go('all',12)},'▶ Смесен рунд · 12'),
      h('button',{class:'btn alt',type:'button',onclick:()=>go('f',10)},'🪤 Лъжливи приятели · 10'),
      h('button',{class:'btn alt',type:'button',onclick:()=>go('e',10)},'🔍 Намери грешката · 10'))));
  const list=h('div',{class:'tr-list'},[...BTF.values()].map(f=>h('div',{class:'tr-card'},
    h('div',{class:'tr-w'},h('b',null,f.w),' ',spkBtn(f.w),h('span',{class:'tr-ne'},'≠ '+f.b)),
    h('div',{class:'tr-m'},h('span',null,h('b',null,f.w),' = '+f.wb)),
    h('div',{class:'tr-m'},h('span',null,f.b+' = '),h('b',null,f.r)))));
  area.append(h('section',{class:'sect'},h('h3',null,'Лъжливи приятели'),h('p',{class:'muted'},'Изглеждат като български думи, но значат друго.'),list));
};

;
/* ===== grammar lessons in Царски пищови: rule, how Bulgarian differs, examples, a common mistake, and a drill ===== */
function lessonItems(l){
  const d=l.d||{},out=[];
  DATA.M.forEach((x,i)=>{if((d.M||[]).includes(x[1]))out.push({k:'multi',i})});(d.Mi||[]).forEach(i=>DATA.M[i]&&out.push({k:'multi',i}));
  DATA.TR.forEach((x,i)=>{if((d.TR||[]).includes(x[1]))out.push({k:'trans',i})});(d.TRi||[]).forEach(i=>DATA.TR[i]&&out.push({k:'trans',i}));
  (d.F||[]).forEach(i=>DATA.F[i]&&out.push({k:'fill',i}));
  (d.BT||[]).forEach(id=>{const sp=btSpec('e',id);if(sp)out.push(sp)});
  return out;
}
/* a drill: tasks you got wrong first, then a mix; up to 12 */
function lessonDrill(id){
  const l=(DATA.LES||[]).find(x=>x.id===id);if(!l)return;
  const all=lessonItems(l);const key=sp=>sp.k==='multi'?'§M'+sp.i:sp.k==='trans'?'§T'+sp.i:sp.k==='fill'?'§F'+sp.i:'§B'+sp.t+sp.id;
  const wrong=shuffle(all.filter(sp=>S.miss[key(sp)])),rest=shuffle(all.filter(sp=>!S.miss[key(sp)]));
  const items=[...wrong,...rest].slice(0,12);
  try{window.__closeGram&&window.__closeGram()}catch(e){}
  S.gramLes=id;S.tab='gram';S.run.gram={kind:'quiz',items,res:[],retry:0,t0:Date.now()};save();renderTabs();renderPanel();
  try{window.scrollTo({top:0})}catch(e){}
}
/* the parts of a lesson's explanation */
function lessonHtml(l){
  const eg=(en,bg)=>`<p class="gex"><i lang="en">${rich(en)}</i> <small class="bgt">${rich(bg)}</small></p>`;
  const row=(r,t)=>'<tr>'+r.map(c=>`<${t}>${rich(c,1)}</${t}>`).join('')+'</tr>';
  return {core:`<p class="less">${rich(l.s)}</p>`+
    (l.tb?`<table class="gtab">${row(l.tb[0],'th')}${l.tb.slice(1).map(r=>row(r,'td')).join('')}</table>`:'')+
    (l.p||[]).map(([k,f,en,bg])=>`<div class="lesp"><div class="lespf"><span class="lesk">${rich(k)}</span> ${rich(f)}</div>${eg(en,bg)}</div>`).join(''),
    rules:`<ul class="lesr">${l.r.map(x=>`<li>${rich(x)}</li>`).join('')}</ul>`,
    ex:`<div class="lesx">${l.ex.map(x=>eg(...x)).join('')}</div>`,
    bg:`<div class="lesbg"><b>🇧🇬 За българи:</b> ${rich(l.bg)}</div><div class="lesw"><span class="no">✗ ${rich(l.warn[0])}</span><span class="yes">✓ ${rich(l.warn[1])}</span><small class="bgt">${rich(l.warn[2])}</small></div>`};
}
const lessonName=l=>[h('span',{lang:'en'},l.g),' · '+l.gb];
function lessonCards(L,only){
  const open=S.gramLes;
  return h('div',{class:'lesl'},L.map(l=>{
    const n=Math.min(12,lessonItems(l).length),x=lessonHtml(l);
    const det=h('details',{class:'les',id:'les-'+l.id},
      h('summary',null,h('span',{class:'lest'},l.t,h('small',{class:'bgt'},...lessonName(l))),h('span',{class:'tag'},l.lv)),
      h('div',{class:'lesb',html:x.core+x.bg+`<details class="lesmore"><summary>Още примери и подробности</summary>${x.ex+x.rules}</details>`},
        n?h('button',{class:'btn rose',type:'button',onclick:()=>lessonDrill(l.id)},`▶ Упражни това · ${n} задачи`):null));
    if(only||open===l.id)det.open=true;
    return det}));
}
/* the Царски пищови page: a lesson drill in progress takes the page; otherwise gGram shows the search, the lessons and the terms */
function gramResume(p){
  if(p.id!=='panel')return false;
  const R=S.run&&S.run.gram;
  if(R&&R.kind==='quiz'){const l=(DATA.LES||[]).find(x=>x.id===S.gramLes);
    p.append(...head(l?l.t:'Граматика',l?l.g+' · '+l.gb:'Упражнение към урока.',null));const rb=h('div'),area=h('div',{id:'gramdrill'});p.append(rb,area);
    if(R.res.some(x=>x!=null))rb.replaceChildren(resumeBar('gram',renderPanel));resumeQuiz(area,'gram',renderPanel);return true}
  if(R)delete S.run.gram;
  return false;
}
window.__BOOT=()=>{migrate();renderStats();renderManual();renderLevels();renderTabs();renderPanel()};
;
/* ===== mobile layer: bottom tab bar (3), pinned check/next button (4), progress backup (6) ===== */
(function(){
  const MQ=window.matchMedia('(max-width:700px)');
  function renderBnav(){}   /* replaced by the v3 bottom bar */
  /* hide the bars while the on-screen keyboard is up (typing answers) */
  const typing=el=>el&&(el.tagName==='TEXTAREA'||el.tagName==='SELECT'||(el.tagName==='INPUT'&&!/^(checkbox|radio|button|submit|file|range)$/.test(el.type)));
  document.addEventListener('focusin',e=>{if(typing(e.target))document.body.classList.add('kb')});
  document.addEventListener('focusout',()=>setTimeout(()=>{if(!typing(document.activeElement))document.body.classList.remove('kb')},120));

  const later=()=>{if(window.dockLater)window.dockLater()};   /* pinned button: replaced by the v3 action dock */
  /* ---------- 6. progress backup: export / import ---------- */
  const PFX='INSH1:';
  const b64=u8=>{let s='';for(let i=0;i<u8.length;i+=0x8000)s+=String.fromCharCode.apply(null,u8.subarray(i,i+0x8000));return btoa(s)};
  const unb64=s=>Uint8Array.from(atob(s.replace(/\s+/g,'')),c=>c.charCodeAt(0));
  async function pipe(u8,Stream){const st=new Blob([u8]).stream().pipeThrough(new Stream('gzip'));return new Uint8Array(await new Response(st).arrayBuffer())}
  const SCNKEY='inm-scn-v1';
  function pack(){S.bk=Date.now();save();let scn=null;try{scn=JSON.parse(localStorage.getItem(SCNKEY)||'null')}catch(e){}
    return JSON.stringify({app:'Инглишко на шиш',v:1,saved:new Date().toISOString(),state:S,scn})}
  async function toCode(json){
    const raw=new TextEncoder().encode(json);
    if(typeof CompressionStream==='function'){try{return PFX+b64(await pipe(raw,CompressionStream))}catch(e){}}
    return 'INSH0:'+b64(raw);
  }
  async function readAny(txt){
    txt=(txt||'').trim();let json=txt;
    if(txt.startsWith(PFX)){if(typeof DecompressionStream!=='function')throw new Error('old');json=new TextDecoder().decode(await pipe(unb64(txt.slice(PFX.length)),DecompressionStream))}
    else if(txt.startsWith('INSH0:'))json=new TextDecoder().decode(unb64(txt.slice(6)));
    const o=JSON.parse(json);const st=o&&o.state&&typeof o.state==='object'?o.state:o;
    if(!st||typeof st!=='object'||typeof st.xp!=='number'||typeof st.days!=='object'||typeof st.w!=='object')throw new Error('shape');
    return {st,scn:o&&o.state&&o.scn&&typeof o.scn==='object'?o.scn:null,when:o.saved||(st.ts?new Date(st.ts).toISOString():null)};
  }
  const fmtD=iso=>{try{const d=new Date(iso);return `${d.getDate()}.${pad(d.getMonth()+1)}.${d.getFullYear()} г., ${pad(d.getHours())}:${pad(d.getMinutes())}`}catch(e){return ''}};
  const ago=t=>{const n=Math.floor((Date.now()-t)/864e5);return n<=0?'днес':n===1?'вчера':`преди ${n} дни`};
  async function saveFile(name,text){
    try{const u=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=h('a',{href:u,download:name});document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);return 'ok'}
    catch(e){return 'err'}
  }
  function backupSection(){
    const last=h('span',{class:'bklast'+(!S.bk||Date.now()-S.bk>7*864e5?' old':'')},S.bk?`Последно копие: ${ago(S.bk)}.`:'Още не сте правили копие.');
    const out=h('div',{class:'bkbtns'});out.hidden=true;
    const outBox=h('textarea',{class:'bkcode',readonly:true,'aria-label':'Код на копието',rows:'4'});outBox.hidden=true;
    const outMsg=h('p',{class:'bkinfo',role:'status'});outMsg.hidden=true;
    const say=(el,t,bad)=>{el.textContent=t;el.classList.toggle('bad',!!bad);el.hidden=false};
    const fileBtn=h('button',{class:'btn rose',type:'button',onclick:async()=>{
      const name=`inglishko-napredak-${today()}.json`;const r=await saveFile(name,pack());
      last.textContent='Последно копие: днес.';last.classList.remove('old');
      if(r==='ok')say(outMsg,`Файлът „${name}" е запазен (обикновено в папка „Изтегляния"). Пазете го на сигурно място – например изпратете го на себе си по имейл.`);
      else if(r==='declined')say(outMsg,'Запазването е отказано. Можете да опитате отново или да използвате „Покажи код".',true);
      else say(outMsg,'Файлът не можа да се запази тук. Използвайте „Покажи код" и копирайте кода.',true)}},'💾 Изтегли файл');
    const copyBtn=h('button',{class:'btn alt',type:'button',onclick:async()=>{
      try{await navigator.clipboard.writeText(outBox.value);say(outMsg,'Кодът е копиран. Поставете го някъде на сигурно (бележка, имейл, чат със себе си).')}
      catch(e){outBox.focus();outBox.select();say(outMsg,'Задръжте пръст върху кода → „Избери всички" → „Копирай".',true)}}},'📋 Копирай');
    const shareBtn=navigator.share?h('button',{class:'btn alt',type:'button',onclick:async()=>{try{await navigator.share({title:'Инглишко на шиш – копие',text:outBox.value})}catch(e){}}},'📤 Сподели'):null;
    out.append(...[copyBtn,shareBtn].filter(Boolean));
    const codeBtn=h('button',{class:'btn alt',type:'button',onclick:async()=>{
      outBox.value='…';outBox.hidden=false;outBox.value=await toCode(pack());out.hidden=false;
      last.textContent='Последно копие: днес.';last.classList.remove('old');
      say(outMsg,`Кодът съдържа целия напредък (${outBox.value.length.toLocaleString('bg-BG')} знака). Копирайте го и го пазете.`)}},'🔑 Покажи код');
    /* restore */
    let pending=null;
    const inBox=h('textarea',{class:'bkcode',placeholder:'Поставете кода тук (започва с INSH1:)…','aria-label':'Код за възстановяване',rows:'3'});
    const inMsg=h('p',{class:'bkinfo',role:'status'});inMsg.hidden=true;
    const fileIn=h('input',{type:'file',accept:'.json,.txt,application/json,text/plain',hidden:true});
    const apply=armBtn('Замени напредъка с копието','Сигурни ли сте? Натиснете отново',()=>{
      if(!pending)return;const keepOpt=S.opt;
      S=Object.assign(DEF(),pending.st);if(!S.opt)S.opt=keepOpt;S.tab='prog';
      try{migrate()}catch(e){}save();
      if(pending.scn){try{localStorage.setItem(SCNKEY,JSON.stringify(pending.scn))}catch(e){}}
      renderAll();
      toast('✅ Напредъкът е възстановен');
      const m=$('#panel .bkrest');if(m){m.textContent=`Възстановено копие от ${fmtD(pending.when)||'файл'}.`;m.hidden=false}
      pending=null});
    apply.classList.add('danger');apply.hidden=true;
    async function check(txt){
      pending=null;apply.hidden=true;
      try{const r=await readAny(txt);pending=r;
        const learned=Object.values(r.st.w||{}).filter(x=>x>=2).length,days=Object.keys(r.st.days||{}).length;
        say(inMsg,`Копие${r.when?' от '+fmtD(r.when):''}: ${r.st.xp} точки, ${learned} научени думи, ${days} дни с упражнения. Ако го заредите, сегашният напредък (${S.xp} точки) ще бъде заменен.`);
        apply.hidden=false}
      catch(e){say(inMsg,e&&e.message==='old'?'Този браузър не може да отвори компресиран код. Използвайте файла.':'Това не прилича на копие от „Инглишко на шиш". Проверете дали сте поставили целия код.',true)}
    }
    fileIn.addEventListener('change',async()=>{const f=fileIn.files&&fileIn.files[0];if(!f)return;inBox.value='';await check(await f.text());fileIn.value=''});
    const pickBtn=h('button',{class:'btn alt',type:'button',onclick:()=>fileIn.click()},'📂 Избери файл');
    const codeIn=h('button',{class:'btn alt',type:'button',onclick:()=>check(inBox.value)},'Прочети кода');
    const restMsg=h('p',{class:'rmsg bkrest',role:'status'});restMsg.hidden=true;
    return h('section',{class:'sect rsect bksect'},h('details',{class:'bkdet'},
      h('summary',null,h('span',{class:'bkpill'},'💾 Резервно копие'),last),
      h('div',{class:'rrow bkrow'},
        h('div',{class:'rtxt'},h('strong',null,'Запази копие'),
          h('span',null,'Целият напредък – точки, дни подред, научени думи, грешки, история, незавършени рундове и Карти с картинки – във файл или като код. Така го пренасяте на друг телефон или в друга версия на програмата.')),
        h('div',{class:'bkbtns'},fileBtn,codeBtn),outBox,out,outMsg),
      h('div',{class:'rrow bkrow'},
        h('div',{class:'rtxt'},h('strong',null,'Възстанови от копие'),
          h('span',null,'Изберете запазения файл или поставете кода. Напредъкът на това устройство ще бъде заменен с копието.')),
        h('div',{class:'bkbtns'},pickBtn,fileIn),inBox,h('div',{class:'bkbtns'},codeIn,apply),inMsg)),
      restMsg);
  }
  /* ---------- 2. exercise first ---------- */
  if(opt('help',false))document.body.classList.add('help-open');
  function decorate(){
    const open=document.body.classList.contains('help-open');
    document.querySelectorAll('#panel .phead').forEach(ph=>{
      if(ph.querySelector('.helpbtn'))return;
      const scope=ph.parentElement;
      const has=ph.querySelector('p')||(scope&&scope.querySelector('.how,.chain'));
      if(!has)return;
      ph.append(h('button',{type:'button',class:'helpbtn','aria-expanded':open?'true':'false',onclick:()=>{
        const v=!document.body.classList.contains('help-open');document.body.classList.toggle('help-open',v);setOpt('help',v);
        document.querySelectorAll('#panel .helpbtn').forEach(b=>b.setAttribute('aria-expanded',v?'true':'false'));
        if(v){const how=$('#panel .how');if(how){try{how.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}}
        later()}},h('span',{class:'hi','aria-hidden':'true'},'ⓘ'),'Как се играе'))});
    if(!document.body.classList.contains('help-open'))document.querySelectorAll('#panel .clist').forEach(cl=>{
      const cur=cl.querySelector('.cstep.cur');if(cur&&cl.scrollWidth>cl.clientWidth){const x=cur.offsetLeft-cl.offsetLeft-24;if(Math.abs(cl.scrollLeft-x)>4)cl.scrollLeft=Math.max(0,x)}});
  }
  new MutationObserver(()=>decorate()).observe($('#panel'),{childList:true,subtree:true});
  decorate();
  progLayer(function(p){const r=p.querySelector('.rsect');p.insertBefore(backupSection(),r||null)});

  later();
})();
;
/* ===== phone layout v2: haptics on answers, keep feedback in view ===== */
(function(){
  const MQ=window.matchMedia('(max-width:700px)');
  const panel=document.getElementById('panel');if(!panel)return;
  const muted=()=>!!document.querySelector('.stat.sfx.off');
  let lastBuzz=0;
  const buzz=pat=>{if(!MQ.matches||muted()||!navigator.vibrate)return;const t=Date.now();if(t-lastBuzz<120)return;lastBuzz=t;try{navigator.vibrate(pat)}catch(e){}};
  const isBad=el=>el.classList&&(el.classList.contains('bad'))&&el.matches('.tile,.slot,.spot,.opt,.fb,.gap,.build,.bin');
  const isOk=el=>el.classList&&el.matches('.fb.ok,.slot.done,.spot.done,.opt.ok,.gap.ok,.build.ok');
  let toScroll=null,raf=0;
  function scrollFb(){raf=0;const fb=toScroll;toScroll=null;if(!fb||!fb.isConnected||!MQ.matches||fb.closest('.dock'))return;
    const r=fb.getBoundingClientRect(),nav=document.querySelector('.bnav'),navH=nav?nav.getBoundingClientRect().height:0;
    if(r.bottom>window.innerHeight-navH-70||r.top<0){try{fb.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}}
  new MutationObserver(ms=>{
    for(const m of ms){
      const el=m.target;
      if(m.type==='attributes'){
        const was=m.oldValue||'';
        if(isBad(el)&&!/\bbad\b/.test(was))buzz([30,60,30]);
        else if(isOk(el)&&!/\b(ok|done)\b/.test(was))buzz(15);
        if(el.matches&&el.matches('.fb')&&!el.hidden){toScroll=el}
      }else{
        m.addedNodes.forEach(n=>{if(n.nodeType!==1)return;
          const fb=n.matches('.fb')?n:n.querySelector&&n.querySelector('.fb');
          if(fb&&!fb.hidden){toScroll=fb;if(fb.classList.contains('bad'))buzz([30,60,30]);else if(fb.classList.contains('ok'))buzz(15)}});
      }
    }
    if(toScroll&&!raf)raf=requestAnimationFrame(()=>requestAnimationFrame(scrollFb));
  }).observe(panel,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden'],attributeOldValue:true});
})();
;
/* ===== v3 phone layer ===== */
(function(){
  const MQ=window.matchMedia('(max-width:700px)');
  const RM=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  if(!S.lw||typeof S.lw!=='object')S.lw={};
  const GAMES=['path','stories','pics','mix','phr','blitz','cat','det','tour','trap','drill','gram'];
  /* not shown in the Упражнения menu (the same content is elsewhere); the exercises themselves stay – the road and Смесена тренировка use them.
     To show one again, take it out of this list (games: GAMES, drills: CHAIN). */
  const MENU_OFF=window.__menuOff=['path','stories','pics','trans','dlg','scn'];
  const GICON={trap:'🪤',stories:'📖',path:'👣',pics:'🖼️',mix:'🔀',phr:'🧳',blitz:'⚡',cat:'🗂️',det:'🕵️',tour:'🧭',gram:'💡'};
  const GCOL={trap:'var(--tab-red-soft)',stories:'var(--tab-blue-soft)',path:'var(--rose-soft)',pics:'var(--tab-red-soft)',mix:'var(--rose-soft)',phr:'var(--tab-green-soft)',blitz:'var(--gold-soft)',cat:'var(--gold-soft)',det:'var(--tab-blue-soft)',tour:'var(--tab-green-soft)',gram:'var(--gold-soft)'};
  GNAME.today='Днес';
  TABINFO.today='Един бутон: днешният преговор и следващата спирка от пътя. Пази се, ако го прекъснете. Всички уроци по пътя са задължителни – ако има пропуснат, програмата ви връща към него.';
  const tabName=k=>(TABS.find(t=>t[0]===k)||[k,GNAME[k]||k])[1];
  const go=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:RM()?'auto':'smooth'})}catch(e){window.scrollTo(0,0)}};

  /* ---------- 4.4 words learned this week ---------- */
  const thisWeek=()=>{const w=wk(tnum());return Object.keys(S.lw||{}).filter(x=>{try{return wk(dnum(S.lw[x]))===w}catch(e){return false}}).length};
  const learnedToday=()=>Object.keys(S.lw||{}).filter(x=>S.lw[x]===today()).length;
  /* round tracking: points and wrong answers since the round began */
  const RX={xp:0,ok:0,bad:0};
  const resetRX=()=>{RX.xp=0;RX.ok=0;RX.bad=0};
  const _rec=rec;
  rec=function(word,ok){
    if(!S.lw||typeof S.lw!=='object')S.lw={};
    if(ok&&word&&(S.w[word]||0)===1&&!S.lw[word])S.lw[word]=today();   // crosses into "learned" with this answer
    if(ok){RX.xp+=10;RX.ok++}else RX.bad++;
    return _rec.apply(this,arguments);
  };
  const _sq=startQuiz;startQuiz=function(){resetRX();return _sq.apply(this,arguments)};
  const _mb=matchBoard;matchBoard=function(host,o){if(!o||!o.pre||!o.pre.length)resetRX();return _mb.apply(this,arguments)};
  const _rs=renderStats;
  renderStats=function(){
    _rs.apply(this,arguments);
    const n=thisWeek(),t=learnedToday();
    const chip=h('span',{class:'stat week',title:'Думи, научени за първи път от понеделник насам'},'📚 Седмица ',h('strong',null,n),n===1?' дума':' думи');
    if(t)chip.append(h('span',{class:'tm',style:'color:var(--ok)'},` (+${t} днес)`));
    $('#stats').prepend(chip);
  };

  /* ---------- 1.1 bottom bar: Днес · Игри · Преговор · Речник · Аз ---------- */
  TABS.unshift(['today','Днес']);
  /* three tabs: the daily session (with the review) is on Днес; everything optional is in Упражнения */
  const NAV=[['today','🏠','Днес'],['games','🧩','Упражнения'],['prog','👤','Аз']];
  const navOf=k=>k==='today'?'today':['prog','album','road','gmap'].includes(k)?'prog':'games';
  let nav=null;
  function renderBnav(){
    if(!nav){nav=h('nav',{class:'bnav','aria-label':'Главно меню'});document.body.append(nav)}
    const curNav=navOf(S.tab);
    const items=NAV;
    nav.style.setProperty('--nn',items.length);nav.dataset.n=items.length;
    nav.replaceChildren(...items.map(([k,ic,lb])=>{
      let dot=false;
      try{
        if(k==='today')dot=!!(window.__sessOpen&&window.__sessOpen());
        else if(k==='games')dot=GAMES.some(g=>{if(MENU_OFF.includes(g))return false;const n=TABS.some(t=>t[0]===g)&&tabNote(g);return !!(n&&n.classList&&n.classList.contains('go'))});
      }catch(e){}
      return h('button',{type:'button','aria-label':lb,'aria-current':curNav===k?'page':null,
        onclick:()=>{if(k==='games'&&GAMES.includes(S.tab)&&curNav==='games'){go('games');return}go(k)}},
        h('span',{class:'bi','aria-hidden':'true'},ic),h('span',{class:'bl'},lb),dot?h('span',{class:'bd','aria-hidden':'true'}):null)}));
  }
  const _rt=renderTabs;
  renderTabs=function(){_rt.apply(this,arguments);renderBnav()};

  /* ---------- panels: Днес and the games hub ---------- */
  panelLayer({
    pre(){
      resetDock();
      if(S.tab==='today'||S.tab==='games'){
        ttsStop();const p=$('#panel');p.replaceChildren();
        (S.tab==='today'?gToday:gGames)(p);dockLater();return true;
      }
    },
    post(){
      if(GAMES.includes(S.tab)){const p=$('#panel');
        p.prepend(h('button',{type:'button',class:'backpill',onclick:()=>go('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'))}
      dockLater();
    }
  });
  function gGames(p){
    p.append(...head('Игри','Изберете игра. Всяка пази незавършения си рунд.',null));
    p.append(h('div',{class:'ghub'},GAMES.filter(g=>!MENU_OFF.includes(g)&&TABS.some(t=>t[0]===g)).map(g=>{
      const c=h('button',{type:'button',class:'gmcard',onclick:()=>go(g)},
        h('span',{class:'gi','aria-hidden':'true'},GICON[g]||'•'),
        h('span',{class:'gt'},h('b',null,tabName(g)),h('span',null,TABINFO[g]||''),tabNote(g)));
      c.style.setProperty('--gc',GCOL[g]||'var(--rose-soft)');return c})));
  }

  /* ---------- 1.2 Днес: one button builds a ~5-minute round ---------- */
  function newWords(n){
    const f=first100Next(n);if(f.length>=n)return f;            // First 100 first, every day, until learned
    const seenE=new Set(f.filter(v=>v.g).map(picKey)),out=[...f];const fset=new Set(f.map(v=>v.en));
    const cand=VC.filter(v=>S.w[v.en]===undefined&&!S.sr[v.en]&&!v.en.includes(' ')&&byEn[v.en][0]===v&&!fset.has(v.en));
    const lv1=cand.filter(v=>v.l===LV[0]),pool=(lv1.length>=n?lv1:cand);
    const withEm=pool.filter(v=>v.g),src=(withEm.length>=n?withEm:pool).slice(0,40);
    for(const v of shuffle(src)){if(out.length>=n)break;if(v.g&&seenE.has(picKey(v)))continue;if(v.g)seenE.add(picKey(v));out.push(v)}
    return out;
  }
  /* Днес: a 30-task round. Reviews and new words first, the rest from every task type, spread out */
  const TODAY_N=30,LISTEN=['lp','lm','ln','ld','lf'];
  /* new words a day follow the daily goal: Лесна 5 · Нормална 8 · Сериозна 12 */
  const newPerDay=()=>{const g=S.goal||100;return g<=40?5:g<=100?8:12};
  window.__newPerDay=newPerDay;
  const CB=()=>!!(window.__comeback&&window.__comeback()),TN=()=>CB()?15:TODAY_N;
  function todayPlan(){
    const okT=k=>{const sp=specOf(k);return sp&&sp.k!=='det'&&sp.k!=='tour'};const BIG=!CB()&&Object.keys(S.miss||{}).filter(okT).length>=30;const due=dueKeys().filter(okT).slice(0,CB()?7:12);
    const extra=Object.keys(S.miss||{}).filter(k=>!due.includes(k)&&okT(k)).sort((a,b)=>S.miss[b]-S.miss[a]).slice(0,Math.max(0,Math.min(CB()?1:BIG?9:4,(BIG?20:16)-due.length)));
    const rev=[...due,...extra].map(specOf).filter(sp=>sp&&sp.k!=='det'&&sp.k!=='tour');
    let nv=0;try{nv=(TTS.v&&TTS.v.length)||speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)).length}catch(e){}
    const canHear=!!(TTS&&TTS.ok&&nv);
    const nw=newWords(CB()?2:BIG?3:newPerDay());
    const core=rev.length+nw.length+(canHear?nw.filter(v=>v.g).length:0);   // a hear-and-point intro exists only for words with a picture
    return {rev,nw,canHear,mixN:Math.max(0,TN()-core),due:due.length,miss:extra.length};
  }
  const kindOf=sp=>sp.k==='pair'?'syn':sp.k;
  function poolItems(canHear,n){
    const VIX=IX(V),seen=new Set(),pool=[];
    const add=sp=>{if(!sp)return;if(!canHear&&LISTEN.includes(sp.k))return;const key=JSON.stringify(sp);if(sp.k!=='mean'&&sp.k!=='cat'&&seen.has(key))return;seen.add(key);pool.push(sp)};
    for(let r=0;r<4&&pool.length<n+10;r++){
      try{chainItems().forEach(add)}catch(e){}
      try{const pk=picBoard(V.filter(v=>v.g&&!v.en.includes(' ')),6,r%2===0);
        if(pk.length===6)add({k:'pb',w:pk.map(v=>VIX.get(v))})}catch(e){}
      try{const sc=sample(scenesOk(),1)[0];if(sc)add({k:'scene',s:sc[0]})}catch(e){}
    }
    /* deal kind by kind, so every type turns up before any type repeats */
    const by={};shuffle(pool).forEach(sp=>{(by[kindOf(sp)]=by[kindOf(sp)]||[]).push(sp)});
    const ks=shuffle(Object.keys(by)),out=[];
    while(out.length<n&&ks.some(k=>by[k].length))ks.forEach(k=>{if(out.length<n&&by[k].length)out.push(by[k].shift())});
    return out;
  }
  window.__todayItems=()=>todayItems();
  function todayItems(){
    const P=todayPlan();
    const intro=P.canHear?P.nw.filter(v=>v.g).map(v=>({k:'lp',w:v.en})):[];
    const recall=P.nw.map(v=>({k:'word',w:v.en}));
    const rev=shuffle(P.rev),core=[];
    const L=Math.max(intro.length,rev.length,recall.length+1);
    for(let i=0;i<L;i++){if(intro[i])core.push(intro[i]);if(rev[i])core.push(rev[i]);if(i>0&&recall[i-1])core.push(recall[i-1])}
    recall.slice(Math.max(0,L-1)).forEach(x=>core.push(x));
    const mix=poolItems(P.canHear,P.mixN);
    /* spread the mixed tasks evenly through the round */
    const out=[],T=core.length+mix.length;let ci=0,mi=0;
    for(let i=0;i<T;i++){const wantMix=mi<mix.length&&(ci>=core.length||(mi+1)/mix.length<=(i+1)/T);out.push(wantMix?mix[mi++]:core[ci++])}
    /* no two tasks of the same kind next to each other where it can be avoided */
    for(let i=1;i<out.length;i++){if(kindOf(out[i])!==kindOf(out[i-1]))continue;
      for(let j=i+1;j<out.length;j++){if(kindOf(out[j])!==kindOf(out[i-1])&&(j+1>=out.length||kindOf(out[j+1])!==kindOf(out[i]))&&kindOf(out[j-1])!==kindOf(out[i])){[out[i],out[j]]=[out[j],out[i]];break}}}
    return out.slice(0,Math.max(TN(),core.length));
  }
  function gToday(p){
    let ds='';try{ds=new Date().toLocaleDateString('bg-BG',{weekday:'long',day:'numeric',month:'long'})}catch(e){}
    p.append(h('div',{class:'phead'},h('div',null,h('h2',null,'Днес'),h('div',{class:'tdate'},ds))));
    const area=h('div',{class:'today'});p.append(area);
    const play=()=>{
      const items=todayItems();
      area.replaceChildren();
      if(!items.length){area.append(h('p',{class:'empty'},'Няма задачи за днес. Изберете игра от „Упражнения".'));return}
      startQuiz(area,'today',items,play);
    };
    if(S.run.today&&S.run.today.kind==='quiz'){
      const rb=resumeBar('today',play);area.append(rb||'');const qa=h('div');area.append(qa);resumeQuiz(qa,'today',play);return;
    }
    const done=S.days[today()]||0,goal=S.goal||100,f=Math.min(1,done/goal);
    const ring0=ring(0,88,9);
    const ringBox=h('div',{class:'tring'},ring0,h('div',{class:'tn'},done,h('small',null,'от '+goal)));
    const st=dayStreak(),wkN=thisWeek(),tdN=learnedToday();
    area.append(h('div',{class:'thero'},ringBox,h('div',{class:'tfacts'},
      h('div',{class:'tfact'},h('span',{class:'ti'},'🔥'),h('strong',null,st),h('span',null,st===1?'ден подред':'дни подред')),
      h('div',{class:'tfact'},h('span',{class:'ti'},'📚'),h('strong',null,wkN),h('span',null,wkN===1?'нова дума тази седмица':'нови думи тази седмица'),tdN?h('span',{class:'tm'},`+${tdN} днес`):null),
      h('div',{class:'tfact'},h('span',{class:'ti'},'🎯'),h('span',{class:'tm'},done>=goal?'Дневната цел е изпълнена!':`До дневната цел: ${goal-done} отговора`)))));
    if(!f100Done())area.append(f100Row(true));
    /* animate the ring filling up */
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=ring0.querySelector('.rv');if(!v)return;
      const c=+v.getAttribute('stroke-dasharray');v.setAttribute('stroke-opacity',f>0?'1':'0');v.setAttribute('stroke-dashoffset',(c*(1-Math.max(f,f>0?.02:0))).toFixed(2));if(f>=1)ring0.classList.add('full')}));
    const P=todayPlan();
    const parts=[];
    if(P.due)parts.push(['🔁',P.due,P.due===1?'за преговор':'за преговор']);
    if(P.miss)parts.push(['✏️',P.miss,P.miss===1?'стара грешка':'стари грешки']);
    if(P.nw.length){const nf=P.nw.filter(v=>FIRST100.includes(v.en)).length;
      if(nf)parts.push(['⭐',nf,'от Първите 100']);
      if(P.nw.length-nf)parts.push(['✨',P.nw.length-nf,P.nw.length-nf===1?'нова дума':'нови думи'])}
    if(P.mixN)parts.push(['🧩',P.mixN,'задачи от всички игри']);
    const last=lastOf('today'),again=last&&last.d===today();
    if(CB())area.append(h('div',{class:'cback'},h('span',{class:'cbi','aria-hidden':'true'},'👋'),h('div',null,h('b',null,'Добре дошли обратно!'),h('span',null,'Липсвахте ни. Днес започваме леко – кратък рунд от 15 задачи, повече преговор и само 2 нови думи. Без напрежение.'))));
    area.append(h('button',{type:'button',class:'tstart',onclick:play},
      h('span',{class:'tpl','aria-hidden':'true'},'▶'),
      h('span',{class:'tsw'},h('b',null,again?'Още един рунд':'Започни'),h('span',null,(CB()?'15 задачи · около 10 минути · лек рунд':'30 задачи · около 20 минути · '+(again?'нов рунд':'урокът за днес'))))));
    if(parts.length)area.append(h('div',{class:'tparts'},parts.map(([i,n,t])=>h('span',{class:'tpart'},i+' ',h('b',null,n),' '+t))));
    if(again)area.append(h('div',{class:'tdone'},h('span',null,'✅'),h('span',null,`Днешният рунд е минат (${last.p}%). Можете да продължите – всеки нов рунд е различен.`)));
    /* unfinished rounds elsewhere */
    const open=Object.keys(S.run||{}).filter(k=>k!=='today'&&TABS.some(t=>t[0]===k));
    if(open.length){
      area.append(h('section',{class:'sect'},h('h3',null,'Незавършени рундове'),h('div',{class:'tlist'},open.map(k=>
        h('button',{type:'button',class:'tlink',onclick:()=>go(k)},h('span',{class:'li'},GICON[k]||(k==='miss'?'🔁':'•')),
          h('span',{class:'lt'},h('b',null,tabName(k)),h('span',null,'Продължете оттам, където спряхте')),h('span',{class:'la'},'›'))))));
    }
    area.append(h('section',{class:'sect'},h('h3',null,'Или изберете сами'),h('div',{class:'tlist'},
      h('button',{type:'button',class:'tlink',onclick:()=>go('phr')},h('span',{class:'li'},'🧳'),h('span',{class:'lt'},h('b',null,'Фрази за всеки ден'),h('span',null,'Летище, ресторант, лекар, работа…')),h('span',{class:'la'},'›')),
      opt('easy',false)?null:      h('button',{type:'button',class:'tlink',onclick:()=>go('games')},h('span',{class:'li'},'🎮'),h('span',{class:'lt'},h('b',null,'Упражнения'),h('span',null,'Картинки, смесена тренировка, детектив, турист…')),h('span',{class:'la'},'›')),
      opt('easy',false)?null:      h('button',{type:'button',class:'tlink',onclick:()=>go('miss')},h('span',{class:'li'},'🔁'),h('span',{class:'lt'},h('b',null,'Преговор и грешки'),h('span',null,P.due?`${dueKeys().length} чакат днес`:'Всичко сбъркано на едно място')),h('span',{class:'la'},'›')))));
    const tip=a2hsTip(true);if(tip)area.append(tip);
  }

  /* ---------- 3.5 add to home screen ---------- */
  const isAndroid=/Android/i.test(navigator.userAgent||'');
  function a2hsTip(dismissible){
    if(dismissible&&(!isAndroid||opt('a2hsOk',false)))return null;
    const box=h('section',{class:'a2hs'},
      h('div',{class:'ah'},h('span',{'aria-hidden':'true'},'📲'),h('span',null,'Инглишко като приложение')),
      h('ol',null,
        h('li',null,'Отворете тази страница в ',h('b',null,'Chrome'),' (ако сте в приложението Claude, натиснете „Отвори в браузър").'),
        h('li',null,'Натиснете менюто ',h('span',{class:'kbd'},'⋮'),' горе вдясно.'),
        h('li',null,'Изберете ',h('b',null,'„Добавяне към началния екран"'),' → ',h('b',null,'„Добавяне"'),'.')),
      h('p',{class:'note'},'Иконата се появява до другите ви приложения и отваря програмата с едно докосване. Напредъкът остава същият.'));
    if(dismissible)box.append(h('button',{type:'button',class:'btn alt',onclick:()=>{setOpt('a2hsOk',true);box.remove()}},'Разбрах'));
    return box;
  }
  progLayer(function(p){const t=a2hsTip(false);const r=p.querySelector('.rsect');t.classList.add('sect');p.insertBefore(t,r||null)});

  /* ---------- 1.3 + 2.1 action dock: pinned main button and the feedback sheet ---------- */
  const MAIN=new Set(['Провери','Напред →','Край →','Разкрий случая →','Следващ въпрос →','Следваща задача →']);
  const dock=h('div',{class:'dock'});
  const sheet=h('div',{class:'dsheet',role:'status','aria-live':'polite'});sheet.hidden=true;
  const bar=h('div',{class:'dbar'});bar.hidden=true;
  const dbtn=h('button',{type:'button',class:'dbtn'});bar.append(dbtn);
  dock.append(sheet,bar);document.body.append(dock);
  let target=null,cur=null,raf=0;
  try{new ResizeObserver(()=>document.documentElement.style.setProperty('--dock-h',(document.body.classList.contains('dockon')?dock.offsetHeight:0)+'px')).observe(dock)}catch(e){}
  const setH=()=>document.documentElement.style.setProperty('--dock-h',(document.body.classList.contains('dockon')?dock.offsetHeight:0)+'px');
  function restore(){ // put the feedback back where it came from
    if(!cur)return;const {fb,ph}=cur;cur=null;
    if(ph.isConnected)ph.replaceWith(fb);else fb.remove();
    sheet.replaceChildren();sheet.hidden=true;sheet.className='dsheet';dock.classList.remove('fbon','in','ok','bad','x');
  }
  function resetDock(){restore();if(target){target.classList.remove('docked');target=null}}
  window.__resetDock=resetDock;
  function pick(){
    /* .lsw = a listening page: its audio player sits at the bottom over the dock, so its buttons must stay in place */
    const bs=[...document.querySelectorAll('#panel button')].filter(b=>MAIN.has(b.textContent.trim())&&!b.closest('[hidden],.done-card,.lsw,details:not([open])>*:not(summary)'));
    const live=bs.filter(b=>!b.disabled);
    return live.length?live[live.length-1]:(bs.length?bs[bs.length-1]:null);
  }
  function upd(){
    raf=0;
    if(!MQ.matches){restore();if(target)target.classList.remove('docked');target=null;document.body.classList.remove('dockon');setH();return}
    /* feedback sheet */
    if(cur&&!cur.ph.isConnected)restore();
    const fbs=[...document.querySelectorAll('#panel .fb')].filter(f=>!f.hidden&&!f.closest('[hidden]'));
    const fb=fbs[fbs.length-1];
    if(fb&&(!cur||cur.fb!==fb)){
      restore();
      const ph=document.createComment('fb');fb.before(ph);cur={fb,ph};
      const ok=fb.classList.contains('ok');
      sheet.className='dsheet '+(ok?'ok':fb.classList.contains('bad')?'bad':'');
      sheet.replaceChildren(h('span',{class:'dic','aria-hidden':'true'},ok?'✓':'✕'),fb);sheet.hidden=false;
      dock.classList.remove('in','ok','bad');dock.classList.add('fbon',ok?'ok':fb.classList.contains('bad')?'bad':'x');
      void dock.offsetWidth;dock.classList.add('in');
      setTimeout(keepQuestionVisible,320);
    }
    /* main button */
    const t=pick();
    if(t!==target){if(target&&target.isConnected&&!target.disabled)target.classList.remove('docked');target=t}
    if(target){
      target.classList.add('docked');
      const lab=target.textContent.trim();
      dbtn.textContent=lab==='Напред →'?'Продължи':lab;dbtn.disabled=target.disabled;
      dbtn.className='dbtn'+(cur&&lab!=='Провери'?(cur.fb.classList.contains('ok')?' ok':cur.fb.classList.contains('bad')?' bad':''):'');
      bar.hidden=false;
    }else bar.hidden=true;
    document.body.classList.toggle('dockon',!!target||!!cur);
    setH();
  }
  function dockLater(){if(!raf)raf=requestAnimationFrame(upd)}
  window.dockLater=dockLater;
  dbtn.addEventListener('click',()=>{
    if(!target||!target.isConnected||target.disabled)return;
    const t=target;t.classList.remove('docked');
    if(cur&&t.textContent.trim()!=='Провери')restore();
    t.click();
    if(t.isConnected&&t.textContent.trim()!=='Провери'&&!t.disabled)t.classList.add('docked');
    setTimeout(()=>{dockLater();const q=$('#panel .q');if(q&&q.getBoundingClientRect().top<0){try{q.scrollIntoView({block:'start',behavior:RM()?'auto':'smooth'})}catch(e){}}},60);
  });
  /* a real "next" tapped inside the page also closes the sheet */
  $('#panel').addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&MAIN.has(b.textContent.trim())&&b.textContent.trim()!=='Провери'&&cur)restore()},true);
  new MutationObserver(dockLater).observe($('#panel'),{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','hidden']});
  window.addEventListener('resize',dockLater);try{MQ.addEventListener('change',dockLater)}catch(e){}
  document.addEventListener('focusin',dockLater);document.addEventListener('focusout',()=>setTimeout(dockLater,150));
  function keepQuestionVisible(){
    if(!cur||!MQ.matches)return;
    const q=cur.ph.parentNode&&cur.ph.parentNode.closest?cur.ph.parentNode.closest('.q')||cur.ph.parentNode:null;if(!q)return;
    const r=q.getBoundingClientRect(),limit=window.innerHeight-dock.getBoundingClientRect().height-(nav?nav.getBoundingClientRect().height:0)-8;
    let d=r.bottom-limit;if(d<=0)return;d=Math.min(d,Math.max(0,r.top-8));
    if(d>4){try{window.scrollBy({top:d,behavior:RM()?'auto':'smooth'})}catch(e){window.scrollBy(0,d)}}
  }

  /* ---------- 2.5 end-of-round screen ---------- */
  const STARS=p=>p>=90?3:p>=70?2:p>=40?1:0;
  function burst(x,y){
    if(RM())return;
    const cols=['var(--rose)','var(--ok)','var(--gold)','var(--tab-blue,#1D5FB0)'];
    for(let i=0;i<40;i++){const c=h('i',{class:'confetti'});c.style.background=cols[i%cols.length];document.body.append(c);
      const a=Math.random()*Math.PI*2,v=90+Math.random()*200,dx=Math.cos(a)*v,dy=Math.sin(a)*v-120,rot=Math.random()*720-360;
      const an=c.animate([{transform:`translate(${x}px,${y}px) rotate(0)`,opacity:1},{transform:`translate(${x+dx}px,${y+dy+260}px) rotate(${rot}deg)`,opacity:0}],{duration:1100+Math.random()*500,easing:'cubic-bezier(.2,.6,.4,1)'});
      an.onfinish=()=>c.remove()}
  }
  function countUp(el,to){
    if(RM()){el.textContent=to+'%';return}
    const t0=performance.now(),D=750;
    const f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/D)),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e)+'%';if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f);
  }
  function missedBox(specs){
    const seen=new Set(),rows=[];
    (specs||[]).forEach(sp=>{const d=describe(sp);if(!d||!d.a)return;const key=d.a;if(seen.has(key))return;seen.add(key);rows.push({sp,d})});
    if(!rows.length)return null;
    const show=rows.slice(0,8);
    return h('div',{class:'mbox'},h('h3',null,rows.length===1?'Сбъркахте това – чуйте го още веднъж':'Сбъркахте тези – чуйте ги още веднъж'),
      show.map(({sp,d})=>{
        const en=String(d.a).split(' → ').pop();const speak=sp.k!=='dlg'&&sp.k!=='syn'&&/[a-z]/i.test(en)&&!/[а-я]/i.test(en);
        return h('div',{class:'mrow'},h('span',{class:'me'},(sp.k==='word'&&byEn[sp.w]&&picOf(byEn[sp.w][0]))||d.em||(sp.k==='word'?'':'✏️')),
          h('div',{class:'mt'},h('b',{lang:'en'},d.a),d.b?h('span',null,d.b):null),speak&&typeof spkBtn==='function'?spkBtn(en):null)}),
      rows.length>show.length?h('div',{class:'mmore'},`+ още ${rows.length-show.length} в „Преговор и грешки"`):null);
  }
  function enhanceDone(host,o){
    const card=host.querySelector('.done-card');if(!card)return;
    const wrong=window.__RW||[];window.__RW=null;
    const xp=RX.xp;resetRX();
    card.classList.add('v3');
    const big=card.querySelector('.big');
    const n=STARS(o.pct);
    const stars=h('div',{class:'stars','aria-label':`${n} от 3 звезди`},[0,1,2].map(()=>h('span',{class:'star','aria-hidden':'true'},'⭐')));
    const pctEl=h('div',{class:'big'},'0%');
    const acc=h('div',{class:'acc'},pctEl,h('span',{class:'lbl2'},'точност'));
    const chips=h('div',{class:'dchips'},xp?h('span',{class:'dchip'},`+${xp} точки`):null,
      (()=>{const t=learnedToday();return t?h('span',{class:'dchip x'},`📚 +${t} ${t===1?'научена дума':'научени думи'} днес`):null})());
    if(big)big.replaceWith(stars,acc,chips);else card.prepend(stars,acc,chips);
    /* buttons: one big "Още един рунд" */
    const btns=[...card.querySelectorAll(':scope > .btn')];
    const box=h('div',{class:'dbtns'});
    if(!o.redo){
      const nb=btns.find(b=>b.textContent.trim()==='Нов рунд');const rb=btns.find(b=>/^Повтори грешките/.test(b.textContent.trim()));
      if(nb){nb.textContent='Още един рунд';nb.className='btn rose huge';box.append(nb)}
      if(rb){rb.className='btn alt';box.append(rb)}
      btns.filter(b=>b!==nb&&b!==rb).forEach(b=>box.append(b));
    }else{btns.forEach((b,i)=>{if(i===0)b.classList.add('huge');box.append(b)})}
    const mb=missedBox(wrong);
    card.append(...[mb,box].filter(Boolean));
    const first=box.querySelector('.btn');try{first&&first.focus({preventScroll:true})}catch(e){}
    if(MQ.matches){const pn=$('#panel');const y=pn.getBoundingClientRect().top+window.scrollY-8;window.scrollTo(0,Math.max(0,y))}
    /* stars pop in one by one */
    countUp(pctEl,o.pct);
    const ss=stars.querySelectorAll('.star');
    for(let i=0;i<n;i++)setTimeout(()=>{ss[i].classList.add('on');try{navigator.vibrate&&opt('sfx',true)&&navigator.vibrate(25)}catch(e){}
      if(i===n-1&&n===3){const r=stars.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);try{sfx('fanfare')}catch(e){}}},250+i*260);
    dockLater();
  }
  const _rd=roundDone;
  roundDone=function(host,o){_rd.apply(this,arguments);try{enhanceDone(host,{pct:o.pct,redo:false})}catch(e){}};
  const _rdd=redoDone;
  redoDone=function(host,tab,pct){_rdd.apply(this,arguments);try{enhanceDone(host,{pct,redo:true})}catch(e){}};

  /* ---------- 3.2 keyboard: no autocorrect, "done" key, keep the question above the keyboard ---------- */
  function kbAttrs(el){
    if(!el||el.dataset.kb)return;el.dataset.kb='1';
    if(el.type==='search'||el.classList.contains('search'))return;
    if(el.tagName==='INPUT'&&el.type==='text'){el.setAttribute('enterkeyhint','done');el.setAttribute('inputmode','text')}
    if(el.classList.contains('bkcode'))return;
    el.setAttribute('autocorrect','off');el.setAttribute('autocapitalize','off');el.setAttribute('autocomplete','off');el.spellcheck=false;el.setAttribute('lang','en');
  }
  const scanKb=root=>{(root.querySelectorAll?root.querySelectorAll('input[type=text],textarea'):[]).forEach(kbAttrs);if(root.matches&&root.matches('input[type=text],textarea'))kbAttrs(root)};
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)scanKb(n)}))).observe($('#panel'),{childList:true,subtree:true});
  scanKb($('#panel'));
  let kbRaf=0;
  function aboveKeyboard(){
    kbRaf=0;const el=document.activeElement;const vv=window.visualViewport;
    if(!vv||!MQ.matches||!el||!el.closest||!el.closest('#panel')||!/^(INPUT|TEXTAREA)$/.test(el.tagName))return;
    const vTop=vv.offsetTop,vBot=vv.offsetTop+vv.height;
    const q=el.closest('.q')||el.parentElement;const sent=q&&(q.querySelector('.sent,.lbox,.chat')||q);
    const ir=el.getBoundingClientRect(),qr=sent.getBoundingClientRect();
    let d=0;
    if(ir.bottom>vBot-12)d=ir.bottom-(vBot-12);                       // input hidden under the keyboard
    else if(qr.top<vTop+8)d=qr.top-(vTop+8);                          // question scrolled away above
    if(d>0)d=Math.min(d,Math.max(0,qr.top-(vTop+8))||d);              // keep the question in view while lifting
    if(Math.abs(d)>4){try{window.scrollBy({top:d,behavior:'auto'})}catch(e){window.scrollBy(0,d)}}
  }
  const kbLater=()=>{if(!kbRaf)kbRaf=requestAnimationFrame(aboveKeyboard)};
  if(window.visualViewport){visualViewport.addEventListener('resize',kbLater);visualViewport.addEventListener('scroll',()=>{})}
  document.addEventListener('focusin',e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)){[80,300,600].forEach(t=>setTimeout(kbLater,t))}});

  /* ---------- 3.3 a tiny tick on every tap ---------- */
  const TAP='.tile,.chip,.slot,.bin,.opt,.spot,.btn,.dbtn,.bnav button,.seg button,.gmcard,.tlink,.tstart,.backpill,.tab,.lplay,.spk,.tag.term,.helpbtn';
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType!=='touch'||!navigator.vibrate||!opt('sfx',true))return;
    const t=e.target.closest&&e.target.closest(TAP);if(!t||t.disabled||t.classList.contains('done'))return;
    try{navigator.vibrate(8)}catch(_){}
  },{capture:true,passive:true});

  /* ---------- boot: open on Днес unless a round is waiting in the last tab ---------- */
  if(!(S.run&&S.run[S.tab])||S.tab==='map')S.tab='today';
  window.__BOOT2=()=>{window.__BOOT&&window.__BOOT();dockLater()};
})();
;
/* ===== v4 ===== */
(function(){
  /* ---------- pastel theme ---------- */
  const metas=[...document.querySelectorAll('meta[name="theme-color"]')];
  const orig=metas.map(m=>m.getAttribute('content'));
  function applyPastel(){
    const on=opt('pastel',false);
    /* the pastel theme is a light one: on a phone in dark mode data-theme="light" switches the dark rules off */
    const r=document.documentElement;
    if(on){r.setAttribute('data-pastel','1');r.setAttribute('data-theme','light')}
    else{r.removeAttribute('data-pastel');r.removeAttribute('data-theme')}
    metas.forEach((m,i)=>m.setAttribute('content',on?'#FFF8E3':orig[i]));
  }
  applyPastel();
  progLayer(function(p){
    const sec=h('section',{class:'sect'},h('h3',null,'Външен вид'),
      h('p',{class:'muted'},'По подразбиране програмата следва тъмния или светлия режим на телефона. Пастелната тема е мека светла тема в жълто, зелено, коралово и светлосиньо.'),
      h('div',{class:'opts'},toggle('pastelSw','Пастелна тема','pastel',false,()=>{applyPastel();renderPanel()})));
    const first=p.querySelector('.bksect')||p.querySelector('.rsect');
    p.insertBefore(sec,first||null);
  });

  /* ---------- app-icon shortcuts: ?go=today | miss | cards ---------- */
  try{
    const go=new URLSearchParams(location.search).get('go');
    if(go){
      if(go==='today'||go==='miss')S.tab=go;
      else if(go==='cards'){S.tab='vocab';VOC_FC=true}
      if(['today','miss','cards'].includes(go)){
        save();
        history.replaceState(null,'',location.pathname);   // so a later reload is a normal start
      }
    }
  }catch(e){}
  if(window.__BOOT2)window.__BOOT2();
})();
;
/* ===== v5 ===== */
(function(){
  const MQ=window.matchMedia('(max-width:700px)');
  const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};

  /* after a match, bring the next empty row into view above the tray */
  window.keepInView=function(el,tray){
    if(!MQ.matches||!el)return;
    requestAnimationFrame(()=>{
      const r=el.getBoundingClientRect();
      const trayTop=tray&&tray.getClientRects().length?tray.getBoundingClientRect().top:innerHeight;
      const limit=Math.min(trayTop,innerHeight)-10, top=12;
      let d=0;
      if(r.bottom>limit)d=r.bottom-limit;
      else if(r.top<top)d=r.top-top;
      if(Math.abs(d)>4){try{window.scrollBy({top:d,behavior:RM()?'auto':'smooth'})}catch(e){window.scrollBy(0,d)}}
    });
  };

  /* one small ⓘ per task opens the folded explanations */
  function hasFolded(q){
    return !!q.querySelector('.tag.term,.rowhead .task,.fam .rule,.lleft')||
      [...q.querySelectorAll('.terms > .task, :scope > .task')].some(t=>t.scrollHeight>t.clientHeight+2);
  }
  function decorate(){
    if(!MQ.matches)return;
    document.querySelectorAll('#panel .q').forEach(q=>{
      if(q.dataset.qi)return;
      if(!hasFolded(q))return;
      q.dataset.qi='1';
      const row=q.querySelector('.terms .trow');
      const b=h('button',{type:'button',class:'qinfo','aria-label':'Обяснение към задачата','aria-expanded':'false'},'i');
      b.addEventListener('click',e=>{e.stopPropagation();const on=q.classList.toggle('qopen');b.setAttribute('aria-expanded',on?'true':'false')});
      const k=q.querySelector(':scope > .kind');
      if(row)row.append(b);else if(k)k.append(b);else q.prepend(b);
      q.classList.add('qopen');b.setAttribute('aria-expanded','true');   // instructions start fully open; the ⓘ hides / shows them
    });
    /* a kind label that only repeats the task's own tag is noise */
    document.querySelectorAll('#panel .q > .kind:not(.dupchk)').forEach(k=>{
      k.classList.add('dupchk');
      const t=k.parentElement.querySelector('.terms .tag.strong');
      if(t&&t.textContent.trim().toLowerCase()===k.firstChild.textContent.trim().toLowerCase())k.classList.add('dup');
    });
    /* mark answered cards, so a folded rule can come back after the answer */
    document.querySelectorAll('#panel .q:not(.qdone)').forEach(q=>{
      if(q.querySelector('.gap.ok,.gap.bad,.tile.ok,.slot.done'))q.classList.add('qdone');
    });
  }
  const p=document.getElementById('panel');
  if(p){let raf=0;new MutationObserver(()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;decorate()})})
    .observe(p,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});}
  try{MQ.addEventListener('change',decorate)}catch(e){}
  decorate();
})();
;
/* ===== v8: funny, motivational and "quick explanation" cards between rounds ===== */
(function(){
  /* {streak} {learned} {week} {today} are filled in from the learner's own numbers */
  const FUNNY=[
    ['🐖','Прасето на шиша пита: „How are you?“ Вие вече знаете какво да му отговорите.'],
    ['🥃','Английският е като ракията: в началото пари, после става приятно.'],
    ['🥗','Шопската е най-хубавата салата на света. На второ място – английските предлози. Добре де, не са.'],
    ['🇬🇧','Англичаните казват „sorry“ по десет пъти на ден. Вие току-що го казахте на мързела.'],
    ['🫖','В Англия всичко се решава с чаша чай. При нас – с още един рунд.'],
    ['☔','В Лондон вали около 150 дни в годината. Добре, че учите английски вкъщи, на сухо.'],
    ['🐌','„Slowly“ значи бавно. Като охлюв, само че с речник.'],
    ['🍺','„Pub“ идва от „public house“ – обществен дом. Вашият pub днес е това приложение.'],
    ['🐑','„Sheep“ е едно и също за една и за сто овце. Ето една мързелива дума, която ви харесва.'],
    ['🧀','Бялото сирене на английски е „white cheese“. Да, просто бяло сирене. Англичаните не се мъчат.'],
    ['🤷','„Maybe“ – любимата дума на всеки, когото канят на фитнес в понеделник.'],
    ['🚌','Автобусите в Лондон са на два етажа. Вашият английски също вече е на два.'],
    ['🔥','Огънят под шиша е доволен от вас. Прасето – малко по-малко.'],
    ['😴','„Lazy“ значи мързелив. Но вие току-що завършихте рунд, така че думата не е за вас.'],
    ['🧠','Мозъкът ви току-що направи повече упражнения от вас за цялата седмица.'],
    ['🍳','Английската закуска: яйца, бекон и боб. Българската: баница. Победителят е ясен.'],
    ['🐷','Прасето на английски казва „oink“. На български – „грух“. Ето го и първия ви превод на свинско.'],
    ['👑','Кралицата е учила английски цял живот. Вие сте на добър път – и без корона.'],
  ];
  const MOTIV=[
    ['💪','Всеки рунд е една тухла. Днес сложихте още една.'],
    ['🔥','<b>{streak}</b> подред! Точно така се прави навик.','streak'],
    ['📚','Вече знаете <b>{learned}</b> думи. В началото бяха нула.','learned'],
    ['🌱','Малко, но всеки ден – това бие „много, но веднъж месечно“.'],
    ['🏃','Не е нужно да сте бързи. Нужно е само да не спирате.'],
    ['🎯','Пет минути днес струват повече от един час „някой ден“.'],
    ['🗣️','Грешките значат, че опитвате. Който не греши, той и не говори.'],
    ['🧗','Трудното днес е лесното утре.'],
    ['⭐','Тази седмица научихте <b>{week}</b>. Браво!','week'],
    ['🚀','Английски не се научава за един ден. Но се учи всеки ден.'],
    ['🧩','Всяка дума е парче от пъзела. Картината вече започва да се вижда.'],
    ['🌍','Около милиард и половина души говорят английски. Скоро ще са с един повече.'],
    ['☕','Почивката също е част от ученето. Но и още един рунд е част 😉'],
    ['🏆','Сравнявайте се само с вчерашния си аз. Той знаеше по-малко от вас.'],
    ['🐢','Бавно, но сигурно – костенурката пак стигна първа.'],
    ['🔁','Повторението е майка на знанието. А „Преговор“ е бащата.'],
    ['💡','Да забравите дума е нормално. Затова „Преговор“ ви я връща точно навреме.'],
    ['🙌','Днес вече имате <b>{today}</b> отговора. Всеки един ви приближава.','today'],
  ];
  const plural=(n,one,many)=>n===1?`1 ${one}`:`${n} ${many}`;
  function numbers(){
    let wkN=0;try{const w=wk(tnum());wkN=Object.keys(S.lw||{}).filter(x=>{try{return wk(dnum(S.lw[x]))===w}catch(e){return false}}).length}catch(e){}
    return {streak:dayStreak(),learned:Object.values(S.w||{}).filter(x=>x>=2).length,week:wkN,today:S.days[today()]||0};
  }
  const okFor=(cond,n)=>!cond||(cond==='streak'?n.streak>=2:cond==='learned'?n.learned>=5:cond==='week'?n.week>=1:n.today>=5);
  function fill(t,n){return t.replace('{streak}',plural(n.streak,'ден','дни')).replace('{learned}',n.learned)
    .replace('{week}',plural(n.week,'нова дума','нови думи')).replace('{today}',n.today)}

  /* the same order for this learner, no repeats until a whole list has been seen */
  function seedOf(){let s=opt('btwSeed',0);if(!s){s=1+Math.floor(Math.random()*2e9);setOpt('btwSeed',s)}return s}
  function perm(n,seed){const a=[...Array(n).keys()];let x=seed;for(let i=n-1;i>0;i--){x=(x*1103515245+12345)%2147483648;const j=x%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
  function nextOf(kind,len,valid){
    const order=perm(len,seedOf()+kind.length*7919);let k=opt('btw_'+kind,0);
    for(let t=0;t<len;t++){const i=order[(k+t)%len];if(valid(i)){setOpt('btw_'+kind,k+t+1);return i}}
    return order[k%len];
  }
  const TIPS=Object.keys(TERM).filter(k=>TERM[k].x&&TERM[k].ex);
  const KINDS=['funny','tip','motiv'];

  function card(kind,swap){
    const n=numbers();
    const c=h('div',{class:'btw '+kind+(swap?' swap':' in'),role:'note'});
    if(kind==='tip'&&TIPS.length){
      const t=TERM[TIPS[nextOf('tip',TIPS.length,()=>true)]];
      const words=String(t.ex).split(/\s+/).filter(Boolean);
      c.append(h('span',{class:'bem','aria-hidden':'true'},'💡'),h('span',{class:'blab'},'Царски пищов'),
        h('div',{class:'btxt'},h('div',{class:'bterm'},t.en+' ',h('small',{class:'bgt'},t.bg)),h('span',{html:rich(t.x)})),
        h('div',{class:'bex',lang:'en'},words.map((w,i)=>{const s=h('span',{class:'w'},w);s.style.setProperty('--i',i);return s}),
          typeof spkBtn==='function'?spkBtn(t.ex):null),t.exb?h('small',{class:'bgt'},t.exb):null);
    }else{
      const list=kind==='motiv'?MOTIV:FUNNY;
      const [em,txt]=list[nextOf(kind,list.length,i=>okFor(list[i][2],n))];
      c.append(h('span',{class:'bem','aria-hidden':'true'},em),h('span',{class:'blab'},kind==='motiv'?'Мотивация':'Между другото'),
        h('div',{class:'btxt',html:fill(txt,n)}));
    }
    const foot=h('div',{class:'bfoot'},
      kind==='tip'?h('button',{type:'button',class:'bmore',onclick:()=>{S.tab='gram';save();renderTabs();renderPanel();try{scrollTo(0,0)}catch(e){}}},'Всички царски пищови →'):h('span'),
      h('button',{type:'button',class:'bnext','aria-label':'Покажи друго'},'↻ Още едно'));
    c.append(foot);
    foot.lastChild.addEventListener('click',()=>{const k=nextKind();const nc=card(k,true);c.replaceWith(nc)});
    return c;
  }
  function nextKind(){const i=opt('btwKind',0);setOpt('btwKind',i+1);return KINDS[i%KINDS.length]}

  function addCard(host){
    const dc=host&&host.querySelector('.done-card');if(!dc||dc.querySelector('.btw'))return;
    const c=card(nextKind(),false);
    const anchor=dc.querySelector('.dchips');
    if(anchor)anchor.after(c);else dc.querySelector('.big,.acc')?dc.querySelector('.acc,.big').after(c):dc.append(c);
  }
  const _rd=roundDone;roundDone=function(host){const r=_rd.apply(this,arguments);try{addCard(host)}catch(e){}return r};
  const _rdd=redoDone;redoDone=function(host){const r=_rdd.apply(this,arguments);try{addCard(host)}catch(e){}return r};
  window.__btwCard=card;
})();
;
/* ===== v9: offer a downloaded update with one tap ===== */
window.__offerUpdate=function(apply){
  if(document.querySelector('.updbar'))return;
  const bar=h('div',{class:'updbar',role:'status','aria-live':'polite'},
    h('span',{'aria-hidden':'true',style:'font-size:22px'},'✨'),
    h('span',{class:'ut'},h('b',null,'Има нова версия'),'Напредъкът ви се запазва.'),
    h('button',{type:'button',class:'ub',onclick:()=>{
      try{save();flush&&flush()}catch(e){}
      window.__updating=true;bar.querySelector('.ub').textContent='…';apply();
      setTimeout(()=>{if(!window.__reloaded){window.__reloaded=true;location.reload()}},4000);   // safety net
    }},'Обнови'),
    h('button',{type:'button',class:'ux','aria-label':'По-късно',onclick:()=>bar.remove()},'×'));
  document.body.append(bar);
};
;
(function(){
  if(typeof say!=='function')return;
  /* ---- the chosen voice goes first; the next one is still used for person B in dialogues ---- */
  const UKUS=v=>/^en[-_](GB|US)$/i.test(v.lang);
  function prefVoice(){if(TTS.v.some(UKUS))TTS.v=TTS.v.filter(UKUS);const n=opt('voice','');if(!n||!TTS.v.length)return;const i=TTS.v.findIndex(v=>v.name===n);if(i>0){const x=TTS.v.splice(i,1)[0];TTS.v.unshift(x)}}
  document.addEventListener('ttsvoices',prefVoice);prefVoice();
  /* ---- slow mode: word by word, a short pause between words and a longer one at commas and full stops ---- */
  const _say=say;
  say=function(text,o){
    o=o||{};prefVoice();
    if(!o.slow)return _say(text,o);
    if(!TTS.ok)return false;const t=ttsClean(text);if(!t)return false;
    ttsStop();const g=TTS.gen;const btn=o.btn||null;if(btn){btn.classList.add('on');TTS.btn=btn}
    const two=TTS.v.length>1;const v=TTS.v[o.voice&&two?1:0];
    const words=t.split(/\s+/).filter(Boolean);let k=0;
    const done=()=>{if(g!==TTS.gen)return;if(btn){btn.classList.remove('on');if(TTS.btn===btn)TTS.btn=null}o.onend&&o.onend()};
    const nx=()=>{if(g!==TTS.gen)return;if(k>=words.length){done();return}
      const w=words[k++];const u=new SpeechSynthesisUtterance(w.replace(/[.,!?;:…"”“()]+/g,'')||w);
      if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';
      u.rate=0.72;u.pitch=o.voice&&!two?1.35:1;
      const gap=/[.!?…]["”')]*$/.test(w)?800:/[,;:]$/.test(w)?550:330;
      let fired=false;const go=()=>{if(fired)return;fired=true;setTimeout(nx,gap)};
      u.onend=go;u.onerror=()=>{if(g===TTS.gen)go()};
      try{speechSynthesis.resume()}catch(e){}
      try{speechSynthesis.speak(u)}catch(e){done()}};
    setTimeout(nx,60);return true;
  };
  const nWords=t=>String(t||'').trim().split(/\s+/).filter(x=>/[A-Za-z]/.test(x)).length;
  function slowBtn(getText,o){
    const b=h('button',{class:'spk slw',type:'button','aria-label':'Чуй бавно, дума по дума',title:'Бавно'});
    b.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();if(b.classList.contains('on')){ttsStop();return}
      say(typeof getText==='function'?getText():getText,Object.assign({},o||{},{btn:b,slow:true}))});
    b.addEventListener('keydown',e=>e.stopPropagation());
    return b;
  }
  /* 🔊 + 🐢 for anything longer than one word */
  const _spk=spkBtn;
  spkBtn=function(getText,o){
    const b=_spk(getText,o);
    let t='';try{t=typeof getText==='function'?getText():getText}catch(e){}
    if(nWords(t)<2)return b;
    return h('span',{class:'spkw'},b,slowBtn(getText,o));
  };
  /* listening tasks: a "🐢 Бавно" button next to the big play button */
  if(typeof lPlayer==='function'){
    const _lp=lPlayer;
    lPlayer=function(q,getText,o){
      const api=_lp(q,getText,o);
      try{const boxes=q.querySelectorAll('.lbox');const box=boxes[boxes.length-1];
        if(box&&!box.querySelector('.lslow')){
          const s=h('button',{class:'lslow',type:'button','aria-label':'Чуй бавно, дума по дума'},'🐢 Бавно');
          s.addEventListener('click',e=>{e.stopPropagation();if(s.classList.contains('on')){ttsStop();return}
            say(getText(),Object.assign({},o||{},{btn:s,slow:true}))});
          box.append(s)}}catch(e){}
      return api;
    };
  }
  /* ---- Аз → Глас: choose the voice ---- */
  progLayer(function(p){
    if(!TTS.ok)return;
    const sel=h('select',{id:'voiceSel','aria-label':'Глас'});
    const fill=()=>{
      const cur=opt('voice','');prefVoice();const list=TTS.v.filter(UKUS);
      sel.replaceChildren(
        ...list.map(v=>{const acc=/GB/i.test(v.lang)?'🇬🇧 Британски':'🇺🇸 Американски';const g=/female|woman/i.test(v.name)?' · женски':/male|man\b/i.test(v.name)?' · мъжки':'';const nm=v.name.replace(/^(Google|Microsoft|Apple)\s+/,'').replace(/^English\s+(United Kingdom|United States)\s*/i,'');const o=h('option',{value:v.name},`${acc}${g}${nm?' · '+nm:''}`);if(v.name===cur)o.selected=true;return o}));
      if(!list.length)sel.append(h('option',{value:'',disabled:true},'Няма британски или американски глас на устройството'));
      if(!list.some(v=>v.name===cur)&&list[0])sel.value=list[0].name;
    };
    fill();document.addEventListener('ttsvoices',()=>{if(sel.isConnected)fill()});
    sel.addEventListener('change',()=>{setOpt('voice',sel.value);ttsLoad();prefVoice();say('Hello! Nice to meet you. How are you today?')});
    const test=h('button',{class:'btn alt',type:'button'},'▶ Пробвай');
    test.addEventListener('click',e=>say('Hello! Nice to meet you. How are you today?',{btn:e.currentTarget}));
    const slow=h('button',{class:'btn alt',type:'button'},'🐢 Бавно');
    slow.addEventListener('click',e=>say('Hello! Nice to meet you. How are you today?',{btn:e.currentTarget,slow:true}));
    const sec=h('section',{class:'sect'},h('h3',null,'Глас'),
      h('p',{class:'muted'},'Изберете британски или американски глас. Бутонът 🐢 до изреченията чете бавно, дума по дума.'),
      h('div',{class:'vpick'},sel,test,slow));
    const first=p.querySelector('.bksect')||p.querySelector('.rsect');
    p.insertBefore(sec,first||null);
  });
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const learnedN=()=>Object.values(S.w||{}).filter(x=>x>=2).length;

  /* ================= 3. comeback after 2+ missed days ================= */
  window.__comeback=function(){
    const t=today(),last=lastOf('today');
    if(last&&last.d===t)return false;                    // today's first round is already done
    const prev=Object.keys(S.days||{}).filter(d=>d<t&&S.days[d]>0).sort().pop();
    if(!prev)return false;                               // a brand-new learner is not "coming back"
    return tnum()-dnum(prev)>=3;                         // two or more empty days in between
  };

  /* ================= 5. "Без писане": never ask to type ================= */
  const _opt=opt;
  opt=function(k,d){if(k==='mixTy'&&_opt('noType',true))return false;return _opt(k,d)};
  const hideTypeSw=()=>{if(!opt('noType',true))return;const cb=document.getElementById('mixTy');if(cb){const l=cb.closest('label');if(l)l.remove()}};

  /* ================= 10. "Вече можете да кажете…" ================= */
  const MS=[25,50,100,150,200,300,400,500,600,700,800,900,1000,1100,1200,1300,1400,1500,1600,1700,NWORDS].filter((x,i,a)=>x<=NWORDS&&a.indexOf(x)===i);
  const FUN=new Set("a an the i you he she it we they me him her us them my your his its our their is am are was were be do does did not to of in on at and this that there here what who where how can 's n't 'm 're 'll".split(' '));
  const fillAll=t=>t.replace(/\{([^}]*)\}/g,(m,g)=>g.split(';')[0]).replace(/\s*—\s*/g,' ').replace(/\s+([,.!?])/g,'$1').replace(/\s+/g,' ').trim();
  const splitS=t=>(String(t).match(/[^.!?]+[.!?]+/g)||[]).map(x=>x.trim()).filter(Boolean);
  let BANK=null;
  function bank(){
    if(BANK)return BANK;const raw=[],seen=new Set();
    const add=(en,bg)=>{const E=splitS(en),B=splitS(bg);if(!E.length)return;
      const pairs=E.length===B.length?E.map((e,i)=>[e,B[i]]):E.length===1?[[E[0],bg]]:[];
      pairs.forEach(([e,b])=>{e=e.replace(/^[–—-]\s*/,'');b=String(b).replace(/^[–—-]\s*/,'');const n=e.split(/\s+/).length;if(n<3||n>9||seen.has(e)||/_{2,}|\{/.test(e)||/^(yes|no|oh|well|ok)\b/i.test(e)||b.length<8)return;seen.add(e);raw.push({en:e,bg:b})})};
    try{DATA.F.forEach(f=>{if(f[2]&&f[2].includes('___')&&f[3]&&f[5])add(f[2].replace('___',f[3]),f[5])})}catch(e){}
    try{DATA.TR.forEach(t=>{if(t[4]&&t[6])add(t[4],t[6])})}catch(e){}
    try{DATA.G.forEach(g=>g.x.forEach(x=>{if(x[1]&&x[2])add(fillAll(x[1]),x[2])}))}catch(e){}
    try{DATA.M.forEach(m=>{if(m[2]&&m[3])add(fillAll(m[2]),m[3])})}catch(e){}
    const toks=x=>{x=x.toLowerCase().replace(/’/g,"'").replace(/n't\b/g," n't").replace(/'(s|m|re|ll|ve|d)\b/g," '$1");return x.match(/[a-z]+|'[a-z]+|n't/g)||[]};
    raw.forEach(r=>r.t=toks(r.en));BANK=raw;return BANK;
  }
  function knownTok(tok,L){
    if(L.has(tok)||FUN.has(tok))return true;
    for(const [s,r] of [['ies','y'],['es',''],['s',''],['ed',''],['ed','e'],['d',''],['ing',''],['ing','e']])
      if(tok.endsWith(s)&&L.has(tok.slice(0,-s.length)+r))return true;
    return false;
  }
  /* three sentences the learner can now say; if there are too few, ones that need only one new word */
  function canSay(n){
    const L=new Set(Object.keys(S.w||{}).filter(w=>S.w[w]>=2).map(w=>w.toLowerCase()));
    const full=[],near=[];
    bank().forEach(r=>{let miss=[],lw=0;for(const t of r.t){if(knownTok(t,L)){if(!FUN.has(t))lw++}else miss.push(t)}
      if(!miss.length&&lw>=1)full.push(Object.assign({lw},r));else if(miss.length===1&&lw>=1)near.push(Object.assign({lw,miss:miss[0]},r))});
    const pick=(a,k)=>shuffle(a.sort((x,y)=>y.lw-x.lw).slice(0,30)).slice(0,k);
    const out=pick(full,n);if(out.length<n)out.push(...pick(near,n-out.length));return out;
  }
  const glossOf=w=>{const v=(byEn&&(byEn[w]||byEn[w.replace(/s$/,'')]))||null;return v&&v[0]?v[0].bg:''};
  function msCard(m,onMore){
    const ss=canSay(3);
    const next=MS.find(x=>x>learnedN());
    const list=h('ul',{class:'msl'},ss.map(r=>h('li',null,
      h('span',{class:'me',lang:'en'},r.en,typeof spkBtn==='function'?spkBtn(r.en):null),
      h('span',{class:'mb'},r.bg),
      r.miss?h('span',{class:'mnew'},`Почти! Нужна ви е само още една дума: ${r.miss}${glossOf(r.miss)?' = '+glossOf(r.miss):''}`):null)));
    return h('div',{class:'mscard'},
      h('div',{class:'msh'},h('span',{class:'mi','aria-hidden':'true'},'🗣️'),h('div',null,
        h('b',null,m?`${m} научени думи! Вече можете да кажете:`:'Вече можете да кажете:'),
        h('span',null,'Изречения само с думи, които вече знаете.'))),
      ss.length?list:h('p',{class:'msnext'},'Научете още няколко думи и тук ще се появят първите ви изречения.'),
      h('div',{class:'phbar'},onMore?h('button',{class:'btn alt',type:'button',onclick:onMore},'↻ Други изречения'):null,
        next?h('span',{class:'msnext'},`Следваща цел: ${next} думи (остават ${next-learnedN()})`):null));
  }
  /* which milestone is waiting to be shown */
  function msPending(){
    const n=learnedN();if(typeof S.msd!=='number'){S.msd=MS.filter(x=>x<=n).pop()||0;save();return 0}   // existing learners: start counting from now
    const m=MS.filter(x=>x<=n&&x>S.msd).pop();return m||0;
  }
  function msShow(host,before){
    const m=msPending();if(!m)return false;
    S.msd=m;save();
    const box=h('div',{style:'width:100%;display:flex;justify-content:center'});
    const draw=()=>box.replaceChildren(msCard(m,draw));draw();
    const ov=h('div',{class:'cleanov msov',role:'dialog','aria-label':'Вече можете да кажете'},h('div',{class:'cc'},box,h('button',{class:'btn rose',type:'button',onclick:()=>ov.remove()},'Супер!')));
    ov.addEventListener('click',e=>{if(e.target===ov)ov.remove()});setTimeout(()=>{if(!document.querySelector('.msov'))document.body.append(ov)},700);
    try{sfx('ding')}catch(e){}
    return true;
  }
  /* end of any round: the done card gets the milestone */
  new MutationObserver(ms=>{for(const mu of ms)for(const n of mu.addedNodes){if(n.nodeType!==1)continue;
    const c=n.matches('.done-card')?n:n.querySelector&&n.querySelector('.done-card');
    if(c&&!c.dataset.ms){c.dataset.ms='1';setTimeout(()=>{if(c.isConnected){const b=c.querySelector('.btn.huge')||c.querySelector('.btn');msShow(c,b||null)}},60)}}})
    .observe($p(),{childList:true,subtree:true});

  /* ================= 14. phrase packs ================= */
  const PH=[
    {id:'air',i:'✈️',t:'Летище',p:[
      ['Where is the check-in desk?','Къде е гишето за регистрация?'],['Here is my passport.','Ето паспорта ми.'],
      ['I have one suitcase.','Имам един куфар.'],['Can I have a window seat, please?','Може ли място до прозореца, моля?'],
      ['Which gate is it?','Кой изход е?'],['What time does boarding start?','В колко часа започва качването?'],
      ['My flight is delayed.','Полетът ми закъснява.'],['Where can I get my luggage?','Къде мога да си взема багажа?'],
      ['My suitcase is lost.','Куфарът ми е изгубен.'],['Where is the exit?','Къде е изходът?']]},
    {id:'hot',i:'🏨',t:'Хотел',p:[
      ['I have a reservation.','Имам резервация.'],['For three nights.','За три нощувки.'],
      ['Is breakfast included?','Закуската включена ли е?'],['What is the Wi-Fi password?','Каква е паролата за интернет?'],
      ['What time is check-out?','До колко часа трябва да освободя стаята?'],["The air conditioning doesn't work.",'Климатикът не работи.'],
      ['Can I have another towel, please?','Може ли още една кърпа, моля?'],['Can you call a taxi for me?','Можете ли да ми повикате такси?'],
      ['Can I leave my bags here?','Може ли да оставя багажа си тук?'],['The room is very nice, thank you.','Стаята е много хубава, благодаря.']]},
    {id:'res',i:'🍽️',t:'Ресторант',p:[
      ['A table for two, please.','Маса за двама, моля.'],['Can I see the menu, please?','Може ли менюто, моля?'],
      ['What do you recommend?','Какво препоръчвате?'],["I'd like the chicken, please.",'Бих искал(а) пилешкото, моля.'],
      ["I don't eat meat.",'Не ям месо.'],["I'm allergic to nuts.",'Алергичен/алергична съм към ядки.'],
      ['A glass of water, please.','Чаша вода, моля.'],['Excuse me, this is cold.','Извинете, това е студено.'],
      ['Can we have the bill, please?','Може ли сметката, моля?'],['Can I pay by card?','Мога ли да платя с карта?']]},
    {id:'shp',i:'🛍️',t:'Магазин',p:[
      ['How much is this?','Колко струва това?'],["I'm just looking, thank you.",'Само разглеждам, благодаря.'],
      ['Do you have this in a bigger size?','Имате ли това в по-голям размер?'],['Can I try it on?','Може ли да го пробвам?'],
      ['Where are the changing rooms?','Къде са пробните?'],["It's too expensive.",'Твърде скъпо е.'],
      ["I'll take it.",'Ще го взема.'],['Do you have a bag?','Имате ли торбичка?'],
      ['Can I have a receipt, please?','Може ли касова бележка, моля?'],['Can I return this?','Мога ли да върна това?']]},
    {id:'doc',i:'🩺',t:'Лекар и аптека',p:[
      ["I don't feel well.",'Не се чувствам добре.'],['I have a headache.','Боли ме главата.'],
      ['I have a fever.','Имам температура.'],['My stomach hurts.','Боли ме стомахът.'],
      ['I need a doctor.','Трябва ми лекар.'],["I'm allergic to penicillin.",'Алергичен/алергична съм към пеницилин.'],
      ['I take this medicine every day.','Пия това лекарство всеки ден.'],['How many times a day?','Колко пъти на ден?'],
      ['Do I need a prescription?','Трябва ли ми рецепта?'],['Where is the nearest pharmacy?','Къде е най-близката аптека?']]},
    {id:'way',i:'🚌',t:'Път и транспорт',p:[
      ['Excuse me, where is the train station?','Извинете, къде е гарата?'],['How do I get to the city centre?','Как да стигна до центъра?'],
      ['Is it far from here?','Далеч ли е оттук?'],['Go straight on, then turn left.','Вървете направо, после завийте наляво.'],
      ['A ticket to London, please.','Един билет до Лондон, моля.'],['A return ticket, please.','Билет за отиване и връщане, моля.'],
      ['Which bus goes to the airport?','Кой автобус отива до летището?'],['Does this train stop here?','Спира ли този влак тук?'],
      ['Where do I get off?','Къде да сляза?'],['Can you write it down, please?','Можете ли да ми го напишете, моля?']]},
    {id:'job',i:'💼',t:'Интервю за работа',p:[
      ['Nice to meet you.','Приятно ми е да се запознаем.'],["I'm here for the interview.",'Тук съм за интервюто.'],
      ['I have five years of experience.','Имам пет години опит.'],['I worked as a driver in Bulgaria.','Работих като шофьор в България.'],
      ["I'm hard-working and reliable.",'Работлив(а) съм и може да се разчита на мен.'],['I can start next week.','Мога да започна от следващата седмица.'],
      ['I can work at weekends.','Мога да работя и през уикенда.'],['What are the working hours?','Какво е работното време?'],
      ['How much is the pay?','Какво е заплащането?'],['Thank you for your time.','Благодаря ви за отделеното време.']]},
    {id:'sos',i:'🚨',t:'Спешни случаи',p:[
      ['Help!','Помощ!'],['Call an ambulance!','Повикайте линейка!'],
      ['Call the police!','Повикайте полиция!'],["There's been an accident.",'Станала е катастрофа.'],
      ["I've lost my wallet.",'Изгубих си портфейла.'],['My phone was stolen.','Откраднаха ми телефона.'],
      ["I'm lost.",'Изгубих се.'],['Do you speak Bulgarian?','Говорите ли български?'],
      ["I don't understand.",'Не разбирам.'],['Can you speak more slowly, please?','Можете ли да говорите по-бавно, моля?']]}
  ];
  window.PHRASES=PH;
  const pk=(P,i)=>P.id+'|'+i;
  const phN=(P,i)=>(S.ph&&S.ph[pk(P,i)])||0;
  const phLearned=P=>P.p.filter((_,i)=>phN(P,i)>=2).length;
  const phMark=(P,i,ok)=>{S.ph=S.ph||{};const k=pk(P,i);S.ph[k]=Math.max(-2,Math.min(4,(S.ph[k]||0)+(ok?1:-1)))};
  window.__phMark=(id,i,ok)=>{const P=PH.find(x=>x.id===id);if(P)phMark(P,i,ok)};
  const back=(label,fn)=>h('button',{type:'button',class:'backpill',onclick:fn},h('span',{'aria-hidden':'true'},'‹'),label);
  const goTop=()=>{try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  window.gPhr=function(p){
    p.append(...head('Фрази за всеки ден','Готови фрази за истински ситуации. Чуйте ги, после ги упражнете.',null));
    p.append(h('div',{class:'phgrid'},PH.map(P=>{const n=phLearned(P);
      return h('button',{type:'button',class:'phcard',onclick:()=>{p.replaceChildren(back('Всички фрази',()=>{p.replaceChildren();gPhr(p);goTop()}));phPack(p,P);goTop()}},
        h('span',{class:'pi','aria-hidden':'true'},P.i),h('b',null,P.t),
        h('span',{class:'ps'},n?`${n} от ${P.p.length} научени`:`${P.p.length} фрази`),
        h('div',{class:'prog'},h('i',{style:`width:${100*n/P.p.length}%`})))})));
  };
  function phPack(p,P){
    p.append(h('div',{class:'phhead'},h('span',{class:'pi','aria-hidden':'true'},P.i),h('div',null,h('h2',{style:'font-family:var(--f-display);font-weight:500;font-size:20px'},P.t),
      h('div',{class:'ps',style:'font-size:13px;color:var(--muted)'},`${phLearned(P)} от ${P.p.length} научени · натиснете 🔊 или 🐢, за да чуете`))));
    p.append(h('div',{class:'phbar'},h('button',{class:'btn rose',type:'button',onclick:()=>{p.replaceChildren(back(P.t,()=>{p.replaceChildren(back('Всички фрази',()=>{p.replaceChildren();gPhr(p);goTop()}));phPack(p,P);goTop()}));phQuiz(p,P);goTop()}},'▶ Упражнявай · 10 задачи')));
    p.append(h('ul',{class:'phlist'},P.p.map(([en,bg],i)=>h('li',null,
      h('span',{class:'dot'+(phN(P,i)>=2?' k2':phN(P,i)>0?' k1':'')}),
      h('span',{class:'pt'},h('b',{lang:'en'},en),h('span',null,bg)),
      typeof spkBtn==='function'?spkBtn(en):null))));
  }
  function phQuiz(p,P){
    const area=h('div',{style:'display:flex;flex-direction:column;gap:12px'});p.append(area);
    // weakest phrases first, then the rest
    const idx=shuffle(P.p.map((_,i)=>i)).sort((a,b)=>phN(P,a)-phN(P,b));
    const items=idx.slice(0,10).map((i,n)=>({i,k:n%3===0?'say':n%3===1?'hear':'build'}));
    let at=0,good=0;
    const nextQ=()=>{at++;draw()};
    function draw(){
      area.replaceChildren();
      if(at>=items.length){
        const pct=Math.round(100*good/items.length);try{logSession('phr',good,items.length,0)}catch(e){}
        area.append(h('div',{class:'done-card'},h('div',{class:'big'},pct+'%'),h('p',null,`${good} от ${items.length} верни · ${P.t}: ${phLearned(P)} от ${P.p.length} научени`),
          h('div',{class:'phbar',style:'justify-content:center'},
            h('button',{class:'btn rose huge',type:'button',onclick:()=>{at=0;good=0;items.splice(0,items.length,...shuffle(P.p.map((_,i)=>i)).sort((a,b)=>phN(P,a)-phN(P,b)).slice(0,10).map((i,n)=>({i,k:['say','hear','build'][n%3]})));draw();goTop()}},'Още веднъж'),
            h('button',{class:'btn alt',type:'button',onclick:()=>{p.replaceChildren();gPhr(p);goTop()}},'Други фрази'))));
        return;
      }
      const it=items[at],[en,bg]=P.p[it.i];
      area.append(h('div',{class:'bar'},h('span',null,`Задача ${at+1} / ${items.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*at/items.length}%`})),h('span',null,`Верни: ${good}`)));
      const q=h('div',{class:'q phq'});area.append(q);
      const done=(ok)=>{if(ok)good++;phMark(P,it.i,ok);rec(null,ok);save();
        q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?'Вярно!':'Ето как се казва:'),h('span',null,h('b',{lang:'en'},en),typeof spkBtn==='function'?spkBtn(en):null),h('span',null,bg)),
          h('button',{class:'btn rose',type:'button',onclick:nextQ},'Напред →'));
        if(ok)setTimeout(()=>{try{say(en)}catch(e){}},250);q.lastChild.focus({preventScroll:true})};
      const others=k=>shuffle(P.p.map((x,j)=>j).filter(j=>j!==it.i)).slice(0,k);
      if(it.k==='say'){
        q.append(h('span',{class:'lab'},'Какво ще кажете?'),h('div',{class:'ask'},`„${bg}"`));
        const pool=h('div',{class:'pool col'});
        shuffle([it.i,...others(2)]).forEach(j=>{const t=h('button',{class:'tile',type:'button',lang:'en'},P.p[j][0]);
          t.onclick=()=>{if(pool.dataset.x)return;pool.dataset.x=1;const ok=j===it.i;t.classList.add(ok?'ok':'bad');
            pool.querySelectorAll('.tile').forEach(x=>{x.disabled=true;if(x.textContent===en)x.classList.add('ok')});done(ok)};pool.append(t)});
        q.append(pool);
      }else if(it.k==='hear'){
        q.append(h('span',{class:'lab'},'Чуйте и изберете превода'));
        const pb=h('button',{class:'lplay',type:'button','aria-label':'Чуй отново'});pb.innerHTML=SPK_SVG;pb.onclick=()=>say(en,{btn:pb});
        const sl=h('button',{class:'lslow',type:'button'},'🐢 Бавно');sl.onclick=()=>say(en,{btn:sl,slow:true});
        q.append(h('div',{class:'lbox'},pb,sl));setTimeout(()=>{if(pb.isConnected)say(en,{btn:pb})},300);
        const pool=h('div',{class:'pool col'});
        shuffle([it.i,...others(2)]).forEach(j=>{const t=h('button',{class:'tile',type:'button'},P.p[j][1]);
          t.onclick=()=>{if(pool.dataset.x)return;pool.dataset.x=1;const ok=j===it.i;t.classList.add(ok?'ok':'bad');
            pool.querySelectorAll('.tile').forEach(x=>{x.disabled=true;if(x.textContent===bg)x.classList.add('ok')});done(ok)};pool.append(t)});
        q.append(pool);
      }else{
        q.append(h('span',{class:'lab'},'Подредете фразата'),h('div',{class:'ask'},`„${bg}"`));
        const words=en.replace(/[.!?]$/,'').split(' '),end=(en.match(/[.!?]$/)||[''])[0];
        const line=h('div',{class:'build'}),pool=h('div',{class:'pool'}),ph=h('span',{class:'bph'},'Докоснете думите отдолу');const pe=h('span',{class:'punct'},end);
        line.append(ph,pe);let fin=false;
        const upd=()=>{ph.hidden=line.querySelectorAll('.tile').length>0;if(!fin&&line.querySelectorAll('.tile').length===words.length)check()};
        shuffle(words.map((w,j)=>[w,j])).forEach(([w])=>{const t=h('button',{class:'tile',type:'button',lang:'en'},w);
          t.onclick=()=>{if(fin)return;if(t.parentNode===pool)line.insertBefore(t,pe);else pool.append(t);upd()};pool.append(t)});
        function check(){fin=true;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent).join(' ');const ok=got.toLowerCase()===words.join(' ').toLowerCase();
          line.classList.add(ok?'ok':'bad');line.querySelectorAll('.tile').forEach(x=>x.disabled=true);pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);done(ok)}
        const idk=h('button',{class:'btn idk',type:'button'},'Не знам');idk.onclick=()=>{if(fin)return;fin=true;idk.remove();line.classList.add('bad');pool.querySelectorAll('.tile').forEach(x=>x.disabled=true);done(false)};
        q.append(line,pool,idk);
      }
    }
    draw();
  }

  /* ================= Аз: "Лесно използване" + "Какво вече можете да кажете" ================= */
  progLayer(function(p){
    const easy=h('section',{class:'sect'},h('h3',null,'Лесно използване'),
      h('div',{class:'opts',style:'flex-direction:column;align-items:flex-start;gap:12px'},
        h('div',null,toggle('easySw','Лесен режим','easy',false,()=>{renderTabs();renderPanel()}),
          h('div',{class:'muted',style:'font-size:13px;margin:2px 0 0 22px'},'В „Упражнения" се показват само основните игри – без отделните упражнения от Смесена тренировка.')),
        h('div',null,toggle('noTypeSw','Без писане','noType',true,()=>renderPanel()),
          h('div',{class:'muted',style:'font-size:13px;margin:2px 0 0 22px'},'Избирате или подреждате блокчета. Пише се само в „Спрегни глагола" и едно кратко изречение в края на уроците по граматика – и там има бутон „С блокчета".'))));
    const sayBox=h('div',{style:'display:flex;justify-content:center'});
    const drawSay=()=>sayBox.replaceChildren(msCard(0,drawSay));
    const saySec=h('section',{class:'sect'},h('h3',null,'Какво вече можете да кажете'),sayBox);drawSay();
    const first=p.querySelector('.bksect')||p.querySelector('.rsect');
    p.insertBefore(easy,first||null);p.insertBefore(saySec,easy);
  });

  /* after every panel draw: remove the typing switch; on Днес show a waiting milestone */
  panelLayer({post(){hideTypeSw();
    if(S.tab==='phr'&&opt('easy',false)){const b=$p().querySelector(':scope > .backpill');if(b)b.remove()}
    if(S.tab==='today'&&!(S.run&&S.run.today)){const a=$p().querySelector('.today');const st=a&&a.querySelector('.tstart');if(st&&st.parentNode)msShow(st.parentNode,st)}
  }});
  try{renderTabs();hideTypeSw();msPending()}catch(e){}
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  /* every task knows its mistake key */
  const _so=specOf;
  specOf=function(k){const sp=_so(k);if(sp&&typeof sp==='object'&&!sp._k)sp._k=k;return sp};
  function keyOf(sp){
    if(!sp)return null;if(sp._k)return sp._k;
    switch(sp.k){
      case 'word':return sp.w;case 'fill':return '§F'+sp.i;case 'fam':return '§W'+sp.i+'|'+sp.j;case 'trans':return '§T'+sp.i;case 'multi':return '§M'+sp.i;
      case 'syn':return sp.x?'§Y'+sp.x.join('|'):null;case 'dlg':return DATA.G[sp.i]?'§G'+DATA.G[sp.i].id:null;
      case 'det':return '§K'+sp.c+'|'+sp.q;case 'tour':return '§O'+sp.c+'|'+sp.s;
    }return null;
  }
  const openMiss=()=>Object.keys(S.miss||{}).filter(k=>specOf(k));

  /* ================= D11: one line on why, when a mistake comes back ================= */
  const MCAT={prep:'предлозите (in, on, at…)',voc:'значението на думата в изречението',art:'членовете a / an / the',wf:'формата на думата',pron:'местоименията (I, me, my…)',
    aux:'спомагателните глаголи (do, does, is…)',past:'миналото време',modal:'модалните глаголи (can, must, should…)',comp:'сравненията (bigger, the biggest)',
    inf:'to + глагол или -ing',be:'глагола be (am / is / are)',pres:'сегашното време (-s при he / she / it)',det:'some / any / much / many',conj:'съюзите (and, but, because…)',
    freq:'мястото на always, often, never…',poss:'притежанието (my, mine, ’s)',qw:'въпросителните думи'};
  function hintText(sp){
    try{
      switch(sp.k){
        case 'word':{const w=sp.w;return `Думата започва с „${w[0]}…" и има ${w.replace(/\s/g,'').length} букви.`}
        case 'fill':{const f=DATA.F[sp.i];const tip=f[6]||'';if(tip&&!tip.toLowerCase().includes(String(f[3]).toLowerCase()))return tip;return `Преводът ще ви помогне: ${f[5]}`}
        case 'fam':{const it=DATA.W[sp.i].i[sp.j];return `Тук е нужно ${it[1]}.`}
        case 'trans':{const t=DATA.TR[sp.i];return t[7]||'Внимавайте с реда на думите и формата на глагола.'}
        case 'multi':{const m=DATA.M[sp.i];return m[4]||('Внимавайте с '+(MCAT[m[1]]||'граматиката')+'.')}
        case 'syn':return sp.x&&sp.x[3]==='ant'?'Търсите дума с противоположно значение.':'Търсите дума със същото значение.';
        case 'dlg':return 'Прочетете целия диалог, преди да изберете – отговорът зависи от смисъла.';
        case 'ln':return (typeof LNT==='object'&&LNT[sp.t])||'Слушайте внимателно числата.';
        case 'lm':return 'Двете думи звучат почти еднакво – слушайте гласната в средата.';
        case 'lp':case 'ld':case 'lf':return 'Натиснете 🐢 Бавно и слушайте дума по дума.';
        case 'det':return 'Прочетете отново досието – отговорът е в текста.';
        case 'tour':return 'Погледнете картата още веднъж, преди да отговорите.';
      }
    }catch(e){}
    return 'Не бързайте – този път ще стане.';
  }
  window.mistakeHint=function(sp,q){
    const k=keyOf(sp);if(!k||!S.miss||!S.miss[k])return;
    q.append(h('div',{class:'mhint'},h('b',null,'💡 Миналия път:'),h('span',null,hintText(sp))));
  };

  /* ================= counting fixes, the clean-up moment, the Sunday challenge ================= */
  const isSun=()=>new Date().getDay()===0;
  function wchState(){
    if(!isSun())return null;
    if(!S.wch||S.wch.d!==today()){const n=openMiss().length;S.wch={d:today(),T:Math.min(10,n),n:0,k:{},got:0};save()}
    return S.wch.T?S.wch:null;
  }
  const _sm=srMark;
  srMark=function(k,ok){
    const had=!!(S.miss&&S.miss[k]);const before=openMiss().length;
    const r=_sm.apply(this,arguments);
    if(had&&ok){
      const W=wchState();
      if(W&&!W.got&&!W.k[k]){W.k[k]=1;W.n++;if(W.n>=W.T){W.got=1;S.fzb=(+S.fzb||0)+1;
        setTimeout(()=>{try{toast('❄️ +1 замразяване! Неделното предизвикателство е изпълнено.');renderStats()}catch(e){}},700)}}
      if(!S.miss[k]){S.fixd=S.fixd||{};const t=today();S.fixd[t]=(S.fixd[t]||0)+1;
        const ks=Object.keys(S.fixd).sort();if(ks.length>60)ks.slice(0,ks.length-60).forEach(d=>delete S.fixd[d]);
        if(before>0&&openMiss().length===0)setTimeout(cleanParty,900)}
    }
    if(!ok){const n=openMiss().length;if(n>(S.mmax||0))S.mmax=n}
    return r;
  };
  function cleanParty(){
    if(document.querySelector('.cleanov'))return;
    const ov=h('div',{class:'cleanov',role:'dialog','aria-label':'Чисто'},h('div',{class:'cc'},h('span',{class:'cb','aria-hidden':'true'},'🧹'),
      h('h3',null,'Чисто!'),h('p',null,'Поправихте всички грешки. Браво!'),h('button',{class:'btn rose',type:'button',style:'margin-top:14px'},'Супер')));
    const close=()=>{ov.remove()};ov.addEventListener('click',close);document.body.append(ov);
    try{sfx('ding');buzz([20,40,20,40,60])}catch(e){}
    setTimeout(()=>{if(ov.isConnected)close()},4500);
    S.mmax=0;save();
  }
  const weekFixed=()=>{const w=wk(tnum());return Object.keys(S.fixd||{}).filter(d=>{try{return wk(dnum(d))===w}catch(e){return false}}).reduce((a,d)=>a+S.fixd[d],0)};

  /* start a short round of old mistakes (worst first, mixed a little) */
  function startMistakes(n){
    const ks=openMiss().sort((a,b)=>S.miss[b]-S.miss[a]);
    const pick=shuffle(ks.slice(0,Math.max(n,Math.min(ks.length,20)))).slice(0,n).map(specOf).filter(Boolean);
    if(!pick.length)return;
    S.tab='miss';save();renderTabs();renderPanel();
    const area=$p().querySelector('.mwrap');if(!area)return;
    try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}
    startQuiz(area,'miss',pick,renderPanel);
  }
  /* C7: the pile of mistakes that visibly empties */
  window.__wchCard=()=>wchCard();
  function pile(compact){
    const n=openMiss().length;const wf=weekFixed();
    if(!n&&!wf)return null;
    const max=Math.max(n,S.mmax||0,1);S.mmax=max;
    const shown=Math.min(40,max),red=Math.round(shown*n/max);
    const blocks=h('div',{class:'blocks','aria-hidden':'true'},Array.from({length:shown},(_,i)=>h('i',{class:i<red?'':'gone'})));
    if(!n)return h('div',{class:'mpile clean'},h('div',{class:'mph'},h('span',{class:'mpi','aria-hidden':'true'},'🧹'),
      h('div',{class:'mpt'},h('b',null,'Чисто! Няма грешки за поправяне.'),h('span',null,`Поправени тази седмица: ${wf}`))));
    return h('div',{class:'mpile'},h('div',{class:'mph'},h('span',{class:'mpi','aria-hidden':'true'},'🧺'),
      h('div',{class:'mpt'},h('b',null,n===1?'1 грешка чака поправка':`${n} грешки чакат поправка`),
        h('span',null,(wf?`Поправени тази седмица: ${wf}. `:'')+'Всяка се маха, като я решите вярно в два различни дни.')),
      compact?h('button',{class:'mpgo',type:'button',onclick:()=>startMistakes(Math.min(8,n))},'Поправи'):null),blocks);
  }
  /* C10: Sunday challenge */
  function wchCard(){
    const W=wchState();if(!W)return null;
    const left=Math.max(0,W.T-W.n);
    return h('div',{class:'wch'+(W.got?' done':'')},h('span',{class:'wi','aria-hidden':'true'},W.got?'✅':'🏆'),
      h('div',{class:'wt'},h('b',null,W.got?'Неделното предизвикателство е изпълнено!':'Неделно предизвикателство'),
        h('span',null,W.got?'Спечелихте ❄️ замразяване – то пази поредицата ви, ако пропуснете ден.':`Отговорете вярно на ${W.T} стари ${W.T===1?'грешка':'грешки'} днес и спечелете ❄️ замразяване. Остават ${left}.`),
        h('div',{class:'prog'},h('i',{style:`width:${100*Math.min(W.n,W.T)/W.T}%`}))),
      W.got?null:h('button',{type:'button',onclick:()=>startMistakes(Math.min(12,Math.max(W.T-W.n+2,6)))},'Започни'));
  }
  panelLayer({post(){
    try{
      if(S.tab==='today'&&!(S.run&&S.run.today)){
        const a=$p().querySelector('.today');if(!a)return;
        const anchor=a.querySelector('.tparts')||a.querySelector('.tstart');
        const extra=[wchCard(),pile(true)].filter(Boolean);
        if(anchor&&extra.length){let ref=anchor.nextSibling;if(ref&&ref.classList&&ref.classList.contains('tdone'))ref=ref.nextSibling;extra.forEach(x=>a.insertBefore(x,ref))}
      }else if(S.tab==='miss'&&!(S.run&&S.run.miss)){
        const area=$p().querySelector('.mwrap');if(!area)return;
        const extra=[wchCard(),pile(false)].filter(Boolean);extra.reverse().forEach(x=>area.prepend(x));
      }
    }catch(e){}
  }});
})();
;
(function(){
  /* the size in percent; older versions saved 'n' / 'l' / 'xl' */
  const MIN=50,MAX=150,STEP=10,OLD={n:100,l:120,xl:140};
  const size=()=>{const v=opt('tsize',100);const n=OLD[v]||Math.round(+v)||100;return Math.max(MIN,Math.min(MAX,n))};
  function applySize(){const v=size(),r=document.documentElement;
    if(v===100){r.removeAttribute('data-zoom');r.style.removeProperty('--tz')}else{r.setAttribute('data-zoom',v);r.style.setProperty('--tz',v/100)}
    /* the roomier phone layout for big sizes */
    if(v>=130)r.setAttribute('data-tsize','xl');else if(v>=120)r.setAttribute('data-tsize','l');else r.removeAttribute('data-tsize')}
  applySize();
  progLayer(function(p){
    const out=h('b',{class:'tzv','aria-live':'polite'});
    const mk=(sign,lb,d)=>h('button',{type:'button',class:'tzb','aria-label':lb,onclick:()=>set(size()+d)},sign);
    const minus=mk('−','По-малко',-STEP),plus=mk('+','По-голямо',STEP);
    const back=h('button',{type:'button',class:'linkbtn tzr',onclick:()=>set(100)},'Върни на 100%');
    const row=h('div',{class:'tzrow',role:'group','aria-label':'Размер на текста'},minus,out,plus);
    const show=()=>{const v=size();out.textContent=v+'%';minus.disabled=v<=MIN;plus.disabled=v>=MAX;back.style.visibility=v===100?'hidden':''};
    function set(v){
      const top=()=>row.getBoundingClientRect().top,y=top(),box=row.closest('.setdb'),dr=row.closest('.setdrawer'),hh=dr?dr.getBoundingClientRect().height:0;
      setOpt('tsize',Math.max(MIN,Math.min(MAX,v)));applySize();show();
      /* the buttons stay under the finger while everything around them changes size: the drawer keeps its height,
         the list scrolls, and where it cannot scroll any more an empty strip makes up the rest */
      if(box&&dr){const z=pageZoom();dr.style.minHeight=hh/z+'px';box.style.paddingTop=box.style.paddingBottom='';
        box.scrollTop+=(top()-y)/z;
        const d=(y-top())/z,pad=k=>parseFloat(getComputedStyle(box)[k])||0;
        if(d>.5)box.style.paddingTop=pad('paddingTop')+d+'px';
        else if(d<-.5){box.style.paddingBottom=pad('paddingBottom')-d+box.clientHeight+'px';box.scrollTop+=(top()-y)/z}}
      try{dispatchEvent(new Event('resize'))}catch(e){}
    }
    show();
    const sec=h('section',{class:'sect',id:'tsizeSec'},h('h3',null,'Размер на текста'),
      h('p',{class:'muted'},'Уголемява или смалява всичко в програмата – текста, бутоните, блокчетата и картите.'),row,back);
    const ph=p.querySelector('.phead');let ref=ph?ph.nextSibling:p.firstChild;
    while(ref&&ref.classList&&ref.classList.contains('how'))ref=ref.nextSibling;
    p.insertBefore(sec,ref||null);
  });
})();
;
/* v21: a Днес round saved by an older version may still hold Детектив / Турист tasks – drop the ones not answered yet */
(function(){try{
  const R=S.run&&S.run.today;if(!R||R.kind!=='quiz'||!Array.isArray(R.items))return;
  const items=[],res=[];let cut=0;
  R.items.forEach((sp,i)=>{const done=R.res[i]!=null;if(!done&&sp&&(sp.k==='det'||sp.k==='tour')){cut++;return}items.push(sp);if(done)res[items.length-1]=R.res[i]});
  if(!cut)return;
  if(!items.length){delete S.run.today}else{R.items=items;R.res=res}
  save();if(S.tab==='today')renderAll();
}catch(e){}})();
;
(function(){const mark=()=>{try{document.body.dataset.tab=S.tab}catch(e){}};
  panelLayer({post(){mark()}});mark();})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const learnedN=()=>Object.values(S.w||{}).filter(x=>x>=2).length;
  const goTab=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const dayN=()=>{try{return dayStreak()}catch(e){return 0}};
  const fmt=n=>Number(n||0).toLocaleString('bg-BG');
  /* ---------------- 7. ranks ---------------- */
  const RANKS=[[0,'🌭','Сурова наденица'],[600,'🧆','Кюфтенце'],[1800,'🥗','Шопска салата'],[4500,'🥟','Баничка'],[9000,'🍖','Кебапче на скара'],
    [16500,'🫔','Сарми'],[27000,'🥘','Мусака'],[42000,'🥃','Ракиен майстор'],[63000,'🍗','Агнешко чеверме'],[90000,'🎩','Лорд на Лондон']];   // ×3 – outfits take longer to earn
  const rankIx=()=>{let i=0;RANKS.forEach((r,j)=>{if((S.xp||0)>=r[0])i=j});return i};
  const OUTFIT=['','','🌹 мускалче с розово масло','','📌 значка с британското знаме','','☂️ лондонски чадър','🎩 бомбе','','✨ златен блясък и монокъл'];
  /* ---------------- 6. Бай Ганьо ---------------- */
/* Бай Ганьо – mood: happy | proud | sleepy | sad | wow ; lvl: rank index 0..9 (outfits) */
function baiSVG(mood,lvl){
  mood=mood||'happy';lvl=lvl||0;
  const skin='#F1C3A0',skinD='#E2A07D',hair='#2A211D',coat='#6B4A33',coatD='#553A28';
  const bowler=lvl>=7,flask=lvl>=2,pin=lvl>=4,umb=lvl>=6,gold=lvl>=9;
  const openEye=(cx)=>`<ellipse cx="${cx}" cy="66" rx="3.6" ry="4.2" fill="#2A211D"/><circle cx="${cx+1.3}" cy="64.6" r="1.2" fill="#fff"/>`;
  const arcEye=(cx,down)=>`<path d="M${cx-5} ${down?67:67} Q${cx} ${down?70:61} ${cx+5} 67" stroke="#2A211D" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  let eL,eR,mouth,brows,fx='';
  brows=`<path d="M38 57 Q47 51 55 56" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M65 56 Q73 51 82 57" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  eL=openEye(48);eR=openEye(72);
  mouth=`<path d="M52 94 Q60 101 68 94" stroke="#8A3B2E" stroke-width="2.6" fill="#B5473A" stroke-linecap="round"/>`;
  if(mood==='proud'){eL=arcEye(48);eR=arcEye(72);mouth=`<path d="M50 93 Q60 105 70 93 Z" fill="#B5473A" stroke="#8A3B2E" stroke-width="2"/><path d="M53 94 L67 94" stroke="#fff" stroke-width="2.4"/>`;
    fx=`<g class="b-spk" fill="#F5C542"><path d="M92 40 l2 5 5 2 -5 2 -2 5 -2-5 -5-2 5-2z"/><path d="M24 46 l1.5 3.5 3.5 1.5 -3.5 1.5 -1.5 3.5 -1.5-3.5 -3.5-1.5 3.5-1.5z"/></g>`}
  else if(mood==='laugh'){eL=arcEye(48);eR=arcEye(72);brows=`<path d="M38 54 Q47 48 55 53" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M65 53 Q73 48 82 54" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    mouth=`<path d="M48 92 Q60 110 72 92 Z" fill="#8A3B2E"/><path d="M52 93 L68 93" stroke="#fff" stroke-width="3"/><ellipse cx="60" cy="101" rx="5" ry="3" fill="#E06A6A"/>`;
    fx=`<g class="b-ha" font-family="Arial,sans-serif" font-weight="800" fill="#C2410C"><text x="90" y="40" font-size="12">ха</text><text x="10" y="48" font-size="10">ха</text></g>`}
  else if(mood==='sleepy'){eL=arcEye(48,1);eR=arcEye(72,1);mouth=`<ellipse cx="60" cy="96" rx="3.5" ry="2.6" fill="#8A3B2E"/>`;
    fx=`<g class="b-z" font-family="Arial,sans-serif" font-weight="700" fill="#7A8AA0"><text x="88" y="44" font-size="13">z</text><text x="96" y="33" font-size="10">z</text><text x="102" y="24" font-size="8">z</text></g>`}
  else if(mood==='sad'){brows=`<path d="M39 54 Q47 58 55 58" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M65 58 Q73 58 81 54" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    mouth=`<path d="M53 99 Q60 93 67 99" stroke="#8A3B2E" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
    fx=`<path class="b-tear" d="M40 72 q-3 6 0 8 q3 -2 0 -8z" fill="#7FB8E8"/>`}
  else if(mood==='wow'){eL=`<circle cx="48" cy="66" r="4.6" fill="#fff" stroke="#2A211D" stroke-width="2"/><circle cx="48" cy="66" r="2.2" fill="#2A211D"/>`;eR=`<circle cx="72" cy="66" r="4.6" fill="#fff" stroke="#2A211D" stroke-width="2"/><circle cx="72" cy="66" r="2.2" fill="#2A211D"/>`;
    brows=`<path d="M38 53 Q47 47 55 52" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M65 52 Q73 47 82 53" stroke="${hair}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
    mouth=`<ellipse cx="60" cy="97" rx="4.5" ry="5" fill="#8A3B2E"/>`}
  const kalpak=`<g><path d="M30 50 Q28 26 40 16 Q60 4 80 16 Q92 26 90 50 Z" fill="${hair}"/>
     <path d="M30 50 Q60 42 90 50 L90 54 Q60 47 30 54 Z" fill="#1C1614"/>
     ${[34,42,50,58,66,74,82].map((x,i)=>`<circle cx="${x}" cy="${16+Math.abs(3-i)*3.2}" r="5" fill="${hair}"/>`).join('')}
     <path d="M42 22 Q50 16 58 18" stroke="#4A3C35" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M62 26 Q70 22 77 25" stroke="#4A3C35" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  const bowl=`<g><ellipse cx="60" cy="49" rx="38" ry="7" fill="#1E1E24"/><path d="M34 49 Q33 22 60 20 Q87 22 86 49 Z" fill="#26262E"/><path d="M35 44 Q60 38 85 44 L85 48 Q60 42 35 48Z" fill="#8B1E2D"/><path d="M44 28 Q52 23 62 24" stroke="#4A4A56" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
  return `<svg class="bai m-${mood}" viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Бай Ганьо" overflow="visible">
  ${gold?`<defs><radialGradient id="bgGold" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE27A" stop-opacity=".9"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs><circle class="b-glow" cx="60" cy="70" r="60" fill="url(#bgGold)"/>`:''}
  ${umb?`<g class="b-umb"><path d="M16 60 L16 112 Q16 118 21 118 Q25 118 25 114" stroke="#3A2A20" stroke-width="3" fill="none" stroke-linecap="round"/>
     <path d="M-2 62 Q16 36 34 62 Q29 58 25 62 Q20 57 16 62 Q11 57 7 62 Q3 58 -2 62Z" fill="#20242C"/><path d="M16 38 V34" stroke="#3A2A20" stroke-width="2.5" stroke-linecap="round"/></g>`:''}
  <g class="b-body">
  <path d="M14 132 Q16 104 42 100 L78 100 Q104 104 106 132 Z" fill="${coat}"/>
  <path d="M42 100 L60 122 L78 100 Z" fill="#F4F0E8"/><path d="M52 100 L60 112 L68 100" fill="none" stroke="${coatD}" stroke-width="2"/>
  <path d="M42 100 L52 132 L38 132 L30 104Z" fill="${coatD}"/><path d="M78 100 L68 132 L82 132 L90 104Z" fill="${coatD}"/>
  <circle cx="60" cy="126" r="2.3" fill="#3A2A20"/>
  ${pin?`<g transform="translate(80 110)"><rect x="-6" y="-4" width="12" height="8" rx="1.5" fill="#1F3A8A"/><path d="M-6 -4 L6 4 M6 -4 L-6 4" stroke="#fff" stroke-width="2"/><path d="M0 -4 V4 M-6 0 H6" stroke="#fff" stroke-width="3"/><path d="M0 -4 V4 M-6 0 H6" stroke="#C8102E" stroke-width="1.6"/></g>`:''}
  <g class="b-head">
  <ellipse cx="29" cy="70" rx="5.5" ry="8" fill="${skinD}"/><ellipse cx="91" cy="70" rx="5.5" ry="8" fill="${skinD}"/>
  <ellipse cx="60" cy="70" rx="31" ry="33" fill="${skin}"/>
  <path d="M33 80 Q36 98 60 103 Q84 98 87 80 Q80 92 60 94 Q40 92 33 80Z" fill="${skinD}" opacity=".35"/>
  <circle class="b-cheek" cx="40" cy="80" r="6" fill="#F08A8A" opacity=".45"/><circle class="b-cheek" cx="80" cy="80" r="6" fill="#F08A8A" opacity=".45"/>
  <g class="b-brows">${brows}</g>
  <g class="b-eye b-eyeL">${eL}</g><g class="b-eye b-eyeR">${eR}</g>
  ${gold?`<circle cx="72" cy="66" r="7.5" fill="none" stroke="#C9A227" stroke-width="2"/><path d="M79 68 Q86 80 84 96" stroke="#C9A227" stroke-width="1.2" fill="none"/>`:''}
  <ellipse cx="60" cy="77" rx="7.5" ry="6.5" fill="${skinD}"/><ellipse cx="58" cy="75" rx="2.4" ry="1.8" fill="#fff" opacity=".45"/>
  <g class="b-mouth">${mouth}</g>
  <g class="b-must">
   <path class="b-mL" d="M60 82 Q52 77 42 81 Q32 86 25 82 Q19 79 21 73 Q22 70 25 71 Q23 77 30 78 Q38 78 44 76 Q53 73 60 77 Z" fill="${hair}"/>
   <path class="b-mR" d="M60 82 Q68 77 78 81 Q88 86 95 82 Q101 79 99 73 Q98 70 95 71 Q97 77 90 78 Q82 78 76 76 Q67 73 60 77 Z" fill="${hair}"/>
   <path d="M60 84 Q50 89 40 86 Q47 91 60 87 Q73 91 80 86 Q70 89 60 84Z" fill="${hair}"/>
   <path d="M44 78 Q52 76 58 79" stroke="#4A3C35" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M62 79 Q68 76 76 78" stroke="#4A3C35" stroke-width="1.6" fill="none" stroke-linecap="round"/>
  </g>
  <g class="b-hat">${bowler?bowl:kalpak}</g>
  </g>
  ${flask?`<g class="b-flask"><g transform="translate(96 104) rotate(14)"><rect x="-4" y="-16" width="8" height="5" rx="1.5" fill="#C9A227"/><path d="M-7 -11 Q-9 6 0 8 Q9 6 7 -11Z" fill="#F7C6D9" stroke="#C94F7C" stroke-width="1.5"/><circle cx="0" cy="-1" r="3.2" fill="#E0457B"/><path d="M-2 -1 Q0 -4 2 -1" stroke="#fff" stroke-width=".9" fill="none"/></g>
     <ellipse cx="96" cy="112" rx="7" ry="5" fill="${skin}"/></g>`:''}
  </g>
  <g class="b-fx">${fx}</g>
  </svg>`;
}


  const LINES={
    start:['Е, айде, бе! Днес още нищо не сме учили.','Пет минутки само, бе! Кой ще ни види?','Аз по Европа ходих – там всички говорят английски. Хайде и ние!','Хайде, че англичаните няма да ни чакат!','Едно рундче, а после кафенце. Става ли?'],
    going:['Тъй, тъй! Вече ги разбираме тия англичани.','Браво бе! Още малко и сме готови за Лондон.','Виж го ти, учено! Продължавай, продължавай!','Хубаво върви! Аз, ако щеш, и тъй бих учил.'],
    done:['Ха така! Днес сме за пример на цяла Европа!','Кажи сега – кой е най-учен? Ний сме!','Целта е изпълнена! Заслужихме по една баничка.','Днес работихме като истински джентълмени!'],
    streak:['{n} дни подред, бе! Като истински лорд!','{n} дни без почивка! Англичаните да се учат от нас!'],
    back:['Къде се изгуби, бе? Хайде, леко-леко.','Липсваше ми, бе! Почваме тихо и кротко.'],
    night:['Късничко е… едно рундче и лягаме.','Нощна смяна, а? Хайде, едно кратко!']};
  const JOKES=['– Колко езика знаеш, бай Ганьо?\n– Три: български, английски и ръкомахане.',
    'Бай Ганьо в Лондон: „Do you speak Bulgarian?" – „No." – „Е, нищо, и аз английски не спийкам много, ама се разбираме!"',
    'Бай Ганьо поръчва: „One coffee, please!" Сервитьорът носи кафе. „Видя ли? Английският работи!"',
    'Англичаните казват „It\'s raining cats and dogs". Бай Ганьо взе чадър и торба – за всеки случай.',
    'Бай Ганьо научи думата „queue" (опашка): „Пет букви, а се чува само първата! Тия хора пестят!"',
    '– Защо учиш английски, бай Ганьо?\n– За да се пазаря в Лондон на техния език!',
    'Бай Ганьо в магазина: „How much?" – „Ten pounds." – „Ten? А ако взема две, ще стане five, нали?"',
    '„Breakfast" значи „прекъсвам поста". Бай Ганьо: „Аз всяка сутрин прекъсвам по нещо – значи закусвам като англичанин!"',
    'Бай Ганьо на летището: „Where is the gate?" – „Gate 5." – „Ами пет! И у нас толкова има в селото!"',
    'Бай Ганьо: „Weather и whether звучат еднакво. Затова англичаните все говорят за времето – да не сбъркат!"'];
  function mood(){
    const d=S.days&&S.days[today()]||0,g=S.goal||100,hr=new Date().getHours();
    if(window.__comeback&&window.__comeback())return ['sad','back'];
    if(d>=g)return ['proud','done'];
    if(d>0)return [dayN()>=5?'proud':'happy',dayN()>=5?'streak':'going'];
    if(hr>=22||hr<5)return ['sleepy','night'];
    return ['happy','start'];
  }
  const RMx=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pickLine=(k)=>{const a=LINES[k];let t=a[Math.floor(Math.random()*a.length)];return t.replace('{n}',dayN())};
  function rankBar(){
    const i=rankIx(),R=RANKS[i],N=RANKS[i+1];
    const pct=N?Math.min(100,100*((S.xp||0)-R[0])/(N[0]-R[0])):100;
    return h('div',{class:'rkb'},h('div',{class:'rkt'},h('b',null,R[1]+' '+R[2]),h('span',null,N?`${fmt(N[0]-(S.xp||0))} т. до „${N[2]}"`:'Най-високият чин!')),
      h('div',{class:'prog'},h('i',{style:`width:${pct}%`})));
  }
  function baiCard(){
    const [m,k]=mood();
    const fig=h('button',{type:'button',class:'baifig','aria-label':'Бай Ганьо – натиснете за нова реплика',html:baiSVG(m,rankIx())});
    const say=h('div',{class:'baisay'},pickLine(k));
    const RX=['r-wink','r-hat','r-twirl','r-shake','r-jump','r-brows'];let rxLast='';
    const react=(cls,ms)=>{fig.classList.remove(...RX,'talk');void fig.offsetWidth;fig.classList.add(cls);clearTimeout(fig._r);fig._r=setTimeout(()=>fig.classList.remove(cls),ms||1100)};
    const talk=()=>{fig.classList.remove('talk');void fig.offsetWidth;fig.classList.add('talk');clearTimeout(fig._t);fig._t=setTimeout(()=>fig.classList.remove('talk'),1400)};
    fig.addEventListener('click',()=>{
      let r;do{r=RX[Math.floor(Math.random()*RX.length)]}while(r===rxLast);rxLast=r;
      if(Math.random()<.35){fig.innerHTML=baiSVG('laugh',rankIx());setTimeout(()=>{if(fig.isConnected)fig.innerHTML=baiSVG(m,rankIx())},1600)}
      react(r);say.textContent=pickLine(k);say.classList.remove('pop2');void say.offsetWidth;say.classList.add('pop2');setTimeout(talk,120);try{buzz(10)}catch(e){}});
    setTimeout(talk,400);
    /* now and then he does something on his own */
    const idle=()=>{if(!fig.isConnected)return;if(!document.hidden&&!RMx())react(RX[Math.floor(Math.random()*RX.length)]);fig._i=setTimeout(idle,6000+Math.random()*5000)};
    fig._i=setTimeout(idle,4000+Math.random()*3000);
    return h('div',{class:'baicard'},fig,h('div',{class:'baitx'},h('span',{class:'bainm'},'Бай Ганьо'),say,rankBar(),
      h('button',{type:'button',class:'baialb',onclick:()=>goTab('album')},'🎖️ Колекция ',h('b',null,`${stCount()}/${STK.length}`))));
  }
  /* ---------------- 3. combo + x2 ---------------- */
  let combo=0;
  const pill=h('div',{class:'combo','aria-live':'polite'});document.body.append(pill);
  const mult=()=>combo>=10?5:combo>=6?3:combo>=3?2:1;
  function showPill(broke){
    const m=mult();
    if(broke){pill.className='combo show broke';pill.textContent='💥 Комбото падна';clearTimeout(pill._t);pill._t=setTimeout(()=>pill.className='combo',1300);return}
    if(m<2&&!(S.x2n>0)){pill.className='combo';return}
    pill.replaceChildren(...[m>=2?h('span',{class:'cf'},'🔥'):null,m>=2?h('b',null,'×'+m):null,m>=2?h('span',null,` ${combo} подред`):null,S.x2n>0?h('span',{class:'cx'},`🎁 ×2 · ${S.x2n}`):null].filter(Boolean));
    pill.className='combo show m'+m;void pill.offsetWidth;pill.classList.add('pop');
    clearTimeout(pill._t);pill._t=setTimeout(()=>pill.classList.remove('pop'),300);
  }
  const inTask=()=>!!$p().querySelector('.q,.fcard,.blz');
  document.addEventListener('click',()=>{if(!inTask())pill.className='combo'},true);
  /* ---------------- 9. daily quests ---------------- */
  const QP={row5:['5️⃣','5 верни отговора подред',5],row10:['🔟','10 верни отговора подред',10],ok30:['🎯','30 верни отговора днес',30],
    today1:['🏠','Завършете днешната сесия в Днес',1],phr1:['🧳','Изиграйте рунд с фрази',1],fix2:['🧹','Поправете 2 стари грешки',2],
    blitz1:['⚡','Изиграйте Match Madness',1],cards10:['🃏','Прегледайте 10 флашкарти',10],new3:['✨','Научете 3 нови думи',3],combo3:['🌶️','Стигнете комбо ×3',1]};
  const QGO={phr1:()=>goTab('phr'),blitz1:()=>goTab('blitz'),cards10:()=>{setOpt('vMode','cards');goTab('vocab')},fix2:()=>goTab('miss')};
  function rng(seed){let x=seed%2147483647||7;return()=>(x=x*16807%2147483647)/2147483647}
  function dq(){
    const t=today();
    if(!S.dq||S.dq.d!==t){
      const r=rng(tnum()*31+7);let pool=Object.keys(QP).filter(k=>k!=='fix2'||Object.keys(S.miss||{}).length>=2);
      const ids=[];while(ids.length<3&&pool.length){const k=pool.splice(Math.floor(r()*pool.length),1)[0];if(k==='row10'&&ids.includes('row5')||k==='row5'&&ids.includes('row10'))continue;ids.push(k)}
      S.dq={d:t,ids,c:{ok:0,rowmax:0,fix:0,cards:0,today:0,phr:0,blitz:0,combo3:0},crown:0};save();
    }
    return S.dq;
  }
  const lwToday=()=>Object.keys(S.lw||{}).filter(x=>S.lw[x]===today()).length;
  function qVal(id){const c=dq().c;return {row5:c.rowmax,row10:c.rowmax,ok30:c.ok,today1:c.today,phr1:c.phr,fix2:c.fix,blitz1:c.blitz,cards10:c.cards,new3:lwToday(),combo3:c.combo3}[id]||0}
  function checkQuests(){
    const Q=dq();if(Q.crown)return;
    if(Q.ids.every(id=>qVal(id)>=QP[id][2])){Q.crown=1;S.crowns=(S.crowns||0)+1;save();
      setTimeout(()=>{try{toast('👑 Всички задачи за деня са изпълнени! Корона №'+S.crowns);sfx('ding')}catch(e){}},500)}
  }
  window.__questCard=()=>questCard();
  function questCard(){
    const Q=dq();
    return h('div',{class:'quests'+(Q.crown?' crown':'')},h('div',{class:'qh'},h('b',null,Q.crown?'👑 Задачите за деня са изпълнени!':'Задачи за деня'),h('span',null,`👑 ${S.crowns||0}`)),
      ...Q.ids.map(id=>{const [ic,tx,n]=QP[id];const v=Math.min(n,qVal(id)),ok=v>=n;
        return h('div',{class:'qr'+(ok?' ok':'')},h('span',{class:'qi'},ok?'✔️':ic),h('span',{class:'qt'},tx,n>1?h('small',null,` ${v}/${n}`):null),
          !ok&&QGO[id]?h('button',{type:'button',class:'qgo',onclick:QGO[id]},'Иди'):null)}));
  }
  /* ---------------- 4. stickers ---------------- */
  const fixTot=()=>S.fixTot||0;
  const pfull=()=>{try{return (window.PHRASES||[]).some(P=>P.p.every((_,i)=>((S.ph||{})[P.id+'|'+i]||0)>=2))}catch(e){return false}};
  const STK=[
    ['pig','🐷','Прасенце на шиш','Първи рунд в Днес',()=>(S.tdN||0)>=1],['shop','🥗','Шопска салата','25 научени думи',()=>learnedN()>=25],
    ['cheese','🧀','Бяло сирене','50 научени думи',()=>learnedN()>=50],['rakia','🥃','Ракийка','3 дни подред',()=>dayN()>=3||(S.bestDays||0)>=3],
    ['rose','🌹','Розово масло','7 дни подред',()=>(S.bestDays||0)>=7],['tomato','🍅','Розов домат','100 научени думи',()=>learnedN()>=100],
    ['banica','🥟','Баница','Всички „Първите 100"',()=>{try{return f100Done()}catch(e){return false}}],['kebap','🍖','Кебапче','200 научени думи',()=>learnedN()>=200],
    ['lyut','🫑','Лютеница','300 научени думи',()=>learnedN()>=300],['musala','🏔️','Мусала','500 научени думи',()=>learnedN()>=500],
    ['sea','🌊','Черно море','30 дни подред',()=>(S.bestDays||0)>=30],['horo','💃','Хоро','Комбо ×5',()=>(S.comboBest||0)>=10],
    ['blitz','⚡','Светкавица','15 двойки в Match Madness',()=>(S.blitzBest||0)>=15],['runner','🏃','Бегач','25 двойки в Match Madness',()=>(S.blitzBest||0)>=25],
    ['crown','👑','Корона','3 пъти всички задачи за деня',()=>(S.crowns||0)>=3],['broom','🧹','Метла','10 поправени грешки',()=>fixTot()>=10],
    ['case','🧳','Куфар','Цял пакет фрази',pfull],['tea','☕','Чай в пет','1 000 точки',()=>(S.xp||0)>=1000],
    ['bus','🚌','Червен автобус','5 000 точки',()=>(S.xp||0)>=5000],['ben','🕰️','Биг Бен','800 научени думи',()=>learnedN()>=800],
    ['guard','💂','Гвардеец','1 000 научени думи',()=>learnedN()>=1000],['eye','🎡','Лондонско око','20 рунда в Днес',()=>(S.tdN||0)>=20],
    ['bowler','🎩','Бомбе','Чин „Ракиен майстор"',()=>rankIx()>=7],['flag','🇬🇧','Британско знаме','Всички '+NWORDS+' думи',()=>learnedN()>=NWORDS],
    ['fish','🐟','Риба с картофки','Само от сандъчето',null],['umb','🌂','Чадър','Само от сандъчето',null],['pretzel','🥨','Геврек','Само от сандъчето',null],
    ['honey','🍯','Мед','Само от сандъчето',null],['hedge','🦔','Таралеж','Само от сандъчето',null]];
  const stCount=()=>STK.filter(x=>S.stk&&S.stk[x[0]]).length;
  function giveSticker(id,quiet){S.stk=S.stk||{};if(S.stk[id])return false;S.stk[id]=today();save();
    const x=STK.find(z=>z[0]===id);if(!quiet&&x)setTimeout(()=>{try{toast(`🎖️ Нов стикер: ${x[1]} ${x[2]}`)}catch(e){}},300);return true}
  function checkStickers(quiet){S.stk=S.stk||{};STK.forEach(x=>{if(x[4]&&!S.stk[x[0]]){let ok=false;try{ok=x[4]()}catch(e){}if(ok)giveSticker(x[0],quiet)}})}
  /* rank-ups */
  function checkRank(){
    const i=rankIx();if(typeof S.rank!=='number'||S.rank>i){S.rank=i;save();return}
    if(i>S.rank){S.rank=i;S.rankPend=i;save();showRankLater()}
  }
  /* a new rank is celebrated when no question is on screen, so it never interrupts a task */
  function showRankLater(){setTimeout(()=>{if(S.rankPend==null)return;if(inTask()&&!$p().querySelector('.done-card')){return}const i=S.rankPend;S.rankPend=null;save();rankParty(i)},900)}
  function rankParty(i){
    if(document.querySelector('.rankov'))return;const R=RANKS[i];
    const ov=h('div',{class:'cleanov rankov',role:'dialog'},h('div',{class:'cc'},h('div',{class:'rkfig',html:baiSVG('proud',i)}),
      h('div',{class:'rkn'},'Нов чин!'),h('h3',null,R[1]+' '+R[2]),OUTFIT[i]?h('p',null,'Бай Ганьо получи: '+OUTFIT[i]):h('p',null,'Бай Ганьо се гордее с вас!'),
      h('button',{class:'btn rose',type:'button',style:'margin-top:12px'},'Ура!')));
    ov.addEventListener('click',()=>ov.remove());document.body.append(ov);try{sfx('ding');buzz([20,40,20,40,80])}catch(e){}
  }
  /* ---------------- hook every answer ---------------- */
  const _rec=rec;
  rec=function(word,ok,key){
    const k=key||(word&&byEn[word]?word:null);const had=!!(k&&S.miss&&S.miss[k]);
    const r=_rec.apply(this,arguments);
    try{
      const Q=dq();
      if(ok){combo++;let bonus=(mult()-1)*10;if(S.x2n>0){bonus+=10;S.x2n--}S.xp=(S.xp||0)+bonus;S.comboBest=Math.max(S.comboBest||0,combo);
        Q.c.ok++;Q.c.rowmax=Math.max(Q.c.rowmax,combo);if(combo>=6)Q.c.combo3=1;if(had)Q.c.fix++;showPill(false)}
      else{const was=combo;combo=0;if(was>=3)showPill(true);else showPill(false)}
      if(S.tab==='vocab')Q.c.cards++;
      if(had&&ok&&!S.miss[k])S.fixTot=(S.fixTot||0)+1;
      save();renderStats();checkQuests();checkRank();checkStickers(false);
    }catch(e){}
    return r;
  };
  /* the daily session on Днес is done: the daily task "today1" is done too */
  window.__questToday=()=>{try{const Q=dq();if(!Q.c.today){Q.c.today=1;S.tdN=(S.tdN||0)+1;save();checkQuests();checkStickers(false)}}catch(e){}};
  /* rounds finished */
  const _ls=logSession;
  logSession=function(g){
    const r=_ls.apply(this,arguments);
    try{const Q=dq();if(g==='today'){S.tdN=(S.tdN||0)+1;Q.c.today=1;window.__chest=1}if(g==='phr')Q.c.phr=1;if(g==='blitz')Q.c.blitz=1;
      combo=0;showPill(false);save();checkQuests();checkStickers(false);showRankLater()}catch(e){}
    return r;
  };
  /* ---------------- 1. mystery chest after a Днес round ---------------- */
  function chestBox(){
    const box=h('div',{class:'chest'});
    const btn=h('button',{type:'button',class:'chb'},h('span',{class:'che','aria-hidden':'true'},'🎁'),h('span',null,h('b',null,'Сандъчето с изненада'),h('small',null,'Натиснете, за да го отворите')));
    box.append(btn);
    btn.addEventListener('click',()=>{
      if(box.dataset.o)return;box.dataset.o=1;btn.classList.add('shake');try{buzz([15,30,15,30,15])}catch(e){}
      setTimeout(()=>{
        const x=Math.random();let ic,t,d;
        const chestOnly=STK.filter(z=>!z[4]&&!(S.stk&&S.stk[z[0]]));
        if(x<.30){S.xp=(S.xp||0)+50;ic='💰';t='+50 точки!';d='Направо в сметката.'}
        else if(x<.55){S.x2n=(S.x2n||0)+10;ic='🚀';t='Двойни точки!';d='Следващите 10 верни отговора носят двойно.'}
        else if(x<.75&&chestOnly.length){const z=chestOnly[Math.floor(Math.random()*chestOnly.length)];giveSticker(z[0],true);ic=z[1];t='Рядък стикер: '+z[2];d='Има го само в сандъчетата!'}
        else if(x<.92){ic='😄';t='Виц от бай Ганьо';d=JOKES[Math.floor(Math.random()*JOKES.length)]}
        else if((+S.fzb||0)<3){S.fzb=(+S.fzb||0)+1;ic='❄️';t='Замразяване!';d='Пази поредицата ви, ако пропуснете ден.'}
        else{S.xp=(S.xp||0)+100;ic='💎';t='+100 точки!';d='Голяма награда!'}
        save();renderStats();checkRank();checkStickers(false);
        box.replaceChildren(h('div',{class:'chr'},h('span',{class:'chi','aria-hidden':'true'},ic),h('div',null,h('b',null,t),h('span',{style:'white-space:pre-line'},d))));
        try{sfx('ding')}catch(e){}
      },900);
    });
    return box;
  }
  new MutationObserver(ms=>{for(const mu of ms)for(const n of mu.addedNodes){if(n.nodeType!==1)continue;
    const c=n.matches('.done-card')?n:n.querySelector&&n.querySelector('.done-card');
    if(c&&window.__chest&&!c.dataset.chest){c.dataset.chest=1;window.__chest=0;
      setTimeout(()=>{if(!c.isConnected)return;const acc=c.querySelector('.dchips')||c.querySelector('.acc')||c.querySelector('.stars');
        const box=chestBox();if(acc&&acc.parentNode===c)acc.after(box);else c.prepend(box)},120)}}}).observe($p(),{childList:true,subtree:true});
  /* ---------------- 10. Match Madness: endless, two walls of word bricks, difficulty adapts by itself ---------------- */
  window.gBlitz=function(p){
    p.append(...head('Match Madness','Свържете българската тухла с английската. Играта продължава, докато имате време.',null));
    const area=h('div',{class:'blz mm'});p.append(area);
    const DL=d=>d<3?['Лесно','🟢']:d<5?['Средно','🟡']:d<7?['Трудно','🟠']:d<8?['Много трудно','🔴']:['Лудница','💥'];
    const intro=()=>{const d=Math.max(1,(S.mmD||1.5)-1);const [nm,ic]=DL(d);
      area.replaceChildren(h('div',{class:'blzi'},h('div',{class:'mmlogo','aria-hidden':'true'},h('i'),h('i'),h('i'),h('i'),h('i')),
        h('p',null,'Отляво са българските думи, отдясно – английските. Докоснете тухла от всяка стена, за да ги свържете. Всяка вярна двойка носи още време.'),
        h('p',{class:'mmi'},`${ic} Трудност: ${nm} – сменя се сама според отговорите ви`),
        h('div',{class:'blzrec'},'Рекорд: ',h('b',null,S.blitzBest||0),' двойки'),
        h('button',{class:'btn rose huge',type:'button',onclick:play},'▶ Старт')))};
    function tiers(){
      const ok=v=>v.bg.length<=18&&v.en.length<=16&&v.en.split(' ').length<=2;
      const l1=VC.filter(v=>v.l==='1'&&ok(v)),l2=VC.filter(v=>v.l==='2'&&ok(v));
      const known=l1.filter(v=>(S.w[v.en]||0)>=1);
      const short=a=>a.slice().sort((x,y)=>x.en.length-y.en.length);
      return [known.length>=30?known:short(l1).slice(0,200),l1,short(l2).slice(0,Math.ceil(l2.length/2)),l2];
    }
    function play(){
      try{window.__V25&&window.__V25.resetCombo()}catch(e){}
      const T=tiers();let d=Math.max(1,(S.mmD||1.5)-1),dMax=d;
      let made=0,miss=0,streak=0,end0=Date.now()+60000,left=60,done=false,hintUsed=false,timeUsed=false,xpGot=0,lastBonus=0;
      const L=[],Rr=[];let selL=null,selR=null;const recent=[];
      const tierFor=()=>{const t=Math.min(3,Math.max(0,Math.floor((d-1)/2.2+(Math.random()-.5))));return T[t].length?T[t]:T[1]};
      const nextWord=()=>{const P=tierFor();for(let k=0;k<60;k++){const v=P[Math.floor(Math.random()*P.length)];
          if(recent.includes(v.en))continue;if(L.concat(Rr).some(c=>c&&(c.v.bg===v.bg||c.v.en===v.en||clash(c.v.en,v.en))))continue;
          recent.push(v.en);if(recent.length>25)recent.shift();return v}return P[0]};
      const colL=h('div',{class:'mmcol'}),colR=h('div',{class:'mmcol en'});
      const crumble=()=>d>=8;
      const mk=(v,side,i)=>{const b=h('button',{type:'button',class:'mmt in'+(side==='R'?' en':''),lang:side==='R'?'en':'bg'},h('span',null,side==='L'?v.bg:v.en));
        const cell={v,b,side,i,life:10000+Math.random()*3500};b.onclick=()=>tap(cell);setTimeout(()=>b.classList.remove('in'),300);return cell};
      const put=(side,i,v,born)=>{const arr=side==='L'?L:Rr,col=side==='L'?colL:colR;const c=mk(v,side,i);c.born=born||Date.now();
        if(arr[i]&&arr[i].b.isConnected)arr[i].b.replaceWith(c.b);else col.append(c.b);arr[i]=c;return c};
      const first=[];for(let i=0;i<5;i++){const v=nextWord();first.push(v);L.push({v});Rr.push({v})}
      L.length=0;Rr.length=0;const now=Date.now();
      shuffle(first).forEach((v,i)=>put('L',i,v,now+i*900));shuffle(first).forEach((v,i)=>put('R',i,v,now));
      Rr.forEach(c=>{const l=L.find(x=>x.v===c.v);c.born=l.born});
      const bar=h('div',{class:'blzbar'},h('div',{class:'blzs'}),h('span',{class:'mmdl'}),h('span',{class:'blzsec'},'60'));
      const time=h('div',{class:'blzt'},h('i'));
      const warn=h('div',{class:'mmwarn',hidden:true},'💥 Лудница! Тухлите се сменят – двойката на новата дума идва след 5 секунди');
      const bt=h('button',{type:'button',class:'mmboost'},'⏱️ +10 сек');const bh=h('button',{type:'button',class:'mmboost'},'💡 Подсказка');
      const board=h('div',{class:'blzq mmboard'},colL,colR);
      area.replaceChildren(bar,time,warn,board,h('div',{class:'mmboosts'},bt,bh));
      let lastTick=-1;
      const upd=()=>{left=Math.max(0,Math.ceil((end0-Date.now())/1000));
        bar.querySelector('.blzs').replaceChildren(h('b',null,made),made===1?' двойка':' двойки');
        const [nm,ic]=DL(d);bar.querySelector('.mmdl').textContent=ic+' '+nm;
        bar.querySelector('.blzsec').textContent=left;time.firstChild.style.width=Math.min(100,100*left/60)+'%';
        warn.hidden=!crumble();area.classList.toggle('crazy',crumble());
        area.classList.toggle('hurry',left<=10&&left>0&&!done);if(left<=10&&left>0&&left!==lastTick&&!done){lastTick=left;try{window.__tick&&window.__tick(left)}catch(e){}}};
      const flash=(t)=>{const f=h('div',{class:'mmfl'},t);area.append(f);setTimeout(()=>f.remove(),1100)};
      /* in „Лудница" a brick fades out about 10 seconds after it appears and a new word brick slowly takes its place;
         its partner on the other wall is replaced 5 seconds later, so the new pair is not obvious */
      let lastFade=0,busy=0;
      const other=c=>(c.side==='L'?Rr:L).find(x=>x&&x.v===c.v&&!x.b.classList.contains('gone'));
      function swap(c,v){if(done||!c.b.isConnected)return null;c.b.classList.add('fadeout');c.b.classList.remove('sel');if(selL===c)selL=null;if(selR===c)selR=null;
        return new Promise(res=>setTimeout(()=>{if(done)return res(null);const n=put(c.side,c.i,v,Date.now());n.b.classList.remove('in');n.b.classList.add('slowin');res(n)},700))}
      async function fadePair(c){
        busy++;lastFade=Date.now();const p=other(c);const v=nextWord();
        if(p)p.orphan=true;
        const n=await swap(c,v);if(n)n.waiting=true;
        setTimeout(async()=>{const q=p&&(p.side==='L'?L:Rr)[p.i];
          if(!done&&q===p&&!p.b.classList.contains('gone')){const m=await swap(p,v);if(n)n.waiting=false}
          else if(n){/* the partner was already gone – put the new pair's partner in a free brick at once */n.waiting=false}
          busy--},5000);
      }
      const iv=setInterval(()=>{if(!area.isConnected){clearInterval(iv);return}upd();if(left<=0&&!done){clearInterval(iv);finish();return}
        if(crumble()&&!done&&busy<2){const t=Date.now();
          if(t-lastFade>2500){const due=[...L,...Rr].filter(c=>c&&c.b&&!c.b.classList.contains('gone')&&!c.b.classList.contains('fadeout')&&!c.orphan&&!c.waiting&&other(c)&&t-c.born>c.life).sort((x,y)=>x.born-y.born)[0];
            if(due)fadePair(due)}}},200);
      bt.onclick=()=>{if(timeUsed||done)return;timeUsed=true;bt.disabled=true;end0=Math.min(end0+10000,Date.now()+60000);upd();flash('+10 сек');try{sfx('ding')}catch(e){}};
      bh.onclick=()=>{if(hintUsed||done)return;hintUsed=true;bh.disabled=true;const c=L.find(x=>x&&!x.b.classList.contains('gone')&&!x.orphan&&!x.waiting&&Rr.some(y=>y&&y.v===x.v&&!y.orphan));const r=c&&Rr.find(x=>x&&x.v===c.v);
        if(c&&r)[c,r].forEach(x=>{x.b.classList.add('hint');setTimeout(()=>x.b.classList.remove('hint'),1400)})};
      function tap(c){
        if(done||c.b.classList.contains('gone'))return;
        if(c.side==='L'){if(selL===c){c.b.classList.remove('sel');selL=null;return}if(selL)selL.b.classList.remove('sel');selL=c}
        else{if(selR===c){c.b.classList.remove('sel');selR=null;return}if(selR)selR.b.classList.remove('sel');selR=c}
        c.b.classList.add('sel');
        if(!(selL&&selR))return;
        const a=selL,b=selR;selL=selR=null;
        if(a.v===b.v){
          made++;streak++;a.b.classList.add('gone');b.b.classList.add('gone');a.b.classList.remove('sel');b.b.classList.remove('sel');
          d=Math.min(10,d+(streak>=3?.3:.2));dMax=Math.max(dMax,d);
          end0=Math.min(end0+Math.round((3.2-d*.2)*1000),Date.now()+60000);
          try{rec(a.v.en,true)}catch(e){}try{if(TTS&&TTS.ok)say(a.v.en,{rate:1.05})}catch(e){}
          if(made%10===0){S.xp=(S.xp||0)+20;xpGot+=20;flash('🧱 '+made+' двойки! +20 точки');try{renderStats()}catch(e){}}
          else if(streak%5===0)flash('🔥 '+streak+' подред');
          upd();
          setTimeout(()=>{if(done)return;const v=nextWord(),b2=Date.now();put('L',a.i,v,b2);put('R',b.i,v,b2)},300);
        }else{
          miss++;streak=0;d=Math.max(1,d-.6);end0-=2000;
          [a,b].forEach(x=>{x.b.classList.remove('sel');x.b.classList.add('bad');setTimeout(()=>x.b.classList.remove('bad'),450)});
          try{buzz&&buzz([30])}catch(e){}upd();
        }
      }
      function finish(){
        done=true;clearInterval(iv);area.classList.remove('hurry','crazy');
        S.mmD=Math.round(Math.max(1,(d+dMax)/2)*10)/10;
        const best=S.blitzBest||0,newRec=made>best;if(newRec)S.blitzBest=made;S.blitzN=(S.blitzN||0)+1;
        try{logSession('blitz',made,Math.max(1,made+miss),0)}catch(e){}save();try{renderStats()}catch(e){}try{checkStickers(false)}catch(e){}
        const [nm,ic]=DL(dMax);
        area.replaceChildren(h('div',{class:'blzi'},h('div',{class:'blzbig'},newRec?'🏆':'⏱️'),h('h3',null,newRec?'Нов рекорд!':'Времето свърши!'),
          h('div',{class:'blzres'},h('b',null,made),made===1?' двойка':' двойки',miss?` · ${miss} грешни`:''),
          h('div',{class:'blzrec'},'Най-висока трудност: ',h('b',null,ic+' '+nm)),
          xpGot?h('div',{class:'mmxp'},`+${xpGot} бонус точки`):null,
          h('div',{class:'blzrec'},'Рекорд: ',h('b',null,S.blitzBest||0),' двойки'),
          h('button',{class:'btn rose huge',type:'button',onclick:play},'↻ Още една игра')));
        try{newRec?(sfx('fanfare'),buzz([20,40,60])):sfx('ding')}catch(e){}
      }
      upd();
    }
    intro();
  };
  /* ---------------- 4 + 5. the collection page ---------------- */
  window.gAlbum=function(p){
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goTab('today')},h('span',{'aria-hidden':'true'},'‹'),'Днес'));
    p.append(...head('Колекция','Стикери за постижения и карти за всяка научена дума.',null));
    const mode=opt('albM','stk');
    p.append(h('div',{class:'seg',style:'align-self:flex-start'},[['stk',`🎖️ Стикери ${stCount()}/${STK.length}`],['cards',`🃏 Карти ${learnedN()}/${NWORDS}`]].map(([k,t])=>
      h('button',{type:'button','aria-pressed':mode===k?'true':'false',onclick:()=>{setOpt('albM',k);renderPanel()}},t))));
    if(mode==='stk'){
      p.append(h('div',{class:'stgrid'},STK.map(x=>{const got=S.stk&&S.stk[x[0]];
        return h('div',{class:'stk'+(got?' got':'')},h('span',{class:'ste','aria-hidden':'true'},got?x[1]:'?'),h('b',null,got?x[2]:'???'),h('small',null,x[3]))})));
      return;
    }
    const T=DATA.T;const cnt=ti=>{const ws=VC.filter(v=>v.t===ti);return [ws.filter(v=>(S.w[v.en]||0)>=2).length,ws.length]};
    let ti=opt('albT',0);if(!T[ti])ti=0;
    const sel=h('select',{'aria-label':'Тема'},T.map((t,i)=>{const [a,b]=cnt(i);const o=h('option',{value:i},`${t[1]} · ${a}/${b}`);if(i===ti)o.selected=true;return o}));
    sel.addEventListener('change',()=>{setOpt('albT',+sel.value);renderPanel()});
    const [a,b]=cnt(ti);
    p.append(h('div',{class:'opts'},h('span',{class:'lbl'},'Тема'),sel),
      h('div',{class:'albsum'},h('b',null,`${T[ti][1]}: ${a} от ${b} събрани`),h('div',{class:'prog'},h('i',{style:`width:${100*a/b}%`})),
        h('span',null,'⚪ обикновена (A1) · 🔵 рядка (A2) · ✨ златна – научена отлично')));
    p.append(h('div',{class:'wcgrid'},VC.filter(v=>v.t===ti).map(v=>{const s=S.w[v.en]||0,got=s>=2,gold=s>=4;
      return h('div',{class:'wc'+(got?' got':'')+(gold?' gold':'')+(v.l==='2'?' rare':'')},
        h('span',{class:'wcp'},got?picOf(v,true):'?'),h('b',{lang:'en'},got?v.en:'· · ·'),h('small',null,got?v.bg:(v.l==='2'?'рядка':'обикновена')))})));
  };
  /* ---------------- Днес: Бай Ганьо + quests;  Аз: ranks ---------------- */
  panelLayer({post(){
    try{
      if(S.rankPend!=null)showRankLater();
      if(S.tab==='today'&&!(S.run&&S.run.today)){
        const a=$p().querySelector('.today');if(!a)return;const hero=a.querySelector('.thero');
        const box=h('div',{class:'tg'},baiCard(),questCard());
        if(hero)a.insertBefore(box,hero);else a.prepend(box);
      }else if(S.tab==='prog'){
        const i=rankIx();
        const sec=h('section',{class:'sect'},h('h3',null,'Чинове'),h('div',{class:'rkme'},h('div',{class:'rkfig',html:baiSVG('happy',i)}),h('div',{style:'flex:1;min-width:0'},rankBar())),
          h('ol',{class:'rkl'},RANKS.map((r,j)=>h('li',{class:j===i?'cur':j<i?'past':''},h('span',null,r[1]),h('b',null,r[2]),h('small',null,fmt(r[0])+' т.'+(OUTFIT[j]?' · '+OUTFIT[j]:''))))),
          h('button',{class:'btn alt',type:'button',onclick:()=>goTab('album')},`🎖️ Колекция: ${stCount()} / ${STK.length} стикера`));
        const ref=$p().querySelector('#tsizeSec');if(ref&&ref.nextSibling)ref.parentNode.insertBefore(sec,ref.nextSibling);else $p().append(sec);
      }
    }catch(e){}
  }});
  window.__V25={STK,giveSticker,checkStickers,baiSVG,rankIx,mult:()=>mult(),combo:()=>combo,dayN,resetCombo:()=>{combo=0;showPill(false)}};
  /* first run: existing learners get what they already earned, quietly */
  try{if(!S.stkInit){if(S.tdN==null)S.tdN=(S.log||[]).filter(e=>e.g==='today').length;checkStickers(true);S.stkInit=1;save()}checkRank();dq();if(S.tab==='today')renderPanel()}catch(e){}
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const DR={mean:['🔤','Свържете думите с определения, примери и преводи.'],fill:['✏️','Изберете думата, която липсва в изречението.'],
    fam:['🌳','Изберете правилната форма на думата.'],syn:['↔️','Намерете дума със същото или обратното значение.'],
    cat:['🗂️','Подредете думите в правилните групи.'],trans:['🔄','Превърнете изречението във въпрос, отрицание или друго време.'],
    multi:['📝','Изберете верните думи в по-дълги изречения.'],dlg:['💬','Попълнете липсващите думи в кратки диалози.'],
    lm:['👂','Чуйте и различете две думи, които звучат почти еднакво.'],ln:['🔢','Чуйте числа, часове и цени.'],
    ld:['🎧','Чуйте изречение и го подредете.'],lf:['🗣️','Чуйте определението и изберете думата.']};
  const LISTEN_K=['lm','ln','ld','lf'];
  const SIZE=k=>k==='mean'||k==='cat'?3:k==='dlg'?6:10;
  const nameOf=k=>(CHAIN.find(c=>c[0]===k)||[k,k])[1];
  function drillItems(k){
    const want=SIZE(k),out=[],seen=new Set();
    for(let r=0;r<30&&out.length<want;r++){let it=[];try{it=chainItems()}catch(e){}
      it.filter(x=>chainKey(x)===k).forEach(x=>{const key=JSON.stringify(x);if((k==='mean'||k==='cat'||!seen.has(key))&&out.length<want){seen.add(key);out.push(x)}})}
    return out;
  }
  const goK=k=>{S.drillK=k;S.tab='drill';save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  window.gDrill=function(p){
    const k=S.drillK&&DR[S.drillK]?S.drillK:'fill';
    p.append(...head(nameOf(k),DR[k][1]+` Рунд от ${SIZE(k)} ${SIZE(k)===1?'задача':'задачи'}.`,null));
    if(LISTEN_K.includes(k)&&typeof soundCheck==='function')p.append(soundCheck());
    const rb=h('div'),area=h('div');p.append(rb,area);
    const play=()=>{rb.replaceChildren();const items=drillItems(k);
      if(!items.length){area.replaceChildren(h('p',{class:'empty'},'Няма задачи от този вид за избраното ниво.'));return}
      startQuiz(area,'drill',items,play);if(S.run.drill){S.run.drill.dk=k;save()}};
    const R=S.run&&S.run.drill;
    if(R&&R.kind==='quiz'&&R.dk===k){rb.replaceChildren(resumeBar('drill',play));resumeQuiz(area,'drill',play)}
    else{if(R){delete S.run.drill;save()}play()}
  };
  try{if(typeof GNAME==='object')GNAME.drill='Упражнение от Смесена тренировка'}catch(e){}
  /* Игри: the list of exercises under the games */
  panelLayer({post(){
    if(S.tab!=='games')return;
    try{
      const hub=$p().querySelector('.ghub');if(!hub)return;
      const last=g=>{for(let i=S.log.length-1;i>=0;i--){const e=S.log[i];if(e.g==='drill'&&e.k===g)return e}return null};
      const sec=h('section',{class:'drsec'},h('h3',null,'Упражненията от Смесена тренировка'),
        h('p',null,'Изберете едно упражнение и тренирайте само него. В „Смесена тренировка" те идват всички заедно.'),
        h('div',{class:'drgrid'},CHAIN.filter(([k])=>DR[k]&&!(window.__menuOff||[]).includes(k)).map(([k,n])=>{const e=last(k);
          return h('button',{type:'button',class:'drcard',onclick:()=>goK(k)},h('span',{class:'di','aria-hidden':'true'},DR[k][0]),
            h('span',{class:'dt'},h('b',null,n),e?h('span',{class:'tn'+(e.d===today()?' ok':'')},(e.d===today()?'✓ днес · ':'посл. ')+e.p+'%'):h('small',null,LISTEN_K.includes(k)?'слушане':' ')))})));
      hub.after(sec);
    }catch(e){}
  }});
  /* remember which exercise a finished round was */
  const _ls=logSession;
  logSession=function(g){const r=_ls.apply(this,arguments);try{if(g==='drill'&&S.log.length){S.log[S.log.length-1].k=S.drillK;save()}}catch(e){}return r};
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const X=window.__V25||{};
  const baiSVG=X.baiSVG||(()=>'');const rankIx=X.rankIx||(()=>0);
  const learnedN=()=>Object.values(S.w||{}).filter(x=>x>=2).length;
  const dayN=()=>{try{return dayStreak()}catch(e){return 0}};
  const goTab=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const RM=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inTask=()=>!!$p().querySelector('.q,.fcard,.blz .blzq,.boss .bq');
  const fmt=n=>Number(n||0).toLocaleString('bg-BG');

  /* =============== sound: a soft tick (Блиц) =============== */
  let AC=null;
  window.__tick=function(left){
    try{buzz(left<=3?25:12)}catch(e){}
    if(!opt('sfx',true))return;
    try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();
      o.type='square';o.frequency.value=left<=3?1320:980;g.gain.value=.0001;o.connect(g);g.connect(AC.destination);
      const t=AC.currentTime;g.gain.exponentialRampToValueAtTime(.06,t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+.06);o.start(t);o.stop(t+.07)}catch(e){}
  };

  /* =============== 5. the flame that grows with the streak =============== */
  const FL=[[0,'Въгленче','Започнете поредица днес!'],[1,'Пламъче','3 дни подред → Огънче'],[3,'Огънче','7 дни подред → Лагерен огън'],
    [7,'Лагерен огън','30 дни подред → Огън с прасе на шиш'],[30,'Огън с прасе на шиш','Най-големият огън!']];
  const flIx=n=>{let i=0;FL.forEach((f,j)=>{if(n>=f[0])i=j});return i};
  function flameSVG(st){
    const logs=st>=2?`<g><rect x="22" y="96" width="76" height="11" rx="5.5" fill="#7A4A2A" transform="rotate(-14 60 101)"/><rect x="22" y="96" width="76" height="11" rx="5.5" fill="#8B5A33" transform="rotate(14 60 101)"/>
      <circle cx="26" cy="104" r="4" fill="#C08A5C"/><circle cx="94" cy="104" r="4" fill="#C08A5C"/></g>`:`<ellipse cx="60" cy="104" rx="${st===0?14:20}" ry="5" fill="#5A3A26"/>`;
    const sc=[.32,.55,.8,1,1.08][st];
    const flame=st===0?`<g class="ember"><ellipse cx="60" cy="99" rx="11" ry="6" fill="#B23A1E"/><ellipse cx="60" cy="98" rx="6" ry="3.5" fill="#FF8A3D"/><circle cx="56" cy="88" r="1.6" fill="#FFB347" class="spk"/><circle cx="65" cy="84" r="1.2" fill="#FFD36B" class="spk s2"/></g>`
      :`<g class="fl" style="transform-origin:60px 100px;transform:scale(${sc})"><path class="f1" d="M60 100 C30 100 26 72 40 54 C42 66 48 68 50 66 C46 46 56 26 70 14 C68 34 86 44 86 66 C86 70 84 74 82 76 C86 70 88 64 88 60 C98 76 92 100 60 100Z" fill="#E4472A"/>
        <path class="f2" d="M60 100 C40 100 38 80 48 68 C50 76 54 78 56 76 C54 62 62 50 70 42 C70 56 80 64 80 78 C80 92 72 100 60 100Z" fill="#FF8A3D"/>
        <path class="f3" d="M60 100 C50 100 48 90 53 82 C55 86 57 87 58 86 C58 78 62 72 66 68 C66 76 72 82 72 90 C72 96 67 100 60 100Z" fill="#FFD36B"/></g>`;
    const pig=st>=4?`<g class="pig"><path d="M6 44 L114 44" stroke="#6B6B6B" stroke-width="3" stroke-linecap="round"/><path d="M8 44 L8 104 M112 44 L112 104" stroke="#5A3A26" stroke-width="4"/>
      <ellipse cx="60" cy="44" rx="26" ry="14" fill="#F4A3A8"/><ellipse cx="60" cy="40" rx="22" ry="8" fill="#F7BEC2" opacity=".7"/>
      <circle cx="84" cy="42" r="9" fill="#F4A3A8"/><ellipse cx="91" cy="44" rx="4" ry="3.2" fill="#E88A91"/><circle cx="90" cy="43.5" r=".9" fill="#7A3A40"/><circle cx="92.4" cy="43.5" r=".9" fill="#7A3A40"/>
      <path d="M80 34 L84 28 L87 35Z" fill="#E88A91"/><path d="M86 40 Q87 38 88 40" stroke="#3A2A2A" stroke-width="1.3" fill="none"/>
      <path d="M34 42 q-6 -6 -2 -9 q4 -2 3 3" stroke="#E88A91" stroke-width="2" fill="none"/><path d="M50 56 v6 M68 56 v6" stroke="#E88A91" stroke-width="3" stroke-linecap="round"/></g>`:'';
    return `<svg viewBox="0 0 120 112" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${st>=3?'<ellipse cx="60" cy="96" rx="52" ry="22" fill="#FFB347" opacity=".18" class="glow"/>':''}${pig}${logs}${flame}</svg>`;
  }
  function flameCard(){
    const n=dayN(),i=flIx(n),F=FL[i];
    return h('div',{class:'flcard st'+i},h('div',{class:'flfig',html:flameSVG(i)}),
      h('div',{class:'fltx'},h('b',null,F[1]),h('span',{class:'fln'},n===1?'1 ден подред':`${n} дни подред`),h('small',null,F[2]),
        (+S.fzb||0)?h('small',null,`❄️ ${S.fzb} ${S.fzb==1?'замразяване':'замразявания'} в запас`):null));
  }
  /* =============== the Днес summary block now lives in Аз =============== */
  function heroBlock(){
    const done=S.days[today()]||0,goal=S.goal||100,f=Math.min(1,done/goal);
    const w=wk(tnum());const wkN=Object.keys(S.lw||{}).filter(x=>{try{return wk(dnum(S.lw[x]))===w}catch(e){return false}}).length;
    const tdN=Object.keys(S.lw||{}).filter(x=>S.lw[x]===today()).length;const st=dayN();
    const r0=ring(0,88,9);
    const el=h('div',{class:'thero'},h('div',{class:'tring'},r0,h('div',{class:'tn'},done,h('small',null,'от '+goal))),h('div',{class:'tfacts'},
      h('div',{class:'tfact'},h('span',{class:'ti'},'🔥'),h('strong',null,st),h('span',null,st===1?'ден подред':'дни подред')),
      h('div',{class:'tfact'},h('span',{class:'ti'},'📚'),h('strong',null,wkN),h('span',null,wkN===1?'нова дума тази седмица':'нови думи тази седмица'),tdN?h('span',{class:'tm'},`+${tdN} днес`):null),
      h('div',{class:'tfact'},h('span',{class:'ti'},'🎯'),h('span',{class:'tm'},done>=goal?'Дневната цел е изпълнена!':`До дневната цел: ${goal-done} отговора`))));
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=r0.querySelector('.rv');if(!v)return;const c=+v.getAttribute('stroke-dasharray');
      v.setAttribute('stroke-opacity',f>0?'1':'0');v.setAttribute('stroke-dashoffset',(c*(1-Math.max(f,f>0?.02:0))).toFixed(2));if(f>=1)r0.classList.add('full')}));
    return el;
  }

  /* =============== daily goal: the ring flashes, small fireworks =============== */
  const _gp=goalParty;
  goalParty=function(){
    _gp.apply(this,arguments);
    try{
      const ov=h('div',{class:'goalov','aria-hidden':'true'});const rg=ring(1,150,14);rg.classList.add('full');
      ov.append(h('div',{class:'gring'},rg,h('div',{class:'gtx'},'🎯',h('b',null,'Целта е изпълнена!'))));document.body.append(ov);
      setTimeout(()=>ov.classList.add('flash'),60);
      if(!RM()){const cols=['#FFD36B','#FF6B6B','#6BCB77','#4D96FF','#C77DFF','#FF9F45'];
        for(let b=0;b<5;b++)setTimeout(()=>{const z=pageZoom(),x=innerWidth*(.15+Math.random()*.7)/z,y=innerHeight*(.15+Math.random()*.35)/z,col=cols[b%cols.length];
          for(let i=0;i<26;i++){const d=h('i',{class:'gfw'});d.style.background=col;d.style.left=x+'px';d.style.top=y+'px';ov.append(d);
            const a=i/26*Math.PI*2,r=60+Math.random()*50;d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r}px)) scale(.4)`,opacity:0}],{duration:900+Math.random()*300,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'})}
          try{sfx('ding')}catch(e){}},250+b*330)}
      setTimeout(()=>{ov.classList.add('out');setTimeout(()=>ov.remove(),500)},2700);
    }catch(e){}
  };

  /* =============== 1. Пътят до Лондон =============== */
  const CITY=[['sofia','София','⛪',0,250,392,'Бай Ганьо стяга дисагите: розово масло, баница и речник. „Хайде, Лондон, идвам!" Пътят започва с първите думи.'],
    ['belgrade','Белград','🏰',80,168,330,'В Белград Бай Ганьо поръчва: „One coffee, please!" Получава кафе – и сърбин, който иска да си поговорят на английски.'],
    ['budapest','Будапеща','🏛️',200,236,262,'На моста над Дунав турист пита: „Where is the station?" Бай Ганьо сочи уверено: „Go straight on, then turn left!" И този път е прав.'],
    ['vienna','Виена','🎻',350,124,206,'Във Виена Бай Ганьо слуша валс и въздиша: „It\'s beautiful!" После вижда цената на билета: „How much?!"'],
    ['munich','Мюнхен','🍺',550,206,146,'В Мюнхен – наденички и нови приятели. „Nice to meet you!" – казва Бай Ганьо и сваля калпака.'],
    ['paris','Париж','🗼',800,96,92,'Пред Айфеловата кула Бай Ганьо пита: „Excuse me, can you take a photo of me?" И позира с мускалчето.'],
    ['london','Лондон','🎡',1100,198,34,'Лондон! Биг Бен бие пет часа, Бай Ганьо пие чай и казва гордо: „I can speak English!" Стигнахте!']];
  const cityIx=n=>{let i=0;CITY.forEach((c,j)=>{if(n>=c[3])i=j});return i};
  if(X.STK){CITY.slice(1).forEach(c=>{if(!X.STK.some(z=>z[0]==='pc_'+c[0]))X.STK.push(['pc_'+c[0],c[2],'Картичка от '+c[1],'Стигнете '+c[1]+' по пътя до Лондон',()=>learnedN()>=c[3]])});
    if(!X.STK.some(z=>z[0]==='boss'))X.STK.push(['boss','🏅','Победа над Митничаря','Спечелете съботния двубой',()=>(S.bossMed||0)>=1]);
    if(!X.STK.some(z=>z[0]==='perfect'))X.STK.push(['perfect','🌟','Перфектен рунд','Рунд без нито една грешка',()=>(S.perfN||0)>=1]);
    try{X.checkStickers(true)}catch(e){}}
  function roadPos(){const n=learnedN(),i=cityIx(n),A=CITY[i],B=CITY[i+1];if(!B)return {x:A[4],y:A[5],i,t:1,n};
    const t=Math.max(0,Math.min(1,(n-A[3])/(B[3]-A[3])));return {x:A[4]+(B[4]-A[4])*t,y:A[5]+(B[5]-A[5])*t,i,t,n}}
  function roadStrip(){
    const P=roadPos(),A=CITY[P.i],B=CITY[P.i+1];
    return h('button',{type:'button',class:'roadst',onclick:()=>goTab('road')},h('span',{class:'ri','aria-hidden':'true'},'🗺️'),
      h('span',{class:'rt'},h('b',null,'Пътят до Лондон'),h('span',null,B?`${A[1]} → ${B[1]} · още ${B[3]-P.n} ${B[3]-P.n===1?'дума':'думи'}`:'Стигнахте Лондон! 🎉'),
        h('span',{class:'prog'},h('i',{style:`width:${100*(B?P.t:1)}%`}))),h('span',{class:'la'},'›'));
  }
  window.gRoad=function(p){
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goTab('today')},h('span',{'aria-hidden':'true'},'‹'),'Днес'));
    const P=roadPos();
    p.append(...head('Пътят до Лондон',`Всяка научена дума е крачка напред. Научени: ${P.n}.`,null));
    const pts=CITY.map(c=>c[4]+','+c[5]).join(' ');const done=CITY.slice(0,P.i+1).map(c=>c[4]+','+c[5]).concat([P.x+','+P.y]).join(' ');
    const svg=`<svg viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs><linearGradient id="rdsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--tab-blue-soft,#E3EEFB)"/><stop offset="1" stop-color="var(--ok-soft)"/></linearGradient></defs>
      <rect x="0" y="0" width="320" height="420" rx="18" fill="url(#rdsea)"/>
      <path d="M0 70 Q40 50 60 72 Q70 40 52 20 L0 0Z" fill="var(--surface)" opacity=".5"/><path d="M320 300 Q290 320 300 360 Q280 400 320 420Z" fill="var(--surface)" opacity=".5"/>
      <polyline points="${pts}" fill="none" stroke="var(--line)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="2 12"/>
      <polyline points="${done}" fill="none" stroke="var(--rose)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" class="rdone"/>
      ${CITY.map((c,j)=>`<g class="rc${j<=P.i?' got':''}"><circle cx="${c[4]}" cy="${c[5]}" r="${j<=P.i?17:14}" fill="${j<=P.i?'var(--surface)':'var(--sunk)'}" stroke="${j<=P.i?'var(--rose)':'var(--line)'}" stroke-width="3"/>
        <text x="${c[4]}" y="${c[5]+6}" text-anchor="middle" font-size="${j<=P.i?17:14}" ${j<=P.i?'':'opacity=".45"'}>${c[2]}</text>
        <text x="${c[4]+(c[4]>160?-24:24)}" y="${c[5]+5}" text-anchor="${c[4]>160?'end':'start'}" font-size="13" font-weight="700" fill="var(--ink)" ${j<=P.i?'':'opacity=".55"'}>${c[1]}</text></g>`).join('')}
    </svg>`;
    const map=h('div',{class:'rmap',html:svg});
    const me=h('div',{class:'rme',html:baiSVG('happy',rankIx())});me.style.left=(100*P.x/320)+'%';me.style.top=(100*P.y/420)+'%';map.append(me);
    p.append(map);
    p.append(h('div',{class:'pcl'},CITY.map((c,j)=>{const got=j<=P.i;
      return h('div',{class:'pc'+(got?' got':'')},h('span',{class:'pci'},got?c[2]:'🔒'),h('div',null,h('b',null,c[1]+(got&&j?' · 📮':'')),
        h('span',null,got?c[6]:`Още ${c[3]-P.n} ${c[3]-P.n===1?'дума':'думи'} до тук.`)))})));
  };
  function checkRoad(){
    const i=cityIx(learnedN());if(typeof S.roadAt!=='number'){S.roadAt=i;save();return}
    if(i>S.roadAt){S.roadAt=i;S.roadPend=i;save();later()}
  }
  function cityParty(i){const c=CITY[i];
    const ov=h('div',{class:'cleanov',role:'dialog'},h('div',{class:'cc pcard'},h('div',{class:'pcstamp'},c[2]),h('div',{class:'rkn'},'📮 Картичка от пътя'),
      h('h3',null,'Пристигнахте в '+c[1]+'!'),h('p',{style:'color:var(--ink);text-align:left'},c[6]),h('button',{class:'btn rose',type:'button',style:'margin-top:12px'},'Продължаваме!')));
    ov.addEventListener('click',()=>ov.remove());document.body.append(ov);try{sfx('fanfare');buzz([20,40,20,40,80])}catch(e){}}
  function later(){setTimeout(()=>{if(S.roadPend==null)return;if(inTask()&&!$p().querySelector('.done-card'))return;
    if(document.querySelector('.cleanov'))return later();const i=S.roadPend;S.roadPend=null;save();cityParty(i)},1100)}

  /* =============== 2. the Saturday boss: Бай Ганьо срещу Митничаря =============== */
  const isSat=()=>new Date().getDay()===6;
  const wkId=()=>wk(tnum());
  function officerSVG(){return `<svg viewBox="0 0 120 132" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M14 132 Q16 104 42 100 L78 100 Q104 104 106 132Z" fill="#2F4A7A"/><path d="M48 100 L60 116 L72 100Z" fill="#E8EEF7"/><path d="M57 104 L60 126 L63 104Z" fill="#1F2A44"/>
    <rect x="76" y="110" width="14" height="10" rx="2" fill="#D4A017"/><ellipse cx="29" cy="70" rx="5.5" ry="8" fill="#D9A47E"/><ellipse cx="91" cy="70" rx="5.5" ry="8" fill="#D9A47E"/>
    <ellipse cx="60" cy="70" rx="31" ry="33" fill="#EDBE97"/>
    <path d="M38 58 L55 62" stroke="#2A211D" stroke-width="4.5" stroke-linecap="round"/><path d="M82 58 L65 62" stroke="#2A211D" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="48" cy="68" rx="3.4" ry="3.8" fill="#2A211D"/><ellipse cx="72" cy="68" rx="3.4" ry="3.8" fill="#2A211D"/>
    <ellipse cx="60" cy="78" rx="6" ry="5.5" fill="#D9A47E"/><path d="M48 87 Q60 83 72 87 Q60 90 48 87Z" fill="#2A211D"/><path d="M52 95 L68 95" stroke="#8A3B2E" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M26 46 Q60 30 94 46 L92 54 Q60 46 28 54Z" fill="#1F2A44"/><path d="M30 46 Q36 14 60 12 Q84 14 90 46 Q60 36 30 46Z" fill="#2F4A7A"/><circle cx="60" cy="32" r="6" fill="#D4A017"/><path d="M28 54 Q60 48 92 54 Q60 62 28 54Z" fill="#141C2E"/></svg>`}
  function bossItems(){
    const ok=k=>{const sp=specOf(k);return sp&&!['det','tour','mean','cat','pb','scene'].includes(sp.k)};
    const ks=Object.keys(S.miss||{}).filter(ok).sort((a,b)=>S.miss[b]-S.miss[a]).slice(0,15);
    const items=ks.map(specOf).filter(Boolean);
    if(items.length<15){const have=new Set(items.map(x=>x.w).filter(Boolean));
      const weak=V.filter(v=>S.w[v.en]!==undefined&&!have.has(v.en)&&!v.en.includes(' ')).sort((a,b)=>(S.w[a.en]||0)-(S.w[b.en]||0)).slice(0,30);
      shuffle(weak).forEach(v=>{if(items.length<15){items.push({k:'word',w:v.en});have.add(v.en)}});
      shuffle(V.filter(v=>v.l==='1'&&!v.en.includes(' ')&&!have.has(v.en))).forEach(v=>{if(items.length<15)items.push({k:'word',w:v.en})});}
    return shuffle(items);
  }
  window.__bossCard=()=>bossCard();
  function bossCard(){
    if(!isSat())return null;const won=S.boss&&S.boss[wkId()];
    return h('div',{class:'bosscard'+(won?' won':'')},h('div',{class:'bcf',html:officerSVG()}),
      h('div',{class:'bct'},h('b',null,won?'🏅 Победихте Митничаря!':'⚔️ Съботен двубой'),
        h('span',null,won?'Медалът за тази седмица е ваш. Елате пак следващата събота.':'Бай Ганьо срещу Митничаря: 15 от най-трудните ви задачи за седмицата. Имате 4 ❤️ – всяка грешка взима едно.'),
        won?null:h('button',{type:'button',class:'btn rose',onclick:()=>goTab('boss')},'Към двубоя')));
  }
  window.gBoss=function(p){
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goTab('today')},h('span',{'aria-hidden':'true'},'‹'),'Днес'));
    p.append(...head('Бай Ганьо срещу Митничаря','Съботен двубой: 15 задачи, 4 живота.',null));
    const area=h('div',{class:'boss'});p.append(area);
    if(!isSat()){area.append(h('div',{class:'bend'},h('div',{class:'bfig',html:officerSVG()}),h('p',null,'Митничарят е на работа само в събота. Елате тогава!'),h('div',{class:'bmed'},`🏅 Медали досега: ${S.bossMed||0}`)));return}
    if(S.boss&&S.boss[wkId()]){area.append(h('div',{class:'bend'},h('div',{class:'bbig'},'🏅'),h('h3',null,'Тази седмица вече победихте!'),h('div',{class:'bmed'},`Медали досега: ${S.bossMed||0}`)));return}
    const intro=()=>area.replaceChildren(h('div',{class:'bend'},h('div',{class:'bvs'},h('div',{class:'bfig',html:baiSVG('proud',rankIx())}),h('b',null,'VS'),h('div',{class:'bfig',html:officerSVG()})),
      h('p',null,'Отговорете вярно на 15 задачи, за да мине Бай Ганьо границата. 4 грешки – и Митничарят ви връща обратно!'),h('button',{class:'btn rose huge',type:'button',onclick:fight},'⚔️ Започни двубоя')));
    function fight(){
      rc();const items=bossItems();let i=0,hearts=4,hp=items.length,dead=false;
      const hb=h('div',{class:'hearts'}),hpb=h('div',{class:'hp'},h('i'));
      const me=h('div',{class:'bmini',html:baiSVG('happy',rankIx())}),off=h('div',{class:'bmini off',html:officerSVG()});
      const top=h('div',{class:'bduel'},h('div',{class:'bside'},me,hb),h('div',{class:'bnum'}),h('div',{class:'bside r'},hpb,off));
      const card=h('div',{class:'bq'});area.replaceChildren(top,card);
      const drawTop=()=>{hb.replaceChildren(...[0,1,2,3].map(j=>h('span',{class:'ht'+(j<hearts?'':' lost')},j<hearts?'❤️':'🖤')));
        hpb.firstChild.style.width=(100*hp/items.length)+'%';top.querySelector('.bnum').textContent=`${Math.min(i+1,items.length)}/${items.length}`};
      drawTop();
      const step=()=>{
        if(dead)return lose();
        if(i>=items.length)return win();
        card.replaceChildren();let answered=false;const sp=items[i];
        renderSpec(sp,card,ok=>{if(answered||ok==='skip')return;answered=true;
          if(ok){hp--;off.classList.remove('hit');void off.offsetWidth;off.classList.add('hit')}
          else{hearts--;me.innerHTML=baiSVG('sad',rankIx());me.classList.remove('hurt');void me.offsetWidth;me.classList.add('hurt');try{buzz([40,60,40])}catch(e){}
            const lostH=hb.children[hearts];if(lostH){lostH.classList.add('breaking')}
            if(hearts<=0)dead=true}
          setTimeout(drawTop,ok?150:450);
          if(dead)setTimeout(()=>{if(area.isConnected)lose()},1400);
        },()=>{i++;if(!dead)me.innerHTML=baiSVG('happy',rankIx());step()});
      };
      function lose(){if(area.dataset.end)return;area.dataset.end=1;rc();S.duel={d:today(),t:Date.now(),tried:1};save();
        area.replaceChildren(h('div',{class:'bend'},h('div',{class:'bbig'},'💀'),h('h3',null,'Митничарят ви върна на границата!'),
          h('p',null,`Стигнахте до задача ${Math.min(i+1,items.length)} от ${items.length}. Грешките отиват в Преговор – поупражнявайте и опитайте пак.`),
          h('button',{class:'btn rose huge',type:'button',onclick:()=>{delete area.dataset.end;fight()}},'Опитай пак')))}
      function win(){if(area.dataset.end)return;area.dataset.end=1;rc();S.boss=S.boss||{};S.boss[wkId()]='won';S.bossMed=(S.bossMed||0)+1;S.xp=(S.xp||0)+200;save();renderStats();
        try{X.checkStickers(false)}catch(e){}
        area.replaceChildren(h('div',{class:'bend win'},h('div',{class:'bvs'},h('div',{class:'bfig',html:baiSVG('proud',rankIx())})),h('div',{class:'bbig'},'🏅'),
          h('h3',null,'Победа! Бай Ганьо мина границата!'),h('p',null,`Останаха ви ${hearts} ❤️. +200 точки и медал за седмицата.`),h('div',{class:'bmed'},`Медали досега: ${S.bossMed}`),
          h('button',{class:'btn rose huge',type:'button',onclick:()=>goTab('today')},'Към Днес')));
        try{sfx('fanfare');buzz([30,50,30,50,120])}catch(e){}}
      step();
    }
    if(window.__duelGo){window.__duelGo=0;fight()}else intro();
  };
  /* ---------- the duel invites the user itself: a popup when the app is opened on a Saturday ----------
     It comes until the duel is won or at least tried that day; after „По-късно" it stays away for two hours.
     S.duel = {d: day, t: when the user last answered, tried: fought and lost today} */
  const DUEL_WAIT=2*60*60*1000;
  function duelDue(){
    if(!isSat()||(S.boss&&S.boss[wkId()]))return false;
    if(Object.keys(S.w||{}).length<10)return false;            // a beginner has no difficult tasks to fight with yet
    const d=S.duel;return !(d&&d.d===today()&&(d.tried||Date.now()-d.t<DUEL_WAIT));
  }
  function duelPop(){
    const answer=()=>{S.duel={d:today(),t:Date.now()};save();ov.remove()};
    const go=h('button',{class:'btn rose huge',type:'button',onclick:()=>{answer();window.__duelGo=1;goTab('boss')}},'⚔️ Започни двубоя');
    const ov=h('div',{class:'cleanov duelov',role:'dialog','aria-modal':'true','aria-labelledby':'duelt'},h('div',{class:'cc'},
      h('div',{class:'bvs'},h('div',{class:'bfig',html:baiSVG('proud',rankIx())}),h('b',null,'VS'),h('div',{class:'bfig',html:officerSVG()})),
      h('h3',{id:'duelt'},'Съботен двубой'),
      h('p',null,'Митничарят не пуска Бай Ганьо през границата! Отговорете на 15 задачи и го победете. Имате 4 ❤️ – всяка грешка взима едно.'),
      h('p',{class:'duelw'},'🏅 Медал и +200 точки – само днес'),
      h('div',{class:'duelb'},go,h('button',{class:'btn alt',type:'button',onclick:answer},'По-късно'))));
    ov.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();answer()}});
    try{ttsStop()}catch(e){}document.body.append(ov);try{go.focus({preventScroll:true})}catch(e){}
  }
  let duelT=0;
  function duelCheck(opened){
    clearTimeout(duelT);
    if(document.visibilityState==='hidden'||document.querySelector('.duelov')||S.tab==='boss'||!duelDue())return;
    /* coming back in the middle of a lesson or a round: it waits until that is finished. Another popup also goes first */
    const busy=document.querySelector('.cleanov,.rpostov')||(!opened&&(document.body.classList.contains('playing')||$p().querySelector('.done-card')));
    if(busy){duelT=setTimeout(()=>duelCheck(opened),2000);return}
    duelPop();
  }
  const duelOpen=()=>setTimeout(()=>duelCheck(true),300);
  if(document.readyState==='complete')duelOpen();else addEventListener('load',duelOpen,{once:true});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')setTimeout(()=>duelCheck(false),300)});

  /* =============== 3. perfect rounds =============== */
  const _ls=logSession;
  logSession=function(g,c,n,retry){
    const r=_ls.apply(this,arguments);
    try{if(g!=='blitz'&&!retry&&n>=5&&c===n){S.perfN=(S.perfN||0)+1;window.__perf=S.perfN;save();try{X.checkStickers(false)}catch(e){}}later()}catch(e){}
    return r;
  };
  new MutationObserver(ms=>{for(const mu of ms)for(const n of mu.addedNodes){if(n.nodeType!==1)continue;
    const c=n.matches('.done-card')?n:n.querySelector&&n.querySelector('.done-card');
    if(c&&window.__perf&&!c.dataset.perf){const N=window.__perf;window.__perf=0;c.dataset.perf=1;
      setTimeout(()=>{if(!c.isConnected)return;c.classList.add('perfect');const st=c.querySelector('.stars');
        const b=h('div',{class:'perfb'},'🌟 Перфектен рунд! ',h('small',null,`№${N}`));if(st)st.after(b);else c.prepend(b);try{sfx('fanfare')}catch(e){}},150)}}}).observe($p(),{childList:true,subtree:true});

  /* =============== animations 1 + 2: flying points and the mini Бай Ганьо =============== */
  let px=innerWidth/2,py=innerHeight/2;
  document.addEventListener('pointerdown',e=>{px=e.clientX;py=e.clientY},true);
  const mini=h('div',{class:'bmini2','aria-hidden':'true'});document.body.append(mini);
  const HANDS='<g class="hands"><ellipse cx="46" cy="66" rx="11" ry="8" fill="#F1C3A0" stroke="#E2A07D" stroke-width="1.5"/><ellipse cx="74" cy="66" rx="11" ry="8" fill="#F1C3A0" stroke="#E2A07D" stroke-width="1.5"/><path d="M40 63 v6 M45 62 v8 M50 63 v6 M70 63 v6 M75 62 v8 M80 63 v6" stroke="#E2A07D" stroke-width="1.2"/></g></svg>';
  let miniMood='';
  function setMini(m,anim){
    const lv=rankIx();const key=m+lv;
    if(miniMood!==key){miniMood=key;mini.innerHTML=m==='eyes'?baiSVG('sad',lv).replace(/<\/svg>\s*$/,HANDS):baiSVG(m,lv)}
    if(anim){mini.classList.remove('nod','twirl','dance','oops');void mini.offsetWidth;mini.classList.add(anim)}
  }
  function syncMini(){mini.classList.toggle('show',inTask()&&!document.querySelector('.cleanov')&&!$p().querySelector('.boss .bq'))}
  /* a new round or game starts with a fresh combo */
  const rc=()=>{try{X.resetCombo&&X.resetCombo()}catch(e){}};
  const _sq=startQuiz;startQuiz=function(){rc();return _sq.apply(this,arguments)};
  let lastTab=S.tab;
  new MutationObserver(()=>{clearTimeout(syncMini._t);syncMini._t=setTimeout(syncMini,60)}).observe($p(),{childList:true,subtree:true});
  setMini('happy');
  const _rec=rec;
  rec=function(word,ok){
    const x0=S.xp||0;const r=_rec.apply(this,arguments);
    try{
      const gain=(S.xp||0)-x0;
      if(ok&&gain>0&&!RM()){const f=h('div',{class:'flyp'+(gain>=30?' big':gain>=20?' mid':'')},'+'+gain);{const z=pageZoom();f.style.left=px/z+'px';f.style.top=py/z+'px'}document.body.append(f);
        f.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-110%) scale(1.15)',opacity:1,offset:.25},{transform:'translate(-50%,-260%) scale(1)',opacity:0}],{duration:950,easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>f.remove()}
      const cb=X.combo?X.combo():0;
      if(ok){if(cb>=10)setMini('laugh','dance');else if(cb>=3)setMini('proud','twirl');else setMini('happy','nod')}
      else setMini('eyes','oops');
      syncMini();checkRoad();
    }catch(e){}
    return r;
  };

  /* =============== animation 4: the progress bar sparkles at every quarter =============== */
  let lastQ={};
  new MutationObserver(()=>{const i=$p().querySelector('.bar .prog i');if(!i)return;const w=parseFloat(i.style.width)||0;const key=S.tab;
    const q=Math.floor(w/25),was=lastQ[key];lastQ[key]=q;
    if(was!=null&&q>was&&q>=1&&q<=3&&!RM()){const pr=i.parentNode;pr.classList.remove('spark');void pr.offsetWidth;pr.classList.add('spark');
      const s=h('span',{class:'qstar','aria-hidden':'true'},'✨');s.style.left=w+'%';pr.append(s);setTimeout(()=>s.remove(),1200)}
    if(w===0)lastQ[key]=0;}).observe($p(),{childList:true,subtree:true});

  /* =============== Днес and Аз layout =============== */
  panelLayer({
    pre(){if(S.tab!==lastTab){lastTab=S.tab;rc()}},
    post(){
    try{
      if(S.tab==='today'&&!(S.run&&S.run.today)){
        const a=$p().querySelector('.today');if(!a)return;
        const hero=a.querySelector(':scope > .thero');if(hero)hero.remove();
        const tg=a.querySelector('.tg');const extra=[bossCard(),roadStrip()].filter(Boolean);
        if(tg)extra.reverse().forEach(x=>tg.querySelector('.quests')?tg.querySelector('.quests').after(x):tg.append(x));else extra.forEach(x=>a.prepend(x));
      }else if(S.tab==='prog'){
        const sec=h('section',{class:'sect azhero'},heroBlock(),flameCard(),
          h('div',{class:'azstats'},h('span',null,`🌟 Перфектни рундове: ${S.perfN||0}`),h('span',null,`🏅 Медали от Митничаря: ${S.bossMed||0}`),h('span',null,`👑 Корони: ${S.crowns||0}`)));
        const ph=$p().querySelector('.phead');let ref=ph?ph.nextSibling:$p().firstChild;while(ref&&ref.classList&&ref.classList.contains('how'))ref=ref.nextSibling;
        $p().insertBefore(sec,ref||null);
      }
      if(S.roadPend!=null)later();
    }catch(e){}
  }
  });
  try{checkRoad();if(S.tab==='today'||S.tab==='prog')renderPanel()}catch(e){}
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const X=window.__V25||{};const baiSVG=X.baiSVG||(()=>'');const rankIx=X.rankIx||(()=>0);
  /* ================= 2. the musical ladder: every correct answer in a row is one note higher ================= */
  let A2=null;
  const SCALE=[0,2,4,5,7,9,11];
  function note(step){
    if(!opt('sfx',true))return;
    try{A2=A2||new (window.AudioContext||window.webkitAudioContext)();if(A2.state==='suspended')A2.resume();
      const n=Math.min(step,15)-1,semi=12*Math.floor(n/7)+SCALE[n%7],f=783.99*Math.pow(2,semi/12),t=A2.currentTime+.01;
      const tone=(fr,st,dur,vol,type)=>{const o=A2.createOscillator(),g=A2.createGain();o.type=type||'sine';o.frequency.setValueAtTime(fr,t+st);
        g.gain.setValueAtTime(.0001,t+st);g.gain.exponentialRampToValueAtTime(vol,t+st+.012);g.gain.exponentialRampToValueAtTime(.0001,t+st+dur);o.connect(g).connect(A2.destination);o.start(t+st);o.stop(t+st+dur+.05)};
      tone(f,0,.5,.15);tone(f*2,0,.22,.035);
      if(step===3||step===6||step===10){tone(f*1.25,.08,.45,.07,'triangle');tone(f*1.5,.16,.55,.07,'triangle')}   // a little chord when the combo goes up
    }catch(e){}
  }
  const _sfx=sfx;
  sfx=function(kind){if(kind==='ding'&&window.__ladder){const s=window.__ladder;window.__ladder=0;note(s);return}return _sfx.apply(this,arguments)};
  const _rec=rec;
  rec=function(word,ok){
    window.__ladder=ok?((X.combo?X.combo():0)+1):0;
    try{return _rec.apply(this,arguments)}finally{window.__ladder=0}
  };
  /* ================= 14. Бай Ганьо reacts to the result of a round ================= */
  const L3=['Браво бе! Чак хоро ще ти играя!','Ха така! Цяла Европа да ни гледа!','Перфектно бе! Аз съм горд!'],
        L2=['Хубаво, хубаво! Още малко и ще е перфектно.','Добре се справи! Следващия път – три звезди!','Тъй, тъй! Вървим нагоре!'],
        L1=['Нищо, утре пак!','Ех, бива. Почиваме и пак!','Нищо бе! Утре ще е по-добре.'],
        L0=['Не се отказвай! И аз първия път нищо не знаех.','Нищо бе! Опитай пак – ще стане!'];
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  const _ls=logSession;
  logSession=function(){const r=_ls.apply(this,arguments);window.__lastPct=typeof r==='number'?r:null;return r};
  new MutationObserver(ms=>{for(const mu of ms)for(const n of mu.addedNodes){if(n.nodeType!==1)continue;
    const c=n.matches('.done-card')?n:n.querySelector&&n.querySelector('.done-card');
    if(c&&window.__lastPct!=null&&!c.dataset.bai){c.dataset.bai=1;const p=window.__lastPct;window.__lastPct=null;
      setTimeout(()=>{if(!c.isConnected)return;
        const st=p>=90?3:p>=70?2:p>=40?1:0;const mood=st===3?'laugh':st===2?'happy':'happy';
        const box=h('div',{class:'dbai '+(st===3?'dance':st===2?'nodr':'shrug')},h('div',{class:'dbf',html:baiSVG(mood,rankIx())}),
          st<2?h('span',{class:'shr','aria-hidden':'true'},'🤷'):null,h('div',{class:'dbs'},pick(st===3?L3:st===2?L2:st===1?L1:L0)));
        const anchor=c.querySelector('.dchips')||c.querySelector('.acc')||c.querySelector('.stars');
        if(anchor&&anchor.parentNode===c)anchor.after(box);else c.prepend(box);
        const f=box.querySelector('.dbf');if(f){f.classList.add('talk');setTimeout(()=>f.classList.remove('talk'),1400)}
      },250)}}}).observe($p(),{childList:true,subtree:true});
  /* ================= 13 + 11: hello when the app opens, the day's quests dealt like cards ================= */
  function hello(){const hr=new Date().getHours();
    if(hr>=5&&hr<11)return pick(['Добро утро, бе! Кафенце и английски?','Добро утро! Ранното пиле английски учи!']);
    if(hr<18&&hr>=11)return pick(['Добър ден! Хайде на урока!','Добър ден, бе! Англичаните вече ни чакат.']);
    if(hr<22&&hr>=18)return pick(['Добър вечер! Едно рундче преди вечеря?','Добър вечер! Хайде, едно кратко!']);
    return pick(['Ей, още не спиш? Хайде, едно кратко!','Лека нощ почти… но първо едно рундче!']);}
  panelLayer({post(){
    try{
      if(S.tab!=='today'||(S.run&&S.run.today))return;
      const card=$p().querySelector('.baicard');
      if(card&&!window.__greeted){window.__greeted=1;const fig=card.querySelector('.baifig'),say=card.querySelector('.baisay');
        if(fig){fig.classList.add('enter');say.textContent=hello();say.style.visibility='hidden';
          setTimeout(()=>{if(!card.isConnected)return;fig.classList.remove('enter');say.style.visibility='';say.classList.remove('pop2');void say.offsetWidth;say.classList.add('pop2');
            fig.classList.add('talk');setTimeout(()=>fig.classList.remove('talk'),1400);
            const w=h('span',{class:'wave','aria-hidden':'true'},'👋');card.append(w);setTimeout(()=>w.remove(),2700);try{buzz(15)}catch(e){}},1200)}}
      const q=$p().querySelector('.quests');
      if(q&&S.dqShown!==today()){S.dqShown=today();save();q.classList.add('reveal');
        [350,750,1150].forEach((t,i)=>setTimeout(()=>{if(q.isConnected){try{if(opt('sfx',true)&&window.__tick)window.__tick(20)}catch(e){}try{buzz(8)}catch(e){}}},t+200))}
    }catch(e){}
  }});
  try{if(S.tab==='today')renderPanel()}catch(e){}
})();
;
(function(){
  /* "on" (default): animate even when the phone asks to reduce motion · "auto": follow the phone · "off": no animations */
  const MQ='prefers-reduced-motion';
  const realMM=window.matchMedia?window.matchMedia.bind(window):null;
  const phoneReduce=()=>{try{return !!(realMM&&realMM('('+MQ+': reduce)').matches)}catch(e){return false}};
  const mode=()=>opt('motion','on');
  if(realMM)window.matchMedia=function(q){
    if(typeof q==='string'&&q.includes(MQ)){const m=mode();const want=/reduce/.test(q);
      const reduce=m==='off'?true:m==='on'?false:phoneReduce();
      const res=realMM(q);return {matches:want?reduce:!reduce,media:q,onchange:null,addListener(){},removeListener(){},addEventListener(){},removeEventListener(){},dispatchEvent(){return false}}}
    return realMM(q)};
  function apply(){
    const m=mode();
    if(m==='off')document.documentElement.setAttribute('data-motion','off');else document.documentElement.removeAttribute('data-motion');
    /* the stylesheet's reduce-motion blocks only count when the learner chose "follow the phone" */
    for(const sh of document.styleSheets){let rules;try{rules=sh.cssRules}catch(e){continue}
      for(const r of rules){if(!(r instanceof CSSMediaRule))continue;
        if(r.__mq==null&&r.media.mediaText.includes(MQ))r.__mq=r.media.mediaText;
        if(r.__mq!=null){const want=m==='auto'?r.__mq:'not all';if(r.media.mediaText!==want){try{r.media.mediaText=want}catch(e){}}}}}
  }
  apply();
  const OPTS=[['on','✨','Включени'],['auto','📱','Като телефона'],['off','⏸️','Изключени']];
  progLayer(function(p){
    const cur=mode();
    const row=h('div',{class:'tsz',role:'group','aria-label':'Анимации'},OPTS.map(([k,ic,lb])=>
      h('button',{type:'button','aria-pressed':cur===k?'true':'false',onclick:()=>{setOpt('motion',k);apply();renderPanel();try{document.getElementById('motionSec').scrollIntoView({block:'center'})}catch(e){}}},
        h('span',{style:'font-size:20px'},ic),h('small',null,lb))));
    const sec=h('section',{class:'sect',id:'motionSec'},h('h3',null,'Анимации'),
      h('p',{class:'muted'},'Бай Ганьо, звездите, огънят и всички движения. „Като телефона" ги спира, ако на телефона е включено „Премахване на анимациите".'+(phoneReduce()?' На този телефон в момента тази настройка е включена.':'')),row);
    const ref=p.querySelector('#tsizeSec');if(ref&&ref.nextSibling)ref.parentNode.insertBefore(sec,ref.nextSibling);else p.append(sec);
  });
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const X=window.__V25||{};const baiSVG=X.baiSVG||(()=>'');const rankIx=X.rankIx||(()=>0);
  const learnedN=()=>Object.values(S.w||{}).filter(x=>x>=2).length;
  const goTab=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const canHear=()=>{try{return !!(TTS&&TTS.ok&&TTS.v&&TTS.v.length)}catch(e){return false}};
  const sayEn=(t,o)=>{try{if(canHear())say(t,o||{})}catch(e){}};
  /* ---------- words the dictionary does not have (starter only) ---------- */
  const XW={hello:['здравей, здравейте','👋'],goodbye:['довиждане','🙋'],'thank you':['благодаря','🙏'],sorry:['съжалявам; извинете','😔'],ok:['добре, окей','👌'],
    a:['един, една (преди съгласна)','1️⃣'],an:['един, една (преди гласна)','1️⃣'],the:['определителен член: -ът, -та, -то, -те','👉'],
    am:['съм (с I)','🙋'],is:['е (с he, she, it)','👤'],are:['са, сме, си (с you, we, they)','👥'],does:['do за he, she, it (въпрос)','❓'],
    can:['мога','💪'],"don't":['не (пред глагол)','🚫'],has:['има (за he, she, it)','🤲'],
    taxi:['такси','🚕'],hotel:['хотел','🏨'],pizza:['пица','🍕'],football:['футбол','⚽'],bus:['автобус','🚌'],computer:['компютър','💻'],banana:['банан','🍌'],
    radio:['радио','📻'],sport:['спорт','🏅'],film:['филм','🎬'],music:['музика','🎵'],bank:['банка','🏦'],chocolate:['шоколад','🍫'],police:['полиция','🚓'],
    doctor:['лекар, доктор','🧑‍⚕️'],restaurant:['ресторант','🍽️'],salad:['салата','🥗'],tomato:['домат','🍅'],lemon:['лимон','🍋'],piano:['пиано','🎹'],
    camera:['камера, фотоапарат','📷'],internet:['интернет','🌐'],menu:['меню','📋'],park:['парк','🌳'],tea:['чай','🍵'],coffee:['кафе','☕']};
  /* ---------- example sentences for the small words ---------- */
  const EX={I:['___ am a teacher.','Аз съм учител.'],you:['Are ___ hungry?','Гладен ли си?'],he:['This is Tom. ___ is my friend.','Това е Том. Той е мой приятел.'],
    she:['This is Anna. ___ is a doctor.','Това е Ана. Тя е лекарка.'],it:['I have a cat. ___ is black.','Имам котка. Тя е черна.'],we:['Ivan and I are friends. ___ are happy.','Иван и аз сме приятели. Ние сме щастливи.'],
    they:['Tom and Anna are at home. ___ are tired.','Том и Ана са у дома. Те са уморени.'],me:['Can you help ___?','Можеш ли да ми помогнеш?'],
    my:['___ name is Maria.','Казвам се Мария.'],your:['What is ___ name?','Как се казваш?'],his:['Tom loves ___ dog.','Том обича кучето си.'],
    her:['Anna is with ___ mother.','Ана е с майка си.'],our:['This is ___ house.','Това е нашата къща.'],their:['The children are with ___ father.','Децата са с баща си.'],
    a:['I have ___ dog.','Имам куче.'],an:['I eat ___ apple every day.','Ям по една ябълка всеки ден.'],the:['___ sun is hot today.','Слънцето е горещо днес.'],
    this:['___ is my phone.','Това е моят телефон.'],that:['Look at ___ bird over there!','Виж онази птица там!'],these:['___ shoes are new.','Тези обувки са нови.'],
    those:['___ houses over there are old.','Онези къщи там са стари.'],in:['The milk is ___ the fridge.','Млякото е в хладилника.'],on:['The book is ___ the table.','Книгата е на масата.'],
    at:['I am ___ home.','У дома съм.'],under:['The cat is ___ the bed.','Котката е под леглото.'],near:['The shop is ___ my house.','Магазинът е близо до къщата ми.'],
    'next to':['Sit ___ me.','Седни до мен.'],behind:['The garden is ___ the house.','Градината е зад къщата.'],between:['The bank is ___ the shop and the café.','Банката е между магазина и кафенето.'],
    to:['I go ___ work by bus.','Ходя на работа с автобус.'],from:['I am ___ Bulgaria.','От България съм.'],with:['I live ___ my family.','Живея със семейството си.'],
    for:['This gift is ___ you.','Този подарък е за теб.'],of:['A cup ___ coffee, please.','Чаша кафе, моля.'],about:['This book is ___ London.','Тази книга е за Лондон.'],
    and:['I like tea ___ coffee.','Обичам чай и кафе.'],but:["I like tea, ___ I don't like coffee.",'Обичам чай, но не обичам кафе.'],or:['Tea ___ coffee?','Чай или кафе?'],
    because:['I am happy ___ it is Friday.','Щастлив съм, защото е петък.'],so:['It is cold, ___ I stay at home.','Студено е, затова си стоя у дома.'],if:['Call me ___ you are free.','Обади ми се, ако си свободен.'],
    what:['___ is your name?','Как се казваш?'],who:['___ is that man?','Кой е онзи мъж?'],where:['___ is the bank?','Къде е банката?'],when:['___ is your birthday?','Кога е рожденият ти ден?'],
    why:['___ are you sad?','Защо си тъжен?'],how:['___ are you?','Как си?'],which:['___ bag is yours?','Коя чанта е твоята?'],
    am:['I ___ tired.','Уморен съм.'],is:['She ___ my sister.','Тя е моята сестра.'],are:['We ___ at home.','Ние сме у дома.'],not:['I am ___ hungry.','Не съм гладен.'],
    do:['___ you like pizza?','Обичаш ли пица?'],does:['___ he work here?','Той работи ли тук?'],"don't":["I ___ like milk.",'Не обичам мляко.'],
    can:['I ___ swim.','Мога да плувам.'],have:['I ___ two children.','Имам две деца.'],has:['She ___ a car.','Тя има кола.']};
  /* ---------- letters and sounds ---------- */
  const SOUNDS=[
    ['w','„w" се чете като кратко „у"',[['water','уотър','вода'],['window','уиндоу','прозорец'],['we','уи','ние']]],
    ['th','„th" – върхът на езика между зъбите, нещо между „т" и „д"',[['three','θрий','три'],['this','ðис','това'],['mother','мáðър','майка']]],
    ['h','„h" е съвсем леко „х" – като издишване',[['hello','хелóу','здравей'],['house','хаус','къща'],['hat','хат','шапка']]],
    ['j','„j" се чете „дж"',[['job','джоб','работа'],['juice','джус','сок'],['June','джун','юни']]],
    ['y','„y" в началото е „й", в края – „ай" или „и"',[['yes','йес','да'],['my','май','мой'],['happy','хéпи','щастлив']]],
    ['ee / ea','„ee" и „ea" обикновено са дълго „и"',[['tree','трий','дърво'],['see','сий','виждам'],['tea','тий','чай']]],
    ['oo','„oo" е „у" – кратко или дълго',[['book','бук','книга'],['food','фууд','храна'],['school','скуул','училище']]],
    ['sh / ch','„sh" е „ш", „ch" е „ч"',[['shop','шоп','магазин'],['she','ший','тя'],['cheese','чийз','сирене']]],
    ['igh','„igh" се чете „ай" – „gh" мълчи',[['night','найт','нощ'],['light','лайт','светлина'],['high','хай','висок']]],
    ['тихо e','„e" в края мълчи, но прави гласната пред нея „дълга": a → „ей", i → „ай"',[['cake','кейк','торта'],['name','нейм','име'],['five','файв','пет']]],
    ['c','„c" е „к", но пред e, i, y е „с"',[['cat','кет','котка'],['city','сити','град'],['nice','найс','хубав']]],
    ['ph / ck','„ph" е „ф", „ck" е просто „к"',[['phone','фоун','телефон'],['photo','фóутоу','снимка'],['black','блек','черен']]],
    ['kn','„k" пред „n" мълчи',[['know','ноу','знам'],['knife','найф','нож'],['knee','ний','коляно']]]];
  /* ---------- short phrases ---------- */
  const PH={
    meet:[['My name is Maria.','Казвам се Мария.'],['I am from Bulgaria.','От България съм.'],['Nice to meet you.','Приятно ми е.'],['How are you?','Как си?'],["I'm fine, thank you.",'Добре съм, благодаря.']],
    like:[['I like coffee.','Обичам кафе.'],["I don't like milk.",'Не обичам мляко.'],['Do you like tea?','Обичаш ли чай?'],['Yes, I do.','Да, обичам.'],["No, I don't.",'Не, не обичам.'],['I love pizza.','Обожавам пица.'],['I like this film.','Харесва ми този филм.']],
    have:[['I have a brother.','Имам брат.'],['She has a cat.','Тя има котка.'],['Do you have a car?','Имаш ли кола?'],['I have two children.','Имам две деца.'],['We have a big house.','Имаме голяма къща.']],
    where:[['Where is the bank?','Къде е банката?'],['It is here.','Тук е.'],['It is over there.','Ей там е.'],['The cat is under the table.','Котката е под масата.'],['Is it near?','Близо ли е?']],
    dialog:[['Hello! How are you?','Здравей! Как си?'],["I'm fine, thank you. And you?",'Добре съм, благодаря. А ти?'],["Good! What's your name?",'Добре! Как се казваш?'],['My name is Maria.','Казвам се Мария.'],['Nice to meet you, Maria.','Приятно ми е, Мария.'],['Nice to meet you too!','И на мен!']]};
  /* ---------- the path ---------- */
  const P_TOPIC={
    known:['👋','Вече знаете тези думи!','Думи, които звучат почти като на български.',['taxi','hotel','pizza','football','bus','computer','banana','menu','music','bank','chocolate','doctor']],
    greet:['🙋','Поздрави','Най-важните думи за всеки разговор.',['hello','goodbye','yes','no','please','thank you','sorry','ok']],
    nums:['🔢','Числата от 1 до 10','',['one','two','three','four','five','six','seven','eight','nine','ten']],
    colors:['🎨','Цветове','',['red','blue','green','yellow','black','white']],
    family:['👪','Семейство','',['family','mother','father','brother','sister','child']],
    food:['🍞','Храна и напитки','',['bread','water','coffee','tea','milk','apple','cheese']]};
  const P_FN={
    pron:['🙋','Аз, ти, той…','Служебни думи: лични местоимения.',['I','you','he','she','it','we','they']],
    poss:['🫵','Моят, твоят…','Служебни думи: притежание.',['me','my','your','his','her','our','their']],
    be:['🟰','am, is, are','Глаголът „съм": I am, he is, we are.',['am','is','are','not']],
    art:['👉','a, the, this, that','Служебни думи: членове и показателни.',['a','an','the','this','that','these','those']],
    place:['📍','Къде? – предлози','Служебни думи: в, на, под, до, зад, между.',['in','on','at','under','near','next to','behind','between']],
    help:['🧩','do, can, have','Помощни глаголи за въпроси и отрицания.',['do','does',"don't",'can','have','has']],
    small:['🔗','към, от, с, за…','Служебни думи: малки предлози.',['to','from','with','for','of','about']],
    conj:['➕','и, но, или, защото','Служебни думи: съюзи.',['and','but','or','because','so','if']],
    ques:['❓','Въпросителни думи','Кой? Какво? Къде? Кога? Защо? Как?',['what','who','where','when','why','how','which']]};
  const P_PHR={meet:['🤝','Запознанство','Първите изречения за себе си.'],like:['❤️','Харесвам / не харесвам',''],have:['🤲','Имам…',''],where:['🗺️','Къде е…?',''],dialog:['💬','Първият ви разговор','Цял малък диалог – вече можете!']};
  const ORDER=['T:known','S:1','T:greet','F:pron','P:meet','F:poss','T:nums','H:1','F:be','T:colors','S:2','F:art','H:2','T:family','F:place','H:3','T:food','F:help','P:like','H:4','F:small','P:have','H:5','F:conj','P:where','F:ques','H:6','H:7','H:8','P:dialog','X:tr','R'];
  /* =================== „Пътят напред" – the road after Първи стъпки =================== */
  const UNITS=[['🧳','Подготовка за пътя'],['✈️','На летището'],['🛫','В самолета'],['🏙️','Първият ден в Лондон'],['🛍️','Пазаруване'],['🗓️','Планове'],['🍽️','В ресторанта'],['👋','Сбогом, Лондон']];
  /* four main lessons a part; the other lessons of a part are placed among them by PX (below). A drill never comes before the lesson that explains it. */
  const ORDER2=['W:u1','G:pres','G:freq','Y:s1', 'W:u2','G:there','G:dem','Y:d1', 'W:u3','G:cont','G:contvs','Y:s2', 'W:u4','G:was','G:past','Y:s3',
                'W:u5','G:comp','G:much','Y:d2', 'W:u6','G:going','G:will','Y:d3', 'W:u7','G:would','G:some1','Y:d4', 'W:u8','G:adv','G:think','Y:s4'];
  const W2={u1:['Ежедневие',['get up','breakfast','wash','work','lunch','dinner','sleep','start','finish','home']],
    u2:['Пътуване',['airport','ticket','passport','suitcase','plane','flight','seat','gate','late','early','luggage']],
    u3:['Какво правим?',['read','write','watch','listen','talk','sit','wait','look','fly','stand']],
    u4:['Градът',['street','bridge','river','museum','park','square','map','city','church','building']],
    u5:['Дрехи и цени',['shirt','jacket','dress','hat','trousers','cheap','expensive','size','price','buy']],
    u6:['Времето',['weather','sun','rain','snow','cold','hot','warm','wind','cloud','weekend']],
    u7:['Менюто и сметката',['menu','table','waiter','order','soup','fish','meat','bill','tip','chicken']],
    u8:['Чувства',['happy','sad','tired','angry','excited','bored','interesting','beautiful','wonderful','terrible']]};
  /* grammar: [title, explanation html, [[sentence with ___, answer, [wrong, wrong], bg], …]] */
  const G2={
    freq:['Колко често?',`<table class="gtab"><tr><td><b>always</b></td><td>винаги</td></tr><tr><td><b>usually</b></td><td>обикновено</td></tr><tr><td><b>often</b></td><td>често</td></tr><tr><td><b>sometimes</b></td><td>понякога</td></tr><tr><td><b>never</b></td><td>никога</td></tr></table>
      <ul class="gl"><li>Стои <b>пред</b> глагола: <i>I always drink coffee.</i></li><li>Но <b>след</b> am / is / are: <i>He is never late.</i></li><li>⚠ <i>never</i> вече значи „не": <i>I never eat meat</i> – не <i>I don't never…</i></li></ul>`,
      [['I ___ drink coffee in the morning.','always',['never','sometimes'],'Винаги пия кафе сутрин.'],['She ___ eats meat. She is a vegetarian.','never',['always','often'],'Тя никога не яде месо. Вегетарианка е.'],
       ['We ___ go to the park on Sundays.','often',['never','always'],'Често ходим в парка в неделя.'],['He is ___ late for work.','never',['always','usually'],'Той никога не закъснява за работа.'],
       ['I ___ watch TV in the evening.','sometimes',['always','never'],'Понякога гледам телевизия вечер.'],['They ___ have lunch at one.','usually',['never','sometimes'],'Обикновено обядват в един.']]],
    time:['Колко е часът?',`<div class="gform">❓ What time is it?   ✔ It is …</div><table class="gtab"><tr><td>7:00</td><td>seven <b>o'clock</b></td></tr><tr><td>7:10</td><td>ten <b>past</b> seven</td></tr><tr><td>7:15</td><td><b>quarter past</b> seven</td></tr>
      <tr><td>7:30</td><td><b>half past</b> seven</td></tr><tr><td>7:45</td><td><b>quarter to</b> eight</td></tr><tr><td>7:50</td><td>ten <b>to</b> eight</td></tr></table>
      <ul class="gl"><li><b>past</b> = „и" (след часа), <b>to</b> = „без" (до следващия час).</li><li>„В" колко часа = <b>at</b>: <i>at six o'clock</i>.</li></ul>`,
      [["It is seven ___.","o'clock",['half','past'],'Седем часа е.'],['It is half ___ two.','past',['to','at'],'Два и половина е.'],['It is quarter ___ nine.','to',['past','at'],'Девет без петнайсет е.'],
       ['I get up ___ six o\'clock.','at',['in','on'],'Ставам в шест часа.'],['It is ten ___ four.','past',['to','at'],'Четири и десет е.'],['What ___ is it?','time',['hour','clock'],'Колко е часът?']]],
    there:['There is / there are – „има"',`<div class="gform">✔ <b>There is</b> + едно   /   <b>There are</b> + много</div><p class="gex"><i>There is a café.</i> – Има кафене.<br><i>There are two gates.</i> – Има два изхода.</p>
      <div class="gform">❓ <b>Is there…? Are there…?</b>   ✖ <b>There isn't / There aren't</b></div>
      <ul class="gl"><li><b>some</b> в твърдение, <b>any</b> във въпрос и отрицание: <i>Are there any taxis?</i></li><li>⚠ „Има" тук не е <i>have</i> и не е <i>it has</i>: <i>There is a bank here.</i></li></ul>`,
      [['There ___ a café at the airport.','is',['are','has'],'На летището има кафене.'],['There ___ two gates for London.','are',['is','have'],'Има два изхода за Лондон.'],
       ['___ there a bank near here?','Is',['Are','Has'],'Има ли банка наблизо?'],['Are there ___ taxis outside?','any',['some','a'],'Има ли таксита отвън?'],
       ['There are ___ people in the queue.','some',['any','a'],'На опашката има няколко души.'],['There ___ any seats by the window.',"aren't",["isn't","don't"],'Няма места до прозореца.']]],
    pres:['Той работи, тя пътува',`<table class="gtab"><tr><td>I / you / we / they</td><td>work, go, have</td></tr><tr><td>he / she / it</td><td>work<b>s</b>, go<b>es</b>, <b>has</b></td></tr></table>
      <ul class="gl"><li>-s: <i>works, lives</i>; -es: <i>goes, watches</i>; y → ies: <i>fly → flies</i>.</li><li>Въпрос: <i><b>Does</b> he work?</i> – без -s. Отрицание: <i>He <b>doesn't</b> work.</i></li></ul>`,
      [['Bai Ganyo ___ in Sofia.','lives',['live','living'],'Бай Ганьо живее в София.'],['She ___ to work by bus.','goes',['go','gos'],'Тя ходи на работа с автобус.'],
       ['He ___ TV every evening.','watches',['watch','watchs'],'Той гледа телевизия всяка вечер.'],['___ he speak English?','Does',['Do','Is'],'Той говори ли английски?'],
       ["She doesn't ___ coffee.",'drink',['drinks','drinking'],'Тя не пие кафе.'],['My son ___ two dogs.','has',['have','haves'],'Синът ми има две кучета.']]],
    cont:['Какво правиш сега?',`<div class="gform">am / is / are + глагол<b>-ing</b></div><p class="gex"><i>I am reading.</i> – Чета (в момента).<br><i>She is sleeping.</i> – Тя спи (сега).</p>
      <ul class="gl"><li>Въпрос: <i><b>Are</b> you reading?</i> Отрицание: <i>He <b>isn't</b> sleeping.</i></li><li>write → writ<b>ing</b> (без e), sit → si<b>tt</b>ing.</li><li>Подсказки: <i>now, at the moment, Look!</i></li></ul>`,
      [['I am ___ a book now.','reading',['read','reads'],'В момента чета книга.'],['She ___ sleeping.','is',['are','am'],'Тя спи.'],['They are ___ for the plane.','waiting',['wait','waits'],'Те чакат самолета.'],
       ['___ you listening to me?','Are',['Is','Do'],'Слушаш ли ме?'],["He isn't ___ a letter.",'writing',['write','writeing'],'Той не пише писмо.'],['Look! The plane is ___.','flying',['fly','flies'],'Виж! Самолетът лети.']]],
    contvs:['Сега или винаги?',`<table class="gtab"><tr><th>винаги, обикновено</th><th>сега, в момента</th></tr><tr><td><i>I drink tea every day.</i></td><td><i>I am drinking tea now.</i></td></tr><tr><td>every day, always, usually</td><td>now, at the moment, Look!</td></tr></table>
      <ul class="gl"><li>⚠ like, love, know, want, need обикновено са без -ing: <i>I want a coffee</i> – не <i>I am wanting</i>.</li></ul>`,
      [['I usually ___ tea.','drink',['am drinking','drinking'],'Обикновено пия чай.'],['Look! He ___ coffee now.','is drinking',['drinks','drink'],'Виж! Той пие кафе сега.'],
       ['She ___ to work every day.','walks',['is walking','walk'],'Тя ходи пеша на работа всеки ден.'],['We ___ TV at the moment.','are watching',['watch','watches'],'В момента гледаме телевизия.'],
       ['I ___ a new phone.','want',['am wanting','wants'],'Искам нов телефон.'],['Where are you? I ___ at the gate.','am waiting',['wait','waits'],'Къде си? Чакам на изхода.']]],
    was:['Бях, беше – was / were',`<table class="gtab"><tr><td>I / he / she / it</td><td><b>was</b></td><td><b>wasn't</b></td></tr><tr><td>you / we / they</td><td><b>were</b></td><td><b>weren't</b></td></tr></table>
      <ul class="gl"><li>Въпрос: <i><b>Was</b> he…? <b>Were</b> you…?</i></li><li>Подсказки: <i>yesterday, last night, last week, two days ago</i>.</li></ul>`,
      [['I ___ in London yesterday.','was',['were','am'],'Вчера бях в Лондон.'],['They ___ very tired.','were',['was','are'],'Те бяха много уморени.'],
       ['The museum ___ open.',"wasn't",["weren't","didn't"],'Музеят не беше отворен.'],['___ you at home last night?','Were',['Was','Did'],'Вкъщи ли беше снощи?'],
       ['It ___ cold last week.','was',['were','is'],'Миналата седмица беше студено.'],['We ___ late for the bus.',"weren't",["wasn't","didn't"],'Не закъсняхме за автобуса.']]],
    past:['Какво направи вчера?',`<div class="gform">правилни: глагол + <b>-ed</b></div><p class="gex"><i>work → worked, visit → visited, stay → stayed</i></p>
      <div class="gform">неправилни – наизуст</div><table class="gtab"><tr><td>go → <b>went</b></td><td>see → <b>saw</b></td><td>eat → <b>ate</b></td></tr><tr><td>have → <b>had</b></td><td>buy → <b>bought</b></td><td>take → <b>took</b></td></tr><tr><td>make → <b>made</b></td><td>come → <b>came</b></td><td>get → <b>got</b></td></tr></table>
      <ul class="gl"><li>Еднакво за всички: <i>I went, she went, they went</i>.</li></ul>`,
      [['Yesterday we ___ to the museum.','went',['go','goed'],'Вчера отидохме в музея.'],['I ___ Tower Bridge.','saw',['see','seed'],'Видях Тауър Бридж.'],
       ['She ___ fish and chips.','ate',['eat','eated'],'Тя яде риба с картофки.'],['They ___ the bus to the park.','took',['take','taked'],'Хванаха автобуса до парка.'],
       ['He ___ a new hat.','bought',['buyed','buy'],'Той си купи нова шапка.'],['We ___ in a small hotel.','stayed',['stay','stood'],'Отседнахме в малък хотел.']]],
    comp:['По-голям, по-евтин',`<table class="gtab"><tr><td>кратки думи</td><td>cheap → cheap<b>er</b>, big → big<b>ger</b></td></tr><tr><td>дълги думи</td><td><b>more</b> expensive, <b>more</b> beautiful</td></tr><tr><td>неправилни</td><td>good → <b>better</b>, bad → <b>worse</b></td></tr></table>
      <ul class="gl"><li>„от" е <b>than</b>: <i>London is bigger <b>than</b> Sofia.</i></li><li>⚠ Не <i>more cheaper</i> – или -er, или more.</li></ul>`,
      [['This shirt is ___ than that one.','cheaper',['cheap','more cheap'],'Тази риза е по-евтина от онази.'],['London is ___ than Sofia.','bigger',['big','more big'],'Лондон е по-голям от София.'],
       ['This jacket is ___ expensive.','more',['most','much'],'Това яке е по-скъпо.'],['The red dress is ___ than the blue one.','better',['gooder','more good'],'Червената рокля е по-хубава от синята.'],
       ['Today the weather is ___ than yesterday.','worse',['badder','more bad'],'Днес времето е по-лошо от вчера.'],['My bag is smaller ___ your bag.','than',['then','that'],'Чантата ми е по-малка от твоята.']]],
    much:['Колко? – How much / How many',`<table class="gtab"><tr><td><b>How many</b></td><td>неща, които броим: <i>How many shirts?</i></td></tr><tr><td><b>How much</b></td><td>неща, които не броим: <i>How much money?</i></td></tr><tr><td><b>How much is it?</b></td><td>Колко струва?</td></tr></table>
      <ul class="gl"><li><b>many</b> + много на брой, <b>much</b> + неброими (най-вече във въпроси и с „не").</li><li><b>a lot of</b> става за всичко: <i>a lot of shops, a lot of money</i>.</li></ul>`,
      [['How ___ is this hat?','much',['many','more'],'Колко струва тази шапка?'],['How ___ shirts do you want?','many',['much','lot'],'Колко ризи искате?'],
       ["I don't have ___ money.",'much',['many','lot'],'Нямам много пари.'],['There are ___ shops in London.','many',['much','lot'],'В Лондон има много магазини.'],
       ['We bought a ___ of things.','lot',['many','much'],'Купихме много неща.'],['How many ___ do you need?','bags',['money','bag'],'Колко чанти ви трябват?']]],
    going:['Ще… – going to',`<div class="gform">am / is / are + <b>going to</b> + глагол</div><p class="gex"><i>I am going to visit Big Ben.</i> – Ще посетя Биг Бен (вече съм решил).</p>
      <ul class="gl"><li>Въпрос: <i><b>Are</b> you going to…?</i> Отрицание: <i>I'm <b>not</b> going to…</i></li><li>И за неща, които виждаме, че ще станат: <i>Look at the clouds! It is going to rain.</i></li></ul>`,
      [['I am going ___ visit the museum.','to',['for','at'],'Ще посетя музея.'],['She ___ going to buy a hat.','is',['are','am'],'Тя ще си купи шапка.'],
       ['We are going to ___ the bus.','take',['took','taking'],'Ще хванем автобуса.'],['___ you going to call him?','Are',['Is','Do'],'Ще му се обадиш ли?'],
       ['It is going to ___ tomorrow.','rain',['rains','raining'],'Утре ще вали.'],["They aren't going ___ eat here.",'to',['for','at'],'Те няма да ядат тук.']]],
    will:['Ще… – will',`<div class="gform"><b>will</b> + глагол   ✖ <b>won't</b>   ❓ <b>Will</b> you…?</div><p class="gex"><i>I will help you.</i> – Ще ти помогна.<br><i>I think it will rain.</i> – Мисля, че ще вали.</p>
      <ul class="gl"><li>За решение в момента, обещание и предположение.</li><li>⚠ След will – без to и без -s: <i>She will go</i> (не <i>will goes</i>).</li></ul>`,
      [['I ___ help you with the bag.','will',['am','going'],'Ще ти помогна с чантата.'],['She will ___ tomorrow.','come',['comes','to come'],'Тя ще дойде утре.'],
       ['It is cold. I ___ take a jacket.','will',["won't",'am'],'Студено е. Ще си взема яке.'],["Don't worry, I ___ be late.","won't",['will',"don't"],'Не се тревожи, няма да закъснея.'],
       ['___ you open the window, please?','Will',['Do','Are'],'Ще отвориш ли прозореца, моля?'],['I think it ___ be sunny.','will',['is','does'],'Мисля, че ще е слънчево.']]],
    would:['Бих искал… Може ли…?',`<table class="gtab"><tr><td><b>I'd like</b> (I would like)…</td><td>Бих искал/а…</td></tr><tr><td><b>Would you like</b>…?</td><td>Искате ли…?</td></tr><tr><td><b>Can I / Could I have</b>…?</td><td>Може ли…? (could е по-учтиво)</td></tr></table>
      <ul class="gl"><li>⚠ <i>I want…</i> звучи грубо към сервитьор – кажете <i>I'd like…</i></li><li><i>I'd like <b>to</b> order.</i> – след like идва to + глагол.</li></ul>`,
      [['I would ___ a table for two.','like',['want to','liking'],'Бих искал маса за двама.'],['___ you like some tea?','Would',['Do','Will'],'Искате ли чай?'],
       ['Could I ___ the menu, please?','have',['having','has'],'Може ли менюто, моля?'],["I'd like ___ order now.",'to',['for','at'],'Бих искал да поръчам сега.'],
       ['___ I pay by card?','Can',['Do','Am'],'Мога ли да платя с карта?'],['Would you like something ___ drink?','to',['for','at'],'Искате ли нещо за пиене?']]],
    obj:['Мен, него, нея – me, him, her',`<table class="gtab"><tr><td>I → <b>me</b></td><td>he → <b>him</b></td><td>she → <b>her</b></td></tr><tr><td>we → <b>us</b></td><td>they → <b>them</b></td><td>you → <b>you</b></td></tr></table>
      <ul class="gl"><li>След глагол и след предлог: <i>Call <b>me</b>. Look at <b>him</b>. Come with <b>us</b>.</i></li><li>⚠ Редът е друг: „Обичам я" → <i>I love <b>her</b></i> (не <i>I her love</i>).</li><li>„Моя е", без дума след това: <i>It's <b>mine</b> (моя), <b>yours</b> (твоя), <b>his</b> (негова), <b>hers</b> (нейна), <b>ours</b> (наша), <b>theirs</b> (тяхна).</i></li></ul>`,
      [['Can you help ___?','me',['I','my'],'Можеш ли да ми помогнеш?'],['I know ___. He is a waiter.','him',['he','his'],'Познавам го. Той е сервитьор.'],
       ['Look at ___! She is dancing.','her',['she','hers'],'Виж я! Тя танцува.'],['Come with ___ to the restaurant.','us',['we','our'],'Ела с нас в ресторанта.'],
       ['The bags? I have ___.','them',['they','their'],'Чантите ли? У мен са.'],['We will call ___ tomorrow.','you',['your','yours'],'Ще ти се обадим утре.']]],
    pastq:['Видя ли? – Did you…?',`<div class="gform">❓ <b>Did</b> + кой + глагол …?   ✖ <b>didn't</b> + глагол</div><p class="gex"><i>Did you see Big Ben?</i> – Видя ли Биг Бен?<br><i>I didn't go.</i> – Не отидох.</p>
      <ul class="gl"><li>⚠ След did глаголът е в основна форма: <i>Did you go?</i> – не <i>Did you went?</i></li><li>С was / were няма did: <i>Were you tired?</i></li></ul>`,
      [["___ you see the guards?",'Did',['Do','Were'],'Видя ли гвардейците?'],["I didn't ___ a taxi.",'take',['took','taking'],'Не взех такси.'],
       ['Did she ___ a present?','buy',['bought','buys'],'Тя купи ли подарък?'],['We ___ go to the museum.',"didn't",["don't","weren't"],'Не отидохме в музея.'],
       ['Where ___ you eat yesterday?','did',['do','were'],'Къде яде вчера?'],['___ you tired after the trip?','Were',['Did','Was'],'Уморен ли беше след пътуването?']]],
    think:['Мисля, че…',`<table class="gtab"><tr><td><b>I think</b> London is beautiful.</td><td>Мисля, че…</td></tr><tr><td><b>I don't think</b> it is expensive.</td><td>Не мисля, че…</td></tr><tr><td><b>What do you think?</b></td><td>Ти какво мислиш?</td></tr><tr><td><b>I agree.</b></td><td>Съгласен/на съм.</td></tr></table>
      <ul class="gl"><li><b>because</b> = защото, <b>but</b> = но, <b>so</b> = затова.</li><li>⚠ „Съгласен съм" е глагол: <i>I agree</i> – не <i>I am agree</i>.</li></ul>`,
      [['I ___ London is wonderful.','think',['thinks','thinking'],'Мисля, че Лондон е прекрасен.'],['What do you ___ about the hotel?','think',['thinks','thought'],'Какво мислиш за хотела?'],
       ["I don't ___ it is expensive.",'think',['thinks','agree'],'Не мисля, че е скъпо.'],['I like it ___ it is beautiful.','because',['but','or'],'Харесва ми, защото е красиво.'],
       ['Yes, I ___ with you.','agree',['think','agrees'],'Да, съгласен съм с теб.'],['The trip was long, ___ it was interesting.','but',['because','so'],'Пътуването беше дълго, но беше интересно.']]],
    /* A2 grammar inside the Слушалня blocks (see LSU) – each one comes right before the recordings that use it */
    perf:['Бил съм, загубил съм – Present Perfect',`<div class="gform">have / has + 3-та форма (been, seen, lost, worked…)</div><p class="gex"><i>I have been to London.</i> – Бил съм в Лондон.<br><i>She has lost her phone.</i> – Изгубила си е телефона (и сега го няма).</p>
      <ul class="gl"><li>Опит в живота, без да казваме кога: <i>Have you <b>ever</b> been to Paris? – No, <b>never</b>.</i></li><li>Нещо е станало и се вижда сега: <i>I've lost my keys.</i></li><li><b>for</b> + колко време, <b>since</b> + от кога: <i>I have worked here for two years / since 2020.</i></li><li>⚠ С точно време в миналото (yesterday, last week, in 2019) – Past Simple: <i>I saw him yesterday</i>, не <i>have seen</i>.</li></ul>`,
      [['I ___ never been to Scotland.','have',['has','am'],'Никога не съм бил в Шотландия.'],['She ___ lost her phone again!','has',['have','is'],'Пак си е изгубила телефона!'],
       ['Have you ever ___ sushi?','eaten',['ate','eat'],'Ял ли си някога суши?'],['I have worked here ___ two years.','for',['since','from'],'Работя тук от две години.'],
       ['We have lived in Sofia ___ 2015.','since',['for','from'],'Живеем в София от 2015 г.'],['I ___ him yesterday at the station.','saw',['have seen','see'],'Видях го вчера на гарата.']]],
    pc:['Беше в процес – Past Continuous',`<div class="gform">was / were + глагол<b>-ing</b></div><p class="gex"><i>I was sitting on the bus.</i> – Седях в автобуса (в онзи момент).<br><i>When the phone rang, I was cooking.</i> – Когато телефонът звънна, готвех.</p>
      <ul class="gl"><li>I / he / she / it → <b>was</b>; we / you / they → <b>were</b>.</li><li>Дългото действие е с -ing, краткото, което го прекъсва – в Past Simple: <i>While I was walking, I <b>saw</b> a bear.</i></li><li>Въпрос: <i>Were you sleeping?</i> Отрицание: <i>I wasn't listening.</i></li></ul>`,
      [['I ___ sitting on the bus when it started to rain.','was',['were','am'],'Седях в автобуса, когато заваля.'],["They ___ watching TV at nine o'clock.",'were',['was','did'],'В девет часа гледаха телевизия.'],
       ['What were you ___ at eight last night?','doing',['do','did'],'Какво правеше снощи в осем?'],['While she was cooking, the phone ___.','rang',['was ringing','rings'],'Докато тя готвеше, телефонът звънна.'],
       ["Sorry, I ___ listening. Can you say it again?","wasn't",["weren't","didn't"],'Извинявай, не слушах. Можеш ли да го кажеш пак?'],['___ it raining when you left?','Was',['Were','Did'],'Валеше ли, когато излезе?']]],
    modal:['Трябва… – must, have to, should',`<table class="gtab"><tr><td><b>must</b></td><td>трябва – правило или моето решение: <i>You must wear a seatbelt.</i></td></tr><tr><td><b>have to / has to</b></td><td>трябва – така е, нямам избор: <i>I have to work on Saturday.</i></td></tr><tr><td><b>should</b></td><td>трябва, би трябвало – съвет: <i>You should see a doctor.</i></td></tr></table>
      <ul class="gl"><li><b>mustn't</b> = не бива, забранено е. <b>don't have to</b> = не е нужно.</li><li>⚠ След must и should – без to: <i>You must go</i>, не <i>must to go</i>.</li><li>Минало: <b>had to</b> – <i>I had to wait an hour.</i></li></ul>`,
      [['You ___ wear a seatbelt in the car.','must',['must to','are'],'Трябва да носиш колан в колата.'],['She ___ to get up at six for work.','has',['have','must'],'Тя трябва да става в шест за работа.'],
       ['You look tired. You ___ go to bed.','should',['should to','have'],'Изглеждаш уморен. Трябва да си легнеш.'],["You ___ smoke in the hospital.","mustn't",["don't have to",'should'],'В болницата не бива да се пуши.'],
       ["It's Sunday, so I ___ go to work today!","don't have to",["mustn't","shouldn't"],'Неделя е, така че днес не е нужно да ходя на работа!'],['Yesterday I ___ to wait an hour for the bus.','had',['must','have'],'Вчера трябваше да чакам автобуса цял час.']]],
    count:['Много, малко – a few, a little, a lot of',`<table class="gtab"><tr><td>броими: <i>eggs, people, bags</i></td><td><b>many</b> · <b>a few</b> (няколко)</td></tr><tr><td>неброими: <i>water, money, time, bread</i></td><td><b>much</b> · <b>a little</b> (малко)</td></tr><tr><td>и за двете</td><td><b>a lot of</b> · <b>some</b> · <b>any</b></td></tr></table>
      <ul class="gl"><li><b>many / much</b> – най-вече във въпрос и с „не": <i>Do you have much time? I don't have many friends.</i></li><li>Учтива молба с <b>some</b>: <i>Can I have some water?</i></li><li>⚠ <i>bread, money, information, advice, luggage</i> са неброими: <i>some bread</i>, не <i>a bread</i> или <i>breads</i>.</li></ul>`,
      [['Can I have ___ water, please?','some',['a','many'],'Може ли малко вода, моля?'],['There are only ___ eggs in the fridge.','a few',['a little','much'],'В хладилника има само няколко яйца.'],
       ['Add ___ salt to the soup.','a little',['a few','many'],'Сложи малко сол в супата.'],["We don't have ___ time.",'much',['many','a few'],'Нямаме много време.'],
       ['How ___ people are coming to dinner?','many',['much','a lot'],'Колко души идват на вечеря?'],['I need some ___ about the trains.','information',['informations','an information'],'Трябва ми информация за влаковете.']]],
    if2:['Ако имах… – If I won, I would…',`<div class="gform"><b>If</b> + минало време, … <b>would</b> + глагол</div><p class="gex"><i>If I won a million, I would buy a house.</i> – Ако спечеля милион, бих си купил къща.<br><i>If I were you, I would save some money.</i> – Ако бях на твое място, бих спестил пари.</p>
      <ul class="gl"><li>За мечти и за неща, които не са истина сега.</li><li>След <b>if</b> глаголът е в минало време (won, had, lived), но мисълта е за сега и бъдещето.</li><li>⚠ Без would след if: <i>If I had money</i>, не <i>If I would have money</i>.</li></ul>`,
      [['If I ___ a million, I would buy a big house.','won',['win','would win'],'Ако спечеля милион, бих си купил голяма къща.'],['If I had more time, I ___ travel more.','would',['will','am'],'Ако имах повече време, щях да пътувам повече.'],
       ['If I ___ you, I would save some money.','were',['am','would be'],'Ако бях на твое място, бих спестил малко пари.'],['What ___ you do if you were rich?','would',['will','did'],'Какво би направил, ако беше богат?'],
       ['If she ___ in London, she would visit museums every day.','lived',['lives','would live'],'Ако живееше в Лондон, щеше да ходи в музеи всеки ден.'],["I ___ buy a new sofa. I'd buy a big TV!","wouldn't",["won't","don't"],'Не бих си купил нов диван. Бих си купил голям телевизор!']]]};
  /* „най-": the card is here, the longer explanation is in Царски пищови under „По-голям, най-голям" */
  G2.sup=['Най-голям, най-евтин',`<table class="gtab"><tr><td>кратки думи</td><td><b>the</b> cheap<b>est</b>, <b>the</b> big<b>gest</b></td></tr><tr><td>на -y</td><td>easy → <b>the</b> eas<b>iest</b></td></tr><tr><td>дълги думи</td><td><b>the most</b> expensive, <b>the most</b> interesting</td></tr><tr><td>неправилни</td><td>good → <b>the best</b>, bad → <b>the worst</b></td></tr></table>
      <ul class="gl"><li>Пред „най-" винаги има <b>the</b>: <i>the biggest city</i>. Само след <i>my, your…</i> няма: <i>my best friend</i>.</li><li>„В" е <b>in</b>: <i>the best hotel <b>in</b> London</i>.</li><li>⚠ Не <i>the most cheapest</i> – или -est, или most.</li></ul>`,[]];
  /* the lessons that Царски пищови explains: the card is taken from there (DATA.LES), the sentences from DATA.J */
  const NEWG=['plur','dem','gen','imp','got','date','twas','move','some1','adv','too'];
  NEWG.forEach(id=>{const l=(DATA.LES||[]).find(x=>x.id===id);if(!l)return;const x=lessonHtml(l);G2[id]=[l.t,'<div class="lescard"><p class="bgt lesg"><span lang="en">'+l.g+'</span> · '+l.gb+'</p>'+x.core+x.rules+x.bg+'</div>',[]]});
  Object.keys(G2).forEach(k=>{if((DATA.J||{})[k])G2[k][2]=G2[k][2].concat(DATA.J[k])});
  window.__G2=G2;
  /* grammar lessons outside ORDER2: they are placed by PX, or sit inside a Слушалня block or a recording chapter of „Пътят напред" */
  const EXG=new Set(['G:perf','G:pc','G:modal','G:count','G:if2','G:time','G:obj','G:sup','G:pastq',...NEWG.map(x=>'G:'+x)]);
  const inP2c=c=>ORDER2.includes(c)||EXG.has(c)||/^(N|Q|M|C|Z|V|A):|^L:my-|^R:u|^X:tr2$|^G:(inf|rel|pass)$|^K:(?!1)/.test(c);
  /* stories and dialogues: lines [speaker|'' , en, bg]; questions [q, right, wrong, wrong] */
  const STORIES={
    s1:['История','Бай Ганьо стяга куфара',0,[
      ['','It is seven o\'clock in the morning.','Седем часа сутринта е.'],['','Bai Ganyo usually gets up at eight, but today he is up early.','Бай Ганьо обикновено става в осем, но днес е станал рано.'],
      ['','Tomorrow he flies to London!','Утре лети за Лондон!'],['','He has a big old suitcase.','Има голям стар куфар.'],
      ['','He puts in two shirts, a jacket and his best hat.','Слага вътре две ризи, едно яке и най-хубавата си шапка.'],['','He never travels without rose oil.','Никога не пътува без розово масло.'],
      ['','He also takes cheese, bread and a small bottle of rakia.','Взема и сирене, хляб и малко шишенце ракия.'],['','"In London they always drink tea," he says.','„В Лондон винаги пият чай" – казва той.'],
      ['','"But I always drink coffee!"','„Но аз винаги пия кафе!"'],['','At ten o\'clock the suitcase is full.','В десет часа куфарът е пълен.'],['','Bai Ganyo is happy. He is ready for London.','Бай Ганьо е щастлив. Готов е за Лондон.']],
      [['When does Bai Ganyo fly to London?','Tomorrow','Today','Next week'],['When does he usually get up?','At eight','At seven','At ten'],['What does he never travel without?','Rose oil','Tea','A hat'],
       ['What does Bai Ganyo always drink?','Coffee','Tea','Milk'],['What is his suitcase like?','Big and old','Small and new','Red']]],
    d1:['Диалог','На гишето на летището',1,[
      ['Служителката','Good morning! Your passport, please.','Добро утро! Паспорта ви, моля.'],['Бай Ганьо','Good morning! Here you are.','Добро утро! Заповядайте.'],
      ['Служителката','Thank you. Do you have any luggage?','Благодаря. Имате ли багаж?'],['Бай Ганьо','Yes, one big suitcase.','Да, един голям куфар.'],
      ['Служителката','It is very heavy! What is in it?','Много е тежък! Какво има вътре?'],['Бай Ганьо','Clothes, cheese, bread… and a present for my friend in London.','Дрехи, сирене, хляб… и подарък за един приятел в Лондон.'],
      ['Служителката','Is there any food in the bag?','Има ли храна в чантата?'],['Бай Ганьо','Only a little cheese. Bulgarian cheese is the best!','Само малко сирене. Българското сирене е най-хубавото!'],
      ['Служителката','OK. Would you like a window seat?','Добре. Искате ли място до прозореца?'],['Бай Ганьо','Yes, please. Is there a café near the gate?','Да, моля. Има ли кафене близо до изхода?'],
      ['Служителката','Yes, there are two cafés. Your gate is number five.','Да, има две кафенета. Изходът ви е номер пет.'],['Бай Ганьо','Number five. Thank you very much!','Номер пет. Много благодаря!'],
      ['Служителката','Have a nice flight!','Приятен полет!']],
      [['What does the woman ask for first?','His passport','His ticket','His suitcase'],['How many suitcases does Bai Ganyo have?','One','Two','None'],['What food is in his bag?','A little cheese','Bread and honey','No food'],
       ['Which seat does he want?','A window seat','An aisle seat','A seat at the back'],['What is his gate number?','Five','Two','Nine']]],
    s2:['История','В самолета',2,[
      ['','Now Bai Ganyo is sitting on the plane.','Сега Бай Ганьо седи в самолета.'],['','He is looking out of the window.','Гледа през прозореца.'],
      ['','The plane is flying over the mountains.','Самолетът лети над планините.'],['','A woman next to him is reading a book.','Една жена до него чете книга.'],
      ['','A man is sleeping, and a baby is crying.','Един мъж спи, а едно бебе плаче.'],['','Bai Ganyo is eating his cheese and bread.','Бай Ганьо яде сиренето и хляба си.'],
      ['','"What are you eating?" asks the woman.','„Какво ядете?" – пита жената.'],['','"Bulgarian cheese! Would you like some?"','„Българско сирене! Искате ли малко?"'],
      ['','The woman is smiling. "Yes, please!"','Жената се усмихва. „Да, моля!"'],['','Now they are eating and talking together.','Сега двамата ядат и си говорят.'],['','The flight is short, but it is fun.','Полетът е кратък, но е забавен.']],
      [['Where is Bai Ganyo sitting?','On the plane','At the airport','On a train'],['What is the woman doing at first?','Reading a book','Sleeping','Eating'],['What is the plane flying over?','The mountains','The sea','The city'],
       ['What does Bai Ganyo give the woman?','Some cheese','Some rakia','A coffee'],['What are they doing at the end?','Eating and talking','Sleeping','Reading']]],
    s3:['История','Първият ден в Лондон',3,[
      ['','Yesterday was Bai Ganyo\'s first day in London.','Вчера беше първият ден на Бай Ганьо в Лондон.'],['','In the morning he took a red bus to the city centre.','Сутринта хвана червен автобус до центъра.'],
      ['','He saw Big Ben and the river Thames.','Видя Биг Бен и река Темза.'],['','It was cold and it rained a little.','Беше студено и малко валя.'],
      ['','He went into a small shop and bought an umbrella.','Влезе в един малък магазин и си купи чадър.'],['','At one o\'clock he was very hungry.','В един часа беше много гладен.'],
      ['','He ate fish and chips in a park.','Яде риба с картофки в един парк.'],['','"Not bad, but where is the shopska salad?" he said.','„Не е лошо, но къде е шопската салата?" – каза той.'],
      ['','In the evening he walked across Tower Bridge.','Вечерта мина пеша по Тауър Бридж.'],['','He was tired, but very happy.','Беше уморен, но много щастлив.']],
      [['How did he get to the city centre?','By red bus','By taxi','On foot'],['What did he see?','Big Ben and the Thames','The Eiffel Tower','The sea'],['What did he buy?','An umbrella','A hat','A shirt'],
       ['What did he eat for lunch?','Fish and chips','Shopska salad','Pizza'],['How did he feel in the evening?','Tired but happy','Sad','Angry']]],
    d2:['Диалог','В магазина',4,[
      ['Продавачът','Hello! Can I help you?','Здравейте! С какво мога да помогна?'],['Бай Ганьо',"Yes, please. I'm looking for a hat.",'Да, моля. Търся шапка.'],
      ['Продавачът',"What about this one? It's very nice.",'А тази? Много е хубава.'],['Бай Ганьо','How much is it?','Колко струва?'],['Продавачът','Forty pounds.','Четирийсет паунда.'],
      ['Бай Ганьо',"Forty?! That's too expensive. Do you have a cheaper one?",'Четирийсет?! Много е скъпо. Имате ли по-евтина?'],['Продавачът',"This black hat is cheaper. It's twenty pounds.",'Тази черна шапка е по-евтина. Двайсет паунда е.'],
      ['Бай Ганьо',"Hmm, it's smaller than my head!",'Хм, по-малка е от главата ми!'],['Продавачът',"Try this one. It's bigger.",'Пробвайте тази. По-голяма е.'],
      ['Бай Ганьо','Yes! This is better. I look like a real gentleman!','Да! Тази е по-добре. Приличам на истински джентълмен!'],['Продавачът','You do! Anything else?','Наистина! Нещо друго?'],
      ['Бай Ганьо','How many umbrellas do you have? I need one for London!','Колко чадъра имате? Трябва ми един за Лондон!'],['Продавачът','A lot! Everyone needs one here.','Много! Тук на всеки му трябва.']],
      [['What is Bai Ganyo looking for?','A hat','A shirt','Shoes'],['How much is the first hat?','Forty pounds','Twenty pounds','Ten pounds'],['What is the problem with the black hat?','It is too small','It is too expensive','It is ugly'],
       ['What does he look like in the new hat?','A real gentleman','A king','A tourist'],['What else does he want to buy?','An umbrella','A jacket','A bag']]],
    d3:['Диалог','Какво ще правим утре?',5,[
      ['Люси','Good evening, Mr Ganyo! What are you going to do tomorrow?','Добър вечер, господин Ганьо! Какво ще правите утре?'],['Бай Ганьо',"I'm going to visit the British Museum.",'Ще посетя Британския музей.'],
      ['Люси',"Good idea! Tomorrow it's going to rain all day.",'Добра идея! Утре ще вали цял ден.'],['Бай Ганьо','Rain again? It rained yesterday too!','Пак дъжд? И вчера валя!'],
      ['Люси','This is London! Will you take your umbrella?','Това е Лондон! Ще си вземете ли чадъра?'],['Бай Ганьо','Of course. I bought a new one yesterday.','Разбира се. Вчера си купих нов.'],
      ['Люси','And on Sunday? The weather will be sunny.','А в неделя? Ще е слънчево.'],['Бай Ганьо',"On Sunday I'm going to walk in Hyde Park.",'В неделя ще се разходя в Хайд Парк.'],
      ['Люси',"Wonderful. I think you'll love it.",'Чудесно. Мисля, че ще ви хареса много.'],['Бай Ганьо','Will you come with me?','Ще дойдете ли с мен?'],
      ['Люси',"Sorry, I can't. I'm going to work on Sunday.",'Съжалявам, не мога. В неделя ще работя.'],['Бай Ганьо',"No problem. I'll bring you a photo!",'Няма проблем. Ще ви донеса снимка!']],
      [['What is Bai Ganyo going to do tomorrow?','Visit the museum','Go shopping','Walk in the park'],['What will the weather be like tomorrow?','Rainy','Sunny','Snowy'],['When did he buy a new umbrella?','Yesterday','Today','On Sunday'],
       ['Where is he going to walk on Sunday?','In Hyde Park','On Tower Bridge','In the museum'],['Why can\'t Lucy come?','She is going to work','She is ill','She doesn\'t like parks']]],
    d4:['Диалог','Вечеря в Лондон',6,[
      ['Сервитьорът','Good evening, sir. A table for one?','Добър вечер, господине. Маса за един?'],['Бай Ганьо','Yes, please. By the window, if possible.','Да, моля. До прозореца, ако може.'],
      ['Сервитьорът','Of course. Here is the menu.','Разбира се. Ето менюто.'],['Бай Ганьо','Thank you. What do you recommend?','Благодаря. Какво препоръчвате?'],
      ['Сервитьорът','The fish is very good today.','Рибата днес е много хубава.'],['Бай Ганьо','Hmm. Do you have shopska salad?','Хм. Имате ли шопска салата?'],
      ['Сервитьорът',"Sorry, sir, I don't know it. What is it?",'Съжалявам, господине, не я познавам. Какво е това?'],
      ['Бай Ганьо',"Tomatoes, cucumbers, peppers and white cheese. It's the best salad in the world!",'Домати, краставици, чушки и бяло сирене. Най-хубавата салата на света!'],
      ['Сервитьорът',"We have a Greek salad. It's similar.",'Имаме гръцка салата. Подобна е.'],['Бай Ганьо',"Greek? Well… OK. I'd like the Greek salad and the fish.",'Гръцка? Е… добре. Бих искал гръцката салата и рибата.'],
      ['Сервитьорът','Would you like something to drink?','Искате ли нещо за пиене?'],['Бай Ганьо','A glass of red wine, please.','Чаша червено вино, моля.'],
      ['Сервитьорът','Did you like the fish?','Хареса ли ви рибата?'],['Бай Ганьо','Yes, I liked it very much. Can you tell the chef?','Да, много ми хареса. Можете ли да кажете на готвача?'],
      ['Сервитьорът','I will tell him. Would you like a dessert?','Ще му кажа. Искате ли десерт?'],['Бай Ганьо','No, thank you. Could I have the bill, please?','Не, благодаря. Може ли сметката, моля?'],
      ['Сервитьорът','Here you are.','Заповядайте.'],['Бай Ганьо','Thank you! And this is for you – a little rose oil from Bulgaria.','Благодаря! А това е за вас – малко розово масло от България.'],
      ['Сервитьорът','Oh, thank you! You are very kind.','О, благодаря! Много сте мил.']],
      [['Where does Bai Ganyo want to sit?','By the window','By the door','Outside'],['What does the waiter recommend?','The fish','The meat','The soup'],['Why is there no shopska salad?','The waiter doesn\'t know it','There is none left','It is too expensive'],
       ['What does Bai Ganyo drink?','Red wine','Beer','Rakia'],['What does he give the waiter?','Rose oil','Cheese','A hat']]],
    s4:['История','Последният ден',7,[
      ['','It is Bai Ganyo\'s last day in London.','Това е последният ден на Бай Ганьо в Лондон.'],['','He is sitting in a café near the river.','Седи в едно кафене до реката.'],
      ['','He thinks about his trip.','Мисли за пътуването си.'],['','Did he see everything? No, but he saw a lot.','Видя ли всичко? Не, но видя много.'],
      ['','He visited museums, parks and markets.','Посети музеи, паркове и пазари.'],['','He didn\'t like the rain, but he loved the red buses.','Не му хареса дъждът, но много обикна червените автобуси.'],
      ['','He met kind people and made new friends.','Срещна мили хора и намери нови приятели.'],['','"I think London is wonderful," he says, "but Sofia is home."','„Мисля, че Лондон е прекрасен – казва той, – но София е у дома."'],
      ['','He drinks his last English tea.','Изпива последния си английски чай.'],['','"Not bad," he says. "But next time I\'ll bring my own coffee!"','„Не е лошо – казва той. – Но следващия път ще си донеса мое кафе!"'],
      ['','Goodbye, London! Thank you for everything!','Довиждане, Лондон! Благодаря ти за всичко!']],
      [['Where is Bai Ganyo sitting?','In a café by the river','At the airport','In the hotel'],['What didn\'t he like?','The rain','The buses','The people'],['What did he love?','The red buses','The tea','The fish'],
       ['What does he think about London?','It is wonderful','It is ugly','It is boring'],['What will he bring next time?','His own coffee','An umbrella','Cheese']]]};

  /* ---------- short explanations shown before some lessons ---------- */
  const PREP_SVG=(()=>{
    const box=(x,y,open)=>`<g><path d="M${x} ${y} h34 v26 h-34z" fill="#C8955F" stroke="#7A4E2A" stroke-width="2"/>${open?`<path d="M${x} ${y} l6 -7 h34 l-6 7z" fill="#E0B07A" stroke="#7A4E2A" stroke-width="2"/>`:`<path d="M${x} ${y} l6 -7 h34 l-6 7z M${x+34} ${y} l6 -7 v26 l-6 7z" fill="#D9A46C" stroke="#7A4E2A" stroke-width="2"/>`}</g>`;
    const ball=(x,y)=>`<circle cx="${x}" cy="${y}" r="8" fill="#E5484D" stroke="#9E2A2F" stroke-width="2"/><path d="M${x-4} ${y-4} q3 -2 6 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>`;
    const table=(x,y)=>`<g><rect x="${x}" y="${y}" width="56" height="7" rx="2" fill="#8B5A33"/><rect x="${x+4}" y="${y+7}" width="5" height="26" fill="#7A4E2A"/><rect x="${x+47}" y="${y+7}" width="5" height="26" fill="#7A4E2A"/></g>`;
    const cell=(i,draw,en,bg)=>{const cx=(i%4)*80,cy=Math.floor(i/4)*104;return `<g transform="translate(${cx} ${cy})"><rect x="3" y="3" width="74" height="98" rx="12" fill="var(--surface)" stroke="var(--line)"/>${draw}
      <text x="40" y="82" text-anchor="middle" font-size="14" font-weight="700" fill="var(--rose)">${en}</text><text x="40" y="96" text-anchor="middle" font-size="11" fill="var(--muted)">${bg}</text></g>`};
    const cells=[
      [`<path d="M20 40 l6 -7 h34 l-6 7z" fill="#B07A44" stroke="#7A4E2A" stroke-width="2"/><path d="M54 40 l6 -7 v26 l-6 7z" fill="#D9A46C" stroke="#7A4E2A" stroke-width="2"/>${ball(38,40)}<path d="M20 44 h34 v22 h-34z" fill="#C8955F" stroke="#7A4E2A" stroke-width="2"/><path d="M20 44 h34" stroke="#7A4E2A" stroke-width="2"/>`,'in','в (вътре)'],
      [`${table(12,48)}${ball(40,40)}`,'on','на (върху)'],
      [`${table(12,30)}${ball(40,58)}`,'under','под'],
      [`${box(14,40)}${ball(62,58)}`,'next to','до (точно до)'],
      [`${ball(58,38)}${box(14,44)}`,'behind','зад'],
      [`<path d="M8 46 h18 v20 h-18z M8 46 l4 -5 h18 l-4 5z M26 46 l4 -5 v20 l-4 5z" fill="#C8955F" stroke="#7A4E2A" stroke-width="2"/><path d="M50 46 h18 v20 h-18z M50 46 l4 -5 h18 l-4 5z M68 46 l4 -5 v20 l-4 5z" fill="#C8955F" stroke="#7A4E2A" stroke-width="2"/>${ball(39,58)}`,'between','между'],
      [`${box(10,40)}${ball(66,58)}<path d="M50 62 q8 -6 8 0" stroke="var(--muted)" stroke-dasharray="2 3" fill="none"/>`,'near','близо до'],
      [`<text x="40" y="58" text-anchor="middle" font-size="38">🏠</text><text x="58" y="66" text-anchor="middle" font-size="18">🧍</text>`,'at home','у дома']];
    return `<svg viewBox="0 0 320 208" xmlns="http://www.w3.org/2000/svg" class="prepsvg" role="img" aria-label="Предлози за място">${cells.map((c,i)=>cell(i,c[0],c[1],c[2])).join('')}</svg>`;
  })();
  const GRC={
    'F:poss':[['Моят, твоят, неговият…',`<table class="gtab"><tr><th>кой</th><th>чий</th><th>пример</th></tr>
      <tr><td>I – аз</td><td><b>my</b> – мой</td><td>my book – книгата ми</td></tr><tr><td>you – ти</td><td><b>your</b> – твой</td><td>your name – името ти</td></tr>
      <tr><td>he – той</td><td><b>his</b> – негов</td><td>his car – колата му</td></tr><tr><td>she – тя</td><td><b>her</b> – неин</td><td>her house – къщата ѝ</td></tr>
      <tr><td>we – ние</td><td><b>our</b> – наш</td><td>our dog – кучето ни</td></tr><tr><td>they – те</td><td><b>their</b> – техен</td><td>their child – детето им</td></tr></table>
      <ul class="gl"><li>Стои <b>пред</b> думата: <i>my house</i>, никога <i>house my</i>.</li><li><b>Не се мени</b> по род и число: <i>my brother, my sister, my friends</i> – винаги <i>my</i>.</li>
      <li>След нея <b>няма член</b>: <i>my house</i> = къщата ми (не <i>my the house</i>).</li><li><b>me</b> = мен, ме, ми: <i>Help me!</i> – Помогни ми!</li></ul>`]],
    'F:be':[['Глаголът „съм" – to be',`<table class="gtab"><tr><th></th><th>✔ да</th><th>✖ не</th><th>❓ въпрос</th></tr>
      <tr><td>I</td><td>I <b>am</b></td><td>I am <b>not</b></td><td><b>Am</b> I…?</td></tr><tr><td>you / we / they</td><td>you <b>are</b></td><td>you are <b>not</b></td><td><b>Are</b> you…?</td></tr>
      <tr><td>he / she / it</td><td>he <b>is</b></td><td>he is <b>not</b></td><td><b>Is</b> he…?</td></tr></table>
      <ul class="gl"><li>„Не" е <b>след</b> am / is / are: <i>I am not tired.</i> – Не съм уморен.</li><li>Въпрос: am / is / are отива <b>най-отпред</b>: <i>Is she a doctor?</i></li>
      <li>В английски винаги има кой: „Студено е" е <i><b>It</b> is cold.</i> – не само <i>Is cold.</i></li><li>Възрастта е със „съм": <i>I am 30.</i> – На 30 съм.</li>
      <li>Кратко: <i>I'm, you're, he's, isn't, aren't</i>.</li></ul>`]],
    'F:art':[['a, an, the и this, that',`<table class="gtab"><tr><td><b>a</b> book</td><td>една книга, някаква книга</td></tr><tr><td><b>an</b> apple</td><td>една ябълка (пред гласен звук)</td></tr><tr><td><b>the</b> book</td><td>книгата – знаем коя</td></tr></table>
      <table class="gtab"><tr><th></th><th>тук</th><th>там</th></tr><tr><td>едно</td><td><b>this</b> book – тази книга</td><td><b>that</b> book – онази книга</td></tr><tr><td>много</td><td><b>these</b> books – тези книги</td><td><b>those</b> books – онези книги</td></tr></table>
      <ul class="gl"><li>При нас членът е в края: книга<b>та</b>. На английски <b>the</b> е отделна дума отпред.</li><li>За много неща няма <b>a</b>: <i>books</i> – книги.</li></ul>`]],
    'F:place':[['Къде е топката?',PREP_SVG+`<ul class="gl"><li>Предлогът стои <b>пред</b> мястото: <i>on the table</i> – на масата.</li>
      <li><b>in</b> = вътре в нещо, <b>on</b> = отгоре върху нещо.</li><li><b>at</b> за точка или място, където се прави нещо: <i>at home</i> – у дома, <i>at work</i> – на работа.</li></ul>`]],
    'F:help':[['do / does – помощникът за въпроси',`<div class="gform">❓ <b>Do / Does</b> + кой + глагол …?</div><p class="gex"><i>Do you like tea?</i> – Обичаш ли чай?<br><i>Does she work here?</i> – Тя тук ли работи?</p>
      <div class="gform">✖ кой + <b>do not (don't) / does not (doesn't)</b> + глагол</div><p class="gex"><i>I don't know.</i> – Не знам.<br><i>He doesn't drink milk.</i> – Той не пие мляко.</p>
      <ul class="gl"><li>⚠ В български само сменяме гласа: „Обичаш ли чай?" В английски въпросът <b>започва с Do</b>.</li><li>⚠ <b>does</b> е за he / she / it, а след него глаголът е <b>без -s</b>: <i>Does she work?</i> – не <i>Does she works?</i></li>
      <li>⚠ С am / is / are и с can <b>не</b> се слага do: <i>Are you…? Can you…?</i></li></ul>`],
      ['can – мога',`<div class="gform">✔ кой + <b>can</b> + глагол</div><p class="gex"><i>I can swim.</i> – Мога да плувам.</p>
      <div class="gform">❓ <b>Can</b> + кой + глагол …?   ✖ <b>cannot / can't</b></div><p class="gex"><i>Can you help me?</i> – Можеш ли да ми помогнеш?<br><i>She can't come.</i> – Тя не може да дойде.</p>
      <ul class="gl"><li>⚠ Без „to" и без „да": <i>I can swim</i> – не <i>I can to swim</i>.</li><li>⚠ can е еднакво за всички: <i>he can</i> – не <i>he cans</i>.</li></ul>`],
      ['have / has – имам',`<table class="gtab"><tr><td>I / you / we / they</td><td><b>have</b></td></tr><tr><td>he / she / it</td><td><b>has</b></td></tr></table>
      <div class="gform">❓ <b>Do / Does</b> + кой + <b>have</b> …?   ✖ <b>don't / doesn't have</b></div><p class="gex"><i>Do you have a car?</i> – Имаш ли кола?<br><i>She doesn't have a dog.</i> – Тя няма куче.</p>
      <ul class="gl"><li>⚠ „Нямам" е една дума, а на английски са три: <i>I don't have</i>.</li><li>⚠ След does е <b>have</b>, не has: <i>Does she have…?</i></li></ul>`]],
    'P:like':[['Обичам, харесва ми – like и love',`<table class="gtab"><tr><td><i>I like…</i></td><td>Обичам… / Харесва ми…</td></tr><tr><td><i>I love…</i></td><td>Обожавам… / Много обичам…</td></tr>
      <tr><td><i>I don't like…</i></td><td>Не обичам… / Не ми харесва…</td></tr><tr><td><i>She likes…</i></td><td>Тя обича… (+s за he / she)</td></tr></table>
      <ul class="gl"><li>За храна и неща, които правим, „обичам" звучи най-естествено: <i>I like coffee</i> – Обичам кафе.</li>
      <li>Въпрос: <i>Do you like…?</i> Кратък отговор: <i>Yes, I do. / No, I don't.</i></li><li>⚠ „Харесва ми" е обърнато: на английски казваме <i><b>I</b> like it</i> – аз харесвам.</li></ul>`]],
    'X:tr':[['Как се строи изречение',`<div class="gform">кой + глагол + останалото</div><p class="gex"><i>She | works | here.</i> – Редът е винаги такъв, не се разменя.</p>
      <table class="gtab"><tr><th></th><th>с am / is / are</th><th>с can</th><th>с всички други глаголи</th></tr>
      <tr><td>✔</td><td>He <b>is</b> at home.</td><td>She <b>can</b> swim.</td><td>They <b>work</b> here.</td></tr>
      <tr><td>✖</td><td>He is <b>not</b> at home.</td><td>She <b>cannot</b> swim.</td><td>They <b>do not</b> work here.</td></tr>
      <tr><td>❓</td><td><b>Is</b> he at home?</td><td><b>Can</b> she swim?</td><td><b>Do</b> they work here?</td></tr></table>
      <ul class="gl"><li>За he / she / it: <i>does not</i> и <i>Does…?</i> – и глаголът губи -s: <i>He works → He does not work → Does he work?</i></li>
      <li>has става have: <i>She has a car → Does she have a car?</i></li><li>В упражнението подредете думите. Внимание – има по една излишна дума!</li></ul>`]]};
  /* ---------- 30 sentences to transform, with First 100 words ---------- */
  const TR30=[
    ['I am at home.','I am not at home.','neg','Не съм у дома.'],['She is very old.','She is not very old.','neg','Тя не е много стара.'],
    ['They are not my friends.','They are my friends.','aff','Те са мои приятели.'],['He is at work.','Is he at work?','q','На работа ли е той?'],
    ['You are new here.','Are you new here?','q','Нов ли си тук?'],['Is it big?','It is big.','ans','Голям е.'],
    ['Are they at home?','They are at home.','ans','Те са у дома.'],['The house is not small.','The house is small.','aff','Къщата е малка.'],
    ['I like this house.','I do not like this house.','neg','Не ми харесва тази къща.'],['We eat at home.','We do not eat at home.','neg','Не ядем у дома.'],
    ['He works today.','He does not work today.','neg','Той не работи днес.'],['She drinks water.','She does not drink water.','neg','Тя не пие вода.'],
    ['They do not want money.','They want money.','aff','Те искат пари.'],['I do not know his name.','I know his name.','aff','Знам името му.'],
    ['You live near here.','Do you live near here?','q','Живееш ли наблизо?'],['They need help.','Do they need help?','q','Имат ли нужда от помощ?'],
    ['She lives with her family.','Does she live with her family?','q','Тя живее ли със семейството си?'],['He drinks coffee.','Does he drink coffee?','q','Той пие ли кафе?'],
    ['Do you want some water?','You want some water.','ans','Искаш малко вода.'],['Does she work here?','She works here.','ans','Тя работи тук.'],
    ['We see the house.','We do not see the house.','neg','Не виждаме къщата.'],['Do they live here?','They live here.','ans','Те живеят тук.'],
    ['I can help you.','I cannot help you.','neg','Не мога да ти помогна.'],['She can come today.','Can she come today?','q','Може ли тя да дойде днес?'],
    ['We can eat now.','Can we eat now?','q','Може ли да ядем сега?'],['Can you see the house?','You can see the house.','ans','Можеш да видиш къщата.'],
    ['He cannot drink milk.','He can drink milk.','aff','Той може да пие мляко.'],['I have many friends.','I do not have many friends.','neg','Нямам много приятели.'],
    ['She has a new house.','Does she have a new house?','q','Тя има ли нова къща?'],['They have a big family.','Do they have a big family?','q','Те имат ли голямо семейство?']];
  window.__TR30=TR30;window.__GRC=GRC;
  Object.keys(G2).forEach(k=>{GRC['G:'+k]=[[G2[k][0],G2[k][1]]]});
  const TRLAB={neg:'Направете изречението отрицателно (с „не")',aff:'Направете изречението положително (без „не")',q:'Направете въпрос',ans:'Направете от въпроса твърдение'};
  /* ---------- items ---------- */
  function wordItem(en){
    const v=byEn[en]&&byEn[en][0];const x=XW[en];
    const bg=v?v.bg:x?x[0]:en;const em=v?(v.em||''):x?x[1]:'';
    return {k:'w',en,bg,em,v:v||null,ex:EX[en]||null,key:en};
  }
  const picNode=it=>{if(it.v){const n=picOf(it.v,true);if(n)return n}return it.em?document.createTextNode(it.em):null};
  /* the First 100 words that no other lesson teaches, in parts of about 9 */
  let H=null;
  function hParts(){
    if(H)return H;const used=new Set();
    Object.values(P_TOPIC).forEach(t=>t[3].forEach(w=>used.add(w)));Object.values(P_FN).forEach(t=>t[3].forEach(w=>used.add(w)));
    const rest=(typeof FIRST100!=='undefined'?FIRST100:[]).filter(w=>!used.has(w)&&(byEn[w]||XW[w]));
    const n=ORDER.filter(c=>c.startsWith('H:')).length,size=Math.ceil(rest.length/n);H=[];
    for(let i=0;i<n;i++)H.push(rest.slice(i*size,(i+1)*size));return H;
  }
  /* ===================== every exercise of Упражнения on the road =====================
     N: new words of a part (Думи и картинки) · Q: Фрази за всеки ден · K: Капани за българи (side stop)
     X:tr2 Трансформация · R:u… checkpoint of a part · M:u… Match Madness boss (side) · C:u… Живи картини (side)
     G:inf / G:rel / G:pass grammar from Царски пищови. Inside lessons: a few extra tasks from Смесена тренировка. */
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const NU=[[[21,3],'Вкъщи и всеки ден','🏠'],[[11,23],'На път','🧳'],[[14],'Още действия','🏃'],[[10],'В града','🏙️'],
    [[4,13],'Дрехи и пари','👛'],[[9,8],'Природа и календар','🌦️'],[[2],'Още храна','🥗'],[[16,0],'Хора и характер','🙂']];
  let NWC=null;
  function nWords(){
    if(NWC)return NWC;const taken=new Set(),add=w=>taken.add(String(w).toLowerCase());
    Object.values(P_TOPIC).forEach(t=>t[3].forEach(add));Object.values(P_FN).forEach(t=>t[3].forEach(add));
    (typeof FIRST100!=='undefined'?FIRST100:[]).forEach(add);Object.values(W2).forEach(u=>u[1].forEach(add));
    NWC=NU.map(([tp])=>{const c=V.filter(v=>tp.includes(v.t)&&v.em&&!v.en.includes(' ')&&!taken.has(v.en.toLowerCase())&&byEn[v.en]&&byEn[v.en].length===1);
      const pick=[...c.filter(v=>v.l==='1'),...c.filter(v=>v.l!=='1')].slice(0,10).map(v=>v.en);pick.forEach(add);return pick});
    return NWC;
  }
  const unitWords=u=>[...(((W2['u'+(u+1)]||[])[1])||[]),...(nWords()[u]||[])].filter(w=>byEn[w]);
  window.__unitWords=unitWords;
  /* Фрази за всеки ден: in the part of the same theme, or right before the recording on the same theme */
  const QPH={air:1,hot:3,shp:4,way:5,res:6,doc:'E:clinic-1',sos:'E:wallet-1',job:'E:interviews-1'};
  /* Капани за българи: [title, after which lesson, tasks]; e: find the mistake, s: false friend in a sentence, m: what does it mean */
  const KT={
    '1be':['Капан: „съм" и „имам"','F:be',['e:itcold','e:years','e:agree','e:people','e:ok2']],
    '1help':['Капан: do, does, can','F:help',['e:dont','e:docan','e:canto','e:mustto','e:ok1']],
    '1prep':['Капан: малките предлози','F:small',['e:depend','e:afraid','e:married','e:qto','e:listen','e:wait']],
    '1ques':['Капан: въпросите','F:ques',['e:whereyou','e:called','e:carred','e:verymuch','e:ok5']],
    home:['Капан: лъжливи приятели вкъщи','G:pres',['s:cabinet','m:cabinet','s:surname','s:magazine','m:magazine','e:photo']],
    trip:['Капан: на път','G:there',['e:arriveto','e:bybus','e:worklike','e:light','s:wagon','m:wagon']],
    now:['Капан: сега или винаги?','G:contvs',['e:habit','e:explain','e:discuss','e:nothing','s:gymnasium','m:gymnasium']],
    past:['Капан: миналото време','X:tr2',['e:wentyes','e:didwent','e:yesterday','e:told','e:ok7']],
    shop:['Капан: в магазина','G:sup',['e:moretaller','e:mostgood','s:fabric','s:costume','m:costume','s:mark']],
    count:['Капан: броими и неброими','G:count',['e:info','e:advice','e:hair','e:news','e:thereis']],
    fut:['Капан: бъдещето','G:will',['e:willwhen','e:willif','s:eventually','m:eventually','s:decade','m:decade']],
    food:['Капан: в ресторанта','G:would',['s:chef','m:chef','s:pasta','m:pasta','e:wantthat','s:accurate']],
    feel:['Капан: чувствата','G:think',['e:bored','s:nervous','m:nervous','s:sympathetic','m:sympathetic','s:actual']],
    perf:['Капан: Present Perfect','G:perf',['e:since','e:fromhours','e:beenlast','e:ok4','e:ok8','e:ok6']],
    med:['Капан: при лекаря','Q:doc',['s:prescription','m:prescription','s:angina','s:grip','m:grip','e:ok3']],
    work:['Капан: на работа','Q:job',['s:artist','m:artist','s:data','m:data','e:which','s:public']]};
  /* new stops inside the 8 parts of „Пътят напред": [code, after which lesson] */
  const PX=[[['N:u1','W:u1'],['K:home','G:pres'],['G:time','G:freq'],['G:obj','G:time'],['G:plur','G:obj']],
    [['N:u2','W:u2'],['Q:air','N:u2'],['K:trip','G:there'],['G:gen','G:dem'],['G:date','G:gen']],
    [['N:u3','W:u3'],['K:now','G:contvs'],['G:imp','K:now'],['G:got','G:imp']],
    [['N:u4','W:u4'],['Q:hot','N:u4'],['G:twas','G:was'],['G:pastq','G:past'],['X:tr2','G:pastq'],['K:past','X:tr2'],['G:move','K:past']],
    [['N:u5','W:u5'],['Q:shp','N:u5'],['G:sup','G:comp'],['K:shop','G:sup'],['G:count','G:much'],['K:count','G:count']],
    [['N:u6','W:u6'],['Q:way','N:u6'],['K:fut','G:will']],
    [['N:u7','W:u7'],['Q:res','N:u7'],['K:food','G:would'],['G:too','G:some1']],
    [['N:u8','W:u8'],['K:feel','G:think']]];
  /* a part ends with: pictures (side), the checkpoint, the Match Madness boss (side) */
  function partCodes(u){
    const o=ORDER2.slice(u*4,u*4+4);
    PX[u].forEach(([c,after])=>{const k=o.indexOf(after);o.splice(k<0?o.length:k+1,0,c)});
    o.push('Z:p'+(u+1),'Z:v'+(u+1),'C:u'+(u+1),'R:u'+(u+1),'M:u'+(u+1));return o;
  }
  /* new stops among the recordings: right before the first lesson of a recording */
  const BEFORE={'E:clinic-1':['Q:doc','K:med'],'E:wallet-1':['Q:sos'],'E:interviews-1':['Q:job','K:work'],'E:travel-1':['G:inf'],'E:cities-1':['G:rel'],'E:gold-1':['G:pass']};
  function befUnit(code){const k=Object.keys(BEFORE).find(x=>BEFORE[x].includes(code));if(!k)return null;try{const L=window.__reLesson&&window.__reLesson(k);return L&&L.unit!=null?L.unit:null}catch(e){return null}}
  const ORDER1X=()=>{const o=ORDER.slice();Object.keys(KT).filter(k=>k[0]==='1').forEach(k=>{const i=o.indexOf(KT[k][1]);o.splice(i<0?o.length:i+1,0,'K:'+k)});return o};
  /* Живи картини scenes that the lessons of the part do not use yet */
  /* the 38 places that have real photos – the picture stops among the recordings go through all of them */
  const PHOTO_PLACES=['kitchen','bedroom','bathroom','living','street','market','restaurant','park','farm','classroom','clothes','hospital','bank','office','station','airport','body','weather','faces','zoo','beach','camping','party','sports','cafe','hotel','oldtown','town','harbour','garden','library','post','pharmacy','agency','terminal','accident','seasons','day'];
  /* words for the picture questions to favour: the ones you got wrong, then the ones due for review */
  const dueWords=()=>{try{const tn=tnum(),m=Object.keys(S.miss||{}).filter(k=>k[0]!=='§'&&byEn[k]),d=Object.keys(S.sr||{}).filter(k=>k[0]!=='§'&&byEn[k]&&S.sr[k].due<=tn&&!m.includes(k));return [...m,...d].slice(0,60)}catch(e){return []}};
  /* every picture check on the road: 5 correct answers; every mistake is counted and adds one more question (at most 5 more) */
  const PIC_NEED=5;
  const PICS=[['bathroom','garden'],['agency','beach'],['office','body'],['bank','post'],['pharmacy','sports'],['camping','zoo'],['farm','garden'],['hospital','accident']];
  /* the road's grammar lessons and their lesson in Царски пищови */
  const LESMAP={'F:be':'be','G:was':'be','G:pres':'pres','G:freq':'pres','G:cont':'cont','G:contvs':'cont','G:past':'past','G:pastq':'quest','G:pc':'pc','G:perf':'perf',
    'G:going':'fut','G:will':'fut','G:modal':'modal','G:would':'modal','F:help':'quest','F:art':'art','G:count':'count','G:much':'count','G:there':'count',
    'F:place':'prep','F:small':'prep','G:comp':'comp','F:ques':'quest','G:if2':'cond','F:pron':'pron','F:poss':'pron','G:obj':'pron','X:tr':'quest','X:tr2':'past',
    'G:inf':'inf','G:rel':'rel','G:pass':'pass','G:sup':'comp',...Object.fromEntries(NEWG.map(x=>['G:'+x,x]))};
  const MCAT={'G:freq':['freq'],'F:conj':['conj'],'F:help':['aux']};
  const LESG={inf:'🔁',rel:'🔗',pass:'🏗️'};
  const lesById=id=>(DATA.LES||[]).find(x=>x.id===id);
  const lesCards=l=>{const x=lessonHtml(l);return [[l.t,'<p class="bgt lesg"><span lang="en">'+esc(l.g)+'</span> · '+esc(l.gb)+'</p>'+x.core+x.rules],['Примери и чести грешки',x.ex+x.bg]].map(([t,c])=>[t,'<div class="lescard">'+c+'</div>'])};
  const P2NEW=c=>/^(N|Q|M|C|Z|A):|^L:my-|^R:u|^X:tr2$|^G:(inf|rel|pass)$|^K:(?!1)/.test(c);
  function kUnit(a){const K=KT[a];if(!K||a[0]==='1')return undefined;
    if(a==='perf')return exUnit('G:perf');if(a==='med'||a==='work')return befUnit(K[1]);
    const u=PX.findIndex(p=>p.some(x=>x[0]==='K:'+a));return u<0?undefined:u}
  const TRC=['be','pres','cont','was','past','reg','irr'];
  function newLesson(code,t,a){
    if(t==='N'){const u=+a.slice(1)-1,nu=NU[u];if(!nu)return null;
      return {code,icon:nu[2],title:'Нови думи: '+nu[1],sub:'Още думи за частта – със снимка, звук и картинки.',kind:'word',unit:u,nw:1,items:(nWords()[u]||[]).map(wordItem)}}
    if(t==='Q'){const P=(window.PHRASES||[]).find(x=>x.id===a);if(!P)return {code,kind:'phr',items:[]};
      return {code,icon:P.i,title:'Фрази: '+P.t,sub:'Фрази за всеки ден · '+P.p.length+' готови изречения',kind:'phr',unit:typeof QPH[a]==='number'?QPH[a]:befUnit(code),
        items:P.p.map(([en,bg],i)=>({k:'p',en,bg,key:'§Q'+a+i,ph:[a,i]}))}}
    if(t==='K'){const K=KT[a];if(!K)return {code,kind:'spec',items:[]};
      return {code,icon:'🪤',title:K[0],sub:'Капани за българи · '+K[2].length+' задачи',kind:'spec',dk:'trap',trap:1,side:1,unit:kUnit(a),items:null,
        specs:()=>K[2].map(x=>{const [t2,id]=x.split(':');return btSpec(t2,id)}).filter(Boolean)}}
    if(t==='X'&&a==='tr2')return {code,icon:'🔄',title:'Превърни изречението 2',sub:'Трансформация: въпрос, отрицание и минало време.',kind:'spec',dk:'tr',unit:3,items:null,
      cards:[['Превърни изречението 2','<ul class="gl"><li>Въпрос с <b>do / does / did</b> или с <b>am / is / are / was / were</b> пред подлога.</li><li>Отрицание с <b>don\'t / doesn\'t / didn\'t</b> – след тях глаголът е в основна форма: <i>I didn\'t go</i>.</li><li>Минало време: правилните глаголи с <b>-ed</b>, неправилните се учат наизуст: <i>go → went</i>.</li></ul>']],
      specs:()=>{const T=DATA.TR.map((x,i)=>[x,i]).filter(([x])=>x[0]==='1'&&TRC.includes(x[1]));
        const P=T.filter(([x])=>x[2]==='p'),Q=T.filter(([x])=>'qnw'.includes(x[2]));return shuffle([...sample(P,5),...sample(Q,7)]).map(([,i])=>({k:'trans',i}))}};
    if(t==='G'&&LESG[a]){const l=lesById(a);if(!l)return {code,kind:'spec',items:[]};
      return {code,icon:LESG[a],title:l.t,sub:'Граматика от „Царски пищови" · '+l.lv,kind:'spec',dk:'gram',unit:befUnit(code),items:null,cards:lesCards(l),
        specs:()=>shuffle(lessonItems(l)).slice(0,10)}}
    if(t==='R'&&a){const u=+a.slice(1)-1;
      return {code,icon:'🎓',title:'Голям преговор на частта',sub:'Думи, фрази и граматика от „'+UNITS[u][1]+'" · нужни са 90%',kind:'rev',dk:'rev',unitRev:1,unit:u,items:null,
        pool:()=>{const o=[];LS(2).filter(L=>L.unit===u&&/^(W|N|G|Q):/.test(L.code)&&L.items).forEach(L=>o.push(...(L.items.length>8&&L.kind==='gram'?sample(L.items,5):L.items).map(it=>it.key)));return o}}}
    if(t==='M'){const u=+a.slice(1)-1;
      return {code,icon:'⚡',title:'Match Madness на частта',sub:'Финалът: стена от думите на частта',kind:'mm',dk:'mm',side:1,unit:u,items:null,words:()=>unitWords(u)}}
    if(t==='C'&&a.startsWith('r-')){if(!window.__rePics)try{ORDER2X()}catch(e){}const id=a.slice(2),k=window.__rePics?window.__rePics(id):-1;let unit=null;try{const E=window.__reLesson&&window.__reLesson('E:'+id+'-1');unit=E?E.unit:null}catch(e){}
      if(k<0||unit==null)return {code,kind:'pic',items:[]};const sc=[0,1,2].map(j=>PHOTO_PLACES[(k*3+j)%PHOTO_PLACES.length]);
      return {code,icon:'🏞️',title:'Карти с картинки',sub:'Думи в картини: '+sc.length+' места · '+PIC_NEED+' верни отговора',kind:'pic',dk:'pic',unit,items:null,scenes:sc,words:()=>[]}}
    if(t==='C'){const u=+a.slice(1)-1;
      return {code,icon:'🏞️',title:'Карти с картинки',sub:'Нови картини: '+(PICS[u]||[]).length+' места · '+PIC_NEED+' верни отговора',kind:'pic',dk:'pic',unit:u,items:null,scenes:PICS[u]||['kitchen'],words:()=>unitWords(u)}}
    return null;
  }
  /* ---------- extra tasks at the end of a lesson (from Смесена тренировка); they do not change the result ---------- */
  function taughtBefore(code){
    const out=new Set();
    for(const L of [...LS(1),...LS(2)]){if(L.code===code)break;if((L.kind==='word'||L.kind==='fn')&&L.items)L.items.forEach(it=>{if(it.v)out.add(it.en)})}
    return out;
  }
  function wordXt(L){
    const st2=inP2c(L.code)||P2NEW(L.code),lv=x=>st2||x==='1';
    const words=(L.items||[]).filter(it=>it.v).map(it=>it.en),ws=new Set(words),taught=taughtBefore(L.code),all=new Set([...words,...taught]);
    const out=[];
    /* Категории: the lesson's words and words you already know, by theme */
    const byT={};all.forEach(en=>{const v=byEn[en]&&byEn[en][0];if(!v||v.t==null)return;(byT[v.t]=byT[v.t]||[]).push(en)});
    const cnt={};words.forEach(en=>{const v=byEn[en]&&byEn[en][0];if(v)cnt[v.t]=(cnt[v.t]||0)+1});
    const mainT=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
    const others=Object.keys(byT).filter(t=>t!==mainT&&byT[t].length>=3).sort(()=>Math.random()-.5).slice(0,2);
    if(mainT!=null&&byT[mainT].length>=3&&others.length>=1){
      const bins=[mainT,...others];
      out.push({k:'cat',set:{t:'Теми',n:'Подредете думите от урока и думите, които вече знаете, по теми.',k:[],
        c:bins.map(t=>[DATA.T[t][1],'',sample(t===mainT?[...byT[t].filter(w=>ws.has(w)),...byT[t].filter(w=>!ws.has(w))].slice(0,6):byT[t],bins.length>=3?3:4)])}});
    }
    /* Синоними и антоними */
    const SA=[...DATA.S.syn.map(x=>[...x,'syn']),...DATA.S.ant.map(x=>[...x,'ant'])].filter(x=>lv(x[2]));
    const s1=SA.filter(x=>ws.has(x[0])||ws.has(x[1])),s2=SA.filter(x=>all.has(x[0])&&all.has(x[1]));
    const sp=sample(s1.length?s1:s2,1)[0];if(sp)out.push({k:'syn',x:sp});
    /* Словоформи */
    const fams=[];DATA.W.forEach((f,i)=>{if(!lv(f.l))return;const hit=ws.has(f.r)||f.i.some(it=>ws.has(it[0]))?2:all.has(f.r)?1:0;if(hit)fams.push([i,hit])});
    const best=fams.filter(x=>x[1]===2).length?fams.filter(x=>x[1]===2):fams;
    if(st2&&best.length){const [i]=sample(best,1)[0];const f=DATA.W[i];out.push({k:'fam',i,j:Math.floor(Math.random()*f.i.length)})}
    return out;
  }
  function gramXt(code){
    const id=LESMAP[code],l=id&&lesById(id),st1=!(inP2c(code)||P2NEW(code)),out=[];
    const d=(l&&l.d)||{},lvOk=x=>!st1||x==='1';
    const F=(d.F||[]).filter(i=>DATA.F[i]&&lvOk(DATA.F[i][1]));
    const cats=[...(d.M||[]),...(MCAT[code]||[])];
    const M=DATA.M.map((m,i)=>[m,i]).filter(([m])=>cats.includes(m[1])&&lvOk(m[0])).map(x=>x[1]).concat((d.Mi||[]).filter(i=>DATA.M[i]&&lvOk(DATA.M[i][0])));
    sample(F,2).forEach(i=>out.push({k:'fill',i}));sample(M,1).forEach(i=>out.push({k:'multi',i}));
    return out;
  }
  const okSent=s=>{const w=s.replace(/[.!?]+$/,'').split(/\s+/);return w.length>=4&&w.length<=9&&/^[A-Z]/.test(s)&&/[.!?]$/.test(s)&&!/["“”„…\d]|\.\.\.|\s-\s|–|—/.test(s)};
  function listenXt(L){
    let lines=[];
    try{if(L.real)lines=window.__reSents(L.ep);else{const P=window.__lsParts().find(x=>x.id===L.part);if(P)lines=P.lines.map(l=>[l.en,l.bg])}}catch(e){}
    const S1=[];lines.forEach(([en,bg])=>{String(en).split(/(?<=[.!?])\s+/).forEach(s=>{if(okSent(s.trim()))S1.push([s.trim(),String(en).trim()===s.trim()?bg:''])})});
    const out=[];const d=sample(S1,2);if(d[0])out.push({k:'ld',en:d[0][0],bg:d[0][1]});
    const toks=new Set(lines.map(x=>x[0]).join(' ').toLowerCase().match(/[a-z']+/g)||[]);
    const D=DATA.D.map((x,i)=>[x,i]).filter(([x])=>x[0].length>3&&toks.has(x[0].toLowerCase()));
    const f=sample(D,1)[0];if(f)out.push({k:'lf',i:f[1]});else if(d[1])out.push({k:'ld',en:d[1][0],bg:d[1][1]});
    return out;
  }
  const vix=w=>V.findIndex(v=>v.en===w&&v.g);
  function picXt(words,n){const ix=words.map(vix).filter(i=>i>=0);if(ix.length<3)return [];const pk=picPick(ix.map(i=>V[i]),n);return [{k:'pb',w:pk.length>=3?pk.map(v=>V.indexOf(v)):sample(ix,Math.min(n,ix.length))}]}
  function xtFor(L){
    const c=L.code,out=[];
    try{
      if(L.nw){out.push(...picXt(L.items.map(it=>it.en),6));sample(L.items.filter(it=>it.v&&it.v.g),2).forEach(it=>out.push({k:'lp',w:it.en}))}
      if(L.kind==='word'&&L.items)out.push(...wordXt(L).slice(0,L.nw?1:3));
      if(c==='T:nums')shuffle([2,3,4,5,6,7,8,9]).slice(0,2).forEach(n=>out.push({k:'ln',t:'num',a:String(n)}));
      if(L.kind==='fn'||L.kind==='gram')out.push(...gramXt(c));
      if(c==='G:time')for(let i=0;i<2;i++)out.push(lnGen('time',false));
      if(L.kind==='listen'&&!L.sbr&&(!L.real||L.step===1))out.push(...listenXt(L));
      if(L.unitRev){const u=L.unit;out.push(...picXt(unitWords(u),6));
        const kc=PX[u].map(x=>x[0]).filter(x=>x.startsWith('K:'))[0];const K=kc&&KT[kc.slice(2)];
        if(K){const [t2,id]=sample(K[2],1)[0].split(':');const s=btSpec(t2,id);if(s)out.push(s)}
        const g=LS(2).filter(x=>x.unit===u&&x.kind==='gram').flatMap(x=>x.items||[]);const gi=sample(g.filter(it=>okSent(it.en)),1)[0];if(gi)out.push({k:'ld',en:gi.en,bg:gi.bg})}
    }catch(e){console.error(e)}
    return out.filter(Boolean);
  }
  window.__xtOf=code=>{const L=lesson(code);if(!L)return [];return L.kind==='spec'?(L.specs?L.specs():[]):xtFor(L.kind==='rev'?Object.assign({},L,{kind:'mixrev'}):L)};
  function lesson(code){
    const [t,a]=code.split(':');
    if(t==='Z')return zLesson(code,a||'');
    if(t==='A')return {code,icon:'🏅',title:'Тест по граматика '+(a==='1'?'A1':'A2'),sub:'Кратък тест · после упражнявате само слабите теми',kind:'test',dk:'rev',lv:a==='1'?'A1':'A2',unit:a==='1'?202:207,items:null};
    if(t==='V')return vLesson(code);
    {const nl=newLesson(code,t,a);if(nl)return nl}
    if(t==='T'){const L=P_TOPIC[a];return {code,icon:L[0],title:L[1],sub:L[2]||'Нови думи със снимка и звук.',kind:'word',items:L[3].map(wordItem)}}
    if(t==='F'){const L=P_FN[a];return {code,icon:L[0],title:L[1],sub:L[2],kind:'fn',items:L[3].map(wordItem)}}
    if(t==='P'){const L=P_PHR[a];return {code,icon:L[0],title:L[1],sub:L[2]||'Кратки изречения за всеки ден.',kind:'phr',items:PH[a].map(([en,bg])=>({k:'p',en,bg,key:'§P'+en}))}}
    if(t==='S'){const part=+a;const rules=part===1?SOUNDS.slice(0,7):SOUNDS.slice(7);
      return {code,icon:'🔤',title:'Букви и звуци '+part,sub:'Как се четат английските букви, които са различни от българските.',kind:'snd',rules,
        items:rules.map(r=>{const e=r[2][0];return {k:'s',en:e[0],cyr:e[1],bg:e[2],rule:r,key:'§S'+e[0]}})}}
    if(t==='H'){const ws=hParts()[+a-1]||[];return {code,icon:'⭐',title:'Първите 100 · част '+a,sub:'Най-честите английски думи.',kind:'word',items:ws.map(wordItem)}}
    if(t==='X'){return {code,icon:'🔄',title:'Превърни изречението',sub:'Отрицание, въпрос и обратно – с думите от Първите 100.',kind:'tr',items:TR30.map((x,i)=>({k:'x',gi:i,en:x[1],src:x[0],ty:x[2],bg:x[3],key:'§X'+i}))}}
    if(t==='W'){const u=+a.slice(1)-1;const L=W2[a];return {code,icon:UNITS[u][0],title:L[0],sub:'Нови думи за пътуването.',kind:'word',unit:u,items:L[1].filter(w=>byEn[w]||XW[w]).map(wordItem)}}
    if(t==='G'){const L=G2[a];return {code,icon:'📐',title:L[0],sub:'Кратко обяснение и упражнение.',kind:'gram',unit:ORDER2.includes(code)?Math.floor(ORDER2.indexOf(code)/4):exUnit(code),items:L[2].map((x,i)=>({k:'g',ga:a,gi:i,s:x[0],ans:x[1],wr:x[2],en:x[0].replace('___',x[1]),bg:x[3],key:'§G'+a+i}))}}
    if(t==='Y'){const L=STORIES[a];return {code,icon:L[0]==='Диалог'?'💬':'📖',title:L[1],sub:L[0]+' и въпроси към него',kind:'story',sid:a,unit:L[2],items:L[4].map((x,i)=>({k:'sq',q:x[0],en:x[1],wr:[x[2],x[3]],bg:'',key:'§Y'+a+i}))}}
    if(t==='L'){const [g,ix]=a.split('-');const P=window.__lsParts?window.__lsParts().filter(x=>x.g===g):[];const part=P[+ix];
      /* the audio story of a Детектив case comes right before its file */
      if(g==='my'){const c=DATA.K[+ix];if(!part||!c)return {code,kind:'listen',items:[]};return {code,icon:'🎧',title:'Чуй историята: '+part.t,sub:'Слушалня · Детектив · после досието · най-много 1 грешка',kind:'listen',unit:100,part:part.id,items:null}}
      const u=LSU.findIndex(x=>x.includes(a));
      if(!part||u<0)return {code,kind:'listen',items:[]};return {code,icon:part.e,title:part.t,sub:'Слушалня · '+part.kind+' · най-много 1 грешка',kind:'listen',unit:8+u,part:part.id,items:null}}
    if(t==='E'){return window.__reLesson?window.__reLesson(code):{code,kind:'listen',items:[]}}
    if(t==='D'){const c=DATA.K.find(x=>x.id===a);if(!c)return {code,kind:'case',items:[]};return {code,icon:'🕵️',title:c.t,sub:'Досие · '+(c.d?c.d.length+' заключения и ':'')+c.q.length+' въпроса · най-много 1 грешка',kind:'case',cid:a,unit:100,items:null}}
    if(t==='O'){const c=DATA.TO.find(x=>x.id===a);if(!c)return {code,kind:'trip',items:[]};return {code,icon:'🧭',title:c.t,sub:c.s+' · '+c.st.length+' задачи · най-много 1 грешка',kind:'trip',cid:a,unit:101,items:null}}
    if(t==='B'){const [k,r]=a.split('/');
      if(k==='E')return window.__reLesson?window.__reLesson(code):{code,kind:'sb',items:[]};
      const P=sbPairs(code);if(!P.length)return {code,kind:'sb',items:[]};let unit,sub;
      if(k==='L'){const [g,ix]=r.split('-');const part=window.__lsParts().filter(x=>x.g===g)[+ix];unit=8+LSU.findIndex(x=>x.includes(r));sub=part.e+' '+part.t}
      else if(k==='D'){unit=100;sub='🕵️ '+DATA.K.find(x=>x.id===r).t}
      else{unit=101;sub='🧭 '+DATA.TO.find(x=>x.id===r).t}
      return {code,icon:'🧩',title:'Подреди изреченията',sub:sub+' · '+P.length+' изречения · '+sbRule(P.length),kind:'sb',unit,items:null}}
    if(t==='R'){return {code,icon:'🎓',title:'Голям преговор',sub:'Всичко от „Първи стъпки" – последната стъпка!',kind:'rev',items:null}}
  }
  /* Слушалня inside „Пътят напред": after every unit, a listening unit; each recording allows one first-try mistake to unlock the next lesson */
  /* every recording comes after the grammar it uses: „Как мина уикендът?" (past simple) after Part 4, the job interview
     and the lost phone (present perfect, past continuous) after the new grammar lessons; „G:…" entries are grammar lessons */
  const LSU=[['sc-7','dl-0','dl-12','dl-4','bg-0'],['sc-0','sc-4','dl-8','dl-20','bg-1'],['sc-8','dl-21','dl-1','bg-2'],['sc-1','dl-3','dl-11','dl-13','dl-10','bg-3'],
    ['G:perf','dl-9','G:pc','dl-16','dl-2','bg-4'],['sc-5','dl-15','G:modal','dl-18','dl-19','dl-6','bg-5'],['sc-3','sc-2','dl-7','bg-6'],['sc-9','sc-6','dl-5','dl-14','dl-17','bg-7']];
  /* the if + would lesson comes right before the recording „If I Won a Million" */
  const IF2_BEFORE='E:million-1';
  function exUnit(code){
    if(code==='K:perf')return exUnit('G:perf');
    {const p=PX.findIndex(x=>x.some(y=>y[0]===code));if(p>=0)return p}
    const u=LSU.findIndex(x=>x.includes(code));if(u>=0)return 8+u;
    if(code==='G:if2'){try{const L=window.__reLesson&&window.__reLesson(IF2_BEFORE);if(L&&L.unit!=null)return L.unit}catch(e){}}
    return null;
  }
  /* ---- Граматична тренировка: a unit of drills after every listening block (units 200–207, tasks in drills.js) ----
     the 18 topics of „Царски пищови", verb forms, transformations (negative / question / positive), modal verbs, opposites */
  const ZLES=[['pron','be','art'],['prep','pres'],['cont'],['past','quest'],['comp','count','perf'],['pc','fut','modal'],['cond','inf'],['rel','pass']];
  const ZICON={pron:'👤',be:'🟰',art:'🔤',prep:'📍',quest:'❓',pres:'🔁',cont:'⏳',count:'🔢',past:'⏪',comp:'📏',perf:'✅',pc:'🎞️',fut:'🔮',modal:'💪',cond:'🌦️',inf:'🎯',rel:'🔗',pass:'🏗️'};
  const ZU=u=>[...ZLES[u].map(id=>'Z:g-'+id),'Z:c'+(u+1),'Z:t'+(u+1),'Z:s'+(u+1),'Z:m'+(u+1),'Z:o'+(u+1),'Z:d'+(u+1)];
  function zLesson(code,a){
    const zs=()=>window.__zSpecs?window.__zSpecs(code):[];
    if(a.startsWith('g-')){const id=a.slice(2),l=lesById(id),u=ZLES.findIndex(x=>x.includes(id));if(!l||u<0)return {code,kind:'spec',items:[]};
      return {code,icon:ZICON[id]||'📘',title:l.t,sub:'Граматика от „Царски пищови" · '+l.lv,kind:'spec',dk:'gram',unit:200+u,items:null,cards:lesCards(l),specs:zs}}
    const m=/^([tcmospvd])(\d)$/.exec(a);if(!m)return {code,kind:'spec',items:[]};const u=+m[2]-1;
    /* in the part: words no lesson teaches yet – with pictures, and with meanings */
    if(m[1]==='p'||m[1]==='v'){const ZW=window.ZD&&ZD.W,pv=m[1]==='p';const ws=ZW?(pv?(ZW.p[u]||{b:[]}).b:(ZW.m[u]||[])).flat():[];
      const li=w=>{const v=(byEn[w]||[]).find(x=>pv?x.em:1)||(byEn[w]||[])[0];return v?'<li>'+(pv?esc(v.em)+' ':'')+'<b lang="en">'+esc(w)+'</b> – '+esc(v.bg)+'</li>':''};
      const cards=ws.length?[[pv?'Думи и картинки':'Значения','<p class="bgt">'+(pv?'Нови думи с картинки. Прочетете ги, после ги свържете с картинките и ги чуйте.':'Нови думи. Прочетете ги, после ги свържете с определения, примери и преводи.')+'</p><ul class="gl zwl">'+ws.map(li).join('')+'</ul>']]:null;
      return {code,icon:pv?'🖼️':'🔤',title:pv?'Думи и картинки':'Значения',sub:ws.length+' нови думи от речника на курса · '+(pv?'картинки и слушане':'определения, примери и преводи'),kind:'spec',dk:'word',unit:u,items:null,cards,specs:zs}}
    const Z={c:['🧩','Глаголът в празното','Изберете правилната форма на глагола в изречението.','gram'],
      t:['🔄','Превърни изречението','Отрицание, въпрос и обратно – утвърдително изречение.','tr'],
      m:['💪','Модални глаголи','can, must, should, will – значение и форма на глагола след тях.','gram'],
      s:['🧱','Строител на изречения','Подредете думите в изречение и изберете правилната форма.','tr'],
      d:['💬','Диалози','Попълнете празните места в разговора ред по ред.','phr'],
      o:['↔️','Противоположности',u>=2?'Думи с обратно и с близко значение – самостоятелно и в изречение.':'Думи с обратно значение – самостоятелно и в изречение.','word']}[m[1]];
    return {code,icon:Z[0],title:Z[1],sub:Z[2],kind:'spec',dk:Z[3],unit:200+u,items:null,specs:zs}}
  const ORDER2X=()=>{const o=[];for(let u=0;u<8;u++){o.push(...partCodes(u));LSU[u].forEach(c=>{if(c.startsWith('G:')){o.push(c);if(c==='G:perf')o.push('K:perf')}else if(window.__lsParts)o.push('L:'+c,'B:L/'+c)});o.push(...ZU(u));if(u===2)o.push('A:1');if(u===7)o.push('A:2')}const byL=a=>a.map((c,i)=>[c,i]).sort((x,y)=>String(x[0].l).localeCompare(String(y[0].l))||x[1]-y[1]).map(x=>x[0].id);
    const dB=[],oB=[];byL(DATA.K).forEach(id=>{const k=DATA.K.findIndex(x=>x.id===id);if(window.__lsParts&&k>=0)dB.push('L:my-'+k);dB.push('D:'+id,'B:D/'+id)});byL(DATA.TO).forEach(id=>oB.push('O:'+id,'B:O/'+id));
    /* the recordings, Детектив and Изгубеният турист are ordered together from short and easy to long and hard (see ree.js) */
    if(window.__reCodes){const rc=window.__reCodes({D:dB,O:oB});let n=0;const P=[];
      /* a Живи картини stop after every 3rd recording (after its word step), 3 photo places each, all 38 places in turn */
      rc.forEach(c=>{o.push(c);const m=/^E:(\w+)-4$/.exec(c);if(m&&++n%3===0){o.push('C:r-'+m[1]);P.push(m[1])}});
      window.__rePics=id=>P.indexOf(id)}else o.push(...dB,...oB);
    {const k=o.indexOf(IF2_BEFORE);if(k>=0)o.splice(k,0,'G:if2')}
    Object.keys(BEFORE).forEach(b=>{const k=o.indexOf(b);if(k>=0)o.splice(k,0,...BEFORE[b])});
    return o};
  /* Детектив and Изгубеният турист as two chapters of „Пътят напред" (units 100 and 101) */
  const CU={100:['🕵️','Детектив','Случаи за разкриване · '+DATA.K.length+' досиета'],101:['🧭','Изгубеният турист','Ориентиране в непознато място · '+DATA.TO.length+' ситуации']};
  ZLES.forEach((ids,u)=>{CU[200+u]=['🏋️','Граматична тренировка '+(u+1),'Тренировка след част '+(u+1)]});
  /* ---- „Спрегни глагола" on the road: after every 3rd lesson of „Пътят напред" one verb in one tense (codes V:1, V:2 …; the screen is in conj.js) ----
     a tense comes only after the road has explained it; the tenses take turns and every verb is used once before any verb comes back in another tense */
  const V_EVERY=3,V_TENSE={ps:'G:pres',pc:'G:cont',pa:'G:pastq',fg:'G:going',fw:'G:will',pf:'G:perf',pp:'G:pc'},V_NOING=new Set(['have','see','remember','agree','forget']);   // „I am remembering" is not natural English
  let VP={k:'',a:[]};
  function vPlan(Ls){
    const all=window.__conjVerbs;if(!all)return [];
    const k=Ls.length+'|'+Ls[Ls.length-1].code;if(VP.k===k)return VP.a;
    const irr=all.filter(v=>v.irr&&!v.only),reg=all.filter(v=>!v.irr&&!v.only),W=all.filter(v=>v.only).map(v=>v.b),ONLY=Object.fromEntries(all.filter(v=>v.only).map(v=>[v.b,v.only]));for(let i=0;i<Math.max(irr.length,reg.length);i++){if(irr[i])W.push(irr[i].b);if(reg[i])W.push(reg[i].b)}
    const seen=new Set(),used={},last={},out=[];W.forEach(w=>used[w]=[]);
    Ls.forEach((L,i)=>{seen.add(L.code);if((i+1)%V_EVERY||i===Ls.length-1)return;
      if(!Object.values(V_TENSE).some(c=>seen.has(c)))return;
      const T=Object.keys(V_TENSE).filter(t=>seen.has(V_TENSE[t])).sort((x,y)=>(last[x]===undefined?-1:last[x])-(last[y]===undefined?-1:last[y]))[0];
      const w=W.filter(x=>!used[x].includes(T)&&!((T==='pc'||T==='pp')&&V_NOING.has(x))&&(!ONLY[x]||ONLY[x].includes(T))).sort((x,y)=>used[x].length-used[y].length)[0]||W[0];
      last[T]=out.length;used[w].push(T);out.push({at:i,verb:w,tense:T,unit:L.unit})});
    VP={k,a:out};return out}
  function vLesson(code){
    if(!VP.a.length&&window.__conjVerbs)LS(2);
    const x=VP.a[+code.slice(2)-1],T=x&&(window.__cjTenses||[]).find(t=>t[0]===x.tense);
    return {code,icon:'✍️',title:x?'Спрегни „'+x.verb+'"':'Спрегни глагола',sub:(T?T[1]+' · '+T[2].toLowerCase()+' · ':'')+'всички лица · най-много 1 грешка',kind:'conj',dk:'gram',verb:x&&x.verb,tense:x&&x.tense,unit:x?x.unit:undefined,items:null}}
  const withV=Ls=>{const P=vPlan(Ls);if(!P.length)return Ls;const o=[];let j=0;Ls.forEach((L,i)=>{o.push(L);if(P[j]&&P[j].at===i)o.push(vLesson('V:'+(++j)))});return o};
  const LS=n=>{const L=(n===2?ORDER2X():ORDER1X()).map(lesson).filter(L=>L.items==null||L.items.length);return n===2?withV(L):L};
  const pst=n=>{const k=n===2?'path2':'path';if(!S[k]||typeof S[k]!=='object')S[k]={done:{}};if(!S[k].done)S[k].done={};return S[k]};
  /* every lesson is obligatory, the side stops too */
  const fin=n=>{const d=pst(n).done;return LS(n).every(L=>d[L.code])};
  /* path 1 = Първи стъпки, path 2 = Пътят напред (after path 1 is finished) */
  const PV=()=>fin(1)?2:1;
  window.__PV=()=>PV();window.__isDn=c=>!!(pst(1).done[c]||pst(2).done[c]);window.__pathFin=n=>fin(n);
  const PNAME=n=>n===2?'Пътят напред':'Първи стъпки';
  const LESSONS=()=>LS(PV());
  const pstate=()=>pst(PV());
  const doneN=()=>{const d=pstate().done;return LESSONS().filter(L=>d[L.code]).length};
  const allDone=()=>!nextL();
  const nextL=()=>{const d=pstate().done;return LESSONS().find(L=>!d[L.code])||null};
  /* ---------- missed lessons: not done, although a later one is (new stops, stops skipped before, „Първи стъпки" jumped over) ----------
     the next lesson is always the first missed one; the stops after your place on the road stay locked and explain why */
  const isDn=c=>!!(pst(1).done[c]||pst(2).done[c]);
  const missed=()=>{const out=[];let buf=[];[1,2].forEach(n=>{const d=pst(n).done;LS(n).forEach(L=>{if(d[L.code]){out.push(...buf);buf=[]}else buf.push(L)})});return out};
  const lessN=n=>n+(n===1?' пропуснат урок':' пропуснати урока');
  const partOf=L=>L.unit==null?'Първи стъпки':unitHd(L.unit)[1];
  let MSAID=false;
  function missDlg(go,no){
    const M=missed();if(!M.length){go&&go();return}MSAID=true;
    document.querySelectorAll('.missov').forEach(x=>x.remove());
    const ov=h('div',{class:'cleanov missov',role:'dialog','aria-modal':'true','aria-label':'Пропуснати уроци'},h('div',{class:'cc'},
      h('div',{class:'cb','aria-hidden':'true'},'🧭'),h('h3',null,'Имате '+lessN(M.length)),
      h('p',null,M.length===1?'Минете го, за да продължите напред по пътя.':'Минете ги един по един, за да продължите напред по пътя.'),
      h('ul',{class:'missl'},...M.slice(0,3).map(L=>h('li',null,h('span',{'aria-hidden':'true'},L.icon),h('span',null,h('b',null,L.title),h('small',null,partOf(L))))),M.length>3?h('li',{class:'more'},'и още '+(M.length-3)):null),
      h('button',{class:'btn rose huge',type:'button',onclick:()=>{ov.remove();go?go():beginLesson(M[0].code)}},'Към пропуснатия урок'),
      h('button',{class:'btn alt',type:'button',onclick:()=>{ov.remove();no&&no()}},'Не сега')));
    ov.addEventListener('click',e=>{if(e.target===ov){ov.remove();no&&no()}});ov.addEventListener('keydown',e=>{if(e.key==='Escape'){ov.remove();no&&no()}});
    document.body.append(ov);try{ov.querySelector('.btn').focus()}catch(e){}
  }
  /* ---------- the path and its lessons live inside Днес; a lesson in progress is saved after every step ---------- */
  const openPath=()=>{S.tab='today';S.pathView=1;if(S.run&&S.run.lesson)S.run.lesson.paused=0;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  const closePath=()=>{S.pathView=0;if(S.run&&S.run.lesson)S.run.lesson.paused=1;save();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  window.__openPath=openPath;
  /* for the daily session on Днес */
  /* a lesson that was already started is finished first; then come the missed ones, with a message the first time */
  const nextStop=()=>{const c=S.run&&S.run.lesson&&S.run.lesson.code;if(c&&!S.master&&!isDn(c)){const L=lesson(c);if(L)return L}return nextL()};
  const beginNext=c=>{if(!MSAID&&!S.master&&missed().some(L=>L.code===c))missDlg(()=>beginLesson(c),()=>{S.pathView=1;save();renderPanel()});else beginLesson(c)};
  window.__P={next:()=>nextStop(),begin:c=>beginNext(c),missed:()=>missed(),live:()=>!!live(),paused:()=>!!(S.run&&S.run.lesson&&S.run.lesson.paused),allDone:()=>allDone()};
  window.gPath=function(p){S.tab='today';S.pathView=1;save();setTimeout(()=>{renderTabs();renderPanel()},0)};
  let IMAP=null;
  function findItem(key){
    if(!IMAP){IMAP={};[...LS(1),...LS(2)].forEach(L=>(L.items||[]).forEach(it=>{IMAP[it.key]=it}))}
    return IMAP[key]||null;
  }
  const live=()=>S.run&&S.run.lesson&&!S.run.lesson.paused?S.run.lesson:null;
  /* students who know more than 200 words: their exercises stay unlocked (the lessons are obligatory for them too) */
  const skipPath=()=>learnedN()>200;
  /* [icon, title] on the road sign of a part */
  const unitHd=u=>CU[u]?CU[u]:u>=16&&window.__reHead?window.__reHead(u):UNITS[u]||['🎧','Слушай и разбирай: '+UNITS[u-8][1]];
  function drawPath(p){
    const pv=PV(),nx=nextL(),cur=S.run&&S.run.lesson,MS=missed(),miss=new Set(MS.map(L=>L.code));
    const P=[[1,LS(1)],[2,LS(2)]];const tot=P[0][1].length+P[1][1].length;
    const dn=n=>{const d=pst(n).done;return LS(n).filter(L=>d[L.code]).length};
    p.append(h('button',{type:'button',class:'backpill',onclick:closePath},h('span',{'aria-hidden':'true'},'‹'),'Днес'));
    p.append(...head('Вашият път',pv===2?'„Първи стъпки", а след тях „Пътят напред" – пътуването на Бай Ганьо до Лондон. Докоснете светещото кръгче.':'Първо „Първи стъпки", после „Пътят напред". Докоснете светещото кръгче.',null));
    p.append(h('div',{class:'pthead'},h('div',{class:'prog'},h('i',{style:`width:${100*(dn(1)+dn(2))/tot}%`})),h('span',null,`${dn(1)+dn(2)} от ${tot} урока`)));
    if(MS.length)p.append(h('button',{type:'button',class:'missbar',onclick:()=>missDlg()},h('span',{'aria-hidden':'true'},'❗'),h('span',null,h('b',null,lessN(MS.length)),h('small',null,'Минете '+(MS.length===1?'го':'ги')+', за да продължите напред.')),h('span',{class:'la','aria-hidden':'true'},'›')));
    const list=h('ol',{class:'pth'});let z=0;
    P.forEach(([n,Ls])=>{
      const d=pst(n).done,k=dn(n),full=fin(n);
      list.append(h('li',{class:'pstage'+(full?' ok':pv===n?' now':''),'data-stage':String(n)},h('span',{class:'psi'},n===1?'👣':'🗺️'),
        h('div',{class:'pst'},h('small',null,'Етап '+n),h('b',null,PNAME(n)),n===2&&pv===1?h('span',null,S.master?'🔓 Отключен с главния код.':'Отключва се след „Първи стъпки".'):null),
        h('span',{class:'pup'},full?'✓':`${k}/${Ls.length}`)));
      Ls.forEach((L,i)=>{
        const st=(pv===n&&nx&&nx.code===L.code)?'cur':d[L.code]?'done':(S.master||miss.has(L.code)||(cur&&cur.code===L.code))?'opt':'lock';
        if(n===2&&L.unit!=null&&(i===0||Ls[i-1].unit!==L.unit)){const U=unitHd(L.unit);const inU=Ls.filter(x=>x.unit===L.unit);const du=inU.filter(x=>d[x.code]).length,uok=inU.every(x=>d[x.code]);
          list.append(h('li',{class:'punit'+(uok?' ok':inU.some(x=>pv===2&&nx&&x.code===nx.code)?' now':''),'data-u':String(L.unit)},h('span',{class:'pui'},U[0]),
            h('div',{class:'put'},h('small',null,CU[L.unit]?CU[L.unit][2]:L.unit>=16&&window.__reSmall?window.__reSmall(L.unit):L.unit>=8?'Слушалня · след част '+(L.unit-7):'Част '+(L.unit+1)),h('b',null,U[1]),L.unit<8?h('button',{type:'button',class:'pdict',onclick:()=>{window.__vocUnit={n:UNITS[L.unit][1],w:unitWords(L.unit)};VOC_FC=true;S.tab='vocab';S.pathView=0;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},'📖 Речник на частта'):null),h('span',{class:'pup'},uok?'✓':`${du}/${inU.length}`)))}
        const resume=cur&&cur.code===L.code;
        const li=h('li',{class:'pn '+st+(z++%2?' r':'')+(L.side?' side':''),'data-code':L.code,'data-k':L.real?(L.step===4?'word':L.step===5?'sb':'listen'):(L.dk||L.kind||'word'),'data-u':n===1?'s1':String(L.unit)},
          h('button',{type:'button',class:'pnb','aria-label':L.title,onclick:()=>{if(st==='lock'){if(MS.length){missDlg();return}try{toast(n===2&&pv===1?'🔒 Първо завършете „Първи стъпки"':'🔒 Първо завършете предишния урок')}catch(e){}return}
              if(st==='cur'&&window.__sessGo){window.__sessGo();return}if(resume){S.run.lesson.paused=0;save();renderPanel();return}beginLesson(L.code)}},
            h('span',{class:'pni'},st==='lock'?'🔒':L.icon),st==='done'?h('span',{class:'pns'},(pst(n).crown&&pst(n).crown[L.code])?'👑':'⭐'.repeat(d[L.code])):null),
          h('div',{class:'pnt'},h('b',null,L.title),h('small',null,resume?'▶ Продължете урока':miss.has(L.code)?(st==='cur'?'❗ Пропуснат · започнете оттук':'❗ Пропуснат урок'):st==='cur'?'▶ Следващ урок':st==='opt'?'🔓 Отворен':L.sub||'')));
        if(st==='cur')li.append(h('div',{class:'pnbai',html:baiSVG('happy',rankIx())}));
        list.append(li)})});
    p.append(list);
    if(fin(2))p.append(h('div',{class:'pthdone'},'🏁 Стигнахте до края на „Пътят напред"! Бай Ганьо се прибира у дома, а вие вече говорите английски.'));
    setTimeout(()=>{const c=p.querySelector('.pn.cur')||[...p.querySelectorAll('.pn.done')].pop()||p.querySelector('.pn');if(c)try{c.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},300);
  }
  /* one Детектив case or one tourist situation as a path lesson: the text with the real recording, then every question once */
  function caseRun(area,st,L,finish){
    const isC=L.kind==='case',c=(isC?DATA.K:DATA.TO).find(x=>x.id===L.cid);
    if(!c){finish();return}
    const qs=isC?c.q:c.st;if(!Array.isArray(st.res))st.res=[];
    if(isC&&c.d&&c.f&&!st.rev&&!st.res.length){detDeduce(c,area,st,()=>caseRun(area,st,L,finish),[h('div',{class:'lesbar'},h('span',null,L.icon+' Детектив'),h('span',null,'най-много 1 грешка'))]);return}
    const dd=isC&&Array.isArray(st.ded)?st.ded:[];
    const trEl=h('p',{class:'ctr'},isC?c.b:c.y);trEl.hidden=true;
    const trBtn=h('button',{class:'btn alt',type:'button',onclick:()=>{trEl.hidden=!trEl.hidden;trBtn.textContent=trEl.hidden?'Покажи превода':'Скрий превода'}},'Покажи превода');
    const card=h('div',{class:'casefile'+(isC?'':' tourfile')},
      h('div',{class:'chead'},h('span',{class:'cno'},isC?'ДОСИЕ № '+(DATA.K.indexOf(c)+101):'ПЪТЕВОДИТЕЛ'),h('span',{class:'stamp'},c.s)),h('h3',null,c.t),
      (!isC&&c.m&&c.m.length)?mapEl(c.m,c.lg):null,audioText(c.x,(isC?'det-':'tour-')+c.id),trEl,h('div',null,trBtn));
    const qa=h('div');
    area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' '+(isC?'Детектив':'Изгубеният турист')),h('span',null,'най-много 1 грешка')),card,qa);
    const ask=()=>{
      if(!area.isConnected)return;
      const i=st.res.length,score=st.res.filter(Boolean).length;
      if(i>=qs.length){st.first=qs.length+dd.length;st.firstOk=score+dd.filter(Boolean).length;save();finish();return}
      const q=h('div',{class:'q'});
      q.append(h('div',{class:'bar',style:'width:100%'},h('span',null,(isC?'Въпрос ':'Задача ')+(i+1)+' / '+qs.length),h('div',{class:'prog'},h('i',{style:`width:${100*i/qs.length}%`})),h('span',null,'Верни: '+score)));
      let said=false;
      (isC?detQ:tourStep)(c,i,q,ok=>{if(said)return;said=true;st.res.push(!!ok);save();rec(null,ok,(isC?'§K':'§O')+c.id+'|'+i);
        q.append(h('button',{class:'btn rose',type:'button',onclick:ask},i+1<qs.length?(isC?'Следващ въпрос →':'Следваща задача →'):'Край →'));try{q.lastChild.focus()}catch(e){}});
      qa.replaceChildren(q);
    };
    ask();
  }
  /* ---------- „Подреди изреченията": after every listening – the Bulgarian sentence is given, the English one is built from blocks ---------- */
  const SBC={},SB_N=10;
  /* how many first-try mistakes a lesson of n tasks forgives: about 10%, but always at least one, so one slip never blocks the path, however short the lesson */
  window.__maxMiss=n=>{let w=1;while(w+1<n&&Math.round(100*(n-w-1)/n)>=90)w++;return w};
  const sbRule=()=>'най-много 1 грешка';window.__sbRule=sbRule;
  /* a sentence ends at . ! ? followed by a capital letter, a quote or a digit – so "1910 г. и" and "Mr Popov" do not split */
  const sbSents=t=>String(t).replace(/\s+/g,' ').trim().split(/(?<=[.!?]["”“']?)\s+(?=[A-ZА-Я„"“'(0-9])/).map(x=>x.trim()).filter(x=>/[.!?]["”“']?$/.test(x));
  function sbPairs(code){
    if(SBC[code])return SBC[code];
    const m=/^B:(\w)\/(.+)$/.exec(code);if(!m)return [];let raw=[],ready=true;
    try{
      if(m[1]==='L'){ready=!!window.__lsParts;const [g,ix]=m[2].split('-');const part=ready?window.__lsParts().filter(x=>x.g===g)[+ix]:null;if(part)raw=part.lines.map(l=>[l.en,l.bg])}
      else if(m[1]==='D'){const c=DATA.K.find(x=>x.id===m[2]);if(c)raw=[[c.x,c.b]]}
      else if(m[1]==='O'){const c=DATA.TO.find(x=>x.id===m[2]);if(c)raw=[[c.x,c.y]]}
      else if(m[1]==='E'){ready=!!window.__reSents;if(ready)raw=window.__reSents(m[2])}
    }catch(e){}
    const cand=[];
    const qt=x=>/["“”]/.test(x),dg=x=>(x.match(/\d+/g)||[]).join(','),wc=x=>x.split(/\s+/).length;
    const ok=(e,b)=>{const r=wc(b)/wc(e);if(!(r>.45&&r<2.2))return false;const de=dg(e),db=dg(b);return !(de&&db)||de===db};
    raw.forEach(([en,bg])=>{const E=sbSents(en),B=sbSents(bg);if(!E.length||!B.length)return;
      if(E.length===B.length){E.forEach((e,i)=>cand.push([e,B[i]]));return}
      /* dialogue is punctuated differently in the two languages: pair only the sentences before the first and after the last quotation */
      let a=0;while(a<E.length&&a<B.length&&!qt(E[a])&&ok(E[a],B[a])){cand.push([E[a],B[a]]);a++}
      let x=E.length-1,y=B.length-1;const tail=[];while(x>=a&&y>=a&&!qt(E[x])&&ok(E[x],B[y])){tail.unshift([E[x],B[y]]);x--;y--}
      cand.push(...tail)});
    const take=(min,max)=>{const out=[],seen=new Set();cand.forEach(([e,b])=>{const w=e.replace(/[.!?]+$/,'').split(/\s+/);if(w.length<min||w.length>max)return;if(/["“”„«»–—…]|\s-\s|\.\.\./.test(e)||/\p{Extended_Pictographic}|\b[a-d]\)/u.test(e))return;
      const k=e.toLowerCase();if(seen.has(k))return;seen.add(k);out.push([e,b])});return out};
    let out=take(3,15);if(out.length<4)out=take(2,18);if(out.length<3)out=take(2,24);
    const pick=out.length<=SB_N?out:Array.from({length:SB_N},(_,i)=>out[Math.round(i*(out.length-1)/(SB_N-1))]);
    const res=pick.length>=3?pick:[];if(ready)SBC[code]=res;return res;
  }
  window.__sbPairs=sbPairs;
  function sbRun(area,st,L,finish){
    const P=sbPairs(L.code);if(!P.length){finish();return}
    if(!Array.isArray(st.res))st.res=[];
    const qa=h('div');
    area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,sbRule(P.length))),
      h('p',{class:'sbnote'},'Прочетете българското изречение и подредете английските думи така, че да го преведете. Без подсказки.'),qa);
    const ask=()=>{
      if(!area.isConnected)return;
      const i=st.res.length,score=st.res.filter(Boolean).length;
      if(i>=P.length){st.first=P.length;st.firstOk=score;save();finish();return}
      const [en,bg]=P[i],words=en.replace(/[.!?]+$/,'').split(/\s+/),end=(en.match(/[.!?]+$/)||[''])[0];
      const q=h('div',{class:'q sbq'});
      q.append(h('div',{class:'bar',style:'width:100%'},h('span',null,'Изречение '+(i+1)+' / '+P.length),h('div',{class:'prog'},h('i',{style:`width:${100*i/P.length}%`})),h('span',null,'Верни: '+score)));
      const line=h('div',{class:'build'}),pl=h('div',{class:'pool'}),ph=h('span',{class:'bph'},'Докоснете думите отдолу'),pe=h('span',{class:'punct'},end);line.append(ph,pe);
      let fin=false;const chk=h('button',{type:'button',class:'btn rose',hidden:true},'Провери'),idk=h('button',{type:'button',class:'btn idk'},'Не знам');
      const tiles=()=>[...line.querySelectorAll('.tile'),...pl.querySelectorAll('.tile')];
      const over=ok=>{if(fin)return;fin=true;chk.remove();idk.remove();tiles().forEach(x=>x.disabled=true);line.classList.add(ok?'ok':'bad');
        if(!ok)q.append(h('div',{class:'sbfix'},h('small',null,'Правилно:'),h('span',{lang:'en'},en)));
        st.res.push(!!ok);save();try{sfx(ok?'ok':'bad')}catch(e){}
        const nx=h('button',{class:'btn rose',type:'button',onclick:ask},i+1<P.length?'Следващо →':'Край →');q.append(nx);try{nx.focus()}catch(e){}};
      let order=shuffle(words);if(words.length>1&&new Set(words).size>1){let t=0;while(order.join(' ')===words.join(' ')&&t++<8)order=shuffle(words)}
      order.forEach(w=>{const b=h('button',{type:'button',class:'tile',lang:'en'},w);
        b.onclick=()=>{if(fin)return;if(b.parentNode===pl)line.insertBefore(b,pe);else pl.append(b);const n=line.querySelectorAll('.tile').length;ph.hidden=n>0;chk.hidden=n!==words.length};pl.append(b)});
      chk.onclick=()=>over([...line.querySelectorAll('.tile')].map(x=>x.textContent).join(' ').toLowerCase()===words.join(' ').toLowerCase());
      idk.onclick=()=>over(false);
      q.append(h('div',{class:'kind'},'Преведете на английски'),h('div',{class:'lqbg'},'„'+bg+'"'),line,pl,h('div',{class:'sbbtns'},chk,idk));
      qa.replaceChildren(q);try{window.scrollTo({top:0})}catch(e){}
    };
    ask();
  }
  function beginLesson(code){
    const L=lesson(code);const st={code,stage:(GRC[code]||L.cards)?'intro':L.kind==='spec'?'xt':L.kind==='rev'?'prac':L.kind==='story'?'read':'meet',gi:0,mi:0,first:0,firstOk:0,done:0,seen:[],Q:null,cur:null};
    if(L.kind==='rev'){let pool=[];if(L.pool)pool=L.pool();else LS(1).forEach(x=>{if(x.items&&x.kind!=='snd'&&x.kind!=='tr')pool.push(...x.items.map(it=>it.key))});st.items=shuffle(pool).slice(0,12)}
    S.run=S.run||{};S.run.lesson=st;S.pathView=1;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}
  }
  function runLesson(p){
    const st=S.run.lesson;const L0=lesson(st.code);
    if(!L0){delete S.run.lesson;save();return drawPath(p)}
    const L=L0.kind==='rev'?Object.assign({},L0,{items:(st.items||[]).map(findItem).filter(Boolean),kind:'mixrev'}):L0;
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>{st.paused=1;save();renderPanel()}},h('span',{'aria-hidden':'true'},'‹'),PNAME(inP2c(st.code)||/^[LEDOB]:/.test(st.code)?2:1)));
    const area=h('div',{class:'les'});p.append(area);
    const CARDS=L0.cards||GRC[L0.code];
    const typesFor=it=>it.k==='g'?['gf','build']:it.k==='p'?['hear','build']:(it.ex&&L.kind!=='word')?['en2bg','fill']:['en2bg','bg2en'];
    /* ---- explanation ---- */
    const lesId=LESMAP[L.code],lesL=lesId&&lesById(lesId);
    const openLes=()=>{st.paused=1;S.gramLes=lesId;S.tab='gram';S.pathView=0;save();renderTabs();renderPanel();
      setTimeout(()=>{const el=document.getElementById('les-'+lesId);if(el){el.open=true;try{el.scrollIntoView({block:'start',behavior:'smooth'})}catch(e){}}},300)};
    const lesLink=()=>lesL&&!LESG[lesId]?h('button',{type:'button',class:'btn alt leslink',onclick:openLes},'📗 Повече за това: „'+lesL.t+'" в Царски пищови'):null;
    const gBtn=()=>(CARDS||lesL)?h('button',{type:'button',class:'gbtn','aria-label':'Обяснението',onclick:showGr},'📘'):null;
    function showGr(){const ov=h('div',{class:'cleanov grov',role:'dialog'},h('div',{class:'cc gcc'},...(CARDS||[]).map(([t,html])=>h('div',{class:'gcard'},h('h3',null,t),h('div',{html}))),
        lesLink(),h('button',{class:'btn rose',type:'button'},'Разбрах')));ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.btn'))ov.remove()});document.body.append(ov)}
    function intro(){
      const cards=CARDS;if(st.gi>=cards.length){st.stage=(L.kind==='tr'||L.kind==='gram')?'prac':L.kind==='spec'?'xt':'meet';if(st.stage==='prac')buildQ();save();return route()}
      const [t,html]=cards[st.gi];
      area.replaceChildren(...[h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,cards.length>1?`📘 ${st.gi+1} / ${cards.length}`:'📘 Обяснение')),
        h('div',{class:'gcard big'},h('h3',null,t),h('div',{html})),st.gi===cards.length-1?lesLink():null,
        h('div',{class:'mnav'},st.gi>0?h('button',{type:'button',class:'btn alt',onclick:()=>{st.gi--;save();intro()}},'←'):null,
          h('button',{type:'button',class:'btn rose huge',onclick:()=>{st.gi++;save();intro();try{window.scrollTo({top:0})}catch(e){}}},st.gi===cards.length-1?((L.kind==='tr'||L.kind==='gram'||L.kind==='spec')?'Към упражнението →':'Към думите →'):'Напред →'))].filter(Boolean));
    }
    function buildQ(){
      if(L.kind==='tr'){const g=k=>shuffle(L.items.filter((_,i)=>k(i)));st.Q=[...g(i=>i<8),...g(i=>i>=8&&i<22),...g(i=>i>=22)].map(it=>[it.key,'tr',0])}
      else if(L.kind==='story')st.Q=L.items.map(it=>[it.key,'sq',0]);
      else{let its=L.items;
        if(L.kind==='gram'&&its.length>8){const k=it=>'§J'+L.code.slice(2)+'|'+it.gi,m=its.filter(it=>S.miss[k(it)]),n=its.filter(it=>!S.miss[k(it)]&&!((S.pw||{})[it.key]>0)),r=its.filter(it=>!m.includes(it)&&!n.includes(it));
          its=[...sample(m,m.length),...sample(n,n.length),...sample(r,r.length)].slice(0,7)}
        /* a sentence with two sentences in it is not built from blocks */
        const T2=it=>{const t=typesFor(it)[1];return t==='build'&&it.k==='g'&&/[.?!,] /.test(it.en)?'gf':t};
        st.Q=[...shuffle(its.map(it=>[it.key,typesFor(it)[0],0])),...shuffle(its.map(it=>[it.key,T2(it),0]))]}
      st.total=st.Q.length;
    }
    /* ---- meet ---- */
    function showMeet(){
      const meet=L.kind==='snd'?L.rules:L.items;
      if(st.mi>=meet.length){
        st.stage=L.kind==='snd'?'lm':'prac';
        if(st.stage==='prac')buildQ();
        else st.Q=sample(MP.map((_,i)=>i),10).map(i=>[i,Math.random()<.5?0:1,0]);
        st.total=st.Q.length;save();return route();
      }
      const top=h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,`${st.mi+1} / ${meet.length}`),gBtn());
      let card;
      if(L.kind==='snd'){const r=meet[st.mi];
        card=h('div',{class:'mcard snd'},h('div',{class:'mletter'},r[0]),h('p',{class:'mrule'},r[1]),
          h('div',{class:'mex'},r[2].map(([w,c,b])=>h('button',{type:'button',class:'mexw',onclick:()=>sayEn(w)},h('b',{lang:'en'},w),h('small',null,b),h('span',{class:'mspk','aria-hidden':'true'},'🔊')))));
        setTimeout(()=>sayEn(r[2].map(e=>e[0]).join('. ')),350);
      }else{const it=meet[st.mi];const pic=it.k==='w'?picNode(it):null;
        card=h('div',{class:'mcard'},pic?h('div',{class:'mpic'},pic):null,h('div',{class:'men',lang:'en'},it.en),h('div',{class:'mbg'},it.bg),
          it.ex?h('div',{class:'mexs'},h('span',{lang:'en'},it.ex[0].replace('___',it.ex[0].startsWith('___')?it.en.charAt(0).toUpperCase()+it.en.slice(1):it.en)),h('small',null,it.ex[1])):null,
          h('div',{class:'mbtns'},h('button',{type:'button',class:'btn alt',onclick:()=>sayEn(it.en)},'🔊 Чуй'),h('button',{type:'button',class:'btn alt',onclick:()=>sayEn(it.en,{slow:true})},'🐢 Бавно')));
        setTimeout(()=>sayEn(it.en),300);
      }
      area.replaceChildren(top,h('div',{class:'mhint'},st.mi===0?(L.kind==='snd'?'Прочетете правилото и чуйте примерите.':'Запознайте се с думите. После ще ги упражним.'):''),card,
        h('div',{class:'mnav'},st.mi>0?h('button',{type:'button',class:'btn alt',onclick:()=>{st.mi--;save();showMeet()}},'←'):null,
          h('button',{type:'button',class:'btn rose huge',onclick:()=>{st.mi++;save();showMeet()}},st.mi===meet.length-1?'Към упражненията →':'Напред →')));
    }
    /* ---- practice: each item twice, a wrong task comes back a little later ---- */
    function prac(){
      if(st.cur&&st.cur[3])st.cur=null;
      if(!Array.isArray(st.Q)){buildQ();save()}
      if(!st.cur){if(!st.Q.length)return finish();st.cur=st.Q.shift();save()}
      const [key,t]=st.cur;const it=findItem(key)||L.items.find(x=>x.key===key);if(!it){st.cur=null;save();return prac()}
      window.__lt={t,it};
      const bar=h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('div',{class:'prog'},h('i',{style:`width:${100*st.done/(st.total||1)}%`})),gBtn());
      const q=h('div',{class:'q lq2'});area.replaceChildren(bar,q);
      const pool=L.items.filter(x=>x!==it);
      const opts=(f,k)=>shuffle([f(it),...shuffle(pool.length>=2?pool:LESSONS().flatMap(x=>x.items||[]).filter(x=>x!==it)).map(f).filter((v,i,a)=>v!==f(it)&&a.indexOf(v)===i).slice(0,k)]);
      const answer=ok=>{
        const sk=key+'|'+t;if(!st.seen.includes(sk)){st.seen.push(sk);st.first++;if(ok)st.firstOk++}
        if(it.v)rec(it.en,ok);else{try{rec(null,ok,it.k==='g'?'§J'+it.ga+'|'+it.gi:it.k==='x'?'§Jx|'+it.gi:undefined)}catch(e){}S.pw=S.pw||{};S.pw[it.key]=(S.pw[it.key]||0)+(ok?1:0)}
        if(it.ph)try{window.__phMark&&window.__phMark(it.ph[0],it.ph[1],ok)}catch(e){}
        const c=st.cur;if(ok)st.done++;else{c[2]++;if(c[2]<3)st.Q.splice(Math.min(st.Q.length,3),0,[c[0],c[1],c[2]]);else st.done++}
        c[3]=1;save();
        q.append(h('div',{class:'fb '+(ok?'ok':'bad')},h('span',{class:'h'},ok?pick(['Вярно!','Браво!','Точно така!','Супер!']):'Ето кое е вярно:'),
          it.k==='sq'?h('span',null,h('b',null,it.en)):h('span',null,h('b',{lang:'en'},it.en),' – '+it.bg),ok?null:t==='tr'?h('small',null,'Внимавайте за реда на думите и за do / does / not.'):null,ok||c[2]>=3?null:h('small',null,'Тази задача ще дойде пак след малко.')),
          h('button',{class:'btn rose',type:'button',onclick:prac},'Напред →'));
        if(ok&&it.k!=='sq')setTimeout(()=>sayEn(it.en),150);
      };
      const tiles=(list,right,cls)=>{const box=h('div',{class:'pool col'+(cls?' '+cls:'')});
        list.forEach(o=>{const b=h('button',{type:'button',class:'tile'},o);b.onclick=()=>{if(box.dataset.x)return;box.dataset.x=1;const ok=o===right;b.classList.add(ok?'ok':'bad');
          box.querySelectorAll('.tile').forEach(x=>{x.disabled=true;if(x.textContent===right)x.classList.add('ok')});answer(ok)};box.append(b)});return box};
      if(t==='en2bg'){
        q.append(h('div',{class:'kind'},'Какво означава?'),h('div',{class:'lqw',lang:'en'},it.en,h('button',{type:'button',class:'spk2',onclick:()=>sayEn(it.en)},'🔊')),tiles(opts(x=>x.bg,2),it.bg));setTimeout(()=>sayEn(it.en),250);
      }else if(t==='bg2en'){const pic=picNode(it);
        q.append(h('div',{class:'kind'},'Как е на английски?'),pic?h('div',{class:'lqpic'},pic):null,h('div',{class:'lqbg'},'„'+it.bg+'"'),tiles(opts(x=>x.en,2),it.en,'en'));
      }else if(t==='fill'){const [s,b]=it.ex;const parts=s.split('___');const cap=o=>s.startsWith('___')?o.charAt(0).toUpperCase()+o.slice(1):o;
        q.append(h('div',{class:'kind'},'Коя дума липсва?'),h('div',{class:'lqs',lang:'en'},parts[0],h('span',{class:'gap'},'___'),parts[1]||''),h('div',{class:'lqbg sm'},b),tiles(opts(x=>x.en,2).map(cap),cap(it.en),'en'));
      }else if(t==='hear'){const pb=h('button',{type:'button',class:'lplay'},'🔊');pb.onclick=()=>sayEn(it.en,{btn:pb});
        const sl=h('button',{type:'button',class:'lslow'},'🐢 Бавно');sl.onclick=()=>sayEn(it.en,{btn:sl,slow:true});
        q.append(h('div',{class:'kind'},canHear()?'Чуйте и изберете превода':'Прочетете и изберете превода'),canHear()?h('div',{class:'lbox'},pb,sl):h('div',{class:'lqw',lang:'en'},it.en),tiles(opts(x=>x.bg,2),it.bg));
        setTimeout(()=>sayEn(it.en,{btn:pb}),300);
      }else if(t==='gf'){const parts=it.s.split('___');
        q.append(h('div',{class:'kind'},'Коя дума липсва?'),h('div',{class:'lqs',lang:'en'},parts[0],h('span',{class:'gap'},'___'),parts[1]||''),h('div',{class:'lqbg sm'},it.bg),tiles(shuffle([it.ans,...it.wr]),it.ans,'en'));
      }else if(t==='sq'){
        const look=h('button',{type:'button',class:'btn alt sm'},'📖 Виж текста');
        look.onclick=()=>{const v=storyView(L.sid,{all:true});const ov=h('div',{class:'cleanov grov',role:'dialog'},h('div',{class:'cc gcc'},v,h('button',{class:'btn rose',type:'button'},'Затвори')));
          ov.addEventListener('click',e=>{if(e.target===ov||e.target.closest('.cc > .btn')){v.__stop();ov.remove()}});document.body.append(ov)};
        q.append(h('div',{class:'kind'},'Въпрос към '+(STORIES[L.sid][0]==='Диалог'?'диалога':'историята')),h('div',{class:'lqw sqq',lang:'en'},it.q,h('button',{type:'button',class:'spk2',onclick:()=>sayEn(it.q)},'🔊')),tiles(shuffle([it.en,...it.wr]),it.en,'en'),look);setTimeout(()=>sayEn(it.q),250);
      }else if(t==='tr'){
        const words=it.en.replace(/[.!?]$/,'').split(' '),end=(it.en.match(/[.!?]$/)||[''])[0];
        const extra=['do','does','not','is','are','can'].filter(w=>!words.includes(w)&&!words.map(x=>x.toLowerCase()).includes(w));
        const pick1=it.ty==='neg'||it.ty==='aff'?(words.includes('does')?'do':words.includes('do')?'does':words.includes('is')?'are':'does'):(words[0]==='Does'?'Do':words[0]==='Do'?'Does':words[0]==='Is'?'Are':words[0]==='Are'?'Is':'Does');
        const deco=[pick1].filter(w=>!words.includes(w));if(!deco.length&&extra.length)deco.push(extra[0]);
        const line=h('div',{class:'build'}),pl=h('div',{class:'pool'}),ph=h('span',{class:'bph'},'Докоснете думите отдолу'),pe=h('span',{class:'punct'},end);line.append(ph,pe);let fin=false;
        const check=()=>{fin=true;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent).join(' ');const ok=got===words.join(' ');
          line.classList.add(ok?'ok':'bad');[...line.querySelectorAll('.tile'),...pl.querySelectorAll('.tile')].forEach(x=>x.disabled=true);answer(ok)};
        shuffle([...words,...deco]).forEach(w=>{const b=h('button',{type:'button',class:'tile',lang:'en'},w);b.onclick=()=>{if(fin)return;if(b.parentNode===pl)line.insertBefore(b,pe);else pl.append(b);
          ph.hidden=line.querySelectorAll('.tile').length>0;if(line.querySelectorAll('.tile').length===words.length)check()};pl.append(b)});
        const idk=h('button',{type:'button',class:'btn idk'},'Не знам');idk.onclick=()=>{if(fin)return;fin=true;idk.remove();line.classList.add('bad');answer(false)};
        q.append(h('div',{class:'kind'},TRLAB[it.ty]),h('div',{class:'trsrc',lang:'en'},it.src,h('button',{type:'button',class:'spk2',onclick:()=>sayEn(it.src)},'🔊')),
          h('div',{class:'trarr','aria-hidden':'true'},'↓'),line,pl,h('div',{class:'lqbg sm'},'Подсказка: '+it.bg),idk);
      }else if(t==='build'){
        const words=it.en.replace(/[.!?]$/,'').split(' '),end=(it.en.match(/[.!?]$/)||[''])[0];
        const line=h('div',{class:'build'}),pl=h('div',{class:'pool'}),ph=h('span',{class:'bph'},'Докоснете думите отдолу'),pe=h('span',{class:'punct'},end);line.append(ph,pe);let fin=false;
        const check=()=>{fin=true;const got=[...line.querySelectorAll('.tile')].map(x=>x.textContent).join(' ');const ok=got.toLowerCase()===words.join(' ').toLowerCase();
          line.classList.add(ok?'ok':'bad');[...line.querySelectorAll('.tile'),...pl.querySelectorAll('.tile')].forEach(x=>x.disabled=true);answer(ok)};
        shuffle(words.slice()).forEach(w=>{const b=h('button',{type:'button',class:'tile',lang:'en'},w);b.onclick=()=>{if(fin)return;if(b.parentNode===pl)line.insertBefore(b,pe);else pl.append(b);
          ph.hidden=line.querySelectorAll('.tile').length>0;if(line.querySelectorAll('.tile').length===words.length)check()};pl.append(b)});
        const idk=h('button',{type:'button',class:'btn idk'},'Не знам');idk.onclick=()=>{if(fin)return;fin=true;idk.remove();line.classList.add('bad');answer(false)};
        q.append(h('div',{class:'kind'},'Подредете изречението'),h('div',{class:'lqbg'},'„'+it.bg+'"'),line,pl,idk);
      }
    }
    /* ---- Букви и звуци: practice with „Чуй разликата" ---- */
    function lm(){
      if(st.cur&&st.cur[3])st.cur=null;
      if(!st.cur){if(!st.Q.length)return finish();st.cur=st.Q.shift();save()}
      const c=st.cur;const sp={k:'lm',i:c[0],j:c[1]};
      const bar=h('div',{class:'lesbar'},h('span',null,L.icon+' Чуй разликата'),h('div',{class:'prog'},h('i',{style:`width:${100*st.done/(st.total||1)}%`})));
      const card=h('div');area.replaceChildren(bar,card);let answered=false;
      renderSpec(sp,card,ok=>{if(answered)return;answered=true;
        if(ok==='skip'){st.done++;c[3]=1;save();return}
        const sk=c[0]+'|'+c[1];if(!st.seen.includes(sk)){st.seen.push(sk);st.first++;if(ok)st.firstOk++}
        if(ok)st.done++;else{c[2]++;if(c[2]<2)st.Q.splice(Math.min(st.Q.length,3),0,[c[0],c[1],c[2]]);else st.done++}
        c[3]=1;save()},lm);
    }
    /* ---- extra tasks (Смесена тренировка, Капани, Царски пищови): in a 'spec' stop they are the lesson; elsewhere a bonus ---- */
    function xtStage(){
      const gate=L.kind==='spec';
      if(!Array.isArray(st.xq)){const sp=gate?(L.specs?L.specs():[]):[];st.xq=sp.map(x=>[Object.assign({nt:1},x),0]);st.xn=st.xq.length;st.xd=0;save()}
      if(st.xc&&st.xc[2])st.xc=null;
      if(!st.xc){if(!st.xq.length){st.xtDone=1;st.stage='end';save();return finish()}st.xc=st.xq.shift();save()}
      const c=st.xc,sp=c[0];
      const bar=h('div',{class:'lesbar'},h('span',null,L.icon+' '+(gate?L.title:'Още малко упражнения')),h('div',{class:'prog'},h('i',{style:`width:${100*st.xd/(st.xn||1)}%`})),gBtn());
      const card=h('div');
      area.replaceChildren(...[bar,gate?null:h('p',{class:'xtnote'},sp.k==='wr'?'И едно изречение за край – не променя резултата от урока.':'Бонус задачи от „Смесена тренировка" – не променят резултата от урока.'),card].filter(Boolean));
      let answered=false;
      try{
        renderSpec(sp,card,ok=>{if(answered)return;answered=true;
          if(ok==='skip'){st.xd++;c[2]=1;save();return}
          if(gate){if(!c[1]){st.first++;if(ok)st.firstOk++}if(!ok&&!c[1])st.xq.splice(Math.min(st.xq.length,2),0,[sp,1]);else st.xd++}
          else{st.xd++;st.xs=(st.xs||0)+(ok?1:0)}
          c[2]=1;save()},xtStage);
      }catch(e){console.error(e);c[2]=1;st.xd++;save();return xtStage()}
      if(!card.querySelector('.q,.empty')){/* renderSpec could not draw this task */}
      try{window.scrollTo({top:0})}catch(e){}
    }
    /* ---- Match Madness: the part's words on two walls; every pair, before the time runs out ---- */
    function mmRun(){
      const all=(L.words?L.words():[]).map(w=>byEn[w]&&byEn[w][0]).filter(Boolean);
      if(!Array.isArray(st.mmW)){st.mmW=sample(all,Math.min(15,all.length)).map(v=>v.en);save()}
      const P=st.mmW.map(w=>byEn[w][0]),N=P.length,lost=(S.mmL&&S.mmL[L.code])|0,TT=150+60*Math.min(5,lost);
      const go=()=>{
        let made=0,miss=0,left=TT,done=false,selL=null,selR=null,q=P.slice();const L1=[],R1=[];
        const colL=h('div',{class:'mmcol'}),colR=h('div',{class:'mmcol en'});
        const bar=h('div',{class:'blzbar'},h('div',{class:'blzs'}),h('span',{class:'mmdl'},'⚡ Финал на частта'),h('span',{class:'blzsec'},String(TT)));
        const time=h('div',{class:'blzt'},h('i'));
        const box=h('div',{class:'blz mm mmboss'},bar,time,h('div',{class:'blzq mmboard'},colL,colR));
        area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,N+' двойки')),box);
        const upd=()=>{bar.querySelector('.blzs').replaceChildren(h('b',null,made+' / '+N),' двойки'+(miss?' · грешки: '+miss:''));bar.querySelector('.blzsec').textContent=left;time.firstChild.style.width=(100*left/TT)+'%'};
        const mk=(v,side)=>{const b=h('button',{type:'button',class:'mmt in'+(side==='R'?' en':''),lang:side==='R'?'en':'bg'},h('span',null,side==='L'?v.bg:v.en));const c={v,b,side};b.onclick=()=>tap(c);setTimeout(()=>b.classList.remove('in'),300);return c};
        const fill=()=>{while(L1.filter(Boolean).length<Math.min(5,q.length+L1.filter(Boolean).length)&&q.length){const v=q.shift();
            const li=L1.findIndex(x=>!x),ri=R1.findIndex(x=>!x);const a=mk(v,'L'),b=mk(v,'R');
            if(li<0){L1.push(a);colL.append(a.b)}else{L1[li]=a;colL.children[li].replaceWith(a.b)}
            const free=R1.map((x,i)=>x?-1:i).filter(i=>i>=0);const r=free.length?free[Math.floor(Math.random()*free.length)]:-1;
            if(r<0){R1.push(b);colR.append(b.b)}else{R1[r]=b;colR.children[r].replaceWith(b.b)}}};
        fill();upd();
        const end=ok=>{if(done)return;done=true;clearInterval(iv);if(!ok){S.mmL=S.mmL||{};S.mmL[L.code]=lost+1}st.mmOk=ok?1:0;st.mmMiss=miss;st.first=N;st.firstOk=ok?Math.max(0,N-miss):made;st.stage='end';save();setTimeout(finish,ok?700:300)};
        const iv=setInterval(()=>{if(!area.isConnected){clearInterval(iv);return}left--;upd();if(left<=0)end(false)},1000);
        function tap(c){if(done||c.b.classList.contains('gone'))return;
          if(c.side==='L'){if(selL)selL.b.classList.remove('sel');selL=selL===c?null:c}else{if(selR)selR.b.classList.remove('sel');selR=selR===c?null:c}
          if(selL===c||selR===c)c.b.classList.add('sel');
          if(!(selL&&selR))return;const a=selL,b=selR;selL=selR=null;a.b.classList.remove('sel');b.b.classList.remove('sel');
          if(a.v===b.v){made++;a.b.classList.add('gone');b.b.classList.add('gone');try{rec(a.v.en,true)}catch(e){}try{sayEn(a.v.en)}catch(e){}
            const li=L1.indexOf(a),ri=R1.indexOf(b);setTimeout(()=>{if(done)return;L1[li]=null;R1[ri]=null;const ph=()=>h('button',{type:'button',class:'mmt gone',disabled:true});
              a.b.replaceWith(ph());b.b.replaceWith(ph());fill()},250);upd();if(made>=N)end(true)}
          else{miss++;try{rec(a.v.en,false)}catch(e){}[a,b].forEach(x=>{x.b.classList.add('bad');setTimeout(()=>x.b.classList.remove('bad'),400)});upd()}}
      };
      area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,N+' двойки')),
        h('div',{class:'done-card mmintro'},h('div',{class:'mmlogo','aria-hidden':'true'},h('i'),h('i'),h('i'),h('i'),h('i')),
          h('p',null,`Финалът на частта: ${N} думи от нея. Свържете българската тухла с английската – всички двойки за ${lost?(TT/60).toFixed(1).replace('.',',')+' минути':'две минути и половина'}.`),
          h('p',{class:'muted'},'👑 Без нито една грешка получавате короната на частта.'),
          h('button',{class:'btn rose huge',type:'button',onclick:go},'▶ Старт')));
    }
    /* ---- Живи картини stop: new pictures of the part's theme ---- */
    function picRun(){
      if(!window.__scnGate){finish();return}
      window.__scnGate({title:L.icon+' '+L.title+' · '+L.scenes.length+' места',words:L.words?L.words():[],due:dueWords(),scenes:L.scenes,need:PIC_NEED},area,bad=>{st.first=PIC_NEED+(bad|0);st.firstOk=PIC_NEED;st.picDone=1;st.stage='end';save();finish()});
    }
    /* ---- a story or a dialogue: read and listen, then answer ---- */
    function readStory(){
      const go=h('button',{type:'button',class:'btn rose huge',hidden:true,onclick:()=>{v.__stop();st.stage='prac';buildQ();save();route();try{window.scrollTo({top:0})}catch(e){}}},'Към въпросите →');
      const v=storyView(L.sid,{onEnd:()=>{go.hidden=false;try{go.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}}});
      area.replaceChildren(h('div',{class:'lesbar'},h('span',null,L.icon+' '+L.title),h('span',null,'Част '+(L.unit+1))),v,h('div',{class:'mnav'},go));
    }
    function finish(){
      const maxMiss=window.__maxMiss(st.first),missOk=st.first>0&&st.first-st.firstOk<=maxMiss;
      const pct=st.first?Math.round(100*st.firstOk/st.first):100,pass=L.kind==='story'||(L.kind==='mm'?!!st.mmOk:L.kind==='pic'||L.kind==='test'?!!st.picDone:(L.kind==='spec'||L.kind==='sb'||L.kind==='listen')?missOk:(missOk||!st.first)),
        stars=L.kind==='mm'?(st.mmMiss===0?3:st.mmMiss<=2?2:1):pct>=100?3:pct>=95?2:1;
      const inP2=inP2c(L.code)||L.kind==='listen'||L.kind==='case'||L.kind==='trip'||L.kind==='sb';
      /* a few bonus tasks from Смесена тренировка at the end of a passed lesson */
      if(pass&&!st.xtDone&&L.kind!=='spec'){st.xtDone=1;const x=xtFor(L);try{if(L.kind==='gram'&&inP2c(L.code)&&window.__wrSpec)x.push(window.__wrSpec(L.code.slice(2),st.seen))}catch(e){}if(x.filter(Boolean).length){st.xq=x.filter(Boolean).map(z=>[Object.assign({nt:1},z),0]);st.xn=st.xq.length;st.xd=0;st.xc=null;st.stage='xt';save();return xtStage()}save()}
      if(pass&&L.kind==='mm'&&st.mmMiss===0){const P=pst(inP2?2:1);P.crown=P.crown||{};P.crown[L.code]=1}
      /* Живи картини: a passed word lesson of „Първи стъпки" ends with a short check in pictures of its words */
      if(!inP2&&/^(T|F|H):/.test(L.code)&&pass&&!st.picOk&&window.__scnGate){try{
        window.__scnGate({title:L.icon+' '+L.title,words:(L.items||[]).map(it=>it.en).filter(Boolean),due:dueWords(),scenes:'auto',need:PIC_NEED},area,()=>{st.picOk=1;save();finish()});return}catch(e){console.error(e)}}
      /* Живи картини: in „Пътят напред" a passed lesson ends with 5 correct answers in pictures */
      if(inP2&&ORDER2.includes(L.code)&&pass&&!st.picOk&&L.kind!=='listen'&&L.kind!=='case'&&L.kind!=='trip'&&L.kind!=='sb'&&window.__scnGate){try{const ui=L.unit|0,pos=ORDER2.indexOf(L.code)%4;
        const SC=[['day','kitchen','bedroom','day'],['terminal','airport','station','hotel'],['park','library','classroom','living'],['town','oldtown','street','harbour'],
          ['clothes','market','clothes','cafe'],['weather','seasons','weather','park'],['restaurant','cafe','restaurant','kitchen'],['faces','party','faces','party']][ui]||['kitchen'];
        const sc=SC.slice(pos).concat(SC.slice(0,pos));
        window.__scnGate({title:L.icon+' '+L.title,words:((W2['u'+(ui+1)]||[])[1])||[],due:dueWords(),scenes:sc,need:PIC_NEED},area,()=>{st.picOk=1;save();finish()});return}catch(e){console.error(e)}}
      const d=pst(inP2?2:1).done;if(pass)d[L.code]=Math.max(d[L.code]||0,stars);delete S.run.lesson;S.pathView=1;save();
      if(pass){try{window.__gramPassed&&window.__gramPassed(L.code)}catch(e){}try{window.__sessLessonPassed&&window.__sessLessonPassed(L.code)}catch(e){}}
      try{logSession('path',st.firstOk,st.first,0)}catch(e){}
      if(!pass){
        area.replaceChildren(h('div',{class:'done-card'},h('div',{class:'stars'},[0,1,2].map(()=>h('span',{class:'star off'},'⭐'))),
          h('div',{class:'acc'},h('div',{class:'big'},pct+'%'),h('span',{class:'lbl2'},'от първия опит')),
          h('p',null,L.kind==='mm'?'Времето свърши – свързахте '+st.firstOk+' от '+st.first+' двойки. Опитайте пак – ще имате една минута повече!':(maxMiss===1?'За да продължите, допуска се най-много 1 грешка':'За да продължите, допускат се най-много '+maxMiss+' грешки')+' от първия опит. Повторете урока – вторият път винаги е по-лесно!'),
          h('button',{class:'btn rose huge',type:'button',onclick:()=>beginLesson(L.code)},'↻ Повтори урока'),
          h('button',{class:'btn alt',type:'button',onclick:()=>{renderPanel();try{window.scrollTo({top:0})}catch(e){}}},'Към пътеката')));
        return;
      }
      area.replaceChildren(h('div',{class:'done-card'},h('div',{class:'stars'},[0,1,2].map(i=>h('span',{class:'star'+(i<stars?'':' off')},'⭐'))),
        h('div',{class:'acc'},h('div',{class:'big'},pct+'%'),h('span',{class:'lbl2'},'от първия опит')),
        h('p',null,L.kind==='mm'?(st.mmMiss===0?'👑 Перфектна стена – короната на частта е ваша!':'Стената падна! Всички двойки са свързани.'):L.kind==='test'?'Тестът е минат! Слабите теми ще се връщат в преговора, докато станат лесни.':L.kind==='pic'?'Картините са разгадани! Още картини има в Упражнения → Карти с картинки.':L.kind==='conj'?'Браво! Глаголът е спрегнат за всички лица. Още глаголи има в Упражнения → Спрегни глагола.':L.trap?'Капанът е обезвреден! Още такива има в Упражнения → Капани за българи.':L.kind==='spec'?'Браво! Правилото вече е ваше.':L.unitRev?'Частта е преговорена – продължаваме напред!':L.kind==='case'?'Случаят е разкрит! Отлична детективска работа.':L.kind==='trip'?'Стигнахте до целта! Следва следващата ситуация.':L.kind==='sb'?'Браво! Подредихте изреченията – следва следващата стъпка.':L.real?'Браво! Урокът е минат – следва следващата стъпка от главата.':L.kind==='listen'?'Браво! Чухте и разбрахте записа. Можете да го чуете пак в Упражнения → Слушалня.':L.kind==='snd'?'Урокът е завършен!':L.kind==='tr'?'Браво! Вече можете да правите въпроси и отрицания.':L.kind==='gram'?'Браво! Правилото вече е ваше.':L.kind==='story'?(STORIES[L.sid][0]==='Диалог'?'Диалогът е минат! Можете да го чуете пак в Упражнения → Истории и диалози.':'Историята е прочетена! Можете да я чуете пак в Упражнения → Истории и диалози.'):`Урокът е завършен – знаете всички ${L.items.length} ${L.kind==='phr'?'изречения':'думи'} от него!`),
        (!inP2&&fin(1))?h('div',{class:'pthdone'},'🎓 Завършихте „Първи стъпки"! Следва „Пътят напред" – пътуването на Бай Ганьо до Лондон.'):(inP2&&fin(2))?h('div',{class:'pthdone'},'🏁 Завършихте „Пътят напред"! Оттук нататък бутонът „Започни" в Днес ви дава днешния преговор и кратък рунд от 15 задачи.'):null,
        (window.__sessDoneBtn&&window.__sessDoneBtn())||h('button',{class:'btn rose huge',type:'button',onclick:()=>{renderPanel();try{window.scrollTo({top:0})}catch(e){}if(!MSAID&&!S.master&&missed().length)missDlg()}},'Продължи по пътеката →')));
      if(!inP2&&fin(1)&&!S.pathFin){S.pathFin=today();save();try{X.checkStickers(false)}catch(e){}}
      if(inP2&&fin(2)&&!S.path2Fin){S.path2Fin=today();save();try{X.checkStickers(false)}catch(e){}}
    }
    function route(){if(st.stage==='xt'){xtStage();return}if(L.kind==='mm'){mmRun();return}if(L.kind==='pic'){picRun();return}if(L.kind==='test'){if(window.__gramTest)window.__gramTest(area,st,L,finish);else area.replaceChildren(h('p',{class:'empty'},'⏳ Зареждане…'));return}if(L.kind==='conj'){if(window.__cjRoad&&L.verb)window.__cjRoad(area,st,L,finish);else area.replaceChildren(h('p',{class:'empty'},'⏳ Зареждане…'));return}if(L.kind==='sb'){sbRun(area,st,L,finish);return}if(L.kind==='case'||L.kind==='trip'){caseRun(area,st,L,finish);return}if(L.real&&window.__reRun){window.__reRun(area,st,L,finish);return}if(L.kind==='listen'&&window.__lsRun){window.__lsRun(area,st,L,finish);return}if(L.kind==='listen'){/* the listening part of the app is still loading: wait for it, never fall through to an empty lesson */area.replaceChildren(h('p',{class:'empty'},'⏳ Зареждане…'));let n=0;const w=()=>{if(!area.isConnected)return;const L2=lesson(st.code);if(window.__lsRun&&L2&&(L2.part||L2.real)){renderPanel();return}if(++n<60)setTimeout(w,100)};setTimeout(w,100);return}if(st.stage==='read')readStory();else if(st.stage==='intro')intro();else if(st.stage==='meet')showMeet();else if(st.stage==='lm')lm();else prac()}
    route();
  }
  /* ---------- story / dialogue reader (used in the path and in the library) ---------- */
  function storyView(sid,o){
    o=o||{};const s=STORIES[sid];const dlg=s[0]==='Диалог';const lines=s[3];const auto=!o.all;
    const box=h('div',{class:'story balloons'+(dlg?' dlg':'')});const els=[];
    lines.forEach(ln=>{const bai=ln[0]==='Бай Ганьо';const voice=dlg&&!bai?1:0;
      const bgEl=h('small',{class:'sbg'},ln[2]);
      const b=h('button',{type:'button',class:'sline'+(dlg?(bai?' me':' oth'):' nar')+(auto?' wait':'')},dlg?h('span',{class:'swho'},ln[0]):null,h('span',{class:'sen',lang:'en'},ln[1]),bgEl);
      b.onclick=()=>{if(playing)pause();b.classList.toggle('show');sayEn(ln[1],{voice,rate})};
      els.push([b,ln[1],voice]);box.append(b)});
    const dots=h('div',{class:'stype',hidden:true},h('i'),h('i'),h('i'));box.append(dots);
    let playing=false,shown=auto?0:els.length,pos=0,gen=0,timer=null,rate=.95,done=!auto;
    const nWords=t=>t.split(/\s+/).length;
    function show(el){if(!el.classList.contains('wait'))return;el.classList.remove('wait');el.classList.add('pop');box.append(dots)}
    function finish(){playing=false;dots.hidden=true;els.forEach(e=>e[0].classList.remove('on'));pp.textContent='🔁 Чуй отново';pos=0;
      if(!done){done=true;skip.hidden=true;o.onEnd&&o.onEnd()}}
    function step(){
      if(!playing)return;if(pos>=els.length)return finish();
      const [el,t,voice]=els[pos++];const g=++gen;show(el);shown=Math.max(shown,pos);
      els.forEach(e=>e[0].classList.remove('on'));el.classList.add('on');dots.hidden=true;
      try{el.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}
      let a=false,b=false;const go=()=>{if(g!==gen||!playing||!a||!b)return;el.classList.remove('on');
        if(pos<els.length&&els[pos][0].classList.contains('wait'))dots.hidden=false;timer=setTimeout(step,rate<.9?900:600)};
      timer=setTimeout(()=>{b=true;go()},Math.round((canHear()?500:1100)+nWords(t)*(canHear()?120:330)/(rate/.95)));
      if(!(canHear()&&say(t,{voice,rate,onend:()=>{a=true;go()}})))a=true;
    }
    function play(){if(playing)return;playing=true;pp.textContent='⏸ Пауза';step()}
    function pause(){playing=false;gen++;clearTimeout(timer);dots.hidden=true;try{ttsStop()}catch(e){}els.forEach(e=>e[0].classList.remove('on'));pp.textContent='▶ Продължи'}
    const stop=()=>{if(playing)pause()};
    const pp=h('button',{type:'button',class:'btn alt'},auto?'⏸ Пауза':'▶ Чуй всичко');
    pp.onclick=()=>{if(playing)pause();else play()};
    const sl=h('button',{type:'button',class:'btn alt'},'🐢 Бавно');sl.onclick=()=>{rate=rate<.9?.95:.72;sl.classList.toggle('on',rate<.9)};
    const skip=h('button',{type:'button',class:'btn alt',hidden:!auto},'⏭ Покажи всичко');
    skip.onclick=()=>{pause();els.forEach(e=>show(e[0]));dots.hidden=true;finish()};
    const tr=h('button',{type:'button',class:'btn alt'},'🇧🇬 Превод');tr.onclick=()=>{box.classList.toggle('allbg');tr.classList.toggle('on')};
    const wrap=h('div',{class:'storyw'},
      h('div',{class:'sthead'},h('div',{class:'stbai',html:baiSVG(dlg?'laugh':'happy',rankIx())}),h('div',null,h('small',null,(dlg?'💬 Диалог':'📖 История')+' · '+UNITS[s[2]][0]+' '+UNITS[s[2]][1]),h('h3',null,s[1]))),
      h('p',{class:'sthint'},auto?'Изреченията идват едно след друго и се четат на глас. Докоснете изречение – ще видите превода.':'Докоснете изречение – ще го чуете и ще видите превода.'),
      h('div',{class:'stctl'},pp,sl,skip,tr),box);
    wrap.__stop=stop;
    if(auto)setTimeout(()=>{if(wrap.isConnected&&!playing&&shown===0)play()},450);
    return wrap;
  }
  window.__storyView=storyView;
  window.__STORIES=STORIES;
  window.__storyTitle=id=>STORIES[id]&&STORIES[id][1];window.__storyPart=id=>STORIES[id]&&UNITS[STORIES[id][2]].join(' ');
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  if(X.STK&&!X.STK.some(z=>z[0]==='london')){X.STK.push(['london','🇬🇧','До Лондон и обратно','Завършете „Пътят напред"',()=>!!S.path2Fin])}
  if(X.STK&&!X.STK.some(z=>z[0]==='steps')){X.STK.push(['steps','👣','Първи стъпки','Завършете всички уроци от „Първи стъпки"',()=>!!S.pathFin]);try{X.checkStickers(true)}catch(e){}}

  /* ================= 7. task types unlock gradually ================= */
  const UNL=[['fill',30,'Попълни празното място'],['cat',30,'Категории'],['ln',30,'Числа, часове, цени'],['mix',30,'Смесена тренировка'],
    ['lm',50,'Чуй разликата'],['mean',50,'Значения'],['syn',80,'Синоними и антоними'],['lf',80,'Чуй определението'],['ld',100,'Диктовка'],['dlg',100,'Диалози'],
    ['multi',120,'Дълги изречения'],['fam',150,'Словоформи'],['trans',200,'Трансформация'],['det',200,'Детектив'],['tour',200,'Изгубеният турист']];
  /* every game opens when the path has taught what it needs (not by how many words are learned):
     [game, path lesson that opens it]. 'D' / 'O' = when the path reaches its Детектив / Изгубеният турист chapter */
  const UNLP={fill:'F:be',cat:'T:colors',ln:'T:nums',mix:'F:art',lm:'S:2',mean:'H:3',syn:'H:6',lf:'H:6',ld:'P:dialog',dlg:'P:dialog',
    multi:'R',trans:'X:tr',fam:'G:comp',det:'D',tour:'O'};
  const ukey=k=>k==='pair'?'syn':k;
  const P1SET=new Set(ORDER);
  let RCK='',RCV={};
  function reached(code){
    const ck=PV2()+':'+Object.keys(pst(1).done).length+':'+Object.keys(pst(2).done).length;
    if(ck!==RCK){RCK=ck;RCV={}}
    if(code in RCV)return RCV[code];
    return RCV[code]=reached0(code);
  }
  /* open for everyone who has reached path 2, even if they now go back for missed lessons */
  const PV2=()=>PV()===2||skipPath()||Object.keys(pst(2).done).length?2:1;
  function reached0(code){
    try{
      if(P1SET.has(code))return !!pst(1).done[code]||PV2()===2;
      if(code==='D'||code==='O'){const o=ORDER2X(),k=o.findIndex(c=>c.startsWith(code+':'));if(k<0)return fin(2);const d=pst(2).done;
        return PV2()===2&&o.slice(0,k).every(c=>d[c]||!lesson(c)||(lesson(c).items&&!lesson(c).items.length))}
      return PV2()===2&&!!pst(2).done[code];
    }catch(e){return false}
  }
  /* games opened before (by the old word-count rule) stay open */
  const isOpen=k=>{if(S.master)return true;k=ukey(k);if(!UNLP[k])return true;return !!(S.unl&&S.unl[k])||reached(UNLP[k])};
  const lockText=k=>{const c=UNLP[ukey(k)];if(!c)return '';
    if(c==='D')return 'Отключва се, когато пътят стигне до „Детектив"';
    if(c==='O')return 'Отключва се, когато пътят стигне до „Изгубеният турист"';
    let t='';try{t=lesson(c).title}catch(e){}
    return 'Отключва се след урок „'+t+'" от '+(P1SET.has(c)?'„Първи стъпки"':'„Пътят напред"')};
  window.__isOpen=isOpen;
  const _ci=chainItems;
  chainItems=function(){return _ci.apply(this,arguments).filter(sp=>isOpen(sp.k))};
  function checkUnl(quiet){
    S.unl=S.unl||{};const fresh=UNL.filter(u=>!S.unl[u[0]]&&reached(UNLP[u[0]]||'')&&UNLP[u[0]]);
    fresh.forEach(u=>S.unl[u[0]]=today());if(!fresh.length)return;save();
    if(!quiet){S.unlPend=(S.unlPend||[]).concat(fresh.map(u=>u[0]));save();laterU()}
  }
  function laterU(){setTimeout(()=>{const pend=S.unlPend||[];if(!pend.length)return;
    if($p().querySelector('.q,.fcard,.blz .blzq,.boss .bq')&&!$p().querySelector('.done-card'))return;
    if(document.querySelector('.cleanov')){return laterU()}
    S.unlPend=[];save();const names=pend.map(k=>UNL.find(u=>u[0]===k)).filter(Boolean);
    const ov=h('div',{class:'cleanov',role:'dialog'},h('div',{class:'cc unl'},h('div',{class:'rkfig',html:baiSVG('proud',rankIx())}),h('div',{class:'rkn'},'🔓 Ново!'),
      h('h3',null,names.length===1?'Отключихте „'+names[0][2]+'"':'Отключихте нови упражнения'),
      names.length>1?h('ul',{class:'unll'},names.map(u=>h('li',null,u[2]))):h('p',null,'Вече ще го срещате в Днес и в Упражнения.'),
      h('button',{class:'btn rose',type:'button',style:'margin-top:12px'},'Супер!')));
    ov.addEventListener('click',()=>ov.remove());document.body.append(ov);try{sfx('fanfare');buzz([20,40,20,40,80])}catch(e){}},1200)}
  const _rec=rec;
  rec=function(){const r=_rec.apply(this,arguments);try{checkUnl(false)}catch(e){}return r};
  checkUnl(true);

  /* ================= the app: path card on Днес, path in Игри, locks in Игри ================= */
  panelLayer({post(){
    try{
      if(S.tab==='today'&&(live()||S.pathView)){
        const p=$p();p.replaceChildren();try{resetDock&&resetDock()}catch(e){}
        if(live())runLesson(p);else drawPath(p);
        try{window.dockLater&&window.dockLater()}catch(e){}
        return;
      }
      if(S.tab==='today'&&!(S.run&&S.run.today)&&!allDone()){
        const a=$p().querySelector('.today');const st=a&&a.querySelector('.tstart');
        if(st){window.__classicStart=st;const nb=st.cloneNode(true);nb.classList.add('pathgo');
          const b=nb.querySelector('.tsw b'),sp=nb.querySelector('.tsw span');const nx=nextL();
          if(b)b.textContent=doneN()?'Продължи':'Започни';
          if(sp)sp.textContent=`${PNAME(PV())} · урок ${doneN()+1} от ${LESSONS().length}${nx?' · '+nx.title:''}`;
          if(live()&&b)b.textContent='Продължи';
          nb.addEventListener('click',openPath);st.replaceWith(nb);
          a.querySelectorAll('.tparts,.tdone,.cback').forEach(x=>x.remove());
          /* the classic 30-task round stays one tap away */
          const tl=[...a.querySelectorAll(':scope > .sect .tlist')].pop();
          if(tl&&!tl.querySelector('.freeround'))tl.prepend(h('button',{type:'button',class:'tlink freeround',onclick:()=>st.click()},h('span',{class:'li'},'🎯'),h('span',{class:'lt'},h('b',null,'Свободен рунд'),h('span',null,'30 задачи')),h('span',{class:'la'},'›')))}
      }
      if(S.tab==='games'){
        $p().querySelectorAll('.gmcard').forEach(c=>{const t=(c.querySelector('b')||{}).textContent||'';
          const u=UNL.find(x=>['mix','det','tour'].includes(x[0])&&x[2]===t);if(u&&!isOpen(u[0])){c.classList.add('locked');c.disabled=true;
            const s=c.querySelector('.gt');if(s)s.append(h('span',{class:'lockn'},'🔒 '+lockText(u[0])))}});
        $p().querySelectorAll('.drcard').forEach(c=>{const t=(c.querySelector('b')||{}).textContent||'';const u=UNL.find(x=>x[2]===t);
          if(u&&!isOpen(u[0])){c.classList.add('locked');c.disabled=true;const s=c.querySelector('.dt');if(s){s.querySelectorAll('small,.tn').forEach(x=>x.remove());s.append(h('small',null,'🔒 '+lockText(u[0])))}}});
      }
      if(S.unlPend&&S.unlPend.length)laterU();
    }catch(e){}
  }});
  try{if(S.tab==='today'||S.tab==='games')renderPanel()}catch(e){}
})();
;
/* v33: a tap that lands on the bottom bar right after „Продължи" / „Напред" is ignored (it was meant for the button that just moved) */
(function(){let last=0;
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.dbtn,#panel .btn.rose,#panel .tile,#panel .pnb');if(t)last=Date.now()},true);
  document.addEventListener('click',e=>{const nb=e.target.closest&&e.target.closest('.bnav button');if(nb&&Date.now()-last<700){e.stopPropagation();e.preventDefault()}},true);
})();
;
(function(){
  const $p=()=>document.getElementById('panel');
  const goTab=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0,behavior:'auto'})}catch(e){}};
  /* ---------- 2. the sky follows the time of day ---------- */
  function skyKind(){const h=new Date().getHours();return h>=5&&h<10?'morning':h>=10&&h<17?'day':h>=17&&h<21?'evening':'night'}
  const GREET={morning:'Добро утро!',day:'Добър ден!',evening:'Добър вечер!',night:'Лека нощ!'};
  function skySVG(k){
    const hills=`<path d="M0 230 Q60 180 120 205 T240 190 T360 200 L360 260 L0 260Z" fill="var(--h1)"/><path d="M0 245 Q90 215 170 238 T360 228 L360 260 L0 260Z" fill="var(--h2)"/>`;
    const cloud=(x,y,s,c,cls)=>`<g class="cl ${cls||''}" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="26" ry="11" fill="${c}"/><ellipse cx="-14" cy="-6" rx="13" ry="10" fill="${c}"/><ellipse cx="10" cy="-9" rx="15" ry="12" fill="${c}"/></g>`;
    let sky='';
    if(k==='morning')sky=`<circle class="sun" cx="290" cy="150" r="30" fill="#FFD27A"/><circle cx="290" cy="150" r="52" fill="#FFD27A" opacity=".25" class="glow2"/>${cloud(70,70,1,'#FFE3D3','c1')}${cloud(210,48,.8,'#FFEDE3','c2')}`;
    else if(k==='day')sky=`<circle class="sun" cx="196" cy="40" r="20" fill="#FFE27A"/><circle cx="196" cy="40" r="36" fill="#FFF3B0" opacity=".35" class="glow2"/>${cloud(60,60,1.1,'#fff','c1')}${cloud(200,100,.8,'#fff','c2')}${cloud(330,140,.7,'#F5FBFF','c3')}`;
    else if(k==='evening')sky=`<circle class="sun" cx="270" cy="178" r="36" fill="#FFB05C"/><circle cx="270" cy="178" r="60" fill="#FF8A4C" opacity=".25" class="glow2"/>${cloud(80,80,1,'#F7A1B4','c1')}${cloud(220,58,.85,'#E58FB5','c2')}`;
    else{const st=[[30,30],[80,62],[140,24],[200,52],[250,18],[320,70],[110,100],[180,90],[60,130],[300,120],[230,110],[20,90]].map(([x,y],i)=>`<circle class="star2" style="animation-delay:${(i%5)*.6}s" cx="${x}" cy="${y}" r="${i%3?1.4:2}" fill="#FFFBE6"/>`).join('');
      sky=`${st}<g class="moon"><circle cx="196" cy="40" r="16" fill="#FFF4C8"/><circle cx="203" cy="35" r="14" fill="var(--sk1)"/></g>`}
    return `<svg class="skysvg" viewBox="0 0 360 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${sky}${hills}</svg>`;
  }
  /* ---------- 1. the skyline of the city Бай Ганьо has reached ---------- */
  const CITY=[['София','⛪',0],['Белград','🏰',80],['Будапеща','🏛️',200],['Виена','🎡',350],['Мюнхен','🍺',550],['Париж','🗼',800],['Лондон','🕰️',1100]];
  const lrnN=()=>Object.values(S.w||{}).filter(x=>x>=2).length;
  function roadPos(){const n=lrnN();let i=0;CITY.forEach((c,j)=>{if(n>=c[2])i=j});const B=CITY[i+1];const t=B?Math.max(0,Math.min(1,(n-CITY[i][2])/(B[2]-CITY[i][2]))):1;return {i,t,n}}
  const WIN=(pts)=>`<g class="win">${pts.map(([x,y])=>`<rect x="${x}" y="${y}" width="2.4" height="3" rx=".4"/>`).join('')}</g>`;
  const SKY=[
    /* София – Александър Невски and Витоша */
    `<path d="M0 74 Q30 48 64 60 Q100 40 160 66 V100 H0Z" class="far"/>
     <rect x="36" y="56" width="10" height="44"/><path d="M34 58 Q41 44 48 58Z"/><path d="M41 44 v-6 M38.5 41 h5" class="ln"/>
     <rect x="50" y="72" width="64" height="28"/><rect x="70" y="52" width="24" height="22"/><path d="M66 54 Q82 26 98 54Z"/><path d="M82 30 v-10 M78.5 24 h7" class="ln"/>
     <path d="M52 74 Q61 58 70 74Z"/><path d="M94 74 Q103 58 112 74Z"/>${WIN([[56,84],[64,84],[98,84],[106,84],[78,62],[85,62],[40,66]])}`,
    /* Белград – крепостта и Победителят */
    `<path d="M0 84 H160 V100 H0Z" class="far"/>
     <path d="M14 78 h8 v-4 h6 v4 h8 v-4 h6 v4 h8 v-4 h6 v4 h8 v-4 h6 v4 h8 v22 H14Z"/><path d="M36 78 V54 h4 v-4 h4 v4 h4 v-4 h4 v4 h4 V78Z"/>
     <rect x="104" y="36" width="5" height="42"/><circle cx="106.5" cy="32" r="3.5"/><path d="M106.5 28 l3 -6" class="ln"/>
     <path d="M118 78 Q131 54 144 78Z"/><rect x="118" y="78" width="26" height="22"/><path d="M131 58 v-8 M128 53 h6" class="ln"/>${WIN([[42,62],[48,62],[24,88],[60,88],[90,88],[124,86],[134,86]])}`,
    /* Будапеща – Парламентът над Дунав */
    `<rect x="0" y="92" width="160" height="8" class="far"/>
     <rect x="18" y="72" width="124" height="20"/><path d="M64 72 Q80 36 96 72Z"/><path d="M80 44 v-14" class="ln"/>
     ${[22,32,42,52,108,118,128,138].map(x=>`<path d="M${x-3} 72 L${x} 58 L${x+3} 72Z"/>`).join('')}${WIN([[24,80],[34,80],[44,80],[56,80],[100,80],[112,80],[124,80],[134,80],[78,62]])}`,
    /* Виена – виенското колело и „Св. Стефан" */
    `<path d="M0 88 H160 V100 H0Z" class="far"/>
     <circle cx="48" cy="56" r="27" fill="none" class="ln" style="stroke-width:3"/>${[0,30,60,90,120,150].map(a=>`<path d="M${48+27*Math.cos(a*Math.PI/180)} ${56+27*Math.sin(a*Math.PI/180)} L${48-27*Math.cos(a*Math.PI/180)} ${56-27*Math.sin(a*Math.PI/180)}" class="ln"/>`).join('')}
     <path d="M48 56 L34 100 H40 L48 70 L56 100 H62Z"/>
     <path d="M108 100 V64 L118 18 L128 64 V100Z"/><rect x="92" y="72" width="54" height="28"/>${WIN([[96,80],[102,80],[134,80],[140,80],[116,50],[116,40]])}`,
    /* Мюнхен – Фрауенкирхе и Алпите */
    `<path d="M0 70 L24 40 L44 62 L70 30 L98 64 L124 36 L160 72 V100 H0Z" class="far"/>
     <rect x="54" y="68" width="52" height="32"/><rect x="58" y="40" width="14" height="30"/><rect x="88" y="40" width="14" height="30"/>
     <path d="M57 42 Q65 22 73 42Z"/><path d="M87 42 Q95 22 103 42Z"/><path d="M65 26 v-6 M95 26 v-6" class="ln"/>${WIN([[62,48],[66,58],[92,48],[96,58],[62,78],[72,84],[84,84],[96,78]])}`,
    /* Париж – Айфеловата кула */
    `<path d="M0 90 H160 V100 H0Z" class="far"/>
     <rect x="8" y="78" width="26" height="22"/><path d="M8 78 L21 68 L34 78Z"/><rect x="122" y="80" width="30" height="20"/><path d="M122 80 L137 70 L152 80Z"/>
     <path d="M79 8 h2 L84 40 H88 L92 66 H96 L104 100 H94 Q80 78 66 100 H56 L64 66 H68 L72 40 H76Z"/><path d="M70 40 H90 M64 66 H96" class="ln"/>${WIN([[14,84],[22,84],[128,86],[138,86],[146,86]])}`,
    /* Лондон – Биг Бен и Лондонското око */
    `<path d="M0 88 H160 V100 H0Z" class="far"/>
     <rect x="30" y="30" width="16" height="70"/><path d="M28 32 L38 8 L48 32Z"/><circle cx="38" cy="42" r="5" class="clock"/>
     <rect x="48" y="66" width="40" height="34"/>${[52,62,72,82].map(x=>`<path d="M${x-2} 66 L${x} 58 L${x+2} 66Z"/>`).join('')}
     <circle cx="118" cy="56" r="28" fill="none" class="ln" style="stroke-width:3"/>${[0,45,90,135].map(a=>`<path d="M${118+28*Math.cos(a*Math.PI/180)} ${56+28*Math.sin(a*Math.PI/180)} L${118-28*Math.cos(a*Math.PI/180)} ${56-28*Math.sin(a*Math.PI/180)}" class="ln"/>`).join('')}
     <path d="M118 56 L104 100 H110 L118 74 L126 100 H132Z"/>${WIN([[36,56],[36,66],[36,76],[54,74],[64,74],[74,74],[82,84]])}`];
  window.__SKY=SKY;window.__CITY=CITY;
  function skylineSVG(){const P=roadPos();return `<svg class="skyline" viewBox="0 0 160 100" aria-label="${CITY[P.i][0]}" role="img">${SKY[P.i]}</svg>`}
  /* ---------- 2. the road ribbon ---------- */
  window.__ribbon=()=>ribbon();
  function ribbon(){
    const P=roadPos(),A=CITY[P.i],B=CITY[P.i+1];const pos=(P.i+P.t)/(CITY.length-1)*100;
    const r=h('button',{type:'button',class:'roadrib','aria-label':'Пътят до Лондон',onclick:()=>{S.tab='road';save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},
      h('span',{class:'rrl'},h('i',{style:`width:${pos}%`})),
      ...CITY.map((c,j)=>h('span',{class:'rrc'+(j<=P.i?' got':''),style:`left:${j/(CITY.length-1)*100}%`},c[1])),
      h('span',{class:'rrme',style:`left:${pos}%`},'🧳'),
      h('span',{class:'rrt'},B?`${A[0]} → ${B[0]} · още ${B[2]-P.n} ${B[2]-P.n===1?'дума':'думи'}`:'Стигнахте Лондон! 🎉'));
    return r;
  }
  /* ---------- 7. шевица – a cross-stitch band ---------- */
  const SHEV="data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="28" height="14" shape-rendering="crispEdges"><g fill="#B3305A"><rect x="12" y="1" width="4" height="2"/><rect x="10" y="3" width="8" height="2"/><rect x="8" y="5" width="12" height="4"/><rect x="10" y="9" width="8" height="2"/><rect x="12" y="11" width="4" height="2"/></g><g fill="#1A2230"><rect x="12" y="5" width="4" height="4"/><rect x="2" y="6" width="2" height="2"/><rect x="24" y="6" width="2" height="2"/></g><g fill="#D4A017"><rect x="0" y="0" width="2" height="2"/><rect x="26" y="12" width="2" height="2"/><rect x="5" y="3" width="2" height="2"/><rect x="21" y="9" width="2" height="2"/></g></svg>`);
  const shev=cls=>h('div',{class:'shev '+(cls||''),'aria-hidden':'true',style:`background-image:url("${SHEV}")`});
  /* ---------- 4. three rings ---------- */
  function ringBtn(f,center,label,onclick,cls){
    const r=ring(0,62,7);
    const b=h('button',{type:'button',class:'rg '+(cls||''),onclick},h('span',{class:'rgr'},r,h('span',{class:'rgc'},center)),h('span',{class:'rgl'},label));
    requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=r.querySelector('.rv');if(!v)return;const c=+v.getAttribute('stroke-dasharray');
      v.setAttribute('stroke-opacity',f>0?'1':'0');v.setAttribute('stroke-dashoffset',(c*(1-Math.max(Math.min(f,1),f>0?.03:0))).toFixed(2));if(f>=1)r.classList.add('full')}));
    return b;
  }
  /* ---------- the new Днес ---------- */
  function redesign(){
    const p=$p();const a=p.querySelector('.today');if(!a||a.dataset.v37||a.querySelector('.q,.done-card,.les'))return;
    const card=a.querySelector('.baicard');const st=a.querySelector('.tstart');if(!card||!st)return;
    a.dataset.v37=1;
    const ph=p.querySelector(':scope > .phead');if(ph)ph.classList.add('v37hide');
    /* 1 + 2: the hero scene */
    const k=skyKind();let ds='';try{ds=new Date().toLocaleDateString('bg-BG',{weekday:'long',day:'numeric',month:'long'})}catch(e){}
    const fig=card.querySelector('.baifig'),say=card.querySelector('.baisay'),rk=card.querySelector('.rkb');
    const hero=h('section',{class:'baicard hero2 sky-'+k});
    hero.append(h('div',{class:'skyw',html:skySVG(k)}),
      h('div',{class:'skylw',html:skylineSVG()}),
      h('div',{class:'hgreet'},h('h2',null,GREET[k]),h('span',null,ds)),
      h('div',{class:'hrow'},fig,h('div',{class:'hsay'},say,rk?h('div',{class:'hrank'},rk):null)),ribbon(),st);
    const parts=a.querySelector('.tparts');if(parts)hero.append(parts);
    const tg=a.querySelector('.tg');
    card.remove();a.prepend(hero);
    hero.after(shev('under'));
    /* 4: rings – goal, the day's quests, new words */
    const done=S.days[today()]||0,goal=S.goal||100;
    const q=a.querySelector('.quests');const qN=q?q.querySelectorAll('.qr.ok').length:0,qT=q?q.querySelectorAll('.qr').length:3;
    const lw=Object.keys(S.lw||{}).filter(x=>S.lw[x]===today()).length;
    const qbox=h('div',{class:'qbox'});if(q)qbox.append(q);qbox.hidden=!opt('qOpen',false);
    const rings=h('div',{class:'rings'},
      ringBtn(done/goal,String(done),'Цел '+goal,()=>goTab('prog'),done>=goal?'hit':''),
      ringBtn(qN/qT,`${qN}/${qT}`,'Задачи',()=>{qbox.hidden=!qbox.hidden;setOpt('qOpen',!qbox.hidden);rings.classList.toggle('qo',!qbox.hidden)},qN>=qT?'hit':''),
      ringBtn(lw/5,String(lw),'Нови думи',()=>{setOpt('vMode','cards');goTab('vocab')},lw>=5?'hit':''));
    if(!qbox.hidden)rings.classList.add('qo');
    /* 5: the progress carousel */
    const slides=[];
    const road=a.querySelector('.roadst');if(road)road.remove();
    const boss=a.querySelector('.bosscard');if(boss)slides.unshift(boss);
    const wch=a.querySelector('.wch');if(wch)slides.unshift(wch);
    const f1=a.querySelector('.f100');if(f1)slides.push(f1);
    const pile=a.querySelector('.mpile');if(pile)slides.push(pile);
    let stc=0;try{const X=window.__V25;stc=X&&X.STK?X.STK.filter(x=>S.stk&&S.stk[x[0]]).length:0}catch(e){}
    const tot=(window.__V25&&window.__V25.STK||[]).length||38;
    slides.push(h('button',{type:'button',class:'colslide',onclick:()=>goTab('album')},h('span',{class:'ci'},'🎖️'),h('span',{class:'ct'},h('b',null,'Колекция'),h('span',null,`${stc} от ${tot} стикера · карти за всяка дума`)),h('span',{class:'la'},'›')));
    const track=h('div',{class:'ctrack'},slides.map(s=>h('div',{class:'cslide'},s)));
    const dots=h('div',{class:'cdots'},slides.map((_,i)=>h('i',{class:i?'':'on'})));
    track.addEventListener('scroll',()=>{const w=track.firstChild?track.firstChild.getBoundingClientRect().width+10:1;const i=Math.round(track.scrollLeft/w);dots.querySelectorAll('i').forEach((d,j)=>d.classList.toggle('on',j===i))},{passive:true});
    const carousel=h('section',{class:'carousel'},h('div',{class:'chd'},h('h3',null,'Напредък'),h('span',null,'плъзнете →')),track,dots);
    /* order: hero, extras (milestone, comeback), rings + quests, carousel */
    const after=a.querySelector('.shev.under');
    const extras=[...a.querySelectorAll(':scope > .cback')];const ms=a.querySelector('.mscard');if(ms){let w=ms;while(w.parentNode&&w.parentNode!==a)w=w.parentNode;if(w.parentNode===a)extras.push(w)}
    let ref=after;extras.forEach(x=>{ref.after(x);ref=x});
    ref.after(rings);rings.after(qbox);qbox.after(carousel);
    if(tg){let r=carousel;[...tg.children].forEach(c=>{r.after(c);r=c});tg.remove()}
    /* 6: links as round icons */
    a.querySelectorAll(':scope > .sect').forEach(sec=>{if(sec.querySelector('.tlist')){sec.classList.add('ilinks');sec.before(shev('div'))}});
  }
  /* the milestone card is placed before the start button – give it a handle so it can follow the hero */
  new MutationObserver(()=>{const m=document.querySelector('#panel .today > div > .mscard');if(m&&m.parentNode&&!m.parentNode.classList.contains('mscard-wrap'))m.parentNode.classList.add('mscard-wrap')}).observe(document.getElementById('panel'),{childList:true,subtree:true});
  panelLayer({post(){if(S.tab==='today'){try{redesign()}catch(e){console.error(e)}}}});
  try{if(S.tab==='today')renderPanel()}catch(e){}
})();
;
/* keep the ribbon's icons on its inner track */
(function(){const fix=()=>document.querySelectorAll('.roadrib').forEach(r=>{const w=r.clientWidth-36;r.querySelectorAll('.rrc,.rrme').forEach(e=>{if(e.dataset.p==null)e.dataset.p=parseFloat(e.style.left)||0;e.style.left=(18+w*e.dataset.p/100)+'px'})});
  new MutationObserver(()=>{const r=document.querySelector('#panel .roadrib:not([data-fx])');if(r){r.dataset.fx=1;requestAnimationFrame(fix)}}).observe(document.getElementById('panel'),{childList:true,subtree:true});
  addEventListener('resize',fix);try{fix()}catch(e){}})();
;
/* ===== v39: the stories library, the path name, the daily calendar reminder ===== */
(function(){
  const $p=()=>document.getElementById('panel');
  const goT=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  /* the path tab carries the name of the current path */
  const nameFix=()=>{try{const t=TABS.find(x=>x[0]==='path');if(t&&window.__PV&&window.__PV()===2){t[1]='Пътят напред';TABINFO.path='Пътуването на Бай Ганьо до Лондон: 8 части с думи, фрази, граматика, капани, истории и диалози – всяка завършва с Карти с картинки, голям преговор и Match Madness. После слушане, Детектив, Изгубеният турист и истински записи с живи гласове – разговори от BBC и истории с диалози.'}}catch(e){}};
  nameFix();const _rt=renderTabs;renderTabs=function(){nameFix();return _rt.apply(this,arguments)};
  /* ---- Игри → Истории и диалози ---- */
  const LIST=['s1','d1','s2','s3','d2','d3','d4','s4'];
  window.gStories=function(p){
    const cur=S.stView;
    if(cur&&window.__storyView){
      const v=window.__storyView(cur);
      p.append(h('button',{type:'button',class:'backpill',onclick:()=>{v.__stop();S.stView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},h('span',{'aria-hidden':'true'},'‹'),'Всички истории'),v,
        h('button',{type:'button',class:'btn rose huge',style:'margin-top:12px',onclick:()=>{v.__stop();S.stRead=S.stRead||{};S.stRead[cur]=today();S.stView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},'✓ Готово'));
      return;
    }
    p.append(...head('Истории и диалози','Бай Ганьо пътува до Лондон. Докоснете изречение, за да го чуете и да видите превода.',null));
    const d=(S.path2&&S.path2.done)||{};
    p.append(h('div',{class:'stlib'},LIST.map((id,i)=>{
      const code='Y:'+id;const read=d[code]||(S.stRead&&S.stRead[id]);
      return h('button',{type:'button',class:'stcard',onclick:()=>{S.stView=id;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},
        h('span',{class:'si'},id[0]==='d'?'💬':'📖'),
        h('span',{class:'st2'},h('b',null,`${i+1}. `+(window.__storyTitle?window.__storyTitle(id):id)),h('small',null,(id[0]==='d'?'Диалог':'История')+(window.__storyPart?' · '+window.__storyPart(id):''))),
        read?h('span',{class:'sck'},'✓'):h('span',{class:'la'},'›'))})));
  };
  /* ---- daily reminder in the phone's calendar ---- */
  const pad=n=>String(n).padStart(2,'0');
  const remT=()=>opt('remT','19:00');
  const tz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Sofia'}catch(e){return 'Europe/Sofia'}};
  const appUrl=()=>{try{return location.origin&&location.origin!=='null'?location.origin+location.pathname:''}catch(e){return ''}};
  const TITLE='🇬🇧 Инглишко на шиш – 10 минути английски';
  const DESC='Време е за английски! Отворете „Инглишко на шиш" и натиснете „Започни".';
  function startDate(){const [H,M]=remT().split(':').map(Number);const d=new Date();d.setHours(H,M,0,0);if(d<new Date())d.setDate(d.getDate()+1);return d}
  const stamp=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  function gcalUrl(){const a=startDate(),b=new Date(a.getTime()+10*60000);const u=appUrl();
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(TITLE)+'&details='+encodeURIComponent(DESC+(u?'\n'+u:''))+
      '&dates='+stamp(a)+'/'+stamp(b)+'&ctz='+encodeURIComponent(tz())+'&recur='+encodeURIComponent('RRULE:FREQ=DAILY')}
  function ics(){const a=startDate();const n=new Date();const u=appUrl();
    const z=`${n.getUTCFullYear()}${pad(n.getUTCMonth()+1)}${pad(n.getUTCDate())}T${pad(n.getUTCHours())}${pad(n.getUTCMinutes())}${pad(n.getUTCSeconds())}Z`;
    const esc=t=>t.replace(/\\/g,'\\\\').replace(/[,;]/g,m=>'\\'+m).replace(/\n/g,'\\n');
    return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Inglishko na shish//BG','CALSCALE:GREGORIAN','BEGIN:VEVENT','UID:inglishko-daily-'+Date.now()+'@inglishko','DTSTAMP:'+z,
      'DTSTART:'+stamp(a),'DURATION:PT10M','RRULE:FREQ=DAILY','SUMMARY:'+esc(TITLE),'DESCRIPTION:'+esc(DESC+(u?'\n'+u:'')),u?'URL:'+u:null,
      'BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:'+esc('Време е за английски!'),'END:VALARM','END:VEVENT','END:VCALENDAR'].filter(Boolean).join('\r\n')+'\r\n'}
  function dlIcs(){try{const b=new Blob([ics()],{type:'text/calendar;charset=utf-8'});const u=URL.createObjectURL(b);
    const a=h('a',{href:u,download:'inglishko-napomnyane.ics'});document.body.append(a);a.click();setTimeout(()=>{a.remove();URL.revokeObjectURL(u)},1500)}catch(e){}}
  const markSet=()=>{S.remSet=today();save();try{toast('⏰ Напомнянето е готово – запазете го в календара')}catch(e){}};
  function remSection(){
    const inp=h('input',{type:'time',value:remT(),'aria-label':'Час за напомняне'});
    const g=h('a',{class:'btn rose',href:gcalUrl(),target:'_blank',rel:'noopener'},'📅 Добави в Google Календар');
    g.addEventListener('click',()=>{g.href=gcalUrl();markSet();setTimeout(upd,50)});
    const f=h('button',{type:'button',class:'linkbtn'},'Друг календар (Outlook и др.) – файл .ics');
    f.addEventListener('click',()=>{dlIcs();markSet();upd()});
    const ok=h('div',{class:'remok'});
    const upd=()=>{ok.textContent=S.remSet?'✓ Напомняне е добавено. Ако искате друг час – добавете ново и изтрийте старото от календара.':''};
    inp.addEventListener('change',()=>{if(/^\d\d:\d\d$/.test(inp.value)){setOpt('remT',inp.value);g.href=gcalUrl()}});
    upd();
    return h('section',{class:'sect remsec',id:'remsec'},h('h3',null,'⏰ Напомняне всеки ден'),
      h('p',{class:'muted'},'Изберете час. Календарът на телефона ще ви напомня всеки ден – дори когато програмата е затворена.'),
      h('div',{class:'remrow'},h('span',null,'Всеки ден в'),inp),h('div',{class:'rembtns'},g,f),ok);
  }
  progLayer(function(p){try{const r=remSection();const first=p.querySelector('.sect');if(first&&first.nextSibling)first.after(r);else p.append(r)}catch(e){}});
  /* a card in the Днес carousel until the reminder is set */
  panelLayer({post(){
    try{if(S.tab==='stories'&&S.stView){const bp=[...$p().querySelectorAll(':scope > .backpill')].find(b=>/Всички игри/.test(b.textContent));if(bp)bp.remove()}}catch(e){}
    try{if(S.tab!=='today'||S.remSet)return;const tr=$p().querySelector('.carousel .ctrack');if(!tr||tr.querySelector('.remslide'))return;
      const b=h('button',{type:'button',class:'remslide',onclick:()=>{goT('prog');setTimeout(()=>{const s=document.getElementById('remsec');if(s)try{s.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}},250)}},
        h('span',{class:'ci'},'⏰'),h('span',{class:'ct'},h('b',null,'Напомняне всеки ден'),h('span',null,'Сложете го в календара – 10 секунди, и вече няма да забравяте.')),h('span',{class:'la'},'›'));
      const sl=h('div',{class:'cslide'},b);tr.prepend(sl);const dots=$p().querySelector('.carousel .cdots');
      if(dots){dots.querySelectorAll('i').forEach(i=>i.classList.remove('on'));dots.prepend(h('i',{class:'on'}))}}catch(e){}}});
  try{if(S.tab==='today'||S.tab==='stories'||S.tab==='prog'){renderTabs();renderPanel()}}catch(e){}
})();
;
/* ===== v41: a clean screen while playing ===== */
(function(){
  const $p=()=>document.getElementById('panel');
  const NOPLAY=['vocab','prog','gram','album','map','teacher'];
  const PLAYSEL='.q,.les,.blzq,.boss .bq,#panel > .phhead,#panel > .storyw';
  const isPlaying=()=>{const p=$p();if(!p||NOPLAY.includes(S.tab))return false;
    return !!p.querySelector(PLAYSEL)&&!p.querySelector('.done-card,.blz .bres,.blzend')};
  const GAMESET=()=>{try{return TABS.map(t=>t[0])}catch(e){return []}};
  const saved=()=>{if(S.tab==='today'){if(S.run&&S.run.lesson&&!S.run.lesson.paused)return true;return !!(S.run&&S.run.today)}return !!(S.run&&S.run[S.tab])};
  /* ✕ = cancel the round and go one step back: lesson → path, game → its own menu, round → Днес */
  const lessonLive=()=>S.tab==='today'&&S.run&&S.run.lesson&&!S.run.lesson.paused;
  function quit(){
    try{ttsStop()}catch(e){}
    const k=S.tab;delete S.hold;
    if(k==='today'){
      if(lessonLive()){delete S.run.lesson;S.pathView=1}
      else if(S.run)delete S.run.today;
    }else if(k==='stories'&&S.stView){S.stView=null}
    else if(S.run&&S.run[k]){delete S.run[k]}
    save();renderTabs();renderPanel();
    if(k!=='today'&&k!=='stories'&&isPlaying()){            // the game starts by itself – one step back is the games list
      if(S.run)delete S.run[k];S.tab=['boss','road'].includes(k)?'today':'games';save();renderTabs();renderPanel()}
    try{window.scrollTo({top:0})}catch(e){}
  }
  function ask(){
    if(document.querySelector('.qxov'))return;
    let fig='';try{fig=window.__V25.baiSVG('sad',window.__V25.rankIx())}catch(e){}
    const les=lessonLive();
    const ov=h('div',{class:'cleanov qxov',role:'dialog','aria-modal':'true','aria-label':'Прекъсване'},
      h('div',{class:'cc'},fig?h('div',{class:'qxfig',html:fig}):null,
        h('h3',null,les?'Искате ли да прекъснете урока?':'Искате ли да прекъснете рунда?'),
        h('p',null,les?'Ще се върнете на пътеката. Урокът ще започне отначало следващия път.':'Ще се върнете една стъпка назад. Започнатото в този рунд няма да се запази.'),
        h('button',{type:'button',class:'btn rose huge',onclick:()=>ov.remove()},'Не, продължавам'),
        h('button',{type:'button',class:'btn quit',onclick:()=>{ov.remove();quit()}},'Да, прекъсни')));
    ov.addEventListener('click',e=>{if(e.target===ov)ov.remove()});
    document.body.append(ov);try{ov.querySelector('.btn.rose').focus()}catch(e){}
  }
  let busy=false;
  function sync(){
    busy=false;const p=$p();if(!p)return;const on=isPlaying();
    document.body.classList.toggle('playing',on);
    const bar=p.querySelector(':scope > .qxbar');
    if(on&&!bar)p.prepend(h('div',{class:'qxbar'},h('button',{type:'button',class:'qxb','aria-label':'Изход от играта',title:'Изход',onclick:ask},'✕')));
    else if(!on&&bar)bar.remove();
    else if(on&&bar&&p.firstElementChild!==bar)p.prepend(bar);
  }
  new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(sync)}).observe($p(),{childList:true,subtree:true});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('playing')&&!document.querySelector('.cleanov'))ask()});
  /* a held round: Днес / Преговор show their home screen with „Продължи" until the learner goes back in */
  const _sq=startQuiz;startQuiz=function(a,k){if(S.hold&&S.hold===k){delete S.hold}return _sq.apply(this,arguments)};
  const resume=k=>{delete S.hold;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  let k=null,held=null;
  panelLayer({
    pre(){
      k=S.hold;held=null;
      if(k&&S.tab===k&&S.run&&S.run[k]){held=S.run[k];delete S.run[k]}
      else if(k&&!(S.run&&S.run[k])){delete S.hold}
    },
    fin(){if(held){if(!S.run[k])S.run[k]=held;save()}},
    post(){
    if(held){try{
      const p=$p();
      if(k==='today'){const st=p.querySelector('.tstart');
        if(st){const nb=st.cloneNode(true);nb.classList.remove('pathgo');const b=nb.querySelector('.tsw b'),sp=nb.querySelector('.tsw span');
          if(b)b.textContent='Продължи рунда';if(sp)sp.textContent='Започнатият рунд ви чака';nb.addEventListener('click',()=>resume(k));st.replaceWith(nb)}
        p.querySelectorAll('.today .tparts,.today .tdone').forEach(x=>x.remove());
      }else{const card=h('button',{type:'button',class:'resumecard',onclick:()=>resume(k)},h('span',{class:'ri'},'▶'),h('span',null,h('b',null,'Продължи започнатия преговор'),h('span',null,'Оттам, където спряхте')));
        const ph=p.querySelector(':scope > .phead');if(ph)ph.after(card);else p.prepend(card)}
    }catch(e){}}
    sync();
  }
  });
  try{sync()}catch(e){}
})();
;
/* ===== v45: a lighter interface ===== */
(function(){
  const $p=()=>document.getElementById('panel');
  /* 💡 the explanations window, from any screen */
  const fab=h('button',{type:'button',class:'gfab','aria-label':'Царски пищови','aria-expanded':'false',title:'Царски пищови'},'💡');
  let pop=null,lastFocus=null;
  function closeG(){if(!pop)return;pop.remove();pop=null;fab.setAttribute('aria-expanded','false');fab.textContent='💡';try{lastFocus&&lastFocus.focus()}catch(e){}}
  function openG(){
    if(pop)return closeG();lastFocus=document.activeElement;
    const body=h('div',{class:'gpb'});try{gGram(body)}catch(e){body.append(h('p',null,'Царските пищови не можаха да се заредят.'))}
    const x=h('button',{type:'button','aria-label':'Затвори'},'✕');x.onclick=closeG;
    pop=h('div',{class:'gpop',role:'dialog','aria-modal':'true','aria-label':'Царски пищови'},h('div',{class:'gpw'},h('div',{class:'gph'},h('h2',null,'💡 Царски пищови'),x),body));
    pop.addEventListener('click',e=>{if(e.target===pop)closeG()});
    document.body.append(pop);fab.setAttribute('aria-expanded','true');fab.textContent='✕';
    setTimeout(()=>{const q=pop&&pop.querySelector('input');if(q&&matchMedia('(min-width:701px)').matches)q.focus();else x.focus()},50);
  }
  fab.onclick=openG;document.body.append(fab);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&pop){e.stopPropagation();closeG()}},true);
  window.__openGram=openG;
  window.__closeGram=closeG;
  /* 1: the browser's own install button (Android and PC Chrome / Edge) */
  const installed=()=>{try{return matchMedia('(display-mode: standalone)').matches||opt('installed',false)}catch(e){return false}};
  addEventListener('appinstalled',()=>{setOpt('installed',true);document.querySelectorAll('.instb').forEach(x=>x.closest('section')&&x.closest('section').remove())});
  function installBox(){
    if(installed()||!window.__bip)return null;
    const b=h('button',{type:'button',class:'btn rose'},'📲 Инсталирай');
    b.onclick=async()=>{const ev=window.__bip;if(!ev)return;window.__bip=null;try{ev.prompt();const r=await ev.userChoice;if(r&&r.outcome==='accepted')setOpt('installed',true)}catch(e){}renderPanel()};
    return h('section',{class:'sect'},h('div',{class:'instb'},b,h('p',null,'Инглишко като приложение – с икона до другите ви приложения.')));
  }
  document.addEventListener('bipready',()=>{try{if((S.tab==='prog'||S.tab==='today')&&!document.body.classList.contains('playing'))renderPanel()}catch(e){}});
  /* 13 + 15: settings in one box on Аз */
  const SETS=['Размер на текста','Анимации','Външен вид','Глас','Лесно използване'];
  progLayer(function(p){
    try{
      p.querySelectorAll(':scope > .a2hs').forEach(x=>x.remove());
      const ib=installBox();
      const secs=[...p.querySelectorAll(':scope > section')].filter(s=>{const t=(s.querySelector('h3')||{}).textContent||'';return SETS.some(n=>t.trim().startsWith(n))});
      secs.sort((a,b)=>SETS.findIndex(n=>((a.querySelector('h3')||{}).textContent||'').trim().startsWith(n))-SETS.findIndex(n=>((b.querySelector('h3')||{}).textContent||'').trim().startsWith(n)));
      const bk=p.querySelector(':scope > .bksect'),rs=[...p.querySelectorAll(':scope > .rsect')].filter(x=>x!==bk);
      const body=h('div',{class:'setbody'},...secs);
      if(bk)body.append(bk);
      rs.forEach(x=>body.append(x));
      const box=h('details',{class:'setbox',id:'setbox'},h('summary',null,'⚙️ Настройки',h('small',null,'глас, текст, тема, анимации, резервно копие')),body);
      if(opt('setOpen',false))box.open=true;
      box.addEventListener('toggle',()=>setOpt('setOpen',box.open));
      p.append(box);if(ib)box.before(ib);
      /* sections that other parts add later next to a moved one go back out of the box */
      const keep=n=>n===bk||rs.includes(n)||secs.includes(n);
      new MutationObserver(()=>{[...body.children].forEach(n=>{if(!keep(n))box.before(n)})}).observe(body,{childList:true});
    }catch(e){console.error(e)}
  });
  /* 7 + 9 + 1 on Днес */
  panelLayer({post(){
    try{document.body.classList.toggle('on-prog',S.tab==='prog')}catch(e){}
    try{if(S.tab==='today'){const p=$p();
      p.querySelectorAll('.ilinks .tlink, .today > .sect .tlink').forEach(t=>{const b=(t.querySelector('b')||{}).textContent||'';if(/^(Всички игри|Преговор и грешки)$/.test(b.trim()))t.remove()});
      p.querySelectorAll('.today .a2hs').forEach(x=>x.remove());
      const ib=!opt('instOk',false)&&installBox();
      if(ib&&!p.querySelector('.instb')){const x=h('button',{type:'button',class:'linkbtn'},'Не сега');x.onclick=()=>{setOpt('instOk',true);ib.remove()};ib.querySelector('.instb').append(x);
        const ref=p.querySelector('.today .ilinks')||p.querySelector('.today > .sect:last-of-type');if(ref)ref.after(ib);else{const t=p.querySelector('.today');t&&t.append(ib)}}
    }}catch(e){}
  }});
  try{renderTabs();renderPanel()}catch(e){}
})();
;
/* v50: Match Madness among the links on Днес */
(function(){panelLayer({post(){
  try{if(S.tab!=='today')return;const tl=document.querySelector('#panel .today .ilinks .tlist');if(!tl||tl.querySelector('.mmlink'))return;
    const b=h('button',{type:'button',class:'tlink mmlink',onclick:()=>{S.tab='blitz';save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},
      h('span',{class:'li'},'🧱'),h('span',{class:'lt'},h('b',null,'Match Madness'),h('span',null,'Свържете думите')),h('span',{class:'la'},'›'));
    tl.append(b)}catch(e){}}});
  try{if(S.tab==='today')renderPanel()}catch(e){}})();
;
/* everyday audio scenes: lines [speaker, en, bg]; questions [q, right, wrong, wrong] or ['tf', statement, true|false] */
const LS_SC=[
 {id:'station',t:'Влакът за Оксфорд',e:'🚆',l:[
  ['Високоговорител','Attention, please.','Внимание, моля.'],
  ['Високоговорител','The train to Oxford at ten fifteen will leave from platform four.','Влакът за Оксфорд в десет и петнайсет ще тръгне от четвърти перон.'],
  ['Високоговорител','The train is ten minutes late.','Влакът закъснява с десет минути.'],
  ['Високоговорител','We are sorry for the delay.','Извиняваме се за закъснението.']],
  q:[['Which platform does the train leave from?','Platform four','Platform ten','Platform two'],['tf','The train is on time.',false]]},
 {id:'till',t:'На касата',e:'🛒',l:[
  ['Касиерката','Hello. Do you have a bag?','Здравейте. Имате ли торбичка?'],
  ['Клиентът','No, I don\'t. Can I buy one?','Не, нямам. Може ли да си купя?'],
  ['Касиерката','Yes, it\'s twenty pence.','Да, струва двайсет пенса.'],
  ['Касиерката','That\'s fourteen pounds fifty, please.','Общо четиринайсет паунда и петдесет, моля.'],
  ['Клиентът','Here\'s twenty pounds.','Ето двайсет паунда.'],
  ['Касиерката','Thank you. Here\'s your change, five pounds fifty. Have a nice day!','Благодаря. Ето ви рестото, пет паунда и петдесет. Приятен ден!']],
  q:[['How much does the customer pay in total?','£14.50','£20','£5.50'],['tf','The customer has a bag.',false]]},
 {id:'book',t:'Резервация по телефона',e:'📞',l:[
  ['Ресторантът','Hello, Rosa\'s Restaurant.','Ало, ресторант „Роза".'],
  ['Жената','Hi. I\'d like to book a table for Friday, please.','Здравейте. Искам да запазя маса за петък, моля.'],
  ['Ресторантът','For how many people?','За колко души?'],
  ['Жената','For four people, at seven o\'clock.','За четирима, в седем часа.'],
  ['Ресторантът','I\'m sorry, seven o\'clock is full. Is eight OK?','Съжалявам, в седем е пълно. В осем удобно ли е?'],
  ['Жената','Yes, eight is fine.','Да, в осем е добре.'],
  ['Ресторантът','Great. What\'s your name, please?','Чудесно. Името ви, моля?'],
  ['Жената','Petrova. P-E-T-R-O-V-A.','Петрова. П-Е-Т-Р-О-В-А.']],
  q:[['What time is the table for?','Eight o\'clock','Seven o\'clock','Four o\'clock'],['tf','The table is for Friday.',true]]},
 {id:'waiter',t:'Сервитьорът',e:'🍝',l:[
  ['Сервитьорът','Are you ready to order?','Готови ли сте да поръчате?'],
  ['Мъжът','Yes. I\'d like the chicken soup, please.','Да. Искам пилешка супа, моля.'],
  ['Сервитьорът','I\'m sorry, we don\'t have any soup today.','Съжалявам, днес нямаме супа.'],
  ['Мъжът','Oh. Then the pasta with vegetables, please.','А. Тогава пастата със зеленчуци, моля.'],
  ['Сервитьорът','And what would you like to drink?','А какво ще пиете?'],
  ['Мъжът','Just water, please.','Само вода, моля.']],
  q:[['What does the man order in the end?','Pasta with vegetables','Chicken soup','Fish and chips'],['tf','He wants a glass of wine.',false]]},
 {id:'gate',t:'Полетът за София',e:'✈️',l:[
  ['Високоговорител','Good afternoon.','Добър ден.'],
  ['Високоговорител','This is the last call for flight BA eight seven oh to Sofia.','Това е последно повикване за полет BA 870 за София.'],
  ['Високоговорител','Please go to gate twenty-one now.','Моля, отидете веднага на изход двайсет и едно.'],
  ['Високоговорител','The gate closes in five minutes.','Изходът се затваря след пет минути.']],
  q:[['Where is the flight going?','To Sofia','To London','To Rome'],['tf','The gate closes in fifteen minutes.',false]]},
 {id:'weather',t:'Времето по радиото',e:'🌦️',l:[
  ['Радиото','And now the weather.','А сега – времето.'],
  ['Радиото','Today it will be cold and cloudy in London, with some rain in the afternoon.','Днес в Лондон ще бъде студено и облачно, с малко дъжд следобед.'],
  ['Радиото','Don\'t forget your umbrella!','Не забравяйте чадъра си!'],
  ['Радиото','Tomorrow will be sunny but windy, and the temperature will be twelve degrees.','Утре ще бъде слънчево, но ветровито, а температурата ще е дванайсет градуса.']],
  q:[['What will the weather be like tomorrow?','Sunny and windy','Rainy and cold','Snowy'],['tf','It will rain this afternoon.',true]]},
 {id:'pharmacy',t:'В аптеката',e:'💊',l:[
  ['Фармацевтът','Good morning. How can I help you?','Добро утро. С какво мога да помогна?'],
  ['Жената','I have a sore throat and a cough.','Боли ме гърлото и кашлям.'],
  ['Фармацевтът','Do you have a temperature?','Имате ли температура?'],
  ['Жената','No, I don\'t.','Не, нямам.'],
  ['Фармацевтът','Take these tablets three times a day, after food. And drink something hot.','Пийте тези таблетки три пъти на ден, след хранене. И пийте нещо топло.'],
  ['Жената','How much are they?','Колко струват?'],
  ['Фармацевтът','Six pounds, please.','Шест паунда, моля.']],
  q:[['How often should she take the tablets?','Three times a day','Twice a day','Once a day'],['tf','She has a temperature.',false]]},
 {id:'voicemail',t:'Гласово съобщение',e:'📱',l:[
  ['Кейт','Hi Ivan, it\'s Kate.','Здрасти, Иван, Кейт е.'],
  ['Кейт','I\'m sorry, but I can\'t meet you at the cinema tonight. My car is broken.','Съжалявам, но не мога да се видим на кино довечера. Колата ми е развалена.'],
  ['Кейт','Can we go on Saturday instead?','Може ли да отидем в събота вместо това?'],
  ['Кейт','Call me back. My number is oh seven nine, four five six, two two one.','Обади ми се. Номерът ми е 079 456 221.'],
  ['Кейт','Bye!','Чао!']],
  q:[['Why can\'t Kate go to the cinema tonight?','Her car is broken','She is ill','She is at work'],['tf','Kate wants to go on Saturday.',true]]},
 {id:'bus',t:'В автобуса',e:'🚌',l:[
  ['Мъжът','Excuse me, does this bus go to the British Museum?','Извинете, този автобус ходи ли до Британския музей?'],
  ['Шофьорът','No, it doesn\'t. You need the number seventy-three.','Не, не ходи. Трябва ви номер седемдесет и три.'],
  ['Мъжът','Where can I get it?','Откъде мога да го хвана?'],
  ['Шофьорът','Across the road, at the next stop.','Отсреща, на следващата спирка.'],
  ['Мъжът','Thanks! Can I pay on the bus?','Благодаря! Мога ли да платя в автобуса?'],
  ['Шофьорът','Yes, but only by card. No cash.','Да, но само с карта. Без пари в брой.']],
  q:[['Which bus does the man need?','Number seventy-three','Number thirty-seven','Number thirteen'],['tf','He can pay with cash on the bus.',false]]},
 {id:'wake',t:'На рецепцията',e:'🛎️',l:[
  ['Гостът','Hello. Can I have a wake-up call tomorrow morning, please?','Здравейте. Може ли да ме събудите утре сутрин по телефона?'],
  ['Рецепцията','Of course. What time?','Разбира се. В колко часа?'],
  ['Гостът','At half past six, please. I have an early flight.','В шест и половина, моля. Имам ранен полет.'],
  ['Рецепцията','No problem. Would you like a taxi to the airport too?','Няма проблем. Искате ли и такси до летището?'],
  ['Гостът','Yes, please. At seven o\'clock.','Да, моля. В седем часа.']],
  q:[['What time is the wake-up call?','Half past six','Seven o\'clock','Half past seven'],['tf','The guest wants a taxi to the airport.',true]]}
];
/* questions for the dialogues in DATA.G (by id) */
const LS_GQ={
 meet:[['Where is Elena from?','Bulgaria','Italy','England'],['What is Tom\'s job?','He is a teacher','He is a nurse','He is a doctor'],['tf','Elena lives in Plovdiv.',true]],
 cafe:[['What does the customer drink?','Tea with milk','Coffee with sugar','Orange juice'],['How much does it cost?','Six euros fifty','Five euros sixty','Sixteen euros'],['tf','The customer pays in cash.',false]],
 shop:[['What is the customer looking for?','A jacket','A dress','Shoes'],['What is the problem with the first one?','It is too small','It is too big','It is too expensive'],['tf','The customer buys the jacket in the end.',true]],
 way:[['Where does the person want to go?','The train station','The bank','The post office'],['How far is it?','About five minutes on foot','About fifteen minutes by bus','Very far'],['tf','The station is next to the bank.',false]],
 phone:[['Where do they want to go?','To the cinema','To a restaurant','To the theatre'],['What time does the film start?','At eight','At half past seven','At seven'],['tf','They will meet at half past seven.',true]],
 hotel:[['How many nights is the reservation for?','Two nights','One night','Three nights'],['What time is breakfast?','From seven to ten','From six to nine','From eight to eleven'],['tf','The Wi-Fi password is on the key card.',true]],
 doctor:[['What is the problem?','A terrible headache','A sore leg','A stomach ache'],['How often should the patient take the medicine?','Twice a day','Three times a day','Once a day'],['tf','The patient has had the problem for a week.',false]],
 restaurant:[['What does the waiter recommend?','The fish','The soup','The chicken'],['What does the customer drink?','White wine','Red wine','Water'],['tf','The customer didn\'t like the meal.',false]],
 airport:[['Where is the passenger flying to?','London','Sofia','Paris'],['What is the problem with the flight?','A thirty-minute delay','It is cancelled','The gate is closed'],['tf','The passenger has two suitcases.',false]],
 job:[['Where did the person work before?','In a hotel, as a receptionist','In a bank','In a school'],['Which languages can the person speak?','Bulgarian, English and a little German','Only English','Bulgarian and French'],['tf','They will call the person next week.',true]],
 flat:[['How many bedrooms does the flat have?','Two','One','Three'],['How much is the rent?','Five hundred euros a month','Five hundred euros a week','Fifty euros a month'],['tf','The flat is far from the metro.',false]],
 weekend:[['Where did Sara go at the weekend?','To the mountains','To the sea','To London'],['What did they do there?','They walked and had a picnic','They went skiing','They went shopping'],['tf','The weather was cold at night.',true]],
 supermarket:[['How many apples do they need?','About six','About two','Ten'],['What size of coffee packet should they buy?','A big one','A small one','Two small ones'],['tf','They have some milk at home.',false]],
 bank:[['What does the customer want to do?','Open a bank account','Change money','Close an account'],['When will the card arrive?','In about a week','Today','In a month'],['tf','Opening the account is free.',true]],
 complaint:[['What doesn\'t work in the room?','The air conditioning','The shower','The TV'],['What is special about the new room?','It has a view of the sea','It is bigger','It is cheaper'],['tf','The room next door is very quiet.',false]],
 plans:[['Which countries is the person thinking about?','Italy or Spain','France or Greece','Spain or Portugal'],['When did the friend go to Spain?','Two years ago','Last summer','Never'],['tf','The friend thinks Spain is very expensive.',false]],
 lost:[['Where was the person when they last had the phone?','In a café on the main square','On the bus','In a shop'],['What does the phone look like?','Black, with a red case','Red, with a black case','White'],['tf','The café staff found the phone.',false]],
 neighbours:[['What was the problem last night?','Very loud music','A barking dog','A broken door'],['Why was there a party?','It was the son\'s birthday','It was a wedding','It was New Year'],['tf','The neighbour says it won\'t happen again.',true]],
 exam:[['When is the exam?','Tomorrow','Today','Next week'],['What do they decide to do?','Test each other','Go to the cinema','Go to bed at once'],['tf','"For" is used with a period of time.',true]],
 birthday:[['When is Mum\'s birthday?','On Saturday','On Sunday','On Friday'],['What present do they choose in the end?','A cooking class','Some flowers','A book'],['tf','The present costs about eighty euros.',true]],
 taxi:[['Where does the passenger want to go?','To the central station','To the airport','To a hotel'],['How much is the taxi?','Twelve euros','Twenty euros','Fifteen euros'],['tf','There is a lot of traffic today.',false]],
 sports:[['When are the yoga classes?','On Tuesdays','On Fridays','Every day'],['How much is the gym a month?','Thirty euros','Thirteen euros','Fifty euros'],['tf','The first week is free.',true]]
};

/* ===== v51: Слушалня – a listening room with tap-to-play lines, follow-along, questions, gap-fill and a sentence builder ===== */
(function(){
  const $p=()=>document.getElementById('panel');
  const X=()=>window.__V25||{};
  S.ls=S.ls&&typeof S.ls==='object'?S.ls:{done:{},ms:0};S.ls.done=S.ls.done||{};S.ls.ms=S.ls.ms||0;
  const goT=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const STOP=new Set('the and but with that this they them then than there their what when where which your you are was were have has had for from not can could would will shall should into onto about over very just only also some any all its his her him she he our out off too much many more most here here\'s it\'s don\'t isn\'t aren\'t i\'m'.split(' '));

  /* ---------------- the parts ---------------- */
  const sents=t=>(String(t).match(/[^.!?]+[.!?]+["”']?|[^.!?]+$/g)||[t]).map(x=>x.trim()).filter(Boolean);
  const unbrace=t=>String(t).replace(/\{([^;}]*)[^}]*\}/g,'$1');
  let PARTS=null;
  /* a real recording with one start time per sentence (the Детектив recordings) */
  const recOf=(key,n)=>{try{const m=AUD[key];return m&&m.s&&m.s.length===n?{url:'audio/'+key+'.ogg',s:m.s}:null}catch(e){return null}};
  function build(){
    if(PARTS)return PARTS;const P=[];
    LS_SC.forEach(sc=>P.push({g:'sc',t:sc.t,e:sc.e,kind:'Сцена',lines:sc.l.map(([s,en,bg])=>({s,en,bg})),
      q:sc.q}));
    const ST=window.__STORIES||{};
    ['s1','d1','s2','s3','d2','d3','d4','s4'].forEach(k=>{const s=ST[k];if(!s)return;
      P.push({g:'bg',t:s[1],e:s[0]==='Диалог'?'💬':'📖',kind:s[0],lines:s[3].map(([sp,en,bg])=>({s:sp,en,bg})),q:(s[4]||[]).slice(0,5)})});
    (DATA.G||[]).forEach(g=>{P.push({g:'dl',t:g.t,e:'🗣️',kind:'Разговор',sub:g.d,
      lines:g.x.map(([sp,en,bg])=>{const m=String(en).match(/\{([^}]*)\}/);return {s:sp,en:unbrace(en),bg,raw:en,gap:m?m[1].split(';')[0]:null}}),q:LS_GQ[g.id]||[]})});
    (DATA.K||[]).forEach(k=>{let E=sents(k.x),B=sents(k.b);
      try{const m=AUD['det-'+k.id],A=auSplit(k.x);if(m&&m.s.length!==E.length&&m.s.length===A.length){E=A;const BA=auSplit(k.b);B=BA.length===A.length?BA:B}}catch(e){}const pair=E.length===B.length;
      P.push({g:'my',t:k.t,e:'🔎',kind:'История',sub:k.s,lines:E.map((en,i)=>({s:'',en,bg:pair?B[i]:''})),bgAll:pair?'':k.b,
        q:(k.q||[]).slice(0,6).map(x=>[x[1],x[2][0],x[2][1],x[2][2]]),rec:recOf('det-'+k.id,E.length)})});
    P.forEach((p,i)=>{p.id='p'+String(i+1).padStart(2,'0');p.n=i+1;
      const who=[];p.lines.forEach(l=>{if(l.s&&!who.includes(l.s))who.push(l.s);l.vi=l.s?who.indexOf(l.s)%2:0});p.dlg=who.length>1});
    return PARTS=P;
  }
  const GROUPS=[['sc','Сцени от всеки ден','Кратки съобщения и разговори: гара, магазин, телефон, ресторант.'],
    ['bg','Бай Ганьо в Лондон','Историите и диалозите от „Пътят напред".'],
    ['dl','Разговори','Ежедневни разговори между двама души.'],
    ['my','Истории със загадка','По-дълги истории – слушайте внимателно подробностите.']];

  /* ---------------- speech: two voices, accent, speed, word timing ---------------- */
  const isAcc=(v,a)=>new RegExp('^en[-_]'+a+'$','i').test(v.lang);
  const accs=()=>{const a=TTS.v||[];return {GB:a.some(v=>isAcc(v,'GB')),US:a.some(v=>isAcc(v,'US'))}};
  const acc=()=>{let a=opt('lsAcc','');const av=accs();if(a&&av[a])return a;
    const f=(TTS.v||[])[0];if(f&&isAcc(f,'US'))return 'US';return av.GB||!av.US?'GB':'US'};
  const pool=()=>{const all=TTS.v||[];const a=acc();const p=all.filter(v=>isAcc(v,a));return p.length?p:all};
  const spd=()=>+opt('lsSpd',1)||1;
  let msBuf=0;
  function addMs(d){if(!(d>0))return;d=Math.min(d,30000);S.ls.ms+=d;msBuf+=d;if(msBuf>5000){msBuf=0;save();try{X().checkStickers&&X().checkStickers(false)}catch(e){}}}
  function toks(t){const out=[];const re=/\S+/g;let m;while((m=re.exec(t)))out.push([m.index,m[0]]);return out}
  /* speak one line; cb.word(tokenIndex) while it is spoken, cb.end() when it finishes */
  function speak(text,vi,cb){
    cb=cb||{};const g=TTS.gen;
    if(!TTS.ok){setTimeout(()=>{if(g===TTS.gen)cb.end&&cb.end()},300);return}
    const pv=pool();const two=pv.length>1;const v=pv[vi&&two?1:0];
    const u=new SpeechSynthesisUtterance(text);
    if(v){u.voice=v;u.lang=v.lang}else u.lang=acc()==='US'?'en-US':'en-GB';
    u.rate=0.95*spd();u.pitch=vi&&!two?1.3:1;
    const T=toks(text);let t0=Date.now(),bd=false,fin=false,timers=[];
    const clr=()=>{timers.forEach(clearTimeout);timers=[]};
    const tokAt=ci=>{let k=0;for(let i=0;i<T.length;i++){if(T[i][0]<=ci)k=i;else break}return k};
    function estimate(){ /* no word events from this voice: move the underline by an estimate */
      const per=1000/(13.5*u.rate);let at=0;
      T.forEach(([o,w],i)=>{timers.push(setTimeout(()=>{if(!fin&&!bd&&g===TTS.gen)cb.word&&cb.word(i)},at));at+=w.length*per+140})}
    u.onstart=()=>{t0=Date.now();timers.push(setTimeout(()=>{if(!bd&&!fin)estimate()},350));if(!bd)cb.word&&cb.word(0)};
    u.onboundary=e=>{if(e.name&&e.name!=='word')return;if(!bd){bd=true;clr()}if(g===TTS.gen)cb.word&&cb.word(tokAt(e.charIndex||0))};
    const end=()=>{if(fin)return;fin=true;clr();addMs(Date.now()-t0);if(g!==TTS.gen)return;cb.end&&cb.end()};
    u.onend=end;u.onerror=end;
    /* a safety net in case the engine never reports the end */
    timers.push(setTimeout(()=>{if(!fin&&!speechSynthesis.speaking)end()},Math.max(4000,text.length*260/u.rate)));
    try{speechSynthesis.resume()}catch(e){}
    try{speechSynthesis.speak(u)}catch(e){end()}
  }

  /* ---------------- list of parts ---------------- */
  const mins=()=>Math.floor((S.ls.ms||0)/60000);
  const doneN=()=>build().filter(p=>S.ls.done[p.id]).length;
  function drawList(p){
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goT('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'));
    p.append(...head('Слушалня','Слушайте сцени, истории и разговори. Докоснете ▶ до всяко изречение или пуснете всичко наведнъж. След това отговорете на въпросите и направете упражненията.'));
    const P=build();
    p.append(h('div',{class:'lsstat'},h('span',null,'🎧 ',h('b',null,mins()+' мин'),' слушане'),h('span',null,'✓ ',h('b',null,doneN()+' от '+P.length),' части')));
    const last=S.ls.last&&P.find(x=>x.id===S.ls.last);
    if(last){const nx=S.ls.done[last.id]?P[last.n]||last:last;
      p.append(h('button',{type:'button',class:'btn rose huge lsgo',onclick:()=>openPart(nx.id)},'▶ '+(nx===last?'Продължете: ':'Следваща: ')+nx.n+'. '+nx.t))}
    GROUPS.forEach(([g,t,d])=>{const L=P.filter(x=>x.g===g);if(!L.length)return;
      p.append(h('div',{class:'lsgrp'},h('h3',null,t),h('p',null,d)),
        h('div',{class:'stlib'},L.map(x=>{const r=S.ls.done[x.id];
          return h('button',{type:'button',class:'stcard',onclick:()=>openPart(x.id)},h('span',{class:'si'},x.e),
            h('span',{class:'st2'},h('b',null,x.n+'. '+x.t),h('small',null,x.kind+' · '+x.lines.length+' изречения'+(x.q.length?' · '+x.q.length+' въпроса':''))),
            r?h('span',{class:'sck'},'✓ '+r.s+'/'+r.n):h('span',{class:'la'},'›'))})))});
  }
  window.__lsParts=()=>build();window.__lsDraw=(p,id)=>drawPart(p,id);
  function openPart(id){S.lsView=id;S.ls.last=id;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}

  /* ---------------- one part ---------------- */
  let VIEW=null;   // {touched}
  function drawPart(p,id){
    const P=build();const part=P.find(x=>x.id===id);if(!part){S.lsView=null;save();return drawList(p)}
    VIEW={touched:false};
    const root=h('div',{class:'storyw lsw'});
    const cls=()=>{root.classList.toggle('notext',!opt('lsTxt',true));root.classList.toggle('bg',!!opt('lsBg',false));
      root.classList.toggle('nofol',!opt('lsFol',true));root.classList.toggle('showans',!!opt('lsAns',false))};
    cls();
    /* head + part picker */
    const sel=h('select',{class:'lssel','aria-label':'Изберете част'},P.map(x=>{const o=h('option',{value:x.id},x.n+'. '+x.t);if(x.id===id)o.selected=true;return o}));
    sel.addEventListener('change',()=>openPart(sel.value));
    const prev=P[part.n-2],next=P[part.n];
    root.append(h('div',{class:'lshead'},h('small',null,'Слушалня · част '+part.n+' от '+P.length+' · '+part.kind),h('h3',null,part.e+' '+part.t),part.sub?h('p',null,part.sub):null),
      h('div',{class:'lspick'},h('button',{type:'button',class:'lsnb','aria-label':'Предишна част',disabled:!prev,onclick:()=>prev&&openPart(prev.id)},'‹'),sel,
        h('button',{type:'button',class:'lsnb','aria-label':'Следваща част',disabled:!next,onclick:()=>next&&openPart(next.id)},'›')));
    /* toggles */
    const tg=(key,def,label,title)=>{const b=h('button',{type:'button',class:'lstg','aria-pressed':String(!!opt(key,def)),title},label);
      b.addEventListener('click',()=>{const on=!opt(key,def);setOpt(key,on);b.setAttribute('aria-pressed',String(on));cls();if(key==='lsFol'&&!on)clearW()});return b};
    const av=accs();const accRow=[];
    if(av.GB||av.US){const mk=(a,l)=>{const b=h('button',{type:'button',class:'lstg acc','aria-pressed':String(acc()===a),disabled:!av[a],title:av[a]?'':'На това устройство няма такъв глас'},l);
        b.addEventListener('click',()=>{if(!av[a])return;setOpt('lsAcc',a);root.querySelectorAll('.lstg.acc').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));stopAll();
          speak(a==='US'?'Hello! This is the American voice.':'Hello! This is the British voice.',0,{})});return b};
      accRow.push(mk('GB','🇬🇧 Британски'),mk('US','🇺🇸 Американски'))}
    root.append(h('div',{class:'lstgs'},tg('lsTxt',true,'Aa Текст','Покажи или скрий английския текст'),tg('lsBg',false,'🇧🇬 Превод','Покажи превода'),
      tg('lsFol',true,'〰 Следене','Подчертава думата, която се чува, и превърта екрана'),part.q.length?tg('lsAns',false,'🔑 Отговори','Покажи верните отговори'):null,...accRow));
    if(part.rec)root.append(h('p',{class:'lsrec'},'🎙️ Истински запис – „▶ Пусни всичко“ пуска целия запис, а ▶ до изречението пуска само него.'));
    else if(!TTS.ok||!(TTS.v||[]).length)root.append(h('p',{class:'lswarn'},'🔇 На това устройство не се намери английски глас. Можете да четете текста и да решавате задачите, а за звук свалете английски глас от настройките на телефона (Синтезиране на говор).'));
    {const th=twHint();if(th)root.append(th)}
    /* jump links */
    const secs=[['lstr','Текст']];
    /* transcript */
    const lines=part.lines;const LE=[];
    const tr=h('div',{class:'lstr'+(part.dlg?' dlg':''),id:'lstr'});
    lines.forEach((l,i)=>{
      const pb=h('button',{type:'button',class:'lspb','aria-label':'Чуй изречението'},'▶');
      const en=h('div',{class:'lsen',lang:'en'});toks(l.en).forEach(([o,w],k)=>{if(k)en.append(' ');en.append(h('span',{class:'lw'},w))});
      const ln=h('div',{class:'lsln'+(part.dlg&&l.vi?' me':'')},pb,h('div',{class:'lsbody'},l.s&&part.dlg?h('span',{class:'lswho'},l.s):null,en,l.bg?h('div',{class:'lsbg'},l.bg):null));
      pb.addEventListener('click',e=>{e.stopPropagation();if(ST.mode==='one'&&ST.i===i){stopAll();return}playOne(i)});
      en.addEventListener('click',()=>{if(root.classList.contains('notext'))en.classList.toggle('peek')});
      LE.push(ln);tr.append(ln)});
    if(part.bgAll)tr.append(h('div',{class:'lsbg lsbgall'},part.bgAll));
    root.append(tr);
    /* player docked at the bottom */
    const pm=h('button',{type:'button',class:'btn rose lspm'},'▶ Пусни всичко');
    const sp=h('select',{class:'lsspd','aria-label':'Скорост'},[['0.7','0.7×'],['0.85','0.85×'],['1','1×']].map(([v,t])=>{const o=h('option',{value:v},t);if(+v===spd())o.selected=true;return o}));
    sp.addEventListener('change',()=>{setOpt('lsSpd',+sp.value)});
    const dock=h('div',{class:'lsdock'},h('button',{type:'button',class:'lsnb','aria-label':'Предишна част',disabled:!prev,onclick:()=>prev&&openPart(prev.id)},'‹'),pm,h('label',{class:'lsspl'},h('span',null,'Скорост'),sp),
      h('button',{type:'button',class:'lsnb','aria-label':'Следваща част',disabled:!next,onclick:()=>next&&openPart(next.id)},'›'));
    root.append(dock);
    /* playback state */
    const ST={mode:null,i:-1,resume:0};let curW=null;
    function clearW(){if(curW){curW.classList.remove('cur');curW=null}}
    function live(i){LE.forEach((x,k)=>x.classList.toggle('live',k===i))}
    function word(i,k){if(!opt('lsFol',true))return;const w=LE[i]&&LE[i].querySelectorAll('.lw')[k];if(w===curW)return;clearW();if(w){w.classList.add('cur');curW=w}}
    function ui(){pm.textContent=ST.mode==='all'?'⏸ Пауза':(ST.resume>0?'▶ Продължи':'▶ Пусни всичко');LE.forEach((x,k)=>x.querySelector('.lspb').classList.toggle('on',ST.mode&&k===ST.i))}
    function stopAll(){ttsStop();if(ST.mode==='all')ST.resume=Math.max(0,ST.i);ST.mode=null;ST.i=-1;live(-1);clearW();ui()}
    function scrollTo(i){if(!opt('lsFol',true))return;const r=LE[i].getBoundingClientRect(),vh=innerHeight;if(r.top<vh*0.15||r.bottom>vh*0.72){try{LE[i].scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}}
    function playOne(i){ttsStop();ST.mode='one';ST.i=i;live(i);ui();
      setTimeout(()=>speak(lines[i].en,lines[i].vi,{word:k=>word(i,k),end:()=>{ST.mode=null;ST.i=-1;live(-1);clearW();ui()}}),60)}
    function playAll(from){ttsStop();ST.mode='all';const g0=TTS.gen;
      const step=i=>{if(g0!==TTS.gen)return;if(i>=lines.length){ST.mode=null;ST.i=-1;ST.resume=0;live(-1);clearW();ui();return}
        ST.i=i;live(i);ui();scrollTo(i);
        speak(lines[i].en,lines[i].vi,{word:k=>word(i,k),end:()=>{clearW();setTimeout(()=>{if(g0===TTS.gen)step(i+1)},lines[i+1]&&lines[i+1].s!==lines[i].s?450:300)}})};
      setTimeout(()=>step(from||0),60)}
    pm.addEventListener('click',()=>{if(ST.mode==='all'){stopAll();return}const r=ST.resume;ST.resume=0;playAll(r)});
    /* real recording: the same buttons play the mp3 – the whole file, or one sentence */
    if(part.rec){const R=part.rec,au=new Audio();au.preload='auto';let ready=null,stopAt=null,raf=0,t0=0;
      const load=()=>ready||(ready=fetch(R.url).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{au.src=URL.createObjectURL(b);
        return new Promise(ok=>{if(au.readyState>=1)return ok();au.addEventListener('loadedmetadata',ok,{once:true})})}).catch(e=>{ready=null;throw e}));
      const at=t=>{let i=-1;for(let j=0;j<R.s.length;j++)if(R.s[j]-0.12<=t)i=j;return i};
      const tick=()=>{if(!root.isConnected){au.pause();return}const t=au.currentTime;
        if(stopAt!=null&&t>=stopAt){au.pause();return}
        const i=at(t);if(i!==ST.i){ST.i=i;live(i);ui();if(ST.mode==='all')scrollTo(Math.max(0,i))}
        if(!au.paused)raf=requestAnimationFrame(tick)};
      au.addEventListener('play',()=>{t0=Date.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(tick)});
      au.addEventListener('pause',()=>{cancelAnimationFrame(raf);addMs(Date.now()-t0);if(ST.mode==='all')ST.resume=au.ended?0:au.currentTime;
        ST.mode=null;ST.i=-1;stopAt=null;live(-1);ui()});
      au.addEventListener('ended',()=>{ST.resume=0;ui()});
      const go=(from,end,mode,i)=>{ttsStop();ST.mode=mode;ST.i=i;live(i);ui();
        load().then(()=>{if(ST.mode!==mode)return;au.currentTime=Math.max(0,from);stopAt=end;au.playbackRate=spd();au.play().catch(()=>{})}).catch(()=>{ST.mode=null;ui();pm.textContent='📶 Няма звук'})};
      playOne=i=>{go(R.s[i]-0.05,R.s[i+1]!=null?R.s[i+1]-0.1:null,'one',i)};
      playAll=from=>{go(from||0,null,'all',-1)};
      const _sa=stopAll;stopAll=()=>{const m=ST.mode;try{au.pause()}catch(e){}if(m==='all')ST.resume=au.currentTime;_sa();if(m==='all')ST.resume=au.currentTime;ui()};
      sp.addEventListener('change',()=>{au.playbackRate=spd()});
      load().catch(()=>{})}
    root.__stop=stopAll;
    /* ---------------- questions ---------------- */
    const touch=()=>{VIEW.touched=true};
    if(part.q.length){secs.push(['lsq','Въпроси']);
      const Q=part.q.map(x=>x[0]==='tf'?{q:x[1],tf:x[2]}:{q:x[0],o:shuffle([[x[1],1],[x[2],0],[x[3],0]].filter(z=>z[0]!=null))});
      const res=new Array(Q.length).fill(null);
      const sc=h('div',{class:'lsscore'});
      const box=h('div',{class:'lsex',id:'lsq'},h('h4',null,'❓ Въпроси'),h('p',{class:'lsnote'},'Слушайте текста и отговорете. Докоснете ▶, за да чуете въпроса.'));
      try{window.__lsHook&&window.__lsHook('reg','q')}catch(e){}
      const fin=()=>{const n=Q.length,ok=res.filter(x=>x===1).length;
        if(res.every(x=>x!=null)){try{window.__lsHook&&window.__lsHook('q',ok,n)}catch(e){}sc.textContent=`Резултат: ${ok} от ${n} от първия път`;sc.classList.add('done');
          const old=S.ls.done[part.id];if(!old||ok>=old.s)S.ls.done[part.id]={s:ok,n,d:today()};save();try{X().checkStickers&&X().checkStickers(false)}catch(e){}
          if(ok===n){try{sfx('fanfare')}catch(e){}}}
        else sc.textContent=`${res.filter(x=>x!=null).length} от ${n} отговорени`};
      Q.forEach((q,i)=>{
        const qb=h('button',{type:'button',class:'lspb','aria-label':'Чуй въпроса'},'▶');
        qb.addEventListener('click',()=>{stopAll();speak(q.q,0,{})});
        const opts=q.tf!=null?[['True',q.tf?1:0],['False',q.tf?0:1]]:q.o;
        const row=h('div',{class:'lsopts'+(q.tf!=null?' tf':'')});
        opts.forEach(([t,r])=>{const b=h('button',{type:'button',class:'lsopt'+(r?' right':''),lang:'en'},q.tf!=null?(t==='True'?'✓ True':'✗ False'):t);
          b.addEventListener('click',()=>{if(row.classList.contains('over'))return;touch();
            if(r){b.classList.add('ok');row.classList.add('over');if(res[i]==null)res[i]=1;try{sfx('ding');buzz(15)}catch(e){}}
            else{b.classList.add('bad');b.disabled=true;if(res[i]==null)res[i]=0;try{buzz([30,40,30])}catch(e){}}
            if(r||res[i]===0){if(!r&&row.querySelectorAll('.lsopt:not(.bad)').length===1){row.querySelector('.lsopt.right').classList.add('ok');row.classList.add('over')}}
            fin()});row.append(b)});
        box.append(h('div',{class:'lsqi'},h('div',{class:'lsqq'},qb,h('span',{lang:'en'},(i+1)+'. '+q.q)),row))});
      box.append(sc);fin();root.append(box)}
    /* ---------------- gap-fill from audio ---------------- */
    const wordsOf=t=>t.split(/\s+/).map(w=>w.replace(/^[^\p{L}\p{N}£]+|[^\p{L}\p{N}']+$/gu,'')).filter(Boolean);
    const spread=(arr,n)=>{if(arr.length<=n)return arr;const out=[];for(let k=0;k<n;k++)out.push(arr[Math.floor(k*arr.length/n)]);return out};
    let gaps=[];
    if(part.g==='dl'){gaps=spread(lines.map((l,i)=>[l,i]).filter(([l])=>l.gap),5).map(([l,i])=>{const m=l.raw.match(/\{([^}]*)\}/);
      const pre=unbrace(l.raw.slice(0,m.index)),post=unbrace(l.raw.slice(m.index+m[0].length));return {i,a:l.gap,pre,post}})}
    else{const cand=lines.map((l,i)=>{const W=wordsOf(l.en);if(W.length<4)return null;
        const c=W.filter(w=>/^[a-z][a-z']{2,}$/.test(w)&&!STOP.has(w)&&byEn&&byEn[w]);if(!c.length)return null;
        c.sort((a,b)=>b.length-a.length);return [l,i,c[Math.floor(Math.random()*Math.min(2,c.length))]]}).filter(Boolean);
      gaps=spread(cand,5).map(([l,i,w])=>{const re=new RegExp('(^|[^A-Za-z\'])('+w.replace(/'/g,"\\'")+')(?![A-Za-z\'])');const m=l.en.match(re);
        const at=m.index+m[1].length;return {i,a:w,pre:l.en.slice(0,at),post:l.en.slice(at+w.length)}})}
    if(gaps.length>=2){secs.push(['lsg','Попълни']);
      const box=h('div',{class:'lsex',id:'lsg'},h('h4',null,'✏️ Попълнете празното място'),h('p',{class:'lsnote'},'Чуйте изречението и напишете липсващата дума – или докоснете дума от списъка.'));
      const bank=h('div',{class:'lsbank'});let lastIn=null;const ins=[];
      const rows=gaps.map((g,k)=>{const inp=h('input',{type:'text',class:'lsin',lang:'en',autocomplete:'off',autocapitalize:'off',autocorrect:'off',spellcheck:'false','aria-label':'Празно място '+(k+1)});
        inp.addEventListener('focus',()=>{lastIn=inp});inp.addEventListener('input',()=>{inp.classList.remove('ok','bad');touch()});
        inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();chk()}});ins.push(inp);
        const pb=h('button',{type:'button',class:'lspb','aria-label':'Чуй изречението'},'▶');pb.addEventListener('click',()=>{stopAll();speak(lines[g.i].en,lines[g.i].vi,{})});
        return h('div',{class:'lsgap'},pb,h('div',{class:'lsgs',lang:'en'},g.pre,inp,g.post,h('div',{class:'lsans'},'Отговор: ',h('b',null,g.a))))});
      shuffle(gaps.map(g=>g.a)).forEach(w=>{const c=h('button',{type:'button',class:'chip lschip',lang:'en'},w);
        c.addEventListener('click',()=>{const t=lastIn&&!lastIn.value?lastIn:ins.find(x=>!x.value);if(!t)return;t.value=w;t.classList.remove('ok','bad');c.classList.add('used');touch();
          const nx=ins.find(x=>!x.value);if(nx){lastIn=nx;try{nx.focus({preventScroll:true})}catch(e){}}});bank.append(c)});
      const sc=h('span',{class:'lsscore'});
      const nm=s=>String(s).toLowerCase().replace(/[’`]/g,"'").replace(/[^a-z0-9']/g,'');
      try{window.__lsHook&&window.__lsHook('reg','g')}catch(e){}
      function chk(){
        /* in a lesson only the first check counts, so empty gaps are not scored as mistakes */
        if(window.__lsHook){const e0=ins.find(x=>!x.value.trim());if(e0){sc.textContent='Първо попълнете всички празни места.';lastIn=e0;try{e0.focus()}catch(e){}return}}
        let ok=0;gaps.forEach((g,k)=>{const v=ins[k].value.trim(),good=nm(v)===nm(g.a);ins[k].classList.toggle('ok',good);ins[k].classList.toggle('bad',!!v&&!good);if(good)ok++});try{window.__lsHook&&window.__lsHook('g',ok,gaps.length)}catch(e){}
        sc.textContent=ok+' от '+gaps.length+' верни';if(ok===gaps.length){try{sfx('ding')}catch(e){}}}
      box.append(bank,...rows,h('div',{class:'lsrow'},h('button',{type:'button',class:'btn rose',onclick:chk},'Провери'),
        h('button',{type:'button',class:'btn alt',onclick:()=>{try{window.__lsHook&&window.__lsHook('g',0,gaps.length)}catch(e){}gaps.forEach((g,k)=>{ins[k].value=g.a;ins[k].className='lsin ok'});sc.textContent=''}},'Покажи'),
        h('button',{type:'button',class:'btn alt',onclick:()=>{ins.forEach(x=>{x.value='';x.className='lsin'});bank.querySelectorAll('.lschip').forEach(c=>c.classList.remove('used'));sc.textContent=''}},'Отначало'),sc));
      root.append(box)}
    /* ---------------- sentence builder by ear ---------------- */
    const used=new Set(gaps.map(g=>g.i));
    let bc=lines.map((l,i)=>[l,i]).filter(([l])=>{const n=wordsOf(l.en).length;return n>=4&&n<=9});
    const pref=bc.filter(([,i])=>!used.has(i));if(pref.length>=3)bc=pref;
    const BI=spread(bc,5);
    if(BI.length>=2){secs.push(['lsb','Подреди']);
      const allW=[...new Set(lines.flatMap(l=>wordsOf(l.en)).filter(w=>/^[\p{L}']{3,}$/u.test(w)))];
      const box=h('div',{class:'lsex',id:'lsb'},h('h4',null,'🧩 Подредете чутото'),h('p',{class:'lsnote'},'Чуйте изречението и подредете думите. Две от думите са излишни.'));
      const area=h('div',{class:'lsbld'});box.append(area);root.append(box);
      let st={k:0,ok:0,miss:[]};try{window.__lsHook&&window.__lsHook('reg','b')}catch(e){}
      function one(){
        if(st.k>=BI.length){try{window.__lsHook&&window.__lsHook('b',st.ok,BI.length)}catch(e){}area.replaceChildren(h('div',{class:'lsbdone'},h('b',null,st.ok+' от '+BI.length+' от първия път'),
          h('button',{type:'button',class:'btn alt',onclick:()=>{st={k:0,ok:0,miss:[]};one()}},'Отначало')));return}
        const [l,i]=BI[st.k];const want=wordsOf(l.en);const lw=new Set(want.map(w=>w.toLowerCase()));
        const ex=shuffle(allW.filter(w=>!lw.has(w.toLowerCase()))).slice(0,2);
        let order;let tries=0;do{order=shuffle([...want,...ex])}while(tries++<6&&order.slice(0,want.length).join(' ')===want.join(' '));
        const placed=[];let tried=false,over=false;
        const ans=h('div',{class:'lsbans','aria-live':'polite'});const bank=h('div',{class:'lsbbank'});
        const tiles=order.map((w,k)=>{const b=h('button',{type:'button',class:'lstile',lang:'en'},w);b.addEventListener('click',()=>{if(over)return;touch();
            const at=placed.indexOf(k);if(at>=0)placed.splice(at,1);else placed.push(k);draw();if(placed.length===want.length)check(true)});return b});
        bank.append(...tiles);
        function draw(){ans.replaceChildren(...placed.map(k=>tiles[k]));tiles.forEach((t,k)=>{if(!placed.includes(k))bank.append(t)});ans.classList.remove('bad')}
        const got=()=>placed.map(k=>order[k].toLowerCase()).join(' ');
        const res=h('div',{class:'lsbres',hidden:true});
        function done(ok,shown){over=true;if(!tried){if(ok&&!shown)st.ok++;else st.miss.push(st.k)}tried=true;
          if(shown){placed.length=0;const u=new Set();want.forEach(w=>{const k=order.findIndex((x,j)=>!u.has(j)&&x===w);u.add(k);placed.push(k)});draw()}
          ans.classList.add(ok&&!shown?'ok':'bad');bank.hidden=true;res.hidden=false;
          res.replaceChildren(h('b',{class:ok&&!shown?'okc':'badc'},ok&&!shown?'✓ Вярно!':'Отговорът:'),h('div',{lang:'en',class:'lsbs'},l.en),l.bg?h('div',{class:'lsbg2'},l.bg):null);
          row.replaceChildren(h('button',{type:'button',class:'btn rose',onclick:()=>{st.k++;one()}},st.k+1>=BI.length?'Резултат ›':'Следващо ›'));
          if(ok&&!shown){try{sfx('ding')}catch(e){}}}
        function check(auto){if(over)return;const ok=got()===want.join(' ').toLowerCase();if(ok){done(true,false);return}
          if(auto&&placed.length<want.length)return;ans.classList.add('bad');if(!tried){tried=true;st.miss.push(st.k)}try{buzz([30,40,30])}catch(e){}}
        const play=h('button',{type:'button',class:'btn rose lsbplay'},'▶ Чуй изречението');play.addEventListener('click',()=>{stopAll();speak(l.en,l.vi,{})});
        const row=h('div',{class:'lsrow'},h('button',{type:'button',class:'btn rose',onclick:()=>check(false)},'Провери'),
          h('button',{type:'button',class:'btn alt',onclick:()=>{if(!over){placed.length=0;draw()}}},'Изчисти'),
          h('button',{type:'button',class:'btn alt',onclick:()=>done(false,true)},'Покажи'));
        area.replaceChildren(h('div',{class:'lsbtop'},h('span',null,(st.k+1)+' / '+BI.length),h('span',null,st.ok+' верни от първия път')),play,
          h('div',{class:'lsans'},'Отговор: ',h('span',{lang:'en'},l.en)),ans,bank,row,res);
      }
      one()}
    /* jump links */
    if(secs.length>1)root.insertBefore(h('nav',{class:'lsjump'},secs.map(([id,t])=>h('a',{href:'#'+id,onclick:e=>{e.preventDefault();const t2=root.querySelector('#'+id);if(t2)try{t2.scrollIntoView({behavior:'smooth',block:'start'})}catch(_){}}},t))),tr);
    root.append(h('div',{class:'lsend'},
      prev?h('button',{type:'button',class:'btn alt',onclick:()=>openPart(prev.id)},'‹ Предишна'):h('span'),
      h('button',{type:'button',class:'btn alt',onclick:()=>{stopAll();S.lsView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}},'Всички части'),
      next?h('button',{type:'button',class:'btn alt',onclick:()=>openPart(next.id)},'Следваща ›'):h('span')));
    p.append(root);
  }

  /* ---------------- wiring into the app ---------------- */
  GNAME.slush='Слушалня';TABINFO.slush='Сцени, истории и разговори за слушане – с въпроси и упражнения.';
  panelLayer({
    pre(){
      if(S.tab==='slush'){
        ttsStop();const p=$p();p.replaceChildren();document.body.classList.remove('lsdocked');
        try{if(S.lsView){drawPart(p,S.lsView);document.body.classList.add('lsdocked')}else drawList(p)}catch(e){console.error(e);S.lsView=null;p.replaceChildren();drawList(p)}
        try{window.dockLater&&window.dockLater()}catch(e){}return true}
      document.body.classList.remove('lsdocked');
    },
    post(){
    if(S.tab==='games'){try{const hub=$p().querySelector('.ghub');if(hub&&!hub.querySelector('.lscard')){
      const c=h('button',{type:'button',class:'gmcard lscard',onclick:()=>{S.lsView=null;goT('slush')}},h('span',{class:'gi','aria-hidden':'true'},'🎧'),
        h('span',{class:'gt'},h('b',null,'Слушалня'),h('span',null,TABINFO.slush),doneN()?h('span',{class:'tn ok'},'✓ '+doneN()+' части · '+mins()+' мин'):null));
      c.style.setProperty('--gc','var(--tab-blue-soft)');
      const st=[...hub.children].find(x=>/Истории/.test(x.textContent));if(st)st.after(c);else hub.prepend(c)}}catch(e){}}
  }
  });
  /* the Игри button in the bottom bar stays lit */
  const _rt=renderTabs;
  renderTabs=function(){_rt.apply(this,arguments);try{if(S.tab==='slush'){const n=document.querySelector('.bnav');if(n)n.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.getAttribute('aria-label')==='Упражнения'?'page':'false'))}}catch(e){}};
  /* ✕ inside a part: one step back to the list; it only asks when an exercise was started */
  document.addEventListener('click',e=>{
    if(S.tab!=='slush'||!S.lsView)return;
    if(e.target.closest&&e.target.closest('.qxb')&&!(VIEW&&VIEW.touched)){e.stopPropagation();e.preventDefault();ttsStop();S.lsView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(_){}return}
    if(e.target.closest&&e.target.closest('.qxov .btn.quit')){ttsStop();S.lsView=null;save()}
  },true);
  /* ---------------- Аз: minutes listened ---------------- */
  progLayer(function(p){try{
    const m=mins(),n=doneN(),N=build().length;const goal=m<10?10:m<60?60:Math.ceil((m+1)/60)*60;
    const s=h('div',{class:'sect lsme'},h('h3',null,'🎧 Слушане'),
      h('div',{class:'lsstat'},h('span',null,h('b',null,m+' мин'),' слушане'),h('span',null,h('b',null,n+' от '+N),' части с отговорени въпроси')),
      h('div',{class:'lsbar'},h('i',{style:'width:'+Math.min(100,Math.round(100*(S.ls.ms/60000)/goal))+'%'})),
      h('p',{class:'lsnote'},m<10?'До стикера „Слушател": още '+(10-m)+' мин.':m<60?'До стикера „Добро ухо": още '+(60-m)+' мин.':'Следваща цел: '+goal+' мин.'),
      h('button',{type:'button',class:'btn alt',onclick:()=>{S.lsView=null;goT('slush')}},'🎧 Към Слушалня'));
    const r=p.querySelector('.rsect')||p.querySelector('#setbox');if(r&&r.parentNode)r.parentNode.insertBefore(s,r);else p.append(s)}catch(e){}});
  /* ---------------- stickers ---------------- */
  try{const K=X().STK;if(K){
    if(!K.some(z=>z[0]==='ears'))K.push(['ears','🎧','Слушател','10 минути в Слушалня',()=>(S.ls&&S.ls.ms||0)>=600000]);
    if(!K.some(z=>z[0]==='ears2'))K.push(['ears2','🎶','Добро ухо','60 минути в Слушалня',()=>(S.ls&&S.ls.ms||0)>=3600000]);
    X().checkStickers&&X().checkStickers(true)}}catch(e){}
  try{if(S.tab==='slush'||S.tab==='games')renderPanel()}catch(e){}
})();
;
/* ===== Живи картини: the word bank practised inside generated pictures (runs in its own frame) ===== */
(function(){
    /* the picture game is its own page, scn.html (loaded in a frame only when it is opened) */
  try{window.__INM_DATA=DATA}catch(e){}
  const KEY='inm-scn-v1';
  window.__scnCount=function(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(!s)return 0;const now=Date.now();
    return Object.keys(s.cards||{}).filter(k=>{const c=s.cards[k];return c&&!c.q&&c.d<=now}).length+Object.keys(s.miss||{}).length}catch(e){return 0}};
  const st=document.createElement('style');
  st.textContent='iframe.scnframe{display:block;width:100%;border:0;min-height:640px;background:transparent;color-scheme:normal}'+
    'iframe.scnframe.scnfs{position:fixed;left:0;top:var(--scnt,0px);width:100%;height:var(--scnh,calc(100*var(--vh)))!important;min-height:0;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);z-index:10000;background:var(--ground)}body.scnfsb{overflow:hidden}'+
    '.gmcard.scncard .gi{font-size:28px}'+
    '.scnrev .scnnpd{display:flex;gap:8px;align-items:center;margin-top:10px;font-size:14px;color:var(--muted)}.scnrev .scnnpd select{width:auto!important;flex:0 0 auto;font:inherit;padding:4px 8px;border-radius:8px;border:1px solid var(--line);background:var(--surface);color:var(--ink)}';
  document.head.append(st);
  try{GNAME.scn='Карти с картинки';TABINFO.scn='Всички думи от речника в картини: какво виждаш, намери, къде е, какъв цвят, кой какво прави и какво казва – с преговор по график.'}catch(e){}
  try{if(!TABS.some(t=>t[0]==='scn')){const i=TABS.findIndex(t=>t[0]==='pics');TABS.splice(i>=0?i+1:TABS.length,0,['scn','Карти с картинки'])}}catch(e){}
  const _tn=tabNote;
  tabNote=function(k){if(k==='scn')return null;return _tn.apply(this,arguments)};
  /* one review queue: the picture words are reviewed from the app's „Преговор", which opens the pictures in the right mode */
  const scnState=()=>{try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){return null}};
  const dkey=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
  function scnInfo(){const s=scnState()||{};const now=Date.now(),cards=s.cards||{};
    const due=Object.keys(cards).filter(k=>{const c=cards[k];return c&&!c.q&&c.d<=now}).length,miss=Object.keys(s.miss||{}).length;
    const npd=(s.set&&s.set.newPerDay)||10,nl=Math.max(0,npd-((s.nd||{})[dkey()]||0));return {due,miss,npd,nl,started:!!Object.keys(cards).length}}
  window.__scnToReview=()=>goS('miss');
  function scnSection(){
    const I=scnInfo();const start=m=>{window.__scnAuto=m;goS('scn')};
    const sel=h('select',{'aria-label':'Нови думи на ден'},[5,10,15,20,30].map(n=>{const o=h('option',{value:n},String(n));if(n===I.npd)o.selected=true;return o}));
    sel.addEventListener('change',()=>{const st=scnState()||{};st.set=st.set||{};st.set.newPerDay=+sel.value;try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}renderPanel()});
    const txt=I.due||I.miss?`${I.due} ${I.due===1?'дума чака':'думи чакат'} преговор`+(I.miss?` · ${I.miss} ${I.miss===1?'грешка':'грешки'}`:'')+` · ${I.nl} нови за днес`
      :I.started?`Днес няма думи за преговор в картините · ${I.nl} нови за днес`:`Още не сте учили думи в картини · ${I.nl} нови за днес`;
    return h('section',{class:'sect scnrev'},h('h3',null,'🎴 Карти с картинки'),h('p',null,txt),
      h('div',{class:'opts'},h('button',{class:'btn rose',type:'button',onclick:()=>start('all')},'▶ Преговор, нови думи и грешки'),
        I.due?h('button',{class:'btn alt',type:'button',onclick:()=>start('due')},'Само преговор'):null,
        I.miss?h('button',{class:'btn alt',type:'button',onclick:()=>start('miss')},'Само грешките'):null,
        I.nl?h('button',{class:'btn alt',type:'button',onclick:()=>start('new')},'Само нови думи'):null),
      h('label',{class:'scnnpd'},'Нови думи на ден ',sel));
  }
  const goS=k=>{S.tab=k;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  let tm=null;window.__scnChanged=()=>{clearTimeout(tm);tm=setTimeout(()=>{try{if(!document.querySelector('iframe.scnframe.scnfs'))renderTabs()}catch(e){}},600)};
  /* the picture view fills the screen. Its height follows the visible part, so the keyboard does not cover the exercise */
  const root=document.documentElement,vv=window.visualViewport;
  const fitVV=()=>{if(!vv||!document.body.classList.contains('scnfsb')||Math.abs(vv.scale-1)>.02)return;const z=pageZoom();root.style.setProperty('--scnh',vv.height/z+'px');root.style.setProperty('--scnt',vv.offsetTop/z+'px')};
  if(vv){vv.addEventListener('resize',fitVV);vv.addEventListener('scroll',fitVV)}
  window.__scnFS=on=>{document.body.classList.toggle('scnfsb',!!on);if(on)fitVV();else{root.style.removeProperty('--scnh');root.style.removeProperty('--scnt');window.__scnNav(null)}};
  /* the phone's Back button closes the picture view (fn) instead of the program */
  let navFn=null,navIn=false,navSkip=false;
  window.__scnNav=fn=>{navFn=fn||null;
    if(fn){if(!navIn){navIn=true;try{history.scrollRestoration='manual';history.pushState({scn:1},'')}catch(e){navIn=false}}}
    else if(navIn)setTimeout(()=>{if(navFn||!navIn)return;navIn=false;navSkip=true;try{history.back()}catch(e){}},80)};
  addEventListener('popstate',()=>{if(navSkip){navSkip=false;return}if(!navIn)return;navIn=false;const f=navFn;navFn=null;if(f)try{f()}catch(e){}});
  /* leaving a picture check in the middle of a lesson: the same as the lesson's own „‹" button */
  window.__scnGateBack=()=>{window.__scnFS(false);const p=document.getElementById('panel'),b=p&&(p.querySelector('.sesstop .backpill')||p.querySelector('.backpill'))||document.querySelector('.bnav button');if(b)b.click()};
  /* „Карти с картинки": the one picture exercise of Упражнения (fcMode in scn.html): the cards, then tasks in the same pictures; the gallery of places is a link inside.
     The tab 'scn' (gallery, review) has no card of its own – it is opened from „Преговор и грешки" */
  try{GNAME.pcards='Карти с картинки';TABINFO.pcards='Виждате английска дума и я намирате в картината. После упражнявате думите в същите картини.'}catch(e){}
  window.__scnCardsBack=()=>{window.__scnFS(false);goS('games')};
  function draw(p){
    p.append(h('button',{type:'button',class:'backpill',onclick:()=>goS('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'));
    if(S.tab==='pcards')window.__scnAuto='cards';
    const f=document.createElement('iframe');f.className='scnframe';f.title='Карти с картинки';f.setAttribute('allow','fullscreen');
    f.addEventListener('load',()=>{try{const d=f.contentDocument;const fit=()=>{if(f.classList.contains('scnfs'))return;f.style.height=Math.max(640,d.documentElement.scrollHeight)+'px'};
      try{new ResizeObserver(fit).observe(d.body)}catch(e){setInterval(fit,600)}fit()}catch(e){}});
    f.src='scn.html';p.append(f);
  }
  /* the picture gate at the end of every lesson in „Пътят напред" */
  window.__scnGate=function(info,host,onPass){
    window.__scnGateCfg=info;window.__scnGateDone=bad=>{window.__scnGateDone=null;window.__scnFS(false);onPass(bad)};
    const f=document.createElement('iframe');f.className='scnframe';f.title='Карти с картинки';
    f.addEventListener('load',()=>{try{const d=f.contentDocument;const fit=()=>{if(f.classList.contains('scnfs'))return;f.style.height=Math.max(640,d.documentElement.scrollHeight)+'px'};
      try{new ResizeObserver(fit).observe(d.body)}catch(e){setInterval(fit,600)}fit()}catch(e){}});
    f.src='scn.html';host.replaceChildren(f);try{window.scrollTo({top:0})}catch(e){}
  };
  panelLayer({
    pre(){
      if(document.body.classList.contains('scnfsb'))window.__scnFS(false);
      if(S.tab==='scn'||S.tab==='pcards'){try{ttsStop()}catch(e){}const p=document.getElementById('panel');p.replaceChildren();draw(p);try{window.dockLater&&window.dockLater()}catch(e){}return true}
    },
    post(){
    if(S.tab==='miss'){try{const p=document.getElementById('panel');if(p&&!p.querySelector('.scnrev')&&!p.querySelector('.q')){const s1=p.querySelector('.sect');const sec=scnSection();if(s1)s1.after(sec);else p.append(sec)}}catch(e){}}
    if(S.tab==='games'){try{const hub=document.querySelector('#panel .ghub');if(hub&&!hub.querySelector('.scncard')){const n=0;
      const c=h('button',{type:'button',class:'gmcard scncard',onclick:()=>goS('scn')},h('span',{class:'gi','aria-hidden':'true'},'🏞️'),
        h('span',{class:'gt'},h('b',null,'Картините по места'),h('span',null,TABINFO.scn),n?h('span',{class:'tn go'},n+(n===1?' дума чака':' думи чакат')):null));
      c.style.setProperty('--gc','var(--tab-green-soft)');
      const pc=[...hub.children].find(x=>/Думи и картинки/.test(x.textContent))||hub.querySelector('.lscard');
      const c2=h('button',{type:'button',class:'gmcard scncard',onclick:()=>goS('pcards')},h('span',{class:'gi','aria-hidden':'true'},'🎴'),
        h('span',{class:'gt'},h('b',null,'Карти с картинки'),h('span',null,TABINFO.pcards)));
      c2.style.setProperty('--gc','var(--tab-green-soft)');if(pc)pc.after(c2);else hub.prepend(c2);
      if(!(window.__menuOff||[]).includes('scn'))c2.after(c)}}catch(e){}}
  }
  });
  const _rt=renderTabs;
  renderTabs=function(){_rt.apply(this,arguments);try{if(S.tab==='scn'||S.tab==='pcards'){const n=document.querySelector('.bnav');if(n)n.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.getAttribute('aria-label')==='Упражнения'?'page':'false'))}}catch(e){}};
  try{renderTabs();if(S.tab==='scn'||S.tab==='pcards'||S.tab==='games')renderPanel()}catch(e){}
})();

/* ===== Слушалня records as lessons in „Пътят напред": every exercise must be done, at most 1 first-try mistake to pass ===== */
(function(){
  const st0=document.createElement('style');
  st0.textContent='.lsunit .lspick,.lsunit .lsdock .lsnb,.lsunit .lsend,.lsunit .lstg[title="Покажи верните отговори"]{display:none!important}'+
    '.lsubar{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;justify-content:space-between}.lsubar .lsupct{font-weight:700}'+
    '.lsunext{margin:18px 0 8px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center}.lsunext p{margin:0;color:var(--muted)}';
  document.head.append(st0);
  const NAME={q:'въпросите',g:'празните места',b:'подреждането'};
  window.__lsRun=function(area,st,L,finish){
    st.lr=st.lr&&typeof st.lr==='object'?st.lr:{};
    const id=L.part;delete st.lr.cur;
    const need=[],got={};
    const pctNow=()=>{let ok=0,n=0;Object.keys(got).forEach(k=>{ok+=got[k][0];n+=got[k][1]});return n?Math.round(100*ok/n):null};
    const info=h('span',{class:'lsupct'});
    const bar=h('div',{class:'lesbar lsubar'},h('span',null,'🎧 '+L.title),info);
    const holder=h('div',{class:'lsunit'});
    const foot=h('div',{class:'lsunext'});
    area.replaceChildren(bar,holder,foot);
    function upd(){const left=need.filter(k=>!got[k]);const p=pctNow();
      info.textContent=(p==null?'':'Резултат: '+p+'% · ')+(need.length-left.length)+' от '+need.length+' упражнения';
      if(need.length&&!left.length){let ok=0,n=0;need.forEach(k=>{ok+=got[k][0];n+=got[k][1]});
        foot.replaceChildren(h('p',null,'Всички упражнения са готови: '+ok+' от '+n+' верни от първия път ('+Math.round(100*ok/(n||1))+'%). '+(n-ok<=1?'Можете да продължите!':'За да продължите, допуска се най-много 1 грешка.')),
          h('button',{type:'button',class:'btn rose huge',onclick:()=>{try{if(holder.__stop)holder.__stop()}catch(e){};try{ttsStop()}catch(e){}window.__lsHook=null;st.first=n;st.firstOk=ok;save();finish()}},'Завърши записа →'))}
      else foot.replaceChildren(h('p',null,'Слушайте записа и направете всички упражнения отдолу: '+left.map(k=>NAME[k]).join(', ')+'. Брои се първият опит.'))}
    window.__lsHook=(k,ok,n)=>{if(!holder.isConnected){window.__lsHook=null;return}
      if(k==='reg'){if(!need.includes(ok))need.push(ok);return}
      if(got[k]||!need.includes(k))return;got[k]=[ok,n];upd()};
    window.__lsDraw(holder,id);
    const root=holder.querySelector('.lsw');if(root&&root.__stop)holder.__stop=root.__stop;
    if(!need.length){need.push('x');got.x=[1,1]}
    upd();
  };
})();
;
/* ===== Слушалня: the 24 real recordings, free access (no locks, no 90% rule, path progress untouched) ===== */
(function(){
  const D=window.__REE;if(!D||!window.__reRun)return;
  const $p=()=>document.getElementById('panel');
  const ORDER=D.order,EP=D.eps;
  const STEPS=[['🎧','Слушай и разбери'],['✍️','Попълни празните места'],['❓','Отговори на въпросите']];
  const R=()=>{if(!S.reFree||typeof S.reFree!=='object')S.reFree={};return S.reFree};
  const nDone=id=>{const r=R()[id]||{};return [1,2,3].filter(n=>r[n]!=null).length};
  const st=document.createElement('style');
  st.textContent='.refree{display:flex;flex-wrap:wrap;gap:8px;margin:4px 0 10px}.refree .lstg{flex:1 1 30%;min-height:44px}'+
    '.refree .lstg[aria-pressed="true"]{background:var(--rose);color:#fff;border-color:var(--rose)}'+
    '.refin{margin:18px 0 8px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}.refin .big{font-size:40px;font-weight:800}'+
    /* the bottom menu stays visible here, so the player sits just above it instead of under it */
    'body.refreev .lsdock{bottom:calc(var(--bnav-h,62px) + env(safe-area-inset-bottom,0px))!important;padding-bottom:8px!important;box-shadow:0 -4px 14px rgba(0,0,0,.08)}'+
    'body.refreev #panel{padding-bottom:calc(var(--bnav-h,62px) + 96px)!important}body.refreev .gfab{bottom:calc(var(--bnav-h,62px) + 84px + env(safe-area-inset-bottom,0px))!important}';
  document.head.append(st);
  function open(id,step){S.reView={id,step:step||1};S.lsView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}
  function close(){S.reView=null;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}}
  function group(){
    return [h('div',{class:'lsgrp refgrp'},h('h3',null,'🎙️ Истински разговори'),h('p',null,ORDER.length+' истински записа с живи гласове – свободен достъп. Всеки има 3 упражнения: слушане с думите, празни места и въпроси.')),
      h('div',{class:'stlib'},ORDER.map((id,i)=>{const e=EP[id];const k=nDone(id);
        return h('button',{type:'button',class:'stcard',onclick:()=>open(id,1)},h('span',{class:'si'},e.icon),
          h('span',{class:'st2'},h('b',null,(i+1)+'. '+e.bg),h('small',{lang:'en'},'„'+e.t+'“ · '+e.ser)),
          k?h('span',{class:'sck'},'✓ '+k+'/3'):h('span',{class:'la'},'›'))}))];
  }
  function view(p){
    const v=S.reView;const e=EP[v.id];if(!e){S.reView=null;return false}
    const step=[1,2,3].includes(v.step)?v.step:1;
    p.append(h('button',{type:'button',class:'backpill',onclick:close},h('span',{'aria-hidden':'true'},'‹'),'Слушалня'));
    const r=R()[v.id]||{};
    p.append(h('div',{class:'refree',role:'tablist'},STEPS.map(([ic,t],k)=>h('button',{type:'button',class:'lstg','aria-pressed':String(k+1===step),
      onclick:()=>open(v.id,k+1)},ic+' '+t+(r[k+1]!=null?' ✓':'')))));
    const area=h('div');p.append(area);
    const L={code:'free:'+v.id+'-'+step,icon:STEPS[step-1][0],title:STEPS[step-1][1],kind:'listen',real:1,free:1,ep:v.id,step,items:null};
    const run={first:0,firstOk:0};
    window.__reRun(area,run,L,()=>{
      const pct=run.first?Math.round(100*run.firstOk/run.first):0;
      const rr=R();rr[v.id]=rr[v.id]||{};rr[v.id][step]=Math.max(rr[v.id][step]||0,pct);save();
      try{sfx&&sfx(pct>=90?'fanfare':'ok')}catch(er){}
      const i=ORDER.indexOf(v.id),nx=ORDER[i+1];
      area.replaceChildren(h('div',{class:'refin'},h('div',{class:'big'},pct+'%'),h('p',null,`${run.firstOk} от ${run.first} верни от първия път.`),
        step<3?h('button',{type:'button',class:'btn rose huge',onclick:()=>open(v.id,step+1)},'Следващо: '+STEPS[step][0]+' '+STEPS[step][1]+' →'):
          nx?h('button',{type:'button',class:'btn rose huge',onclick:()=>open(nx,1)},'Следващ запис: '+EP[nx].icon+' '+EP[nx].bg+' →'):null,
        h('button',{type:'button',class:'btn alt',onclick:()=>open(v.id,step)},'↻ Отново'),
        h('button',{type:'button',class:'btn alt',onclick:close},'‹ Към Слушалня')));
      try{window.scrollTo({top:0})}catch(er){}
    });
    return true;
  }
  panelLayer({
    pre(){
      document.body.classList.remove('refreev');
      if(S.tab==='slush'&&S.reView){
        try{ttsStop()}catch(e){}const p=$p();p.replaceChildren();document.body.classList.remove('lsdocked');
        try{if(view(p)){document.body.classList.add('refreev');return true}}catch(e){console.error(e);S.reView=null}
        p.replaceChildren();
      }
      if(S.tab!=='slush')S.reView=null;
    },
    post(){
    if(S.tab==='slush'&&!S.lsView){try{const p=$p();if(!p.querySelector('.refgrp')){const g=group();const f=p.querySelector('.lsgrp');
      if(f)f.before(...g);else p.append(...g)}}catch(e){}}
  }
  });
  try{if(S.tab==='slush')renderPanel()}catch(e){}
})();
;
/* PWA: offline + автоматично обновяване */
if('serviceWorker' in navigator){(function(){var had=!!navigator.serviceWorker.controller,done=false;
navigator.serviceWorker.addEventListener('controllerchange',function(){if(had&&!done){done=true;location.reload()}});
navigator.serviceWorker.register('sw.js').then(function(r){r.update();document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'){r.update();try{navigator.serviceWorker.controller&&navigator.serviceWorker.controller.postMessage('checkUpdate')}catch(e){}}})}).catch(function(){});
/* the app opens from the saved copy at once; when the service worker has downloaded a newer version, offer it */
navigator.serviceWorker.addEventListener('message',function(e){if(e.data&&e.data.type==='codeUpdated'){try{window.__offerUpdate?window.__offerUpdate(function(){location.reload()}):location.reload()}catch(_){}}});})()}
/* the real recordings in Слушалня and the pictures of Живи картини: saved for offline use in the background, only on Wi-Fi (or when the type of network is unknown, e.g. on a PC) and never in data-saver mode; whatever is missing is retried at the next start */
navigator.serviceWorker.ready.then(function(r){
  var go=function(){try{
    var cn=navigator.connection;if(cn&&(cn.saveData||cn.type==='cellular'))return;
    var R=window.__REE;if(!R||!R.eps||!r.active)return;
    var urls=Object.keys(R.eps).map(function(k){return R.eps[k].a}).filter(Boolean);
    if(urls.length)r.active.postMessage({type:'cacheAudio',urls:urls});
    /* the pictures of „Живи картини" (about 18 MB), the same way */
    fetch('scn-photos.js').then(function(x){return x.text()}).then(function(t){var u=[],m,re=/"f":"([a-z]+-\d+)"/g,first={};
      while((m=re.exec(t))){u.push('pic/'+m[1]+'.webp');var pl=m[1].replace(/-\d+$/,'');if(!first[pl]){first[pl]=1;u.push('pic/t/'+m[1]+'.webp')}}
      /* the small pictures of the words (about 10 MB) */
      try{[DATA.WPIC,DATA.GPIC].forEach(function(P){Object.keys(P||{}).forEach(function(k){var f='pic/w/'+P[k][0]+'.webp';if(u.indexOf(f)<0)u.push(f)})})}catch(e){}
      if(u.length&&r.active)r.active.postMessage({type:'cacheAudio',urls:u})}).catch(function(){});
  }catch(e){}};
  setTimeout(go,8000);
}).catch(function(){});
;
/* ===== Днес for lazy learners: one button = the day's session (review → picture words → next lesson), then "done for today".
   The day's state is S.sess = {d, rev, pic, les, run, keys, res}. Nothing else is on Днес; the rest lives in Упражнения and Аз. ===== */
(function(){
  const $p=()=>document.getElementById('panel');
  const goT=k=>{S.tab=k;S.pathView=0;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}};
  const REV_N=12;
  function sess(){const t=today();if(!S.sess||S.sess.d!==t){S.sess={d:t,rev:0,pic:0,les:0};save()}return S.sess}
  const picN=()=>{try{return window.__scnCount?window.__scnCount():0}catch(e){return 0}};
  const dueN=()=>{try{return dueKeys().length}catch(e){return 0}};
  /* the day's review: words and grammar together (gram.js); a grammar topic is three short tasks */
  const pickDue=()=>{try{if(window.__pickDue)return window.__pickDue(REV_N)}catch(e){}return dueKeys().slice(0,REV_N)};
  const taskN=ks=>(ks||[]).reduce((a,k)=>a+(String(k).startsWith('§H')?3:1),0);
  const revN=s=>s.keys?taskN(s.keys.slice((s.res||[]).length)):taskN(pickDue());
  const lessonLeft=()=>{try{return !window.__P.allDone()}catch(e){return false}};
  const nextLesson=()=>{try{return window.__P.next()}catch(e){return null}};
  const isDone=()=>{const s=sess();return !!(s.rev&&s.pic&&s.les)};
  window.__sessOpen=()=>!isDone();
  /* a stage with nothing to do is done at once */
  function settle(){const s=sess();
    if(!s.rev&&!s.run&&!dueN()&&!(s.keys&&s.keys.length)){s.rev=1;s.revSkip=1}
    if(s.rev&&!s.pic&&s.run!=='pic'&&!picN()){s.pic=1;s.picSkip=1}
    if(s.rev&&s.pic&&s.les&&!s.q){s.q=1;try{window.__questToday&&window.__questToday()}catch(e){}}
    save();return s}
  function estMin(){const s=settle();let m=0;
    if(!s.rev)m+=revN(s)*20/60;
    if(!s.pic)m+=Math.min(16,picN())*8/60;
    if(!s.les)m+=lessonLeft()?6:5;
    return Math.max(1,Math.round(m))}
  /* ---------- the stages ---------- */
  function go(){const s=settle();
    if(!s.rev){if(!s.keys){s.keys=pickDue();s.res=[]}s.run='rev';save();return draw()}
    if(!s.pic){s.run='pic';save();return draw()}
    if(!s.les){s.run=null;save();
      const nx=nextLesson();
      if(openNext(nx))return;
      /* the path is finished: a short mixed round instead of a lesson */
      let it=[];try{it=(window.__todayItems()||[]).slice(0,15).map(x=>x.k?x:null).filter(Boolean)}catch(e){}
      s.run='round';s.items=it;s.res=[];save();return draw()}
    s.run=null;save();draw()}
  /* the next stop of the road: continue it if it is already started, else start it */
  function openNext(nx){const s=sess(),live=S.run&&S.run.lesson;
    if(live&&(!nx||live.code===nx.code)){S.run.lesson.paused=0;S.pathView=1;s.inLes=1;save();renderPanel();try{window.scrollTo({top:0})}catch(e){}return true}
    if(nx){s.inLes=1;save();window.__P.begin(nx.code);return true}
    return false}
  /* "още 5 минути": more review if something is due, then the next lesson */
  function more(){const s=sess();s.extra=1;
    if(dueN()){s.keys=pickDue();s.res=[];s.run='rev';s.more=1;save();return draw()}
    const nx=nextLesson();if(openNext(nx))return;
    let it=[];try{it=(window.__todayItems()||[]).slice(0,10)}catch(e){}
    s.run='round';s.items=it;s.res=[];save();draw()}
  /* tapping the next lesson on the path = pressing „Започни": the same steps, one after another */
  window.__sessGate=()=>{const s=settle();if(!s.rev||!s.pic){go();return true}return false};
  window.__sessGo=()=>{settle();if(isDone())more();else go()};
  window.__sessLessonPassed=()=>{const s=sess();if(s.rev&&s.pic){s.les=1}s.inLes=0;save()};
  window.__sessDoneBtn=()=>{const s=sess();if(!(s.rev&&s.pic&&s.les))return null;
    return h('button',{class:'btn rose huge',type:'button',onclick:()=>goT('today')},'✓ Готово за днес →')};
  function stop(){const s=sess();s.run=null;save();draw()}
  function draw(){S.tab='today';S.pathView=0;save();renderTabs();renderPanel();try{window.scrollTo({top:0})}catch(e){}}
  /* ---------- the runner: review and the short round ---------- */
  function runner(p){
    const s=sess();const rev=s.run==='rev';
    const items=rev?(s.keys||[]).map(k=>specOf(k)):(s.items||[]);
    const top=h('div',{class:'sesstop'},h('button',{type:'button',class:'backpill',onclick:stop},h('span',{'aria-hidden':'true'},'‹'),'Днес'),
      h('span',{class:'sessst'},rev?'1 · Преговор':'Кратък рунд'));
    const bar=h('div',{class:'bar'}),card=h('div');p.append(top,bar,card);
    const next=()=>{
      const i=(s.res||[]).length;
      if(i>=items.length){s.run=null;if(rev){s.rev=1;s.keys=null}else{s.les=1}s.items=null;save();
        try{const ok=(s.res||[]).filter(Boolean).length;if(items.length)logSession('today',ok,items.length,0)}catch(e){}
        try{toast(rev?'✓ Преговорът е готов':'✓ Рундът е готов')}catch(e){}
        if(isDone()){if(s.more){s.more=0;save();if(openNext(nextLesson()))return}return draw()}return go()}
      const sp=items[i];
      bar.replaceChildren(h('span',null,`${i+1} / ${items.length}`),h('div',{class:'prog'},h('i',{style:`width:${100*i/items.length}%`})));
      card.replaceChildren();
      if(!sp){s.res.push(true);save();return next()}
      let answered=false;
      renderSpec(sp,card,ok=>{if(answered)return;answered=true;s.res.push(ok===true);save()},next);
    };
    if(!s.res)s.res=[];next();
  }
  function pictures(p){
    const s=sess();
    const top=h('div',{class:'sesstop'},h('button',{type:'button',class:'backpill',onclick:stop},h('span',{'aria-hidden':'true'},'‹'),'Днес'),
      h('span',{class:'sessst'},(s.rev?'2':'1')+' · Думи в картини'));
    window.__scnAuto='sess';
    window.__scnSessDone=()=>{window.__scnSessDone=null;window.__scnFS(false);const t=sess();t.pic=1;t.run=null;save();if(isDone())draw();else go()};
    const f=document.createElement('iframe');f.className='scnframe';f.title='Карти с картинки';
    f.addEventListener('load',()=>{try{const d=f.contentDocument;const fit=()=>{if(f.classList.contains('scnfs'))return;f.style.height=Math.max(640,d.documentElement.scrollHeight)+'px'};
      try{new ResizeObserver(fit).observe(d.body)}catch(e){setInterval(fit,600)}fit()}catch(e){}});
    f.src='scn.html';p.append(top,f);
  }
  /* ---------- the hero button and the one status line ---------- */
  function stepChips(){const s=settle();
    const st=[];if(!s.revSkip)st.push(['Преговор',s.rev]);if(!s.picSkip)st.push(['Картини',s.pic]);st.push([lessonLeft()?'Урок':'Рунд',s.les]);
    return st.map(([t,ok])=>h('span',{class:'sch'+(ok?' ok':'')},(ok?'✓ ':'○ ')+t))}
  function heroButton(){
    const s=settle();
    if(isDone())return h('div',{class:'sessdone'},
      h('div',{class:'tstart done'},h('span',{class:'tpl','aria-hidden':'true'},'✓'),h('span',{class:'tsw'},h('b',null,'Готово за днес'),h('span',null,'До утре! Бай Ганьо е доволен.'))),
      h('button',{type:'button',class:'sessmore',onclick:more},'още 5 минути'));
    const paused=S.run&&S.run.lesson&&s.rev&&s.pic;
    const parts=[];
    if(!s.rev){const n=revN(s);parts.push('Преговор · '+n+(n===1?' задача':' задачи'))}
    if(!s.pic)parts.push('думи в картини');
    if(!s.les){const nx=nextLesson();parts.push(nx?'урок „'+nx.title+'"':'кратък рунд')}
    const started=(s.rev&&!s.revSkip)||(s.pic&&!s.picSkip)||(s.res&&s.res.length)||paused;
    return h('button',{type:'button',class:'tstart sessgo',onclick:go},h('span',{class:'tpl','aria-hidden':'true'},'▶'),
      h('span',{class:'tsw'},h('b',null,started?'Продължи':'Започни'),h('span',null,parts.join(' → ')+' · около '+estMin()+' мин')));
  }
  function statusLine(){
    let st=0;try{st=dayStreak()}catch(e){}
    return h('div',{class:'sessline'},h('span',{class:'sstreak'},'🔥 '+st+' '+(st===1?'ден':'дни')+' подред'),h('span',{class:'ssteps'},...stepChips()));
  }
  /* ---------- the bar on top of the path: the day's button + one line ---------- */
  /* Бай Ганьо's boarding pass for today: the button, and a stamp for every step that is done */
  function sessBar(){
    const s=settle(),done=isDone();
    const steps=[];if(!s.revSkip)steps.push(['Преговор','🔁',s.rev]);if(!s.picSkip)steps.push(['Картини','🏞️',s.pic]);steps.push([lessonLeft()?'Урок':'Рунд','📘',s.les]);
    let st=0;try{st=dayStreak()}catch(e){}
    const dd=new Date(),ds=dd.getDate()+' '+['ЯНУ','ФЕВ','МАР','АПР','МАЙ','ЮНИ','ЮЛИ','АВГ','СЕП','ОКТ','НОЕ','ДЕК'][dd.getMonth()];
    const fire=window.__fire?window.__fire(st):h('span',null,'🔥 '+st);
    return h('div',{class:'sessbar ticket'+(done?' tkdone':'')},
      h('div',{class:'tkhead'},h('div',{class:'tkair'},h('b',null,'✈ БОРДНА КАРТА'),h('span',{class:'tkroute'},'SOF → LON · '+ds)),fire),
      heroButton(),
      h('div',{class:'tkperf','aria-hidden':'true'}),
      h('div',{class:'tkstubs'},...steps.map(([t,ic,ok])=>h('div',{class:'tkbox'+(ok?' ok':'')},h('small',null,t),
        ok?h('span',{class:'tkstamp'},h('b',null,'✓'),h('i',null,ic)):h('span',{class:'tkwait'},ic)))),
      done?h('div',{class:'bigstamp','aria-hidden':'true'},'ИЗПЪЛНЕНО'):null);
  }
  /* ---------- Днес: keep the greeting with Бай Ганьо, the button and one line ---------- */
  function cleanToday(){
    const p=$p();const a=p&&p.querySelector('.today');if(!a||a.dataset.sess)return;
    const hero=a.querySelector('.hero2');if(!hero)return;
    a.dataset.sess=1;
    hero.querySelectorAll('.hrank,.roadrib,.tparts').forEach(x=>x.remove());
    const st=hero.querySelector('.tstart');const btn=heroButton();if(st)st.replaceWith(btn);else hero.append(btn);
    if(isDone()){const say=hero.querySelector('.baisay');if(say)say.textContent='Ха така! Днес сме за пример на цяла Европа!'}
    /* everything else goes; the шевица bands stay: hero · band · status line · band */
    [...a.children].forEach(c=>{if(c===hero||c.classList.contains('shev'))return;c.remove()});
    const sh=[...a.querySelectorAll(':scope > .shev')],line=statusLine();
    if(sh.length){sh[0].after(line);hero.after(sh[0]);if(sh.length>1)line.after(sh[sh.length-1]);sh.slice(1,-1).forEach(x=>x.remove())}else hero.after(line);
  }
  panelLayer({
    pre(){
      document.querySelectorAll('.setdrawer,.setscrim').forEach(x=>x.remove());document.body.classList.remove('setopen');
      if(S.tab!=='prog')window.__setKeep=false;
      if(S.tab!=='today')return;
      const s=sess();
      /* Днес is the whole path („Първи стъпки" + „Пътят напред"), scrolled to the current lesson */
      if(!S.pathView&&s.run!=='rev'&&s.run!=='round'&&s.run!=='pic'){S.pathView=1;save()}
      if(S.pathView)return;
      if(s.run==='rev'||s.run==='round'){const p=$p();try{ttsStop()}catch(e){}p.replaceChildren();runner(p);return true}
      if(s.run==='pic'){const p=$p();try{ttsStop()}catch(e){}p.replaceChildren();pictures(p);return true}
    },
    post(){
      try{
        if(S.tab==='today'&&!S.pathView)cleanToday();
        if(S.tab==='today'&&S.pathView){const p=$p();if(p.querySelector('.pth')&&!p.querySelector('.sessbar')){
          const bp=p.querySelector(':scope > .backpill');if(bp)bp.remove();
          p.prepend(sessBar())}}
        if(S.tab==='games'){const p=$p();const ph=p.querySelector('.phead h2');if(ph&&ph.textContent==='Игри'){ph.textContent='Упражнения';
          const sub=p.querySelector('.phead p');if(sub)sub.textContent='Всичко по желание: допълнителен преговор, флашкарти, слушане и игри.'}
          const hub=p.querySelector('.ghub');
          if(hub&&!hub.querySelector('.xcard')){const n=dueN()+picN();
            const mk=(ic,t,d,k,col,note)=>{const c=h('button',{type:'button',class:'gmcard xcard',onclick:()=>goT(k)},h('span',{class:'gi','aria-hidden':'true'},ic),
              h('span',{class:'gt'},h('b',null,t),h('span',null,d),note||null));c.style.setProperty('--gc',col);return c};
            hub.prepend(mk('🔁','Преговор и грешки','Още преговор и всички грешки – думи, изречения и думи в картини.','miss','var(--rose-soft)',n?h('span',{class:'tn'},n+' чакат'):null),
              mk('🃏','Флашкарти и речник','Всички думи – като флашкарти или като речник с търсене.','vocab','var(--tab-blue-soft,#E3EEFB)'))}
          if(opt('easy',false)){const dc=p.querySelector('.drcard');if(dc){let sec=dc;while(sec.parentElement&&sec.parentElement!==p)sec=sec.parentElement;if(sec!==p)sec.remove()}}}
        if(S.tab==='miss'||S.tab==='vocab'){const p=$p();if(!p.querySelector(':scope > .backpill.xback'))p.prepend(h('button',{type:'button',class:'backpill xback',onclick:()=>goT('games')},h('span',{'aria-hidden':'true'},'‹'),'Упражнения'))}
      }catch(e){console.error(e)}
    }
  });
  /* ---------- Аз: what used to be on Днес ---------- */
  progLayer(function(p){
    try{
      const items=[];
      try{const r=window.__ribbon&&window.__ribbon();if(r)items.push(r)}catch(e){}
      try{const q=window.__questCard&&window.__questCard();if(q)items.push(q)}catch(e){}
      try{if(typeof f100Done==='function'&&!f100Done())items.push(f100Row(false))}catch(e){}
      try{const w=window.__wchCard&&window.__wchCard();if(w)items.push(w)}catch(e){}
      try{const b=window.__bossCard&&window.__bossCard();if(b)items.push(b)}catch(e){}
      if(!items.length)return;
      const sec=h('section',{class:'sect azmore'},h('h3',null,'Пътят, задачите и наградите'),...items);
      const put=()=>{const hero=p.querySelector('.azhero')||p.querySelector(':scope > .phead');if(hero)hero.after(sec);else p.prepend(sec)};
      put();setTimeout(()=>{if(sec.isConnected&&p.querySelector('.azhero')&&sec.previousElementSibling!==p.querySelector('.azhero'))put()},0);
    }catch(e){console.error(e)}
  });
  /* ---------- the master code: opens every stop of both paths and every exercise; it can be closed again ----------
     progress is not touched: the next lesson stays where it was, the code only lifts the locks */
  const MASTER='222222';
  function masterSec(){
    const sec=h('section',{class:'rsect mastersec'},h('h3',null,'🔑 Главен код'));
    const redraw=()=>{try{renderTabs();renderPanel()}catch(e){}};
    if(S.master){
      sec.append(h('p',{class:'muted'},'🔓 Целият път и всички упражнения са отключени. Напредъкът ви не се променя.'),
        h('button',{type:'button',class:'btn alt',onclick:()=>{S.master=0;save();try{toast('🔒 Пътят е заключен отново')}catch(e){}redraw()}},'🔒 Заключи отново'));
    }else{
      const inp=h('input',{type:'password',inputmode:'numeric',autocomplete:'off',maxlength:'6','aria-label':'Главен код',placeholder:'••••••',class:'mcode'});
      const msg=h('p',{class:'mmsg',role:'status'});
      const go=()=>{if(inp.value.trim()===MASTER){S.master=1;save();try{toast('🔓 Целият път е отключен')}catch(e){}redraw()}
        else{msg.textContent='Грешен код. Опитайте отново.';inp.value='';try{inp.focus()}catch(e){}}};
      inp.addEventListener('keydown',e=>{if(e.key==='Enter')go()});
      sec.append(h('p',{class:'muted'},'Отключва всички уроци от пътя и всички упражнения. Може да ги заключите отново по всяко време.'),
        h('div',{class:'typerow'},inp,h('button',{type:'button',class:'btn',onclick:go},'Отключи')),msg);
    }
    return sec}
  /* ---------- Аз: all settings in one drawer (closed by default) ---------- */
  progLayer(function(p){
    try{
      const box=p.querySelector('#setbox');if(!box)return;
      const body=box.querySelector('.setbody');if(!body)return;
      /* the reminder and the daily goal are settings too */
      const rem=p.querySelector(':scope > .remsec');
      const goal=[...p.querySelectorAll(':scope > .opts')].find(x=>/ДНЕВНА ЦЕЛ|Дневна цел/i.test(x.textContent));
      const extra=[rem,goal].filter(Boolean);
      box.hidden=true;box.open=true;
      const close=h('button',{type:'button',class:'setx','aria-label':'Затвори настройките'},'✕');
      const panel=h('div',{class:'setdrawer',role:'dialog','aria-modal':'true','aria-label':'Настройки'},
        h('div',{class:'setdh'},h('b',null,'⚙️ Настройки'),close),h('div',{class:'setdb'},...extra,body,masterSec()));
      const scrim=h('div',{class:'setscrim'});
      document.body.append(scrim,panel);
      const open=quick=>{window.__setKeep=true;document.body.classList.add('setopen');if(quick)panel.classList.add('quick');
        requestAnimationFrame(()=>{scrim.classList.add('on');panel.classList.add('on')});try{close.focus({preventScroll:true})}catch(e){}};
      const shut=()=>{window.__setKeep=false;scrim.classList.remove('on');panel.classList.remove('on','quick');document.body.classList.remove('setopen');
        setTimeout(()=>{panel.style.minHeight='';const d=panel.querySelector('.setdb');if(d)d.style.paddingTop=d.style.paddingBottom=''},260)};
      close.onclick=shut;scrim.onclick=shut;
      panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();shut()}});
      const btn=h('button',{type:'button',class:'setbtn','aria-label':'Настройки',title:'Настройки',onclick:()=>open(false)},'⚙️');
      const ph=p.querySelector(':scope > .phead');if(ph)ph.append(btn);else p.prepend(btn);
      p.append(h('button',{type:'button',class:'setrow',onclick:()=>open(false)},h('span',null,'⚙️ Настройки'),h('small',null,'напомняне, дневна цел, глас, текст, тема, резервно копие'),h('span',{class:'la'},'›')));
      /* a setting that redraws Аз keeps the drawer open */
      if(window.__setKeep)open(true);
    }catch(e){console.error(e)}
  });
  addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('setopen')){const x=document.querySelector('.setdrawer .setx');if(x)x.click()}});
  /* easy mode now only trims Упражнения */
  try{if(typeof TABINFO==='object'){}}catch(e){}
  try{renderTabs();if(S.tab==='today'||S.tab==='games')renderPanel()}catch(e){}
})();
;
/* ===== the road: Днес as a journey. A winding road through the lessons, scenery that follows the story (village → Sofia →
   airport → above the clouds → London), the sky of the time of day, clay 3D stops shaped by lesson type, road signs,
   kilometre stones, landmarks, Бай Ганьо walking, the boarding pass, the living fire, and a celebration on every pass.
   Everything is SVG + CSS: offline, no libraries. Calm version for "reduce motion". ===== */
(function(){
  const RM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches||(typeof opt==='function'&&opt('anim','auto')==='off')}catch(e){return false}};
  const SVGNS='http://www.w3.org/2000/svg';
  const KM=2020;   // Sofia → London
  /* ---------- time of day ---------- */
  /* the dark theme always gets the night road, so the page is dark at any hour */
  const DARK=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
  const darkUI=()=>{const t=document.documentElement.getAttribute('data-theme');return t?t==='dark':!!(DARK&&DARK.matches)};
  try{DARK&&DARK.addEventListener('change',()=>{if(document.body.classList.contains('roadview'))renderPanel()})}catch(e){}
  const tod=()=>{if(window.__tod)return window.__tod;if(darkUI())return 'night';const h=new Date().getHours();return h>=5&&h<10?'morning':h>=10&&h<17?'day':h>=17&&h<21?'evening':'night'};
  /* ---------- the sprite: every picture once, used with <use> ---------- */
  const SH='<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{q}" fill="var(--shd)"/>';
  const sh=(x,y,r,q)=>SH.replace('{x}',x).replace('{y}',y).replace('{r}',r).replace('{q}',q);
  const SYM={
    tree:['0 0 60 84',sh(30,80,18,4)+'<rect x="26" y="48" width="8" height="32" rx="3" fill="var(--trunk)"/><circle cx="31" cy="34" r="22" fill="var(--leaf2)"/><circle cx="25" cy="30" r="17" fill="var(--leaf)"/><circle cx="20" cy="22" r="6" fill="#fff" opacity=".2"/>'],
    pine:['0 0 50 90',sh(25,86,15,3.5)+'<rect x="22" y="66" width="6" height="20" rx="2" fill="var(--trunk)"/><path d="M25 4 L44 36 H6Z" fill="var(--leaf2)"/><path d="M25 4 L25 36 H6Z" fill="var(--leaf)"/><path d="M25 22 L47 56 H3Z" fill="var(--leaf2)"/><path d="M25 22 L25 56 H3Z" fill="var(--leaf)"/><path d="M25 40 L48 72 H2Z" fill="var(--leaf2)"/><path d="M25 40 L25 72 H2Z" fill="var(--leaf)"/>'],
    bush:['0 0 60 40',sh(30,37,24,3)+'<circle cx="18" cy="24" r="12" fill="var(--leaf2)"/><circle cx="40" cy="24" r="13" fill="var(--leaf2)"/><circle cx="29" cy="18" r="13" fill="var(--leaf)"/><circle cx="16" cy="22" r="7" fill="var(--leaf)"/><circle cx="25" cy="12" r="4" fill="#fff" opacity=".2"/>'],
    flower:['0 0 30 40','<path d="M15 38 V20" stroke="var(--leaf2)" stroke-width="2.5"/><circle cx="15" cy="15" r="9" fill="var(--petal)"/><circle cx="15" cy="15" r="4" fill="#F4C542"/>'],
    sunflower:['0 0 30 70','<path d="M15 68 V24" stroke="var(--leaf2)" stroke-width="3"/><path d="M15 46 q-10 -2 -12 -10 q10 0 12 8Z" fill="var(--leaf)"/><g fill="#F6C33B">'+[0,40,80,120,160,200,240,280,320].map(a=>`<ellipse cx="15" cy="9" rx="3.5" ry="7" transform="rotate(${a} 15 18)"/>`).join('')+'</g><circle cx="15" cy="18" r="6" fill="#7A4B22"/>'],
    house:['0 0 80 80',sh(40,77,34,3.5)+'<path d="M50 38 L68 30 V66 L50 74Z" fill="var(--wall2)"/><rect x="10" y="38" width="40" height="36" fill="var(--wall)"/><path d="M30 18 L48 10 L72 32 L54 40Z" fill="var(--roof2)"/><path d="M6 40 L30 18 L54 40Z" fill="var(--roof)"/><rect x="56" y="12" width="6" height="12" fill="var(--roof2)"/><rect x="16" y="48" width="11" height="11" rx="1" fill="var(--win)"/><rect x="33" y="54" width="10" height="20" rx="1" fill="var(--trunk)"/><path d="M55 44 l8 -3 v9 l-8 3Z" fill="var(--win)"/>'],
    sheep:['0 0 50 36',sh(25,34,18,2.5)+'<path d="M14 26 v8 M34 26 v8" stroke="#3B3B46" stroke-width="3"/><g fill="#FAFAF6"><circle cx="16" cy="18" r="9"/><circle cx="26" cy="14" r="10"/><circle cx="34" cy="19" r="9"/><circle cx="24" cy="22" r="9"/></g><ellipse cx="41" cy="16" rx="6" ry="5" fill="#3B3B46"/><circle cx="43" cy="15" r="1.2" fill="#fff"/>'],
    fence:['0 0 70 30','<g fill="var(--trunk)"><rect x="4" y="6" width="5" height="22" rx="1"/><rect x="24" y="6" width="5" height="22" rx="1"/><rect x="44" y="6" width="5" height="22" rx="1"/><rect x="62" y="6" width="5" height="22" rx="1"/><rect x="0" y="11" width="70" height="4" rx="1"/><rect x="0" y="19" width="70" height="4" rx="1"/></g>'],
    hills:['0 0 240 90','<path d="M0 90 Q40 20 90 60 Q140 0 200 50 Q225 30 240 40 V90Z" fill="var(--hill2)"/><path d="M0 90 Q60 40 120 70 Q170 40 240 70 V90Z" fill="var(--hill)"/>'],
    mtn:['0 0 240 120','<path d="M0 120 L70 36 L104 64 L150 10 L240 120Z" fill="var(--mtn2)"/><path d="M0 120 L70 36 L84 120Z M104 64 L150 10 L150 120 Z" fill="var(--mtn)"/><path d="M150 10 L170 34 L160 30 L150 40 L140 30 L132 34Z" fill="var(--snow)"/><path d="M70 36 L82 50 L72 47 L64 52Z" fill="var(--snow)"/>'],
    block:['0 0 70 100',sh(35,97,30,3)+'<path d="M50 14 L64 8 V88 L50 94Z" fill="var(--wall2)"/><rect x="8" y="14" width="42" height="80" fill="var(--wall)"/><g fill="var(--win)">'+[22,36,50,64,78].map(y=>`<rect x="13" y="${y}" width="8" height="7"/><rect x="25" y="${y}" width="8" height="7"/><rect x="37" y="${y}" width="8" height="7"/>`).join('')+'</g>'],
    church:['0 0 130 120',sh(65,117,58,4)+'<path d="M98 66 L112 60 V108 L98 114Z" fill="var(--wall2)"/><rect x="18" y="66" width="80" height="48" fill="var(--wall)"/><rect x="40" y="46" width="40" height="22" fill="var(--wall)"/><path d="M80 46 L90 42 V64 L80 68Z" fill="var(--wall2)"/><path d="M38 48 Q60 8 82 48Z" fill="var(--gold)"/><path d="M60 14 Q72 22 82 48 L74 48 Q70 26 60 14Z" fill="var(--gold2)"/><path d="M60 14 V4 M56 8 H64" stroke="var(--gold2)" stroke-width="2.5"/><path d="M18 68 Q28 50 38 68Z M82 68 Q92 50 102 68Z" fill="var(--gold)"/><path d="M28 52 V46 M92 52 V46" stroke="var(--gold2)" stroke-width="2"/><g fill="var(--win)"><rect x="30" y="80" width="8" height="14" rx="4"/><rect x="56" y="78" width="8" height="18" rx="4"/><rect x="82" y="80" width="8" height="14" rx="4"/></g><rect x="54" y="100" width="12" height="14" rx="6" fill="var(--trunk)"/>'],
    tram:['0 0 100 56',sh(50,53,44,3)+'<path d="M40 4 H60 M50 4 V10" stroke="#555" stroke-width="2"/><rect x="6" y="10" width="88" height="34" rx="8" fill="#E6B93A"/><rect x="6" y="32" width="88" height="12" rx="4" fill="#C2402F"/><g fill="var(--win)"><rect x="12" y="15" width="14" height="12" rx="2"/><rect x="30" y="15" width="14" height="12" rx="2"/><rect x="48" y="15" width="14" height="12" rx="2"/><rect x="66" y="15" width="22" height="12" rx="2"/></g><circle cx="24" cy="47" r="5" fill="#333"/><circle cx="76" cy="47" r="5" fill="#333"/>'],
    tower:['0 0 64 130',sh(32,127,24,3)+'<path d="M24 50 H36 L38 124 H22Z" fill="var(--wall)"/><path d="M36 50 H42 L44 124 H38Z" fill="var(--wall2)"/><path d="M8 30 H56 L50 50 H14Z" fill="var(--metal)"/><path d="M12 32 H52 L48 46 H16Z" fill="var(--win)"/><path d="M10 26 H54 V30 H10Z" fill="var(--wall2)"/><path d="M32 6 V26" stroke="var(--metal)" stroke-width="3"/><circle cx="32" cy="6" r="3" fill="#E5484D"/>'],
    plane:['0 0 130 60',sh(64,57,52,3)+'<path d="M12 30 Q10 22 22 22 H104 Q124 24 126 32 Q122 40 104 40 H22 Q10 38 12 30Z" fill="#F7F7FA"/><path d="M12 30 Q12 38 22 40 H104 Q118 40 124 34 Q110 36 22 36Z" fill="#D7D9E2"/><path d="M16 22 L8 4 H20 L34 22Z" fill="var(--rose,#C8325A)"/><path d="M52 34 L74 34 L60 52 H50Z" fill="#B9BECB"/><g fill="#7FA3C8">'+[40,50,60,70,80,90].map(x=>`<circle cx="${x}" cy="28" r="2.2"/>`).join('')+'</g><path d="M112 26 Q120 27 123 31 H112Z" fill="#7FA3C8"/><path d="M30 40 v12 M96 40 v12" stroke="#555" stroke-width="2"/><circle cx="30" cy="54" r="3" fill="#333"/><circle cx="96" cy="54" r="3" fill="#333"/>'],
    flyplane:['0 0 90 40','<path d="M6 20 Q4 14 14 14 H70 Q86 16 88 20 Q86 26 70 26 H14 Q4 26 6 20Z" fill="#fff"/><path d="M10 14 L4 2 H12 L22 14Z" fill="var(--rose,#C8325A)"/><path d="M36 22 L52 22 L40 38 H34Z" fill="#D7D9E2"/><path d="M36 18 L52 18 L42 4 H36Z" fill="#E6E8EF"/>'],
    windsock:['0 0 56 74','<path d="M10 72 V6" stroke="#8A8F99" stroke-width="3"/><path d="M10 8 L50 14 L48 26 L10 30Z" fill="#F2F2F2"/><path d="M10 8 L22 9.8 V28.4 L10 30Z M34 11.6 L44 13.2 V25.4 L34 26.9Z" fill="#F07B2C"/>'],
    rlight:['0 0 20 20','<circle cx="10" cy="10" r="9" fill="var(--glow)" opacity=".45"/><circle cx="10" cy="10" r="4" fill="var(--lamp)"/>'],
    cart:['0 0 60 40',sh(30,38,26,2.5)+'<rect x="6" y="8" width="16" height="20" rx="3" fill="#4A6FA5"/><rect x="24" y="12" width="20" height="16" rx="3" fill="#C2402F"/><rect x="2" y="28" width="52" height="5" rx="2" fill="#777"/><circle cx="12" cy="35" r="3" fill="#333"/><circle cx="44" cy="35" r="3" fill="#333"/>'],
    cloud:['0 0 120 60','<g fill="var(--cloud2)"><circle cx="34" cy="38" r="18"/><circle cx="62" cy="30" r="24"/><circle cx="90" cy="38" r="18"/><rect x="20" y="38" width="84" height="18" rx="9"/></g><g fill="var(--cloud)"><circle cx="32" cy="34" r="16"/><circle cx="60" cy="26" r="22"/><circle cx="88" cy="34" r="16"/><rect x="18" y="34" width="84" height="16" rx="8"/></g><circle cx="52" cy="16" r="7" fill="#fff" opacity=".5"/>'],
    bird:['0 0 30 14','<path d="M2 10 Q8 2 15 9 Q22 2 28 10" fill="none" stroke="var(--bird)" stroke-width="2.4" stroke-linecap="round"/>'],
    terrace:['0 0 100 90',sh(50,87,46,3)+'<path d="M90 26 L98 22 V80 L90 84Z" fill="var(--brick2)"/><rect x="6" y="26" width="84" height="58" fill="var(--brick)"/><path d="M4 26 L14 12 H82 L92 26Z" fill="var(--slate)"/><g fill="var(--win)">'+[12,40,68].map(x=>`<rect x="${x}" y="34" width="14" height="14" rx="1"/><rect x="${x}" y="54" width="14" height="10" rx="1"/>`).join('')+'</g><g fill="#fff">'+[12,40,68].map(x=>`<rect x="${x-1}" y="47" width="16" height="2"/>`).join('')+'</g><rect x="28" y="66" width="9" height="18" fill="#2F6B4F"/><rect x="56" y="66" width="9" height="18" fill="#B23A48"/>'],
    bus:['0 0 104 78',sh(52,75,48,3)+'<rect x="6" y="6" width="92" height="60" rx="9" fill="#D7263D"/><rect x="88" y="6" width="10" height="60" rx="5" fill="#A51D30"/><g fill="var(--win)"><rect x="12" y="12" width="16" height="14" rx="2"/><rect x="32" y="12" width="16" height="14" rx="2"/><rect x="52" y="12" width="16" height="14" rx="2"/><rect x="72" y="12" width="14" height="14" rx="2"/><rect x="12" y="34" width="16" height="14" rx="2"/><rect x="32" y="34" width="16" height="14" rx="2"/><rect x="52" y="34" width="16" height="14" rx="2"/><rect x="72" y="34" width="14" height="22" rx="2"/></g><rect x="6" y="29" width="92" height="3" fill="#F2F2F2" opacity=".7"/><circle cx="26" cy="68" r="7" fill="#2B2B33"/><circle cx="78" cy="68" r="7" fill="#2B2B33"/><circle cx="26" cy="68" r="3" fill="#999"/><circle cx="78" cy="68" r="3" fill="#999"/>'],
    phone:['0 0 34 76',sh(17,74,14,2.5)+'<rect x="4" y="10" width="26" height="62" rx="3" fill="#D7263D"/><rect x="26" y="10" width="4" height="62" fill="#A51D30"/><path d="M4 12 Q17 2 30 12Z" fill="#D7263D"/><rect x="8" y="16" width="18" height="5" fill="#fff" opacity=".85"/><g fill="var(--win)"><rect x="8" y="24" width="7" height="8"/><rect x="17" y="24" width="7" height="8"/><rect x="8" y="34" width="7" height="8"/><rect x="17" y="34" width="7" height="8"/><rect x="8" y="44" width="7" height="8"/><rect x="17" y="44" width="7" height="8"/></g>'],
    lamp:['0 0 30 90','<ellipse cx="15" cy="88" rx="9" ry="2" fill="var(--shd)"/><circle cx="15" cy="16" r="14" fill="var(--glow)" opacity=".35"/><path d="M15 88 V24" stroke="#3E4450" stroke-width="3"/><path d="M8 10 H22 L20 24 H10Z" fill="var(--lamp)" stroke="#3E4450" stroke-width="2"/><path d="M6 10 H24 L15 3Z" fill="#3E4450"/>'],
    cab:['0 0 90 44',sh(45,42,40,2.5)+'<path d="M6 30 Q6 20 18 20 L28 8 H60 L72 20 Q86 20 86 30 V34 H6Z" fill="#23242B"/><path d="M32 11 H48 V20 H26Z M52 11 H58 L67 20 H52Z" fill="var(--win)"/><circle cx="22" cy="36" r="6" fill="#111"/><circle cx="70" cy="36" r="6" fill="#111"/><circle cx="22" cy="36" r="2.5" fill="#999"/><circle cx="70" cy="36" r="2.5" fill="#999"/><rect x="38" y="4" width="12" height="4" rx="1" fill="#F6C33B"/>'],
    bigben:['0 0 70 170',sh(35,167,26,3)+'<path d="M48 40 L56 36 V162 L48 166Z" fill="var(--stone2)"/><rect x="20" y="40" width="28" height="126" fill="var(--stone)"/><rect x="16" y="54" width="36" height="34" fill="var(--stone)"/><path d="M52 54 L58 51 V85 L52 88Z" fill="var(--stone2)"/><circle cx="34" cy="71" r="12" fill="#FBF3D8" stroke="#6B5A3A" stroke-width="2"/><path d="M34 71 V63 M34 71 L40 74" stroke="#333" stroke-width="2" stroke-linecap="round"/><path d="M18 40 L34 6 L50 40Z" fill="var(--slate)"/><path d="M34 6 L50 40 L56 36 Z" fill="var(--slate2)"/><g fill="var(--win)">'+[100,116,132,148].map(y=>`<rect x="28" y="${y}" width="5" height="9"/><rect x="36" y="${y}" width="5" height="9"/>`).join('')+'</g>'],
    eye:['0 0 130 130',sh(65,126,40,3.5)+'<circle cx="65" cy="58" r="50" fill="none" stroke="#C9D3DE" stroke-width="5"/><circle cx="65" cy="58" r="50" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>'+[0,30,60,90,120,150].map(a=>{const r=a*Math.PI/180,x=50*Math.cos(r),y=50*Math.sin(r);return `<path d="M${(65+x).toFixed(1)} ${(58+y).toFixed(1)} L${(65-x).toFixed(1)} ${(58-y).toFixed(1)}" stroke="#C9D3DE" stroke-width="1.6"/>`}).join('')+'<g fill="#7FB3D5">'+Array.from({length:12},(_,i)=>{const r=i*30*Math.PI/180;return `<ellipse cx="${(65+50*Math.cos(r)).toFixed(1)}" cy="${(58+50*Math.sin(r)).toFixed(1)}" rx="5" ry="4"/>`}).join('')+'</g><circle cx="65" cy="58" r="6" fill="#9AA7B6"/><path d="M65 58 L44 124 H52 L65 80 L78 124 H86Z" fill="#9AA7B6"/>'],
    bridge:['0 0 220 120',sh(110,116,100,4)+'<path d="M0 96 H220 V104 H0Z" fill="var(--stone2)"/><path d="M0 86 H220 V96 H0Z" fill="#6E8FB5"/><g><rect x="38" y="20" width="30" height="80" fill="var(--stone)"/><path d="M68 24 L74 22 V98 L68 100Z" fill="var(--stone2)"/><path d="M34 22 L53 2 L72 22Z" fill="var(--slate)"/><rect x="150" y="20" width="30" height="80" fill="var(--stone)"/><path d="M180 24 L186 22 V98 L180 100Z" fill="var(--stone2)"/><path d="M146 22 L165 2 L184 22Z" fill="var(--slate)"/></g><rect x="68" y="30" width="82" height="8" fill="#6E8FB5"/><path d="M0 74 Q20 40 38 30 M180 30 Q200 40 220 74" stroke="#6E8FB5" stroke-width="4" fill="none"/><rect x="0" y="72" width="220" height="6" fill="#6E8FB5"/><g fill="var(--win)"><rect x="47" y="40" width="12" height="16" rx="6"/><rect x="159" y="40" width="12" height="16" rx="6"/></g>'],
    boat:['0 0 80 34','<path d="M4 18 H76 L68 30 H12Z" fill="#E6E8EF"/><path d="M4 18 H76 L74 22 H6Z" fill="#B9BECB"/><rect x="24" y="8" width="30" height="10" rx="2" fill="#C2402F"/><g fill="var(--win)"><rect x="28" y="11" width="6" height="4"/><rect x="38" y="11" width="6" height="4"/><rect x="46" y="11" width="5" height="4"/></g>'],
    bench:['0 0 56 30',sh(28,28,24,2)+'<rect x="4" y="8" width="48" height="5" rx="2" fill="var(--trunk)"/><rect x="4" y="15" width="48" height="5" rx="2" fill="var(--trunk)"/><path d="M8 20 v8 M48 20 v8" stroke="#3E4450" stroke-width="3"/>'],
    duck:['0 0 30 22','<ellipse cx="14" cy="15" rx="11" ry="6" fill="#F2F2EA"/><circle cx="22" cy="8" r="5" fill="#2F7A4F"/><path d="M26 8 L30 9 L26 10Z" fill="#F0A13A"/>'],
    magnifier:['0 0 70 70',sh(35,66,24,3)+'<path d="M44 44 L62 62" stroke="#6B4A2A" stroke-width="8" stroke-linecap="round"/><circle cx="30" cy="30" r="20" fill="#CFE7F5" stroke="#B8902E" stroke-width="6"/><path d="M20 22 Q26 14 34 16" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'],
    steps:['0 0 40 60','<g fill="var(--foot)"><ellipse cx="12" cy="50" rx="5" ry="8"/><ellipse cx="28" cy="34" rx="5" ry="8"/><ellipse cx="12" cy="18" rx="5" ry="8"/><ellipse cx="28" cy="4" rx="5" ry="4"/></g>'],
    hedge:['0 0 90 32',sh(45,30,42,2.5)+'<rect x="4" y="8" width="82" height="20" rx="10" fill="var(--leaf2)"/><rect x="4" y="6" width="78" height="16" rx="8" fill="var(--leaf)"/>'],
    cottage:['0 0 90 78',sh(45,75,40,3)+'<path d="M58 38 L76 32 V68 L58 74Z" fill="var(--wall2)"/><rect x="12" y="38" width="46" height="36" fill="var(--wall)"/><path d="M6 42 Q10 18 34 14 L58 14 Q82 18 84 36 L58 42Z" fill="#C9A15A"/><path d="M6 42 Q10 18 34 14 Q40 30 58 42Z" fill="#DDB76E"/><rect x="18" y="48" width="10" height="10" fill="var(--win)"/><rect x="38" y="54" width="10" height="20" fill="#2F6B4F"/>'],
    signpost:['0 0 60 80',sh(30,78,14,2.5)+'<path d="M30 78 V10" stroke="var(--trunk)" stroke-width="4"/><path d="M30 14 H54 L58 20 L54 26 H30Z" fill="#F2EBDC" stroke="var(--trunk)" stroke-width="2"/><path d="M30 32 H6 L2 38 L6 44 H30Z" fill="#F2EBDC" stroke="var(--trunk)" stroke-width="2"/>'],
    /* the Bulgarian village */
    cheshma:['0 0 70 84',sh(35,81,30,3)+'<path d="M10 80 V32 Q10 12 35 10 Q60 12 60 32 V80Z" fill="var(--stone)"/><path d="M35 10 Q60 12 60 32 V80 H48 V30 Q48 16 35 10Z" fill="var(--stone2)"/><path d="M20 62 V36 Q20 24 35 22 Q50 24 50 36 V62Z" fill="var(--stone2)" opacity=".7"/><rect x="26" y="30" width="18" height="10" rx="1" fill="#EDE3CC"/><path d="M29 33 h12 M29 36.5 h9" stroke="#9A8C70" stroke-width="1"/><rect x="33" y="44" width="4" height="8" fill="#8A8F99"/><path d="M35 52 V66" stroke="#7FB3D5" stroke-width="3" stroke-linecap="round"/><path d="M8 66 H62 V76 Q62 80 58 80 H12 Q8 80 8 76Z" fill="var(--stone2)"/><path d="M12 68 H58 V71 H12Z" fill="#9BC7E3"/>'],
    chicken:['0 0 30 28',sh(15,26,10,2)+'<path d="M11 21 v5 M17 21 v5" stroke="#E0A030" stroke-width="1.6"/><ellipse cx="14" cy="16" rx="10" ry="7" fill="#FBF6EC"/><path d="M5 14 Q1 8 6 6 Q6 11 9 12Z" fill="#E9DFC9"/><circle cx="22" cy="10" r="5" fill="#FBF6EC"/><path d="M20 5 q2 -3 4 0 q1 -2 2 1" fill="#D62612"/><path d="M27 10 L30 11 L27 12Z" fill="#E0A030"/><circle cx="23" cy="9" r=".9" fill="#222"/><path d="M24 13 q0 3 -1 3" stroke="#D62612" stroke-width="1.6"/>'],
    stork:['0 0 60 124',sh(30,121,12,2.5)+'<path d="M30 121 V44" stroke="var(--trunk)" stroke-width="5"/><path d="M10 46 Q30 54 50 46 L48 38 Q30 44 12 38Z" fill="#8B6A3E"/><path d="M12 40 Q30 34 48 40" stroke="#A8865A" stroke-width="2" fill="none"/><path d="M24 38 Q22 22 30 18 Q40 16 40 26 Q40 34 32 38Z" fill="#FAFAF6"/><path d="M34 22 Q38 28 38 34 L32 38 Q36 30 34 22Z" fill="#2B2B33"/><path d="M28 18 Q26 6 32 4 Q36 4 36 8 Q32 8 31 18Z" fill="#FAFAF6"/><path d="M36 7 L48 10 L36 9Z" fill="#E5484D"/><circle cx="33.5" cy="6.5" r=".9" fill="#222"/>'],
    haystack:['0 0 60 64',sh(30,61,26,3)+'<path d="M30 2 V60" stroke="var(--trunk)" stroke-width="2.5"/><path d="M30 8 Q50 26 54 58 H6 Q10 26 30 8Z" fill="#E3C06A"/><path d="M30 8 Q50 26 54 58 H32 Q36 30 30 8Z" fill="#CFA74E"/><path d="M14 40 q6 -4 10 0 M32 30 q6 -3 9 1 M20 52 q7 -3 12 0" stroke="#B58F3A" stroke-width="1.4" fill="none"/>'],
    karuca:['0 0 96 56',sh(48,53,42,3)+'<path d="M2 26 L20 30" stroke="var(--trunk)" stroke-width="3"/><path d="M14 18 H84 L80 34 H18Z" fill="#9A6A3E"/><path d="M14 18 H84 V22 H14Z" fill="#B47E4C"/><path d="M30 18 V34 M48 18 V34 M66 18 V34" stroke="#7A5230" stroke-width="2"/><circle cx="30" cy="42" r="12" fill="none" stroke="#5E3B20" stroke-width="3.5"/><circle cx="70" cy="42" r="12" fill="none" stroke="#5E3B20" stroke-width="3.5"/><path d="M30 30 V54 M18 42 H42 M70 30 V54 M58 42 H82" stroke="#5E3B20" stroke-width="1.6"/><path d="M40 14 Q48 6 58 14Z" fill="#E3C06A"/>'],
    vine:['0 0 84 74',sh(42,72,38,3)+'<path d="M10 72 V16 M74 72 V16" stroke="var(--trunk)" stroke-width="4"/><path d="M6 16 H78" stroke="var(--trunk)" stroke-width="4"/><g fill="var(--leaf)">'+[12,24,36,48,60,72].map((x,i)=>`<path d="M${x} ${12+(i%2)*4} q8 -8 14 2 q-6 8 -14 -2Z"/>`).join('')+'</g><g fill="var(--leaf2)"><path d="M8 26 q8 -6 12 2 q-6 6 -12 -2Z"/><path d="M66 24 q8 -6 12 2 q-6 6 -12 -2Z"/></g><g fill="#6E3A7A">'+[[22,26],[25,30],[19,30],[22,34],[52,24],[55,28],[49,28],[52,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')+'</g>'],
    rose:['0 0 44 36',sh(22,34,18,2.5)+'<circle cx="13" cy="22" r="10" fill="var(--leaf2)"/><circle cx="30" cy="22" r="10" fill="var(--leaf2)"/><circle cx="22" cy="16" r="10" fill="var(--leaf)"/><g fill="#E8628E"><circle cx="14" cy="18" r="3.6"/><circle cx="25" cy="12" r="3.6"/><circle cx="31" cy="20" r="3.6"/><circle cx="20" cy="24" r="3"/></g><g fill="#F7A3BF"><circle cx="13.5" cy="17" r="1.4"/><circle cx="24.5" cy="11" r="1.4"/><circle cx="30.5" cy="19" r="1.4"/></g>'],
    /* Sofia */
    statue:['0 0 40 130',sh(20,127,14,2.5)+'<rect x="10" y="112" width="20" height="14" fill="var(--stone)"/><rect x="24" y="112" width="6" height="14" fill="var(--stone2)"/><rect x="14" y="44" width="12" height="70" fill="var(--stone)"/><rect x="22" y="44" width="4" height="70" fill="var(--stone2)"/><rect x="11" y="40" width="18" height="6" fill="var(--stone2)"/><path d="M14 40 Q14 22 20 18 Q26 22 26 40Z" fill="#2E2A30"/><circle cx="20" cy="15" r="4" fill="#2E2A30"/><path d="M15 12 Q20 6 25 12" stroke="#D9A82A" stroke-width="2.2" fill="none"/><path d="M26 26 L33 20" stroke="#2E2A30" stroke-width="2"/><circle cx="34" cy="19" r="2.6" fill="none" stroke="#D9A82A" stroke-width="1.6"/><path d="M14 28 L8 34" stroke="#2E2A30" stroke-width="2"/><circle cx="7" cy="35" r="2" fill="#2E2A30"/>'],
    kiosk:['0 0 52 64',sh(26,62,22,2.5)+'<path d="M40 20 L48 16 V56 L40 60Z" fill="var(--wall2)"/><rect x="6" y="20" width="34" height="40" fill="var(--wall)"/><path d="M2 20 L8 10 H44 L50 18 L40 20Z" fill="#2F6B4F"/><rect x="10" y="26" width="26" height="16" fill="var(--win)"/><g fill="#F2F2F2"><rect x="10" y="46" width="7" height="10"/><rect x="19" y="46" width="7" height="10"/><rect x="28" y="46" width="7" height="10"/></g><path d="M11 49 h5 M20 49 h5 M29 49 h5 M11 52 h4 M20 52 h4" stroke="#8A8F99" stroke-width="1"/>'],
    /* the airport */
    terminal:['0 0 150 70',sh(75,67,70,3)+'<path d="M118 24 L140 16 V58 L118 66Z" fill="var(--wall2)"/><rect x="8" y="24" width="110" height="42" fill="var(--wall)"/><path d="M4 24 Q60 6 122 24Z" fill="var(--metal)"/><g fill="var(--win)">'+[14,30,46,62,78,94].map(x=>`<rect x="${x}" y="32" width="12" height="26" rx="1"/>`).join('')+'</g><rect x="40" y="12" width="44" height="9" rx="2" fill="#1F4E9A"/><text x="62" y="19" font-size="7" text-anchor="middle" font-family="Arial" font-weight="700" fill="#fff">SOFIA</text>'],
    /* above the clouds */
    balloon:['0 0 44 70','<path d="M22 2 Q42 2 42 24 Q42 38 28 50 H16 Q2 38 2 24 Q2 2 22 2Z" fill="#E5484D"/><path d="M22 2 Q30 2 30 24 Q30 38 24 50 H20 Q14 38 14 24 Q14 2 22 2Z" fill="#F6C33B"/><path d="M16 50 L18 58 M28 50 L26 58" stroke="#7A5230" stroke-width="1.4"/><rect x="16" y="58" width="12" height="9" rx="2" fill="#9A6A3E"/>'],
    /* London */
    pillarbox:['0 0 30 62',sh(15,60,12,2)+'<rect x="5" y="14" width="20" height="46" rx="2" fill="#D7263D"/><rect x="19" y="14" width="6" height="46" fill="#A51D30"/><path d="M3 16 Q15 2 27 16Z" fill="#D7263D"/><rect x="3" y="14" width="24" height="4" rx="1" fill="#A51D30"/><rect x="9" y="24" width="12" height="3" rx="1" fill="#2B2B33"/><text x="15" y="38" font-size="7" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#F2C14E">GR</text><rect x="4" y="56" width="22" height="4" fill="#2B2B33"/>'],
    guard:['0 0 30 86',sh(15,84,10,2)+'<path d="M10 58 V82 M20 58 V82" stroke="#1E1E24" stroke-width="6"/><path d="M8 82 h6 M17 82 h6" stroke="#111" stroke-width="3" stroke-linecap="round"/><path d="M7 36 H23 L22 60 H8Z" fill="#C8102E"/><path d="M15 36 V60" stroke="#F2C14E" stroke-width="1.2"/><circle cx="15" cy="44" r="1" fill="#F2C14E"/><circle cx="15" cy="51" r="1" fill="#F2C14E"/><rect x="7" y="55" width="16" height="3" fill="#F4F0E8"/><path d="M7 38 L3 58 M23 38 L27 58" stroke="#C8102E" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="32" r="5" fill="#F1C3A0"/><path d="M8 30 Q6 8 15 6 Q24 8 22 30Z" fill="#1A1A1F"/><path d="M10 33 q5 3 10 0" stroke="#F2C14E" stroke-width="1"/>'],
    tube:['0 0 44 80',sh(22,78,10,2)+'<path d="M22 78 V34" stroke="#3E4450" stroke-width="3"/><circle cx="22" cy="20" r="16" fill="none" stroke="#DC241F" stroke-width="7"/><circle cx="22" cy="20" r="12.5" fill="#fff"/><rect x="2" y="15" width="40" height="10" fill="#1C3F94"/><text x="22" y="22.6" font-size="6.4" text-anchor="middle" font-family="Arial" font-weight="700" fill="#fff">UNDERGROUND</text>'],
    pigeon:['0 0 28 20','<ellipse cx="13" cy="12" rx="9" ry="5.5" fill="#8E95A3"/><path d="M6 10 Q2 8 1 12 Q4 13 7 13Z" fill="#6E7584"/><circle cx="21" cy="7" r="4" fill="#7A8292"/><path d="M19 9 q2 2 4 1" stroke="#6FA38E" stroke-width="1.6"/><path d="M24.5 7 L27 7.8 L24.5 8.6Z" fill="#C9A26A"/><circle cx="22" cy="6" r=".8" fill="#E5484D"/><path d="M11 17 v3 M15 17 v3" stroke="#E07A6A" stroke-width="1.2"/>'],
    /* Baker Street */
    door221:['0 0 54 84',sh(27,82,24,2.5)+'<rect x="4" y="2" width="46" height="74" fill="var(--brick)"/><rect x="10" y="20" width="34" height="56" fill="#F4F0E8"/><rect x="13" y="26" width="28" height="50" fill="#1E1E24"/><path d="M13 26 Q27 10 41 26Z" fill="#9BD1EE" stroke="#F4F0E8" stroke-width="2"/><rect x="21" y="40" width="12" height="7" rx="1" fill="#C9A227"/><text x="27" y="45.6" font-size="5.4" text-anchor="middle" font-family="Georgia,serif" font-weight="700" fill="#1E1E24">221B</text><circle cx="35" cy="58" r="1.8" fill="#C9A227"/><rect x="6" y="76" width="42" height="6" fill="var(--stone2)"/>'],
    /* the English countryside */
    stonewall:['0 0 96 30',sh(48,28,44,2)+'<g fill="var(--stone)" stroke="var(--stone2)" stroke-width="1.2">'+[[2,16,16,10],[18,16,18,10],[36,16,14,10],[50,16,20,10],[70,16,22,10],[8,6,18,10],[26,6,16,10],[42,6,20,10],[62,6,16,10],[78,7,14,9]].map(([x,y,w,h2])=>`<rect x="${x}" y="${y}" width="${w}" height="${h2}" rx="4"/>`).join('')+'</g>'],
    /* the Thames and the park */
    swan:['0 0 44 34','<path d="M6 24 Q6 16 18 16 H30 Q38 16 38 24 Q32 30 18 30 Q8 30 6 24Z" fill="#FBFBF7"/><path d="M30 18 Q28 4 34 3 Q38 3 38 7 Q34 7 34 18Z" fill="#FBFBF7"/><path d="M37.5 6 L42 7.5 L37.5 8.6Z" fill="#F0883A"/><circle cx="36" cy="5.4" r=".9" fill="#222"/><path d="M12 22 Q20 18 28 22" stroke="#E3E3DA" stroke-width="2" fill="none"/>'],
    deckchair:['0 0 44 44',sh(22,42,16,2)+'<path d="M8 42 L20 8 M36 42 L26 22" stroke="#7A5230" stroke-width="3"/><path d="M12 32 L22 6 L32 10 L24 34Z" fill="#2F8F5B"/><path d="M15.3 23.4 L25.2 27.2 M18.6 14.8 L28.5 18.6" stroke="#fff" stroke-width="3"/><path d="M6 32 H38" stroke="#7A5230" stroke-width="3"/>'],
    eiffel:['0 0 80 150',sh(40,147,30,3)+'<path d="M40 4 L46 50 L58 100 L74 146 H60 Q40 112 20 146 H6 L22 100 L34 50Z" fill="#8A6A4F"/><path d="M40 4 L46 50 L58 100 L74 146 H60 Q52 128 40 122Z" fill="#6E533D"/><path d="M28 62 H52 M18 102 H62" stroke="#6E533D" stroke-width="4"/>']
  };
  const THEMES={
    village:{near:['house','cheshma','tree','chicken','stork','vine','haystack','karuca','rose','sunflower','house','sheep'],far:'hills',lm:'church',place:'Родното село',sign:'green'},
    sofia:{near:['block','tram','statue','tree','kiosk','bench','tree','block'],far:'mtn',lm:'church',place:'София',sign:'green'},
    airport:{near:['terminal','rlight','plane','windsock','cart','rlight','tower'],far:null,lm:'tower',place:'Летище София',sign:'green'},
    sky:{near:['cloud','bird','balloon','flyplane','cloud','bird'],far:'city',lm:'eiffel',place:'Над Париж',sign:'blue'},
    london:{near:['terrace','bus','phone','guard','cab','pillarbox','tube','pigeon','terrace','lamp'],far:'skyline',lm:'bigben',place:'Лондон',sign:'green'},
    detective:{near:['door221','lamp','steps','magnifier','cab','pigeon'],far:'skyline',lm:'magnifier',place:'Бейкър Стрийт',sign:'brown'},
    countryside:{near:['cottage','stonewall','sheep','pillarbox','hedge','signpost','tree'],far:'hills',lm:'cottage',place:'Английското село',sign:'brown'},
    thames:{near:['swan','boat','bench','lamp','tree','pigeon'],far:'skyline',lm:'bridge',place:'Тауър Бридж',sign:'green',river:1},
    park:{near:['tree','deckchair','duck','bench','rose','lamp','tree'],far:null,lm:'eye',place:'Лондонското око',sign:'green'}
  };
  function themeOf(u){
    if(u==='s1')return 'village';u=+u;
    if(u===0||u===8)return 'sofia';if(u===1||u===9)return 'airport';if(u===2||u===10)return 'sky';
    if(u===100)return 'detective';if(u===101)return 'countryside';
    if(u>=16)return ['london','thames','park'][u%3];
    return 'london';
  }
  const signOf=u=>{u=String(u);if(u==='100'||u==='101')return 'brown';const n=+u;return n>=8&&n<16?'blue':'green'};
  let SPRITE=null;
  function sprite(){
    if(SPRITE&&SPRITE.isConnected)return;
    const svg=document.createElementNS(SVGNS,'svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('class','rsprite');
    svg.innerHTML='<defs>'+Object.entries(SYM).map(([k,[vb,body]])=>`<symbol id="d-${k}" viewBox="${vb}">${body}</symbol>`).join('')+
      /* stop faces */
      '<linearGradient id="gDone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#F2B230"/></linearGradient>'+
      '<linearGradient id="gCur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8FA6"/><stop offset="1" stop-color="#E0456B"/></linearGradient>'+
      '<linearGradient id="gLock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4E7EB"/><stop offset="1" stop-color="#BCC1C8"/></linearGradient>'+
      '<linearGradient id="gOpt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DDEEFF"/><stop offset="1" stop-color="#A9CBEE"/></linearGradient>'+
      /* cobbles for the road */
      '<pattern id="pCobY" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#D9B44A"/><rect x="1" y="1" width="12" height="3.6" rx="1.4" fill="#EBCB63"/><rect x="-6" y="5.6" width="12" height="3.6" rx="1.4" fill="#E6C55B"/><rect x="8" y="5.6" width="12" height="3.6" rx="1.4" fill="#E6C55B"/></pattern>'+
      '<pattern id="pCobG" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#8C8A86"/><rect x="1" y="1" width="12" height="3.6" rx="1.4" fill="#A7A49E"/><rect x="-6" y="5.6" width="12" height="3.6" rx="1.4" fill="#9E9B95"/><rect x="8" y="5.6" width="12" height="3.6" rx="1.4" fill="#9E9B95"/></pattern>'+
      '</defs>';
    document.body.prepend(svg);SPRITE=svg;
  }
  const use=(k,w,hh,cls,extra)=>`<svg class="${cls||''}" width="${w}" height="${hh}" viewBox="${SYM[k][0]}" aria-hidden="true"${extra||''}><use href="#d-${k}"/></svg>`;
  /* ---------- the sky behind the whole road ---------- */
  function skyLayer(t){
    let sky=document.querySelector('.rsky');
    if(sky&&sky.dataset.t===t)return sky;
    if(sky)sky.remove();
    sky=h('div',{class:'rsky t-'+t,'aria-hidden':'true'});sky.dataset.t=t;
    let inner='';
    if(t==='night'){inner+=Array.from({length:46},(_,i)=>{const x=(i*37%100),y=(i*53%70),s=i%5?1.2:2;return `<i class="st" style="left:${x}%;top:${y}%;width:${s}px;height:${s}px;animation-delay:${(i%7)*.5}s"></i>`}).join('');inner+='<b class="moon"></b>'}
    else inner+='<b class="sun"></b>';
    inner+=[0,1,2,3].map(i=>`<span class="scl c${i}">${use('cloud',[140,90,120,70][i],[70,45,60,35][i])}</span>`).join('');
    sky.innerHTML=inner;document.body.prepend(sky);return sky;
  }
  /* ---------- geometry ---------- */
  function spline(pts){   // Catmull-Rom through the points → cubic Bézier segments
    const seg=[];
    for(let i=0;i<pts.length-1;i++){
      const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,k=6;
      seg.push([p1,[p1[0]+(p2[0]-p0[0])/k,p1[1]+(p2[1]-p0[1])/k],[p2[0]-(p3[0]-p1[0])/k,p2[1]-(p3[1]-p1[1])/k],p2]);
    }
    return seg;
  }
  const f=n=>n.toFixed(1);
  const segD=(s,move)=>(move?`M${f(s[0][0])} ${f(s[0][1])}`:'')+` C${f(s[1][0])} ${f(s[1][1])} ${f(s[2][0])} ${f(s[2][1])} ${f(s[3][0])} ${f(s[3][1])}`;
  /* road looks by theme: [base stroke, edge, centre line, centre dash] */
  const ROAD={village:['#C9A56F','#A9844F',null],sofia:['url(#pCobY)','#B8952F',null],airport:['#8E949C','#6B7078','#F6C33B'],
    sky:['rgba(255,255,255,.75)',null,'#fff'],london:['url(#pCobG)','#6F6C66',null],detective:['url(#pCobG)','#55524D',null],
    countryside:['#C9A56F','#A9844F',null],thames:['#8E949C','#6B7078','#fff'],park:['#D9C49A','#B79F70',null]};
  /* ---------- the clay stops ---------- */
  const SHAPE=(()=>{
    const hex=Array.from({length:6},(_,i)=>{const a=(-90+60*i)*Math.PI/180;return f(50+46*Math.cos(a))+','+f(50+46*Math.sin(a))}).join(' ');
    const star=Array.from({length:16},(_,i)=>{const a=(-90+22.5*i)*Math.PI/180,r=i%4===0?48:i%2?34:38;return f(50+r*Math.cos(a))+','+f(50+r*Math.sin(a))}).join(' ');
    return {
      circle:['M50,6 A44,44 0 1,1 49.99,6 Z'],
      hex:['M'+hex+' Z'],
      book:['M6,20 Q28,10 50,20 Q72,10 94,20 L94,84 Q72,74 50,84 Q28,74 6,84 Z'],
      phones:['M50,18 A36,36 0 1,1 49.99,18 Z','M4,48 Q4,38 14,38 H22 V72 H14 Q4,72 4,62 Z','M96,48 Q96,38 86,38 H78 V72 H86 Q96,72 96,62 Z','M10,42 Q12,4 50,4 Q88,4 90,42 L82,42 Q80,14 50,14 Q20,14 18,42 Z'],
      squircle:['M50,6 C84,6 94,16 94,50 C94,84 84,94 50,94 C16,94 6,84 6,50 C6,16 16,6 50,6 Z'],
      folder:['M6,26 Q6,18 14,18 H38 L46,26 H86 Q94,26 94,34 V82 Q94,90 86,90 H14 Q6,90 6,82 Z'],
      compass:['M'+star+' Z'],
      bubble:['M14,10 H86 Q94,10 94,18 V64 Q94,72 86,72 H48 L28,90 L32,72 H14 Q6,72 6,64 V18 Q6,10 14,10 Z'],
      postcard:['M12,16 H88 Q94,16 94,22 V80 Q94,86 88,86 H12 Q6,86 6,80 V22 Q6,16 12,16 Z'],
      shield:['M50,4 L90,16 V46 Q90,78 50,96 Q10,78 10,46 V16 Z']
    }})();
  const SHAPE_OF={word:'circle',fn:'circle',phr:'bubble',snd:'bubble',gram:'hex',tr:'hex',story:'book',listen:'phones',sb:'squircle',case:'folder',trip:'compass',rev:'shield',trap:'shield',mm:'compass',pic:'squircle'};
  const SIDE={done:'#C9861A',cur:'#A62746',lock:'#8F959D',opt:'#6E97C4'};
  function stopSVG(shape,state){
    const P=SHAPE[shape]||SHAPE.circle,fill={done:'url(#gDone)',cur:'url(#gCur)',lock:'url(#gLock)',opt:'url(#gOpt)'}[state]||'url(#gLock)';
    const side=P.map(d=>`<path d="${d}" fill="${SIDE[state]||'#8F959D'}"/>`).join('');
    const face=P.map(d=>`<path d="${d}" fill="${fill}" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>`).join('');
    const extra=shape==='postcard'?'<rect x="72" y="22" width="16" height="18" rx="2" fill="#fff" opacity=".75"/><path d="M75 26 h10 M75 31 h10 M75 36 h6" stroke="#C8325A" stroke-width="1.6"/>':'';
    const lock=state==='lock'?'<g class="plk"><path d="M40 48 V40 Q40 30 50 30 Q60 30 60 40 V48" fill="none" stroke="#9AA0A8" stroke-width="5"/><path d="M40 48 V40 Q40 31 50 31 Q60 31 60 40 V48" fill="none" stroke="#7C828A" stroke-width="2"/><rect x="34" y="46" width="32" height="26" rx="5" fill="#A3A9B1"/><rect x="34" y="46" width="32" height="4" rx="2" fill="#8C929A"/><circle cx="50" cy="57" r="3.5" fill="#7C828A"/><path d="M50 59 v6" stroke="#7C828A" stroke-width="3"/></g>':'';
    return `<svg class="nsv" viewBox="-4 -4 108 118" aria-hidden="true"><ellipse cx="50" cy="108" rx="40" ry="6" fill="rgba(0,0,0,.18)"/><g transform="translate(0 9)">${side}</g><g class="nfg">${face}<ellipse cx="36" cy="28" rx="16" ry="8" fill="#fff" opacity=".35" transform="rotate(-24 36 28)"/>${extra}${lock}</g></svg>`;
  }
  /* ---------- Бай Ганьо, the whole man: the head from the app's own drawing on a body with arms, legs and his suitcase ---------- */
  const HEADC={};
  function baiHead(mood,lvl){
    const k=mood+'|'+lvl;if(HEADC[k])return HEADC[k];
    let g='';
    try{const src=window.__V25.baiSVG(mood,lvl);const doc=new DOMParser().parseFromString(src,'image/svg+xml');
      const hd=doc.querySelector('.b-head');if(hd)g=new XMLSerializer().serializeToString(hd).replace(/ xmlns="[^"]*"/g,'')}catch(e){}
    return HEADC[k]=g;
  }
  window.__baiFull=function(mood,lvl,walking){
    mood=mood||'happy';lvl=lvl|0;
    const skin='#F1C3A0',skinD='#E2A07D',coat='#6B4A33',coatD='#553A28',pants='#3A3330',pantsD='#2C2624',shoe='#2A1E18';
    const flask=lvl>=2,pin=lvl>=4,umb=lvl>=6,gold=lvl>=9;
    const leg=(x,cls)=>`<g class="bf-leg ${cls}" style="transform-origin:${x}px 172px"><path d="M${x-8} 168 H${x+8} L${x+7} 206 Q${x+7} 210 ${x+3} 210 H${x-3} Q${x-7} 210 ${x-7} 206 Z" fill="${pants}"/><path d="M${x+2} 168 H${x+8} L${x+7} 206 Q${x+7} 210 ${x+3} 210 H${x+2}Z" fill="${pantsD}"/>`+
      `<g class="bf-shin" style="transform-origin:${x}px 206px"><path d="M${x-7} 204 H${x+7} L${x+6} 236 H${x-6} Z" fill="${pants}"/><path d="M${x+1} 204 H${x+7} L${x+6} 236 H${x+1}Z" fill="${pantsD}"/>`+
      `<path d="M${x-9} 234 Q${x-10} 246 ${x+2} 246 H${x+10} Q${x+13} 246 ${x+12} 240 Q${x+10} 234 ${x+5} 233 H${x-7} Z" fill="${shoe}"/><path d="M${x-6} 237 Q${x} 235 ${x+8} 238" stroke="#5A4234" stroke-width="1.5" fill="none"/></g></g>`;
    const armL=`<g class="bf-arm bf-armL" style="transform-origin:36px 110px"><path d="M30 106 Q24 108 23 120 L22 152 Q22 158 28 158 Q34 158 34 152 L36 116 Z" fill="${coat}"/><path d="M29 152 Q22 152 22 158" stroke="${coatD}" stroke-width="2" fill="none"/>`+
      (umb?`<g class="bf-umb"><path d="M23 168 L33 168 L29.5 214 L26.5 214Z" fill="#20242C"/><path d="M28 168 L28 214" stroke="#3A3F4C" stroke-width="1"/><path d="M28 214 V221" stroke="#8A8F99" stroke-width="2" stroke-linecap="round"/><path d="M28 168 V158 Q28 152 34 152 Q38 152 38 156" stroke="#7A4B22" stroke-width="3" fill="none" stroke-linecap="round"/></g>`:'')+
      `<circle cx="28" cy="162" r="6.5" fill="${skin}"/><path d="M24 160 q4 -3 8 0" stroke="${skinD}" stroke-width="1.4" fill="none"/>`+
      `</g>`;
    const armR=`<g class="bf-arm bf-armR" style="transform-origin:84px 110px"><path d="M90 106 Q96 108 97 120 L98 152 Q98 158 92 158 Q86 158 86 152 L84 116 Z" fill="${coatD}"/>`+
      `<g class="bf-case"><path d="M86 166 Q86 158 92 158 Q98 158 98 166" stroke="#3A2A20" stroke-width="3.5" fill="none"/><rect x="74" y="166" width="36" height="30" rx="5" fill="#8A5A34"/><rect x="74" y="166" width="36" height="30" rx="5" fill="none" stroke="#5E3B20" stroke-width="2"/>`+
      `<rect x="80" y="166" width="4" height="30" fill="#5E3B20"/><rect x="100" y="166" width="4" height="30" fill="#5E3B20"/><rect x="86" y="172" width="12" height="8" rx="1" fill="#fff"/><rect x="86" y="172" width="12" height="2.7" fill="#fff"/><rect x="86" y="174.7" width="12" height="2.7" fill="#00966E"/><rect x="86" y="177.4" width="12" height="2.6" fill="#D62612"/>`+
      `<circle cx="96" cy="188" r="4" fill="#F2C14E"/><text x="96" y="189.6" font-size="4" text-anchor="middle" font-family="Arial" font-weight="700" fill="#5E3B20">LON</text></g>`+
      `<circle cx="92" cy="162" r="6.5" fill="${skin}"/><path d="M88 160 q4 -3 8 0" stroke="${skinD}" stroke-width="1.4" fill="none"/></g>`;
    const body=`<path d="M34 106 Q60 98 86 106 L88 170 Q60 176 32 170 Z" fill="${coat}"/><path d="M60 102 Q74 102 86 106 L88 170 Q74 174 60 175Z" fill="${coatD}"/>`+
      `<path d="M50 104 L60 128 L70 104 Z" fill="#F4F0E8"/><path d="M60 128 V150" stroke="${coatD}" stroke-width="2"/><circle cx="56" cy="136" r="1.8" fill="#3A2A20"/><circle cx="56" cy="144" r="1.8" fill="#3A2A20"/>`+
      `<rect x="33" y="150" width="54" height="12" rx="3" fill="#C8102E"/><path d="M33 154 H87 M33 158 H87" stroke="#F2C14E" stroke-width="1.2"/><path d="M33 156 H87" stroke="#00966E" stroke-width="1"/><path d="M78 160 l4 12 l4 -2 l-3 -11Z" fill="#C8102E"/>`+
      (pin?`<g transform="translate(74 118)"><rect x="-5" y="-3.5" width="10" height="7" rx="1.2" fill="#1F3A8A"/><path d="M-5 -3.5 L5 3.5 M5 -3.5 L-5 3.5" stroke="#fff" stroke-width="1.6"/><path d="M0 -3.5 V3.5 M-5 0 H5" stroke="#C8102E" stroke-width="1.6"/></g>`:'')+
      (flask?`<g transform="translate(44 162) rotate(-10)"><rect x="-3" y="-10" width="6" height="4" rx="1" fill="#C9A227"/><path d="M-5 -6 Q-7 8 0 9 Q7 8 5 -6Z" fill="#F7C6D9" stroke="#C94F7C" stroke-width="1.2"/><circle cx="0" cy="2" r="2.4" fill="#E0457B"/></g>`:'');
    const head=`<g class="bf-head" transform="translate(6 5) scale(.9)">${baiHead(mood,lvl)}</g>`;
    const neck=`<path d="M52 92 H68 V108 H52Z" fill="${skinD}"/><path d="M44 104 Q60 112 76 104 L72 100 Q60 106 48 100Z" fill="${coatD}"/>`;
    return `<svg class="bfull${walking?' walking':''}" viewBox="0 0 120 252" aria-hidden="true" overflow="visible">`+
      (gold?`<defs><radialGradient id="bfGold" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE27A" stop-opacity=".85"/><stop offset="1" stop-color="#FFE27A" stop-opacity="0"/></radialGradient></defs><ellipse cx="60" cy="130" rx="70" ry="120" fill="url(#bfGold)" class="bf-glow"/>`:'')+
      `<ellipse class="bf-shadow" cx="60" cy="246" rx="30" ry="5" fill="rgba(0,0,0,.22)"/>`+
      `<g class="bf-all">${leg(51,'bf-legL')}${leg(69,'bf-legR')}${neck}${armL}<g class="bf-torso">${body}</g>${armR}${head}</g></svg>`;
  };
  /* ---------- the living fire (streak) ---------- */
  window.__fire=function(n){
    n=n|0;const lv=n<=0?0:n<3?1:n<7?2:n<14?3:4;
    const logs='<path d="M8 40 L40 34" stroke="#7A4B22" stroke-width="6" stroke-linecap="round"/><path d="M10 34 L42 40" stroke="#8C5A2C" stroke-width="6" stroke-linecap="round"/>';
    const fl=(s,c1,c2,d)=>`<g class="fl" style="animation-delay:${d}s"><path d="M25 ${40-30*s} C${25+14*s} ${40-16*s} ${25+10*s} 38 25 38 C${25-10*s} 38 ${25-14*s} ${40-16*s} 25 ${40-30*s}Z" fill="${c1}"/><path d="M25 ${40-18*s} C${25+7*s} ${40-9*s} ${25+5*s} 38 25 38 C${25-5*s} 38 ${25-7*s} ${40-9*s} 25 ${40-18*s}Z" fill="${c2}"/></g>`;
    let g='';
    if(lv===0)g=logs+'<circle cx="25" cy="34" r="3" fill="#E85D3A" opacity=".7"/>';
    else if(lv===1)g=logs+fl(.55,'#F57C2B','#FFD24A',0);
    else if(lv===2)g=logs+fl(.8,'#F2622A','#FFD24A',0)+`<g transform="translate(-7 3)">${fl(.5,'#F57C2B','#FFE07A',.3)}</g>`;
    else if(lv===3)g=logs+`<g transform="translate(-8 3)">${fl(.6,'#F57C2B','#FFE07A',.2)}</g><g transform="translate(8 3)">${fl(.6,'#F57C2B','#FFE07A',.5)}</g>`+fl(1,'#E9492A','#FFC93F',0);
    else g=logs+`<g transform="translate(-10 4)">${fl(.7,'#F57C2B','#FFE07A',.2)}</g><g transform="translate(10 4)">${fl(.7,'#F57C2B','#FFE07A',.5)}</g>`+fl(1.2,'#E0402A','#FFC93F',0)+'<g class="spk"><circle cx="14" cy="6" r="1.5" fill="#FFD24A"/><circle cx="36" cy="2" r="1.2" fill="#FFB34A"/><circle cx="26" cy="-4" r="1" fill="#FFE07A"/></g>';
    const w=h('span',{class:'fire lv'+lv,title:n+(n===1?' ден подред':' дни подред'),html:`<svg viewBox="0 -8 50 52" aria-hidden="true">${g}</svg>`});
    return h('span',{class:'firew'},w,h('b',null,String(n)),h('small',null,n===1?'ден':'дни'));
  };
  /* ---------- build the road ---------- */
  const PAR=new Set();let parOn=false;
  function build(p){
    const list=p.querySelector('.pth');if(!list)return;
    let wrap=list.parentElement;
    if(!wrap.classList.contains('roadwrap')){wrap=h('div',{class:'roadwrap'});list.before(wrap);wrap.append(list)}
    const t=tod();wrap.className='roadwrap t-'+t;
    document.body.classList.add('roadview');sprite();skyLayer(t);
    wrap.querySelectorAll(':scope > .rscene,:scope > .rroad,:scope > .rwalker').forEach(x=>x.remove());
    PAR.clear();
    const W=list.clientWidth;
    /* 1: the stops wind left and right */
    const A=Math.min(96,Math.max(24,(W/2-34)*.46));
    const allN=[...list.querySelectorAll(':scope > li.pn')];
    /* side stops (Капани, Match Madness, Живи картини) stand beside the road, on a small path of their own */
    const nodes=allN.filter(li=>!li.classList.contains('side'));
    allN.forEach(li=>{if(!li.classList.contains('side'))return;const i=allN.indexOf(li);
      const pv=allN.slice(0,i).reverse().find(x=>!x.classList.contains('side')),nx=allN.slice(i+1).find(x=>!x.classList.contains('side'));
      const jp=pv?nodes.indexOf(pv):0,jn=nx?nodes.indexOf(nx):jp;
      const rd=(Math.round(A*Math.sin(jp*Math.PI/3.4))+Math.round(A*Math.sin(jn*Math.PI/3.4)))/2;
      const dx=Math.round(rd+(rd>0?-1:1)*Math.min(92,A+26));li.style.transform=`translateX(${dx}px) scale(.84)`;li.dataset.dx=dx;li.classList.toggle('r',dx>0)});
    allN.filter(li=>li.classList.contains('side')).forEach(li=>{const b=li.querySelector('.pnb');if(b&&!b.querySelector('.nsv')){const st=['done','cur','lock','opt'].find(c=>li.classList.contains(c))||'lock';
      const shape=SHAPE_OF[li.dataset.k]||'circle';li.dataset.shape=shape;b.insertAdjacentHTML('afterbegin',stopSVG(shape,st));const ic=b.querySelector('.pni');if(ic&&st==='lock')ic.textContent=''}});
    nodes.forEach((li,j)=>{
      const dx=Math.round(A*Math.sin(j*Math.PI/3.4));li.style.transform=`translateX(${dx}px)`;li.dataset.dx=dx;
      li.classList.toggle('r',dx>0);
      /* clay stop */
      const b=li.querySelector('.pnb');if(b&&!b.querySelector('.nsv')){
        const st=['done','cur','lock','opt'].find(c=>li.classList.contains(c))||'lock';
        const last=li.dataset.last==='1';
        const shape=last?'postcard':SHAPE_OF[li.dataset.k]||'circle';
        li.dataset.shape=shape;
        b.insertAdjacentHTML('afterbegin',stopSVG(shape,st));
        const ic=b.querySelector('.pni');if(ic&&st==='lock')ic.textContent='';
      }
    });
    /* the last stop of every part is a postcard */
    nodes.forEach((li,j)=>{const nx=nodes[j+1];const last=!nx||nx.dataset.u!==li.dataset.u;if(last&&li.dataset.last!=='1'){li.dataset.last='1';
      const b=li.querySelector('.pnb');const old=b&&b.querySelector('.nsv');if(old){const st=['done','cur','lock','opt'].find(c=>li.classList.contains(c))||'lock';old.remove();b.insertAdjacentHTML('afterbegin',stopSVG('postcard',st));li.dataset.shape='postcard'}}});
    {const cb=list.querySelector('li.pn.cur .pnbai');if(cb&&!cb.querySelector('.bfull')){let lv=0;try{lv=window.__V25.rankIx()}catch(e){}cb.innerHTML=window.__baiFull('happy',lv,false);cb.classList.add('full')}}
    const wr=wrap.getBoundingClientRect(),pz=pageZoom();
    const ctr=el=>{const r=el.getBoundingClientRect();return [(r.left-wr.left+r.width/2)/pz,(r.top-wr.top+r.height/2)/pz]};
    const pts=nodes.map(li=>ctr(li.querySelector('.pnb')));
    if(!pts.length)return;
    const H=wrap.scrollHeight;
    /* bands: a part = from its sign to the next sign */
    const heads=[...list.querySelectorAll(':scope > li.punit, :scope > li.pstage')];
    const bands=heads.map((hd,i)=>{const top=hd.offsetTop,bot=heads[i+1]?heads[i+1].offsetTop:list.offsetHeight;
      const u=hd.dataset.stage==='1'?'s1':hd.dataset.stage==='2'?'0':hd.dataset.u;return {hd,top,bot,u,th:themeOf(u)}}).filter(b=>b.bot-b.top>30);
    const themeAtY=y=>{let th='village';bands.forEach(b=>{if(y>=b.top-20)th=b.th});return th};
    /* 2 + 3 + 4: scenery, islands, parallax, landmarks */
    const scene=h('div',{class:'rscene','aria-hidden':'true'});
    const L=W/2-A-46,R=W/2+A+46;   // free strips left and right of the road
    let seed=7;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
    bands.forEach((b,bi)=>{
      const T=THEMES[b.th];const top=b.top+(b.hd.offsetHeight*.5),hh=b.bot-top-8;
      if(b.th!=='sky'){
        const isl=h('div',{class:'risland th-'+b.th,style:`top:${top}px;height:${Math.max(40,hh)}px`});
        if(T.river)isl.append(h('div',{class:'rriver'}));
        scene.append(isl);
      }else scene.append(h('div',{class:'rskyband',style:`top:${top}px;height:${Math.max(40,hh)}px`}));
      /* far layer at the top of the part */
      if(T.far){let html='';
        if(T.far==='skyline'||T.far==='city'){const SK=window.__SKY||[];const k=T.far==='city'?(1+bi%5):6;html=SK[k]?`<svg class="skyline rfarsk" viewBox="0 0 160 100" aria-hidden="true">${SK[k]}</svg>`:''}
        else html=use(T.far,Math.min(W*.9,320),T.far==='mtn'?150:110);
        const far=h('div',{class:'rfar f-'+T.far,style:`top:${top+16}px`,html});far.dataset.depth='.35';scene.append(far);PAR.add(far)}
      /* near decorations, on the free strips */
      const step=b.th==='sky'?190:200;
      for(let y=top+(T.far?150:50),k=0;y<b.bot-70;y+=step,k++){
        const name=T.near[(k+bi)%T.near.length];const left=(k+bi)%2===0;
        const big={cheshma:[50,60],chicken:[28,26],stork:[40,82],haystack:[44,46],karuca:[74,44],vine:[66,58],rose:[36,30],statue:[30,98],kiosk:[42,52],terminal:[120,56],balloon:[34,54],pillarbox:[24,50],guard:[24,68],tube:[34,62],pigeon:[24,18],door221:[44,68],stonewall:[80,26],swan:[36,28],deckchair:[36,36],tree:[52,72],pine:[40,72],bush:[48,32],flower:[22,30],sunflower:[24,56],house:[70,70],sheep:[44,32],fence:[62,26],block:[56,80],tram:[84,48],tower:[48,98],plane:[100,46],flyplane:[64,28],windsock:[42,56],rlight:[16,16],cart:[50,34],cloud:[110,56],bird:[28,14],terrace:[84,76],bus:[80,60],phone:[26,58],lamp:[24,72],cab:[70,34],magnifier:[46,46],steps:[30,46],hedge:[72,26],cottage:[74,64],signpost:[44,60],bench:[46,26],duck:[26,20]}[name]||[50,50];
        let sc=.85+rnd()*.3;
        /* on a narrow phone a picture shrinks to fit its strip instead of disappearing */
        const room=(left?L:W-R)-6;if(b.th!=='sky'&&big[0]*sc>room&&!(b.th==='thames'&&(name==='swan'||name==='boat'))){const k=room/(big[0]*sc);if(k<.5)continue;sc*=k}
        const w=big[0]*sc,hh2=big[1]*sc;
        const xL=Math.max(2,L-w-4+(rnd()*14-7)),xR=Math.min(W-w-2,R+4+(rnd()*14-7));
        const onRiver=b.th==='thames'&&(name==='swan'||name==='boat');
        const x=b.th==='sky'?(rnd()*(W-w)):onRiver?Math.max(0,W*.03+29-w/2):left?xL:xR;
        const d=h('div',{class:'rdeco d-'+name,style:`left:${x}px;top:${y+rnd()*40}px`,html:use(name,w,hh2)});
        d.dataset.depth=b.th==='sky'?String(.18+rnd()*.2):'.08';scene.append(d);PAR.add(d);
        if(b.th==='airport'&&name==='rlight'){const d2=d.cloneNode(true);d2.style.left=(left?xR:xL)+'px';scene.append(d2)}
      }
      /* landmark at the end of the part */
      const lastNode=[...b.hd.parentElement.children].filter(li=>li.classList.contains('pn')&&li.offsetTop>=b.top&&li.offsetTop<b.bot).pop();
      if(lastNode&&T.lm){const dx=+lastNode.dataset.dx||0;const lw=b.th==='sky'?70:b.th==='london'||T.lm==='bigben'?64:T.lm==='bridge'?170:T.lm==='eye'?120:T.lm==='church'?126:T.lm==='tower'?60:T.lm==='eiffel'?66:90;
        const lh=SYM[T.lm]?lw*(+SYM[T.lm][0].split(' ')[3])/(+SYM[T.lm][0].split(' ')[2]):lw;
        const x=dx>0?Math.max(0,Math.min(L-lw*.3,W*.5-A-lw-10)):Math.min(W-lw,Math.max(R-lw*.7,W*.5+A+10));
        const lm=h('div',{class:'rlm',style:`left:${x}px;top:${lastNode.offsetTop+lastNode.offsetHeight-lh}px`,html:use(T.lm,lw,lh)});
        scene.append(lm)}
    });
    /* 1: the road */
    const segs=spline(pts);
    const ci=nodes.findIndex(li=>li.classList.contains('cur'));const doneTo=ci<0?nodes.filter(li=>li.classList.contains('done')).length-1:ci;
    const runs=[];segs.forEach((s,i)=>{const th=themeAtY(s[3][1]),done=i<doneTo;const r=runs[runs.length-1];
      if(r&&r.th===th&&r.done===done)r.d+=segD(s,false);else runs.push({th,done,d:segD(s,true)})});
    const lead=`M${f(pts[0][0])} ${f(Math.max(0,pts[0][1]-120))} L${f(pts[0][0])} ${f(pts[0][1])}`;
    const svg=document.createElementNS(SVGNS,'svg');svg.setAttribute('class','rroad');svg.setAttribute('width',W);svg.setAttribute('height',H);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('aria-hidden','true');
    let out='';
    runs.forEach(r=>{const R=ROAD[r.th]||ROAD.london;const fade=r.done?'':' rfade';
      if(r.th==='sky'){out+=`<g class="rrun${fade}"><path d="${r.d}" stroke="rgba(255,255,255,.55)" stroke-width="22" fill="none" stroke-linecap="round" filter="none"/><path d="${r.d}" stroke="#fff" stroke-width="3" fill="none" stroke-dasharray="2 10" stroke-linecap="round"/></g>`;return}
      out+=`<g class="rrun${fade}"><path d="${r.d}" stroke="rgba(0,0,0,.16)" stroke-width="44" fill="none" transform="translate(0 6)" stroke-linecap="round"/>`+
        (R[1]?`<path d="${r.d}" stroke="${R[1]}" stroke-width="42" fill="none" stroke-linecap="round"/>`:'')+
        `<path d="${r.d}" stroke="${R[0]}" stroke-width="34" fill="none" stroke-linecap="round"/>`+
        (R[2]?`<path d="${r.d}" stroke="${R[2]}" stroke-width="3" fill="none" stroke-dasharray="12 12"/>`:'')+'</g>'});
    out+=`<path d="${lead}" stroke="#A9844F" stroke-width="34" fill="none" stroke-linecap="round" opacity=".5"/>`;
    /* the little paths to the side stops */
    allN.forEach((li,i)=>{if(!li.classList.contains('side'))return;const b=li.querySelector('.pnb');if(!b)return;const [x1,y1]=ctr(b);
      const pv=allN.slice(0,i).reverse().find(x=>!x.classList.contains('side')),nx=allN.slice(i+1).find(x=>!x.classList.contains('side'));
      const a=pv?pts[nodes.indexOf(pv)]:null,c=nx?pts[nodes.indexOf(nx)]:null;let x0,y0;
      if(a&&c&&c[1]!==a[1]){const k=Math.max(0,Math.min(1,(y1-a[1])/(c[1]-a[1])));x0=a[0]+(c[0]-a[0])*k;y0=y1}else if(a){x0=a[0];y0=a[1]}else return;
      out+=`<path d="M${f(x0)} ${f(y0)} Q${f((x0+x1)/2)} ${f(y1+16)} ${f(x1)} ${f(y1)}" stroke="#E2C27F" stroke-width="11" fill="none" stroke-linecap="round" stroke-dasharray="0.1 16"/>`});
    svg.innerHTML=out;
    /* 6: kilometre stones by the signs */
    const tot=nodes.length;
    heads.forEach(hd=>{hd.querySelectorAll('.kms').forEach(x=>x.remove());const idx=nodes.findIndex(li=>li.offsetTop>hd.offsetTop);if(idx<0)return;
      const km=Math.round(KM*(1-idx/tot));hd.append(h('span',{class:'kms',title:'До Лондон: '+km+' км'},h('b',null,String(km)),h('small',null,'км')))});
    wrap.prepend(scene,svg);
    /* the full road for Бай Ганьо's walk */
    wrap.__walk={pts,segs,nodes};
    if(!parOn){parOn=true;addEventListener('scroll',onScroll,{passive:true})}
    onScroll();
  }
  /* 3: parallax – only what is on screen moves */
  let raf=0;
  function onScroll(){
    if(raf)return;raf=requestAnimationFrame(()=>{raf=0;
      const bar=document.querySelector('.sessbar.ticket');if(bar)bar.classList.toggle('mini',scrollY>140);
      if(RM()||!document.body.classList.contains('roadview'))return;
      const vh=innerHeight,pz=pageZoom();
      PAR.forEach(el=>{if(!el.isConnected){PAR.delete(el);return}const r=el.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;
        const d=+el.dataset.depth||0;const off=(r.top+r.height/2-vh/2)*d/pz;el.style.transform=`translate3d(0,${(-off).toFixed(1)}px,0)`});
      const sky=document.querySelector('.rsky');if(sky)sky.style.setProperty('--sy',(scrollY*.04).toFixed(1)+'px');
    })}
  /* 9: Бай Ганьо walks the road to the next stop */
  function walk(wrap){
    const W=wrap.__walk;if(!W)return;
    const cur=W.nodes.find(li=>li.classList.contains('cur'));if(!cur)return;
    const code=cur.dataset.code,from=S.baiAt;
    const done=()=>{S.baiAt=code;try{save()}catch(e){}};
    if(!from||from===code||RM()){done();return}
    const i0=W.nodes.findIndex(li=>li.dataset.code===from),i1=W.nodes.indexOf(cur);
    if(i0<0||i1<=i0||i1-i0>6){done();return}
    const bai=cur.querySelector('.pnbai');if(bai)bai.style.visibility='hidden';
    const path=document.createElementNS(SVGNS,'path');let d=`M${f(W.pts[i0][0])} ${f(W.pts[i0][1])}`;for(let i=i0;i<i1;i++)d+=segD(W.segs[i],false);
    path.setAttribute('d',d);const svg=wrap.querySelector('.rroad');svg.append(path);path.setAttribute('stroke','none');path.setAttribute('fill','none');
    const len=path.getTotalLength();
    let lv=0;try{lv=window.__V25.rankIx()}catch(e){}
    const w=h('div',{class:'rwalker',html:`<div class="rwb">${window.__baiFull('happy',lv,true)}</div>`});wrap.append(w);
    const rwb=w.firstChild;let lastX=null;
    const T=Math.min(5200,1400+len*3.4),t0=performance.now();
    const step=now=>{
      const k=Math.min(1,(now-t0)/T),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2,pt=path.getPointAtLength(len*e);
      w.style.transform=`translate(${f(pt.x-27)}px,${f(pt.y-104)}px)`;
      /* turns only on a clear change of direction */
      if(lastX==null)lastX=pt.x;else if(pt.x-lastX<-14){rwb.classList.add('left');lastX=pt.x}else if(pt.x-lastX>14){rwb.classList.remove('left');lastX=pt.x}
      else if(rwb.classList.contains('left')?pt.x<lastX:pt.x>lastX)lastX=pt.x;
      const r=w.getBoundingClientRect();if(r.top<innerHeight*.3||r.bottom>innerHeight*.75)scrollBy(0,(r.top-innerHeight*.45)*.12);
      if(k<1)requestAnimationFrame(step);else{w.remove();path.remove();if(bai)bai.style.visibility='';done()}};
    requestAnimationFrame(step);
  }
  /* 13: celebration after a passed lesson */
  const _pass=window.__sessLessonPassed;
  window.__sessLessonPassed=function(code){try{S.celeb={code,t:Date.now()};save()}catch(e){}if(_pass)return _pass.apply(this,arguments)};
  function confetti(){
    if(RM())return;
    const c=h('canvas',{class:'rconf','aria-hidden':'true'});document.body.append(c);const x=c.getContext('2d');
    const dpr=Math.min(2,devicePixelRatio||1);c.width=innerWidth*dpr;c.height=innerHeight*dpr;x.scale(dpr,dpr);
    const col=['#FFFFFF','#00966E','#D62612'];const P=Array.from({length:140},(_,i)=>({x:innerWidth/2+(Math.random()-.5)*80,y:innerHeight*.45,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,r:Math.random()*6.28,vr:(Math.random()-.5)*.4,w:6+Math.random()*6,h:4+Math.random()*4,c:col[i%3]}));
    const t0=performance.now();
    const fr=now=>{const k=(now-t0)/2000;x.clearRect(0,0,innerWidth,innerHeight);
      P.forEach(p=>{p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=Math.max(0,1-k);
        x.fillRect(-p.w/2,-p.h/2,p.w,p.h);if(p.c==='#FFFFFF'){x.strokeStyle='rgba(0,0,0,.15)';x.strokeRect(-p.w/2,-p.h/2,p.w,p.h)}x.restore()});
      if(k<1)requestAnimationFrame(fr);else c.remove()};
    requestAnimationFrame(fr);
  }
  function postcard(li,wrap){
    const u=li.dataset.u,th=themeOf(u),T=THEMES[th];
    const heads=[...wrap.querySelectorAll('li.punit,li.pstage')];
    const nextHead=heads.find(hd=>hd.offsetTop>li.offsetTop);
    const nextName=nextHead?(nextHead.querySelector('b')||{}).textContent:'';
    const nxth=nextHead?themeOf(nextHead.dataset.stage==='2'?'0':nextHead.dataset.u||'0'):th;
    const NT=THEMES[nxth]||T;
    const ov=h('div',{class:'rpostov',role:'dialog','aria-label':'Картичка от пътя'},
      h('div',{class:'rpost'},h('div',{class:'rpstamp',html:use(NT.lm,44,44)}),h('div',{class:'rpart',html:use(NT.lm,120,110)}),
        h('div',{class:'rptxt'},h('small',null,'📮 Картичка от пътя'),h('h3',null,'Поздрави от '+NT.place+'!'),
          h('p',null,'Тази част е минала.'+(nextName?' Следва: „'+nextName+'".':'')),
          h('button',{type:'button',class:'btn rose'},'Продължаваме!'))));
    ov.addEventListener('click',()=>ov.remove());document.body.append(ov);
  }
  function celebrate(wrap){
    const C=S.celeb;if(!C)return false;
    if(Date.now()-C.t>15*60*1000){delete S.celeb;return false}
    const li=[...wrap.querySelectorAll('li.pn')].find(x=>x.dataset.code===C.code);delete S.celeb;try{save()}catch(e){}
    if(!li)return false;
    try{li.scrollIntoView({block:'center'})}catch(e){}
    li.classList.add('justdone');confetti();
    if(li.dataset.last==='1')setTimeout(()=>postcard(li,wrap),1500);
    return true;
  }
  /* ---------- hook into the path view ---------- */
  panelLayer({
    pre(){if(S.tab!=='today'||!S.pathView){document.body.classList.remove('roadview');const s=document.querySelector('.rsky');if(s)s.remove()}},
    post(){
      try{
        const p=document.getElementById('panel');
        if(!(S.tab==='today'&&S.pathView&&p.querySelector('.pth'))){document.body.classList.remove('roadview');const s=document.querySelector('.rsky');if(s)s.remove();return}
        /* 6: distance instead of a lesson count */
        const ph=p.querySelector('.pthead');if(ph&&!ph.querySelector('.kmtop')){const sp=ph.querySelector('span');const m=sp&&/(\d+) от (\d+)/.exec(sp.textContent);
          if(m){const km=Math.round(KM*(1-(+m[1])/(+m[2])));sp.replaceWith(h('span',{class:'kmtop'},h('i',{class:'kmst'},h('b',null,String(km)),h('small',null,'км')),h('span',null,'до Лондон')))}}
        const go=()=>{if(!p.querySelector('.pth'))return;build(p)};
        requestAnimationFrame(()=>{go();
          const wrap=p.querySelector('.roadwrap');
          setTimeout(()=>{if(!wrap||!wrap.isConnected)return;go();const c=celebrate(wrap);setTimeout(()=>{if(wrap.isConnected)walk(wrap)},c?1300:500)},420)});
      }catch(e){console.error(e)}
    }
  });
  let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{const p=document.getElementById('panel');if(S.tab==='today'&&S.pathView&&p&&p.querySelector('.pth'))build(p)},220)});
  try{if(S.tab==='today')renderPanel()}catch(e){}
})();

;
/* ===== the words outside the old word bank are now in it (topics 24–27: Думи от Слушалня, Синоними и антоними, Словообразуване,
   Лъжливи приятели). When they are practised outside the word games – in the recordings, in Капани – they count for the word too:
   its strength and its place in Преговор, without counting the answer twice. ===== */
(function(){
  const low={};V.forEach(v=>{const k=v.en.toLowerCase();if(!low[k])low[k]=v.en});
  /* how a recording writes a word → the word in the bank */
  const ALIAS={"knocked":"knock","woke up":"wake up","burned":"burn","spilled":"spill","realised":"realise","was due to leave":"be due to","written down":"write down",
    "switched":"switch","the mail":"mail","pockets":"pocket","digits":"digit","olives":"olive","biases":"bias","athletes":"athlete","nomads":"nomad","strengths":"strength",
    "crumbs":"crumb","chores":"chore","notifications":"notification","mixed up":"mix up","refunded":"refund","blocking":"block","hoovering":"hoover","eating out":"eat out",
    "kick you out":"kick out","preserve (food)":"preserve","too (much)":"too much","a flat tire":"flat tyre","the side of the road":"side of the road","a new record":"new record",
    "a waste of time":"waste of time","a hankering for":"hankering for","gray":"grey","i noticed":"notice","has been delayed":"delay","belong to you":"belong","shelves":"shelf",
    "passengers":"passenger","discounts":"discount","miss your flight":"miss a flight","turn them off":"turn off","turned around":"turn around","snow storm":"snowstorm",
    "hot (food)":"hot","managed to":"manage"};
  Object.assign(ALIAS,{"found":"find","forgot":"forget","won":"win","broken":"break","faster":"fast","delayed":"delay"});
  const stem=w=>{const c=[];if(/ies$/.test(w))c.push(w.slice(0,-3)+'y');if(/ied$/.test(w))c.push(w.slice(0,-3)+'y');if(/es$/.test(w))c.push(w.slice(0,-2));if(/s$/.test(w))c.push(w.slice(0,-1));
    if(/ed$/.test(w))c.push(w.slice(0,-2),w.slice(0,-1),w.slice(0,-3));if(/ing$/.test(w))c.push(w.slice(0,-3),w.slice(0,-3)+'e',w.slice(0,-4));return c.find(x=>low[x])};
  const head=w=>{w=String(w||'').toLowerCase().trim();w=ALIAS[w]||w;return low[w]||(w.includes(' ')?null:low[stem(w)])||null};
  window.__vocabHead=head;
  window.__markWord=function(w,ok){
    const en=head(w);if(!en)return;
    try{S.w[en]=Math.max(-3,Math.min(5,(S.w[en]||0)+(ok?1:-1)));srMark(en,!!ok);save()}catch(e){}
  };
})();
;
/* ===== Долното меню: иконата на „Аз" е главата на Бай Ганьо (от рисунката на програмата, без анимация) ===== */
(function(){
  let ICON=null;
  function icon(){
    if(ICON!==null)return ICON;
    try{const doc=new DOMParser().parseFromString(window.__V25.baiSVG('happy',0),'image/svg+xml');const hd=doc.querySelector('.b-head');
      ICON=hd?'<svg class="bnbai" viewBox="16 6 88 100" aria-hidden="true">'+new XMLSerializer().serializeToString(hd).replace(/ xmlns="[^"]*"/g,'')+'</svg>':''}catch(e){ICON=''}
    return ICON;
  }
  function put(){try{const b=document.querySelector('.bnav button[aria-label="Аз"] .bi');if(b&&!b.querySelector('svg')){const s=icon();if(s)b.innerHTML=s}}catch(e){}}
  const _rt=renderTabs;
  renderTabs=function(){_rt.apply(this,arguments);put()};
  put();
})();
