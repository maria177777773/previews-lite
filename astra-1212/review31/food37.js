;(() => {
  const section = document.querySelector('#equipment33')
  if (!section) return
  const get = selector => document.querySelector(selector)
  const all = selector => Array.from(document.querySelectorAll(selector))
  const state = new URL(location.href).searchParams
  const inputs = all('[data-dish]')
  const options = new Map(inputs.map(b => [b.dataset.dish, b.closest('article').querySelector('h3').textContent.replace(/ ↗$/,'')]))
  const guests = get('#guests20')
  const target = get('#summary36')
  const submit = get('#confirm36')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  function go(id) {
    get(id).scrollIntoView({block:'start',behavior:reduced?'instant':'smooth'})
  }
  get('#start36').onclick = () => go('#stations')
  get('#equipJump36').onclick = e => { e.preventDefault(); history.replaceState(history.state,'',new URL('#equipment33',location.href)); go('#equipment33') }
  const stateKey = location.pathname+'-menu36'
  let saved = {}
  try {saved = JSON.parse(sessionStorage.getItem(stateKey)) || {}} catch {}
  if (Number.isInteger(saved.guests) && saved.guests>=1 && saved.guests<=100000) guests.value = saved.guests
  const preselect = state.get('menu')
  const selection = new Set(options.has(preselect) ? [preselect] :
    Array.isArray(saved.keys) ? saved.keys.filter(key=>options.has(key)) : [inputs[0].dataset.dish])
  const tabs = all('[data-tab36]')
  const tab = index => {
    for(const b of tabs)b.setAttribute('aria-pressed',String(b.dataset.tab36===index))
    for(const card of all('#menu37 article'))card.hidden=index!=='0'&&card.dataset.group37!==index
  }
  tabs.forEach(b => b.onclick = () => tab(b.dataset.tab36))
  tab(options.has(preselect)?inputs.find(b=>b.dataset.dish===preselect).closest('article').dataset.group37:'0')
  get('#bars37').onclick=e=>{e.preventDefault();tab('2');go('#stations')}
  get('#start36').onclick=()=>{tab('0');go('#stations')}
  get('#back37').onclick=()=>go('#stations')
  let brief = ''
  const pop = document.createElement('button')
  pop.type = 'button'
  pop.id = 'jump36'
  pop.onclick = () => go('#calc36')
  get('.tabs36').after(pop)
  function calculate() {
    const n = guests.valueAsNumber
    const valid = guests.validity.valid
    for (const b of inputs) {
      const key=b.dataset.dish, active=selection.has(key)
      b.setAttribute('aria-pressed',String(active))
      b.setAttribute('aria-label',(active?'Убрать из меню':'Добавить в меню')+' · '+options.get(key))
      b.textContent = active ? 'В меню' : '+ Добавить'
    }
    const note=get('#quoteText')
    const empty=!selection.size
    submit.disabled = empty || !valid
    note.hidden = submit.disabled
    if (valid) try {sessionStorage.setItem(stateKey,JSON.stringify({guests:n, keys:[...selection]}))} catch {}
    if (!valid || empty) {
      target.textContent = !valid?'Укажите целое число от 1 до 100 000.':'Добавьте угощение или бар для расчёта.'
      pop.textContent = !valid?'Уточнить число гостей':'К расчёту'
      brief = !valid?'Помогите подобрать меню.':'Подберите меню на '+word(n,'гостя','гостей','гостей')+'.'
      note.textContent = ''
      return
    }
    let subtotal = 0, quote = false, portions = 0
    const list = [], blocks = []
    for (const key of selection) {
      const name = options.get(key)
      const pack = key.startsWith('ps-')
      const qty = Math.ceil(n / 30)
      const sum = pack ? amountFor24(key,qty) : null
      const amount = pack ? qty*30 : n
      const detail = pack ? qty+' × 30 порций' : word(n,'порция','порции','порций')
      const cost = sum === null?'По запросу':'от '+price(sum)
      portions+=amount
      if (sum === null) quote = true
      else subtotal+=sum
      list.push(name+' · '+detail+' · '+cost)
      blocks.push('<div class="line36"><span>'+name+'<small>'+detail+' · '+cost+'</small></span><button type="button" aria-label="Убрать · '+name+'" data-remove36="'+key+'">×</button></div>')
    }
    const amount = subtotal ? 'от '+price(subtotal) : 'По запросу'
    const title = quote && subtotal ? 'Комплекты с ценой' : 'Стоимость меню'
    const count = word(portions,'порция','порции','порций')
    target.innerHTML=blocks.join('')+'<div class="sum36">'+title+'<strong>'+amount+'</strong><span>'+count+(quote&&subtotal?' · часть меню по запросу':'')+'</span></div>'
    pop.textContent = subtotal&&quote?'К расчёту · '+amount+' + по запросу':'К расчёту · '+amount
    note.textContent = word(n,'гость','гостя','гостей')+' · '+[...selection].map(key=>options.get(key)).join(', ')+' · '+title.toLowerCase()+' '+amount
    brief = ['Фан-кейтеринг на '+word(n,'гостя','гостей','гостей')+'.', ...list, title+' '+amount+'.','Подтвердите стоимость с учётом обслуживания и доставки.'].join('\n')
  }
  inputs.forEach(b=>b.onclick=()=>{
    const k=b.dataset.dish
    if(selection.has(k)) selection.delete(k)
    else selection.add(k)
    calculate()
  })
  target.onclick=e=>{
    const b=e.target.closest('[data-remove36]')
    if(!b)return
    selection.delete(b.dataset.remove36)
    calculate()
    ;(target.querySelector('button') || guests).focus({preventScroll:true})
  }
  all('[data-step]').forEach(b=>b.onclick=()=>{
    guests.value=Math.min(100000,Math.max(1,(guests.valueAsNumber||0)+Number(b.dataset.step)))
    calculate()
  })
  guests.oninput=calculate
  submit.onclick=()=>go('#order')
  calculate()
  wireForm(get('#order .quickForm'),()=>brief)

  const grid = get('#equipment33 .goodsGrid'), query = get('#query33')
  const sort = get('#sort33'), more = get('#more33'), reset = get('#reset33')
  const cats = all('[data-type36]')
  let category = cats.find(b=>b.dataset.type36===state.get('foodType'))?.dataset.type36 || '0'
  const items = Array.from(grid.children, el => {
    const id = el.dataset.id
    return {el, fee: db[id][1], title: [el.querySelector('h3').textContent.replace(/ ↗$/,''), pastNames[id], db[id][5]].filter(Boolean).join(' ')}
  })
  const step = 12
  query.value = (state.get('foodQuery') || '').slice(0, 96)
  sort.value = state.get('foodSort') || '0'
  if (!sort.value) sort.value = '0'
  let limit = Math.min(items.length, Math.max(step, parseInt(state.get('foodLimit'),10) || step))
  let direction = '0'
  function render(save = true) {
    const text = query.value.trim()
    const rows = items.slice()
    if (sort.value !== '0') rows.sort((a,b) => orderCost24(a.fee, b.fee, Number(sort.value)))
    if (direction !== sort.value) {
      grid.replaceChildren(...rows.map(row => row.el))
      direction = sort.value
    }
    let count = 0
    for (const {el,title} of rows) {
      const match = (category === '0' || el.dataset.facet === category) && (!text || matches(text, title))
      el.hidden = !match || ++count > limit
    }
    cats.forEach(b=>b.setAttribute('aria-pressed',String(category===b.dataset.type36)))
    get('#results33').textContent = 'Показано ' + Math.min(limit,count) + ' из ' + count
    get('#none33').hidden = count !== 0
    reset.hidden = !text && category === '0' && sort.value === '0'
    more.hidden = limit >= count
    get('#top36').hidden = count <= step
    const every=get('#all36')
    every.hidden = count <= step
    every.textContent = limit>=count?'Свернуть':'Показать все '+count
    more.textContent = 'Показать ещё ' + Math.max(0, Math.min(step, count - limit))
    if (save) {
      const url = new URL(location.href)
      const params = {foodQuery:text,foodType:category,foodSort:sort.value,foodLimit:limit > step ? limit : ''}
      for (const [key,value] of Object.entries(params)) {
        if (value && !(key !== 'foodQuery' && value === '0')) url.searchParams.set(key, value)
        else url.searchParams.delete(key)
      }
      history.replaceState(history.state,'',url)
    }
  }
  const refresh = () => { limit = step; render() }
  query.oninput = sort.onchange = refresh
  for (const b of cats) b.onclick=()=>{category=b.dataset.type36;refresh()}
  get('#all36').onclick=()=>{limit=more.hidden?step:items.length;render()}
  get('#top36').onclick=()=>go('#equipment33')
  more.onclick = () => {
    const prev = limit
    limit += step
    render()
    grid.querySelectorAll('article:not([hidden])')[prev]?.querySelector('a').focus({preventScroll:true})
  }
  reset.onclick = () => {
    query.value = ''
    category = sort.value = '0'
    refresh()
    query.focus({preventScroll:true})
  }
  render(false)
})()
