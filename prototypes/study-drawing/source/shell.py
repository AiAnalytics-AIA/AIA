# Shell for the MVP copy: takes the header, icon rail, step track, lead panel and styles from the existing prototype boards.
import re, json, html
SRC='/tmp/dev/prototypes/'
L='cs'
def setl(l):
    global L; L=l
def T(cs,en): return cs if L=='cs' else en
def fn(n): return n+('' if L=='cs' else 'En')+'.dc.html'
_km=open(SRC+'obchodni-model/KM1Data.dc.html').read()
_rp=open(SRC+'obchodni-model/KM6Report.dc.html').read()
def _style(s): 
    h=s[s.find('<helmet>'):s.find('</helmet>')]; return '\n'.join(re.findall(r'<style>(.*?)</style>',h,re.S))
def _nav(s): return s[s.find('<nav class="asb"'):s.find('</nav>')+6]
BRAND=re.search(r'<a class="as-brand".*?</a>',_nav(_km),re.S).group(0)
KICON=re.search(r'<svg[^>]*>.*?</svg>',re.search(r'<ul class="as-nav">.*?</li>',_nav(_km),re.S).group(0),re.S).group(0)
OUT=re.search(r'<button class="as-out".*?</button>',_nav(_km),re.S).group(0)
CSS=_style(_km)+_style(_rp)[-6000:]
CSS=_style(_rp)+'\n'+re.sub(r'^.*?(?=\.zsub\{)','',_style(_km),count=1,flags=re.S)
EXTRA='''
.lang{display:inline-flex;border:1px solid var(--border);border-radius:6px;overflow:hidden;font-size:12px;font-weight:500}.lang a,.lang b{padding:5px 8px;color:var(--muted);text-decoration:none;font-weight:500}.lang b{background:var(--sunken);color:var(--ink)}.lang a:hover{background:var(--sunken)}
.top a.crumb-a{color:var(--muted)}.scroll{overflow-x:auto}
.gt{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:4px;font-size:11px;font-weight:500;white-space:nowrap;background:var(--sunken);color:var(--muted)}.gt.est{background:var(--swash);color:var(--signal)}.gt.jud{background:var(--youwash);color:var(--youink)}
.pairb{display:grid;grid-template-columns:minmax(0,1fr) 150px minmax(0,1fr);gap:10px;padding:12px 0;border-bottom:1px solid var(--border)}.pairb:last-child{border-bottom:0}
.pk{font:inherit;text-align:left;border:1px solid var(--strong);border-radius:8px;background:var(--raised);padding:12px 14px;cursor:pointer;color:var(--ink);min-height:64px}.pk b{display:block;font-size:14px;font-weight:600}.pk span{font-size:12.5px;color:var(--muted)}.pk.mid{text-align:center;font-size:13px}.pk.on{border-color:var(--signal);box-shadow:inset 0 0 0 1px var(--signal);background:var(--stint)}.pk:disabled{cursor:default;opacity:.75}.pk:focus-visible{outline:2px solid var(--signal);outline-offset:2px}
.barw{height:8px;border-radius:4px;background:var(--sunken)}.barw i{display:block;height:8px;border-radius:4px;background:var(--signal);transition:width .18s ease-out}
.rng{position:relative;height:18px;min-width:180px}.rng::before{content:"";position:absolute;left:0;right:0;top:8px;height:2px;background:var(--sunken)}.rng i{position:absolute;top:6px;height:6px;border-radius:3px;background:var(--signal);opacity:.32}.rng b{position:absolute;top:2px;width:3px;height:14px;border-radius:2px;background:var(--signal)}.rng u{position:absolute;top:0;bottom:0;width:1px;background:var(--strong)}
.big{font:600 24px/30px var(--serif);margin:0}
.lead2{font-size:14px;line-height:21px;color:var(--ink);margin:0;max-width:76ch}
.pt{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:4px 10px;padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px;line-height:20px}.pt:last-child{border-bottom:0}.pt .i{font:500 11.5px/20px var(--mono);color:var(--faint)}
.oo{border-top:1px solid var(--border);background:var(--sunken)}.oot{display:flex;gap:2px;align-items:center;background:var(--raised);padding:0 12px;border-bottom:1px solid var(--border);font-size:13px;overflow-x:auto}.oot span{padding:10px;white-space:nowrap}.oot span.on{box-shadow:inset 0 -2px 0 var(--signal);font-weight:500}
.oor{display:flex;gap:4px;align-items:center;background:var(--raised);padding:8px 14px;border-bottom:1px solid var(--border);flex-wrap:wrap}.oor button{font:inherit;font-size:13px;min-width:30px;height:30px;border:0;border-radius:6px;background:none;cursor:pointer;color:var(--ink)}.oor button:hover{background:var(--sunken)}.oor .osel{border:1px solid var(--border);border-radius:6px;height:30px;display:inline-flex;align-items:center;padding:0 10px;font-size:12.5px;gap:8px}.oor .vr{width:1px;height:20px;background:var(--border);margin:0 6px}
.oop{max-width:760px;margin:22px auto;background:#fff;color:#0f1216;padding:52px 64px;box-shadow:0 1px 4px rgba(15,18,21,.16);font:15px/1.62 var(--sans)}.oop:focus{outline:none;box-shadow:0 0 0 1px var(--signal),0 1px 4px rgba(15,18,21,.16)}.oop h2{font:600 27px/34px var(--serif);margin:0 0 6px}.oop h3{font:600 20px/26px var(--serif);margin:24px 0 6px}.oop p{margin:8px 0}.oop table{width:100%;border-collapse:collapse;font-size:13px;margin:12px 0}.oop th{text-align:left;font-weight:600;border-bottom:1.5px solid #0f1216;padding:6px 8px 6px 0}.oop td{border-bottom:1px solid #d6d3cc;padding:6px 8px 6px 0}
.oop .ln{background:#eef3f6;border-radius:3px;padding:0 3px;box-shadow:inset 0 -1px 0 #0f6577}
.oos{display:flex;gap:18px;background:var(--raised);border-top:1px solid var(--border);padding:8px 16px;font-size:12px;color:var(--muted)}
.why{margin-top:6px;font-size:12.5px;color:var(--muted)}.why summary{cursor:pointer;color:var(--signal);width:max-content;max-width:100%}.why summary:focus-visible{outline:2px solid var(--signal);outline-offset:2px}.why ol{margin:6px 0 2px;padding-left:18px}.torn{display:grid;grid-template-columns:minmax(120px,190px) minmax(80px,1fr) 108px;gap:8px 12px;align-items:center;margin:10px 0 8px;font-size:12.5px}
.tri{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px 24px;margin-bottom:18px}.tri .cap{display:block;margin-top:5px}
.sec .sb.qas{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 36px;padding-top:20px!important;padding-bottom:22px!important}.qa{display:grid;grid-template-columns:18px minmax(0,1fr);gap:10px}.qa .mono{color:var(--signal);font-size:12px;line-height:20px}.qa b{font-size:13.5px;line-height:20px;font-weight:500;color:var(--muted)}.qa .big{margin:2px 0 6px}
.zt tr.buyr td{background:var(--sunken)}
.ask{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin-top:14px;padding:14px 16px;border:1px solid var(--strong);border-radius:8px}.ask .grow{flex:1 1 320px}.ask b{font-weight:600}
.rvq{display:grid;grid-template-columns:18px minmax(0,1fr) auto;gap:4px 12px;align-items:center;padding:10px 0;border-bottom:1px solid var(--border);font-size:13.5px;line-height:20px}.rvq:last-child{border-bottom:0}.rvq b{font-weight:500}
.fold-big{width:26px;height:26px;color:var(--signal)}
.cgridx{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.ftile{font:inherit;color:var(--ink);text-align:left;text-decoration:none;border:1px solid var(--border);border-radius:8px;background:var(--raised);padding:14px 16px;display:flex;gap:12px;align-items:flex-start;cursor:pointer;min-width:0}.ftile:hover{border-color:var(--signal);background:var(--stint);text-decoration:none;color:var(--ink)}.ftile.drop,.dr.drop{border-color:var(--signal);background:var(--stint)}.ftile b{display:block;font-size:14px;line-height:20px;font-weight:600}.ftile .cap{display:block}
.dr{display:grid;grid-template-columns:minmax(0,1fr) 230px 120px;gap:14px;align-items:center;padding:11px 10px;border-bottom:1px solid var(--border);font-size:13.5px;color:var(--ink);text-decoration:none;width:100%;box-sizing:border-box}.dr.h{font-size:12px;font-weight:500;color:var(--muted);background:var(--sunken);padding:8px 10px}a.dr:hover,button.dr:hover{background:var(--stint);text-decoration:none;color:var(--ink)}button.dr{font:inherit;font-size:13.5px;text-align:left;background:none;border-width:0 0 1px;cursor:pointer}.dr .n{display:flex;gap:10px;align-items:center;min-width:0}.dr .n b{font-weight:500;overflow-wrap:anywhere}.dr.st .n b{font-weight:600}
.stico{display:grid;place-items:center;width:30px;height:30px;border-radius:6px;background:var(--signal);color:#fff;flex:none}
.shd{display:flex;flex-wrap:wrap;align-items:center;gap:10px}
.treeb{display:flex;align-items:center;gap:8px;width:100%;font:inherit;font-size:13.5px;text-align:left;background:none;border:0;border-radius:6px;padding:8px 10px;cursor:pointer;color:var(--ink);text-decoration:none;box-sizing:border-box}.treeb:hover{background:var(--sunken);text-decoration:none;color:var(--ink)}.treeb.on{background:var(--swash);font-weight:600}.treeb.drop{box-shadow:inset 0 0 0 1px var(--signal)}
@media (min-width:821px){.aia.wb{min-width:1040px!important;width:auto!important}}
@media (min-width:821px) and (max-width:1340px){.aia.wb .top .meter{display:none}}
@media (min-width:821px){.leadx:checked~.split{grid-template-columns:minmax(0,1fr)!important}}
@media (max-width:820px){
.sec .sb.qas{grid-template-columns:minmax(0,1fr)}.rvq{grid-template-columns:18px minmax(0,1fr)}.rvq>span:last-child{grid-column:2}
.aia,.aia.wb,.aia .main{min-width:0!important;width:auto!important}.aia .asb{display:none}.aia.wb,.aia.cl{display:block!important;padding-left:0!important}.main{margin-left:0!important}
.split{display:flex!important;flex-direction:column}.top{flex-wrap:wrap;height:auto!important;padding:10px 14px!important;gap:8px}.top .meter{display:none}
.snav{display:flex!important;overflow-x:auto}.snav .sts{display:flex}.snav .phz{flex:none}.snav .sg{min-width:112px!important;flex:none}.ahd{flex-wrap:wrap;height:auto!important;padding:10px 14px!important}.abody{padding:12px!important}.zstate{padding:8px 14px}
.zgrid2,.zgrid3,.zcols,.zcols2,.zcols3,.drvx{grid-template-columns:minmax(0,1fr)!important}.pairb{grid-template-columns:1fr}.zrow{grid-template-columns:1fr}
.sec .sb{overflow-x:auto}.sec .zt{min-width:620px}.sec .sh{flex-wrap:wrap;height:auto}.dr{grid-template-columns:minmax(0,1fr)}.dr.h{display:none}.oop{padding:28px 20px;margin:12px}.zseq{flex-wrap:wrap}.content{padding-left:14px!important;padding-right:14px!important}.leadopen{display:none!important}
}
'''
STEPS=[('Zadani','Zadání','Brief'),('Data','Data','Data'),('Reserse','Rešerše','Research'),('Predpoklady','Předpoklady','Assumptions'),('Model','Model','Model'),('Vysledky','Výsledky','Results'),('Sociomapa','Sociomapa','Sociomap'),('Osnova','Osnova zprávy','Report outline'),('Zprava','Zpráva','Report')]
PH=[(('Zadání','Brief'),1),(('Výzkum','Research'),2),(('Analýza','Analysis'),4),(('Návrh','Design'),1),(('Psaní','Writing'),1)]
def rail():
    return f'''<nav class="asb" aria-label="{T('Hlavní navigace','Main navigation')}">{BRAND.replace('href="#"','href="'+fn('Prehled')+'"')}
<ul class="as-nav"><li><a href="{fn('Prehled')}" class="on"><span class="as-tile blue">{KICON}</span><span class="as-l">{T('Klienti','Clients')}</span></a></li></ul><div class="as-gap"></div>
<div class="as-foot"><span class="as-av" aria-hidden="true">JM</span><span class="as-l" style="min-width: 0; flex: 1"><b>Jana Malá</b></span></div></nav>'''
def lang(name):
    o=name+('En' if L=='cs' else '')+'.dc.html'
    a,b='<b>CZ</b>','<b>EN</b>'
    return f'<span class="lang" aria-label="{T("Jazyk","Language")}">'+(a+f'<a href="{o}" lang="en">EN</a>' if L=='cs' else f'<a href="{o}" lang="cs">CZ</a>'+b)+'</span>'
def track(cur):
    out='';i=0;ci=[s[0] for s in STEPS].index(cur)
    for (pn,n) in PH:
        a=''
        for s in STEPS[i:i+n]:
            k=STEPS.index(s);st=('done','ph ph-check',T('Hotovo','Done')) if k<ci else ('youq','ph ph-pause',T('Čeká na vás','Waiting for you')) if k==ci else ('dash','',T('Nezačato','Not started'))
            c='t-done' if k<ci else 't-you on' if k==ci else 't-none'
            a+=f'<a class="sg {c}" href="{fn(s[0])}"{" aria-current=\"step\"" if k==ci else ""}><span class="nm">{T(s[1],s[2])}</span><span class="sw"><span class="stg sm {st[0]}" aria-hidden="true">'+(f'<i class="{st[1]}"></i>' if st[1] else '')+f'</span>{st[2]}</span></a>'
        out+=f'<div class="phz"><div class="phl">{T(*pn)}</div><div class="sts">{a}</div></div>';i+=n
    return f'<nav class="snav" aria-label="{T("Kroky studie","Study steps")}" style="grid-template-columns: 1.1fr 2fr 4fr 1.1fr 1.1fr">{out}</nav>'
# One conversation for the whole study: what was said in earlier steps, this step's messages, then the live ones.
SAID=[('Zadani','Přidal jsem otázku na stavební firmy.','I added the question on contractors.'),('Cile','Velká ztráta je pro klienta horší než zpoždění.','For the client a big loss is worse than a delay.'),('Data','Cena Hanshinu: počítáme s celým rozsahem.','Hanshin price: we use the whole range.'),('Reserse','Druhý dodavatel čeká na schválení v Zadání.','A second supplier waits for approval in the brief.'),('Predpoklady','Povolenka od 80 EUR/t, důvod je zapsaný.','Allowance from EUR 80/t, reason recorded.'),('Model','Výpočet proběhl 5. 11. 2026.','The calculation ran on 5 November 2026.'),('Vysledky','Odrzyca a Kamenec porovnané zvlášť.','Odrzyca and Kamenec compared on their own.'),('Sociomapa','Vyzkoušené pořadí, kdyby šlo hlavně o včasný start.','Tried the order with an on-time start first.'),('Osnova','Bod 9.4 je váš úsudek.','Point 9.4 is your judgement.')]
def lead(msgs,seen,name):
    I=lambda h,x,on=False:f'<sc-if value="{{{{{h}}}}}" hint-placeholder-val="{{{{ {"true" if on else "false"} }}}}">{x}</sc-if>'
    nm={'Cile':T('Cíle a priority','Goals and priorities')};nm.update({k:T(a,b) for k,a,b in STEPS})
    ks=[k for k,_,_ in SAID];pr=SAID[:ks.index(name)] if name in ks else SAID;m=''
    if pr: m+=f'<details class="cv-prev"><summary>{T("Dřív ve studii","Earlier in this study")}</summary><ul>'+''.join(f'<li><a href="{fn(k)}">{nm[k]}</a><span>{T(a,b)}</span></li>' for k,a,b in pr)+f'</ul><p><b>{T("Vaše pokyny pro tuhle studii","Your instructions for this study")}</b>{T("Částky v mil. EUR. Zpráva je pro představenstvo. Jméno klienta nepatří do veřejného hledání.","Amounts in EUR M. The report is for the board. The client’s name stays out of public searches.")}</p></details>'
    rp=lambda x:f'<div class="reply"><span class="lav" aria-hidden="true"></span><div class="body">{x}</div></div>'
    for k,x in msgs: m+=f'<div class="me">{x}</div>' if k=='me' else rp(f'<p>{x}</p>')
    live=f'<sc-for list="{{{{msgs}}}}" as="m" hint-placeholder-count="0"><div class="me">{{{{m.u}}}}</div>'+I('m.busy',rp('<p class="cv-w" role="status">{{m.w}}</p>'))+I('m.done',rp('<p>{{m.a}}</p>'+I('m.has',f'<div class="cv-ch"><sc-for list="{{{{m.ch}}}}" as="c" hint-placeholder-count="1"><button type="button" class="{{{{m.cc}}}}" onClick="{{{{c.go}}}}"><span>{{{{c.t}}}}</span></button></sc-for>'+I('m.can','<button type="button" class="cv-un" onClick="{{m.undo}}">{{m.ul}}</button>')+'</div>')))+'</sc-for>'
    return f'''<aside class="lead cfz" aria-label="AIVyzkumnik"><div class="cfh"><span class="cfava" aria-hidden="true"><span class="cfmk"></span></span><div class="grow"><b style="font-size: 15px">AIVyzkumnik</b><div class="cfst">{{{{stat}}}}</div></div><label for="leadx" class="cfib" title="{T('Skrýt konverzaci','Hide the conversation')}"><i class="ph ph-sidebar-simple"></i></label></div>
<div class="conv"><div class="cv" aria-live="polite">{m}{live}</div></div>
<div class="cfdock"><div class="cfcomp"><div class="cv-see"><i class="ph ph-eye s"></i><span>{{{{sees}}}}</span></div><label class="sr" for="cfin">{T('Zpráva pro AIVyzkumnika','Message to AIVyzkumnik')}</label><textarea id="cfin" rows="3" value="{{{{draft}}}}" onChange="{{{{typed}}}}" onKeyDown="{{{{key}}}}" placeholder="{T('Napište, co s tím…','Say what to do with it…')}"></textarea><div class="cfrow"><button class="cfatt" type="button" aria-label="{T('Přiložit soubor','Attach a file')}"><i class="ph ph-upload-simple"></i></button><span class="grow"></span><button class="cfgo" type="button" disabled="{{{{busy}}}}" aria-label="{T('Odeslat','Send')}" onClick="{{{{send}}}}"><i class="ph ph-paper-plane-right"></i></button></div></div></div></aside>'''
def sec(n,title,cap,body,cls=''):
    return f'<section class="sec {cls}"><div class="sh"><span class="no mono" style="font-size: 12px; color: var(--signal)">{n}</span><h2>{title}</h2><span class="grow"></span><span class="cap">{cap}</span></div><div class="sb">{body}</div></section>'
def table(head,rows,w=None):
    h=''.join(f'<th{" style=\"width: "+w[i]+"\"" if w and w[i] else ""}>{x}</th>' for i,x in enumerate(head))
    b=''
    for r in rows:
        c='';kl=''
        if isinstance(r,dict): kl=r['c'];r=r['r']
        for x in r: c+= f'<td class="num">{x[1:]}</td>' if isinstance(x,str) and x.startswith('#') else f'<td>{x}</td>'
        b+=f'<tr{" class=\""+kl+"\"" if kl else ""}>{c}</tr>'
    return f'<div class="scroll"><table class="zt"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
ok=lambda s:f'<span class="st" style="font-size: 12.5px; display: inline-flex; gap: 6px; align-items: center"><span class="stg sm done" aria-hidden="true"><i class="ph ph-check"></i></span>{s}</span>'
def page(name,title,inner,js,cls='wb',extra=''):
    if not js: js="class Component extends DCLogic {\nrenderVals() { return { theme: 'light' }; }\n}"
    css=CSS+EXTRA+__import__('cmp').CSS
    return f'''<!doctype html>
<html lang="{L}">
<head>
<meta charset="utf-8">
<title>{title}</title>
<script src="./support.js"></script>
<link rel="stylesheet" href="assets/aia-core.css"><link rel="stylesheet" href="assets/{'aia-client.css' if cls=='cl' else 'aia-study.css'}">
</head>
<body>
<x-dc>
<helmet>
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&amp;family=IBM+Plex+Mono:wght@400;500&amp;family=Source+Serif+4:wght@600&amp;display=swap" rel="stylesheet">
<style>
{css}
</style>
</helmet>
<div class="aia {cls if cls!='doc' else ''}" data-theme="light"{' data-area="klienti" style="position: relative"' if cls=='cl' else ' data-phase="navrh"'}>
{rail() if cls!='doc' else ''}
{inner}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{{"$preview":{{"width":1440,"height":@H@}}}}'>
{js}
</script>
</body>
</html>
'''
def study(name,step,title,actions,body,msgs,seen,js='',sub='',note='',leadon=False,raw=False,pill=''):
    inner=f'''<div class="main"><input type="checkbox" id="leadx" class="leadx"{'' if leadon else ' checked=""'} aria-label="{T('Skrýt panel AIVyzkumnika','Hide the AIVyzkumnik panel')}">
<header class="top"><span class="cl" aria-hidden="true">CV</span><div><div class="crumb">{T('Klienti','Clients')} / ChemVitro a.s. {T('(smyšlený)','(fictional)')}</div><div class="ttl">{T('Vlastní závod na VTX-40','Our own VTX-40 plant')}</div></div><span class="grow"></span><span class="meter"><i class="ph ph-wallet"></i>{T('Rozpočet studie','Study budget')}<span class="bar"><i style="width: 4%"></i></span>{T('2,18 / 50,00 USD','USD 2.18 / 50.00')}</span>{lang(name)}</header>{track(step)}{sub}{note}
<div class="split">{lead(msgs,seen,name)}
<main class="art" aria-label="{title}"><div class="ahd"><label for="leadx" class="btn quiet sm leadopen"><i class="ph ph-sidebar-simple s"></i>AIVyzkumnik</label><h1>{title}</h1>{pill or '<span class="saved"><i class="ph ph-check s"></i>'+T('Uloženo','Saved')+'</span>'}<span class="grow"></span>{actions}</div>
{body if raw else '<div class="abody">'+body+'</div>'}</main></div>{__import__('cmp').panel(name,step)}</div>'''
    return page(name,'AIA: '+title,inner,js)
def nxt(to,label): return f'<a class="btn primary sm" href="{fn(to)}">{label}<i class="ph ph-caret-right s"></i></a>'
