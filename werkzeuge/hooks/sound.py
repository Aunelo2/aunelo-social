# Soundtrack für die Hook-Reels (13 s). Aufruf: python3 sound.py out.wav '<json>'
# json: {"hits":[Zeiten der Hook-Zeilen], "special":"clock"|"counter"|"ring"|null, "good":bool}
import numpy as np, sys, json
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
SR=44100; TOTAL=13.0; N=int(SR*TOTAL)
T=dict(stack=3.0, turn=6.6, end=10.0)
cfg=json.loads(sys.argv[2]) if len(sys.argv)>2 else {"hits":[0,.75,1.5],"special":None}
rng=np.random.default_rng(3); L=np.zeros(N); R=np.zeros(N)
def t_(d): return np.arange(int(SR*d))/SR
def env(n,a=.01,r=.3,c=4):
    e=np.ones(n); na=max(1,int(SR*a)); e[:na]=np.linspace(0,1,na); return e*np.exp(-c*np.arange(n)/max(1,int(SR*r)))
def add(s,at,g=1.,pan=0.):
    i=int(at*SR)
    if i>=N or i<0: return
    j=min(N,i+len(s)); s=s[:j-i]*g; L[i:j]+=s*(1-max(0,pan)); R[i:j]+=s*(1+min(0,pan))
def lp(x,f): return sosfilt(butter(2,f,'low',fs=SR,output='sos'),x)
def hp(x,f): return sosfilt(butter(2,f,'high',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'band',fs=SR,output='sos'),x)
def hz(m): return 440*2**((m-69)/12)
def pad(notes,d,br=.3):
    t=t_(d); x=np.zeros_like(t)
    for m in notes:
        for det in (-.12,.12):
            ph=2*np.pi*hz(m)*(1+det/100)*t; x+=np.sin(ph)+br*.5*np.sin(2*ph)+br*.25*np.sin(3*ph)
    return lp(x*np.minimum(1,t/.3)*np.minimum(1,(d-t)/.3)/len(notes),2200)
def pluck(m,d=.6,b=.5):
    t=t_(d); f=hz(m); x=np.sin(2*np.pi*f*t)+b*np.sin(4*np.pi*f*t)*np.exp(-t*12)+.2*np.sin(6*np.pi*f*t)*np.exp(-t*20)
    return x*env(len(t),.003,d*.5,5)
def kick():
    t=t_(.3); f=110*np.exp(-t*18)+45; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*11)
def boom():  # tiefer Einschlag für Hook-Zeilen
    t=t_(.9); f=70*np.exp(-t*6)+32; return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4.5)+lp(rng.standard_normal(len(t)),900)*np.exp(-t*25)*.6
def hat(): t=t_(.06); return hp(rng.standard_normal(len(t)),7000)*np.exp(-t*70)
def snare(): t=t_(.2); return bp(rng.standard_normal(len(t)),1500,6000)*np.exp(-t*22)+np.sin(2*np.pi*190*t)*np.exp(-t*30)*.5
def whoosh(d=.6,up=True):
    t=t_(d); n=rng.standard_normal(len(t)); lo,hi=(400,6000) if up else (6000,400); out=np.zeros_like(t); seg=10; k=len(t)//seg
    for s in range(seg):
        fc=lo+(hi-lo)*(s/seg); x=bp(n,max(80,fc*.6),min(15000,fc*1.4)); out[s*k:(s+1)*k]=x[s*k:(s+1)*k]
    return out*np.sin(np.pi*t/d)**2
def blip(m,d=.22): t=t_(d); return (np.sin(2*np.pi*hz(m)*t)+.35*np.sin(2*np.pi*hz(m+12)*t))*env(len(t),.003,.1,6)
def buzz(d=.35):  # Vibration
    t=t_(d); return lp(np.sign(np.sin(2*np.pi*150*t))*(np.sin(2*np.pi*12*t)>-.3),500)*np.sin(np.pi*t/d)
def tick(m): t=t_(.3); return (np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m+19)*t)*np.exp(-t*15))*env(len(t),.002,.14,5)
def clock_tick(): t=t_(.04); return hp(rng.standard_normal(len(t)),3000)*np.exp(-t*150)
def ringtone(d):
    t=t_(d); g=((t%1.0)<.45).astype(float); x=(np.sin(2*np.pi*hz(81)*t)+np.sin(2*np.pi*hz(76)*t))*(np.sin(2*np.pi*20*t)>0)*g
    return lp(x,4000)*.5
BEAT=60/120
# Teil 1 (0–6,6 s): dunkel, treibend, steigert sich; ab Stack Beat dazu
for i,ch in enumerate([[57,60,64],[53,57,60],[55,59,62]]):
    add(pad(ch,2.2,.2),i*2.2,.09)
b=0.
while b<T['turn']-.05:
    t=t_(BEAT/2); m=45 if b<4.4 else 43
    s=lp(np.sign(np.sin(2*np.pi*hz(m)*t))*.6+np.sin(2*np.pi*hz(m)*t),600)*env(len(t),.004,.16,4)
    add(s,b,.11*min(1,b/2+.4)); b+=BEAT/2
k=T['stack']
while k<T['turn']-.05:
    add(kick(),k,.2); add(hat(),k+BEAT/2,.05)
    if int((k-T['stack'])/BEAT)%2==1: add(snare(),k,.07)
    k+=BEAT
add(whoosh(1.2,True),T['turn']-1.15,.07)
# Teil 2 (6,6–13 s): hell, C-Dur
prog=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]]; bar=4*BEAT; st=T['turn']; q=0
while st+q*bar<TOTAL:
    ch=prog[q%4]; s0=st+q*bar
    add(pad(ch[1:],bar+.3,.35),s0,.08); add(lp(np.sin(2*np.pi*hz(ch[0])*t_(bar))*env(int(SR*bar),.02,bar,1.2),400),s0,.15)
    arp=[ch[1]+12,ch[2]+12,ch[3]+12,ch[2]+12]
    for s in range(8): add(pluck(arp[s%4],.45),s0+s*BEAT/2,.055,pan=.3 if s%2 else -.3)
    for s in range(4): add(kick(),s0+s*BEAT,.2 if s in(0,2) else .1); add(hat(),s0+s*BEAT+BEAT/2,.045)
    q+=1
# Effekte
for h in cfg['hits']: add(boom(),h,.32); add(whoosh(.25,True),h-.2,.05)
sp=cfg.get('special')
if sp=='clock':
    for i in range(6): add(clock_tick(),.02+i*.5,.25)
if sp=='counter':
    for i in range(18): add(blip(84+(i%3),.12),.15+2.1*(i/18)**.8,.035)
if sp=='ring': add(ringtone(2.9),0,.16)
add(whoosh(.3,False),T['stack']-.15,.09); add(boom(),T['stack'],.22)
for i in range(4):
    a=T['stack']+.3+i*.55
    if cfg.get('good'): add(pluck(79+i*2,.5,.3)+pluck(86+i*2,.5,.3),a+.12,.07)
    else: add(buzz(),a,.06); add(blip(76-i),a+.1,.08,pan=.2 if i%2 else -.2)
add(snare(),T['stack']+.3+3*.55+.55,.12)
add(whoosh(.5,True),T['turn']-.05,.11)
for i,m in enumerate([79,83,86]): add(tick(m),T['turn']+.8+i*.42,.11)
add(whoosh(.6,True),T['end']-.05,.1)
for j,m in enumerate([67,72,76,79,84]): add(pluck(m,1.5,.25),T['end']+.3+j*.05,.06)
add(tick(88),T['end']+.95,.07)
fade=np.ones(N); nf=int(SR*1.2); fade[-nf:]=np.linspace(1,0,nf)**1.5; L*=fade; R*=fade
peak=max(np.abs(L).max(),np.abs(R).max()); stt=np.stack([L,R],1)*(.75/peak); stt=np.tanh(stt*1.3)/np.tanh(1.3)
wavfile.write(sys.argv[1],SR,(stt*32767).astype(np.int16)); print('ok')
