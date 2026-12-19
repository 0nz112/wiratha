/* ملزمة الوراثة التفاعلية — نسخة GitHub Pages (تعمل بالكامل في المتصفح) */
'use strict'
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)]
const main=$('#app'),dlg=$('#dlg'),header=$('#top')
const PAGES=102,EXAM_MS=15*60*1000
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---------- أيقونات ---------- */
const paths={info:'M12 11V17M12 7V8M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',mark:'M5 3H19V22L12 17L5 22Z',quiz:'M9 4H5V22H19V4H15M9 2H15V6H9ZM8 14L11 17L16 11',down:'M12 2V16M6 10L12 16L18 10M3 16V21H21V16',left:'M15 6L9 12L15 18',right:'M9 6L15 12L9 18',search:'M17 17L22 22M18 10A8 8 0 1 1 2 10A8 8 0 1 1 18 10',note:'M4 4H13M4 4V21H20V12M9 15L10 11L19 2L22 5L13 14Z',close:'M5 5L19 19M19 5L5 19',plus:'M5 12H19M12 5V19',minus:'M5 12H19',sun:'M12 3V5M12 19V21M3 12H5M19 12H21M5.6 5.6L7 7M17 17L18.4 18.4M5.6 18.4L7 17M17 7L18.4 5.6M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',moon:'M20 14.5A8 8 0 1 1 9.5 4A6.5 6.5 0 0 0 20 14.5Z',user:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21C4 16 8 14 12 14S20 16 20 21',share:'M18 8A3 3 0 1 0 15 5M6 15A3 3 0 1 0 6 9A3 3 0 1 0 6 15M18 22A3 3 0 1 0 18 16A3 3 0 1 0 18 22M8.6 13.5L15.4 17.5M15.4 6.5L8.6 10.5',full:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',clock:'M12 7V12L15 14M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12',trophy:'M8 4H16V9A4 4 0 0 1 8 9ZM8 6H4Q4 11 8 11M16 6H20Q20 11 16 11M12 13V17M8 21H16M9 17H15V21H9Z',refresh:'M20 11A8 8 0 0 0 5 7L3 9M3 4V9H8M4 13A8 8 0 0 0 19 17L21 15M21 20V15H16',spark:'M12 2L14 9L21 11L14 13L12 21L10 13L3 11L10 9Z',check:'M5 12L10 17L19 7',dna:'M7 3C7 10 17 14 17 21M17 3C17 10 7 14 7 21M8 6H16M9 9H15M9 15H15M8 18H16',home:'M3 11L12 3L21 11M5 9V21H19V9',trash:'M4 7H20M9 7V4H15V7M6 7L7 21H17L18 7',upload:'M12 16V3M6 9L12 3L18 9M3 15V21H21V15',flame:'M12 2C9 7 6 9 6 14A6 6 0 0 0 18 14C18 9 15 7 12 2ZM12 21A3 3 0 0 1 9 18C9 16 12 13 12 13S15 16 15 18A3 3 0 0 1 12 21',cube:'M12 2L2 7V17L12 22L22 17V7ZM2 7L12 12L22 7M12 12V22'}
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;')

/* ---------- البيانات المحلية ---------- */
const store={
 get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('تعذّر الحفظ: مساحة المتصفح ممتلئة')}}
}
let state=Object.assign({seen:[],marks:[],notes:{}},store.get('wiratha',{}))
let user=store.get('wirathaUser',null)
let attempts=store.get('wirathaAttempts',[])
let qseen=store.get('wirathaQSeen',{})
const save=()=>store.set('wiratha',state),saveAttempts=()=>store.set('wirathaAttempts',attempts.slice(0,60)),saveQ=()=>store.set('wirathaQSeen',qseen)

const D=[[1,'الغلاف'],[2,'مقدمة ونبذة تاريخية'],[3,'الوراثة المندلية'],[6,'قانون مندل الأول • قانون الانعزال'],[21,'التضريب الرجعي'],[26,'قانون مندل الثاني • التوزيع الحر'],[42,'السيادة غير التامة والمواكبة'],[47,'الأليلات المميتة'],[56,'النفاذ الجيني وتأثير البيئة'],[59,'تداخل فعل الجينات'],[64,'فصائل الدم ABO'],[68,'العامل الريسي Rh'],[77,'لون الفراء في الأرانب'],[82,'معامل التوريث'],[83,'الطفرات'],[89,'الأساس الجزيئي للوراثة DNA و RNA']]
const topics=['امتحان شامل','أساسيات الوراثة وقانون الانعزال','التوزيع الحر والتضريب الثنائي','السيادة وتداخل الجينات والتوريث','فصائل الدم والأليلات المتعددة','الطفرات والكروموسومات وDNA','النسخ والترجمة والشفرة الوراثية']
let bank=[],config={},counts=[0,0,0,0,0,0,0]
const title=p=>D.filter(x=>x[0]<=p).at(-1)[1]
const sectionEnd=i=>(D[i+1]?.[0]||PAGES+1)-1
const date=t=>new Date(t).toLocaleString('ar-IQ',{dateStyle:'medium',timeStyle:'short'})
const norm=t=>String(t).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ]/g,'').toLowerCase()
const digits=s=>String(s).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c))
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const uid=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),x=>x.toString(16).padStart(2,'0')).join('')

/* ---------- واجهة عامة ---------- */
function modal(t,body){dlg.innerHTML='<div class="flex"><h2>'+t+'</h2><button aria-label="إغلاق" onclick="dlg.close()">'+icon('close')+'</button></div>'+body;if(!dlg.open)dlg.showModal()}
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})
function toast(msg,ic='check'){const t=document.createElement('div');t.className='toast';t.innerHTML=icon(ic)+esc(msg);$('#toasts').append(t);setTimeout(()=>t.remove(),3100)}
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('button');if(!b||b.disabled||reduced)return
 const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),sp=document.createElement('span')
 sp.className='ripple';sp.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px'
 b.append(sp);setTimeout(()=>sp.remove(),600)
})
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);e.target.dispatchEvent(new Event('reveal'))}}),{threshold:.12})
function reveal(){$$('.reveal:not(.in)').forEach((el,i)=>{el.style.setProperty('--d',(el.dataset.d||0)+'s');io.observe(el)})}
function countUp(el,to,ms=1100,suffix=''){
 if(reduced){el.textContent=to+suffix;return}
 const t0=performance.now();const step=n=>{let k=Math.min(1,(n-t0)/ms);k=1-Math.pow(1-k,3);el.textContent=Math.round(to*k)+suffix;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)
}
function ring(p,size='',id=''){return '<div class="ring '+size+'" '+(id?'id="'+id+'"':'')+' style="--p:0" data-p="'+p+'"><svg viewBox="0 0 100 100"><defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcf70"/><stop offset="1" stop-color="#0fb394"/></linearGradient></defs><circle class="track" cx="50" cy="50" r="42"/><circle class="bar" cx="50" cy="50" r="42"/></svg><b dir="ltr">0%</b></div>'}
function animateRings(){$$('.ring[data-p]').forEach(r=>{const p=+r.dataset.p;requestAnimationFrame(()=>requestAnimationFrame(()=>r.style.setProperty('--p',p)));countUp(r.querySelector('b'),p,1300,'%')})}

let promptInstall
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptInstall=e})
async function install(){
 if(promptInstall){await promptInstall.prompt();promptInstall=null;return}
 modal('تثبيت الملزمة كتطبيق','<p><b>آيفون وآيباد</b><br>افتح الرابط في Safari واضغط على مشاركة، ثم اختر «إضافة إلى الشاشة الرئيسية».</p><p><b>أندرويد والكمبيوتر</b><br>افتح قائمة Chrome واختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p><p>بعد أول زيارة تعمل الصفحات التي فتحتها حتى دون اتصال بالإنترنت.</p>')
}
function toggleTheme(){
 const t=document.documentElement.dataset.theme==='dark'?'light':'dark'
 const apply=()=>{document.documentElement.dataset.theme=t;localStorage.wirathaTheme=t;$('#themeBtn').innerHTML=icon(t==='dark'?'sun':'moon');$('meta[name=theme-color]').content=t==='dark'?'#07191a':'#006758'}
 document.startViewTransition&&!reduced?document.startViewTransition(apply):apply()
}

/* ---------- الهيكل ---------- */
let view='',cleanups=[]
function cleanup(){cleanups.forEach(f=>{try{f()}catch{}});cleanups=[]}
function shell(tab){
 document.body.classList.remove('reader-mode')
 const items=[['الرئيسية','home','#/'],['المحفوظات','mark','#/saved'],['اختبر نفسك','quiz','#/quiz'],['حول','info','#/about']]
 header.innerHTML='<nav class="wrap"><button class="brand" onclick="go(\'#/\')"><img src="assets/img/icon.svg" alt=""><span>أحياء السادس<small>ملزمة الوراثة التفاعلية</small></span></button><div class="tabs" role="tablist"><i class="pill"></i>'+items.map(([v,ic,h],i)=>'<button role="tab" aria-selected="'+(tab===i)+'" class="'+(tab===i?'on':'')+'" onclick="go(\''+h+'\')">'+icon(ic)+v+'</button>').join('')+'</div><div class="actions"><button class="icon-btn" id="themeBtn" aria-label="تبديل الوضع الليلي" title="الوضع الليلي" onclick="toggleTheme()">'+icon(document.documentElement.dataset.theme==='dark'?'sun':'moon')+'</button><button class="icon-btn" aria-label="حسابي" title="حسابي" onclick="profile()">'+icon('user')+'</button><button class="icon-btn" aria-label="تثبيت التطبيق" title="تثبيت التطبيق" onclick="install()">'+icon('down')+'</button></div></nav>'
 movePill()
 $('#foot').innerHTML='<div class="wrap"><span>© '+new Date().getFullYear()+' ملزمة الوراثة • '+esc(config.teacher||'الأستاذ صباح الدلوش')+'</span><span>'+icon('dna')+' الصف السادس الإعدادي — الفصل الخامس</span></div>'
 main.className='';main.classList.add('enter');setTimeout(()=>main.classList.remove('enter'),600)
 scrollTo({top:0})
}
function movePill(){const on=$('.tabs .on'),pill=$('.tabs .pill');if(!on||!pill)return;const p=on.parentElement.getBoundingClientRect(),r=on.getBoundingClientRect();pill.style.width=r.width+'px';pill.style.right=(p.right-r.right)+'px'}
addEventListener('resize',movePill)
addEventListener('scroll',()=>{
 const y=scrollY,h=document.documentElement.scrollHeight-innerHeight
 header.classList.toggle('scrolled',y>8);$('#toTop').classList.toggle('show',y>600)
 if(view!=='reader')$('#progress').style.transform='scaleX('+(h>0?y/h:0)+')'
},{passive:true})
const go=h=>{if(location.hash===h)route();else location.hash=h}
const read=p=>go('#/read/'+p)

/* ---------- التسجيل والحساب ---------- */
function welcome(){
 view='welcome';header.innerHTML='';$('#foot').innerHTML='';main.className='enter'
 main.innerHTML='<article class="welcome card"><img class="logo" src="assets/img/icon.svg" alt=""><span class="tag">'+icon('spark')+'الصف السادس الإعدادي</span><h2 style="margin-top:12px">أهلاً بك في ملزمة الوراثة</h2><p>اكتب اسمك مرة واحدة ليظهر كعلامة مائية على صفحات الملزمة وفي نتائجك.</p><div class="features"><div>'+icon('book')+'١٠٢ صفحة</div><div>'+icon('cube')+'نماذج ثلاثية الأبعاد</div><div>'+icon('quiz')+counts[0]+' سؤالاً</div></div><form id="join"><label>الاسم الكامل<input name="student" autocomplete="name" required maxlength="60" minlength="2" placeholder="اكتب اسمك هنا"></label><button class="green wide" style="padding:14px">حفظ الاسم والدخول'+icon('left')+'</button></form><p style="font-size:13px">تُحفظ بياناتك ونتائجك على هذا الجهاز فقط ولا تُرسل إلى أي خادم.</p></article>'
 $('#join input').focus()
 $('#join').onsubmit=e=>{e.preventDefault();const n=e.target.student.value.trim();if(n.length<2)return
  user={name:n,ref:uid().slice(0,8).toUpperCase(),joined:Date.now()};store.set('wirathaUser',user);toast('أهلاً '+n+'!','spark');route()}
}
function profile(){
 const done=attempts.filter(a=>a.ended)
 modal('حسابي','<label>الاسم (يظهر كعلامة مائية)<input id="pname" maxlength="60" value="'+esc(user.name)+'"></label><p>رمزك: <b dir="ltr">'+esc(user.ref)+'</b> • '+done.length+' محاولة مسلّمة • '+state.seen.length+' صفحة مقروءة</p><button class="green wide" onclick="saveName()">حفظ الاسم</button><div class="flex" style="margin-top:12px;gap:8px"><button class="light" style="flex:1" onclick="backup()">'+icon('down')+'نسخة احتياطية</button><button class="light" style="flex:1" onclick="$(\'#restore\').click()">'+icon('upload')+'استعادة</button></div><input type="file" id="restore" accept="application/json" hidden onchange="restore(this.files[0])"><p style="font-size:13px">بياناتك محفوظة في هذا المتصفح. احفظ نسخة احتياطية قبل تغيير الجهاز أو مسح بيانات المتصفح.</p><button class="wide" style="color:var(--bad)" onclick="wipe()">'+icon('trash')+'حذف كل بياناتي من هذا الجهاز</button>')
}
function saveName(){const n=$('#pname').value.trim();if(n.length<2)return toast('اكتب اسماً من حرفين على الأقل','info');user.name=n;store.set('wirathaUser',user);dlg.close();toast('تم حفظ الاسم');route()}
function backup(){
 const blob=new Blob([JSON.stringify({app:'wiratha',v:2,user,state,attempts,qseen},null,1)],{type:'application/json'})
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='wiratha-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('تم تنزيل النسخة الاحتياطية','down')
}
async function restore(f){
 if(!f)return
 try{const d=JSON.parse(await f.text());if(d.app!=='wiratha'||!d.user?.name)throw 0
  user=d.user;state=Object.assign({seen:[],marks:[],notes:{}},d.state);attempts=Array.isArray(d.attempts)?d.attempts:[];qseen=d.qseen||{}
  store.set('wirathaUser',user);save();saveAttempts();saveQ();dlg.close();toast('تمت استعادة بياناتك');route()
 }catch{toast('الملف غير صالح','info')}
}
function wipe(){modal('حذف البيانات','<p>سيتم حذف الاسم والمحفوظات والملاحظات وكل النتائج من هذا الجهاز. لا يمكن التراجع.</p><button class="wide" style="background:var(--bad);color:#fff" onclick="doWipe()">حذف نهائي</button>')}
function doWipe(){['wiratha','wirathaUser','wirathaAttempts','wirathaQSeen'].forEach(k=>localStorage.removeItem(k));location.hash='';location.reload()}

/* ---------- الرئيسية ---------- */
function home(saved=false){
 view=saved?'saved':'home';shell(saved?1:0)
 const n=state.seen.length,pct=Math.round(n/PAGES*100),done=attempts.filter(a=>a.ended),avg=done.length?Math.round(done.reduce((s,a)=>s+a.score,0)/done.length*10):0
 const hero=saved?'':'<section class="hero"><canvas id="heroCanvas" aria-hidden="true"></canvas><span class="kicker"><i></i>الصف السادس الإعدادي • الفصل الخامس</span><h1><span class="shine">ملزمة الوراثة</span></h1><p>'+esc(config.teacher||'الأستاذ صباح الدلوش')+' — رحلة من <span class="typed" id="typed">قوانين مندل</span></p><div class="cta"><button class="gold" onclick="read(state.last||2)">'+icon('book')+(state.last?'واصل من صفحة '+state.last:'ابدأ القراءة')+icon('left')+'</button><button class="ghost" onclick="go(\'#/quiz\')">'+icon('quiz')+'اختبر نفسك</button></div></section>'+
 '<div class="stats">'+[['book',PAGES,'صفحة شرح'],['quiz',counts[0],'سؤال تدريبي'],['cube',4,'نماذج ثلاثية الأبعاد'],['flame',6,'محاور للامتحان']].map(([ic,v,l],i)=>'<div class="stat reveal" data-d="'+(i*.08)+'"><span class="ic">'+icon(ic)+'</span><div><b data-count="'+v+'">0</b><small>'+l+'</small></div></div>').join('')+'</div>'+
 '<div class="sec-h reveal"><div><h2>'+icon('cube')+' المختبر التفاعلي</h2><p>نماذج ثلاثية الأبعاد يمكنك تدويرها وتكبيرها</p></div></div><div class="labs">'+Object.keys(labs).map((p,i)=>'<button class="labcard reveal" data-d="'+(i*.08)+'" data-lab="'+p+'" onclick="lab('+p+')"><span class="badge">صفحة '+p+'</span><canvas data-mini="'+p+'" aria-hidden="true"></canvas><div><b>'+labs[p][0]+'</b><small>'+icon('cube')+'اضغط للاستكشاف</small></div></button>').join('')+'</div>'+
 '<div class="sec-h reveal"><div><h2>'+icon('book')+' محتويات الملزمة</h2><p>'+D.length+' موضوعاً مرتبة حسب الصفحات</p></div></div>'
 main.innerHTML=hero+'<div class="grid"><article class="reveal"><div class="head"><h2>'+(saved?'المحفوظات والملاحظات':'فهرس الملزمة')+'</h2><label class="search">'+icon('search')+'<input type="search" placeholder="'+(saved?'ابحث في ملاحظاتك':'ابحث عن موضوع أو رقم صفحة')+'" aria-label="بحث"></label></div>'+(saved?'':'<div class="chips"><button class="on" data-f="all">الكل</button><button data-f="new">لم أقرأه</button><button data-f="seen">مقروء</button></div>')+'<div id="rows"></div></article>'+
 '<aside><article class="reveal" data-d=".1"><div class="flex"><div><h2>تقدّمك في القراءة</h2><p class="muted" style="font-size:14px">فتحت '+n+' من '+PAGES+' صفحة</p></div>'+ring(pct)+'</div><div class="mini"><div><b>'+n+'</b><small>مقروءة</small></div><div><b>'+state.marks.length+'</b><small>محفوظة</small></div><div><b>'+Object.keys(state.notes).length+'</b><small>ملاحظة</small></div></div><button class="light wide" style="margin-top:14px" onclick="read(state.last||2)">'+(state.last?'العودة إلى صفحة '+state.last:'ابدأ من المقدمة')+icon('left')+'</button></article>'+
 '<article class="reveal" data-d=".18"><h2>'+icon('trophy')+' اختبر نفسك</h2><p class="muted" style="font-size:14px">١٠ أسئلة عشوائية من بنك يضم '+counts[0]+' سؤالاً مع شرح لكل إجابة</p><div class="mini"><div><b>'+done.length+'</b><small>محاولة</small></div><div><b>'+avg+'%</b><small>المعدل</small></div><div><b>'+(done.length?Math.max(...done.map(a=>a.score)):0)+'/10</b><small>الأفضل</small></div></div><button class="green wide" style="margin-top:14px" onclick="go(\'#/quiz\')">'+icon('quiz')+'الامتحانات والتدريب</button></article>'+
 '<article class="tip reveal" data-d=".26"><b>'+icon('info')+' مرحباً '+esc(user.name)+'</b><p>الملاحظات والمحفوظات والنتائج محفوظة على جهازك. يمكنك أخذ نسخة احتياطية من «حسابي».</p></article></aside></div>'
 let filter='all'
 function list(q=''){
  q=norm(digits(q.trim()))
  let data=saved?[...new Set([...state.marks,...Object.keys(state.notes).map(Number)])].sort((a,b)=>a-b).map(p=>[p,title(p),p]):D.map(([p,t],i)=>[p,t,i])
  if(!saved&&/^\d+$/.test(q)&&+q>0&&+q<=PAGES)data=[[+q,title(+q),-1]]
  else if(q)data=data.filter(([p,t])=>norm(t+' '+(saved?state.notes[p]||'':'')).includes(q))
  if(!saved&&filter!=='all')data=data.filter(([p,,i])=>{const any=state.seen.some(s=>s>=p&&s<=(i<0?p:sectionEnd(i)));return filter==='seen'?any:!any})
  const hl=t=>{const s=esc(t);if(!q||/^\d+$/.test(q))return s;const i=norm(s).indexOf(q);return i<0?s:s.slice(0,i)+'<mark>'+s.slice(i,i+q.length)+'</mark>'+s.slice(i+q.length)}
  $('#rows').innerHTML=data.map(([p,t,i],k)=>{const seen=state.seen.some(s=>s>=p&&s<=(saved||i<0?p:sectionEnd(i)))
   return '<button class="row" style="--i:'+k+'" onclick="read('+p+')"><span class="num">'+(saved?icon(state.marks.includes(p)?'mark':'note'):String(i<0?p:i+1).padStart(2,'0'))+'</span><span>'+hl(t)+'<small>صفحة '+p+(!saved&&i>=0&&sectionEnd(i)>p?' – '+sectionEnd(i):'')+(saved&&state.notes[p]?' · '+hl(state.notes[p]):'')+'</small></span>'+(seen&&!saved?'<i class="seen" title="مقروء"></i>':'')+'<span class="arrow">'+icon('left')+'</span></button>'}).join('')||'<div class="empty">'+icon(saved?'mark':'search')+(q?'لا توجد نتائج مطابقة':'اضغط على رمز الحفظ أو اكتب ملاحظة أثناء القراءة لتظهر الصفحة هنا.')+'</div>'
 }
 list();const inp=$('.search input');inp.oninput=e=>list(e.target.value)
 $$('.chips button').forEach(b=>b.onclick=()=>{$$('.chips button').forEach(x=>x.classList.toggle('on',x===b));filter=b.dataset.f;list(inp.value)})
 reveal();animateRings()
 $$('[data-count]').forEach(el=>{const p=el.closest('.reveal');p?.addEventListener('reveal',()=>countUp(el,+el.dataset.count),{once:true})})
 if(!saved){heroAnim($('#heroCanvas'));typing();miniLabs()}
}

/* ---------- حركة البطل: لولب DNA دوّار ---------- */
function sprite(c1,c2,c3){const s=document.createElement('canvas');s.width=s.height=64;const g=s.getContext('2d'),gr=g.createRadialGradient(22,18,1,32,32,32);gr.addColorStop(0,'#fffce3');gr.addColorStop(.35,c1);gr.addColorStop(.8,c2);gr.addColorStop(1,c3);g.fillStyle=gr;g.beginPath();g.arc(32,32,31.5,0,7);g.fill();return s}
function heroAnim(cv){
 if(!cv)return
 const ctx=cv.getContext('2d'),gold=sprite('#ffdb81','#dc8a25','#95491b'),teal=sprite('#66ffdf','#00a68f','#006e68')
 let w,h,dpr,raf,mx=0,my=0,tx=0,ty=0,t0=performance.now(),parts=[]
 function size(){dpr=Math.min(devicePixelRatio||1,2);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
  parts=Array.from({length:Math.round(w*h/9000)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()**4*3.5+.6,v:.1+Math.random()*.35,a:Math.random()*6}))}
 function frame(now){
  const t=(now-t0)/1000;tx+=(mx-tx)*.05;ty+=(my-ty)*.05
  ctx.clearRect(0,0,w,h)
  for(const p of parts){p.y-=p.v;if(p.y<-5){p.y=h+5;p.x=Math.random()*w}ctx.fillStyle='rgba(164,255,229,'+(.12+.25*(.5+.5*Math.sin(t*1.5+p.a)))+')';ctx.beginPath();ctx.arc(p.x+tx*8*p.r,p.y+ty*8*p.r,p.r,0,7);ctx.fill()}
  const mobile=w<720,cx=mobile?w*.5:w*.3,cy=mobile?h*.78:h*.52,A=mobile?60:Math.min(150,h*.26),R=mobile?11:Math.min(22,h*.04),L=Math.max(w,h)*.9,step=mobile?14:10
  ctx.save();ctx.translate(cx+tx*18,cy+ty*12);ctx.rotate(-.52+tx*.05)
  const dots=[]
  for(let x=-L,i=0;x<L;x+=step,i++){
   const ph=x/(mobile?70:120)+t*.9,y=A*Math.cos(ph),z=Math.sin(ph)
   if(i%4===0){const g=ctx.createLinearGradient(0,-y,0,y);g.addColorStop(0,'#3ff3cd');g.addColorStop(.5,'#c9ffe6');g.addColorStop(1,'#ffbd57');ctx.strokeStyle=g;ctx.globalAlpha=.35+.35*(1-Math.abs(z));ctx.lineWidth=R*.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,-y);ctx.stroke()}
   dots.push([x,y,z,gold],[x,-y,-z,teal])
  }
  dots.sort((a,b)=>a[2]-b[2])
  for(const [x,y,z,s] of dots){const r=R*(1+.28*z);ctx.globalAlpha=.78+.22*z;ctx.drawImage(s,x-r,y-r,2*r,2*r)}
  ctx.restore();ctx.globalAlpha=1
  if(!reduced)raf=requestAnimationFrame(frame)
 }
 const mv=e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5}
 const vis=new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)raf=requestAnimationFrame(frame)})
 size();addEventListener('resize',size);cv.parentElement.addEventListener('pointermove',mv);vis.observe(cv)
 if(reduced)frame(t0+2000)
 cleanups.push(()=>{cancelAnimationFrame(raf);vis.disconnect();removeEventListener('resize',size)})
}
function typing(){
 const el=$('#typed');if(!el||reduced)return
 const words=['قوانين مندل','التضريب الرجعي','فصائل الدم ABO','العامل الريسي Rh','الطفرات','DNA و RNA'];let wi=0,ci=words[0].length,del=true,timer
 const tick=()=>{if(!el.isConnected)return;const w=words[wi];ci+=del?-1:1;el.textContent=w.slice(0,ci)||'\u200b'
  let d=del?45:85;if(!del&&ci===w.length){del=true;d=1800}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}timer=setTimeout(tick,d)}
 timer=setTimeout(tick,2200);cleanups.push(()=>clearTimeout(timer))
}
/* بطاقات المختبر الصغيرة: رسوم متحركة لكل نموذج */
function miniLabs(){
 const cards=$$('canvas[data-mini]');if(!cards.length)return
 let raf,t0=performance.now()
 const sz=()=>cards.forEach(c=>{const d=Math.min(devicePixelRatio||1,2);c.width=c.clientWidth*d;c.height=c.clientHeight*d})
 function drawOne(c,t){
  const g=c.getContext('2d'),w=c.width,h=c.height,type=+c.dataset.mini,s=h/130,hover=c.parentElement.matches(':hover')?1.8:1
  g.clearRect(0,0,w,h);g.lineCap='round'
  if(type===87){
   g.save();g.translate(w/2,h/2);g.rotate(Math.sin(t*.8)*.25);g.lineWidth=16*s
   for(const sgn of[-1,1]){const gr=g.createLinearGradient(0,-50*s,0,50*s);gr.addColorStop(0,'#489af4');gr.addColorStop(1,'#77f1dd');g.strokeStyle=gr;g.beginPath();g.moveTo(sgn*-26*s,-46*s);g.quadraticCurveTo(0,0,sgn*26*s,46*s);g.stroke()}
   g.fillStyle='#ffb442';g.shadowColor='#ffb442';g.shadowBlur=18*s*hover;g.beginPath();g.arc(0,0,10*s,0,7);g.fill();g.restore();return
  }
  const N=34,A=30*s
  for(let i=0;i<N;i++){
   const x=w*.06+i/(N-1)*w*.88,ph=i*.42+t*1.6*hover,y=Math.sin(ph)*A,z=Math.cos(ph),f=i/(N-1)
   let sep=type===94?Math.max(0,f-.5)*2*34*s:0
   const y1=h/2+y-sep,y2=h/2-y+sep
   if(i%2===0&&!(type===94&&f>.5)){g.strokeStyle='rgba(201,255,230,'+(.25+.3*Math.abs(z))+')';g.lineWidth=2.5*s;g.beginPath();g.moveTo(x,y1);g.lineTo(x,y2);g.stroke()}
   const r1=(5+2*z)*s,r2=(5-2*z)*s
   g.fillStyle=type===91?'#18cfb7':'#18cfb7';g.globalAlpha=.6+.4*(z+1)/2;g.beginPath();g.arc(x,y1,r1,0,7);g.fill()
   g.fillStyle=type===94&&f>.5?'#ffb442':'#77f1dd';g.globalAlpha=.6+.4*(1-z)/2;g.beginPath();g.arc(x,y2,r2,0,7);g.fill()
   if(type===95&&f>.3&&f<.75){g.fillStyle='#ff7069';g.globalAlpha=1;g.beginPath();g.arc(x,h/2+A*1.25+Math.sin(t*2+i*.3)*4*s,4*s,0,7);g.fill()}
   g.globalAlpha=1
  }
 }
 function frame(n){const t=(n-t0)/1000;cards.forEach(c=>drawOne(c,t));if(!reduced)raf=requestAnimationFrame(frame)}
 sz();addEventListener('resize',sz);raf=requestAnimationFrame(frame)
 $$('.labcard').forEach(card=>{
  card.onpointermove=e=>{if(reduced)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform='perspective(700px) rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg) translateY(-4px)'}
  card.onpointerleave=()=>card.style.transform=''
 })
 cleanups.push(()=>{cancelAnimationFrame(raf);removeEventListener('resize',sz)})
}

/* ---------- القارئ ---------- */
let page=1,zoom=1
const bundles=new Map();let bookIndex=null
function fetchPage(p){
 bookIndex??=fetch('book/index.json').then(r=>{if(!r.ok)throw Error('missing');return r.json()}).catch(e=>{bookIndex=null;throw e})
 return bookIndex.then(ix=>{const [b,off,len]=ix[p-1]
  if(!bundles.has(b))bundles.set(b,fetch('book/b'+b+'.bin').then(r=>{if(!r.ok)throw Error('missing');return r.arrayBuffer()}).catch(e=>{bundles.delete(b);throw e}))
  return bundles.get(b).then(buf=>new Blob([buf.slice(off,off+len)],{type:'image/webp'}))})
}
function buildReader(p){
 view='reader';cleanup();document.body.classList.add('reader-mode');header.innerHTML='';main.className='reader'
 const btn=(k,label,action,id='')=>'<button title="'+label+'" aria-label="'+label+'" '+(id?'id="'+id+'"':'')+' onclick="'+action+'">'+icon(k)+'</button>'
 main.innerHTML='<div class="bar"><div class="grp"><button onclick="go(\'#/\')">'+icon('home')+'<span class="lbl">الفهرس</span></button>'+btn('mark','حفظ الصفحة','mark()','bMark')+btn('note','ملاحظة','note()','bNote')+'</div><div class="grp">'+btn('right','الصفحة السابقة','turn(-1)','bPrev')+'<input type="number" id="pnum" aria-label="رقم الصفحة" min="1" max="'+PAGES+'" inputmode="numeric"><span class="muted"> / '+PAGES+'</span>'+btn('left','الصفحة التالية','turn(1)','bNext')+'</div><div class="grp">'+btn('plus','تكبير','scale(.25)')+btn('minus','تصغير','scale(-.25)')+btn('full','ملء الشاشة','fullscreen()')+'</div><div id="labSlot" style="flex-basis:100%;display:none"></div><i class="pbar" id="pbar"></i></div><div class="sheet" id="sheet"><div class="skeleton" id="skel"></div><canvas class="paper" id="paper"></canvas></div><button class="side-nav prev" aria-label="السابقة" onclick="turn(-1)">'+icon('right')+'</button><button class="side-nav next" aria-label="التالية" onclick="turn(1)">'+icon('left')+'</button>'
 const inp=$('#pnum');inp.onchange=()=>{const v=+digits(inp.value);if(v>=1&&v<=PAGES)read(v);else inp.value=page};inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()}
 const sheet=$('#sheet');let sx=0,sy=0,st=0
 sheet.addEventListener('touchstart',e=>{if(e.touches.length===1){sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now()}},{passive:true})
 sheet.addEventListener('touchend',e=>{if(zoom>1||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.abs(dx)>70&&Math.abs(dy)<60&&Date.now()-st<700)turn(dx>0?1:-1)},{passive:true})
 sheet.addEventListener('contextmenu',e=>e.preventDefault())
 const kd=e=>{if(dlg.open||/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return
  if(e.key==='ArrowLeft')turn(1);else if(e.key==='ArrowRight')turn(-1);else if(e.key==='+'||e.key==='=')scale(.25);else if(e.key==='-')scale(-.25);else if(e.key==='Escape')go('#/');else return;e.preventDefault()}
 document.addEventListener('keydown',kd);cleanups.push(()=>document.removeEventListener('keydown',kd))
 if(!store.get('wirathaHint',0)&&matchMedia('(pointer:coarse)').matches){main.insertAdjacentHTML('beforeend','<div class="hint">اسحب يميناً أو يساراً للتنقل بين الصفحات</div>');store.set('wirathaHint',1)}
 page=0;showPage(p,0)
}
function turn(d){const n=page+d;if(n>=1&&n<=PAGES)read(n);else toast(d>0?'هذه آخر صفحة في الملزمة':'هذه أول صفحة','info')}
async function showPage(p,dir){
 const old=page;page=p;zoom=1;state.last=p;if(!state.seen.includes(p))state.seen.push(p);save()
 $('#pnum').value=p;$('#pbar').style.width=(p/PAGES*100)+'%';$('#progress').style.transform='scaleX('+p/PAGES+')'
 $('#bMark').classList.toggle('on-mark',state.marks.includes(p));$('#bNote').classList.toggle('light',!!state.notes[p])
 $('#bPrev').disabled=p<=1;$('#bNext').disabled=p>=PAGES
 const slot=$('#labSlot');if(labs[p]){slot.style.display='';slot.innerHTML='<button class="modelbar green wide" onclick="lab('+p+')">'+cube+' عرض مجسّم تفاعلي • '+labs[p][0]+'</button>'}else{slot.style.display='none';slot.innerHTML=''}
 document.title=title(p)+' • صفحة '+p+' | ملزمة الوراثة'
 const cv=$('#paper');cv.setAttribute('aria-label',title(p)+' صفحة '+p);cv.style.width=''
 if(dir&&!reduced){cv.classList.add(dir>0?'out-next':'out-prev');await new Promise(r=>setTimeout(r,180))}
 scrollTo({top:0,behavior:'instant'})
 if(!cv.width)$('#skel').style.display=''
 cv.classList.add('loading')
 try{
  const img=await createImageBitmap(await fetchPage(p))
  if(page!==p||!cv.isConnected){img.close();return}
  cv.width=img.width;cv.height=img.height;const g=cv.getContext('2d');g.drawImage(img,0,0);img.close()
  g.fillStyle='rgba(0,62,61,.13)';g.textAlign='center'
  for(let y=120;y<cv.height;y+=275)for(let x=195;x<cv.width;x+=400){g.save();g.translate(x,y);g.rotate(-.42);g.font='bold 26px Noto,Arial';g.fillText(user.name,0,0,340);g.font='19px Arial';g.fillText(user.ref,0,27);g.restore()}
  $('#skel').style.display='none';cv.classList.remove('loading','out-next','out-prev')
  if(dir&&!reduced){cv.classList.remove('in-next','in-prev');void cv.offsetWidth;cv.classList.add(dir>0?'in-next':'in-prev')}
  ;[p+10].forEach(n=>n<=PAGES&&fetchPage(n).catch(()=>{}))
 }catch{if(page===p){cv.classList.remove('loading','out-next','out-prev');modal('تعذّر فتح الصفحة','<p>تحقّق من الاتصال بالإنترنت ثم أعد المحاولة.</p><button class="green wide" onclick="dlg.close();showPage(page,0)">أعد المحاولة</button>')}}
 void old
}
function mark(){const a=state.marks,on=!a.includes(page);if(on)a.push(page);else a.splice(a.indexOf(page),1);save();$('#bMark').classList.toggle('on-mark',on);toast(on?'تم حفظ صفحة '+page:'أُزيلت الصفحة من المحفوظات','mark')}
function note(){modal('ملاحظتي على صفحة '+page,'<textarea rows="6" id="ntext" placeholder="اكتب ملاحظتك هنا"></textarea><button class="green wide" onclick="saveNote()">حفظ الملاحظة</button>');const t=$('#ntext');t.value=state.notes[page]||'';t.focus()}
function saveNote(){const v=$('#ntext').value.trim();if(v)state.notes[page]=v;else delete state.notes[page];save();dlg.close();$('#bNote').classList.toggle('light',!!v);toast(v?'تم حفظ الملاحظة':'حُذفت الملاحظة','note')}
function scale(v){zoom=Math.max(.75,Math.min(4,zoom+v));const s=$('#sheet');$('#paper').style.width=Math.min(860,s.clientWidth)*zoom+'px';requestAnimationFrame(()=>s.scrollLeft=(s.scrollWidth-s.clientWidth)/2)}
function fullscreen(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>toast('ملء الشاشة غير مدعوم هنا','info'))}

/* ---------- الامتحانات (تعمل محلياً) ---------- */
let current=null,pos=0,clock=null,selTopic=-1,timerTick=null
function topicStats(t){const d=attempts.filter(a=>a.ended&&a.topic===t);return d.length?Math.max(...d.map(a=>a.score)):null}
function quiz(){
 view='quiz';shell(2)
 const done=attempts.filter(a=>a.ended)
 main.innerHTML='<div class="grid"><article class="reveal"><div class="head"><h2>'+icon('quiz')+' اختبر نفسك</h2><span class="tag">'+counts[0]+' سؤالاً</span></div><p class="muted" style="margin-top:6px">أهلاً '+esc(user.name)+'، اختر المحور ثم نوع المحاولة. كل محاولة تتكوّن من ١٠ أسئلة عشوائية تُفضّل الأسئلة التي لم تظهر لك بعد.</p>'+
 '<div class="topics">'+topics.map((s,i)=>{const b=topicStats(i-1);return '<button class="topic '+(selTopic===i-1?'on':'')+'" data-t="'+(i-1)+'" '+(counts[i]<10?'disabled':'')+'><i class="dot"></i><span>'+s+'<small>'+counts[i]+' سؤالاً</small></span>'+(b!==null?'<span class="best" title="أفضل نتيجة">'+b+'/10</span>':'')+'</button>'}).join('')+'</div>'+
 '<div class="choices"><div class="choice"><span class="big">'+icon('clock')+'</span><h2>امتحان مؤقّت</h2><p>١٥ دقيقة مع إمكانية تعديل الإجابات حتى التسليم. تُحتسب الأسئلة المتروكة خطأ.</p><button class="green wide" onclick="begin(\'exam\')">ابدأ الامتحان'+icon('left')+'</button></div><div class="choice"><span class="big">'+icon('spark')+'</span><h2>تدريب حر</h2><p>بدون مؤقّت. يظهر التصحيح والشرح فور اختيار الإجابة.</p><button class="gold wide" onclick="begin(\'practice\')">ابدأ التدريب'+icon('left')+'</button></div></div></article>'+
 '<aside><article class="reveal" data-d=".1"><h2>'+icon('trophy')+' إحصائياتي</h2><div class="mini"><div><b>'+done.length+'</b><small>محاولة</small></div><div><b>'+(done.length?Math.round(done.reduce((s,a)=>s+a.score,0)/done.length*10):0)+'%</b><small>المعدل</small></div><div><b>'+Object.keys(qseen).length+'</b><small>سؤال شاهدته</small></div></div></article><article class="reveal history" data-d=".18"><h2>آخر محاولاتي</h2><div id="history"></div></article></aside></div>'
 $$('.topic').forEach(b=>b.onclick=()=>{selTopic=+b.dataset.t;$$('.topic').forEach(x=>x.classList.toggle('on',x===b))})
 $('#history').innerHTML=attempts.slice(0,15).map((r,k)=>{const exp=!r.ended&&r.mode==='exam'&&Date.now()>=r.started+EXAM_MS,cls=r.score>=8?'hi':r.score<5?'lo':''
  return '<button class="row" style="--i:'+k+'" onclick="go(\'#/quiz/'+r.id+'\')"><span>'+(r.mode==='exam'?'امتحان':'تدريب')+' · '+topics[r.topic+1]+'<small>'+date(r.started)+'</small></span>'+(r.ended?'<span class="score '+cls+'" dir="ltr">'+r.score+'/10</span>':'<span class="tag">'+(exp?'النتيجة':'متابعة')+'</span>')+'</button>'}).join('')||'<div class="empty">'+icon('quiz')+'تظهر هنا نتائجك ومحاولاتك غير المكتملة.</div>'
 reveal()
}
function begin(mode){
 const pool=bank.filter(q=>selTopic===-1||q.t===selTopic)
 if(pool.length<10)return toast('لا توجد عشرة أسئلة في هذا المحور حالياً','info')
 const now=Date.now(),picked=shuffle([...pool]).sort((a,b)=>(qseen[a.id]||0)-(qseen[b.id]||0)).slice(0,10)
 picked.forEach(q=>qseen[q.id]=now);saveQ()
 const r={id:uid(),mode,topic:selTopic,started:now,ended:null,score:null,answers:Array(10).fill(-1),items:picked.map(q=>({id:q.id,q:q.q,o:shuffle([...q.o]),c:q.c,w:q.w}))}
 attempts.unshift(r);saveAttempts();go('#/quiz/'+r.id)
}
function openRound(id){
 const r=attempts.find(a=>a.id===id);if(!r){toast('المحاولة غير موجودة','info');return go('#/quiz')}
 view='round';shell(2);current=r
 if(!r.ended&&r.mode==='exam'&&Date.now()>=r.started+EXAM_MS)finalize(r,r.started+EXAM_MS)
 if(r.ended)return results(r)
 pos=Math.max(0,r.answers.indexOf(-1));question()
 if(r.mode==='exam'){
  const tick=()=>{const left=Math.max(0,Math.ceil((r.started+EXAM_MS-Date.now())/1000)),el=$('#timer');if(el){el.style.setProperty('--p',left/(EXAM_MS/1000)*100);el.classList.toggle('warn',left<=180);el.classList.toggle('danger',left<=60);el.querySelector('b').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
   if(!left){clearInterval(clock);if(dlg.open)dlg.close();toast('انتهى الوقت! تم تسليم إجاباتك','clock');finish()}}
  timerTick=tick;clock=setInterval(tick,500);tick();cleanups.push(()=>{clearInterval(clock);timerTick=null})
 }
 const kd=e=>{if(dlg.open||view!=='round'||current?.ended)return;if(['1','2','3'].includes(e.key))pick(+e.key-1);else if(e.key==='ArrowLeft'&&pos<9)question(pos+1);else if(e.key==='ArrowRight'&&pos>0)question(pos-1)}
 document.addEventListener('keydown',kd);cleanups.push(()=>document.removeEventListener('keydown',kd))
}
function question(i=pos){
 pos=i;const r=current,q=r.items[i],practice=r.mode==='practice',answered=r.answers.filter(x=>x>=0).length
 const numCls=j=>{const a=r.answers[j];if(a<0)return '';if(practice)return r.items[j].o[a]===r.items[j].c?'ok':'no';return 'done'}
 main.innerHTML='<article class="quizbox"><div class="qtop"><div><span class="tag">'+(practice?icon('spark')+'تدريب':icon('clock')+'امتحان')+'</span><h2 style="margin-top:8px;font-size:18px">'+topics[r.topic+1]+'</h2></div>'+(practice?'<span class="tag" dir="ltr">'+answered+'/10</span>':'<div class="timer" id="timer"><svg viewBox="0 0 62 62"><circle class="track" cx="31" cy="31" r="28"/><circle class="bar" cx="31" cy="31" r="28"/></svg><b dir="ltr">…</b></div>')+'</div><div class="qprog"><i style="width:'+answered*10+'%"></i></div><div class="nums">'+r.items.map((_,j)=>'<button class="'+numCls(j)+(j===i?' here':'')+'" onclick="question('+j+')" aria-label="السؤال '+(j+1)+'">'+(j+1)+'</button>').join('')+'</div>'+
 '<div class="qcard"><p class="muted">السؤال '+(i+1)+' من 10</p><h2>'+esc(q.q)+'</h2>'+q.o.map((a,j)=>'<button class="answer'+(r.answers[i]===j?' sel':'')+'" onclick="pick('+j+')"><span class="key">'+'أبج'[j]+'</span><bdi>'+esc(a)+'</bdi></button>').join('')+'<div id="explain"></div></div><div class="foot"><button class="light" '+(!i?'disabled':'')+' onclick="question(pos-1)">'+icon('right')+'السابق</button>'+(i<9?'<button class="light" onclick="question(pos+1)">التالي'+icon('left')+'</button>':'')+'<span class="sp"></span><button class="green" onclick="confirmFinish()">'+icon('check')+'تسليم</button></div><p class="muted" style="font-size:12.5px;margin-top:10px">اختصارات: ١ ٢ ٣ لاختيار الإجابة، والأسهم للتنقل</p></article>'
 if(practice&&r.answers[i]>=0)feedback(r.answers[i],false)
 if(!practice&&timerTick)timerTick()
}
function pick(j){
 const r=current,i=pos;if(!r||r.ended)return
 if(r.mode==='practice'&&r.answers[i]>=0)return
 r.answers[i]=j;saveAttempts()
 $$('.answer').forEach((b,k)=>b.classList.toggle('sel',k===j))
 const n=$$('.nums button')[i];n.classList.add(r.mode==='practice'?(r.items[i].o[j]===r.items[i].c?'ok':'no'):'done')
 const done=r.answers.filter(x=>x>=0).length;$('.qprog i').style.width=done*10+'%'
 if(r.mode==='practice'){$('.qtop .tag[dir]').textContent=done+'/10';feedback(j,true)}
 else if(i<9&&!reduced)setTimeout(()=>{if(current===r&&pos===i)question(i+1)},380)
}
function feedback(j,live){
 const q=current.items[pos],ok=q.o[j]===q.c
 $$('.answer').forEach((b,k)=>{b.disabled=true;b.classList.toggle('correct',q.o[k]===q.c);b.classList.toggle('wrong',k===j&&!ok);if(!live)b.style.animation='none'})
 $('#explain').innerHTML='<div class="explain '+(ok?'good':'')+'"><b>'+(ok?'أحسنت! ':'الإجابة الصحيحة: '+esc(q.c)+' • ')+'</b>'+esc(q.w)+'</div>'
 if(live&&ok&&!reduced)burst($$('.answer.correct')[0])
}
function confirmFinish(){const n=current.answers.filter(x=>x<0).length;modal('تسليم الإجابات','<p>'+(n?'عدد الأسئلة المتروكة <b>'+n+'</b> وستُحتسب خطأ. ':'أجبت عن كل الأسئلة. ')+'لن تتمكن من تعديل الإجابات بعد التسليم.</p><button class="green wide" onclick="dlg.close();finish()">تأكيد التسليم</button>')}
function finalize(r,at){r.ended=at;r.score=r.items.filter((q,i)=>q.o[r.answers[i]]===q.c).length;saveAttempts()}
function finish(){clearInterval(clock);if(!current.ended)finalize(current,Date.now());results(current,true)}
function results(r,fresh=false){
 current=r;clearInterval(clock);scrollTo({top:0})
 const pct=r.score*10,msg=r.score===10?'علامة كاملة! أداء مذهل 🎉':r.score>=8?'ممتاز! استمر بهذا المستوى':r.score>=6?'جيد، راجع الأخطاء لتتحسن أكثر':r.score>=4?'تحتاج إلى مراجعة إضافية':'لا بأس، راجع الصفحات وحاول مرة أخرى'
 const wrong=r.items.filter((q,i)=>q.o[r.answers[i]]!==q.c).length
 main.innerHTML='<article class="quizbox"><div class="result-hero">'+ring(pct)+'<h2>نتيجتك '+r.score+' من 10</h2><p>'+msg+'</p><p style="font-size:14px">'+topics[r.topic+1]+' · '+(r.mode==='exam'?'امتحان':'تدريب')+' · '+date(r.ended||r.started)+'</p><div class="foot" style="justify-content:center"><button class="green" onclick="retry()">'+icon('refresh')+'أسئلة جديدة</button><button class="light" onclick="shareResult()">'+icon('share')+'مشاركة النتيجة</button><button class="light" onclick="go(\'#/quiz\')">كل الامتحانات</button></div></div><div class="flex" style="flex-wrap:wrap"><h2>مراجعة الإجابات</h2><div class="rv-tabs"><button class="light" data-rv="all">الكل</button><button data-rv="bad">الخاطئة ('+wrong+')</button></div></div><div id="review"></div></article>'
 const rv=f=>{$('#review').innerHTML=r.items.map((q,i)=>{const ok=q.o[r.answers[i]]===q.c;if(f==='bad'&&ok)return '';return '<div class="review reveal"><b>'+(ok?icon('check'):icon('close'))+' '+(i+1)+'. '+esc(q.q)+'</b><p class="'+(ok?'ok':'bad')+'">إجابتك · '+esc(q.o[r.answers[i]]??'متروك')+'</p>'+(ok?'':'<p class="ok"><b>الصحيح · '+esc(q.c)+'</b></p>')+'<p class="w">'+esc(q.w)+'</p></div>'}).join('')||'<div class="empty">'+icon('trophy')+'لا توجد إجابات خاطئة!</div>';reveal()
  $$('[data-rv]').forEach(b=>b.className=b.dataset.rv===f?'light':'')}
 $$('[data-rv]').forEach(b=>b.onclick=()=>rv(b.dataset.rv));rv('all')
 animateRings()
 if(fresh&&r.score>=8&&!reduced)setTimeout(confetti,700)
}
function retry(){selTopic=current.topic;begin(current.mode)}
async function shareResult(){
 const r=current,text='نتيجة '+user.name+' ('+user.ref+')\n'+(r.mode==='exam'?'امتحان':'تدريب')+' · '+topics[r.topic+1]+'\nالدرجة: '+r.score+'/10\n'+date(r.ended)+'\nملزمة الوراثة التفاعلية'
 const to=String(config.shareTo||'')
 if(/^https:\/\/wa\.me\/\d+$/.test(to))return open(to+'?text='+encodeURIComponent(text),'_blank','noopener')
 if(navigator.share){try{await navigator.share({title:'نتيجتي في ملزمة الوراثة',text});return}catch(e){if(e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(text);toast('نُسخت النتيجة، الصقها في رسالة إلى الأستاذ','share')}catch{modal('مشاركة النتيجة','<textarea rows="6" readonly>'+esc(text)+'</textarea>')}
}

/* ---------- مؤثرات الاحتفال ---------- */
function burst(el){if(!el)return;const r=el.getBoundingClientRect();for(let i=0;i<14;i++){const s=document.createElement('i'),a=Math.random()*Math.PI*2,d=40+Math.random()*50;s.style.cssText='position:fixed;z-index:95;pointer-events:none;width:8px;height:8px;border-radius:50%;left:'+(r.left+30)+'px;top:'+(r.top+r.height/2)+'px;background:'+['#ffcf70','#0fb394','#6752a5','#ff7069'][i%4]+';transition:all .7s cubic-bezier(.2,.8,.2,1)';document.body.append(s);requestAnimationFrame(()=>{s.style.transform='translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(.2)';s.style.opacity='0'});setTimeout(()=>s.remove(),750)}}
function confetti(){
 const c=document.createElement('canvas');c.id='confetti';document.body.append(c);const g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight
 const cols=['#ffcf70','#0fb394','#6752a5','#ff7069','#489af4','#ffffff'],ps=Array.from({length:180},()=>({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.35,vx:(Math.random()-.5)*16,vy:-Math.random()*16-4,s:Math.random()*8+4,r:Math.random()*6,vr:(Math.random()-.5)*.4,c:cols[Math.floor(Math.random()*cols.length)]}))
 const t0=performance.now();(function f(n){g.clearRect(0,0,c.width,c.height);for(const p of ps){p.vy+=.35;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);g.restore()}if(n-t0<3500)requestAnimationFrame(f);else c.remove()})(t0)
}

/* ---------- حول ---------- */
function about(){
 view='about';shell(3);const p=config,nets={youtube:'يوتيوب',telegram:'تليغرام',whatsapp:'واتساب',instagram:'إنستغرام'}
 main.innerHTML='<section class="hero about-hero"><canvas id="heroCanvas" aria-hidden="true"></canvas><span class="kicker"><i></i>حول الملزمة • أحياء السادس</span><h1><span class="shine">'+esc(p.teacher||'الأستاذ صباح الدلوش')+'</span></h1><p>'+esc(p.bio)+'</p></section><div class="grid" style="margin-top:24px"><article class="reveal"><h2>'+icon('trophy')+' نتائج الملزمة</h2><p class="lines muted" style="margin-top:8px">'+esc(p.results)+'</p><div class="review"><h2>'+icon('spark')+' عن الإصدار التفاعلي</h2><p class="lines muted" style="margin-top:8px">'+esc(p.other)+'</p></div><h2>حسابات الأستاذ</h2><div class="links">'+Object.entries(nets).map(([k,v])=>/^https:\/\//.test(p[k]||'')?'<a target="_blank" rel="noopener noreferrer" href="'+esc(p[k])+'">'+icon('share')+v+'</a>':'<span>'+v+' · قريباً</span>').join('')+'</div></article><aside><article class="reveal" data-d=".1"><h2>'+icon('book')+' المطبعة والإنتاج</h2><h3 style="margin-top:8px">'+esc(p.press)+'</h3><p class="muted" style="font-size:14px;margin-top:6px">إنتاج الموقع الإلكتروني والملزمة التفاعلية وطباعة الملزمة الأصلية لمادة الأحياء.</p><p class="lines muted" style="font-size:14px">'+esc(p.pressInfo)+'</p></article></aside></div>'
 reveal();heroAnim($('#heroCanvas'))
}

/* ---------- الموجّه ---------- */
function route(){
 const [name,arg]=location.hash.replace(/^#\/?/,'').split('/')
 if(user&&name==='read'&&view==='reader'){const p=+arg;if(p>=1&&p<=PAGES){if(dlg.open)dlg.close();return showPage(p,Math.abs(p-page)===1?Math.sign(p-page):0)}}
 cleanup();clearInterval(clock);if(dlg.open)dlg.close()
 if(!user)return welcome()
 if(name==='read'){const p=+arg;if(!(p>=1&&p<=PAGES))return go('#/');return buildReader(p)}
 document.title='ملزمة الوراثة التفاعلية | '+(config.teacher||'الأستاذ صباح الدلوش')
 $('#progress').style.transform='scaleX(0)'
 if(name==='saved')return home(true)
 if(name==='quiz')return arg?openRound(arg):quiz()
 if(name==='about')return about()
 home()
}
addEventListener('hashchange',route)

/* ---------- الإقلاع ---------- */
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&['s','p'].includes(e.key.toLowerCase())&&view==='reader')e.preventDefault()})
async function boot(){
 try{
  const [b,c]=await Promise.all([fetch('data/bank.json').then(r=>r.json()),fetch('data/config.json').then(r=>r.json()).catch(()=>({}))])
  config=c||{}
  bank=b.map((v,i)=>Array.isArray(v)&&v.length===4&&Number.isInteger(v[0])&&v[0]>=0&&v[0]<=5&&Array.isArray(v[2])&&v[2].length===3?{id:i,t:v[0],q:String(v[1]),o:v[2].map(String),c:String(v[2][0]),w:String(v[3]||'')}:null).filter(Boolean)
  counts=[bank.length,...Array.from({length:6},(_,i)=>bank.filter(q=>q.t===i).length)]
 }catch{main.innerHTML='<article class="welcome card"><h2>تعذّر تحميل الملزمة</h2><p>تحقّق من الاتصال بالإنترنت ثم أعد المحاولة.</p><button class="green wide" onclick="location.reload()">إعادة المحاولة</button></article>'}
 if(bank.length)route()
 const s=$('#splash');s.classList.add('gone');setTimeout(()=>s.remove(),700)
}
boot()
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})
