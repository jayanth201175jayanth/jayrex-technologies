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
    const ctx = this.ensureCtx();
    const now = ctx.currentTime;

    // Helper: heavy broadband noise layer
    const rocketNoise = (t: number, dur: number, vol: number, f1: number, f2: number, q = 0.8) => {
      const n = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, n, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;

      const src = ctx.createBufferSource();
      src.buffer = buf;

      // Low-pass for rumble body
      const lpf = ctx.createBiquadFilter();
      lpf.type = "lowpass";
      lpf.frequency.setValueAtTime(f2, now + t);

      // Bandpass for character
      const bpf = ctx.createBiquadFilter();
      bpf.type = "bandpass";
      bpf.frequency.setValueAtTime(f1, now + t);
      bpf.frequency.exponentialRampToValueAtTime(f2 * 1.5, now + t + dur);
      bpf.Q.value = q;

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + t);
      g.gain.linearRampToValueAtTime(vol, now + t + Math.min(0.08, dur * 0.15));
      g.gain.setValueAtTime(vol, now + t + dur * 0.7);
      g.gain.exponentialRampToValueAtTime(0.0001, now + t + dur);

      src.connect(lpf);
      lpf.connect(bpf);
      bpf.connect(g);
      g.connect(this.dest);
      src.start(now + t);
      src.stop(now + t + dur + 0.1);
    };

    // ── PHASE 1: Pre-ignition deep rumble (t=0 → 0.5s) ──────────────────
    // Sub-bass groan
    this.osc("sine", 30, 0, 0.8, 0.9);
    this.osc("sine", 45, 0, 0.7, 0.75);
    this.osc("sine", 60, 0, 0.6, 0.6);
    // Low-end noise bed
    rocketNoise(0, 0.6, 0.55, 40, 120, 0.5);

    // ── PHASE 2: Ignition burst / crackle (t=0.3 → 0.8s) ────────────────
    // Sharp ignition transient
    this.osc("sawtooth", 80, 0.3, 0.05, 0.95);
    this.osc("square", 55, 0.3, 0.04, 0.85);
    // Broadband crackle
    rocketNoise(0.3, 0.5, 0.7, 100, 800, 1.2);
    rocketNoise(0.35, 0.4, 0.5, 300, 2000, 0.9);

    // ── PHASE 3: Rising thrust (t=0.6 → 2.0s) ───────────────────────────
    // Heavy sustained roar — multiple noise layers
    rocketNoise(0.6, 1.6, 0.85, 60, 400, 0.6);   // deep rumble core
    rocketNoise(0.65, 1.5, 0.65, 200, 1500, 0.8); // mid crackle
    rocketNoise(0.7, 1.4, 0.4, 800, 4000, 1.0);   // high sizzle
    // Bass oscillators reinforcing the roar
    this.osc("sine", 35, 0.6, 1.5, 0.85);
    this.osc("sine", 55, 0.7, 1.4, 0.7);
    this.osc("triangle", 110, 0.8, 1.2, 0.45);

    // ── PHASE 4: Full liftoff peak (t=1.2 → 2.5s) ──────────────────────
    rocketNoise(1.2, 1.3, 0.9, 50, 600, 0.5);    // max roar
    rocketNoise(1.3, 1.2, 0.7, 150, 2500, 0.7);  // crackle layer
    this.osc("sine", 28, 1.2, 1.2, 0.9);          // sub-bass punch
    this.osc("sine", 42, 1.2, 1.1, 0.8);

    // ── PHASE 5: Tail — rocket ascending, volume trailing (t=2.2 → 2.8s) ─
    rocketNoise(2.2, 0.7, 0.45, 200, 3000, 0.6);
    this.osc("sine", 55, 2.2, 0.6, 0.4);
    // Short completion boom
    this.osc("sine", 65, 2.5, 0.3, 0.6);
    this.osc("sine", 130, 2.5, 0.25, 0.35);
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
