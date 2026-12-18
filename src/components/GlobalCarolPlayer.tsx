"use client";

import { useCarolAudio } from "@/hooks/useCarolAudio";
import CarolAudioPlayer from "./CarolAudioPlayer";

/**
 * Persistent site-wide carol audio dock mounted in RootLayout so music starts
 * immediately on entry and continues smoothly across Home and Orchestra pages.
 */
export default function GlobalCarolPlayer() {
  const carol = useCarolAudio();

  return (
    <CarolAudioPlayer
      isPlaying={carol.isPlaying}
      needsInteraction={carol.needsInteraction}
      volume={carol.volume}
      onToggle={carol.toggle}
      onVolumeChange={carol.setVolume}
    />
  );
}
