// Run locally with Node 22+ and built-in node:sqlite, no network or packages.
import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'
import { readFileSync } from 'node:fs'
import { party } from './server.mjs'

const migration = readFileSync(new URL('./drizzle/0000_party.sql',import.meta.url),'utf8')
const endpoint = 'https://local.invalid/api/party'
const id = () => crypto.randomUUID()
const call = (user, op='sync', data={}) => ({op,code:user.code,key:user.key,...data})
const join = (host, skin=1, nonce=id()) => ({op:'join',code:host.code,skin,requestId:nonce})
const again = (host, stage=1, skin=7, nonce=id()) => call(host,'again',{stage,skin,requestId:nonce})

function setup(t) {
  const sqlite = new DatabaseSync(':memory:')
  t.after(()=>sqlite.close())
  for (const statement of migration.split('--> statement-breakpoint')) sqlite.exec(statement)
  let now = 1800000000000
  t.mock.method(Date,'now',()=>now)
  const sqlLog = []
  const db = {
    async batch(statements) {
      // A D1 batch is serialized and rolls back in full on any error.
      await Promise.resolve()
      sqlite.exec('BEGIN IMMEDIATE')
      try {
        const results=statements.map(statement=>({success:true,results:statement.execute()}))
        sqlite.exec('COMMIT')
        return results
      } catch (error) {
        sqlite.exec('ROLLBACK')
        throw error
      }
    },
    prepare(sql) {
      const stmt = sqlite.prepare(sql)
      return {
        bind(...values) {
          assert.ok(values.every(v=>typeof v==='number'||typeof v==='string'||v===null))
          return {
            execute() {
              sqlLog.push(sql)
              return stmt.all(...values)
            },
            async first() {
              await Promise.resolve()
              sqlLog.push(sql)
              return stmt.get(...values) ?? null
            },
            async run() {
              await Promise.resolve()
              sqlLog.push(sql)
              return stmt.run(...values)
            }
          }
        }
      }
    }
  }
  async function request(payload, options={}) {
    const req = new Request(options.url || endpoint, {
      method:options.method || 'POST',
      headers:{
        'Content-Type':options.type || 'application/json; charset=utf-8',
        'CF-Connecting-IP':'192.0.2.45',
        'X-Requested-By':'private-account'
      },
      body:options.method === 'GET' ? undefined : typeof payload === 'string' ? payload : JSON.stringify(payload)
    })
    const res = await party(req,options.db || db)
    assert.match(res.headers.get('Cache-Control'),/no-store/)
    assert.match(res.headers.get('Content-Type'),/application\/json/)
    const data = await res.json()
    assert.equal(res.ok,data.ok,JSON.stringify(data))
    return {status:res.status,data}
  }
  async function ok(payload) {
    const {status,data}=await request(payload)
    assert.equal(status,200,payload.op+' '+JSON.stringify(data))
    assert.ok(Number.isInteger(data.seat) && data.seat>=0 && data.seat<=3)
    assert.equal(data.now,now)
    assert.ok(Number.isInteger(data.startAt))
    assert.ok(Number.isInteger(data.seed))
    assert.match(data.code,/^[ACDEFGHJKMNPQRTUVWXY34679]{7}$/)
    if (['create','join','again'].includes(payload.op)) assert.match(data.key,/^[0-9a-f]{64}$/)
    else assert.ok(!Object.hasOwn(data,'key'))
    const seats = data.members.map(m=>m.seat)
    assert.deepEqual(seats,[...new Set(seats)].sort((a,b)=>a-b))
    for (const m of data.members) {
      assert.deepEqual(Object.keys(m).sort(),['dnf','finish','pose','ready','seat','seen','skin'])
      assert.equal(typeof m.ready,'boolean')
      assert.equal(typeof m.dnf,'boolean')
      assert.ok(Number.isInteger(m.seen))
    }
    return data
  }
  async function failure(payload, status, options) {
    const res = await request(payload,options)
    assert.equal(res.status,status,JSON.stringify(res.data))
    assert.deepEqual(Object.keys(res.data).sort(),['error','ok'])
    assert.match(res.data.error,/[\u4e00-\u9fa5]/)
    return res.data
  }
  const create = (stage=0,skin=0) => ok({op:'create',stage,skin,requestId:id()})
  async function race(count=2) {
    const host = await create()
    const players = [host]
    for (let i=1;i<count;i++) {
      const p = await ok(join(host,i))
      await ok(call(p,'sync',{ready:true}))
      players.push(p)
    }
    const start = await ok(call(host,'start'))
    assert.equal(start.startAt-now,5000)
    return players
  }
  async function settled(count=2) {
    const users=await race(count)
    now+=25000
    for (const u of users) await ok(call(u,'sync',{pose:[20,0,0,194]}))
    now+=15000
    for (const u of users) await ok(call(u,'sync',{finish:31+u.seat}))
    return users
  }
  return {sqlite,db,request,ok,failure,create,race,settled,now:()=>now,advance:n=>{now+=n},sqlLog}
}

test('HTTP validation, bounded JSON body and private service errors', async t => {
  const {failure,create,ok}=setup(t)
  await failure({},404,{url:'https://local.invalid/other'})
  await failure({},405,{method:'GET'})
  await failure({},415,{type:'text/plain'})
  for (const body of ['{}','[]','null','bad json','{"op":42}','{"op":"unrecognized"}']) await failure(body,400)
  await failure('x'.repeat(2049),413)
  for (const data of [{stage:2},{skin:-1},{skin:8},{skin:3.5},{skin:'0'},{requestId:'short'}]) {
    await failure({op:'create',stage:0,skin:1,...data},400)
  }
  await failure({op:'join',code:'OOO1000',skin:0},400)
  const err=await failure({op:'create',stage:0,skin:0},503,{db:{prepare(){throw Error('private DB internals')}}})
  assert.ok(!JSON.stringify(err).includes('private'))
  const h=await create()
  for (const data of [
    {ready:1},{dnf:1},{pose:[]},{pose:'a'},{pose:[-1]},{pose:[0,'5']},
    {pose:[0, null]},{pose:Array(17).fill(0)},{pose:[121.1]},{finish:2},{finish:130},
    {finish:25,dnf:true},{finish:25,pose:[27]}
  ]) await failure(call(h,'sync',data),400)
  await failure(JSON.stringify(call(h)).slice(0,-1)+',"pose":[0,1e999]}',400)
  await ok(call(h,'sync',{pose:null,finish:null}))
})

test('Storage and member snapshots contain no nicknames, IPs, IDs or plaintext credentials', async t => {
  const {ok,sqlite}=setup(t)
  const req={op:'create',stage:1,skin:7,requestId:id(),name:'private-nickname',account:'private-account'}
  const host=await ok(req)
  const guestReq={...join(host,7),name:req.name}
  const guest=await ok(guestReq)
  assert.equal(host.seat,0)
  assert.equal(host.stage,1)
  assert.equal(host.startAt,0)
  assert.equal(guest.seat,1)
  assert.notEqual(host.key,guest.key)
  assert.equal(guest.seed,host.seed)
  assert.deepEqual(guest.members.map(m=>m.ready),[true,false])
  const dbRow=sqlite.prepare('SELECT * FROM party_room').get()
  const saved=JSON.stringify(dbRow)
  const publicView=JSON.stringify(await ok(call(host)))
  for (const token of [req.requestId,guestReq.requestId,host.key,guest.key,req.name,req.account,'192.0.2.45']) {
    assert.ok(!saved.includes(token))
    assert.ok(!publicView.includes(token))
  }
  assert.ok(!publicView.includes(dbRow.salt))
  assert.ok(!publicView.includes(dbRow.owner))
})

test('Private requestId retries are idempotent under parallel create and join calls', async t => {
  const {ok,sqlite}=setup(t)
  const req={op:'create',stage:0,skin:6,requestId:id()}
  const hosts=await Promise.all(Array.from({length:12},()=>ok(req)))
  const host=hosts[0]
  assert.ok(hosts.every(u=>u.code===host.code&&u.key===host.key&&u.seat===0))
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,1)
  const req2=join(host,7,'0f'.repeat(16))
  const users=await Promise.all(Array.from({length:12},()=>ok(req2)))
  assert.ok(users.every(u=>u.seat===1&&u.key===users[0].key))
  assert.equal((await ok(call(host))).members.length,2)
  const reconnect=await ok(call(users[0],'join'))
  assert.equal(reconnect.key,users[0].key)
  assert.equal(reconnect.seat,1)
  assert.equal((await ok({...req2,skin:2})).members[1].skin,7)
})

test('No retry token is required, and parallel join cannot overbook the three guest seats', async t => {
  const {request,ok,failure}=setup(t)
  const h=await ok({op:'create',stage:1,skin:1})
  const requests=Array.from({length:20},(_,i)=>request({op:'join',code:h.code.toLowerCase(),skin:i%8}))
  const arrivals=await Promise.all(requests)
  const guests=arrivals.filter(r=>r.status===200).map(r=>r.data)
  assert.deepEqual(guests.map(p=>p.seat).sort(),[1,2,3])
  assert.equal(new Set(guests.map(p=>p.key)).size,3)
  assert.equal(arrivals.filter(r=>r.status===409).length,17)
  assert.equal((await ok(call(h))).members.length,4)
  const g=guests[1]
  await ok(call(g,'leave'))
  const replacement=await ok(join(h,4))
  assert.equal(replacement.seat,g.seat)
  assert.notEqual(replacement.key,g.key)
  await failure(call(g),403)
})

test('Keys are room-bound, guests cannot impersonate another seat or start, readiness is mandatory', async t => {
  const {create,ok,failure}=setup(t)
  const a=await create(0,2), b=await create(1,4)
  await failure(call(a,'start'),409)
  await failure(call(a,'sync',{code:b.code}),403)
  await failure(call(a,'sync',{key:'0'.repeat(64)}),403)
  await failure(call(a,'join',{key:'123'}),403)
  const guest=await ok(join(a,0))
  await failure(call(guest,'start',{seat:0}),403)
  await failure(call(a,'start'),409)
  const updated=await ok(call(guest,'sync',{seat:0,ready:true,skin:7,stage:1,members:[]}))
  assert.equal(updated.seat,1)
  assert.deepEqual(updated.members.map(m=>m.skin),[2,0])
  assert.equal(updated.stage,0)
  await ok(call(guest,'sync',{ready:false}))
  await failure(call(a,'start'),409)
  await failure(call(guest,'sync',{dnf:true}),409)
})

test('The start lock is atomic, lasts five seconds and blocks late enrollment', async t => {
  const {create,ok,failure,now,advance}=setup(t)
  const host=await create(), guestReq=join(host,2), guest=await ok(guestReq)
  await ok(call(guest,'sync',{ready:true}))
  const starts=await Promise.all(Array.from({length:12},()=>ok(call(host,'start'))))
  const startAt=now()+5000
  assert.ok(starts.every(start=>start.startAt===startAt))
  advance(2200)
  await failure(join(host),409)
  await failure(call(guest,'sync',{finish:32}),409)
  assert.equal((await ok(call(host,'start'))).startAt,startAt)
  assert.equal((await ok(guestReq)).key,guest.key)
  assert.ok((await ok(call(guest,'sync',{ready:false}))).members[1].ready)
  advance(3100)
  assert.equal((await ok(call(guest,'join'))).seat,1)
})

test('Concurrent arrival or departure cannot create a race with an unready player', async t => {
  const {request,ok,create}=setup(t)
  for (const action of ['arrival','departure']) {
    const h=await create(),g=await ok(join(h,1))
    await ok(call(g,'sync',{ready:true}))
    const [start,other]=await Promise.all([
      request(call(h,'start')),request(action==='arrival'?join(h,4):call(g,'leave'))
    ])
    const state=await ok(call(h))
    if (start.status===200) {
      assert.equal(state.members.length,2)
      assert.ok(state.members.every(u=>u.ready))
      if (action==='arrival') assert.equal(other.status,409)
      else assert.ok(state.members[1].dnf)
    } else {
      assert.equal(start.status,409)
      assert.equal(state.startAt,0)
      assert.equal(state.members.length,action==='arrival'?3:1)
    }
  }
})

test('Stale guests release their seats and an absent owner cannot leave an immortal lobby', async t => {
  const {create,ok,failure,advance,sqlite}=setup(t)
  const h=await create(),g1=await ok(join(h)),g2=await ok(join(h))
  advance(20000)
  await ok(call(g2,'sync',{ready:true}))
  advance(10001)
  const list=await ok(call(h))
  assert.deepEqual(list.members.map(m=>m.seat),[0,2])
  await failure(call(g1),410)
  const newcomer=await ok(join(h,3))
  assert.equal(newcomer.seat,1)
  await failure(call(h,'start'),409)
  advance(90000)
  await failure(call(newcomer),404)
  await failure(join(h),404)
  await create()
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,1)
})

test('Lobby heartbeat cannot extend a room beyond 15 minutes, an active race never exceeds 20', async t => {
  const {create,ok,failure,advance,sqlite}=setup(t)
  const h=await create()
  for (let i=0;i<14;i++) { advance(60000); await ok(call(h)) }
  advance(59000)
  const g=await ok(join(h))
  await ok(call(g,'sync',{ready:true}))
  await ok(call(h,'start'))
  const row=sqlite.prepare('SELECT expires,created FROM party_room').get()
  assert.equal(row.expires-row.created,1199000)
  advance(300000)
  await failure(call(h),404)
  const lobby=await create()
  for (let i=0;i<14;i++) { advance(60000);await ok(call(lobby)) }
  advance(60000)
  await failure(call(lobby),404)
})

test('Lobby owner departure closes the room, other keys are unusable', async t=>{
  const {create,ok,failure}=setup(t)
  const host=await create(),g=await ok(join(host))
  assert.deepEqual((await ok(call(host,'leave'))).members,[])
  await failure(call(g),404)
  await failure(join(host),404)
})

test('Four concurrent pose streams keep their own samples, discard past packets and fit one normal query per sync', async t=>{
  const {race,ok,advance,sqlLog}=setup(t)
  const players=await race(4)
  advance(5000)
  sqlLog.length=0
  for(let n=0;n<72;n++){
    await Promise.all(players.map((u,i)=>ok(call(u,'sync',{
      pose:[n/2,10*i,n*4.25,-1.12345,1,2,3,4,5,6,7,8,9,10,11,12]
    }))))
    advance(500)
  }
  assert.equal(sqlLog.length,288)
  assert.ok(sqlLog.every(s=>s.startsWith('UPDATE party_room')))
  const state=await ok(call(players[1],'sync',{pose:[3,-99,-99]}))
  for(const p of state.members) {
    assert.deepEqual(p.pose.slice(0,4),[35.5,10*p.seat,71*4.25,-1.12345])
    assert.equal(p.pose.length,16)
  }
  const future=await ok(call(players[1],'sync',{pose:[99,1]}))
  assert.deepEqual(future.members[1].pose,state.members[1].pose)
})

test('Sensible clock skew, immutable finishes, and leaving an active room does not cancel it', async t=>{
  const {race,ok,advance,failure}=setup(t)
  const [host,p1,p2]=await race(3)
  advance(5000+18000)
  await Promise.all([host,p1,p2].map(u=>ok(call(u,'sync',{pose:[18,10]}))))
  await failure(call(host,'sync',{finish:30}),409)
  await failure(call(host,'sync',{finish:16}),409)
  advance(14000)
  const finish=await ok(call(host,'sync',{finish:33.75,pose:[33.75,337]}))
  assert.equal(finish.members[0].finish,33.75)
  const second=await ok(call(host,'sync',{finish:32,pose:[32.1,400]}))
  assert.equal(second.members[0].finish,33.75)
  assert.deepEqual(second.members[0].pose,[33.75,337])
  const left=await ok(call(host,'leave'))
  assert.equal(left.members[0].finish,33.75)
  assert.equal(left.members[0].dnf,false)
  await ok(call(p1,'leave'))
  const retry=await ok(call(p1,'sync',{finish:32}))
  assert.ok(retry.members[1].dnf)
  assert.equal(retry.members[1].finish,null)
  const end=await ok(call(p2,'sync',{finish:31.9}))
  assert.equal(end.members[2].finish,31.9)
})

test('Disconnect timeouts stay final and late network packets have four seconds of grace', async t=>{
  const {race,ok,advance}=setup(t)
  const [host,missing,slow,late]=await race(4)
  advance(5000)
  for(let i=0;i<6;i++){
    advance(20000)
    await Promise.all([host,slow,late].map(u=>ok(call(u))))
  }
  const state=await ok(call(host))
  assert.ok(state.members[1].dnf)
  const absent=await ok(call(missing,'sync',{finish:120}))
  assert.ok(absent.members[1].dnf && !absent.members[1].finish)
  advance(3900)
  const timely=await ok(call(slow,'sync',{finish:119.97}))
  assert.equal(timely.members[2].finish,119.97)
  advance(100)
  const expired=await ok(call(late,'sync',{finish:119.98}))
  assert.ok(expired.members[3].dnf && !expired.members[3].finish)
  assert.ok(expired.members[0].dnf)
  assert.equal(expired.members[2].finish,119.97)
})

test('Retried start cannot revive a host that went offline during a race', async t=>{
  const {race,ok,advance}=setup(t)
  const [host,guest]=await race()
  advance(20000)
  await ok(call(guest))
  advance(12000)
  const idle=await ok(call(guest))
  assert.equal(idle.members[0].dnf,true)
  const again=await ok(call(host,'start'))
  assert.equal(again.startAt,idle.startAt)
  assert.equal(again.members[0].dnf,true)
  const stale=await ok(call(host,'sync',{finish:27}))
  assert.equal(stale.members[0].finish,null)
  assert.equal(stale.members[0].dnf,true)
  assert.equal(stale.members[1].dnf,false)
})

test('Only the old owner can schedule a rematch, after every runner has a result', async t=>{
  const {create,race,ok,failure,advance}=setup(t)
  await failure(again(await create()),409)
  const [host,guest]=await race()
  await failure(again(host),409)
  for (const invalid of [{stage:2},{stage:'0'},{skin:-1},{skin:8},{requestId:null},{requestId:'short'}]) {
    await failure({...again(host),...invalid},400)
  }
  advance(25000)
  await ok(call(host,'sync',{finish:20}))
  await failure(again(host),409)
  await failure(again(guest),403)
  await failure({...again(host),key:'a'.repeat(64)},403)
  const left=await ok(call(guest,'leave'))
  assert.equal(left.members[1].dnf,true)
  assert.ok(!left.hostGone)
  const child=await ok(again(host))
  const old=await ok(call(guest))
  assert.equal(old.nextCode,child.code)
  assert.ok(old.members[1].dnf)
  assert.equal(old.members[0].finish,20)
})

test('The entire group can follow a fresh code, but only the owner receives its new key', async t=>{
  const {settled,ok,failure,sqlite,now}=setup(t)
  const [host,...guests]=await settled(4)
  const original=await ok(call(host))
  const req=again(host,1,6)
  const next=await ok(req)
  assert.notEqual(next.code,host.code)
  assert.notEqual(next.seed,host.seed)
  assert.notEqual(next.key,host.key)
  assert.equal(next.stage,1)
  assert.equal(next.seat,0)
  assert.equal(next.startAt,0)
  assert.deepEqual(next.members,[{seat:0,skin:6,ready:true,seen:now(),pose:null,finish:null,dnf:false}])
  const row=sqlite.prepare('SELECT * FROM party_room WHERE code=?').get(next.code)
  const records=JSON.stringify(sqlite.prepare('SELECT * FROM party_room').all())
  for(const secret of [req.requestId,host.key,next.key,...guests.map(g=>g.key)]) {
    assert.ok(!records.includes(secret))
  }
  for(const user of [host,...guests]){
    const state=await ok(call(user))
    assert.equal(state.nextCode,next.code)
    assert.equal(state.code,original.code)
    assert.equal(state.seed,original.seed)
    assert.equal(state.startAt,original.startAt)
    assert.deepEqual(state.members,original.members)
    assert.ok(!state.hostGone)
    for(const secret of [host.key,next.key,req.requestId,row.salt,row.request_hash,row.owner]) {
      assert.ok(!JSON.stringify(state).includes(secret))
    }
    await failure(call(user,'sync',{code:next.code}),403)
  }
  await failure(call(next,'sync',{code:host.code}),403)
  await failure({...req,key:guests[0].key},403)
  for(const guest of guests){
    const joined=await ok(join(next,guest.seat))
    assert.notEqual(joined.key,guest.key)
    assert.equal(joined.members[joined.seat].ready,false)
    await ok(call(joined,'sync',{ready:true}))
  }
  assert.equal((await ok(call(next,'start'))).members.length,4)
  assert.equal((await ok(req)).key,next.key)
})

test('Parallel rematch clicks and a lost acknowledgement lead to exactly one lobby', async t=>{
  const {settled,ok,failure,db,sqlite,advance}=setup(t)
  const [owner,guest]=await settled()
  const request=again(owner)
  const lost={...db, async batch(queries){await db.batch(queries);throw Error('lost acknowledgement')}}
  await failure(request,503,{db:lost})
  const linked=await ok(call(guest))
  assert.ok(linked.nextCode)
  const responses=await Promise.all(Array.from({length:16},(_,i)=>ok(i%2?request:again(owner,0,3))))
  assert.equal(new Set(responses.map(r=>r.key)).size,1)
  assert.ok(responses.every(r=>r.code===linked.nextCode&&r.stage===1&&r.members[0].skin===7))
  const child=responses[0]
  advance(400)
  await ok(join(child))
  const retry=await ok(request)
  assert.equal(retry.members.length,2)
  assert.equal(retry.key,child.key)
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,2)
})

test('Concurrent fresh requests with different IDs cannot allocate multiple next rooms', async t=>{
  const {settled,ok,sqlite}=setup(t)
  const [host,guest]=await settled()
  const req=again(host)
  const fresh=await Promise.all(Array.from({length:20},(_,i)=>ok(i%2?req:again(host,0,i%8))))
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,2)
  const room=fresh[0]
  assert.ok(fresh.every(u=>u.code===room.code&&u.key===room.key&&u.seed===room.seed&&u.stage===room.stage))
  assert.equal((await ok(call(guest))).nextCode,room.code)
})

test('A recycled random code is retried and a repeated seed is replaced', async t=>{
  const {settled,ok,sqlite}=setup(t)
  const [host,guest]=await settled()
  const random=crypto.getRandomValues.bind(crypto)
  let attempts=0
  t.mock.method(crypto,'getRandomValues',bytes=>{
    if(bytes instanceof Uint8Array && bytes.length===16){
      // Force an INSERT conflict, then choose a distinct valid code.
      const code=++attempts===1 ? host.code : (host.code==='AAAAAAA'?'CCCCCCC':'AAAAAAA')
      bytes.set([...code].map(c=>'ACDEFGHJKMNPQRTUVWXY34679'.indexOf(c)))
      return bytes
    }
    if(bytes instanceof Uint32Array && bytes.length===1) return bytes.fill(host.seed)
    return random(bytes)
  })
  const child=await ok(again(host))
  assert.equal(attempts,2)
  assert.notEqual(child.code,host.code)
  assert.notEqual(child.seed,host.seed)
  assert.equal((await ok(call(guest))).nextCode,child.code)
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,2)
})

test('A failed transaction publishes neither an orphan room nor a broken link, and can be retried', async t=>{
  const {settled,ok,failure,sqlite,db}=setup(t)
  const [host,guest]=await settled()
  const req=again(host)
  const fail={...db, batch:statements=>db.batch([statements[0],{execute(){throw Error('interrupted')}}])}
  await failure(req,503,{db:fail})
  const first=await ok(call(guest))
  assert.ok(!first.nextCode&&!first.hostGone)
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,1)
  const retry=await ok(req)
  assert.equal((await ok(call(guest))).nextCode,retry.code)
})

test('Explicit owner departure is visible, but a guest departure or forfeit cannot close the rematch', async t=>{
  const {settled,ok,failure}=setup(t)
  const [host,g1,g2]=await settled(3)
  const guestLeft=await ok(call(g1,'leave'))
  assert.equal(guestLeft.members[1].finish,32)
  const guestView=await ok(call(g2,'sync',{hostGone:true,leave:true,nextCode:'AAAAAAA'}))
  assert.ok(!guestView.hostGone&&!guestView.nextCode)
  const gone=await ok(call(host,'leave'))
  assert.equal(gone.members[0].finish,31)
  assert.ok(gone.hostGone)
  const remaining=await ok(call(g2))
  assert.ok(remaining.hostGone&&!remaining.nextCode)
  await failure(again(host),410)
  const [h2]=await settled()
  await ok(call(h2,'sync',{dnf:true}))
  await ok(again(h2))
})

test('Old-room leave after handoff cannot close the new lobby, a closed successor cannot be revived', async t=>{
  const {settled,ok,failure,sqlite}=setup(t)
  const [host,guest]=await settled()
  const request=again(host)
  const child=await ok(request)
  await ok(call(host,'leave'))
  const old=await ok(call(guest))
  assert.equal(old.nextCode,child.code)
  assert.ok(!old.hostGone)
  assert.equal((await ok(call(child))).members.length,1)
  await ok(call(child,'leave'))
  const closed=await ok(call(guest))
  assert.ok(closed.hostGone&&!closed.nextCode)
  await failure(request,410)
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,1)
})

test('Simultaneous leave and rematch resolve to one consistent outcome', async t=>{
  const {settled,ok,request,sqlite}=setup(t)
  const [host,guest]=await settled()
  const [a,b]=await Promise.all([request(again(host)),request(call(host,'leave'))])
  assert.equal(b.status,200)
  const state=await ok(call(guest))
  if(a.status===200){
    assert.equal(state.nextCode,a.data.code)
    assert.ok(!state.hostGone)
  }else{
    assert.equal(a.status,410)
    assert.ok(state.hostGone&&!state.nextCode)
  }
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n,a.status===200?2:1)
})

test('An offline racer becomes DNF at the existing cutoff and cannot restore a linked result', async t=>{
  const {race,advance,ok,failure}=setup(t)
  const [host,offline]=await race()
  advance(25000)
  await ok(call(host,'sync',{finish:20}))
  advance(4999)
  await failure(again(host),409)
  advance(1)
  const child=await ok(again(host))
  const delayed=await ok(call(offline,'sync',{finish:23}))
  assert.ok(delayed.members[1].dnf)
  assert.equal(delayed.members[1].finish,null)
  assert.equal(delayed.nextCode,child.code)
})

test('A connected group with no finishers can rematch only after the final grace period', async t=>{
  const {race,advance,ok,failure}=setup(t)
  const [owner,guest]=await race()
  advance(5000)
  for(let i=0;i<6;i++){
    advance(20000)
    for(const player of [owner,guest]) await ok(call(player))
  }
  advance(3999)
  await failure(again(owner),409)
  advance(1)
  const child=await ok(again(owner))
  const results=await ok(call(guest,'sync',{finish:120}))
  assert.ok(results.members.every(m=>m.finish===null&&m.dnf))
  assert.equal(results.nextCode,child.code)
})

test('Each room expires independently and its old code can never redirect to an unrelated lobby', async t=>{
  const {settled,ok,failure,advance,sqlite}=setup(t)
  const [host,guest]=await settled()
  const first=again(host)
  const child=await ok(first)
  const prior=sqlite.prepare('SELECT expires FROM party_room WHERE code=?').get(host.code)
  advance(90001)
  const expired=await ok(call(guest))
  assert.ok(expired.hostGone&&!expired.nextCode)
  await failure(first,410)
  assert.equal(sqlite.prepare('SELECT expires FROM party_room WHERE code=?').get(host.code).expires,prior.expires)
  // Simulate recycling a public code while the previous results are still live.
  sqlite.prepare('UPDATE party_room SET request_hash=?,expires=? WHERE code=?')
    .run('different-room',prior.expires,child.code)
  const recycled=await ok(call(guest))
  assert.ok(!recycled.nextCode&&recycled.hostGone)
  await failure(first,410)
})

test('Linked lobbies outlive expired results and can themselves start another race', async t=>{
  const {settled,ok,failure,advance,sqlite}=setup(t)
  const [host,guest]=await settled()
  advance(235000)
  const child=await ok(again(host,1,5))
  assert.equal((await ok(call(guest))).nextCode,child.code)
  advance(26000)
  await failure(call(guest),404)
  await failure(again(host),404)
  assert.equal((await ok(call(child))).seat,0)
  const nextGuest=await ok(join(child))
  await ok(call(nextGuest,'sync',{ready:true}))
  await ok(call(child,'start'))
  advance(25000)
  await ok(call(child,'sync',{dnf:true}))
  await ok(call(nextGuest,'sync',{finish:20}))
  const third=await ok(again(child,0,3))
  assert.equal(third.stage,0)
  assert.equal(third.members.length,1)
  assert.equal(third.members[0].skin,3)
  assert.equal((await ok(call(nextGuest))).nextCode,third.code)
  assert.notEqual(child.key,third.key)
  assert.equal(sqlite.prepare('SELECT COUNT(*) n FROM party_room WHERE expires<=created+1200000').get().n,
    sqlite.prepare('SELECT COUNT(*) n FROM party_room').get().n)
})
