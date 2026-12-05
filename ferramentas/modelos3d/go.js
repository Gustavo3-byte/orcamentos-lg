const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>m.type()=='error'&&errs.push(m.text()));
await p.route('http://r/**',r=>r.fulfill({path:path.join(__dirname,new URL(r.request().url()).pathname)}));
await p.goto('http://r/scene.html');await p.waitForFunction(()=>window.ready,null,{timeout:30000});
fs.mkdirSync('out',{recursive:true});
for(const n of ['sofa2','sofa3','retratil','canto','poltrona','cadeira','colchao','almofada','tapete','cama']){const u=await p.evaluate(n=>render(n),n);fs.writeFileSync('out/'+n+'.png',Buffer.from(u.split(',')[1],'base64'))}
console.log('ERRS',errs);await b.close()})();
