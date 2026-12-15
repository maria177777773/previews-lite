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
 venueIndex37 ||= window.places37.index([["Лофт «Огюст Роден»"],["Банкетный зал «40-й меридиан»"],["GEO Loft"],["Усадьба Васильчиковых на Большой Никитской"],["Усадьба Зубовых"],["Лофт-пространство «Параллель»"],["1930 Moscow"],["А53Secret Gallery"],["AG Loft Urban"],["AG Loft «Яуза»"],["Agnostic Loft"],["АйДаБаран"],["Alibi Loft"],["Amaks «Новая Истра»"],["Амальтея Hall"],["Amberwood House"],["ANIMA"],["Apple Hill, площадка «Дворик»"],["Apple Hill, площадка «Яблоневый сад»"],["Archiloft"],["Многофункциональная арена «Мневники»"],["АрмаТур"],["Арт Банкет Холл"],["Art Loft Dream"],["Арт-пространство «Байрес»"],["Арт-пространство «Free Time»"],["Арт Пространство Кристофер"],["Арт-пространство «Тайная»"],["Арт-пространство «ВнутриШоу»"],["Артико Холл"],["Atlas Event Hall"],["Атриум Хлебного дома"],["Avantage Loft"],["Avignone"],["Azimut loft"],["Банкетный зал «Арсенал»"],["Банкетный зал «Аструс»"],["Банкетный зал «Боярский»"],["Банкетный зал Fun Forest"],["Банкетный зал «Галерея»"],["Банкетный зал «Малиновка»"],["Банкетный зал Massimo"],["Банкетный зал «Ренессанс»"],["Банкетный зал «Садко»"],["Площадка «Счастливые времена»"],["Банкетный зал «Забава»"],["Банкетный комплекс DREAM CITY"],["Банкетный зал «Аллюр»"],["Банкетный зал «Арт-деко»"],["Банкетный зал «Айвенго»"],["Банкетный зал «Бангало»"],["Банкетный зал «Бархатный»"],["Банкетный зал «Эстет»"],["Банкетный зал «Фаворит»"],["Банкетный зал «Графский»"],["Банкетный зал «Кадриль»"],["Банкетный зал «Каминный»"],["Банкетный зал «Кантри»"],["Банкетный зал «Классик»"],["Банкетный зал «Легенда»"],["Банкетный зал Лофт 1978"],["Банкетный зал «Мюзик-холл Людмилы Соколовой»"],["Банкетный зал «Новахофф»"],["Банкетный зал «Олимп»"],["Банкетный зал Omega Rooftop"],["Банкетный зал «Пегас»"],["Банкетный зал River Loft"],["Банкетный зал «VESNA Novaya Riga»"],["Банкетный зал «Золотой сазан»"],["Banksy Hall"],["Бар «Черновар»"],["Barokko sky «Уют у Камина»"],["База отдыха «Петровский берег»"],["База отдыха Round Lake"],["Баженовский и Казаковский залы"],["Berezki Club"],["Бизнес-центр «Сколтех»"],["Бизнес-центр TUMO"],["Blackwood House"],["Bogema, лофт Balance"],["Bogema, лофт Bronza"],["Bogema, лофт Estetika"],["Bogema, лофт Idealista"],["Bogema, лофт Multiroom"],["Braining Bar"],["ЦАО Лофт, «Лофт I»"],["City Retreat Club"],["Clever Loft - CLASSIC"],["Contrabanda Hall в LOFT#5"],["Cross+studio, зал «Байкал»"],["Crystal Ballroom"],["Cube.Moscow"],["DiLeKat Hall"],["Дом культуры «Фотофактура»"],["Дом культуры «Кристалл»"],["Дом культуры «Рассвет»"],["Дворец «Оперный дом»"],["Екатерининский зал"],["Empire Sky Loft"],["Erzia Event"],["Event Hall «Даниловский»"],["Event Hall «Метелица»"],["Event-площадка «90Floor»"],["Event-port Южный"],["Event-пространство BIZI"],["Event-пространство STROTSKIS"],["EXIT loft"],["Flexity, Овчинниковская"],["Format Loft"],["Futurione"],["Галерея Гари Татинцяна"],["«Гиперкуб»"],["GreyGreen"],["Hall 14"],["Лофт «Бойлерная» на Хлебозаводе №9"],["Hotel Loft Restaurant"],["Iksha River Club"],["ИскраХолл, Банкетный зал"],["Ивент-пространство LOFT#10"],["Кафе «Андерсон», зал «Лас-Пальмас»"],["Кафе «Андерсон», зал «Лев Толстой»"],["Кафе «Андерсон», зал «Людвиг»"],["Кафе - игровая «На Луне»"],["Кафе «Вишневый сад»"],["Кафе «Ясон»"],["Каминный зал Английского клуба"],["Кампус МШУ Сколково"],["Караоке-клуб «Третьяков», Каминный зал"],["Кино-концертный комплекс «Мосфильм»"],["Кинозал Москино «Тула»"],["Конференц-зал «Густав Климт»"],["Конференц-зал Megapolis Hall"],["Конференц-зал Отель «Аэрополис»"],["Конференц-зал «Пушкин»"],["Конференц-зал «Щепкин»"],["Конференц-зал «Скрябин»"],["Конференц-зал в санатории Ерино"],["Конференц-зал «Матрешка» в Сколково"],["Конференц-зал в отеле «Астро Плаза»"],["Конноспортивный клуб на Беговой"],["Концертный зал «Барвиха Luxury Village»"],["Концертный зал Base"],["Кулинарная студия «Accademia Del Gusto»"],["Культурный центр «Хлебозавод №9»"],["Lado"],["Lampa Studios, зал «Эдисон»"],["Lapino Event Hall"],["Лаундж-зона в клубе CosMos Lounge"],["Лофт «Амедео Модильяни»"],["Лофт «Анри Руссо»"],["Лофт Атмосфера"],["Лофт by ВОЛГА"],["Лофт Dream Forest"],["Лофт «Эгон Шиле»"],["Лофт «Эйфория»"],["Лофт «Фарфор»"],["Loft Idealista"],["Лофт «Как дела?»"],["Лофт «Кандинский»"],["Лофт Королевство праздников"],["Лофт «Космос»"],["Лофт «Лаборатория»"],["Лофт «Лось»"],["Лофт «Микеланджело Буонарроти»"],["LOFT на Курской"],["Лофт на Серпуховской"],["Лофт Only You"],["Лофт «Пабло Пикассо»"],["Лофт Партия"],["Loft Port 365"],["Лофт-пространство Goelro"],["Лофт «Рене Магритт»"],["Лофт Show Today"],["Лофт «Сказка»"],["Лофт «Станция 2025», зал Void"],["Лофт-студия L8"],["Лофт Твой Праздник"],["Лофт у дяди Саши"],["Лофт YOO"],["Лофт «Юность»"],["Лофт «Зефирка»"],["Лофт-пространство GOLD"],["Лофт-пространство «Графит»"],["Лофт-пространство NEFTЬ"],["Lovely Loft"],["Луна и лотос"],["Magnus Locus"],["Mahogany Terrace"],["Main Hall в LOFT#8"],["Малый зал особняка Юсуповых"],["Mango House"],["Мануфактура 15"],["Marea"],["Mason Stone"],["Maybe Loft - Зал GALLERY"],["Memory Place - зал Classic"],["МираХолл"],["MJ Hall"],["Многофункциональный пляж «Улетай»"],["Modus Hall"],["Московский Гольф-клуб, Большой банкетный зал"],["Мультиформатный лофт PRO-Platforma"],["Музей русского имрессионизма"],["Музей-усадьба Муравьевых-Апостолов"],["Музыкальный театр «Геликон-опера»"],["Настроение Лофт"],["Национальный конный парк «Русь»"],["Наука МАИ Стадион"],["Лофт Norrland"],["Omega Белорусская Bounce"],["Орбита «День и ночь»"],["Основной зал особняка Юсуповых"],["Особняк Дашкова"],["Особняк Леман, Большой банкетный зал"],["Особняк на Малой Ордынке"],["Особняк на Волхонке"],["Особняк Салтыкова, Большой банкетный зал"],["Особняк Смирновых"],["Отель «СтандАрт», зал «Луноход»"],["Палаты А. Д. Друцкого"],["Панорамный зал Artiland"],["Парк «Матрешка»"],["Парк «Сказка»"],["Павильон № 38 Бизнес. Техноград"],["Планета праздников"],["Площадка «Весна», Белый зал"],["Portal Event Space"],["Пространство Pravda Event"],["Пространство Backroom"],["«Птицы и пчелы», Большой банкетный зал"],["Republic Hall"],["Ресто бар «Жигули»"],["Ресторан «18.12»"],["Ресторан «Арарат»"],["Ресторан-бар «Консерватория»"],["Ресторан Bellini"],["Ресторан Fisherix"],["Ресторан Fusion"],["Ресторан «ХАТА», Белый зал"],["Ресторан «ХАТА», Традиционный зал"],["Ресторан «ХАТА», зал «Уютный чердак»"],["Ресторан «Империя», зал «Восточный»"],["Ресторан-караоке «Сказка Lounge»"],["Ресторан «Кубдари»"],["Ресторан «НАВОЛНЕ»"],["Ресторан «Небесный тихоход»"],["Ресторан «Понтон»"],["Ресторан «Пошаблим?»"],["Ресторан «Ривьера»"],["Ресторан Verdi"],["Ресторанный зал «Бархат»"],["Ресторанный комплекс «Калужская застава»"],["Ресторанный зал Just Residence"],["Ресторанный зал «Время Есть»"],["River Palace (банкетный теплоход)"],["Rockefeller's Hall"],["Sistema Gallery"],["Банкетный зал SK Royal Moscow"],["Сколково Арена"],["Skynia hall"],["Small Hall в LOFT#5"],["Согласие Hall"],["Soluxe Hotel, зал «Пекин»"],["Спортивный стадион «Метеор»"],["Стадион «Курчатовец»"],["Стадион «Москвич»"],["Стадион «Салют»"],["Стадион «Янтарь»"],["Страйкбольный полигон в Домодедово"],["«Студио Холл»"],["Sunny Bay"],["СВОБОДА"],["Танцевальный зал Монарх"],["Танцевальный зал Вдохновение"],["Таврический зал"],["Театр на Трубной"],["Театр «Вишневый сад»"],["Технопарк «Сколково»"],["The Field"],["The Great Yakimanka Hall"],["The White Park, большой шатер"],["Центр развития «Среда возможностей»"],["ТвоёКино"],["Учебно-выставочный комплекс «Тимирязев»"],["Усадьба Барышникова"],["Усадьба генерала Орлова"],["Усадьба Роден"],["Усадьба Суханово"],["Усадьба Валуево"],["Веранда Flava Event Dom"],["Vibes Loft Party"],["VK Stadium"],["Volga Hall"],["Воробьевы Холл"],["Voronin Loft"],["VS Arena CLUB"],["Выставочный Комплекс ART-SPACE"],["White Podium"],["Яхт Клуб Буревестник"],["Яхт-клуб «Командор»"],["Яхт клуб Нептун"],["Яхт-клуб «Галс»"],["Яхт-клуб «Троицкое»"],["Яровит Лофт"],["Zafferano Loft"],["Элитный загородный клуб «K, Club»"],["Зал «Библиотека»"],["Зал «Мансарда»"],["Зал «Саргсян»"],["Зал «Шале»"],["Зал «Зимний сад»"],["Novotel Москва Аэропорт Шереметьево"],["Swissôtel Красные Холмы Москва"],["Автограф, бар-ресторан"],["Гудман, стейк-хаус"],["Берёзка"],["Булошная"],["Гусятникоff"],["Дежа вю"],["Камея"],["Мир"],["Hilton Moscow Leningradskaya"],["Лесная Сафмар"],["Сущевский Сафмар"],["Edge Vinogradovo-Moscow"],["Сафмар Грандъ"],["Сафмар Тверская"],["Бета Измайлово, туристский гостиничный комплекс"],["Альфа Измайлово, гостиничный комплекс"],["Брайтон, бутик-отель"],["Арткорт Москва Центр"],["Лось"],["Планерное"],["Вега Измайлово"],["Покровское-Стрешнево"],["Д`Отель ВДНХ"],["Солнечный, загородный учебно-оздоровительный комплекс"],["Золотое кольцо"],["Record"],["Максима Заря, гостинично-офисный комплекс"],["Marco Поло by Moss"],["Парк Тауэр"],["Националь"],["Novotel Москва Центр"],["Azimut Сити Отель Олимпик Москва"],["Пекин"],["Подмосковье-Подольск, гостиничный комплекс"],["Mamaison All-Suites SPA Hotel Pokrovka Moscow, гостиничный комплекс"],["The Carlton, Moscow"],["Славянка"],["Сретенская"],["Radisson Collection Москва"],["Холидей Таганский"],["Сафмар Палас Москва"],["Эрмитаж Покровка"],["Sexton, байк-центр"],["Ленинград, ночной клуб"],["Даниловская"],["Шале Ривер"],["Центральная городская молодежная библиотека им. М.А. Светлова, молодежный медиацентр"],["Феникс, пространство для бизнес тренингов и мероприятий"],["Тэсти"],["Яръ"],["Центр международной торговли, многопрофильный бизнес-комплекс"],["Коралл"],["Звёздная"],["Белладжио"],["Олимп"],["Босфор"],["Времена года"],["Unlock"],["Эларджи, семейный ресторан с домашней грузинской кухней"],["Кабанчик"],["Кавказская пленница"],["Арена"],["Кафе Пушкинъ"],["Red&White"],["Мадам Галифе"],["Покровские холмы, компания по сдаче в аренду коттеджей на длительный срок"],["Библиотека-читальня им. И.С. Тургенева"],["Меридиан, культурный центр"],["Авиа плаза, бизнес-центр"],["Инфопространство, ивент-холл"],["Останкино, концертный зал"],["Волга, апарт-отель"],["Мандарин, бизнес-отель"],["Ревиталь Парк"],["Российская государственная библиотека для молодёжи"],["Роял, рестобар"],["Инфомедфарм диалог, информационно-выставочное агентство"],["Левково, оздоровительный комплекс"],["Старина Мюллер, пивной ресторан"],["Георгиевский, парк-холл"],["Усадьба Морозовка"],["Цифровое деловое пространство"],["Тифлисский дворик"],["Safisa"],["Альпен Хофф"],["Mf group, компания"],["Шале"],["El Gaucho, мясной ресторан"],["Орион"],["Наполеон"],["Адмирал, яхт-клуб"],["Бакинский Бульвар"],["Бакинский Бульвар"],["Рай"],["Загородный очаг"],["Президент-Сервис"],["Рэдиссон Славянская"],["Главное производственно-коммерческое управление по обслуживанию дипломатического корпуса при МИД РФ"],["Jimmy Poy, караоке-клуб"],["РАМ, концертный зал"],["Bodrum"],["Галерея Солянка"],["Галактика Центральный"],["Выхино, галерея"],["Измайлово, Концертный зал"],["Casa Bella"],["Osteria di campanga"],["Buono"],["Пироговский дворик"],["Подмоскоvные Vечера"],["Кавказский дворик"],["Дом Союзов, колонный зал"],["Москонцерт, дворец культуры им. С.П. Горбунова"],["Marins Москва Пражская"],["Старая Башня"],["Мир, дворец культуры"],["Яуза"],["Яуза, дворец культуры"],["Авшар-клаб"],["Хитровка"],["Черная метка, клуб пейнтбола и лазертага"],["Gusto"],["Зимний сад"],["Холидей Инн Москва Сокольники"],["МонАрх Москва Отель"],["Спутник, комплекс"],["Лина"],["Малышок"],["Darbars, индийский ресторан"],["Русское Подворье"],["Гамбринус"],["Гамбринус"],["Азербайджан"],["Бакинская жемчужина"],["La Provincia"],["Панчо Пицца"],["Панчо Пицца"],["Реутов"],["Былина"],["Superman"],["Старый город"],["Хинкальная на Спасской"],["Южное"],["Отдых"],["Двинцев, бизнес-центр"],["Новые горки, дом отдыха"],["Дюшес"],["Дюшес"],["Клевер"],["Шереметьевский"],["Чёрная Жемчужина"],["Куркино, дом отдыха"],["Мон плезир Химки"],["Арена Балашиха им. Ю.Е. Ляпкина, ледовый дворец"],["Сан Ремо"],["Зеленый городок, центр отдыха"],["Moscow country club, загородный комплекс"],["Сафмар Аврора Люкс"],["БарРакуда"],["Клязьма"],["Петрово-Дальнее"],["Царская охота"],["Бекасово, комплекс отдыха"],["Кайфын"],["Формула воды"],["Бакинский Бульвар"],["Fusion"],["Севастополь Модерн, гостиничный комплекс"],["Сомбреро"],["Дворец культуры им. Воровского"],["На Филипповском, конференц-центр"],["ibis Москва Павелецкая"],["Садовое кольцо"],["Glastonberry, клуб-ресторан"],["Пушкарёв"],["Ya-event, свадебная площадка"],["На Щепкина, хинкальная"],["Северная башня, бизнес-центр"],["Милан"],["Тиберио"],["Пирогово, курорт-клуб"],["Edge Seligerskaya-Moscow"],["Гранд фэмили"],["Дача Косенковых, арт-клуб ресторан"],["Траттория Semplice"],["Fusion"],["Чашки"],["Кадриль"],["Vasilchuki Chaihona №1"],["РСВО"],["Radisson Blu Белорусская Москва"],["Экипаж-Кейтеринг"],["Печора"],["Авеню"],["Триал"],["Шарль Азнавур"],["Сказка"],["Московский, дворец культуры"],["Русские традиции"],["Каспий"],["Три сосны"],["Лубянка, караоке-кафе"],["Все звёзды"],["Гостиный двор"],["Ян Примус"],["Турандот"],["Патефон"],["Ореховая бухта, яхт-клуб"],["Лебединое озеро"],["Тархун"],["Загородный"],["Смирнов, гостиничный комплекс"],["Красковский культурный центр"],["Мосуз центр"],["СДМ Центр, бизнес-центр и коворкинг"],["Ютеко, торгово-производственная компания"],["Gipsy, ночной клуб"],["Победа, дворец культуры"],["Немчиновка Парк, гостинично-банкетный комплекс"],["Митино, культурный центр"],["Кусково, бизнес-центр"],["Кафе"],["Don David"],["Edison group, компания"],["East Gate Hotel"],["Экспотент, производственная компания мобильных шатров"],["Cosmos Москва Павелецкая Отель"],["Hotel Continental"],["БониМария"],["Regus, офисный центр"],["Regus, офисный центр"],["Золотая рыбка"],["Ковчег"],["Бор, оздоровительный комплекс"],["Ухтомская усадьба"],["Мамма милла"],["Генацвале на Арбате, грузинский ресторан"],["Iskra, гастробар"],["Лесные дали"],["Поляны"],["Сытый лось, бар-ресторан"],["Фламенкерия"],["Норд Стар"],["Бородино-Холл, конгрессно-концертный зал"],["Яхонты Истра"],["Гран, развлекательный центр"],["Заречье"],["Трели, караоке-клуб"],["Шарманка"],["Park Inn Одинцово"],["Гринвуд, бизнес-парк"],["Амбер плаза"],["Пейнтбол для всех, спортивно-игровой клуб"],["Старая мельница"],["Старый Баку"],["Baccarat Cristal Room"],["Vasilchuki Chaihona №1"],["Тактика, клуб активного отдыха"],["НКО, коворкинг-центр для некоммерческих организаций и молодежи"],["Ваша Гавань, семейно-развлекательный комплекс"],["Террин"],["Loft Lodge"],["Борго"],["А-Тент, арендная компания"],["Долина, чайхана"],["Ареал, конгресс-отель"],["Skypoint Gamma"],["Фореста Фестиваль Парк, загородный отель"],["Меридиан"],["Саят-Нова"],["Золотая семерка"],["Костин двор, конеферма"],["Долма"],["Skyriver, яхт-клуб"],["Ателика Улиткино, загородный отель"],["MeettRoom, компания по аренде переговорных и аудиторий"],["EventyOn, кулинарная студия"],["Ирбис, бизнес-центр"],["Планета КВН, Московский молодежный центр"],["Солярис"],["Шелковый путь, гостиничный комплекс"],["КолиzейХолл, банкетный комплекс"],["Бухта радости, зона отдыха"],["T-audio, компания по организации и технической поддержке мероприятий"],["Мясо&Рыба"],["Креатово"],["Свободное плавание, коворкинг"],["Новоалександрово, парк отдыха"],["Лакада"],["Берег приключений, туристическая база"],["Вителло"],["Александръ"],["Белый Зал, многофункциональный концертно-выставочный конференц-зал"],["Лесная поляна, комплекс-центр социального обслуживания реабилитации"],["У Гаго"],["Светлый"],["Амакс Ершово"],["Огниково"],["Atlantica"],["Березы парк, банкетная площадка"],["Истра Холидей, приватный курорт-отель"],["Покровское"],["Нептун-2"],["Вороново"],["Былина"],["Истра Коттедж"],["Зви истра"],["Kinza"],["Bamboo.bar"],["Goodman Prime"],["The St. Regis Moscow Nikolskaya"],["Атлас"],["Sheraton Skypoint"],["Диамант"],["Десна, оздоровительный комплекс"],["Кечи, пиццерия"],["Белый лофт"],["Соколиная Охота"],["Медвежьи озера"],["Армения"],["Бакинский Бульвар"],["Бакинский Бульвар"],["Голицыно, центр отдыха"],["Космонавт"],["Белый"],["Fleur Сafe`"],["Идель"],["Ганс и Марта"],["Fish point, гриль-бар"],["Буревестник"],["Комильфо"],["ХАНОЙ-МОСКВА, апарт-отель"],["Зайтун"],["Villa Pasta, итальянский ресторан"],["Faktura1913, дом культуры"],["Меридиан, центр культуры и искусства"],["Шале Берёзка"],["Мацони, грузинский ресторан"],["Интурист Коломенское"],["Лесные поляны"],["Прокатная компания"],["Doubletree by Hilton Moscow-Marina"],["Soluxe Kutuzovsky, китайский ресторан"],["Рестобар `39"],["Гамбринус"],["Очаг"],["Стамбул"],["Версаль"],["У мангала"],["Лермонтовский, бизнес-центр"],["Горница"],["Leroy"],["Штопор, рок-бар"],["Beef time, стейк-хаус"],["Московский"],["Арго"],["Бабель"],["Старый мост"],["Гамбринус"],["Дюшес"],["Лесной, санаторно-оздоровительный комплекс"],["Lerner, пространство развития"],["Lubeer"],["Либерти, ночной клуб"],["Гринвуд, бизнес-отель"],["Avgust13 Vostok, семейный ресторан"],["Гранж"],["Kitchen, семейное кафе"],["AvroraSpaHotel"],["0.33, бельгийская брассери"],["Маска"],["Ночь"],["Завод Шоу, компания по техническому обеспечению мероприятий"],["North Star"],["Райкин Plaza Hotel&Restaurant"],["Дизайн холл"],["Манки, гостинично-ресторанный комплекс"],["Zima, кулинария"],["Фреско"],["Рентал-тэк, центр аренды оборудования для мероприятий"],["Вкус Грузии"],["Sabor de la Vida"],["Le Chateau"],["Оазис в лесу"],["Синяя птица"],["La`Ферма"],["Биг-Бен"],["Арарат"],["Усадьба"],["Раздолье"],["Grande festa, компания по аренде мебели и шатров"],["Гнесинский на Поварской, концертный зал"],["Radisson Royal Москва, конгресс-парк"],["Электрон"],["Berta Village"],["Leonardo Da, концертный зал"],["Романтик"],["ЦСКА арена, ледовый дворец"],["Амбассадори"],["Соседи"],["Мирадж"],["Татьяна Прованс, бутик-отель"],["Горьковская застава"],["Московский"],["Концепт"],["Фортуна, многопрофильная компания в области делового туризма"],["Зелёный театр"],["Дубрава"],["Ceo rooms, центр коворкинга"],["Нар"],["Эпл Хилл, банкетные площадки"],["Место встречи"],["L`Atelier"],["Чайхауз, чайхана"],["Клязьма, дом отдыха"],["Малибу, развлекательный комплекс"],["Хлеб и Вино, винный гастробар"],["Горки-10, развлекательный центр"],["Persona grata"],["White Project, компания"],["Принц парк отель, гостиничный комплекс"],["Soho country club"],["Мимино"],["Надовражино, загородный комплекс"],["A Sound, компания по аренде звукового оборудования"],["Сукно"],["Государь, дом торжеств"],["РелаксШатер, компания по аренде шатров"],["Aktavest Hall"],["Лофт-Министерство, компания по аренде лофтов"],["ФРИИ Сити Холл"],["Конгресс-центр, МТУСИ"],["Ленский"],["Alpbau, компания по строительству домов и конструкций из дерева"],["Московский офисный центр, управляющая компания"],["Искра"],["Марина"],["Meeting point, коворкинг-центр"],["Менделеево, учебно-спортивный комплекс"],["Мандарин"],["Дом Смирнова, компания по организации и проведению мероприятий"],["Набат Палас"],["Arenda Prokat, компания по техническому обеспечению концертов и праздников"],["ADM raceway"],["Династия"],["Крёкшино парк"],["Рабочая станция, коворкинг-центр"],["Sdi project, прокатная компания"],["Campus loft"],["Зимний сад"],["Orion hall"],["Калибр"],["Остров"],["Icsti, международный центр научной и технической информации"],["Град Южный"],["Дельфин"],["Водолей, бар"],["Moscow-City.Online, агентство недвижимости"],["Халиф"],["Маковец"],["Трапезная палата"],["Гостевая изба"],["Феникс"],["Центральный"],["Южная ночь"],["Ключ, арендная компания"],["Tutta la vita, итальянский бар-ресторан"],["Аист"],["Зона комфорта"],["Гуси-Лебеди, банный курорт"],["Team Building Shop, прокатная компания"],["Work Shop Loft"],["Корона"],["Вива ля Вида"],["Венское"],["Триплан, коммуникационная группа"],["Яхонты Ногинск"],["Усадьба Салтыковых-Чертковых"],["Peshi, легендарный рыбный ресторан"],["Выстрел, дом культуры"],["Постоялый Двор Русь, трактир"],["Мираж"],["Избушка"],["Трасса, бар-ресторан"],["Келарская Набережная"],["Botanika24, центр коворкинга"],["Клементин"],["Заречье, культурно-досуговый центр"],["МТС Live Холл, концертно-событийное пространство"],["De`Lore park, гостиничный комплекс"],["Ахтамар"],["Кабаноff"],["Дом культуры"],["Дом ученых, ЦАГИ"],["Сити"],["Нептун"],["Архангельское, оздоровительный комплекс"],["Триумф, рестобар"],["Ковчег"],["Татев"],["Софи"],["40-й меридиан Арбат"],["Шварцкайзер, пивной бар"],["Родник"],["Мацони, грузинский ресторан"],["Котлета"],["Новорижская застава"],["На новой волне, караоке-клуб"],["Venezia"],["Office 24/7, коворкинг-центр"],["LOFT HALL, Loft#2"],["Технополис Москва, особая экономическая зона"],["Rent4event, компания"],["Pelican, банкетный комплекс"],["Хлебозавод №9, городское пространство"],["Вилла Подлипки"],["ЗаВидное"],["Novotel Москва Киевская"],["Olimpbet lounge, лаундж-пространство"],["Дом у озера, свадебная площадка"],["Инжир, чайхана"],["Электрификация"],["Белые Аллеи"],["Шатровъ, компания"],["Лыже-вело-беговая база"],["Лагуна, парк рыбалки и отдыха"],["Инжир, чайхана"],["Босиком"],["Энергия"],["Салют"],["Алексино-истра, комплекс отдыха"],["Фазенда Азнавура"],["Золберг, рестобар"],["Салют, дом отдыха"],["VIP tent, группа компаний"],["Чайка, бизнес-центр"],["Дом ученых Научного центра Российской академии наук"],["Лесной"],["Prime Hall"],["Фишерикс, загородный экоотель"],["Тент Групп, компания"],["EventyOn, кулинарная студия"],["Лопотово, туристическая база"],["Oxus"],["S.o.v.a, клуб пейнтбола и лазертага"],["Компонент, дом отдыха"],["Самарканд"],["Консул"],["Пан-прокат, арендная компания"],["Casa Picassa, сервис аренды лофтов"],["Золотая курочка"],["Сак"],["Подкова-М"],["Лисья нора, загородный комплекс"],["Бахрушинъ Loft"],["The Парк"],["Город n"],["Европейский"],["Дюшес"],["Старая Купавна"],["Любляна"],["Княжьи дали, спортивный комплекс"],["G&t gourmet"],["Отель Москва Красносельская"],["Triumph Event Hall"],["Workki, коворкинг-центр"],["Лачи"],["Кутузов"],["Столовая №1"],["YES Mitino, апарт-отель"],["Moscow Holiday"],["Digital Park, бизнес-центр"],["Большевик Лофт, площадка для проведения мероприятий"],["Гостеев, банная усадьба"],["Сухумский дворик"],["Трасса, бар-ресторан"],["Вельвет"],["Вински Подрум"],["Conquistador"],["Северка"],["Ок-река"],["Жар"],["Галерея"],["Гостевой дом"],["Авангард, пейнтбольный клуб"],["Мираж"],["#СибирьСибирь"],["Azimut Сити"],["Царская Усадьба"],["Butler, итальянский ресторан"],["Дюкк, частная пивоварня"],["Mama Juana"],["Тавади"],["Regus, офисный центр"],["Angels Music, фирма по прокату оборудования для мероприятий"],["Мед и пряность, кофейня"],["Sanctuary"],["Банкетти"],["Мясо&Рыба"],["Аякс"],["У Кремля, кемпинг"],["Старый дворик"],["Соло"],["Экоапарт"],["Ceo rooms, центр коворкинга"],["ВТБ Арена, центральный стадион"],["Ferma"],["Велес"],["Атмосферное место"],["Дом поэтов, концертно-театральная площадка"],["Хаятт Ридженси Москва Петровский Парк"],["Этажерка"],["Semenov, караоке-бар"],["Пространство весна"],["Золотые караси, администрация"],["Космо by Community, гастрономический ресторан c авторской кухней"],["Workki, коворкинг-центр"],["Psycho Place, коворкинг-центр для психологов"],["Дельта"],["Русские Сезоны Курорт Пересвет, спорт-отель"],["Кантри Резорт"],["Тучково, SPA-отель"],["Великодворье"],["Эль-гранж"],["Аудиториум, компания по аренде залов"],["Аст Эвент Групп, компания по организации мероприятий"],["Дом Рахманинова, концертный зал"],["Loft Multiroom by Bogema, компания по организации праздников"],["Luisloft, студия"],["Sok Земляной Вал, компания по аренде офисных помещений"],["Tartufo"],["Абрамовъ"],["Matrixoffice, офисный центр"],["Good Time"],["Zagorami"],["Золотой дворик"],["Промзона, коворкинг-центр"],["Standmax, рекламно-производственная компания"],["Main Stage, концертная площадка"],["Сити Войс, караоке-клуб"],["DoubleTree by Hilton"],["Dante, стильный бар-ресторан"],["Вилла Довиль"],["Metropol Hall"],["Soho Rooms"],["Прибой"],["Osteria Mario, итальянский ресторан"],["Под облаками, площадка для проведения мероприятий"],["Вайнах"],["Вишневый сад"],["Гамбринус"],["Савеловский сити, бизнес-центр"],["Арт Москва"],["Yura"],["Royal tent, торговая компания"],["Бабин двор"],["Vinyl loft, площадка для организации мероприятий"],["ПГ Русь"],["Хинкальная"],["Чуаньюй"],["Посейдон"],["Камелия"],["Даймонд, апарт-отель"],["Skyhall, компания"],["Bloks, коворкинг"],["Лес Event House, площадка для проведения мероприятий"],["GoWork, коворкинг-пространство"],["Арт-столовая"],["LOFT HALL, Contrabanda"],["Relax Lounge, караоке-бар"],["Radisson Blu Олимпийский Москва"],["Otido Group"],["Москва-сити"],["Армавир"],["Задворки, кантри-парк"],["Скоково парк, загородный отель"],["Боровое"],["Теплица"],["Pirogovo event, компания по организации мероприятий"],["Княжий двор"],["Фонд Международного медицинского кластера"],["Империя"],["Sok Рыбаков Тауэр, компания по аренде офисных помещений"],["Sok Сады Пекина, компания по аренде офисных помещений"],["Трапезная"],["YES Technopark, апарт-отель"],["Сахалин, рыбный панорамный ресторан"],["Есенин"],["Вилла Альпина"],["Отель"],["Тушино Холл, концертный зал"],["Sultan palace"],["Точка, коворкинг-центр"],["Среда Space, коворкинг-центр"],["Концертно-выставочный зал"],["Воздвиженское"],["Под сводами, концертный зал"],["Мореман"],["У Бадала, столовая"],["Броско"],["Рупасово, центр отдыха и рыбалки"],["Sanpol"],["Эвентон, группа компаний"],["Басарабия"],["Бугель"],["Яхрома, спортивно-развлекательный парк"],["Karaoke Lights, караоке-клуб"],["Березка"],["Шатер-Тент, склад"],["Парусник, яхт-клуб"],["Dolce"],["Casa rosa"],["Adria Mare"],["Феличэ, семейное кафе"],["Айликон, арендная компания"],["Psycho Place, коворкинг-центр для психологов"],["Pana"],["Istage, сценическая компания"],["Барин"],["Зеленый берег"],["Особняк на Пятницкой, пространство для банкетов"],["Fili Hall, многофункциональный выставочный центр"],["Усадьба Гребнево, администрация комплекса"],["Пунта Прима"],["Плакучая ива, банкетная площадка"],["Манки"],["Дружба, китайский ресторан"],["Шеф Амазония, бар-ресторан по европейским технологиям"],["Уют"],["Монастырская трапезная"],["Anstar House Kapustino"],["Anstar House Vatutinki"],["ТехноПрогресс, конференц-центр"],["Группа Астра"],["Алексеевский"],["Союз, многофункциональный комплекс"],["Запрудный"],["Regus, офисный центр"],["Regus, офисный центр"],["Своя деревня, коттеджный комплекс"],["Видная усадьба, загородный комплекс"],["Fабрика, коворкинг-центр"],["Солонцово, спортивно-оздоровительный комплекс"],["Строгино, коворкинг"],["Сосновая аллея"],["Zvenigorod"],["Greenwood"],["LOFT HALL, Loft#4"],["Villa della Pasta, итальянский ресторан"],["Серебро"],["Планета iQ"],["Krombacher Beer Kitchen, пивной ресторан"],["М2 Органик Клуб"],["Сорренто"],["Полюс"],["Арарат"],["Дмитров Гольф Резорт, гольф-отель"],["Friends"],["Grill Grad"],["Дворец Ирины Винер"],["Prokat-Audio, компания по аренде звукового оборудования"],["Big Carp, рыболовный центр"],["Ткемали"],["Лофт 23, компания по аренде лофтов"],["Капитан club"],["Этери"],["Кристина"],["Flyingfish club, зона отдыха"],["Butovodom, апартаменты"],["Росинка"],["Nikol`sky"],["Карвон, чайхана"],["Terminal hall, кейтеринговая компания"],["Золотая рыбка, база семейного отдыха"],["Дхаба"],["Мечта, оздоровительный комплекс"],["Deworkacy, коворкинг-центр"],["Coworking-Nik, коворкинг-центр"],["Сепаж"],["Фаулз, компания"],["Undr, бар"],["Винил и вино, винный бар-ресторан"],["Extravirgin"],["J.Z. Peking duck"],["LaFa"],["Алекс"],["Маленький Токио"],["Мангале"],["Надежда"],["Шале, гриль-бар"],["Жасмин"],["Лесные пруды, загородный комплекс"],["Full bar"],["Трибуна, семейное кафе"],["Ваш город, столовая"],["Доктор на крыше"],["Гамбринус"],["Platforma#1, центр коворкинга"],["Арарат"],["Coin event hall"],["Таежный, мини-отель"],["Мельник, семейное кафе"],["Крым terrace Moscow"],["Франческа-мама"],["Палермо"],["Меблированные комнаты Комильфо"],["Русь"],["Semenov, караоке-бар"],["Semenov, караоке-бар"],["Елки, бар"],["Золотой шар, бильярдный клуб"],["Гранат Black"],["Casa Picassa, компания по аренде лофтов"],["Лукоморье, парк отдыха"],["Harvey&Monica, панорамный ресторан"],["Catch"],["Профсоюз, авторское барное объединение"],["Русские традиции"],["High ground, лаундж-бар"],["Галина"],["Carre France, коворкинг-центр"],["Мегрелия"],["Kelia, бизнес-клуб"],["Коттедж с русской баней и бассейном"],["Psycho Place, коворкинг-центр для психологов"],["First Tent, компания по проектированию и производству шатров с доставкой и монтажом"],["П17"],["Петровский"],["Роза ветров"],["Два Луча, кинотеатр"],["Тайны Рублева"],["Expostroy, лаундж-зона"],["Салам алейкум"],["Абриколь"],["Объединение культурных и досуговых центров восточного административного округа, культурный центр"],["Slava"],["Динамо, многофункциональный спортивный комплекс-волейбольная арена"],["Ключ, арендная компания"],["М2 Органик Клуб"],["Руза Фэмили Парк, СПА-отель"],["Бутик Комнат, гостинично-ресторанный комплекс"],["Сад"],["Igloobar, компания по аренде иглу на крыше"],["Ташкент, чайхана"],["Lym, компания по организации шоу"],["Авеню"],["29 Park Lane, гастрономический бар-ресторан"],["Водолей"],["Les Art Resort"],["Mövenpick Москва Таганская"],["MB Resort, экоотель"],["Пионер, бизнес-центр"],["Colors, арт-пространство"],["Select Paveletskaya, бизнес-отель"],["Камелот"],["Подмосковный дворик"],["Unica, итальянский ресторан"],["Лесной городок"],["Allpartners, компания"],["Мацони, грузинский ресторан"],["Friends bar"],["Gopark"],["Clubus, студия индивидуального тренинга"],["Молодость, кинотеатр"],["Парк Хуамин, деловой центр"],["Уютное"],["Глэмпинг под небом"],["Компания по аренде беседок"],["Пульчинелла"],["Бизнес-Недвижимость, компания"],["Шагал"],["Пещера"],["Шафран"],["Борис Годунов"],["Цинцкаро"],["СберБанк, центр развития бизнеса"],["Арт Холл Президент, площадка для проведения мероприятий"],["Пахра парк"],["Центральный"],["Бизи, бар"],["Help for you, коворкинг-центр"],["Palmira Garden Hotel & SPA"],["Патефонка, арт-квартал"],["Rigawork, коворкинг"],["Teatro, арт-кафе"],["Сухаревский, конференц-центр"],["Vе art resort, загородный парк-отель"],["Allpartners, компания"],["Раковая на Маяковке"],["Манго"],["ВдвухШагах"],["Центр Культуры и Искусств"],["Pro-Platforma, площадка для проведения мероприятий"],["Дом Simple Music"],["Водолей, бильярдный клуб и сауна"],["Добрый дом"],["Green club family"],["Технопарк Сколково, конгресс-центр"],["Дэди, грузинский ресторан"],["Поместье, столовая"],["Новая Чайка, гостинично-развлекательный комплекс"],["Мёд"],["Сунели, грузинский ресторан"],["Старт Хаб"],["Жемчужина"],["Сияние"],["Старая Грузия"],["Meeting point, коворкинг-центр"],["Миндаль"],["Банкетный зал"],["Гранд Кафе 12"],["Уют"],["Open, коворкинг-центр"],["Canada House"],["Country House Dedyoshino"],["100 бокалов, арендная компания"],["Петровский водоём"],["Family, комплекс семейного отдыха"],["Медальон"],["Корабль"],["3/9 царство, компания по организации праздников"],["Lobnya village, вилла"],["Manhattan loft"],["Prokatoff, компания по организации праздников"],["Ra family dacha"],["Гостевой дом"],["Лидия"],["Wel-com"],["Ибица, зона отдыха"],["Мещерино Dme, гостиничный комплекс"],["Грин хаус, г. Люберцы"],["К29, деловой центр"],["Дом музыки, дп. Кратово"],["Еду в гости"],["Елена"],["Икша Ривер Клаб"],["Гостевой дом"],["Николо-поле"],["ДеревняЛевково.рф"],["X.O"],["Alga"],["El Gaucho"],["Андол, компания по аренде жилья"],["Ассоциация владельцев исторических усадеб"],["Круглое озеро"],["Адмирал холл"],["Банька Григория"],["Бархатный Лев"],["Баскак"],["Династия"],["Библиотека по естественным наукам РАН"],["Лесное озеро, вилла"],["Work Shop Loft"],["Звезда"],["Золотой клевер"],["Зооферма Шихово, парк отдыха"],["Изумрудная аллея"],["Жара"],["Кск карамат"],["Россия, крестьянское хозяйство"],["Конференц-зал"],["Химки Бизнес Парк, конференц-центр"],["Остров, крестьянская усадьба"],["Лофт 13"],["Максима Парк"],["Citrus Hall, компания"],["Пироговская"],["Oliva"],["Пикник-Клуб"],["La villa"],["prokat-palatok.ru, компания аренды палаток и снаряжения"],["Рент эксперт, компания"],["Москwa"],["Римская вилла, компания по аренде коттеджей"],["Лапино парк"],["Центр рыбалки и отдыха"],["Империал Холл, компания по организации свадеб"],["Сезонное настроение"],["Сказка"],["Слобода, экопарк"],["Армянский дом"],["Rosinka International Residences"],["Практик, коворкинг и сервисные офисы"],["Правда"],["Тарасово Хаус"],["Теория парк"],["Лаvанда"],["Лидия-2"],["Фермерское подворье"],["Элемент, компания"],["Шашлычный дворик"],["Царский дворик"],["Зелёный остров"],["Парк Эдем"],["Вальс"],["Парус Руза, экокомплекс"],["Теремок"],["ЦарьГрад, загородный отель"],["Nikky"],["Дружба"],["Бегемот"],["Пицца-бар"],["Кучер"],["Vino Grad"],["Толстофф"],["Нашедший себя"],["Бизнес-центр на Павелецкой"],["Три мира, пространство развития"],["Заря"],["Новинки парк"],["Берлога в Медвежьих Озерах"],["Бор"],["Елочка"],["Ихтиолог"],["Луговое"],["Мерлеево"],["Желтая гора, дом отдыха"],["Полет, спортивная база"],["Палисад resort"],["Подмосковный домик"],["Дубки"],["Ранчо, свадебная площадка"],["Сосновый бор"],["Усадьба Батюшково"],["Гранд Усадьба, загородный отель"],["Чехов Api, научно-творческая резиденция"],["Шаховской районный дом культуры"],["Источник, экохаус"],["Каспиан"],["Mastersuit"],["Акватория"],["Активпарк"],["Отдых на Оке"],["Хатунь"],["Дом на лесной опушке"],["Ruza Forest"],["Экоферма Тетериных"],["Владимировка, рыбацкое подворье"],["Руза, спортивно-оздоровительный лагерь"],["Фотон"],["Ya-cafe, свадебная площадка"],["Ya-cafe, свадебная площадка"],["Ferragosto"],["90 Этаж"],["Останкинская телебашня"],["Dolce far niente, итальянский ресторан"],["ClassRent, коворкинг-центр"],["F2, коворкинг-центр"],["Гринпарк"],["Колибри, бухта радости"],["Огонёк"],["Александр"],["Однажды в Грузии"],["Грин парк"],["Ангел, конно-туристическая база"],["Aquamarine"],["Plart, конференц-центр"],["Hlebnikovo W&S"],["Psycho Place, коворкинг-центр для психологов"],["Рассвет, дом культуры"],["Покров"],["Круглое озеро"],["Довлатов"],["Ордо на Ордынке"],["Степаново, коттеджный комплекс"],["Atmosfera"],["Медуза, яхт-клуб"],["Дом Пашкова, культурно-выставочный комплекс"],["Ирий, гостиничный комплекс"],["Публика"],["Гамбринус"],["Osteria Mario, итальянский ресторан"],["Лестех, столовая"],["Ривер Лофт"],["Истра Парк"],["Феникс, культурный центр"],["Лес, театральный лофт"],["Телескоп, коворкинг-центр"],["Кристалл"],["На чердаке, семейный клуб"],["Дельфин"],["Карамзин"],["Концертный зал"],["Semenov, караоке-бар"],["Royal green park"],["Гамбринус"],["13 рёбер, паб"],["Кариночка"],["Жарим по-грузински"],["Loft Lodge 5"],["Русские Сезоны Курорт Пересвет, конгресс-отель"],["Малюшина Дача"],["Синяя река"],["Reka 19"],["Урбан"],["Sakura Place"],["Отдых на берегу озера"],["Маросейка 3/13, медиапространство"],["Buddy McDaniel, ирландский паб"],["Ус Рент, фирма по прокату посуды, шатров, мебели"],["Ruza Lake Club"],["БитОк Крафт&Еда"],["Smart Yard, сервисный офис"],["На Новой, бизнес-центр"],["Венеция"],["Romano"],["ГЭС-2, Актовый зал"],["Империал плаза"],["Светлое озеро"],["Crystal hall"],["Зеленоградский, коттедж с банным комплексом"],["Зал церковных соборов, Храм Христа Спасителя"],["Активити Холл, спортивный комплекс"],["Гелиос, инженерно-строительная компания"],["Rooftop, компания по аренде купольных беседок на крыше"],["Пикник-Сити, компания по аренде беседок"],["Сити-60, компания по аренде конференц-зала"],["One-Show, компания по аренде сценического оборудования"],["Конференц-зал"],["EventyOn, кулинарная студия"],["Состояния Хаус, ретритный центр"],["Центральная детская библиотека №14"],["Morozoff hall, площадка для проведения концертов"],["Par&Palace"],["Psycho Place, коворкинг-центр для психологов"],["Анис, апарт-отель"],["Off-театр, мюзикловый арт-кластер"],["Компания по аренде беседок"],["Компрессор Лофт"],["Полюс, оздоровительный центр"],["Fo`x"],["Arenta, коворкинг-центр"],["Жуковский Loft"],["Сыроварня"],["Графит, центр городской культуры"],["Psycho Place, коворкинг-центр для психологов"],["Дом у реки, свадебная площадка"],["Gagarin Space"],["Аспендос, турецкий ресторан"],["Душа"],["Atmosphere, концертный зал"],["Getman"],["Workki, коворкинг-центр"],["Multispace, продажа и аренда помещений"],["Нью Рига Вилладж"],["Соты, коворкинг-центр"],["Гурия"],["Зайтун"],["Москворечье"],["Михайловское угодье"],["Дом в Ю"],["Осёнка, загородный комплекс отдыха"],["Молодость, турбаза"],["Хачапури Марико"],["Perepel, русский бар"],["Экспосфера"],["Чжун Го"],["ДК Трёхгорка"],["Фаворит"],["Sunset beach Moscow"],["Хачапури, грузинский ресторан"],["Lariote"],["Яблоневый сад Барыбино, компания по аренде домов и коттеджей"],["Mangifera, столовая"],["Замок Монсоро"],["Loft Lodge"],["Perfect Pitch"],["La Mari"],["Микс Afterparty, ночной клуб"],["Академический, театрально-концертный зал"],["Nexus"],["Спектр"],["Кристалл"],["Розендорф"],["Дворец султана"],["Апельсин"],["Сытый лось, бар-ресторан"],["Островецкая лука"],["Парк Рублево"],["Хаски лэнд, парк"],["Гуси-Лебеди"],["Море музыки"],["Марьина роща, коворкинг-центр"],["Мечта, зообаза"],["Дом Культуры, креативное пространство"],["Неотели"],["Grande Osteria"],["Prosvet hall"],["Gold&Dance, компания"],["Shelkovo Park, коттеджный поселок"],["Дубрава"],["Ballers Street, развлекательный центр"],["Часть твоей души"],["Рыбацкое"],["Шато Волго"],["Sansa"],["Домик в саду"],["A-frame Павлов Вилладж"],["Медуза"],["Петр I"],["Olymp loft"],["Дубравушка"],["Michel"],["Русские салаты"],["Garda"],["Компания по аренде беседок"],["Беседки"],["Шиболово-Горки"],["Белые пески, шале"],["М@сквичи"],["Lauren Parker"],["Dune"],["Ткемали"],["Усадьба, семейный ресторан и банкетный комплекс"],["Rochdale Hall"],["Villa Lunevo"],["Дача Арт-хаус, бутик-отель"],["АКИ.лаб, креативное пространство для проведения мероприятий"],["Дом на Пахре"],["Терехунь"],["Дубровки-Лесное"],["Жёлуди"],["Объект 3030"],["Белая башня, коворкинг-центр"],["Cosmos"],["Лес_Озеро_Дом"],["Лесная сказка"],["Летто Парк"],["Мартьянково, ферма-кемпинг"],["Братцево"],["Истра, пляж"],["Баунс"],["Lesnov"],["Iskra space, компания по организации мероприятий"],["За поводом"],["Бега"],["Мэриан Холл"],["Armega"],["Сенешаль"],["Forest country hall"],["Дворянское гнездо"],["Зуевский"],["Риони"],["Ше Веро"],["Бункер-42 на Таганке, банкетные залы"],["Берендей"],["Ресторан"],["Рай"],["Астерия, греческий ресторан"],["ДжанГо"],["Зорина"],["Аристократ"],["Виднoff"],["Садко"],["Nabat Palace"],["Алькасар"],["Ложка и вилка"],["Маленькая Италия"],["Усадьба в Юрлово"],["Снегирёк"],["Родина"],["Сканди"],["Старт, яхт-клуб"],["Шато Снегири"],["Артфул Коттедж"],["Ново-Рождественно"],["Дача"],["Континент"],["Flexity, компания по продаже и аренде недвижимости"],["Gora Country Club, гостевой комплекс"],["Иzба"],["Istrahomes"],["4 Сезона, панорамный ресторан"],["Матикора Арт, фотостудия"],["Mesto. fun, компания"],["Посадский"],["Relax"],["Барвиха 135"],["Forest, экоотель"],["Центральный"],["Ultralight-world, рыболовный клуб"],["Красная Пресня"],["Анохино Village"],["Наше"],["Окское колесо"],["Дружба, детский лагерь"],["Letto, семейный ресторан авторской кухни"],["Pentaloft, центр по аренде лофтов и конференц-залов"],["Villa Amore"],["288 Сити"],["Клевые Беседки"],["Виктория"],["Дворянская усадьба, дом отдыха"],["Тбилисо"],["Манки"],["WaterHouse"],["Галактика 2.0"],["Голицын клуб"],["Максима"],["Пушкино"],["Twenty One Club"],["Big, столовая"],["Версаль на Брестской, комплекс меблированных комнат"],["Psycho Place, коворкинг-центр для психологов"],["Anima, ночной клуб"],["Рулекс, бизнес-коворкинг"],["Генацвале, грузинский ресторан"],["Belka"],["Доватора"],["Павлин 2.0"],["Киомей, японское бистро"],["Трубецкой холл"],["Ямской"],["Переговорные №1, коворкинг-центр"],["Сулико"],["Osteria Mario, итальянский ресторан"],["Comedy Hall, компания"],["Молодёжь Москвы, мультиформатное пространство"],["ODMO"],["Svoy Яуза"],["Аэроклуб Алпина-Авиа"],["Rastorguevo lake, свадебный шатер на воде"],["У Карена"],["Другое дело, галерея антиквариата и культуры"],["Хлыновские дачи"],["Фабрика"],["Bloks, коворкинг"],["Moment"],["VillaBitsa, экокомплекс"],["Склад №3, арт-пространство"],["Аджария"],["Капа"],["Место клёва"],["Вознесенская трапезная"],["Рядом Даль, центр глэмпинга"],["TheOffice, коворкинг"],["Рябина, свадебная площадка"],["Dacha-vibe"],["Крапива"],["Base, клуб"],["Тайны Рублева, дом отдыха"],["Artiland"],["Meraki, греческий ресторан"],["Wish Home Eco-Lodge Yahroma"],["Мимино"],["Tangiers Lounge Покровка, лаунж-ресторан"],["Домик в Икше"],["ЦМТ, конгресс-центр"],["Доброе"],["Река-Река"],["Пульсар"],["Kozlov Club Unplugged, клуб"],["Точка Кипения, баня на дровах"],["Арт Домик, компания"],["Пальмира, медиацентр"],["След Лося"],["Villa a la Russe"],["Villy Uley Oka"],["Место Силы"],["Bo. Camp"],["Атлас, ночной клуб"],["Поместье"],["Космо, караоке-ресторан"],["Поплавки"],["Сафо, чайхана"],["You working, коворкинг"],["Колесо"],["Красная Калина"],["Свободный"],["Конференц-зал"],["The birch, загородная площадка для мероприятий"],["Венеция"],["Арендашатров77"],["Белый Парус, пляж"],["Компания по сдаче в аренду домиков для отдыха"],["Парк Экстрим, спортивно-развлекательный центр"],["Винтаж"],["Якунино.Дача"],["Poseidon Club, компания по аренде беседок и домиков у воды"],["Пункт аренды мангальных зон"],["Родионцево Эко Деревня"],["Компания по аренде бани и беседок"],["Наблюдатель, театр-ресторан"],["Vinyl loft, площадка для организации мероприятий"],["River. Loft, компания по аренде площадок для культурно-массовых мероприятий"],["ВДНХ Экспо"],["KinesioCourse, учебный центр"],["Пикник-Сити, компания по аренде беседок"],["Пикник-Сити, компания по аренде беседок"],["Loft Manhattan Group, резиденция"],["Усадьба"],["Capo, итальянский ресторан"],["Синдикат платинум, ресто-бар"],["Гамбринус"],["Лесной привал"],["Grig"],["Анис Стайл, апарт-отель"],["Mume"],["Архиповский музыкальный салон"],["Your space, коворкинг для экспертов"],["М2 Органик Клуб"],["Кафе"],["Умд, компания"],["The Рыба"],["Экоберег, центр аренды беседок"],["Бунин ручей, экоотель"],["Blacktent, компания по изготовлению каркасно-тентовых конструкций"],["Капуста"],["Можайское приморье"],["Дубрава, баня"],["Пафос"],["Mazal Tov"],["Soho family, холдинг"],["Поляна"],["Для своих"],["Берег желаний, ивент-парк"],["Санрайз Вилладж"],["Фабрика обедов, кулинарный буфет"],["Suntana"],["Avia Stars"],["Хвойный бор, фольклорно-развлекательный комплекс"],["Лес"],["Танго"],["Brewer`s house"],["Живое пространство, коворкинг"],["Аэро кафе"],["Гидра, турбаза"],["КонгурПарк"],["Совиный Берег"],["Алекс Холл"],["Ранчо, агроусадьба"],["My name is A-frame"],["Laski Вино и Пляски"],["Amara Platinum, лаундж-бар"],["Берёзовая роща"],["Event hall"],["The Dacha"],["Who is Who, караоке-клуб"],["Garnet Холидэй Грин Форест"],["Таежный"],["Победа, арт-кафе"],["Гранд Квэст, компания по аренде бани и коттеджа"],["Нагорное, дом отдыха"],["Татевик"],["Барбекю парк, мангальная зона"],["Duplex, концертное пространство"],["Просто Эко"],["Ассамблея"],["Room404"],["Фантом"],["Икша Кантри Клаб"],["Ухтомская слобода"],["Мистический замок"],["Дрожжино парк"],["Империя"],["The Les"],["Золотой Лев"],["Гармонд, арт-парк"],["Provence"],["Защепино"],["Вкус огня"],["Cloud Nine, компания по аренде помещений"],["Спектрсити Таганская"],["Внуково Вилладж, курортно-развлекательный комплекс"],["Шишкино-парк"],["Чайна Таун, компания по аренде коттеджей"],["Osan"],["Борщ"],["Relax villas"],["Ама"],["Дом у реки"],["ДубльДача Каштан"],["Шале Новогорск, атмосферный загородный ресторан"],["Loft Lodge"],["Событие"],["Трапеза"],["Собрание"],["Барские Поля"],["Панорама"],["Шалаш Тимохи"],["Run, for rest"],["Заповедник"],["M9 development, компания"],["Good Night Show, компания по организации и проведению мероприятий"],["ГлампВиль"],["Грядок Нет"],["Плюс, апарт-отель"],["Береговой Дом"],["RizzW Place"],["NaraEcoHills, центр отдых на ферме"],["Атлантвилл"],["Точка аренды беседок и мангальных мест"],["Борщево, турбаза"],["Время в Лесу, жилой дом в аренду"],["Сервис по аренде коттеджа для свадьбы"],["Гостевой дом"],["AlleHall"],["Юйхайлоу"],["Welcome House"],["Телеграф в Ритме, коворкинг-центр"],["Дом винтажной музыки, музыкальный клуб"],["Ланьдиво, экоферма"],["Light house Истра"],["Загородный комплекс Анны Зыковой"],["Музосфера, арт-холл"],["Стейк Хаус"],["Дом на улице Шмидта, компания по бронированию коттеджей"],["Escape Riverland"],["Сытая столица, сеть столовых, банкетных залов и служба кейтеринга"],["Snimi-domik.ru"],["Дурыкино"],["Барин и Бараш"],["Домик у леса, шале"],["Озеро360"],["Николин Хутор"],["Бойцовский клуб, площадка для проведения культурно-массовых мероприятий"],["En Istra"],["Ogo rent, компания по прокату мебели и декора"],["Хвойная Резиденция"],["Tony Company"],["Glenver Garden"],["Черный жемчуг"],["Libris Gallery, компания"],["Че Домики"],["Cottage.Moscow, компания по бронированию коттеджей"],["Cottage.Moscow, компания по бронированию коттеджей"],["Cottage.Moscow, компания по бронированию коттеджей"],["Cottage.Moscow, компания по бронированию коттеджей"],["Рыболовский залив"],["Cottage.Moscow, компания по бронированию коттеджей"],["NeBali"],["Панорама Лове"],["Loft Balance by Bogema, компания по организации праздников"],["Тепличка Марго"],["Усадьба Пешково, загородный комплекс отдыха"],["Forest House"],["Яхонт"],["TwoHouseRiver"],["Пятницкий плёс"],["White luxe"],["Чайка, дом отдыха"],["FestivityMansion"],["Хайд Форест, частный дом"],["Sazonki house hill"],["Милый дом, компания по аренде коттеджей"],["Капитан лодки, компания"],["Lesnoy Villa"],["White Tent, компания по продаже шатров и тентовых конструкций"],["Эль Граф"],["Weekendhill"],["Коттедж-шале"],["Амерьевские дворики, госьтевой дом"],["Феникс клуб"],["For_Rest"],["На реке, дом отдыха"],["С лёгким паром"],["АльмаМоре"],["Mirent apart-village"],["Summer Stage, концертная площадка"],["Прайм Холл, компания по аренде концертной площадки"],["Яблоневый сад Барыбино, компания по аренде домов и коттеджей"],["Media Universe, сервис по прокату мультимедийного оборудования"],["Муза Рузы, экоферма"],["Скиния холл"],["Амулет"],["Берег"],["Боярский"],["Let`s ride, компания по аренде сапбордов"],["The Гарден, бар-ресторан"],["Лукино-парк"],["Клевер"],["The Keeper`s Hut"],["Юпитер"],["Береzы парк"],["Cottage.Moscow, компания по бронированию коттеджей"],["Березовая роща"],["ParaBarnov"],["Kelo House"],["Посуточно.Online"],["Дворец культур, технологическая площадка"],["Dom_Vishnya"],["Минино, рыболовный клуб"],["Комплексные Информационные Системы, компания"],["Гжель"],["Villa Mamadel"],["Лофт Стефана"],["Калина"],["Нешалаши, лесной отель"],["Skandi белка, загородный дом"],["Omu"],["Пароходъ"],["ГоТай, китайский ресторан"],["База отдыха"],["Luna"],["Дача на Истре"],["Бисеровские бани"],["Flatpoint №242"],["Molokovo"],["Артемьев, арт-пространство"],["Berkana House"],["Vizantia"],["Ая"],["Зенит"],["Дом у озера"],["Чайка, апарт-отель"],["Мемори Плэйс"],["Озеро белых лилий, био-отель"],["Поляна невест"],["Язь, рыболовный клуб"],["Шахматово вилладж"],["Рампстрой Ленд, гостиничный комплекс"],["Феникс и Арбат"],["Руза Ривер Клаб"],["Ореховая роща"],["Элитный, дом-коттедж"],["Zotto"],["Space House"],["LOFT HALL, Loft#1"],["White Studios 19.05, фотостудия"],["Физтех.Клуб"],["Get Loft, площадка для организации мероприятий"],["UspenSky, загородное ивент-пространство"],["Хвоя, экоотель"],["ДК Альфа Кристалл, концертная площадка"],["Кепи"],["LOFT HALL, Loft#8"],["Свой угол за городом"],["Mar house"],["Taganka roof, компания по аренде площадок для мероприятий"],["Зеркальный дом"],["Грин Лаундж, апарт-квартал"],["Гринландия"],["Cosmos Selection Moscow Sheremetyevo Airport"],["Баум холл"],["Академия отдыха"],["М2 Органик Клуб"],["Malakhovka Palace"],["Лис и Лес, центр глэмпинга"],["Villa Dobraya"],["Шёпот леса"],["Ветки Хауз"],["House sup Ruza"],["Domtobusiness, коворкинг"],["Лесная Опушка, спортивная база отдыха"],["Сретенский, библиотека-конференц-зал"],["Сказка в Мещерском лесу"],["Sd lounge"],["Рыжий лис"],["Лейк Хаус"],["Чеховские легенды"],["Славное место"],["База отдыха"],["База, дoм отдыха"],["Надежда"],["Русские просторы, коттедж"],["Состояния Хаус Рублевка"],["Villa Grande"],["Замок ИФ"],["Дом Солнца"],["MyHome73"],["Zorka"],["Зелёные просторы"],["Банный остров"],["Артэквар, компания по аренде площадок"],["Домики"],["Par&Loft"],["Матрешкино"],["Лучи Гжели"],["Оплот, городской интересный клуб"],["Гостевой дом"],["Шихово, центр конного отдыха"],["Домики на Луговом, гостевой посуточный дом"],["А-Тент, арендная компания"],["Сканди Лайф"],["Zori Home"],["Виктория, коттедж"],["Арома-холл"],["Аривера, агроглэмпинг"],["Жаворонки"],["Panorama retreat"],["Gold & Hall, компания аренды лофтов"],["Единство, культурно-просветительский центр"],["Елки-Иголки"],["Юджин хаус"],["А в лесу"],["Domudachi, загородный дом"],["Дом у Леса, д. Ильинское"],["Mansarda на Сретенке"],["Главное производственно-коммерческое управление по обслуживанию дипломатического корпуса при МИД РФ"],["Подмосковье"],["Скандилайф"],["Lucky Home Rent"],["Барн хаусы"],["Хайд Форест, частный дом"],["Svoy Яуза"],["Зеленый островок"],["Istra Garden"],["naedine"],["Тритон Лофт"],["Современный загородный дом"],["La Riva Холл"],["Tau, пространство музыкальных культур"],["Люди учат, центр по аренде офисов и конференц-залов"],["Рождествено, экопарк"],["Navka Arena, ледовая арена"],["В кронах"],["Шелково Дача"],["Гостевой дом"],["Tishina house"],["Герц"],["Ленск"],["DobroDom"],["Першино, вилла"],["PreChistoeHome"],["Molecule"],["Ruza Resort"],["Engoville House"],["Дом на Ленинградской"],["Лисий домик"],["Принарье Home"],["Дом в Карпово"],["Амбарн, барнхаус"],["Афрейм-Барн"],["Malinki House"],["Арендом"],["Vetra.eco.park"],["Family House Rublevo"],["Sh Premium Home, компания по аренде домика для отдыха"],["Тихий угол"],["Nashe_mestechko"],["Коттедж на Тихой"],["Леон"],["Байкал, д. Аксиньино"],["Лисичкин дом"],["Lucky Home Rent"],["Байрес, арт-пространство"],["Эдем"],["Домики в Коломне"],["Мауна Резорт"],["Наше Место"],["Благодача"],["Bazabanya"],["ПаиАкс"],["Scandi Village"],["Гостевой дом"],["Дом в Грин Лаунж"],["Времена года"],["М2, коворкинг"],["У Березы"],["Уютный домик"],["Ernesto Armani"],["Les_dacha"],["Ky_ky. house"],["Babaiha__Barn"],["Sweet Dreams, концертная студия"],["Orfi"],["White house"],["Loft Lodge"],["БерегStyle"],["Сканди куб"],["Треугольный дом"],["Sabai Family"],["Лесной уголок"],["Веранда Angelia Events, загородная площадка"],["Расслабься уже"],["Сегодня Тут"],["Райское гнёздышко"],["Bjørk"],["WineWood Space"],["Терраса"],["Территория отдыха"],["Forest House"],["5Ницца, коттедж"],["Зелёный островок"],["Barn Baza"],["Клёнов, загородный комплекс"],["Мелисса"],["Лисичкин холм, сервис аренды гостевого дома посуточно"],["Уютный дом, г. Истра"],["Батони"],["Ёлки"],["Дом отдыха"],["Black Lake Inn"],["Гостевой дом, г. Руза"],["Home De Relax"],["NutVillage"],["ЗвенДзен, компания"],["GaVi Resorts"],["Chillout Zone"],["DreamHouse"],["Miframe"],["Филин, концертный бар"],["Zen Dacha"],["Barns Village"],["Школа здоровья, ретрит-центр"],["Афрейм дом"],["Якупово"],["Рябина и Синица"],["А-фрейм под сенью леса"],["Barn. House. Chulcovo"],["Усадьба Мячково"],["У Своих, столовая"],["АпартХаус"],["Nordic Cube"],["Весна"],["Дома-нф"],["Релаксель"],["Семейная Дача"],["Crazy Snail Barn"],["Звёздный, загородный комплекс"],["Внуково Ивент Хаус"],["Солнечный Сенеж"],["ДушаДача"],["Flatpoint №483"],["Sabai Family"],["Успенское"],["Bloks, коворкинг"],["Обкомовская дача"],["Ранчо, кемпинг и база семейного отдыха"],["Альфа и Бета"],["Gamma More, музыкальный клуб"],["Глэмпико"],["Хвоя Secret Place"],["Cottage in a pine forest"],["Сценарио, караоке-бар"],["Симфония Холл"],["Шишкин лес"],["Райсеменовский центральный сельский дом культуры"],["Ambarn village"],["Москва, технополис"],["Вёсны"],["Happy in home"],["Дом для отдыха"],["ASnova, музыкальная школа для взрослых и детей"],["Wish home Дубовая роща"],["NeзаGorami"],["Уютные вечера"],["Лесной домик"],["Дом Углом"],["InHome24"],["Салтыковская сказка"],["Домик на Истре"],["Вдохновение леса"],["Lucky Home Rent"],["Shale aframe"],["Глушь, экоферма"],["Мэджик Клаб"],["Компания по почасовой аренде конференц-зала"],["Berloga, иглу-пространство"],["Ягодка-Малинка"],["Гостевой дом"],["Калейдоскоп, гастротеатр"],["Artshalash"],["Мимино"],["Barkwood"],["Вертикаль"],["Компания по аренде загородного дома"],["Домик Хоббита"],["Белая башня"],["Искра-Парк"],["Savras"],["A-Framе, дом с чаном у реки"],["Валенсия"],["Орловский, пункт по прокату спортивного инвентаря и аренде беседок"],["Зеленый пейзаж"],["Золотой Куркозель"],["Царская Усадьба"],["Helios"],["Cat Factory, арт-пространство и лофт"],["Casa Picassa"],["Домики в лесу"],["Банкетсад, ивент-площадка"],["Okovoice Event Hall"],["Эйва-story"],["LOFT HALL"],["Вирест Доме"],["Awa"],["Триумф"],["Connect, технологическая площадка"],["Генацвале, грузинский ресторан"],["Рак Мокрорус, рыболовное хозяйство"],["Тоскана"],["Сфера, компания по аренде площадок для мероприятий"],["А-Домик"],["Дубай"],["Домик у елочки"],["Романтика"],["Банкетный зал"],["Фемели Холидейс"],["WikileaksClub, дом отдыха"],["Брюгге"],["Ковбой"],["Сфера гриля, компания по аренде купольных беседок"],["Тихий уголок"],["Где же ель"],["Асаки, банкет-холл"],["Сила Леса"],["Там, где хорошо, компания по аренде пространств для творческих мероприятий"],["Время расцвета"],["Дача Харашо"],["Море"],["Ёлка"],["Антилопа Гну"],["Sherwood"],["Lada Hotel"],["Глухарь"],["Парус"],["А-фрейм на Оке"],["Art Valley Resort"],["Бегство в Рай"],["Хорс"],["Arbat Hall"],["Helga home"],["Катин клёв"],["Грильдом, компания по аренде беседок"],["Домино"],["Holiday SPA House"],["Nota bene"],["Just Сook, кулинарная студия"],["Павильон №27, центр физкультуры и спорта"],["Персона Аэро, сервис бронирования VIP-залов"],["City beach club, пляжно-развлекательный комплекс"],["Наутилус"],["Тентовик про, компания"],["Elite"],["Грузинка"],["Avero mio на Петровке, итальянский ресторан-бистро"],["Rize Village"],["Добрый дом. Восход"],["Бизнес Техноград, инновационно-образовательный комплекс"],["XRooms, коворкинг и конференц-залы"],["Лесная Резиденция"],["Psycho Place, коворкинг-центр для психологов"],["Улетай, пляж"],["Панорама"],["Is Stroi Rent"],["Компания по аренде коттеджей"],["Компания по прокату шезлонгов и беседок"],["Атмосфера"],["Cozyhut"],["Urss, интеллектуальный центр"],["Старт, бутик отель"],["Идеал"],["Апушка"],["Мы дома-Зеркальный лес"],["Муза"],["Apart Service"],["Event hall"],["Village"],["Николадом"],["Ignatovka House"],["Vibe Resort"],["Тайник"],["Князь Багратион, бутик-отель"],["Kleos Event, пространство для деловых, камерных и арт мероприятий"],["Pushka forest club"],["LaDacha mini"],["Modom Village"],["Пейзаж в лесу, загородный дом"],["Просека"],["Медвежийуголотдых.рф"],["Para Days"],["Пальма"],["IstraHouse"],["ВСК"],["Family House"],["Фэнтези"],["Sabai Family"],["Яламия"],["Гостевой дом"],["Внуково"],["Трошково Хаус"],["HouseVibe"],["Кедр в соснах"],["Ambarn_village"],["A-frame дом"],["Канадский уголок"],["Источник Силы"],["Светлица, свадебная площадка"],["Хвойная Резиденция"],["Кедровый дом"],["Райский уголок"],["Берёза, творческое пространство"],["Лесной Релакс"],["Silva House"],["Voronovo Village"],["Дикие Ели"],["Велюр"],["Светлый Лофт"],["Lugovoe Country, загородный дом с баней и чаном"],["Красная поляна"],["Nur, ресто-чайхана"],["Дом в Коломне"],["Рогозинино Хаус"],["Zvenigorod House"],["Black&White Loft"],["Эстетик"],["Бережки Хаус"],["Ла Делиция"],["Gold&Dance, компания"],["A-East-House"],["Лесной Остров"],["Селах"],["A-East-House Дом Sunny, компания по аренде коттеджей"],["Покровка Лаб"],["Молодёжь Москвы, мультиформатное пространство"],["Молодёжь Москвы, мультиформатное пространство"],["Хайд Форест, частный дом"],["Мусс лофт"],["Comedy 34"],["Пилигрим"],["Мир пара"],["Атмосфера 53"],["Рай Family"],["Компания по сдаче дома с баней в аренду"],["Банкетный зал"],["Семья на даче"],["Сплетни by Anna Asti"],["Романтика"],["Монрепо, коттедж"],["Диско-клуб"],["Дача-ранчо"],["Syeti_net"],["Дом без суеты"],["Семь"],["Mirror"],["Клевер"],["Арендариум"],["Медиа Холл"],["В Заветах"],["Семейный очаг"],["Лес_Озеро_Дом, №20"],["Лис-А-Дом"],["В лесу"],["Пьеро, семейный ресторан"],["Пенаты"],["ПриЛесный домик"],["Уютный Афрейм"],["Wind Houses"],["Sheluha house"],["Sheluha house"],["Кики, ивент-пространство"],["Mistyland"],["Остров Высоты"],["РКС, компания по разработке бизнес-стратегий"],["Мария"],["RL Tech, компания по аренде сценарного оборудования для мероприятий"],["Домик у костра"],["Гостевой дом"],["Дом семейных событий"],["Sheluha house"],["Coco Village"],["Радио"],["Южный Бор"],["Ёлки-Палки"],["Компания по сдаче дома с баней в аренду"],["Олимпиец"],["Дом Леса"],["ПлатфорМа25"],["Дача у реки"],["Тренинг-центр на Пресне"],["Домик в Жостово"],["Уютный дом"],["Amina, коттедж для отдыха"],["Ангария 2"],["Get Loft, площадка для организации мероприятий"],["Бор, площадка для проведения мероприятий"],["ДКС, инженерный амфитеатр"],["Тропа, лесной глэмпинг"],["Брюсов-холл, коммуникативное пространство"],["МузLoft"],["Madison Bistro"],["ДубльдомЛесной"],["Спарта"],["Панорама Лаундж"],["Bloks, коворкинг"],["Bogema, компания по организации праздников"],["Titul Hall, пространство для деловых событий и частных мероприятий"],["Ретро"],["Мясо&Рыба"],["Pro-kvad24, клуб активного отдыха"],["Швили, грузинское бистро"],["Евент.рф"],["Gallery"],["Salon, банкетно-выставочная площадка"],["Дом на Володарке"],["Sunny Home"],["RiverHome"],["Gabo Village"],["Медвежий угол"],["Оптимист"],["247"],["Тише"],["Орловка Хаус"],["House Banner"],["Xl_Home"],["Дачка_project"],["Оазис"],["Н20"],["Цеппелин №5, клуб"],["Zerno_Vaskino"],["Solo"],["98 Сосен"],["Домик в лесу"],["Замок Крёкшино"],["У леса"],["Charming Barn"],["Амиго Хаус"],["Aframe Forest Home"],["ArtiHome"],["Lutsik village"],["Рублево Лаундж"],["OxyPlace"],["Зелёная Лагуна"],["Барнхаус Поле"],["Экодом"],["Сегодня Тут"],["Korni"],["Shishki Wood"],["Шар&Пар"],["Эко-Барн у озера"],["Lucky Home Rent"],["Семейная экоферма"],["Дом отдыха"],["На Чиле, д. Дубечино"],["Sweethomeklin"],["Покровка Вилладж"],["Сосновый дом"],["Dacha. bv"],["Агора Лофт"],["Невский Холл"],["Добрый дом"],["Love Story Catering"],["Зеленая дача, шале"],["Гостевой дом"],["Kozlovo Village"],["Flatpoint №382"],["Добрые Соседи"],["Понтаж, концертно-спортивный клуб"],["Антресоль, пространство развития"],["Clever fox"],["Кевда"],["Юг-Арт"],["Место Гармонии"],["КупельГрад"],["House for wedding, свадебная площадка"],["Пять сокровищ"],["Усадьба"],["Loft Prostranstvo"],["Место"],["La Dacha"],["Метка"],["Булатово Хаус"],["Васильково house"],["Шалет"],["Побег из Москвы"],["Берег Злодейки"],["Форест Вилла"],["Light Bjork"],["Метка"],["Дом любви и творчества"],["Алазани"],["Кубинка"],["Готевой дом"],["Вилла Фореста"],["Шатер в Усадьбе, площадка для проведения праздников"],["Компания по аренде беседок"],["Баня с домом"],["Воронино Фан"],["Брехово Биг Хаус"],["Матрешка, арт-пространство"],["Узоры, компания по аренде коттеджей"],["Моя Мечта"],["Компания по аренде шатров"],["Дом на Лесной Опушке"],["Головлино Вилладж"],["Мелодия Сицилии"],["Сытая столица, сеть столовых, банкетных залов и служба кейтеринга"],["Рябиновый берег"],["Тархановские домики"],["Состояния Лес"],["Вал 5/18, образовательное пространство"],["Uninn, дом экипажей"],["Сказка Востока 1001 ночь"],["Банкетный зал клуба Рупасово"],["Талисман"],["Все свои"],["Ольшаны_Парк"],["Чуаньюй"],["Счастливый лес"],["Компания по аренде домиков и беседок для барбекю"],["Точка возврата"],["Песчаная Бухта, резиденция"],["Воря Клаб"],["Зелёный берег"],["Компания по аренде зала"],["Лосиный остров"],["Дома у озера в Борщево"],["Вдохновение"],["7 Сестёр"],["Sheluha house"],["Берег желаний"],["Ателика Фиеста Парк"],["Российские альпаки"],["Сосновый мыс"],["Виновница, концерт-холл"],["Компания по аренде мангальных беседок"],["Сканди"],["Романтика, вилла"],["Мобистенд, компания"],["Ланчбокс, бистро"],["Экодеревушка, загородный отель"],["Волна"],["Женева, шале"],["Maxi"],["Домик в русском стиле"],["Атмосфера у леса"],["Белкин дом"],["Power Land"],["Мой год"],["Загородный привал"],["Ленкины ёлки"],["Сансет Бич"],["Экопарк Воробьево"],["Панорама лаунж"],["Aura House"],["Пикник-Сити, компания по аренде беседок"],["Малеевка Парк, офис"],["Белкино, загородный дом"],["Антлер, резиденция"],["Sheluha house"],["Альфа, водно-спортивный клуб"],["Афрейм Вертикаль"],["УютХаус"],["Уютный берег"],["Руза Азур"],["ДК Томилино, площадка для событий"],["Кай рай"],["Cottage.Moscow, компания по бронированию коттеджей"],["Dacha"],["Dacha"],["Makvala Park"],["Гарри хаус"],["Брифинг кластер"],["Живописный фест, компания по аренде летней площадки для мероприятий"],["Многофункциональная беседка"],["Альфа, клуб отдыха"],["Игнатово Дом"],["Дом с чаном"],["Усадьба Ельдигино"],["Уютный Берег"],["Светло, компания"],["За гороДом"],["Беседка"],["Домик в Панораме"],["Платформа, концертный клуб"],["A-Frame Bearlogo"],["Love Story Catering"],["Загородный дом"],["Орлово"],["Дуэт"],["Ближняя дача, резиденция"],["Ёжик в тумане"],["Зелёная долина"],["Брюсов-холл, коммуникативное пространство"],["Wild Chill"],["Relax Шале"],["Молоково"],["Дом Абрама"],["Жостово Парк"],["Дом на Смородиновой"],["Капибара, загородный дом"],["Хвоя&Пар"],["Poseidon Club, компания по аренде беседок и домиков у воды"],["Дача Круглино, бутик-глэмпинг"],["Триумф"],["Трюфель"],["Караоке-лофт, г. Москва"],["Восток, чайхана"],["У Причала, веранда"],["АртСпа Шале, дом для аренды"],["Sheluha house"],["Каникуляр"],["Forma"],["Ag, площадка для организации мероприятий"],["Первый Дом"],["7 Суббот"],["Дом у воды"],["Усадьба Полякова"],["Life"],["Вороновское поместье"],["Москонцерт, театр"],["ОкаЛесье"],["Манифест68, коворкинг"],["Окта, культурно-гастрономический кластер"],["Компания по аренде купольных беседок на крыше"],["Монолит Холл"],["ФилинФабрика"],["Лофт дом"],["Дом отдыха"],["Barn Holiday"],["Ломей Студио"],["Лес Пар"],["Шварцвальд"],["Две берёзы"],["The Haven"],["Лесора"],["Беседки Москвы, Пикниковая зона №1"],["Беседки Москвы, Пикниковая зона №7, Пикниковая зона №7"],["Беседки Москвы, Зона для пикника №11, Зона для пикника №11"],["Casa Picassa, компания по аренде лофтов"],["Гостевой дом"],["Сфера"],["Fox House, компания по аренде коттеджей"],["Домик в Якунино"],["Andy Hall"],["АРХИТАЙП"],["Арт-пространство с террасой Cloud Nine"],["Backyard Hall"],["Банкетный зал «Архитектор»"],["Банкетный зал «Accenti»"],["Банкетный зал «Имение»"],["Библиотека Английского клуба"],["Blade Loft"],["Bogema, лофт Frame"],["Chateau Loft"],["Cindy Hall"],["Крым Loft"],["Крым White"],["Cross Hall в LOFT#8"],["Демонстрационный зал ГУМ"],["Дворец спорта «Динамо»"],["Grace Loft"],["Greenwich Hall"],["Happy People, Большой зал"],["Hooks Loft"],["ИскраХолл, Конференц-зал"],["Itten Hall"],["Ивент площадка \"Эфир\""],["Каминный зал особняка Юсуповых"],["Конференц зал «Адмиральский»"],["Конференц-зал на Красном Октябре"],["Конгресс центр Тула"],["Loft Angeles"],["Лофт «Густав Климт»"],["Лофт «Клод Моне»"],["Лофт «Красный Октябрь»"],["Лофт «Малевич»"],["Лофт «Сальвадор Дали»"],["Лофт «Свое Поле»"],["Лофт The Portal"],["Лофт «Ван Гог»"],["Long Hall"],["Люмьер-Холл"],["Мещерский парк"],["Mondrian Loft"],["Montblanc Hall"],["Morrison Loft"],["Московский речной яхт-клуб"],["Олимп Холл, Колонный зал"],["Outloft"],["Площадка «Весна», Красный зал"],["Площадка «Весна», Синий зал"],["Площадка «Весна», Зеленый зал"],["Ratusha Hall"],["Rothschild's Hall"],["Royal Blanc Loft"],["Secret Loft"],["Sky Loft"],["Столовая Английского клуба"],["Town Hall"],["Villa Mr. Pinky"],["Welcome Hall в LOFT#8"],["Wood Hall"],["Яровит Холл"]])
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
