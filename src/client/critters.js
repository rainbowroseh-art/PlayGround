// PAWNFALL — procedural cat & dog critters: models, nameplates, loot orbits, stun wraps.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makeStarGeometry, makeLabelTexture } from '../scene-textures.js';

const TAU = Math.PI * 2;

export const TEAM_ACCENT = { cats: 0x55e7ff, dogs: 0xff8a62 };
export const TEAM_HEX = { cats: '#55e7ff', dogs: '#ff8a62' };
export const TEAM_SOFT = { cats: '#9ff2ff', dogs: '#ffb595' };

const PALETTES = {
  cats: [
    { fur: '#f2a44e', dark: '#c9782c', belly: '#fff1dc', sock: '#fff4e6' },
    { fur: '#ece4d8', dark: '#c6b9a4', belly: '#ffffff', sock: '#ffffff' },
    { fur: '#8e97b8', dark: '#646d8f', belly: '#e3e9ff', sock: '#eef2ff' },
  ],
  dogs: [
    { fur: '#c98a55', dark: '#9a6236', belly: '#f9e7cc', sock: '#f9e7cc' },
    { fur: '#50546f', dark: '#34374c', belly: '#c9cedf', sock: '#b9bfd6' },
    { fur: '#efe2c8', dark: '#b8a581', belly: '#fff8ec', sock: '#fff8ec' },
  ],
};

// ---------- shared geometry & materials (created lazily, reused by every critter)
const GEO = {};
const MAT = {};
let sharedReady = false;

function ensureShared() {
  if (sharedReady) return;
  sharedReady = true;

  GEO.star = makeStarGeometry(1, 0.48, 0.3);
  GEO.sphere = new THREE.SphereGeometry(1, 18, 14);
  GEO.sphereLo = new THREE.SphereGeometry(1, 10, 8);
  GEO.bodyCat = new RoundedBoxGeometry(0.72, 0.66, 0.94, 4, 0.3);
  GEO.bodyDog = new RoundedBoxGeometry(0.8, 0.62, 0.9, 4, 0.28);
  GEO.earCone = new THREE.ConeGeometry(1, 1, 4, 1);
  GEO.bandana = new THREE.ConeGeometry(1, 1, 4, 1);
  GEO.collar = new THREE.TorusGeometry(1, 0.2, 8, 24);
  GEO.cylinder = new THREE.CylinderGeometry(1, 1, 1, 8);
  GEO.ring = new THREE.RingGeometry(0.74, 0.87, 40);
  GEO.ringGlow = new THREE.RingGeometry(0.44, 0.74, 36);
  GEO.wrap = new THREE.TorusGeometry(1, 0.1, 8, 28);
  GEO.foot = new THREE.SphereGeometry(1, 12, 9);
  GEO.tailDog = new THREE.CylinderGeometry(0.045, 0.075, 0.42, 8);

  // Cat tail curve.
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.07, -0.24),
    new THREE.Vector3(0, 0.33, -0.44),
    new THREE.Vector3(0, 0.62, -0.38),
  ]);
  GEO.tailCat = new THREE.TubeGeometry(curve, 12, 0.062, 7, false);

  MAT.dark = new THREE.MeshStandardMaterial({ color: 0x1a1626, roughness: 0.28, metalness: 0.15 });
  MAT.eye = new THREE.MeshStandardMaterial({ color: 0x140f1f, roughness: 0.12, metalness: 0.25 });
  MAT.glint = new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false });
  MAT.innerEar = new THREE.MeshStandardMaterial({ color: 0xffb1c6, roughness: 0.75 });
  MAT.whisker = new THREE.MeshBasicMaterial({ color: 0xf2f4ff, transparent: true, opacity: 0.82, toneMapped: false, fog: false });
  MAT.goldStar = new THREE.MeshStandardMaterial({ color: 0xffc650, emissive: 0xff9a2a, emissiveIntensity: 1.25, roughness: 0.28, metalness: 0.35 });
  MAT.goldenStar = new THREE.MeshStandardMaterial({ color: 0xfff3b0, emissive: 0xffc23e, emissiveIntensity: 2.1, roughness: 0.2, metalness: 0.45 });
  MAT.tag = new THREE.MeshStandardMaterial({ color: 0xffd45e, emissive: 0xffa93a, emissiveIntensity: 0.6, roughness: 0.28, metalness: 0.6 });
  MAT.yarnPink = new THREE.MeshStandardMaterial({ color: 0xff69c2, emissive: 0xb02a7d, emissiveIntensity: 0.75, roughness: 0.55, metalness: 0.05 });
  MAT.stunStar = new THREE.MeshBasicMaterial({ color: 0xffe27a, toneMapped: false, fog: false });
  MAT.ringCats = new THREE.MeshBasicMaterial({ color: TEAM_ACCENT.cats, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
  MAT.ringDogs = new THREE.MeshBasicMaterial({ color: TEAM_ACCENT.dogs, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false });
  MAT.accent = {
    cats: new THREE.MeshStandardMaterial({ color: 0x55e7ff, emissive: 0x229dbf, emissiveIntensity: 0.65, roughness: 0.38, metalness: 0.2 }),
    dogs: new THREE.MeshStandardMaterial({ color: 0xff8a62, emissive: 0xbf4a24, emissiveIntensity: 0.65, roughness: 0.38, metalness: 0.2 }),
  };
}

const furCache = new Map();
function furMat(team, variant, part) {
  const key = team + variant + part;
  let m = furCache.get(key);
  if (!m) {
    const pal = PALETTES[team][variant % 3];
    m = new THREE.MeshStandardMaterial({ color: pal[part], roughness: part === 'belly' || part === 'sock' ? 0.92 : 0.82, metalness: 0.02 });
    furCache.set(key, m);
  }
  return m;
}

function teamOf(team) { return team === 'dogs' ? 'dogs' : 'cats'; }

export class Critter {
  constructor({ id, name, team, variant = 0, local = false, shadowDotTex, glowTex, visible = true }) {
    ensureShared();
    this.id = id;
    this.name = name || 'Stray';
    this.team = teamOf(team);
    this.variant = variant % 3;
    this.local = !!local;
    this.visible = visible !== false;

    // Display + target state
    this.x = 0; this.z = 0; this.tx = 0; this.tz = 0;
    this.yaw = 0; this.tyaw = 0;
    this.hasTarget = false;
    this.speed = 0; this.run = 0;
    this.phase = Math.random() * TAU;
    this.seed = Math.random() * TAU;
    this.dirX = 0; this.dirZ = 1;
    this.carry = [];
    this.stun = 0;
    this.dashT = 0;
    this.showLocal = this.local;
    this.trailAcc = 0;
    this.dead = false;

    const teamKey = this.team;
    const v = this.variant;
    const isCat = teamKey === 'cats';
    const accent = TEAM_ACCENT[teamKey];
    const accentHex = TEAM_HEX[teamKey];
    const fur = furMat(teamKey, v, 'fur');
    const dark = furMat(teamKey, v, 'dark');
    const belly = furMat(teamKey, v, 'belly');
    const sock = furMat(teamKey, v, 'sock');

    const root = new THREE.Group();
    this.group = root;

    // Soft contact shadow blob.
    const blob = new THREE.Mesh(
      new THREE.CircleGeometry(0.66, 22),
      new THREE.MeshBasicMaterial({ map: shadowDotTex, transparent: true, opacity: 0.62, depthWrite: false, toneMapped: false, fog: false })
    );
    blob.rotation.x = -Math.PI / 2;
    blob.position.y = 0.018;
    blob.renderOrder = 1;
    root.add(blob);

    // Team-tinted glow pool under every critter.
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(0.72, 26),
      new THREE.MeshBasicMaterial({ map: glowTex, color: accent, transparent: true, opacity: 0.36, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })
    );
    pool.rotation.x = -Math.PI / 2;
    pool.position.y = 0.028;
    pool.renderOrder = 2;
    root.add(pool);
    this.poolMat = pool.material;

    // Ring marking the local player.
    this.localRingMat = new THREE.MeshBasicMaterial({ color: 0xfff6dd, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
    const localRing = new THREE.Mesh(GEO.ring, this.localRingMat);
    localRing.rotation.x = -Math.PI / 2;
    localRing.position.y = 0.04;
    localRing.renderOrder = 3;
    localRing.visible = false;
    root.add(localRing);
    this.localRing = localRing;

    this.hopper = new THREE.Group();
    root.add(this.hopper);
    const hop = this.hopper;

    // ---- body
    const body = new THREE.Mesh(isCat ? GEO.bodyCat : GEO.bodyDog, fur);
    body.position.set(0, 0.55, -0.02);
    body.castShadow = true;
    hop.add(body);
    const chest = new THREE.Mesh(GEO.sphere, belly);
    chest.scale.set(0.27, 0.29, 0.17);
    chest.position.set(0, 0.47, isCat ? 0.37 : 0.35);
    hop.add(chest);

    // ---- feet
    this.feet = [];
    const footDefs = [
      [-0.215, 0.34, 0], [0.215, 0.34, Math.PI],
      [-0.235, -0.26, Math.PI], [0.235, -0.26, 0],
      [-0.27, -0.26, Math.PI], [0.27, -0.26, 0],
    ];
    // front paws (0,1), back paws (2,3) — extra wide pair gives the back legs volume
    for (let i = 0; i < 4; i++) {
      const [fx, fz, fp] = footDefs[i];
      const foot = new THREE.Mesh(GEO.foot, i < 2 ? belly : sock);
      foot.scale.set(0.125, 0.095, 0.18);
      foot.position.set(fx, 0.095, fz);
      foot.castShadow = true;
      hop.add(foot);
      this.feet.push({ mesh: foot, baseX: fx, baseY: 0.095, baseZ: fz, phase: fp });
    }

    // ---- tail
    this.tail = new THREE.Group();
    this.tail.position.set(0, 0.56, -0.44);
    if (isCat) {
      const tail = new THREE.Mesh(GEO.tailCat, fur);
      tail.castShadow = true;
      this.tail.add(tail);
      const tip = new THREE.Mesh(GEO.sphere, dark);
      tip.scale.setScalar(0.075);
      tip.position.set(0, 0.62, -0.38);
      this.tail.add(tip);
    } else {
      const tail = new THREE.Mesh(GEO.tailDog, fur);
      tail.position.set(0, 0.16, -0.1);
      tail.rotation.x = -0.95;
      tail.castShadow = true;
      this.tail.add(tail);
      const tip = new THREE.Mesh(GEO.sphere, sock);
      tip.scale.setScalar(0.075);
      tip.position.set(0, 0.29, -0.27);
      this.tail.add(tip);
    }
    hop.add(this.tail);

    // ---- head
    const head = new THREE.Group();
    head.position.set(0, 0.98, 0.1);
    hop.add(head);
    this.head = head;
    const skull = new THREE.Mesh(GEO.sphere, fur);
    skull.scale.set(0.4, 0.36, 0.37);
    skull.castShadow = true;
    head.add(skull);
    const muzzle = new THREE.Mesh(GEO.sphere, belly);
    muzzle.scale.set(0.225, 0.16, 0.17);
    muzzle.position.set(0, -0.1, 0.3);
    head.add(muzzle);
    const nose = new THREE.Mesh(GEO.sphere, MAT.dark);
    nose.scale.set(0.075, 0.055, 0.055);
    nose.position.set(0, -0.03, 0.47);
    head.add(nose);
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(GEO.sphere, MAT.eye);
      eye.scale.set(0.058, 0.078, 0.042);
      eye.position.set(sx * 0.165, 0.06, 0.325);
      head.add(eye);
      const glint = new THREE.Mesh(GEO.sphereLo, MAT.glint);
      glint.scale.setScalar(0.023);
      glint.position.set(sx * 0.165 + 0.022, 0.098, 0.36);
      head.add(glint);
    }

    // ears
    const pointyDog = !isCat && v % 2 === 1;
    if (isCat || pointyDog) {
      for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(GEO.earCone, pointyDog ? dark : fur);
        ear.scale.set(0.135, 0.3, 0.11);
        ear.rotation.set(-0.08, Math.PI / 4, -sx * 0.28);
        ear.position.set(sx * 0.225, 0.37, 0.02);
        ear.castShadow = true;
        head.add(ear);
        if (isCat) {
          const inner = new THREE.Mesh(GEO.earCone, MAT.innerEar);
          inner.scale.set(0.08, 0.19, 0.06);
          inner.rotation.copy(ear.rotation);
          inner.position.set(sx * 0.222, 0.355, 0.055);
          head.add(inner);
        }
      }
    } else {
      for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(GEO.sphere, dark);
        ear.scale.set(0.085, 0.21, 0.13);
        ear.position.set(sx * 0.36, 0.04, 0.02);
        ear.rotation.z = sx * 0.36;
        ear.castShadow = true;
        head.add(ear);
      }
    }
    // Whiskers for the cats.
    if (isCat) {
      for (const sx of [-1, 1]) {
        for (const [wy, tilt] of [[-0.07, 0.14], [-0.14, -0.12]]) {
          const w = new THREE.Mesh(GEO.cylinder, MAT.whisker);
          w.scale.set(0.006, 0.28, 0.006);
          w.rotation.z = sx * (Math.PI / 2 - tilt);
          w.rotation.y = -sx * 0.25;
          w.position.set(sx * 0.37, wy, 0.33);
          head.add(w);
        }
      }
    }

    // team gear: cats get a cyan bandana + strap, dogs a coral collar + gold tag
    if (isCat) {
      const strap = new THREE.Mesh(GEO.collar, MAT.accent.cats);
      strap.scale.set(0.36, 0.4, 0.36);
      strap.rotation.x = Math.PI / 2 + 0.1;
      strap.position.set(0, 0.76, 0.05);
      hop.add(strap);
      const bandana = new THREE.Mesh(GEO.bandana, MAT.accent.cats);
      bandana.scale.set(0.21, 0.2, 0.09);
      bandana.rotation.set(Math.PI, Math.PI / 4, 0);
      bandana.position.set(0, 0.68, 0.4);
      hop.add(bandana);
    } else {
      const collar = new THREE.Mesh(GEO.collar, MAT.accent.dogs);
      collar.scale.set(0.36, 0.4, 0.36);
      collar.rotation.x = Math.PI / 2 + 0.1;
      collar.position.set(0, 0.76, 0.05);
      hop.add(collar);
      const tag = new THREE.Mesh(GEO.sphere, MAT.tag);
      tag.scale.set(0.075, 0.085, 0.045);
      tag.position.set(0, 0.65, 0.41);
      hop.add(tag);
    }

    // ---- carried loot orbiting overhead
    this.carryGroup = new THREE.Group();
    this.carryGroup.position.y = 1.54;
    hop.add(this.carryGroup);
    this.carryStars = [];
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(GEO.star, MAT.goldStar);
      s.visible = false;
      this.carryGroup.add(s);
      this.carryStars.push(s);
    }

    // ---- stun wrap rings
    this.wrapGroup = new THREE.Group();
    this.wrapGroup.position.y = 0.58;
    for (const [rx, ry, rz, py, s] of [[1.25, 0.25, 0.35, 0.12, 0.52], [1.05, -0.5, -0.5, -0.02, 0.5], [1.45, 0.65, 0.9, 0.26, 0.54]]) {
      const ring = new THREE.Mesh(GEO.wrap, MAT.yarnPink);
      ring.scale.setScalar(s);
      ring.rotation.set(rx, ry, rz);
      ring.position.y = py;
      this.wrapGroup.add(ring);
    }
    this.wrapGroup.visible = false;
    hop.add(this.wrapGroup);

    // ---- stun stars orbiting the head
    this.stunGroup = new THREE.Group();
    this.stunGroup.position.y = 1.5;
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Mesh(GEO.star, MAT.stunStar);
      s.scale.setScalar(0.18);
      const a = (i / 3) * TAU;
      s.position.set(Math.cos(a) * 0.46, 0, Math.sin(a) * 0.46);
      this.stunGroup.add(s);
    }
    this.stunGroup.visible = false;
    root.add(this.stunGroup);

    // ---- nameplate
    const labelTex = makeLabelTexture(this.name, accentHex, this.local);
    this.labelMat = new THREE.SpriteMaterial({ map: labelTex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
    const plate = new THREE.Sprite(this.labelMat);
    plate.position.set(0, 2.02, 0);
    plate.scale.set(this.local ? 2.62 : 2.3, this.local ? 0.655 : 0.575, 1);
    plate.renderOrder = 30;
    root.add(plate);
    this.plate = plate;

    root.visible = this.visible;
  }

  setVisible(v) { this.visible = v; this.group.visible = v; }

  setTarget(x, z, yaw, hard = false) {
    this.tx = x; this.tz = z; this.tyaw = yaw;
    if (!this.hasTarget || hard) {
      this.x = x; this.z = z; this.yaw = yaw;
      this.hasTarget = true;
      this.dirX = Math.sin(yaw); this.dirZ = Math.cos(yaw);
    }
  }

  hardPlace(x, z, yaw) {
    this.setTarget(x, z, yaw, true);
    this.speed = 0; this.run = 0;
  }

  setRuntime(rt) {
    if (!rt) return;
    if (rt.carry) this.carry = rt.carry;
    if (rt.stun !== undefined) this.stun = rt.stun;
    if (rt.dashT !== undefined) this.dashT = rt.dashT;
    if (rt.connected !== undefined) this.connected = rt.connected;
  }

  update(dt, time, fx) {
    if (this.dead) return;
    // ---- smooth to target
    const k = 1 - Math.exp(-dt * 20);
    const px = this.x, pz = this.z;
    this.x += (this.tx - this.x) * k;
    this.z += (this.tz - this.z) * k;
    const instSpeed = dt > 0.0001 ? Math.hypot(this.x - px, this.z - pz) / dt : 0;
    this.speed += (instSpeed - this.speed) * Math.min(1, dt * 12);

    let dy = this.tyaw - this.yaw;
    dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    this.yaw += dy * (1 - Math.exp(-dt * 18));
    this.dirX = Math.sin(this.yaw);
    this.dirZ = Math.cos(this.yaw);

    this.group.position.set(this.x, 0, this.z);
    this.group.rotation.y = this.yaw;

    const stunned = this.stun > 0.04;
    const dashing = this.dashT > 0.02 && !stunned;
    const targetRun = Math.min(1.3, this.speed / 5.4);
    this.run += (targetRun - this.run) * Math.min(1, dt * 10);
    this.phase += dt * (2.8 + this.speed * 2.05 + (dashing ? 7 : 0));
    const run = this.run;
    const ph = this.phase;
    const seed = this.seed;
    const hop = this.hopper;

    if (stunned) {
      hop.rotation.z = 0.16 + Math.sin(time * 19 + seed) * 0.11;
      hop.rotation.x = -0.07 + Math.sin(time * 12 + seed) * 0.04;
      hop.position.y = 0.035 + Math.sin(time * 11 + seed) * 0.02;
      this.head.rotation.z = Math.sin(time * 16 + seed) * 0.2;
      this.head.rotation.x = 0.08;
      this.stunGroup.visible = true;
      this.stunGroup.rotation.y += dt * 7;
      for (let i = 0; i < 3; i++) {
        const s = this.stunGroup.children[i];
        const a = (i / 3) * TAU + time * 5;
        s.position.set(Math.cos(a) * 0.46, Math.sin(a * 2) * 0.06, Math.sin(a) * 0.46);
        s.rotation.y += dt * 6;
      }
      this.wrapGroup.visible = true;
      this.wrapGroup.rotation.y = Math.sin(time * 3 + seed) * 0.25;
      for (let i = 0; i < this.wrapGroup.children.length; i++) {
        this.wrapGroup.children[i].rotation.z += dt * (i % 2 ? -1.6 : 1.9);
      }
      this.poolMat.color.setHex(0xff5cba);
    } else {
      hop.position.y = Math.abs(Math.sin(ph)) * 0.095 * Math.min(1, run) + Math.sin(time * 2.1 + seed) * 0.014;
      hop.rotation.x = 0.11 * Math.min(1, run) + (dashing ? 0.2 : 0);
      hop.rotation.z = Math.sin(ph * 0.5 + seed) * 0.045 * Math.min(1, run);
      this.head.rotation.z = Math.sin(time * 1.7 + seed) * 0.055;
      this.head.rotation.x = -0.025 * Math.min(1, run) + Math.sin(time * 2.2 + seed) * 0.025;
      this.stunGroup.visible = false;
      this.wrapGroup.visible = false;
      this.poolMat.color.setHex(TEAM_ACCENT[this.team]);
    }

    // Dash stretch
    const ts = dashing ? 1 : 0;
    const sk = 1 - Math.exp(-dt * 14);
    hop.scale.x += ((dashing ? 0.93 : 1) - hop.scale.x) * sk;
    hop.scale.y += ((dashing ? 0.85 : 1) - hop.scale.y) * sk;
    hop.scale.z += ((dashing ? 1.17 : 1) - hop.scale.z) * sk;

    // Feet stride
    const stride = Math.min(1, run) * (stunned ? 0 : 1);
    for (const f of this.feet) {
      f.mesh.position.z = f.baseZ + Math.sin(ph + f.phase) * 0.15 * stride;
      f.mesh.position.y = f.baseY + Math.max(0, Math.cos(ph + f.phase)) * 0.085 * stride;
    }

    // Tail
    if (this.team === 'cats') {
      this.tail.rotation.y = Math.sin(time * 2.3 + seed) * 0.32 + Math.sin(ph) * 0.14 * stride;
      this.tail.rotation.x = Math.sin(time * 1.6 + seed) * 0.09 - 0.06 * stride;
    } else {
      this.tail.rotation.y = Math.sin(time * (9.5 + run * 2) + seed) * (0.5 + 0.2 * run);
      this.tail.rotation.x = -0.14 * stride;
    }

    // Carried loot orbit
    const carry = this.carry;
    for (let i = 0; i < 3; i++) {
      const s = this.carryStars[i];
      const on = i < carry.length;
      s.visible = on;
      if (!on) continue;
      const golden = carry[i] === 5;
      s.material = golden ? MAT.goldenStar : MAT.goldStar;
      const sc = (golden ? 0.4 : 0.29) * (0.94 + 0.08 * Math.sin(time * 5 + i));
      s.scale.setScalar(sc);
      const a = time * (golden ? 2.7 : 1.9) + (i * TAU) / 3 + seed;
      const rad = golden ? 0.42 : 0.35;
      s.position.set(Math.cos(a) * rad, Math.sin(time * 3.6 + i * 1.6) * 0.055, Math.sin(a) * rad);
      s.rotation.y += dt * 3.2;
      s.rotation.x = 0.45;
    }

    // Local ring pulse
    const showRing = this.local && this.showLocal && !stunned;
    this.localRing.visible = showRing;
    if (showRing) {
      const p = 0.5 + 0.5 * Math.sin(time * 4 + seed);
      this.localRing.scale.setScalar(1.02 + p * 0.13);
      this.localRing.rotation.z += dt * 0.7;
      this.localRingMat.opacity = 0.55 + p * 0.4;
    }
    this.poolMat.opacity = stunned ? 0.55 : 0.3 + 0.1 * Math.sin(time * 2.6 + seed);

    // Dash sparkle trail
    if (dashing && fx) {
      this.trailAcc += dt;
      if (this.trailAcc > 0.035) {
        this.trailAcc = 0;
        fx.trail(this.x - this.dirX * 0.4, 0.42 + Math.random() * 0.25, this.z - this.dirZ * 0.4, this.poolMat.color.getHex(), 2);
      }
    }
  }

  dispose() {
    this.dead = true;
    this.group.parent?.remove(this.group);
    this.labelMat.map?.dispose();
    this.labelMat.dispose();
    this.localRingMat.dispose();
    this.poolMat.dispose();
  }
}
