# Comparison of each study screen with the MVP map (map version of 28 Dec, goals and priorities). s: ok | part | diff
import json,os
import shell
from shell import T,fn
CARDS=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'mapcards.json')))
MAP='https://claude.ai/artifact/5pvnwbXtgP2ev3TyYWhSj6'
C={
'Zadani':[],
'Cile':[
 ('zadani-decision-options-frozen-rule', 'ok', '', ''),
 ('zadani-checks-and-hand-off','ok','','')],
'Data':[
 ('data-files-kept-and-read','ok','',''),
 ('data-data-contract','ok','',''),('data-reconcile-and-record','ok','',''),('data-document-numbers','ok','',''),
 ('data-client-number-label','ok','Metodik ještě musí napsat pravidlo, podle kterého se čísla klienta přijímají.','The methodologist still has to write the rule for admitting client numbers.')],
'Reserse':[
 ('reserse-approved-settings-and-client-rule','ok','',''),
 ('reserse-run-web-research-read-quotes','ok','',''),
 ('reserse-start-research-from-the-decision','ok','',''),
 ('reserse-type-public-values-with-source-and-state','ok','',''),('reserse-aim-research-at-the-decision','ok','','')],
'Predpoklady':[
 ('predpoklady-inputs-table','ok','',''),
 ('predpoklady-client-file-inputs','ok','',''),
 ('predpoklady-ranges-and-spreads','ok','',''),('predpoklady-linked-inputs','ok','','')],
'Model':[
 ('model-site-model-in-study','ok','Návratnost a výsledek po zdanění jsou ve Výsledcích.','Payback and the after-tax result are in Results.'),
 ('model-tested-models-answer','ok','Otázky v tabulce jsou příklad.','The questions in the table are an example.'),
 ('model-model-step-screen','ok','',''),('model-run-many-futures','ok','',''),('model-methods-checked-and-labelled','ok','','')],
'Vysledky':[
 ('vysledky-headline-results','ok','',''),
 ('vysledky-rule-verdict','ok','',''),
 ('vysledky-information-worth','ok','','')],
'Sociomapa':[
 ('sociomapa-maps-on-step-and-report', 'ok', 'Mapa podle cílů nově vychází z deseti ukazatelů. Jak z nich počítat blízkost, musí potvrdit metodik.', 'The goals map now rests on ten indicators. The methodologist still has to confirm how closeness is worked out from them.'),
 ('sociomapa-futures-map','part','Mapa je převzatá z ukázkové zprávy a kreslila ji starší metoda. Od 14. 12. platí Aramovo pravidlo pro „blízko sebe“.','The map is taken from the example report and was drawn by the older method. Since 14 December Aram’s rule for “close together” applies.'),
 ('sociomapa-map-rules','ok','',''),
 ('sociomapa-planted-answer-tests','part','Zkouška je vypsaná jako zbývající, její výsledek nakreslený není.','The test is listed as still to come; its result is not drawn.'),
 ('sociomapa-weights-on-every-map','ok','','')],
'Osnova':[
 ('osnova-outline-skeleton','ok','',''),
 ('osnova-source-behind-every-point','ok','',''),
 ('osnova-findings-and-results-in','ok','',''),
 ('osnova-tables-and-model-charts','ok','',''),
 ('osnova-close-stops','ok','','')],
'Zprava':[
 ('report-draft-from-outline','ok','',''),('report-edit-in-aia','ok','',''),
 ('report-grade-and-source-on-every-number','ok','',''),('report-check-approve-download','ok','','')],
}
OPT={'Zadani':['zadani-describe-and-attach','zadani-lead-drafts-asks-advises']}
EXTRA_MISS={}
# Methodology added after the gap analysis of 28 Dec. screen: [(name), (what it does), map card or None]
NEW={
'Zadani':[(('Otázky studie','Study questions'),('Každá má typ a cestu, kdo na ni odpoví.','Each has a type and a route to who answers it.'),None)],
'Cile':[(('Pravidlo pro remízu','A tie rule'),('Kdy výsledek nemá vítěze. Hranice 2 body je zatím příklad.','When there is no winner. The threshold of 2 points is an example for now.'),None),
 (('Tři kontroly cílů','Three checks on the goals'),('Škály, váhy a dvojí počítání, než se cíle zamknou.','Scales, weights and double counting, before the goals lock.'),None),
 (('Mez s požadovanou jistotou','A limit with a required certainty'),('Mez 175 mil. EUR musí platit ve 3 ze 4 budoucností. Podíl je příklad, určí ho klient.','The EUR 175M limit must hold in 3 of 4 futures. The share is an example; the client sets it.'),None)],
'Data':[(('Tabulka ukazatelů','The indicator table'),('Deset řádků pod cíli. Tři bodují, ostatní krmí mapu.','Ten rows under the goals. Three score; the others feed the map.'),'data-map-source-tables')],
'Reserse':[(('Klient, trh a chybějící možnost','The client, its market and a missing option'),('Kontext klienta a otázka, jestli mezi možnostmi něco nechybí.','The client’s context, and the question of whether an option is missing.'),None)],
'Predpoklady':[(('Sběr odborných úsudků','Collecting expert judgement'),('Krajní hodnoty, důvod a u rozhodujících druhý člověk.','A low, a high, a reason and, where it decides, a second person.'),'predpoklady-stricter-range-rules')],
'Vysledky':[(('Dál nakupovat má skóre','Keep buying gets a score'),('Výsledky nejdřív řeknou, jestli stavět, a pak kde.','Results first says whether to build, then where.'),None),
 (('Co by výsledek obrátilo','What would turn the result around'),('Hodnoty, při kterých vyhraje někdo jiný. Cena Hanshinu je proto podmínkou ve zprávě.','The values at which another option wins. That is why the Hanshin price is a condition in the report.'),'vysledky-verdict-flip-points')],
'Zprava':[(('Nezávislé posouzení','Independent review'),('Pět otázek pro člověka, který studii nestavěl. Teprve pak jde schválit.','Five questions for someone who did not build the study. Only then can it be approved.'),'report-review-release-client-version')],
}
assert sum(map(len,NEW.values()))==10 and all(m is None or m in CARDS for v in NEW.values() for _,_,m in v)
need=[k for k,v in CARDS.items() if v['t']=='need' and not v['c'].startswith('x-')]
got=[r[0] for v in C.values() for r in v]
assert sorted(need)==sorted(got),set(need)^set(got)
ST=lambda s:{'ok':('q-ok',T('Sedí','Matches')),'part':('q-part',T('Zčásti','Partly')),'diff':('q-diff',T('Liší se','Differs')),'opt':('q-opt',T('Navíc','Extra')),'new':('q-new',T('Doplněno','Added')),'miss':('q-diff',T('Chybí','Missing'))}[s]
def badge(s): a,b=ST(s);return f'<span class="cmb {a}">{b}</span>'
CSS='''
.cmp{border-top:3px solid var(--ink);background:var(--sunken);padding:22px 26px 30px;color:var(--ink)}
.cmp .cmh{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline;margin-bottom:12px}.cmp h2{font:600 20px/26px var(--serif);margin:0}
.cmr{display:grid;grid-template-columns:86px minmax(0,1fr) minmax(0,1.35fr);gap:4px 18px;padding:11px 0;border-top:1px solid var(--border);font-size:13.5px;line-height:20px}.cmr b{font-weight:500}
.cmb{display:inline-flex;align-items:center;height:22px;padding:0 8px;border-radius:5px;font-size:12px;font-weight:600;white-space:nowrap;border:1px solid var(--border);background:var(--raised);justify-self:start}.cmb.q-ok{color:#0b6b4b;border-color:#8cc5ae}.cmb.q-part{color:var(--signal);border-color:var(--signal)}.cmb.q-diff{color:#fff;background:#a5411a;border-color:#a5411a}.cmb.q-opt{color:var(--muted)}.cmb.q-new{color:#5b3fa0;border-color:#b3a2dd}
@media (max-width:820px){.cmr{grid-template-columns:minmax(0,1fr)}.cmp{padding:18px 14px}}
'''
_a=('Na mapě je tohle až po MVP.','On the map this comes after the MVP.');_o=('Na mapě je v MVP jako nepovinné.','On the map this is optional in the MVP.')
CHAT={'Zadani':_o,'Cile':_o,'Data':_a,'Reserse':_a,'Predpoklady':_o,'Model':_o,'Vysledky':_a,'Sociomapa':_a,'Osnova':_a,'Zprava':_a}
def rows(name):
    o={'diff':0,'part':1,'ok':2};out=''
    r=[(s,T(*CARDS[k]['n'][::-1]),T(a,b)) for k,s,a,b in sorted(C[name],key=lambda x:o[x[1]])]
    if name in EXTRA_MISS: a,b,c,d=EXTRA_MISS[name]; r.insert(0,('miss',T(a,b),T(c,d)))
    r+=[('opt',T(*CARDS[k]['n'][::-1]),T('Na mapě je v MVP jako nepovinné.','On the map this is optional in the MVP.')) for k in OPT.get(name,[])]
    r+=[('new',T(*n),T(*w)+' '+(T('Na mapě nepovinné.' if CARDS[m]['t']=='opt' else 'Na mapě až po MVP.','Optional on the map.' if CARDS[m]['t']=='opt' else 'After the MVP on the map.') if m else T('Na mapě zatím není.','Not on the map yet.'))) for n,w,m in NEW.get(name,[])]
    r+=[('new',T('Práce v konverzaci','Working in the conversation'),T(*CHAT[name])),('new',T('Kde končí výpočet a začíná AI','Where calculation ends and AI begins'),T('U každé části je vidět, kdo ji udělal, a dá se otevřít, z čeho a jak vznikla. Na mapě to jako samostatná věc není.','Every part shows who made it and opens to what it was made from and how. The map does not list this as a thing of its own.'))]
    return ''.join(f'<div class="cmr">{badge(s)}<b>{t}</b><span>{n}</span></div>' for s,t,n in r)
def panel(name,step):
    return f'''<section class="cmp" aria-label="{T('Srovnání s mapou MVP','Comparison with the MVP map')}"><div class="cmh"><h2>{T('Srovnání s mapou MVP','Compared with the MVP map')}</h2><span class="cap">{T('Poznámka ke kreslení, není součást softwaru.','A note on the drawing, not part of the software.')}</span><span class="grow"></span><a href="{MAP}#step-{step.lower()}" target="_blank" rel="noopener">{T('Tento krok na mapě','This step on the map')}</a><a href="{fn('Prehled')}">{T('Celý přehled','Full overview')}</a></div>{rows(name)}</section>'''
def counts(names):
    c=dict(ok=0,part=0,diff=0)
    for n in names:
        for r in C[n]: c[r[1]]+=1
    return c
