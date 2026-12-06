// Web Audio API synthesizer for funny Roblox-style sound effects
class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('propox_roblox_muted') === 'true';
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMuted(val) {
    this.muted = Boolean(val);
    localStorage.setItem('propox_roblox_muted', String(this.muted));
    if (this.muted && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {
        // ignore
      }
    }
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  _playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.25, delay = 0) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration);
  }

  // Funny "boing/pop" when switching lanes
  playMove() {
    this.init();
    this._playTone(320, 560, 0.09, 'triangle', 0.18);
  }

  // Speed boost whoosh when pressing Up Arrow
  playBoost() {
    this.init();
    this._playTone(350, 950, 0.18, 'sine', 0.22, 0);
    this._playTone(550, 1200, 0.14, 'triangle', 0.16, 0.05);
  }

  // Cheerful Roblox coin/door pass chime
  playCorrect() {
    this.init();
    this._playTone(523.25, 523.25, 0.1, 'triangle', 0.25, 0);
    this._playTone(659.25, 659.25, 0.1, 'triangle', 0.25, 0.08);
    this._playTone(783.99, 1046.5, 0.24, 'sine', 0.28, 0.16);
  }

  // Funny cartoon falling voice ("Ααααα-οοουφ!") + Roblox-inspired "Oof!"
  playFallOof() {
    this.init();
    if (this.muted || !this.ctx) return;

    const now = this.ctx.currentTime;

    // 1. Cartoon vibrato vocal scream ("Aaaah-oooof!") with formant filter
    const voiceOsc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const formant = this.ctx.createBiquadFilter();
    const voiceGain = this.ctx.createGain();

    voiceOsc.type = 'sawtooth';
    voiceOsc.frequency.setValueAtTime(520, now);
    voiceOsc.frequency.exponentialRampToValueAtTime(140, now + 0.85);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(16, now);
    lfoGain.gain.setValueAtTime(28, now);
    lfo.connect(lfoGain);
    lfoGain.connect(voiceOsc.frequency);

    formant.type = 'bandpass';
    formant.Q.setValueAtTime(4.5, now);
    formant.frequency.setValueAtTime(950, now);
    formant.frequency.exponentialRampToValueAtTime(340, now + 0.85);

    voiceGain.gain.setValueAtTime(0.01, now);
    voiceGain.gain.linearRampToValueAtTime(0.32, now + 0.05);
    voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);

    voiceOsc.connect(formant);
    formant.connect(voiceGain);
    voiceGain.connect(this.ctx.destination);

    voiceOsc.start(now);
    lfo.start(now);
    voiceOsc.stop(now + 0.9);
    lfo.stop(now + 0.9);

    // 2. Funny splat boing at the bottom
    this._playTone(120, 280, 0.16, 'square', 0.14, 0.82);
  }

  // Countdown tick
  playTick() {
    this.init();
    this._playTone(880, 660, 0.06, 'sine', 0.12);
  }

  // Victory fanfare
  playVictory() {
    this.init();
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.12, 0.24, 0.36, 0.52, 0.65];
    const durs = [0.11, 0.11, 0.11, 0.15, 0.11, 0.45];
    notes.forEach((n, i) => {
      this._playTone(n, n, durs[i], 'triangle', 0.28, times[i]);
    });
  }

  // Funny Game Over descending trombone
  playGameOver() {
    this.init();
    const notes = [392, 369.99, 349.23, 311.13];
    notes.forEach((n, i) => {
      const dur = i === 3 ? 0.55 : 0.22;
      this._playTone(n, i === 3 ? n * 0.85 : n, dur, 'sawtooth', 0.2, i * 0.24);
    });
  }
}

window.soundManager = new SoundManager();
