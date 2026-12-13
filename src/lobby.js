import * as T from 'three'
import {mascot} from './mascot.js'
import {piece,group,box,ring,cyl,ball,star,fuse,shadow,disposeGroup,sun,skyFill,sunshine} from './art.js'

const PI=Math.PI
function podium(root){
  const g=group(root)
  const rim=(y,r,t,c,gl=.47)=>{
    const m=ring(g,c,0,y,0,r,t,128,gl);m.rotation.x=-PI*.5;return m
  }
  cyl(g,0x2373dc,0,-.31,0,1.87,1.91,.389,84,.42)
  rim(-.395,1.81,.136,0x135ad2)
  rim(-.302,1.927,.052,0x9dfaff)
  rim(-.17,1.93,.135,0x07c7f2)
  const pad=cyl(g,0x45d6f5,0,-.083,0,1.84,1.88,.164,120,.28)
  rim(-.114,1.85,.148,0xfff3d9,.25)
  rim(-.057,1.685,.081,0x22cefc)
  rim(-.003,1.49,.014,0xe4ffff)
  for(let i=0;i<16;i++){
    const theta=2*PI*i/16
    const mat=i%2?0xffbd16:0xff634b
    const acc=piece(g,new T.TorusGeometry(1.855,.152,22,12,.232),mat,0,-.114,0,.51)
    acc.rotation.order='YXZ';acc.rotation.x=-PI*.5;acc.rotation.y=theta-.116
    const r=1.243
    const b=star(g,0xc4fbff,r*Math.sin(theta),.002,r*Math.cos(theta),i%2?.068:.091,.006,.21,.15)
    b.rotation.order='YXZ';b.rotation.x=-PI*.5;b.rotation.y=theta+PI
  }
  for(const k of [-1,1]){
    for(let j=0;j<4;j++){
      const angle=k*(.73+.075*j)
      const b=box(g,0xc4fcff,1.904*Math.sin(angle),-.378,1.904*Math.cos(angle),.054,.092,.021,.008)
      b.rotation.y=angle
      b.rotation.z=-k*.29
    }
  }
  fuse(g)
  shadow(g,.345,.015,-.047,3.05,1.7,.37,0x1843ae)
  shadow(g,.167,.018,.079,1.96,1.012,.37,0x693e87)
  for(const k of [-1,1]) shadow(g,k*.316,.022,.083,.67,.761,.78,0x471a51)
  return g
}

export function lighting(stage=-1){
  const set=(target,arr)=>target.value.set(...arr)
  set(sun,stage===2?[.54,.76,.36]:stage===1?[-.67,.68,.325]:[-.57,.722,.435])
  sun.value.normalize()
  set(skyFill,stage===2?[.83,.81,1.114]:stage===1?[1,.865,1.06]:[1,1,1.024])
  set(sunshine,stage===2?[.887,.96,1.075]:stage===1?[1.11,.967,.84]:[1,.984,.93])
}
export class Lobby {
  constructor(renderer,index){
    this.renderer=renderer
    this.scene=new T.Scene()
    this.cam=new T.PerspectiveCamera(27,1,.1,80)
    this.stage=group(this.scene)
    this.pad=podium(this.stage)
    this.t=0;this.angle=-.206;this.desired=-.206
    this.waveAt=-2.55;this.popAt=-10
    this.setSkin(index,false)
  }
  setSkin(i,pop=true){
    if(this.toy)this.toy.dispose()
    this.toy=mascot(this.stage,i,2)
    this.skin=i
    if(pop){this.popAt=this.t;this.waveAt=this.t;this.desired=-.206}
  }
  resize(w,h){
    const aspect=w/h,portrait=aspect<.86
    const fHeight=portrait?Math.max(6.97,3.31/aspect):aspect<1.27?5.84:5.61
    const dist=fHeight*.5/Math.tan(this.cam.fov*PI/360)
    const center=portrait?1.122:1.407
    const ang=.19
    this.cam.position.set(0,center+dist*Math.sin(ang),dist*Math.cos(ang))
    this.cam.lookAt(0,center,0);this.cam.aspect=aspect
    this.cam.updateProjectionMatrix()
  }
  turn(delta){this.desired+=delta}
  pop(){
    this.popAt=this.t;this.waveAt=this.t+.3
    this.desired=2*PI*(Math.round(this.desired/(PI*2))+1)-.206
  }
  draw(dt){
    lighting()
    this.t+=dt
    const t=this.t
    this.angle+=(this.desired-this.angle)*(1-Math.exp(-dt*7.6))
    this.toy.root.rotation.y=this.angle+Math.sin(t*.89)*.104
    const f=(t-this.popAt)/.644,hop=(f>=0&&f<=1)?1.09*f*(1-f):0
    const phase=(t-this.waveAt)%8.8
    this.toy.pose(t,{wave:phase<0?0:Math.min(1,phase*4,Math.max(0,(2.49-phase)*3)),hop,land:Math.max(0,1-Math.abs(f-1.05)*8)})
    this.stage.position.y=Math.sin(t*2.1)*.031
    this.stage.rotation.z=Math.sin(t*1.22)*.01
    this.renderer.render(this.scene,this.cam)
  }
  dispose(){disposeGroup(this.stage)}
}
