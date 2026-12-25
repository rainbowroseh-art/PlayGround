// ===========================================================================
// Clover & Kin — main game module
// A cozy 3D farming + pet-family game built with Three.js.
// ===========================================================================
import '@fontsource/fredoka/500.css';
import '@fontsource/fredoka/600.css';
import '@fontsource/fredoka/700.css';
import '@fontsource/nunito/600.css';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/800.css';
import './style.css';

import * as THREE from 'three';
import {
  SAVE_KEY,
  SAVE_VERSION,
  CROP_ORDER,
  CROPS,
  STAGE_TIME,
  TREAT_PRICE,
  WEDDING_COST,
  MAX_HEARTS,
  HEART_VALUE,
  PET_FRIENDSHIP,
  TREAT_FRIENDSHIP,
  PET_COOLDOWN,
  MAX_CHILDREN,
  PLAYER_SPEED,
  TOOLS,
  SPECIES,
  PET_ROSTER,
  BABY_NAMES,
  FIELD,
  QUESTS,
  QUICK_HELP,
} from './data.js';
import {
  createPlayer,
  setPlayerTool,
  posePlayer,
  createAnimal,
  addWeddingDaisy,
  removeWeddingDaisy,
  createCropModel,
} from './models.js';
import { Sound } from './audio.js';
import { heartTexture, sparkleTexture, petalTexture } from './textures.js';
import { buildSky } from './scene/sky.js';
import { buildIsland, POND } from './scene/island.js';
import { buildCottage } from './scene/cottage.js';
import { buildMarket } from './scene/market.js';
import { buildArch } from './scene/arch.js';
import { buildPlots } from './scene/plots.js';
import { buildProps } from './scene/props.js';

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
const $ = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const TAU = Math.PI * 2;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const icon = (id, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#${id}"></use></svg>`;
const avatarSvg = (speciesId, cls = 'avatar-svg') =>
  `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true"><use href="#${SPECIES[speciesId].avatar}"></use></svg>`;

function lerpAngle(a, b, t) {
  let d = (b - a) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return a + d * t;
}

function mixHex(a, b, t) {
  const ca = new THREE.Color(a || '#ffffff');
  const cb = new THREE.Color(b || '#ffffff');
  ca.lerp(cb, t);
  return '#' + ca.getHexString();
}

// ---------------------------------------------------------------------------
// Constants derived from game data
// ---------------------------------------------------------------------------
const PLOT_COUNT = FIELD.cols * FIELD.rows;
const TOTAL_QUESTS = QUESTS.length;
const BUBBLE_LINES = ['Giggle!', 'Ba-ba!', 'Up, up!', 'Hehe!', 'So sleepy...', 'Hiii!'];

// ---------------------------------------------------------------------------
// Persistent state
// ---------------------------------------------------------------------------
function makePlotState() {
  return { state: 'wild', crop: null, stage: 0, growth: 0, watered: false };
}

function defaultState() {
  return {
    version: SAVE_VERSION,
    day: 1,
    coins: 60,
    selectedTool: 'hoe',
    selectedSeed: 'carrot',
    seeds: { carrot: 4, strawberry: 0, sunflower: 0, pumpkin: 0 },
    basket: { carrot: 0, strawberry: 0, sunflower: 0, pumpkin: 0 },
    plots: Array.from({ length: PLOT_COUNT }, makePlotState),
    quests: {},
    pets: Object.fromEntries(PET_ROSTER.map((p) => [p.id, { friendship: p.friendship }])),
    couples: [],
    stats: {
      tilled: 0,
      planted: 0,
      watered: 0,
      harvested: 0,
      petted: 0,
      treats: 0,
      weddings: 0,
      babies: 0,
      earned: 0,
      days: 1,
    },
    sound: true,
    hintHidden: false,
  };
}

const toInt = (v, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.floor(n) : fallback;
};

function loadState() {
  const base = defaultState();
  let raw = null;
  try {
    raw = localStorage.getItem(SAVE_KEY);
  } catch {
    return base;
  }
  if (!raw) return base;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return base;
  }
  if (!data || typeof data !== 'object' || data.version !== SAVE_VERSION) return base;

  base.day = Math.max(1, toInt(data.day, 1));
  base.coins = Math.max(0, toInt(data.coins, 60));
  if (TOOLS.some((t) => t.id === data.selectedTool)) base.selectedTool = data.selectedTool;
  if (CROP_ORDER.includes(data.selectedSeed)) base.selectedSeed = data.selectedSeed;

  for (const id of CROP_ORDER) {
    base.seeds[id] = clamp(toInt(data.seeds?.[id], base.seeds[id]), 0, 999);
    base.basket[id] = clamp(toInt(data.basket?.[id], 0), 0, 9999);
  }

  if (Array.isArray(data.plots)) {
    for (let i = 0; i < PLOT_COUNT; i++) {
      const src = data.plots[i];
      if (!src || typeof src !== 'object') continue;
      const p = makePlotState();
      if (src.state === 'tilled') {
        p.state = 'tilled';
      } else if (src.state === 'planted' && CROPS[src.crop]) {
        p.state = 'planted';
        p.crop = src.crop;
        p.stage = clamp(toInt(src.stage, 0), 0, 3);
        p.growth = p.stage >= 3 ? 0 : clamp(Number(src.growth) || 0, 0, STAGE_TIME);
        p.watered = Boolean(src.watered) && p.stage < 3;
      }
      base.plots[i] = p;
    }
  }

  if (data.quests && typeof data.quests === 'object') {
    for (const q of QUESTS) if (data.quests[q.id]) base.quests[q.id] = true;
  }

  const validSpecies = Object.keys(SPECIES);
  for (const pet of PET_ROSTER) {
    const fr = Number(data.pets?.[pet.id]?.friendship);
    if (Number.isFinite(fr)) base.pets[pet.id].friendship = clamp(Math.round(fr), 0, MAX_HEARTS * HEART_VALUE);
  }

  // Couples
  const usedPets = new Set();
  const usedChildIds = new Set();
  if (Array.isArray(data.couples)) {
    for (const src of data.couples) {
      if (!src || typeof src !== 'object') continue;
      const a = PET_ROSTER.some((p) => p.id === src.a) ? src.a : null;
      const b = PET_ROSTER.some((p) => p.id === src.b) ? src.b : null;
      if (!a || !b || a === b || usedPets.has(a) || usedPets.has(b)) continue;
      const children = [];
      if (Array.isArray(src.children)) {
        for (const ch of src.children) {
          if (children.length >= MAX_CHILDREN) break;
          if (!ch || !validSpecies.includes(ch.species)) continue;
          const cid = typeof ch.id === 'string' && !usedChildIds.has(ch.id) ? ch.id : `baby-${a}-${b}-${children.length}`;
          if (usedChildIds.has(cid)) continue;
          usedChildIds.add(cid);
          children.push({
            id: cid,
            name: typeof ch.name === 'string' && ch.name.trim() ? ch.name.slice(0, 16) : pick(BABY_NAMES),
            species: ch.species,
            bornDay: Math.max(1, toInt(ch.bornDay, base.day)),
          });
        }
      }
      usedPets.add(a);
      usedPets.add(b);
      base.couples.push({
        a,
        b,
        since: Math.max(1, toInt(src.since, base.day)),
        married: Boolean(src.married),
        weddingDay: src.married ? Math.max(1, toInt(src.weddingDay, base.day)) : null,
        children,
      });
    }
  }

  if (data.stats && typeof data.stats === 'object') {
    for (const key of Object.keys(base.stats)) {
      base.stats[key] = Math.max(0, toInt(data.stats[key], base.stats[key]));
    }
  }
  base.stats.days = base.day;
  base.sound = data.sound !== false;
  base.hintHidden = Boolean(data.hintHidden);
  return base;
}

let state = loadState();
const ui = {
  modal: null,
  modalScroll: 0,
  loveSelection: [],
  confirmReset: false,
  resetTimer: null,
  lastHintToast: 0,
};
let saveTimer = null;

function serializeState() {
  return JSON.stringify(state, (key, value) => (key.startsWith('_') ? undefined : value));
}

function saveNow() {
  clearTimeout(saveTimer);
  saveTimer = null;
  try {
    localStorage.setItem(SAVE_KEY, serializeState());
  } catch (err) {
    console.warn('[Clover & Kin] Could not save:', err);
  }
}

function saveSoon() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 420);
}

// ---------------------------------------------------------------------------
// Sound
// ---------------------------------------------------------------------------
const sound = new Sound();
let audioUnlocked = false;

function unlockAudio() {
  if (audioUnlocked) return;
  audioUnlocked = true;
  if (state.sound) sound.unlock();
}

function applySoundState() {
  if (state.sound) sound.enabled = true;
  else sound.setEnabled(false);
  const btn = $('btn-sound');
  const label = $('sound-label');
  const use = $('sound-use');
  if (btn) btn.classList.toggle('is-muted', !state.sound);
  if (btn) btn.setAttribute('aria-pressed', String(state.sound));
  if (label) label.textContent = state.sound ? 'Sound' : 'Muted';
  if (use) use.setAttribute('href', state.sound ? '#i-sound' : '#i-mute');
}

function toggleSound() {
  state.sound = !state.sound;
  audioUnlocked = true;
  applySoundState();
  if (state.sound) {
    sound.setEnabled(true);
    sound.play('click');
  }
  saveSoon();
}

// ---------------------------------------------------------------------------
// Main-game globals (filled in during boot)
// ---------------------------------------------------------------------------
let renderer, scene, camera, canvas;
let sky, island, cottage, market, arch, props, plotsApi;
let plots = [];
let hitMeshes = [];
let colliders = [];
let player;
let particleFree = false;

const A = {
  pets: new Map(), // petId -> runtime pet
  babies: [], // runtime babies
};

// Player's home-on-the-farm starting spot: on the west path beside the field,
// with a clear view across the crops toward the market and pond.
const START = { x: 0.6, z: 1.6, lookX: 5.4, lookZ: 2.0 };

function placePlayerAtStart() {
  const { x: startX, z: startZ, lookX, lookZ } = START;
  playerState.pos.set(startX, 0, startZ);
  playerState.target = null;
  playerState.chase = null;
  playerState.action = null;
  playerState.moving = false;

  const fx = lookX - startX;
  const fz = lookZ - startZ;
  const fl = Math.hypot(fx, fz) || 1;
  cam.yaw = Math.atan2(-fx / fl, -fz / fl);
  cam.pitch = 0.6;
  cam.dist = cam.distTarget = 11.8;
  cam.target.set(startX, 1.45, startZ);
  cam.lookActual.copy(cam.target);
  playerState.facing = Math.atan2(fx / fl, fz / fl);
  player.root.position.set(startX, 0, startZ);
  player.root.rotation.y = playerState.facing;
  placeCameraImmediate();
}

const playerState = {
  pos: new THREE.Vector3(START.x, 0, START.z),
  facing: 0.6,
  target: null, // { x, z }
  chase: null, // { type:'plot', plot, auto } | { type:'pet', rt }
  action: null, // { t, dur, fired, onHit }
  moving: false,
};

const cam = {
  yaw: 2.1,
  pitch: 0.62,
  dist: 11.8,
  distTarget: 11.8,
  target: new THREE.Vector3(),
  lookActual: new THREE.Vector3(),
  cine: false,
  cinePos: new THREE.Vector3(),
  cineLook: new THREE.Vector3(),
  minPitch: 0.28,
  maxPitch: 1.06,
  minDist: 6.4,
  maxDist: 16.5,
};

let ceremony = null;
let sleeping = false;
let bubbleState = null;
let currentPrompt = null;
let hoverPlot = null;
let hoverPlotDirty = false;

const floaters = [];
const ambientPetals = [];
const matCache = new Map();
let timeNow = 0;

// ---------------------------------------------------------------------------
// HUD helpers
// ---------------------------------------------------------------------------
let lastPromptSig = '__init__';
let lastJournalSig = '';
let lastSeedSig = '';

const heartsOf = (friendship) => clamp(Math.floor(friendship / HEART_VALUE), 0, MAX_HEARTS);
const heartsHTML = (n) => {
  let html = '';
  for (let i = 0; i < MAX_HEARTS; i++) html += `<span class="heart ${i < n ? 'filled' : ''}">${icon('i-heart')}</span>`;
  return html;
};

function toast(text, kind = 'info', iconId = null) {
  const stack = $('toast-stack');
  if (!stack) return;
  const ico = iconId || (kind === 'success' ? 'i-check' : kind === 'warn' ? 'i-help' : kind === 'quest' ? 'i-sparkle' : 'i-leaf');
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.innerHTML = `<span class="toast-ico">${icon(ico)}</span><span>${esc(text)}</span>`;
  stack.appendChild(el);
  while (stack.children.length > 3) stack.firstElementChild.remove();
  setTimeout(() => el.remove(), 3800);
}

function heartShower(count = 26, opts = {}) {
  const layer = $('heart-shower');
  if (!layer) return;
  const colors = opts.colors || ['#ff8fa9', '#ff6f92', '#ffb3c7', '#ffe08a', '#ffd0dc', '#f58ab0'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('span');
    el.className = 'heart-pop';
    const size = 14 + Math.random() * (opts.maxSize || 26);
    const left = opts.x != null ? clamp(opts.x + rand(-0.5, 0.5) * (opts.spread || 45), 2, 98) : rand(2, 98);
    const dur = rand(2.6, 4.8).toFixed(2);
    const delay = rand(0, opts.delayMax ?? 1.1).toFixed(2);
    el.style.left = left + '%';
    el.style.setProperty('--dur', dur + 's');
    el.style.setProperty('--delay', delay + 's');
    el.style.setProperty('--drift', rand(-90, 90).toFixed(0) + 'px');
    el.style.setProperty('--spin', rand(-60, 60).toFixed(0) + 'deg');
    el.innerHTML = `<svg viewBox="0 0 24 24" width="${size.toFixed(0)}" height="${size.toFixed(0)}" style="color:${colors[i % colors.length]}"><use href="#i-heart"></use></svg>`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 6400);
  }
}

function buildSeedChips() {
  const wrap = $('seed-chips');
  if (!wrap) return;
  wrap.innerHTML = CROP_ORDER.map((id) => {
    const c = CROPS[id];
    return `<button class="seed-chip" type="button" data-seed="${id}" style="--c:${c.color}" aria-label="Select ${c.name} seeds">
      <span class="seed-chip-ico">${icon('crop-' + id)}</span>
      <span class="seed-chip-text"><strong>${c.name}</strong><small data-count="${id}">0</small></span>
    </button>`;
  }).join('');
}

function updateDock() {
  document.querySelectorAll('#tool-dock .tool-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tool === state.selectedTool);
    btn.setAttribute('aria-pressed', String(btn.dataset.tool === state.selectedTool));
  });
  let totalCrops = 0;
  for (const id of CROP_ORDER) totalCrops += state.basket[id] || 0;
  const seedCount = $('seed-tool-count');
  const cropCount = $('crop-tool-count');
  if (seedCount) seedCount.textContent = String(state.seeds[state.selectedSeed] || 0);
  if (cropCount) cropCount.textContent = String(totalCrops);

  const sig = CROP_ORDER.map((id) => `${state.seeds[id]}|${id === state.selectedSeed ? 1 : 0}`).join(',');
  if (sig === lastSeedSig) return;
  lastSeedSig = sig;
  for (const id of CROP_ORDER) {
    const chip = document.querySelector(`.seed-chip[data-seed="${id}"]`);
    if (!chip) continue;
    const count = state.seeds[id] || 0;
    chip.classList.toggle('selected', id === state.selectedSeed);
    chip.classList.toggle('empty', count <= 0);
    chip.setAttribute('aria-pressed', String(id === state.selectedSeed));
    const small = chip.querySelector('small');
    if (small) small.textContent = String(count);
  }
}

function journalItemHTML(q, done) {
  return `<div class="quest-item ${done ? 'done' : ''}">
    <span class="q-check">${icon('i-check')}</span>
    <span class="q-group ${q.group === 'FARM' ? 'farm' : 'love'}">${q.group}</span>
    <span class="q-label">${esc(q.label)}</span>
  </div>`;
}

function updateJournalCard() {
  const doneCount = QUESTS.filter((q) => state.quests[q.id]).length;
  const sig = QUESTS.map((q) => (state.quests[q.id] ? '1' : '0')).join('');
  const countEl = $('quest-count');
  const barEl = $('quest-bar');
  const dayEl = $('quest-day');
  const foot = $('quest-foot');
  if (countEl) countEl.textContent = `${doneCount}/${TOTAL_QUESTS}`;
  if (barEl) barEl.style.width = `${(doneCount / TOTAL_QUESTS) * 100}%`;
  if (dayEl) dayEl.textContent = String(state.day);
  if (foot) foot.hidden = doneCount < TOTAL_QUESTS;
  if (sig === lastJournalSig) return;
  lastJournalSig = sig;
  const body = $('quest-body');
  if (body) body.innerHTML = QUESTS.map((q) => journalItemHTML(q, Boolean(state.quests[q.id]))).join('');
}

function updateLoveBadge() {
  let n = 0;
  for (const p of PET_ROSTER) {
    if (heartsOf(state.pets[p.id].friendship) >= MAX_HEARTS && !state.couples.some((c) => c.a === p.id || c.b === p.id)) n++;
  }
  for (const c of state.couples) if (!c.married) n++;
  const badge = $('love-badge');
  if (!badge) return;
  badge.hidden = n <= 0;
  badge.textContent = String(n);
}

function updateTopbar() {
  const dayNum = $('day-num');
  const coins = $('coin-num');
  if (dayNum) dayNum.textContent = String(state.day);
  if (coins) coins.textContent = String(state.coins);
}

function refreshHUD() {
  updateTopbar();
  updateJournalCard();
  updateDock();
  updateLoveBadge();
  lastPromptSig = '__dirty__';
}

function completeQuest(id) {
  if (state.quests[id]) return;
  const q = QUESTS.find((x) => x.id === id);
  if (!q) return;
  state.quests[id] = true;
  updateJournalCard();
  updateDock();
  sound.play('heart');
  toast(`Journal goal complete: ${q.label}`, 'quest', 'i-sparkle');
  const allDone = QUESTS.every((x) => state.quests[x.id]);
  if (allDone) {
    setTimeout(() => {
      toast('Petalbrook is blooming with love — every goal complete!', 'success', 'i-sparkle');
      sound.play('fanfare');
      heartShower(28);
    }, 700);
  }
  saveSoon();
}

// ---------------------------------------------------------------------------
// World particles (sprites)
// ---------------------------------------------------------------------------
function baseSpriteMat(type, color) {
  const key = `${type}|${color}`;
  if (matCache.has(key)) return matCache.get(key);
  const map = type === 'heart' ? heartTexture() : type === 'sparkle' ? sparkleTexture() : petalTexture();
  const m = new THREE.SpriteMaterial({ map, color, transparent: true, depthWrite: false, opacity: 1 });
  matCache.set(key, m);
  return m;
}

function spawnFloater(x, y, z, type, color, opts = {}) {
  if (!scene) return;
  if (floaters.length > 90) return;
  const mat = baseSpriteMat(type, color).clone();
  mat.opacity = opts.opacity ?? 1;
  if (opts.overlay) mat.depthTest = false;
  const s = new THREE.Sprite(mat);
  const spread = opts.spread ?? 0.45;
  s.position.set(x + rand(-0.5, 0.5) * spread, y + rand(-0.5, 0.5) * (opts.spreadY ?? spread * 0.6), z + rand(-0.5, 0.5) * spread);
  const sc = (opts.size ?? 0.38) * rand(0.8, 1.2);
  s.scale.setScalar(sc);
  s.renderOrder = opts.overlay ? 20 : 0;
  scene.add(s);
  floaters.push({
    sprite: s,
    vx: rand(-0.5, 0.5) * (opts.drift ?? 0.55),
    vy: opts.rise ?? 0.95,
    vz: rand(-0.5, 0.5) * (opts.drift ?? 0.55),
    life: 0,
    maxLife: (opts.life ?? 1.25) * rand(0.85, 1.15),
    spin: rand(-2, 2),
    base: sc,
    grav: opts.gravity ?? 0.35,
    wobble: opts.wobble ?? 0,
    phase: rand(0, TAU),
  });
}

function heartsBurst(x, z, count = 4, y = 1.9) {
  const colors = ['#ff7a9c', '#ff9db5', '#ff5d86', '#ffb1c6'];
  for (let i = 0; i < count; i++) {
    spawnFloater(x, y, z, 'heart', pick(colors), { size: 0.3, rise: 1.25, life: 1.15, spread: 0.7, drift: 0.75, overlay: true });
  }
}

function sparkleBurst(x, z, count = 8, color = '#ffe27a', y = 0.9) {
  for (let i = 0; i < count; i++) {
    spawnFloater(x, y, z, 'sparkle', color, { size: 0.3, rise: 1.1, life: 0.85, spread: 0.9, drift: 1.0 });
  }
}

function dirtBurst(x, z) {
  for (let i = 0; i < 7; i++) {
    spawnFloater(x, 0.3, z, 'petal', i % 2 ? '#9d6b49' : '#7f5539', { size: 0.16, rise: 1.0, life: 0.6, spread: 0.8, drift: 1.4, gravity: 3.2 });
  }
}

function waterBurst(x, z) {
  for (let i = 0; i < 9; i++) {
    spawnFloater(x, 0.7, z, 'petal', i % 3 ? '#9fe3ff' : '#d6f3ff', { size: 0.15, rise: 0.9, life: 0.7, spread: 0.7, drift: 1.0, gravity: 2.4 });
  }
}

function updateFloaters(dt) {
  for (let i = floaters.length - 1; i >= 0; i--) {
    const f = floaters[i];
    f.life += dt;
    const k = f.life / f.maxLife;
    if (k >= 1) {
      scene.remove(f.sprite);
      f.sprite.material.dispose();
      floaters.splice(i, 1);
      continue;
    }
    f.vy -= dt * f.grav;
    f.sprite.position.x += (f.vx + Math.sin(f.life * 3 + f.phase) * f.wobble) * dt;
    f.sprite.position.y += f.vy * dt;
    f.sprite.position.z += f.vz * dt;
    const pop = k < 0.16 ? k / 0.16 : 1;
    f.sprite.scale.setScalar(f.base * (0.45 + 0.55 * pop) * (1 + k * 0.18));
    f.sprite.material.opacity = Math.min(1, (1 - k) * 1.9);
    f.sprite.material.rotation = f.spin * f.life;
  }
}

function initAmbientPetals() {
  const colors = ['#ffd3e2', '#ffc0d6', '#fff3f7', '#ffdce8', '#ffb9d0'];
  for (let i = 0; i < 24; i++) {
    const color = pick(colors);
    const sprite = new THREE.Sprite(baseSpriteMat('petal', color));
    const sc = rand(0.1, 0.2);
    sprite.scale.setScalar(sc);
    const p = {
      sprite,
      x: rand(-18, 18),
      y: rand(0.5, 9),
      z: rand(-16, 14),
      vy: rand(0.35, 0.75),
      drift: rand(-0.5, 0.8),
      phase: rand(0, TAU),
      spin: rand(-1.2, 1.2),
    };
    sprite.position.set(p.x, p.y, p.z);
    sprite.material.rotation = rand(0, TAU);
    scene.add(sprite);
    ambientPetals.push(p);
  }
}

function updateAmbientPetals(dt, t) {
  const px = playerState.pos.x;
  const pz = playerState.pos.z;
  for (const p of ambientPetals) {
    p.y -= p.vy * dt;
    p.x += (p.drift + Math.sin(t * 0.8 + p.phase) * 0.45) * dt;
    p.z += Math.cos(t * 0.6 + p.phase) * 0.25 * dt;
    const far = Math.abs(p.x - px) > 21 || Math.abs(p.z - pz) > 21;
    if (p.y < 0.08 || far) {
      p.x = px + rand(-17, 17);
      p.z = pz + rand(-17, 17);
      p.y = rand(6, 10);
    }
    p.sprite.position.set(p.x, p.y, p.z);
    p.sprite.material.rotation = t * p.spin + p.phase;
  }
}

// ---------------------------------------------------------------------------
// Speech bubble
// ---------------------------------------------------------------------------
function say(actor, text, duration = 2.9) {
  const bubble = $('bubble');
  if (!bubble || !actor) return;
  bubble.textContent = text;
  bubble.classList.add('show');
  bubbleState = { actor, until: timeNow + duration };
}

function hideBubble() {
  const bubble = $('bubble');
  if (bubble) bubble.classList.remove('show');
  bubbleState = null;
}

// ---------------------------------------------------------------------------
// Projection helper
// ---------------------------------------------------------------------------
const _projA = new THREE.Vector3();
const _projB = new THREE.Vector3();

function projectPoint(x, y, z) {
  _projB.set(x, y, z);
  _projA.copy(_projB).applyMatrix4(camera.matrixWorldInverse);
  if (_projA.z > -0.25) return null;
  _projB.project(camera);
  if (_projB.x < -1.25 || _projB.x > 1.25 || _projB.y < -1.3 || _projB.y > 1.35) return null;
  return {
    x: (_projB.x * 0.5 + 0.5) * window.innerWidth,
    y: (-_projB.y * 0.5 + 0.5) * window.innerHeight,
  };
}

// ---------------------------------------------------------------------------
// World construction
// ---------------------------------------------------------------------------
const SOIL_DRY = new THREE.Color('#9d6b49');
const RIDGE_DRY = new THREE.Color('#8e5e3f');
const SOIL_WET = new THREE.Color('#6b4732');
const RIDGE_WET = new THREE.Color('#593b29');

function bootWorld() {
  canvas = $('scene');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(46, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 320);

  sky = buildSky(scene);
  island = buildIsland(scene);
  cottage = buildCottage(scene);
  market = buildMarket(scene);
  arch = buildArch(scene);
  plotsApi = buildPlots(scene);
  props = buildProps(scene);
  plots = plotsApi.plots;
  hitMeshes = plotsApi.hitMeshes;

  colliders = [
    ...island.colliders,
    ...cottage.colliders,
    ...market.colliders,
    ...arch.colliders,
    ...props.colliders,
  ];

  player = createPlayer();
  scene.add(player.root);
  setPlayerTool(player, state.selectedTool);

  placePlayerAtStart();

  for (const plot of plots) refreshPlotVisual(plot);
  initAmbientPetals();
  placeCameraImmediate();
}

function onWindowResize() {
  if (!renderer || !camera) return;
  const w = window.innerWidth;
  const h = Math.max(1, window.innerHeight);
  const cap = perf.level >= 2 ? 1 : perf.level === 1 ? 1.25 : 2;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap));
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

// ---------------------------------------------------------------------------
// Plot visuals & actions
// ---------------------------------------------------------------------------
function refreshPlotVisual(plot) {
  const d = state.plots[plot.index];
  plot.wild.visible = d.state === 'wild';
  plot.soil.visible = d.state !== 'wild';

  if (d.watered) {
    plot.soilMat.color.copy(SOIL_WET);
    plot.ridgeMat.color.copy(RIDGE_WET);
  } else {
    plot.soilMat.color.copy(SOIL_DRY);
    plot.ridgeMat.color.copy(RIDGE_DRY);
  }

  if (d.state === 'planted' && d.crop) {
    if (!plot.cropModel || plot.cropModel.type !== d.crop) {
      if (plot.cropModel) plot.cropSlot.remove(plot.cropModel.group);
      const model = createCropModel(d.crop);
      model.type = d.crop;
      plot.cropSlot.add(model.group);
      plot.cropModel = model;
    }
    plot.cropModel.stages.forEach((g, i) => {
      g.visible = i === d.stage;
    });
    if (plot.cropModel.sparkle) plot.cropModel.sparkle.visible = d.stage >= 3;
  } else if (plot.cropModel) {
    plot.cropSlot.remove(plot.cropModel.group);
    plot.cropModel = null;
  }
}

function markPlotsDirty() {
  lastPromptSig = '__dirty__';
}

function doTill(plot) {
  const d = state.plots[plot.index];
  if (!d || d.state !== 'wild') return;
  d.state = 'tilled';
  d.crop = null;
  d.stage = 0;
  d.growth = 0;
  d.watered = false;
  refreshPlotVisual(plot);
  dirtBurst(plot.x, plot.z);
  sparkleBurst(plot.x, plot.z, 4, '#fff2c2', 0.6);
  sound.play('till');
  state.stats.tilled += 1;
  if (state.selectedTool === 'hoe') {
    state.selectedTool = 'seeds';
    setPlayerTool(player, 'seeds');
  }
  updateDock();
  completeQuest('tilled');
  markPlotsDirty();
  saveSoon();
}

function doPlant(plot) {
  const d = state.plots[plot.index];
  const seedId = state.selectedSeed;
  const crop = CROPS[seedId];
  if (!d || d.state !== 'tilled' || !crop) return;
  if ((state.seeds[seedId] || 0) <= 0) {
    hintToast(`No ${crop.name} seeds left — pick another seed or visit the Market.`);
    return;
  }
  state.seeds[seedId] -= 1;
  d.state = 'planted';
  d.crop = seedId;
  d.stage = 0;
  d.growth = 0;
  d.watered = false;
  refreshPlotVisual(plot);
  sparkleBurst(plot.x, plot.z, 5, '#c9f29b', 0.55);
  sound.play('plant');
  state.stats.planted += 1;
  if (state.selectedTool === 'seeds') {
    state.selectedTool = 'water';
    setPlayerTool(player, 'water');
  }
  // If this seed just ran out, pick the next seed with stock for convenience
  if (state.seeds[seedId] <= 0) {
    const next = CROP_ORDER.find((id) => state.seeds[id] > 0);
    if (next) state.selectedSeed = next;
  }
  updateDock();
  completeQuest('planted');
  markPlotsDirty();
  saveSoon();
}

function doWater(plot) {
  const d = state.plots[plot.index];
  if (!d || d.state !== 'planted' || d.watered || d.stage >= 3) return;
  d.watered = true;
  refreshPlotVisual(plot);
  waterBurst(plot.x, plot.z);
  sound.play('water');
  state.stats.watered += 1;
  completeQuest('watered');
  markPlotsDirty();
  saveSoon();
}

function doHarvest(plot) {
  const d = state.plots[plot.index];
  if (!d || d.state !== 'planted' || d.stage < 3 || !CROPS[d.crop]) return;
  const crop = CROPS[d.crop];
  const amount = Math.floor(rand(crop.yieldMin, crop.yieldMax + 1));
  const cropId = d.crop;
  state.basket[cropId] = (state.basket[cropId] || 0) + amount;
  state.stats.harvested += amount;
  d.state = 'tilled';
  d.crop = null;
  d.stage = 0;
  d.growth = 0;
  d.watered = false;
  refreshPlotVisual(plot);
  sparkleBurst(plot.x, plot.z, 10, crop.color, 0.9);
  sound.play('harvest');
  toast(`Harvested ${amount} ${crop.name}${amount > 1 ? 's' : ''}!`, 'success', 'crop-' + cropId);
  updateDock();
  completeQuest('harvested');
  markPlotsDirty();
  saveSoon();
}

function doPlotAction(action, plot) {
  if (action === 'till') doTill(plot);
  else if (action === 'plant') doPlant(plot);
  else if (action === 'water') doWater(plot);
  else if (action === 'harvest') doHarvest(plot);
}

function updateCrops(dt) {
  if (dt <= 0) return;
  for (const plot of plots) {
    const d = state.plots[plot.index];
    if (d.state !== 'planted' || !d.watered || d.stage >= 3) continue;
    d.growth += dt;
    if (d.growth < STAGE_TIME) continue;
    d.growth -= STAGE_TIME;
    d.stage += 1;
    if (plot.cropModel) plot.cropModel.stages.forEach((g, i) => (g.visible = i === d.stage));
    if (d.stage >= 3) {
      d.stage = 3;
      d.growth = 0;
      d.watered = false;
      refreshPlotVisual(plot);
      if (plot.cropModel && plot.cropModel.sparkle) plot.cropModel.sparkle.visible = true;
      sparkleBurst(plot.x, plot.z, 8, '#ffe27a', 1.0);
      if (playerState.pos.distanceTo(new THREE.Vector3(plot.x, 0, plot.z)) < 13) sound.play('ready');
    } else {
      sparkleBurst(plot.x, plot.z, 3, '#d8f5b4', 0.7);
    }
    markPlotsDirty();
    saveSoon();
  }
}

function animateCropSparkles(t) {
  for (const plot of plots) {
    const d = state.plots[plot.index];
    const model = plot.cropModel;
    if (!model || !model.sparkle) continue;
    if (d.stage >= 3) {
      model.sparkle.visible = true;
      const s = 0.62 * (0.86 + 0.22 * Math.sin(t * 3.2 + plot.index * 0.7));
      model.sparkle.scale.setScalar(s);
      model.sparkle.material.rotation = t * 0.35 + plot.index;
    } else {
      model.sparkle.visible = false;
    }
  }
}

// ---------------------------------------------------------------------------
// Floating hint toast
// ---------------------------------------------------------------------------
function hintToast(text) {
  const now = performance.now();
  if (now - ui.lastHintToast < 1300) return;
  ui.lastHintToast = now;
  toast(text, 'warn', 'i-help');
}

// ---------------------------------------------------------------------------
// Actors: pets, couples, babies
// ---------------------------------------------------------------------------
const PARTNER_OFFSETS = [
  { x: -0.5, z: 0.12 },
  { x: 0.5, z: 0.12 },
];
const CHILD_OFFSETS = [
  { x: -0.22, z: 0.68 },
  { x: 0.26, z: 0.55 },
];

function coupleBase() {
  return { x: arch.center.x, z: arch.center.z + 2.95, r: 1.3 };
}

function initCoupleAnchor(couple) {
  const b = coupleBase();
  couple._anchor = { x: b.x, z: b.z, tx: b.x, tz: b.z, timer: rand(1.5, 3.5), r: b.r };
}

function allActors() {
  return [...A.pets.values(), ...A.babies];
}

function coupleOfPet(id) {
  return state.couples.find((c) => c.a === id || c.b === id) || null;
}

function attachTag(rt) {
  const el = document.createElement('div');
  el.className = 'pet-tag';
  el.style.display = 'none';
  const layer = $('tags');
  if (layer) layer.appendChild(el);
  rt.tagEl = el;
  rt._tagKey = '';
  rt._tagShown = false;
}

function createPetRuntime(def) {
  const entity = createAnimal({ id: def.id, species: def.species });
  const rt = {
    kind: 'pet',
    id: def.id,
    name: def.name,
    species: def.species,
    color: def.color,
    home: { ...def.home },
    entity,
    pairId: null,
    couple: null,
    slot: 0,
    pos: new THREE.Vector3(def.home.x, 0, def.home.z),
    facing: rand(0, TAU),
    moving: false,
    phase: rand(0, TAU),
    target: null,
    wait: rand(0.4, 2.4),
    speed: 1.08,
    tagY: 2.26,
    baseScale: 1,
    hop: 0,
    lastPetTime: -999,
    chatter: rand(7, 17),
  };
  entity.group.position.set(rt.pos.x, 0, rt.pos.z);
  entity.group.rotation.y = rt.facing;
  entity.group.userData.actor = rt;
  scene.add(entity.group);
  attachTag(rt);
  A.pets.set(def.id, rt);
  return rt;
}

function createBabyRuntime(coupleObj, child, slot) {
  const pa = A.pets.get(coupleObj.a);
  const pb = A.pets.get(coupleObj.b);
  const sp = SPECIES[child.species] || SPECIES.cat;
  const palA = SPECIES[pa ? pa.species : child.species].palette;
  const palB = SPECIES[pb ? pb.species : child.species].palette;
  const palette = {};
  for (const k of ['main', 'accent', 'belly', 'inner', 'nose']) {
    palette[k] = mixHex(palA[k] || sp.palette[k], palB[k] || sp.palette[k], 0.5);
  }
  if (palA.beak || palB.beak) palette.beak = mixHex(palA.beak || palA.accent, palB.beak || palB.accent, 0.5);

  const entity = createAnimal({ id: child.id, species: child.species, palette });
  const age = Math.max(0, state.day - child.bornDay);
  const scale = 0.5 + Math.min(0.16, age * 0.025);
  entity.group.scale.setScalar(scale);

  const an = coupleObj._anchor || coupleBase();
  const off = CHILD_OFFSETS[slot % CHILD_OFFSETS.length];
  const rt = {
    kind: 'baby',
    id: child.id,
    name: child.name,
    species: child.species,
    color: '#9fd3ef',
    home: null,
    entity,
    couple: coupleObj,
    pairId: null,
    slot,
    pos: new THREE.Vector3(an.x + off.x, 0, an.z + off.z),
    facing: rand(-0.6, 0.6),
    moving: false,
    phase: rand(0, TAU),
    target: null,
    wait: rand(0.5, 2.2),
    speed: 1.25,
    tagY: 2.2 * scale + 0.14,
    baseScale: scale,
    hop: 0,
    lastPetTime: -999,
    chatter: rand(10, 22),
  };
  entity.group.position.set(rt.pos.x, 0, rt.pos.z);
  entity.group.rotation.y = rt.facing;
  entity.group.userData.actor = rt;
  scene.add(entity.group);
  attachTag(rt);
  return rt;
}

function setActorSpot(rt, x, z) {
  rt.pos.set(x, 0, z);
  rt.target = null;
  rt.wait = rand(0.6, 2.0);
  rt.moving = false;
  rt.entity.group.position.set(x, 0, z);
}

function linkCouple(couple) {
  const a = A.pets.get(couple.a);
  const b = A.pets.get(couple.b);
  if (!couple._anchor) initCoupleAnchor(couple);
  if (a) {
    a.pairId = b ? b.id : null;
    a.couple = couple;
    a.slot = 0;
    a.home = null;
  }
  if (b) {
    b.pairId = a ? a.id : null;
    b.couple = couple;
    b.slot = 1;
    b.home = null;
  }
  if (couple.married) {
    if (a) addWeddingDaisy(a.entity);
    if (b) addWeddingDaisy(b.entity);
  }
  const an = couple._anchor;
  if (a) setActorSpot(a, an.x + PARTNER_OFFSETS[0].x, an.z + PARTNER_OFFSETS[0].z);
  if (b) setActorSpot(b, an.x + PARTNER_OFFSETS[1].x, an.z + PARTNER_OFFSETS[1].z);
}

function rebuildActors() {
  for (const rt of allActors()) {
    if (scene) scene.remove(rt.entity.group);
    if (rt.tagEl) rt.tagEl.remove();
  }
  A.pets.clear();
  A.babies = [];
  for (const def of PET_ROSTER) createPetRuntime(def);
  for (const couple of state.couples) {
    linkCouple(couple);
    couple.children.forEach((child, idx) => {
      A.babies.push(createBabyRuntime(couple, child, idx));
    });
  }
  const anyMarried = state.couples.some((c) => c.married);
  if (arch) {
    arch.weddingHeart.visible = anyMarried;
    arch.bloomExtras.visible = anyMarried;
  }
}

function homeTargetFor(rt) {
  if (rt.couple && rt.couple._anchor) {
    const an = rt.couple._anchor;
    if (rt.kind === 'baby') {
      const off = CHILD_OFFSETS[rt.slot % CHILD_OFFSETS.length];
      return { x: an.x + off.x + rand(-0.28, 0.28), z: an.z + off.z + rand(-0.22, 0.22) };
    }
    const off = PARTNER_OFFSETS[rt.slot] || PARTNER_OFFSETS[0];
    return { x: an.x + off.x + rand(-0.32, 0.32), z: an.z + off.z + rand(-0.28, 0.28) };
  }
  const a = rand(0, TAU);
  const rr = Math.sqrt(Math.random()) * rt.home.r;
  return { x: rt.home.x + Math.cos(a) * rr, z: rt.home.z + Math.sin(a) * rr };
}

function updateActor(rt, dt) {
  rt.hop = 0;
  if (rt.target) {
    const dx = rt.target.x - rt.pos.x;
    const dz = rt.target.z - rt.pos.z;
    const d = Math.hypot(dx, dz);
    if (d <= 0.14) {
      rt.target = null;
      rt.wait = rand(1.0, 3.4);
      rt.moving = false;
    } else {
      const step = Math.min(d, rt.speed * dt);
      rt.pos.x += (dx / d) * step;
      rt.pos.z += (dz / d) * step;
      rt.facing = lerpAngle(rt.facing, Math.atan2(dx, dz), 1 - Math.exp(-dt * 7.5));
      rt.moving = true;
    }
  } else {
    rt.moving = false;
    rt.wait -= dt;
    if (rt.wait <= 0) rt.target = homeTargetFor(rt);
  }

  rt.chatter -= dt;
  if (rt.chatter <= 0) {
    rt.chatter = rand(16, 32);
    if (!ui.modal && !sleeping && !ceremony && !bubbleState) {
      const pd = Math.hypot(playerState.pos.x - rt.pos.x, playerState.pos.z - rt.pos.z);
      if (pd < 6.5) {
        if (rt.kind === 'baby') say(rt, pick(BUBBLE_LINES));
        else {
          const sp = SPECIES[rt.species];
          const line = rt.couple && rt.couple.married && Math.random() < 0.45 ? pick(sp.loveQuips) : pick(sp.quips);
          say(rt, line);
        }
      }
    }
  }
}

function animateEntity(rt, t) {
  const { parts } = rt.entity;
  const moving = rt.moving;
  const sp = moving ? 11 : 2.2;
  const ph = rt.phase;
  const s = Math.sin(t * sp + ph);
  parts.rig.position.y = moving ? Math.abs(s) * 0.07 : Math.sin(t * 2.2 + ph) * 0.018;
  parts.rig.rotation.z = moving ? s * 0.035 : Math.sin(t * 1.1 + ph) * 0.012;
  parts.rig.rotation.x = moving ? 0.035 : 0;
  parts.legs.forEach((leg, i) => {
    leg.rotation.x = moving ? s * (i === 0 || i === 3 ? 0.55 : -0.55) : 0;
  });
  if (parts.headG) {
    parts.headG.rotation.z = Math.sin(t * 1.4 + ph) * 0.04;
    parts.headG.rotation.x = Math.sin(t * 1.9 + ph) * 0.02 - (moving ? 0.03 : 0);
  }
  if (parts.tail) parts.tail.rotation.y = Math.sin(t * (moving ? 9 : 4) + ph) * 0.28;
  if (parts.wings) {
    parts.wings.forEach((w, i) => {
      const side = i === 0 ? -1 : 1;
      const flap = moving ? Math.abs(Math.sin(t * 13 + ph)) * 0.4 : Math.sin(t * 2.2 + ph) * 0.05;
      w.rotation.z = side * (0.2 + flap);
    });
  }
  const cyc = (t + ph * 1.7) % 4.4;
  const blink = cyc < 0.12 ? 0.15 : 1;
  for (const eye of parts.eyes) eye.scale.y = 1.16 * blink;
}

function updatePets(dt, t) {
  const holdAll = Boolean(ui.modal) || sleeping;
  if (!holdAll && !ceremony) {
    // Drift each couple's shared anchor around the blossom arch
    for (const c of state.couples) {
      const an = c._anchor;
      if (!an) continue;
      an.timer -= dt;
      if (an.timer <= 0) {
        an.timer = rand(4, 8);
        const base = coupleBase();
        const a = rand(0, TAU);
        const rr = Math.sqrt(Math.random()) * base.r;
        an.tx = base.x + Math.cos(a) * rr;
        an.tz = base.z + Math.sin(a) * rr;
      }
      const dx = an.tx - an.x;
      const dz = an.tz - an.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.04) {
        const step = Math.min(d, 0.32 * dt);
        an.x += (dx / d) * step;
        an.z += (dz / d) * step;
      }
    }
    for (const rt of A.pets.values()) {
      if (ceremony && (ceremony.a === rt || ceremony.b === rt)) continue;
      updateActor(rt, dt);
    }
    for (const rt of A.babies) updateActor(rt, dt);
  } else {
    for (const rt of allActors()) {
      if (ceremony && (ceremony.a === rt || ceremony.b === rt)) continue;
      rt.moving = false;
      rt.hop = 0;
    }
  }

  for (const rt of allActors()) {
    rt.entity.group.position.set(rt.pos.x, rt.hop || 0, rt.pos.z);
    rt.entity.group.rotation.y = rt.facing;
    animateEntity(rt, t);
  }
}

// ---------------------------------------------------------------------------
// Friendship, treats, petting
// ---------------------------------------------------------------------------
function addFriendship(petId, amount) {
  const info = state.pets[petId];
  if (!info) return { before: 0, after: 0, gained: 0 };
  const before = heartsOf(info.friendship);
  info.friendship = clamp(info.friendship + amount, 0, MAX_HEARTS * HEART_VALUE);
  const after = heartsOf(info.friendship);
  const gained = after - before;
  if (before < MAX_HEARTS && after >= MAX_HEARTS) {
    const rt = A.pets.get(petId);
    const name = rt ? rt.name : petId;
    completeQuest('fullHeart');
    toast(`${name}'s heart is full! Open Love to match them.`, 'success', 'i-heart');
    sound.play('levelup');
    heartShower(14, { maxSize: 22 });
    if (rt) heartsBurst(rt.pos.x, rt.pos.z, 8);
  }
  return { before, after, gained };
}

function petAnimal(rt) {
  if (!rt) return;
  if (rt.kind === 'baby') {
    sound.play('pet');
    heartsBurst(rt.pos.x, rt.pos.z, 3, 1.2);
    sparkleBurst(rt.pos.x, rt.pos.z, 4, '#bfe8ff', 1.1);
    say(rt, pick(BUBBLE_LINES));
    rt.chatter = rand(10, 20);
    return;
  }
  state.stats.petted += 1;
  rt.lastPetTime = timeNow;
  const res = addFriendship(rt.id, PET_FRIENDSHIP);
  sound.play('pet');
  heartsBurst(rt.pos.x, rt.pos.z, res.gained > 0 ? 6 : 3);
  const sp = SPECIES[rt.species];
  const full = state.pets[rt.id].friendship >= MAX_HEARTS * HEART_VALUE;
  say(rt, full || (rt.couple && rt.couple.married) ? pick(sp.loveQuips) : pick(sp.quips));
  rt.chatter = rand(16, 28);
  completeQuest('petted');
  refreshHUD();
  saveSoon();
}

function giveTreat(petId) {
  const rt = A.pets.get(petId);
  if (!rt) return;
  const hearts = heartsOf(state.pets[petId].friendship);
  if (hearts >= MAX_HEARTS) {
    sound.play('error');
    toast(`${rt.name}'s heart is already full!`, 'warn', 'i-heart');
    return;
  }
  if (state.coins < TREAT_PRICE) {
    sound.play('error');
    toast(`A treat costs ${TREAT_PRICE} coins — sell some crops first.`, 'warn', 'i-coin');
    return;
  }
  state.coins -= TREAT_PRICE;
  state.stats.treats += 1;
  addFriendship(petId, TREAT_FRIENDSHIP);
  sound.play('treat');
  heartsBurst(rt.pos.x, rt.pos.z, 5);
  sparkleBurst(rt.pos.x, rt.pos.z, 5, '#ffe1a8', 1.0);
  toast(`${rt.name} adored the treat!`, 'success', 'item-treat');
  refreshHUD();
  saveSoon();
  rerenderModal();
}

// ---------------------------------------------------------------------------
// Matching, babies
// ---------------------------------------------------------------------------
function eligibleForLove(id) {
  if (!A.pets.has(id)) return false;
  if (coupleOfPet(id)) return false;
  return heartsOf(state.pets[id].friendship) >= MAX_HEARTS;
}

function sanitizeSelection() {
  ui.loveSelection = [...new Set(ui.loveSelection)].filter(eligibleForLove).slice(0, 2);
  return ui.loveSelection;
}

function toggleLoveSelection(petId) {
  const rt = A.pets.get(petId);
  if (!rt) return;
  if (coupleOfPet(petId)) {
    sound.play('click');
    toast(`${rt.name} is already smitten with their partner.`, 'info', 'i-heart');
    return;
  }
  if (!eligibleForLove(petId)) {
    sound.play('error');
    toast(`Fill ${rt.name}'s heart to ${MAX_HEARTS} first — pet them or give a treat!`, 'warn', 'i-heart');
    return;
  }
  sanitizeSelection();
  const idx = ui.loveSelection.indexOf(petId);
  if (idx >= 0) ui.loveSelection.splice(idx, 1);
  else {
    if (ui.loveSelection.length >= 2) ui.loveSelection.shift();
    ui.loveSelection.push(petId);
  }
  sound.play('click');
  rerenderModal();
}

function matchSelected() {
  const ids = sanitizeSelection();
  if (ids.length !== 2) {
    sound.play('error');
    toast('Pick two full-heart pals to match.', 'warn', 'i-heart');
    return;
  }
  const rtA = A.pets.get(ids[0]);
  const rtB = A.pets.get(ids[1]);
  const couple = { a: ids[0], b: ids[1], since: state.day, married: false, weddingDay: null, children: [] };
  state.couples.push(couple);
  linkCouple(couple);
  ui.loveSelection = [];
  completeQuest('coupled');
  sound.play('heart');
  heartsBurst(rtA.pos.x, rtA.pos.z, 7, 2.1);
  heartsBurst(rtB.pos.x, rtB.pos.z, 7, 2.1);
  heartShower(14, { maxSize: 22 });
  toast(`${rtA.name} & ${rtB.name} are sweethearts!`, 'success', 'i-hearts');
  refreshHUD();
  saveSoon();
  rerenderModal();
}

function addBabyToFamily(coupleIndex) {
  const couple = state.couples[coupleIndex];
  if (!couple || !couple.married) return;
  if (couple.children.length >= MAX_CHILDREN) {
    sound.play('error');
    toast('This family already has all the little ones it can handle!', 'warn', 'i-baby');
    return;
  }
  const pa = A.pets.get(couple.a);
  const pb = A.pets.get(couple.b);
  if (!pa || !pb) return;
  const species = Math.random() < 0.5 ? pa.species : pb.species;
  const usedNames = new Set([
    ...PET_ROSTER.map((p) => p.name),
    ...couple.children.map((c) => c.name),
  ]);
  for (const c of state.couples) for (const ch of c.children) usedNames.add(ch.name);
  const pool = BABY_NAMES.filter((n) => !usedNames.has(n));
  const name = pool.length ? pick(pool) : `Little ${couple.children.length + 1}`;
  const child = {
    id: `baby-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e4).toString(36)}`,
    name,
    species,
    bornDay: state.day,
  };
  couple.children.push(child);
  const rt = createBabyRuntime(couple, child, couple.children.length - 1);
  A.babies.push(rt);
  state.stats.babies += 1;

  const an = couple._anchor || coupleBase();
  const off = CHILD_OFFSETS[rt.slot % CHILD_OFFSETS.length];
  setActorSpot(rt, an.x + off.x, an.z + off.z + 0.35);
  rt.chatter = rand(4, 8);

  sound.play('baby');
  heartShower(16, { maxSize: 22 });
  heartsBurst(rt.pos.x, rt.pos.z, 6, 1.1);
  sparkleBurst(rt.pos.x, rt.pos.z, 10, '#bfe8ff', 1.2);
  toast(`Welcome baby ${name}, a little ${SPECIES[species].label.toLowerCase()}!`, 'success', 'i-baby');
  completeQuest('baby');
  refreshHUD();
  saveSoon();
  rerenderModal();
}

// ---------------------------------------------------------------------------
// Tags, bubble, and floater-style labels
// ---------------------------------------------------------------------------
function updateActorTag(rt) {
  if (!rt.tagEl) return;
  const married = rt.kind === 'pet' && rt.couple && rt.couple.married;
  const hearts = rt.kind === 'pet' ? heartsOf(state.pets[rt.id].friendship) : 0;
  const key = rt.kind === 'pet' ? `${hearts}|${married ? 1 : 0}` : 'baby';
  if (key !== rt._tagKey) {
    rt._tagKey = key;
    if (rt.kind === 'pet') {
      rt.tagEl.innerHTML = `<span>${esc(rt.name)}</span><span class="tag-love ${hearts >= MAX_HEARTS ? 'is-full' : ''}">${icon('i-heart')}${hearts}/${MAX_HEARTS}</span>${married ? `<span class="tag-ring">${icon('i-ring')}</span>` : ''}`;
    } else {
      rt.tagEl.innerHTML = `<span class="tag-baby">${icon('i-baby')}</span><span>${esc(rt.name)}</span>`;
    }
  }
  rt.tagEl.classList.toggle('is-married', Boolean(married));
  rt.tagEl.classList.toggle('is-baby', rt.kind === 'baby');
}

function updateTagsAndBubble() {
  const hideAll = Boolean(ceremony) || Boolean(ui.modal) || sleeping;
  for (const rt of allActors()) {
    updateActorTag(rt);
    const p = hideAll ? null : projectPoint(rt.pos.x, rt.tagY, rt.pos.z);
    const bottomGuard = window.innerWidth <= 760 ? 320 : 190;
    const inHudZone = p && (p.y < 74 || p.y > window.innerHeight - bottomGuard || p.x < 26 || p.x > window.innerWidth - 26);
    if (!p || inHudZone) {
      if (rt._tagShown !== false) {
        rt.tagEl.style.display = 'none';
        rt._tagShown = false;
      }
      continue;
    }
    if (!rt._tagShown) {
      rt.tagEl.style.display = '';
      rt._tagShown = true;
    }
    rt.tagEl.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    const near = Math.hypot(playerState.pos.x - rt.pos.x, playerState.pos.z - rt.pos.z) < 2.45;
    rt.tagEl.classList.toggle('is-near', near);
  }

  const bubble = $('bubble');
  if (!bubble) return;
  if (bubbleState && (timeNow > bubbleState.until || hideAll)) hideBubble();
  if (bubbleState) {
    const p = projectPoint(bubbleState.actor.pos.x, bubbleState.actor.tagY + 0.55, bubbleState.actor.pos.z);
    if (p) {
      bubble.style.left = p.x.toFixed(1) + 'px';
      bubble.style.top = p.y.toFixed(1) + 'px';
      bubble.classList.add('show');
    } else {
      bubble.classList.remove('show');
    }
  }
}

// ---------------------------------------------------------------------------
// Wedding ceremony
// ---------------------------------------------------------------------------
const CEREMONY_LEN = 6.4;
const CEREMONY_CAPTIONS = [
  { at: 0.0, text: 'Two hearts, one promise...' },
  { at: 1.1, text: 'Under the blossom arch, they promise forever.' },
  { at: 2.4, text: 'Do you take each other, in sunshine and in rain?' },
  { at: 3.5, text: '"I do!" ... "I do!"' },
  { at: 4.5, text: 'Happily married — sealed with a daisy!' },
];

function startCeremony(couple) {
  if (ceremony) return;
  const a = A.pets.get(couple.a);
  const b = A.pets.get(couple.b);
  if (!a || !b) return;
  if (state.coins < WEDDING_COST) {
    sound.play('error');
    toast(`A wedding costs ${WEDDING_COST} coins — sell a few more crops!`, 'warn', 'i-coin');
    return;
  }
  closeModal(true);
  clearKeys();
  playerState.target = null;
  playerState.chase = null;
  hideBubble();

  ceremony = {
    couple,
    a,
    b,
    t: 0,
    caption: -1,
    applied: false,
    finished: false,
    bellPlayed: false,
    fromA: { x: a.pos.x, z: a.pos.z },
    fromB: { x: b.pos.x, z: b.pos.z },
  };
  cam.cine = true;

  const overlay = $('ceremony');
  $('ceremony-title').innerHTML = `${esc(a.name)} <em>&amp;</em> ${esc(b.name)}`;
  $('ceremony-sub').textContent = 'Under the blossom arch, two hearts become one.';
  const cap = $('ceremony-caption');
  cap.textContent = CEREMONY_CAPTIONS[0].text;
  cap.classList.remove('swap');
  $('ceremony-flash').classList.remove('go');
  overlay.hidden = false;
  document.body.classList.add('in-ceremony');
  sound.play('wedding');
  refreshHUD();
  saveSoon();
}

function applyWedding(c) {
  if (!c || c.applied) return;
  c.applied = true;
  const couple = c.couple;
  couple.married = true;
  couple.weddingDay = state.day;
  state.stats.weddings += 1;
  state.coins = Math.max(0, state.coins - WEDDING_COST);

  addWeddingDaisy(c.a.entity);
  addWeddingDaisy(c.b.entity);
  arch.weddingHeart.visible = true;
  arch.bloomExtras.visible = true;

  $('ceremony-sub').textContent = 'Just married — forever begins today!';
  const flash = $('ceremony-flash');
  flash.classList.remove('go');
  void flash.offsetWidth;
  flash.classList.add('go');
  sound.play('weddingBell');
  setTimeout(() => sound.play('fanfare'), 520);
  heartShower(34);

  const cx = arch.center.x;
  const cz = arch.center.z + 1.0;
  const petalCols = ['#ffc4d8', '#ffe2ec', '#fff4f8', '#ffd98c', '#f7a8c4'];
  for (let i = 0; i < 26; i++) {
    spawnFloater(cx + rand(-2.6, 2.6), rand(2.4, 4.8), cz + rand(-0.5, 2.6), 'petal', pick(petalCols), {
      size: 0.22,
      rise: rand(-0.2, 0.5),
      life: rand(2.2, 3.4),
      spread: 0.3,
      drift: 0.8,
      gravity: 0.6,
      wobble: 0.5,
    });
  }
  for (let i = 0; i < 10; i++) {
    spawnFloater(cx + rand(-1.8, 1.8), rand(2.4, 4.6), cz + rand(0, 1.8), 'heart', pick(['#ff7a9c', '#ff9db5', '#ffd0dd']), {
      size: 0.34,
      rise: 0.7,
      life: 1.9,
      spread: 0.3,
      drift: 0.5,
      overlay: true,
    });
  }

  completeQuest('wedding');
  toast(`${c.a.name} & ${c.b.name} are married!`, 'success', 'i-ring');
  refreshHUD();
  saveSoon();
}

function finishCeremony() {
  if (!ceremony) return;
  const c = ceremony;
  applyWedding(c);
  c.finished = true;
  const overlay = $('ceremony');
  overlay.hidden = true;
  $('ceremony-flash').classList.remove('go');
  document.body.classList.remove('in-ceremony');

  const an = c.couple._anchor;
  if (an) {
    an.tx = arch.center.x;
    an.tz = arch.center.z + 2.95;
  }
  c.a.target = null;
  c.a.wait = rand(0.6, 1.6);
  c.a.hop = 0;
  c.a.moving = false;
  c.b.target = null;
  c.b.wait = rand(0.9, 2.0);
  c.b.hop = 0;
  c.b.moving = false;

  ceremony = null;
  cam.cine = false;
  refreshHUD();
  saveNow();
}

function skipCeremony() {
  if (!ceremony) return;
  finishCeremony();
}

function updateCeremony(dt) {
  if (!ceremony) return;
  const c = ceremony;
  c.t += dt;
  const tt = c.t;
  const S = arch.ceremonySpots;
  const ease = (x) => {
    const k = clamp(x, 0, 1);
    return k * k * (3 - 2 * k);
  };
  const w1 = ease(tt / 1.05);
  const w2 = ease((tt - 1.2) / 1.15);
  const ax = lerp(lerp(c.fromA.x, S.a.x, w1), S.closeA.x, w2);
  const az = lerp(lerp(c.fromA.z, S.a.z, w1), S.closeA.z, w2);
  const bx = lerp(lerp(c.fromB.x, S.b.x, w1), S.closeB.x, w2);
  const bz = lerp(lerp(c.fromB.z, S.b.z, w1), S.closeB.z, w2);

  const camX = arch.center.x + 2.35 + Math.sin(tt * 0.5) * 0.28;
  const camY = 3.35 + Math.sin(tt * 0.7) * 0.08;
  const camZ = arch.center.z + 7.7;
  const lookX = arch.center.x;
  const lookY = 1.95;
  const lookZ = arch.center.z + 0.55;
  cam.cinePos.set(camX, camY, camZ);
  cam.cineLook.set(lookX, lookY, lookZ);

  // Face targets
  let aFace = Math.atan2(bx - ax, bz - az);
  let bFace = Math.atan2(ax - bx, az - bz);
  const walking1 = tt < 1.15;
  const walking2 = tt >= 1.2 && tt < 2.4;
  if (walking1) {
    if (Math.hypot(S.a.x - ax, S.a.z - az) > 0.1) aFace = Math.atan2(S.a.x - ax, S.a.z - az);
    if (Math.hypot(S.b.x - bx, S.b.z - bz) > 0.1) bFace = Math.atan2(S.b.x - bx, S.b.z - bz);
  } else if (walking2) {
    if (Math.hypot(S.closeA.x - ax, S.closeA.z - az) > 0.08) aFace = Math.atan2(S.closeA.x - ax, S.closeA.z - az);
    if (Math.hypot(S.closeB.x - bx, S.closeB.z - bz) > 0.08) bFace = Math.atan2(S.closeB.x - bx, S.closeB.z - bz);
  }
  if (tt >= 3.15 && tt < 4.35) {
    aFace = Math.atan2(camX - ax, camZ - az);
    bFace = Math.atan2(camX - bx, camZ - bz);
  } else if (tt >= 4.35) {
    aFace = Math.atan2(camX - ax - 0.9, camZ - az);
    bFace = Math.atan2(camX - bx + 0.9, camZ - bz);
  }

  const hopK = tt > 4.35 ? Math.abs(Math.sin((tt - 4.35) * 5.2)) * 0.24 * Math.max(0, 1 - (tt - 4.35) / 1.5) : 0;

  const kFace = 1 - Math.exp(-dt * 7);
  c.a.facing = lerpAngle(c.a.facing, aFace, kFace);
  c.b.facing = lerpAngle(c.b.facing, bFace, kFace);
  c.a.pos.set(ax, 0, az);
  c.b.pos.set(bx, 0, bz);
  c.a.moving = walking1 || walking2;
  c.b.moving = walking1 || walking2;
  c.a.hop = hopK;
  c.b.hop = hopK;

  if (!c.bellPlayed && tt >= 0.85) {
    c.bellPlayed = true;
    sound.play('weddingBell');
  }

  // Captions
  let idx = 0;
  for (let i = 0; i < CEREMONY_CAPTIONS.length; i++) if (tt >= CEREMONY_CAPTIONS[i].at) idx = i;
  if (idx !== c.caption) {
    c.caption = idx;
    const cap = $('ceremony-caption');
    cap.textContent = CEREMONY_CAPTIONS[idx].text;
    cap.classList.remove('swap');
    void cap.offsetWidth;
    cap.classList.add('swap');
  }

  if (tt >= 4.5) applyWedding(c);
  if (tt >= CEREMONY_LEN) finishCeremony();
}

// ---------------------------------------------------------------------------
// Context prompt
// ---------------------------------------------------------------------------
function computePlotPrompt(plot, dist) {
  const d = state.plots[plot.index];
  const tool = state.selectedTool;
  const far = dist > 1.55;
  const mk = (action, label, iconId, enabled, extra = {}) => ({
    type: 'plot',
    plot,
    action,
    label,
    icon: iconId,
    enabled,
    far,
    hint: extra.hint || '',
    short: extra.short || 'Do',
  });

  if (d.state === 'wild') {
    if (tool === 'hoe') return mk('till', 'Till soil', 'i-hoe', true, { short: 'Till' });
    return mk('till', 'Till soil with Hoe', 'i-hoe', false, { hint: 'Select the Hoe (1) to till this wild plot.' });
  }

  if (d.state === 'tilled') {
    if (tool === 'seeds') {
      const crop = CROPS[state.selectedSeed];
      if ((state.seeds[state.selectedSeed] || 0) > 0) {
        return mk('plant', `Plant ${crop.name} seed`, 'i-seed', true, { short: 'Plant' });
      }
      return mk('plant', `No ${crop.name} seeds`, 'i-seed', false, {
        hint: `You are out of ${crop.name} seeds. Pick another seed or buy more at the Market.`,
      });
    }
    if (tool === 'hoe') {
      return mk('till', 'Soil is ready', 'i-hoe', false, { hint: 'This plot is already tilled. Switch to Seeds (2) to plant.' });
    }
    if (tool === 'water') {
      return mk('water', 'Nothing planted yet', 'i-water', false, { hint: 'Plant a seed here first, then water it.' });
    }
    return mk('harvest', 'Nothing to harvest', 'i-basket', false, { hint: 'Plant a seed here first.' });
  }

  const crop = CROPS[d.crop];
  if (!crop) return null;

  if (d.stage >= 3) {
    if (tool === 'harvest') return mk('harvest', `Harvest ${crop.name}`, 'i-basket', true, { short: 'Harvest' });
    return mk('harvest', `${crop.name} is ripe!`, 'i-basket', false, {
      hint: `Your ${crop.name} is ripe! Switch to Harvest (4) to pick it.`,
    });
  }

  if (tool === 'water') {
    if (d.watered) {
      const left = Math.max(1, Math.ceil((3 - d.stage - d.growth / STAGE_TIME) * STAGE_TIME));
      return mk('water', `${crop.name} is growing...`, 'i-water', false, {
        hint: `Already watered — it will be ripe in about ${left}s.`,
      });
    }
    return mk('water', `Water ${crop.name}`, 'i-water', true, { short: 'Water' });
  }
  if (tool === 'harvest') {
    return mk('harvest', `${crop.name} is still growing`, 'i-basket', false, {
      hint: `Ripe crops sparkle. Watered crops grow one stage every ${STAGE_TIME}s.`,
    });
  }
  if (tool === 'seeds') {
    return mk('plant', 'Already planted', 'i-seed', false, { hint: 'This plot already has a growing crop.' });
  }
  return mk('till', 'Crop is growing here', 'i-hoe', false, {
    hint: d.watered ? 'This crop is watered and growing nicely.' : 'Switch to the Watering Can (3) to water this crop.',
  });
}

function computePrompt() {
  if (ui.modal || sleeping || ceremony) return null;
  const px = playerState.pos.x;
  const pz = playerState.pos.z;

  // Nearest pal or baby
  let nearActor = null;
  let nearD = 2.15;
  for (const rt of allActors()) {
    const d = Math.hypot(rt.pos.x - px, rt.pos.z - pz);
    if (d < nearD) {
      nearD = d;
      nearActor = rt;
    }
  }
  if (nearActor) {
    const rt = nearActor;
    if (rt.kind === 'baby') {
      return { type: 'pet', rt, label: `Cuddle ${rt.name}`, icon: 'i-baby', enabled: true, short: 'Cuddle' };
    }
    if (timeNow - rt.lastPetTime < PET_COOLDOWN / 1000) {
      return {
        type: 'pet',
        rt,
        label: `${rt.name} is purring...`,
        icon: 'i-heart',
        enabled: false,
        hint: 'Give them a moment to enjoy the cuddles!',
        short: 'Pet',
      };
    }
    return { type: 'pet', rt, label: `Pet ${rt.name}`, icon: 'i-heart', enabled: true, short: 'Pet' };
  }

  // Hovered plot (desktop) takes priority while reasonably close
  if (hoverPlot) {
    const d = Math.hypot(hoverPlot.x - px, hoverPlot.z - pz);
    if (d < 3.6) return computePlotPrompt(hoverPlot, d);
  }

  const dMarket = Math.hypot(market.marketPoint.x - px, market.marketPoint.z - pz);
  if (dMarket < 2.7) return { type: 'market', label: 'Visit the Market', icon: 'i-shop', enabled: true, short: 'Shop' };
  const dHome = Math.hypot(cottage.homePoint.x - px, cottage.homePoint.z - pz);
  if (dHome < 2.8) return { type: 'sleep', label: 'Sleep until morning', icon: 'i-moon', enabled: true, short: 'Sleep' };
  const dArch = Math.hypot(arch.archPoint.x - px, arch.archPoint.z - pz);
  if (dArch < 3.1) {
    const ready = state.couples.some((c) => !c.married);
    return {
      type: 'arch',
      label: ready ? 'Plan a wedding at the arch' : 'Visit the Love Arch',
      icon: 'i-heart',
      enabled: true,
      short: 'Love',
    };
  }

  let np = null;
  let nd = 1.74;
  for (const plot of plots) {
    const d = Math.hypot(plot.x - px, plot.z - pz);
    if (d < nd) {
      nd = d;
      np = plot;
    }
  }
  if (np) return computePlotPrompt(np, nd);
  return null;
}

function renderPrompt(p) {
  const promptEl = $('prompt');
  const labelEl = $('prompt-label');
  const useEl = $('prompt-use');
  const actionBtn = $('action-btn');
  const actionUse = $('action-use');
  const actionLabel = $('action-label');
  if (!promptEl) return;
  if (!p) {
    if (lastPromptSig !== 'none') {
      lastPromptSig = 'none';
      promptEl.hidden = true;
      promptEl.classList.add('disabled');
      if (actionBtn) actionBtn.classList.add('is-idle');
      if (actionUse) actionUse.setAttribute('href', '#i-paw');
      if (actionLabel) actionLabel.textContent = 'Interact';
    }
    return;
  }
  const sig = `${p.label}|${p.icon}|${p.enabled ? 1 : 0}|${p.short || ''}`;
  if (sig === lastPromptSig) return;
  lastPromptSig = sig;
  promptEl.hidden = false;
  promptEl.classList.toggle('disabled', !p.enabled);
  if (labelEl) labelEl.textContent = p.label;
  if (useEl) useEl.setAttribute('href', '#' + p.icon);
  if (actionBtn) actionBtn.classList.toggle('is-idle', !p.enabled);
  if (actionUse) actionUse.setAttribute('href', '#' + (p.enabled ? p.icon : 'i-paw'));
  if (actionLabel) actionLabel.textContent = p.enabled ? p.short || 'Do' : 'Interact';
}

function updatePetPanel() {
  const el = $('pet-panel');
  if (!el) return;
  if (ui.modal || sleeping || ceremony) {
    if (!el.hidden) el.hidden = true;
    return;
  }
  let near = null;
  let nd = 3.2;
  for (const rt of A.pets.values()) {
    const d = Math.hypot(rt.pos.x - playerState.pos.x, rt.pos.z - playerState.pos.z);
    if (d < nd) {
      nd = d;
      near = rt;
    }
  }
  if (!near) {
    if (!el.hidden) el.hidden = true;
    return;
  }
  const def = PET_ROSTER.find((p) => p.id === near.id);
  const meta = SPECIES[near.species];
  const hearts = heartsOf(state.pets[near.id].friendship);
  const couple = coupleOfPet(near.id);
  const partner = couple ? A.pets.get(couple.a === near.id ? couple.b : couple.a) : null;
  let status = `Pet or treat to grow those hearts`;
  let love = false;
  if (couple) {
    love = true;
    status = couple.married ? `Married to ${partner ? partner.name : 'their love'}` : `Sweethearts with ${partner ? partner.name : 'their love'}`;
  } else if (hearts >= MAX_HEARTS) {
    love = true;
    status = 'Heart full — ready for love!';
  }
  const sig = `${near.id}|${hearts}|${status}`;
  if (el.dataset.sig !== sig) {
    el.dataset.sig = sig;
    el.innerHTML = `<span class="pet-panel-avatar" style="--tint:${def ? def.color : '#ffe0ea'}55">${avatarSvg(near.species)}</span>
      <div class="pet-panel-info">
        <div class="pet-panel-name"><strong>${esc(near.name)}</strong><small>${meta.label} · ${esc(meta.trait)}</small></div>
        <div class="hearts-row">${heartsHTML(hearts)}</div>
        <div class="pet-panel-status ${love ? 'is-love' : ''}">${esc(status)}</div>
      </div>`;
  }
  if (el.hidden) el.hidden = false;
}

function updatePrompt() {
  if (hoverPlotDirty) hoverPlotDirty = false;
  currentPrompt = computePrompt();
  updatePetPanel();
  const targetPlot = currentPrompt && currentPrompt.type === 'plot' ? currentPrompt.plot : null;
  const hoverOk = !ui.modal && !sleeping && !ceremony ? hoverPlot : null;
  for (const plot of plots) {
    const on = plot === targetPlot || plot === hoverOk;
    if (plot.highlight.visible !== on) plot.highlight.visible = on;
    if (on) {
      plot.highlight.material.color.set(plot === targetPlot ? '#fff2bd' : '#ffffff');
      const pulse = 1 + Math.sin(timeNow * 5.5 + plot.index) * 0.045;
      plot.highlight.scale.setScalar(pulse);
    }
  }
  renderPrompt(currentPrompt);
}

// ---------------------------------------------------------------------------
// Interaction trigger
// ---------------------------------------------------------------------------
function facePlayerToward(x, z) {
  playerState.facing = Math.atan2(x - playerState.pos.x, z - playerState.pos.z);
}

function startAction(onHit, dur = 0.44) {
  playerState.target = null;
  playerState.chase = null;
  playerState.action = { t: 0, dur, fired: false, onHit };
}

function triggerInteract(fromAuto = false, forcedPrompt = null) {
  if (ui.modal || sleeping || ceremony) return;
  if (playerState.action) return;
  const p = forcedPrompt || currentPrompt || computePrompt();
  if (!p) return;
  if (!p.enabled) {
    sound.play('error');
    hintToast(p.hint || 'Not quite ready yet!');
    return;
  }
  if (p.type === 'plot') {
    if (p.far && !fromAuto) {
      playerState.target = null;
      playerState.chase = { type: 'plot', plot: p.plot, auto: true };
      return;
    }
    const plot = p.plot;
    facePlayerToward(plot.x, plot.z);
    startAction(() => doPlotAction(p.action, plot));
    return;
  }
  if (p.type === 'pet') {
    const rt = p.rt;
    facePlayerToward(rt.pos.x, rt.pos.z);
    startAction(() => petAnimal(rt), rt.kind === 'baby' ? 0.34 : 0.38);
    return;
  }
  if (p.type === 'market') {
    openModal('market');
    return;
  }
  if (p.type === 'sleep') {
    startSleep();
    return;
  }
  if (p.type === 'arch') {
    openModal('love');
    return;
  }
}

// ---------------------------------------------------------------------------
// Sleeping into the next day
// ---------------------------------------------------------------------------
function startSleep() {
  if (sleeping || ceremony) return;
  sleeping = true;
  clearKeys();
  resetJoystickVisual();
  playerState.target = null;
  playerState.chase = null;
  hideBubble();
  hoverPlot = null;
  closeModal(true);

  const overlay = $('sleep-overlay');
  const titleEl = $('sleep-title');
  const subEl = $('sleep-sub');
  titleEl.textContent = 'Sweet dreams...';
  subEl.textContent = `Day ${state.day} is tucked in for the night`;
  overlay.classList.add('active');
  overlay.setAttribute('aria-hidden', 'false');
  sound.play('sleep');

  setTimeout(() => {
    if (!sleeping) return;
    state.day += 1;
    state.stats.days = state.day;

    // Watered crops gain one growth stage overnight
    for (const plot of plots) {
      const d = state.plots[plot.index];
      if (d.state !== 'planted' || !d.watered || d.stage >= 3) continue;
      d.growth += STAGE_TIME;
      while (d.growth >= STAGE_TIME && d.stage < 3) {
        d.growth -= STAGE_TIME;
        d.stage += 1;
      }
      if (d.stage >= 3) {
        d.stage = 3;
        d.growth = 0;
        sparkleBurst(plot.x, plot.z, 5, '#ffe27a', 0.9);
      }
      d.watered = false;
      refreshPlotVisual(plot);
    }

    // Little ones grow a touch each new day
    for (const rt of A.babies) {
      rt.baseScale = Math.min(0.66, rt.baseScale + 0.015);
      rt.entity.group.scale.setScalar(rt.baseScale);
      rt.tagY = 2.2 * rt.baseScale + 0.14;
    }

    refreshHUD();
    saveNow();
    titleEl.textContent = 'Good morning!';
    subEl.textContent = `Day ${state.day} — the farm is fresh and sunny`;

    setTimeout(() => {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
      setTimeout(() => {
        sleeping = false;
        toast(`Good morning! It's Day ${state.day}.`, 'success', 'i-sun');
      }, 480);
    }, 1150);
  }, 1550);
}

// ---------------------------------------------------------------------------
// Player movement & collision
// ---------------------------------------------------------------------------
const keys = new Set();
const joy = { active: false, pointerId: null, x: 0, y: 0 };

function clearKeys() {
  keys.clear();
}

function canStand(x, z) {
  if (x * x + z * z > 23.2 * 23.2) return false;
  const prx = POND.rx + 0.32;
  const prz = POND.rz + 0.32;
  const pn = ((x - POND.x) / prx) ** 2 + ((z - POND.z) / prz) ** 2;
  if (pn < 1) return false;
  for (const c of colliders) {
    const dx = x - c.x;
    const dz = z - c.z;
    const rr = c.r + 0.36;
    if (dx * dx + dz * dz < rr * rr) return false;
  }
  return true;
}

function updatePlayer(dt, t) {
  const p = playerState;

  if (p.action) {
    p.action.t += dt;
    if (!p.action.fired && p.action.t >= p.action.dur * 0.42) {
      p.action.fired = true;
      const cb = p.action.onHit;
      p.action.onHit = null;
      if (cb) cb();
    }
    if (p.action && p.action.t >= p.action.dur) p.action = null;
  }

  const active = !ui.modal && !sleeping && !ceremony;
  let ix = 0;
  let iy = 0;
  if (active) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) iy += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) iy -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
    ix += joy.x;
    iy += joy.y;
    const im = Math.hypot(ix, iy);
    if (im > 1) {
      ix /= im;
      iy /= im;
    }
  }
  // Small dead zone so a resting joystick doesn't drift
  if (Math.abs(ix) < 0.12) ix = 0;
  if (Math.abs(iy) < 0.12) iy = 0;
  const keyActive = active && (ix !== 0 || iy !== 0);

  let vx = 0;
  let vz = 0;
  let moving = false;
  const canMove = !p.action;

  if (canMove && active) {
    if (keyActive) {
      p.target = null;
      p.chase = null;
      const fX = -Math.sin(cam.yaw);
      const fZ = -Math.cos(cam.yaw);
      const rX = Math.cos(cam.yaw);
      const rZ = -Math.sin(cam.yaw);
      vx = (fX * iy + rX * ix) * PLAYER_SPEED;
      vz = (fZ * iy + rZ * ix) * PLAYER_SPEED;
      moving = true;
    } else if (p.chase) {
      const ch = p.chase;
      let tx;
      let tz;
      let stop;
      if (ch.type === 'pet') {
        tx = ch.rt.pos.x;
        tz = ch.rt.pos.z;
        stop = 1.55;
      } else {
        tx = ch.plot.x;
        tz = ch.plot.z;
        stop = 1.08;
      }
      const dx = tx - p.pos.x;
      const dz = tz - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d <= stop) {
        p.chase = null;
        if (ch.type === 'plot') {
          if (ch.auto) triggerInteract(true, computePlotPrompt(ch.plot, d));
        } else {
          triggerInteract(true, { type: 'pet', rt: ch.rt, enabled: true });
        }
      } else {
        const sp = Math.min(PLAYER_SPEED, d * 6 + 0.6);
        vx = (dx / d) * sp;
        vz = (dz / d) * sp;
        moving = true;
      }
    } else if (p.target) {
      const dx = p.target.x - p.pos.x;
      const dz = p.target.z - p.pos.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.14) {
        p.target = null;
      } else {
        const sp = Math.min(PLAYER_SPEED, d * 7 + 0.5);
        vx = (dx / d) * sp;
        vz = (dz / d) * sp;
        moving = true;
      }
    }
  }

  if (moving) {
    const nx = p.pos.x + vx * dt;
    const nz = p.pos.z + vz * dt;
    let movedX = false;
    let movedZ = false;
    if (canStand(nx, p.pos.z)) {
      p.pos.x = nx;
      movedX = true;
    }
    if (canStand(p.pos.x, nz)) {
      p.pos.z = nz;
      movedZ = true;
    }
    if (!movedX && !movedZ) {
      // Bumped into something — stop walking
      p.target = null;
      p.chase = null;
      moving = false;
    } else {
      const fdx = movedX ? vx : 0;
      const fdz = movedZ ? vz : 0;
      p.facing = lerpAngle(p.facing, Math.atan2(fdx, fdz), 1 - Math.exp(-dt * 13));
    }
  }

  p.moving = moving;
  player.root.position.set(p.pos.x, 0, p.pos.z);
  player.root.rotation.y = p.facing;
  posePlayer(player, t, moving, p.action ? Math.min(1, p.action.t / p.action.dur) : 0);
}

// ---------------------------------------------------------------------------
// Camera
// ---------------------------------------------------------------------------
const _camWanted = new THREE.Vector3();
const _camDesired = new THREE.Vector3();

function computeFollowCamera(out) {
  const aspect = camera.aspect || 1;
  const fit = aspect < 0.72 ? 1.34 : aspect < 0.95 ? 1.16 : 1;
  const dist = cam.dist * fit;
  const cp = Math.cos(cam.pitch);
  const sp = Math.sin(cam.pitch);
  out.set(
    cam.target.x + Math.sin(cam.yaw) * cp * dist,
    Math.max(1.1, cam.target.y + sp * dist),
    cam.target.z + Math.cos(cam.yaw) * cp * dist
  );
  return out;
}

function placeCameraImmediate() {
  cam.target.set(playerState.pos.x, 1.45, playerState.pos.z);
  cam.lookActual.copy(cam.target);
  computeFollowCamera(_camDesired);
  camera.position.copy(_camDesired);
  camera.lookAt(cam.lookActual);
  camera.updateMatrixWorld();
}

function updateCamera(dt) {
  if (cam.cine && ceremony) {
    const k = 1 - Math.exp(-dt * 1.9);
    camera.position.lerp(cam.cinePos, k);
    cam.lookActual.lerp(cam.cineLook, k);
    camera.lookAt(cam.lookActual);
  } else {
    cam.dist = lerp(cam.dist, cam.distTarget, 1 - Math.exp(-dt * 8));
    _camWanted.set(playerState.pos.x, 1.45, playerState.pos.z);
    cam.target.lerp(_camWanted, 1 - Math.exp(-dt * 9));
    computeFollowCamera(_camDesired);
    const kp = 1 - Math.exp(-dt * 9);
    camera.position.x = lerp(camera.position.x, _camDesired.x, kp);
    camera.position.y = lerp(camera.position.y, _camDesired.y, kp);
    camera.position.z = lerp(camera.position.z, _camDesired.z, kp);
    cam.lookActual.lerp(cam.target, 1 - Math.exp(-dt * 11));
    camera.lookAt(cam.lookActual);
  }
  camera.updateMatrixWorld();
}

// ---------------------------------------------------------------------------
// Tool / seed selection
// ---------------------------------------------------------------------------
function setTool(id) {
  if (!TOOLS.some((t) => t.id === id)) return;
  state.selectedTool = id;
  setPlayerTool(player, id);
  updateDock();
  markPlotsDirty();
  sound.play('click');
  saveSoon();
}

function selectSeed(id) {
  if (!CROP_ORDER.includes(id)) return;
  state.selectedSeed = id;
  state.selectedTool = 'seeds';
  setPlayerTool(player, 'seeds');
  updateDock();
  markPlotsDirty();
  sound.play('click');
  saveSoon();
}

// ---------------------------------------------------------------------------
// Pointer input: orbit camera, click-to-walk, tap-to-interact
// ---------------------------------------------------------------------------
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
const pointers = new Map();
let dragInfo = null;
let pinchInfo = null;
let hoverPending = null;

function setRayFromClient(cx, cy) {
  const rect = canvas.getBoundingClientRect();
  ndc.x = ((cx - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((cy - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
}

function handleCanvasClick(cx, cy) {
  if (ui.modal || sleeping || ceremony) return;
  setRayFromClient(cx, cy);

  const roots = allActors().map((rt) => rt.entity.group);
  const actorHits = raycaster.intersectObjects(roots, true);
  const plotHits = raycaster.intersectObjects(hitMeshes, false);

  let actorHit = null;
  if (actorHits.length) {
    let o = actorHits[0].object;
    while (o && !o.userData.actor) o = o.parent;
    if (o && o.userData.actor) actorHit = { rt: o.userData.actor, dist: actorHits[0].distance };
  }
  const plotHit = plotHits.length ? plotHits[0] : null;

  if (actorHit && (!plotHit || actorHit.dist <= plotHit.distance + 0.25)) {
    playerState.target = null;
    playerState.chase = { type: 'pet', rt: actorHit.rt };
    return;
  }
  if (plotHit && plotHit.object.userData.plotIndex != null) {
    const plot = plots[plotHit.object.userData.plotIndex];
    if (plot) {
      playerState.target = null;
      playerState.chase = { type: 'plot', plot, auto: true };
      return;
    }
  }

  const pt = new THREE.Vector3();
  if (raycaster.ray.intersectPlane(groundPlane, pt)) {
    const r = Math.hypot(pt.x, pt.z);
    if (r > 24.5) return;
    if (r > 22.8) {
      pt.x *= 22.8 / r;
      pt.z *= 22.8 / r;
    }
    if (pt.x * pt.x + pt.z * pt.z > 23.2 * 23.2) return;
    playerState.chase = null;
    playerState.target = { x: pt.x, z: pt.z };
    spawnFloater(pt.x, 0.28, pt.z, 'sparkle', '#fff4c9', {
      size: 0.28,
      rise: 0.45,
      life: 0.5,
      spread: 0.05,
      drift: 0.15,
      gravity: 0,
    });
  }
}

function updateHoverFromPointer(cx, cy) {
  if (!camera) return;
  setRayFromClient(cx, cy);
  const hits = raycaster.intersectObjects(hitMeshes, false);
  if (hits.length && hits[0].object.userData.plotIndex != null) {
    const plot = plots[hits[0].object.userData.plotIndex];
    if (plot && Math.hypot(plot.x - playerState.pos.x, plot.z - playerState.pos.z) < 3.8) {
      hoverPlot = plot;
      return;
    }
  }
  hoverPlot = null;
}

function bindCanvasInput() {
  canvas.addEventListener('pointerdown', (e) => {
    if (ui.modal || sleeping || ceremony) return;
    unlockAudio();
    if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 2) return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      dragInfo = {
        id: e.pointerId,
        sx: e.clientX,
        sy: e.clientY,
        lastX: e.clientX,
        lastY: e.clientY,
        moved: false,
        t0: performance.now(),
        button: e.button,
      };
      pinchInfo = null;
    } else if (pointers.size === 2) {
      const arr = [...pointers.values()];
      pinchInfo = {
        d: Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y) || 1,
        dist: cam.distTarget,
      };
      if (dragInfo) dragInfo.moved = true;
      canvas.classList.remove('is-dragging');
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pinchInfo && pointers.size >= 2) {
      const arr = [...pointers.values()];
      const d = Math.hypot(arr[0].x - arr[1].x, arr[0].y - arr[1].y) || 1;
      cam.distTarget = clamp((pinchInfo.dist * pinchInfo.d) / d, cam.minDist, cam.maxDist);
      return;
    }

    if (dragInfo && e.pointerId === dragInfo.id) {
      const dx = e.clientX - dragInfo.lastX;
      const dy = e.clientY - dragInfo.lastY;
      dragInfo.lastX = e.clientX;
      dragInfo.lastY = e.clientY;
      const total = Math.hypot(e.clientX - dragInfo.sx, e.clientY - dragInfo.sy);
      if (!dragInfo.moved && total > 7) {
        dragInfo.moved = true;
        canvas.classList.add('is-dragging');
        hoverPlot = null;
      }
      if (dragInfo.moved) {
        cam.yaw -= dx * 0.0062;
        cam.pitch = clamp(cam.pitch + dy * 0.004, cam.minPitch, cam.maxPitch);
      }
      return;
    }

    if (e.pointerType === 'mouse' && !ui.modal && !sleeping && !ceremony && !ceremony) {
      hoverPending = { x: e.clientX, y: e.clientY };
    }
  });

  const finishPointer = (e) => {
    const wasTracked = pointers.has(e.pointerId);
    pointers.delete(e.pointerId);

    if (pinchInfo && pointers.size < 2) pinchInfo = null;

    if (dragInfo && e.pointerId === dragInfo.id) {
      const info = dragInfo;
      dragInfo = null;
      canvas.classList.remove('is-dragging');
      const dt = performance.now() - info.t0;
      if (wasTracked && !info.moved && dt < 550 && info.button === 0 && e.type === 'pointerup') {
        const upX = Number.isFinite(e.clientX) && e.clientX !== 0 ? e.clientX : info.sx;
        const upY = Number.isFinite(e.clientY) && e.clientY !== 0 ? e.clientY : info.sy;
        handleCanvasClick(upX, upY);
      }
    }
  };
  canvas.addEventListener('pointerup', finishPointer);
  canvas.addEventListener('pointercancel', finishPointer);
  canvas.addEventListener('pointerleave', () => {
    hoverPlot = null;
  });
  canvas.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') hoverPending = { x: e.clientX, y: e.clientY };
  });

  canvas.addEventListener(
    'wheel',
    (e) => {
      if (ui.modal || sleeping || ceremony) return;
      e.preventDefault();
      cam.distTarget = clamp(cam.distTarget + e.deltaY * 0.0055, cam.minDist, cam.maxDist);
    },
    { passive: false }
  );
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
}

// ---------------------------------------------------------------------------
// Joystick
// ---------------------------------------------------------------------------
function resetJoystickVisual() {
  joy.active = false;
  joy.pointerId = null;
  joy.x = 0;
  joy.y = 0;
  const el = $('joystick');
  const knob = $('joy-knob');
  if (el) el.classList.remove('active');
  if (knob) knob.style.transform = 'translate(0px, 0px)';
}

function bindJoystick() {
  const el = $('joystick');
  const knob = $('joy-knob');
  if (!el || !knob) return;

  const update = (e) => {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const maxR = r.width * 0.34;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joy.x = dx / maxR;
    joy.y = -dy / maxR;
    knob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };

  el.addEventListener('pointerdown', (e) => {
    if (ui.modal || sleeping || ceremony) return;
    e.preventDefault();
    unlockAudio();
    joy.active = true;
    joy.pointerId = e.pointerId;
    el.classList.add('active');
    try {
      el.setPointerCapture(e.pointerId);
    } catch {
      /* ignore */
    }
    update(e);
  });
  el.addEventListener('pointermove', (e) => {
    if (!joy.active || e.pointerId !== joy.pointerId) return;
    e.preventDefault();
    update(e);
  });
  const end = (e) => {
    if (!joy.active || e.pointerId !== joy.pointerId) return;
    resetJoystickVisual();
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
  el.addEventListener('lostpointercapture', end);
}

// ---------------------------------------------------------------------------
// Keyboard
// ---------------------------------------------------------------------------
function onKeyDown(e) {
  unlockAudio();
  const code = e.code;

  if (code === 'Escape') {
    if (ceremony) {
      skipCeremony();
      e.preventDefault();
      return;
    }
    if (ui.modal) {
      closeModal();
      e.preventDefault();
      return;
    }
  }

  if (ui.modal || ceremony || sleeping) return;

  if (code === 'KeyW' || code === 'KeyA' || code === 'KeyS' || code === 'KeyD' || code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') {
    keys.add(code);
    e.preventDefault();
    return;
  }
  if (code === 'KeyE' || code === 'Space' || code === 'Enter') {
    const tgt = e.target;
    if ((code === 'Space' || code === 'Enter') && tgt && tgt.closest && tgt.closest('button')) return;
    e.preventDefault();
    if (e.repeat) return;
    triggerInteract();
    return;
  }
  if (e.repeat) return;
  if (code === 'Digit1' || code === 'Numpad1') setTool('hoe');
  else if (code === 'Digit2' || code === 'Numpad2') setTool('seeds');
  else if (code === 'Digit3' || code === 'Numpad3') setTool('water');
  else if (code === 'Digit4' || code === 'Numpad4') setTool('harvest');
}

function onKeyUp(e) {
  keys.delete(e.code);
}

// ---------------------------------------------------------------------------
// Modal shell
// ---------------------------------------------------------------------------
function modalHead({ kicker, kickerIcon, title, sub, coins = false }) {
  return `<header class="modal-head">
    <div class="modal-head-main">
      <span class="modal-kicker">${icon(kickerIcon)} ${esc(kicker)}</span>
      <h2 class="modal-title">${esc(title)}</h2>
      <p class="modal-sub">${esc(sub)}</p>
    </div>
    <div class="modal-head-side">
      ${coins ? `<span class="modal-coins">${icon('i-coin')} ${state.coins}</span>` : ''}
      <button class="modal-close" type="button" data-action="close" aria-label="Close">${icon('i-close')}</button>
    </div>
  </header>`;
}

function openModal(kind) {
  if (ceremony || sleeping) return;
  if (!['market', 'love', 'journal', 'help'].includes(kind)) return;
  if (ui.modal === kind) return;
  if (kind === 'love') {
    ui.loveSelection = [];
    sanitizeSelection();
  }
  ui.confirmReset = false;
  clearTimeout(ui.resetTimer);
  ui.modal = kind;
  clearKeys();
  resetJoystickVisual();
  hideBubble();
  playerState.target = null;
  playerState.chase = null;
  hoverPlot = null;
  renderModal(false);
  sound.play('open');
  markPlotsDirty();
}

function closeModal(silent = false) {
  if (!ui.modal) return;
  ui.modal = null;
  ui.confirmReset = false;
  ui.loveSelection = [];
  clearTimeout(ui.resetTimer);
  const root = $('modal-root');
  if (root) {
    root.hidden = true;
    root.innerHTML = '';
  }
  if (!silent) sound.play('close');
  markPlotsDirty();
  refreshHUD();
}

function rerenderModal(keepScroll = true) {
  if (!ui.modal) return;
  renderModal(keepScroll);
}

function renderModal(keepScroll = true) {
  const root = $('modal-root');
  if (!root) return;
  if (!ui.modal) {
    root.hidden = true;
    root.innerHTML = '';
    return;
  }
  let scroll = 0;
  if (keepScroll) {
    const prev = root.querySelector('.modal-body');
    if (prev) scroll = prev.scrollTop;
  }
  let html = '';
  if (ui.modal === 'market') html = marketModalHTML();
  else if (ui.modal === 'love') html = loveModalHTML();
  else if (ui.modal === 'journal') html = journalModalHTML();
  else if (ui.modal === 'help') html = helpModalHTML();
  root.innerHTML = html;
  root.hidden = false;
  const body = root.querySelector('.modal-body');
  if (body) body.scrollTop = scroll;
}

// ---------------------------------------------------------------------------
// Market
// ---------------------------------------------------------------------------
function marketModalHTML() {
  const seedRows = CROP_ORDER.map((id) => {
    const c = CROPS[id];
    const p5 = c.seedPrice * 4;
    return `<div class="item-row">
      <span class="item-ico" style="--c:${c.color}">${icon('crop-' + id)}</span>
      <div class="item-info"><strong>${c.name} seeds</strong><small>Ripe in ${STAGE_TIME * 3}s · sells for <b>${c.sellPrice}c</b> · have ${state.seeds[id]}</small></div>
      <div class="item-actions">
        <button class="btn green tiny" type="button" data-action="buy-seed" data-crop="${id}" data-qty="1" ${state.coins < c.seedPrice ? 'disabled' : ''}>Buy 1 · ${c.seedPrice}c</button>
        <button class="btn tiny" type="button" data-action="buy-seed" data-crop="${id}" data-qty="5" ${state.coins < p5 ? 'disabled' : ''}>Buy 5 · ${p5}c</button>
      </div>
    </div>`;
  }).join('');

  const basketTotal = CROP_ORDER.reduce((sum, id) => sum + (state.basket[id] || 0) * CROPS[id].sellPrice, 0);
  const basketRows = CROP_ORDER.map((id) => {
    const c = CROPS[id];
    const n = state.basket[id] || 0;
    const yieldText = c.yieldMax > c.yieldMin ? `${c.yieldMin}-${c.yieldMax}` : String(c.yieldMin);
    return `<div class="item-row">
      <span class="item-ico" style="--c:${c.color}">${icon('crop-' + id)}</span>
      <div class="item-info"><strong>${c.name}</strong><small>In basket: <b>${n}</b> · ${c.sellPrice}c each · yields ${yieldText} per crop</small></div>
      <div class="item-actions">
        <button class="btn gold tiny" type="button" data-action="sell-crop" data-crop="${id}" data-all="0" ${n <= 0 ? 'disabled' : ''}>Sell 1 · ${c.sellPrice}c</button>
        <button class="btn tiny" type="button" data-action="sell-crop" data-crop="${id}" data-all="1" ${n <= 0 ? 'disabled' : ''}>Sell all · ${n * c.sellPrice}c</button>
      </div>
    </div>`;
  }).join('');

  const totalSeeds = CROP_ORDER.reduce((sum, id) => sum + (state.seeds[id] || 0), 0);

  return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Farmers Market">
    ${modalHead({
      kicker: 'Petalbrook Market',
      kickerIcon: 'i-shop',
      title: "Farmers' Market",
      sub: 'Fresh seeds, fair prices, and a cheerful shopkeeper.',
      coins: true,
    })}
    <div class="modal-body">
      <div class="market-grid">
        <div class="panel-box">
          <h3>${icon('i-seed')} Seeds</h3>
          <p class="panel-note">Plant seeds in tilled soil, then water them. Each crop ripens in three growth stages.</p>
          <div class="item-list">${seedRows}</div>
        </div>
        <div class="panel-box">
          <h3>${icon('i-basket')} Harvest Basket</h3>
          <p class="panel-note">Sell what you have harvested. Ripe crops glimmer in the field — pick them with the Harvest basket.</p>
          <div class="item-list">${basketRows}</div>
        </div>
      </div>
      <div class="market-foot">
        <span>${icon('i-leaf')} Five-seed bundles are buy four, get one free!</span>
        <span>${icon('i-coin')} Basket value: ${basketTotal}c · Seed pouch: ${totalSeeds} seeds</span>
      </div>
    </div>
  </section></div>`;
}

function buySeeds(id, qty) {
  const crop = CROPS[id];
  if (!crop || (qty !== 1 && qty !== 5)) return;
  const price = crop.seedPrice * (qty === 5 ? 4 : qty);
  if (state.coins < price) {
    sound.play('error');
    toast('Not enough coins — sell some crops first!', 'warn', 'i-coin');
    return;
  }
  state.coins -= price;
  state.seeds[id] = (state.seeds[id] || 0) + qty;
  if ((state.seeds[state.selectedSeed] || 0) <= 0) state.selectedSeed = id;
  sound.play('buy');
  toast(`Bought ${qty} ${crop.name} seed${qty > 1 ? 's' : ''} · -${price}c`, 'success', 'crop-' + id);
  refreshHUD();
  rerenderModal(true);
  saveSoon();
}

function sellCrops(id, all) {
  const crop = CROPS[id];
  if (!crop) return;
  const have = state.basket[id] || 0;
  const qty = all ? have : Math.min(1, have);
  if (qty <= 0) return;
  const gain = qty * crop.sellPrice;
  state.basket[id] -= qty;
  state.coins += gain;
  state.stats.earned += gain;
  sound.play('sell');
  toast(`Sold ${qty} ${crop.name}${qty > 1 ? 's' : ''} · +${gain}c`, 'success', 'i-coin');
  refreshHUD();
  rerenderModal(true);
  saveSoon();
}

// ---------------------------------------------------------------------------
// Love & family
// ---------------------------------------------------------------------------
function palCardHTML(def) {
  const meta = SPECIES[def.species];
  const fr = state.pets[def.id].friendship;
  const hearts = heartsOf(fr);
  const full = hearts >= MAX_HEARTS;
  const couple = coupleOfPet(def.id);
  const selected = !couple && ui.loveSelection.includes(def.id);
  const selectable = full && !couple;
  const tag = couple
    ? `<span class="ready-tag" style="background:#fff0c9;color:#a46912">${couple.married ? 'Married' : 'Sweethearts'}</span>`
    : full
      ? `<span class="ready-tag">Ready</span>`
      : '';
  const treatLabel = full ? `${icon('item-treat')} Hearts are full` : `${icon('item-treat')} Give treat · ${TREAT_PRICE}c`;
  return `<div class="pal-card ${full ? 'is-full' : ''} ${selected ? 'selected' : ''}">
    <button class="pal-main" type="button" data-action="select-pal" data-pet="${def.id}" aria-pressed="${selected}">
      <span class="pal-avatar" style="--tint:${def.color}55">${avatarSvg(def.species)}</span>
      <span class="pal-info">
        <span class="pal-name">${esc(def.name)} ${tag}</span>
        <span class="pal-species">${meta.label} · ${meta.trait}</span>
        <span class="hearts-row">${heartsHTML(hearts)}<small>${fr}/100</small></span>
      </span>
      ${selectable ? `<span class="select-dot">${icon('i-check')}</span>` : `<span class="select-dot" style="visibility:hidden"></span>`}
    </button>
    <div class="pal-actions">
      <button class="btn tiny rose" type="button" data-action="treat-pet" data-pet="${def.id}" ${full || state.coins < TREAT_PRICE ? 'disabled' : ''}>${treatLabel}</button>
    </div>
  </div>`;
}

function coupleCardHTML(c, idx) {
  const a = A.pets.get(c.a);
  const b = A.pets.get(c.b);
  if (!a || !b) return '';
  const canWed = !c.married;
  const canBaby = c.married && c.children.length < MAX_CHILDREN;
  let actions = '';
  if (canWed) {
    actions = `<button class="btn gold small" type="button" data-action="wed" data-couple="${idx}" ${state.coins < WEDDING_COST ? 'disabled' : ''}>${icon('i-ring')} Plan wedding · ${WEDDING_COST}c</button>`;
  } else if (canBaby) {
    actions = `<button class="btn rose small" type="button" data-action="baby" data-couple="${idx}">${icon('i-baby')} Welcome a baby</button>`;
  } else {
    actions = `<span class="couple-note">Family complete — ${c.children.length} little ${c.children.length === 1 ? 'one' : 'ones'}!</span>`;
  }
  const childrenRow = c.married
    ? `<div class="children-row">
        <span class="children-label">Children</span>
        ${c.children.length
          ? c.children.map((ch) => `<span class="child-chip">${avatarSvg(ch.species, 'child-avatar')}${esc(ch.name)}</span>`).join('')
          : `<span class="couple-note">No little ones yet</span>`}
      </div>`
    : '';
  return `<div class="couple-card ${c.married ? 'married' : ''}">
    <div class="couple-head">
      <span class="couple-avatar" style="--tint:${a.color}55">${avatarSvg(a.species)}</span>
      <span class="couple-link">${icon(c.married ? 'i-ring' : 'i-heart')}</span>
      <span class="couple-avatar" style="--tint:${b.color}55">${avatarSvg(b.species)}</span>
      <div class="couple-names">
        <strong>${esc(a.name)} &amp; ${esc(b.name)}</strong>
        <span class="couple-status">${c.married ? `Married on Day ${c.weddingDay}` : `Sweethearts since Day ${c.since}`}</span>
      </div>
    </div>
    <div class="couple-actions">${actions}</div>
    ${childrenRow}
  </div>`;
}

function loveModalHTML() {
  sanitizeSelection();
  const marriedCount = state.couples.filter((c) => c.married).length;
  const babyCount = state.couples.reduce((n, c) => n + c.children.length, 0);
  const palCards = PET_ROSTER.map((def) => palCardHTML(def)).join('');
  const sel = ui.loveSelection.map((id) => A.pets.get(id)?.name).filter(Boolean);
  let matchText = 'Pick two full-heart pals to <strong>match</strong>.';
  if (sel.length === 1) matchText = `<strong>${esc(sel[0])}</strong> is ready — choose one more full-heart pal.`;
  else if (sel.length === 2) matchText = `<strong>${esc(sel[0])}</strong> &amp; <strong>${esc(sel[1])}</strong> look smitten!`;
  const readyCount = PET_ROSTER.filter((p) => eligibleForLove(p.id)).length;
  const family = state.couples.length
    ? state.couples.map((c, i) => coupleCardHTML(c, i)).join('')
    : `<div class="empty-state">${icon('i-hearts')}<strong>No sweethearts yet</strong><span>Fill two pals to four hearts, then select both here to match them. Sweethearts can plan a wedding under the blossom arch.</span></div>`;

  return `<div class="modal-backdrop" data-action="backdrop"><section class="modal" role="dialog" aria-modal="true" aria-label="Love and Family">
    ${modalHead({
      kicker: 'Love & Family',
      kickerIcon: 'i-hearts',
      title: 'Hearts & Homes',
      sub: 'Raise hearts, match sweethearts, and grow your family.',
      coins: true,
    })}
    <div class="modal-body">
      <div class="love-layout">
        <div class="love-col">
          <div class="section-head">
            <h3>${icon('i-heart')} Pals</h3>
            <span class="section-note">${readyCount} ready to match · pet pals with E or treat them here</span>
          </div>
          <div class="match-bar">
            <div class="match-info">${matchText}</div>
            <button class="btn rose small" type="button" data-action="match" ${ui.loveSelection.length === 2 ? '' : 'disabled'}>${icon('i-hearts')} Match them</button>
          </div>
          <div class="pal-grid">${palCards}</div>
        </div>
        <div class="love-col">
          <div class="section-head">
            <h3>${icon('i-ring')} Couples &amp; Families</h3>
            <span class="section-note">${marriedCount} married · ${babyCount} ${babyCount === 1 ? 'baby' : 'babies'}</span>
          </div>
          <div class="family-list">${family}</div>
          ${state.couples.length ? `<p class="section-note" style="margin:0">Weddings cost ${WEDDING_COST} coins under the blossom arch. Married couples can welcome up to ${MAX_CHILDREN} babies.</p>` : ''}
        </div>
      </div>
    </div>
  </section></div>`;
}

// ---------------------------------------------------------------------------
// Journal
// ---------------------------------------------------------------------------
function journalModalHTML() {
  const done = QUESTS.filter((q) => state.quests[q.id]).length;
  const fullPals = PET_ROSTER.filter((p) => heartsOf(state.pets[p.id].friendship) >= MAX_HEARTS).length;
  const totalCrops = CROP_ORDER.reduce((n, id) => n + (state.basket[id] || 0), 0);
  const marriages = state.couples.filter((c) => c.married).length;
  return `<div class="modal-backdrop" data-action="backdrop"><section class="modal is-narrow" role="dialog" aria-modal="true" aria-label="Farm Journal">
    ${modalHead({
      kicker: 'Farm Journal',
      kickerIcon: 'i-book',
      title: 'Petalbrook Diary',
      sub: "Everything you've grown and everyone you love.",
    })}
    <div class="modal-body">
      <div class="stat-grid">
        <div class="stat-tile">${icon('i-sun')}<b>${state.day}</b><span>Days</span></div>
        <div class="stat-tile">${icon('i-basket')}<b>${state.stats.harvested}</b><span>Crops picked</span></div>
        <div class="stat-tile">${icon('i-heart')}<b>${fullPals}/${PET_ROSTER.length}</b><span>Full hearts</span></div>
        <div class="stat-tile">${icon('i-ring')}<b>${marriages}</b><span>Weddings</span></div>
      </div>
      <div class="stat-grid">
        <div class="stat-tile">${icon('i-coin')}<b>${state.stats.earned}</b><span>Coins earned</span></div>
        <div class="stat-tile">${icon('item-treat')}<b>${state.stats.treats}</b><span>Treats shared</span></div>
        <div class="stat-tile">${icon('i-baby')}<b>${state.stats.babies}</b><span>Babies</span></div>
        <div class="stat-tile">${icon('i-leaf')}<b>${totalCrops}</b><span>In basket</span></div>
      </div>
      <div class="journal-section">
        <h3>${icon('i-leaf')} Journal Goals <span class="quest-count" style="margin-left:auto">${done}/${TOTAL_QUESTS}</span></h3>
        <div class="journal-quests">${QUESTS.map((q) => journalItemHTML(q, Boolean(state.quests[q.id]))).join('')}</div>
      </div>
      <div class="journal-foot">
        <small>Progress saves automatically on this device.</small>
        <button class="btn danger small ${ui.confirmReset ? 'confirming' : ''}" type="button" data-action="reset-save">${ui.confirmReset ? 'Tap again to erase everything' : 'Start a new farm'}</button>
      </div>
    </div>
  </section></div>`;
}

function handleResetSave() {
  if (!ui.confirmReset) {
    ui.confirmReset = true;
    sound.play('click');
    clearTimeout(ui.resetTimer);
    ui.resetTimer = setTimeout(() => {
      ui.confirmReset = false;
      if (ui.modal === 'journal') rerenderModal(true);
    }, 3500);
    rerenderModal(true);
    return;
  }
  ui.confirmReset = false;
  clearTimeout(ui.resetTimer);
  resetGame();
}

// ---------------------------------------------------------------------------
// Help
// ---------------------------------------------------------------------------
function helpModalHTML() {
  return `<div class="modal-backdrop" data-action="backdrop"><section class="modal is-narrow" role="dialog" aria-modal="true" aria-label="How to play">
    ${modalHead({
      kicker: 'How to Play',
      kickerIcon: 'i-help',
      title: 'A Cozy Little Guide',
      sub: 'Five minutes to learn, a forever farm to love.',
    })}
    <div class="modal-body">
      <div class="help-grid">
        <div class="help-card">
          <h3>${icon('i-leaf')} Farming</h3>
          <ul>${QUICK_HELP.farm.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
        <div class="help-card love">
          <h3>${icon('i-heart')} Love &amp; Family</h3>
          <ul>${QUICK_HELP.love.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="panel-box">
        <h3>${icon('i-help')} Controls</h3>
        <dl class="help-keys">
          <dt><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd></dt><dd>Walk around the farm (or use the joystick on touch screens)</dd>
          <dt>Click / Tap</dt><dd>Click the ground to walk, or click a plot or pal to walk over and interact</dd>
          <dt>Drag</dt><dd>Drag to orbit the camera · scroll or pinch to zoom</dd>
          <dt><kbd>E</kbd> / <kbd>Space</kbd></dt><dd>Interact with whatever the prompt shows</dd>
          <dt><kbd>1</kbd>–<kbd>4</kbd></dt><dd>Pick the Hoe, Seeds, Watering Can, or Harvest basket</dd>
          <dt><kbd>Esc</kbd></dt><dd>Close a window or skip the wedding celebration</dd>
        </dl>
      </div>
      <p class="help-links" style="margin:0"><b>Daily rhythm:</b> water crops so they grow, sell harvests at the Market, pet pals and share treats until their hearts fill, then match sweethearts, plan a wedding, and welcome babies. Sleep at the cottage door to start a new day — watered crops grow overnight too.</p>
    </div>
  </section></div>`;
}

// ---------------------------------------------------------------------------
// Modal click handling
// ---------------------------------------------------------------------------
function onModalClick(e) {
  if (!ui.modal) return;
  const el = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'backdrop') {
    if (e.target === el) closeModal();
    return;
  }
  switch (action) {
    case 'close':
      closeModal();
      break;
    case 'buy-seed':
      buySeeds(el.dataset.crop, Number(el.dataset.qty));
      break;
    case 'sell-crop':
      sellCrops(el.dataset.crop, el.dataset.all === '1');
      break;
    case 'select-pal':
      toggleLoveSelection(el.dataset.pet);
      break;
    case 'treat-pet':
      giveTreat(el.dataset.pet);
      break;
    case 'match':
      matchSelected();
      break;
    case 'wed': {
      const couple = state.couples[Number(el.dataset.couple)];
      if (couple) startCeremony(couple);
      break;
    }
    case 'baby':
      addBabyToFamily(Number(el.dataset.couple));
      break;
    case 'reset-save':
      handleResetSave();
      break;
    default:
      break;
  }
}

// ---------------------------------------------------------------------------
// Fresh start
// ---------------------------------------------------------------------------
function resetGame() {
  closeModal(true);
  if (ceremony) {
    const overlay = $('ceremony');
    if (overlay) overlay.hidden = true;
    const flash = $('ceremony-flash');
    if (flash) flash.classList.remove('go');
    document.body.classList.remove('in-ceremony');
    ceremony = null;
    cam.cine = false;
  }
  hideBubble();
  hoverPlot = null;
  clearKeys();
  resetJoystickVisual();

  const fresh = defaultState();
  state.day = fresh.day;
  state.coins = fresh.coins;
  state.selectedTool = fresh.selectedTool;
  state.selectedSeed = fresh.selectedSeed;
  state.seeds = fresh.seeds;
  state.basket = fresh.basket;
  state.plots = fresh.plots;
  state.quests = fresh.quests;
  state.pets = fresh.pets;
  state.couples = fresh.couples;
  state.stats = fresh.stats;
  state.sound = true;
  state.hintHidden = false;

  for (const plot of plots) {
    if (plot.cropModel) {
      plot.cropSlot.remove(plot.cropModel.group);
      plot.cropModel = null;
    }
    refreshPlotVisual(plot);
  }
  rebuildActors();
  setPlayerTool(player, state.selectedTool);

  // Back to the sunny start beside the field with a fresh camera
  placePlayerAtStart();

  sound.setEnabled(true);
  applySoundState();
  refreshHUD();
  saveNow();
  toast('A fresh start at Petalbrook Farm!', 'success', 'i-leaf');
}

// ---------------------------------------------------------------------------
// HUD bindings & global events
// ---------------------------------------------------------------------------
function bindHud() {
  $('btn-journal').addEventListener('click', () => {
    unlockAudio();
    openModal('journal');
  });
  $('btn-love').addEventListener('click', () => {
    unlockAudio();
    openModal('love');
  });
  $('btn-market').addEventListener('click', () => {
    unlockAudio();
    openModal('market');
  });
  $('btn-help').addEventListener('click', () => {
    unlockAudio();
    openModal('help');
  });
  $('btn-sound').addEventListener('click', () => {
    toggleSound();
  });

  $('tool-dock').addEventListener('click', (e) => {
    const btn = e.target.closest ? e.target.closest('[data-tool]') : null;
    if (!btn) return;
    unlockAudio();
    setTool(btn.dataset.tool);
  });
  $('seed-chips').addEventListener('click', (e) => {
    const btn = e.target.closest ? e.target.closest('[data-seed]') : null;
    if (!btn) return;
    unlockAudio();
    selectSeed(btn.dataset.seed);
  });

  const promptEl = $('prompt');
  promptEl.addEventListener('click', () => {
    unlockAudio();
    triggerInteract();
  });
  $('action-btn').addEventListener('click', () => {
    unlockAudio();
    triggerInteract();
  });
  $('ceremony-skip').addEventListener('click', () => skipCeremony());
  $('modal-root').addEventListener('click', onModalClick);

  const questCard = $('quest-card');
  if (questCard) {
    questCard.style.cursor = 'pointer';
    questCard.setAttribute('role', 'button');
    questCard.setAttribute('tabindex', '0');
    questCard.setAttribute('aria-label', 'Farm journal — click to open');
    questCard.addEventListener('click', () => {
      unlockAudio();
      openModal('journal');
    });
    questCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal('journal');
      }
    });
  }
}

function bindGlobalEvents() {
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', () => {
    clearKeys();
    resetJoystickVisual();
    pointers.clear();
    dragInfo = null;
    pinchInfo = null;
    if (canvas) canvas.classList.remove('is-dragging');
  });
  window.addEventListener('resize', onWindowResize);
  window.addEventListener('orientationchange', () => setTimeout(onWindowResize, 120));
  window.addEventListener('pointerdown', unlockAudio, { capture: true, passive: true });
  window.addEventListener('pagehide', saveNow);
  window.addEventListener('beforeunload', saveNow);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      saveNow();
      clearKeys();
      resetJoystickVisual();
      pointers.clear();
      dragInfo = null;
      pinchInfo = null;
      if (canvas) canvas.classList.remove('is-dragging');
    }
  });
}

// ---------------------------------------------------------------------------
// Main loop
// ---------------------------------------------------------------------------
let lastFrame = 0;
const perf = { level: 0, acc: 0, frames: 0, grace: 3.5 };
const forceHighQuality = new URLSearchParams(location.search).get('quality') === 'high';

function applyQualityLevel(level) {
  if (level <= perf.level) return;
  perf.level = level;
  perf.acc = 0;
  perf.frames = 0;
  if (level === 1) {
    // Trim shadow resolution and render scale a little on slower devices
    if (sky && sky.sun && sky.sun.shadow) {
      sky.sun.shadow.mapSize.set(1024, 1024);
      if (sky.sun.shadow.map) {
        sky.sun.shadow.map.dispose();
        sky.sun.shadow.map = null;
      }
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setSize(window.innerWidth, window.innerHeight);
  } else if (level >= 2) {
    // Last resort for very weak GPUs: turn off the shadow pass too
    renderer.shadowMap.enabled = false;
    if (scene) {
      scene.traverse((o) => {
        if (!o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) m.needsUpdate = true;
      });
    }
    renderer.setPixelRatio(1);
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
}

function trackPerformance(rawDt) {
  if (forceHighQuality || !renderer || document.hidden) return;
  if (perf.grace > 0) {
    perf.grace -= rawDt;
    return;
  }
  // Ignore huge time jumps (tab switches, breakpoints)
  if (rawDt > 0.5) return;
  perf.acc += rawDt;
  perf.frames += 1;
  if (perf.acc < 2.5) return;
  const fps = perf.frames / perf.acc;
  perf.acc = 0;
  perf.frames = 0;
  if (perf.level === 0 && fps < 24) applyQualityLevel(1);
  else if (perf.level === 1 && fps < 18) applyQualityLevel(2);
}

function frame(now) {
  requestAnimationFrame(frame);
  if (!renderer || !scene || !camera) return;

  const rawDt = lastFrame ? (now - lastFrame) / 1000 : 0.016;
  lastFrame = now;
  const dt = clamp(rawDt, 0.001, 0.1);
  timeNow += dt;

  const paused = Boolean(ui.modal) || sleeping || Boolean(ceremony);
  const simDt = paused ? 0 : dt;

  if (hoverPending) {
    const h = hoverPending;
    hoverPending = null;
    if (!dragInfo && !paused) updateHoverFromPointer(h.x, h.y);
  }

  updateCeremony(dt);
  updatePlayer(dt, timeNow);
  updateCrops(simDt);
  updatePets(dt, timeNow);
  updateCamera(dt);
  updatePrompt();
  updateTagsAndBubble();
  updateFloaters(dt);
  updateAmbientPetals(dt, timeNow);
  animateCropSparkles(timeNow);

  sky.update(timeNow, dt);
  island.update(timeNow);
  props.update(timeNow, dt);
  cottage.update(timeNow);
  arch.update(timeNow);

  renderer.render(scene, camera);
  trackPerformance(rawDt);
}

// ---------------------------------------------------------------------------
// Boot
// ---------------------------------------------------------------------------
function boot() {
  try {
    bootWorld();
    if ((state.seeds[state.selectedSeed] || 0) <= 0) {
      const nextSeed = CROP_ORDER.find((id) => (state.seeds[id] || 0) > 0);
      if (nextSeed) state.selectedSeed = nextSeed;
    }
    buildSeedChips();
    rebuildActors();
    bindHud();
    bindCanvasInput();
    bindJoystick();
    bindGlobalEvents();
    applySoundState();
    refreshHUD();

    // Lightweight debug handle for automated checks
    window.__ck = {
      get state() { return state; },
      playerState,
      cam,
      saveNow,
      placePlayerAtStart,
      refreshAll() {
        for (const plot of plots) refreshPlotVisual(plot);
        rebuildActors();
        refreshHUD();
        markPlotsDirty();
      },
      openModal,
      closeModal,
      get renderer() { return renderer; },
      get scene() { return scene; },
    };

    const hint = $('hint-chip');
    if (hint) {
      if (state.hintHidden) hint.classList.add('is-faded');
      else setTimeout(() => hint.classList.add('is-faded'), 15000);
    }
    state.hintHidden = true;

    // Fade the loading screen after a couple of frames
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const loading = $('loading');
        if (!loading) return;
        loading.classList.add('done');
        setTimeout(() => {
          loading.hidden = true;
        }, 900);
      });
    });

    if (state.day === 1 && state.stats.tilled === 0 && !state.quests.tilled) {
      setTimeout(() => toast('Welcome to Petalbrook Farm! Stand by a plot and press E to till it.', 'info', 'i-leaf'), 1300);
      setTimeout(() => toast('Your pals are nearby — pet them to fill their hearts!', 'info', 'i-heart'), 4600);
    }

    requestAnimationFrame((now) => {
      lastFrame = now;
      requestAnimationFrame(frame);
    });
  } catch (err) {
    console.error('[Clover & Kin] Boot failed:', err);
    const loading = $('loading');
    if (loading) {
      loading.classList.add('is-error');
      const span = loading.querySelector('span');
      if (span) span.textContent = 'The farm could not wake up: ' + (err && err.message ? err.message : String(err));
    }
  }
}

boot();





