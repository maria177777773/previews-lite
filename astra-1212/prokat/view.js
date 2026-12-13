const source='https://maria177777773.github.io/previews/prokat-v5-2026-12-01/',other='https://maria177777773.github.io/previews/prokat-sajt/'
const safe=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const price=n=>Number(n).toLocaleString('ru-RU').replaceAll(' ',' ')+' ₽'
const urls=x=>x.startsWith('/previews/')?'https://maria177777773.github.io'+x:x
const pic=(x,t='',cl='',lazy=true)=>'<img src="'+safe(urls(x))+'" alt="'+safe(t)+'" class="'+cl+'" '+(lazy?'loading="lazy"':'fetchpriority="high"')+' decoding="async">'
const paths={
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',down:'M5 9l7 7 7-7',out:'M6 18 18 6M6 6h12v12',
 menu:'M3 6h18M3 12h18M3 18h18',x:'M5 5l14 14M5 19 19 5',add:'M4 12h16M12 4v16',sub:'M4 12h16',check:'M4 12l5 5 11-11',copy:'M8 8h13v13H8zM15 5V3H3v12h2',
 cart16:'M2 3h3l3 13h11l3-9H6M10 20a1 1 0 1 0-2 0 1 1 0 0 0 2 0M19 20a1 1 0 1 0-2 0 1 1 0 0 0 2 0',grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 find:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 heart:'M12 21 3 12C-2 5 7 0 12 6c5-6 14-1 9 6Z',
 bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 0 1 8 0v3',
 pin:'M12 22S4.5 15 4.5 9.5a7.5 7.5 0 1 1 15 0C19.5 15 12 22 12 22ZM15 9.5a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 truck:'M3 17V5h11v12H9M3 17h1M14 8h4l4 5v4h-2m-6 0h2M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M20 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 shield:'M12 2l9 4v5c0 6-5 9-9 11-5-2-9-5-9-11V6Z M8 12l3 3 5-6',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 tune:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 chat:'M21 11c0 5-4 9-9 9l-4-1-6 2 2-6A9 9 0 1 1 21 11ZM8 11h.2M12 11h.2M16 11h.2',
 cal:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4',bin:'M3 6h18M5 6l1 15h12l1-15M9 6V3h6v3m-5 4v7m4-7v7'
}
const I=(k)=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
const B=(a,t,c='',label='')=>'<button type="button" class="'+c+'" data-act="'+safe(a)+'"'+(label?' aria-label="'+safe(label)+'"':'')+'>'+t+'</button>'
const L=(url,t,cl='',act='')=>'<a href="'+safe(url)+'" class="'+cl+'"'+(act?' data-act="'+safe(act)+'"':'')+'>'+t+'</a>'
const logo=()=>L('#top','<img src="../assets/l0.svg" alt="Прокат Столица" width="182" height="62">','logo')
const catPath=['katalog/shatry','katalog/mebel','katalog/svet','katalog/kejtering','katalog/stseny','katalog/zvuk','katalog/ekrany','katalog/stoly','katalog/stulya','katalog/fotozony','katalog/fotobudki','katalog/dekor','katalog/elki','katalog/attrakciony','didzhital','personal']
for (const v of Object.values(db)) if (v[2]===12 && v[0].includes('мармита')) {v[2]=3;v[6]='Посуда'}
const daily=content=>Object.keys(content).every(k=>db[k][4]==='сутки')
const chairTypes={'ps-817ecafe':'crystal','ps-0bc1a8e5':'smoke','ps-197d9873':'mahogany'}
const chairUrl='katalog/stulya/'
const seatKeys=Object.keys(db).filter(k=>db[k][2]===8&&!/^Подушка/.test(db[k][0]))
const seatPage=k=>seatKeys.includes(k)
const extra17={'ps-8e6c4d68':7,'ps-c1e5ff17':7,'ps-29b9bfd9':2,'ps-1f0965ba':6,'ps-1c78332e':2,'ps-a31b9d8d':4,'ps-4984762a':4,'ps-01bcd1dd':11,'ps-46206ced':3,'ps-7288229c':4,'ps-6ef8a2fb':4,'ps-3bbc2b92':1,'ps-8cc784e1':6,'ps-bbe7f318':1,'ps-584025f0':1,'ps-980bb4af':0,'ps-284d42fc':1,'ps-03332878':0,'ps-d4a5de57':13,'ps-c24bde8d':9,'ps-b01f0c42':0}
for(const [k,i] of Object.entries(extra17))if(db[k]?.[2]===-1)db[k][2]=i
const dup17=new Map(),route17={},identity17=new Map()
function canonicalKey(k){return dup17.get(k)||k}
function slug17(label){
 const letters='а б в г д е ё ж з и й к л м н о п р с т у ф х ц ч ш щ ъ ы ь э ю я'.split(' ')
 const latin='a b v g d e e zh z i y k l m n o p r s t u f h ts ch sh sch _ y _ e yu ya'.split(' ')
 return label.toLowerCase().replace(/(\d)\s*[х×x]\s*(?=\d)/g,'$1x').replace(/[а-яё]/g,t=>latin[letters.indexOf(t)]).replace(/[^a-z0-9]+/g,'-').slice(0,74).replace(/^-+|-+$/g,'')
}
const usedRoutes17=new Set()
for(const [id,a] of Object.entries(db)){
 const match=[a[0].toLowerCase(),a[1],a[4]].join('|')
 if(identity17.has(match)){
  const prev=identity17.get(match)
  if(id.startsWith('per-')){dup17.set(prev,id);identity17.set(match,id)}
  else dup17.set(id,prev)
 }else identity17.set(match,id)
}
for(const [id,a] of Object.entries(db)){
 if(dup17.has(id))continue
 const part=seatPage(id)?(chairTypes[id]?'chiavari-'+chairTypes[id]:id):slug17(a[0])||id
 const url=catPath[a[2]]+'/'+part
 route17[id]=(usedRoutes17.has(url)?url+'-'+id:url)+'/'
 usedRoutes17.add(url)
}
const itemHref=k=>route17[canonicalKey(k)]||'katalog/'

const sofas=['ps-1af8f2f1','ps-1ae78371','ps-24121511']
for(const k of [...sofas,'ps-ea9ba6bf'])db[k][3]='media/'+k+'.webp'
const kitHref=i=>packs[i][8]+'/#nabor-'+packs[i][9]
const catList=categories.map((n,i)=>Object.keys(db).filter(k=>db[k][2]===i))

const order=[0,1,5,9,13,3,4,15,7,8,2,6,12,10,11,14]
const catURL=i=>i===8?chairUrl:i===15?'personal/':catPath[i]+'/'
const ico=i=>'<span class="icon3" aria-hidden="true" style="--x:'+((i%4)*100/3)+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>'
const category=(i,brief=false)=>L(catURL(i),ico(i)+'<span>'+categories[i]+'</span>','category','cat:'+i)
const reasons=[...new Map(packs.slice(0,mainCount).map(p=>[p[8],p[1]])).entries()]
const popularLabels=['Всё','Корпоратив','Конференция','Выставка','Свадьба']
const starter=[12,0,19,31,42,48]
const pins={"0":[[0,50,21],[1,22,72],[3,34,55]],"2":[[3,49,21],[1,50,82],[7,78,42],[2,31,40]],"3":[[0,48,34],[1,49,60]],"4":[[0,34,19],[5,48,37],[2,49,77]],"5":[[0,41,22],[2,30,80],[6,71,44]],"6":[[0,50,31],[10,20,41],[2,52,70]],"7":[[0,49,26],[2,47,60],[4,72,26]],"8":[[3,78,34],[1,50,82],[0,26,62],[2,91,49]],"9":[[0,36,52],[4,76,38],[6,55,76]],"10":[[0,30,19],[3,31,44],[7,33,80]],"11":[[4,49,55],[10,37,77],[9,71,64]],"12":[[0,46,34],[2,68,46],[5,33,73]],"13":[[0,50,49],[1,70,47],[6,26,16]],"14":[[0,49,40],[1,19,43],[2,83,56]],"15":[[4,78,43],[8,35,48],[12,73,82],[9,61,42]],"16":[[4,15,24],[3,89,32],[9,21,71],[10,50,51]],"17":[[9,16,27],[12,27,75],[11,69,81]],"18":[[3,54,21],[13,18,39],[11,37,82],[16,69,51]],"19":[[0,16,44],[2,52,21],[5,86,33]],"20":[[0,49,48],[1,22,56],[5,69,82]],"21":[[4,40,55],[1,9,48],[3,55,82],[0,86,36]],"22":[[0,28,32],[2,87,38],[6,13,81],[5,62,70]],"23":[[1,46,61],[2,30,29],[0,88,19]],"24":[[8,52,48],[0,84,38],[2,36,39]],"25":[[6,39,71],[2,45,28]],"26":[[0,46,38],[2,19,38],[5,90,34]],"27":[[4,25,46],[9,80,75],[6,18,19],[1,56,31]],"28":[[3,17,47],[4,48,53],[11,70,82]],"29":[[0,38,18],[6,28,39],[2,35,74]],"30":[[0,25,28],[4,84,37],[14,21,69],[15,80,76]],"31":[[0,44,16],[3,51,50],[2,31,82]],"32":[[0,46,18],[2,24,71],[6,57,55]],"33":[[0,45,25],[3,46,80],[9,20,56]],"34":[[0,60,28],[7,26,56],[13,63,56],[2,40,71]],"35":[[0,33,38],[7,86,44],[14,18,68]],"36":[[0,50,59],[1,10,39],[2,18,75]],"37":[[0,89,26],[1,76,82],[2,63,32]],"38":[[0,51,21],[1,26,25],[2,20,82]],"39":[[0,44,19],[1,24,37],[10,33,80]],"40":[[0,50,27],[1,91,39],[4,46,51]],"41":[[0,57,36],[5,24,43],[16,19,72],[13,88,40]],"42":[[5,47,24],[6,85,38],[3,44,76]],"43":[[2,37,76],[3,53,81],[4,79,27]],"44":[[5,51,16],[1,20,70],[7,88,58],[2,48,82]],"45":[[1,48,20],[6,44,77],[10,9,42]],"46":[[0,17,22],[7,33,68],[9,85,45]],"47":[[0,17,39],[15,20,78],[2,51,18],[13,51,48]],"48":[[1,50,26],[6,15,37],[5,77,82]],"49":[[3,43,26],[2,24,70],[6,46,57]],"50":[[2,61,33],[6,16,72],[9,86,65],[7,15,38]],"51":[[1,50,39],[6,27,78],[2,75,48]],"52":[[0,31,36],[5,50,55]],"53":[[1,50,36],[6,30,55],[7,15,82]],"54":[[1,43,52],[6,60,50],[13,33,29]],"55":[[0,13,64],[2,49,57],[3,65,58],[5,25,25]],"56":[[2,11,63],[4,47,59],[6,86,66],[9,38,35]],"57":[[2,50,35],[7,18,60],[9,57,57],[11,83,72]],"58":[[11,42,77],[7,9,52],[5,45,32],[13,91,51]],"59":[[12,37,60],[9,91,52]],"60":[[0,34,66],[5,56,44],[6,90,61]],"61":[[4,14,45],[3,34,71],[1,82,40]],"62":[[0,42,21],[9,13,74],[7,71,47],[6,89,61]],"63":[[1,14,45],[8,86,52],[0,57,26]],"64":[[0,38,31],[1,67,43],[7,19,57],[9,55,69]],"65":[[2,56,37],[12,44,71],[9,12,54]],"66":[[15,38,37],[17,10,65],[2,57,48],[0,84,53]],"67":[[3,27,53],[2,15,34],[1,51,52]],"68":[[0,40,36],[3,54,69]],"69":[[3,47,61],[4,12,72]],"70":[[0,51,21],[4,42,74],[5,9,56]],"71":[[0,24,18],[1,52,35],[4,37,76],[5,15,59]],"72":[[0,30,17],[2,44,50],[4,64,77],[8,26,82]],"73":[[0,34,19],[3,52,36],[6,19,43],[11,35,77]],"74":[[0,36,26],[4,60,53],[13,32,58]],"75":[[5,46,64],[4,76,52],[1,9,30]],"76":[[1,47,37],[2,18,78],[3,50,75],[0,14,48]],"77":[[4,89,60],[6,49,42],[0,10,46]],"78":[[0,56,52],[1,52,77],[2,86,60],[4,72,28]],"79":[[0,15,20],[2,69,39],[5,57,75],[9,10,49]],"80":[[0,35,26],[9,84,26],[11,84,55],[5,15,37]],"81":[[1,78,19],[15,46,21]],"82":[[7,48,67],[3,10,48],[0,82,35],[2,26,46]],"83":[[6,53,47],[0,12,46],[8,76,66],[7,90,63]],"84":[[4,49,49],[5,52,74],[0,82,39],[7,12,52]],"85":[[0,79,31],[3,28,58],[4,77,60]],"86":[[4,52,38],[9,66,68],[1,25,38],[6,21,70]],"87":[[3,54,43],[0,24,36],[9,54,71],[14,90,67]],"88":[[1,51,17],[2,78,64],[3,22,80],[4,23,19]],"89":[[0,44,53],[3,51,82],[6,39,19],[5,90,52]],"90":[[0,49,42],[6,45,66],[3,25,37],[4,87,32]],"91":[[6,32,37],[4,67,43],[0,90,35]],"92":[[0,30,41],[5,76,28],[8,68,69],[1,44,67]],"93":[[0,48,39],[2,11,72],[5,29,71],[4,79,46]],"94":[[0,50,38],[3,18,79],[4,33,65],[2,28,35]],"95":[[0,51,46],[2,13,37],[3,81,62],[4,26,78]],"96":[[1,50,50],[6,15,51],[0,65,48]],"97":[[0,49,33],[8,16,72]],"98":[[5,71,28],[11,36,66],[10,89,71]],"99":[[0,48,43],[6,29,36],[4,82,62]],"100":[[6,38,82],[1,74,40]],"101":[[0,37,42],[1,66,34],[6,74,76]],"102":[[7,13,68],[8,57,19]],"103":[[1,26,37],[10,77,70],[11,22,66],[3,88,48]],"104":[[2,51,40],[4,84,33],[11,13,72],[7,16,47]],"105":[[0,41,24],[1,89,38],[2,42,52],[3,25,47]],"106":[[0,28,44],[1,57,44],[3,84,54]],"107":[[0,51,54],[4,35,50],[2,91,45],[5,52,23]],"108":[[1,58,25],[5,30,29],[8,36,68],[10,16,62]],"109":[[1,68,28],[4,10,31],[7,78,73]],"110":[[1,50,47],[7,88,53],[12,27,79],[2,29,46]],"111":[[0,49,27],[1,67,28],[5,61,70]],"112":[[0,48,44],[5,30,50],[2,81,72],[3,20,82]],"113":[[4,50,62],[0,26,52],[2,87,64]],"114":[[4,60,49],[2,22,50]],"115":[[11,46,51],[4,67,44],[12,86,41]],"116":[[0,23,26],[15,42,35],[1,80,25],[9,44,60]],"117":[[5,32,48],[3,56,42],[0,87,72]],"118":[[1,50,37],[3,22,48],[4,76,46]],"119":[[4,52,46],[7,81,60]],"120":[[1,50,43],[7,84,55],[8,30,68]],"121":[[1,48,25],[9,49,78],[6,14,44]],"122":[[11,62,50],[10,45,75],[1,9,44]],"123":[[2,17,52],[6,48,36],[7,70,53],[3,89,75]],"124":[[7,23,67],[2,87,82],[1,91,34],[9,36,41]],"125":[[1,50,58],[6,51,23],[4,28,80],[7,84,64]],"126":[[3,51,42],[6,22,80],[8,27,16],[9,13,56]],"127":[[0,43,36],[5,65,58],[7,25,26],[11,19,60]],"128":[[3,52,40],[14,51,72],[8,17,39]],"129":[[0,69,41],[6,11,53],[4,41,16],[3,59,71]],"130":[[3,31,47],[0,82,48]],"131":[[2,20,37],[6,51,47],[5,52,74],[8,78,26]],"132":[[3,13,57],[0,34,52],[8,50,52],[11,30,21]],"133":[[14,51,23],[15,22,70],[16,74,71],[9,39,61]],"134":[[15,50,50],[9,75,34],[13,90,56],[3,19,60]],"135":[[0,46,47],[9,83,66],[8,91,42]],"136":[[0,48,45],[10,13,78],[7,9,40]],"137":[[3,49,58],[5,50,33],[10,12,68]],"138":[[0,51,20],[9,54,68],[14,25,68]],"139":[[0,22,61],[1,37,37],[7,76,49],[12,90,47]],"140":[[7,50,39],[0,15,38],[1,58,75]],"141":[[0,51,45],[6,82,41],[2,39,81]],"142":[[2,14,26],[7,90,24],[4,51,69],[0,57,19]],"143":[[0,50,21],[6,44,45],[3,24,77],[5,90,40]],"144":[[6,63,43],[7,21,50],[0,73,19],[8,42,81]],"145":[[0,29,42],[16,15,72],[13,76,37],[14,85,61]],"146":[[16,44,55],[8,22,54],[19,64,63]],"147":[[0,43,31],[3,56,49],[5,37,80],[6,90,31]],"148":[[0,55,18],[3,24,30],[6,88,35]],"149":[[1,50,41],[4,87,52]],"150":[[0,64,34],[3,86,50]],"151":[[2,52,30],[1,74,36],[7,10,58]],"152":[[4,54,69],[5,11,36],[3,82,56]],"153":[[0,14,26],[6,46,17],[1,84,54],[4,25,80]],"154":[[1,13,51],[3,42,67],[6,89,72]],"155":[[3,45,51],[6,88,51],[5,13,55],[0,58,33]],"156":[[11,20,48],[10,35,35],[4,74,47]],"157":[[0,12,28],[5,50,24],[8,73,78],[11,73,27]],"158":[[5,50,24],[20,87,56],[6,63,36]],"159":[[1,52,22],[0,44,56],[3,73,70]],"160":[[0,44,48],[1,84,39]],"161":[[0,49,27],[5,27,71],[4,87,45]],"162":[[3,50,39],[5,23,44],[7,80,44]],"163":[[3,51,41],[1,27,38],[2,52,82]],"164":[[3,12,23],[4,37,32]],"165":[[0,10,60],[1,57,61]],"166":[[0,24,65],[1,65,67],[3,21,25],[4,69,43]],"167":[[0,61,34],[3,23,50],[1,89,40]],"168":[[2,60,24],[0,10,35]],"169":[[0,21,18],[8,50,37],[2,17,75],[4,72,78]],"170":[[8,78,23],[16,91,43],[26,56,73],[20,54,34]],"171":[[0,34,33],[1,51,43],[3,52,71],[6,90,23]],"172":[[2,48,27],[3,34,47],[8,55,76],[6,80,75]],"173":[[1,12,32],[0,75,32],[2,29,68],[5,75,80]],"174":[[3,50,41],[7,67,45],[11,50,78],[8,9,51]],"175":[[3,50,50],[8,23,47],[11,80,76],[10,37,69]],"176":[[0,21,23],[5,70,44],[8,41,68],[13,89,24]],"177":[[1,18,34],[0,83,22],[2,40,62],[3,76,81]],"178":[[0,35,32],[1,11,46],[2,90,26]],"179":[[0,33,21],[3,46,49],[1,22,38]],"180":[[3,50,23],[11,13,38],[6,22,65],[2,48,82]],"181":[[0,65,22],[5,32,61],[8,57,79],[9,41,38]],"182":[[7,22,56],[3,56,51]],"1":[[2,15,46],[1,29,79],[11,53,18],[6,74,56],[7,88,67]],"183":[[0,67,48]],"184":[[3,44,55]],"185":[[2,18,40],[3,52,32]],"186":[[3,52,48]],"187":[[0,30,51],[1,48,38],[2,13,39]],"188":[[0,49,60],[1,85,42],[2,18,42]],"189":[[0,37,62],[1,55,24],[2,77,52]],"190":[[1,32,55],[3,58,43],[2,19,68]]}
const spot=(x,y,n,info,act,href)=>{
 const cls='spot '+(x<35?'right':x>60?'left':'')+(y<45?' below':'')
 const body='<span>'+I('add')+'</span><span class="tip">'+safe(n)+'<b>'+safe(info)+'</b></span>'
 const props=' class="'+cls+'" style="left:'+x+'%;top:'+y+'%" data-act="'+act+'" aria-label="'+safe(n+', '+info)+'"'
 return href?'<a href="'+href+'"'+props+'>'+body+'</a>':'<button type="button"'+props+'>'+body+'</button>'
}
const dots=(data,ids,alt=false)=>data.map(([i,x,y])=>{
 const k=ids[i],[n,p]=db[k]
 return spot(x,y,(alt?'В составе · ':'')+n,'от '+price(p)+' за '+db[k][4],'item:'+k,itemHref(k))
}).join('')
const intro=()=>`<section class="party" aria-labelledby="mainTitle"><div class="pitch">
<h1 id="mainTitle">Всё для<br>праздника<br><em>напрокат</em></h1>
<p>От пары стульев до целого фестиваля.<br>Выберите готовый набор или соберите свой.</p>
<div class="actions">${B('toOrder','Заказать '+I('arrow'),'btn red')}${L('gotovye-nabory/','Готовые наборы','btn white')}${B('build','Собрать самому','buildLink')}</div></div>
<div class="tent">${pic('../assets/tent.webp','Шатёр с барной стойкой, диваном и звуком','',false)}${dots([[0,38,27],[1,9,52],[3,55,59]],heroPins)}${spot(24,80,'Мягкие диваны','от '+price(Math.min(...sofas.map(k=>db[k][1])))+' за сутки','sofas')}${spot(86,18,'Оформление шарами','Подобрать цвета и декор','balloons')}</div></section>
<div class="trust">${[['pin','Москва и область'],['layers','Готовые наборы'],['truck','Доставка и монтаж'],['shield','Работаем по договору']].map(([ic,t])=>'<span>'+I(ic)+t+'</span>').join('')}</div>`
const card=i=>sceneCard(i)
const product=(k,second='')=>{
 const [n,p,c,u,unit]=db[k]
 if(typeof second!=='string')second=''
 return `<article class="product"><div class="object${studio[k]?' studio':''}">${L(itemHref(k),studio[k]?studioPic(k)+(liveShots[k]?pic(liveShots[k].src,liveShots[k].scene?n+' на площадке':n+' с другого ракурса','hoverShot'):''):pic(lights[k]?'media/v14/'+lights[k]+'.webp':u,n)+(second?pic(second,n+' · другой ракурс','altImg17'):''),'objectPhoto'+(second?' twice17':''),'item:'+canonicalKey(k))}${B('like:'+canonicalKey(k),I('heart'),'fav','В избранное · '+n)}</div>
 <h3>${L(itemHref(k),safe(n),'','item:'+canonicalKey(k))}</h3><div class="footline"><b>от ${price(p)} <small>за ${safe(unit||'сутки')}</small></b>${B('add:'+canonicalKey(k),I('add'),'circle ink','В смету · '+n)}</div></article>`
}
const tabs=(titles,act,active=0)=>titles.map((t,i)=>B(act+':'+i,t,'tab'+(active===i?' on':''))).join('')
const browses=(id)=>'<div class="arrows">'+B('slide:'+id+':-1',I('prev'),'circle muted','Назад')+B('slide:'+id+':1',I('next'),'circle muted','Вперёд')+'</div>'
const serviceCards=[
 ['personal/','Персонал','Ведущие, диджеи, фотографы и команда на площадке','media/v15/helper.webp',''],
 ['ploshchadki/','Подбор площадки','Лофты, банкетные залы и веранды в Москве и области','media/v15/space.webp',''],
 ['brending/','Брендинг','Логотип и фирменные цвета на шатрах, стойках и фотозонах','media/v15/brand.webp','']]
const services=()=>serviceCards.map(([path,t,d,src,a])=>L(path,'<div class="svcPic">'+pic(src,t)+'</div><div class="svcTitle"><h3>'+t+'</h3>'+I('out')+'</div><p>'+d+'</p>','service',a)).join('')
const faq=[
 ['Как оформить заказ?','Добавьте в смету набор или отдельные позиции, сообщите менеджеру дату и отправьте список. Он проверит наличие, согласует доставку и монтаж. Затем оформим договор и счёт. В день мероприятия привезём и установим оборудование.'],
 ['Что входит в стоимость аренды?','В каждой карточке указан срок проката. Обычно это сутки, у некоторых позиций цена указана за несколько часов или услугу. Доставку и монтаж менеджер рассчитает по адресу и условиям площадки.'],
 ['Можно ли менять готовый набор?','Да. Нажмите «В смету» в составе набора. В смете можно изменить количество, убрать лишние позиции и добавить другие из каталога.'],
 ['Как заказать оборудование по договору?','Укажите в заявке, что заказ от компании. Менеджер подтвердит дату, состав и цену, подготовит договор и выставит счёт.'],
 ['Куда вы доставляете оборудование?','Привозим на площадки в Москве и Московской области. Заказ от 350 000 ₽ доставляем бесплатно. Для расчёта сообщите адрес, этаж и возможность подъехать к месту разгрузки.'],
 ['Какие сроки нужны для бронирования?','Наличие зависит от даты и количества. Отправьте смету, как только знаете дату. Если часть оборудования уже занята, менеджер предложит замену.']]
const qa=()=>faq.map(([q,a])=>'<details name="question"><summary>'+q+I('add')+'</summary><p>'+a+'</p></details>').join('')
const links=()=>[
 ['Каталог проката',L('katalog/','Все категории'),...[0,1,8,9,4,5,2,13].map(i=>L(catURL(i),categories[i],'','cat:'+i)),L('katalog/pufy/','Пуфы')],
 ['Мероприятия',L('gotovye-nabory/','Готовые наборы'),L('#holidays','Актуальные праздники'),L('prazdniki/','Все поводы'),L('svadba/','Свадьба'),L('korporativ/','Корпоратив'),L('ploshchadki/','Подбор площадки'),L('brending/','Брендинг'),L('personal/','Персонал')],
 ['Клиентам',L('usloviya/','Условия проката'),B('about','О компании'),B('how','Как заказать'),B('faq','Вопросы и ответы'),L(source+'akcii/','Акции'),L(other+'tendery/','Тендеры и закупки'),L(catURL(3),'Кейтеринг и посуда'),B('toOrder','Оставить заявку')]
].map(([title,...a])=>'<details class="footgroup" open><summary>'+title+I('down')+'</summary><div>'+a.join('')+'</div></details>').join('')
const chatlinks=messageLinks
const header=()=>`<header><div class="wrap nav">
${logo()}${B('catalog',I('grid')+'Каталог','btn ink browse')}
<nav>${L('gotovye-nabory/','Готовые наборы')}${L('prazdniki/','Праздники')}${L('brending/','Брендинг')}${L('ploshchadki/','Подбор площадки')}${L('personal/','Персонал')}${L('usloviya/#contacts','Контакты','navContact')}</nav>
<div class="tools">${B('search',I('find'),'action','Поиск')}${B('fav',I('heart')+'<i></i>','action','Избранное')}${B('cart',I('bag')+'<span>Смета</span><strong>0</strong>','bag','Моя смета')}${B('menu',I('menu'),'action hamburger','Меню')}</div>
</div></header>`
const footer=()=>`<section class="wrap quick quickLinks helpLinks" aria-label="Помощь с заказом">${B('how','Как заказать '+I('arrow'))}${B('faq','Частые вопросы '+I('arrow'))}${B('about','О компании '+I('arrow'))}</section>
<footer class="blueFoot"><div class="garland" aria-hidden="true">${'<i></i>'.repeat(64)}</div><div class="wrap"><div class="footgrid"><div class="footbrand">${logo()}<p>Прокат оборудования в Москве и области. Работаем по договору.</p>${companyContacts()}${chatlinks()}</div>${links()}</div><div class="bottom"><span>© 2026 Прокат Столица</span>${L(other+'politika/','Политика обработки персональных данных')}${L('#top','Наверх ↑')}</div></div></footer>`
const page=()=>`${header()}<main class="wrap">
<form id="mainSearch" role="search" autocomplete="off">
 ${I('find')}<input type="search" id="mainQuery" maxlength="96" role="combobox" aria-label="Поиск по каталогу" aria-autocomplete="list" aria-controls="mainSuggestions" aria-expanded="false" placeholder="Что ищете? Например, стул, шатёр или фотозону">
 <button class="clearSearch" type="reset" aria-label="Очистить поиск" hidden>${I('x')}</button>
 <button class="btn ink" type="submit">Найти</button>
 <div class="searchResults" hidden><div id="mainSuggestions" role="listbox" aria-label="Подсказки"></div><div class="searchInfo" role="status"></div><button class="searchMore" type="button"></button></div>
</form>
${intro()}
${holidays()}
<section id="sets" class="block">
<div class="title"><h2 id="setsTitle">Готовые наборы</h2>${L('gotovye-nabory/',I('tune')+'Все наборы и фильтры','soft')}</div>
<p id="setExample">В Москве аренда набора ${L(kitHref(0),'«'+packs[0][0]+'»')} на ${packs[0][2]} гостей стоит от ${price(packs[0][6])} за сутки. В него входят ${packs[0][7]['ps-817ecafe']} прозрачных стульев ${L(itemHref('ps-817ecafe'),'Кьявари')}.</p><div class="linebar"><div class="tabs" id="reasons"></div>${browses('kits')}</div>
<p class="pickInfo" id="pickInfo" hidden></p>
<div class="rail kits" id="kits">${starter.map(card).join('')}</div>
</section>
<section class="block" id="catalog">
<div class="title"><h2>Каталог проката</h2>${B('search',I('find')+'<span>Найти оборудование</span>','searchBtn','Поиск по каталогу')}</div>
<div class="cats">${order.map(i=>category(i)).join('')}</div>
${B('expand','Все категории '+I('down'),'soft expand')}
</section>
<section class="block" id="popular">
<div class="title"><h2>Чаще всего заказывают</h2>${B('showTop','Все 30 '+I('arrow'),'textLink')}</div>
<div class="linebar"><div class="tabs" id="topTabs">${tabs(popularLabels,'top')}</div>${browses('popularItems')}</div>
<div class="rail popular" id="popularItems">${popular30[0].map(k=>product(k)).join('')}</div>
</section>
<section class="block" id="also"><h2>Ещё для вашего события</h2><div class="serviceGrid">${services()}</div></section>
${orderBox()}
<section class="quick">${B('how','Как заказать '+I('arrow'))}<details><summary>Частые вопросы ${I('down')}</summary><div class="faq">${qa()}</div></details>${B('about','О компании '+I('arrow'))}</section>
</main>${footer()}`

const genitive={
 'svadba':'свадьбы','den-rozhdeniya':'дня рождения','novyj-god':'Нового года','detskij-prazdnik':'детского праздника','vypusknoj':'выпускного','prazdnik-na-ulice':'праздника на улице','koncert-festival':'концерта и фестиваля','korporativ':'корпоратива','konferenciya-vystavka':'конференции и выставки','sportivnoe-meropriyatie':'спортивного праздника','den-kompanii':'дня компании','gender-pati':'гендер-пати','timbilding':'тимбилдинга','1-maya':'1 мая','1-sentyabrya':'1 сентября','14-fevralya':'14 февраля','23-fevralya':'23 февраля','8-marta':'8 марта','9-maya':'9 мая','den-bankovskogo-rabotnika':'Дня банковского работника','den-energetika':'Дня энергетика','den-goroda-moskvy':'Дня города Москвы','den-kosmonavtiki':'Дня космонавтики','den-materi':'Дня матери','den-uchitelya':'Дня учителя','den-zashchity-detej':'Дня защиты детей','hellouin':'Хэллоуина','maslenitsa':'Масленицы','rozhdestvo':'Рождества и детских ёлок','tatyanin-den':'Татьяниного дня'
}
const occHref=s=>s+'/'
const occName=s=>reasons.find(a=>a[0]===s)?.[1]||''
const monthShort=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря']
const eventArt=s=>coverIds.includes(s)?coverURL(s):seasons[s]?'media/calendar/'+s+'.webp':s==='svadba'?'media/v15/wedding.webp':packs.find(x=>x[8]===s)[5]
const allSeason={
 'den-energetika':['12-22','12-22','22 декабря'],'rozhdestvo':['01-07','01-07','7 января'],
 'den-bankovskogo-rabotnika':['12-02','12-02','2 декабря'],'prazdnik-na-ulice':['06-12','06-12','12 июня'],
 'svadba':['07-01','07-31','Июль'],'koncert-festival':['08-01','08-31','Август']
}
function nextHolidays(now=new Date()){
 const today=new Date(now.valueOf()+10800000).toISOString().slice(0,10)
 const year=+today.slice(0,4)
 const list=upcoming(now)
 for(const [slug,[start,end,when]] of Object.entries(allSeason)){
  const y=year+Number(year+'-'+end<today)
  list.push({slug,name:({'prazdnik-na-ulice':'День России','svadba':'Сезон свадеб','koncert-festival':'Летние фестивали','rozhdestvo':'Рождество'})[slug]||occName(slug),start:y+'-'+start,when})
 }
 return list.sort((a,b)=>a.start.localeCompare(b.start))
}
function dateCaption(item){
 let [year,month,day]=item.start.split('-').map(Number)
 const span=seasons[item.slug]?.[0]?.[year]
 if(item.when)return item.when
 if(item.slug==='novyj-god')return 'Декабрь и январь'
 if(item.slug==='vypusknoj')return 'Май, июнь и июль'
 return day+(span&&span[0]!==span[1]?'–'+Number(span[1].slice(3)):'')+' '+monthShort[month-1]
}
function holidayList(now){
 return nextHolidays(now).map(item=>{
  const {slug,name}=item
  return L(occHref(slug),'<div class="seasonPic">'+pic(eventArt(slug),name)+'<time>'+dateCaption(item)+'</time></div><span><b>'+safe(name)+'</b>'+I('arrow')+'</span><small>Смотреть готовые наборы</small>','holiday')
 }).join('')
}
function holidays(){
 return '<section class="block" id="holidays"><div class="title"><h2>Актуальные праздники</h2><div class="rowActions">'+L('prazdniki/',I('cal')+'Все поводы','textLink calendarLink')+browses('holidayStrip')+'</div></div><div class="holidayList rail" id="holidayStrip">'+holidayList()+'</div></section>'
}
function orderBox(k='',hint=''){
 const kind=k?(seatPage(k)?'Заказать стулья':db[k][2]===15?'Пригласить на событие':'Рассчитать заказ'):hint||'Подберём всё под ваш бюджет'
 return '<section class="block quoteBox smallOrder" id="order"><div class="invite"><h2>'+safe(kind)+'</h2><p id="quoteText" '+(k?'':'hidden')+'>'+(k?safe(db[k][0])+' · 1 шт. от '+price(db[k][1])+' за '+safe(db[k][4]):'')+'</p><div class="ticket"><strong>−5%</strong><span>Скидка на заказ<small>За заявку через форму и ответ на звонок менеджера.</small></span></div></div>'+quickForm()+'</section>'
}
function quickForm(){
 return '<form class="quickForm" autocomplete="on"><div class="fields15"><label>Имя<input name="client" autocomplete="given-name" placeholder="Ваше имя" maxlength="70"></label><label>Телефон<input type="tel" inputmode="tel" name="phone" autocomplete="tel" required maxlength="22" placeholder="+7 (___) ___-__-__"></label><label>Событие <small>по желанию</small><input type="text" name="event" placeholder="Свадьба, 50 гостей" maxlength="180"></label></div><div class="orderButtons">'+orderChannel('telegram','Telegram',contact.tg)+orderChannel('max','Max',contact.max)+'<button class="btn red" type="submit">Получить скидку 5% '+I('arrow')+'</button>'+'</div><label class="legal"><input name="consent" type="checkbox" required><span>Я даю согласие на '+L(other+'politika/','обработку данных')+'</span></label></form>'
}
function personStrip(items=['per-01','per-05','per-fo'],title='Люди на ваше мероприятие'){
 return '<section class="block crew"><div class="title"><h2>'+title+'</h2>'+L('personal/','Весь персонал '+I('arrow'),'textLink')+'</div><div class="crewRow">'+items.map(k=>L(itemHref(k),pic(db[k][3],db[k][0])+'<span><b>'+safe(db[k][0])+'</b><small>от '+price(db[k][1])+' за '+db[k][4]+'</small></span>'+I('out'),'roleMini')).join('')+'</div></section>'
}
function serviceNav(){
 return '<nav class="miniServices">'+L('personal/','Персонал '+I('arrow'))+L('ploshchadki/','Подбор площадки '+I('arrow'))+L('brending/','Брендинг '+I('arrow'))+'</nav>'
}
function linesOf(content){
 return Object.entries(content).map(([k,q])=>{
  const [name,p,cat,img,u]=db[k]
  const inside=pic(img,name)+'<span>'+safe(name)+'<small>'+q+' × '+price(p)+' за '+safe(u)+'</small></span><b>'+price(q*p)+'</b>'
  return L(itemHref(k),inside,'piece')
 }).join('')
}
function eventPaths(slug){
 return packs.map((x,i)=>x[8]===slug?i:-1).filter(i=>i>=0)
}
function sceneCard(i,long=false){
 const [n,event,g,t,pl,url,p,content,slug,ref]=packs[i],action='pack:'+i
 return '<article class="kit" '+(long?'id="nabor-'+ref+'"':'')+'><div class="scene">'+L(kitHref(i),pic(url,n),'',action)+dots(pins[i]||[],Object.keys(content),[77,87,100,159,164].includes(i))+'</div><div class="subline">'+safe(long?[t,pl].filter(Boolean).join(' · '):event+' · '+t)+'</div><h3>'+L(kitHref(i),safe(n),'',action)+'</h3>'+(long?'<p class="sampleItems">'+safe(Object.entries(content).slice(0,2).map(([k,qty])=>db[k][0]+' × '+qty).join(', '))+(Object.keys(content).length>2?' и ещё '+(Object.keys(content).length-2):'')+'</p><details class="contents"><summary>Цены по позициям '+I('down')+'</summary>'+linesOf(content)+'</details>':'')+'<div class="footline"><b>от '+price(p)+'<small>'+(daily(content)?'за сутки':'за набор')+'</small></b>'+B(action,'Подробнее '+I('arrow'),'soft moreKit','Подробнее о наборе «'+n+'»')+B('append:'+i,I('cart16'),'addKit','В смету весь набор «'+n+'»')+'</div></article>'
}

function calendarView(filter=false){
 const labels=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь']
 const now=new Date(Date.now()+10800000)
 const year=now.getUTCFullYear(),m=now.getUTCMonth()
 const eventLink=(key,title,day='')=>L(occHref(key),(day?'<span>'+day+'</span>':'')+'<b>'+safe(title)+'</b>'+I('next'),'occasionLink',filter?'occasion:'+key:'')
 const extra=[
  [['01','novyj-god','Новый год'],['07','rozhdestvo','Рождество']],
  [],[],[],[],
  [['12','prazdnik-na-ulice','День России'],['1–30','vypusknoj','Выпускные']],
  [['1–10','vypusknoj','Выпускные'],['1–31','svadba','Свадебный сезон'],['1–31','prazdnik-na-ulice','Праздник на улице']],
  [['1–31','koncert-festival','Фестивали'],['1–31','sportivnoe-meropriyatie','Спортивные праздники']],
  [],[],[['04','prazdnik-na-ulice','День народного единства']],
  [['1–31','novyj-god','Новогодние корпоративы'],['02','den-bankovskogo-rabotnika','День банковского работника'],['22','den-energetika','День энергетика'],['с 25','rozhdestvo','Детские ёлки']]
 ]
 const monthCells=Array.from({length:12},(_,i)=>{
  const month=(m+i)%12,y=year+Number(month<m)
  const rows=extra[month].slice()
  for(const [key,[dates,title]] of Object.entries(seasons)){
   const r=dates[y]||dates['*']
   if(!r||key==='novyj-god'||Number(r[0].slice(0,2))!==month+1)continue
   const day=r[0].slice(3),end=r[1].slice(3)
   const range=key==='vypusknoj'?'с 24':day===end?day:Number(day)+'–'+Number(end)
   rows.push([range,key,({'1-sentyabrya':'День знаний','14-fevralya':'День влюблённых','23-fevralya':'23 февраля','8-marta':'8 марта'})[key]||title])
  }
  rows.sort((a,b)=>parseInt(a[0].replace(/^с /,''))-parseInt(b[0].replace(/^с /,'')))
  return '<section class="monthCard season'+Math.floor(((month+1)%12)/3)+'"><h3>'+labels[month]+'<small>'+y+'</small></h3>'+rows.map(([day,key,title])=>eventLink(key,title,day)).join('')+'</section>'
 }).join('')
 const rest=reasons.filter(([k])=>!seasons[k]&&!['den-bankovskogo-rabotnika','den-energetika','rozhdestvo'].includes(k))
 return '<div class="dateTabs"><button type="button" class="selected" aria-pressed="true">'+I('cal')+'Календарь</button><button type="button" aria-pressed="false">'+I('layers')+'По событию</button></div><div class="yearGrid">'+monthCells+'</div><div hidden class="noDate">'+rest.map(([k,t],i)=>L(occHref(k),pic(packs.find(v=>v[8]===k)[5],'')+'<b>'+safe(t)+'</b>'+I('next'),'',filter?'occasion:'+k:'')).join('')+'</div>'
}

const companyContacts=()=>'<div class="footDirect"><a href="tel:+79911501001">+7 (991) 150-10-01</a><a href="mailto:info@catalystrussia.ru">info@catalystrussia.ru</a></div>'
function orderChannel(key,title,url){
 return '<a class="channel '+key+'" target="_blank" rel="noopener noreferrer" href="'+safe(url)+'">'+messengerIcon(key)+title+I('out')+'</a>'
}
const popular30=tens.map((start,group)=>{
 const scores=new Map()
 for(const p of packs){
  const area=[false,p[8]==='korporativ'||p[8]==='den-kompanii',p[8]==='konferenciya-vystavka'&&!/выстав/i.test(p[0]),p[8]==='brending'||/выстав/i.test(p[0]),p[8]==='svadba'][group]
  for(const id of Object.keys(p[7]))if(db[id]&&db[id][3]&&db[id][1]>0&&db[id][2]!==15)scores.set(id,(scores.get(id)||0)+1+(area?1000:0))
 }
 return [...new Set([...start,...[...scores.keys()].sort((a,b)=>scores.get(b)-scores.get(a))])].slice(0,30)
})
const guideIcons=[
 '<path d="M4 13h40v6H4zM7 19v22h34V19M15 13V6h18v7M15 26h18M15 32h10"/>',
 '<path d="M8 8h32v32H8zM8 32l10-11 9 10 5-6 8 9"/><circle cx="31" cy="16" r="3"/>',
 '<path d="M4 33V10h24v23H16M4 33h3M28 17h8l8 9v7h-3M28 33h4M36 17v9h8"/><circle cx="11.5" cy="34" r="4.5"/><circle cx="36.5" cy="34" r="4.5"/>'
]
function promoPrice(id){
 const plan=[
  ['Аренда конструкций','От '+price(packs[id][6])+' за сутки','Для холла берём стойку ресепшен, две стойки с полками и стенд. На полках можно разместить образцы, на стенде показать логотип.'],
  ['Печать и оформление','По вашему макету','Для расчёта пришлите логотип и укажите, какие стороны стоек увидят гости. От площади печати зависит стоимость оформления.'],
  ['Доставка и монтаж','По адресу площадки','Сообщите адрес, этаж и время заезда. Уточним, где можно разгрузиться и когда нужно разобрать промозону.']
 ]
 return '<section class="block promoParts"><h2>Что входит в стоимость промозоны?</h2><div>'+plan.map(([title,sub,text],i)=>'<article><div><svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">'+guideIcons[i]+'</svg><span>0'+(i+1)+'</span></div><h3>'+title+'</h3><strong>'+sub+'</strong><p>'+text+'</p></article>').join('')+'</div></section>'
}
const finderGroups=[
 ['povod','Повод',[['','Все поводы'],...reasons]],
 ['gosti','Количество гостей',[['','Любое число'],['0-50','До 50 человек'],['51-100','От 51 до 100'],['101-300','От 101 до 300'],['301-500','От 301 до 500'],['501-1000','От 501 до 1 000'],['1001-3000','От 1 001 до 3 000']]],
 ['budget','Бюджет на набор',[['','Любой бюджет'],['0-100000','До 100 000 ₽'],['100001-500000','Свыше 100 до 500 тыс. ₽'],['500001-1000000','Свыше 500 тыс. до 1 млн ₽'],['1000001-','Свыше 1 млн ₽']]]
]
const setChoices=Array.from({length:mainCount},(_,i)=>i)
const firstSets=[...new Set([...starter,...setChoices])].slice(0,9)
function finderHTML(){
 const field=([name,label,opts])=>'<label>'+label+'<span><select name="'+name+'">'+opts.map(([key,title])=>'<option value="'+safe(key)+'">'+safe(title)+'</option>').join('')+'</select>'+I('down')+'</span></label>'
 return '<section class="finder"><div class="finderHeading"><h1 id="bundleTitle">Готовые наборы</h1>'+B('toOrder','Заказать подбор '+I('arrow'),'btn red')+'</div><p>Оборудование для мероприятий в Москве и области. Выберите комплект, посмотрите состав и измените его в смете.</p><form id="packFinder">'+finderGroups.map(field).join('')+'<button type="reset">'+I('x')+'Сбросить</button></form><div class="findCount"><b role="status" id="matches">Найдено наборов · '+mainCount+'</b><span id="eventPath"></span></div><div class="fullKits" id="setResults">'+firstSets.map(card).join('')+'</div><div class="finderMore"><button class="btn" type="button" id="further">Показать ещё '+I('down')+'</button></div></section>'
}
function moreBundles(matches,k){
 const rest=matches.slice(3)
 if(!rest.length)return ''
 return '<details class="moreCombinations"><summary>Ещё наборы с этой моделью · '+rest.length+I('down')+'</summary><nav>'+rest.map(([v,i])=>L(kitHref(i),'<span>'+safe(v[0])+'<small>'+v[7][k]+' шт. в наборе · от '+price(v[6])+' за комплект</small></span>'+I('out'),'','pack:'+i)).join('')+'</nav></details>'
}
const shipping16=sum=>sum>=350000?'Доставка бесплатная. Монтаж рассчитаем отдельно.':'Доставка и монтаж рассчитываются отдельно. При заказе от '+price(350000)+' доставка бесплатная.'
