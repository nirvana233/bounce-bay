// Bounce Bay • soft vinyl lighting and lightweight geometry batching.
import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

export const sun = {value:new T.Vector3(-.55,.72,.45).normalize()}
export const skyFill = {value:new T.Vector3(1,1,1)}
export const sunshine = {value:new T.Vector3(1,.98,.93)}
export const vinyl = new T.ShaderMaterial({
  fog:true, uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),sun,skyFill,sunshine},
  vertexShader:`
    attribute vec3 tint;
    attribute vec3 surface;
    varying vec3 vN, vP, vC, vS;
    void main(){
      vec4 local=vec4(position,1.);
      vec3 norm=normal;
      #ifdef USE_INSTANCING
        local=instanceMatrix*local;
        mat3 im=mat3(instanceMatrix);
        norm=im*(norm/vec3(dot(im[0],im[0]),dot(im[1],im[1]),dot(im[2],im[2])));
      #endif
      vec4 pos=modelViewMatrix*local;
      vP=pos.xyz;
      vN=normalMatrix*norm;
      vC=tint; vS=surface;
      gl_Position=projectionMatrix*pos;
    }`,
  fragmentShader:`
    uniform vec3 sun, skyFill, sunshine;
    varying vec3 vN,vP,vC,vS;
    #include <fog_pars_fragment>
    float square(float f){ return f*f; }
    void main(){
      vec3 n=normalize(vN), v=normalize(-vP);
      vec3 worldN=n*mat3(viewMatrix);
      vec3 l=mat3(viewMatrix)*sun;
      float d=dot(n,l);
      float nv=max(dot(v,n),0.);
      float top=worldN.y*.5+.5;
      float wrap=smoothstep(-.68,1.13,d);
      float gloss=vS.x, ao=vS.y;
      // Soft hemisphere, bounce light and a warm, wide key.
      vec3 amb=mix(vec3(.79,.63,.72),vec3(.70,.83,1.),top);
      vec3 base=vC;
      if(vS.z< -1.) {
        float mask=1.-smoothstep(-.004,.004,vS.z+4.);
        base=mix(vC,vec3(1.,.972,.91),mask);
      }
      vec3 col=base*(amb*(.734+.11*top)*skyFill+(.373*wrap+.07)*sunshine);
      col+=base*vec3(.066,.031,.006)*smoothstep(.35,.87,d);
      col+=vec3(.038,.064,.12)*(1.-wrap)*top;
      col+=vec3(.105,.035,.016)*square(1.-top);
      vec3 h=normalize(l+v);
      float nh=max(0.,dot(n,h));
      float spec=(.018+.114*gloss)*pow(nh,8.+18.*gloss)
         +.37*square(gloss)*pow(nh,55.+135.*gloss);
      vec3 ref=reflect(-v,n);
      // Curved reflections of two soft boxes.
      float band=smoothstep(.2,.36,ref.y)*(1.-smoothstep(.52,.64,ref.y));
      spec+=square(gloss)*.26*band*smoothstep(.25,.9,ref.z);
      float edge=square(1.-nv);
      float upRim=smoothstep(.07,.68,dot(n,normalize(vec3(-.76,.66,-.24))));
      float blueRim=max(0.,dot(n,vec3(.9,.48,-.1)));
      col+=sunshine*spec;
      col+=edge*(.073+.25*gloss)*vec3(.67,.87,1.);
      col+=(edge+.21*(1.-nv))*upRim*sunshine*vec3(.73,.56,.32);
      col+=edge*blueRim*skyFill*vec3(.31,.56,.65);
      col*=vec3(ao,ao*ao*.24+ao*.76,ao*.91+.09);
      // Chocolaty shadow values, compress bright highlights without bleaching the base pigment.
      vec3 high=max(vec3(0.),col-vec3(.91));
      col=min(col,vec3(.91))+.115*high/(high+vec3(.083));
      col=mix(col,base,max(0.,vS.z));
      gl_FragColor=vec4(col,1.);
      #ifdef USE_FOG
        float fogAmt=smoothstep(fogNear,fogFar,-vP.z);
        gl_FragColor.rgb=mix(col,fogColor,fogAmt);
      #endif
    }`
})
export function group(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g
}
const paint = new T.Color()
export function piece(parent,geometry,color,x=0,y=0,z=0,gloss=.28,glow=0){
  const num=geometry.attributes.position.count
  const tint=new Float32Array(num*3),surface=new Float32Array(num*3)
  paint.set(color).convertLinearToSRGB()
  for(let i=0;i<num*3;i+=3){
    tint[i]=paint.r; tint[i+1]=paint.g; tint[i+2]=paint.b
    surface[i]=gloss;surface[i+1]=1;surface[i+2]=glow
  }
  geometry.setAttribute('tint',new T.BufferAttribute(tint,3))
  geometry.setAttribute('surface',new T.BufferAttribute(surface,3))
  const m=new T.Mesh(geometry,vinyl)
  m.position.set(x,y,z);parent?.add(m);return m
}
export function ball(p,c,x,y,z,rx,ry=rx,rz=rx,seg=16,gl=.28,em=0){
  const m=piece(p,new T.SphereGeometry(1,seg,Math.max(5,Math.round(seg*.67))),c,x,y,z,gl,em)
  m.scale.set(rx,ry,rz);return m
}
export function box(p,c,x,y,z,w,h,d,r=0,seg=1,gl=.28,em=0){
  return piece(p,r>0?new RoundedBoxGeometry(w,h,d,seg,r):new T.BoxGeometry(w,h,d),c,x,y,z,gl,em)
}
export function cyl(p,c,x,y,z,rt,rb,h,seg=24,gl=.28,em=0){
  return piece(p,new T.CylinderGeometry(rt,rb,h,seg),c,x,y,z,gl,em)
}
export function ring(p,c,x,y,z,r,t,seg=32,gl=.28,em=0){
  return piece(p,new T.TorusGeometry(r,t,Math.max(6,Math.min(18,Math.floor(seg/4))),seg),c,x,y,z,gl,em)
}
export function rope(p,c,pts,r,seg=16,sides=8,gl=.28,em=0){
  return piece(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),seg,r,sides),c,0,0,0,gl,em)
}
export function roundedShape(pts,round=.22) {
  const shape=new T.Shape(), n=pts.length
  const toward=(a,b,f=round)=>a.map((v,i)=>v+(b[i]-v)*f)
  shape.moveTo(...toward(pts[0],pts[n-1]))
  for(let i=0;i<n;i++){
    const a=pts[i],next=pts[(i+1)%n]
    if(i)shape.lineTo(...toward(a,pts[i-1]))
    shape.quadraticCurveTo(...a,...toward(a,next))
  }
  shape.closePath()
  return shape
}
export function softShape(p,c,shape,x,y,z,bevel=.03,depth=.03,gl=.28,em=0,segments=3){
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:segments,bevelSize:bevel,bevelThickness:bevel,curveSegments:Math.max(2,segments)})
  geo.translate(0,0,-depth/2)
  return piece(p,geo,c,x,y,z,gl,em)
}
export function star(p,c,x,y,z,r,thick=.12,gl=.55,em=0) {
  let pts=[]
  for(let i=0;i<10;i++){
    const a=i*Math.PI*.2,rr=i%2?r*.50:r*.94
    pts.push([rr*Math.sin(a),rr*Math.cos(a)])
  }
  return softShape(p,c,roundedShape(pts,.24),x,y,z,Math.min(.145*r,.40*thick),.36*thick,gl,em,2)
}
export function fuse(p){
  const meshes=p.children.filter(obj=>obj.isMesh && obj.material===vinyl)
  if(!meshes.length)return null
  if(meshes.length===1)return meshes[0]
  const out=new T.BufferGeometry()
  let nv=0,ni=0
  for(const m of meshes){
    nv+=m.geometry.attributes.position.count
    ni+=m.geometry.index?.count||m.geometry.attributes.position.count
  }
  const indices=nv>=65535?new Uint32Array(ni):new Uint16Array(ni)
  const keys=['position','normal','tint','surface']
  for(const key of keys)out.setAttribute(key,new T.BufferAttribute(new Float32Array(nv*3),3))
  let v=0,j=0
  for(const m of meshes){
    const g=m.geometry
    m.updateMatrix();g.applyMatrix4(m.matrix)
    for(const k of keys)out.attributes[k].array.set(g.attributes[k].array,3*v)
    const n=g.attributes.position.count
    if(g.index){
      const a=g.index.array
      for(let i=0;i<a.length;i++)indices[j++]=v+a[i]
    } else for(let i=0;i<n;i++)indices[j++]=v+i
    v+=n
    p.remove(m);g.dispose()
  }
  out.setIndex(new T.BufferAttribute(indices,1))
  const mesh=new T.Mesh(out,vinyl);p.add(mesh)
  return mesh
}
let blob
export function softTexture(){
  if(!blob){
    const c=document.createElement('canvas');c.width=c.height=128
    const ctx=c.getContext('2d'),f=ctx.createRadialGradient(64,64,0,64,64,64)
    for(const [r,o] of [[0,1],[.33,.88],[.62,.42],[.84,.088],[1,0]])f.addColorStop(r,'rgba(255,255,255,'+o+')')
    ctx.fillStyle=f;ctx.fillRect(0,0,128,128)
    blob=new T.CanvasTexture(c)
  }
  return blob
}
export function shadow(p,x,y,z,w,d,opacity=.29,color=0x30215d){
  const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({
    map:softTexture(),color,transparent:true,depthWrite:false,opacity,polygonOffset:true,polygonOffsetFactor:-1
  }))
  m.rotation.x=-Math.PI/2;m.position.set(x,y,z);p.add(m);return m
}
export function disposeGroup(p){
  if(!p)return
  p.traverse(m=>{
    m.geometry?.dispose()
    if(m.material&&m.material!==vinyl&&!m.material.userData?.keep)m.material.dispose?.()
  })
  p.removeFromParent()
}
