from art import *
env=np.load('env.npy')
rng=np.random.default_rng(783)
dust=rng.uniform(0,1,(22000,8))
colors=np.array([rgb(c) for c in palette])
def burst(x,y,v,r=800,n=720,angle=0,drift=0):
 if not 0<v<1:return
 d=dust[:n];t=np.clip((v-d[:,1]*.23)*1.3,0,1);theta=d[:,0]*tau+angle*t
 L=r*(.13+.92*d[:,2])*(1-(1-t)**3)
 b=np.empty((n,8));b[:,0]=x+np.cos(theta)*L+drift*t;b[:,1]=y+np.sin(theta)*L;b[:,2]=(d[:,3]-.5)*1400
 b[:,3]=2+12*d[:,4];b[:,4:7]=colors[(8*d[:,5]).astype(int)];b[:,7]=np.minimum(t*9,1)*(1-t**2);particles(b)
def pointer(f,x,y,i=0,s=1,a=1,z=45,rz=0,click=0):
 if a<=.001:return
 if 0<click<1:f.ring(x,y,12+70*out(click),palette[(i-1)%8] if i else F,(1-click)**2,4,z)
 M=f.M;f.M=M@mat(x,y,z,s*(1-.21*bump(click,.11,.10)),rz=rz)
 f.pic('mouse'+str(i),31,39,a=a);f.M=M
def facep(f,i,x,y,r,a=1,z=0,name=False,speak=0):
 if a<=.001 or r<.1:return
 if speak>0:
  f.light(x,y,r*2.6,gold,.55*speak,z)
  f.ring(x,y,r*(1.16+.09*speak),gold,speak,r*.075+1,z)
 f.pic('f'+str(i%8),x,y,z,r/100,a)
 if i>=8:
  f.ring(x+r*.71,y-r*.61,r*.24,'1c253d',a,z=z)
  f.ring(x+r*.71,y-r*.61,r*.175,palette[(i//8*2+i)%8],a,z=z)
 if name:f.pic('n'+str(i),x,y+r*1.53,z,r/54,a)
def camera(f,x=0,y=0,scale=1,rx=0,ry=0,rz=0,z=0):
 f.M=mat(z=z,s=scale,rx=rx,ry=ry,rz=rz)@mat(-x,-y)
def ui(f,a=1,j=0,hero=True,cut=(5000,1),shine=None):
 for k,x,y in [('shell',-167,0),('chan',-613,0),('rail',-785,0),('bar',0,328)]:
  f.pic(k+str(j),x,y,a=a,cut=cut,shine=shine)
 if hero:facep(f,0,0,0,75,a)
def intro(f,t):
 f.bg('050711','233e74','472750',.85,0,t*.4)
 q=sm(t,6.5,7.94);u=out(t,8,8.8)
 if t<0:f.bg('000000','000000','000000',0);return
 f.white=.11*bump(t,8,.06)
 if t<10:
  f.blur=.7*bump(t,8,.24)+.24*bump(t,0,.2)
  ss=(.74+.09*sin(1.3*t)+.8*exp(-t*4))*(1+3.7*q)*(1-u)+(.58+.35*sm(t,8.4,10))*u
  X=Y=drive=spin=0
  for j,(x0,y0) in enumerate([(-502,-61),(460,-108),(-151,263)]):
   p=t-.47-j*2
   push=sm(p,-.13,.39)*(1-sm(p,.69,1.72));X+=x0*push;Y+=y0*push;drive+=push;spin+=(-1)**j*push
   f.blur+=.38*bump(p,.08,.16)
  camera(f,X,Y,ss+drive*.82,(-.35+.23*sin(t))*(1-q)+u*.96+drive*.21,(.65-.14*t)*(1-q)+u*.23-spin*.53,-.16*sin(t)*(1-q)+.54*u+spin*.22)
  f.pic('shell0',s=pop(t,0,.5),a=out(t,0,.3),shine=3000*lin(t,0,1)-1500)
  for i in range(25):
   j=i%7;start=[.47,2.47,4.47][i%3]+i//3*.07
   v=pop(t,start,start+.65);th=i*2.4+t*.1;rr=310+(i%5)*136
   x=cos(th)*rr;y=sin(th)*rr*.67;z=120+80*sin(i*6.7+.7*t)
   if i>3 and abs(cos(th)*rr-167)<140 and abs(y+79)<95:y+=230
   if i<4:x,y=[(-500,-80),(450,-120),(-165,280),(167,-79)][i];z=88
   a=v*(1-q*.95+q*.95*u)*(1-sm(t,9.5,10))
   if i>3:a*=1-drive
   if t<6.5 and i<4 and i!=int((t-.25)/2):a*=1-drive*.92
   if i<3:f.pic(['chan0','rail0','bar0'][i],x,y,z,v*[.78,1.1,1][i],a,rz=.2*sin(i+t)+.7*(1-v))
   elif i%2:facep(f,i-3,x,y,(66 if i==3 else 47)*v,a,z)
   else:
    f.rect(x,y,104*v,104*v,26*v,'27334a',a,z,th)
    f.pic('i'+str(j),x,y,z+1,v*.79,a,col=palette[j])
  f.M=I
  if t>6.42 and t<8:
   p=out(t,6.45,7.25)
   pointer(f,870*(1-p)-55*q+sin(t*155)*q*6,572*(1-p)-80*q+cos(t*188)*q*5,0,(1+4*q),p,0,rz=-.3*q)
  if t>=8:
   burst(0,0,(t-8)/1.5,1280,3200,1)
   for i in range(38):
    th=i*2.4+.62*u;rr=(300+(i*57)%935)*u
    x,y=cos(th)*rr,sin(th)*rr*.65
    X=x+sin(4*t+i)*128;Y=y+cos(t*3+i)*116
    c=palette[i%8]
    f.line(X*(.58+.38*u),Y*(.58+.38*u),X,Y,c,.7*(1-sm(t,8,9)),3)
    if i%3==1:facep(f,i,X,Y,46*u,sm(t,8.4,8.8),0)
    pointer(f,X,Y,i%8+1,(.6+i%5*.27)*u,1,0,th+.52)
 elif t<14:
  i=int(t)-10;v=t%1;b=sm(v,.02,.51);k=1-b
  x,y=[(-446,0),(-618,-231),(167,328),(167,0)][i]
  x0=x+[480,420,-420,350][i]*k;y0=y+[-110,250,-390,245][i]*k
  s=[1.67,2.4,2,3.2][i]*(1+.22*(1-out(v,0,.48))+.1*v)
  camera(f,x0+38*k,y0,s,.28*k+.08,-.38*k+.07*sin(v*4),(-1)**i*(.28*k-.06))
  f.pic('shell0')
  for n,(X,Y) in enumerate([(-446,0),(-618,0),(167,328),(167,0)]):
   if n>i:continue
   if n==i:X+=x0-x;Y+=y0-y
   if n<3:f.pic(['chan0','rail0','bar0'][n],X,Y,s=1+.17*k if n==i else 1)
   else:facep(f,0,X,Y,75*(1+.21*k))
  pointer(f,x0+18+360*sm(v,.66,1),y0+13-185*sm(v,.66,1),[1,3,4,2][i],.96,1,12,click=(v-.48)*3)
  f.M=I;burst(0,0,(v-.49)*2,430,150)
  f.pic('cap'+str(i+1),-702,431,s=.78,a=sm(v,0,.1)*(1-sm(v,.81,1)),col=F)
  f.blur=.46*bump(v,0,.2)
 else:
  v=sm(t,14,16);f.blur=.5*sin(v*pi)
  camera(f,167*(1-v),0,2.8-1.84*out(t,14,15.65),.42*sin(tau*v),-.54*sin(v*pi),.85*sin(v*pi)**2)
  ui(f);f.M=I
  for i in range(36):
   u=1-sm(t,14+i%5*.052,15.85+i%3*.045);theta=i*2.4+2.2*u
   pointer(f,cos(theta)*u*(690+i%6*109),sin(theta)*u*(480+i%7*45),i%8+1,u*(1+i%3*.37),sat(8*u),0,theta)
  pointer(f,0,0,0,1.2,sm(t,15.7,16))
def bridge(f,t):
 f.bg('070d1a','2e4f82','262e5b',.65)
 k=sm(t,17.35,17.99);camera(f,-785*k,-231*k,.96+3.9*k,0,.25*k,-.21*k)
 ui(f)
 if t<17.54:
  sign=1 if t<16.9 else -1
  edge=(sm(t,16.18,16.81)-sm(t,16.94,17.51))*3100-1600
  ui(f,j=1,cut=(edge,1))
 x=-785*sm(t,17.04,17.85);y=-231*sm(t,17.13,17.84)
 pointer(f,x,y,0,1.15-.6*k,z=0,click=(t-17.91)*4)
 f.blur=k*.28
def mods(f,t):
 f.bg('090717','2b3886','632960',.9,.45,t*.42)
 if t<24:
  v=out(t,18,20.5);b=sm(t,20,24);end=sm(t,23.17,24)
  f.M=mat(z=1390*(1-v)-260*v+end*774,rx=-.69+.96*v-.65*sin(pi*b),rz=-.64+.79*v-.36*sin(pi*b))
  if t<20:f.pic('rail0',0,231,-40,s=1,a=1-sm(t,18,18.36))
  L=[]
  for i in range(12):
   u=pop(t,17.97+.071*i,18.67+.071*i)
   th=tau*i/12+(1-v)*.08+b*pi*1.5
   z=1050*(cos(th)-1);L.append((z,i,th,u))
  for z,i,th,u in sorted(L):
   if u<=0:continue
   x=1050*sin(th)*u
   f.pic('mod'+str((i+1)%4),x,(1-u)*-99+32*sin(i+t*2),z,s=u*(1+.12*end),ry=th,rz=.71*(1-u),a=sm(u,0,.65))
  f.blur=.48*(1-v)+.34*end
 elif t<28:
  j=int(max(0,t-25)*4)%4;v=sm(t,24,25);q=(t*4)%1 if t>=25 else 0
  f.M=mat(-298*v,0,0,.75*v,ry=.34,rz=-.1*(1-v))
  ui(f,a=v);f.M=I
  f.pic('mod'+str(j),570*v,0,0,1.45-.14*v+.13*(1-q)**4,rz=(-1)**j*.15*(1-q)**3*v,ry=-.18*v,shine=2200*q-400)
  f.blur=.23*(1-q)**4
 else:
  v=lin(t,28,31.98);r=sm(t,31.41,31.6);u=sm(t,32,33.6)
  if t>=32:f.bg('062325','1a997c','07312c',.15)
  else:f.bg(blend('0d1020','dc192e',r),blend('344986','ff5746',r),blend('48306a','961426',r),.9)
  f.M=mat(s=1-.63*out(v),rx=.31*(1-v),rz=.35*(1-v))
  ui(f,a=1-u);f.M=I
  x=y=0;dx=1;dy=0;sw=2.3-1.28*out(v)
  for i in range(1,122):
   x+=dx;y+=dy
   if (x==y and x>0) or (x==-y and x<0 and dx==-1) or (x==y and x<0) or (x==-y+1 and dx==1):dx,dy=-dy,dx
   if abs(x)<2 and y==0:continue
   p=pop(t,28+.024*i,28.56+.024*i)
   X=x*242*sw;Y=y*294*sw
   if abs(X)>1540 or abs(Y)>940 or p<=0:continue
   U=sm(t,32+.00027*(X+1240),32.82+.00027*(X+1240))
   f.pic('mod'+str((3*x+y+abs(x*y)%3)%4),X+U*330,Y-350*U,s=.46*p*sw*(1-U),a=(1-U)*(1-r*.53),rz=.47*(1-p)+.73*U,ry=U*1.42)
  f.M=I
  if t<32:
   a=sm(t,28.56,29.22)
   f.light(0,0,1760,'030418',a*.94,ratio=.39)
   if t<31.5:f.pic('build',0,-26,s=1.94*pop(t,28.66,29.39),a=a)
   else:f.pic('red',0,-20,s=2.2*pop(t,31.48,31.72))
  else:
   d=dust;v=np.clip((t-32-d[:,0]*.56)*.8,0,1);p=np.empty((len(d),8))
   p[:,0]=(d[:,0]-.5)*2100+v*(600+300*np.sin(d[:,1]*47-v*7));p[:,1]=(d[:,1]-.5)*1230-v**2*780+np.sin(d[:,0]*32+v*8)*125*v
   p[:,2]=(d[:,2]-.5)*1500*v;p[:,3]=d[:,3]*10*(1-v)+1;p[:,4:7]=colors[(d[:,4]*8).astype(int)]
   p[:,7]=np.minimum(v*6,1)*(1-v);particles(p)
  f.white=.25*bump(t,32,.09)



def halo(f,r,t,a,c=blue,phase=0):
 for i in range(4):
  f.ring(0,0,r+11*i,c,a*(1-i*.21),2,span=.12+.042*i,phase=phase+t*(.22-.07*i)+i*.24)
def strip(f,t):
 v=sm(t,33.68,35.58);r=sm(t,39.1,40.93);a=sm(t,34.69,35.49)*(1-sm(t,39.62,40.1))
 f.bg(blend('062325','080e1b',r),blend('1a997c','243958',r),blend('07312c','13213b',r),.16+.36*v,0,.44*t)
 b=sm(t,40.88,41.98);s=.37+.65*out(t,33.68,34.98)+.96*b
 camera(f,-167*r+275*b,328*b,s,rx=pi*(v+r),ry=.38*sin(pi*(v+r)),rz=.2*sin(pi*(v+r)))
 if v<.5 or r>.5:
  ui(f,hero=False,shine=3500*lin(t,33.74,34.91)-1700)
 if a>0:
  f.M=I
  f.light(0,0,900,'55f1c4',.23*a)
  for n in range(2):
   off=n*2-1;u1=pop(t,34.64+.16*n,35.55+.16*n);u2=pop(t,36.84+.16*n,37.53+.16*n)
   f.pic('part'+str(n),off*(498+545*(1-u1)),0,s=2.51*u1,a=a*(1-sm(t,36.54,36.92)))
   f.pic('part'+str(2+n),off*511,off*566*(1-u2),s=2.75*u2,a=a)
  f.M=mat(rx=-.64*sin(t*1.7),ry=.38*cos(t*2),rz=t*1.6)
  for j in range(5):
   radius=132+((t-34+j*.39)%1.95)*367
   f.ring(0,0,radius,'aaffee',.6*a*(1-sm(radius,139,830)),2)
  f.M=I
 u=sm(t,34.05,34.91)*(1-sm(t,39.98,40.86))
 if u>.001:
  f.M=I;f.light(0,0,374,'053b39',u)
  halo(f,155+14*f.low,t,u,mint)

 f.M=I
 facep(f,0,(167*r-275*b)*s*(1-u),-328*b*s*(1-u),mix(75*s,124+7*f.low,u))
 if t>40.7:
  p=sm(t,40.77,41.9)
  pointer(f,380-266*p,520-192*p,0,.76,p,z=0,click=(t-41.87)*3)
def control(f,t,a=1):
 k=sm(t,63.99,64.05)
 f.rect(0,0,408,88,44,'52617c',a)
 f.rect(0,0,405,85,43,'171e30',a)
 for i,n in enumerate([0,5,2]):
  x=(i-1)*132
  f.rect(x,0,116,65,32,'512430' if i==2 or (i==1 and k) else '303c52',a)
  f.pic('i'+str(1 if i==1 and k else n),x,0,s=.46,a=a,col='ff99a4' if i==2 or (i==1 and k) else F)
def voice(f,t):
 d=sm(t,64,64.37);a=sm(t,42,42.85);k=sm(t,47.35,48.06)
 f.bg(blend('070c1a','000616',d),blend('192e54','0d2742',d),blend('271837','071226',d),(.38+.2*f.low)*(1-d),.48*a,.2*t)
 if t<48:
  if t<43:
   camera(f,108*(1-a),328*(1-a),1.98+2.33*a)
   ui(f,1-a,hero=False)
   pointer(f,114,328,0,.76,1-a,z=0,click=(t-41.87)*3)
  else:camera(f,0,0,4.31-3.18*out(t,43.99,45.47)+.24*k+.08*sin((t-43)*2.1),-.23*k,.4*k,.12*k)
  f.light(0,0,338,'2359b7',.54)
  f.ring(0,0,101,blue,.15,2)
  if t<44:
   f.ring(0,0,101,blue,1,4,span=.26-.25*sm(t,43.57,44),phase=(t-42)*1.5)
  else:f.ring(0,0,101,'6ccb5f',1-sm(t,44.45,44.93),5,span=out(t,44,44.47))
  facep(f,0,0,0,74,1,speak=sm(t,45,45.25)*(.4+.6*f.mid))
  if t>=44:
   f.ring(0,0,280,blue,sm(t,44,44.79)*.38,1.7)
   halo(f,307,t,.5*sm(t,44,45))
   for i in range(5):
    u=pop(t,44.32+.04*i,44.97+.04*i);th=i*tau/5-pi/2+(1-u)*1.1
    R=280+430*(1-u);voiceamp=bump(t,45.12+i*.5,.38)*(.4+.63*f.mid)
    facep(f,i+1,R*cos(th),R*sin(th),56*u,u,0,True,voiceamp)
   f.M=I
   f.pic('say',-637,-114,s=.53*pop(t,44.57,45.06),a=1-k)
   f.pic('yes',620,110,s=1.36*pop(t,45.89,46.36),a=1-k,col=mint)
   f.blur=.6*k;burst(0,0,(t-47.47)*1.36,850,620)
 elif t<58:
  micro=sm(t,48.64,49.68)*(1-sm(t,53.08,54.11));q=sm(t,53.58,54.44)
  ang=(t-49)*1.04-.9
  scale=1.02+2.9*micro+.61*q+.16*bump((t+.018)%1,.05,.16)
  cx=353*cos(ang)*micro;cy=353*sin(ang)*micro
  camera(f,cx+87*q,cy-79*q,scale,.8*micro,-.32*micro,.22*(1-q)-.62*micro+.15*sin(t*1.6)*(1-q))
  f.light(0,0,720,'1250a1',.42)
  f.ring(0,0,205,blue,.46,2);f.ring(0,0,382,blue,.62,2)
  halo(f,403,t,.58);halo(f,136,t,.63,mint)
  for i in range(72):
   th=tau*i/72;d1=435;d2=d1+(19 if i%6==0 else 6)
   f.line(cos(th)*d1,sin(th)*d1,cos(th)*d2,sin(th)*d2,blue,.61,1.7)
  facep(f,0,0,0,78,1,speak=f.mid)
  for i in range(15):
   inner=i<6;idx=i if inner else i-5.5
   th=tau*idx/(6 if inner else 9)-pi/2
   u=pop(t,48+.022*i,48.46+.022*i)
   if i<5:th=mix(tau*i/5-pi/2,th,sm(t,48,48.3))
   r=(205 if inner else 382)+(1-u)*(75 if i<5 else 410)
   x=r*cos(th);y=r*sin(th);amp=(.15+.9*f.mid)*(.5+.5*cos(t*6.28-i*2.56))**3
   if i==0:amp=max(amp,bump(t,55.62,.46))
   facep(f,i+1,x,y,(46 if inner else 50)*(1+.09*amp),1 if i<5 else u,0,True,amp)
  f.M=I;burst(0,0,(t-48)*1.45,1280,1200)
  f.blur=.32*(bump(t,48,.13)+bump(t,49.15,.26)+bump(t,53.68,.33))
  if t>=54:
   p=pop(t,54.56,54.93)*(1-sm(t,57.65,58))
   slide=sm(t,56.66,57.48)
   f.pic('friend',255,-26,s=1.7*p,a=p)
   if p>.88:
    f.rect(255+(-64+71+27*slide)*1.7,106,(142+54*slide)*1.7,8,4,blue,p)
    f.ring(255+(78+54*slide)*1.7,106,15,blue,p)
   m=sm(t,54,54.52);u=sm(t,54.68,55.38);v=sm(t,55.82,56.63);w=sm(t,57.48,57.91)
   pointer(f,-880+735*m+400*u+132*v+92*slide+456*w,300-498*m+208*u+96*v+260*w,0,1.32,1-w,0,click=(t-[54.54,55.39,56.66][int(t>=54.84)+int(t>=55.95)])*2.5)
   burst(-142,-205,(t-55.38)*1.26,376,560)
 else:crowd(f,t,d)
def crowd(f,t,d):
 a=sm(t,58,60);w=sm(t,65.54,66);m=sm(t,62.61,63.95)
 f.M=mat(y=-75*m,s=1.03+.09*sin(t*3)*(1-m)-.24*m,rx=.83*sin(a*pi),ry=.3*sin(pi*a),rz=1.26*sin(pi*a))
 f.light(0,0,800,'065aae',.43*(1-d))
 j=0
 for row,(N,r) in enumerate(zip([6,10,14,19],[153,252,350,456])):
  start=58+row*.4
  f.ring(0,0,r,blue,.3*sm(t,start,start+.5)*(1-w),1.8)
  halo(f,r+9,t,.25*(1-d),blue)
  for i in range(N):
   j+=1;u=pop(t,start+i*.025,start+.55+i*.025) if row>=2 else 1
   th=tau*(i+.5*(row%2))/N-pi/2
   phase=t*5+row*1.46-i*tau*2/N
   speak=sm(cos(phase),.66,1)*(.66+.34*f.mid)*(1-d)*u
   th+=sin(phase)*.068*(1-d)
   R=r+(1-u)*490+w*(830+r)+speak*8
   x=R*cos(th);y=R*sin(th)
   sz=(28-4*row+26*speak)*u
   if speak>.18:facep(f,j,x,y,sz,1-w,speak=speak)
   else:
    f.ring(x,y,sz,palette[j%8],(.86-.56*d)*(1-w))
    f.ring(x-3,y-4,sz*.46,F,.18*(1-w))
   if speak>.55:
    f.rect(x,y+sz+18,72,28,13,'050913',.89*(1-w))
    f.pic('n'+str(j),x,y+sz+16,s=.76,a=sm(speak,.55,.68)*(1-w))
 facep(f,0,0,0,71,1-w,speak=f.mid*(1-d))
 f.ring(0,0,83,blue,.6+w,3)
 f.M=I
 if t>=62.4:
  f.M=mat(0,495-83*m,0,1.22)
  control(f,t,m*(1-w));f.M=I
  v=sm(t,64.92,65.55)
  f.rect(160*v,309,138 if t<65.15 else 296,64,23,'111b30',m*(1-w))
  f.pic('mute' if t<65.15 else 'leave',160*v,306,s=.39,a=m*(1-w))
  pointer(f,792*(1-sm(t,62.99,63.98))+160*v,540-128*m,0,1.25,m*(1-w),0,click=(t-(64 if t<65 else 65.54))*3)
  if t>=64:f.ring(0,412,20+1350*out(t,64,65.15),'7bbaff',.51*(1-sm(t,64,65)),2.5)
 f.blur=.26*bump(t,64,.14)+.35*w


from earth import planet
def cosmos(f,t):
 a=sm(t,66,67);b=sm(t,69.8,71.81);c=sm(t,74.79,76.68);e=sm(t,79.99,81.97)
 f.bg('010410',blend('0b203a','152f5c',b),'0d1435',.08*b,1.33*a,t*.08)
 f.glow=.48
 if t<76.55:
  s=(1+.33*sin(pi*b))*(1-c*.98)
  f.M=mat(x=-643*b*s,y=-75*(1-a),s=s,rx=.47*sin(tau*b),rz=.21*sin(tau*b)+c*1.7)
  f.light(0,0,411,blue,.16+.17*f.low)
  for i in range(6):
   start=[66,66.96,67.73,68.46,68.98,69.94][i];v=lin(t,start,start+(1.18 if i<5 else 1.08))
   if not 0<v<1:continue
   rr=80+v*(563 if i==5 else 371)
   f.ring(0,0,rr,blue,(1-v*.94) if i<5 else 1,5*(1-v)+1)
   f.ring(0,0,rr+14,mint,(1-v)*.6,1)
  f.ring(0,0,76+f.low*13,blue,1,5)
  halo(f,99,t,.68*a,blue)
  facep(f,0,0,0,61,b)
  if t>=70:
   p=pop(t,70.19,70.95);v=out(t,70.97,71.63);u=sm(t,71,71.22)*(1-sm(t,71.67,72.43))
   if v>0:
    f.line(643,0,643-571*v,0,blue,1,3)
    f.light(643-571*v,0,94,F,.78*(1-sm(t,71.61,71.92)))
   f.light(643,0,460,blue,.36*v)
   if u>.01:
    f.rect(328,-123,407,119,23,'101c39',u)
    f.pic('identity',328,-150,s=.33,a=u)
    f.pic('fp',328,-96,s=.77,a=u,col=mint)
   for i in range(6):
    th=[-2.45,-1.38,-.55,.37,1.23,2.5][i];r=[491,372,610,651,367,497][i]
    x=cos(th)*r;y=sin(th)*r;start=71.96+i*.395;v=lin(t,start,start+.61);k=out(t,start+.35,start+.66)
    if not v:continue
    f.ring(x+643,y,r*sm(v,0,.62),palette[i+1],.56*(1-k),3)
    f.line(643,0,643+x*k,y*k,palette[i+1],.9,3)
    f.light(643+x*k,y*k,133,palette[i+1],.54)
    facep(f,i+1,643+x,y,57*pop(v,.6,1),k)
   f.pic('rack',643,0,s=p*.92,a=p,shine=(t-71.14)*990)
   f.pic('server',643,135,s=.36*p,a=p)
  f.M=I
  if c>0:
   d=dust[:1450];q=np.empty((len(d),8));th=d[:,2]*tau+c*.74
   rad=(d[:,1]*1700+140)*(1-c)**1.6
   q[:,0]=np.cos(th)*rad;q[:,1]=np.sin(th)*rad;q[:,2]=d[:,4]*600
   q[:,3]=2+8*d[:,5];q[:,4:7]=colors[(8*d[:,3]).astype(int)];q[:,7]=sin(c*pi);particles(q)
 if t>=75.23:
  enter=sm(t,75.23,76.76);title=pop(t,76.31,77.37)*(1-sm(t,79.98,80.54))
  y=179*title+235*(1-enter);r=344+(1-enter)**2*1510-108*e+8*f.low
  f.M=I;f.pic('host',0,-282-230*(1-title),s=3.69*title,a=title)
  f.light(0,y,r*1.72,'226dff',.43*enter)
  planet(t,y,r,sm(t,75.23,76.38)*(1-sm(t,81.32,82)),1-e)
  f.blur=.48*bump(t,75.82,.44)
  if t>=80:
   v=lin(t,80,81.92);f.ring(0,y,r+24,blue,1,7,span=v,phase=1-v)
   f.light(-sin(tau*v)*(r+21),y-cos(tau*v)*(r+21),90,'a7edff',.9)
   u=pop(t,81.41,82.06)
   facep(f,0,0,y,r*u,u)
def ending(f,t):
 a=sm(t,82,84.31);k=sm(t,85.89,87.97)
 f.bg(blend('010410','060b17',a),blend('152f5c','204577',a),blend('0d1435','131e39',a),.61*a*(1-k),1.33*(1-a))
 if t<86:
  s=3.49-2.51*a
  camera(f,-167*a,0,s,.27*sin(pi*a),-.36*sin(pi*a),.26*sin(pi*a))
  ui(f,sm(t,82.24,83.92),hero=False,shine=3200*lin(t,84,85.38)-1700)
  f.ring(0,0,81,blue,1-a,2)
  facep(f,0,0,0,75)
  if t<84.5:
   for i in range(6):
    v=sm(t,82+i*.07,83.9+i*.06)
    th=i*tau/6+t*.6
    facep(f,i+1,246*cos(th),246*sin(th),44*v*(1-v)*3.7,1-v)
  f.M=I

 else:
  v=lin(t,86,88);m=sm(t,86,87.3);sq=bump(t,86.46,.16)-bump(t,86.95,.15)+.45*bump(t,87.46,.14)
  X=1333-942*m;Y=804-413*m;X*=1+.23*sq;Y*=1-.26*sq
  w=sm(t,86.24,87.43);bounce=1+.09*bump(t,87.9,.12)-.04*bump(t,88.06,.11)
  f.M=mat(y=-91*sin(v*pi)**2,s=bounce,rz=.12*sin(v*tau)*sin(v*pi))
  f.light(0,0,710,'2c89ff',.24*w)
  f.rect(0,0,X,Y,(23+62*m),blend('1a2130','005fb8',w))
  if v<.65:
   M=f.M;f.M=M@mat(167*X/1360,0,s=X/1360,sy=Y/820)
   ui(f,1-sm(t,86.02,86.94));f.M=M
  f.pic('word',s=(391/240)*(1+.19*sq),sy=(391/240)*(1-.24*sq),a=w)
  if t>=88:f.pic('icon',s=391/240,a=sm(t,88,88.16))
  f.M=I
  f.white=.08*bump(t,87.96,.07)
  f.rect(0,0,1940,1100,0,'000000',sm(t,89.22,89.75))



