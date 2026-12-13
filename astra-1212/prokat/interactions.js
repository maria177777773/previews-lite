function calendar(){
 const labels=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']
 const now=new Date(Date.now()+10800000)
 const year=now.getUTCFullYear(),m=now.getUTCMonth()
 const eventLink=(key,title,day='')=>L('?occasion='+key+'#sets',(day?'<span>'+day+'</span>':'')+'<b>'+safe(title)+'</b>'+I('next'),'occasionLink','occasion:'+key)
 const extra=[
  [['01','novyj-god','Новый год'],['07','rozhdestvo','Рождество']],
  [],[],[],[],
  [['12','prazdnik-na-ulice','День России'],['1–30','vypusknoj','Выпускные']],
  [['1–10','vypusknoj','Выпускные'],['1–31','svadba','Свадебный сезон'],['1–31','prazdnik-na-ulice','Праздник на улице']],
  [['1–31','koncert-festival','Фестивали'],['1–31','sportivnoe-meropriyatie','Спортивные праздники']],
  [],[],[['04','prazdnik-na-ulice','День народного единства']],
  [['1–31','novyj-god','Новогодние корпоративы'],['02','den-bankovskogo-rabotnika','День банковского работника'],['22','den-energetika','День энергетика'],['с 25','rozhdestvo','Детские ёлки']]
 ]
 const monthCells=Array.from({length:12},(_,i)=>{
  const month=(m+i)%12,y=year+Number(month<m)
  const rows=extra[month].slice()
  for(const [key,[dates,title]] of Object.entries(seasons)){
   const r=dates[y]||dates['*']
   if(!r||key==='novyj-god'||Number(r[0].slice(0,2))!==month+1)continue
   const day=r[0].slice(3),end=r[1].slice(3)
   const range=key==='vypusknoj'?'с 24':day===end?day:Number(day)+'–'+Number(end)
   rows.push([range,key,({'1-sentyabrya':'День знаний','14-fevralya':'День влюблённых','23-fevralya':'23 февраля','8-marta':'8 марта'})[key]||title])
  }
  rows.sort((a,b)=>parseInt(a[0].replace(/^с /,''))-parseInt(b[0].replace(/^с /,'')))
  return '<section class="monthCard season'+Math.floor(((month+1)%12)/3)+'"><h3>'+labels[month]+'<small>'+y+'</small></h3>'+rows.map(([day,key,title])=>eventLink(key,title,day)).join('')+'</section>'
 }).join('')
 const rest=reasons.filter(([k])=>!seasons[k]&&!['den-bankovskogo-rabotnika','den-energetika','rozhdestvo'].includes(k))
 show('Все поводы','<div class="dateTabs"><button type="button" class="selected" aria-pressed="true">'+I('cal')+'Календарь</button><button type="button" aria-pressed="false">'+I('layers')+'По событию</button></div><div class="yearGrid">'+monthCells+'</div><div hidden class="noDate">'+rest.map(([k,t],i)=>L('?occasion='+k+'#sets',pic(packs.find(v=>v[8]===k)[5],'')+'<b>'+safe(t)+'</b>'+I('next'),'','occasion:'+k)).join('')+'</div>',true)
 $$('.dateTabs button').forEach((el,i)=>el.onclick=()=>{
  $('.yearGrid').hidden=!!i;$('.noDate').hidden=!i
  $$('.dateTabs button').forEach(t=>{t.classList.toggle('selected',t===el);t.setAttribute('aria-pressed',String(t===el))})
 })
}
if($('#coverPairs')){
 let choices=coverSet().split('')
 function refreshSelection(persist=false){
  const code=choices.join('')
  for(const el of $$('.choice'))el.setAttribute('aria-pressed',String(choices[el.dataset.index]===el.dataset.pic))
  $('#showCovers').href=new URL('?v=14&covers='+code+'#holidays',document.baseURI)
  if(persist){
   try{localStorage.setItem('ps-covers-v14',code)}catch{}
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
if($('#requestForm')){
 const form=$('#requestForm'),el=form.elements
 el.event.min=new Date(Date.now()+10800000).toISOString().slice(0,10)
 el.phone.addEventListener('input',()=>el.phone.setCustomValidity(''))
 function buildDraft(discount,via){
  const phone=el.phone.value.trim(),number=phone.replace(/\D/g,'')
  if((discount||phone)&&(!/^[+()0-9 .-]+$/.test(phone)||number.length<10||number.length>15)){
   el.phone.setCustomValidity('Укажите телефон с кодом города или оператора.')
   el.phone.reportValidity()
   return
  }
  el.phone.setCustomValidity('')
  const detail=$('.seatDetail')
  if(!form.reportValidity()||detail&&!$('#units').reportValidity())return
  const lines=['Здравствуйте!'+(el.client.value.trim()?' Меня зовут '+el.client.value.trim()+'.':'')]
  if(detail){
   const key=detail.dataset.key,n=Number($('#units').value)
   lines.push('Хочу заказать в аренду: '+db[key][0]+'.','Количество: '+n+' шт. Сумма от '+price(n*db[key][1])+' за сутки без доставки.',new URL(itemHref(key),document.baseURI).href)
  }else if(cart.length){
   lines.push('Прошу уточнить наличие и стоимость аренды.',...cart.map(r=>r.name+' × '+r.qty+' шт.'),'Итого от '+price(total())+' без доставки и монтажа.')
  }else{
   lines.push('Помогите подобрать оборудование для мероприятия.')
   if(mode!=='pick')lines.push(reasons.find(([key])=>key===mode)?.[1]||'')
   if(nGuests)lines.push('Гостей: '+nGuests)
  }
  const date=el.event.value||eventDate
  if(date)lines.push('Дата: '+fullDate(date))
  if(el.request.value.trim())lines.push((detail?'Место: ':'')+el.request.value.trim())
  if(phone)lines.push('Мой телефон: '+phone)
  if(discount)lines.push('Хочу получить скидку 5% за заявку и звонок менеджера.')
  const draft=lines.filter(Boolean).join('\n')
  stack(()=>{
   show('Заявка для менеджера','<p>Проверьте заявку. Выберите чат, вставьте скопированный текст и отправьте его в '+(via||'Telegram или Max')+'.</p><textarea aria-label="Текст заявки" rows="7" class="draft">'+safe(draft)+'</textarea>'+B('draft','Скопировать заявку '+I('copy'),'btn ink full')+messageLinks()+'<p class="fine">При открытии чата мы скопируем заявку. Если браузер запретит копирование, используйте кнопку.</p>')
   for(const channel of $$('.sheet .channel')){
    channel.addEventListener('click',()=>{
     const draft=$('.sheet .draft')
     navigator.clipboard?.writeText(draft.value).then(()=>notify('Текст скопирован. Вставьте его в чат.')).catch(()=>{draft.select()})
    })
   }
   if(via==='Max')$('.sheet .channels').prepend($('.sheet .max'))
  })
 }
 form.onsubmit=e=>{e.preventDefault();buildDraft(true)}
 form.querySelectorAll('.channel').forEach(a=>a.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault();buildDraft(false,a.classList.contains('max')?'Max':'Telegram')
 })
}
