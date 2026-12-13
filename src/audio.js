// Bounce Bay original score and effects, rendered at 48 kHz.
// Positions and durations in the shared MP3 sprite are seconds, followed by gain.
const clips = {
  click:      [ 0.060, .137, .60],
  select:     [ 0.317, .302, .72],
  start:      [ 0.739, .640, .80],
  tick:       [ 1.499, .245, .90],
  go:         [ 1.864, .844, .94],
  jump:       [ 2.828, .265, .69],
  double:     [ 3.213, .385, .73],
  dash:       [ 3.718, .410, .82],
  bounce:     [ 4.248, .488, .83],
  boost:      [ 4.856, .635, .80],
  hit:        [ 5.611, .426, .87],
  fall:       [ 6.157, .752, .84],
  respawn:    [ 7.029, .616, .71],
  coin:       [ 7.765, .365, .67],
  checkpoint: [ 8.250, .702, .80],
  finish:     [ 9.072,1.060, .90],
  unlock:     [10.252, .790, .82],
  danger:     [11.162, .483, .75],
  cheer:      [11.765,1.440, .79],
  whoosh:     [13.325, .530, .80],
  sparkle:    [13.975, .574, .61],
  pop:        [14.669, .165, .60],
  splash:     [14.954, .545, .82],
  land:       [15.619, .212, .48],
  out:        [15.951, .440, .66]
}
const songs = { lobby:48, race:160/3, sunset:45, final:36, win:6, lose:4 }
const cooldown = { hit:.14, danger:.32, coin:.049, cheer:.66, checkpoint:.32, splash:.17, bounce:.09 }
const duck = { go:.66, finish:.53, checkpoint:.74, start:.68, danger:.76, hit:.80, unlock:.71 }
const isJingle = name => name === 'win' || name === 'lose'
// Some WebKit decoders include MPEG encoder delay. Browsers that honor gapless
// metadata produce the exact duration without any leading samples.
function leadIn(buffer, duration) {
  const extra = buffer.duration - duration
  return extra > .010 ? Math.min(extra, 1105 / 48000) : 0
}
function smooth(param, value, now, time=.026) {
  param.cancelScheduledValues(now)
  param.setTargetAtTime(value, now, time)
}

export class Sound {
  constructor() {
    this.enabled = { music:true, fx:true }
    this.name = 'off'
    this.userPaused = false
    this.ctx = null
    this.playing = null
    this.bytes = new Map()
    this.pending = new Map()
    this.buffers = new Map()
    this.retryAfter = new Map()
    this.last = new Map()
    this.sequence = 0
    this.voices = 0
    this._visibility = () => this._focus()
    document.addEventListener('visibilitychange', this._visibility)
    // The small effects file can download while the lobby is visible. Decoding
    // and playback wait for a gesture so iOS never needs an autoplay exemption.
    Promise.resolve().then(() => {
      if (!this.disposed && this.enabled.fx) this._load('fx')
    })
  }

  get muted() {
    return this.userPaused || document.hidden || this.disposed
  }

  _load(name) {
    if (this.bytes.has(name)) return this.bytes.get(name)
    if ((this.retryAfter.get(name) || 0) > performance.now()) return Promise.resolve(null)
    const file = 'audio/' + name + '.mp3'
    const req = fetch(window.BB_FILES?.[file] || file, { priority:'low' })
      .then(r => {
        if (!r.ok) throw new Error('audio ' + r.status)
        return r.arrayBuffer()
      })
      .catch(() => {
        this.bytes.delete(name)
        this.retryAfter.set(name, performance.now() + 3000)
        return null
      })
    this.bytes.set(name, req)
    return req
  }

  _decode(name) {
    if (this.buffers.has(name)) return Promise.resolve(this.buffers.get(name))
    if (this.pending.has(name)) return this.pending.get(name)
    const ctx = this.ctx
    const req = this._load(name).then(data => {
      if (!data || !ctx || this.disposed) return null
      // Callback form also works on older Apple WebKit. Keep compressed files
      // for replay but release the large decoded loops as soon as playback ends.
      return new Promise((ok, err) => ctx.decodeAudioData(data.slice(0), ok, err))
    }).then(buffer => {
      if (buffer && !this.disposed && (name === 'fx' || isJingle(name))) this.buffers.set(name, buffer)
      return buffer
    }).catch(() => {
      this.bytes.delete(name)
      this.retryAfter.set(name, performance.now() + 3000)
      return null
    }).finally(() => { this.pending.delete(name) })
    this.pending.set(name, req)
    return req
  }

  // Call synchronously from pointerdown, touchend, or keydown. Further calls
  // also restore WebKit audio after a phone call or a background interruption.
  unlock() {
    if (this.disposed) return
    if (!this.ctx) {
      const Context = window.AudioContext || window.webkitAudioContext
      if (!Context) return
      try {
        this.ctx = new Context()
        const ctx = this.ctx
        const limiter = ctx.createDynamicsCompressor()
        limiter.threshold.value = -5
        limiter.knee.value = 5
        limiter.ratio.value = 9
        limiter.attack.value = .003
        limiter.release.value = .12
        limiter.connect(ctx.destination)
        this.master = ctx.createGain()
        this.master.gain.value = this.muted ? 0 : .90
        this.master.connect(limiter)
        this.musicBus = ctx.createGain()
        this.musicBus.connect(this.master)
        this.fxBus = ctx.createGain()
        this.fxBus.gain.value = this.enabled.fx ? .89 : 0
        this.fxBus.connect(this.master)
        const silent = ctx.createBufferSource()
        silent.buffer = ctx.createBuffer(1, 1, ctx.sampleRate)
        silent.connect(this.master)
        silent.start(0)
      } catch {
        this.ctx = null
        return
      }
    }
    if (!this.muted && this.ctx.state !== 'running') this.ctx.resume().catch(() => {})
    if (this.enabled.fx && !this.buffers.has('fx')) this._decode('fx')
    this._sync()
  }

  _focus() {
    const ctx = this.ctx
    if (!ctx) return
    clearTimeout(this.sleepTimer)
    if (this.muted) {
      smooth(this.master.gain, 0, ctx.currentTime, .013)
      this.sleepTimer = setTimeout(() => {
        if (this.muted && ctx.state === 'running') ctx.suspend().catch(() => {})
      }, 105)
    } else {
      ctx.resume().catch(() => {})
      smooth(this.master.gain, .90, ctx.currentTime, .022)
      this._sync()
    }
  }

  pause(paused) {
    this.userPaused = !!paused
    this._focus()
  }

  settings({ music, fx } = {}) {
    if (typeof fx === 'boolean') this.enabled.fx = fx
    if (typeof music === 'boolean') this.enabled.music = music
    if (this.ctx) {
      smooth(this.fxBus.gain, this.enabled.fx ? .89 : 0, this.ctx.currentTime, .012)
      if (this.enabled.fx) this._decode('fx')
    }
    this._sync()
  }

  music(name) {
    this.name = typeof songs[name] === 'number' ? name : 'off'
    this._sync()
  }

  _sync() {
    if (this.disposed) return
    const name = this.enabled.music ? this.name : 'off'
    const ctx = this.ctx
    if (!ctx) {
      if (name !== 'off') this._load(name)
      return
    }
    if (name === this.playing?.name || name === this.waitingFor) return
    const id = ++this.sequence
    const now = ctx.currentTime
    this.waitingFor = null
    if (this.playing) {
      const { source, gain } = this.playing
      smooth(gain.gain, 0, now, .064)
      source.stop(now + .34)
      this.playing = null
    }
    if (name === 'off' || this.muted) return
    this.waitingFor = name
    this._decode(name).then(buffer => {
      if (id !== this.sequence || this.disposed) return
      this.waitingFor = null
      if (!buffer || this.muted) return
      const source = ctx.createBufferSource()
      source.buffer = buffer
      const startAt = leadIn(buffer, songs[name])
      const jingle = isJingle(name)
      source.loop = !jingle
      if (source.loop) {
        source.loopStart = startAt
        source.loopEnd = Math.min(buffer.duration, startAt + songs[name])
      }
      const gain = ctx.createGain()
      source.connect(gain)
      gain.connect(this.musicBus)
      const t = ctx.currentTime
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(jingle ? .62 : name === 'lobby' ? .51 : .45, t + (jingle ? .025 : .24))
      this.playing = { name, gain, source }
      source.onended = () => {
        gain.disconnect()
        if (this.playing?.source === source) {
          this.playing = null
          if (jingle && this.name === name) this.name = 'off'
        }
      }
      source.start(t, startAt)
      if (!jingle && !navigator.connection?.saveData) {
        this._load(name === 'lobby' ? 'race' : 'win')
        if (name !== 'lobby') this._load('lose')
      }
    })
  }

  play(name, pan = 0) {
    const ctx = this.ctx
    const clip = clips[name]
    if (!ctx || !Array.isArray(clip) || this.muted || !this.enabled.fx || this.voices >= 12) return
    const now = ctx.currentTime
    if (now - (this.last.get(name) ?? -1) < (cooldown[name] || .038)) return
    if (name === 'out' && now - (this.last.get('fall') ?? -1) < .19) return
    if (name === 'coin') {
      const chained = now - (this.last.get(name) ?? -1) < .73
      this.chain = chained ? Math.min(4, this.chain + 1) : 0
    }
    this.last.set(name, now)
    const [offset, duration, volume] = clip
    const buffer = this.buffers.get('fx')
    const gain = ctx.createGain()
    if (Number.isFinite(pan) && pan !== 0 && ctx.createStereoPanner) {
      const stereo = ctx.createStereoPanner()
      stereo.pan.value = Math.max(-1, Math.min(1, pan))
      gain.connect(stereo)
      stereo.connect(this.fxBus)
    } else {
      gain.connect(this.fxBus)
    }
    let source
    if (buffer) {
      source = ctx.createBufferSource()
      source.buffer = buffer
      // Consecutive coins sing a pentatonic figure in the same key as the score.
      if (name === 'coin') source.playbackRate.value = [ .74915, .8409, 1, 1.12246, 1.25992 ][this.chain]
      gain.gain.value = volume
      source.connect(gain)
      source.start(now, offset + leadIn(buffer, 16.451), duration)
    } else {
      // Instant first-tap feedback if the sprite is still loading. Do not
      // replay queued clicks later, out of sync with the on-screen interaction.
      this._decode('fx')
      source = ctx.createOscillator()
      const pitch = name === 'go' ? 930 : name === 'tick' ? 750 : name === 'hit' ? 160 : 530
      source.frequency.setValueAtTime(pitch, now)
      source.frequency.exponentialRampToValueAtTime(pitch * 1.37, now + .063)
      gain.gain.setValueAtTime(.0001, now)
      gain.gain.exponentialRampToValueAtTime(.13 * volume, now + .004)
      gain.gain.exponentialRampToValueAtTime(.0001, now + .09)
      source.connect(gain)
      source.start(now)
      source.stop(now + .095)
    }
    this.voices++
    source.onended = () => {
      gain.disconnect()
      this.voices--
    }
    if (duck[name]) {
      const param = this.musicBus.gain
      smooth(param, duck[name], now, .016)
      param.setTargetAtTime(1, now + Math.min(.24, duration * .35), .119)
    }
  }

  dispose() {
    this.disposed = true
    this.sequence++
    clearTimeout(this.sleepTimer)
    document.removeEventListener('visibilitychange', this._visibility)
    if (this.ctx) this.ctx.close().catch(() => {})
    this.bytes.clear()
    this.buffers.clear()
    this.pending.clear()
  }
}
