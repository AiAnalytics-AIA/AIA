import os
D='/tmp/deck/mock'
STEPS=[('ZADÁNÍ',1,''),('VSTUPY',3,''),('VÝPOČET',1,''),('EVIDENCE',2,'ev'),('PŘEDÁNÍ',2,'')]
NAMES=['Zadání','Data','Rešerše','Předpoklady','Model','Výsledky','Sociomapa','Osnova reportu','Report']
def shell(active, content, side=None, title='Nový závod: kde stavět, nebo dál nakupovat'):
    grp=''.join(f'<div class="grp {c}" style="--n:{n}">{g}</div>' for g,n,c in STEPS)
    st=''
    for i,nm in enumerate(NAMES):
        if i<active: st+=f'<div class="st">{nm}<small>Hotovo</small></div>'
        elif i==active: st+=f'<div class="st on">{nm}<small>Čeká na vás</small></div>'
        else: st+=f'<div class="st todo">{nm}<small>Nezačato</small></div>'
    sidehtml=f'<div class="side">{side}</div>' if side else ''
    return f'''<!doctype html><html lang="cs"><head><meta charset="utf-8"><link rel="stylesheet" href="base.css"></head><body>
<div class="app"><div class="rail"><div class="logo">{'<i></i>'*9}</div><div class="ri on"></div><div class="ri"></div><div class="ri"></div></div>
<div class="main"><div class="top"><div class="av">CV</div><div><div class="crumb">Klienti / ChemVitro (fiktivní klient)</div><div class="ttl">{title}</div></div>
<span class="pill t">Studie</span><span class="pill">Rozhodnutí o investici</span><span class="sp"></span>
<span class="budget">Rozpočet studie <span class="bar"><b style="width:{12+active*8}%"></b></span></span></div>
<div class="steps">{grp}{st}</div>
<div class="body{'' if side else ' full'}"><div class="content" style="position:relative">{content}<span class="ill">ilustrační data</span></div>{sidehtml}</div></div></div></body></html>'''
def w(name,html): open(os.path.join(D,name+'.html'),'w').write(html)

# 1 Zadání
opts=''.join(f'<span class="chip">Lokalita {c}</span>' for c in 'ABCDEFGH')+'<span class="chip" style="border-style:dashed">Dál nakupovat</span>'
z=f'''<div class="h"><h1>Zadání · Rozhodnutí</h1><span class="saved">✓ Uloženo</span><span class="sp"></span><span class="chip ok">✓ Pravidlo zmrazeno</span><span class="btn">Předat do Dat ›</span></div>
<div class="card"><h2><span class="n">01</span>Rozhodnutí</h2><div style="font-size:16px;font-weight:500;margin-bottom:10px">Postavit vlastní závod, a pokud ano, na které z osmi lokalit? Nebo dál nakupovat?</div>
<div class="k" style="margin-bottom:6px">9 variant</div><div style="display:flex;flex-wrap:wrap;gap:6px">{opts}</div></div>
<div class="card"><h2><span class="n">02</span>Pravidlo klienta · jeden cíl, čtyři podmínky</h2>
<table><tr><th style="width:34%">Cíl</th><td>Nejvyšší čistá současná hodnota proti dalšímu nákupu</td></tr>
<tr><th>Podmínka 1</th><td>Lepší než nákup aspoň v 80 % možných budoucností</td></tr>
<tr><th>Podmínka 2</th><td>Návratnost do 7 let</td></tr>
<tr><th>Podmínka 3</th><td>Velká ztráta nejvýš v 10 % budoucností</td></tr>
<tr><th>Podmínka 4</th><td>Dodávky zákazníkům se nezhorší</td></tr></table>
<div style="font-size:12px;color:var(--muted);margin-top:8px">Potvrdil finanční ředitel klienta · zmrazeno před jakýmkoli výpočtem</div></div>
<div class="card"><h2><span class="n">03</span>Připravenost</h2><div style="display:flex;gap:8px;flex-wrap:wrap">
<span class="chip ok">✓ Rozhodnutí</span><span class="chip ok">✓ Varianty</span><span class="chip ok">✓ Omezení</span><span class="chip ok">✓ Pravidlo</span><span class="chip ok">✓ Data k dispozici</span></div></div>'''
zs='''<div class="aihd"><span class="orb"></span>AIVyzkumnik</div>
<div class="msg">Rozdělil jsem zadání na osm částí. Nejdřív to nejdůležitější: <b>má se počítat i s variantou, že ChemVitro dál nakupuje?</b></div>
<div class="msg me">Ano, nákup je devátá varianta.</div>
<div class="msg">Doplnil jsem ji. Navrhuji ještě podmínku „dodávky se nezhorší“. Přijmout?</div>
<div style="display:flex;gap:8px"><span class="btn" style="padding:6px 12px">Přijmout</span><span class="btn g" style="padding:6px 12px">Zamítnout</span></div>
<div style="font-size:12px;color:var(--muted);margin-top:auto">AIVyzkumnik navrhuje, rozhoduje člověk.</div>'''
w('zadani',shell(0,z,zs))

# 2 Rešerše
fnd=[('Slabé místo','„Ceny klíčové suroviny za poslední dva roky výrazně kolísaly…“','Oborová zpráva, uloženo 18. 12.','ok'),
     ('Konkurence','„Dva hlavní konkurenti v regionu oznámili rozšíření kapacit…“','Tisková zpráva, uloženo 18. 12.','ok'),
     ('Páka na zisk','„Vlastní výroba zkracuje dodací lhůty a snižuje skladové zásoby…“','Odborný článek, uloženo 18. 12.','you'),
     ('Veřejné číslo','Sazba daně z příjmů právnických osob: 21 %','Zákon, verze k 1. 1. 2026','ok')]
rows=''.join(f'<tr><td style="width:120px"><span class="chip">{a}</span></td><td>{b}<div style="font-size:11.5px;color:var(--muted);margin-top:2px">🔗 {c}</div></td><td style="width:120px">{"<span class=\'chip ok\'>✓ ověřeno</span>" if s=="ok" else "<span class=\'chip you\'>ke kontrole</span>"}</td></tr>' for a,b,c,s in fnd)
r=f'''<div class="h"><h1>Rešerše · Deep Research</h1><span class="saved">✓ Uloženo</span><span class="sp"></span><span class="btn g">Spustit další kolo</span></div>
<div class="note t">Každý nález je doslovná citace se zdrojem. Rešerše nikdy nedoplní číslo klienta.</div>
<div class="g3">
<div class="card"><div class="k">Slabá místa klienta</div><div style="font-size:26px;font-weight:600">4</div><div style="font-size:12px;color:var(--muted)">kolísání cen, dlouhé dodávky…</div></div>
<div class="card"><div class="k">Řešení a páky na zisk</div><div style="font-size:26px;font-weight:600">6</div><div style="font-size:12px;color:var(--muted)">vlastní výroba, zásoby, smlouvy…</div></div>
<div class="card"><div class="k">Veřejná čísla</div><div style="font-size:26px;font-weight:600">16</div><div style="font-size:12px;color:var(--muted)">daně, kurzy, ceny energií</div></div></div>
<div class="card" style="padding:10px 12px"><table><tr><th>Typ</th><th>Nález (citace) a zdroj</th><th>Kontrola</th></tr>{rows}</table></div>'''
rs='''<div class="aihd"><span class="orb"></span>AIVyzkumnik</div>
<div class="card" style="border-color:#f6c9a8;background:var(--youwash)"><div class="k" style="color:var(--youink)">Schválení běhu</div>
<div style="font-size:14px;font-weight:600;margin:4px 0">Kolo 2: trh, konkurence, ceny energií</div>
<div style="font-size:12.5px">Strop ceny běhu je zobrazen předem a rozpočet se zablokuje.</div>
<div style="display:flex;gap:8px;margin-top:10px"><span class="btn" style="padding:6px 12px">Schválit běh</span><span class="btn g" style="padding:6px 12px">Upravit</span></div></div>
<div class="msg">Našel jsem 3 nové nálezy k cenám energií. Každý má citaci a uloženou stránku. Prosím o kontrolu.</div>
<div style="font-size:12px;color:var(--muted);margin-top:auto">Nálezy jdou do modelů, do 2D mapy, do obsahu studie a do hlavní databáze.</div>'''
w('reserse',shell(2,r,rs))

# 3 Výsledky
data=[('A',41.2,'12,5 až 68,0','0,91','5,8','ok'),('B',35.7,'8,1 až 61,4','0,86','6,3','ok'),('F',22.4,'−6,0 až 49,8','0,72','7,9','f'),
      ('C',15.9,'−11,2 až 41,5','0,66','8,6','f'),('G',8.3,'−18,4 až 33,0','0,58','9,4','f'),('Nákup','0,0','—','—','—','base')]
rows=''
for s,m,iv,p,pb,ok in data:
    v= '<span class="chip ok">✓ splněno</span>' if ok=='ok' else ('<span class="chip f">nesplněno</span>' if ok=='f' else '<span class="chip">srovnání</span>')
    lab='Lokalita '+s if s!='Nákup' else 'Dál nakupovat'
    mm=f'{m:+.1f}'.replace('.',',') if isinstance(m,float) else m
    rows+=f'<tr class="{"best" if s=="A" else ""}"><td><b>{lab}</b>{" <span class=\'chip\' style=\'margin-left:6px\'>doporučeno</span>" if s=="A" else ""}</td><td class="m">{mm}</td><td class="m">{iv}</td><td class="m">{p}</td><td class="m">{pb}</td><td>{v}</td></tr>'
vy=f'''<div class="h"><h1>Výsledky · Rozhodnutí</h1><span class="saved">✓ Uloženo</span><span class="sp"></span><span class="chip ok">✓ Pravidlo splněno: Lokalita A</span><span class="btn g">Sociomapa</span></div>
<div class="note">Čísla označená <span class="mono">odhad</span> zůstávají interní, dokud metodik metodu neschválí.</div>
<div class="card"><h2><span class="n">01</span>Verdikt podle pravidla · 20 000 možných budoucností</h2>
<table><tr><th>Varianta</th><th>Čistá současná hodnota, střed (mil. Kč)</th><th>Rozpětí 90 % budoucností</th><th>Šance porazit nákup</th><th>Návratnost (roky)</th><th>Pravidlo</th></tr>{rows}</table>
<div style="font-size:12px;color:var(--muted);margin-top:8px">Zobrazeno 5 nejlepších lokalit z 8. Verdikt drží při diskontní sazbě 6 %, 8 % i 10 %.</div></div>
<div class="card"><h2><span class="n">02</span>Co by výsledek změnilo nejvíc · návrh dalšího kola rešerše</h2>
<div style="display:flex;flex-direction:column;gap:6px;font-size:13px">
<div><span class="mono" style="color:var(--faint)">1</span>&nbsp; Cena energie v lokalitě B v letech 2028–2032</div>
<div><span class="mono" style="color:var(--faint)">2</span>&nbsp; Zpoždění stavby: srovnání s 36 podobnými závody</div></div></div>'''
w('vysledky',shell(5,vy))

# 4 Sociomapa
so=f'''<div class="h"><h1>Sociomapa · Mapa budoucností</h1><span class="saved">✓ Uloženo</span><span class="sp"></span><span class="chip">2D</span><span class="chip ai">3D pohled</span><span class="btn g">Osnova reportu ›</span></div>
<div class="note">Interní · do schválení metodikem. Mapa verdikt podpírá, nikdy nedoporučuje.</div>
<div style="display:grid;grid-template-columns:1fr 300px;gap:14px;flex:1;min-height:0">
<div class="card" style="display:flex;align-items:center;justify-content:center;padding:6px"><img src="../img/terrain3d.png" style="max-width:100%;max-height:520px"></div>
<div style="display:flex;flex-direction:column;gap:12px">
<div class="card"><div class="k">Výška</div><div style="font-size:13px;margin-top:4px">Jak dobře varianta slouží cíli klienta. Teplé je vysoko.</div></div>
<div class="card"><div class="k">Blízkost</div><div style="font-size:13px;margin-top:4px">Lokality, kterým se daří ve stejných budoucnostech, stojí u sebe.</div></div>
<div class="card"><div class="k">Test struktury</div><div style="font-size:13px;margin-top:4px"><span class="chip ok">✓ prošel</span> obraz je víc než náhoda</div></div>
<div class="card"><div class="k">Zkouška nastavení</div><div style="font-size:13px;margin-top:4px">Překresleno při 3 nastaveních, pořadí drží</div></div></div></div>'''
w('sociomapa',shell(6,so))

# 5 Report
rp='''<div class="h"><h1>Report · Koncept ke schválení</h1><span class="saved">✓ Uloženo</span><span class="sp"></span><span class="btn g">Word</span><span class="btn g">PDF</span><span class="btn">Schválit tuto verzi</span></div>
<div style="display:grid;grid-template-columns:1fr 330px;gap:14px;flex:1;min-height:0">
<div class="card" style="padding:28px 40px;position:relative;font-size:14px;line-height:1.55">
<div style="position:absolute;right:28px;top:22px;border:2px solid var(--fault);color:var(--fault);font-weight:700;letter-spacing:.12em;padding:3px 10px;border-radius:4px;transform:rotate(4deg)">KONCEPT</div>
<div class="k">ChemVitro · Nový závod</div><div style="font-size:22px;font-weight:600;margin:4px 0 12px">Doporučení: postavit závod v lokalitě A</div>
<p style="margin:0 0 10px">Lokalita A splňuje všechny čtyři podmínky pravidla. Ve středním výsledku přinese proti dalšímu nákupu <b>41,2 mil. Kč</b> <span class="chip" style="color:#b0285f">odhad</span>, v 90 % budoucností mezi <b>12,5 a 68,0 mil. Kč</b> <span class="chip" style="color:#b0285f">odhad</span>.</p>
<p style="margin:0 0 10px">Návratnost <b>5,8 roku</b> <span class="chip" style="color:#2a78d6">výpočet</span>. Daň z příjmů <b>21 %</b> <span class="chip">právní předpis</span>. Spotřeba suroviny <b>8 400 t/rok</b> <span class="chip" style="color:#4a3aa7">z dat klienta</span>.</p>
<div style="font-weight:600;margin:14px 0 6px">Pravidlo klienta</div>
<table><tr><th>Podmínka</th><th>Lokalita A</th></tr><tr><td>Lepší než nákup aspoň v 80 % budoucností</td><td><span class="chip ok">✓ 91 %</span></td></tr><tr><td>Návratnost do 7 let</td><td><span class="chip ok">✓ 5,8 roku</span></td></tr><tr><td>Velká ztráta nejvýš v 10 % budoucností</td><td><span class="chip ok">✓ 4 %</span></td></tr><tr><td>Dodávky zákazníkům se nezhorší</td><td><span class="chip ok">✓ drží</span></td></tr></table>
<p style="margin:10px 0 0;color:var(--muted)">Dál: proč, jak jisté, výsledky a všechny vstupy se zdrojem.</p></div>
<div style="display:flex;flex-direction:column;gap:12px">
<div class="card"><div class="k">Na první straně</div><div style="font-size:13px;margin-top:4px">2 prozatímní hodnoty, zatím bez potvrzení</div></div>
<div class="card" style="border-color:#f6c9a8;background:var(--youwash)"><div class="k" style="color:var(--youink)">Označeno ke kontrole</div><div style="font-size:13px;margin-top:4px">1 tvrzení, které osnova nemá. Opravte, nebo doložte.</div></div>
<div class="card"><div class="k">Stupně jistoty</div><div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px"><span class="chip">výpočet</span><span class="chip">odhad</span><span class="chip">z dat klienta</span><span class="chip">veřejný zdroj</span><span class="chip">úsudek</span><span class="chip">právní předpis</span></div></div></div></div>'''
w('report',shell(8,rp))
