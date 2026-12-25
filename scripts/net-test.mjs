// End-to-end online protocol test using Node's built-in WebSocket client.
import assert from 'node:assert/strict';

const URL = process.env.WS_URL || 'ws://127.0.0.1:3000/ws';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

class Client {
  constructor(label) {
    this.label = label;
    this.messages = [];
    this.ws = new WebSocket(URL);
    this.waiters = [];
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      this.messages.push(msg);
      for (let i = this.waiters.length - 1; i >= 0; i--) {
        const w = this.waiters[i];
        if (w.pred(msg)) {
          this.waiters.splice(i, 1);
          clearTimeout(w.timer);
          w.resolve(msg);
        }
      }
    });
  }
  open() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
    });
  }
  send(obj) { this.ws.send(JSON.stringify(obj)); }
  next(pred, ms = 15000, label = 'message') {
    const existing = this.messages.find(pred);
    if (existing) return Promise.resolve(existing);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`${this.label}: timeout waiting for ${label}; got ${this.messages.map((m) => m.type).slice(-8).join(',')}`)), ms);
      this.waiters.push({ pred, resolve, timer });
    });
  }
  clear() { this.messages = []; }
  close() { try { this.ws.close(); } catch { /* noop */ } }
}

const a = new Client('A');
const b = new Client('B');
const c = new Client('C');
await Promise.all([a.open(), b.open(), c.open()]);
await a.next((m) => m.type === 'welcome');
await b.next((m) => m.type === 'welcome');
await c.next((m) => m.type === 'welcome');
console.log('connected');

// Private room create + join + error handling
a.send({ type: 'create', name: 'Ace' });
const ja = await a.next((m) => m.type === 'joined');
const code = ja.room.code;
assert.equal(ja.room.status, 'lobby');
assert.equal(ja.room.isPublic, false);
assert.equal(ja.youId, ja.room.hostId);
// Solo host can swap sides before anyone joins.
a.send({ type: 'swap' });
await a.next((m) => m.type === 'room' && m.room.roster.find((r) => r.id === ja.youId)?.team === 'dogs');
a.send({ type: 'swap' });
await a.next((m) => m.type === 'room' && m.room.roster.find((r) => r.id === ja.youId)?.team === 'cats');
console.log('solo swap ok');
b.send({ type: 'join', code: code.toLowerCase(), name: 'Bella' });
const jb = await b.next((m) => m.type === 'joined');
assert.equal(jb.room.roster.length, 2);
assert.notEqual(jb.room.roster[0].team, jb.room.roster[1].team, 'teams auto-balance');
c.send({ type: 'join', code: 'ZZZZ', name: 'Lost' });
const err = await c.next((m) => m.type === 'error');
assert.equal(err.code, 'NO_ROOM');
console.log('private room', code, 'roster', jb.room.roster.map((r) => `${r.name}:${r.team}`).join(', '));
// Swap is refused when it would make teams 0v2.
a.send({ type: 'swap' });
await wait(150);
assert.equal(a.messages.filter((m) => m.type === 'room').at(-1).room.roster.find((r) => r.id === ja.youId).team, 'cats');

// Non-host cannot start
b.send({ type: 'start' });
await wait(150);
assert.equal(b.messages.some((m) => m.type === 'go'), false);
a.send({ type: 'start' });
const goA = await a.next((m) => m.type === 'go', 8000, 'go A');
await b.next((m) => m.type === 'go', 8000, 'go B');
assert.equal(goA.roster.length, 6, 'bots fill to 3v3');
assert.equal(goA.roster.filter((r) => r.isBot).length, 4);
assert.equal(goA.state.status, 'playing');
console.log('go roster:', goA.roster.map((r) => `${r.name}:${r.team}${r.isBot ? '*' : ''}`).join(', '));

const youA = goA.state.players.find((p) => p.id === ja.youId);
const x0 = youA.x;
// Hold move left/down for 0.8s and dash
const t0 = Date.now();
while (Date.now() - t0 < 800) {
  a.send({ type: 'input', mx: -1, mz: 0, dash: Date.now() - t0 < 100, snare: Date.now() - t0 > 250 && Date.now() - t0 < 320 });
  await wait(35);
}
const stateA = await a.next((m) => m.type === 'state' && m.state.elapsed > 1.2, 5000, 'state >1.2');
const youNow = stateA.state.players.find((p) => p.id === ja.youId);
assert.ok(youNow.x < x0 - 1.0, `you moved (${x0} -> ${youNow.x})`);
assert.ok(stateA.state.treats.length > 0);
console.log('state ok: elapsed', stateA.state.elapsed, 'score', stateA.state.scores, 'you x', x0, '->', youNow.x, 'pounces', youNow.pounces, 'cds', youNow.dashCd, youNow.snareCd);
assert.ok(youNow.pounces >= 1, 'dash registered');

// Leave in-match turns player into AI and keeps others connected
a.send({ type: 'leave' });
await a.next((m) => m.type === 'left');
await wait(400);
const st = await b.next((m) => m.type === 'state' && m.state.players.find((p) => p.id === ja.youId)?.isBot === true, 4000, 'AI takeover');
const notice = await b.next((m) => m.type === 'notice', 2000, 'AI notice');
console.log('AI takeover ok:', notice.message);

// B can still leave; finished match rematch tested via another quick room later.
c.close(); b.close(); a.close();
await wait(200);

// Quick match with two humans joining: playable within ~10s and both in same room.
const q1 = new Client('Q1');
const q2 = new Client('Q2');
await Promise.all([q1.open(), q2.open()]);
await q1.next((m) => m.type === 'welcome');
await q2.next((m) => m.type === 'welcome');
q1.send({ type: 'quick', name: 'QuickPaw' });
const qj1 = await q1.next((m) => m.type === 'joined');
q2.send({ type: 'quick', name: 'Zoomies' });
const qj2 = await q2.next((m) => m.type === 'joined');
assert.equal(qj2.room.code, qj1.room.code, 'quick joins same open lobby');
const qgo1 = await q1.next((m) => m.type === 'go', 12000, 'quick go');
const qgo2 = await q2.next((m) => m.type === 'go', 12000, 'quick go 2');
assert.equal(qgo1.roster.filter((r) => !r.isBot).length, 2);
assert.equal(qgo1.roster.filter((r) => r.isBot).length, 4);
console.log('quick match ok: code', qj1.room.code, 'roster', qgo1.roster.map((r) => `${r.name}:${r.team}${r.isBot ? '*' : ''}`).join(', '));
q1.close(); q2.close();
console.log('ALL PROTOCOL TESTS PASSED');
process.exit(0);
