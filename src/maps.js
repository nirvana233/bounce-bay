/**
 * Bounce Bay's three original courses. Distances are in metres, with +s down
 * the track and y at the TOP of a platform. The renderer sees these same
 * objects (including moving platforms and hazards) for the entire round.
 */
const TAU = Math.PI * 2
export const ARENA_TIME = 35
export const RACE_TIME = 120
export const NAMES = ['晴浪冲刺', '晚霞飞跃', '极光星环']

/** A single description of the path for physics, visuals and the AI. */
function builder(stage) {
  const map = {
    stage, name: NAMES[stage], start: 0, length: 0, finish: 0, radius: 0,
    platforms: [], sections: [], checkpoints: [], hazards: [], pads: [], coins: []
  }
  function add(type, from, to, x, w, y, rail = false, motion = null) {
    let section = map.sections[map.sections.length - 1]
    if (!section || section.from !== from) {
      section = { from, to, options: [] }
      map.sections.push(section)
    }
    const p = {
      id: map.platforms.length, section: map.sections.length - 1,
      type, x, s: (from + to) / 2, w, d: to - from, y, rail,
      r: type === 'disc' ? w / 2 : 0, from, to,
      baseX: x, moving: !!motion, motion, vx: 0
    }
    section.options.push(p)
    map.platforms.push(p)
    return p
  }
  function deck(from, to, x, w, y, rail) {
    return add('deck', from, to, x, w, y, !!rail)
  }
  // Motion is [lateral amplitude, angular frequency, phase], in radians.
  function disc(from, to, x, y, motion) {
    return add('disc', from, to, x, to - from, y, false, motion)
  }
  function checkpoint(p, s) {
    map.checkpoints.push({ x:p.x, y:p.y, s, w:p.w, pid:p.id })
  }
  function finish(s) { map.length = map.finish = s }
  function pad(type, p, x, s, w, d) {
    map.pads.push({ type, x, s, y:p.y, w, d, pid:p.id })
  }
  function boost(p, x, s, w = 3.2, d = 4.2) { pad('boost', p, x, s, w, d) }
  function spring(p, x, s, w, d = 2.6) { pad('spring', p, x, s, w, d) }
  function coins(p, x, ...ss) {
    for (const s of ss) {
      map.coins.push({
        x, y:p.y + 1.02, s, active:true, pid:p.id, dx:x - p.baseX,
        moving:p.moving, respawn:0
      })
    }
  }
  function bar(p, x, s, arm, speed, phase = 0) {
    map.hazards.push({
      type:'bar', x, s, y:p.y, r:.23, h:.67, arm, speed, phase, a:phase
    })
  }
  function bumper(p, x, s, r = 1, motion = null, h = 1.85) {
    map.hazards.push({
      type:'bumper', x, s, y:p.y, h, r, moving:!!motion, baseX:x, motion, vx:0
    })
  }
  function swing(p, x, s, amplitude, speed, phase = 0) {
    const r = 1.37
    map.hazards.push({
      type:'swing', x, s, y:p.y, r, h:r, cx:x, cy:p.y + 9.7,
      amplitude, speed, phase, vx:0, moving:true
    })
  }
  return { map, deck, disc, checkpoint, finish, boost, spring, coins, bar, bumper, swing }
}

function summer(b) {
  const { deck, disc, checkpoint, finish, boost, spring, coins, bar, bumper, swing } = b

  // A wide protected runway teaches steering and introduces the first launch.
  let p = deck(-8, 55, 0, 16, 0, true)
  boost(p, 0, 11, 4.3)
  boost(p, -5.35, 28)
  boost(p, 5.35, 28)
  bumper(p, -3.35, 21, 1.04)
  bumper(p, 3.35, 21, 1.04)
  bumper(p, 0, 34, 1.12, [2.7, 1.42, .8])
  bumper(p, -5.8, 41, 1.02)
  bumper(p, 5.8, 41, 1.02)
  spring(p, 0, 52.8, 15.7)
  coins(p, 0, 7, 14, 19, 24, 43, 47, 51)
  coins(p, -5.35, 26, 31, 36)
  coins(p, 5.35, 26, 31, 36)

  // A rotating candy bar and a hanging beach ball. Two side runways let a
  // cautious newcomer pass without precision timing.
  p = deck(59, 108, 1, 15.5, 1, true)
  checkpoint(p, 65)
  boost(p, -4.7, 69, 2.85)
  boost(p, 6.7, 69, 2.85)
  bar(p, 1, 78, 5.35, 1.27, 1.2)
  swing(p, 1, 93, 5.55, 1.09, .38)
  spring(p, -3.4, 105.8, 6.2)
  coins(p, -4.7, 66, 72, 78, 84)
  coins(p, 6.7, 66, 72, 78, 84)
  coins(p, -2.9, 99, 104)
  coins(p, 2.8, 99, 104)

  // Split at two different elevations. Launch onto a fast upper lane or
  // take the more generous lower deck. Both flow back to the same checkpoint.
  p = deck(111, 147, -4.35, 7.25, 2.45)
  boost(p, -4.35, 119, 4.9)
  boost(p, -4.35, 134, 4.9)
  coins(p, -4.35, 118, 122, 126, 130, 134, 138, 142)
  p = deck(111, 147, 3.82, 8.45, .45)
  bar(p, 3.82, 127, 3.12, -1.55)
  coins(p, 1.05, 117, 121, 126, 131, 136, 141)

  p = deck(149, 201, -1, 16.5, .5)
  checkpoint(p, 155)
  bar(p, -3.45, 166, 5.05, 1.23, -.5)
  bar(p, 2.25, 181, 4.45, -1.44, 1)
  boost(p, 3.9, 163, 3.8)
  boost(p, -5.6, 178, 3.8)
  spring(p, .65, 198.8, 12.5)
  coins(p, 3.9, 158, 162, 166, 170)
  coins(p, -5.6, 174, 178, 182, 186)
  coins(p, .6, 190, 194, 198)

  // Stepping stones, followed by the last slalom.
  p = disc(206, 220, 1.55, 1.65)
  spring(p, 1.55, 217.35, 8, 2)
  coins(p, 1.55, 211, 215)
  p = disc(223, 237, -1.35, 2)
  coins(p, -1.35, 228, 232)

  p = deck(239, 285, -.4, 16, .55, true)
  checkpoint(p, 245)
  swing(p, -.4, 255, 6.1, 1.28, -1.2)
  bumper(p, -4.35, 266, 1.2)
  bumper(p, 3.55, 266, 1.2)
  bumper(p, -.4, 274, 1.23, [3, 1.53, 1.3])
  spring(p, -.4, 282.8, 7.75)
  coins(p, -3.5, 248, 252)
  coins(p, 2.7, 248, 252)
  coins(p, -.4, 261, 265, 269, 279)

  p = deck(289, 342, 0, 16, .25, true)
  checkpoint(p, 295)
  bar(p, 0, 304, 5.65, -1.42, .6)
  boost(p, -4.6, 313, 4.1)
  boost(p, 4.6, 313, 4.1)
  bumper(p, 0, 320, 1.25, [2.7, 1.71, 0])
  coins(p, -4.6, 308, 312, 316, 320, 324, 328)
  coins(p, 4.6, 308, 312, 316, 320, 324, 328)
  finish(331)
}

function sunset(b) {
  const { deck, disc, checkpoint, finish, boost, spring, coins, bar, bumper, swing } = b

  let p = deck(-8, 48, 0, 16, 0, true)
  boost(p, 0, 11, 4.4)
  bumper(p, -3.5, 23, 1.25, [2.2, 1.41, 0], 2.15)
  bumper(p, 3.5, 23, 1.25, [2.2, 1.41, Math.PI], 2.15)
  swing(p, 0, 35, 6, 1.2, -.55)
  spring(p, -.95, 45.8, 13.5)
  coins(p, 0, 7, 14, 18, 23, 28)
  coins(p, -2.55, 39, 43)
  coins(p, 2.55, 39, 43)

  p = deck(52, 81, -1.7, 13, 1.35)
  checkpoint(p, 57)
  bumper(p, -1.6, 65, 1.25, [3.9, 1.25, 2], 2)
  boost(p, -3.9, 73)
  coins(p, -3.9, 70, 74, 78)
  coins(p, 1.8, 70, 74, 78)

  // Drift in opposite phases, carrying both riders and collectible stars.
  p = disc(84, 96, 0, 1.75, [2.55, 1.04, .55])
  coins(p, 0, 88, 92)
  p = disc(98.5, 110.5, 2, 2.15, [3.2, 1.17, 3.25])
  coins(p, 2, 102.5, 106.5)

  p = deck(113.5, 158, 2, 16, .95, true)
  checkpoint(p, 119)
  bar(p, 2, 132, 5.5, 1.48, .9)
  swing(p, 2, 145, 6.3, 1.35, 1.4)
  spring(p, -3.3, 155.8, 4.9)
  coins(p, -3.45, 123, 127, 131, 135)
  coins(p, 7.45, 123, 127, 131, 135)
  coins(p, -3.3, 150, 154)
  coins(p, 4.4, 150, 154)

  p = deck(161.5, 195, -4.4, 6.8, 2.8)
  boost(p, -4.4, 170, 4.4)
  bumper(p, -4.4, 183, 1, [1.85, 1.64, -.6], 1.5)
  coins(p, -4.4, 167, 171, 175, 179, 188, 192)
  p = deck(161.5, 195, 4.45, 8.1, .45)
  bar(p, 4.45, 178, 3.1, -1.63, 1.5)
  coins(p, 1.85, 167, 171, 175, 179, 183, 187, 191)

  p = deck(197.5, 232, .3, 15.5, .25, true)
  checkpoint(p, 204)
  bar(p, .3, 218, 5.8, -1.67, .4)
  spring(p, -.65, 229.8, 12.4)
  coins(p, -4.8, 208, 212, 216, 220, 224)
  coins(p, 5.4, 208, 212, 216, 220, 224)

  p = disc(237, 250, -2, 1.75, [1.8, .88, 0])
  coins(p, -2, 242, 246)
  p = disc(252, 264, 1.75, 2.15, [2.9, 1.18, 1.8])
  coins(p, 1.75, 256, 260)
  p = disc(266.5, 278.5, -1.6, 2.65, [1.15, 1.6, 0])
  coins(p, -1.6, 270.5, 274.5)

  p = deck(281, 349, 0, 16, .35, true)
  checkpoint(p, 287)
  swing(p, 0, 299, 6.45, 1.28)
  bar(p, 0, 312, 5.75, 1.62, -.45)
  boost(p, -5.5, 318, 3.6)
  boost(p, 5.5, 318, 3.6)
  bumper(p, 0, 327, 1.26, [3.45, 1.84, .38], 2.2)
  coins(p, -5.5, 307, 311, 315, 319, 323, 327, 331, 335)
  coins(p, 5.5, 307, 311, 315, 319, 323, 327, 331, 335)
  finish(337)
}

function aurora({map, disc, bar}) {
  map.radius = 11.25
  const p = disc(-map.radius, map.radius, 0, 0)
  bar(p, 0, 0, 10.6, .66, 0)
  map.hazards.push({
    type:'wave', x:0, s:0, y:0, h:.32, r:0, speed:0, warning:false, active:false
  })
  // Alternating inner and outer lanes keep more than one route viable.
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU + .26
    const q = i % 2 ? .47 : .78
    map.coins.push({
      x:0, y:1.05, s:0, active:true, respawn:0, moving:true,
      ax:q * Math.cos(a), as:q * Math.sin(a)
    })
  }
}

export function makeMap(stage = 0) {
  const b = builder(stage)
  ;[summer, sunset, aurora][stage](b)
  updateMap(b.map, 0)
  return b.map
}

export function lateralAt(obj, time) {
  if (!obj.motion) return obj.x
  const [amp, omega, phase] = obj.motion
  return obj.baseX + amp * Math.sin(omega * time + phase)
}

function moveSide(obj, time) {
  const [amp, omega, phase] = obj.motion
  const a = omega * time + phase
  obj.x = obj.baseX + amp * Math.sin(a)
  obj.vx = amp * omega * Math.cos(a)
}

const pulses = [6, 12, 18, 23.5, 28.5, 33]
function updateArena(map, t) {
  const p = map.platforms[0]
  const fraction = Math.min(1, Math.max(0, (t - 2) / (ARENA_TIME - 2)))
  p.r = map.radius = 11.25 - 5.15 * fraction
  p.w = p.d = p.r * 2
  p.to = p.r
  p.from = -p.r
  const [beam, wave] = map.hazards
  beam.arm = p.r - .65
  beam.speed = .66 + .032 * t
  beam.a = .66 * t + .016 * t * t
  let i = 0
  while (i + 1 < pulses.length && t >= pulses[i + 1] - 1) i++
  const since = t - pulses[i]
  wave.speed = 5.1 + i * .26
  wave.warning = since >= -1 && since < 0
  wave.r = .74 + Math.max(0, since) * wave.speed
  wave.active = since >= 0 && wave.r <= p.r + .6
  for (const c of map.coins) {
    c.x = c.ax * p.r
    c.s = c.as * p.r
    if (!c.active && t >= c.respawn) c.active = true
  }
}

export function updateMap(map, seconds) {
  if (map.stage === 2) return updateArena(map, seconds)
  for (const p of map.platforms) if (p.moving) moveSide(p, seconds)
  for (const c of map.coins) if (c.moving) c.x = map.platforms[c.pid].x + c.dx
  for (const h of map.hazards) {
    if (h.type === 'bar') {
      h.a = h.phase + seconds * h.speed
    } else if (h.type === 'swing') {
      const a = seconds * h.speed + h.phase
      const dx = h.amplitude * Math.sin(a)
      const cable = h.cy - h.y - h.r + .08
      h.x = h.cx + dx
      h.h = h.cy - h.y - Math.sqrt(cable * cable - dx * dx)
      h.vx = h.amplitude * h.speed * Math.cos(a)
    } else if (h.moving) {
      moveSide(h, seconds)
    }
  }
}
