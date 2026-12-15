if($('#seatFilters')){
 const grid=$('.seatGrid'),cards=[...grid.children],queryState=new URLSearchParams(location.search)
 let selected=queryState.get('for')||'all'
 const controls=$$('#seatFilters button')
 function apply(saveState=false){
  if(!controls.some(b=>b.dataset.filter===selected))selected='all'
  const direction=Number($('#seatSort').value)
  const list=cards.slice().sort((a,b)=>direction*(a.dataset.price-b.dataset.price))
  grid.replaceChildren(...list)
  for(const a of cards)a.hidden=selected!=='all'&&!a.dataset.types.split(' ').includes(selected)
  for(const b of controls){b.classList.toggle('on',b.dataset.filter===selected);b.setAttribute('aria-pressed',String(b.dataset.filter===selected))}
  $('#seatCount').hidden=selected==='all';$('#seatCount').textContent=cards.filter(a=>!a.hidden).length
  if(saveState){
   const u=new URL(location.href)
   if(selected==='all')u.searchParams.delete('for');else u.searchParams.set('for',selected)
   if(direction)u.searchParams.set('sort',direction);else u.searchParams.delete('sort')
   history.replaceState(null,'',u)
  }
 }
 if(['1','-1'].includes(queryState.get('sort')))$('#seatSort').value=queryState.get('sort')
 $('#seatFilters').onclick=e=>{const b=e.target.closest('button[data-filter]');if(!b)return;selected=b.dataset.filter;apply(true)}
 $('#seatSort').onchange=()=>apply(true)
 apply()
}


if($('#quickCount')){
 const input=$('#quickCount'),est=$('#seatRates'),compare=$('.compareSeats'),grid=$('#priceGrid'),rows=$$('#priceGrid tbody tr')
 grid.hidden=true
 function recalcEstimate(){window.fromOrder26?.();
  const q=input.valueAsNumber,ok=input.validity.valid
  $('#estimateLabel').textContent=ok?'За '+(est.dataset.terms?q+' шт.':word(q,'стул','стула','стульев')):'Введите количество'
  $('#estimateValue').textContent=ok?'от '+price(q*unitRate21(rows[0].dataset.model,q)):'…'
  grid.classList.toggle('single31',ok&&q===1)
  $('#priceHeading').textContent=ok?'Итого за '+q+' шт.'+(est.dataset.terms?'':' в сутки'):'Стоимость'
  for(const row of rows){const key=row.dataset.model,rate=unitRate21(key,q);if(key===whiteBar21)row.querySelector('td').firstChild.textContent=ok?'от '+price(rate):'…';row.querySelector('.rowTotal').textContent=ok?quote24(key)?req24:'от '+price(amountFor24(key,q)):'…'}
  est.querySelector('[data-act="costStep:-1"]').disabled=ok&&q<=1
  est.querySelector('[data-act="costStep:1"]').disabled=ok&&q>=Number(input.max)
 }
 input.addEventListener('input',recalcEstimate)
 compare.onclick=()=>{
  grid.hidden=!grid.hidden
  compare.setAttribute('aria-expanded',String(!grid.hidden))
  compare.innerHTML=(grid.hidden?'Сравнить цены':'Скрыть цены')+' '+I('down')
 }
 est.addEventListener('click',e=>{
  const b=e.target.closest('button[data-act]')
  if(!b)return
  const [action,value]=b.dataset.act.split(':')
  if(action==='costStep'){
   input.value=Math.min(Number(input.max),Math.max(1,(Number(input.value)||0)+Number(value)))
   recalcEstimate()
  }
  if(action==='chooseSeat'&&input.reportValidity()){add({[value]:input.valueAsNumber});notify('Добавлено '+input.value+' шт. · В корзине '+cartSum24())}
 })
 recalcEstimate()
 if(location.hash==='#seatRates')compare.click()
}

if($('.seatDetail')){
 const stage=$('.seatDetail'),qty=$('#units'),sum=$('#sumSeat'),main=$('.mainPhoto')
 const recalc=()=>{
  const k=stage.dataset.key
  window.fromOrder26?.();const valid=qty.validity.valid, count=Number(qty.value)
  const rate=unitRate21(k,count)
  if(k===whiteBar21)stage.querySelector('.rate strong').textContent=valid?'от '+price(rate):'…'
  sum.textContent=valid?price(amountFor24(k,count)):''
  $('#quoteText').textContent=k===whiteBar21&&valid?db[k][0]+extra18(k)+' · '+barEstimate21(count):db[k][0]+(valid?' · '+askText24(k,count)+extra18(k):'')
  $$('[data-act^="batch:"]').forEach(b=>b.classList.toggle('chosen',b.dataset.act==='batch:'+qty.value))
 }
 qty.oninput=recalc
 recalc()
 const animate=()=>{if(!matchMedia('(prefers-reduced-motion: reduce)').matches) main.querySelector('img').animate([{opacity:.32},{opacity:1}],{duration:190,easing:'ease-out'})}
 $('.seatMain').addEventListener('click',e=>{
  const b=e.target.closest('[data-act]')
  if(!b)return
  const [a,v]=b.dataset.act.split(':'),k=stage.dataset.key
  switch(a){
   case 'less':case 'more':qty.value=Math.min(99999,Math.max(1,Number(qty.value)+(a==='more'?1:-1)));recalc();break
   case 'batch':qty.value=v;recalc();break
   case 'seatBuy':if(qty.reportValidity()){add({[k]:Number(qty.value)});notify('Добавлено '+qty.value+' шт. · В корзине '+cartSum24())}break
   case 'frame':{
    const img=main.querySelector('img')
    img.className=v==='0'&&seatPage(k)?'cutout':''
    if(ph18[k]){
     img.className=v==='0'?'ph18 '+k:'scene18'
     img.alt=v==='0'?db[k][0]:b.querySelector('img').alt
     const caption=main.querySelector('.tag18')
     caption.hidden=v!=='1'||ph18[k][2]==='exact'
     caption.textContent=b.getAttribute('aria-label')
    }
    img.alt=b.querySelector('img').alt;img.src=b.querySelector('img').src
    $$('.filmstrip .frame').forEach(t=>t.classList.toggle('active',t===b))
    animate();break
   }
   case 'zoom':stack(()=>show(db[k][0],pic(main.querySelector('img').src,main.querySelector('img').alt,'zoomPhoto',false),true));break
  }
 })
 if($('.variants')){
  let sequence=0
  const pages=new Map()
  function getPage(key){
   if(!pages.has(key)){
    const img=new Image()
    img.src=new URL(db[key][3],document.baseURI).href
    const response=fetch(new URL(document.querySelector('[data-color="'+key+'"]').href)).then(async r=>{
     if(!r.ok)throw Error('variant')
     const doc=new DOMParser().parseFromString(await r.text(),'text/html')
     if(doc.querySelector('.seatDetail')?.dataset.key!==key)throw Error('version')
     return doc
    })
    pages.set(key,Promise.all([response,img.decode()]).then(([doc])=>doc).catch(err=>{pages.delete(key);throw err}))
   }
   return pages.get(key)
  }
  async function switchTo(key,push=true){
   const ticket=++sequence
   stage.removeAttribute('aria-busy')
   if(key===stage.dataset.key)return
   stage.setAttribute('aria-busy','true')
   try{
    const doc=await getPage(key)
    if(sequence!==ticket)return
    const pick=s=>doc.querySelector(s)
    const selectors=['.crumbs span','.filmstrip','.measure','.rate','.seatActions .fav','.shareLink','.modelExtras','.seatIntro','.seatInfo h1']
    const nodes=selectors.map(s=>[$(s),pick(s)])
    if(nodes.some(([a,b])=>!a||!b))throw Error('missing')
    const img=main.querySelector('img'),next=pick('.mainPhoto img')
    img.style.cssText=next.style.cssText
    img.className='cutout';img.alt=next.alt;img.src=next.getAttribute('src')
    for(const [a,b] of nodes)a.replaceWith(b.cloneNode(true))
    for(const a of $$('.variants a')){
     const selected=a.dataset.color===key
     a.classList.toggle('active',selected)
     if(selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
    }
    stage.dataset.key=key
    $('.barKit20').dispatchEvent(new CustomEvent('color22',{detail:pick('.barKit20 [data-bar-item]')}))
    document.title=doc.title
    for(const s of ['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]','meta[property="og:image"]','link[rel="canonical"]','meta[property="og:url"]','script[type="application/ld+json"]']){
     if($(s)&&pick(s))$(s).replaceWith(pick(s).cloneNode(true))
    }
    if(push)history.pushState({color:key},'',new URL(document.querySelector('[data-color="'+key+'"]').href))
    $('.bottom a:last-child').href=location.pathname+'#top'
    recalc();sync();animate()
   }catch(error){
    if(ticket===sequence){
     if(!push)history.replaceState(null,'',new URL(itemHref(stage.dataset.key),document.baseURI))
     notify('Не удалось загрузить цвет. Попробуйте ещё раз.')
    }
   }finally{if(ticket===sequence)stage.removeAttribute('aria-busy')}
  }
  $('.variants').addEventListener('click',e=>{
   const a=e.target.closest('a[data-color]')
   if(!a||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey)return
   e.preventDefault();switchTo(a.dataset.color)
  })
  window.addEventListener('popstate',()=>{
   const a=$$('.variants a').find(a=>new URL(a.href).pathname===location.pathname)
   if(a)switchTo(a.dataset.color,false)
  })
  const warm=()=>Object.keys(chairTypes).forEach(k=>{if(k!==stage.dataset.key)getPage(k).catch(()=>{})})
  if(!navigator.connection?.saveData)window.addEventListener('load',warm,{once:true})
 }
}

;(()=>{
 if (!document.querySelector('.seatDetail')) return
 function showPart25(){
  const target=/^#(photo|faq)-([1-9]\d?)$/.exec(location.hash)
  if(!target)return
  const i=Number(target[2])-1
  const isPhoto=target[1]==='photo'
  const part=document.querySelectorAll(isPhoto?'.seatDetail .filmstrip .frame':'#questions details')[i]
  if(!part)return
  if(isPhoto)part.click()
  else part.open=false
  requestAnimationFrame(()=>{(isPhoto?part.closest('.album'):part).scrollIntoView({block:'center',behavior:'instant'})})
 }
 window.addEventListener('hashchange',showPart25)
 showPart25()
})()

;(()=>{
 function receipt(){
  const target=$('.seatActions [data-act="seatBuy"]')
  if(!target)return
  const k=$('.seatDetail').dataset.key, row=cart.find(x=>x.id===canonicalKey(k))
  let bar=$('#line26')
  if(!bar){
    bar=document.createElement('div')
    bar.id='line26'
    bar.innerHTML='<span role="status"></span><button type="button" data-act="cart">Открыть корзину '+I('arrow')+'</button>'
    target.parentNode.after(bar)
  }
  bar.hidden=!row
  bar.querySelector('span').textContent=row?'В корзине '+row.qty+' шт. · '+(quote24(row.id)?req24:'от '+price(amountFor24(row.id,row.qty))):''
 }
 window.refreshBag26=receipt
 receipt()
 const panel=()=>document.querySelector('.room26')
 if(!panel())return
 const only=panel().hasAttribute('data-tables'),qty=()=>$('#units')||$('#quickCount')
 let mode=2,n=1,manual=8,columns=0
 const word=(v,a,b,c)=>v+' '+(v%100>=11&&v%100<=14?c:v%10===1?a:v%10>=2&&v%10<=4?b:c)
 const countTables=x=>word(x,'стол','стола','столов')
 const countSeats=x=>word(x,'стул','стула','стульев')
 const maxSeats=()=>manual||(n<=24?6:n<=80?8:12)
 const needed=()=>only?Math.ceil(n/maxSeats()):n
 const clamp=t=>Math.max(1,Math.min(1000,Math.round(t)||1))
 function paint(){
  const root=panel(),num=$('#count26'),chart=$('.draw26'),choose=$('.apply26')
  if(document.activeElement!==num||num.value!=='')num.value=n
  root.querySelectorAll('[data-move]').forEach(b=>b.disabled=+b.dataset.move<0?n<=1:n>=500)
  const table=mode===2,walk=mode===1,cap=maxSeats(),set=Math.ceil(n/cap)
  $('.capacity27').hidden=!table
  $('.columns27').hidden=table
  root.querySelectorAll('[data-mode],[data-count],[data-cap],[data-col]').forEach(b=>{
   const d=b.dataset
   b.setAttribute('aria-pressed',String('mode'in d?+d.mode===mode:'count'in d?+d.count===n:'col'in d?+d.col===columns:+d.cap===manual))
  })
  const svg=[],gap=1.6
  const seat=(x,y,r=0)=>svg.push('<use href="#chair26" x="'+x+'" y="'+y+'" transform="rotate('+r+' '+x+' '+y+')"/>')
  let width,height,legend,hint
  const front=$('.front26')
  front.dataset.scene=mode
  front.textContent=table?'Круглые столы':walk?'Арка':'Сцена'
  if(table){
   const cols=Math.min(set,Math.round(Math.sqrt(set*1.35))),rows=Math.ceil(set/cols)
   const seats=Math.floor(n/set),extra=n%set,dist=cap===6?1.36:cap===8?1.65:2.17
   const ww=dist*2+2.35,hh=ww-.25
   width=cols*ww;height=rows*hh
   const precision=set>24?1.1:.88
   for(let j=0;j<set;j++){
    const m=seats+(j<extra?1:0),row=Math.floor(j/cols),last=Math.min(cols,set-row*cols)
    const x=(j%cols+.5+(cols-last)/2)*ww,y=(row+.5)*hh
    svg.push('<circle cx="'+x+'" cy="'+y+'" r="'+(dist-.51)+'" fill="#dbf6f2" stroke="#90d5cd" stroke-width=".046"/><text transform="translate('+x+' '+y+') scale('+(precision/16)+')" text-anchor="middle" dy=".35em" font-size="16" font-weight="650" fill="#0b665e">'+m+'</text>')
    for(let i=0;i<m;i++){
     const a=i*2*Math.PI/m
     if(set<=24){
      const px=x+Math.sin(a)*(dist-.76),py=y-Math.cos(a)*(dist-.76)
      svg.push('<g transform="translate('+px+' '+py+') rotate('+(i*360/m)+')"><circle r=".17" fill="#fff" stroke="#90c8c6" stroke-width=".025"/><circle r=".107" fill="#f3fafa" stroke="#bfdeda" stroke-width=".02"/><path d="M.23 -.11v.22M-.23 -.11v.22" stroke="#659c99" stroke-width=".026" stroke-linecap="round"/></g>')
     }
     seat(x+Math.sin(a)*dist,y-Math.cos(a)*dist,180+i*360/m)
    }
   }
   legend=countTables(set)+' · '+countSeats(n)
   const lines=extra?countTables(extra)+' по '+(seats+1)+' и '+countTables(set-extra)+' по '+seats:countTables(set)+' по '+seats
   $('.split27').textContent=lines+' '+(extra?'чел.':(seats===1?'гостю':seats<=4?'гостя':'гостей'))
   const max=Math.ceil(n/set)
   hint='За столом диаметром 180 см на одного гостя приходится около '+Math.floor(180*Math.PI/max)+' см по краю. '+(max>10?'Это плотная посадка. Для широких стульев или объёмной сервировки выберите 8 мест.':max<5?'Для небольшой компании можно выбрать стол меньшего диаметра.':'Сравните это расстояние с шириной стула, включая подлокотники.')
  }else{
   const per=Math.min(n,columns||Math.min(walk?24:30,Math.max(4,Math.round(Math.sqrt(n*(walk?1.12:1.52))/2)*2)))
   const rows=Math.ceil(n/per),blocks=walk&&n>1?2:Math.ceil(per/10)
   width=per+1+(blocks-1)*gap;height=rows*1.45+.35
   if(walk&&blocks===2){
    svg.push('<rect x="'+(width/2-.6)+'" y=".05" width="1.2" height="'+(height-.1)+'" rx=".15" fill="#fee6e3"/><path d="M'+(width/2)+' '+(height-.5)+'V.5m-.17.23.17-.23.17.23" stroke="#ce8783" stroke-width=".045" fill="none" stroke-dasharray=".13 .08"/>')
   }
   for(let j=0;j<rows;j++){
    const size=Math.min(n-j*per,per)
    for(let i=0;i<size;i++){
     let x=(width-size)/2+i+.5
     if(blocks===2)x+=(i<Math.ceil(size/2)?-gap/2:gap/2)-(size%2)/2
     if(blocks===3)x+=i<Math.round(size/3)?-gap:i>=size-Math.round(size/3)?gap:0
     seat(x,.85+j*1.45)
    }
   }
   const rest=n%per
   legend=word(rows,'ряд','ряда','рядов')+' · '+countSeats(n)
   $('.split27').textContent=word(Math.floor(n/per),'ряд','ряда','рядов')+' по '+per+(rest?' и последний ряд на '+word(rest,'место','места','мест'):'')
   hint=walk?'Оставьте центральный проход свободным. Сверьте его ширину с площадкой и проверьте, где будет стоять фотограф.':'Проверьте с последнего ряда, видны ли сцена и нижний край экрана. Оставьте свободными проходы к выходам.'
  }
  $('.hint26').textContent=hint
  chart.setAttribute('viewBox','0 0 '+width+' '+height)
  chart.setAttribute('aria-label',legend+'. '+$('.split27').textContent)
  chart.innerHTML='<defs><g id="chair26" stroke="#166669" stroke-width=".036"><rect x="-.37" y="-.34" width=".74" height=".76" rx=".16" fill="#bdd8da" stroke="none"/><rect x="-.34" y="-.39" width=".68" height=".68" rx=".16" fill="#50bcb9"/><rect x="-.26" y="-.31" width=".52" height=".49" rx=".12" fill="#8ed9d1" stroke="none"/><path d="M-.39 .12 Q0 .25 .39 .12 V.32 Q0 .48 -.39 .32Z" fill="#fff"/></g></defs>'+svg.join('')
  $('.caption26').textContent=legend
  const input=qty(),k=$('.seatDetail')?.dataset.key,amount=needed()
  choose.hidden=!input || k==='ps-d1f925e6'
  choose.disabled=!!input&&input.valueAsNumber===amount
  choose.textContent=(choose.disabled?'Выбрано ':'Выбрать ')+amount+' шт.'+(k&&!quote24(k)?' · от '+price(amountFor24(k,amount)):'')
  const link=$('.related27')
  link.hidden=!table
  if(table){
   const key=only?'ps-197d9873':'ps-874676d2'
   link.textContent=(only?'Стулья Кьявари, '+n:'Столы Ø 180 см, '+set)+' шт. от '+price(amountFor24(key,only?n:set))+' ↗'
   link.href=(only?'katalog/stulya/chiavari-mahogany/':'katalog/stoly/banketnyy-stol-180-sm/')+'?v=27&guests='+n+'&cap='+manual+'#plans22'
  }
 }
 function reflect(){
  if(!only){
   const q=qty()?.valueAsNumber
   if(Number.isInteger(q)&&q>=1&&q<=1000)n=q
  }
  paint()
 }
 window.fromOrder26=reflect; window.plan31=v=>{manual=v;reflect()}
 document.addEventListener('click',e=>{
  const b=e.target.closest('.room26 button')
  if(!b)return
  const d=b.dataset
  if('count'in d)n=+d.count
  if('mode'in d)mode=+d.mode
  if('cap'in d)manual=+d.cap
  if('col'in d)columns=+d.col
  if('move'in d)n=clamp(n+Number(d.move))
  if(b.matches('.apply26')){
   const input=qty()
   window.size31?.(maxSeats());input.value=needed()
   input.dispatchEvent(new Event('input',{bubbles:true}))
   notify('Выбрано '+needed()+' шт. · Цена пересчитана')
  }
  paint()
 })
 document.addEventListener('input',e=>{
  if(e.target.id==='count26'&&e.target.value!==''){n=clamp(e.target.valueAsNumber);paint()}
  if(e.target.id==='quickCount')reflect()
 })
 document.addEventListener('focusout',e=>{if(e.target.id==='count26')$('#count26').value=n})
 const init=new URLSearchParams(location.search)
 if(init.get('guests'))n=clamp(+init.get('guests'))
 if([6,8,12].includes(+init.get('cap')))manual=+init.get('cap')
 paint()
 if(location.hash==='#plans22'){
  const plan=$('#plans22')
  if(plan?.matches('details'))plan.open=true
  plan?.scrollIntoView({block:'center'})
 }
})()
