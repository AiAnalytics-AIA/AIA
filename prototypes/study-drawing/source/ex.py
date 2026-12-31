import re,sys
def secs(s):
    out=[];p=0
    while True:
        m=re.compile(r'<section class="sec').search(s,p)
        if not m: break
        d=0
        for t in re.compile(r'<section\b|</section>').finditer(s,m.start()):
            d+=1 if t.group()!='</section>' else -1
            if d==0: e=t.end();break
        out.append((m.start(),e));p=e
    return out
if __name__=='__main__':
    f=sys.argv[1];s=open(f).read()
    for i,(a,b) in enumerate(secs(s)):
        if len(sys.argv)>2 and str(i) not in sys.argv[2].split(','): continue
        t=s[a:b];t=re.sub(r'<style.*?</style>','',t,flags=re.S);t=re.sub(r'</t[rd]>|</p>|</h\d>|</div>','|',t);t=re.sub(r'<[^>]+>','',t);t=re.sub(r'(\s*\|\s*)+',' | ',t);print(f'[{i}] {b-a}',re.sub(r'\s+',' ',t)[:3500]);print()
