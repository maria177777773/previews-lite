;(()=>{
 'use strict'
 const q=(s,r=document)=>r.querySelector(s)
 const holder=q('#sets .pick43,.finder .pick43,#packs15 .pick43')
 if(!holder)return
 const mount=document.createElement('div')
 holder.hidden=true;holder.style.display='none'
 holder.after(mount)
 const embedded=!q('#sets #kits')
 if(!mount)return
 const panel=document.createElement('nav'), popup=document.createElement('dialog')
 panel.id=embedded?'hidden44':'compare44'; panel.setAttribute('aria-label','Сравнение вариантов')
 popup.id='demo44';popup.setAttribute('aria-labelledby','title44')
 document.body.append(panel,popup)
 mount.className='banner44';mount.id='pick'
 const plan=[
  ['Личный подбор','Портрет, предложение менеджера и одно действие.'],
  ['Короткая строка','Компактный вариант между наборами и каталогом.'],
  ['Приглашение','Крупный портрет и акцент на скидке за заявку.'],
  ['Диалог','Сразу можно написать в мессенджер или попросить звонок.'],
  ['Своя комплектация','Показываем, какие детали набора можно изменить.'],
  ['Выбор задачи','Сначала выбираем, что изменить, затем открываем форму.']
 ]
 const forms=['Личная консультация','Портрет слева','Отрывной купон','Выбор связи','Заявка в одну строку','Состав набора']
 const stateKey='manager-review-44'
 function saved(){try{return JSON.parse(localStorage.getItem(stateKey))||{}}catch{return {}}}
 const state=Object.assign({hidden:[],mini:false},saved())
 const pick=n=>/^[1-6]$/.test(n)?Number(n):1
 const addr=new URL(location.href)
 let v=pick(addr.searchParams.get('v')),f=pick(addr.searchParams.get('f')||v)
 if(embedded||addr.searchParams.has('menu')){v=1;f=2;}
 const direct=addr.searchParams.get('open')==='1'
 const openingMenu=embedded||addr.searchParams.has('menu')
 if(openingMenu)panel.hidden=true
 const keep=()=>{try{localStorage.setItem(stateKey,JSON.stringify(state))}catch{}}
 const updateURL=()=>{
  if(openingMenu)return
  const url=new URL(location.href)
  url.searchParams.set('v',v);url.searchParams.set('f',f)
  if(popup.open)url.searchParams.set('open',1);else url.searchParams.delete('open')
  history.replaceState(null,'',url)
 }
 const portrait=(kind='')=>`<div class="person44 ${kind}"><img width="1254" height="1254" alt="Менеджер по подбору оборудования" src="../pick44/manager.png" fetchpriority="high"></div>`
 const spark=`<svg aria-hidden="true" viewBox="0 0 200 140" class="spark44"><path d="M25 14Q27 29 40 30Q27 31 25 46Q23 31 10 30Q23 29 25 14" fill="#ffb52e"/><path d="M182 50Q184 61 194 62Q184 63 182 74Q180 63 170 62Q180 61 182 50" fill="#ef335e"/><path d="M145 7l4 10m16-3-7 9m15 6-10 2" fill="none" stroke="#00928e" stroke-width="4" stroke-linecap="round"/></svg>`
 const art=()=>`<div class="art44">${spark}${portrait()}</div>`
 const btn=t=>`<button type="button" class="cta44" data-open44 aria-haspopup="dialog">${t} ${I('arrow')}</button>`
 const chats=()=>`<div class="messengers44">${orderChannel('telegram','Telegram',contact.tg)}${orderChannel('max','Max',contact.max)}</div>`
 const options=['Изменить состав','Уложиться в бюджет','Изменить число гостей']
 let goal=0
 const topic=()=>{
   const slug=q('#packFinder')?.elements.namedItem('povod')?.value || (embedded?q('main')?.dataset.event:mode)
   return Object.hasOwn(genitive,slug)?' для '+genitive[slug]:''
 }
 const chooser=()=>`<div class="chips44" role="group" aria-label="Что изменить">${options.map((t,i)=>`<button type="button" aria-pressed="${i===goal}" data-goal="${i}">${t}</button>`).join('')}</div>`
 function message(){return ['Помогите подобрать набор'+topic()+'.',nGuests?'Гостей '+nGuests:'',v===6||f===6?options[goal]:''].filter(Boolean).join('\n')}
 const desc=document.createElement('div')
 desc.className='desc44'
 if(!openingMenu)mount.after(desc)
 function banner(){
  const copy=(title,p,extra='')=>`<div class="copy44"><h2>${title}</h2><p>${p}</p>${extra}</div>`
  const lines=[
   ()=>art()+copy('Нужно что-то изменить в наборе?','Соберём набор под вас с учётом площадки, числа гостей и бюджета.')+btn('Обсудить с менеджером'),
   ()=>portrait('round44')+copy('Хотите заменить часть набора?','Менеджер поможет убрать лишнее, добавить нужное и пересчитает стоимость.')+btn('Изменить набор'),
   ()=>copy('Ваш праздник.<br>Ваш набор.','Менеджер подберёт всё для вашего события. Оставьте заявку через форму и получите скидку 5%.',btn('Получить скидку 5%'))+art(),
   ()=>portrait('round44')+copy('Обсудим ваш праздник?','Напишите менеджеру или оставьте телефон. Подберём набор специально для вас.')+`<div class="linkGroup44">${chats()}${btn('Попросить перезвонить')}</div>`,
   ()=>copy('Нужен другой набор?','Наш менеджер подберёт всё под вашу задачу, от пары стульев до целой площадки.',btn('Собрать свой набор'))+`<div class="stamp44">−5%<small>при заказе<br>через форму</small></div>`+art(),
   ()=>portrait('round44')+copy('Что изменим в наборе?','Выберите, с чем помочь. Наш менеджер предложит свой вариант.',chooser())+btn('Обсудить с менеджером')
  ]
  mount.dataset.v=v;mount.innerHTML=lines[v-1]()
  desc.innerHTML=`<b>V${v} · ${plan[v-1][0]}</b><span>${plan[v-1][1]}</span>`
  connectChat(mount,message)
 }
 const fields=()=>`<div class="fields44"><label>Имя<input name="client" autocomplete="given-name" placeholder="Как вас зовут?" maxlength="70"></label><label>Телефон<span class="number44"><input type="tel" name="phone" inputmode="tel" required maxlength="22" autocomplete="tel" placeholder="+7 (___) ___-__-__"></span></label></div>`
 const main=()=>`<button class="cta44" type="submit">Получить скидку 5% ${I('arrow')}</button>`
 const agree=()=>`<label class="agree44"><input type="checkbox" name="consent" required checked><span>Я даю согласие на <a href="politika/" target="_blank" rel="noopener">обработку данных</a></span></label>`
 const offer=()=>`<div class="ticket44"><b>−5%</b><span>Скидка на заказ<small>При заявке через форму</small></span></div>`
 const head=(title,text)=>`<div class="head44"><h2 id="title44">${title}</h2><p>${text}</p></div>`
 const or=()=>`<div class="or44">Или напишите менеджеру</div>`
 const show=(initial=false)=>{
  const subject=topic()||' для вашего события'
  const body=[
   ()=>`<div class="intro44">${portrait('round44')}${head('Подберём набор'+subject,'Менеджер позвонит, уточнит детали и предложит варианты в вашем бюджете.')}</div>${fields()}${main()}${agree()}${or()}${chats()}`,
   ()=>`<div class="intro44">${head('Соберём набор'+(topic()||' под вас'),'Наш менеджер подберёт оборудование под вашу площадку, число гостей и бюджет.')}${art()}</div><div class="right44">${fields()}${main()}${agree()}${or()}${chats()}</div>`,
   ()=>`<div class="intro44">${head('Рассчитаем ваш набор','Менеджер подберёт оборудование'+subject+' и назовёт стоимость с доставкой.')}${portrait('round44')}</div>${offer()}${fields()}${main()}${agree()}${chats()}`,
   ()=>`<div class="intro44">${portrait('round44')}${head('Как вам удобнее?','Обсудите с менеджером, что включить в набор'+subject+'.')}</div><div class="tabs44"><button type="button" data-way="tel" aria-pressed="true">Перезвоните мне</button><button type="button" data-way="chat" aria-pressed="false">Написать в чат</button></div><div class="call44">${fields()}${main()}${agree()}</div><div class="write44" hidden><p>Выберите мессенджер для разговора с менеджером.</p>${chats()}</div>`,
   ()=>`<div class="intro44">${art()}${head('Что понадобится на празднике?','Менеджер подберёт набор'+subject+' и рассчитает стоимость. Скидка 5% при заказе через форму.')}</div><div class="row44">${fields()}${main()}</div><div class="last44">${agree()}${chats()}</div>`,
   ()=>`<div class="intro44">${portrait('round44')}${head('Что для вас важнее?','Менеджер учтёт ваш выбор и предложит состав набора'+subject+'.')}</div>${chooser()}${fields()}${main()}${agree()}${chats()}`
  ]
  if(!popup.open){popup.showModal();popup.append(panel)}
  q('.shell44',popup)?.remove()
  popup.insertAdjacentHTML('beforeend',`<div class="shell44"><form class="form44" data-f="${f}"><button type="button" class="close44" aria-label="Закрыть форму">${I('x')}</button>${body[f-1]()}</form></div>`)
  const form=q('.form44',popup)
  connectChat(form,message)
  form.onsubmit=e=>{
   e.preventDefault()
   if(form.elements.phone.value.replace(/\D/g,'').length!==11){
    form.elements.phone.setCustomValidity('Введите номер телефона полностью');form.reportValidity();return
   }
   form.innerHTML=`<div class="done44">${portrait('round44')}${head('Это пример формы','Заявка не отправлена. Можно вернуться и сравнить другие варианты.')}<button type="button" class="cta44" data-back>К вариантам</button></div>`
   form.dataset.f=0
  }
  form.oninput=()=>form.elements.phone?.setCustomValidity('')
  popup.scrollTop=0;toolbar()
  if(initial)q('.close44',popup).focus({preventScroll:true})
 }
 function center(){
  const r=mount.getBoundingClientRect()
  window.scrollTo({top:window.scrollY+r.top-Math.max(114,(innerHeight-r.height)*.52),behavior:'instant'})
 }
 const hide=()=>{document.body.append(panel);popup.close();toolbar();if(!openingMenu)center();q('[data-open44]',mount).focus({preventScroll:true})}
 popup.addEventListener('cancel',e=>{e.preventDefault();hide()})
 popup.addEventListener('click',e=>{
  if(e.target===popup||e.target.closest('.close44,[data-back]'))hide()
  const b=e.target.closest('[data-way]')
  if(b){
   const tel=b.dataset.way==='tel'
   q('.call44',popup).hidden=!tel;q('.write44',popup).hidden=tel
   popup.querySelectorAll('[data-way]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  }
 })
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-open44]'))show(true)
  const b=e.target.closest('[data-goal]')
  if(b){goal=Number(b.dataset.goal);document.querySelectorAll('[data-goal]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.goal===goal)))}
 })
 const selected=()=>popup.open?f:v
 const key=()=>popup.open?'Ф':'V'
 function toolbar(){
  const k=key(),cur=selected()
  const options=plan.map((_,i)=>i+1).filter(n=>!state.hidden.includes(k+n)||cur===n)
  panel.classList.toggle('mini',state.mini)
  panel.innerHTML=`<span class="drag-handle"><i class="drag-grip"></i>${popup.open?'Форма':'Плашка'}</span><div class="nums44">${options.map(n=>`<button type="button" data-n="${n}" title="${popup.open?forms[n-1]:plan[n-1][0]}" aria-pressed="${cur===n}">${k}${n}</button>`).join('')}</div><div class="tools44"><button data-hide title="Убрать текущий вариант" aria-label="Убрать вариант" ${options.length<2?'disabled':''}>×</button>${state.hidden.length?'<button data-restore title="Вернуть все варианты" aria-label="Вернуть все варианты">↺</button>':''}<button data-switch>${popup.open?'К плашкам':'Форма '+f}</button><button data-copy title="Скопировать выбор">Выбрать V${v} + Ф${f}</button></div><button data-mini aria-label="${state.mini?'Развернуть':'Свернуть'} сравнение">${state.mini?'V'+v+' + Ф'+f+' ▾':'−'}</button>`
  updateURL()
 }
 function switchTo(n){
  if(popup.open){f=n;show()}
  else{v=n;f=state.hidden.includes('Ф'+n)?(forms.findIndex((_,i)=>!state.hidden.includes('Ф'+(i+1)))+1||1):n;banner();toolbar();center()}
 }
 panel.onclick=async e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.hasAttribute('data-n'))switchTo(+b.dataset.n)
  if(b.hasAttribute('data-switch'))popup.open?hide():show(true)
  if(b.hasAttribute('data-mini')){state.mini=!state.mini;keep();toolbar()}
  if(b.hasAttribute('data-hide')){
   state.hidden=[...new Set([...state.hidden,key()+selected()])];keep()
   const next=Array.from(panel.querySelectorAll('[data-n]')).map(x=>+x.dataset.n).filter(i=>i!==selected())
   switchTo(next.find(i=>i>selected())||next[0])
  }
  if(b.hasAttribute('data-restore')){state.hidden=[];keep();toolbar()}
  if(b.hasAttribute('data-copy')){
   const text='Утверждаю плашку V'+v+' «'+plan[v-1][0]+'» и форму Ф'+f+' «'+forms[f-1]+'» для подбора наборов.'
   try{await navigator.clipboard.writeText(text);b.textContent='Выбор скопирован';setTimeout(toolbar,2000)}catch{window.prompt('Скопируйте ваш выбор',text)}
  }
 }
 new MutationObserver(banner).observe(q('#kits,#setResults,#packs15 .fullKits')||holder,{childList:true})
 banner();toolbar()
 DragPanel.make(panel,{key:'kits44',handle:'.drag-handle',side:'right',top:12})
 history.scrollRestoration='manual'
 if(embedded){
  for(const b of document.querySelectorAll('.shelf28 [data-pick43],.finderHeading [aria-haspopup="dialog"]'))b.onclick=()=>show(true)
 }else if(!openingMenu)center()
 for(const extra of document.querySelectorAll('.shelf28 .pick43')){
  if(extra===holder)continue
  extra.hidden=true;extra.style.display='none'
  const repeat=mount.cloneNode(true)
  repeat.removeAttribute('id')
  extra.after(repeat)
 }
 const order=q('#order')
 if(order){
  order.querySelectorAll('.voucher20[title],button[title]').forEach(x=>x.removeAttribute('title'))
  if(addr.searchParams.get('consult')==='1'){
   const left=q('.connect19',order), title=q('h2',left), detail=q('p',left)
   const talk=document.createElement('div'),bubble=document.createElement('div')
   talk.className='consult45'
   talk.innerHTML=portrait('round44')
   title.textContent='Обсудим ваш праздник?'
   detail.textContent='Расскажите, что вы планируете. Менеджер подберёт набор с учётом площадки, числа гостей и бюджета.'
   bubble.append(title,detail)
   talk.append(bubble)
   left.prepend(talk)
  }
 }
 const jump=()=>{if(!openingMenu||addr.searchParams.has('pick'))center()}
 document.fonts.ready.then(()=>{jump();if(direct)show(true)})
 if(addr.searchParams.has('pick'))window.addEventListener('load',jump)
})()
