// Ephemeral race rooms. This module only uses Worker APIs and a D1 binding.
// Sync is one atomic UPDATE ... RETURNING on the active room. A rematch
// creates a lobby and links it to the results in a single D1 transaction.
const CODEBOOK = 'ACDEFGHJKMNPQRTUVWXY34679'
const CODE_SIZE = 7
const LOBBY_MS = 15 * 60000
const HOST_GRACE = 90000
const GUEST_GRACE = 30000
const RACE_GRACE = 25000
const COUNTDOWN = 5000
const ACTIVE_MS = 5 * 60000
const TIME_LIMIT = 120
const FINISH_GRACE = 4000
const CLOCK_ALLOWANCE = 2000
const BODY_LIMIT = 2048
const encoder = new TextEncoder()

class Rejection extends Error {
  constructor(status, message) { super(message); this.status = status }
}
function reject(status, message) { throw new Rejection(status, message) }
function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  })
}

async function bodyOf(request) {
  if (new URL(request.url).pathname !== '/api/party') reject(404, '接口不存在')
  if (request.method !== 'POST') reject(405, '请使用 POST')
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
    reject(415, '需要 JSON 请求')
  }
  if (!request.body) reject(400, '缺少请求内容')
  if (Number(request.headers.get('content-length')) > BODY_LIMIT) reject(413, '请求过长')
  // Cap chunked uploads as well as bodies with Content-Length.
  const reader = request.body.getReader()
  const bytes = new Uint8Array(BODY_LIMIT)
  let offset = 0
  while (true) {
    const {done, value} = await reader.read()
    if (done) break
    if (offset + value.byteLength > BODY_LIMIT) {
      await reader.cancel().catch(() => {})
      reject(413, '请求过长')
    }
    bytes.set(value, offset)
    offset += value.byteLength
  }
  let data
  try {
    data = JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes.subarray(0,offset)))
  } catch { reject(400, '请求内容有误') }
  if (!data || typeof data !== 'object' || Array.isArray(data)) reject(400, '请求内容有误')
  return data
}

function roomCode() {
  const limit = Math.floor(256/CODEBOOK.length)*CODEBOOK.length
  let code = ''
  do {
    for (const byte of crypto.getRandomValues(new Uint8Array(16))) {
      if (byte < limit) code += CODEBOOK[byte % CODEBOOK.length]
      if (code.length === CODE_SIZE) return code
    }
  } while (true)
}
function hex(bytes) {
  return Array.from(bytes, b=>b.toString(16).padStart(2,'0')).join('')
}
function randomKey() { return hex(crypto.getRandomValues(new Uint8Array(32))) }
async function digest(text) {
  return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(text))))
}
// requestId is an optional private, high-entropy retry credential. A random salt
// unique to this room makes retries repeatable without keeping plaintext keys.
function requestId(data) {
  if (data.requestId == null) return null
  const id = data.requestId
  if (typeof id !== 'string' || !/^(?:[0-9a-f]{16,64}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.test(id)) {
    reject(400, '请求标识无效')
  }
  return id.toLowerCase().replaceAll('-', '')
}
async function issue(op, salt, id) {
  return id ? digest(op + ':' + salt + ':' + id) : randomKey()
}
async function address(code, key) {
  if (typeof key !== 'string' || !/^[a-f0-9]{64}$/.test(key)) reject(403, '座位凭证无效')
  // The JSON property name is a room-specific digest, never a raw credential.
  return '$.k' + await digest('seat:' + code + ':' + key)
}
function codeOf(data) {
  const code = typeof data.code === 'string' ? data.code.trim().toUpperCase() : ''
  if (code.length !== CODE_SIZE || ![...code].every(c=>CODEBOOK.includes(c))) reject(400, '房间码无效')
  return code
}
function skinOf(data) {
  if (!Number.isInteger(data.skin) || data.skin < 0 || data.skin > 7) reject(400, '角色无效')
  return data.skin
}

const select = 'SELECT * FROM party_room WHERE code = ?1'
const first = (db,sql,...values) => db.prepare(sql).bind(...values).first()
function validRoom(room, now) {
  if (!room || room.expires <= now) reject(404, '房间不存在或已过期')
}
function occupant(room, path, now) {
  validRoom(room, now)
  const p = JSON.parse(room.members)[path.slice(2)]
  if (!p) reject(403, '座位凭证无效')
  if (!room.start_at && p.seat && now - p.seen >= GUEST_GRACE) reject(410, '座位已释放，请重新加入')
  return p
}
function timeout(start, p, now) {
  return !!start && (now >= start + TIME_LIMIT*1000 + FINISH_GRACE ||
    now - Math.max(start,p.seen) >= RACE_GRACE)
}
function snapshot(room, path, now, key, knownSeat, closed = false, nextCode) {
  const seat = knownSeat ?? occupant(room, path, now).seat
  const startAt = room.start_at
  const records = JSON.parse(room.members)
  const owner = records[room.owner.slice(2)]
  const members = closed ? [] : Object.values(records)
    .filter(p => startAt || !p.seat || now - p.seen < GUEST_GRACE)
    .sort((a,b) => a.seat - b.seat)
    .map(p => ({
      seat:p.seat, skin:p.skin, ready:!!p.ready, seen:p.seen, pose:p.pose,
      finish:p.finish, dnf:p.finish == null && (!!p.dnf || !!owner.nextCode || timeout(startAt,p,now))
    }))
  const result = {
    ok:true, code:room.code, seat, stage:room.stage, seed:room.seed, now, startAt, members
  }
  if (key) result.key = key
  if (nextCode) result.nextCode = nextCode
  else if (owner.gone || nextCode === null) result.hostGone = true
  return reply(result)
}

// Periodic, indexed cleanup is bounded even after a long quiet period.
// Logical expiry is checked on every read and write, independently of sweeping.
let nextSweep = 0
async function sweep(db, now, create) {
  if (!create && now < nextSweep) return
  nextSweep = now + 60000
  await db.prepare(`DELETE FROM party_room WHERE code IN (
    SELECT code FROM party_room WHERE expires <= ?1 ORDER BY expires LIMIT 128
  )`).bind(now).run()
}

const createSQL = `INSERT INTO party_room
  (code,stage,seed,created,expires,owner,salt,request_hash,members)
  VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)
  ON CONFLICT DO NOTHING RETURNING *`

async function create(db, data, now) {
  if (data.stage !== 0 && data.stage !== 1) reject(400, '赛道无效')
  const skin = skinOf(data)
  const id = requestId(data)
  const requestHash = id ? await digest('create-id:' + id) : null
  const salt = randomKey()
  const key = await issue('create',salt,id)
  const seed = crypto.getRandomValues(new Uint32Array(1))[0]
  for (let i=0; i<5; ++i) {
    const code = roomCode()
    const owner = await address(code,key)
    const members = JSON.stringify({
      [owner.slice(2)]:{seat:0, skin, ready:1, seen:now, pose:null, finish:null, dnf:0}
    })
    const room = await first(db,createSQL,code,data.stage,seed,now,now+HOST_GRACE,
      owner,salt,requestHash,members)
    if (room) return snapshot(room,owner,now,key)
    if (id) {
      const prior = await first(db,'SELECT * FROM party_room WHERE request_hash = ?1',requestHash)
      if (prior) {
        validRoom(prior,now)
        const previousKey = await issue('create',prior.salt,id)
        return snapshot(prior,await address(prior.code,previousKey),now,previousKey)
      }
    }
  }
  reject(503, '房间繁忙，请稍后重试')
}

// In all UPDATE statements the first three bindings are the public code,
// authenticated private JSON path, and server time in milliseconds.
const member = prop => "json_extract(members, ?2 || '." + prop + "')"
const seen = member('seen')
const ready = member('ready')
const finished = member('finish')
const dnf = member('dnf')
const authorized = `code = ?1 AND expires > ?3 AND json_type(members, ?2) = 'object'
  AND (start_at > 0 OR owner = ?2 OR ${seen} > ?3 - ${GUEST_GRACE})`
const guest = "json_extract(m.value, '$.seat') > 0"
const live = `(NOT (${guest}) OR json_extract(m.value, '$.seen') > ?3 - ${GUEST_GRACE})`
const liveMembers = `(SELECT json_group_object(m.key,json(m.value))
  FROM json_each(party_room.members) AS m WHERE ${live})`
const activeCount = `(SELECT COUNT(*) FROM json_each(party_room.members) AS m WHERE ${live})`
const freeSeat = `(SELECT MIN(column1) FROM (VALUES(1),(2),(3))
  WHERE column1 NOT IN (SELECT json_extract(m.value,'$.seat')
    FROM json_each(party_room.members) AS m WHERE ${live}))`

const joinSQL = `UPDATE party_room SET members = json_set(${liveMembers}, ?2, json_object(
    'seat', ${freeSeat}, 'skin', ?4, 'ready', 0, 'seen', ?3, 'pose', NULL, 'finish', NULL, 'dnf', 0))
  WHERE code = ?1 AND expires > ?3 AND start_at = 0
    AND ${activeCount} < 4 AND json_type(members,?2) IS NULL
  RETURNING *`

async function join(db,data,now,code) {
  if (data.key != null && data.key !== '') {
    return sync(db,{},now,code,await address(code,data.key),data.key)
  }
  const skin = skinOf(data), id = requestId(data)
  let salt
  if (id) {
    const room = await first(db, 'SELECT salt,expires FROM party_room WHERE code = ?1',code)
    validRoom(room,now)
    salt = room.salt
  }
  const key = await issue('join',salt,id)
  const path = await address(code,key)
  const room = await first(db,joinSQL,code,path,now,skin)
  if (room) return snapshot(room,path,now,key)
  const prior = await first(db,select,code)
  validRoom(prior,now)
  if (JSON.parse(prior.members)[path.slice(2)]) return sync(db,{},now,code,path,key)
  if (prior.start_at) reject(409,'比赛已开始')
  reject(409,'房间已满')
}

const startSQL = `UPDATE party_room SET
  members = CASE WHEN start_at=0 THEN
    json_set(${liveMembers}, ?2 || '.seen',max(${seen},?3)) ELSE members END,
  expires = CASE WHEN start_at=0 THEN min(created+1200000,?3+${ACTIVE_MS}) ELSE expires END,
  start_at = CASE WHEN start_at=0 THEN ?3+${COUNTDOWN} ELSE start_at END
  WHERE code = ?1 AND owner = ?2 AND expires > ?3 AND (
    start_at > 0 OR (
      ${activeCount} >= 2 AND NOT EXISTS (
        SELECT 1 FROM json_each(party_room.members) AS m
        WHERE ${live} AND ${guest} AND json_extract(m.value,'$.ready') <> 1
      )
    )
  ) RETURNING *`

async function start(db,now,code,path) {
  const room = await first(db,startSQL,code,path,now)
  if (room) return snapshot(room,path,now)
  const prior = await first(db,select,code)
  const p = occupant(prior,path,now)
  if (p.seat !== 0) reject(403,'只有房主可以开始')
  const anyone = Object.values(JSON.parse(prior.members)).some(m=>m.seat && now - m.seen < GUEST_GRACE)
  reject(409,anyone ? '等待所有选手准备' : '至少需要两名选手')
}

// ?4 = optional lobby readiness, ?5 = serialized pose, ?6 = elapsed finish
// seconds, ?7 = forfeit, ?8 = explicit leave (never a client-supplied flag).
// Reject rewind packets and freeze final results.
// The SQL uses the same start-relative timeout rule as the public snapshot.
const raceClock = '(start_at > 0 AND ?3 >= start_at)'
const stale = `(start_at > 0 AND (
   json_extract(members,owner || '.nextCode') IS NOT NULL OR
   ?3 >= start_at + ${TIME_LIMIT*1000 + FINISH_GRACE} OR
   ?3 >= max(start_at,${seen}) + ${RACE_GRACE}
))`
const terminal = `(${finished} IS NOT NULL OR ${dnf}=1 OR ${stale})`
const canRace = `(${raceClock} AND NOT ${terminal})`
const syncSQL = `UPDATE party_room SET
    expires = CASE WHEN start_at=0 AND owner=?2
      THEN min(created+${LOBBY_MS},max(expires,?3+${HOST_GRACE})) ELSE expires END,
    members = json_set(CASE WHEN ?8=1 AND owner=?2
      AND json_extract(members,owner || '.nextCode') IS NULL
      THEN json_set(members,owner || '.gone',1) ELSE members END,
      ?2 || '.seen',max(${seen},?3),
      ?2 || '.ready', CASE WHEN start_at=0 AND owner<>?2 AND ?4 IS NOT NULL AND ?3>=${seen}
        THEN ?4 ELSE ${ready} END,
      ?2 || '.pose', json(CASE WHEN ?5 IS NOT NULL AND ${canRace}
        AND json_extract(?5,'$[0]') >= coalesce(${member('pose[0]')},-1)
        AND json_extract(?5,'$[0]')*1000 <= ?3-start_at+${CLOCK_ALLOWANCE}
        THEN ?5 ELSE ${member('pose')} END),
      ?2 || '.finish', CASE WHEN ?6 IS NOT NULL AND ${canRace} THEN ?6 ELSE ${finished} END,
      ?2 || '.dnf', CASE WHEN ${finished} IS NOT NULL THEN 0
        WHEN ${stale} OR ?7=1 THEN 1 ELSE ${dnf} END
    )
  WHERE ${authorized}
    AND (?7=0 OR start_at>0)
    AND (?6 IS NULL OR ${terminal} OR (${raceClock}
      AND ?6*1000<=?3-start_at+${CLOCK_ALLOWANCE}
      AND ?6 + 0.5 >= coalesce(${member('pose[0]')},0)))
  RETURNING *`

async function sync(db,data,now,code,path,key,leaving=false) {
  if (data.ready != null && typeof data.ready !== 'boolean') reject(400,'准备状态无效')
  if (data.dnf != null && typeof data.dnf !== 'boolean') reject(400,'弃赛状态无效')
  const pose = data.pose ?? null
  if (pose !== null && (!Array.isArray(pose) || !pose.length || pose.length>16 ||
      !pose.every(Number.isFinite) || pose[0]<0 || pose[0]>TIME_LIMIT+.5)) reject(400,'位置数据无效')
  const finish = data.finish ?? null
  // Both courses exceed 330 m and peak running speed stays below 20 m/s.
  if (finish !== null && (!Number.isFinite(finish) || finish<15 || finish>TIME_LIMIT+.5 ||
       data.dnf || (pose && pose[0]>finish+.5))) reject(400,'成绩数据无效')
  const room = await first(db,syncSQL,code,path,now,
    data.ready == null ? null : Number(data.ready),
    pose === null ? null : JSON.stringify(pose),finish,data.dnf ? 1 : 0,Number(leaving))
  if (room) {
    if (!room.start_at) return snapshot(room,path,now,key)
    const host = JSON.parse(room.members)[room.owner.slice(2)]
    if (!host.nextCode) return snapshot(room,path,now,key)
    // The public code can be recycled. Check the private link as well so
    // visitors never get routed into a different room after expiry.
    const next = await first(db,
      'SELECT code FROM party_room WHERE code=?1 AND request_hash=?2 AND expires>?3',
      host.nextCode,host.nextHash,now)
    return snapshot(room,path,now,key,undefined,false,next?.code ?? null)
  }
  const prior = await first(db,select,code)
  occupant(prior,path,now)
  if (!prior.start_at || now < prior.start_at) reject(409,'比赛尚未开始')
  reject(409,'成绩与比赛时间不符')
}

const closeSQL = `DELETE FROM party_room WHERE ${authorized}
  AND owner=?2 AND start_at=0 RETURNING *`
const dropSQL = `UPDATE party_room SET members=json_remove(members,?2)
  WHERE ${authorized} AND owner<>?2 AND start_at=0 RETURNING *`

async function leave(db,now,code,path) {
  const prior = await first(db,select,code)
  const p = occupant(prior,path,now)
  if (!prior.start_at) {
    const room = await first(db,p.seat===0?closeSQL:dropSQL,code,path,now)
    if (room) return snapshot(room,path,now,undefined,p.seat,p.seat===0)
  }
  // If start won a concurrent race with leave, the seat is already locked.
  // An owner leaving an active match never cancels the other players' runs.
  return sync(db,{dnf:true},now,code,path,undefined,true)
}

// The old room itself is the idempotency boundary. Its private owner record
// contains at most one outgoing link. Concurrent requests, even with different
// retry IDs, resolve to the first lobby. Never extend the old room's lifetime.
const canRematch = `code=?1 AND owner=?2 AND expires>?3 AND start_at>0 AND start_at<=?3
  AND json_extract(members,owner || '.gone') IS NULL
  AND json_extract(members,owner || '.nextCode') IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM json_each(party_room.members) AS m
    WHERE json_extract(m.value,'$.finish') IS NULL
      AND json_extract(m.value,'$.dnf')=0
      AND ?3 < start_at + ${TIME_LIMIT*1000+FINISH_GRACE}
      AND ?3 < max(start_at,json_extract(m.value,'$.seen')) + ${RACE_GRACE}
  )`
const newLobbySQL = `INSERT INTO party_room
    (code,stage,seed,created,expires,owner,salt,request_hash,members)
  SELECT ?4,?5,?6,?3,?3+${HOST_GRACE},?7,?8,?9,?10 FROM party_room
  WHERE ${canRematch} ON CONFLICT DO NOTHING`
const linkLobbySQL = `UPDATE party_room SET members=json_set(members,
    owner || '.nextCode',?4,owner || '.nextHash',?5)
  WHERE ${canRematch} AND EXISTS (
    SELECT 1 FROM party_room AS child WHERE child.code=?4 AND child.request_hash=?5
      AND child.owner=?6 AND child.expires>?3
  )`
const linkedLobbySQL = `SELECT child.* FROM party_room AS previous
  JOIN party_room AS child
    ON child.code=json_extract(previous.members,previous.owner || '.nextCode')
    AND child.request_hash=json_extract(previous.members,previous.owner || '.nextHash')
  WHERE previous.code=?1 AND previous.owner=?2 AND previous.expires>?3 AND child.expires>?3`

async function again(db,data,now,code,path) {
  if (data.stage!==0 && data.stage!==1) reject(400,'赛道无效')
  const skin=skinOf(data), id=requestId(data)
  if (!id) reject(400,'缺少请求标识')
  const hash='again:' + await digest(path + ':' + id)
  for (let attempt=0; attempt<5; ++attempt) {
    const prior=await first(db,select,code)
    const host=occupant(prior,path,now)
    if (prior.owner!==path || host.seat!==0) reject(403,'只有房主可以再赛')
    if (host.gone) reject(410,'房主已离开')
    if (!prior.start_at || now<prior.start_at) reject(409,'比赛尚未开始')
    if (!host.nextCode && Object.values(JSON.parse(prior.members)).some(
      p=>p.finish==null && !p.dnf && !timeout(prior.start_at,p,now))) {
      reject(409,'等待所有选手完赛')
    }

    // Derive a fresh bearer key from the authenticated old key and a new
    // random salt. Only that owner can recover it if the response was lost.
    const next=roomCode(), salt=randomKey()
    const owner=await address(next,await issue('again',salt,data.key))
    const rolled=crypto.getRandomValues(new Uint32Array(1))[0]
    const seed=rolled===prior.seed ? (rolled+1)>>>0 : rolled
    const members=JSON.stringify({
      [owner.slice(2)]:{seat:0,skin,ready:1,seen:now,pose:null,finish:null,dnf:0}
    })
    const [,,read]=await db.batch([
      db.prepare(newLobbySQL).bind(code,path,now,next,data.stage,seed,owner,salt,hash,members),
      db.prepare(linkLobbySQL).bind(code,path,now,next,hash,owner),
      db.prepare(linkedLobbySQL).bind(code,path,now)
    ])
    const room=read.results[0]
    if (room) {
      const key=await issue('again',room.salt,data.key)
      return snapshot(room,await address(room.code,key),now,key)
    }
    if (host.nextCode) reject(410,'下一局已关闭或过期')
    // A random code collision is harmless. Retry with a new code and recheck
    // the old room in case a concurrent departure won the race.
  }
  reject(503,'房间繁忙，请稍后重试')
}

export async function party(request,db) {
  try {
    const data = await bodyOf(request)
    const now = Date.now()
    if (!['create','join','start','sync','leave','again'].includes(data.op)) reject(400,'操作无效')
    await sweep(db,now,data.op==='create')
    if (data.op==='create') return await create(db,data,now)
    const code = codeOf(data)
    if (data.op==='join') return await join(db,data,now,code)
    const path = await address(code,data.key)
    if (data.op==='start') return await start(db,now,code,path)
    if (data.op==='again') return await again(db,data,now,code,path)
    if (data.op==='leave') return await leave(db,now,code,path)
    return await sync(db,data,now,code,path)
  } catch (error) {
    if (error instanceof Rejection) return reply({ok:false,error:error.message},error.status)
    // Emit only a fixed category, never client inputs, SQL, codes or keys.
    const message=String(error?.message||'')
    const category=!db?.prepare?'no binding':
      /no such table/i.test(message)?'schema absent':
      /json|syntax|malformed/i.test(message)?'SQL dialect':
      /constraint/i.test(message)?'constraint':
      /D1/.test(message)?'D1 error':'runtime'
    console.error('Party service: '+category)
    return reply({ok:false,error:'房间服务暂不可用，请重试'},503)
  }
}
