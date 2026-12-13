import * as T from 'three'
import {group,piece,ball,ring,cyl,box,rope,star,softShape,roundedShape,fuse,shadow,disposeGroup} from './art.js'
import {pickSkin} from './cast.js'

const {sin,cos,abs,min,max,PI,sqrt,pow,exp}=Math
const clamp=(x,a=0,b=1)=>min(b,max(a,x))
const fade=(x,a,b)=>{let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
const signed=(x,e)=>Math.sign(x)*pow(abs(x),e)
const colors=new Map()
function rgb(c){
  if(!colors.has(c))colors.set(c,new T.Color(c).convertLinearToSRGB().toArray())
  return colors.get(c)
}
const blend=(a,b,f)=>a.map((e,i)=>e+(b[i]-e)*f)
function paint(mesh,fn){
  const g=mesh.geometry, {position:p,tint:c,surface:s}=g.attributes
  const v=new T.Vector3()
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i)
    const result=fn(v.x,v.y,v.z,v,i)
    if(result){
      const [col,ao=1,gloss]=result
      if(col!==null&&col!==undefined)c.setXYZ(i,...(Array.isArray(col)?col:rgb(col)))
      s.setY(i,ao)
      if(gloss!==undefined)s.setX(i,gloss);if(result[3]!==undefined)s.setZ(i,result[3])
    }
    p.setXYZ(i,v.x,v.y,v.z)
  }
  g.computeVertexNormals()
  return mesh
}
function oval(p,c,x,y,z,w,h,d,seg,gl,shape=.92){
  return paint(ball(p,c,x,y,z,w,h,d,seg,gl),(u,v,w,pos)=>{
    pos.set(signed(u,shape),signed(v,shape),signed(w,shape))
  })
}
function goggles(head,a,seg,hi){
  const g=group(head,0,.622,.518);g.rotation.x=-.67
  // A padded strap follows the whole back of the head.
  const strap=ring(head,a.trim,0,.464,-.045,.791,.072,seg*2,.45)
  strap.scale.set(1.053,.889,1.48); strap.rotation.x=Math.PI/2-.145
  const stripe=ring(head,a.scarf,0,.464,-.045,.847,.022,seg*2,.55)
  stripe.scale.set(1.052,.89,1.4);stripe.rotation.copy(strap.rotation)
  box(g,a.trim,0,0,0,.41,.125,.155,.06,1,.4)
  for(const k of [-1,1]){
    const lens=group(g,.323*k,0,0)
    lens.rotation.y=.37*k;lens.rotation.z=-.065*k
    oval(lens,a.trim,0,0,-.045,.324,.265,.115,seg,.4,.73)
    oval(lens,a.gold,0,.005,.005,.315,.255,.121,seg,.77,.74)
    oval(lens,0xffee99,0,.015,.043,.277,.218,.11,seg,.72,.76)
    const glass=ball(lens,0x1165c5,0,.008,.094,.256,.193,.088,seg,.91)
    paint(glass,(x,y,z,v)=>{
      v.set(signed(x,.74),signed(y,.74),signed(z,.84))
      let col=blend(rgb(0x19edea),rgb(0x1640b6),fade(v.y,-.9,.55))
      col=blend(col,rgb(0x38d8ff),fade(v.y,.05,.84)*.8)
      let m=v.x-v.y*.52
      col=blend(col,rgb(0xe0ffff),.38*(fade(m,-.57,-.48)-fade(m,-.22,-.16)+fade(m,-.04,.02)-fade(m,.1,.15)))
      return [col,1,.86]
    })
    if(hi){
      ball(lens,0xffffff,-.13,.08,.169,.05,.018,.009,12,.1,1).rotation.z=.72
      ball(lens,0xc2ffff,.16,-.069,.168,.016,.016,.009,12,.1,.8)
      ball(lens,a.gold,.314*k,0,-.06,.071,.09,.072,seg*.55,.64)
    }
    const merged=fuse(lens)
    g.add(merged);merged.position.copy(lens.position);merged.rotation.copy(lens.rotation);lens.removeFromParent()
  }
  const m=fuse(g);head.add(m);m.position.copy(g.position);m.rotation.copy(g.rotation);g.removeFromParent()
}
function ears(head,a,k,seg,hi){
  const long=a.kind==='bun',round=a.kind==='bear'
  const ear=group(head,k*(long?.473:round?.701:.678),long?.799:round?.573:.58,-.037)
  ear.rotation.z=k*(long?-.26:round?-.47:-.525)
  if(round||long){
    const h=long?.529:.34,w=long?.213:.325
    paint(ball(ear,a.fur,0,.04,0,w,h,.17,seg,.19),(x,y)=>[null,.72+.28*fade(y,-1,.3)])
    ball(ear,a.milk,0,.055,.085,w*.813,h*.805,.113,seg,.15)
    ball(ear,a.pink,0,.07,.122,w*.566,h*.644,.088,seg,.16)
  }else{
    const outer=roundedShape([[-.327,-.164],[0,.49],[.344,-.164]],.268)
    softShape(ear,a.fur,outer,0,.041,0,.098,.13,.21,0,hi?7:3)
    const inner=roundedShape([[-.246,-.124],[0,.35],[.246,-.124]],.285)
    softShape(ear,a.milk,inner,0,.045,.153,.053,.026,.16,0,hi?6:3)
    const inset=roundedShape([[-.185,-.085],[0,.233],[.185,-.085]],.31)
    softShape(ear,a.pink,inset,0,.046,.205,.03,.012,.22,0,hi?5:2)
  }
  if(hi&&k===1){
    star(ear,a.gold,.236,-.067,.172,.116,.048,.65).rotation.z=.4
  }
  const m=fuse(ear);head.add(m);m.position.copy(ear.position);m.rotation.copy(ear.rotation);ear.removeFromParent()
}
function createHead(parent,a,segments,hi,full){
  const head=group(parent,0,1.748,0)
  const tan=a.kind==='tanuki',cat=a.kind==='cat'
  const eyeGroups=[]
  paint(ball(head,a.fur,0,0,0,1,.832,.834,hi?168:full?46:21,.14),(x,y,z,v)=>{
    const u=abs(x)
    v.set(signed(x,.901)*(1-.076*y),signed(y,.924),signed(z,.93))
    let col=blend(rgb(a.fur),rgb(a.light),.49*fade(y,-.25,1))
    const cheeks=tan?-.393+.257*fade(u,.38,.764):-.365+.157*fade(u,.4,.757)
    let brow=cheeks+.263*exp(-9.4*x*x)+.038*exp(-17*(u-.285)**2)
    if(!tan)brow+=.046
    let mask=fade(v.y,brow+.021,brow-.025)*fade(z,-.02,.59)
    if(!hi)col=blend(col,rgb(a.milk),mask)
    if(tan||cat){
      const side=(1.-fade(z,-.21,.36))*(1.-fade(z,-.12,-.46))
      const stripes=(exp(-427*(y-.043-.13*z)**2)+exp(-550*(y-.195+.02*z)**2))*.41
      col=blend(col,rgb(a.tip),side*stripes*fade(u,.74,.94))
    }
    const blush=exp(-((u-.611)**2/.024+(v.y+.22)**2/.012))*fade(z,.32,.58)
    col=blend(col,rgb(a.pink),blush*.87)
    let ao=1.-.194*fade(y,-.55,-1)-.235*fade(z,.03,.6)*fade(y,.386,.692)*(1.-fade(y,.76,.91))
    if(hi){
      ao-=.105*exp(-((u-.335)**2/.022+(v.y+.045)**2/.052))*fade(z,.41,.75)
      ao-=.08*exp(-((u-.365)**2/.016+(v.y-.25)**2/.012))*fade(z,.41,.75)
    }
    return [col,ao,undefined,hi?-4+v.y-brow+(1-fade(z,.04,.64))*1.72:0]
  })
  for(const k of [-1,1]){
    ears(head,a,k,segments,hi)
    const eye=group(head,k*.378,-.037,.782)
    eye.rotation.y=k*.29;eye.rotation.x=.012
    const pupil=ball(eye,0x29172a,0,0,0,.114,.145,.065,segments,.57)
    if(full)paint(pupil,(x,y,z)=>[blend(rgb(0x241328),rgb(0x99422e),fade(y,-.1,-.92)*.82),1,.37])
    ball(eye,0xffffff,-.027,.052,.061,.032,.035,.011,hi?20:8,.01,1)
    if(full)ball(eye,0xfffcfc,.04,-.045,.058,.015,.015,.01,12,.1,.95)
    fuse(eye);eyeGroups.push(eye)
    ball(head,a.milk,.405*k,.233,.737,.123,.057,.033,segments,.15).rotation.set(-.275,k*.35,-k*.19)
    if(hi){
      const cheek=group(head,.601*k,-.183,.696);cheek.rotation.y=k*.485;cheek.rotation.x=.178
      ball(cheek,0xff8678,0,0,-.013,.115,.057,.024,30,.09,.25)
      for(const off of [-.055,.004,.062]){
        ball(cheek,0xffbe98,off,-.006,.008-k*off*.022,.008,.021,.007,14,.17).rotation.z=-.35
      }
      const m=fuse(cheek);head.add(m);m.position.copy(cheek.position);m.rotation.copy(cheek.rotation);cheek.removeFromParent()
    }
  }
  const nose=roundedShape([[-.075,.031],[.075,.031],[0,-.056]],.32)
  softShape(head,0x472138,nose,0,-.123,.846,.015,.018,.47,0,hi?5:2)
  if(hi)ball(head,0xffcdc7,-.022,-.111,.877,.015,.006,.004,12,.32)
  const smile=new T.Shape()
  smile.moveTo(-.131,0);smile.bezierCurveTo(-.075,-.028,-.034,-.012,0,.006)
  smile.bezierCurveTo(.043,-.019,.095,-.023,.131,0)
  smile.bezierCurveTo(.11,-.222,-.11,-.222,-.131,0)
  const mouth=softShape(head,0x4d2133,smile,0,-.194,.818,.012,.016,.1,0,hi?10:3);mouth.rotation.x=.25
  const tongue=new T.Shape()
  tongue.moveTo(-.091,-.099);tongue.bezierCurveTo(-.067,-.065,.056,-.059,.09,-.098)
  tongue.bezierCurveTo(.04,-.186,-.056,-.17,-.091,-.099)
  softShape(head,0xff6478,tongue,0,-.196,.842,.004,.008,.24,0,hi?8:3).rotation.x=.25
  if(hi){
    for(const k of [-1,1]){
      rope(head,0x542336,[[0,-.143,.85],[0,-.182,.849],[.069*k,-.207,.844],[.145*k,-.18,.837]],.014,14,8,.16)
      ball(head,0x542336,.145*k,-.18,.837,.014,.014,.014,12,.18)
    }
  }
  if(full)goggles(head,a,segments,hi)
  else {
    ring(head,a.trim,0,.481,0,.76,.084,16,.27).rotation.x=Math.PI/2
    for(const k of [-1,1]){
      ball(head,a.gold,k*.314,.626,.504,.309,.223,.187,10,.6)
      ball(head,0x18defa,k*.314,.656,.58,.262,.18,.16,10,.65)
    }
  }
  fuse(head)
  return {head,eyeGroups}
}
// The tail is a single curved, tapered mesh with inlaid bands.
function makeTail(p,a,hi,full){
  const pivot=group(p,.12,.48,-.392)
  if(a.kind==='bear'||a.kind==='bun'){
    ball(pivot,a.kind==='bun'?a.milk:a.light,-.12,.012,-.174,.25,.25,.245,hi?36:14,.17)
  } else {
    const path=new T.CatmullRomCurve3([[0,0,.02],[.393,-.108,-.22],[.88,-.083,-.296],[1.167,.174,-.324],[1.228,.474,-.363],[1.103,.707,-.352]].map(v=>new T.Vector3(...v)))
    const n=hi?120:full?42:22,sides=hi?32:full?14:8
    const tube=new T.TubeGeometry(path,n,1,sides)
    const ctr=new T.Vector3()
    paint(piece(pivot,tube,a.fur,0,0,0,.15),(x,y,z,v,i)=>{
      const t=Math.floor(i/(sides+1))/n
      const u=t*.995
      const cat=a.kind==='cat'
      const r=(cat?.135:.169+.115*sin(PI*pow(t,1.4)))*min(1,sqrt(max(.00001,1-pow(t,8))))
      path.getPointAt(t,ctr);v.sub(ctr).multiplyScalar(r).add(ctr)
      let col=rgb(a.fur)
      for(const [lo,hib,c] of [[.158,.252,a.tip],[.36,.463,a.milk],[.59,.71,a.tip],[.824,1.1,a.milk]]){
        const amount=fade(u,lo-.011,lo+.011)*fade(u,hib+.012,hib-.012)
        col=blend(col,rgb(c),amount*(c===a.tip?.66:1))
      }
      return [col,.61+.39*fade(t,.01,.58)]
    })
  }
  return pivot
}
export function mascot(parent,index=0,detail=2){
  const a=pickSkin(index),hi=detail===2,full=detail>0
  const seg=hi?42:full?15:9
  const root=group(parent),turn=group(root,0,1.298,0),torso=group(turn,0,-1.298,0)
  const {head,eyeGroups}=createHead(torso,a,seg,hi,full)
  const tail=makeTail(torso,a,hi,full)
  paint(ball(torso,a.fur,0,.642,0,.614,.637,.529,hi?92:seg*2,.17),(x,y,z,v)=>{
    v.x*=1.-.12*y
    let patch=fade(z,.57,.664)*fade(y,-.95,-.804)
    return [blend(rgb(a.fur),rgb(a.milk),patch),.985-.42*fade(y,-.018,.64)-.25*fade(y,-.51,-.998)]
  })
  const limbs=[]
  for(const k of [-1,1]){
    const arm=group(torso,k*.467,.805,.019),leg=group(torso,k*.316,.326,.015)
    const palm=ball(arm,a.fur,0,-.217,0,.18,.343,.195,seg,.2)
    paint(palm,(x,y,z,v)=>[blend(rgb(a.tip),rgb(a.fur),fade(y,-.235,-.124)),.64+.36*fade(y,1,-.32)])
    if(hi){
      ball(arm,a.tip,-k*.092,-.358,.116,.081,.094,.073,22,.21)
      ball(arm,a.pink,k*.005,-.385,.164,.067,.059,.019,24,.22)
      for(let i=-1;i<=1;i++){
        ball(arm,a.pink,k*.005+.056*i,-.458+abs(i)*.016,.126,.019,.022,.018,14,.17)
      }
    }
    fuse(arm)
    const foot=oval(leg,a.tip,0,-.131,.08,.232,.205,.296,seg,.21,.89)
    paint(foot,(x,y,z)=>[null,.996-.36*fade(y,.06,1)-.21*fade(y,-.45,-1)])
    if(hi){
      for(const v of [-1,0,1])ball(leg,0xffbd82,v*.079,-.163,.372-.012*abs(v),.022,.015,.018,12,.22)
      fuse(leg)
    }
    limbs.push({k,arm,leg})
  }
  const collar=ring(torso,a.scarf,0,.921,.008,.494,.15,hi?80:full?36:18,.36)
  collar.rotation.x=PI/2+.053;collar.scale.y=.951
  if(full){
    const edge=ring(torso,a.trim,0,.88,.007,.476,.14,hi?64:28,.21)
    edge.rotation.x=PI/2+.053;edge.scale.y=.981
    const piping=ring(torso,0xa7fcea,0,.929,.006,.642,.013,hi?64:24,.26)
    piping.rotation.x=PI/2+.053;piping.scale.y=.951
  }
  const badge=star(torso,a.gold,0,.813,.621,.192,.073,.71);badge.rotation.x=.078
  if(hi){
    star(torso,0xfff485,0,.834,.662,.114,.032,.57).rotation.x=.078
    for(const k of [-1,1])ball(torso,0x793c32,.041*k,.814,.687,.009,.019,.008,10,.15)
  }
  // Short split scarf with a star button on the back.
  ball(torso,a.scarf,0,.836,-.56,.177,.152,.142,seg,.42)
  const scarf=group(torso,.016,.836,-.546)
  for(const k of [-1,1]){
    const shape=roundedShape([[-.105,.039],[.058,.039],[.18,-.464],[.01,-.401],[-.114,-.49]],.17)
    const cloth=softShape(scarf,k===1?a.scarf:a.trim,shape,k*.047,0,-.108,.034,.03,.23,0,hi?4:2)
    cloth.rotation.set(.49+k*.24,.03*k,.42*k)
  }
  fuse(scarf);fuse(torso)
  const pose=(t,{run=0,step=t*11,air=0,spin=0,hit=0,wave=0,lean=0,hop=0,dance=0,land=0}={})=>{
    const swing=sin(step)*run, bob=(1-run)*sin(t*3), hype=wave+dance
    const height=.014*bob+.072*Math.abs(swing)+hop
    turn.position.y=1.304+height
    turn.rotation.set(.142*run+spin+.09*air,.058*swing,.071*bob*(hi?1:0)+hit*.5+.166*lean+.125*hype*sin(t*7),'ZXY')
    turn.scale.set(1+land*.067,1-land*.105+.018*bob,1+land*.05)
    head.rotation.z=.034*sin(t*2.37)+.055*swing+.073*hype*cos(t*6)
    head.rotation.x=-.028-.024*cos(t*2.78)-.09*run-.05*air
    head.rotation.y=.046*sin(t*1.7)
    head.position.y=1.753+.017*bob
    const wink=(t+1.34)%4.53,blink=1-.972*exp(-((wink-3.22)**2)/.004)
    for(const e of eyeGroups)e.scale.y=blink
    tail.rotation.z=-.107+.105*sin(t*3.86)+.18*swing+.16*air
    tail.rotation.y=.084+.113*sin(t*2.5)+.18*run
    scarf.rotation.x=.072*sin(t*4.2)+.626*run+.46*air;scarf.rotation.z=.135*sin(t*3.2)+.27*swing
    for(const {k,arm,leg} of limbs){
      const up=clamp((k<0?wave:0)+dance)
      arm.position.x=k*(.478+up*.05)
      arm.position.z=.06+up*.46
      arm.rotation.set(-k*swing*.836-.092-.09*air+.12*up,-k*up*.59,k*(.47+.074*bob+.33*run+.868*air+up*(1.36+.27*sin(t*12))),'YZX')
      leg.rotation.x=k*swing*.899-.065+.43*air*k
      leg.position.y=.326+.073*abs(swing)+.073*air-.013*bob
      leg.rotation.z=k*(.074+.22*air)
    }
  }
  pose(0)
  return {root,turn,head,pose,dispose:()=>disposeGroup(root)}
}
