// server.mjs
var CODEBOOK = "ACDEFGHJKMNPQRTUVWXY34679";
var CODE_SIZE = 7;
var LOBBY_MS = 15 * 6e4;
var HOST_GRACE = 9e4;
var GUEST_GRACE = 3e4;
var RACE_GRACE = 25e3;
var COUNTDOWN = 5e3;
var ACTIVE_MS = 5 * 6e4;
var TIME_LIMIT = 120;
var FINISH_GRACE = 4e3;
var CLOCK_ALLOWANCE = 2e3;
var BODY_LIMIT = 2048;
var encoder = new TextEncoder();
var Rejection = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
function reject(status, message) {
  throw new Rejection(status, message);
}
function reply(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff"
    }
  });
}
async function bodyOf(request) {
  if (new URL(request.url).pathname !== "/api/party") reject(404, "\u63A5\u53E3\u4E0D\u5B58\u5728");
  if (request.method !== "POST") reject(405, "\u8BF7\u4F7F\u7528 POST");
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    reject(415, "\u9700\u8981 JSON \u8BF7\u6C42");
  }
  if (!request.body) reject(400, "\u7F3A\u5C11\u8BF7\u6C42\u5185\u5BB9");
  if (Number(request.headers.get("content-length")) > BODY_LIMIT) reject(413, "\u8BF7\u6C42\u8FC7\u957F");
  const reader = request.body.getReader();
  const bytes = new Uint8Array(BODY_LIMIT);
  let offset = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (offset + value.byteLength > BODY_LIMIT) {
      await reader.cancel().catch(() => {
      });
      reject(413, "\u8BF7\u6C42\u8FC7\u957F");
    }
    bytes.set(value, offset);
    offset += value.byteLength;
  }
  let data;
  try {
    data = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, offset)));
  } catch {
    reject(400, "\u8BF7\u6C42\u5185\u5BB9\u6709\u8BEF");
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) reject(400, "\u8BF7\u6C42\u5185\u5BB9\u6709\u8BEF");
  return data;
}
function roomCode() {
  const limit = Math.floor(256 / CODEBOOK.length) * CODEBOOK.length;
  let code = "";
  do {
    for (const byte of crypto.getRandomValues(new Uint8Array(16))) {
      if (byte < limit) code += CODEBOOK[byte % CODEBOOK.length];
      if (code.length === CODE_SIZE) return code;
    }
  } while (true);
}
function hex(bytes) {
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}
function randomKey() {
  return hex(crypto.getRandomValues(new Uint8Array(32)));
}
async function digest(text) {
  return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(text))));
}
function requestId(data) {
  if (data.requestId == null) return null;
  const id = data.requestId;
  if (typeof id !== "string" || !/^(?:[0-9a-f]{16,64}|[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/i.test(id)) {
    reject(400, "\u8BF7\u6C42\u6807\u8BC6\u65E0\u6548");
  }
  return id.toLowerCase().replaceAll("-", "");
}
async function issue(op, salt, id) {
  return id ? digest(op + ":" + salt + ":" + id) : randomKey();
}
async function address(code, key) {
  if (typeof key !== "string" || !/^[a-f0-9]{64}$/.test(key)) reject(403, "\u5EA7\u4F4D\u51ED\u8BC1\u65E0\u6548");
  return "$.k" + await digest("seat:" + code + ":" + key);
}
function codeOf(data) {
  const code = typeof data.code === "string" ? data.code.trim().toUpperCase() : "";
  if (code.length !== CODE_SIZE || ![...code].every((c) => CODEBOOK.includes(c))) reject(400, "\u623F\u95F4\u7801\u65E0\u6548");
  return code;
}
function skinOf(data) {
  if (!Number.isInteger(data.skin) || data.skin < 0 || data.skin > 7) reject(400, "\u89D2\u8272\u65E0\u6548");
  return data.skin;
}
var select = "SELECT * FROM party_room WHERE code = ?1";
var first = (db, sql, ...values) => db.prepare(sql).bind(...values).first();
function validRoom(room, now) {
  if (!room || room.expires <= now) reject(404, "\u623F\u95F4\u4E0D\u5B58\u5728\u6216\u5DF2\u8FC7\u671F");
}
function occupant(room, path, now) {
  validRoom(room, now);
  const p = JSON.parse(room.members)[path.slice(2)];
  if (!p) reject(403, "\u5EA7\u4F4D\u51ED\u8BC1\u65E0\u6548");
  if (!room.start_at && p.seat && now - p.seen >= GUEST_GRACE) reject(410, "\u5EA7\u4F4D\u5DF2\u91CA\u653E\uFF0C\u8BF7\u91CD\u65B0\u52A0\u5165");
  return p;
}
function timeout(start2, p, now) {
  return !!start2 && (now >= start2 + TIME_LIMIT * 1e3 + FINISH_GRACE || now - Math.max(start2, p.seen) >= RACE_GRACE);
}
function snapshot(room, path, now, key, knownSeat, closed = false, nextCode) {
  const seat = knownSeat ?? occupant(room, path, now).seat;
  const startAt = room.start_at;
  const records = JSON.parse(room.members);
  const owner = records[room.owner.slice(2)];
  const members = closed ? [] : Object.values(records).filter((p) => startAt || !p.seat || now - p.seen < GUEST_GRACE).sort((a, b) => a.seat - b.seat).map((p) => ({
    seat: p.seat,
    skin: p.skin,
    ready: !!p.ready,
    seen: p.seen,
    pose: p.pose,
    finish: p.finish,
    dnf: p.finish == null && (!!p.dnf || !!owner.nextCode || timeout(startAt, p, now))
  }));
  const result = {
    ok: true,
    code: room.code,
    seat,
    stage: room.stage,
    seed: room.seed,
    now,
    startAt,
    members
  };
  if (key) result.key = key;
  if (nextCode) result.nextCode = nextCode;
  else if (owner.gone || nextCode === null) result.hostGone = true;
  return reply(result);
}
var nextSweep = 0;
async function sweep(db, now, create2) {
  if (!create2 && now < nextSweep) return;
  nextSweep = now + 6e4;
  await db.prepare(`DELETE FROM party_room WHERE code IN (
    SELECT code FROM party_room WHERE expires <= ?1 ORDER BY expires LIMIT 128
  )`).bind(now).run();
}
var createSQL = `INSERT INTO party_room
  (code,stage,seed,created,expires,owner,salt,request_hash,members)
  VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)
  ON CONFLICT DO NOTHING RETURNING *`;
async function create(db, data, now) {
  if (data.stage !== 0 && data.stage !== 1) reject(400, "\u8D5B\u9053\u65E0\u6548");
  const skin = skinOf(data);
  const id = requestId(data);
  const requestHash = id ? await digest("create-id:" + id) : null;
  const salt = randomKey();
  const key = await issue("create", salt, id);
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  for (let i = 0; i < 5; ++i) {
    const code = roomCode();
    const owner = await address(code, key);
    const members = JSON.stringify({
      [owner.slice(2)]: { seat: 0, skin, ready: 1, seen: now, pose: null, finish: null, dnf: 0 }
    });
    const room = await first(
      db,
      createSQL,
      code,
      data.stage,
      seed,
      now,
      now + HOST_GRACE,
      owner,
      salt,
      requestHash,
      members
    );
    if (room) return snapshot(room, owner, now, key);
    if (id) {
      const prior = await first(db, "SELECT * FROM party_room WHERE request_hash = ?1", requestHash);
      if (prior) {
        validRoom(prior, now);
        const previousKey = await issue("create", prior.salt, id);
        return snapshot(prior, await address(prior.code, previousKey), now, previousKey);
      }
    }
  }
  reject(503, "\u623F\u95F4\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
var member = (prop) => "json_extract(members, ?2 || '." + prop + "')";
var seen = member("seen");
var ready = member("ready");
var finished = member("finish");
var dnf = member("dnf");
var authorized = `code = ?1 AND expires > ?3 AND json_type(members, ?2) = 'object'
  AND (start_at > 0 OR owner = ?2 OR ${seen} > ?3 - ${GUEST_GRACE})`;
var guest = "json_extract(m.value, '$.seat') > 0";
var live = `(NOT (${guest}) OR json_extract(m.value, '$.seen') > ?3 - ${GUEST_GRACE})`;
var liveMembers = `(SELECT json_group_object(m.key,json(m.value))
  FROM json_each(party_room.members) AS m WHERE ${live})`;
var activeCount = `(SELECT COUNT(*) FROM json_each(party_room.members) AS m WHERE ${live})`;
var freeSeat = `(SELECT MIN(column1) FROM (VALUES(1),(2),(3))
  WHERE column1 NOT IN (SELECT json_extract(m.value,'$.seat')
    FROM json_each(party_room.members) AS m WHERE ${live}))`;
var joinSQL = `UPDATE party_room SET members = json_set(${liveMembers}, ?2, json_object(
    'seat', ${freeSeat}, 'skin', ?4, 'ready', 0, 'seen', ?3, 'pose', NULL, 'finish', NULL, 'dnf', 0))
  WHERE code = ?1 AND expires > ?3 AND start_at = 0
    AND ${activeCount} < 4 AND json_type(members,?2) IS NULL
  RETURNING *`;
async function join(db, data, now, code) {
  if (data.key != null && data.key !== "") {
    return sync(db, {}, now, code, await address(code, data.key), data.key);
  }
  const skin = skinOf(data), id = requestId(data);
  let salt;
  if (id) {
    const room2 = await first(db, "SELECT salt,expires FROM party_room WHERE code = ?1", code);
    validRoom(room2, now);
    salt = room2.salt;
  }
  const key = await issue("join", salt, id);
  const path = await address(code, key);
  const room = await first(db, joinSQL, code, path, now, skin);
  if (room) return snapshot(room, path, now, key);
  const prior = await first(db, select, code);
  validRoom(prior, now);
  if (JSON.parse(prior.members)[path.slice(2)]) return sync(db, {}, now, code, path, key);
  if (prior.start_at) reject(409, "\u6BD4\u8D5B\u5DF2\u5F00\u59CB");
  reject(409, "\u623F\u95F4\u5DF2\u6EE1");
}
var startSQL = `UPDATE party_room SET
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
  ) RETURNING *`;
async function start(db, now, code, path) {
  const room = await first(db, startSQL, code, path, now);
  if (room) return snapshot(room, path, now);
  const prior = await first(db, select, code);
  const p = occupant(prior, path, now);
  if (p.seat !== 0) reject(403, "\u53EA\u6709\u623F\u4E3B\u53EF\u4EE5\u5F00\u59CB");
  const anyone = Object.values(JSON.parse(prior.members)).some((m) => m.seat && now - m.seen < GUEST_GRACE);
  reject(409, anyone ? "\u7B49\u5F85\u6240\u6709\u9009\u624B\u51C6\u5907" : "\u81F3\u5C11\u9700\u8981\u4E24\u540D\u9009\u624B");
}
var raceClock = "(start_at > 0 AND ?3 >= start_at)";
var stale = `(start_at > 0 AND (
   json_extract(members,owner || '.nextCode') IS NOT NULL OR
   ?3 >= start_at + ${TIME_LIMIT * 1e3 + FINISH_GRACE} OR
   ?3 >= max(start_at,${seen}) + ${RACE_GRACE}
))`;
var terminal = `(${finished} IS NOT NULL OR ${dnf}=1 OR ${stale})`;
var canRace = `(${raceClock} AND NOT ${terminal})`;
var syncSQL = `UPDATE party_room SET
    expires = CASE WHEN start_at=0 AND owner=?2
      THEN min(created+${LOBBY_MS},max(expires,?3+${HOST_GRACE})) ELSE expires END,
    members = json_set(CASE WHEN ?8=1 AND owner=?2
      AND json_extract(members,owner || '.nextCode') IS NULL
      THEN json_set(members,owner || '.gone',1) ELSE members END,
      ?2 || '.seen',max(${seen},?3),
      ?2 || '.ready', CASE WHEN start_at=0 AND owner<>?2 AND ?4 IS NOT NULL AND ?3>=${seen}
        THEN ?4 ELSE ${ready} END,
      ?2 || '.pose', json(CASE WHEN ?5 IS NOT NULL AND ${canRace}
        AND json_extract(?5,'$[0]') >= coalesce(${member("pose[0]")},-1)
        AND json_extract(?5,'$[0]')*1000 <= ?3-start_at+${CLOCK_ALLOWANCE}
        THEN ?5 ELSE ${member("pose")} END),
      ?2 || '.finish', CASE WHEN ?6 IS NOT NULL AND ${canRace} THEN ?6 ELSE ${finished} END,
      ?2 || '.dnf', CASE WHEN ${finished} IS NOT NULL THEN 0
        WHEN ${stale} OR ?7=1 THEN 1 ELSE ${dnf} END
    )
  WHERE ${authorized}
    AND (?7=0 OR start_at>0)
    AND (?6 IS NULL OR ${terminal} OR (${raceClock}
      AND ?6*1000<=?3-start_at+${CLOCK_ALLOWANCE}
      AND ?6 + 0.5 >= coalesce(${member("pose[0]")},0)))
  RETURNING *`;
async function sync(db, data, now, code, path, key, leaving = false) {
  if (data.ready != null && typeof data.ready !== "boolean") reject(400, "\u51C6\u5907\u72B6\u6001\u65E0\u6548");
  if (data.dnf != null && typeof data.dnf !== "boolean") reject(400, "\u5F03\u8D5B\u72B6\u6001\u65E0\u6548");
  const pose = data.pose ?? null;
  if (pose !== null && (!Array.isArray(pose) || !pose.length || pose.length > 16 || !pose.every(Number.isFinite) || pose[0] < 0 || pose[0] > TIME_LIMIT + 0.5)) reject(400, "\u4F4D\u7F6E\u6570\u636E\u65E0\u6548");
  const finish = data.finish ?? null;
  if (finish !== null && (!Number.isFinite(finish) || finish < 15 || finish > TIME_LIMIT + 0.5 || data.dnf || pose && pose[0] > finish + 0.5)) reject(400, "\u6210\u7EE9\u6570\u636E\u65E0\u6548");
  const room = await first(
    db,
    syncSQL,
    code,
    path,
    now,
    data.ready == null ? null : Number(data.ready),
    pose === null ? null : JSON.stringify(pose),
    finish,
    data.dnf ? 1 : 0,
    Number(leaving)
  );
  if (room) {
    if (!room.start_at) return snapshot(room, path, now, key);
    const host = JSON.parse(room.members)[room.owner.slice(2)];
    if (!host.nextCode) return snapshot(room, path, now, key);
    const next = await first(
      db,
      "SELECT code FROM party_room WHERE code=?1 AND request_hash=?2 AND expires>?3",
      host.nextCode,
      host.nextHash,
      now
    );
    return snapshot(room, path, now, key, void 0, false, next?.code ?? null);
  }
  const prior = await first(db, select, code);
  occupant(prior, path, now);
  if (!prior.start_at || now < prior.start_at) reject(409, "\u6BD4\u8D5B\u5C1A\u672A\u5F00\u59CB");
  reject(409, "\u6210\u7EE9\u4E0E\u6BD4\u8D5B\u65F6\u95F4\u4E0D\u7B26");
}
var closeSQL = `DELETE FROM party_room WHERE ${authorized}
  AND owner=?2 AND start_at=0 RETURNING *`;
var dropSQL = `UPDATE party_room SET members=json_remove(members,?2)
  WHERE ${authorized} AND owner<>?2 AND start_at=0 RETURNING *`;
async function leave(db, now, code, path) {
  const prior = await first(db, select, code);
  const p = occupant(prior, path, now);
  if (!prior.start_at) {
    const room = await first(db, p.seat === 0 ? closeSQL : dropSQL, code, path, now);
    if (room) return snapshot(room, path, now, void 0, p.seat, p.seat === 0);
  }
  return sync(db, { dnf: true }, now, code, path, void 0, true);
}
var canRematch = `code=?1 AND owner=?2 AND expires>?3 AND start_at>0 AND start_at<=?3
  AND json_extract(members,owner || '.gone') IS NULL
  AND json_extract(members,owner || '.nextCode') IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM json_each(party_room.members) AS m
    WHERE json_extract(m.value,'$.finish') IS NULL
      AND json_extract(m.value,'$.dnf')=0
      AND ?3 < start_at + ${TIME_LIMIT * 1e3 + FINISH_GRACE}
      AND ?3 < max(start_at,json_extract(m.value,'$.seen')) + ${RACE_GRACE}
  )`;
var newLobbySQL = `INSERT INTO party_room
    (code,stage,seed,created,expires,owner,salt,request_hash,members)
  SELECT ?4,?5,?6,?3,?3+${HOST_GRACE},?7,?8,?9,?10 FROM party_room
  WHERE ${canRematch} ON CONFLICT DO NOTHING`;
var linkLobbySQL = `UPDATE party_room SET members=json_set(members,
    owner || '.nextCode',?4,owner || '.nextHash',?5)
  WHERE ${canRematch} AND EXISTS (
    SELECT 1 FROM party_room AS child WHERE child.code=?4 AND child.request_hash=?5
      AND child.owner=?6 AND child.expires>?3
  )`;
var linkedLobbySQL = `SELECT child.* FROM party_room AS previous
  JOIN party_room AS child
    ON child.code=json_extract(previous.members,previous.owner || '.nextCode')
    AND child.request_hash=json_extract(previous.members,previous.owner || '.nextHash')
  WHERE previous.code=?1 AND previous.owner=?2 AND previous.expires>?3 AND child.expires>?3`;
async function again(db, data, now, code, path) {
  if (data.stage !== 0 && data.stage !== 1) reject(400, "\u8D5B\u9053\u65E0\u6548");
  const skin = skinOf(data), id = requestId(data);
  if (!id) reject(400, "\u7F3A\u5C11\u8BF7\u6C42\u6807\u8BC6");
  const hash = "again:" + await digest(path + ":" + id);
  for (let attempt = 0; attempt < 5; ++attempt) {
    const prior = await first(db, select, code);
    const host = occupant(prior, path, now);
    if (prior.owner !== path || host.seat !== 0) reject(403, "\u53EA\u6709\u623F\u4E3B\u53EF\u4EE5\u518D\u8D5B");
    if (host.gone) reject(410, "\u623F\u4E3B\u5DF2\u79BB\u5F00");
    if (!prior.start_at || now < prior.start_at) reject(409, "\u6BD4\u8D5B\u5C1A\u672A\u5F00\u59CB");
    if (!host.nextCode && Object.values(JSON.parse(prior.members)).some(
      (p) => p.finish == null && !p.dnf && !timeout(prior.start_at, p, now)
    )) {
      reject(409, "\u7B49\u5F85\u6240\u6709\u9009\u624B\u5B8C\u8D5B");
    }
    const next = roomCode(), salt = randomKey();
    const owner = await address(next, await issue("again", salt, data.key));
    const rolled = crypto.getRandomValues(new Uint32Array(1))[0];
    const seed = rolled === prior.seed ? rolled + 1 >>> 0 : rolled;
    const members = JSON.stringify({
      [owner.slice(2)]: { seat: 0, skin, ready: 1, seen: now, pose: null, finish: null, dnf: 0 }
    });
    const [, , read] = await db.batch([
      db.prepare(newLobbySQL).bind(code, path, now, next, data.stage, seed, owner, salt, hash, members),
      db.prepare(linkLobbySQL).bind(code, path, now, next, hash, owner),
      db.prepare(linkedLobbySQL).bind(code, path, now)
    ]);
    const room = read.results[0];
    if (room) {
      const key = await issue("again", room.salt, data.key);
      return snapshot(room, await address(room.code, key), now, key);
    }
    if (host.nextCode) reject(410, "\u4E0B\u4E00\u5C40\u5DF2\u5173\u95ED\u6216\u8FC7\u671F");
  }
  reject(503, "\u623F\u95F4\u7E41\u5FD9\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
}
async function party(request, db) {
  try {
    const data = await bodyOf(request);
    const now = Date.now();
    if (!["create", "join", "start", "sync", "leave", "again"].includes(data.op)) reject(400, "\u64CD\u4F5C\u65E0\u6548");
    await sweep(db, now, data.op === "create");
    if (data.op === "create") return await create(db, data, now);
    const code = codeOf(data);
    if (data.op === "join") return await join(db, data, now, code);
    const path = await address(code, data.key);
    if (data.op === "start") return await start(db, now, code, path);
    if (data.op === "again") return await again(db, data, now, code, path);
    if (data.op === "leave") return await leave(db, now, code, path);
    return await sync(db, data, now, code, path);
  } catch (error) {
    if (error instanceof Rejection) return reply({ ok: false, error: error.message }, error.status);
    const message = String(error?.message || "");
    const category = !db?.prepare ? "no binding" : /no such table/i.test(message) ? "schema absent" : /json|syntax|malformed/i.test(message) ? "SQL dialect" : /constraint/i.test(message) ? "constraint" : /D1/.test(message) ? "D1 error" : "runtime";
    console.error("Party service: " + category);
    return reply({ ok: false, error: "\u623F\u95F4\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u8BD5" }, 503);
  }
}

// dist/client/index.html
var client_default = '<!doctype html>\n<html lang="zh-CN" data-rooms="yes">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">\n<meta property="og:title" content="\u8E66\u8E66\u5C9B \xB7 Bounce Bay"><meta property="og:image" content="https://bounce-bay-party.nirvana23333.chatgpt.site/assets/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">\n<meta property="og:description" content="\u8DF3\u8FC7\u65AD\u6865\uFF0C\u7FFB\u6EDA\u51B2\u523A\uFF0C\u5728\u6781\u5149\u4E0B\u62A2\u4E0B\u6700\u540E\u4E00\u679A\u661F\u5E01\u3002\u624B\u673A\u3001\u7535\u8111\u6253\u5F00\u5373\u73A9\u3002">\n<meta property="og:type" content="website">\n<meta name="theme-color" content="#37cffa">\n<meta name="description" content="\u6B22\u8FCE\u6765\u5230\u8E66\u8E66\u5C9B\uFF01\u64CD\u63A7\u5C0F\u52A8\u7269\u98DE\u8DC3\u6D77\u5C9B\uFF0C\u5728\u6674\u7A7A\u3001\u665A\u971E\u4E0E\u6781\u5149\u4E2D\u51B2\u7EBF\u593A\u51A0\u3002\u652F\u6301\u624B\u673A\u548C\u7535\u8111\u3002">\n<title>\u8E66\u8E66\u5C9B \xB7 Bounce Bay</title>\n<link rel="icon" href="assets/crown.webp">\n<link rel="preload" as="image" href="assets/bay.webp">\n<link rel="preload" href="lib/sc.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="lib/lilita.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="style.css">\n<script defer src="game.js"><\/script>\n</head>\n<body>\n<svg width="0" height="0" style="position:fixed" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">\n <defs>\n <filter id="sticker" x="-50%" y="-50%" width="200%" height="200%">\n  <feMorphology operator="dilate" radius="2.4" in="SourceAlpha" result="thick"/>\n  <feFlood flood-color="#fff"/><feComposite in2="thick" operator="in" result="border"/>\n  <feMerge><feMergeNode in="border"/><feMergeNode in="SourceGraphic"/></feMerge>\n </filter>\n </defs>\n</svg>\n<div id="game">\n <div id="bay"></div>\n <canvas id="screen" aria-label="\u8E66\u8E66\u5C9B 3D \u6E38\u620F\u753B\u9762"></canvas>\n <div id="sparkles"></div>\n <main id="lobby">\n  <h1 id="logo"><img src="assets/logo.webp" draggable="false" alt="\u8E66\u8E66\u5C9B BOUNCE BAY"></h1>\n  <div class="headbar">\n   <button class="profile" data-do="profile" aria-label="\u4E2A\u4EBA\u8D44\u6599">\n    <span class="portrait"><img id="avatar" src="assets/face0.webp" alt=""></span>\n    <span class="identity"><span><span id="name">\u6D77\u76D0\u5E03\u4E01</span><i data-icon="pencil"></i></span>\n    <span class="level"><b id="level">Lv. 1</b><span class="xp"><i id="xp"></i></span></span></span>\n   </button>\n   <div class="rightBar">\n    <button class="count" data-do="closet" aria-label="\u661F\u5E01\u548C\u8863\u6A71"><img src="assets/coin.webp" alt=""><b id="money">120</b><i data-icon="plus"></i></button>\n    <button class="count crown" data-do="records" aria-label="\u593A\u51A0\u6B21\u6570"><img src="assets/crown.webp" alt=""><b id="crowns">0</b></button>\n    <button class="circle" data-do="audio" id="audio" aria-label="\u5207\u6362\u58F0\u97F3"><i data-icon="sound"></i></button>\n    <button class="circle" data-do="settings" aria-label="\u8BBE\u7F6E"><i data-icon="gear"></i></button>\n   </div>\n  </div>\n  <nav id="rail" aria-label="\u5C9B\u4E0A\u6D3B\u52A8">\n   <button data-do="closet"><img src="assets/shirt.webp" alt=""><span>\u8863\u6A71</span></button>\n   <button data-do="records"><img src="assets/cup.webp" alt=""><span>\u6218\u7EE9</span></button>\n   <button data-do="guide"><img src="assets/guide.webp" alt=""><span>\u73A9\u6CD5</span></button>\n  </nav>\n  <button id="friendBtn" hidden data-do="room:show" aria-label="\u521B\u5EFA\u6216\u52A0\u5165\u597D\u53CB\u623F">\n    <i><img src="assets/face1.webp" alt=""><img src="assets/face0.webp" alt=""></i>\n    <span class="stroked">\u597D\u53CB\u623F</span>\n  </button>\n  <button id="pet" data-do="pet" aria-label="\u548C\u5C0F\u4F19\u4F34\u4E92\u52A8\uFF0C\u62D6\u52A8\u53EF\u4EE5\u65CB\u8F6C"></button>\n  <button class="trailer" data-do="trailer" aria-label="\u64AD\u653E\u5B9E\u673A\u9884\u544A">\n   <span class="pv"><i data-icon="play"></i></span>\n   <span class="pvtext">\u5B9E\u673A\u9884\u544A</span>\n  </button>\n  <div id="launch">\n   <button class="mode" data-do="mode">\n    <img src="assets/flags.webp" id="modeIcon" alt="">\n    <span><strong id="modeTitle">\u7ECF\u5178\u6D3E\u5BF9</strong><small id="modeDesc">12 \u4EBA \xB7 3 \u8F6E\u6DD8\u6C70</small></span>\n    <i data-icon="swap"></i>\n   </button>\n   <button id="start" data-do="start" class="gold"><span>\u5F00\u59CB\u6D3E\u5BF9</span><i class="bling"></i><i class="bling"></i></button>\n  </div>\n </main>\n <section id="hud" hidden></section>\n <section id="overlay" hidden></section>\n <div id="toast" role="status"></div>\n <div id="curtain" hidden><img src="assets/logo.webp" alt="\u8E66\u8E66\u5C9B"></div>\n <noscript>\u5F00\u542F\u6D4F\u89C8\u5668 JavaScript \u540E\u5373\u53EF\u767B\u5C9B\u3002</noscript>\n</div>\n</body>\n</html>\n';

// worker.mjs
var worker_default = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/party") {
      return await party(request, env.DB);
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }
    if (pathname === "/" || pathname === "/index.html") {
      return new Response(request.method === "HEAD" ? null : client_default, {
        headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-cache", "X-Content-Type-Options": "nosniff" }
      });
    }
    if (env.ASSETS?.fetch) return env.ASSETS.fetch(request);
    return new Response("Not found", { status: 404 });
  }
};
export {
  worker_default as default
};
