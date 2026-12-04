// Synthesizes a gentle, dreamy romantic piano / music-box arpeggio using Web Audio API
// No external audio files required, works reliably across all browsers after user gesture.

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private step = 0;

  // Dreamy Fmaj7 -> Cmaj7 -> Dm9 -> Bbmaj7 romantic progression (Hz)
  private readonly sequence: number[] = [
    // Fmaj7: F4, A4, C5, E5, A5, E5
    349.23, 440.0, 523.25, 659.25, 880.0, 659.25,
    // Cmaj7: C4, G4, B4, E5, G5, E5
    261.63, 392.0, 493.88, 659.25, 783.99, 659.25,
    // Dm9: D4, A4, E5, F5, A5, E5
    293.66, 440.0, 659.25, 698.46, 880.0, 659.25,
    // Bbmaj7: Bb3, F4, A4, D5, F5, D5
    233.08, 349.23, 440.0, 587.33, 698.46, 587.33,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as {webkitAudioContext: typeof AudioContext}).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.14;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playNote(freq: number) {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;

    // Warm fundamental sine + gentle soft triangle overtone
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 2.2);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.14, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.32, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(master);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 2.7);
    osc2.stop(now + 2.7);
  }

  public start(): boolean {
    if (this.isPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    this.isPlaying = true;
    this.playNext();
    this.timerId = window.setInterval(() => {
      this.playNext();
    }, 620);
    return true;
  }

  private playNext() {
    if (!this.isPlaying) return;
    const freq = this.sequence[this.step % this.sequence.length];
    this.playNote(freq);
    this.step++;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const romanticAudio = new RomanticAudioEngine();
