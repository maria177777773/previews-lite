pins[48]=[[4,39,73],[5,70,72]];pins[194]=[[0,29,60],[1,69,62]];pins[187]=[[1,76,62],[2,28,77]];pins[191]=[[0,18,80],[1,51,80],[2,82,80]];
packs[194][5]='../review31/img/events34-9.jpg';packs[194][0]='Фуршет с парным бармен-шоу';
packs[48][5]='../review31/img/events34-10.jpg';packs[48][0]='Мастер-класс на 20 участников';
packs[187][5]='../review31/img/events34-11.jpg';packs[187][0]='Ведущий, диджей, бармен-шоу и администратор';
packs[191][5]='../review31/img/set191.jpg';packs[191][0]='Свадебный банкет с ведущим, диджеем и официантами';

;(()=>{
const art=[{"title": "Татьянин день", "slug": "tatyanin-den", "src": "../review31/img/events34-0.jpg", "alt": "Молодые гости в ярких костюмах смеются за столом на вечеринке в стиле девяностых"}, {"title": "День энергетика", "slug": "den-energetika", "src": "../review31/img/events34-1.webp", "alt": "Гости концерта обнимаются и подпевают артистам в свете прожекторов"}, {"title": "Рождество", "slug": "rozhdestvo", "src": "../review31/img/events34-2.webp", "alt": "Гостьи мастер-класса сидят за столом у ёлки с гирляндой из сушёных апельсинов"}, {"title": "14 февраля", "slug": "14-fevralya", "src": "../review31/img/events34-3.jpg", "alt": "Две девушки улыбаются, прикрыв по одному глазу красным и белым сердечками"}, {"title": "23 февраля", "slug": "23-fevralya", "src": "../review31/img/events34-4.jpg", "alt": "Гости в рубашках и галстуках-бабочках собрались вокруг деревянного бочонка у барной стойки"}, {"title": "8 марта", "slug": "8-marta", "src": "../review31/img/events34-5.webp", "alt": "Девушки улыбаются в зеркальной фотозоне среди розовых и белых цветов"}, {"title": "День России", "slug": "prazdnik-na-ulice", "src": "../review31/img/flags34.jpg", "alt": "Российские флаги на ветру в солнечный день"}, {"title": "Летние фестивали", "slug": "koncert-festival", "src": "../review31/img/koncert-festival.webp", "alt": "Гости идут под гирляндами флажков мимо летних фудтраков"}, {"title": "День учителя", "slug": "den-uchitelya", "src": "../review31/img/events34-7.jpg", "alt": "Участницы мастер-класса собирают букеты из живых цветов"}, {"title": "День матери", "slug": "den-materi", "src": "../review31/img/events34-8.webp", "alt": "Женщина и девочка улыбаются и показывают панно с ёлкой и гномом"}]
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
