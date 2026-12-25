import * as THREE from 'three';
import { M, add, rbox, box, sphere, cyl, torus, cone, capsule, signTexture } from '../models.js';
import { glowTexture } from '../textures.js';
import { blobSprite, localToWorld, TAU } from './common.js';

export function buildMarket(scene) {
  const g = new THREE.Group();
  g.position.set(11.6, 0, -4.0);
  g.rotation.y = -0.55;
  scene.add(g);

  const wood = M('#b67c4e', { roughness: 0.9 });
  const woodDark = M('#8c5c3b', { roughness: 0.9 });
  const woodLight = M('#e2bd8d', { roughness: 0.9 });
  const cream = M('#fff4dc', { roughness: 0.88 });
  const coral = M('#ff8873', { roughness: 0.86 });
  const warm = M('#ffd27a', { emissive: '#ffc04f', emissiveIntensity: 2.1, roughness: 0.5 });
  const leafMat = M('#69b45f', { roughness: 0.9 });

  // Platform
  rbox(g, 4.95, 0.22, 2.75, 0.08, woodDark, 0, 0.11, 0);
  // Decorative rug in front of the stall
  rbox(g, 2.4, 0.045, 0.9, 0.03, M('#f6c4ba', { roughness: 1 }), 0, 0.25, 1.92, { cast: false });
  rbox(g, 2.0, 0.048, 0.62, 0.03, M('#fff0df', { roughness: 1 }), 0, 0.255, 1.92, { cast: false });

  // Posts
  for (const x of [-2.1, 2.1]) {
    for (const z of [-1.02, 1.0]) {
      cyl(g, 0.075, 0.09, 3.0, wood, x, 1.7, z, { seg: 10 });
      sphere(g, 0.1, woodLight, x, 3.23, z, [1, 0.85, 1], { cast: false });
    }
  }
  // Side rails
  for (const x of [-2.1, 2.1]) {
    rbox(g, 0.08, 0.1, 2.02, 0.035, woodLight, x, 2.72, 0);
  }

  // Back cabinet + shelf
  rbox(g, 4.3, 0.95, 0.55, 0.08, M('#bb8153', { roughness: 0.9 }), 0, 0.7, -1.05);
  rbox(g, 4.48, 0.1, 0.52, 0.045, woodLight, 0, 1.72, -1.05);
  rbox(g, 4.4, 0.1, 0.4, 0.04, wood, 0, 2.35, -1.1);
  // Jars on back shelf
  const jarCols = ['#ff9db5', '#ffd45e', '#c4b1f4', '#ffb36e'];
  [-1.75, -1.25, -0.75, -0.25].forEach((x, i) => {
    cyl(g, 0.14, 0.14, 0.32, M('#d9f0f2', { roughness: 0.2, transparent: true, opacity: 0.65 }), x, 1.94, -1.02, { seg: 12, cast: false });
    cyl(g, 0.12, 0.12, 0.25, M(jarCols[i], { roughness: 0.8 }), x, 1.91, -1.02, { seg: 12, cast: false });
    cyl(g, 0.1, 0.1, 0.05, woodLight, x, 2.12, -1.02, { seg: 10, cast: false });
  });
  // Folded sacks / cloth on top shelf
  rbox(g, 0.7, 0.28, 0.42, 0.1, M('#f6d7aa'), 0.85, 2.5, -1.08);
  rbox(g, 0.62, 0.25, 0.4, 0.09, M('#f3b5ad'), 0.86, 2.75, -1.1);
  rbox(g, 0.66, 0.26, 0.42, 0.09, M('#b8dec2'), 1.58, 2.5, -1.08);
  // Baskets on lower shelf
  for (const [x, c1, c2] of [[0.6, '#ff9a45', '#ffb347'], [1.45, '#ef5c63', '#ff7c6e']]) {
    cyl(g, 0.25, 0.2, 0.22, M('#c9955d'), x, 1.88, -1.02, { seg: 12 });
    for (let i = 0; i < 4; i++) {
      sphere(g, 0.105, M(i % 2 ? c1 : c2), x + Math.cos(i * 1.7) * 0.11, 2.02 + (i % 2) * 0.03, -1.02 + Math.sin(i * 1.7) * 0.08, [1, 1, 1], { cast: false });
    }
  }

  // Counter
  rbox(g, 4.35, 0.92, 0.62, 0.08, M('#c98f5d', { roughness: 0.9 }), 0, 0.92, 0.95);
  for (let i = 0; i < 5; i++) {
    rbox(g, 0.78, 0.78, 0.06, 0.04, M(i % 2 ? '#c58a59' : '#c18756'), -1.68 + i * 0.84, 0.92, 1.26, { cast: false });
  }
  sphere(g, 0.075, M('#ff9db0'), 0, 1.0, 1.31, [1, 0.92, 0.32], { cast: false });
  rbox(g, 4.62, 0.14, 0.94, 0.065, woodLight, 0, 1.46, 0.95);

  // Produce crate A — apples & oranges
  rbox(g, 0.95, 0.28, 0.62, 0.055, M('#b27b4c'), -1.55, 1.67, 0.95);
  rbox(g, 0.82, 0.05, 0.5, 0.025, M('#8f5f3c'), -1.55, 1.79, 0.95, { cast: false });
  const fruitCols = ['#ff8f3f', '#f05a5f', '#ffb13d', '#ef514f', '#ff983f', '#ffc13d'];
  for (let i = 0; i < 6; i++) {
    sphere(g, 0.11, M(fruitCols[i]), -1.55 + ((i % 3) - 1) * 0.25 + (i > 2 ? 0.06 : -0.05), 1.9 + (i > 2 ? 0.05 : 0), 0.95 + (i % 2 ? 0.1 : -0.08), [1, 0.95, 1], { cast: false });
  }
  // Produce crate B — cabbages & carrots
  rbox(g, 0.95, 0.28, 0.62, 0.055, M('#b27b4c'), -0.42, 1.67, 0.95);
  rbox(g, 0.82, 0.05, 0.5, 0.025, M('#8f5f3c'), -0.42, 1.79, 0.95, { cast: false });
  for (let i = 0; i < 3; i++) {
    sphere(g, 0.15, M(i % 2 ? '#8bcb73' : '#a5d987'), -0.68 + i * 0.26, 1.93, 0.93, [1, 0.88, 1], { cast: false });
    sphere(g, 0.11, M('#6fb762'), -0.68 + i * 0.26, 2.0, 0.9, [1, 0.7, 1], { cast: false });
  }
  // Carrot bundle leaning on crate
  for (let i = 0; i < 3; i++) {
    add(g, new THREE.ConeGeometry(0.06, 0.42, 8), M('#ff9848'), -0.22 + i * 0.09, 1.86, 1.29, { rot: [0.2, 0, -0.35 - i * 0.12], cast: false });
    sphere(g, 0.07, M('#6cb562'), -0.31 + i * 0.09, 2.06, 1.24, [0.6, 1.2, 0.45], { rot: [0, 0, 0.45], cast: false });
  }

  // Jam jars and a brass scale
  const jarPos = [[0.62, '#ef5c63'], [1.0, '#ffb23d']];
  jarPos.forEach(([x, c]) => {
    cyl(g, 0.115, 0.125, 0.29, M('#d9f0f2', { roughness: 0.2, transparent: true, opacity: 0.62 }), x, 1.68, 0.92, { seg: 12, cast: false });
    cyl(g, 0.1, 0.108, 0.22, M(c), x, 1.65, 0.92, { seg: 12, cast: false });
    cyl(g, 0.1, 0.1, 0.05, woodLight, x, 1.85, 0.92, { seg: 10, cast: false });
  });
  // Brass scale
  cyl(g, 0.16, 0.22, 0.06, M('#d7a94b', { metalness: 0.4, roughness: 0.45 }), 1.65, 1.56, 0.95, { seg: 12 });
  cyl(g, 0.035, 0.045, 0.62, M('#d7a94b', { metalness: 0.4, roughness: 0.45 }), 1.65, 1.9, 0.95, { seg: 8 });
  rbox(g, 0.86, 0.055, 0.06, 0.025, M('#d7a94b', { metalness: 0.4, roughness: 0.45 }), 1.65, 2.2, 0.95);
  for (const side of [-1, 1]) {
    cyl(g, 0.015, 0.015, 0.3, M('#b98b38'), 1.65 + side * 0.37, 2.07, 0.95, { seg: 5, cast: false });
    cyl(g, 0.17, 0.13, 0.055, M('#e6bd61', { metalness: 0.4, roughness: 0.45 }), 1.65 + side * 0.37, 1.92, 0.95, { seg: 14 });
    sphere(g, 0.09, M(side < 0 ? '#ff9a45' : '#8bcb73'), 1.65 + side * 0.37, 1.99, 0.95, [1, 0.9, 1], { cast: false });
  }

  // Striped canopy
  const stripeCols = [coral, cream, coral, cream, coral];
  for (let i = 0; i < 5; i++) {
    rbox(g, 0.94, 0.1, 2.88, 0.06, stripeCols[i], -1.88 + i * 0.94, 3.24, 0.04, { rot: [0.1, 0, 0] });
  }
  rbox(g, 4.85, 0.13, 0.16, 0.06, wood, 0, 3.04, 1.0, { cast: false });
  // Scalloped valance
  for (let i = 0; i < 10; i++) {
    sphere(g, 0.235, stripeCols[i % 2], -2.115 + i * 0.47, 3.01 - i * 0.012, 1.58, [1, 0.9, 0.36], { cast: false });
  }

  // Hanging sign
  const signMat = new THREE.MeshBasicMaterial({
    map: signTexture(['PETALBROOK MARKET'], {
      width: 768,
      height: 208,
      size: 70,
      background: '#8a5739',
      border: '#6d4229',
      color: '#fff4dc',
      radius: 34,
    }),
    transparent: true,
  });
  rbox(g, 3.1, 0.9, 0.13, 0.14, M('#8a5739'), 0, 2.52, 1.62);
  add(g, new THREE.PlaneGeometry(2.95, 0.8), signMat, 0, 2.52, 1.695, { cast: false, receive: false });
  for (const x of [-1.12, 1.12]) cyl(g, 0.022, 0.022, 0.23, M('#e7c58f'), x, 2.96, 1.55, { seg: 5, cast: false });

  // Lanterns on the front posts
  for (const x of [-2.1, 2.1]) {
    rbox(g, 0.22, 0.28, 0.22, 0.055, M('#46545d'), x, 2.32, 1.0);
    rbox(g, 0.14, 0.19, 0.14, 0.04, warm, x, 2.32, 1.0, { cast: false });
    cone(g, 0.17, 0.12, M('#3c4951'), x, 2.51, 1.0, { seg: 4, rot: [0, Math.PI / 4, 0], cast: false });
    const gl = blobSprite(glowTexture(), '#ffd17a', 1.35, 0.5);
    gl.position.set(x, 2.3, 1.05);
    g.add(gl);
  }

  // Burlap sacks beside the stall
  for (const [x, z, s] of [[-2.55, 1.55, 0.95], [-2.92, 1.2, 0.72]]) {
    sphere(g, 0.42 * s, M('#d9b078', { roughness: 1 }), x, 0.44 * s + 0.15, z, [1, 1.15, 0.95]);
    cyl(g, 0.12 * s, 0.16 * s, 0.16 * s, M('#c79b64'), x, 0.86 * s + 0.15, z, { seg: 8, cast: false });
    sphere(g, 0.07, M('#ff9a45'), x + 0.25 * s, 0.92 * s + 0.15, z + 0.05, [1, 1.1, 1], { cast: false });
    sphere(g, 0.07, M('#6cb562'), x + 0.28 * s, 1.04 * s + 0.15, z + 0.04, [0.6, 1.2, 0.5], { cast: false });
  }

  // Sunflower bucket at the right corner
  cyl(g, 0.24, 0.2, 0.42, M('#7ab2c4', { roughness: 0.5 }), 2.5, 0.39, 1.5, { seg: 12 });
  torus(g, 0.24, 0.03, M('#628f9f'), 2.5, 0.6, 1.5, { rot: [Math.PI / 2, 0, 0], cast: false });
  for (let i = 0; i < 3; i++) {
    const fx = 2.35 + i * 0.16;
    const fz = 1.5 + (i % 2 ? 0.08 : -0.05);
    const h = 1.05 + i * 0.18;
    cyl(g, 0.03, 0.035, h, leafMat, fx, 0.6 + h / 2, fz, { seg: 6, cast: false });
    const head = new THREE.Group();
    head.position.set(fx, 0.6 + h + 0.04, fz + 0.09);
    head.rotation.set(-0.25, 0.55, 0.08);
    for (let k = 0; k < 9; k++) {
      const a = (k / 9) * TAU;
      sphere(head, 0.5, M('#ffd44f'), Math.cos(a) * 0.17, Math.sin(a) * 0.17, 0, [0.15, 0.3, 0.07], { rot: [0, 0, a - Math.PI / 2], cast: false });
    }
    cyl(head, 0.15, 0.16, 0.09, M('#8f5330'), 0, 0, 0.03, { rot: [Math.PI / 2, 0, 0], seg: 14, cast: false });
    g.add(head);
  }

  g.updateMatrixWorld(true);
  const marketPoint = localToWorld(g, 0, 0, 2.45);

  return {
    group: g,
    marketPoint,
    colliders: [{ x: 11.6, z: -4.0, r: 2.3 }],
  };
}
