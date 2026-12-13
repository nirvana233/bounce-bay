import { ARENA_TIME, RACE_TIME, makeMap, updateMap, lateralAt } from './maps.js'

export const STEP = 1 / 60
export const DASH_DURATION = .32
export const DASH_COOLDOWN = 3

const SPEED = 8.65
const RADIUS = .55
const GRAVITY = 25.5
const FALL = -3.46
const stand = Object.freeze({ x:0, s:0, jump:false, dash:false })
const namesAI = ['蜜桃汽水','海盐卷','小麦芽','柠檬茶','酥酥','云朵糖','西瓜冰','小泡芙','椰奶冻','啵啵','橘子酱']
const clamp = (v, a, b) => Math.max(a, Math.min(v, b))
const sq = n => n * n
const tick = value => value > STEP + 1e-8 ? value - STEP : 0
// Indexed randomness: querying botInput or reading a replay never consumes RNG.
function sample(seed, slot, index) {
  let n = seed ^ Math.imul(slot + 1, 0x45d9f3b) ^ Math.imul(index + 73, 0x27d4eb2d)
  n = Math.imul(n ^ (n >>> 16), 0x7feb352d)
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b)
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296
}

function inside(p, x, s, margin = 0) {
  return p.type === 'disc'
    ? sq(x - p.x) + sq(s - p.s) <= sq(p.r + margin)
    : Math.abs(x - p.x) <= p.w / 2 + margin && Math.abs(s - p.s) <= p.d / 2 + margin
}
function onPad(p, pad) {
  return Math.abs(p.s - pad.s) <= pad.d / 2 + .09 && Math.abs(p.x - pad.x) <= pad.w / 2 + .09
}

function makePlayer(sim, id, skin, name) {
  const human = id === 0 || sim.mode === 'duo'
  const seed = sim.seed
  let x = 0, s = 0
  if (sim.stage === 2) {
    x = id % 2 ? 3.95 : -3.95
    s = id < 2 ? -3.95 : 3.95
  } else if (sim.mode === 'duo') {
    x = id ? 2.25 : -2.25
  } else if (sim.count > 1) {
    const slots = [
      [0, -2.15], [-4.35,0], [1.45,0], [-1.45,0], [4.35,0],
      [-2.8,2.15], [2.8,2.15], [0,2.15], [-5.6,2.15], [5.6,2.15],
      [-3.15,-2.15], [3.15,-2.15]
    ]
    ;[x,s] = slots[id]
  }
  const grade = human ? 1 : clamp((sim.count - id - .5) / (sim.count - 1) + (sample(seed,id,1) - .5) * .16, .05, .97)
  const cruise = human ? 1 : sim.stage === 0 ? .65 + .34 * grade :
    sim.stage === 1 ? .72 + .28 * grade : .742 + .241 * grade
  const lane = x === 0 ? (sample(seed,id,2) < .5 ? -.46 : .46) : x / 7
  return {
    id, skin, name, human, x, s, y:0,
    vx:0, vy:0, vs:0, grounded:true, jumps:0,
    dash:0, cooldown:0, stun:0, invuln:0, boost:0, rescue:0,
    lives:3, coins:0, rank:id + 1, time:0, previousS:s, crossing:0, out:false, finished:false, checkpoint:0,
    jumpsMade:0, falls:0, bumps:0, hits:0, dashes:0,
    platform:0, coyote:0, buffered:0, pad:-1,
    aimX:0, aimS:1, dashX:0, dashS:1,
    safe:{ pid:0, dx:x, s }, retryPid:-1, assist:false,
    best:s, lastHit:-1, lastHitTime:-10, steerX:0, steerS:0,
    decision: human ? 1 : 11 + Math.round(13 * (1-grade)),
    grade, lane, cruise, reaction:human ? 0 : .1 + sample(seed,id,3) * .46 + (1-grade) * .25
  }
}

/**
 * Pure 60 Hz simulation. No DOM, render-time clock or Math.random dependencies.
 * Inputs are in world axes, x right and s forward. jump/dash are pressed edges.
 * The same player controller is used by a human, a recording and each rival.
 */
export class Sim {
  constructor({ stage=0, mode='cup', seed=1, skins=[0], names=['玩家'], count } = {}) {
    this.mode = mode
    this.seed = seed | 0
    this.stage = mode === 'arena' ? 2 : clamp(stage | 0, 0, 2)
    this.map = makeMap(this.stage)
    this.limit = this.stage === 2 ? ARENA_TIME : RACE_TIME
    this.count = mode === 'duo' ? 2 : mode === 'time' ? 1 :
      clamp(count ?? [12, 8, 4][this.stage], 1, this.stage === 2 ? 4 : 12)
    this.quota = mode === 'duo' || mode === 'time' ? 1 : Math.min(this.count, [8,4,1][this.stage])
    this.time = this.frame = this.finished = 0
    this.result = null
    this.events = []
    this.players = []
    for (let id = 0; id < this.count; id++) {
      const name = names[id] ?? (mode === 'duo' ? '玩家二' : namesAI[(id - 1 + Math.abs(this.seed)) % namesAI.length] ?? '玩家')
      const skin = skins[id] ?? ((id + (skins[0] || 0)) % 8)
      this.players.push(makePlayer(this, id, skin, name))
    }
    this.order = this.players.slice()
    this._rank()
  }

  floorAt(x, s, y = Infinity) {
    let floor = -4
    for (const p of this.map.platforms) {
      if (p.y > floor && p.y <= y + .08 && inside(p, x, s)) floor = p.y
    }
    for (const pad of this.map.pads) {
      if (pad.y === floor && Math.abs(s-pad.s) <= pad.d/2 && Math.abs(x-pad.x) <= pad.w/2) return floor + .16
    }
    return floor
  }

  botInput(p) {
    if (p.out || p.finished || p.rescue > 0 || this.time < p.reaction) return stand
    // Arena rivals reconsider their route at different intervals instead of
    // reacting within a single frame to every new threat and collectible.
    if (this.stage === 2 && !p.human && (this.frame + p.id) % p.decision) {
      return {x:p.steerX, s:p.steerS, jump:false, dash:false}
    }
    return this.stage === 2 ? arenaBot(this,p) : raceBot(this,p)
  }

  _emit(type, p, data) {
    this.events.push({type, id:p?.id ?? -1, x:p?.x ?? 0, y:p?.y ?? 0, s:p?.s ?? 0, ...data})
  }

  step(input = stand, second = stand) {
    this.events.length = 0
    if (this.result) return
    this.time = ++this.frame * STEP
    const wave = this.stage === 2 ? this.map.hazards[1] : null
    const wasWarning = wave?.warning
    updateMap(this.map, this.time)
    if (wave?.warning && !wasWarning) this._emit('danger')

    // Decide controls before collisions so all contestants see the same frame.
    for (const p of this.players) {
      if (p.finished || p.out) continue
      if (p.rescue > 0) {
        p.rescue = tick(p.rescue)
        if (!p.rescue) this._respawn(p)
        continue
      }
      const cmd = p.id === 0 ? input : p.human ? second : this.botInput(p)
      this._move(p, cmd || stand)
    }
    this._contacts()
    for (const p of this.players) {
      if (p.out || p.finished || p.rescue > 0) continue
      this._obstacles(p)
      this._rails(p)
      if (p.y < FALL) {
        this._fall(p)
        continue
      }
      this._coins(p)
      if (this.stage !== 2) this._progress(p)
    }
    this._rank()
    this._result()
  }

  _move(p, input) {
    p.previousS = p.s
    p.dash = tick(p.dash)
    p.cooldown = tick(p.cooldown)
    p.stun = tick(p.stun)
    p.invuln = tick(p.invuln)
    p.boost = tick(p.boost)
    p.buffered = tick(p.buffered)
    p.coyote = tick(p.coyote)
    if (p.grounded) {
      const floor = this.map.platforms[p.platform]
      if (floor?.moving) p.x += floor.x - lateralAt(floor, this.time - STEP)
    }

    let x = +input.x || 0, s = +input.s || 0
    p.steerX = x
    p.steerS = s
    const magnitude = Math.hypot(x,s)
    if (magnitude > 1) { x /= magnitude; s /= magnitude }
    if (magnitude < .04) x = s = 0
    if (!p.stun && (x || s)) {
      const norm = Math.hypot(x,s)
      p.aimX = x / norm
      p.aimS = s / norm
    }
    if (input.jump) p.buffered = .116
    if (!p.stun && p.buffered && p.jumps < 2) {
      const first = p.grounded || p.coyote > 0
      p.jumps = first ? 1 : 2
      p.vy = first ? 9.85 : Math.max(9.3, p.vy)
      p.buffered = p.coyote = 0
      p.grounded = false
      p.jumpsMade++
      this._emit(first ? 'jump' : 'double', p)
    }
    if (!p.stun && input.dash && !p.cooldown) {
      p.dash = DASH_DURATION
      p.cooldown = DASH_COOLDOWN
      p.dashX = p.aimX
      p.dashS = p.aimS
      if (!p.grounded) p.vy = Math.max(p.vy, 0)
      p.dashes++
      this._emit('dash', p)
    }
    if (p.dash) {
      if (x || s) {
        const dx = p.dashX * .944 + p.aimX * .056
        const ds = p.dashS * .944 + p.aimS * .056
        const len = Math.hypot(dx,ds)
        p.dashX = dx / len
        p.dashS = ds / len
      }
      const speed = p.boost > .15 ? 19.4 : 17.25
      p.vx = p.dashX * speed
      p.vs = p.dashS * speed
    } else if (!p.stun) {
      const speed = SPEED * p.cruise + 4.4 * Math.min(1, p.boost * 3.6)
      const accel = p.grounded ? (x || s ? 52 : 66) : 31
      const dx = x * speed - p.vx
      const ds = s * speed - p.vs
      const a = Math.min(1, accel * STEP / (Math.hypot(dx, ds) || 1))
      p.vx += dx * a
      p.vs += ds * a
    } else {
      p.vs *= .985
      p.vx *= .985
    }

    const oldY = p.y
    const grounded = p.grounded
    p.x += p.vx * STEP
    p.s += p.vs * STEP
    p.vy -= GRAVITY * (p.dash && p.vy < 1.5 ? .44 : p.vy < 0 ? 1.11 : 1) * STEP
    p.y += p.vy * STEP
    p.grounded = false

    // One-way platforms: allow ascent through the edge, snap on the way down.
    // The foot allowance and coyote time make touch jumps forgiving.
    if (p.vy <= 0) {
      let floor = null
      for (const pad of this.map.platforms) {
        if (pad.y > oldY + .13 || p.y > pad.y || (floor && pad.y <= floor.y)) continue
        if (inside(pad, p.x, p.s, .19)) floor = pad
      }
      if (floor) {
        if (!grounded && p.vy < -6) this._emit('land',p,{y:floor.y, force:-p.vy})
        p.y = floor.y
        p.vy = p.jumps = 0
        p.grounded = true
        p.platform = floor.id
        p.coyote = .115
      } else if (grounded) {
        p.coyote = .115
      }
    }
    if (p.grounded && this.stage !== 2) this._pads(p)
  }

  _pads(p) {
    const pads = this.map.pads
    for (let i=0; i<pads.length; i++) {
      const pad = pads[i]
      if (pad.pid !== p.platform || !onPad(p,pad)) continue
      if (p.pad === i) return
      p.pad = i
      if (pad.type === 'spring') {
        p.vy = 14.5
        p.vs = Math.max(12.1, p.vs)
        p.grounded = false
        p.jumps = 1
        p.coyote = p.stun = 0
        p.boost = Math.max(p.boost, .94)
        this._emit('bounce',p)
      } else {
        p.vs = Math.max(12.5, p.vs)
        p.boost = 1.35
        this._emit('boost',p)
      }
      return
    }
    p.pad = -1
  }

  _rails(p) {
    if (this.stage === 2) return
    for (const floor of this.map.platforms) {
      if (!floor.rail || p.s < floor.from || p.s > floor.to ||
         p.y < floor.y - .14 || p.y > floor.y + .75) continue
      const limit = floor.w / 2 - RADIUS
      const dx = p.x - floor.x
      if (Math.abs(dx) > limit && Math.abs(dx) < limit + 1.25) {
        p.x = floor.x + Math.sign(dx) * limit
        if (p.vx * dx > 0) p.vx *= -.36
      }
    }
  }

  _hit(p, vx, vs, vy, cause, attacker = null) {
    p.stun = this.stage === 2 ? .26 : .255
    p.invuln = this.stage === 2 ? .98 : 1.08
    p.boost = p.dash = p.coyote = 0
    p.vx = vx
    p.vs = vs
    p.vy = vy
    p.grounded = false
    p.jumps = 1
    p.hits++
    if (attacker) {
      p.lastHit = attacker.id
      p.lastHitTime = this.time
      attacker.bumps++
    }
    this._emit('hit', p, { cause, by:attacker?.id ?? -1 })
  }

  _contacts() {
    for (let i=0; i<this.count; i++) {
      const a = this.players[i]
      if (a.out || a.finished || a.rescue) continue
      for (let j=i+1; j<this.count; j++) {
        const b = this.players[j]
        if (b.out || b.finished || b.rescue || Math.abs(a.y - b.y) > 1.34) continue
        const dx = b.x - a.x, ds = b.s - a.s
        const d2 = dx*dx + ds*ds
        if (d2 > 1.21) continue
        const d = Math.sqrt(d2)
        const nx = d ? dx / d : 1
        const ns = d ? ds / d : 0
        const correction = (1.1 - d) * .42
        const ad = a.dash ? 0 : b.dash ? 2 : 1
        const bd = b.dash ? 0 : a.dash ? 2 : 1
        a.x -= nx * correction * ad
        a.s -= ns * correction * ad
        b.x += nx * correction * bd
        b.s += ns * correction * bd
        if (!!a.dash !== !!b.dash) {
          const attacker = a.dash ? a : b
          const victim = a.dash ? b : a
          if (!victim.invuln) {
            const push = this.stage === 2 ? 15.4 : 9.5
            const sign = a.dash ? 1 : -1
            this._hit(victim, push*(nx*sign*.72 + attacker.dashX*.28),
              push*(ns*sign*.72 + attacker.dashS*.28), 5.15, 'dash', attacker)
          }
          continue
        }
        const approach = (a.vx - b.vx)*nx + (a.vs - b.vs)*ns
        if (approach > 0 && !a.dash && !b.dash) {
          const impulse = approach * .58
          a.vx -= impulse*nx
          a.vs -= impulse*ns
          b.vx += impulse*nx
          b.vs += impulse*ns
        }
      }
    }
  }

  _obstacles(p) {
    const arena = this.stage === 2
    for (const h of this.map.hazards) {
      let dx = p.x - h.x, ds = p.s - h.s
      if (h.type === 'wave') {
        if (!h.active || p.invuln || p.dash || p.y > h.h + .16 || p.y < -.45) continue
        const d = Math.hypot(dx,ds)
        if (Math.abs(d - h.r) < .63) {
          const push = 14.8 / (d || 1)
          this._hit(p, dx * push, ds * push, 5.15, 'wave')
        }
        continue
      }
      const ly = p.y - h.y
      if (ly < -1 || Math.abs(ds) > (h.arm || h.r) + 1.6) continue
      let radius = h.r + RADIUS
      if (h.type === 'bar') {
        if (!p.dash && !p.invuln && ly < h.h + h.r - .04) {
          const c = Math.cos(h.a), s = Math.sin(h.a)
          const along = clamp(dx*c + ds*s, -h.arm, h.arm)
          if (sq(dx - c*along) + sq(ds - s*along) < radius * radius) {
            const dir = Math.sign(along * h.speed) || 1
            const push = arena ? 12.15 : 8.95
            const out = arena ? 6.1 / Math.max(1,Math.hypot(dx,ds)) : 0
            this._hit(p, -s * push * dir + dx*out, c * push * dir + ds*out, 5.05, 'bar')
          }
        }
        if (ly >= 1.3) continue
        radius = .66 + RADIUS
      } else if (h.type === 'swing') {
        const vertical = h.h - clamp(h.h, ly + .46, ly + 1.18)
        if (Math.abs(vertical) >= radius) continue
        radius = Math.sqrt(radius * radius - vertical * vertical)
      } else if (ly >= h.h - .095) continue

      // Hard obstacles still displace an invulnerable player. This prevents a
      // stunned racer from sticking inside a moving bumper or the central post.
      const dist2 = dx*dx + ds*ds
      if (dist2 >= radius*radius) continue
      const dist = Math.sqrt(dist2)
      const nx = dist ? dx / dist : 1
      const ns = dist ? ds / dist : 0
      p.x = h.x + nx * radius
      p.s = h.s + ns * radius
      if (!p.invuln) {
        const side = Math.abs(nx) < .25 ? ((p.id % 2 ? -1 : 1) * 4.8) : 0
        const push = arena ? 7.8 : 6.4
        this._hit(p, nx*push + side + (h.vx || 0)*.6, ns*push, 4.5, h.type)
      } else {
        const closing = p.vx * nx + p.vs * ns
        if (closing < 0) {
          p.vx -= closing * nx
          p.vs -= closing * ns
        }
      }
    }
  }

  _coins(p) {
    const arena = this.stage === 2
    if ((!arena && !p.human) || p.y < -.2) return
    for (const c of this.map.coins) {
      if (!c.active || Math.abs(p.s - c.s) > 1.13) continue
      if (sq(p.x - c.x) + sq(p.s - c.s) > 1.23 || Math.abs(p.y + .85 - c.y) > 1.26) continue
      p.coins++
      c.active = false
      if (arena) c.respawn = this.time + 4.65
      this._emit('coin', p, {x:c.x, y:c.y, s:c.s, coins:p.coins})
    }
  }

  _progress(p) {
    const map = this.map
    p.best = Math.max(p.best, p.s)
    const checkpoint = map.checkpoints[p.checkpoint]
    if (checkpoint && p.s >= checkpoint.s && p.y > checkpoint.y - .2 &&
      Math.abs(p.x - checkpoint.x) < checkpoint.w * .5 + .45) {
      p.checkpoint++
      p.safe = { pid:checkpoint.pid, dx:0, s:checkpoint.s }
      this._emit('checkpoint', p, {index:p.checkpoint})
    }
    // Remember the last safe run-up on this platform, not just the last arch.
    // A missed jump costs time without making a newcomer redo an entire leg.
    if (p.grounded && !p.stun) {
      const f = map.platforms[p.platform]
      const anchor = f.type === 'disc' ? f.s : clamp(p.s - 2, f.from + 2.55, f.to - 8.1)
      if (anchor > p.safe.s + 1.5 && !map.hazards.some(h => Math.abs(h.s - anchor) < 3.6)) {
        p.safe.pid = f.id
        p.safe.s = anchor
        p.safe.dx = f.type === 'disc' ? 0 : clamp(p.x - f.x, -f.w*.3, f.w*.3)
      }
    }
    if (p.s >= map.finish && p.y > -.25) {
      const last = map.platforms[map.platforms.length - 1]
      if (Math.abs(p.x - last.x) > last.w/2 + .2) return
      p.finished = true
      p.time = this.time
      // Keep the official, replayable tick but settle photo finishes using
      // the fraction of the tick at which each racer crossed the line.
      p.crossing = clamp((map.finish - p.previousS) / (p.s - p.previousS || 1), 0, 1)
      p.vx = p.vy = p.vs = p.dash = 0
      this.finished++
      this._emit('finish',p)
      if (this.mode === 'duo' && this.finished === 1) {
        this.limit = this.time + 15
      }
    }
  }

  _fall(p) {
    p.grounded = false
    p.vx = p.vy = p.vs = p.dash = p.boost = 0
    p.y = FALL
    p.pad = -1
    p.rescue = .55
    p.falls++
    if (this.stage === 2) p.lives--
    else this._retryGap(p)
    this._emit('fall',p,{lives:p.lives, by:this.time - p.lastHitTime < 1.6 ? p.lastHit : -1})
    if (p.lives <= 0) {
      p.out = true
      p.time = this.time
      p.rescue = 0
      this._emit('out',p)
    }
  }

  _retryGap(p) {
    const failed = this.map.platforms[p.safe.pid]
    const next = this.map.sections[failed.section + 1]
    if (!next || p.s < failed.to - 1.8) return
    if (p.retryPid !== failed.id) {
      p.retryPid = failed.id
      return
    }
    // After two failed attempts at one gap, let the rescue bubble reach
    // the nearest landing. Stopping twice is always slower than jumping.
    let target = next.options[0]
    for (const f of next.options) if (Math.abs(f.x-p.x)<Math.abs(target.x-p.x)) target = f
    p.safe = {pid:target.id, dx:0, s:target.type === 'disc' ? target.s : target.from + 2.7}
    p.assist = true
    p.retryPid = -1
  }

  _respawn(p) {
    if (this.stage === 2) {
      const angle = this.map.hazards[0].a + 1.8 + (p.id % 2) * Math.PI
      const r = this.map.radius * (p.id < 2 ? .4 : .61)
      p.x = Math.cos(angle) * r
      p.s = Math.sin(angle) * r
      p.y = 1.1
      p.aimX = -Math.cos(angle)
      p.aimS = -Math.sin(angle)
      p.invuln = 1.55
    } else {
      const floor = this.map.platforms[p.safe.pid]
      p.x = floor.x + p.safe.dx
      p.s = p.safe.s
      p.y = floor.y + .6
      p.platform = floor.id
      p.boost = .86
      p.invuln = 1.38
      p.aimX = 0
      p.aimS = 1
    }
    p.jumps = p.cooldown = p.stun = p.coyote = p.buffered = 0
    p.grounded = false
    this._emit('respawn', p, {assist:p.assist})
    p.assist = false
  }

  _rank() {
    if (this.stage === 2) {
      this.order.sort((a,b) =>
        b.lives - a.lives || (a.out && b.out ? b.time - a.time : 0) ||
        b.coins - a.coins || a.id - b.id)
    } else {
      this.order.sort((a,b) =>
        b.finished - a.finished ||
        (a.finished ? a.time - b.time || a.crossing - b.crossing || b.coins - a.coins : b.s - a.s) ||
        a.id - b.id)
    }
    for (let i=0; i<this.count; i++) this.order[i].rank = i + 1
  }

  _result() {
    const p = this.players[0]
    const timeout = this.time + 1e-8 >= this.limit
    let won
    if (this.stage === 2) {
      const alive = this.players.reduce((n, other) => n + !other.out, 0)
      if (!p.out && !timeout && (alive > 1 || this.count === 1)) return
      won = p.rank === 1 && !p.out
      if (!p.out) {
        p.finished = true
        p.time = this.time
        this._emit('finish', p)
      }
    } else if (this.mode === 'duo') {
      if (!timeout && this.finished < 2) return
      won = p.finished && p.rank === 1
      for (const other of this.players) if (!other.finished) {
        other.out = true
        this._emit('out',other)
      }
    } else {
      if (!p.finished && this.finished < this.quota && !timeout) return
      won = p.finished && p.rank <= this.quota
      if (!won) {
        p.out = true
        this._emit('out', p)
      }
    }
    this.result = {won, rank:p.rank, time:p.time || this.time}
  }
}

// The AI is intentionally an input generator. Rivals obey the same contacts,
// jump timing, gravity, cooldowns and recovery rules as a human.
function platformFor(sim, p, section) {
  if (section.options.length === 1) return section.options[0]
  if (p.grounded && sim.map.platforms[p.platform].section === section.options[0].section)
    return sim.map.platforms[p.platform]
  if (p.s >= section.from - 2.2) {
    let nearest = section.options[0]
    for (const f of section.options) if (Math.abs(p.x - f.x) < Math.abs(p.x - nearest.x)) nearest = f
    return nearest
  }
  return section.options[p.lane < 0 ? 0 : 1]
}

function raceBot(sim, p) {
  const map = sim.map
  const i = map.sections.findIndex(section => section.to + .05 >= p.s)
  if (i < 0) return {x:0, s:1, jump:false, dash:false}
  const floor = platformFor(sim, p, map.sections[i])
  const next = map.sections[i+1] && platformFor(sim,p,map.sections[i+1])
  const time = sim.time
  const inGap = p.s < floor.from
  const ahead = floor.to - p.s
  const end = floor.type === 'deck' ? floor.to :
    floor.s + Math.sqrt(Math.max(0, sq(floor.r) - sq(p.x - floor.x)))
  const edge = end - p.s
  const speed = Math.max(p.vs, SPEED * p.cruise)
  const anticip = clamp((floor.from + 2 - p.s) / speed, .12, .78)
  const lane = p.lane
  const look = floor.type === 'disc' ? 0 : lane * (floor.w / 2 - 1.3)
  let tx = lateralAt(floor, time + anticip) + look
  let jump = false, dash = false, launch = false
  const skill = p.grade

  // Pick a boost line when tactically close. Commit to a branch before the gap.
  let minBoost = 100
  for (const pad of map.pads) {
    if (pad.pid !== floor.id || pad.type !== 'boost') continue
    const dist = pad.s - p.s
    if (dist < -1.3 || dist > 12 || dist >= minBoost) continue
    if (Math.abs(pad.x - p.x) < 2 + 3.25*skill) {
      tx = pad.x
      minBoost = dist
    }
  }
  if (next && ahead < 12 && !inGap) {
    const nx = lateralAt(next, time + clamp((next.from + 2.6 - p.s) / speed, .2, 1.25))
    const bias = next.type === 'disc' ? 0 : lane * Math.min(3, next.w*.22)
    const bound = floor.type === 'disc' ? floor.r * .52 : floor.w / 2 - 1.22
    const nextCenter = nx + bias
    tx = clamp(nextCenter, floor.x - bound, floor.x + bound)
    for (const pad of map.pads) {
      if (pad.pid !== floor.id || pad.type !== 'spring' || pad.s < p.s - pad.d*.5) continue
      if (Math.abs(nextCenter - pad.x) < pad.w/2 + 1.8 || pad.w >= floor.w*.6) {
        tx = clamp(tx, pad.x - pad.w/2 + .7, pad.x + pad.w/2 - .7)
        launch = true
      }
    }
    if (p.grounded && !launch && edge < 1.05 + sample(sim.seed,p.id,i+50) * .9) jump = true
    if (!p.grounded && p.y > floor.y + .2 && ahead < 4.75) tx = nextCenter
  }

  // Predict where sliding obstacles will be when this racer reaches them.
  for (let index=0; index<map.hazards.length; index++) {
    const h = map.hazards[index]
    const d = h.s - p.s
    if (d < -1.2 || d > 11 || h.s < floor.from || h.s > floor.to || h.y !== floor.y) continue
    const t = Math.max(0,d) / speed
    const error = sample(sim.seed,p.id,index+30) > .52 + skill*.46
    const hx = h.type === 'swing' ? h.cx + h.amplitude * Math.sin(h.phase + h.speed*(time+t)) :
      lateralAt(h, time+t)
    const clearance = h.type === 'swing' ? 2.6 : h.type === 'bar' ? 1.89 : h.r + .99
    const low = floor.x - floor.w*.5 + 1.04
    const high = floor.x + floor.w*.5 - 1.04
    const side = hx - clearance < low ? 1 : hx + clearance > high ? -1 :
      (p.x + tx) * .5 < hx ? -1 : 1
    if (!error && Math.abs(tx - hx) < clearance && d > -.2) {
      tx = clamp(hx + side * (clearance + .36), low, high)
    }
    if (h.type === 'bar' && !error) {
      if (d > .3 && d < speed * .4 + .35 && p.grounded && !p.dash) jump = true
    } else if (h.type === 'bumper' && !error && Math.abs(hx - p.x) < clearance &&
        d > 1 && d < speed * .36 && p.grounded) jump = true
  }

  // Use the extra jump if the landing would be too early or directly below us.
  if (!p.grounded && p.vy < -.8 && p.jumps < 2 && p.y > -.3) {
    if (inGap && p.y - floor.y < 1.32 || edge < 1.75 && next && p.y - next.y < .97 ||
        floor.type === 'disc' && !inside(floor,p.x,p.s) && p.y < floor.y + .64) jump = true
  }
  if (p.coyote > 0 && !p.grounded && !p.jumps) jump = true
  const errorX = tx - p.x
  const response = p.grounded ? .38 : .46
  const steer = clamp((errorX - p.vx * .075) / (speed * response), -1, 1)
  if (!p.cooldown && !p.stun && !jump && p.grounded && p.s > 1.1 && ahead > 10 &&
      floor.type === 'deck' && Math.abs(steer) < .32 && p.boost < .24) {
    const chance = sample(sim.seed, p.id, Math.floor(p.s / 8) + 98)
    if (chance < skill * skill * .76 + .02) dash = true
  }
  return {x:steer, s:1, jump, dash}
}

function arenaBot(sim,p) {
  const {radius, coins, hazards} = sim.map
  const [bar,wave] = hazards
  const time = sim.time
  const grade = p.grade
  const centre = Math.hypot(p.x, p.s)
  let tx = 0, ts = 0, best = Infinity
  for (let i=0; i<coins.length; i++) {
    const c = coins[i]
    if (!c.active) continue
    const dist = Math.hypot(c.x - p.x, c.s - p.s)
    const noise = sample(sim.seed,p.id,i + 16*Math.floor(time/2))
    const cost = dist * (1 + noise * (1-grade) * .6)
    if (cost < best) {
      best = cost
      tx = c.x
      ts = c.s
    }
  }
  if (best === Infinity) {
    const a = time * .89 + p.id * 2.45
    tx = Math.cos(a) * radius * .44
    ts = Math.sin(a) * radius * .44
  }

  let dash = false, jump = false
  if (centre > radius - (.28 + .7*grade) || p.y < 0) {
    tx = ts = 0
    if (!p.grounded && p.y < .7 && p.jumps < 2) jump = true
  }
  const look = .21 + grade * .07
  const future = bar.a + bar.speed * look
  const fx = p.x + p.vx * look
  const fs = p.s + p.vs * look
  const toBeam = Math.abs(fx * Math.sin(future) - fs * Math.cos(future))
  const pulse = wave.active && Math.abs(Math.hypot(fx,fs) - wave.r - wave.speed * look) < 1.08
  const hazard = toBeam < 1.12 || pulse
  const ready = sample(sim.seed,p.id,Math.floor(time * .56) + 300) < (p.human ? .995 : .27 + grade*.43)
  if (hazard && ready && !p.invuln) {
    if (p.grounded || p.vy < -2.5 && p.y < 1.22 && p.jumps < 2) jump = true
  }
  const length = Math.hypot(tx - p.x, ts - p.s) || 1
  const x = (tx - p.x) / length, s = (ts - p.s) / length
  if (!p.cooldown && !p.stun && !jump && p.grounded && Math.hypot(p.x + x*6,p.s + s*6) < radius - (.52 + 1.28*grade)) {
    for (const other of sim.players) {
      if (other === p || other.out || other.rescue || other.invuln) continue
      const dx = other.x - p.x, ds = other.s - p.s
      const along = dx * x + ds * s
      if (along > 0 && along < 4.35 && Math.abs(dx*s - ds*x) < .89) dash = true
    }
  }
  return {x, s, jump, dash}
}

