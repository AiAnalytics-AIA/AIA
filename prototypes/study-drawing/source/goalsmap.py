# Goals map of the eight sites. Closeness: all ten rows of the indicator table, each goal keeps its weight, split evenly over its rows.
# Height: the score, from the three scoring rows only. Writes goalsmap.json next to this file.
import numpy as np, json, contourpy, os
from scipy.optimize import minimize
from scipy.stats import spearmanr
from scipy.ndimage import gaussian_filter
N=["Vrbice","Lipová","Kamenec","Wendelstedt","Lindenau","Eschfeld","Odrzyca","Bory"]
# key, goal, scores?, worst, best, values (ChemVitro example report, tables T1, T4, T5, T6 and chapter 7.1)
ROWS=[("sav",0,1,0,200,[110.8,126.0,132.4,82.3,86.5,61.2,134.7,123.2]),
("transport",0,0,60,0,[38,20,24,58,53,55,37,33]),("people",0,0,250,100,[121,116,124,203,195,232,102,109]),("upkeep",0,0,160,100,[113,124,111,157,132,122,105,103]),("invest",0,0,200,120,[160.6,158.6,152.3,171.8,170.8,175.5,148.9,143.9]),
("loss",1,1,30,0,[8,6,5,15,14,21,5,6]),("breakeven",1,0,1500,1200,[1308,1277,1261,1434,1413,1450,1249,1263]),("limit",1,0,0,100,[79,82,90,56,57,50,92,92]),
("ontime",2,1,0,100,[21,76,76,94,77,67,75,19]),("start",2,0,12,-12,[5,-7,-7,-7,-4,-3,-7,8])]
W3=np.array([3,2,1])/6
P=np.array([[(v-a)/(b-a)*100 for v in x] for _,_,_,a,b,x in ROWS]).T
assert P.min()>=0 and P.max()<=100
g=np.array([r[1] for r in ROWS]); sc=np.array([r[2] for r in ROWS],bool); cnt=np.bincount(g)
def run(W=W3): return P[:,sc]@W, W[g]/cnt[g]
S,w=run(); iu=np.triu_indices(8,1)
def D(P,w=w): return (np.abs(P[:,None]-P[None])*w).sum(-1)
d=D(P); rng=np.random.default_rng(7)
def fit(d,seeds):
    best=None
    for s in range(seeds):
        x0=rng.normal(size=16)*d.mean()
        f=lambda x:(lambda X:((np.sqrt(((X[iu[0]]-X[iu[1]])**2).sum(1)+1e-9)-d[iu])**2).sum())(x.reshape(8,2))
        r=minimize(f,x0,method="L-BFGS-B")
        if best is None or r.fun<best.fun: best=r
    return best
X=fit(d,40).x.reshape(8,2); dd=np.sqrt(((X[iu[0]]-X[iu[1]])**2).sum(1)); fid=spearmanr(dd,d[iu])[0]
stat=lambda P:np.std(D(P)[iu]); s0=stat(P)
c=sum(stat(np.c_[tuple(rng.permutation(P[:,j]) for j in range(P.shape[1]))])>=s0 for _ in range(400))
first=[]
for i in range(3):
    for f in (2,.5):
        v=W3.copy(); v[i]*=f; v/=v.sum(); s,_=run(v); first.append(N[int(np.argmax(s))])
X-=X.mean(0); u,s,vt=np.linalg.svd(X); X=X@vt.T
W,H=820,520; k=min((W-250)/np.ptp(X[:,0]),(H-190)/np.ptp(X[:,1]))
Q=np.c_[(X[:,0]-X[:,0].min())*k,(X[:,1]-X[:,1].min())*k]; Q+=(np.array([W,H])-np.ptp(Q,axis=0))/2
if Q[6,0]>W/2: Q[:,0]=W-Q[:,0]
if Q[3,1]>H/2: Q[:,1]=H-Q[:,1]
gx,gy=np.meshgrid(np.arange(0,W+1,5),np.arange(0,H+1,5))
G=np.stack([gx,gy],-1).reshape(-1,1,2); r=np.sqrt(((G-Q)**2).sum(-1)+300); ww=1/r**2.6; z=(ww@S/ww.sum(1)).reshape(gx.shape); z=gaussian_filter(z,3)
lv=np.linspace(z.min(),z.max(),11); C=contourpy.contour_generator(gx,gy,z,fill_type="OuterCode",line_type="Separate"); paths=[]
for i in range(1,10):
    pts,codes=C.filled(lv[i],1e9); p=""
    for a,cc in zip(pts,codes):
        for j,(q,co) in enumerate(zip(a,cc)):
            if co==1: p+=f"M{q[0]:.0f} {q[1]:.0f}"
            elif co==79: p+="Z"
            elif j%2==0: p+=f"L{q[0]:.0f} {q[1]:.0f}"
    paths.append(p)
out=dict(names=N,score=S.round(1).tolist(),xy=Q.round(0).tolist(),paths=paths,fid=round(float(fid),2),shuffled=int(c),first=first,W=W,H=H,rows=[dict(k=r[0],goal=r[1],scores=r[2],lo=r[3],hi=r[4],v=r[5]) for r in ROWS])
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"goalsmap.json"),"w"),ensure_ascii=False)
print(dict(zip(N,S.round(2))),"fid",fid,"shuf",c,first,Q.round(0).tolist())
print("nearest",{N[i]:[(N[j],round(d[i,j],1)) for j in np.argsort(d[i])[1:4]] for i in range(8)})
