;(() => {
  const section = document.querySelector('#equipment33')
  if (!section) return
  const get = selector => section.querySelector(selector)
  const grid = get('.goodsGrid'), query = get('#query33'), category = get('#category33')
  const sort = get('#sort33'), more = get('#more33'), reset = get('#reset33')
  const items = Array.from(grid.children, el => {
    const id = el.dataset.id
    return {el, fee: db[id][1], title: [el.querySelector('h3').textContent, pastNames[id], db[id][5]].filter(Boolean).join(' ')}
  })
  const step = 12
  const state = new URL(location.href).searchParams
  query.value = (state.get('foodQuery') || '').slice(0, 96)
  for (const [select, key] of [[category, 'foodType'], [sort, 'foodSort']]) {
    select.value = state.get(key) || '0'
    if (!select.value) select.value = '0'
  }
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
      const match = (category.value === '0' || el.dataset.facet === category.value) && (!text || matches(text, title))
      el.hidden = !match || ++count > limit
    }
    get('#results33').textContent = 'Показано ' + Math.min(limit,count) + ' из ' + count
    get('#none33').hidden = count !== 0
    reset.hidden = !text && category.value === '0' && sort.value === '0'
    more.hidden = limit >= count
    more.textContent = 'Показать ещё ' + Math.max(0, Math.min(step, count - limit))
    if (save) {
      const url = new URL(location.href)
      const params = {foodQuery:text,foodType:category.value,foodSort:sort.value,foodLimit:limit > step ? limit : ''}
      for (const [key,value] of Object.entries(params)) {
        if (value && !(key !== 'foodQuery' && value === '0')) url.searchParams.set(key, value)
        else url.searchParams.delete(key)
      }
      history.replaceState(history.state,'',url)
    }
  }
  const refresh = () => { limit = step; render() }
  query.oninput = category.onchange = sort.onchange = refresh
  more.onclick = () => {
    const prev = limit
    limit += step
    render()
    grid.querySelectorAll('article:not([hidden])')[prev]?.querySelector('a').focus({preventScroll:true})
  }
  reset.onclick = () => {
    query.value = ''
    category.value = sort.value = '0'
    refresh()
    query.focus({preventScroll:true})
  }
  render(false)
})()
