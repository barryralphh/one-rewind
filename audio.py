import json,re,sys,subprocess,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro(sys.argv[1],sys.argv[2]);SR=24000;N=135*SR;rng=np.random.RandomState(3)
V={'nar':('af_bella',1.0),'jay':('am_michael',1.04),'nia':('af_heart',1.14),'max':('am_adam',1.0)}
voice=np.zeros(N,np.float32);words=[]
def say(text,name,speed,pitch):
    a,sr=k.create(text,voice=name,speed=speed/pitch,lang='en-us');assert sr==SR
    nz=np.where(np.abs(a)>.01)[0];a=a[nz[0]:nz[-1]+400]
    return np.interp(np.arange(0,len(a),pitch),np.arange(len(a)),a).astype(np.float32)
for start,who,text,room in json.load(open('lines.json')):
    name,pitch=V[who];a=say(text,name,1.0,pitch);s=1.0
    if len(a)/SR>room: s=min(1.5,len(a)/SR/room*1.03);a=say(text,name,s,pitch)
    print(f'{start:6} {who} {len(a)/SR:.2f}/{room}s x{s:.2f}',flush=True)
    i=int(start*SR);voice[i:i+len(a)]+=a[:N-i]
    w=text.split();cost=[len(re.sub(r"\W",'',x))+2+(5 if x[-1] in '.?!' else 2 if x[-1]==',' else 0) for x in w];t=start
    for x,c in zip(w,cost):
        d=len(a)/SR*c/sum(cost);words.append([round(t,3),round(t+d,3),x.strip('.,').upper() if x.isupper() else x.strip('.,').lower(),who]);t+=d
json.dump(words,open('out/words.json','w'))
music=np.zeros(N,np.float32);fx=np.zeros(N,np.float32)
def add(buf,at,a,g=1.0):
    i=int(at*SR);a=a[:max(0,N-i)];buf[i:i+len(a)]+=a*g
def tt(d):return np.arange(int(d*SR))/SR
def note(f,d,decay=4,h=(1,.35,.15)):
    t=tt(d);return sum(a*np.sin(2*np.pi*f*(n+1)*t) for n,a in enumerate(h))*np.exp(-t*decay)*np.minimum(1,t*200)
def pad(fs,d):
    t=tt(d);e=np.minimum(1,t/1.2)*np.minimum(1,(d-t)/1.2)
    return sum(np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.003*t)+.2*np.sin(2*np.pi*f*.999*3*t) for f in fs)*e/len(fs)
def noise(d,decay):t=tt(d);return rng.randn(len(t))*np.exp(-t*decay)
def sweep(f0,f1,d):t=tt(d);return np.sin(2*np.pi*np.cumsum(np.linspace(f0,f1,len(t)))/SR)
def kick():t=tt(.18);return np.sin(2*np.pi*(90*t-150*t*t))*np.exp(-t*18)
# 0-17 playful electronic + ticking; 17-39 comedy percussion
arp=[523,659,784,659,587,740,880,740]
for i in range(68): add(music,i*.25,note(arp[i%8],.24,12,(1,0,.3)),.5); i%4==0 and add(music,i*.25,kick(),.8)
for i in range(34): add(fx,i*.5,noise(.02,260),.35)
for i in range(88):
    t=17+i*.25; i%4==0 and add(music,t,kick()); i%4==2 and add(music,t,noise(.12,35),.3); add(music,t,noise(.03,150),.15)
    i%2==0 and add(music,t,note([196,247,294,247,220,277,330,277][(i//2)%8],.3,9),.45)
# 39-58 warm piano
for i in range(38): add(music,39+i*.5,note([262,330,392,494,220,262,330,392,175,220,262,330,196,247,294,392][i%16],1.4,2.6),.6)
# 58-73.3 rising suspense (hard cut at 73.3)
for i,t in enumerate(np.arange(58,73.3,.5)): add(music,t,note(110*2**((i//4)/12),.45,6,(1,.6,.4)),.25+i*.018)
s=pad([110,131,156],15.3)*np.linspace(.1,.7,int(15.3*SR));add(music,58,s)
music[int(73.3*SR):int(76*SR)]=0
# 76-100.5 heartbeat
for t in np.arange(76,100,1.0): add(music,t,kick(),1.4);add(music,t+.28,kick(),.9)
add(music,86.5,pad([147,175,220,294],14)*np.linspace(.1,1,14*SR),.7)
# 109.5-117 orchestral swell, 117-135 gentle piano
for t,c in [(109.3,[262,330,392,523]),(112,[220,262,330,440]),(114.5,[175,262,349,523])]: add(music,t,pad(c,3.6),.8)
for i in range(30): add(music,117+i*.6,note([392,330,262,330,349,294,262,220][i%8],1.8,2.2),.45)
add(music,117,pad([131,196,262],17.5),.35)
# effects
def rewind(at,d,p,g=.5):
    t=tt(d);w=sweep(180*p,1500*p,d)*(.6+.4*np.sign(np.sin(2*np.pi*(8+14*t/d)*t)));add(fx,at,w*np.minimum(1,(d-t)*12),g*.6);add(fx,at,noise(d,0)*np.linspace(0,1,len(t))**2,g*.18)
for a in [(9.2,.7,1.1),(11.25,.75,1.25),(13.2,.75,1.4),(20.3,1.5,.85),(27,1.3,1.15),(33.4,1.2,1.45),(99.9,.6,1.0)]: rewind(*a)
rewind(102.5,6,.8,.8)
for t in (6.4,6.58,6.76,6.94,7.12,100.3): add(fx,t,note(1400,.15,30),.4)
add(fx,8.9,noise(.2,25),.4);add(fx,12.6,sweep(500,900,.12),.5);add(fx,12.78,sweep(520,950,.12),.5)
add(fx,19.3,sweep(900,200,.7),.4);add(fx,25.9,note(130,.4,9),1.2);add(fx,30,noise(.4,9),.3);add(fx,32.6,sweep(700,250,.6),.3)
for x in (67.2,68.4,69.1,69.8,70.4,71,75.4): add(fx,x,sweep(420,180,.09),.6)
def engine(at,d,g0,g1):
    t=tt(d);e=(np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82*t)+.3*rng.randn(len(t)))*np.linspace(g0,g1,len(t));add(fx,at,e*np.minimum(1,t*5)*np.minimum(1,(d-t)*8))
engine(72,4,.02,.15);engine(86.5,14,.08,.35);engine(109.5,2.5,.4,.05)
for t in (84,84.6,85.2,85.8): add(fx,t,note(180,.2,15,(1,.8,.6)),.6)
add(fx,87.9,note(415,1.0,1.5,(1,.7,.5))+note(330,1.0,1.5,(1,.7,.5)),.3)
# duck music under voice
env=np.convolve(np.abs(voice),np.ones(4800)/4800,'same');duck=1-.6*np.clip(env*25,0,1)
full=voice*1.1+music*.11*duck+fx*.28
full[int(108.5*SR):int(109.3*SR)]*=.05
full=np.tanh(full);full[-SR:]*=np.linspace(1,0,SR)
sf.write('out/audio.wav',full.astype(np.float32),SR)
