import fs from 'fs'; import {createRequire} from 'module'; const require=createRequire(import.meta.url);
const w=fs.readFileSync('/tmp/aia/kernel/kernel.wasm'); globalThis.self=globalThis; const src=fs.readFileSync('/tmp/aia/site/js/model.js','utf8'); (0,eval)(src); const A=globalThis.AiaModel;
const m=await A.Model.load(w); const fp=m.print(A.pack()); console.log((typeof Bun!=='undefined'?`JavaScriptCore (Bun ${Bun.version})`:`V8 (Node ${process.version})`).padEnd(36),fp);
if(typeof Bun==='undefined') fs.writeFileSync('/tmp/aia/test/so/pack.json',JSON.stringify([...A.pack()]));
