// PAWNFALL — the Moonlit Rooftop arena: sky, skyline, deck, neon, AC units, goal pads.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {
  canvasTexture, makeGlowTexture, makeBeamTexture, makeMoonTexture, makeWindowTexture, makeNeonTexture,
  makeArenaTexture, mulberry32,
} from '../scene-textures.js';
import { OBSTACLES, CONFIG, goalPos } from '../sim.js';

export function createRenderer(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  return renderer;
}

function makeSkyTexture() {
  return canvasTexture(1024, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#030414');
    g.addColorStop(0.32, '#0a0f38');
    g.addColorStop(0.58, '#191a58');
    g.addColorStop(0.78, '#35226a');
    g.addColorStop(0.93, '#5e2d6b');
    g.addColorStop(1, '#1a1240');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    const rng = mulberry32(99);
    // Soft nebulas
    for (const [px, py, rx, ry, col] of [
      [0.2, 0.3, 300, 100, 'rgba(88, 86, 255, 0.16)'],
      [0.72, 0.22, 320, 90, 'rgba(255, 94, 190, 0.1)'],
      [0.5, 0.56, 380, 80, 'rgba(70, 190, 255, 0.08)'],
    ]) {
      ctx.save();
      ctx.translate(w * px, h * py);
      ctx.scale(1, ry / rx);
      const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    // Stars
    const starColors = ['#ffffff', '#bfd4ff', '#ffe6c7', '#d8c8ff'];
    for (let i = 0; i < 460; i++) {
      const x = rng() * w;
      const y = rng() * h * 0.74;
      const r = rng() < 0.86 ? rng() * 1.3 + 0.35 : rng() * 2.1 + 0.8;
      ctx.globalAlpha = (0.25 + rng() * 0.75) * (1 - y / (h * 0.86));
      ctx.fillStyle = starColors[Math.floor(rng() * starColors.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Distant haze band
    const hz = ctx.createLinearGradient(0, h * 0.68, 0, h);
    hz.addColorStop(0, 'rgba(255, 120, 170, 0)');
    hz.addColorStop(0.75, 'rgba(255, 110, 150, 0.14)');
    hz.addColorStop(1, 'rgba(255, 150, 120, 0.05)');
    ctx.fillStyle = hz;
    ctx.fillRect(0, h * 0.68, w, h * 0.32);
  });
}

// Neon icon drawn with strokes (fish / bone) for side wall signage.
function makeNeonIconTexture(kind, color) {
  const S = 512;
  const main = document.createElement('canvas');
  main.width = S;
  main.height = S;
  const ctx = main.getContext('2d');
  const drawPath = () => {
    ctx.beginPath();
    if (kind === 'fish') {
      // body arc
      ctx.moveTo(118, 268);
      ctx.bezierCurveTo(168, 158, 300, 138, 356, 250);
      ctx.bezierCurveTo(300, 360, 168, 368, 118, 268);
      // tail
      ctx.moveTo(350, 250);
      ctx.lineTo(430, 186);
      ctx.lineTo(412, 252);
      ctx.lineTo(434, 318);
      ctx.closePath();
      // eye
      ctx.moveTo(196, 236);
      ctx.arc(190, 236, 14, 0, Math.PI * 2);
      // gill smile
      ctx.moveTo(232, 292);
      ctx.quadraticCurveTo(268, 312, 298, 292);
    } else {
      // bone
      ctx.moveTo(176, 256);
      ctx.lineTo(336, 256);
      for (const [x, y] of [[150, 210], [150, 302], [362, 210], [362, 302]]) {
        ctx.moveTo(x + 34, y);
        ctx.arc(x, y, 34, 0, Math.PI * 2);
      }
    }
  };
  const paint = (blur, stroke, lw, alpha) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    drawPath();
    ctx.stroke();
    ctx.restore();
  };
  paint(54, color, 30, 1);
  paint(26, color, 22, 1);
  paint(12, '#fff8f2', 8, 1);
  paint(5, '#fff8f2', 4, 1);
  const map = new THREE.CanvasTexture(main);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;
  return map;
}

function makeShadowDotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0, 'rgba(0,0,0,0.85)');
  g.addColorStop(0.55, 'rgba(0,0,0,0.45)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function buildArena(scene) {
  const rng = mulberry32(20260214);
  const glowTex = makeGlowTexture();
  const beamTex = makeBeamTexture();
  const fans = [];
  const beacons = [];
  const flickers = [];
  const goalPulses = [];

  scene.background = new THREE.Color(0x060818);
  scene.fog = new THREE.FogExp2(0x0a0e2c, 0.0072);

  // ------------------------------------------------------------------ sky
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(150, 32, 20),
    new THREE.MeshBasicMaterial({ map: makeSkyTexture(), side: THREE.BackSide, fog: false, depthWrite: false, toneMapped: false })
  );
  sky.renderOrder = -10;
  scene.add(sky);

  const moon = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeMoonTexture(), transparent: true, fog: false, depthWrite: false, depthTest: false, toneMapped: false,
  }));
  moon.position.set(-34, 34, -86);
  moon.scale.set(30, 30, 1);
  moon.renderOrder = -9;
  scene.add(moon);

  // --------------------------------------------------------------- lights
  scene.add(new THREE.HemisphereLight(0x8ea6ff, 0x2a1b3c, 0.72));
  scene.add(new THREE.AmbientLight(0x2a3466, 0.35));

  const moonLight = new THREE.DirectionalLight(0xbfd2ff, 1.85);
  moonLight.position.set(9, 24, 13);
  moonLight.target.position.set(0, 0, 0);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.near = 4;
  moonLight.shadow.camera.far = 60;
  moonLight.shadow.camera.left = -16;
  moonLight.shadow.camera.right = 16;
  moonLight.shadow.camera.top = 13;
  moonLight.shadow.camera.bottom = -13;
  moonLight.shadow.bias = -0.0006;
  moonLight.shadow.normalBias = 0.035;
  scene.add(moonLight, moonLight.target);

  // Team-colored rim lights over each goal pad.
  const catGlowLight = new THREE.PointLight(0x38d6ff, 22, 15, 2);
  catGlowLight.position.set(goalPos('cats').x, 2.6, 0);
  const dogGlowLight = new THREE.PointLight(0xff7a52, 22, 15, 2);
  dogGlowLight.position.set(goalPos('dogs').x, 2.6, 0);
  scene.add(catGlowLight, dogGlowLight);

  // ---------------------------------------------------------------- skyline
  const winMaterials = [
    ['#ffcf7a', '#ff9d5c', '#ffe7b0'],
    ['#7fe6ff', '#5c9dff', '#c5f4ff'],
    ['#ff8bd0', '#b18cff', '#ffd4ef'],
    ['#ffe08a', '#7fd8ff', '#ff8f7a'],
  ].map((palette, i) => {
    const tex = makeWindowTexture(100 + i * 7, palette);
    const mat = new THREE.MeshLambertMaterial({
      map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0.62, color: 0x39427f, fog: true,
    });
    return mat;
  });
  const roofMat = new THREE.MeshLambertMaterial({ color: 0x131a3c, fog: true });
  const roofEdgeMat = new THREE.MeshLambertMaterial({ color: 0x0b1030, fog: true });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff5d70, toneMapped: false, fog: false });
  const towerMat = new THREE.MeshStandardMaterial({ color: 0x252c5c, metalness: 0.45, roughness: 0.55 });

  const BASE_Y = -38;
  const addBuilding = (x, z, w, d, top, mat, animBeacon) => {
    const h = top - BASE_Y;
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, [mat, mat, roofMat, roofEdgeMat, mat, mat]);
    mesh.position.set(x, BASE_Y + h / 2, z);
    scene.add(mesh);
    // Parapet lip on the roof.
    const lip = new THREE.Mesh(new THREE.BoxGeometry(w + 0.3, 0.35, d + 0.3), roofEdgeMat);
    lip.position.set(x, top + 0.05, z);
    scene.add(lip);
    if (animBeacon) {
      // Little rooftop bulkhead + mast + beacon.
      const bh = 1.2 + rng() * 1.6;
      const bulk = new THREE.Mesh(new THREE.BoxGeometry(w * 0.32, bh, d * 0.3), towerMat);
      bulk.position.set(x - w * 0.16, top + bh / 2, z + d * 0.1);
      scene.add(bulk);
      const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 4.2, 5), towerMat);
      mast.position.set(x + w * 0.22, top + 2.1, z - d * 0.12);
      scene.add(mast);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), beaconMat);
      beacon.position.set(x + w * 0.22, top + 4.35, z - d * 0.12);
      scene.add(beacon);
      beacons.push(beacon);
    } else if (w > 7 && rng() < 0.6) {
      // AC box silhouette on some roofs.
      const box = new THREE.Mesh(new THREE.BoxGeometry(w * 0.3, 0.9, d * 0.28), towerMat);
      box.position.set(x + (rng() - 0.5) * w * 0.3, top + 0.45, z + (rng() - 0.5) * d * 0.25);
      scene.add(box);
    }
  };

  // Far ring of towers (silhouettes against the sky).
  for (let i = 0; i < 34; i++) {
    const ang = (i / 34) * Math.PI * 2 + rng() * 0.12;
    const radius = 58 + rng() * 34;
    const w = 7 + rng() * 7;
    const d = 7 + rng() * 7;
    const top = -6 + rng() * 22;
    addBuilding(Math.cos(ang) * radius, Math.sin(ang) * radius, w, d, top, winMaterials[Math.floor(rng() * winMaterials.length)], rng() < 0.25);
  }
  // Mid ring, kept clear of the camera quadrant (+x,+z) so it never hides the deck.
  let placed = 0;
  for (let i = 0; i < 90 && placed < 34; i++) {
    const ang = rng() * Math.PI * 2;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    let radius = 22 + rng() * 15;
    if (cx > -0.1 && cz > -0.05) radius = 42 + rng() * 12;
    const x = cx * radius;
    const z = cz * radius;
    if (Math.abs(x) < 15.5 && Math.abs(z) < 11.5) continue;
    const w = 6 + rng() * 6;
    const d = 6 + rng() * 6;
    const top = radius < 30 ? -5 + rng() * 9 : -3 + rng() * 11;
    addBuilding(x, z, w, d, top, winMaterials[Math.floor(rng() * winMaterials.length)], rng() < 0.3);
    placed++;
  }

  // Podium + water tower behind the far parapet.
  {
    const podium = new THREE.Mesh(new THREE.BoxGeometry(6.4, 22, 6.4), [winMaterials[1], winMaterials[1], roofMat, roofEdgeMat, winMaterials[1], winMaterials[1]]);
    podium.position.set(8.6, -12.6, -17.2); // top at -1.6
    scene.add(podium);
    const wt = new THREE.Group();
    for (const [lx, lz] of [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 2.3, 6), towerMat);
      leg.position.set(lx, 1.15, lz);
      wt.add(leg);
    }
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.55, 2.5, 16), new THREE.MeshStandardMaterial({ color: 0x333a72, roughness: 0.62, metalness: 0.4 }));
    tank.position.y = 3.5;
    wt.add(tank);
    for (const ty of [2.6, 3.6, 4.5]) {
      const band = new THREE.Mesh(new THREE.TorusGeometry(1.53, 0.06, 6, 24), towerMat);
      band.rotation.x = Math.PI / 2;
      band.position.y = ty;
      wt.add(band);
    }
    const cone = new THREE.Mesh(new THREE.ConeGeometry(1.68, 1.15, 16), new THREE.MeshStandardMaterial({ color: 0x242a5c, roughness: 0.6, metalness: 0.4 }));
    cone.position.y = 5.3;
    wt.add(cone);
    wt.position.set(8.6, -1.6, -17.2);
    scene.add(wt);
    // A tiny warm light on the water tower so it reads in the skyline.
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 6), beaconMat);
    beacon.position.set(8.6, 4.3, -15.6);
    scene.add(beacon);
    beacons.push(beacon);
  }

  // Antenna mast behind the left corner.
  {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.14, 11, 6), towerMat);
    mast.position.set(-11.8, 2.6, -14.6);
    scene.add(mast);
    for (const [y, len] of [[4.2, 2.4], [5.8, 1.8], [7.1, 1.2]]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(len, 0.08, 0.08), towerMat);
      bar.position.set(-11.8, y, -14.6);
      scene.add(bar);
    }
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), beaconMat);
    tip.position.set(-11.8, 8.3, -14.6);
    scene.add(tip);
    beacons.push(tip);
  }

  // ------------------------------------------------------------------ roof
  const roofBodyMat = new THREE.MeshStandardMaterial({ color: 0x161c40, roughness: 0.86, metalness: 0.25 });
  const slab = new THREE.Mesh(new RoundedBoxGeometry(25.8, 1.5, 18.4, 3, 0.22), roofBodyMat);
  slab.position.y = -0.76;
  scene.add(slab);

  // Facade below the roof slab (seen at steep angles on phones).
  const facadeTex = makeWindowTexture(311, ['#ffcf7a', '#6fdcff', '#ff8e78']);
  const facadeMat = new THREE.MeshLambertMaterial({ map: facadeTex, emissiveMap: facadeTex, emissive: 0xffffff, emissiveIntensity: 0.4, color: 0x2c336e });
  const tower = new THREE.Mesh(new THREE.BoxGeometry(24.6, 30, 17.2), [facadeMat, facadeMat, roofMat, roofEdgeMat, facadeMat, facadeMat]);
  tower.position.y = -16.5;
  scene.add(tower);

  const arenaTex = makeArenaTexture(8);
  const deckMat = new THREE.MeshStandardMaterial({
    map: arenaTex, roughness: 0.36, metalness: 0.42, emissiveMap: arenaTex, emissive: 0x5c6bd8, emissiveIntensity: 0.22,
  });
  const deck = new THREE.Mesh(new THREE.PlaneGeometry(25.6, 18.2), deckMat);
  deck.rotation.x = -Math.PI / 2;
  deck.position.y = 0.012;
  deck.receiveShadow = true;
  scene.add(deck);

  // ------------------------------------------------------------- parapets
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1c2452, roughness: 0.62, metalness: 0.35 });
  const neon = (hex) => new THREE.MeshBasicMaterial({ color: hex, toneMapped: false, fog: false });
  const cyanNeon = neon(0x4fe6ff);
  const coralNeon = neon(0xff7c55);
  const violetNeon = neon(0x9d8bff);
  const goldNeon = neon(0xffd45e);

  const walls = [
    // [w, h, d, x, y, z, stripColor, stripAxis]
    [25.9, 0.85, 0.52, 0, 0.425, -9.1, violetNeon, 'x'],
    [25.9, 0.85, 0.52, 0, 0.425, 9.1, violetNeon, 'x'],
    [0.52, 0.85, 18.2, -12.95, 0.425, 0, cyanNeon, 'z'],
    [0.52, 0.85, 18.2, 12.95, 0.425, 0, coralNeon, 'z'],
  ];
  for (const [w, h, d, x, y, z, stripMat, axis] of walls) {
    const wall = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, 0.1), wallMat);
    wall.position.set(x, y, z);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);
    const sx = axis === 'x' ? w - 0.5 : 0.12;
    const sz = axis === 'x' ? 0.12 : d - 0.5;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.085, sz), stripMat);
    strip.position.set(x, h + 0.05, z);
    scene.add(strip);
    // Soft emissive wash under strip (faces the deck).
    const wash = new THREE.Mesh(
      new THREE.BoxGeometry(axis === 'x' ? w - 0.8 : 0.06, 0.05, axis === 'x' ? 0.06 : d - 0.8),
      stripMat
    );
    wash.position.set(x, 0.72, z);
    scene.add(wash);
  }
  // Corner posts with glowing caps.
  for (const [cx, cz, mat] of [[-12.95, -9.1, cyanNeon], [12.95, -9.1, coralNeon], [-12.95, 9.1, cyanNeon], [12.95, 9.1, coralNeon]]) {
    const post = new THREE.Mesh(new RoundedBoxGeometry(0.72, 1.15, 0.72, 2, 0.14), wallMat);
    post.position.set(cx, 0.575, cz);
    post.castShadow = true;
    scene.add(post);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.1, 0.5), mat);
    cap.position.set(cx, 1.2, cz);
    scene.add(cap);
  }

  // Vent stacks + pipes dressed along the far edges (outside the play bounds).
  const metalDark = new THREE.MeshStandardMaterial({ color: 0x2a3263, roughness: 0.44, metalness: 0.62 });
  const pipeMat = new THREE.MeshStandardMaterial({ color: 0x39427e, roughness: 0.36, metalness: 0.7 });
  for (const [px, len] of [[-7.6, 6.2], [6.4, 7.4]]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, len, 10), pipeMat);
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(px, 0.2, -8.52);
    pipe.castShadow = true;
    scene.add(pipe);
    for (const off of [-len * 0.36, 0, len * 0.36]) {
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.42, 0.42), metalDark);
      clamp.position.set(px + off, 0.2, -8.52);
      scene.add(clamp);
    }
  }
  for (const [vx, vz, s] of [[-11.6, -8.2, 0.8], [11.5, 8.2, 0.75], [-11.5, 8.2, 0.65]]) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.34 * s, 0.46 * s, 1.1 * s, 12), metalDark);
    stack.position.set(vx, 0.55 * s, vz);
    stack.castShadow = true;
    scene.add(stack);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.46 * s, 0.46 * s, 0.16 * s, 12), pipeMat);
    cap.position.set(vx, 1.16 * s, vz);
    scene.add(cap);
    const vent = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * s, 0.2 * s, 1.9 * s, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0x1c2350, roughness: 0.5, metalness: 0.5, side: THREE.DoubleSide }));
    vent.position.set(vx, 1.7 * s, vz);
    scene.add(vent);
  }

  // ------------------------------------------------------------ AC units
  const acBody = new THREE.MeshStandardMaterial({ color: 0x34407c, roughness: 0.4, metalness: 0.62 });
  const acTop = new THREE.MeshStandardMaterial({ color: 0x232b58, roughness: 0.46, metalness: 0.6 });
  const acDark = new THREE.MeshStandardMaterial({ color: 0x0d1232, roughness: 0.55, metalness: 0.5 });
  const grilleMat = new THREE.MeshBasicMaterial({ color: 0x7defff, toneMapped: false });
  const warnMat = new THREE.MeshStandardMaterial({ color: 0xffc955, emissive: 0xffa32e, emissiveIntensity: 0.35, roughness: 0.5, metalness: 0.2 });
  for (const o of OBSTACLES) {
    const g = new THREE.Group();
    g.position.set(o.x, 0, o.z);
    const body = new THREE.Mesh(new RoundedBoxGeometry(o.w, 1.12, o.d, 3, 0.14), acBody);
    body.position.y = 0.72;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    for (const [fx, fz] of [[-o.w / 2 + 0.2, -o.d / 2 + 0.18], [o.w / 2 - 0.2, -o.d / 2 + 0.18], [-o.w / 2 + 0.2, o.d / 2 - 0.18], [o.w / 2 - 0.2, o.d / 2 - 0.18]]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 0.26), acDark);
      foot.position.set(fx, 0.08, fz);
      g.add(foot);
    }
    const lid = new THREE.Mesh(new RoundedBoxGeometry(o.w - 0.22, 0.14, o.d - 0.22, 2, 0.07), acTop);
    lid.position.y = 1.32;
    lid.castShadow = true;
    g.add(lid);
    // Fan well + spinning blades
    const well = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.07, 24), acDark);
    well.position.y = 1.39;
    g.add(well);
    const fan = new THREE.Group();
    fan.position.y = 1.43;
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.035, 0.42), acBody);
      blade.position.set(Math.cos((i / 4) * Math.PI * 2) * 0.21, 0, Math.sin((i / 4) * Math.PI * 2) * 0.21);
      blade.rotation.y = -(i / 4) * Math.PI * 2;
      blade.rotation.z = 0.3;
      fan.add(blade);
    }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 10), grilleMat);
    fan.add(hub);
    g.add(fan);
    fans.push(fan);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.035, 8, 28), metalDark);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 1.44;
    g.add(ring);
    // Side vents (front & back faces).
    for (const dir of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const vent = new THREE.Mesh(new THREE.BoxGeometry(o.w - 0.5, 0.055, 0.03), grilleMat);
        vent.position.set(0, 0.52 + i * 0.2, dir * (o.d / 2 + 0.005));
        g.add(vent);
      }
      const band = new THREE.Mesh(new THREE.BoxGeometry(o.w - 0.34, 0.09, 0.035), warnMat);
      band.position.set(0, 1.13, dir * (o.d / 2 + 0.005));
      g.add(band);
    }
    // Little cyan status light on the lid corner.
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), grilleMat);
    led.position.set(o.w / 2 - 0.24, 1.42, o.d / 2 - 0.2);
    g.add(led);
    scene.add(g);
  }

  // ------------------------------------------------------------ goal pads
  const discGeo = new THREE.CircleGeometry(1, 40);
  for (const team of ['cats', 'dogs']) {
    const gp = goalPos(team);
    const colour = team === 'cats' ? 0x35dcff : 0xff7a52;
    const colourHex = team === 'cats' ? '#38dcff' : '#ff7a52';
    const g = new THREE.Group();
    g.position.set(gp.x, 0, gp.z);
    const padGlow = new THREE.Mesh(discGeo, new THREE.MeshBasicMaterial({ map: glowTex, color: colour, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    padGlow.rotation.x = -Math.PI / 2;
    padGlow.position.y = 0.03;
    padGlow.scale.setScalar(CONFIG.goalRadius * 2.05);
    g.add(padGlow);
    const padRing = new THREE.Mesh(new THREE.TorusGeometry(CONFIG.goalRadius, 0.085, 10, 56), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false, fog: false }));
    padRing.rotation.x = Math.PI / 2;
    padRing.position.y = 0.06;
    g.add(padRing);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(CONFIG.goalRadius * 0.62, 0.03, 8, 40), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, toneMapped: false, fog: false }));
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.y = 0.07;
    g.add(innerRing);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(CONFIG.goalRadius * 0.86, CONFIG.goalRadius * 0.98, 6.4, 28, 1, true),
      new THREE.MeshBasicMaterial({ map: beamTex, color: colour, transparent: true, opacity: 0.19, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
    );
    beam.position.y = 3.2;
    beam.renderOrder = 2;
    g.add(beam);
    // Goal arch spanning the pad (visible full in portrait, edge-on in landscape).
    const arch = new THREE.Mesh(new THREE.TorusGeometry(CONFIG.goalRadius + 0.08, 0.07, 10, 40, Math.PI), new THREE.MeshBasicMaterial({ color: colour, toneMapped: false, fog: false }));
    arch.rotation.y = Math.PI / 2;
    arch.position.y = 0.02;
    g.add(arch);
    for (const side of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false, fog: false }));
      cap.position.set(0, 0.1, side * (CONFIG.goalRadius + 0.08));
      g.add(cap);
      // short pedestal under the arch foot
      const foot = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.2, 0.36, 2, 0.08), wallMat);
      foot.position.set(0, 0.1, side * (CONFIG.goalRadius + 0.08));
      g.add(foot);
    }
    // Floating team emblem above the pad.
    const emblemCanvas = document.createElement('canvas');
    emblemCanvas.width = 256;
    emblemCanvas.height = 256;
    const ectx = emblemCanvas.getContext('2d');
    ectx.textAlign = 'center';
    ectx.textBaseline = 'middle';
    ectx.font = '400 178px "Lilita One", "Arial Black", sans-serif';
    ectx.lineJoin = 'round';
    ectx.shadowColor = colourHex;
    ectx.shadowBlur = 30;
    ectx.lineWidth = 22;
    ectx.strokeStyle = colourHex;
    ectx.strokeText(team === 'cats' ? 'M' : 'W', 128, 134);
    ectx.fillStyle = '#fff7ee';
    ectx.lineWidth = 8;
    ectx.strokeStyle = colourHex;
    ectx.strokeText(team === 'cats' ? 'M' : 'W', 128, 134);
    ectx.fillText(team === 'cats' ? 'M' : 'W', 128, 134);
    const emblemTex = new THREE.CanvasTexture(emblemCanvas);
    emblemTex.colorSpace = THREE.SRGBColorSpace;
    const emblem = new THREE.Sprite(new THREE.SpriteMaterial({ map: emblemTex, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.92 }));
    emblem.position.set(0, 3.15, 0);
    emblem.scale.set(1.5, 1.5, 1);
    g.add(emblem);
    scene.add(g);
    goalPulses.push({ padGlow, beam, emblem, innerRing, phase: team === 'cats' ? 0 : Math.PI });
  }

  // ----------------------------------------------------------- neon signs
  const signSteel = new THREE.MeshStandardMaterial({ color: 0x232a58, roughness: 0.5, metalness: 0.6 });

  const addBillboard = (text, color, opts, w, h, x, y, z, ry = 0, glowAlpha = 0.85) => {
    const { map, glowMap } = makeNeonTexture(text, color, opts);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide })
    );
    face.renderOrder = 6;
    g.add(face);
    const glow = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 1.16, h * 1.3),
      new THREE.MeshBasicMaterial({ map: glowMap, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: glowAlpha, toneMapped: false, fog: false, side: THREE.DoubleSide })
    );
    glow.position.z = -0.02;
    glow.renderOrder = 5;
    g.add(glow);
    const back = new THREE.Mesh(new THREE.BoxGeometry(w * 0.96, h * 0.8, 0.12), signSteel);
    back.position.z = -0.09;
    g.add(back);
    scene.add(g);
    flickers.push({ faceMat: face.material, glowMat: glow.material, base: glowAlpha, phase: rng() * 6, speed: 1.2 + rng() * 1.4 });
    return g;
  };

  // Hero sign on the far wall, facing the deck (+z).
  addBillboard('PAWNFALL', '#ff63bd', { core: '#fff4fb', border: true, fontSize: 214, offsetY: 2 }, 12.4, 4.65, 0, 5.05, -10.15, 0, 0.9);
  // Sign gantry
  for (const sx of [-5.2, 5.2]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 5.6, 0.22), signSteel);
    leg.position.set(sx, 3.0, -10.42);
    scene.add(leg);
    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.4, 0.14), signSteel);
    brace.position.set(sx, 2.4, -9.55);
    brace.rotation.x = -0.62;
    scene.add(brace);
  }
  const gantry = new THREE.Mesh(new THREE.BoxGeometry(10.9, 0.18, 0.2), signSteel);
  gantry.position.set(0, 2.52, -10.42);
  scene.add(gantry);

  // Side wall neon wordmarks.
  addBillboard('MEOW', '#55e7ff', { core: '#f2fdff', border: true, fontSize: 196 }, 5.9, 2.35, -12.58, 4.28, -3.3, Math.PI / 2, 0.8);
  addBillboard('WOOF', '#ff8a62', { core: '#fff5ef', border: true, fontSize: 196 }, 5.9, 2.35, 12.58, 4.28, -3.3, -Math.PI / 2, 0.8);

  // Neon icon signs near the front corners.
  const addIconSign = (kind, color, x, y, z, ry, size) => {
    const map = makeNeonIconTexture(kind, color);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = ry;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide }));
    face.renderOrder = 6;
    g.add(face);
    const back = new THREE.Mesh(new THREE.BoxGeometry(size * 0.82, size * 0.82, 0.1), signSteel);
    back.position.z = -0.08;
    g.add(back);
    scene.add(g);
  };
  addIconSign('fish', '#55e7ff', -12.58, 2.75, 1.9, Math.PI / 2, 2.2);
  addIconSign('bone', '#ff8a62', 12.58, 2.75, 1.9, -Math.PI / 2, 2.2);

  // Side wall sign supports.
  for (const sx of [-12.68, 12.68]) {
    const postA = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.55, 0.16), signSteel);
    postA.position.set(sx, 2.3, -5.0);
    scene.add(postA);
    const postB = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.55, 0.16), signSteel);
    postB.position.set(sx, 2.3, -1.6);
    scene.add(postB);
    const cross = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 3.8), signSteel);
    cross.position.set(sx, 2.82, -3.3);
    scene.add(cross);
  }

  // A subtle additive haze plane just above the deck centre to sell the neon glow.
  const haze = new THREE.Mesh(
    new THREE.PlaneGeometry(21, 14),
    new THREE.MeshBasicMaterial({ map: glowTex, color: 0xff7fbf, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
  );
  haze.rotation.x = -Math.PI / 2;
  haze.position.y = 0.06;
  scene.add(haze);

  // Small drifting motes over the arena for atmosphere.
  const motes = (() => {
    const count = 110;
    const pos = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rng() - 0.5) * 24;
      pos[i * 3 + 1] = 0.4 + rng() * 6.5;
      pos[i * 3 + 2] = (rng() - 0.5) * 17;
      seed[i] = rng() * 10;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ map: glowTex, color: 0x9fdcff, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    scene.add(pts);
    return { pts, pos, seed, base: pos.slice() };
  })();

  return {
    glowTex,
    beamTex,
    shadowDotTex: makeShadowDotTexture(),
    tick(t, dt) {
      for (let i = 0; i < fans.length; i++) fans[i].rotation.y += dt * (5.5 + (i % 2) * 1.3);
      const blink = 0.5 + 0.5 * Math.sin(t * 2.6);
      beaconMat.color.setRGB(1, 0.28 + blink * 0.25, 0.34 + blink * 0.2);
      for (const f of flickers) {
        const w = Math.sin(t * f.speed + f.phase) * Math.sin(t * 0.73 + f.phase * 1.7);
        const k = 0.86 + 0.14 * w;
        f.glowMat.opacity = f.base * k;
      }
      catGlowLight.intensity = 20 + Math.sin(t * 2.1) * 4;
      dogGlowLight.intensity = 20 + Math.sin(t * 2.1 + 1.7) * 4;
      for (const g of goalPulses) {
        const p = 0.5 + 0.5 * Math.sin(t * 2.4 + g.phase);
        g.padGlow.material.opacity = 0.36 + p * 0.22;
        g.beam.material.opacity = 0.14 + p * 0.09;
        g.emblem.position.y = 3.15 + Math.sin(t * 1.7 + g.phase) * 0.14;
        g.emblem.material.opacity = 0.8 + p * 0.18;
        g.innerRing.rotation.z += dt * 0.5;
        g.padGlow.scale.setScalar(CONFIG.goalRadius * (1.98 + p * 0.12));
      }
      // Motes drift upward and loop.
      for (let i = 0; i < motes.seed.length; i++) {
        const s = motes.seed[i];
        const iy = i * 3 + 1;
        motes.pos[iy] = motes.base[iy] + ((t * (0.12 + (s % 0.2)) + s) % 1) * 2.4 - 0.6;
        motes.pos[i * 3] = motes.base[i * 3] + Math.sin(t * 0.4 + s) * 0.5;
        motes.pos[i * 3 + 2] = motes.base[i * 3 + 2] + Math.cos(t * 0.33 + s) * 0.5;
      }
      motes.pts.geometry.attributes.position.needsUpdate = true;
    },
  };
}
