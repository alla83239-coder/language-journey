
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
