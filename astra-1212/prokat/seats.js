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
  $('#priceHeading').textContent=ok?q+' шт.'+(est.dataset.terms?'':' в сутки'):'Стоимость'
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
    img.src=b.querySelector('img').src
    $$('.filmstrip .frame').forEach(t=>t.classList.toggle('active',t===b))
    animate();break
   }
   case 'zoom':stack(()=>show(db[k][0],pic(main.querySelector('img').src,db[k][0],'zoomPhoto',false),true));break
  }
 })
 if($('.variants')){
  let sequence=0
  const pages=new Map()
  function getPage(key){
   if(!pages.has(key)){
    const img=new Image()
    img.src=new URL(db[key][3],document.baseURI).href
    const response=fetch(new URL(itemHref(key),document.baseURI)).then(async r=>{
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
    if(push)history.pushState({color:key},'',new URL(itemHref(key),document.baseURI))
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
 let mode=0,n=12
 const qty=()=>$('#units')||$('#quickCount')
 function paint(){
  const root=panel()
  if(!root)return
  const num=$('#count26'),chart=$('.draw26'),choose=$('.apply26')
  num.value=n
  root.querySelectorAll('[data-move]').forEach(b=>b.disabled=+b.dataset.move<0?n<=1:n>=500)
  root.querySelectorAll('[data-mode],[data-count]').forEach(b=>b.setAttribute('aria-pressed',String(b.hasAttribute('data-mode')?+b.dataset.mode===mode:+b.dataset.count===n)))
  const svg=[],gap=1.28
  const seat=(x,y,r=0)=>svg.push('<use href="#chair26" x="'+x+'" y="'+y+'" transform="rotate('+r+' '+x+' '+y+')"/>')
  let width,height,legend
  const table=mode===2,walk=mode===1
  $('.front26').textContent=table?'Вид сверху':walk?'Арка':'Сцена'
  if(table){
   const count=Math.ceil(n/12),cols=Math.ceil(Math.sqrt(count*1.1)),rows=Math.ceil(count/cols)
   width=cols*7.9;height=rows*4.4
   for(let j=0;j<count;j++){
    const m=Math.floor(n/count)+(j<n%count?1:0),x=(j%cols+.5)*7.9,y=(Math.floor(j/cols)+.5)*4.4
    const l=Math.max(2,Math.ceil(m/2))
    svg.push('<rect x="'+(x-l/2)+'" y="'+(y-.68)+'" width="'+l+'" height="1.36" rx=".26" fill="#fff" stroke="#90cfc8" stroke-width=".08"/>')
    for(let i=0;i<m;i++)seat(x+Math.floor(i/2)-(Math.floor((m+(i%2?0:1))/2)-1)/2,y+(i%2?-1.24:1.24),i%2?180:0)
   }
   legend=word(count,'стол','стола','столов')+' · '+(n%count?Math.floor(n/count)+' или ':'по ')+word(Math.ceil(n/count),n%count?'место':'месту','места','мест')
   $('.hint26').textContent='За одним столом до 12 человек, по шесть с длинных сторон. Сверьте длину столов с шириной выбранных стульев.'
  }else{
   let per=n<=3?n:Math.min(walk?24:30,Math.max(4,Math.round(Math.sqrt(n*(walk?1.12:1.52))/2)*2))
   let rows=Math.ceil(n/per),blocks=walk&&n>1?2:Math.ceil(per/10)
   width=per+1+(blocks-1)*gap;height=rows*1.4+.3
   for(let j=0;j<rows;j++){
    const size=Math.min(n-j*per,per)
    for(let i=0;i<size;i++){
     let x=(width-size)/2+i+.5
     if(blocks===2)x+=(i<Math.ceil(size/2)?-gap/2:gap/2)-(size%2)/2
     if(blocks===3)x+=i<Math.round(size/3)?-gap:i>=size-Math.round(size/3)?gap:0
     seat(x,.85+j*1.4)
    }
   }
   const rest=n%per
   legend=word(Math.floor(n/per),'ряд','ряда','рядов')+' по '+per+(rest?' + '+word(rest,'место','места','мест'):'')
   $('.hint26').textContent=walk?'Оставьте проход к арке. Его ширину согласуйте с парой и фотографом.':'Разверните стулья к выступающему. Проверьте с последнего ряда, видны ли сцена и нижний край экрана.'
  }
  chart.setAttribute('viewBox','0 0 '+width+' '+height)
  chart.setAttribute('aria-label',n+' шт. · '+legend)
  chart.innerHTML='<defs><g id="chair26" stroke="#096760" stroke-width=".064"><rect x="-.36" y="-.36" width=".72" height=".65" rx=".14" fill="#71d5c9"/><rect x="-.39" y=".15" width=".78" height=".19" rx=".08" fill="#fff"/></g></defs>'+svg.join('')
  $('.caption26').textContent=legend
  const input=qty(),k=$('.seatDetail')?.dataset.key
  choose.hidden=!input || k==='ps-d1f925e6'
  choose.disabled=!!input&&input.valueAsNumber===n
  choose.textContent=(choose.disabled?'Выбрано ':'Выбрать ')+n+' шт.'+(k&&!quote24(k)?' · от '+price(amountFor24(k,n)):'')
 }
 function reflect(){
  if(!panel())return
  const q=qty()?.valueAsNumber
  if(q>=1&&q<=500&&Number.isInteger(q))n=q
  paint()
 }
 window.fromOrder26=reflect
 const clamp=t=>Math.max(1,Math.min(500,Math.round(t)||1))
 document.addEventListener('click',e=>{
  const b=e.target.closest('.room26 button')
  if(!b)return
  if(b.matches('[data-count]'))n=+b.dataset.count
  if(b.matches('[data-mode]'))mode=+b.dataset.mode
  if(b.matches('[data-move]'))n=clamp(n+Number(b.dataset.move))
  if(b.matches('.apply26')){
   const input=qty()
   input.value=n
   input.dispatchEvent(new Event('input',{bubbles:true}))
   notify('Выбрано '+n+' шт. · Цена пересчитана')
  }
  paint()
 })
 document.addEventListener('input',e=>{
  if(e.target.id==='count26'&&e.target.value!==''){
    n=clamp(e.target.valueAsNumber);paint()
  }
  if(e.target.id==='quickCount')reflect()
 })
 document.addEventListener('focusout',e=>{if(e.target.id==='count26'&&!e.target.value)paint()})
 paint()
 if(location.hash==='#plans22'){
  const plan=$('#plans22')
  if(plan?.matches('details')){plan.open=true;plan.scrollIntoView({block:'center'})}
 }
})()
