import os,sys,time,subprocess,random
sys.path.insert(0,'../env')
import moderngl as gl, numpy as np, skia as sk
from math import *
from functools import lru_cache
from PIL import Image
R=gl.create_standalone_context()
W=int(os.environ.get('WIDTH',1280)); H=W*9//16
print(W,R.info['GL_RENDERER'],flush=True)
R.enable(gl.BLEND|gl.PROGRAM_POINT_SIZE)
R.blend_func=gl.ONE,gl.ONE_MINUS_SRC_ALPHA
def program(v,f):
 return R.program(vertex_shader='#version 330\n'+v,fragment_shader='#version 330\n'+f)
Q=R.buffer(np.array([(-1,-1),(1,-1),(-1,1),(1,1)],'f'))
def quad(p):return R.simple_vertex_array(p,Q,'pos')
def target():
 tex=R.texture((W,H),4);tex.repeat_x=tex.repeat_y=False
 return tex,R.framebuffer([tex])
canvas,scene=target()
final,display=target()
vs='''in vec2 pos; out vec2 st;
void main(){ gl_Position=vec4(pos,0,1);st=pos*0.5+0.5;}'''
common='''in vec2 st; out vec4 o;
float hash(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
'''
bp=program(vs,common+'''
uniform vec3 c1,c2,c3; uniform vec4 opts;
void main(){
vec2 p=(st-.5)*vec2(1.77778,1.);float t=opts.x;
float a=.34*sin(t*.81)+opts.w;mat2 m=mat2(cos(a),sin(a),-sin(a),cos(a));
vec2 q=p*m;q.y+=.12*sin(q.x*4.+t*.7);
vec3 c=mix(c1,c2,exp(-2.4*dot(q-vec2(.38,.3),q-vec2(.38,.3))));
c=mix(c,c3,.93*exp(-3.7*dot(q+vec2(.6,.34),q+vec2(.6,.34))));
for(int i=0;i<4;i++){float f=float(i);float r=abs(q.y+.28+.045*f-(.4+.15*f)*q.x*q.x+.08*sin(t+f*.5+2.*q.x));
c+=opts.y*vec3(.21,.4,.62)*(.18*exp(-r*16.)+.1*exp(-r*850.));}
if(opts.z>0.){for(int i=0;i<3;i++){
float l=float(i); vec2 g=(p*m+vec2(t*.0007,0))*(54.+l*39.)*(1.+.08*sin(.6*t+l));
vec2 b=floor(g);float h=hash(b);float d=length(fract(g)-.15-.7*vec2(hash(b+5.),hash(b-5.)));
c+=vec3(.68,.84,1.)*opts.z*step(.89,h)*exp(-d*(24.+l*9.))*(.5+.45*sin(h*483.+t*2.));}}
o=vec4(c,1);}''')
bgq=quad(bp)
pp=program(vs,common+'''
uniform sampler2D pic;uniform vec4 ctrl;
void main(){
vec2 q=st-.5;float d=dot(q,q);vec3 c=textureLod(pic,st,0).rgb;
if(ctrl.y>.0001){for(int i=1;i<=6;i++){
vec2 uv=st+q*(d+.1)*float(i)*ctrl.y*.046;
c+=textureLod(pic,uv,0.).rgb;}c/=7.;}
vec3 g=textureLod(pic,st,4.).rgb;
vec3 h=textureLod(pic,st,6.).rgb;
c+=ctrl.x*(g*g*.55+h*h*.75);
c*=1.-.31*d;
c+=ctrl.z+ctrl.w*(hash(gl_FragCoord.xy)-.5);
o=vec4(c,1);}''')
pq=quad(pp)
sp=program('''in vec2 pos;uniform mat4 model;uniform vec2 wh; out vec2 uv;out vec2 world;
void main(){uv=pos*.5+.5;vec4 p=model*vec4(pos*wh*.5,0,1);
gl_Position=vec4(p.x/960.,-p.y/540.,0,1.-p.z/1800.);world=p.xy;}''','''
in vec2 uv,world;out vec4 o;uniform sampler2D tex;uniform vec4 col,f;uniform vec2 extra;
void main(){
vec4 c;
if(f.x==1.){
 vec2 p=uv*2.-1.;float r=length(p);float aa=max(fwidth(r),.0001);
 float v=1.-smoothstep(1.-aa*1.4,1.,r);
 if(f.y<.99)v*=smoothstep(1.-f.y-aa,1.-f.y+.3*aa,r);
 if(f.z<.999)v*=step(fract(atan(p.x,-p.y)/6.2831853-f.w+1.),f.z);
 c=vec4(v);
}else if(f.x==2.){vec2 p=uv*2.-1.; float r=dot(p,p);c=vec4(max(0.,exp(-r*f.y)-exp(-f.y)));}
else if(f.x==3.){vec2 p=abs((uv-.5)*f.yz)-(f.yz*.5-f.w);float d=length(max(p,0.))+min(max(p.x,p.y),0.)-f.w;
 c=vec4(1.-smoothstep(-max(.1,fwidth(d)),0.,d));}
else {c=texture(tex,uv);
 if(extra.x<4000.)c*=smoothstep(-2.,2.,extra.x-(world.x+world.y*.7)*extra.y);
 if(f.x==4.){float s=world.x+world.y*.6-f.y;c.rgb+=c.a*.35*exp(-s*s/19000.);}}
o=c*col*col.a;o.a=c.a*col.a;}''')
sq=quad(sp)
@lru_cache(None)
def rgb(c):
 if isinstance(c,tuple):return c
 return tuple(int(c[i:i+2],16)/255 for i in (0,2,4))
def mix(a,b,t):return a+(b-a)*t
def blend(a,b,t):return tuple(mix(x,y,t) for x,y in zip(rgb(a),rgb(b)))
def sat(t):return min(1,max(0,t))
def lin(t,a=0,b=1):return sat((t-a)/(b-a))
def sm(t,a=0,b=1):
 v=lin(t,a,b);return v*v*(3-2*v)
def out(t,a=0,b=1):return 1-(1-lin(t,a,b))**4
def pop(t,a=0,b=1):
 v=lin(t,a,b);return 1-(1-v)**3*cos(v*6)
def bump(t,a=0,width=.16):return exp(-((t-a)/width)**2)
def mat(x=0,y=0,z=0,s=1,rx=0,ry=0,rz=0,sy=None):
 A,B,C=cos(rx),cos(ry),cos(rz);a,b,c=sin(rx),sin(ry),sin(rz);v=s if sy==None else sy
 return np.array([[B*C*s,(C*b*a-c*A)*v,C*b*A+c*a,x],[B*c*s,(c*b*a+C*A)*v,c*b*A-C*a,y],[-b*s,B*a*v,B*A,z],[0,0,0,1]],'f')
I=mat()
class Frame:
 def __init__(self,t):
  self.t=t;self.M=I;self.glow=.13;self.blur=0;self.white=0;self.grain=.014
  scene.use()
 def bg(self,a='050813',b='182948',c='18203a',flow=.3,stars=0,angle=0):
  for k,h in zip(('c1','c2','c3'),(a,b,c)):bp[k].value=rgb(h)
  bp['opts'].value=(self.t,flow,stars,angle);bgq.render(gl.TRIANGLE_STRIP)
 def draw(self,w,h,M,col='ffffff',a=1,f=(0,0,0,0),cut=(5000,1)):
  if a<=.001 or min(w,h)<.001:return
  sp['wh'].value=(w,h);sp['model'].write((self.M@M).T.copy());sp['col'].value=(*rgb(col),sat(a));sp['f'].value=f;sp['extra'].value=cut
  sq.render(gl.TRIANGLE_STRIP)
 def pic(self,key,x=0,y=0,z=0,s=1,a=1,rz=0,rx=0,ry=0,sy=None,col='ffffff',cut=(5000,1),shine=None):
  if a<=.001 or s<=0:return
  tex,w,h=imgs[key];tex.use()
  self.draw(w,h,mat(x,y,z,s,rx,ry,rz,sy),col,a,(4,shine,0,0) if shine!=None else (0,0,0,0),cut)
 def ring(self,x,y,r,c='ffffff',a=1,width=9999,z=0,span=1,phase=0):
  if r>.01:self.draw(2*r,2*r,mat(x,y,z),c,a,(1,width/r,span,phase))
 def light(self,x,y,r,c='548fff',a=.5,z=0,ratio=1):
  self.draw(2*r,r*2*ratio,mat(x,y,z),c,a,(2,5,0,0))
 def rect(self,x,y,w,h,r,c,a=1,z=0,rz=0):
  self.draw(w,h,mat(x,y,z,rz=rz),c,a,(3,w,h,r))
 def line(self,x,y,X,Y,c,a=1,w=2,z=0):
  self.rect((X+x)/2,(Y+y)/2,hypot(X-x,Y-y),w,w*.45,c,a,z,atan2(Y-y,X-x))
 def finish(self):
  display.use();canvas.use();canvas.build_mipmaps(0,6)
  pp['ctrl'].value=(self.glow,self.blur,self.white,self.grain)
  pq.render(gl.TRIANGLE_STRIP)
imgs={}
def put(name,array,w,h):
 tex=R.texture((array.shape[1],array.shape[0]),4,array.tobytes());tex.repeat_x=tex.repeat_y=False;tex.build_mipmaps();tex.anisotropy=4
 imgs[name]=(tex,w,h)
pt=program('''in vec3 p;in float r; in vec4 rgba;out vec4 tint;uniform float scale;
void main(){float w=max(.001,1.-p.z/1800.);gl_Position=vec4(p.x/960.,-p.y/540.,0,w);gl_PointSize=max(1.,scale*r/w);tint=rgba;}''','''
in vec4 tint;out vec4 o;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);float a=tint.a*(1.-smoothstep(.22,1.,r));o=vec4(tint.rgb*a,a);}''')
pbuf=R.buffer(reserve=3200000);points=R.simple_vertex_array(pt,pbuf,'p','r','rgba');pt['scale'].value=W/1920
def particles(data):
 if not len(data):return
 pbuf.write(np.ascontiguousarray(data,'f'));points.render(gl.POINTS,vertices=len(data))

