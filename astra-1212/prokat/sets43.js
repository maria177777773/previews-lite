;(()=>{
 const one=(s,root=document)=>root.querySelector(s)
 const all=(s,root=document)=>Array.from(root.querySelectorAll(s))
 const rows=grid=>2*Math.max(1,getComputedStyle(grid).gridTemplateColumns.split(' ').length)
 const topic=one('main')?.dataset.event
 const product=one('.seatDetail')?.dataset.key
 const finder=one('#packFinder')
 const home=one('#sets #kits')
 const offer=one('#orderTitle19')
 const selected=()=>{
  const slug=finder?.elements.namedItem('povod')?.value || (home?mode:topic)
  return Object.hasOwn(genitive,slug)?genitive[slug]:''
 }
 const eventText=()=>selected()?' для '+selected():' для вашего события'
 function request(section){
  const itemKey=section.dataset.pickItem||product
  const shelf=section.closest('.shelf28')
  const tag=one('.tabs28 [aria-pressed="true"]:not([data-filter="0"])',shelf||section)
  const limit=one('#filterPacks [aria-pressed="true"]')?.dataset.limit
  const heading=one('h2',section)?.textContent.trim()||''
  const context=[]
  let subject='набор'+eventText(),button='Подобрать набор',title='Не подошёл ни один набор?'
  let intro='Подберём для вас оборудование с учётом числа гостей, площадки и бюджета.'
  if(itemKey){
   const staff=db[itemKey]?.[2]===15
   subject=staff?'программу мероприятия':'набор с выбранным товаром'
   context.push((staff?'Специалист':'Товар')+' · '+(db[itemKey]?.[0]||one('main h1')?.textContent.trim()))
   if(staff){
    title='Нужна другая программа?';button='Подобрать программу'
    intro='Учтём формат праздника, подберём команду и оборудование.'
   }
  }else if(topic==='personal'){
   title='Нужен другой состав команды?';button='Подобрать команду'
   subject='команду для мероприятия';intro='Подберём специалистов под вашу программу и время работы.'
  }else if(topic==='brending'){
   title='Нужна другая промозона?';button='Подобрать промозону'
   subject='промозону с брендингом';intro='Учтём размер площадки, фирменные цвета и бюджет на оформление.'
  }else if(tag){
   subject='набор для вашего события'
  }else if(/^Готовые наборы (с |со )/.test(heading)){
   subject=heading.replace(/^Готовые наборы /,'набор ')
  }
  if(tag)context.push('Событие · '+tag.firstChild.textContent.trim())
  if(finder?.dataset.request21&&!shelf)context.push(finder.dataset.request21)
  if(home&&nGuests)context.push('Количество гостей · '+nGuests)
  if(Number(limit))context.push('Количество гостей · от '+limit)
  if((finder&&one('#setResults .finderEmpty'))||(home&&one('.empty',home))||(section.id==='packs15'&&!one('.kit:not([hidden])',section))){
   title='Соберём набор под ваши условия'
   intro='Учтём выбранные параметры и предложим подходящий состав.'
  }
  return {title,intro,button,subject,context}
 }
 function choose(section){
  const {subject,context}=request(section)
  const note=['Помогите подобрать '+subject+'.',...context,location.href.split('#')[0]].join('\n')
  stack(()=>{
   contactPanel(note)
   one('#panelTitle').textContent='Подобрать '+subject
   const info=one('dialog .orderContext')
   info.textContent=context.length?context.join(' · '):'Оставьте телефон. Менеджер уточнит детали и предложит варианты в вашем бюджете.'
  })
 }
 function attach(section,target){
  const strip=document.createElement('div')
  strip.className='pick43'
  strip.innerHTML='<div><strong></strong><p></p></div><button class="btn red" type="button" aria-haspopup="dialog" data-pick43><span></span>'+I('arrow')+'</button>'
  target.append(strip)
  one('button',strip).onclick=()=>choose(section)
  function update(){
   const {title,intro,button}=request(section)
   one('strong',strip).textContent=title
   one('p',strip).textContent=intro
   one('span',strip).textContent=button
   if(finder&&!section.matches('.shelf28')&&offer)offer.textContent='Подберём набор'+eventText()
  }
  update()
  return update
 }
 // Карточки из того же каталога и в том же порядке, что у кнопки «Показать ещё».
 for(const grid of all('main .relatedKits.list22,main #kits')){
  const controls=grid.nextElementSibling
  if(!controls?.matches('.batch22'))continue
  const rest=controls.dataset.next.split(',').filter(Boolean).map(Number)
  const size=rows(grid)
  const overflow=Array.from(grid.children).slice(size)
  const ids=overflow.map(x=>one('[data-act^="pack:"]',x)?.dataset.act.split(':')[1])
  if(ids.length&&ids.every(Boolean)){
   rest.unshift(...ids)
   overflow.forEach(x=>x.remove())
   if(!one('.grow22',controls))controls.insertAdjacentHTML('afterbegin','<button type="button" class="btn soft grow22">Показать ещё '+I('down')+'</button>')
  }
  const count=Math.max(0,size-grid.children.length)
  grid.insertAdjacentHTML('beforeend',rest.splice(0,count).map(i=>relatedCard22(i,controls.dataset.key)).join(''))
  controls.dataset.next=rest.join(',')
  if(!rest.length)one('.grow22',controls)?.remove()
  if(grid===home)continue
  const section=grid.closest('section')
  attach(section,section)
 }
 for(const section of all('main #packs15')){
  const grid=one('.fullKits',section),buttons=one('.browseAll22',section)
  if(!grid||!buttons)continue
  const cards=all('.kit',grid)
  const more=document.createElement('button')
  more.className='btn soft more43';more.type='button';more.innerHTML='Показать ещё '+I('down')
  buttons.prepend(more)
  const update=attach(section,section)
  let expanded=false
  function render(){
   const min=Number(one('[data-limit][aria-pressed="true"]',section)?.dataset.limit||0)
   const eligible=cards.filter(card=>!min||Number(card.dataset.guests)>=min)
   const size=rows(grid)
   const visible=new Set(expanded?eligible:eligible.slice(0,size))
   for(const card of cards)card.hidden=!visible.has(card)
   more.hidden=expanded||eligible.length<=size
   update()
  }
  more.onclick=()=>{
   const next=cards.find(x=>x.hidden&&Number(x.dataset.guests)>=Number(one('[data-limit][aria-pressed="true"]',section)?.dataset.limit||0))
   expanded=true;render()
   one('a',next||grid)?.focus({preventScroll:true})
   next?.scrollIntoView({block:'start'})
  }
  for(const button of all('[data-limit]',section))button.addEventListener('click',()=>{expanded=false;render()})
  function reveal(){
   if(cards.some(x=>x.id&&'#'+x.id===location.hash)){
    one('[data-limit="0"]',section)?.click()
    expanded=true;render()
   }
  }
  render();reveal();window.addEventListener('hashchange',reveal)
 }
 const main=one('#sets')||one('.finder')
 if(main&&(home||finder)){
  const update=attach(main,main)
  new MutationObserver(update).observe(home||one('#setResults'),{childList:true})
  const button=one('.finderHeading [data-act="toOrder"]',main)
  if(button){button.removeAttribute('data-act');button.setAttribute('aria-haspopup','dialog');button.onclick=()=>choose(main)}
 }
 for(const grid of all('.shelf28 .grid28')){
  if(!one('.kit28',grid))continue
  const shelf=grid.closest('.shelf28')
  const update=attach(shelf,grid.parentElement)
  for(const button of all('[data-filter]',shelf))button.addEventListener('click',update)
 }
 const dialog=one('dialog')
 if(dialog)new MutationObserver(()=>{
  const example=one('.examples:has(.relatedKits)',dialog)
  if(!example||one('.pick43',example))return
  const key=one('[data-act^="orderOne:"]',dialog)?.dataset.act.slice(9)
  if(key)example.dataset.pickItem=key
  attach(example,example)
 }).observe(dialog,{childList:true})
 sync()
})()
