# Reads heights off the exemplar's futures map (top view) and redraws it in the same bands as the goals map. Positions unchanged.
import numpy as np,json,contourpy
from PIL import Image
from scipy.ndimage import gaussian_filter,binary_dilation
a=np.asarray(Image.open('/tmp/dev/prototypes/obchodni-model/assets/0dc9783db84f1219f5f71b9d0613db77.jpg').convert('RGB')).astype(np.float32)
lut=a[994:1006,56:612].mean(0); lut=np.array([lut[int(i)] for i in np.linspace(0,555,200)])
PT={'Eschfeld':(1052,215),'Lindenau':(1144,335),'Wendelstedt':(1220,503),'Bory':(761,538),'Odrzyca':(838,577),'Vrbice':(449,745),'Kamenec':(638,948),'Lipová':(704,967)}
x0,x1,y0,y1=287,1382,100,1070; s=5
sub=a[y0:y1:s,x0:x1:s]; 
def hs(c):  # hue 0-360, saturation; the terrain is shaded, so match on hue only
    r,g,b=np.moveaxis(c,-1,0); M=c.max(-1); D=np.maximum(M-c.min(-1),1e-3)
    h=np.where(M==r,((g-b)/D)%6,np.where(M==g,(b-r)/D+2,(r-g)/D+4))*60; return np.where(h>300,h-360,h),D/np.maximum(M,1)
lh=hs(lut)[0]; lh=np.minimum.accumulate(lh); lh=lh-np.arange(200)*1e-3
sm=gaussian_filter(a,(1.2,1.2,0))[y0:y1:s,x0:x1:s]; hu,sa=hs(sm); v=np.interp(-hu,-lh,np.linspace(0,1,200)); e=np.where(sa<.72,99,0)
if 0: d=0
# text, rings, links and thin contours are far from the scale's colours: mask and fill smoothly
bad=binary_dilation(e>34,iterations=2)
yy,xx=np.mgrid[y0:y1:s,x0:x1:s]
for (l,t,r,b) in [(275,915,890,1070),(955,925,1390,1010),(975,155,1130,200),(1060,275,1230,320),(1110,440,1330,490),(715,475,805,520),(765,600,910,650),(390,685,510,725),(555,845,720,890),(645,990,765,1035),(1220,50,1390,95),(1050,215,1160,340),(1140,330,1235,505)]: bad|=(xx>=l)&(xx<=r)&(yy>=t)&(yy<=b)
w=(~bad).astype(float); val=v*w
for n,(px,py) in PT.items():
    m=a[py-8:py+9,px-8:px+9].reshape(-1,3); q=((m[:,None,:]-lut)**2).sum(-1).argmin(1); h=np.median(q)/199.
    k=(xx-px)**2+(yy-py)**2<30**2; val[k]=h; w[k]=1; print(n,round(74.2+h*73.4,1))
z=None
for sg in (3,8,20,45):
    g,gw=gaussian_filter(val,sg),gaussian_filter(w,sg); f=g/np.maximum(gw,1e-6)
    z=f if z is None else np.where(ok,z,f); ok=(gw>.3) if sg==3 else ok|(gw>.25)
z=gaussian_filter(z,3); W=820; k=W/(x1-x0); H=round((y1-y0)*k)
gx,gy=(xx-x0)*k*(W/((xx.max()-x0)*k)),(yy-y0)*k*(H/((yy.max()-y0)*k))
C=contourpy.contour_generator(gx,gy,z,fill_type="OuterCode"); lv=np.linspace(0,1,11); P=[]
for i in range(1,10):
    p=""
    for aa,cc in zip(*C.filled(lv[i],1e9)):
        for j,(q,co) in enumerate(zip(aa,cc)):
            p+= f"M{q[0]:.0f} {q[1]:.0f}" if co==1 else "Z" if co==79 else f"L{q[0]:.0f} {q[1]:.0f}" if j%3==0 else ""
    P.append(p)
json.dump(dict(W=W,H=H,paths=P,xy={n:[round((x-x0)*k),round((y-y0)*k)] for n,(x,y) in PT.items()}),open('futures.json','w'),ensure_ascii=False);print(H,sum(map(len,P)),bad.mean())
