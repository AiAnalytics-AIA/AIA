/* AIA prototype kernel: the ChemVitro cost model and the sociomap engine in one file.
 *
 * Rules this file keeps:
 *  - no libc, no maths library: only + - * / sqrt and integer arithmetic,
 *    so every engine that follows IEEE 754 returns the same bytes;
 *  - every random number is addressed by (seed, stream, future), so changing one
 *    assumption never reshuffles the others and fewer futures are a true subset;
 *  - the map is built from a table (rows look, columns are looked at) and nothing else.
 *
 * Build: clang --target=wasm32 -O3 -msimd128 -ffp-contract=off -nostdlib -Wl,--no-entry kernel.c
 */
typedef double f64; typedef float f32; typedef unsigned long long u64; typedef unsigned int u32; typedef unsigned char u8;
#ifdef __wasm__
#define EXPORT(n) __attribute__((export_name(#n))) n
#else
#define EXPORT(n) __attribute__((visibility("default"))) n
#endif
#define NMAX 20000          /* futures */
#define NY 18               /* 2027..2044 */
#define NE 9                /* years in which a plant can still be under construction: 2027..2035 */
#define NS 8                /* sites */
#define NI 48               /* scalar inputs */
#define B 100               /* futures per block */
#define OPT 12              /* most columns a map can have */
#define ROWS 128            /* most rows of a small table (people, criteria) */

void *memset(void *d, int c, unsigned long n){ u8 *p=d; while(n--) *p++=(u8)c; return d; }
void *memcpy(void *d, const void *s, unsigned long n){ u8 *p=d; const u8 *q=s; while(n--) *p++=*q++; return d; }

/* ---------- arithmetic ---------- */
static inline u64 bits(f64 x){ union{f64 f; u64 u;} v; v.f=x; return v.u; }
static inline f64 from(u64 u){ union{f64 f; u64 u;} v; v.u=u; return v.f; }
static inline f64 mn(f64 a, f64 b){ return a<b?a:b; }
static inline f64 mx(f64 a, f64 b){ return a>b?a:b; }
static inline f64 cl(f64 x, f64 a, f64 b){ return mn(mx(x,a),b); }
static inline f64 ab(f64 a){ return a<0?-a:a; }
static inline f64 root(f64 a){ return __builtin_sqrt(a); }

static inline f64 dexp(f64 x){
  f64 t = x*1.4426950408889634 + 6755399441055744.0;
  u64 e = (bits(t) + 1023) << 52;
  f64 k = t - 6755399441055744.0;
  f64 r = x - k*0.6931471803691238 - k*1.9082149292705877e-10;
  f64 p = 1.0/479001600.0;
  p = p*r + 1.0/39916800.0; p = p*r + 1.0/3628800.0; p = p*r + 1.0/362880.0; p = p*r + 1.0/40320.0;
  p = p*r + 1.0/5040.0; p = p*r + 1.0/720.0; p = p*r + 1.0/120.0; p = p*r + 1.0/24.0; p = p*r + 1.0/6.0;
  p = p*r + 0.5; p = p*r + 1.0; p = p*r + 1.0;
  return p*from(e);
}
static f64 dlog(f64 x){
  u64 u = bits(x); int k = (int)((u>>52)&2047) - 1023;
  f64 m = from((u & 0xfffffffffffffULL) | 0x3ff0000000000000ULL);
  if (m > 1.4142135623730951) { m *= 0.5; k++; }
  f64 s = (m-1)/(m+1), z = s*s, p = 0;
  for (int i=23; i>=1; i-=2) p = p*z + 1.0/i;
  return k*0.6931471803691238 + (2*s*p + k*1.9082149292705877e-10);
}
static f64 powi(f64 a, int n){ f64 r=1; while(n-->0) r*=a; return r; }

/* standard normal quantile, Wichura's AS 241 */
static f64 ninv(f64 p){
  f64 q=p-0.5, r, x;
  if (ab(q) <= 0.425) {
    r = 0.180625 - q*q;
    return q*(((((((2.5090809287301226727e+3*r+3.3430575583588128105e+4)*r+6.7265770927008700853e+4)*r+4.5921953931549871457e+4)*r+1.3731693765509461125e+4)*r+1.9715909503065514427e+3)*r+1.3314166789178437745e+2)*r+3.3871328727963666080e+0)
           /(((((((5.2264952788528545610e+3*r+2.8729085735721942674e+4)*r+3.9307895800092710610e+4)*r+2.1213794301586595867e+4)*r+5.3941960214247511077e+3)*r+6.8718700749205790830e+2)*r+4.2313330701600911252e+1)*r+1.0);
  }
  r = q<0 ? p : 1-p; r = root(-dlog(r));
  if (r <= 5) { r -= 1.6;
    x = (((((((7.74545014278341407640e-4*r+2.27238449892691845833e-2)*r+2.41780725177450611770e-1)*r+1.27045825245236838258e+0)*r+3.64784832476320460504e+0)*r+5.76949722146069140550e+0)*r+4.63033784615654529590e+0)*r+1.42343711074968357734e+0)
       /(((((((1.05075007164441684324e-9*r+5.47593808499534494600e-4)*r+1.51986665636164571966e-2)*r+1.48103976427480074590e-1)*r+6.89767334985100004550e-1)*r+1.67638483018380384940e+0)*r+2.05319162663775882187e+0)*r+1.0);
  } else { r -= 5;
    x = (((((((2.01033439929228813265e-7*r+2.71155556874348757815e-5)*r+1.24266094738807843860e-3)*r+2.65321895265761230930e-2)*r+2.96560571828504891230e-1)*r+1.78482653991729133580e+0)*r+5.46378491116411436990e+0)*r+6.65790464350110377720e+0)
       /(((((((2.04426310338993978564e-15*r+1.42151175831644588870e-7)*r+1.84631831751005468180e-5)*r+7.86869131145613259100e-4)*r+1.48753612908506148525e-2)*r+1.36929880922735805310e-1)*r+5.99832206555887937690e-1)*r+1.0);
  }
  return q<0 ? -x : x;
}

/* ---------- addressed random numbers ---------- */
static u64 SEED = 20270201ULL;
static inline u64 mix(u64 z){ z=(z^(z>>30))*0xbf58476d1ce4e5b9ULL; z=(z^(z>>27))*0x94d049bb133111ebULL; return z^(z>>31); }
static inline f64 uni(u32 stream, u32 j){
  u64 z = mix(mix(SEED + 0x9e3779b97f4a7c15ULL*(stream+1)) + 0xd1342543de82ef95ULL*(u64)(j+1));
  return ((f64)(z>>12) + 0.5) * 2.220446049250313e-16;      /* strictly inside (0,1) */
}

/* ---------- inputs ---------- */
enum { P0, REN, REN2, SPOT, GROW, VRAW, VEN, DEN, VEUA, EUA0, GEUA, FREE, VFX, PERMIT, EARLY, RAMP, MAINT, MIX, WGROW, HAZUP,
       PREOP, HIRE, CCZ, CDE, CPL, OFCZ, ODCZ, OFPL, ODPL, PRET, LIND, REZO, BRCO, BRTI, SPUR, SPLA, SPBU, TRUCK, WSEW, OVER,
       BUILD, WAIT, GRANT, INFL, RATE, RESID, CAPAC, DEMAND };
static f64 in[NI][3];                 /* low, likely, high; equal values = a known number */
static f64 off[NS];                   /* chance that offset measures are imposed */
static int cor = 1;                   /* price links: 0 none, 1 judged, 2 strong */
f64 *EXPORT(inputs)(void){ return &in[0][0]; }
f64 *EXPORT(offsets)(void){ return off; }

typedef struct { int c; f64 epc, land, wage, grow, el, gas, sewer, water, haz, out; } site;
/* country 0 CZ, 1 DE, 2 PL; EPC in million EUR, land EUR/m2, wage EUR a month, energy EUR/MWh, water EUR/m3, waste EUR/t, freight EUR/t */
static const site SI[NS] = {
 {0,128,24,42620/24.3,.060,118,41,3.1,2.4,310,.62*38+.38*28}, {0,124,19,40800/24.3,.060,118,41,2.8,2.4,355,.62*16+.38*21},
 {0,126,27,43520/24.3,.060,118,41,3.0,2.4,290,.62*19+.38*25}, {1,141,38,3657,.035,109,43,4.6,2.9,240,.62*53+.38*50},
 {1,133,29,3507,.035,132,43,3.9,2.9,265,.62*49+.38*44},      {1,138,55,4179,.035,132,43,4.2,2.9,250,.62*50+.38*47},
 {2,119,16,6850/4.42,.070,128,44,2.6,1.9,330,.62*31+.38*36}, {2,117,14,7330/4.42,.070,128,44,2.4,1.9,300,.62*28+.38*31} };
/* the client's 36 comparable plants: budget overrun in %, delay in months, always drawn together */
static const f32 PLANT[36][2] = {{27.8,4},{27.9,7},{10.2,5},{15.4,2},{17.6,3},{24.2,5},{3.4,-1},{32.2,7},{-12.9,-1},{4.6,0},{8.9,3},{-8,0},
 {21.1,1},{21.5,6},{2.4,2},{24.4,6},{61.4,15},{30,3},{4.2,2},{20.7,6},{5.3,2},{13.3,3},{-10.6,-1},{29,5},{56.1,14},{-4.6,-1},{4.8,0},{19.1,2},
 {21.5,6},{-14.6,-1},{59.7,9},{14.3,2},{30.2,7},{30,7},{13.5,3},{16.4,4}};

/* PERT quantiles, one table per input, rebuilt only when the input changes */
#define Q 1024
static f64 qt[NI][Q+1], qk[NI][3]; static u8 qok[NI];
static void table(int i){
  f64 a=in[i][0], m=in[i][1], b=in[i][2];
  if (qok[i] && qk[i][0]==a && qk[i][1]==m && qk[i][2]==b) return;
  qk[i][0]=a; qk[i][1]=m; qk[i][2]=b; qok[i]=1;
  if (b<=a) { for (int k=0;k<=Q;k++) qt[i][k]=m; return; }
  if (i==WSEW) { for (int k=0;k<=Q;k++) qt[i][k]=a+(b-a)*k/Q; return; }
  static f64 c[Q*2+1]; f64 s=(m-a)/(b-a), p=4*s, q=4*(1-s); c[0]=0;
  for (int k=0;k<Q*2;k++) { f64 x=(k+0.5)/(Q*2); c[k+1]=c[k]+dexp(p*dlog(x)+q*dlog(1-x)); }
  f64 t=c[Q*2]; int j=0;
  for (int k=0;k<=Q;k++) { f64 u=t*k/Q; while (j<Q*2-1 && c[j+1]<u) j++; f64 w=c[j+1]-c[j]; f64 f=w>0?(u-c[j])/w:0; qt[i][k]=a+(b-a)*(j+cl(f,0,1))/(Q*2); }
  qt[i][0]=a; qt[i][Q]=b;
}
static inline f64 draw(int i, u32 stream, u32 j){ f64 u=uni(stream,j)*Q; int k=(int)u; f64 f=u-k; return qt[i][k]+(qt[i][k+1]-qt[i][k])*f; }

/* ---------- stage 1: what happens to prices (the same for every site) ---------- */
static f32 zz[NMAX][NY][8];           /* independent standard normals, drawn once */
static f32 raw[NY][NMAX], form[NY][NMAX], elec[3][NY][NMAX], gas[NY][NMAX], co2[NY][NMAX], fx[3][NY][NMAX];
static f64 buyn[NMAX];
static const f64 CH[3][5][5] = {      /* Cholesky factors: power CZ, DE, PL, gas, carbon */
 {{1,0,0,0,0},{0,1,0,0,0},{0,0,1,0,0},{0,0,0,1,0},{0,0,0,0,1}}, {{0}}, {{0}} };
static f64 L[3][5][5];
static void chol(int v, f64 ee, f64 eg, f64 gc){
  f64 C[5][5]; for(int i=0;i<5;i++) for(int j=0;j<5;j++) C[i][j]= i==j?1 : (i<3&&j<3)?ee : ((i<3&&j==3)||(j<3&&i==3))?eg : ((i==3&&j==4)||(i==4&&j==3))?gc : eg*gc;
  for(int i=0;i<5;i++) for(int j=0;j<=i;j++){ f64 s=C[i][j]; for(int k=0;k<j;k++) s-=L[v][i][k]*L[v][j][k]; L[v][i][j]= i==j? root(s) : s/L[v][j][j]; }
}
void EXPORT(init)(f64 seed){
  SEED=(u64)seed;
  for (u32 j=0;j<NMAX;j++) for (int y=0;y<NY;y++) for (int k=0;k<8;k++) zz[j][y][k]=(f32)ninv(uni(900+k, j*NY+y));
  for(int i=0;i<5;i++) for(int k=0;k<5;k++) L[0][i][k]=CH[0][i][k];
  chol(1,.8,.6,.4); chol(2,.95,.85,.4);
}
static f64 inf[NY], dis[NY], fre[NY];
static f64 g_[NMAX], sp_[NMAX], pl_[NMAX], dl_[NMAX], permit_[NMAX], early_[NMAX], ramp_[NMAX], mnt_[NMAX], mix_[NMAX], wg_[NMAX], haz_[NMAX], pre_[NMAX], hire_[NMAX], con_[3][NMAX], p0_[NMAX], ren_[NMAX];

static void prices(int n){
  for (int i=0;i<NI;i++) table(i);
  f64 ic=1+in[INFL][1], r=1+in[RATE][1]; int same = in[REN2][1] < -0.5;
  for (int y=0;y<NY;y++) { inf[y]=powi(ic,y+1); fre[y]=96*inf[y]; dis[y]=1/(powi(r,y)*root(r)); }
  f64 li=dlog(ic); f64 (*C)[5]=L[cor];
  for (int s=0;s<n;s+=B) {
    int m = s+B<=n?B:n-s;
    f64 vr[B],ve[B],de[B],vc[B],gc[B],vf[B],rr[B],r2[B],lf[B],lr[B],le[3][B],lg[B],lc[B],lx[2][B],e0[B],bn[B],qq[B];
    for (int b=0;b<m;b++) { u32 j=s+b;
      p0_[j]=draw(P0,1,j); ren_[j]=rr[b]=draw(REN,2,j); r2[b]=same?rr[b]:draw(REN2,3,j); sp_[j]=draw(SPOT,4,j); g_[j]=draw(GROW,5,j);
      vr[b]=draw(VRAW,6,j); ve[b]=draw(VEN,7,j); de[b]=dlog(1+draw(DEN,8,j)); vc[b]=draw(VEUA,9,j); e0[b]=draw(EUA0,10,j)*(1-draw(FREE,12,j));
      gc[b]=dlog(1+draw(GEUA,11,j)); vf[b]=draw(VFX,13,j);
      permit_[j]=draw(PERMIT,14,j); early_[j]=draw(EARLY,15,j); ramp_[j]=draw(RAMP,16,j); mnt_[j]=draw(MAINT,17,j); mix_[j]=draw(MIX,18,j);
      wg_[j]=draw(WGROW,19,j); haz_[j]=draw(HAZUP,20,j); pre_[j]=draw(PREOP,21,j); hire_[j]=draw(HIRE,22,j);
      con_[0][j]=draw(CCZ,23,j); con_[1][j]=draw(CDE,24,j); con_[2][j]=draw(CPL,25,j);
      int ip=(int)(uni(30,j)*36), iq=cor?ip:(int)(uni(31,j)*36);
      pl_[j]= in[OVER][1] < -5 ? PLANT[ip][0]/100.0 : draw(OVER,32,j); dl_[j]=PLANT[iq][1];
      lf[b]=lr[b]=lg[b]=lc[b]=le[0][b]=le[1][b]=le[2][b]=lx[0][b]=lx[1][b]=0; bn[b]=0; qq[b]=in[DEMAND][1];
    }
    f64 cap_hi=dlog(1.1), cap_lo=dlog(0.9);
    for (int y=0;y<NY;y++) {
      f64 z[8][B];
      for (int k=0;k<8;k++) for (int b=0;b<m;b++) z[k][b]=zz[s+b][y][k];
      f64 rf = y==3?0.5 : y>3?1:0;                         /* from 1 July 2030 the renewed contract applies */
      for (int b=0;b<m;b++) {
        f64 st=li+vr[b]*z[0][b]; lr[b]+=st; lf[b]+= y<3 ? cl(st,cap_lo,cap_hi) : st;   /* contract formula: at most 10 % a year until 2029 */
        raw[y][s+b]=(f32)dexp(lr[b]); form[y][s+b]=(f32)(p0_[s+b]*dexp(lf[b]));
      }
      for (int c=0;c<3;c++) for (int b=0;b<m;b++) { f64 v=C[c][0]*z[1][b]+C[c][1]*z[2][b]+C[c][2]*z[3][b]; le[c][b]+=de[b]+ve[b]*v; elec[c][y][s+b]=(f32)dexp(le[c][b]); }
      for (int b=0;b<m;b++) { f64 v=C[3][0]*z[1][b]+C[3][1]*z[2][b]+C[3][2]*z[3][b]+C[3][3]*z[4][b]; lg[b]+=de[b]+ve[b]*v; gas[y][s+b]=(f32)dexp(lg[b]); }
      for (int b=0;b<m;b++) { f64 v=C[4][0]*z[1][b]+C[4][1]*z[2][b]+C[4][2]*z[3][b]+C[4][3]*z[4][b]+C[4][4]*z[5][b]; lc[b]+=gc[b]+vc[b]*v; co2[y][s+b]=(f32)(e0[b]*dexp(lc[b])); }
      for (int b=0;b<m;b++) { lx[0][b]+=vf[b]*z[6][b]; fx[0][y][s+b]=(f32)dexp(lx[0][b]); fx[1][y][s+b]=1; lx[1][b]+=vf[b]*z[7][b]; fx[2][y][s+b]=(f32)dexp(lx[1][b]); }
      for (int b=0;b<m;b++) { f64 up=y>=9?r2[b]:rr[b]; qq[b]*=1+g_[s+b]; bn[b]+=qq[b]*(form[y][s+b]*(1+up*rf)+fre[y])*dis[y]; }
    }
    for (int b=0;b<m;b++) buyn[s+b]=bn[b];
  }
}

/* ---------- stage 2: what one site costs in every future ---------- */
static f32 sav[NS][NMAX], sta[NS][NMAX], cpx[NS][NMAX]; static u8 ofh[NS][NMAX];
f32 *EXPORT(savings)(void){ return &sav[0][0]; }
f32 *EXPORT(starts)(void){ return &sta[0][0]; }
f32 *EXPORT(capex)(void){ return &cpx[0][0]; }

static void plant(int k, int n){
  const site *S=&SI[k]; int c=S->c; f64 rs=1; for(int y=0;y<NY;y++) rs/=1+in[RATE][1];
  f64 T0=2027+(1+in[WAIT][1])/12, bld=in[BUILD][1], cap=in[CAPAC][1], land=.18*S->land, inv=1.0/12;
  for (int s=0;s<n;s+=B) {
    int m = s+B<=n?B:n-s;
    f64 t0[B],ta[B],epc[B],ex[B],cx[B],gr[B],pt[B],sew[B],tr[B],te[B],cost[B],q[B],w[B],mk[B],hs[B],fixm[B],ea[B]; int ji[B];
    for (int b=0;b<m;b++) { u32 j=s+b; f64 e=0,p=permit_[j],x=0; int o=uni(100+k,j)<off[k]; ofh[k][j]=o;
      if (c==0) { f64 a=draw(OFCZ,110+k,j), d=draw(ODCZ,120+k,j); e+=o*a; p+=o*d; }
      if (c==2) { f64 a=draw(OFPL,110+k,j), d=draw(ODPL,120+k,j); e+=o*a; p+=o*d; }
      if (k==1||k==4) { x=draw(PRET,130+k,j); e+=x; }
      if (k==4) p+=draw(LIND,140,j);
      if (k==5) p+=draw(REZO,141,j);
      f64 st=p+bld+dl_[j];
      if (k==5) { e+=draw(BRCO,142,j); st=mx(st,draw(BRTI,143,j)); }
      if (k==6) e+=3.4*draw(SPUR,144,j);
      t0[b]=T0+st*inv; ta[b]=T0+p*inv; epc[b]=S->epc*(1+pl_[j]); ex[b]=e; cx[b]=epc[b]+land+e; pt[b]=x; ea[b]=early_[j];
      gr[b]= k==3 ? (uni(150,j)<in[GRANT][1]?.85:1) : k==4 ? (uni(151,j)<in[GRANT][1]?.80:1) : 1;
      sew[b]= k==3 ? S->sewer*draw(WSEW,152,j) : S->sewer;
      if (k==6) { te[b]=T0+(draw(SPLA,145,j)+draw(SPBU,146,j))*inv; tr[b]=1.25*draw(TRUCK,147,j); } else { te[b]=0; tr[b]=0; }
      hs[b]=t0[b]-hire_[j]*inv; q[b]=in[DEMAND][1]; cost[b]=0;
      w[b]=95*12*mix_[j]*(1+con_[c][j])*S->wage; mk[b]=4.2*(sew[b]+S->water)+S->out;
      fixm[b]=(mnt_[j]*S->epc+pre_[j]*x)*1e6+(k==3?1.1e6:0);
      ji[b]=(int)ta[b]-2027; sta[k][j]=(f32)t0[b]; cpx[k][j]=(f32)cx[b];
    }
    for (int y=0;y<NY;y++) {
      f64 Y=2027+y, d=dis[y], u=inf[y], late=y>=2; const f32 *R=raw[y]+s,*F=form[y]+s,*E=elec[c][y]+s,*G=gas[y]+s,*O=co2[y]+s,*X=fx[c][y]+s;
      f64 wy[B], un[B], sx[B], qc[B];
      if (y<5) for (int b=0;b<m;b++) w[b]*=1+S->grow; else for (int b=0;b<m;b++) w[b]*=1+wg_[s+b];
      for (int b=0;b<m;b++) {
        q[b]*=1+g_[s+b]; qc[b]=mn(q[b],cap); wy[b]=w[b]*X[b];
        sx[b]=(F[b]+fre[y])*(1+sp_[s+b]);
        un[b]=675*R[b]+.62*O[b]+X[b]*(.35*S->el*E[b]+3.1*S->gas*G[b]+(mk[b]+.045*S->haz*(1+late*haz_[s+b]))*u);   /* local costs move with the local currency */
      }
      if (y>=NE) { for (int b=0;b<m;b++) cost[b]+=(qc[b]*un[b]+(q[b]-qc[b])*sx[b]+wy[b]+fixm[b]*u*X[b])*d; continue; }
      for (int b=0;b<m;b++) {
        f64 a=t0[b], op=cl(Y+1-a,0,1), ru=cl(mn(Y+1,a+.5)-mx(Y,a),0,1);
        f64 made=qc[b]*(op-ru*(1-ramp_[s+b]));
        f64 pc=cl(mn(mn(Y+1,a),2030.5)-Y,0,1);
        f64 hh=cl(mn(Y+1,a)-mx(Y,hs[b]),0,1);
        f64 th=cl(mn(Y+1,te[b])-mx(Y,a),0,1);
        f64 run=q[b]*pc*(F[b]+fre[y])+(q[b]*(1-pc)-made)*sx[b]+made*un[b]+(op+hh)*wy[b]+op*fixm[b]*u*X[b]+th*qc[b]*tr[b]*u;
        f64 s1=mx(mn(Y+1,ta[b])-mx(Y,T0),0)/(ta[b]-T0), s2=mx(mn(Y+1,a)-mx(Y,ta[b]),0)/(a-ta[b]);
        f64 fl=epc[b]*(ea[b]*s1+(1-ea[b])*s2)+(y==0?land:0)+(y==ji[b]?ex[b]:0);
        cost[b]+=(run+fl*gr[b]*u*1e6)*d;
      }
    }
    for (int b=0;b<m;b++) sav[k][s+b]=(f32)((buyn[s+b]-cost[b]+in[RESID][1]*cx[b]*1e6*rs)*1e-6);
  }
}

/* ---------- stage 3: the client's rule, exactly as recorded ---------- */
enum { MED, P05, P95, MEAN, BEAT, LOSS, ONTIME, INVOK, INVEST, STMED, NOUT };
static f64 res[NS][NOUT], tog[NS][NS]; static f32 tmp[NMAX];
f64 *EXPORT(results)(void){ return &res[0][0]; }
f64 *EXPORT(together)(void){ return &tog[0][0]; }
static f32 kth(f32 *a, int n, int k){
  int l=0,r=n-1; while (l<r) { f32 p=a[(l+r)>>1]; int i=l,j=r; while(i<=j){ while(a[i]<p)i++; while(p<a[j])j--; if(i<=j){f32 t=a[i];a[i]=a[j];a[j]=t;i++;j--;} } if(k<=j)r=j; else if(k>=i)l=i; else break; }
  return a[k];
}
static f64 quant(const f32 *a, int n, f64 p){
  for (int i=0;i<n;i++) tmp[i]=a[i]; f64 h=(n-1)*p; int k=(int)h; f64 v=kth(tmp,n,k), f=h-k; if (f>0) { f32 w=tmp[k+1]; for(int i=k+2;i<n;i++) if(tmp[i]<w) w=tmp[i]; v+=(w-v)*f; } return v;
}
static void score(int k, int n){
  f64 s=0; int bt=0,ls=0,ot=0,iv=0; const f32 *a=sav[k];
  for (int j=0;j<n;j++) { s+=a[j]; bt+=a[j]>0; ls+=a[j]<-20; ot+=sta[k][j]<=2030.5001f; iv+=cpx[k][j]<=175.0f; }
  f64 *r=res[k]; r[MED]=quant(a,n,.5); r[P05]=quant(a,n,.05); r[P95]=quant(a,n,.95); r[MEAN]=s/n; r[BEAT]=(f64)bt/n; r[LOSS]=(f64)ls/n; r[ONTIME]=(f64)ot/n; r[INVOK]=(f64)iv/n; r[STMED]=quant(sta[k],n,.5);
  const site *S=&SI[k]; f64 ov=in[OVER][1]<-5?.17:in[OVER][1], e=0;
  if (S->c==0 && off[k]>=.5) e+=in[OFCZ][1]; if (S->c==2 && off[k]>=.5) e+=in[OFPL][1];
  if (k==1) e+=in[PRET][1]+.1; if (k==4) e+=in[PRET][1]; if (k==5) e+=in[BRCO][1]; if (k==6) e+=3.4*in[SPUR][1];
  r[INVEST]=S->epc*(1+ov)+.18*S->land+e;
}
/* what: bit 8 = prices (or anything drawn once per future) changed, bits 0..7 = the sites to compute */
void EXPORT(run)(int n, int what){
  if (n>NMAX) n=NMAX;
  if (what&256) prices(n); else for (int i=0;i<NI;i++) table(i);
  for (int k=0;k<NS;k++) if (what&(1<<k)) { plant(k,n); score(k,n); }
}
void EXPORT(joint)(int n){
  for (int a=0;a<NS;a++) for (int b=0;b<NS;b++) { int x=0,y=0; for (int j=0;j<n;j++) { int l=sav[a][j]<0; x+=l; y+=l&(sav[b][j]<0); } tog[a][b]=x?(f64)y/x:0; }
}
/* one future, for "play": what was drawn */
static f64 one[8];
f64 *EXPORT(future)(int j){ one[0]=p0_[j]; one[1]=ren_[j]; one[2]=pl_[j]; one[3]=dl_[j]; one[4]=form[8][j]; f64 e=0; for(int k=0;k<NS;k++) e+=ofh[k][j]?(f64)(1<<k):0; one[5]=e; one[6]=buyn[j]*1e-6; one[7]=ramp_[j]; return one; }

/* ---------- the sociomap engine ---------- */
/* rows look at columns. Position: weighted average gap, row by row; the layout keeps the order of the gaps. Height: weighted average. */
static f64 tab[ROWS][OPT], wgt[ROWS], D[OPT][OPT], hgt[OPT], pos[OPT][2], ref[OPT][2], spread[OPT], info[8];
f64 *EXPORT(cells)(void){ return &tab[0][0]; }
f64 *EXPORT(weights)(void){ return wgt; }
f64 *EXPORT(gaps)(void){ return &D[0][0]; }
f64 *EXPORT(heights)(void){ return hgt; }
f64 *EXPORT(places)(void){ return &pos[0][0]; }
f64 *EXPORT(anchor)(void){ return &ref[0][0]; }
f64 *EXPORT(circles)(void){ return spread; }
f64 *EXPORT(tests)(void){ return info; }

static f64 stress(f64 d[OPT][OPT], int m, f64 X[OPT][2], int iters, f64 soft){
  int P=0, pi[OPT*OPT], pj[OPT*OPT]; f64 dl[OPT*OPT], g[OPT*OPT], h[OPT*OPT];
  for (int i=0;i<m;i++) for (int j=0;j<i;j++) { int k=P++; f64 v=d[i][j]; while (k>0 && dl[k-1]>v) { dl[k]=dl[k-1]; pi[k]=pi[k-1]; pj[k]=pj[k-1]; k--; } dl[k]=v; pi[k]=i; pj[k]=j; }
  f64 st=1, tie=P?1e-9*dl[P-1]:0;
  for (int it=0; it<=iters; it++) {
    f64 sg=0, sd=0, dd=0;
    for (int p=0;p<P;p++) { f64 a=X[pi[p]][0]-X[pj[p]][0], b=X[pi[p]][1]-X[pj[p]][1]; g[p]=root(a*a+b*b); sg+=g[p]*g[p]; sd+=g[p]*dl[p]; dd+=dl[p]*dl[p]; }
    /* equal gaps ask for no order: within a tie the shorter distance goes first. A table of whole marks is full of ties */
    for (int p=1;p<P;p++) for (int k=p; k>0 && dl[p]-dl[k-1]<=tie && g[k-1]>g[k]; k--) { f64 v=g[k]; g[k]=g[k-1]; g[k-1]=v; int a=pi[k], b=pj[k]; pi[k]=pi[k-1]; pj[k]=pj[k-1]; pi[k-1]=a; pj[k-1]=b; }
    /* monotone regression: the closest distances that keep the order of the gaps */
    f64 val[OPT*OPT]; int len[OPT*OPT], B_=0;
    for (int p=0;p<P;p++) { val[B_]=g[p]; len[B_]=1; B_++; while (B_>1 && val[B_-2]>val[B_-1]) { val[B_-2]=(val[B_-2]*len[B_-2]+val[B_-1]*len[B_-1])/(len[B_-2]+len[B_-1]); len[B_-2]+=len[B_-1]; B_--; } }
    int p=0; for (int b=0;b<B_;b++) for (int l=0;l<len[b];l++) h[p++]=val[b];
    f64 e=0; for (p=0;p<P;p++) e+=(g[p]-h[p])*(g[p]-h[p]); st=root(e/mx(sg,1e-12));
    if (it==iters) break;
    f64 sc=dd>0?sd/dd:1, hh=0; for (p=0;p<P;p++) { h[p]=soft*sc*dl[p]+(1-soft)*h[p]; hh+=h[p]*h[p]; }
    f64 nz=root(P/mx(hh,1e-12)); f64 Yn[OPT][2]={{0}};
    for (p=0;p<P;p++) { f64 r=g[p]>1e-9?h[p]*nz/g[p]:0; int i=pi[p], j=pj[p]; f64 a=X[i][0]-X[j][0], b=X[i][1]-X[j][1]; Yn[i][0]+=r*a; Yn[i][1]+=r*b; Yn[j][0]-=r*a; Yn[j][1]-=r*b; }
    for (int i=0;i<m;i++) { X[i][0]=Yn[i][0]/m; X[i][1]=Yn[i][1]/m; }
  }
  return st;
}
static void align(f64 X[OPT][2], f64 R[OPT][2], int m){          /* turn, mirror and move X onto R; size is kept */
  f64 cx=0,cy=0,rx=0,ry=0; for(int i=0;i<m;i++){cx+=X[i][0];cy+=X[i][1];rx+=R[i][0];ry+=R[i][1];} cx/=m;cy/=m;rx/=m;ry/=m;
  f64 a=0,b=0,c=0,d=0; for(int i=0;i<m;i++){ f64 x=X[i][0]-cx,y=X[i][1]-cy,u=R[i][0]-rx,v=R[i][1]-ry; a+=x*u+y*v; b+=x*v-y*u; c+=x*u-y*v; d+=x*v+y*u; }
  f64 n1=root(a*a+b*b), n2=root(c*c+d*d); int flip=n2>n1; f64 n=flip?n2:n1; if (n<1e-12) return; f64 co=flip?c/n:a/n, si=flip?d/n:b/n;
  for(int i=0;i<m;i++){ f64 x=X[i][0]-cx,y=(X[i][1]-cy)*(flip?-1:1); X[i][0]=co*x-si*y+rx; X[i][1]=si*x+co*y+ry; }
}
static f64 best(f64 d[OPT][OPT], int m, f64 X[OPT][2], int tries, int it, f64 soft, u32 st){
  f64 bs=9, Y_[OPT][2]; for (int t=0;t<tries;t++) { for(int i=0;i<m;i++){ Y_[i][0]=uni(st,t*64+i*2)-.5; Y_[i][1]=uni(st,t*64+i*2+1)-.5; } f64 s=stress(d,m,Y_,it,soft); if(s<bs){bs=s; for(int i=0;i<m;i++){X[i][0]=Y_[i][0];X[i][1]=Y_[i][1];}} } return bs;
}
static f64 kept(f64 d[OPT][OPT], f64 X[OPT][2], int m){            /* share of gap pairs whose order the layout keeps */
  f64 a[OPT*OPT],b[OPT*OPT]; int P=0,ok=0,all=0; for(int i=0;i<m;i++)for(int j=0;j<i;j++){a[P]=d[i][j];f64 x=X[i][0]-X[j][0],y=X[i][1]-X[j][1];b[P++]=root(x*x+y*y);}
  f64 top=0; for(int i=0;i<P;i++) top=mx(top,a[i]);
  for(int i=0;i<P;i++)for(int j=0;j<i;j++) if (ab(a[i]-a[j])>1e-9*top) {all++; ok+=(a[i]-a[j])*(b[i]-b[j])>0;} return all?(f64)ok/all:1;
}
#define NONE -1e6                    /* a missing cell: left out, never filled in */
static void gapsOf(int rows, int m, f64 d[OPT][OPT]){
  for(int i=0;i<m;i++) for(int j=0;j<=i;j++){ f64 a=0,W=0; for(int r=0;r<rows;r++) if (tab[r][i]>NONE && tab[r][j]>NONE) { a+=wgt[r]*ab(tab[r][i]-tab[r][j]); W+=wgt[r]; } d[i][j]=d[j][i]=W>0?a/W:0; }
}
#define SOFT 0.5
/* map of the sites with the futures as rows */
void EXPORT(mapFutures)(int n, int warm){
  for(int i=0;i<NS;i++){ hgt[i]=res[i][MEAN]; D[i][i]=0; for(int j=0;j<i;j++){ f64 s=0; for(int r=0;r<n;r++){ f32 v=sav[i][r]-sav[j][r]; s+=v<0?-v:v; } D[i][j]=D[j][i]=s/n; } }
  f64 X[OPT][2]; if (warm) { for(int i=0;i<NS;i++){X[i][0]=ref[i][0];X[i][1]=ref[i][1];} info[0]=stress(D,NS,X,120,SOFT); align(X,ref,NS); } else info[0]=best(D,NS,X,24,300,SOFT,700);
  for(int i=0;i<NS;i++){pos[i][0]=X[i][0];pos[i][1]=X[i][1];} info[1]=kept(D,X,NS);
}
/* map of a small table: people, criteria, or the table turned round */
void EXPORT(mapTable)(int rows, int m, int warm){
  gapsOf(rows,m,D);
  for(int i=0;i<m;i++){ f64 s=0,W=0; for(int r=0;r<rows;r++) if (tab[r][i]>NONE) { s+=wgt[r]*tab[r][i]; W+=wgt[r]; } hgt[i]=W>0?s/W:0; }
  f64 X[OPT][2]; if (warm) { for(int i=0;i<m;i++){X[i][0]=ref[i][0];X[i][1]=ref[i][1];} info[0]=stress(D,m,X,160,SOFT); align(X,ref,m); } else info[0]=best(D,m,X,24,300,SOFT,701);
  for(int i=0;i<m;i++){pos[i][0]=X[i][0];pos[i][1]=X[i][1];} info[1]=kept(D,X,m);
}
/* is the layout more than chance? 400 tables with every row shuffled; info[2] = how many fit as well, info[3] = the best of them */
void EXPORT(testChance)(int rows, int m, int futures, int times){
  f64 mine; { f64 X[OPT][2]; mine=best(D,m,X,4,120,SOFT,702); } int as=0; f64 lo=9, sum=0;
  for(int t=0;t<times;t++){
    f64 d[OPT][OPT], W[OPT][OPT]; for(int i=0;i<m;i++)for(int j=0;j<m;j++)d[i][j]=W[i][j]=0;
    for(int r=0;r<rows;r++){ f64 v[OPT]; for(int i=0;i<m;i++) v[i]=futures?sav[i][r]:tab[r][i]; f64 w=futures?1:wgt[r];
      for(int i=m-1;i>0;i--){ int k=(int)(uni(710+t,r*16+i)*(i+1)); f64 x=v[i];v[i]=v[k];v[k]=x; }
      for(int i=0;i<m;i++)for(int j=0;j<i;j++) if (v[i]>NONE && v[j]>NONE) { d[i][j]+=w*ab(v[i]-v[j]); W[i][j]+=w; } }
    for(int i=0;i<m;i++)for(int j=0;j<i;j++){d[i][j]=W[i][j]>0?d[i][j]/W[i][j]:0;d[j][i]=d[i][j];}
    f64 X[OPT][2], s=best(d,m,X,4,120,SOFT,702); as+=s<=mine; sum+=s; if(s<lo)lo=s; }
  info[2]=as; info[3]=lo; info[4]=sum/times; info[5]=mine;
}
/* how far a column moves when the people who look are drawn again (rows come in groups, one group a person) */
void EXPORT(testRedraw)(int groups, int per, int m, int times){
  f64 keep[ROWS]; int rows=groups*per; for(int r=0;r<rows;r++) keep[r]=wgt[r]; static f64 mv[OPT][400]; if(times>400)times=400;
  for(int t=0;t<times;t++){ for(int r=0;r<rows;r++) wgt[r]=0; for(int g=0;g<groups;g++){ int k=(int)(uni(1200+t,g)*groups); for(int p=0;p<per;p++) wgt[k*per+p]+=keep[k*per+p]; }
    f64 d[OPT][OPT],X[OPT][2]; f64 W=0; for(int r=0;r<rows;r++) W+=wgt[r]; if (W<=0) { for(int i=0;i<m;i++) mv[i][t]=0; continue; }
    gapsOf(rows,m,d); for(int i=0;i<m;i++){X[i][0]=pos[i][0];X[i][1]=pos[i][1];} stress(d,m,X,80,SOFT); align(X,pos,m);
    for(int i=0;i<m;i++){ f64 a=X[i][0]-pos[i][0],b=X[i][1]-pos[i][1]; mv[i][t]=root(a*a+b*b); } }
  for(int r=0;r<rows;r++) wgt[r]=keep[r];
  for(int i=0;i<m;i++){ for(int a=1;a<times;a++){ f64 v=mv[i][a]; int k=a; while(k>0&&mv[i][k-1]>v){mv[i][k]=mv[i][k-1];k--;} mv[i][k]=v; } spread[i]=mv[i][(int)(times*.667)]; }
}
/* do the gaps keep their order under other price links? info[6] = worst rank agreement among the three versions */
void EXPORT(testLinks)(int n){
  f64 d[3][OPT*OPT]; int was=cor, P=0;
  for(int v=0;v<3;v++){ cor=v; prices(n); P=0; for(int k=0;k<NS;k++) plant(k,n); for(int i=0;i<NS;i++)for(int j=0;j<i;j++){ f64 s=0; for(int r=0;r<n;r++) s+=ab((f64)sav[i][r]-sav[j][r]); d[v][P++]=s/n; } }
  cor=was; f64 rk[3][OPT*OPT], lo=1; for(int v=0;v<3;v++) for(int i=0;i<P;i++){ rk[v][i]=0; for(int j=0;j<P;j++) rk[v][i]+=d[v][j]<d[v][i]; }
  for(int a=0;a<3;a++)for(int b=0;b<a;b++){ f64 s=0; for(int i=0;i<P;i++) s+=(rk[a][i]-rk[b][i])*(rk[a][i]-rk[b][i]); f64 r=1-6*s/(P*((f64)P*P-1)); if(r<lo)lo=r; }
  info[6]=lo;
}

/* ---------- fingerprint: SHA-256 over the inputs and every result ---------- */
static u32 H[8]; static u8 dig[32];
static const u32 K[64]={0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2};
#define RR(x,n) (((x)>>(n))|((x)<<(32-(n))))
static void blk(const u8 *p){ u32 w[64]; for(int i=0;i<16;i++) w[i]=(u32)p[i*4]<<24|(u32)p[i*4+1]<<16|(u32)p[i*4+2]<<8|p[i*4+3];
  for(int i=16;i<64;i++){ u32 a=w[i-15],b=w[i-2]; w[i]=w[i-16]+(RR(a,7)^RR(a,18)^(a>>3))+w[i-7]+(RR(b,17)^RR(b,19)^(b>>10)); }
  u32 a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
  for(int i=0;i<64;i++){ u32 t=h+(RR(e,6)^RR(e,11)^RR(e,25))+((e&f)^(~e&g))+K[i]+w[i], v=(RR(a,2)^RR(a,13)^RR(a,22))+((a&b)^(a&c)^(b&c)); h=g;g=f;f=e;e=d+t;d=c;c=b;b=a;a=t+v; }
  H[0]+=a;H[1]+=b;H[2]+=c;H[3]+=d;H[4]+=e;H[5]+=f;H[6]+=g;H[7]+=h; }
static u8 bf[64]; static u64 tot;
static void feed(const void *v, u32 n){ const u8 *p=v; while(n--){ bf[tot++&63]=*p++; if((tot&63)==0) blk(bf); } }
u8 *EXPORT(fingerprint)(int n){
  static const u32 I[8]={0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19}; for(int i=0;i<8;i++) H[i]=I[i]; tot=0;
  feed(&SEED,8); feed(&n,4); feed(in,sizeof in); feed(off,sizeof off);
  for(int k=0;k<NS;k++){ feed(sav[k],n*4); feed(sta[k],n*4); feed(cpx[k],n*4); }
  feed(pos,NS*16); feed(hgt,NS*8);
  u64 b=tot*8; u8 o=0x80; feed(&o,1); o=0; while((tot&63)!=56) feed(&o,1); for(int i=7;i>=0;i--){ o=(u8)(b>>(i*8)); feed(&o,1); }
  for(int i=0;i<8;i++) for(int j=0;j<4;j++) dig[i*4+j]=(u8)(H[i]>>(24-8*j)); return dig;
}
