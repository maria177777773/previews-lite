/* Карта и карточки используют один набор точек. Фильтры меняют только фрагмент URL. */
;(() => {
 document.addEventListener('submit',e=>{
   if(e.target.id==='hallFilters')return
   e.preventDefault();e.stopImmediatePropagation()
   const button=e.target.querySelector('[type=submit]')
   if(button)button.textContent='Отправка отключена'
 },true)
 const modal=document.querySelector('dialog')
 new MutationObserver(()=>{
   const form=modal.querySelector('.quickForm')
   if(!form)return
   const context=modal.querySelector('.orderContext')
   if(context)context.insertAdjacentHTML('afterend','<p class="perk44">При бронировании через нас скидка 5%. Наша команда бесплатно займётся администрированием на площадке.</p>')
   const info=form.querySelector('.connect19 p')
   if(info)info.textContent='При бронировании через нас скидка 5%. Наша команда бесплатно займётся администрированием на площадке.'
   const voucher=form.querySelector('.voucher20')
   if(voucher){voucher.innerHTML='<strong>−5%</strong><span>Скидка на бронирование<small>Администрирование бесплатно</small></span>';voucher.removeAttribute('title')}
   const btn=form.querySelector('[type=submit]')
   if(btn){btn.textContent='Оставить заявку';btn.removeAttribute('title')}
 }).observe(modal,{childList:true})
 const outlet=document.getElementById('venueOutput')
 if(!outlet)return
 const $=s=>outlet.querySelector(s)
 const labels={parking:'Парковка',scena:'Сцена',depozit:'Депозит',bassejn_spa:'Бассейн или спа',besedki:'Беседки',svoy_alko:'Можно свой алкоголь'}
 const tabIcon='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>'
 const icon='<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><path d="M4 17l5-5 4 4 4-5 4 5"/></svg>'
 const compact=s=>String(s||'').toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]/g,'')
 const chars=Object.fromEntries([...'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,'a b v g d e zh z i i k l m n o p r s t u f h ts ch sh shch - y - e yu ya'.split(' ')[i]]))
 const fold=s=>compact(s).replace(/[а-я]/g,c=>chars[c]).replaceAll('-','').replace(/club|klub/g,'klab').replace(/moscow/g,'moskva').replace(/kh/g,'h')
 const list=arr=>[...new Set(arr.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru')).map(x=>[x,x])
 const input=(key,title,tip,type='number')=>'<label>'+title+'<input type="'+type+'" '+(type==='number'?'min="1" step="1" max="99999999"':'maxlength="200"')+' id="'+key+'" placeholder="'+tip+'"></label>'
 const dropdown=(id,label,options)=>select(id,label,options,'').replace('<select','<span class="select38"><span aria-hidden="true"></span>'+I('down')+'<select').replace('</select>','</select></span>')
 const route=new URL('.',location.href)
 const link=r=>r.slug==='loft-ogyust-roden'?new URL('../pick44/map/loft/',document.baseURI).href:new URL('#hall-'+r.slug,route).href
 const fmt=n=>n.toLocaleString('ru-RU')
 const halls47=new Set(["hall-70000001029885452","hall-ap-andy-hall", "hall-ap-arhitayp", "hall-ap-backyard-hall", "hall-ap-blade-loft", "hall-ap-bogema-loft-frame", "hall-ap-chateau-loft", "hall-ap-cindy-hall", "hall-ap-cross-hall-v-loft8", "hall-ap-grace-loft", "hall-ap-itten-hall", "hall-ap-loft-angeles", "hall-ap-loft-gustav-klimt", "hall-ap-loft-klod-mone", "hall-ap-loft-krasnyy-oktyabr", "hall-ap-loft-malevich", "hall-ap-loft-salvador-dali", "hall-ap-loft-svoe-pole", "hall-ap-loft-van-gog", "hall-ap-long-hall", "hall-ap-lyumer-holl", "hall-ap-mondrian-loft", "hall-ap-montblanc-hall", "hall-ap-morrison-loft", "hall-ap-moskovskiy-rechnoy-yaht-klub", "hall-ap-outloft", "hall-ap-ploshchadka-vesna-krasnyy-zal", "hall-ap-ploshchadka-vesna-siniy-zal", "hall-ap-ratusha-hall", "hall-ap-rothschild-s-hall", "hall-ap-royal-blanc-loft", "hall-ap-sikret-loft", "hall-ap-sky-loft", "hall-ap-town-hall", "hall-ap-villa-mr-pinky", "hall-ap-welcome-hall-v-loft8", "hall-ap-wood-hall"])
 const albums48=new Set(["gallery-a53", "ag-loft-yauza", "agnostic-loft", "ajdabaran", "alibi-loft", "amaks-novaya-istra", "amalteya-hall", "amberwood-house", "anima", "apple-hill-ploshchadka-yablonevyj-sad", "archiloft", "arena-mnevniki", "art-banket-holl", "art-prostranstvo-bajres", "art-prostranstvo-free-time", "art-prostranstvo-kristofer", "art-prostranstvo-tajnaya", "art-prostranstvo-vnutrishou", "artiko-holl", "atlas-event-hall", "atrium-hlebnogo-doma", "avantage-loft", "avignone", "azimut-loft", "banketnyj-zal-arsenal", "banketnyj-zal-boyarskij", "banketnyj-zal-fun-forest", "banketnyj-zal-galereya", "banketnyj-zal-malinovka", "banketnyj-zal-massimo", "banketnyj-zal-renessans", "banketnyj-zal-sadko", "banketnyj-zal-zabava", "banketnyy-kompleks-dream-city", "banketnyy-zal-40y-meridian", "banketnyy-zal-allyur", "banketnyy-zal-artdeko", "banketnyy-zal-bangalo", "banketnyy-zal-barhatnyy", "banketnyy-zal-estet", "banketnyy-zal-favorit", "banketnyy-zal-grafskiy", "banketnyy-zal-kadril", "banketnyy-zal-kaminnyy", "banketnyy-zal-kantri", "banketnyy-zal-klassik", "banketnyy-zal-legenda", "banketnyy-zal-novahoff", "banketnyy-zal-olimp", "banketnyy-zal-omega-rooftop", "banketnyy-zal-pegas", "banketnyy-zal-river-loft", "banketnyy-zal-vesna-novaya-riga", "banketnyy-zal-zolotoy-sazan", "banksy-hall", "bar-chernovar", "barokko-sky-uyut-u-kamina", "baza-otdyha-round-lake", "bazhenovskij-i-kazakovskij-zaly", "berezki-club", "biznestsentr-skolteh", "biznestsentr-tumo", "blackwood-house", "bogema-loft-balance", "bogema-loft-bronza", "bogema-loft-idealista", "bogema-loft-multiroom", "braining-bar", "cao-loft-loft-i", "city-retreat-club", "contrabanda-hall-v-loft5", "crossstudio-zal-baykal", "crystal-ballroom", "cube-moscow", "dilekat-hall", "dom-kultury-fotofaktura", "dom-kultury-kristall", "dom-kultury-rassvet", "dvorec-opernyj-dom", "ekaterininskij-zal", "empire-sky-loft", "erzia-event", "event-hall-metelitsa", "event-ploshchadka-90floor", "event-port-yuzhnyy", "event-prostranstvo-bizi", "event-prostranstvo-strotskis", "flexity-ovchinnikovskaya", "format-loft", "futurione", "galereya-gari-tatincyana", "geo-loft", "giperkub", "hall-14", "hlebozavod-9-boylernaya", "hotel-loft-restaurant-", "iksha-river-club", "iventprostranstvo-loft10", "kafe-anderson-zal-las-palmas", "kafe-anderson-zal-lev-tolstoj", "kafe-anderson-zal-lyudvig", "kafe-igrovaya-na-lune", "kafe-vishnevyy-sad", "kafe-yason", "kaminnyj-zal-anglijskogo-kluba", "kampus-mshu-skolkovo", "karaoke-klub-tretyakov-kaminnyy-zal", "kinokontsertnyy-kompleks-mosfilm", "kinozal-moskino-tula", "konferenc-zal-gustav-klimt", "konferenc-zal-megapolis-hall", "konferenc-zal-otel-aeropolis", "konferenc-zal-pushkin", "konferenc-zal-shchepkin", "konferenc-zal-skryabin", "konferents-zal-v-sanatorii-erino", "konferentszal-matreshka-v-skolkovo", "konferentszal-v-otele-astro-plaza", "konnosportivnyy-klub-na-begovoy", "kontsertnyy-zal-barviha-luxury-village", "kontsertnyy-zal-base", "kulturnyy-centr-hlebozavod-9", "lado", "lampa-studios-zal-edison", "lapino-event-hall", "laundzh-zona-v-klube-cosmos-lounge", "loft-amedeo-modilyani", "loft-anri-russo", "loft-atmosfera", "loft-egon-shile", "loft-idealista", "loft-kak-dela", "loft-kandinskij", "loft-korolevstvo-prazdnikov", "loft-kosmos", "loft-laboratoriya", "loft-los", "loft-na-kurskoy", "loft-na-serpuhovskoy", "loft-ogyust-roden", "loft-pablo-pikasso", "loft-partiya", "loft-port-365", "loft-prostranstvo-goelro", "loft-rene-magritt", "loft-show-today", "loft-skazka", "loft-stanciya-2025-zal-void", "loft-studiya-l8", "loft-yoo", "loft-yunost", "loft-zefirka", "loftprostranstvo-gold", "loftprostranstvo-neft", "loftprostranstvo-parallel", "luna-i-lotos", "magnus-locus", "mahogany-terrace", "main-hall-v-loft8", "mango-house", "manufaktura-15", "marea", "mason-stone", "maybe-loft-zal-gallery", "mira-hall", "mnogofunktsionalnyy-plyazh-uletay", "modus-hall", "multiformatnyy-loft-pro-platforma", "muzey-russkogo-imressionizma", "muzeyusadba-muravevyhapostolov", "muzykalnyy-teatr-gelikonopera", "nastroenie-loft", "natsionalnyy-konnyy-park-rus", "nauka-mai-stadion", "norrland-loft", "omega-belorusskaya-bounce", "orbita-den-i-noch", "osnovnoy-zal-osobnyaka-yusupovyh", "osobnyak-dashkova", "osobnyak-leman-bolshoj-banketnyj-zal", "osobnyak-na-maloj-ordynke", "osobnyak-na-volhonke", "osobnyak-saltykova-bolshoj-banketnyj-zal", "osobnyak-smirnovyh", "otel-standart-zal-lunohod", "panoramnyj-zal-artiland", "park-matreshka", "park-skazka", "pavilon-38-biznes-tehnograd", "ploshchadka-vesna-belyy-zal", "pravda-event", "pticy-i-pchely-bolshoj-banketnyj-zal", "republic-hall", "restoran-1812", "restoran-bar-konservatoriya", "restoran-bellini", "restoran-fisherix", "restoran-fusion", "restoran-hata-tradicionnyy-zal", "restoran-hata-zal-uyutnyy-cherdak", "restoran-imperiya-zal-vostochnyj", "restoran-karaoke-skazka-lounge", "restoran-kubdari", "restoran-navolne", "restoran-nebesnyj-tihohod", "restoran-poshablim", "restoran-rivera", "restoran-verdi", "restorannyj-zal-barhat", "restorannyy-zal-just-residence", "restorannyy-zal-vremya-est", "river-palace-banketnyy-teplohod", "rockefellers-hall", "sistema-gallery", "skolkovo-arena", "skynia-hall", "small-hall-v-loft5", "soglasie-hall", "soluxe-hotel-zal-pekin", "stadion-kurchatovets", "stadion-salyut", "straykbolnyy-poligon-v-domodedovo", "studio-holl", "sunny-bay", "tancevalnyy-zal-vdohnovenie", "tavricheskij-zal", "teatr-na-trubnoy", "teatr-vishnevyy-sad", "the-field", "the-great-yakimanka-hall", "the-white-park-bolshoj-shater", "tsentr-razvitiya-sreda-vozmozhnostey", "uchebnovystavochnyy-kompleks-timiryazev", "usadba-baryshnikova", "usadba-generala-orlova", "usadba-roden", "usadba-vasilchikovyh-na-bnikitskoy", "usadba-zubovyh", "vk-stadium", "vorobevy-holl", "voronin-loft", "vs-arena-club", "vystavochnyy-kompleks-art-space", "white-podium", "yaht-klub-komandor", "yaht-klub-neptun", "yahtklub-gals", "yarovit-loft", "zafferano-loft", "zal-biblioteka", "zal-mansarda", "zal-sargsyan", "zal-shale", "zal-zimnij-sad"])
 const gallery47=r=>{
  const first=r.photo.match(/\/(?:apple-hill-ploshchadka-dvorik|iskraholl-banketnyy-zal)-([123])\.jpg$/)
  const plain=halls47.has(r.photo.split('/').pop().replace(/\.jpg$/,''))
  const stem=r.photo.split('/').pop().replace(/\.webp$/,'')
  const extra=r.photo.endsWith('.webp') && albums48.has(stem)
  if(!first&&!plain&&!extra)return ''
  return '<div class="roll47" data-extra="'+(extra?stem:'')+'" data-plain="'+Number(plain)+'" data-first="'+(first?first[1]:1)+'" data-pos="0" role="group" aria-label="Фотографии площадки"><button type="button" aria-label="Предыдущая фотография" data-step47="-1">‹</button><span aria-live="polite">1 из 3</span><button type="button" aria-label="Следующая фотография" data-step47="1">›</button></div>'
 }
 outlet.addEventListener('click',e=>{
  const control=e.target.closest('button[data-step47]')
  if(!control)return
  const group=control.closest('.roll47'), link=group.parentElement.querySelector('.photo38'), img=link.querySelector('img')
  const pos=(Number(group.dataset.pos)+Number(control.dataset.step47)+3)%3
  const num=(Number(group.dataset.first)-1+pos)%3+1
  const stem=group.dataset.extra
  const src=stem?new URL(num===1?'venuephotos/'+stem+'.webp':'venuephotos/sets48/'+stem+'-'+num+'.jpg',document.baseURI).href:group.dataset.plain==='1'
    ? link.href.replace(/(?:-[23])?\.jpg$/,(num===1?'':'-'+num)+'.jpg')
    : link.href.replace(/[123]\.jpg$/,num+'.jpg')
  group.dataset.pos=String(pos)
  group.querySelector('span').textContent=(pos+1)+' из 3'
  img.alt=img.alt.split(' · фото ')[0]+' · фото '+(pos+1)
  link.href=src
  img.src=src
 })
 const medium=r=>r.photo
 ? '<a class="photo38" href="'+safe(r.photo)+'" target="_blank" rel="noopener"><img src="'+safe(r.photo)+'" width="720" height="424" alt="'+safe(r.name)+'" loading="lazy" decoding="async"></a>'+gallery47(r)
 : '<figure class="ill39"><img src="venue-art/'+r.art+'.svg" width="640" height="380" alt="'+safe(r.tip)+'" loading="lazy"><figcaption>Иллюстрация типа площадки</figcaption></figure>'
 const mapURL=r=>'https://yandex.ru/maps/?ll='+r.lon+'%2C'+r.lat+'&amp;pt='+r.lon+'%2C'+r.lat+'&amp;z=16'
 const description=r=>'<h3>'+(r.slug?'<a href="'+safe(link(r))+'">'+safe(r.name)+'</a>':safe(r.name))+'</h3>'+
 '<p>'+safe(r.address)+(r.metro?' · м. '+safe(r.metro):'')+'</p>'+
 '<div class="caps33">'+[r.tip,r.cap?'До '+word(r.cap,'гостя','гостей','гостей'):'Вместимость уточним',r.inside===true?'В пределах МКАД':r.km!=null?fmt(r.km)+' км от МКАД':r.region,...r.tags.map(t=>labels[t])].filter(Boolean).map(s=>'<span>'+safe(s)+'</span>').join('')+'</div><b>'+safe(r.price)+'</b>'
 const ask=r=>'<p class="perk44">При бронировании через нас скидка 5% и бесплатное администрирование на площадке.</p><button type="button" class="soft full" data-act="venueAsk" data-hall="'+safe(r.id)+'">Уточнить дату</button>'
 const card=r=>'<article data-card="'+safe(r.id)+'"><div class="media38">'+medium(r)+'</div><div class="tabs38" role="group" aria-label="'+safe(r.name)+'"><button type="button" aria-pressed="true" data-photo="'+safe(r.id)+'">'+icon+(r.photo?'Фото':'Вид')+'</button><button type="button" aria-pressed="false" data-map="'+safe(r.id)+'">'+tabIcon+'Карта</button></div>'+description(r)+ask(r)+'</article>'
 function start(records){
  const rows=records.map(([slug,name,photo,m,cap,region,tip,city,metro,fee,unit,price,,id,[lat,lon,inside,km],address,art])=>{
   const tags=m?m.split(' '):[]
   return {id,slug,name,photo,tags,cap,region,tip,city,metro,fee,unit,price,lat,lon,inside,km,address,art,
    title:fold(name),index:fold([name,address,city,metro].join(' ')),...project(lat,lon)}
  })
  const byId=new Map(rows.map(r=>[r.id,r]))
  const tagList=[...new Set(rows.flatMap(r=>r.tags))].filter(t=>labels[t]).map(t=>[t,labels[t]])
  const where=[['','Все районы'],['in','В пределах МКАД'],['out','За МКАД'],...list(rows.map(r=>r.region))]
  outlet.innerHTML='<form id="hallFilters">'+
   input('place','Название, адрес или метро','Например, River','search')+
   '<button class="results38" type="submit" hidden></button>'+
   input('guests','Гостей','Сколько человек?')+
   dropdown('kind','Тип площадки',[['','Все типы'],...list(rows.map(r=>r.tip))])+
   (tagList.length?dropdown('ev','Особенности',[['','Все особенности'],...tagList]):'')+
   dropdown('zone','Район или зона',where)+
   dropdown('city39','Город или посёлок',[['','Все города'],...list(rows.map(r=>r.city))])+
   dropdown('km33','За МКАД по прямой',[['','Любое расстояние'],...[5,10,15,20,30,50,80,100].map(n=>[n,'До '+n+' км'])])+
   dropdown('metro39','Метро',[['','Все станции'],...list(rows.map(r=>r.metro))])+
   '<button class="extra38" aria-controls="budget38" aria-expanded="false" type="button">Бюджет и время '+I('down')+'</button>'+
   '<button class="added33" aria-pressed="false" type="button">Только с фото</button>'+
   '<button type="reset" class="reset">Сбросить фильтры</button>'+
   '<div id="budget38" hidden>'+input('fee','Бюджет на гостя, ₽','Без ограничений')+input('hours','Часов аренды','Укажите время')+'</div>'+
   '<p id="hallHint"></p></form><div class="hallSummary"><strong aria-live="polite"></strong><span></span><button type="button" class="soft toggle39" aria-pressed="false" aria-controls="onMap39">'+tabIcon+'На карте</button></div><div id="onMap39" hidden></div><div class="hallGrid"></div><div class="hallActions"></div>'
  const form=$('#hallFilters'),photo=$('.added33'),grid=$('.hallGrid'),onMap=$('#onMap39'),toggle=$('.toggle39'),summary=$('.hallSummary')
  const fields=[...form.querySelectorAll('input,select')]
  let limit=6,current=[],map,focusedSlug=''
  const withPhotos=()=>photo.getAttribute('aria-pressed')==='true'
  const budgetOpen=open=>{$('#budget38').hidden=!open;$('.extra38').setAttribute('aria-expanded',String(open))}
  $('.extra38').onclick=()=>budgetOpen($('#budget38').hidden)
  outlet.prepend(onMap)
  onMap.hidden=false
  map=makeMap(onMap,rows.length)
  const expand=document.createElement('button')
  expand.type='button';expand.className='expand44'
  onMap.append(expand)
  const counter=document.createElement('span')
  counter.className='counter44';onMap.append(counter)
  const closeCard=document.createElement('button')
  closeCard.type='button';closeCard.className='closeCard44'
  closeCard.setAttribute('aria-label','Закрыть карточку')
  closeCard.textContent='×';onMap.append(closeCard)
  closeCard.onclick=()=>{onMap.classList.remove('cardOpen');map.paint()}
  function label(full){
    expand.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(full?'M5 5l14 14M19 5L5 19':'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6')+'"/></svg>'+(full?'Свернуть карту':'Развернуть карту')
    expand.setAttribute('aria-expanded',String(full))
  }
  label(false)
  const isFull=()=>onMap.classList.contains('full44')
  function showMap(on,active,restore=false){
    if(isFull()===on)return
    if(on&&!restore)history.pushState({...history.state,full44:true},'',location.href)
    onMap.classList.toggle('full44',on)
    document.documentElement.classList.toggle('lock44',on)
    onMap.classList.remove('cardOpen')
    label(on)
    map.set(current,active)
    expand.focus({preventScroll:true})
  }
  function collapse(){if(history.state?.full44)history.back();else showMap(false)}
  window.addEventListener('popstate',()=>{if(isFull())showMap(false);else if(history.state?.full44)showMap(true,null,true)})
  window.addEventListener('keydown',e=>{
    if(!isFull()||document.querySelector('dialog[open]'))return
    if(e.key==='Escape')collapse()
    if(e.key==='Tab'){
      const items=Array.from(onMap.querySelectorAll('button:not(:disabled),a,[tabindex="0"]')).filter(el=>el.offsetWidth)
      if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus()}
      else if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus()}
    }
  })
  expand.onclick=()=>isFull()?collapse():showMap(true)
  toggle.onclick=()=>showMap(true)
  function draw(){
   for(const el of form.querySelectorAll('select'))el.parentElement.firstElementChild.textContent=el.selectedOptions[0]?.textContent||''
   const o=Object.fromEntries(fields.map(e=>[e.id,e.value]))
   const g=Number(o.guests),h=Number(o.hours)
   const valid=(!o.fee||g>0)&&form.checkValidity()
   const each=r=>r.unit==='chel'?r.fee:r.unit==='chas'&&h?r.fee*h/g:r.unit==='8ch'&&h<=8?r.fee/g:Infinity
   const q=fold(o.place),terms=o.place.split(/[^а-яА-ЯёЁa-zA-Z0-9]+/).map(fold).filter(Boolean)
   const similar=/^(?:x|h|iks)river(?:klab)?$/.test(q)&&!rows.some(r=>r.title===q)
   const result=rows.filter(r=>valid&&(!focusedSlug||r.slug===focusedSlug)&&(!withPhotos()||r.photo)&&
    (!o.ev||r.tags.includes(o.ev))&&(!g||r.cap>=g)&&(!o.kind||r.tip===o.kind)&&(!o.metro39||r.metro===o.metro39)&&
    (!o.zone||o.zone==='out'&&r.inside===false||o.zone==='in'&&r.inside===true||r.region===o.zone)&&
    (!o.city39||r.city===o.city39)&&(!o.km33||r.km>0&&r.km<=+o.km33)&&
    (!q||r.title.includes(q)||r.index.includes(q)||terms.length&&terms.every(t=>r.index.includes(t))||similar&&r.title.includes('riverklab'))&&
    (!o.fee||r.fee>0&&each(r)<=+o.fee))
   const rank=r=>!q?0:r.title===q?0:r.title.startsWith(q)?1:r.title.includes(q)?2:3
   result.sort((a,b)=>rank(a)-rank(b)||(g?a.cap-b.cap:0)||(o.zone==='out'?(a.km??Infinity)-(b.km??Infinity):0)||Number(!!b.photo)-Number(!!a.photo))
   current=result
   const count=valid?word(result.length,'площадка','площадки','площадок').replace(/^(\d)(\d{3}) /,'$1 $2 '):'Уточните число гостей и бюджет'
   $('.hallSummary strong').textContent=count
   $('.hallSummary span').textContent=similar&&result.length?'Похожие названия':''
   $('#hallHint').textContent=!valid?'Для расчёта на гостя укажите число гостей и проверьте сумму.':o.fee?'Для сравнения берём цены за гостя и за 8 часов. '+(h?'Почасовую аренду считаем за '+word(h,'час','часа','часов')+'.':'Для почасовой аренды укажите время.'):'Вместимость указана для площадки в целом. Рассадку и свободные даты уточнит менеджер.'
   $('.results38').hidden=!o.place
   $('.results38').textContent=(result.length?'Показать ':'')+count+' ↓'
   if(q&&result.length<=12)limit=Math.max(limit,result.length)
   grid.innerHTML=result.slice(0,limit).map(card).join('')
   $('.hallActions').innerHTML=result.length>limit?'<button class="soft full" type="button">Показать ещё</button>':valid&&!result.length?'<p>Измените фильтры или обратитесь за подбором.</p>'+B('contact','Спросить у менеджера','btn ink full'):''
   if($('.hallActions .soft'))$('.hallActions .soft').onclick=()=>{limit+=12;draw()}
   toggle.hidden=!result.length
   counter.textContent=count;map.set(current)
  }
  function saveFilters(){
   const params=new URLSearchParams()
   for(const field of fields)if(field.value)params.set(field.id,field.value)
   if(withPhotos())params.set('foto','1')

   history.replaceState(history.state,'',route.href+'#'+(params.size?'pick='+params:'venueOutput'))
  }
  function apply(){
   focusedSlug=''
   limit=6;draw();saveFilters()
  }
  form.oninput=e=>{
   if(e.target.id==='km33'&&e.target.value)$('#zone').value='out'
   if(e.target.id==='zone'&&e.target.value!=='out')$('#km33').value=''
   apply()
  }
  photo.onclick=()=>{photo.setAttribute('aria-pressed',String(!withPhotos()));apply()}
  form.onsubmit=e=>{e.preventDefault();summary.scrollIntoView()}
  form.onreset=e=>{e.preventDefault();photo.setAttribute('aria-pressed','false');budgetOpen(false);fields.forEach(f=>f.value='');apply()}
  outlet.addEventListener('click',e=>{
   const b=e.target.closest('button')
   if(!b)return
   if(b.dataset.map){
    const r=byId.get(b.dataset.map)
    const media=b.parentElement.previousElementSibling
    b.setAttribute('aria-pressed','true');b.previousElementSibling.setAttribute('aria-pressed','false')
    singleMap(media,r,()=>{showMap(true,r)})
   }else if(b.dataset.photo){
    b.setAttribute('aria-pressed','true');b.nextElementSibling.setAttribute('aria-pressed','false')
    b.parentElement.previousElementSibling.innerHTML=medium(byId.get(b.dataset.photo))
   }else if(b.dataset.hall){
    const r=byId.get(b.dataset.hall)
    const note=[r.name+', '+r.address+'.','Прошу уточнить стоимость и свободные даты.',$('#guests').value?'Гостей '+$('#guests').value+'.':'',$('#fee').value?'Бюджет на гостя до '+price(+$('#fee').value)+'.':'',$('#hours').value?'Аренда на '+word(+$('#hours').value,'час','часа','часов')+'.':''].filter(Boolean).join(' ')
    orderComment=note
    if($('#guests').value)nGuests=$('#guests').value
    openLead20(note)
   }
  })
  function follow(){
   const hash=location.hash
   const params=new URLSearchParams(hash.startsWith('#pick=')?hash.slice(6):location.search)
   const slug=hash.match(/^#hall[-=]([a-z0-9_-]+)$/i)?.[1]
   const target=slug&&rows.find(r=>r.slug===slug)
   focusedSlug=target?.slug||''
   photo.setAttribute('aria-pressed',String(!target&&params.get('foto')==='1'))
   for(const el of fields){
    const val=target?'':params.get(el.id)
    el.value=val&&(el.type==='search'||el.tagName==='SELECT'&&[...el.options].some(o=>o.value===val)||/^\d{1,8}$/.test(val))?val:''
   }
   if(target)$('#place').value=target.name
   budgetOpen(!!($('#fee').value||$('#hours').value))
   draw()
   if(current.length&&(hash==='#map'||params.get('map')==='1'))showMap(true)
   else showMap(false)
   if(target){
    document.getElementById('directory38').open=false
    requestAnimationFrame(()=>summary.scrollIntoView({block:'start',behavior:'instant'}))
   }
  }
  window.addEventListener('hashchange',follow)
  follow()
 }
 // Стандартная проекция Web Mercator. Подложка OpenStreetMap.
 function project(lat,lon){return {x:(lon+180)/360,y:(1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2}}
 function tiles(layer,frame,x,y,z){
  const W=frame.clientWidth,H=frame.clientHeight,S=256*2**z
  const X=Math.round(x*S-W/2),Y=Math.round(y*S-H/2)
  const left=new Map([...layer.children].map(node=>[node.dataset.tile,node]))
  for(let i=Math.floor(X/256);i*256<X+W;i++)for(let j=Math.floor(Y/256);j*256<Y+H;j++){
   const k=z+'/'+i+'/'+j
   let img=left.get(k)
   if(!img){
    img=new Image(256,256);img.alt='';img.draggable=false;img.dataset.tile=k
    img.onerror=()=>{img.hidden=true;if(img.isConnected)frame.classList.add('offline39')}
    img.onload=()=>{if(img.isConnected&&!layer.querySelector('img[hidden]'))frame.classList.remove('offline39')}
    img.src='https://tile.openstreetmap.de/'+k+'.png'
    layer.append(img)
   }
   img.style.transform='translate('+(i*256-X)+'px,'+(j*256-Y)+'px)'
   left.delete(k)
  }
  left.forEach(img=>img.remove())
  return {W,H,S,X,Y}
 }
 const credits='<a class="credit39" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a><a class="osm44" href="https://www.openstreetmap.de/" target="_blank" rel="noopener">OSM.de</a>'
 const mapBase='<div class="tiles39" aria-hidden="true"></div><span class="offlineMessage39">Карта улиц недоступна</span>'
 function singleMap(container,r,expand){
  container.innerHTML='<div class="mini39">'+mapBase+'<i class="pin39" aria-hidden="true"></i>'+credits+'<button type="button" class="expand39">Развернуть карту</button></div>'
  const frame=container.firstElementChild
  function redraw(){tiles(frame.firstElementChild,frame,r.x,r.y,14)}
  redraw()
  frame.querySelector('button').onclick=expand
 }
 function makeMap(host,rowsCount){
  host.innerHTML='<div class="world39" tabindex="0" role="region" aria-label="Интерактивная карта площадок">'+mapBase+
   '<div class="markers39"></div><div class="controls39"><button aria-label="Приблизить" type="button">+</button><button aria-label="Отдалить" type="button">−</button><button aria-label="Показать все точки" type="button">'+tabIcon+'</button></div>'+credits+'</div><div class="focus39" aria-live="polite"></div>'
  const world=host.firstElementChild,panel=host.lastElementChild,layer=world.firstElementChild,markers=world.querySelector('.markers39')
  const [plus,minus,all]=world.querySelectorAll('.controls39 button')
  let points=[],x=0,y=0,z=8,active,drag,frame
  const bound=(n,min,max)=>Math.max(min,Math.min(max,n))
  const zoom=n=>{z=bound(n,5,18);paint()}
  function fit(group){
   if(!group.length)return
   const xs=group.map(r=>r.x),ys=group.map(r=>r.y)
   const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys)
   x=(left+right)/2;y=(top+bottom)/2
   z=bound(Math.floor(Math.log2(Math.min((world.clientWidth-52)/(right-left),(world.clientHeight-138)/(bottom-top))/256)),5,15)
   paint()
  }
  function focus(group,index){
   const r=group[index];active=r;host.classList.add('cardOpen')
   const nav=group.length<2?'':'<div class="switch39"><button type="button" aria-label="Предыдущая площадка">‹</button><span>'+fmt(index+1)+' из '+fmt(group.length)+'</span><button type="button" aria-label="Следующая площадка">›</button></div>'
   panel.innerHTML=nav+'<article><div class="media38">'+medium(r)+'</div>'+description(r)+'<a class="directions39" href="'+mapURL(r)+'" target="_blank" rel="noopener">Открыть в Яндекс Картах ↗</a>'+ask(r)+'</article>'
   panel.querySelectorAll('.switch39 button').forEach((b,i)=>b.onclick=()=>{
    focus(group,(index+(i?1:-1)+group.length)%group.length)
    x=active.x;y=active.y;paint()
    panel.querySelectorAll('.switch39 button')[i].focus({preventScroll:true})
   })
   panel.scrollTop=0
  }
  function paint(){
   if(host.hidden||!points.length)return
   const {W,H,S,X,Y}=tiles(layer,world,x,y,z)
   const groups=[]
   for(const r of points){
    const u=r.x*S-X,v=r.y*S-Y
    if(u<0||u>W||v<0||v>H)continue
    let cluster=groups.find(g=>Math.hypot(g.u-u,g.v-v)<(host.classList.contains("full44")?62:86))
    if(!cluster){cluster={u,v,rows:[]};groups.push(cluster)}
    cluster.rows.push(r)
   }
   markers.replaceChildren()
   for(const g of groups){
    const group=g.rows,total=group.length,selected=group.includes(active)
    const b=document.createElement('button')
    b.type='button';b.className='marker39'+(total===1?' one39':'')+(selected?' active39':'')
    b.dataset.count=total;if(total>=1000)b.dataset.dense=""
    b.style.left=g.u+'px';b.style.top=g.v+'px'
    const name=total===1?group[0].name:word(total,'площадка','площадки','площадок')
    b.setAttribute('aria-label',name);b.title=name
    if(total>1)b.textContent=total
    else b.innerHTML='<i class="pin39" aria-hidden="true"></i>'
    b.onclick=()=>{
     if(!host.classList.contains('full44')) host.querySelector('.expand44').click()
     const r=group[0]
     const same=group.every(p=>p.x===r.x&&p.y===r.y)
     if(!same&&z<18){
      const old=z
      fit(group)
      if(z<=old)zoom(old+1)
      focus(group,0);paint()
     }else{
      focus(group,0)
      x=r.x;y=r.y;zoom(Math.max(15,z))

     }
    }
    markers.append(b)
   }
   minus.disabled=z<=5;plus.disabled=z>=18
  }
  plus.onclick=()=>zoom(z+1);minus.onclick=()=>zoom(z-1);all.onclick=()=>{host.classList.remove('cardOpen');fit(points)}
  world.addEventListener('keydown',e=>{
   const dx={ArrowLeft:-1,ArrowRight:1}[e.key]||0,dy={ArrowUp:-1,ArrowDown:1}[e.key]||0
   if(dx||dy){e.preventDefault();x+=dx*.5/2**z;y+=dy*.5/2**z;paint()}
   if(e.key==='+'||e.key==='-'){e.preventDefault();zoom(z+(e.key==='+'?1:-1))}
  })
  world.addEventListener('pointerdown',e=>{
   if(drag||e.target.closest('button,a')||e.button!==0)return
   drag={id:e.pointerId,x,y,a:e.clientX,b:e.clientY}
   world.setPointerCapture(e.pointerId)
  })
  world.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return
   x=bound(drag.x+(drag.a-e.clientX)/(256*2**z),0.56,0.65)
   y=bound(drag.y+(drag.b-e.clientY)/(256*2**z),0.27,0.35)
   if(!frame)frame=requestAnimationFrame(()=>{frame=null;paint()})
  })
  world.addEventListener('lostpointercapture',()=>{drag=null})
  new ResizeObserver(()=>{if(!host.hidden&&points.length)paint()}).observe(world)
  return {paint,set(list,r){
   points=list;host.dataset.total=list.length
   active=null;host.classList.remove('cardOpen');panel.replaceChildren()
   if(!list.length){markers.replaceChildren();return}
   if(r){
    const group=list.filter(p=>r.x===p.x&&r.y===p.y)
    focus(group,group.indexOf(r))
    x=r.x;y=r.y;zoom(15)
   }else if(!host.classList.contains('full44')&&list.length===rowsCount){
    const center=project(55.7558,37.6173);x=center.x;y=center.y;zoom(world.clientWidth>700?9:8)
   }else fit(list)
  }}
 }
 fetch(new URL('../pick44/map/venues.json?v=48',document.baseURI)).then(r=>r.json()).then(start).catch(err=>{
  console.error(err)
  outlet.innerHTML='<p>Подбор временно недоступен. Выберите площадку из списка ниже.</p>'
  document.getElementById('directory38').open=true
 })
})()
