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
 const k=$('.seatDetail')?.dataset.key
 if(k){
  const count=Number($('#units').value)
  return [db[k][0]+extra18(k)+', '+count+(db[k][2]===15?' чел. за ':' шт. за ')+db[k][4]+'. Сумма от '+price(count*db[k][1])+' без доставки.',new URL(itemHref(k),document.baseURI).href].join('\n')
 }
 const event=$('[data-event]')?.dataset.event||mode
 const what=occName(event)||$('main[data-topic]')?.dataset.topic
 const branded=tender18(),own=new URLSearchParams(location.search).get('sku')
 if(branded&&document.getElementById('puff'))return ['Прошу рассчитать оформление.',branded,own&&Object.hasOwn(db,own)&&window.getPuffDesign?.().id===model19(own)?new URL(itemHref(own),document.baseURI).href:''].filter(Boolean).join('\n')
 return [what?'Интересует '+what+'.':'Подберите оборудование для мероприятия.',tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('?')[0]].filter(Boolean).join('\n')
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
  return ['Здравствуйте!'+(person?' Меня зовут '+person+'.':''),info(),event?'Событие: '+event:'',phone?'Телефон: '+phone:'',discount?'Хочу получить скидку 5% на заказ через форму.':''].filter(Boolean).join('\n')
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
  if(sort.value!=='0')parsed.sort((a,b)=>Number(sort.value)*(a.fee-b.fee))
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
  show.textContent='Показать ещё '+Math.min(16,Math.max(0,count-limit))
  none.hidden=!!count
  $('#num17').textContent=count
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
  const options=[...cats.slice(0,2),...hits].slice(0,5)
  list.innerHTML=options.map(({i,k},n)=>{
   const href=k?itemHref(k):catURL(i),name=k?db[k][0]:categories[i]
   const detail=k?'от '+price(db[k][1])+' за '+safe(db[k][4]):'Раздел каталога'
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
  if(!term||suggestions.length)all()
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
  toggle(cart.some(r=>r.id===k&&r.brand))
  b.addEventListener('click',()=>{
   const active=!hasBrand18(k)
   toggle(active)
   const r=cart.find(x=>x.id===k)
   if(r){r.brand=active;save('prokat-smeta',cart)}
   if(['stoyki','shatry','puff'].includes(ph18[k][3]))document.querySelector('[data-act="frame:'+(active?'1':'0')+'"]')?.click()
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
    const field=document.querySelector('#order [name="event"]')
    if(!field.value)field.value='Оформление стенда'
    document.getElementById('order').scrollIntoView({block:'center'})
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
 if(qty&&link&&model19(sku)){
   const syncLink=()=>{
    const url=new URL(link.href)
    url.searchParams.set('qty',qty.validity.valid?qty.value:'1')
    link.href=url.href
   }
   qty.addEventListener('input',syncLink)
   document.addEventListener('click',e=>{if(e.target.closest('.checkout19 button'))syncLink()})
   syncLink()
 }
 const designer=$('#puff')
 if(!designer)return
 const orderLink=$('#puffOrder')
 orderLink.href=location.pathname+location.search+'#order'
 const note=$('#quoteText')
 const refresh=()=>{const t=tender18();note.textContent=t;note.hidden=!t}
 window.addEventListener('load',refresh,{once:true})
 document.addEventListener('puffchange',refresh)
 orderLink.addEventListener('click',refresh)
})()
