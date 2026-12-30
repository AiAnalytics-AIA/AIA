// tiny local renderer: resolves holes, sc-for, sc-if; node preview.mjs measure|shot
import fs from 'fs'; import {createRequire} from 'module';const {chromium}=createRequire('/opt/node-tools/')('playwright-core');
const P='/mnt/project-files/new-aia-drawing/mvp/project/',F='/tmp/dev/prototypes/design-system/fonts/';
const rt=()=>{window.DCLogic=class{constructor(){this.state={}}setState(s){Object.assign(this.state,s);window.__r()}};};
const boot=()=>{const x=document.querySelector('x-dc');const st=x.querySelector('helmet style');document.head.append(st.cloneNode(true));x.querySelector('helmet').remove();const tpl=document.createElement('template');tpl.innerHTML=x.innerHTML;x.innerHTML='';
 const C=(0,eval)('('+document.querySelector('[data-dc-script]').textContent+')');const c=new C({});const get=(s,p)=>{const v=p.trim()==='true'?true:p.trim().split('.').reduce((a,k)=>a==null?a:a[k],s);if(v===undefined)(window.__miss??=new Set()).add(p);return v};
 const one=/^\{\{([^}]+)\}\}$/;const sub=(s,t)=>t.replace(/\{\{([^}]+)\}\}/g,(m,p)=>get(s,p)??'');
 const w=(nd,s,out)=>{if(nd.nodeType===3){out.append(sub(s,nd.data));return}if(nd.nodeType!==1)return;const g=nd.localName;if(g==='sc-if'){if(get(s,nd.getAttribute('value').match(one)[1]))nd.childNodes.forEach(k=>w(k,s,out));return}
 if(g==='sc-for'){get(s,nd.getAttribute('list').match(one)[1]).forEach(v=>nd.childNodes.forEach(k=>w(k,{...s,[nd.getAttribute('as')]:v},out)));return}
 const e=nd.cloneNode(false);for(const a of [...nd.attributes]){const m=a.value.match(one);if(m&&/^on[a-z]/.test(a.name)){e.removeAttribute(a.name);const f=get(s,m[1]);e.addEventListener(a.name==='onchange'?(g==='textarea'?'change':'change'):a.name.slice(2),f)}else if(m&&['disabled','checked'].includes(a.name)){e.removeAttribute(a.name);if(get(s,m[1]))e.setAttribute(a.name,'')}else if(a.value.includes('{{'))e.setAttribute(a.name,sub(s,a.value))}
 if(g==='textarea'&&e.hasAttribute('value'))e.value=e.getAttribute('value');nd.childNodes.forEach(k=>w(k,s,e));out.append(e)};
 window.__r=()=>{const f=document.createDocumentFragment(),v=c.renderVals();tpl.content.childNodes.forEach(k=>w(k,v,f));x.replaceChildren(f)};window.__r()};
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--no-sandbox']});
const fonts=fs.readdirSync(F).filter(f=>f.endsWith('.woff2')&&!/Italic|Mono|Display/.test(f));
const face=fonts.map(f=>{const s=/serif/i.test(f);const w=/semibold/i.test(f)?600:/medium/i.test(f)?500:400;return `@font-face{font-family:"${s?'Source Serif 4':'IBM Plex Sans'}";src:url(data:font/woff2;base64,${fs.readFileSync(F+f).toString('base64')});font-weight:${w||'200 900'};${/latin-ext|latinext/i.test(f)?'unicode-range:U+0100-02FF,U+1E00-1EFF;':''}}`}).join('');
export async function open(f,w=1440,h=1000){const p=await b.newPage({viewport:{width:w,height:h}});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.route('**/*',r=>r.request().url().startsWith('file:')?r.continue():r.abort());await p.addInitScript(rt);await p.goto('file://'+P+f);await p.addStyleTag({content:face});await p.evaluate(boot);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(80);return p}
const O='/tmp/shots/';fs.mkdirSync(O,{recursive:true});
const mode=/preview/.test(process.argv[1])?process.argv[2]:'',only=process.argv.slice(3);
if(mode){const H={};for(const f of fs.readdirSync(P).filter(x=>x.endsWith('.html')&&(!only.length||only.includes(x.replace('.dc.html',''))))){
 const w=mode==='phone'?390:1440,p=await open(f,w,900);const r=await p.evaluate(()=>({h:Math.ceil(document.querySelector('.aia').getBoundingClientRect().height),ov:document.documentElement.scrollWidth-innerWidth,miss:[...(window.__miss||[])]}));H[f]=Math.max(900,r.h);console.log(f,r.h,r.ov>0?'OVERFLOW '+r.ov:'',r.miss.join()||'',p.errs.join('|'));
 if(mode!=='measure')await p.screenshot({path:O+(mode==='phone'?'m-':'')+f.replace('.dc.html','.png'),fullPage:true});await p.close()}
 if(mode==='measure')fs.writeFileSync(P+'../src/heights.json',JSON.stringify(H));await b.close()}
export {b};
