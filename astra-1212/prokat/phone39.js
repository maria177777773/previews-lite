(()=>{
 const selector='input[type="tel"][name="phone"]',mask='+7 (___) ___-__-__',pos=Array.from(mask.matchAll(/_/g),m=>m.index)
 const digits=s=>s.replace(/\D/g,'')
 function draw(el,number,caret){
  number=number.slice(0,10)
  let i=0
  el.value=number?mask.replace(/_/g,()=>number[i++]||'_'):''
  el.setCustomValidity(number.length&&number.length!==10?'Введите номер телефона полностью':'')
  if(document.activeElement===el){let c=pos[Math.min(caret,number.length)]??mask.length;el.setSelectionRange(c,c)}
 }
 function format(el){
  let n=digits(el.value)
  if(n.length===11&&/^[78]/.test(n)||/^\+7/.test(el.value))n=n.slice(1)
  draw(el,n,n.length)
 }
 function edit(e,el,txt,del){
  let n=digits(el.value).slice(1),a=pos.filter(x=>x<el.selectionStart).length,b=pos.filter(x=>x<el.selectionEnd).length
  a=Math.min(a,n.length);b=Math.min(b,n.length)
  if(del&&a===b){if(del==='deleteContentForward')b++;else a=Math.max(0,a-1)}
  let x=digits(txt)
  if(x.length===11&&/^[78]/.test(x))x=x.slice(1)
  if(!del&&!x){e.preventDefault();return}
  if(x.length===10){a=0;b=n.length}
  if(!n&&x==='8'&&txt.length===1){e.preventDefault();return}
  e.preventDefault()
  draw(el,n.slice(0,a)+x+n.slice(b),a+x.length)
  el.dispatchEvent(new Event('input',{bubbles:true}))
 }
 document.addEventListener('beforeinput',e=>{
  let el=e.target
  if(!el.matches(selector)||!e.cancelable)return
  if(e.inputType.startsWith('delete'))edit(e,el,'',e.inputType)
  else if(e.inputType==='insertText'&&e.data!=null)edit(e,el,e.data)
 },true)
 document.addEventListener('paste',e=>{if(e.target.matches(selector)&&e.clipboardData)edit(e,e.target,e.clipboardData.getData('text'))},true)
 for(const name of ['input','change','focusout'])document.addEventListener(name,e=>{
  if(e.target.matches(selector)&&(!e.target.value.includes('_')||e.isTrusted))format(e.target)
 },true)
 document.querySelectorAll(selector).forEach(el=>{if(el.value)format(el)})
})()
