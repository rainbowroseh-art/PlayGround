import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const Y_AXIS = new THREE.Vector3(0, 1, 0);

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function localToWorld(group, x, y, z) {
  group.updateMatrixWorld(true);
  return group.localToWorld(new THREE.Vector3(x, y, z));
}

export function colorize(geometry, color) {
  const c = new THREE.Color(color);
  const count = geometry.attributes.position.count;
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = c.r;
    arr[i * 3 + 1] = c.g;
    arr[i * 3 + 2] = c.b;
  }
  geometry.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return geometry;
}

export function trs(px, py, pz, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz));
  m.compose(new THREE.Vector3(px, py, pz), q, new THREE.Vector3(sx, sy, sz));
  return m;
}

export function transformed(geometry, matrix) {
  const g = geometry.clone();
  g.applyMatrix4(matrix);
  return g;
}

export function blobSprite(texture, color, scale, opacity = 1) {
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      color,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  sprite.scale.setScalar(scale);
  return sprite;
}

/** A chunky, low-poly flower built from merged, vertex-colored pieces. */
export function flowerGeometry(petalColor, centerColor = '#ffd24f', stemColor = '#5aa457') {
  const geos = [];
  let g = new THREE.CylinderGeometry(0.02, 0.028, 0.28, 5);
  g.translate(0, 0.14, 0);
  geos.push(colorize(g, stemColor));
  // two little leaves
  for (const side of [-1, 1]) {
    g = new THREE.SphereGeometry(0.5, 5, 3);
    geos.push(colorize(transformed(g, trs(side * 0.07, 0.13, 0.0, 0.18, 0.045, 0.1, 0, 0, side * 0.5)), stemColor));
  }
  // petals lie mostly flat so the flower reads well from a high camera
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    g = new THREE.SphereGeometry(0.5, 6, 4);
    geos.push(
      colorize(
        transformed(g, trs(Math.cos(a) * 0.115, 0.3, Math.sin(a) * 0.115, 0.21, 0.055, 0.13, 0, -a, 0)),
        petalColor
      )
    );
  }
  g = new THREE.SphereGeometry(0.5, 6, 4);
  geos.push(colorize(transformed(g, trs(0, 0.325, 0, 0.1, 0.08, 0.1)), centerColor));
  return mergeGeometries(geos, false);
}

/** Three-blade grass tuft for instancing. */
export function tuftGeometry() {
  const geos = [];
  const blades = [
    [0, 0, 0.3, 0.3, 0.05, 0],
    [0.06, 0.02, 0.24, 0.25, -0.28, 0.35],
    [-0.06, -0.01, 0.22, 0.24, 0.32, -0.5],
  ];
  for (const [x, z, h, r, rz, ry] of blades) {
    const g = new THREE.ConeGeometry(r * 0.55, h, 4);
    g.translate(0, h / 2, 0);
    geos.push(transformed(g, trs(x, 0, z, 1, 1, 0.75, 0, ry, rz)));
  }
  return mergeGeometries(geos, false);
}

/** Create an InstancedMesh from a list of {x,y,z,sx,sy,sz,rx,ry,rz,color}. */
export function makeInstances(geometry, material, items, opts = {}) {
  const mesh = new THREE.InstancedMesh(geometry, material, items.length);
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  items.forEach((it, i) => {
    dummy.position.set(it.x || 0, it.y || 0, it.z || 0);
    dummy.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0);
    const s = it.s ?? 1;
    dummy.scale.set(it.sx ?? s, it.sy ?? s, it.sz ?? s);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (it.color) mesh.setColorAt(i, color.set(it.color));
  });
  mesh.instanceMatrix.needsUpdate = true;
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  mesh.castShadow = opts.cast ?? false;
  mesh.receiveShadow = opts.receive ?? true;
  mesh.frustumCulled = false;
  mesh.matrixAutoUpdate = false;
  return mesh;
}

/** Distance from a point to a line segment, in 2D. */
export function distToSegment(px, pz, x1, z1, x2, z2) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len2 = dx * dx + dz * dz || 1;
  let t = ((px - x1) * dx + (pz - z1) * dz) / len2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + dx * t), pz - (z1 + dz * t));
}
