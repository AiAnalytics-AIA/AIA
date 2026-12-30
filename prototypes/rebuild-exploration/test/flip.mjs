import {run} from './tablelib.mjs';
/* the same table with the scale turned round has the same gaps, so it must get the same verdict */
let s=5; const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff; return s/0x7fffffff};
const part=+process.argv[2]||0; let bad=0,n=0,worst=0; const out=[];
for(let t=0;t<48;t++){ const m=5+Math.floor(rnd()*6), R=4+Math.floor(rnd()*9), base=Array.from({length:m},()=>[rnd()*9+1,rnd()*4-2]); const M=Array.from({length:R},(_,r)=>{const f=rnd()*2-1; return base.map(([a,b])=>Math.max(1,Math.min(10,Math.round(a+b*f*2+rnd()*3-1.5))))}); if(t%4!==part) continue;
 const a=run(M), b=run(M.map(r=>r.map(x=>11-x))); n++; const d=Math.abs(a.asGood-b.asGood); worst=Math.max(worst,d); if(d>2){bad++; out.push(`${R}x${m}: ${a.asGood} vs ${b.asGood}, mine ${a.mine.toExponential(2)} ${b.mine.toExponential(2)} best ${a.best.toExponential(2)}`);} }
console.log('part',part,'tables',n,'differ by more than 2:',bad,'largest',worst); out.forEach(x=>console.log('  ',x));
