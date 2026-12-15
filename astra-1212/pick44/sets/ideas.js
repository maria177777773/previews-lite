(()=>{
 const block=document.querySelector('.otherIdeas'), nav=block.querySelector('nav'), shelf=document.querySelector('#extras')
 const list=[...nav.children]
 const title=block.querySelector('h2')
 const tools=document.createElement('nav'), top=document.createElement('div'), more=document.createElement('button'),ctrl=document.createElement('div')
 block.id='ideas44'
 top.className='ideasTop';ctrl.className='ideasControls';top.append(title,ctrl);block.prepend(top)
 more.type='button';more.className='all44';nav.id='dates44';more.setAttribute('aria-controls',nav.id)
 const url=new URL(location.href)
 let v=Number(url.searchParams.get('v'))||1,order=url.searchParams.has('order'),mini=false,expanded=false,group=0
 if(!Number.isInteger(v)||v<1||v>6)v=1
 const names=['Пунктир','Лента с фото','По сезонам','Список с поиском','В две строки','По месяцам']
 const groups=[
 ['По событию',[0,1,3,5,6,7,8,9,10,11,12]],['Зима',[2,16,19,20,28,29,15]],['Весна',[17,27,13,18,4]],['Лето',[25,5,6,4]],['Осень',[14,21,24,26,23]]]
 groups[2][1].splice(1,0,22)
 const months=[['Январь',[28,29]],['Февраль',[15,16]],['Март',[17,27]],['Апрель',[22]],['Май',[13,18]],['Июнь',[25,4]],['Июль',[5,6]],['Август',[0,5]],['Сентябрь',[14,21]],['Октябрь',[24,26]],['Ноябрь',[23]],['Декабрь',[19,20,2]],groups[0]]
 const label=document.createElement('div');label.className='desc44'
 block.after(label);tools.id='compare44';tools.setAttribute('aria-label','Варианты праздников');document.body.append(tools)
 shelf.querySelector('summary').textContent='Наборы по событиям'
 function place(){
 if(url.searchParams.has("pick"))return
 const item=order?document.querySelector('#order'):block,r=item.getBoundingClientRect()
 window.scrollTo({top:scrollY+r.top-(order?Math.max(innerWidth<821?126:92,(innerHeight-r.height)/2):Math.min(190,innerHeight*.21)),behavior:'instant'})
 }
 function toolbar(){
 tools.classList.toggle('mini',mini)
 tools.innerHTML='<span class="drag-handle"><i class="drag-grip"></i>Праздники</span><div class="nums44">'+names.map((name,i)=>'<button data-variant44="'+(i+1)+'" title="'+name+'" aria-pressed="'+(v===i+1&&!order)+'">П'+(i+1)+'</button>').join('')+'</div><div class="tools44"><button data-order44>'+(order?'К праздникам':'Форма −5%')+'</button><button data-copy '+(order?'hidden':'')+'>'+(order?'К праздникам':'Выбрать П'+v)+'</button></div><button data-mini aria-label="Свернуть или развернуть">'+(mini?'П'+v+' ▾':'−')+'</button>'
 url.searchParams.set('v',v);if(order)url.searchParams.set('order','1');else url.searchParams.delete('order');history.replaceState(null,'',url)
 }
 function render(){
 block.dataset.layout=v;ctrl.replaceChildren();more.remove()
 nav.replaceChildren(...list)
 for(const a of list)a.hidden=false
 nav.hidden=false
 if(v===1||v===5){
 const count=innerWidth<620?4:v===1?(innerWidth<1190?4:innerWidth<1400?5:6):10
 list.forEach((a,i)=>a.hidden=!expanded&&i>=count)
 more.setAttribute('aria-expanded',expanded)
 more.textContent=expanded?'Свернуть ↑':'Все праздники +'+(list.length-count)
 nav.append(more)
 }
 if(v===2){
 ctrl.innerHTML='<button data-go="-1" aria-label="Предыдущие праздники">←</button><button data-go="1" aria-label="Следующие праздники">→</button>'
 const progress=()=>{ctrl.firstChild.disabled=nav.scrollLeft<2;ctrl.lastChild.disabled=nav.scrollLeft+nav.clientWidth>=nav.scrollWidth-2}
 nav.onscroll=progress;progress()
 }else nav.onscroll=null
 if(v===3||v===6){
 const row=v===3?groups:months
 ctrl.innerHTML=row.map(([t],i)=>'<button data-period="'+i+'" aria-pressed="'+(group===i)+'">'+t+'</button>').join('')
 list.forEach((a,i)=>a.hidden=!row[group][1].includes(i))
 }
 if(v===4){
 more.textContent=expanded?'Свернуть ↑':'Выбрать праздник ↓';more.setAttribute('aria-expanded',expanded)
 ctrl.append(more);nav.hidden=!expanded
 if(expanded){
 const inp=document.createElement('input');inp.type='search';inp.placeholder='Найти праздник';inp.setAttribute('aria-label','Найти праздник')
 const none=document.createElement('p');none.hidden=true;none.textContent='Такого праздника в списке нет. Попробуйте другое название.'
 nav.prepend(inp);nav.append(none)
 inp.oninput=()=>{const norm=x=>x.toLowerCase().replaceAll('ё','е').trim();list.forEach(a=>a.hidden=!norm(a.textContent).includes(norm(inp.value)));none.hidden=list.some(a=>!a.hidden)}
 }
 }
 label.innerHTML='<b>П'+v+' · '+names[v-1]+'</b><span>«Наборы по событиям» '+(shelf.open?'раскрыты':'свёрнуты')+'.</span>'
 }
 more.onclick=()=>{expanded=!expanded;render();if(!expanded)place();more.focus({preventScroll:true})}
 ctrl.onclick=e=>{const b=e.target.closest('button');if(!b)return
 if(b.dataset.go)nav.scrollBy({left:Number(b.dataset.go)*nav.clientWidth*.8,behavior:'smooth'})
 if(b.dataset.period){group=Number(b.dataset.period);render();ctrl.children[group].focus({preventScroll:true})}}
 shelf.addEventListener('toggle',()=>{label.querySelector('span').textContent='«Наборы по событиям» '+(shelf.open?'раскрыты':'свёрнуты')+'.'})
 tools.onclick=async e=>{const b=e.target.closest('button');if(!b)return
 if(b.hasAttribute('data-mini')){mini=!mini;toolbar();return}
 if(b.hasAttribute('data-copy')&&!order){const text='Выбираю П'+v+' «'+names[v-1]+'», наборы по событиям '+(shelf.open?'раскрыть':'свернуть')+'.';try{await navigator.clipboard.writeText(text);b.textContent='Скопировано'}catch{prompt('Выбор',text)}return}
 if(b.dataset.variant44){v=+b.dataset.variant44;order=false;init()}else order=!order
 toolbar();place()}
 function init(){expanded=false;group=v===6?new Date().getMonth():0;shelf.open=[2,5].includes(v);render();nav.scrollLeft=0}
 if(url.searchParams.has("clean"))tools.hidden=true
 init();toolbar();DragPanel.make(tools,{key:'dates44',handle:'.drag-handle',side:'right',top:12})
 history.scrollRestoration='manual';place();document.fonts.ready.then(place);window.addEventListener('load',place)
})()
