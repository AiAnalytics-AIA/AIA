import json, numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import cm
from mpl_toolkits.mplot3d import proj3d
d=json.load(open('/mnt/project-files/new-aia-drawing/mvp/src/goalsmap.json'))
W,H=d['W'],d['H']; xs=np.array([p[0] for p in d['xy']])/W*6-3; ys=-(np.array([p[1] for p in d['xy']])/H*4-2); sc=np.array(d['score'])
x=np.linspace(-3,3,240); y=np.linspace(-2,2,160); X,Y=np.meshgrid(x,y)
Wt=np.zeros_like(X); Z=np.zeros_like(X)
for px,py,h in zip(xs,ys,sc):
    w=1/(((X-px)**2+(Y-py)**2)+0.08)**2; Wt+=w; Z+=w*h
Z/=Wt
fig=plt.figure(figsize=(8,5.2),dpi=220); ax=fig.add_subplot(111,projection='3d')
ax.plot_surface(X,Y,Z,cmap=cm.turbo,vmin=30,vmax=78,rstride=1,cstride=1,linewidth=0,antialiased=False,shade=True)
ax.set_zlim(30,80); ax.view_init(elev=48,azim=-75); ax.set_axis_off(); ax.set_box_aspect((1.5,1,0.45))
plt.subplots_adjust(0,0,1,1); fig.canvas.draw()
ov=fig.add_axes([0,0,1,1]); ov.set_xlim(0,1); ov.set_ylim(0,1); ov.axis('off')
OFF={'Odrzyca':(-0.015,-0.02,'right'),'Kamenec':(-0.005,0.035,'center'),'Lipová':(0.015,-0.01,'left'),'Lindenau':(-0.015,-0.02,'right'),'Wendelstedt':(0.0,0.03,'center')}
for n,px,py,h in zip(d['names'],xs,ys,sc):
    x2,y2,_=proj3d.proj_transform(px,py,h,ax.get_proj()); f=fig.transFigure.inverted().transform(ax.transData.transform((x2,y2)))
    ov.plot([f[0]],[f[1]],'o',ms=6,mfc='white',mec='#13171b',mew=1.4)
    dx,dy,ha=OFF.get(n,(0.012,0.012,'left'))
    ov.text(f[0]+dx,f[1]+dy,n,ha=ha,fontsize=11,fontweight='bold',color='#13171b',bbox=dict(boxstyle='round,pad=0.2',fc='white',ec='none',alpha=0.85))
fig.savefig('/tmp/deck2/img/terrain3d.png',transparent=True,bbox_inches='tight',pad_inches=0.02)
from PIL import Image
im=Image.open('/tmp/deck2/img/terrain3d.png'); bb=im.getbbox(); im.crop((bb[0]-10,bb[1]-10,bb[2]+10,bb[3]+10)).save('/tmp/deck2/img/terrain3d.png')
