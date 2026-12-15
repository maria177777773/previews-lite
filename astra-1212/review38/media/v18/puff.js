;(()=>{
 'use strict'
 const root=document.getElementById('puff')
 if(!root)return
 const $=q=>root.querySelector(q), all=q=>[...root.querySelectorAll(q)]
 const canvas=$('#puffCanvas'),ctx=canvas.getContext('2d')
 const text=$('#puffText'),play=$('#puffPlay'),file=$('#puffLogo'),note=$('#puffNote')
 const originalNote=note.textContent
 const swatches=all('[data-color]')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let selected=swatches[0],logo=null,auto=!reduced.matches,yaw=-.53,pitch=.39,drag=null,loadId=0
 const design=()=>({color:selected.dataset.color,text:text.value.trim(),hasLogo:!!logo,
   changed:selected!==swatches[0]||text.value.trim()!=='СЦЕНА'||!!logo})
 window.getPuffDesign=design

 // The soft shell consists of five rounded, parametrically upholstered faces.
 const {cos,sin,abs,max,min,hypot,floor,PI}=Math
 const clamp=(n,lo,hi)=>min(max(n,lo),hi)
 const ring=x=>Math.exp(-x*x)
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
 const mesh=[],tris=[]
 const diff=(a,b)=>a.map((v,i)=>v-b[i])
 function makeFace(face){
   const start=mesh.length,N=knots.length,d=.001
   for(let j=0;j<N;j++)for(let i=0;i<N;i++){
     const u=knots[i],v=knots[j]
     const a=diff(surface(face,u,v+d),surface(face,u,v-d))
     const b=diff(surface(face,u+d,v),surface(face,u-d,v))
     const xx=a[1]*b[2]-a[2]*b[1],yy=a[2]*b[0]-a[0]*b[2],zz=a[0]*b[1]-a[1]*b[0]
     const l=hypot(xx,yy,zz),k=start+j*N+i
     const [x,y,z]=surface(face,u,v)
     mesh.push({x,y,z,u:(u+1)*.5,v:(v+1)*.5,nx:xx/l,ny:yy/l,nz:zz/l,X:0,Y:0,Z:0,L:0})
     if(i&&j)tris.push([mesh[k-N-1],mesh[k-N],mesh[k],face],[mesh[k-N-1],mesh[k],mesh[k-1],face])
   }
 }
 for(let face=0;face<5;face++)makeFace(face)

 // Texture maps use only local fonts, shapes and an optional browser-decoded image.
 const T=768
 const texture=document.createElement('canvas')
 texture.width=texture.height=T
 const pen=texture.getContext('2d',{willReadFrequently:true})
 let maps=[]
 function circle(x,y,r,color){
    pen.beginPath();pen.arc(x,y,r,0,PI*2);pen.fillStyle=color;pen.fill()
 }
 function rays(x,y,r,n,angle,color){
   pen.save();pen.translate(x,y);pen.rotate(angle);pen.fillStyle=color
   for(let i=0;i<n;i++){
     pen.rotate(PI*2/n)
     pen.fillRect(-r*.088,-r,r*.176,r)
   }
   pen.restore()
 }
 function paint(face){
   const [base,accent,detail]=['--cloth','--mark','--detail'].map(k=>selected.style.getPropertyValue(k))
   const ivory='#fffaee'
   pen.setTransform(T/1000,0,0,T/1000,0,0)
   pen.fillStyle=base;pen.fillRect(0,0,1000,1000)
   if(face===4){
     rays(500,500,425,16,.21,accent)
     circle(500,500,188,detail);circle(500,500,92,base)
   }else{
     pen.save()
     if(face===1){pen.translate(1000,1000);pen.rotate(PI)}
     circle(128,930,logo?233:277,accent)
     circle(128,930,159,base)
     circle(128,930,59,detail)
     rays(857,79,logo?200:247,13,-.12,detail)
     circle(857,79,85,accent)
     pen.lineWidth=45;pen.strokeStyle=ivory;pen.beginPath()
     pen.moveTo(53,150)
     for(let i=0;i<3;i++)pen.bezierCurveTo(104+138*i,8,144+138*i,286,191+138*i,150)
     pen.stroke()
     pen.lineWidth=66;pen.strokeStyle=detail;pen.beginPath()
     pen.moveTo(589,1020);pen.lineTo(833,780);pen.lineTo(1025,964);pen.stroke()
     pen.restore()
     const label=text.value.trim()
     if(logo){
       const ratio=logo.width/logo.height
       const width=min(596,(label?223:358)*ratio),height=width/ratio
       const center=label?394:500
       pen.imageSmoothingQuality='high'
       pen.drawImage(logo,500-width/2,center-height/2,width,height)
     }
     if(label){
       pen.fillStyle=ivory;pen.textAlign='center';pen.textBaseline='alphabetic'
       pen.font='900 '+(logo?120:246)+'px Rubik, Arial, sans-serif'
       pen.letterSpacing=logo?'-3px':'-8px'
       const m=pen.measureText(label),target=logo?644:828
       pen.save()
       pen.translate(500,logo?613:505)
       const f=min(1,target/max(m.width,1))
       pen.scale(f,min(1.43,f*1.52))
       pen.fillText(label,0,(m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5)
       pen.restore()
       pen.letterSpacing='0px'
     }
   }
   // The raised piping at the join and the recessed running stitch inside it.
   pen.strokeStyle='rgba(10,4,36,.28)';pen.lineWidth=8;pen.strokeRect(4,4,992,992)
   pen.strokeStyle='rgba(255,255,255,.48)';pen.lineWidth=2;pen.setLineDash([8,6])
   pen.strokeRect(29,29,942,942);pen.setLineDash([])
   const img=pen.getImageData(0,0,T,T)
   return new Uint32Array(img.data.buffer)
 }
 function textiles(){
   const front=paint(0),side=paint(1)
   maps=[front,side,front,side,paint(4)]
 }
 // Orthographic software renderer, with depth testing and interpolated light/UV.
 const raster=document.createElement('canvas'),rc=raster.getContext('2d')
 let pixels,depth,grain,S=0,W=0,H=0,frame=null
 function resize(){
   const box=canvas.getBoundingClientRect()
   const dpr=min(window.devicePixelRatio||1,2)
   W=canvas.width=Math.round(box.width*dpr);H=canvas.height=Math.round(box.height*dpr)
   const size=Math.round(min(980,box.height*1.67,box.width*1.8))
   if(S!==size&&size>0){
     S=raster.width=raster.height=size
     frame=rc.createImageData(S,S)
     pixels=new Uint32Array(frame.data.buffer)
     depth=new Float32Array(S*S)
     grain=new Int8Array(S*S)
     let seed=139
     for(let i=0;i<grain.length;i++){
       seed=(1664525*seed+1013904223)>>>0
       grain[i]=((seed>>>24)-128)*.09
     }
   }
   draw()
 }
 function triangle(a,b,c,face){
   const ex=b.X-a.X,ey=b.Y-a.Y,fx=c.X-a.X,fy=c.Y-a.Y
   const det=ex*fy-ey*fx
   if(det<=.00001)return
   const xa=max(0,Math.ceil(min(a.X,b.X,c.X))), xb=min(S-1,floor(max(a.X,b.X,c.X)))
   const ya=max(0,Math.ceil(min(a.Y,b.Y,c.Y))), yb=min(S-1,floor(max(a.Y,b.Y,c.Y)))
   const du=fy/det,dv=-ey/det,tu=b.u-a.u,tv=c.u-a.u,wu=b.v-a.v,wv=c.v-a.v
   const dl=b.L-a.L,el=c.L-a.L,dz=b.Z-a.Z,ez=c.Z-a.Z,map=maps[face]
   for(let y=ya;y<=yb;y++){
     let u=(xa-a.X)*du-(y-a.Y)*fx/det,v=(xa-a.X)*dv+(y-a.Y)*ex/det
     let j=y*S+xa
     for(let x=xa;x<=xb;x++,u+=du,v+=dv,j++){
       if(u<-.00001||v<-.00001||u+v>1.00001)continue
       const z=a.Z+u*dz+v*ez
       if(z<depth[j])continue
       depth[j]=z
       const s=((a.u+u*tu+v*tv)*(T-1)+.5)|0,t=((a.v+u*wu+v*wv)*(T-1)+.5)|0
       const k=t*T+s,color=map[k]
       const L=a.L+u*dl+v*el, textureLight=(grain[k%grain.length]+((s+t)&2?4:-4))*.80
       const offset=textureLight+6
       let r=min(255,max(0,(color&255)*L+offset)),g=min(255,max(0,((color>>>8)&255)*L+offset)),bch=min(255,max(0,((color>>>16)&255)*L+offset))
       pixels[j]=0xff000000|(bch<<16)|(g<<8)|r
     }
   }
 }
 function draw(){
   if(!frame||!maps.length||!W||!H)return
   const si=sin(yaw),co=cos(yaw),sp=sin(pitch),cp=cos(pitch)
   pixels.fill(0);depth.fill(-4)
   const scale=S*.30
   for(const p of mesh){
     const x=p.x*co+p.z*si,z=p.z*co-p.x*si
     p.X=S*.5+scale*x;p.Y=S*.5+scale*(z*sp-p.y*cp);p.Z=p.y*sp+z*cp
     const nx=p.nx*co+p.nz*si,nz=p.nz*co-p.nx*si
     const key=-.67*nx+.61*p.ny+.42*nz
     const rim=max(0,.77*nx+.5*p.ny-.36*nz)
     p.L=.662+.39*max(0,key)+.095*p.y+.24*rim*rim
   }
   for(const tri of tris)triangle(tri[0],tri[1],tri[2],tri[3])
   rc.putImageData(frame,0,0)
   const side=min(W*1.04,H*.93),mid=H*.47
   ctx.clearRect(0,0,W,H)
   // Soft ground shadow follows the footprint as the chair turns.
   ctx.save()
   ctx.translate(W*.5,mid+side*.30*.86*cp)
   ctx.scale(side*.30,side*.30*sp)
   ctx.rotate(-yaw)
   for(let i=0;i<30;i++){
     const d=.83+i*.012
     ctx.beginPath();ctx.roundRect(-d,-d,d*2,d*2,.24+i*.008)
     ctx.fillStyle='rgba(34,24,71,'+(.045*(1-i/30))+')';ctx.fill()
   }
   ctx.restore()
   ctx.drawImage(raster,(W-side)*.5,mid-side*.5,side,side)
 }
 let raf=0,last=0,visible=false
 function tick(now){
   if(!auto||!visible||document.hidden){raf=0;return}
   if(now-last>=39){
     yaw-=min(now-last,90)*.000237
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
 function change(){
   textiles();draw()
   $('#puffColor').textContent=selected.dataset.color
   canvas.setAttribute('aria-label','Пуф, палитра «'+selected.dataset.color+'»'+(text.value.trim()?', надпись «'+text.value.trim()+'»':'')+(logo?', с логотипом':'')+'. Поворачивайте мышью или стрелками.')
   document.dispatchEvent(new CustomEvent('puffchange',{detail:design()}))
 }
 function faceForward(){
   stop()
   pitch=.34
   yaw=Math.round(yaw/(PI*.5))*PI*.5-.19
 }
 text.addEventListener('focus',()=>{faceForward();draw()})
 text.addEventListener('input',change)
 for(const swatch of swatches)swatch.addEventListener('click',()=>{
   selected=swatch
   for(const option of swatches)option.setAttribute('aria-pressed',String(option===selected))
   change()
 })
 $('#puffPick').onclick=()=>file.click()
 function resetLogo(image){
   logo?.close()
   logo=image
   $('#puffPick span').textContent=image?'Заменить логотип':'Добавить логотип'
   $('#puffRemove').hidden=!image
   note.textContent=image?'Файл останется на вашем устройстве. В заявку попадут только цвет и надпись.':originalNote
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
 reduced.addEventListener('change',()=>{if(reduced.matches)stop()})
 document.addEventListener('visibilitychange',motion)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;motion()}).observe(canvas)
 new ResizeObserver(resize).observe(canvas)
 textiles();resize();motion()
 document.fonts.ready.then(()=>{textiles();draw()})
})()
