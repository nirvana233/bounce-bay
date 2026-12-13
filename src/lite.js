// Canvas renderer for devices where WebGL 2 cannot initialize. All race state
// comes from the shared 60 Hz simulation, including platform and obstacle poses.
import {asset} from './support.js'
import {pickSkin} from './cast.js'
import {DASH_DURATION} from './sim.js'
import {landing} from './landing.js'

const {abs,min,max,PI,sin,cos,hypot,atan,exp}=Math
const tau=2*PI
const clamp=(v,a=0,b=1)=>min(b,max(a,v))
const approach=(a,b,s,t)=>a+(b-a)*(1-exp(-s*t))
const cache=new Map()
function texture(name){
  if(!cache.has(name)){
    const img=new Image()
    img.src=asset(name)
    cache.set(name,img)
  }
  const img=cache.get(name)
  return img.complete&&img.naturalWidth>0?img:null
}
function beginFrame(view){
  const {ctx:c,width:w,height:h}=view
  c.setTransform(c.canvas.width/w,0,0,c.canvas.height/h,0,0)
  c.globalAlpha=1
  c.lineJoin=c.lineCap='round'
  c.imageSmoothingEnabled=true
  c.clearRect(0,0,w,h)
}
function gradient(g,stops){
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
  return g
}
const linear=(c,x,y,xx,yy,...colors)=>gradient(c.createLinearGradient(x,y,xx,yy),colors)
const radial=(c,x,y,r,...colors)=>gradient(c.createRadialGradient(x,y,0,x,y,max(.01,r)),colors)
function finishPath(c,fill,stroke,width){
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke&&width>0){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
}
function oval(c,x,y,w,h,fill,stroke,width=1){
  c.beginPath();c.ellipse(x,y,abs(w),abs(h),0,0,tau);finishPath(c,fill,stroke,width)
}
function line(c,a,b,width,color){
  if(width<=0)return
  c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);finishPath(c,null,color,width)
}
function poly(c,points,color,stroke,width=1){
  if(points.length<2)return
  c.beginPath()
  for(const p of points)c.lineTo(p.x,p.y)
  c.closePath();finishPath(c,color,stroke,width)
}
function badge(c,x,y,w,h,r,fill,stroke,width=1){
  r=min(r,w/2,h/2)
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r)
  c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r)
  c.closePath();finishPath(c,fill,stroke,width)
}
function star(c,x,y,r,color,rot=0,n=5){
  c.beginPath()
  for(let i=0;i<2*n;i++){
    const a=rot+PI*i/n, d=i%2?(n===4 ? .25 : .52)*r:r
    c.lineTo(x+d*sin(a),y-d*cos(a))
  }
  c.closePath();finishPath(c,color)
}
function shadow(c,x,y,w,h,strength=.48){
  c.save();c.translate(x,y);c.scale(w,h);c.globalAlpha*=strength
  oval(c,0,0,1,1,radial(c,0,0,1,'#241252','#47328595','#25389100'));c.restore()
}
function buddy(c,index,back,x,y,size,tilt,ratio=1){
  const img=(back?texture('back'+index):null)||texture('toy'+index)
  c.save();c.translate(x,y-size*.431);c.rotate(tilt);c.scale(ratio,1)
  if(img)c.drawImage(img,-size*.5,-size*.49,size,size)
  else{
    const skin=pickSkin(index)
    oval(c,0,0,size*.317,size*.407,skin.bg)
    if(!back)for(const side of [-1,1])oval(c,size*side*.129,-size*.07,size*.034,size*.048,'#321641')
    star(c,0,size*.13,size*.095,'#fff7bb')
  }
  c.restore()
}
function podium(c,t){
  // Local units with a radius of 2 m. The segmented outer tube and two
  // colored rims are drawn edge-on to give the raft a soft volume.
  oval(c,0,.32,2.03,.57,'#0080da64')
  for(const [depth,r,colors] of [
    [.425,1.972,['#1362e6','#2e98ff','#1058c5']],
    [.31,1.997,['#3b90ea','#78edff','#1684e6']],
    [.19,2.015,['#009bd5','#24effc','#008cce']],
    [.08,2,['#fffbee','#fff','#c6e2ee']]
  ])oval(c,0,depth,r,.485,linear(c,-2,0,2,0,...colors))
  c.save();c.scale(1,.238)
  for(let k=0;k<16;k++){
    const a=k*tau/16
    c.beginPath();c.arc(0,.335,1.845,a-.102,a+.102)
    c.lineCap='butt';finishPath(c,null,k%2?'#ff6f4a':'#ffbf1c',.303)
  }
  c.restore()
  oval(c,0,.016,1.902,.442,null,'#ffffff86',.024)
  oval(c,0,0,1.73,.412,'#10bbf4','#89f5ff',.029)
  oval(c,0,0,1.649,.393,linear(c,0,-.43,0,.44,'#56caea','#97faff','#d1f6ff'))
  oval(c,0,0,1.49,.363,null,'#ffffffda',.014)
  c.save();c.scale(1,.246)
  for(let i=0;i<14;i++){
    const a=i*tau/14+t*.029
    star(c,1.27*sin(a),1.27*cos(a),.087,'#fff9',-a)
  }
  c.restore()
}
export class LiteLobby{
  constructor(ctx,index){
    this.ctx=ctx;this.t=0;this.angle=this.desired=0;this.popAt=-5
    this.resize(innerWidth,innerHeight)
    this.setSkin(index,false)
  }
  resize(w,h){this.width=max(1,w);this.height=max(1,h)}
  setSkin(i,pop=true){
    this.skin=i
    texture('toy'+i);texture('back'+i)
    if(pop){this.popAt=this.t;this.desired=0}
  }
  turn(delta){this.desired+=delta}
  pop(){this.popAt=this.t;this.desired=tau*(Math.round(this.desired/tau)+1)}
  draw(dt){
    beginFrame(this)
    const {ctx:c,width:w,height:h}=this,aspect=w/h,portrait=aspect<.86
    const scale=h/(portrait?max(6.97,3.31/aspect):aspect<1.27?5.84:5.61)
    this.t+=dt
    this.angle=approach(this.angle,this.desired,7.6,dt)
    const t=this.t,phase=clamp((t-this.popAt)/.644)
    const hop=1.09*phase*(1-phase)
    c.save();c.translate(w/2,h*.5+scale*((portrait?1.122:1.407)-.031*sin(2.1*t)))
    c.scale(scale,scale);c.rotate(.01*sin(t*1.22))
    podium(c,t)
    shadow(c,.114,.061,1.26,.326,.42-hop*.38)
    shadow(c,.023,.018,.774,.176,.53-hop*.48)
    buddy(c,this.skin,cos(this.angle)<0,0,.023-hop,3.09+.038*sin(3*t),.038*sin(t*2.41),.69+.31*abs(cos(this.angle)))
    if(phase>0&&phase<1){
      c.globalAlpha=sin(phase*PI)
      for(let i=0;i<9;i++){
        const a=i*tau/9
        star(c,(1.12+.46*phase)*cos(a),-1.49+sin(a)*(1.2+phase),.121,'#fff48f',phase*4,4)
      }
    }
    c.restore()
  }
  dispose(){}
}

const palettes=[
  [['#32ceff','#159ef0','#2459ce'],['#3debd9','#0db9b9','#2184b9'],['#5dc8ff','#3276ee','#4a4ac9']],
  [['#eaa5ff','#ad59f2','#7933d8'],['#ff9ac8','#f340a2','#a649df'],['#ffc679','#ff8946','#ce4293']]
]
const confetti=['#ff4c94','#ffbc18','#67ffcd','#fff263','#65ebff','#f2bcff']
function lens(state,p,sim,w,h,pre,dt,reduced){
  const arena=sim.stage===2,portrait=w<h,intro=clamp((pre-.96)/2.28)**2
  const fx=state.rush=approach(state.rush,p.dash?1:p.boost ? .58 : 0,9,dt)
  const speed=reduced?0:fx
  let eye,near,angle,fov
  if(arena){
    const r=sim.map.radius
    // The arena camera follows more tightly in portrait orientation.
    const d=(r*1.38+7.7)*clamp(h/w,1,1.66)
    const follow=portrait ? .67 : .17
    state.x=approach(state.x??p.x*follow,p.x*follow,7,dt)
    state.s=approach(state.s??p.s*follow,p.s*follow,7,dt)
    eye=d*.836;near=state.s-d*.84;angle=atan(eye/(d*.84-.4))
    fov=portrait?56:50
  }else{
    const gnd=p.y< -1.6?sim.map.platforms[p.platform]?.y||0:p.y
    const height=p.grounded?gnd:max(0,gnd*.609)
    state.x=approach(state.x??p.x,p.x,9,dt)
    state.ground=approach(state.ground??height,height,6.45,dt)
    const dist=(portrait?10.82:8.44)+intro*2+speed*.41
    near=p.s-dist;eye=(portrait?6.18:4.65)+state.ground+intro*1.56-speed*.17
    angle=atan((eye-.76-state.ground*.727-intro*.91)/(dist+(portrait?6.95:6.2)))
    fov=(portrait?59.5:52.05)+speed*6.12+intro*2.61
  }
  const focal=h/(2*Math.tan(fov*PI/360)),si=sin(angle),co=cos(angle)
  const cx=state.x*(arena?1:.88)+intro*1.2
  const project=(x,y,s)=>{
    const depth=(s-near)*co+(eye-y)*si
    const k=focal/max(.8,depth)
    return {x:w*.5+(x-cx)*k,y:h*.5-((s-near)*si+(y-eye)*co)*k,k,depth}
  }
  return {project,cx,near,eye,px:p.x,ps:p.s,w,h,horizon:h*.5-focal*si/co}
}
function balloon(c,x,y,r,gold){
  const shade=gold?'#e63c91':'#4264e9'
  c.save();c.translate(x,y);c.scale(r,r)
  for(const side of [-1,1])line(c,{x:.49*side,y:.81},{x:side*.21,y:1.49},.036,'#795280')
  badge(c,-.26,1.35,.52,.42,.12,linear(c,-.26,0,.26,0,'#fff4ba','#ffb654','#c67345'))
  oval(c,0,0,1,1.11,shade)
  oval(c,0,0,.82,1.11,gold?'#ffd243':'#fff')
  oval(c,0,0,.48,1.1,shade)
  oval(c,0,0,1,1.11,radial(c,-.44,-.54,1.54,'#fff9','#fff0','#55298988'))
  oval(c,-.51,-.58,.136,.092,'#fffc')
  c.restore()
}
function backdrop(c,cam,stage,t,quality){
  const {w,h,cx,horizon}=cam,night=stage===2,dusk=stage===1
  const bay=texture('bay')
  c.fillStyle=night?linear(c,0,0,0,h,'#281359','#314ff1','#261459'):
    dusk?linear(c,0,0,0,h,'#ff958d','#fd90ce','#cb5de2','#5a42a0'):
      linear(c,0,0,0,h,'#96edff','#25b4fb','#21dce7','#09bfcf')
  c.fillRect(0,0,w,h)
  if(!night){
    const span=max(w*1.13,h*1.47),left=.5*(w-span)-cx*h*.006
    const top=horizon-.299*span
    if(bay)c.drawImage(bay,left,top,span,span*.5625)
    if(dusk){
      c.fillStyle=linear(c,0,0,0,h*.78,'#f97690a8','#ff914e68','#ed46c553','#fd7c8ea1')
      c.fillRect(0,0,w,h)
      const sunX=w*.32,sunY=horizon*.68
      c.fillStyle=radial(c,sunX,sunY,h*.37,'#fffece','#ffb15cbb','#ff63922c')
      c.fillRect(0,0,w,h)
      if(quality>0){
        const rays=radial(c,sunX,sunY,h*.41,'#fffde970','#fff5ea35','#ffecbf00')
        const point=a=>({x:sunX+h*.41*cos(a),y:sunY+h*.41*sin(a)})
        for(let i=0;i<24;i++){
          const a=i*tau/24+t*.014
          poly(c,[{x:sunX,y:sunY},point(a),point(a+.048+.05*sin(i*2.8))],rays)
        }
      }
      oval(c,sunX,sunY,h*.045,h*.045,'#fffbdb')
    }
    const waterY=horizon+span*.072,fadeY=horizon+span*.242
    c.fillStyle=dusk?linear(c,0,waterY,0,fadeY,'#f295f000','#df86dc','#c365bf'):
      linear(c,0,waterY,0,fadeY,'#34d8ee00','#2fd2ef9d','#10bde1')
    c.fillRect(0,waterY,w,h)
    for(let i=0;i<4;i++){
      const x=(i%2 ? .8 : .18)*w+(.07*sin(i+t*.13)-.006*cx)*h
      const y=horizon-h*(.062+i*.047+.012*cos(t*.83+i))
      balloon(c,x,y,h*(.028+.009*i),i<2)
    }
  }else{
    if(bay){
      // The lower part of the bay is open water. Drift this reflection
      // gently below the floating arena, with a violet wash for night.
      const bw=bay.naturalWidth,bh=bay.naturalHeight
      const sw=bw*clamp(w/h*.324,.16,.92)
      const sx=.5*(bw-sw)+.012*bw*sin(t*.22)+cx*.0024*bw
      c.save();c.globalAlpha=.32
      c.drawImage(bay,sx,bh*(.672+.017*sin(t*.18)),sw,bh*.308,0,0,w,h)
      c.restore()
      c.fillStyle=linear(c,0,0,0,h,'#8129dc38','#3216bd74','#22076292')
      c.fillRect(0,0,w,h)
    }
    for(let i=0;i<9;i++){
      const x=(i+.5)*w/9+h*.036*cos(i+t*.29)-cx*h*.023
      const y=h*(.13+.35*sin(i*8.5+t*.37)),r=h*(.027+.017*((i*7)%5)/4)
      const color=i%2?'#c67eff':'#68faff'
      c.fillStyle=radial(c,x,y,r*4,color+'73',color+'00');c.fillRect(x-r*4,y-r*4,r*8,r*8)
      for(let n=-1;n<=1;n++){
        c.beginPath();c.moveTo(x+n*r*.46,y)
        c.quadraticCurveTo(x+r*(.46*n+.66*sin(i+t*1.4)),y+r*.75,x+r*(.46*n-.52*sin(i+t*1.4)),y+r*1.89)
        finishPath(c,null,color,r*.071)
      }
      oval(c,x,y,r,r*.87,radial(c,x-.41*r,y-.39*r,1.47*r,'#edffff',color,'#7556ff'))
      oval(c,x,y+r*.34,r*.85,r*.18,'#3131a895')
    }
  }
  for(let i=0;i<(quality>0?90:38);i++){
    const a=i*7.137
    const x=w*(.49+.489*sin(a))-.002*cx*h
    const y=night?h*(.5+.49*sin(a*3.19)):horizon+(h-horizon)*(.54+.46*cos(a*1.992))
    const glint=.5+.5*sin(2.3*t+i*7.82)
    if(glint<.2)continue
    const r=h*(.0015+.008*glint**4)
    if(i%4===0||night)star(c,x,y,r,'#ffffffbb',0,4)
    else oval(c,x,y,r*3.2,h*.0016,'#ffffff67')
  }
}


const flatRect=(P,x,y,a,b,w)=>[P(x-w/2,y,a),P(x+w/2,y,a),P(x+w/2,y,b),P(x-w/2,y,b)]
function ringPoints(P,x,y,s,r,arc=tau,a=0,n=42){
  const out=[]
  for(let i=0;i<=n;i++){
    const q=a+arc*i/n
    out.push(P(x+r*cos(q),y,s+r*sin(q)))
  }
  return out
}
function chevron(c,P,x,y,s,w,d,color){
  const q=w/2
  poly(c,[[0,0],[q,-.58],[q,-.16],[0,.42],[-q,-.16],[-q,-.58]].map(([u,v])=>P(x+u,y,s+d*v)),color)
}
function flags(c,P,p,side,s,color){
  const x=p.x+side*(p.w*.5+.1)
  const a=P(x,p.y-.4,s),b=P(x,p.y+1.935,s),k=b.k
  line(c,a,b,.117*k,'#efffff')
  poly(c,[b,P(x+1.57*side,p.y+2.08,s),P(x+1.27*side,p.y+1.6,s),P(x+1.57*side,p.y+1.18,s),P(x,p.y+1.04,s)],color)
  line(c,P(x+.86*side,p.y+1.96,s),P(x+.64*side,p.y+1.18,s),k*.23,'#fffbf2')
  oval(c,b.x,b.y,k*.108,k*.108,'#ffcf41')
}
function jumpCue(c,P,x,y,s,w){
  const a=P(x,y+.02,s),b=P(x,y,s+1.2)
  if(a.k<9)return
  chevron(c,P,x,y+.025,s+1.25,w,1,'#fff9e4')
  c.save();c.translate(a.x,a.y);c.scale(1,clamp((a.y-b.y)/a.k,.3,.83))
  c.strokeStyle='#1942a3';c.lineWidth=a.k*.17;c.fillStyle='white'
  c.font='900 '+a.k*.95+'px BB,sans-serif';c.textAlign='center';c.textBaseline='middle'
  c.strokeText('跳跃',0,0);c.fillText('跳跃',0,0)
  c.restore()
}
function deck(c,cam,p,sim){
  const P=cam.project,{w,x,y,to}=p,from=max(p.from,cam.near+1)
  if(to<=from)return
  const palette=palettes[sim.stage][p.id%3],rim=sim.stage===1?'#ffb234':'#ffcc2c',hot=sim.stage===1?'#c645fd':'#ff5197'
  const back=P(x,y,to),front=P(x,y,from)
  const top=flatRect(P,x,y,from,to,w)
  const lower=flatRect(P,x,y-1.16,from,to,w-.25)
  for(let i=0;i<4;i++){
    const next=(i+1)%4
    poly(c,[top[i],top[next],lower[next],lower[i]],palette[2])
  }
  for(const [drop,col] of [[.83,rim],[.64,palette[1]],[.18,palette[0]]]){
    const a=P(x-w*.5,y-drop,from),b=P(x+w*.5,y-drop,from)
    poly(c,[top[0],a,b,top[1]],col)
  }
  const finish=max(back.y+1,min(cam.h,front.y))
  poly(c,top,linear(c,0,back.y,0,finish,palette[0],palette[1],palette[0]),'#ffffff6e',max(1,back.k*.06))
  let n=0
  for(let s=p.to-.36;s>from;s-=2.36,n++){
    const near=max(from,s-2.37)
    if(P(x,y,s).y>cam.h+10)break
    if(n%3===0)line(c,P(x-w*.5,y,s),P(x+w*.5,y,s),max(1,P(x,y,s).k*.02),'#0b387829')
    for(const side of [-1,1]){
      const bx=x+side*(w*.5-.135)
      const a=P(bx,y+.1,s),b=P(bx,y+.1,near)
      const delta=.5*(a.k+b.k)
      if(p.rail){
        line(c,P(bx-side*.1,y,s),P(bx-side*.1,y,near),delta*.73,'#224d9349')
        line(c,a,b,delta*.558,n%2?hot:rim)
        line(c,P(bx,y+.259,s),P(bx,y+.259,near),delta*.133,'#ffffff80')
        if(n%3===2)line(c,a,P(bx,y+.1,s-.09),delta*.48,'#fff6fe')
      }
      poly(c,flatRect(P,bx-side*(p.rail ? .55 : .16),y+.014,max(s-1.1,from),s,.163),'#fffff7b9')
      if(n%7===3&&w>11.4&&s>11&&s<sim.map.finish-2)flags(c,P,p,side,s,hot)
    }
  }
  if(p.to<sim.map.finish&&p.to>cam.near+3){
    const spring=sim.map.pads.find(pad=>pad.pid===p.id&&pad.type==='spring')
    if(!spring)jumpCue(c,P,x,y,p.to-2.15,min(w*.47,3.8))
    else if(spring.w<w*.64){
      const side=spring.x<p.x?1:-1
      jumpCue(c,P,x+side*w*.249,y,p.to-2.16,min(w*.36,3.5))
    }
  }
}
function disc(c,cam,p,sim){
  const {x,y,s,r}=p,P=cam.project
  const night=sim.stage===2
  const scheme=night?['#6058fb','#231355','#16083e']:p.id%2?['#ffc16b','#ff7d34','#9748ae']:['#cf99fc','#9c52fb','#4e39b4']
  const center=P(x,y,s)
  const top=ringPoints(P,x,y,s,r)
  const tint=night?'#49faff':'#ffd837'
  for(const [dy,color] of [[1.14,scheme[2]],[.74,tint],[.54,scheme[1]]]){
    poly(c,ringPoints(P,x,y-dy,s,r),color)
  }
  poly(c,top,radial(c,center.x,center.y,center.k*r,scheme[0],scheme[1]),night?'#bb7aff':'#ffffffa6',.136*center.k)
  poly(c,ringPoints(P,x,y+.008,s,r-.48),null,night?'#a15af8':'#ffffff71',.106*center.k)
  const count=night?18:14
  for(let i=0;i<count;i++){
    const a=i*tau/count,arc=.82*tau/count
    const edge=ringPoints(P,x,y+.011,s,r-.91,arc,a,4)
    const inside=ringPoints(P,x,y+.011,s,r-1.12,arc,a,4).reverse()
    poly(c,edge.concat(inside),i%2?tint:night?'#ff5bd7':'#ffffffce')
  }
  if(night){
    for(let n=1;n<=3;n++)poly(c,ringPoints(P,x,y+.012,s,r*.24*n),null,n%2?'#aeadff57':'#ff7ae669',.11*center.k)
    for(let i=0;i<12;i++){
      const a=i*tau/12
      line(c,center,P(x+.91*r*cos(a),y+.012,s+.91*r*sin(a)),center.k*.049,'#08053659')
    }
  }else{
    for(let n=-1;n<=1;n++)chevron(c,P,x,y+.025,s+n*.878,3.55,1.04,'#ffffffdf')
  }
}
function pad(c,cam,p){
  const {x,y,s,w,d}=p,P=cam.project,near=s-d*.5,far=s+d*.5
  const k=P(x,y,s).k
  if(s<cam.near+2||s>cam.near+67)return
  const spring=p.type==='spring'
  poly(c,flatRect(P,x,y+.012,near,far,w),spring?'#cf583b':'#1c80ba')
  const tint=spring?['#fff166','#ff9125']:['#88ffeb','#00cbbb']
  poly(c,flatRect(P,x,y+.156,near,far,w),linear(c,0,P(x,y,far).y,0,P(x,y,near).y,...tint),'#fffbde',.087*k)
  const count=spring?max(1,Math.round(w/3.75)):1
  for(let i=0;i<count;i++){
    for(let n=-1;n<=1;n++){
      const px=x+((i+.5)/count-.5)*w
      chevron(c,P,px,y+.184,s+n*.24*d,w/count*.7,d*.235,'#fff')
    }
  }
}
function checkers(c,P,x,y,s,w){
  const num=20,step=w/num
  for(let i=0;i<num;i++)for(let j=0;j<2;j++)poly(c,flatRect(P,x-w/2+(i+.5)*step,y+.02,s-j*step,s+(1-j)*step,step+.025),(j+i)%2?'#fff':'#192d78')
}
function gate(c,cam,p,s,finish=false,cp=false){
  if(s<cam.near+2||s>cam.near+82)return
  const {x,y,w}=p,P=cam.project
  const u=P(x,y,s),k=u.k
  const height=cp?2.84:5.03
  const tint=finish?'#ff6261':'#197ee4'
  if(!cp)checkers(c,P,x,y,s,w)
  else poly(c,flatRect(P,x,y+.035,s-.35,s+.35,w),'#fff9')
  for(const side of [-1,1]){
    const dx=x+side*(w*.5-.49),step=height/6
    const base=P(dx,y,s),top=P(dx,y+height,s)
    shadow(c,base.x,base.y,k*.86,k*.34,.58)
    line(c,base,top,k*(cp ? .25 : .64),'#fff')
    for(let i=0;i<6;i+=2)line(c,P(dx,y+step*i,s),P(dx,y+step*(i+1),s),k*(cp ? .26 : .65),'#ffbe20')
    line(c,base,P(dx,y+.56,s),k*.9,'#ed4c9b')
    oval(c,top.x,top.y,k*.5,k*.5,'#ffab21','#fff2bb',k*.059)
    star(c,top.x,top.y,k*.478,'#fffdea')
    if(!cp&&s>cam.near+6.4){
      for(let i=0;i<3;i++){
        const r=k*(.44+.12*sin(PI*i/2))
        oval(c,top.x+side*k*(.61-.43*i),top.y-k*(.61+.53*sin(PI*i/2)),r,r*1.15,
          radial(c,top.x+side*k*(.47-.43*i),top.y-k*(.92+.53*sin(PI*i/2)),r*1.91,'#fff',['#ff548f','#08dcf5','#ffbc21'][i]))
      }
    }
  }
  if(cp||s<cam.near+6.6)return
  const sign=P(x,y+height,s),size=sign.k
  for(let i=0;i<16;i++){
    const dx=x-w/2+(i+.5)*w/16
    poly(c,[P(dx-.42,y+height,s),P(dx+.42,y+height,s),P(dx,y+height-.72,s)],confetti[i%6])
  }
  line(c,P(x-w/2,y+height,s),P(x+w/2,y+height,s),size*.21,'#ffb111')
  const len=(finish?6.4:5.46)*size
  badge(c,sign.x-len/2,sign.y-size*.66,len,1.32*size,size*.33,linear(c,0,sign.y-size,0,sign.y+size,tint,'#1645ae'),'#ffe46d',size*.096)
  for(const side of [-1,1])star(c,sign.x+side*(len*.5-.54*size),sign.y,.402*size,'#ffe537')
  c.fillStyle='#fff';c.strokeStyle='#103686';c.lineWidth=.124*size
  c.font='900 '+size*1.04+'px Lilita,sans-serif';c.textAlign='center';c.textBaseline='middle'
  const text=finish?'FINISH':'START'
  c.strokeText(text,sign.x,sign.y+size*.08,len-2.2*size);c.fillText(text,sign.x,sign.y+size*.08,len-2.2*size)
}


function bumper(c,cam,h){
  const P=cam.project
  const {x,y,s,r}=h
  const bot=P(x,y,s),top=P(x,y+h.h,s),R=r*bot.k
  const t=abs(clamp((cam.eye-y)/(s-cam.near),.11,.74))*R
  const shine=linear(c,bot.x-R,0,bot.x+R,0,'#d83a89','#ff82ad','#ff428c','#de1777','#ad1a82')
  oval(c,bot.x,bot.y,R,t,shine)
  c.beginPath();c.moveTo(bot.x-R,bot.y)
  c.lineTo(top.x-R,top.y);c.lineTo(top.x+R,top.y);c.lineTo(bot.x+R,bot.y)
  finishPath(c,shine)
  c.beginPath();c.moveTo(bot.x-R,bot.y)
  c.lineTo(top.x-R,top.y);c.lineTo(top.x+R,top.y);c.lineTo(bot.x+R,bot.y)
  c.quadraticCurveTo(bot.x,bot.y+t*1.8,bot.x-R,bot.y);c.closePath()
  c.save();c.clip()
  for(let j=0;j<2;j++){
    const fy=bot.y-(bot.y-top.y)*(.07+j*.437)
    c.beginPath();c.moveTo(bot.x-R*1.31,fy+.2*R);c.quadraticCurveTo(bot.x,fy+t,bot.x+R*1.29,fy-R*.46)
    finishPath(c,null,j===1?linear(c,bot.x-R,0,bot.x+R,0,'#e5e9ff','#fff','#d1b4dd'):'#ffb431',R*(j ? .376 : .19))
  }
  c.restore()
  oval(c,top.x,top.y,R,t,linear(c,0,top.y-t,0,top.y+t,'#ffc4e3','#ef508d'),'#ffe0ed',R*.053)
  c.save();c.translate(top.x,top.y);c.scale(1,t/R)
  star(c,0,0,R*.75,'#fff6ec');c.restore()
}
function mount(c,cam,h,p){
  if(!p)return
  const P=cam.project,half=p.w*.5+.42,top=h.cy+.23,at=P(h.cx,h.cy,h.s),k=at.k
  for(const side of [-1,1]){
    const x=p.x+side*half
    const a=P(x,h.y,h.s),b=P(x,top,h.s)
    line(c,a,b,.46*k,'#5134cc')
    for(let i=0;i<4;i++)line(c,P(x,top-1.1-i*1.47,h.s),P(x,top-1.16-i*1.47,h.s),.48*k,'#faf5ff')
    line(c,a,P(x,h.y+1.6,h.s),.883*k,'#ffae19')
    line(c,a,P(x,h.y+1.08,h.s),.93*k,'#fa468f')
    oval(c,b.x,b.y,k*.59,k*.59,radial(c,b.x-k*.25,b.y-k*.29,k*.92,'#fffad1','#ffbb21','#ed751f'))
  }
  for(let i=0;i<14;i++){
    const left=p.x+half*(i/7-1)
    line(c,P(left,top,h.s),P(left+half/7,top,h.s),.46*k,i%2?'#ffbb18':'#6337ec')
  }
  badge(c,at.x-.59*k,at.y-.4*k,1.18*k,.8*k,.2*k,'#5824b8')
  oval(c,at.x,at.y,k*.24,k*.24,'#ffdd24')
}
function swing(c,cam,h){
  const base=cam.project(h.cx,h.cy,h.s),p=cam.project(h.x,h.y+h.h,h.s)
  const r=p.k*h.r
  line(c,base,p,.125*p.k,'#67358e')
  line(c,base,p,.045*p.k,'#fffaeb')
  c.save();c.translate(p.x,p.y);c.rotate(atan((h.x-h.cx)/max(.01,h.cy-h.y-h.h))*.89)
  oval(c,0,0,r,r,'#ff4285');c.clip()
  for(let i=-2;i<=2;i++){
    c.beginPath();c.moveTo((i-.45)*r*.79,-r*1.23)
    c.bezierCurveTo((i-.72)*r*.77,-.36*r,(i+.75)*r*.9,.36*r,(i+.47)*r*.82,r*1.25)
    finishPath(c,null,['#ffe5b1','#fff','#ffb718','#fff','#fb2577'][i+2],.432*r)
  }
  oval(c,0,0,r,r,radial(c,-r*.35,-r*.49,r*1.52,'#fffc','#fff0','#47137181'))
  oval(c,-r*.42,-r*.56,.12*r,.062*r,'#ffffffa4');c.restore()
}
function wave(c,cam,h,t){
  const r=h.warning ? .96+.17*sin(t*18) : h.r
  const k=cam.project(0,0,0).k
  const points=ringPoints(cam.project,0,h.h,0,r,tau,0,58)
  for(const [size,color] of [[1.1,'#ff3d5654'],[.63,'#ff6b49'],[.28,'#ffdf37'],[.1,'#fffdf5']])poly(c,points,null,color,size*k)
}
function blade(c,a,b,ra,rb,color){
  const d=hypot(a.x-b.x,a.y-b.y)
  if(d<.1){oval(c,a.x,a.y,ra,ra,color);return}
  const nx=(b.y-a.y)/d,ny=(a.x-b.x)/d
  const corners=[{x:a.x+nx*ra,y:a.y+ny*ra},{x:a.x-nx*ra,y:a.y-ny*ra},
    {x:b.x-nx*rb,y:b.y-ny*rb},{x:b.x+nx*rb,y:b.y+ny*rb}]
  poly(c,corners,color,color,.7)
}
function bar(emit,c,cam,h,night){
  const n=2*Math.round(h.arm/.704)
  const ux=cos(h.a),us=sin(h.a),P=cam.project
  const pt=(d,v)=>P(h.x+d*ux,h.y+v,h.s+d*us)
  const one=pt(-h.arm,.03),two=pt(h.arm,.03)
  line(c,one,two,h.r*(one.k+two.k),'#1725765c')
  for(let i=0;i<n;i++){
    const d=h.arm*(i*2/n-1),dd=d+h.arm*2/n
    const s=h.s+(d+dd)*us*.5
    if(s<cam.near+1)continue
    emit(s,()=>{
      const a=pt(d,h.h),b=pt(dd,h.h)
      const ra=h.r*a.k,rb=h.r*b.k
      const color=i%2?'#ffffff':'#fb2c8c'
      const mx=.5*(a.x+b.x),my=.5*(a.y+b.y)
      const dx=b.x-a.x,dy=b.y-a.y,k=hypot(dx,dy)
      const fx=k<.01?0:dy/k,fy=k<.01?1:-dx/k
      const shade=linear(c,mx-fx*ra,my-fy*ra,mx+fx*ra,my+fy*ra,i%2?'#b295e8':'#b20a6a',color,i%2?'#fff':'#ff9ad2',color)
      if(i===0||i===n-1)oval(c,i===0?a.x:b.x,i===0?a.y:b.y,ra,ra,shade)
      blade(c,a,b,ra,rb,shade)
    })
  }
  emit(h.s-.25,()=>{
    const a=pt(0,0),b=pt(0,1.32),r=b.k*.631
    const color=night?'#bf61fe':'#1979e7'
    line(c,a,b,1.8*r,linear(c,a.x-r,0,a.x+r,0,color,'#82e8ff',color,'#39339f'))
    oval(c,b.x,b.y,r,r*(night ? .71 : .42),'#ff6ca8','#fffaa6',r*.114)
    star(c,b.x,b.y,r*.475,'#fff')
  })
}
function coin(c,p,i,t){
  const r=p.k*.429
  const icon=texture('coin')
  const fade=abs(cos(t*2.315+i*.71))
  c.save();c.translate(p.x,p.y);c.scale(.55+.45*fade,1)
  if(icon)c.drawImage(icon,-r,-r,r*2,r*2)
  else{oval(c,0,0,.88*r,.88*r,'#ffcd12','#ff7a00',r*.136);star(c,0,0,.575*r,'#fff1b7')}
  if(fade>.96)star(c,-r*.52,-r*.57,.31*r,'#fffcea',.45,4)
  c.restore()
}

function placeCharacter(view,cam,index,emit,actor,ghost){
  const {ctx:c,sim,t}=view,p=actor,primary=p.id===index&&!ghost
  if(p.out||p.rescue>0||(p.finished&&!p.human)||p.s<cam.near+.87||p.s>cam.near+72)return
  const {x,s}=p,P=cam.project,ground=sim.floorAt(x,s,p.y),feet=max(ground,p.y)
  const root=P(x,feet,s),head=P(x,feet+1.89,s)
  const floor=P(x,ground+.06,s),scale=root.k
  if(root.x< -2*scale||root.x>cam.w+2*scale)return
  if(ground> -3.5){
    const d=max(0,feet-ground),slant=clamp((cam.eye-ground)/max(.1,s-cam.near),.13,.78)
    shadow(c,floor.x+floor.k*.141,floor.y,floor.k*.9,floor.k*slant*.78,.54/(1+.3*d))
    if(primary)oval(c,floor.x,floor.y,floor.k*.734,floor.k*slant*.734,null,index?'#ff67b5':'#ffdd24',.091*floor.k)
  }
  if(primary||sim.mode==='room')view.markers[p.id]={x:head.x,y:head.y}
  if(ghost)view.ghostMarker={x:head.x,y:head.y}
  const dash=p.dash&&!view.calm
  const speed=min(1,hypot(p.vs,p.vx)/8.6)
  const running=sin(t*(p.boost?19:14)+p.id*.671)
  const tilt=dash?tau*(1-p.dash/DASH_DURATION):p.stun ? .42*sin(34*t) : .073*running*speed+.017*p.vx
  const xSpeed=clamp(p.vx*.158,-1,1)
  const actorSize=scale*(sim.stage===2?1.78:1.84)
  const covering=!primary&&sim.stage!==2&&p.s<cam.ps&&abs(p.x-cam.px)<1.36
  const fade=ghost ? .41 : covering ? .21 : 1
  emit(s-(feet-ground)*.8,()=>{
    if(root.y>cam.h+actorSize)return
    c.save();c.globalAlpha*=fade
    if(p.boost||dash){
      for(let i=0;i<5;i++){
        const phase=(i*.21+t*2)%1
        const x=root.x+(sin(i*3.8)*.61-phase*.63*xSpeed)*scale
        const y=root.y+scale*(phase*.546-.05)
        oval(c,x,y,scale*.151*(1-phase),scale*.186*(1-phase),i%2?'#fffce1b8':'#ffc829cb')
      }
    }
    const lift=abs(running)*speed*.12+.023*sin(3*t+p.id)
    buddy(c,p.skin,!p.finished&&p.aimS>-.136,root.x,root.y-lift*scale,actorSize,tilt,(1-.12*abs(xSpeed))*(1+.021*running*speed))
    if(p.invuln||ghost){
      const cx=root.x,cy=root.y-.781*scale,r=1.12*scale
      oval(c,cx,cy,r,r,radial(c,cx,cy,r,'#7beeff0a','#68dbed22','#75fbff7a'),'#aeffffc9',.044*scale)
      oval(c,cx-.54*r,cy-.654*r,r*.14,r*.075,'#ffffffdc')
    }
    c.restore()
  })
}
function actorLayer(view,cam,index){
  const {ctx:c,sim,t}=view,{stage,map}=sim,P=cam.project,night=stage===2
  const sequence=[]
  const emit=(s,paint)=>sequence.push({s,paint})
  if(!night){
    for(const cp of map.checkpoints)emit(cp.s,()=>gate(c,cam,cp,cp.s,false,true))
    emit(4.2,()=>gate(c,cam,map.platforms[0],4.2))
    emit(map.finish,()=>gate(c,cam,map.platforms[map.platforms.length-1],map.finish,true))
  }
  for(const h of map.hazards){
    if(h.s+(h.arm||h.r)<cam.near+1.1||h.s>cam.near+69)continue
    if(h.type==='wave'){
      if(h.warning||h.active)wave(c,cam,h,sim.time)
      continue
    }
    if(h.type==='bar'){bar(emit,c,cam,h,night);continue}
    if(h.s<cam.near+2)continue
    const pos=P(h.x,h.y,h.s)
    shadow(c,pos.x+.17*pos.k,pos.y,pos.k*h.r*1.7,pos.k*h.r*.61,.59)
    emit(h.s,()=>{
      if(h.type==='swing')mount(c,cam,h,map.platforms.find(p=>h.s>=p.from&&h.s<=p.to))
      c.save()
      if(h.s<cam.ps-.67&&abs(h.x-cam.px)<h.r+1.07)c.globalAlpha=.3
      if(h.type==='swing')swing(c,cam,h)
      else bumper(c,cam,h)
      c.restore()
    })
  }
  for(let i=0;i<map.coins.length;i++){
    const o=map.coins[i]
    if(!o.active||o.s<cam.near+2.2||o.s>cam.near+53)continue
    const pos=P(o.x,o.y+.106*sin(i*.837+t*3.52),o.s)
    if(pos.x< -pos.k||pos.x>cam.w+pos.k)continue
    const floor=P(o.x,night?0:map.platforms[o.pid].y+.02,o.s)
    shadow(c,floor.x,floor.y,.407*floor.k,.219*floor.k,.39)
    emit(o.s,()=>coin(c,pos,i,t))
  }
  for(const p of sim.players)placeCharacter(view,cam,index,emit,p,false)
  if(view.ghost)placeCharacter(view,cam,index,emit,view.ghost.players[0],true)
  sequence.sort((a,b)=>b.s-a.s)
  for(const obj of sequence)obj.paint()
}
export class LiteRace {
  constructor(ctx,sim,quality,ghost=null){
    this.ctx=ctx;this.sim=sim;this.quality=quality;this.ghost=ghost
    this.rigs=Array.from({length:sim.mode==='duo'?2:1},()=>({x:null,s:null,ground:null,rush:0}))
    this.markers=[];this.t=0;this.particles=[]
    this.resize(innerWidth,innerHeight)
    texture('bay');texture('coin')
    for(const p of [...sim.players,...(ghost?.players||[])]){texture('toy'+p.skin);texture('back'+p.skin)}
  }
  resize(w,h){
    this.width=max(1,w);this.height=max(1,h)
    this.split=this.rigs.length===2;this.wide=w>=h
    this.sw=this.split&&this.wide?w*.5:w
    this.sh=this.split&&!this.wide?h*.5:h
  }
  react(e){
    if(e.id<0||!this.sim.players[e.id]?.human)return
    const win=e.type==='finish'||e.type==='checkpoint'
    const count=win?43:10
    const color=e.type==='hit'?'#ff494d':e.type==='coin'?'#ffb406':'#dfffff'
    for(let i=0;i<count;i++){
      const a=i*2.4+Math.random()*.136
      this.particles.push({x:e.x,y:e.y+.23,s:e.s,dx:cos(a)*(win?7:2.78),dy:Math.random()*(win?8:2.76)+2,
        ds:sin(a)*(win?6:2.36),t:0,life:win?1.29:.44,r:.059+Math.random()*.079,c:win?confetti[i%6]:color})
    }
    if(this.particles.length>127)this.particles.splice(0,this.particles.length-127)
  }
  render(dt,pre=0,reduced=false){
    beginFrame(this)
    const {ctx:c,sim,sw:w,sh:h}=this,{map}=sim
    this.calm=reduced;this.t+=dt
    this.particles=this.particles.filter(o=>{o.t+=dt;return o.t<o.life})
    this.ghostMarker=null
    if(sim.mode==='room')this.markers.length=0
    for(let i=0;i<this.rigs.length;i++){
      this.markers[i]=null
      const ox=this.wide?i*w:0,oy=this.wide?0:i*h
      c.save();c.translate(ox,oy);c.beginPath();c.rect(0,0,w,h);c.clip()
      const cam=lens(this.rigs[i],sim.players[i],sim,w,h,pre,dt,reduced)
      backdrop(c,cam,sim.stage,this.t,this.quality)
      for(let j=map.platforms.length-1;j>=0;j--){
        const p=map.platforms[j]
        if(p.to<cam.near+.8||p.from>cam.near+86)continue
        if(p.type==='disc')disc(c,cam,p,sim)
        else deck(c,cam,p,sim)
      }
      for(const o of map.pads)pad(c,cam,o)
      const spot=this.assist!==false&&landing(sim,sim.players[i])
      if(spot&&spot.y> -2&&spot.s>cam.near+1.14){
        const pos=cam.project(spot.x,spot.y,spot.s),r=.875*pos.k
        const tilt=clamp((cam.eye-spot.y)/max(.1,spot.s-cam.near),.12,.83)
        c.save()
        c.globalAlpha=spot.alpha
        c.translate(pos.x,pos.y);c.scale(1,tilt)
        oval(c,0,0,r,r,null,'#1336708a',.278*r)
        oval(c,0,0,.81*r,.81*r,null,'#fff',.04*r)
        c.rotate(spot.turn)
        c.setLineDash([1.27*r,.30*r])
        oval(c,0,0,r,r,null,spot.edge<.57?'#ff6c25':i?'#ff69df':'#ffec29',.14*r)
        star(c,0,0,r*.235,'#fff',0,4)
        c.restore()
      }
      actorLayer(this,cam,i)
      if(this.markers[i]){this.markers[i].x+=ox;this.markers[i].y+=oy}
      if(!reduced){
        for(const v of this.particles){
          const u=v.t,point=cam.project(v.x+u*v.dx,v.y+v.dy*u-5.12*u*u,v.s+v.ds*u)
          if(point.depth<2.2)continue
          star(c,point.x,point.y,point.k*v.r*(1-u/v.life),v.c,u*7,4)
        }
      }
      c.restore()
    }
  }
  dispose(){this.particles.length=0;this.markers.length=0;this.ghost=null}
}
