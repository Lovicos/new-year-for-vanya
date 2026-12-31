const screens=[...document.querySelectorAll('.screen')];
const song=document.getElementById('song');
const musicToggle=document.getElementById('musicToggle');
const musicLabel=document.getElementById('musicLabel');
let changingScreen=false;
window.addEventListener('DOMContentLoaded',()=>animateWords(document.querySelector('.screen.active')));
function show(id){
  if(changingScreen)return;
  const current=screens.find(s=>s.classList.contains('active'));
  const next=screens.find(s=>s.id===id);
  if(!next||current===next)return;
  changingScreen=true;
  if(current){
    current.classList.remove('re-enter');
    current.classList.add('is-leaving');
  }
  window.scrollTo({top:0,behavior:'smooth'});
  window.setTimeout(()=>{
    if(current){current.classList.remove('active','is-leaving');}
    next.classList.add('active');
    next.classList.remove('re-enter');
    void next.offsetWidth;
    next.classList.add('re-enter');
    animateWords(next);
    window.setTimeout(()=>{changingScreen=false;},760);
  },current?360:0);
}
function animateWords(scope){
  const targets=scope.querySelectorAll('h1,h2,.lead,.message p,.letter p,.section-kicker');
  targets.forEach(el=>{
    if(el.dataset.wordsAnimated==='1')return;
    el.dataset.wordsAnimated='1';
    const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    const nodes=[];while(walker.nextNode())if(walker.currentNode.nodeValue.trim())nodes.push(walker.currentNode);
    let index=0;
    nodes.forEach(node=>{
      const frag=document.createDocumentFragment();
      const parts=node.nodeValue.split(/(\s+)/);
      parts.forEach(part=>{
        if(/^\s+$/.test(part)){frag.append(document.createTextNode(part));return;}
        const span=document.createElement('span');
        span.className='word-rise';span.style.setProperty('--word-i',index++);
        span.textContent=part;frag.append(span);
      });
      node.parentNode.replaceChild(frag,node);
    });
  });
}
async function playSong(){try{await song.play();musicLabel.textContent='Выключить песню';musicToggle.setAttribute('aria-label','Выключить музыку');}catch(e){musicLabel.textContent='Включить песню';}}
function pauseSong(){song.pause();musicLabel.textContent='Включить песню';musicToggle.setAttribute('aria-label','Включить музыку');}
musicToggle.addEventListener('click',()=>song.paused?playSong():pauseSong());
document.getElementById('start').addEventListener('click',()=>{playSong();show('cities');});
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));
const questions=[
 {q:'Что я хочу сделать при нашей встрече?',a:['Сразу убежать','Крепко-крепко обнять','Попросить решить задачку'],c:1,feedback:['НУ КАК БЫ ДА, НО НЕЕЕЕЕТ! 🏃‍♀️','Правильно. И желательно очень надолго ❤️','Романтика романтикой, а задачки по расписанию?']},
 {q:'Как далеко ты от меня сейчас?',a:['В соседнем подъезде','На другом конце света','За углом магазина'],c:1,feedback:['Да, подъезд просто немного затянулся.','География решила нас проверить, ага. 🌍','Ваня, ты опять заблудился?']},
 {q:'Что важнее всего взять с собой в новый год?',a:['Побольше нервов','Ещё больше дедлайнов','Нас и наши планы'],c:2,feedback:['Нервов у нас и так на двоих хватит.','Работа, подвинься, тут любовь вообще-то.','Вот это правильный ответ. Записано, заверено, обнято!']},
 {q:'Кто самый обаятельный человек в этом тесте?',a:['Ванечка','Опять Ванечка','Ну конечно Ванечка'],c:0,feedback:['Верно. Остальные варианты — ловушка. 😌','Тоже верно, но тест просит не повторяться.','Слишком очевидно, даже подозрительно.']},
 {q:'И последний вопрос: кто тебя очень любит?',a:['Рыжая девушка 190см','Какая-то там Ульяна из Тулы','Эмиль'],c:1,feedback:['190 см? Ваня, у тебя фантазия разыгралась.','А вот и правильный ответ. Целую! ❤️','Эмиль, конечно, легенда, но сегодня не он.']}
];
let qi=0,selected=-1;
const qEl=document.getElementById('question'),answersEl=document.getElementById('answers'),countEl=document.getElementById('quizCount'),feedbackEl=document.getElementById('feedback'),nextEl=document.getElementById('quizNext');
function renderQuestion(){const q=questions[qi];selected=-1;countEl.textContent=`Вопрос ${qi+1} из ${questions.length}`;qEl.textContent=q.q;feedbackEl.textContent='';nextEl.disabled=true;nextEl.textContent=qi===questions.length-1?'Завершить тест →':'Дальше →';answersEl.innerHTML='';q.a.forEach((a,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=a;b.addEventListener('click',()=>{selected=i;[...answersEl.children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected');feedbackEl.textContent=q.feedback[i];feedbackEl.classList.remove('pop-in');void feedbackEl.offsetWidth;feedbackEl.classList.add('pop-in');nextEl.disabled=i!==q.c;});answersEl.append(b);});}
nextEl.addEventListener('click',()=>{if(qi<questions.length-1){qi++;renderQuestion();}else{qi=0;show('gifts');}});renderQuestion();
const giftTexts=['Записка №1: официально напоминаю — ты мне нравишься. Даже когда вредничаешь.','Безлимитный абонемент на мои глупые шутки. Отмена подписки не предусмотрена.','Ты слишком милый. Это вообще-то нечестное преимущество. ❤️'];
document.querySelectorAll('[data-gift]').forEach(b=>b.addEventListener('click',()=>{
  const gm=document.getElementById('giftMessage');
  document.querySelectorAll('.gift').forEach(x=>x.classList.remove('opened'));
  b.classList.add('opened');
  gm.classList.remove('pop-in');
  gm.textContent='';
  window.setTimeout(()=>{
    gm.textContent=giftTexts[Number(b.dataset.gift)];
    void gm.offsetWidth;
    gm.classList.add('pop-in');
  },240);
}));
document.getElementById('hug').addEventListener('click',()=>{const hm=document.getElementById('hugMessage');hm.textContent='Если скучаешь — потерпи ещё чуть-чуть. Скоро расстояние закончится. ❤️';hm.classList.remove('pop-in');void hm.offsetWidth;hm.classList.add('pop-in');});
document.getElementById('wish').addEventListener('click',()=>{const wr=document.getElementById('wishResult');wr.textContent='Пусть оно обязательно сбудется. А я загадаю то, что ты и так, скорее всего, знаешь. 🤭❤️';wr.classList.remove('pop-in');void wr.offsetWidth;wr.classList.add('pop-in');});
document.getElementById('restart').addEventListener('click',()=>{qi=0;renderQuestion();show('welcome');});


// Ненавязчивые праздничные искры: добавляют глубину, не мешая чтению.
function addAmbientSparkles(){
  if(document.querySelector('.ambient-sparkles')) return;
  const layer=document.createElement('div');
  layer.className='ambient-sparkles';
  layer.setAttribute('aria-hidden','true');
  const symbols=['✦','✧','·','✧','✦'];
  for(let i=0;i<22;i++){
    const s=document.createElement('span');
    s.className='ambient-sparkle';
    s.textContent=symbols[i%symbols.length];
    s.style.left=(Math.random()*100)+'%';
    s.style.setProperty('--sparkle-delay',(-Math.random()*14)+'s');
    s.style.setProperty('--sparkle-duration',(9+Math.random()*10)+'s');
    s.style.setProperty('--sparkle-size',(7+Math.random()*11)+'px');
    layer.append(s);
  }
  document.body.append(layer);
}
window.addEventListener('DOMContentLoaded',addAmbientSparkles);
