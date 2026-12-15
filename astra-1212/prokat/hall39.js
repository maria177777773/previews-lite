;(() => {
 const main=document.querySelector('main[data-request39]')
 if(!main)return
 main.querySelectorAll('button[data-quote39]').forEach(button=>{
  button.addEventListener('click',()=>{
   const details=button.closest('#equipment39')?Array.from(main.querySelectorAll('.gear39 h3')).map(el=>el.textContent).join(', '):''
   const note=details?'Интересует оборудование: '+details+'.':'Уточните, пожалуйста, свободные даты.'
   openLead20(main.dataset.request39+' '+note+'\n'+location.href.split('#')[0])
  })
 })
})()
