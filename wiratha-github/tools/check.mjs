// فحص ملفات البيانات قبل النشر: يمنع نشر الموقع إذا كان في bank.json أو config.json خطأ
import fs from 'node:fs'
const fail=m=>{console.error('✗ '+m);process.exit(1)}
let bank,config
try{bank=JSON.parse(fs.readFileSync('data/bank.json','utf8'))}catch(e){fail('data/bank.json ليس JSON صالحاً: '+e.message)}
try{config=JSON.parse(fs.readFileSync('data/config.json','utf8'))}catch(e){fail('data/config.json ليس JSON صالحاً: '+e.message)}
if(!Array.isArray(bank))fail('bank.json يجب أن يكون قائمة')
bank.forEach((q,i)=>{
 const n='السؤال رقم '+(i+1)
 if(!Array.isArray(q)||q.length!==4)fail(n+': الصيغة [المحور, "السؤال", ["الصحيحة","خيار","خيار"], "الشرح"]')
 if(!Number.isInteger(q[0])||q[0]<0||q[0]>5)fail(n+': رقم المحور من 0 إلى 5')
 if(typeof q[1]!=='string'||!q[1].trim())fail(n+': نص السؤال فارغ')
 if(!Array.isArray(q[2])||q[2].length!==3||new Set(q[2]).size!==3||q[2].some(o=>typeof o!=='string'||!o.trim()))fail(n+': يجب ثلاثة خيارات مختلفة، الأول هو الصحيح')
 if(typeof q[3]!=='string')fail(n+': الشرح يجب أن يكون نصاً')
})
for(const k of ['youtube','telegram','whatsapp','instagram','shareTo'])if(config[k]&&!/^https:\/\/\S+$/.test(config[k]))fail('config.json: '+k+' يجب أن يبدأ بـ https://')
let ix;try{ix=JSON.parse(fs.readFileSync('book/index.json','utf8'))}catch{fail('book/index.json مفقود')}
if(ix.length!==102)fail('book/index.json يجب أن يضم 102 صفحة')
for(const [b,o,l] of ix){const f='book/b'+b+'.bin';if(!fs.existsSync(f)||fs.statSync(f).size<o+l)fail(f+' مفقود أو ناقص')}
const per=[0,1,2,3,4,5].map(t=>bank.filter(q=>q[0]===t).length)
console.log('✓ '+bank.length+' سؤالاً ('+per.join(' / ')+') و102 صفحة — البيانات سليمة')
