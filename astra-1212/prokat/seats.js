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
 const k=$('.seatDetail').dataset.key,qty=$('.seatDetail #units'),sum=$('#sumSeat'),mainPhoto=$('.mainPhoto img'),frames=$$('.filmstrip .frame')
 const recalc=()=>{
  sum.textContent=qty.validity.valid?price(Number(qty.value)*db[k][1]):''
  $$('[data-act^="batch:"]').forEach(b=>b.classList.toggle('chosen',b.dataset.act==='batch:'+qty.value))
 }
 qty.oninput=recalc
 $('.seatMain').addEventListener('click',e=>{
  const b=e.target.closest('[data-act]')
  if(!b)return
  const [a,v]=b.dataset.act.split(':')
  switch(a){
   case 'less':case 'more':qty.value=Math.min(99999,Math.max(1,Number(qty.value)+(a==='more'?1:-1)));recalc();break
   case 'estimate':case 'batch':qty.value=v;recalc();if(a==='estimate')qty.scrollIntoView({block:'center'});break
   case 'seatBuy':if(qty.reportValidity()){add({[k]:Number(qty.value)});stack(refreshCart)}break
   case 'frame':mainPhoto.src=b.querySelector('img').src;frames.forEach(t=>t.classList.toggle('active',t===b));break
   case 'zoom':stack(()=>show(db[k][0],pic(mainPhoto.src,db[k][0],'zoomPhoto',false),true));break
  }
 })
}
