"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  CAROL_TRACKS,
  type CarolInstrumentStyle,
  type CarolNote,
} from "@/data/eventData";

/**
 * Generates a warm cathedral hall stereo reverb impulse response in memory
 * so the carols sound lush & spacious.
 */
function createCathedralImpulse(
  ctx: AudioContext,
  duration = 2.1,
  decay = 3.0
): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      channelData[i] = (Math.random() * 2 - 1) * env;
    }
  }
  return impulse;
}

export function useCarolAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.85);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const trackBusRef = useRef<GainNode | null>(null);
  const activeOscsRef = useRef<Set<OscillatorNode>>(new Set());
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playingRef = useRef(false);
  const userPausedRef = useRef(false);
  const trackIndexRef = useRef(0);
  const noteIndexRef = useRef(0);

  const registerOsc = (osc: OscillatorNode) => {
    activeOscsRef.current.add(osc);
    osc.onended = () => {
      activeOscsRef.current.delete(osc);
    };
  };

  /**
   * Immediately cuts & cleans up all currently sounding notes so switching
   * tracks or pausing is instant with zero bleeding from the previous carol.
   */
  const flushActiveNotes = useCallback(() => {
    const ctx = audioCtxRef.current;
    const master = masterGainRef.current;

    if (trackBusRef.current && ctx) {
      const oldBus = trackBusRef.current;
      const now = ctx.currentTime;
      try {
        oldBus.gain.cancelScheduledValues(now);
        oldBus.gain.setValueAtTime(oldBus.gain.value, now);
        oldBus.gain.linearRampToValueAtTime(0.0001, now + 0.035);
      } catch {
        // Ignore
      }
      setTimeout(() => {
        try {
          oldBus.disconnect();
        } catch {
          // Ignore
        }
      }, 60);
    }

    activeOscsRef.current.forEach((osc) => {
      try {
        osc.stop(ctx ? ctx.currentTime + 0.04 : 0);
      } catch {
        // Already stopped
      }
    });
    activeOscsRef.current.clear();

    if (ctx && master) {
      const freshBus = ctx.createGain();
      freshBus.gain.setValueAtTime(1, ctx.currentTime);
      freshBus.connect(master);
      trackBusRef.current = freshBus;
    }
  }, []);

  const ensureAudioGraph = useCallback(async () => {
    const AudioCtxClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtxClass) return null;

    if (!audioCtxRef.current) {
      const ctx = new AudioCtxClass();
      const master = ctx.createGain();
      master.gain.setValueAtTime(volume * 1.15, ctx.currentTime);

      // Warm mastering limiter/compressor so carols sound full, loud, and crystal clear without clipping
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-10, ctx.currentTime);
      compressor.knee.setValueAtTime(16, ctx.currentTime);
      compressor.ratio.setValueAtTime(4, ctx.currentTime);
      compressor.attack.setValueAtTime(0.008, ctx.currentTime);
      compressor.release.setValueAtTime(0.18, ctx.currentTime);

      const convolver = ctx.createConvolver();
      convolver.buffer = createCathedralImpulse(ctx, 2.0, 3.0);

      const dryGain = ctx.createGain();
      dryGain.gain.setValueAtTime(0.95, ctx.currentTime);

      const wetGain = ctx.createGain();
      wetGain.gain.setValueAtTime(0.38, ctx.currentTime);

      master.connect(dryGain);
      dryGain.connect(compressor);

      master.connect(convolver);
      convolver.connect(wetGain);
      wetGain.connect(compressor);

      compressor.connect(ctx.destination);

      const trackBus = ctx.createGain();
      trackBus.gain.setValueAtTime(1, ctx.currentTime);
      trackBus.connect(master);

      audioCtxRef.current = ctx;
      masterGainRef.current = master;
      trackBusRef.current = trackBus;
    }

    if (audioCtxRef.current.state === "suspended") {
      await Promise.race([
        audioCtxRef.current.resume().catch(() => {}),
        new Promise((resolve) => setTimeout(resolve, 120)),
      ]);
    }
    return audioCtxRef.current;
  }, [volume]);

  const playNoteEvent = useCallback(
    (note: CarolNote, style: CarolInstrumentStyle) => {
      const ctx = audioCtxRef.current;
      const bus = trackBusRef.current;
      if (!ctx || !bus || !playingRef.current) return;

      const now = ctx.currentTime;

      // 1. Melody Voice — distinct sound design per carol style
      if (note.melody > 0) {
        const env = ctx.createGain();
        env.connect(bus);

        if (style === "bells") {
          // Bright festive sleigh glockenspiel / tubular chime (Jingle Bells!)
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const osc3 = ctx.createOscillator();
          const g2 = ctx.createGain();
          const g3 = ctx.createGain();

          osc1.type = "triangle";
          osc1.frequency.setValueAtTime(note.melody, now);
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(note.melody * 2, now);
          g2.gain.setValueAtTime(0.32, now);
          osc3.type = "sine";
          osc3.frequency.setValueAtTime(note.melody * 2.756, now); // metallic bell partial
          g3.gain.setValueAtTime(0.14, now);

          const tail = Math.max(0.55, note.dur * 1.45);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.58, now + 0.008);
          env.gain.exponentialRampToValueAtTime(0.0001, now + tail);

          osc1.connect(env);
          osc2.connect(g2);
          g2.connect(env);
          osc3.connect(g3);
          g3.connect(env);

          [osc1, osc2, osc3].forEach((o) => {
            registerOsc(o);
            o.start(now);
            o.stop(now + tail + 0.04);
          });
        } else if (style === "musicbox") {
          // Delicate sparkling high music-box tines (We Wish You a Merry Christmas!)
          const osc1 = ctx.createOscillator();
          const osc2 = ctx.createOscillator();
          const g2 = ctx.createGain();

          osc1.type = "sine";
          osc1.frequency.setValueAtTime(note.melody * 2, now);
          osc2.type = "triangle";
          osc2.frequency.setValueAtTime(note.melody * 4, now);
          g2.gain.setValueAtTime(0.16, now);

          const tail = Math.max(0.7, note.dur * 1.65);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.46, now + 0.006);
          env.gain.exponentialRampToValueAtTime(0.0001, now + tail);

          osc1.connect(env);
          osc2.connect(g2);
          g2.connect(env);

          [osc1, osc2].forEach((o) => {
            registerOsc(o);
            o.start(now);
            o.stop(now + tail + 0.04);
          });
        } else if (style === "organ") {
          // Grand Cathedral Pipe Organ (O Come, All Ye Faithful!)
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(2200, now);
          filter.connect(env);

          const freqs = [
            { mult: 0.5, type: "sine" as OscillatorType, gain: 0.35 },
            { mult: 1, type: "sawtooth" as OscillatorType, gain: 0.28 },
            { mult: 2, type: "triangle" as OscillatorType, gain: 0.22 },
          ];

          const hold = Math.max(0.35, note.dur * 0.94);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.linearRampToValueAtTime(0.42, now + 0.045);
          env.gain.setValueAtTime(0.38, now + hold);
          env.gain.exponentialRampToValueAtTime(0.0001, now + hold + 0.22);

          for (const f of freqs) {
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = f.type;
            o.frequency.setValueAtTime(note.melody * f.mult, now);
            g.gain.setValueAtTime(f.gain, now);
            o.connect(g);
            g.connect(filter);
            registerOsc(o);
            o.start(now);
            o.stop(now + hold + 0.26);
          }
        } else if (style === "strings") {
          // Soaring Warm Cathedral Strings (O Holy Night!)
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(1950, now);
          filter.connect(env);

          const tail = Math.max(0.9, note.dur * 1.35);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.linearRampToValueAtTime(0.44, now + 0.14);
          env.gain.exponentialRampToValueAtTime(0.0001, now + tail);

          for (const det of [-7, 0, 7]) {
            const o = ctx.createOscillator();
            o.type = "sawtooth";
            o.frequency.setValueAtTime(note.melody, now);
            o.detune.setValueAtTime(det, now);
            o.connect(filter);
            registerOsc(o);
            o.start(now);
            o.stop(now + tail + 0.06);
          }
        } else {
          // Default: Luminous Silver Cathedral Celesta (Silent Night)
          const oscFund = ctx.createOscillator();
          const oscHarm = ctx.createOscillator();
          const oscSparkle = ctx.createOscillator();
          const harmGain = ctx.createGain();
          const sparkleGain = ctx.createGain();

          oscFund.type = "sine";
          oscFund.frequency.setValueAtTime(note.melody, now);
          oscHarm.type = "triangle";
          oscHarm.frequency.setValueAtTime(note.melody * 2, now);
          harmGain.gain.setValueAtTime(0.24, now);
          oscSparkle.type = "sine";
          oscSparkle.frequency.setValueAtTime(note.melody * 3, now);
          sparkleGain.gain.setValueAtTime(0.08, now);

          const tail = Math.max(1.5, note.dur * 1.75);
          env.gain.setValueAtTime(0.0001, now);
          env.gain.exponentialRampToValueAtTime(0.52, now + 0.025);
          env.gain.exponentialRampToValueAtTime(0.0001, now + tail);

          oscFund.connect(env);
          oscHarm.connect(harmGain);
          harmGain.connect(env);
          oscSparkle.connect(sparkleGain);
          sparkleGain.connect(env);

          [oscFund, oscHarm, oscSparkle].forEach((o) => {
            registerOsc(o);
            o.start(now);
            o.stop(now + tail + 0.05);
          });
        }
      }

      // 2. Accompaniment Chord Pad / Plucked Harmony
      if (note.chord && note.chord.length > 0) {
        const padFilter = ctx.createBiquadFilter();
        padFilter.type = "lowpass";
        padFilter.frequency.setValueAtTime(
          style === "organ" ? 1850 : style === "bells" ? 1600 : 1400,
          now
        );

        const padEnv = ctx.createGain();
        const isRhythmic = style === "bells" || style === "musicbox";
        const padDuration = isRhythmic
          ? Math.max(0.6, note.dur * 1.7)
          : Math.max(1.8, note.dur * 2.2);

        padEnv.gain.setValueAtTime(0.0001, now);
        padEnv.gain.linearRampToValueAtTime(
          style === "organ" ? 0.24 : isRhythmic ? 0.16 : 0.2,
          now + (isRhythmic ? 0.04 : 0.32)
        );
        padEnv.gain.exponentialRampToValueAtTime(0.0001, now + padDuration);

        padFilter.connect(padEnv);
        padEnv.connect(bus);

        for (const freq of note.chord) {
          const osc = ctx.createOscillator();
          osc.type = style === "organ" ? "sawtooth" : "triangle";
          osc.frequency.setValueAtTime(freq, now);
          osc.detune.setValueAtTime((Math.random() - 0.5) * 6, now);
          osc.connect(padFilter);
          registerOsc(osc);
          osc.start(now);
          osc.stop(now + padDuration + 0.08);
        }
      }

      // 3. Bass Note
      if (note.bass && note.bass > 0) {
        const bassOsc = ctx.createOscillator();
        const bassHarm = ctx.createOscillator();
        const bassEnv = ctx.createGain();
        const bassHarmGain = ctx.createGain();

        bassOsc.type = "sine";
        bassOsc.frequency.setValueAtTime(note.bass, now);
        bassHarm.type = "triangle";
        bassHarm.frequency.setValueAtTime(note.bass * 2, now);
        bassHarmGain.gain.setValueAtTime(0.24, now);

        const bassDur =
          style === "bells" || style === "musicbox" ? 0.75 : 1.75;
        bassEnv.gain.setValueAtTime(0.0001, now);
        bassEnv.gain.exponentialRampToValueAtTime(0.36, now + 0.025);
        bassEnv.gain.exponentialRampToValueAtTime(0.0001, now + bassDur);

        bassOsc.connect(bassEnv);
        bassHarm.connect(bassHarmGain);
        bassHarmGain.connect(bassEnv);
        bassEnv.connect(bus);

        [bassOsc, bassHarm].forEach((o) => {
          registerOsc(o);
          o.start(now);
          o.stop(now + bassDur + 0.06);
        });
      }
    },
    []
  );

  const scheduleNext = useCallback(() => {
    if (!playingRef.current) return;
    const track = CAROL_TRACKS[trackIndexRef.current];
    if (!track) return;

    const note = track.notes[noteIndexRef.current % track.notes.length];
    playNoteEvent(note, track.style);

    noteIndexRef.current += 1;
    if (noteIndexRef.current >= track.notes.length) {
      noteIndexRef.current = 0;
      const nextIdx = (trackIndexRef.current + 1) % CAROL_TRACKS.length;
      trackIndexRef.current = nextIdx;
      setTrackIndex(nextIdx);
    }

    timerRef.current = setTimeout(() => {
      scheduleNext();
    }, note.dur * 1000);
  }, [playNoteEvent]);

  const start = useCallback(async () => {
    const ctx = await ensureAudioGraph();
    if (!ctx || ctx.state !== "running") return false;
    if (playingRef.current) return true;
    userPausedRef.current = false;
    playingRef.current = true;
    setIsPlaying(true);
    scheduleNext();
    return true;
  }, [ensureAudioGraph, scheduleNext]);

  const stop = useCallback(() => {
    userPausedRef.current = true;
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    flushActiveNotes();
  }, [flushActiveNotes]);

  const toggle = useCallback(async () => {
    if (playingRef.current) {
      stop();
    } else {
      userPausedRef.current = false;
      await start();
    }
  }, [start, stop]);

  const nextTrack = useCallback(async () => {
    const ctx = await ensureAudioGraph();
    if (!ctx) return;

    userPausedRef.current = false;
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    // Instantly silence previous carol's oscillators & swap in a clean bus
    flushActiveNotes();

    const nextIdx = (trackIndexRef.current + 1) % CAROL_TRACKS.length;
    trackIndexRef.current = nextIdx;
    noteIndexRef.current = 0;
    setTrackIndex(nextIdx);

    playingRef.current = true;
    setIsPlaying(true);
    // Start new carol crisply right after the 35ms cross-fade flush
    timerRef.current = setTimeout(() => {
      scheduleNext();
    }, 45);
  }, [ensureAudioGraph, flushActiveNotes, scheduleNext]);

  const selectTrack = useCallback(
    async (index: number) => {
      const ctx = await ensureAudioGraph();
      if (!ctx) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }

      flushActiveNotes();

      const nextIdx = ((index % CAROL_TRACKS.length) + CAROL_TRACKS.length) % CAROL_TRACKS.length;
      trackIndexRef.current = nextIdx;
      noteIndexRef.current = 0;
      setTrackIndex(nextIdx);

      playingRef.current = true;
      setIsPlaying(true);
      timerRef.current = setTimeout(() => {
        scheduleNext();
      }, 45);
    },
    [ensureAudioGraph, flushActiveNotes, scheduleNext]
  );

  // Sync volume smoothly
  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        volume * 1.15,
        audioCtxRef.current.currentTime,
        0.08
      );
    }
  }, [volume]);

  // Auto-play carol music on entry (or unlock immediately on the first user tap/click/key if browser policy suspends audio)
  useEffect(() => {
    let cancelled = false;

    const cleanupUnlockers = () => {
      window.removeEventListener("pointerdown", handleUnlock, true);
      window.removeEventListener("touchstart", handleUnlock, true);
      window.removeEventListener("keydown", handleUnlock, true);
    };

    const handleUnlock = (e: Event) => {
      if (cancelled || playingRef.current || userPausedRef.current) {
        cleanupUnlockers();
        return;
      }
      // Let direct clicks on the audio player dock handle play/pause cleanly without double-toggling
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[aria-label="Christmas Carol Audio Player"]')) {
        cleanupUnlockers();
        return;
      }
      start().then((started) => {
        if (started) cleanupUnlockers();
      });
    };

    // Attempt immediate autoplay first (works when browser permits autoplay)
    start().then((started) => {
      if (!cancelled && !started && !userPausedRef.current) {
        window.addEventListener("pointerdown", handleUnlock, true);
        window.addEventListener("touchstart", handleUnlock, true);
        window.addEventListener("keydown", handleUnlock, true);
      }
    });

    return () => {
      cancelled = true;
      cleanupUnlockers();
    };
  }, [start]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      playingRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isPlaying,
    trackIndex,
    totalTracks: CAROL_TRACKS.length,
    currentTrack: CAROL_TRACKS[trackIndex],
    volume,
    setVolume,
    start,
    stop,
    toggle,
    nextTrack,
    selectTrack,
  };
}
