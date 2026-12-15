;(()=>{
const all=s=>[...document.querySelectorAll(s)]
const q=new URLSearchParams(location.search)
const prefs=JSON.parse(localStorage.getItem('psReview34')||'{}')
if(!prefs.button)try{prefs.button=JSON.parse(localStorage.getItem('psReview31')||'{}').button}catch{}
const save=()=>localStorage.setItem('psReview34',JSON.stringify(prefs))
const style=v=>{
 document.body.dataset.scheme=v
 all('[data-look]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.look===v)))
}
if(document.querySelector('#looks')){
 style(q.get('look')||prefs.button||'1')
 for(const b of all('[data-look]'))b.onclick=()=>{
  style(b.dataset.look);prefs.button=b.dataset.look;save()
  const u=new URL(location);u.searchParams.set('look',prefs.button);history.replaceState(history.state,'',u)
 }
}
function refresh(){
 all('[data-cover],#also .service img').forEach(im=>{
  let key=im.dataset.cover||im.closest('.service').querySelector('h3')?.textContent.trim()
  const p=prefs[key]
  if(p&&typeof p==='object'){im.src=p.src;im.alt=p.alt}
 })
}
const picks=all('[data-pick]')
function paint31(){
 for(const b of picks)if(prefs[b.dataset.pick])b.setAttribute('aria-pressed',String(prefs[b.dataset.pick].code===b.dataset.code))
 refresh()
}
for(const b of picks)b.onclick=()=>{
 const im=b.querySelector('img')
 prefs[b.dataset.pick]={src:im.getAttribute('src'),alt:im.alt,code:b.dataset.code}
 save();paint31()
 document.querySelector('#out31').textContent=''
 
}
const cp=document.querySelector('#copy31')
if(cp)cp.onclick=async()=>{
 const txt=(prefs.button?'Кьявари '+('АБВГДЕ'[Number(prefs.button)-1])+', ':'')+picks.filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.pick+' '+b.dataset.code).join(', ')
 document.querySelector('#out31').textContent=txt;setTimeout(()=>{document.querySelector('#out31').textContent='';cp.textContent='Скопировать выбор'},6500)
 try{await navigator.clipboard.writeText(txt);cp.textContent='Выбор скопирован'}catch{document.querySelector('#out31').scrollIntoView({block:'center'})}
}
paint31()
})()
;(()=>{
 for(const i of [48,194,187,191]){
  for(const a of document.querySelectorAll('.scene > [data-act="pack:'+i+'"]')){
   if(!a.parentNode.querySelector('.spot'))a.insertAdjacentHTML('afterend',dots(pins[i],Object.keys(packs[i][7]),true))
  }
 }
})()

;(()=>{
const tabs=[...document.querySelectorAll('.tabs31 a')]
function setTab(){let at=tabs[0]; for(const a of tabs)if(document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top<=145)at=a
for(const a of tabs)a.classList.toggle('active34',at===a)}
if(tabs.length){setTab();addEventListener('scroll',setTab,{passive:true})}
})()
