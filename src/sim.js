// PAWNFALL — shared match simulation. Runs identically on the server (online)
// and in the browser (solo scrimmage). Pure JS, no DOM or three.js imports.

export const TEAMS = ['cats', 'dogs'];

export const CONFIG = {
  halfW: 11.35,
  halfD: 7.85,
  wallX: 12,
  wallZ: 8.5,
  goalX: 9.55,
  goalZ: 0,
  goalRadius: 1.85,
  baseSpeed: 5.7,
  dashSpeed: 13.8,
  dashTime: 0.22,
  dashCooldown: 2.6,
  snareCooldown: 3.0,
  snareSpeed: 16.5,
  snareLife: 0.95,
  snareHitRadius: 1.0,
  snareAimRange: 8.8,
  snareAimDot: 0.2,
  maxCarry: 3,
  maxTreats: 4,
  treatSpawnInterval: 1.4,
  treatArmTime: 0.55,
  pickupRadius: 1.15,
  depositRadius: 1.95,
  matchTime: 150,
  targetScore: 31,
  firstGoldenAt: 18,
  goldenEvery: 26,
  stunTime: 1.55,
  overtimeTime: 16,
  playerRadius: 0.48,
  teamSize: 3,
};

// Solid rooftop units. Players are pushed out of these boxes.
export const OBSTACLES = [
  { x: -4.9, z: -6.15, w: 2.1, d: 1.45, kind: 'ac' },
  { x: 4.9, z: -6.15, w: 2.1, d: 1.45, kind: 'ac' },
  { x: -4.9, z: 6.15, w: 2.1, d: 1.45, kind: 'ac' },
  { x: 4.9, z: 6.15, w: 2.1, d: 1.45, kind: 'ac' },
];

export const TREAT_SPAWNS = [
  [0, -2.7], [0, 2.7], [-2.7, 0], [2.7, 0],
  [-2.9, -3.1], [2.9, 3.1], [-2.9, 3.1], [2.9, -3.1],
  [-1.4, -4.9], [1.4, 4.9], [-1.4, 4.9], [1.4, -4.9],
  [-7.3, -3.4], [7.3, 3.4], [-7.3, 3.4], [7.3, -3.4],
  [-7.4, 4.9], [7.4, -4.9], [-7.4, -4.9], [7.4, 4.9],
];

export const CAT_NAMES = ['Mochi', 'Pixel', 'Socks', 'Luna', 'Tofu', 'Nori', 'Pepper', 'Miso', 'Ziggy', 'Cleo'];
export const DOG_NAMES = ['Biscuit', 'Waffles', 'Bento', 'Nacho', 'Pickle', 'Scout', 'Maple', 'Rocco', 'Bean', 'Sprocket'];

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const round2 = (v) => Math.round(v * 100) / 100;
const round3 = (v) => Math.round(v * 1000) / 1000;
const dist2 = (ax, az, bx, bz) => {
  const dx = ax - bx;
  const dz = az - bz;
  return dx * dx + dz * dz;
};
const dist = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
const norm = (x, z) => {
  const l = Math.hypot(x, z);
  return l > 0.0001 ? [x / l, z / l] : [0, 0];
};

export function goalPos(team) {
  return { x: team === 'cats' ? -CONFIG.goalX : CONFIG.goalX, z: CONFIG.goalZ };
}

export function pointInObstacle(x, z, pad = 0) {
  for (const o of OBSTACLES) {
    if (Math.abs(x - o.x) < o.w / 2 + pad && Math.abs(z - o.z) < o.d / 2 + pad) return o;
  }
  return null;
}

// Push a circle out of an AABB (smallest penetration axis).
function resolveObstacles(p, radius) {
  for (const o of OBSTACLES) {
    const minX = o.x - o.w / 2 - radius;
    const maxX = o.x + o.w / 2 + radius;
    const minZ = o.z - o.d / 2 - radius;
    const maxZ = o.z + o.d / 2 + radius;
    if (p.x > minX && p.x < maxX && p.z > minZ && p.z < maxZ) {
      const dl = p.x - minX;
      const dr = maxX - p.x;
      const dt = p.z - minZ;
      const db = maxZ - p.z;
      const m = Math.min(dl, dr, dt, db);
      if (m === dl) p.x = minX;
      else if (m === dr) p.x = maxX;
      else if (m === dt) p.z = minZ;
      else p.z = maxZ;
    }
  }
}

function freePointNear(x, z, radius = 0.6) {
  let nx = clamp(x, -CONFIG.halfW + 0.4, CONFIG.halfW - 0.4);
  let nz = clamp(z, -CONFIG.halfD + 0.4, CONFIG.halfD - 0.4);
  for (let i = 0; i < 8; i++) {
    const o = pointInObstacle(nx, nz, radius);
    if (!o) break;
    const dx = nx - o.x;
    const dz = nz - o.z;
    if (Math.abs(dx) / (o.w / 2 + radius) > Math.abs(dz) / (o.d / 2 + radius)) {
      nx = o.x + Math.sign(dx || 1) * (o.w / 2 + radius + 0.05);
    } else {
      nz = o.z + Math.sign(dz || 1) * (o.d / 2 + radius + 0.05);
    }
  }
  return [clamp(nx, -CONFIG.halfW + 0.4, CONFIG.halfW - 0.4), clamp(nz, -CONFIG.halfD + 0.4, CONFIG.halfD - 0.4)];
}

// Does a straight path from A to B clip an expanded obstacle box?
function segmentHitsAabb(ax, az, bx, bz, cx, cz, hw, hd) {
  const dx = bx - ax;
  const dz = bz - az;
  let tmin = 0;
  let tmax = 1;
  for (const [p, d, c, h] of [[ax, dx, cx, hw], [az, dz, cz, hd]]) {
    if (Math.abs(d) < 1e-6) {
      if (Math.abs(p - c) > h) return false;
    } else {
      let t1 = (c - h - p) / d;
      let t2 = (c + h - p) / d;
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return false;
    }
  }
  return tmax >= 0 && tmin <= 1;
}

export class MatchSim {
  constructor(roster, options = {}) {
    this.rng = options.rng || Math.random;
    this.onEvent = options.onEvent || null;
    this.status = 'ready';
    this.score = { cats: 0, dogs: 0 };
    this.timeLeft = CONFIG.matchTime;
    this.elapsed = 0;
    this.overtime = false;
    this.winner = null;
    this.goldenNextAt = CONFIG.firstGoldenAt;
    this.treats = [];
    this.yarns = [];
    this.events = [];
    this.players = {};
    this.order = [];
    this.nextTreatId = 1;
    this.nextYarnId = 1;
    this.spawnTimer = 1.1;
    this.finishDelay = 0;

    const teamSlots = { cats: 0, dogs: 0 };
    for (const entry of roster) {
      const team = entry.team === 'dogs' ? 'dogs' : 'cats';
      const slot = teamSlots[team]++;
      this.addPlayer({ ...entry, team, slot });
    }

    // A few initial treats so the rooftop is alive during the countdown.
    for (let i = 0; i < 4; i++) this.spawnNormalTreat(true);
  }

  addPlayer({ id, name, team, isBot = false, slot = 0, connected = true }) {
    const gx = goalPos(team);
    const x = gx.x + (team === 'cats' ? 1.95 : -1.95);
    const z = clamp((slot - 1) * 2.45, -3.2, 3.2);
    const dirX = team === 'cats' ? 1 : -1;
    const p = {
      id,
      name: String(name || 'Stray').slice(0, 14),
      team,
      isBot: !!isBot,
      connected: connected !== false,
      x,
      z,
      vx: 0,
      vz: 0,
      dirX,
      dirZ: 0,
      yaw: Math.atan2(dirX, 0),
      carry: [],
      stunT: 0,
      dashT: 0,
      dashDirX: dirX,
      dashDirZ: 0,
      dashCd: 0,
      snareCd: 0,
      input: { mx: 0, mz: 0, dash: false, snare: false },
      ai: null,
      stats: { banks: 0, points: 0, snares: 0, snags: 0, pounces: 0, pickups: 0 },
      spawnX: x,
      spawnZ: z,
      spawnSlot: slot,
    };
    if (isBot) p.ai = this.makeAI();
    this.players[id] = p;
    this.order.push(id);
    return p;
  }

  convertToBot(id) {
    const p = this.players[id];
    if (!p) return;
    p.isBot = true;
    p.connected = false;
    p.input = { mx: 0, mz: 0, dash: false, snare: false };
    p.ai = this.makeAI();
  }

  makeAI() {
    return {
      aggression: 0.42 + this.rng() * 0.42,
      caution: 0.38 + this.rng() * 0.42,
      nextThink: this.rng() * 0.2,
      mode: 'treat',
      targetId: null,
      treatId: null,
      tx: 0,
      tz: 0,
      side: this.rng() < 0.5 ? 1 : -1,
      unstickT: 0,
      unstickSide: 1,
      lastX: null,
      lastZ: null,
      stuckFor: 0,
    };
  }

  setInput(id, mx, mz, dash = false, snare = false) {
    const p = this.players[id];
    if (!p || p.isBot) return;
    const m = Math.hypot(mx, mz);
    if (!Number.isFinite(mx) || !Number.isFinite(mz)) {
      p.input.mx = 0;
      p.input.mz = 0;
    } else if (m > 1) {
      p.input.mx = mx / m;
      p.input.mz = mz / m;
    } else {
      p.input.mx = mx;
      p.input.mz = mz;
    }
    if (dash) p.input.dash = true;
    if (snare) p.input.snare = true;
  }

  start() {
    if (this.status === 'playing') return;
    this.status = 'playing';
  }

  emit(ev) {
    this.events.push(ev);
    if (this.onEvent) this.onEvent(ev);
  }

  drainEvents() {
    const ev = this.events;
    this.events = [];
    return ev;
  }

  spawnNormalTreat(initial = false) {
    let chosen = null;
    for (let attempt = 0; attempt < 16; attempt++) {
      const base = TREAT_SPAWNS[Math.floor(this.rng() * TREAT_SPAWNS.length)];
      const x = base[0] + (this.rng() - 0.5) * 0.7;
      const z = base[1] + (this.rng() - 0.5) * 0.7;
      if (pointInObstacle(x, z, 0.7)) continue;
      if (this.treats.some((t) => dist2(t.x, t.z, x, z) < 2.3 * 2.3)) continue;
      if (Math.abs(x) < 2.5 && Math.abs(z) < 2.5 && this.treats.some((t) => t.value === 5)) continue;
      chosen = [x, z];
      break;
    }
    if (!chosen) chosen = TREAT_SPAWNS[Math.floor(this.rng() * TREAT_SPAWNS.length)];
    const treat = {
      id: 't' + this.nextTreatId++,
      x: chosen[0],
      z: chosen[1],
      value: 1,
      age: initial ? 1 : 0,
      born: this.elapsed,
    };
    this.treats.push(treat);
    return treat;
  }

  spawnGolden(x = 0, z = 0) {
    const treat = {
      id: 't' + this.nextTreatId++,
      x,
      z,
      value: 5,
      age: 0,
      born: this.elapsed,
    };
    this.treats.push(treat);
    this.emit({ type: 'golden', x, z });
    return treat;
  }

  goldenInPlay() {
    if (this.treats.some((t) => t.value === 5)) return true;
    return this.order.some((id) => this.players[id].carry.includes(5));
  }

  tick(rawDt) {
    if (this.status !== 'playing') return;
    const dt = clamp(rawDt, 0, 0.05);
    this.elapsed += dt;
    this.timeLeft -= dt;
    this.spawnTimer -= dt;

    for (const id of this.order) {
      const p = this.players[id];
      p.dashCd = Math.max(0, p.dashCd - dt);
      p.snareCd = Math.max(0, p.snareCd - dt);
      p.stunT = Math.max(0, p.stunT - dt);
      if (p.stunT <= 0) p.stunT = 0;
    }

    // Golden Squeak arrives on a timer while no other golden is in play.
    if (!this.overtime && this.elapsed >= this.goldenNextAt && !this.goldenInPlay() && this.timeLeft > 9) {
      this.spawnGolden(0, 0);
      this.goldenNextAt = this.elapsed + CONFIG.goldenEvery;
    }

    for (const id of this.order) this.updatePlayer(this.players[id], dt);
    this.updateYarns(dt);

    // Loose treat pickups.
    for (let i = this.treats.length - 1; i >= 0; i--) {
      const t = this.treats[i];
      t.age += dt;
      if (t.age <= CONFIG.treatArmTime) continue;
      for (const id of this.order) {
        const p = this.players[id];
        if (p.stunT > 0 || p.carry.length >= CONFIG.maxCarry) continue;
        if (dist2(p.x, p.z, t.x, t.z) <= CONFIG.pickupRadius * CONFIG.pickupRadius) {
          this.treats.splice(i, 1);
          p.carry.push(t.value);
          p.stats.pickups++;
          this.emit({
            type: 'pickup',
            playerId: p.id,
            x: t.x,
            z: t.z,
            value: t.value,
            golden: t.value === 5,
          });
          break;
        }
      }
    }

    // Banking at your own glowing goal.
    for (const id of this.order) {
      const p = this.players[id];
      if (p.carry.length === 0) continue;
      const g = goalPos(p.team);
      if (dist2(p.x, p.z, g.x, g.z) <= CONFIG.depositRadius * CONFIG.depositRadius) {
        this.bank(p);
        if (this.status !== 'playing') break;
      }
    }
    if (this.status !== 'playing') return;

    // Keep the rooftop stocked with normal treats.
    const normalCount = this.treats.reduce((n, t) => n + (t.value === 1 ? 1 : 0), 0);
    if (normalCount < CONFIG.maxTreats && this.spawnTimer <= 0) {
      this.spawnNormalTreat();
      this.spawnTimer = CONFIG.treatSpawnInterval;
    }

    if (this.timeLeft <= 0) this.handleTimeUp();
  }

  bank(p) {
    const g = goalPos(p.team);
    const items = p.carry.slice();
    const golden = items.includes(5);
    const points = items.reduce((a, b) => a + b, 0);
    p.carry = [];
    p.stats.banks++;
    p.stats.points += points;
    this.score[p.team] += points;
    if (golden) this.goldenNextAt = Math.max(this.goldenNextAt, this.elapsed + 18);
    this.emit({
      type: 'bank',
      playerId: p.id,
      team: p.team,
      points,
      items: items.length,
      golden,
      x: g.x,
      z: g.z,
    });
    if (this.overtime || this.score[p.team] >= CONFIG.targetScore) {
      this.finish(p.team);
    }
  }

  updatePlayer(p, dt) {
    let mx = 0;
    let mz = 0;
    let wantDash = false;
    let wantSnare = false;

    if (p.isBot) {
      this.updateBot(p, dt);
      mx = p.input.mx;
      mz = p.input.mz;
      wantDash = p.input.dash;
      wantSnare = p.input.snare;
      p.input.dash = false;
      p.input.snare = false;
    } else if (p.input) {
      mx = p.input.mx;
      mz = p.input.mz;
      wantDash = p.input.dash;
      wantSnare = p.input.snare;
      p.input.dash = false;
      p.input.snare = false;
    }

    let mlen = Math.hypot(mx, mz);
    if (mlen > 1) {
      mx /= mlen;
      mz /= mlen;
      mlen = 1;
    }

    if (p.stunT > 0) {
      mx = 0;
      mz = 0;
      p.dashT = 0;
      wantDash = false;
      wantSnare = false;
    } else {
      if (mlen > 0.12) {
        const [dx, dz] = norm(mx, mz);
        p.dirX = dx;
        p.dirZ = dz;
      }
      if (wantDash && p.dashCd <= 0) {
        p.dashT = CONFIG.dashTime;
        p.dashCd = CONFIG.dashCooldown;
        p.dashDirX = p.dirX;
        p.dashDirZ = p.dirZ;
        p.stats.pounces++;
      }
      if (wantSnare && p.snareCd <= 0) {
        this.fireSnare(p);
      }
    }

    const slow = 1 - 0.055 * p.carry.length;
    let tvx = mx * CONFIG.baseSpeed * slow;
    let tvz = mz * CONFIG.baseSpeed * slow;
    if (p.dashT > 0) {
      p.dashT = Math.max(0, p.dashT - dt);
      tvx = p.dashDirX * CONFIG.dashSpeed;
      tvz = p.dashDirZ * CONFIG.dashSpeed;
      p.vx = tvx;
      p.vz = tvz;
      p.dirX = p.dashDirX;
      p.dirZ = p.dashDirZ;
    } else {
      const k = 1 - Math.exp(-dt * 15);
      p.vx += (tvx - p.vx) * k;
      p.vz += (tvz - p.vz) * k;
    }

    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.x = clamp(p.x, -CONFIG.halfW, CONFIG.halfW);
    p.z = clamp(p.z, -CONFIG.halfD, CONFIG.halfD);
    resolveObstacles(p, CONFIG.playerRadius);
    p.yaw = Math.atan2(p.dirX, p.dirZ);
  }

  fireSnare(p) {
    let ax = p.dirX;
    let az = p.dirZ;
    // Forgiving aim assist: pick the nearest rival in a forward cone.
    let best = null;
    let bestD = Infinity;
    for (const id of this.order) {
      const q = this.players[id];
      if (q.team === p.team || q.stunT > 0) continue;
      const dx = q.x - p.x;
      const dz = q.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d > CONFIG.snareAimRange || d < 0.01) continue;
      const dot = (dx * p.dirX + dz * p.dirZ) / d;
      if (dot < CONFIG.snareAimDot) continue;
      if (d < bestD) {
        bestD = d;
        best = q;
      }
    }
    if (best) {
      const lead = 0.07;
      let tx = best.x + best.vx * lead - p.x;
      let tz = best.z + best.vz * lead - p.z;
      [ax, az] = norm(tx, tz);
    }
    p.dirX = ax;
    p.dirZ = az;
    p.snareCd = CONFIG.snareCooldown;
    this.yarns.push({
      id: 'y' + this.nextYarnId++,
      x: p.x + ax * 0.95,
      z: p.z + az * 0.95,
      vx: ax * CONFIG.snareSpeed,
      vz: az * CONFIG.snareSpeed,
      team: p.team,
      owner: p.id,
      life: CONFIG.snareLife,
    });
  }

  updateYarns(dt) {
    const dead = new Set();
    for (let i = 0; i < this.yarns.length; i++) {
      const y = this.yarns[i];
      if (dead.has(y.id)) continue;
      y.x += y.vx * dt;
      y.z += y.vz * dt;
      y.life -= dt;
      const owner = this.players[y.owner];
      if (!owner || y.life <= 0 || Math.abs(y.x) > CONFIG.halfW + 0.5 || Math.abs(y.z) > CONFIG.halfD + 0.5) {
        dead.add(y.id);
        continue;
      }
      if (pointInObstacle(y.x, y.z, 0)) {
        dead.add(y.id);
        continue;
      }

      // Snag a loose treat and reel it straight into your paws.
      let grabbed = null;
      if (owner.carry.length < CONFIG.maxCarry) {
        for (const t of this.treats) {
          if (t.age > 0.02 && dist2(y.x, y.z, t.x, t.z) <= 0.85 * 0.85) {
            grabbed = t;
            break;
          }
        }
      }
      if (grabbed) {
        this.treats.splice(this.treats.indexOf(grabbed), 1);
        owner.carry.push(grabbed.value);
        owner.stats.snags++;
        this.emit({
          type: 'snag',
          ownerId: owner.id,
          x: grabbed.x,
          z: grabbed.z,
          value: grabbed.value,
          golden: grabbed.value === 5,
        });
        dead.add(y.id);
        continue;
      }

      // Wrap the first un-stunned rival in the yarn ball's path.
      let victim = null;
      for (const id of this.order) {
        const q = this.players[id];
        if (q.team === y.team || q.stunT > 0) continue;
        const r = CONFIG.playerRadius + 0.5;
        if (dist2(y.x, y.z, q.x, q.z) <= r * r) {
          victim = q;
          break;
        }
      }
      if (victim) {
        victim.stunT = CONFIG.stunTime;
        victim.dashT = 0;
        victim.vx = 0;
        victim.vz = 0;
        let popped = null;
        if (victim.carry.length > 0) {
          const gi = victim.carry.indexOf(5);
          const idx = gi >= 0 ? gi : victim.carry.length - 1;
          popped = victim.carry.splice(idx, 1)[0];
          let [dx, dz] = norm(y.vx, y.vz);
          let [dropX, dropZ] = freePointNear(victim.x + dx * 1.45, victim.z + dz * 1.45, 0.55);
          this.treats.push({
            id: 't' + this.nextTreatId++,
            x: dropX,
            z: dropZ,
            value: popped,
            age: 0,
            born: this.elapsed,
          });
        }
        owner.stats.snares++;
        this.emit({
          type: 'snare',
          ownerId: owner.id,
          targetId: victim.id,
          ownerTeam: owner.team,
          targetTeam: victim.team,
          x: victim.x,
          z: victim.z,
          value: popped,
          wrapped: true,
        });
        dead.add(y.id);
      }
    }
    if (dead.size) this.yarns = this.yarns.filter((y) => !dead.has(y.id));

    // Soft body separation so six critters do not stack into one furball.
    for (let i = 0; i < this.order.length; i++) {
      for (let j = i + 1; j < this.order.length; j++) {
        const a = this.players[this.order[i]];
        const b = this.players[this.order[j]];
        if (a.stunT > 0 || b.stunT > 0) continue;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const d = Math.hypot(dx, dz);
        const minD = 0.92;
        if (d > 0.0001 && d < minD) {
          const push = (minD - d) * 0.5;
          const nx = dx / d;
          const nz = dz / d;
          a.x = clamp(a.x - nx * push, -CONFIG.halfW, CONFIG.halfW);
          a.z = clamp(a.z - nz * push, -CONFIG.halfD, CONFIG.halfD);
          b.x = clamp(b.x + nx * push, -CONFIG.halfW, CONFIG.halfW);
          b.z = clamp(b.z + nz * push, -CONFIG.halfD, CONFIG.halfD);
          resolveObstacles(a, CONFIG.playerRadius);
          resolveObstacles(b, CONFIG.playerRadius);
        }
      }
    }
  }

  handleTimeUp() {
    if (!this.overtime) {
      if (this.score.cats === this.score.dogs) {
        this.overtime = true;
        this.timeLeft = CONFIG.overtimeTime;
        if (!this.goldenInPlay()) this.spawnGolden(0, 0);
        this.emit({ type: 'overtime' });
        return;
      }
      this.finish(this.score.cats > this.score.dogs ? 'cats' : 'dogs');
      return;
    }
    if (this.score.cats === this.score.dogs) this.finish('tie');
    else this.finish(this.score.cats > this.score.dogs ? 'cats' : 'dogs');
  }

  finish(winner) {
    if (this.status === 'ended') return;
    this.status = 'ended';
    this.winner = winner;
    this.yarns = [];
    this.emit({ type: 'finish', winner, scores: { ...this.score } });
  }

  // ---------- Bot brains ----------
  updateBot(p, dt) {
    const ai = p.ai;
    if (!ai) return;
    if (p.stunT > 0) {
      p.input.mx = 0;
      p.input.mz = 0;
      return;
    }
    ai.nextThink -= dt;
    if (ai.nextThink <= 0) {
      ai.nextThink = 0.16 + this.rng() * 0.14;
      this.thinkBot(p);
    }

    const goal = goalPos(p.team);
    let tx = ai.tx;
    let tz = ai.tz;
    if (ai.mode === 'bank') {
      tx = goal.x;
      tz = goal.z;
    } else if (ai.mode === 'hunt') {
      const enemy = this.players[ai.targetId];
      if (enemy) {
        tx = enemy.x + enemy.vx * 0.12;
        tz = enemy.z + enemy.vz * 0.12;
      } else {
        ai.nextThink = 0;
      }
    } else if (ai.mode === 'treat') {
      const t = this.treats.find((q) => q.id === ai.treatId);
      if (t) {
        tx = t.x;
        tz = t.z;
      } else {
        ai.nextThink = 0;
      }
    }

    let dx = tx - p.x;
    let dz = tz - p.z;
    let d = Math.hypot(dx, dz);
    if (d > 0.02) {
      dx /= d;
      dz /= d;
    }

    // Steer around rooftop units when the straight line clips one.
    if (ai.mode !== 'bank' || d > 1.2) {
      for (const o of OBSTACLES) {
        if (segmentHitsAabb(p.x, p.z, tx, tz, o.x, o.z, o.w / 2 + 0.78, o.d / 2 + 0.78)) {
          const leftD = dist(p.x - dz * 2.2, p.z + dx * 2.2, o.x, o.z);
          const rightD = dist(p.x + dz * 2.2, p.z - dx * 2.2, o.x, o.z);
          const side = leftD >= rightD ? 1 : -1;
          const s = ai.unstickT > 0 ? ai.unstickSide : side;
          const nsx = dx * 0.25 - dz * s;
          const nsz = dz * 0.25 + dx * s;
          [dx, dz] = norm(nsx, nsz);
          break;
        }
      }
    }

    // Stuck rescue.
    if (ai.lastX !== null && d > 0.4) {
      const moved = Math.hypot(p.x - ai.lastX, p.z - ai.lastZ);
      if (moved < 0.02) {
        ai.stuckFor += dt;
        if (ai.stuckFor > 0.3) {
          ai.unstickT = 0.55;
          ai.unstickSide = -ai.unstickSide;
          ai.stuckFor = 0;
        }
      } else {
        ai.stuckFor = 0;
      }
    }
    ai.lastX = p.x;
    ai.lastZ = p.z;
    if (ai.unstickT > 0) {
      ai.unstickT -= dt;
      const base = norm(tx - p.x, tz - p.z);
      const [nx, nz] = norm(base[0] - base[1] * ai.unstickSide * 1.6, base[1] + base[0] * ai.unstickSide * 1.6);
      dx = nx;
      dz = nz;
    }

    // Stop fidgeting once parked on the goal pad or right on top of the target.
    if (ai.mode === 'bank' && d < 0.5) {
      p.input.mx = 0;
      p.input.mz = 0;
    } else {
      p.input.mx = dx;
      p.input.mz = dz;
    }
    p.input.dash = false;
    p.input.snare = false;

    if (ai.mode === 'hunt') {
      const enemy = this.players[ai.targetId];
      if (enemy) {
        const ex = enemy.x - p.x;
        const ez = enemy.z - p.z;
        const ed = Math.hypot(ex, ez);
        const facing = ed > 0.01 ? (ex * p.dirX + ez * p.dirZ) / ed : 0;
        if (p.snareCd <= 0 && ed < 6.2 && facing > 0.62) p.input.snare = true;
        if (p.snareCd > 1.15 || !enemy.carry.length || ed > 10.5) {
          ai.mode = 'treat';
          ai.targetId = null;
          ai.nextThink = 0;
        } else if (p.snareCd <= 0 && ed > 3.2 && ed < 7.5 && p.dashCd <= 0 && this.rng() < 0.035) {
          p.input.dash = true;
        }
      }
    } else if (ai.mode === 'bank') {
      if (p.carry.length === 0) {
        ai.mode = 'treat';
        ai.nextThink = 0;
      } else if (d > 3.4 && p.dashCd <= 0) {
        const nearestEnemy = this.nearestEnemyDist(p.x, p.z, p.team, true);
        p.input.dash = true;
        ai.nextThink = Math.min(ai.nextThink, 0.2);
        if (nearestEnemy < 3 && this.rng() < 0.4) ai.unstickSide = -ai.unstickSide;
      }
    } else if (ai.mode === 'treat') {
      const t = this.treats.find((q) => q.id === ai.treatId);
      if (t && d > 3.0 && p.dashCd <= 0 && p.carry.length === 0 && this.rng() < (t.value === 5 ? 0.05 : 0.018)) {
        p.input.dash = true;
      }
    }
  }

  nearestEnemyDist(x, z, team, carryingOnly = false, maxD = Infinity) {
    let best = { d: maxD, id: null };
    for (const id of this.order) {
      const q = this.players[id];
      if (q.team === team || q.stunT > 0) continue;
      if (carryingOnly && q.carry.length === 0) continue;
      const d = dist(x, z, q.x, q.z);
      if (d < best.d) best = { d, id };
    }
    return best.d;
  }

  thinkBot(p) {
    const ai = p.ai;
    const goal = goalPos(p.team);
    const dGoal = dist(p.x, p.z, goal.x, goal.z);
    const carryingGolden = p.carry.includes(5);
    const canCarry = p.carry.length < CONFIG.maxCarry;

    // Decide whether to cash in.
    if (p.carry.length > 0) {
      const nearestEnemy = this.nearestEnemyDist(p.x, p.z, p.team, false);
      const anxious = p.carry.length >= CONFIG.maxCarry
        || carryingGolden
        || this.timeLeft < 8
        || (p.carry.length >= 2 && this.rng() < ai.caution)
        || (nearestEnemy < 2.9 && p.snareCd > 0.6 && this.rng() < 0.7)
        || (this.overtime);
      if (anxious) {
        ai.mode = 'bank';
        ai.targetId = null;
        ai.treatId = null;
        ai.tx = goal.x;
        ai.tz = goal.z;
        return;
      }
    }

    // Hunt a rival who is holding treats (golden holders are everyone's problem).
    if (canCarry || p.carry.length > 0) {
      let bestEnemy = null;
      let bestScore = 0;
      for (const id of this.order) {
        const q = this.players[id];
        if (q.team === p.team || q.stunT > 0 || q.carry.length === 0) continue;
        const d = dist(p.x, p.z, q.x, q.z);
        if (d > 8.4) continue;
        const gold = q.carry.includes(5);
        const score = (gold ? 2.4 : 1) * (1 + q.carry.length * 0.25) * (ai.aggression + 0.35) * 9 / (d + 2.2);
        if (score > bestScore) {
          bestScore = score;
          bestEnemy = q;
        }
      }
      const shouldHunt = bestEnemy && (
        bestEnemy.carry.includes(5)
        || (p.snareCd <= 0.5 && p.carry.length === 0 && this.rng() < ai.aggression + 0.2)
        || (ai.mode === 'hunt' && ai.targetId === bestEnemy.id && this.rng() < 0.6)
      );
      if (shouldHunt) {
        ai.mode = 'hunt';
        ai.targetId = bestEnemy.id;
        ai.treatId = null;
        return;
      }
    }

    // Otherwise chase the best loose treat.
    if (canCarry) {
      let bestTreat = null;
      let bestScore = -Infinity;
      for (const t of this.treats) {
        const d = dist(p.x, p.z, t.x, t.z);
        let score = (t.value === 5 ? 7.5 : 1) * 7 / (d + 2.5);
        if (t.value === 5) score += 4;
        // Slight discount for treats a rival is already standing on.
        for (const id of this.order) {
          const q = this.players[id];
          if (q.id === p.id) continue;
          if (dist(q.x, q.z, t.x, t.z) < 2.2) score *= q.team === p.team ? 0.86 : 0.72;
        }
        if (pointInObstacle(t.x, t.z, 0.5)) score *= 0.5;
        score += this.rng() * 0.6;
        if (score > bestScore) {
          bestScore = score;
          bestTreat = t;
        }
      }
      if (bestTreat) {
        ai.mode = 'treat';
        ai.treatId = bestTreat.id;
        ai.targetId = null;
        ai.tx = bestTreat.x;
        ai.tz = bestTreat.z;
        return;
      }
    }

    // Nothing to grab: drift around midfield / towards your side.
    ai.mode = 'idle';
    ai.targetId = null;
    ai.treatId = null;
    const homeSign = p.team === 'cats' ? -1 : 1;
    ai.tx = homeSign * (1.5 + this.rng() * 2.5);
    ai.tz = (this.rng() - 0.5) * 6;
    if (ai.tx * homeSign < 0) ai.tx *= 0.2;
  }

  snapshot() {
    const players = [];
    for (const id of this.order) {
      const p = this.players[id];
      players.push({
        id: p.id,
        team: p.team,
        x: round2(p.x),
        z: round2(p.z),
        yaw: round3(p.yaw),
        carry: p.carry.slice(),
        stun: round2(p.stunT),
        dashT: round2(p.dashT),
        dashCd: round2(p.dashCd),
        snareCd: round2(p.snareCd),
        points: p.stats.points,
        banks: p.stats.banks,
        snares: p.stats.snares,
        snags: p.stats.snags,
        pounces: p.stats.pounces,
        connected: p.connected,
        isBot: p.isBot,
      });
    }
    return {
      status: this.status,
      scores: { cats: this.score.cats, dogs: this.score.dogs },
      timeLeft: Math.max(0, round2(this.timeLeft)),
      elapsed: round2(this.elapsed),
      overtime: this.overtime,
      goldenNextAt: round2(this.goldenNextAt),
      winner: this.winner,
      players,
      treats: this.treats.map((t) => ({ id: t.id, x: round2(t.x), z: round2(t.z), value: t.value, age: round2(t.age) })),
      yarns: this.yarns.map((y) => ({ id: y.id, x: round2(y.x), z: round2(y.z), vx: round2(y.vx), vz: round2(y.vz), team: y.team })),
    };
  }
}

// Utility for clients: return a roster for a solo match.
export function makeSoloRoster(playerName = 'Rookie', rng = Math.random) {
  const pick = (arr, used) => {
    const pool = arr.filter((n) => !used.has(n));
    return pool[Math.floor(rng() * pool.length)] || arr[0];
  };
  const cats = ['cats', 'cats', 'cats'].map((team, i) => ({ id: i === 0 ? 'you' : 'cb' + i, name: i === 0 ? playerName : '', team, isBot: i !== 0, connected: true }));
  const used = new Set([playerName]);
  for (let i = 1; i < cats.length; i++) {
    cats[i].name = pick(CAT_NAMES, used);
    used.add(cats[i].name);
  }
  const dogs = [0, 1, 2].map((_, i) => {
    const name = pick(DOG_NAMES, used);
    used.add(name);
    return { id: 'db' + (i + 1), name, team: 'dogs', isBot: true, connected: true };
  });
  return [...cats, ...dogs];
}
