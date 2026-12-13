import assert from 'node:assert/strict'
import { Recorder, readReplay, verifyReplay } from './src/replay.js'

let state = 0xd098
function rand() {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0
  return state / 2 ** 32
}

const neutral = { x: 0, s: 0, jump: false, dash: false }
function roundTrip(inputs, meta = { stage: 1, seed: 0xffffffff, skin: 7 }) {
  const tape = new Recorder(meta)
  const frames = inputs.map(input => tape.push(input))
  const hash = tape.finish()
  assert.match(hash, /^#bb1\.[\w-]+$/)
  const replay = readReplay(hash)
  assert.ok(replay)
  assert.equal(tape.finish(), hash)
  assert.equal(replay.steps, frames.length)
  assert.equal(replay.time, frames.length / 60)
  assert.deepEqual(replay.options, {
    stage: meta.stage, seed: meta.seed, mode: 'time', count: 1, skins: [meta.skin], names: ['影子']
  })
  assert.deepEqual(replay.input(-1), neutral)
  assert.deepEqual(replay.input(frames.length), neutral)
  frames.forEach((frame, i) => assert.deepEqual(replay.input(i), frame))
  return hash
}

const recorder = new Recorder()
assert.equal(recorder.finish(), null)
assert.deepEqual(recorder.push({ x: 5, s: -2 }), { ...neutral, x: 1, s: -1 })
assert.deepEqual(recorder.push({ x: .48, s: -.48 }), { ...neutral, x: 3 / 7, s: -3 / 7 })
assert.deepEqual(recorder.push({ x: NaN, s: Infinity }), neutral)
for (const meta of [{ stage: 2 }, { seed: 2 ** 32 }, { seed: -0x80000001 }, { skin: 8 }, { stage: '1' }, { skin: 6.3 }]) {
  const tape = new Recorder(meta)
  tape.push()
  assert.equal(tape.finish(), null)
}
for (const seed of [-1, -0x80000000, -0x12345678]) {
  const tape = new Recorder({ seed })
  tape.push()
  assert.equal(readReplay(tape.finish()).seed, seed >>> 0)
}

for (const n of [1, 2, 15, 16, 17, 142, 143, 144, 145, 255, 256, 7200, 7201]) {
  roundTrip(Array(n).fill({ s: 1 }), { stage: 0, seed: 0, skin: 0 })
  roundTrip(Array(n).fill({ x: 1 / 7 }))
  roundTrip(Array(n).fill({ x: 1, s: 1, jump: true, dash: true }))
}

const overlong = new Recorder()
for (let i = 0; i < 7202; i++) overlong.push({ x: 1 })
assert.equal(overlong.finish(), null)
roundTrip(Array.from({ length: 7201 }, (_, i) => ({ x: i % 2 === 0 ? -1 : 1, jump: true })))
roundTrip(Array.from({ length: 7201 }, () => ({
  x: rand() * 2 - 1, s: rand() * 2 - 1, jump: rand() < 0.3, dash: rand() < 0.15
})))

const moves = []
for (let x = -7; x <= 7; ++x) for (let s = -7; s <= 7; ++s)
  for (const jump of [false, true]) for (const dash of [false, true])
    moves.push({ x: x / 7, s: s / 7, jump, dash })
roundTrip(moves)

// Fixed wire fixtures. These all have valid CRC-32 checksums.
assert.equal(roundTrip([{ s: 1, x: -1, jump: true, dash: true }], { stage: 1, seed: 0, skin: 7 }),
  '#bb1.DwAAAAAAAbDStGqsCA')
for (const malformed of [
  '#bb1.AAAAAAAAAYCRgW0I',     // truncated movement
  '#bb1.AAAAAAAAAYDkey_Asw',   // movement index 228
  '#bb1.AAAAAAAAAsDAtRPVPg',   // two consecutive identical runs
  '#bb1.AAAAAAAAAcGQWhwO',     // expands past frame count
  '#bb1.AAAAAAAAAsDMcH9b',     // too few frames
  '#bb1.AAAAAAAAEM-AW_X_fw',   // truncated length
  '#bb1.AAAAAAAAEM-AABLjdt8',  // nonminimal length
  '#bb1.EAAAAAAAEM8AGo0-Lg',   // invalid stage
  '#bb1.AAAAAAAcIs-SOL0n9Ds'   // 7202 frames
]) assert.equal(readReplay(malformed), null)

const keyboard = roundTrip(Array.from({ length: 3000 }, (_, i) => ({
  x: Math.round(Math.sin(i / 80)), s: 1, jump: i % 200 === 5, dash: i % 400 === 5
})))
const gamepad = roundTrip(Array.from({ length: 3000 }, (_, i) => ({
  x: Math.sin(i / 80), s: 1, jump: i % 200 === 5, dash: i % 400 === 5
})))
assert.ok(keyboard.length < 200 && gamepad.length < 450)

for (const hash of [null, undefined, {}, 89, [], '', '#', '#bb1.', '#bb1.____', '#bb2.____',
  '#bb1.' + '_'.repeat(1000000), keyboard + '\n', keyboard + '=', keyboard + 'A',
  keyboard.replace('bb1', 'bb0'), keyboard.replace('.', '%2E'), keyboard + '<svg>']) {
  assert.equal(readReplay(hash), null)
}
for (let i = 0; i < keyboard.length; i++) {
  assert.equal(readReplay(keyboard.slice(0, i)), null)
  const corrupt = keyboard.slice(0, i) + (keyboard[i] === 'a' ? 'b' : 'a') + keyboard.slice(i + 1)
  assert.equal(readReplay(corrupt), null)
}
for (let i = 0; i < 5000; ++i) {
  const data = Buffer.from(Array.from({ length: Math.floor(rand() * 144) }, () => rand() * 256))
  if (data.length > 6) {
    data[0] &= 15
    data[5] &= 15
  }
  assert.equal(readReplay('#bb1.' + data.toString('base64url')), null)
}

class EarlyFinish {
  step() { this.result = { won: true, time: 1 / 60 } }
}
assert.equal(verifyReplay(keyboard, EarlyFinish), null)
assert.ok(verifyReplay(roundTrip([{}]), EarlyFinish))
console.log('Replay codec passed. 50 s sample URL fragments:', keyboard.length, 'keyboard,',
  gamepad.length, 'analogue characters.')

if (!process.argv.includes('--codec-only')) {
  const { Sim } = await import('./src/sim.js')
  const { coaches } = await import('./src/coaches.js')
  for (const stage of [0, 1]) {
    const guide = verifyReplay(coaches[stage], Sim)
    assert.equal(guide.stage,stage)
    assert.ok(guide.time >= 41 && guide.time < 52)
    assert.equal(guide.splits.length,4)
    const runner = new Sim(guide.options)
    for (let i=0; i<guide.steps; ++i) {
      runner.step(guide.input(i))
      for (const e of runner.events) if (e.type==='checkpoint')
        assert.ok(Math.abs(runner.time - guide.splits[e.index-1]) < 1e-6)
    }
    assert.ok(runner.result.won)
    assert.equal(runner.players[0].falls,0)
    assert.equal(runner.players[0].dashes,0)
    const options = { stage, seed: 0xabcdef12, mode: 'time', count: 1, skins: [7], names: ['本地玩家'] }
    const sim = new Sim(options)
    const tape = new Recorder({ stage, seed: sim.seed, skin: 7 })
    while (!sim.result && tape.steps < 7201) sim.step(tape.push(sim.botInput(sim.players[0])))
    assert.equal(sim.result?.won, true, 'The simulated run must finish')
    const hash = tape.finish()
    const replay = verifyReplay(hash, Sim)
    assert.ok(replay)
    assert.equal(sim.result.time, replay.time)
    const ghost = new Sim(replay.options)
    for (let i = 0; i < replay.steps; i++) ghost.step(replay.input(i))
    assert.deepEqual(ghost.result, sim.result)
    for (const key of ['x', 'y', 's', 'vx', 'vy', 'vs', 'coins', 'finished']) {
      assert.equal(ghost.players[0][key], sim.players[0][key])
    }
    const fake = new Recorder({ stage, seed: options.seed, skin: 7 })
    for (let i = 0; i < replay.steps - 1; i++) fake.push(replay.input(i))
    assert.equal(verifyReplay(fake.finish(), Sim), null)
    tape.push()
    assert.equal(verifyReplay(tape.finish(), Sim), null)
    const wait = new Recorder({ stage, seed: sim.seed })
    for (let i = 0; i < sim.limit * 60; ++i) wait.push()
    assert.equal(verifyReplay(wait.finish(), Sim), null, 'A valid recording of a timeout is not a win')
    console.log('Course', stage, 'verified at', replay.time.toFixed(3), 's /', hash.length, 'characters')
  }
}
