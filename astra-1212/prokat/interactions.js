function calendar(){show('Все поводы',calendarView(true),true)}
document.addEventListener('click',e=>{
 const current=e.target.closest('.dateTabs button')
 if(!current)return
 const group=current.closest('.dateTabs'),root=group.parentElement
 root.querySelector('.yearGrid').hidden=!!current.previousElementSibling
 root.querySelector('.noDate').hidden=!current.previousElementSibling
 for(const el of group.children){el.classList.toggle('selected',el===current);el.setAttribute('aria-pressed',String(el===current))}
})
if($('#coverPairs')){
 let choices=coverSet().split('')
 function refreshSelection(persist=false){
  const code=choices.join('')
  for(const el of $$('.choice'))el.setAttribute('aria-pressed',String(choices[el.dataset.index]===el.dataset.pic))
  $('#showCovers').href=new URL('?v=16&covers='+code+'#holidays',document.baseURI)
  if(persist){
   try{localStorage.setItem('ps-covers-v15',code)}catch{}
   const u=new URL(location.href);u.searchParams.set('covers',code);history.replaceState(null,'',u)
  }
 }
 $('#coverPairs').onclick=e=>{
  const choice=e.target.closest('button.choice')
  if(!choice)return
  choices[Number(choice.dataset.index)]=choice.dataset.pic
  refreshSelection(true)
 }
 $('#resetCovers').onclick=()=>{choices=standardCovers.split('');refreshSelection(true)}
 $('#copyCovers').onclick=()=>clipboard($('#showCovers').href)
 refreshSelection()
}

function initHalls(rows){
 const record={filters:null}
 const options=record.filters||{ev:'',guests:nGuests,zone:'',fee:'',place:'',kind:'',hours:5}
 const types=[...new Set(rows.map(r=>r[6]).filter(Boolean))].sort().map(t=>[t,t])
 const events=[['','Любое'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['korporativ','Корпоратив'],['vypusknoj','Выпускной'],['konferenciya','Конференция'],['na-ulice','Праздник на улице']]
 const where=[['','Все районы'],['Москва','Москва'],['Центр Москвы','Центр Москвы'],['Подмосковье','Подмосковье'],...[...new Set(rows.map(r=>r[7]).filter(Boolean))].sort().map(t=>[t,t])]
 const field=(id,name,type,placeholder)=>'<label>'+name+'<input id="'+id+'" type="'+type+'" '+(type==='number'?'min="1" step="1"':'')+' placeholder="'+placeholder+'" value="'+safe(options[id])+'"></label>'
 const outlet=$('#venueOutput')
 outlet.innerHTML='<form id="hallFilters">'+select('ev','Событие',events,options.ev)+field('guests','Гостей','number','Сколько человек?')+select('zone','Где',where,options.zone)+field('fee','Бюджет на гостя, ₽','number','Без ограничений')+'<details class="moreFields"><summary>Тип зала, метро и длительность '+I('down')+'</summary><div>'+select('kind','Тип площадки',[['','Все типы'],...types],options.kind)+field('place','Название или метро','search','Например, Сокол')+field('hours','Часов аренды','number','5')+'</div></details><div class="hallSummary"><strong aria-live="polite"></strong><button class="reset" type="reset">Сбросить</button></div><p class="fine" id="hallHint"></p></form><div class="hallGrid"></div><div class="hallActions"></div>'
 const form=$('#hallFilters')
 let limit=6
 function draw(){
  const o=Object.fromEntries([...form.querySelectorAll('input,select')].map(e=>[e.id,e.value]))
  record.filters=o
  const g=Number(o.guests),h=Number(o.hours)||5
  const valid=!o.fee||g>0
  const each=r=>r[10]==='chel'?r[9]:r[10]==='chas'?r[9]*h/g:r[10]==='8ch'&&h<=8?r[9]/g:Infinity
  let list=rows.filter(r=>(!o.ev||r[3].split(' ').includes(o.ev))&&(!g||r[4]>=g)&&(!o.zone||r[5]===o.zone||r[7]===o.zone||o.zone==='Москва'&&r[5]==='Центр Москвы')&&(!o.kind||r[6]===o.kind)&&(!o.place||matches(o.place,r[1]+' '+r[8]))&&(!o.fee||valid&&r[9]>0&&each(r)<=+o.fee))
  if(g)list.sort((a,b)=>a[4]-b[4])
  $('.hallSummary strong').textContent=valid?word(list.length,'площадка','площадки','площадок'):'Укажите число гостей'
  $('#hallHint').textContent=valid?(o.fee?'Для почасовой аренды считаем '+word(h,'час','часа','часов')+'. Скрыты варианты без указанной цены. Стоимость и дату подтвердит менеджер.':'Цена указана по тарифу площадки. Свободные даты уточнит менеджер.'):'Это нужно для расчёта бюджета на гостя.'
  $('.hallGrid').innerHTML=list.slice(0,limit).map(r=>'<article>'+L(urls(r[12]),pic(r[2],r[1])+'<h3>'+safe(r[1])+'</h3>')+'<p>'+safe([r[8]||r[5],r[4]?'до '+r[4]+' гостей':''].filter(Boolean).join(' · '))+'</p><b>'+safe(r[11])+'</b>'+B('venueAsk','Уточнить дату','soft full')+'</article>').join('')
  $$('.hallGrid button').forEach((b,i)=>b.onclick=()=>{
    const r=list[i],t='Площадка «'+r[1]+'»'+(o.ev?' ('+events.find(x=>x[0]===o.ev)[1]+')':'')+'. '+(o.fee?'Бюджет на гостя до '+price(o.fee)+'. ':'')+'Нужна аренда на '+word(h,'час','часа','часов')+'.'
    orderComment=t
    if(g)nGuests=g
    stack(()=>contactPanel(t))
  })
  $('.hallActions').innerHTML=list.length>limit?B('moreHalls','Показать ещё','soft full'):valid&&!list.length?'<p>Попробуйте другой район или увеличьте бюджет.</p>'+B('contact','Спросить у менеджера','btn ink full'):''
  if($('.hallActions .soft'))$('.hallActions .soft').onclick=()=>{limit+=6;draw()}
 }
 form.oninput=()=>{limit=6;draw()};form.onsubmit=e=>e.preventDefault()
 form.onreset=e=>{e.preventDefault();form.querySelectorAll('input,select').forEach(f=>f.value=f.id==='hours'?5:'');limit=6;draw()}
 draw()

}
function kit(i){
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i]
 const note=[event,t,pl,[77,87,100,159,164].includes(i)?'На фото похожие модели':''].filter(Boolean).join(' · ')
 const photo='<div class="scene popScene">'+pic(url,n,'',false)+dots(pins[i]||[],Object.keys(content),[77,87,100,159,164].includes(i))+'</div>'
 const actions='<div class="kitRequest"><h3>Заказать набор</h3>'+quickForm()+'</div>'
 show(n,'<div class="kitLayout"><div class="kitSummary">'+photo+'<p class="desc">'+safe(note)+'</p><div class="total"><b>от '+price(p)+'</b><small>'+(daily(content)?'за сутки':'за набор')+(g?' · '+price(Math.round(p/g))+' на гостя при '+g+' чел.':'')+'</small></div>'+actions+'</div><div class="kitList"><h3>Состав набора</h3>'+linesOf(content)+'<p class="fine">Изменить количество и убрать лишнее можно в смете. '+shipping16(p)+'</p>'+B('append:'+i,I('cart16')+'В смету','btn ink full')+sharing(kitHref(i))+'</div></div>',true)
 modal.classList.add('kitOpen')
 wireForm($('dialog .quickForm'),()=>kitText(i))
}
function kitText(i){
 const v=packs[i]
 return 'Хочу заказать набор «'+v[0]+'» на '+v[2]+' чел. за сумму от '+price(v[6])+'.\n'+new URL(kitHref(i),document.baseURI).href
}
function pageOrder(){
 const k=$('.seatDetail')?.dataset.key
 if(k){
  const count=Number($('#units').value)
  return [db[k][0]+', '+count+' шт. за сутки. Сумма от '+price(count*db[k][1])+' без доставки.',new URL(itemHref(k),document.baseURI).href].join('\n')
 }
 const event=$('[data-event]')?.dataset.event||mode
 const what=occName(event)||$('main[data-topic]')?.dataset.topic
 return [what?'Интересует '+what+'.':'Подберите оборудование для мероприятия.',cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('?')[0]].filter(Boolean).join('\n')
}
function connectChat(root,makeText){
 for(const link of root.querySelectorAll('.channel'))link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  const txt=makeText()
  if(!txt){e.preventDefault();return}
  if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>notify('Заявка скопирована. Вставьте её в чат.')).catch(()=>draftPreview(txt))
  else{e.preventDefault();draftPreview(txt)}
 }
}
function draftPreview(text){
 stack(()=>{
  show('Отправить заявку','<p>Откройте Telegram или Max и вставьте заявку в чат менеджеру.</p><textarea class="draft" rows="5" aria-label="Текст заявки">'+safe(text)+'</textarea>'+messageLinks()+B('draft','Скопировать заявку '+I('copy'),'textLink full'))
  for(const link of $$('.sheet .channel'))link.onclick=()=>{navigator.clipboard?.writeText($('.draft').value).catch(()=>$('.draft').select())}
 })
}
function wireForm(form,info){
 const el=form.elements
 const create=(discount)=>{
  const phone=el.phone.value.trim(),person=el.client.value.trim(),event=el.event.value.trim()
  const hasData=!!(phone||person||event)
  if(phone){
   const num=phone.replace(/\D/g,'')
   el.phone.setCustomValidity(!/^[+()0-9 .-]+$/.test(phone)||num.length<10||num.length>15?'Проверьте номер телефона':'')
  }
  if(discount&&!form.reportValidity()||hasData&&(!el.consent.reportValidity()||phone&&!el.phone.reportValidity()))return ''
  if(!modal.open&&$('#units')&&!$('#units').reportValidity())return ''
  return ['Здравствуйте!'+(person?' Меня зовут '+person+'.':''),info(),event?'Событие: '+event:'',phone?'Телефон: '+phone:'',discount?'Хочу получить скидку 5% за заявку и звонок менеджера.':''].filter(Boolean).join('\n')
 }
 el.phone.oninput=()=>el.phone.setCustomValidity('')
 form.onsubmit=e=>{e.preventDefault();const txt=create(true);if(txt)draftPreview(txt)}
 connectChat(form,()=>create(false))
}
function contactPanel(note){
 const message=typeof note==='string'?note:cart.length?orderText():orderComment||pageOrder()
 show('Заказать','<p class="orderContext">'+safe(message.replace(/^Здравствуйте! /,'').split('\n').slice(0,2).join(' · '))+'</p>'+quickForm()+'<p class="fine">Скидка 5% за заявку и ответ на звонок менеджера.</p>',true)
 modal.classList.add('orderOpen')
 wireForm($('dialog .quickForm'),()=>message.replace(/^Здравствуйте! /,''))
}
if($('#order .quickForm'))wireForm($('#order .quickForm'),pageOrder)
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [act,k]=b.dataset.act.split(':')
 if(act==='orderKit')stack(()=>contactPanel(kitText(+k)))
 if(act==='orderOne'){
  const field=$('dialog #quickUnits')
  if(field&&!field.reportValidity())return
  const qty=field?Number(field.value):1
  stack(()=>contactPanel('Хочу заказать «'+db[k][0]+'» × '+qty+'. От '+price(qty*db[k][1])+' за '+unit(k)+'.'))
 }
 if(act==='jump')document.getElementById(k)?.scrollIntoView()
 if(act==='customSet'){
  const items=JSON.parse(b.dataset.items)
  if(Object.keys(items).every(k=>db[k]&&Number.isSafeInteger(items[k])&&items[k]>0)){add(items);stack(refreshCart)}
 }
})
if($('#venueOutput'))fetch(new URL('venues.json',document.baseURI)).then(r=>r.json()).then(initHalls).catch(()=>notify('Доступны примеры площадок. Для подбора напишите менеджеру.'))
if($('.heroForEvent')){
 const k=$('[data-event]').dataset.event
 if(coverIds.includes(k))$('.heroForEvent img').src=eventArt(k)
}
if(location.hash.startsWith('#nabor-')){
 const i=packs.findIndex(p=>p[8]===$('main')?.dataset.event&&'#nabor-'+p[9]===location.hash)
 if(i>=0&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).querySelector('details')?.setAttribute('open','')
}
if($('#filterPacks')){
 const orig=$$('.fullKits .kit')
 for(const b of $$('#filterPacks button'))b.onclick=()=>{
  const val=Number(b.dataset.limit)
  for(const el of $$('#filterPacks button'))el.setAttribute('aria-pressed',String(el===b))
  orig.forEach(x=>x.hidden=val>0&&Number(x.dataset.guests)<val)
 }
}

if($('#packFinder')){
 const form=$('#packFinder'),url=new URL(location.href),grid=$('#setResults'),more=$('#further')
 for (const [key,label,values] of finderGroups){
  const value=url.searchParams.get(key)
  if(values.some(entry=>entry[0]===value))form.elements[key].value=value
 }
 let filtered=[],end=0
 const within=(n,range)=>{
  if(!range)return true
  const [a,b]=range.split('-')
  return n>=Number(a)&&(!b||n<=Number(b))
 }
 function drawPage(){
  const next=filtered.slice(end,end+9)
  grid.insertAdjacentHTML('beforeend',next.map(card).join(''))
  end+=next.length
  more.hidden=end>=filtered.length
  sync()
 }
 function refreshFinder(){
  const {povod,gosti,budget}=Object.fromEntries(new FormData(form))
  const suffix=povod?' для '+genitive[povod]:''
  $('#bundleTitle').innerText='Готовые наборы'+suffix
  $('#eventPath').innerHTML=povod?L(occHref(povod),'Всё для '+genitive[povod]+' '+I('out')):''
  for(const [name] of finderGroups){
   const value=form.elements[name].value
   if(value)url.searchParams.set(name,value);else url.searchParams.delete(name)
  }
  if(location.href!==url.href)history.replaceState(null,'',url.href)
  filtered=[...new Set([...firstSets,...setChoices])].filter(i=>{
   const p=packs[i]
   return (!povod||p[8]===povod)&&within(p[2],gosti)&&within(p[6],budget)
  })
  if(povod||gosti||budget)filtered.sort((a,b)=>packs[a][6]-packs[b][6])
  $('#matches').textContent='Найдено наборов · '+filtered.length
  grid.innerHTML=filtered.length?'':'<div class="finderEmpty"><h2>Подберём комплект под ваш запрос</h2><p>Попробуйте другой бюджет или оставьте заявку на индивидуальный расчёт.</p>'+B('toOrder','Запросить расчёт '+I('arrow'),'btn red')+'</div>'
  end=0;drawPage()
 }
 form.onchange=refreshFinder
 form.onreset=e=>{e.preventDefault();for(const [key] of finderGroups)form.elements[key].value='';refreshFinder()}
 form.onsubmit=e=>{e.preventDefault();refreshFinder()}
 more.onclick=drawPage
 if(finderGroups.some(([key])=>form.elements[key].value))refreshFinder()
 else{filtered=[...new Set([...firstSets,...setChoices])];end=firstSets.length}
}
