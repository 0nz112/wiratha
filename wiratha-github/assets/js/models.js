const labs={
87:['أنواع الكروموسومات','قارن طول الذراعين فوق السنترومير الذهبي وتحته عند تغيير موضعه.'],
91:['تركيب DNA وRNA','لاحظ أن القواعد تتقابل بين شريطَي DNA، بينما يظهر RNA هنا بشريط واحد.'],
94:['تضاعف DNA','تتبّع الشريطين الأصليين باللون الفيروزي. يرتبط بكل منهما شريط جديد ذهبي، فيتكوّن جزيئان.'],
95:['نسخ RNA','ينفتح جزء من شريطَي DNA ويُنسخ شريط RNA المرجاني من أحدهما، ثم يخرج من منطقة النسخ.']
}
const cube='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10"/></svg>'
function gallery(){return '<div class="lablist"><b>'+cube+' نماذج ثلاثية الأبعاد</b>'+Object.keys(labs).map(p=>'<button onclick="lab('+p+')">'+labs[p][0]+'</button>').join('')+'</div>'}
function lab(p){
 const [title,hint]=labs[p], types=p===87?['وسطي','شبه وسطي','قريب من الطرف','طرفي']:p===91?['DNA','RNA']:[]
 dlg.classList.add('lab')
 modal(title,'<div class="stage"><canvas id="viewer" tabindex="0" aria-label="مجسّم دوّار، استخدم السحب أو الأسهم لتدويره"></canvas><small>اسحب للتدوير</small><div class="variants">'+types.map((t,i)=>'<button data-v="'+i+'">'+t+'</button>').join('')+'</div></div><div class="tools flex"><button id="play" class="green"></button><button id="bigger" aria-label="تكبير">'+icon('plus')+'</button><button id="smaller" aria-label="تصغير">'+icon('minus')+'</button><button id="resetView">ضبط العرض</button></div><p>'+hint+'</p><div class="flex"><small>نموذج تعليمي مبسّط</small><button class="light" id="sourcePage">الصفحة المطبوعة '+(p-1)+icon('book')+'</button></div>')
 const cv=$('#viewer'),ctx=cv.getContext('2d'),sprites={},buttons=dlg.querySelectorAll('[data-v]')
 let variant=0,points=[],yaw=.35,pitch=-.14,zoom=1,drag=null,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,frame,prev=0,dirty=true
 const teal='#18cfb7',gold='#ffb442',blue='#489af4',red='#ff7069',mint='#77f1dd'
 function ball(color){
  if(sprites[color])return sprites[color]
  let img=document.createElement('canvas');img.width=img.height=64
  let g=img.getContext('2d'),gr=g.createRadialGradient(21,17,1,32,32,32)
  gr.addColorStop(0,'#ffffff');gr.addColorStop(.48,color);gr.addColorStop(1,color)
  g.fillStyle=gr;g.beginPath();g.arc(32,32,31.8,0,7);g.fill()
  let shade=g.createLinearGradient(0,0,18,62);shade.addColorStop(.25,'#00162600');shade.addColorStop(1,'#001626c9')
  g.fillStyle=shade;g.fill()
  return sprites[color]=img
 }
 function dot(v,r,c){points.push([...v,r,ball(c)])}
 function line(a,b,r,c){
  let n=Math.ceil(Math.hypot(...b.map((x,i)=>x-a[i]))/(r*.57))
  for(let i=0;i<=n;i++)dot(a.map((x,j)=>x+(b[j]-x)*i/n),r,c)
 }
 function bases(a,b,i){
  let middle=a.map((v,j)=>(v+b[j])/2),cols=[gold,red,blue,'#9fdf74'],k=[0,2,1,3,2,0,3][i%7]
  line(a,middle,.045,cols[k]);line(middle,b,.045,cols[k^1])
 }
 function build(){
  points=[];dirty=true
  buttons.forEach((b,i)=>b.classList.toggle('active',variant===i))
  if(p===87){
   let center=[0,-.67,-1.48,-2.02][variant]
   for(let s of [-1,1])for(let i=0;i<=110;i++){
    let y=i/110*4.12-2.06,d=y-center,w=.185+.31*Math.tanh(Math.abs(d)*.98)
    dot([s*w,y,.065*Math.sin(y*4)*s],.173+.042*Math.min(1,Math.abs(d))+.009*Math.cos(i*1.8),Math.abs(d)<.17?gold:blue)
   }
   line([-.18,center,0],[.18,center,0],.144,gold)
  }else if(p===91){
   for(let j=0;j<=240;j++){
    let y=j/240*4.6-2.3,t=j*Math.PI/60,a=[.77*Math.cos(t),y,.77*Math.sin(t)],b=[-a[0],y,-a[2]]
    dot(a,.105,variant?red:teal)
    if(!variant)dot(b,.105,mint)
    if(j%12===0){if(variant)line(a,[0,y,0],.055,[blue,gold,'#a4e36f',red][j/12%4]);else bases(a,b,j/12)}
   }
  }else if(p===94){
   for(let j=0;j<=240;j++){
    let y=j/240*4.6-2.3,f=Math.min(1,Math.max(0,(j-78)/70)),t=(j-78)*Math.PI/64
    for(let s of [-1,1]){
     let x=s*f*.91,a=[x+s*.41*Math.cos(t),y,s*.41*Math.sin(t)],b=[2*x-a[0],y,-a[2]]
     dot(a,.087,teal)
     if(j<78&&s===1&&j%12===0)line(a,b,.034,mint)
     if(j>=144){dot(b,.087,gold);if(j%12===0)line(a,b,.033,mint)}
    }
   }
  }else{
   for(let j=0;j<=240;j++){
    let y=j/240*4.6-2.3,open=Math.max(0,Math.cos(Math.min(Math.PI/2,Math.abs(y)*1.49))),t=Math.sign(y)*Math.max(0,Math.abs(y)-1.05)*5
    let a=[(.42+.59*open)*Math.cos(t),y,.42*Math.sin(t)],b=[-a[0],y,-a[2]]
    dot(a,.088,teal);dot(b,.088,mint)
    if(Math.abs(y)>1.05&&j%12===0)line(a,b,.038,blue)
    if(y>=-.62&&y<1.92){
     let r=y<.32?[a[0]-.49,y,0]:[.46-1.45*Math.sin((y-.32)*1.22),y,.53*(y-.32)]
     dot(r,.075,red);if(y<.32&&j%8===0)line(a,r,.036,gold)
    }
   }
  }
 }
 function draw(){
  const w=cv.width,h=cv.height,k=Math.min(w/3.75,h/5.95)*zoom,sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch)
  ctx.clearRect(0,0,w,h)
  const scene=points.map(([x,y,z,r,img])=>{
   let d=z*cy-x*sy,depth=d*cx+y*sx,f=k*10/(10-depth)
   return [w/2+(x*cy+z*sy)*f,h*.475+(y*cx-d*sx)*f,depth,r*f,img]
  }).sort((a,b)=>a[2]-b[2])
  for(let [x,y,z,r,img] of scene)ctx.drawImage(img,x-r,y-r,2*r,2*r)
 }
 function tick(now){
  if(!dlg.open)return
  if(playing&&prev)yaw+=Math.min(now-prev,64)*.00063
  if(playing||dirty){draw();dirty=false}
  prev=now;frame=requestAnimationFrame(tick)
 }
 function play(b){playing=b;$('#play').textContent=b?'إيقاف الدوران':'تشغيل الدوران'}
 function resize(){let d=Math.min(devicePixelRatio,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;dirty=true}
 const observer=new ResizeObserver(resize);observer.observe(cv)
 buttons.forEach((b,i)=>b.onclick=()=>{variant=i;build()})
 $('#play').onclick=()=>play(!playing)
 $('#bigger').onclick=()=>{zoom=Math.min(2,zoom+.2);dirty=true}
 $('#smaller').onclick=()=>{zoom=Math.max(.6,zoom-.2);dirty=true}
 $('#resetView').onclick=()=>{zoom=1;yaw=.35;pitch=-.14;dirty=true}
 $('#sourcePage').onclick=()=>{dlg.close();read(p)}
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=e;play(false)}
 cv.onpointermove=e=>{if(drag&&drag.pointerId===e.pointerId){yaw+=(e.clientX-drag.clientX)*.014;pitch-=(e.clientY-drag.clientY)*.014;drag=e;dirty=true}}
 cv.onlostpointercapture=()=>drag=null
 cv.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();play(false);yaw+=(e.key==='ArrowRight')*.18-(e.key==='ArrowLeft')*.18;pitch+=(e.key==='ArrowDown')*.18-(e.key==='ArrowUp')*.18;dirty=true}
 dlg.addEventListener('close',()=>{observer.disconnect();cancelAnimationFrame(frame);dlg.classList.remove('lab')},{once:true})
 build();resize();play(playing);frame=requestAnimationFrame(tick)
}
