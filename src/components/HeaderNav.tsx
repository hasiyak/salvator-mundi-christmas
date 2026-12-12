"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, RotateCcw, Snowflake, X } from "lucide-react";
import type { SnowMode } from "./CrystalSnowfall";

interface HeaderNavProps {
  snowMode: SnowMode;
  onCycleSnow: () => void;
  onReplaySleigh: () => void;
}

const NAV_ITEMS = [
  { id: "invitation", href: "#invitation", label: "Invitation" },
  { id: "programme", href: "#programme", label: "Order of Service" },
  { id: "candlelight", href: "#candlelight", label: "Candlelight" },
  { id: "countdown", href: "#countdown", label: "Gathering" },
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

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="border-t border-[#c6d7e6]/12 bg-[#040a17]/95 px-5 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavigate(e, item.id)}
                    className={`block rounded-lg px-3.5 py-2.5 font-display text-xs uppercase tracking-[0.22em] transition ${
                      isActive
                        ? "bg-[#10264a]/65 text-[#fce7b2]"
                        : "text-[#c6d7e6] hover:bg-[#0c1d3a]/55 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
