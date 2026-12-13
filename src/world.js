import * as T from 'three'
import {
  skyVertex, skyFragment, oceanVertex, oceanFragment, islesVertex, islesFragment,
  glintsVertex, glintsFragment, worldUniforms, worldFog
} from './world-shaders.js'

const TAU = Math.PI*2, SEA = -4
const {sin, cos, pow, abs, max, min, sqrt, floor} = Math
const sat = x => min(1,max(0,x))
function random(seed) {
  return () => { seed=Math.imul(1664525,seed)+1013904223|0; return (seed>>>0)/4294967296 }
}

// Packed, tiling normal, caustic and sparkle map shared by all waves. Make it once per session.
let waterPixels
function rippleMap() {
  const size = 192
  if (!waterPixels) {
    const d = waterPixels = new Uint8Array(size*size*4)
    const rnd=random(710), N=13
    const sites = Array.from({length:N*N},()=>[.07+.86*rnd(),.07+.86*rnd()])
    for(let j=0,k=0;j<size;j++) for(let i=0;i<size;i++){
      const x=i*TAU/size, y=j*TAU/size
      const u=i*N/size + .16*sin(4*x+sin(4*y)) + .11*sin(8*y+2*x)
      const v=j*N/size + .16*cos(6*y+2*x) + .06*cos(9*x+8*y)
      const ix=floor(u), iy=floor(v)
      let a=10,b=10
      for(let dy=iy-1;dy<=iy+1;dy++) for(let dx=ix-1;dx<=ix+1;dx++){
        const q=sites[(dx+N)%N+((dy+N)%N)*N]
        const r=(q[0]+dx-u)**2+(q[1]+dy-v)**2
        if(r<a) { b=a; a=r } else if(r<b) b=r
      }
      const w=x+sin(y*5)*.13, t=y+sin(x*4)*.11
      const fx=sin(w*5+t*2) + .62*cos(16*x+9*t) + .28*sin(23*t+30*x)
      const fy=sin(t*7-w*4) + .59*sin(16*t+5*w) + .27*cos(24*w+34*y)
      d[k++]=128+60*fx
      d[k++]=128+60*fy
      d[k++]=255*pow(1-sat((sqrt(b)-sqrt(a))*4.7),2)
      d[k++]=255*sat(.33*fy+.21*fx+.17*rnd()+.239)
    }
  }
  const tex=new T.DataTexture(waterPixels,size,size)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.magFilter=T.LinearFilter
  tex.needsUpdate=true
  return tex
}

// This low-resolution shoreline field gives the water shader foam, shallows and contact shadows.
class Shore {
  constructor(length) {
    this.w=288
    this.h=max(384,Math.ceil(length*2)+256)
    this.d=new Uint8Array(this.w*this.h*4)
    this.scale=new T.Vector2(1/this.w,-1/this.h)
  }
  beach(x,z,a,b) {
    const cx=x+this.w*.5, cy=-z+this.h*.25
    const spread=max(2.4,min(7,a*.75))
    for(let y=max(0,floor(cy-b-spread));y<min(this.h,cy+b+spread+1);y++)
      for(let i=max(0,floor(cx-a-spread));i<min(this.w,cx+a+spread+1);i++){
        const t=sqrt(((i+.5-cx)/a)**2+((y+.5-cy)/b)**2)
        const opacity=sat(1.06+(1-t)*a/spread)
        const j=4*(y*this.w+i)
        this.d[j]=max(this.d[j],255*opacity)
      }
  }
  // Occupancy above the sea at two height bands for low-cost reflected silhouettes.
  occupancy(x,z,a,b,upper=false,opacity=1) {
    const cx=x+this.w*.5, cy=-z+this.h*.25
    for(let y=max(0,floor(cy-b-1));y<min(this.h,cy+b+1);y++)
      for(let i=max(0,floor(cx-a-1));i<min(this.w,cx+a+1);i++){
        const q=((i+.5-cx)/a)**2+((y+.5-cy)/b)**2
        const idx=4*(y*this.w+i)+(upper?3:2)
        this.d[idx]=max(this.d[idx],255*sat((1-q)*2)*opacity)
      }
  }
  shade(x,z,a,b) {
    const cx=x+this.w*.5, cy=-z+this.h*.25
    for(let y=max(0,floor(cy-b-2));y<min(this.h,cy+b+2);y++)
      for(let i=max(0,floor(cx-a-2));i<min(this.w,cx+a+2);i++){
        const opacity=sat(min(a-abs(i+.5-cx),b-abs(y+.5-cy))*.38+.62)
        const j=4*(y*this.w+i)+1
        this.d[j]=max(this.d[j],255*opacity)
      }
  }
  map() {
    const tex=new T.DataTexture(this.d,this.w,this.h)
    tex.magFilter=tex.minFilter=T.LinearFilter
    tex.needsUpdate=true
    return tex
  }
}

// One indexed mesh per group of scenery. Positions are already in world orientation.
class Batch {
  p=[]; n=[]; c=[]; fx=[]; index=[]; coarse=[]
  point(x,y,z,nx,ny,nz,col,kind=0,phase=0,ao=1) {
    const idx=this.p.length/3
    this.p.push(x,y,z)
    this.n.push(nx,ny,nz)
    this.c.push((col>>16&255)/255*ao,(col>>8&255)/255*ao,(col&255)/255*ao)
    this.fx.push(kind,phase)
    return idx
  }
  quad(a,b,c,d,double=false) {
    this.index.push(a,b,c,c,d,a)
    if(double)this.index.push(c,b,a,a,d,c)
    this.coarse.push(a,b,c,c,d,a)
    if(double)this.coarse.push(c,b,a,a,d,c)
  }
  // Rotational shapes, normalized analytic normals for smooth low-poly toy surfaces.
  ball(x,y,z,rx,ry,rz,col,nu=8,nv=5,kind=0,phase=0,flat=1) {
    const base=this.p.length/3
    for(let j=0;j<=nv;j++) {
      const theta=(j/nv-.5)*Math.PI
      const s=sin(theta), r=cos(theta)
      const sec=flat===1?r:pow(r,flat)
      const h=flat===1?s:Math.sign(s)*pow(abs(s),flat)
      for(let k=0;k<nu;k++){
        const a=TAU*k/nu, cx=cos(a), sz=sin(a)
        const slate=kind===9
        const edge=slate?1+.058*sin(4*a+x)+.072*cos(3*a-z)+.045*cos(5*a+h):1
        const grad=slate?.27*sin(3*a+z)-.23*cos(4*a+x):0
        const nx=(cx-grad*sz)*r/rx, ny=s/ry, nz=(sz+grad*cx)*r/rz
        const f=1/sqrt(nx*nx+ny*ny+nz*nz)
        const l=kind===1?.54+.44*s:kind===10?.82+.18*s:.89+.11*s
        const val=slate?.26+.74*h:phase
        const id=this.point(x+rx*sec*cx*edge,y+ry*h,z+rz*sec*sz*edge,nx*f,ny*f,nz*f,col,kind,val,l)
        if(j>0){
          const prev=id-nu
          const next=base+j*nu+(k+1)%nu
          if(j<nv)this.index.push(prev,id,next)
          if(j>1)this.index.push(next,next-nu,prev)
        }
      }
    }
    // A second index range reuses these same vertices for distant foliage and rocks.
    if(rx<.32)return
    const du=nu<=6?1:2, dv=nv<=4||kind===10&&rx>3?1:2
    for(let j=0;j<nv;j+=dv){
      const row=base+j*nu, upper=base+min(nv,j+dv)*nu
      for(let i=0;i<nu;i+=du){
        const k=i+du>=nu?0:i+du
        if(j+dv<nv)this.coarse.push(row+i,upper+i,upper+k)
        if(j>0)this.coarse.push(upper+k,row+k,row+i)
      }
    }
  }
  // Profile rows are [height, radius, horizontal offset, depth offset, colour multiplier].
  lathe(x,y,z,profile,col,sides=8,kind=0,phase=0) {
    const base=this.p.length/3
    for(let j=0;j<profile.length;j++) {
      const [h,r,dx=0,dz=0,ao=1]=profile[j]
      const prev=profile[max(0,j-1)], next=profile[min(profile.length-1,j+1)]
      const dy=next[0]-prev[0], dr=next[1]-prev[1], d=max(.0001,Math.hypot(dy,dr))
      for(let k=0;k<sides;k++){
        const a=TAU*k/sides, c=cos(a), s=sin(a)
        const id=this.point(x+dx+r*c,y+h,z+dz+r*s,c*dy/d,-dr/d,s*dy/d,col,kind,phase,ao)
        if(j) {
          const ne=base+j*sides+(k+1)%sides
          this.quad(id-sides,id,ne,ne-sides)
        }
      }
    }
  }
  // Bake short-range bounce shadows into curved surfaces once, not in the fragment path.
  darken(start,end,x,y,z,rx,ry,rz,power) {
    const p=this.p,c=this.c
    for(let i=start;i<end;i+=3){
      const dy=(p[i+1]-y)/ry
      if(abs(dy)>1)continue
      const dx=(p[i]-x)/rx, dz=(p[i+2]-z)/rz
      const f=max(0,1-dx*dx-dy*dy-dz*dz)
      const factor=f*f*power
      c[i]*=1-factor
      c[i+1]*=1-factor*.92
      c[i+2]*=1-factor*.57
    }
  }
  finish(useLod) {
    const g=new T.BufferGeometry()
    for(const [name,values,size] of [['position',this.p,3],['normal',this.n,3],['tint',this.c,3],['effect',this.fx,2]]){
      g.setAttribute(name,new T.Float32BufferAttribute(values,size))
    }
    g.setIndex(useLod ? this.index.concat(this.coarse) : this.index)
    g.userData.fullCount=this.index.length
    g.setDrawRange(0,this.index.length)
    g.computeBoundingSphere()
    return g
  }
}


// The palms have curved segmented trunks and folded, toothed fronds.
function palm(b,x,y,z,h,bend,az,rnd,stage,detail) {
  const trunk=[]
  const dx=cos(az)*bend, dz=sin(az)*bend
  const slices=detail?6:4
  for(let i=0;i<slices;i++) {
    const t=i/slices, r=h*(.05-.021*t)
    trunk.push([h*t,r,dx*pow(t,1.86),dz*t*t,.72])
    const t2=(i+.9)/slices
    trunk.push([h*t2,r,dx*pow(t2,1.86),dz*t2*t2,1])
  }
  const tipX=x+dx,tipY=y+h,tipZ=z+dz
  trunk.push([h,h*.038,dx,dz,.7])
  b.lathe(x,y,z,trunk,0xd77937,7)
  const cols=stage===2?[0x65e7ff,0x51b4ff,0x9784fd]:[0x81dd29,0x42be41,0xb4e52c]
  const count=detail?9:7
  for(let k=0;k<count;k++) {
    const a=az+TAU*k/count, cx=cos(a), sz=sin(a)
    const incl=k%2?.07:.205
    const len=(.39+.18*rnd())*h
    const droop=.1+rnd()*.14
    const col=cols[k%3]
    const n=detail?9:6
    for(let j=0;j<=n;j++) {
      const t=j/n
      const w=.106*h*pow(sin(Math.PI*t),.63)*(j%2?1:.82)
      const curve=(4*incl*t*(1-t)-droop*t*t)
      const ny=.54, nr=(2*t*droop-4*incl*(1-2*t))
      for(let side=-1;side<=1;side++) {
        const across=side*w
        const i=b.point(tipX+cx*len*t-sz*across,
          tipY+h*curve-.29*abs(across),tipZ+sz*len*t+cx*across,
          cx*nr-sz*side*.39,ny,sz*nr+cx*side*.39,col,6,t,.88+.12*t-.04*abs(side))
        if(j&&side>-1)b.quad(i-4,i-3,i,i-1,true)
      }
    }
  }
  for(let i=0;i<3;i++){
    const a=i*TAU/3
    b.ball(tipX+cos(a)*.064*h,tipY-.042*h,tipZ+sin(a)*.064*h,.06*h,.068*h,.063*h,0x98501f,6,4)
  }
}

// A fluted envelope and separate coloured gores, also used for parasols and beach balls.
function striped(b,x,y,z,r,profile,colours,sectors,res,kind,phase,style) {
  for(let i=0;i<sectors;i++){
    const color=colours[i%colours.length]
    for(let j=0;j<profile.length;j++){
      const [h,w]=profile[j]
      const row0=profile[max(j-1,0)], row1=profile[min(j+1,profile.length-1)]
      const dh=row1[0]-row0[0], dw=row1[1]-row0[1], mag=max(.001,Math.hypot(dh,dw))
      for(let k=0;k<=res;k++){
        const a=(i+k/res)*TAU/sectors
        const cx=cos(a), sz=sin(a), pinch=sin(k/res*Math.PI)
        const dr=style===0?.035*pinch:0
        const dy=style===1?.11*(1.-pinch)*(1-j/(profile.length-1)):0
        const theta=style===0?.23*cos(k/res*Math.PI):0
        const p=b.point(x+r*w*(1+dr)*cx,y+r*(h+dy),z+r*w*(1+dr)*sz,
          cos(a-theta)*dh/mag,-dw/mag,sin(a-theta)*dh/mag,color,kind,phase,.90+.10*pinch)
        if(j&&k)b.quad(p-res-2,p-1,p,p-res-1,style===1)
      }
    }
  }
}

const cream=0xfff6e2
function balloon(b,x,y,z,r,colours,phase,detail,stage) {
  // Basket and suspension lines.
  for(let k=0;k<4;k++){
    const a=TAU*(k+.5)/4
    b.lathe(x,y,z,[[-1.57*r,.013*r,.15*r*cos(a),.15*r*sin(a)],[-.87*r,.015*r,.42*r*cos(a),.42*r*sin(a)]],
      0xb2602e,4,2,phase)
  }
  const basket=[[-1.89,.005],[-1.86,.164],[-1.58,.185],[-1.56,.213],[-1.50,.213],[-1.49,.155]].map(([a,b])=>[a*r,b*r])
  b.lathe(x,y,z,basket,0xbe652e,10,2,phase)
  const p=[[-1.10,.24],[-.87,.41],[-.56,.72],[-.26,.91],[0,.981],[.31,.95],[.62,.77],[.83,.52],[.98,.245],[1,0]]
  striped(b,x,y,z,r,p,colours,10,detail?4:2,2,phase,0)
  b.lathe(x,y,z,[[-1.17*r,.24*r],[-1.14*r,.28*r],[-1.06*r,.28*r],[-1.03*r,.21*r]],stage===2?0x9efbff:0xffb82d,10,2,phase)
}

function umbrella(b,x,y,z,r,color) {
  b.lathe(x,y,z,[[0,.047*r],[1.52*r,.047*r]],0xffeb9e,6)
  striped(b,x,y+1.1*r,z,r,[[0,1],[.26,.8],[.44,.52],[.55,.18],[.56,0]],
    [color,cream],8,3,0,0,1)
  b.ball(x,y+1.66*r,z,.076*r,.09*r,.076*r,0xffce2f,6,4)
}

function beachBall(b,x,z,r,phase) {
  const p=[]
  for(let j=0;j<=10;j++){
    const a=Math.PI*j*.1
    p.push([-cos(a),sin(a)])
  }
  striped(b,x,SEA+.29*r,z,r,p,[0xfc4386,cream,0xffcc37,0x47dafa,cream,0xffcc37],6,3,7,phase,2)
  b.ball(x,SEA+1.26*r,z,.21*r,.07*r,.21*r,cream,8,4,7,phase)
}

function gull(b,x,y,z,len) {
  for(const side of [-1,1])for(let i=0;i<=4;i++) {
    const t=i/4
    const p=x+side*t*len, q=y+(.29*sin(t*Math.PI)+.27*t)*len
    const d=z-.16*len*t
    const id=b.point(p,q,d-.075*len,0,.55,.82,0xffffff,8,t)
    b.point(p,q-.125*len*(1-t),d+.1*len,0,.68,.75,0xfffef7,8,t)
    if(i)b.quad(id-2,id-1,id+1,id,true)
  }
}

function cloud(b,x,y,z,r,rnd,detail) {
  const n=detail?11:8
  const phase=rnd()*TAU
  b.ball(x,y,z,1.54*r,.61*r,.91*r,0xffffff,n+1,6,1,phase)
  for(let k=0;k<(detail?10:6);k++) {
    const s=r*(.35+.48*rnd()), f=(k%3-1)
    const dx=sin(k*2.2)*r*1.4
    const base=y+.32*r+.39*r*cos(k*2.2)
    b.ball(x+dx,base+f*r*.11,z+f*.47*r,s*1.2,s,.94*s,0xffffff,n,detail?7:5,1,phase)
  }
}

function beach(b,shore,x,z,r,rnd,stage,detail) {
  const orient=x<0?-1:1
  const sand=stage===2?0x7e6cfd:0xffdb89
  const greens=stage===2?[0x61d6ef,0xa071ff,0xef75ff]:[0x4ccb4c,0x93e333,0x33b14d]
  const rock=stage===2?0x5750ac:0xb3a090
  const start=b.p.length
  b.ball(x,SEA-.16,z,r,1.5,r*.81,sand,detail?22:15,9)
  b.ball(x+.07*r*orient,SEA+.18,z+.06*r,.78*r,1.81,.62*r,greens[0],detail?24:16,10,10)
  const stop=b.p.length
  b.darken(start,stop,x+.2*r,SEA+1.7,z-.05*r,r*.62,2.5,r*.49,.38)
  b.darken(start,stop,x,SEA+1.8,z,r*.22,2.5,r*.24,.57)
  b.darken(start,stop,x-orient*r*.42,SEA+1.4,z+r*.35,r*.34,1.2,r*.28,.55)
  shore.beach(x,z,r,r*.82)
  shore.occupancy(x,z,r*.93,r*.78)
  shore.occupancy(x-orient*.21*r,z,r*.43,r*.41,true)
  // Emerald shrubs, stray rocks and hibiscus blossoms.
  for(let i=0;i<(detail?12:8);i++) {
    const theta=TAU*i/12
    const h=.07*r+rnd()*.11*r
    const px=x+cos(theta)*r*.65, pz=z+sin(theta)*r*.53
    const py=SEA+.98
    b.ball(px,py,pz,h,h*.91,h,greens[i%3],8,5,10)
    b.darken(start,stop,px,py-.11,pz,h*1.89,h*1.72,h*1.83,.6)
    if(i%2===0) b.ball(px+cos(theta)*.3*r,SEA+.16,pz+sin(theta)*.25*r,h,h*.86,h*.71,rock,7,5)
    if(i%3===0&&detail) {
      for(let k=0;k<5;k++){
        const a=k*TAU/5
        b.ball(px+.19*cos(a)-.6*orient,py+.48*h+.16*sin(a),pz+.46*h,.17,.16,.15,0xff538c,5,3)
      }
      b.ball(px-.67*orient,py+.48*h,pz+.58*h,.12,.13,.12,0xffdd1b,5,3)
    }
  }
  const palmH=1.08*r
  palm(b,x,SEA+1.65,z,palmH,palmH*.24,orient>0?2.85:.32,rnd,stage,detail)
  palm(b,x+orient*.34*r,SEA+1.49,z-.17*r,palmH*.74,palmH*.19,orient>0?-.28:3.11,rnd,stage,false)
  if(stage!==2)umbrella(b,x-orient*r*.46,SEA+1.4,z+r*.35,r*.31,rnd()<.54?0xff3e80:0x079fff)
}

function cascade(b,x,z,y,r,side,rnd,stage) {
  const h=y-SEA
  // Curved sheet running off the top, with two narrow side streams.
  const colors=stage===2?[0x0bafa9,0x885df2]:[0x0896df,0x14dceb]
  for(let k=0;k<3;k++) {
    const offset=r*(k===0?0:k===1?-.73:.84)
    const width=r*(k===0?1.33:k===1?.41:.24)
    const top=y-(k===0?0:r*.23)
    for(let j=0;j<=6;j++) {
      const v=[0,.025,.062,.17,.32,.68,1][j]
      const y0=top-v*h
      const dx=sqrt(v)*r*1.16
      for(let i=0;i<=6;i++){
        const t=i/6-.5
        const x0=x-side*(dx + .5*t*width - .34*t*t*width)
        const z0=z+dx*.50+offset+width*t
        const n=b.point(x0,y0,z0,-.8*side,1./(j*4+1),.36,colors[i%2],3,i/6+k*.71)
        if(i&&j)b.quad(n-8,n-7,n,n-1,true)
      }
    }
  }
  for(let k=0;k<12;k++) {
    const scale=(.10+.26*rnd())*r
    b.ball(x-side*r*(1.1+.56*rnd()),SEA+scale*.29,z+r*(rnd()*1.96-.47),
      scale*1.3,scale,scale,0xffffff,6,4,4,k)
  }
}

function bluff(b,shore,x,z,r,h,rnd,stage,detail,fall) {
  const side=x<0?-1:1
  const shade=stage===2?[0x423a96,0x473090,0x3152ad]:[0x487b9b,0x57898b,0x829583]
  const crowns=stage===2?[0x53b9e8,0xbe60d9,0x8ca8ff]:[0x67c444,0x339159,0x9fd641]
  const n=detail?10:7
  const start=b.p.length
  for(let j=0;j<n;j++) {
    const theta=TAU*j/n
    const a=j>0?r*(.29+.19*rnd()):r*.69
    const px=x+(j?cos(theta)*r*.75:0), pz=z+(j?sin(theta)*r*.75:0)
    const height=h*(1.-(j?.19+.26*rnd():0))
    const col=shade[j%3]
    const stop=b.p.length
    b.ball(px,SEA+.26*height,pz,a,.74*height,a*.89,col,detail?12:8,7,9,0,.53)
    b.ball(px,SEA+.928*height,pz,.99*a,.14*height,a*.89,crowns[j%3],9,6,10)
    b.darken(start,stop,px,SEA+.51*height,pz,a*1.66,height*.81,a*1.42,.61)
    if(detail) {
      for(let k=0;k<3;k++) {
        const q=rnd()*TAU
        const rad=a*(.37+.13*sin(1.74*q))
        b.ball(px+a*.67*cos(q),SEA+height,pz+a*.62*sin(q),rad,rad*.84,rad,crowns[k],8,5,10)
        if(k===1){
          const leaf=a*.22
          b.ball(px+a*.95*cos(q),SEA+.92*height,pz+a*.91*sin(q),leaf,leaf,leaf,crowns[2],6,4,10)
        }
      }
    }
  }
  if(shore){
    shore.beach(x,z,r*1.12,r)
    shore.occupancy(x,z,r*1.15,r*1.09)
    shore.occupancy(x,z,r,r*.95,true)
  }
  if(fall) {
    cascade(b,x-side*r*.68,z+r*.32,SEA+h*.94,r*.57,side,rnd,stage)
  }
}

function jelly(b,x,y,z,r,phase,col) {
  const other=0x8efffc
  const cap=[[-.05,.96],[.13,1],[.46,.88],[.73,.6],[.84,.34],[.89,.08],[.89,0]]
  striped(b,x,y,z,r,cap,[col,other,col,col],12,2,2,phase,1)
  // Luminous dots and drifting streamers.
  for(let j=0;j<8;j++){
    const a=TAU*j/8
    b.ball(x+cos(a)*r*.99,y+.09*r,z+sin(a)*r*.99,.068*r,.095*r,.068*r,other,5,4,2,phase)
    const rib=[]
    for(let i=0;i<=8;i++) {
      const t=i/8
      const rad=r*(.59+.11*sin(i*1.26+j))
      rib.unshift([-r*t*(1.25+.4*sin(a*3)),r*(.075-.049*t),rad*cos(a),rad*sin(a)])
    }
    b.lathe(x,y+.01*r,z,rib,j%2?col:other,5,2,phase)
  }
}

function sparks(rnd,length,stage,quality,uniforms) {
  const positions=[],info=[]
  const n=stage===2?350:Math.ceil(length*2.2+235)
  for(let i=0;i<n;i++) {
    positions.push((rnd()-.5)*(stage===2?70:56),SEA+.12,20-rnd()*(length+85))
    info.push(1.6+3.4*rnd(),rnd()*TAU)
    if(stage===2&&i<(quality===0?43:94)){
      const a=rnd()*TAU, r=16+rnd()*18
      positions.push(cos(a)*r,SEA+1.2+6*rnd(),sin(a)*r)
      info.push(1.4+rnd()*2,rnd()*TAU)
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setAttribute('info',new T.Float32BufferAttribute(info,2))
  const mat=new T.ShaderMaterial({uniforms,vertexShader:glintsVertex,fragmentShader:glintsFragment,
    transparent:true,depthWrite:false,blending:T.AdditiveBlending})
  return new T.Points(g,mat)
}

function horizon(b,rnd,stage,detail) {
  // Several overlapping banks of clouds but a clean central lane above the track.
  const cloudList=[
    [-98,14,-86,16],[-88,15,-119,11],[-32,9,-141,6],
    [-15,4,-159,3.4],[35,8,-151,7],[75,14,-112,11],
    [95,22,-104,16],[109,14,-54,14]
  ]
  for(let i=0;i<cloudList.length;i++) {
    const [x,y,z,r]=cloudList[i]
    cloud(b,x,y,z,r,rnd,detail&&(i<2||i>4))
  }
  const hills=stage===2?0x673c9d:0x3d9a9b
  for(let i=0;i<21;i++){
    const side=i%2?1:-1
    const x=(9+i*5.51)*side
    const edge=sat(abs(x)/94)
    b.ball(x,SEA-4-rnd()*4,-156+rnd()*28,14+rnd()*14,12+rnd()*8+edge*7,18,hills,11,8,0,0,.97)
  }
}

// Three nested inflatable arches on a cloud raft, a landmark above the split lanes.
function rainbow(b,shore,x,z,side,stage) {
  const colors=stage===0?[0x00b8fa,0xffc826,0xff396e]:[0x9570f8,0xff609b,0xffb455]
  const sideX=.84, sideZ=.54*side, segments=24, slices=8
  for(let band=0;band<3;band++){
    const radius=8.6+band*1.34
    for(let i=0;i<=segments;i++){
      const a=i*Math.PI/segments
      for(let j=0;j<=slices;j++){
        const phi=j*TAU/slices, r=radius+.73*cos(phi), u=cos(a)*r
        const nx=cos(a)*cos(phi), nz=sin(phi)
        const p=b.point(x+u*sideX-.73*nz*sideZ,SEA+.36+sin(a)*r,z+u*sideZ+.73*nz*sideX,
          nx*sideX-nz*sideZ,sin(a)*cos(phi),nx*sideZ+nz*sideX,colors[band],7,2.3)
        if(i&&j)b.quad(p-slices-2,p-1,p,p-slices-1)
      }
    }
  }
  for(const end of [-1,1]){
    const cx=x+end*9.7*sideX, cz=z+end*9.7*sideZ
    shore.beach(cx,cz,3.7,1.72)
    shore.occupancy(cx,cz,5,2.8)
    for(let k=0;k<6;k++){
      const dx=(k-2.5)*1.26, r=2.33-.28*abs(dx)
      b.ball(cx+dx,SEA+.31,cz+.91*sin(k),
        r,r*1.08,r,0xfffdff,8,5,4,k)
    }
  }
}
function racingWorld(add,shore,map,stage,quality,rnd) {
  const detail=quality!==0
  const balloons=stage===0?[[0xff4078,0xffc02d],[0x29b5f7,cream],[0xfa3e7e,0xfff8d6]]:
    [[0x735cf4,0xf267cb],[0xff834d,0xfff49a],[0xff438c,0xffc865]]
  for(const p of map.platforms)shore.shade(p.baseX+2,-p.s+1,p.w*.5,p.d*.5)
  // A low beach and taller waterfall bluff alternate at the edges of the course.
  for(let i=-1;i<=Math.ceil((map.length+50)/36);i++){
    const side=i%2?1:-1
    const s=19+i*36
    const r=6.4+rnd()*1.8
    const x=side*(16+r+3.6*rnd())
    const b=new Batch()
    beach(b,shore,x,-s,r,rnd,stage,detail)
    const ballX=side*(15.3+rnd()*1.17)
    beachBall(b,ballX,-s+5.2,1.19,rnd()*TAU)
    shore.occupancy(ballX,-s+5.2,1.35,1.35,false,.78)
    shore.shade(ballX,-s+5.2,1.08,1.2)
    if(i%3===0) {
      beachBall(b,-side*16.1,-s-7.7,1.12,rnd()*TAU)
      shore.occupancy(-side*16.1,-s-7.7,1.35,1.35,false,.72)
      shore.shade(-side*16.1,-s-7.7,1.1,1.2)
    }
    if(i===1||i===4||i===7)rainbow(b,shore,-side*30.2,-s-7,-side,stage)
    add(b,'Lagoon',139)
    const sky=new Batch()
    const rad=stage===0?2.76:2.45
    const balloonX=17+rnd()*10
    balloon(sky,-side*(i===0?19.25:balloonX),7+rnd()*5,-s-13,rad+rnd()*1.3,
      balloons[(i+3)%3],rnd()*TAU,detail,stage)
    if(i%3===0) {
      for(let k=0;k<4;k++){
        gull(sky,-side*(16+k*2.4),8.3+sin(k)*2,-s-35-k*1.5,1.16)
      }
    }
    add(sky,'Airships',141)
    if(i%3!==1) {
      const c=new Batch()
      const peak=12+rnd()*11
      const xx=-side*(42+rnd()*21)
      bluff(c,shore,xx,-s,12+rnd()*6,peak,rnd,stage,detail,true)
      bluff(c,shore,xx*1.11,-s-21,11,peak*.62,rnd,stage,false,false)
      add(c,'Falls',166)
    }
  }
  const finish=new Batch()
  bluff(finish,shore,5,-map.length-82,22,18,rnd,stage,detail,true)
  add(finish,'Headland',170)
}

function nightWorld(add,shore,stage,quality,rnd) {
  const colors=[0xfc6aeb,0x0de1ea,0x9357ff,0xff89c5]
  const detail=quality!==0
  const jellySet=new Batch()
  for(let i=0;i<10;i++){
    const a=i*TAU/10+.17
    const d=23+rnd()*6
    const x=d*cos(a), z=d*sin(a)
    // Keep the approach from behind the camera clear.
    if(z>5)continue
    jelly(jellySet,x,-2+rnd()*3.5,z,1.4+rnd()*.77,rnd()*TAU,colors[i%4])
    shore.shade(x,-1+z,2.7,2.4)
    shore.occupancy(x,z,2.5,2.7)
  }
  add(jellySet,'Jellies')
  for(const side of [-1,1]) {
    const b=new Batch()
    beach(b,shore,side*31,-9,7.2,rnd,stage,detail)
    bluff(b,shore,side*33,-56,14,16,rnd,stage,detail,true)
    bluff(b,shore,side*15,-69,12,9,rnd,stage,false,false)
    add(b,'Moonlight')
  }
}

export class World {
  constructor(scene,sim,quality=1){
    const {stage,map}=sim
    const rnd=random([2677936890,2334645819,1991354748][stage])
    this.scene=scene
    this.previousFog=scene.fog
    this.fog=scene.fog=worldFog(stage)
    const root=this.root=new T.Group()
    root.name='Bounce Bay · environment'
    scene.add(root)
    const uniforms=this.uniforms=worldUniforms(stage)
    const shore=new Shore(map.length)
    const material=new T.ShaderMaterial({uniforms,vertexShader:islesVertex,fragmentShader:islesFragment})
    this.parts=[]
    this.lodDistance=[64,76,92][quality]||76
    const add=(b,name,far)=>{
      const mesh=new T.Mesh(b.finish(far),material)
      mesh.name=name
      mesh.renderOrder=20
      root.add(mesh)
      if(far) this.parts.push({mesh,far})
      return mesh
    }
    const clouds=new Batch()
    horizon(clouds,random(782+stage*977),stage,quality===2)
    this.horizon=add(clouds,'Clouds')
    if(stage===2) nightWorld(add,shore,stage,quality,rnd)
    else racingWorld(add,shore,map,stage,quality,rnd)
    const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      uniforms,vertexShader:skyVertex,fragmentShader:skyFragment,depthWrite:false
    }))
    this.wave=rippleMap()
    this.shore=shore.map()
    const ocean=new T.Mesh(new T.PlaneGeometry(520,520),new T.ShaderMaterial({
      defines:{BB_REFLECT:quality?1:0},
      uniforms:{...uniforms,uWave:{value:this.wave},uShore:{value:this.shore},uMapScale:{value:shore.scale}},
      vertexShader:oceanVertex,fragmentShader:oceanFragment,side:T.BackSide
    }))
    sky.frustumCulled=ocean.frustumCulled=false
    sky.renderOrder=24
    ocean.renderOrder=19
    root.add(ocean,sky,sparks(rnd,map.length,stage,quality,uniforms))
  }
  update(sim,dt,camera) {
    this.uniforms.uTime.value+=dt
    const eye=camera.position
    this.horizon.position.set(eye.x*.91,0,eye.z)
    for(const {mesh,far} of this.parts){
      const g=mesh.geometry, sphere=g.boundingSphere
      mesh.visible=abs(sphere.center.z-eye.z)<far
      if(!mesh.visible)continue
      const nearCount=g.userData.fullCount
      if(sphere.center.distanceTo(eye)>this.lodDistance)g.setDrawRange(nearCount,g.index.count-nearCount)
      else g.setDrawRange(0,nearCount)
    }
  }
  dispose() {
    if(this.scene.fog===this.fog)this.scene.fog=this.previousFog
    const mats=new Set()
    this.root.traverse(m=>{
      m.geometry?.dispose()
      if(m.material)mats.add(m.material)
    })
    for(const material of mats)material.dispose()
    this.shore.dispose()
    this.wave.dispose()
    this.root.removeFromParent()
  }
}
