document.documentElement.classList.add('app16')
const $=q=>document.querySelector(q),$$=q=>Array.from(document.querySelectorAll(q)),modal=$('dialog'),toast=$('.toast')
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
const getcart=()=>{const c=get('prokat-smeta',[]);return Array.isArray(c)?c.filter(r=>r&&typeof r.id==='string'&&typeof r.name==='string'&&(Number(r.price)>0||quote24(r.id))&&Number.isInteger(r.qty)&&r.qty>0).map(r=>studio[r.id]?{...r,name:db[r.id][0]}:r).map(cartRate21):[]}
const logos=Number(new URLSearchParams(location.search).get('logo')??0)
if(Number.isInteger(logos)&&logos>=0&&logos<=5)$$('.logo img').forEach(im=>im.src='../assets/l'+logos+'.svg')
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
 $('#found').innerHTML=(hits.length?'<div class="matchpacks">'+hits.map(([i,v])=>B('pack:'+i,safe(v[0])+' · '+price(v[6])+' '+I('next'))).join('')+'</div>':'')+word(ids.length,'позиция','позиции','позиций')
 $('#results').innerHTML=ids.slice(0,maxRows).map(k=>product(k)).join('')||'<div class="empty">'+(faves&&!fav.size?'Нажмите сердечко на товаре, и он появится здесь.':'Подходящих позиций нет. Попробуйте другое название или раздел.')+B('all','Весь каталог','soft')+'</div>'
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
 if(!cart.length)return show('Корзина','<div class="empty">Выберите оборудование в каталоге или добавьте готовый набор.'+B('build','Каталог проката','btn ink full')+L('gotovye-nabory/','Готовые наборы','soft full')+'</div>')
 show('Корзина','<div class="cartLines">'+checkoutList()+'</div><div class="receipt19"><div class="total">'+summary24()+' <b>'+(someQuote24()&&!total()?req24:price(total()))+'</b></div><p>'+shipping16(total())+(cart.some(x=>x.brand)?' Печать рассчитаем отдельно.':'')+'</p>'+
 '<div class="finish19">'+B('build',I('add')+'Добавить ещё','btn white')+B('contact','Оформить заказ '+I('arrow'),'btn ink')+'</div></div>'+B('copy',I('copy')+'Скопировать заказ','textLink full'),true)
 modal.classList.add('cart19');renderClear()
}

function orderText(){
 return ['Здравствуйте! Хочу '+(cart.length?'уточнить наличие и стоимость аренды.':'подобрать оборудование для мероприятия.'),eventDate?'Дата: '+fullDate(eventDate):'',nGuests?'Гостей: '+nGuests:'',reasons.find(([s])=>s===mode)?.[1]||'',...cart.map(r=>r.name+(r.brand?' с брендингом':'')+(r.id===whiteBar21?' · '+barEstimate21(r.qty):' × '+r.qty+' = '+price(db[r.id]?amountFor24(r.id,r.qty):r.price*r.qty)+(db[r.id]&&!quote24(r.id)&&!qtyPrice24[r.id]?' за '+unit(r.id):''))+(r.brand?'. Печать отдельно.'+(r.print?' '+r.print:''):'')),cart.length?(someQuote24()?'Стоимость ':'Итого от ')+cartSum24()+'. '+shipping16(total()):'',orderComment].filter(Boolean).join('\n')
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
 case 'cat':if(categories[i])location.assign(new URL(catURL(i),document.baseURI));return
 case 'venues':location.assign(new URL('ploshchadki/',document.baseURI));return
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

 case 'occasion':if(!$('#kits')){location.assign(new URL('?occasion='+k+'#sets',document.baseURI));return}hide();return renderPacks(k,'',true)
 case 'reason':return renderPacks(k)
 case 'match':{
  if(!$('dialog #guests').reportValidity())return
  const slug=$('dialog #occasion').value,g=$('dialog #guests').value
  if(!$('#kits')){location.assign(new URL('?occasion='+slug+'&guests='+encodeURIComponent(g)+'#sets',document.baseURI));return}hide();return renderPacks(slug,g,true)
 }
 case 'pack':return stack(()=>kit(i))
 case 'item':if(Object.hasOwn(db,k))location.assign(new URL(itemHref(k),document.baseURI));return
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
 case 'about':location.assign(new URL('https://prokat-stolitsa.ru/o-kompanii/',document.baseURI));return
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
if(Object.hasOwn(db,requestedItem))location.replace(new URL(itemHref(requestedItem),document.baseURI))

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

