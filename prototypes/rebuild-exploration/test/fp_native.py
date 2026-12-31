import ctypes,sys,json
v=json.load(open('/tmp/aia/test/so/pack.json'))
for p in sys.argv[1:]:
    L=ctypes.CDLL(p); D=ctypes.POINTER(ctypes.c_double)
    for f in ('inputs','offsets','places','anchor'): getattr(L,f).restype=D
    L.fingerprint.restype=ctypes.POINTER(ctypes.c_ubyte); L.init.argtypes=[ctypes.c_double]
    L.init(20270201.0); a=L.inputs(); o=L.offsets()
    for i in range(144): a[i]=v[i]
    for i in range(8): o[i]=v[144+i]
    L.run(20000,511); L.mapFutures(20000,0); q=L.places(); h=[q[i] for i in range(16)]; r=L.anchor()
    for i in range(16): r[i]=h[i]
    L.mapFutures(20000,1); f=L.fingerprint(20000); print(p.split('/')[-1].ljust(36),bytes(f[:32]).hex(),flush=True)
