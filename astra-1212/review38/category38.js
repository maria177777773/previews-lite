(()=>{
 const hero=document.querySelector('.catHero17'),panel=document.getElementById('brand38'),control=hero.querySelector('.see38');
 function toggle(on){
  panel.hidden=!on;hero.classList.toggle('show38',on);
  control.setAttribute('aria-expanded',String(on));
  control.querySelector('span').textContent=on?'Вернуть фото без брендинга':'Посмотреть пример брендинга';
 }
 control.addEventListener('click',()=>toggle(panel.hidden));
 hero.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){toggle(false);control.focus({preventScroll:true})}})
})();
