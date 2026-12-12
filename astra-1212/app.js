const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], img=(n,alt='',more='')=>'<img width="'+sizes[n][0]+'" height="'+sizes[n][1]+'" alt="'+alt.replaceAll('"','&quot;')+'"  src="assets/'+n+'.webp" '+more+'>'
const icons={
arr:'M4 12h16m-7-7 7 7-7 7',out:'M5 19 19 5M6 5h13v13',left:'M20 12H4m7-7-7 7 7 7',
pin:'M12 22S4.5 15 4.5 9.5a7.5 7.5 0 1 1 15 0C19.5 15 12 22 12 22ZM15 9.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
glass:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
plus:'M4 12h16M12 4v16',minus:'M4 12h16',close:'M5 5l14 14M5 19 19 5',down:'M5 9l7 7 7-7',
menu:'M3 7h18M3 12h18M3 17h18',tel:'M4 3h4l2 5-3 3q2 4 6 6l3-3 5 2v4C12 24 0 12 4 3Z',
check:'M3 12l6 6L21 5',copy:'M8 8h13v13H8zM15 5V3H3v12h2',
layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5'}
const ic=(k)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>'
const link=(text,action,cl='',title='')=>'<button type="button" class="'+cl+'" data-do="'+action+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+text+'</button>'
const phone='<a class="phone" href="tel:+79911501001">+7 991 150-10-01</a>'
const names=['Праздник на картинке','Подбор по событию','Витрина проката','Гонка команд','Люди в кадре','В центре события']
let v=Math.min(6,Math.max(1,parseInt(new URLSearchParams(location.search).get('v'))||1)), slide=0, filter=0, mode=0, opened=false
const standalone=location.pathname.endsWith('/katalist.html'), identity=location.pathname.endsWith('/logos.html')
if(standalone)v=4

const money=n=>n.toLocaleString('ru-RU')+' ₽', read=(k,d)=>{try{return JSON.parse(localStorage['astra5'+k])??d}catch{return d}}, save=(k,o)=>{try{localStorage['astra5'+k]=JSON.stringify(o)}catch{}}
let cart=read('cart',{}),fav=read('fav',[]),hidden=read('hide',[]), tid
function note(t){const a=$('#toast');(modal.open?modal:document.body).append(a);a.textContent=t;a.className='seen';clearTimeout(tid);tid=setTimeout(()=>a.className='',2300)}
function switcher(){if(standalone||identity)return;
$('#switcher').innerHTML=(opened?'<div class="choices"><a class="overview" href="compare/">Сравнить все варианты ↗</a><a href="logos.html" class="overview">Логотипы проката ↗</a>'+[0,3].map(n=>'<strong>'+(n?'Каталист':'Прокат Столица')+'</strong>'+names.slice(n,n+3).map((t,j)=>{let i=n+j+1;return hidden.includes(i)?'':'<div>'+link(i+' · '+t,'v:'+i,i===v?'active':'')+link(ic('close'),'hide:'+i,'','Скрыть вариант '+i)+'</div>'}).join('')).join('')+(hidden.length?link('Вернуть скрытые','restore'):'')+link(ic('copy')+'Утвердить № '+v,'approve','approve','Скопировать решение')+'</div>':'')+'<div class="bar">'+(v<4?'<a class="brandpick" href="logos.html">Логотипы</a>':'<a class="brandpick" href="katalist.html">Страница</a>')+link(ic('left'),'prev','','Предыдущий вариант')+link((opened?ic('close'):ic('layers'))+'Макет '+v+' / 6','switch')+link(ic('arr'),'next','','Следующий вариант')+'</div>'}
function change(i){v=i;opened=false;slide=filter=mode=0;history.replaceState(null,'','?v='+v);render();window.scrollTo(0,0)}
const modal=$('dialog')
function show(t,content,wide=false){document.body.append($('#toast'));
modal.className=wide?'wide':'';$('#sheet').innerHTML='<div class="mtop"><h2 id="modalName">'+t+'</h2>'+link(ic('close'),'close','round','Закрыть')+'</div>'+content
if(!modal.open)modal.showModal(); modal.scrollTop=0}








const sum=o=>Object.entries(o).reduce((a,[id,n])=>a+goods[id][1]*n,0)
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0)
function cartLabel(){return ic('bag')+'<span>Смета</span><b>'+count()+'</b>'}
const root5='https://maria177777773.github.io/previews/prokat-v5-2026-12-01/'
const cats=sections.map(x=>x[0])
const jump=(path,t,cl='')=>'<a class="'+cl+'" target="_blank" rel="noopener" href="'+root5+path+'">'+t+'</a>'
const logonames=['Исходное колесо','Колесо обозрения','Шатёр с флагом','Буква П','Карусель','Коробка с праздником']
let mark=+(new URLSearchParams(location.search).get('logo')||read('mark',1))
if(!Number.isInteger(mark)||mark>5||mark<0)mark=1
const wordmark=n=>'<img class="wordmark" alt="Прокат Столица" src="assets/l'+n+'.svg">'
const logo=()=>'<a href="#top" class="logo">'+wordmark(mark)+'</a>'
const head=(t,a='')=>'<div class="head"><h2>'+t+'</h2>'+a+'</div>'
const rentNav='<a href="#sets">Готовые наборы</a>'+jump('prazdniki/','Праздники')+jump('brending/','Брендинг')+jump('ploshchadki/','Площадки')+'<a href="#about">О нас</a>'
const ctas='<div class="actions"><a href="#sets" class="btn red">Готовые наборы '+ic('arr')+'</a>'+link('Собрать самому','catalog','btn white')+'</div>'
const choices=[0,7,14,20,25,31,37]
const pins={0:[[1,46,34],[3,68,46],[6,33,73]],7:[[45,50,21],[27,22,72],[47,34,55]],14:[[76,16,44],[78,52,21],[81,86,33]],20:[[78,44,15],[108,51,50],[107,31,82]],25:[[122,47,24],[123,85,38],[6,44,76]],31:[[120,50,26],[135,15,37],[134,77,82]],37:[[81,49,26],[49,47,60],[59,72,26]]}
const productPic=(id,attr='')=>goods[id][3]?img(goods[id][3],'',attr):'<span class="placeholder '+(attr.includes('detail')?'detail':'')+'">'+ic('bag')+' '+(goods[id][5]||'Прокат')+'</span>'
function dots(data){return data.map(([i,x,y])=>`<div class="spot ${x>62?'toLeft':x<38?'toRight':''} ${y<40?'toBottom':''}" style="left:${x}%;top:${y}%"><button data-do="item:${i}" aria-label="${goods[i][0].replaceAll('"','&quot;')}, ${money(goods[i][1])}">${ic('plus')}<span>${goods[i][0]}<b>от ${money(goods[i][1])}</b></span></button></div>`).join('')}
function rentalHeader(){return `<header class="wrap" id="top"><nav>${logo()}${link(ic('grid')+'Каталог','catalog','btn black catalog')}${rentNav}${link(ic('glass'),'search','favorite find','Поиск')}${link(ic('heart'),'fav','favorite','Избранное')}${link(cartLabel(),'cart','bag','Открыть смету')}${link(ic('menu'),'menu','mobile','Меню')}</nav></header>`}
const chooseForm=()=>`<div class="form"><h2>Что устроим?</h2><p>Найдём подходящий набор</p><label>Событие<select id="occasion">${choices.map((i,n)=>'<option value="'+n+'">'+sets[i][6]+'</option>').join('')}</select></label><div class="fields"><label>Гостей<input type="number" id="amount" min="1" value="30"></label><label>Дата<input type="date" id="when"></label></div>${link('Подобрать набор '+ic('arr'),'suggest','btn black')}</div>`
function rentalHero(){
if(v===2)return `<div class="editorial"><div class="poster" style="--photo:url(assets/set3.webp)"><h1>Новый год<br>для всей<br>команды</h1>${link('Посмотреть набор '+ic('arr'),'kit:3','btn white')}</div>${chooseForm()}</div>`
if(v===3)return `<div class="finder"><h1>Соберите праздник<br><em>в одной корзине</em></h1><p>Прокат оборудования в Москве и области. От мебели до целой сцены.</p>${link(ic('glass')+'Поиск по каталогу','search','search')}<a href="#sets">Или выбрать готовый набор ${ic('arr')}</a></div>`
return `<div class="party"><div class="pitch"><h1>Всё для <br>праздника<br><em>напрокат</em></h1><p>От пары стульев до целого фестиваля. <br>Выберите готовый набор или соберите свой.</p>${ctas}</div><div class="tent">${img('tent','Шатёр с баром, мебелью, звуком и попкорном','fetchpriority="high"')}${dots([[313,38,27],[371,9,52],[239,24,80],[128,56,59]])}</div></div>`}
const groups=()=>'<div class="categories">'+[0,1,5,9,13,3,4,7,8,2,6,12,10,11,14,15].map(i=>link(img('c'+i)+'<div>'+cats[i]+'<small>'+sections[i][1]+'</small></div>','cat:'+i)).join('')+'</div>'
const kitGrid=()=>sets.map(([t,photo,o,desc,j,g,kind],i)=>{if(mode===0?!choices.slice(0,6).includes(i):j!==mode-1)return ''
return `<article class="bundle"><div class="kitpic"><button data-do="kit:${i}">${img(photo,t,'loading="lazy"')}</button>${dots(pins[i]||[])}</div><h3>${t}</h3><p>${kind} · ${desc}</p><div><b>${money(sum(o))}</b>${link('Состав '+ic('arr'),'kit:'+i,'btn')}</div></article>`}).join('')
const optionBar=()=>'<div class="chips">'+['Подборка',...choices.map(i=>sets[i][6])].map((t,i)=>link(t,'group:'+i,mode===i?'on':'')).join('')+'</div><div class="cards">'+kitGrid()+'</div>'
const faq=()=>'<div class="questions">'+[['Как собрать заказ?','Выберите набор или добавьте отдельные позиции. В смете можно поменять количество и скопировать список для менеджера.'],['Можно ли добавить свой логотип?','Да, оформим шатёр, фотозону или стенд в цветах компании. '+jump('brending/','Варианты брендинга ↗')],['Что входит в стоимость?','Смета показывает начальную стоимость аренды. Наличие на дату, срок, доставку и монтаж согласует менеджер. Точный состав указан в наборе.'],['Как выбрать площадку?','Сориентируйтесь по числу гостей, бюджету и району. '+jump('ploshchadki/','Посмотреть площадки ↗')]].map(([q,a])=>'<details><summary>'+q+ic('plus')+'</summary><p>'+a+'</p></details>').join('')+'</div>'
function rental(){
const catsBlock='<section id="catalogue">'+head('Каталог проката',link(ic('glass')+'Поиск по каталогу','search','text'))+groups()+'</section>'
const setBlock='<section id="sets">'+head('Готовые наборы',link('Моя смета '+ic('bag'),'cart','text'))+'<p>Цена за сутки. Нажмите на плюс, чтобы посмотреть отдельный предмет.</p><div id="options">'+optionBar()+'</div></section>'
const items='<section>'+head('Берут по отдельности',link('В каталог '+ic('arr'),'catalog','text'))+'<div class="products">'+[253,214,296,57].map(product).join('')+'</div></section>'
const detail='<section>'+head('Всё для мероприятия')+'<div class="extras">'+[['brending/','Брендинг','Логотип на шатре, стенде или фотозоне','c9'],['ploshchadki/','Площадки','Подбор по району, бюджету и гостям','set25'],['personal/','Команда','Ведущие, диджеи, фотографы и официанты','staff1']].map(([u,t,desc,n])=>jump(u,img(n,'','loading="lazy"')+'<h3>'+t+' '+ic('out')+'</h3><p>'+desc+'</p>')).join('')+'</div></section>'
const end='<section class="service" id="about">'+img('manager','Ирек Мансуров','loading="lazy"')+'<div><h2>Прокат Столица</h2><p>Больше 3 000 позиций для мероприятий в Москве и области. Соберём заказ, привезём оборудование и смонтируем его на площадке.</p><b>Ирек Мансуров</b><p>Руководитель «Прокат Столица»</p>'+jump('#kontrol','Связаться с руководителем '+ic('out'),'btn black')+'</div></section><section id="help">'+head('Как заказать')+faq()+'</section><footer>'+logo()+jump('prazdniki/','Праздники')+jump('brending/','Брендинг')+link('Моя смета','cart','btn black')+'</footer>'
return rentalHeader()+'<div class="wrap">'+rentalHero()+'<div class="perks"><span>Москва и область</span><span>Больше 3 000 позиций</span><span>Брендинг под ваш логотип</span><span>Гарантия лучшей цены</span></div>'+(v===3?catsBlock+items+setBlock:setBlock+catsBlock+items)+detail+end+'</div>'}
function logoview(){
return '<div class="wrap brandbook" id="top"><h1>Прокат Столица</h1><p>Пять новых логотипов и нынешний для сравнения. Примерьте любой на главной.</p><div class="logogrid">'+[1,2,3,4,5,0].map(i=>'<article><div class="proof">'+wordmark(i)+'</div><h3>'+(i?'0'+i+' · ':'Сейчас · ')+logonames[i]+'</h3><div>'+link('На сайт '+ic('arr'),'apply:'+i,'btn black')+'<a href="assets/l'+i+'.svg" download="prokat-'+i+'.svg">Скачать SVG</a></div></article>').join('')+'</div></div>'}











function product(id){let [t,p]=goods[id];return `<article class="product"><button class="pic" data-do="item:${id}">${productPic(id,'loading="lazy"')}</button>${link(ic('heart'),'like:'+id,'like '+(fav.includes(+id)?'liked':''),'Избранное')}<h3>${t}</h3><div><b>от ${money(p)}</b>${link(ic('plus'),'add:'+id,'round black','В смету')}</div></article>`}





function catalog(c=-1,faves=false,focus=false){
show(faves?'Избранное':c>=0?cats[c]:'Каталог','<input id="query" type="search" autocomplete="off" placeholder="Например, шатёр или кресло" aria-label="Найти товар"><div class="chips">'+['Все',...cats].map((t,i)=>link(t,'cat:'+(i-1),i-1===c&&!faves?'on':'')).join('')+'</div><div class="products" id="results"></div><div id="more"></div><div class="dock">'+link('Смета · '+money(sum(cart)),'cart','btn black tally')+'</div>',true)
const clean=s=>s.toLowerCase().replaceAll('ё','е').trim()
function find(limit=24){let q=clean($('#query').value);let ids=Object.keys(goods).filter(id=>(!faves||fav.includes(+id))&&(c<0||goods[id][2]===c)&&q.split(/ +/).every(t=>clean(goods[id][0]+' '+goods[id][5]).includes(t))).sort((a,b)=>Number(!!goods[b][3])-Number(!!goods[a][3]));$('#results').innerHTML=ids.slice(0,limit).map(product).join('')||'<p class="empty">'+(faves&&!fav.length?'Здесь появятся товары, отмеченные сердечком.':'Попробуйте другое название или раздел.')+'</p>';$('#more').innerHTML=ids.length>limit?'<button class="btn full">Показать ещё · '+(ids.length-limit)+'</button>':'';if($('#more button'))$('#more button').onclick=()=>find(limit+24)}
find();$('#query').oninput=()=>find();if(focus)$('#query').focus()}
const notice='<p class="small">Цены ориентировочные. Наличие, срок аренды, доставку и монтаж уточнит менеджер.</p>'
function list(o,edit=false){return Object.entries(o).map(([id,n])=>`<div class="line">${productPic(id)}<span>${goods[id][0]}<small>${money(goods[id][1])} × ${n}</small></span>${edit?'<div class="qty">'+link(ic('minus'),'less:'+id,'','Уменьшить')+n+link(ic('plus'),'more:'+id,'','Увеличить')+'</div>':''}<b>${money(n*goods[id][1])}</b></div>`).join('')}
const total=o=>'<div class="total">Итого от <b>'+money(sum(o))+'</b></div>'+notice
let date=''
function kit(i){let [t,photo,o,desc]=sets[i];show(t,img(photo,t,'class="banner"')+'<p>'+desc+(date?' · '+date:'')+'</p>'+list(o)+total(o)+link('Добавить набор в смету '+ic('plus'),'append:'+i,'btn black full'))}
function sync(){save('cart',cart);$('.bag').innerHTML=cartLabel();if($('.tally'))$('.tally').textContent='Смета · '+money(sum(cart))}
function estimate(){
show('Моя смета',count()?(date?'<p>'+date+'</p>':'')+list(cart,true)+total(cart)+link(ic('copy')+'Скопировать смету','copy','btn red full')+link('Добавить оборудование','catalog','btn full')+'<p class="small">Макет. Заказ не отправляется.</p>':'<p>Добавьте оборудование или готовый набор.</p>'+link('Выбрать оборудование','catalog','btn black full'))}
const programs=[
['Формула-1','06','Построить болид из картона, придумать ливрею и выйти на старт командной гонки.','formula-1',1],
['Городская стройка','07','Распределить районы и вместе собрать макет города, в котором всё связано.','gorodskaya-strojka',2],
['WOW Пицца','11','Приготовить большую пиццу и собраться за общим столом.','wow-pizza',3],
['Челлендж','35','Пройти серию испытаний, в которых важны скорость и взаимовыручка.','challenge',1],
['Цепная реакция','58','Соединить механизмы разных команд так, чтобы запустить одну большую цепную реакцию.','cepnaya-reakciya',2],
['Фестиваль мороженого','46','Придумать свой вкус, оформить точку и угостить коллег мороженым.','festival-morozhenogo',3]]
const tasks=['Все программы','Азарт и движение','Работа в команде','Общение']
const lead=()=>link('Обсудить событие '+ic('out'),'brief','btn black')
const catLogo='<a class="catLogo" href="#top"><img width="176" height="176" src="assets/logo.png" alt="Каталист"></a>'
const catLinks='<a href="#programs">Тимбилдинги</a><a href="#cases">Портфолио</a><a href="#about">Об агентстве</a><a href="#contacts">Контакты</a>'
function catsHeader(){return `<header class="wrap" id="top"><div class="utility"><span>Ивент-агентство</span><span>Москва и область · Работаем по России</span>${phone}<span>Ежедневно с 8:00 до 22:00</span></div><nav>${catLogo}${catLinks}${link('Обсудить событие '+ic('out'),'brief','btn green')}${link(ic('menu'),'menu','mobile','Меню')}</nav></header>`}
const scribble='<svg class="stroke" viewBox="0 0 442 23" preserveAspectRatio="none" aria-hidden="true"><path d="M4 19Q154 -2 435 9 Q260 4 149 18"/></svg>'
const catCTAs='<div class="actions">'+link('Подобрать программу '+ic('arr'),'pick','btn black')+'<a class="btn white" href="#cases">Смотреть проекты</a></div>'
function catHero(){
let id=[0,1,2][slide],p=programs[id]
let controls='<div class="controls">'+link(ic('left'),'back','round','Предыдущая программа')+'<span>0'+(slide+1)+' / 03</span>'+link(ic('arr'),'forward','round','Следующая программа')+'</div>'
let tag=link(p[0]+ic('out'),'program:'+id,'sticker')
if(v===5)return `<div class="wrap studio"><div><h1>Тимбилдинги<br>для <em>ваших людей</em></h1>${lead()}</div><div class="collage">${[0,1,2].map((id,i)=>link(img(['01','14','11'][i],programs[id][0])+'<span>'+programs[id][0]+ic('out')+'</span>','program:'+id)).join('')}</div></div>`
if(v===6)return `<div class="wrap cinema"><div class="caption"><b>Тимбилдинги и корпоративные события</b><h1>Вся команда.<br>Одна <i>гонка.${scribble}</i></h1>${catCTAs}</div>${link('В кадре · Формула-1 '+ic('out'),'program:0','film')}</div>`
return `<div class="wrap race"><div class="raceCopy"><h1>Тимбилдинги,<br>которые<br><i>объединяют${scribble}</i></h1><p>Организуем командные события для компаний <br>от 50 до 3 000 человек в Москве и по России.</p>${catCTAs}</div><div class="actionShot"><div class="snap">${img(p[1],p[0],'fetchpriority="high"')}</div><div class="tape"></div>${tag}<svg class="rays" viewBox="0 0 95 94" aria-hidden="true"><path d="M11 53 53 67 M40 17 70 53 M83 6 84 44"/></svg>${controls}</div></div>`}
const sponsor=()=>'<div class="wrap sponsors"><h3>700+ клиентов</h3>'+['ВкусВилл','RuStore','PepsiCo','Райффайзенбанк','Додо'].map((t,i)=>img('client-'+i,t)).join('')+'</div>'
function programCards(){return programs.map(([t,photo,d,slug,k],i)=>filter&&filter!==k?'':link(img(photo,t,'loading="lazy"')+'<h3>'+t+ic('out')+'</h3><p>'+d+'</p>','program:'+i,'program')).join('')}
function cards(){return '<div class="chips">'+tasks.map((t,i)=>link(t,'filter:'+i,i===filter?'on':'')).join('')+'</div><div class="cards">'+programCards()+'</div>'}
function catalyst(){
const cases='<section id="cases">'+head('Как <em>это было</em>')+'<div class="cases">'+[['08','Формула-1','Гонки на болидах из картона','formula1'],['11','WOW Пицца','Кулинарный тимбилдинг для Fix Price','wow-pizza-fixprice']].map(([n,t,d,u])=>'<a target="_blank" rel="noopener" href="https://catalystrussia.ru/cases/case-'+u+'.html">'+img(n,t,'loading="lazy"')+'<div><h3>'+t+' '+ic('out')+'</h3>'+d+'</div></a>').join('')+'</div></section>'
const progs='<section id="programs">'+head('Выберите <em>программу</em>',link('Помочь с выбором '+ic('arr'),'pick','text'))+'<div id="programList">'+cards()+'</div></section>'
return '<div class="stage">'+catsHeader()+catHero()+'</div>'+sponsor()+'<div class="wrap">'+(v===6?cases+progs:progs+cases)+'<section id="about"><div class="about">'+img('41','Участники программы «Общая картина»','loading="lazy"')+'<div><h2>Одна команда<br><em>от идеи до финала</em></h2><p>Разрабатываем сценарий под задачу компании, находим площадку и проводим событие. Вам остаётся участвовать вместе со всеми.</p><div class="stats"><b>4 800<small>проектов</small></b><b>50+<small>программ</small></b><b>16<small>наград</small></b></div></div></div></section><section class="eventNav"><h2>Больше <em>форматов</em></h2><div class="extras">'+[['korporativ/','Корпоративы','01'],['teambuilding-video/','Видео с событий','35'],['reviews/','Отзывы клиентов','14']].map(([u,t,n])=>'<a target="_blank" rel="noopener" href="https://catalystrussia.ru/'+u+'">'+img(n,t,'loading="lazy"')+'<h3>'+t+ic('out')+'</h3></a>').join('')+'</div></section><section id="contacts"><h2>Что устроим <em>вместе?</em></h2>'+lead()+'<p><a href="mailto:info@catalystrussia.ru">info@catalystrussia.ru</a></p></section><footer>'+catLogo+phone+'<a href="#top">Наверх ↑</a></footer></div>'}
function render(){
document.body.className=(v<4?'rental':'agency')+' v'+v
document.title=(v<4?'Прокат Столица':'Каталист')+' · '+names[v-1]
$('#site').innerHTML=identity?logoview():v<4?rental():catalyst();if(identity)document.title='Логотипы · Прокат Столица';switcher()}
function brief(){show('Обсудить событие','<p>Расскажите, что планируете. Соберём короткую заявку для менеджера.</p><label>Город<input id="city" value="Москва"></label><label>Количество участников<input type="number" min="1" id="guests" placeholder="Например, 120"></label><label>Задача или пожелания<textarea id="comment" rows="3" placeholder="Что важно для вашей команды?"></textarea></label>'+link('Скопировать заявку','copybrief','btn green full')+'<p class="small">Макет. Данные не отправляются. Связаться с агентством можно по телефону '+phone+'.</p>')}
async function copy(t){try{await navigator.clipboard.writeText(t);note('Скопировал в буфер обмена')}catch{show('Текст для копирования','<textarea rows="7"></textarea>');$('textarea').value=t;$('textarea').select()}}
document.addEventListener('click',e=>{
if(e.target===modal||e.target.closest('dialog a[href^="#"]'))modal.close()
const target=e.target.closest('[data-do]'); if(!target){if(opened&&!e.target.closest('aside')){opened=false;switcher()}return}
let [action,key]=target.dataset.do.split(':'),i=+key
switch(action){
case 'switch':opened=!opened;switcher();break
case 'v':change(i);break
case 'hide':if(hidden.length>=5)return note('Оставьте хотя бы один вариант');hidden.push(i);save('hide',hidden);if(v===i)change(names.findIndex((_,j)=>!hidden.includes(j+1))+1);opened=true;switcher();break
case 'restore':hidden=[];save('hide',hidden);switcher();break
case 'approve':copy('Утверждаю V-'+v+' · '+document.title);break
case 'next':case 'prev':do{v=(v+(action==='next'?0:4))%6+1}while(hidden.includes(v));change(v);break
case 'close':modal.close();break
case 'menu':show('Меню','<div class="drawer">'+(v<4?link('Каталог','catalog')+rentNav+link('Избранное','fav')+'<a href="#help">Как заказать</a>':catLinks+phone)+'</div>');break
case 'group':mode=i;$('#options').innerHTML=optionBar();break
case 'apply':save('mark',i);location.href='./?v=1&logo='+i;break
case 'catalog':catalog();break
case 'cat':catalog(i);break
case 'search':catalog(-1,false,true);break
case 'fav':catalog(-1,true);break
case 'like':fav=fav.includes(i)?fav.filter(n=>n!==i):[...fav,i];save('fav',fav);$$('[data-do="like:'+i+'"]').forEach(b=>b.classList.toggle('liked',fav.includes(i)));if($('#modalName')?.textContent==='Избранное'&&modal.open)$('#query').oninput();note(fav.includes(i)?'Добавлено в избранное':'Удалено из избранного');break
case 'item':show(goods[i][0],productPic(i,'class="detail"')+'<h3>от '+money(goods[i][1])+(goods[i][4]?' · '+goods[i][4]:'')+'</h3>'+notice+link('Добавить в смету','add:'+i,'btn black full')+link('Вернуться в каталог','catalog','btn full'));break
case 'add':case 'less':case 'more':cart[i]=(cart[i]||0)+(action==='less'?-1:1);if(!cart[i])delete cart[i];sync();if(action!=='add'||(modal.open&&$('dialog .detail'))){let y=modal.scrollTop;estimate();if(action!=='add')modal.scrollTop=y}else note('В смете · '+money(sum(cart)));break
case 'kit':kit(i);break
case 'suggest':date=$('#when').value.split('-').reverse().join('.');{const num=+$('#amount').value;if(num<1){$('#amount').focus();break}const a=sets.map((x,k)=>[x,k]).filter(([x])=>x[4]===+$('#occasion').value&&x[5]>=num).sort(([x],[y])=>x[5]-y[5]||sum(x[2])-sum(y[2]));if(a.length)kit(a[0][1]);else show('Индивидуальный расчёт','<p>Для такой группы понадобится отдельный расчёт.</p>'+jump('#ne-podoshel','Обсудить с менеджером','btn black full'))}break
case 'append':Object.entries(sets[i][2]).forEach(([id,n])=>cart[id]=(cart[id]||0)+n);sync();estimate();break
case 'cart':estimate();break
case 'copy':copy(['Прокат Столица · Предварительная смета',date,...Object.entries(cart).map(([k,n])=>goods[k][0]+' × '+n+' = '+money(n*goods[k][1])),'Итого от '+money(sum(cart))+' без доставки и монтажа'].filter(Boolean).join('\n'));break
case 'back':case 'forward':slide=(slide+(action==='back'?2:1))%3;$('.race').outerHTML=catHero();break
case 'pick':show('Какая у команды задача?','<div class="drawer">'+tasks.slice(1).map((t,n)=>link(t+ic('arr'),'filter:'+(n+1))).join('')+'</div>');break
case 'filter':filter=i;$('#programList').innerHTML=cards();if(modal.open){modal.close();$('#programs').scrollIntoView()}break
case 'program':{let [t,photo,d,slug]=programs[i];show(t,img(photo,t,'class="banner"')+'<p>'+d+'</p><a class="btn green full" href="https://catalystrussia.ru/teambuilding/vse-programmy/'+slug+'/" target="_blank" rel="noopener">Подробнее на сайте '+ic('out')+'</a>'+link('Обсудить событие','brief','btn full'));break}
case 'brief':brief();break
case 'copybrief':copy(['Хочу обсудить событие.',$('#city').value,$('#guests').value?$('#guests').value+' участников':'',$('#comment').value].filter(Boolean).join(' · '));break
}})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){opened=false;switcher()}})
render()