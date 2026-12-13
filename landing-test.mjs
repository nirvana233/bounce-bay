// Run "node landing-test.mjs" from this directory. These tests never start a server.
import assert from 'node:assert/strict'
import test from 'node:test'
import {Sim,STEP} from './src/sim.js'
import {landing} from './src/landing.js'

function launch(stage,platform,x,s) {
  const sim=new Sim({stage,mode:'time'})
  Object.assign(sim.players[0],{platform,x,s,y:sim.map.platforms[platform].y,vs:8.65})
  sim.step({s:1,jump:true})
  return sim
}
function close(a,b){assert.ok(Math.abs(a-b)<1e-8,a+' != '+b)}
function compare(sim) {
  const p=sim.players[0], spot=landing(sim,p)
  assert.ok(spot)
  const localX=spot.x-sim.map.platforms[spot.pid].x
  const n=Math.round(spot.time/STEP)
  for(let i=1;i<=n;i++){
    sim.step({s:1})
    assert.equal(sim.events.some(e=>e.type==='land'),i===n)
  }
  assert.equal(p.platform,spot.pid)
  close(spot.s,p.s)
  close(spot.hitX,p.x)
  close(localX,p.x-sim.map.platforms[p.platform].x)
  return spot
}

test('The marker follows the local point on the moving disc throughout a jump',()=>{
  const sim=launch(1,1,2,78.45), p=sim.players[0]
  const first=landing(sim,p)
  assert.ok(Math.abs(first.x-first.hitX)>.9)
  const start=sim.map.platforms[first.pid]
  const localX=first.x-start.x
  const n=Math.round(first.time/STEP)
  for(let i=0;i<n;i++){
    const spot=landing(sim,p)
    if(spot){
      close(spot.x-start.x,localX)
      close(spot.hitX,first.hitX)
      close(spot.time,(n-i)*STEP)
    }
    sim.step({s:1})
  }
  assert.ok(p.grounded)
  close(p.x,first.hitX)
  close(p.s,first.s)
})

test('Landing on the spring counts as first contact, even without a grounded frame',()=>{
  const sim=launch(0,0,0,45.8)
  const spot=compare(sim)
  assert.ok(sim.events.some(e=>e.type==='bounce'))
  assert.equal(sim.players[0].grounded,false)
  close(spot.y,.24)
})

test('The foot allowance at the lip of a gap never sends the marker into the water',()=>{
  for(let i=0;i<8;i++){
    const sim=launch(0,1,3.82,103.9+i*.025)
    const spot=compare(sim)
    assert.ok(spot.edge<0&&spot.edge>=-.19)
    assert.equal(spot.pid,3)
    close(spot.y,.53)
    for(let j=0;j<5;j++)sim.step({s:1})
    assert.ok(sim.players[0].grounded)
  }
})

test('A shared per-simulation predictor does not mutate either local player or the course',()=>{
  const sim=new Sim({mode:'duo',stage:1,seed:1})
  for(let n=0;n<96;n++)sim.step(...sim.players.map(p=>sim.botInput(p)))
  const copy=structuredClone(sim)
  const first=landing(sim,sim.players[0])
  assert.ok(first)
  for(let i=0;i<6;i++)landing(sim,sim.players[1])
  assert.deepEqual(landing(sim,sim.players[0]),first)
  assert.deepEqual(structuredClone(sim),copy)
})

test('Player contact can change a landing even with unchanged steering',()=>{
  const sim=new Sim({mode:'duo',stage:1,seed:1})
  for(let n=0;n<96;n++)sim.step(...sim.players.map(p=>sim.botInput(p)))
  const [p]=sim.players,spot=landing(sim,p)
  const inputs=sim.players.map(q=>({x:q.steerX,s:q.steerS}))
  const events=[]
  for(let n=0;n<100&&!p.grounded;n++){
    sim.step(...inputs)
    for(const e of sim.events) if(e.id===0)events.push(e)
  }
  assert.ok(events.some(e=>e.type==='hit'))
  if(spot)assert.ok(Math.hypot(p.s-spot.s,p.x-spot.hitX)>4)
})
test('No marker is drawn beyond a midair finish or the end of the race',()=>{
  const sim=launch(0,8,0,328.8)
  assert.equal(landing(sim,sim.players[0]),null)
  while(!sim.result)sim.step({s:1})
  assert.ok(sim.players[0].finished&&!sim.players[0].grounded)
  const arena=new Sim({mode:'arena',stage:2,seed:6})
  while(arena.frame<2072&&!arena.result)arena.step(arena.botInput(arena.players[0]))
  assert.equal(arena.frame,2072)
  assert.ok(!arena.result&&!arena.players[0].grounded)
  assert.equal(landing(arena,arena.players[0]),null)
})
