import test from 'node:test'
import assert from 'node:assert/strict'
import { Sim, STEP, DASH_COOLDOWN, DASH_DURATION } from './src/sim.js'
import { makeMap, updateMap, ARENA_TIME, RACE_TIME } from './src/maps.js'

function close(actual, expected, tolerance = 1e-8) {
  assert.ok(Math.abs(actual - expected) <= tolerance, actual + ' != ' + expected)
}
const has = (sim, type, id = 0) => sim.events.some(e => e.type === type && e.id === id)
const ai = sim => sim.botInput(sim.players[0])

function run(sim, input = ai, second, observe) {
  const start = sim.frame
  while (!sim.result && sim.frame - start <= (RACE_TIME + 15) * 60) {
    sim.step(input(sim), second?.(sim))
    observe?.(sim)
  }
  assert.ok(sim.result, 'Every mode must terminate even for an idle player')
  for (const p of sim.players) {
    assert.ok([p.x,p.s,p.y,p.vx,p.vs,p.vy].every(Number.isFinite))
    assert.ok(p.rank > 0 && p.rank <= sim.count)
  }
  assert.equal(new Set(sim.players.map(p => p.rank)).size, sim.count)
  return sim.result
}

test('All three courses have stable geometry, clear starts and valid object references', () => {
  for (const stage of [0,1,2]) {
    const sim = new Sim({stage}), m = sim.map
    assert.equal(sim.count, [12,8,4][stage])
    assert.equal(sim.quota, [8,4,1][stage])
    assert.equal(m.length, m.finish)
    assert.equal(sim.limit, stage === 2 ? ARENA_TIME : RACE_TIME)
    assert.ok(m.coins.length && m.hazards.length)
    assert.equal(sim.floorAt(100, 0), -4)
    for (const p of sim.players) {
      assert.equal(sim.floorAt(p.x, p.s), p.y)
      for (const b of sim.players) if (b !== p) assert.ok(Math.hypot(p.x-b.x, p.s-b.s) > 1.12)
    }
    if (stage !== 2) {
      assert.ok(m.finish > 300 && m.finish < m.platforms.at(-1).to)
      for (const c of m.checkpoints) assert.equal(sim.floorAt(c.x,c.s), c.y)
      for (const pad of m.pads) {
        assert.equal(pad.y, m.platforms[pad.pid].y)
        close(sim.floorAt(pad.x,pad.s), pad.y+.16)
      }
      for (const c of m.coins) assert.ok(sim.floorAt(c.x,c.s) > -4)
    }
    const objects = [...m.platforms, ...m.hazards, ...m.coins]
    for (const second of [1,2.75,5,15,17,31.75,35]) updateMap(m,second)
    assert.ok(objects.every((v,i) => v === [...m.platforms,...m.hazards,...m.coins][i]))
    assert.ok(objects.every(v => [v.x,v.y,v.s].every(Number.isFinite)))
  }
})

test('Movement is normalized, analogue, and stops promptly on release', () => {
  const a = new Sim({mode:'time'}), b = new Sim({mode:'time'}), c = new Sim({mode:'time'})
  for (let n=0;n<21;n++) {
    a.step({s:1})
    b.step({s:1,x:1})
    c.step({s:.45})
  }
  const p = a.players[0], q = b.players[0]
  close(Math.hypot(q.vx,q.vs), p.vs)
  close(q.vx,q.vs)
  close(c.players[0].vs, p.vs*.45)
  for (let n=0;n<10;n++) a.step()
  assert.equal(p.vs,0)
})

test('Double jump is limited, landing restores jumps and a late edge press still works', () => {
  const sim = new Sim({mode:'time'}), p = sim.players[0]
  sim.step({jump:true})
  assert.ok(has(sim,'jump') && !p.grounded && p.jumps === 1)
  for (let n=0;n<21;n++) sim.step()
  assert.ok(p.y > 1.65)
  sim.step({jump:true})
  assert.ok(has(sim,'double') && p.jumps === 2)
  sim.step({jump:true})
  assert.equal(p.jumpsMade, 2)
  for (let n=0;n<60;n++) sim.step()
  assert.ok(p.grounded && p.y === 0 && p.jumps === 0)
  Object.assign(p, {s:-7.99,vs:-8})
  for (let n=0;n<4;n++) sim.step({s:-1})
  assert.equal(p.grounded,false)
  sim.step({jump:true})
  assert.ok(has(sim,'jump') && p.jumps === 1)
})

test('Dash observes cooldown and can knock a second player away', () => {
  const sim = new Sim({mode:'duo'}), [p,q] = sim.players
  sim.step({x:1,dash:true})
  assert.ok(has(sim,'dash') && p.vx > 16)
  close(p.dash,DASH_DURATION)
  close(p.cooldown,DASH_COOLDOWN)
  for (let n=0;n<20;n++) sim.step({dash:true})
  assert.ok(!p.dash && p.bumps === 1 && q.hits === 1 && q.invuln > 0)
  while (sim.frame < DASH_COOLDOWN/STEP) sim.step({dash:true})
  assert.equal(p.dashes,1)
  sim.step({dash:true})
  assert.equal(p.dashes,2)
})

test('A moving platform carries a standing player and the stars attached to it', () => {
  const sim = new Sim({stage:1,mode:'time'}), p = sim.players[0]
  const floor = sim.map.platforms.find(f => f.moving)
  const star = sim.map.coins.find(c => c.pid === floor.id)
  const startX = floor.x
  Object.assign(p,{platform:floor.id,x:floor.x,y:floor.y,s:floor.s})
  for (let n=0;n<150;n++) {
    sim.step()
    close(p.x,floor.x)
    close(star.x,floor.x+star.dx)
    assert.ok(p.grounded)
  }
  assert.ok(Math.abs(startX-p.x) > .3)
})

test('A missed gap gives a run-up, then a rescue bubble after a second miss', () => {
  const sim = new Sim({mode:'time',stage:1})
  let falls = 0, rescues = 0, assisted = false
  while (!assisted && sim.time < 20) {
    sim.step({s:1})
    for (const e of sim.events) {
      if (e.type === 'fall') falls++
      if (e.type === 'respawn') {
        rescues++
        assisted = e.assist
        assert.ok(sim.floorAt(e.x,e.s) > -4)
      }
    }
  }
  assert.equal(falls,2)
  assert.equal(rescues,2)
  assert.ok(assisted && sim.players[0].s >= 84)
})

test('The low bar can be timed, jumped or dashed through, but a post remains solid', () => {
  const scenario = (action, height = 0, distance = 3.5) => {
    const sim = new Sim({mode:'time'})
    const p = sim.players[0], bar = sim.map.hazards.find(h => h.type === 'bar')
    const angle = bar.phase + bar.speed * STEP
    Object.assign(p, {
      s:bar.s + Math.sin(angle)*distance, x:bar.x + Math.cos(angle)*distance,
      y:bar.y + height, grounded:!height, platform:1
    })
    sim.step(action)
    return p
  }
  assert.equal(scenario({}).hits,1)
  assert.equal(scenario({},1.38).hits,0)
  assert.equal(scenario({dash:true}).hits,0)
  assert.equal(scenario({dash:true},0,0).hits,1)
})

test('An unattended race ends when all qualification slots are taken', () => {
  for (const stage of [0,1]) {
    const sim = new Sim({stage})
    const result = run(sim, () => ({}))
    assert.equal(result.won,false)
    assert.equal(sim.finished,sim.quota)
    assert.ok(sim.time < sim.limit && sim.players[0].out)
    const frame = sim.frame
    sim.step({s:1})
    assert.equal(sim.frame,frame)
    assert.equal(sim.events.length,0)
  }
})

test('Time trial supports a full timeout and independent courses', () => {
  const sim = new Sim({mode:'time'})
  assert.deepEqual(run(sim, () => ({})), {won:false,rank:1,time:RACE_TIME})
  assert.equal(sim.frame,RACE_TIME*60)
  const a = makeMap(0), b = makeMap(0)
  a.coins[0].active = false
  assert.ok(b.coins[0].active)
})

test('A cup can be won with real inputs, pickups, boosts, launch pads and all checkpoints', () => {
  const events = new Set()
  for (const [stage,seed] of [[0,112],[1,213],[2,31]]) {
    const sim = new Sim({stage,seed})
    const result = run(sim,ai,undefined,sim => {
      for (const e of sim.events) {
        if (e.id <= 0) events.add(e.type)
        assert.ok([e.x,e.s,e.y].every(Number.isFinite))
      }
    })
    const p = sim.players[0]
    assert.ok(result.won && result.rank === 1)
    assert.ok(p.coins > 0 && p.jumpsMade > 0 && p.dashes > 0)
    if (stage === 2) assert.ok(p.lives > 0)
    else assert.equal(p.checkpoint,sim.map.checkpoints.length)
  }
  for (const type of ['checkpoint','finish','boost','bounce','danger','double','dash','coin','hit']) {
    assert.ok(events.has(type), 'No '+type+' event observed')
  }
})

test('Local two-player races support two finishers, grace time and photo finishes', () => {
  const sim = new Sim({mode:'duo',stage:1,names:['甲','乙'],skins:[5,7]})
  assert.deepEqual(sim.players.map(p=>p.name),['甲','乙'])
  assert.deepEqual(sim.players.map(p=>p.skin),[5,7])
  run(sim,ai,sim => sim.botInput(sim.players[1]))
  assert.ok(sim.finished === 2 && sim.players.every(p => p.human && p.time > 0))
  const wait = new Sim({mode:'duo'})
  run(wait,() => ({}),sim => sim.botInput(sim.players[1]))
  assert.equal(wait.result.won,false)
  assert.equal(wait.players[0].out,true)
  close(wait.time,wait.players[1].time + 15)
  const photo = new Sim({mode:'duo'}), end = photo.map.platforms.at(-1)
  for (const p of photo.players) Object.assign(p,{
    platform:end.id,y:end.y,s:photo.map.finish-(p.id ? .025 : .08),vs:8.5
  })
  photo.step({s:1},{s:1})
  assert.equal(photo.finished,2)
  assert.equal(photo.order[0].id,1)
})

test('Arena shrinks continuously, announces waves and eliminates an unattended player', () => {
  const map = makeMap(2), wave = map.hazards.find(h=>h.type==='wave')
  let radius = map.radius, warnings = 0, active = 0, warned = false
  for (let n=0; n <= ARENA_TIME*60; n++) {
    const wasActive = wave.active
    updateMap(map,n*STEP)
    assert.ok(map.radius <= radius && map.radius === map.platforms[0].r)
    radius = map.radius
    if (wave.warning && !warned) { warnings++; warned = true }
    if (wave.active && !wasActive) { assert.ok(warned); active++; warned = false }
  }
  assert.ok(radius < 7 && warnings >= 5 && warnings === active)
  const sim = new Sim({mode:'arena',seed:3})
  assert.equal(run(sim,()=>({})).won,false)
  assert.equal(sim.players[0].lives,0)
  assert.equal(sim.players[0].falls,3)
})

test('Repeated input queries cannot change a seeded race or subsequent replay', () => {
  for (const stage of [0,1,2]) {
    const a = new Sim({stage,seed:536}), b = new Sim({stage,seed:536})
    while (!a.result && a.frame < RACE_TIME*60) {
      for (const q of b.players) b.botInput(q)
      const command = ai(a)
      a.step(command)
      b.step(command)
      if (a.frame%60===0) assert.deepEqual(a.players,b.players)
    }
    assert.ok(a.result)
    assert.deepEqual(a.result,b.result)
    assert.deepEqual(a.players,b.players)
  }
})

test('Challenge-link codec and replay verification', async () => {
  await import('./replay-test.mjs')
})

