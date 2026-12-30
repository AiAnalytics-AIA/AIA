const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
for(const f of ['zadani','reserse','vysledky','sociomapa','report']){await p.goto('file:///tmp/deck/mock/'+f+'.html');await p.waitForLoadState('networkidle');await p.waitForTimeout(500);await p.screenshot({path:'/tmp/deck/img/'+f+'.png'});}
await b.close();})();
