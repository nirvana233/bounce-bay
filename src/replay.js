// bb1 is the time-trial format and simulation version. Bump it for physics changes.
// The hash contains only the course, skin, seed, frame count and controls.
const PREFIX = '#bb1.'
const MAX_STEPS = 120 * 60 + 1
const HEADER = 7
const CHECK = 4
const MAX_HASH = PREFIX.length + Math.ceil((HEADER + MAX_STEPS * 2 + CHECK) * 4 / 3)
const CENTER = 112
const NEAR = [-16, -15, -14, -1, 1, 14, 15, 16]

function axis(n) {
  return Number.isFinite(n) ? Math.round(Math.max(-1, Math.min(1, n)) * 7) : 0
}

function unpack(value) {
  const move = value & 255
  return {
    x: (move % 15 - 7) / 7,
    s: (Math.floor(move / 15) - 7) / 7,
    jump: !!(value & 256),
    dash: !!(value & 512)
  }
}

// CRC-32 detects copying/storage errors. Only resimulation can verify a finish.
function checksum(bytes) {
  let crc = -1
  for (const byte of bytes) {
    crc ^= byte
    for (let i = 0; i < 8; ++i) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }
  return ~crc
}

function encode({ stage, seed, skin }, frames) {
  const n = frames.length
  const bytes = [stage * 8 + skin, seed >>> 24, (seed >>> 16) & 255, (seed >>> 8) & 255,
    seed & 255, n >>> 8, n & 255]
  let prev = CENTER
  for (let i = 0; i < n;) {
    const dir = frames[i] & 255
    const action = frames[i] >>> 8
    let end = i + 1
    // A pressed button only fires on the first frame of a run.
    while (end < n && frames[end] === dir) ++end
    const length = end - i
    const delta = NEAR.indexOf(dir - prev)
    if (!action && delta !== -1 && length <= 16) {
      // Short analogue steering adjustments take one byte.
      bytes.push((delta << 4) | (length - 1))
    } else {
      bytes.push(128 | (dir === prev ? 64 : 0) | (action << 4) | Math.min(length - 1, 15))
      if (dir !== prev) bytes.push(dir)
      if (length >= 16) {
        const extra = length - 16
        if (extra < 128) bytes.push(extra)
        else bytes.push(128 | (extra & 127), extra >>> 7)
      }
    }
    prev = dir
    i = end
  }
  const crc = checksum(bytes)
  bytes.push(crc >>> 24, (crc >>> 16) & 255, (crc >>> 8) & 255, crc & 255)
  return PREFIX + btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export class Recorder {
  constructor({ stage = 0, seed = 1, skin = 0 } = {}) {
    this.stage = stage
    // Sim stores its 32-bit seed signed. The URL carries the same bits unsigned.
    this.seed = Number.isInteger(seed) && seed >= -0x80000000 && seed < 0 ? seed >>> 0 : seed
    this.skin = skin
    this.steps = 0
    this.frames = new Uint16Array(MAX_STEPS)
  }

  // Use sim.step(tape.push(input)) so live and replay controls are identical.
  push({ x, s, jump, dash } = {}) {
    const move = CENTER + axis(x) + axis(s) * 15
    const value = move | (jump ? 256 : 0) | (dash ? 512 : 0)
    if (this.steps < MAX_STEPS) this.frames[this.steps] = value
    ++this.steps
    return unpack(value)
  }

  finish() {
    if (!this.steps || this.steps > MAX_STEPS || (this.stage !== 0 && this.stage !== 1) ||
      !Number.isInteger(this.skin) || this.skin < 0 || this.skin > 7 ||
      !Number.isInteger(this.seed) || this.seed < 0 || this.seed > 0xffffffff) return null
    return encode(this, this.frames.subarray(0, this.steps))
  }
}

export function readReplay(hash) {
  if (typeof hash !== 'string' || hash.length > MAX_HASH || !hash.startsWith(PREFIX)) return null
  const body = hash.slice(PREFIX.length)
  if (body.length < 16 || /[^a-zA-Z0-9_-]/.test(body)) return null
  let raw
  try {
    raw = atob(body.replace(/-/g, '+').replace(/_/g, '/'))
  } catch {
    return null
  }
  const bytes = Uint8Array.from(raw, c => c.charCodeAt(0))
  const view = new DataView(bytes.buffer)
  const stage = bytes[0] >>> 3, skin = bytes[0] & 7
  const seed = view.getUint32(1), steps = view.getUint16(5)
  if (stage > 1 || !steps || steps > MAX_STEPS) return null

  const end = bytes.length - CHECK
  const frames = new Uint16Array(steps)
  let i = HEADER, cursor = 0, dir = CENTER
  while (i < end) {
    const op = bytes[i++]
    let length = (op & 15) + 1, action = 0
    if (op < 128) {
      dir += NEAR[op >>> 4]
    } else {
      action = (op & 48) << 4
      if (!(op & 64)) dir = bytes[i++]
      if (length === 16) {
        const extra = bytes[i++]
        length += (extra & 127) + (extra >= 128 ? bytes[i++] * 128 : 0)
      }
    }
    if (i > end || dir < 0 || dir >= 225 || cursor + length > steps) return null
    frames.fill(dir, cursor, cursor + length)
    frames[cursor] |= action
    cursor += length
  }
  // A round trip also rejects noncanonical encodings, pad bits and bad CRCs.
  if (cursor !== steps || encode({ stage, skin, seed }, frames) !== hash) return null
  return {
    stage, skin, seed, steps, time: steps / 60,
    options: { stage, seed, mode: 'time', count: 1, skins: [skin], names: ['影子'] },
    input: i => unpack(Number.isInteger(i) && i >= 0 && i < steps ? frames[i] : CENTER)
  }
}

// Called once on opening a challenge. Never trust a time supplied by the URL.
export function verifyReplay(hash, Sim) {
  const replay = readReplay(hash)
  if (!replay) return null
  const sim = new Sim(replay.options)
  // Splits are derived from the trusted resimulation, never the shared URL.
  replay.splits = []
  for (let i = 0; i < replay.steps; ++i) {
    sim.step(replay.input(i))
    for (const e of sim.events || []) if (e.type === 'checkpoint') replay.splits[e.index-1] = (i+1)/60
    if (sim.result) {
      if (!sim.result.won || i + 1 !== replay.steps) return null
      replay.time = sim.result.time
      return replay
    }
  }
  return null
}
