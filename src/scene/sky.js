import * as THREE from 'three';
import { M, sphere, cone, cyl, ico } from '../models.js';
import { glowTexture } from '../textures.js';
import { mulberry32 } from './common.js';

export function buildSky(scene) {
  const rng = mulberry32(771);

  // --- Gradient sky dome -------------------------------------------------
  const sunDir = new THREE.Vector3(0.52, 0.42, 0.34).normalize();
  const skyMaterial = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      topColor: { value: new THREE.Color('#4aa9e6') },
      midColor: { value: new THREE.Color('#93d5f4') },
      horizonColor: { value: new THREE.Color('#ffedd0') },
      sunColor: { value: new THREE.Color('#fff2c8') },
      sunDir: { value: sunDir },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor;
      uniform vec3 midColor;
      uniform vec3 horizonColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = d.y;
        vec3 col = mix(horizonColor, midColor, smoothstep(-0.02, 0.28, h));
        col = mix(col, topColor, smoothstep(0.18, 0.8, h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 520.0) * 1.7;
        col += sunColor * pow(sd, 26.0) * 0.2;
        col += vec3(1.0, 0.8, 0.58) * (1.0 - smoothstep(0.0, 0.15, abs(h))) * 0.07;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(180, 40, 24), skyMaterial);
  sky.renderOrder = -10;
  sky.frustumCulled = false;
  scene.add(sky);

  // Soft sun glow sprite
  const sunGlow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      color: '#fff0c2',
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    })
  );
  sunGlow.position.copy(sunDir).multiplyScalar(110);
  sunGlow.scale.setScalar(34);
  scene.add(sunGlow);

  // --- Lights ------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0xfff6e2, 0x668358, 1.45);
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(0xfff1d4, 2.65);
  sun.position.set(17, 26, 14);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -25;
  sun.shadow.camera.right = 25;
  sun.shadow.camera.top = 25;
  sun.shadow.camera.bottom = -25;
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 72;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.035;
  sun.target.position.set(-1, 0, -1);
  scene.add(sun);
  scene.add(sun.target);

  const fill = new THREE.DirectionalLight(0xa7d4ff, 0.55);
  fill.position.set(-15, 10, -13);
  scene.add(fill);

  scene.fog = new THREE.Fog('#d6edf4', 58, 130);

  // --- Puffy clouds ------------------------------------------------------
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 1,
    emissive: '#fff4e6',
    emissiveIntensity: 0.32,
    fog: false,
  });
  const puffGeo = new THREE.SphereGeometry(1, 10, 7);
  const cloudSpecs = [
    [-34, 21, -32, 2.5],
    [15, 25, -40, 3.1],
    [42, 17, -12, 2.1],
    [-46, 14, 4, 2.2],
    [34, 20, 22, 2.5],
    [-16, 27, 24, 1.9],
    [4, 15, -50, 2.6],
    [-28, 12, -14, 1.4],
    [52, 24, 8, 1.8],
  ];
  cloudSpecs.forEach(([x, y, z, s], i) => {
    const g = new THREE.Group();
    const puffs = 5 + Math.floor(rng() * 3);
    for (let p = 0; p < puffs; p++) {
      const m = new THREE.Mesh(puffGeo, cloudMat);
      const px = (p - (puffs - 1) / 2) * 1.25 + (rng() - 0.5) * 0.5;
      const py = (p === Math.floor(puffs / 2) ? 0.5 : rng() * 0.52) + 0.1;
      const pz = (rng() - 0.5) * 1.3;
      const ps = (p === Math.floor(puffs / 2) ? 1.35 : 0.8 + rng() * 0.45);
      m.position.set(px, py, pz);
      m.scale.set(ps * 1.25, ps * 0.78, ps);
      g.add(m);
    }
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    g.rotation.y = rng() * 0.8;
    g.userData = { baseX: x, baseY: y, speed: 0.35 + rng() * 0.45, phase: rng() * 6 };
    scene.add(g);
    clouds.push(g);
  });

  // --- Distant floating islets ------------------------------------------
  const islands = [];
  const isleSpecs = [
    [-38, 13, -28, 2.2, 'blossom'],
    [33, 18, -36, 2.5, 'green'],
    [43, 8, 14, 1.6, 'green'],
    [-40, 17, 21, 1.9, 'blossom'],
    [7, 16, -46, 1.4, 'green'],
  ];
  const rockMat = M('#a98164', { flatShading: true, roughness: 1 });
  const isleGrassMat = M('#8acb68', { roughness: 1 });
  const trunkMat = M('#8d6041');
  const leafMats = [M('#5cab63', { flatShading: true }), M('#75bf6f', { flatShading: true }), M('#ffb5cf', { flatShading: true }), M('#ffd0e0', { flatShading: true })];
  isleSpecs.forEach(([x, y, z, s, kind], idx) => {
    const g = new THREE.Group();
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.35, 0.34, 9), isleGrassMat);
    top.position.y = 0;
    g.add(top);
    const rock = new THREE.Mesh(new THREE.ConeGeometry(1.45, 2.9, 8), rockMat);
    rock.rotation.x = Math.PI;
    rock.position.y = -1.6;
    g.add(rock);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.2, 1.5, 7), trunkMat);
    tr.position.set(0.15, 0.85, 0.05);
    g.add(tr);
    const mats = kind === 'blossom' ? [leafMats[2], leafMats[3]] : [leafMats[0], leafMats[1]];
    for (let i = 0; i < 4; i++) {
      const blob = new THREE.Mesh(new THREE.SphereGeometry(0.78, 9, 7), mats[i % 2]);
      blob.position.set(0.15 + Math.cos(i * 1.8) * 0.6, 1.75 + (i % 2) * 0.42, Math.sin(i * 1.8) * 0.55);
      blob.scale.set(1, 0.82, 1);
      g.add(blob);
    }
    // tiny waterfall stream in the middle
    if (idx % 2 === 0) {
      const fall = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 3.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: '#d7f2ff', transparent: true, opacity: 0.65, depthWrite: false }));
      fall.position.set(-1.0, -1.6, 0.6);
      g.add(fall);
    }
    g.position.set(x, y, z);
    g.scale.setScalar(s);
    g.userData = { baseY: y, phase: rng() * 6 };
    scene.add(g);
    islands.push(g);
  });

  return {
    sunDir,
    hemi,
    sun,
    fill,
    clouds,
    islands,
    update(t, dt) {
      for (const c of clouds) {
        c.position.x += c.userData.speed * dt;
        if (c.position.x > 62) c.position.x = -62;
        c.position.y = c.userData.baseY + Math.sin(t * 0.25 + c.userData.phase) * 0.45;
      }
      for (const isle of islands) {
        isle.position.y = isle.userData.baseY + Math.sin(t * 0.45 + isle.userData.phase) * 0.7;
        isle.rotation.y += dt * 0.035;
      }
    },
  };
}
