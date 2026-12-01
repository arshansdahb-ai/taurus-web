// Taurus Web — Real HTMLAudioElement + Web Audio DSP (Sing Mid/Side Karaoke, Varispeed, Bass, Reverb, EQ) + iOS MediaSession

class TaurusPlayerEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = "auto";
    this.audio.playsInline = true;
    this.audio.crossOrigin = "anonymous";

    this.fallbackAudio = new Audio();
    this.fallbackAudio.preload = "auto";
    this.fallbackAudio.playsInline = true;

    this.usingFallback = false;
    this.currentObjectUrl = null;
    this.currentTrack = null;

    // Web Audio DSP nodes
    this.ctx = null;
    this.dspReady = false;
    this.normalGain = null;
    this.karaokeGain = null;
    this.bassFilter = null;
    this.midFilter = null;
    this.trebleFilter = null;
    this.dryGain = null;
    this.wetGain = null;
    this.convolver = null;
    this.analyser = null;
    this.fftData = null;

    this.params = {
      speed: 1.0,
      pitchFollowsSpeed: true,
      vocalLevel: 1.0,
      effectsEnabled: false,
      bassBoost: 0,
      reverbMix: 0,
      crossfeed: false,
      eqPreset: "Flat",
    };

    this.callbacks = {
      onTimeUpdate: null,
      onEnded: null,
      onPlayState: null,
      onLoading: null,
      onError: null,
      onBeat: null,
    };

    this.bindAudioEvents(this.audio, false);
    this.bindAudioEvents(this.fallbackAudio, true);
    this.startAnalyzerLoop();
  }

  get activeAudio() {
    return this.usingFallback ? this.fallbackAudio : this.audio;
  }

  bindAudioEvents(el, isFallback) {
    el.addEventListener("timeupdate", () => {
      if (el !== this.activeAudio) return;
      this.callbacks.onTimeUpdate?.(el.currentTime, el.duration || 0);
    });
    el.addEventListener("loadedmetadata", () => {
      if (el !== this.activeAudio) return;
      this.applyPlaybackRate();
      this.updatePositionState();
      this.callbacks.onTimeUpdate?.(el.currentTime, el.duration || 0);
    });
    el.addEventListener("waiting", () => {
      if (el !== this.activeAudio) return;
      this.callbacks.onLoading?.(true);
    });
    el.addEventListener("playing", () => {
      if (el !== this.activeAudio) return;
      this.callbacks.onLoading?.(false);
      this.callbacks.onPlayState?.(true);
      this.updatePositionState();
    });
    el.addEventListener("pause", () => {
      if (el !== this.activeAudio) return;
      this.callbacks.onPlayState?.(false);
    });
    el.addEventListener("ended", () => {
      if (el !== this.activeAudio) return;
      this.callbacks.onEnded?.();
    });
    el.addEventListener("error", () => {
      if (el !== this.activeAudio) return;
      // If CORS-enabled audio failed on an external stream, seamlessly retry via native audio element
      if (!isFallback && this.currentTrack && !this.currentObjectUrl) {
        this.usingFallback = true;
        this.fallbackAudio.src = this.currentTrack.streamUrl;
        this.applyPlaybackRate();
        this.fallbackAudio.play().catch((err) => {
          this.callbacks.onLoading?.(false);
          this.callbacks.onError?.(err?.message || "Stream unavailable");
        });
        return;
      }
      this.callbacks.onLoading?.(false);
      this.callbacks.onError?.("Could not play this audio stream");
    });
  }

  ensureDSP() {
    if (this.dspReady || this.usingFallback) {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      const src = this.ctx.createMediaElementSource(this.audio);

      // Path A: Normal full stereo pass-through
      this.normalGain = this.ctx.createGain();
      this.normalGain.gain.value = 1.0;

      // Path B: Real-time Sing Karaoke (Mid/Side vocal cancellation + mono low-pass bass preservation!)
      const splitter = this.ctx.createChannelSplitter(2);
      const invertR = this.ctx.createGain();
      invertR.gain.value = -1.0;
      const sideSum = this.ctx.createGain();
      sideSum.gain.value = 0.85;
      const vocalHighPass = this.ctx.createBiquadFilter();
      vocalHighPass.type = "highpass";
      vocalHighPass.frequency.value = 150;

      // Keep sub-bass & kick drum intact in mono
      const monoBass = this.ctx.createBiquadFilter();
      monoBass.type = "lowpass";
      monoBass.frequency.value = 165;
      const bassMonoGain = this.ctx.createGain();
      bassMonoGain.gain.value = 0.9;

      this.karaokeGain = this.ctx.createGain();
      this.karaokeGain.gain.value = 0.0;

      src.connect(this.normalGain);
      src.connect(splitter);
      splitter.connect(sideSum, 0);
      splitter.connect(invertR, 1);
      invertR.connect(sideSum);
      sideSum.connect(vocalHighPass);
      vocalHighPass.connect(this.karaokeGain);

      src.connect(monoBass);
      monoBass.connect(bassMonoGain);
      bassMonoGain.connect(this.karaokeGain);

      // Shared Tone / EQ / Bass Boost stage
      this.bassFilter = this.ctx.createBiquadFilter();
      this.bassFilter.type = "lowshelf";
      this.bassFilter.frequency.value = 95;

      this.midFilter = this.ctx.createBiquadFilter();
      this.midFilter.type = "peaking";
      this.midFilter.frequency.value = 1100;
      this.midFilter.Q.value = 1.0;

      this.trebleFilter = this.ctx.createBiquadFilter();
      this.trebleFilter.type = "highshelf";
      this.trebleFilter.frequency.value = 5200;

      // Reverb2 Spatial Hall stage
      this.dryGain = this.ctx.createGain();
      this.wetGain = this.ctx.createGain();
      this.convolver = this.ctx.createConvolver();
      this.convolver.buffer = this.buildImpulse(2.1, 2.5);

      // Beat & Bass Analyser for Music Haptics
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.fftData = new Uint8Array(this.analyser.frequencyBinCount);

      this.normalGain.connect(this.bassFilter);
      this.karaokeGain.connect(this.bassFilter);

      this.bassFilter.connect(this.midFilter);
      this.midFilter.connect(this.trebleFilter);

      this.trebleFilter.connect(this.dryGain);
      this.trebleFilter.connect(this.convolver);
      this.convolver.connect(this.wetGain);

      this.dryGain.connect(this.analyser);
      this.wetGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      this.dspReady = true;
      this.applyDSP();
    } catch {
      this.dspReady = false;
    }
  }

  buildImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * duration);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * 0.6;
      }
    }
    return buf;
  }

  startAnalyzerLoop() {
    let lastPulse = 0;
    const step = () => {
      if (this.dspReady && this.analyser && !this.activeAudio.paused && this.callbacks.onBeat) {
        this.analyser.getByteFrequencyData(this.fftData);
        // Sub-bass energy (bins 1..5) and snare/mid energy (bins 8..20)
        let bass = 0;
        for (let i = 1; i <= 5; i++) bass += this.fftData[i];
        bass /= 5 * 255;

        let mid = 0;
        for (let i = 8; i <= 20; i++) mid += this.fftData[i];
        mid /= 13 * 255;

        const now = performance.now();
        if (now - lastPulse > 140 && (bass > 0.72 || mid > 0.56)) {
          lastPulse = now;
          this.callbacks.onBeat({ isKick: bass > 0.72, isSnare: mid > 0.56, bass, mid });
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  updateParams(next) {
    Object.assign(this.params, next);
    this.applyPlaybackRate();
    this.applyDSP();
    this.updatePositionState();
  }

  applyPlaybackRate() {
    const rate = Math.max(0.5, Math.min(2.0, Number(this.params.speed) || 1.0));
    const preserve = !this.params.pitchFollowsSpeed;
    [this.audio, this.fallbackAudio].forEach((el) => {
      el.playbackRate = rate;
      if ("preservesPitch" in el) el.preservesPitch = preserve;
      if ("webkitPreservesPitch" in el) el.webkitPreservesPitch = preserve;
      if ("mozPreservesPitch" in el) el.mozPreservesPitch = preserve;
    });
  }

  applyDSP() {
    if (!this.dspReady || !this.ctx) return;
    const now = this.ctx.currentTime;

    // Sing vocal crossfade: 1.0 = full original stereo; 0.0 = full side-isolated instrumental + sub-bass
    const v = Math.max(0, Math.min(1, Number(this.params.vocalLevel)));
    this.normalGain.gain.setTargetAtTime(v, now, 0.04);
    this.karaokeGain.gain.setTargetAtTime(1 - v, now, 0.04);

    if (!this.params.effectsEnabled) {
      this.bassFilter.gain.setTargetAtTime(0, now, 0.05);
      this.midFilter.gain.setTargetAtTime(0, now, 0.05);
      this.trebleFilter.gain.setTargetAtTime(0, now, 0.05);
      this.dryGain.gain.setTargetAtTime(1.0, now, 0.05);
      this.wetGain.gain.setTargetAtTime(0.0, now, 0.05);
      return;
    }

    const eqMap = {
      Flat: [0, 0, 0],
      "Bass Booster": [6.5, -1, 1.5],
      "Vocal Clarity": [-2, 4.5, 3],
      "Late Night": [3, -2, -2],
      "Liquid Glass": [3.5, 1.5, 5],
    };
    const [eqBass, eqMid, eqTreble] = eqMap[this.params.eqPreset] || [0, 0, 0];
    this.bassFilter.gain.setTargetAtTime(eqBass + this.params.bassBoost * 0.13, now, 0.05);
    this.midFilter.gain.setTargetAtTime(eqMid, now, 0.05);
    this.trebleFilter.gain.setTargetAtTime(eqTreble, now, 0.05);

    const wet = Math.max(0, Math.min(0.85, (this.params.reverbMix || 0) / 100));
    this.dryGain.gain.setTargetAtTime(1 - wet * 0.42, now, 0.05);
    this.wetGain.gain.setTargetAtTime(wet, now, 0.05);
  }

  async loadAndPlay(track, autoPlay = true) {
    if (!track) return;
    this.currentTrack = track;

    this.audio.pause();
    this.fallbackAudio.pause();

    if (this.currentObjectUrl) {
      URL.revokeObjectURL(this.currentObjectUrl);
      this.currentObjectUrl = null;
    }

    let src = track.streamUrl;
    if (track.blob) {
      this.currentObjectUrl = URL.createObjectURL(track.blob);
      src = this.currentObjectUrl;
    }

    this.usingFallback = false;
    this.audio.src = src;
    this.audio.currentTime = 0;
    this.applyPlaybackRate();
    this.updateMediaSession(track, null);

    if (autoPlay) {
      this.callbacks.onLoading?.(true);
      this.ensureDSP();
      try {
        await this.audio.play();
      } catch (err) {
        this.callbacks.onLoading?.(false);
        this.callbacks.onError?.(err?.message || "Tap Play to start audio");
      }
    }
  }

  async play() {
    this.ensureDSP();
    try {
      await this.activeAudio.play();
    } catch (err) {
      this.callbacks.onError?.(err?.message || "Tap Play again");
    }
  }

  pause() {
    this.activeAudio.pause();
  }

  seek(seconds) {
    const el = this.activeAudio;
    const dur = el.duration || this.currentTrack?.duration || 0;
    if (!dur) return;
    el.currentTime = Math.max(0, Math.min(dur - 0.1, seconds));
    this.updatePositionState();
  }

  get currentTime() {
    return this.activeAudio.currentTime || 0;
  }

  get duration() {
    const d = this.activeAudio.duration;
    if (Number.isFinite(d) && d > 0) return d;
    return this.currentTrack?.duration || 0;
  }

  get paused() {
    return this.activeAudio.paused;
  }

  // ===== Real iOS / OS Lock Screen & Control Center MediaSession =====
  bindMediaSessionHandlers({ onPlay, onPause, onPrev, onNext, onSeek }) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.setActionHandler("play", onPlay);
      navigator.mediaSession.setActionHandler("pause", onPause);
      navigator.mediaSession.setActionHandler("previoustrack", onPrev);
      navigator.mediaSession.setActionHandler("nexttrack", onNext);
      navigator.mediaSession.setActionHandler("seekto", (d) => {
        if (typeof d.seekTime === "number") onSeek(d.seekTime);
      });
      navigator.mediaSession.setActionHandler("seekbackward", (d) => {
        onSeek(Math.max(0, this.currentTime - (d.seekOffset || 10)));
      });
      navigator.mediaSession.setActionHandler("seekforward", (d) => {
        onSeek(this.currentTime + (d.seekOffset || 10));
      });
    } catch {
      // some browsers restrict specific actions
    }
  }

  updateMediaSession(track, liveLyricLine = null) {
    if (!("mediaSession" in navigator) || !track) return;
    try {
      const artwork = track.cover && track.cover.startsWith("http")
        ? [{ src: track.cover, sizes: "512x512", type: "image/jpeg" }]
        : [{ src: "docs/icon.png", sizes: "512x512", type: "image/png" }];
      navigator.mediaSession.metadata = new MediaMetadata({
        title: track.title,
        artist: liveLyricLine || track.artist,
        album: track.albumName || "taurus.",
        artwork,
      });
    } catch {
      // ignore unsupported MediaMetadata
    }
  }

  updatePositionState() {
    if (!("mediaSession" in navigator) || !navigator.mediaSession.setPositionState) return;
    const dur = this.duration;
    if (!dur || !Number.isFinite(dur)) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: dur,
        playbackRate: this.activeAudio.playbackRate || 1,
        position: Math.min(dur, this.currentTime),
      });
    } catch {
      // ignore invalid position state
    }
  }
}

window.TaurusPlayerEngine = TaurusPlayerEngine;
