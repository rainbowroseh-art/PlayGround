// PAWNFALL — dynamic world: camera rig, critters, treats, yarn projectiles, golden glow.
import * as THREE from 'three';
import { CONFIG, TREAT_SPAWNS, goalPos } from '../sim.js';
import { Critter, TEAM_HEX } from './critters.js';
import { makeStarGeometry, canvasTexture } from '../scene-textures.js';

const TAU = Math.PI * 2;
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function makeYarnTexture() {
  return canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#ff63bd';
    ctx.fillRect(0, 0, w, h);
    const shades = ['#ff8ed3', '#e0479f', '#ffb3e2', '#c93a91'];
    for (let i = 0; i < 16; i++) {
      ctx.strokeStyle = shades[i % shades.length];
      ctx.lineWidth = 4 + (i % 3) * 2;
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, 64, 20 + (i % 4) * 9, (i / 16) * Math.PI, 0, Math.PI * 1.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, 30 + (i % 3) * 12, 64, (i / 16) * Math.PI, 0, Math.PI);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 46 - i * 8, i * 1.2, i * 1.2 + 1.3);
      ctx.stroke();
    }
  });
}

// Visual-only roster lineup used during countdowns, before any snapshot arrives.
export function makeLineupState(roster, config = CONFIG) {
  const counts = { cats: 0, dogs: 0 };
  const players = roster.map((r) => {
    const team = r.team === 'dogs' ? 'dogs' : 'cats';
    const slot = counts[team]++;
    const gx = goalPos(team).x;
    const x = gx + (team === 'cats' ? 1.95 : -1.95);
    const z = Math.max(-3.2, Math.min(3.2, (slot - 1) * 2.45));
    const dirX = team === 'cats' ? 1 : -1;
    return {
      id: r.id, team, x, z, yaw: Math.atan2(dirX, 0), carry: [], stun: 0, dashT: 0,
      snareCd: 0, dashCd: 0, connected: true, isBot: !!r.isBot, points: 0, banks: 0, snares: 0, snags: 0, pounces: 0,
    };
  });
  const treats = TREAT_SPAWNS.slice(0, 4).map((p, i) => ({ id: 'lineup' + i, x: p[0], z: p[1], value: 1, age: 1 }));
  return {
    status: 'ready', scores: { cats: 0, dogs: 0 }, timeLeft: config.matchTime ?? CONFIG.matchTime, elapsed: 0,
    overtime: false, goldenNextAt: CONFIG.firstGoldenAt, winner: null, players, treats, yarns: [],
  };
}

export class World {
  constructor({ scene, camera, fx, arena }) {
    this.scene = scene;
    this.camera = camera;
    this.fx = fx;
    this.arena = arena;

    this.players = new Map();
    this.treats = new Map();
    this.yarns = new Map();
    this.roster = new Map();
    this.variants = new Map();
    this.localId = null;
    this.time = 0;

    this.cam = {
      target: new THREE.Vector3(0, 0.85, -0.35),
      dir: new THREE.Vector3(0, 1.18, 0.86).normalize(),
      baseDist: 30,
      portrait: false,
      shake: 0,
      intro: 0,
    };

    this.res = {
      glowTex: arena.glowTex,
      beamTex: arena.beamTex,
      shadowDotTex: arena.shadowDotTex,
      starGeo: makeStarGeometry(0.3, 0.145, 0.1),
      goldenStarGeo: makeStarGeometry(0.52, 0.25, 0.16),
      starMat: new THREE.MeshStandardMaterial({ color: 0xffc24d, emissive: 0xff9a2e, emissiveIntensity: 0.95, roughness: 0.3, metalness: 0.35 }),
      goldenMat: new THREE.MeshStandardMaterial({ color: 0xffe07a, emissive: 0xffc23a, emissiveIntensity: 1.6, roughness: 0.22, metalness: 0.5 }),
      goldRingMat: new THREE.MeshBasicMaterial({ color: 0xffd45e, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false }),
      beamMat: new THREE.MeshBasicMaterial({ map: arena.beamTex, color: 0xffc24d, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }),
      yarnMat: new THREE.MeshStandardMaterial({ map: makeYarnTexture(), roughness: 0.72, metalness: 0.05, emissive: 0x7a1f58, emissiveIntensity: 0.55 }),
      yarnTailMat: new THREE.MeshBasicMaterial({ color: 0xff8ad4, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false }),
      yarnGeo: new THREE.SphereGeometry(0.25, 16, 12),
      yarnTailGeo: new THREE.ConeGeometry(0.21, 1.0, 10, 1, true),
      discGeo: new THREE.CircleGeometry(0.5, 28),
      ringGeo: new THREE.TorusGeometry(0.66, 0.036, 8, 40),
      beamGeo: new THREE.CylinderGeometry(0.5, 0.82, 7, 24, 1, true),
    };

    this.goldenLight = new THREE.PointLight(0xffc65a, 0, 13, 2);
    this.goldenLight.position.set(0, 1.2, 0);
    scene.add(this.goldenLight);

    this.resize();
  }

  // --------------------------------------------------------------- camera
  resize() {
    const w = window.innerWidth;
    const h = Math.max(1, window.innerHeight);
    const aspect = w / h;
    this.cam.portrait = aspect < 0.92;
    this.camera.aspect = aspect;
    this.camera.fov = 38;
    this.camera.near = 0.1;
    this.camera.far = 360;
    this.camera.updateProjectionMatrix();
    this.fitCamera();
  }

  fitCamera() {
    const portrait = this.cam.portrait;
    // Landscape: look from +z, cats on the left. Portrait: look from +x so the long axis is vertical
    // (cats at the top, dogs at the bottom).
    const dir = portrait
      ? new THREE.Vector3(0.7, 1.3, 0.05).normalize()
      : new THREE.Vector3(0.0, 1.16, 0.86).normalize();
    this.cam.dir.copy(dir);
    const target = this.cam.target;
    const corners = [];
    for (const x of [-13.2, 13.2]) for (const y of [-0.2, 6.4]) for (const z of [-10.6, 10.2]) corners.push(new THREE.Vector3(x, y, z));
    // The tall neon sign needs a little extra headroom at the back wall.
    corners.push(new THREE.Vector3(-5.9, 7.25, -10.3), new THREE.Vector3(5.9, 7.25, -10.3));
    let dist = 30;
    const cam = this.camera;
    const mx0 = 0.94, my0 = 0.93;
    for (let i = 0; i < 12; i++) {
      cam.position.copy(target).addScaledVector(dir, dist);
      cam.lookAt(target);
      cam.updateMatrixWorld(true);
      let mx = 0, my = 0;
      for (const c of corners) {
        const p = c.clone().project(cam);
        mx = Math.max(mx, Math.abs(p.x));
        my = Math.max(my, Math.abs(p.y));
      }
      const f = Math.max(mx / mx0, my / my0);
      if (Math.abs(f - 1) < 0.006) break;
      dist *= Math.min(1.7, Math.max(0.55, f));
    }
    this.cam.baseDist = dist;
  }

  updateCamera(dt, view = {}) {
    const cam = this.camera;
    const c = this.cam;
    const t = this.time;
    let D = c.baseDist;
    let az = 0;
    if (view.orbit) az = Math.sin(t * 0.115) * (c.portrait ? 0.06 : 0.16);
    c.intro *= Math.exp(-dt * 3.4);
    D *= 1 + 0.075 * c.intro;
    if (view.play) D *= 0.962 + 0.008 * Math.sin(t * 0.55);
    if (view.hype) D *= 1 - 0.018 * view.hype;
    if (view.zoom) D += view.zoom;
    const cos = Math.cos(az);
    const sin = Math.sin(az);
    const dx = c.dir.x * cos + c.dir.z * sin;
    const dz = -c.dir.x * sin + c.dir.z * cos;
    cam.position.set(c.target.x + dx * D, c.target.y + c.dir.y * D, c.target.z + dz * D);
    if (c.shake > 0.0006) {
      cam.position.x += (Math.random() - 0.5) * c.shake;
      cam.position.y += (Math.random() - 0.5) * c.shake;
      cam.position.z += (Math.random() - 0.5) * c.shake * 0.6;
      c.shake *= Math.exp(-dt * 7.5);
    }
    cam.lookAt(c.target);
  }

  shake(amount) {
    this.cam.shake = Math.min(0.9, Math.max(this.cam.shake, amount));
  }

  punch(amount = 0.85) {
    this.cam.intro = Math.max(this.cam.intro, amount);
  }

  // ------------------------------------------------------------- lifecycle
  reset(roster, localId = null) {
    for (const c of this.players.values()) c.dispose();
    this.players.clear();
    this.clearTreats();
    this.clearYarns();
    this.roster = new Map(roster.map((r) => [r.id, { name: r.name || 'Stray', team: r.team === 'dogs' ? 'dogs' : 'cats', isBot: !!r.isBot }]));
    const slots = { cats: 0, dogs: 0 };
    this.variants = new Map();
    for (const r of roster) {
      const team = r.team === 'dogs' ? 'dogs' : 'cats';
      this.variants.set(r.id, slots[team]++);
    }
    this.localId = localId;
    this.goldenLight.intensity = 0;
  }

  clearTreats() {
    for (const v of this.treats.values()) this.disposeTreat(v);
    this.treats.clear();
  }

  clearYarns() {
    for (const v of this.yarns.values()) this.disposeYarn(v);
    this.yarns.clear();
  }

  disposeTreat(v) {
    this.scene.remove(v.group);
    v.glowMat.dispose();
    v.discMat.dispose();
  }

  disposeYarn(v) {
    this.scene.remove(v.group);
    v.glowMat.dispose();
  }

  createTreat(t) {
    const res = this.res;
    const golden = t.value === 5;
    const g = new THREE.Group();
    g.position.set(t.x, 0, t.z);
    const spin = new THREE.Group();
    g.add(spin);
    const star = new THREE.Mesh(golden ? res.goldenStarGeo : res.starGeo, golden ? res.goldenMat : res.starMat);
    star.position.y = 0.62;
    star.castShadow = !golden;
    spin.add(star);
    const glowMat = new THREE.SpriteMaterial({ map: res.glowTex, color: golden ? 0xffc94d : 0xffa93a, transparent: true, opacity: golden ? 0.9 : 0.48, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const glow = new THREE.Sprite(glowMat);
    glow.position.y = 0.62;
    glow.scale.setScalar(golden ? 2.4 : 1.05);
    g.add(glow);
    const discMat = new THREE.MeshBasicMaterial({ map: res.glowTex, color: golden ? 0xffc24d : 0xff9b3a, transparent: true, opacity: golden ? 0.8 : 0.34, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const disc = new THREE.Mesh(res.discGeo, discMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.03;
    disc.scale.setScalar(golden ? 3.3 : 1.75);
    g.add(disc);
    const view = { group: g, spin, star, glow, glowMat, discMat, golden, phase: Math.random() * TAU, tx: t.x, tz: t.z, id: t.id, pop: 0 };
    if (golden) {
      const ring = new THREE.Mesh(res.ringGeo, res.goldRingMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.07;
      g.add(ring);
      view.ring = ring;
      const beam = new THREE.Mesh(res.beamGeo, res.beamMat);
      beam.position.y = 3.55;
      beam.renderOrder = 3;
      g.add(beam);
      view.beam = beam;
    }
    this.scene.add(g);
    this.treats.set(t.id, view);
    return view;
  }

  createYarn(y) {
    const res = this.res;
    const g = new THREE.Group();
    const ball = new THREE.Mesh(res.yarnGeo, res.yarnMat);
    ball.position.y = 0.62;
    ball.castShadow = true;
    g.add(ball);
    const glowMat = new THREE.SpriteMaterial({ map: res.glowTex, color: 0xff79c9, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
    const glow = new THREE.Sprite(glowMat);
    glow.position.y = 0.62;
    glow.scale.setScalar(1.25);
    g.add(glow);
    const tail = new THREE.Mesh(res.yarnTailGeo, res.yarnTailMat);
    tail.position.set(0, 0.62, -0.5);
    tail.rotation.x = -Math.PI / 2;
    g.add(tail);
    g.position.set(y.x, 0, y.z);
    const view = { group: g, ball, glowMat, tx: y.x, tz: y.z, yaw: Math.atan2(y.vx, y.vz), targetYaw: Math.atan2(y.vx, y.vz), init: false };
    this.scene.add(g);
    this.yarns.set(y.id, view);
    return view;
  }

  // ---------------------------------------------------------------- apply
  apply(state, dt, localId, opts = {}) {
    this.localId = localId;
    const hard = opts.hard === true;
    const extrap = Math.max(0, Math.min(0.09, opts.yarnExtrap || 0));
    const showLocal = opts.showLocal !== false;

    const alive = new Set();
    for (const p of state.players) {
      alive.add(p.id);
      let c = this.players.get(p.id);
      if (!c) {
        const info = this.roster.get(p.id) || { name: p.name || 'Stray', team: p.team };
        c = new Critter({
          id: p.id, name: info.name, team: p.team, variant: this.variants.get(p.id) ?? 0,
          local: p.id === localId, shadowDotTex: this.res.shadowDotTex, glowTex: this.res.glowTex,
        });
        this.scene.add(c.group);
        this.players.set(p.id, c);
      }
      c.setVisible(true);
      c.setTarget(p.x, p.z, p.yaw, hard || !c.hasTarget);
      c.setRuntime({ carry: p.carry || [], stun: p.stun || 0, dashT: p.dashT || 0, connected: p.connected });
      c.showLocal = showLocal && p.id === localId;
    }
    for (const c of this.players.values()) {
      if (!alive.has(c.id) && c.visible) c.setVisible(false);
    }

    const tAlive = new Set();
    for (const t of state.treats || []) {
      tAlive.add(t.id);
      let v = this.treats.get(t.id);
      if (!v) v = this.createTreat(t);
      v.tx = t.x;
      v.tz = t.z;
      if (hard) v.group.position.set(t.x, 0, t.z);
    }
    for (const id of [...this.treats.keys()]) {
      if (!tAlive.has(id)) {
        this.disposeTreat(this.treats.get(id));
        this.treats.delete(id);
      }
    }

    const yAlive = new Set();
    for (const y of state.yarns || []) {
      yAlive.add(y.id);
      let v = this.yarns.get(y.id);
      if (!v) v = this.createYarn(y);
      const px = y.x + y.vx * extrap;
      const pz = y.z + y.vz * extrap;
      v.tx = px;
      v.tz = pz;
      v.targetYaw = Math.atan2(y.vx, y.vz);
      if (hard || !v.init) {
        v.group.position.set(px, 0, pz);
        v.yaw = v.targetYaw;
        v.init = true;
      }
    }
    for (const id of [...this.yarns.keys()]) {
      if (!yAlive.has(id)) {
        this.disposeYarn(this.yarns.get(id));
        this.yarns.delete(id);
      }
    }

    // Warm amber point light that follows the Golden Squeak (loose or carried).
    let light = null;
    const gt = (state.treats || []).find((t) => t.value === 5);
    if (gt) light = { x: gt.x, y: 1.05, z: gt.z, i: 20 };
    else {
      const carrier = (state.players || []).find((p) => p.carry && p.carry.includes(5));
      if (carrier) light = { x: carrier.x, y: 1.75, z: carrier.z, i: 15 };
    }
    this.goldenLight.intensity += ((light ? light.i : 0) - this.goldenLight.intensity) * Math.min(1, dt * 8);
    if (light) this.goldenLight.position.set(light.x, light.y, light.z);
  }

  // --------------------------------------------------------------- update
  update(dt, view = {}) {
    this.time += dt;
    const t = this.time;

    for (const v of this.treats.values()) {
      const k = 1 - Math.exp(-dt * 26);
      v.group.position.x += (v.tx - v.group.position.x) * k;
      v.group.position.z += (v.tz - v.group.position.z) * k;
      v.pop = Math.min(1, v.pop + dt * 4.4);
      const pop = Math.max(0.001, easeOutBack(v.pop));
      v.spin.scale.setScalar(pop * (v.golden ? 1 + 0.05 * Math.sin(t * 4 + v.phase) : 1));
      v.spin.rotation.y = t * (v.golden ? 2.1 : 1.45) + v.phase;
      v.star.position.y = 0.62 + Math.sin(t * 2.5 + v.phase) * (v.golden ? 0.11 : 0.075);
      v.glowMat.opacity = (v.golden ? 0.72 : 0.4) + Math.sin(t * 3.2 + v.phase) * (v.golden ? 0.22 : 0.12);
      if (v.golden) {
        v.ring.rotation.z = t * 0.9;
        v.ring.scale.setScalar(1 + 0.08 * Math.sin(t * 3.2 + v.phase));
        v.discMat.opacity = 0.62 + 0.2 * Math.sin(t * 3.1 + v.phase);
      }
    }

    for (const v of this.yarns.values()) {
      const k = 1 - Math.exp(-dt * 34);
      v.group.position.x += (v.tx - v.group.position.x) * k;
      v.group.position.z += (v.tz - v.group.position.z) * k;
      let dy = v.targetYaw - v.yaw;
      dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      v.yaw += dy * Math.min(1, dt * 24);
      v.group.rotation.y = v.yaw;
      v.ball.rotation.x += dt * 11;
      v.ball.rotation.z += dt * 15;
      v.glowMat.opacity = 0.52 + 0.2 * Math.sin(t * 22 + v.group.position.x * 2);
    }

    for (const c of this.players.values()) {
      if (c.visible) c.update(dt, t, this.fx);
    }

    this.updateCamera(dt, view);
    void TEAM_HEX;
  }
}
