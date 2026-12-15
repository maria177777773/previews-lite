/* Load only the contours needed by arriving cards and by the current viewport. */
;(()=>{
 const assets=new URL('media/contours39/',document.currentScript.src)
 const seen=new Set((document.querySelector('style[data-contours39]')?.dataset.contours39||'').split(' '))
 const pending=new Set()
 const select='.ph18'
 function load(img){
  const key=img.dataset.obj||Array.from(img.classList).find(s=>/^(?:ps-[a-f\d]{8}|did-\d\d)$/.test(s))
  if(!key||seen.has(key))return
  const part=key.startsWith('did-')?'did':key.slice(3,5)
  if(!/^(?:did|[a-f\d]{2})$/.test(part)||pending.has(part))return
  pending.add(part)
  const link=document.createElement('link')
  link.rel='stylesheet'
  link.href=new URL(part+'.css',assets).href
  link.onerror=()=>pending.delete(part)
  document.head.append(link)
 }
 const watches='IntersectionObserver' in window?new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){load(e.target);watches.unobserve(e.target)}
 },{rootMargin:'440px'}):null
 function watch(e){if(watches)watches.observe(e);else load(e)}
 function scan(el){
  if(el.nodeType!==1)return
  if(el.matches(select))watch(el)
  el.querySelectorAll(select).forEach(watch)
 }
 scan(document.body)
 const helper=document.querySelector('.guide20')
 let ticking=false
 function avoid(){
  if(!helper||ticking)return
  ticking=true
  requestAnimationFrame(()=>{
   ticking=false
   const launcher=helper.querySelector('.open20')
   if(!launcher||launcher.getAttribute('aria-expanded')==='true')return
   const rect=launcher.getBoundingClientRect()
   const x=rect.left+rect.width/2,y=rect.top+rect.height/2
   let overlap=false
   for(const [dx,dy] of [[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4],[.3,.3],[-.3,.3],[-.3,-.3],[.3,-.3]]){
    if(document.elementsFromPoint(x+rect.width*dx,y+rect.height*dy).some(e=>!helper.contains(e)&&e.closest('button,input,select,textarea,a[href],summary,.spot,.stepper,.trust span,.quickForm .legal,.footline'))){overlap=true;break}
   }
   helper.classList.toggle('guideClear39',overlap)
  })
 }
 new MutationObserver(list=>{
  for(const record of list){
   if(record.type==='attributes'){
    const el=record.target
    if(record.attributeName==='src'&&el.matches('img[srcset]')&&!el.srcset.includes(el.getAttribute('src')+' ')){
     el.removeAttribute('srcset');el.removeAttribute('sizes')
    }
    if(el.matches(select))watch(el)
   }
   else record.addedNodes.forEach(scan)
  }
  avoid()
 }).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class','data-obj','aria-expanded','src']})
 if(helper){
  document.addEventListener('scroll',avoid,{passive:true,capture:true})
  window.addEventListener('resize',avoid,{passive:true})
  avoid()
 }
})()

;(() => {
  const bar = document.querySelector('header .nav')
  if (!bar || bar.querySelectorAll('nav > a').length < 6 || document.querySelector('script[src*="pick44/menu.js"]')) return
  const nav = bar.querySelector('nav')
  const tools = bar.querySelector('.tools')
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
  if (location.pathname.includes('/gotovye-nabory/')) kits.setAttribute('aria-current','page')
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
    if (!source?.querySelector('img:not(.qr21)')) continue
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
