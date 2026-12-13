import test from 'node:test'
import assert from 'node:assert/strict'
import { Sim } from './src/sim.js'
import { FriendTrack,snapshot,standings } from './src/remote.js'
import worker from './dist/server/index.js'

const members=()=>Array.from({length:4},(_,seat)=>({seat,skin:seat+1,ready:true}))
test('A shared finish frame earns a tie, independently of order or host status',()=>{
  const data=members().map((m,i)=>({...m,finish:[41,38,38,null][i]}))
  for(const order of [data,[...data].reverse()]){
    const board=standings(order)
    assert.deepEqual(board.map(m=>m.seat),[1,2,0,3])
    assert.deepEqual(board.map(m=>m.rank),[1,1,3,null])
  }
  assert.equal(data.some(m=>'rank' in m),false)
  assert.deepEqual(standings(members()).map(m=>m.rank),[null,null,null,null])
})
const run=(seat=0,stage=0)=>{
  const sim=new Sim({stage,mode:'time',seed:10,skins:[seat+1]})
  const data={seat,stage,members:members()}
  const track=new FriendTrack(sim,data)
  return {sim,track,data}
}

test('Each friend sees one local avatar and all three opponents in fixed lanes',()=>{
  for(let seat=0;seat<4;seat++){
    const {sim,track}=run(seat)
    assert.equal(sim.players.length,1)
    assert.equal(track.view.mode,'room')
    assert.equal(track.view.players.length,4)
    assert.equal(track.view.players[0].seat,seat)
    assert.equal(track.view.players[0].human,true)
    assert.equal(new Set(track.view.players.map(p=>p.x)).size,4)
    for(let p of track.view.players)assert.equal(p.skin,p.seat+1)
    assert.ok(track.actors.every(p=>!p.human))
  }
})

test('Opponent motion, stale packets, disconnects and finishing do not change local physics',()=>{
  const {track,sim,data}=run(0,1),ghost=run(0,1),rival=run(1,1)
  const row=data.members[1],p=track.actors[0]
  for(let i=0;i<400;i++){
    const first=sim.players[0],other=rival.sim.players[0]
    const cmd=sim.botInput(first)
    sim.step(cmd);ghost.sim.step(cmd)
    rival.sim.step(rival.sim.botInput(other))
    if(i%26===0){row.pose=snapshot(rival.sim);track.update(data)}
    track.render(1/60)
    assert.deepEqual(snapshot(sim),snapshot(ghost.sim))
  }
  assert.ok(p.s>4)
  assert.equal(p.history.length,5)
  const t=p.known
  row.pose[0]=t-.2
  track.update(data)
  assert.equal(p.known,t)
  row.pose[0]=NaN
  track.update(data)
  assert.equal(p.known,t)
  row.finish=34.55
  data.members[2].dnf=true
  track.update(data);track.render(1/60)
  assert.equal(p.finished,true)
  assert.equal(p.s,sim.map.length)
  assert.equal(track.actors[1].out,true)
  assert.equal(sim.players[0].rank,2)
})

test('Four clients on each course continue to the line using the shared game rules',()=>{
  for(let stage=0;stage<2;stage++)for(let id=0;id<4;id++){
    const {sim,track}=run(id,stage)
    while(!sim.result&&sim.frame<=7204){
      sim.step(sim.botInput(sim.players[0]));track.render(1/60)
      const pose=snapshot(sim)
      assert.ok(pose.every(Number.isFinite))
      assert.equal(pose.length,16)
    }
    assert.equal(sim.result.won,true)
    assert.ok(sim.result.time<120)
  }
})

test('Worker serves the game, passes through assets and handles the game endpoint',async()=>{
  const here=path=>new Request('https://game.invalid'+path)
  const env={ASSETS:{fetch:async req=>new Response('video',{status:206})}}
  for(const path of ['/','/index.html']){
    const page=await worker.fetch(here(path),env)
    assert.equal(page.status,200)
    assert.match(await page.text(),/data-rooms="yes"/)
  }
  const media=await worker.fetch(here('/assets/bounce-bay.mp4'),env)
  assert.equal(media.status,206)
  const api=await worker.fetch(here('/api/party'),env)
  assert.equal(api.status,405)
  assert.match(api.headers.get('Content-Type'),/json/)
})
