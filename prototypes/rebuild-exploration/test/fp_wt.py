import struct,json,sys
v=json.load(open('/tmp/aia/test/so/pack.json')); w=open('/tmp/aia/kernel/kernel.wasm','rb').read()
def seq(call,read,write,name):
    call('init',20270201.0); write(call('inputs'),struct.pack('<144d',*v[:144])); write(call('offsets'),struct.pack('<8d',*v[144:152])); call('run',20000,511); call('mapFutures',20000,0); h=read(call('places'),128); write(call('anchor'),h); call('mapFutures',20000,1); print(name.ljust(36),read(call('fingerprint',20000),32).hex(),flush=True)
if sys.argv[1]=='wasmtime':
    from wasmtime import Store,Module,Instance,Engine,Config
    import importlib.metadata as md
    s=Store(Engine(Config())); x=Instance(s,Module(s.engine,w),[]).exports(s); M=x['memory']
    seq(lambda n,*a:x[n](s,*a),lambda p,n:bytes(M.read(s,p,p+n)),lambda p,b:M.write(s,b,p),'Cranelift (Wasmtime '+md.version('wasmtime')+')')
else:
    import importlib.metadata as md
    from wasmer import Store,Module,Instance,engine
    try:
        from wasmer_compiler_cranelift import Compiler; nm='Cranelift'
    except ImportError:
        from wasmer_compiler_singlepass import Compiler; nm='Singlepass'
    s=Store(engine.JIT(Compiler)) if hasattr(engine,'JIT') else Store(engine.Universal(Compiler)); x=Instance(Module(s,w)).exports; mem=x.memory
    seq(lambda n,*a:getattr(x,n)(*a),lambda p,n:bytes(memoryview(mem.buffer)[p:p+n]),lambda p,b:memoryview(mem.buffer).__setitem__(slice(p,p+len(b)),b),nm+' (Wasmer '+md.version('wasmer')+')')
