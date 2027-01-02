import numpy as np
x=np.fromfile("mono.raw",'<f4')
z=np.lib.stride_tricks.sliding_window_view(np.pad(x,512),1024)[::120]
s=np.abs(np.fft.rfft(z*np.hanning(1024),axis=1))[:,:420]
p=np.maximum(0,np.diff(np.log1p(s*1.5),axis=0)).mean(axis=1)
for start in [0,8,16,24,32,40,48,56,64,70,76,80,88]:
 y=p[start*200:(start+8)*200].copy()
 a=[]
 for j in range(10):
  i=y.argmax()
  a.append((round(start+i/200,3),round(float(y[i]),3)))
  y[max(0,i-21):i+21]=0
 print(start,sorted(a))
g=np.array([np.linalg.norm(s[:,a:b],axis=1) for a,b in [(1,6),(6,60),(60,420)]]).T
np.save("env.npy",np.clip(g/np.percentile(g,98,axis=0),0,1))
print(np.max(abs(x)),np.std(x))
