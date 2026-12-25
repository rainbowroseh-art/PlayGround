// PAWNFALL — visual effects: gem-burst particles, shockwave rings, flashes, floating score pops.
import * as THREE from 'three';
import { makeGlowTexture } from '../scene-textures.js';

const MAX_PARTICLES = 360;
const RING_COUNT = 10;
const FLASH_COUNT = 7;
const TAU = Math.PI * 2;
const rand = Math.random;
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const GOLD = [0xffd45e, 0xffb03a, 0xfff0b0, 0xff8a52];
const PINK = [0xff63bd, 0xff9ada, 0xffffff, 0xff4d9c];
const WHITE = [0xffffff, 0xdfe8ff, 0xfff4d0];

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export class Fx {
  constructor(scene) {
    this.scene = scene;
    this.glowTex = makeGlowTexture();
    this.dummy = new THREE.Object3D();
    this._color = new THREE.Color();

    // ---- particles (one instanced draw call)
    const geo = new THREE.OctahedronGeometry(0.11, 0);
    const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, toneMapped: false, fog: false });
    this.pmesh = new THREE.InstancedMesh(geo, mat, MAX_PARTICLES);
    this.pmesh.frustumCulled = false;
    this.pmesh.renderOrder = 9;
    this.pmesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    const black = new THREE.Color(0, 0, 0);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.pmesh.setMatrixAt(i, zero);
      this.pmesh.setColorAt(i, black);
    }
    this.pmesh.instanceColor.needsUpdate = true;
    scene.add(this.pmesh);
    this.parts = [];
    for (let i = 0; i < MAX_PARTICLES; i++) {
      this.parts.push({ life: 0, max: 1, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 0.15, sx: 1, sy: 1, sz: 1, gravity: 6, drag: 1.2, rx: 0, ry: 0, rz: 0, wx: 0, wy: 0, wz: 0, color: new THREE.Color(), bounce: false, additive: true });
    }
    this.pNext = 0;
    this.partsActive = 0;

    // ---- shockwave rings
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.8, 1.0, 48);
    for (let i = 0; i < RING_COUNT; i++) {
      const m = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(ringGeo, m);
      mesh.rotation.x = -Math.PI / 2;
      mesh.visible = false;
      mesh.renderOrder = 7;
      scene.add(mesh);
      this.rings.push({ mesh, mat: m, active: false, t: 0, dur: 0.5, r0: 0.4, r1: 2.6, y: 0.07 });
    }

    // ---- additive flash sprites
    this.flashes = [];
    for (let i = 0; i < FLASH_COUNT; i++) {
      const m = new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
      const sp = new THREE.Sprite(m);
      sp.visible = false;
      sp.renderOrder = 8;
      scene.add(sp);
      this.flashes.push({ sprite: sp, mat: m, active: false, t: 0, dur: 0.3, s0: 1, s1: 4 });
    }

    // ---- floating text pops
    this.texts = [];
  }

  // ------------------------------------------------------------- primitives
  burst(x, y, z, opts = {}) {
    const count = opts.count ?? 12;
    const colors = opts.colors ?? GOLD;
    const speed = opts.speed ?? 3;
    const up = opts.up ?? 2.6;
    const size = opts.size ?? 0.15;
    const life = opts.life ?? 0.7;
    const gravity = opts.gravity ?? 7;
    const drag = opts.drag ?? 1.3;
    const spread = opts.spread ?? 1;
    const cone = opts.cone; // {dx, dz, spread}
    for (let n = 0; n < count; n++) {
      const p = this.parts[this.pNext];
      this.pNext = (this.pNext + 1) % MAX_PARTICLES;
      const a = rand() * TAU;
      const h = speed * (0.3 + rand() * 0.8);
      let vx, vz;
      if (cone) {
        const ca = Math.atan2(cone.dx, cone.dz) + (rand() - 0.5) * (cone.spread ?? 0.8);
        vx = Math.sin(ca) * h;
        vz = Math.cos(ca) * h;
      } else {
        vx = Math.cos(a) * h * spread;
        vz = Math.sin(a) * h * spread;
      }
      p.life = p.max = life * (0.65 + rand() * 0.6);
      p.x = x + (rand() - 0.5) * 0.3;
      p.y = y + rand() * 0.35;
      p.z = z + (rand() - 0.5) * 0.3;
      p.vx = vx;
      p.vy = up * (0.35 + rand() * 0.9) + (opts.upBase ?? 0);
      p.vz = vz;
      p.size = size * (0.6 + rand() * 0.85);
      p.sx = 0.7 + rand() * 0.5;
      p.sy = opts.flat ? 0.32 : 0.65 + rand() * 0.75;
      p.sz = 0.7 + rand() * 0.5;
      p.gravity = gravity;
      p.drag = drag;
      p.rx = rand() * TAU; p.ry = rand() * TAU; p.rz = rand() * TAU;
      p.wx = (rand() - 0.5) * 10; p.wy = (rand() - 0.5) * 10; p.wz = (rand() - 0.5) * 10;
      p.color.setHex(Array.isArray(colors) ? pick(colors) : colors);
      p.bounce = opts.bounce === true;
    }
  }

  spawnRing(x, z, opts = {}) {
    const r = this.rings.find((q) => !q.active) || this.rings[0];
    r.active = true;
    r.t = 0;
    r.dur = opts.dur ?? 0.5;
    r.r0 = opts.r0 ?? 0.35;
    r.r1 = opts.r1 ?? 2.7;
    r.y = opts.y ?? 0.07;
    r.mat.color.setHex(opts.color ?? 0xffffff);
    r.mesh.position.set(x, r.y, z);
    r.mesh.visible = true;
    r.delay = opts.delay ?? 0;
  }

  spawnFlash(x, y, z, color, size = 4, dur = 0.3) {
    const f = this.flashes.find((q) => !q.active) || this.flashes[0];
    f.active = true; f.t = 0; f.dur = dur; f.s0 = size * 0.35; f.s1 = size;
    f.mat.color.setHex(color);
    f.sprite.position.set(x, y, z);
    f.sprite.scale.setScalar(f.s0);
    f.sprite.visible = true;
  }

  trail(x, y, z, color, n = 2) {
    this.burst(x, y, z, { count: n, colors: [color, 0xffffff], speed: 0.5, up: 0.45, size: 0.1, life: 0.32, gravity: 1.5, drag: 3, spread: 0.8 });
  }

  // ---------------------------------------------------------- composite cues
  pickup(x, z, colorHex, golden = false) {
    const c = typeof colorHex === 'string' ? parseInt(colorHex.replace('#', ''), 16) : colorHex;
    this.spawnRing(x, z, { color: golden ? 0xffc94d : c, r0: 0.15, r1: golden ? 1.7 : 0.95, dur: golden ? 0.55 : 0.32, y: 0.06 });
    this.burst(x, 0.55, z, {
      count: golden ? 18 : 7, colors: golden ? GOLD : [0xffd45e, 0xffb347, 0xfff1c2], speed: golden ? 3.4 : 1.9, up: golden ? 3.4 : 2.1,
      size: golden ? 0.19 : 0.13, life: golden ? 0.7 : 0.45, gravity: 6.5, drag: 1.2,
    });
    if (golden) this.spawnFlash(x, 0.8, z, 0xffc54d, 4.2, 0.36);
  }

  snag(x, z, golden = false) {
    this.spawnRing(x, z, { color: 0xffd45e, r0: 0.25, r1: golden ? 2.4 : 1.5, dur: 0.42, y: 0.08 });
    this.burst(x, 0.6, z, {
      count: golden ? 22 : 11, colors: GOLD, speed: golden ? 3.8 : 2.6, up: golden ? 3.4 : 2.6, size: golden ? 0.18 : 0.13,
      life: golden ? 0.75 : 0.55, gravity: 6.5, drag: 1.1,
    });
  }

  bank(x, z, teamColorHex, points, golden = false) {
    const c = parseInt(teamColorHex.replace('#', ''), 16);
    this.spawnRing(x, z, { color: c, r0: 0.6, r1: golden ? 4.5 : 3.5, dur: 0.62, y: 0.08 });
    this.spawnRing(x, z, { color: 0xffffff, r0: 0.3, r1: golden ? 3.0 : 2.2, dur: 0.45, y: 0.1, delay: 0.06 });
    if (golden) this.spawnRing(x, z, { color: 0xffc94d, r0: 1.0, r1: 5.4, dur: 0.8, y: 0.12, delay: 0.1 });
    this.burst(x, 1.5, z, { count: golden ? 40 : 20, colors: [c, 0xffffff, ...GOLD], speed: golden ? 5.6 : 4.0, up: golden ? 6.2 : 4.8, size: golden ? 0.2 : 0.16, life: golden ? 1.1 : 0.85, gravity: 8.5, drag: 0.9 });
    this.spawnFlash(x, 1.6, z, golden ? 0xffc94d : c, golden ? 7.5 : 5.2, 0.42);
    this.spawnText(x, 2.1, z, `+${points}`, golden ? '#ffe27a' : '#ffffff');
  }

  snare(x, z) {
    this.spawnRing(x, z, { color: 0xff63bd, r0: 0.3, r1: 2.2, dur: 0.45, y: 0.08 });
    this.spawnRing(x, z, { color: 0xffd0ee, r0: 0.1, r1: 1.3, dur: 0.3, y: 0.1, delay: 0.04 });
    this.burst(x, 0.8, z, { count: 18, colors: PINK, speed: 3.3, up: 3.0, size: 0.16, life: 0.62, gravity: 6, drag: 1.4 });
    this.spawnFlash(x, 0.85, z, 0xff63bd, 3.4, 0.3);
    this.spawnText(x, 1.9, z, 'WRAPPED!', '#ff9ada', 0.85);
  }

  goldenDrop(x, z) {
    this.spawnRing(x, z, { color: 0xffd45e, r0: 0.4, r1: 3.8, dur: 0.7, y: 0.08 });
    this.spawnRing(x, z, { color: 0xfff2b0, r0: 0.2, r1: 2.6, dur: 0.55, y: 0.1, delay: 0.08 });
    this.spawnRing(x, z, { color: 0xff9b3a, r0: 0.8, r1: 5.0, dur: 0.9, y: 0.06, delay: 0.16 });
    this.burst(x, 1.0, z, { count: 46, colors: [...GOLD, 0xffffff], speed: 5.2, up: 6.0, size: 0.2, life: 1.1, gravity: 6, drag: 1.0 });
    this.spawnFlash(x, 1.8, z, 0xffc54d, 9, 0.55);
    this.spawnText(x, 2.4, z, 'GOLDEN!', '#ffe27a', 1.1);
  }

  overtime(x = 0, z = 0) {
    this.spawnRing(x, z, { color: 0xff63bd, r0: 0.5, r1: 7.5, dur: 0.9, y: 0.08 });
    this.spawnRing(x, z, { color: 0xffd45e, r0: 0.3, r1: 5.5, dur: 0.75, y: 0.1, delay: 0.12 });
    this.burst(x, 1.2, z, { count: 50, colors: [...PINK, ...GOLD, 0xffffff], speed: 6.2, up: 7.0, size: 0.2, life: 1.15, gravity: 7, drag: 1.0 });
    this.spawnFlash(x, 2.0, z, 0xff7ac8, 11, 0.6);
  }

  // ------------------------------------------------------- floating 3D text
  spawnText(x, y, z, text, color = '#ffe27a', height = 0.68) {
    const W = 512;
    const H = 160;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    let size = 106;
    ctx.font = `400 ${size}px "Lilita One", "Arial Black", Impact, sans-serif`;
    const tw = ctx.measureText(text).width;
    if (tw > W - 44) {
      size = Math.max(54, Math.floor((size * (W - 44)) / tw));
      ctx.font = `400 ${size}px "Lilita One", "Arial Black", Impact, sans-serif`;
    }
    ctx.shadowColor = 'rgba(4, 6, 20, 0.8)';
    ctx.shadowBlur = 16;
    ctx.shadowOffsetY = 8;
    ctx.lineWidth = 18;
    ctx.strokeStyle = 'rgba(8, 10, 30, 0.92)';
    ctx.strokeText(text, W / 2, H / 2 + 4);
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.lineWidth = 6;
    ctx.strokeStyle = 'rgba(8, 10, 30, 0.9)';
    ctx.strokeText(text, W / 2, H / 2 + 4);
    ctx.fillStyle = color;
    ctx.fillText(text, W / 2, H / 2 + 4);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
    const sp = new THREE.Sprite(mat);
    const aspect = W / H;
    const measured = Math.max(1.4, Math.min(4.4, 0.3 * text.length + 0.95));
    sp.position.set(x, y, z);
    sp.scale.set(height * aspect * (measured / 3.2), height, 1);
    sp.renderOrder = 40;
    this.scene.add(sp);
    this.texts.push({ sprite: sp, mat, tex, t: 0, dur: 1.05, y0: y, rise: 1.45, sx: sp.scale.x, sy: sp.scale.y, start: performance.now() });
  }

  // ---------------------------------------------------------------- update
  update(dt) {
    // particles
    let active = 0;
    const dummy = this.dummy;
    for (let i = 0; i < MAX_PARTICLES; i++) {
      const p = this.parts[i];
      if (p.life <= 0) continue;
      active++;
      p.life -= dt;
      if (p.life <= 0) {
        dummy.position.set(0, -50, 0);
        dummy.rotation.set(0, 0, 0);
        dummy.scale.setScalar(0.0001);
        dummy.updateMatrix();
        this.pmesh.setMatrixAt(i, dummy.matrix);
        this._color.setRGB(0, 0, 0);
        this.pmesh.setColorAt(i, this._color);
        continue;
      }
      const k = Math.exp(-p.drag * dt);
      p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.gravity * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.bounce && p.y < 0.08) {
        p.y = 0.08;
        if (p.vy < -0.6) p.vy = -p.vy * 0.35; else p.vy = 0;
        p.vx *= 0.72; p.vz *= 0.72;
      }
      p.rx += p.wx * dt; p.ry += p.wy * dt; p.rz += p.wz * dt;
      const t = p.life / p.max;
      const grow = Math.min(1, t * 5) * (t > 0.86 ? (1 - t) / 0.14 : 1);
      const s = Math.max(0.0001, p.size * Math.max(0.05, grow));
      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.set(p.rx, p.ry, p.rz);
      dummy.scale.set(s * p.sx, s * p.sy, s * p.sz);
      dummy.updateMatrix();
      this.pmesh.setMatrixAt(i, dummy.matrix);
      this._color.copy(p.color);
      // fade out via color (additive blending)
      const fade = Math.min(1, t * 2.2);
      this._color.multiplyScalar(fade);
      this.pmesh.setColorAt(i, this._color);
    }
    if (active > 0 || this.partsActive > 0) {
      this.pmesh.instanceMatrix.needsUpdate = true;
      this.pmesh.instanceColor.needsUpdate = true;
    }
    this.partsActive = active;

    // rings
    for (const r of this.rings) {
      if (!r.active) continue;
      if (r.delay > 0) { r.delay -= dt; continue; }
      r.t += dt;
      const t = Math.min(1, r.t / r.dur);
      const e = easeOutCubic(t);
      const rad = r.r0 + (r.r1 - r.r0) * e;
      r.mesh.scale.setScalar(rad);
      r.mat.opacity = Math.pow(1 - t, 1.6) * 0.9;
      if (t >= 1) { r.active = false; r.mesh.visible = false; }
    }

    // flashes
    for (const f of this.flashes) {
      if (!f.active) continue;
      f.t += dt;
      const t = Math.min(1, f.t / f.dur);
      const e = easeOutCubic(t);
      f.sprite.scale.setScalar(f.s0 + (f.s1 - f.s0) * e);
      f.mat.opacity = Math.pow(1 - t, 1.8) * 0.85;
      if (t >= 1) { f.active = false; f.sprite.visible = false; }
    }

    // texts
    for (let i = this.texts.length - 1; i >= 0; i--) {
      const tx = this.texts[i];
      tx.t += dt;
      const t = tx.t / tx.dur;
      if (t >= 1) {
        this.scene.remove(tx.sprite);
        tx.mat.dispose();
        tx.tex.dispose();
        this.texts.splice(i, 1);
        continue;
      }
      const rise = easeOutCubic(Math.min(1, t * 1.25));
      tx.sprite.position.y = tx.y0 + rise * tx.rise;
      const pop = t < 0.22 ? easeOutBack(t / 0.22) : 1;
      const out = t > 0.72 ? 1 - (t - 0.72) / 0.28 : 1;
      tx.sprite.scale.set(tx.sx * pop * (0.85 + 0.15 * out), tx.sy * pop, 1);
      tx.mat.opacity = Math.max(0, Math.min(1, out * 1.4));
    }
  }
}
