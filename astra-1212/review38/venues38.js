function calendar(){show('Все поводы',calendarView(true),true)}
document.addEventListener('click',e=>{
 const current=e.target.closest('.dateTabs button')
 if(!current)return
 const group=current.closest('.dateTabs'),root=group.parentElement
 root.querySelector('.yearGrid').hidden=!!current.previousElementSibling
 root.querySelector('.noDate').hidden=!current.previousElementSibling
 for(const el of group.children){el.classList.toggle('selected',el===current);el.setAttribute('aria-pressed',String(el===current))}
})
if($('#coverPairs')){
 let choices=coverSet().split('')
 function refreshSelection(persist=false){
  const code=choices.join('')
  for(const el of $$('.choice'))el.setAttribute('aria-pressed',String(choices[el.dataset.index]===el.dataset.pic))
  $('#showCovers').href=new URL('?v=16&covers='+code+'#holidays',document.baseURI)
  if(persist){
   try{localStorage.setItem('ps-covers-v15',code)}catch{}
   const u=new URL(location.href);u.searchParams.set('covers',code);history.replaceState(null,'',u)
  }
 }
 $('#coverPairs').onclick=e=>{
  const choice=e.target.closest('button.choice')
  if(!choice)return
  choices[Number(choice.dataset.index)]=choice.dataset.pic
  refreshSelection(true)
 }
 $('#resetCovers').onclick=()=>{choices=standardCovers.split('');refreshSelection(true)}
 $('#copyCovers').onclick=()=>clipboard($('#showCovers').href)
 refreshSelection()
}

const ring33="290,481 301,485 313,487 355,491 364,490 392,472 406,461 446,426 474,394 477,389 479,377 471,338 478,309 481,231 478,184 475,169 405,103 382,84 337,78 320,72 298,62 289,61 266,65 255,69 228,89 215,95 194,99 178,108 169,116 163,126 159,140 162,158 155,197 146,213 143,221 142,266 144,278 157,318 173,340 179,357 193,386 240,456 246,462 290,481"
function initHalls(rows){
 const list=arr=>[...new Set(arr.filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ru')).map(x=>[x,x])
 const events=[['','Любое'],['svadba','Свадьба'],['den-rozhdeniya','День рождения'],['korporativ','Корпоратив'],['vypusknoj','Выпускной'],['konferenciya','Конференция'],['na-ulice','На улице']]
 const where=[['','Везде'],['in','В пределах МКАД'],['out','За МКАД'],['Москва','Москва'],['Подмосковье','Подмосковье'],['Центр Москвы','Центр Москвы'],...list(rows.map(r=>r[7]))]
 const directions=['Север','Северо-восток','Восток','Юго-восток','Юг','Юго-запад','Запад','Северо-запад']
 const input=(key,title,tip,type='number')=>'<label>'+title+'<input type="'+type+'" '+(type==='number'?'min="1" step="1"':'')+' id="'+key+'" placeholder="'+tip+'"></label>'
 const params=new URLSearchParams(location.search)
 const zone=['in','out'].includes(params.get('zone'))?params.get('zone'):''

 const photos38={"art-loft-dream":"venuephotos/art-loft-dream.webp","banketnyy-zal-40y-meridian":"venuephotos/banketnyy-zal-40y-meridian.webp","cao-loft-loft-i":"venuephotos/cao-loft-loft-i.webp","hotel-loft-restaurant-":"venuephotos/hotel-loft-restaurant-.webp","kafe-anderson-zal-las-palmas":"venuephotos/kafe-anderson-zal-las-palmas.webp","kaminnyj-zal-anglijskogo-kluba":"venuephotos/kaminnyj-zal-anglijskogo-kluba.webp","konferenc-zal-shchepkin":"venuephotos/konferenc-zal-shchepkin.webp","loft-ogyust-roden":"venuephotos/loft-ogyust-roden.webp","loft-rene-magritt":"venuephotos/loft-rene-magritt.webp","loftprostranstvo-parallel":"venuephotos/loftprostranstvo-parallel.webp","marea":"venuephotos/marea.webp","orbita-den-i-noch":"venuephotos/orbita-den-i-noch.webp","prostranstvo-backroom":"venuephotos/prostranstvo-backroom.webp","restoran-nebesnyj-tihohod":"venuephotos/restoran-nebesnyj-tihohod.webp","usadba-vasilchikovyh-na-bnikitskoy":"venuephotos/usadba-vasilchikovyh-na-bnikitskoy.webp","usadba-zubovyh":"venuephotos/usadba-zubovyh.webp","white-podium":"venuephotos/white-podium.webp","konferents-zal-v-sanatorii-erino":"venuephotos/konferents-zal-v-sanatorii-erino.webp","banketnyj-zal-sadko":"venuephotos/banketnyj-zal-sadko.webp","braining-bar":"venuephotos/braining-bar.webp","geo-loft":"venuephotos/geo-loft.webp","konferentszal-v-otele-astro-plaza":"venuephotos/konferentszal-v-otele-astro-plaza.webp","loft-kak-dela":"venuephotos/loft-kak-dela.webp","palaty-a-d-drutskogo":"venuephotos/palaty-a-d-drutskogo.webp","yaht-klub-neptun":"venuephotos/yaht-klub-neptun.webp","banketnyj-zal-arsenal":"venuephotos/banketnyj-zal-arsenal.webp","banketnyy-zal-allyur":"venuephotos/banketnyy-zal-allyur.webp","restorannyy-zal-just-residence":"venuephotos/restorannyy-zal-just-residence.webp","voronin-loft":"venuephotos/voronin-loft.webp","restoran-1812":"venuephotos/restoran-1812.webp","banketnyy-zal-grafskiy":"venuephotos/banketnyy-zal-grafskiy.webp","contrabanda-hall-v-loft5":"venuephotos/contrabanda-hall-v-loft5.webp","kulinarnaya-studiya-accademia-del-gusto":"venuephotos/kulinarnaya-studiya-accademia-del-gusto.webp","loft-mikelandzhelo-buonarroti":"venuephotos/loft-mikelandzhelo-buonarroti.webp","malyy-zal-osobnyaka-yusupovyh":"venuephotos/malyy-zal-osobnyaka-yusupovyh.webp","nastroenie-loft":"venuephotos/nastroenie-loft.webp","restoran-verdi":"venuephotos/restoran-verdi.webp","kafe-vishnevyy-sad":"venuephotos/kafe-vishnevyy-sad.webp","a53secret-gallery":"venuephotos/gallery-a53.webp","agnostic-loft":"venuephotos/agnostic-loft.webp","ajdabaran":"venuephotos/ajdabaran.webp","alibi-loft":"venuephotos/alibi-loft.webp","art-banket-holl":"venuephotos/art-banket-holl.webp","azimut-loft":"venuephotos/azimut-loft.webp","banketnyj-zal-renessans":"venuephotos/banketnyj-zal-renessans.webp","banketnyy-zal-barhatnyy":"venuephotos/banketnyy-zal-barhatnyy.webp","banketnyy-zal-kadril":"venuephotos/banketnyy-zal-kadril.webp","banketnyy-zal-kantri":"venuephotos/banketnyy-zal-kantri.webp","biznestsentr-tumo":"venuephotos/biznestsentr-tumo.webp","city-retreat-club":"venuephotos/city-retreat-club.webp","clever-loft-classic":"venuephotos/clever-loft-classic.webp","dvorec-opernyj-dom":"venuephotos/dvorec-opernyj-dom.webp","empire-sky-loft":"venuephotos/empire-sky-loft.webp","kafe-yason":"venuephotos/kafe-yason.webp","konferenc-zal-pushkin":"venuephotos/konferenc-zal-pushkin.webp","laundzh-zona-v-klube-cosmos-lounge":"venuephotos/laundzh-zona-v-klube-cosmos-lounge.webp","loft-na-serpuhovskoy":"venuephotos/loft-na-serpuhovskoy.webp","loft-only-you":"venuephotos/loft-only-you.webp","luna-i-lotos":"venuephotos/luna-i-lotos.webp","magnus-locus":"venuephotos/magnus-locus.webp","small-hall-v-loft5":"venuephotos/small-hall-v-loft5.webp","tancevalnyy-zal-vdohnovenie":"venuephotos/tancevalnyy-zal-vdohnovenie.webp","tsentr-razvitiya-sreda-vozmozhnostey":"venuephotos/tsentr-razvitiya-sreda-vozmozhnostey.webp","tvoyokino":"venuephotos/tvoyokino.webp","usadba-generala-orlova":"venuephotos/usadba-generala-orlova.webp","usadba-roden":"venuephotos/usadba-roden.webp","bogema-loft-balance":"venuephotos/bogema-loft-balance.webp","loft-eyforiya":"venuephotos/loft-eyforiya.webp","art-prostranstvo-free-time":"venuephotos/art-prostranstvo-free-time.webp","crossstudio-zal-baykal":"venuephotos/crossstudio-zal-baykal.webp","hall-14":"venuephotos/hall-14.webp","kafe-anderson-zal-lyudvig":"venuephotos/kafe-anderson-zal-lyudvig.webp","loft-anri-russo":"venuephotos/loft-anri-russo.webp","loft-atmosfera":"venuephotos/loft-atmosfera.webp","loft-korolevstvo-prazdnikov":"venuephotos/loft-korolevstvo-prazdnikov.webp","loft-laboratoriya":"venuephotos/loft-laboratoriya.webp","loft-skazka":"venuephotos/loft-skazka.webp","loft-u-dyadi-sashi":"venuephotos/loft-u-dyadi-sashi.webp","memory-place-zal-classic":"venuephotos/memory-place-zal-classic.webp","norrland-loft":"venuephotos/norrland-loft.webp","planeta-prazdnikov":"venuephotos/planeta-prazdnikov.webp","vibes-loft-party":"venuephotos/vibes-loft-party.webp","zal-biblioteka":"venuephotos/zal-biblioteka.webp","zal-sargsyan":"venuephotos/zal-sargsyan.webp","konferenc-zal-skryabin":"venuephotos/konferenc-zal-skryabin.webp","lampa-studios-zal-edison":"venuephotos/lampa-studios-zal-edison.webp","banketnyy-zal-kaminnyy":"venuephotos/banketnyy-zal-kaminnyy.webp","lado":"venuephotos/lado.webp","yarovit-loft":"venuephotos/yarovit-loft.webp","art-prostranstvo-kristofer":"venuephotos/art-prostranstvo-kristofer.webp","loft-farfor":"venuephotos/loft-farfor.webp","loft-studiya-l8":"venuephotos/loft-studiya-l8.webp","loft-yunost":"venuephotos/loft-yunost.webp","loft-zefirka":"venuephotos/loft-zefirka.webp","restoran-hata-tradicionnyy-zal":"venuephotos/restoran-hata-tradicionnyy-zal.webp","usadba-suhanovo":"venuephotos/usadba-suhanovo.webp","art-prostranstvo-bajres":"venuephotos/art-prostranstvo-bajres.webp","exit-loft":"venuephotos/exit-loft.webp","karaoke-klub-tretyakov-kaminnyy-zal":"venuephotos/karaoke-klub-tretyakov-kaminnyy-zal.webp","konferenc-zal-otel-aeropolis":"venuephotos/konferenc-zal-otel-aeropolis.webp","loft-by-volga":"venuephotos/loft-by-volga.webp","loft-kandinskij":"venuephotos/loft-kandinskij.webp","loft-kosmos":"venuephotos/loft-kosmos.webp","loft-stanciya-2025-zal-void":"venuephotos/loft-stanciya-2025-zal-void.webp","restoran-bellini":"venuephotos/restoran-bellini.webp","restorannyj-zal-barhat":"venuephotos/restorannyj-zal-barhat.webp","zal-mansarda":"venuephotos/zal-mansarda.webp","art-prostranstvo-tajnaya":"venuephotos/art-prostranstvo-tajnaya.webp","bogema-loft-estetika":"venuephotos/bogema-loft-estetika.webp","loft-pablo-pikasso":"venuephotos/loft-pablo-pikasso.webp","restoran-hata-belyy-zal":"venuephotos/restoran-hata-belyy-zal.webp","restoran-karaoke-skazka-lounge":"venuephotos/restoran-karaoke-skazka-lounge.webp","banketnyy-zal-bangalo":"venuephotos/banketnyy-zal-bangalo.webp","kafe-igrovaya-na-lune":"venuephotos/kafe-igrovaya-na-lune.webp","loft-show-today":"venuephotos/loft-show-today.webp","restoran-hata-zal-uyutnyy-cherdak":"venuephotos/restoran-hata-zal-uyutnyy-cherdak.webp","restoran-poshablim":"venuephotos/restoran-poshablim.webp","zal-zimnij-sad":"venuephotos/zal-zimnij-sad.webp","atrium-hlebnogo-doma":"venuephotos/atrium-hlebnogo-doma.webp","bar-chernovar":"venuephotos/bar-chernovar.webp","loft-amedeo-modilyani":"venuephotos/loft-amedeo-modilyani.webp","loft-egon-shile":"venuephotos/loft-egon-shile.webp","loft-tvoy-prazdnik":"venuephotos/loft-tvoy-prazdnik.webp","restoran-fisherix":"venuephotos/restoran-fisherix.webp","restoran-kubdari":"venuephotos/restoran-kubdari.webp","loft-dream-forest":"venuephotos/loft-dream-forest.webp","loft-los":"venuephotos/loft-los.webp","maybe-loft-zal-gallery":"venuephotos/maybe-loft-zal-gallery.webp","banketnyy-zal-artdeko":"venuephotos/banketnyy-zal-artdeko.webp","loftprostranstvo-grafit":"venuephotos/loftprostranstvo-grafit.webp","loftprostranstvo-neft":"venuephotos/loftprostranstvo-neft.webp","tancevalnyy-zal-monarh":"venuephotos/tancevalnyy-zal-monarh.webp","vs-arena-club":"venuephotos/vs-arena-club.webp","banketnyy-zal-klassik":"venuephotos/banketnyy-zal-klassik.webp","loftprostranstvo-gold":"venuephotos/loftprostranstvo-gold.webp","mason-stone":"venuephotos/mason-stone.webp","iskraholl-banketnyy-zal":"venuephotos/iskraholl-banketnyy-zal.webp","banketnyj-zal-malinovka":"venuephotos/banketnyj-zal-malinovka.webp","banketnyj-zal-massimo":"venuephotos/banketnyj-zal-massimo.webp","banketnyy-zal-legenda":"venuephotos/banketnyy-zal-legenda.webp","banketnyy-zal-loft-1978":"venuephotos/banketnyy-zal-loft-1978.webp","banketnyy-zal-pegas":"venuephotos/banketnyy-zal-pegas.webp","barokko-sky-uyut-u-kamina":"venuephotos/barokko-sky-uyut-u-kamina.webp","bogema-loft-idealista":"venuephotos/bogema-loft-idealista.webp","dom-kultury-fotofaktura":"venuephotos/dom-kultury-fotofaktura.webp","loft-idealista":"venuephotos/loft-idealista.webp","loft-partiya":"venuephotos/loft-partiya.webp","loft-port-365":"venuephotos/loft-port-365.webp","modus-hall":"venuephotos/modus-hall.webp","veranda-flava-event-dom":"venuephotos/veranda-flava-event-dom.webp","volga-hall":"venuephotos/volga-hall.webp","bogema-loft-bronza":"venuephotos/bogema-loft-bronza.webp","pticy-i-pchely-bolshoj-banketnyj-zal":"venuephotos/pticy-i-pchely-bolshoj-banketnyj-zal.webp","event-port-yuzhnyy":"venuephotos/event-port-yuzhnyy.webp","otel-standart-zal-lunohod":"venuephotos/otel-standart-zal-lunohod.webp","banketnyy-zal-favorit":"venuephotos/banketnyy-zal-favorit.webp","tavricheskij-zal":"venuephotos/tavricheskij-zal.webp","banketnyj-zal-schastlivye-vremena":"venuephotos/banketnyj-zal-schastlivye-vremena.webp","apple-hill-ploshchadka-dvorik":"venuephotos/apple-hill-ploshchadka-dvorik.webp","artiko-holl":"venuephotos/artiko-holl.webp","banketnyj-zal-fun-forest":"venuephotos/banketnyj-zal-fun-forest.webp","banketnyy-zal-novahoff":"venuephotos/banketnyy-zal-novahoff.webp","banketnyy-zal-olimp":"venuephotos/banketnyy-zal-olimp.webp","banketnyy-zal-river-loft":"venuephotos/banketnyy-zal-river-loft.webp","bogema-loft-multiroom":"venuephotos/bogema-loft-multiroom.webp","cube-moscow":"venuephotos/cube-moscow.webp","dilekat-hall":"venuephotos/dilekat-hall.webp","ekaterininskij-zal":"venuephotos/ekaterininskij-zal.webp","greygreen":"venuephotos/greygreen.webp","mj-hall":"venuephotos/mj-hall.webp","osobnyak-na-maloj-ordynke":"venuephotos/osobnyak-na-maloj-ordynke.webp","ploshchadka-vesna-belyy-zal":"venuephotos/ploshchadka-vesna-belyy-zal.webp","portal-event-space":"venuephotos/portal-event-space.webp","restoran-ararat":"venuephotos/restoran-ararat.webp","restoran-bar-konservatoriya":"venuephotos/restoran-bar-konservatoriya.webp","restorannyy-kompleks-kaluzhskaya-zastava":"venuephotos/restorannyy-kompleks-kaluzhskaya-zastava.webp","restorannyy-zal-vremya-est":"venuephotos/restorannyy-zal-vremya-est.webp","sistema-gallery":"venuephotos/sistema-gallery.webp","svoboda":"venuephotos/svoboda.webp","usadba-baryshnikova":"venuephotos/usadba-baryshnikova.webp","zafferano-loft":"venuephotos/zafferano-loft.webp","kafe-anderson-zal-lev-tolstoj":"venuephotos/kafe-anderson-zal-lev-tolstoj.webp","restoran-fusion":"venuephotos/restoran-fusion.webp","banketnyj-zal-zabava":"venuephotos/banketnyj-zal-zabava.webp","osobnyak-smirnovyh":"venuephotos/osobnyak-smirnovyh.webp","usadba-valuevo":"venuephotos/usadba-valuevo.webp","banketnyj-zal-boyarskij":"venuephotos/banketnyj-zal-boyarskij.webp","banketnyy-zal-zolotoy-sazan":"venuephotos/banketnyy-zal-zolotoy-sazan.webp","blackwood-house":"venuephotos/blackwood-house.webp","flexity-ovchinnikovskaya":"venuephotos/flexity-ovchinnikovskaya.webp","osobnyak-dashkova":"venuephotos/osobnyak-dashkova.webp","osobnyak-na-volhonke":"venuephotos/osobnyak-na-volhonke.webp","sk-royal-hotel-moscow":"venuephotos/sk-royal-hotel-moscow.webp","amaks-novaya-istra":"venuephotos/amaks-novaya-istra.webp","vorobevy-holl":"venuephotos/vorobevy-holl.webp","art-prostranstvo-vnutrishou":"venuephotos/art-prostranstvo-vnutrishou.webp","avignone":"venuephotos/avignone.webp","banketnyj-zal-galereya":"venuephotos/banketnyj-zal-galereya.webp","banketnyy-zal-ayvengo":"venuephotos/banketnyy-zal-ayvengo.webp","banketnyy-zal-myuzik-holl-lyudmily-sokolovoy":"venuephotos/banketnyy-zal-myuzik-holl-lyudmily-sokolovoy.webp","banketnyy-zal-vesna-novaya-riga":"venuephotos/banketnyy-zal-vesna-novaya-riga.webp","galereya-gari-tatincyana":"venuephotos/galereya-gari-tatincyana.webp","manufaktura-15":"venuephotos/manufaktura-15.webp","mira-hall":"venuephotos/mira-hall.webp","muzeyusadba-muravevyhapostolov":"venuephotos/muzeyusadba-muravevyhapostolov.webp","panoramnyj-zal-artiland":"venuephotos/panoramnyj-zal-artiland.webp","republic-hall":"venuephotos/republic-hall.webp","restoran-imperiya-zal-vostochnyj":"venuephotos/restoran-imperiya-zal-vostochnyj.webp","restoran-navolne":"venuephotos/restoran-navolne.webp","straykbolnyy-poligon-v-domodedovo":"venuephotos/straykbolnyy-poligon-v-domodedovo.webp","sunny-bay":"venuephotos/sunny-bay.webp","teatr-vishnevyy-sad":"venuephotos/teatr-vishnevyy-sad.webp","yaht-klub-komandor":"venuephotos/yaht-klub-komandor.webp","atlas-event-hall":"venuephotos/atlas-event-hall.webp","dom-kultury-rassvet":"venuephotos/dom-kultury-rassvet.webp","futurione":"venuephotos/futurione.webp","kinozal-moskino-tula":"venuephotos/kinozal-moskino-tula.webp","konferenc-zal-megapolis-hall":"venuephotos/konferenc-zal-megapolis-hall.webp","osnovnoy-zal-osobnyaka-yusupovyh":"venuephotos/osnovnoy-zal-osobnyaka-yusupovyh.webp","soglasie-hall":"venuephotos/soglasie-hall.webp","bazhenovskij-i-kazakovskij-zaly":"venuephotos/bazhenovskij-i-kazakovskij-zaly.webp","ag-loft-yauza":"venuephotos/ag-loft-yauza.webp","amberwood-house":"venuephotos/amberwood-house.webp","banketnyy-zal-omega-rooftop":"venuephotos/banketnyy-zal-omega-rooftop.webp","banksy-hall":"venuephotos/banksy-hall.webp","berezki-club":"venuephotos/berezki-club.webp","erzia-event":"venuephotos/erzia-event.webp","event-ploshchadka-90floor":"venuephotos/event-ploshchadka-90floor.webp","event-prostranstvo-bizi":"venuephotos/event-prostranstvo-bizi.webp","giperkub":"venuephotos/giperkub.webp","loft-na-kurskoy":"venuephotos/loft-na-kurskoy.webp","loft-prostranstvo-goelro":"venuephotos/loft-prostranstvo-goelro.webp","mahogany-terrace":"venuephotos/mahogany-terrace.webp","mango-house":"venuephotos/mango-house.webp","osobnyak-saltykova-bolshoj-banketnyj-zal":"venuephotos/osobnyak-saltykova-bolshoj-banketnyj-zal.webp","resto-bar-sofrino-park":"venuephotos/resto-bar-sofrino-park.webp","sportivnyy-stadion-meteor":"venuephotos/sportivnyy-stadion-meteor.webp","zal-shale":"venuephotos/zal-shale.webp","archiloft":"venuephotos/archiloft.webp","event-prostranstvo-strotskis":"venuephotos/event-prostranstvo-strotskis.webp","studio-holl":"venuephotos/studio-holl.webp","the-great-yakimanka-hall":"venuephotos/the-great-yakimanka-hall.webp","pavilon-38-biznes-tehnograd":"venuephotos/pavilon-38-biznes-tehnograd.webp","multiformatnyy-loft-pro-platforma":"venuephotos/multiformatnyy-loft-pro-platforma.webp","iksha-river-club":"venuephotos/iksha-river-club.webp","avantage-loft":"venuephotos/avantage-loft.webp","banketnyy-kompleks-dream-city":"venuephotos/banketnyy-kompleks-dream-city.webp","event-hall-metelitsa":"venuephotos/event-hall-metelitsa.webp","format-loft":"venuephotos/format-loft.webp","konferenc-zal-gustav-klimt":"venuephotos/konferenc-zal-gustav-klimt.webp","loft-yoo":"venuephotos/loft-yoo.webp","muzey-russkogo-imressionizma":"venuephotos/muzey-russkogo-imressionizma.webp","muzykalnyy-teatr-gelikonopera":"venuephotos/muzykalnyy-teatr-gelikonopera.webp","omega-belorusskaya-bounce":"venuephotos/omega-belorusskaya-bounce.webp","osobnyak-leman-bolshoj-banketnyj-zal":"venuephotos/osobnyak-leman-bolshoj-banketnyj-zal.webp","teatr-na-trubnoy":"venuephotos/teatr-na-trubnoy.webp","yaht-klub-burevestnik":"venuephotos/yaht-klub-burevestnik.webp","zagorodnyj-klub-k-club":"venuephotos/zagorodnyj-klub-k-club.webp","restoran-ponton":"venuephotos/restoran-ponton.webp","apple-hill-ploshchadka-yablonevyj-sad":"venuephotos/apple-hill-ploshchadka-yablonevyj-sad.webp","ag-loft-urban":"venuephotos/ag-loft-urban.webp","crystal-ballroom":"venuephotos/crystal-ballroom.webp","lovely-loft":"venuephotos/lovely-loft.webp","vystavochnyy-kompleks-art-space":"venuephotos/vystavochnyy-kompleks-art-space.webp","yahtklub-troitskoe":"venuephotos/yahtklub-troitskoe.webp","restoran-rivera":"venuephotos/restoran-rivera.webp","rockefellers-hall":"venuephotos/rockefellers-hall.webp","banketnyj-zal-astrus":"venuephotos/banketnyj-zal-astrus.webp","kampus-mshu-skolkovo":"venuephotos/kampus-mshu-skolkovo.webp","konferentszal-matreshka-v-skolkovo":"venuephotos/konferentszal-matreshka-v-skolkovo.webp","lapino-event-hall":"venuephotos/lapino-event-hall.webp","moskovskij-golf-klub-bolshoj-banketnyj-zal":"venuephotos/moskovskij-golf-klub-bolshoj-banketnyj-zal.webp","anima":"venuephotos/anima.webp","pravda-event":"venuephotos/pravda-event.webp","skolkovo-arena":"venuephotos/skolkovo-arena.webp","soluxe-hotel-zal-pekin":"venuephotos/soluxe-hotel-zal-pekin.webp","stadion-kurchatovets":"venuephotos/stadion-kurchatovets.webp","1930-moscow":"venuephotos/1930-moscow.webp","armatur":"venuephotos/armatur.webp","biznestsentr-skolteh":"venuephotos/biznestsentr-skolteh.webp","dom-kultury-kristall":"venuephotos/dom-kultury-kristall.webp","event-hall-danilovskiy":"venuephotos/event-hall-danilovskiy.webp","konnosportivnyy-klub-na-begovoy":"venuephotos/konnosportivnyy-klub-na-begovoy.webp","kontsertnyy-zal-barviha-luxury-village":"venuephotos/kontsertnyy-zal-barviha-luxury-village.webp","mnogofunktsionalnyy-plyazh-uletay":"venuephotos/mnogofunktsionalnyy-plyazh-uletay.webp","nauka-mai-stadion":"venuephotos/nauka-mai-stadion.webp","park-matreshka":"venuephotos/park-matreshka.webp","skynia-hall":"venuephotos/skynia-hall.webp","tehnopark-skolkovo":"venuephotos/tehnopark-skolkovo.webp","yahtklub-gals":"venuephotos/yahtklub-gals.webp","kulturnyy-centr-hlebozavod-9":"venuephotos/kulturnyy-centr-hlebozavod-9.webp","river-palace-banketnyy-teplohod":"venuephotos/river-palace-banketnyy-teplohod.webp","baza-otdyha-petrovskiy-bereg":"venuephotos/baza-otdyha-petrovskiy-bereg.webp","hlebozavod-9-boylernaya":"venuephotos/hlebozavod-9-boylernaya.webp","kinokontsertnyy-kompleks-mosfilm":"venuephotos/kinokontsertnyy-kompleks-mosfilm.webp","stadion-yantar":"venuephotos/stadion-yantar.webp","the-white-park-bolshoj-shater":"venuephotos/the-white-park-bolshoj-shater.webp","amalteya-hall":"venuephotos/amalteya-hall.webp","main-hall-v-loft8":"venuephotos/main-hall-v-loft8.webp","banketnyy-zal-estet":"venuephotos/banketnyy-zal-estet.webp","kontsertnyy-zal-base":"venuephotos/kontsertnyy-zal-base.webp","baza-otdyha-round-lake":"venuephotos/baza-otdyha-round-lake.webp","stadion-salyut":"venuephotos/stadion-salyut.webp","iventprostranstvo-loft10":"venuephotos/iventprostranstvo-loft10.webp","stadion-moskvich":"venuephotos/stadion-moskvich.webp","arena-mnevniki":"venuephotos/arena-mnevniki.webp","natsionalnyy-konnyy-park-rus":"venuephotos/natsionalnyy-konnyy-park-rus.webp","park-skazka":"venuephotos/park-skazka.webp","vk-stadium":"venuephotos/vk-stadium.webp","uchebnovystavochnyy-kompleks-timiryazev":"venuephotos/uchebnovystavochnyy-kompleks-timiryazev.webp","the-field":"venuephotos/the-field.webp"}
 document.querySelectorAll('#directory38 li[id]').forEach(li=>li.removeAttribute('id'))
 rows.forEach(r=>{r[2]=photos38[r[0]]||r[2].replace(/^\//,'')})
 const dropdown=(id,label,options,val='')=>select(id,label,options,val)
  .replace('<select','<span class="select38"><span aria-hidden="true"></span>'+I('down')+'<select')
  .replace('</select>','</select></span>')
 $('#venueOutput').innerHTML='<form id="hallFilters">'+
  input('place','Название, адрес или метро','Например, River','search')+
  '<button class="results38" type="submit" hidden></button>'+
  input('guests','Гостей','Сколько человек?')+
  dropdown('kind','Тип площадки',[['','Все типы'],...list(rows.map(r=>r[6]))])+
  dropdown('ev','Событие',events)+dropdown('zone','Район или зона',where,zone)+
  dropdown('road33','Шоссе',[['','Все шоссе'],...list(rows.map(r=>r[16]))])+
  dropdown('dir33','Направление',[['','Все направления'],...directions.map(d=>[d,d])])+
  dropdown('km33','От МКАД по прямой',[['','Любое расстояние'],...[5,10,15,20,30,50,80,100].map(n=>[n,'До '+n+' км'])])+
  '<button class="extra38" aria-controls="budget38" aria-expanded="false" type="button">Бюджет и время '+I('down')+'</button>'+
  '<button class="added33" aria-pressed="false" type="button">Новые площадки · '+rows.filter(r=>r[13]).length.toLocaleString('ru')+'</button>'+
  '<button type="reset" class="reset">Сбросить фильтры</button>'+
  '<div id="budget38" hidden>'+input('fee','Бюджет на гостя, ₽','Без ограничений')+input('hours','Часов аренды','5')+'</div>'+
  '<p id="hallHint"></p></form><div class="hallSummary"><strong aria-live="polite"></strong><span></span></div><div class="hallGrid"></div><div class="hallActions"></div>'
 const budget38=$('#budget38'),extra38=$('.extra38')
 function budgetOpen(open){budget38.hidden=!open;extra38.setAttribute('aria-expanded',String(open))}
 budgetOpen(params.has('fee')||params.has('hours'))
 extra38.onclick=()=>budgetOpen(budget38.hidden)

 const venueSearch=window.places37.index(rows.map(r=>[r[1],r[15]||r[5],null,null,null,r[8],r[16],null,r[0]]))
 $('#place').value=params.get('place')||''
 const form=$('#hallFilters'),newOnly=form.querySelector('.added33')
 const keys=['zone','km33','dir33','road33','ev','guests','kind','fee','hours']
 for(const id of keys){
  const el=form.querySelector('#'+id),v=params.get(id)
  if(v&&(el.tagName==='SELECT'?[...el.options].some(o=>o.value===v):/^[1-9]\d{0,7}$/.test(v)))el.value=v
 }
 if(nGuests&&!$('#guests').value&&!params.has('place'))$('#guests').value=nGuests
 let limit=6
 function toggle(on){newOnly.setAttribute('aria-pressed',String(on));limit=6}
 const added=()=>newOnly.getAttribute('aria-pressed')==='true'
 toggle(params.get('new')==='1')
 newOnly.onclick=()=>{toggle(!added());draw()}
 function hall33(r){
  const [x,y,dir,km]=r[14],loc=km===null?r[5]:dir+' · '+(km?('≈ '+km+' км от МКАД'):'в пределах МКАД')
  const road=r[16]&&!r[15].toLowerCase().includes(r[16].split(' ')[0].toLowerCase())?' · '+r[16]:''
  const address='<p>'+safe(r[15]+road)+'</p>'

  const dx=x-320,dy=y-267,dist=Math.hypot(dx,dy)||1
  const mx=km?129+dx*82/dist:129,my=km?82+dy*49/dist:85
  const pin='<path d="M'+mx+' '+my+'c-3-4-10-10-10-17a10 10 0 1 1 20 0c0 7-7 13-10 17" fill="#ed2e53" stroke="#fff" stroke-width="1.5"/><circle cx="'+mx+'" cy="'+(my-17)+'" r="3.5" fill="#fff"/>'
  const drawing=km?'<rect width="258" height="152" fill="#e1f4f4"/><g stroke="#badddb" stroke-width=".8" stroke-dasharray="3 3"><circle cx="129" cy="82" r="56"/><circle cx="129" cy="82" r="83"/><circle cx="129" cy="82" r="110"/></g><g transform="translate(129 82) scale(.16) translate(-320 -267)"><polygon points="'+ring33+'" fill="#fff" stroke="#008479" stroke-width="9"/></g><path d="M129 82 L'+mx+' '+my+'" stroke="#0c776c" stroke-dasharray="3 2" stroke-width="1.5"/><text x="129" y="85" font-size="11" font-weight="650" fill="#192739" text-anchor="middle" stroke="white" stroke-width="3" paint-order="stroke">Москва</text>':'<g transform="translate(129 85) translate('+(-x)+' '+(-y)+')"><image href="media/v23/moskva.svg" x="0" y="-340" width="640" height="1216"/><polygon points="'+ring33+'" fill="#d2f3ef" fill-opacity=".26" stroke="#009184" stroke-width="1.7"/></g>'

  const path='https://yandex.ru/maps/?text='+encodeURIComponent(r[5]+' '+r[15]+' '+r[1])
  const map='<a class="city33" href="'+safe(path)+'" target="_blank" rel="noopener noreferrer" hidden><svg aria-hidden="true" viewBox="0 0 258 152">'+(km===null?'':drawing+pin)+'</svg><span>Открыть в Яндекс Картах ↗</span></a>'
  const capacity=r[13]?Object.entries(r[13]).filter(([,n])=>n).map(([k,n])=>'<span>'+safe(k)+' до '+n+'</span>').join(''):r[4]?'<span>До '+r[4]+' гостей</span>':''
  const local='ploshchadki/?place='+encodeURIComponent(r[1])+'#hall-'+encodeURIComponent(r[0])
  const info='<div class="text38"><span>'+safe(r[5])+'</span><strong>'+safe(r[6])+'</strong>'+(r[4]?'<span>До '+safe(r[4])+' гостей</span>':'')+'</div>'
  const photo=r[2]?'<a class="photo38" href="'+safe(r[2])+'" target="_blank" rel="noopener noreferrer"><img src="'+safe(r[2])+'" width="720" height="424" alt="'+safe(r[1])+'" loading="lazy" decoding="async"></a>':''
  const camera='<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1"/><path d="M4 17l5-5 4 4 4-5 4 5"/></svg>'
  const marker='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/></svg>'
  const tabs='<div class="tabs38" role="group" aria-label="'+safe(r[1])+'"><button type="button" aria-pressed="true">'+(photo?camera+'Фото':'Площадка')+'</button><button type="button" aria-pressed="false">'+marker+'Карта</button></div>'
  const heading='<h3><a href="'+safe(local)+'">'+safe(r[1])+'</a></h3>'
  return '<div class="media38">'+(photo||info)+map+'</div>'+tabs+heading+address+'<div class="caps33"><span>'+safe(loc)+'</span>'+capacity+'</div>'
 }
 const grid=$('.hallGrid')
 grid.addEventListener('click',e=>{
   const button=e.target.closest('.tabs38 button')
   if(!button)return
   const tabs=button.parentElement,media=tabs.previousElementSibling
   Array.from(tabs.children).forEach((el,i)=>{
     el.setAttribute('aria-pressed',String(el===button))
     media.children[i].hidden=el!==button
   })
 })
 grid.addEventListener('error',e=>{
   const link=e.target.closest('.photo38')
   if(!link)return
   const fallback=document.createElement('div')
   fallback.className='text38';fallback.textContent=e.target.alt;fallback.hidden=link.hidden
   link.parentElement.nextElementSibling.firstElementChild.textContent='Площадка'
   link.replaceWith(fallback)
 },true)

 function draw(){
  for(const field of form.querySelectorAll('select'))field.parentElement.firstElementChild.textContent=field.selectedOptions[0]?.textContent||''
  const o=Object.fromEntries([...form.querySelectorAll('input,select')].map(e=>[e.id,e.value]))
  const url=new URL(location.href)
  for(const id of keys)if(o[id])url.searchParams.set(id,o[id]);else url.searchParams.delete(id)
  if(added())url.searchParams.set('new','1');else url.searchParams.delete('new')
  if(url.href!==location.href)history.replaceState(history.state,'',url.href)
  const g=Number(o.guests),h=Number(o.hours)||5
  const valid=(!o.fee||g>0)&&form.checkValidity()
  const each=r=>r[10]==='chel'?r[9]:r[10]==='chas'?r[9]*h/g:r[10]==='8ch'&&h<=8?r[9]/g:Infinity
  const cap=r=>!r[13]||!o.ev||o.ev==='na-ulice'?r[4]:o.ev==='konferenciya'?r[13]['Конференция']:o.ev==='korporativ'?Math.max(r[13]['Банкет'],r[13]['Фуршет']):r[13]['Банкет']
  const ranked=new Map((o.place?venueSearch(o.place):[]).map((r,i)=>[r[8],i]))
  if(o.place)url.searchParams.set('place',o.place);else url.searchParams.delete('place')
  if(url.href!==location.href)history.replaceState(history.state,'',url.href)
  const exactRiver=/^(river|ривер)$/i.test(o.place.trim())
  const result=rows.filter(r=>{
    if(exactRiver&&!/(^|[^a-zа-яё])(river|ривер)(?![a-zа-яё])/i.test([r[1],r[8],r[15],r[16]].join(' ')))return false
    const [, ,dir,km]=r[14]
    return valid&&(!added()||r[13])&&(!o.ev||r[3].split(' ').includes(o.ev))&&(!g||cap(r)>=g)&&
     (!o.zone||o.zone==='out'&&km>0||o.zone==='in'&&km===0||r[5]===o.zone||r[7]===o.zone||o.zone==='Москва'&&r[5]==='Центр Москвы')&&
     (!o.dir33||dir===o.dir33)&&(!o.road33||r[16]===o.road33)&&(!o.km33||km>0&&km<=+o.km33)&&
     (!o.kind||r[6]===o.kind)&&(!o.place||ranked.has(r[0])||matches(o.place,[r[1],r[8],r[15],r[16]].join(' ')))&&(!o.fee||r[9]>0&&each(r)<=+o.fee)
  })
  if(!o.place&&!g&&!keys.some(k=>o[k])&&!added()){
    const openings=new Map(['loft-ogyust-roden','banketnyy-zal-40y-meridian','geo-loft','usadba-vasilchikovyh-na-bnikitskoy','usadba-zubovyh','loftprostranstvo-parallel'].map((k,i)=>[k,i]));
    result.sort((a,b)=>(openings.get(a[0])??10)-(openings.get(b[0])??10));
  }
  result.sort((a,b)=>Number(!!b[2])-Number(!!a[2]))
  if(g)result.sort((a,b)=>cap(a)-cap(b))
  else if(o.zone==='out')result.sort((a,b)=>a[14][3]-b[14][3])
  if(o.place){
    const query=window.places37.norm(o.place)
    const priority=r=>window.places37.norm(r[1])===query?0:r[2]?1:2
    result.sort((a,b)=>priority(a)-priority(b)||(ranked.get(a[0])??100)-(ranked.get(b[0])??100))
  }
  $('.hallSummary strong').textContent=valid?word(result.length,'площадка','площадки','площадок').replace(/^(\d)(\d{3}) /,'$1 $2 '):'Уточните число гостей и бюджет'
  $('#hallHint').textContent=o.fee?'При выборе бюджета видны только площадки с ценой. Почасовую аренду считаем за '+word(h,'час','часа','часов')+'.':'Направление считаем от центра Москвы, расстояние от МКАД указано приблизительно.'
  $('.hallSummary span').textContent=/^(x|х|икс)[ ]*(river|ривер)/i.test(o.place)&&result.length?'Похожие названия':''
  $('.results38').hidden=!o.place
  $('.results38').textContent=(result.length?'Показать ':'')+$('.hallSummary strong').textContent+' ↓'
  if(o.place && result.length<=12)limit=Math.max(limit,result.length)
  $('.hallGrid').innerHTML=result.slice(0,limit).map(r=>'<article id="hall-'+safe(r[0])+'">'+hall33(r)+'<b>'+safe(r[11])+'</b>'+B('venueAsk','Уточнить дату','soft full')+'</article>').join('')
  $$('.hallGrid [data-act=venueAsk]').forEach((b,i)=>b.onclick=()=>{
    const r=result[i],t='Площадка «'+r[1]+'», '+r[15]+(o.ev?' ('+events.find(x=>x[0]===o.ev)[1]+')':'')+'. '+(o.fee?'Бюджет на гостя до '+price(o.fee)+'. ':'')+(o.hours?'Нужна аренда на '+word(h,'час','часа','часов')+'.':'Прошу уточнить стоимость и свободные даты.')
    orderComment=t
    if(g)nGuests=g
    stack(()=>contactPanel(t))
  })
  $('.hallActions').innerHTML=result.length>limit?B('moreHalls','Показать ещё','soft full'):valid&&!result.length?'<p>Измените фильтры или обратитесь за подбором.</p>'+B('contact','Спросить у менеджера','btn ink full'):''
  if($('.hallActions .soft'))$('.hallActions .soft').onclick=()=>{limit+=12;draw()}
 }
 form.oninput=e=>{
  if(e.target.id==='km33'&&e.target.value)$('#zone').value='out'
  if(e.target.id==='zone'&&e.target.value!=='out')$('#km33').value=''
  limit=6;draw()
 }
 form.onsubmit=e=>{e.preventDefault();$('.hallSummary').scrollIntoView()}
 form.onreset=e=>{e.preventDefault();toggle(false);budgetOpen(false);form.querySelectorAll('input,select').forEach(f=>f.value='');draw()}
 draw()
 if(location.hash.startsWith('#hall-'))document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
}
function kit(i){
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i]
 const note=[event,t,pl,[77,87,100,159,164].includes(i)?'На фото похожие модели':''].filter(Boolean).join(' · ')
 const photo='<div class="scene popScene">'+pic(url,n,'',false)+dots(pins[i]||[],Object.keys(content),[77,87,100,159,164].includes(i))+'</div>'
 const actions='<div class="kitRequest"><h3>Заказать набор</h3>'+quickForm()+'</div>'
 show(n,'<div class="kitLayout"><div class="kitSummary">'+photo+'<p class="desc">'+safe(note)+'</p><div class="total"><b>от '+price(p)+'</b><small>'+(daily(content)?'за сутки':'за набор')+(g?' · '+price(Math.round(p/g))+' на гостя при '+g+' чел.':'')+'</small></div>'+actions+'</div><div class="kitList"><h3>Состав набора</h3>'+linesOf(content)+'<p class="fine">Изменить количество и убрать лишнее можно в корзине. '+shipping16(p)+'</p>'+B('append:'+i,I('cart16')+'В корзину','btn ink full')+sharing(kitHref(i))+'</div></div>',true)
 modal.classList.add('kitOpen')
 wireForm($('dialog .quickForm'),()=>kitText(i))
}
function kitText(i){
 const v=packs[i]
 return 'Хочу заказать набор «'+v[0]+'» на '+v[2]+' чел. за сумму от '+price(v[6])+'.\n'+new URL(kitHref(i),document.baseURI).href
}
function pageOrder(){
 if(document.getElementById('packFinder')){
  return ['Помогите подобрать готовый набор.',document.getElementById('packFinder').dataset.request21,tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('#')[0]].filter(Boolean).join('\n')
 }
 const k=$('.seatDetail')?.dataset.key
 if(k){
  const count=Number($('#units').value)
  if(quote24(k))return [db[k][0]+extra18(k)+' · '+askText24(k,count)+(hasBrand18(k)?' '+($('#brand18')?.dataset.print||''):''),new URL(itemHref(k),document.baseURI).href].join('\n')
  if(notes24[k])return [db[k][0]+extra18(k)+", "+askText24(k,count)+". "+notes24[k],new URL(itemHref(k),document.baseURI).href].join("\n")
  if(k===whiteBar21)return [db[k][0]+(hasBrand18(k)?' с брендингом':'')+' · '+barEstimate21(count)+' Доставка отдельно.'+(hasBrand18(k)?' Печать по макету. '+($('#brand18').dataset.print||''):''),new URL(itemHref(k),document.baseURI).href].join('\n')
  if(hasBrand18(k))return [db[k][0]+' с брендингом · '+count+' шт. Аренда от '+price(count*db[k][1])+' за '+db[k][4]+' без доставки. Печать по макету. '+($('#brand18').dataset.print||''),new URL(itemHref(k),document.baseURI).href].join('\n')
  return [db[k][0]+extra18(k)+', '+count+amount22(k)+' за '+db[k][4]+'. Сумма от '+price(count*db[k][1])+' без доставки.',new URL(itemHref(k),document.baseURI).href].join('\n')
 }
 const event=$('[data-event]')?.dataset.event||mode
 const what=occName(event)||$('main[data-topic]')?.dataset.topic
 const branded=tender18(),own=new URLSearchParams(location.search).get('sku')
 if(branded&&document.getElementById('puff'))return ['Прошу рассчитать оформление.',branded,own&&Object.hasOwn(db,own)&&window.getPuffDesign?.().id===model19(own)?new URL(itemHref(own),document.baseURI).href:''].filter(Boolean).join('\n')
 return [what?'Интересует '+what+'.':'Подберите оборудование для мероприятия.',tender18(),cart.length?orderText().replace('Здравствуйте! ',''):'',location.href.split('?')[0]].filter(Boolean).join('\n')
}
function telegramText23(text){
 const link=new URL(contact.tg)
 if(link.hostname==='telegram.me')link.hostname='t.me'
 if(text)link.searchParams.set('text',text)
 return link.href
}
function connectChat(root,makeText){
 for(const a of root.querySelectorAll('.channel')){
  if(a.classList.contains('max')){
   a.href=contact.max
  }else if(a.classList.contains('telegram')){
   a.onclick=()=>{
    const initial=a.href
    a.href=telegramText23(makeText()||'')
    setTimeout(()=>{a.href=initial},0)
   }
  }
 }
}
function draftPreview(text){
 stack(()=>{
  show('Отправить заявку','<textarea class="draft" rows="5" aria-label="Текст заявки">'+safe(text)+'</textarea>'+messageLinks()+B('draft','Скопировать заявку '+I('copy'),'textLink full'))
  connectChat($('.sheet'),()=>$('.draft').value)
 })
}

function wireForm(form,info){
 const el=form.elements
 const create=(discount)=>{
  const phone=el.phone.value.trim(),person=el.client.value.trim(),event=''
  const hasData=!!(phone||person||event)
  if(phone){
   const num=phone.replace(/\D/g,'')
   el.phone.setCustomValidity(!/^[+()0-9 .-]+$/.test(phone)||num.length<10||num.length>15?'Проверьте номер телефона':'')
  }
  if(discount&&!form.reportValidity()||hasData&&(!el.consent.reportValidity()||phone&&!el.phone.reportValidity()))return ''
  if(!modal.open&&$('#units')&&!$('#units').reportValidity())return ''
  return ['Здравствуйте!'+(person?' Меня зовут '+person+'.':''),info(),event?'Событие: '+event:'',phone?'Телефон: '+phone:'',discount?'Хочу получить скидку 5% на заказ через форму.':''].filter(Boolean).join('\n')
 }
 el.phone.oninput=()=>el.phone.setCustomValidity('')
 form.onsubmit=e=>{e.preventDefault();const txt=create(true);if(txt)draftPreview(txt)}
 connectChat(form,()=>create(false))
  if(form.closest('.brandLead22'))form.querySelector('.telegram').href=telegramText23(create(false))
}
function quoteImage22(){
 const sku=document.querySelector('.seatDetail')?.dataset.key
 const stage=$('#puffCanvas')
 if(stage&&stage.width&&stage.height){
   try{
    const thumb=document.createElement('canvas')
    thumb.width=540
    thumb.height=Math.round(540*stage.height/stage.width)
    thumb.getContext('2d').drawImage(stage,0,0,thumb.width,thumb.height)
    return thumb.toDataURL('image/webp',.94)
   }catch{}
 }
 return sku&&db[sku]?urls(db[sku][3]):''
}
function openBranded22(note){
 const mini=quoteImage22()
 const sku=$('.seatDetail')?.dataset.key
 const d=window.getPuffDesign?.()
 const name=sku?db[sku][0]:d?.name||'Брендинг'
 let brief=note.replace(/^(Прошу рассчитать оформление\.|С брендингом:)\s*/i,'').replace(/^С брендингом:\s*/i,'')
 const request='Прошу рассчитать стоимость аренды и нанесения логотипа.\n'+brief
 stack(()=>{
   show('Рассчитать с брендингом','<div class="summary22">'+(mini?'<img alt="'+safe(name)+'" src="'+safe(mini)+'">':'')+'<p class="orderContext">'+safe(brief.replace(/https?:\/\/\S+/g,'').trim())+'</p></div><p class="callback22">Оставьте телефон. Ответим в течение <b>15 минут</b>.</p>'+quickForm(),true)
   modal.classList.add('orderOpen','leadModal20','brandLead22')
   const form=$('dialog .quickForm')
   const row=form.querySelector('.orderButtons')
   row.insertAdjacentHTML('beforebegin','<p class="instead22">Или напишите нам в Telegram или Max</p>')
   wireForm(form,()=>request)
 })
}

function openLead20(note){stack(()=>contactPanel(note))}
function contactPanel(note){
 const message=String(typeof note==='string'?note:cart.length?orderText():orderComment||pageOrder()).replace(/^Здравствуйте! */,'')
 const clean=message.replace(/https?:\/\/\S+/g,'').trim()
 const tender=message.includes('КП для тендера')
 show(tender?'Запросить КП для тендера':'Связаться с менеджером','<p class="orderContext">'+safe(clean)+'</p>'+quickForm(),true)
 modal.classList.add('orderOpen','leadModal20')
 const form=$('dialog .quickForm')
 if(tender)form.insertAdjacentHTML('afterbegin','<div class="tenderChoices20" role="group" aria-label="Условия закупки"><button type="button" class="soft" aria-pressed="true">По ТЗ</button><button type="button" class="soft" aria-pressed="false">44-ФЗ</button><button type="button" class="soft" aria-pressed="false">223-ФЗ</button></div>')
 const choices=[...form.querySelectorAll('.tenderChoices20 button')]
 choices.forEach(b=>b.onclick=()=>choices.forEach(a=>a.setAttribute('aria-pressed',String(a===b))))
 wireForm(form,()=>message+(tender?'\nУсловия закупки: '+choices.find(b=>b.getAttribute('aria-pressed')==='true').textContent+'.':''))
}

if($('#order .quickForm'))wireForm($('#order .quickForm'),pageOrder)
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(!b)return
 const [act,k]=b.dataset.act.split(':')
 if(act==='orderKit')stack(()=>contactPanel(kitText(+k)))
 if(act==='orderOne'){
  const field=$('dialog #quickUnits')
  if(field&&!field.reportValidity())return
  const qty=field?Number(field.value):1
  stack(()=>contactPanel(k===whiteBar21?db[k][0]+' · '+barEstimate21(qty):'Хочу заказать «'+db[k][0]+'». '+askText24(k,qty)+'.'))
 }
 if(act==='jump')document.getElementById(k)?.scrollIntoView()
 if(act==='customSet'){
  const items=JSON.parse(b.dataset.items)
  if(Object.keys(items).every(k=>db[k]&&Number.isSafeInteger(items[k])&&items[k]>0)){add(items);notify('Комплект добавлен · В корзине '+cartSum24())}
 }
})
if($('#venueOutput'))fetch(new URL('venues.json?v=33',document.baseURI)).then(r=>r.json()).then(initHalls).catch(()=>notify('Доступны примеры площадок. Для подбора напишите менеджеру.'))
if($('.heroForEvent')){
 const k=$('[data-event]').dataset.event
 if(coverIds.includes(k))$('.heroForEvent img').src=eventArt(k)
}
if(location.hash.startsWith('#nabor-')){
 const i=packs.findIndex(p=>p[8]===$('main')?.dataset.event&&'#nabor-'+p[9]===location.hash)
 if(i>=0&&document.getElementById(location.hash.slice(1)))document.getElementById(location.hash.slice(1)).querySelector('details')?.setAttribute('open','')
}
if($('#filterPacks')){
 const orig=$$('.fullKits .kit')
 for(const b of $$('#filterPacks button'))b.onclick=()=>{
  const val=Number(b.dataset.limit)
  for(const el of $$('#filterPacks button'))el.setAttribute('aria-pressed',String(el===b))
  orig.forEach(x=>x.hidden=val>0&&Number(x.dataset.guests)<val)
 }
}

if($('#packFinder')){
 const form=$('#packFinder'),grid=$('#setResults'),more=$('#further')
 const digits=s=>s.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,10)
 const number=s=>s?Number(s).toLocaleString('ru-RU'):''
 const urlParams=new URL(location.href).searchParams
 const editor=key=>form.querySelector('[data-number21="'+key+'"]')
 const selectField=key=>form.elements.namedItem(key)
 function editorMode(key,focus=false){
  const field=editor(key)
  if(!field)return
  const select=selectField(key),editing=select.value==='custom'
  const title=document.getElementById('label21-'+key)
  title.textContent=key==='gosti'?'Число гостей':editing?'Бюджет до, ₽':'Бюджет, ₽'
  select.parentElement.classList.toggle('editing21',editing)
  field.hidden=!editing
  field.disabled=!editing
  if(editing&&focus){field.focus({preventScroll:true});field.select()}
 }
 for(const [key,,opts,hint] of finderGroups){
  const value=urlParams.get(key)||'',select=selectField(key)
  if(opts.some(([slug])=>slug===value&&slug!=='custom'))select.value=value
  else if(hint&&/^\d{1,10}$/.test(value)){
   select.value='custom';editor(key).value=number(value)
  }else if(hint&&/^\d{1,10}-\d{0,10}$/.test(value)){
   const [lo,hi]=value.split('-')
   const text=hi?+lo?'От '+number(lo)+' до '+number(hi):'До '+number(hi):'От '+number(lo)
   select.add(new Option(text,value),select.options.length-1)
   select.value=value
  }
  editorMode(key)
 }
 let filtered=[],end=0
 let direction23=['desc','-1','high'].includes(urlParams.get('sort'))?'desc':'asc'
 const sorts23=$$('[data-sort23]')
 for(const button of sorts23)button.addEventListener('click',()=>{
  if(direction23===button.dataset.sort23)return
  direction23=button.dataset.sort23
  refreshFinder()
 })
 function drawPage(limit=9){
  const next=filtered.slice(end,end+limit)
  grid.insertAdjacentHTML('beforeend',next.map(finderCard20).join(''))
  end+=next.length
  more.hidden=end>=filtered.length
  more.innerHTML='Показать ещё '+I('down')
  sync()
 }
 function refreshFinder(){
  const url=new URL(location.href),data={},brief=[]
  if(direction23==='desc'||url.searchParams.has('sort'))url.searchParams.set('sort',direction23)
  for(const button of sorts23)button.setAttribute('aria-pressed',String(button.dataset.sort23===direction23))
  for(const [key,label] of finderGroups){
   const select=selectField(key),custom=select.value==='custom'
   const value=data[key]=custom?digits(editor(key).value):select.value
   if(value){
    url.searchParams.set(key,value)
    const selection=custom?number(value):select.selectedOptions[0].text
    const caption=key==='budget'?'Бюджет':label
    brief.push(caption+' · '+(key==='budget'&&custom?'до ':'')+selection+(key==='budget'?' ₽':''))
   }else url.searchParams.delete(key)
  }
  form.dataset.request21=brief.join('\n')
  if(location.href!==url.href)history.replaceState(history.state,'',url.href)
  const {povod,gosti,place,budget,includes}=data
  const venues=places20.find(([k])=>k===place)?.[2]
  const [minGuests,maxGuests]=gosti.includes('-')?gosti.split('-'):[+gosti,Infinity]
  const [minPrice,maxPrice]=budget.includes('-')?budget.split('-'):[0,budget||Infinity]
  const title=allEvents20.find(([s])=>s===povod)?.[1]
  $('#eventPath').innerHTML=povod?L(occHref(povod),safe(genitive[povod]?'Всё для '+genitive[povod]:title)+' '+I('out')):''
  filtered=setChoices.filter(i=>{
   const p=packs[i]
   return (!povod||p[8]===povod||occasion22.get(i)===povod)&&p[2]>=minGuests&&p[2]<=(maxGuests||Infinity)&&p[6]>=minPrice&&p[6]<=(maxPrice||Infinity)&&(!venues||venues.includes(p[4]))&&(!includes||Object.keys(p[7]).some(k=>String(db[k][2])===includes))
  })
  if(direction23==='desc')filtered.sort((a,b)=>packs[b][6]-packs[a][6]||a-b)
  $('#matches').textContent=packCount20(filtered.length)
  grid.innerHTML=filtered.length?'':'<div class="finderEmpty"><h2>Подходящих наборов пока нет</h2><p>Измените параметры или закажите индивидуальный подбор.</p><div><button type="reset" form="packFinder" class="btn ink">Сбросить фильтры</button>'+B('toOrder','Заказать подбор '+I('arrow'),'btn red')+'</div></div>'
  end=0;drawPage();showAllControl()
 }
 form.onchange=e=>{
  if(e.target.tagName!=='SELECT')return
  editorMode(e.target.name,true)
  refreshFinder()
 }
 form.oninput=e=>{
  const field=e.target
  if(!field.matches('[data-number21]'))return
  const old=field.value,n=digits(old.slice(0,field.selectionStart)).length
  field.value=number(digits(old))
  const pos=n?field.value.match(new RegExp('^(?:\\D*\\d){'+n+'}'))?.[0].length??field.value.length:0
  field.setSelectionRange(pos,pos)
  refreshFinder()
 }
 form.onreset=e=>{
  e.preventDefault()
  for(const [key,,opts,hint] of finderGroups){
   selectField(key).value=''
   if(hint)editor(key).value=''
   editorMode(key)
  }
  refreshFinder()
 }
 form.onsubmit=e=>{e.preventDefault();refreshFinder()}
 const all=document.createElement('button')
 all.type='button';all.id='showAll22';all.className='btn'
 more.after(all)
 function showAllControl(){
  all.hidden=end>=filtered.length
  more.hidden=filtered.length-end<=9
  all.textContent=(filtered.length%10===1&&filtered.length%100!==11?'Показать ':'Показать все ')+packCount20(filtered.length)
 }
 all.onclick=()=>{drawPage(filtered.length);showAllControl()}
 more.onclick=()=>{drawPage();showAllControl()}
 if(finderGroups.some(([key])=>selectField(key).value)||urlParams.has('sort'))refreshFinder()
 else{filtered=setChoices;end=firstSets.length;$('#matches').textContent=packCount20(filtered.length);showAllControl();more.innerHTML='Показать ещё '+I('down')}
}

;(()=>{
 const block=$('#goods17')
 if(!block)return
 const grid=block.querySelector('.goodsGrid'),query=$('#localFind17'),sort=$('#sort17'),tabs=$$('[data-filter17]'),show=$('#show17'),none=$('#none17')
 const items=Array.from(grid.children).map(el=>{
  const id=el.dataset.id
  return {el,id,fee:db[id][1],text:normalized([db[id][0],pastNames[id],db[id][5]].filter(Boolean).join(' '))}
 })
 const url=new URL(location.href),state=url.searchParams
 let facet=state.get('type')||'0',limit=Math.min(items.length,Math.max(16,parseInt(state.get('limit'))||16)),direction='0'
 if(!tabs.some(t=>t.dataset.filter17===facet))facet='0'
 if(['1','-1'].includes(state.get('sort')))sort.value=state.get('sort')
 query.value=(state.get('q')||'').slice(0,96)
 function refresh(reset,save=true){
  if(reset)limit=16
  const text=query.value.trim(),parsed=items.slice()
  if(sort.value!=='0')parsed.sort((a,b)=>orderCost24(a.fee,b.fee,Number(sort.value)))
  let count=0
  for(const a of parsed){
   const accept=(facet==='0'||a.el.dataset.facet===facet)&&(!text||matches(text,a.text))
   a.el.hidden=!accept||++count>limit
  }
  if(direction!==sort.value){
   direction=sort.value
   grid.replaceChildren(...parsed.map(a=>a.el))
  }
  for(const tab of tabs){
   const active=tab.dataset.filter17===facet
   tab.classList.toggle('on',active)
   tab.setAttribute('aria-pressed',String(active))
  }
  show.hidden=count<=limit
  show.textContent='Показать ещё'
  none.hidden=!!count
  $('#num17').textContent=count;$('#num17').hidden=facet==='0'&&!text
  if(save){
   const here=new URL(location.href)
   for(const [key,value] of Object.entries({q:text,type:facet!=='0'?facet:'',sort:direction!=='0'?direction:'',limit:limit>16?limit:''})){
    if(value)here.searchParams.set(key,value);else here.searchParams.delete(key)
   }
   history.replaceState(history.state,'',here)
  }
 }
 for(const tab of tabs)tab.onclick=()=>{facet=tab.dataset.filter17;query.value='';refresh(true)}
 query.oninput=()=>{facet='0';refresh(true)};sort.onchange=()=>refresh(true)
 show.onclick=()=>{limit+=16;refresh(false)}
 $('#reset17').onclick=()=>{facet='0';query.value='';sort.value='0';refresh(true);query.focus({preventScroll:true})}
 refresh(false,false)
 const area=$('.catHero17 .chairArt'),img=area.querySelector('img')
 const pins=Array.from(area.querySelectorAll('.spot'),a=>[a,parseFloat(a.style.left)/100,parseFloat(a.style.top)/100])
 const place=()=>{
  const w=area.clientWidth,h=area.clientHeight
  if(!w||!h||!img.naturalWidth)return
  const factor=Math.max(w/img.naturalWidth,h/img.naturalHeight)
  for(const [el,x,y] of pins){
   const left=Math.max(32,Math.min(w-32,w/2+(x-.5)*img.naturalWidth*factor))
   const top=Math.max(32,Math.min(h-32,h/2+(y-.5)*img.naturalHeight*factor))
   el.style.left=left+'px';el.style.top=top+'px'
   el.classList.toggle('right',left<130);el.classList.toggle('left',left>w-130);el.classList.toggle('below',top<h*.46)
  }
 }
 img.addEventListener('load',place)
 new ResizeObserver(place).observe(area)
 place()
})()

;;(()=>{
 const help=$('.helpLinks')
 if(help){
  const legacy=$('main .quick.quickLinks')
  if(legacy)legacy.remove()
 }
 const form=$('#mainSearch')
 if(!form)return
 const input=$('#mainQuery'),panel=$('.searchResults'),list=$('#mainSuggestions')
 const info=$('#mainSearch .searchInfo'),more=$('#mainSearch .searchMore'),clear=$('#mainSearch .clearSearch')
 let index, suggestions=[], current=-1, term=''
 const categoryTerms=['шатер тент','','','','сцена','','экран','стол','стул стулья','фотозона','фотобудка','','елка','аттракцион','','']
 function rank(match){
  index ||= allIds.map(k=>({k,name:db[k][0],text:lookup[k]}))
  const cats=order.filter(i=>match.test(categories[i]+' '+categoryTerms[i])).map(i=>({i}))
  const hits=index.filter(r=>match.test(r.text))
  const score=r=>match.score(r.name)
  const priority=r=>score(r)*4+(cats.some(c=>c.i===db[r.k][2])?2:0)+(db[r.k][3].startsWith('media/')?1:0)
  const sorted=hits.map(r=>({...r,priority:priority(r)})).sort((a,b)=>b.priority-a.priority)
  return {cats,hits:sorted}
 }
 function choose(i){
  if(current>=0)suggestions[current].setAttribute('aria-selected','false')
  current=i
  if(i<0){input.removeAttribute('aria-activedescendant');return}
  const link=suggestions[i]
  link.setAttribute('aria-selected','true')
  input.setAttribute('aria-activedescendant',link.id)
  link.scrollIntoView({block:'nearest'})
 }
 function close(){
  choose(-1)
  panel.hidden=true
  input.setAttribute('aria-expanded','false')
 }
 function draw(){
  close()
  const raw=normalized(input.value)
  clear.hidden=!input.value
  term=raw
  if(!raw)return
  const match=search33(raw)
  const q=match.label
  const {cats,hits}=rank(match)
  const special=/попкорн|поп корн|сахарн.*ват|стрит.?фуд|[еэ]й?теринг|хот.?дог|лимонадн.*бар|бельгийск.*ваф|кукуруз.*грил/.test(q)?{i:3,to20:'fankeytering/'+(/поп.?корн/.test(q)?'?menu=popcorn':'')+'#stations',title20:'Фан-кейтеринг и стритфуд'}:/барн.*стойк|стойк.*барн/.test(q)?{i:3,to20:'katalog/barnye-stoyki/',title20:'Все барные стойки'}:null
  const halls=hallHits37(input.value)
  const options=[...(!hits.length?halls:[]),...(special?[special]:[]),...cats.slice(0,2),...hits.slice(0,halls.length?3:5),...(hits.length?halls:[])].slice(0,5)
  list.innerHTML=options.map(({i,k,to20,title20,isVenue},n)=>{
   const href=to20||(k?itemHref(k):catURL(i)),name=title20||(k?db[k][0]:categories[i])
   const detail=isVenue?'Площадка':k?rateText24(k):'Раздел каталога'
   const thumb=k?pic(db[k][3]).replace('<img','<img data-category="'+(cats[0]?.i??db[k][2])+'"'):ico(i)
   return '<a '+(k?'data-product ':'')+'tabindex="-1" role="option" aria-selected="false" id="suggest'+n+'" href="'+safe(href)+'">'+thumb+'<span>'+safe(name)+'</span><small>'+detail+'</small>'+I('next')+'</a>'
  }).join('')
  suggestions=[...list.children]
  info.textContent=!options.length?'Ничего не нашли. Попробуйте другое название.':raw!==q?'Показаны совпадения по запросу «'+q+'»':''
  more.innerHTML=(hits.length?'Все результаты · '+hits.length:'Весь каталог')+I('arrow')
  panel.hidden=false
  input.setAttribute('aria-expanded','true')
 }
 function all(){
  if(term&&hallHits37(input.value).length&&!list.querySelector('[data-product]')){location.assign(new URL('ploshchadki/?place='+encodeURIComponent(input.value)+'#venueOutput',document.baseURI));return}
  const target=term&&suggestions.length&&list.querySelector('[data-product]')?term:''
  close()
  catalog(-1,false,true)
  const field=$('#query')
  field.value=target
  field.dispatchEvent(new Event('input',{bubbles:true}))
 }
 list.addEventListener('error',e=>{
  if(e.target.matches('img[data-category]'))e.target.outerHTML=ico(+e.target.dataset.category)
 },true)
 input.addEventListener('focus',draw)
 input.addEventListener('input',draw)
 input.addEventListener('click',()=>{if(panel.hidden)draw()})
 input.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'){e.preventDefault();close();return}
  if(e.key==='Enter'&&normalized(input.value)){
   e.preventDefault()
   if(panel.hidden)draw()
   suggestions[Math.max(0,current)]?.click()
   return
  }
  if(!['ArrowDown','ArrowUp'].includes(e.key))return
  if(panel.hidden)draw()
  if(panel.hidden||!suggestions.length)return
  e.preventDefault()
  const n=suggestions.length
  choose(e.key==='ArrowDown'?(current+1)%n:current<0?n-1:(current+n-1)%n)
 })
 form.addEventListener('submit',e=>{
  e.preventDefault()
  if(panel.hidden)draw()
  if(term&&suggestions.length&&['fankeytering/','katalog/barnye-stoyki/'].some(page=>suggestions[0].getAttribute('href').startsWith(page)))suggestions[0].click()
  else if(!term||suggestions.length)all()
  else input.focus()
 })
 form.addEventListener('reset',e=>{
  e.preventDefault()
  input.value=''
  input.focus()
  draw()
 })
 more.addEventListener('click',all)
 document.addEventListener('pointerdown',e=>{if(!form.contains(e.target))close()})
 form.addEventListener('focusout',e=>{if(e.relatedTarget&&!form.contains(e.relatedTarget))close()})
})()

;;(()=>{
 const variant=new URLSearchParams(location.search).get('layout')
 if(/^[1-6]$/.test(variant)){
   document.documentElement.dataset.layout=variant

 }
 const input=document.getElementById('mainQuery')
 if(!input)return
 const initial=input.placeholder
 const updateHint=()=>{input.placeholder=document.documentElement.dataset.layout==='6'?'Что вы хотите взять напрокат?':initial}
 updateHint()
 if(window!==window.top)new MutationObserver(updateHint).observe(document.documentElement,{attributeFilter:['data-layout']})
 document.querySelectorAll('[data-example18]').forEach(button=>button.onclick=()=>{
   input.value=button.textContent
   input.focus({preventScroll:true})
   input.dispatchEvent(new Event('input',{bubbles:true}))
 })
 const reveal=()=>{
   if(!input.value)return
   const top=input.getBoundingClientRect().top
   if(innerHeight-top<Math.min(508,innerHeight*.65)||top<100){
    input.scrollIntoView({block:'start',behavior:'instant'})
   }
 }
 input.addEventListener('focus',reveal)
 input.addEventListener('input',reveal)
})()

;;(()=>{
 const b=document.getElementById('brand18')
 if(b){
  const k=$('.seatDetail').dataset.key
  const toggle=active=>{
   b.setAttribute('aria-pressed',String(active))
   b.querySelector('b').textContent=active?'Брендинг добавлен':'Добавить брендинг'
   b.querySelector('span').innerHTML=active?'✓':I('add')
   $('#units').dispatchEvent(new Event('input',{bubbles:true}))
  }
  const saved=cart.find(r=>r.id===k)
  if(saved?.print)b.dataset.print=saved.print
  toggle(!!saved?.brand)
  b.addEventListener('click',()=>{
   const active=!hasBrand18(k)
   toggle(active)
   const r=cart.find(x=>x.id===k)
   if(r){r.brand=active;if(active&&b.dataset.print)r.print=b.dataset.print;save('prokat-smeta',cart)}
   // Keep the selected product photo while calculating print.
  })
 }
 const update=()=>{
  const text=tender18(),el=$('#quoteText')
  if(!el)return
  el.hidden=!text;el.textContent=text
 }
 $('#puffOrder')?.addEventListener('click',e=>{e.currentTarget.dataset.chosen='1';update()})
 document.addEventListener('puffchange',update)
 $('#askTender')?.addEventListener('change',update)
 document.addEventListener('error',e=>{
  if(e.target.matches?.('img.live18'))e.target.parentElement.classList.add('still18')
 },true)
})()
;(()=>{
 for(const link of document.querySelectorAll('a[href*="#"]')){
   const dest=new URL(link.href)
   if(dest.origin===location.origin&&dest.pathname===location.pathname&&dest.hash&&!dest.search&&location.search) {
     dest.search=location.search
     link.href=dest.href
   }
 }
})()

;;(()=>{
 const hero=document.querySelector('.hero15.brending .heroPhoto, .brandPage18 .chairArt')
 if(!hero)return
 const photo=hero.querySelector('img')
  const addSpots19=key=>{
  hero.querySelectorAll('.spot').forEach(el=>el.remove())
  const entries={
   event:[[61,27,'Шатёр Пагода','pagoda'],[78,76,'Промостойка','counter'],[31,85,'Пуф','puff']],
   race:[[59,21,'Шатёр с логотипом','tent'],[78,67,'Промостойка','counter'],[60,84,'Пуф','puff']],
   desk:[[53,69,'Промостойка','counter'],[47,34,'Оформление стенда','wall']]
  }
  hero.insertAdjacentHTML('beforeend',entries[key].map(([x,y,name,id])=>spot(x,y,name,id==='wall'?'Уточнить стоимость':'Примерить в 3D','try19:'+id)).join(''))
 }
 hero.classList.add('brandCover19')
 hero.addEventListener('click',e=>{
  const btn=e.target.closest('.spot')
  if(!btn)return
  const id=btn.dataset.act.split(':')[1]
  if(id==='wall'){
    openLead20('Прошу рассчитать оформление стенда с брендингом.')
    return
  }
  window.selectBrandItem?.(id)
  document.getElementById('puff3d').scrollIntoView({block:'start'})
 })
 if(!/\/(event|race)\.webp$/.test(photo.src)){addSpots19('desk');return}

 const variants=[['Фестиваль','event','Оформление фестиваля «Сцена», пример оформления шатра, стойки и пуфов'],['Забег','race','Зона выдачи стартовых номеров, пример оформления стойки и тента']]
 const row=document.createElement('div')
 row.className='moods18';row.setAttribute('role','group');row.setAttribute('aria-label','Идеи оформления')
 const pick=i=>{
   const [,src,alt]=variants[i]
   addSpots19(src);photo.src='media/v18/'+src+'.webp';photo.alt=alt
   Array.from(row.children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
 }
 variants.forEach(([label],i)=>{
  let b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=()=>pick(i);row.append(b)
 })
 hero.append(row);pick(photo.src.endsWith('race.webp')?1:0)
})()

;(()=>{
 const qty=$('#units'),sku=$('.seatDetail')?.dataset.key,link=$('.designLink19')
 const order=$('#puffOrder')
 if(order){
   const refresh=()=>{
     const t=tender18(),note=$('#quoteText')
     if(note){note.textContent=t;note.hidden=!t}
   }
   window.addEventListener('load',refresh,{once:true})
   document.addEventListener('puffchange',refresh)
   order.addEventListener('click',e=>{
     e.preventDefault()
     order.dataset.chosen='1'
     refresh()
     openBranded22(pageOrder())
   })
 }
 if(!qty||!sku||!$('#brand18'))return
 const toggle=$('#brand18'),request=$('#brandQuote20'),model=model19(sku)
 const summary=$('#brandLine20')
 const status=()=>{
   const active=hasBrand18(sku)
   request.hidden=!active
   $('.checkout19 .total19 span').textContent=quote24(sku)?'Стоимость':active?'Аренда от':'Итого от'
   summary.textContent=active?[(toggle.dataset.print||''),'Печать в цену аренды не входит. Рассчитаем её по макету.'].filter(Boolean).join(' '):'Печать рассчитаем отдельно по макету.'
 }
 status()
 toggle.addEventListener('click',status)
 request.addEventListener('click',()=>{if(qty.reportValidity())openBranded22(pageOrder())})
 if(!link||!model||link.tagName==="A")return
 let root,loading
 function loadDesigner(){
   if(window.mountPuff20)return Promise.resolve()
   if(!loading)loading=new Promise((resolve,reject)=>{
     const script=document.createElement('script')
     script.src=new URL('media/v21/brand.js?v=29',document.baseURI)
     script.onload=resolve
     script.onerror=()=>{loading=null;script.remove();reject(new Error('brand.js'))}
     document.head.append(script)
   })
   return loading
 }
 const remember=()=>{
   const d=window.getPuffDesign?.()
   if(!d||d.id!==model)return
   const line=$('#brand18')
   line.dataset.print='Цвет «'+d.color+'».'+(d.text?' Надпись «'+d.text+'».':'')+(d.hasLogo?' Логотип пришлю отдельным файлом.':'')
   status()
   if(!hasBrand18(sku))return
   const r=cart.find(x=>x.id===sku)
   if(r){r.print=line.dataset.print;save('prokat-smeta',cart)}
   qty.dispatchEvent(new Event('input',{bubbles:true}))
 }
 function display(){
   show(db[sku][0]+' · '+qty.value+' шт.','',true)
   modal.classList.add('design20')
   if(!root){
     const tpl=document.createElement('template')
     tpl.innerHTML="<section id=\"puff\" aria-label=\"Примерка брендинга\"><div class=\"puff-layout\">\n    <div class=\"puff-stage\">\n      <div class=\"puff-caption\"><h3 id=\"puffName\">Шатёр Пагода</h3></div>\n      <canvas id=\"puffCanvas\" tabindex=\"0\" role=\"img\" aria-label=\"Шатёр Пагода. Поворачивайте мышью или стрелками на клавиатуре.\"></canvas>\n      <button id=\"puffPlay\" type=\"button\" class=\"puff-control\" aria-label=\"Остановить вращение\">\n        <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 5v14M16 5v14\" stroke-width=\"4\"/></svg>\n        <span>Пауза</span>\n      </button>\n      <div class=\"puff-orbit\">\n        <button type=\"button\" data-spin=\"-1\" aria-label=\"Повернуть влево\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m15 5-7 7 7 7\"/></svg></button>\n        <span>Тяните для поворота</span>\n        <button type=\"button\" data-spin=\"1\" aria-label=\"Повернуть вправо\" class=\"puff-control\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m9 5 7 7-7 7\"/></svg></button>\n      </div>\n    </div>\n    <div class=\"puff-options\">\n      <fieldset>\n        <legend>Оформление <span id=\"puffColor\">Индиго</span></legend>\n        <div class=\"puff-modes\">\n          <button type=\"button\" aria-pressed=\"true\" data-pattern=\"print\">Узор</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"solid\">Один цвет</button>\n          <button type=\"button\" aria-pressed=\"false\" data-pattern=\"gradient\">Градиент</button>\n        </div>\n        <div class=\"puff-row\">\n          <div class=\"puff-swatches\"></div>\n          <label class=\"puff-custom\" title=\"Свой цвет\">\n            Свой цвет\n            <input id=\"puffCustom\" type=\"color\" value=\"#008180\" aria-label=\"Свой цвет\">\n          </label>\n        </div>\n      </fieldset>\n      <label for=\"puffText\">Надпись\n        <input id=\"puffText\" maxlength=\"30\" value=\"СЦЕНА\" placeholder=\"Название события\" autocomplete=\"off\" spellcheck=\"false\">\n      </label>\n      <div class=\"puff-upload\">\n        <input type=\"file\" id=\"puffLogo\" accept=\"image/png,image/jpeg,image/webp\" hidden>\n        <button id=\"puffPick\" type=\"button\" aria-describedby=\"puffNote\">\n          <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 16V3M6 9l6-6 6 6M3 15v5h18v-5\"/></svg>\n          <span>Добавить логотип</span>\n        </button>\n        <button id=\"puffRemove\" type=\"button\" hidden aria-label=\"Убрать логотип\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m6 6 12 12M6 18 18 6\"/></svg></button>\n        <p id=\"puffNote\" role=\"status\">PNG, JPG или WebP. Файл останется на вашем устройстве.</p>\n      </div>\n      <button id=\"puffOrder\" class=\"btn red\" type=\"button\">Рассчитать с брендингом <svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></svg></button>\n    </div>\n  </div>\n</section>\n"
     root=tpl.content.firstElementChild
     root.querySelector('#puffOrder').onclick=e=>{
       e.preventDefault()
       if(!hasBrand18(sku))toggle.click()
       remember()
       openBranded22(pageOrder())
     }
   }
   modal.querySelector('.sheet').append(root)
   if(!root.dataset.mounted){
     window.mountPuff20(root,model)
     root.dataset.mounted='1'
     document.addEventListener('puffchange',remember)
   }
 }
 link.onclick=async e=>{
   e.preventDefault()
   if(!qty.reportValidity()||link.disabled)return
   link.disabled=true;link.setAttribute('aria-busy','true')
   try{await loadDesigner()}
   catch{notify('Не удалось загрузить примерку. Попробуйте ещё раз.');return}
   finally{link.disabled=false;link.removeAttribute('aria-busy')}
   if(!modal.open)stack(display)
 }
})()


;(()=>{
 const sort=document.getElementById('barSort20')
 if(sort){
  const grid=$('.barList20 .goodsGrid')
  sort.onchange=()=>{
   const models=Array.from(grid.children)
   models.sort((a,b)=>{
    const x=db[a.dataset.barSku],y=db[b.dataset.barSku]
    return +sort.value?+sort.value*(x[1]-y[1]):x[0].localeCompare(y[0],'ru')
   })
   grid.replaceChildren(...models)
  }
  sort.onchange()
 }
 const kit=$('.barKit20')
 if(!kit)return
 const primary=$('#units'),rows=$$('.barKit20 [data-bar-item]')
 let chosen=rows[0].querySelector('[type=number]')
 const buy=kit.querySelector('[data-act=customSet]'),ask=$('#barAsk20'),more=$('#barMore20')
 function update(){
  let sum=0,ok=true
  const items={}
  for(const row of rows){
   const id=row.dataset.barItem,num=row.querySelector('[type=number]'),check=row.querySelector('[type=checkbox]')
   const skip=check&&!check.checked
   row.classList.toggle('skipped',!!skip)
   num.disabled=!!skip
   const [minus,plus]=row.querySelectorAll('button')
   minus.disabled=!!skip||num.valueAsNumber<=1
   plus.disabled=!!skip||num.valueAsNumber>=99999
   const valid=num.validity.valid
   if(!skip&&!valid)ok=false
   const rate=unitRate21(id,num.valueAsNumber)
   const amount=skip||!valid?0:amountFor24(id,num.valueAsNumber)
   row.querySelector('.barName20 small').textContent=price(rate)+' '+tariff22(id)
   if(!skip&&valid)items[id]=num.valueAsNumber
   row.querySelector('strong').textContent=skip?'0 ₽':valid?price(amount):'…'
   sum+=amount??0
  }
  kit.querySelector('.barTotal20 b').textContent=!ok?'…':Object.keys(items).some(quote24)?req24:'от '+price(sum)
  for(const btn of [buy,ask,more])btn.disabled=!ok
  buy.dataset.items=JSON.stringify(items)
  return {items,sum,ok}
 }
 function fromPrimary(){
  chosen.value=primary.value;update()
 }
 kit.addEventListener('color22',e=>{
  // The three colours share the same extras. Preserve quantities, selections and focus outside the primary card.
  const next=e.detail.cloneNode(true)
  rows[0].replaceWith(next)
  rows[0]=next
  chosen=next.querySelector('[type=number]')
  fromPrimary()
 })
 primary.addEventListener('input',fromPrimary)
 document.addEventListener('click',e=>{
  if(e.target.closest('.seatDetail [data-act="less"],.seatDetail [data-act="more"],.seatDetail [data-act^="batch:"]'))fromPrimary()
 })
 kit.addEventListener('input',e=>{
  if(e.target===chosen){
   primary.value=chosen.value
   primary.dispatchEvent(new Event('input',{bubbles:true}))
  }else update()
 })
 kit.addEventListener('click',e=>{
  const step=e.target.closest('[data-bar-delta]')
  if(!step)return
  const field=step.parentElement.querySelector('input')
  field.value=Math.min(99999,Math.max(1,Math.floor(+field.value)+Number(step.dataset.barDelta)))
  field.dispatchEvent(new Event('input',{bubbles:true}))
 })
 more.onclick=()=>{
  const {items,ok}=update()
  if(!ok)return
  add(items)
  location.assign(new URL('katalog/','https://prokat-stolitsa.ru/'))
 }
 ask.onclick=()=>{
  const {items,sum,ok}=update()
  if(!ok)return
  const lines=Object.entries(items).map(([k,n])=>db[k][0]+extra18(k)+' · '+itemText24(k,n)+' · '+price(amountFor24(k,n))).join('\n')
  openLead20('Прошу рассчитать комплект.\n'+lines+'\nИтого '+(Object.keys(items).some(quote24)?'по запросу':'от '+price(sum))+'. '+kit.querySelector('.barTotal20 small').textContent)
 }
 fromPrimary()
})()

;(()=>{
 const variant=new URLSearchParams(location.search).get('form')
 if(/^[1-6]$/.test(variant)&&$('#order'))$('#order').dataset.variant=variant
 for(const btn of $$('#tender20,.tenderLink22'))btn.addEventListener('click',()=>{
   const sample=window.getPuffDesign?.()
   const note=sample&&(sample.changed||$('#puffOrder')?.dataset.chosen)?tender18():''
   openLead20('Нужно КП для тендера. Прошу указать аренду, изготовление, монтаж и доставку отдельными строками. Пришлю ТЗ и срок подачи.'+(note?'\n'+note:''))
 })
 $('#directPromo20')?.addEventListener('click',()=>{
   const list=JSON.parse($('.proposal19 [data-items]').dataset.items)
   const sum=Object.entries(list).reduce((a,[k,n])=>a+db[k][1]*n,0)
   openLead20('Прошу рассчитать промозону на 1 день.\n'+Object.entries(list).map(([k,n])=>db[k][0]+' × '+n).join('\n')+'\nАренда от '+price(sum)+'. Прошу отдельно указать печать, доставку и монтаж.')
 })
 if($('#stations.food20')){
   const chosen=new Set(),guests=$('#guests20')
   const receipt=()=>chosen.size?dishes20.filter(a=>chosen.has(a[0])).map(a=>a[1]).join(', '):'Поможем составить меню под ваш бюджет'
   const draw=()=>{
    for(const b of $$('[data-dish]')){
      const yes=chosen.has(b.dataset.dish)
      b.setAttribute('aria-pressed',String(yes))
      b.innerHTML=yes?'✓ В меню':I('add')+'Добавить'
    }
    $('#dishList20').textContent=receipt()
    const note=$('#quoteText')
    note.hidden=!chosen.size
    note.textContent=chosen.size?receipt()+' · '+word(+guests.value,'гость','гостя','гостей'):''
   }
   const ask=()=>{if(guests.reportValidity())openLead20('Нужен выездной кейтеринг на '+word(+guests.value,'человека','человека','человек')+'. '+(chosen.size?receipt()+'.':'Помогите подобрать угощения.')+' Рассчитайте меню с персоналом, доставкой и оборудованием.')}
   $$('[data-dish]').forEach(b=>b.onclick=()=>{const id=b.dataset.dish;if(chosen.has(id))chosen.delete(id);else chosen.add(id);draw()})
   if(new URLSearchParams(location.search).get('menu')==='popcorn')chosen.add('popcorn')
   guests.oninput=draw;draw()
   $('#quoteFood20').onclick=ask
   const c=$('.hero15 .btn.red')
   if(c)c.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();ask()})
   wireForm($('#order .quickForm'),()=>('Выездной кейтеринг, гостей '+(guests.value||'уточним')+'. '+(chosen.size?receipt():'Подберите меню.')))
 }
 const root=$('.guide20')
 if(!root)return
 const launcher=root.querySelector('.open20'),panel=$('#helpPanel20'),log=root.querySelector('.chat20'),tips=root.querySelector('.tips20'),input=root.querySelector('input')
 const showChat=on=>{launcher.setAttribute('aria-expanded',String(on));panel.hidden=!on;if(on)input.focus({preventScroll:true});else launcher.focus({preventScroll:true})}
 let last='',topic='',occasion=''
 const say=(txt,mine=false)=>{
  const bubble=document.createElement('p');bubble.className=mine?'client20':'bot20'
  bubble.textContent=txt;log.append(bubble);log.scrollTop=log.scrollHeight
 }
 const actions=entries=>{
   tips.replaceChildren()
   for(const [text,act] of entries){
    const l=document.createElement(act.includes('/')?'a':'button');l.textContent=text;l.className='tip20'
    if(act.includes('/'))l.href=act
    else{l.type='button';l.onclick=()=>reply(act==='manager'?'Менеджер':text)}
    tips.append(l)
   }
 }
 const manager=['Связаться с менеджером','manager']
 const standard=()=>actions([['Подобрать набор','set'],['Сколько стоит доставка?','address'],['Брендинг','logo'],manager])
 function reply(text){
   if(!text.trim())return
   say(text,true)
   const t=normalized(text)
   if(/менедж|живой человек|перезвон|связаться|позвон|оператор/.test(t)){
     showChat(false)
     openLead20([pageOrder(),topic,last&&last!==topic?'Мой вопрос: '+last:''].filter(Boolean).join('\n'))
     return
   }
   last=text
   const guests=t.match(/\b(\d{1,5})\b/)
   if(/^(привет|добрый день|здравствуйте|добрый вечер|доброе утро)[!. ]*$/.test(t)){
    say('Здравствуйте! Расскажите, что за событие и сколько гостей ожидаете. Можно сразу выбрать раздел.');standard()
   }else if(/достав|монтаж|привез|самовывоз/.test(t)){
    say('Для расчёта нужны адрес, время заезда и условия разгрузки. Уточните, есть ли ступеньки и грузовой лифт.');actions([['Условия проката','usloviya/'],manager])
   }else if(/бренд|печать|логотип|нанес/.test(t)){
    say('Какой предмет хотите оформить? Можно загрузить логотип, выбрать цвет и сразу запросить расчёт.');actions([['Шатёр','brending/?model=pagoda#puff3d'],['Стойка','brending/?model=counter#puff3d'],['Пуф','brending/?model=puff#puff3d'],manager])
   }else if(/персон|ведущ|дидже|бармен|анимат/.test(t)){
    say('Можно пригласить одного специалиста или команду. Для расчёта укажите программу и сколько часов нужно отработать.');actions([['Специалисты и цены','personal/#team15'],manager])
   }else if(/фуд|попкорн|кейтер|еда|меню|угощ/.test(t)){
    say('Выберите станции и число гостей. Менеджер рассчитает угощения, персонал и оборудование.');actions([['Выбрать угощения','fankeytering/#stations'],manager])
   }else if(/стул|стуль|шатер|шатры|стойк|пуфик|мебель|площадк/.test(t)){
    const row=/стул|стуль/.test(t)?['Стулья','katalog/stulya/']:/шатер|шатры/.test(t)?['Шатры','katalog/shatry/']:/стойк/.test(t)?['Барные стойки','katalog/barnye-stoyki/']:/площадк/.test(t)?['Подбор площадки','ploshchadki/']:['Мебель','katalog/mebel/']
    say('Вот подходящий раздел. Если нужна помощь с выбором, передайте менеджеру ваш вопрос.');actions([row,manager])
   }else if(/скидк/.test(t)){
    say('За заказ через форму действует скидка 5%. Выберите «Связаться с менеджером», введите телефон и нажмите «Получить скидку 5%».');actions([manager])
   }else if(/набор|готов|подобр|свадь|праздник|корпоратив|фестиваль/.test(t)||guests){
    const kind=/свадь/.test(t)?'svadba':/корпоратив/.test(t)?'korporativ':/фестивал/.test(t)?'koncert-festival':''
    if(kind)occasion=kind
    topic=guests&&topic&&!kind&&/^\d+/.test(t)?topic+', '+text+' гостей':text
    if(guests){say('В подборке можно уточнить повод, площадку и бюджет. Учитываю число гостей: '+Number(guests[1])+'.');actions([['Подобрать набор','gotovye-nabory/?gosti='+Number(guests[1])+(occasion?'&povod='+occasion:'')],manager])}
    else{say('Сколько гостей вы ждёте? Напишите число или выберите готовый набор по поводу и бюджету.');actions([['Все наборы','gotovye-nabory/'],['50 гостей','50'],manager])}
   }else{
    say('С таким вопросом поможет менеджер. Могу подготовить текст для него или помочь с выбором раздела.');standard()
   }
 }
 launcher.onclick=()=>{if(panel.hidden&&!log.childNodes.length){say('Привет! Что планируете и сколько будет гостей? Помогу найти оборудование или собрать набор.');standard()}showChat(panel.hidden)}
 root.querySelector('.close20').onclick=()=>showChat(false)
 root.querySelector('form').onsubmit=e=>{e.preventDefault();reply(input.value);input.value=''}
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden)showChat(false)})
 document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target)){launcher.setAttribute('aria-expanded','false');panel.hidden=true}})
})()

;(()=>{
 const form=document.querySelector('#order.lead20')
 const card=form?.querySelector('.voucher20')
 if(form&&card){
   const variant=form.dataset.variant
   if(variant==='2')form.querySelector('.connect19').append(card)
   if(['4','6'].includes(variant))form.querySelector('.connect19').prepend(card)
 }
 const goods=new URLSearchParams(location.search).get('goods')
 if(/^[1-6]$/.test(goods))document.documentElement.dataset.goods=goods
})()
;(()=>{
 if(document.documentElement.dataset.goods!=='5')return
 function pairs20(){
  for(const a of document.querySelectorAll('.goodsGrid article .objectPhoto')){
   if(a.parentElement.nextElementSibling?.classList.contains('pair20')||!a.querySelector('.live18'))continue
   const frame=a.parentElement,group=document.createElement('div')
   group.className='pair20'
   const first=document.createElement('button'),second=document.createElement('button')
   for(const [which,b,label] of [[false,first,'Предмет'],[true,second,a.querySelector('.tag18')?.textContent?.includes('логотип')?'С логотипом':'Ещё фото']]){
    b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(!which))
    b.onclick=()=>{frame.classList.toggle('showLive20',which);first.setAttribute('aria-pressed',String(!which));second.setAttribute('aria-pressed',String(which))}
    group.append(b)
   }
   frame.after(group)
  }
 }
 pairs20()
 const grid=document.querySelector('.goodsGrid')
 if(grid)new MutationObserver(pairs20).observe(grid,{childList:true})
})()
document.querySelector('.showGrid20')?.addEventListener('click',()=>{
 const filter=topGroup
 stack(()=>show(filter?popularLabels[filter]:'Чаще всего заказывают','<div class="grid reviewGrid20">'+popular20(filter).map(k=>product(k)).join('')+'</div>',true))
})

document.addEventListener('click',e=>{
 const btn=e.target.closest('.batch22 button')
 if(!btn)return
 const controls=btn.parentElement,grid=controls.previousElementSibling
 const ids=controls.dataset.next?controls.dataset.next.split(',').map(Number):[]
 const add=ids.splice(0,6)
 let from=grid.children.length
 if(grid.id==='kits'){
  if(!grid.classList.contains('grid22')){
   const edge=grid.getBoundingClientRect().right
   const firstHidden=Array.from(grid.children).findIndex(el=>el.getBoundingClientRect().right>edge+1)
   if(firstHidden>=0)from=firstHidden
   else if(!ids.length&&!add.length)from=0
  }
  grid.classList.add('grid22')
  grid.scrollLeft=0
 }
 grid.insertAdjacentHTML('beforeend',add.map(i=>relatedCard22(i,controls.dataset.key)).join(''))
 controls.dataset.next=ids.join(',')
 if(!ids.length)btn.remove()
 if(grid.id==='kits')updateArrows()
 sync()
 const added=grid.children[from]
 if(added){
  added.querySelector('a')?.focus({preventScroll:true})
  added.scrollIntoView({block:'start',behavior:'instant'})
 }
})

;(()=>{
 const form=document.querySelector('#shipForm23')
 if(!form)return
 const find=id=>document.getElementById(id+'23')
 const city=find('city'),away=find('away'),addr=find('addr'),km=find('km'),vehicle=find('vehicle'),map=find('map'),mark=find('mark'),hint=find('hint'),math=find('math'),sum=find('sum')
 const pts=find('ring').getAttribute('points').split(' ').map(p=>p.split(',').map(Number))
 const outside=form.querySelector('.dist23')
 const towns=[...find('townList').options]
 const guide=document.querySelector('.guide20')
 let ticking=false
 function avoid(){
  if(!guide||ticking)return
  ticking=true
  requestAnimationFrame(()=>{
   ticking=false
   const f=form.getBoundingClientRect(),g=guide.getBoundingClientRect()
   guide.classList.toggle('overForm23',f.right>g.left&&f.top<g.bottom&&f.bottom>g.top)
  })
 }
 window.addEventListener('scroll',avoid,{passive:true})
 window.addEventListener('resize',avoid)
 if('ResizeObserver' in window)new ResizeObserver(avoid).observe(form)
 avoid()
 let far=false,estimated=false
 const van33=document.getElementById('van33'),slider33=document.getElementById('slider33'),amount33=document.getElementById('amount33'),ride33=document.getElementById('ride33'),reset33=document.getElementById('reset33')
 let example33=null,previous33=-1,timer33
 function draw33(){
  const actual=total()
  if(actual===example33)example33=null
  const cost=example33??actual, p=Math.min(1,cost/350000),type=vehicle.selectedIndex
  if(van33.dataset.type!==String(type)){
   van33.dataset.type=type
   const w=[55,66,84,99][type], wheels=[12,...(type>=2?[30]:[]),...(type===3?[48]:[]),w+20]
   van33.style.width=(w+36)+'px'
   van33.innerHTML=`<svg width="${w+36}" height="60" viewBox="0 0 ${w+36} 60">
   <path d="M3 42H${w+34}v7H3z" fill="#222538"/>
   <rect x="3" y="5" width="${w-3}" height="37" rx="4" fill="currentColor"/>
   <path d="M7 39h${w-11}" stroke="#000" opacity=".14" stroke-width="3"/>
   ${type===1?'<path d="M2 14v32h9" fill="none" stroke="#42445b" stroke-width="4"/>':''}
   <path transform="translate(${w/2-9} 14)" d="M1 1h19v18H1z" fill="white" opacity=".94"/>
   <path transform="translate(${w/2-9} 14)" d="M10 1v7M4 15h5" stroke="currentColor" stroke-width="3"/>
   <g transform="translate(${w+3} 0)"><path d="M0 43V13Q0 10 4 10H15Q19 10 21 14L30 30V43Z" fill="currentColor"/>
   <path d="M5 15H16L24 29H5Z" fill="#242b46"/><path d="M6 17h8l-8 9Z" fill="#7782a0"/>
   <path d="M24 37h6" stroke="#ffedac" stroke-width="5"/><path d="M5 33h6" stroke="#222538" stroke-width="2"/></g>
   ${wheels.map(x=>`<g class="tyre33"><circle cx="${x}" cy="51" r="9" fill="#222538"/><circle cx="${x}" cy="51" r="5" fill="#dbdfea"/><path d="M${x-3} 51h6" stroke="#64677c" stroke-width="2"/></g>`).join('')}</svg>`
  }
  if(document.activeElement!==amount33)amount33.value=cost.toLocaleString('ru-RU')
  slider33.value=Math.floor(p*350+.00001)*1000
  slider33.setAttribute('aria-valuetext',price(cost))
  ride33.classList.toggle('free33',p===1)
  ride33.style.setProperty('--pos33',p)
  if(previous33>=0&&previous33!==p){
   ride33.classList.add('rolling33')
   clearTimeout(timer33);timer33=setTimeout(()=>ride33.classList.remove('rolling33'),610)
  }
  previous33=p
  reset33.hidden=example33===null
  document.getElementById('hint33').textContent=p===1?'Порог бесплатной доставки достигнут':'До бесплатной доставки ещё '+price(350000-cost)
  return cost
 }
 slider33.oninput=()=>{example33=+slider33.value;render()}
 amount33.onfocus=()=>amount33.select()
 amount33.oninput=()=>{
  amount33.value=amount33.value.replace(/\D/g,'').slice(0,11)
  example33=+amount33.value;render()
 }
 amount33.onblur=()=>{amount33.value=(example33??total()).toLocaleString('ru-RU')}
 amount33.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();amount33.blur()}}
 reset33.onclick=()=>{example33=null;render()}

 function render(){
  const estimate33=draw33()
  const [base,rate]=vehicle.value.split(',').map(Number),distance=far?Number(km.value):0
  let amount=price(base+rate*distance),details=far?price(base)+' + '+distance+' км × '+price(rate)+'/км':'По Москве в пределах МКАД'
  if(far&&(!km.value||!km.validity.valid)){amount='Укажите км';details=price(base)+' + '+price(rate)+' за км за МКАД'}
  else if(estimate33>=350000){amount='Бесплатно';details='Сумма аренды от 350 000 ₽. Условия выезда уточнит менеджер.'}
  else if(distance>200){amount='По запросу';details='Для маршрутов дальше 200 км нужен отдельный расчёт.'}
  sum.textContent=amount
  math.textContent=details
 }
 function zone(isFar){
  far=isFar
  city.setAttribute('aria-pressed',String(!far))
  away.setAttribute('aria-pressed',String(far))
  form.closest('.ship23').classList.toggle('outside23',far)
  outside.hidden=km.disabled=!far
  km.required=far
  render()
 }
 function manual(isFar){
  mark.style.display='none'
  hint.textContent='Укажите адрес для менеджера. Зону можно выбрать на карте.'
  if(estimated)km.value=''
  estimated=false
  zone(isFar)
  if(isFar)km.focus({preventScroll:true})
 }
 function locate(x,y){
  let inside=false,best=Infinity
  for(let n=1;n<pts.length;n++){
   const [a,b]=pts[n-1],[c,d]=pts[n],dx=c-a,dy=d-b
   if((b>y)!==(d>y)&&x<a+dx*(y-b)/dy)inside=!inside
   const t=Math.max(0,Math.min(1,((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1)))
   best=Math.min(best,Math.hypot(x-a-dx*t,y-b-dy*t))
  }
  mark.setAttribute('transform','translate('+x+' '+(x===320&&y===265?255:y)+')')
  mark.style.display=''
  km.value=inside?'':String(Math.max(1,Math.round(best/11.4)))
  estimated=!inside
  hint.textContent=inside?'Точка в пределах МКАД. Улицу и дом укажите для менеджера.':'На карте расстояние по прямой. Ниже можно указать пробег по дороге.'
  zone(!inside)
 }
 city.onclick=()=>manual(false)
 away.onclick=()=>manual(true)
 map.addEventListener('click',e=>{
  const town=towns.find(o=>o.value===e.target.textContent&&e.target.closest('.town23'))
  if(!addr.value.trim()||towns.some(o=>o.value.toLowerCase()===addr.value.trim().toLowerCase()))addr.value=town?.value||''
  if(town){locate(...town.dataset.p.split(',').map(Number));return}
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
  locate(p.x,p.y)
 })
 addr.addEventListener('input',()=>{
  const text=addr.value.trim().toLowerCase().replace(/^г\.?\s+/,'')
  const town=towns.find(o=>o.value.toLowerCase()===text)
  if(town)locate(...town.dataset.p.split(',').map(Number))
  else hint.textContent=estimated?'Расстояние по прямой. Уточните километры по дороге.':'Зону и расстояние задайте вручную или отметьте точку на карте.'
 })
 km.addEventListener('input',()=>{estimated=false;hint.textContent='Используем введённое расстояние по дороге.';render()})
 vehicle.onchange=render
 form.addEventListener('submit',e=>{
  e.preventDefault()
  render()
  const note=['Уточните, пожалуйста, стоимость доставки.',addr.value.trim()?'Площадка: '+addr.value.trim():'',far?'За МКАД, '+km.value+' км'+(estimated?' по прямой.':'.'):'В пределах МКАД.', 'Машина: '+vehicle.selectedOptions[0].textContent+'.','Предварительный расчёт: '+sum.textContent+'.',example33!==null?'Пример расчёта для суммы аренды '+price(example33)+'. Сумму корзины не меняли.':cart.length?orderText().replace(/^Здравствуйте! */,''):''].filter(Boolean).join('\n')
  openLead20(note)
 })
 document.querySelector('dialog')?.addEventListener('close',render)
 window.addEventListener('pageshow',render)
 render()
})()
