import * as THREE from 'three';
import { M, add, rbox, sphere, cyl, torus, cone, capsule, signTexture } from '../models.js';
import { glowTexture } from '../textures.js';
import { blobSprite, localToWorld, mulberry32, TAU } from './common.js';

export function buildProps(scene) {
  const colliders = [];
  const rng = mulberry32(5512);
  const rand = (a = 0, b = 1) => a + (b - a) * rng();
  const warm = M('#ffd27a', { emissive: '#ffc04f', emissiveIntensity: 2.0, roughness: 0.5 });
  const glowSprites = [];

  // =======================================================================
  // Windmill
  // =======================================================================
  const wm = new THREE.Group();
  wm.position.set(14.6, 0, -11.3);
  wm.rotation.y = 0.32;
  scene.add(wm);
  const wmCream = M('#fff0d6', { roughness: 0.9 });
  const wmRoof = M('#e46f5b', { roughness: 0.82 });
  const wmWood = M('#b37a4f', { roughness: 0.9 });
  const wmDark = M('#8c5c3b', { roughness: 0.9 });
  const wmTrim = M('#fff7e8', { roughness: 0.85 });
  const wmGlass = M('#9edcf2', { roughness: 0.16, metalness: 0.1, emissive: '#7dbfdc', emissiveIntensity: 0.22 });

  cyl(wm, 1.98, 2.1, 0.78, M('#c7b7a4', { roughness: 1 }), 0, 0.39, 0, { seg: 16 });
  cyl(wm, 1.15, 1.82, 5.2, wmCream, 0, 2.65, 0, { seg: 16 });
  // Wooden bands
  cyl(wm, 1.63, 1.67, 0.15, wmWood, 0, 1.45, 0, { seg: 16 });
  cyl(wm, 1.3, 1.34, 0.15, wmWood, 0, 3.95, 0, { seg: 16 });
  // Tiny stone accents on the base
  for (let i = 0; i < 7; i++) {
    const a = 0.4 + (i / 7) * Math.PI * 1.3;
    rbox(wm, 0.42, 0.26, 0.18, 0.07, M('#b3a594', { roughness: 1 }), Math.sin(a) * 1.96, 0.36 + (i % 2) * 0.24, Math.cos(a) * 1.96, { rot: [0, a, 0], cast: false });
  }
  // Door
  rbox(wm, 0.95, 1.62, 0.2, 0.08, wmWood, 0, 1.45, 1.62);
  rbox(wm, 0.7, 1.25, 0.06, 0.04, M('#a86a44'), 0, 1.38, 1.72);
  sphere(wm, 0.065, M('#f4c75e', { metalness: 0.3, roughness: 0.4 }), 0.25, 1.42, 1.78, [1, 1, 0.8]);
  // Round window
  cyl(wm, 0.28, 0.28, 0.1, wmGlass, 0, 3.45, 1.33, { rot: [Math.PI / 2, 0, 0], seg: 20, cast: false });
  torus(wm, 0.3, 0.065, wmTrim, 0, 3.45, 1.36, { tubularSeg: 20 });
  rbox(wm, 0.06, 0.56, 0.06, 0.02, wmTrim, 0, 3.45, 1.4, { cast: false });
  rbox(wm, 0.56, 0.06, 0.06, 0.02, wmTrim, 0, 3.45, 1.4, { cast: false });
  // Second small window
  const sideWin = new THREE.Group();
  sideWin.position.set(1.12, 2.45, 1.05);
  sideWin.rotation.y = 0.82;
  sphere(sideWin, 0.2, wmGlass, 0, 0, 0, [1, 1, 0.3], { cast: false });
  torus(sideWin, 0.21, 0.055, wmTrim, 0, 0, 0.04, { tubularSeg: 18 });
  wm.add(sideWin);
  // Roof
  cyl(wm, 1.62, 1.66, 0.16, wmTrim, 0, 5.3, 0, { seg: 14 });
  cone(wm, 1.6, 1.85, wmRoof, 0, 6.3, 0, { seg: 14 });
  cyl(wm, 0.75, 0.95, 0.24, M('#d55f4e', { roughness: 0.85 }), 0, 5.82, 0, { seg: 14, cast: false });
  sphere(wm, 0.16, M('#f4c75e', { metalness: 0.35, roughness: 0.4 }), 0, 7.3, 0, [1, 1, 1]);

  // Sails / rotor
  const rotor = new THREE.Group();
  rotor.position.set(0, 5.62, 1.45);
  wm.add(rotor);
  cyl(rotor, 0.25, 0.28, 0.34, M('#f4c75e', { metalness: 0.35, roughness: 0.45 }), 0, 0, 0.1, { rot: [Math.PI / 2, 0, 0], seg: 14 });
  sphere(rotor, 0.15, wmDark, 0, 0, 0.3, [1, 1, 0.7]);
  const sailColors = [M('#fff5e2', { roughness: 0.9 }), M('#ff8a75', { roughness: 0.86 })];
  for (let i = 0; i < 4; i++) {
    const sail = new THREE.Group();
    sail.rotation.z = (i / 4) * TAU;
    rbox(sail, 0.11, 2.85, 0.08, 0.035, wmWood, 0, 1.42, 0.02);
    rbox(sail, 0.62, 1.9, 0.055, 0.03, sailColors[0], 0.37, 1.82, 0.055);
    rbox(sail, 0.64, 0.28, 0.065, 0.03, sailColors[1], 0.37, 2.62, 0.06);
    rbox(sail, 0.68, 0.07, 0.075, 0.025, wmWood, 0.3, 0.9, 0.04);
    rotor.add(sail);
  }
  colliders.push({ x: 14.6, z: -11.3, r: 2.35 });

  // =======================================================================
  // Scarecrow
  // =======================================================================
  const scare = new THREE.Group();
  scare.position.set(0.55, 0, -0.95);
  scare.rotation.y = 0.55;
  scene.add(scare);
  const straw = M('#f3cf72', { roughness: 0.95 });
  cyl(scare, 0.075, 0.095, 2.05, wmDark, 0, 1.02, 0, { seg: 8 });
  rbox(scare, 1.62, 0.11, 0.11, 0.045, wmDark, 0, 1.62, 0);
  // Shirt
  rbox(scare, 0.68, 0.92, 0.38, 0.15, M('#f5e8cb', { roughness: 0.95 }), 0, 1.42, 0);
  rbox(scare, 0.38, 0.23, 0.24, 0.09, M('#f5e8cb', { roughness: 0.95 }), -0.52, 1.64, 0, { rot: [0, 0, 0.12] });
  rbox(scare, 0.38, 0.23, 0.24, 0.09, M('#f5e8cb', { roughness: 0.95 }), 0.52, 1.64, 0, { rot: [0, 0, -0.12] });
  rbox(scare, 0.29, 0.3, 0.05, 0.035, M('#7fb1d8', { roughness: 0.95 }), 0.16, 1.33, 0.19, { cast: false });
  rbox(scare, 0.3, 0.06, 0.06, 0.025, M('#ef8d82'), 0.16, 1.3, 0.21, { cast: false });
  rbox(scare, 0.3, 0.06, 0.06, 0.025, M('#ef8d82'), 0.16, 1.39, 0.21, { cast: false });
  // straw hands
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      cone(scare, 0.06, 0.3, straw, side * (0.77 + i * 0.01), 1.63 + (i - 1) * 0.09, 0, { rot: [0, 0, side * -(Math.PI / 2 + (i - 1) * 0.3)], seg: 6, cast: false });
    }
  }
  // Head
  sphere(scare, 0.29, M('#f2d1a0', { roughness: 1 }), 0, 2.13, 0, [1, 0.98, 0.95]);
  sphere(scare, 0.055, wmDark, -0.1, 2.19, 0.255, [1, 1, 0.55], { cast: false });
  sphere(scare, 0.055, wmDark, 0.1, 2.19, 0.255, [1, 1, 0.55], { cast: false });
  // stitched smile
  for (let i = -1; i <= 1; i++) sphere(scare, 0.032, wmDark, i * 0.085, 2.04 - Math.abs(i) * 0.025, 0.26, [1, 1, 0.5], { cast: false });
  sphere(scare, 0.06, M('#ff9a9a', { roughness: 1 }), 0, 2.11, 0.27, [1, 0.8, 0.5], { cast: false });
  // Hat
  cyl(scare, 0.42, 0.44, 0.05, straw, 0, 2.4, 0, { seg: 18, rot: [0.05, 0, 0.12] });
  cyl(scare, 0.25, 0.3, 0.28, straw, 0, 2.56, 0, { seg: 16, rot: [0.05, 0, 0.12] });
  cyl(scare, 0.305, 0.305, 0.075, M('#6f94c9'), 0, 2.48, 0, { seg: 16, rot: [0.05, 0, 0.12], cast: false });
  // Scarf
  torus(scare, 0.23, 0.06, M('#e77767'), 0, 1.92, 0, { rot: [Math.PI / 2, 0, 0] });
  rbox(scare, 0.14, 0.42, 0.07, 0.035, M('#e77767'), 0.2, 1.72, 0.21, { rot: [0.05, 0, 0.12] });
  // Straw tufts at cuffs
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) cone(scare, 0.045, 0.2, straw, side * 0.68, 1.58 + (i - 1) * 0.07, 0.02, { rot: [0.4, 0, side * 1.3 + i * 0.15], seg: 5, cast: false });
  }
  colliders.push({ x: 0.55, z: -0.95, r: 0.42 });

  // =======================================================================
  // Welcome signpost
  // =======================================================================
  const sign = new THREE.Group();
  sign.position.set(-0.15, 0, 8.15);
  sign.rotation.y = 0.36;
  scene.add(sign);
  cyl(sign, 0.075, 0.095, 2.0, wmDark, 0, 1.0, 0, { seg: 8 });
  rbox(sign, 2.45, 0.88, 0.13, 0.15, M('#8b5a3c'), 0, 1.86, 0.06);
  const signMat = new THREE.MeshBasicMaterial({
    map: signTexture(['CLOVER & KIN', 'A LITTLE LOVE GROWS HERE'], {
      width: 768, height: 256, size: 74, subSize: 28, background: '#8b5a3c', border: '#6e432b', color: '#fff4dc', subColor: '#ffdba8', radius: 36,
    }),
    transparent: true,
  });
  add(sign, new THREE.PlaneGeometry(2.35, 0.8), signMat, 0, 1.86, 0.13, { cast: false, receive: false });
  // little leaf sprigs on the corners
  for (const [x, y] of [[-1.14, 2.28], [1.14, 2.28]]) {
    sphere(sign, 0.12, M('#6cb562'), x, y, 0.1, [0.6, 1.3, 0.45], { rot: [0, 0, x < 0 ? 0.6 : -0.6], cast: false });
  }
  // planter at base
  rbox(sign, 1.0, 0.24, 0.48, 0.08, M('#cf7a5a'), 0, 0.12, 0.28);
  for (let i = 0; i < 4; i++) {
    sphere(sign, 0.16, M(i % 2 ? '#6cb562' : '#7cc66f'), -0.34 + i * 0.22, 0.3, 0.3, [1, 0.8, 1], { cast: false });
    sphere(sign, 0.07, M(['#ffb1c8', '#fff8ed', '#ffd45e', '#ffb1c8'][i]), -0.34 + i * 0.22, 0.43, 0.34, [1, 1, 1], { cast: false });
  }
  colliders.push({ x: -0.15, z: 8.15, r: 0.42 });

  // =======================================================================
  // Picket fences around the crop field
  // =======================================================================
  const picketMat = M('#fff4df', { roughness: 0.9 });
  const picketShade = M('#f1e2c8', { roughness: 0.9 });
  function fenceLine(x1, z1, x2, z2, collide = true) {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const len = Math.hypot(dx, dz);
    const g = new THREE.Group();
    g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
    g.rotation.y = Math.atan2(-dz, dx);
    scene.add(g);
    rbox(g, len, 0.075, 0.065, 0.03, picketShade, 0, 0.3, 0);
    rbox(g, len, 0.075, 0.065, 0.03, picketShade, 0, 0.62, 0);
    const n = Math.max(2, Math.round(len / 0.48));
    for (let i = 0; i < n; i++) {
      const x = -len / 2 + ((i + 0.5) / n) * len;
      rbox(g, 0.135, 0.68, 0.07, 0.035, i % 2 ? picketMat : picketShade, x, 0.41, 0);
      cone(g, 0.1, 0.15, i % 2 ? picketMat : picketShade, x, 0.82, 0, { seg: 4, rot: [0, Math.PI / 4, 0], cast: false });
    }
    // end caps with round finials
    for (const x of [-len / 2, len / 2]) {
      cyl(g, 0.085, 0.095, 0.95, picketShade, x, 0.475, 0, { seg: 8 });
      sphere(g, 0.12, picketMat, x, 1.0, 0, [1, 1, 1], { cast: false });
    }
    if (collide) {
      const steps = Math.ceil(len / 0.62);
      for (let i = 1; i < steps; i++) {
        const t = i / steps;
        colliders.push({ x: x1 + dx * t, z: z1 + dz * t, r: 0.26 });
      }
    }
  }
  fenceLine(1.38, -0.72, 9.74, -0.72);
  // West fence with a welcoming gate beside the starting path
  fenceLine(1.38, -0.72, 1.38, 0.95);
  fenceLine(1.38, 2.45, 1.38, 4.94);
  fenceLine(9.72, -0.72, 9.72, 1.0);
  // Corner flower bed by the fence and the scarecrow
  for (let i = 0; i < 6; i++) {
    sphere(scene, 0.17, M(i % 2 ? '#69b25f' : '#7cc36d'), 1.15 + (i % 3) * 0.3, 0.15, -0.98 - (i > 2 ? 0.28 : 0), [1, 0.75, 1], { cast: false });
    sphere(scene, 0.075, M(['#ffb1c8', '#fff8ed', '#ffd45e'][i % 3]), 1.15 + (i % 3) * 0.3, 0.28, -0.95 - (i > 2 ? 0.28 : 0), [1, 1, 1], { cast: false });
  }

  // =======================================================================
  // Lantern posts along the paths
  // =======================================================================
  const lanternPosts = [
    [-2.55, 0.35, 0],
    [-2.5, -2.7, 0],
    [11.28, 2.0, Math.PI],
    [1.0, 9.95, 0.15],
  ];
  lanternPosts.forEach(([x, z, ry]) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = ry;
    scene.add(g);
    cyl(g, 0.11, 0.15, 0.2, wmDark, 0, 0.1, 0, { seg: 8 });
    cyl(g, 0.055, 0.07, 1.95, wmDark, 0, 1.05, 0, { seg: 8 });
    rbox(g, 0.66, 0.075, 0.075, 0.03, wmDark, 0.24, 1.94, 0);
    rbox(g, 0.36, 0.055, 0.055, 0.025, wmDark, 0.13, 1.72, 0, { rot: [0, 0, 0.72] });
    cyl(g, 0.015, 0.015, 0.15, wmDark, 0.5, 1.82, 0, { seg: 5, cast: false });
    rbox(g, 0.23, 0.29, 0.23, 0.06, M('#46545d'), 0.5, 1.59, 0);
    rbox(g, 0.15, 0.2, 0.15, 0.04, warm, 0.5, 1.59, 0, { cast: false });
    cone(g, 0.17, 0.13, M('#3c4951'), 0.5, 1.79, 0, { seg: 4, rot: [0, Math.PI / 4, 0], cast: false });
    const gl = blobSprite(glowTexture(), '#ffd17a', 1.35, 0.5);
    gl.position.set(0.5, 1.57, 0.06);
    g.add(gl);
    glowSprites.push(gl);
    colliders.push({ x, z, r: 0.25 });
  });

  return {
    colliders,
    windmill: { group: wm, rotor, position: new THREE.Vector3(14.6, 0, -11.3) },
    update(t, dt) {
      rotor.rotation.z -= dt * 0.52;
      glowSprites.forEach((gl, i) => {
        gl.material.opacity = 0.48 + Math.sin(t * 2.4 + i * 1.7) * 0.06;
      });
    },
  };
}
