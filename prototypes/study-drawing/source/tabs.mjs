// screenshots of every part of a step: node tabs.mjs Data Model ... (add En for English)
import {open,b} from './preview.mjs';
for(const n of process.argv.slice(2)){const p=await open(n+'.dc.html');const k=await p.locator('.abody .u-tab').count();for(let i=0;i<k;i++){await p.locator('.abody .u-tab').nth(i).click();await p.waitForTimeout(250);await p.locator('.art').screenshot({path:`/tmp/shots/t-${n}-${i}.png`})}console.log(n,k,p.errs.join('|'));await p.close()}
await b.close();
