import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SPECIES, CROPS } from './data.js';
import { sparkleTexture } from './textures.js';

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const matCache = new Map();

/** Cached standard material. */
export function M(color, opts = {}) {
  const key = String(color) + '|' + JSON.stringify(opts);
  let m = matCache.get(key);
  if (!m) {
    m = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.86,
      metalness: 0,
      ...opts,
    });
    matCache.set(key, m);
  }
  return m;
}

/** Material that is intentionally independent (animated/emissive). */
export function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.86, metalness: 0, ...opts });
}

export function rboxGeo(w, h, d, r = 0.08, seg = 2) {
  const rr = Math.max(0.005, Math.min(r, Math.min(w, h, d) * 0.48));
  return new RoundedBoxGeometry(w, h, d, seg, rr);
}

export function add(parent, geometry, material, x = 0, y = 0, z = 0, opts = {}) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  if (opts.rot) mesh.rotation.set(opts.rot[0], opts.rot[1], opts.rot[2]);
  if (opts.scale) {
    if (Array.isArray(opts.scale)) mesh.scale.set(opts.scale[0], opts.scale[1], opts.scale[2]);
    else mesh.scale.setScalar(opts.scale);
  }
  mesh.castShadow = opts.cast !== false;
  mesh.receiveShadow = opts.receive !== false;
  if (opts.name) mesh.name = opts.name;
  parent.add(mesh);
  return mesh;
}

export function rbox(parent, w, h, d, r, material, x, y, z, opts = {}) {
  return add(parent, rboxGeo(w, h, d, r), material, x, y, z, opts);
}

export function box(parent, w, h, d, material, x, y, z, opts = {}) {
  return add(parent, new THREE.BoxGeometry(w, h, d), material, x, y, z, opts);
}

export function sphere(parent, radius, material, x, y, z, scale = [1, 1, 1], opts = {}) {
  const mesh = add(parent, new THREE.SphereGeometry(radius, opts.seg || 16, opts.rings || 12), material, x, y, z, {
    ...opts,
    scale,
  });
  return mesh;
}

export function ico(parent, radius, material, x, y, z, scale = [1, 1, 1], opts = {}) {
  return add(parent, new THREE.IcosahedronGeometry(radius, opts.detail ?? 1), material, x, y, z, { ...opts, scale });
}

export function cyl(parent, rt, rb, h, material, x, y, z, opts = {}) {
  return add(parent, new THREE.CylinderGeometry(rt, rb, h, opts.seg || 14, 1, !!opts.open), material, x, y, z, opts);
}

export function cone(parent, r, h, material, x, y, z, opts = {}) {
  return add(parent, new THREE.ConeGeometry(r, h, opts.seg || 12), material, x, y, z, opts);
}

export function torus(parent, radius, tube, material, x, y, z, opts = {}) {
  return add(parent, new THREE.TorusGeometry(radius, tube, opts.radialSeg || 8, opts.tubularSeg || 24, opts.arc ?? Math.PI * 2), material, x, y, z, opts);
}

export function capsule(parent, radius, length, material, x, y, z, opts = {}) {
  return add(parent, new THREE.CapsuleGeometry(radius, length, 5, 10), material, x, y, z, opts);
}

/** Create a canvas texture based on text for signs. */
export function signTexture(lines, opts = {}) {
  const w = opts.width || 512;
  const h = opts.height || 160;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (opts.background !== 'transparent') {
    ctx.fillStyle = opts.background || '#8b5a3c';
    const r = opts.radius ?? 26;
    ctx.beginPath();
    ctx.roundRect(4, 4, w - 8, h - 8, r);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.strokeStyle = opts.border || '#6f442c';
    ctx.stroke();
  } else {
    ctx.clearRect(0, 0, w, h);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const main = Array.isArray(lines) ? lines : [lines];
  main.forEach((line, i) => {
    const size = i === 0 ? (opts.size || 66) : (opts.subSize || 28);
    ctx.font = `${i === 0 ? 600 : 700} ${size}px ${i === 0 ? 'Fredoka' : 'Nunito'}, "Trebuchet MS", sans-serif`;
    ctx.fillStyle = i === 0 ? opts.color || '#fff4dc' : opts.subColor || '#ffe0b5';
    const y = main.length === 1 ? h / 2 + 2 : (i === 0 ? h * 0.42 : h * 0.78);
    ctx.fillText(line, w / 2, y);
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

// ---------------------------------------------------------------------------
// Player character — a cheerful chibi farmer with a straw hat
// ---------------------------------------------------------------------------

export function createPlayer() {
  const root = new THREE.Group();
  root.name = 'player';
  const rig = new THREE.Group();
  root.add(rig);

  const skin = M('#ffd8bc');
  const hair = M('#704a32');
  const blue = M('#5f8fd2');
  const blueDark = M('#4f7dbb');
  const cream = M('#fff4df');
  const boot = M('#76503a');
  const bootSole = M('#513529');
  const black = M('#3a2a28');

  const P = { root, rig, tools: {} };

  // Legs
  const makeLeg = (side) => {
    const g = new THREE.Group();
    g.position.set(side * 0.17, 0.64, 0);
    rbox(g, 0.25, 0.36, 0.28, 0.1, blue, 0, -0.2, 0);
    rbox(g, 0.29, 0.21, 0.4, 0.09, boot, 0, -0.45, 0.06);
    rbox(g, 0.31, 0.065, 0.43, 0.03, bootSole, 0, -0.535, 0.06);
    rig.add(g);
    return g;
  };
  P.legL = makeLeg(-1);
  P.legR = makeLeg(1);

  // Torso
  rbox(rig, 0.68, 0.48, 0.46, 0.19, blue, 0, 0.87, 0);
  rbox(rig, 0.66, 0.35, 0.44, 0.15, cream, 0, 1.17, 0);
  rbox(rig, 0.39, 0.37, 0.07, 0.05, blue, 0, 1.06, 0.225);
  rbox(rig, 0.075, 0.33, 0.075, 0.03, blue, -0.185, 1.24, 0.2, { rot: [0.18, 0, 0.02] });
  rbox(rig, 0.075, 0.33, 0.075, 0.03, blue, 0.185, 1.24, 0.2, { rot: [0.18, 0, -0.02] });
  sphere(rig, 0.045, M('#ffd15c'), -0.155, 1.13, 0.268, [1, 1, 0.6], { cast: false });
  sphere(rig, 0.045, M('#ffd15c'), 0.155, 1.13, 0.268, [1, 1, 0.6], { cast: false });
  rbox(rig, 0.22, 0.13, 0.035, 0.04, blueDark, 0, 0.9, 0.24, { cast: false });
  // A little heart patch on the bib pocket
  sphere(rig, 0.045, M('#ff9aa9'), 0, 0.91, 0.265, [1.1, 0.95, 0.35], { cast: false });

  // Arms
  const makeArm = (side) => {
    const g = new THREE.Group();
    g.position.set(side * 0.43, 1.22, 0);
    sphere(g, 0.145, cream, 0, -0.04, 0, [1, 0.95, 1]);
    capsule(g, 0.105, 0.2, cream, 0, -0.22, 0);
    sphere(g, 0.125, skin, 0, -0.41, 0.01, [1, 0.95, 0.95]);
    rig.add(g);
    return g;
  };
  P.armL = makeArm(-1);
  P.armR = makeArm(1);

  // Head
  const head = new THREE.Group();
  head.position.set(0, 1.68, 0);
  rig.add(head);
  P.head = head;

  sphere(head, 0.38, skin, 0, 0, 0, [1, 0.98, 0.96]);
  // Hair at the back and sides
  sphere(head, 0.4, hair, 0, 0.05, -0.07, [1.02, 1, 0.95]);
  sphere(head, 0.115, hair, -0.34, 0.0, 0.03, [1, 1.1, 0.9]);
  sphere(head, 0.115, hair, 0.34, 0.0, 0.03, [1, 1.1, 0.9]);
  // Bangs
  sphere(head, 0.15, hair, -0.2, 0.21, 0.26, [1.05, 0.62, 0.55], { cast: false });
  sphere(head, 0.17, hair, 0.0, 0.24, 0.28, [1.05, 0.58, 0.55], { cast: false });
  sphere(head, 0.14, hair, 0.21, 0.21, 0.26, [1, 0.6, 0.55], { cast: false });

  // Eyes
  const eyeGeo = new THREE.SphereGeometry(0.062, 14, 12);
  P.eyeL = add(head, eyeGeo, black, -0.135, 0.025, 0.345, { scale: [1, 1.16, 0.55], cast: false });
  P.eyeR = add(head, eyeGeo, black, 0.135, 0.025, 0.345, { scale: [1, 1.16, 0.55], cast: false });
  sphere(head, 0.021, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.15 }), -0.117, 0.052, 0.378, [1, 1, 0.7], { cast: false });
  sphere(head, 0.021, M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.15 }), 0.153, 0.052, 0.378, [1, 1, 0.7], { cast: false });
  // Rosy cheeks
  const cheekMat = M('#ff94a8', { transparent: true, opacity: 0.62, roughness: 1 });
  sphere(head, 0.078, cheekMat, -0.255, -0.075, 0.285, [1, 0.58, 0.28], { cast: false });
  sphere(head, 0.078, cheekMat, 0.255, -0.075, 0.285, [1, 0.58, 0.28], { cast: false });
  // Smile
  add(head, new THREE.TorusGeometry(0.058, 0.014, 6, 14, Math.PI), M('#9b5b46'), 0, -0.052, 0.36, {
    rot: [0.12, 0, Math.PI],
    cast: false,
  });
  sphere(head, 0.027, M('#f3b596'), 0, -0.015, 0.382, [1, 0.8, 0.5], { cast: false });

  // Straw hat
  const hat = new THREE.Group();
  hat.position.set(0, 0.265, 0.0);
  hat.rotation.set(0.05, 0, -0.075);
  head.add(hat);
  P.hat = hat;
  cyl(hat, 0.61, 0.63, 0.055, M('#f1cd7c'), 0, 0, 0, { seg: 24 });
  cyl(hat, 0.34, 0.39, 0.31, M('#f7d98e'), 0, 0.17, 0, { seg: 20 });
  cyl(hat, 0.393, 0.393, 0.09, M('#ff7d6d'), 0, 0.075, 0, { seg: 20 });
  // Tiny flower on the hat band
  const hatFlower = new THREE.Group();
  hatFlower.position.set(0.27, 0.095, 0.27);
  hatFlower.rotation.y = 0.7;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    sphere(hatFlower, 0.055, M('#fff7e8'), Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0.02, [1, 1, 0.35], { cast: false });
  }
  sphere(hatFlower, 0.05, M('#ffd452'), 0, 0, 0.045, [1, 1, 0.6], { cast: false });
  hat.add(hatFlower);

  // Tool prop mount
  const toolMount = new THREE.Group();
  toolMount.position.set(0.57, 0.99, 0.22);
  toolMount.rotation.set(0.12, 0, -0.3);
  rig.add(toolMount);
  P.toolMount = toolMount;
  for (const toolId of ['hoe', 'seeds', 'water', 'harvest']) {
    const t = createToolModel(toolId);
    t.visible = false;
    toolMount.add(t);
    P.tools[toolId] = t;
  }

  // Soft contact shadow blob (cheap grounding)
  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 24),
    new THREE.MeshBasicMaterial({ color: 0x27351f, transparent: true, opacity: 0.18, depthWrite: false })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.025;
  root.add(blob);
  P.blob = blob;

  return P;
}

export function setPlayerTool(player, toolId) {
  for (const id of Object.keys(player.tools)) {
    player.tools[id].visible = id === toolId;
  }
}

/** Animate the farmer. action is 0..1 (progress of a tool swing). */
export function posePlayer(player, t, moving, action = 0) {
  const { rig, legL, legR, armL, armR, head, toolMount, tools } = player;
  const swing = action > 0 ? Math.sin(Math.min(1, action) * Math.PI) : 0;

  if (moving) {
    const s = Math.sin(t * 10.5);
    rig.position.y = Math.abs(Math.sin(t * 10.5)) * 0.065;
    rig.rotation.z = s * 0.025;
    rig.rotation.x = 0.045;
    legL.rotation.x = s * 0.72;
    legR.rotation.x = -s * 0.72;
    armL.rotation.x = -s * 0.55;
    armR.rotation.x = s * 0.42;
    armL.rotation.z = -0.16;
    armR.rotation.z = 0.16;
    head.rotation.z = -s * 0.025;
    head.rotation.x = -0.03;
    toolMount.rotation.x = 0.12 + s * 0.12;
    toolMount.rotation.z = -0.3;
  } else {
    rig.position.y = Math.sin(t * 2.1) * 0.014;
    rig.rotation.z = Math.sin(t * 1.1) * 0.012;
    rig.rotation.x = 0;
    legL.rotation.x = 0;
    legR.rotation.x = 0;
    armL.rotation.x = Math.sin(t * 2.1) * 0.045;
    armR.rotation.x = Math.sin(t * 2.1 + 0.8) * 0.035;
    armL.rotation.z = -0.17;
    armR.rotation.z = 0.17;
    head.rotation.z = Math.sin(t * 0.9) * 0.025;
    head.rotation.x = Math.sin(t * 1.3) * 0.015;
    toolMount.rotation.x = 0.12;
    toolMount.rotation.z = -0.3;
  }

  if (swing > 0) {
    armR.rotation.x = -1.35 * swing;
    armR.rotation.z = 0.1;
    armL.rotation.x = -0.35 * swing;
    rig.rotation.x = -0.12 * swing;
    rig.position.y += 0.03 * swing;
    toolMount.rotation.x = 0.12 - 1.65 * swing;
    toolMount.rotation.z = -0.3 - 0.25 * swing;
    head.rotation.x = 0.12 * swing;
  }
}

// ---------------------------------------------------------------------------
// Hand-held tools
// ---------------------------------------------------------------------------

export function createToolModel(type) {
  const g = new THREE.Group();
  const wood = M('#b77a4c');
  const woodDark = M('#956039');
  const metal = M('#aeb8c2', { metalness: 0.35, roughness: 0.45 });
  const metalDark = M('#7f8c98', { metalness: 0.3, roughness: 0.5 });

  if (type === 'hoe') {
    cyl(g, 0.034, 0.04, 1.05, wood, 0, 0.3, 0, { seg: 8 });
    cyl(g, 0.048, 0.048, 0.11, woodDark, 0, -0.2, 0, { seg: 8 });
    rbox(g, 0.34, 0.085, 0.11, 0.03, metal, 0.13, 0.8, 0);
    rbox(g, 0.13, 0.19, 0.055, 0.025, metalDark, 0.27, 0.73, 0, { rot: [0, 0, 0.2] });
  } else if (type === 'seeds') {
    sphere(g, 0.18, M('#d3a16a'), 0, 0.3, 0, [1, 1.15, 0.82]);
    torus(g, 0.105, 0.032, M('#a56b41'), 0, 0.48, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    // tiny sprout popping out of the pouch
    sphere(g, 0.065, M('#5fb35c'), -0.07, 0.62, 0, [0.6, 1.25, 0.45], { rot: [0, 0, 0.5], cast: false });
    sphere(g, 0.065, M('#7acb68'), 0.07, 0.64, 0, [0.6, 1.25, 0.45], { rot: [0, 0, -0.5], cast: false });
    // stitched heart on pouch
    sphere(g, 0.045, M('#ff9aa7'), 0, 0.31, 0.15, [1, 0.95, 0.25], { cast: false });
    // little seeds spilling
    sphere(g, 0.035, M('#8d5a38'), 0.14, 0.15, 0.06, [1, 0.8, 1], { cast: false });
    sphere(g, 0.03, M('#8d5a38'), -0.12, 0.11, 0.1, [1, 0.8, 1], { cast: false });
  } else if (type === 'water') {
    const can = new THREE.Group();
    can.position.y = 0.3;
    can.rotation.z = -0.12;
    g.add(can);
    cyl(can, 0.155, 0.185, 0.32, M('#79c4d6'), 0, 0.02, 0, { seg: 16 });
    cyl(can, 0.17, 0.17, 0.055, M('#5ba6bb'), 0, 0.18, 0, { seg: 16 });
    // spout
    cyl(can, 0.04, 0.075, 0.42, M('#6ab6c9'), -0.27, 0.12, 0, { rot: [0, 0, 1.0], seg: 10 });
    sphere(can, 0.095, M('#5ba6bb'), -0.46, 0.25, 0, [1, 0.45, 1], { rot: [0, 0, -0.3] });
    // handle
    torus(can, 0.17, 0.035, M('#5ba6bb'), 0.2, 0.06, 0, { arc: Math.PI * 1.15, rot: [0, 0, -1.4], cast: false });
    // water droplets on the rose
    for (let i = 0; i < 3; i++) sphere(can, 0.03, M('#bfe9f5', { emissive: '#8fd5ec', emissiveIntensity: 0.2 }), -0.53 - i * 0.055, 0.5 + i * 0.02, 0.02 * (i - 1), [1, 1.2, 1], { cast: false });
  } else if (type === 'harvest') {
    cyl(g, 0.25, 0.17, 0.3, M('#c9915a'), 0, 0.25, 0, { seg: 14 });
    torus(g, 0.25, 0.035, M('#b17b48'), 0, 0.4, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    torus(g, 0.25, 0.035, M('#b17b48'), 0, 0.42, 0, { arc: Math.PI, cast: false });
    // woven look bands
    torus(g, 0.235, 0.016, M('#a97241'), 0, 0.25, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    // produce peeking out
    sphere(g, 0.12, M('#ff9a45'), -0.07, 0.45, 0.02, [1, 1, 1]);
    sphere(g, 0.095, M('#ef575e'), 0.1, 0.44, 0.05, [1, 1, 1]);
    sphere(g, 0.085, M('#ffd45a'), 0.02, 0.48, -0.09, [1, 1, 1]);
    sphere(g, 0.06, M('#69b65c'), 0.06, 0.52, 0.02, [0.65, 1.2, 0.5], { rot: [0, 0, -0.6], cast: false });
  }
  return g;
}

// ---------------------------------------------------------------------------
// Cute animal pals
// ---------------------------------------------------------------------------

export function createAnimal(pet, opts = {}) {
  const species = SPECIES[pet.species];
  const pal = { ...species.palette, ...(pet.palette || {}) };
  const root = new THREE.Group();
  root.name = `pet-${pet.id}`;
  const rig = new THREE.Group();
  root.add(rig);

  const parts = { rig, legs: [], eyes: [], wings: [], tail: null, earL: null, earR: null, headG: null };
  const mainMat = M(pal.main);
  const accentMat = M(pal.accent || pal.main);
  const bellyMat = M(pal.belly);
  const innerMat = M(pal.inner || '#ffb6c1');
  const darkMat = M('#3c2a27');
  const whiteMat = M('#ffffff', { emissive: '#ffffff', emissiveIntensity: 0.15 });
  const cheekMat = M('#ff8fa5', { transparent: true, opacity: 0.55, roughness: 1 });
  const legColor = pet.species === 'fox' ? pal.accent : pal.main;
  const pawColor = pet.species === 'fox' ? M('#55362d') : accentMat;

  // Legs
  if (pet.species !== 'duck') {
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const leg = new THREE.Group();
      leg.position.set(sx * 0.24, 0.5, sz * 0.24);
      cyl(leg, 0.12, 0.135, 0.34, M(legColor), 0, -0.17, 0, { seg: 10 });
      sphere(leg, 0.15, pawColor, 0, -0.34, 0.035, [1.02, 0.72, 1.18]);
      rig.add(leg);
      parts.legs.push(leg);
    }
  } else {
    const footMat = M(pal.beak || '#ff9d3f');
    for (const sx of [-1, 1]) {
      const leg = new THREE.Group();
      leg.position.set(sx * 0.2, 0.3, 0);
      cyl(leg, 0.055, 0.065, 0.24, footMat, 0, -0.11, 0, { seg: 9 });
      sphere(leg, 0.15, footMat, 0, -0.24, 0.07, [1.15, 0.38, 1.45]);
      rig.add(leg);
      parts.legs.push(leg);
    }
  }

  // Body
  sphere(rig, 0.5, mainMat, 0, 0.82, 0, [1.02, 0.9, 1.08]);
  sphere(rig, 0.37, bellyMat, 0, 0.77, 0.27, [0.86, 0.78, 0.58], { cast: false });

  // Head
  const headG = new THREE.Group();
  headG.position.set(0, 1.35, 0.21);
  rig.add(headG);
  parts.headG = headG;
  const headMainMat =
    pet.species === 'dog'
      ? mainMat
      : pet.species === 'cat'
        ? mainMat
        : pet.species === 'bunny'
          ? mainMat
          : mainMat;
  sphere(headG, 0.46, headMainMat, 0, 0, 0, [1.04, 0.95, 0.98]);

  // Big sparkly eyes
  const eyeGeo = new THREE.SphereGeometry(0.068, 14, 12);
  const eyeL = add(headG, eyeGeo, darkMat, -0.16, 0.035, 0.405, { scale: [1, 1.16, 0.55], cast: false });
  const eyeR = add(headG, eyeGeo, darkMat, 0.16, 0.035, 0.405, { scale: [1, 1.16, 0.55], cast: false });
  parts.eyes.push(eyeL, eyeR);
  sphere(headG, 0.025, whiteMat, -0.14, 0.068, 0.442, [1, 1, 0.7], { cast: false });
  sphere(headG, 0.025, whiteMat, 0.18, 0.068, 0.442, [1, 1, 0.7], { cast: false });
  // cheeks
  sphere(headG, 0.09, cheekMat, -0.295, -0.075, 0.335, [1, 0.6, 0.28], { cast: false });
  sphere(headG, 0.09, cheekMat, 0.295, -0.075, 0.335, [1, 0.6, 0.28], { cast: false });

  const addMuzzle = (colorMat, s = 1) => {
    sphere(headG, 0.21 * s, colorMat, 0, -0.1, 0.405, [1.25, 0.78, 0.75], { cast: false });
  };
  const addNose = (colorMat, r = 0.078) => {
    sphere(headG, r, colorMat, 0, -0.025, 0.57, [1.15, 0.82, 0.75], { cast: false });
  };
  const addMouth = (y = -0.1, z = 0.56, color = '#8b5a48') => {
    const mouth = new THREE.Group();
    mouth.position.set(0, y, z);
    add(mouth, new THREE.TorusGeometry(0.06, 0.013, 5, 12, Math.PI), M(color), -0.06, 0, 0, { rot: [0, 0, Math.PI], cast: false });
    add(mouth, new THREE.TorusGeometry(0.06, 0.013, 5, 12, Math.PI), M(color), 0.06, 0, 0, { rot: [0, 0, Math.PI], cast: false });
    headG.add(mouth);
  };

  // Species-specific anatomy
  if (pet.species === 'cat') {
    // Ears
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.255, 0.36, 0.06);
      ear.rotation.z = -side * 0.18;
      cone(ear, 0.19, 0.34, mainMat, 0, 0.12, 0, { seg: 5, rot: [0, Math.PI / 5, 0] });
      cone(ear, 0.105, 0.2, innerMat, 0, 0.1, 0.055, { seg: 5, rot: [0, Math.PI / 5, 0], cast: false });
      headG.add(ear);
      if (side < 0) parts.earL = ear;
      else parts.earR = ear;
    }
    addMuzzle(bellyMat, 0.8);
    addNose(M(pal.nose || '#e88695'), 0.072);
    addMouth(-0.11, 0.555, '#9a6a52');
    // Forehead stripes
    sphere(headG, 0.07, accentMat, 0, 0.33, 0.295, [0.55, 1.15, 0.3], { cast: false });
    sphere(headG, 0.06, accentMat, -0.1, 0.31, 0.305, [0.5, 1.05, 0.3], { rot: [0, 0, 0.35], cast: false });
    sphere(headG, 0.06, accentMat, 0.1, 0.31, 0.305, [0.5, 1.05, 0.3], { rot: [0, 0, -0.35], cast: false });
    // Whiskers
    const whiskerMat = M('#fff7ec', { roughness: 0.9 });
    for (const side of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        const w = cyl(headG, 0.011, 0.008, 0.28, whiskerMat, side * 0.42, -0.08 + i * 0.055, 0.42, {
          rot: [0, 0, Math.PI / 2 + side * i * 0.16],
          seg: 5,
          cast: false,
        });
        w.castShadow = false;
      }
    }
    // Tail
    const tail = new THREE.Group();
    tail.position.set(0, 0.84, -0.42);
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.12, 0.05, -0.28),
      new THREE.Vector3(-0.1, 0.38, -0.38),
      new THREE.Vector3(0.1, 0.56, -0.33),
    ]);
    add(tail, new THREE.TubeGeometry(curve, 16, 0.085, 8, false), accentMat, 0, 0, 0);
    sphere(tail, 0.095, bellyMat, 0.1, 0.56, -0.33, [1, 1, 1], { cast: false });
    rig.add(tail);
    parts.tail = tail;
  } else if (pet.species === 'dog') {
    addMuzzle(bellyMat, 1.05);
    addNose(M(pal.nose || '#5b3a2a'), 0.085);
    addMouth(-0.14, 0.585, '#8b5a48');
    // Tongue
    sphere(headG, 0.075, M('#ff94a4'), 0.02, -0.245, 0.54, [0.62, 0.9, 0.35], { cast: false });
    // Eye patch
    sphere(headG, 0.105, accentMat, 0.17, 0.06, 0.37, [1, 1.05, 0.225], { cast: false });
    // Floppy ears
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.39, 0.25, 0.02);
      ear.rotation.z = side * 0.3;
      sphere(ear, 0.21, accentMat, 0, -0.14, 0.0, [0.56, 1.2, 0.62]);
      headG.add(ear);
      if (side < 0) parts.earL = ear;
      else parts.earR = ear;
    }
    // Eyebrow dots
    sphere(headG, 0.05, bellyMat, -0.15, 0.2, 0.375, [1.1, 0.55, 0.3], { cast: false });
    sphere(headG, 0.05, bellyMat, 0.16, 0.2, 0.375, [1.1, 0.55, 0.3], { cast: false });
    // Tail
    const tail = new THREE.Group();
    tail.position.set(0, 0.88, -0.42);
    tail.rotation.x = -0.7;
    capsule(tail, 0.075, 0.26, accentMat, 0, 0.15, 0);
    sphere(tail, 0.08, bellyMat, 0, 0.33, 0, [1, 1, 1], { cast: false });
    rig.add(tail);
    parts.tail = tail;
  } else if (pet.species === 'bunny') {
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.175, 0.36, 0.02);
      ear.rotation.z = -side * 0.11;
      capsule(ear, 0.105, 0.38, mainMat, 0, 0.25, 0);
      capsule(ear, 0.06, 0.28, innerMat, 0, 0.25, 0.055, { cast: false });
      headG.add(ear);
      if (side < 0) parts.earL = ear;
      else parts.earR = ear;
    }
    addMuzzle(bellyMat, 0.7);
    addNose(M(pal.nose || '#ff93a8'), 0.058);
    addMouth(-0.11, 0.55, '#ad8773');
    // Little pink nose bridge
    sphere(headG, 0.04, innerMat, 0, 0.12, 0.46, [0.85, 1.3, 0.3], { cast: false });
    // Fluffy tail
    sphere(rig, 0.2, M('#ffffff', { roughness: 1 }), 0, 0.82, -0.5, [1, 1, 1]);
    // A dainty green neckerchief
    torus(rig, 0.29, 0.055, M('#72b86d'), 0, 1.0, 0.05, { rot: [Math.PI / 2 - 0.15, 0, 0] });
    sphere(rig, 0.11, M('#72b86d'), 0, 0.92, 0.31, [1, 1.1, 0.55], { cast: false });
  } else if (pet.species === 'pig') {
    // Pointy floppy ears
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.3, 0.36, 0.07);
      ear.rotation.z = -side * 0.55;
      cone(ear, 0.17, 0.28, accentMat, 0, 0.11, 0, { seg: 4, rot: [0, Math.PI / 4, 0] });
      headG.add(ear);
      if (side < 0) parts.earL = ear;
      else parts.earR = ear;
    }
    // Snout
    sphere(headG, 0.2, M(pal.nose || '#ff89a1'), 0, -0.085, 0.43, [1.22, 0.95, 0.72]);
    const nostrilMat = M('#d56582');
    sphere(headG, 0.04, nostrilMat, -0.075, -0.085, 0.565, [0.8, 1.25, 0.4], { cast: false });
    sphere(headG, 0.04, nostrilMat, 0.075, -0.085, 0.565, [0.8, 1.25, 0.4], { cast: false });
    // Cheek freckles / spots
    sphere(rig, 0.17, accentMat, 0.35, 0.95, 0.12, [0.75, 0.85, 0.35], { rot: [0, 0.9, 0], cast: false });
    sphere(rig, 0.12, accentMat, -0.37, 0.72, 0.14, [0.6, 0.8, 0.3], { rot: [0, -1.1, 0], cast: false });
    // Curly tail
    const tail = new THREE.Group();
    tail.position.set(0, 0.88, -0.48);
    torus(tail, 0.11, 0.037, accentMat, 0, 0.04, -0.03, { arc: Math.PI * 1.55, rot: [0.2, 0.5, 0.2] });
    rig.add(tail);
    parts.tail = tail;
  } else if (pet.species === 'duck') {
    const beakMat = M(pal.beak || '#ff9d3f');
    sphere(headG, 0.17, beakMat, 0, -0.085, 0.46, [1.75, 0.52, 1.05]);
    sphere(headG, 0.13, M('#f08a2f'), 0, -0.15, 0.43, [1.5, 0.36, 0.95], { cast: false });
    // Head tuft
    for (let i = -1; i <= 1; i++) {
      const tuft = cone(headG, 0.065, 0.2, accentMat, i * 0.085, 0.49, 0.0, { seg: 7, rot: [0.1, 0, i * -0.35] });
      tuft.castShadow = false;
    }
    // Little wings
    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      wing.position.set(side * 0.46, 0.87, 0.0);
      wing.rotation.z = side * 0.2;
      sphere(wing, 0.27, accentMat, 0, -0.05, 0, [0.26, 0.72, 1.05]);
      rig.add(wing);
      parts.wings.push(wing);
    }
    // Tail feathers
    cone(rig, 0.13, 0.26, accentMat, 0, 0.93, -0.48, { rot: [-1.0, 0, 0], seg: 8, cast: false });
  } else if (pet.species === 'fox') {
    addMuzzle(bellyMat, 0.9);
    addNose(M(pal.nose || '#4a3028'), 0.078);
    addMouth(-0.11, 0.55, '#8b5a48');
    // White cheek ruffs
    sphere(headG, 0.2, bellyMat, -0.26, -0.1, 0.27, [1, 0.78, 0.5], { cast: false });
    sphere(headG, 0.2, bellyMat, 0.26, -0.1, 0.27, [1, 0.78, 0.5], { cast: false });
    // Ears with dark tips
    for (const side of [-1, 1]) {
      const ear = new THREE.Group();
      ear.position.set(side * 0.27, 0.37, 0.04);
      ear.rotation.z = -side * 0.13;
      cone(ear, 0.2, 0.4, mainMat, 0, 0.13, 0, { seg: 5, rot: [0, Math.PI / 5, 0] });
      cone(ear, 0.1, 0.2, M('#6d4335'), 0, 0.28, 0.01, { seg: 5, rot: [0, Math.PI / 5, 0] });
      cone(ear, 0.105, 0.22, innerMat, 0, 0.12, 0.07, { seg: 5, rot: [0, Math.PI / 5, 0], cast: false });
      headG.add(ear);
      if (side < 0) parts.earL = ear;
      else parts.earR = ear;
    }
    // Big fluffy tail
    const tail = new THREE.Group();
    tail.position.set(0, 0.8, -0.38);
    tail.rotation.x = 0.45;
    sphere(tail, 0.28, mainMat, 0, 0.15, -0.44, [0.92, 0.88, 1.65]);
    sphere(tail, 0.17, bellyMat, 0, 0.29, -0.86, [0.95, 0.95, 1.05]);
    rig.add(tail);
    parts.tail = tail;
  }

  // Accessory slot for a wedding daisy
  const accessory = new THREE.Group();
  accessory.position.set(0.27, 0.3, 0.17);
  headG.add(accessory);
  parts.accessory = accessory;

  // Soft blob shadow
  const blob = new THREE.Mesh(
    new THREE.CircleGeometry(0.56, 20),
    new THREE.MeshBasicMaterial({ color: 0x27351f, transparent: true, opacity: 0.17, depthWrite: false })
  );
  blob.rotation.x = -Math.PI / 2;
  blob.position.y = 0.02;
  root.add(blob);

  return { group: root, parts };
}

/** Place a daisy by a married pet's ear. */
export function addWeddingDaisy(entity, palette = {}) {
  const acc = entity.parts.accessory;
  if (acc.children.length) return;
  const petal = M('#fff8ec');
  const center = M('#ffd24f');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    sphere(acc, 0.07, petal, Math.cos(a) * 0.095, Math.sin(a) * 0.095, 0, [1, 1, 0.35], { cast: false });
  }
  sphere(acc, 0.07, center, 0, 0, 0.035, [1, 1, 0.6], { cast: false });
  sphere(acc, 0.06, M('#6fb964'), 0.13, -0.08, 0, [1.2, 0.5, 0.35], { rot: [0, 0, 0.6], cast: false });
  acc.scale.setScalar(0.75);
}

export function removeWeddingDaisy(entity) {
  entity.parts.accessory.clear();
}

// ---------------------------------------------------------------------------
// Crops
// ---------------------------------------------------------------------------

const leafGeo = new THREE.SphereGeometry(0.5, 8, 6);
const cropGreen = '#67b85a';
const cropGreenLight = '#83d06f';
const cropGreenDark = '#4d9e55';

function leaf(parent, color, x, y, z, sx, sy, sz, rz = 0, rx = 0, ry = 0) {
  return add(parent, leafGeo, M(color), x, y, z, { scale: [sx, sy, sz], rot: [rx, ry, rz] });
}

function smallFlower(parent, x, y, z, petalColor = '#fffaf0', r = 0.055) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    sphere(g, r, M(petalColor), Math.cos(a) * r * 1.2, Math.sin(a) * r * 1.2, 0, [1, 1, 0.45], { cast: false });
  }
  sphere(g, r * 0.8, M('#ffd24f'), 0, 0, 0.03, [1, 1, 0.6], { cast: false });
  parent.add(g);
  return g;
}

function makeSprout(g, scale = 1, tint = cropGreen) {
  cyl(g, 0.022 * scale, 0.028 * scale, 0.14 * scale, M(cropGreenDark), 0, 0.07 * scale, 0, { seg: 6, cast: false });
  leaf(g, tint, -0.075 * scale, 0.18 * scale, 0, 0.15 * scale, 0.28 * scale, 0.075 * scale, 0.55);
  leaf(g, cropGreenLight, 0.075 * scale, 0.18 * scale, 0, 0.15 * scale, 0.28 * scale, 0.075 * scale, -0.55);
}

export function createCropModel(type) {
  const root = new THREE.Group();
  const stages = [];
  const makeStage = () => {
    const g = new THREE.Group();
    g.visible = false;
    root.add(g);
    stages.push(g);
    return g;
  };

  if (type === 'carrot') {
    // Stage 0
    {
      const g = makeStage();
      makeSprout(g, 0.85);
    }
    // Stage 1
    {
      const g = makeStage();
      cyl(g, 0.035, 0.045, 0.2, M(cropGreenDark), 0, 0.1, 0, { cast: false });
      leaf(g, cropGreen, -0.14, 0.3, 0, 0.18, 0.5, 0.085, 0.6);
      leaf(g, cropGreenLight, 0.14, 0.31, 0, 0.18, 0.52, 0.085, -0.6);
      leaf(g, cropGreenDark, 0, 0.36, -0.04, 0.17, 0.55, 0.08, 0.05, -0.15);
      leaf(g, cropGreen, 0.02, 0.33, 0.07, 0.15, 0.45, 0.08, 0.2, 0.25);
    }
    // Stage 2
    {
      const g = makeStage();
      const orange = M('#ff9848');
      add(g, new THREE.ConeGeometry(0.18, 0.38, 12), orange, 0, 0.2, 0, { rot: [Math.PI, 0, 0] });
      sphere(g, 0.18, orange, 0, 0.36, 0, [1, 0.4, 1]);
      cyl(g, 0.04, 0.055, 0.2, M(cropGreenDark), 0, 0.42, 0, { cast: false });
      const specs = [
        [-0.16, 0.62, 0.02, 0.62],
        [0.16, 0.62, 0.02, -0.62],
        [-0.06, 0.68, -0.07, 0.25],
        [0.07, 0.68, 0.07, -0.2],
        [0, 0.72, 0.0, 0.02],
      ];
      specs.forEach(([x, y, z, rz], i) => leaf(g, i % 2 ? cropGreenLight : cropGreen, x, y, z, 0.2, 0.68, 0.09, rz, -0.1 * i));
    }
    // Stage 3 — plump, ready to pull!
    {
      const g = makeStage();
      const orange = M('#ff9642');
      const orangeDark = M('#ea7d2f');
      add(g, new THREE.ConeGeometry(0.24, 0.55, 14), orange, 0, 0.275, 0, { rot: [Math.PI, 0, 0] });
      sphere(g, 0.235, orange, 0, 0.52, 0, [1, 0.42, 1]);
      // carrot ridges
      for (let i = 0; i < 3; i++) {
        torus(g, 0.13 - i * 0.03, 0.012, orangeDark, 0, 0.34 - i * 0.11, 0, { rot: [Math.PI / 2, 0, 0], cast: false, tubularSeg: 14 });
      }
      cyl(g, 0.045, 0.065, 0.22, M(cropGreenDark), 0, 0.62, 0, { cast: false });
      const specs = [
        [-0.2, 0.86, 0.02, 0.7, 0.2],
        [0.2, 0.86, 0.02, -0.7, 0.2],
        [-0.11, 0.96, -0.05, 0.42, 0.1],
        [0.11, 0.96, -0.05, -0.42, 0.1],
        [0.03, 1.0, 0.07, -0.12, -0.2],
        [-0.02, 1.02, 0.03, 0.08, 0.0],
        [0.13, 0.9, 0.09, -0.55, 0.3],
      ];
      specs.forEach(([x, y, z, rz, rx], i) =>
        leaf(g, i % 3 === 0 ? cropGreenLight : i % 3 === 1 ? cropGreen : cropGreenDark, x, y, z, 0.23, 0.82, 0.1, rz, rx)
      );
    }
  } else if (type === 'strawberry') {
    const bushColors = [cropGreen, cropGreenLight, cropGreenDark];
    // Stage 0
    {
      const g = makeStage();
      makeSprout(g, 0.8);
    }
    // Stage 1
    {
      const g = makeStage();
      sphere(g, 0.22, M(cropGreen), 0, 0.17, 0, [1.15, 0.62, 1.05]);
      sphere(g, 0.19, M(cropGreenLight), 0.16, 0.16, 0.06, [1.1, 0.6, 1]);
      sphere(g, 0.19, M(cropGreenDark), -0.15, 0.15, 0.04, [1.1, 0.6, 1]);
      leaf(g, cropGreenLight, 0.02, 0.28, 0.03, 0.18, 0.38, 0.08, 0.35);
      leaf(g, cropGreen, -0.06, 0.27, 0, 0.17, 0.34, 0.08, -0.4);
    }
    // Stage 2
    {
      const g = makeStage();
      sphere(g, 0.25, M(cropGreen), 0, 0.2, 0, [1.3, 0.66, 1.15]);
      sphere(g, 0.22, M(cropGreenLight), 0.22, 0.19, 0.06, [1.15, 0.62, 1.05]);
      sphere(g, 0.22, M(cropGreenDark), -0.22, 0.18, 0.04, [1.15, 0.62, 1.05]);
      sphere(g, 0.2, M(cropGreen), 0.02, 0.2, 0.2, [1.2, 0.62, 0.95]);
      leaf(g, cropGreenLight, -0.06, 0.38, 0.02, 0.22, 0.42, 0.085, -0.3);
      leaf(g, cropGreen, 0.08, 0.4, -0.02, 0.22, 0.42, 0.085, 0.42);
      smallFlower(g, -0.22, 0.36, 0.2);
      smallFlower(g, 0.23, 0.34, 0.16);
      // pale unripe berries
      sphere(g, 0.1, M('#dbe6a8'), 0.07, 0.2, 0.36, [1, 1.05, 0.9]);
      sphere(g, 0.09, M('#eef0c1'), -0.16, 0.14, 0.33, [1, 1.05, 0.9]);
    }
    // Stage 3
    {
      const g = makeStage();
      sphere(g, 0.26, M(cropGreen), 0, 0.21, -0.02, [1.34, 0.68, 1.15]);
      sphere(g, 0.23, M(cropGreenLight), 0.24, 0.2, 0.02, [1.15, 0.62, 1.05]);
      sphere(g, 0.23, M(cropGreenDark), -0.24, 0.19, 0.02, [1.15, 0.62, 1.05]);
      sphere(g, 0.2, M(cropGreen), 0.02, 0.22, 0.2, [1.2, 0.62, 0.95]);
      leaf(g, cropGreenLight, -0.08, 0.42, 0.02, 0.24, 0.45, 0.09, -0.35);
      leaf(g, cropGreen, 0.1, 0.43, -0.02, 0.24, 0.45, 0.09, 0.45);
      leaf(g, cropGreenDark, 0.0, 0.46, -0.08, 0.22, 0.42, 0.09, 0.05, -0.2);
      smallFlower(g, -0.3, 0.34, 0.18);
      smallFlower(g, 0.3, 0.31, 0.12);
      const berryColors = ['#f0525b', '#ff6570', '#e94551', '#ff5c67'];
      const berries = [
        [-0.23, 0.19, 0.34, 0.135],
        [0.04, 0.16, 0.4, 0.145],
        [0.26, 0.17, 0.3, 0.125],
        [-0.03, 0.26, 0.24, 0.12],
        [0.33, 0.26, 0.08, 0.105],
      ];
      berries.forEach(([x, y, z, r], i) => {
        sphere(g, r, M(berryColors[i % berryColors.length]), x, y, z, [1, 1.1, 0.92]);
        // leafy cap
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2 + 0.3;
          leaf(g, cropGreenDark, x + Math.cos(a) * r * 0.5, y + r * 0.95, z + 0.02, 0.09, 0.08, 0.045, a, 0.8);
        }
        // seeds
        for (let k = 0; k < 4; k++) {
          sphere(g, 0.015, M('#ffe6a6'), x + (k - 1.5) * r * 0.36, y + (k % 2 ? 0.02 : -0.03), z + r * 0.83, [1, 1, 0.5], { cast: false });
        }
      });
    }
  } else if (type === 'sunflower') {
    // Stage 0
    {
      const g = makeStage();
      makeSprout(g, 0.9);
    }
    // Stage 1
    {
      const g = makeStage();
      cyl(g, 0.032, 0.045, 0.62, M(cropGreenDark), 0, 0.31, 0, { seg: 8 });
      leaf(g, cropGreen, -0.15, 0.27, 0, 0.17, 0.36, 0.075, 0.72);
      leaf(g, cropGreenLight, 0.15, 0.43, 0, 0.17, 0.36, 0.075, -0.72);
      leaf(g, cropGreenDark, 0.02, 0.56, -0.03, 0.14, 0.25, 0.07, 0.15, -0.15);
    }
    // Stage 2 — bud
    {
      const g = makeStage();
      const yBase = 1.08;
      cyl(g, 0.04, 0.055, yBase, M(cropGreenDark), 0, yBase / 2, 0, { seg: 8 });
      leaf(g, cropGreen, -0.17, 0.3, 0.02, 0.2, 0.45, 0.08, 0.72);
      leaf(g, cropGreenLight, 0.17, 0.52, 0.02, 0.2, 0.45, 0.08, -0.72);
      leaf(g, cropGreenDark, -0.14, 0.78, 0.0, 0.17, 0.36, 0.075, 0.62);
      const bud = new THREE.Group();
      bud.position.set(0, yBase + 0.12, 0.03);
      bud.rotation.set(-0.15, 0.55, 0);
      sphere(bud, 0.17, M(cropGreen), 0, 0, 0, [1, 1.08, 0.8]);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        sphere(bud, 0.095, M('#ffd44f'), Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0.03, [1, 1.3, 0.55], { rot: [0, 0, a - Math.PI / 2], cast: false });
      }
      // green sepals peeking in front
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        sphere(bud, 0.08, M(cropGreenDark), Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0.125, [0.7, 1.3, 0.3], { rot: [0, 0, a], cast: false });
      }
      g.add(bud);
    }
    // Stage 3 — full bloom
    {
      const g = makeStage();
      const stemH = 1.62;
      cyl(g, 0.045, 0.065, stemH, M(cropGreenDark), 0, stemH / 2, 0, { seg: 8 });
      leaf(g, cropGreen, -0.2, 0.34, 0.03, 0.23, 0.52, 0.09, 0.72);
      leaf(g, cropGreenLight, 0.2, 0.57, 0.03, 0.23, 0.52, 0.09, -0.72);
      leaf(g, cropGreenDark, -0.17, 0.93, 0.0, 0.2, 0.45, 0.085, 0.62);
      leaf(g, cropGreen, 0.16, 1.16, 0.0, 0.18, 0.4, 0.08, -0.62);
      const head = new THREE.Group();
      head.position.set(0, stemH + 0.06, 0.06);
      head.rotation.set(-0.14, 0.58, 0.04);
      // petals
      const petalMats = [M('#ffd44f'), M('#ffc83b')];
      for (let ring = 0; ring < 2; ring++) {
        const count = ring === 0 ? 12 : 10;
        const radius = ring === 0 ? 0.3 : 0.24;
        for (let i = 0; i < count; i++) {
          const a = (i / count) * Math.PI * 2 + ring * 0.22;
          const px = Math.cos(a) * radius;
          const py = Math.sin(a) * radius;
          sphere(head, 0.5, petalMats[(i + ring) % 2], px, py, ring * 0.02, [0.22, 0.42, 0.09], { rot: [0, 0, a - Math.PI / 2] });
        }
      }
      // center disc
      add(head, new THREE.CylinderGeometry(0.22, 0.24, 0.13, 20), M('#9a5a33'), 0, 0, 0.07, { rot: [Math.PI / 2, 0, 0] });
      sphere(head, 0.19, M('#7d4528'), 0, 0, 0.14, [1, 1, 0.22], { cast: false });
      // seed pattern dots
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2 * 1.7;
        const r = 0.03 + (i / 12) * 0.13;
        sphere(head, 0.021, M('#b77740'), Math.cos(a) * r, Math.sin(a) * r, 0.172, [1, 1, 0.4], { cast: false });
      }
      g.add(head);
    }
  } else if (type === 'pumpkin') {
    // Stage 0
    {
      const g = makeStage();
      makeSprout(g, 0.9);
      leaf(g, cropGreen, 0.12, 0.12, 0.05, 0.26, 0.15, 0.16, -0.25);
    }
    // Stage 1
    {
      const g = makeStage();
      leaf(g, cropGreen, -0.22, 0.15, 0.04, 0.46, 0.24, 0.24, 0.35, 0.1);
      leaf(g, cropGreenLight, 0.22, 0.16, 0.02, 0.48, 0.25, 0.25, -0.35, 0.1, 0.3);
      leaf(g, cropGreenDark, 0.0, 0.22, -0.16, 0.42, 0.24, 0.22, 0.05, -0.35);
      cyl(g, 0.025, 0.035, 0.2, M(cropGreenDark), 0.05, 0.10, 0.12, { rot: [0.4, 0, 0.9], cast: false });
    }
    // Stage 2
    {
      const g = makeStage();
      leaf(g, cropGreen, -0.28, 0.17, 0.06, 0.52, 0.26, 0.27, 0.4, 0.05);
      leaf(g, cropGreenLight, 0.28, 0.18, 0.04, 0.54, 0.27, 0.27, -0.4, 0.05, 0.2);
      leaf(g, cropGreenDark, 0.02, 0.25, -0.22, 0.5, 0.26, 0.25, 0.05, -0.45);
      leaf(g, cropGreen, -0.06, 0.25, 0.26, 0.36, 0.2, 0.22, -0.1, 0.4);
      // small green pumpkin
      sphere(g, 0.21, M('#82b65c'), 0, 0.2, 0.06, [1.12, 0.82, 1.12]);
      sphere(g, 0.14, M('#94c76a'), 0, 0.21, -0.3, [0.95, 0.8, 0.95], { cast: false });
      sphere(g, 0.13, M('#77a953'), -0.3, 0.22, 0.0, [0.95, 0.8, 0.95], { cast: false });
      sphere(g, 0.12, M('#77a953'), 0.31, 0.21, 0.0, [0.95, 0.8, 0.95], { cast: false });
      smallFlower(g, 0.12, 0.42, -0.33, '#ffd44f', 0.06);
      // curly tendril
      torus(g, 0.09, 0.022, M('#6aab54'), -0.3, 0.33, 0.18, { arc: Math.PI * 1.5, rot: [0.7, 0.3, 0.4], cast: false });
    }
    // Stage 3 — big orange pumpkin!
    {
      const g = makeStage();
      leaf(g, cropGreen, -0.32, 0.15, 0.1, 0.56, 0.26, 0.3, 0.42, 0.05);
      leaf(g, cropGreenLight, 0.33, 0.16, 0.06, 0.58, 0.27, 0.3, -0.42, 0.05, 0.2);
      leaf(g, cropGreenDark, 0.04, 0.24, -0.3, 0.56, 0.28, 0.27, 0.05, -0.5);
      leaf(g, cropGreen, -0.08, 0.22, 0.33, 0.4, 0.22, 0.24, -0.1, 0.5);
      leaf(g, cropGreenLight, 0.34, 0.2, 0.28, 0.38, 0.2, 0.22, -0.45, 0.4);
      const lobes = 6;
      const orange1 = M('#ff9a3c');
      const orange2 = M('#f5862e');
      for (let i = 0; i < lobes; i++) {
        const a = (i / lobes) * Math.PI * 2 + 0.3;
        sphere(g, 0.5, i % 2 ? orange1 : orange2, Math.cos(a) * 0.16, 0.3, Math.sin(a) * 0.16, [0.36, 0.3, 0.38]);
      }
      sphere(g, 0.5, orange1, 0, 0.34, 0, [0.4, 0.34, 0.4]);
      // ribs (subtle darker creases)
      for (let i = 0; i < lobes; i++) {
        const a = (i / lobes) * Math.PI * 2 + 0.3 + Math.PI / lobes;
        torus(g, 0.035, 0.05, M('#dd7228'), Math.cos(a) * 0.31, 0.33, Math.sin(a) * 0.31, { rot: [Math.PI / 2, 0, 0], cast: false, tubularSeg: 10 });
      }
      // stem and curly vine
      cyl(g, 0.058, 0.075, 0.24, M('#6c9f50'), 0.02, 0.67, 0, { seg: 8, rot: [0.05, 0, -0.25] });
      torus(g, 0.1, 0.025, M('#6aab54'), -0.27, 0.58, -0.1, { arc: Math.PI * 1.45, rot: [0.8, 0.4, 0.2], cast: false });
      smallFlower(g, -0.37, 0.37, -0.24, '#ffd44f', 0.06);
    }
  }

  // Sparkle for the ripe stage
  const sparkle = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkleTexture(),
      color: '#ffe27a',
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  sparkle.position.set(0, (CROPS[type].height || 0.8) + 0.6, 0);
  sparkle.scale.setScalar(0.62);
  sparkle.visible = false;
  stages[3].add(sparkle);

  root.userData.cropStages = stages;
  root.userData.cropSparkle = sparkle;
  return { group: root, stages, sparkle };
}
