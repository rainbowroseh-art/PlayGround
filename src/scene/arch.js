import * as THREE from 'three';
import { M, add, rbox, sphere, cyl, torus, cone } from '../models.js';
import { glowTexture, heartTexture } from '../textures.js';
import { blobSprite, localToWorld, makeInstances, mulberry32, TAU } from './common.js';

export function buildArch(scene) {
  const center = new THREE.Vector3(-1.2, 0, -9.8);
  const g = new THREE.Group();
  g.position.copy(center);
  scene.add(g);
  const rng = mulberry32(9031);
  const rand = (a = 0, b = 1) => a + (b - a) * rng();

  const cream = M('#f6e4c8', { roughness: 0.85 });
  const gold = M('#efc15a', { roughness: 0.42, metalness: 0.4 });
  const woodDark = M('#8e5f3f', { roughness: 0.9 });
  const warm = M('#ffd27a', { emissive: '#ffc04f', emissiveIntensity: 2.0, roughness: 0.5 });
  const glowSprites = [];

  // Aisle runner
  rbox(g, 1.78, 0.035, 4.4, 0.018, M('#ffe4dd', { roughness: 1 }), 0, 0.036, 2.95, { cast: false });
  rbox(g, 0.1, 0.042, 4.4, 0.018, M('#f6b6c5', { roughness: 1 }), -0.8, 0.04, 2.95, { cast: false });
  rbox(g, 0.1, 0.042, 4.4, 0.018, M('#f6b6c5', { roughness: 1 }), 0.8, 0.04, 2.95, { cast: false });

  // Rose petals scattered on and around the runner
  const petalItems = [];
  const petalCols = ['#ffb3cb', '#ffd2df', '#fff3e9', '#ffc7d8', '#ffdf9d', '#f99cb8'];
  for (let i = 0; i < 52; i++) {
    petalItems.push({
      x: rand(-0.86, 0.86), y: 0.062 + rand(0, 0.006), z: rand(0.85, 5.05),
      sx: rand(0.11, 0.2), sy: 0.018, sz: rand(0.075, 0.13), ry: rand(0, TAU), rx: 0,
      color: petalCols[Math.floor(rand(0, petalCols.length))],
    });
  }
  for (let i = 0; i < 34; i++) {
    const side = i % 2 ? 1 : -1;
    petalItems.push({
      x: side * rand(0.95, 2.7), y: 0.04 + rand(0, 0.01), z: rand(-0.5, 2.0),
      sx: rand(0.11, 0.21), sy: 0.018, sz: rand(0.08, 0.14), ry: rand(0, TAU), rx: 0,
      color: petalCols[Math.floor(rand(0, petalCols.length))],
    });
  }
  g.add(makeInstances(new THREE.SphereGeometry(0.5, 6, 4), new THREE.MeshStandardMaterial({ roughness: 0.9 }), petalItems, { receive: true }));

  // Arch frame
  for (const side of [-1, 1]) {
    const x = side * 1.45;
    cyl(g, 0.24, 0.29, 0.22, cream, x, 0.11, 0, { seg: 14 });
    cyl(g, 0.11, 0.125, 3.05, cream, x, 1.52, 0, { seg: 12 });
    torus(g, 0.135, 0.036, gold, x, 0.62, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
    torus(g, 0.13, 0.036, gold, x, 2.55, 0, { rot: [Math.PI / 2, 0, 0], cast: false });
  }
  add(g, new THREE.TorusGeometry(1.45, 0.13, 9, 40, Math.PI), cream, 0, 3.05, 0);
  add(g, new THREE.TorusGeometry(1.45, 0.045, 6, 40, Math.PI), gold, 0, 3.05, 0.105, { cast: false });

  // Floral clusters climbing the arch
  const bloomCols = ['#ffb1c8', '#fff8ed', '#ffd45e', '#ffa4c2', '#d8c8ff', '#ffdce8'];
  const leafCols = ['#67b261', '#7ac36c', '#5aa257'];
  function cluster(x, y, z, s = 1) {
    sphere(g, 0.17 * s, M(leafCols[Math.floor(rand(0, 3))]), x + rand(-0.1, 0.1) * s, y - 0.05 * s, z + rand(-0.08, 0.08) * s, [1.1, 0.8, 0.8], { cast: false });
    sphere(g, 0.14 * s, M(bloomCols[Math.floor(rand(0, bloomCols.length))]), x + rand(-0.1, 0.1) * s, y + 0.05 * s, z + 0.08 * s, [1, 0.92, 0.85], { cast: false });
    sphere(g, 0.09 * s, M(bloomCols[Math.floor(rand(0, bloomCols.length))]), x + rand(-0.16, 0.16) * s, y - 0.08 * s, z + 0.12 * s, [1, 0.95, 0.9], { cast: false });
    sphere(g, 0.05 * s, M('#ffd45e'), x + rand(-0.08, 0.08) * s, y + 0.09 * s, z + 0.2 * s, [1, 1, 0.6], { cast: false });
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      cluster(side * 1.45 + side * 0.08, 0.6 + i * 0.32, 0.1, 1.0 - i * 0.02);
    }
  }
  for (let i = 0; i < 12; i++) {
    const a = 0.14 + (i / 11) * (Math.PI - 0.28);
    cluster(Math.cos(a) * 1.45, 3.05 + Math.sin(a) * 1.45, 0.1, 0.92);
  }

  // Hanging lanterns
  for (const x of [-0.72, 0.72]) {
    const topY = 3.05 + Math.sqrt(1.45 * 1.45 - x * x);
    cyl(g, 0.018, 0.018, 0.32, gold, x, topY - 0.2, 0.03, { seg: 5, cast: false });
    rbox(g, 0.2, 0.26, 0.2, 0.05, M('#4b5861'), x, topY - 0.48, 0.03);
    rbox(g, 0.13, 0.18, 0.13, 0.04, warm, x, topY - 0.48, 0.03, { cast: false });
    cone(g, 0.15, 0.11, M('#3e4a52'), x, topY - 0.31, 0.03, { seg: 4, rot: [0, Math.PI / 4, 0], cast: false });
    const gl = blobSprite(glowTexture(), '#ffd17a', 1.25, 0.52);
    gl.position.set(x, topY - 0.48, 0.09);
    g.add(gl);
    glowSprites.push(gl);
  }

  // Pedestal flower arrangements
  for (const side of [-1, 1]) {
    const px = side * 2.22;
    const pz = 0.45;
    cyl(g, 0.25, 0.22, 0.08, cream, px, 0.04, pz, { seg: 16 });
    cyl(g, 0.16, 0.23, 0.72, cream, px, 0.44, pz, { seg: 14 });
    cyl(g, 0.26, 0.2, 0.1, cream, px, 0.85, pz, { seg: 14 });
    torus(g, 0.25, 0.035, gold, px, 0.59, pz, { rot: [Math.PI / 2, 0, 0], cast: false });
    sphere(g, 0.42, M('#65ae5f'), px, 1.04, pz, [1.05, 0.78, 1.05]);
    sphere(g, 0.3, M('#79c16c'), px + 0.14, 1.14, pz + 0.08, [1, 0.82, 1], { cast: false });
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * TAU + side;
      const rr = 0.22 + (i % 3) * 0.08;
      const cols = ['#ffb1c8', '#fff8ed', '#ffd45e', '#ffa4c2', '#d8c8ff'];
      sphere(g, 0.105 + (i % 2) * 0.02, M(cols[i % cols.length]), px + Math.cos(a) * rr, 1.1 + (i % 3) * 0.11, pz + Math.sin(a) * rr, [1, 0.95, 0.95], { cast: false });
      if (i % 4 === 0) sphere(g, 0.045, M('#ffd45e'), px + Math.cos(a) * rr, 1.14 + (i % 3) * 0.11, pz + Math.sin(a) * rr + 0.07, [1, 1, 0.5], { cast: false });
    }
  }

  // Aisle lantern posts
  for (const side of [-1, 1]) {
    const lx = side * 1.22;
    const lz = 4.92;
    cyl(g, 0.055, 0.075, 1.5, woodDark, lx, 0.75, lz, { seg: 8 });
    rbox(g, 0.34, 0.06, 0.06, 0.025, woodDark, lx - side * 0.13, 1.48, lz);
    cyl(g, 0.015, 0.015, 0.14, gold, lx - side * 0.28, 1.38, lz, { seg: 5, cast: false });
    rbox(g, 0.21, 0.26, 0.21, 0.055, M('#4b5861'), lx - side * 0.28, 1.16, lz);
    rbox(g, 0.14, 0.18, 0.14, 0.04, warm, lx - side * 0.28, 1.16, lz, { cast: false });
    const gl = blobSprite(glowTexture(), '#ffd17a', 1.2, 0.5);
    gl.position.set(lx - side * 0.28, 1.15, lz + 0.07);
    g.add(gl);
    glowSprites.push(gl);
    // tiny flower bed at the foot
    sphere(g, 0.2, M('#6cb462'), lx + side * 0.12, 0.14, lz + 0.05, [1, 0.65, 0.9], { cast: false });
    sphere(g, 0.075, M('#ffb1c8'), lx + side * 0.2, 0.25, lz + 0.14, [1, 1, 1], { cast: false });
    sphere(g, 0.07, M('#fff8ed'), lx + side * 0.02, 0.24, lz + 0.17, [1, 1, 1], { cast: false });
  }

  // Extra blooms that appear after the wedding
  const bloomExtras = new THREE.Group();
  bloomExtras.visible = false;
  for (let i = 0; i < 14; i++) {
    const a = rand(0.1, Math.PI - 0.1);
    const rr = 1.45 + rand(-0.12, 0.12);
    const cols = ['#ffb1c8', '#fff8ed', '#ffd45e', '#ffe6ef', '#d8c8ff'];
    sphere(bloomExtras, rand(0.1, 0.16), M(cols[i % cols.length]), Math.cos(a) * rr, 3.05 + Math.sin(a) * rr + rand(-0.08, 0.08), rand(0.12, 0.24), [1, 0.9, 0.8], { cast: false });
  }
  g.add(bloomExtras);

  // Floating heart above the arch after the wedding
  const weddingHeart = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: heartTexture(), color: '#ff86a9', transparent: true, opacity: 0.95, depthWrite: false })
  );
  weddingHeart.position.set(0, 5.12, 0.25);
  weddingHeart.scale.setScalar(1.05);
  weddingHeart.visible = false;
  g.add(weddingHeart);

  g.updateMatrixWorld(true);
  const archPoint = localToWorld(g, 0, 0, 3.2);
  const ceremonySpots = {
    a: new THREE.Vector3(center.x - 0.92, 0, center.z + 0.68),
    b: new THREE.Vector3(center.x + 0.92, 0, center.z + 0.68),
    closeA: new THREE.Vector3(center.x - 0.48, 0, center.z + 0.62),
    closeB: new THREE.Vector3(center.x + 0.48, 0, center.z + 0.62),
    watch: [
      new THREE.Vector3(center.x - 2.55, 0, center.z + 1.85),
      new THREE.Vector3(center.x + 2.55, 0, center.z + 1.85),
      new THREE.Vector3(center.x - 3.15, 0, center.z + 2.65),
      new THREE.Vector3(center.x + 3.15, 0, center.z + 2.65),
    ],
    front: new THREE.Vector3(center.x, 0, center.z + 2.6),
  };

  const colliders = [
    { x: center.x - 1.45, z: center.z, r: 0.36 },
    { x: center.x + 1.45, z: center.z, r: 0.36 },
    { x: center.x - 2.22, z: center.z + 0.45, r: 0.42 },
    { x: center.x + 2.22, z: center.z + 0.45, r: 0.42 },
    { x: center.x - 1.22, z: center.z + 4.92, r: 0.28 },
    { x: center.x + 1.22, z: center.z + 4.92, r: 0.28 },
  ];

  return {
    group: g,
    center,
    archPoint,
    ceremonySpots,
    weddingHeart,
    bloomExtras,
    colliders,
    update(t) {
      glowSprites.forEach((gl, i) => {
        gl.material.opacity = 0.46 + Math.sin(t * 2.2 + i * 1.3) * 0.07;
      });
      if (weddingHeart.visible) {
        weddingHeart.position.y = 5.12 + Math.sin(t * 1.6) * 0.08;
        const s = 1.05 + Math.sin(t * 2.1) * 0.05;
        weddingHeart.scale.setScalar(s);
      }
    },
  };
}
