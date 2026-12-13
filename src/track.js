// Bounce Bay • physical obstacle course and animated props.
// Only this adapter translates +s (course progress) to Three's -z.
import * as T from 'three'
import { casts } from './sunlight.js'
import { group, piece, ball, box, cyl, star, fuse, disposeGroup, vinyl } from './art.js'
import { PI, TAU, mattress, chevron, arcInk, candyPole, collar, stripedBall, arch, pennant } from './track-shapes.js'
import { foamMaterial, foamTop, ContactSheet, arenaMaterial, padLights } from './track-surfaces.js'

const C = {
  white:0xfffcef, cream:0xffefb1, pink:0xff3478, rose:0xed165f, berry:0xb10859,
  red:0xf74b4e, orange:0xff8812, mango:0xffb416, lemon:0xffda33,
  mint:0x26f3bc, jade:0x06c78e, grass:0x96ef41, ice:0x8dfbff,
  cyan:0x1fcefc, blue:0x0987e4, ocean:0x1266cc, navy:0x223488,
  plum:0x873ce5, purple:0x5e35ba, violet:0x753cf3, midnight:0x28175e
}
const themes=[
  {
    floor:[0x1caaf1,0x0bbfc2,0x3d9eff,0x25bfd7,0x219aea],
    rim:C.cyan, dark:C.ocean, stripe:C.pink, trim:C.lemon,
    rail:[C.pink,C.mango], flag:C.pink, check:C.navy, sign:C.blue,
    disc:[0xff8d36,0xf951a0]
  },
  {
    floor:[0xa568e5,0xdf70ae,0x8183f6,0xae63da,0xe4749d],
    rim:0xff91bf, dark:C.purple, stripe:C.violet, trim:C.mango,
    rail:[C.mango,C.pink], flag:C.violet, check:0x46278d,sign:C.purple,
    disc:[0xff9942,0xe669b0,0x9890ff]
  },
  {dark:C.midnight,check:C.violet,sign:C.plum}
]

const sides=[-1,1]
const white=C.white
const clamp=(x,low,high)=>Math.min(high,Math.max(low,x))

// Static racing inlays are batched together with the rest of their platform.
function checks(g,x,y,z,width,cols,rows,light,dark,depth) {
  const w=width/cols,h=depth || w
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++) {
    const geo=new T.PlaneGeometry(w+.001,h+.001)
    geo.rotateX(-PI*.5)
    piece(g,geo,(i+j)%2?dark:light,x+(i+.5-cols*.5)*w,y,z+(j+.5-rows*.5)*h,.05,.57)
  }
}
function flatStar(g,color,x,y,z,r,emit=.5) {
  const points=[]
  for(let i=0;i<10;i++) {
    const u=i%2?.54:1,a=i*PI*.2
    points.push(new T.Vector2(Math.sin(a)*r*u,Math.cos(a)*r*u))
  }
  const m=piece(g,new T.ShapeGeometry(new T.Shape(points)),color,x,y,z,.1,emit)
  m.rotation.x=-PI*.5
  return m
}

function stripeDeck(g,t,p,mat,quality,showGuide) {
  const {w,d,id,rail}=p, color=t.floor[id%t.floor.length]
  const edge=.21, radius=.78
  // Air mattress on a narrower dark keel, with a thin hot-colour seam.
  mattress(g,t.dark,0,-.89,0,w-.26,.64,d-.26,.95,.27,.29,3)
  mattress(g,t.trim,0,-.645,0,w-.05,.25,d-.05,.85,.11,.28,3)
  mattress(g,color,0,-.317,0,w,.634,d,radius,edge,.32,3)
  foamTop(g,mat,0,.002,0,w-2*edge,d-2*edge,radius-edge,color)

  for(const side of sides) {
    if(rail) {
      const x=side*(w*.5-.085), L=d-1.1
      // Tubular guard rails alternate long saturated panels with ivory ties.
      const count=Math.round(L/2.45)
      const bars=g.children.length
      candyPole(g,x,.14,0,L,.325,t.rail,count,.16,quality?12:9)
      for(let k=bars;k<g.children.length;k++) g.children[k].rotation.x=PI*.5
      for(let k=2;k<count;k+=3) {
        const z=L*(k/count-.5)
        cyl(g,white,x,.14,z,.339,.339,.19,12,.31).rotation.x=PI*.5
      }
      for(const end of sides) {
        ball(g,t.trim,x,.14,L*.5*end,.327,.327,.327,10,.4)
      }
    } else {
      // Unprotected edges have a flat stripe, never a misleading 3D barrier.
      for(let a=-d*.5+1.5;a<d*.5-.55;a+=2.3) {
        const mesh=piece(g,new T.PlaneGeometry(.17,1.37),t.trim,side*(w*.5-.34),.009,a,.22,.5)
        mesh.rotation.x=-PI*.5
      }
    }
    // Split-lane arrows and gently banked feathery flags mark the course edge.
    if(w>=11.5) {
      const slots=Math.max(1,Math.floor(d/18))
      for(let k=0;k<slots;k++) {
        const z=d*(.5-(k+.62)/slots)
        const zWorld=p.s-z
        if(zWorld<10 || (id===0&&zWorld<16))continue
        sideFlag(g,t,side*(w*.5+.3),-.52,z,side,2.32+(k%2)*.45,k+id)
      }
    }
  }
  if(w>6.5 && !showGuide) {
    for(const side of sides) {
      const inset=Math.min(w*.22,3.2)
      for(let i=0;i<2;i++) {
        chevron(g,0xebffff,inset*side,.013,-d*.5+4.85+i*.66,1.6,.69,.255,.67)
      }
    }
  }
}

function sideFlag(g,t,x,y,z,sign,h,idx) {
  const color=idx%2?t.flag:t.trim
  const width=1.15,height=.84
  const x2=x+sign*width,ym=y+h
  cyl(g,white,x,y+h*.5,z,.047,.065,h,7,.24)
  cyl(g,t.dark,x,y+.52,z,.134,.18,.62,9,.28)
  ball(g,t.trim,x,ym,z,.115,.115,.115,8,.35)
  // A double fold gives the flag volume without requiring transparent textures.
  const a=[x,ym-.12,z],b=[x2,ym-.04,z+.2],c=[x,ym-height-.12,z],d=[x2,ym-height,z+.2]
  pennant(g,color,[a,b,c]);pennant(g,color,[b,c,d])
  const end=x2+sign*.54
  pennant(g,t.rim,[[x2,ym-.04,z+.2],[end,ym-height*.26,z-.04],[x2,ym-height*.53,z+.2]])
  pennant(g,t.rim,[[x2,ym-height*.53,z+.2],[end,ym-height-.15,z-.04],[x2,ym-height,z+.2]])
  // Bright diagonal identifying stripe.
  const stripe=piece(g,new T.PlaneGeometry(.31,.745),white,(x+x2)*.5,ym-.48,z+.136,.17,.39)
  stripe.rotation.y=-sign*.17
  stripe.rotation.z=-sign*.23
}

function steppingStone(g,t,p,mat,quality) {
  const r=p.r,n=quality?48:32
  const base=t.disc[p.id%t.disc.length]
  collar(g,t.dark,0,-1,0,r-.32,.62,.23,n,.35)
  collar(g,t.trim,0,-.7,0,r-.06,.32,.15,n,.35)
  collar(g,base,0,-.337,0,r,.674,.266,n,.33)
  foamTop(g,mat,0,.004,0,(r-.266)*2,(r-.266)*2,r-.266,base,true)
  for(let k=0;k<20;k++) {
    arcInk(g,k%2?white:t.trim,0,.013,0,r-1.26,r-1,TAU*k/20,TAU*(k+.73)/20,4)
  }
  for(let i=0;i<3;i++) chevron(g,white,0,.018,(i-1)*.86,3.66,1.26,.38)
  for(const sign of sides) {
    flatStar(g,t.trim,sign*r*.55,.012,0,.56,.45)
    if(p.moving) {
      const edge=sign*(r-.53)
      // A short axle is only a visual cue, not a landing surface.
      cyl(g,t.dark,edge,-.75,0,.24,.24,1.6,12).rotation.z=PI*.5
      ball(g,t.trim,edge+sign*.78,-.75,0,.29,.29,.29,9,.6)
    }
  }
}


// Teach the first unaided leaps in the world itself. A split route gets a
// prompt only on the side without a spring. Every part is anchored to map data.
function manualJumpLane(map,p) {
  const section=map.sections[p.section], next=map.sections[p.section+1]
  if(!next)return null
  if(next.options.length>1) {
    const right=next.options[next.options.length-1]
    return {x:right.x-.32,target:right.x,end:next.from,dy:right.y-p.y}
  }
  if(section.options.length>1) {
    const target=p.x*.85
    return {x:p.x,target,end:next.from,dy:next.options[0].y-p.y}
  }
  if(next.options[0].type==='disc' && !map.pads.some(k=>k.pid===p.id&&k.type==='spring')) {
    const target=next.options[0].baseX
    return {x:p.x*.5+target*.5,target,end:next.from,dy:next.options[0].y-p.y}
  }
  return null
}

function jumpGuide(g,p,lane,textures) {
  const {x,target,end,dy}=lane
  const y=p.y+.034,z=-p.to
  if(typeof document!=='undefined') {
    if(!textures.jump) {
      const c=document.createElement('canvas')
      c.width=640;c.height=252
      const ctx=c.getContext('2d')
      ctx.save()
      ctx.translate(320,133)
      ctx.transform(1,0,-.1,1,0,0)
      ctx.font='900 192px BB, sans-serif'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.lineWidth=24
      ctx.lineJoin='round'
      ctx.strokeStyle='#255590'
      ctx.strokeText('跳跃',0,2)
      ctx.fillStyle='#fbffff'
      ctx.fillText('跳跃',0,0)
      ctx.restore()
      const map=new T.CanvasTexture(c)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      textures.push(map)
      textures.jump=map
    }
    const label=new T.Mesh(new T.PlaneGeometry(4.56,3.43),new T.MeshBasicMaterial({
      map:textures.jump,alphaTest:.27,polygonOffset:true,polygonOffsetFactor:-1
    }))
    label.rotation.x=-PI*.5
    label.position.set(x,y,z+2.94)
    g.add(label)
  }
  for(const side of sides) {
    for(let k=0;k<2;k++) {
      const ox=x+side*1.97
      chevron(g,white,ox,y,z+2.54+k*.82,.88,1,.37,.75)
    }
  }
  // This dashed trajectory is distinct from the larger collectable coins.
  for(let i=0;i<7;i++) {
    const f=(i+1)/8
    const size=.055+.053*Math.sin(f*PI)
    const v=p.y+dy*f+1.52*4*f*(1-f)
    ball(g,white,x+f*(target-x),v,z+.73-(end-p.to+1.46)*f,size,size,size,7,.05,.78)
  }
}

function paintPad(g,p) {
  const spring=p.type==='spring', {w,d,x}=p, z=-p.s,y=p.y
  const rim=spring?0xed465d:0x046eae
  const main=spring?0xff9419:0x00ce94
  const lit=spring?0xffd029:0x76ffac
  const edge=spring?0xffef92:0xbdfff3
  const drop=spring?0xeb5b22:0x009a9e
  mattress(g,rim,x,y+.034,z,w,.11,d,.46,.045,.2,2)
  mattress(g,lit,x,y+.076,z,w-.16,.077,d-.16,.39,.032,.25,2)
  mattress(g,main,x,y+.115,z,w-.38,.047,d-.34,.32,.022,.21,2)
  const n=spring?Math.max(1,Math.round(w/3.15)):1
  const width=(w-.56)/n
  for(let i=0;i<n;i++) {
    const cx=x+width*(i+.5-n*.5)
    const chevrons=spring?2:3
    const step=(d-.57)/(chevrons+.36)
    for(let k=0;k<chevrons;k++){
      const cz=z+(k-(chevrons-1)*.5)*step
      const ww=width*(spring?.66:.74)
      chevron(g,drop,cx,y+.149,cz+.091,ww,step*1.06,step*.44)
      chevron(g,k===0?white:k===1?edge:lit,cx,y+.166,cz,ww,step*1.06,step*.44,.8)
    }
  }
  for(const side of sides) {
    for(let j=0;j<(spring?2:3);j++) {
      const length=(d-.6)/(spring?2:3)
      box(g,edge,x+side*(w*.5-.275),y+.155,z+(j+.5)*length-(d-.6)*.5,.11,.026,length*.75,0,1,.05,.65)
    }
  }
}

function checkpoint(g,t,p,index) {
  const {w,x,y,s}=p
  const z=-s
  checks(g,x,y+.019,z,w-.94,Math.max(14,Math.round(w*1.58)),2,white,t.check,.38)
  for(const side of sides) {
    const xx=x+side*(w*.5+.15)
    collar(g,t.dark,xx,y+.22,z,.52,1,.17,14,.36)
    collar(g,0x12d3aa,xx,y+.83,z,.425,.6,.16,14)
    cyl(g,white,xx,y+1.92,z,.106,.154,2.25,10,.31)
    for(let i=0;i<3;i++) {
      cyl(g,0x10d49f,xx,y+1.52+.52*i,z,.149-.011*i,.15-.011*i,.26,10,.27)
    }
    ball(g,t.trim,xx,y+3.12,z,.66,.66,.28,14,.42)
    star(g,white,xx,y+3.12,z+.27,.54,.085,.3,.55)
    const a=[xx,y+2.62,z],b=[xx+side*1.7,y+2.78,z+.25],c=[xx,y+1.6,z]
    pennant(g,index%2?C.mint:C.jade,[a,b,c])
  }
}

function signFace(g,text,y,w,h,textureList) {
  if(typeof document==='undefined')return
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=256
  const ctx=canvas.getContext('2d')
  // The word is rasterized once. Framing, lights and side stars are geometry.
  ctx.save()
  ctx.translate(512,136)
  ctx.font='190px Lilita, "Arial Black", sans-serif'
  const width=ctx.measureText(text).width
  ctx.scale(930/Math.max(1,width),1.16)
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.lineJoin='round'
  ctx.strokeStyle='#142983'
  ctx.lineWidth=20
  ctx.strokeText(text,0,7)
  ctx.fillStyle='#f58714'
  ctx.fillText(text,0,6)
  const gradient=ctx.createLinearGradient(0,-84,0,60)
  gradient.addColorStop(0,'#ffffff');gradient.addColorStop(.42,'#fffcee')
  gradient.addColorStop(1,'#ffe27d')
  ctx.fillStyle=gradient
  ctx.fillText(text,0,-2)
  ctx.restore()
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  textureList.push(map)
  const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,alphaTest:.25}))
  label.position.set(0,y,.496)
  g.add(label)
}

function gate(root,t,p,s,finish,textureList,quality) {
  const {x,y,w}=p, half=w*.5+.23
  const g=group(root,x,y,-s)
  const h=finish?5.5:4.98
  const cream=t.trim, stripe=finish?C.pink:t.flag
  const n=Math.round((w-1)/.67)
  checks(g,0,.025,0,w-.9,n,finish?3:2,white,t.check,.58)
  for(const side of sides) {
    const xx=side*half
    collar(g,t.dark,xx,.1,0,.78,1.48,.22,16)
    collar(g,stripe,xx,.97,0,.665,.72,.17,16,.43)
    candyPole(g,xx,(1.26+h)/2,0,h-1.24,.44,[cream,white],8,.1,14)
    collar(g,t.sign,xx,h-.04,0,.565,.53,.17,16)
    ball(g,stripe,xx,h+.28,0,.72,.72,.72,14,.44)
    star(g,cream,xx,h+.28,.65,.51,.12,.35,.27)
    // Large split racing pennant at each pylon.
    const out=side*1.97,from=h-.45
    for(let i=0;i<5;i++)for(let j=0;j<3;j++) {
      const mx=xx+out*(i+.5)/5
      const m=piece(g,new T.PlaneGeometry(.414,.387),(j+i)%2?white:t.check,mx,from-(j+.5)*.386+(i+.5)*.043,(i+.5)*.045,.24,.25)
      m.rotation.z=.108*side
      m.rotation.y=-.11*side
    }
    if(finish || quality) {
      // Air-filled tri-colour bouquets frame each outside corner.
      for(let j=0;j<3;j++) {
        const bx=xx+side*(.74+j*.57), by=h+1.17+(j%2)*.53
        const bz=-.67-j*.16
        const color=[C.mint,stripe,cream][j]
        const base=new T.Vector3(xx,h-.35,-.2),top=new T.Vector3(bx,by,bz)
        const link=cyl(g,white,(bx+xx)/2,(by+h-.35)/2,(bz-.2)/2,.018,.022,top.distanceTo(base),5)
        link.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),top.sub(base).normalize())
        ball(g,color,bx,by,bz,.56,.68,.56,12,.51)
      }
    }
  }
  fuse(g)
  const overhead=group(g)
  if(finish) {
    for(let i=0;i<3;i++) arch(overhead,[C.cyan,C.mango,C.pink][i],0,h-1,-.7,half-1.48+i*.77,2.42+i*.75,.43,32,9)
    for(const sign of sides) {
      for(let i=0;i<3;i++) {
        const r=.83+(i%2)*.39
        ball(overhead,white,sign*(half-1.8+i*.75),h-1.15+.23*(i%2),-.28,r,r*.88,r*.7,12,.2)
      }
    }
  } else {
    for(const sign of sides) {
      const end=sign*half
      cyl(overhead,C.orange,end*.5,h+.14,0,.14,.14,half,10,.33).rotation.z=PI*.5
      const begin=3.39, count=6
      for(let k=0;k<count;k++) {
        const a=begin+(half-begin)*k/count,b=begin+(half-begin)*(k+1)/count
        pennant(overhead,[C.pink,C.lemon,C.cyan,white][k%4],[
          [sign*a,h+.08,.07],[sign*b,h+.08,.07],[sign*(a+b)*.5,h-.68,-.19]
        ])
      }
    }
  }
  const wide=finish?7.8:7
  mattress(overhead,t.dark,0,h,0,wide, .61, 1.7,.63,.22,.4,5).rotation.x=PI*.5
  mattress(overhead,C.lemon,0,h,.2,wide-.16,.33,1.63,.55,.13,.3,5).rotation.x=PI*.5
  mattress(overhead,t.sign,0,h,.36,wide-.36,.24,1.42,.49,.11,.37,5).rotation.x=PI*.5
  signFace(overhead,finish?'FINISH':'START',h,wide-2.2,1.48,textureList)
  for(const side of sides) {
    star(overhead,C.lemon,side*(wide*.5-.66),h,.51,.43,.17,.34,.34)
  }
  fuse(overhead)
  return {g,overhead}
}

function bumper(g,h,quality) {
  const r=h.r,top=h.h,seg=quality?23:16
  collar(g,C.berry,0,.18,0,r*.93,.38,.12,seg,.35)
  collar(g,C.orange,0,.35,0,r*.99,.27,.12,seg,.44)
  const height=top-.52
  candyPole(g,0,.37+height*.5,0,height,r*.975,[C.rose,white,C.pink],3,Math.min(.23,height*.22),seg)
  collar(g,C.pink,0,top-.2,0,r,.4,.165,seg,.46)
  collar(g,0xff768d,0,top-.03,0,r*.796,.095,.045,seg,.34)
  arcInk(g,white,0,top+.024,0,r*.62,r*.686,0,TAU,seg)
  flatStar(g,0xffef8f,0,top+.032,0,.53*r,.45)
  if(h.moving) {
    // Moving cushions have a broad gold belt, also visible from ground level.
    collar(g,C.mango,0,.38,0,r*1.005,.2,.056,seg,.46)
  }
}

function bumperPath(g,h,t) {
  const L=h.motion[0],r=h.r
  for(const k of sides) {
    const x=h.baseX+k*L,z=-h.s
    arcInk(g,t.check,x,h.y+.017,z,r*.81,r*.96,0,TAU,18,.43)
    arcInk(g,C.lemon,x,h.y+.02,z,r*.74,r*.86,0,TAU,18,.42)
  }
  const count=Math.ceil(2*L/.72)
  for(let i=0;i<count;i++) {
    box(g,C.cream,h.baseX+2*L*((i+.5)/count-.5),h.y+.012,-h.s,.39,.014,.12,0,1,.28,.37)
  }
}

function axle(g,h,night) {
  const y=h.h
  const base=night?C.violet:C.ocean
  const accent=night?C.cyan:C.mango
  const top=night?C.pink:C.rose
  arcInk(g,night?C.ice:C.cream,0,.013,0,.92,1.02,0,TAU,32)
  collar(g,base,0,.158,0,.78,.34,.14,20)
  collar(g,accent,0,.305,0,.67,.18,.067,20)
  cyl(g,base,0,y,0,.54,.55,.8,22,.37)
  collar(g,top,0,1.12,0,.66,.52,.19,22,.52)
  arcInk(g,C.cream,0,1.39,0,.385,.428,0,TAU,22)
  flatStar(g,white,0,1.399,0,.34,.65)
}

function arm(g,h,night,quality) {
  const r=h.r, l=h.arm
  candyPole(g,0,h.h,0,2*l,r,[night?0xff218b:0xfa235b,white],Math.round(l*2.46),.16,quality?12:9,true)
  for(const side of sides) {
    const x=l*side
    collar(g,night?C.ice:C.mango,x-side*.22,h.h,0,r*1.19,.24,.078,12,.41,.2).rotation.z=PI*.5
    ball(g,C.pink,x,h.h,0,r*1.22,r*1.21,r*1.21,10,.53)
  }
}

function pendulumMount(g,t,h,p) {
  const z=-h.s, half=p.w/2+.42, top=h.cy+.23
  const level=h.y, height=top-level
  for(const side of sides) {
    const x=p.x+side*half
    cyl(g,t.dark,x,level+height*.5,z,.17,.29,height,10,.37)
    collar(g,t.trim,x,level+.57,z,.53,1.75,.23,13,.38)
    collar(g,C.pink,x,level+1.67,z,.42,.7,.17,13,.41)
    for(let i=0;i<4;i++) {
      cyl(g,white,x,level+height-1.5*i-.7,z,.192+.019*i,.192+.019*i,.32,9,.27)
    }
    ball(g,t.trim,x,top,z,.58,.58,.58,12,.36)
  }
  candyPole(g,p.x,top,z,half*2,.235,[t.flag,t.trim],14,.1,11,true)
  box(g,t.dark,h.cx,h.cy,z,1.2,.7,.91,.24,1,.34)
  ball(g,t.trim,h.cx,h.cy,z+.43,.25,.25,.16,11,.39)
}

function pendulum(g,h,quality) {
  const len=Math.hypot(h.x-h.cx,h.cy-h.y-h.h)
  cyl(g,0x393779,0,-len*.5,0,.074,.09,len,9,.32)
  collar(g,C.mango,0,-len+h.r+.09,0,.276,.31,.11,13,.5)
  stripedBall(g,0,-len,0,h.r,[C.pink,white,C.mango,white,C.cyan,white,C.rose,white],8,quality?5:3)
}

function arena(root,p,quality,light) {
  const g=group(root),r=p.r,segments=quality?96:64
  collar(g,C.midnight,0,-1.22,0,r-.43,.77,.32,segments,.4)
  collar(g,0xec3bcb,0,-.97,0,r-.18,.32,.156,segments,.33,.38)
  collar(g,0x5738c2,0,-.53,0,r,.89,.36,segments,.34)
  collar(g,0x35dafa,0,-.18,0,r,.27,.1,segments,.39,.39)
  collar(g,0x2a2387,0,-.081,0,r-.116,.156,.054,segments,.25)
  for(let i=0;i<36;i++) {
    const a=i*TAU/36
    const m=box(g,i%3?C.ice:C.pink,(r-.01)*Math.cos(a),-.56,(r-.01)*Math.sin(a),.096,.27,1.1,.045,1,.3,.7)
    m.rotation.y=-a
  }
  fuse(g)
  const mat=arenaMaterial(light)
  const disk=new T.Mesh(new T.CircleGeometry(r-.123,segments),mat)
  disk.position.y=.004
  disk.rotation.x=-PI*.5
  g.add(disk)
  return (t,wave)=>{
    g.scale.set(p.r/r,1,p.r/r)
    mat.uniforms.time.value=t
    mat.uniforms.alarm.value=Number(wave.warning)
  }
}

function expandingWave(root,h) {
  const g=group(root)
  const geo=new T.TorusGeometry(.74,.179,8,84)
  const pulse=piece(g,geo,0xffbd22,0,h.h,0,.36,.42)
  pulse.rotation.x=-PI*.5
  pulse.frustumCulled=false
  const pos=geo.attributes.position,norm=geo.attributes.normal
  const dirX=new Float32Array(pos.count),dirY=new Float32Array(pos.count)
  pos.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<pos.count;i++) {
    dirX[i]=(pos.getX(i)-.179*norm.getX(i))/.74
    dirY[i]=(pos.getY(i)-.179*norm.getY(i))/.74
    const top=norm.getZ(i)
    geo.attributes.tint.setXYZ(i,1, .2+.73*Math.max(0,top), .09+.34*Math.max(0,top))
  }
  // Thin rings supply the front and the trailing edge of the visible pulse.
  const wake=new T.Mesh(new T.RingGeometry(.93,1.02,84),new T.MeshBasicMaterial({color:0xff595b,transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}))
  wake.rotation.x=-PI*.5
  wake.position.y=.046
  g.add(wake)
  return t=>{
    g.visible=h.active||h.warning
    if(!g.visible)return
    const r=h.warning?.89+.14*Math.sin(t*21):h.r
    const size=h.warning?.082:.179
    for(let i=0;i<pos.count;i++)pos.setXYZ(i,dirX[i]*r+size*norm.getX(i),dirY[i]*r+size*norm.getY(i),size*norm.getZ(i))
    pos.needsUpdate=true
    wake.scale.setScalar(r)
  }
}

function makeCoins(parent,max,quality) {
  const g=group(null),n=quality?20:14
  // Broad readable face on both sides, with a lemon rim and inset orange field.
  collar(g,0xff9303,0,0,0,.372,.145,.047,n,.55,.15).rotation.x=PI*.5
  for(const side of sides) {
    const r=.312
    const disk=piece(g,new T.CircleGeometry(r,n),0xffc516,0,0,side*.074,.26,.31)
    disk.rotation.y=side<0?PI:0
    const inner=flatStar(g,0xfffada,0,0,side*.081,.247,.81)
    inner.rotation.x=0
    inner.rotation.y=disk.rotation.y
  }
  const icon=fuse(g)
  const coins=new T.InstancedMesh(icon.geometry,icon.material,max)
  coins.instanceMatrix.setUsage(T.DynamicDrawUsage)
  coins.frustumCulled=false
  parent.add(coins)
  return coins
}


// Keep race-critical silhouettes visible. Objects between the camera and the
// player fade in the narrow corridor of the sight line after the player passes.
const ease=(a,b,x)=>T.MathUtils.smoothstep(x,a,b)
function fadeGroup(g,materials) {
  const original=g.children.filter(o=>o.isMesh && o.material===vinyl)
  const signs=g.children.filter(o=>o.isMesh && o.material!==vinyl)
  const fade={value:1}
  const transparent=new T.ShaderMaterial({
    fog:true, transparent:true, depthWrite:false,
    uniforms:{...vinyl.uniforms,visibilityBB:fade},
    vertexShader:vinyl.vertexShader,
    fragmentShader:'#define main vinylMainBB\n'+vinyl.fragmentShader+
      '\n#undef main\nuniform float visibilityBB;\nvoid main(){vinylMainBB();gl_FragColor.a=visibilityBB;}'
  })
  transparent.userData.keep=true
  materials.push(transparent)
  for(const o of signs){o.material.transparent=true;o.renderOrder=9}
  return (alpha)=>{
    g.visible=alpha>.014
    if(!g.visible)return
    fade.value=alpha
    for(const o of original)o.material=alpha>.996?vinyl:transparent
    for(const o of signs)o.material.opacity=alpha
  }
}

function obstacleAlpha(view,h) {
  const behind=view.s-h.s
  if(behind<=.16)return 1
  const fraction=clamp(behind/(view.s-view.camS),0,1)
  const lineX=view.x+(view.camX-view.x)*fraction
  const distance=Math.abs(h.x-lineX)
  const amount=ease(.16,2.06,behind)*(1-ease(h.r+.56,h.r+1.73,distance))
  return 1-.903*amount
}

// Project soft toy shadows to the deck and clip at the water's edge.
function postShadows(contact,p,s,scale=1,banner=false){
  const minX=p.x-p.w*.5+.12,maxX=p.x+p.w*.5-.12
  const y=p.y+.031,z=-s
  for(const k of sides) {
    const x=p.x+k*(p.w*.5+.18)
    contact.add(x,y,z,1.52*scale,1.33*scale,.51,0,0,minX,maxX)
    contact.add(x+.76*scale,y,z+1.09*scale,.81*scale,.82*scale,.237,1.25*scale,-.96,minX,maxX)
  }
  if(banner) {
    contact.add(p.x+1.56,y,z+2.41,.49,.49,.15,p.w*.51,0,minX,maxX)
    contact.add(p.x+1.52,y,z+2.43,1.21,1.19,.186,2.93,0,minX,maxX)
  }
}

export class Track {
  constructor(scene,sim,quality=1,light=null) {
    const {map}=sim, {stage,platforms,checkpoints,pads,hazards,coins}=map
    const t=themes[stage],night=stage===2
    const root=this.root=group(scene)
    root.name='Bounce Bay · '+map.name
    this.stage=stage
    this.quality=quality
    this.textures=[]
    this.fadeMaterials=[]
    this.sight={x:0,s:0,camS:0,camX:0}
    this.parts=[]
    this.coinTransform=new T.Object3D()
    this.coins=makeCoins(root,coins.length,quality)
    const contact=this.contact=new ContactSheet(root,coins.length+hazards.length*5+48)
    const add=(g,s,half,animate=null)=>{
      this.parts.push({g,s,half,animate})
    }
    if(night) {
      this.arena=arena(root,platforms[0],quality,light)
      this.wave=expandingWave(root,hazards[1])
    } else {
      if(quality>0 && pads.length)this.lights=padLights(root,pads)
      const mat=foamMaterial(quality,light)
      mat.userData.keep=true
      this.mat=mat
      for(const p of platforms) {
        const g=group(root,p.x,p.y,-p.s)
        if(p.type==='disc')steppingStone(g,t,p,mat,quality)
        else {
          const lane=manualJumpLane(map,p)
          stripeDeck(g,t,p,mat,quality,!!lane||p.to>map.finish)
          if(lane) {
            const marker=group(root)
            jumpGuide(marker,p,lane,this.textures)
            fuse(marker)
            add(marker,p.to,6)
          }
        }
        fuse(g)
        add(g,p.s,p.d*.5,p.moving?()=>{g.position.x=p.x}:null)
        // Pads and checkpoint prints use absolute course coordinates.
        const details=group(root)
        for(const pad of pads)if(pad.pid===p.id) paintPad(details,pad)
        checkpoints.forEach((cp,i)=>{ if(cp.pid===p.id) checkpoint(details,t,cp,i) })
        if(details.children.length) {
          fuse(details)
          const posts=checkpoints.filter(cp=>cp.pid===p.id)
          add(details,p.s,p.d*.5,()=>{
            for(const cp of posts)postShadows(contact,p,cp.s,.66)
          })
        } else details.removeFromParent()
      }
      for(const finish of [false,true]){
        const p=finish?platforms[platforms.length-1]:platforms[0]
        const s=finish?map.finish:4.2
        const {g,overhead}=gate(root,t,p,s,finish,this.textures,quality)
        if(light)casts(overhead)
        const fade=fadeGroup(overhead,this.fadeMaterials)
        add(g,s,4,()=>{
          const ceiling=Math.max(0,this.sight.y-p.y-1.85)
          fade(1-ease(finish?.32:-.62,finish?2.35:1.31,this.sight.s-s+ceiling))
          postShadows(contact,p,s,1,true)
        })
      }
    }
    for(const h of hazards) {
      const x=h.x,y=h.y,z=-h.s,r=h.r
      if(h.type==='bumper') {
        const g=group(root,x,y,z)
        bumper(g,h,quality)
        fuse(g)
        if(light)casts(g)
        const fade=fadeGroup(g,this.fadeMaterials)
        if(h.moving) {
          const rail=group(root)
          bumperPath(rail,h,t)
          fuse(rail)
          add(rail,h.s,2)
        }
        add(g,h.s,2,()=>{
          g.position.x=h.x
          const opacity=obstacleAlpha(this.sight,h)
          fade(opacity)
          const amount=.24+.76*opacity
          contact.add(h.x+.085,y+.034,z+.075,1.63*r,1.63*r,.57*amount)
          if(!light)contact.add(h.x+.52*r,y+.029,z+.48*r,1.65*r,1.6*r,.28*amount,.36*r,-.72)
        })
      } else if(h.type==='bar') {
        const hub=group(root,x,y,z)
        axle(hub,h,night)
        fuse(hub)
        add(hub,h.s,3)
        const swing=group(root,x,y,z),armLength=h.arm
        arm(swing,h,night,quality)
        fuse(swing)
        if(light)casts(swing)
        add(swing,h.s,armLength+.6,()=>{
          swing.rotation.y=h.a
          if(night)swing.scale.x=h.arm/armLength
          contact.add(x+.13,y+.026,z+.14,1.51,1.42,.44)
          contact.add(x+.23,y+.026,z+.23,.49,.49,light?.15:.34,h.arm,h.a)
        })
      } else if(h.type==='swing') {
        const slab=platforms.find(p=>h.s>=p.from&&h.s<=p.to)
        const support=group(root)
        pendulumMount(support,t,h,slab)
        fuse(support)
        add(support,h.s,3,()=>postShadows(contact,slab,h.s,.86))
        const g=group(root,h.cx,h.cy,z)
        pendulum(g,h,quality)
        fuse(g)
        if(light)casts(g)
        const fade=fadeGroup(g,this.fadeMaterials)
        add(g,h.s,3,()=>{
          const opacity=obstacleAlpha(this.sight,h)
          fade(opacity)
          g.rotation.z=Math.atan2(h.x-h.cx,h.cy-h.y-h.h)
          const k=clamp(1.45/h.h,.25,1)*(.24+.76*opacity)
          const minX=slab.x-slab.w*.5+.13,maxX=slab.x+slab.w*.5-.13
          contact.add(h.x,y+.024,z,r*1.66,r*1.54,.45*k,0,0,minX,maxX)
          if(!light)contact.add(h.x+.29*h.h,y+.024,z+.34*h.h,r*1.62,r*1.54,.23*k,0,0,minX,maxX)
        })
      }
    }
  }

  update(sim,dt,camera) {
    const {map,time}=sim
    const camS=-camera.position.z, night=this.stage===2
    const far=this.quality?113:88
    const sight=this.sight
    sight.camS=camS;sight.camX=camera.position.x
    const wanted=camS+(camera.aspect<1?10.62:8.41)
    let player=sim.players?.[0]
    if(sim.mode==='duo'&&sim.players?.[1]) {
      const cost=a=>Math.abs(a.s-wanted)+.45*Math.abs(a.x*.908-camera.position.x)
      if(cost(sim.players[1])<cost(player))player=sim.players[1]
    }
    sight.x=player?.x??camera.position.x
    sight.s=player?.s??wanted
    sight.y=player?.y??0
    this.lights?.(sim)
    if(night) {
      this.arena(time,map.hazards[1])
      this.wave(time)
    }
    for(const item of this.parts) {
      const distance=item.s-camS
      item.g.visible=night || (distance+item.half>-3 && distance-item.half<far)
      if(item.g.visible && item.animate)item.animate(time,distance)
    }
    // Render all visible collectibles in a single call, in every mode.
    const mesh=this.coins,dummy=this.coinTransform
    let count=0
    for(let i=0;i<map.coins.length;i++) {
      const c=map.coins[i]
      if(!c.active)continue
      const dz=c.s-camS
      if(!night && (dz<-.5 || dz>61))continue
      const q=i*.83+time*3.52
      dummy.position.set(c.x,c.y+.092*Math.sin(q),-c.s)
      dummy.rotation.set(-.19,.88*Math.sin(q*.72),.092*Math.cos(q))
      dummy.updateMatrix()
      mesh.setMatrixAt(count++,dummy.matrix)
      if(night||dz<38){
        const y=night?0:(sim.floorAt?.(c.x,c.s,c.y)??map.platforms[c.pid].y)
        this.contact.add(c.x+.04,y+.033,-c.s,.48,.36,.24)
      }
    }
    mesh.count=count
    mesh.instanceMatrix.needsUpdate=true
    this.contact.flush()
  }

  dispose() {
    this.coins.dispose()
    this.mat?.dispose()
    for(const t of this.textures)t.dispose()
    for(const m of this.fadeMaterials)m.dispose()
    this.fadeMaterials.length=0
    disposeGroup(this.root)
    this.parts.length=0
    this.textures.length=0
    this.textures.jump=null
  }
}
