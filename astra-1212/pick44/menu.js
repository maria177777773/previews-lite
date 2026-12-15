(() => {
  const bar = document.querySelector('header .nav')
  if (!bar) return
  const nav = bar.querySelector('nav')
  const tools = bar.querySelector('.tools')
  const sets = '../pick44/sets/?v=2'
  const home = '../pick44/?menu=1'
  document.querySelectorAll('a[href="gotovye-nabory/"]').forEach(a => a.href = sets)
  document.querySelectorAll('a.logo').forEach(a => a.href = home)
  const [kits, holidays, branding, venues, personnel, catering] = nav.children
  const services = [branding, venues, personnel, catering]
  const icons = [
    'M3 4h9l9 9-8 8-10-10Z M9 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0',
    'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    'M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M17 5a4 4 0 0 1 0 7m1 3q4 1 4 6',
    'M12 5V3m-2 0h4M3 16a9 9 0 0 1 18 0M2 16h20M4 20h16'
  ]
  const icon = d => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'
  const arrow = icon('M6 9l6 6 6-6')
  const group = document.createElement('div')
  group.className = 'services44'
  group.innerHTML = '<button type="button" aria-expanded="false" aria-controls="serviceList44">Услуги' + arrow + '</button><div id="serviceList44" class="links44" hidden></div>'
  const [trigger, links] = group.children
  services.forEach((a,i) => {
    a.insertAdjacentHTML('afterbegin',icon(icons[i]))
    links.append(a)
  })
  nav.replaceChildren(group, kits, holidays)
  nav.setAttribute('aria-label','Разделы сайта')
  if (location.pathname.includes('/pick44/sets/')) kits.setAttribute('aria-current','page')
  bar.classList.add('nav44')

  let hover = false, timer
  function toggle(open, byHover = false) {
    clearTimeout(timer)
    links.hidden = !open
    hover = byHover
    trigger.setAttribute('aria-expanded', String(open))
  }
  group.addEventListener('pointerenter', e => {
    clearTimeout(timer)
    if (e.pointerType === 'mouse' && links.hidden) toggle(true, true)
  })
  group.addEventListener('pointerleave', () => {
    if (hover && !links.contains(document.activeElement)) timer = setTimeout(() => toggle(false), 160)
  })
  trigger.onclick = () => toggle(links.hidden || hover)
  group.onkeydown = e => {
    if (e.key === 'ArrowDown' && e.target === trigger) {
      e.preventDefault()
      toggle(true)
      links.firstElementChild.focus()
    }
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !links.hidden) {
      toggle(false)
      trigger.focus()
    }
  })
  const outside = e => { if (!group.contains(e.target)) toggle(false) }
  document.addEventListener('pointerdown', outside)
  document.addEventListener('focusin', outside)

  const chats = document.createElement('div')
  chats.className = 'chats44'
  for (const [type,label] of [['telegram','Telegram'], ['max','Max']]) {
    const source = document.querySelector('.channel.' + type)
    const chat = source.cloneNode(false)
    chat.className = 'chat44'
    chat.title = label
    chat.setAttribute('aria-label',label)
    chat.append(source.querySelector('img:not(.qr21)').cloneNode())
    chats.append(chat)
  }
  tools.prepend(chats)
  // Основной скрипт при каждой синхронизации обновляет число в корзине.
  const heart = tools.querySelector('[data-act="fav"]')
  const count = heart.querySelector('i')
  function refresh() {
    count.textContent = fav.size
    heart.setAttribute('aria-label', 'Избранное · ' + fav.size)
  }
  refresh()
  new MutationObserver(refresh).observe(tools.querySelector('.bag strong'), {childList:true})

  // Сохраняем встроенные диалог, возврат, закрытие и обработку кнопок.
  const dialog = document.querySelector('dialog')
  new MutationObserver(() => {
    const list = dialog.querySelector('.menuList')
    if (!list) return
    const catalog = list.querySelector('[data-act="catalog"]')
    catalog.firstChild.textContent = 'Каталог '
    const details = document.createElement('details')
    details.innerHTML = '<summary>Услуги' + arrow + '</summary>'
    details.append(links.cloneNode(true))
    details.lastChild.removeAttribute('id')
    details.lastChild.hidden = false
    const line = chats.cloneNode(true)
    line.append(tools.querySelector('.call39').cloneNode(true))
    const actions = ['search','fav','cart'].map((act,i) => {
      const row = catalog.cloneNode(true)
      row.dataset.act = act
      row.firstChild.textContent = ['Поиск','Избранное · ' + fav.size, 'Корзина · ' + tools.querySelector('.bag strong').textContent][i]
      return row
    })
    list.classList.add('mobile44')
    list.replaceChildren(catalog,details,kits.cloneNode(true),holidays.cloneNode(true),line,...actions)
  }).observe(dialog,{childList:true})
})()
;(() => {
 function route(root){
  for(const a of root.querySelectorAll('a[href="ploshchadki/"],a[href="svadba/"],a[href^="svadba/#"]')){
   if(a.getAttribute('href')==='ploshchadki/'){
    a.href='../pick44/map/'
    const note=a.querySelector('.svcTitle + p')
    if(note)note.textContent='При бронировании через нас вы получите скидку 5% и бесплатное администрирование на площадке.'
   }else a.href='../pick44/svadba/'+a.hash
  }
 }
 route(document)
 new MutationObserver(()=>route(document)).observe(document.body,{childList:true,subtree:true})
 document.addEventListener('submit',e=>{
   if(e.target.matches('.quickForm,form:has(input[type="tel"])')&&!e.target.matches('.form44')){
    e.preventDefault();e.stopImmediatePropagation()
    const b=e.target.querySelector('button[type="submit"]')
    if(b)b.textContent='Это пример, заявка не отправлена'
   }
 },true)
})()
;(()=>{
 const loft=location.pathname.includes('/pick44/map/loft/')
 for(const a of document.querySelectorAll('a[href="./"],a[href="#top"]')) {
   if(!a.closest('.crumbs,.nav'))continue
   a.href='../pick44/?menu=1'
 }
 if(!loft)return
 const dialog=document.querySelector('dialog')
 new MutationObserver(()=>{
  const form=dialog.querySelector('.quickForm')
  if(!form||form.dataset.booking)return
  form.dataset.booking=1
  const p=document.createElement('p');p.className='booking44'
  p.textContent='При бронировании через нас вы получите скидку 5% и бесплатное администрирование на площадке.'
  form.before(p)
  const ticket=form.querySelector('.voucher20')
  if(ticket)ticket.innerHTML='<strong>−5%</strong><span>Скидка на бронирование<small>Администрирование бесплатно</small></span>'
 }).observe(dialog,{childList:true})
})()
