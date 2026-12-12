"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ORDER_OF_SERVICE } from "@/data/eventData";
import SilverDivider from "./SilverDivider";

/**
 * Subtle, natural settled snow patches & scattered wintry frost crystals
 * resting quietly inside corners/spots of each liturgy card ("thenin thana tika tika")
 * without ever obstructing or covering card text.
 */
function CardInnerSnowPatches({ seed }: { seed: number }) {
  const flip = seed % 2 === 1;
  const flakes = [
    { x: "5%", y: "15%", size: 2.8, op: 0.62 },
    { x: "11%", y: "82%", size: 2.5, op: 0.55 },
    { x: "18%", y: "28%", size: 2.0, op: 0.44 },
    { x: "27%", y: "10%", size: 2.2, op: 0.48 },
    { x: "38%", y: "90%", size: 2.6, op: 0.46 },
    { x: "52%", y: "14%", size: 1.9, op: 0.42 },
    { x: "66%", y: "12%", size: 2.3, op: 0.5 },
    { x: "79%", y: "22%", size: 2.8, op: 0.58 },
    { x: "88%", y: "14%", size: 2.4, op: 0.56 },
    { x: "93%", y: "72%", size: 2.7, op: 0.58 },
    { x: "82%", y: "88%", size: 2.4, op: 0.52 },
    { x: "70%", y: "84%", size: 2.0, op: 0.44 },
    { x: "22%", y: "74%", size: 2.1, op: 0.42 },
    { x: "90%", y: "46%", size: 2.0, op: 0.42 },
    { x: "8%", y: "52%", size: 1.8, op: 0.38 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl select-none"
    >
      {/* Prominent natural powdery snow drift patch tucked into bottom corner */}
      <div
        className={`absolute bottom-0 ${flip ? "left-0" : "right-0"} w-36 sm:w-48 opacity-[0.48]`}
        style={{
          maskImage:
            "radial-gradient(ellipse 84% 92% at 50% 100%, black 0%, rgba(0,0,0,0.72) 48%, transparent 84%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 92% at 50% 100%, black 0%, rgba(0,0,0,0.72) 48%, transparent 84%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/card-snow-cap.png"
          alt=""
          draggable={false}
          className={`block h-auto w-full brightness-[1.06] ${flip ? "-scale-x-100" : ""}`}
        />
      </div>

      {/* Secondary smaller powdery snow patch tucked along the opposite bottom side */}
      <div
        className={`absolute bottom-0 ${flip ? "right-4" : "left-4"} w-24 sm:w-32 opacity-[0.34]`}
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 88% at 50% 100%, black 0%, rgba(0,0,0,0.6) 44%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 88% at 50% 100%, black 0%, rgba(0,0,0,0.6) 44%, transparent 82%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/card-snow-cap.png"
          alt=""
          draggable={false}
          className={`block h-auto w-full brightness-[1.05] ${flip ? "" : "-scale-x-100"}`}
        />
      </div>

      {/* Soft snow frost dusting tucked quietly into the opposite top corner */}
      <div
        className={`absolute top-0 ${flip ? "right-1" : "left-1"} w-28 sm:w-36 opacity-[0.32] -scale-y-100`}
        style={{
          maskImage:
            "radial-gradient(ellipse 78% 88% at 50% 100%, black 0%, rgba(0,0,0,0.55) 45%, transparent 82%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 78% 88% at 50% 100%, black 0%, rgba(0,0,0,0.55) 45%, transparent 82%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/card-snow-cap.png"
          alt=""
          draggable={false}
          className="block h-auto w-full brightness-[1.05]"
        />
      </div>

      {/* Icy winter rime glow clinging to corners */}
      <div
        className={`absolute -bottom-5 ${flip ? "-left-5" : "-right-5"} h-28 w-36 rounded-full`}
        style={{
          background:
            "radial-gradient(circle, rgba(226, 244, 255, 0.28) 0%, rgba(186, 220, 248, 0.08) 54%, transparent 78%)",
          filter: "blur(6px)",
        }}
      />
      <div
        className={`absolute -top-5 ${flip ? "-right-5" : "-left-5"} h-22 w-32 rounded-full`}
        style={{
          background:
            "radial-gradient(circle, rgba(226, 244, 255, 0.22) 0%, transparent 74%)",
          filter: "blur(6px)",
        }}
      />

      {/* Scattered delicate powdery snow specks resting here and there inside the glass */}
      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-[#eef7ff]"
          style={{
            left: flip ? undefined : f.x,
            right: flip ? f.x : undefined,
            top: f.y,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.op,
            boxShadow: "0 0 5px rgba(226, 242, 255, 0.85)",
          }}
        />
      ))}

      {/* Delicate translucent frost crystal accents tucked near corners */}
      <svg
        viewBox="0 0 24 24"
        className={`absolute ${flip ? "left-4 bottom-3" : "right-4 bottom-3"} h-4 w-4 text-[#eef7fb]/55`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`absolute ${flip ? "right-10 top-3" : "left-10 top-3"} h-3 w-3 text-[#eef7fb]/45`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className={`absolute ${flip ? "right-6 bottom-4" : "left-6 bottom-4"} h-2.5 w-2.5 text-[#dceaf6]/40`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      >
        <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9L4.9 19.1" />
      </svg>
    </div>
  );
}

/**
 * Distinct Layout 1: Scroll-Activated Alternating Cathedral Liturgical Timeline
 * Uses Framer Motion spring-damped GPU scaleY so the golden-silver beam glides
 * downward seamlessly at 60/120fps without layout jumps or height-transition jitter.
 */
export default function OrderOfService() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const manualLockUntilRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);

  // Silky spring-damped scroll progress along the timeline spine (100% GPU composited)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 60%", "end 58%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const tipTop = useTransform(smoothProgress, (v) => `${(v * 100).toFixed(3)}%`);
  const tipOpacity = useTransform(smoothProgress, [0, 0.03, 0.98, 1], [0, 1, 1, 0.85]);

  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  useEffect(() => {
    let rafId = 0;

    const evaluateActiveNode = () => {
      rafId = 0;

      // Skip auto-selection right after a manual click or programmatic header navigation
      if (Date.now() < manualLockUntilRef.current) return;

      const focusY = window.innerHeight * 0.48;
      let closestIdx = -1;
      let closestDist = Infinity;
      let currentDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        // Anchor measurement to the Roman numeral node top (24px + 18px = 42px) so
        // expanding/collapsing card content below never shifts the trigger point!
        const nodeCenterY = r.top + 42;
        const dist = Math.abs(nodeCenterY - focusY);
        if (idx === activeIdxRef.current) {
          currentDist = dist;
        }
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      // Small hysteresis (24px) prevents flickering back and forth between two adjacent nodes
      if (
        closestIdx !== -1 &&
        closestIdx !== activeIdxRef.current &&
        closestDist + 24 < currentDist
      ) {
        activeIdxRef.current = closestIdx;
        setActiveIdx(closestIdx);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(evaluateActiveNode);
      }
    };

    const onNavScrollLock = (e: Event) => {
      const detail = (e as CustomEvent<{ until?: number }>).detail;
      if (detail?.until) {
        manualLockUntilRef.current = Math.max(
          manualLockUntilRef.current,
          detail.until
        );
      }
    };

    evaluateActiveNode();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("nav-scroll-lock", onNavScrollLock);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("nav-scroll-lock", onNavScrollLock);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleManualSelect = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 900;
    setActiveIdx((prev) => {
      const next = prev === idx ? -1 : idx;
      activeIdxRef.current = next;
      return next;
    });
  };

  return (
    <section
      id="programme"
      className="scroll-mt-20 relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="text-center"
      >
        <p className="font-display text-[11px] uppercase tracking-[0.3em] text-[#c6d7e6] drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)]">
          Candlelight Liturgy
        </p>
        <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.1em] text-white drop-shadow-[0_4px_18px_rgba(2,6,16,0.95)]">
          Order of the Carol Service
        </h2>
        <SilverDivider />
      </motion.header>

      {/* Scroll-Activated Alternating Vertical Timeline Spine */}
      <div ref={timelineRef} className="relative mt-12">
        {/* Spine Track Container (fixed top/bottom anchors so GPU scaleY glides smoothly) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-6 bottom-6 left-5 md:left-1/2 w-[2px] -translate-x-1/2"
        >
          {/* Base Dim Vertical Spine */}
          <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[#c6d7e6]/22" />

          {/* Silky Spring-Damped Illuminated Golden-Silver Beam (GPU scaleY) */}
          <motion.div
            className="absolute inset-0 origin-top rounded-full will-change-transform"
            style={{
              scaleY: smoothProgress,
              background:
                "linear-gradient(180deg, rgba(220, 238, 255, 0.75) 0%, rgba(252, 231, 178, 0.98) 100%)",
              boxShadow:
                "0 0 12px rgba(252, 231, 178, 0.78), 0 0 22px rgba(220, 238, 255, 0.32)",
            }}
          />

          {/* Soft Luminous Leading Candlelight Tip Gliding Down the Spine */}
          <motion.div
            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full will-change-transform"
            style={{
              top: tipTop,
              opacity: tipOpacity,
              background:
                "radial-gradient(circle, rgba(255, 252, 240, 1) 0%, rgba(252, 231, 178, 0.85) 45%, transparent 78%)",
              boxShadow: "0 0 14px rgba(252, 231, 178, 0.95)",
            }}
          />
        </div>

        <div className="space-y-6 md:space-y-8">
          {ORDER_OF_SERVICE.map((item, idx) => {
            const isOpen = activeIdx === idx;
            const isPassed = activeIdx >= idx;
            const isLeft = idx % 2 === 0;

            return (
              <motion.div
                key={item.numeral}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="relative grid grid-cols-1 md:grid-cols-2 items-start"
              >
                {/* Scroll-Illuminated Roman Numeral Node along the Spine */}
                <button
                  type="button"
                  onClick={() => handleManualSelect(idx)}
                  aria-label={`Movement ${item.numeral}: ${item.title}`}
                  className={`absolute top-6 left-5 md:left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border transition-all duration-400 ${
                    isOpen
                      ? "border-[#fce7b2] bg-[#16325c] text-[#fce7b2] shadow-[0_0_24px_rgba(252,231,178,0.65)] scale-115"
                      : isPassed
                        ? "border-[#fce7b2]/65 bg-[#0c2142] text-[#eef7fb] shadow-[0_0_12px_rgba(220,238,255,0.35)]"
                        : "border-[#8ea4b8]/60 bg-[#050e1f] text-[#a8bacd] hover:border-white hover:text-white"
                  }`}
                >
                  <span className="font-display text-[11px] tracking-wider">
                    {item.numeral}
                  </span>
                </button>

                {/* Alternating Low-Opacity Frosted-Glass Liturgical Plaque */}
                <div
                  className={`pl-14 md:pl-0 ${
                    isLeft
                      ? "md:col-start-1 md:pr-11"
                      : "md:col-start-2 md:pl-11"
                  }`}
                >
                  <div
                    className={`relative rounded-xl border backdrop-blur-md transition-all duration-400 shadow-[0_12px_36px_rgba(2,6,16,0.45),inset_0_1px_0_rgba(238,247,251,0.16)] ${
                      isOpen
                        ? "border-[#fce7b2]/55 bg-[#07162e]/52 shadow-[0_14px_40px_rgba(2,6,16,0.6),0_0_24px_rgba(252,231,178,0.14)]"
                        : isPassed
                          ? "border-[#c6d7e6]/30 bg-[#050e1f]/38 hover:border-[#c6d7e6]/50"
                          : "border-[#c6d7e6]/18 bg-[#050e1f]/30 hover:border-[#c6d7e6]/38 hover:bg-[#07142b]/42"
                    }`}
                  >
                    {/* Subtle Natural Snow Patches & Frost Crystals Inside the Card */}
                    <CardInnerSnowPatches seed={idx} />
                    <button
                      type="button"
                      onClick={() => handleManualSelect(idx)}
                      aria-expanded={isOpen}
                      className={`group w-full cursor-pointer px-5 py-4 sm:px-6 sm:py-5 ${
                        isLeft ? "text-left md:text-right" : "text-left"
                      }`}
                    >
                      <div
                        className={`flex items-center gap-2 ${
                          isLeft
                            ? "justify-between md:flex-row-reverse"
                            : "justify-between"
                        }`}
                      >
                        <span
                          className={`font-display text-[10px] uppercase tracking-[0.24em] transition-colors ${
                            isOpen ? "text-[#fce7b2]" : "text-[#c6d7e6]/80"
                          }`}
                        >
                          {item.scripture || `Movement ${item.numeral}`}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#c6d7e6] transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#fce7b2]" : ""
                          }`}
                        />
                      </div>

                      <h3 className="mt-1.5 font-display text-base sm:text-lg font-medium tracking-[0.05em] text-white">
                        {item.title}
                      </h3>

                      <p className="mt-1 font-body text-base italic text-[#dceaf6]/90">
                        {item.carol}
                      </p>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div
                            className={`border-t border-[#c6d7e6]/18 px-5 pt-3.5 pb-5 sm:px-6 ${
                              isLeft ? "text-left md:text-right" : "text-left"
                            }`}
                          >
                            <p className="font-body text-base sm:text-[1.1rem] leading-relaxed text-[#eef7fb]">
                              {item.description}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
