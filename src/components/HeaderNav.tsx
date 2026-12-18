"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Menu,
  Music,
  RotateCcw,
  Snowflake,
  Sparkles,
  X,
} from "lucide-react";
import type { SnowMode } from "./CrystalSnowfall";

interface HeaderNavProps {
  snowMode: SnowMode;
  onCycleSnow: () => void;
  onReplaySleigh: () => void;
}

const NAV_ITEMS = [
  {
    id: "countdown",
    href: "#countdown",
    numeral: "I",
    label: "Countdown",
    sub: "Mon 21 Dec · 6:30 PM",
  },
  {
    id: "invitation",
    href: "#invitation",
    numeral: "II",
    label: "Invitation",
    sub: "Dharmaloka Hall · UOK",
  },
  {
    id: "programme",
    href: "#programme",
    numeral: "III",
    label: "Order of Service",
    sub: "Sacred Readings & Carols",
  },
  {
    id: "candlelight",
    href: "#candlelight",
    numeral: "IV",
    label: "Candlelight",
    sub: "Sanctuary Vigil & Prayers",
  },
] as const;

export default function HeaderNav({
  snowMode,
  onCycleSnow,
  onReplaySleigh,
}: HeaderNavProps) {
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const scrollCheckTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Track active section cleanly as the user scrolls
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const navH = navRef.current?.offsetHeight ?? 64;
      const probeY = navH + window.innerHeight * 0.28;

      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }

      let current = "";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > navH) {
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

  // Close mobile menu cleanly on Escape or when resizing to desktop
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (scrollCheckTimerRef.current) {
        clearTimeout(scrollCheckTimerRef.current);
      }
    };
  }, []);

  const scrollToTarget = useCallback((targetId: string) => {
    if (scrollCheckTimerRef.current) {
      clearTimeout(scrollCheckTimerRef.current);
    }

    // Notify OrderOfService not to shift scroll height mid-navigation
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

    const navH = navRef.current?.offsetHeight ?? 64;
    const computeTargetTop = () =>
      Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY - navH - 8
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
  }, []);

  const handleNavigate = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
      e.preventDefault();
      if (mobileOpen) {
        setMobileOpen(false);
        requestAnimationFrame(() => scrollToTarget(targetId));
      } else {
        scrollToTarget(targetId);
      }
    },
    [mobileOpen, scrollToTarget]
  );

  const snowShortLabel =
    snowMode === "gentle"
      ? "Gentle"
      : snowMode === "blizzard"
        ? "Storm"
        : "Off";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#c6d7e6]/12 bg-[#040a17]/82 shadow-[0_8px_32px_rgba(2,6,16,0.45)] backdrop-blur-xl">
        <nav
          ref={navRef}
          aria-label="Primary Navigation"
          className="mx-auto flex min-h-[60px] sm:min-h-[68px] max-w-6xl items-center justify-between gap-2 sm:gap-3 px-4 py-2.5 sm:px-6 lg:px-8"
        >
          {/* Brand Crest Matching Hero Salvator Mundi Ornate Calligraphic Lettering + Silver Shimmer on Hover */}
          <a
            href="#top"
            onClick={(e) => handleNavigate(e, "top")}
            className="font-morris-roman-alt nav-brand-silver shrink-0 whitespace-nowrap text-[1.45rem] min-[400px]:text-[1.65rem] sm:text-[1.85rem] lg:text-[2rem] leading-none font-normal tracking-[0.04em] drop-shadow-[0_2px_12px_rgba(3,8,18,0.85)]"
          >
            Salvator Mundi
          </a>

          {/* Clean Single-Line Centered Desktop Section Links (Zero Wrapping!) */}
          <ul className="hidden items-center gap-4 lg:gap-7 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href} className="shrink-0">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavigate(e, item.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-block whitespace-nowrap py-1 font-display text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.15em] lg:tracking-[0.2em] transition-colors duration-200 ${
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
            <li className="shrink-0">
              <Link
                href="/orchestra"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#fce7b2]/35 bg-[#0c2142]/65 px-2.5 py-1 lg:px-3 font-display text-[9.5px] lg:text-[10px] font-medium uppercase tracking-[0.15em] lg:tracking-[0.18em] text-[#fce7b2] transition hover:border-[#fce7b2]/80 hover:bg-[#14305e] hover:text-[#fff8e3]"
              >
                <Music className="h-3 w-3 shrink-0" />
                <span>Orchestra</span>
              </Link>
            </li>
          </ul>

          {/* Compact Minimal Ghost Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onCycleSnow}
              className="inline-flex h-7 sm:h-7.5 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/50 px-2.5 sm:px-3 font-display text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#dceaf6]/90 backdrop-blur-md transition-all duration-200 hover:border-[#fce7b2]/55 hover:bg-[#0e2244]/65 hover:text-white"
            >
              <Snowflake
                className={`h-3 w-3 shrink-0 text-[#dceaf6] ${
                  snowMode !== "off" ? "animate-spin" : "opacity-40"
                }`}
                style={{
                  animationDuration: snowMode === "blizzard" ? "2.4s" : "10s",
                }}
              />
              <span>
                <span className="hidden lg:inline">Snow: </span>
                {snowShortLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={onReplaySleigh}
              title="Replay Christmas Intro"
              aria-label="Replay Christmas Intro"
              className="hidden sm:inline-flex h-7 w-7 sm:h-7.5 sm:w-7.5 cursor-pointer items-center justify-center rounded-full border border-[#c6d7e6]/22 bg-[#08152b]/50 text-[#c6d7e6]/90 backdrop-blur-md transition-all duration-200 hover:border-[#fce7b2]/55 hover:bg-[#0e2244]/65 hover:text-[#fff8e3]"
            >
              <RotateCcw className="h-3 w-3" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 md:hidden ${
                mobileOpen
                  ? "border-[#fce7b2]/70 bg-[#142c54]/90 text-[#fff8e3]"
                  : "border-[#c6d7e6]/28 bg-[#08152b]/65 text-[#dceaf6] hover:border-[#fce7b2]/55 hover:text-white"
              }`}
            >
              {mobileOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Backdrop & Floating Royal Drawer (Rendered Outside <header> for Exact Scroll & Tap Handling!) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#020612]/70 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="mobile-nav-drawer"
              key="mobile-drawer"
              role="dialog"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[74px] sm:top-[84px] z-50 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-2xl border border-[#dceaf6]/24 bg-gradient-to-b from-[#0c1f3f]/98 via-[#07142b]/98 to-[#040b18]/99 p-4 shadow-[0_24px_64px_rgba(2,6,16,0.95),inset_0_1px_0_rgba(255,248,224,0.14)] backdrop-blur-2xl md:hidden"
            >
              {/* Subtle top champagne-gold celestial aura */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-2xl"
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
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04, duration: 0.22 }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavigate(e, item.id)}
                        className={`group flex items-center justify-between rounded-xl border px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] ${
                          isActive
                            ? "border-[#fce7b2]/55 bg-gradient-to-r from-[#183868]/90 via-[#10284e]/90 to-[#0a1c3a]/80 shadow-[0_6px_20px_rgba(2,8,20,0.6),inset_0_1px_0_rgba(252,231,178,0.2)]"
                            : "border-[#c6d7e6]/14 bg-[#081730]/65 hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/75"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-display text-[10px] tracking-[0.06em] transition ${
                              isActive
                                ? "border-[#fce7b2]/75 bg-[#fce7b2]/15 text-[#fce7b2]"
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
                {/* Dedicated Orchestra Page Link Inside Mobile Drawer */}
                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: NAV_ITEMS.length * 0.04, duration: 0.22 }}
                >
                  <Link
                    href="/orchestra"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-[#fce7b2]/35 bg-gradient-to-r from-[#16315c]/80 via-[#0d2244]/85 to-[#081730]/80 px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] hover:border-[#fce7b2]/70"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#fce7b2]/65 bg-[#fce7b2]/15 text-[#fce7b2]">
                        <Music className="h-3.5 w-3.5" />
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#fff8e3]">
                          Orchestra &amp; Choir
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#fce7b2]/80">
                          Ensemble Divisions &amp; Repertoire
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#fce7b2] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </motion.li>
              </ul>

              {/* Clean Utility Action Row Inside Mobile Menu */}
              <div className="relative mt-3.5 grid grid-cols-2 gap-2 border-t border-[#c6d7e6]/14 pt-3">
                <button
                  type="button"
                  onClick={onCycleSnow}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/85 px-3 py-2.5 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition active:scale-[0.98] hover:border-[#fce7b2]/55 hover:text-white"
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
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/85 px-3 py-2.5 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition active:scale-[0.98] hover:border-[#fce7b2]/55 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Replay Intro</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
