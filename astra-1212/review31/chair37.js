;(()=>{
const ship=window.ship36,chair=!!$('#units'),addr=$('#addr23'),hint=$('#hint23'),mark=$('#mark23'),km=$('#km23'),map=$('#map23')
const truck='<svg viewBox="0 0 94 52" aria-hidden="true"><rect width="57" height="33" x="3" y="5" rx="4" fill="currentColor"/><path d="M63 11h14l13 17v12H62Z" fill="currentColor"/><path d="M67 15h8l8 11H67ZM3 38h88v5H3z" fill="#222538"/><path d="M23 15h17v14H23z" fill="white"/><path d="M31 15v6" stroke="currentColor" stroke-width="3"/>'+[18,73].map(x=>'<g class="tyre33"><circle cx="'+x+'" cy="43" r="8" fill="#222538"/><circle cx="'+x+'" cy="43" r="4" fill="white"/><path d="M'+(x-3)+' 43h6" stroke="#616987" stroke-width="2"/></g>').join('')+'</svg>'
if(chair){
 const input=$('#count36')
 input.oninput=()=>{
  $('#units').value=input.value
  $('#units').dispatchEvent(new Event('input',{bubbles:true}))
 }
 $('#van33').innerHTML=truck
 window.move36=cost=>{
  $('#ride36').style.setProperty('--pos33',Math.min(1,cost/350000))
  $('#ride36').classList.toggle('free33',cost>=350000)
 }
 ship.render()
 for(const b of $$('[data-more36]'))b.onclick=()=>{
  if(!$('#units').reportValidity())return
  const n=+$('#units').value,key=b.dataset.more36
  if(db[key]){
   add({[key]:n})
   notify('Подушки в корзине · '+n+' шт.')
  }else window.offer36({items:{[$('.seatDetail').dataset.key]:n},note:key+' · стоимость по запросу'})
 }
}
if(chair){
 const kit=$('#example'),buttons=$$('#example [data-kit37]'),mask=[[true,false,false],[false,true,true],[true,true,true]]
 function prices(){
  const rows=$$('#example [data-bar-item]'),n=$('#units').valueAsNumber
  buttons.forEach((b,i)=>{
   const same=rows.slice(1).every((el,j)=>el.querySelector('[type=checkbox]').checked===mask[i][j])
   b.setAttribute('aria-pressed',String(same))
   const valid=rows.every((el,j)=>j&&!mask[i][j-1]||el.querySelector('[type=number]').valueAsNumber>0)
   const sum=valid?rows.reduce((v,el,j)=>v+(j&&!mask[i][j-1]?0:amountFor24(el.dataset.barItem,el.querySelector('[type=number]').valueAsNumber)),0):0
   b.querySelector('small').textContent=valid&&n>0?'от '+price(sum)+' в сутки':'Укажите количество'
  })
 }
 buttons.forEach((b,i)=>b.onclick=()=>{
  const checks=$$('#example [type=checkbox]')
  checks.forEach((el,j)=>el.checked=mask[i][j])
  checks[0].dispatchEvent(new Event('input',{bubbles:true}))
 })
 window.refresh37=prices
 prices()
}

const guide=$('.guide20')
if(guide){
 const controls=$$('.seatDetail .checkout19,#example,.opts36,.batch22,#order,.room26 .panel26')
 let frame
 function protect(){
  if(frame)return
  frame=requestAnimationFrame(()=>{
   const b=guide.getBoundingClientRect()
   guide.classList.toggle('protect36',controls.some(o=>{const r=o.getBoundingClientRect();return b.left<r.right+8&&b.top<r.bottom+8&&b.bottom>r.top-8}))
   frame=0
  })
 }
 window.addEventListener('resize',protect);window.addEventListener('scroll',protect,{passive:true});protect()
}
const zooms=[.8,1,1.3,1.75,2.4,3.2]
let zoom=1,dx=0,dy=0,start=null
const buttons=$$('#zoom36 button')
let zoomAnchor=null
function scale(idx){
 zoom=Math.max(0,Math.min(zooms.length-1,idx))
 const z=zooms[zoom],stop=(v,s)=>Math.max(-s,Math.min(s,v))
 dx=stop(dx,Math.max(0,(z-1)*map.clientWidth/2));dy=stop(dy,Math.max(0,(z-1)*map.clientHeight/2))
 map.style.transform='translate('+dx+'px,'+dy+'px) scale('+z+')'
 buttons[0].disabled=zoom===zooms.length-1;buttons[1].disabled=zoom===0
 map.style.touchAction=zoom>1?'none':'pan-y'
}
buttons.forEach((b,i)=>b.onclick=()=>{
 const next=i===2?1:Math.max(0,Math.min(zooms.length-1,zoom+(i?-1:1)))
 if(zoomAnchor&&next>1){
  const [x,y]=zoomAnchor,m=Math.max(map.clientWidth/640,map.clientHeight/1216)*zooms[next]
  dx=(320-x)*m;dy=(268-y)*m
 }
 scale(next)
})
scale(1)
map.addEventListener('pointerdown',e=>{start=zoom>1?[e.clientX,e.clientY,dx,dy]:null})
map.addEventListener('pointermove',e=>{
 if(!start||!e.buttons)return
 const x=e.clientX-start[0],y=e.clientY-start[1]
 if(Math.hypot(x,y)>6||start.drag){
  map.setPointerCapture(e.pointerId);zoomAnchor=null;start.drag=true;dx=start[2]+x;dy=start[3]+y;scale(zoom)
 }
})
map.addEventListener('click',e=>{
 if(start?.drag){e.stopImmediatePropagation();start=null;return}
 if(selected){addr.value='';selected=null}
 const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
 zoomAnchor=[pt.x,pt.y]
},true)
const {norm:clean,index,distance,label}=window.places37
const nh=window.venues36.find(r=>/^Нахабино,/i.test(r[1]))
const lookup=index([['Нахабино','Московская область',...nh.slice(2,5)],...Array.from($('#townList23').options,x=>[x.value,'Город или район',...x.dataset.p.split(',').map(Number)]),...window.venues36])
const host=addr.parentElement
host.classList.add('venue36')
host.insertAdjacentHTML('afterend','<div class="select36"><div id="results36" role="listbox" aria-label="Площадки и адреса" hidden></div></div>')
const results=$('#results36')
addr.setAttribute('role','combobox');addr.setAttribute('aria-autocomplete','list');addr.setAttribute('aria-controls','results36')
let selected=null,active=-1,matches=[]
function close(){
 results.hidden=true;active=-1;addr.setAttribute('aria-expanded','false');addr.removeAttribute('aria-activedescendant')
}
close()
function apply(r){
 const [title,place,x,y,dist]=r
 addr.value=place==='Город или район'||title==='Нахабино'?title:title+', '+place
 selected=addr.value;close();scale(1);zoomAnchor=x==null?null:[x,y]
 if(x==null||y==null){
  km.value='';mark.style.display='none';ship.approx(false);ship.zone(false);ship.unknown(true);hint.textContent=place+' · Уточните зону и укажите километраж за МКАД.'
  return
 }
 ship.locate(x,y)
 if(dist!=null){
  km.value=dist||'';ship.approx(!!dist&&r[7]!=='route');ship.zone(!!dist)
  hint.textContent=(place==='Город или район'?'':place+' · ')+distance(r)+(dist?' Можно изменить километраж.':'')
 }
 if(x<0||x>640||y< -340||y>876){mark.style.display='none';hint.textContent+=' Точка за пределами карты.'}
 else if(x<60||x>580)scale(0)
}
function search(){
 const term=addr.value.trim(),s=clean(term)
 if(!s.length||term===selected)return close()
 matches=lookup(term)
 if(!matches.length){results.replaceChildren();hint.textContent='Укажите адрес вручную и выберите зону доставки.';return close()}
 results.innerHTML=matches.map((r,i)=>'<button role="option" aria-selected="false" type="button" id="v36-'+i+'" data-i="'+i+'">'+safe(label(r))+'<small>'+safe(r[1])+(r[4]==null&&r[2]!=null?'':' · '+safe(distance(r)))+'</small></button>').join('')
 active=-1;results.hidden=false;results.scrollTop=0;addr.setAttribute('aria-expanded','true')
}
results.onmousedown=e=>e.preventDefault()
results.onclick=e=>{const b=e.target.closest('button');if(b)apply(matches[b.dataset.i])}
addr.addEventListener('input',()=>{
 if(selected&&addr.value!==selected){
  zoomAnchor=null
  selected=null;km.value='';mark.style.display='none';ship.approx(false);ship.zone(false)
 }
 if(!termIsTown()&&addr.value!==selected)ship.unknown(!!addr.value.trim())
 search()
})
function termIsTown(){return Array.from($('#townList23').options).some(x=>clean(x.value)===clean(addr.value))}
addr.addEventListener('focus',search)
addr.addEventListener('keydown',e=>{
 if(results.hidden)return
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close()}
 if(e.key==='Enter'){e.preventDefault();apply(matches[Math.max(0,active)])}
 if(['ArrowDown','ArrowUp'].includes(e.key)){
  e.preventDefault();active=active<0?(e.key==='ArrowDown'?0:matches.length-1):(active+(e.key==='ArrowDown'?1:-1)+matches.length)%matches.length
  Array.from(results.children).forEach((el,i)=>el.setAttribute('aria-selected',String(i===active)))
  const b=results.children[active];addr.setAttribute('aria-activedescendant',b.id)
  if(b.offsetTop<results.scrollTop)results.scrollTop=b.offsetTop
  else if(b.offsetTop+b.offsetHeight>results.scrollTop+results.clientHeight)results.scrollTop=b.offsetTop+b.offsetHeight-results.clientHeight
 }
})
document.addEventListener('pointerdown',e=>{
 if(e.target===addr||results.contains(e.target)||results.hidden)return
 if(matches.length&&clean(addr.value)===clean(matches[0][0]))apply(matches[0])
 close()
},true)
addr.onkeydown=e=>{if(e.key==='Tab'&&!results.hidden){if(clean(addr.value)===clean(matches[0][0]))apply(matches[0]);close()}}
const card=([id,q])=>{
 if(!db[id])return ''
 return '<article><img src="'+safe(db[id][3])+'" alt=""><div><b>'+safe(db[id][0])+'</b><small>'+q+' шт. × '+price(unitRate21(id,q))+'</small></div><strong>'+price(amountFor24(id,q))+'</strong></article>'
}
window.offer36=({delivery,items={},cost,far,estimated,note=''})=>{
 const address=addr.value.trim(),vehicle=$('#vehicle23').selectedOptions[0].textContent,fee=$('#sum23').textContent
 const route=ship.info().uncertain?'Зона и расстояние требуют уточнения':(far?'За МКАД · '+km.value+' км'+(estimated?' по прямой':''):'В пределах МКАД')
 const priceNum=fee==='Бесплатно'?0:/₽/.test(fee)?Number(fee.replace(/\D/g,'')):null
 let text=Object.entries(items).map(card).join('')
 if(!delivery&&cost)text+='<div class="total36">Аренда без доставки <b>от '+price(cost)+'</b></div>'
 if(!text&&delivery)text='<article><div><b>Сумма аренды</b><small>'+(cost?'Для расчёта доставки':'Состав заказа уточним')+'</small></div><strong>'+(cost?price(cost):'По запросу')+'</strong></article>'
 if(note)text+='<article><div><b>Ваш запрос</b><small>'+safe(note)+'</small></div></article>'
 if(delivery)text+='<article class="shipping36"><i>'+truck+'</i><div><b>Доставка · '+safe(vehicle)+'</b><small>'+safe(address||'Адрес уточним')+'<br>'+safe(route)+'</small></div><strong>'+safe(fee)+'</strong></article>'+(cost?'<div class="total36">Итого за сутки с доставкой <b>'+(priceNum===null?'По запросу':'от '+price(cost+priceNum))+'</b></div>':'')+'<button id="edit36" type="button">Изменить расчёт</button>'
 const policy=$('#order .legal a').href
 show(delivery?'Подтвердить стоимость':'Связаться с менеджером','<div class="review36"><div class="lines36">'+text+'</div><form id="manager36"><h3>Как с вами связаться?</h3><label>Имя<input name="client" placeholder="Как вас зовут?"></label><label>Телефон<input type="tel" autocomplete="tel" inputmode="tel" name="phone" placeholder="+7 (___) ___-__-__" required maxlength="22"></label><label class="agree36"><input type="checkbox" name="consent" required checked><span>Даю согласие на <a href="'+safe(policy)+'" target="_blank" rel="noopener">обработку данных</a></span></label><button class="btn red" type="submit">Запросить подтверждение</button><small role="status">Превью. Данные не отправляются.</small></form></div>',true)
 modal.classList.add('pop36')
 if(delivery)$('#edit36').onclick=()=>{
  hide()
  if(chair){$('#ship34').showModal();$('#ship34').scrollTop=0}
  else addr.focus({preventScroll:true})
 }
 const f=$('#manager36'),phone=f.elements.phone
 phone.oninput=()=>phone.setCustomValidity('')
 f.onsubmit=e=>{
  e.preventDefault()
  const n=phone.value.replace(/\D/g,'')
  if(n.length<10||n.length>15||/[^0-9 ()+.\-]/.test(phone.value)){phone.setCustomValidity('Проверьте номер телефона');phone.reportValidity();return}
  f.innerHTML='<h3>Заявка собрана</h3><p>Это демонстрация. Данные остались в браузере.</p><button class="btn ink" type="button">Закрыть</button>'
  f.querySelector('button').onclick=hide
 }
}
document.addEventListener('submit',e=>{
 if(!e.target.matches('.quickForm'))return
 e.preventDefault();e.stopImmediatePropagation()
 const f=e.target
 if(f.reportValidity())window.offer36({items:chair?{[$('.seatDetail').dataset.key]:Number($('#units').value)}:{},note:chair?'Скидка 5% при заказе через форму':'Подбор оборудования и доставка'})
 const m=$('#manager36')
 if(m)for(const k of ['client','phone','consent']){if(k==='consent')m.elements[k].checked=f.elements[k].checked;else m.elements[k].value=f.elements[k].value}
},true)
document.addEventListener('click',e=>{
 if(e.target.closest('.quickForm .channel')){e.preventDefault();e.stopImmediatePropagation();notify('Превью. Данные не отправляются.')}
},true)
})()
