import * as THREE from 'three';
import { M, add, rbox, sphere, ico, cyl } from '../models.js';
import { sparkleTexture, glowTexture } from '../textures.js';
import { FIELD } from '../data.js';
import {
  TAU,
  mulberry32,
  localToWorld,
  colorize,
  trs,
  transformed,
  blobSprite,
  flowerGeometry,
  tuftGeometry,
  makeInstances,
  distToSegment,
} from './common.js';

export const POND = { x: -8.6, z: 6.8, rx: 4.8, rz: 3.7 };
export const BLOSSOM_TREE = { x: -15.2, z: 0.8 };

const PATH_A = [
  [-8.0, -4.5], [-6.2, -3.1], [-4.5, -1.0], [-2.7, 1.4], [-0.7, 4.2],
  [0.45, 6.9], [2.6, 9.0], [5.8, 9.25], [8.5, 7.5], [10.05, 4.2],
  [10.65, 0.6], [10.25, -2.05],
];
const PATH_B = [[-1.65, 2.7], [-1.32, 0.3], [-1.2, -2.1], [-1.2, -4.72]];

export function buildIsland(scene) {
  const rng = mulberry32(20260412);
  const rand = (a = 0, b = 1) => a + (b - a) * rng();
  const colliders = [];
  const fieldRect = { x1: 1.45, z1: -0.68, x2: 9.6, z2: 4.85 };
  const aisleRect = { x1: -3.05, z1: -11.2, x2: 0.65, z2: -4.7 };
  const siteCircles = [
    { x: -9.7, z: -7.3, r: 4.5 },
    { x: 11.6, z: -4.0, r: 3.3 },
    { x: 14.6, z: -11.3, r: 3.1 },
  ];

  const pondNorm = (x, z) => ((x - POND.x) / POND.rx) ** 2 + ((z - POND.z) / POND.rz) ** 2;
  const inField = (x, z, pad = 0) =>
    x > fieldRect.x1 - pad && x < fieldRect.x2 + pad && z > fieldRect.z1 - pad && z < fieldRect.z2 + pad;
  const inAisle = (x, z, pad = 0) =>
    x > aisleRect.x1 - pad && x < aisleRect.x2 + pad && z > aisleRect.z1 - pad && z < aisleRect.z2 + pad;
  const pathDistance = (x, z) => {
    let d = Infinity;
    for (const path of [PATH_A, PATH_B]) {
      for (let i = 0; i < path.length - 1; i++) {
        d = Math.min(d, distToSegment(x, z, path[i][0], path[i][1], path[i + 1][0], path[i + 1][1]));
      }
    }
    return d;
  };
  const siteBlocked = (x, z, pad = 0) => siteCircles.some((c) => Math.hypot(x - c.x, z - c.z) < c.r + pad);
  const vegetationAllowed = (x, z, { pad = 0, pathPad = 0.25 } = {}) => {
    if (Math.hypot(x, z) > 22.5) return false;
    if (inField(x, z, pad) || inAisle(x, z, pad)) return false;
    if (pondNorm(x, z) < 0.92) return false;
    if (siteBlocked(x, z, pad)) return false;
    if (pathDistance(x, z) < pathPad) return false;
    return true;
  };

  // =======================================================================
  // Island body
  // =======================================================================
  const island = new THREE.Group();
  scene.add(island);

  const grassTop = add(island, new THREE.CylinderGeometry(25.2, 25.8, 0.85, 72), M('#84c861', { roughness: 1 }), 0, -0.425, 0, {
    cast: false,
  });
  grassTop.material = M('#84c861', { roughness: 1 });
  add(island, new THREE.CylinderGeometry(25.85, 23.4, 1.5, 56, 1, true), M('#a97853', { roughness: 1 }), 0, -1.6, 0, {
    cast: false,
  });
  // grassy rim lip
  add(island, new THREE.CylinderGeometry(25.85, 25.5, 0.28, 56, 1, true), M('#6eb253', { roughness: 1 }), 0, -1.0, 0, {
    cast: false,
  });
  // rocky underside
  const rockA = add(island, new THREE.ConeGeometry(23.3, 10.5, 13, 4), M('#a17d68', { flatShading: true, roughness: 1 }), 0, -7.55, 0, {
    rot: [Math.PI, 0.45, 0],
    cast: false,
  });
  rockA.receiveShadow = false;
  const rockB = add(island, new THREE.ConeGeometry(16.5, 7.2, 10, 3), M('#8b6a5a', { flatShading: true, roughness: 1 }), 4, -7.1, 2, {
    rot: [Math.PI, 0.2, 0],
    cast: false,
  });
  rockB.receiveShadow = false;
  const slabMat = M('#b58d6f', { flatShading: true, roughness: 1 });
  const slabMat2 = M('#977869', { flatShading: true, roughness: 1 });
  for (let i = 0; i < 14; i++) {
    const a = rand(0, TAU);
    const rr = rand(16, 23.5);
    const m = ico(island, rand(1.2, 2.3), i % 3 ? slabMat : slabMat2, Math.cos(a) * rr, rand(-4.2, -1.9), Math.sin(a) * rr, [1.2, rand(0.55, 0.9), 1.1], {
      detail: 0,
      rot: [rand(0, 3), rand(0, 3), rand(0, 3)],
      cast: false,
    });
    m.receiveShadow = false;
  }
  // hanging vines
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU + 0.3;
    const rr = 24.1;
    const len = rand(1.2, 3.0);
    cyl(island, 0.045, 0.075, len, M(i % 2 ? '#5e9e55' : '#73b465'), Math.cos(a) * rr, -1.2 - len / 2 + 0.5, Math.sin(a) * rr, {
      rot: [rand(-0.12, 0.12), 0, rand(-0.12, 0.12)],
      seg: 5,
      cast: false,
      receive: false,
    });
  }

  // =======================================================================
  // Soft grass colour patches
  // =======================================================================
  const patchGeos = [];
  const patchColors = ['#7fc15d', '#8dcb69', '#77bc58', '#96d273', '#82c45f'];
  for (let i = 0; i < 44; i++) {
    const a = rand(0, TAU);
    const rr = Math.sqrt(rng()) * 22.5;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    if (inField(x, z, 0.4) || inAisle(x, z, 0.2)) continue;
    if (pondNorm(x, z) < 1.05) continue;
    const s = rand(1.1, 3.2);
    const geo = colorize(new THREE.CircleGeometry(1, 11), patchColors[i % patchColors.length]);
    patchGeos.push(transformed(geo, trs(x, 0.011 + (i % 4) * 0.002, z, s * rand(0.85, 1.35), s, 1, -Math.PI / 2, 0, rand(0, TAU))));
  }
  const patchMesh = new THREE.Mesh(
    mergeGeometryList(patchGeos),
    new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 })
  );
  patchMesh.receiveShadow = true;
  patchMesh.castShadow = false;
  scene.add(patchMesh);

  // =======================================================================
  // Instanced grass tufts
  // =======================================================================
  const tufts = [];
  let guard = 0;
  while (tufts.length < 320 && guard++ < 2000) {
    const a = rand(0, TAU);
    const rr = Math.sqrt(rng()) * 22.2;
    const x = Math.cos(a) * rr;
    const z = Math.sin(a) * rr;
    if (!vegetationAllowed(x, z, { pad: 0.1, pathPad: 0.42 })) continue;
    const s = rand(0.65, 1.35);
    const greens = ['#6db456', '#7ec464', '#63a94f', '#90d177', '#75ba5d'];
    tufts.push({ x, y: 0.01, z, sx: s, sy: s * rand(0.8, 1.25), sz: s, ry: rand(0, TAU), color: greens[Math.floor(rng() * greens.length)] });
  }
  const tuftMesh = makeInstances(tuftGeometry(), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), tufts, { receive: true });
  scene.add(tuftMesh);

  // =======================================================================
  // Instanced wildflowers in clusters
  // =======================================================================
  const flowerTypes = [
    { petal: '#fffdf4', center: '#ffd24f' },
    { petal: '#ffb2c8', center: '#ffe27a' },
    { petal: '#ffd75e', center: '#f0a63b' },
    { petal: '#c4b1f4', center: '#fff0a8' },
    { petal: '#ff9d8e', center: '#ffe27a' },
  ];
  const flowerItems = flowerTypes.map(() => []);
  const clusters = [
    [-6.2, -4.0, 1.5, 9], [-13.6, 2.0, 2.4, 10], [-3.4, 8.7, 1.2, 7], [-5.5, -12.2, 2.2, 10],
    [-3.7, -7.6, 0.85, 6], [1.35, -7.6, 0.9, 6], [8.7, 1.2, 1.3, 7], [15.6, 5.2, 2.3, 10],
    [-4.2, 13.2, 2.4, 10], [10.3, 6.2, 1.2, 6], [-16.7, 10.6, 1.5, 7], [2.2, -5.6, 1.0, 5],
    [17.0, -5.5, 1.4, 7], [-1.0, 12.2, 1.7, 6],
  ];
  for (const [cx, cz, cr, count] of clusters) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU);
      const rr = Math.sqrt(rng()) * cr;
      const x = cx + Math.cos(a) * rr;
      const z = cz + Math.sin(a) * rr;
      if (!vegetationAllowed(x, z, { pad: 0.1, pathPad: 0.36 })) continue;
      if (pondNorm(x, z) < 0.98) continue;
      const type = Math.floor(rng() * flowerTypes.length);
      const s = rand(0.72, 1.25);
      flowerItems[type].push({ x, y: 0.015, z, sx: s, sy: s * rand(0.9, 1.15), sz: s, ry: rand(0, TAU) });
    }
  }
  const flowerMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 });
  flowerTypes.forEach((t, i) => {
    if (!flowerItems[i].length) return;
    const mesh = makeInstances(flowerGeometry(t.petal, t.center), flowerMat, flowerItems[i], { receive: false });
    scene.add(mesh);
  });

  // =======================================================================
  // Stepping-stone paths
  // =======================================================================
  const curveA = new THREE.CatmullRomCurve3(PATH_A.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.45);
  const curveB = new THREE.CatmullRomCurve3(PATH_B.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.45);
  const stoneItems = [];
  const stoneColors = ['#ead8b3', '#e2cca3', '#f0e1c2', '#d8c29b', '#e8deb9'];
  const placePathStones = (curve, spacing, width) => {
    const len = curve.getLength();
    const n = Math.floor(len / spacing);
    const pts = curve.getSpacedPoints(n);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const tangent = curve.getTangentAt(Math.min(1, i / n));
      const nx = -tangent.z;
      const nz = tangent.x;
      const side = (i % 2 ? 1 : -1) * width * rand(0.45, 0.85);
      const x = p.x + nx * side + rand(-0.08, 0.08);
      const z = p.z + nz * side + rand(-0.08, 0.08);
      const r = rand(0.25, 0.35);
      stoneItems.push({
        x, y: 0.028, z, sx: r * rand(0.9, 1.25), sy: rand(0.055, 0.075), sz: r, rx: 0, ry: rand(0, TAU), rz: 0,
        color: stoneColors[Math.floor(rng() * stoneColors.length)],
      });
    }
  };
  placePathStones(curveA, 0.55, 0.62);
  placePathStones(curveB, 0.56, 0.48);
  const stoneMesh = makeInstances(new THREE.CylinderGeometry(1, 0.96, 1, 8), new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.96 }), stoneItems, { receive: true });
  scene.add(stoneMesh);

  // =======================================================================
  // Pond
  // =======================================================================
  const pond = new THREE.Group();
  scene.add(pond);
  const flatCircle = new THREE.CircleGeometry(1, 56).rotateX(-Math.PI / 2);

  const bank = new THREE.Mesh(flatCircle, M('#ead7aa', { roughness: 1 }));
  bank.scale.set(POND.rx + 0.72, 1, POND.rz + 0.72);
  bank.position.set(POND.x, 0.02, POND.z);
  bank.receiveShadow = true;
  pond.add(bank);

  const bankEdge = new THREE.Mesh(flatCircle, M('#d9c18f', { roughness: 1 }));
  bankEdge.scale.set(POND.rx + 0.3, 1, POND.rz + 0.3);
  bankEdge.position.set(POND.x, 0.028, POND.z);
  bankEdge.receiveShadow = true;
  pond.add(bankEdge);

  const waterMat = new THREE.MeshPhongMaterial({ color: '#5fc6e7', specular: '#e9fbff', shininess: 120, transparent: true, opacity: 0.92 });
  const water = new THREE.Mesh(flatCircle, waterMat);
  water.scale.set(POND.rx, 1, POND.rz);
  water.position.set(POND.x, 0.052, POND.z);
  water.receiveShadow = true;
  pond.add(water);

  const deepWater = new THREE.Mesh(flatCircle, new THREE.MeshBasicMaterial({ color: '#3ea9d4', transparent: true, opacity: 0.34, depthWrite: false }));
  deepWater.scale.set(POND.rx * 0.68, 1, POND.rz * 0.66);
  deepWater.position.set(POND.x - 0.4, 0.056, POND.z + 0.2);
  pond.add(deepWater);

  // Soft sun glint on the water
  const glint = blobSprite(sparkleTexture(), '#f2fdff', 3.4, 0.32);
  glint.position.set(POND.x + 1.4, 0.09, POND.z - 0.5);
  glint.material.rotation = -0.6;
  glint.scale.set(4.8, 1.8, 1);
  pond.add(glint);

  // Animated ripples
  const ripples = [];
  const rippleGeos = [];
  for (let i = 0; i < 3; i++) {
    const geo = new THREE.RingGeometry(0.84, 0.875, 56).rotateX(-Math.PI / 2);
    const matR = new THREE.MeshBasicMaterial({ color: '#f0fcff', transparent: true, opacity: 0.25, depthWrite: false });
    const ring = new THREE.Mesh(geo, matR);
    ring.position.set(POND.x + (i - 1) * 0.6, 0.062 + i * 0.002, POND.z + (i % 2 ? 0.4 : -0.3));
    ring.scale.set(POND.rx * 0.8, 1, POND.rz * 0.8);
    pond.add(ring);
    ripples.push({ mesh: ring, phase: i * 2.1, rx: POND.rx * 0.8, rz: POND.rz * 0.8 });
  }

  // Lily pads
  const padGeo = new THREE.CircleGeometry(0.43, 14, 0.4, 5.3).rotateX(-Math.PI / 2);
  const padCoords = [[-1.5, 1.25], [-0.95, 1.75], [1.45, -0.65], [2.2, 0.25], [-2.65, -0.75], [0.2, 1.9], [-3.15, 0.95], [2.8, -1.2]];
  padCoords.forEach(([dx, dz], i) => {
    const pad = new THREE.Mesh(padGeo, M(i % 2 ? '#6fbd6e' : '#5eab62', { roughness: 0.9 }));
    pad.position.set(POND.x + dx, 0.074 + (i % 3) * 0.002, POND.z + dz);
    pad.rotation.y = rand(0, TAU);
    const s = rand(0.75, 1.15);
    pad.scale.set(s, 1, s);
    pad.receiveShadow = true;
    pond.add(pad);
  });

  // Lotus blossoms
  const addLotus = (dx, dz, scale = 1) => {
    const g = new THREE.Group();
    g.position.set(POND.x + dx, 0.085, POND.z + dz);
    g.scale.setScalar(scale);
    for (let ring = 0; ring < 2; ring++) {
      const count = ring === 0 ? 7 : 5;
      for (let i = 0; i < count; i++) {
        const outer = new THREE.Group();
        outer.rotation.y = (i / count) * TAU + ring * 0.35;
        const inner = new THREE.Group();
        inner.rotation.x = ring === 0 ? 0.72 : 0.38;
        sphere(inner, 0.5, M(ring === 0 ? '#ffb3cf' : '#ffd5e4'), 0, 0.17 + ring * 0.03, ring === 0 ? 0.05 : 0.0, [0.2, 0.38, 0.085], { cast: false });
        outer.add(inner);
        g.add(outer);
      }
    }
    sphere(g, 0.09, M('#ffd24f'), 0, 0.23, 0, [1, 0.8, 1], { cast: false });
    pond.add(g);
  };
  addLotus(-0.95, 1.75, 1.0);
  addLotus(1.45, -0.65, 0.88);

  // Little wooden dock
  const dockX = [-3.82, -4.26, -4.7, -5.14, -5.58, -6.02];
  const dockZ = 6.55;
  const dockWood = M('#c18a5b', { roughness: 0.9 });
  const dockWoodDark = M('#94643f', { roughness: 0.9 });
  dockX.forEach((x, i) => {
    rbox(pond, 0.4, 0.07, 0.95, 0.025, i % 2 ? dockWood : M('#b57f51', { roughness: 0.9 }), x, 0.32, dockZ);
  });
  rbox(pond, 2.9, 0.09, 0.1, 0.03, dockWoodDark, -4.95, 0.25, dockZ - 0.36);
  rbox(pond, 2.9, 0.09, 0.1, 0.03, dockWoodDark, -4.95, 0.25, dockZ + 0.36);
  for (const [px, pz] of [[-3.66, 6.08], [-3.66, 7.02], [-6.2, 6.08], [-6.2, 7.02]]) {
    cyl(pond, 0.07, 0.08, 0.95, dockWoodDark, px, 0.24, pz, { seg: 8 });
    cyl(pond, 0.095, 0.095, 0.05, M('#e8c48d'), px, 0.735, pz, { seg: 8 });
  }
  // dock lantern
  cyl(pond, 0.04, 0.05, 1.35, dockWoodDark, -6.28, 0.33 + 0.675, 6.12, { seg: 7 });
  rbox(pond, 0.24, 0.28, 0.24, 0.06, M('#44525c'), -6.28, 1.68, 6.16);
  rbox(pond, 0.16, 0.2, 0.16, 0.04, M('#ffd27a', { emissive: '#ffc24f', emissiveIntensity: 1.6 }), -6.28, 1.68, 6.16, { cast: false });
  add(pond, new THREE.ConeGeometry(0.21, 0.14, 4), M('#3d4a53'), -6.28, 1.89, 6.16, { rot: [0, Math.PI / 4, 0], cast: false });
  const dockGlow = blobSprite(glowTexture(), '#ffd07a', 1.4, 0.6);
  dockGlow.position.set(-6.28, 1.7, 6.2);
  pond.add(dockGlow);

  // Rocks around the bank
  const bankRockMats = [M('#c5bba9', { flatShading: true }), M('#b1a898', { flatShading: true }), M('#d3c7b3', { flatShading: true }), M('#a69f92', { flatShading: true })];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * TAU + rand(-0.08, 0.08);
    const k = rand(1.01, 1.1);
    const x = POND.x + Math.cos(a) * (POND.rx + 0.2) * k;
    const z = POND.z + Math.sin(a) * (POND.rz + 0.2) * k;
    if (x > -5.0 && x < -3.2 && z > 5.7 && z < 7.4) continue;
    const s = rand(0.6, 1.15);
    ico(pond, 0.55, bankRockMats[i % bankRockMats.length], x, 0.12 + s * 0.06, z, [s, s * 0.62, s * 0.86], {
      detail: 0,
      rot: [rand(0, 3), rand(0, 3), rand(0, 3)],
    });
  }

  // Cattails & reeds
  const reedCoords = [[-4.85, 1.75], [-2.8, 3.2], [2.35, 3.15], [4.55, 1.3], [3.85, -2.05], [-4.2, -2.35], [-0.2, 3.75]];
  reedCoords.forEach(([dx, dz]) => {
    const bx = POND.x + dx;
    const bz = POND.z + dz;
    const n = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < n; i++) {
      const ox = bx + rand(-0.3, 0.3);
      const oz = bz + rand(-0.24, 0.24);
      const h = rand(0.75, 1.35);
      const tilt = rand(-0.12, 0.12);
      cyl(pond, 0.022, 0.035, h, M(i % 2 ? '#6ba65c' : '#7bb768'), ox, 0.05 + h / 2, oz, { rot: [tilt, 0, rand(-0.12, 0.12)], seg: 5, cast: false });
      if (i % 3 === 0) {
        add(pond, new THREE.CapsuleGeometry(0.055, 0.22, 4, 7), M('#7d5639'), ox + tilt * 0.2, 0.05 + h + 0.05, oz, { seg: 6, cast: false });
      }
    }
  });

  // =======================================================================
  // Trees, bushes, rocks, mushrooms
  // =======================================================================
  const treeCanopyGeo = new THREE.SphereGeometry(1, 10, 8);
  const trunkMat = M('#8f6242', { roughness: 0.95 });
  const trunkDark = M('#76503a', { roughness: 0.95 });

  function addTree(x, z, scale, kind = 'green', opts = {}) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    g.rotation.y = opts.rot ?? rand(0, TAU);
    cyl(g, 0.27, 0.44, 3.1, trunkMat, 0, 1.55, 0, { seg: 9 });
    cyl(g, 0.36, 0.62, 0.7, trunkDark, 0, 0.35, 0, { seg: 9 });
    if (kind === 'blossom') {
      // a couple of graceful branches
      cyl(g, 0.13, 0.22, 2.1, trunkMat, 0.68, 3.3, 0.05, { seg: 8, rot: [0, 0, -0.72] });
      cyl(g, 0.12, 0.2, 1.8, trunkMat, -0.55, 3.15, -0.1, { seg: 8, rot: [0.1, 0, 0.66] });
    }
    const palettes = {
      green: ['#4b9957', '#5aaa61', '#70bd6c', '#86ce78', '#5ea763'],
      blossom: ['#ffacc9', '#ffbfd6', '#ffd3e2', '#ff9fc1', '#ffdce9'],
      lime: ['#5ca759', '#6fb863', '#89cb72', '#a3d984', '#7cc069'],
    };
    const pal = palettes[kind === 'blossom' ? 'blossom' : opts.lime ? 'lime' : 'green'];
    const blobs = [
      [0, 4.1, 0, 1.58], [1.12, 3.72, 0.3, 1.18], [-1.1, 3.82, 0.12, 1.24],
      [0.25, 5.02, 0.02, 1.22], [-0.4, 3.85, 1.1, 1.14], [0.15, 3.86, -1.02, 1.2],
      [-0.55, 4.7, -0.55, 1.05], [0.65, 4.62, 0.68, 1.0],
    ];
    blobs.forEach(([bx, by, bz, br], i) => {
      add(g, treeCanopyGeo, M(pal[i % pal.length], { roughness: 1 }), bx, by, bz, {
        scale: [br, br * 0.86, br],
        rot: [0, rand(0, TAU), 0],
      });
    });
    // Light kiss on top
    add(g, treeCanopyGeo, M(pal[3], { roughness: 1, emissive: pal[3], emissiveIntensity: 0.08 }), 0.3, 5.32, 0.35, {
      scale: [0.62, 0.5, 0.62],
    });
    if (opts.lanterns) {
      for (const [lx, ly, lz] of opts.lanterns) {
        cyl(g, 0.012, 0.012, 0.7, trunkDark, lx, ly + 0.35, lz, { seg: 4, cast: false });
        sphere(g, 0.16, M('#ffd478', { emissive: '#ffbb45', emissiveIntensity: 2.0 }), lx, ly, lz, [1, 1.15, 1], { cast: false });
        const gl = blobSprite(glowTexture(), '#ffd27a', 1.25, 0.55);
        gl.position.set(lx, ly, lz);
        g.add(gl);
      }
    }
    scene.add(g);
    colliders.push({ x, z, r: 0.55 * scale + 0.25 });
    return g;
  }

  // Cherry blossom hero tree
  addTree(BLOSSOM_TREE.x, BLOSSOM_TREE.z, 1.3, 'blossom', {
    rot: 0.4,
    lanterns: [[-1.15, 3.0, 0.6], [1.25, 3.15, -0.35]],
  });
  // A smaller blossom tree behind the wedding garden and one on the west meadow
  addTree(5.3, -11.1, 0.9, 'blossom', { rot: 2.0 });
  addTree(-17.6, 11.4, 0.86, 'blossom', { rot: 1.1 });

  const greenTrees = [
    [-17.2, -8.0, 1.12], [-12.3, -14.6, 1.02], [-5.6, -16.6, 0.98], [4.9, -16.0, 1.0],
    [12.5, -16.4, 0.95], [18.6, -7.6, 1.05], [19.2, 2.1, 1.0], [18.1, 10.2, 1.02],
    [12.6, 14.8, 0.95], [5.0, 18.0, 0.92], [-2.2, 18.9, 0.98], [-9.6, 17.0, 1.0],
    [-15.9, 13.7, 1.02], [-19.4, 6.4, 0.95], [-19.3, -2.2, 1.0],
  ];
  greenTrees.forEach(([x, z, s], i) => addTree(x, z, s, i % 4 === 0 ? 'lime' : 'green'));

  function addBush(x, z, scale = 1, flowers = []) {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    const cols = ['#5ca55d', '#6eb565', '#7dc46f', '#529a59'];
    const blobs = [[0, 0.45, 0, 0.78, 0.62, 0.74], [0.55, 0.36, 0.1, 0.58, 0.5, 0.56], [-0.55, 0.37, 0.08, 0.6, 0.52, 0.58], [0.1, 0.42, 0.42, 0.55, 0.48, 0.48]];
    blobs.forEach(([bx, by, bz, sx, sy, sz], i) => {
      add(g, treeCanopyGeo, M(cols[i % cols.length], { roughness: 1 }), bx, by, bz, { scale: [sx, sy, sz], rot: [0, rand(0, TAU), 0] });
    });
    flowers.forEach(([fx, fy, fz, c], i) => {
      sphere(g, 0.085, M(c), fx, fy, fz, [1, 1, 1], { cast: false });
      sphere(g, 0.045, M('#ffd24f'), fx, fy + 0.01, fz + 0.065, [1, 1, 0.5], { cast: false });
      if (i % 2 === 0) sphere(g, 0.06, M(c), fx * 0.5 + 0.2, fy - 0.08 + (i % 3) * 0.05, fz - 0.22, [1, 1, 1], { cast: false });
    });
    scene.add(g);
    colliders.push({ x, z, r: 0.62 * scale });
    return g;
  }
  addBush(-6.35, -5.55, 0.92, [[-0.2, 0.86, 0.35, '#ffb2c8'], [0.3, 0.78, 0.42, '#fff5e3']]);
  addBush(-12.6, -4.4, 0.95, [[0.1, 0.82, 0.4, '#ffd75e'], [-0.35, 0.78, 0.15, '#ffb2c8']]);
  addBush(-4.75, 1.55, 0.8, [[0.15, 0.76, 0.3, '#fff5e3'], [-0.2, 0.72, 0.24, '#ffb2c8']]);
  addBush(10.9, 5.7, 0.85, [[0.1, 0.78, 0.3, '#ffd75e'], [0.4, 0.65, 0.1, '#fff5e3']]);
  addBush(-3.15, -10.75, 0.88, [[-0.2, 0.8, 0.2, '#ffb2c8'], [0.25, 0.7, 0.35, '#fff5e3']]);
  addBush(1.1, -10.95, 0.9, [[0.1, 0.8, 0.36, '#ffd75e'], [-0.3, 0.72, 0.2, '#ffb2c8']]);
  addBush(13.3, -0.2, 0.8, [[0.2, 0.75, 0.25, '#ffb2c8'], [-0.15, 0.7, 0.35, '#fff5e3']]);
  addBush(-13.7, 3.75, 0.88, [[0.1, 0.82, 0.3, '#fff5e3'], [-0.3, 0.72, 0.2, '#ffd75e']]);
  addBush(16.6, 7.8, 0.9, [[0.1, 0.78, 0.3, '#c4b1f4'], [0.35, 0.65, 0.1, '#fff5e3']]);
  addBush(-5.6, 12.4, 0.86, [[-0.15, 0.78, 0.3, '#ffb2c8'], [0.2, 0.7, 0.32, '#ffd75e']]);

  // Rocks & pebbles
  const rockMats = [M('#bbb4a6', { flatShading: true }), M('#a7a195', { flatShading: true }), M('#cfc7b8', { flatShading: true })];
  const rockSpots = [[-6.8, 1.8, 0.55], [-5.2, 0.4, 0.38], [2.0, 11.4, 0.6], [6.9, 11.9, 0.42], [16.4, -1.2, 0.55], [-16.8, 8.2, 0.5], [-13.2, 14.7, 0.55], [9.7, -8.4, 0.45], [3.2, -13.0, 0.5], [-8.4, -12.5, 0.55]];
  rockSpots.forEach(([x, z, s], i) => {
    ico(scene, 0.55, rockMats[i % 3], x, s * 0.3, z, [s, s * 0.62, s * 0.9], { detail: 0, rot: [rand(0, 3), rand(0, 3), rand(0, 3)] });
  });

  // Mushrooms
  function addMushroom(x, z, s = 1, capColor = '#f0645c') {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(s);
    g.rotation.y = rand(0, TAU);
    cyl(g, 0.08, 0.11, 0.3, M('#fff1dc', { roughness: 1 }), 0, 0.15, 0, { seg: 8 });
    const cap = add(g, new THREE.SphereGeometry(0.27, 14, 8, 0, TAU, 0, Math.PI / 2), M(capColor, { roughness: 0.75 }), 0, 0.28, 0, { scale: [1, 0.72, 1] });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU + 0.2;
      sphere(g, 0.045, M('#fff8ec'), Math.cos(a) * 0.16, 0.39 + (i % 2) * 0.05, Math.sin(a) * 0.16, [1, 0.5, 1], { cast: false });
    }
    sphere(g, 0.04, M('#fff8ec'), 0, 0.46, 0, [1, 0.5, 1], { cast: false });
    scene.add(g);
  }
  // little mushroom families
  for (const [x, z] of [[-16.4, -5.4], [-16.0, -4.6], [11.6, 11.6], [12.2, 11.2], [-11.0, -12.3], [-10.6, -11.9], [16.0, -3.2]]) {
    addMushroom(x + rand(-0.2, 0.2), z + rand(-0.2, 0.2), rand(0.65, 1.05), rng() > 0.3 ? '#f0645c' : '#e78a52');
  }

  // =======================================================================
  // Butterflies
  // =======================================================================
  const butterflies = [];
  const bfSpecs = [
    { cx: -2.2, cz: 4.3, rx: 1.9, rz: 1.5, speed: 0.42, color: '#ffd45e' },
    { cx: -11.4, cz: 3.0, rx: 1.8, rz: 1.3, speed: -0.36, color: '#ff9fb8' },
    { cx: 7.3, cz: 8.1, rx: 2.2, rz: 1.6, speed: 0.38, color: '#c7b4ff' },
    { cx: 2.8, cz: -6.2, rx: 2.0, rz: 1.7, speed: -0.33, color: '#ffb36e' },
    { cx: -15.2, cz: 10.2, rx: 1.6, rz: 1.4, speed: 0.4, color: '#a9e3ff' },
  ];
  const bfWingGeo = new THREE.SphereGeometry(0.5, 7, 4);
  bfSpecs.forEach((spec, idx) => {
    const g = new THREE.Group();
    const wingMat = new THREE.MeshStandardMaterial({ color: spec.color, roughness: 0.8, emissive: spec.color, emissiveIntensity: 0.25, side: THREE.DoubleSide });
    const wingL = new THREE.Group();
    const wingR = new THREE.Group();
    const wl = new THREE.Mesh(bfWingGeo, wingMat);
    wl.scale.set(0.3, 0.045, 0.24);
    wl.position.x = 0.14;
    wingL.add(wl);
    const wr = new THREE.Mesh(bfWingGeo, wingMat);
    wr.scale.set(0.3, 0.045, 0.24);
    wr.position.x = -0.14;
    wingR.add(wr);
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.14, 3, 6), M('#5d4435'));
    body.rotation.x = Math.PI / 2;
    g.add(wingL, wingR, body);
    g.position.set(spec.cx, 0.9, spec.cz);
    g.scale.setScalar(1.25);
    scene.add(g);
    butterflies.push({ group: g, wingL, wingR, ...spec, phase: idx * 1.7 });
  });

  // =======================================================================
  // Ambient animation
  // =======================================================================
  function update(t) {
    for (const r of ripples) {
      const k = 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(t * 0.8 + r.phase));
      r.mesh.scale.set(r.rx * k, 1, r.rz * k);
      r.mesh.material.opacity = 0.08 + 0.2 * (1 - Math.abs(Math.sin(t * 0.8 + r.phase)));
    }
    water.material.opacity = 0.9 + Math.sin(t * 0.7) * 0.025;
    glint.material.opacity = 0.24 + Math.sin(t * 1.3) * 0.07;
    for (const b of butterflies) {
      const a = t * b.speed + b.phase;
      b.group.position.set(b.cx + Math.cos(a) * b.rx, 0.85 + Math.sin(t * 1.9 + b.phase) * 0.28, b.cz + Math.sin(a * 0.9 + b.phase) * b.rz);
      b.group.rotation.y = -a + Math.PI / 2;
      const flap = Math.sin(t * 16 + b.phase) * 0.65;
      b.wingL.rotation.z = -0.15 - flap;
      b.wingR.rotation.z = 0.15 + flap;
    }
  }

  return {
    colliders,
    pond: POND,
    petalEmitter: new THREE.Vector3(BLOSSOM_TREE.x + 0.6, 4.5, BLOSSOM_TREE.z + 0.4),
    update,
  };
}

function mergeGeometryList(geos) {
  // Local import kept lazy to avoid a second top-level import in some bundlers.
  return mergeGeometriesCompat(geos);
}

import { mergeGeometries as mergeGeometriesCompat } from 'three/addons/utils/BufferGeometryUtils.js';
