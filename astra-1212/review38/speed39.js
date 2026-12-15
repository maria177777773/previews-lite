/* Load only the contours needed by arriving cards and by the current viewport. */
;(()=>{
 const assets=new URL('../prokat/media/contours39/',document.currentScript.src)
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
