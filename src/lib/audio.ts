// Web Audio API Synthesizer for Soothing Beach Ocean Waves

class OceanWaveSound {
  private ctx: AudioContext | null = null;
  private noiseNode: AudioNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private gainNode: GainNode | null = null;
  private intervalId: any = null;
  private isPlaying = false;

  public start() {
    if (this.isPlaying) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Create pink/white noise buffer for gentle ocean waves
      const bufferSize = 2 * this.ctx.sampleRate;
      const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        output[i] *= 0.11; // soft volume
        b6 = white * 0.115926;
      }

      const whiteNoise = this.ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      // Lowpass filter for underwater ocean swelling
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(300, this.ctx.currentTime);

      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.08, this.ctx.currentTime);

      whiteNoise.connect(this.filterNode);
      this.filterNode.connect(this.gainNode);
      this.gainNode.connect(this.ctx.destination);

      whiteNoise.start();
      this.noiseNode = whiteNoise;
      this.isPlaying = true;

      // Modulate lowpass cutoff & volume to simulate rhythmic sea waves (in and out)
      let cycle = 0;
      this.intervalId = setInterval(() => {
        if (!this.ctx || !this.filterNode || !this.gainNode) return;
        cycle += 0.08;
        const waveProgress = (Math.sin(cycle) + 1) / 2; // 0 to 1
        const freq = 200 + waveProgress * 450; // 200Hz to 650Hz
        const gain = 0.03 + waveProgress * 0.07; // gentle swell

        this.filterNode.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.4);
        this.gainNode.gain.setTargetAtTime(gain, this.ctx.currentTime, 0.4);
      }, 200);

    } catch (e) {
      console.warn('Audio synthesis not supported or blocked:', e);
    }
  }

  public stop() {
    if (!this.isPlaying) return;
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start();
      return true;
    }
  }

  public getStatus() {
    return this.isPlaying;
  }
}

export const oceanAudio = new OceanWaveSound();
