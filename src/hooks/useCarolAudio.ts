"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CAROL_AUDIO_SRC = "/audio/salvator-mundi-carol.mp3";

/**
 * Lightweight native HTML5 audio hook for the official Salvator Mundi Carol track.
 * - Loops seamlessly with crystal-clear original audio quality
 * - Attempts auto-play immediately on load; if blocked by browser autoplay policy,
 *   unlocks smoothly on the user's very first tap, click, or keypress
 * - Respects manual Pause so it stays paused until the visitor clicks Play again
 */
export function useCarolAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.85);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playingRef = useRef(false);
  const userPausedRef = useRef(false);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const audio = new Audio(CAROL_AUDIO_SRC);
      audio.loop = true;
      audio.preload = "metadata";
      audio.volume = volume;
      audio.addEventListener("play", () => {
        playingRef.current = true;
        setIsPlaying(true);
      });
      audio.addEventListener("pause", () => {
        playingRef.current = false;
        setIsPlaying(false);
      });
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [volume]);

  const start = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return false;
    if (!audio.paused) {
      playingRef.current = true;
      setIsPlaying(true);
      return true;
    }
    try {
      await audio.play();
      userPausedRef.current = false;
      playingRef.current = true;
      setIsPlaying(true);
      return true;
    } catch {
      return false;
    }
  }, [ensureAudio]);

  const stop = useCallback(() => {
    userPausedRef.current = true;
    playingRef.current = false;
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, []);

  const toggle = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return;
    if (!audio.paused) {
      stop();
    } else {
      userPausedRef.current = false;
      await start();
    }
  }, [ensureAudio, start, stop]);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  }, []);

  // Auto-play on entry, with first-interaction fallback for strict browser policies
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
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[aria-label="Christmas Carol Audio Player"]')) {
        cleanupUnlockers();
        return;
      }
      start().then((started) => {
        if (started) cleanupUnlockers();
      });
    };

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
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    volume,
    setVolume,
    start,
    stop,
    toggle,
  };
}
