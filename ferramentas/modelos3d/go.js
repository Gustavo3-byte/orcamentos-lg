const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
await p.route('http://r/**',r=>r.fulfill({path:path.join(__dirname,new URL(r.request().url()).pathname)}));
await p.goto('http://r/scene.html');await p.waitForFunction(()=>window.ready,null,{timeout:30000}).catch(e=>{console.log("ERRS",errs);process.exit(1)});
fs.mkdirSync('out',{recursive:true});
const ONLY=process.env.ONLY?process.env.ONLY.split(','):null;const L0=[['poltrona'],['cadeira'],['almofada'],['tapete'],['puff'],['puff-redondo']];const L=L0;for(let n=2;n<=6;n++){L.push(['sofa'+n]);L.push(['retratil'+n]);if(n>=3)L.push(['canto'+n])}
for(const k of ['solteiro','casal','queen','king']){L.push(['colchao-'+k,'colchao-king']);L.push(['cama-'+k,'cama-king'])}
for(const [n,ref] of L){if(ONLY&&!ONLY.includes(n))continue;const u=await p.evaluate(([n,ref])=>render(n,ref),[n,ref]);fs.writeFileSync('out/'+n+'.png',Buffer.from(u.split(',')[1],'base64'))}
console.log('ERRS',errs);await b.close()})();
