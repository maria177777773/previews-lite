document.documentElement.classList.add('app16')
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q)),modal=$('dialog'),toast=$('.toast')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const getcart=()=>{const c=get('prokat-smeta',[]);return Array.isArray(c)?c.filter(r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&(Number(r.price)>0||quote24(r.id))&&Number.isInteger(r.qty)&&r.qty>0).map(r=>studio[r.id]?{...r,name:db[r.id][0]}:r).map(cartRate21):[]}
const logos=Number(new URLSearchParams(location.search).get('logo')??0)
if(Number.isInteger(logos)&&logos>=0&&logos<=5)$$('.logo img').forEach(im=>im.src='assets/l'+logos+'.svg')
let cart=getcart(),fav=new Set(get('ps-heart-v5',[])),topGroup=0,mode='pick',nGuests='',listMode='top',snapshot=[],selCat=-1,query='',sort='default',sub='',maxRows=20
let eventDate='',noteTimer,panels=[],drawing=false,photoData,orderComment=''
const nf=n=>new Intl.PluralRules('ru').select(n)
const word=(n,a,b,c)=>n+' '+({one:a,few:b,many:c}[nf(n)]||c)
const total=()=>cart.reduce((s,r)=>s+(db[r.id]?(amountFor24(r.id,r.qty)??0):r.qty*r.price),0)
const someQuote24=()=>cart.some(r=>quote24(r.id))
const cartSum24=()=>someQuote24()?(total()?price(total())+' + по запросу':req24):price(total())
const summary24=()=>someQuote24()?(total()?'Без позиций по запросу':'Итого'):'Итого от'

const unit=k=>db[k]?.[4]||'по тарифу'
const fullDate=d=>d?d.split('-').reverse().join('.'):''
function notify(t){(modal.open?modal:document.body).append(toast);toast.textContent=t;toast.classList.add('visible');clearTimeout(noteTimer);noteTimer=setTimeout(()=>toast.classList.remove('visible'),2400)}
function sync(){window.refreshBag26?.();
 const n=cart.reduce((s,r)=>s+r.qty,0)
 $('.bag').classList.toggle('filled',n>0);$('.bag strong').textContent=n;$('.bag span').textContent='Корзина'
 $('.bag').setAttribute('aria-label','Корзина · '+cartSum24())
 $('.action[data-act="fav"]').classList.toggle('has',!!fav.size)
 $$('[data-act^="like:"]').forEach(b=>{let yes=fav.has(b.dataset.act.split(':')[1]);b.classList.toggle('liked',yes);b.setAttribute('aria-pressed',String(yes))})
 $$('[data-act^="add:"]').forEach(b=>{let r=cart.find(x=>x.id===b.dataset.act.split(':')[1]);b.classList.toggle('has',!!r);b.innerHTML=r?r.qty:I('add')})
 $$('.amount').forEach(el=>el.textContent=cartSum24())
}
function add(ids){
 for(const [key17,q] of Object.entries(ids)){
  const id=canonicalKey(key17)
  const [name,p]=db[id],r=cart.find(x=>x.id===id)
  if(r){r.qty+=q;if(hasBrand18(id))r.brand=true}else cart.push({id,name,price:p,qty:q,brand:hasBrand18(id)})
  cartRate21(r||cart.at(-1))
  if(hasBrand18(id)&&$('#brand18')?.dataset.print)cart.find(x=>x.id===id).print=$('#brand18').dataset.print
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
const aliases=dup17
catList[14]=catList[14].map(k=>aliases.get(k)||k)
const allIds=Object.keys(db).filter(k=>!aliases.has(k)),lookup=Object.fromEntries(allIds.map(k=>[k,[db[k][0],pastNames[k],categories[db[k][2]],chairTypes[k]?'Кьявари Чивари Кьявари Модель Chiavari '+(k==='ps-817ecafe'?'Кристалл ':'')+chairTypes[k]:'',catList[14].includes(k)?'Диджитал':'',db[k][6],db[k][5]].filter(Boolean).join(' ')]))
// Only the two global product searches use this index. Local filters keep matches().
const search33 = (() => {
 const groups = [
  'тент тенты тента тентов tent tents шатер шатры шатра шатров shater shatyor shatr shatry палатка палатки навес marquee canopy',
  'стул стулья стульев стула стульчик stul stulya chair chairs',
  'стол столы стола столов table tables stol stoly',
  'диван диваны sofa couch', 'кресло кресла armchair', 'пуф пуфы пуфик пуфики pouf',
  'звезда звезды звездой star stars', 'пагода pagoda', 'арочный арочные arch',
  'сцена сцены stage', 'свет освещение light lighting', 'звук акустика sound audio',
  'экран экраны screen screens', 'микрофон микрофоны mic microphone', 'колонка колонки speaker speakers',
  'телевизор телевизоры tv', 'проектор проекторы projector', 'диджей dj', 'мебель furniture',
  'фотобудка фотобудки photobooth', 'фотозона фотозоны photozone backdrop', 'кейтеринг catering',
  'попкорн popcorn', 'елка елки елку christmas', 'бар bar', 'декор decor', 'барная барные барную барный',
  'кьявари кьяври чивари киавари къявари кьяварри chiavari kiavari kyavari',
  'yamaha ямаха', 'bose боз боуз', 'pioneer пионер', 'behringer берингер бехрингер',
  'apple эппл эпл', 'ipad айпад айпэд', 'macbook макбук', 'samsung самсунг', 'sony сони',
  'chesterfield честерфилд', 'микшер микшеры mixer', 'ноутбук ноутбуки laptop', 'планшет планшеты tablet',
  'имз имс eames', 'лофт loft', 'лед led', 'мароли maroli', 'толикс tolix', 'кристалл crystal',
  'акапулько acapulco', 'белый белая белые белое white', 'черный черная черные черное black',
  'прозрачный прозрачная прозрачные transparent', 'подиум podium'
 ].map(line => [...new Set(line.split(' '))])
 const aliases = new Map(groups.flatMap(g=>g.map(t=>[t,g])))
 const keys = "qwertyuiop[]asdfghjkl;'zxcvbnm,."
 const cyr = "йцукенгшщзхъфывапролджэячсмитьбю"
 const latin = 'a b v g d e zh z i y k l m n o p r s t u f h ts ch sh sch _ y _ e yu ya'.split(' ')
 const translit = t=>t.replace(/[а-я]/g,c=>latin[c.charCodeAt(0)-1072].replace('_',''))
 const layout = t=>Array.from(t,c=>cyr[keys.indexOf(c)]||keys[cyr.indexOf(c)]||c).join('')
 function clean(s) {
  return normalized(s).replace(/(\d),(?=\d)/g,'$1.')
   .replace(/(\d)\s*м?\s*(?:на|[хx×*])\s*(?=\d)/g,'$1x').replace(/(\dx\d+(?:\.\d+)?)\s*[мm](?![а-яa-z0-9])/g,'$1')
   .replace(/photo\s+booth/g,'photobooth').replace(/photo\s+zone/g,'photozone')
   .replace(/\bbar\s+(?:counter|stand)\b/g,'барная стойка').replace(/[^а-яa-z0-9.]+/g,' ').trim()
 }
 const cache = new Map(), vocab = new Set(aliases.keys()), roman = new Map()
 function words(s) {
  if (!cache.has(s)) cache.set(s,clean(s).split(' '))
  return cache.get(s)
 }
 function init(){
  if(roman.size)return
  for(const k of allIds) for(const t of words(db[k][0])) {
   if (t.length<3 || /\d/.test(t)) continue
   vocab.add(t)
   if (/[а-я]/.test(t)) roman.set(translit(t),t)
  }
 }
 function close(a,b) {
  if(Math.abs(a.length-b.length)>1)return false
  if(a.length>b.length)return close(b,a)
  let i=0
  while(i<a.length&&a[i]===b[i])i++
  if(a.length<b.length)return a.slice(i)===b.slice(i+1)
  return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
 }
 function fix(w) {
  if(/\d/.test(w)||w.length<3||vocab.has(w))return w
  const sw=layout(w)
  if(vocab.has(sw))return sw
  if(roman.has(w))return roman.get(w)
  if(vocab.has(translit(w)))return translit(w)
  if(w.length>=4&&w.length<=32){
   for(const t of vocab)if(t.startsWith(w))return w
   for(const t of vocab)if(t.length>=4&&close(w,t))return t
  }
  return w
 }
 return raw=>{
  init()
  let text=clean(raw)
  if(/^[a-z ]+$/.test(text)&&text.includes(' ')){
   const joined=text.replaceAll(' ','')
   if(vocab.has(layout(joined)))text=joined
  }
  const terms=text.split(' ').filter(Boolean).map(fix)
  const sets=terms.map(w=>aliases.get(w)||[w])
  const label=terms.map((w,i)=>/^shat/.test(w)?'шатер':/^[a-z]+$/.test(w)?sets[i][0]:w).join(' ')
  function test(s) {
   if(!terms.length)return !raw.trim()
   const row=words(s)
   return sets.every((options,i)=>{
    const w=terms[i]
    if(/^\d/.test(w))return row.some(t=>t===w||t.startsWith(w+'x')||t.endsWith('x'+w))
    if(options.length>1)return row.some(t=>options.includes(t))
    const part=w.length>=5?w.replace(/[аяыеийуь]$/,''):w
    return row.some(t=>t.includes(part))
   })
  }
  function score(s){
   const row=words(s)
   return row.join(' ')===label?5:row[0]===label?4:terms.every(t=>row.includes(t))?3:test(s)?2:0
  }
  return {test,score,label}
 }
})()

function menu(){show('Меню','<div class="menuList">'+[
 B('catalog','Каталог проката '+I('next')),L('gotovye-nabory/','Готовые наборы '+I('next')),L('#holidays','Ближайшие праздники '+I('next')),B('calendar','Все поводы '+I('next')),L('#popular','Чаще всего заказывают '+I('next')),
 L('fankeytering/','Кейтеринг '+I('next')),L('katalog/barnye-stoyki/','Барные стойки '+I('next')),B('cat:15','Персонал '+I('next')),L('brending/','Брендинг '+I('out')),L('ploshchadki/','Площадки '+I('next')),B('fav','Избранное '+I('heart')),B('how','Как заказать '+I('next')),B('about','О компании '+I('next')),B('contact','Связаться с нами '+I('chat'))].join('')+'</div>')}
function categoryList(){
 show('Каталог проката',B('search',I('find')+'Поиск по всему каталогу','wideSearch')+'<div class="chooser">'+order.map(i=>category(i,true)).join('')+'</div>'+B('all','Смотреть все позиции '+I('arrow'),'btn ink full'),true)
}
const select=(id,label,arr,val)=>'<label>'+label+'<select id="'+id+'">'+arr.map(([k,t])=>'<option value="'+safe(k)+'" '+(k==val?'selected':'')+'>'+safe(t)+'</option>').join('')+'</select></label>'
const dock=()=>'<div class="dock">'+B('cart',I('cart16')+'Корзина <span class="amount">'+cartSum24()+'</span>','btn ink')+'</div>'
function catalog(c=-1,faves=false,focus=false,replace=false){
 selCat=c;query='';sort='default';sub='';maxRows=20
 let state=null
 stack(()=>{
 if(state){({selCat,query,sort,sub,maxRows}=state)}
 const listIds=faves?allIds.filter(k=>fav.has(k)):selCat<0?allIds:catList[selCat]
 const subs=[...new Set(listIds.map(k=>db[k][6]).filter(Boolean))]
 const title=faves?'Избранное':selCat>=0?categories[selCat]:'Поиск по каталогу'
 const menu21=(id,label,arr,val)=>select(id,label,arr,val).replace('<select','<span><select').replace('</select>','</select>'+I('down')+'</span>')
 const scoped=selCat>=0&&!faves,active=scoped||sort!=='default'
 const extras21=[
  !faves?menu21('scope','Раздел',[[-1,'Любой раздел'],...order.map(i=>[i,categories[i]])],selCat):'',
  scoped&&subs.length>1?menu21('sub','Вид оборудования',[['','Все виды'],...subs.map(n=>[n,n])],sub):'',
  menu21('sort','Сортировка',[['default','По совпадению'],['low','Сначала дешевле'],['high','Сначала дороже']],sort)
 ].join('')
 show(title,`<div class="catalogSearch21"><label class="findInput">${I('find')}<input id="query" type="search" placeholder="Поиск" aria-label="Поиск по каталогу" value="${safe(query)}" autocomplete="off"></label>
 <details class="options21"${active?' open':''}><summary>${I('tune')}${faves?'Сортировка':'Фильтры и сортировка'}${I('down')}</summary><div class="menuRow21">${extras21}</div></details></div>
 <div id="found"></div><div class="grid" id="results"></div><div id="more"></div>${dock()}`,true)
 const refresh=()=>{
 state={selCat,query,sort,sub,maxRows};const match=search33(query);let ids=listIds.filter(k=>(!sub||db[k][6]===sub)&&match.test(lookup[k]))
 if(sort!=='default')ids.sort((a,b)=>orderCost24(db[a][1],db[b][1],sort==='low'?1:-1))
 else if(query.trim())ids.sort((a,b)=>match.score(db[b][0])-match.score(db[a][0]))
 let hits=!faves&&selCat===-1&&query.trim()?packs.map((v,i)=>[i,v]).filter(([i,v])=>match.test(v[0]+' '+v[1])).slice(0,5):[]
 const hallOptions=(!faves&&selCat===-1?hallHits37(query):[])
 $('#found').innerHTML=(hallOptions.length?'<div class="matchpacks">'+hallOptions.map(h=>'<a class="soft" href="'+safe(h.to20)+'">'+safe(h.title20)+' · Площадка '+I('next')+'</a>').join('')+'</div>':'')+(hits.length?'<div class="matchpacks">'+hits.map(([i,v])=>B('pack:'+i,safe(v[0])+' · '+price(v[6])+' '+I('next'))).join('')+'</div>':'')+word(ids.length,'позиция','позиции','позиций')
 $('#results').innerHTML=ids.slice(0,maxRows).map(k=>product(k)).join('')||(hallOptions.length?'':'<div class="empty">'+(faves&&!fav.size?'Нажмите сердечко на товаре, и он появится здесь.':'Подходящих позиций нет. Попробуйте другое название или раздел.')+B('all','Весь каталог','soft')+'</div>')
 $('#more').innerHTML=ids.length>maxRows?'<button class="soft full">Показать ещё</button>':''
 if($('#more button'))$('#more button').onclick=()=>{maxRows+=20;refresh()}
 sync()
 }
 $('#query').oninput=e=>{query=e.target.value;maxRows=20;refresh()}
 if($('#scope'))$('#scope').onchange=e=>{const q=query;selCat=+e.target.value;sub='';maxRows=20;query=q;state=null;panels.at(-1).draw()}
 if($('#sub'))$('#sub').onchange=e=>{sub=e.target.value;maxRows=20;refresh()}
 $('#sort').onchange=e=>{sort=e.target.value;maxRows=20;refresh()}
 refresh()
 if(focus&&!drawing&&selCat<0)$('#query').focus()
 },replace)
}
const quickGroups=[['pick','Подборка'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['detskij-prazdnik','Детский праздник'],['korporativ','Корпоратив'],['vypusknoj','Выпускной']]
function reasonsBar(){
 $('#reasons').innerHTML=quickGroups.map(([k,t])=>B('reason:'+k,t,'tab'+(mode===k?' on':''))).join('')+B('calendar','Все поводы '+I('down'),'tab'+(mode!=='pick'&&!quickGroups.some(([s])=>s===mode)?' on':''))
}
function renderPacks(slug,guests='',scroll=false){
 mode=slug;nGuests=guests
 $('#setsTitle').textContent=genitive[slug]?'Готовые наборы для '+genitive[slug]:'Готовые наборы: оборудование на весь праздник одним заказом'
 reasonsBar()
 let ids=slug==='pick'?starter.slice():packs.map((p,i)=>i).filter(i=>slug==='any'||packs[i][8]===slug||occasion22.get(i)===slug).sort((a,b)=>packs[a][6]-packs[b][6])
 const hints=[]
 if(slug!=='pick')hints.push(slug==='any'?'Все поводы':'')
 if(guests){
  hints.push(word(+guests,'гость','гостя','гостей'))
  const hit=ids.filter(i=>packs[i][2]>=+guests).sort((a,b)=>packs[a][2]-packs[b][2]||packs[a][6]-packs[b][6])
  if(hit.length)ids=hit
  else{ids=[];hints.push('Готового набора такой вместимости нет')}
 }
 $('#sets .batch22')?.remove()
 $('#kits').classList.remove('grid22')
 const options=slug==='pick'&&!guests?start22:ids
 const shown=Math.min(6,ids.length)
 $('#kits').innerHTML=ids.length?ids.slice(0,shown).map(card).join(''):'<div class="empty">Соберём комплект под ваше число гостей.'+B('toOrder','Заказать подбор','btn ink')+'</div>'
 $('#kits').insertAdjacentHTML('afterend',batch22(options,'',shown,ids.length>3))
 $('#pickInfo').hidden=!hints.length
 if(hints.length)$('#pickInfo').innerHTML=(genitive[slug]?L(occHref(slug),'Открыть страницу события '+I('out'),'eventMore'):'')+safe(hints.filter(Boolean).join(' · '))+' '+B('reason:pick','Сбросить выбор','reset')
 $('#kits').scrollLeft=0;updateArrows()
 if(scroll)$('#sets').scrollIntoView()
}
function picker(){
 show('Подобрать набор','<div class="form">'+select('occasion','Что празднуете?',[['any','Все поводы'],...reasons],mode==='pick'?'any':mode)+'<label>Сколько гостей?<input id="guests" type="number" min="1" max="100000" inputmode="numeric" placeholder="Например, 50" value="'+safe(nGuests)+'"></label>'+B('match','Показать наборы '+I('arrow'),'btn red full')+'</div>')
}
const why='Стоимость доставки и монтажа менеджер рассчитает отдельно. Наличие на выбранную дату нужно подтвердить.'
const sharing=url=>B('share:'+url,I('copy')+'Скопировать ссылку','textLink full')
function related(k){
 const ids=packs.flatMap((p,i)=>Object.keys(p[7]).some(id=>canonicalKey(id)===k)?[i]:[])
 return ids.length?'<div class="examples"><h3>'+(profiles22[k]?'Готовые программы '+profiles22[k][0]:'В готовых наборах')+'</h3>'+related22(ids)+'</div>':''
}
function detail(k){
 const [title,p,c,src,period,spec,subcat]=db[k]
 show(title,'<div class="gallery">'+pic(src,title,'detailImage',false)+'</div><div id="galleryRail"></div><div class="total">'+cardRate24(k)+'</div><p class="desc">'+safe([subcat,spec].filter(Boolean).join(' · '))+'</p><p class="fine">'+why+'</p>'+'<div class="chooseQty"><input type="number" id="quickUnits" aria-label="Количество" min="1" step="1" max="99999" required value="1" inputmode="numeric">'+B('purchase:'+k,'В корзину · '+price(p),'btn ink')+'</div>'+B('orderOne:'+k,'Заказать '+I('arrow'),'btn ink full')+related(k)+(c>=0?B('cat:'+c,'В раздел «'+categories[c]+'»','soft full'):'')+sharing(itemHref(k)))
 const qty=$('#quickUnits'),purchase=$('.chooseQty button')
 const record=panels.at(-1)
 qty.value=record.count||1
 qty.oninput=()=>{record.count=qty.value;const rate=unitRate21(k,qty.valueAsNumber);purchase.textContent=qty.validity.valid?'В корзину · '+price(amountFor24(k,Number(qty.value))):'В корзину'}
 qty.oninput()
 const el=$('#galleryRail')
 if(k===whiteBar21){el.innerHTML=ph18[k].slice(0,2).map((u,i)=>B('photo:'+i,pic(u),'thumbnail','Фото '+(i+1))).join('');return}
 if(!photoData)photoData=fetch(new URL('photos.json',document.baseURI)).then(r=>r.json()).catch(()=>({}))
 photoData.then(d=>{if(el.isConnected&&d[k])el.innerHTML=[src,...d[k]].map((u,i)=>B('photo:'+i,pic(u),'thumbnail','Фото '+(i+1))).join('')})
}
function topSet(i){
 topGroup=i
 document.querySelectorAll('#topTabs button').forEach((el,j)=>{el.classList.toggle('on',i===j);el.setAttribute('aria-pressed',String(i===j))})
 $('#popularItems').innerHTML=popular20(i).slice(0,12).map((k,j)=>product(k)).join('')
 $('#popularItems').scrollLeft=0;sync();updateArrows()
}

const dateField=()=>'<label>Дата мероприятия<input type="date" id="when" min="'+new Date(Date.now()+10800000).toISOString().slice(0,10)+'" value="'+safe(eventDate)+'"></label>'
const checkoutList=()=>cart.map(({id,name,price:p,qty},i)=>{
 const art=ph18[id]?'<div class="phbox18">'+front18(id)+'</div>':db[id]?pic(db[id][3],name):I('cart16')
 const visual=db[id]?L(itemHref(id),art,'thumb19'):art
 return '<div class="cartLine">'+visual+'<div class="productCart19">'+(db[id]?L(itemHref(id),safe(name)):safe(name))+'<small>'+price(p)+' '+(db[id]?safe(tariff22(id)):'')+'</small>'+cartBrand18(cart[i],i)+'</div><div class="qty">'+B('minus:'+i,I('sub'),'','Уменьшить количество')+'<b>'+qty+'</b>'+B('plus:'+i,I('add'),'','Увеличить количество')+'</div><b class="linePrice19">'+price(db[id]?amountFor24(id,qty):qty*p)+'</b>'+B('remove:'+i,I('bin'),'action','Убрать из корзины')+'</div>'
}).join('')
function refreshCart(){
 if(!cart.length)window.drawFreight37?.()
 if(!cart.length)return show('Корзина','<div class="empty">Выберите оборудование в каталоге или добавьте готовый набор.'+B('build','Каталог проката','btn ink full')+L('gotovye-nabory/','Готовые наборы','soft full')+'</div>')
 show('Корзина','<div class="cartLines">'+checkoutList()+'</div><div class="receipt19"><div class="total">'+summary24()+' <b>'+(someQuote24()&&!total()?req24:price(total()))+'</b></div><p>'+shipping16(total())+(cart.some(x=>x.brand)?' Печать рассчитаем отдельно.':'')+'</p>'+
 '<div class="finish19">'+B('build',I('add')+'Добавить ещё','btn white')+B('contact','Оформить заказ '+I('arrow'),'btn ink')+'</div></div>'+B('copy',I('copy')+'Скопировать заказ','textLink full'),true)
 modal.classList.add('cart19');renderClear();window.drawFreight37?.()
}

function orderText(){
 return ['Здравствуйте! Хочу '+(cart.length?'уточнить наличие и стоимость аренды.':'подобрать оборудование для мероприятия.'),eventDate?'Дата: '+fullDate(eventDate):'',nGuests?'Гостей: '+nGuests:'',reasons.find(([s])=>s===mode)?.[1]||'',...cart.map(r=>r.name+(r.brand?' с брендингом':'')+(r.id===whiteBar21?' · '+barEstimate21(r.qty):' × '+r.qty+' = '+price(db[r.id]?amountFor24(r.id,r.qty):r.price*r.qty)+(db[r.id]&&!quote24(r.id)&&!qtyPrice24[r.id]?' за '+unit(r.id):''))+(r.brand?'. Печать отдельно.'+(r.print?' '+r.print:''):'')),cart.length?(someQuote24()?'Стоимость ':'Итого от ')+cartSum24()+'. '+(window.cartDelivery37?.()||shipping16(total())):'',orderComment].filter(Boolean).join('\n')
}
async function clipboard(text){
 try{await navigator.clipboard.writeText(text);notify('Скопировано');return true}
 catch{stack(()=>{show('Скопируйте текст','<textarea rows="7">'+safe(text)+'</textarea>'+chatlinks());$('dialog textarea').select()});return false}
}
function about(){
 show('Прокат Столица','<p>Сдаём оборудование для мероприятий в Москве и области. Работаем по договору, принимаем оплату по счёту.</p>'+companyContacts()+chatlinks()+L('usloviya/#delivery','Рассчитать доставку '+I('arrow'),'btn ink full'))
}
function how(){
 show('Как заказать','<ol class="steps">'+['Добавьте готовый набор или отдельные позиции в корзину.','Сообщите дату менеджеру и отправьте запрос в Telegram или Max. Менеджер проверит наличие и рассчитает доставку.','Согласуйте расчёт, подпишите договор и оплатите счёт.','Мы привезём и установим оборудование, а после праздника заберём его.'].map(s=>'<li>'+s+'</li>').join('')+'</ol>'+B(cart.length?'cart':'picker',cart.length?'К корзине':'Подобрать набор','btn ink full'))
}
function softSeating(){
 show('Мягкие диваны','<p class="desc">Подберите модель для зоны отдыха. Цвет и размеры смотрите в карточке каждого дивана.</p><div class="grid trio">'+sofas.map(k=>product(k)).join('')+'</div>'+dock(),true)
}
function decoration(){
 const k='ps-ea9ba6bf'
 show('Оформление шарами','<p class="desc">Можно подобрать связки шаров к шатру или оформить целую фотозону. Для оформления в цветах компании укажите нужные оттенки и нужен ли логотип.</p>'+B('decorBrief','Обсудить оформление '+I('arrow'),'btn red full')+'<div class="examples"><h3>Готовая фотозона</h3>'+B('item:'+k,pic(db[k][3])+'<span>'+safe(db[k][0])+'<small>от '+price(db[k][1])+' за сутки</small></span>'+I('next'),'piece')+'</div>'+L('brending/','Варианты брендинга '+I('out'),'textLink full'))
}
function updateArrows(){
 if(!$('#kits'))return
 for(const id of ['kits','popularItems','holidayStrip']){
  const rail=$('#'+id),buttons=rail.closest('section').querySelector('.arrows')
  const space=rail.scrollWidth-rail.clientWidth
  buttons.hidden=space<=2||rail.classList.contains('grid22')
  buttons.firstElementChild.disabled=rail.scrollLeft<2
  buttons.lastElementChild.disabled=rail.scrollLeft>=space-2
 }
}
if(!$('#kits')){
 document.querySelectorAll('a[href^="#"]').forEach(a=>{if(a.matches('.bottom a:last-child')||a.hasAttribute('data-local'))return; a.href=new URL('./'+a.getAttribute('href'),document.baseURI).href})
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
 case 'cat':if(categories[i])location.assign(previewTarget38(catURL(i),document.baseURI));return
 case 'venues':location.assign(previewTarget38('ploshchadki/',document.baseURI));return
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
 case 'toOrder':if(modal.open)hide();if($('#order'))$('#order').scrollIntoView({block:'center'});else location.href=new URL('./#order',document.baseURI);return
 case 'top':return topSet(i)

 case 'occasion':if(!$('#kits')){location.assign(previewTarget38('?occasion='+k+'#sets',document.baseURI));return}hide();return renderPacks(k,'',true)
 case 'reason':return renderPacks(k)
 case 'match':{
  if(!$('dialog #guests').reportValidity())return
  const slug=$('dialog #occasion').value,g=$('dialog #guests').value
  if(!$('#kits')){location.assign(previewTarget38('?occasion='+slug+'&guests='+encodeURIComponent(g)+'#sets',document.baseURI));return}hide();return renderPacks(slug,g,true)
 }
 case 'pack':return stack(()=>kit(i))
 case 'item':if(Object.hasOwn(db,k))location.assign(previewTarget38(itemHref(k),document.baseURI));return
 case 'photo':$('.detailImage').src=b.querySelector('img').src;return
 case 'like':
  if(fav.has(k))fav.delete(k);else fav.add(k)
  save('ps-heart-v5',[...fav]);sync()
  if($('#panelTitle')?.textContent==='Избранное')panels.at(-1).draw()
  return
 case 'add':add({[k]:1});return notify('В корзине · '+cartSum24())
 case 'purchase':if(!$('#quickUnits').reportValidity())return;add({[k]:Number($('#quickUnits').value)});return stack(refreshCart,true)
 case 'append':add(packs[i][7]);return stack(refreshCart,true)
 case 'cartBrand':{const r=cart[i];if(!r)return;const y=modal.scrollTop;r.brand=!r.brand;save('prokat-smeta',cart);refreshCart();modal.scrollTop=y;const b18=$('#brand18');if(b18&&$('.seatDetail').dataset.key===r.id&&hasBrand18(r.id)!==r.brand)b18.click();return}
 case 'cart':return stack(refreshCart)
 case 'plus':case 'minus':case 'remove':{
  const pos=modal.scrollTop
  if(!cart[i])return
  cart[i].qty+=act==='plus'?1:-1
  if(act==='remove'||!cart[i].qty)cart.splice(i,1)
  else cartRate21(cart[i])
  save('prokat-smeta',cart);refreshCart();modal.scrollTop=pos;return
 }
 case 'share':clipboard(new URL(k,document.baseURI).href);return
 case 'copy':if(checkDate())clipboard(orderText());return
 case 'draft':clipboard($('.draft').value);return
 case 'contact':if(checkDate())stack(contactPanel);return
 case 'prepare':return stack(contactPanel)
 case 'about':location.assign(previewTarget38('o-kompanii/',document.baseURI));return
 case 'how':return stack(how)
 case 'faq':if(modal.open)hide();if($('#questions'))$('#questions').scrollIntoView();else location.href=new URL('./#questions',document.baseURI);return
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
window.addEventListener('resize',updateArrows)
window.addEventListener('scroll',()=>$('header').classList.toggle('raised',scrollY>0),{passive:true})
$$('.rail').forEach(r=>r.addEventListener('scroll',updateArrows,{passive:true}))
if($('#kits')){
 $('.expand').setAttribute('aria-expanded','false')
 {
   const strip=$('.holidayList'),next=document.createElement('template')
   next.innerHTML=holidayList()
   const attrs=new Map(Array.from(strip.querySelectorAll('img[srcset]'),im=>[im.getAttribute('src'),im]))
   for(const im of next.content.querySelectorAll('img')){
    const prior=attrs.get(im.getAttribute('src'))
    if(prior)for(const attr of ['sizes','srcset','width','height'])if(prior.hasAttribute(attr))im.setAttribute(attr,prior.getAttribute(attr))
   }
   strip.replaceChildren(next.content)
  }
 reasonsBar();updateArrows();document.querySelectorAll('#topTabs button').forEach((el,j)=>el.setAttribute('aria-pressed',String(j===0)))
}
sync()
window.addEventListener('pageshow',()=>{cart=getcart();fav=new Set(get('ps-heart-v5',[]));sync()})

if(!$('#kits')){const up=$('.bottom a:last-child');up.href=location.pathname+'#top'}
const deep=new URLSearchParams(location.search),requestedItem=deep.get('item'),requestedKit=packs.findIndex((p,i)=>p[8]+'/'+p[9]===deep.get('kit'))
if($('#kits') && (reasons.some(([k])=>k===deep.get('occasion'))||deep.get('occasion')==='any')){
 const g=Number(deep.get('guests'));renderPacks(deep.get('occasion'),Number.isInteger(g)&&g>0&&g<=100000?String(g):'',true)
}
if(Object.hasOwn(db,requestedItem))location.replace(previewTarget38(itemHref(requestedItem),document.baseURI))

else if(requestedKit>=0)document.addEventListener('DOMContentLoaded',()=>stack(()=>kit(requestedKit)),{once:true})
if(deep.has('item')||deep.has('kit'))modal.addEventListener('close',()=>{deep.delete('item');deep.delete('kit');history.replaceState(null,'',location.pathname+(deep.size?'?'+deep:'')+location.hash)},{once:true})

;(function(){
 const chosen=new URLSearchParams(location.search).get('search')
 if(chosen==='plain'||chosen==='frame')document.documentElement.dataset.search=chosen
 if(document.getElementById('mainSearch')&&window.parent!==window){
   window.addEventListener('message',e=>{
    if(e.origin!==location.origin||e.source!==window.parent||!['plain','frame'].includes(e.data?.search22))return
    document.documentElement.dataset.search=e.data.search22
   })
 }
})()

  function confirmClear(button) {
    const prompt = document.createElement('dialog')
    prompt.className = 'cartPrompt33'
    prompt.setAttribute('role', 'alertdialog')
    prompt.setAttribute('aria-labelledby', 'cartQuestion33')
    prompt.setAttribute('aria-describedby', 'cartCount33')
    prompt.innerHTML = `
      <h2 id="cartQuestion33">Очистить корзину?</h2>
      <p id="cartCount33">Удалить ${word(cart.length, 'позицию', 'позиции', 'позиций')} из корзины?</p>
      <div>
        <button type="button" class="btn soft" autofocus>Отмена</button>
        <button type="button" class="btn ink">Очистить</button>
      </div>`
    // The prompt belongs to this render only. A change in another tab replaces it.
    button.closest('.sheet').append(prompt)
    prompt.addEventListener('close', () => prompt.remove(), {once: true})
    prompt.onclick = e => { if (e.target === prompt) prompt.close() }
    prompt.querySelector('.soft').onclick = () => prompt.close()
    prompt.querySelector('.ink').onclick = () => {
      prompt.close()
      cart.length = 0
      save('prokat-smeta', cart)
      toast.classList.remove('visible')
      refreshCart() // show() also synchronises the header and product controls.
      modal.querySelector('[data-act="build"]').focus({preventScroll: true})
    }
    prompt.showModal()
  }

  function renderClear() {
    const close = modal.querySelector('.panelHead [data-act="close"]')
    if (!close || !modal.querySelector('.cartLines') || modal.querySelector('.cartClear33')) return
    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'soft cartClear33'
    button.innerHTML = I('bin') + 'Очистить корзину'
    button.setAttribute('aria-haspopup', 'dialog')
    button.onclick = () => confirmClear(button)
    close.before(button)
  }


/* delivery37 start */
;(()=>{
// The same local search is used in the shopping cart and delivery calculators.
// The club's postal address differs from the original directory record.
// https://iksha-river-club.ru/contacts/ gives 25 km + 600 m + 600 m.
const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'').replace(/нахабин[ао]/g,'нахабино')
const chars=Object.fromEntries([...'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e zh z i i k l m n o p r s t u f h ts ch sh shch - y - e yu ya'.split(' ')[i]]))
const fold=s=>norm(s).replace(/[а-я]/g,c=>chars[c]).replaceAll('-','').replace(/club|klub/g,'klab').replace(/moscow/g,'moskva').replace(/kh/g,'h')
const club='Iksha River Club'
function enrich(row){
 const r=row.slice()
 if(r[0]===club){r[1]='Московская область, д. Большая Чёрная, ул. Пионерская, 2/1 (почтовый адрес)';r[4]=26;r[7]='route'}
 if(r[0]==='River Club Moscow')r[1]='Москва, ул. Авиационная, 79, корп. 1, стр. 2'
 return r
}
function distance(r){
 return r[4]==null?'Уточните зону и маршрут':r[4]===0?'В пределах МКАД':r[7]==='route'?'Около 26 км от МКАД по схеме клуба':'Около '+r[4]+' км от МКАД по прямой'
}
function index(rows){
 const data=rows.map(enrich).map(r=>[r,norm(r[0]),fold(r[0]),norm(r[1]),fold([r[1],r[5],r[6]].join(' '))])
 return term=>{
  const raw=norm(term),q=fold(term),parts=term.split(/[^а-яА-ЯёЁa-zA-Z0-9]+/).map(fold).filter(Boolean)
  const similar=['x','h','iks'].some(p=>q.startsWith(p+'r')&&['riverklab','riverclub','riverklub'].some(w=>(p+w).startsWith(q)))
  if(!raw||!q)return []
  const hits=[]
  for(const [r,a,f,b,g] of data){
   let score=a===raw?0:f===q?1:similar&&r[0]===club?2:similar&&f.includes('riverklab')?3:a.startsWith(raw)?4:f.startsWith(q)?5:a.includes(raw)?6:f.includes(q)?7:b.startsWith(raw)?8:b.includes(raw)?9:g.includes(q)?10:parts.length>1&&parts.every(p=>f.includes(p)||g.includes(p))?11:12
   if(score<12)hits.push([score,r])
  }
  return hits.sort((x,y)=>x[0]-y[0]).slice(0,40).map(x=>x[1])
 }
}
function label(r){return (r[0]===club?'Икша Ривер Клаб · ':'')+r[0]}
window.places37={norm,index,distance,label}
if(typeof refreshCart!=='function'||typeof orderText!=='function')return
let lookup,loading
function load(){
 if(!loading)loading=(window.venues36?Promise.resolve(window.venues36):fetch(new URL('venues.json',document.baseURI)).then(r=>r.json()).then(rows=>rows.map(r=>[r[1],r[15]||r[5],r[14]?.[0],r[14]?.[1],r[14]?.[3],r[8],r[16]]))).then(rows=>lookup=index(rows)).catch(()=>{loading=null})
 return loading
}
const rates=[['Грузовая',8000,75],['С гидробортом',30000,150],['Фура до 10 т',45000,200],['Фура от 10 до 15 т',50000,225]]
const initial=()=>({open:false,address:'',zone:'city',km:'',vehicle:'auto',approx:'',picked:''})
let state=initial()
function calculate(){
 const n=cart.reduce((a,r)=>a+r.qty,0)
 const unknown=someQuote24()||cart.some(r=>!db[r.id]),print=cart.some(r=>r.brand)
 const light=cart.every(r=>/^(Стулья|Столы банкетные и фуршетные|Посуда и приборы|Текстиль|Пуфы)/i.test(db[r.id]?.[6]||'')||/^Подушка на стул/.test(r.name))
 const auto=state.vehicle==='auto',v=auto?(light&&!unknown?0:null):Number(state.vehicle)
 const [car,base,rate]=rates[v]||['Машину уточнит менеджер']
 const km=state.zone==='far'?Number(state.km):0
 const incomplete=state.zone==='ask'||state.zone==='far'&&(!Number.isSafeInteger(km)||km<1)
 const cost=total(),free=cost>=350000
 const fee=incomplete||km>200?null:free?0:v===null?null:base+km*rate
 const final=fee===null||unknown?'По запросу':'от '+price(cost+fee)+(print?' + печать':'')
 const math=incomplete?'Уточните зону и километры от МКАД.':km>200?'Свыше 200 км нужен отдельный расчёт.':free?'Аренда от 350 000 ₽.':v===null?'Можно выбрать машину и сравнить тарифы.':price(base)+(km?' + '+km+' км × '+price(rate)+'/км':' в пределах МКАД')
 const why=auto?(v===null?'Для этого состава нужны размеры груза и условия погрузки.':'Для мебели и сервировки выбрали базовый грузовой тариф. Менеджер проверит, поместится ли заказ в одну машину.'):'Вы выбрали машину вручную. Вместимость уточнит менеджер.'
 const route=state.zone==='ask'?'Зона не выбрана':state.zone==='far'?incomplete?'За МКАД, километраж уточнить':km+' км от МКАД'+(state.approx==='line'?' по прямой':state.approx==='route'?' по схеме клуба':' по дороге'):'В пределах МКАД'
 const delivery=fee===null?'По запросу':fee===0?'Бесплатно':price(fee)
 return {n,why,car,route,delivery,final,math,unknown,print}
}
function summary(){
 if(!state.open||!cart.length||!modal.open||!modal.querySelector('.cartLines'))return ''
 const r=calculate()
 return ['Предварительная доставка · '+r.car,state.address,r.route+' · '+r.delivery,'Аренда с доставкой · '+r.final,'Монтаж, подъём и точный маршрут уточнить.'].filter(Boolean).join('\n')
}
window.cartDelivery37=summary
window.drawFreight37=function(){
 if(!cart.length){state=initial();return}
 const note=modal.querySelector('.receipt19 > p')
 if(!note)return
 const wrap=document.createElement('details')
 wrap.className='freight37';wrap.open=state.open
 note.after(wrap);note.hidden=state.open
 wrap.innerHTML='<summary>Рассчитать доставку</summary><div class="grid37"><label class="address37">Площадка или адрес<input type="text" maxlength="400" placeholder="Например, Икша Ривер Клаб" autocomplete="off" role="combobox" aria-controls="cartPlaces37" aria-expanded="false"><span id="cartPlaces37" role="listbox" aria-label="Подходящие площадки" hidden></span></label><small class="info37"></small><label>Зона доставки<select name="region37"><option value="city">В пределах МКАД</option><option value="far">За МКАД</option><option value="ask">Уточнить зону</option></select></label><label>От МКАД, км<input type="number" step="1" min="1" inputmode="numeric" name="km37" placeholder="Пробег по дороге"></label><label class="type37">Машина<select name="car37"><option value="auto">Подобрать по корзине</option>'+rates.map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><div class="cost37" role="status"></div></div>'
 const find=s=>wrap.querySelector(s),field=find('.address37 input'),results=find('#cartPlaces37'),zone=find('[name=region37]'),km=find('[name=km37]'),type=find('[name=car37]'),info=find('.info37')
 field.value=state.address;km.value=state.km;zone.value=state.zone;type.value=state.vehicle
 let matches=[],active=-1
 function update(){
  const r=calculate()
  km.disabled=state.zone!=='far'
  info.textContent=state.picked?state.picked+' · '+r.route:state.address?'Проверьте зону и укажите пробег по дороге.':'Сумму пересчитаем при изменении корзины.'
  find('.cost37').innerHTML='<b>'+r.car+' · Всего в заказе '+r.n+' ед.</b><small>'+r.why+'</small><div>Доставка <b>'+r.delivery+'</b></div><small>'+r.math+'</small><div>Аренда с доставкой <b>'+r.final+'</b></div><small>Предварительно. Маршрут, подъём и монтаж согласуем отдельно.'+(r.unknown?' В корзине есть позиции без цены.':'')+'</small>'
 }
 function close(){results.hidden=true;field.setAttribute('aria-expanded','false');field.removeAttribute('aria-activedescendant');active=-1}
 function pick(r){
  if(!r)return
  field.value=state.address=r[0]+', '+r[1]
  state.picked=r[1];state.km=km.value=r[4]||'';state.zone=zone.value=r[4]==null?'ask':r[4]?'far':'city'
  state.approx=r[7]||'line';close();update()
 }
 async function search(){
  if(!norm(field.value).length||state.picked)return close()
  if(!lookup){info.textContent='Ищем площадки…';await load()}
  if(!wrap.isConnected||document.activeElement!==field||state.picked||!norm(field.value).length)return
  if(!lookup){info.textContent='Список недоступен. Укажите адрес и зону вручную.';return close()}
  matches=lookup(field.value);active=-1
  if(!matches.length){results.replaceChildren();info.textContent='Совпадений нет. Укажите адрес и зону вручную.';return close()}
  results.innerHTML=matches.map((r,i)=>'<button role="option" aria-selected="false" type="button" id="cartOpt37-'+i+'" data-i="'+i+'">'+safe(label(r))+'<small>'+safe(r[1])+' · '+safe(distance(r))+'</small></button>').join('')
  results.hidden=false;results.scrollTop=0;field.setAttribute('aria-expanded','true')
 }
 field.onfocus=search
 field.oninput=()=>{
  if(state.picked){state.picked=state.approx='';state.km=km.value=''}
  state.zone=zone.value=field.value.trim()?'ask':'city'
  state.address=field.value.trim();update();search()
 }
 field.onkeydown=e=>{
  if(results.hidden)return
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
  if(e.key==='Enter'){e.preventDefault();pick(matches[Math.max(0,active)])}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();active=active<0?(e.key==='ArrowUp'?matches.length-1:0):(active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
   Array.from(results.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)))
   const b=results.children[active];field.setAttribute('aria-activedescendant',b.id)
   if(b.offsetTop<results.scrollTop)results.scrollTop=b.offsetTop
   else if(b.offsetTop+b.offsetHeight>results.scrollTop+results.clientHeight)results.scrollTop=b.offsetTop+b.offsetHeight-results.clientHeight
  }
  if(e.key==='Tab')close()
 }
 results.onmousedown=e=>e.preventDefault()
 results.onclick=e=>{const b=e.target.closest('button');if(b)pick(matches[b.dataset.i])}
 field.onblur=e=>{if(!results.contains(e.relatedTarget))close()}
 zone.onchange=()=>{state.zone=zone.value;state.approx='';state.km=km.value='';update()}
 km.oninput=()=>{state.km=km.value;state.approx='';update()}
 type.onchange=()=>{state.vehicle=type.value;update()}
 wrap.ontoggle=()=>{state.open=wrap.open;note.hidden=state.open;if(state.open)load();update()}
 update()
}
})()
/* delivery37 end */
/* venue global search */
let venueIndex37
function hallHits37(raw){
 if(raw.trim().length<3)return []
 venueIndex37 ||= window.places37.index([["Art Loft Dream"],["Банкетный зал «40-й меридиан»"],["ЦАО Лофт, «Лофт I»"],["Hotel Loft Restaurant"],["Кафе «Андерсон», зал «Лас-Пальмас»"],["Каминный зал Английского клуба"],["Конференц-зал «Щепкин»"],["Лофт «Огюст Роден»"],["Лофт «Рене Магритт»"],["Лофт-пространство «Параллель»"],["Marea"],["Орбита «День и ночь»"],["Пространство Backroom"],["Ресторан «Небесный тихоход»"],["Усадьба Васильчиковых на Большой Никитской"],["Усадьба Зубовых"],["White Podium"],["Конференц-зал в санатории Ерино"],["Банкетный зал «Садко»"],["Braining Bar"],["GEO Loft"],["Конференц-зал в отеле «Астро Плаза»"],["Лофт «Как дела?»"],["Палаты А. Д. Друцкого"],["Яхт клуб Нептун"],["Банкетный зал «Арсенал»"],["Банкетный зал «Аллюр»"],["Ресторанный зал Just Residence"],["Voronin Loft"],["Ресторан «18.12»"],["Банкетный зал «Графский»"],["Contrabanda Hall в LOFT#5"],["Кулинарная студия «Accademia Del Gusto»"],["Лофт «Микеланджело Буонарроти»"],["Малый зал особняка Юсуповых"],["Настроение Лофт"],["Ресторан Verdi"],["Кафе «Вишневый сад»"],["А53Secret Gallery"],["Agnostic Loft"],["АйДаБаран"],["Alibi Loft"],["Арт Банкет Холл"],["Azimut loft"],["Банкетный зал «Ренессанс»"],["Банкетный зал «Бархатный»"],["Банкетный зал «Кадриль»"],["Банкетный зал «Кантри»"],["Бизнес-центр TUMO"],["City Retreat Club"],["Clever Loft - CLASSIC"],["Дворец «Оперный дом»"],["Empire Sky Loft"],["Кафе «Ясон»"],["Конференц-зал «Пушкин»"],["Лаундж-зона в клубе CosMos Lounge"],["Лофт на Серпуховской"],["Лофт Only You"],["Луна и лотос"],["Magnus Locus"],["Small Hall в LOFT#5"],["Танцевальный зал Вдохновение"],["Центр развития «Среда возможностей»"],["ТвоёКино"],["Усадьба генерала Орлова"],["Усадьба Роден"],["Bogema, лофт Balance"],["Лофт «Эйфория»"],["Арт-пространство «Free Time»"],["Cross+studio, зал «Байкал»"],["Hall 14"],["Кафе «Андерсон», зал «Людвиг»"],["Лофт «Анри Руссо»"],["Лофт Атмосфера"],["Лофт Королевство праздников"],["Лофт «Лаборатория»"],["Лофт «Сказка»"],["Лофт у дяди Саши"],["Memory Place - зал Classic"],["Лофт Norrland"],["Планета праздников"],["Vibes Loft Party"],["Зал «Библиотека»"],["Зал «Саргсян»"],["Конференц-зал «Скрябин»"],["Lampa Studios, зал «Эдисон»"],["Банкетный зал «Каминный»"],["Lado"],["Яровит Лофт"],["Арт Пространство Кристофер"],["Лофт «Фарфор»"],["Лофт-студия L8"],["Лофт «Юность»"],["Лофт «Зефирка»"],["Ресторан «ХАТА», Традиционный зал"],["Усадьба Суханово"],["Арт-пространство «Байрес»"],["EXIT loft"],["Караоке-клуб «Третьяков», Каминный зал"],["Конференц-зал Отель «Аэрополис»"],["Лофт by ВОЛГА"],["Лофт «Кандинский»"],["Лофт «Космос»"],["Лофт «Станция 2025», зал Void"],["Ресторан Bellini"],["Ресторанный зал «Бархат»"],["Зал «Мансарда»"],["Арт-пространство «Тайная»"],["Bogema, лофт Estetika"],["Лофт «Пабло Пикассо»"],["Ресторан «ХАТА», Белый зал"],["Ресторан-караоке «Сказка Lounge»"],["Банкетный зал «Бангало»"],["Кафе - игровая «На Луне»"],["Лофт Show Today"],["Ресторан «ХАТА», зал «Уютный чердак»"],["Ресторан «Пошаблим?»"],["Зал «Зимний сад»"],["Атриум Хлебного дома"],["Бар «Черновар»"],["Лофт «Амедео Модильяни»"],["Лофт «Эгон Шиле»"],["Лофт Твой Праздник"],["Ресторан Fisherix"],["Ресторан «Кубдари»"],["Лофт Dream Forest"],["Лофт «Лось»"],["Maybe Loft - Зал GALLERY"],["Банкетный зал «Арт-деко»"],["Лофт-пространство «Графит»"],["Лофт-пространство NEFTЬ"],["Танцевальный зал Монарх"],["VS Arena CLUB"],["Банкетный зал «Классик»"],["Лофт-пространство GOLD"],["Mason Stone"],["ИскраХолл, Банкетный зал"],["Банкетный зал «Малиновка»"],["Банкетный зал Massimo"],["Банкетный зал «Легенда»"],["Банкетный зал Лофт 1978"],["Банкетный зал «Пегас»"],["Barokko sky «Уют у Камина»"],["Bogema, лофт Idealista"],["Дом культуры «Фотофактура»"],["Loft Idealista"],["Лофт Партия"],["Loft Port 365"],["Modus Hall"],["Веранда Flava Event Dom"],["Volga Hall"],["Bogema, лофт Bronza"],["«Птицы и пчелы», Большой банкетный зал"],["Event-port Южный"],["Отель «СтандАрт», зал «Луноход»"],["Банкетный зал «Фаворит»"],["Таврический зал"],["Площадка «Счастливые времена»"],["Apple Hill, площадка «Дворик»"],["Артико Холл"],["Банкетный зал Fun Forest"],["Банкетный зал «Новахофф»"],["Банкетный зал «Олимп»"],["Банкетный зал River Loft"],["Bogema, лофт Multiroom"],["Cube.Moscow"],["DiLeKat Hall"],["Екатерининский зал"],["GreyGreen"],["MJ Hall"],["Особняк на Малой Ордынке"],["Площадка «Весна», Белый зал"],["Portal Event Space"],["Ресторан «Арарат»"],["Ресторан-бар «Консерватория»"],["Ресторанный комплекс «Калужская застава»"],["Ресторанный зал «Время Есть»"],["Sistema Gallery"],["СВОБОДА"],["Усадьба Барышникова"],["Zafferano Loft"],["Кафе «Андерсон», зал «Лев Толстой»"],["Ресторан Fusion"],["Банкетный зал «Забава»"],["Особняк Смирновых"],["Усадьба Валуево"],["Банкетный зал «Боярский»"],["Банкетный зал «Золотой сазан»"],["Blackwood House"],["Flexity, Овчинниковская"],["Особняк Дашкова"],["Особняк на Волхонке"],["Банкетный зал SK Royal Moscow"],["Amaks «Новая Истра»"],["Воробьевы Холл"],["Арт-пространство «ВнутриШоу»"],["Avignone"],["Банкетный зал «Галерея»"],["Банкетный зал «Айвенго»"],["Банкетный зал «Мюзик-холл Людмилы Соколовой»"],["Банкетный зал «VESNA Novaya Riga»"],["Галерея Гари Татинцяна"],["Мануфактура 15"],["МираХолл"],["Музей-усадьба Муравьевых-Апостолов"],["Панорамный зал Artiland"],["Republic Hall"],["Ресторан «Империя», зал «Восточный»"],["Ресторан «НАВОЛНЕ»"],["Страйкбольный полигон в Домодедово"],["Sunny Bay"],["Театр «Вишневый сад»"],["Яхт-клуб «Командор»"],["Atlas Event Hall"],["Дом культуры «Рассвет»"],["Futurione"],["Кинозал Москино «Тула»"],["Конференц-зал Megapolis Hall"],["Основной зал особняка Юсуповых"],["Согласие Hall"],["Баженовский и Казаковский залы"],["AG Loft «Яуза»"],["Amberwood House"],["Банкетный зал Omega Rooftop"],["Banksy Hall"],["Berezki Club"],["Erzia Event"],["Event-площадка «90Floor»"],["Event-пространство BIZI"],["«Гиперкуб»"],["LOFT на Курской"],["Лофт-пространство Goelro"],["Mahogany Terrace"],["Mango House"],["Особняк Салтыкова, Большой банкетный зал"],["Ресто бар «Жигули»"],["Спортивный стадион «Метеор»"],["Зал «Шале»"],["Archiloft"],["Event-пространство STROTSKIS"],["«Студио Холл»"],["The Great Yakimanka Hall"],["Павильон № 38 Бизнес. Техноград"],["Мультиформатный лофт PRO-Platforma"],["Iksha River Club"],["Avantage Loft"],["Банкетный комплекс DREAM CITY"],["Event Hall «Метелица»"],["Format Loft"],["Конференц-зал «Густав Климт»"],["Лофт YOO"],["Музей русского имрессионизма"],["Музыкальный театр «Геликон-опера»"],["Omega Белорусская Bounce"],["Особняк Леман, Большой банкетный зал"],["Театр на Трубной"],["Яхт Клуб Буревестник"],["Элитный загородный клуб «K, Club»"],["Ресторан «Понтон»"],["Apple Hill, площадка «Яблоневый сад»"],["AG Loft Urban"],["Crystal Ballroom"],["Lovely Loft"],["Выставочный Комплекс ART-SPACE"],["Яхт-клуб «Троицкое»"],["Ресторан «Ривьера»"],["Rockefeller's Hall"],["Банкетный зал «Аструс»"],["Кампус МШУ Сколково"],["Конференц-зал «Матрешка» в Сколково"],["Lapino Event Hall"],["Московский Гольф-клуб, Большой банкетный зал"],["ANIMA"],["Пространство Pravda Event"],["Сколково Арена"],["Soluxe Hotel, зал «Пекин»"],["Стадион «Курчатовец»"],["1930 Moscow"],["АрмаТур"],["Бизнес-центр «Сколтех»"],["Дом культуры «Кристалл»"],["Event Hall «Даниловский»"],["Конноспортивный клуб на Беговой"],["Концертный зал «Барвиха Luxury Village»"],["Многофункциональный пляж «Улетай»"],["Наука МАИ Стадион"],["Парк «Матрешка»"],["Skynia hall"],["Технопарк «Сколково»"],["Яхт-клуб «Галс»"],["Культурный центр «Хлебозавод №9»"],["River Palace (банкетный теплоход)"],["База отдыха «Петровский берег»"],["Лофт «Бойлерная» на Хлебозаводе №9"],["Кино-концертный комплекс «Мосфильм»"],["Стадион «Янтарь»"],["The White Park, большой шатер"],["Амальтея Hall"],["Main Hall в LOFT#8"],["Банкетный зал «Эстет»"],["Концертный зал Base"],["База отдыха Round Lake"],["Стадион «Салют»"],["Ивент-пространство LOFT#10"],["Стадион «Москвич»"],["Многофункциональная арена «Мневники»"],["Национальный конный парк «Русь»"],["Парк «Сказка»"],["VK Stadium"],["Учебно-выставочный комплекс «Тимирязев»"],["The Field"],["Hide"],["Main Stage"],["Freezone"],["Онегин"],["EventMoskva"],["Дворец Культур"],["Рио"],["Loft Ministerstvo"],["ecoLOFT"],["Центр международной торговли"],["Берёзы Парк"],["Milan"],["Leningard"],["Grand Paradise"],["Ареал"],["Альфа Измайлово"],["Арт холл Президент"],["Цифровое деловое пространство"],["Альянс Бородино"],["Инфомедфарм Диалог"],["Конференц-центр ТехноПрогресс"],["Faktura #1913"],["Технопарк Нагатино"],["Исторический Парк"],["Грифель"],["Государь"],["Среда Лофт"],["Comcity"],["Версия"],["Физтехпарк"],["Winstrike Arena"],["Vysotka loft"],["Woodland Loft"],["Cabinet Lounge"],["LoftSpace 17"],["Спартак Москва"],["Veshki Park"],["Первый квартал"],["Немецкий центр промышленности и торговли"],["Студия COMDI"],["Loft 13"],["RMA"],["Вега Измайлово"],["Twproject"],["Арома Таганский"],["МосЭкспо"],["Аминьевская"],["Лотте"],["Музей Гаража особого назначения"],["Grand Hall"],["МИРИТ"],["Deli"],["Grow up Msk"],["Level 5"],["Культурное пространство Дом"],["Химки Бизнес Парк"],["Сфера холл"],["Blue Elephant"],["Тройка"],["Reka 19"],["Усадьба Салтыковых"],["Экле"],["VDR Loft"],["Архитектурный коворкинг"],["Солярис"],["Luis Loft"],["1920 Loft"],["Cooluare"],["The coworking"],["Нейроворкинг"],["Gatsby"],["Штаб квартира"],["Берс"],["Тренком"],["Atrium Hall"],["Electronic Mushroom Studio"],["Экспострой"],["Зеленая Дверь"],["Интурист Коломенское"],["And Action"],["Grow Up Москва"],["Bulgakov Space"],["Flacon.Space"],["Soul&Spirits"],["Центр управления проектами в промышленности"],["Шале Мон-Блан"],["Брайтон"],["Fluffy.photo"],["Cult Most"],["R-Studios"],["Starboard Side"],["Work Shop Loft"],["Русский"],["Synergy Space"],["Telegraph Hall"],["MRC Space"],["Новости Бизнеса"],["C&D Space"],["Courtyard by Marriott"],["New Cinema Classes"],["Solo Office Interiors"],["The portal"],["Бесценные Дары"],["Градиент Альфа"],["Yellow Door"],["Diamond Gallery"],["Workplace Academy"],["Коворкинг Точка"],["КЭУ"],["Тропикана"],["Усадьба А.А. Бахрушина"],["Empress Hall"],["HOCK Conferencing"],["PhotoRoom"],["Visionerium"],["Гелиопарк Талассо"],["Известия"],["Инвестиционные ресурсы"],["Soulfulloft"],["Валс"],["Ирис Конгресс Отель"],["Покровские ворота"],["Стакан"],["Chicago"],["Lecco Art Hotel"],["Radisson Blu"],["ПремьерПлаза"],["Cowornikg"],["MOD design"],["Stage Moscow"],["TheOffice"],["Alfavit Club"],["Shakirova Space"],["Ленский"],["Сухаревский"],["ОК Ватутинки"],["Workki Neo Geo"],["Арбат Инн"],["АТВ"],["Кейптаун"],["Люблинское поле"],["Пансионат Солнечная поляна"],["Digital Loft"],["OfficeCube"],["Silence"],["Ё кафе"],["Гроссбир"],["Конгресс-Парк Radisson Royal Moscow"],["Минкульт"],["Мастерская концептуального мышления"],["Брюсов Холл"],["Вернисаж"],["Steve"],["Villa Kadashi"],["Славянка"],["3F Loft"],["Holiday Inn Moscow Tagansky"],["Шерстон"],["Creative Base 1903"],["Laba"],["Пресс-центр АиФ"],["СеверСити"],["Moscow Marriott Tverskaya"],["Ешь-ка"],["Мастерская Эмоций"],["TimeCafe"],["Сытый Кролик"],["Фортис"],["Московское кино"],["Библиотеки искусств"],["Клязьма Пансионат"],["Крокус Экспо"],["[Хорошая] Республика"],["Центральный Дом работников искусств"],["Печора"],["Ceo Rooms"],["Sky-loft"],["Буддотель"],["Голицыно"],["Медси Серебряный бор"],["Яхрома Парк"],["Альянс Гринвуд"],["Легпромпарк ЭКСПО"],["Пересвет"],["Imperial Banket"],["Кидзания"],["Мята Lounge Октябрьская"],["Особняк 17"],["Кот Дазур"],["Holiday Inn Виноградово"],["Ветошный"],["Дарбар"],["Дворянское гнездо"],["Community Moscow"],["Спортивный центр им. М. В. Хруничева"],["Red Factory"],["P17 Place"],["Holiday Inn Moscow Sokolniki"],["Forrader Studio"],["Ceo spaces"],["CPA Loft"],["Sadovoe Hall"],["Time Club Убежище"],["Vinyl loft"],["Art gallery Vincent"],["Андерсон Семеновская"],["Лофт на Самокатной"],["Северная Башня"],["Terrazza Del Sole"],["Центральный дом журналиста"],["Отокомае"],["Gusto"],["Снегири"],["Voloza"],["Андерсон Resort"],["Avantel Club Istra"],["Спутник"],["Moc loft"],["Ryabov loft"],["Holiday Inn Moscow Lesnaya"],["Максима Заря Отель"],["Mamaison"],["Лира"],["Swissotel Красные Холмы"],["Максима Ирбис Отель"],["Cafe des artistes"],["Grand Havana Room"],["Город Мастеров"],["Дом приемов и торжеств Империя"],["Savoy"],["Останкинская телебашня"],["Дети Солнца"],["Максима Славия Отель"],["Savva hall | Савва холл"],["Сретенская"],["Гарден"],["Ершово"],["Загородный дом в Переделкино"],["Novotel Moscow Sheremetyevo"],["Альянс Медиа Стратегия"],["Мегаполис"],["Метрополь"],["Louvre"],["Коворкинг 14"],["Полянка Холл"],["Событие"],["Конгресс-центр Технополиc Москва"],["Конгресс-центр Технопарка Сколково"],["Quattro Space"],["Центр событий РБК"],["Цифра Буква"],["БЦ Strotskis"],["Get Loft"],["Online center"],["Casa Picassa"],["Аналитический центр при Правительстве РФ"],["Easy Space"],["URBAN Flacon"],["Meeting Point"],["Российская газета"],["Новотель"],["IT бизнес-парк MCN"],["Гостиница в Покровском-Стрешнево"],["Arthurs Spa Hotel by Mercure"],["Бета"],["Мосэстрада"],["Holiday Inn Moscow Suschevsky"],["Премьер-Спорт"],["Hills"],["Campanello"],["Элит Кроус"],["Super Beach Strogino"],["Романтик"],["Империал Парк Отель"],["PM Loft"],["Яхонты"],["Kontora Grill Pub"],["Парк Фили"],["Горнолыжный клуб Леонида Тягачева"],["Водник. Яхт-клуб"],["Дизайн завод"],["GoPark"],["МТС Live Холл Москва"],["Маринс Москва Пражская"],["Verde Uno"],["ДК Рассвет"],["Открытый Мир"],["Flame&Go"],["Best Memories"],["Центр Рипа"],["Лето пляжный центр"],["Сбер Университет"],["Телеграф"],["Татьяна Provance"],["Корабль"],["Россия сегодня"],["АКИ.лаб креативное пространство"],["Palmira Business Club"],["Federation Space"],["Фонд ММК"],["Аудиториум"],["Многофункциональный центр ОСЧ"],["Space-U"],["Коллектив"],["Московский Планетарий"],["Империя Sky Loft"],["ОЭЗ Дубна"],["Iskra Space"],["Rumary"],["Deworkacy"],["Конференц-зал на Чистопрудном"],["Артиленд"],["Севастополь Модерн"],["Морозовка"],["Планерное"],["Multispace Dinamo"],["Деловой"],["Come in loft"],["Центр Фотографии им. Братьев Люмьер"],["Априори"],["Конгресс центр Покровский"],["Арбат-Экспо"],["Павильон №55 ВДНХ"],["ВДНХ"],["Добролюбофф"],["Райкин Plaza"],["На Филипповском"],["Омега плаза"],["Pentahotel"],["ИнфоПространство"],["Мясницкая 13/11"],["The Rooms"],["Newsroom"],["Главстендап Холл"],["Blok"],["Zasport"],["DoubleTree by Hilton Moscow Vnukovo Airport"],["Полюс Москва-сити"],["Песочница"],["Meettroom"],["Спортинг Клуб Москва"],["Skypoint"],["Дробь восемь"],["Петровский путевой дворец"],["Склад Холл"],["БенефисХолл"],["PreventAge"],["Будапешт"],["Модуль"],["Академия Кантаты"],["Измайлово Гамма-Дельта"],["Atmosfera Loft"],["Global Venture Alliance"],["Биотех"],["ПАО Калибр"],["Eurokappa"],["УЦ Сфера"],["Фокус Холл"],["Radisson Slavyanskaya"],["ФАУ РосКапСтрой"],["Оздоровительный комплекс Бор"],["УИЦ МФП"],["На Тишинке"],["Regnum"],["Медиацентр ТД Библио-Глобус"],["Московский Офисный Центр"],["Аэросоюз-Москва"],["IT hub"],["Амакс"],["Экспромт"],["CheckPoint"],["Atmosphere"],["ProjectBiz"],["Ленск"],["Центр Эммануила Виторгана"],["Biblio Space"],["Ханой-Москва"],["Русотель"],["Domini Q"],["Лофт Зал на Тульской"],["Japan House"],["ГлавУпДК при МИД России"],["F2.CITY"],["ВЭБ Центр"],["Connect Space"],["St Regis"],["ГенЭкспо"],["Сити-60"],["Podiumstudio"],["Технопарк Калибр"],["Yes"],["ibis Paveletskaya"],["Спектр Хамовники"],["ADM Raceway"],["Media Cafe"],["Select"],["Мира Гриль"],["Hidden"],["Президент Сервис"],["Касабланка"],["Workki City"],["АСМ холдинг"],["Центр культурных программ ВГБИЛ"],["King City"],["АиФ на Мясницкой улице"],["Work n soda"],["Золотое кольцо"],["LoftFar4"],["Baulin"],["Hotel Mandarin Moscow"],["D-group"],["Продюсерский Центр Игоря Сандлера"],["Compressor loft"],["Экспоцентр"],["Schneider Group"],["Arbat House"],["Gagarin Space"],["БЦ Авиа-Плаза"],["Мастерская Марго"],["YesNot"],["Басманный Двор"],["Melior Greenwood Hotel"],["Дерево"],["Tsuprik IT Hub"],["Artplay"],["Space&Place"],["AG Loft"],["ДК Кристалл"],["Timeless"],["Prosvet"],["Московский Императорский яхт-клуб"],["RoofTop VDNH"],["Контора Эйнема"],["Своё Поле"],["Blackout"],["Лофт 550"],["Zoofotostudio"],["DB loft"],["Сол х Магнето"],["Соловей"],["Prostranstvo Most"],["Forest Hall"],["LV loft"],["Клуб выпускников МГУ"],["Taste&Talk"],["Платов"],["Человек Будущего"],["Prostranstvo pro"],["Арткомбинат"],["Ptich"],["Wedloft"],["Дымов керамика"],["Owl Room"],["Москва-сити Империя"],["Rodnya"],["Svetlo"],["Крыша Present Place"],["Leto Loft"],["Uct-Garage"],["Treff 8"],["Eco Loft"],["Mad Wine Bar"],["White 19.0.5"],["Collider"],["Soul Event"],["June Studio"],["Исаково Холл"],["Кристофер арт-клаб"],["Мята Лаундж Вавилово"],["Enot Loft"],["Stories"],["Дом на Яузе"],["Скоба"],["Жара лаундж"],["Air Loft"],["Happy House"],["Happens Sokol"],["К35"],["Art Center Paveletsky"],["Paper"],["Лофт на Смирновской"],["Most"],["AG Loft Biblioteka"],["Art Club Loft"],["Loft 50.05"],["Lofty"],["Simple Music"],["Мамита"],["ЦАО Лофт"],["Лига миров Пандора"],["Каспий"],["Стори Ивент Дом"],["Дорожка"],["Tseh Studio"],["Авиатор"],["КвестЛенд"],["Universal University"],["Парус Лаунж"],["Options Plus"],["Люмьер-Холл"],["Lu Loft"],["Фотостудия ID"],["Лес"],["Havana Smoke Lounge"],["John Galt Hall"],["Simple Point"],["Гуслица"],["Happy End"],["Sherlock"],["Pipes Studio"],["Creative Orange"],["The Ring"],["Ravnovesie"],["Моряк и Чайка Покровка"],["Nuggle"],["Loft Bar22"],["Fantastique"],["Just Sun"],["Skills Designing"],["Вкусотеррия"],["Loft MLN"],["Mix Studio"],["Enzo Hotel Moscow"],["ID Cafe"],["Jsound pro"],["Бюро Незабудка"],["Кальянная"],["Белый Лофт"],["M-customs"],["River Piers"],["I Need You Space"],["Simon's Club"],["Руки Вверх Бар на Тверской"],["Art sklad"],["Иметрия"],["Энджой"],["Chicky Point"],["Maskva"],["White star 360"],["Арт-центр ИСИ"],["НеДетский кабинет"],["Content Club"],["Kush Loft"],["Lola"],["Wood Studios"],["Union"],["Smokers Street"],["Божью спаси коровку"],["Внутренний компас"],["Новоспасский"],["Mansion"],["The Loft Club"],["Daev 5"],["Loft 19.05"],["Denisovsky Deluxe"],["Лабиринт Минотавра"],["Mira Deluxe"],["Особняк на Пятницкой"],["Союз Холл"],["Bistrot"],["Olymp Junior"],["New Riga Village"],["Собрание"],["Музей современной истории России"],["Архиповский музыкальный салон"],["Император Холл"],["Tangiers Lounge Yakimanka"],["Rodina Moskva Event"],["Аврора Спа"],["Винтаж 77"],["Кафе О Ле"],["Garda"],["Виднофф"],["Особняк на Басманной"],["Усадьба Середниково"],["Vino"],["Аист"],["The Birch"],["Кант"],["Fish Point"],["Banket Hall Crocus City"],["Глинтвейн"],["Madison Event Hall"],["Horseka Resort"],["Моспароходство"],["Secret Garden"],["Байк-центр Sexton"],["Unica"],["СВЕТЛЫЙ restaurant & bar"],["Laski"],["Прованс"],["Колесо Времени"],["Родина"],["Астория"],["Дача на Покровке"],["Домино"],["Корона"],["Рыбное Место"],["Costa La Familia"],["Коперник"],["BagaBar"],["Riviera food&bar"],["Атмосферное место"],["Лов"],["Segreto"],["Soluxe club"],["Club Le Chateau"],["Layla"],["Polyana Hall"],["Putina Suhanovo"],["Carte Blanche"],["Chacha"],["Zagato"],["Верба"],["Тифлисский дворик"],["Eat & Talk"],["Medusa Event Place"],["Voice"],["Анфилада"],["Бандероль"],["Грабли"],["Клевер"],["Лимончино"],["Пять Морей"],["Шинок"],["Monicabellucci"],["Rumi"],["Spiritory"],["VK Gipsy"],["Петрухино-клуб"],["Volta"],["Misato"],["Spettacolo"],["Tre Santi"],["Ларго"],["Недальний Восток"],["Рестобар '39"],["Умами"],["X-Story"],["Backstage"],["Louis"],["Tap&Barrel"],["Кардиналь"],["Синематограф"],["Cacciatore"],["Dacha restaurant"],["Pub&Pub"],["Мтабари"],["Н Тесла на Рождественском"],["Дорогая, я перезвоню"],["Beletage"],["Афиша"],["Главкурорт"],["Дом на Патриаших"],["Цифры"],["Okovoice Event Hall"],["Альковъ"],["Охотники на привале"],["У Гоголя"],["Joon Asian"],["Сирень"],["G&M"],["Taste"],["Озеро"],["Остров"],["Семейный Очаг"],["Plum"],["RIX"],["КРЦ Метелица"],["Распутин"],["Marmi"],["Bandos"],["Конь и Пес"],["Моя Кузина"],["Beer Brother`s"],["Pride"],["Saxon+Parole"],["Taj Mahal"],["Адриатико"],["Артэкс ХХI век"],["Бар вредных привычек"],["Джазман клуб"],["Избушка"],["Камin кафе"],["Караоке Бум"],["Кафе Лав"],["На брудершафт"],["Посторонним В"],["Театр Корша"],["Эль Дорадо"],["Kislovsky"],["La Verona"],["Powerhouse"],["Royce"],["Игристый"],["Космополис"],["Раковарня"],["Nutricula"],["The loft ozery"],["Местиере"],["Тоторо"],["Bodrum"],["Grebeshok bistro"],["Scenario"],["Международный Нефтегазовый Клуб"],["Beluga Caviar Bar"],["Cafe Michel"],["Dorian Gray"],["Ketch Up"],["Noor Electro"],["Ragout"],["TunaBar"],["Замечательные Люди"],["Ночной клуб План Б"],["Саяны"],["Серый волк"],["Хаси"],["Ян Примус"],["Casa di mosca"],["Only Wine"],["Take Five"],["Наваррос"],["Павелецкая Площадь"],["Дон Иван"],["La Panorama"],["Smoke Me in Wonderland"],["Буйабес"],["Серебряный век"],["Сладкая Жизнь"],["Эль Гаучито"],["Bar Novi"],["Grammy's"],["House Mafia"],["Pescatore"],["Аристократ"],["Интересный"],["Лу"],["Полет"],["Чайхана Инжир"],["Моремясо"],["Brooms"],["Golden Apple Boutique Hotel"],["Краснопар и крапива"],["Carne Vino"],["Уютное место"],["Runway"],["Штирлиц"],["Illskill Jumble"],["Хитрые люди"],["1516 паб"],["Бар Как Бар"],["Meat&More"],["Pomme cafe"],["Белый Медведь"],["Streat"],["Шайба"],["Dolls"],["Saint Moscow"],["Selfie"],["Ново-Рождественно"],["Этре"],["Neon"],["SAGAH"],["Банкетъ"],["Boobo"],["Burgers and crabs"],["River Lounge"],["Semplice"],["Settebello"],["Studio Basmati"],["БирШтрассе"],["Блажъ"],["Борода"],["Кайсар"],["Ла Джоконда"],["Сливки Гурмэ"],["ЧиЧиЛаки"],["Piano Alto"],["Блюм"],["Рассольников"],["La Ferme de Reve"],["Terra & Mare Rome-Barcelona"],["Киноклуб Фитиль"],["Нью-Йорк пицца и гриль"],["Monaco Bar"],["Гавань"],["Гараж"],["Дело не в вине"],["Чикко Клуб"],["Navahoff Geo-Spa"],["Enebaer"],["Historia"],["La Trattoria"],["Tangiers Lounge Pokrovka"],["Uilliam’s"],["Ая"],["Гастромаркет Преображенский"],["Горчица"],["Шале Березка Новогорск"],["Лалалэнд"],["Люкс"],["Uspensky"],["Метеорит"],["Портофино"],["Итальянец"],["Malakhovka Palace"],["Космик"],["Траттория Минисыроварня Сколково"],["Name"],["Tutto Bene"],["Emporio Cafe"],["Peshi"],["Сыроварня в Парке Горького"],["Duma Bar&Kitchen"],["Ovo"],["Россо Рива"],["Яръ"],["Есенин"],["О чем говорят"],["Ресторан Гюго"],["Статус"],["Цурцум"],["Этно Бар"],["Wine Region"],["Опять 25"],["Кафе Марципан"],["Jam Club"],["Агаларов Эстэйт"],["Altitude"],["the Nappe Bistro"],["Bellagio"],["Isola-pinocchio"],["Гогиели"],["Хинкалофф"],["Cake me"],["GR Club"],["Great Room"],["Кавказская пленница"],["Панорама 93"],["Terrine"],["Trattoria Moderna"],["Ulgrin"],["Городская Ферма"],["Accenti"],["Aozora"],["Booze bub"],["C'est a moi"],["Casa Bella"],["Doucet"],["IL Letterato"],["Kon-Tiki"],["Mixture"],["Tiffany"],["Амиго Мигель"],["Белград"],["Гарцующий Дредноут"],["Киликия"],["Клуб Рублев"],["МоМо"],["Ноев Ковчег"],["Перец"],["Россичъ"],["Тайгер"],["Узбекистан"],["Чайхона №1 Аптекарский огород"],["Cernovar"],["Shemodi"],["Чжун Го"],["Bamboo"],["Beerness"],["City Beach Club"],["Gap&Ola"],["Арбат"],["Руки Вверх Бар Отрадное"],["Baci e Abbracci"],["Celentano"],["Jimmy Poy"],["Граци Рагацци"],["Утесоф"],["Чайхана Иzюм"],["Shooga"],["Haggis"],["Proftesto"],["Никель"],["Овсянка, сэр"],["8Oz"],["Love"],["Ателика Липки"],["Бакинская бухта"],["Бумага"],["Жар"],["Медвежьи Озера"],["Мьюзик Холл"],["Наршараб"],["Песок"],["Родник"],["Соседи"],["Луна Караоке"],["Monkey"],["Мясо и рыба"],["Аллея на Большом катке"],["Лиман"],["Oliver's Twist"],["Palla"],["Pomme Verte"],["Инжир"],["Letto"],["Графин"],["Примерное Поведение"],["Сам Ам Бери"],["Старая Гавана"],["Арбат 9"],["Фотоувеличение"],["Lalila"],["Papa's Bar & Grill"],["Фу Сян"],["Bazilikrest"],["Farro"],["Mio Dj Cafe"],["Riga Land Hotel"],["Грют"],["Джонджоли"],["Кафе Март"],["Кафедра Вкуса"],["Каширская Застава"],["Монополь"],["Фортепьяно"],["Чайник"],["FIL"],["Галактика 2.0"],["Embargo group"],["Дмитрий Клуб"],["Лето"],["Bar Zarya"],["Delulu Bar"],["Geographia"],["Rodina Lounge"],["Рача"],["Три Гуся"],["Core Mio"],["Funny Cabany"],["Lafa"],["Viet Soul"],["Венахи"],["Вместе"],["Гастромаркет Балчуг"],["Крафт, Лофт и Компот"],["Минская 10"],["Смайл"],["Театр сказок"],["Velvet"],["Hard Rock Cafe"],["Мечта"],["Filin Good Bar"],["Кофе пью"],["Andy's Restobar"],["Crafted Grill Bar City"],["Гренки Пенки"],["Dorffman"],["Бакинский бульвар"],["Библиiteka"],["Древо Желаний"],["Майер клаб"],["О Кино"],["Friends&Family"],["George Best"],["Parradosso"],["Castle Dish"],["Terka"],["Арт Москва Войковская"],["Маска"],["Страдивари"],["Точка Доступа"],["Царская Заимка"],["5 Океан"],["Argo"],["Black Star Burger Prime"],["Garden House"],["O`Connells"],["Лаундж Депо"],["СолоЛаки"],["Софи"],["Пантеон"],["BunkerFlat"],["Onstage"],["Третье Место"],["15 сестер"],["19\\90 lounge bar"],["Federico"],["Prime Mart Caffe"],["Кремль в Измайлово"],["Новый Свет"],["Ресторан XIV"],["Чайхана Сандык"],["Корчма Тарас Бульба на Профсоюзной"],["Руккола"],["Buddha Bar"],["D Lore"],["GastronomicaFish"],["Nha"],["Rodeo"],["Vanilla Sky"],["Бисквит"],["Культура"],["Ревиталь Парк"],["СиаЛайн"],["Сингл"],["Тапки"],["Теплица"],["Урюк на Пражской"],["Шиша"],["Я любимый"],["Кичкок"],["Московский дворец молодежи"],["Четыре Четверти"],["Iwant Cafe"],["Jimmy*s Pub"],["Шеф Хаус"],["Добрые люди"],["Хмельбург"],["Foco"],["Sorbetto"],["БирФан"],["Джамбу"],["Мид Ари"],["Светлана"],["Фарфале"],["МосКафе"],["Miramar"],["На Мосфильмовской"],["Мираж"],["Seneshal"],["Food Embassy"],["Блан де Блан"],["Гвардеец"],["Scrocchiarella"],["Georgian Kitchen"],["Soho Rooms"],["Terminal Foodhall Vnukovo"],["Поместье-парк"],["Rake"],["Picco"],["Одеон"],["Чайхана Коллекция"],["Fry Day"],["Аврора Медведково"],["Villa della Pasta"],["Guns & Bears Pub"],["Баловень"],["Беби Джоли"],["Река"],["Улиткино"],["La Provincia"],["Martinez Bar"],["Seasons"],["Tatler Club"],["Гранатовый Сад"],["Кларк Ки"],["Молодежь"],["Русские Сезоны Москва"],["Времена года"],["Дуровъ Арт-кафе"],["Эрмитаж"],["Винишко"],["Zona"],["Fabrique"],["The Apartment"],["Apple Bar & Restaurant"],["Art-Garbage Запасник"],["GQ Bar"],["Kalina Bar"],["Vogue cafe"],["Высоцкий"],["Граф Орлов"],["Грин Гриль-Палас"],["Дурдинъ"],["Марио"],["Этаж"],["Florentini City Cafe"],["Nabi"],["Simon Says"],["Пражечка"],["Help Bar"],["Osteria Montiroli"],["Черри Мио"],["Просто Кафе"],["Соколиная Охота"],["Парк Open Air"],["Люлька Лаундж"],["Bosco Cafe"],["Шорио"],["Dantes"],["Kasbar"],["Vesna"],["Апрель"],["Олива"],["Стэйкс"],["Щит и Меч"],["Ягодка"],["Gogol"],["Три стихии"],["Muzique Cafe 25"],["Ист буфет"],["Кучер"],["Nice Cafe"],["Yota Arena"],["Чернышевский"],["Шереметьевский"],["Cocon Home"],["San Diego"],["Shatush"],["Villa Rosa"],["Альпийская Терраса"],["Кабанчик"],["Купол"],["Обломов"],["Служебный вход"],["Clumba club Зима"],["Милашка"],["Ти Бон"],["Park Event"],["Mr. Lee"],["Белое солнце пустыни"],["Волга-Волга"],["Студия 58"],["Талисман Востока"],["Chapurin Bar"],["Music Town"],["Камертон"],["Мята"],["Степа Лиходеев"],["Дилижанс"],["Ла Манча"],["01 кафе"],["Baccarat Crystal Room"],["Аэроград"],["Барин"],["Изюм"],["Филимонова и Янкель"],["Gold Caf&#233;"],["Lake House"],["Miraclub"],["Фьюжн"],["L28"],["Sirena"],["Добрый Кормчий"],["Колбасофф"],["Серая лошадь"],["Эскадра"],["Barvikha Lounge"],["Гусятникоff"],["Вареничная №1"],["Павлин Мавлин"],["Berikon"],["Nella Foresta"],["Добрые традиции"],["Mezzo Forte Club"],["Оранжерея"],["Maestro restoran"],["Шанти"],["Boom Boom Room by Dj Smash"],["Wine & Soul"],["Shore House"],["Самовар"],["Grano"],["Mary Jane"],["Axiom"],["Pin-Up Rooms"],["Находка"],["Kitch Kock"],["Buffalo"],["The БаSSейн"],["Григорчиково"],["Leps Bar"],["Youngs Pub"],["Barry White"],["Jourbon"],["Sky Club"],["Sky Lounge 22"],["Tomorrow"],["Атлантис"],["ВьетКафе"],["Pipl 85"],["Бокал"],["Шафали"],["Busters"],["Bоокафе"],["Eat Market"],["Булошная"],["Джаганнат"],["Карамель Lounge"],["Мимино"],["Свой круг"],["Chapaev 2.0 AfterParty"],["СУП-кафе"],["Chinchillin lounge"],["Logovo"],["Beef & Beer"],["Kaif Provenance"],["Бистрономия"],["Зебра"],["Причал"],["Жажда"],["Золотой Оазис"],["Немчиновка Парк"],["Б2"],["Ролл Холл"],["Черри Berry"],["Спасатель"],["SohoCountryClub"],["Royal Yacht Club"],["Таежные дачи. Шале-отель"],["Бисерово-Спортинг"],["Яхт-клуб Адмирал"],["Blisski"],["Gold Shark"],["LeePrime restaurant for Spectrum"],["Венеция"],["Гранд Урюк Березка"],["Mango Place"],["Белый берег"],["Парадайз"],["Kupol party"],["Подмосковные Вечера"],["Хоклив Холл"],["Boston Seafood & Bar"],["Шесть Ю Шесть"],["Экспедиция"],["Хорс"],["Поместье Галс"],["ПивасЪ"],["Мещанская Слобода"],["Кафе-Бар 106"],["Образ Жизни"],["Репин"],["Auroom"],["Двойная жизнь Вероники"],["Добрыня"],["45/60"],["Эдвардз"],["Радио Сити bar & kitchen"],["WineWood Moscow"],["Рамада"],["Vladivostok"],["Mimonot"],["Династия"],["Gamberi"],["Сивка-Бурка"],["Счастье"],["River Club Moscow"],["Stage"],["Лига Пап"],["Nebar"],["SPY Moscow"],["Сиеста"],["16 Тонн Арбат"],["Roshior"],["Shakti Terrace"],["12 Тружеников"],["Cipollino"],["Elite Hall"],["Galileo"],["Osteria Unica"],["Завидное"],["High Bar"],["Ву Фо"],["Красная гвоздика"],["Пятница"],["Kinki"],["Nomo"],["O.D.I"],["O2 Lounge"],["Парк"],["Rosso&Bianco Cafe"],["Никуда не Едем"],["Эдельвейс"],["Laff Caf&#233;"],["Казан Бар"],["Облака"],["Петрович"],["Ля Музон"],["Баран в Казан"],["Конак"],["Царская Рюмочная"],["Tiki-bar"],["Oblako 53"],["GreenPark"],["Black Market"],["Brigante"],["Роберто"],["Drink daddy"],["Калипсо"],["Шаляпин"],["Шанталь"],["Комета"],["Farang"],["MONA"],["Плов"],["Aromi la Bottega"],["Bocconcino"],["Damas"],["Братья Бромлей"],["Дюплекс"],["Кино"],["Secret room"],["Che"],["Mammina"],["Who is Who"],["5 Spice"],["Barвары"],["Bel-Mondo"],["Линдерхоф"],["Старина Мюллер"],["Токио"],["Эль Гаучо"],["French K-Bar"],["Mendeleev. Bar & Music"],["Лайт Парк"],["На Поклонной"],["IL Патио"],["Regent by Rico"],["Высота 5642"],["Чайхана&Co"],["Романов"],["B.B. King"],["East Side"],["Olympic Pub"],["Sadovnicheskaya"],["Starики Bar"],["Аркадия"],["Lumevere"],["Komsar Loft"],["Antre Hall"],["Вертодром Горка"],["Monterosso"],["Bluefin Event Hall"],["Маэстро"],["Art Plaza Hall"],["Skyhall"],["Александровский"],["Рояль"],["NaluBaloo"],["Самсон"],["Фламинго"],["Vatel"],["Зеленое Озеро"],["ARMA 17"],["Leto Hall"],["Комо"],["Сафиса"],["Марриотт Новый Арбат"],["Sostoyanie House"],["Adrianne"],["VK Play Arena"],["Повод Есть"],["Музей Ар Деко"],["Хлебниково"],["Арт Шик Холл"],["Банкетный зал на Карбышева"],["Светоч"],["Aglomerat"],["Гулливер"],["Дизайн Холл"],["Шатер в Парке Победы"],["Золотой Век"],["Look Cafe"],["Калина"],["Falcon Premium"],["Loft 33"],["River Terrace"],["Мореон"],["Live Stars"],["Max Bar"],["Дом музыки"],["Усадьба в Царицыно"],["Шан"],["Mavi"],["Chulkovo"],["Grand ballroom"],["Банкетный зал Тимирязевский"],["Ribambelle"],["Яхт-клуб Парк Рублёво"],["ОК-Река"],["Yacht Event"],["АТЛАС ПАРК ОТЕЛЬ"],["Svoy loft"],["Венера"],["Сегмент Холл"],["Конное подворье"],["Европейский"],["Bulvar"],["Vikiland"],["Довиль"],["Apart Studio"],["Summer Time"],["ГУМ"],["Француз"],["Кафе Дача"],["Ok-Korobok"],["Карибия Hall"],["Жаровня Дети"],["Harat's"],["Spletni cafe"],["Д'кафе"],["Скромное обаяние буржуазии"],["Анна Монс"],["Ведьмин котел"],["Розарий"],["Craft Space"],["Шатёр в парке Красная Пресня"],["Courvoisier"],["Усадьба Деда Мороза"],["УСК Крылья Советов"],["Центральный Дом Архитектора"],["Профессор Пуф"],["Акварель"],["Купянчанка"],["Добромысли"],["Cloud Nine"],["Биф и Строганофф"],["Первак"],["Chashka"],["Бифстроганов"],["Винзавод"],["Ligeros"],["Брецелино"],["DanCafe"],["Усадьба Апраксиных"],["Салют"],["KiKi Event Dom"],["Perfect Pitch"],["Lectorium"],["Cabare"],["Соло"],["Тютчевъ"],["Абажур"],["ДА Студия"],["Ихтиолог"],["Zvezda Rooftop"],["Пляж №3 Территория Улетай"],["Vitello"],["Тучково"],["PMLoft Hall"],["Red October"],["Над Москвой"],["Культ"],["Maxima Park"],["Конфаэль"],["Художница"],["Funky Банки"],["ОК Полушкино"],["Крым"],["Новоселки"],["Whisky Rooms"],["Алексино-Истра"],["Loft 54"],["Museum"],["III Рим"],["White Gardens"],["Ляби Хауз"],["Инсам"],["Place"],["Живописный Фест"],["Плакучая Ива"],["MonaClub"],["Digestif cafe & bar"],["Space Moscow"],["River Palace. Ивент-лайнер"],["Glina Bar"],["Vice City hookah"],["5 дней"],["Яхт-клуб Пеликан"],["Berta Spa Village"],["Максима-парк"],["ТопЕвентХолл"],["Svoy Team"],["Колизей Холл"],["Hall of senses"],["Планета КВН"],["Планета Льда"],["Маяк СпортВсегда"],["Castle Concert Hаll"],["Дворец гимнастики Ирины Винер-Усмановой"],["Борис Годунов"],["Colizeum"],["АНО Театр мюзикла"],["Честерфилд"],["Порт Пяти Морей"],["Парус Руза"],["Яхт-клуб Парус"],["Светлое место"],["Ron de Pipa"],["Nebo hall"],["Наполеон"],["Montis roof"],["Эллеон"],["Emeraldhall"],["Московский керлинг-клуб"],["Креатово"],["Time2event"],["Комод"],["Mercury Space"],["Isida"],["Лачи"],["Jetty Cafe"],["Orion Hall"]])
 return venueIndex37(raw).slice(0,3).map(r=>({i:0,isVenue:true,title20:window.places37.label(r),to20:'ploshchadki/?place='+encodeURIComponent(r[0])+'#venueOutput'}))
}

function previewTarget38(href){
 const u=new URL(href,document.baseURI),root=new URL(document.baseURI);
 if(!u.href.startsWith(root.href))return u;
 const rel=u.href.slice(root.href.length);
 if(/^(katalog\/shatry|brending|ploshchadki)\//.test(rel))return u;
 return new URL(rel,'https://prokat-stolitsa.ru/')
}
document.addEventListener('click',function(e){
 const a=e.target.closest('a[href]');if(!a||!a.href.startsWith(document.baseURI)||a.getAttribute('href').startsWith('#'))return;
 const target=previewTarget38(a.href);if(target.href!==a.href)a.href=target.href;
},true)
