import fs from 'fs';
export const IDS='P0 REN REN2 SPOT GROW VRAW VEN DEN VEUA EUA0 GEUA FREE VFX PERMIT EARLY RAMP MAINT MIX WGROW HAZUP PREOP HIRE CCZ CDE CPL OFCZ ODCZ OFPL ODPL PRET LIND REZO BRCO BRTI SPUR SPLA SPBU TRUCK WSEW OVER BUILD WAIT GRANT INFL RATE RESID CAPAC DEMAND'.split(' ');
export const BASE={P0:[1470,1694,1868],REN:[.12,.17,.22],REN2:[-1,-1,-1],SPOT:[.2,.39,.6],GROW:[.01,.02,.03],VRAW:[.06,.10,.15],VEN:[.08,.15,.25],DEN:[-.02,.01,.03],VEUA:[.15,.2,.3],EUA0:[80,89,95],GEUA:[0,.03,.06],FREE:[0,.15,.3],VFX:[.02,.04,.06],PERMIT:[8,9,11],EARLY:[.1,.15,.2],RAMP:[.6,.75,.9],MAINT:[.02,.03,.04],MIX:[1.1,1.25,1.5],WGROW:[.02,.035,.05],HAZUP:[0,.1,.3],PREOP:[.03,.05,.08],HIRE:[3,6,9],CCZ:[.34,.34,.39],CDE:[.2,.22,.23],CPL:[.2,.22,.24],OFCZ:[3,6.5,15],ODCZ:[9,12,15],OFPL:[3,4.5,15],ODPL:[12,15,18],PRET:[6.7,10,14],LIND:[0,3,9],REZO:[0,4,12],BRCO:[3.2,4.1,5],BRTI:[12,18,30],SPUR:[1.9,2.0,2.8],SPLA:[6,12,24],SPBU:[14,19,24],TRUCK:[10,20,40],WSEW:[0,.5,1],OVER:[-9,-9,-9],BUILD:[22,22,22],WAIT:[0,0,0],GRANT:[.5,.5,.5],INFL:[.02,.02,.02],RATE:[.08,.08,.08],RESID:[.3,.3,.3],CAPAC:[40000,40000,40000],DEMAND:[34000,34000,34000]};
export const OFF=[.8,.2,.2,0,0,0,.2,.8];
export async function load(p='/tmp/aia/kernel/kernel.wasm'){
  const {instance}=await WebAssembly.instantiate(fs.readFileSync(p),{}); const X=instance.exports, M=X.memory;
  const f64=(ptr,n)=>new Float64Array(M.buffer,ptr,n), f32=(ptr,n)=>new Float32Array(M.buffer,ptr,n);
  const set=(o={},off=OFF)=>{const a=f64(X.inputs(),48*3); IDS.forEach((k,i)=>{const v=o[k]??BASE[k]; a.set(Array.isArray(v)?v:[v,v,v],i*3)}); f64(X.offsets(),8).set(off)};
  return {X,M,f64,f32,set};
}
