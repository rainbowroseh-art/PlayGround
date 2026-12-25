// ---------------------------------------------------------------------------
// Tiny procedural soundscape — no audio files, just cozy Web Audio chimes.
// ---------------------------------------------------------------------------

const NOTE = {
  G2: 98.0, A2: 110.0, C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.0,
  A3: 220.0, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, G4: 392.0,
  A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99,
  A5: 880.0, B5: 987.77, D6: 1174.66, E6: 1318.51, G6: 1567.98,
};

// One bar = 8 eighth-note steps. Four bars loop with a lilting pentatonic tune.
const MELODY = [
  [NOTE.G4, null, NOTE.B4, NOTE.D5, NOTE.E5, null, NOTE.D5, NOTE.B4],
  [NOTE.A4, null, NOTE.C5, NOTE.E5, NOTE.D5, null, NOTE.B4, null],
  [NOTE.G4, null, NOTE.B4, NOTE.D5, NOTE.G5, null, NOTE.E5, NOTE.D5],
  [NOTE.E5, null, NOTE.D5, NOTE.B4, NOTE.A4, null, NOTE.G4, null],
];
const BASS = [NOTE.G2, NOTE.E3, NOTE.C3, NOTE.D3];
const PAD = [
  [NOTE.G3, NOTE.B3, NOTE.D4],
  [NOTE.E3, NOTE.G3, NOTE.B3],
  [NOTE.C3, NOTE.E3, NOTE.G3],
  [NOTE.D3, NOTE.G3, NOTE.B3],
];

export class Sound {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.timer = null;
    this.step = 0;
    this.nextTime = 0;
    this.musicStarted = false;
  }

  ensure() {
    if (this.ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.085;
      this.musicGain.connect(this.master);
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.34;
      this.sfxGain.connect(this.master);
      return true;
    } catch {
      return false;
    }
  }

  unlock() {
    if (!this.enabled) return;
    if (!this.ensure()) return;
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    this.startMusic();
  }

  setEnabled(on) {
    this.enabled = on;
    if (on) {
      this.unlock();
      if (this.master) this.master.gain.setTargetAtTime(0.7, this.ctx.currentTime, 0.05);
    } else {
      this.stopMusic();
      if (this.master) this.master.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.05);
    }
  }

  startMusic() {
    if (!this.ctx || !this.enabled || this.musicStarted) return;
    this.musicStarted = true;
    this.step = 0;
    this.nextTime = this.ctx.currentTime + 0.12;
    this.timer = setInterval(() => this.schedule(), 110);
  }

  stopMusic() {
    this.musicStarted = false;
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  schedule() {
    if (!this.ctx || !this.enabled) return;
    const stepDur = 0.34;
    while (this.nextTime < this.ctx.currentTime + 0.5) {
      this.playStep(this.step, this.nextTime, stepDur);
      this.step++;
      this.nextTime += stepDur;
    }
  }

  playStep(step, when, stepDur) {
    const bar = Math.floor(step / 8) % 4;
    const beat = step % 8;
    const melodyNote = MELODY[bar][beat];
    if (melodyNote) this.tone(melodyNote, stepDur * 1.7, 'triangle', 0.42, when, this.musicGain);
    if (beat === 0) {
      this.tone(BASS[bar], stepDur * 5.2, 'sine', 0.34, when, this.musicGain);
      PAD[bar].forEach((n, i) => this.tone(n, stepDur * 7.5, 'sine', 0.11, when + i * 0.05, this.musicGain));
    }
    if (beat === 2 || beat === 6) this.tone(melodyNote ? melodyNote * 2 : NOTE.E5, stepDur * 0.9, 'sine', 0.09, when, this.musicGain);
    // very soft shaker
    if (beat % 2 === 1) this.noise(0.035, 0.018, when, this.musicGain, 5200);
  }

  tone(freq, dur, type = 'sine', vol = 0.3, when = 0, dest = null, slideTo = null) {
    if (!this.ctx || !this.enabled) return;
    const t = Math.max(this.ctx.currentTime + 0.005, when || 0);
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(dest || this.sfxGain);
    osc.start(t);
    osc.stop(t + dur + 0.04);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {}
    };
  }

  noise(dur, vol = 0.2, when = 0, dest = null, cutoff = 1800) {
    if (!this.ctx || !this.enabled) return;
    const t = Math.max(this.ctx.currentTime + 0.005, when || 0);
    const frames = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buffer = this.ctx.createBuffer(1, frames, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = cutoff;
    const gain = this.ctx.createGain();
    gain.gain.value = vol;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(dest || this.sfxGain);
    src.start(t);
    src.onended = () => {
      try {
        src.disconnect();
        filter.disconnect();
        gain.disconnect();
      } catch {}
    };
  }

  play(name) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const seq = (notes, type = 'sine', vol = 0.26, spacing = 0.08, dur = 0.24) => {
      notes.forEach((n, i) => this.tone(n, dur, type, vol, now + i * spacing, null));
    };
    switch (name) {
      case 'click':
        this.tone(660, 0.07, 'sine', 0.16, now);
        break;
      case 'open':
        this.tone(NOTE.E5, 0.12, 'sine', 0.16, now);
        this.tone(NOTE.A5, 0.16, 'sine', 0.14, now + 0.06);
        break;
      case 'close':
        this.tone(NOTE.A5, 0.1, 'sine', 0.12, now);
        this.tone(NOTE.E5, 0.14, 'sine', 0.1, now + 0.05);
        break;
      case 'till':
        this.noise(0.16, 0.28, now, null, 700);
        this.tone(140, 0.12, 'triangle', 0.26, now, null, 95);
        break;
      case 'plant':
        this.tone(NOTE.E5, 0.12, 'sine', 0.2, now);
        this.tone(NOTE.G5, 0.16, 'sine', 0.18, now + 0.07);
        break;
      case 'water':
        this.noise(0.28, 0.15, now, null, 3200);
        [NOTE.G5, NOTE.A5, NOTE.B5, NOTE.D6].forEach((n, i) => this.tone(n, 0.1, 'sine', 0.11, now + i * 0.05));
        break;
      case 'harvest':
        seq([NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C5 * 2], 'triangle', 0.22, 0.06, 0.26);
        this.noise(0.07, 0.12, now, null, 2800);
        break;
      case 'ready':
        seq([NOTE.G5, NOTE.B5, NOTE.D6], 'sine', 0.12, 0.08, 0.3);
        break;
      case 'buy':
        this.tone(NOTE.E5, 0.08, 'triangle', 0.2, now);
        this.tone(NOTE.A5, 0.14, 'triangle', 0.2, now + 0.07);
        break;
      case 'sell':
        seq([NOTE.G5, NOTE.D6, NOTE.B5, NOTE.E6], 'triangle', 0.2, 0.055, 0.22);
        break;
      case 'coin':
        this.tone(NOTE.B5, 0.07, 'triangle', 0.18, now);
        this.tone(NOTE.E6, 0.16, 'triangle', 0.18, now + 0.06);
        break;
      case 'pet':
        this.tone(NOTE.A4, 0.16, 'sine', 0.2, now, null, NOTE.E5);
        this.tone(NOTE.E5, 0.2, 'sine', 0.16, now + 0.08);
        break;
      case 'treat':
        seq([NOTE.E5, NOTE.G5, NOTE.A5], 'sine', 0.2, 0.07, 0.22);
        break;
      case 'levelup':
        seq([NOTE.G4, NOTE.B4, NOTE.D5, NOTE.G5, NOTE.B5, NOTE.D6], 'triangle', 0.24, 0.085, 0.38);
        break;
      case 'heart':
        seq([NOTE.C5, NOTE.E5, NOTE.G5], 'sine', 0.18, 0.07, 0.3);
        break;
      case 'baby':
        seq([NOTE.G5, NOTE.A5, NOTE.B5, NOTE.D6, NOTE.G6], 'sine', 0.17, 0.1, 0.4);
        this.tone(NOTE.C5, 0.5, 'sine', 0.08, now + 0.1);
        break;
      case 'wedding':
        seq([NOTE.C4, NOTE.E4, NOTE.G4, NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C5 * 2], 'sine', 0.2, 0.13, 0.9);
        this.tone(NOTE.C3, 1.8, 'sine', 0.22, now + 0.02);
        this.tone(NOTE.G3, 1.8, 'sine', 0.16, now + 0.02);
        break;
      case 'weddingBell':
        this.tone(NOTE.G5, 1.4, 'sine', 0.2, now);
        this.tone(NOTE.C5 * 2, 1.8, 'sine', 0.14, now + 0.08);
        this.tone(NOTE.E5, 1.2, 'triangle', 0.12, now + 0.16);
        break;
      case 'fanfare':
        seq([NOTE.G4, NOTE.B4, NOTE.D5, NOTE.G5, NOTE.B5, NOTE.D6, NOTE.E6], 'triangle', 0.22, 0.1, 0.45);
        break;
      case 'sleep':
        seq([NOTE.E5, NOTE.D5, NOTE.C5, NOTE.G4], 'sine', 0.16, 0.16, 0.55);
        break;
      case 'error':
        this.tone(220, 0.11, 'triangle', 0.16, now, null, 175);
        break;
      default:
        this.tone(NOTE.E5, 0.08, 'sine', 0.13, now);
    }
  }
}
