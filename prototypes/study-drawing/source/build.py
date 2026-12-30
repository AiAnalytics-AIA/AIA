import sys,os,shutil,datetime
sys.path[:0]=[os.path.dirname(os.path.abspath(__file__))]
from shell import *; import shell; from steps import S
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../project/');os.makedirs(P+'assets',exist_ok=True)
for a,b in [('obchodni-model/assets/aia-core.css','aia-core.css'),('obchodni-model/assets/aia-study.css','aia-study.css')]: shutil.copyfile(SRC+a,P+'assets/'+b)
HF=P+'../src/heights.json';H=json.load(open(HF)) if os.path.exists(HF) else {}
TT=dict(Prehled=('Přehled: studie proti mapě MVP','Overview: the study against the MVP map'),Zadani=('Zadání: popis','Brief: description'),Cile=('Zadání: cíle a priority','Brief: goals and priorities'),**{k:(a,b) for k,a,b in STEPS[1:]})
ROWS=[(('Studie proti mapě MVP','The study against the MVP map'),['Prehled']),(('Studie: zadání','Study: brief'),['Zadani','Cile']),(('Studie: výzkum','Study: research'),['Data','Reserse']),(('Studie: analýza','Study: analysis'),['Predpoklady','Model','Vysledky','Sociomapa']),(('Studie: návrh a psaní zprávy','Study: designing and writing the report'),['Osnova','Zprava'])]
now=datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')
c=dict(v=3,createdOnFiles=dict(v=1,at=now),title='AIA: jedna studie proti mapě MVP',launch=dict(view='focused',file='Prehled.dc.html'),pages=[dict(id='cs',name='Česky'),dict(id='en',name='English')],boards={},order=[],notes={},designSystems=[],attachments={})
for l in ('cs','en'):
    shell.setl(l);y=0
    for r,(nt,ns) in enumerate(ROWS):
        c['notes'][f'{l}-n{r}']=dict(x=0,y=y,text=T(*nt),kind='title1',maxW=1400,page=l);y+=240;mh=0
        for i,k in enumerate(ns):
            f=fn(k);h=H.get(f,1000);open(P+f,'w').write(S[k]().replace('@H@',str(h)))
            c['boards'][f]=dict(x=i*1520,y=y,w=1440,h=h,title=T(*TT[k]),page=l,expand='fill',is_interactive=True);c['order'].append(f);mh=max(mh,h)
        y+=mh+120
json.dump(c,open(P+'canvas.json','w'),ensure_ascii=False,indent=1);print(len(c['order']))
