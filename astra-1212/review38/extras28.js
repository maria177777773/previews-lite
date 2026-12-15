(()=>{for (const el of document.querySelectorAll('.shelf28')){
const filters=[...el.querySelectorAll('[data-filter]')],tiles=[...el.querySelectorAll('.tile28')],more=el.querySelector('.expand28')
const pageSize=()=>el.querySelector('.kit28')?(innerWidth>1199?8:innerWidth>830?6:innerWidth>440?4:2):4
let category='0',limit=pageSize()
function render(){
 let n=0
 for(const tile of tiles)tile.hidden=(category!=='0'&&tile.dataset.g!==category)||++n>limit
 more.hidden=n<=limit
 for(const b of filters)b.setAttribute('aria-pressed',String(b.dataset.filter===category))
}
for(const b of filters)b.onclick=()=>{category=b.dataset.filter;limit=pageSize();render()}
more.onclick=()=>{const hidden=tiles.filter(t=>t.hidden);limit+=8;render();hidden.find(t=>!t.hidden)?.querySelector('a').focus({preventScroll:true})}
el.classList.add('js28');render()
function jump(){if(location.hash==='#extras'){el.open=true;el.scrollIntoView({block:'start',behavior:'instant'})}}
window.addEventListener('hashchange',jump);window.addEventListener('load',jump);jump()
}})()
