from engine import *
import xml.etree.ElementTree as ET
F='f7faff';mut='aeb9ca';blue='7ccaff';mint='86f2ce';gold='ffc866'
palette=['81caff','fc9978','b097ff','75e2b0','ffcb67','f793bc','87deee','99a7ff']
names='小屿 阿橙 星野 青禾 可颂 桃子 阿澈 北辰 柚子 小鹿 小葵 云朵 阿满 七七 海盐 栗子 悠悠 阿岚 一一 小雪 小夏 飞鸟 阿乐 橙子 阿柴 年糕 木木 咖啡 奶糖 阿元 小川 阿圆 小鱼 阿言 晚风 小白 阿奇 棉花 柠檬 瓜瓜 小鲸 阿福 小七 远山 风铃 七喜 流星 小北 阿梨 安安'.split()
def color(c,a=1):return (round(255*sat(a))<<24)+int(c,16)
def pen(c,a=1,stroke=0,blur=0):
 p=sk.Paint(AntiAlias=True)
 if isinstance(c,list):
  p.setShader(sk.GradientShader.MakeLinear(c[0],[color(k) for k in c[1:]]));p.setAlphaf(a)
 else:p.setColor(color(c,a))
 if stroke:p.setStyle(sk.Paint.kStroke_Style);p.setStrokeWidth(stroke);p.setStrokeCap(sk.Paint.kRound_Cap);p.setStrokeJoin(sk.Paint.kRound_Join)
 if blur:p.setMaskFilter(sk.MaskFilter.MakeBlur(sk.BlurStyle.kNormal_BlurStyle,blur))
 return p
def start(w,h,d=3):
 global C,S,wh
 S=sk.Surface(round(w*d),round(h*d));C=S.getCanvas();C.clear(0);C.scale(d,d);wh=w,h
def save(k):
 im=S.makeImageSnapshot().toarray(colorType=sk.ColorType.kRGBA_8888_ColorType,alphaType=sk.AlphaType.kPremul_AlphaType)
 put(k,im,*wh)
def box(x,y,w,h,r,c=F,a=1,b=0,blur=0):C.drawRoundRect(sk.Rect.MakeXYWH(x,y,w,h),r,r,pen(c,a,b,blur))
def oval(x,y,w,h,c=F,a=1,b=0):C.drawOval(sk.Rect.MakeXYWH(x-w,y-h,w*2,h*2),pen(c,a,b))
def dot(x,y,r,c=F,a=1,b=0):C.drawCircle(x,y,r,pen(c,a,b))
def path(arr,c,a=1,b=0):
 k=sk.Path();k.moveTo(*arr[0])
 for pt in arr[1:]:k.lineTo(*pt)
 if not b:k.close()
 C.drawPath(k,pen(c,a,b))
@lru_cache(None)
def font(size,style):
 ff=sk.Font(sk.Typeface(['Microsoft YaHei UI','Microsoft YaHei UI','Segoe Fluent Icons','Segoe UI','Consolas','Segoe UI'][style],sk.FontStyle.Bold() if style in (1,5) else sk.FontStyle.Normal()),size)
 ff.setSubpixel(True);ff.setEdging(sk.Font.Edging.kAntiAlias);ff.setHinting(sk.FontHinting.kNone);return ff
def text(x,y,v,size=18,c=F,style=0,align=0,a=1):
 ft=font(size,style);C.drawSimpleText(v,x-align*ft.measureText(v),y,ft,pen(c,a))
def ico(x,y,n,size=22,c=F):text(x,y+size*.36,chr(n),size,c,2,.5)
def grad(x,y,w,h,*colors):return [((x,y),(x+w,y+h)),*colors]
def stamp(k,v,size=100,c=F,style=1,d=3):
 ft=font(size,style);w=ceil(ft.measureText(v))+20;start(w,size*1.55,d)
 text(w/2,size*1.15,v,size,c,style,.5);save(k)
def panel(w,h,bg,rad=24,pad=48,d=3):
 start(w+pad*2,h+pad*2,d);C.translate(pad,pad)
 box(0,12,w,h,rad,'010410',.52,0,15);box(0,0,w,h,rad,bg)
 box(.6,.6,w-1.2,h-1.2,rad,grad(0,0,w*.4,h,'dbeaff','566072','8d9cb2'),.39,1.2)
def face(i,x,y,r):
 C.save();C.translate(x,y);C.scale(r/100,r/100)
 j=i%8;cl=palette[j];dark=['3165d9','bb4336','6236b5','087877','d95a26','b53073','246bb0','434796'][j]
 dot(0,0,100,grad(-40,-87,64,182,cl,dark));dot(0,0,99,'ffffff',.33,1.8)
 C.clipPath(sk.Path.Circle(0,0,99),True)
 C.rotate((-7,6,-11,8,0,6,-6,5)[j])
 ink='162543';coat=['fffafe','ffdab0','efe4ff','e2ffed','fff2bd','ffedf6','dbf6ff','e1e8ff'][j]
 oval(0,104,69,56,dark);oval(0,107,42,54,coat)
 if j in (0,1,6):
  for side in [-1,1]:
   C.save();C.scale(side,1);C.rotate(8);path([(21,-45),(53,-78),(64,-8)],coat);path([(35,-43),(50,-62),(55,-32)],cl);C.restore()
 elif j in (2,5):
  for side in [-1,1]:
   C.save();C.rotate(14*side);oval(side*14,-53,18,45,coat);oval(side*14,-53,8,33,cl);C.restore()
 else:
  for side in [-1,1]:dot(side*46,-34,23,coat);dot(side*46,-34,13,cl)
 oval(0,7,67,57,grad(0,-28,0,100,'ffffff',coat))
 if j==0:
  for side in [-1,1]:box(62*side-10,-8,20,41,9,ink);box(63*side-6,-5,12,34,8,cl)
  C.drawArc(sk.Rect.MakeXYWH(-70,-68,140,163),196,148,False,pen(ink,1,6))
 for side in [-1,1]:
  xx=side*25
  if j==7:oval(xx,2,19,21,dark)
  if j in (3,6):path([(xx-7,6),(xx,-1),(xx+7,6)],ink,1,5)
  else:
   oval(xx,4,6,9,ink if j!=7 else F);dot(xx+1,1,1.9,F)
  oval(side*42,20,10,5,'ff907f',.67)
 if j in (1,4,5):oval(0,22,8,9,ink);oval(0,26,5,3,'ff8794')
 else:C.drawArc(sk.Rect.MakeXYWH(-10,5,20,19),18,144,False,pen(ink,1,4))
 C.restore()
def static():
 for i in range(8):
  start(204,204,3);face(i,102,102,100);save('f'+str(i))
 for i,n in enumerate(names):stamp('n'+str(i),n,26,d=4)
 for i,c in enumerate(['ffffff']+palette):
  start(100,112,4);C.translate(19,17)
  P=[(0,0),(4,66),(20,51),(32,76),(45,70),(33,46),(56,44),(0,0)]
  path([(x+2,y+5) for x,y in P],'040714',.45,10);path(P,'0b1021',1,7);path(P,c);path(P,'ffffff',.74,2)
  save('mouse'+str(i))
 root=ET.parse('icon.svg').getroot()
 for key in ['icon','word']:
  start(256,256,5)
  if key=='icon':box(8,8,240,240,52,'005FB8')
  for item in root.iter():
   if 'points' in item.attrib:path([tuple(map(int,p.split(','))) for p in item.attrib['points'].split()],F)
  save(key)
 for k,v in [('build','你的模块，你做主'),('red','模块太多？'),('red2','一键回到语音'),('quiet','只留你想要的'),('talk','一起说话'),('host','自托管'),('mute','静音'),('leave','离开语音频道'),('identity','服务器指纹'),('server','我的服务器'),('connect','加入语音频道'),('done','已加入'),('light','轻装上阵'),('say','有人在吗？'),('yes','在。')]:stamp(k,v,100,d=4 if len(v)<6 else 3)
 for k,v in [('cap1','01    /    CHANNELS'),('cap2','02    /    MODULES'),('cap3','03    /    VOICE'),('cap4','04    /    YOU'),('meta','LXV     /     CONCEPT FILM'),('module','M O D U L E S'),('orb','V O I C E'),('fp','8F43  79DC  02AF  D6E1')]:stamp(k,v,36,style=4)
 for i,n in enumerate([0xe720,0xe74f,0xe7e8,0xe8d7,0xe995,0xe767,0xe8bb,0xe7f4,0xe713,0xe912,0xe73e]):
  start(100,100,4);ico(50,50,n,70);save('i'+str(i))
 for i,w in enumerate(['按需','启用','轻装','上阵']):stamp('part'+str(i),w,100,d=5)
 for j in range(2):ui(j)
 for j in range(4):module(j)
 panel(368,232,grad(0,0,260,232,'364259','111b2c'),24)
 face(1,61,60,34);text(116,56,'阿橙',25,F,1);text(116,83,'语音频道  /  客厅',16,mut)
 box(22,114,324,45,12,'74beff');ico(93,136,0xe7ed,20,'102135');text(120,144,'语音戳一戳',20,'102135',1)
 text(26,201,'成员音量',17);box(120,192,220,5,3,'62728b');save('friend')
 panel(236,204,grad(0,0,200,204,'334767','0f162e'),27)
 for j in range(3):
  y=27+j*54;box(23,y,190,40,10,grad(23,y,0,40,'a9c6ea','587cae'));box(30,y+6,176,26,6,'142442')
  dot(48,y+19,5,mint)
  for i in range(8):box(120+9*i,y+13,4,12,2,blue,.8 if i<=j+3 else .2)
 save('rack')
def ui(j):
 light=bool(j);fg='152032' if light else F;sub='526074' if light else mut;ac='005fb8' if light else blue
 base=grad(0,0,1150,790,*(['f7faff','e7edf8','f3f3f3'] if light else ['2e3543','141a25','232b3c']))
 panel(1360,820,base,24,d=2.5)
 text(31,39,'LXV',23,ac,5);text(104,38,'我的服务器',17,fg,1)
 for k,n in enumerate([0xe921,0xe922,0xe8bb]):ico(1220+k*54,30,n,14,sub)
 box(18,60,1324,741,17,'ffffff' if light else '0a0f19',.51)
 text(410,112,'客厅',24,fg,1);ico(378,103,0xe767,22,ac)
 ico(1281,103,0xe716,23,sub)
 for r in [156,242]:dot(847,407,r,ac,.14,1.3)
 save('shell'+str(j))
 panel(241,702,grad(0,0,200,700,*(['ffffff','e9eff7'] if light else ['252e40','181f2d'])),17,32,3)
 text(24,43,'频道',22,fg,1);ico(207,34,0xe710,17,sub)
 for k,v in enumerate(['客厅','深夜食堂','游戏区','放映室','临时频道']):
  y=95+k*61
  if not k:box(12,y-27,217,52,10,ac,.16);box(12,y-14,4,26,2,ac)
  ico(42,y,0xe767,19,ac if k==0 else sub);text(69,y+7,v,18,fg);text(207,y+6,str([5,3,7,2,0][k]),16,sub,3,1)
 box(17,604,207,1,0,sub,.28);face(0,49,653,23);text(86,660,names[0],17,fg,1);ico(201,653,0xe713,20,sub)
 save('chan'+str(j))
 panel(70,702,grad(0,0,0,700,*(['ffffff','e3edf7'] if light else ['303a4e','19212e'])),18,32,3)
 for k,n in enumerate([0xe80f,0xe8f2,0xe8bd,0xe7fc,0xe99a,0xe710]):
  y=42+k*76
  path([(35+27*cos(i*pi/3-pi/2),y+27*sin(i*pi/3-pi/2)) for i in range(7)],ac if k==1 else sub,.86 if k==1 else .15)
  ico(35,y,n,22,'132743' if k==1 and not j else (F if k==1 else fg))
 ico(35,659,0xe713,23,sub);save('rail'+str(j))
 panel(466,76,grad(0,0,30,76,*(['ffffff','eaf1fa'] if light else ['394458','222c3d'])),32,32,4)
 for k,n in enumerate([0xe720,0xe7f5,0xe995]):
  ico(44+k*70,38,n,25,fg)
 box(225,11,230,54,24,ac);text(340,45,'加入语音频道',19,F if j else '122742',1,.5)
 save('bar'+str(j))

def module(j):
 cl=[mint,'ffb780','bb9aff','72d4ff'][j]
 panel(496,614,grad(0,0,440,590,['28394a','452d39','353253','162f43'][j],'111928','101523'),28,d=2.7)
 ico(40,40,[0xe8f2,0xe8d6,0xe7fc,0xe9d9][j],26,cl)
 text(72,49,['基础文字','频道点歌台','游戏动态','模块开发工具'][j],24,F,1)
 ico(449,39,0xe712,22,mut)
 box(26,78,444,1,0,F,.14)
 if j==0:
  text(30,123,'#  客厅',21,cl,1)
  for k,v in enumerate(['有人在吗？','在！','等你很久了。','走，开一局。']):
   y=177+92*k;face([0,1,3,5][k],57,y,25);text(101,y-4,names[[0,1,3,5][k]],16,cl,1);text(183,y-4,'20 : 0'+str(k),14,mut,3)
   text(100,y+32,v,21,F);ico(444,y+18,0xe73e,16,cl)
  box(22,523,452,67,18,F,.08);text(49,563,'发消息',18,mut);ico(430,555,0xe724,24,cl)
 if j==1:
  for r in range(145,38,-4):dot(280,246,r,'13131c' if r%8==1 else '38303c',1,4.5)
  dot(280,246,48,cl);dot(280,246,9,'090812')
  box(50,122,248,248,12,grad(50,88,205,300,'563160','fa7865','ffce86','883e71'))
  for k in range(20):
   oval(174,244,101,44+k*3,F,.57,1.1)
  dot(174,244,39,'ffdfab');text(64,350,'VELVET',28,F,5)
  text(40,438,'Velvet Orbit',33,F,5);text(41,470,'阿橙  点播',17,mut)
  box(40,504,416,4,2,F,.22);box(40,504,183,4,2,cl);dot(223,506,7,cl)
  for k,n in enumerate([0xe892,0xe769,0xe893]):ico(157+k*90,557,n,27,F)
 if j==2:
  C.save();C.clipRRect(sk.RRect.MakeRectXY(sk.Rect.MakeXYWH(25,104,446,246),16,16),True)
  box(25,104,446,246,0,grad(25,104,0,246,'202463','9a70eb','ffb775'));dot(332,225,72,'ffe5b2')
  for n,c in enumerate(['8b61c6','543c8e','2d2b62','191e43']):
   path([(22+i*35,207+35*n+24*sin(i*.86+n*3)+17*sin(3*i+n)) for i in range(14)]+[(500,360),(22,360)],c)
  C.restore()
  text(46,315,'暮色山谷',31,F,1);text(35,400,'正在游戏',20,cl,1)
  for k in range(3):face(k+2,60+40*k,466,27)
  text(200,474,'青禾、星野、可颂',20)
  box(28,524,440,62,17,cl,.14);ico(168,555,0xe767,21,cl);text(197,562,'游戏区',20,cl,1)
 if j==3:
  text(30,129,'AUDIO  /  MONITOR',20,cl,4);dot(450,120,6,mint)
  box(26,159,444,213,16,'070f1d')
  for k in range(9):box(40,181+k*21,418,1,0,cl,.15)
  for k in range(72):
   h=(.5+.5*sin(k*.28))*(25+50*sin(k*.95)**2)+8
   box(37+k*5.88,266-h,3.5,h*2,2,grad(0,182,0,163,'71ecff','647bff','e8a5ff'))
  for k,v in enumerate(['module VoiceMeter {','   input   : level','   output  : waveform','}']):
   text(37,426+37*k,v,21,[mint,F,F,mint][k],4)
  text(33,580,'●   预览中',17,cl)
 save('mod'+str(j))
if __name__=='__main__':static();print(len(imgs))


