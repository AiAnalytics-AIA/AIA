import fs from 'fs'; import {createRequire} from 'module';const {chromium}=createRequire('/tmp/deck/node_modules/')('playwright');
const P='/tmp/b2/';
const rt=()=>{window.DCLogic=class{constructor(){this.state={}}setState(s){Object.assign(this.state,s);window.__r()}};};
const boot=()=>{const x=document.querySelector('x-dc');const st=x.querySelector('helmet style');document.head.append(st.cloneNode(true));x.querySelector('helmet').remove();const tpl=document.createElement('template');tpl.innerHTML=x.innerHTML;x.innerHTML='';
 const C=(0,eval)('('+document.querySelector('[data-dc-script]').textContent+')');const c=new C({});const get=(s,p)=>{const v=p.trim()==='true'?true:p.trim().split('.').reduce((a,k)=>a==null?a:a[k],s);if(v===undefined)(window.__miss??=new Set()).add(p);return v};
 const one=/^\{\{([^}]+)\}\}$/;const sub=(s,t)=>t.replace(/\{\{([^}]+)\}\}/g,(m,p)=>get(s,p)??'');
 const w=(nd,s,out)=>{if(nd.nodeType===3){out.append(sub(s,nd.data));return}if(nd.nodeType!==1)return;const g=nd.localName;if(g==='sc-if'){if(get(s,nd.getAttribute('value').match(one)[1]))nd.childNodes.forEach(k=>w(k,s,out));return}
 if(g==='sc-for'){get(s,nd.getAttribute('list').match(one)[1]).forEach(v=>nd.childNodes.forEach(k=>w(k,{...s,[nd.getAttribute('as')]:v},out)));return}
 const e=nd.cloneNode(false);for(const a of [...nd.attributes]){const m=a.value.match(one);if(m&&/^on[a-z]/.test(a.name)){e.removeAttribute(a.name);const f=get(s,m[1]);e.addEventListener(a.name==='onchange'?(g==='textarea'?'change':'change'):a.name.slice(2),f)}else if(m&&['disabled','checked'].includes(a.name)){e.removeAttribute(a.name);if(get(s,m[1]))e.setAttribute(a.name,'')}else if(a.value.includes('{{'))e.setAttribute(a.name,sub(s,a.value))}
 if(g==='textarea'&&e.hasAttribute('value'))e.value=e.getAttribute('value');nd.childNodes.forEach(k=>w(k,s,e));out.append(e)};
 window.__r=()=>{const f=document.createDocumentFragment(),v=c.renderVals();tpl.content.childNodes.forEach(k=>w(k,v,f));x.replaceChildren(f)};window.__r()};

const b=await chromium.launch();
const O='/tmp/b2/shots/';fs.mkdirSync(O,{recursive:true});
for(const f of ['Prehled','Zadani','Cile','Data','Reserse','Predpoklady','Model','Vysledky','Sociomapa','Osnova','Zprava']){
 const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(rt);await p.goto('file://'+P+f+'.dc.html');await p.evaluate(boot);
 await p.addStyleTag({url:'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Source+Serif+4:wght@600&display=swap'});
 await p.evaluate(()=>document.fonts.ready);await p.mouse.move(1430,890);await p.waitForTimeout(800);
 const r=await p.evaluate(()=>{const a=document.querySelector('.aia');const c=[...document.querySelectorAll('*')].find(e=>e.textContent.trim().startsWith('Srovnání s mapou MVP')&&e.children.length>1);return {h:a?Math.ceil(a.getBoundingClientRect().height):-1,cmp:c?Math.round(c.getBoundingClientRect().top):-1,miss:[...(window.__miss||[])]}});
 console.log(f,JSON.stringify(r),errs.join('|'));
 await p.screenshot({path:O+f+'.png',fullPage:true});await p.close()}
await b.close();
