"use client";

import { Pause, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import type { CarolTrack } from "@/data/eventData";

interface CarolAudioPlayerProps {
  isPlaying: boolean;
  currentTrack: CarolTrack;
  trackIndex?: number;
  totalTracks?: number;
  volume: number;
  onToggle: () => void;
  onNextTrack: () => void;
  onVolumeChange: (val: number) => void;
}

/**
 * Ultra-minimal luxury glass audio dock — zero cartoon buttons, zero chunky native sliders.
 */
export default function CarolAudioPlayer({
  isPlaying,
  currentTrack,
  trackIndex = 0,
  totalTracks = 5,
  volume,
  onToggle,
  onNextTrack,
  onVolumeChange,
}: CarolAudioPlayerProps) {
  return (
    <div
      role="region"
      aria-label="Christmas Carol Audio Player"
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 max-w-[calc(100vw-1.5rem)] sm:right-6 sm:bottom-5"
    >
      <div className="flex items-center gap-2.5 sm:gap-3 rounded-md border border-[#c6d7e6]/28 bg-[#050d1d]/88 px-2.5 py-2 sm:px-3 shadow-[0_14px_38px_rgba(2,6,16,0.88)] backdrop-blur-xl transition-colors hover:border-[#dceaf6]/50">
        {/* Crisp Minimal Play / Pause Toggle */}
        <button
          type="button"
          onClick={onToggle}
          aria-label={isPlaying ? "Pause Christmas Carol" : "Play Christmas Carol"}
          className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm border transition ${
            isPlaying
              ? "border-[#fce7b2]/65 bg-[#122a4d]/80 text-[#fce7b2]"
              : "border-[#c6d7e6]/35 bg-[#091832]/80 text-[#eef7fb] hover:border-[#eef7fb]"
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 stroke-[1.75]" />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 stroke-[1.75]" />
          )}
        </button>

        {/* Track Title & Subtle Hairline Level Bars */}
        <div className="min-w-[104px] sm:min-w-[132px] max-w-[165px] sm:max-w-[178px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[9px] uppercase tracking-[0.2em] text-[#8ea4b8]">
              {isPlaying
                ? `Carol ${trackIndex + 1}/${totalTracks}`
                : "Sanctuary Carol"}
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
          <p
            key={currentTrack.id}
            className="truncate font-body text-sm font-medium leading-tight text-[#eef7fb]"
          >
            {currentTrack.title}
          </p>
        </div>

        <span aria-hidden="true" className="h-5 w-px bg-[#c6d7e6]/20" />

        {/* Minimal Skip Track */}
        <button
          type="button"
          onClick={onNextTrack}
          title="Next Christmas Carol"
          aria-label="Next Christmas Carol"
          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[#a8bacd] transition hover:text-[#eef7fb]"
        >
          <SkipForward className="h-3.5 w-3.5 stroke-[1.6]" />
        </button>

        {/* Custom Hairline Volume Bar (Desktop — replaces chunky native slider) */}
        <div className="hidden items-center gap-2 md:flex">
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
            {/* Hairline Track */}
            <div className="h-[2px] w-full rounded-full bg-[#8ea4b8]/30">
              <div
                className="h-full rounded-full bg-[#dceaf6]"
                style={{ width: `${Math.round(volume * 100)}%` }}
              />
            </div>
            {/* Fine Silver Indicator Dot */}
            <div
              className="pointer-events-none absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#eef7fb] shadow-[0_0_6px_rgba(238,247,251,0.85)]"
              style={{ left: `${Math.round(volume * 100)}%` }}
            />
            {/* Invisible Accessible Range Input */}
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
