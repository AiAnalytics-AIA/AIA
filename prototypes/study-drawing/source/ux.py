# The shared layout of every step: what this step says and what waits (ov), its parts (tabs), a work area with detail beside it (md, tb, dt).
import json,re
from shell import *
J=lambda x:json.dumps(x,ensure_ascii=False)
IF=lambda h,x,on=False:f'<sc-if value="{{{{{h}}}}}" hint-placeholder-val="{{{{ {"true" if on else "false"} }}}}">{x}</sc-if>'
B=lambda x:f'<b>{x}</b>'
CAP=lambda x:f'<span class="cap u-c">{x}</span>'
def ov(big,sub,todo=(),side='',lab=None):
    """todo: (label, click hole, done hole or None, text when done)"""
    t=''
    for a,go,dn,dt_ in todo:
        x=f'<button type="button" class="u-do" onClick="{{{{{go}}}}}"><span class="stg sm youq" aria-hidden="true"><i class="ph ph-pause"></i></span><span>{a}</span><i class="ph ph-caret-right s"></i></button>'
        t+=x if not dn else IF('no_'+dn,x,True)+IF(dn,f'<span class="u-do fin"><span class="stg sm done" aria-hidden="true"><i class="ph ph-check"></i></span><span>{dt_}</span></span>')
    r=side or (f'<div class="u-todo"><span class="u-h">{lab or T("Čeká na vás","Waiting for you")}</span>{t}</div>' if t else '')
    return f'<section class="u-ov{"" if r else " one"}"><div><p class="u-big">{big}</p><p class="u-sub">{sub}</p></div>{r}</section>'
def tabs(items):
    items=[(*x,None)[:5] for x in items]
    """items: (key, label, note, hole that is true while something waits, or None)"""
    return f'<div class="u-tabs" role="group" aria-label="{T("Části kroku","Parts of this step")}">'+''.join((lambda x:IF(sh,x) if sh else x)(f'<button type="button" class="{{{{t_{k}.c}}}}" aria-pressed="{{{{t_{k}.a}}}}" onClick="{{{{t_{k}.go}}}}"><span class="u-tl">{a}{IF(w,"<i class=\"u-dot\"></i>",True) if w else ""}</span><span class="u-tn">{n}</span></button>') for k,a,n,w,sh in items)+'</div>'
part=lambda k,x,on=False:IF(f't_{k}.on',f'<div class="u-part">{x}</div>',on)
box=lambda x,cls='':f'<section class="u-box {cls}">{x}</section>'
hd=lambda t,c='':f'<div class="u-hd"><h2>{t}</h2>{f"<span class=\"cap\">{c}</span>" if c else ""}</div>'
md=lambda left,right,cls='':f'<div class="u-md {cls}"><div class="u-l">{left}</div><aside class="u-dts" aria-live="polite">{right}</aside></div>'
kv=lambda rows:'<dl class="u-kv">'+''.join(f'<div><dt>{a}</dt><dd>{b}</dd></div>' for a,b in rows)+'</dl>'
def dt(g,k,over,title,body,on=False): return IF(f'{g}_{k}.on',f'<article class="u-dt"><span class="u-over">{over}</span><h3>{title}</h3>{body}</article>',on)
def tb(head,rows,w=None):
    """rows: ('g',text,note) heading; (group,key,[cells],cls) opens its detail; (None,None,[cells],cls) plain. A cell starting # is a number."""
    n=len(head);h=''.join(f'<th{" style=\"width: "+w[i]+"\"" if w and w[i] else ""}>{x}</th>' for i,x in enumerate(head));b=''
    for r in rows:
        if r[0]=='g' and len(r)==3: b+=f'<tr class="u-g"><td colspan="{n}"><b>{r[1]}</b> <span class="cap">{r[2]}</span></td></tr>';continue
        g,k,cs,cl=r;c=''
        for i,x in enumerate(cs):
            q=x.startswith('#');x=x[1:] if q else x
            if g and i==0: x=f'<button type="button" class="u-b">{x}</button>'
            c+=f'<td{" class=\"num\"" if q else ""}>{x}</td>'
        b+=f'<tr class="u-r {cl} {{{{{g}_{k}.c}}}}" onClick="{{{{{g}_{k}.go}}}}">{c}</tr>' if g else f'<tr class="{cl}">{c}</tr>'
    return f'<div class="scroll"><table class="zt u-t"><thead><tr>{h}</tr></thead><tbody>{b}</tbody></table></div>'
def rl(lo,mid,hi,l,m,h):
    p=50 if hi==lo else (mid-lo)/(hi-lo)*100
    return f'<span class="u-rl"><i style="left: {p:.0f}%"></i></span><span class="u-rv"><span>{l}</span><b style="left: {min(74,max(26,p)):.0f}%{"; left: auto; right: 0; transform: none" if m==h else ""}">{m}</b><span>{"" if m==h else h}</span></span>'
def TN(c,u,w,a,to=(None,None,None),fx=None,un=None,ch=()):
    """one turn of the conversation: what is selected, the message, what the assistant does, its answer, where the page goes, the change, its undo, links to the changed places"""
    return dict(c=c,u=u,w=w,a=a,to=list(to),fx=fx or {},un=un,ch=[dict(t=x[0],to=list(x[1:]) or list(to)) for x in ch])
CH=lambda f,new,old='':IF('no_'+f,old,True)+IF(f,f'<span class="u-ch">{new}</span>'+(f' <s class="u-was">{old}</s>' if old else ''))
NEWT=lambda:f'<span class="u-nw">{T("nové","new")}</span>'
nb=lambda o:json.loads(re.sub(r'(\d) (?=\d{3}(?!\d)|%)','\\1\u00a0',J(o)))
# The line between fixed and AI work. c = a fixed method or model calculated it, a = AIVyzkumnik made it, p = a person decided or supplied it.
MK=lambda k:f'<i class="u-mk {k}" aria-hidden="true"></i>'
def line(c,a,p):
    return '<div class="u-line">'+''.join(f'<div><b>{MK(k)}{t}</b><span>{x}</span></div>' for k,t,x in [('c',T('Počítá pevná metoda','Calculated by a fixed method'),c),('a',T('Připravuje AIVyzkumnik','Prepared by AIVyzkumnik'),a),('p',T('Rozhodujete vy','You decide'),p)])+'</div>'
def org(k,label,steps=(),src=(),foot=''):
    """where a piece comes from; opens to its sources and the steps that made it"""
    if not steps and not src: return f'<span class="u-org flat">{MK(k)}{label}</span>'
    h=T('Jak to vzniklo','How it was made') if k!='c' else T('Jak se to počítá','How it is calculated')
    return f'<details class="u-org {k}"><summary>{MK(k)}<span>{label}</span></summary><div>'+(f'<b>{T("Z čeho","From what")}</b><ul>'+''.join(f'<li>{x}</li>' for x in src)+'</ul>' if src else '')+(f'<b>{h}</b><ol>'+''.join(f'<li>{x}</li>' for x in steps)+'</ol>' if steps else '')+(f'<p>{foot}</p>' if foot else '')+'</div></details>'
def logic(ts,groups,st='',vals='',first=None,turns=(),lab=None,grp=None,here=''):
    lab=lab or {};grp=grp or {}
    return f'''class Component extends DCLogic {{
  constructor(p) {{ super(p); this.turns = {J(nb(list(turns)))}; this.state = {{ tab: {J(first or (ts[0] if ts else ''))}, sel: {J({g:k[0] for g,k in groups.items()})}, n: 0, log: [], off: {{}}, busy: false, draft: this.turns.length ? this.turns[0].u : '', pick: false{', '+st if st else ''} }}; }}
  renderVals() {{
    const s = this.state, v = {{ theme: 'light' }}, set = (x) => () => this.setState(x), T = this.turns;
    const go = (tab, g, k) => () => this.setState({{ pick: true, tab: tab || this.state.tab, sel: g ? {{ ...this.state.sel, [g]: k }} : this.state.sel }});
    const flag = (n, on) => {{ v[n] = !!on; v['no_' + n] = !on; }};
    {J(ts)}.forEach((t) => {{ const on = s.tab === t; v['t_' + t] = {{ on, a: on ? 'true' : 'false', c: 'u-tab' + (on ? ' on' : ''), go: go(t) }}; }});
    Object.entries({J(groups)}).forEach(([g, ks]) => ks.forEach((k) => {{ const on = s.sel[g] === k; v[g + '_' + k] = {{ on, c: on ? 'on' : 'off', a: on ? 'true' : 'false', go: go(null, g, k) }}; }}));
    const L = {J(lab)}, G = {J(grp)}, g0 = G[s.tab] || G['*'], me = T[s.n], seen = s.pick || !me ? (g0 && (L[g0] || {{}})[s.sel[g0]]) : me.c;
    v.sees = {J(T('Vidí: ','Sees: ')+here)} + (seen ? ', ' + seen : ''); v.busy = s.busy; v.draft = s.draft;
    v.stat = s.busy ? {J(T('Pracuje','Working'))} : {J(T('Připraven','Ready'))}; v.typed = (e) => this.setState({{ draft: e.target.value }});
    v.send = () => {{
      const u = String(this.state.draft || '').trim(); if (!u || this.state.busy) return;
      const i = this.state.n, t = T[i], hit = t && u === t.u;
      this.setState({{ log: [...this.state.log, hit ? {{ i, u }} : {{ i: -1, u }}], busy: true, draft: '' }});
      setTimeout(() => this.setState(hit ? {{ ...t.fx, busy: false, pick: false, n: i + 1, draft: T[i + 1] ? T[i + 1].u : '', tab: t.to[0] || this.state.tab, sel: t.to[1] ? {{ ...this.state.sel, [t.to[1]]: t.to[2] }} : this.state.sel }} : {{ busy: false, draft: t ? t.u : '' }}), 1100);
    }};
    v.key = (e) => {{ if (e.key === 'Enter' && !e.shiftKey) {{ e.preventDefault(); v.send(); }} }};
    v.msgs = s.log.map((m, x) => {{
      const t = T[m.i], busy = s.busy && x === s.log.length - 1, off = !!s.off[m.i];
      if (!t) return {{ u: m.u, busy, done: !busy, w: {J(T('Čtu zprávu…','Reading the message…'))}, a: {J(T('Tohle je kresba, odpovídám v ní jen na připravené zprávy. Další je předepsaná dole.','This is a drawing, so I only answer the prepared messages. The next one is already typed below.'))}, has: false, ch: [] }};
      return {{ u: m.u, busy, done: !busy, w: t.w, a: t.a, has: t.ch.length > 0, cc: 'cv-to' + (off ? ' off' : ''), ch: t.ch.map((c) => ({{ t: c.t, go: go(...c.to) }})), can: !!t.un,
        ul: off ? {J(T('Znovu použít','Apply again'))} : {J(T('Vrátit změnu','Undo the change'))}, undo: () => this.setState({{ ...(off ? t.fx : t.un), off: {{ ...s.off, [m.i]: !off }} }}) }};
    }});
    {vals}
    return v;
  }}
}}'''
CSS='''
.split{min-height:720px;grid-template-columns:340px minmax(0,1fr)}.abody{gap:0;padding-top:18px;container-type:inline-size}
.u-ovp{container-type:inline-size}.u-c{display:block}.u-h{font-size:12.5px;font-weight:600;color:var(--muted)}
.u-ov{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,360px);gap:20px 40px;align-items:start;padding:4px 0 22px}.u-ov.one{grid-template-columns:minmax(0,1fr)}
p.u-big{font:600 27px/34px var(--serif);margin:0;max-width:40ch;text-wrap:balance}.u-ov.one .u-big{max-width:44ch}p.u-sub{font-size:14.5px;line-height:22px;color:var(--muted);margin:8px 0 0;max-width:68ch}
.u-todo{display:flex;flex-direction:column;gap:6px}.u-do{font:inherit;font-size:13.5px;line-height:19px;display:grid;grid-template-columns:16px minmax(0,1fr) 14px;gap:10px;align-items:center;text-align:left;width:100%;box-sizing:border-box;min-height:44px;padding:9px 12px;border:1px solid var(--you);border-radius:8px;background:var(--youwash);color:var(--ink);font-weight:500;cursor:pointer}.u-do:hover{border-color:var(--youink)}.u-do:active{transform:scale(.99)}.u-do.fin{background:none;border-color:var(--border);color:var(--muted);font-weight:400;cursor:default}.u-do:focus-visible,.u-tab:focus-visible,.u-b:focus-visible,.u-q:focus-visible,.u-n:focus-visible{outline:2px solid var(--signal);outline-offset:2px}
.u-tabs{display:flex;gap:4px;border-bottom:1px solid var(--strong);overflow-x:auto;scrollbar-width:none}.u-tab{font:inherit;text-align:left;border:0;background:none;cursor:pointer;padding:9px 20px 10px 12px;border-radius:8px 8px 0 0;color:var(--ink);box-shadow:inset 0 0 0 transparent;flex:none}.u-tab:hover{background:var(--sunken)}.u-tab.on{box-shadow:inset 0 -3px 0 var(--signal);background:var(--raised)}.u-tl{display:flex;gap:7px;align-items:center;font-size:14.5px;line-height:20px;font-weight:500}.u-tab.on .u-tl{font-weight:600}.u-tn{display:block;font-size:12.5px;line-height:17px;color:var(--muted)}.u-dot{width:8px;height:8px;border-radius:50%;background:var(--you)}
.u-part{padding-top:18px;display:flex;flex-direction:column;gap:18px}.u-box{background:var(--raised);border:1px solid var(--border);border-radius:8px;padding:16px 18px}.u-hd{display:flex;flex-wrap:wrap;gap:2px 14px;align-items:baseline;margin-bottom:10px}.u-hd h2{font-size:15px;line-height:21px;font-weight:600;margin:0}
.u-md{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:20px;align-items:start}.u-md.nav{grid-template-columns:280px minmax(0,1fr)}.u-md.wide{grid-template-columns:minmax(0,1fr) 340px}.u-l{min-width:0;display:flex;flex-direction:column;gap:18px}.u-dts{position:sticky;top:14px;min-width:0;display:flex;flex-direction:column;gap:14px}
.u-dt{background:var(--raised);border:1px solid var(--border);border-top:3px solid var(--signal);border-radius:8px;padding:14px 18px 18px;animation:udt .18s ease-out}@keyframes udt{from{opacity:0;transform:translateX(6px)}}@media (prefers-reduced-motion:reduce){.u-dt{animation:none}.u-do:active{transform:none}}
.u-over{font-size:12.5px;color:var(--muted)}.u-dt h3{font-size:17px;line-height:23px;font-weight:600;margin:2px 0 10px}.u-dt p{font-size:13.5px;line-height:20px;margin:0 0 10px}.u-dt .row{display:flex;flex-wrap:wrap;gap:8px 16px;margin-top:14px;align-items:center}
.u-kv{margin:0}.u-kv>div{display:grid;grid-template-columns:104px minmax(0,1fr);gap:12px;padding:8px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:19px}.u-kv dt{color:var(--muted)}.u-kv dd{margin:0;overflow-wrap:anywhere}
.zt.u-t tr.u-g td{padding-top:20px;padding-bottom:7px;border-bottom:1px solid var(--strong);font-size:13.5px;background:none}.zt.u-t tbody tr.u-g:first-child td{padding-top:10px}.zt.u-t tr.u-g .cap{display:inline;margin-left:6px}
.zt.u-t tr.u-r{cursor:pointer}.zt.u-t tr.u-r:hover td{background:var(--surface)}.zt.u-t tr.u-r.on td{background:var(--swash)}.zt.u-t tr.u-r.on td:first-child{box-shadow:inset 3px 0 0 var(--signal)}.zt.u-t tr.dim td{color:var(--muted)}.u-b{font:inherit;font-weight:500;color:inherit;border:0;background:none;padding:0;text-align:left;cursor:pointer}.u-b b{font-weight:600}
.u-rl{position:relative;display:block;height:6px;border-radius:3px;background:var(--swash);box-shadow:inset 0 0 0 1px #0f657733;margin:5px 0 4px;min-width:120px}.u-rl i{position:absolute;top:-3px;width:3px;height:12px;margin-left:-1px;border-radius:2px;background:var(--signal)}.u-rv{position:relative;display:flex;justify-content:space-between;gap:8px;font-size:12px;line-height:16px;color:var(--muted);font-variant-numeric:tabular-nums}.u-rv b{position:absolute;transform:translateX(-50%);color:var(--ink);font-weight:600}
.u-st{display:flex;gap:2px;height:14px}.u-st i{display:block;border-radius:2px}.g0{background:#0f6577}.g1,.barw i.g1{background:#6f93dd}.g2,.barw i.g2{background:#d29a2c}.u-lg{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:12.5px;color:var(--muted)}.u-lg i{display:inline-block;width:12px;height:10px;border-radius:2px;margin-right:6px}
.u-sc{display:grid;grid-template-columns:44px minmax(90px,1fr);gap:10px;align-items:center}.u-sc b{font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}
.u-qs{display:flex;flex-direction:column;gap:2px}.u-q{font:inherit;font-size:14px;line-height:20px;text-align:left;display:grid;grid-template-columns:18px minmax(0,1fr);gap:2px 10px;padding:10px 12px;border:0;border-radius:8px;background:none;cursor:pointer;color:var(--ink);min-height:44px;align-items:start}.u-q:hover{background:var(--sunken)}.u-q.on{background:var(--swash);box-shadow:inset 3px 0 0 var(--signal);font-weight:600}.u-q .cap{grid-column:2;font-weight:400;display:block}.u-q .stg{margin-top:2px}.u-qh{font-size:12.5px;font-weight:600;color:var(--muted);padding:14px 12px 4px}
p.u-ans{font:600 21px/28px var(--serif);margin:2px 0 10px;max-width:46ch}.u-f{display:grid;grid-template-columns:minmax(0,1fr) 210px;gap:6px 24px;padding:14px 0;border-top:1px solid var(--border)}.u-f p{margin:0;font-size:14.5px;line-height:21px}.u-f .src{font-size:13px;line-height:19px}.u-f .to{font-size:13.5px;line-height:19px;color:var(--muted);margin-top:4px}
.u-flow{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 34px}.u-col{position:relative;display:flex;flex-direction:column;gap:8px}.u-col+.u-col::before{content:"";position:absolute;left:-23px;top:50%;width:9px;height:9px;border-top:2px solid var(--signal);border-right:2px solid var(--signal);transform:rotate(45deg)}.u-col>.u-h{margin-bottom:2px}.u-n{font:inherit;text-align:left;border:1px solid var(--border);border-radius:8px;background:var(--raised);padding:10px 12px;cursor:pointer;color:var(--ink);font-size:14px;line-height:19px;min-height:58px}.u-n:hover{border-color:var(--strong)}.u-n.on{border-color:var(--signal);background:var(--swash);box-shadow:inset 0 0 0 1px var(--signal)}.u-n b{display:block;font-weight:600}
.u-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border-top:1px solid var(--strong);border-bottom:1px solid var(--border);margin-bottom:18px}.u-facts>div{padding:10px 16px 12px 0}.u-facts b{display:block;font-size:16px;line-height:22px;font-weight:600}
.u-two{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:18px;align-items:start}
.u-wt>div{padding:7px 0}.u-wt .l{display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:5px}
.u-turn{position:relative;height:64px;margin:6px 0 14px}.u-turn .bar{position:absolute;left:0;right:0;top:24px;height:12px;border-radius:6px;background:linear-gradient(90deg,#d9dde1 0 8%,#eef0f2 8% 62%,#a9cbd3 62%);}.u-turn span{position:absolute;font-size:12.5px;line-height:16px;white-space:nowrap}.u-turn .m{top:18px;width:3px;height:24px;border-radius:2px;background:var(--ink)}
.u-pin circle{transition:r .15s}.u-pin.on circle{stroke:#0f1215;stroke-width:5;r:9px}.u-pin{cursor:pointer}
.u-ed{display:grid;grid-template-columns:minmax(0,1fr) 310px;align-items:start;border-top:1px solid var(--border)}.u-ed .oo{border-top:0;border-right:1px solid var(--border)}.u-ed .oop{padding:40px 44px;margin:18px auto;width:calc(100% - 36px);box-sizing:border-box}.u-ed .u-side{padding:0 18px 20px;position:sticky;top:0}.oop .ln{cursor:pointer}.oop .ln.on{background:#cfe4ea;box-shadow:inset 0 -2px 0 #0f6577}
.u-rvq{padding:12px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:19px}.u-rvq b{font-weight:600}.u-rvq .row{display:flex;gap:6px;margin-top:8px}
@container (max-width:800px){.u-md,.u-md.wide,.u-md.nav{grid-template-columns:minmax(0,1fr)}.u-md:not(.nav)>.u-dts{order:-1;position:static}.u-dts{position:static}.u-ov{grid-template-columns:minmax(0,1fr)}.u-two{grid-template-columns:minmax(0,1fr)}}
@media (max-width:820px){.u-ed{grid-template-columns:minmax(0,1fr)}.u-ed .u-side{position:static;padding:0 12px 20px}.u-ed .oop{padding:28px 18px;margin:10px}p.u-big{font-size:23px;line-height:29px}.u-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.u-flow{grid-template-columns:minmax(0,1fr);gap:20px}.u-col+.u-col::before{display:none}.u-f{grid-template-columns:minmax(0,1fr)}.u-t{min-width:560px}.u-box{padding:14px}.u-ovp{padding:14px!important}}
'''
CSS+='.zt.u-t th{background:none;border-bottom:1px solid var(--border)}.zt.u-t td{padding:10px}.zt.u-t{font-size:13.5px;line-height:19px}.zt.u-t td.num{font-family:inherit;font-size:13.5px;font-variant-numeric:tabular-nums}'
CSS+='.u-out{display:grid;grid-template-columns:186px minmax(0,1fr) 270px;gap:18px;align-items:start}@container (max-width:900px){.u-out{grid-template-columns:210px minmax(0,1fr)}.u-out>.u-dts{grid-column:2;position:static;order:0}}@container (max-width:640px){.u-out{grid-template-columns:minmax(0,1fr)}.u-out>.u-dts{grid-column:1}}'

CSS+='''
.lead.cfz{height:calc(min(100vh,960px) - 176px);min-height:470px}.cfz .conv{display:flex;flex-direction:column-reverse;justify-content:flex-start}.cfz .conv>:first-child{margin-top:0}.cv{display:flex;flex-direction:column;gap:16px;margin-bottom:auto!important}
.cfz .cv .me{max-width:88%;overflow-wrap:anywhere}.cfz .reply .body p{margin:0;font-size:14px;line-height:21px}
.cv-prev{margin-left:-36px;background:var(--well);border:1px solid var(--border);border-radius:8px;font-size:13px;line-height:19px;position:relative}.cv-prev summary{cursor:pointer;padding:9px 12px;font-weight:500}.cv-prev summary:focus-visible,.cv-to:focus-visible,.cv-un:focus-visible{outline:2px solid var(--signal);outline-offset:2px}.cv-prev ul{list-style:none;margin:0;padding:0 12px}.cv-prev li{padding:7px 0;border-top:1px solid var(--border)}.cv-prev li a{display:block;font-weight:500}.cv-prev p{margin:0;padding:9px 12px;border-top:1px solid var(--border);color:var(--muted)}.cv-prev p b{display:block;color:var(--ink);font-weight:600}
.cv-w{color:var(--muted);animation:cvw 1s ease-in-out infinite alternate}@keyframes cvw{from{opacity:.55}to{opacity:1}}
.cv-ch{display:flex;flex-direction:column;align-items:flex-start;gap:2px;border-left:2px solid var(--signal);padding-left:10px}.cv-to,.cv-un{font:inherit;font-size:13px;line-height:18px;text-align:left;border:0;background:none;padding:5px 0;cursor:pointer;color:var(--signal);text-decoration:underline;text-underline-offset:3px;text-decoration-color:#0f657755}.cv-to:hover,.cv-un:hover{text-decoration-color:currentColor}.cv-to.off{color:var(--muted);text-decoration:line-through}.cv-un{color:var(--muted)}
.cv-see{display:flex;gap:7px;align-items:flex-start;font-size:12.5px;line-height:17px;color:var(--muted);padding:6px 8px 2px}.cv-see i{margin-top:2px}.cfz .cfcomp textarea{width:100%;box-sizing:border-box;padding:6px 8px;min-height:66px;max-height:150px;field-sizing:content;font-family:inherit;color:var(--ink)}.cfz .cfcomp:focus-within{box-shadow:0 0 0 2px var(--signal)}.cfz .cfrow{align-items:center}
.u-ch{background:#fff3c9;box-shadow:0 0 0 3px #fff3c9;border-radius:2px;animation:uch 1.4s ease-out}@keyframes uch{from{background:#ffd95a;box-shadow:0 0 0 3px #ffd95a}}.u-was{color:var(--muted);font-weight:400;margin-left:4px}.u-nw{display:inline-block;font-size:12px;line-height:17px;font-weight:600;background:#fff3c9;color:#5c4500;border-radius:4px;padding:0 6px;margin-left:6px}
.u-fit{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 32px}.u-fit>div>b{display:block;font-size:13.5px;font-weight:600;padding-bottom:6px}.u-fit p{margin:0;padding:9px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:19px}.u-fit p b{font-weight:600}
.u-wait{font-size:13.5px;line-height:19px;margin-top:12px;padding:10px 12px;border-radius:8px;background:var(--youwash)}.u-dt .u-wait p{margin:0}
@media (prefers-reduced-motion:reduce){.cv-w,.u-ch{animation:none}}
@media (max-width:820px){.split>.lead.cfz{display:flex!important;order:2;position:sticky;bottom:0;top:auto;height:auto;min-height:0;max-height:78vh;z-index:6;border-right:0;border-top:1px solid var(--strong);align-self:stretch}.cfz .conv{max-height:112px;flex:0 1 auto}.leadx:checked~.split>.lead .conv{max-height:52vh}.cfz .cfava{width:34px;height:34px;overflow:hidden}.cfz .cfava .cfmk{transform:scale(.62)}.cfz .cfcomp textarea{min-height:46px;font-size:16px}.cfz .cfh{padding:6px 14px 2px}.cfz .cfdock{padding:4px 10px 10px}.u-fit{grid-template-columns:minmax(0,1fr)}}
'''

CSS+='''
.u-mk{display:inline-block;width:11px;height:11px;margin-right:7px;flex:none;box-sizing:border-box;vertical-align:-1px}.u-mk.c{background:#0f6577;border-radius:2px}.u-mk.a{border:3px solid #7a4fc4;border-radius:50%}.u-mk.p{background:#d9731a;border-radius:50% 50% 2px 2px}
.u-line{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 28px;padding:12px 0 14px;margin-bottom:18px;border-top:1px solid var(--border);border-bottom:1px solid var(--border);font-size:13px;line-height:19px}.u-line b{display:block;font-weight:600}.u-line span{color:var(--muted);display:block;padding-left:18px}
.u-org{font-size:12.5px;line-height:18px;margin:0 0 12px}.u-org.flat{display:inline-flex;align-items:center;color:var(--muted)}.u-org summary{cursor:pointer;display:flex;align-items:center;width:max-content;max-width:100%;color:var(--ink);min-height:26px;list-style:none}.u-org summary::-webkit-details-marker{display:none}.u-org summary span{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--strong)}.u-org summary:hover span{text-decoration-color:currentColor}.u-org summary:focus-visible{outline:2px solid var(--signal);outline-offset:2px}
.u-org>div{border-left:3px solid #7a4fc4;padding:4px 0 4px 14px;margin:6px 0 4px;font-size:13px;line-height:19px;max-width:76ch}.u-org.c>div{border-color:#0f6577}.u-org.p>div{border-color:#d9731a}.u-org b{font-weight:600}.u-org ul,.u-org ol{margin:3px 0 9px;padding-left:20px}.u-org ul{list-style:disc}.u-org ol{list-style:decimal}.u-org li{padding:1px 0}.u-dt .u-org p,.u-org p{margin:0;color:var(--muted);font-size:13px;line-height:19px}.u-dt>.u-org{margin:14px 0 0;padding-top:10px;border-top:1px solid var(--border)}
@container (max-width:560px){.u-line{grid-template-columns:minmax(0,1fr);gap:8px}}
'''
CSS+='.u-n.hl{border-color:#b58a00;background:#fff3c9}.u-lk{stroke:#0f1215;stroke-width:2.5;stroke-dasharray:6 5}.u-pk{background:#d6e6ff;box-shadow:0 0 0 2px #d6e6ff}'
CSS+='@media (min-width:821px){.u-tabs{flex-wrap:wrap}}'
