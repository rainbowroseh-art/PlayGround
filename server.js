// PAWNFALL: Rooftop Rumble — zero-dependency static + WebSocket game server.
// Serves the built game and runs authoritative online rooms with matchmaking.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { MatchSim, CONFIG, CAT_NAMES, DOG_NAMES } from './src/sim.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(ROOT, 'public');
const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const WS_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const MAX_FRAME = 16384;
const MAX_ROOM = CONFIG.teamSize * 2;
const TICK_MS = 33;
const STATE_INTERVAL = 0.05; // 20 Hz snapshots on top of a 30 Hz simulation

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' ws: wss:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "base-uri 'none'",
  "frame-ancestors 'self'",
].join('; ');

// ---------------------------------------------------------------------------
// Static files + health endpoints
// ---------------------------------------------------------------------------
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
  });
  res.end(body);
}

function serveStatic(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end('Method not allowed');
    return;
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (pathname === '/healthz') {
    return sendJson(res, 200, { ok: true, rooms: rooms.size, clients: peers.size, uptime: Math.round(process.uptime()) });
  }
  if (pathname === '/api/status') {
    let lobbies = 0;
    let playing = 0;
    for (const r of rooms.values()) {
      if (r.status === 'lobby' || r.status === 'countdown') lobbies++;
      if (r.status === 'playing') playing++;
    }
    return sendJson(res, 200, { online: peers.size, lobbies, playing, quickOpen: [...rooms.values()].some((r) => r.isPublic && r.status === 'lobby' && r.humans.size < MAX_ROOM) });
  }

  let file;
  if (pathname === '/' || pathname === '/index.html') {
    file = path.join(ROOT, 'index.html');
  } else if (pathname === '/favicon.ico' || pathname === '/favicon.svg') {
    file = path.join(PUBLIC_DIR, 'favicon.svg');
  } else if (pathname.startsWith('/public/')) {
    const resolved = path.resolve(ROOT, '.' + pathname);
    if (!resolved.startsWith(PUBLIC_DIR + path.sep)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    file = resolved;
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }
    const ext = path.extname(file).toLowerCase();
    const headers = {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'same-origin',
    };
    if (ext === '.html') headers['Content-Security-Policy'] = CSP;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(file).on('error', () => res.destroy()).pipe(res);
  });
}

const server = http.createServer(serveStatic);

// ---------------------------------------------------------------------------
// Minimal RFC 6455 WebSocket server (text frames, ping/pong, close)
// ---------------------------------------------------------------------------
function encodeFrame(payload, opcode = 0x1) {
  const len = payload.length;
  let header;
  if (len < 126) {
    header = Buffer.alloc(2);
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  header[0] = 0x80 | opcode;
  return Buffer.concat([header, payload]);
}

const peers = new Map(); // id -> Peer
const rooms = new Map(); // code -> Room
let peerSeq = 0;
let botSeq = 0;

class Peer {
  constructor(socket) {
    this.socket = socket;
    this.id = 'p' + crypto.randomBytes(4).toString('hex');
    this.room = null;
    this.closed = false;
    this.buffer = Buffer.alloc(0);
    this.fragments = [];
    this.fragOpcode = 0;
    this.alive = true;
    this.name = '';
    this.connectedAt = Date.now();
    this.onData = this.onData.bind(this);
    this.onClose = this.onClose.bind(this);
    this.onError = this.onError.bind(this);
    socket.on('data', this.onData);
    socket.on('close', this.onClose);
    socket.on('error', this.onError);
    peers.set(this.id, this);
  }

  sendObj(obj) {
    this.sendText(JSON.stringify(obj));
  }

  sendText(text) {
    if (this.closed || !this.socket.writable) return;
    try {
      this.socket.write(encodeFrame(Buffer.from(text, 'utf8'), 0x1));
    } catch {
      this.destroy();
    }
  }

  sendPong(payload) {
    if (this.closed || !this.socket.writable) return;
    try {
      this.socket.write(encodeFrame(payload, 0xA));
    } catch {
      this.destroy();
    }
  }

  close(code = 1000, reason = '') {
    if (this.closed) return;
    const payload = Buffer.alloc(2 + Buffer.byteLength(reason));
    payload.writeUInt16BE(code, 0);
    payload.write(reason, 2);
    try {
      this.socket.write(encodeFrame(payload, 0x8));
      this.socket.end();
    } catch {
      /* already gone */
    }
    this.cleanup();
  }

  destroy() {
    try {
      this.socket.destroy();
    } catch {
      /* noop */
    }
    this.cleanup();
  }

  cleanup() {
    if (this.closed) return;
    this.closed = true;
    peers.delete(this.id);
    detachPeer(this);
  }

  onError() {
    this.cleanup();
  }

  onClose() {
    this.cleanup();
  }

  onData(chunk) {
    this.alive = true;
    if (this.closed) return;
    this.buffer = this.buffer.length ? Buffer.concat([this.buffer, chunk]) : chunk;
    try {
      this.parseFrames();
    } catch {
      this.close(1002, 'Bad frame');
    }
  }

  parseFrames() {
    while (!this.closed) {
      const data = this.buffer;
      if (data.length < 2) return;
      const b0 = data[0];
      const b1 = data[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (data.length < 4) return;
        len = data.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (data.length < 10) return;
        const big = data.readBigUInt64BE(2);
        if (big > BigInt(MAX_FRAME)) {
          this.close(1009, 'Message too big');
          return;
        }
        len = Number(big);
        offset = 10;
      }
      if (len > MAX_FRAME) {
        this.close(1009, 'Message too big');
        return;
      }
      let mask = null;
      if (masked) {
        if (data.length < offset + 4) return;
        mask = data.subarray(offset, offset + 4);
        offset += 4;
      }
      if (data.length < offset + len) return;
      const payload = Buffer.from(data.subarray(offset, offset + len));
      if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      this.buffer = data.subarray(offset + len);

      if (opcode === 0x8) {
        this.close(1000);
        return;
      }
      if (opcode === 0x9) {
        this.sendPong(payload.subarray(0, 125));
        continue;
      }
      if (opcode === 0xA) continue;
      if (opcode === 0x1 || opcode === 0x2) {
        if (fin) {
          if (opcode === 0x1) this.handleText(payload.toString('utf8'));
        } else {
          this.fragments = [payload];
          this.fragOpcode = opcode;
        }
      } else if (opcode === 0x0) {
        if (!this.fragOpcode) {
          this.close(1002, 'Unexpected continuation');
          return;
        }
        this.fragments.push(payload);
        const total = this.fragments.reduce((n, b) => n + b.length, 0);
        if (total > MAX_FRAME) {
          this.close(1009, 'Message too big');
          return;
        }
        if (fin) {
          const full = Buffer.concat(this.fragments);
          const op = this.fragOpcode;
          this.fragments = [];
          this.fragOpcode = 0;
          if (op === 0x1) this.handleText(full.toString('utf8'));
        }
      } else {
        this.close(1002, 'Unknown opcode');
        return;
      }
    }
  }

  handleText(text) {
    let msg;
    try {
      msg = JSON.parse(text);
    } catch {
      return;
    }
    if (!msg || typeof msg !== 'object' || typeof msg.type !== 'string') return;
    try {
      handleMessage(this, msg);
    } catch (err) {
      console.error('[ws] message handler error:', err?.message || err);
    }
  }
}

server.on('upgrade', (req, socket, head) => {
  let pathname = '';
  try {
    pathname = new URL(req.url, 'http://localhost').pathname;
  } catch {
    socket.destroy();
    return;
  }
  const key = req.headers['sec-websocket-key'];
  if (pathname !== '/ws' || !key || String(req.headers.upgrade).toLowerCase() !== 'websocket') {
    socket.write('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n');
    socket.destroy();
    return;
  }
  const accept = crypto.createHash('sha1').update(key + WS_GUID).digest('base64');
  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
  );
  socket.setNoDelay(true);
  const peer = new Peer(socket);
  if (head && head.length) peer.onData(head);
  peer.sendObj({ type: 'welcome', id: peer.id, config: { targetScore: CONFIG.targetScore, matchTime: CONFIG.matchTime, maxPlayers: MAX_ROOM } });
});

// ---------------------------------------------------------------------------
// Rooms, matchmaking, lobby flow
// ---------------------------------------------------------------------------
const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function makeRoomCode() {
  for (let attempt = 0; attempt < 500; attempt++) {
    let code = '';
    const bytes = crypto.randomBytes(4);
    for (let i = 0; i < 4; i++) code += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
    if (!rooms.has(code)) return code;
  }
  return 'P' + Date.now().toString(36).slice(-3).toUpperCase();
}

function cleanName(raw, fallback = 'Stray') {
  let s = '';
  if (typeof raw === 'string') {
    s = raw.replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 14);
  }
  return s || fallback;
}

function assignTeam(room) {
  const counts = { cats: 0, dogs: 0 };
  for (const h of room.humans.values()) counts[h.team]++;
  return counts.cats <= counts.dogs ? 'cats' : 'dogs';
}

function createRoom(isPublic) {
  const code = makeRoomCode();
  const room = {
    code,
    isPublic,
    hostId: null,
    humans: new Map(),
    status: 'lobby',
    countdown: 0,
    fillTimer: isPublic ? 4.5 : null,
    sim: null,
    matchRoster: null,
    lastCount: -1,
    lastFillSecond: -1,
    stateAcc: 0,
    lastTickAt: Date.now(),
    endedAt: 0,
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
  rooms.set(code, room);
  return room;
}

function rosterFromHumans(room) {
  return [...room.humans.values()].map((h) => ({ id: h.id, name: h.name, team: h.team, isBot: false, connected: true }));
}

function rosterFromSim(room) {
  if (!room.sim) return room.matchRoster || [];
  return room.sim.order.map((id) => {
    const p = room.sim.players[id];
    return { id: p.id, name: p.name, team: p.team, isBot: p.isBot, connected: p.connected };
  });
}

function roomPayload(room) {
  let roster;
  if (room.status === 'lobby') roster = rosterFromHumans(room);
  else if (room.status === 'countdown') roster = room.matchRoster || [];
  else roster = rosterFromSim(room);
  return {
    code: room.code,
    isPublic: room.isPublic,
    hostId: room.hostId,
    status: room.status,
    roster,
    max: MAX_ROOM,
    countdown: Math.max(0, Math.ceil(room.countdown)),
    fillIn: room.isPublic && room.status === 'lobby' ? Math.max(0, Math.ceil(room.fillTimer || 0)) : null,
  };
}

function broadcastRooms(room, obj) {
  const text = JSON.stringify(obj);
  for (const h of room.humans.values()) h.peer?.sendText(text);
}

function broadcastRoom(room) {
  broadcastRooms(room, { type: 'room', room: roomPayload(room) });
}

function makeBotRoster(room) {
  const roster = rosterFromHumans(room);
  const counts = { cats: 0, dogs: 0 };
  const used = new Set(roster.map((r) => r.name.toLowerCase()));
  for (const r of roster) counts[r.team]++;
  let n = 1;
  while (roster.length < MAX_ROOM) {
    const team = counts.cats <= counts.dogs ? 'cats' : 'dogs';
    counts[team]++;
    const pool = team === 'cats' ? CAT_NAMES : DOG_NAMES;
    let name = pool.find((candidate) => !used.has(candidate.toLowerCase()));
    if (!name) name = (team === 'cats' ? 'Cat' : 'Dog') + n;
    used.add(name.toLowerCase());
    roster.push({ id: `bot_${room.code}_${botSeq++}`, name, team, isBot: true, connected: true });
    n++;
  }
  return roster;
}

function beginCountdown(room, seconds = 3) {
  if (room.status !== 'lobby' && room.status !== 'ended') return;
  if (room.humans.size === 0) {
    deleteRoom(room);
    return;
  }
  room.matchRoster = makeBotRoster(room);
  room.sim = null;
  room.status = 'countdown';
  room.countdown = seconds;
  room.lastCount = -1;
  room.stateAcc = 0;
  room.endedAt = 0;
  room.updatedAt = Date.now();
  broadcastRoom(room);
}

function startPlaying(room) {
  room.sim = new MatchSim(room.matchRoster || makeBotRoster(room));
  room.sim.start();
  room.status = 'playing';
  room.stateAcc = 0;
  room.lastTickAt = Date.now();
  room.updatedAt = Date.now();
  broadcastRooms(room, {
    type: 'go',
    state: room.sim.snapshot(),
    roster: room.matchRoster,
    events: room.sim.drainEvents(),
  });
}

function deleteRoom(room) {
  rooms.delete(room.code);
  for (const h of [...room.humans.values()]) {
    if (h.peer) h.peer.room = null;
  }
  room.humans.clear();
  room.sim = null;
}

function joinRoom(peer, room, rawName) {
  if (peer.room) leaveRoom(peer, false);
  const name = cleanName(rawName || peer.name, 'Stray');
  peer.name = name;
  const human = {
    id: peer.id,
    name,
    team: assignTeam(room),
    peer,
    joinedAt: Date.now(),
  };
  room.humans.set(peer.id, human);
  peer.room = room;
  if (!room.hostId) room.hostId = peer.id;
  room.updatedAt = Date.now();
  peer.sendObj({
    type: 'joined',
    youId: peer.id,
    room: roomPayload(room),
    config: { targetScore: CONFIG.targetScore, matchTime: CONFIG.matchTime },
  });
  broadcastRoom(room);
}

// Remove a peer from its current room. `notify` sends an ack for explicit leaves.
function leaveRoom(peer, notify = true) {
  const room = peer.room;
  if (!room) {
    if (notify) peer.sendObj({ type: 'left' });
    return;
  }
  peer.room = null;
  room.humans.delete(peer.id);
  room.updatedAt = Date.now();

  if (room.status === 'playing' && room.sim) {
    // Keep the teams intact: an AI stray takes over the disconnected player's paws.
    const simPlayer = room.sim.players[peer.id];
    room.sim.convertToBot(peer.id);
    if (room.hostId === peer.id) {
      room.hostId = room.humans.values().next().value?.id || null;
      broadcastRooms(room, { type: 'host', hostId: room.hostId });
    }
    if (room.humans.size > 0 && simPlayer) {
      broadcastRooms(room, { type: 'notice', message: `${simPlayer.name} lost connection — an AI stray took over!` });
    }
  } else if (room.status === 'countdown' && room.matchRoster) {
    // A player who leaves during the countdown becomes an AI stray so the 3v3 stays full.
    for (const r of room.matchRoster) {
      if (r.id === peer.id) {
        r.isBot = true;
        r.connected = false;
        r.name = `${r.name} (AI)`.slice(0, 16);
      }
    }
  }

  if (room.humans.size === 0) {
    deleteRoom(room);
  } else {
    if (room.hostId === peer.id) room.hostId = room.humans.values().next().value?.id || null;
    if (room.status === 'lobby' || room.status === 'countdown') {
      broadcastRoom(room);
    } else if (room.status === 'ended') {
      broadcastRoom(room);
    }
  }
  if (notify) peer.sendObj({ type: 'left' });
}

function detachPeer(peer) {
  if (peer.room) leaveRoom(peer, false);
}

function findQuickRoom() {
  let best = null;
  for (const room of rooms.values()) {
    if (room.isPublic && room.status === 'lobby' && room.humans.size < MAX_ROOM && room.fillTimer > 0.75) {
      if (!best || room.humans.size < best.humans.size) best = room;
    }
  }
  return best;
}

function handleMessage(peer, msg) {
  switch (msg.type) {
    case 'ping':
      peer.sendObj({ type: 'pong', t: Date.now() });
      break;
    case 'quick': {
      const target = findQuickRoom();
      if (target) {
        joinRoom(peer, target, msg.name);
      } else {
        const room = createRoom(true);
        // If we reused a room whose fill timer was too low, a fresh one is made.
        joinRoom(peer, room, msg.name);
      }
      break;
    }
    case 'create': {
      const room = createRoom(false);
      joinRoom(peer, room, msg.name);
      break;
    }
    case 'join': {
      const code = String(msg.code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
      const room = rooms.get(code);
      if (!room) {
        peer.sendObj({ type: 'error', code: 'NO_ROOM', message: 'No rooftop found with that code. Double-check the four letters!' });
        break;
      }
      if (peer.room === room) {
        peer.sendObj({ type: 'joined', youId: peer.id, room: roomPayload(room), config: { targetScore: CONFIG.targetScore, matchTime: CONFIG.matchTime } });
        break;
      }
      if (room.status !== 'lobby') {
        peer.sendObj({ type: 'error', code: 'IN_PROGRESS', message: 'That heist is already underway. Ask for a rematch code!' });
        break;
      }
      if (room.humans.size >= MAX_ROOM) {
        peer.sendObj({ type: 'error', code: 'FULL', message: 'That rooftop is full — six strays max.' });
        break;
      }
      joinRoom(peer, room, msg.name);
      break;
    }
    case 'start': {
      const room = peer.room;
      if (!room || room.hostId !== peer.id || room.status !== 'lobby') break;
      beginCountdown(room, 3);
      break;
    }
    case 'rematch': {
      const room = peer.room;
      if (!room || room.status !== 'ended') break;
      beginCountdown(room, 3);
      break;
    }
    case 'swap': {
      const room = peer.room;
      if (!room || room.status !== 'lobby' || room.hostId !== peer.id) break;
      const human = room.humans.get(peer.id);
      if (!human) break;
      const target = human.team === 'cats' ? 'dogs' : 'cats';
      const counts = { cats: 0, dogs: 0 };
      for (const h of room.humans.values()) counts[h.team]++;
      if (counts[target] + 1 <= counts[human.team]) {
        human.team = target;
        room.updatedAt = Date.now();
        broadcastRoom(room);
      }
      break;
    }
    case 'input': {
      const room = peer.room;
      if (!room || room.status !== 'playing' || !room.sim) break;
      const mx = Math.max(-1, Math.min(1, Number(msg.mx) || 0));
      const mz = Math.max(-1, Math.min(1, Number(msg.mz) || 0));
      room.sim.setInput(peer.id, mx, mz, msg.dash === true, msg.snare === true);
      break;
    }
    case 'leave':
      leaveRoom(peer, true);
      break;
    default:
      break;
  }
}

// ---------------------------------------------------------------------------
// Global room tick
// ---------------------------------------------------------------------------
let lastTick = Date.now();
setInterval(() => {
  const now = Date.now();
  const dt = Math.min(0.1, Math.max(0, (now - lastTick) / 1000));
  lastTick = now;

  for (const room of [...rooms.values()]) {
    if (room.status === 'lobby') {
      if (room.isPublic) {
        if (room.fillTimer != null) room.fillTimer -= dt;
        const sec = Math.ceil(Math.max(0, room.fillTimer || 0));
        if (sec !== room.lastFillSecond) {
          room.lastFillSecond = sec;
          if (sec > 0) broadcastRoom(room);
        }
        if (room.fillTimer <= 0 && room.humans.size > 0) {
          beginCountdown(room, 3);
        }
      }
      // Abandoned private rooms expire after 30 minutes.
      if (!room.isPublic && now - room.updatedAt > 30 * 60 * 1000) deleteRoom(room);
    } else if (room.status === 'countdown') {
      room.countdown -= dt;
      const n = Math.max(0, Math.ceil(room.countdown));
      if (n !== room.lastCount) {
        room.lastCount = n;
        broadcastRoom(room);
      }
      if (room.countdown <= 0) startPlaying(room);
    } else if (room.status === 'playing' && room.sim) {
      room.sim.tick(dt);
      room.stateAcc += dt;
      const ended = room.sim.status === 'ended';
      if (room.stateAcc >= STATE_INTERVAL || ended) {
        room.stateAcc = 0;
        const events = room.sim.drainEvents();
        broadcastRooms(room, { type: 'state', state: room.sim.snapshot(), events });
      }
      if (ended) {
        room.status = 'ended';
        room.endedAt = now;
        room.updatedAt = now;
        broadcastRoom(room);
      }
    } else if (room.status === 'ended') {
      if (room.endedAt && now - room.endedAt > 3 * 60 * 1000) deleteRoom(room);
    }
  }
}, TICK_MS);

// Application-level WebSocket heartbeat (browsers answer pings automatically).
setInterval(() => {
  for (const peer of peers.values()) {
    if (!peer.alive) {
      peer.destroy();
      continue;
    }
    peer.alive = false;
    if (!peer.closed && peer.socket.writable) {
      try {
        peer.socket.write(encodeFrame(Buffer.alloc(0), 0x9));
      } catch {
        peer.destroy();
      }
    }
  }
}, 25000);

// Log quick stats for operators.
setInterval(() => {
  if (process.env.LOG_STATS === '1') {
    console.log(`[stats] ${new Date().toISOString()} peers=${peers.size} rooms=${rooms.size}`);
  }
}, 60000);

server.on('error', (err) => {
  console.error('[server] fatal:', err.message);
  process.exitCode = 1;
});

server.listen(PORT, HOST, () => {
  console.log(`PAWNFALL server listening on http://${HOST}:${PORT}`);
});

function shutdown() {
  for (const peer of peers.values()) peer.destroy();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1500).unref();
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
