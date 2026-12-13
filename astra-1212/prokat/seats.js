if($('#seatFilters')){
 const grid=$('.seatGrid'),cards=[...grid.children]
 let selected=0
 function apply(){
  const direction=Number($('#seatSort').value)
  const list=cards.slice().sort((a,b)=>direction*(a.dataset.price-b.dataset.price))
  grid.replaceChildren(...list)
  for(const a of cards)a.hidden=!!selected&&Number(a.dataset.group)!==selected
  $('#seatCount').textContent=cards.filter(a=>!a.hidden).length
 }
 $('#seatFilters').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  selected=Number(b.dataset.act.split(':')[1])
  for(const t of $('#seatFilters').children){t.classList.toggle('on',b===t);t.setAttribute('aria-pressed',String(t===b))}
  apply()
 }
 $('#seatSort').onchange=apply
}
if($('.seatDetail')){
 const stage=$('.seatDetail'),qty=$('#units'),sum=$('#sumSeat'),main=$('.mainPhoto')
 const recalc=()=>{
  const k=stage.dataset.key
  const valid=qty.validity.valid, count=Number(qty.value)
  sum.textContent=valid?price(count*db[k][1]):''
  $('#quoteText').textContent=db[k][0]+(valid?' · '+count+' шт. от '+price(count*db[k][1])+' за сутки':'')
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
   case 'seatBuy':if(qty.reportValidity()){add({[k]:Number(qty.value)});stack(refreshCart)}break
   case 'frame':{
    const img=main.querySelector('img')
    img.className=v==='0'?'cutout':''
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
    const selectors=['.crumbs span','.filmstrip','.measure','.rate','.seatActions .fav','.shareLink','.modelExtras']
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
    document.title=doc.title
    for(const s of ['meta[name="description"]','meta[property="og:title"]','meta[property="og:description"]','meta[property="og:image"]','script[type="application/ld+json"]']){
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
