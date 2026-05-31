type OscType = OscillatorType;

class AudioEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private _enabled = true;

  private ensureCtx(): AudioContext {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.master = this.ctx.createGain();
      this.master.gain.value = 1;
      this.master.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  async resume(): Promise<void> {
    const ctx = this.ensureCtx();
    if (ctx.state === "suspended") await ctx.resume();
  }

  private get dest(): GainNode {
    this.ensureCtx();
    return this.master!;
  }

  setEnabled(val: boolean) {
    this._enabled = val;
  }

  get enabled() {
    return this._enabled;
  }

  private osc(type: OscType, freq: number, t: number, dur: number, peak: number) {
    const ctx = this.ensureCtx();
    const now = ctx.currentTime;

    const g = ctx.createGain();
    g.connect(this.dest);
    g.gain.setValueAtTime(0.0001, now + t);
    g.gain.linearRampToValueAtTime(peak, now + t + Math.min(0.015, dur * 0.1));
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    o.connect(g);
    o.start(now + t);
    o.stop(now + t + dur + 0.05);
  }

  private noise(t: number, dur: number, vol: number, f1: number, f2: number) {
    const ctx = this.ensureCtx();
    const now = ctx.currentTime;
    const sr = ctx.sampleRate;
    const n = Math.floor(sr * dur);
    const buf = ctx.createBuffer(1, n, sr);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filt = ctx.createBiquadFilter();
    filt.type = "bandpass";
    filt.frequency.setValueAtTime(f1, now + t);
    filt.frequency.exponentialRampToValueAtTime(f2, now + t + dur);
    filt.Q.value = 1.5;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now + t);
    g.gain.linearRampToValueAtTime(vol, now + t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

    src.connect(filt);
    filt.connect(g);
    g.connect(this.dest);
    src.start(now + t);
    src.stop(now + t + dur + 0.05);
  }

  playLoadingIntro() {
    if (!this._enabled) return;
    // 1. Deep bass impact
    this.osc("sine", 55, 0, 0.7, 0.7);
    this.osc("sine", 110, 0, 0.45, 0.35);
    // 2. Rising cinematic swell
    this.noise(0.2, 1.2, 0.07, 150, 900);
    [80, 120, 160].forEach((f, i) => this.osc("sine", f, 0.25 + i * 0.08, 1.1, 0.12));
    // 3. Futuristic shimmer
    [3500, 5000, 7000].forEach((f, i) => this.osc("sine", f, 1.0 + i * 0.07, 0.38, 0.038 - i * 0.004));
    // 4. Gold energy sweep
    this.noise(1.5, 0.55, 0.06, 700, 2800);
    this.osc("triangle", 440, 1.5, 0.55, 0.1);
    this.osc("sine", 880, 1.62, 0.4, 0.07);
    // 5. Completion chord (C major)
    [261.63, 329.63, 392.0].forEach((f, i) => this.osc("sine", f, 2.0 + i * 0.07, 1.0, 0.12));
  }

  playButtonClick() {
    if (!this._enabled) return;
    this.osc("sine", 820, 0, 0.07, 0.2);
    this.osc("sine", 1240, 0.006, 0.05, 0.1);
  }

  playNavHover() {
    if (!this._enabled) return;
    this.osc("sine", 1700, 0, 0.022, 0.045);
  }

  playSectionTransition() {
    if (!this._enabled) return;
    this.noise(0, 0.22, 0.055, 350, 1700);
    this.osc("sine", 520, 0, 0.18, 0.045);
  }

  playCardHover() {
    if (!this._enabled) return;
    this.osc("sine", 1350, 0, 0.032, 0.028);
  }

  playPortfolioReveal() {
    if (!this._enabled) return;
    this.noise(0, 0.65, 0.055, 400, 2400);
    [523.25, 659.25, 783.99].forEach((f, i) => this.osc("sine", f, 0.1 + i * 0.1, 0.6, 0.1));
  }

  playPortfolioActivation() {
    if (!this._enabled) return;
    this.noise(0, 0.38, 0.08, 500, 3600);
    [440, 554.37, 659.25, 880].forEach((f, i) =>
      this.osc("triangle", f, i * 0.055, 0.45 - i * 0.05, 0.09 - i * 0.01)
    );
  }

  playFormFocus() {
    if (!this._enabled) return;
    this.osc("sine", 1020, 0, 0.055, 0.07);
  }

  playFormSuccess() {
    if (!this._enabled) return;
    this.osc("sine", 900, 0, 0.04, 0.15);
    this.osc("sine", 659.25, 0.07, 0.5, 0.2);
    this.osc("sine", 783.99, 0.18, 0.5, 0.18);
    [523.25, 659.25, 783.99].forEach((f, i) => this.osc("sine", f, 0.42 + i * 0.07, 0.85, 0.14));
  }

  playEmailClick() {
    if (!this._enabled) return;
    this.osc("sine", 690, 0, 0.1, 0.15);
    this.osc("sine", 1035, 0.02, 0.08, 0.09);
  }

  playWhatsAppClick() {
    if (!this._enabled) return;
    this.osc("sine", 620, 0, 0.1, 0.15);
    this.osc("sine", 930, 0.03, 0.08, 0.1);
    this.osc("sine", 1240, 0.06, 0.06, 0.07);
  }
}

export const audioEngine = new AudioEngine();
