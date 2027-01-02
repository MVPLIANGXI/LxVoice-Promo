import numpy as np,subprocess as sp
from math import pi
rate=48000
x=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i','orbit.wav','-map','0:a:0','-ar','48000','-ac','2','-f','f32le','-']),'<f4').reshape(-1,2).astype('d')
s=np.zeros_like(x)
rng=np.random.default_rng(41706)
def add(t,y,pan=0):
 i=round(t*rate);s[i:i+len(y)]+=y[:,None]*np.sqrt([1-pan,1+pan])
def T(d):return np.arange(round(d*rate))/rate
def noise(t,n=4):
 r=rng.normal(0,1,len(t))
 return np.convolve(r,np.hanning(n+2)[1:-1],mode='same')/np.sqrt(n)
def tick(t,v=.15,pan=0):
 for i in range(2):
  q=T(.045);a=np.exp(-q*210)*(1-np.exp(-q*4100))
  y=(noise(q,6)+.5*np.sin(2*pi*q*(2900-i*712))+.71*np.sin(2*pi*q*(1160-i*300)))*a
  add(t+i*.031,v*(1-i*.43)*y,pan)
def whoosh(t,l=.37,v=.12,pan=0):
 q=T(l*1.48);u=q/l
 a=np.sin(np.clip(u/1.48,0,1)*pi)**2*np.exp(-abs(u-1)*2)
 y=(noise(q,57)+.29*noise(q,11)+.12*noise(q,3))*a
 add(t-l,v*y,pan)
def thump(t,v=.16):
 q=T(.74);y=np.sin(2*pi*(47*q+7*(1-np.exp(-q*24))))*np.exp(-q*6)*(1-np.exp(-q*420))
 add(t,y*v)
def bubble(t,v=.13,pan=0,hz=600):
 q=T(.24);add(t,v*np.sin(2*pi*hz*q*(.59+.75*(1-np.exp(-q*37))))*(1-np.exp(-q*540))*np.exp(-q*24),pan)
tick(.439,.24);thump(.445,.11)
for j in range(3):bubble(.94+j*2,.14,(-1)**j*.52,490+j*132)
whoosh(8.423,.72,.19);thump(8.436,.29);tick(8.431,.21)
for i in range(16):tick(8.46+rng.uniform(0,.56),.054,rng.uniform(-.84,.84))
for j in range(4):
 whoosh(10.94+j,.23,.12,(-1)**j*.38);tick(10.94+j,.21,(-1)**j*.38);thump(10.94+j,.12)
whoosh(16.44,.82,.21);tick(16.45,.21);whoosh(17.11,.27,.13,-.58);whoosh(17.84,.22,.13,.58)
tick(18.37,.21);whoosh(18.47,.26,.16);thump(18.45,.17)
for i in range(4):whoosh(20.38+i*.98,.37,.082,(-1)**i*.68)
whoosh(24.45,.47,.15);tick(25.44)
for i in range(12):tick(25.45+.25*i,.082,(-1)**i*.55)
whoosh(28.41,.4,.16);thump(28.45);whoosh(31.94,.23,.13);thump(31.947,.19)
whoosh(32.43,.24,.17);thump(32.438,.2)
for i in range(170):
 q=T(.105);add(rng.uniform(32.44,33.74),noise(q,2)*np.exp(-q*77)*.021,rng.uniform(-1,1))
whoosh(35.1,.48,.09);whoosh(37.37,.38,.072);whoosh(40.47,.5,.094)
tick(42.34,.165);whoosh(42.66,.32,.073)
bubble(44.455,.086,0,789)
for i in range(5):bubble(44.886+.041*i,.061,rng.uniform(-.4,.4),rng.uniform(463,798))
whoosh(48.43,.58,.18);thump(48.43,.22)
for j in range(3):whoosh(49.5+1.59*j,.69,.115,(-1)**j*.51)
tick(55,.13);tick(55.84,.16)
bubble(55.852,.235,-.2,840);bubble(55.954,.14,.2,1190)
tick(57.11,.09)
whoosh(58.49,.34,.13);thump(58.45,.15)
for i in range(30):bubble(rng.uniform(58.61,64.2),.048,rng.uniform(-.82,.82),rng.uniform(375,800))
tick(64.414,.27);thump(64.448,.25);whoosh(64.41,.35,.16)
tick(65.98,.14);whoosh(66.18,.21,.076)
for t in [66.45,67.43,68.18,68.93,69.435,70.4]:thump(t,.081)
bubble(71.436,.13,.29,660);tick(71.447,.12)
for i in range(6):bubble(72.765+i*.395,.085,(-1)**i*.39,610+i*62)
whoosh(76.46,.94,.149);thump(76.46,.16);whoosh(80.45,.5,.135)
bubble(82.4,.093);whoosh(82.32,.27,.112)
for j in range(4):bubble(86.94+j*.5,.095,0,320+j*72)
tick(88.433,.19);thump(88.439,.137)
print(len(x),np.max(abs(x)),np.std(x),np.max(abs(s)),np.std(s))
y=np.tanh((x+.92*s)*.79)*.943
print('mix',np.max(abs(y)),np.std(y))
sp.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_s24le','mix.wav'],input=y.astype('<f4').tobytes(),check=True)

