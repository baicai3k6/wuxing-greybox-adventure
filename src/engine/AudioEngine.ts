import { ElementType, ReactionType } from '../types/game';

/**
 * Procedural Web Audio synthesizer for Wu Xing + Wind/Lightning casts,
 * Quench Explosions, Kiln Petrification, Bellows Flares, survival cooking, and bullet-time.
 */
export class AudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  public muted = false;

  public unlock(): void {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 18000;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.3;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.3, this.ctx.currentTime, 0.04);
    }
  }

  public setBulletTime(active: boolean): void {
    if (!this.filterNode || !this.ctx) return;
    this.filterNode.frequency.setTargetAtTime(active ? 920 : 18000, this.ctx.currentTime, 0.08);
  }

  private get output(): AudioNode | null {
    if (this.muted || !this.ctx || !this.filterNode) return null;
    return this.filterNode;
  }

  private createNoiseBuffer(duration: number): AudioBuffer | null {
    if (!this.ctx) return null;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * duration));
    const buffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  public playCast(element: ElementType): void {
    if (!this.output || !this.ctx) return;
    const now = this.ctx.currentTime;
    switch (element) {
      case 'wood':
        this.playNoiseBurst(0.2, 1200, 420, 0.22);
        this.playTone('triangle', 320, 480, 0.18, 0.16);
        break;
      case 'fire':
        this.playNoiseBurst(0.24, 920, 220, 0.34);
        this.playTone('sawtooth', 240, 105, 0.2, 0.16);
        break;
      case 'water':
        this.playNoiseBurst(0.32, 2400, 720, 0.28);
        this.playTone('sine', 540, 310, 0.22, 0.13);
        break;
      case 'earth':
        this.playTone('sawtooth', 120, 48, 0.28, 0.28);
        this.playNoiseBurst(0.22, 420, 120, 0.26);
        break;
      case 'metal':
        this.playTone('triangle', 1420, 960, 0.16, 0.22);
        this.playTone('sine', 2160, 1520, 0.22, 0.14, now + 0.02);
        break;
      case 'wind':
        this.playNoiseBurst(0.36, 2600, 520, 0.32);
        this.playTone('sine', 380, 620, 0.24, 0.1);
        break;
      case 'lightning':
        this.playNoiseBurst(0.16, 5200, 1400, 0.36);
        this.playTone('sawtooth', 920, 180, 0.18, 0.2);
        break;
    }
  }

  public playReaction(reaction: ReactionType): void {
    if (!this.output || !this.ctx) return;
    const now = this.ctx.currentTime;
    switch (reaction) {
      case 'quench_explosion':
        this.playNoiseBurst(0.5, 2800, 180, 0.55);
        this.playTone('sawtooth', 165, 36, 0.45, 0.36);
        this.playTone('triangle', 1280, 520, 0.24, 0.2, now + 0.03);
        break;
      case 'wildfire':
      case 'bellows_flare':
      case 'sky_ignition':
        this.playNoiseBurst(0.42, 820, 120, 0.45);
        this.playTone('sawtooth', 150, 52, 0.36, 0.26);
        break;
      case 'electro_conduction':
        this.playNoiseBurst(0.22, 6200, 1900, 0.34);
        this.playTone('square', 980, 420, 0.12, 0.14);
        this.playTone('square', 1360, 580, 0.14, 0.12, now + 0.06);
        break;
      case 'timber_shatter':
        this.playTone('triangle', 1560, 740, 0.22, 0.26);
        this.playNoiseBurst(0.22, 2200, 600, 0.3);
        break;
      case 'kiln_petrify':
      case 'molten_smelt':
      case 'earth_plug':
        this.playTone('sawtooth', 135, 45, 0.32, 0.28);
        this.playNoiseBurst(0.28, 700, 180, 0.26);
        break;
      case 'overgrowth':
        this.playTone('sine', 420, 660, 0.22, 0.16);
        this.playTone('sine', 660, 880, 0.26, 0.14, now + 0.08);
        break;
      default:
        this.playNoiseBurst(0.28, 3000, 1000, 0.2);
        break;
    }
  }

  public playDash(): void {
    this.playNoiseBurst(0.14, 1600, 500, 0.18);
  }

  public playHit(heavy = false): void {
    this.playTone('triangle', heavy ? 160 : 240, 75, heavy ? 0.22 : 0.12, heavy ? 0.26 : 0.15);
  }

  public playChime(): void {
    if (!this.output || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone('triangle', f, f * 1.01, 0.28, 0.16, now + i * 0.08);
    });
  }

  public playCook(): void {
    this.playNoiseBurst(0.28, 3200, 1800, 0.18);
    this.playTone('sine', 580, 780, 0.2, 0.14);
  }

  public playBossRoar(): void {
    this.playTone('sawtooth', 115, 44, 0.72, 0.34);
    this.playNoiseBurst(0.6, 480, 110, 0.34);
  }

  private playTone(
    type: OscillatorType,
    startFreq: number,
    endFreq: number,
    duration: number,
    volume: number,
    startTime?: number
  ): void {
    const out = this.output;
    if (!out || !this.ctx) return;
    const t0 = startTime ?? this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, t0);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + duration);

    gain.gain.setValueAtTime(0.001, t0);
    gain.gain.linearRampToValueAtTime(volume, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  private playNoiseBurst(
    duration: number,
    startCutoff: number,
    endCutoff: number,
    volume: number
  ): void {
    const out = this.output;
    if (!out || !this.ctx) return;
    const buf = this.createNoiseBuffer(duration);
    if (!buf) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(startCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, endCutoff), now + duration);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(now);
  }
}
