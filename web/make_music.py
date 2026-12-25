"""Placeholder stems for the Music Player, made with numpy. Run: python3 make_music.py
It never writes over a file that is already there, so uploaded music is safe."""
import numpy as np, subprocess, wave, os
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; rng=np.random.default_rng(7)
def t(d): return np.arange(int(d*SR))/SR
def hz(m): return 440*2**((m-69)/12)
def filt(x,f,kind='lowpass',o=2): return sosfilt(butter(o,f,kind,fs=SR,output='sos'),x)
def noise(d): return rng.uniform(-1,1,int(d*SR))
def adsr(n,a=.005,r=.05):
    e=np.ones(n); A=min(n,int(a*SR)); R=min(n,int(r*SR)); e[:A]*=np.linspace(0,1,A); e[n-R:]*=np.linspace(1,0,R); return e
def kick(d=.35,f0=150,f1=48,drive=1.6):
    x=t(d); f=f1+(f0-f1)*np.exp(-x*35); return np.tanh(drive*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*9))*adsr(len(x),.001,.04)
def clap():
    x=t(.22); e=np.exp(-x*22)+sum(np.where((x>s),np.exp(-(x-s)*180),0) for s in (0,.011,.022)); return filt(noise(.22),[900,4500],'bandpass')*e*.6
def snare():
    x=t(.2); return (filt(noise(.2),1500,'highpass')*np.exp(-x*25)*.7+np.sin(2*np.pi*190*x)*np.exp(-x*30)*.6)
def hat(d=.05,dec=90): return filt(noise(d),7000,'highpass')*np.exp(-t(d)*dec)*adsr(int(d*SR),.001,.01)
def shaker(d=.09): x=t(d); return filt(noise(d),[4500,10000],'bandpass')*np.sin(np.pi*x/d)**2
def rim(): x=t(.06); return (np.sin(2*np.pi*1700*x)+filt(noise(.06),2000,'highpass'))*np.exp(-x*90)*.5
def saw(f,d,det=(0,)):
    x=t(d); return sum(2*((x*f*2**(c/1200)+rng.random())%1)-1 for c in det)/len(det)
def pad(ms,d,cut=1400,a=.3,r=.4):
    y=sum(saw(hz(m),d,(-9,0,9)) for m in ms)/len(ms); return filt(y,cut)*adsr(len(y),a,r)
def epiano(m,d):
    x=t(d); f=hz(m); return np.sin(2*np.pi*f*x+1.2*np.exp(-x*5)*np.sin(2*np.pi*f*x))*np.exp(-x*2.2)*adsr(len(x),.004,.08)
def organ(ms,d):
    x=t(d); y=sum(np.sin(2*np.pi*hz(m)*h*x)*g for m in ms for h,g in ((1,1),(2,.55),(3,.3),(4,.2))); return y/len(ms)*np.exp(-x*5)*adsr(len(x),.004,.05)
def logdrum(m,d=.42):
    x=t(d); f=hz(m)*(1+.9*np.exp(-x*45)); ph=2*np.pi*np.cumsum(f)/SR
    return np.tanh(2.6*(np.sin(ph)+.35*np.sin(2*ph)*np.exp(-x*14)))*np.exp(-x*5.5)*adsr(len(x),.002,.06)
def sub(m,d): x=t(d); w=2*np.pi*hz(m)*x; return (np.tanh(2.4*np.sin(w))+.3*np.sin(2*w)+.2*np.sin(3*w))*.8*adsr(len(x),.005,.05)
def pluck(m,d=1.6,bright=.5,decay=.996):
    N=int(SR/hz(m)); buf=rng.uniform(-1,1,N); buf=(1-bright)*np.convolve(buf,np.ones(5)/5,'same')+bright*buf; n=int(d*SR); y=np.zeros(n); y[:N]=buf
    for i in range(N,n): y[i]=decay*.5*(y[i-N]+y[i-N-1])
    return y*adsr(n,.001,.1)
def fiddle(m,d):
    x=t(d); v=1+.006*np.sin(2*np.pi*5.5*x)*np.clip(x*2,0,1); ph=np.cumsum(hz(m)*v)/SR; return filt(2*(ph%1)-1,[300,3200],'bandpass')*adsr(len(x),.25,.3)
def xylo(m,d=.7):
    x=t(d); f=hz(m); return (np.sin(2*np.pi*f*x)*np.exp(-x*7)+.45*np.sin(2*np.pi*f*3.0*x)*np.exp(-x*18)+.2*np.sin(2*np.pi*f*6.1*x)*np.exp(-x*40))*adsr(len(x),.001,.05)
def vox(m,d=.25,vowel=(800,1150)):
    y=saw(hz(m),d,(-6,6)); return sum(filt(y,[v*.85,v*1.15],'bandpass') for v in vowel)*adsr(len(y),.01,.05)*2
def whoosh(d): x=t(d); return filt(noise(d),[500,3000],'bandpass')*(x/d)**2*adsr(len(x),.01,.02)

# Stems: each sound remembers which instrument made it, so a remix can take parts out or add them.
LAST=None
STEM={**{k:'drums' for k in 'kick clap snare hat shaker rim whoosh'.split()},**{k:'bass' for k in 'logdrum sub'.split()},
      **{k:'chords' for k in 'pad organ pluck'.split()},**{k:'tune' for k in 'saw fiddle xylo vox epiano'.split()}}
def tag(fn):
    def w(*a,**k):
        global LAST
        y=fn(*a,**k); LAST=fn.__name__; return y
    return w
for _n in 'kick clap snare hat shaker rim pad epiano organ logdrum sub pluck fiddle xylo vox whoosh saw'.split(): globals()[_n]=tag(globals()[_n])
class Loop:
    def __init__(s,bpm,bars,beats=4,swing=0):
        s.beat=60/bpm; s.bar=s.beat*beats; s.n=int(round(s.bar*bars*SR)); s.bars=bars; s.sw=swing
        s.duck=np.ones(s.n); s.st={k:np.zeros((3,2,s.n)) for k in ('drums','bass','chords','tune')}  # dry, ducked, reverb send
    def at(s,bar,step):  # step counts 16th notes
        sw=s.sw*s.beat/4 if int(step)%2 else 0
        return bar*s.bar+step*s.beat/4+sw
    def add(s,sig,time,g=1,pan=0,rv=0,duck=False,stem=None):
        i=int(time*SR)%s.n; idx=(i+np.arange(len(sig)))%s.n  # tails wrap so the loop is seamless
        buf=s.st[stem or STEM[LAST]]
        for c,p in enumerate((1-max(0,pan),1+min(0,pan))):
            np.add.at(buf[1 if duck else 0][c],idx,sig*g*p); np.add.at(buf[2][c],idx,sig*g*p*rv)
    def pump(s,time,depth=.6,rel=.22):
        i=int(time*SR); n=int(rel*SR); idx=(i+np.arange(n))%s.n; s.duck[idx]=np.minimum(s.duck[idx],1-depth*(1-np.linspace(0,1,n)**2))
    def save(s,name,room=1.4,wet=.25,level=-13):
        x=t(room); stems={}
        irs=[filt(rng.standard_normal(len(x))*np.exp(-x*5/room),5000) for c in range(2)]
        for k,(dry,ducked,send) in s.st.items():
            out=dry+ducked*s.duck
            for c in range(2):
                tail=fftconvolve(send[c],irs[c]/np.sqrt((irs[c]**2).sum())); w=tail[:s.n].copy(); w[:len(tail)-s.n]+=tail[s.n:]; out[c]+=w*wet*2
            for c in range(2):
                d=filt(np.tile(out[c],2),28,'highpass')
                if name not in ('indie_folk','whimsy'):  # tilt for phone speakers: less deep bass, more snap
                    d=d-.5*filt(d,110)+.6*filt(d,[250,900],'bandpass')+1.6*filt(d,2500,'highpass')
                out[c]=d[s.n:]
            stems[k]=out
        mix=sum(stems.values()); gain=10**(level/20)/np.sqrt((mix**2).mean()); gain*=min(1,.95/np.abs(mix*gain).max())
        os.makedirs(f'music/{name}',exist_ok=True)
        for k,out in stems.items():
            path=f'music/{name}/{k}.mp3'
            if os.path.exists(path): print('kept',path); continue
            with wave.open('/tmp/m.wav','wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out*gain,-1,1).T*32767).astype('<i2').tobytes())
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/m.wav','-b:a','128k',path],check=True)
            print(path,round(s.n/SR,1),'s',round(float(np.sqrt(((out*gain)**2).mean())),3))

def amapiano():
    L=Loop(112,12,swing=.18); ch=[[57,60,64,67,71],[53,57,60,64,67],[50,53,57,60,64],[52,55,59,62,66]]; roots=[33,29,38,40]
    for b in range(12):
        c=b%4
        L.add(pad(ch[c],L.bar,1100,.5,.6),L.at(b,0),.16,rv=.6,duck=True)
        for s,n in ((0,0),(3,2),(6,3),(10,1),(13,4)): L.add(epiano(ch[c][n]+12,.9),L.at(b,s),.14,(-1)**n*.3,.5)
        for s in range(16): L.add(shaker(),L.at(b,s),[.22,.09,.15,.09][s%4],.35,.1)
        for s in (0,4,8,12): L.add(kick(.3,90,45,1),L.at(b,s),.45); L.pump(L.at(b,s),.35)
        for s in (4,12): L.add(rim(),L.at(b,s),.3,-.3,.4)
        if b>1:
            for s,o in ([(3,0),(6,0),(11,12),(14,7)] if b%2==0 else [(2,0),(7,7),(9,0),(11,0),(14,12),(15,10)]): L.add(logdrum(roots[c]+o),L.at(b,s),.55,rv=.08)
    L.save('amapiano',1.8,.3,-15)
def moombahton():
    L=Loop(112,12); roots=[38,38,34,36]; lead=[74,74,77,74,81,79,77,72]
    for b in range(12):
        c=b%4; build=b==7
        L.add(pad([roots[c]+24,roots[c]+(27 if c<2 else 28),roots[c]+31],L.bar,1600,.05,.2),L.at(b,0),.2,rv=.3,duck=True)
        for s in (0,4,8,12): L.add(kick(.34,170,46,2.4),L.at(b,s),.95); L.pump(L.at(b,s),.8,.25)
        for s in (3,6,11,14): L.add(snare(),L.at(b,s),.55,rv=.15); L.add(clap(),L.at(b,s),.3,rv=.2)
        for s in range(0,16,2): L.add(hat(),L.at(b,s),.25 if s%4 else .12,.25)
        for s in (0,3,6,8,11,14): L.add(sub(roots[c],.2),L.at(b,s),.55,duck=True)
        if b>=4 and not build:
            for i,s in enumerate((0,3,6,8,11,12,14)):
                n=lead[(i+c)%8]; L.add(filt(saw(hz(n),.17,(-18,0,18)),3800)*adsr(int(.17*SR),.005,.05),L.at(b,s),.3,(-1)**i*.35,.25,True)
        for s in (2,10): L.add(vox(62+(c==3),.16,(600,1000)),L.at(b,s),.3,.2,.3)
        if build:
            for k in range(16): L.add(snare(),L.at(b,k),.12+k*.03)
            L.add(whoosh(L.bar),L.at(b,0),.5)
    L.save('moombahton',1.0,.22,-11)
def folk():
    L=Loop(82,10,swing=.12); ch=[[43,50,55,59,62,67],[40,47,52,55,59,64],[36,48,52,55,60,64],[38,45,50,57,62,66]]; order=[0,0,1,1,2,2,0,3,2,3]
    for b,c in enumerate(order):
        v=ch[c]
        for s,n in ((0,0),(2,3),(4,4),(6,2),(8,1),(10,3),(12,5),(14,4)): L.add(pluck(v[n],2.2,.35,.997),L.at(b,s),.45 if s%8==0 else .3,-.25+n*.08,.3)
        for s in (4,12): L.add(shaker(.22),L.at(b,s),.16,.2,.3)
        L.add(sub(v[0],L.beat*1.6)*np.exp(-t(L.beat*1.6)*1.5),L.at(b,0),.2)
    for b,line in ((2,[(0,71,8),(8,67,8)]),(3,[(0,64,12)]),(4,[(0,67,6),(6,69,2),(8,72,8)]),(5,[(0,71,6),(6,69,10)]),(7,[(0,66,8),(8,69,8)]),(8,[(0,67,16)])):
        for s,n,l in line: L.add(fiddle(n,l*L.beat/4),L.at(b,s),.13,.3,.8)
    for b in (6,7,8,9):
        for i,s in enumerate(range(1,16,2)): L.add(pluck(ch[order[b]][3+i%3]+12,.5,1,.99),L.at(b,s),.09,.55,.3)
    if True:  # soft road beat (off when the song starts)
        for b in range(10):
            for st in (0,8): L.add(kick(.3,100,50,1),L.at(b,st),.4)
            for st in (4,12): L.add(clap(),L.at(b,st),.22,rv=.3)
            for st in range(0,16,2): L.add(shaker(),L.at(b,st),.14,.3)
    L.save('indie_folk',2.0,.3,-17)
def house():
    L=Loop(126,16,swing=.1); ch=[[57,60,64,67],[62,65,69,72],[55,59,62,65],[60,64,67,71]]; roots=[33,38,31,36]
    for b in range(16):
        c=(b//1)%4; brk=b in (7,)
        if not brk:
            for s in (0,4,8,12): L.add(kick(.32,140,47,1.8),L.at(b,s),.85); L.pump(L.at(b,s),.7,.28)
        for s in (4,12): L.add(clap(),L.at(b,s),.6,rv=.35)
        for s in (2,6,10,14): L.add(hat(.16,22),L.at(b,s),.3,.2)
        for s in range(16): L.add(hat(),L.at(b,s),.1 if s%2 else .05,-.3)
        for s in (0,3,6,10): L.add(organ(ch[c],.3),L.at(b,s),.34,-.15,.3,True)
        for s,o in ((2,0),(6,0),(7,12),(10,0),(14,7)): L.add(sub(roots[c]+o,.17),L.at(b,s),.45,duck=True)
        L.add(pad([n+12 for n in ch[c]],L.bar,2200,.6,.5),L.at(b,0),.13,rv=.8,duck=True)
        if b>=8:
            for s,n,d,v in ((0,ch[c][2]+12,.55,(800,1150)),(7,ch[c][3]+12,.2,(450,800)),(10,ch[c][1]+12,.5,(700,1100))): L.add(vox(n,d,v),L.at(b,s),.26,.15,.7,True)
        if brk: L.add(whoosh(L.bar),L.at(b,0),.45)
    L.save('chicago_house',2.2,.32,-12)
def jersey():
    L=Loop(140,16); ch=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]]; roots=[36,31,33,29]
    hook=[[(0,76),(3,76),(6,79),(10,76),(12,74)],[(0,74),(3,74),(6,71),(10,74)],[(0,72),(3,72),(6,76),(10,72),(12,71)],[(0,69),(4,72),(8,74),(12,76)]]
    for b in range(16):
        c=b%4; drop=b>=4
        for s in (0,4,8,11,14): L.add(kick(.3,160,44,3.2),L.at(b,s),1.0 if drop else .6); L.pump(L.at(b,s),.75,.2)
        if drop:
            for s,l in ((0,3),(4,3),(8,2),(11,2),(14,2)): L.add(sub(roots[c],l*L.beat/4),L.at(b,s),.6)
        for s in (4,12): L.add(clap(),L.at(b,s),.5,rv=.2)
        for s in range(0,16,2): L.add(hat(),L.at(b,s),.16,.3)
        for s in (2,6,10,13,15) if drop else (6,14):  # bed squeak
            x=t(.09); L.add(filt(np.sign(np.sin(2*np.pi*np.cumsum(900+500*np.sin(np.pi*x/.09))/SR)),2500)*adsr(len(x),.01,.03),L.at(b,s),.07,-.4,.2)
        L.add(pad(ch[c],L.bar,2500,.02,.1),L.at(b,0),.22,rv=.3,duck=True)
        for i,(s,n) in enumerate(hook[c]):
            L.add(vox(n-12,.22,(750,1200) if i%2 else (400,2000)),L.at(b,s),.45,rv=.35); L.add(epiano(n,.4),L.at(b,s),.14,.2,.3)
        if b%4==3:
            for s in (12,13,14,15): L.add(vox(hook[c][-1][1]-12,.07),L.at(b,s),.35,(-1)**s*.4)
    L.save('jersey_club',1.0,.2,-10.5)
def silk():
    L=Loop(96,16,beats=3); ch=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]]
    mel=[[76,79,84],[83,81,76],[81,77,84],[83,79,74],[84,88,86],[84,81,76],[77,81,89],[86,83,79]]
    for b in range(16):
        c=b%4
        L.add(pad(ch[c],L.bar+.5,900,.7,.9),L.at(b,0),.18,rv=.9)
        L.add(pluck(ch[c][0]-12,2,.2),L.at(b,0),.3,-.2,.4,stem='bass')
        for s in (4,8): L.add(pluck(ch[c][1],1.2,.3),L.at(b,s),.14,.2,.5); L.add(pluck(ch[c][2],1.2,.3),L.at(b,s)+.02,.14,.3,.5)
        for i,n in enumerate(mel[b%8]): L.add(xylo(n),L.at(b,i*4),.26 if i else .34,-.3+i*.3,.55)
        if b%4==3:
            for i,n in enumerate((72,76,79,84,88,91)): L.add(xylo(n+(2 if c==3 else 0)-(1 if n+2==93 else 0),.5),L.at(b,8)+i*.07,.13,-.6+i*.24,.8)
    if True:  # light spinning beat (off when the song starts)
        for b in range(16):
            L.add(kick(.3,90,48,1),L.at(b,0),.35)
            for st in (4,8): L.add(shaker(.12),L.at(b,st),.2,.3,.3)
            for st in (2,6,10): L.add(hat(),L.at(b,st),.08,-.3,.3)
    L.save('whimsy',2.8,.4,-17)
if __name__=='__main__':
    for f in (amapiano,moombahton,folk,house,jersey,silk): f()
