import {open,b} from './preview.mjs';import fs from 'fs';
for(const f of fs.readdirSync('../project').filter(x=>/html$/.test(x)&&!/En\./.test(x)))for(const w of [1200,1440]){const p=await open(f,w,800);const o=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(o>0)console.log(f,w,o);if(w==1200&&/Cile|Vysl|Zprava|Socio/.test(f))await p.screenshot({path:'/tmp/shots/w-'+f+'.png',fullPage:true});await p.close()}
await b.close();
