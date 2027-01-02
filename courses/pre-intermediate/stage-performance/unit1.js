
  const QUIZ = [
    {q:"1 I'm ___ on football. I'm in the college team.", o:["keen","anxious","ashamed"], a:0},
    {q:"2 They're ___ of their daughter. She has won a theatre award.", o:["fed up","proud","afraid"], a:1},
    {q:"3 Where can I buy a ___ for tonight's show?", o:["curtain call","ticket desk","box ticket"], a:1},
    {q:"4 Sorry — I ___ for the read-through. I thought it started at 7.30 p.m.", o:["did my best","made a mistake","made a difference"], a:1},
    {q:"5 It's difficult to ___ your first year at a drama academy.", o:["get on","get through","get away"], a:1},
    {q:"6 Hurry up! ___ the bus. It's leaving in a minute.", o:["Get on","Get off","Get through"], a:0},
    {q:"7 Right now, the volunteers ___ the scenery for the festival.", o:["build","are building","builds"], a:1},
    {q:"8 What ___ you ___ after classes?", o:["do / do","are / doing","does / do"], a:0},
    {q:"9 I love this city. — <i>love</i> здесь:", o:["present continuous — действие сейчас","present simple — состояние (state verb)","future plan"], a:1},
    {q:"10 Yesterday I saw ___ actor near the theatre. ___ actor looked familiar.", o:["the / A","a / The","a / A"], a:1},
    {q:"11 ___ traditions are important for our company.", o:["The","A","–"], a:2},
    {q:"12 My host family is great, ___ they have very different customs.", o:["nothing like","unlike","different from"], a:1}
  ];
  const zone = document.getElementById('quizzone');
  QUIZ.forEach((item, i)=>{
    const d=document.createElement('div'); d.className='q'; d.dataset.a=item.a;
    const stem=document.createElement('div'); stem.className='stem'; stem.innerHTML=item.q;
    const ul=document.createElement('ul'); ul.className='mc';
    item.o.forEach((t,k)=>{
      const li=document.createElement('li'); li.className='opt'; li.dataset.k=k; li.textContent=t;
      li.addEventListener('click',()=>{ if(d.classList.contains('locked'))return;
        ul.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel')); li.classList.add('sel');});
      ul.appendChild(li);
    });
    d.appendChild(stem); d.appendChild(ul); zone.appendChild(d);
  });
  document.getElementById('quizcheck').addEventListener('click',()=>{
    let ok=0; zone.querySelectorAll('.q').forEach(q=>{
      q.classList.add('locked');
      const sel=q.querySelector('.opt.sel'), right=q.querySelector('.opt[data-k="'+q.dataset.a+'"]');
      if(sel){ if(sel.dataset.k===q.dataset.a){ok++; sel.classList.add('right');} else {sel.classList.add('wrong'); right.classList.add('right');} }
      else right.classList.add('right');
    });
    const n=QUIZ.length, res=document.getElementById('quizresult');
    let mark = ok>=n*0.8 ? 'Excellent!' : ok>=n*0.6 ? 'Good job!' : 'Keep practising!';
    res.textContent = ok+' из '+n+' · '+mark;
    if(ok===n) markDone('review-quiz');
  });
  
document.querySelectorAll('.deck .card').forEach(card=>{card.setAttribute('role','button');card.setAttribute('tabindex','0');const flip=()=>card.classList.toggle('flip');card.addEventListener('click',flip);card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}})});
document.querySelectorAll('[data-local-audio]').forEach(input=>input.addEventListener('change',()=>{const file=input.files?.[0];if(!file)return;const p=input.parentElement.querySelector('audio');p.src=URL.createObjectURL(file);p.hidden=false;p.load()}));
document.querySelectorAll('[data-local-video]').forEach(input=>input.addEventListener('change',()=>{const file=input.files?.[0];if(!file)return;const p=input.parentElement.querySelector('video');p.src=URL.createObjectURL(file);p.hidden=false;p.load()}));
document.getElementById('gsCheck')?.addEventListener('click',()=>{const keys=['community','environment','respect'],fields=[...document.querySelectorAll('[data-gs]')];let n=0;fields.forEach((f,i)=>{const ok=f.value===keys[i];f.style.borderColor=ok?'#2e7d5b':'#b3402e';if(ok)n++});const o=document.getElementById('gsFeedback');o.textContent=n+' / 3 correct';o.className='feedback '+(n===3?'ok':'bad')});

/* Local licensed video selection for both Insight videos. */
function bindVideoPicker(pickerId, playerId){
  const picker=document.getElementById(pickerId);
  const player=document.getElementById(playerId);
  if(!picker||!player)return;
  let previousUrl=null;
  picker.addEventListener('change',()=>{
    const file=picker.files&&picker.files[0];
    if(!file)return;
    if(previousUrl)URL.revokeObjectURL(previousUrl);
    previousUrl=URL.createObjectURL(file);
    player.src=previousUrl;
    player.load();
    player.play().catch(()=>{});
  });
}
bindVideoPicker('docPicker','docPlayer');
bindVideoPicker('gsPicker','gsPlayer');

/* Course navigation and progress */
(()=>{
 const screens=[...document.querySelectorAll('.screen')];
 const links=[...document.querySelectorAll('.side nav a[data-sec]')];
 const prev=document.getElementById('navprev'),next=document.getElementById('navnext');
 const crumb=document.getElementById('crumb'),bar=document.querySelector('#pbar i'),num=document.getElementById('pnum');
 let index=0;
 const names={intro:'Старт',s1a:'1A · Чтение и лексика',s1b:'1B · Грамматика',listen:'Listening Lab',s1c:'1C · Лексика и речь',s1d:'1D · Культура и грамматика',s1e:'1E · Письмо',global1:'Global Skills',global:'Global Skills · расширение',watch:'Video',rev:'Review',extra:'Vocabulary extra'};
 function render(i){
  index=Math.max(0,Math.min(screens.length-1,i));
  screens.forEach((el,n)=>{el.classList.toggle('active',n===index);el.hidden=false;});
  const sec=screens[index]?.dataset.sec||'intro';
  links.forEach(a=>{a.classList.toggle('active',a.dataset.sec===sec);const dot=a.querySelector('.dot');if(dot)dot.classList.toggle('done',localStorage.getItem('stage-unit1-done:'+a.dataset.sec)==='1')});
  if(crumb)crumb.textContent=names[sec]||sec;
  if(bar)bar.style.width=((index+1)/screens.length*100)+'%';
  if(num)num.textContent=(index+1)+' из '+screens.length;
  if(prev)prev.disabled=index===0;
  if(next)next.textContent=index===screens.length-1?'В начало ↺':'Вперёд →';
  window.scrollTo({top:0,behavior:'smooth'});
 }
 links.forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const n=screens.findIndex(x=>x.dataset.sec===a.dataset.sec);if(n>=0)render(n)}));
 prev?.addEventListener('click',()=>render(index-1));
 next?.addEventListener('click',()=>render(index===screens.length-1?0:index+1));
 document.addEventListener('keydown',e=>{if(['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName))return;if(e.key==='ArrowRight')render(index+1);if(e.key==='ArrowLeft')render(index-1)});
 window.markDone=(id)=>{localStorage.setItem('stage-unit1-done:'+id,'1');const sec=screens[index]?.dataset.sec;if(sec)localStorage.setItem('stage-unit1-done:'+sec,'1');render(index)};
 render(0);
})();

/* Exercise interactions: MCQ, gap-fill, matching and word-order questions */
document.querySelectorAll('.ex[data-type="mc"] .q .opt, .ex:not([data-type]) .q .opt').forEach(opt=>opt.addEventListener('click',()=>{
 const q=opt.closest('.q');if(!q||q.classList.contains('locked'))return;
 q.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel'));opt.classList.add('sel');
}));
document.querySelectorAll('.ex .check').forEach(btn=>btn.addEventListener('click',()=>{
 const box=btn.closest('.ex');if(!box)return;
 let score=0,total=0;
 box.querySelectorAll('input.fill[data-a]').forEach(input=>{
  total++;const accepted=(input.dataset.a||'').split('|').map(x=>x.trim().toLowerCase().replace(/[.!?]+$/,''));
  const answer=input.value.trim().toLowerCase().replace(/[.!?]+$/,'');
  const ok=accepted.includes(answer);input.classList.toggle('correct',ok);input.classList.toggle('incorrect',!ok);if(ok)score++;
 });
 box.querySelectorAll('.q[data-a]').forEach(q=>{
  total++;const chosen=q.querySelector('.opt.sel');const correct=q.dataset.a.trim().toLowerCase();
  const ok=!!chosen&&(chosen.dataset.k||'').trim().toLowerCase()===correct;
  q.querySelectorAll('.opt').forEach(x=>{x.classList.remove('right','wrong');if((x.dataset.k||'').trim().toLowerCase()===correct)x.classList.add('right')});
  if(chosen&&!ok)chosen.classList.add('wrong');if(ok)score++;
 });
 let result=box.querySelector('.exercise-result');if(!result){result=document.createElement('p');result.className='exercise-result feedback';btn.insertAdjacentElement('afterend',result)}
 result.textContent=total?score+' / '+total+' correct': 'Выберите ответы или заполните пропуски.';result.className='exercise-result feedback '+(total&&score===total?'ok':'bad');
 if(total&&score===total)window.markDone(box.id||('exercise-'+Math.random().toString(36).slice(2)));
}));
document.querySelectorAll('.ex .hintbtn').forEach(btn=>btn.addEventListener('click',()=>{const reveal=btn.parentElement.querySelector('.reveal');if(reveal)reveal.style.display=reveal.style.display==='block'?'none':'block'}));
document.querySelectorAll('.ex .again').forEach(btn=>btn.addEventListener('click',()=>{const box=btn.closest('.ex');box.querySelectorAll('input.fill').forEach(x=>{x.value='';x.classList.remove('correct','incorrect')});box.querySelectorAll('.opt').forEach(x=>x.classList.remove('sel','right','wrong'));const result=box.querySelector('.exercise-result');if(result)result.remove()}));
document.querySelectorAll('.ex[data-type="match"]').forEach(box=>{
 let selected=null;
 const columns=[...box.querySelectorAll('.matchwrap > .col')];
 box.querySelectorAll('.chip[data-p]').forEach(chip=>chip.addEventListener('click',()=>{
  if(chip.classList.contains('right'))return;
  if(!selected){selected=chip;chip.classList.add('sel');return}
  if(selected===chip){chip.classList.remove('sel');selected=null;return}
  const left=columns[0]?.contains(selected)?selected:chip;
  const right=columns[1]?.contains(chip)?chip:selected;
  if(columns.length<2||!columns[0].contains(left)||!columns[1].contains(right)){
   selected.classList.remove('sel');selected=chip;chip.classList.add('sel');return;
  }
  if(left.dataset.p===right.dataset.p){left.classList.remove('sel');left.classList.add('right');right.classList.add('right');}
  else{left.classList.remove('sel');right.classList.add('wrong');setTimeout(()=>right.classList.remove('wrong'),650)}
  selected=null;
 }));
});
document.querySelectorAll('.builditem').forEach(item=>{
 const zone=item.querySelector('.answerzone'),pool=item.querySelector('.wordpool'),status=item.querySelector('.bstat');
 pool?.querySelectorAll('.chip').forEach(chip=>chip.addEventListener('click',()=>{
  const token=document.createElement('button');token.type='button';token.className='chip chosen';token.textContent=chip.textContent;token.addEventListener('click',()=>token.remove());zone.append(token);
 }));
 item.querySelector('.bclear')?.addEventListener('click',()=>{zone.innerHTML='';if(status)status.textContent=''});
 item.querySelector('.bcheck')?.addEventListener('click',()=>{
  const answer=[...zone.querySelectorAll('.chosen')].map(x=>x.textContent.trim()).join(' ').toLowerCase().replace(/[?!.,]+$/,'');
  const expected=(item.dataset.q||'').toLowerCase().replace(/[?!.,]+$/,'');
  const alternatives=(item.dataset.alt||'').split('|').map(x=>x.trim().toLowerCase());
  const ok=answer===expected||alternatives.includes(answer);
  if(status){status.textContent=ok?'✓ Correct':'Проверь порядок слов';status.className='bstat '+(ok?'ok':'bad')}
  if(ok)window.markDone('question-builder');
 });
});
