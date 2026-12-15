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
 show(n,'<div class="kitLayout"><div class="kitSummary">'+photo+'<p class="desc">'+safe(note)+'</p><div class="total"><b>от '+price(p)+'</b><small>'+(daily(content)?'за сутки':'за набор')+(g?' · '+price(Math.round(p/g))+' на гостя при '+g+' чел.':'')+'</small></div>'+actions+'</div><div class="kitList"><h3>Состав набора</h3>'+linesOf(content)+'<p class="fine">Изменить количество и убрать лишнее можно в корзине. '+shipping16(p)+'</p>'+B('append:'+i,I('cart16')+'В корзину','btn ink full')+sharing(kitHref(i))+'</div></div>',true)
 modal.classList.add('kitOpen')
 wireForm($('dialog .quickForm'),()=>kitText(i))
}
function kitText(i){
 const v=packs[i]
 return 'Хочу заказать набор «'+v[0]+'» на '+v[2]+' чел. за сумму от '+price(v[6])+'.\n'+new URL(kitHref(i),document.baseURI).href
}
function pageOrder(){
 if(document.getElementById('packFinder')){
  return ['Помогите подобрать готовый набор.',document.getElementById('packFinder').dataset.request21,tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('#')[0]].filter(Boolean).join('\n')
 }
 const k=$('.seatDetail')?.dataset.key
 if(k){
  const count=Number($('#units').value)
  if(notes24[k])return [db[k][0]+extra18(k)+", "+askText24(k,count)+". "+notes24[k],new URL(itemHref(k),document.baseURI).href].join("\n")
  if(k===whiteBar21)return [db[k][0]+(hasBrand18(k)?' с брендингом':'')+' · '+barEstimate21(count)+' Доставка отдельно.'+(hasBrand18(k)?' Печать по макету. '+($('#brand18').dataset.print||''):''),new URL(itemHref(k),document.baseURI).href].join('\n')
  if(hasBrand18(k))return [db[k][0]+' с брендингом · '+count+' шт. Аренда от '+price(count*db[k][1])+' за '+db[k][4]+' без доставки. Печать по макету. '+($('#brand18').dataset.print||''),new URL(itemHref(k),document.baseURI).href].join('\n')
  return [db[k][0]+extra18(k)+', '+count+amount22(k)+' за '+db[k][4]+'. Сумма от '+price(count*db[k][1])+' без доставки.',new URL(itemHref(k),document.baseURI).href].join('\n')
 }
 const event=$('[data-event]')?.dataset.event||mode
 const what=occName(event)||$('main[data-topic]')?.dataset.topic
 const branded=tender18(),own=new URLSearchParams(location.search).get('sku')
 if(branded&&document.getElementById('puff'))return ['Прошу рассчитать оформление.',branded,own&&Object.hasOwn(db,own)&&window.getPuffDesign?.().id===model19(own)?new URL(itemHref(own),document.baseURI).href:''].filter(Boolean).join('\n')
 return [what?'Интересует '+what+'.':'Подберите оборудование для мероприятия.',tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('?')[0]].filter(Boolean).join('\n')
}
function telegramText23(text){
 const link=new URL(contact.tg)
 if(link.hostname==='telegram.me')link.hostname='t.me'
 if(text)link.searchParams.set('text',text)
 return link.href
}
function connectChat(root,makeText){
 for(const a of root.querySelectorAll('.channel')){
  if(a.classList.contains('max')){
   a.href=contact.max
  }else if(a.classList.contains('telegram')){
   a.onclick=()=>{
    const initial=a.href
    a.href=telegramText23(makeText()||'')
    setTimeout(()=>{a.href=initial},0)
   }
  }
 }
}
function draftPreview(text){
 stack(()=>{
  show('Отправить заявку','<textarea class="draft" rows="5" aria-label="Текст заявки">'+safe(text)+'</textarea>'+messageLinks()+B('draft','Скопировать заявку '+I('copy'),'textLink full'))
  connectChat($('.sheet'),()=>$('.draft').value)
 })
}

function wireForm(form,info){
 const el=form.elements
 const create=(discount)=>{
  const phone=el.phone.value.trim(),person=el.client.value.trim(),event=''
  const hasData=!!(phone||person||event)
  if(phone){
   const num=phone.replace(/\D/g,'')
   el.phone.setCustomValidity(!/^[+()0-9 .-]+$/.test(phone)||num.length<10||num.length>15?'Проверьте номер телефона':'')
  }
  if(discount&&!form.reportValidity()||hasData&&(!el.consent.reportValidity()||phone&&!el.phone.reportValidity()))return ''
  if(!modal.open&&$('#units')&&!$('#units').reportValidity())return ''
  return ['Здравствуйте!'+(person?' Меня зовут '+person+'.':''),info(),event?'Событие: '+event:'',phone?'Телефон: '+phone:'',discount?'Хочу получить скидку 5% на заказ через форму.':''].filter(Boolean).join('\n')
 }
 el.phone.oninput=()=>el.phone.setCustomValidity('')
 form.onsubmit=e=>{e.preventDefault();const txt=create(true);if(txt)draftPreview(txt)}
 connectChat(form,()=>create(false))
  if(form.closest('.brandLead22'))form.querySelector('.telegram').href=telegramText23(create(false))
}
function quoteImage22(){
 const sku=document.querySelector('.seatDetail')?.dataset.key
 const stage=$('#puffCanvas')
 if(stage&&stage.width&&stage.height){
   try{
    const thumb=document.createElement('canvas')
    thumb.width=540
    thumb.height=Math.round(540*stage.height/stage.width)
    thumb.getContext('2d').drawImage(stage,0,0,thumb.width,thumb.height)
    return thumb.toDataURL('image/webp',.94)
   }catch{}
 }
 return sku&&db[sku]?urls(db[sku][3]):''
}
function openBranded22(note){
 const mini=quoteImage22()
 const sku=$('.seatDetail')?.dataset.key
 const d=window.getPuffDesign?.()
 const name=sku?db[sku][0]:d?.name||'Брендинг'
 let brief=note.replace(/^(Прошу рассчитать оформление\.|С брендингом:)\s*/i,'').replace(/^С брендингом:\s*/i,'')
 const request='Прошу рассчитать стоимость аренды и нанесения логотипа.\n'+brief
 stack(()=>{
   show('Рассчитать с брендингом','<div class="summary22">'+(mini?'<img alt="'+safe(name)+'" src="'+safe(mini)+'">':'')+'<p class="orderContext">'+safe(brief.replace(/https?:\/\/\S+/g,'').trim())+'</p></div><p class="callback22">Оставьте телефон. Ответим в течение <b>15 минут</b>.</p>'+quickForm(),true)
   modal.classList.add('orderOpen','leadModal20','brandLead22')
   const form=$('dialog .quickForm')
   const row=form.querySelector('.orderButtons')
   row.insertAdjacentHTML('beforebegin','<p class="instead22">Или напишите нам в Telegram или Max</p>')
   wireForm(form,()=>request)
 })
}

function openLead20(note){stack(()=>contactPanel(note))}
function contactPanel(note){
 const message=String(typeof note==='string'?note:cart.length?orderText():orderComment||pageOrder()).replace(/^Здравствуйте! */,'')
 const clean=message.replace(/https?:\/\/\S+/g,'').trim()
 const tender=message.includes('КП для тендера')
 if(!tender&&window.offer36){ if(!note&&cart.length)return window.offer36({items:Object.fromEntries(cart.map(r=>[r.id,r.qty])),cost:total(),note:[orderComment,window.cartDelivery37?.()].filter(Boolean).join('\n')}); return window.offer36({note:clean}) }
 show(tender?'Запросить КП для тендера':'Связаться с менеджером','<p class="orderContext">'+safe(clean)+'</p>'+quickForm(),true)
 modal.classList.add('orderOpen','leadModal20')
 const form=$('dialog .quickForm')
 if(tender)form.insertAdjacentHTML('afterbegin','<div class="tenderChoices20" role="group" aria-label="Условия закупки"><button type="button" class="soft" aria-pressed="true">По ТЗ</button><button type="button" class="soft" aria-pressed="false">44-ФЗ</button><button type="button" class="soft" aria-pressed="false">223-ФЗ</button></div>')
 const choices=[...form.querySelectorAll('.tenderChoices20 button')]
 choices.forEach(b=>b.onclick=()=>choices.forEach(a=>a.setAttribute('aria-pressed',String(a===b))))
 wireForm(form,()=>message+(tender?'\nУсловия закупки: '+choices.find(b=>b.getAttribute('aria-pressed')==='true').textContent+'.':''))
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
  stack(()=>contactPanel(k===whiteBar21?db[k][0]+' · '+barEstimate21(qty):'Хочу заказать «'+db[k][0]+'». '+askText24(k,qty)+'.'))
 }
 if(act==='jump')document.getElementById(k)?.scrollIntoView()
 if(act==='customSet'){
  const items=JSON.parse(b.dataset.items)
  if(Object.keys(items).every(k=>db[k]&&Number.isSafeInteger(items[k])&&items[k]>0)){add(items);notify('Комплект добавлен · В корзине '+cartSum24())}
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
 const form=$('#packFinder'),grid=$('#setResults'),more=$('#further')
 const digits=s=>s.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,10)
 const number=s=>s?Number(s).toLocaleString('ru-RU'):''
 const urlParams=new URL(location.href).searchParams
 const editor=key=>form.querySelector('[data-number21="'+key+'"]')
 const selectField=key=>form.elements.namedItem(key)
 function editorMode(key,focus=false){
  const field=editor(key)
  if(!field)return
  const select=selectField(key),editing=select.value==='custom'
  const title=document.getElementById('label21-'+key)
  title.textContent=key==='gosti'?'Число гостей':editing?'Бюджет до, ₽':'Бюджет, ₽'
  select.parentElement.classList.toggle('editing21',editing)
  field.hidden=!editing
  field.disabled=!editing
  if(editing&&focus){field.focus({preventScroll:true});field.select()}
 }
 for(const [key,,opts,hint] of finderGroups){
  const value=urlParams.get(key)||'',select=selectField(key)
  if(opts.some(([slug])=>slug===value&&slug!=='custom'))select.value=value
  else if(hint&&/^\d{1,10}$/.test(value)){
   select.value='custom';editor(key).value=number(value)
  }else if(hint&&/^\d{1,10}-\d{0,10}$/.test(value)){
   const [lo,hi]=value.split('-')
   const text=hi?+lo?'От '+number(lo)+' до '+number(hi):'До '+number(hi):'От '+number(lo)
   select.add(new Option(text,value),select.options.length-1)
   select.value=value
  }
  editorMode(key)
 }
 let filtered=[],end=0
 let direction23=['desc','-1','high'].includes(urlParams.get('sort'))?'desc':'asc'
 const sorts23=$$('[data-sort23]')
 for(const button of sorts23)button.addEventListener('click',()=>{
  if(direction23===button.dataset.sort23)return
  direction23=button.dataset.sort23
  refreshFinder()
 })
 function drawPage(limit=9){
  const next=filtered.slice(end,end+limit)
  grid.insertAdjacentHTML('beforeend',next.map(finderCard20).join(''))
  end+=next.length
  more.hidden=end>=filtered.length
  more.innerHTML='Показать ещё '+I('down')
  sync()
 }
 function refreshFinder(){
  const url=new URL(location.href),data={},brief=[]
  if(direction23==='desc'||url.searchParams.has('sort'))url.searchParams.set('sort',direction23)
  for(const button of sorts23)button.setAttribute('aria-pressed',String(button.dataset.sort23===direction23))
  for(const [key,label] of finderGroups){
   const select=selectField(key),custom=select.value==='custom'
   const value=data[key]=custom?digits(editor(key).value):select.value
   if(value){
    url.searchParams.set(key,value)
    const selection=custom?number(value):select.selectedOptions[0].text
    const caption=key==='budget'?'Бюджет':label
    brief.push(caption+' · '+(key==='budget'&&custom?'до ':'')+selection+(key==='budget'?' ₽':''))
   }else url.searchParams.delete(key)
  }
  form.dataset.request21=brief.join('\n')
  if(location.href!==url.href)history.replaceState(history.state,'',url.href)
  const {povod,gosti,place,budget,includes}=data
  const venues=places20.find(([k])=>k===place)?.[2]
  const [minGuests,maxGuests]=gosti.includes('-')?gosti.split('-'):[+gosti,Infinity]
  const [minPrice,maxPrice]=budget.includes('-')?budget.split('-'):[0,budget||Infinity]
  const title=allEvents20.find(([s])=>s===povod)?.[1]
  $('#eventPath').innerHTML=povod?L(occHref(povod),safe(genitive[povod]?'Всё для '+genitive[povod]:title)+' '+I('out')):''
  filtered=setChoices.filter(i=>{
   const p=packs[i]
   return (!povod||p[8]===povod||occasion22.get(i)===povod)&&p[2]>=minGuests&&p[2]<=(maxGuests||Infinity)&&p[6]>=minPrice&&p[6]<=(maxPrice||Infinity)&&(!venues||venues.includes(p[4]))&&(!includes||Object.keys(p[7]).some(k=>String(db[k][2])===includes))
  })
  if(direction23==='desc')filtered.sort((a,b)=>packs[b][6]-packs[a][6]||a-b)
  $('#matches').textContent=packCount20(filtered.length)
  grid.innerHTML=filtered.length?'':'<div class="finderEmpty"><h2>Подходящих наборов пока нет</h2><p>Измените параметры или закажите индивидуальный подбор.</p><div><button type="reset" form="packFinder" class="btn ink">Сбросить фильтры</button>'+B('toOrder','Заказать подбор '+I('arrow'),'btn red')+'</div></div>'
  end=0;drawPage();showAllControl()
 }
 form.onchange=e=>{
  if(e.target.tagName!=='SELECT')return
  editorMode(e.target.name,true)
  refreshFinder()
 }
 form.oninput=e=>{
  const field=e.target
  if(!field.matches('[data-number21]'))return
  const old=field.value,n=digits(old.slice(0,field.selectionStart)).length
  field.value=number(digits(old))
  const pos=n?field.value.match(new RegExp('^(?:\\D*\\d){'+n+'}'))?.[0].length??field.value.length:0
  field.setSelectionRange(pos,pos)
  refreshFinder()
 }
 form.onreset=e=>{
  e.preventDefault()
  for(const [key,,opts,hint] of finderGroups){
   selectField(key).value=''
   if(hint)editor(key).value=''
   editorMode(key)
  }
  refreshFinder()
 }
 form.onsubmit=e=>{e.preventDefault();refreshFinder()}
 const all=document.createElement('button')
 all.type='button';all.id='showAll22';all.className='btn'
 more.after(all)
 function showAllControl(){
  all.hidden=end>=filtered.length
  more.hidden=filtered.length-end<=9
  all.textContent=(filtered.length%10===1&&filtered.length%100!==11?'Показать ':'Показать все ')+packCount20(filtered.length)
 }
 all.onclick=()=>{drawPage(filtered.length);showAllControl()}
 more.onclick=()=>{drawPage();showAllControl()}
 if(finderGroups.some(([key])=>selectField(key).value)||urlParams.has('sort'))refreshFinder()
 else{filtered=setChoices;end=firstSets.length;$('#matches').textContent=packCount20(filtered.length);showAllControl();more.innerHTML='Показать ещё '+I('down')}
}

;(()=>{
 const block=$('#goods17')
 if(!block)return
 const grid=block.querySelector('.goodsGrid'),query=$('#localFind17'),sort=$('#sort17'),tabs=$$('[data-filter17]'),show=$('#show17'),none=$('#none17')
 const items=Array.from(grid.children).map(el=>{
  const id=el.dataset.id
  return {el,id,fee:db[id][1],text:normalized([db[id][0],pastNames[id],db[id][5]].filter(Boolean).join(' '))}
 })
 const url=new URL(location.href),state=url.searchParams
 let facet=state.get('type')||'0',limit=Math.min(items.length,Math.max(16,parseInt(state.get('limit'))||16)),direction='0'
 if(!tabs.some(t=>t.dataset.filter17===facet))facet='0'
 if(['1','-1'].includes(state.get('sort')))sort.value=state.get('sort')
 query.value=(state.get('q')||'').slice(0,96)
 function refresh(reset,save=true){
  if(reset)limit=16
  const text=query.value.trim(),parsed=items.slice()
  if(sort.value!=='0')parsed.sort((a,b)=>orderCost24(a.fee,b.fee,Number(sort.value)))
  let count=0
  for(const a of parsed){
   const accept=(facet==='0'||a.el.dataset.facet===facet)&&(!text||matches(text,a.text))
   a.el.hidden=!accept||++count>limit
  }
  if(direction!==sort.value){
   direction=sort.value
   grid.replaceChildren(...parsed.map(a=>a.el))
  }
  for(const tab of tabs){
   const active=tab.dataset.filter17===facet
   tab.classList.toggle('on',active)
   tab.setAttribute('aria-pressed',String(active))
  }
  show.hidden=count<=limit
  show.textContent='Показать ещё'
  none.hidden=!!count
  $('#num17').textContent=count;$('#num17').hidden=facet==='0'&&!text
  if(save){
   const here=new URL(location.href)
   for(const [key,value] of Object.entries({q:text,type:facet!=='0'?facet:'',sort:direction!=='0'?direction:'',limit:limit>16?limit:''})){
    if(value)here.searchParams.set(key,value);else here.searchParams.delete(key)
   }
   history.replaceState(history.state,'',here)
  }
 }
 for(const tab of tabs)tab.onclick=()=>{facet=tab.dataset.filter17;refresh(true)}
 query.oninput=sort.onchange=()=>refresh(true)
 show.onclick=()=>{limit+=16;refresh(false)}
 $('#reset17').onclick=()=>{facet='0';query.value='';sort.value='0';refresh(true);query.focus({preventScroll:true})}
 refresh(false,false)
 const area=$('.catHero17 .chairArt'),img=area.querySelector('img')
 const pins=Array.from(area.querySelectorAll('.spot'),a=>[a,parseFloat(a.style.left)/100,parseFloat(a.style.top)/100])
 const place=()=>{
  const w=area.clientWidth,h=area.clientHeight
  if(!w||!h||!img.naturalWidth)return
  const factor=Math.max(w/img.naturalWidth,h/img.naturalHeight)
  for(const [el,x,y] of pins){
   const left=Math.max(32,Math.min(w-32,w/2+(x-.5)*img.naturalWidth*factor))
   const top=Math.max(32,Math.min(h-32,h/2+(y-.5)*img.naturalHeight*factor))
   el.style.left=left+'px';el.style.top=top+'px'
   el.classList.toggle('right',left<130);el.classList.toggle('left',left>w-130);el.classList.toggle('below',top<h*.46)
  }
 }
 img.addEventListener('load',place)
 new ResizeObserver(place).observe(area)
 place()
})()

;;(()=>{
 const help=$('.helpLinks')
 if(help){
  const legacy=$('main .quick.quickLinks')
  if(legacy)legacy.remove()
 }
 const form=$('#mainSearch')
 if(!form)return
 const input=$('#mainQuery'),panel=$('.searchResults'),list=$('#mainSuggestions')
 const info=$('#mainSearch .searchInfo'),more=$('#mainSearch .searchMore'),clear=$('#mainSearch .clearSearch')
 let index, dictionary, suggestions=[], current=-1, term=''
 const categoryTerms=['шатер тент','','','','сцена','','экран','стол','стул стулья','фотозона','фотобудка','','елка','аттракцион','','']
 const words=text=>normalized(text).split(/[^а-яa-z0-9]+/).filter(Boolean)
 function buildIndex(){
  if(index)return
  index=allIds.map(k=>({k,name:normalized(db[k][0]),text:normalized(lookup[k])}))
  dictionary=[...new Set([...categoryTerms.flatMap(words),...index.flatMap(row=>words(row.name))].filter(x=>x.length>=3&&!/\d/.test(x)))]
 }
 // One insertion, deletion, substitution or swapped adjacent letters.
 function near(a,b){
  if(Math.abs(a.length-b.length)>1)return false
  if(a.length>b.length)return near(b,a)
  let i=0
  while(i<a.length&&a[i]===b[i])i++
  if(a.length<b.length)return a.slice(i)===b.slice(i+1)
  return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
 }
 function rank(q){
  const cats=order.filter(i=>matches(q,categories[i]+' '+categoryTerms[i])).map(i=>({i}))
  const hits=index.filter(r=>matches(q,r.text))
  const score=r=>r.name===q?4:r.name.startsWith(q)?3:matches(q,r.name)?2:0
  const priority=r=>score(r)*4+(cats.some(c=>c.i===db[r.k][2])?2:0)+(db[r.k][3].startsWith('media/')?1:0)
  const sorted=hits.map(r=>({...r,priority:priority(r)})).sort((a,b)=>b.priority-a.priority)
  return {cats,hits:sorted}
 }
 function choose(i){
  if(current>=0)suggestions[current].setAttribute('aria-selected','false')
  current=i
  if(i<0){input.removeAttribute('aria-activedescendant');return}
  const link=suggestions[i]
  link.setAttribute('aria-selected','true')
  input.setAttribute('aria-activedescendant',link.id)
  link.scrollIntoView({block:'nearest'})
 }
 function close(){
  choose(-1)
  panel.hidden=true
  input.setAttribute('aria-expanded','false')
 }
 function draw(){
  close()
  const q=normalized(input.value)
  clear.hidden=!input.value
  term=q
  if(!q)return
  buildIndex()
  let results=rank(q)
  if(!results.hits.length&&!results.cats.length&&q.length>=4){
   const fixed=q.split(/\s+/).map(w=>w.length<4||/\d/.test(w)||dictionary.includes(w)?w:dictionary.find(d=>near(w,d))||w).join(' ')
   if(fixed!==q){
    const alternative=rank(fixed)
    if(alternative.hits.length||alternative.cats.length){term=fixed;results=alternative}
   }
  }
  const {cats,hits}=results
  const special=/попкорн|поп корн|сахарн.*ват|стрит.?фуд|[еэ]й?теринг|хот.?дог|лимонадн.*бар|бельгийск.*ваф|кукуруз.*грил/.test(q)?{i:3,to20:'fankeytering/'+(/поп.?корн/.test(q)?'?menu=popcorn':'')+'#stations',title20:'Фан-кейтеринг и стритфуд'}:/барн.*стойк|стойк.*барн/.test(q)?{i:3,to20:'katalog/barnye-stoyki/',title20:'Все барные стойки'}:null
  const options=[...(special?[special]:[]),...cats.slice(0,2),...hits].slice(0,5)
  list.innerHTML=options.map(({i,k,to20,title20},n)=>{
   const href=to20||(k?itemHref(k):catURL(i)),name=title20||(k?db[k][0]:categories[i])
   const detail=k?rateText24(k):'Раздел каталога'
   const thumb=k?pic(db[k][3]).replace('<img','<img data-category="'+(cats[0]?.i??db[k][2])+'"'):ico(i)
   return '<a '+(k?'data-product ':'')+'tabindex="-1" role="option" aria-selected="false" id="suggest'+n+'" href="'+safe(href)+'">'+thumb+'<span>'+safe(name)+'</span><small>'+detail+'</small>'+I('next')+'</a>'
  }).join('')
  suggestions=[...list.children]
  info.textContent=!options.length?'Ничего не нашли. Попробуйте другое название.':term!==q?'Показаны совпадения по запросу «'+term+'»':''
  more.innerHTML=(hits.length?'Все результаты · '+hits.length:'Весь каталог')+I('arrow')
  panel.hidden=false
  input.setAttribute('aria-expanded','true')
 }
 function all(){
  const target=term&&suggestions.length&&list.querySelector('[data-product]')?term:''
  close()
  catalog(-1,false,true)
  const field=$('#query')
  field.value=target
  field.dispatchEvent(new Event('input',{bubbles:true}))
 }
 list.addEventListener('error',e=>{
  if(e.target.matches('img[data-category]'))e.target.outerHTML=ico(+e.target.dataset.category)
 },true)
 input.addEventListener('focus',draw)
 input.addEventListener('input',draw)
 input.addEventListener('click',()=>{if(panel.hidden)draw()})
 input.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Enter'&&normalized(input.value)){
   e.preventDefault()
   if(panel.hidden)draw()
   suggestions[Math.max(0,current)]?.click()
   return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  if(panel.hidden)draw()
  if(panel.hidden||!suggestions.length)return
  e.preventDefault()
  const n=suggestions.length
  choose(e.key==='ArrowDown'?(current+1)%n:current<0?n-1:(current+n-1)%n)
 })
 form.addEventListener('submit',e=>{
  e.preventDefault()
  if(panel.hidden)draw()
  if(term&&suggestions.length&&['fankeytering/','katalog/barnye-stoyki/'].some(page=>suggestions[0].getAttribute('href').startsWith(page)))suggestions[0].click()
  else if(!term||suggestions.length)all()
  else input.focus()
 })
 form.addEventListener('reset',e=>{
  e.preventDefault()
  input.value=''
  input.focus()
  draw()
 })
 more.addEventListener('click',all)
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close()})
 form.addEventListener('focusout',e=>{if(e.relatedTarget&&!form.contains(e.relatedTarget))close()})
})()

;;(()=>{
 const variant=new URLSearchParams(location.search).get('layout')
 if(/^[1-6]$/.test(variant)){
   document.documentElement.dataset.layout=variant

 }
 const input=document.getElementById('mainQuery')
 if(!input)return
 const initial=input.placeholder
 const updateHint=()=>{input.placeholder=document.documentElement.dataset.layout==='6'?'Что вы хотите взять напрокат?':initial}
 updateHint()
 if(window!==window.top)new MutationObserver(updateHint).observe(document.documentElement,{attributeFilter:['data-layout']})
 document.querySelectorAll('[data-example18]').forEach(button=>button.onclick=()=>{
   input.value=button.textContent
   input.focus({preventScroll:true})
   input.dispatchEvent(new Event('input',{bubbles:true}))
 })
 const reveal=()=>{
   if(!input.value)return
   const top=input.getBoundingClientRect().top
   if(innerHeight-top<Math.min(508,innerHeight*.65)||top<100){
    input.scrollIntoView({block:'start',behavior:'instant'})
   }
 }
 input.addEventListener('focus',reveal)
 input.addEventListener('input',reveal)
})()

;;(()=>{
 const b=document.getElementById('brand18')
 if(b){
  const k=$('.seatDetail').dataset.key
  const toggle=active=>{
   b.setAttribute('aria-pressed',String(active))
   b.querySelector('b').textContent=active?'Брендинг добавлен':'Добавить брендинг'
   b.querySelector('span').innerHTML=active?'✓':I('add')
   $('#units').dispatchEvent(new Event('input',{bubbles:true}))
  }
  const saved=cart.find(r=>r.id===k)
  if(saved?.print)b.dataset.print=saved.print
  toggle(!!saved?.brand)
  b.addEventListener('click',()=>{
   const active=!hasBrand18(k)
   toggle(active)
   const r=cart.find(x=>x.id===k)
   if(r){r.brand=active;if(active&&b.dataset.print)r.print=b.dataset.print;save('prokat-smeta',cart)}
   // Keep the selected product photo while calculating print.
  })
 }
 const update=()=>{
  const text=tender18(),el=$('#quoteText')
  if(!el)return
  el.hidden=!text;el.textContent=text
 }
 $('#puffOrder')?.addEventListener('click',e=>{e.currentTarget.dataset.chosen='1';update()})
 document.addEventListener('puffchange',update)
 $('#askTender')?.addEventListener('change',update)
 document.addEventListener('error',e=>{
  if(e.target.matches?.('img.live18'))e.target.parentElement.classList.add('still18')
 },true)
})()
;(()=>{
 for(const link of document.querySelectorAll('a[href*="#"]')){
   const dest=new URL(link.href)
   if(dest.origin===location.origin&&dest.pathname===location.pathname&&dest.hash&&!dest.search&&location.search) {
     dest.search=location.search
     link.href=dest.href
   }
 }
})()

;;(()=>{
 const hero=document.querySelector('.hero15.brending .heroPhoto, .brandPage18 .chairArt')
 if(!hero)return
 const photo=hero.querySelector('img')
  const addSpots19=key=>{
  hero.querySelectorAll('.spot').forEach(el=>el.remove())
  const entries={
   event:[[61,27,'Шатёр Пагода','pagoda'],[78,76,'Промостойка','counter'],[31,85,'Пуф','puff']],
   race:[[59,21,'Шатёр с логотипом','tent'],[78,67,'Промостойка','counter'],[60,84,'Пуф','puff']],
   desk:[[53,69,'Промостойка','counter'],[47,34,'Оформление стенда','wall']]
  }
  hero.insertAdjacentHTML('beforeend',entries[key].map(([x,y,name,id])=>spot(x,y,name,id==='wall'?'Уточнить стоимость':'Примерить в 3D','try19:'+id)).join(''))
 }
 hero.classList.add('brandCover19')
 hero.addEventListener('click',e=>{
  const btn=e.target.closest('.spot')
  if(!btn)return
  const id=btn.dataset.act.split(':')[1]
  if(id==='wall'){
    openLead20('Прошу рассчитать оформление стенда с брендингом.')
    return
  }
  window.selectBrandItem?.(id)
  document.getElementById('puff3d').scrollIntoView({block:'start'})
 })
 if(!/\/(event|race)\.webp$/.test(photo.src)){addSpots19('desk');return}

 const variants=[['Фестиваль','event','Оформление фестиваля «Сцена», пример оформления шатра, стойки и пуфов'],['Забег','race','Зона выдачи стартовых номеров, пример оформления стойки и тента']]
 const row=document.createElement('div')
 row.className='moods18';row.setAttribute('role','group');row.setAttribute('aria-label','Идеи оформления')
 const pick=i=>{
   const [,src,alt]=variants[i]
   addSpots19(src);photo.src='media/v18/'+src+'.webp';photo.alt=alt
   Array.from(row.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
 }
 variants.forEach(([label],i)=>{
  let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>pick(i);row.append(b)
 })
 hero.append(row);pick(photo.src.endsWith('race.webp')?1:0)
})()

;(()=>{
 const qty=$('#units'),sku=$('.seatDetail')?.dataset.key,link=$('.designLink19')
 const order=$('#puffOrder')
 if(order){
   const refresh=()=>{
     const t=tender18(),note=$('#quoteText')
     if(note){note.textContent=t;note.hidden=!t}
   }
   window.addEventListener('load',refresh,{once:true})
   document.addEventListener('puffchange',refresh)
   order.addEventListener('click',e=>{
     e.preventDefault()
     order.dataset.chosen='1'
     refresh()
     openBranded22(pageOrder())
   })
 }
 if(!qty||!sku||!$('#brand18'))return
 const toggle=$('#brand18'),request=$('#brandQuote20'),model=model19(sku)
 const summary=$('#brandLine20')
 const status=()=>{
   const active=hasBrand18(sku)
   request.hidden=!active
   $('.checkout19 .total19 span').textContent=quote24(sku)?'Стоимость':active?'Аренда от':'Итого от'
   summary.textContent=active?[(toggle.dataset.print||''),'Печать в цену аренды не входит. Рассчитаем её по макету.'].filter(Boolean).join(' '):'Печать рассчитаем отдельно по макету.'
 }
 status()
 toggle.addEventListener('click',status)
 request.addEventListener('click',()=>{if(qty.reportValidity())openBranded22(pageOrder())})
 if(!link||!model)return
 let root,loading
 function loadDesigner(){
   if(window.mountPuff20)return Promise.resolve()
   if(!loading)loading=new Promise((resolve,reject)=>{
     const script=document.createElement('script')
     script.src=new URL('media/v21/brand.js?v=27',document.baseURI)
     script.onload=resolve
     script.onerror=()=>{loading=null;script.remove();reject(new Error('brand.js'))}
     document.head.append(script)
   })
   return loading
 }
 const remember=()=>{
   const d=window.getPuffDesign?.()
   if(!d||d.id!==model)return
   const line=$('#brand18')
   line.dataset.print='Цвет «'+d.color+'».'+(d.text?' Надпись «'+d.text+'».':'')+(d.hasLogo?' Логотип пришлю отдельным файлом.':'')
   status()
   if(!hasBrand18(sku))return
   const r=cart.find(x=>x.id===sku)
   if(r){r.print=line.dataset.print;save('prokat-smeta',cart)}
   qty.dispatchEvent(new Event('input',{bubbles:true}))
 }
 function display(){
   show(db[sku][0]+' · '+qty.value+' шт.','',true)
   modal.classList.add('design20')
   if(!root){
     const tpl=document.createElement('template')
     tpl.innerHTML="<section id=\"puff\" aria-label=\"Примерка брендинга\"><div class=\"puff-layout\">\n    <div class=\"puff-stage\">\n      <div class=\"puff-caption\"><h3 id=\"puffName\">Шатёр Пагода</h3></div>\n      <canvas id=\"puffCanvas\" tabindex=\"0\" role=\"img\" aria-label=\"Шатёр Пагода. Поворачивайте мышью или стрелками на клавиатуре.\"></canvas>\n      <button id=\"puffPlay\" type=\"button\" class=\"puff-control\" aria-label=\"Остановить вращение\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5v14M16 5v14\" stroke-width=\"4\"/></svg>\n        <span>Пауза</span>\n      </button>\n      <div class=\"puff-orbit\">\n        <button type=\"button\" data-spin=\"-1\" aria-label=\"Повернуть влево\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m15 5-7 7 7 7\"/></svg></button>\n        <span>Тяните для поворота</span>\n        <button type=\"button\" data-spin=\"1\" aria-label=\"Повернуть вправо\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 5 7 7-7 7\"/></svg></button>\n      </div>\n    </div>\n    <div class=\"puff-options\">\n      <fieldset>\n        <legend>Оформление <span id=\"puffColor\">Индиго</span></legend>\n        <div class=\"puff-modes\">\n          <button type=\"button\" aria-pressed=\"true\" data-pattern=\"print\">Узор</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"solid\">Один цвет</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"gradient\">Градиент</button>\n        </div>\n        <div class=\"puff-row\">\n          <div class=\"puff-swatches\"></div>\n          <label class=\"puff-custom\" title=\"Свой цвет\">\n            Свой цвет\n            <input id=\"puffCustom\" type=\"color\" value=\"#008180\" aria-label=\"Свой цвет\">\n          </label>\n        </div>\n      </fieldset>\n      <label for=\"puffText\">Надпись\n        <input id=\"puffText\" maxlength=\"30\" value=\"СЦЕНА\" placeholder=\"Название события\" autocomplete=\"off\" spellcheck=\"false\">\n      </label>\n      <div class=\"puff-upload\">\n        <input type=\"file\" id=\"puffLogo\" accept=\"image/png,image/jpeg,image/webp\" hidden>\n        <button id=\"puffPick\" type=\"button\" aria-describedby=\"puffNote\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 16V3M6 9l6-6 6 6M3 15v5h18v-5\"/></svg>\n          <span>Добавить логотип</span>\n        </button>\n        <button id=\"puffRemove\" type=\"button\" hidden aria-label=\"Убрать логотип\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n        <p id=\"puffNote\" role=\"status\">PNG, JPG или WebP. Файл останется на вашем устройстве.</p>\n      </div>\n      <button id=\"puffOrder\" class=\"btn red\" type=\"button\">Рассчитать с брендингом <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg></button>\n    </div>\n  </div>\n</section>\n"
     root=tpl.content.firstElementChild
     root.querySelector('#puffOrder').onclick=e=>{
       e.preventDefault()
       if(!hasBrand18(sku))toggle.click()
       remember()
       openBranded22(pageOrder())
     }
   }
   modal.querySelector('.sheet').append(root)
   if(!root.dataset.mounted){
     window.mountPuff20(root,model)
     root.dataset.mounted='1'
     document.addEventListener('puffchange',remember)
   }
 }
 link.onclick=async e=>{
   e.preventDefault()
   if(!qty.reportValidity()||link.disabled)return
   link.disabled=true;link.setAttribute('aria-busy','true')
   try{await loadDesigner()}
   catch{notify('Не удалось загрузить примерку. Попробуйте ещё раз.');return}
   finally{link.disabled=false;link.removeAttribute('aria-busy')}
   if(!modal.open)stack(display)
 }
})()


;(()=>{
 const sort=document.getElementById('barSort20')
 if(sort){
  const grid=$('.barList20 .goodsGrid')
  sort.onchange=()=>{
   const models=Array.from(grid.children)
   models.sort((a,b)=>{
    const x=db[a.dataset.barSku],y=db[b.dataset.barSku]
    return +sort.value?+sort.value*(x[1]-y[1]):x[0].localeCompare(y[0],'ru')
   })
   grid.replaceChildren(...models)
  }
  sort.onchange()
 }
 const kit=$('.barKit20')
 if(!kit)return
 const primary=$('#units'),rows=$$('.barKit20 [data-bar-item]')
 let chosen=rows[0].querySelector('[type=number]')
 const buy=kit.querySelector('[data-act=customSet]'),ask=$('#barAsk20'),more=$('#barMore20')
 function update(){
  let sum=0,ok=true
  const items={}
  for(const row of rows){
   const id=row.dataset.barItem,num=row.querySelector('[type=number]'),check=row.querySelector('[type=checkbox]')
   const skip=check&&!check.checked
   row.classList.toggle('skipped',!!skip)
   num.disabled=!!skip
   const [minus,plus]=row.querySelectorAll('button')
   minus.disabled=!!skip||num.valueAsNumber<=1
   plus.disabled=!!skip||num.valueAsNumber>=99999
   const valid=num.validity.valid
   if(!skip&&!valid)ok=false
   const rate=unitRate21(id,num.valueAsNumber)
   const amount=skip||!valid?0:amountFor24(id,num.valueAsNumber)
   row.querySelector('.barName20 small').textContent=price(rate)+' '+tariff22(id)
   if(!skip&&valid)items[id]=num.valueAsNumber
   row.querySelector('strong').classList.toggle('solo31',!skip&&valid&&num.valueAsNumber===1)
   row.querySelector('strong').textContent=skip?'0 ₽':valid?price(amount):'…'
   sum+=amount??0
  }
  kit.querySelector('.barTotal20 b').textContent=!ok?'…':Object.keys(items).some(quote24)?req24:'от '+price(sum)
  for(const btn of [buy,ask,more])btn.disabled=!ok
  buy.dataset.items=JSON.stringify(items)
  window.refresh37?.()
  window.drawShip32?.()
  return {items,sum,ok}
 }
 let cap31=8
 const reset31=()=>{ for(const r of rows)delete r.querySelector('input[type=number]').dataset.pinned;fromPrimary() }
 window.size31=v=>{
   cap31=v
   kit.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.size===v)))
   delete rows[1].querySelector('[type=number]').dataset.pinned
   fromPrimary()
 }
 kit.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{window.size31(+b.dataset.size);window.plan31(cap31)})
 $('#reset31').onclick=reset31
 kit.addEventListener('input',e=>{if(e.target.type==='number'&&e.target!==chosen)e.target.dataset.pinned='1'},true)
 function fromPrimary(){
  chosen.value=primary.value
  const n=primary.valueAsNumber,ok=primary.validity.valid
  rows.slice(1).forEach((row,i)=>{
    const field=row.querySelector('input[type=number]')
    if(!field.dataset.pinned)field.value=ok?(i===0?Math.ceil(n/cap31):n):''
  })
  const field=rows[1].querySelector('input[type=number]')
  $('#tables31').textContent=ok?'Гостей '+n+' · Столов '+(rows[1].querySelector('input[type=checkbox]').checked?field.value||'…':'0'):''
  $('#warn31').hidden=cap31!==12
  update()
 }
 kit.addEventListener('color22',e=>{
  // The three colours share the same extras. Preserve quantities, selections and focus outside the primary card.
  const next=e.detail.cloneNode(true)
  rows[0].replaceWith(next)
  rows[0]=next
  chosen=next.querySelector('[type=number]')
  fromPrimary()
 })
 primary.addEventListener('input',fromPrimary)
 document.addEventListener('click',e=>{
  if(e.target.closest('.seatDetail [data-act="less"],.seatDetail [data-act="more"],.seatDetail [data-act^="batch:"]'))fromPrimary()
 })
 kit.addEventListener('input',e=>{
  if(e.target===chosen){
   primary.value=chosen.value
   primary.dispatchEvent(new Event('input',{bubbles:true}))
  }else fromPrimary()
 })
 kit.addEventListener('click',e=>{
  const step=e.target.closest('[data-bar-delta]')
  if(!step)return
  const field=step.parentElement.querySelector('input')
  field.value=Math.min(99999,Math.max(1,Math.floor(+field.value)+Number(step.dataset.barDelta)))
  field.dispatchEvent(new Event('input',{bubbles:true}))
 })
 more.onclick=()=>{
  const {items,ok}=update()
  if(!ok)return
  add(items)
  location.assign(new URL('katalog/',document.baseURI))
 }
 ask.onclick=()=>{
  const {items,sum,ok}=update()
  if(!ok)return
  if(window.offer36)return window.offer36({items,cost:sum})
  const lines=Object.entries(items).map(([k,n])=>db[k][0]+extra18(k)+' · '+itemText24(k,n)+' · '+price(amountFor24(k,n))).join('\n')
  openLead20('Прошу рассчитать комплект.\n'+lines+'\nИтого '+(Object.keys(items).some(quote24)?'по запросу':'от '+price(sum))+'. '+kit.querySelector('.barTotal20 small').textContent)
 }
 fromPrimary()
})()

;(()=>{
 const variant=new URLSearchParams(location.search).get('form')
 if(/^[1-6]$/.test(variant)&&$('#order'))$('#order').dataset.variant=variant
 for(const btn of $$('#tender20,.tenderLink22'))btn.addEventListener('click',()=>{
   const sample=window.getPuffDesign?.()
   const note=sample&&(sample.changed||$('#puffOrder')?.dataset.chosen)?tender18():''
   openLead20('Нужно КП для тендера. Прошу указать аренду, изготовление, монтаж и доставку отдельными строками. Пришлю ТЗ и срок подачи.'+(note?'\n'+note:''))
 })
 $('#directPromo20')?.addEventListener('click',()=>{
   const list=JSON.parse($('.proposal19 [data-items]').dataset.items)
   const sum=Object.entries(list).reduce((a,[k,n])=>a+db[k][1]*n,0)
   openLead20('Прошу рассчитать промозону на 1 день.\n'+Object.entries(list).map(([k,n])=>db[k][0]+' × '+n).join('\n')+'\nАренда от '+price(sum)+'. Прошу отдельно указать печать, доставку и монтаж.')
 })
 if($('#stations.food20')){
   const chosen=new Set(),guests=$('#guests20')
   const receipt=()=>chosen.size?dishes20.filter(a=>chosen.has(a[0])).map(a=>a[1]).join(', '):'Поможем составить меню под ваш бюджет'
   const draw=()=>{
    for(const b of $$('[data-dish]')){
      const yes=chosen.has(b.dataset.dish)
      b.setAttribute('aria-pressed',String(yes))
      b.innerHTML=yes?'✓ В меню':I('add')+'Добавить'
    }
    $('#dishList20').textContent=receipt()
    const note=$('#quoteText')
    note.hidden=!chosen.size
    note.textContent=chosen.size?receipt()+' · '+word(+guests.value,'гость','гостя','гостей'):''
   }
   const ask=()=>{if(guests.reportValidity())openLead20('Нужен выездной кейтеринг на '+word(+guests.value,'человека','человека','человек')+'. '+(chosen.size?receipt()+'.':'Помогите подобрать угощения.')+' Рассчитайте меню с персоналом, доставкой и оборудованием.')}
   $$('[data-dish]').forEach(b=>b.onclick=()=>{const id=b.dataset.dish;if(chosen.has(id))chosen.delete(id);else chosen.add(id);draw()})
   if(new URLSearchParams(location.search).get('menu')==='popcorn')chosen.add('popcorn')
   guests.oninput=draw;draw()
   $('#quoteFood20').onclick=ask
   const c=$('.hero15 .btn.red')
   if(c)c.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();ask()})
   wireForm($('#order .quickForm'),()=>('Выездной кейтеринг, гостей '+(guests.value||'уточним')+'. '+(chosen.size?receipt():'Подберите меню.')))
 }
 const root=$('.guide20')
 if(!root)return
 const launcher=root.querySelector('.open20'),panel=$('#helpPanel20'),log=root.querySelector('.chat20'),tips=root.querySelector('.tips20'),input=root.querySelector('input')
 const showChat=on=>{launcher.setAttribute('aria-expanded',String(on));panel.hidden=!on;if(on)input.focus({preventScroll:true});else launcher.focus({preventScroll:true})}
 let last='',topic='',occasion=''
 const say=(txt,mine=false)=>{
  const bubble=document.createElement('p');bubble.className=mine?'client20':'bot20'
  bubble.textContent=txt;log.append(bubble);log.scrollTop=log.scrollHeight
 }
 const actions=entries=>{
   tips.replaceChildren()
   for(const [text,act] of entries){
    const l=document.createElement(act.includes('/')?'a':'button');l.textContent=text;l.className='tip20'
    if(act.includes('/'))l.href=act
    else{l.type='button';l.onclick=()=>reply(act==='manager'?'Менеджер':text)}
    tips.append(l)
   }
 }
 const manager=['Связаться с менеджером','manager']
 const standard=()=>actions([['Подобрать набор','set'],['Сколько стоит доставка?','address'],['Брендинг','logo'],manager])
 function reply(text){
   if(!text.trim())return
   say(text,true)
   const t=normalized(text)
   if(/менедж|живой человек|перезвон|связаться|позвон|оператор/.test(t)){
     showChat(false)
     openLead20([pageOrder(),topic,last&&last!==topic?'Мой вопрос: '+last:''].filter(Boolean).join('\n'))
     return
   }
   last=text
   const guests=t.match(/\b(\d{1,5})\b/)
   if(/^(привет|добрый день|здравствуйте|добрый вечер|доброе утро)[!. ]*$/.test(t)){
    say('Здравствуйте! Расскажите, что за событие и сколько гостей ожидаете. Можно сразу выбрать раздел.');standard()
   }else if(/достав|монтаж|привез|самовывоз/.test(t)){
    say('Для расчёта нужны адрес, время заезда и условия разгрузки. Уточните, есть ли ступеньки и грузовой лифт.');actions([['Условия проката','usloviya/'],manager])
   }else if(/бренд|печать|логотип|нанес/.test(t)){
    say('Какой предмет хотите оформить? Можно загрузить логотип, выбрать цвет и сразу запросить расчёт.');actions([['Шатёр','brending/?model=pagoda#puff3d'],['Стойка','brending/?model=counter#puff3d'],['Пуф','brending/?model=puff#puff3d'],manager])
   }else if(/персон|ведущ|дидже|бармен|анимат/.test(t)){
    say('Можно пригласить одного специалиста или команду. Для расчёта укажите программу и сколько часов нужно отработать.');actions([['Специалисты и цены','personal/#team15'],manager])
   }else if(/фуд|попкорн|кейтер|еда|меню|угощ/.test(t)){
    say('Выберите станции и число гостей. Менеджер рассчитает угощения, персонал и оборудование.');actions([['Выбрать угощения','fankeytering/#stations'],manager])
   }else if(/стул|стуль|шатер|шатры|стойк|пуфик|мебель|площадк/.test(t)){
    const row=/стул|стуль/.test(t)?['Стулья','katalog/stulya/']:/шатер|шатры/.test(t)?['Шатры','katalog/shatry/']:/стойк/.test(t)?['Барные стойки','katalog/barnye-stoyki/']:/площадк/.test(t)?['Подбор площадки','ploshchadki/']:['Мебель','katalog/mebel/']
    say('Вот подходящий раздел. Если нужна помощь с выбором, передайте менеджеру ваш вопрос.');actions([row,manager])
   }else if(/скидк/.test(t)){
    say('За заказ через форму действует скидка 5%. Выберите «Связаться с менеджером», введите телефон и нажмите «Получить скидку 5%».');actions([manager])
   }else if(/набор|готов|подобр|свадь|праздник|корпоратив|фестиваль/.test(t)||guests){
    const kind=/свадь/.test(t)?'svadba':/корпоратив/.test(t)?'korporativ':/фестивал/.test(t)?'koncert-festival':''
    if(kind)occasion=kind
    topic=guests&&topic&&!kind&&/^\d+/.test(t)?topic+', '+text+' гостей':text
    if(guests){say('В подборке можно уточнить повод, площадку и бюджет. Учитываю число гостей: '+Number(guests[1])+'.');actions([['Подобрать набор','gotovye-nabory/?gosti='+Number(guests[1])+(occasion?'&povod='+occasion:'')],manager])}
    else{say('Сколько гостей вы ждёте? Напишите число или выберите готовый набор по поводу и бюджету.');actions([['Все наборы','gotovye-nabory/'],['50 гостей','50'],manager])}
   }else{
    say('С таким вопросом поможет менеджер. Могу подготовить текст для него или помочь с выбором раздела.');standard()
   }
 }
 launcher.onclick=()=>{if(panel.hidden&&!log.childNodes.length){say('Привет! Что планируете и сколько будет гостей? Помогу найти оборудование или собрать набор.');standard()}showChat(panel.hidden)}
 root.querySelector('.close20').onclick=()=>showChat(false)
 root.querySelector('form').onsubmit=e=>{e.preventDefault();reply(input.value);input.value=''}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)showChat(false)})
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target)){launcher.setAttribute('aria-expanded','false');panel.hidden=true}})
})()

;(()=>{
 const form=document.querySelector('#order.lead20')
 const card=form?.querySelector('.voucher20')
 if(form&&card){
   const variant=form.dataset.variant
   if(variant==='2')form.querySelector('.connect19').append(card)
   if(['4','6'].includes(variant))form.querySelector('.connect19').prepend(card)
 }
 const goods=new URLSearchParams(location.search).get('goods')
 if(/^[1-6]$/.test(goods))document.documentElement.dataset.goods=goods
})()
;(()=>{
 if(document.documentElement.dataset.goods!=='5')return
 function pairs20(){
  for(const a of document.querySelectorAll('.goodsGrid article .objectPhoto')){
   if(a.parentElement.nextElementSibling?.classList.contains('pair20')||!a.querySelector('.live18'))continue
   const frame=a.parentElement,group=document.createElement('div')
   group.className='pair20'
   const first=document.createElement('button'),second=document.createElement('button')
   for(const [which,b,label] of [[false,first,'Предмет'],[true,second,a.querySelector('.tag18')?.textContent?.includes('логотип')?'С логотипом':'Ещё фото']]){
    b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(!which))
    b.onclick=()=>{frame.classList.toggle('showLive20',which);first.setAttribute('aria-pressed',String(!which));second.setAttribute('aria-pressed',String(which))}
    group.append(b)
   }
   frame.after(group)
  }
 }
 pairs20()
 const grid=document.querySelector('.goodsGrid')
 if(grid)new MutationObserver(pairs20).observe(grid,{childList:true})
})()
document.querySelector('.showGrid20')?.addEventListener('click',()=>{
 const filter=topGroup
 stack(()=>show(filter?popularLabels[filter]:'Чаще всего заказывают','<div class="grid reviewGrid20">'+popular20(filter).map(k=>product(k)).join('')+'</div>',true))
})

document.addEventListener('click',e=>{
 const btn=e.target.closest('.batch22 button')
 if(!btn)return
 const controls=btn.parentElement,grid=controls.previousElementSibling
 const ids=controls.dataset.next?controls.dataset.next.split(',').map(Number):[]
 const add=ids.splice(0,6)
 let from=grid.children.length
 if(grid.id==='kits'){
  if(!grid.classList.contains('grid22')){
   const edge=grid.getBoundingClientRect().right
   const firstHidden=Array.from(grid.children).findIndex(el=>el.getBoundingClientRect().right>edge+1)
   if(firstHidden>=0)from=firstHidden
   else if(!ids.length&&!add.length)from=0
  }
  grid.classList.add('grid22')
  grid.scrollLeft=0
 }
 grid.insertAdjacentHTML('beforeend',add.map(i=>relatedCard22(i,controls.dataset.key)).join(''))
 controls.dataset.next=ids.join(',')
 if(!ids.length)btn.remove()
 if(grid.id==='kits')updateArrows()
 sync()
 const added=grid.children[from]
 if(added){
  added.querySelector('a')?.focus({preventScroll:true})

 }
})

;(()=>{
 const form=document.querySelector('#shipForm23')
 if(!form)return
 const find=id=>document.getElementById(id+'23')
 const city=find('city'),away=find('away'),addr=find('addr'),km=find('km'),vehicle=find('vehicle'),map=find('map'),mark=find('mark'),hint=find('hint'),math=find('math'),sum=find('sum')
 const pts=find('ring').getAttribute('points').split(' ').map(p=>p.split(',').map(Number))
 const outside=form.querySelector('.dist23')
 const towns=[...find('townList').options]
 const guide=document.querySelector('.guide20')
 let ticking=false
 function avoid(){
  if(!guide||ticking)return
  ticking=true
  requestAnimationFrame(()=>{
   ticking=false
   const f=form.getBoundingClientRect(),g=guide.getBoundingClientRect()
   guide.classList.toggle('overForm23',f.right>g.left&&f.top<g.bottom&&f.bottom>g.top)
  })
 }
 window.addEventListener('scroll',avoid,{passive:true})
 window.addEventListener('resize',avoid)
 if('ResizeObserver' in window)new ResizeObserver(avoid).observe(form)
 avoid()
 let far=false,estimated=false,uncertain=false
 const cargo=$('#cargo32'),grand=$('#grand32'),qty32=$('#units'),box32=$('#example')
 function selection(){
   const key=$('.seatDetail').dataset.key,qty=qty32.valueAsNumber,ok=qty32.validity.valid
   const kit=cargo.value==='kit'
   const entries=kit?JSON.parse(box32.querySelector('[data-act=customSet]').dataset.items):{[key]:qty}
   const good=ok&&(!kit||!box32.querySelector('input[type=number]:invalid'))
   const cost=good?Object.entries(entries).reduce((a,[id,n])=>a+amountFor24(id,n),0):0
   return {entries,ok:good,cost,lines:good?Object.entries(entries).map(([id,n])=>db[id][0]+' × '+n+' шт.'):[]}
 }
 function render(){
  const [base,rate]=vehicle.value.split(',').map(Number),distance=far?Number(km.value):0
  const basket=selection(),free=basket.ok&&basket.cost>=350000
  const n=qty32.valueAsNumber
  const q36=$('#count36'),kit36=cargo.value==='kit'
  if(q36.value!==qty32.value)q36.value=qty32.value
  $('#units36').textContent=kit36?'Гостей':'Стульев, шт.'
  $('#detail36').textContent=basket.ok?(kit36?Object.entries(basket.entries).map(([id,q],i)=>({'ps-197d9873':'Стулья','ps-817ecafe':'Стулья','ps-0bc1a8e5':'Стулья'}[id]||(db[id][0].startsWith('Банкетный стол')?'Столы':db[id][0].startsWith('Тарелка')?'Тарелки':'Фужеры'))+' × '+q).join(' · '):price(unitRate21($('.seatDetail').dataset.key,n))+' × '+n+' шт.')+' · от '+price(basket.cost):'Введите количество от 1 до 99 999'
  window.move36?.(basket.cost)
  const key=$('.seatDetail').dataset.key
  $('#min32').textContent=qty32.validity.valid&&amountFor24(key,n)>=350000?'бесплатно':'от '+price(+vehicle.options[0].value.split(',')[0])
  let fee=base+rate*distance,amount=price(fee),details=far?price(base)+' + '+distance+' км × '+price(rate)+'/км':'В пределах МКАД'
  if(far&&(!km.value||!km.validity.valid)){fee=null;amount='Укажите км';details=price(base)+' + '+price(rate)+' за км за МКАД'}
  else if(free&&distance<=200){fee=0;amount='Бесплатно';details='Стоимость аренды от 350 000 ₽'}
  else if(distance>200){fee=null;amount='По запросу';details='Для маршрутов дальше 200 км нужен отдельный расчёт.'}
  if(uncertain){fee=null;amount='Уточните зону';details='Выберите площадку или укажите зону вручную.'}
  sum.textContent=amount
  math.textContent=details
  grand.textContent=!basket.ok?'Уточните количество':fee===null?(distance>200||uncertain?'По запросу':'…'):'от '+price(basket.cost+fee)
  form.querySelector('[type=submit]').disabled=!basket.ok
 }
 window.drawShip32=render
 cargo.onchange=render
 const popup=document.getElementById('ship34')
 const close34=document.getElementById('close34')
 const stage34=document.querySelector('.seatDetail')
 let pending34=null
 new MutationObserver(()=>{
  if(!pending34||stage34.hasAttribute('aria-busy'))return
  const scope=pending34
  pending34=null
  if(stage34.dataset.key===pendingFrom34)return
  open34(scope)
 }).observe(stage34,{attributes:true,attributeFilter:['aria-busy']})
 let pendingFrom34
 function open34(scope){
  if(stage34.hasAttribute('aria-busy')){
   pending34=scope
   pendingFrom34=stage34.dataset.key
   return
  }
  cargo.value=scope
  render()
  popup.showModal()
  popup.scrollTop=0
  close34.focus({preventScroll:true})
 }
 for(const btn of document.querySelectorAll('[data-jump32]'))btn.onclick=()=>open34(btn.dataset.jump32)
 close34.onclick=()=>popup.close()
 popup.addEventListener('click',e=>{if(e.target===popup)popup.close()})
 if(location.hash==='#delivery')open34('chairs')
 window.addEventListener('hashchange',()=>{if(location.hash==='#delivery')open34('chairs')})
 function unknown(flag){
  uncertain=flag
  for(const button of [city,away])button.setAttribute('aria-pressed',String(!flag&&(button===away)===far))
  if(flag){mark.style.display='none';outside.hidden=km.disabled=true;km.required=false;km.value='';estimated=false}
  render()
 }
 function zone(isFar){
  uncertain=false
  far=isFar
  city.setAttribute('aria-pressed',String(!far))
  away.setAttribute('aria-pressed',String(far))
  form.closest('.ship23').classList.toggle('outside23',far)
  outside.hidden=km.disabled=!far
  km.required=far
  render()
 }
 function manual(isFar){
  mark.style.display='none'
  hint.textContent='Укажите адрес для менеджера. Зону можно выбрать на карте.'
  if(estimated)km.value=''
  estimated=false
  zone(isFar)
  if(isFar)km.focus({preventScroll:true})
 }
 function locate(x,y){
  let inside=false,best=Infinity
  for(let n=1;n<pts.length;n++){
   const [a,b]=pts[n-1],[c,d]=pts[n],dx=c-a,dy=d-b
   if((b>y)!==(d>y)&&x<a+dx*(y-b)/dy)inside=!inside
   const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)))
   best=Math.min(best,Math.hypot(x-a-dx*t,y-b-dy*t))
  }
  mark.setAttribute('transform','translate('+x+' '+(x===320&&y===265?255:y)+')')
  mark.style.display=''
  km.value=inside?'':String(Math.max(1,Math.round(best/11.4)))
  estimated=!inside
  hint.textContent=inside?'Точка в пределах МКАД. Улицу и дом укажите для менеджера.':'На карте расстояние по прямой. Ниже можно указать пробег по дороге.'
  zone(!inside)
 }
 city.onclick=()=>manual(false)
 away.onclick=()=>manual(true)
 map.addEventListener('click',e=>{
  const town=towns.find(o=>o.value===e.target.textContent&&e.target.closest('.town23'))
  if(!addr.value.trim()||towns.some(o=>o.value.toLowerCase()===addr.value.trim().toLowerCase()))addr.value=town?.value||''
  if(town){locate(...town.dataset.p.split(',').map(Number));return}
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
  locate(p.x,p.y)
 })
 addr.addEventListener('input',()=>{
  const text=addr.value.trim().toLowerCase().replace(/^г\.?\s+/,'')
  const town=towns.find(o=>o.value.toLowerCase()===text)
  if(town)locate(...town.dataset.p.split(',').map(Number))
  else hint.textContent=estimated?'Расстояние по прямой. Уточните километры по дороге.':'Зону и расстояние задайте вручную или отметьте точку на карте.'
 })
 km.addEventListener('input',()=>{estimated=false;hint.textContent='Используем введённое расстояние по дороге.';render()})
 vehicle.onchange=render

 window.ship36={locate,zone,render,unknown, approx:v=>estimated=v, info:()=>({far,estimated,uncertain,items:selection().entries,cost:selection().cost})}
 form.addEventListener('submit',e=>{
  e.preventDefault()
  render()
  if(!form.reportValidity()||form.querySelector('[type=submit]').disabled)return
  document.querySelector('#ship34')?.close()
  window.offer36({...window.ship36.info(),delivery:true})
 })
 document.querySelector('dialog')?.addEventListener('close',render)
 window.addEventListener('pageshow',render)
 render()
})()
