;(()=>{
const variants=[
 ['Давайте соберём всё под вас','Подберём оборудование под вашу площадку и число гостей. Рассчитаем стоимость с доставкой.'],
 ['Что вам нужно для праздника?','Назовите дату и число гостей. Менеджер предложит мебель, технику и декор в пределах вашего бюджета.'],
 ['Соберём набор под ваш бюджет','Расскажите, сколько хотите потратить. Покажем, что войдёт в эту сумму с учётом доставки.'],
 ['Подберём всё для вашей площадки','Пришлите фото зала в чат. Подскажем, как расставить столы и стулья и где разместить фуршет.'],
 ['Уже есть список? Посчитаем аренду','Пришлите список в чат или оставьте телефон. Уточним количество, срок аренды и адрес доставки.'],
 ['Что осталось организовать?','Расскажите, что уже заказали. Подберём недостающее и рассчитаем общую стоимость.']
]
const area=document.querySelector('#order'),bar=document.createElement('div')
let active=1
bar.id='switch46'
bar.innerHTML='<span class="drag-handle"><i class="drag-grip"></i>М6 · Заголовок</span>'+variants.map(([title],i)=>'<button data-h="'+(i+1)+'" title="'+title+'">'+(i+1)+'</button>').join('')+'<button data-choose>Скопировать выбор</button><button data-fold aria-label="Свернуть или развернуть">−</button>'
document.body.append(bar)
const center=()=>area.scrollIntoView({block:'center',behavior:'instant'})
function draw(n){
 active=n
 const [title,desc]=variants[n-1]
 area.querySelector('h2').textContent=title
 area.querySelector('.night46 p').textContent=desc
 for(const btn of bar.querySelectorAll('button[data-h]'))btn.setAttribute('aria-pressed',String(+btn.dataset.h===n))
 bar.querySelector('[data-choose]').textContent='Скопировать выбор'
 const link=new URL(location.href);link.searchParams.set('h',n);history.replaceState(null,'',link)
 center()
}
bar.onclick=async e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.h)draw(+b.dataset.h)
 if(b.hasAttribute('data-fold'))b.textContent=bar.classList.toggle('small')?'М6 · '+active+' ▾':'−'
 if(b.hasAttribute('data-choose')){
  const text='М6 · '+active+' «'+variants[active-1][0]+'» '+location.href
  try{await navigator.clipboard.writeText(text);b.textContent='Выбор скопирован'}catch{window.prompt('Выбор',text)}
 }
}
document.addEventListener('submit',e=>{if(e.target.querySelector('input[type=tel]')){e.preventDefault();e.stopPropagation();e.target.querySelector('button[type=submit]').textContent='Пример формы, заявка не отправлена'}},true)
history.scrollRestoration='manual'
const n=Number(new URL(location.href).searchParams.get('h'))
draw(variants[n-1]?n:1)
DragPanel.make(bar,{key:'choice47',handle:'.drag-handle',side:'right',top:14})
document.fonts.ready.then(center)
window.addEventListener('load',center)
})()
