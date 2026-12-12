"use client";

import { useEffect, useRef } from "react";

export default function JerusalemBackdrop() {
  const bgRef = useRef<HTMLDivElement | null>(null);
  const veilRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const y = window.scrollY;
      const translateY = Math.min(y * 0.08, 70);
      const darkenOpacity = Math.min(0.68, 0.28 + y / 1400);

      if (bgRef.current) {
        bgRef.current.style.transform = `translate3d(0, -${translateY.toFixed(2)}px, 0) scale(1.04)`;
      }
      if (veilRef.current) {
        veilRef.current.style.opacity = darkenOpacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050c1a]"
    >
      {/* Bespoke Dark Old Jerusalem Night Archway Artwork with subtle GPU parallax */}
      <div
        ref={bgRef}
        className="absolute -inset-x-4 -top-6 -bottom-16 bg-cover bg-center bg-no-repeat will-change-transform"
        style={{
          backgroundImage: 'url("/images/jerusalem-night-bg.jpg")',
          transform: "translate3d(0, 0, 0) scale(1.04)",
        }}
      />

      {/* Ambient Star of Bethlehem Radiant Halo Pulse */}
      <div
        className="animate-star-pulse absolute left-1/2 top-[19%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(238, 247, 251, 0.36) 0%, rgba(168, 200, 232, 0.14) 42%, transparent 72%)",
          filter: "blur(6px)",
        }}
      />

      {/* Living Lantern Glow Breathing (Left & Right Stone Lanterns) */}
      <div
        className="animate-lantern-breathe absolute left-[7%] top-[58%] hidden h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{
          background:
            "radial-gradient(circle, rgba(220, 240, 255, 0.35) 0%, rgba(120, 175, 230, 0.12) 48%, transparent 72%)",
          filter: "blur(10px)",
        }}
      />
      <div
        className="animate-lantern-breathe absolute right-[7%] top-[58%] hidden h-40 w-40 translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{
          animationDelay: "-2.6s",
          background:
            "radial-gradient(circle, rgba(220, 240, 255, 0.35) 0%, rgba(120, 175, 230, 0.12) 48%, transparent 72%)",
          filter: "blur(10px)",
        }}
      />

      {/* Base Midnight Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 82% 72% at 50% 34%, rgba(5, 12, 26, 0.14) 0%, rgba(5, 12, 26, 0.42) 68%, rgba(3, 8, 18, 0.9) 100%)",
        }}
      />

      {/* GPU Opacity-Only Scroll Contrast Veil (zero gradient repaint per frame) */}
      <div
        ref={veilRef}
        className="absolute inset-0 bg-[#050c1a] will-change-[opacity]"
        style={{ opacity: 0.28 }}
      />

      {/* Deep midnight bottom horizon fade so cards rest gracefully */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(5, 12, 26, 0.72) 60%, #050c1a 100%)",
        }}
      />
    </div>
  );
}
