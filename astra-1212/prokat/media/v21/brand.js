;window.mountPuff20=function(root,lockedModel,saved){
 'use strict'
 if(!root)return
 const $=q=>root.querySelector(q), all=q=>[...root.querySelectorAll(q)]
 const canvas=$('#puffCanvas'),ctx=canvas.getContext('2d')
 const text=$('#puffText'),play=$('#puffPlay'),file=$('#puffLogo'),note=$('#puffNote')
 const originalNote=note.textContent
 const {cos,sin,abs,max,min,hypot,floor,PI,pow}=Math,tau=PI*2
 const clamp=(n,lo,hi)=>min(max(n,lo),hi)
 const ring=x=>Math.exp(-x*x)
 const entries=[
  ['pagoda','Шатёр Пагода','Шатёр Пагода',-.252,.144],
  ['tent','Большой шатёр','Промышленный шатёр',-.43,.174],
  ['counter','Промостойка','Промостойка',-.53,.27],
  ['puff','Пуф','Пуф',-.53,.39],
  ['pillow','Подушка','Подушка',-.43,.19],
  ['table','Скатерть на стол','Банкетный стол со скатертью',-.57,.33],
  ['round','Круглый стол','Круглая скатерть',-.15,.37],
  ['cocktail','Мини-стол','Коктейльный стол в чехле',-.18,.29],
  ['beanbag','Кресло-мешок','Кресло-мешок',-.255,.30],
  ['plaid','Плед','Плед',-.52,.32],
  ['deckchair','Шезлонг','Шезлонг',-.63,.29]
 ].map(([id,label,name,angle,elevation])=>({id,label,name,angle,elevation}))
 let exampleStar=!saved
 const star=lockedModel==='star'||lockedModel==='twinStar'
 if(star)entries.push({id:lockedModel,name:document.querySelector('.seatDetail h1').textContent.trim(),angle:-.145,elevation:.172})
 const colors={
  print:[['Индиго','#3924ad','#ffb6e2','#c2f337'],['Кораллы','#ec3951','#fcf0dc','#ffbf41'],['Джунгли','#006955','#adf47d','#b0dfff'],['Шахматы','#382558','#ffc8ed','#382558'],['Море','#1648b5','#fff5dc','#ec5934'],['Цветы','#ffbbcc','#bb164d','#ffe471']],
  solid:[['Белый','#ffffff'],['Графит','#242636'],['Красный','#da2343'],['Мандарин','#ff6c14'],['Изумруд','#008070'],['Электрик','#3945ef']],
  gradient:[['Закат','#ff7928','#ed206a'],['Ягоды','#ff389a','#5f1ce7'],['Океан','#29c1d3','#143284'],['Северное сияние','#94f3cf','#5156e8','#830cdc'],['Персик','#ffd9ad','#ff8a99'],['Лимонад','#dfff49','#0d9564']]
 }
 const picks={print:0,solid:0,gradient:0}
 let logoLum=null
 let current=entries[0],style='print',logo=null,auto=false,yaw=current.angle,pitch=current.elevation,drag=null,loadId=0
 if(star&&saved){
   const m=saved.match(/^(Цвет|Узор|Градиент) «([^»]+)»/)
   if(m){
     style=({'Цвет':'solid','Узор':'print','Градиент':'gradient'})[m[1]]
     const idx=colors[style].findIndex(x=>x[0]===m[2])
     if(idx!==-1)picks[style]=idx
     else if(/^#[a-f0-9]{6}$/i.test(m[2])){$('#puffCustom').value=m[2];picks.solid=-1}
   }
   text.value=saved.match(/Надпись «(.*)»\./)?.[1]?.slice(0,30)||''
 }
 const color=()=>picks[style]===-1?[$('#puffCustom').value.toUpperCase(),$('#puffCustom').value]:colors[style][picks[style]]
 const design=()=>({id:current.id,mode:style,name:current.name,color:color()[0],text:text.value.trim(),hasLogo:!!logo,
   changed:current!==entries[0]||style!=='print'||picks.print!==0||text.value.trim()!=='СЦЕНА'||!!logo})
 window.getPuffDesign=design

 // World coordinates: X across the front, Y above ground, Z toward the viewer.
 const mesh=[],tris=[],shadows=[]
 const diff=(a,b)=>a.map((v,i)=>v-b[i])
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
 const norm=v=>{const d=hypot(...v)||1;return v.map(x=>x/d)}
 const rotate=(q,i)=>[[q[0],q[1],q[2]],[q[2],q[1],-q[0]],[-q[0],q[1],-q[2]],[-q[2],q[1],q[0]]][i]
 const add=(a,b)=>a.map((v,i)=>v+b[i])
 const mul=(a,s)=>a.map(v=>v*s)
 let small=false
 function panel(mat,nu,nv,fn,ao=1,uv=null){
   if(small){nu=min(nu,18);nv=min(nv,12)}
   const start=mesh.length,N=nu+1
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
     const u=i/nu,v=j/nv
     const [x,y,z]=fn(u,v), st=uv?uv(u,v):[u,v]
     const k=mesh.length
     mesh.push({x,y,z,u:st[0],v:st[1],nx:0,ny:0,nz:0,X:0,Y:0,Z:0,L:0,B:0,ao:typeof ao==='function'?ao(u,v):ao})
     if(i&&j)tris.push([mesh[k-N-1],mesh[k-N],mesh[k],mat],[mesh[k-N-1],mesh[k],mesh[k-1],mat])
   }
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
     const k=start+j*N+i,p=mesh[k]
     const r=mesh[k+(i<nu?1:0)],l=mesh[k-(i?1:0)],b=mesh[k+(j<nv?N:0)],t=mesh[k-(j?N:0)]
     const n=r.x===l.x&&r.y===l.y&&r.z===l.z&&mat==='top'?[0,1,0]:norm(cross([b.x-t.x,b.y-t.y,b.z-t.z],[r.x-l.x,r.y-l.y,r.z-l.z]))
     p.nx=n[0];p.ny=n[1];p.nz=n[2]
   }
 }
 function shadow(x,z,w,d,r,opacity=.035){shadows.push({x,z,w,d,r,opacity})}
 function beam(a,b,w,mat,h=w){
   const axis=norm(diff(b,a)),side=norm(cross(axis,abs(axis[0])<.9?[1,0,0]:[0,0,1]))
   const across=norm(cross(axis,side)),axisV=diff(b,a)
   const R=mul(across,w/2),D=mul(side,h/2)
   const p=(u,v,t)=>add(add(add(a,mul(axisV,t)),mul(R,u)),mul(D,v))
   for(const s of [-1,1]){
     panel(mat,1,1,(u,v)=>p(s,2*u-1,v))
     panel(mat,1,1,(u,v)=>p(2*u-1,s,v))
     panel(mat,1,1,(u,v)=>p(2*u-1,2*v-1,(s+1)/2))
   }
 }
 function block(x,y,z,w,h,d,m){beam([x,y-h/2,z],[x,y+h/2,z],w,m,d)}
 function tube(a,b,r,mat,sides=10){
   const axis=norm(diff(b,a)),n=norm(cross(axis,abs(axis[0])<.85?[1,0,0]:[0,1,0])),m=cross(axis,n)
   const circ=(u,k)=>add(mul(n,k*r*cos(u*tau)),mul(m,k*r*sin(u*tau)))
   panel(mat,sides,1,(u,v)=>add(add(a,mul(diff(b,a),v)),circ(u,1)))
   for(const center of [a,b])panel(mat,sides,1,(u,v)=>add(center,circ(u,1-v*.999)))
 }
 const metal='#c3c6d0',dark='#303348',wood='#dda566',alloy='#f5f4ed',wire='#89909d'
 function canopy(pagoda){
   const X=pagoda?1.52:2.08,Z=pagoda?1.52:1.26,h=pagoda?1.88:1.54,lip=pagoda? .292:.237
   const peak=pagoda?1.74:.68,span=pagoda?1:3
   const y=h-lip
   const mounts=[]
   for(const s of [-1,1]){
     for(let i=0;i<=span;i++)mounts.push([s*(X-.07),(-1+i*2/span)*(Z-.07)])
   }
   for(const [x,z] of mounts){
     block(x,h/2,z,.067,h,.067,alloy)
     block(x,.026,z,.17,.052,.17,wire)
     block(x,.12,z,.081,.17,.081,metal)
     block(x,y-.05,z,.093,.1,.093,metal)
     shadow(x,z,.22,.21,.08,.048)
     if(abs(x)>.01){
       beam([x,y-.39,z],[x-Math.sign(x)*.48,y+.11,z],.032,metal)
       beam([x,y-.39,z],[x,y+.11,z-Math.sign(z)*.48],.032,metal)
     }
   }
   shadow(0,0,1.96*X,1.96*Z,.13,.013)
   shadow(.2,-.12,2.1*X,1.96*Z,.22,.005)
   for(let side=0;side<4;side++){
     const w=side%2?Z:X,d=side%2?X:Z
     const pt=(x,y,z)=>rotate([x,y,z],side)
     const roof=(u,v)=>{
       const t=2*u-1,r=.001+.999*v,high=pagoda?pow(1-r,2.32):1-v
       const tension=pagoda? .044:0
       const x=t*w*(pagoda||side%2?r:1)
       const z=d*(pagoda||side%2===0?r:1)
       return pt(x,h+peak*high-(1-t*t)*tension*r+.006*sin(45*t)*r*r,z)
     }
     panel('roof',30,20,roof)
     for(const edge of [0,1]){
       let p=roof(edge,0)
       for(let i=1;i<=12;i++){const next=roof(edge,i/12);tube(p,next,.013,'edge',5);p=next}
     }
     if(!pagoda&&side%2===0)for(let i=1;i<4;i++)beam(roof(i/4,0),roof(i/4,1),.019,'edge')
     panel('band',38,5,(u,v)=>pt((u*2-1)*w,h+.006-v*(lip+.006)-(pagoda? .044:0)*(1-(2*u-1)**2)+.006*sin(45*(2*u-1)),d+.009*sin(u*66)*v))
     for(let i=0;i<24;i++)tube(roof(i/24,1),roof((i+1)/24,1),.012,'edge',5)
     beam(pt(-w,y+.05,d-.048),pt(w,y+.05,d-.048),.063,metal)
     if(side===0)continue
     const full=side===2||!pagoda
     const top=full?y+.089:.76
     const curtain=(u,v)=>pt((2*u-1)*(w-.105),top-(top-.036)*v+.01*sin(u*31)*v,d-.09+.017*sin(u*36+v)*sin(PI*u))
     panel(!pagoda&&side%2?'lining':full?'wall':'rail',54,12,curtain,(u,v)=>.93-.21*pow(1-v,4)-.12*pow(v,5))
     if(!full)beam(pt(-w+.07,top,d-.09),pt(w-.07,top,d-.09),.025,'edge')
     if(!pagoda&&side%2){
       for(let j=0;j<3;j++){
         const x=(j-1)*.766,z=d-.045
         block(...pt(x,.83,z),side%2? .015:.624,.582,side%2? .624:.015,'#d7e4f0')
         for(let q=-1;q<=1;q++){
           beam(pt(x+q*.308,.53,z+.015),pt(x+q*.308,1.122,z+.015),.018,alloy)
           beam(pt(x-.31,.83+q*.29,z+.015),pt(x+.31,.83+q*.29,z+.015),.018,alloy)
         }
       }
     }
   }
   if(pagoda){
     tube([0,h+peak-.093,0],[0,h+peak+.062,0],.024,metal)
     block(0,h+peak-.053,0,.065,.028,.065,'edge')
   }else{
     beam([-X,h+peak,0],[X,h+peak,0],.038,'edge')
     for(let i=1;i<4;i++)beam([-X*.94,y+.075,Z*(1-i*.5)],[X*.94,y+.075,Z*(1-i*.5)],.043,metal)
   }
 }
 function countertop(){
   const w=1.28,d=.59,h=1.71
   block(0,.084,0,w*2,.115,d*2,dark)
   block(0,h+.053,0,2*w+.128,.107,2*d+.11,'#232639')
   block(0,h+.103,0,2*w+.126,.013,2*d+.11,'#54586a')
   for(let i=0;i<4;i++){
     const a=i%2?d:w,b=i%2?w:d
     panel(i%2?'side':'counter',12,10,(u,v)=>rotate([(2*u-1)*a,h-(h-.136)*v,b],i),(u,v)=>1-.18*pow(1-v,7)-.11*pow(v,10))
   }
   for(const x of [-1,1])for(const z of [-1,1])tube([x*(w-.08),0,z*(d-.08)],[x*(w-.08),.068,z*(d-.08)],.054,dark)
   shadow(0,0,2*w,2*d,.072)
 }
 const knots=[-1,-.986,-.966,-.946,-.919,-.89,-.845,-.79,-.72,-.63,-.54,-.45,-.36,-.27,-.18,-.09,0]
 knots.push(...knots.slice(0,-1).reverse().map(v=>-v))
 function surface(face,u,v){
   const a=abs(u),b=abs(v)
   const edge=.292,flat=1-edge,x=max(0,a-flat),y=max(0,b-flat),r=edge/hypot(x,y,edge)
   const seam=(.010*ring((1-a)/.015)-.009*ring((.966-a)/.017))+
              (.010*ring((1-b)/.015)-.009*ring((.966-b)/.017))
   const puff=(face===4 ? .083 : .064)*(1-u*u)*(1-v*v)
   const pleat=.005*(sin(u*24+5*v)+.75*sin(43*u-9*v))*ring((b-.87)/.09)*(a*a+.2)*min(1,(1-max(a,b))*14)
   const rise=r+(seam*min(1,(1-min(a,b))*12)+pleat)/edge
   const U=u+Math.sign(u)*x*(rise-1),V=v+Math.sign(v)*y*(rise-1),W=flat+edge*rise+puff
   const H=.86
   if(face===0)return [U,-V*H,W]
   if(face===1)return [W,-V*H,-U]
   if(face===2)return [-U,-V*H,-W]
   if(face===3)return [-W,-V*H,U]
   // Top and sides share all edge vertices.
   return [U,W*H,V]
 }
 function pouf(){
   for(let i=0;i<5;i++){
     const n=small?16:32
     const knot=u=>{
       const a=32*u,k=min(floor(a),31)
       return knots[k]+(knots[k+1]-knots[k])*(a-k)
     }
     panel(i===4?'top':'square',n,n,(u,v)=>add(surface(i,knot(u),knot(v)),[0,.862,0]),1,(u,v)=>[(knot(u)+1)*.5,(knot(v)+1)*.5])
   }
   shadow(0,0,1.9,1.9,.27)
 }
 function cushion(){
   function shape(u,v,s){
     const x=u*2-1,y=1-v*2,dist=min(1-x*x,1-y*y)
     const f=(1-x*x)*(1-y*y)
     const puff=.422*pow(max(f,0),.44)
     const wrinkles=.023*(sin(x*42+3*y)+.55*sin(x*68))*y*y*ring((abs(y)-.88)/.10)+
       .019*sin(y*49)*x*x*ring((abs(x)-.85)/.12)
     const X=x*(.924+.076*y*y-.057*pow(x*y,10))
     const Y=y*(.943+.057*x*x-.05*pow(x*y,10))
     return [X,.932+Y*.977,s*(puff+wrinkles*min(1,dist*20)+.012)-Y*.23]
   }
   for(const s of [-1,1])panel('square',42,42,(u,v)=>shape(s>0?u:1-u,v,s))
   for(let edge=0;edge<4;edge++){
     const pos=t=>{
       const u=edge%2?edge===1?1:0:t,v=edge%2?t:edge===0?0:1
       const a=shape(u,v,1);a[2]-=.012;return a
     }
     for(let i=0;i<19;i++)tube(pos(i/19),pos((i+1)/19),.018,'edge',5)
   }
   shadow(0,.15,1.93,.48,.21,.038)
 }
 function banquet(){
   const w=1.94,d=.86,h=1.56
   panel('top',20,10,(u,v)=>[(u*2-1)*w,h+.003*sin(u*11)*sin(PI*v),(v*2-1)*d])
   for(let i=0;i<4;i++){
     const a=i%2?d:w,b=i%2?w:d
     const edge=(u,v)=>{
       const t=u*2-1,corner=pow(t,6),wav=sin(u*PI*(i%2?10:22)+.75*v)
       const folds=sin(u*PI*(i%2?22:47)-.48*v)
       const fx=.144*corner*wav+.036*folds+.022*sin(20*u)
       const ext=(.09+fx)*v*min(1,20*min(u,1-u))
       return rotate([t*(a+.105*v),h*(1-v)+v*(.045+.018*wav+.009*folds),b+ext+.105*v*corner],i)
     }
     panel(i%2?'side':'counter',88,18,edge,(u,v)=>1-.095*pow(v,5))
   }
   shadow(0,0,2*w+.2,2*d+.18,.15)
 }
 function circular(tall){
   const h=tall?2.54:1.55,r=tall? .82:1.33
   const skin=(t,v)=>{
     const bend=sin(v*PI)
     const fold=.034*sin(t*19+v*.45)+.016*cos(t*33-.2*v)
     const radius=tall?r*(1-.645*pow(max(0,bend),.9)+.054*sin(t*4+.6)*v*v+.007*sin(t*20)*bend):
       r+v*(.135+fold*1.7+.047*cos(t*9+v*.41))
     const lift=tall? .038+.188*(1+sin(t*4+.6)):.04+.014*sin(t*14)
     return [radius*sin(t),h*(1-v)+lift*pow(v,6),radius*cos(t)]
   }
   const count=tall?2:4
   for(let j=0;j<count;j++){
     const a=(j-.5)*tau/count
     const panelPoint=(u,v)=>skin(a+u*tau/count,v)
     const uv=(u,v)=>{
       // Compensate for the taper of the cocktail table near the logo.
       const [x,y,z]=panelPoint(u,v)
       const fade=clamp(min((v-.055)/.06,(.385-v)/.065,u/.16,(1-u)/.16),0,1)
       const sign=j===0?1:-1
       const s=.5+x*sign/1.26,t=.216+(1.77-(y*cos(.29)-z*sign*sin(.29)))/1.94
       return [clamp(u+(s-u)*fade,0,1),clamp(v+(t-v)*fade,0,1)]
     }
     panel(tall?'cocktail':'round',tall?76:56,tall?48:26,panelPoint,(u,v)=>1-.085*pow(v,5),tall?uv:null)
   }
   panel('top',82,8,(u,v)=>[r*sin(tau*u)*(1-v),h,r*cos(tau*u)*(1-v)],1,(u,v)=>[.5+.5*sin(u*tau)*(1-v),.5+.5*cos(u*tau)*(1-v)])
   for(let j=0;j<4&&tall;j++){
     const a=j*PI*.5-PI*.125-.15
     tube([.8*sin(a),.04,.8*cos(a)],[0,.54,0],.033,dark)
     shadow(.8*sin(a),.8*cos(a),.32,.32,.16)
   }
   shadow(0,0,2*r,2*r,r,tall? .017:.036)
 }
 function beanbag(){
   // Soft seat with a depressed front, an elevated back and a gathered base.
   const profile=[
     [.002,2.38,-.88],[.28,2.34,-.88],[.525,2.225,-.87],[.665,2.04,-.83],
     [.74,1.79,-.755],[.805,1.51,-.71],[.874,1.21,-.637],[.96,1.016,-.5],
     [1.035,.922,-.32],[1.10,.87,-.135],[1.152,.855,.02],[1.194,.82,.133],
     [1.218,.734,.196],[1.211,.582,.22],[1.16,.366,.21],[1.07,.145,.186],
     [.942,.052,.15],[.675,.029,.15],[.008,.031,.15]]
   const interpolate=(q,k)=>{
     const n=profile.length-1,i=min(n-1,floor(n*q)),f=n*q-i
     const a=profile[max(0,i-1)][k],b=profile[i][k],c=profile[i+1][k],d=profile[min(i+2,n)][k]
     return b+.5*f*(c-a+f*(2*a-5*b+4*c-d+f*(3*(b-c)+d-a)))
   }
   function pod(a,v){
     let R=interpolate(v,0),Y=interpolate(v,1),Z=interpolate(v,2)
     const pinch=ring((v-.43)/.16)
     const groove=.012*pow(cos(4*a+PI*.5),14)
     R*=1-groove+.015*sin(15*a+v*6)*ring((v-.84)/.17)+.008*cos(18*a-v*2)
     Y+=pinch*(.165-.30*cos(2*a))+.019*sin(6*a)*sin(PI*v)
     const rear=.83+.36*ring((v-.72)/.28)
     return [R*sin(a),Y,Z+R*rear*cos(a)]
   }
   // The profile knots are uneven, so raw row numbers compress the print.
   // Project the upper panel into its tangent plane in object space. Blend back
   // to the sewing pattern at the seams. These coordinates stay fixed on rotation.
   for(let i=0;i<4;i++){
     const point=(u,v)=>pod((u-.5+i)*PI*.5,v)
     const uv=(u,v)=>{
       const [x,y,z]=point(u,v)
       const front=i===0
       const across=front?x:-x,up=front?y*cos(.30)-z*sin(.30):y
       const fade=clamp(min((v-.05)/.1,(.425-v)/.11,u/.1,(1-u)/.1),0,1)
       const s=.5+across/1.12,t=.245+((front?1.64:1.75)-up)/3.2
       return [clamp(u+(s-u)*fade,0,1),clamp(v+(t-v)*fade,0,1)]
     }
     panel(i%2?'beanSide':'bean',42,66,point,(u,v)=>1-.18*ring((v-.412)/.08)-.1*v**5,i%2?null:uv)
   }
   shadow(0,.11,2.1,2.28,1.04)
 }
 function blanket(){
   // Double fold over a low display rail, with a woven hem and individual tassels.
   const cloth=(u,v,s)=>{
     const x=(u-.5)*3
     const drape=.054*sin(7*PI*u+.25*v)+.023*sin(15*PI*u+v)+.03*cos(22*u+v*.5)
     const y=1.91-v*(s===1?1.67:1.82)+v*.048*sin(PI*2*u)
     return [x+.018*sin(7*v+u*5)*v,y,s*(.092+drape*v+.08*v*v)]
   }
   for(const s of [1,-1]){
     panel('counter',56,22,(u,v)=>cloth(s===1?u:1-u,v,s))
     panel('edge',56,3,(u,v)=>add(cloth(u,.969+v*.009,s),[0,0,s*.005]))
     for(let i=0;i<=58;i++){
       const q=cloth(i/58,1,s)
       beam(q,add(q,[.016*sin(i),-.102-.008*cos(7*i),.012*cos(i*2)]),.024,'fringe',.016)
     }
   }
   panel('base',30,14,(u,v)=>[3*(u-.5),1.91+.092*sin(v*PI),-.092*cos(v*PI)])
   tube([-1.61,1.91,0],[1.61,1.91,0],.073,wood)
   for(const x of [-1.57,1.57]){
     tube([x,.049,0],[x,1.923,0],.043,wood)
     block(x,.038,0,.112,.076,.78,wood)
     shadow(x,0,.156,.79,.07)
   }
   shadow(0,0,3.2,.52,.21,.018)
 }
 function lounger(){
   for(const s of [-1,1]){
     const x=.704*s
     beam([x,.032,1.02],[x,2.114,-.98],.088,wood,.105)
     beam([x+s*.094,.034,-1.03],[x+s*.094,.891,.822],.085,wood,.125)
     beam([x+s*.083,.158,-.812],[x+s*.083,1.417,-.304],.067,wood,.09)
     for(const [y,z,offset] of [[.70,.401,.094],[1.417,-.304,.083],[.157,-.81,.094]]){
       tube([x+s*offset,y,z],[x+s*(offset+.055),y,z],.037,wire)
     }
     for(const z of [-1.03,1.02])shadow(x,z,.265,.255,.09,.04)
   }
   for(const [y,z,r] of [[2.10,-.965,.066],[.88,.8,.059],[.135,-.85,.049],[.14,.94,.045]]){
     tube([-.774,y,z],[.774,y,z],r,wood)
   }
   const sling=(u,v)=>{
     const x=u*2-1
     const bend=sin(PI*v)
     return [x*(.644-.016*bend),2.156-v*1.226-(.639-.042*x*x)*bend,-.94+1.746*v-.161*bend]
   }
   panel('sling',30,62,sling)
   for(const u of [0,1])for(let i=0;i<28;i++)tube(sling(u,i/28),sling(u,(i+1)/28),.012,'edge',5)
   shadow(0,0,1.52,1.86,.36,.011)
 }
 // Six radial fabric panels. Each pair of stakes forms an arched opening.
 // The twin canopy has two half stars joined at the central ridge.
 function starCanopy(twin){
   const radius=2.45,h=2.49,span=twin?1.52:0
   function mast(x){
     tube([x,0,0],[x,h+.01,0],.024,metal,12)
     tube([x,0,0],[x,.05,0],.064,wire)
     shadow(x,0,.26,.23,.09,.05)
     shadow(x,0,radius*1.52,radius*1.55,1.8,.009)
   }
   function sector(face,printable,bridge=false){
     const surface=(u,v)=>{
       const q=u*2-1,t=.004+v*.996
       const arch=pow(max(0,1-q*q),.79)
       const lift=(1-t)*(1-.29*t)+.395*arch*t*t
       const folds=.0038*sin(58*q)*pow(abs(q),5)*sin(t*PI)
       return face(q,t,lift+folds)
     }
     // Project graphics onto the sloping textile, with a solid reverse.
     const coords=(u,v)=>{
       const y=surface(u,v)[1]/h
       return [bridge?u:.5+(u-.5)*(.004+.996*v),clamp(1-y,0,1)]
     }
     panel(bridge?'starBridge':printable?'starPrint':'starSide',42,30,surface,(u,v)=>.98-.09*pow(abs(u*2-1),16)-.04*pow(v,5),coords)
     for(const edge of [t=>surface(0,t),t=>surface(t,1)]){
       let start=edge(0)
       for(let j=1;j<=28;j++){
          const end=edge(j/28)
          beam(start,end,.009,'edge')
          start=end
       }
     }
     const [x,,z]=surface(0,1)
     tube([x,0,z],[x,.035,z],.04,wire,8)
     shadow(x,z,.22,.21,.08,.046)
   }
   if(twin){mast(-span);mast(span)}else mast(0)
   for(let j=0;j<6;j++){
     const a=j*PI/3+(twin?PI/6:0),cx=sin(a)>0?span:-span
     sector((q,t,lift)=>{
       const x=radius*.5*t*q,z=radius*t*(.8660254-.246*(1-q*q)*t*t)
       return [cx+x*cos(a)+z*sin(a),h*lift,z*cos(a)-x*sin(a)]
     },twin?j%3===1:j%2===0)
   }
   if(twin)for(const dir of [1,-1]){
     sector((q,t,lift)=>[dir*span*q,h*lift,dir*radius*t*(1-.18*(1-q*q)*t*t)],true,true)
   }
 }
 const builders={star:()=>starCanopy(false),twinStar:()=>starCanopy(true),pagoda:()=>canopy(true),tent:()=>canopy(false),counter:countertop,puff:pouf,pillow:cushion,table:banquet,round:()=>circular(false),cocktail:()=>circular(true),beanbag,plaid:blanket,deckchair:lounger}
 let bounds
 function geometry(id,preview=false){
   mesh.length=tris.length=shadows.length=0
   small=preview
   builders[id]()
   let radius=0,height=0
   for(const p of mesh){radius=max(radius,hypot(p.x,p.z));height=max(height,p.y)}
   bounds={radius,height}
 }
 // Each panel has an independent print zone with a physical aspect ratio.
 const T=star?1024:640,tex=document.createElement('canvas'),pen=tex.getContext('2d',{willReadFrequently:true})
 tex.width=tex.height=T
 const maps=new Map()
 const zones={starBridge:[1.19,.408,.55,.172],starPrint:[.87,.423,.326,.168],
   square:[1,.5,.80,.29],wall:[1.87,.52,.65,.38],rail:[4,.5,.52,.5],
   counter:[1.64,.49,.75,.36],band:[10.4,.51,.40,.68],round:[1.40,.42,.675,.29],
   cocktail:[.65,.216,.56,.125],bean:[.35,.245,.79,.164],inner:[1.87,.655,.56,.27],
   sling:[.42,.197,.78,.147]
 }
 function circle(g,x,y,r,color){
   g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=color;g.fill()
 }
 function rays(g,x,y,r,n,a,c){
   g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c
   for(let i=0;i<n;i++){g.rotate(tau/n);g.fillRect(-r*.088,-r,r*.176,r)}
   g.restore()
 }
 function motif(g,type,index,data,mat){
   const [,base,accent,detail]=data
   g.fillStyle=base
   if(type==='gradient'&&mat==='edge')g.fillStyle=accent
   else if(type==='gradient'){
     const lg=g.createLinearGradient(170,0,730,1000)
     data.slice(1).forEach((value,i)=>lg.addColorStop(i/(data.length-2),value))
     g.fillStyle=lg
   }
   g.fillRect(0,0,1000,1000)
   if(type!=='print'||mat==='base'||mat==='edge'||mat==='lining'||mat==='inner')return
   if((mat==='starBridge'||mat==='starPrint'||mat==='starSide')&&index<3){
     // Curved edge graphics leave the middle of the sail free for the logo.
     for(const sign of [-1,1]){
       g.save()
       if(sign<0){g.translate(1000,0);g.scale(-1,1)}
       g.fillStyle=accent
       g.beginPath();g.moveTo(0,210);g.bezierCurveTo(150,365,254,645,351,706)
       g.quadraticCurveTo(196,667,0,560);g.fill()
       g.fillStyle=detail;g.beginPath();g.moveTo(0,510)
       g.bezierCurveTo(139,646,220,635,282,710);g.lineTo(0,915);g.fill()
       g.restore()
     }
     if(mat==='starSide'){
       rays(g,500,438,131,14,.18,detail)
       circle(g,500,438,57,accent)
     }
     return
   }
   if(mat==='sample'&&index<3){
     circle(g,850,90,486,accent);circle(g,130,925,341,detail);return
   }
   if(index===3){
     for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2===0){g.fillStyle=accent;g.fillRect(i*125,j*125,126,126)}
   }else if(index===4){
     g.save();g.translate(500,500);g.rotate(-.64)
     for(let i=-4;i<=4;i++){g.fillStyle=accent;g.fillRect(i*180-42,-820,84,1640)}
     g.restore()
   }else if(index===5){
     for(let i=-1;i<4;i++)for(let j=0;j<4;j++){
       const x=175+i*330+(j%2)*159,y=j*313+35
       for(let n=0;n<6;n++)circle(g,x+cos(tau*n/6)*72,y+sin(tau*n/6)*72,57,accent)
       circle(g,x,y,45,detail)
     }
   }else if(mat==='top'){
     rays(g,500,500,425,16,.21,accent)
     circle(g,500,500,188,detail);circle(g,500,500,92,base)
   }else if(mat==='roof'){
     g.fillStyle=accent;g.beginPath();g.moveTo(0,1000)
     g.bezierCurveTo(170,817,140,461,0,144);g.closePath();g.fill()
     g.beginPath();g.moveTo(1000,1000);g.bezierCurveTo(830,817,860,461,1000,144);g.closePath();g.fill()
     g.save();g.translate(500,664);g.scale(.76,1)
     rays(g,0,0,218,14,.2,detail);circle(g,0,0,74,accent);g.restore()
   }else if(mat==='band'||mat==='rail'){
     g.fillStyle=accent
     for(const a of [0,1]){
       g.save();if(a){g.translate(1000,0);g.scale(-1,1)}
       for(let i=0;i<3;i++){
         const x=34+i*66;g.fillStyle=i%2?detail:accent;g.beginPath()
         g.moveTo(x,1000);g.lineTo(x+45,0);g.lineTo(x+82,0);g.lineTo(x+37,1000);g.closePath();g.fill()
       }
       g.restore()
     }
   }else{
     const offset=mat==='beanSide'||mat==='sling'||mat==='bean'||mat==='cocktail'
     const wide=mat==='counter'||mat==='wall'
     g.save()
     g.translate(126,944);g.scale(wide? .615:1,1)
     circle(g,0,0,logo?225:273,accent);circle(g,0,0,146,base);circle(g,0,0,63,detail);g.restore()
     g.save();g.translate(878,offset?797:77);g.scale(wide? .656:1,1)
     rays(g,0,0,logo?186:221,13,-.13,detail);circle(g,0,0,78,accent);g.restore()
     g.lineWidth=44;g.strokeStyle='#fff9ee';g.beginPath()
     const y=offset?509:142;g.moveTo(52,y)
     for(let i=0;i<3;i++)g.bezierCurveTo(104+138*i,y-134,144+138*i,y+136,191+138*i,y)
     g.stroke()
     if(!offset){g.lineWidth=66;g.strokeStyle=detail;g.beginPath()
       g.moveTo(590,1020);g.lineTo(833,780);g.lineTo(1025,964);g.stroke()}
   }
 }
 function luma(str){
   const n=parseInt(str.slice(1),16)
   return (n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114
 }
 function tone(str){
   return luma(str)>160?'#191927':'#fffaf0'
 }
 function printZone(mat,zone,colors){
   const [,y,width,height]=zone
   const ratios={table:{counter:2.55},plaid:{counter:1.8},puff:{square:1.16},tent:{band:17.5,wall:3,inner:3}}
   const ratio=ratios[current.id]?.[mat]||zone[0]
   const label=text.value.trim()||((star&&exampleStar&&!logo)?'ВАШ ЛОГОТИП':'')
   const cy=y*1000,bh=height*1000,bw=width*1000
   const fg=style==='gradient'?(luma(colors[1])*(1-y)+luma(colors[colors.length-1])*y>155?'#191927':'#fffaf0'):tone(colors[1])
   if(!label&&!logo)return
   if(style==='print'&&picks.print>=3){
     const w=bw*1.1,h=bh*(logo&&mat!=='band'?1.79:1.28)
     pen.fillStyle=colors[1]
     pen.beginPath();pen.roundRect(500-w/2,cy-h/2,w,h,28);pen.fill()
   }
   const sideBySide=mat==='band'||mat==='rail'
   let shift=0
   if(logo){
     const aspect=logo.width/logo.height/ratio
     const w=min(bw*(label&&sideBySide? .215:.88),bh*aspect*(label&&!sideBySide? .8:1.22)),h=w/aspect
     const x=sideBySide&&label?500-bw*.395:500
     const y=label&&!sideBySide?cy-bh*.336:cy
     if(sideBySide&&label)shift=.14*bw
     if(logoLum!==null&&abs(logoLum-luma(colors[1]))<72){
       pen.fillStyle=logoLum>140?'#252535':'#fff'
       pen.beginPath();pen.roundRect(x-w*.54,y-h*.55,w*1.08,h*1.1,min(h,w)*.06);pen.fill()
     }
     pen.imageSmoothingQuality='high'
     pen.drawImage(logo,x-w*.5,y-h*.5,w,h)
   }
   if(label){
     const lower=logo&&!sideBySide
     pen.fillStyle=fg;pen.textAlign='center';pen.textBaseline='alphabetic'
     pen.font='730 260px Rubik, Arial, sans-serif';pen.letterSpacing='-3px'
     const words=label.split(/\s+/)
     const rows=[label]
     if(!sideBySide&&label.length>12&&words.length>1){
       let best=Infinity
       for(let i=1;i<words.length;i++){
         const a=words.slice(0,i).join(' '),b=words.slice(i).join(' ')
         const gap=abs(pen.measureText(a).width-pen.measureText(b).width)
         if(gap<best){best=gap;rows[0]=a;rows[1]=b}
       }
     }
     const metrics=rows.map(s=>pen.measureText(s)),target=bw*(logo&&sideBySide? .71:1)
     const height=max(...metrics.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent),1)
     const linesH=height*(rows.length===2?2.16:1),width=max(...metrics.map(m=>m.width),1)
     const f=min(target*ratio/width,bh/linesH*(lower? .57:1))
     pen.save();pen.translate(500+shift,lower?cy+bh*.465:cy)
     pen.scale(f/ratio,f)
     rows.forEach((s,i)=>pen.fillText(s,0,(metrics[i].actualBoundingBoxAscent-metrics[i].actualBoundingBoxDescent)*.5+(i-(rows.length-1)*.5)*height*1.16))
     pen.restore();pen.letterSpacing='0px'
   }
 }
 function material(mat){
   if(maps.has(mat))return maps.get(mat)
   let map
   if(mat[0]==='#'){
     const n=parseInt(mat.slice(1),16)
     map={flat:((n&255)<<16)|(n&0xff00)|(n>>16)}
   }else{
     const data=color()
     pen.setTransform(T/1000,0,0,T/1000,0,0)
     motif(pen,style,picks[style],data,mat==='fringe'?'edge':mat)
     if(zones[mat])printZone(mat,zones[mat],data)
     if(mat!=='base'&&mat!=='fringe'&&mat!=='edge'){
       pen.strokeStyle='rgba(10,4,36,.25)';pen.lineWidth=6;pen.strokeRect(3,3,994,994)
       pen.strokeStyle='rgba(255,255,255,.52)';pen.lineWidth=2;pen.setLineDash([8,6])
       pen.strokeRect(17,17,966,966);pen.setLineDash([])
     }
     map={pixels:new Uint32Array(pen.getImageData(0,0,T,T).data.buffer)}
     if(mat==='wall')map.back=material('inner')
     if(mat==='rail'||mat==='band'||mat==='roof'||mat==='starPrint'||mat==='starSide'||mat==='starBridge')map.back=material('lining')
   }
   maps.set(mat,map);return map
 }
 function textiles(){
   maps.clear()
   for(const t of tris)t[4]=material(t[3])
 }
 // A depth-tested orthographic renderer. A second light value handles the reverse of open fabric.
 const raster=document.createElement('canvas'),rc=raster.getContext('2d')
 let pixels,depth,grain,W=0,H=0,frame=null
 function buffer(w,h){
   if(w===W&&h===H)return
   W=raster.width=w;H=raster.height=h
   frame=rc.createImageData(W,H)
   pixels=new Uint32Array(frame.data.buffer)
   depth=new Float32Array(W*H)
   if(!grain){
     grain=new Int8Array(T*T)
     let seed=139
     for(let i=0;i<grain.length;i++){seed=(1664525*seed+1013904223)>>>0;grain[i]=((seed>>>24)-128)*.066}
   }
 }
 function centerItem(){
   const b=$('[data-model="'+current.id+'"]'),strip=$('.puff-models')
   if(b&&strip&&strip.scrollWidth>strip.clientWidth)strip.scrollLeft=b.offsetLeft-strip.offsetLeft-(strip.clientWidth-b.offsetWidth)/2
 }
 function resize(){
   centerItem()
   const box=canvas.getBoundingClientRect()
   const dpr=clamp(window.devicePixelRatio||1,1.35,2)
   canvas.width=Math.round(box.width*dpr);canvas.height=Math.round(box.height*dpr)
   draw()
 }
 function triangle(a,b,c,map){
   const ex=b.X-a.X,ey=b.Y-a.Y,fx=c.X-a.X,fy=c.Y-a.Y
   const det=ex*fy-ey*fx
   if(abs(det)<.00001)return
   if(det<0&&map.back)map=map.back
   const xa=max(0,Math.ceil(min(a.X,b.X,c.X))), xb=min(W-1,floor(max(a.X,b.X,c.X)))
   const ya=max(0,Math.ceil(min(a.Y,b.Y,c.Y))), yb=min(H-1,floor(max(a.Y,b.Y,c.Y)))
   const du=fy/det,dv=-ey/det,tu=b.u-a.u,tv=c.u-a.u,wu=b.v-a.v,wv=c.v-a.v
   const light=det>0?a.L:a.B,dl=(det>0?b.L:b.B)-light,el=(det>0?c.L:c.B)-light,dz=b.Z-a.Z,ez=c.Z-a.Z
   for(let y=ya;y<=yb;y++){
     let u=(xa-a.X)*du-(y-a.Y)*fx/det,v=(xa-a.X)*dv+(y-a.Y)*ex/det
     let j=y*W+xa
     for(let x=xa;x<=xb;x++,u+=du,v+=dv,j++){
       if(u<-.00001||v<-.00001||u+v>1.00001)continue
       const z=a.Z+u*dz+v*ez
       if(z<depth[j])continue
       depth[j]=z
       const L=light+u*dl+v*el
       let value=map.flat,offset=5
       if(map.pixels){
         const s=((a.u+u*tu+v*tv)*(T-1)+.5)|0,t=((a.v+u*wu+v*wv)*(T-1)+.5)|0
         const k=t*T+(det<0?T-1-s:s)
         value=map.pixels[k];offset+=grain[k]+((s+t)&2?2:-2)
       }
       const R=min(255,max(0,(value&255)*L+offset)),G=min(255,max(0,((value>>>8)&255)*L+offset)),B=min(255,max(0,((value>>>16)&255)*L+offset))
       pixels[j]=0xff000000|(B<<16)|(G<<8)|R
     }
   }
 }
 function draw(target=canvas,model=current){
   const w=target.width,h=target.height
   if(!w||!h||!tris.length)return
   const miniature=target!==canvas
   const k=miniature?1:min(1620/w,1220/h,1.52)
   buffer(Math.round(w*k),Math.round(h*k))
   const angle=miniature?model.angle:yaw,elev=miniature?model.elevation:pitch
   const si=sin(angle),co=cos(angle),sp=sin(elev),cp=cos(elev)
   pixels.fill(0);depth.fill(-10)
   const {height,radius}=bounds
   let top=-10,bottom=10
   for(const p of mesh){
     const x=p.x*co+p.z*si,z=p.z*co-p.x*si
     p.X=x;p.Y=z*sp-p.y*cp;p.Z=p.y*sp+z*cp
     top=max(top,p.Y);bottom=min(bottom,p.Y)
     const nx=p.nx*co+p.nz*si,nz=p.nz*co-p.nx*si
     const key=-.67*nx+.61*p.ny+.42*nz
     const rim=.77*nx+.5*p.ny-.36*nz
     const ambient=.585+.133*p.y/height
     p.L=(ambient+.419*max(0,key)+.232*max(0,rim)**2)*p.ao
     p.B=(ambient+.419*max(0,-key)+.232*max(0,-rim)**2)*p.ao
   }
   const reserve=star?.78:miniature? .905:canvas.clientHeight<420? .615:.728
   const size=min((star?.895:miniature? .934:.862)*W/(2*radius),reserve*H/(height*cp+2*radius*sp*(star?.46:.9)),reserve*H/(top-bottom))
   const center=(miniature? .482:.484)*H-(top+bottom)*.5*size
   for(const p of mesh){p.X=W*.5+p.X*size;p.Y=center+p.Y*size}
   for(const t of tris)triangle(t[0],t[1],t[2],t[4])
   rc.putImageData(frame,0,0)
   const g=miniature?target.getContext('2d'):ctx
   g.clearRect(0,0,w,h);g.save()
   g.translate(w*.5,center*h/H)
   g.scale(size*w/W,size*h/H*sp)
   g.rotate(-angle)
   const layers=miniature?7:23
   for(const s of shadows){
     for(let i=0;i<layers;i++){
       const t=i/layers,d=(t-.32)*height*.115
       const ww=max(.01,s.w+2*d),dd=max(.01,s.d+2*d)
       g.beginPath();g.roundRect(s.x-ww*.5,s.z-dd*.5,ww,dd,max(.008,s.r+d))
       g.fillStyle='rgba(28,24,61,'+(s.opacity*(1-t)*30/layers)+')';g.fill()
     }
   }
   g.restore();g.drawImage(raster,0,0,w,h)
 }
 function swatches(){
   const data=colors[style]
   const list=$('.puff-swatches')
   list.innerHTML=''
   data.forEach((v,i)=>{
     const btn=document.createElement('button'),sample=document.createElement('canvas')
     btn.type='button';btn.dataset.color=v[0];btn.title=v[0];btn.setAttribute('aria-label',v[0])
     btn.setAttribute('aria-pressed',String(picks[style]===i))
     sample.width=sample.height=96
     const p=sample.getContext('2d')
     p.scale(.096,.096);motif(p,style,i,v,'sample')
     btn.style.border='1px solid #1919271a'
     btn.append(sample)
     btn.onclick=()=>{picks[style]=i;change()}
     list.append(btn)
   })
   for(const b of all('[data-pattern]'))b.setAttribute('aria-pressed',String(b.dataset.pattern===style))
 }
 function annotate(){
   const state=design()
   $('#puffColor').textContent=state.color
   $('#puffName').textContent=lockedModel&&!star?'Пример печати':state.name
   const input=$('.puff-custom')
   input.classList.toggle('active',picks[style]===-1)
   input.style.background=picks[style]===-1?state.color:''
   input.style.color=picks[style]===-1?tone(state.color):''
   for(const b of all('[data-color]'))b.setAttribute('aria-pressed',String(b.dataset.color===state.color))
   for(const b of all('[data-model]'))b.setAttribute('aria-pressed',String(b.dataset.model===current.id))
   canvas.setAttribute('aria-label',state.name+', палитра «'+state.color+'»'+(state.text?', надпись «'+state.text+'»':'')+(logo?', с логотипом':'')+'. Поворачивайте мышью или стрелками.')
 }
 function change(){exampleStar=false;textiles();draw();annotate();document.dispatchEvent(new CustomEvent('puffchange',{detail:design()}))}
 function select(id,notify=true){
   const model=entries.find(x=>x.id===id)
   if(!model)return false
   current=model;yaw=model.angle;pitch=model.elevation
   geometry(id);textiles();draw();annotate()
   centerItem()
   if(notify)document.dispatchEvent(new CustomEvent('puffchange',{detail:design()}))
   return true
 }
 window.selectBrandItem=id=>select(id)
 $('#puffOrder').addEventListener('click',()=>{$('#puffOrder').dataset.chosen='1'},true)
 function items(){
   for(const item of entries){
     const b=document.createElement('button'),pic=document.createElement('canvas'),label=document.createElement('span')
     b.type='button';b.dataset.model=item.id;b.title=item.name
     label.textContent=item.label;pic.width=194;pic.height=124;pic.setAttribute('aria-hidden','true')
     b.append(pic,label);b.onclick=()=>select(item.id)
     $('.puff-models').append(b)
     geometry(item.id,true)
     for(const tri of tris)tri[4]=material(tri[3])
     draw(pic,item)
   }
 }
 for(const b of all('[data-pattern]'))b.onclick=()=>{
   style=b.dataset.pattern;swatches();change()
 }
 $('#puffCustom').oninput=()=>{style='solid';picks.solid=-1;swatches();change()}
 function faceForward(){stop();pitch=current.elevation;yaw=current.angle*.18}
 let raf=0,last=0,visible=false
 function tick(now){
   if(!auto||!visible||document.hidden){raf=0;return}
   if(now-last>=39){
     yaw+=min(now-last,90)*.00016
     last=now;draw()
   }
   raf=requestAnimationFrame(tick)
 }
 function motion(){
   if(auto&&visible&&!document.hidden){
     if(!raf){last=performance.now();raf=requestAnimationFrame(tick)}
   }else{cancelAnimationFrame(raf);raf=0}
   play.setAttribute('aria-label',auto?'Остановить вращение':'Запустить вращение')
   play.querySelector('span').textContent=auto?'Пауза':'Вращать'
   play.querySelector('path').setAttribute('d',auto?'M8 5v14M16 5v14':'M6 4v16l13-8Z')
   play.querySelector('path').setAttribute('stroke-width',auto?'4':'2')
 }
 function stop(){auto=false;motion()}
 text.addEventListener('focus',()=>{faceForward();draw()})
 let customTitle=star; text.addEventListener('input',()=>{customTitle=true;change()})
 $('#puffPick').onclick=()=>file.click()
 function resetLogo(image){
   logo?.close()
   logo=image; if(!customTitle)text.value=image?'':'СЦЕНА'
   logoLum=null
   if(logo){
     const preview=document.createElement('canvas')
     preview.width=preview.height=32
     const g=preview.getContext('2d')
     g.drawImage(logo,0,0,32,32)
     const raw=g.getImageData(0,0,32,32).data
     let sum=0,count=0,translucent=0
     for(let i=0;i<raw.length;i+=4){
       if(raw[i+3]<60){translucent++;continue}
       sum+=raw[i]*.299+raw[i+1]*.587+raw[i+2]*.114
       count++
     }
     if(translucent>100&&count)logoLum=sum/count
   }
   $('#puffPick span').textContent=image?'Заменить логотип':star?'Загрузить логотип':'Добавить логотип'
   $('#puffRemove').hidden=!image
   note.textContent=image?'Файл останется на вашем устройстве. В заявку попадут предмет, цвет и надпись.':originalNote
   delete note.dataset.error
   faceForward();change()
 }
 $('#puffRemove').onclick=()=>{loadId++;resetLogo(null);$('#puffPick').focus()}
 file.onchange=async()=>{
   const f=file.files[0]
   if(!f)return
   const id=++loadId
   file.value=''
   try{
     if(f.size>20*1024*1024){note.dataset.error='1';note.textContent='Выберите файл до 20 МБ.';return}
     if(!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error()
     const image=await createImageBitmap(f)
     if(id!==loadId){image.close();return}
     resetLogo(image)
   }catch{
     note.dataset.error='1'
     note.textContent='Не удалось прочитать файл. Выберите PNG, JPG или WebP.'
   }
 }
 play.onclick=()=>{auto=!auto;motion()}
 for(const b of all('[data-spin]'))b.onclick=()=>{stop();yaw+=Number(b.dataset.spin)*PI*.125;draw()}
 canvas.onpointerdown=e=>{
   if(!e.isPrimary||e.button!==0)return
   stop();canvas.setPointerCapture(e.pointerId)
   drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId}
 }
 canvas.onpointermove=e=>{
   if(drag?.id!==e.pointerId)return
   yaw=drag.yaw+(e.clientX-drag.x)*.011
   pitch=clamp(drag.pitch+(e.clientY-drag.y)*.006,.115,.71)
   draw()
 }
 canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>{drag=null}
 canvas.onkeydown=e=>{
   if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown',' '].includes(e.key))return
   e.preventDefault()
   if(e.key===' '){play.click();return}
   stop()
   yaw+=(e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0)*PI*.0625
   pitch=clamp(pitch+(e.key==='ArrowUp' ? .055 : e.key==='ArrowDown' ? -.055 : 0),.115,.71)
   draw()
 }
 document.addEventListener('visibilitychange',motion)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(canvas)
 swatches();if(!lockedModel)items()
 const id=lockedModel||new URLSearchParams(location.search).get('model')
 if(!select(id,false))select('pagoda',false)
 new ResizeObserver(resize).observe(canvas)
 resize();motion()
 document.fonts.ready.then(()=>{textiles();draw()})
}
;if(document.getElementById('puff')&&!document.querySelector('.seatDetail'))window.mountPuff20(document.getElementById('puff'))
;if(location.pathname.includes('/brending/stoyki/')&&!new URLSearchParams(location.search).has('model'))window.selectBrandItem('counter')
