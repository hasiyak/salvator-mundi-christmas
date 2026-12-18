"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SilverDivider from "./SilverDivider";
import RealisticCandleFlame from "./RealisticCandleFlame";

interface CandleBlessing {
  id: number;
  name: string;
  wish: string;
}

const DEFAULT_BLESSINGS: CandleBlessing[] = [
  { id: 1, name: "St. Mary Choir", wish: "Peace upon Old Jerusalem & every home" },
  { id: 2, name: "Gabriel & Anna", wish: "Glory to God in the highest" },
  { id: 3, name: "Sanctuary Ushers", wish: "May the Bethlehem Star guide our year" },
];

const STORAGE_KEY = "salvator_mundi_candles_v1";

// Fluid proportional heights for 309x520 wax pillars so all 7 fit cleanly even on 320px phones
const CANDLE_SPECS = [
  { heightClass: "h-[56px] min-[400px]:h-[72px] sm:h-[106px]", flameScale: 0.88, dur: "2.55s", delay: "-0.2s" },
  { heightClass: "h-[66px] min-[400px]:h-[84px] sm:h-[124px]", flameScale: 0.96, dur: "3.15s", delay: "-1.1s" },
  { heightClass: "h-[61px] min-[400px]:h-[78px] sm:h-[114px]", flameScale: 0.92, dur: "2.75s", delay: "-0.7s" },
  { heightClass: "h-[74px] min-[400px]:h-[94px] sm:h-[140px]", flameScale: 1.04, dur: "3.35s", delay: "-1.8s" },
  { heightClass: "h-[61px] min-[400px]:h-[78px] sm:h-[114px]", flameScale: 0.92, dur: "2.65s", delay: "-0.4s" },
  { heightClass: "h-[66px] min-[400px]:h-[84px] sm:h-[124px]", flameScale: 0.96, dur: "3.05s", delay: "-1.4s" },
  { heightClass: "h-[56px] min-[400px]:h-[72px] sm:h-[106px]", flameScale: 0.88, dur: "2.85s", delay: "-0.9s" },
] as const;

/**
 * Authentic Old Jerusalem Frosted Stone Brick Candlelight Vigil
 * 7 photorealistic beeswax pillar candles seated in fresh snow atop an Old Jerusalem
 * limestone brick ledge, each topped with a real-time physics-driven canvas flame,
 * subsurface warm wax translucency, ignition flare, and curling blow-out smoke.
 */
export default function CandlelightSanctuary() {
  const [litCandles, setLitCandles] = useState<number[]>([0, 2, 4]);
  const [blessings, setBlessings] = useState<CandleBlessing[]>(DEFAULT_BLESSINGS);
  const [nameInput, setNameInput] = useState("");
  const [wishInput, setWishInput] = useState("");
  const [justLitMsg, setJustLitMsg] = useState("");

  // Shared subtle horizontal breeze driven by pointer movement (on-demand RAF decay — zero idle CPU)
  const breezeRef = useRef(0);
  const breezeRafRef = useRef(0);
  const lastPointerXRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.litCandles)) setLitCandles(parsed.litCandles);
        if (Array.isArray(parsed.blessings)) setBlessings(parsed.blessings);
      }
    } catch {
      // Ignore invalid localStorage
    }
    return () => {
      if (breezeRafRef.current) cancelAnimationFrame(breezeRafRef.current);
    };
  }, []);

  const scheduleBreezeDecay = () => {
    if (breezeRafRef.current) return;
    const decay = () => {
      breezeRef.current *= 0.92;
      if (Math.abs(breezeRef.current) < 0.002) {
        breezeRef.current = 0;
        breezeRafRef.current = 0;
        return;
      }
      breezeRafRef.current = requestAnimationFrame(decay);
    };
    breezeRafRef.current = requestAnimationFrame(decay);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (lastPointerXRef.current !== null) {
      const dx = e.clientX - lastPointerXRef.current;
      const push = Math.max(-1.2, Math.min(1.2, dx * 0.035));
      breezeRef.current = Math.max(-1.4, Math.min(1.4, breezeRef.current * 0.7 + push));
      scheduleBreezeDecay();
    }
    lastPointerXRef.current = e.clientX;
  };

  const handleStagePointerLeave = () => {
    lastPointerXRef.current = null;
  };

  const persist = (nextLit: number[], nextBlessings: CandleBlessing[]) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ litCandles: nextLit, blessings: nextBlessings })
      );
    } catch {
      // Ignore storage errors
    }
  };

  const toggleCandle = (index: number) => {
    const exists = litCandles.includes(index);
    const nextLit = exists
      ? litCandles.filter((i) => i !== index)
      : [...litCandles, index];
    setLitCandles(nextLit);
    persist(nextLit, blessings);
  };

  const handleLightWithBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    const unlit = [0, 1, 2, 3, 4, 5, 6].find((i) => !litCandles.includes(i));
    const nextLit =
      unlit !== undefined ? [...litCandles, unlit] : [0, 1, 2, 3, 4, 5, 6];

    const newBlessing: CandleBlessing = {
      id: Date.now(),
      name: nameInput.trim() || "A Midnight Guest",
      wish:
        wishInput.trim() || "Wishing peace, joy, and light to all gathered.",
    };
    const nextBlessings = [newBlessing, ...blessings].slice(0, 6);

    setLitCandles(nextLit);
    setBlessings(nextBlessings);
    persist(nextLit, nextBlessings);
    setNameInput("");
    setWishInput("");
    setJustLitMsg("Your sanctuary candle is now aglow beneath the Bethlehem Star.");
  };

  const glowIntensity = Math.min(1, litCandles.length / 7);

  return (
    <section
      id="candlelight"
      className="scroll-mt-20 relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10"
      >
        <header className="mx-auto max-w-xl text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.3em] text-[#fce7b2]/90 drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)]">
            Candlelight Vigil
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.09em] text-white drop-shadow-[0_4px_18px_rgba(2,6,16,0.95)]">
            Light a Candle for Christmas Eve
          </h2>
          <SilverDivider />
          <p className="font-body text-base sm:text-lg italic text-[#eef7fb]/95 drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)]">
            Tap any sanctuary candle resting in the frosted Jerusalem stone
            ledge or offer a Christmas blessing beneath the midnight archway.
          </p>
        </header>

        {/* Real Single-Line Snow-Frosted Old Jerusalem Brick Ledge with Hanging Icicles + 7 Grounded Candles */}
        <div
          className="relative mx-auto mt-16 sm:mt-20 max-w-3xl"
          onPointerMove={handleStagePointerMove}
          onPointerLeave={handleStagePointerLeave}
        >
          {/* Localized Subtle Warm Candlelight Glow Strictly Behind the Candle Row (never yellows the heading) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 -top-8 h-36 rounded-full transition-opacity duration-700"
            style={{
              opacity: glowIntensity * 0.42,
              background:
                "radial-gradient(ellipse 65% 60% at 50% 65%, rgba(255, 198, 108, 0.24) 0%, rgba(224, 136, 46, 0.06) 52%, transparent 78%)",
              filter: "blur(22px)",
            }}
          />
          {/* 7 Real Studio Beeswax Pillar Candles Planted Directly Into the Snow Layer */}
          <div className="relative z-20 flex items-end justify-center gap-1 min-[400px]:gap-2 sm:gap-5 px-2 sm:px-6 -mb-2.5 sm:-mb-6">
            {CANDLE_SPECS.map((spec, idx) => {
              const isLit = litCandles.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleCandle(idx)}
                  title={isLit ? "Tap to extinguish candle" : "Tap to light candle"}
                  aria-label={
                    isLit
                      ? `Extinguish sanctuary candle ${idx + 1}`
                      : `Light sanctuary candle ${idx + 1}`
                  }
                  className={`group relative flex cursor-pointer items-end justify-center focus:outline-none aspect-[309/520] ${spec.heightClass}`}
                >
                  {/* Soft Snow-Depression Contact Shadow Directly Under Wax Base */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-0.5 left-1/2 h-2 w-[96%] -translate-x-1/2 rounded-full bg-[#040c1a]/80 blur-[3px]"
                  />

                  {/* Flickering Warm Amber Light Pool Cast Onto Snow & Bricks Below */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-2 left-1/2 h-4 w-[155%] -translate-x-1/2 rounded-full transition-opacity duration-700 ${
                      isLit ? "animate-flame-halo opacity-85" : "opacity-0"
                    }`}
                    style={{
                      animationDuration: spec.dur,
                      animationDelay: spec.delay,
                      background:
                        "radial-gradient(ellipse at center, rgba(255, 206, 114, 0.72) 0%, rgba(242, 148, 48, 0.24) 48%, transparent 78%)",
                      filter: "blur(4px)",
                    }}
                  />

                  {/* Photorealistic Wax Pillar Body + Real Charred Wick (Clean Unlit Studio Photo) */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/candle-wax-only.png"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className={`relative z-10 block h-full w-full object-contain transition-all duration-700 ${
                      isLit
                        ? "brightness-[1.04] saturate-[1.08] contrast-[1.03]"
                        : "brightness-[0.58] saturate-[0.72] contrast-[1.04] group-hover:brightness-[0.74]"
                    }`}
                  />

                  {/* Real Beeswax Subsurface Scattering Glow (Warm Honey Translucency Through Top Wax) */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-[4%] top-[4%] z-20 h-[44%] rounded-t-[45%] rounded-b-full mix-blend-screen transition-opacity duration-700 ${
                      isLit ? "animate-wax-glow opacity-100" : "opacity-0"
                    }`}
                    style={{
                      animationDuration: spec.dur,
                      animationDelay: spec.delay,
                      background:
                        "radial-gradient(ellipse 75% 68% at 50% 18%, rgba(255, 214, 120, 0.62) 0%, rgba(255, 148, 44, 0.28) 48%, rgba(235, 108, 22, 0.06) 76%, transparent 100%)",
                      filter: "blur(3px)",
                    }}
                  />

                  {/* Real-Time Physics-Based Photorealistic Canvas Flame + Blow-out Smoke (Anchored Exactly on Wick Tip) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[7.8%] left-1/2 z-30 -translate-x-1/2 -translate-y-[82%] scale-[0.6] min-[400px]:scale-[0.74] sm:scale-100 origin-[50%_82%]"
                  >
                    <RealisticCandleFlame
                      isLit={isLit}
                      seed={idx + 1}
                      breezeRef={breezeRef}
                      flameScale={spec.flameScale}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Real Photorealistic Single-Course Old Jerusalem Weathered Stone Bricks with Snow & Icicles */}
          <div className="relative z-10 mx-auto w-full select-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/jerusalem-brick-ledge.png"
              alt="Snow-covered ancient Old Jerusalem limestone brick ledge with icicles"
              loading="lazy"
              decoding="async"
              className="block w-full h-auto drop-shadow-[0_14px_26px_rgba(2,6,16,0.88)]"
              style={{
                // Softly feather the left and right outer brick ends so it integrates organically into the archway space
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              }}
            />
          </div>
        </div>

        <p className="mt-2 text-center font-display text-[11px] uppercase tracking-[0.26em] text-[#fce7b2] drop-shadow-[0_2px_10px_rgba(2,6,16,0.95)]">
          {litCandles.length} of 7 Sanctuary Candles Glowing
        </p>

        {/* Airy Low-Opacity Frosted Glass Prayer & Blessings Panels */}
        <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
          <form
            onSubmit={handleLightWithBlessing}
            className="space-y-3.5 rounded-xl border border-[#c6d7e6]/20 bg-[#050e1f]/42 p-6 shadow-[0_12px_36px_rgba(2,6,16,0.45),inset_0_1px_0_rgba(238,247,251,0.12)] backdrop-blur-md"
          >
            <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#fce7b2]/90">
              Offer a Christmas Blessing
            </p>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Your Name"
              maxLength={40}
              className="w-full border-b border-[#c6d7e6]/30 bg-transparent py-2 font-body text-base text-white placeholder-[#c6d7e6]/65 focus:border-[#fce7b2] focus:outline-none"
            />
            <input
              type="text"
              value={wishInput}
              onChange={(e) => setWishInput(e.target.value)}
              placeholder="Write a brief prayer or blessing..."
              maxLength={95}
              className="w-full border-b border-[#c6d7e6]/30 bg-transparent py-2 font-body text-base text-white placeholder-[#c6d7e6]/65 focus:border-[#fce7b2] focus:outline-none"
            />
            <div className="pt-2">
              <button
                type="submit"
                className="cursor-pointer rounded-full border border-[#fce7b2]/60 bg-[#0c2142]/65 px-6 py-2 font-display text-[10px] uppercase tracking-[0.22em] text-[#fce7b2] backdrop-blur-md transition hover:border-[#fce7b2] hover:bg-[#183868]/80"
              >
                Kindle Flame
              </button>
            </div>
            {justLitMsg && (
              <p className="font-body text-sm italic text-[#fce7b2]">
                {justLitMsg}
              </p>
            )}
          </form>

          <div className="space-y-4 rounded-xl border border-[#c6d7e6]/20 bg-[#050e1f]/42 p-6 shadow-[0_12px_36px_rgba(2,6,16,0.45),inset_0_1px_0_rgba(238,247,251,0.12)] backdrop-blur-md">
            <p className="font-display text-[10px] uppercase tracking-[0.26em] text-[#fce7b2]/90">
              Recent Sanctuary Prayers
            </p>
            {blessings.slice(0, 3).map((b) => (
              <div
                key={b.id}
                className="border-b border-[#c6d7e6]/15 pb-3 last:border-b-0 last:pb-0"
              >
                <p className="font-body text-base italic leading-relaxed text-white">
                  &ldquo;{b.wish}&rdquo;
                </p>
                <p className="mt-0.5 font-display text-[10px] uppercase tracking-[0.2em] text-[#c6d7e6]">
                  &mdash; {b.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
