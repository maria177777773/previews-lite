;(()=>{
const kit=$('#example'),qty=$('#units'),buy=kit.querySelector('[data-act=customSet]')
const rows=()=>$$('#example [data-bar-item]'),fields=()=>$$('#example [data-bar-item] input[type=number]')
const checks=$$('#example input[type=checkbox]'),presets=$$('#example [data-kit37]')
const choices=[[true,false,false],[false,true,true],[true,true,true]]
let cap=8
function refresh(){
 const n=qty.valueAsNumber,ok=qty.validity.valid,inputs=fields(),items=rows()
 for(let i=1;i<inputs.length;i++){
  const field=inputs[i]
  if(!field.dataset.pinned)field.value=ok?(i===1?Math.ceil(n/cap):n):''
 }
 // The site's existing handler computes prices and writes the actual cart payload.
 checks[0].dispatchEvent(new Event('input',{bubbles:true}))
 $('#tables31').textContent=ok?'Гостей '+n+' · Столов '+(checks[0].checked?inputs[1].value||'…':'0'):''
 $('#warn31').hidden=cap!==12
 $('#min32').textContent=ok&&amountFor24($('.seatDetail').dataset.key,n)>=350000?'бесплатно':'от '+price(rates[0][1])
 presets.forEach((b,i)=>{
  const mask=choices[i]
  b.setAttribute('aria-pressed',String(checks.every((c,j)=>c.checked===mask[j])))
  const valid=ok&&inputs.every((v,j)=>j&&!mask[j-1]||Number.isInteger(v.valueAsNumber)&&v.valueAsNumber>=1&&v.valueAsNumber<=99999)
  const amount=valid?items.reduce((sum,r,j)=>sum+(j&&!mask[j-1]?0:amountFor24(r.dataset.barItem,inputs[j].valueAsNumber)),0):0
  b.querySelector('small').textContent=valid?'от '+price(amount)+' в сутки':'Укажите количество'
 })
}
function size(value,reflect=true){
 cap=value
 $$('#example [data-size]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.size===cap)))
 delete fields()[1].dataset.pinned
 if(reflect)document.querySelector('.room26 [data-cap="'+cap+'"]')?.click()
 refresh()
}
presets.forEach((b,i)=>b.onclick=()=>{checks.forEach((c,j)=>c.checked=choices[i][j]);refresh()})
$$('#example [data-size]').forEach(b=>b.onclick=()=>size(+b.dataset.size))
$('#reset31').onclick=()=>{fields().forEach(x=>delete x.dataset.pinned);refresh()}
kit.addEventListener('input',e=>{
 if(!e.isTrusted&&e.target.type==='checkbox')return
 if(e.target.type==='number'&&e.target!==fields()[0])e.target.dataset.pinned='1'
 refresh()
})
qty.addEventListener('input',refresh)
document.addEventListener('click',e=>{
 if(e.target.closest('.seatDetail [data-act="less"],.seatDetail [data-act="more"],.seatDetail [data-act^="batch:"]'))refresh()
 const capBtn=e.target.closest('.room26 [data-cap]')
 if(capBtn&&e.isTrusted)size(+capBtn.dataset.cap||(+qty.value<=24?6:+qty.value<=80?8:12),false)
})
kit.addEventListener('color22',()=>{refresh();window.fromOrder26?.()})
for(const b of $$('[data-more36]'))b.onclick=()=>{
 if(!qty.reportValidity())return
 const n=qty.valueAsNumber,id=b.dataset.more36,key=$('.seatDetail').dataset.key
 if(db[id]){add({[id]:n});notify('Подушки в корзине · '+n+' шт.')}
 else openLead20(db[key][0]+' · '+n+' шт.\n'+id+' · стоимость по запросу')
}
const norm=v=>String(v||'').normalize('NFKC').toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'').replace(/нахабин[ао]/g,'нахабино')
const chars=Object.fromEntries([...'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e zh z i i k l m n o p r s t u f h ts ch sh shch - y - e yu ya'.split(' ')[i]]))
const fold=s=>norm(s).replace(/[а-я]/g,c=>chars[c]).replaceAll('-','').replace(/club|klub/g,'klab').replace(/moscow/g,'moskva').replace(/kh/g,'h')
const club='Iksha River Club'
const fmtKm37=n=>Number(n).toLocaleString('ru-RU')
function distance(r){
 return r[4]==null?'Уточните зону и маршрут':r[4]===0?'В пределах МКАД':'Около '+fmtKm37(r[4])+' км от МКАД по прямой'
}
function index(rows){
 const data=rows.map(r=>[r,norm(r[0]),fold(r[0]),norm(r[1]),fold([r[1],r[5],r[6]].join(' '))])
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
let lookup,loading
function load(){
 if(!loading)loading=(fetch(new URL('venues.json',document.baseURI)).then(r=>r.json()).then(rows=>rows.map(r=>[r[1],r[15]||r[5],r[14]?.[0],r[14]?.[1],r[14]?.[3],r[8],r[7]]))).then(rows=>lookup=index(rows)).catch(()=>{loading=null})
 return loading
}
const rates=[['Грузовая',8000,75],['С гидробортом',30000,150],['Фура до 10 т',45000,200],['Фура от 10 до 15 т',50000,225]]
const initial=()=>({open:false,address:'',zone:'city',km:'',vehicle:'auto',approx:'',picked:''})

refresh()
let estimateState={...initial(),open:true}
function estimate(items){
 const cart=Object.entries(items).map(([id,qty])=>({id,qty,name:db[id][0]}))
 const total=()=>cart.reduce((s,r)=>s+amountFor24(r.id,r.qty),0)
 const someQuote24=()=>cart.some(r=>quote24(r.id))
 const state=estimateState
 state.open=true
 const lines=cart.map(r=>r.name+' · '+r.qty+' шт.').join('\n')
 show('Рассчитать доставку','<div class="summary42">'+safe(lines)+'<br>Аренда от '+price(total())+'</div><div class="receipt19"><p></p></div><button class="btn red full" type="button" id="request42">Обсудить заказ</button>')
 modal.classList.add('cart19','estimate42')
 function calculate(){
 const n=cart.reduce((a,r)=>a+r.qty,0)
 const unknown=someQuote24()||cart.some(r=>!db[r.id]),print=cart.some(r=>r.brand)
 const light=cart.every(r=>/^(Стулья|Столы банкетные и фуршетные|Посуда и приборы|Текстиль|Пуфы)/i.test(db[r.id]?.[6]||'')||/^Подушка на стул/.test(r.name))
 const auto=state.vehicle==='auto',v=auto?(light&&!unknown?0:null):Number(state.vehicle)
 const [car,base,rate]=rates[v]||['Машину уточнит менеджер']
 const km=state.zone==='far'?Number(state.km):0
 const incomplete=state.zone==='ask'||state.zone==='far'&&(!Number.isSafeInteger(km*10)||km<0.1)
 const cost=total(),free=cost>=350000
 const fee=incomplete||km>200?null:free?0:v===null?null:base+km*rate
 const final=fee===null||unknown?'По запросу':'от '+price(cost+fee)+(print?' + печать':'')
 const math=incomplete?'Уточните зону и километры от МКАД.':km>200?'Свыше 200 км нужен отдельный расчёт.':free?'Аренда от 350 000 ₽.':v===null?'Можно выбрать машину и сравнить тарифы.':price(base)+(km?' + '+fmtKm37(km)+' км × '+price(rate)+'/км':' в пределах МКАД')
 const why=auto?(v===null?'Для этого состава нужны размеры груза и условия погрузки.':'Для мебели и сервировки выбрали базовый грузовой тариф. Менеджер проверит, поместится ли заказ в одну машину.'):'Вы выбрали машину вручную. Вместимость уточнит менеджер.'
 const route=state.zone==='ask'?'Зона не выбрана':state.zone==='far'?incomplete?'За МКАД, километраж уточнить':fmtKm37(km)+' км от МКАД'+(state.approx==='line'?' по прямой':' по дороге'):'В пределах МКАД'
 const delivery=fee===null?'По запросу':fee===0?'Бесплатно':price(fee)
 return {n,why,car,route,delivery,final,math,unknown,print}
}
const note=modal.querySelector('.receipt19 > p')
 if(!note)return
 const wrap=document.createElement('details')
 wrap.className='freight37';wrap.open=state.open
 note.after(wrap);note.hidden=state.open
 wrap.innerHTML='<summary>Рассчитать доставку</summary><div class="grid37"><label class="address37">Площадка или адрес<input type="text" maxlength="400" placeholder="Например, Икша Ривер Клаб" autocomplete="off" role="combobox" aria-controls="cartPlaces37" aria-expanded="false"><span id="cartPlaces37" role="listbox" aria-label="Подходящие площадки" hidden></span></label><small class="info37"></small><label>Зона доставки<select name="region37"><option value="city">В пределах МКАД</option><option value="far">За МКАД</option><option value="ask">Уточнить зону</option></select></label><label>От МКАД, км<input type="number" step="0.1" min="0.1" inputmode="decimal" name="km37" placeholder="Пробег по дороге"></label><label class="type37">Машина<select name="car37"><option value="auto">Подобрать по составу</option>'+rates.map(([v],i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label><div class="cost37" role="status"></div></div>'
 const find=s=>wrap.querySelector(s),field=find('.address37 input'),results=find('#cartPlaces37'),zone=find('[name=region37]'),km=find('[name=km37]'),type=find('[name=car37]'),info=find('.info37')
 field.value=state.address;km.value=state.km;zone.value=state.zone;type.value=state.vehicle
 let matches=[],active=-1
 function update(){
  const r=calculate()
  km.disabled=state.zone!=='far'
  info.textContent=state.picked?state.picked+' · '+r.route:state.address?'Проверьте зону и укажите пробег по дороге.':'Укажите адрес или выберите площадку.'
  find('.cost37').innerHTML='<b>'+r.car+' · Всего в заказе '+r.n+' ед.</b><small>'+r.why+'</small><div>Доставка <b>'+r.delivery+'</b></div><small>'+r.math+'</small><div>Аренда с доставкой <b>'+r.final+'</b></div><small>Предварительно. Маршрут, подъём и монтаж согласуем отдельно.'+(r.unknown?' Есть позиции без цены.':'')+'</small>'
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
 $('#request42').onclick=()=>{
  const r=calculate()
  openLead20([lines,'Аренда от '+price(total()),'Предварительная доставка · '+r.car,state.address,r.route+' · '+r.delivery,'Аренда с доставкой · '+r.final,'Монтаж, подъём и точный маршрут уточнить.'].filter(Boolean).join('\n'))
 }
}
for(const btn of $$('[data-jump32]'))btn.onclick=()=>{
 if(!qty.reportValidity())return
 let items={[$('.seatDetail').dataset.key]:qty.valueAsNumber}
 if(btn.dataset.jump32==='kit'){
  for(const field of fields())if(!field.disabled&&!field.reportValidity())return
  items=JSON.parse(buy.dataset.items)
 }
 stack(()=>estimate(items))
}
})()
