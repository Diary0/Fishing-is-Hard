import { LocationId, Rarity, TimeOfDay, WeatherType } from '../types/game';

interface LocationMusicSpec {
  chords: number[][];
  melody: number[];
  stepMs: number;
  style: 'lake' | 'river' | 'coral' | 'deepsea' | 'swamp' | 'fjord' | 'volcano';
}

const LOCATION_MUSIC: Record<LocationId, LocationMusicSpec> = {
  // Warm, nostalgic Rhodes-style chords
  lake: {
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 220.0, 261.63, 329.63], // Dm9
      [130.81, 196.0, 246.94, 329.63], // Cmaj7
    ],
    melody: [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5],
    stepMs: 860,
    style: 'lake',
  },
  // Brighter, flowing arpeggiated pentatonic melody
  river: {
    chords: [
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [146.83, 220.0, 293.66, 369.99], // Dmaj7
      [164.81, 246.94, 293.66, 392.0], // Em7
      [130.81, 196.0, 293.66, 329.63], // Cadd9
    ],
    melody: [587.33, 659.25, 739.99, 783.99, 880.0, 987.77, 1174.66],
    stepMs: 680,
    style: 'river',
  },
  // Relaxed tropical / bossa-nova tinged lo-fi chords
  coral: {
    chords: [
      [146.83, 220.0, 277.18, 369.99], // Dmaj7
      [123.47, 185.0, 246.94, 329.63], // B7sus4
      [164.81, 246.94, 293.66, 392.0], // Em7
      [110.0, 196.0, 277.18, 369.99], // A13
    ],
    melody: [554.37, 587.33, 659.25, 739.99, 880.0, 987.77],
    stepMs: 740,
    style: 'coral',
  },
  // Deep, mysterious, dreamy ambient pads
  deepsea: {
    chords: [
      [130.81, 155.56, 196.0, 293.66], // Cm9
      [103.83, 155.56, 207.65, 246.94], // Abmaj7
      [174.61, 207.65, 261.63, 311.13], // Fm7
      [98.0, 146.83, 196.0, 261.63], // Gsus4
    ],
    melody: [392.0, 466.16, 523.25, 587.33, 622.25, 783.99],
    stepMs: 1120,
    style: 'deepsea',
  },
  // Deep, warm, slightly bluesy / minor-pentatonic bayou electric piano
  swamp: {
    chords: [
      [164.81, 196.0, 246.94, 293.66], // Em7
      [110.0, 164.81, 196.0, 261.63], // Am7
      [146.83, 196.0, 246.94, 329.63], // Em9/D
      [123.47, 164.81, 220.0, 293.66], // Bm7add11
    ],
    melody: [329.63, 392.0, 440.0, 466.16, 493.88, 587.33, 659.25], // E minor blues pentatonic
    stepMs: 900,
    style: 'swamp',
  },
  // Crystalline, icy bell-like music-box lo-fi melody
  fjord: {
    chords: [
      [220.0, 277.18, 329.63, 415.3], // Amaj7
      [185.0, 220.0, 277.18, 329.63], // F#m7
      [146.83, 220.0, 277.18, 369.99], // Dmaj7
      [164.81, 246.94, 329.63, 415.3], // Emaj7
    ],
    melody: [659.25, 739.99, 830.61, 880.0, 987.77, 1108.73, 1318.51],
    stepMs: 760,
    style: 'fjord',
  },
  // Meditative, warm, deep dark synth-pad volcanic chords
  volcano: {
    chords: [
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [116.54, 174.61, 220.0, 293.66], // Bbmaj7
      [98.0, 146.83, 174.61, 233.08], // Gm7
      [110.0, 164.81, 220.0, 293.66], // Asus4
    ],
    melody: [293.66, 349.23, 392.0, 440.0, 523.25, 587.33],
    stepMs: 1160,
    style: 'volcano',
  },
};

/**
 * Procedural cozy Lo-Fi music, location-specific nature ambience,
 * and fishing sound effects engine using pure Web Audio API.
 * Handles document visibility changes cleanly to prevent background audio stacking/glitches.
 */
class CozySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;

  // Continuous procedural noise beds
  private rainGain: GainNode | null = null;
  private riverGain: GainNode | null = null;
  private waveGain: GainNode | null = null;
  private swellGain: GainNode | null = null;
  private swampGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private volcanoGain: GainNode | null = null;
  private continuousSources: AudioScheduledSourceNode[] = [];

  private isMuted = false;
  private isStarted = false;
  private isPageHidden = typeof document !== 'undefined' ? document.hidden : false;
  private visibilityBound = false;

  private musicTimer: number | null = null;
  private natureTimer: number | null = null;
  private stepIndex = 0;

  private currentLocation: LocationId = 'lake';
  private currentTimeOfDay: TimeOfDay = 'morning';
  private currentWeather: WeatherType = 'clear';
  private lastReelTick = 0;
  private nextFrogCroakAtMs = 0;
  private nextOwlHootAtMs = 0;

  private handleVisibilityChange = () => {
    this.isPageHidden = document.hidden;
    if (!this.ctx) return;

    if (this.isPageHidden) {
      // Stop schedulers immediately and suspend AudioContext to prevent stacked notes / distortion
      this.stopSchedulers();
      if (this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else {
      // Cleanly resume when user returns to the tab
      if (!this.isMuted && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      if (this.isStarted) {
        this.startSchedulers();
      }
    }
  };

  public initAndStart(muted: boolean) {
    this.isMuted = muted;

    if (!this.visibilityBound && typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', this.handleVisibilityChange);
      this.visibilityBound = true;
    }

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = muted ? 0 : 0.72;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.28;
      this.musicGain.connect(this.masterGain);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.24;
      this.ambientGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.56;
      this.sfxGain.connect(this.masterGain);

      this.setupContinuousNatureBeds();
    }

    if (!this.isPageHidden && !this.isMuted && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    if (!this.isStarted) {
      this.isStarted = true;
      if (!this.isPageHidden) {
        this.startSchedulers();
      }
    }

    this.updateAmbientMix();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.72, now, 0.06);

      if (!muted && !this.isPageHidden && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    }
  }

  public setWeather(weather: WeatherType) {
    this.currentWeather = weather;
    this.updateAmbientMix();
  }

  public setLocation(location: LocationId) {
    if (this.currentLocation === location) return;
    this.currentLocation = location;
    this.stepIndex = 0;
    this.updateAmbientMix();

    // Restart music scheduler with the new location's tempo
    if (this.isStarted && !this.isPageHidden) {
      this.restartMusicLoop();
    }
  }

  public setTimeOfDay(timeOfDay: TimeOfDay) {
    this.currentTimeOfDay = timeOfDay;
  }

  private createPinkNoiseBuffer(seconds = 3.0): AudioBuffer | null {
    if (!this.ctx) return null;
    const bufferSize = Math.floor(this.ctx.sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      b3 = 0.85 * b3 + white * 0.06;
      data[i] = (b0 + b1 + b2 + b3 + white * 0.015) * 1.15;
    }
    return buffer;
  }

  private setupContinuousNatureBeds() {
    if (!this.ctx || !this.ambientGain) return;
    const noiseBuffer = this.createPinkNoiseBuffer(3.2);
    if (!noiseBuffer) return;

    // 1. Cozy Rain patter bed
    const rainSrc = this.ctx.createBufferSource();
    rainSrc.buffer = noiseBuffer;
    rainSrc.loop = true;
    const rainFilter = this.ctx.createBiquadFilter();
    rainFilter.type = 'lowpass';
    rainFilter.frequency.value = 1150;
    const rainGain = this.ctx.createGain();
    rainGain.gain.value = 0;
    rainSrc.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(this.ambientGain);
    rainSrc.start();
    this.rainGain = rainGain;
    this.continuousSources.push(rainSrc);

    // 2. Kristal Nehir babbling brook/stream bed (gentle bandpass murmur)
    const riverSrc = this.ctx.createBufferSource();
    riverSrc.buffer = noiseBuffer;
    riverSrc.loop = true;
    const riverFilter = this.ctx.createBiquadFilter();
    riverFilter.type = 'bandpass';
    riverFilter.frequency.value = 680;
    riverFilter.Q.value = 0.9;
    const riverLfo = this.ctx.createOscillator();
    riverLfo.frequency.value = 0.35;
    const riverLfoGain = this.ctx.createGain();
    riverLfoGain.gain.value = 140;
    riverLfo.connect(riverLfoGain);
    riverLfoGain.connect(riverFilter.frequency);
    const riverGain = this.ctx.createGain();
    riverGain.gain.value = 0;
    riverSrc.connect(riverFilter);
    riverFilter.connect(riverGain);
    riverGain.connect(this.ambientGain);
    riverSrc.start();
    riverLfo.start();
    this.riverGain = riverGain;
    this.continuousSources.push(riverSrc, riverLfo);

    // 3. Mercan Koyu gentle ocean wave wash (slow LFO breathing filter)
    const waveSrc = this.ctx.createBufferSource();
    waveSrc.buffer = noiseBuffer;
    waveSrc.loop = true;
    const waveFilter = this.ctx.createBiquadFilter();
    waveFilter.type = 'lowpass';
    waveFilter.frequency.value = 460;
    const waveLfo = this.ctx.createOscillator();
    waveLfo.frequency.value = 0.12; // ~8 second gentle tide breath
    const waveLfoGain = this.ctx.createGain();
    waveLfoGain.gain.value = 260;
    waveLfo.connect(waveLfoGain);
    waveLfoGain.connect(waveFilter.frequency);
    const waveGain = this.ctx.createGain();
    waveGain.gain.value = 0;
    waveSrc.connect(waveFilter);
    waveFilter.connect(waveGain);
    waveGain.connect(this.ambientGain);
    waveSrc.start();
    waveLfo.start();
    this.waveGain = waveGain;
    this.continuousSources.push(waveSrc, waveLfo);

    // 4. Sisli Açık Deniz deep ocean swell bed (low warm rumble)
    const swellSrc = this.ctx.createBufferSource();
    swellSrc.buffer = noiseBuffer;
    swellSrc.loop = true;
    const swellFilter = this.ctx.createBiquadFilter();
    swellFilter.type = 'lowpass';
    swellFilter.frequency.value = 220;
    const swellLfo = this.ctx.createOscillator();
    swellLfo.frequency.value = 0.08;
    const swellLfoGain = this.ctx.createGain();
    swellLfoGain.gain.value = 85;
    swellLfo.connect(swellLfoGain);
    swellLfoGain.connect(swellFilter.frequency);
    const swellGain = this.ctx.createGain();
    swellGain.gain.value = 0;
    swellSrc.connect(swellFilter);
    swellFilter.connect(swellGain);
    swellGain.connect(this.ambientGain);
    swellSrc.start();
    swellLfo.start();
    this.swellGain = swellGain;
    this.continuousSources.push(swellSrc, swellLfo);

    // 5. Gizemli Bataklık soft marsh air bed
    const swampSrc = this.ctx.createBufferSource();
    swampSrc.buffer = noiseBuffer;
    swampSrc.loop = true;
    const swampFilter = this.ctx.createBiquadFilter();
    swampFilter.type = 'bandpass';
    swampFilter.frequency.value = 340;
    swampFilter.Q.value = 1.4;
    const swampGain = this.ctx.createGain();
    swampGain.gain.value = 0;
    swampSrc.connect(swampFilter);
    swampFilter.connect(swampGain);
    swampGain.connect(this.ambientGain);
    swampSrc.start();
    this.swampGain = swampGain;
    this.continuousSources.push(swampSrc);

    // 6. Buzul Fiyordu soft winter wind breeze bed
    const windSrc = this.ctx.createBufferSource();
    windSrc.buffer = noiseBuffer;
    windSrc.loop = true;
    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 540;
    windFilter.Q.value = 1.8;
    const windLfo = this.ctx.createOscillator();
    windLfo.frequency.value = 0.14;
    const windLfoGain = this.ctx.createGain();
    windLfoGain.gain.value = 190;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    const windGain = this.ctx.createGain();
    windGain.gain.value = 0;
    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.ambientGain);
    windSrc.start();
    windLfo.start();
    this.windGain = windGain;
    this.continuousSources.push(windSrc, windLfo);

    // 7. Volkanik Lagün low distant volcanic rumble bed
    const volcanoSrc = this.ctx.createBufferSource();
    volcanoSrc.buffer = noiseBuffer;
    volcanoSrc.loop = true;
    const volcanoFilter = this.ctx.createBiquadFilter();
    volcanoFilter.type = 'lowpass';
    volcanoFilter.frequency.value = 110;
    const volcanoLfo = this.ctx.createOscillator();
    volcanoLfo.frequency.value = 0.09;
    const volcanoLfoGain = this.ctx.createGain();
    volcanoLfoGain.gain.value = 35;
    volcanoLfo.connect(volcanoLfoGain);
    volcanoLfoGain.connect(volcanoFilter.frequency);
    const volcanoGain = this.ctx.createGain();
    volcanoGain.gain.value = 0;
    volcanoSrc.connect(volcanoFilter);
    volcanoFilter.connect(volcanoGain);
    volcanoGain.connect(this.ambientGain);
    volcanoSrc.start();
    volcanoLfo.start();
    this.volcanoGain = volcanoGain;
    this.continuousSources.push(volcanoSrc, volcanoLfo);
  }

  private updateAmbientMix() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const fade = (node: GainNode | null, target: number) => {
      if (!node) return;
      node.gain.cancelScheduledValues(now);
      node.gain.setTargetAtTime(target, now, 0.7);
    };

    fade(
      this.rainGain,
      this.currentWeather === 'rain' && this.currentLocation !== 'fjord' ? 0.48 : 0.0
    );
    fade(this.riverGain, this.currentLocation === 'river' ? 0.34 : 0.0);
    fade(this.waveGain, this.currentLocation === 'coral' ? 0.34 : 0.0);
    fade(this.swellGain, this.currentLocation === 'deepsea' ? 0.42 : 0.0);
    fade(this.swampGain, this.currentLocation === 'swamp' ? 0.22 : 0.0);
    fade(this.windGain, this.currentLocation === 'fjord' ? 0.28 : 0.0);
    fade(this.volcanoGain, this.currentLocation === 'volcano' ? 0.44 : 0.0);
  }

  private startSchedulers() {
    this.restartMusicLoop();
    this.startNatureLoop();
  }

  private stopSchedulers() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.natureTimer !== null) {
      window.clearTimeout(this.natureTimer);
      this.natureTimer = null;
    }
  }

  private restartMusicLoop() {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    const spec = LOCATION_MUSIC[this.currentLocation];

    const playStep = () => {
      if (
        !this.ctx ||
        !this.musicGain ||
        this.isMuted ||
        this.isPageHidden ||
        this.ctx.state !== 'running'
      ) {
        return;
      }

      const activeSpec = LOCATION_MUSIC[this.currentLocation];
      const now = this.ctx.currentTime;
      const chordIdx = Math.floor(this.stepIndex / 4) % activeSpec.chords.length;
      const beat = this.stepIndex % 4;
      const chord = activeSpec.chords[chordIdx];

      if (activeSpec.style === 'lake') {
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playWarmRhodesNote(freq, now + idx * 0.045, 2.9, 0.14);
          });
        }
        if (beat === 1 || beat === 2 || (beat === 3 && Math.random() > 0.35)) {
          const noteIdx = (this.stepIndex * 3 + chordIdx * 2) % activeSpec.melody.length;
          this.playPluckNote(activeSpec.melody[noteIdx], now + 0.04, 1.35, 0.1, 1550);
        }
      } else if (activeSpec.style === 'river') {
        // Flowing arpeggiated pentatonic pattern
        const chordNote = chord[beat % chord.length];
        this.playWarmRhodesNote(chordNote, now, 1.8, 0.13);
        if (beat === 0) {
          this.playWarmRhodesNote(chord[0] * 0.5, now, 2.4, 0.11);
        }
        // Bright dancing 8th-note bell arpeggio
        const mel1 = activeSpec.melody[(this.stepIndex * 2 + chordIdx) % activeSpec.melody.length];
        const mel2 = activeSpec.melody[(this.stepIndex * 2 + chordIdx + 2) % activeSpec.melody.length];
        this.playPluckNote(mel1, now + 0.03, 1.0, 0.095, 2200);
        if (beat === 1 || beat === 3) {
          this.playPluckNote(mel2, now + 0.34, 0.9, 0.075, 2200);
        }
      } else if (activeSpec.style === 'coral') {
        // Relaxed tropical / bossa-nova syncopated chord groove
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playPluckNote(freq, now + idx * 0.035, 1.9, 0.12, 1250);
          });
        } else if (beat === 2) {
          // Bossa syncopated mid-bar chord stab
          chord.slice(1).forEach((freq, idx) => {
            this.playPluckNote(freq, now + 0.18 + idx * 0.025, 1.1, 0.085, 1300);
          });
        }
        if (beat === 1 || beat === 3) {
          const noteIdx = (this.stepIndex * 2 + chordIdx * 3) % activeSpec.melody.length;
          this.playWarmRhodesNote(activeSpec.melody[noteIdx], now + 0.06, 1.1, 0.08);
        }
      } else if (activeSpec.style === 'swamp') {
        // Deep, warm, slightly bluesy bayou electric piano chords + moody pentatonic licks
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playWarmRhodesNote(freq, now + idx * 0.06, 3.1, 0.13);
          });
        } else if (beat === 2) {
          // Subtle bluesy bass/root pulse
          this.playWarmRhodesNote(chord[0] * 0.5, now, 1.8, 0.12);
        }
        if (beat === 1 || (beat === 3 && Math.random() > 0.25)) {
          const noteIdx = (this.stepIndex * 2 + chordIdx * 3) % activeSpec.melody.length;
          this.playPluckNote(activeSpec.melody[noteIdx], now + 0.08, 1.45, 0.085, 1180);
        }
      } else if (activeSpec.style === 'fjord') {
        // Crystalline bell-like music-box lo-fi melody over soft glassy chords
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playAmbientPadNote(freq, now + idx * 0.05, 3.0, 0.085);
          });
        }
        const mel1 = activeSpec.melody[(this.stepIndex * 2 + chordIdx) % activeSpec.melody.length];
        this.playMusicBoxNote(mel1, now + 0.03, 1.6, 0.085);
        if (beat === 1 || beat === 3) {
          const mel2 =
            activeSpec.melody[(this.stepIndex * 2 + chordIdx + 3) % activeSpec.melody.length];
          this.playMusicBoxNote(mel2, now + 0.38, 1.35, 0.06);
        }
      } else if (activeSpec.style === 'volcano') {
        // Meditative, warm, deep dark synth-pad lo-fi chords + sparse resonant ember tones
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playAmbientPadNote(freq, now + idx * 0.09, 4.6, 0.12);
          });
          // Deep warm sub-root drone
          this.playAmbientPadNote(chord[0] * 0.5, now, 4.4, 0.09);
        }
        if ((beat === 1 || beat === 3) && Math.random() > 0.3) {
          const noteIdx = (this.stepIndex + chordIdx * 2) % activeSpec.melody.length;
          this.playWarmRhodesNote(activeSpec.melody[noteIdx], now + 0.12, 2.4, 0.07);
        }
      } else {
        // Deep Sea: dreamy slow-attack ambient pads + sparse high harmonic shimmer
        if (beat === 0) {
          chord.forEach((freq, idx) => {
            this.playAmbientPadNote(freq, now + idx * 0.08, 4.4, 0.12);
          });
        }
        if (beat === 2 && Math.random() > 0.2) {
          const noteIdx = (this.stepIndex + chordIdx * 2) % activeSpec.melody.length;
          this.playAmbientPadNote(activeSpec.melody[noteIdx], now + 0.1, 2.8, 0.065);
        }
      }

      this.stepIndex++;
    };

    playStep();
    this.musicTimer = window.setInterval(playStep, spec.stepMs);
  }

  private startNatureLoop() {
    if (this.natureTimer !== null) {
      window.clearTimeout(this.natureTimer);
      this.natureTimer = null;
    }

    const scheduleNext = () => {
      const delayMs = 4200 + Math.random() * 4200;
      this.natureTimer = window.setTimeout(() => {
        this.natureTimer = null;
        if (
          this.ctx &&
          this.ambientGain &&
          !this.isMuted &&
          !this.isPageHidden &&
          this.ctx.state === 'running'
        ) {
          this.triggerLocationNatureSfx();
        }
        if (this.isStarted && !this.isPageHidden) {
          scheduleNext();
        }
      }, delayMs);
    };

    scheduleNext();
  }

  private triggerLocationNatureSfx() {
    if (!this.ctx || !this.ambientGain) return;
    const now = this.ctx.currentTime;
    const nowMs = performance.now();

    if (this.currentLocation === 'lake') {
      const isDuskOrNight =
        this.currentTimeOfDay === 'sunset' || this.currentTimeOfDay === 'night';

      if (isDuskOrNight) {
        // Schedule frog croaks strictly once every 30 to 50 seconds so it remains distant & cozy
        if (this.nextFrogCroakAtMs === 0) {
          this.nextFrogCroakAtMs = nowMs + 18000 + Math.random() * 14000;
        }
        if (nowMs >= this.nextFrogCroakAtMs) {
          this.playFrogCroak(now);
          this.nextFrogCroakAtMs = nowMs + 30000 + Math.random() * 20000;
        } else if (Math.random() < 0.45) {
          this.playWaterDrop(now);
        }
      } else if (Math.random() < 0.6) {
        // Gentle distant lakeside bird chirp
        this.playBirdChirp(now, 1950);
      } else {
        // Soft water ripple droplet
        this.playWaterDrop(now);
      }
    } else if (this.currentLocation === 'river') {
      if (this.currentTimeOfDay !== 'night' && Math.random() < 0.72) {
        this.playBirdChirp(now, 2350);
      } else {
        this.playWaterDrop(now);
      }
    } else if (this.currentLocation === 'coral') {
      if (this.currentTimeOfDay !== 'night' && Math.random() < 0.65) {
        this.playSeagullCall(now);
      } else {
        this.playWaterDrop(now);
      }
    } else if (this.currentLocation === 'deepsea') {
      if (this.currentTimeOfDay === 'night' || Math.random() < 0.48) {
        // Distant foghorn / whale-like atmospheric harmonic chime
        this.playDistantFoghornChime(now);
      } else {
        // Subtle wooden boat creak
        this.playBoatCreak(now);
      }
    } else if (this.currentLocation === 'swamp') {
      // Subtle water droplets, soft crickets, and very occasional distant owl hoots
      if (this.nextOwlHootAtMs === 0) {
        this.nextOwlHootAtMs = nowMs + 22000 + Math.random() * 18000;
      }
      if (nowMs >= this.nextOwlHootAtMs) {
        this.playOwlHoot(now);
        this.nextOwlHootAtMs = nowMs + 28000 + Math.random() * 24000;
      } else if (Math.random() < 0.5) {
        this.playWaterDrop(now);
      } else {
        this.playSoftCricket(now);
      }
    } else if (this.currentLocation === 'fjord') {
      // Subtle distant crystalline ice-creak chimes
      if (Math.random() < 0.72) {
        this.playIceCreakChime(now);
      }
    } else if (this.currentLocation === 'volcano') {
      // Soft bubbling geothermal water pops
      this.playGeothermalBubble(now);
    }
  }

  private playBirdChirp(t: number, baseFreq: number) {
    if (!this.ctx || !this.ambientGain) return;
    for (let i = 0; i < 2; i++) {
      const start = t + i * 0.14;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * (1 + i * 0.08), start);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.22 + i * 0.06), start + 0.07);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.96, start + 0.11);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.08, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.12);

      osc.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.14);
    }
  }

  private playFrogCroak(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    // Soft, distant low-passed frog croak with significantly reduced volume
    for (let i = 0; i < 2; i++) {
      const start = t + i * 0.28;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(128, start);
      osc.frequency.exponentialRampToValueAtTime(162, start + 0.09);
      osc.frequency.exponentialRampToValueAtTime(112, start + 0.17);

      filter.type = 'lowpass';
      filter.frequency.value = 230;
      filter.Q.value = 0.8;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.032, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.19);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.21);
    }
  }

  private playWaterDrop(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.exponentialRampToValueAtTime(860, t + 0.08);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.11);
    osc.connect(gain);
    gain.connect(this.ambientGain);
    osc.start(t);
    osc.stop(t + 0.13);
  }

  private playSeagullCall(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1320, t);
    osc.frequency.exponentialRampToValueAtTime(1580, t + 0.12);
    osc.frequency.exponentialRampToValueAtTime(980, t + 0.42);

    filter.type = 'bandpass';
    filter.frequency.value = 1200;
    filter.Q.value = 2.0;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.065, t + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.44);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ambientGain);
    osc.start(t);
    osc.stop(t + 0.46);
  }

  private playBoatCreak(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(84, t);
    osc.frequency.linearRampToValueAtTime(68, t + 0.55);

    filter.type = 'bandpass';
    filter.frequency.value = 190;
    filter.Q.value = 5.5;

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.075, t + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.6);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ambientGain);
    osc.start(t);
    osc.stop(t + 0.62);
  }

  private playDistantFoghornChime(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const freqs = [116.54, 174.61]; // Soft warm distant fifth
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.ambientGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, t + 2.4);

      filter.type = 'lowpass';
      filter.frequency.value = 340;

      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.11 : 0.05, t + 0.55);
      gain.gain.exponentialRampToValueAtTime(0.0005, t + 2.5);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(t);
      osc.stop(t + 2.55);
    });
  }

  private playOwlHoot(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    // Soft distant swamp owl "hoo... hoo-ooo"
    const notes = [
      { offset: 0, freq: 380, endFreq: 345, dur: 0.28 },
      { offset: 0.42, freq: 365, endFreq: 310, dur: 0.52 },
    ];
    for (const n of notes) {
      const start = t + n.offset;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, start);
      osc.frequency.exponentialRampToValueAtTime(n.endFreq, start + n.dur);

      filter.type = 'lowpass';
      filter.frequency.value = 520;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.048, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + n.dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + n.dur + 0.04);
    }
  }

  private playSoftCricket(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    for (let i = 0; i < 3; i++) {
      const start = t + i * 0.075;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(3450 + i * 30, start);

      filter.type = 'bandpass';
      filter.frequency.value = 3400;
      filter.Q.value = 4.0;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.022, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0004, start + 0.055);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.06);
    }
  }

  private playIceCreakChime(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const freqs = [1180, 1770];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.ambientGain) return;
      const start = t + idx * 0.09;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      osc.frequency.exponentialRampToValueAtTime(f * 0.94, start + 0.75);

      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      filter.Q.value = 2.5;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(idx === 0 ? 0.042 : 0.024, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0004, start + 0.85);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.9);
    });
  }

  private playGeothermalBubble(t: number) {
    if (!this.ctx || !this.ambientGain) return;
    const count = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < count; i++) {
      const start = t + i * (0.14 + Math.random() * 0.12);
      const base = 190 + Math.random() * 140;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base, start);
      osc.frequency.exponentialRampToValueAtTime(base * 2.15, start + 0.09);

      filter.type = 'lowpass';
      filter.frequency.value = 680;

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.055, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, start + 0.11);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);
      osc.start(start);
      osc.stop(start + 0.12);
    }
  }

  private playWarmRhodesNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(760, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.15;

    osc.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.05);
    osc2.stop(startTime + duration + 0.05);
  }

  private playPluckNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    cutoffHz: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0006, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private playAmbientPadNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.75);
    gain.gain.exponentialRampToValueAtTime(0.0007, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  private playMusicBoxNote(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number
  ) {
    if (!this.ctx || !this.musicGain) return;
    const osc = this.ctx.createOscillator();
    const bell = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    const bellGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    bell.type = 'sine';
    bell.frequency.setValueAtTime(freq * 3, startTime);
    bellGain.gain.value = 0.08;

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration);

    osc.connect(filter);
    bell.connect(bellGain);
    bellGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);

    osc.start(startTime);
    bell.start(startTime);
    osc.stop(startTime + duration + 0.05);
    bell.stop(startTime + duration + 0.05);
  }

  private ensureReady(): boolean {
    if (this.isMuted || this.isPageHidden) return false;
    if (!this.ctx) {
      this.initAndStart(this.isMuted);
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return Boolean(this.ctx && this.sfxGain);
  }

  public playCast() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const bufferSize = Math.floor(this.ctx.sampleRate * 0.28);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(360, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.26);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.27);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(now);
    noise.stop(now + 0.28);
  }

  public playSplash() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(185, now + 0.07);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.16);

    oscGain.gain.setValueAtTime(0.28, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(oscGain);
    oscGain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.19);

    const len = Math.floor(this.ctx.sampleRate * 0.16);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    const src = this.ctx.createBufferSource();
    src.buffer = buf;

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.value = 1200;

    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.16, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    src.connect(lp);
    lp.connect(nGain);
    nGain.connect(this.sfxGain);
    src.start(now);
  }

  public playBite() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [659.25, 987.77];

    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.32, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.25);
    });
  }

  public playReelTick(progress01: number) {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastReelTick < 95) return;
    this.lastReelTick = nowMs;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = 280 + progress01 * 260;
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, now + 0.032);

    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.04);
  }

  public playCatch(rarity: Rarity) {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const melodies: Record<Rarity, number[]> = {
      common: [523.25, 659.25, 783.99],
      rare: [523.25, 659.25, 783.99, 1046.5],
      epic: [523.25, 659.25, 783.99, 987.77, 1046.5],
      legendary: [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.51, 1567.98],
    };

    const notes = melodies[rarity];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = rarity === 'legendary' ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.26, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.48);
    });
  }

  public playEscape() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [392.0, 329.63, 261.63];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.18, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  public playWarning() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [293.66, 220.0].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.09;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.17);
    });
  }

  public playLevelUp() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.085;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.3, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.55);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.58);
    });
  }

  public playCoin() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [987.77, 1318.51].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.065;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.24, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  public playUiClick() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.035);
    gain.gain.setValueAtTime(0.13, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  public playEquip() {
    if (!this.ensureReady() || !this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    [440, 659.25].forEach((freq, i) => {
      if (!this.ctx || !this.sfxGain) return;
      const t = now + i * 0.05;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.16, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.15);
    });
  }

  public destroy() {
    this.stopSchedulers();
    if (this.visibilityBound && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.handleVisibilityChange);
      this.visibilityBound = false;
    }
    for (const src of this.continuousSources) {
      try {
        src.stop();
      } catch {
        // ignore
      }
    }
    this.continuousSources = [];
  }
}

export const soundEngine = new CozySoundEngine();
