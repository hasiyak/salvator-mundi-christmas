"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";

interface CarolAudioPlayerProps {
  isPlaying: boolean;
  needsInteraction?: boolean;
  volume: number;
  onToggle: () => void;
  onVolumeChange: (val: number) => void;
}

/**
 * Compact luxury glass carol audio dock playing the official Salvator Mundi track
 * with instant Play/Pause and desktop hairline volume control.
 */
export default function CarolAudioPlayer({
  isPlaying,
  needsInteraction = false,
  volume,
  onToggle,
  onVolumeChange,
}: CarolAudioPlayerProps) {
  return (
    <div
      role="region"
      aria-label="Christmas Carol Audio Player"
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 max-w-[calc(100vw-1.5rem)] sm:right-6 sm:bottom-5"
    >
      <div
        className={`flex items-center gap-2.5 sm:gap-3 rounded-full border bg-[#050d1d]/88 px-2.5 py-1.5 sm:px-3.5 sm:py-2 shadow-[0_14px_38px_rgba(2,6,16,0.88)] backdrop-blur-xl transition-colors hover:border-[#dceaf6]/50 ${
          needsInteraction && !isPlaying
            ? "border-[#fce7b2]/65 shadow-[0_0_24px_rgba(252,231,178,0.28),0_14px_38px_rgba(2,6,16,0.88)]"
            : "border-[#c6d7e6]/28"
        }`}
      >
        {/* Crisp Play / Pause Toggle */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? "Pause Christmas Carol" : "Play Christmas Carol"}
          className={`flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition ${
            isPlaying
              ? "border-[#fce7b2]/70 bg-[#122a4d]/85 text-[#fce7b2]"
              : needsInteraction
                ? "animate-pulse border-[#fce7b2]/80 bg-[#16325c]/90 text-[#fce7b2]"
                : "border-[#c6d7e6]/35 bg-[#091832]/85 text-[#eef7fb] hover:border-[#eef7fb]"
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[1.8]" />
          ) : (
            <Play className="ml-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5 stroke-[1.8]" />
          )}
        </button>

        {/* Carol Label & Subtle Hairline Level Bars */}
        <div className="min-w-[96px] sm:min-w-[116px] pr-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[8px] sm:text-[8.5px] uppercase tracking-[0.2em] text-[#8ea4b8]">
              {isPlaying
                ? "Now Playing"
                : needsInteraction
                  ? "Tap for Sound"
                  : "Carol Music"}
            </span>
            {isPlaying && (
              <span
                aria-hidden="true"
                className="flex h-2.5 items-end gap-[2px]"
              >
                <span className="animate-eq-1 h-full w-px bg-[#fce7b2]" />
                <span className="animate-eq-2 h-full w-px bg-[#eef7fb]" />
                <span className="animate-eq-3 h-full w-px bg-[#c6d7e6]" />
              </span>
            )}
          </div>
          <p className="truncate font-body text-xs sm:text-sm font-medium leading-tight text-[#eef7fb]">
            Salvator Mundi
          </p>
        </div>

        {/* Custom Hairline Volume Bar (Desktop) */}
        <div className="hidden items-center gap-2 border-l border-[#c6d7e6]/20 pl-3 md:flex">
          <button
            type="button"
            onClick={() => onVolumeChange(volume > 0 ? 0 : 0.85)}
            aria-label={volume > 0 ? "Mute volume" : "Unmute volume"}
            className="cursor-pointer text-[#a8bacd] transition hover:text-[#eef7fb]"
          >
            {volume === 0 ? (
              <VolumeX className="h-3.5 w-3.5 stroke-[1.6]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 stroke-[1.6]" />
            )}
          </button>

          <div className="relative flex h-5 w-16 items-center">
            <div className="h-[2px] w-full rounded-full bg-[#8ea4b8]/30">
              <div
                className="h-full rounded-full bg-[#dceaf6]"
                style={{ width: `${Math.round(volume * 100)}%` }}
              />
            </div>
            <div
              className="pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eef7fb] shadow-[0_0_6px_rgba(238,247,251,0.85)]"
              style={{ left: `${Math.round(volume * 100)}%` }}
            />
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              aria-label="Carol volume"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
