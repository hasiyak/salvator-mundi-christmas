"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EVENT_INFO } from "@/data/eventData";
import SilverDivider from "./SilverDivider";

interface TimeLeft {
  days: string;
  hours: string;
  mins: string;
  secs: string;
  started: boolean;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = targetMs - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: "00", hours: "00", mins: "00", secs: "00", started: true };
  }
  const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");
  return {
    days: pad(Math.floor(diff / 86400000)),
    hours: pad(Math.floor((diff % 86400000) / 3600000)),
    mins: pad(Math.floor((diff % 3600000) / 60000)),
    secs: pad(Math.floor((diff % 60000) / 1000)),
    started: false,
  };
}

/**
 * Crystal Ice Cube Countdown
 * 4 photorealistic translucent crystal ice cubes (clean interior, zero snow inside)
 * with frosted-silver numerals smoothly ticking down inside each ice block and
 * subtle icy reflection beneath.
 */
export default function CountdownSection() {
  const targetMs = new Date(EVENT_INFO.isoDateTime).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: "--",
    hours: "--",
    mins: "--",
    secs: "--",
    started: false,
  });

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.mins, label: "Minutes" },
    { value: timeLeft.secs, label: "Seconds" },
  ];

  return (
    <section
      id="countdown"
      className="scroll-mt-20 relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <p className="font-display text-[11px] uppercase tracking-[0.34em] text-[#fce7b2]/85 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)]">
          Countdown to the Service
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.12em] uppercase text-white drop-shadow-[0_4px_18px_rgba(3,8,18,0.95)]">
          Until the Sanctuary Bells Ring
        </h2>

        <SilverDivider />

        {/* 4 Photorealistic Translucent Crystal Ice Cubes with Smoothly Ticking Numbers Inside */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-7">
          {units.map((u) => (
            <div key={u.label} className="flex flex-col items-center">
              {/* Crystal Ice Cube Stage */}
              <div className="relative aspect-square w-32 min-[400px]:w-36 sm:w-44 md:w-48 select-none">
                {/* Soft Cool Icy-Blue Refraction Aura Behind Cube */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-2xl"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 45%, rgba(168, 214, 250, 0.22) 0%, rgba(28, 66, 118, 0.28) 55%, transparent 82%)",
                    filter: "blur(8px)",
                  }}
                />

                {/* Real Translucent Crystal Ice Cube PNG (Clean Clear Center, No Snow Inside) */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/crystal-ice-cube.png"
                  alt=""
                  className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_14px_26px_rgba(2,8,20,0.85)]"
                />

                {/* Smoothly Animated Ticking Frosted-Silver Number Encased Inside the Crystal Core */}
                <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={u.value}
                      initial={{ y: -16, opacity: 0, scale: 0.92 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ y: 16, opacity: 0, scale: 0.92 }}
                      transition={{
                        duration: 0.36,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="font-display text-4xl min-[400px]:text-5xl sm:text-6xl md:text-[4rem] font-medium tracking-[0.04em] text-silver-gradient tabular-nums drop-shadow-[0_3px_14px_rgba(2,8,20,0.95)]"
                    >
                      {u.value}
                    </motion.span>
                  </AnimatePresence>
                </div>

                {/* Subtle Glossy Crystal Front-Face Highlight Over Number (Makes It Look Truly Inside Ice!) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[14%] z-30 rounded-lg"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 255, 255, 0.16) 0%, rgba(210, 238, 255, 0.04) 38%, transparent 56%, rgba(190, 226, 252, 0.08) 100%)",
                  }}
                />

                {/* Soft Icy Surface Glow Beneath Cube */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 left-1/2 h-3 w-28 -translate-x-1/2 rounded-full opacity-55"
                  style={{
                    background:
                      "radial-gradient(ellipse at center, rgba(188, 226, 255, 0.55) 0%, transparent 74%)",
                    filter: "blur(4px)",
                  }}
                />
              </div>

              {/* Crisp Label Below Ice Cube */}
              <span className="mt-3.5 font-display text-xs sm:text-sm font-medium uppercase tracking-[0.26em] text-[#eef7fb] drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)]">
                {u.label}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-9 font-display text-[11px] uppercase tracking-[0.28em] text-[#fce7b2]/90 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)]">
          Monday &middot; 21 December 2026 &middot; 6:00 PM &middot; Grand
          Sanctuary Hall
        </p>
        <p className="mt-1.5 font-body text-base sm:text-lg italic text-[#dceaf6]/90 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)]">
          {timeLeft.started
            ? "The Carol Service sanctuary doors are open. Welcome!"
            : "Preparing our hearts for the Annual Christmas Carol Service"}
        </p>
      </motion.div>
    </section>
  );
}
