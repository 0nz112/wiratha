// يجمع صور الصفحات (1.webp ... 102.webp) في 11 ملفاً داخل book/ حتى يبقى عدد ملفات المستودع أقل من 100
// الاستخدام: node tools/pack.mjs مجلد-الصور
import fs from 'node:fs'
const src=process.argv[2]||'pages',N=102,PER=10,index=[]
fs.mkdirSync('book',{recursive:true})
for(const f of fs.readdirSync('book'))if(/^b\d+\.bin$/.test(f))fs.unlinkSync('book/'+f)
for(let b=0;b*PER<N;b++){
 const parts=[];let off=0
 for(let p=b*PER+1;p<=Math.min(N,(b+1)*PER);p++){const buf=fs.readFileSync(src+'/'+p+'.webp');index.push([b+1,off,buf.length]);parts.push(buf);off+=buf.length}
 fs.writeFileSync('book/b'+(b+1)+'.bin',Buffer.concat(parts))
}
fs.writeFileSync('book/index.json',JSON.stringify(index))
console.log('✓ جُمعت '+N+' صفحة في '+Math.ceil(N/PER)+' ملفات')
