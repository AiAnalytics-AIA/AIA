import sys; from PIL import Image
out,cols,w,*f=sys.argv[1:]; cols=int(cols); w=int(w); I=[Image.open(x) for x in f]; H=[round(i.height*w/i.width) for i in I]; h=max(H); s=Image.new('RGB',(cols*w,((len(I)+cols-1)//cols)*h),'#333')
for n,i in enumerate(I): s.paste(i.resize((w,H[n])),((n%cols)*w,(n//cols)*h))
s.save(out,quality=88)
