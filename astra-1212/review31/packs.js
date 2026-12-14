pins[48]=[[4,44,77],[5,83,84]];pins[194]=[[0,24,66],[1,74,79]];pins[187]=[[1,76,62],[2,28,77]];pins[191]=[[0,18,80],[1,51,80],[2,82,80]];
packs[194][5]='../review31/img/set194.jpg';packs[194][0]='Фуршет с парным бармен-шоу';
packs[48][5]='../review31/img/set48.webp';packs[48][0]='Мастер-класс на 20 участников';
packs[187][5]='../review31/img/set187.webp';packs[187][0]='Ведущий, диджей, бармен-шоу и администратор';
packs[191][5]='../review31/img/set191.jpg';packs[191][0]='Свадебный банкет с ведущим, диджеем и официантами';

;(()=>{
const art=[{"title": "Татьянин день", "slug": "tatyanin-den", "src": "../review31/img/tatyanin-den.webp", "alt": "Участники квиза обсуждают ответ в команде"}, {"title": "День энергетика", "slug": "den-energetika", "src": "../review31/img/den-energetika.webp", "alt": "Ведущий с микрофоном обращается со сцены к гостям корпоративного вечера"}, {"title": "Рождество", "slug": "rozhdestvo", "src": "../review31/img/rozhdestvo.webp", "alt": "Девушка развязывает ленту на подарке у наряженной ёлки"}, {"title": "14 февраля", "slug": "14-fevralya", "src": "../review31/img/14-fevralya.webp", "alt": "Пара в праздничной фотозоне с большим красным сердцем"}, {"title": "23 февраля", "slug": "23-fevralya", "src": "../review31/img/23-fevralya.webp", "alt": "Друзья фотографируются у светящихся цифр 23 в праздничной фотозоне"}, {"title": "8 марта", "slug": "8-marta", "src": "../review31/img/8-marta.webp", "alt": "Гостьи с праздничными коктейлями за столиком на вечеринке"}, {"title": "День России", "slug": "prazdnik-na-ulice", "src": "../review31/img/prazdnik-na-ulice.webp", "alt": "Участники уличного праздника проходят мимо российских триколоров на стадионе"}, {"title": "Летние фестивали", "slug": "koncert-festival", "src": "../review31/img/koncert-festival.webp", "alt": "Гости идут под гирляндами флажков мимо летних фудтраков"}, {"title": "День учителя", "slug": "den-uchitelya", "src": "../review31/img/den-uchitelya.webp", "alt": "Наставница помогает девочкам рисовать на творческом мастер-классе"}, {"title": "День матери", "slug": "den-materi", "src": "../review31/img/den-materi.webp", "alt": "Женщина и мальчик вместе делают открытку на праздничном мастер-классе"}]
const orig=holidayList
holidayList=(...args)=>{
 const box=document.createElement('div')
 box.innerHTML=orig(...args)
 for(const x of art){
  const a=box.querySelector('a[href="'+x.slug+'/"]')
  if(a){a.href='../review31/'+x.slug+'.html'; const im=a.querySelector('img');im.dataset.cover=x.title;im.alt=x.alt;im.src=x.src}
 }
 return box.innerHTML
}
})()
