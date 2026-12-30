const screens=[...document.querySelectorAll('.screen')];
const song=document.getElementById('song');
const musicToggle=document.getElementById('musicToggle');
const musicLabel=document.getElementById('musicLabel');
function show(id){screens.forEach(s=>s.classList.toggle('active',s.id===id));window.scrollTo({top:0,behavior:'smooth'});}
async function playSong(){try{await song.play();musicLabel.textContent='Выключить песню';musicToggle.setAttribute('aria-label','Выключить музыку');}catch(e){musicLabel.textContent='Включить песню';}}
function pauseSong(){song.pause();musicLabel.textContent='Включить песню';musicToggle.setAttribute('aria-label','Включить музыку');}
musicToggle.addEventListener('click',()=>song.paused?playSong():pauseSong());
document.getElementById('start').addEventListener('click',()=>{playSong();show('cities');});
document.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.next)));

const questions=[
 {q:'Что я хочу сделать при нашей встрече?',a:['Сразу убежать','Крепко-крепко обнять','Попросить решить задачку'],c:1,ok:'Да! И желательно очень надолго ❤️'},
 {q:'Как далеко ты от меня сейчас?',a:['В соседнем подъезде','На другом конце света','За углом магазина'],c:1,ok:'И всё равно умудряешься быть рядом.'},
 {q:'Что важнее всего взять с собой в новый год?',a:['Побольше нервов','Ещё больше дедлайнов','Нас и наши планы'],c:2,ok:'Вот это правильный ответ!'},
 {q:'Кто самый обаятельный человек в этом тесте?',a:['Ванечка','Опять Ванечка','Ну конечно Ванечка'],c:0,ok:'Все варианты правильные, но засчитаем первый 😌'},
 {q:'И последний вопрос: кто тебя очень любит?',a:['Случайный прохожий','Ульяна','Кот из интернета'],c:1,ok:'И это даже не обсуждается. ❤️'}
];
let qi=0,selected=-1;
const qEl=document.getElementById('question'),answersEl=document.getElementById('answers'),countEl=document.getElementById('quizCount'),feedbackEl=document.getElementById('feedback'),nextEl=document.getElementById('quizNext');
function renderQuestion(){const q=questions[qi];selected=-1;countEl.textContent=`Вопрос ${qi+1} из ${questions.length}`;qEl.textContent=q.q;feedbackEl.textContent='';nextEl.disabled=true;nextEl.textContent=qi===questions.length-1?'Завершить тест →':'Дальше →';answersEl.innerHTML='';q.a.forEach((a,i)=>{const b=document.createElement('button');b.className='answer';b.textContent=a;b.addEventListener('click',()=>{selected=i;[...answersEl.children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected');feedbackEl.textContent=i===q.c?q.ok:'Попробуй ещё раз, любимый 😉';nextEl.disabled=i!==q.c;});answersEl.append(b);});}
nextEl.addEventListener('click',()=>{if(qi<questions.length-1){qi++;renderQuestion();}else{qi=0;show('gifts');}});renderQuestion();
const giftTexts=['Подарок №1: миллион виртуальных обнимашек. Можно обменять на настоящие при встрече.','Подарок №2: безлимитный абонемент на мои глупые шутки. Отмена подписки не предусмотрена.','Подарок №3: обещание, что я буду продолжать выбирать тебя — даже если ты опять будешь вредничать.'];
document.querySelectorAll('[data-gift]').forEach(b=>b.addEventListener('click',()=>{document.getElementById('giftMessage').textContent=giftTexts[Number(b.dataset.gift)];document.querySelectorAll('.gift').forEach(x=>x.classList.remove('opened'));b.classList.add('opened');}));
document.getElementById('hug').addEventListener('click',()=>{document.getElementById('hugMessage').textContent='Я рядом. Даже если сейчас между нами целая карта мира. Обнимаю тебя крепко-крепко. ❤️';});
document.getElementById('wish').addEventListener('click',()=>{document.getElementById('wishResult').textContent='Пусть оно обязательно сбудется. А я загадаю, чтобы мы скорее встретились. ✨';});
document.getElementById('restart').addEventListener('click',()=>{qi=0;renderQuestion();show('welcome');});
