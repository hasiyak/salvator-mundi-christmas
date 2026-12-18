"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { EVENT_INFO } from "@/data/eventData";
import SilverDivider from "./SilverDivider";

interface TimeLeft {
  days: string;
  hours: string;
  mins: string;
  secs: string;
  started: boolean;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  isStar: boolean;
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
 * Golden-Silver Starlight Celebration Fireworks Canvas
 * Activates automatically once the countdown reaches 00:00:00:00!
 */
function CelebrationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth || 640;
    let height = canvas.clientHeight || 280;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = canvas.clientWidth || 640;
      height = canvas.clientHeight || 280;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const palette = ["#fff8e3", "#fce7b2", "#f4c96b", "#dceaf6", "#a8d4ff"];
    const particles: SparkParticle[] = [];

    const spawnBurst = (cx: number, cy: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.1 + Math.random() * 2.8;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: 1.4 + Math.random() * 2.4,
          life: 0,
          maxLife: 48 + Math.random() * 38,
          color: palette[Math.floor(Math.random() * palette.length)],
          isStar: Math.random() > 0.55,
        });
      }
    };

    // Initial celebratory triple starlight burst
    spawnBurst(width * 0.5, height * 0.42, 32);
    spawnBurst(width * 0.24, height * 0.5, 18);
    spawnBurst(width * 0.76, height * 0.5, 18);

    let rafId = 0;
    let lastBurst = performance.now();

    const loop = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastBurst > 1350) {
        lastBurst = now;
        spawnBurst(
          width * (0.18 + Math.random() * 0.64),
          height * (0.22 + Math.random() * 0.48),
          22
        );
      }

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.028;
        p.life += 1;

        const ratio = 1 - p.life / p.maxLife;
        if (ratio <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, ratio * 0.95);
        ctx.fillStyle = p.color;

        if (p.isStar) {
          const r = p.size * 1.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y - r);
          ctx.lineTo(p.x + r * 0.28, p.y - r * 0.28);
          ctx.lineTo(p.x + r, p.y);
          ctx.lineTo(p.x + r * 0.28, p.y + r * 0.28);
          ctx.lineTo(p.x, p.y + r);
          ctx.lineTo(p.x - r * 0.28, p.y + r * 0.28);
          ctx.lineTo(p.x - r, p.y);
          ctx.lineTo(p.x - r * 0.28, p.y - r * 0.28);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

/**
 * Crystal Ice Cube Countdown — Embedded Directly Beneath the Hero Title on Load:
 * - Single-row 4-column layout on ALL devices including narrow mobile phones!
 * - Automatically bursts into a golden-silver starlight celebration animation when
 *   the countdown completes (Monday, 21 December 2026 at 6:30 PM).
 */
export default function CountdownSection({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const targetMs = new Date(EVENT_INFO.isoDateTime).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: "--",
    hours: "--",
    mins: "--",
    secs: "--",
    started: false,
  });
  const [previewCelebration, setPreviewCelebration] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("celebrate") === "1"
    ) {
      setPreviewCelebration(true);
    }

    setTimeLeft(computeTimeLeft(targetMs));
    const timer = setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetMs]);

  const isCelebrating = timeLeft.started || previewCelebration;

  const units = [
    { value: timeLeft.days, label: "Days", shortLabel: "Days" },
    { value: timeLeft.hours, label: "Hours", shortLabel: "Hrs" },
    { value: timeLeft.mins, label: "Minutes", shortLabel: "Min" },
    { value: timeLeft.secs, label: "Seconds", shortLabel: "Sec" },
  ];

  return (
    <div
      id="countdown"
      className={
        embedded
          ? "scroll-mt-24 relative mx-auto mt-4 sm:mt-5 w-full max-w-2xl px-1 text-center"
          : "scroll-mt-20 relative mx-auto max-w-5xl px-3 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16 text-center"
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        {!embedded && (
          <>
            <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-[0.3em] sm:tracking-[0.34em] text-[#fce7b2]/90 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)]">
              {isCelebrating ? "The Bells Are Ringing" : "Countdown to the Carol Service"}
            </p>
            <h2 className="mt-1.5 font-display text-xl sm:text-3xl md:text-[2.1rem] font-medium tracking-[0.12em] uppercase text-white drop-shadow-[0_4px_18px_rgba(3,8,18,0.95)]">
              {isCelebrating ? "The Sacred Evening Has Begun" : "Until the Sanctuary Bells Ring"}
            </h2>
            <SilverDivider className="my-3.5 sm:my-4" />
          </>
        )}

        <AnimatePresence mode="wait">
          {isCelebrating ? (
            /* Festive Golden-Silver Celebration Animation When Countdown Completes */
            <motion.div
              key="celebration-stage"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className={`relative mx-auto overflow-hidden rounded-3xl border border-[#fce7b2]/55 bg-gradient-to-b from-[#132d59]/90 via-[#081936]/92 to-[#040d1e]/95 shadow-[0_24px_70px_rgba(2,6,16,0.9),0_0_55px_rgba(252,231,178,0.2)] backdrop-blur-xl ${
                embedded
                  ? "mt-1 max-w-2xl px-4 py-6 sm:px-8 sm:py-7"
                  : "mt-5 max-w-3xl px-5 py-9 sm:px-10 sm:py-12"
              }`}
            >
              {/* Live Golden-Silver Fireworks & Bethlehem Starburst Canvas */}
              <CelebrationCanvas />

              {/* Soft Pulsing Celestial Halo */}
              <motion.div
                aria-hidden="true"
                animate={{ scale: [0.95, 1.12, 0.95], opacity: [0.45, 0.85, 0.45] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-1/2 left-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255, 248, 224, 0.4) 0%, rgba(252, 231, 178, 0.18) 45%, transparent 75%)",
                  filter: "blur(18px)",
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Rotating Radiant Bethlehem Star Emblem */}
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.12, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  className="mb-2.5 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#fce7b2]/75 bg-[#122d58]/80 shadow-[0_0_32px_rgba(252,231,178,0.55)]"
                >
                  <svg
                    viewBox="0 0 40 40"
                    className="h-7 w-7 sm:h-9 sm:w-9 text-[#fff8e3] drop-shadow-[0_0_12px_rgba(255,248,224,0.95)]"
                    fill="currentColor"
                  >
                    <path d="M20 1 L22.5 17.5 L39 20 L22.5 22.5 L20 39 L17.5 22.5 L1 20 L17.5 17.5 Z" />
                  </svg>
                </motion.div>

                <p className="inline-flex items-center gap-2 rounded-full border border-[#fce7b2]/45 bg-[#061328]/75 px-3.5 py-1 font-display text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#fce7b2]">
                  <Sparkles className="h-3 w-3" />
                  <span>Live Now · Salvator Mundi 2026</span>
                  <Sparkles className="h-3 w-3" />
                </p>

                <p className="mt-2 font-script text-3xl sm:text-5xl text-silver-gradient drop-shadow-[0_4px_18px_rgba(2,8,20,0.95)]">
                  Merry Christmas!
                </p>

                <p className="mt-1.5 max-w-lg font-body text-sm sm:text-lg italic leading-relaxed text-[#eef7fb]">
                  The doors of{" "}
                  <span className="not-italic font-medium text-[#fce7b2]">
                    {EVENT_INFO.venueFull}
                  </span>{" "}
                  are open in celebration. Welcome to the Carol Service!
                </p>
              </div>
            </motion.div>
          ) : (
            /* 4 Translucent Crystal Ice Cubes Strictly on ONE Single Line on Mobile & Desktop */
            <motion.div
              key="ice-cube-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={
                embedded
                  ? "mx-auto grid max-w-[330px] sm:max-w-[500px] grid-cols-4 gap-2 sm:gap-4"
                  : "mx-auto mt-6 sm:mt-8 grid max-w-4xl grid-cols-4 gap-2 min-[400px]:gap-3 sm:gap-6 md:gap-7"
              }
            >
              {units.map((u) => (
                <div key={u.label} className="flex flex-col items-center">
                  {/* Responsive Crystal Ice Cube Stage (Fits 4-across cleanly down to 320px phones!) */}
                  <div
                    className={`relative aspect-square w-full select-none ${
                      embedded
                        ? "max-w-[72px] min-[400px]:max-w-[78px] sm:max-w-[106px] md:max-w-[114px]"
                        : "max-w-[78px] min-[380px]:max-w-[86px] min-[440px]:max-w-[98px] sm:max-w-[162px] md:max-w-[184px]"
                    }`}
                  >
                    {/* Soft Cool Icy-Blue Refraction Aura Behind Cube */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-1.5 sm:inset-2.5 rounded-xl sm:rounded-2xl"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 45%, rgba(168, 214, 250, 0.22) 0%, rgba(28, 66, 118, 0.28) 55%, transparent 82%)",
                        filter: "blur(6px)",
                      }}
                    />

                    {/* Real Translucent Crystal Ice Cube PNG */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/crystal-ice-cube.png"
                      alt=""
                      draggable={false}
                      className="pointer-events-none relative z-10 h-full w-full object-contain drop-shadow-[0_10px_20px_rgba(2,8,20,0.85)]"
                    />

                    {/* Smoothly Animated Ticking Frosted-Silver Number Encased Inside the Crystal Core */}
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden">
                      <AnimatePresence mode="popLayout" initial={false}>
                        <motion.span
                          key={u.value}
                          initial={{ y: -10, opacity: 0, scale: 0.92 }}
                          animate={{ y: 0, opacity: 1, scale: 1 }}
                          exit={{ y: 10, opacity: 0, scale: 0.92 }}
                          transition={{
                            duration: 0.34,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`font-display font-medium tracking-[0.03em] text-silver-gradient tabular-nums drop-shadow-[0_3px_12px_rgba(2,8,20,0.95)] ${
                            embedded
                              ? "text-[1.35rem] min-[400px]:text-[1.55rem] sm:text-[2.25rem] md:text-[2.5rem]"
                              : "text-[1.45rem] min-[380px]:text-[1.75rem] min-[440px]:text-[2rem] sm:text-5xl md:text-[3.75rem]"
                          }`}
                        >
                          {u.value}
                        </motion.span>
                      </AnimatePresence>
                    </div>

                    {/* Glossy Crystal Front-Face Highlight Over Number */}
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
                      className="pointer-events-none absolute -bottom-1 left-1/2 h-2 w-3/4 -translate-x-1/2 rounded-full opacity-55"
                      style={{
                        background:
                          "radial-gradient(ellipse at center, rgba(188, 226, 255, 0.55) 0%, transparent 74%)",
                        filter: "blur(4px)",
                      }}
                    />
                  </div>

                  {/* Crisp Label Below Ice Cube */}
                  <span
                    className={`font-display font-medium uppercase text-[#eef7fb] drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)] ${
                      embedded
                        ? "mt-1.5 text-[8px] sm:text-[10px] tracking-[0.16em] sm:tracking-[0.22em]"
                        : "mt-2 sm:mt-3.5 text-[8.5px] min-[400px]:text-[9.5px] sm:text-xs md:text-sm tracking-[0.14em] sm:tracking-[0.26em]"
                    }`}
                  >
                    <span className="sm:hidden">{u.shortLabel}</span>
                    <span className="hidden sm:inline">{u.label}</span>
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <p
          className={`font-display uppercase leading-relaxed text-[#fce7b2]/90 drop-shadow-[0_2px_10px_rgba(3,8,18,0.95)] ${
            embedded
              ? "mt-3 text-[8.5px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.24em]"
              : "mt-6 sm:mt-8 text-[9.5px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.28em]"
          }`}
        >
          Monday &middot; 21 December 2026 &middot; 6:30 PM &middot;{" "}
          <span className="block sm:inline mt-0.5 sm:mt-0">
            Dharmaloka Hall, University of Kelaniya
          </span>
        </p>
      </motion.div>
    </div>
  );
}
