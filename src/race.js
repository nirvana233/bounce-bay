import * as T from 'three'
import { Track } from './track.js'
import { Sunlight,casts } from './sunlight.js'
import { World } from './world.js'
import { mascot } from './mascot.js'
import { landingRing } from './landing-ring.js'
import { group, ring, shadow, disposeGroup, softTexture, vinyl } from './art.js'
import { lighting } from './lobby.js'
import { DASH_DURATION } from './sim.js'

const {abs,min,max,PI,atan2,hypot,sin,cos,exp}=Math
const tau=PI*2
const clamp=(x,a=0,b=1)=>min(b,max(a,x))
const smooth=(x,y,s,dt)=>x+(y-x)*(1-exp(-s*dt))
const wrap=x=>atan2(sin(x),cos(x))
const gold=[0xffb016,0xffde09,0xfffaaa,0xffffff,0xffd225]
const foam=[0x58e3ff,0x8beffe,0xffffff,0x90ffff,0xe9fcff]
const paper=[0x3ffcfa,0xffdf30,0xff56b1,0x9efa4b,0xf8ffff,0xfa4921,0x9d7bff]
const temp=new T.Object3D(),tint=new T.Color()
const v3=new T.Vector3()

class Effects {
  constructor(parent,quality){
    this.slots=quality?220:98
    this.all=[]
    this.shapes=[new T.SphereGeometry(1,7,4),new T.BoxGeometry(1.3,2,.38),new T.TorusGeometry(1,.047,5,32)].map((g,i)=>{
      const m=new T.InstancedMesh(g,new T.MeshBasicMaterial({transparent:true,depthWrite:false,opacity:i===0?.78:.91,fog:false}),this.slots)
      m.frustumCulled=false;m.renderOrder=26-i;m.count=0
      parent.add(m);return m
    })
  }
  burst(tag,x,y,s,amp=1){
    let num=7,type=0,pal=foam,life=.437,r=.13,height=1.53,drift=2.9
    if(tag==='coin'){num=10;type=1;pal=gold;r=.11;height=2.39;life=.35}
    if(tag==='finish'||tag==='checkpoint'){num=tag==='finish'?100:28;pal=paper;life=1.34;type=1;drift=8; r=.134;height=6.5;y+=1}
    if(tag==='hit'){type=1;num=16;pal=[0xff592e,0xffd509,0xff8f1d,0xffffff];drift=5.77;height=3.35;y+=.56}
    if(tag==='fall'||tag==='respawn'){num=17;height=5.25;r=.22;life=.58}
    if(tag==='boost'||tag==='dash'){num=13;r=.16;drift=3.15}
    if(tag==='jump'||tag==='double'||tag==='bounce'||tag==='land'||tag==='dash'||tag==='respawn') {
      this.all.push({x,y:y+.166,z:-s,vx:0,vy:.06,vz:0,life:.32,time:0,r:.95*amp,c:tag==='dash'?0xffec4a:0xffffff,type:2})
    }
    if(tag==='land'){num=9;drift=3.76;life=.29}
    for(let i=0;i<num;i++){
      const a=i*2.4+Math.random()*.33,b=drift*(.67+Math.random()*.44),h=height*(.66+Math.random()*.79)
      this.all.push({x:x+cos(a)*.26*amp,y:y+Math.random()*.17,z:-s+sin(a)*.26*amp,
        vx:cos(a)*b*amp,vy:h*amp,vz:sin(a)*b*amp,life:life*(.64+.56*Math.random()),time:0,r:r*(.6+Math.random()*.59)*amp,c:pal[i%pal.length],type})
    }
  }
  trail(p,boost){
    const a=Math.random()-.5
    this.all.push({x:p.x+a*.92,y:p.y+.02+Math.random()*(boost?.74:.17),z:-p.s+.11,
      vx:a*1.49,vy:.61+Math.random()*.52,vz:1.1,time:0,life:boost?.29:.23,r:boost?.16:.095,c:boost?gold[Math.floor(Math.random()*5)]:0xffffff,type:0})
  }
  update(dt){
    while(this.all.length>this.slots)this.all.shift()
    for(let m of this.shapes)m.count=0
    let n=0
    for(const p of this.all){
      p.time+=dt
      if(p.time>=p.life)continue
      const l=p.time/p.life
      const m=this.shapes[p.type],idx=m.count++
      this.all[n++]=p
      p.x+=p.vx*dt;p.z+=p.vz*dt;p.y+=p.vy*dt;p.vy-=dt*(p.type===2?0:p.type===1?11:4)
      temp.position.set(p.x,p.y,p.z)
      temp.scale.setScalar(p.r*(1-l*l))
      if(p.type===2){
        temp.rotation.set(-PI/2,0,0)
        temp.scale.set(1,1,1-l).multiplyScalar(.36+p.r*l)
      }else temp.rotation.set(p.x+l*4,p.vz,p.z+l*5)
      temp.updateMatrix();m.setMatrixAt(idx,temp.matrix);m.setColorAt(idx,tint.setHex(p.c))
    }
    this.all.length=n
    for(let m of this.shapes)if(m.count){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
  }
  dispose(){for(let m of this.shapes)m.dispose()}
}

function buildPlayer(root,p,isGhost=false){
  const toy=mascot(root,p.skin,p.human?1:0)
  toy.root.scale.setScalar(.588)
  toy.root.rotation.y=Math.PI
  const shade=shadow(root,p.x,.018,-p.s,1.99,1.46,.42,0x27105d)
  const accent=p.human&&!isGhost?ring(root,p.id===1?0xff62bb:0xffdd1c,0,0,0,.744,.047,40,.47,.54):null
  if(accent)accent.rotation.x=-PI/2
  const parts=[]
  let fade=null
  if(isGhost){
    const material=fade=new T.MeshBasicMaterial({color:0x88ffff,transparent:true,opacity:.27,depthWrite:false})
    toy.root.traverse(m=>{if(m.isMesh){m.material=material;m.renderOrder=24}})
  }else{
    toy.root.traverse(m=>{if(m.isMesh&&m.material===vinyl)parts.push(m)})
    fade=new T.ShaderMaterial({
      transparent:true,fog:true,
      uniforms:{...vinyl.uniforms,alpha:{value:1}},
      vertexShader:vinyl.vertexShader,
      fragmentShader:'uniform float alpha;\n'+vinyl.fragmentShader.replace('vec4(col,1.)','vec4(col,alpha)')
    })
    fade.userData.keep=true
  }
  const shield=new T.Mesh(new T.SphereGeometry(1.15,20,12),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying float f;
    void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;f=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-p.xyz)));}`,
    fragmentShader:`varying float f;void main(){gl_FragColor=vec4(.42,.97,1.,.063+.89*f*f);}`
  }))
  shield.visible=false;root.add(shield)
  return {p,toy,shade,shield,accent,isGhost,parts,fade,dir:PI,step:p.id*.51,run:0,air:0,land:0,blink:0,trail:0}
}

function positionPlayer(v,sim,time,dt,fx,primary){
  const {p,toy,shade,shield,accent}=v
  const visible=!p.out&&p.rescue<=0&&(!p.finished||p.human)
  toy.root.visible=visible;shield.visible=visible&&p.invuln>0
  const floor=sim.floorAt(p.x,p.s,p.y)
  const feet=max(p.y,floor),a=clamp(feet-floor,0,6)
  shade.visible=visible&&floor>-3.5
  if(accent)accent.visible=shade.visible
  if(!visible)return
  const speed=hypot(p.vx,p.vs),running=min(1,speed*.143)
  const angle=atan2(p.aimX,-p.aimS),diff=wrap(angle-v.dir)
  if(p.finished)v.dir=smooth(wrap(v.dir),0,7,dt)
  else v.dir+=diff*(1-exp(-dt*19.02))
  v.step+=dt*min(21,speed*1.626)
  v.run=smooth(v.run,running,20,dt)
  v.air=smooth(v.air,p.grounded?0:1,17,dt)
  v.land=max(0,v.land-dt*4.8)
  if(shade.visible){
    shade.position.set(p.x+.136+min(.45,a*.084),floor+.038,-p.s-.036)
    shade.material.opacity=.49/(1+a*.43)
    shade.scale.setScalar(1+.063*a)
    if(accent){
      accent.position.set(p.x,floor+.069,-p.s)
      accent.scale.setScalar(1+.056*sin(4.5*time)+a*.037)
    }
  }
  const squash=p.dash?.91:1
  const scaled=.598*squash
  toy.root.scale.setScalar(scaled)
  toy.root.position.set(p.x,feet+(p.dash?.033:0),-p.s)
  if(shield.visible)shield.position.set(p.x,feet+.8,-p.s)
  toy.root.rotation.y=v.dir
  toy.pose(time+p.id*.77,{run:v.run,step:v.step,air:v.air,lean:clamp(diff,-.6,.6),
    land:sin(v.land*PI),spin:p.dash?tau*(1-p.dash/DASH_DURATION):0,
    hit:p.stun?sin(p.stun*36)*1.24:0,dance:p.finished?1:0})
  if(primary&&!v.isGhost){
    v.trail+=dt
    if(speed>5&&v.trail>.046&&(p.grounded||p.dash||p.boost)){
      fx.trail(p,!!(p.boost||p.dash));v.trail=0
    }
  }
}
// Fade a runner when it comes between the camera and the player. Each
// split-screen camera solves the sight line from its own perspective.
const focus=new T.Vector3()
function clearSight(runners,hero,cam){
  focus.copy(hero.toy.root.position);focus.y+=.92
  focus.applyMatrix4(cam.matrixWorldInverse)
  for(const v of runners){
    const o=v.toy.root
    if(!o.visible)continue
    v3.copy(o.position);v3.y+=.92
    v3.applyMatrix4(cam.matrixWorldInverse)
    const k=v3.z/focus.z
    const dist=hypot(v3.x-focus.x*k,v3.y-focus.y*k)
    const gap=v3.z-focus.z
    const alpha=v===hero?1:gap>0?max(.115,T.MathUtils.smoothstep(dist,.28,1.48)):1
    if(v.isGhost){
      v.hidden=dist<.94&&abs(gap)<1.63
      v.fade.opacity=v.hidden?.044:.27*alpha
    }else if(v.fade){
      v.fade.uniforms.alpha.value=alpha
      const mat=alpha<.998?v.fade:vinyl
      if(v.parts[0]?.material!==mat)for(const node of v.parts)node.material=mat
    }
  }
}
function trackCamera(){
  return {camera:new T.PerspectiveCamera(52,1,.096,250),x:null,ground:null,bob:0,smash:0,rush:0}
}
function frameCamera(state,p,sim,aspect,pre,dt,reduced){
  const {camera}=state
  const portrait=aspect<1
  const intro=pre<=.96?0:clamp((pre-.96)/2.28)**2
  state.smash=max(0,state.smash-dt*2)
  state.rush=smooth(state.rush,p.dash?1:p.boost?.56:0,9.5,dt)
  const rush=reduced?0:state.rush
  const wiggle=reduced?0:state.smash*.095
  camera.aspect=aspect
  if(sim.stage===2){
    // Follow a portion of the player's movement when framed narrowly.
    const radius=sim.map.radius
    const z=portrait?min(1.7,1/aspect):1
    const f=portrait?.68:.23
    state.x=smooth(state.x??p.x*f,p.x*f,6.5,dt)
    state.bob=smooth(state.bob,p.s*f,7,dt)
    const distance=(radius*1.27+7.9)*(1+max(0,z-1)*.24)
    camera.position.set(state.x+wiggle,distance*.82,distance*.81-state.bob)
    camera.fov=portrait?57:51
    camera.lookAt(state.x,0,-state.bob+.6)
  }else{
    const gnd=p.y< -1.6?sim.map.platforms[p.platform]?.y||0:p.y
    const desired=(p.grounded?gnd:max(0,gnd*.618))
    state.ground=smooth(state.ground??desired,desired,6.48,dt)
    state.x=smooth(state.x??p.x,p.x,8,dt)
    let dist=(portrait?10.62:8.41)+intro*1.84+rush*.56
    const h=(portrait?6.19:4.68)+state.ground+intro*1.64-rush*.178
    camera.position.set(state.x*.908+wiggle*sin(sim.time*76)-intro*3.17,h+wiggle*cos(sim.time*84),-p.s+dist)
    const ahead=portrait?6.76:6.15
    camera.lookAt(state.x*.872,.77+state.ground*.721+intro*.91,-p.s-ahead)
    camera.fov=(portrait?59.5:51.75)+6.22*rush+intro*2.71
    camera.rotateZ((reduced?0:clamp(p.vx*.0026,-.035,.035))+intro*.024)
  }
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
}
export class RaceView {
  constructor(renderer,sim,quality,ghost=null){
    this.renderer=renderer;this.sim=sim;this.quality=quality
    this.scene=new T.Scene()
    this.scene.background=new T.Color([0x82d7fc,0xffbb99,0x4a3e92][sim.stage])
    this.world=new World(this.scene,sim,quality)
    this.sunlight=quality>1?new Sunlight(sim.stage):null
    this.track=new Track(this.scene,sim,quality,this.sunlight)
    this.root=group(this.scene)
    this.fx=new Effects(this.root,quality)
    this.players=sim.players.map(p=>buildPlayer(this.root,p))
    if(this.sunlight)for(let v of this.players)casts(v.toy.root)
    if(ghost)this.players.push(buildPlayer(this.root,ghost.players[0],true))
    this.rigs=sim.mode==='duo'?[trackCamera(),trackCamera()]:[trackCamera()]
    this.t=0;this.markers=[]
    this.forecast=this.rigs.map((_,i)=>landingRing(this.root,i))
    this.resize(innerWidth,innerHeight)
    lighting(sim.stage)
  }
  resize(w,h){this.width=w;this.height=h;this.split=this.rigs.length>1
    this.wide=w>=h;this.sw=this.split&&this.wide?w/2:w;this.sh=this.split&&!this.wide?h/2:h
  }
  react(e){
    const v=this.players[e.id]
    if(!v)return
    if(e.type==='land')v.land=1
    if(e.type==='hit'||e.type==='fall'){
      const rig=this.rigs[e.id];if(rig)rig.smash=.61
    }
    if(!v.p.human&&!['hit','fall'].includes(e.type))return
    if(!['out','danger'].includes(e.type))this.fx.burst(e.type,e.x,e.y,e.s,v.p.human?1:.65)
  }
  render(dt,pre=0,reduced=false){
    const {sim,renderer:r,sw:w,sh:h}=this
    this.t+=dt
    for(let v of this.players)positionPlayer(v,sim,this.t,dt,this.fx,v.p.human)
    this.fx.update(dt)
    if(this.split)r.setScissorTest(true)
    for(let i=0;i<this.rigs.length;i++){
      const rig=this.rigs[i],cam=rig.camera,player=sim.players[i]
      frameCamera(rig,player,sim,w/h,pre,dt,reduced)
      const x=this.wide?w*i:0,y=this.wide?0:h*i
      if(this.split){r.setViewport(x,this.height-y-h,w,h);r.setScissor(x,this.height-y-h,w,h)}
      this.world.update(sim,i===0?dt:0,cam);this.track.update(sim,i===0?dt:0,cam)
      this.forecast.forEach((draw,j)=>draw(sim,sim.players[j],j===i&&this.assist!==false))
      clearSight(this.players,this.players[i],cam)
      this.sunlight?.capture(r,this.scene,player)
      r.render(this.scene,cam)
      this.markers[i]=this.project(this.players[i],cam,w,h,x,y)
      if(sim.mode==='room')for(let j=1;j<this.players.length;j++){
        const guest=this.players[j]
        this.markers[j]=player.s-guest.p.s<3&&guest.p.s-player.s<34?this.project(guest,cam,w,h,x,y):null
      }
      const last=this.players[this.players.length-1]
      if(last.isGhost)this.ghostMarker=last.hidden?null:this.project(last,cam,w,h,x,y)
    }
    if(this.split){r.setScissorTest(false);r.setViewport(0,0,this.width,this.height)}
  }
  project(obj,cam,w,h,x,y){
    if(!obj.toy.root.visible)return null
    v3.copy(obj.toy.root.position);v3.y+=1.886;v3.project(cam)
    return abs(v3.z)<1?{x:x+(v3.x+1)*.5*w,y:y+(1-v3.y)*.5*h}:null
  }
  dispose(){
    this.sunlight?.dispose();this.world.dispose();this.track.dispose();this.fx.dispose()
    for(const v of this.players)if(!v.isGhost)v.fade?.dispose()
    disposeGroup(this.root)
  }
}
