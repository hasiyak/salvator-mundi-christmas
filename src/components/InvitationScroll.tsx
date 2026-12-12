"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CalendarPlus, Share2, Ticket } from "lucide-react";
import { EVENT_INFO } from "@/data/eventData";
import RealisticCandleFlame from "./RealisticCandleFlame";

interface InvitationScrollProps {
  onOpenRsvp: () => void;
  rsvpGuestName?: string | null;
}

function buildGoogleCalendarUrl() {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${EVENT_INFO.title} — ${EVENT_INFO.subtitle}`,
    dates: "20261221T180000/20261221T203000",
    location: "Grand Sanctuary Hall (Doors Open 5:30 PM)",
    details: [
      "You are cordially invited to Salvator Mundi — Annual Christmas Carol Service.",
      "",
      `"${EVENT_INFO.verse}" — ${EVENT_INFO.verseCite}`,
      "",
      "Date: Monday, 21 December 2026",
      "Hour of Gathering: 6:00 PM — Candlelight Procession (Doors Open 5:30 PM)",
      "Sanctuary: Grand Sanctuary Hall",
      "Attire: Royal Midnight Blue & Silver Formal",
      "",
      "Order of Service:",
      "I. Processional & Lighting of the Jerusalem Lanterns",
      "II. Prophecies of the Ancient City",
      "III. Anthems of the Choir & Midnight Star",
      "IV. Salvator Mundi — Candlelight Reflection",
      "V. Royal Benediction & Winter Fellowship",
    ].join("\n"),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Responsive Luxury Editorial Christmas Invitation Card:
 * - Native aspect-locked artwork per device with ZERO cropping or overlaps:
 *     Mobile  (<640px):  818x1024 portrait  (invitation-mobile-unlit.jpg)
 *     Tablet  (640-1023): 1024x1024 square  (invitation-tablet-unlit.jpg)
 *     Desktop (>=1024px): 1024x724 landscape (invitation-desktop-unlit.jpg)
 * - Crisp, haze-free live candle flames anchored to exact black wicks on every device
 * - Hero-style brushed silver "Salvator Mundi" logo + horizontal 5-column editorial strip
 */
type DeviceVariant = "mobile" | "tablet" | "desktop";

const WICK_ANCHORS: Record<
  DeviceVariant,
  {
    lower: { top: string; right: string; scale: number };
    upper: { top: string; right: string; scale: number };
  }
> = {
  mobile: {
    lower: { top: "77.05%", right: "19.01%", scale: 0.56 },
    upper: { top: "65.85%", right: "8.41%", scale: 0.62 },
  },
  tablet: {
    lower: { top: "73.32%", right: "18.91%", scale: 0.8 },
    upper: { top: "60.45%", right: "10.57%", scale: 0.86 },
  },
  desktop: {
    lower: { top: "71.35%", right: "15.12%", scale: 0.82 },
    upper: { top: "57.62%", right: "8.50%", scale: 0.88 },
  },
};

export default function InvitationScroll({
  onOpenRsvp,
  rsvpGuestName,
}: InvitationScrollProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [device, setDevice] = useState<DeviceVariant>("desktop");

  const breezeRef = useRef(0);
  const breezeRafRef = useRef(0);
  const lastPointerXRef = useRef<number | null>(null);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqTablet = window.matchMedia("(min-width: 640px)");
    const updateDevice = () => {
      if (mqDesktop.matches) setDevice("desktop");
      else if (mqTablet.matches) setDevice("tablet");
      else setDevice("mobile");
    };
    updateDevice();
    mqDesktop.addEventListener("change", updateDevice);
    mqTablet.addEventListener("change", updateDevice);
    return () => {
      mqDesktop.removeEventListener("change", updateDevice);
      mqTablet.removeEventListener("change", updateDevice);
    };
  }, []);

  useEffect(() => {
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

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (lastPointerXRef.current !== null) {
      const dx = e.clientX - lastPointerXRef.current;
      const push = Math.max(-1, Math.min(1, dx * 0.03));
      breezeRef.current = Math.max(
        -1.2,
        Math.min(1.2, breezeRef.current * 0.72 + push)
      );
      scheduleBreezeDecay();
    }
    lastPointerXRef.current = e.clientX;
  };

  const handleCardPointerLeave = () => {
    setIsCardHovered(false);
    lastPointerXRef.current = null;
  };

  const googleCalendarUrl = buildGoogleCalendarUrl();

  const handleShare = async () => {
    const shareData = {
      title: `${EVENT_INFO.title} — ${EVENT_INFO.subtitle}`,
      text: "You are cordially invited to Salvator Mundi, our Annual Christmas Carol Service.",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setStatusMessage("Invitation shared with grace.");
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setStatusMessage("Invitation link copied to your clipboard.");
      } else {
        setStatusMessage("Copy the address bar link to share this invitation.");
      }
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        setStatusMessage("Unable to share automatically; copy the page URL.");
      }
    }
  };

  const anchors = WICK_ANCHORS[device];

  return (
    <section
      id="invitation"
      className="scroll-mt-20 relative mx-auto max-w-6xl px-3.5 py-14 sm:px-6 sm:py-22"
    >
      {/* Spacious Per-Device Aspect-Locked Editorial Invitation Card */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={handleCardPointerLeave}
        onTouchStart={() => setIsCardHovered(true)}
        onPointerMove={handleCardPointerMove}
        className={`relative mx-auto w-full max-w-[440px] aspect-[818/1360] sm:max-w-[740px] sm:aspect-[1024/1180] lg:max-w-[960px] lg:aspect-[1024/860] overflow-hidden rounded-2xl border bg-[#0e192a] transition-all duration-700 ${
          isCardHovered
            ? "border-[#dceaf6]/50 shadow-[0_34px_95px_rgba(2,6,16,0.96),0_0_38px_rgba(252,214,132,0.12)]"
            : "border-[#c6d7e6]/25 shadow-[0_30px_86px_rgba(2,6,16,0.92)]"
        }`}
      >
        {/* Seamless Spacious Per-Device Unlit Artworks (Mobile 818x1360 | Tablet 1024x1180 | Desktop 1024x860) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <picture className="block h-full w-full">
            <source
              media="(min-width: 1024px)"
              srcSet="/images/invitation-desktop-v2.jpg?v=clean2"
            />
            <source
              media="(min-width: 640px)"
              srcSet="/images/invitation-tablet-v2.jpg?v=clean2"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/invitation-mobile-v2.jpg?v=clean2"
              alt=""
              draggable={false}
              className={`h-full w-full object-fill transition-all duration-700 ${
                isCardHovered
                  ? "brightness-[1.08] saturate-[1.28] contrast-[1.04]"
                  : "brightness-[0.76] saturate-[0.74] contrast-[1.02]"
              }`}
            />
          </picture>

          {/* Pure, Single Crisp Live Candle Flame #1 — Lower Candle Black Wick (Zero Ghost Glows!) */}
          <div
            className="pointer-events-none absolute z-20 origin-[50%_82%]"
            style={{
              top: anchors.lower.top,
              right: anchors.lower.right,
              transform: `translate(50%, -82%) scale(${anchors.lower.scale})`,
            }}
          >
            <RealisticCandleFlame
              isLit={isCardHovered}
              seed={11}
              breezeRef={breezeRef}
              flameScale={0.94}
            />
          </div>

          {/* Pure, Single Crisp Live Candle Flame #2 — Upper Candle Black Wick (Zero Ghost Glows!) */}
          <div
            className="pointer-events-none absolute z-20 origin-[50%_82%]"
            style={{
              top: anchors.upper.top,
              right: anchors.upper.right,
              transform: `translate(50%, -82%) scale(${anchors.upper.scale})`,
            }}
          >
            <RealisticCandleFlame
              isLit={isCardHovered}
              seed={17}
              breezeRef={breezeRef}
              flameScale={1.0}
            />
          </div>

          {/* Subtle Center Legibility Cushion keeping editorial typography razor-sharp */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 54% 52% at 50% 50%, rgba(8, 17, 32, 0.34) 0%, transparent 74%)",
            }}
          />
        </div>

        {/* Airy Editorial Invitation Composition Safely Framed Away From Ribbons & Candles */}
        <div className="relative z-10 flex h-full flex-col items-center justify-between px-8 pt-[15.5%] pb-[8.5%] text-center sm:px-16 sm:pt-[15.5%] sm:pb-[7.5%] lg:px-24 lg:pt-[15.5%] lg:pb-[7%]">
          {/* Upper Header: Two-line Eyebrow + Hero-Style Metallic "Salvator Mundi" Logo + Invitation Line */}
          <header className="flex w-full max-w-[600px] flex-col items-center">
            <p className="font-display text-[8.5px] min-[400px]:text-[9.5px] sm:text-[10.5px] font-medium uppercase leading-[1.6] tracking-[0.24em] sm:tracking-[0.34em] text-[#dceaf6]/90 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              Together With Our Community
              <span className="block">In the Spirit of Bethlehem</span>
            </p>

            {/* Hero-Style Brushed Silver Calligraphic "Salvator Mundi" Logo */}
            <h2 className="mt-2 sm:mt-2.5 w-[165px] min-[400px]:w-[190px] sm:w-[240px] lg:w-[248px]">
              <span className="sr-only">Salvator Mundi</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/salvator-mundi-hero.png"
                alt="Salvator Mundi"
                width={864}
                height={560}
                draggable={false}
                className="block h-auto w-full object-contain brightness-[0.94] contrast-[1.1] drop-shadow-[0_8px_22px_rgba(2,8,20,0.95)]"
              />
            </h2>

            <p className="mt-2 sm:mt-2.5 font-display text-[8.5px] min-[400px]:text-[9.5px] sm:text-[11px] font-medium uppercase tracking-[0.18em] sm:tracking-[0.28em] text-[#eef7fb]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Invite You to Join Our Christmas Carol Service
            </p>
          </header>

          {/* Signature Horizontal Editorial Band (Safely Narrowed Clear of Right Candles!) */}
          <div className="my-2 sm:my-0 w-full max-w-[275px] min-[400px]:max-w-[305px] sm:max-w-[540px] lg:max-w-[630px]">
            {/* Top Full-Width Silver Hairline */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/20 via-[#dceaf6]/75 to-[#c6d7e6]/20"
            />

            {/* Desktop & Tablet 5-Column Editorial Row */}
            <div className="hidden sm:grid sm:grid-cols-[1.18fr_1px_0.58fr_1px_0.74fr_1px_0.66fr_1px_1.18fr] items-center py-4 lg:py-4 text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              {/* Col 1: Evening Hour */}
              <div className="px-2 text-center">
                <p className="font-display text-[10px] lg:text-[10.5px] uppercase leading-[1.5] tracking-[0.14em] text-[#e6f1fa]">
                  Six O&apos;Clock in the
                  <span className="block">Evening</span>
                </p>
                <p className="mt-0.5 font-body text-[11px] italic text-[#c6d7e6]/80">
                  Doors Open 5:30 PM
                </p>
              </div>

              <span aria-hidden="true" className="h-11 w-px bg-[#dceaf6]/50" />

              {/* Col 2: Month */}
              <div className="px-2 text-center font-display text-lg lg:text-[1.25rem] uppercase tracking-[0.14em] text-[#eef7fb]">
                Dec
              </div>

              <span aria-hidden="true" className="h-11 w-px bg-[#dceaf6]/50" />

              {/* Col 3: Weekday + Large Numeral Date */}
              <div className="px-2 text-center">
                <span className="block font-display text-[10.5px] uppercase tracking-[0.22em] text-[#dceaf6]/90">
                  Mon
                </span>
                <span className="mt-0.5 block font-display text-[2.2rem] lg:text-[2.5rem] font-normal leading-none tracking-[0.04em] text-[#fff8e3]">
                  21
                </span>
              </div>

              <span aria-hidden="true" className="h-11 w-px bg-[#dceaf6]/50" />

              {/* Col 4: Year */}
              <div className="px-2 text-center font-display text-lg lg:text-[1.25rem] tracking-[0.1em] text-[#eef7fb]">
                2026
              </div>

              <span aria-hidden="true" className="h-11 w-px bg-[#dceaf6]/50" />

              {/* Col 5: Sanctuary Venue */}
              <div className="px-2 text-center">
                <p className="font-display text-[10px] lg:text-[10.5px] uppercase leading-[1.5] tracking-[0.14em] text-[#e6f1fa]">
                  Grand Sanctuary
                  <span className="block">Hall</span>
                </p>
                <p className="mt-0.5 font-body text-[11px] italic text-[#c6d7e6]/80">
                  Royal Midnight Vigil
                </p>
              </div>
            </div>

            {/* Mobile Spacious Two-Tier Editorial Band (< 640px) — Sits Completely Above Candles */}
            <div className="flex flex-col items-center gap-3 py-3.5 sm:hidden text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              <div className="grid w-full max-w-[225px] grid-cols-[1fr_1px_1.15fr_1px_1fr] items-center">
                <span className="font-display text-sm uppercase tracking-[0.14em]">
                  Dec
                </span>
                <span aria-hidden="true" className="h-8 w-px bg-[#dceaf6]/50" />
                <div>
                  <span className="block font-display text-[9px] uppercase tracking-[0.2em] text-[#dceaf6]/90">
                    Mon
                  </span>
                  <span className="block font-display text-[1.75rem] leading-none text-[#fff8e3]">
                    21
                  </span>
                </div>
                <span aria-hidden="true" className="h-8 w-px bg-[#dceaf6]/50" />
                <span className="font-display text-sm tracking-[0.1em]">
                  2026
                </span>
              </div>

              <div className="h-px w-32 bg-[#dceaf6]/30" />

              <div className="grid w-full grid-cols-[1fr_1px_1fr] items-center gap-x-2.5">
                <p className="font-display text-[8.5px] min-[400px]:text-[9px] uppercase leading-[1.5] tracking-[0.12em] text-[#e6f1fa]">
                  6:00 PM Evening
                  <span className="block font-body text-[10.5px] normal-case italic tracking-normal text-[#c6d7e6]/85">
                    Doors Open 5:30 PM
                  </span>
                </p>
                <span aria-hidden="true" className="h-7 w-px bg-[#dceaf6]/40" />
                <p className="font-display text-[8.5px] min-[400px]:text-[9px] uppercase leading-[1.5] tracking-[0.12em] text-[#e6f1fa]">
                  Grand Sanctuary Hall
                  <span className="block font-body text-[10.5px] normal-case italic tracking-normal text-[#c6d7e6]/85">
                    Royal Midnight Vigil
                  </span>
                </p>
              </div>
            </div>

            {/* Bottom Full-Width Silver Hairline */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/20 via-[#dceaf6]/75 to-[#c6d7e6]/20"
            />
          </div>

          {/* Lower Closing Message + Graceful Script Line + Clean Non-Overlapping Buttons */}
          <footer className="flex w-full max-w-[260px] min-[400px]:max-w-[285px] sm:max-w-[540px] lg:max-w-[600px] flex-col items-center">
            <p className="max-w-[240px] sm:max-w-[460px] font-display text-[8px] min-[400px]:text-[9px] sm:text-[10.5px] uppercase leading-relaxed tracking-[0.16em] sm:tracking-[0.24em] text-[#e6f1fa]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Look Forward to Celebrating This Holy Evening With You!
            </p>

            {/* Graceful Script Line Matching "Reception to follow" */}
            <p className="mt-1.5 sm:mt-2.5 whitespace-nowrap font-script text-[1.08rem] min-[400px]:text-[1.22rem] sm:text-[1.68rem] tracking-[0.015em] text-[#dceaf6] drop-shadow-[0_2px_10px_rgba(2,8,20,0.95)]">
              Sacred Carols &middot; Candlelight &middot; Fellowship
            </p>

            <p className="mt-1 font-body text-[10.5px] sm:text-[12.5px] italic tracking-[0.04em] text-[#c6d7e6]/80">
              Attire: Royal Midnight Blue &amp; Silver Formal
            </p>

            {/* Action Buttons: Clean Vertical Stack on Mobile (<640px), ONE Single Horizontal Line on PC (lg:)! */}
            <div className="mt-3.5 sm:mt-5 flex w-full max-w-[215px] sm:max-w-none flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap lg:flex-nowrap sm:gap-2.5">
              <button
                type="button"
                onClick={onOpenRsvp}
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#dceaf6]/70 bg-gradient-to-b from-[#1a3c6b]/85 to-[#0b1f3f]/90 px-4 py-2 lg:px-4.5 lg:py-2 font-display text-[9px] sm:text-[9.5px] lg:text-[10px] font-medium uppercase tracking-[0.15em] lg:tracking-[0.16em] text-[#eef7fb] shadow-[0_8px_22px_rgba(2,8,20,0.75)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2] hover:text-white"
              >
                <Ticket className="h-3.5 w-3.5 shrink-0 text-[#fce7b2]" />
                <span>
                  {rsvpGuestName ? "View Your Royal Pass" : "Reserve Your Seat"}
                </span>
              </button>

              <a
                href={googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  setStatusMessage(
                    "Opening Google Calendar with Salvator Mundi event details..."
                  )
                }
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#c6d7e6]/45 bg-[#081934]/78 px-4 py-2 lg:px-4.5 lg:py-2 font-display text-[9px] sm:text-[9.5px] lg:text-[10px] uppercase tracking-[0.15em] lg:tracking-[0.16em] text-[#eef7fb] shadow-[0_6px_18px_rgba(2,8,20,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2]/75 hover:bg-[#122e59]/85"
              >
                <CalendarPlus className="h-3.5 w-3.5 shrink-0 text-[#fce7b2]" />
                <span>Add to Calendar</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex w-full sm:w-auto cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#c6d7e6]/38 bg-[#07152c]/72 px-4 py-2 lg:px-4.5 lg:py-2 font-display text-[9px] sm:text-[9.5px] lg:text-[10px] uppercase tracking-[0.15em] lg:tracking-[0.16em] text-[#dceaf6] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dceaf6]/75 hover:bg-[#112a52]/80 hover:text-white"
              >
                <Share2 className="h-3.5 w-3.5 shrink-0 text-[#dceaf6]" />
                <span>Share Invitation</span>
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2 font-body text-xs sm:text-sm italic text-[#fce7b2]"
              >
                {statusMessage}
              </p>
            )}
          </footer>
        </div>
      </motion.article>
    </section>
  );
}
