const source='https://maria177777773.github.io/previews/prokat-v5-2026-12-01/',other='https://maria177777773.github.io/previews/prokat-sajt/'
const safe=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const price=n=>Number(n).toLocaleString('ru-RU').replaceAll(' ',' ')+' ₽'
const urls=x=>x.startsWith('/previews/')?'https://maria177777773.github.io'+x:x
const pic=(x,t='',cl='',lazy=true)=>'<img src="'+safe(urls(x))+'" alt="'+safe(t)+'" class="'+cl+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async">'
const paths={
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',down:'M5 9l7 7 7-7',out:'M6 18 18 6M6 6h12v12',
 menu:'M3 6h18M3 12h18M3 18h18',x:'M5 5l14 14M5 19 19 5',add:'M4 12h16M12 4v16',sub:'M4 12h16',check:'M4 12l5 5 11-11',copy:'M8 8h13v13H8zM15 5V3H3v12h2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 find:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 pin:'M12 22S4.5 15 4.5 9.5a7.5 7.5 0 1 1 15 0C19.5 15 12 22 12 22ZM15 9.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 truck:'M3 17V5h11v12H9M3 17h1M14 8h4l4 5v4h-2m-6 0h2M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M20 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 shield:'M12 2l9 4v5c0 6-5 9-9 11-5-2-9-5-9-11V6Z M8 12l3 3 5-6',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 tune:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 chat:'M21 11c0 5-4 9-9 9l-4-1-6 2 2-6A9 9 0 1 1 21 11ZM8 11h.2M12 11h.2M16 11h.2',
 cal:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',bin:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3m-5 4v7m4-7v7'
}
const I=(k)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const B=(a,t,c='',label='')=>'<button type="button" class="'+c+'" data-act="'+safe(a)+'"'+(label?' aria-label="'+safe(label)+'"':'')+'>'+t+'</button>'
const L=(url,t,cl='',act='')=>'<a href="'+safe(url)+'" class="'+cl+'"'+(act?' data-act="'+safe(act)+'"':'')+'>'+t+'</a>'
const logo=()=>L('#top','<img src="../assets/l0.svg" alt="Прокат Столица" width="182" height="62">','logo')
const catPath=['katalog/shatry','katalog/mebel','katalog/svet','katalog/kejtering','katalog/stseny','katalog/zvuk','katalog/ekrany','katalog/stoly','katalog/stulya','katalog/fotozony','katalog/fotobudki','katalog/dekor','katalog/elki','katalog/attrakciony','didzhital','personal']
for (const v of Object.values(db)) if (v[2]===12 && v[0].includes('мармита')) {v[2]=3;v[6]='Посуда'}
const daily=content=>Object.keys(content).every(k=>db[k][4]==='сутки')
const chairTypes={'ps-817ecafe':'crystal','ps-0bc1a8e5':'smoke','ps-197d9873':'mahogany'}
const chairUrl='katalog/stulya/'
const seatKeys=Object.keys(db).filter(k=>db[k][2]===8&&!/^Подушка/.test(db[k][0]))
const seatPage=k=>seatKeys.includes(k)
const itemHref=k=>seatPage(k)?chairUrl+(chairTypes[k]?'chiavari-'+chairTypes[k]:k)+'/':'?item='+encodeURIComponent(k)
for(const k of Object.keys(chairTypes))db[k][3]='media/seats/'+chairTypes[k]+(chairTypes[k]==='smoke'?'1':'0')+'.jpg'
const sofas=['ps-1af8f2f1','ps-1ae78371','ps-24121511']
for(const k of [...sofas,'ps-ea9ba6bf'])db[k][3]='media/'+k+'.webp'
const kitHref=i=>'?kit='+packs[i][8]+'/'+packs[i][9]
const catList=categories.map((n,i)=>Object.keys(db).filter(k=>db[k][2]===i))

const order=[0,1,5,9,13,3,4,15,7,8,2,6,12,10,11,14]
const catURL=i=>i===8?chairUrl:source+catPath[i]+'/'
const ico=i=>'<span class="icon3" aria-hidden="true" style="--x:'+((i%4)*100/3)+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>'
const category=(i,brief=false)=>L(catURL(i),ico(i)+'<span>'+categories[i]+'</span>','category','cat:'+i)
const reasons=[...new Map(packs.map(p=>[p[8],p[1]])).entries()]
const popularLabels=['Всё','Корпоратив','Конференция','Выставка','Свадьба']
const starter=[12,0,19,31,42,48]
const pins={12:[[0,46,34],[2,68,46],[5,33,73]],0:[[0,50,21],[1,22,72],[3,34,55]],19:[[0,16,44],[2,52,21],[5,86,33]],31:[[0,44,15],[3,51,50],[2,31,82]],42:[[5,47,24],[6,85,38],[3,44,76]],48:[[1,50,26],[6,15,37],[5,77,82]],7:[[0,49,26],[2,47,60],[4,72,26]]}
const spot=(x,y,n,info,act,href)=>{
 const cls='spot '+(x<35?'right':x>60?'left':'')+(y<45?' below':'')
 const body='<span>'+I('add')+'</span><span class="tip">'+safe(n)+'<b>'+safe(info)+'</b></span>'
 const props=' class="'+cls+'" style="left:'+x+'%;top:'+y+'%" data-act="'+act+'" aria-label="'+safe(n+', '+info)+'"'
 return href?'<a href="'+href+'"'+props+'>'+body+'</a>':'<button type="button"'+props+'>'+body+'</button>'
}
const dots=(data,ids)=>data.map(([i,x,y])=>{
 const k=ids[i],[n,p]=db[k]
 return spot(x,y,n,'от '+price(p)+' за '+db[k][4],'item:'+k,seatPage(k)?itemHref(k):'')
}).join('')
const holidayList=(now)=>upcoming(now).slice(0,5).map(({slug,name})=>{
 const options=packs.filter(v=>v[8]===slug), min=Math.min(...options.map(v=>v[6]))
 return L('?occasion='+slug+'#sets',pic('media/calendar/'+slug+'.webp')+'<span><b>'+safe(name)+'</b>'+I('arrow')+'</span><small>'+options.length+' наборов от '+price(min)+'</small>','holiday','occasion:'+slug)
}).join('')
const holidays=()=>`<section class="block" id="holidays"><div class="title"><h2>Актуальные праздники</h2>${B('calendar','Все поводы '+I('arrow'),'textLink')}</div><div class="holidayList">${holidayList()}</div></section>`
const intro=()=>`<section class="party" aria-labelledby="mainTitle"><div class="pitch">
<h1 id="mainTitle">Всё для<br>праздника<br><em>напрокат</em></h1>
<p>От пары стульев до целого фестиваля.<br>Выберите готовый набор или соберите свой.</p>
<div class="actions">${L('#sets','Готовые наборы '+I('arrow'),'btn red')}${B('build','Собрать самому','btn white')}</div></div>
<div class="tent">${pic('../assets/tent.webp','Шатёр с барной стойкой, диваном и звуком','',false)}${dots([[0,38,27],[1,9,52],[3,55,59]],heroPins)}${spot(24,80,'Мягкие диваны','от '+price(Math.min(...sofas.map(k=>db[k][1])))+' за сутки','sofas')}${spot(86,18,'Оформление шарами','Подобрать цвета и декор','balloons')}</div></section>
<div class="trust">${[['pin','Москва и область'],['layers','Больше 3 000 позиций'],['truck','Доставка и монтаж'],['shield','Гарантия лучшей цены']].map(([ic,t])=>'<span>'+I(ic)+t+'</span>').join('')}</div>`
const card=i=>{
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i]
 const action='pack:'+i
 return `<article class="kit"><div class="scene">${L(kitHref(i),pic(url,n),'',action)}${dots(pins[i]||[],Object.keys(content))}</div>
 <div class="subline">${safe(event)} · ${safe(t)}</div>
 <h3>${B(action,safe(n))}</h3>
 <div class="footline"><b>${price(p)}${daily(content)?' <small>/ сутки</small>':' <small>за набор</small>'}</b>${B(action,'Состав '+I('arrow'),'soft','Состав набора «'+n+'»')}</div></article>`
}
const product=(k,r=0)=>{
 const [n,p,c,u,unit]=db[k]
 return `<article class="product"><div class="object">${L(itemHref(k),pic(u,n),'objectPhoto','item:'+k)}${r?'<span class="rank">'+r+'</span>':''}${B('like:'+k,I('heart'),'fav','В избранное · '+n)}</div>
 <h3>${L(itemHref(k),safe(n),'','item:'+k)}</h3><div class="footline"><b>от ${price(p)} <small>за ${safe(unit||'сутки')}</small></b>${B('add:'+k,I('add'),'circle ink','В смету · '+n)}</div></article>`
}
const tabs=(titles,act,active=0)=>titles.map((t,i)=>B(act+':'+i,t,'tab'+(active===i?' on':''))).join('')
const browses=(id)=>'<div class="arrows">'+B('slide:'+id+':-1',I('prev'),'circle muted','Назад')+B('slide:'+id+':1',I('next'),'circle muted','Вперёд')+'</div>'
const serviceCards=[
 ['personal/','Персонал','Ведущие, диджеи, фотографы и команда на площадке','media/calendar/team.webp','cat:15'],
 ['ploshchadki/','Площадки','Лофты, банкетные залы и веранды в Москве и области','media/ploshchadki1.jpg','venues'],
 ['brending/','Брендинг','Логотип и фирменные цвета на стойках, стендах и фотозонах','media/brending2.webp','']]
const services=()=>serviceCards.map(([path,t,d,src,a])=>L(source+path,'<div class="svcPic">'+pic(src,t)+'</div><div class="svcTitle"><h3>'+t+'</h3>'+I('arrow')+'</div><p>'+d+'</p>','service',a)).join('')
const faq=[
 ['Как оформить заказ?','Добавьте в смету набор или отдельные позиции, выберите дату и отправьте список менеджеру. Он проверит наличие, согласует доставку и монтаж. Затем оформим договор и счёт. В день мероприятия привезём и установим оборудование.'],
 ['Что входит в стоимость аренды?','В каждой карточке указан срок проката. Обычно это сутки, у некоторых позиций цена указана за несколько часов или услугу. Доставку и монтаж менеджер рассчитает по адресу и условиям площадки.'],
 ['Можно ли менять готовый набор?','Да. Нажмите «В смету» в составе набора. В смете можно изменить количество, убрать лишние позиции и добавить другие из каталога.'],
 ['Как заказать оборудование по договору?','Укажите в заявке, что заказ от компании. Менеджер подтвердит дату, состав и цену, подготовит договор и выставит счёт.'],
 ['Куда вы доставляете оборудование?','Привозим на площадки в Москве и Московской области. Заказ от 350 000 ₽ доставляем бесплатно. Для расчёта сообщите адрес, этаж и возможность подъехать к месту разгрузки.'],
 ['Какие сроки нужны для бронирования?','Наличие зависит от даты и количества. Отправьте смету, как только знаете дату. Если часть оборудования уже занята, менеджер предложит замену.']]
const qa=()=>faq.map(([q,a])=>'<details name="question"><summary>'+q+I('add')+'</summary><p>'+a+'</p></details>').join('')
const links=()=>[
 ['Оборудование',...[0,8,9,10,4,1,13].map(i=>L(catURL(i),categories[i],'','cat:'+i)),L(source+'tehnicheskoe-obespechenie/','Техническое обеспечение')],
 ['Мероприятия',L('#sets','Готовые наборы'),L('#holidays','Актуальные праздники'),L(source+'prazdniki/','Все поводы','','calendar'),L(source+'svadba/','Свадьба','','occasion:svadba'),L(source+'korporativ/','Корпоратив','','occasion:korporativ'),L(source+'ploshchadki/','Площадки','','venues'),L(source+'brending/','Брендинг'),L(source+'personal/','Персонал','','cat:15')],
 ['Клиентам',B('about','О компании'),B('how','Как заказать'),B('faq','Вопросы и ответы'),L(source+'akcii/','Акции'),L(other+'tendery/','Тендеры и закупки'),L(other+'posuda/','Посуда и текстиль'),B('contact','Связаться с нами')]
].map(([title,...a])=>'<details class="footgroup" open><summary>'+title+I('down')+'</summary><div>'+a.join('')+'</div></details>').join('')
const chatlinks=()=>'<div class="chats">'+L(contact.tg,'Telegram '+I('out'))+L(contact.max,'Max '+I('out'))+'</div>'
const header=()=>`<header><div class="wrap nav">
${logo()}${B('catalog',I('grid')+'Каталог','btn ink browse')}
<nav>${L('#sets','Готовые наборы')}${B('calendar','Праздники '+I('down'))}${L(source+'brending/','Брендинг')}${L(source+'ploshchadki/','Площадки','','venues')}${B('about','О нас')}</nav>
<div class="tools">${B('search',I('find'),'action','Поиск')}${B('fav',I('heart')+'<i></i>','action','Избранное')}${B('cart',I('bag')+'<span>Смета</span><strong>0</strong>','bag','Моя смета')}${B('menu',I('menu'),'action hamburger','Меню')}</div>
</div></header>`
const footer=()=>`<footer><div class="wrap"><div class="footgrid"><div class="footbrand">${logo()}<p>Аренда оборудования для мероприятий в Москве и области</p>${chatlinks()}</div>${links()}</div><div class="bottom"><span>© 2026 Прокат Столица</span>${L(other+'politika/','Политика обработки персональных данных')}${L('#top','Наверх ↑')}</div></div></footer>`
const page=()=>`${header()}<main class="wrap">
${intro()}
${holidays()}
<section id="sets" class="block">
<div class="title"><h2>Готовые наборы</h2>${B('picker',I('tune')+'Подобрать<span> набор</span>','soft')}</div>
<div class="linebar"><div class="tabs" id="reasons"></div>${browses('kits')}</div>
<p class="pickInfo" id="pickInfo" hidden></p>
<div class="rail kits" id="kits">${starter.map(card).join('')}</div>
</section>
<section class="block" id="catalog">
<div class="title"><h2>Каталог проката</h2>${B('search',I('find')+'<span>Найти оборудование</span>','searchBtn','Поиск по каталогу')}</div>
<div class="cats">${order.map(i=>category(i)).join('')}</div>
${B('expand','Все категории '+I('down'),'soft expand')}
</section>
<section class="block" id="popular">
<div class="title"><h2>Чаще всего заказывают</h2>${B('showTop','Все 10 '+I('arrow'),'textLink')}</div>
<div class="linebar"><div class="tabs" id="topTabs">${tabs(popularLabels,'top')}</div>${browses('popularItems')}</div>
<div class="rail popular" id="popularItems">${tens[0].map((k,i)=>product(k,i+1)).join('')}</div>
</section>
<section class="block" id="also"><h2>Ещё для вашего события</h2><div class="serviceGrid">${services()}</div></section>
<section class="block consult"><div><h2>Подобрать всё под ваш бюджет?</h2><p>Расскажите о мероприятии. Соберём смету и учтём доставку и монтаж.</p></div>${B('contact','Обсудить с менеджером '+I('arrow'),'btn ink')}</section>
<section class="quick">${B('how','Как заказать '+I('arrow'))}<details><summary>Частые вопросы ${I('down')}</summary><div class="faq">${qa()}</div></details>${B('about','О компании '+I('arrow'))}</section>
</main>${footer()}`
