from movie import *
def frame(sec):
 t=sec-.45;f=Frame(t);f.low,f.mid,f.high=map(float,env[min(len(env)-1,round(sec*200))])
 if t<16:intro(f,t)
 elif t<18:bridge(f,t)
 elif t<33.68:mods(f,t)
 elif t<42:strip(f,t)
 elif t<66:voice(f,t)
 elif t<82:cosmos(f,t)
 else:ending(f,t)
 f.finish()
def sheet(ts,path='test.jpg',cols=3):
 d=512;Y=d*9//16;im=Image.new('RGB',(cols*d,ceil(len(ts)/cols)*Y))
 for i,t in enumerate(ts):
  frame(t);b=Image.frombytes('RGBA',(W,H),display.read(components=4)).transpose(Image.Transpose.FLIP_TOP_BOTTOM).resize((d,Y))
  im.paste(b,(i%cols*d,i//cols*Y))
 im.save(path,quality=93)
if __name__=='__main__':
 static()
 if sys.argv[1]=='test':sheet(list(map(float,sys.argv[2:])))
 else:
  lo,hi=int(sys.argv[1]),int(sys.argv[2]);name=sys.argv[3];fps=60
  cmd=['ffmpeg','-y','-loglevel','error','-f','rawvideo','-s',f'{W}x{H}','-pix_fmt','rgba','-r',str(fps),'-i','-','-vf','vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','h264_nvenc','-preset','p5','-rc','vbr','-cq','16','-b:v','0','-g','120','-bf','3','-movflags','+faststart',name+'.mp4']
  pipe=subprocess.Popen(cmd,stdin=subprocess.PIPE);tm=time.time()
  for i in range(lo,hi):
   frame(i/fps);pipe.stdin.write(display.read(components=4))
   if (i-lo)%120==119:print(i,round((i-lo+1)/(time.time()-tm),2),'fps',flush=True)
  pipe.stdin.close();sys.exit(pipe.wait())
