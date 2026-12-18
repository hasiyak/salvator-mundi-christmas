"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  Menu,
  Mic2,
  Music,
  Snowflake,
  Sparkles,
  X,
} from "lucide-react";
import {
  CHOIR_DIVISIONS,
  ORCHESTRA_INFO,
  ORCHESTRA_INSTRUMENTS,
  ORCHESTRA_MUSICIANS,
} from "@/data/orchestraData";
import JerusalemBackdrop from "@/components/JerusalemBackdrop";
import CrystalSnowfall, { type SnowMode } from "@/components/CrystalSnowfall";
import ChristmasCursor from "@/components/ChristmasCursor";
import SilverDivider from "@/components/SilverDivider";
import FooterSnowSilhouette from "@/components/FooterSnowSilhouette";

export default function OrchestraPage() {
  const [snowMode, setSnowMode] = useState<SnowMode>("gentle");
  const [selectedVoice, setSelectedVoice] = useState<string>("all");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCycleSnow = () => {
    setSnowMode((prev) =>
      prev === "gentle" ? "blizzard" : prev === "blizzard" ? "off" : "gentle"
    );
  };

  const snowShortLabel =
    snowMode === "gentle"
      ? "Gentle"
      : snowMode === "blizzard"
        ? "Storm"
        : "Off";

  // Close mobile menu cleanly on Escape or desktop resize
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

  const visibleDivisions =
    selectedVoice === "all"
      ? CHOIR_DIVISIONS
      : CHOIR_DIVISIONS.filter((d) => d.id === selectedVoice);

  const totalVoices = CHOIR_DIVISIONS.reduce(
    (sum, d) => sum + d.members.length,
    0
  );

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({ top, behavior: "smooth" });
  }, []);

  const handleScrollToChoir = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection("choir");
  };

  const handleDrawerJump = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    requestAnimationFrame(() => scrollToSection(sectionId));
  };

  return (
    <div className="relative min-h-dvh">
      <ChristmasCursor />
      <JerusalemBackdrop />
      <CrystalSnowfall mode={snowMode} />

      {/* Sticky Compact Frosted Header Bar — Exact Same Structure & Menu as Home Page */}
      <header className="sticky top-0 z-50 border-b border-[#c6d7e6]/12 bg-[#040a17]/82 shadow-[0_8px_32px_rgba(2,6,16,0.45)] backdrop-blur-xl">
        <nav
          aria-label="Choir and Orchestra Page Navigation"
          className="mx-auto flex min-h-[60px] sm:min-h-[68px] max-w-6xl items-center justify-between gap-2 sm:gap-3 px-4 py-2.5 sm:px-6 lg:px-8"
        >
          {/* Single Brand Crest on Left (Identical to Home HeaderNav) */}
          <Link
            href="/"
            className="font-morris-roman-alt nav-brand-silver shrink-0 whitespace-nowrap text-[1.45rem] min-[400px]:text-[1.65rem] sm:text-[1.85rem] lg:text-[2rem] leading-none font-normal tracking-[0.04em] drop-shadow-[0_2px_12px_rgba(3,8,18,0.85)]"
          >
            Salvator Mundi
          </Link>

          {/* Clean Single-Line Centered Desktop Navigation Matching Home Page */}
          <ul className="hidden items-center gap-3.5 lg:gap-6 md:flex">
            <li className="shrink-0">
              <Link
                href="/"
                className="inline-flex items-center gap-1 whitespace-nowrap py-1 font-display text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#c6d7e6]/85 transition-colors duration-200 hover:text-[#eef7fb]"
              >
                <ArrowLeft className="h-3 w-3 text-[#fce7b2]" />
                <span>Back</span>
              </Link>
            </li>
            <li className="shrink-0">
              <Link
                href="/#invitation"
                className="relative inline-block whitespace-nowrap py-1 font-display text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#c6d7e6]/80 transition-colors duration-200 hover:text-[#eef7fb]"
              >
                Invitation
              </Link>
            </li>
            <li className="shrink-0">
              <Link
                href="/#programme"
                className="relative inline-block whitespace-nowrap py-1 font-display text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#c6d7e6]/80 transition-colors duration-200 hover:text-[#eef7fb]"
              >
                Order of Service
              </Link>
            </li>
            <li className="shrink-0">
              <Link
                href="/#candlelight"
                className="relative inline-block whitespace-nowrap py-1 font-display text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.14em] lg:tracking-[0.18em] text-[#c6d7e6]/80 transition-colors duration-200 hover:text-[#eef7fb]"
              >
                Candlelight
              </Link>
            </li>
            <li className="shrink-0">
              <a
                href="#choir"
                onClick={handleScrollToChoir}
                aria-current="page"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#fce7b2]/75 bg-[#14305e]/85 px-2.5 py-1 lg:px-3 font-display text-[9.5px] lg:text-[10px] font-medium uppercase tracking-[0.15em] lg:tracking-[0.18em] text-[#fff8e3] shadow-[0_0_16px_rgba(252,231,178,0.22)] transition hover:border-[#fce7b2]"
              >
                <Music className="h-3 w-3 shrink-0 text-[#fce7b2]" />
                <span>Orchestra</span>
              </a>
            </li>
          </ul>

          {/* Right Utility Controls: Snow Pill + Mobile Menu Drawer Button */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handleCycleSnow}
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
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="orchestra-mobile-nav-drawer"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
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

      {/* Mobile Navigation Backdrop & Floating Royal Drawer (Identical Menu to Home Page) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="orchestra-mobile-scrim"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-[#020612]/70 backdrop-blur-sm md:hidden"
            />

            <motion.div
              id="orchestra-mobile-nav-drawer"
              key="orchestra-mobile-drawer"
              role="dialog"
              aria-label="Orchestra Mobile Navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-3 top-[74px] sm:top-[84px] z-50 max-h-[calc(100dvh-96px)] overflow-y-auto rounded-2xl border border-[#dceaf6]/24 bg-gradient-to-b from-[#0c1f3f]/98 via-[#07142b]/98 to-[#040b18]/99 p-4 shadow-[0_24px_64px_rgba(2,6,16,0.95),inset_0_1px_0_rgba(255,248,224,0.14)] backdrop-blur-2xl md:hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-20 rounded-t-2xl"
                style={{
                  background:
                    "radial-gradient(ellipse 75% 90% at 50% 0%, rgba(252, 231, 178, 0.12) 0%, transparent 75%)",
                }}
              />

              <div className="relative mb-3 flex items-center justify-center gap-2.5">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#fce7b2]/35" />
                <span className="inline-flex items-center gap-1.5 font-display text-[9px] uppercase tracking-[0.28em] text-[#fce7b2]/90">
                  <Sparkles className="h-2.5 w-2.5" />
                  Sanctuary Guide
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#fce7b2]/35" />
              </div>

              <ul className="relative flex flex-col gap-2">
                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0, duration: 0.22 }}
                >
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-[#c6d7e6]/14 bg-[#081730]/65 px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/75"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6d7e6]/25 bg-[#061226]/80 text-[#fce7b2] group-hover:border-[#fce7b2]/60">
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#dceaf6] group-hover:text-white">
                          Back
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#9eb5cc]/85">
                          Salvator Mundi Home
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8ea4b8]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#dceaf6]" />
                  </Link>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04, duration: 0.22 }}
                >
                  <Link
                    href="/#invitation"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-[#c6d7e6]/14 bg-[#081730]/65 px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/75"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6d7e6]/25 bg-[#061226]/80 font-display text-[10px] text-[#9eb5cc] group-hover:border-[#dceaf6]/50 group-hover:text-[#eef7fb]">
                        I
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#dceaf6] group-hover:text-white">
                          Invitation
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#9eb5cc]/85">
                          Dharmaloka Hall · UOK
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8ea4b8]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#dceaf6]" />
                  </Link>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08, duration: 0.22 }}
                >
                  <Link
                    href="/#programme"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-[#c6d7e6]/14 bg-[#081730]/65 px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/75"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6d7e6]/25 bg-[#061226]/80 font-display text-[10px] text-[#9eb5cc] group-hover:border-[#dceaf6]/50 group-hover:text-[#eef7fb]">
                        II
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#dceaf6] group-hover:text-white">
                          Order of Service
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#9eb5cc]/85">
                          Sacred Readings &amp; Carols
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8ea4b8]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#dceaf6]" />
                  </Link>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12, duration: 0.22 }}
                >
                  <Link
                    href="/#candlelight"
                    onClick={() => setMobileOpen(false)}
                    className="group flex items-center justify-between rounded-xl border border-[#c6d7e6]/14 bg-[#081730]/65 px-3.5 py-2.5 transition-all duration-200 active:scale-[0.99] hover:border-[#dceaf6]/35 hover:bg-[#0f264b]/75"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#c6d7e6]/25 bg-[#061226]/80 font-display text-[10px] text-[#9eb5cc] group-hover:border-[#dceaf6]/50 group-hover:text-[#eef7fb]">
                        III
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#dceaf6] group-hover:text-white">
                          Candlelight
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#9eb5cc]/85">
                          Sanctuary Vigil &amp; Prayers
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#8ea4b8]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#dceaf6]" />
                  </Link>
                </motion.li>

                <motion.li
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.16, duration: 0.22 }}
                >
                  <a
                    href="#choir"
                    onClick={(e) => handleDrawerJump(e, "choir")}
                    className="group flex items-center justify-between rounded-xl border border-[#fce7b2]/55 bg-gradient-to-r from-[#183868]/90 via-[#10284e]/90 to-[#0a1c3a]/80 px-3.5 py-2.5 shadow-[0_6px_20px_rgba(2,8,20,0.6),inset_0_1px_0_rgba(252,231,178,0.2)] transition-all duration-200 active:scale-[0.99]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#fce7b2]/75 bg-[#fce7b2]/15 text-[#fce7b2]">
                        <Music className="h-3.5 w-3.5" />
                      </span>
                      <div className="text-left">
                        <span className="block font-display text-[11px] font-medium uppercase tracking-[0.2em] text-[#fff8e3]">
                          Orchestra &amp; Choir
                        </span>
                        <span className="block font-body text-[11.5px] italic text-[#fce7b2]/85">
                          Soprano, Alto, Tenor, Bass &amp; Band
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-[#fce7b2] transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                </motion.li>
              </ul>

              <div className="relative mt-3.5 grid grid-cols-2 gap-2 border-t border-[#c6d7e6]/14 pt-3">
                <a
                  href="#orchestra"
                  onClick={(e) => handleDrawerJump(e, "orchestra")}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/85 px-3 py-2.5 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition active:scale-[0.98] hover:border-[#fce7b2]/55 hover:text-white"
                >
                  <Music className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>The Orchestra</span>
                </a>
                <button
                  type="button"
                  onClick={handleCycleSnow}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c6d7e6]/22 bg-[#07152c]/85 px-3 py-2.5 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#dceaf6] transition active:scale-[0.98] hover:border-[#fce7b2]/55 hover:text-white"
                >
                  <Snowflake className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Snow: {snowShortLabel}</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="relative z-20">
        {/* Full-Screen First-View Hero (Cleanly Frames Only the Title — Zero Peeking Choir Heading!) */}
        <section className="mx-auto flex min-h-[calc(100dvh-60px)] sm:min-h-[calc(100dvh-68px)] max-w-5xl flex-col items-center justify-center px-4 py-10 sm:px-6 sm:py-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-4 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#fce7b2]/55 bg-[#10274d]/80 text-[#fce7b2] shadow-[0_0_28px_rgba(252,231,178,0.28)]">
              <Music className="h-5 w-5" />
            </div>

            <p className="inline-flex items-center gap-2 font-display text-[9.5px] sm:text-[11px] uppercase tracking-[0.24em] sm:tracking-[0.3em] text-[#fce7b2]">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>{ORCHESTRA_INFO.eyebrow}</span>
              <Sparkles className="h-3 w-3 shrink-0" />
            </p>

            <h1 className="mt-3 font-display text-[1.45rem] min-[400px]:text-2xl sm:text-4xl md:text-5xl font-medium uppercase leading-tight tracking-[0.08em] sm:tracking-[0.1em] text-silver-gradient drop-shadow-[0_4px_20px_rgba(2,8,20,0.95)]">
              {ORCHESTRA_INFO.title}
            </h1>

            <SilverDivider className="my-4 sm:my-5" />

            <p className="max-w-2xl font-body text-[15px] sm:text-xl italic leading-relaxed text-[#e6f1fa]/92">
              {ORCHESTRA_INFO.subtitle}
            </p>

            <p className="mt-5 max-w-full rounded-2xl sm:rounded-full border border-[#fce7b2]/30 bg-[#07152c]/70 px-4 py-1.5 font-display text-[8.5px] sm:text-[10px] uppercase leading-relaxed tracking-[0.14em] sm:tracking-[0.18em] text-[#fce7b2]/95 backdrop-blur-md">
              {ORCHESTRA_INFO.venueLine}
            </p>
          </motion.div>

          {/* Graceful Scroll Cue Revealing The Choir & Orchestra Below */}
          <a
            href="#choir"
            onClick={handleScrollToChoir}
            aria-label="Scroll down to Choir and Orchestra"
            className="mt-10 sm:mt-14 inline-flex flex-col items-center gap-1 font-display text-[9px] uppercase tracking-[0.26em] text-[#c6d7e6]/80 transition hover:text-[#eef7fb]"
          >
            <span>Explore Choir &amp; Orchestra</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-[#dceaf6]" />
          </a>
        </section>

        {/* SECTION 1 (FIRST): THE CHOIR — LUXURY CONCERT-PROGRAMME LAYOUT */}
        <section id="choir" className="scroll-mt-20 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-7 text-center">
            <p className="inline-flex items-center gap-2 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#fce7b2]/90">
              <Mic2 className="h-3.5 w-3.5" />
              <span>Four-Part Sacred Polyphony</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl md:text-4xl font-medium uppercase tracking-[0.12em] text-white drop-shadow-[0_3px_14px_rgba(2,6,16,0.9)]">
              The Choir
            </h2>
            <SilverDivider className="my-4" />

            {/* Interactive Voice-Part Filter Strip */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSelectedVoice("all")}
                className={`cursor-pointer rounded-full border px-3 py-1.5 sm:px-3.5 font-display text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.18em] transition ${
                  selectedVoice === "all"
                    ? "border-[#fce7b2]/75 bg-gradient-to-b from-[#1d3e72] to-[#0d2244] text-[#fff8e3] shadow-[0_6px_18px_rgba(252,231,178,0.18)]"
                    : "border-[#c6d7e6]/22 bg-[#07152c]/65 text-[#c6d7e6] hover:border-[#dceaf6]/50 hover:text-white"
                }`}
              >
                All Voices ({totalVoices})
              </button>
              {CHOIR_DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => setSelectedVoice(div.id)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 sm:px-3.5 font-display text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.18em] transition ${
                    selectedVoice === div.id
                      ? "border-[#fce7b2]/75 bg-gradient-to-b from-[#1d3e72] to-[#0d2244] text-[#fff8e3] shadow-[0_6px_18px_rgba(252,231,178,0.18)]"
                      : "border-[#c6d7e6]/22 bg-[#07152c]/65 text-[#c6d7e6] hover:border-[#dceaf6]/50 hover:text-white"
                  }`}
                >
                  {div.voicePart} ({div.members.length})
                </button>
              ))}
            </div>
          </div>

          {/* Balanced 2-Column Concert-Programme Voice Plaques */}
          <motion.div
            layout
            className={`grid grid-cols-1 gap-4 sm:gap-6 ${
              selectedVoice === "all"
                ? "md:grid-cols-2"
                : "mx-auto max-w-2xl"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {visibleDivisions.map((div, idx) => {
                const isWideRoster = div.members.length >= 10;
                return (
                  <motion.article
                    layout
                    key={div.id}
                    initial={{ opacity: 0, y: 18, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ delay: idx * 0.05, duration: 0.45 }}
                    className="group relative overflow-hidden rounded-3xl border border-[#fce7b2]/30 bg-gradient-to-br from-[#102850]/88 via-[#081733]/92 to-[#040c1d]/96 p-5 sm:p-7 shadow-[0_22px_54px_rgba(2,6,16,0.85),inset_0_1px_0_rgba(255,248,224,0.14)] backdrop-blur-xl transition-colors duration-300 hover:border-[#fce7b2]/55"
                  >
                    <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 rounded-tl-[3px] border-t border-l border-[#fce7b2]/50" />
                    <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 rounded-tr-[3px] border-t border-r border-[#fce7b2]/50" />
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 rounded-bl-[3px] border-b border-l border-[#fce7b2]/50" />
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 rounded-br-[3px] border-b border-r border-[#fce7b2]/50" />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-28"
                      style={{
                        background:
                          "radial-gradient(ellipse 75% 90% at 50% 0%, rgba(252, 231, 178, 0.12) 0%, transparent 78%)",
                      }}
                    />

                    <div className="relative flex items-start justify-between gap-3">
                      <div>
                        <div className="inline-flex items-center gap-2">
                          <span className="font-display text-[10px] tracking-[0.26em] text-[#fce7b2]">
                            PART {div.numeral}
                          </span>
                          <span className="h-px w-6 bg-[#fce7b2]/45" />
                        </div>
                        <h3 className="mt-1 font-display text-xl sm:text-[1.7rem] font-medium uppercase tracking-[0.14em] text-silver-gradient">
                          {div.voicePart}
                        </h3>
                        <p className="font-body text-xs sm:text-sm italic text-[#b9cde0]">
                          {div.subtitle}
                        </p>
                      </div>

                      <span className="shrink-0 rounded-full border border-[#fce7b2]/35 bg-[#061328]/80 px-2.5 py-1 sm:px-3 font-display text-[8.5px] sm:text-[9px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#fce7b2]">
                        {div.members.length} Singers
                      </span>
                    </div>

                    <div
                      aria-hidden="true"
                      className="my-3.5 sm:my-4 h-px bg-gradient-to-r from-[#fce7b2]/45 via-[#dceaf6]/35 to-transparent"
                    />

                    <ul
                      className={`relative grid gap-x-3 sm:gap-x-4 gap-y-2 sm:gap-y-2.5 ${
                        isWideRoster
                          ? "grid-cols-2 sm:grid-cols-3"
                          : "grid-cols-2"
                      }`}
                    >
                      {div.members.map((member, mIdx) => (
                        <li
                          key={`${div.id}-${mIdx}-${member}`}
                          className="flex items-center gap-1.5 sm:gap-2 py-0.5 transition-transform duration-200 hover:translate-x-0.5"
                        >
                          <svg
                            viewBox="0 0 12 12"
                            aria-hidden="true"
                            className="h-2.5 w-2.5 shrink-0 text-[#fce7b2]/85"
                            fill="currentColor"
                          >
                            <path d="M6 0.5 L7.2 4.8 L11.5 6 L7.2 7.2 L6 11.5 L4.8 7.2 L0.5 6 L4.8 4.8 Z" />
                          </svg>
                          <span className="truncate font-body text-[15px] sm:text-[17px] font-medium tracking-[0.02em] text-[#eef7fb] transition-colors hover:text-[#fff8e3]">
                            {member}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* SECTION 2 (SEPARATELY BELOW CHOIR): THE ORCHESTRA — PERSON NAME + INSTRUMENT */}
        <section id="orchestra" className="scroll-mt-20 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mb-8 text-center">
            <p className="inline-flex items-center gap-2 font-display text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#fce7b2]/90">
              <Music className="h-3.5 w-3.5" />
              <span>Instrumentalists</span>
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl md:text-4xl font-medium uppercase tracking-[0.12em] text-white drop-shadow-[0_3px_14px_rgba(2,6,16,0.9)]">
              The Orchestra
            </h2>
            <SilverDivider className="my-4" />
            <p className="mx-auto max-w-xl font-body text-sm sm:text-base italic text-[#c6d7e6]/90">
              Live musicians &amp; their instruments accompanying the Salvator Mundi Carol Service.
            </p>
          </div>

          {ORCHESTRA_MUSICIANS.length > 0 ? (
            /* Balanced Centered Concert-Programme Musician Cards: Person Name + Instrument */
            <div className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
              {ORCHESTRA_MUSICIANS.map((musician, idx) => (
                <motion.article
                  key={`${musician.name}-${musician.instrument}-${idx}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ delay: idx * 0.04, duration: 0.45 }}
                  className="relative flex w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#fce7b2]/28 bg-gradient-to-r from-[#0e2449]/88 via-[#081733]/92 to-[#040c1d]/95 px-4 py-3.5 sm:px-5 sm:py-4 shadow-[0_14px_34px_rgba(2,6,16,0.82)] backdrop-blur-xl transition hover:border-[#fce7b2]/60"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#fce7b2]/55 bg-[#122a52]/85 font-display text-[10px] tabular-nums text-[#fce7b2]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 text-left">
                      <h3 className="truncate font-display text-sm sm:text-base font-medium tracking-[0.06em] text-[#eef7fb]">
                        {musician.name}
                      </h3>
                      <p className="font-body text-xs sm:text-sm italic text-[#fce7b2]/90">
                        {musician.instrument}
                      </p>
                    </div>
                  </div>
                  <Music className="h-4 w-4 shrink-0 text-[#c6d7e6]/55" />
                </motion.article>
              ))}
            </div>
          ) : (
            /* Clean Luxury Placeholder Until Real Orchestra Names + Instruments Are Added */
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#fce7b2]/28 bg-gradient-to-br from-[#0f264c]/88 via-[#081733]/92 to-[#040c1d]/96 px-6 py-8 sm:px-10 sm:py-10 text-center shadow-[0_20px_50px_rgba(2,6,16,0.85)] backdrop-blur-xl"
            >
              <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 rounded-tl-[3px] border-t border-l border-[#fce7b2]/50" />
              <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 rounded-tr-[3px] border-t border-r border-[#fce7b2]/50" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 rounded-bl-[3px] border-b border-l border-[#fce7b2]/50" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 rounded-br-[3px] border-b border-r border-[#fce7b2]/50" />

              <p className="font-display text-[10px] uppercase tracking-[0.28em] text-[#fce7b2]">
                Featured Instrumental Lineup
              </p>
              <p className="mt-2 font-body text-base sm:text-lg italic text-[#dceaf6]/92">
                Musician names and instruments will be unveiled here shortly.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {ORCHESTRA_INSTRUMENTS.map((inst) => (
                  <span
                    key={inst}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#c6d7e6]/25 bg-[#061329]/80 px-3.5 py-1.5 font-display text-[9.5px] uppercase tracking-[0.16em] text-[#eef7fb]"
                  >
                    <Music className="h-3 w-3 text-[#fce7b2]/85" />
                    <span>{inst}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </section>

        {/* Compact Back Action */}
        <div className="mx-auto max-w-4xl px-4 pt-2 pb-12 text-center">
          <Link
            href="/#invitation"
            className="inline-flex items-center gap-2 rounded-full border border-[#dceaf6]/65 bg-gradient-to-b from-[#1a3c6b]/90 to-[#0b1f3f]/95 px-6 py-2.5 font-display text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#eef7fb] shadow-[0_10px_24px_rgba(2,8,20,0.75)] transition hover:-translate-y-0.5 hover:border-[#fce7b2] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#fce7b2]" />
            <span>Back</span>
          </Link>
        </div>

        <FooterSnowSilhouette />
      </main>
    </div>
  );
}
