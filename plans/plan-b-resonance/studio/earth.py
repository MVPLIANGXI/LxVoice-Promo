from engine import *
# Original low-resolution continent outlines for a dotted, moving view.
shapes=[
[(-17,15),(-11,29),(-4,36),(10,37),(13,33),(22,31),(30,32),(34,26),(43,11),(51,12),(45,0),(40,-5),(40,-14),(33,-25),(22,-35),(16,-34),(11,-17),(13,-6),(9,4),(0,6),(-10,5)],
[(43,-24),(48,-13),(50,-18),(46,-26)],
[(-9,37),(-9,44),(-1,44),(-4,49),(7,54),(14,55),(25,60),(28,66),(21,69),(33,70),(40,65),(55,69),(64,69),(65,76),(80,72),(102,78),(111,72),(137,72),(147,68),(167,70),(180,65),(177,60),(163,62),(157,51),(151,59),(143,58),(136,54),(140,48),(129,40),(126,34),(123,38),(118,38),(122,31),(118,25),(109,20),(106,21),(109,12),(105,9),(100,14),(101,6),(103,2),(100,4),(96,16),(92,22),(88,21),(80,15),(77,8),(74,11),(69,23),(59,25),(56,28),(48,30),(57,22),(52,16),(43,12),(40,20),(34,29),(33,35),(26,37),(24,42),(22,36),(18,41),(14,45),(16,39),(11,42),(8,45),(4,43),(-2,37)],
[(5,58),(11,63),(20,70),(29,71),(24,65),(18,64),(17,57),(13,55),(12,59)], [(-7,50),(-4,58),(0,58),(2,51)], [(-11,51),(-9,55),(-6,54),(-6,51)],
[(130,31),(132,34),(137,36),(141,41),(142,45),(146,43),(141,37),(138,34)],[(120,22),(121,25),(122,24),(121,22)],[(120,18),(123,18),(125,6),(122,8)],[(95,6),(104,1),(106,-6),(103,-5)],[(106,-6),(115,-8),(114,-9),(107,-8)],[(109,1),(117,7),(119,1),(116,-4),(110,-3)],[(120,-6),(121,2),(125,1),(122,-5)],[(132,-1),(141,-2),(151,-9),(143,-9)],[(113,-21),(121,-17),(130,-11),(137,-15),(142,-10),(146,-18),(153,-26),(150,-36),(142,-39),(136,-35),(132,-32),(116,-35),(113,-28)],[(166,-46),(176,-37),(178,-38),(170,-46)],
[(-168,67),(-153,71),(-135,69),(-119,70),(-108,67),(-94,72),(-82,70),(-96,59),(-84,53),(-77,62),(-58,55),(-59,48),(-69,44),(-74,40),(-81,32),(-80,25),(-85,30),(-95,29),(-98,22),(-91,18),(-86,21),(-83,11),(-78,9),(-81,7),(-93,15),(-105,20),(-116,31),(-124,41),(-124,49),(-141,60),(-155,58),(-166,60)],
[(-80,9),(-70,12),(-58,6),(-50,0),(-35,-6),(-40,-19),(-50,-26),(-58,-39),(-68,-55),(-74,-50),(-73,-30),(-75,-16),(-81,-6)], [(-55,59),(-74,77),(-57,83),(-23,81),(-20,70),(-43,61)]]
def generate():
 s=sk.Surface(2160,1080);c=s.getCanvas();c.clear(0);c.translate(1080,540);c.scale(6,-6)
 for points0 in shapes:
  p=sk.Path();p.moveTo(*points0[0])
  for xy in points0[1:]:p.lineTo(*xy)
  p.close();c.drawPath(p,sk.Paint(Color=0xffffffff))
 mask=s.makeImageSnapshot().toarray()[:,:,3]
 g=np.random.default_rng(391)
 lon,lat=np.meshgrid(np.arange(-179,180,1.05),np.arange(-62,81,1.05))
 lon=lon.flatten();lat=lat.flatten()
 ix=((180+lon+g.normal(0,.8,len(lon)))*6).astype(int)%2160
 iy=((90-lat+g.normal(0,.8,len(lat)))*6).astype(int)
 land=(mask[iy,ix]>100)
 keep=land|(g.random(len(lat))<.08)
 lon=lon[keep];lat=lat[keep];land=land[keep]
 L=np.radians(lon);P=np.radians(lat)
 xyz=np.stack([np.cos(P)*np.sin(L),-np.sin(P),np.cos(P)*np.cos(L)],axis=1)
 bright=g.random(len(P));r=(.52+.65*bright)*np.where(land,1,.53)
 col=np.zeros((len(P),3));col[land]=[.37,.76,1.];col[~land]=[.16,.4,.86];col+=bright[:,None]**6*.39
 nodes=xyz[land][g.choice(sum(land),206)]
 links=[]
 for i,m in enumerate(nodes):
  dist=np.linalg.norm(nodes-m,axis=1)
  for j in np.argsort(dist)[1:4]:
   if i>=j or dist[j]>.64:continue
   t=np.linspace(0,1,48)[:,None]
   links.append(((1-t)*m+nodes[j]*t)*(1+.19*np.sin(t*pi)*dist[j]))
 arcs=np.vstack(links)
 return xyz.astype('f'),r,col,nodes.astype('f'),arcs.astype('f')
base,sizes,tints,hosts,arcs=generate()
gp=program(vs,common+'''
uniform vec4 earth;
void main(){
vec2 p=(st-.5)*vec2(1920.,-1080.);p.y-=earth.x;p/=earth.y;float r=length(p);
float z=sqrt(max(0.,1.-r*r));
float k=max(0.,dot(vec3(p,z),normalize(vec3(-.44,-.88,.32))));
float edge=pow(1.-z,2.2);
vec3 color=vec3(.009,.026,.082)+vec3(.015,.13,.31)*k;
color+=vec3(.09,.42,1.)*edge*(.75+.67*k)+vec3(.52,.86,1.)*pow(edge,4.);
float a=1.-smoothstep(.997,1.003,r);
if(r>1.){color=vec3(.09,.49,1.)+vec3(.47,.35,.0)*k;a=.72*exp(-29.*(r-1.))+.22*exp(-7.*(r-1.));}
o=vec4(color,1.)*(a*earth.z);}''')
gq=quad(gp)
def planet(t,y,r,alpha,w):
 if alpha<=.0001:return
 gp['earth'].value=(y,r,alpha,0);gq.render(gl.TRIANGLE_STRIP)
 angle=1.24+(t-78)*.294
 rot=mat(rx=-.26,ry=-angle,rz=-.22)[:3,:3]
 def cloud(x,diam,col,opa=1):
  q=x@rot.T;z=q[:,2];A=np.clip(z*8,0,1)*alpha*opa
  p=np.empty((len(x),8),'f')
  p[:,0]=q[:,0]*r;p[:,1]=q[:,1]*r+y;p[:,2]=0;p[:,3]=diam*(r/382)**.67
  p[:,4:7]=col;p[:,7]=A;particles(p[z>0])
 cloud(base,4.25*sizes,tints,.91)
 cloud(arcs,1.86,[.59,.89,1.],.54*w)
 wave=(.5+.5*np.sin(np.arange(len(hosts))*3.92+t*5))**2
 cloud(hosts,17+24*wave,[.26,.59,1],w*.36)
 cloud(hosts,6+6*wave,[1,.89,.61],w)
 cloud(arcs.reshape(-1,48,3)[:,int(t*45)%48],5,[1,1,1],w)

