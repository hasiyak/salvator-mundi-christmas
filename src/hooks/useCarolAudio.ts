"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const CAROL_AUDIO_SRC = "/audio/salvator-mundi-carol.mp3";

/**
 * Persistent native HTML5 audio hook for the official Salvator Mundi Carol track.
 * - Preloads audio immediately (`preload="auto"`) for instant 0ms playback on site entry
 * - Attempts immediate unmuted autoplay on load (works instantly on returning visits &
 *   permissive browsers)
 * - If strict browser autoplay policy blocks unmuted sound before first gesture, pre-warms
 *   the stream silently and unmutes instantaneously on the very first tap, click, or keypress
 * - Respects manual Pause so it stays paused until the visitor clicks Play again
 */
export function useCarolAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const [volume, setVolumeState] = useState(0.85);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const volumeRef = useRef(0.85);
  const audibleRef = useRef(false);
  const userPausedRef = useRef(false);

  const syncState = useCallback(() => {
    const audio = audioRef.current;
    const audible = Boolean(audio && !audio.paused && !audio.muted);
    audibleRef.current = audible;
    setIsPlaying(audible);
    if (audible) {
      setNeedsInteraction(false);
    }
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!audioRef.current) {
      const audio = new Audio(CAROL_AUDIO_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.setAttribute("playsinline", "true");
      audio.setAttribute("webkit-playsinline", "true");
      audio.volume = volumeRef.current;
      audio.addEventListener("play", syncState);
      audio.addEventListener("pause", syncState);
      audio.addEventListener("volumechange", syncState);
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [syncState]);

  const start = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return false;

    audio.muted = false;
    audio.volume = volumeRef.current;

    if (!audio.paused) {
      userPausedRef.current = false;
      syncState();
      return true;
    }

    try {
      await audio.play();
      userPausedRef.current = false;
      syncState();
      return true;
    } catch {
      return false;
    }
  }, [ensureAudio, syncState]);

  const stop = useCallback(() => {
    userPausedRef.current = true;
    setNeedsInteraction(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    syncState();
  }, [syncState]);

  const toggle = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return;
    if (!audio.paused && !audio.muted) {
      stop();
    } else {
      userPausedRef.current = false;
      await start();
    }
  }, [ensureAudio, start, stop]);

  const setVolume = useCallback((val: number) => {
    const clamped = Math.max(0, Math.min(1, val));
    volumeRef.current = clamped;
    setVolumeState(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
      if (clamped > 0 && audioRef.current.muted && !userPausedRef.current) {
        audioRef.current.muted = false;
      }
    }
  }, []);

  // Start immediately on entry + instant first-gesture unlock for strict browsers
  useEffect(() => {
    let cancelled = false;
    const audio = ensureAudio();
    if (!audio) return;

    const unlockEvents = [
      "pointerdown",
      "mousedown",
      "touchend",
      "click",
      "keydown",
    ] as const;

    const cleanupUnlockers = () => {
      for (const evt of unlockEvents) {
        window.removeEventListener(evt, handleUnlock, true);
      }
      audio.removeEventListener("canplay", handleCanPlay);
    };

    const handleUnlock = (e: Event) => {
      if (cancelled || audibleRef.current || userPausedRef.current) {
        cleanupUnlockers();
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target?.closest?.('[aria-label="Christmas Carol Audio Player"]')) {
        return;
      }
      start().then((started) => {
        if (started) cleanupUnlockers();
      });
    };

    const handleCanPlay = () => {
      if (cancelled || audibleRef.current || userPausedRef.current) return;
      start().then((started) => {
        if (started) cleanupUnlockers();
      });
    };

    // Immediate unmuted autoplay attempt right at site entry
    start().then((started) => {
      if (cancelled || started || userPausedRef.current) return;

      // Pre-warm muted stream so unmuting on first tap is 100% instant (0ms delay)
      audio.muted = true;
      audio.play().catch(() => {
        // Ignore if muted autoplay is also restricted
      });
      setNeedsInteraction(true);

      audio.addEventListener("canplay", handleCanPlay);
      for (const evt of unlockEvents) {
        window.addEventListener(evt, handleUnlock, true);
      }
    });

    return () => {
      cancelled = true;
      cleanupUnlockers();
    };
  }, [ensureAudio, start]);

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
    needsInteraction,
    volume,
    setVolume,
    start,
    stop,
    toggle,
  };
}
