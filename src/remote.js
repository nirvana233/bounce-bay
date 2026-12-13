// The local simulation owns all collisions. Friend races have independent
// physics and share a server start time, so network latency never causes a shove.
const {min,max,round,hypot,exp}=Math
const lineX=[-1.17,1.17,-3.51,3.51]
const clamp=(v,a,b)=>min(b,max(a,v))
const q=v=>round(v*1000)/1000
// The local simulation records time at 60 Hz. Runners who finish on one
// tick share a place, regardless of host status or packet arrival order.
export function standings(members){
  const sorted=[...members].sort((a,b)=>(a.finish??Infinity)-(b.finish??Infinity)||a.seat-b.seat)
  let rank=0
  return sorted.map((m,i)=>{
    if(m.finish!=null&&m.finish!==sorted[i-1]?.finish)rank=i+1
    return {...m,rank:m.finish!=null?rank:null}
  })
}
export function snapshot(sim) {
  const p=sim.players[0]
  return [sim.time,p.x,p.s,p.y,p.vx,p.vs,p.vy,p.aimX,p.aimS,+p.grounded,p.dash,p.rescue,p.boost,p.stun,p.invuln,p.coins].map(q)
}
function readPose(a,maxS){
  if(!Array.isArray(a)||a.length!==16||!a.every(Number.isFinite))return null
  const v=(i,lo,hi)=>clamp(a[i],lo,hi)
  return {t:v(0,0,120),x:v(1,-21,21),s:v(2,-10,maxS+3),y:v(3,-5,19),
    vx:v(4,-26,26),vs:v(5,-26,26),vy:v(6,-28,20),aimX:v(7,-1,1),aimS:v(8,-1,1),
    grounded:a[9]>.5,dash:v(10,0,.32),rescue:v(11,0,3),boost:v(12,0,3),stun:v(13,0,1),invuln:v(14,0,3),coins:v(15,0,500)|0}
}
export class FriendTrack {
  constructor(sim,room) {
    this.local=sim
    const hero=sim.players[0]
    hero.x=lineX[room.seat];hero.safe.dx=hero.x;hero.seat=room.seat
    this.actors=room.members.filter(m=>m.seat!==room.seat).map((m,i)=>({
      ...hero,x:lineX[m.seat],seat:m.seat,id:i+1,human:false,skin:m.skin,
      history:[],lag:.45,first:true,known:0,lastS:0
    }))
    this.view=Object.create(sim)
    this.view.mode='room';this.view.players=[hero,...this.actors]
    this.update(room)
  }
  update(room) {
    for(const p of this.actors) {
      const row=room.members.find(m=>m.seat===p.seat)
      if(!row||row.dnf){p.out=true;continue}
      if(row.finish!=null){p.finished=true;p.time=row.finish;p.s=this.local.map.length;continue}
      const a=readPose(row.pose,this.local.map.length)
      if(a&&a.t>p.known) {
        p.lag=clamp((this.local.time-a.t)*.34+.34,.28,.89)
        p.history.push(a);p.known=a.t;p.lastS=a.s
        if(p.history.length>5)p.history.shift()
      }
    }
  }
  render(dt) {
    const {time,players}=this.local,hero=players[0]
    for(const p of this.actors){
      if(p.out||p.finished||!p.history.length)continue
      const t=max(0,time-p.lag)
      let a=p.history[0],b=a
      for(const frame of p.history){b=frame;if(frame.t>t)break;a=frame}
      const mix=a===b?0:clamp((t-a.t)/(b.t-a.t),0,1)
      const ahead=clamp(t-b.t,0,.35)
      const moving=k=>a[k]+(b[k]-a[k])*mix
      const teleport=absGap(a,b)||hypot(p.x-a.x,p.s-a.s)>9
      const choice=(mix>.45?b:a)
      const lerp=(k,v)=>p[k]+(v-p[k])*(teleport||p.first?1:1-exp(-dt*23))
      for(const axis of ['x','s','y']){
        const speed='v'+axis
        let pos=moving(axis)+ahead*b[speed]
        if(axis==='y'&&!b.grounded)pos-=12.75*ahead*ahead
        if(teleport)pos=choice[axis]
        p[axis]=lerp(axis,pos);p[speed]=time-p.known>1.5?0:moving(speed)
      }
      p.aimS=choice.aimS;p.aimX=choice.aimX;p.grounded=choice.grounded
      p.coins=choice.coins;p.first=false
      for(const k of ['dash','rescue','stun','boost','invuln'])p[k]=max(0,choice[k]-max(0,t-choice.t))
    }
    hero.rank=1+this.actors.filter(p=>!p.out&&(p.finished?(!hero.finished||p.time<hero.time):p.lastS>hero.s+.05)).length
  }
}
const absGap=(a,b)=>Math.abs(a.s-b.s)>12||a.rescue>0||b.rescue>0
