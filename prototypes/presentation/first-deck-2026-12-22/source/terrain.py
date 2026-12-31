import numpy as np, matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import cm
from mpl_toolkits.mplot3d import proj3d
pts={'A':(-2.0,1.4,0.86),'B':(-1.1,2.1,0.76),'C':(-0.5,0.3,0.56),'D':(1.7,1.8,0.36),'E':(2.4,0.7,0.27),
     'F':(-2.0,-1.3,0.64),'G':(0.8,-1.8,0.45),'H':(2.1,-1.0,0.33),'Nákup':(0.3,-0.4,0.48)}
x=np.linspace(-3.2,3.2,260); X,Y=np.meshgrid(x,x)
W=np.zeros_like(X); Z=np.zeros_like(X)
for k,(px,py,h) in pts.items():
    d2=(X-px)**2+(Y-py)**2
    w=1/(d2+0.12)**2.2; W+=w; Z+=w*h
Z=Z/W
fig=plt.figure(figsize=(9,6.4),dpi=220)
ax=fig.add_subplot(111,projection='3d')
ax.plot_surface(X,Y,Z,cmap=cm.turbo,vmin=0.2,vmax=0.92,rstride=1,cstride=1,linewidth=0,antialiased=False,shade=True)
ax.set_zlim(0.2,1.0); ax.view_init(elev=34,azim=-58)
ax.set_axis_off(); ax.set_box_aspect((1,1,0.42))
plt.subplots_adjust(0,0,1,1)
fig.canvas.draw()
ov=fig.add_axes([0,0,1,1]); ov.set_xlim(0,1); ov.set_ylim(0,1); ov.axis('off')
for k,(px,py,h) in pts.items():
    x2,y2,_=proj3d.proj_transform(px,py,h,ax.get_proj())
    d=ax.transData.transform((x2,y2)); f=fig.transFigure.inverted().transform(d)
    ov.plot([f[0]],[f[1]],'o',ms=8,mfc='white',mec='#13171b',mew=1.6)
    ov.text(f[0]+0.012,f[1]+0.012,k,fontsize=13,fontweight='bold',color='#13171b',
            bbox=dict(boxstyle='round,pad=0.25',fc='white',ec='#13171b',lw=0.6,alpha=0.92))
fig.savefig('/tmp/deck/img/terrain3d.png',transparent=True,bbox_inches='tight',pad_inches=0.02)
