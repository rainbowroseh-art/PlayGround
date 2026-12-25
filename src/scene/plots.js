import * as THREE from 'three';
import { M, mat, add, rboxGeo, sphere } from '../models.js';
import { FIELD } from '../data.js';
import { mulberry32, TAU } from './common.js';

export function buildPlots(scene) {
  const plots = [];
  const hitMeshes = [];
  const wildPadGeo = rboxGeo(1.1, 0.12, 1.1, 0.055);
  const soilPadGeo = rboxGeo(1.1, 0.14, 1.1, 0.07);
  const ridgeGeo = rboxGeo(0.94, 0.065, 0.17, 0.06);
  const bladeGeo = new THREE.SphereGeometry(0.5, 7, 5);
  const pebbleGeo = new THREE.DodecahedronGeometry(1, 0);
  const hitGeo = new THREE.BoxGeometry(1.12, 1.35, 1.12);
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
  const ringGeo = new THREE.RingGeometry(0.63, 0.77, 44);

  for (let row = 0; row < FIELD.rows; row++) {
    for (let col = 0; col < FIELD.cols; col++) {
      const index = row * FIELD.cols + col;
      const x = FIELD.x0 + col * FIELD.gap;
      const z = FIELD.z0 + row * FIELD.gap;
      const localRng = mulberry32(1000 + index * 37);
      const rand = (a, b) => a + (b - a) * localRng();
      const g = new THREE.Group();
      g.position.set(x, 0, z);

      // --- Wild patch -----------------------------------------------------
      const wild = new THREE.Group();
      g.add(wild);
      add(wild, wildPadGeo, M('#7ec260', { roughness: 1 }), 0, 0.07, 0);
      // grassy edge tufts
      const greens = ['#62ad58', '#78bf63', '#58a351', '#8cce72'];
      const clumpCount = 4;
      for (let i = 0; i < clumpCount; i++) {
        const a = (i / clumpCount) * TAU + rand(0, 0.7);
        const rr = rand(0.16, 0.34);
        const cx = Math.cos(a) * rr;
        const cz = Math.sin(a) * rr;
        const h = rand(0.24, 0.38);
        add(wild, bladeGeo, M(greens[i % greens.length]), cx - 0.07, 0.1 + h * 0.45, cz, { scale: [0.13, h, 0.085], rot: [0.1, 0, 0.45] });
        add(wild, bladeGeo, M(greens[(i + 1) % greens.length]), cx + 0.07, 0.1 + h * 0.45, cz, { scale: [0.13, h, 0.085], rot: [-0.1, 0, -0.48] });
        add(wild, bladeGeo, M(greens[(i + 2) % greens.length]), cx, 0.1 + h * 0.55, cz + 0.03, { scale: [0.14, h * 1.15, 0.085], rot: [0.1, 0.8, 0.05] });
      }
      // one cheerful little wildflower on most wild patches
      if (index % 3 !== 1) {
        const fx = rand(-0.32, 0.32);
        const fz = rand(-0.32, 0.32);
        const col = ['#fff8ec', '#ffd45e', '#ffb1c8', '#d7c6ff'][index % 4];
        for (let k = 0; k < 5; k++) {
          const a = (k / 5) * TAU;
          sphere(wild, 0.062, M(col), fx + Math.cos(a) * 0.07, 0.22, fz + Math.sin(a) * 0.07, [1, 0.55, 1], { cast: false });
        }
        sphere(wild, 0.05, M('#ffd24f'), fx, 0.24, fz, [1, 0.7, 1], { cast: false });
        add(wild, bladeGeo, M('#66b15b'), fx, 0.17, fz, { scale: [0.05, 0.22, 0.05], cast: false });
      }
      // a couple of pebbles
      for (let i = 0; i < 2; i++) {
        add(wild, pebbleGeo, M(i ? '#cfc6b5' : '#b9b1a2', { flatShading: true }), rand(-0.35, 0.35), 0.15, rand(-0.35, 0.35), {
          scale: [0.09, 0.06, 0.08],
          rot: [rand(0, 2), rand(0, 2), 0],
          cast: false,
        });
      }

      // --- Tilled soil ----------------------------------------------------
      const soil = new THREE.Group();
      soil.visible = false;
      g.add(soil);
      const soilMat = mat('#9d6b49', { roughness: 1 });
      const ridgeMat = mat('#8e5e3f', { roughness: 1 });
      add(soil, soilPadGeo, soilMat, 0, 0.075, 0);
      for (const rz of [-0.31, 0, 0.31]) {
        add(soil, ridgeGeo, ridgeMat, 0, 0.15, rz);
      }
      // tiny corner pebbles
      for (let i = 0; i < 3; i++) {
        add(soil, pebbleGeo, M('#c1aa8f', { flatShading: true }), [-0.48, 0.46, 0.42][i], 0.15, [0.45, -0.46, -0.34][i], {
          scale: [0.05, 0.035, 0.05],
          cast: false,
        });
      }

      // --- Highlight ring -------------------------------------------------
      const highlight = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({ color: '#fff7d9', transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide })
      );
      highlight.rotation.x = -Math.PI / 2;
      highlight.position.y = 0.205;
      highlight.visible = false;
      highlight.renderOrder = 3;
      g.add(highlight);

      // --- Crop slot & hit box --------------------------------------------
      const cropSlot = new THREE.Group();
      cropSlot.position.y = 0.175;
      g.add(cropSlot);

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 0.65;
      hit.castShadow = false;
      hit.receiveShadow = false;
      hit.userData.plotIndex = index;
      g.add(hit);
      hitMeshes.push(hit);

      scene.add(g);
      plots.push({
        index,
        row,
        col,
        x,
        z,
        group: g,
        wild,
        soil,
        soilMat,
        ridgeMat,
        highlight,
        cropSlot,
        hit,
        cropModel: null,
        targetPulse: 0,
      });
    }
  }

  return { plots, hitMeshes };
}
