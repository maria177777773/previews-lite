;(()=>{
const $q=(s,r=document)=>r.querySelector(s)
const area=$q('#order'), baseForm=$q('form',area)
const stage=document.createElement('div')
stage.id='review46'
area.before(stage)
area.hidden=true
const models=[
 ['Вместе с менеджером','Соберём набор под вас','Менеджер уточнит, где пройдёт праздник и сколько будет гостей. Подберём оборудование в пределах вашего бюджета.'],
 ['На связи','Обсудим ваш праздник?','Расскажите, что уже выбрали. Поможем с остальным и рассчитаем стоимость с доставкой.'],
 ['Большой купон','Скидка на ваш заказ','Оставьте телефон. Менеджер подберёт набор и рассчитает стоимость с учётом скидки.'],
 ['Короткая форма','Нужна помощь с набором?','Менеджер перезвонит и поможет выбрать оборудование.'],
 ['Звонок или чат','Соберём ваш набор','Уточним детали по телефону или в переписке.'],
 ['Вечерний','Праздник начинается с идеи','Расскажите о ней менеджеру. Подберём набор под вашу площадку, число гостей и бюджет.']
]
let current=Math.min(6,Math.max(1,Number(new URL(location.href).searchParams.get('m'))||1))
if(!Number.isInteger(current))current=1
const bar=document.createElement('div')
bar.id='switch46'
document.body.append(bar)
const hidden=new Set()
function options(){
 bar.innerHTML='<span class="drag-handle"><i class="drag-grip"></i>Форма</span>'+models.map(([name],i)=>hidden.has(i+1)?'':'<span class="pair"><button data-m="'+(i+1)+'" title="'+name+'" aria-pressed="'+(i+1===current)+'">М'+(i+1)+'</button><button data-x="'+(i+1)+'" aria-label="Скрыть М'+(i+1)+'" '+(hidden.size===5?'disabled':'')+'>×</button></span>').join('')+(hidden.size?'<button data-reset>Вернуть</button>':'')+'<button data-choose>✓ Утвердить М'+current+'</button><button data-fold aria-label="Свернуть или развернуть">'+(bar.classList.contains('small')?'М'+current+' ▾':'−')+'</button>'
}
function center(){
 const rect=stage.getBoundingClientRect()
 window.scrollTo({top:scrollY+rect.top-Math.max(99,(innerHeight-rect.height)/2),behavior:'instant'})
}
const copy=s=>$q(s,baseForm).outerHTML
const profile='<div class="portrait"><img src="manager45.webp" width="800" height="800" alt="Менеджер по подбору оборудования"></div>'
const links=copy('.orderButtons'),legal=copy('.legal')
const fields=copy('.fields15'),submit=copy('button[type="submit"]').replace(/title="[^"]+"/,'')
const ticket='<div class="coupon46"><strong>−5%</strong><span>Скидка на заказ<small>При заказе через форму</small></span></div>'
const badge='<div class="badge46"><b>−5%</b> при заказе через форму</div>'
const draw=()=>{
 const [name,title,info]=models[current-1],intro='<div class="intro46"><h2>'+title+'</h2><p>'+info+'</p></div>'
 const full=fields+submit,contact=links+legal
 const templates=[
 '<div class="story">'+intro+contact+'</div>'+profile+'<div class="paper">'+ticket+full+'</div>',
 '<div class="left46">'+profile+'<div>'+intro+links+'</div></div><div class="right46">'+badge+full+legal+'</div>',
 '<div class="discount"><strong>−5%</strong><span>при заказе через форму</span>'+profile+'</div><div class="formside">'+intro+full+'<div class="line46">'+links+legal+'</div></div>',
 '<div class="title46">'+profile+intro+ticket+'</div><div class="horizontal">'+full+'</div><div class="line46">'+links+legal+'</div>',
 '<div class="intro5">'+profile+intro+'</div><div class="choice46"><div class="chat46"><h3>Написать менеджеру</h3><p>В чате можно отправить фото площадки или список оборудования.</p>'+links+'</div><div class="call46"><h3>Заказать звонок</h3>'+badge+full+legal+'</div></div>',
 '<div class="night46">'+intro+contact+'</div>'+profile+'<div class="light46">'+ticket+full+'</div>'
 ]
 stage.dataset.m=current
 stage.innerHTML='<form class="mock46" aria-label="'+title+'">'+templates[current-1]+'</form><div class="caption46">М'+current+' · '+name+'</div>'
 const form=$q('form',stage)
 form.onsubmit=e=>{e.preventDefault();$q('[type=submit]',form).textContent='Пример формы, заявка не отправлена'}
 options()
 const u=new URL(location.href);u.searchParams.set('m',current);history.replaceState(null,'',u)
 center()
}
bar.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.m){current=+b.dataset.m;draw()}
 if(b.dataset.x){hidden.add(+b.dataset.x);if(hidden.has(current)){current=models.findIndex((_,i)=>!hidden.has(i+1))+1;draw()}else options()}
 if(b.hasAttribute('data-reset')){hidden.clear();options()}
 if(b.hasAttribute('data-fold')){bar.classList.toggle('small');options()}
 if(b.hasAttribute('data-choose')){
 const text='Выбираю М'+current+' «'+models[current-1][0]+'» '+location.href
 try{await navigator.clipboard.writeText(text);b.textContent='Выбор скопирован'}catch{window.prompt('Выбор',text)}
 }
}
document.addEventListener('submit',e=>{if(e.target.querySelector('input[type=tel]')){e.preventDefault();e.stopPropagation();const b=e.target.querySelector('button[type=submit]');if(b)b.textContent='Пример формы, заявка не отправлена'}},true)
history.scrollRestoration='manual'
draw()
DragPanel.make(bar,{key:'forms46',handle:'.drag-handle',side:'right',top:12})
document.fonts.ready.then(center)
window.addEventListener('load',center)
})()
