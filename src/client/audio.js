// PAWNFALL — tiny WebAudio synth for UI and rooftop cues (no audio assets needed).

export class SoundKit {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.level = 0.5;
  }

  ensure() {
    if (this.ctx) return this.ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : this.level;
      this.master.connect(this.ctx.destination);
    } catch {
      this.ctx = null;
      this.master = null;
    }
    return this.ctx;
  }

  unlock() {
    if (this.muted) return;
    const ctx = this.ensure();
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.master && this.ctx) {
      try { this.master.gain.setTargetAtTime(this.muted ? 0 : this.level, this.ctx.currentTime, 0.02); } catch { this.master.gain.value = this.muted ? 0 : this.level; }
    }
    if (!this.muted) this.unlock();
  }

  tone(freq, end, dur = 0.12, type = 'sine', vol = 0.2, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, freq), t);
    if (end) osc.frequency.exponentialRampToValueAtTime(Math.max(20, end), t + dur);
    const attack = Math.min(0.018, dur * 0.25);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.04);
  }

  noise(dur = 0.12, vol = 0.12, freq = 1400, q = 0.8, delay = 0) {
    if (this.muted) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    const gain = ctx.createGain();
    gain.gain.value = vol;
    src.connect(filter).connect(gain).connect(this.master);
    src.start(ctx.currentTime + delay);
  }

  click() { this.tone(540, 690, 0.055, 'triangle', 0.09); }
  error() { this.tone(240, 150, 0.2, 'square', 0.06); }
  denied() { this.tone(190, 120, 0.13, 'sawtooth', 0.055); }
  count(n) { this.tone(n <= 1 ? 660 : n === 2 ? 550 : 460, 0, 0.15, 'triangle', 0.2); }
  go() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0, 0.17, 'triangle', 0.19, i * 0.085)); }

  pickup(golden = false, loud = true) {
    const v = loud ? 1 : 0.3;
    if (golden) [784, 988, 1319, 1568].forEach((f, i) => this.tone(f, 0, 0.15, 'triangle', 0.17 * v, i * 0.055));
    else { this.tone(740, 980, 0.09, 'sine', 0.12 * v); this.tone(1110, 0, 0.08, 'triangle', 0.06 * v, 0.05); }
  }

  dash() { this.noise(0.16, 0.11, 1700, 0.7); this.tone(260, 680, 0.17, 'sine', 0.11); }
  snareFire() { this.tone(900, 330, 0.16, 'sawtooth', 0.055); this.noise(0.08, 0.075, 2400, 1.1); }
  snareHit(loud = true, golden = false) {
    const v = loud ? 1 : 0.35;
    this.noise(0.1, 0.13 * v, 1500, 0.7);
    this.tone(170, 72, 0.2, 'triangle', 0.19 * v);
    if (golden) [988, 1319, 1568].forEach((f, i) => this.tone(f, 0, 0.14, 'triangle', 0.13 * v, 0.04 + i * 0.05));
  }

  snag(golden = false, loud = true) {
    const v = loud ? 1 : 0.4;
    this.tone(640, 990, 0.14, 'triangle', 0.14 * v);
    if (golden) [880, 1175, 1568].forEach((f, i) => this.tone(f, 0, 0.15, 'triangle', 0.16 * v, 0.06 + i * 0.055));
    else this.tone(1320, 0, 0.09, 'sine', 0.07 * v, 0.07);
  }

  bank(golden = false, loud = true) {
    const v = loud ? 1 : 0.5;
    const notes = golden ? [523, 659, 784, 1047, 1319, 1568] : [523, 659, 784, 1047];
    notes.forEach((f, i) => this.tone(f, 0, 0.2, 'triangle', 0.16 * v, i * 0.07));
    this.tone(150, 62, 0.24, 'sine', 0.2 * v);
    if (golden) this.noise(0.45, 0.08 * v, 3200, 0.5, 0.08);
  }

  goldenSpawn() {
    [1047, 1319, 1568, 2093].forEach((f, i) => this.tone(f, 0, 0.24, 'sine', 0.13, i * 0.065));
    this.tone(262, 392, 0.4, 'triangle', 0.11);
  }

  overtime() {
    this.tone(196, 784, 0.5, 'sawtooth', 0.06);
    [392, 523, 659, 880].forEach((f, i) => this.tone(f, 0, 0.22, 'triangle', 0.16, 0.12 + i * 0.09));
    this.noise(0.5, 0.07, 2600, 0.6, 0.05);
  }

  result(kind = 'win') {
    if (kind === 'win') {
      [523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, 0, 0.26, 'triangle', 0.19, i * 0.13));
      [1047, 1319, 1568].forEach((f) => this.tone(f, 0, 0.7, 'sine', 0.08, 0.72));
    } else if (kind === 'tie') {
      [523, 659, 523, 659].forEach((f, i) => this.tone(f, 0, 0.24, 'triangle', 0.16, i * 0.14));
    } else {
      [392, 330, 262, 196].forEach((f, i) => this.tone(f, 0, 0.28, 'triangle', 0.16, i * 0.15));
    }
  }
}
