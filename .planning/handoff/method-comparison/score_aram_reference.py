import params, numpy as np, inspect, reference as R
nm={'CZ1':'Vrbice','CZ2':'Lipova','CZ3':'Kamenec','DE1':'Wendelst','DE2':'Lindenau','DE3':'Eschfeld','PL1':'Odrzyca','PL2':'Bory'}
def score(r):
  c=lambda x:max(0,min(100,x))
  return .5*c(r['median_saving']/2)+(1/3)*c((.30-r['p_loss'])/.30*100)+(1/6)*100*r['p_start']
for price in (1296,1470,1694,1868):
  R.BUY['price_2026_eur_t']=price
  for rate in ((.06,.08,.10) if price in(1470,1694) else (.08,)):
    s=R.simulate(rate)['sites'];print('\nprice',price,'rate',rate)
    for k in sorted(s,key=lambda k:-score(s[k])): r=s[k];print(f"  {nm[k]:9} score {score(r):5.1f} med {r['median_saving']:6.1f} beat {r['p_beat']:.2f} loss {r['p_loss']:.3f} start {r['p_start']:.2f} capex {r['capex_median_m']:.0f} pass {r['passes']}")
