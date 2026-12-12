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
 * Wide Square Luxury Editorial Christmas Invitation Card:
 * - Seamless 1:1 (1024x1024) midnight-blue velvet & silver artwork with zero overlaps
 * - Clean unlit candle base (invitation-card-unlit.jpg) that ignites realistically
 *   from exact black wicks on hover/tap with subtle color reveal
 * - Horizontal 5-column editorial date/time/venue band bounded by twin silver hairlines
 */
export default function InvitationScroll({
  onOpenRsvp,
  rsvpGuestName,
}: InvitationScrollProps) {
  const [statusMessage, setStatusMessage] = useState("");
  const [isCardHovered, setIsCardHovered] = useState(false);

  const breezeRef = useRef(0);
  const breezeRafRef = useRef(0);
  const lastPointerXRef = useRef<number | null>(null);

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

  return (
    <section
      id="invitation"
      className="scroll-mt-20 relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Wide 1:1 Square Editorial Luxury Invitation Card — Single Intact 1024x1024 Artwork */}
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.14 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => setIsCardHovered(true)}
        onMouseLeave={handleCardPointerLeave}
        onTouchStart={() => setIsCardHovered(true)}
        onPointerMove={handleCardPointerMove}
        className={`relative mx-auto w-full max-w-[900px] sm:aspect-square overflow-hidden rounded-2xl border bg-[#0e192a] transition-all duration-700 ${
          isCardHovered
            ? "border-[#dceaf6]/50 shadow-[0_34px_95px_rgba(2,6,16,0.96),0_0_45px_rgba(252,214,132,0.16)]"
            : "border-[#c6d7e6]/25 shadow-[0_30px_86px_rgba(2,6,16,0.92)]"
        }`}
      >
        {/* Single 100% Seamless Intact 1024x1024 Artwork (Exact Wick Alignment on Both Candles) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/invitation-card-unlit.jpg?v=square1024"
            alt=""
            draggable={false}
            className={`h-full w-full object-cover sm:object-fill transition-all duration-700 ${
              isCardHovered
                ? "brightness-[1.1] saturate-[1.35] contrast-[1.04]"
                : "brightness-[0.74] saturate-[0.74] contrast-[1.02]"
            }`}
          />

          {/* Warm Candlelight Glow Illuminating Both Wax Crowns, Brass Holder & Ribbon on Hover */}
          <div
            className={`pointer-events-none absolute right-[2%] bottom-[16%] h-[46%] w-[40%] rounded-full transition-opacity duration-700 ${
              isCardHovered ? "animate-wax-glow opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "radial-gradient(ellipse at 65% 58%, rgba(255, 206, 112, 0.36) 0%, rgba(242, 148, 48, 0.14) 48%, transparent 76%)",
              filter: "blur(16px)",
            }}
          />

          {/* Live Physics Candle Flame #1 — Anchored Dead-On Lower Candle Black Wick (x=830.4, y=711 -> right 18.91%, top 69.45%) */}
          <div className="pointer-events-none absolute top-[69.45%] right-[18.91%] z-20 hidden sm:block translate-x-1/2 -translate-y-[82%] scale-[0.86] md:scale-[0.94] origin-[50%_82%]">
            <RealisticCandleFlame
              isLit={isCardHovered}
              seed={11}
              breezeRef={breezeRef}
              flameScale={0.94}
            />
          </div>

          {/* Live Physics Candle Flame #2 — Anchored Dead-On Upper Candle Black Wick (x=915.8, y=559 -> right 10.57%, top 54.6%) */}
          <div className="pointer-events-none absolute top-[54.6%] right-[10.57%] z-20 hidden sm:block translate-x-1/2 -translate-y-[82%] scale-[0.92] md:scale-[1.02] origin-[50%_82%]">
            <RealisticCandleFlame
              isLit={isCardHovered}
              seed={17}
              breezeRef={breezeRef}
              flameScale={1.04}
            />
          </div>

          {/* Subtle Center Legibility Cushion keeping editorial typography razor-sharp */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 56% 52% at 50% 52%, rgba(8, 17, 32, 0.42) 0%, transparent 74%)",
            }}
          />
        </div>

        {/* Clean Horizontal Editorial Invitation Composition Framed Inside the Wide Silver Border */}
        <div className="relative z-10 flex h-full min-h-[640px] sm:min-h-0 flex-col items-center justify-between px-6 pt-28 pb-12 text-center sm:px-14 sm:pt-[17.5%] sm:pb-[8%]">
          {/* Upper Header: Two-line Eyebrow + Hero-Style Metallic "Salvator Mundi" Logo + Invitation Line */}
          <header className="flex w-full max-w-[640px] flex-col items-center">
            <p className="font-display text-[9.5px] sm:text-[10.5px] font-medium uppercase leading-[1.65] tracking-[0.3em] sm:tracking-[0.34em] text-[#dceaf6]/90 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              Together With Our Community
              <span className="block">In the Spirit of Bethlehem</span>
            </p>

            {/* Hero-Style Brushed Silver Calligraphic "Salvator Mundi" Logo */}
            <h2 className="mt-2 sm:mt-2.5 w-[205px] min-[400px]:w-[235px] sm:w-[255px] md:w-[285px]">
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

            <p className="mt-2 sm:mt-2.5 font-display text-[10px] sm:text-[11.5px] font-medium uppercase tracking-[0.24em] sm:tracking-[0.3em] text-[#eef7fb]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Invite You to Join Our Christmas Carol Service
            </p>
          </header>

          {/* Signature Horizontal Editorial Band (Twin Silver Hairlines + 5 Balanced Columns) */}
          <div className="my-6 sm:my-0 w-full max-w-[600px] md:max-w-[630px]">
            {/* Top Full-Width Silver Hairline */}
            <div
              aria-hidden="true"
              className="h-px w-full bg-gradient-to-r from-[#c6d7e6]/20 via-[#dceaf6]/75 to-[#c6d7e6]/20"
            />

            {/* Desktop 5-Column Editorial Row (Matches Reference Layout) */}
            <div className="hidden sm:grid sm:grid-cols-[1.2fr_1px_0.62fr_1px_0.78fr_1px_0.68fr_1px_1.2fr] items-center py-5 text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              {/* Col 1: Evening Hour */}
              <div className="px-2 text-center">
                <p className="font-display text-[10.5px] md:text-[11px] uppercase leading-[1.55] tracking-[0.16em] text-[#e6f1fa]">
                  Six O&apos;Clock in the
                  <span className="block">Evening</span>
                </p>
                <p className="mt-1 font-body text-[11px] italic text-[#c6d7e6]/80">
                  Doors Open 5:30 PM
                </p>
              </div>

              <span aria-hidden="true" className="h-12 w-px bg-[#dceaf6]/50" />

              {/* Col 2: Month */}
              <div className="px-2 text-center font-display text-lg md:text-[1.3rem] uppercase tracking-[0.14em] text-[#eef7fb]">
                Dec
              </div>

              <span aria-hidden="true" className="h-12 w-px bg-[#dceaf6]/50" />

              {/* Col 3: Weekday + Large Numeral Date */}
              <div className="px-2 text-center">
                <span className="block font-display text-[11px] uppercase tracking-[0.22em] text-[#dceaf6]/90">
                  Mon
                </span>
                <span className="mt-0.5 block font-display text-[2.35rem] md:text-[2.65rem] font-normal leading-none tracking-[0.04em] text-[#fff8e3]">
                  21
                </span>
              </div>

              <span aria-hidden="true" className="h-12 w-px bg-[#dceaf6]/50" />

              {/* Col 4: Year */}
              <div className="px-2 text-center font-display text-lg md:text-[1.3rem] tracking-[0.1em] text-[#eef7fb]">
                2026
              </div>

              <span aria-hidden="true" className="h-12 w-px bg-[#dceaf6]/50" />

              {/* Col 5: Sanctuary Venue */}
              <div className="px-2 text-center">
                <p className="font-display text-[10.5px] md:text-[11px] uppercase leading-[1.55] tracking-[0.16em] text-[#e6f1fa]">
                  Grand Sanctuary
                  <span className="block">Hall</span>
                </p>
                <p className="mt-1 font-body text-[11px] italic text-[#c6d7e6]/80">
                  Royal Midnight Vigil
                </p>
              </div>
            </div>

            {/* Mobile Clean Two-Tier Editorial Band (< 640px) */}
            <div className="flex flex-col items-center gap-4 py-5 sm:hidden text-[#eef7fb] drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              <div className="grid w-full max-w-[260px] grid-cols-[1fr_1px_1.15fr_1px_1fr] items-center">
                <span className="font-display text-base uppercase tracking-[0.14em]">
                  Dec
                </span>
                <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />
                <div>
                  <span className="block font-display text-[10px] uppercase tracking-[0.22em] text-[#dceaf6]/90">
                    Mon
                  </span>
                  <span className="block font-display text-[2.1rem] leading-none text-[#fff8e3]">
                    21
                  </span>
                </div>
                <span aria-hidden="true" className="h-10 w-px bg-[#dceaf6]/50" />
                <span className="font-display text-base tracking-[0.1em]">
                  2026
                </span>
              </div>

              <div className="h-px w-36 bg-[#dceaf6]/30" />

              <div className="grid w-full grid-cols-[1fr_1px_1fr] items-center gap-x-3">
                <p className="font-display text-[9.5px] uppercase leading-[1.55] tracking-[0.15em] text-[#e6f1fa]">
                  6:00 PM Evening
                  <span className="block font-body text-[11px] normal-case italic tracking-normal text-[#c6d7e6]/85">
                    Doors Open 5:30 PM
                  </span>
                </p>
                <span aria-hidden="true" className="h-8 w-px bg-[#dceaf6]/40" />
                <p className="font-display text-[9.5px] uppercase leading-[1.55] tracking-[0.15em] text-[#e6f1fa]">
                  Grand Sanctuary Hall
                  <span className="block font-body text-[11px] normal-case italic tracking-normal text-[#c6d7e6]/85">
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

          {/* Lower Closing Message + Graceful Script Line + Action Buttons (Safely Centered Away from Candles) */}
          <footer className="w-full max-w-[460px]">
            <p className="font-display text-[9.5px] sm:text-[11px] uppercase leading-relaxed tracking-[0.22em] sm:tracking-[0.26em] text-[#e6f1fa]/92 drop-shadow-[0_2px_8px_rgba(2,8,20,0.95)]">
              We Look Forward to Celebrating This Holy Evening With You!
            </p>

            {/* Graceful Script Line Matching "Reception to follow" */}
            <p className="mt-2.5 sm:mt-3 whitespace-nowrap font-script text-[1.25rem] min-[400px]:text-[1.45rem] sm:text-[1.85rem] tracking-[0.015em] text-[#dceaf6] drop-shadow-[0_2px_10px_rgba(2,8,20,0.95)]">
              Sacred Carols &middot; Candlelight &middot; Fellowship
            </p>

            <p className="mt-1 font-body text-xs sm:text-[13px] italic tracking-[0.04em] text-[#c6d7e6]/80">
              Attire: Royal Midnight Blue &amp; Silver Formal
            </p>

            {/* Row 1: RSVP & Add to Calendar on one clean line; Row 2: Share Button */}
            <div className="mt-5 sm:mt-6 flex flex-col items-center gap-2.5">
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenRsvp}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#dceaf6]/70 bg-gradient-to-b from-[#1a3c6b]/85 to-[#0b1f3f]/90 px-5 py-2.5 sm:px-6 font-display text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#eef7fb] shadow-[0_8px_22px_rgba(2,8,20,0.75)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2] hover:text-white"
                >
                  <Ticket className="h-3.5 w-3.5 text-[#fce7b2]" />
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c6d7e6]/45 bg-[#081934]/75 px-5 py-2.5 font-display text-[10px] sm:text-[10.5px] uppercase tracking-[0.18em] text-[#eef7fb] shadow-[0_6px_18px_rgba(2,8,20,0.65)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fce7b2]/75 hover:bg-[#122e59]/85"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#fce7b2]" />
                  <span>Add to Calendar</span>
                </a>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#c6d7e6]/35 bg-[#07152c]/68 px-5 py-2 font-display text-[9.5px] sm:text-[10px] uppercase tracking-[0.2em] text-[#dceaf6] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#dceaf6]/75 hover:bg-[#112a52]/80 hover:text-white"
              >
                <Share2 className="h-3.5 w-3.5 text-[#dceaf6]" />
                <span>Share Invitation</span>
              </button>
            </div>

            {statusMessage && (
              <p
                role="status"
                aria-live="polite"
                className="mt-2 font-body text-sm italic text-[#fce7b2]"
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
