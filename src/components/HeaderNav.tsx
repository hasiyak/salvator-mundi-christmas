"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Menu, RotateCcw, Snowflake, Sparkles, X } from "lucide-react";
import type { SnowMode } from "./CrystalSnowfall";

interface HeaderNavProps {
  snowMode: SnowMode;
  onCycleSnow: () => void;
  onReplaySleigh: () => void;
}

const NAV_ITEMS = [
  {
    id: "invitation",
    href: "#invitation",
    numeral: "I",
    label: "Invitation",
    sub: "Royal Christmas Proclamation",
  },
  {
    id: "programme",
    href: "#programme",
    numeral: "II",
    label: "Order of Service",
    sub: "Sacred Readings & Carols",
  },
  {
    id: "candlelight",
    href: "#candlelight",
    numeral: "III",
    label: "Candlelight",
    sub: "Sanctuary Vigil & Prayers",
  },
  {
    id: "countdown",
    href: "#countdown",
    numeral: "IV",
    label: "Gathering",
    sub: "Mon 21 Dec · 6:00 PM",
  },
] as const;

export default function HeaderNav({
  snowMode,
  onCycleSnow,
  onReplaySleigh,
}: HeaderNavProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const scrollCheckTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track active section cleanly as the user scrolls
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const headerH = headerRef.current?.offsetHeight ?? 60;
      const probeY = headerH + window.innerHeight * 0.28;

      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > headerH) {
          current = item.id;
        }
      }
      if (current) {
        setActiveId((prev) => (prev === current ? prev : current));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (scrollCheckTimerRef.current) {
        clearTimeout(scrollCheckTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      e.preventDefault();
      setMobileOpen(false);

      if (scrollCheckTimerRef.current) {
        clearTimeout(scrollCheckTimerRef.current);
      }

      // Notify sections with dynamic scroll accordions (OrderOfService) not to shift layout mid-navigation
      window.dispatchEvent(
        new CustomEvent("nav-scroll-lock", {
          detail: { until: Date.now() + 950 },
        })
      );

      if (targetId === "top") {
        setActiveId("");
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "#top");
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const headerH = headerRef.current?.offsetHeight ?? 60;
      const computeTargetTop = () =>
        Math.max(
          0,
          targetEl.getBoundingClientRect().top + window.scrollY - headerH - 8
        );

      setActiveId(targetId);
      window.scrollTo({ top: computeTargetTop(), behavior: "smooth" });
      window.history.replaceState(null, "", `#${targetId}`);

      // Gentle settle check in case above-fold height shifted slightly during scroll
      scrollCheckTimerRef.current = setTimeout(() => {
        const expected = computeTargetTop();
        if (Math.abs(window.scrollY - expected) > 28) {
          window.scrollTo({ top: expected, behavior: "smooth" });
        }
      }, 650);
    },
    []
  );

  const snowShortLabel =
    snowMode === "gentle"
      ? "Gentle"
      : snowMode === "blizzard"
        ? "Storm"
        : "Off";

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#c6d7e6]/12 bg-[#040a17]/78 shadow-[0_8px_32px_rgba(2,6,16,0.42)] backdrop-blur-xl"
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex min-h-[64px] sm:min-h-[76px] max-w-6xl items-center justify-between gap-2 sm:gap-4 px-3.5 py-3 sm:px-8 sm:py-3.5"
      >
        {/* Brand Crest Matching Hero Salvator Mundi Ornate Calligraphic Lettering + Silver Shimmer on Hover */}
        <a
          href="#top"
          onClick={(e) => handleNavigate(e, "top")}
          className="font-morris-roman-alt nav-brand-silver shrink-0 text-[1.45rem] min-[400px]:text-[1.7rem] sm:text-[2.1rem] leading-none font-normal tracking-[0.04em] drop-shadow-[0_2px_12px_rgba(3,8,18,0.85)]"
        >
          Salvator Mundi
        </a>

        {/* Clean Centered Desktop Section Links */}
        <ul className="hidden items-center gap-8 lg:gap-11 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavigate(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-block py-1.5 font-display text-[11px] sm:text-[11.5px] font-medium uppercase tracking-[0.22em] transition-colors duration-200 ${
                    isActive
                      ? "text-[#fff8e3] drop-shadow-[0_0_12px_rgba(252,231,178,0.45)]"
                      : "text-[#c6d7e6]/80 hover:text-[#eef7fb]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 -bottom-1 h-[1.5px] bg-gradient-to-r from-transparent via-[#fce7b2] to-transparent transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        {/* Clean Minimal Ghost Controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onCycleSnow}
            className="inline-flex h-8 sm:h-9 cursor-pointer items-center gap-1.5 sm:gap-2 rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/45 px-2.5 sm:px-4 font-display text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#dceaf6]/90 backdrop-blur-md transition-all duration-200 hover:border-[#fce7b2]/55 hover:bg-[#0e2244]/65 hover:text-white"
          >
            <Snowflake
              className={`h-3.5 w-3.5 shrink-0 text-[#dceaf6] ${
                snowMode !== "off" ? "animate-spin" : "opacity-40"
              }`}
              style={{
                animationDuration: snowMode === "blizzard" ? "2.4s" : "10s",
              }}
            />
            <span>
              <span className="hidden min-[400px]:inline">Snow: </span>
              {snowShortLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onReplaySleigh}
            title="Replay Christmas Intro"
            aria-label="Replay Christmas Intro"
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/45 text-[#c6d7e6]/90 backdrop-blur-md transition-all duration-200 hover:border-[#fce7b2]/55 hover:bg-[#0e2244]/65 hover:text-[#fff8e3]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 cursor-pointer items-center justify-center rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/45 text-[#c6d7e6] backdrop-blur-md transition-all duration-200 hover:border-[#fce7b2]/55 hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Bespoke Royal Frosted Glass Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Tap-outside translucent midnight scrim */}
            <motion.div
              key="mobile-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-x-0 top-[65px] bottom-0 z-30 bg-[#020612]/65 backdrop-blur-sm md:hidden"
            />

            <motion.div
              key="mobile-drawer"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-40 mx-3 mt-2 mb-3 overflow-hidden rounded-2xl border border-[#dceaf6]/22 bg-gradient-to-b from-[#0c1f3f]/96 via-[#07142b]/98 to-[#040b18]/98 p-4 shadow-[0_24px_64px_rgba(2,6,16,0.92),inset_0_1px_0_rgba(255,248,224,0.14)] backdrop-blur-2xl md:hidden"
            >
              {/* Subtle top champagne-gold celestial aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 90% at 50% 0%, rgba(252, 231, 178, 0.12) 0%, transparent 75%)",
                }}
              />

              {/* Centered Editorial Drawer Eyebrow */}
              <div className="relative mb-3 flex items-center justify-center gap-2.5">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#fce7b2]/35" />
                <span className="inline-flex items-center gap-1.5 font-display text-[9px] uppercase tracking-[0.28em] text-[#fce7b2]/90">
                  <Sparkles className="h-2.5 w-2.5" />
                  Sanctuary Guide
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#fce7b2]/35" />
              </div>

              <ul className="relative flex flex-col gap-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045, duration: 0.24 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavigate(e, item.id)}
                        className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-200 ${
                          isActive
                            ? "border-[#fce7b2]/50 bg-gradient-to-r from-[#183868]/85 via-[#10284e]/85 to-[#0a1c3a]/75 shadow-[0_6px_20px_rgba(2,8,20,0.6),inset_0_1px_0_rgba(252,231,178,0.2)]"
                            : "border-[#c6d7e6]/12 bg-[#081730]/55 hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/70"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-display text-[10px] tracking-[0.06em] transition ${
                              isActive
                                ? "border-[#fce7b2]/70 bg-[#fce7b2]/15 text-[#fce7b2]"
                                : "border-[#c6d7e6]/25 bg-[#061226]/80 text-[#9eb5cc] group-hover:border-[#dceaf6]/50 group-hover:text-[#eef7fb]"
                            }`}
                          >
                            {item.numeral}
                          </span>
                          <div className="text-left">
                            <span
                              className={`block font-display text-[11px] font-medium uppercase tracking-[0.2em] ${
                                isActive
                                  ? "text-[#fff8e3]"
                                  : "text-[#dceaf6] group-hover:text-white"
                              }`}
                            >
                              {item.label}
                            </span>
                            <span className="block font-body text-[11.5px] italic text-[#9eb5cc]/85">
                              {item.sub}
                            </span>
                          </div>
                        </div>

                        <ChevronRight
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 ${
                            isActive
                              ? "text-[#fce7b2]"
                              : "text-[#8ea4b8]/70 group-hover:text-[#dceaf6]"
                          }`}
                        />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Clean Utility Action Row Inside Mobile Menu */}
              <div className="relative mt-3.5 grid grid-cols-2 gap-2 border-t border-[#c6d7e6]/14 pt-3">
                <button
                  type="button"
                  onClick={onCycleSnow}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/80 px-3 py-2 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition hover:border-[#fce7b2]/55 hover:text-white"
                >
                  <Snowflake className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Snow: {snowShortLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplaySleigh();
                  }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/80 px-3 py-2 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition hover:border-[#fce7b2]/55 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Replay Intro</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
