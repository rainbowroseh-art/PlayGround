import * as THREE from 'three';
import { M, add, rbox, sphere, cyl, torus, cone } from '../models.js';
import { glowTexture } from '../textures.js';
import { blobSprite, localToWorld, TAU } from './common.js';

export function buildCottage(scene) {
  const g = new THREE.Group();
  g.position.set(-9.7, 0, -7.3);
  g.rotation.y = 0.5;
  scene.add(g);

  const wall = M('#fff1d8', { roughness: 0.9 });
  const wood = M('#b57a4d', { roughness: 0.88 });
  const woodDark = M('#8f5b3a', { roughness: 0.9 });
  const roof = M('#e7715d', { roughness: 0.82 });
  const roofDark = M('#cf5f4d', { roughness: 0.82 });
  const trim = M('#fff7e8', { roughness: 0.85 });
  const stone = M('#c9bba9', { roughness: 1 });
  const glass = M('#9edcf2', { roughness: 0.16, metalness: 0.1, emissive: '#7dbfdc', emissiveIntensity: 0.22 });
  const warm = M('#ffd27a', { emissive: '#ffbe4a', emissiveIntensity: 2.0, roughness: 0.5 });
  const gold = M('#f4c75e', { roughness: 0.4, metalness: 0.35 });

  // Foundation
  rbox(g, 5.95, 0.38, 4.95, 0.14, stone, 0, 0.19, 0);
  // Stone corner blocks on foundation
  for (const [x, z] of [[-2.6, 2.2], [2.6, 2.2], [-2.6, -2.2], [2.6, -2.2]]) {
    rbox(g, 0.55, 0.5, 0.55, 0.1, M('#b8aa98', { roughness: 1 }), x, 0.25, z);
  }

  // Walls
  rbox(g, 5.5, 3.02, 4.5, 0.26, wall, 0, 1.86, 0);

  // Timber corner posts & beams
  for (const x of [-2.68, 2.68]) {
    for (const z of [-2.2, 2.2]) rbox(g, 0.2, 3.08, 0.2, 0.05, wood, x, 1.86, z);
  }
  rbox(g, 5.3, 0.16, 0.14, 0.05, wood, 0, 3.2, 2.27);
  rbox(g, 5.3, 0.16, 0.14, 0.05, wood, 0, 3.2, -2.27);

  // Gable ends
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-2.9, 0);
  gableShape.lineTo(2.9, 0);
  gableShape.lineTo(0, 2.16);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 4.44, bevelEnabled: false });
  gableGeo.translate(0, 0, -2.22);
  add(g, gableGeo, wall, 0, 3.28, 0);

  // Roof
  const halfW = 3.2;
  const rise = 2.08;
  const angle = Math.atan2(rise, halfW);
  const panelLen = Math.hypot(halfW, rise) + 0.4;
  rbox(g, panelLen, 0.24, 5.22, 0.1, roof, 1.6, 3.34 + rise / 2, 0, { rot: [0, 0, -angle] });
  rbox(g, panelLen, 0.24, 5.22, 0.1, roof, -1.6, 3.34 + rise / 2, 0, { rot: [0, 0, angle] });
  // A few shingle rows for texture
  for (let i = 0; i < 4; i++) {
    const f = 0.2 + i * 0.18;
    const px = halfW * (1 - f);
    const py = 3.34 + rise * f + 0.15;
    const len = 0.06;
    for (const side of [-1, 1]) {
      rbox(g, panelLen * 0.94, 0.045, 0.14, 0.02, roofDark, side * px, py, 2.34 - i * 0.05, { rot: [0, 0, -side * angle], cast: false });
      rbox(g, panelLen * 0.94, 0.045, 0.14, 0.02, roofDark, side * px, py, -2.34 + i * 0.05, { rot: [0, 0, -side * angle], cast: false });
    }
  }
  // Cream bargeboards on the gable edges
  rbox(g, panelLen, 0.15, 0.17, 0.06, trim, 1.6, 3.34 + rise / 2, 2.54, { rot: [0, 0, -angle] });
  rbox(g, panelLen, 0.15, 0.17, 0.06, trim, -1.6, 3.34 + rise / 2, 2.54, { rot: [0, 0, angle] });
  rbox(g, panelLen, 0.15, 0.17, 0.06, trim, 1.6, 3.34 + rise / 2, -2.54, { rot: [0, 0, -angle] });
  rbox(g, panelLen, 0.15, 0.17, 0.06, trim, -1.6, 3.34 + rise / 2, -2.54, { rot: [0, 0, angle] });
  // Ridge cap
  cyl(g, 0.155, 0.155, 5.32, roofDark, 0, 3.34 + rise + 0.06, 0, { rot: [Math.PI / 2, 0, 0], seg: 10 });

  // Chimney
  rbox(g, 0.68, 1.6, 0.68, 0.08, M('#c28b6f', { roughness: 0.95 }), 1.7, 5.55, -1.05);
  for (const y of [5.1, 5.6, 6.05]) rbox(g, 0.73, 0.07, 0.73, 0.03, M('#a87359'), 1.7, y, -1.05, { cast: false });
  rbox(g, 0.88, 0.19, 0.88, 0.07, M('#d6ab92'), 1.7, 6.42, -1.05);
  rbox(g, 0.56, 0.2, 0.56, 0.06, M('#8e6652'), 1.7, 6.58, -1.05);
  // Smoke puffs
  const smokePuffs = [];
  for (let i = 0; i < 7; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: '#fffaf1', transparent: true, opacity: 0, depthWrite: false });
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), mat);
    puff.castShadow = false;
    puff.receiveShadow = false;
    g.add(puff);
    smokePuffs.push({ mesh: puff, phase: i / 7 });
  }

  // Front door
  rbox(g, 1.16, 1.98, 0.16, 0.07, wood, 0, 1.44, 2.26);
  rbox(g, 0.86, 1.56, 0.06, 0.045, M('#a86945', { roughness: 0.9 }), 0, 1.28, 2.365);
  // door panels
  rbox(g, 0.62, 0.46, 0.035, 0.035, M('#9a5d3b'), 0, 0.84, 2.4, { cast: false });
  rbox(g, 0.62, 0.5, 0.035, 0.035, M('#9a5d3b'), 0, 1.45, 2.4, { cast: false });
  // round porthole window
  cyl(g, 0.2, 0.2, 0.05, glass, 0, 1.96, 2.39, { rot: [Math.PI / 2, 0, 0], seg: 20, cast: false });
  torus(g, 0.2, 0.045, trim, 0, 1.96, 2.41, { tubularSeg: 20, cast: false });
  sphere(g, 0.07, gold, 0.4, 1.38, 2.45, [1, 1, 0.8]);
  // little heart on the door
  sphere(g, 0.055, M('#ff8f9d'), -0.22, 1.52, 2.42, [1, 0.95, 0.3], { cast: false });

  // Tiny porch awning over the door
  rbox(g, 1.72, 0.13, 0.82, 0.06, roof, 0, 2.76, 2.58, { rot: [0.24, 0, 0] });
  rbox(g, 1.76, 0.1, 0.12, 0.04, trim, 0, 2.67, 2.95, { rot: [0.24, 0, 0] });
  for (const x of [-0.74, 0.74]) {
    rbox(g, 0.09, 0.55, 0.09, 0.03, woodDark, x, 2.55, 2.34, { rot: [0.55, 0, 0] });
  }

  // Step and welcome mat
  rbox(g, 1.8, 0.2, 1.08, 0.08, M('#d8c8b5', { roughness: 1 }), 0, 0.1, 2.74);
  rbox(g, 2.08, 0.1, 0.55, 0.05, M('#c8b8a5', { roughness: 1 }), 0, 0.05, 3.45);
  rbox(g, 1.05, 0.055, 0.52, 0.025, M('#ef9389', { roughness: 1 }), 0, 0.25, 2.72, { cast: false });
  rbox(g, 0.72, 0.02, 0.3, 0.01, M('#ffd9c9', { roughness: 1 }), 0, 0.282, 2.72, { cast: false });

  // Window builder (front-facing, local +z)
  const addFrontWindow = (x, y = 1.98) => {
    const w = 0.98;
    rbox(g, w + 0.24, w + 0.24, 0.14, 0.12, trim, x, y, 2.27);
    rbox(g, w, w, 0.06, 0.1, glass, x, y, 2.355, { cast: false });
    rbox(g, 0.075, w + 0.06, 0.075, 0.025, trim, x, y, 2.4, { cast: false });
    rbox(g, w + 0.06, 0.075, 0.075, 0.025, trim, x, y, 2.4, { cast: false });
    rbox(g, w + 0.38, 0.14, 0.27, 0.06, trim, x, y - 0.66, 2.34);
    rbox(g, w + 0.22, 0.22, 0.28, 0.06, woodDark, x, y - 0.8, 2.41);
    const cols = ['#ff9fb8', '#ffd45e', '#fff8ed', '#ffb36e', '#ff9fb8'];
    for (let i = 0; i < 5; i++) {
      const fx = x + (i - 2) * 0.21;
      sphere(g, 0.1, M(i % 2 ? '#6cb562' : '#5ca557'), fx, y - 0.63, 2.42, [1, 0.75, 0.9], { cast: false });
      sphere(g, 0.062, M(cols[i]), fx + (i % 2 ? 0.04 : -0.03), y - 0.54, 2.5, [1, 1, 0.9], { cast: false });
      sphere(g, 0.03, M('#ffd45e'), fx + (i % 2 ? 0.04 : -0.03), y - 0.54, 2.56, [1, 1, 0.5], { cast: false });
    }
    // candle-glow hint in glass
    const spark = blobSprite(glowTexture(), '#ffe7aa', 0.75, 0.25);
    spark.position.set(x - 0.18, y + 0.16, 2.43);
    g.add(spark);
  };
  addFrontWindow(-1.78);
  addFrontWindow(1.78);

  // Side window (+x side)
  {
    const y = 1.98;
    const z = 0.42;
    const w = 0.98;
    rbox(g, 0.14, w + 0.24, w + 0.24, 0.12, trim, 2.8, y, z);
    rbox(g, 0.06, w, w, 0.1, glass, 2.885, y, z, { cast: false });
    rbox(g, 0.075, w + 0.06, 0.075, 0.025, trim, 2.93, y, z, { cast: false });
    rbox(g, 0.075, 0.075, w + 0.06, 0.025, trim, 2.93, y, z, { cast: false });
    rbox(g, 0.27, 0.14, w + 0.38, 0.06, trim, 2.87, y - 0.66, z);
    rbox(g, 0.28, 0.22, w + 0.22, 0.06, woodDark, 2.94, y - 0.8, z);
    const cols = ['#ffd45e', '#ff9fb8', '#fff8ed', '#ff9fb8', '#ffb36e'];
    for (let i = 0; i < 5; i++) {
      const fz = z + (i - 2) * 0.21;
      sphere(g, 0.1, M(i % 2 ? '#5ca557' : '#6cb562'), 2.95, y - 0.63, fz, [0.9, 0.75, 1], { cast: false });
      sphere(g, 0.062, M(cols[i]), 3.03, y - 0.54, fz, [0.9, 1, 1], { cast: false });
    }
  }

  // Round attic window
  cyl(g, 0.28, 0.28, 0.06, glass, 0, 4.2, 2.24, { rot: [Math.PI / 2, 0, 0], seg: 24, cast: false });
  torus(g, 0.3, 0.078, trim, 0, 4.2, 2.29, { tubularSeg: 24 });
  rbox(g, 0.07, 0.56, 0.07, 0.02, trim, 0, 4.2, 2.33, { cast: false });
  rbox(g, 0.56, 0.07, 0.07, 0.02, trim, 0, 4.2, 2.33, { cast: false });

  // Porch lantern
  rbox(g, 0.5, 0.065, 0.065, 0.03, woodDark, 1.0, 2.64, 2.4);
  cyl(g, 0.018, 0.018, 0.2, M('#4a5862'), 1.2, 2.54, 2.56, { seg: 5, cast: false });
  rbox(g, 0.2, 0.26, 0.2, 0.05, M('#4a5862'), 1.2, 2.32, 2.56);
  rbox(g, 0.13, 0.18, 0.13, 0.04, warm, 1.2, 2.32, 2.56, { cast: false });
  cone(g, 0.16, 0.12, M('#3f4b54'), 1.2, 2.5, 2.56, { seg: 4, rot: [0, Math.PI / 4, 0], cast: false });
  const porchGlow = blobSprite(glowTexture(), '#ffd17a', 1.5, 0.58);
  porchGlow.position.set(1.2, 2.3, 2.62);
  g.add(porchGlow);

  // Potted flowers either side of the step
  for (const side of [-1, 1]) {
    const px = side * 1.08;
    const pz = 2.86;
    cyl(g, 0.2, 0.145, 0.3, M('#cf7a5a', { roughness: 0.9 }), px, 0.16, pz, { seg: 12 });
    cyl(g, 0.23, 0.23, 0.075, M('#df8d69', { roughness: 0.9 }), px, 0.33, pz, { seg: 12 });
    sphere(g, 0.24, M('#66b160'), px, 0.5, pz, [1, 0.85, 1]);
    sphere(g, 0.17, M('#7cc66f'), px + side * 0.08, 0.62, pz - 0.02, [1, 0.85, 1]);
    const cols = side < 0 ? ['#ff9fb8', '#ffd45e', '#fff8ed'] : ['#c4b1f4', '#ffd45e', '#ff9fb8'];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + side;
      sphere(g, 0.065, M(cols[i % 3]), px + Math.cos(a) * 0.15, 0.66 + (i % 2) * 0.06, pz + Math.sin(a) * 0.13, [1, 1, 1], { cast: false });
    }
  }

  // Climbing roses on the left corner
  for (let i = 0; i < 8; i++) {
    const y = 0.8 + i * 0.27;
    const x = -2.64 + Math.sin(i * 1.3) * 0.16;
    sphere(g, 0.17, M(i % 2 ? '#5ca557' : '#6cb562'), x, y, 2.33 + (i % 2) * 0.04, [0.9, 0.85, 0.65], { cast: false });
    if (i % 2 === 0) sphere(g, 0.075, M(i % 4 === 0 ? '#ff9fb8' : '#fff8ed'), x + 0.07, y + 0.07, 2.44, [1, 1, 0.8], { cast: false });
  }

  // Mailbox by the path
  const mb = new THREE.Group();
  mb.position.set(0.95, 0, 6.25);
  mb.rotation.y = 0.3;
  cyl(mb, 0.055, 0.07, 1.15, woodDark, 0, 0.575, 0, { seg: 7 });
  rbox(mb, 0.62, 0.38, 0.4, 0.14, M('#ef8b7c', { roughness: 0.8 }), 0, 1.28, 0);
  rbox(mb, 0.1, 0.3, 0.05, 0.02, M('#ffd45e'), 0.3, 1.48, 0, { cast: false });
  sphere(mb, 0.05, M('#ffd45e'), 0.3, 1.6, 0, [1, 1, 0.6], { cast: false });
  rbox(mb, 0.4, 0.06, 0.03, 0.015, M('#fff6e6'), 0, 1.22, 0.2, { cast: false });
  scene.add(mb);

  g.updateMatrixWorld(true);
  const homePoint = localToWorld(g, 0, 0, 3.55);
  const mailboxWorld = mb.position.clone();

  function update(t) {
    for (const p of smokePuffs) {
      const f = (t * 0.13 + p.phase) % 1;
      const puff = p.mesh;
      puff.position.set(1.7 + Math.sin(t * 0.6 + p.phase * 9) * 0.2 + f * 0.65, 6.78 + f * 2.6, -1.05 + f * 0.3);
      const s = 0.55 + f * 1.15;
      puff.scale.setScalar(s);
      puff.material.opacity = 0.38 * Math.sin(Math.PI * Math.min(1, f * 1.25)) * (1 - f * 0.55);
    }
  }

  return {
    group: g,
    homePoint,
    colliders: [
      { x: -9.7, z: -7.3, r: 3.62 },
      { x: mailboxWorld.x, z: mailboxWorld.z, r: 0.38 },
    ],
    update,
  };
}
