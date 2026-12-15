;(() => {
  const section = document.getElementById('popular')
  const rail = section.querySelector('#popularItems')
  const tabs = section.querySelector('#topTabs')
  const links = section.querySelector('.links39')
  function complete() {
    const ids = popular20(topGroup)
    const rest = ids.slice(rail.childElementCount)
    if (rest.length) {
      rail.insertAdjacentHTML('beforeend', rest.map(id => product(id)).join(''))
      sync()
      updateArrows()
    }
    links.hidden = true
  }
  // home.js handles the clicked tab at document level, rebuilding the first row.
  window.addEventListener('click', event => {
    if (tabs.contains(event.target) && event.target.closest('[data-act^="top:"]')) complete()
  })
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      complete()
    }, {rootMargin:'500px 0px'})
    observer.observe(section)
  } else complete()
})()
