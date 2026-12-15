const seasons={"novyj-god": [{"*": ["12-01", "01-08"]}, "Новый год"], "tatyanin-den": [{"*": ["01-25", "01-25"]}, "Татьянин день"], "14-fevralya": [{"*": ["02-14", "02-14"]}, "14 февраля"], "23-fevralya": [{"*": ["02-23", "02-23"]}, "23 февраля"], "8-marta": [{"*": ["03-08", "03-08"]}, "8 марта"], "maslenitsa": [{"2026": ["02-16", "02-22"], "2027": ["03-08", "03-14"], "2028": ["02-21", "02-27"], "2029": ["02-12", "02-18"], "2030": ["03-04", "03-10"]}, "Масленица"], "den-kosmonavtiki": [{"*": ["04-12", "04-12"]}, "День космонавтики"], "1-maya": [{"*": ["05-01", "05-01"]}, "1 Мая"], "9-maya": [{"*": ["05-09", "05-09"]}, "9 Мая"], "vypusknoj": [{"*": ["05-24", "07-10"]}, "Выпускной"], "den-zashchity-detej": [{"*": ["06-01", "06-01"]}, "День защиты детей"], "1-sentyabrya": [{"*": ["09-01", "09-01"]}, "1 сентября"], "den-goroda-moskvy": [{"2026": ["09-05", "09-06"], "2027": ["09-04", "09-05"], "2028": ["09-02", "09-03"], "2029": ["09-01", "09-02"], "2030": ["09-07", "09-08"]}, "День города"], "den-uchitelya": [{"*": ["10-05", "10-05"]}, "День учителя"], "hellouin": [{"*": ["10-31", "10-31"]}, "Хэллоуин"], "den-materi": [{"2026": ["11-29", "11-29"], "2027": ["11-28", "11-28"], "2028": ["11-26", "11-26"], "2029": ["11-25", "11-25"], "2030": ["11-24", "11-24"]}, "День матери"]}
// The same date ranges as the December catalogue. All comparisons use Moscow dates.
function upcoming(now=new Date()){
 const today=new Date(now.valueOf()+10800000).toISOString().slice(0,10)
 const y=Number(today.slice(0,4))
 return Object.entries(seasons).map(([slug,[dates,name]])=>{
  for(const year of [y-1,y,y+1,y+2]){
   const range=dates[year]||dates['*']
   if(!range)continue
   const [start,end]=range
   if((year+Number(end<start))+'-'+end>=today)return {slug,name,start:year+'-'+start}
  }
 }).filter(Boolean).sort((a,b)=>a.start.localeCompare(b.start))
}
