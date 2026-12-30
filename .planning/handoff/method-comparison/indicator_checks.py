import numpy as np
from itertools import product
N=["Vrbice","Lipova","Kamenec","Wendelstedt","Lindenau","Eschfeld","Odrzyca","Bory"]
R=[("sav",0,1,0,200,[110.8,126.0,132.4,82.3,86.5,61.2,134.7,123.2]),("transport",0,0,60,0,[38,20,24,58,53,55,37,33]),("people",0,0,250,100,[121,116,124,203,195,232,102,109]),("upkeep",0,0,160,100,[113,124,111,157,132,122,105,103]),("invest",0,0,200,120,[160.6,158.6,152.3,171.8,170.8,175.5,148.9,143.9]),
("loss",1,1,30,0,[8,6,5,15,14,21,5,6]),("breakeven",1,0,1500,1200,[1308,1277,1261,1434,1413,1450,1249,1263]),("limit",1,0,0,100,[79,82,90,56,57,50,92,92]),
("ontime",2,1,0,100,[21,76,76,94,77,67,75,19]),("start",2,0,12,-12,[5,-7,-7,-7,-4,-3,-7,8])]
P=np.array([[(v-a)/(b-a)*100 for v in x] for _,_,_,a,b,x in R]).T
g=np.array([r[1] for r in R]);sc=np.array([r[2] for r in R],bool);cnt=np.bincount(g);W=np.array([3,2,1])/6;w=W[g]/cnt[g]
def show(t,s):o=np.argsort(-s);print(t,[(N[i],round(s[i],1)) for i in o])
show('results 3 rows',P[:,sc]@W);show('Score 10 rows goal weights',P@w);show('Score 10 rows equal',P.mean(1))
C=np.corrcoef(P.T);print(np.round(C,2))
ev=np.linalg.eigvalsh(C);print('participation eff rows',ev.sum()**2/(ev**2).sum(), 'var share',np.sort(ev)[::-1][:3]/10)
print('rows |r|>=.9 with saving',[(R[j][0],round(C[0,j],2)) for j in range(10)])
# keep buying
kb={'sav':0,'invest':0,'loss':0,'limit':100,'ontime':100,'start':0}
idx=[i for i,r in enumerate(R) if r[0] in kb]
v=np.array([np.clip((kb[R[i][0]]-R[i][3])/(R[i][4]-R[i][3])*100,0,100) for i in idx]);print('kb rows',len(idx),v)
ww=w[idx]/w[idx].sum();print('kb score shared',v@ww);d=(np.abs(P[:,idx]-v)*ww).sum(1);print('kb gaps',sorted(zip(d.round(1),N)))
D=(np.abs(P[:,None]-P[None])*w).sum(-1);print('site gaps',np.round(D,1));
# drop one row / keep only non-duplicated rows
for name,keep in [('no parts of saving',[0,5,6,7,8,9]),('3 scoring',[0,5,8])]:
  c2=np.bincount(g[keep],minlength=3);w2=W[g[keep]]/c2[g[keep]];d=(np.abs(P[:,None,keep]-P[None][:,:,keep])*w2).sum(-1);iu=np.triu_indices(8,1);print(name,np.corrcoef(d[iu],D[iu])[0,1]);show(name,P[:,keep]@w2)
# bootstrap rows within goals: how often top by 10-row score
rng=np.random.default_rng(1);c={}
