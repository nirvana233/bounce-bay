// Track-specific meshes. All distances are metres. Local +z faces the racers.
import * as T from 'three'
import { piece, cyl, ball } from './art.js'

export const TAU = Math.PI * 2
export const PI = Math.PI
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))

function data(positions,normals,indices) {
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  if(normals) g.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  g.setIndex(indices)
  if(!normals) g.computeVertexNormals()
  return g
}

// A broad radiused mattress, with a soft rolled lip. Unlike a subdivided box,
// its radius in plan can be larger than its height, and the sides stay simple.
export function mattress(parent,color,x,y,z,w,h,d,r=.36,roll=.16,gloss=.28,steps=3) {
  r=clamp(r,.005,Math.min(w,d)*.5-.001)
  roll=Math.min(roll,h*.496,r*.995)
  const pos=[], norm=[], idx=[], n=4*(steps+1)
  const outline=[]
  for(let j=0;j<4;j++) {
    const cx=(j===1 || j===2 ? -1:1)*(w*.5-r), cz=(j>=2 ? -1:1)*(d*.5-r)
    for(let k=0;k<=steps;k++) {
      const a=(j+k/steps)*PI*.5
      outline.push([cx,cz,Math.cos(a),Math.sin(a)])
    }
  }
  function loop(angle,oy) {
    const u=Math.cos(angle), v=Math.sin(angle), rad=r-roll*(1-u)
    for(const [cx,cz,dx,dz] of outline) {
      pos.push(cx+dx*rad,oy+v*roll,cz+dz*rad)
      norm.push(dx*u,v,dz*u)
    }
  }
  for(const a of [-PI*.5,-PI*.24,0]) loop(a,-h*.5+roll)
  for(const a of [0,PI*.24,PI*.5]) loop(a,h*.5-roll)
  for(let j=0;j<5;j++) {
    for(let k=0;k<n;k++) {
      const a=j*n+k,b=j*n+(k+1)%n
      idx.push(a,a+n,b, b,a+n,b+n)
    }
  }
  for(let k=1;k<n-1;k++) {
    idx.push(0,k,k+1, 5*n,5*n+k+1,5*n+k)
  }
  return piece(parent,data(pos,norm,idx),color,x,y,z,gloss)
}

// 2-D inlays printed onto a deck, +s = forward. Points are in (x,z).
export function paint(parent,color,x,y,z,points,emit=.45) {
  const vertices=points.map(([a,b])=>new T.Vector2(a,-b))
  const triangles=T.ShapeUtils.triangulateShape(vertices,[])
  return piece(parent,data(points.flatMap(([a,b])=>[a,0,b]),null,triangles.flat()),color,x,y,z,.03,emit)
}

export function chevron(parent,color,x,y,z,w,h,stroke,emit=.65) {
  return paint(parent,color,x,y,z,[
    [-w*.5,h*.5-stroke],[0,-h*.5],[w*.5,h*.5-stroke],
    [w*.5,h*.5],[0,-h*.5+stroke],[-w*.5,h*.5]
  ],emit)
}

// Flat radial inlays, angles in the x,z plane.
export function arcInk(parent,col,x,y,z,r0,r1,from=0,to=TAU,steps=36,emit=.62) {
  const pos=[], idx=[]
  for(let i=0;i<=steps;i++) {
    const a=from+(to-from)*i/steps, c=Math.cos(a), s=Math.sin(a)
    pos.push(r0*c,0,r0*s,r1*c,0,r1*s)
    const j=i*2
    if(i) idx.push(j-2,j,j-1, j,j+1,j-1)
  }
  return piece(parent,data(pos,null,idx),col,x,y,z,.02,emit)
}

// Slanted in-mould panels share end vertices, so no z-fighting as a pole rotates.
export function candyPole(parent,x,y,z,length,r,colors,panels=10,slant=.17,steps=16,horizontal=false) {
  const groups=colors.map(()=>({p:[],n:[],i:[]}))
  for(let k=0;k<panels;k++) {
    const {p,n,i}=groups[k%groups.length]
    const start=p.length/3
    for(let j=0;j<=steps;j++) {
      const a=TAU*j/steps, u=Math.cos(a),v=Math.sin(a)
      for(let b=k;b<=k+1;b++) {
        const t=length*(b/panels-.5)+(b===0 || b===panels ? 0:slant*u)
        p.push(r*u,t,r*v)
        n.push(u,0,v)
      }
      const m=start+j*2
      if(j) i.push(m-2,m-1,m, m,m-1,m+1)
    }
  }
  groups.forEach(({p,n,i},id)=>{
    if(!p.length)return
    const part=piece(parent,data(p,n,i),colors[id],x,y,z,.44)
    if(horizontal) part.rotation.z=-PI*.5
  })
}

// Rounded cylindrical floats cost fewer triangles than a full torus.
export function collar(parent,color,x,y,z,r,h,bevel,steps=24,gloss=.4,emit=0) {
  const pos=[],norm=[],idx=[]
  bevel=Math.min(h*.485,r*.9,bevel)
  for(const a of [-PI*.5,-PI*.22,-.001,.001,PI*.22,PI*.5]) {
    const rad=r-bevel*(1-Math.cos(a))
    const yy=Math.sign(a)*(h*.5-bevel)+bevel*Math.sin(a)
    for(let j=0;j<steps;j++) {
      const ang=TAU*j/steps, dx=Math.cos(ang),dz=Math.sin(ang)
      pos.push(rad*dx,yy,rad*dz)
      norm.push(dx*Math.cos(a),Math.sin(a),dz*Math.cos(a))
    }
  }
  for(let j=0;j<5;j++) {
    for(let k=0;k<steps;k++) {
      const a=j*steps+k,b=j*steps+(k+1)%steps
      idx.push(a,a+steps,b, b,a+steps,b+steps)
    }
  }
  for(let k=1;k<steps-1;k++) {
    idx.push(0,k,k+1, 5*steps,5*steps+k+1,5*steps+k)
  }
  return piece(parent,data(pos,norm,idx),color,x,y,z,gloss,emit)
}

export function stripedBall(parent,x,y,z,r,colors,slices=8,detail=6) {
  for(let i=0;i<slices;i++) {
    const start=TAU*i/slices
    piece(parent,new T.SphereGeometry(r,detail,Math.max(10,detail*3),start,TAU/slices),colors[i%colors.length],x,y,z,.58)
  }
  for(const dy of [-1,1]) {
    ball(parent,0xfff4c1,x,y+dy*r*.96,z,r*.245,r*.057,r*.245,16,.5)
  }
}

// Simple smooth lip tube along a semicircle (open side downward).
export function arch(parent,color,x,y,z,rx,ry,r,steps=28,sides=8) {
  const pos=[], norm=[], idx=[]
  for(let j=0;j<=steps;j++) {
    const a=PI*j/steps,dx=Math.cos(a),dy=Math.sin(a)
    const normalAngle=Math.atan2(dy*rx,dx*ry)
    const nx=Math.cos(normalAngle),ny=Math.sin(normalAngle)
    for(let k=0;k<sides;k++) {
      const b=TAU*k/sides,s=Math.sin(b),c=Math.cos(b)
      pos.push(dx*rx+nx*r*c,dy*ry+ny*r*c,r*s)
      norm.push(nx*c,ny*c,s)
      if(j) {
        const u=j*sides+k,v=j*sides+(k+1)%sides
        idx.push(u-sides,u,v-sides, u,v,v-sides)
      }
    }
  }
  return piece(parent,data(pos,norm,idx),color,x,y,z,.44)
}

// Two-sided fabric triangles. The points can be displaced along z to
// suggest a permanent breeze without dozens of animated draw calls.
export function pennant(parent,color,points) {
  const p=points.flat()
  return piece(parent,data(p.concat(p),null,[0,1,2,5,4,3]),color,0,0,0,.17,.14)
}
