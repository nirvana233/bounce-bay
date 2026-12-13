// Forecast where the character will touch down if steering is held. Run the
// same movement and obstacle code on a private copy of the course. Contacts
// with other players and future button presses can still change the landing.
import {makeMap,updateMap} from './maps.js'
import {STEP} from './sim.js'
const {hypot,abs,min,max}=Math
const cache=new WeakMap()

// Dim the estimate when another contestant is about to pass through our
// trajectory. The exact impulse depends on what that player does next.
function visibility(sim,p,seconds) {
  if(sim.stage!==2)return 1
  let alpha=1
  for(const q of sim.players){
    if(q===p||q.finished||q.out||q.rescue)continue
    const x=q.x-p.x,s=q.s-p.s,u=q.vx-p.vx,v=q.vs-p.vs
    const t=min(.5,seconds,max(0,-(x*u+s*v)/(u*u+v*v||1)))
    const distance=hypot(x+u*t,s+v*t)
    alpha=min(alpha,.52+.48*min(1,max(0,(distance-.75)/.7)))
  }
  return alpha
}
export function landing(sim,p){
  if(!p.human||p.finished||p.out||p.rescue||p.grounded||p.stun||p.y<-.8)return null
  let state=cache.get(sim)
  if(!state){
    state=Object.create(sim)
    state.map=makeMap(sim.stage)
    state.events=[]
    // The indicator marks first contact even if the pad launches you again.
    state._pads=()=>{}
    cache.set(sim,state)
  }
  state.events.length=0
  const next={...p},cmd={x:p.steerX,s:p.steerS}
  for(let i=1;i<=92;i++){
    state.time=sim.time+i*STEP
    if(state.time>sim.limit+1e-8)return null
    updateMap(state.map,state.time)
    state._move(next,cmd)
    if(next.grounded){
      const f=state.map.platforms[next.platform]
      const dx=next.x-f.x,ds=next.s-f.s
      const edge=f.type==='disc'?f.r-hypot(dx,ds):min(f.w*.5-abs(dx),f.d*.5-abs(ds))
      // Anchor the local point on the *current* moving platform, so the
      // indicator stays on that platform while it glides into position.
      const x=sim.map.platforms[f.id].x+dx
      const separation=hypot(x-p.x,next.s-p.s)
      const alpha=min(1,(separation-.81)/1.2,i/10)*visibility(sim,p,i*STEP)
      if(alpha<=0||i<4)return null
      return {x,s:next.s,y:Math.max(f.y,sim.floorAt(x,next.s,f.y))+.08,edge,alpha,time:i*STEP,
        hitX:next.x,pid:next.platform,turn:max(0,i-10)*.017}
    }
    if(next.y< -1||sim.stage!==2&&next.s>=sim.map.finish&&next.y>-.25)return null
    state._obstacles(next)
    state._rails(next)
    if(next.stun)return null
  }
  return null
}
