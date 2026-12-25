// PAWNFALL: Rooftop Rumble — browser client: 3D world, menu, solo sim, online rooms, HUD.
import * as THREE from 'three';
import { MatchSim, CONFIG, makeSoloRoster } from '../sim.js';
import { createRenderer, buildArena } from './arena.js';
import { Fx } from './fx.js';
import { World, makeLineupState } from './world.js';
import { TEAM_HEX } from './critters.js';
import { SoundKit } from './audio.js';

const $ = (s, root = document) => root.querySelector(s);
const byId = (id) => document.getElementById(id);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pad2 = (n) => String(n).padStart(2, '0');
const fmtClock = (seconds) => {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${pad2(s % 60)}`;
};
const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC_MAP[c]);
const rand = (a, b) => a + Math.random() * (b - a);
const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* private mode */ } },
};

const TEAM_NAME = { cats: 'Cats', dogs: 'Dogs' };
const TEAM_COLOR = { cats: TEAM_HEX.cats, dogs: TEAM_HEX.dogs };
const PREVIEW_ROSTER = [
  { id: 'pv_c1', name: 'Mochi', team: 'cats', isBot: true },
  { id: 'pv_c2', name: 'Pixel', team: 'cats', isBot: true },
  { id: 'pv_c3', name: 'Luna', team: 'cats', isBot: true },
  { id: 'pv_d1', name: 'Biscuit', team: 'dogs', isBot: true },
  { id: 'pv_d2', name: 'Waffles', team: 'dogs', isBot: true },
  { id: 'pv_d3', name: 'Nacho', team: 'dogs', isBot: true },
];
const PREVIEW_STATE = makeLineupState(PREVIEW_ROSTER);
const KEY_MOVE = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']);

// ------------------------------------------------------------------ DOM refs
const el = {
  screens: { menu: byId('screen-menu'), lobby: byId('screen-lobby'), end: byId('screen-end') },
  fatal: byId('fatal'), fatalText: byId('fatal-text'), fatalRetry: byId('fatal-retry'),
  canvas: byId('game-canvas'),
  hud: byId('hud'),
  countdown: byId('countdown'), cdNum: byId('countdown-num'), cdKicker: byId('countdown-kicker'), cdTip: byId('countdown-tip'),
  announce: byId('announce'), announceKicker: byId('announce-kicker'), announceTitle: byId('announce-title'), announceSub: byId('announce-sub'),
  modal: byId('modal-pause'), pauseKicker: byId('pause-kicker'), pauseTitle: byId('pause-title'), pauseCopy: byId('pause-copy'),
  pauseRestart: byId('pause-restart'), pauseQuit: byId('pause-quit'),
  toast: byId('toast'),
  serverStatus: byId('server-status'), serverStatusText: byId('server-status-text'),
  nameInput: byId('player-name'), joinForm: byId('join-form'), codeInput: byId('code-input'), privateError: byId('private-error'),
  lobbyKicker: byId('lobby-kicker'), lobbyTitle: byId('lobby-title'), lobbyCodeRow: byId('lobby-code-row'), lobbyCode: byId('lobby-code'),
  lobbyCats: byId('lobby-cats'), lobbyDogs: byId('lobby-dogs'), lobbyCountCats: byId('lobby-count-cats'), lobbyCountDogs: byId('lobby-count-dogs'),
  lobbyStatusBox: $('.lobby-status-box'), lobbyStatusTitle: byId('lobby-status-title'), lobbyStatusText: byId('lobby-status-text'),
  btnSwap: byId('btn-swap'), btnStart: byId('btn-start'),
  scoreCats: byId('score-cats'), scoreDogs: byId('score-dogs'), timer: byId('timer'), timerLabel: byId('timer-label'), sbClock: byId('sb-clock'),
  goalCats: byId('goal-cats'), goalDogs: byId('goal-dogs'), objectiveChip: byId('objective-chip'), objectiveText: byId('objective-text'),
  carryStars: byId('carry-stars'), carryCount: byId('carry-count'),
  abilitySnare: byId('ability-snare'), abilityDash: byId('ability-dash'), snareCd: byId('snare-cd'), dashCd: byId('dash-cd'),
  feed: byId('feed'), hudMode: byId('hud-mode'), hudCode: byId('hud-code'),
  joystick: byId('joystick'), joystickBase: $('#joystick .joystick-base'), joystickKnob: byId('joystick-knob'),
  endCard: $('.end-card'), endConfetti: byId('end-confetti'), endKicker: byId('end-kicker'), endTitle: byId('end-title'), endSub: byId('end-sub'),
  endCats: byId('end-cats'), endDogs: byId('end-dogs'), endStats: byId('end-stats'), endTopBank: byId('end-top-bank'),
  btnRematch: byId('btn-rematch'), endFoot: byId('end-foot'),
};

// ------------------------------------------------------------------ state
const sfx = new SoundKit();
let muted = store.get('pawnfall.muted', '0') === '1';
sfx.muted = muted;

let renderer = null, scene = null, camera = null, fx = null, arena = null, world = null;
let booted = false;
let mode = 'menu';          // menu | solo | online
let phase = 'menu';         // menu | lobby | countdown | playing | ended
let paused = false;
let pendingEnd = null;      // { t } — short beat after finish before results
let worldLineupKey = null;
let hudCache = {};
let matchStats = emptyStats();
let rosterInfo = { names: new Map(), teams: new Map() };
const keys = new Set();
const joy = { pointerId: null, x: 0, y: 0, max: 44 };
const pending = { dash: false, snare: false };
let solo = null;            // { sim, roster, countdown, lastCount, goTimer, snapshot, acc, ended }
let online = {
  ws: null, connectPromise: null, connectTimer: null, welcome: false, peerId: null,
  room: null, youId: null, state: null, lastStateAt: 0, roster: [], isPublic: false,
  lastCount: null, reconnectTimer: null, reconnectDelay: 1500, action: null, pendingJoin: false,
};
let toastTimer = null;
let announceTimer = null, announceOutTimer = null;
let inputAcc = 0;

function emptyStats() { return { snares: 0, snags: 0, banks: 0, pickups: 0, golden: 0 }; }
const other = (team) => (team === 'cats' ? 'dogs' : 'cats');
const localId = () => (mode === 'solo' ? 'you' : mode === 'online' ? online.youId : null);
const isLocal = (id) => id != null && id === localId();
const nameOf = (id) => rosterInfo.names.get(id) || 'Stray';
const teamOf = (id) => rosterInfo.teams.get(id) || 'cats';
const latestState = () => (mode === 'solo' ? solo?.snapshot : mode === 'online' ? online.state : null);

// ------------------------------------------------------------------ sound + settings
function applyMuteUI() {
  document.body.classList.toggle('is-muted', muted);
  document.querySelectorAll('.js-sound').forEach((btn) => btn.setAttribute('aria-pressed', muted ? 'false' : 'true'));
  document.querySelectorAll('.js-sound .pill-label').forEach((span) => { span.textContent = muted ? 'Sound off' : 'Sound on'; });
}
function toggleMute() {
  muted = !muted;
  store.set('pawnfall.muted', muted ? '1' : '0');
  if (!muted) sfx.unlock();
  sfx.setMuted(muted);
  applyMuteUI();
  if (!muted) sfx.click();
  showToast(muted ? 'Sound muted' : 'Sound on');
}

const playerName = () => {
  const raw = (el.nameInput?.value || '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12);
  return raw || 'Rookie';
};

// ------------------------------------------------------------------ toast / announcer / feed
function showToast(message, opts = {}) {
  if (!el.toast) return;
  clearTimeout(toastTimer);
  el.toast.textContent = message;
  el.toast.classList.toggle('is-error', !!opts.error);
  el.toast.hidden = false;
  el.toast.style.animation = 'none';
  void el.toast.offsetWidth;
  el.toast.style.animation = '';
  toastTimer = setTimeout(() => { el.toast.hidden = true; }, opts.ms || 2600);
}

function clearAnnounce() {
  clearTimeout(announceTimer); clearTimeout(announceOutTimer);
  announceTimer = announceOutTimer = null;
  el.announce.hidden = true;
  el.announce.className = 'announce';
}
function announce({ kicker = '', title = '', sub = '', tone = 'gold', dur = 2.0 }) {
  clearTimeout(announceTimer); clearTimeout(announceOutTimer); announceOutTimer = null;
  el.announce.className = `announce tone-${tone}`;
  el.announceKicker.textContent = kicker;
  el.announceTitle.textContent = title;
  el.announceSub.textContent = sub;
  el.announceSub.hidden = !sub;
  el.announce.hidden = false;
  el.announce.style.animation = 'none';
  void el.announce.offsetWidth;
  el.announce.style.animation = '';
  announceTimer = setTimeout(() => {
    el.announce.classList.add('out');
    announceOutTimer = setTimeout(() => { el.announce.hidden = true; el.announce.classList.remove('out'); }, 250);
  }, dur * 1000);
}

function feedItem(html, cls = '') {
  if (!el.feed) return;
  while (el.feed.children.length >= 4) el.feed.firstElementChild.remove();
  const item = document.createElement('div');
  item.className = `feed-item${cls ? ' ' + cls : ''}`;
  item.innerHTML = html;
  el.feed.appendChild(item);
  setTimeout(() => {
    item.classList.add('out');
    setTimeout(() => item.remove(), 380);
  }, 4200);
}
function clearFeed() { if (el.feed) el.feed.innerHTML = ''; }

// ------------------------------------------------------------------ roster helpers
function setRosterInfo(roster) {
  const names = new Map(), teams = new Map();
  for (const r of roster || []) {
    names.set(r.id, r.name || 'Stray');
    teams.set(r.id, r.team === 'dogs' ? 'dogs' : 'cats');
  }
  rosterInfo = { names, teams };
}
const rosterKey = (roster) => (roster || []).map((r) => `${r.id}:${r.team}:${r.name || ''}:${r.isBot ? 1 : 0}`).join('|');

// ------------------------------------------------------------------ 3D boot
function applySize() {
  if (!renderer) return;
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const portrait = w / h < 0.92;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, portrait ? 1.35 : 1.6));
  renderer.setSize(w, h, false);
  if (world) world.resize();
}

function showFatal(message) {
  if (el.fatalText && message) el.fatalText.textContent = message;
  if (el.fatal) { el.fatal.hidden = false; el.fatal.classList.add('active'); }
  el.hud.hidden = true;
  el.countdown.hidden = true;
}

function startMenuPreview() {
  if (!world) return;
  setRosterInfo(PREVIEW_ROSTER);
  world.reset(PREVIEW_ROSTER, null);
  world.apply(PREVIEW_STATE, 0, null, { hard: true });
  world.punch(0.7);
  worldLineupKey = 'menu';
}

function showRosterLineup(roster, local, key, force = false) {
  if (!world) return;
  setRosterInfo(roster);
  if (!force && worldLineupKey === key) return;
  worldLineupKey = key;
  world.reset(roster, local);
  world.apply(makeLineupState(roster), 0, local, { hard: true });
  world.punch(0.7);
}

function init3D() {
  try {
    renderer = createRenderer(el.canvas);
  } catch (err) {
    console.error('[pawnfall] renderer failed', err);
    showFatal('This browser could not start WebGL. Try a recent Chrome, Safari, Firefox or Edge with hardware acceleration enabled.');
    return false;
  }
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(38, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 360);
  fx = new Fx(scene);
  arena = buildArena(scene);
  world = new World({ scene, camera, fx, arena });
  applySize();
  window.addEventListener('resize', applySize);
  window.addEventListener('orientationchange', () => setTimeout(applySize, 80));
  el.canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    showFatal('The 3D rooftop lost its graphics context. Tap try again to reload and jump back in.');
  });
  booted = true;
  startMenuPreview();
  return true;
}

// ------------------------------------------------------------------ screen / HUD visibility
function setScreen(id) {
  for (const s of Object.values(el.screens)) s.classList.toggle('active', s.id === id);
}
function hideHud() { el.hud.hidden = true; }
function showHud() { el.hud.hidden = false; }
function hideCountdown() { el.countdown.hidden = true; }
function clearPending() { pending.dash = false; pending.snare = false; }

function resetJoystick() {
  joy.pointerId = null;
  joy.x = 0; joy.y = 0;
  if (el.joystick) el.joystick.classList.remove('is-dragging');
  if (el.joystickKnob) { el.joystickKnob.style.setProperty('--jx', '0px'); el.joystickKnob.style.setProperty('--jy', '0px'); }
}

function setCountdownView(label, kicker, tip, isGo) {
  el.cdNum.textContent = label;
  el.cdKicker.textContent = kicker;
  el.cdTip.textContent = tip;
  el.countdown.classList.toggle('go', !!isGo);
  el.cdNum.style.animation = 'none';
  void el.cdNum.offsetWidth;
  el.cdNum.style.animation = '';
  el.countdown.hidden = false;
}

function openPauseModal() {
  if (phase !== 'playing' || pendingEnd || paused) return;
  paused = true;
  keys.clear();
  resetJoystick();
  clearPending();
  if (mode === 'online') sendOnlineInput(true);
  if (mode === 'solo' && solo) { solo.goTimer = 0; hideCountdown(); }
  const isOnline = mode === 'online';
  el.pauseKicker.textContent = isOnline ? 'MATCH MENU' : 'TAKING FIVE';
  el.pauseTitle.textContent = isOnline ? 'Heist in progress' : 'Pawsed.';
  el.pauseCopy.textContent = isOnline
    ? 'The clock keeps running online — your crew fights on while you peek at this menu.'
    : 'The rooftop waits. Stretch those whiskers, then jump back in.';
  const resumeLabel = el.modal.querySelector('[data-action="resume"]');
  if (resumeLabel) resumeLabel.textContent = isOnline ? 'Back to the heist' : 'Resume heist';
  el.pauseRestart.hidden = isOnline;
  el.pauseQuit.textContent = isOnline ? 'Leave heist' : 'Quit to menu';
  el.modal.hidden = false;
}
function closePauseModal(silent = false) {
  el.modal.hidden = true;
  if (silent) paused = false;
  else if (paused) paused = false;
}

// ------------------------------------------------------------------ solo flow
function startSolo() {
  detachOnline();
  closePauseModal(true);
  pendingEnd = null; paused = false; keys.clear(); resetJoystick(); clearPending();
  clearAnnounce(); clearFeed(); inputAcc = 0;
  const roster = makeSoloRoster(playerName());
  mode = 'solo'; phase = 'countdown';
  setRosterInfo(roster);
  matchStats = emptyStats();
  resetHudForMatch();
  solo = { sim: new MatchSim(roster), roster, countdown: 3.0, lastCount: 3, goTimer: 0, snapshot: null, acc: 0 };
  setScreen(null);
  hideHud();
  el.endConfetti.innerHTML = '';
  setHudMode();
  showRosterLineup(roster, 'you', 'solo-countdown', true);
  world.punch(1);
  setCountdownView('3', 'GET READY', 'Grab treats · Bank them at your glowing goal', false);
  sfx.count(3);
}

function beginSoloPlay() {
  if (!solo) return;
  solo.sim.start();
  phase = 'playing';
  solo.goTimer = 0.62;
  solo.lastCount = 0;
  solo.acc = 0;
  showHud();
  resetHudForMatch();
  setCountdownView('GO!', 'HEIST LIVE', 'First to 31 · E = Yarn Snare · SPACE = Pounce', true);
  world.punch(1.15);
  world.shake(0.12);
  solo.snapshot = solo.sim.snapshot();
  world.apply(solo.snapshot, 0, 'you', { hard: true });
  updateHud(solo.snapshot, true);
  sfx.go();
}

function returnToMenu() {
  pendingEnd = null; paused = false;
  closePauseModal(true);
  hideHud(); hideCountdown();
  clearAnnounce(); clearFeed(); clearPending(); resetJoystick(); keys.clear();
  inputAcc = 0;
  mode = 'menu'; phase = 'menu'; solo = null;
  online.state = null; online.room = null; online.youId = null; online.lastCount = null;
  online.action = null; online.pendingJoin = false;
  matchStats = emptyStats();
  worldLineupKey = null;
  el.endConfetti.innerHTML = '';
  el.privateError.textContent = '';
  setPlayerError('');
  setHudMode();
  setScreen('screen-menu');
  startMenuPreview();
  updateServerStatus();
}

function leaveToMenuFromGame() {
  if (mode === 'online') detachOnline();
  returnToMenu();
}

// ------------------------------------------------------------------ abilities + input
function flashAbility(kind, cls) {
  const root = kind === 'dash' ? el.abilityDash : el.abilitySnare;
  root.classList.remove(cls);
  void root.offsetWidth;
  root.classList.add(cls);
  const n = (root._fxN = (root._fxN || 0) + 1);
  setTimeout(() => { if (root._fxN === n) root.classList.remove(cls); }, 380);
}

function abilityAction(kind) {
  if (phase !== 'playing' || paused || pendingEnd) return;
  const st = latestState();
  const me = st?.players?.find((p) => p.id === localId());
  if (!st || st.status !== 'playing' || !me) return;
  const cd = kind === 'dash' ? me.dashCd : me.snareCd;
  const stun = mode === 'solo' ? me.stunT : me.stun;
  const queued = kind === 'dash' ? pending.dash : pending.snare;
  if ((stun || 0) > 0.03 || (cd || 0) > 0.03 || queued) {
    flashAbility(kind, 'is-denied');
    sfx.denied();
    return;
  }
  if (kind === 'dash') pending.dash = true; else pending.snare = true;
  flashAbility(kind, 'is-fired');
  if (kind === 'dash') sfx.dash(); else sfx.snareFire();
}

function computeMove() {
  let strafe = 0, forward = 0;
  if (phase === 'playing' && !paused && !pendingEnd) {
    if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1;
    if (keys.has('KeyW') || keys.has('ArrowUp')) forward += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) forward -= 1;
    if (joy.x || joy.y) { strafe += joy.x; forward += -joy.y; }
  }
  const len = Math.hypot(strafe, forward);
  if (len < 0.02) return { mx: 0, mz: 0 };
  if (len > 1) { strafe /= len; forward /= len; }
  const d = world?.cam?.dir || { x: 0, z: 1 };
  const fl = Math.hypot(d.x, d.z) || 1;
  const fxw = -d.x / fl, fzw = -d.z / fl;   // camera-forward projected on the deck
  const rxw = -fzw, rzw = fxw;              // camera-right on the deck
  let mx = rxw * strafe + fxw * forward;
  let mz = rzw * strafe + fzw * forward;
  const ml = Math.hypot(mx, mz);
  if (ml > 1) { mx /= ml; mz /= ml; }
  return { mx, mz };
}

function updateJoystickFromEvent(ev) {
  const r = el.joystickBase.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const max = Math.max(24, r.width * 0.33);
  let dx = ev.clientX - cx, dy = ev.clientY - cy;
  const len = Math.hypot(dx, dy);
  if (len > max) { dx = (dx / len) * max; dy = (dy / len) * max; }
  joy.max = max;
  let nx = dx / max, ny = dy / max;
  if (Math.hypot(nx, ny) < 0.08) { nx = 0; ny = 0; dx = 0; dy = 0; }
  joy.x = nx; joy.y = ny;
  el.joystickKnob.style.setProperty('--jx', `${dx}px`);
  el.joystickKnob.style.setProperty('--jy', `${dy}px`);
}

function bindInput() {
  el.joystickBase.addEventListener('pointerdown', (e) => {
    if (phase !== 'playing' || paused || pendingEnd) return;
    if (joy.pointerId !== null) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    sfx.unlock();
    joy.pointerId = e.pointerId;
    el.joystick.classList.add('is-dragging');
    try { el.joystickBase.setPointerCapture(e.pointerId); } catch { /* older browser */ }
    updateJoystickFromEvent(e);
    e.preventDefault();
    e.stopPropagation();
  });
  window.addEventListener('pointermove', (e) => {
    if (e.pointerId !== joy.pointerId) return;
    updateJoystickFromEvent(e);
    e.preventDefault();
  }, { passive: false });
  const endJoy = (e) => { if (e.pointerId === joy.pointerId) resetJoystick(); };
  window.addEventListener('pointerup', endJoy);
  window.addEventListener('pointercancel', endJoy);

  for (const [kind, root] of [['snare', el.abilitySnare], ['dash', el.abilityDash]]) {
    const btn = root.querySelector('.ability-btn');
    btn.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      sfx.unlock();
      abilityAction(kind);
    });
  }

  window.addEventListener('keydown', (e) => {
    const t = e.target;
    const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
    if (typing) { if (e.code === 'Escape') t.blur(); return; }
    sfx.unlock();
    if (e.code === 'Escape') {
      e.preventDefault();
      if (!el.modal.hidden) closePauseModal();
      else if (phase === 'playing' && !pendingEnd) openPauseModal();
      return;
    }
    if (e.code === 'Space' && (phase === 'countdown' || phase === 'playing')) e.preventDefault();
    if (e.repeat) return;
    if (phase === 'playing' && !paused && !pendingEnd) {
      if (KEY_MOVE.has(e.code)) { keys.add(e.code); e.preventDefault(); }
      else if (e.code === 'Space') { e.preventDefault(); abilityAction('dash'); }
      else if (e.code === 'KeyE') { e.preventDefault(); abilityAction('snare'); }
    }
  });
  window.addEventListener('keyup', (e) => { keys.delete(e.code); });
  window.addEventListener('blur', () => {
    keys.clear(); resetJoystick(); clearPending();
    if (mode === 'online' && phase === 'playing' && !paused) sendOnlineInput(true);
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    keys.clear(); resetJoystick(); clearPending();
    if (mode === 'solo' && phase === 'playing' && !paused && !pendingEnd) openPauseModal();
    if (mode === 'online' && phase === 'playing' && !paused) sendOnlineInput(true);
  });
}

// ------------------------------------------------------------------ misc UI actions
async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      if (!document.documentElement.requestFullscreen) throw new Error('unsupported');
      await document.documentElement.requestFullscreen();
    } else if (document.exitFullscreen) {
      await document.exitFullscreen();
    }
  } catch {
    showToast('Fullscreen is not available in this browser.', { error: true });
  }
}

async function copyRoomCode() {
  const code = online.room?.code || '';
  if (!code) return;
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(code); ok = true; }
  } catch { ok = false; }
  if (!ok) {
    try {
      const ta = document.createElement('textarea');
      ta.value = code;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      ta.remove();
    } catch { ok = false; }
  }
  showToast(ok ? `Room code ${code} copied!` : `Room code is ${code}`, { error: !ok });
}

function setPlayerError(message) {
  if (el.privateError) el.privateError.textContent = message || '';
}

// ------------------------------------------------------------------ online transport
function wsSend(obj) {
  if (!online.ws || online.ws.readyState !== WebSocket.OPEN) return false;
  try { online.ws.send(JSON.stringify(obj)); return true; } catch { return false; }
}

function updateServerStatus() {
  if (!el.serverStatusText) return;
  const ready = !!(online.ws && online.ws.readyState === WebSocket.OPEN && online.welcome);
  const connecting = !ready && !!online.ws && online.ws.readyState === WebSocket.CONNECTING;
  el.serverStatus.classList.toggle('is-offline', !ready && !connecting);
  el.serverStatusText.textContent = ready
    ? 'Rooftop online · Quick Match & private rooms ready'
    : connecting ? 'Connecting to the rooftop…' : 'Rooftop offline · reconnecting…';
}

function connectOnline() {
  if (online.ws && online.ws.readyState === WebSocket.OPEN) return Promise.resolve();
  if (online.connectPromise) return online.connectPromise;
  const url = `${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/ws`;
  online.connectPromise = new Promise((resolve, reject) => {
    let settled = false;
    let ws;
    try {
      ws = new WebSocket(url);
    } catch (err) {
      online.connectPromise = null;
      reject(err);
      return;
    }
    online.ws = ws;
    updateServerStatus();
    const settleOk = () => {
      if (settled) return;
      settled = true; clearTimeout(timer); online.connectPromise = null; resolve();
    };
    const settleErr = () => {
      if (settled) return;
      settled = true; clearTimeout(timer); online.connectPromise = null; reject(new Error('offline'));
    };
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true; online.connectPromise = null;
      try { ws.close(); } catch { /* noop */ }
      reject(new Error('timeout'));
    }, 6000);
    ws.addEventListener('message', (ev) => {
      if (online.ws !== ws) return;
      let msg;
      try { msg = JSON.parse(ev.data); } catch { return; }
      if (!msg || typeof msg.type !== 'string') return;
      if (msg.type === 'welcome') {
        online.welcome = true;
        online.peerId = msg.id;
        online.reconnectDelay = 1500;
        updateServerStatus();
        settleOk();
      }
      routeMessage(msg);
    });
    ws.addEventListener('close', () => {
      if (online.ws !== ws) return;
      online.ws = null;
      online.welcome = false;
      online.connectPromise = null;
      settleErr();
      handleSocketClosed();
      const delay = online.reconnectDelay;
      online.reconnectDelay = Math.min(8000, Math.round(delay * 1.45));
      scheduleReconnect(delay);
    });
    ws.addEventListener('error', () => { /* close follows */ });
  });
  return online.connectPromise;
}

function scheduleReconnect(delay) {
  if (online.reconnectTimer) return;
  online.reconnectTimer = setTimeout(() => {
    online.reconnectTimer = null;
    connectOnline().catch(() => {});
  }, delay);
}

async function ensureConnected() {
  if (online.ws && online.ws.readyState === WebSocket.OPEN && online.welcome) return true;
  try {
    await connectOnline();
    return !!online.welcome;
  } catch {
    updateServerStatus();
    return false;
  }
}

function handleSocketClosed() {
  const wasBusy = online.action || online.pendingJoin;
  const wasActive = mode === 'online' && phase !== 'menu';
  online.welcome = false; online.peerId = null;
  online.room = null; online.youId = null; online.state = null; online.lastCount = null;
  online.action = null; online.pendingJoin = false;
  updateServerStatus();
  if (wasActive) {
    returnToMenu();
    showToast('Connection lost — back to the rooftop menu.', { error: true, ms: 3600 });
  } else if (wasBusy) {
    showToast('Could not reach the rooftop server. Try again in a moment.', { error: true, ms: 3600 });
  }
}

function detachOnline() {
  if (online.ws && online.ws.readyState === WebSocket.OPEN) wsSend({ type: 'leave' });
  online.room = null; online.youId = null; online.state = null; online.lastCount = null;
  online.action = null; online.pendingJoin = false;
}
function leaveOnlineToMenu() {
  detachOnline();
  returnToMenu();
}

function routeMessage(msg) {
  switch (msg.type) {
    case 'joined': handleJoined(msg); break;
    case 'room': handleRoom(msg.room); break;
    case 'go': handleGo(msg); break;
    case 'state': handleState(msg); break;
    case 'notice':
      if (mode === 'online') {
        showToast(msg.message, { ms: 3800 });
        feedItem(`<strong>AI takeover:</strong> ${esc(msg.message)}`, 'pink');
      }
      break;
    case 'error': handleServerError(msg); break;
    case 'left': break;
    default: break;
  }
}

// ------------------------------------------------------------------ online actions
async function quickMatch() {
  if (online.action || online.pendingJoin) return;
  if (mode === 'online' && phase !== 'menu') return;
  online.action = 'quick';
  setPlayerError('');
  const ok = await ensureConnected();
  if (!ok || online.action !== 'quick') {
    if (online.action === 'quick') {
      online.action = null;
      const m = 'Could not reach the rooftop server. Check your connection and try again.';
      setPlayerError(m);
      showToast(m, { error: true, ms: 3600 });
      sfx.error();
    }
    return;
  }
  if (!wsSend({ type: 'quick', name: playerName() })) {
    online.action = null;
    setPlayerError('Could not join the queue. Try again.');
  }
}

async function createPrivateRoom() {
  if (online.action || online.pendingJoin) return;
  if (mode === 'online' && phase !== 'menu') return;
  online.action = 'create';
  setPlayerError('');
  const ok = await ensureConnected();
  if (!ok || online.action !== 'create') {
    if (online.action === 'create') {
      online.action = null;
      const m = 'Could not reach the rooftop server. Check your connection and try again.';
      setPlayerError(m);
      showToast(m, { error: true, ms: 3600 });
      sfx.error();
    }
    return;
  }
  if (!wsSend({ type: 'create', name: playerName() })) {
    online.action = null;
    setPlayerError('Could not create a room. Try again.');
  }
}

async function joinFromCode() {
  if (online.action || online.pendingJoin) return;
  if (mode === 'online' && phase !== 'menu') return;
  let code = (el.codeInput.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  el.codeInput.value = code;
  if (code.length !== 4) {
    setPlayerError('Enter the 4-character room code.');
    sfx.denied();
    el.codeInput.focus();
    return;
  }
  online.pendingJoin = true;
  setPlayerError('');
  const ok = await ensureConnected();
  if (!ok || !online.pendingJoin) {
    if (online.pendingJoin) {
      online.pendingJoin = false;
      const m = 'Could not reach the rooftop server. Check your connection and try again.';
      setPlayerError(m);
      showToast(m, { error: true, ms: 3600 });
      sfx.error();
    }
    return;
  }
  if (!wsSend({ type: 'join', code, name: playerName() })) {
    online.pendingJoin = false;
    setPlayerError('Could not send that code. Try again.');
  }
}

function requestSwap() {
  if (mode !== 'online' || phase !== 'lobby' || !online.room) return;
  if (online.room.hostId !== online.youId) { showToast('Only the host can swap sides.', { ms: 1900 }); return; }
  wsSend({ type: 'swap' });
}

function requestStart() {
  if (mode !== 'online' || phase !== 'lobby' || !online.room) return;
  if (online.room.hostId !== online.youId) { showToast('Waiting for the room host to start.', { ms: 1900 }); return; }
  wsSend({ type: 'start' });
}

function requestRematch() {
  if (phase !== 'ended') return;
  if (mode === 'solo') { startSolo(); return; }
  if (mode !== 'online' || !online.room || !wsSend({ type: 'rematch' })) {
    showToast('Connection lost — back to the menu.', { error: true });
    detachOnline();
    returnToMenu();
    return;
  }
  el.btnRematch.disabled = true;
  el.btnRematch.innerHTML = '<svg><use href="#i-swap"/></svg> Starting…';
}

function sendOnlineInput(force = false) {
  if (mode !== 'online' || phase !== 'playing') { clearPending(); return; }
  const mv = force || paused ? { mx: 0, mz: 0 } : computeMove();
  const msg = { type: 'input', mx: Math.round(mv.mx * 1000) / 1000, mz: Math.round(mv.mz * 1000) / 1000 };
  if (!force && !paused) {
    if (pending.dash) msg.dash = true;
    if (pending.snare) msg.snare = true;
  }
  clearPending();
  wsSend(msg);
}

// ------------------------------------------------------------------ lobby UI
function slotHtml(r, room) {
  const isBot = !!r.isBot;
  const initial = String(r.name || '?').trim().charAt(0).toUpperCase() || '?';
  let tags = '';
  if (r.id === online.youId) tags += '<span class="slot-tag you">YOU</span>';
  if (r.id === room.hostId) tags += '<span class="slot-tag host">HOST</span>';
  if (isBot) tags += '<span class="slot-tag ai">AI</span>';
  const crown = r.id === room.hostId ? '<svg><use href="#i-crown"/></svg>' : '';
  return `<div class="slot${isBot ? ' is-ai' : ''}"><span class="slot-avatar">${esc(initial)}</span><span class="slot-info"><span class="slot-name">${esc(r.name || 'Stray')}${crown}</span><span class="slot-tags">${tags}</span></span></div>`;
}
function emptySlotHtml() {
  return '<div class="slot is-empty"><span class="slot-empty-icon">+</span><span class="slot-info"><span class="slot-empty-text">Open spot<small>AI stray fills in</small></span></span></div>';
}
function renderLobbyTeam(team, room) {
  const players = (room.roster || []).filter((r) => (r.team === 'dogs' ? 'dogs' : 'cats') === team);
  const rows = players.slice(0, CONFIG.teamSize);
  while (rows.length < CONFIG.teamSize) rows.push(null);
  const listEl = team === 'cats' ? el.lobbyCats : el.lobbyDogs;
  listEl.innerHTML = rows.map((r) => (r ? slotHtml(r, room) : emptySlotHtml())).join('');
  (team === 'cats' ? el.lobbyCountCats : el.lobbyCountDogs).textContent = `${players.length}/${CONFIG.teamSize}`;
}

function renderLobby(room) {
  if (!room) return;
  const isQuick = !!room.isPublic;
  const isHost = room.hostId === online.youId;
  el.lobbyKicker.textContent = isQuick ? 'QUICK MATCH' : 'PRIVATE HEIST';
  el.lobbyTitle.textContent = isQuick ? 'Quick Match Lobby' : 'Rooftop Lobby';
  el.lobbyCodeRow.hidden = isQuick;
  el.lobbyCode.textContent = room.code;
  renderLobbyTeam('cats', room);
  renderLobbyTeam('dogs', room);

  el.lobbyStatusBox.classList.remove('is-countdown', 'is-error');
  if (room.status === 'countdown') {
    el.lobbyStatusBox.classList.add('is-countdown');
    el.lobbyStatusTitle.textContent = `Heist starting in ${Math.max(0, Math.ceil(room.countdown || 0))}…`;
    el.lobbyStatusText.textContent = 'AI strays have filled the open spots. Get those paws ready!';
  } else if (isQuick) {
    const fill = Math.max(0, room.fillIn ?? 0);
    const humans = (room.roster || []).filter((r) => !r.isBot).length;
    el.lobbyStatusBox.classList.add('is-countdown');
    el.lobbyStatusTitle.textContent = fill > 0 ? `Crew forming · auto-start in ${fill}s` : 'Launching the heist…';
    el.lobbyStatusText.textContent = `Quick match lobby · ${humans}/6 players here. Empty paws become AI strays when the clock starts.`;
  } else if (isHost) {
    el.lobbyStatusTitle.textContent = 'Your rooftop is ready';
    el.lobbyStatusText.textContent = 'You’re the host. Hit Start heist when your crew checks in — AI strays fill any empty spots.';
  } else {
    el.lobbyStatusTitle.textContent = 'Waiting for the host…';
    el.lobbyStatusText.textContent = 'The host starts the heist. Empty spots are filled by AI strays when it begins.';
  }

  el.btnSwap.disabled = !isHost || room.status === 'countdown';
  el.btnStart.disabled = !isHost || room.status === 'countdown';
  el.btnStart.classList.toggle('is-pulse', isHost && room.status === 'lobby');
  el.btnStart.innerHTML = `<svg><use href="#i-play"/></svg> ${isQuick && isHost ? 'Start now' : 'Start heist'}`;
}

function enterLobby(room) {
  closePauseModal(true);
  pendingEnd = null; paused = false;
  hideHud(); hideCountdown();
  clearAnnounce(); clearFeed(); clearPending(); resetJoystick(); keys.clear();
  el.endConfetti.innerHTML = '';
  mode = 'online'; phase = 'lobby';
  setScreen('screen-lobby');
  renderLobby(room);
  showRosterLineup(room.roster, online.youId, `lobby:${room.code}:${rosterKey(room.roster)}`);
}

function handleJoined(msg) {
  online.room = msg.room;
  online.youId = msg.youId;
  online.peerId = msg.youId || online.peerId;
  online.isPublic = !!msg.room.isPublic;
  online.state = null; online.lastCount = null;
  online.action = null; online.pendingJoin = false;
  setPlayerError('');
  el.codeInput.value = '';
  matchStats = emptyStats();
  enterLobby(msg.room);
}

function handleRoom(room) {
  if (!room || mode !== 'online') return;
  if (phase === 'menu' && !online.youId) return;
  online.room = room;
  online.isPublic = !!room.isPublic;
  if (room.status === 'lobby') {
    if (phase === 'lobby') {
      renderLobby(room);
      showRosterLineup(room.roster, online.youId, `lobby:${room.code}:${rosterKey(room.roster)}`);
    } else if (phase === 'ended' || phase === 'countdown') {
      enterLobby(room);
    }
    return;
  }
  if (room.status === 'countdown') {
    if (phase !== 'countdown') enterOnlineCountdown(room);
    else updateOnlineCountdown(room);
    return;
  }
  if (room.status === 'ended') {
    if (phase === 'playing' && online.state?.status === 'ended' && !pendingEnd) pendingEnd = { t: 0.45 };
    return;
  }
}

function updateOnlineCountdown(room) {
  const n = Math.max(0, Math.ceil(room.countdown || 0));
  if (online.lastCount === n) return;
  online.lastCount = n;
  const isGo = n <= 0;
  const privateRoom = !room.isPublic;
  setCountdownView(
    isGo ? 'GO!' : String(n),
    isGo ? 'HEIST LIVE' : privateRoom ? 'PRIVATE HEIST' : 'QUICK MATCH',
    isGo ? 'First to 31 · Bank it at your glowing goal' : privateRoom ? 'Grab treats · Bank them at your glowing goal' : 'Quick match found · AI strays fill the gaps',
    isGo
  );
  if (!isGo) sfx.count(n);
}

function enterOnlineCountdown(room) {
  closePauseModal(true);
  pendingEnd = null; paused = false;
  keys.clear(); resetJoystick(); clearPending(); clearAnnounce(); clearFeed(); hideHud();
  el.endConfetti.innerHTML = '';
  setScreen(null);
  phase = 'countdown'; matchStats = emptyStats();
  online.lastCount = null;
  online.roster = room.roster || [];
  setRosterInfo(online.roster);
  showRosterLineup(online.roster, online.youId, `countdown:${room.code}:${rosterKey(online.roster)}`, true);
  world.punch(1);
  updateOnlineCountdown(room);
}

function handleGo(msg) {
  if (mode !== 'online' || !online.youId) return;
  if (!msg.state || !msg.roster || !['lobby', 'countdown', 'ended'].includes(phase)) return;
  mode = 'online'; phase = 'playing';
  if (online.room) {
    online.room.status = 'playing';
    online.room.countdown = 0;
  }
  online.youId = online.youId || online.peerId;
  online.roster = msg.roster;
  online.state = msg.state;
  online.lastStateAt = performance.now();
  online.lastCount = null; online.action = null; online.pendingJoin = false;
  paused = false; pendingEnd = null;
  const hadPauseOpen = !el.modal.hidden;
  if (hadPauseOpen) closePauseModal(true);
  keys.clear(); resetJoystick(); clearPending(); clearAnnounce(); clearFeed(); inputAcc = 0;
  el.endConfetti.innerHTML = '';
  setRosterInfo(online.roster);
  matchStats = emptyStats();
  setScreen(null); hideCountdown(); showHud(); resetHudForMatch(); setHudMode();
  worldLineupKey = null;
  showRosterLineup(online.roster, online.youId, `play:${online.room?.code || ''}`, true);
  world.apply(online.state, 0, online.youId, { hard: true });
  world.punch(1.15); world.shake(0.1);
  updateHud(online.state, true);
  processEvents(msg.events);
  sfx.go();
}

function handleState(msg) {
  if (mode !== 'online' || phase !== 'playing' || !msg.state) return;
  online.state = msg.state;
  online.lastStateAt = performance.now();
  updateHud(msg.state);
  processEvents(msg.events);
  if (msg.state.status === 'ended' && !pendingEnd) pendingEnd = { t: 0.45 };
}

function handleServerError(msg) {
  const wasJoin = online.pendingJoin;
  online.action = null; online.pendingJoin = false;
  const message = msg.message || 'That didn’t work. Try again.';
  if (wasJoin || ['NO_ROOM', 'IN_PROGRESS', 'FULL'].includes(msg.code)) setPlayerError(message);
  showToast(message, { error: true, ms: 3600 });
  sfx.error();
}

// ------------------------------------------------------------------ HUD
function resetHudForMatch() {
  hudCache = { scoreC: 0, scoreD: 0, abilitySnare: {}, abilityDash: {} };
  el.scoreCats.textContent = '0'; el.scoreDogs.textContent = '0';
  el.scoreCats.classList.remove('bump'); el.scoreDogs.classList.remove('bump');
  el.abilitySnare.classList.remove('is-cooling', 'is-denied', 'is-fired');
  el.abilityDash.classList.remove('is-cooling', 'is-denied', 'is-fired');
  el.carryStars.innerHTML = '';
  el.carryCount.textContent = `0/${CONFIG.maxCarry}`;
  el.feed.innerHTML = '';
  el.objectiveChip.className = 'objective-chip';
}

function setHudMode() {
  if (mode === 'solo') {
    el.hudMode.textContent = 'SOLO SCRIMMAGE';
    el.hudCode.hidden = true;
  } else if (mode === 'online') {
    const quick = !!online.room?.isPublic;
    el.hudMode.textContent = quick ? 'QUICK MATCH' : 'PRIVATE ROOM';
    el.hudCode.hidden = quick;
    if (!quick) el.hudCode.textContent = online.room?.code || 'CODE';
  } else {
    el.hudMode.textContent = 'ROOFTOP RUMBLE';
    el.hudCode.hidden = true;
  }
}

function bumpScoreEl(node) {
  node.classList.remove('bump');
  void node.offsetWidth;
  node.classList.add('bump');
}

function syncAbility(kind, cd, max) {
  const root = kind === 'dash' ? el.abilityDash : el.abilitySnare;
  const orb = root.querySelector('.ability-orb');
  const cdEl = kind === 'dash' ? el.dashCd : el.snareCd;
  const cooling = cd > 0.015;
  const prev = hudCache[`ability${kind === 'dash' ? 'Dash' : 'Snare'}`] || { inited: false };
  if (prev.cooling !== cooling) root.classList.toggle('is-cooling', cooling);
  const next = { inited: true, cooling, frac: 0, txt: '' };
  if (cooling) {
    const frac = Math.round(clamp(cd / max, 0, 1) * 100) / 100;
    const txt = cd >= 0.95 ? String(Math.ceil(cd)) : cd.toFixed(1);
    if (prev.frac !== frac) orb.style.setProperty('--p', String(frac));
    if (prev.txt !== txt) cdEl.textContent = txt;
    next.frac = frac; next.txt = txt;
  } else if (!prev.inited || prev.cooling) {
    orb.style.setProperty('--p', '0');
    cdEl.textContent = '';
  }
  hudCache[`ability${kind === 'dash' ? 'Dash' : 'Snare'}`] = next;
}

function updateHud(state, force = false) {
  if (!state) return;
  const scores = state.scores || { cats: 0, dogs: 0 };
  const players = state.players || [];
  const meId = localId();

  // Scores
  if (hudCache.scoreC !== scores.cats) {
    if (scores.cats > (hudCache.scoreC || 0)) bumpScoreEl(el.scoreCats);
    el.scoreCats.textContent = String(scores.cats);
    hudCache.scoreC = scores.cats;
  }
  if (hudCache.scoreD !== scores.dogs) {
    if (scores.dogs > (hudCache.scoreD || 0)) bumpScoreEl(el.scoreDogs);
    el.scoreDogs.textContent = String(scores.dogs);
    hudCache.scoreD = scores.dogs;
  }

  // Clock
  const secs = Math.max(0, Math.ceil(state.timeLeft || 0));
  const timeStr = fmtClock(secs);
  if (hudCache.timeStr !== timeStr) { el.timer.textContent = timeStr; hudCache.timeStr = timeStr; }
  const tLabel = state.overtime ? 'SUDDEN DEATH' : 'HEIST';
  if (hudCache.timerLabel !== tLabel) { el.timerLabel.textContent = tLabel; hudCache.timerLabel = tLabel; }
  const clockCls = `sb-clock${state.overtime ? ' is-overtime' : secs <= 15 ? ' is-low' : ''}`;
  if (hudCache.clockCls !== clockCls) { el.sbClock.className = clockCls; hudCache.clockCls = clockCls; }
  const goalLabel = state.overtime ? 'NEXT BANK WINS' : `FIRST TO ${CONFIG.targetScore}`;
  if (hudCache.goalLabel !== goalLabel) {
    el.goalCats.textContent = goalLabel; el.goalDogs.textContent = goalLabel; hudCache.goalLabel = goalLabel;
  }

  // Objective chip
  const looseGold = (state.treats || []).some((t) => t.value === 5);
  const carrier = players.find((p) => (p.carry || []).includes(5));
  let objText, objCls = 'objective-chip';
  if (state.overtime) {
    objText = 'SUDDEN DEATH — next bank wins!'; objCls += ' is-ot';
  } else if (carrier) {
    if (carrier.id === meId) { objText = 'You’ve got the Golden Squeak!'; objCls += ' is-golden'; }
    else { objText = `${nameOf(carrier.id)} has the Golden Squeak!`; objCls += ' is-danger'; }
  } else if (looseGold) {
    objText = 'Golden Squeak loose at center · +5'; objCls += ' is-golden';
  } else if ((state.timeLeft || 0) <= 9) {
    objText = 'Final seconds — bank your haul!';
  } else {
    const next = Math.max(0, Math.ceil((state.goldenNextAt ?? 0) - (state.elapsed ?? 0)));
    objText = next > 0 ? `Golden Squeak in ${next}s` : 'Golden Squeak incoming…';
  }
  if (hudCache.objText !== objText) { el.objectiveText.textContent = objText; hudCache.objText = objText; }
  if (hudCache.objCls !== objCls) { el.objectiveChip.className = objCls; hudCache.objCls = objCls; }

  // Local haul
  const me = players.find((p) => p.id === meId);
  const carry = me?.carry || [];
  const sig = carry.join(',');
  if (hudCache.carrySig !== sig) {
    let html = '';
    for (let i = 0; i < CONFIG.maxCarry; i++) {
      const v = carry[i];
      html += `<span class="carry-star${v !== undefined ? ' on' : ''}${v === 5 ? ' golden' : ''}"><svg><use href="#i-star"/></svg></span>`;
    }
    el.carryStars.innerHTML = html;
    hudCache.carrySig = sig;
  }
  const carryTxt = `${carry.length}/${CONFIG.maxCarry}`;
  if (hudCache.carryTxt !== carryTxt) { el.carryCount.textContent = carryTxt; hudCache.carryTxt = carryTxt; }

  // Ability cooldowns
  syncAbility('snare', me?.snareCd || 0, CONFIG.snareCooldown);
  syncAbility('dash', me?.dashCd || 0, CONFIG.dashCooldown);
  void force;
}

// ------------------------------------------------------------------ match events → FX / feed / audio
function handleEvent(ev) {
  switch (ev.type) {
    case 'pickup': {
      matchStats.pickups++;
      const golden = ev.value === 5 || !!ev.golden;
      const team = teamOf(ev.playerId);
      fx.pickup(ev.x, ev.z, golden ? 0xffc94d : team === 'dogs' ? 0xff8a62 : 0x55e7ff, golden);
      const mine = isLocal(ev.playerId);
      sfx.pickup(golden, golden || mine);
      if (golden) {
        feedItem(`<strong>${esc(nameOf(ev.playerId))}</strong> snatched the Golden Squeak!`, 'gold');
        announce({ kicker: 'GOLDEN SQUEAK', title: 'Golden Squeak secured!', sub: `${nameOf(ev.playerId)} has +5 in their paws — wrap them!`, tone: 'gold', dur: 1.9 });
        world.punch(0.4);
      }
      break;
    }
    case 'bank': {
      matchStats.banks++;
      const golden = !!ev.golden;
      fx.bank(ev.x, ev.z, TEAM_COLOR[ev.team] || '#ffffff', ev.points, golden);
      world.shake(golden ? 0.55 : 0.22);
      if (golden) world.punch(0.65);
      sfx.bank(golden, ev.team === teamOf(localId()));
      feedItem(
        `<strong>${esc(nameOf(ev.playerId))}</strong> banked <strong>+${ev.points}</strong>${ev.items > 1 ? ` (${ev.items} treats)` : ''}${golden ? ' — Golden jackpot!' : ''}`,
        golden ? 'gold' : `team-${ev.team}`
      );
      if (golden) {
        announce({
          kicker: 'JACKPOT BANK', title: `+${ev.points} ${TEAM_NAME[ev.team]?.toUpperCase() || ''}!`,
          sub: `${nameOf(ev.playerId)} cashed in the Golden Squeak.`, tone: ev.team === 'cats' ? 'cyan' : 'coral', dur: 1.6,
        });
      }
      break;
    }
    case 'snare': {
      matchStats.snares++;
      fx.snare(ev.x, ev.z);
      const dropped = ev.value !== undefined && ev.value !== null;
      if (dropped) fx.snag(ev.x, ev.z, ev.value === 5);
      const involved = isLocal(ev.ownerId) || isLocal(ev.targetId);
      if (involved) world.shake(0.16);
      sfx.snareHit(involved || ev.value === 5, ev.value === 5);
      let text = `<strong>${esc(nameOf(ev.ownerId))}</strong> wrapped <strong>${esc(nameOf(ev.targetId))}</strong>`;
      if (ev.value === 5) text += ' — dropped the Golden Squeak!';
      else if (dropped) text += ' — dropped a treat!';
      feedItem(text, ev.value === 5 ? 'gold' : 'pink');
      if (ev.value === 5) {
        announce({ kicker: 'YARN SNARE', title: 'Golden Squeak jarred loose!', sub: `${nameOf(ev.targetId)} got wrapped — the +5 is up for grabs!`, tone: 'pink', dur: 1.8 });
      }
      break;
    }
    case 'snag': {
      matchStats.snags++;
      const golden = !!ev.golden || ev.value === 5;
      fx.snag(ev.x, ev.z, golden);
      sfx.snag(golden, isLocal(ev.ownerId));
      feedItem(`<strong>${esc(nameOf(ev.ownerId))}</strong> yarn-snagged ${golden ? 'the <strong>Golden Squeak</strong>' : 'a treat'} mid-air!`, golden ? 'gold' : 'pink');
      if (golden) {
        announce({ kicker: 'YARN SNAG', title: 'Golden Squeak snagged!', sub: `${nameOf(ev.ownerId)} reeled in +5 from downtown!`, tone: 'gold', dur: 1.9 });
        world.punch(0.4);
      }
      break;
    }
    case 'golden': {
      matchStats.golden++;
      fx.goldenDrop(ev.x ?? 0, ev.z ?? 0);
      world.punch(0.5);
      sfx.goldenSpawn();
      feedItem('<strong>Golden Squeak</strong> just dropped at center!', 'gold');
      announce({ kicker: 'GOLDEN SQUEAK', title: 'Golden Squeak!', sub: 'Worth +5 — snatch it from the rooftop center!', tone: 'gold', dur: 2.15 });
      break;
    }
    case 'overtime': {
      fx.overtime(0, 0);
      world.shake(0.5); world.punch(0.85);
      sfx.overtime();
      feedItem('<strong>Sudden Death!</strong> Next bank wins the rooftop.', 'gold');
      announce({ kicker: 'TIED HEIST', title: 'SUDDEN DEATH!', sub: '16 seconds · next bank steals the win', tone: 'pink', dur: 2.4 });
      break;
    }
    case 'finish': {
      if (!pendingEnd) pendingEnd = { t: 0.9 };
      break;
    }
    default: break;
  }
}
function processEvents(events) {
  for (const ev of events || []) {
    try { handleEvent(ev); } catch (err) { console.error('[pawnfall] event error', ev, err); }
  }
}

// ------------------------------------------------------------------ end screen
function launchConfetti() {
  const colors = ['#55e7ff', '#ff8a62', '#ffd45e', '#ff63bd', '#a998ff', '#6ff7c7', '#ffffff'];
  let html = '';
  for (let i = 0; i < 48; i++) {
    const round = Math.random() < 0.35 ? ' round' : '';
    const left = rand(2, 98).toFixed(1);
    const delay = rand(0, 0.9).toFixed(2);
    const dur = rand(2.4, 4.4).toFixed(2);
    const drift = rand(-150, 150).toFixed(0);
    const spin = rand(360, 1080).toFixed(0);
    const color = colors[i % colors.length];
    html += `<span class="${round.trim()}" style="left:${left}%;background:${color};--drift:${drift}px;--spin:${spin}deg;animation-delay:${delay}s;animation-duration:${dur}s"></span>`;
  }
  el.endConfetti.innerHTML = html;
}

function showEnd(state) {
  if (!state) return;
  pendingEnd = null;
  phase = 'ended'; paused = false;
  resetJoystick(); clearPending(); keys.clear();
  hideHud(); hideCountdown(); closePauseModal(true); clearAnnounce(); clearFeed();
  setScreen('screen-end');

  const scores = state.scores || { cats: 0, dogs: 0 };
  const winner = state.winner || (scores.cats === scores.dogs ? 'tie' : scores.cats > scores.dogs ? 'cats' : 'dogs');
  el.endCard.classList.remove('winner-cats', 'winner-dogs', 'winner-tie');
  el.endCard.classList.add(`winner-${winner}`);
  el.endKicker.textContent = state.overtime ? 'SUDDEN DEATH HEIST' : 'HEIST COMPLETE';
  el.endTitle.textContent = winner === 'cats' ? 'CATS TAKE THE ROOF!' : winner === 'dogs' ? 'DOGS OWN THE NIGHT!' : 'A PAW-FECT TIE!';
  el.endSub.textContent = winner === 'cats'
    ? 'Clawdium crew banked the better haul. The rooftop glows cyan tonight.'
    : winner === 'dogs'
      ? 'Barkade brigade buried the competition. The rooftop is howling coral.'
      : 'Neither side blinked. The rooftop belongs to both packs tonight.';
  el.endCats.textContent = String(scores.cats);
  el.endDogs.textContent = String(scores.dogs);
  el.endStats.innerHTML = `
    <div class="stat-card"><span class="stat-val">${matchStats.snares}</span><span class="stat-label">YARN SNARES</span><span class="stat-note">rivals wrapped</span></div>
    <div class="stat-card"><span class="stat-val">${matchStats.golden}</span><span class="stat-label">GOLDEN SQUEAKS</span><span class="stat-note">+5 jackpots</span></div>
    <div class="stat-card"><span class="stat-val">${matchStats.snags}</span><span class="stat-label">MID-AIR SNAGS</span><span class="stat-note">reeled in by yarn</span></div>`;
  const ranked = [...(state.players || [])].sort((a, b) =>
    (b.points || 0) - (a.points || 0) || (b.banks || 0) - (a.banks || 0) || (b.snares || 0) - (a.snares || 0));
  const mvp = ranked[0];
  el.endTopBank.innerHTML = mvp
    ? `<span class="mvp-dot"></span>Top heist: <b>${esc(nameOf(mvp.id))}</b> · ${mvp.points || 0} pts · ${mvp.banks || 0} banks · ${mvp.snares || 0} snares`
    : '';
  el.btnRematch.disabled = false;
  el.btnRematch.innerHTML = '<svg><use href="#i-swap"/></svg> Rematch';
  if (mode === 'online') {
    const code = online.room?.code || '----';
    el.endFoot.textContent = online.room?.isPublic
      ? `Quick-match crew · room ${code} · Rematch keeps everyone together.`
      : `Private room ${code} · Rematch starts a fresh 3-second countdown.`;
  } else {
    el.endFoot.textContent = 'Same rooftop, fresh treats. First to 31 — or Sudden Death.';
  }
  launchConfetti();
  const myTeam = teamOf(localId());
  sfx.result(winner === 'tie' ? 'tie' : myTeam === winner ? 'win' : 'lose');
}

// ------------------------------------------------------------------ menus, actions + settings
function handleUiAction(action) {
  switch (action) {
    case 'sound': toggleMute(); break;
    case 'fullscreen': sfx.click(); toggleFullscreen(); break;
    case 'solo': sfx.unlock(); sfx.click(); startSolo(); break;
    case 'quick': sfx.unlock(); sfx.click(); quickMatch(); break;
    case 'create': sfx.unlock(); sfx.click(); createPrivateRoom(); break;
    case 'copy-code': copyRoomCode(); break;
    case 'leave-room': sfx.click(); leaveToMenuFromGame(); break;
    case 'swap': sfx.click(); requestSwap(); break;
    case 'start-match': sfx.click(); requestStart(); break;
    case 'pause': sfx.click(); openPauseModal(); break;
    case 'resume': sfx.click(); closePauseModal(); break;
    case 'restart': sfx.click(); if (mode === 'solo') startSolo(); break;
    case 'quit': sfx.click(); leaveToMenuFromGame(); break;
    case 'rematch': sfx.click(); requestRematch(); break;
    case 'to-menu': sfx.click(); leaveToMenuFromGame(); break;
    default: break;
  }
}

function bindUi() {
  document.addEventListener('click', (e) => {
    const target = e.target instanceof Element ? e.target.closest('[data-action]') : null;
    if (!target) return;
    const action = target.getAttribute('data-action');
    // Movement abilities are bound on pointerdown so touch feels immediate.
    if (action === 'snare' || action === 'dash') return;
    if (target.disabled) return;
    e.preventDefault();
    handleUiAction(action);
  });

  el.joinForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    sfx.unlock();
    joinFromCode();
  });

  el.codeInput?.addEventListener('input', () => {
    const cleaned = (el.codeInput.value || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
    if (cleaned !== el.codeInput.value) el.codeInput.value = cleaned;
    setPlayerError('');
  });

  el.nameInput?.addEventListener('input', () => {
    store.set('pawnfall.name', el.nameInput.value);
  });
  el.nameInput?.addEventListener('change', () => {
    store.set('pawnfall.name', el.nameInput.value.trim().slice(0, 12));
  });

  el.fatalRetry?.addEventListener('click', () => location.reload());
}

function restoreSettings() {
  if (el.nameInput) {
    el.nameInput.value = store.get('pawnfall.name', '');
    el.nameInput.placeholder = 'Rookie';
  }
  const touch = (window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    || ('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0;
  document.body.classList.toggle('touch-ui', !!touch);
  applyMuteUI();
}

// ------------------------------------------------------------------ match loops
const SOLO_STEP = 1 / 60;

function stepSolo(dt) {
  if (!solo) return;

  if (phase === 'countdown') {
    solo.countdown -= dt;
    const n = Math.max(0, Math.ceil(solo.countdown));
    if (n !== solo.lastCount) {
      solo.lastCount = n;
      if (n > 0) {
        setCountdownView(String(n), 'GET READY', 'Grab treats · Bank them at your glowing goal', false);
        sfx.count(n);
      }
    }
    if (solo.countdown <= 0) beginSoloPlay();
    return;
  }

  if (phase !== 'playing') return;

  if (solo.goTimer > 0) {
    solo.goTimer -= dt;
    if (solo.goTimer <= 0) hideCountdown();
  }

  const simDt = Math.min(dt, 0.25);
  if (!paused && solo.sim.status === 'playing') {
    const mv = computeMove();
    solo.sim.setInput('you', mv.mx, mv.mz, pending.dash, pending.snare);
    clearPending();
    solo.acc = Math.min(0.25, solo.acc + simDt);
    let steps = 0;
    while (solo.acc >= SOLO_STEP && steps < 15 && solo.sim.status === 'playing') {
      solo.sim.tick(SOLO_STEP);
      solo.acc -= SOLO_STEP;
      steps++;
    }
    if (steps > 0) {
      solo.snapshot = solo.sim.snapshot();
      processEvents(solo.sim.drainEvents());
      updateHud(solo.snapshot);
      world.apply(solo.snapshot, Math.min(0.1, simDt), 'you', { yarnExtrap: solo.acc });
    }
  } else if (paused) {
    solo.acc = 0;
    clearPending();
  }

  if (pendingEnd) {
    pendingEnd.t -= simDt;
    if (pendingEnd.t <= 0) {
      const st = solo.snapshot || solo.sim.snapshot();
      if (st && st.status === 'ended') showEnd(st);
    }
  }
}

const ONLINE_SEND_STEP = 1 / 30;

function stepOnline() {
  const now = performance.now();
  if (phase === 'playing' && online.state) {
    inputAcc += lastFrameDt;
    if (inputAcc >= ONLINE_SEND_STEP) {
      inputAcc %= ONLINE_SEND_STEP;
      if (!pendingEnd) sendOnlineInput(paused);
    }
    const extrap = clamp((now - online.lastStateAt) / 1000, 0, 0.05);
    world.apply(online.state, Math.min(0.1, lastFrameDt), online.youId, { yarnExtrap: extrap });
  }
  if (phase === 'playing' && pendingEnd) {
    pendingEnd.t -= lastFrameDt;
    if (pendingEnd.t <= 0) {
      if (online.state?.status === 'ended') showEnd(online.state);
    }
  }
}

let lastFrameDt = 1 / 60;
let arenaTime = 0;
let lastFrameAt = 0;

function frame(now) {
  requestAnimationFrame(frame);
  if (!lastFrameAt) lastFrameAt = now;
  const elapsed = clamp((now - lastFrameAt) / 1000, 0, 1);
  lastFrameAt = now;
  lastFrameDt = Math.min(elapsed, 0.25);
  if (!booted || !renderer || !scene || !camera || !world) return;

  if (mode === 'solo') stepSolo(elapsed);
  else if (mode === 'online') stepOnline();

  let view = {};
  if (mode === 'menu' || phase === 'lobby' || phase === 'countdown' || phase === 'ended') view.orbit = true;
  else if (phase === 'playing') {
    view.play = true;
    const st = latestState();
    if (st?.overtime) view.hype = 0.85;
  }

  const vis = Math.min(elapsed, 0.1);
  arenaTime += vis;
  arena.tick(arenaTime, vis);
  world.update(vis, view);
  fx.update(vis);
  renderer.render(scene, camera);
}

function boot() {
  restoreSettings();
  bindInput();
  bindUi();
  requestAnimationFrame(frame);

  if (init3D() === false) return;
  updateServerStatus();
  connectOnline().catch(() => { updateServerStatus(); });
}

boot();

