const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q)),modal=$('dialog'),toast=$('.toast')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const getcart=()=>{const c=get('prokat-smeta',[]);return Array.isArray(c)?c.filter(r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&Number(r.price)>0&&Number.isInteger(r.qty)&&r.qty>0):[]}
const logos=Number(new URLSearchParams(location.search).get('logo')??0)
if(Number.isInteger(logos)&&logos>=0&&logos<=5)$$('.logo img').forEach(im=>im.src='../assets/l'+logos+'.svg')
let cart=getcart(),fav=new Set(get('ps-heart-v5',[])),topGroup=0,mode='pick',nGuests='',listMode='top',snapshot=[],selCat=-1,query='',sort='default',sub='',maxRows=20
let eventDate='',noteTimer,panels=[],drawing=false,photoData,orderComment=''
const nf=n=>new Intl.PluralRules('ru').select(n)
const word=(n,a,b,c)=>n+' '+({one:a,few:b,many:c}[nf(n)]||c)
const total=()=>cart.reduce((s,r)=>s+r.qty*r.price,0)
const unit=k=>db[k]?.[4]||'по тарифу'
const fullDate=d=>d?d.split('-').reverse().join('.'):''
function notify(t){(modal.open?modal:document.body).append(toast);toast.textContent=t;toast.classList.add('visible');clearTimeout(noteTimer);noteTimer=setTimeout(()=>toast.classList.remove('visible'),2400)}
function sync(){
 const n=cart.reduce((s,r)=>s+r.qty,0)
 $('.bag').classList.toggle('filled',n>0);$('.bag strong').textContent=n;$('.bag span').textContent=n?price(total()):'Смета'
 $('.bag').setAttribute('aria-label','Моя смета · '+price(total()))
 $('.action[data-act="fav"]').classList.toggle('has',!!fav.size)
 $$('[data-act^="like:"]').forEach(b=>{let yes=fav.has(b.dataset.act.split(':')[1]);b.classList.toggle('liked',yes);b.setAttribute('aria-pressed',String(yes))})
 $$('[data-act^="add:"]').forEach(b=>{let r=cart.find(x=>x.id===b.dataset.act.split(':')[1]);b.classList.toggle('has',!!r);b.innerHTML=r?r.qty:I('add')})
 $$('.amount').forEach(el=>el.textContent=price(total()))
}
function add(ids){
 for(const [id,q] of Object.entries(ids)){
  const [name,p]=db[id],r=cart.find(x=>x.id===id)
  if(r)r.qty+=q;else cart.push({id,name,price:p,qty:q})
 }
 save('prokat-smeta',cart);sync()
}
window.addEventListener('storage',e=>{if(e.key==='prokat-smeta'){cart=getcart();sync();if(modal.open&&$('.cartLines'))refreshCart()}})
function show(title,html,wide=false){
 document.body.append(toast)
 modal.className=wide?'big':'';modal.innerHTML='<div class="sheet"><div class="panelHead">'+(panels.length>1?B('return',I('back'),'circle muted','Назад'):'')+'<h2 id="panelTitle">'+safe(title)+'</h2>'+B('close',I('x'),'circle muted','Закрыть')+'</div>'+html+'</div>'
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;sync()
}
function stack(draw,replace=false){
 if(!modal.open)panels=[]
 else if(!drawing&&panels.length)panels.at(-1).y=modal.scrollTop
 if(replace)panels.pop()
 panels.push({draw,y:0});draw()
}
const hide=()=>{modal.close();panels=[];document.body.append(toast);modal.replaceChildren()}
const prev=()=>{if(panels.length<2)return hide();panels.pop();let {draw,y}=panels.at(-1);drawing=true;draw();drawing=false;modal.scrollTop=y}
modal.addEventListener('cancel',e=>{e.preventDefault();hide()})
modal.addEventListener('click',e=>{if(e.target===modal)hide()})
const normalized=t=>String(t).toLowerCase().replaceAll('ё','е').replace(/([0-9])\s*[xх×]\s*(?=\d)/g,'$1x').trim()
const matches=(q,s)=>normalized(q).split(/\s+/).every(w=>{
 const v=normalized(s)
 if(/^\d+x\d+$/.test(w))return new RegExp('(^|[^0-9])'+w+'(?![0-9])').test(v)
 return v.includes(w)||(w.length>=5&&v.includes(w.replace(/[аяыеийуь]$/,'')))
})
const aliases=new Map()
for(const k of catList[14]){
 const v=db[k],primary=Object.keys(db).find(id=>db[id][2]!==14&&[0,1,3,4].every(n=>db[id][n]===v[n]))
 if(primary)aliases.set(k,primary)
}
catList[14]=catList[14].map(k=>aliases.get(k)||k)
const allIds=Object.keys(db).filter(k=>!aliases.has(k)),lookup=Object.fromEntries(allIds.map(k=>[k,[db[k][0],categories[db[k][2]],chairTypes[k]?'Кьявари Chiavari '+(k==='ps-817ecafe'?'Кристалл ':'')+chairTypes[k]:'',catList[14].includes(k)?'Диджитал':'',db[k][6],db[k][5]].filter(Boolean).join(' ')]))
function menu(){show('Меню','<div class="menuList">'+[
 B('catalog','Каталог проката '+I('next')),L('#sets','Готовые наборы '+I('next')),L('#holidays','Актуальные праздники '+I('next')),B('calendar','Все поводы '+I('next')),L('#popular','Чаще всего заказывают '+I('next')),
 B('cat:15','Персонал '+I('next')),L(source+'brending/','Брендинг '+I('out')),L(source+'ploshchadki/','Площадки '+I('next'),'','venues'),B('fav','Избранное '+I('heart')),B('how','Как заказать '+I('next')),B('about','О компании '+I('next')),B('contact','Связаться с нами '+I('chat'))].join('')+'</div>')}
function categoryList(){
 show('Каталог проката',B('search',I('find')+'Поиск по всему каталогу','wideSearch')+'<div class="chooser">'+order.map(i=>category(i,true)).join('')+'</div>'+B('all','Смотреть все позиции '+I('arrow'),'btn ink full'),true)
}
const select=(id,label,arr,val)=>'<label>'+label+'<select id="'+id+'">'+arr.map(([k,t])=>'<option value="'+safe(k)+'" '+(k==val?'selected':'')+'>'+safe(t)+'</option>').join('')+'</select></label>'
const dock=()=>'<div class="dock">'+B('cart',I('bag')+'Смета <span class="amount">'+price(total())+'</span>','btn ink')+'</div>'
function catalog(c=-1,faves=false,focus=false,replace=false){
 selCat=c;query='';sort='default';sub='';maxRows=20
 let state=null
 stack(()=>{
 if(state){({selCat,query,sort,sub,maxRows}=state)}
 const listIds=faves?allIds.filter(k=>fav.has(k)):selCat<0?allIds:catList[selCat]
 const subs=[...new Set(listIds.map(k=>db[k][6]).filter(Boolean))]
 const title=faves?'Избранное':selCat>=0?categories[selCat]:'Поиск по каталогу'
 show(title,`<div class="filters"><label class="findInput">${I('find')}<input id="query" type="search" placeholder="Например, шатёр 4х4" aria-label="Поиск по каталогу" value="${safe(query)}"></label>
 ${!faves?select('scope','Раздел',[[-1,'Все разделы'],...order.map(i=>[i,categories[i]])],selCat):''}
 ${select('sort','Порядок',[['default','По умолчанию'],['low','Сначала дешевле'],['high','Сначала дороже']],sort)}</div>
 ${subs.length>1&&selCat>=0?'<div class="miniFilters">'+select('sub','Вид оборудования',[['','Все виды'],...subs.map(n=>[n,n])],sub)+'</div>':''}
 <div id="found"></div><div class="grid" id="results"></div><div id="more"></div>${dock()}`,true)
 const refresh=()=>{
 state={selCat,query,sort,sub,maxRows};let ids=listIds.filter(k=>(!sub||db[k][6]===sub)&&matches(query,lookup[k]))
 if(sort!=='default')ids.sort((a,b)=>(sort==='low'?1:-1)*(db[a][1]-db[b][1]))
 else if(query.trim())ids.sort((a,b)=>Number(matches(query,db[b][0]))-Number(matches(query,db[a][0])))
 let hits=!faves&&selCat===-1&&query.trim()?packs.map((v,i)=>[i,v]).filter(([i,v])=>matches(query,v[0]+' '+v[1])).slice(0,5):[]
 $('#found').innerHTML=(hits.length?'<div class="matchpacks">'+hits.map(([i,v])=>B('pack:'+i,safe(v[0])+' · '+price(v[6])+' '+I('next'))).join('')+'</div>':'')+word(ids.length,'позиция','позиции','позиций')
 $('#results').innerHTML=ids.slice(0,maxRows).map(k=>product(k)).join('')||'<div class="empty">'+(faves&&!fav.size?'Нажмите сердечко на товаре, и он появится здесь.':'Подходящих позиций нет. Попробуйте другое название или раздел.')+B('all','Весь каталог','soft')+'</div>'
 $('#more').innerHTML=ids.length>maxRows?'<button class="soft full">Показать ещё · '+(ids.length-maxRows)+'</button>':''
 if($('#more button'))$('#more button').onclick=()=>{maxRows+=20;refresh()}
 sync()
 }
 $('#query').oninput=e=>{query=e.target.value;maxRows=20;refresh()}
 if($('#scope'))$('#scope').onchange=e=>{const q=query;selCat=+e.target.value;sub='';maxRows=20;query=q;state=null;panels.at(-1).draw()}
 if($('#sub'))$('#sub').onchange=e=>{sub=e.target.value;maxRows=20;refresh()}
 $('#sort').onchange=e=>{sort=e.target.value;maxRows=20;refresh()}
 refresh();if(focus&&!drawing)$('#query').focus()
 },replace)
}
const quickGroups=[['pick','Подборка'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['detskij-prazdnik','Детский праздник'],['korporativ','Корпоратив'],['vypusknoj','Выпускной']]
function reasonsBar(){
 $('#reasons').innerHTML=quickGroups.map(([k,t])=>B('reason:'+k,t,'tab'+(mode===k?' on':''))).join('')+B('calendar','Все поводы '+I('down'),'tab'+(mode!=='pick'&&!quickGroups.some(([s])=>s===mode)?' on':''))
}
function renderPacks(slug,guests='',scroll=false){
 mode=slug;nGuests=guests
 reasonsBar()
 let ids=slug==='pick'?starter.slice():packs.map((p,i)=>i).filter(i=>slug==='any'||packs[i][8]===slug).sort((a,b)=>packs[a][6]-packs[b][6])
 const hints=[]
 if(slug!=='pick')hints.push(reasons.find(([s])=>s===slug)?.[1]||'Все поводы')
 if(guests){
  hints.push(word(+guests,'гость','гостя','гостей'))
  const hit=ids.filter(i=>packs[i][2]>=+guests).sort((a,b)=>packs[a][2]-packs[b][2]||packs[a][6]-packs[b][6])
  if(hit.length)ids=hit.slice(0,12)
  else{ids=[];hints.push('Готового набора такой вместимости нет')}
 }
 $('#kits').innerHTML=ids.length?ids.map(card).join(''):'<div class="empty">Соберём комплект под ваше число гостей.'+B('contact','Запросить подбор','btn ink')+'</div>'
 $('#pickInfo').hidden=!hints.length
 if(hints.length)$('#pickInfo').innerHTML=safe(hints.join(' · '))+' '+B('reason:pick','Сбросить','reset')
 $('#kits').scrollLeft=0;updateArrows()
 if(scroll)$('#sets').scrollIntoView()
}
function calendar(){
 const order=upcoming().map(v=>v.slug);const items=[...order.map(k=>reasons.find(([s])=>s===k)),...reasons.filter(([k])=>!order.includes(k))].filter(Boolean)
 show('Все поводы','<div class="events">'+items.map(([slug,name])=>{
 const min=Math.min(...packs.filter(p=>p[8]===slug).map(p=>p[6]))
 return L(source+slug+'/',safe(name)+'<small>от '+price(min)+'</small>','','occasion:'+slug)
 }).join('')+'</div>',true)
}
function picker(){
 show('Подобрать набор','<div class="form">'+select('occasion','Что празднуете?',[['any','Все поводы'],...reasons],mode==='pick'?'any':mode)+'<label>Сколько гостей?<input id="guests" type="number" min="1" max="100000" inputmode="numeric" placeholder="Например, 50" value="'+safe(nGuests)+'"></label>'+B('match','Показать наборы '+I('arrow'),'btn red full')+'</div>')
}
const why='Стоимость доставки и монтажа менеджер рассчитает отдельно. Наличие на выбранную дату нужно подтвердить.'
const sharing=url=>B('share:'+url,I('copy')+'Скопировать ссылку','textLink full')
function kit(i){
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i]
 show(n,pic(url,n,'bigPic',false)+'<p class="desc">'+safe([event,t,pl].filter(Boolean).join(' · '))+'</p>'+Object.entries(content).map(([k,q])=>B('item:'+k,pic(db[k][3])+'<span>'+safe(db[k][0])+'<small>'+q+' × '+price(db[k][1])+' за '+safe(unit(k))+'</small></span><b>'+price(q*db[k][1])+'</b>','piece')).join('')+'<div class="total">'+(daily(content)?'За сутки':'За набор')+' <b>'+price(p)+'</b></div><p class="fine">Состав можно изменить в смете. '+why+'</p>'+sharing(kitHref(i))+'<div class="dock">'+B('append:'+i,'В смету · '+price(p),'btn red full')+'</div>')
}
function related(k){
 const linked=packs.map((v,i)=>[v,i]).filter(([v])=>v[7][k])
 if(!linked.length)return ''
 return '<div class="examples"><h3>В готовых наборах</h3>'+linked.slice(0,3).map(([v,i])=>{
  const n=v[7][k]
  return L(kitHref(i),pic(v[5])+'<span>'+safe(v[0])+'<small>'+n+' × '+price(db[k][1])+' = '+price(n*db[k][1])+'</small><small>Весь набор '+price(v[6])+'</small></span>'+I('next'),'piece','pack:'+i)
 }).join('')+'</div>'
}
function detail(k){
 const [title,p,c,src,period,spec,subcat]=db[k]
 show(title,'<div class="gallery">'+pic(src,title,'detailImage',false)+'</div><div id="galleryRail"></div><div class="total">от '+price(p)+' <small>за '+safe(period)+'</small></div><p class="desc">'+safe([subcat,spec].filter(Boolean).join(' · '))+'</p><p class="fine">'+why+'</p>'+'<div class="chooseQty"><input type="number" id="quickUnits" aria-label="Количество" min="1" step="1" max="99999" required value="1" inputmode="numeric">'+B('purchase:'+k,'В смету · '+price(p),'btn red')+'</div>'+related(k)+(c>=0?B('cat:'+c,'В раздел «'+categories[c]+'»','soft full'):'')+sharing(itemHref(k)))
 const qty=$('#quickUnits'),purchase=$('.chooseQty button')
 const record=panels.at(-1)
 qty.value=record.count||1
 qty.oninput=()=>{record.count=qty.value;purchase.textContent=qty.validity.valid?'В смету · '+price(p*Number(qty.value)):'В смету'}
 qty.oninput()
 const el=$('#galleryRail')
 if(!photoData)photoData=fetch(new URL('photos.json',document.baseURI)).then(r=>r.json()).catch(()=>({}))
 photoData.then(d=>{if(el.isConnected&&d[k])el.innerHTML=[src,...d[k]].map((u,i)=>B('photo:'+i,pic(u),'thumbnail','Фото '+(i+1))).join('')})
}
function topSet(i){
 topGroup=i
 $('#topTabs').innerHTML=tabs(popularLabels,'top',i)
 $('#popularItems').innerHTML=tens[i].map((k,j)=>product(k,j+1)).join('')
 $('#popularItems').scrollLeft=0;sync();updateArrows()
}
function topAll(){show('Чаще всего заказывают · '+popularLabels[topGroup].toLowerCase(),'<div class="grid">'+tens[topGroup].map((k,j)=>product(k,j+1)).join('')+'</div>'+dock(),true)}
const dateField=()=>'<label>Дата мероприятия<input type="date" id="when" min="'+new Date(Date.now()+10800000).toISOString().slice(0,10)+'" value="'+safe(eventDate)+'"></label>'
const checkoutList=()=>cart.map(({id,name,price:p,qty},i)=>'<div class="cartLine"><div class="piece">'+(db[id]?pic(db[id][3]):I('bag'))+'<span>'+safe(name)+'<small>'+price(p)+' '+(db[id]?'за '+safe(unit(id)):'')+'</small></span><b>'+price(qty*p)+'</b></div><div class="adjust"><div class="qty">'+B('minus:'+i,I('sub'),'','Уменьшить')+'<b>'+qty+'</b>'+B('plus:'+i,I('add'),'','Увеличить')+'</div>'+B('remove:'+i,I('bin'),'action','Убрать из сметы')+'</div></div>').join('')
function refreshCart(){
 if(!cart.length)return show('Моя смета','<div class="empty">Пока ничего не выбрано. Соберите заказ из каталога или начните с набора.'+B('build','Каталог проката','btn ink full')+L('#sets','Готовые наборы','soft full')+'</div>')
 show('Моя смета','<div class="cartLines">'+checkoutList()+'</div><div class="total">Итого от <b>'+price(total())+'</b></div><p class="fine">'+why+'</p><div class="form">'+dateField()+'</div>'+B('contact','Подготовить заявку '+I('arrow'),'btn red full')+B('copy','Скопировать смету '+I('copy'),'soft full')+B('build','Добавить оборудование','textLink full'))
}
function orderText(){
 return ['Здравствуйте! Хочу '+(cart.length?'уточнить наличие и стоимость аренды.':'подобрать оборудование для мероприятия.'),eventDate?'Дата: '+fullDate(eventDate):'',nGuests?'Гостей: '+nGuests:'',reasons.find(([s])=>s===mode)?.[1]||'',...cart.map(r=>r.name+' × '+r.qty+' = '+price(r.price*r.qty)+(db[r.id]?' за '+unit(r.id):'')),cart.length?'Итого от '+price(total())+' без доставки и монтажа.':'',orderComment].filter(Boolean).join('\n')
}
async function clipboard(text){
 try{await navigator.clipboard.writeText(text);notify('Скопировано');return true}
 catch{stack(()=>{show('Скопируйте текст','<textarea rows="7">'+safe(text)+'</textarea>'+chatlinks());$('dialog textarea').select()});return false}
}
function contactPanel(){
 show('Обсудить мероприятие','<p>'+(cart.length?'В заявку добавим '+word(cart.length,'позицию','позиции','позиций')+' на сумму от '+price(total())+'.':'Напишите, что планируете и сколько будет гостей.')+'</p><div class="form">'+dateField()+'<label>Пожелания<textarea id="comment" rows="3" placeholder="Место, бюджет, что понадобится">'+safe(orderComment)+'</textarea></label>'+B('prepare','Составить сообщение '+I('arrow'),'btn ink full')+'</div>')
}
function prepare(){
 const t=orderText()
 show('Заявка для менеджера','<p>Скопируйте текст, откройте чат и отправьте сообщение. Менеджер подтвердит дату и цену.</p><textarea class="draft" rows="7">'+safe(t)+'</textarea>'+B('draft','Скопировать текст '+I('copy'),'btn ink full')+'<div class="send">'+L(contact.tg,'Telegram '+I('out'),'soft')+L(contact.max,'Max '+I('out'),'soft')+'</div><p class="fine">До отправки в мессенджере менеджер заявку не получит.</p>')
}
function about(){
 show('Прокат Столица','<p>Сдаём оборудование для мероприятий в Москве и области. На складе и у партнёров больше 3 000 позиций. Работаем по договору, принимаем оплату по счёту.</p><div class="person">'+pic('../assets/manager.webp','Ирек Мансуров')+'<div><h3>Ирек Мансуров</h3><p>Руководитель компании. Больше 15 лет организует мероприятия. По вопросам качества можно написать ему напрямую.</p>'+chatlinks()+'</div></div>'+B('how','Как заказать '+I('arrow'),'btn ink full'))
}
function how(){
 show('Как заказать','<ol class="steps">'+['Добавьте готовый набор или отдельные позиции в смету.','Укажите дату и отправьте запрос в Telegram или Max. Менеджер проверит наличие и рассчитает доставку.','Согласуйте смету, подпишите договор и оплатите счёт.','Мы привезём и установим оборудование, а после праздника заберём его.'].map(s=>'<li>'+s+'</li>').join('')+'</ol>'+B(cart.length?'cart':'picker',cart.length?'К смете':'Подобрать набор','btn ink full'))
}
function softSeating(){
 show('Мягкие диваны','<p class="desc">Подберите модель для зоны отдыха. Цвет и размеры смотрите в карточке каждого дивана.</p><div class="grid trio">'+sofas.map(k=>product(k)).join('')+'</div>'+dock(),true)
}
function decoration(){
 const k='ps-ea9ba6bf'
 show('Оформление шарами','<p class="desc">Можно подобрать связки шаров к шатру или оформить целую фотозону. Для оформления в цветах компании укажите нужные оттенки и нужен ли логотип.</p>'+B('decorBrief','Обсудить оформление '+I('arrow'),'btn red full')+'<div class="examples"><h3>Готовая фотозона</h3>'+B('item:'+k,pic(db[k][3])+'<span>'+safe(db[k][0])+'<small>от '+price(db[k][1])+' за сутки</small></span>'+I('next'),'piece')+'</div>'+L(source+'brending/','Варианты брендинга '+I('out'),'textLink full'))
}
function updateArrows(){
 if(!$('#kits'))return
 for(const id of ['kits','popularItems']){
  const rail=$('#'+id),buttons=rail.closest('section').querySelector('.arrows')
  const space=rail.scrollWidth-rail.clientWidth
  buttons.hidden=space<=2
  buttons.firstElementChild.disabled=rail.scrollLeft<2
  buttons.lastElementChild.disabled=rail.scrollLeft>=space-2
 }
}
if(!$('#kits')){
 document.querySelectorAll('a[href^="#"]').forEach(a=>{if(a.matches('.bottom a:last-child'))return; a.href=new URL('./'+a.getAttribute('href'),document.baseURI).href})
}
const checkDate=()=>!$('#when')||$('#when').reportValidity()
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b){if(e.target.closest('dialog a[href^="#"]'))hide();return}
 if(b.tagName==='A'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey))return
 e.preventDefault()
 const [act,k,dir]=b.dataset.act.split(':'),i=+k
 switch(act){
 case 'close':return hide()
 case 'return':return prev()
 case 'catalog':return stack(categoryList)
 case 'build':hide();return stack(categoryList)
 case 'cat':if(i===8){location.assign(new URL(chairUrl,document.baseURI));return}return catalog(i)
 case 'venues':return stack(venuePicker)
 case 'sofas':return stack(softSeating)
 case 'balloons':return stack(decoration)
 case 'decorBrief':
  if(!orderComment.includes('Оформление шарами'))orderComment=(orderComment?orderComment+'\n':'')+'Оформление шарами. Цвета и пожелания: '
  return stack(contactPanel)
 case 'all':return catalog(-1)
 case 'fav':return catalog(-1,true)
 case 'search':return catalog(-1,false,true)
 case 'menu':return stack(menu)
 case 'picker':return stack(picker)
 case 'calendar':return stack(calendar)
 case 'top':return topSet(i)
 case 'showTop':return stack(topAll)
 case 'occasion':if(!$('#kits')){location.assign(new URL('?occasion='+k+'#sets',document.baseURI));return}hide();return renderPacks(k,'',true)
 case 'reason':return renderPacks(k)
 case 'match':{
  if(!$('#guests').reportValidity())return
  const slug=$('#occasion').value,g=$('#guests').value
  if(!$('#kits')){location.assign(new URL('?occasion='+slug+'&guests='+encodeURIComponent(g)+'#sets',document.baseURI));return}hide();return renderPacks(slug,g,true)
 }
 case 'pack':return stack(()=>kit(i))
 case 'item':if(seatPage(k)){location.assign(new URL(itemHref(k),document.baseURI));return}return stack(()=>detail(k))
 case 'photo':$('.detailImage').src=b.querySelector('img').src;return
 case 'like':
  if(fav.has(k))fav.delete(k);else fav.add(k)
  save('ps-heart-v5',[...fav]);sync()
  if($('#panelTitle')?.textContent==='Избранное')panels.at(-1).draw()
  return
 case 'add':add({[k]:1});return notify('В смете · '+price(total()))
 case 'purchase':if(!$('#quickUnits').reportValidity())return;add({[k]:Number($('#quickUnits').value)});return stack(refreshCart,true)
 case 'append':add(packs[i][7]);return stack(refreshCart,true)
 case 'cart':return stack(refreshCart)
 case 'plus':case 'minus':case 'remove':{
  const pos=modal.scrollTop
  if(!cart[i])return
  cart[i].qty+=act==='plus'?1:-1
  if(act==='remove'||!cart[i].qty)cart.splice(i,1)
  save('prokat-smeta',cart);refreshCart();modal.scrollTop=pos;return
 }
 case 'share':clipboard(new URL(k,document.baseURI).href);return
 case 'copy':if(checkDate())clipboard(orderText());return
 case 'draft':clipboard($('.draft').value);return
 case 'contact':if(checkDate())stack(contactPanel);return
 case 'prepare':if(checkDate())stack(prepare);return
 case 'about':return stack(about)
 case 'how':return stack(how)
 case 'faq':return stack(()=>show('Частые вопросы','<div class="faq">'+qa()+'</div>'))
 case 'expand':{
  const open=$('.cats').classList.toggle('open')
  b.innerHTML=(open?'Свернуть':'Все категории')+I('down')
  b.setAttribute('aria-expanded',String(open));return
 }
 case 'slide':{
  const r=$('#'+k)
  if(r.children.length>1)r.scrollBy({left:+dir*(r.children[1].offsetLeft-r.firstElementChild.offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='when')eventDate=e.target.value
 if(e.target.id==='comment')orderComment=e.target.value
})
document.addEventListener('error',e=>{
 const img=e.target
 if(img.tagName==='IMG'&&!img.classList.contains('missing')){
  img.classList.add('missing');img.removeAttribute('src');img.alt='Фото недоступно'
 }
},true)
const compact=matchMedia('(max-width:730px)')
function foot(){for(const f of $$('.footgroup'))f.open=!compact.matches}
compact.addEventListener('change',foot);foot()
window.addEventListener('resize',updateArrows)
window.addEventListener('scroll',()=>$('header').classList.toggle('raised',scrollY>0),{passive:true})
$$('.rail').forEach(r=>r.addEventListener('scroll',updateArrows,{passive:true}))
if($('#kits')){
 $('.expand').setAttribute('aria-expanded','false')
 $('.holidayList').innerHTML=holidayList()
 reasonsBar();updateArrows()
}
sync()
window.addEventListener('pageshow',()=>{cart=getcart();fav=new Set(get('ps-heart-v5',[]));sync()})

if(!$('#kits')){const up=$('.bottom a:last-child');up.href=location.pathname+'#top'}
const deep=new URLSearchParams(location.search),requestedItem=deep.get('item'),requestedKit=packs.findIndex((p,i)=>kitHref(i)==='?kit='+deep.get('kit'))
if($('#kits') && (reasons.some(([k])=>k===deep.get('occasion'))||deep.get('occasion')==='any')){
 const g=Number(deep.get('guests'));renderPacks(deep.get('occasion'),Number.isInteger(g)&&g>0&&g<=100000?String(g):'',true)
}
if(seatPage(requestedItem))location.replace(new URL(itemHref(requestedItem),document.baseURI))
else if(Object.hasOwn(db,requestedItem))stack(()=>detail(aliases.get(requestedItem)||requestedItem))
else if(requestedKit>=0)stack(()=>kit(requestedKit))
if(deep.has('item')||deep.has('kit'))modal.addEventListener('close',()=>{deep.delete('item');deep.delete('kit');history.replaceState(null,'',location.pathname+(deep.size?'?'+deep:'')+location.hash)},{once:true})
let hallsData
function venuePicker(){
 show('Подобрать площадку','<p class="fine">Загружаем площадки…</p>',true)
 const sheet=$('.sheet'),record=panels.at(-1)
 if(!hallsData)hallsData=fetch(new URL('venues.json',document.baseURI)).then(r=>r.json()).catch(()=>{hallsData=null;return null})
 hallsData.then(rows=>{
 if(!sheet.isConnected)return
 if(!rows){show('Площадки',L(source+'ploshchadki/','Открыть каталог площадок '+I('out'),'btn ink full'));return}
 const options=record.filters||{ev:'',guests:nGuests,zone:'',fee:'',place:'',kind:'',hours:5}
 const types=[...new Set(rows.map(r=>r[6]).filter(Boolean))].sort().map(t=>[t,t])
 const events=[['','Любое'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['korporativ','Корпоратив'],['vypusknoj','Выпускной'],['konferenciya','Конференция'],['na-ulice','Праздник на улице']]
 const where=[['','Все районы'],['Москва','Москва'],['Центр Москвы','Центр Москвы'],['Подмосковье','Подмосковье'],...[...new Set(rows.map(r=>r[7]).filter(Boolean))].sort().map(t=>[t,t])]
 const field=(id,name,type,placeholder)=>'<label>'+name+'<input id="'+id+'" type="'+type+'" '+(type==='number'?'min="1" step="1"':'')+' placeholder="'+placeholder+'" value="'+safe(options[id])+'"></label>'
 show('Подобрать площадку','<form id="hallFilters">'+select('ev','Событие',events,options.ev)+field('guests','Гостей','number','Сколько человек?')+select('zone','Где',where,options.zone)+field('fee','Бюджет на гостя, ₽','number','Без ограничений')+'<details class="moreFields"><summary>Тип зала, метро и длительность '+I('down')+'</summary><div>'+select('kind','Тип площадки',[['','Все типы'],...types],options.kind)+field('place','Название или метро','search','Например, Сокол')+field('hours','Часов аренды','number','5')+'</div></details><div class="hallSummary"><strong aria-live="polite"></strong><button class="reset" type="reset">Сбросить</button></div><p class="fine" id="hallHint"></p></form><div class="hallGrid"></div><div class="hallActions"></div>'+L(source+'ploshchadki/','Полный каталог и карта '+I('out'),'textLink full'),true)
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
    if(!orderComment.includes(t))orderComment=[orderComment,t].filter(Boolean).join('\n')
    if(g)nGuests=g
    stack(contactPanel)
  })
  $('.hallActions').innerHTML=list.length>limit?B('moreHalls','Показать ещё','soft full'):valid&&!list.length?'<p>Попробуйте другой район или увеличьте бюджет.</p>'+B('contact','Спросить у менеджера','btn ink full'):''
  if($('.hallActions .soft'))$('.hallActions .soft').onclick=()=>{limit+=6;draw()}
 }
 form.oninput=()=>{limit=6;draw()};form.onsubmit=e=>e.preventDefault()
 form.onreset=e=>{e.preventDefault();form.querySelectorAll('input,select').forEach(f=>f.value=f.id==='hours'?5:'');limit=6;draw()}
 draw()
 })
}
