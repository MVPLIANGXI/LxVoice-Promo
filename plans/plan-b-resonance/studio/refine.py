from pathlib import Path
src=Path("movie.py")
v=src.read_text(encoding="utf-8-sig")
v=v.replace('  camera(f,0,0,ss,(-.35+.23*sin(t))*(1-q)+u*.96,(.65-.14*t)*(1-q)+u*.23,-.16*sin(t)*(1-q)+.54*u)', '''  X=Y=drive=spin=0
  for j,(x0,y0) in enumerate([(-433,-47),(393,-79),(-105,222)]):
   p=t-.47-j*2
   push=sm(p,-.13,.39)*(1-sm(p,.69,1.72));X+=x0*push;Y+=y0*push;drive+=push;spin+=(-1)**j*push
   f.blur+=.38*bump(p,.08,.16)
  camera(f,X,Y,ss+drive*.82,(-.35+.23*sin(t))*(1-q)+u*.96+drive*.21,(.65-.14*t)*(1-q)+u*.23-spin*.53,-.16*sin(t)*(1-q)+.54*u+spin*.22)''')
v=v.replace('   if i<3:f.pic','   if i>3:a*=1-drive*.83\n   if i<3:f.pic')
v=v.replace("th=tau*i/12+(1-v)*1.68+b*pi*1.5","th=tau*i/12+(1-v)*.08+b*pi*1.5")
v=v.replace('u=pop(t,18+.105*i,19+.105*i)','u=pop(t,17.97+.071*i,18.67+.071*i)')
v=v.replace("f.pic('rail0',0,225,-160,s=2,a=1-sm(t,18,18.7))","f.pic('rail0',0,231,-40,s=1,a=1-sm(t,18,18.36))")
v=v.replace('z=1300*(1-v)-370*v+end*862','z=1390*(1-v)-260*v+end*774').replace("x,(1-u)*-560+32*sin(i+t*2)","x,(1-u)*-99+32*sin(i+t*2)")
v=v.replace("f.pic('mod'+str((i+1)%4)","f.pic('mod'+str((i+1)%4)")
v=v.replace('  facep(f,0,0,0,76+48*u+7*f.low,u)','').replace(' if u<1:\n  camera(f,-167*r+275*b,328*b,s)\n  facep(f,0,0,0,75,1-u)',' f.M=I\n facep(f,0,(167*r-275*b)*s*(1-u),-328*b*s*(1-u),mix(75*s,124+7*f.low,u))')
v=v.replace('sm(t,40.02,40.88)','sm(t,39.98,40.86)')
v=v.replace("f.pic('f'+str(i%8),x,y,z,r/100,a)","f.pic('f'+str(i%8),x,y,z,r/100,a)\n if i>=8:\n  f.ring(x+r*.71,y-r*.61,r*.24,'1c253d',a,z=z)\n  f.ring(x+r*.71,y-r*.61,r*.175,palette[(i//8*2+i)%8],a,z=z)")
src.write_text(v,encoding='utf8')

