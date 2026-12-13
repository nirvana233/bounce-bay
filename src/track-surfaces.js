// Ground graphics are in local metre coordinates, so striping and stitching
// retain their size on both short stepping stones and long runways.
import * as T from 'three'
import {skyFill, sunshine} from './art.js'
import {receiverVertex,receiverFragment} from './sunlight.js'

const foamVertex=receiverVertex+`
  attribute vec2 coord;
  attribute vec4 dimensions;
  attribute vec3 ink;
  varying vec2 vCoord;
  varying vec4 vDims;
  varying vec3 vInk, vEye;
  #include <fog_pars_vertex>
  void main(){
    bbLightPosition();
    vCoord=coord;
    vDims=dimensions;
    vInk=ink;
    vEye=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;
    vec4 mvPosition=modelViewMatrix*vec4(position,1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }`
const foamFragment=receiverFragment+`
  uniform vec3 skyFill, sunshine;
  varying vec2 vCoord;
  varying vec4 vDims;
  varying vec3 vInk, vEye;
  #include <fog_pars_fragment>
  float line(float d,float at,float w,float aa) {
    return 1.-smoothstep(w-aa,w+aa,abs(d-at));
  }
  void main(){
    vec2 p=vCoord;
    vec2 sz=vDims.xy;
    vec2 inside=sz-abs(p);
    float r=abs(vDims.z);
    vec2 q=r-inside;
    float edge=r-length(max(q,0.))-min(max(q.x,q.y),0.);
    float radius=length(p);
    bool disc=vDims.z<0.;
    if(disc) edge=sz.x-radius;
    vec2 w=fwidth(p);
    float aa=max(.006,.6*max(w.x,w.y));
    if(edge<0.)discard;

    // Bounced skylight and a warm sheen across the taut top.
    vec3 col=vInk*(.58*skyFill+.42*sunshine+vec3(.06,.055,.02));
    float falloff=clamp(edge*.93,0.,1.);
    float rim=1.-falloff;
    col*=1.-.16*rim*rim;
    col+=.048*sunshine*(.48-.26*p.x/sz.x-.24*p.y/sz.y);
    // Soft reflected sky and a broad warm glint towards the low island sun.
    vec3 eye=normalize(vEye);
    float horizon=1.-smoothstep(.12,.72,eye.y);
    float gloss=smoothstep(.86,.995,dot(eye,vec3(.313,.244,.917)));
    col*=vec3(.94,.875,.96)+horizon*vec3(.05,.154,.05);
    col+=horizon*vec3(.062,.06,.025)+.071*sunshine*gloss;
    float welting=1.-smoothstep(.17,1.53,edge);
    col*=1.-vec3(.215,.178,.085)*welting;
    col+=.011*sin(.42*p.y+.24*p.x);
    vec3 white=vec3(.96,1.,1.);
    vec3 pale=mix(col,white,.6);

    // Broad saturated edge piping, pinstripe and stitch seam.
    col=mix(col,pale,.58*(1.-smoothstep(.16-aa,.16+aa,edge)));
    col=mix(col,white,.76*line(edge,.17,.042,aa));
    col*=1.-.19*line(edge,.276,.018,aa);
    col=mix(col,white,.38*line(edge,.305,.012,aa));
    float lane=inside.x;
    if(!disc) {
      float cut=smoothstep(.52,.8,inside.y);
      float dash=1.-smoothstep(.43-aa,.43+aa,abs(mod(p.y+.72,1.44)-.72));
      // Continuous inside boundary and crisp segmented rail markings.
      col*=1.-.11*line(lane,1.648,.029,aa)*cut;
      col=mix(col,white,.78*line(lane,1.58,.038,aa)*cut);
      col=mix(col,white,.92*line(lane,.605,.068,aa)*dash*cut);
      float front=sz.y+p.y;
      float side=inside.x;
      float panel=1.-smoothstep(.4,.4+aa,abs(front-.44));
      float barber=mod(.76*p.x-.86*front,1.);
      float marks=smoothstep(.6-aa,.6+aa,barber);
      float endStripes=marks*panel*smoothstep(.18,.31,edge);
      col=mix(col,white,.34*endStripes);
      // Shallow transverse welds every few metres; stay still as rafts move.
      float join=abs(mod(p.y+2.8,5.6)-2.8);
      col*=1.-.078*line(join,.0,.018,aa)*cut;
      col+=.019*line(join,.055,.023,aa)*cut;
      if(side<1.68 && front>.95) {
        float chevr=abs(mod(p.y-abs(side-1.17)*.66+2.1,4.2)-2.1);
        float pair=line(chevr,.17,.085,aa);
        pair*=1.-smoothstep(.265-aa,.265+aa,abs(side-1.17));
        col=mix(col,white,(.54*pair)*cut);
      }
    } else {
      col=mix(col,white,.75*line(edge,.54,.072,aa));
      col=mix(col,white,.16*line(radius,r*.51,.21,aa));
    }
    #if BB_GRIP
      // Tiny anti-slip bumps fade into the base before they can shimmer.
      vec2 cell=fract(vec2(p.x+p.y,p.x-p.y)*4.5)-.5;
      float grip=(1.-smoothstep(.11,.22,length(cell)))*(1.-smoothstep(.014,.05,aa));
      col+=grip*vec3(.041,.044,.039);
    #endif
    gl_FragColor=vec4(sunFilter(col),1.);
    #include <fog_fragment>
  }
`

export function foamMaterial(quality,light) {
  return new T.ShaderMaterial({
    uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),skyFill,sunshine,...light?.uniforms},
    defines:{BB_GRIP:quality>0?1:0,...(light?{BB_CAST:1}:{})}, fog:true,
    vertexShader:foamVertex, fragmentShader:foamFragment,
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1
  })
}

export function foamTop(parent,mat,x,y,z,w,d,r,base,disc=false) {
  const color=new T.Color(base).convertLinearToSRGB()
  const geo=new T.PlaneGeometry(w,d)
  geo.rotateX(-Math.PI*.5)
  const coord=[],size=[],ink=[]
  const pos=geo.attributes.position
  for(let i=0;i<4;i++) {
    coord.push(pos.getX(i),pos.getZ(i))
    size.push(w/2,d/2,disc?-r:r,0)
    ink.push(color.r,color.g,color.b)
  }
  geo.setAttribute('coord',new T.Float32BufferAttribute(coord,2))
  geo.setAttribute('dimensions',new T.Float32BufferAttribute(size,4))
  geo.setAttribute('ink',new T.Float32BufferAttribute(ink,3))
  const mesh=new T.Mesh(geo,mat)
  mesh.position.set(x,y,z)
  parent.add(mesh)
  return mesh
}

// A single dynamic batch of soft contact shadows for moving foam toys.
// UVs carry footprint coordinates, including the half-length of capsule bodies.
export class ContactSheet {
  constructor(parent,max=128) {
    const geometry=new T.BufferGeometry(), indices=[]
    for(let i=0;i<max;i++) {
      const v=i*4
      indices.push(v,v+1,v+2, v+1,v+3,v+2)
    }
    geometry.setIndex(indices)
    this.pos=new T.BufferAttribute(new Float32Array(max*12),3).setUsage(T.DynamicDrawUsage)
    this.clipX=new T.BufferAttribute(new Float32Array(max*8),2).setUsage(T.DynamicDrawUsage)
    this.form=new T.BufferAttribute(new Float32Array(max*16),4).setUsage(T.DynamicDrawUsage)
    geometry.setAttribute('position',this.pos)
    geometry.setAttribute('foot',this.form)
    geometry.setAttribute('clipX',this.clipX)
    geometry.setDrawRange(0,0)
    this.mesh=new T.Mesh(geometry,new T.ShaderMaterial({
      fog:true,uniforms:T.UniformsUtils.clone(T.UniformsLib.fog),
      transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetUnits:-2,
      vertexShader:`
        attribute vec4 foot;
        attribute vec2 clipX;
        varying vec4 form;
        varying vec2 edges;
        #include <fog_pars_vertex>
        void main(){
          form=foot;
          edges=vec2(position.x-clipX.x,clipX.y-position.x);
          vec4 mvPosition=modelViewMatrix*vec4(position,1.);
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader:`
        varying vec4 form;
        varying vec2 edges;
        #include <fog_pars_fragment>
        void main(){
          vec2 delta=vec2(max(abs(form.x)-form.z,0.),form.y);
          float alpha=1.-smoothstep(.02,.99,dot(delta,delta));
          alpha*=smoothstep(.01,.24,min(edges.x,edges.y));
          #ifdef USE_FOG
            alpha*=1.-smoothstep(fogNear,fogFar,vFogDepth);
          #endif
          gl_FragColor=vec4(.115,.071,.35,alpha*alpha*form.w);
        }`
    }))
    this.mesh.frustumCulled=false
    this.mesh.renderOrder=-2
    parent.add(this.mesh)
    this.cursor=0
  }
  add(x,y,z,rx,rz,opacity=.32,halfLength=0,a=0,minX=-500,maxX=500) {
    if(this.cursor>=this.pos.count || rx<=0 || rz<=0) return
    const c=Math.cos(a),s=Math.sin(a)
    const ax=(halfLength+rx)*c,az=-(halfLength+rx)*s,bx=rz*s,bz=rz*c
    const p=halfLength/rx
    const i=this.cursor
    this.pos.setXYZ(i,   x-ax+bx,y,z-az+bz)
    this.pos.setXYZ(i+1, x+ax+bx,y,z+az+bz)
    this.pos.setXYZ(i+2, x-ax-bx,y,z-az-bz)
    this.pos.setXYZ(i+3, x+ax-bx,y,z+az-bz)
    this.form.setXYZW(i,  -1-p,1,p,opacity)
    this.form.setXYZW(i+1, 1+p,1,p,opacity)
    this.form.setXYZW(i+2,-1-p,-1,p,opacity)
    this.form.setXYZW(i+3, 1+p,-1,p,opacity)
    for(let j=i;j<i+4;j++)this.clipX.setXY(j,minX,maxX)
    this.cursor+=4
  }
  flush(){
    this.pos.needsUpdate=true
    this.form.needsUpdate=true
    this.clipX.needsUpdate=true
    this.mesh.geometry.setDrawRange(0,this.cursor*1.5)
    this.cursor=0
  }
}

// One material for the whole illuminated circular final stage.
export function arenaMaterial(light){
  return new T.ShaderMaterial({
    defines:light?{BB_CAST:1}:{},
    uniforms:{time:{value:0},alarm:{value:0},...light?.uniforms},
    vertexShader:receiverVertex+`
      varying vec2 xy;
      void main(){
        bbLightPosition();
        xy=uv-.5;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:receiverFragment+`
      uniform float time,alarm;
      varying vec2 xy;
      float arc(float d,float r,float w) {
        return 1.-smoothstep(.15*w,w,abs(d-r));
      }
      void main(){
        vec2 p=2.*xy;
        float d=length(p);
        float angle=atan(p.y,p.x);
        float a=angle*1.9098593;
        float spokes=abs(fract(a+.5)-.5);
        float slice=step(.5,fract(a*.5+.5));
        float seam=1.-smoothstep(.006,.022,spokes*d);
        vec3 dark=vec3(.144,.12,.46);
        vec3 blue=vec3(.32,.38,.87);
        vec3 ice=vec3(.25,1.,1.);
        vec3 pink=vec3(1.,.27,.72);
        vec3 sign=mix(ice,pink,.5+.5*cos(angle*3.+time*.83));
        vec3 col=mix(blue,dark,smoothstep(.18,.99,d));
        col+=vec3(.024*slice)+.03*cos(d*25.+.68);
        col-=vec3(.06)*seam*smoothstep(.16,.42,d);
        col+=vec3(.075)*arc(d,.67,.013)+.025*arc(d,.48,.008);
        col+=sign*(.32*arc(d,.69,.004)+.20*arc(d,.669,.008));
        col+=.13*arc(d,.87,.011);
        col+=.43*sign*arc(d,.82+.05*spokes,.035)*step(spokes,.42);
        col+=sign*(.24*arc(d,.38,.02)+.17*arc(d,.414,.009));
        col+=.33*ice*arc(d,.199,.011)*step(spokes,.43);
        col+=.08*sin(time*1.1+d*8.);
        float warning=alarm*(.77+.23*sin(time*30.));
        col=mix(col,vec3(.99,.28,.35),warning*(.7*arc(d,.22,.17)+.55*arc(d,.95,.18)));
        float marker=step(.2,fract(a*2.-time*.56));
        col+=.58*sign*arc(d,.936,.014)*marker;
        col+=sign*(.32*arc(d,.96,.07)+.84*arc(d,.978,.01));
        col+=vec3(.44,.6,.72)*arc(d,.992,.007);
        gl_FragColor=vec4(sunFilter(col),1.);
      }`
  })
}

// One transparent sheet for every speed or trampoline patch across the course.
// The flow follows each printed chevron. Landing on a pad briefly brightens it.
export function padLights(parent,pads) {
  const vertices=[],uvs=[],indices=[]
  for(const p of pads){
    const start=vertices.length/3
    const spring=p.type==='spring',columns=spring?Math.max(1,Math.round(p.w/3.15)):1
    for(let v=0;v<2;v++)for(let u=0;u<2;u++){
      vertices.push(p.x+(u-.5)*(p.w-.38),p.y+.173,-p.s+(.5-v)*(p.d-.34))
      uvs.push(u,v,columns,spring?1:0)
    }
    indices.push(start,start+1,start+2,start+1,start+3,start+2)
  }
  const geo=new T.BufferGeometry()
  geo.setIndex(indices)
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('flow',new T.Float32BufferAttribute(uvs,4))
  const pulse=new T.BufferAttribute(new Float32Array(pads.length*4).fill(-10),1)
  pulse.setUsage(T.DynamicDrawUsage)
  geo.setAttribute('tap',pulse)
  const mat=new T.ShaderMaterial({
    uniforms:{time:{value:0}},transparent:true,depthWrite:false,
    blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec4 flow;
      attribute float tap;
      uniform float time;
      varying vec4 vFlow;
      varying vec2 vFlash;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        vFlow=flow;
        vFlash=vec2(max(0.,1.-3.1*(time-tap)),1.-smoothstep(30.,56.,-p.z));
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 vFlow;
      varying vec2 vFlash;
      uniform float time;
      void main(){
        float x=vFlow.x,y=vFlow.y;
        float wing=abs(2.*fract(x*vFlow.z)-1.);
        float spring=vFlow.w;
        float beam=y+.204*wing;
        float sweep=fract(.82*beam-time*mix(1.23,.8,spring)+.1);
        float sheen=1.-smoothstep(.013,.203,abs(sweep-.49));
        float pulse=.5+.5*cos(5.*time-2.1*wing);
        float glint=mix(.17*sheen,.095*sheen+.109*pulse*pulse,spring);
        float edge=min(1.-abs(2.*x-1.),1.-abs(2.*y-1.));
        float mask=smoothstep(.001,.094,edge)*vFlash.y;
        float light=(glint+.21*vFlash.x*vFlash.x)*mask;
        gl_FragColor=vec4(mix(vec3(.84,1.,.79),vec3(1.,.67,.29),spring),light);
      }`
  })
  const mesh=new T.Mesh(geo,mat)
  mesh.renderOrder=-3
  parent.add(mesh)
  const previous=[]
  return sim=>{
    mat.uniforms.time.value=sim.time
    if(!sim.players)return
    for(const p of sim.players){
      if(!p.human||p.pad===previous[p.id])continue
      previous[p.id]=p.pad
      if(p.pad>=0 && p.pad<pads.length){
        pulse.array.fill(sim.time,p.pad*4,p.pad*4+4)
        pulse.needsUpdate=true
      }
    }
  }
}
